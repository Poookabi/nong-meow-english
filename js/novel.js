// หน้าอ่านนิยาย: ฟังไปอ่านไป แตะคำดูความหมาย แล้วปิดท้ายด้วยคำถามท้ายตอน
const TIMES = {}; // เติมโดย audio/nv-*.js: เวลาเริ่ม-จบของแต่ละคำ หน่วย 1/100 วินาที
const Novel = {
  WORD: /[A-Za-z0-9é][A-Za-z0-9é'-]*(?::\d+)?/g, // ต้องตรงกับ spans() ใน tools/build-audio.py
  curly: s => s.replace(/(^|[\s(])"/g, '$1“').replace(/"/g, '”').replace(/'/g, '’'),
  scene: c => `<img class="nvpic" src="img/${c.id}.webp" alt="ภาพประกอบตอน ${esc(c.th)}" width="900" height="600">`,
  cover: b => `<img class="cover" src="img/cover-${b.id}.webp" alt="" width="420" height="457">`,
  stars: c => S.nv[c.key] || 0,
  open: c => c.n === 1 || !!S.nv[`${c.book.id}-${c.n - 1}`],
  done: b => b.chapters.filter(c => S.nv[c.key]).length,
  next: c => c.book.chapters[c.n],
  // ตอนที่ควรอ่านต่อของเล่ม
  at: b => (S.nvAt && b.chapters.find(c => c.key === S.nvAt.k && !S.nv[c.key])) || b.chapters.find(c => !S.nv[c.key]) || b.chapters[0],
  prefs: (() => { const d = { size: 1, th: false, slow: false, one: true }; try { Object.assign(d, JSON.parse(localStorage.getItem('nguang.nv'))); } catch {} return d; })(),
  keep() { try { localStorage.setItem('nguang.nv', JSON.stringify(this.prefs)); } catch {} },
  line(l, i, keys) {
    const text = this.curly(l.en); let out = '', at = 0, k = 0;
    for (const m of l.en.matchAll(this.WORD)) {
      const end = m.index + m[0].length;
      out += esc(text.slice(at, m.index)) + `<span class="w${keys.has(m[0].toLowerCase()) ? ' key' : ''}" data-k="${k++}">${esc(text.slice(m.index, end))}</span>`; at = end;
    }
    return `<span class="ln" data-i="${i}">${out}${esc(text.slice(at))}</span>`;
  },
  icon: { play: '<path d="M7 4.5v15l12-7.5z"/>', pause: '<path d="M6 4.5h4.4v15H6zM13.6 4.5H18v15h-4.4z"/>', prev: '<path d="M18 5v14l-9-7zM6 5h2.6v14H6z"/>', next: '<path d="M6 5v14l9-7zM15.4 5H18v14h-2.6z"/>', ear: '<path d="M4 9.5v5h3.6L13 19V5L7.6 9.5zM15.5 8.5a5 5 0 010 7M18 6a8.6 8.6 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' },
  svg(n) { return `<svg viewBox="0 0 24 24" aria-hidden="true">${this.icon[n]}</svg>`; },

  read: c => (stage, _w, api) => {
    const N = Novel, pre = N.prefs, keys = new Set(c.words.map(w => w.en.toLowerCase())), last = c.lines.length - 1;
    let cur = -1, job = 0, raf = 0, playing = false;
    Voice.load(c.id);
    stage.className = 'g-novel';
    const paras = []; c.lines.forEach((l, i) => (paras[l.p] ||= []).push(i));
    stage.innerHTML = `${N.scene(c)}<p class="chap">ตอนที่ ${c.n} จาก ${c.book.chapters.length}</p><h2>${esc(c.th)}</h2><p class="eng cht">${esc(N.curly(c.en))}</p>
      <div class="txt" lang="en">${paras.map(p => `<p>${p.map(i => N.line(c.lines[i], i, keys)).join(' ')}</p><p class="pth" lang="th">${p.map(i => esc(c.lines[i].th)).join(' ')}</p>`).join('')}</div>
      <p class="at" id="nv-at"></p><button type="button" class="btn wide" id="nv-q">อ่านจบแล้ว ตอบคำถาม ${c.quiz.length} ข้อ</button>`;
    const dock = document.createElement('div'); dock.id = 'dock';
    dock.innerHTML = `<div id="gl" aria-live="polite"></div><div class="ctl"><button type="button" id="nv-prev" aria-label="ประโยคก่อนหน้า">${N.svg('prev')}</button><button type="button" id="nv-play"></button><button type="button" id="nv-next" aria-label="ประโยคถัดไป">${N.svg('next')}</button>
      <button type="button" class="tg" id="nv-slow">ช้า</button><button type="button" class="tg" id="nv-th">แปลไทย</button><button type="button" class="tg" id="nv-one">ทั้งตอน</button><button type="button" class="tg" id="nv-size" aria-label="ขนาดตัวอักษร">ก<b>ก</b></button></div>`;
    stage.after(dock);
    const gl = $('#gl', dock), el = i => $(`.ln[data-i="${i}"]`, stage), key = i => `${c.id}_${i}`;
    const face = () => {
      stage.style.setProperty('--fs', [18, 21, 25][pre.size] + 'px'); stage.classList.toggle('both', pre.th); stage.classList.toggle('one', pre.one); dock.classList.toggle('noth', pre.one && !pre.th); $('#nv-one', dock).setAttribute('aria-pressed', !pre.one); seen();
      $('#nv-play', dock).innerHTML = N.svg(playing ? 'pause' : 'play'); $('#nv-play', dock).setAttribute('aria-label', playing ? 'หยุดอ่าน' : 'อ่านให้ฟัง');
      $('#nv-slow', dock).setAttribute('aria-pressed', pre.slow); $('#nv-th', dock).setAttribute('aria-pressed', pre.th);
    };
    // อ่านทีละประโยค: โชว์เฉพาะประโยคปัจจุบันกับเลขหน้า ปุ่มตอบคำถามขึ้นเมื่อถึงประโยคสุดท้าย
    const seen = () => { $('#nv-at', stage).textContent = `${Math.max(0, cur) + 1} / ${last + 1}`; $('#nv-q', stage).hidden = pre.one && cur < last; };
    const tip = () => { gl.innerHTML = '<p class="hint">แตะคำเพื่อดูความหมาย หรือกดเล่นเพื่อฟังทั้งตอน</p>'; };
    const unword = () => $$('.w.on', stage).forEach(x => x.classList.remove('on'));
    const save = i => { if (S.nvAt?.k === c.key && S.nvAt.i === i) return; S.nvAt = { k: c.key, i, ts: Date.now() }; Store.save(); };
    const go = (i, scroll = true) => {
      $$('.ln.cur', stage).forEach(x => x.classList.remove('cur')); unword(); cur = i;
      const e = el(i); e.classList.add('cur'); save(i); seen(); if (pre.one) { api.progress((i + 1) / (last + 1) * .7); return; }
      if (scroll) { const a = e.getBoundingClientRect(), b = stage.getBoundingClientRect(); if (a.top < b.top + 20 || a.bottom > b.bottom - 40) stage.scrollBy({ top: a.top - b.top - b.height * .3, behavior: calm.matches ? 'auto' : 'smooth' }); }
    };
    const halt = () => { job++; playing = false; cancelAnimationFrame(raf); Voice.stop(); unword(); face(); };
    // ไฮไลต์คำตามเสียงที่กำลังอ่าน
    const follow = i => {
      const ws = $$('.w', el(i)), t = TIMES[key(i)]; let was = -1;
      const f = () => {
        if (!playing || cur !== i) return;
        const now = Voice.el.currentTime * 100; let k = -1;
        if (t) while (k + 1 < ws.length && t[(k + 1) * 2] <= now) k++;
        if (k !== was) { ws[was]?.classList.remove('on'); ws[k]?.classList.add('on'); was = k; }
        raf = requestAnimationFrame(f);
      };
      cancelAnimationFrame(raf); raf = requestAnimationFrame(f);
    };
    const say = i => Voice.clip(key(i), c.id, c.lines[i].en, pre.slow, 60000);
    const start = async (i, one) => {
      Voice.stop(); const me = ++job; playing = true; face();
      await Voice.load(c.id);
      for (; me === job && api.alive() && i <= last; i++) {
        go(i); show(i); const t = Date.now(), p = say(i); follow(i); await p;
        if (me !== job || !api.alive()) return;
        if (Date.now() - t < 200) { halt(); return toast('เล่นเสียงไม่ได้ ลองกดเล่นอีกครั้ง'); }
        if (one) break;
        await wait(c.lines[i + 1]?.p !== c.lines[i].p ? 550 : 180);
      }
      if (me === job && api.alive()) { playing = false; unword(); face(); }
    };
    const show = (i, w, k) => {
      const l = c.lines[i], mean = w && lookup(w, c.book.id), key = w && c.words.find(x => x.en.toLowerCase() === w.toLowerCase());
      gl.innerHTML = `${w ? `<p class="mean"><b class="eng">${esc(N.curly(w))}</b><span>${esc(mean || 'ดูความหมายจากประโยค')}${key ? ` ${Pos.tag(key)}` : ''}</span><button type="button" class="speak" id="gl-w" aria-label="ฟังคำนี้">${pic('speaker-high-volume')}</button></p>` : ''}<p class="gth">${esc(l.th)}</p>`;
      if (!w && pre.one && !pre.th) tip();
      if (w) $('#gl-w', gl).onclick = () => { halt(); word(i, w, k); };
    };
    const word = (i, w, k) => {
      const own = c.words.find(x => x.en.toLowerCase() === w.toLowerCase()), t = TIMES[key(i)];
      own ? Voice.say(own) : t ? Voice.part(key(i), c.id, t[k * 2], t[k * 2 + 1], w) : Voice.fallback(w);
    };
    stage.onclick = e => {
      if (e.target.closest('#nv-q')) { halt(); return quiz(); }
      const w = e.target.closest('.w'), ln = e.target.closest('.ln'); if (!ln) return;
      const i = +ln.dataset.i; halt(); go(i, false);
      if (w) { const k = +w.dataset.k, raw = c.lines[i].en.match(N.WORD)[k]; w.classList.add('on'); show(i, raw, k); word(i, raw, k); } else show(i);
    };
    const hop = d => { const i = Math.max(0, Math.min(last, cur + d)); halt(); start(i, true); };
    const toggle = () => playing ? halt() : start(cur >= last || cur < 0 ? 0 : cur);
    dock.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.id === 'nv-play') toggle();
      else if (b.id === 'nv-prev') hop(-1); else if (b.id === 'nv-next') hop(1);
      else if (b.classList.contains('tg')) {
        const again = playing && b.id === 'nv-slow';
        if (b.id === 'nv-slow') pre.slow = !pre.slow; else if (b.id === 'nv-th') pre.th = !pre.th; else if (b.id === 'nv-one') pre.one = !pre.one; else pre.size = (pre.size + 1) % 3;
        N.keep(); face(); if (again) { halt(); start(cur); } else if (cur >= 0 || pre.one) { go(Math.max(0, cur)); show(cur); }
      }
    };
    api.keys(e => {
      if (!dock.isConnected || e.target.closest('button')) return;
      if (e.key === ' ') { e.preventDefault(); toggle(); } else if (e.key === 'ArrowRight') hop(1); else if (e.key === 'ArrowLeft') hop(-1);
    });
    let far = 0;
    stage.onscroll = () => { const h = stage.scrollHeight - stage.clientHeight; if (h > 0 && !pre.one) { far = Math.max(far, stage.scrollTop / h); api.progress(far * .7); } };
    const kept = S.nvAt?.k === c.key && S.nvAt.i > 1 && S.nvAt.i <= last ? S.nvAt.i : 0;
    face(); if (pre.one) go(kept, false); tip();
    if (kept) requestAnimationFrame(() => { go(kept); show(kept); });

    let at = 0, right = 0;
    const quiz = () => {
      dock.remove(); stage.onscroll = null; stage.className = 'g-novel nq'; stage.scrollTop = 0; api.progress(.7 + at / c.quiz.length * .3);
      const q = c.quiz[at], th = /[ก-๙]/.test(q.q), l = c.lines[q.at];
      stage.innerHTML = `<p class="chap">คำถาม ${at + 1} จาก ${c.quiz.length}</p><h2 tabindex="-1" class="${th ? '' : 'eng'}">${esc(N.curly(q.q))}</h2><div class="opts">${shuffle(q.o).map(o => `<button type="button" class="opt ${th ? '' : 'eng'}">${esc(N.curly(o))}</button>`).join('')}</div><div class="why" id="ev" hidden></div><button type="button" class="btn wide" id="nx" hidden>${at + 1 < c.quiz.length ? 'ข้อต่อไป' : 'ดูผล'}</button>`;
      stage.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.id === 'nx') { at++; return at < c.quiz.length ? quiz() : api.done({ right, stars: Math.max(1, right) }); }
        if (b.id === 'ev-say') return void Voice.clip(key(q.at), c.id, l.en, false, 60000);
        if (!b.classList.contains('opt') || b.disabled) return;
        const good = b.textContent === N.curly(q.o[0]);
        $$('.opt', stage).forEach(x => { x.disabled = true; if (x.textContent === N.curly(q.o[0])) x.classList.add('right'); });
        if (good) { right++; Sfx.good(); Fx.at(b, 14); } else { b.classList.add('wrong'); Sfx.bad(); shake(b); }
        const ev = $('#ev', stage); ev.hidden = false; ev.innerHTML = `<p><b>${good ? 'ถูกต้อง' : 'ดูจากประโยคนี้'}</b></p><p class="eng">${esc(N.curly(l.en))}</p><p>${esc(l.th)}</p><button type="button" class="slow" id="ev-say">ฟังประโยคนี้</button>`;
        const nx = $('#nx', stage); nx.hidden = false; nx.focus({ preventScroll: true }); nx.scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' });
      };
      $('h2', stage).focus({ preventScroll: true });
    };
  },
};
