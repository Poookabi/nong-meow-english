// จังหวะทวนคำ: รอบแรก 10 นาที รอบสอง 1 วัน แล้วให้แบบจำลองความจำนัดรอบต่อไปเอง
// ตั้งแต่รอบสามใช้ FSRS-6 กับค่ากลางของ open-spaced-repetition: นัดตอนที่โอกาสจำได้เหลือราว 90%
// บันทึกต่อคำ: [ขั้น 0-2, นัดทวน ms, แก้ล่าสุด ms, ความคงทน (วัน), ความยาก 1-10, จำนวนครั้ง, ทวนล่าสุด ms]
const Mem = (() => {
  const W = [0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542];
  const MIN10 = 6e5, DAY = 864e5, MAX = 365;
  const factor = Math.pow(0.9, -1 / W[20]) - 1;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const dayOf = ms => { const d = new Date(ms); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); };
  const dayStart = n => { const d = new Date(n * DAY); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()).getTime(); };
  const recall = (t, s) => Math.pow(1 + factor * Math.max(0, t) / s, -W[20]);
  const d0 = g => W[4] - Math.exp((g - 1) * W[5]) + 1;
  // g: 1 ลืม, 2 เกือบลืม, 3 จำได้ · t: วันนับจากทวนครั้งก่อน (0 = ในวันเดียวกัน)
  function next(m, t, g) {
    if (!m) return { s: W[g - 1], d: clamp(d0(g), 1, 10) };
    const { s, d } = m, r = recall(t, s);
    let n;
    if (t === 0) { const k = Math.pow(s, -W[19]) * Math.exp(W[17] * (g - 3 + W[18])); n = s * (g > 1 ? Math.max(k, 1) : k); }
    else if (g === 1) n = Math.min(s / Math.exp(W[17] * W[18]), W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp((1 - r) * W[14]));
    else n = s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp((1 - r) * W[10]) - 1) * (g === 2 ? W[15] : 1));
    const moved = d - W[6] * (g - 3) * (10 - d) / 9;
    return { s: clamp(n, 0.001, 36500), d: clamp(W[7] * d0(4) + (1 - W[7]) * moved, 1, 10) };
  }
  const ivl = s => clamp(Math.round(s), 1, MAX);
  const OLD = [0.5, 1, 2, 4, 8, 16, 32]; // กล่องของเวอร์ชันก่อน เป็นวัน
  function read(r) {
    if (!r) return null;
    if (r.length < 7) { const b = r[0]; return { stage: Math.min(b, 2), due: dayStart(r[1]), s: OLD[b] ?? 1, d: 5, n: b + 1, last: r[2] }; }
    return { stage: r[0], due: r[1], s: r[3], d: r[4], n: r[5], last: r[6] };
  }
  const pack = (m, now) => [m.stage, m.due, now, +m.s.toFixed(4), +m.d.toFixed(4), m.n, m.last];
  const gapOf = (m, now) => now - m.last < 216e5 ? 0 : Math.max(0, dayOf(now) - dayOf(m.last)); // ห่างไม่ถึง 6 ชั่วโมงนับเป็นรอบเดียวกัน แม้ข้ามเที่ยงคืน
  function rate(rec, g, now = Date.now()) {
    const m = read(rec), soon = now + MIN10;
    if (!m) return pack({ stage: 0, due: soon, ...next(null, 0, g), n: 1, last: now }, now);
    const t = gapOf(m, now), v = next(m, t, g), n = m.n + 1, day = k => dayStart(dayOf(now) + k);
    if (g === 1) return pack({ stage: 0, due: soon, ...v, n, last: now }, now);
    if (t === 0) {
      if (m.due > now) return pack(m, now);            // ยังไม่ถึงนัด ตอบถูกซ้ำในรอบเดียวกันไม่เลื่อนนัด
      if (m.stage < 2) return pack({ stage: 1, due: day(1), ...v, n, last: now }, now);
      return pack({ ...m, due: day(ivl(m.s)), n }, now); // คำที่พลาดในเกมหลังทวนไปแล้ววันนี้
    }
    let k = ivl(v.s);
    if (g === 3) k = clamp(k, Math.min(MAX, ivl(next(m, t, 2).s) + 1), MAX); // "จำได้" ต้องไกลกว่า "เกือบลืม" เสมอ
    return pack({ stage: 2, due: Math.max(day(k), m.due > now ? m.due : 0), ...v, n, last: now }, now);
  }
  // พลาดในเกม: นัดเจอกันในสิบนาที แต่ยังไม่ลดความคงทน ให้รอบทวนเป็นตัวตัดสิน
  const slip = (rec, now = Date.now()) => { const m = read(rec); return m && pack({ ...m, due: Math.min(m.due, now + MIN10) }, now); };
  const chance = (rec, now = Date.now()) => { const m = read(rec); return recall((now - m.last) / DAY, m.s); };
  function when(due, now = Date.now()) {
    const min = Math.ceil((due - now) / 6e4), d = dayOf(due) - dayOf(now);
    return min <= 0 ? 'ตอนนี้' : min < 60 ? `${min} นาที` : d < 1 ? 'วันนี้' : d === 1 ? 'พรุ่งนี้' : d < 45 ? `${d} วัน` : d < 360 ? `${Math.round(d / 30)} เดือน` : '1 ปี';
  }
  return { rate, slip, read, chance, when, next, recall, dayOf };
})();
if (typeof module !== 'undefined') module.exports = Mem;
