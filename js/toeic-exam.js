// ข้อสอบ TOEIC เต็มชุด 200 ข้อ: การฟังเล่นรอบเดียวและไปต่อเอง การอ่านจับเวลา 75 นาทีและย้อนกลับได้ ออกแล้วกลับมาทำต่อได้
const Exam = {
  key: 'nguang.tf', NAME: { all: 'ข้อสอบเต็มชุด', l: 'เฉพาะการฟัง', r: 'เฉพาะการอ่าน' }, READ: 75 * 60,
  // วินาทีให้ตอบหลังเสียงจบ: Part 1–2 ข้อละ 5 · Part 3–4 ชุดละ 30 (มีตาราง 34)
  gap: x => x.p < 3 ? 5 : x.u.fig ? 34 : 30,
  units(sec) {
    let no = 0; // เลขข้อตรงกับข้อสอบจริง: การฟัง 1–100 การอ่าน 101–200
    return PARTS.flatMap(P => Tc.units(P.n, TOEIC_FULL)).map(x => ({ ...x, full: 1, qs: x.qs.map(q => ({ ...q, no: ++no })) })).filter(x => sec === 'all' || PARTS[x.p - 1].sec === sec);
  },
  get() {
    try { const d = JSON.parse(localStorage.getItem(this.key)); return d && this.NAME[d.sec] && d.a.length === this.units(d.sec).reduce((n, x) => n + x.qs.length, 0) && Date.now() - d.ts < 30 * 864e5 ? d : null; } catch { return null; }
  },
  set(d) { try { d ? localStorage.setItem(this.key, JSON.stringify({ ...d, ts: Date.now() })) : localStorage.removeItem(this.key); } catch {} },
  // เก็บลำดับตัวเลือกที่สลับไว้กับข้อที่เลือก เช่น "2013" + 1
  pack: units => units.flatMap(x => x.qs.map(q => [q.opts.map(o => o.k).join(''), q.pick])),
  unpack(units, a) { let i = 0; for (const x of units) for (const q of x.qs) { const [ord, pick] = a[i++]; q.opts = [...ord].map(k => q.opts.find(o => o.k === +k)); q.pick = pick; } return units; },
  no: x => x.qs.length > 1 ? `${x.qs[0].no}–${x.qs.at(-1).no}` : x.qs[0].no,

  runner: (sec, d) => (stage, _w, api) => {
    const units = Exam.units(sec); if (d) Exam.unpack(units, d.a);
    const first = units.findIndex(x => x.p > 4), total = units.length, hear = x => x.p < 5;
    let i = d ? d.i : 0, left = d?.left ?? Exam.READ, x = null, end = 0, turn = 0, over = false;
    stage.className = 'g-toeic'; Tc.warm(units);
    const now = () => end ? Math.max(0, Math.round((end - Date.now()) / 1000)) : left;
    const keep = () => { if (!over) Exam.set({ sec, i, left: now(), a: Exam.pack(units) }); };
    const finish = () => { if (over) return; over = true; Exam.set(null); Tc.stop(); api.done(units); };
    const clock = () => { const c = $('#clock', stage), s = now(); if (c) { c.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; c.classList.toggle('low', s < 300); } };
    const timer = setInterval(() => { if (over || !end) return; clock(); if (!now()) return finish(); if (now() % 10 === 0) keep(); }, 1000);
    let awake = null; navigator.wakeLock?.request('screen').then(w => api.alive() ? awake = w : w.release()).catch(() => {}); // จอไม่ดับกลางส่วนการฟัง
    api.quit(() => { clearInterval(timer); keep(); turn++; awake?.release().catch(() => {}); });
    // หน้าคั่น: เริ่มส่วน หรือกลับมาทำต่อ เสียงจะเล่นได้ต้องมีการแตะก่อนด้วย
    const gate = (cat, h, nums, rules, go) => {
      x = null; Tc.stop(); turn++;
      stage.innerHTML = Tc.gate(cat, h, nums, rules, 'ex-start', go);
      $('#ex-start', stage).onclick = e => { e.stopPropagation(); Sfx.tap(); open(); };
    };
    const enter = () => {
      if (i >= total) return check();
      if (hear(units[i])) return gate('music', i ? 'กลับมาทำการฟังต่อ' : 'ส่วนการฟัง', i ? [[Exam.no(units[i]), 'ข้อที่ทำต่อ'], [100, 'ข้อทั้งหมด']] : [[100, 'ข้อ'], [40, 'นาที'], [4, 'พาร์ต']], [['headphone', i ? 'เสียงของข้อนี้เริ่มใหม่ และเล่นรอบเดียว' : 'เสียงเล่นรอบเดียว ใส่หูฟังจะชัดกว่า'], ['open-book', 'อ่านคำถามไว้ก่อนได้ระหว่างรอเสียง'], ['stopwatch', 'หมดเวลาตอบแล้วไปข้อต่อไปให้เอง']], i ? 'ทำต่อ' : 'เริ่มฟัง');
      const s = now(), m = `${Math.floor(s / 60)}${s % 60 ? ':' + String(s % 60).padStart(2, '0') : ''}`;
      gate('read', left < Exam.READ ? 'กลับมาทำการอ่านต่อ' : 'ส่วนการอ่าน', [[100, 'ข้อ'], [m, left < Exam.READ ? 'นาทีที่เหลือ' : 'นาที'], [3, 'พาร์ต']], [['pencil', 'ข้ามข้อก่อน แล้วย้อนกลับมาแก้ได้'], ['stopwatch', 'นาฬิกาหยุดเมื่อออกจากหน้านี้ แล้วกลับมาทำต่อได้']], left < Exam.READ ? 'ทำต่อ' : 'เริ่มจับเวลา');
    };
    const open = () => {
      x = units[i]; const me = ++turn, P = PARTS[x.p - 1]; Tc.stop(); api.progress(i / total); keep();
      if (!hear(x) && !end) end = Date.now() + left * 1000;
      stage.innerHTML = `<div class="thead"><b>Part ${x.p}</b><span>ข้อ ${Exam.no(x)}<small>${P.how}</small></span>${hear(x) ? '' : '<time id="clock" aria-label="เวลาที่เหลือ"></time>'}</div>
        ${hear(x) ? Tc.player() : ''}<div id="tbody"></div>
        <div class="exnav">${!hear(x) && i > first ? '<button type="button" class="btn ghost" id="ex-back">ย้อนกลับ</button>' : ''}<button type="button" class="btn" id="ex-next"></button></div>`;
      stage.scrollTop = 0; draw(); clock();
      if (hear(x)) { const nx = units[i + 1]; if (nx && hear(nx)) Voice.load(Tc.clips(nx).at(-1)[1]); play(me); }
    };
    const draw = () => {
      const y = stage.scrollTop; $('#tbody', stage).innerHTML = Tc.html(x, false);
      $('#ex-next', stage).textContent = i + 1 === total ? 'ตรวจทานก่อนส่ง' : 'ข้อต่อไป'; stage.scrollTop = y;
    };
    const play = async me => {
      const on = () => me === turn && api.alive(), say = (...a) => { if (on()) Tc.say(stage, ...a); };
      if (x.p > 2) { say('อ่านคำถามก่อน เสียงกำลังจะเริ่ม'); await wait(6000); } else await wait(900);
      if (!on()) return; say('กำลังเล่นเสียง ตั้งใจฟังนะ', true);
      if (!await Tc.play(x, on)) return;
      for (let of = Exam.gap(x), s = of; s > 0; s--) { say('เลือกคำตอบ ก่อนไปข้อต่อไป', false, s, of); await wait(1000); if (!on()) return; }
      go(i + 1);
    };
    const go = n => { i = n; if (i >= total) return check(); if (i === first && !end) { keep(); return enter(); } open(); };
    // ก่อนส่ง: ข้อการอ่านที่ยังว่างกดกลับไปทำได้ ส่วนการฟังผ่านแล้วผ่านเลย
    const check = () => {
      x = null; turn++; Tc.stop(); api.progress(1); keep();
      const blank = units.flatMap(u => u.qs).filter(q => q.pick === null).length, all = units.reduce((n, u) => n + u.qs.length, 0), lost = units.filter(hear).flatMap(u => u.qs).filter(q => q.pick === null).length;
      // กระดาษคำตอบ: ข้อการอ่านแตะเพื่อกลับไปแก้ได้ ข้อการฟังดูได้อย่างเดียว
      const sheet = p => `<section class="pan exsh"><p><b>Part ${p}</b> ${PARTS[p - 1].th}</p><div class="exmiss">${units.flatMap((u, k) => u.p === p ? u.qs.map(q => `<button type="button" class="${q.pick === null ? '' : 'ok'}" ${hear(u) ? 'disabled' : `data-to="${k}"`} aria-label="ข้อ ${q.no} ${q.pick === null ? 'ยังไม่ได้ตอบ' : 'ตอบแล้ว'}">${q.no}</button>`) : []).join('')}</div></section>`;
      stage.innerHTML = `${first < 0 ? '' : '<div class="thead"><span>ตรวจทานก่อนส่ง</span><time id="clock" aria-label="เวลาที่เหลือ"></time></div>'}
        <section class="pan exsum"><b class="cdr" style="--p:${(all - blank) / all}">${all - blank}<small>/${all}</small></b><div><h2>${blank ? `ยังไม่ได้ตอบ ${blank} ข้อ` : 'ตอบครบทุกข้อแล้ว'}</h2><p>${blank > lost ? 'แตะเลขข้อสีขาวเพื่อกลับไปทำ' : first < 0 ? 'พร้อมส่งคำตอบได้เลย' : 'แตะเลขข้อเพื่อกลับไปแก้ได้'}</p>${lost && first >= 0 ? `<p>การฟังว่าง ${lost} ข้อ ย้อนกลับไม่ได้เหมือนข้อสอบจริง</p>` : ''}</div></section>
        ${[...new Set(units.map(u => u.p))].sort((a, b) => (b > 4) - (a > 4) || a - b).map(sheet).join('')}
        <div class="exnav">${first < 0 ? '' : '<button type="button" class="btn ghost" id="ex-back">ย้อนกลับ</button>'}<button type="button" class="btn" id="ex-send">ส่งคำตอบ</button></div>`;
      stage.scrollTop = 0; clock();
    };
    stage.onclick = e => {
      const b = e.target.closest('button'); if (!b || !stage.contains(b)) return;
      if (b.dataset.o && x) { x.qs[b.dataset.q].pick = +b.dataset.o; Sfx.tap(); draw(); keep(); return $(`[data-q="${b.dataset.q}"][data-o="${b.dataset.o}"]`, stage).focus({ preventScroll: true }); }
      if (b.id === 'ex-send') return finish();
      if (b.id === 'ex-next') return go(i + 1);
      const to = b.id === 'ex-back' ? Math.min(i, total) - 1 : b.dataset.to;
      if (to === undefined) return;
      i = +to; if (!end) return enter(); open(); // กลับมาจากหน้าตรวจทานหลังปิดแอป นาฬิกายังไม่เดิน
    };
    enter();
  },
};
