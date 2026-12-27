// คำอธิบายความยากของแต่ละระดับ และแบบทดสอบวัดระดับ
// เทียบชั้นเรียน: เป้าหมาย CEFR ของกระทรวงศึกษาธิการ (ป.6 = A1, ม.3 = A2, ม.6 = B1)
const GUIDE = {
  a1: { hard: 'ง่ายที่สุด', color: '#0b7f92', who: 'เพิ่งเริ่มเรียน หรือลืมไปเกือบหมดแล้ว', can: 'ทักทาย แนะนำตัว บอกเวลา สั่งอาหาร ด้วยประโยคสั้น ๆ', gram: 'is / am / are, ปัจจุบันกาล', school: 'เป้าหมายของนักเรียนที่จบ ป.6', eg: 'a1-8-1' },
  a2: { hard: 'ง่าย', color: '#2c7d3f', who: 'พูดประโยคสั้น ๆ ได้ แต่ยังเล่าเรื่องต่อเนื่องไม่คล่อง', can: 'เล่ากิจวัตร ซื้อของ เดินทาง พูดเรื่องที่ผ่านมาแล้วแบบง่าย ๆ', gram: 'อดีตกาล, will, การเปรียบเทียบ', school: 'เป้าหมายของนักเรียนที่จบ ม.3', eg: 'a2-3-1' },
  b1: { hard: 'ปานกลาง', color: '#17407a', who: 'เอาตัวรอดในต่างประเทศได้ แต่ยังติดเวลาคุยเรื่องยาว ๆ', can: 'บอกความรู้สึกและเหตุผล คุยเรื่องงาน จับใจความหลักของข่าวได้', gram: 'have + ช่อง 3, ประโยคถูกกระทำ, if แบบที่ 1–2', school: 'เป้าหมายของนักเรียนที่จบ ม.6', eg: 'b1-2-2' },
  b2: { hard: 'ค่อนข้างยาก', color: '#b8473a', who: 'สื่อสารได้คล่องแล้ว อยากใช้ให้เป็นธรรมชาติและแม่นขึ้น', can: 'ถกเถียงแสดงความเห็น อ่านบทความ ใช้ภาษาอังกฤษในที่ทำงาน', gram: 'if แบบที่ 3, กริยาวลี, ประโยคซับซ้อน', school: 'สูงกว่าเป้าหมายที่ตั้งไว้ตอนจบ ม.6', eg: 'b2-8-2' },
  c1: { hard: 'ยาก', color: '#6b4fa8', who: 'ใช้ภาษาอังกฤษทำงานหรือเรียนได้สบาย อยากให้ละเอียดและเป็นทางการขึ้น', can: 'อ่านบทความวิชาการ เขียนรายงาน โต้แย้งอย่างเป็นระบบ จับความหมายแฝงได้', gram: 'สลับกริยามาหน้าประธานเพื่อเน้น, will have + ช่อง 3, ประโยคย่อขึ้นต้นด้วย -ing', school: 'สูงกว่าเป้าหมายของโรงเรียนไทยมาก', eg: 'c1-8-1' },
  c2: { hard: 'ยากที่สุด', color: '#8a5a00', who: 'คล่องมากแล้ว อยากเลือกคำได้แม่นและเข้าใจน้ำเสียงทุกแบบ', can: 'เข้าใจแทบทุกอย่างที่อ่านและฟัง สรุปและเรียบเรียงใหม่ได้อย่างเป็นธรรมชาติ', gram: 'were it not for, lest, ประโยคทางการและภาษาวรรณกรรม', school: 'ระดับสูงสุดของกรอบ CEFR', eg: 'c2-2-1' },
};

const hardBars = (i, dark) => `<span class="hard ${dark ? 'dk' : ''}" role="img" aria-label="ความยาก ${i + 1} จาก ${LEVELS.length}">${LEVELS.map((_, k) => `<i class="${k <= i ? 'on' : ''}" style="height:${7 + k * 3}px"></i>`).join('')}</span>`;

/* ---------- เครื่องคำนวณ ----------
   ความสามารถ θ อยู่บนเส้นเดียวกับระดับ: ข้อระดับ i (A1 = 0 … C2 = 5) ยากเท่ากับ θ = i
   ผ่านระดับ i เมื่อ θ ถึง i + 0.15 คือตอบข้อระดับนั้นถูกราวสองในสาม โอกาสตอบถูกเผื่อการเดา 1 ใน 4 และการพลาดเผลอไว้แล้ว
   หนึ่งคำตอบ = [รหัสข้อ, ถูกหรือไม่] รหัสขึ้นต้นด้วยทักษะ v g l r ตามด้วยระดับ */
const SKILLS = [
  { k: 'v', th: 'คำศัพท์', art: 'books', how: 'เลือกคำที่เติมแล้วประโยคสมบูรณ์ หรือเลือกความหมายของคำ' },
  { k: 'g', th: 'ไวยากรณ์', art: 'puzzle-piece', how: 'เลือกคำที่ทำให้ประโยคถูกหลัก' },
  { k: 'l', th: 'การฟัง', art: 'headphone', how: 'เปิดเสียงให้พร้อม ฟังได้ข้อละ 2 ครั้ง คำถามเป็นภาษาอังกฤษ กดดูเป็นภาษาไทยได้' },
  { k: 'r', th: 'การอ่าน', art: 'open-book', how: 'อ่านข้อความสั้น ๆ แล้วตอบคำถาม ไม่จับเวลา' },
];
const Cat = {
  slope: 1.7, grid: Array.from({ length: 81 }, (_, i) => -1 + i / 10),
  p(th, b) { return .25 + .71 / (1 + Math.exp(-this.slope * (th - b))); },
  lvOf: id => LEVELS.findIndex(L => L.id === id.slice(2, 4)),
  post(log, mu, sd) {
    const w = this.grid.map(t => { let x = -((t - mu) ** 2) / (2 * sd * sd); for (const [id, hit] of log) { const p = this.p(t, this.lvOf(id)); x += Math.log(hit ? p : 1 - p); } return x; });
    const m = Math.max(...w), e = w.map(x => Math.exp(x - m)), s = e.reduce((a, b) => a + b, 0); return e.map(x => x / s);
  },
  mean(d) { return d.reduce((s, w, i) => s + w * this.grid[i], 0); },
  // ระดับที่ผ่านแล้ว -1 = ยังไม่ถึง A1
  level: th => Math.max(-1, Math.min(LEVELS.length - 1, Math.floor(th - .15 + 1e-9))),
  // ตำแหน่งบนแถบ 7 ช่อง (ก่อน A1 ถึง C2) เป็นเปอร์เซ็นต์
  pos: th => Math.max(3, Math.min(100, (th + .85) / 7 * 100)),
  mass(d) { const o = Array(LEVELS.length + 1).fill(0); d.forEach((w, i) => { o[this.level(this.grid[i]) + 1] += w; }); return o; },
  // ผลรวมใช้ทุกคำตอบ ส่วนรายทักษะเริ่มจากผลรวมแล้วขยับตามคำตอบของทักษะนั้น
  est(log) {
    const all = this.post(log, 2, 1.8), th = this.mean(all), mass = this.mass(all), lv = mass.indexOf(Math.max(...mass)) - 1;
    const skills = SKILLS.map(({ k }) => { const own = log.filter(a => a[0][0] === k); return own.length ? +this.mean(this.post(own, th, .8)).toFixed(2) : null; });
    return { th, lv, conf: mass[lv + 1], next: lv + 2 < mass.length ? mass[lv + 2] : 0, prev: lv >= 0 ? mass[lv] : 0, skills };
  },
  ids(k, i) { const L = LEVELS[i].id, own = PT[k][L].map((_, n) => `${k}-${L}-${n}`); return k === 'v' ? [own, LEVELS[i].lessons.flatMap(l => l.words.map(w => 'v-' + w.id))] : [own]; },
  // เลือกข้อที่ยากใกล้ฝีมือที่ประเมินได้ตอนนี้ และเลี่ยงข้อที่เจอในการสอบครั้งก่อน
  pick(k, log, seen = []) {
    const used = new Set(log.map(a => a[0])), own = log.filter(a => a[0][0] === k);
    const base = log.length < 2 ? 1 : this.mean(this.post(own, this.mean(this.post(log, 2, 1.8)), .8));
    const order = LEVELS.map((_, i) => [Math.abs(i - base) + (log.length < 2 ? 0 : Math.random() * .7), i]).sort((a, b) => a[0] - b[0]);
    for (const old of [false, true]) for (const [, i] of order) {
      const pools = this.ids(k, i); if (own.length % 2) pools.reverse();
      for (const pool of pools) { const free = pool.filter(id => !used.has(id) && (old || !seen.includes(id))); if (free.length) return free[Math.random() * free.length | 0]; }
    }
  },
  // ผู้เริ่มจากศูนย์ไม่ต้องทำครบทุกข้อ
  enough(log) { return log.length >= 10 && this.mass(this.post(log, 2, 1.8))[0] > .95; },
  item(id) {
    const [k, L, a, b] = id.split('-'), i = LEVELS.findIndex(x => x.id === L);
    if (b) {
      const w = BY_ID[id.slice(2)], others = shuffle(LEVELS[i].lessons.flatMap(l => l.words).filter(x => x !== w && x.th !== w.th)).slice(0, 3);
      return { id, k, i, ask: 'คำนี้แปลว่าอะไร', en: w.en, opts: [w.th, ...others.map(x => x.th)] };
    }
    const r = PT[k][L][a], th = PT_TH[k][L][a];
    if (k === 'l') return { id, k, i, say: r[0], ask: r[1], opts: r.slice(2), th };
    if (k === 'r') return { id, k, i, read: r[0], ask: r[1], opts: r.slice(2), th };
    return { id, k, i, gap: r[0], ask: k === 'v' ? 'เลือกคำที่เหมาะที่สุด' : 'เลือกคำที่ถูกหลักไวยากรณ์', opts: r.slice(1), th };
  },
};

// แบบทดสอบที่ทำค้างไว้ เก็บในเครื่องเพื่อทำต่อได้
const Draft = {
  key: 'nguang.pt',
  get() { try { const d = JSON.parse(localStorage.getItem(this.key)); return d && d.log?.length && Date.now() - d.ts < 3 * 864e5 && d.log.every(a => Cat.lvOf(a[0]) >= 0) ? d : null; } catch { return null; } },
  set(d) { try { d ? localStorage.setItem(this.key, JSON.stringify({ ...d, ts: Date.now() })) : localStorage.removeItem(this.key); } catch {} },
};

// แถบระดับรายทักษะ
const skillBars = skills => `<div class="skb">${SKILLS.map((s, n) => { const t = skills[n], i = t === null ? -1 : Cat.level(t); return `<div><span>${s.th}</span><i class="rail6"><b style="width:${t === null ? 0 : Cat.pos(t)}%;background:${i < 0 ? '#8fb9c0' : GUIDE[LEVELS[i].id].color}"></b></i><strong>${t === null ? 'ไม่ได้วัด' : i < 0 ? 'ก่อน A1' : LEVELS[i].code}</strong></div>`; }).join('')}<div class="ax" aria-hidden="true"><span></span><i>${['', ...LEVELS.map(L => L.code)].map(c => `<u>${c}</u>`).join('')}</i><strong></strong></div></div>`;

// คำแปลไทยซ่อนไว้ใต้ภาษาอังกฤษ กดปุ่มจึงเห็น ใช้ทั้งในข้อสอบการฟังและหน้าเฉลย
const thai = t => t ? `<small class="thx" lang="th">${esc(t)}</small>` : '';
const thaiBtn = () => '<button type="button" class="slow thb" aria-pressed="false">ดูภาษาไทย</button>';
const thaiTap = (e, box) => { const b = e.target.closest('.thb'); if (!b) return false; const on = box.classList.toggle('th-on'); b.setAttribute('aria-pressed', on); b.textContent = on ? 'ซ่อนภาษาไทย' : 'ดูภาษาไทย'; Sfx.tap(); return true; };

/* ---------- ตัวแบบทดสอบ ----------
   per = จำนวนข้อต่อทักษะ (ละเอียด 10, เร็ว 4) */
Games.place = (stage, opt, api) => {
  const { per, seen = [] } = opt, log = opt.log || [], skip = opt.skip || []; let cur, pick = null, plays = 0, sec = -1, lv = 1;
  const total = () => per * (SKILLS.length - skip.length);
  stage.className = 'g-place';
  stage.innerHTML = `<div class="stairs" id="stairs" aria-hidden="true">${LEVELS.map((L, i) => `<div style="height:${25 + i * 9}%;border-image-source:url(img/gm-step-${i + 1}.webp)"><b>${L.code}</b></div>`).join('')}<div class="climber">${mascot('idle', 'scholar')}</div></div><div class="ptq" id="ptq"></div>`;
  const box = $('#ptq', stage), climber = $('.climber', stage);
  const stand = () => { climber.style.left = (lv + .5) * 100 / LEVELS.length + '%'; climber.style.bottom = 25 + lv * 9 + '%'; };
  const next = () => {
    if (!api.alive()) return; Voice.stop();
    const s = SKILLS.findIndex(({ k }) => !skip.includes(k) && log.filter(a => a[0][0] === k).length < per);
    api.progress(Math.min(1, log.length / total()));
    if (s < 0 || Cat.enough(log)) { Draft.set(null); return api.done({ log, ...Cat.est(log), per }); }
    if (log.length > 1) lv = Math.max(0, Cat.level(Cat.est(log).th)); stand();
    if (s !== sec) { sec = s; return intro(SKILLS[s]); }
    ask(Cat.item(Cat.pick(SKILLS[s].k, log, seen)));
  };
  const intro = s => {
    stage.classList.remove('read');
    const parts = SKILLS.filter(x => !skip.includes(x.k));
    box.innerHTML = `<div class="ptin">${pic(s.art)}<p class="n">ส่วนที่ ${parts.indexOf(s) + 1} จาก ${parts.length}</p><h2>${s.th}</h2><p>${s.how}</p></div><button type="button" class="btn wide" id="pt-go">เริ่มส่วนนี้</button>${s.k === 'l' ? '<button type="button" class="slow wide" id="pt-mute">ตอนนี้ฟังไม่ได้ ข้ามส่วนการฟัง</button>' : ''}`;
    $('#pt-go', box).onclick = () => { Sfx.tap(); next(); };
    if (s.k === 'l') { LEVELS.forEach((L, i) => Math.abs(i - lv) < 2 && Voice.load('pl-' + L.id)); $('#pt-mute', box).onclick = () => { skip.push('l'); for (let i = log.length; i--;) if (log[i][0][0] === 'l') log.splice(i, 1); keep(); next(); }; }
  };
  const keep = () => Draft.set({ per, log, skip });
  const hear = async () => {
    if (plays >= 2) return; plays++; const it = cur, b = $('#s1', box), note = $('#lst', box); b.disabled = true; note.textContent = 'กำลังเล่นเสียง';
    await Voice.clip('p' + it.id, 'pl-' + LEVELS[it.i].id, it.say, false, 60000);
    if (cur !== it || !b.isConnected) return; b.disabled = plays >= 2; note.textContent = plays >= 2 ? 'ฟังครบ 2 ครั้งแล้ว' : 'ฟังได้อีก 1 ครั้ง';
  };
  const ask = it => {
    cur = it; pick = null; plays = 0; box.classList.remove('th-on'); stage.classList.toggle('read', !!it.read); stage.scrollTop = 0;
    box.innerHTML = `<p class="n">${SKILLS[sec].th} · ข้อ ${log.length + 1} จาก ${total()}</p>
      ${it.read ? `<article class="paper"><p>${esc(it.read)}</p></article>` : it.say ? `<div class="aud lis">${speakBtn('s1', 1)}<span id="lst" role="status"></span></div>` : ''}
      <div class="ask1" id="ask1"><p class="${it.read || it.say ? 'tqq' : ''}">${esc(it.ask)}</p>${it.say ? thai(it.th[1]) : ''}${it.gap ? `<p class="sent">${esc(it.gap).replace('___', '<u></u>')}</p>` : it.en ? `<p class="en">${esc(it.en)}</p>` : ''}</div>
      <div class="opts ${it.read || it.say ? 'one' : ''}" id="opts">${shuffle(it.opts).map(o => `<button type="button" class="opt ${it.en ? '' : 'eng'}" data-o="${it.opts.indexOf(o)}" aria-pressed="false">${it.say ? `<span>${esc(o)}${thai(it.th[2 + it.opts.indexOf(o)])}</span>` : esc(o)}</button>`).join('')}</div>
      ${it.say ? thaiBtn() : ''}<button type="button" class="slow wide" id="pt-next">ไม่แน่ใจ ข้ามข้อนี้</button>`;
    anim($('#ask1', box), { opacity: [0, 1], transform: ['translateY(10px)', 'none'] }, 200);
    if (it.say) { $('#s1', box).onclick = hear; hear(); }
  };
  // ไม่เฉลยระหว่างสอบ และเปลี่ยนคำตอบได้ก่อนกดไปต่อ
  box.onclick = e => {
    if (thaiTap(e, box)) return;
    const b = e.target.closest('.opt'), n = $('#pt-next', box);
    if (b) { pick = cur.opts[b.dataset.o]; Sfx.tap(); $$('.opt', box).forEach(x => { x.classList.toggle('pick', x === b); x.setAttribute('aria-pressed', x === b); }); n.className = 'btn wide'; n.textContent = 'ข้อต่อไป'; }
    else if (n && e.target.closest('#pt-next') === n) { log.push([cur.id, pick === cur.opts[0] ? 1 : 0, pick]); keep(); next(); }
  };
  next();
};
