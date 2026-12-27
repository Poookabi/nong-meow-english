// หมวด TOEIC: ฝึกแยกพาร์ต จำลองสอบย่อย และประเมินช่วงคะแนน
const PARTS = [
  { n: 1, sec: 'l', th: 'ภาพถ่าย', real: 6, how: 'ฟังสี่ประโยค เลือกข้อที่ตรงกับภาพ', art: 'camera' },
  { n: 2, sec: 'l', th: 'ถาม–ตอบ', real: 25, how: 'ฟังคำถาม เลือกคำตอบที่เหมาะที่สุด', art: 'left-speech-bubble' },
  { n: 3, sec: 'l', th: 'บทสนทนา', real: 39, how: 'ฟังคนคุยกัน แล้วตอบสามข้อ', art: 'busts-in-silhouette' },
  { n: 4, sec: 'l', th: 'บทพูดเดี่ยว', real: 30, how: 'ฟังประกาศหรือข้อความเสียง แล้วตอบสามข้อ', art: 'megaphone' },
  { n: 5, sec: 'r', th: 'เติมประโยค', real: 30, how: 'เลือกคำที่ถูกทั้งไวยากรณ์และความหมาย', art: 'pencil' },
  { n: 6, sec: 'r', th: 'เติมเนื้อความ', real: 16, how: 'เติมสี่ช่องในอีเมลหรือประกาศ', art: 'page-with-curl' },
  { n: 7, sec: 'r', th: 'อ่านจับใจความ', real: 54, how: 'อ่านโฆษณา อีเมล แชต และข่าว', art: 'newspaper' },
];
// คะแนนขั้นต่ำต่อส่วนตามตารางเทียบ TOEIC L&R กับ CEFR ของ ETS: [ระดับ, การฟัง, การอ่าน]
const BANDS = [['A1', 60, 60], ['A2', 110, 115], ['B1', 275, 275], ['B2', 400, 385], ['C1', 490, 455]];
const bandOf = (v, col) => BANDS.findLastIndex(b => v >= b[col]);

const Tc = {
  // หนึ่ง unit = หนึ่งหน้าจอ: สิ่งเร้าหนึ่งชิ้น + คำถาม 1–4 ข้อ
  units(p, from = TOEIC) {
    // ตัวเลือกที่เป็นตำแหน่ง [1]–[4] เรียงตามเลข นอกนั้นสลับ
    const src = from['p' + p], mix = o => /^\[\d]$/.test(o[0].t) ? o.sort((a, b) => a.t < b.t ? -1 : 1) : shuffle(o), q = (stem, opts, why) => ({ q: stem, opts: mix(opts.map((t, k) => ({ t, k }))), why, pick: null });
    return src.map((u, i) => p === 1 ? { p, i, u, qs: [q('', u.o, u.why)] }
      : p === 2 ? { p, i, u, qs: [q('', u.slice(1, 4), u[4])] }
      : p === 5 ? { p, i, u, qs: [q(u[0], u.slice(1, 5), u[5])] }
      : { p, i, u, qs: u.qs.map(r => ({ ...q(r[0], r.slice(1, 5), r[5]), ...(p === 6 && r[1].length > 30 ? { long: 1 } : {}) })) }).filter(x => p !== 1 || x.u.img);
  },
  mock: () => [[1, 3], [2, 6], [3, 2], [4, 1], [5, 8], [6, 1], [7, 2]].flatMap(([p, n]) => shuffle(Tc.units(p)).slice(0, n)),
  clips(x) {
    if (x.full) { // ข้อสอบเต็มชุด: เสียงแบ่งเป็นชุดย่อย (tools/build-audio.py --toeic)
      const pack = `tf-${x.p}-${Math.floor(x.i / (x.p === 2 ? 13 : x.p === 1 ? 6 : 5))}`, id = `f-p${x.p}-${x.i}`;
      if (x.p > 2) return [[id, pack, x.p === 3 ? x.u.say.map(s => s[1]).join(' ') : x.u.text]];
      return [...(x.p === 2 ? [[id + '-q', pack, x.u[0]]] : []), ...x.qs[0].opts.flatMap((o, n) => [['L-' + 'ABCD'[n], 'tf-1-0', 'ABCD'[n]], [`${id}-${o.k}`, pack, o.t]])];
    }
    if (x.p === 1 || x.p === 2) return [...(x.p === 2 ? [[`p2-${x.i}-q`, 'tl-2', x.u[0]]] : []), ...x.qs[0].opts.flatMap((o, n) => [['L-' + 'ABCD'[n], 'tl-1', 'ABCD'[n]], [`p${x.p}-${x.i}-${o.k}`, 'tl-' + x.p, o.t]])];
    return [[`p${x.p}-${x.i}`, 'tl-' + x.p, x.p === 3 ? x.u.say.map(s => s[1]).join(' ') : x.u.text]];
  },
  seq: 0,
  async play(x, alive, slow) {
    const me = ++this.seq;
    for (const [k, pack, text] of this.clips(x)) {
      if (me !== this.seq || !alive()) return false;
      await Voice.clip(k, pack, text, slow, 90000); await wait(/^L-/.test(k) ? 60 : 380);
    }
    return me === this.seq && alive();
  },
  stop() { this.seq++; Voice.stop(); },
  scene: u => `<img class="scene" src="img/tq-${u.img}.webp" alt="ภาพประกอบโจทย์" width="900" height="600">`,
  warm: units => units.forEach(x => { if (x.p === 1) new Image().src = `img/tq-${x.u.img}.webp`; }), // โหลดภาพไว้ก่อนถึงข้อ
  // แถบเสียง: คลื่นขยับเมื่อเสียงเล่น และวงนับถอยหลังเวลาตอบ
  player: (a = `<span class="ear">${pic('headphone', 'mini')}</span>`, b = '') => `<div class="aud lis">${a}<div><span class="eq" aria-hidden="true">${'<i></i>'.repeat(22)}</span><span id="lst" role="status"></span></div><b class="cdr" aria-hidden="true" hidden></b>${b}</div>`,
  say(stage, text, on = false, s = 0, of = 1) {
    const l = $('#lst', stage); if (!l) return; const box = l.closest('.lis'), r = $('.cdr', box);
    l.textContent = text; box.classList.toggle('on', on); r.hidden = !s; r.textContent = s; r.style.setProperty('--p', s / of);
  },
  // หน้าคั่นก่อนเริ่มส่วน: ภาพน้องเหมียว ตัวเลขสำคัญ และกติกา
  gate: (cat, h, nums, rules, id, go) => `<div class="gate">${hero3d(cat, 'น้องเหมียวพร้อมสอบ', 'rd')}<section class="pan up2"><h2>${h}</h2><div class="nums3">${nums.map(([n, t]) => `<p><b>${n}</b>${t}</p>`).join('')}</div><ul class="rules">${rules.map(([a, t]) => `<li>${pic(a)}<span>${t}</span></li>`).join('')}</ul><button type="button" class="btn wide" id="${id}">${go}</button></section></div>`,
  grid: (rows, cls = '') => `<table class="${cls}">${rows.map((r, i) => `<tr>${r.map(c => i ? `<td>${esc(c)}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table>`,
  html(x, solved) {
    const text = (t, x) => esc(t).replace(x.p === 6 ? /\[(\d)\]/g : /$^/, (_, n) => { const q = x.qs[n - 1], o = q.opts[q.pick]; return `<u class="gap">${solved ? esc(q.opts.find(o => o.k === 0).t) : o && !q.long ? esc(o.t) : n}</u>`; }).replace(/\n/g, '<br>');
    const stem = x.p === 1 ? this.scene(x.u) : x.p === 2 ? (solved ? `<p class="sent">${esc(x.u[0])}</p>` : '')
      : x.p === 3 ? (solved ? `<div class="script">${x.u.say.map(([w, t]) => `<p><b>${w[0]}${w[1] ? `<small>${w[1]}</small>` : ''}</b>${esc(t)}</p>`).join('')}</div>` : '')
      : x.p === 4 ? (solved ? `<div class="script"><p>${esc(x.u.text)}</p></div>` : '')
      : x.p === 5 ? '' : (x.u.docs || [x.u]).map(d => `<article class="paper">${d.kind ? `<small>${d.kind}</small>` : ''}<h3>${esc(d.head).replace(/\n/g, '<br>')}</h3>${d.rows ? this.grid(d.rows) : `<p>${text(d.text, x)}</p>`}</article>`).join('');
    const fig = x.u.fig ? `<article class="paper"><h3>${esc(x.u.fig.head)}</h3>${this.grid(x.u.fig.rows)}</article>` : '';
    const spoken = x.p < 3 && !solved;
    return stem + fig + x.qs.map((q, n) => `<div class="tq ${x.p === 5 ? 'five' : ''}">${q.q ? `<p class="tqq ${x.p === 6 ? 'th6' : ''}">${q.no ? `<b class="qno">${q.no}.</b> ` : ''}${x.p === 5 ? esc(q.q).replace('___', solved ? `<u>${esc(q.opts.find(o => o.k === 0).t)}</u>` : '<u></u>') : esc(q.q)}</p>` : ''}
      <div class="tos ${spoken ? 'abc' : ''}">${q.opts.map((o, k) => `<button type="button" data-q="${n}" data-o="${k}" ${solved ? 'disabled' : ''} aria-pressed="${q.pick === k}" class="${solved ? (o.k === 0 ? 'right' : q.pick === k ? 'wrong' : '') : ''}"><i>${'ABCD'[k]}</i>${spoken ? '' : `<span>${esc(o.t)}</span>`}</button>`).join('')}</div>
      ${solved ? `<p class="why">${q.pick === null ? '<b>ไม่ได้ตอบ</b> ' : ''}${[3, 4, 7].includes(x.p) ? `ดูจาก <q>${esc(q.why)}</q>` : esc(q.why)}</p>` : ''}</div>`).join('');
  },
  right: x => x.qs.filter(q => q.pick !== null && q.opts[q.pick].k === 0).length,

  // mock = true: ฟังรอบเดียว ไม่เฉลยระหว่างทาง จับเวลาส่วนการอ่าน
  runner: (units, mock) => (stage, _w, api) => {
    let i = -1, x, solved, left = 0, timer = 0;
    const total = units.length, reading = units.filter(u => u.p > 4), secs = reading.reduce((n, u) => n + u.qs.length, 0) * 45;
    [...new Set(units.filter(u => u.p < 5).flatMap(u => [u.p < 3 ? 'tl-1' : '', 'tl-' + u.p]))].filter(Boolean).forEach(k => Voice.load(k));
    stage.className = 'g-toeic'; Tc.warm(units);
    const finish = () => { clearInterval(timer); Tc.stop(); api.done(units); };
    const listen = async slow => {
      const s = $('#lst', stage); Tc.say(stage, 'กำลังเล่นเสียง ตั้งใจฟังนะ', true);
      const ok = await Tc.play(x, () => api.alive() && $('#lst', stage) === s, slow);
      if (ok && s) Tc.say(stage, mock ? 'เล่นจบแล้ว เลือกคำตอบ' : 'ฟังซ้ำได้');
    };
    const draw = () => {
      const P = PARTS[x.p - 1], full = x.qs.every(q => q.pick !== null);
      const y = stage.scrollTop;
      $('#tbody', stage).innerHTML = Tc.html(x, solved);
      const go = $('#tgo', stage); go.disabled = !full && !mock && !solved;
      go.textContent = solved || mock ? (i + 1 < total ? 'ข้อต่อไป' : mock ? 'ส่งคำตอบ' : 'ดูผล') : 'ตรวจคำตอบ';
      stage.scrollTop = y;
    };
    const next = () => {
      if (!api.alive()) return; Tc.stop();
      if (++i >= total) return finish();
      x = units[i]; solved = false; api.progress(i / total);
      if (mock && x.p > 4 && !timer) return breakTime();
      const P = PARTS[x.p - 1];
      stage.innerHTML = `<div class="thead"><b>Part ${x.p}</b><span>${P.th}<small>${P.how}</small></span>${mock && x.p > 4 ? '<time id="clock"></time>' : `<em>${i + 1}/${total}</em>`}</div>
        ${x.p < 5 ? `${mock ? Tc.player() : Tc.player(speakBtn('s1'), slowBtn('s2'))}` : ''}<div id="tbody"></div><button type="button" class="btn wide" id="tgo"></button>`;
      stage.scrollTop = 0; draw(); tick(0);
      if (x.p < 5) { if (!mock) { $('#s1', stage).onclick = () => listen(); $('#s2', stage).onclick = () => listen(true); } listen(); }
    };
    const breakTime = () => {
      left = secs; i--;
      stage.innerHTML = Tc.gate('read', 'จบส่วนการฟังแล้ว', [[reading.reduce((n, u) => n + u.qs.length, 0), 'ข้อการอ่าน'], [`${Math.floor(secs / 60)}${secs % 60 ? ':' + String(secs % 60).padStart(2, '0') : ''}`, 'นาที'], ['3', 'พาร์ต']], [['stopwatch', 'เฉลี่ยข้อละ 45 วินาทีเท่าข้อสอบจริง']], 'tgo', 'เริ่มจับเวลา');
      $('#tgo', stage).onclick = e => { e.stopPropagation(); const end = Date.now() + secs * 1000; timer = setInterval(() => { if (!api.alive()) return clearInterval(timer); left = Math.max(0, Math.round((end - Date.now()) / 1000)); tick(); if (!left) finish(); }, 1000); next(); };
    };
    const tick = () => { const c = $('#clock', stage); if (c) { c.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; c.classList.toggle('low', left < 60); } };
    stage.onclick = e => {
      const b = e.target.closest('[data-o]');
      if (b && !solved && x) { x.qs[b.dataset.q].pick = +b.dataset.o; Sfx.tap(); draw(); return void $(`[data-q="${b.dataset.q}"][data-o="${b.dataset.o}"]`, stage).focus({ preventScroll: true }); }
      if (e.target.closest('#tgo') && $('#tbody', stage)) {
        if (mock || solved) return next();
        solved = true; const ok = Tc.right(x); Tc.stop(); ok === x.qs.length ? (Sfx.good(), Fx.at($('.right', stage) || $('#tgo', stage), 16)) : Sfx.bad();
        draw(); if (ok === x.qs.length) $$('.right', stage).forEach(el => Fx.at(el, 14, undefined, 5));
        Tc.say(stage, 'ฟังซ้ำพร้อมบทได้');
      }
    };
    next();
  },

  save(units, test) {
    for (const u of units) { const [r = 0, n = 0] = S.tc.parts[u.p] || []; S.tc.parts[u.p] = [r + this.right(u), n + u.qs.length, Date.now()]; }
    if (test) S.tc.tests = [...S.tc.tests, test].slice(-12);
    Store.save();
  },
  // ประเมินแบบเส้นตรงจากสัดส่วนข้อที่ถูก (5–495 ต่อส่วน) เผื่อคลาดเคลื่อนส่วนละ 50
  score(units) {
    const f = sec => { const us = units.filter(u => PARTS[u.p - 1].sec === sec), r = us.reduce((n, u) => n + this.right(u), 0), n = us.reduce((n, u) => n + u.qs.length, 0); return [r, n, Math.round((5 + 490 * r / n) / 5) * 5]; };
    const l = f('l'), r = f('r'); return { ts: Date.now(), l: l[2], r: r[2], lr: l[0], ln: l[1], rr: r[0], rn: r[1] };
  },
  range: t => { const c = v => [Math.max(5, v - 50), Math.min(495, v + 50)], a = c(t.l), b = c(t.r); return [a[0] + b[0], a[1] + b[1]]; },
  level: t => { const b = Math.min(bandOf(t.l, 1), bandOf(t.r, 2)); return b < 0 ? null : BANDS[b][0]; },
  // เส้นคะแนน 10–990 พร้อมช่วงที่ประเมินได้
  scale(t) {
    const at = v => (v - 10) / 980 * 100, cut = [10, ...BANDS.map(b => b[1] + b[2]), 990], cols = ['#8fb9c0', '#0b7f92', '#2c7d3f', '#6b4fa8', '#b8473a', '#d89a00'], names = ['', ...BANDS.map(b => b[0])];
    const [a, b] = t ? this.range(t) : [10, 10];
    return `<div class="scale"><div class="who" style="left:${Math.min(88, Math.max(12, at((a + b) / 2)))}%">${mascot('idle', 'scholar')}</div><div class="rail">${cut.slice(0, -1).map((v, i) => `<i style="width:${at(cut[i + 1]) - at(v)}%;background:${cols[i]}">${names[i] && i !== 5 ? names[i] : ''}</i>`).join('')}${t ? `<span style="left:${at(a)}%;width:${at(b) - at(a)}%"></span>` : ''}</div><div class="nums">${[10, 225, 550, 785, 990].map(v => `<span style="left:${at(v)}%">${v}</span>`).join('')}</div></div>`;
  },
};
