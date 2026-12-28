// ของใช้ร่วมกัน: ตัวช่วย DOM, เสียง, และการบันทึกความก้าวหน้า
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const wait = ms => new Promise(r => setTimeout(r, ms));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
// ภาพ 3D จากแผ่นรวม (แท็กเฉพาะ จะได้ไม่ชนกับกฎ CSS ของ svg/span/i)
const pic = (name, cls = '') => {
  const n = ART[name] ?? 0, i = n % 64;
  return `<b-pic class="pic ${cls}" aria-hidden="true" style="background-image:url(img/a${n >> 6}.webp);background-position:${(i % 8) / 0.07}% ${(i >> 3) / 0.07}%"></b-pic>`;
};
// ไอคอนเส้น ใช้คู่กับปุ่ม
const LINE = { fit: '<path d="M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0Z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', next: '<path d="M9 5l7 7-7 7"/>', back: '<path d="M15 5l-7 7 7 7"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>', send: '<path d="M12 19.5V5M5.5 11.5 12 5l6.5 6.5"/>', say: '<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5Z"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6M18 6.8a7.4 7.4 0 0 1 0 10.4"/>', chat: '<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.6-3A7.5 7.5 0 1 1 20 11.5Z"/><path d="M9 11.5h.01M12.5 11.5h.01M16 11.5h.01"/>',
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${LINE[n]}</svg>`;
const starRow = n => `<span class="stars" role="img" aria-label="${n} จาก 3 ดาว">${[1, 2, 3].map(i => pic('star', i <= n ? 'on' : '')).join('')}</span>`;
// anim: เล่นอนิเมชั่นแล้วรอจนจบ ข้ามทันทีถ้าผู้ใช้ปิดการเคลื่อนไหว
const anim = (el, frames, opt) => {
  if (!el) return Promise.resolve();
  const o = { easing: 'ease-out', fill: 'none', ...(typeof opt === 'number' ? { duration: opt } : opt) };
  if (calm.matches) o.duration = 1, o.delay = 0;
  return el.animate(frames, o).finished.catch(() => {});
};
const shake = el => anim(el, { transform: ['translateX(0)', 'translateX(-8px)', 'translateX(8px)', 'translateX(-5px)', 'translateX(0)'] }, 320);

const WORDS = [...LEVELS, TC].flatMap(L => L.lessons).concat(EV_SETS).flatMap(l => l.words).concat(CHAPTERS.flatMap(c => c.words));
const BY_ID = Object.fromEntries(WORDS.map(w => [w.id, w]));
const LESSONS = LEVELS.flatMap(L => L.lessons);

/* ---------- เสียง ---------- */
const BGM = {};   // เติมโดย audio/bgm-<ระดับ>.js: ความยาวหนึ่งรอบเพลงเป็นวินาที
const AUDIO = {}; // เติมโดย audio/<บท>.js: รหัสคำ + w/s → mp3 แบบ base64
const Voice = {
  el: new Audio(), token: 0, now: null, packs: {}, urls: {},
  // โหลดเสียงทั้งบทครั้งเดียว ใช้แท็ก script เพื่อให้เปิดไฟล์ตรง ๆ จากเครื่องได้ด้วย
  load(lesson) {
    return this.packs[lesson] ||= new Promise(r => {
      const s = document.createElement('script');
      s.src = `audio/${(typeof AUDIO_PACK === 'object' && AUDIO_PACK[lesson]) || lesson}.js`; // หน้าทดลองรวมหลายชุดไว้ในไฟล์เดียว (tools/build-page.mjs)
      s.onload = () => r(true);
      s.onerror = () => { delete this.packs[lesson]; s.remove(); r(false); };
      document.head.append(s);
    });
  },
  url(k) {
    if (!this.urls[k] && AUDIO[k]) {
      this.urls[k] = URL.createObjectURL(new Blob([Uint8Array.from(atob(AUDIO[k]), c => c.charCodeAt(0))], { type: 'audio/mpeg' }));
      delete AUDIO[k];
    }
    return this.urls[k];
  },
  // kind: 'w' = คำ, 's' = ประโยค — คืน Promise เมื่ออ่านจบ
  say(w, kind = 'w', slow = false) {
    this.now = w;
    return this.clip(kind === 's' && w.clip || w.id + kind, w.id.replace(/-\d+$/, ''), kind === 's' ? w.s : w.en, slow);
  },
  // เล่นเสียงชื่อ k จากชุด pack ถ้าโหลดไม่ได้ให้เครื่องอ่าน text แทน
  clip(k, pack, text, slow = false, max = 12000) {
    const t = ++this.token, a = this.el;
    this.now ||= {}; a.pause();
    if (!this.url(k)) return this.load(pack).then(() => t !== this.token ? undefined : this.url(k) ? this.clip(k, pack, text, slow, max) : this.fallback(text, slow));
    return new Promise(done => {
      const end = () => { if (t === this.token) a.onended = a.onerror = null; done(); };
      a.onended = end;
      a.onerror = () => this.fallback(text, slow).then(end);
      a.src = this.url(k);
      a.preservesPitch = true;
      a.defaultPlaybackRate = a.playbackRate = slow ? 0.65 : 1;
      a.play().catch(e => { if (e.name === 'NotAllowedError' || e.name === 'AbortError') end(); });
      setTimeout(done, max);
    });
  },
  // เล่นเฉพาะช่วง a-b (1/100 วินาที) ของเสียง k
  async part(k, pack, a, b, text) {
    const t = ++this.token, el = this.el; el.pause();
    if (!this.url(k)) await this.load(pack);
    if (t !== this.token) return;
    if (!this.url(k)) return this.fallback(text);
    el.onended = el.onerror = null; el.src = this.url(k); el.preservesPitch = true; el.defaultPlaybackRate = el.playbackRate = .8;
    el.currentTime = Math.max(0, a / 100 - .03);
    try { await el.play(); } catch { return; }
    const f = () => { if (t !== this.token) return; el.currentTime >= b / 100 + .04 ? el.pause() : requestAnimationFrame(f); };
    f();
  },
  fallback(text, slow) {
    return new Promise(done => {
      if (!window.speechSynthesis) return done();
      const r = () => { Music.duck(false); done(); }; Music.duck(true);
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US'; u.rate = slow ? 0.6 : 0.95; u.onend = u.onerror = r;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    });
  },
  stop() { this.token++; this.el.pause(); window.speechSynthesis?.cancel(); Music.duck(false); },
};

// iOS ยอมให้เล่นเสียงเองได้ต่อเมื่อเคยเล่นจากการแตะหนึ่งครั้ง
addEventListener('pointerup', () => { if (!Voice.now) { Voice.el.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='; Voice.el.play().catch(() => {}); } }, { once: true, capture: true });

// เพลงพื้นหลังประจำดินแดน (แต่งด้วย tools/build-music.py) เบาลงเองทุกครั้งที่มีเสียงอ่าน
const Music = {
  want: null, cur: null, bufs: {}, timer: 0, out: null, low: null, busy: false, ready: false,
  get level() { return S.set.bgm ?? 1; },            // 0 ปิด · 1 เบา · 2 ดัง
  vol() { return [0, 0.3, 0.65][this.level]; },
  // บอกว่าหน้านี้ควรเล่นเพลงไหน (null = เงียบ) รอให้นิ่งก่อนเปลี่ยน จะได้ไม่สลับไปมาตอนเลื่อนแผนที่
  scene(id, delay = 250) { if (id === this.want) return; this.want = id; clearTimeout(this.timer); this.timer = setTimeout(() => this.go(), delay); },
  ctx() {
    const c = Sfx.ctx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (!this.out) { this.out = c.createGain(); this.low = c.createGain(); this.out.gain.value = this.vol(); this.low.connect(this.out).connect(c.destination); }
    return c;
  },
  ramp(g, v, s) { const t = Sfx.ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(v, t, s / 3); },
  async buffer(id) {
    if (this.bufs[id]) return this.bufs[id];
    const k = 'bgm-' + id;
    if (!AUDIO[k] && !await Voice.load(k)) return null;
    const b = await new Promise((y, n) => this.ctx().decodeAudioData(Uint8Array.from(atob(AUDIO[k]), c => c.charCodeAt(0)).buffer, y, n));
    // เชื่อมปลายเพลงเข้ากับช่วงก่อนต้นรอบ รอบถัดไปจึงต่อกันสนิทแม้ผ่านการบีบอัดแล้ว
    const r = b.sampleRate, a = Math.round(.3 * r), z = a + Math.round(BGM[id] * r), n = Math.round(.02 * r);
    for (let c = 0; c < b.numberOfChannels; c++) { const x = b.getChannelData(c); for (let i = 0; i < n; i++) x[z - n + i] += (x[a - n + i] - x[z - n + i]) * (i + 1) / n; }
    // เพลงที่ถอดแล้วกินหน่วยความจำมาก เก็บไว้แค่เพลงนี้กับเพลงที่กำลังเล่น
    this.bufs = this.cur ? { [this.cur.id]: this.bufs[this.cur.id] } : {};
    return this.bufs[id] = { b, a: a / r, z: z / r };
  },
  async go() {
    if (!this.ready || this.busy) return;
    const id = this.level ? this.want : null;
    if ((this.cur?.id ?? null) === id) return;
    this.busy = true;
    try {
      const c = this.ctx(), x = id && await this.buffer(id), old = this.cur;
      this.cur = null;
      if (old) { this.ramp(old.g, 0, 1.2); old.src.stop(c.currentTime + 2); }
      if (x) {
        const src = c.createBufferSource(), g = c.createGain();
        src.buffer = x.b; src.loop = true; src.loopStart = x.a; src.loopEnd = x.z; g.gain.value = 0;
        src.connect(g).connect(this.low); src.start(0, x.a); this.ramp(g, 1, 2);
        this.cur = { id, src, g };
      }
      this.busy = false;
      if ((x || !id) && (this.level ? this.want : null) !== id) this.go(); // เปลี่ยนหน้าระหว่างโหลด
    } catch { this.busy = false; }
  },
  duck(on) { if (this.low) this.ramp(this.low, on ? 0.22 : 1, on ? .15 : 1.4); },
  set(n) { if (!n) S.set.bgmWas = this.level || 1; Object.assign(S.set, { bgm: n, ts: Date.now() }); Store.save(); if (this.out && n) this.ramp(this.out, this.vol(), .4); this.go(); },
  // เบราว์เซอร์ยอมให้มีเสียงหลังแตะครั้งแรก และต้องปลุกใหม่หลังสลับแอป
  wake() { if (document.hidden) return; this.ready = true; if (!this.level) return; try { const c = this.ctx(); if (c.state !== 'running') c.resume(); this.go(); } catch {} },
};
for (const e of ['pointerup', 'keydown']) addEventListener(e, () => Music.wake(), true);
document.addEventListener('visibilitychange', () => { if (document.hidden) Sfx.ctx?.suspend(); else if (Music.ready) Music.wake(); });
Voice.el.addEventListener('playing', () => Music.duck(true));
for (const e of ['pause', 'ended', 'error']) Voice.el.addEventListener(e, () => Music.duck(false));

const Sfx = {
  ctx: null,
  tone(f, at, len, type = 'sine', vol = 0.16, to) {
    if (!S.set.sfx) return;
    try {
      const c = this.ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      if (c.state === 'suspended') c.resume();
      const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
      o.type = type; o.frequency.setValueAtTime(f, t);
      if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
      o.connect(g).connect(c.destination); o.start(t); o.stop(t + len);
    } catch {}
  },
  tap() { this.tone(520, 0, 0.07, 'triangle', 0.1); },
  good() { this.tone(660, 0, 0.12, 'triangle'); this.tone(990, 0.09, 0.2, 'triangle'); },
  bad() { this.tone(220, 0, 0.22, 'triangle', 0.16, 140); },
  pop() { this.tone(900, 0, 0.09, 'square', 0.1, 120); },
  flip() { this.tone(380, 0, 0.09, 'sine', 0.12, 620); },
  plank() { this.tone(180, 0, 0.09, 'square', 0.08, 90); this.tone(330, 0.02, 0.08, 'triangle', 0.1); },
  win() { [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, i * 0.1, 0.32, 'triangle', 0.15)); },
};

/* ---------- ความก้าวหน้า ---------- */
const KEY = 'nguang.v1';
const ACTS = ['cards', 'pop', 'match', 'spell', 'bridge'];
const NEED = 6;              // เกณฑ์ดาวแบบเดิม เก็บไว้ให้คนที่เคยเปิดบทด้วยเกมยังเปิดอยู่
const PASS = 12, QUIZ = 15;  // เกณฑ์ผ่านด่านทดสอบ
const today = () => Mem.dayOf(Date.now());
const blank = (epoch = 0) => ({ epoch, les: {}, boss: {}, w: {}, days: {}, place: { start: -1, open: 0, right: 0, asked: 0, ts: 0, hist: [] }, tc: { tests: [], parts: {} }, nv: {}, nvAt: null, gl: {}, set: { goal: 50, sfx: true, bgm: 1, ts: 0 } });

// รวมความก้าวหน้าจากสองแหล่งโดยไม่ให้อะไรหาย: ดาวเอาค่ามาก, คำเอาครั้งล่าสุด
// epoch เพิ่มเมื่อผู้ใช้กดเริ่มใหม่ ฝั่งที่ใหม่กว่าจะแทนทั้งชุด
function merge(a, b) {
  a = { ...blank(), ...a }; b = { ...blank(), ...b };
  if (a.epoch !== b.epoch) return structuredClone(a.epoch > b.epoch ? a : b);
  const max = (x = {}, y = {}) => { const o = { ...x }; for (const k in y) o[k] = Math.max(o[k] || 0, y[k]); return o; };
  const o = blank(a.epoch);
  for (const k of new Set([...Object.keys(a.les), ...Object.keys(b.les)])) o.les[k] = max(a.les[k], b.les[k]);
  o.boss = max(a.boss, b.boss); o.days = max(a.days, b.days);
  o.w = { ...a.w }; for (const k in b.w) if (!o.w[k] || b.w[k][2] > o.w[k][2]) o.w[k] = [...b.w[k]];
  // ผลวัดระดับใช้ครั้งล่าสุด แต่ระดับที่เคยเปิดแล้วไม่ถูกปิดกลับ
  o.place = { ...((b.place.ts || 0) > (a.place.ts || 0) ? b.place : a.place), open: Math.max(a.place.open || 0, b.place.open || 0) };
  const past = {}; for (const h of [...(a.place.hist || []), ...(b.place.hist || [])]) past[h.ts] = h;
  o.place.hist = Object.values(past).sort((x, y) => x.ts - y.ts).slice(-10);
  // นิยาย: ดาวต่อตอนเอาค่ามาก ที่คั่นหน้าเอาครั้งล่าสุด
  o.nv = max(a.nv, b.nv); o.nvAt = (b.nvAt?.ts || 0) > (a.nvAt?.ts || 0) ? b.nvAt : a.nvAt;
  o.gl = max(a.gl, b.gl); // ดาวบทเรียนไวยากรณ์
  const tests = {}; for (const t of [...a.tc.tests, ...b.tc.tests]) tests[t.ts] = t;
  o.tc.tests = Object.values(tests).sort((x, y) => x.ts - y.ts).slice(-12);
  o.tc.parts = { ...a.tc.parts }; for (const k in b.tc.parts) if (!(o.tc.parts[k]?.[2] >= b.tc.parts[k][2])) o.tc.parts[k] = [...b.tc.parts[k]];
  o.set = { ...((b.set.ts || 0) > (a.set.ts || 0) ? b.set : a.set) };
  return o;
}
const stable = v => v && typeof v === 'object' && !Array.isArray(v)
  ? `{${Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + stable(v[k])).join()}}` : JSON.stringify(v);

let S = (() => { try { return merge(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch { return blank(); } })();

// ในบัญชี Claude เก็บได้เอกสารละไม่เกิน 256 KB จึงย่อบันทึกคำก่อนส่ง (เรียนครบทุกคำเหลือราวครึ่งเดียว) และอ่านแบบเดิมได้ด้วย
// wz: { บท: "เลขคำ.ขั้น.นัด-แก้.แก้.คงทน.ยาก.ครั้ง.แก้-ทวน" } เวลาเป็นฐาน 36
const Pack = {
  zip(s) {
    const { w, ...o } = s, wz = {}, t = n => n.toString(36);
    for (const id in w) { const r = w[id], [, les, n] = /^(.*)-(\d+)$/.exec(id) || []; if (!les) continue; (wz[les] ||= []).push(r.length < 7 ? [n, ...r].join('_') : [n, r[0], t(r[1] - r[2]), t(r[2]), r[3], r[4], r[5], t(r[2] - r[6])].join('_')); }
    for (const k in wz) wz[k] = wz[k].join(' '); return { ...o, w: {}, wz };
  },
  open(d) {
    const { wz, ...o } = d; if (!wz) return o; const w = { ...o.w }, t = x => parseInt(x, 36);
    for (const k in wz) for (const x of wz[k].split(' ')) { const [n, ...r] = x.split('_'); w[`${k}-${n}`] ||= r.length < 7 ? r.map(Number) : [+r[0], t(r[2]) + t(r[1]), t(r[2]), +r[3], +r[4], +r[5], t(r[2]) - t(r[6])]; }
    return { ...o, w };
  },
};
const Store = {
  where: 'local', doc: null, cloud: null, timer: 0, busy: false,
  onSave: null,   // cloud.js ใช้ส่งขึ้นบัญชีบนเว็บ
  stale: () => false, // cloud.js บอกว่าแท็บอื่นเปลี่ยนบัญชีไปแล้ว ห้ามเขียนข้อมูลของบัญชีเดิมทับ
  raw: null, back: 0,
  save() {
    if (this.stale()) return;
    try { const old = localStorage.getItem(KEY); if (old && old !== this.raw) S = merge(S, JSON.parse(old)); } catch {} // แท็บอื่นเพิ่งบันทึก
    try { localStorage.setItem(KEY, this.raw = JSON.stringify(S)); } catch {}
    clearTimeout(this.timer); this.timer = setTimeout(() => this.push(), 1200);
    this.onSave?.();
  },
  // เมื่อเปิดใน Claude จะเก็บในบัญชีของผู้เรียนด้วย จึงเรียนต่อได้จากทุกเครื่อง
  async connect(onChange) {
    if (!window.claude?.use) return;
    try {
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
      const id = db && user && await user.id();
      if (!id) return;
      const doc = db.doc(`data/users/${id}/progress`);
      doc.onSnapshot(snap => {
        if (!snap.exists && snap.metadata?.fromCache) return;
        const data = snap.exists ? Pack.open(JSON.parse(JSON.stringify(snap.data()))) : blank();
        if (!snap.metadata?.fromCache) { this.cloud = data; this.doc = doc; this.where = 'cloud'; }
        const next = merge(S, data), changed = stable(next) !== stable(S);
        S = next; if (changed) try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
        onChange(changed); this.push();
      }, () => { this.where = 'local'; onChange(false); });
    } catch {}
  },
  async push() {
    if (!this.doc || this.busy || stable(merge(this.cloud, S)) === stable({ ...blank(), ...this.cloud })) return;
    this.busy = true;
    const sent = merge(this.cloud, S);
    try { await this.doc.set(Pack.zip(sent)); this.cloud = sent; this.where = 'cloud'; }
    catch { this.where = 'local'; clearTimeout(this.timer); this.timer = setTimeout(() => this.push(), 30000); }
    this.busy = false;
    if (this.where === 'cloud' && stable(merge(this.cloud, S)) !== stable(this.cloud)) this.save();
  },
};

// เปิดไว้หลายแท็บ: อีกแท็บบันทึกอะไรให้รวมเข้ามาด้วย จะได้ไม่เขียนทับกัน
addEventListener('storage', e => {
  if (e.key !== KEY || !e.newValue || Store.stale()) return;
  try { const next = merge(S, JSON.parse(e.newValue)); if (stable(next) !== stable(S)) { S = next; Store.moved?.(true); }
    // สองแท็บบันทึกพร้อมกัน ฝั่งที่เขียนก่อนอาจถูกทับ: ของแท็บนี้ที่ยังไม่อยู่ในนั้นให้เขียนคืน
    if (stable(merge(blank(), JSON.parse(e.newValue))) !== stable(S)) { clearTimeout(Store.back); Store.back = setTimeout(() => Store.save(), 400); } } catch {}
});

const P = {
  addXp(n) { const d = today(); S.days[d] = (S.days[d] || 0) + n; Store.save(); },
  xp: () => Object.values(S.days).reduce((a, b) => a + b, 0),
  todayXp: () => S.days[today()] || 0,
  streak() { let d = today(), n = 0; if (!S.days[d]) d--; while (S.days[d]) n++, d--; return n; },
  best() { let top = 0, n = 0, was = 0; for (const d of Object.keys(S.days).filter(k => S.days[k]).map(Number).sort((a, b) => a - b)) { n = d === was + 1 ? n + 1 : 1; was = d; top = Math.max(top, n); } return top; }, // ต่อเนื่องนานสุดที่เคยทำได้
  // ไวยากรณ์ ฝึกพูด และแต่งประโยคช่วยเติมดาวได้ แต่เต็มบทยังเป็น 15 ดาวของเดิมจึงไม่เปลี่ยน
  stars: id => Math.min(15, [...ACTS, 'gram', 'talk', 'write'].reduce((n, a) => n + (S.les[id]?.[a] || 0), 0)),
  setStars(id, act, n) { const l = S.les[id] ||= {}; const up = n > (l[act] || 0); if (up) l[act] = n; Store.save(); return up; },
  passed: i => LEVELS.some((L, j) => j >= i && (S.boss[L.id] || 0) >= PASS),
  // จบบทเมื่อเรียนบัตรคำครบชุด เกมและกิจกรรมอื่นเป็นของเสริม ไม่ต้องเล่นก็ไปต่อได้
  finished: id => !!S.les[id]?.cards || P.stars(id) >= NEED,
  // ระดับถัดไปเปิดเมื่อจบทุกบทของระดับก่อน หรือผ่านด่านทดสอบเพื่อข้าม
  levelOpen: i => i <= S.place.open || P.passed(i - 1) || LEVELS[i - 1].lessons.every(l => P.finished(l.id)),
  isNew: () => !S.place.ts && !P.xp() && !Object.keys(S.les).length && !Object.keys(S.boss).length,
  open(l) {
    if (l.level === 'tc') return true;
    const i = LEVELS.findIndex(L => L.id === l.level);
    if (P.passed(i) || i < S.place.open) return true;
    return P.levelOpen(i) && (l.n === 1 || P.finished(`${l.level}-${l.n - 1}`));
  },
  // บทที่ควรเรียนต่อ: บทแรกที่เปิดแล้วแต่ยังไม่จบบัตรคำ ของระดับสูงสุดที่เปิด
  current() {
    const top = LEVELS.findLastIndex((L, i) => P.levelOpen(i));
    return LEVELS[top].lessons.find(l => P.open(l) && !P.finished(l.id)) || LEVELS[top].id + '-boss';
  },
  // จังหวะทวนอยู่ใน memory.js · g: 1 ลืม, 2 เกือบลืม, 3 จำได้
  rate(w, g) { S.w[w.id] = Mem.rate(S.w[w.id], g); Store.save(); },
  // ตอบผิดในเกม: ถ้าเคยเรียนแล้วนัดกลับมาทวนในสิบนาที
  slip(w) { if (S.w[w.id]) { S.w[w.id] = Mem.slip(S.w[w.id]); Store.save(); } },
  dueAt: w => Mem.read(S.w[w.id]).due,
  // คำที่ถึงนัด: คำที่เพิ่งเริ่มจำมาก่อน แล้วตามด้วยคำที่เสี่ยงลืมที่สุด
  due() {
    const now = Date.now(), k = w => (Mem.read(S.w[w.id]).stage ? 1 : 0) + Mem.chance(S.w[w.id], now);
    return P.known().filter(w => P.dueAt(w) <= now).map(w => [k(w), w]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  },
  known: () => WORDS.filter(w => S.w[w.id]),
};

/* ---------- ประกาย ---------- */
const Fx = {
  bits: [], on: false,
  burst(x, y, n = 24, colors = ['#ff6b57', '#ffd24a', '#25b3c2', '#ffffff', '#7ac74f'], power = 7) {
    if (calm.matches) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, v = power * (0.35 + Math.random());
      this.bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - power * 0.4, r: 3 + Math.random() * 5, c: colors[i % colors.length], life: 1, spin: Math.random() * 6, s: Math.random() < 0.5 });
    }
    if (!this.on) { this.on = true; requestAnimationFrame(() => this.tick()); }
  },
  at(el, n, colors, power) { const r = el.getBoundingClientRect(); this.burst(r.left + r.width / 2, r.top + r.height / 2, n, colors, power); },
  rain() { for (let i = 0; i < 5; i++) setTimeout(() => $('.g-end') && this.burst(innerWidth * (0.15 + Math.random() * 0.7), innerHeight * (0.15 + Math.random() * 0.25), 26, undefined, 8), i * 220); },
  tick() {
    const c = $('#fx'), g = c.getContext('2d'), d = Math.min(devicePixelRatio || 1, 2);
    if (c.width !== innerWidth * d | 0 || c.height !== innerHeight * d | 0) { c.width = innerWidth * d; c.height = innerHeight * d; }
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight);
    this.bits = this.bits.filter(b => (b.life -= 0.016) > 0 && b.y < innerHeight + 20);
    for (const b of this.bits) {
      b.vy += 0.22; b.vx *= 0.985; b.x += b.vx; b.y += b.vy; b.spin += 0.15;
      g.save(); g.globalAlpha = Math.min(1, b.life * 2); g.translate(b.x, b.y); g.rotate(b.spin); g.fillStyle = b.c;
      if (b.s) g.fillRect(-b.r, -b.r / 2, b.r * 2, b.r); else { g.beginPath(); g.arc(0, 0, b.r * 0.7, 0, 6.3); g.fill(); }
      g.restore();
    }
    if (this.bits.length) requestAnimationFrame(() => this.tick()); else this.on = false;
  },
};
