// กิจกรรมทั้งหมด แต่ละเกมรับ (stage, words, api) แล้วเรียก api.done({stars, ...}) เมื่อจบ
const GAME = {
  cards: { name: 'บัตรคำ', art: 'joker', how: 'รู้จักคำใหม่ แล้วลองนึกเองก่อนดูคำตอบ' },
  pop: { name: 'ลูกโป่งคำศัพท์', art: 'balloon', how: 'ฟังแล้วแตะลูกโป่งให้ถูกคำ' },
  match: { name: 'จับคู่ภาพ', art: 'puzzle-piece', how: 'เปิดแผ่นป้ายหาคำกับภาพที่ตรงกัน' },
  spell: { name: 'สะกดคำ', art: 'input-latin-letters', how: 'เรียงฟองตัวอักษรให้เป็นคำ' },
  bridge: { name: 'สะพานประโยค', art: 'bridge-at-night', how: 'เรียงคำเป็นประโยค พาน้องเหมียวข้ามสะพาน' },
};
const speakBtn = (id, big) => `<button type="button" class="speak ${big ? 'big' : ''}" id="${id}" aria-label="ฟังเสียง">${pic('speaker-high-volume')}</button>`;
const slowBtn = id => `<button type="button" class="slow" id="${id}">ฟังช้า ๆ</button>`;
const mark = w => { const i = w.s.toLowerCase().indexOf(w.en.toLowerCase()); return i < 0 ? esc(w.s) : esc(w.s.slice(0, i)) + `<b>${esc(w.s.slice(i, i + w.en.length))}</b>` + esc(w.s.slice(i + w.en.length)); };
const grade = (miss, a, b) => miss <= a ? 3 : miss <= b ? 2 : 1;

const Games = {
  /* ---- บัตรคำ ----
     คำใหม่: ทำความรู้จักทีละสี่คำ แล้วนึกคืนโดยไม่เห็นภาพเฉลย · คำที่เคยเรียน: นึกคืนอย่างเดียว
     แต่ละรอบถามคนละแบบ: เห็นคำ → เห็นความหมาย → ฟังเสียง */
  cards(stage, words, api) {
    const fresh = words.filter(w => !S.w[w.id]), old = words.filter(w => S.w[w.id]), queue = [];
    for (let i = 0; i < fresh.length; i += 4) {
      const g = fresh.slice(i, i + 4), h = g.length >> 1;
      queue.push(...g.map(w => ({ w, intro: 1 })), ...shuffle(g.slice(0, h)).concat(shuffle(g.slice(h))).map(w => ({ w, ask: 0 })));
    }
    queue.push(...shuffle(old).map(w => ({ w, ask: Mem.read(S.w[w.id]).n % 3 })));
    const total = queue.length, asks = words.length;
    let ok = 0, first = 0, q, w, busy = false, open = false, hint = false;
    stage.className = 'g-cards';
    stage.innerHTML = `<div class="deck"><i></i><i></i><div class="card" id="card"><div class="face front"></div><div class="face back"></div></div></div><div class="rate" id="rate"></div><p class="hint" id="tip"></p>`;
    const card = $('#card', stage), bar = $('#rate', stage), tip = $('#tip', stage);
    const ASK = [
      () => `<p class="ask0">คำนี้แปลว่าอะไร</p><p class="en">${esc(w.en)}</p><div class="aud">${speakBtn('s1', 1)}${slowBtn('s2')}</div><div id="clue"><button type="button" class="slow" id="help">ขอดูภาพใบ้</button></div>`,
      () => `<p class="ask0">ภาษาอังกฤษว่าอะไร</p>${pic(w.art, 'hero')}<p class="th">${esc(w.th)}</p><div id="clue"><button type="button" class="slow" id="help">ขอตัวอักษรแรก</button></div>`,
      () => `<p class="ask0">ฟังแล้วแปลว่าอะไร</p><div class="ear">${speakBtn('s1', 1)}</div>${slowBtn('s2')}<div id="clue"><button type="button" class="slow" id="help">ขอดูตัวหนังสือ</button></div>`,
    ];
    const clue = () => q.ask === 0 ? pic(w.art) : q.ask === 1 ? `<p class="en">${esc(w.en.split(' ').map(x => x[0] + ' _'.repeat(Math.max(1, Math.min(9, x.length - 1)))).join('   '))}</p>` : `<p class="en">${esc(w.en)}</p>`;
    const show = () => {
      q = queue[0]; w = q.w; busy = open = hint = false;
      card.classList.add('snap'); card.classList.remove('flip'); card.style.transform = '';
      $('.front', card).innerHTML = q.intro
        ? `<p class="ask0 new">คำใหม่</p>${pic(w.art, 'hero')}<p class="en">${esc(w.en)}</p><p class="th">${esc(w.th)}</p><div class="aud">${speakBtn('s1', 1)}${slowBtn('s2')}</div>`
        : ASK[q.ask]();
      $('.back', card).innerHTML = `<div class="ans">${pic(w.art)}<div><p class="en">${esc(w.en)}</p><p class="th">${esc(w.th)}</p></div></div><hr><p class="sent${w.s.length > 90 ? ' long' : ''}">${mark(w)}</p><p class="sth">${esc(w.sth)}</p><div class="aud">${speakBtn('s3', 1)}${slowBtn('s4')}</div>`;
      face(); void card.offsetWidth; card.classList.remove('snap');
      anim(card, { transform: ['translateY(40px) scale(.9)', 'none'], opacity: [0, 1] }, { duration: 260 });
      if (q.intro || q.ask !== 1) Voice.say(w); else Voice.stop();
    };
    const face = () => {
      const f = card.classList.contains('flip'), now = Date.now(), had = bar.contains(document.activeElement) || document.activeElement === document.body;
      const at = [1, 2, 3].map(g => Mem.when(Mem.rate(S.w[w.id], g, now)[1], now)), same = new Set(at).size === 1;
      $('.front', card).inert = f; $('.back', card).inert = !f;
      const btn = (id, cls, name, g) => `<button type="button" class="${cls}" id="${id}">${name}${q.again || same ? '' : `<small>${at[g - 1]}</small>`}</button>`;
      if (!open) bar.innerHTML = `<button type="button" class="btn" id="go">${q.intro ? 'ต่อไป' : 'ดูคำตอบ'}</button>`;
      else if (!$('#no', bar)) bar.innerHTML = btn('no', 'r1', q.again ? 'ยังไม่ได้' : 'ลืม', 1) + (q.again ? '' : btn('mid', 'r2', 'เกือบลืม', 2)) + (hint && !q.again ? '' : btn('ok', 'r3', 'จำได้', 3));
      tip.textContent = q.intro ? 'แตะบัตรเพื่อดูประโยคตัวอย่าง' : !open ? 'นึกคำตอบในใจก่อน แล้วค่อยเปิดดู' : q.again ? 'ทวนอีกรอบให้ติดก่อนจบชุด' : hint ? 'ใช้ตัวช่วยแล้ว เลยนัดทวนเร็วหน่อย' : same ? `ตอบตามจริง รอบนี้ทุกคำนัดทวนในอีก ${at[0]}` : 'ตอบตามจริง เวลาใต้ปุ่มคือนัดทวนครั้งหน้า';
      if (had) ($('#go,#ok', bar) || $('#mid', bar))?.focus({ preventScroll: true });
    };
    const flip = () => {
      if (busy) return;
      const f = card.classList.toggle('flip'); if (f && !q.intro) open = true;
      face(); Sfx.flip();
      Voice.say(w, f && (q.intro || q.ask !== 1) ? 's' : 'w');
    };
    const away = async yes => {
      busy = true; Voice.stop();
      const f = card.classList.contains('flip') ? ' rotateY(180deg)' : '', cur = card.style.transform || f || 'none';
      yes ? Sfx.good() : Sfx.tap();
      await anim(card, { transform: [cur, `translate(${yes ? 130 : -130}%, -6%) rotate(${yes ? 18 : -18}deg)${f}`], opacity: [1, 0] }, { duration: 280, easing: 'ease-in' });
      return api.alive();
    };
    const step = () => { queue.shift(); api.progress(ok / total); queue.length ? show() : api.done({ stars: 3, first, line: `นึกออกตั้งแต่ครั้งแรก ${first} จาก ${asks} คำ` }); };
    const answer = async g => {
      if (busy) return;
      if (q.intro) { if (await away(true)) { ok++; step(); } return; }
      if (!open) return flip();
      if (hint && !q.again && g === 3) g = 2;
      if (!q.again) { P.rate(w, g); if (g > 1) first++; }
      if (!await away(g > 1)) return;
      // คำที่ลืมจะวนกลับมาจนนึกออก แต่ไม่เกินสามครั้ง
      const n = (q.again || 0) + 1;
      if (g === 1 && n <= 3) queue.splice(Math.min(4, queue.length), 0, { ...q, again: n }); else ok++;
      step();
    };
    let x0 = null, dx = 0, moved = false;
    card.onclick = e => {
      if (moved) return;
      const b = e.target.closest('button');
      if (!b) return flip();
      if (b.id === 'help') { hint = true; Sfx.tap(); $('#clue', card).innerHTML = clue(); return anim($('#clue', card), { opacity: [0, 1], transform: ['scale(.8)', 'none'] }, 200); }
      Voice.say(w, b.id > 's2' ? 's' : 'w', b.classList.contains('slow'));
    };
    // ปัดได้หลังเปิดคำตอบ: ขวา = จำได้ ซ้าย = ลืม
    card.onpointerdown = e => { x0 = e.clientX; dx = 0; moved = false; };
    card.onpointermove = e => {
      if (x0 === null || busy || !(open || q.intro)) return; dx = e.clientX - x0;
      if (Math.abs(dx) > 10 && !moved) { moved = true; try { card.setPointerCapture(e.pointerId); } catch {} }
      if (moved) { card.classList.add('snap'); card.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)${card.classList.contains('flip') ? ' rotateY(180deg)' : ''}`; }
    };
    card.onpointerup = card.onpointercancel = e => {
      if (x0 === null) return; x0 = null;
      if (moved && e.type === 'pointerup' && Math.abs(dx) > 90) answer(dx > 0 ? 3 : 1);
      else if (moved) { card.classList.remove('snap'); card.style.transform = ''; }
      setTimeout(() => moved = false, 0);
    };
    bar.onclick = e => { const b = e.target.closest('button'); if (b) b.id === 'go' ? answer(3) : answer({ no: 1, mid: 2, ok: 3 }[b.id]); };
    api.keys(e => {
      if (e.repeat) return void (e.key === 'Enter' && e.preventDefault()); // กดค้างต้องไม่ตอบข้ามใบ
      if (e.key === 'ArrowRight' || (open && e.key === '3')) answer(3);
      else if (open && (e.key === 'ArrowLeft' || e.key === '1')) answer(1);
      else if (open && (e.key === 'ArrowDown' || e.key === '2')) answer(2);
      else if ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('button')) { e.preventDefault(); flip(); }
    });
    show();
  },

  /* ---- ลูกโป่ง ---- */
  pop(stage, words, api) {
    const rounds = shuffle(words); let i = -1, miss = 0, w, lock = false;
    stage.className = 'g-pop';
    stage.innerHTML = `<div class="ask">${speakBtn('s1', 1)}<p id="ask"></p>${slowBtn('s2')}</div><div class="sky" id="sky"></div>`;
    const sky = $('#sky', stage), ask = $('#ask', stage);
    $('#s1', stage).onclick = () => Voice.say(w); $('#s2', stage).onclick = () => Voice.say(w, 'w', true);
    const next = () => {
      if (!api.alive()) return;
      if (++i >= rounds.length) return api.done({ stars: grade(miss, 1, 4), line: miss ? `แตะพลาด ${miss} ครั้ง` : 'แม่นทุกลูก ไม่พลาดเลย' });
      w = rounds[i]; lock = false; ask.textContent = 'คำนี้คือลูกไหน';
      const four = shuffle([w, ...shuffle(words.filter(x => x !== w)).slice(0, 3)]);
      const delay = shuffle([0, 1, 2, 3]);
      sky.innerHTML = four.map((o, k) => `<button type="button" class="bal c${(k + i) % 4}" style="--x:${k * 25}%;--d:${-1.6 - delay[k] * 1.5}s;--rest:${[14, 38, 20, 44][k]}%" data-id="${o.id}">
        <span class="skin">${pic(o.art)}</span><svg class="str" viewBox="0 0 10 40" aria-hidden="true"><path d="M5 0q-6 10 0 20t0 20" fill="none" stroke="#fff" stroke-width="1.6"/></svg><span class="tag">${esc(o.th)}</span></button>`).join('');
      Voice.say(w);
    };
    sky.onclick = async e => {
      const b = e.target.closest('.bal'); if (!b || lock || b.disabled) return;
      if (b.dataset.id === w.id) {
        lock = true; Sfx.pop(); Fx.at($('.skin', b), 26); b.classList.add('gone');
        ask.innerHTML = `<b class="eng">${esc(w.en)}</b> ${esc(w.th)}`;
        api.progress((i + 1) / rounds.length); setTimeout(() => Sfx.good(), 90);
        await wait(1150); next();
      } else {
        miss++; P.slip(w); Sfx.bad(); b.disabled = true; shake($('.skin', b));
        const o = BY_ID[b.dataset.id]; ask.innerHTML = `ลูกนั้นคือ <b class="eng">${esc(o.en)}</b> ฟังอีกครั้งนะ`;
        await wait(500); if (api.alive() && !lock) Voice.say(w);
      }
    };
    next();
  },

  /* ---- จับคู่ ---- */
  match(stage, words, api) {
    const pick = shuffle(words).slice(0, 6), seen = new Set(); let open = [], left = 6, miss = 0, lock = false;
    stage.className = 'g-match';
    stage.innerHTML = `<p class="hint">เปิดทีละสองแผ่น หาคำกับภาพที่เป็นคู่กัน</p><div class="grid">${shuffle(pick.flatMap(w => [[w, 0], [w, 1]])).map(([w, k], n) =>
      `<button type="button" class="tile" data-id="${w.id}" data-k="${n}" aria-label="แผ่นที่ ${n + 1}"><span class="in"><span class="bk"></span><span class="fr">${k ? pic(w.art) + `<small>${esc(w.th)}</small>` : `<b class="eng ${w.en.length > 9 ? 'long' : ''}">${esc(w.en)}</b>`}</span></span></button>`).join('')}</div>`;
    $$('.bk', stage).forEach(b => b.innerHTML = mascot());
    $('.grid', stage).onclick = async e => {
      const t = e.target.closest('.tile'); if (!t || lock || t.classList.contains('up')) return;
      const w = BY_ID[t.dataset.id]; t.classList.add('up'); t.setAttribute('aria-label', $('b', t) ? w.en : 'ภาพ ' + w.th);
      Sfx.flip(); open.push(t);
      if ($('b', t)) Voice.say(w);
      if (open.length < 2) return;
      lock = true; const [a, b] = open; open = [];
      await wait(520); if (!api.alive()) return;
      if (a.dataset.id === b.dataset.id) {
        left--; Sfx.good(); [a, b].forEach(x => { x.classList.add('won'); Fx.at(x, 10, undefined, 4); });
        if (!$('b', t)) Voice.say(w);
        api.progress(1 - left / 6);
        if (!left) { await wait(1000); if (api.alive()) api.done({ stars: grade(miss, 3, 8), line: miss ? `จำตำแหน่งพลาด ${miss} ครั้ง` : 'ความจำเยี่ยมมาก ไม่พลาดเลย' }); }
      } else {
        // นับว่าพลาดเฉพาะเมื่อเคยเห็นแผ่นใดแผ่นหนึ่งมาก่อน
        if (seen.has(a.dataset.k) || seen.has(b.dataset.k)) miss++;
        await wait(420); [a, b].forEach((x, n) => { x.classList.remove('up'); x.setAttribute('aria-label', 'แผ่นที่ ' + (+x.dataset.k + 1)); });
      }
      seen.add(a.dataset.k); seen.add(b.dataset.k); lock = false;
    };
  },

  /* ---- สะกดคำ ---- */
  spell(stage, words, api) {
    const list = shuffle(words).slice(0, 6); let i = -1, miss = 0, w, want, at, lock;
    stage.className = 'g-spell';
    stage.innerHTML = `<div class="top"><div id="pic"></div><p class="th" id="mean"></p><div class="aud">${speakBtn('s1', 1)}${slowBtn('s2')}</div></div><div class="slots" id="slots"></div><div class="bubs" id="bubs"></div>`;
    $('#s1', stage).onclick = () => Voice.say(w); $('#s2', stage).onclick = () => Voice.say(w, 'w', true);
    const slots = $('#slots', stage), bubs = $('#bubs', stage);
    const next = () => {
      if (!api.alive()) return;
      if (++i >= list.length) return api.done({ stars: grade(miss, 2, 6), line: miss ? `แตะผิด ${miss} ครั้ง` : 'สะกดถูกทุกตัว' });
      w = list[i]; at = 0; lock = false;
      // วลีเรียงทีละคำ คำเดี่ยวเรียงทีละตัวอักษร
      const phrase = w.en.includes(' ');
      want = phrase ? w.en.split(' ') : [...w.en];
      const extra = phrase ? shuffle(['the', 'on', 'big', 'my', 'to', 'red'].filter(x => !want.includes(x))).slice(0, 2)
        : shuffle([...'aeioutrsnlmpdg'].filter(x => !want.includes(x))).slice(0, 2);
      $('#pic', stage).innerHTML = pic(w.art, 'hero'); $('#mean', stage).textContent = w.th;
      slots.className = 'slots' + (phrase ? ' ph' : want.length > 9 ? ' tight' : '');
      slots.innerHTML = want.map(() => '<span></span>').join('');
      bubs.innerHTML = shuffle([...want, ...extra]).map((c, k) => `<button type="button" class="bub ${phrase ? 'ph' : ''}" style="--i:${k}">${esc(c)}</button>`).join('');
      anim($('#pic', stage), { transform: ['scale(.5)', 'scale(1.08)', 'scale(1)'] }, 340);
      Voice.say(w);
    };
    const hit = async b => {
      if (lock || !b || b.classList.contains('used')) return;
      if (b.textContent !== want[at]) { miss++; P.slip(w); Sfx.bad(); return void shake(b); }
      const s = slots.children[at++], r = b.getBoundingClientRect(), q = s.getBoundingClientRect();
      s.textContent = b.textContent; s.className = 'in'; b.classList.add('used'); Sfx.tap();
      anim(s, { transform: [`translate(${r.left - q.left}px,${r.top - q.top}px) scale(1.3)`, 'none'] }, { duration: 230 });
      if (at < want.length) return;
      lock = true; api.progress((i + 1) / list.length); await wait(240); Sfx.good(); Fx.at(slots, 22);
      $$('span', slots).forEach((x, k) => anim(x, { transform: ['none', 'translateY(-12px)', 'none'] }, { duration: 300, delay: k * 40 }));
      await Voice.say(w); await wait(350); next();
    };
    bubs.onclick = e => hit(e.target.closest('.bub'));
    api.keys(e => { if (/^[a-z]$/i.test(e.key) && !e.ctrlKey && !e.metaKey) { const free = $$('.bub:not(.used)', bubs), k = e.key.toLowerCase(); hit(free.find(b => b.textContent === k)); } });
    next();
  },

  /* ---- สะพานประโยค ---- */
  bridge(stage, words, api) {
    const list = shuffle(words).slice(0, 5); let i = -1, miss = 0, w, want, at, lock;
    stage.className = 'g-bridge';
    stage.innerHTML = `<div class="gorge" id="gorge"><div class="cliff l"></div><div class="cliff r">${pic('evergreen-tree')}</div><div class="water"></div><div class="planks" id="planks"></div><div class="walker" id="walker">${mascot()}</div></div>
      <div class="job"><p class="sth" id="mean"></p><p class="line" id="line" aria-live="polite"></p><div class="chips" id="chips"></div></div>
      <div class="aud">${speakBtn('s1')}<span class="hint">ติดตรงไหน กดฟังประโยคได้</span>${slowBtn('s2')}</div>`;
    $('#s1', stage).onclick = () => Voice.say(w, 's'); $('#s2', stage).onclick = () => Voice.say(w, 's', true);
    const gorge = $('#gorge', stage), planks = $('#planks', stage), walker = $('#walker', stage), line = $('#line', stage), chips = $('#chips', stage);
    // ตำแหน่งแมว 0 = หน้าผาซ้าย, 1 = ฝั่งขวา (สะพานกินพื้นที่ 22%–78%)
    const go = (from, to, ms) => { const W = gorge.clientWidth, x = p => (0.135 + p * 0.73) * W; walker.style.transform = `translateX(${x(to)}px)`; const e = $('.mascot', walker); e.classList.add('walk'); return anim(walker, { transform: [`translateX(${x(from)}px)`, `translateX(${x(to)}px)`] }, { duration: ms, easing: 'linear' }).then(() => e.classList.remove('walk')); };
    const pos = n => n === 0 ? 0 : 0.12 + 0.76 * (n - 0.5) / want.length;
    const next = () => {
      if (!api.alive()) return;
      if (++i >= list.length) return api.done({ stars: grade(miss, 2, 6), line: miss ? `วางผิด ${miss} ครั้ง` : 'สะพานแข็งแรงทุกแผ่น' });
      w = list[i]; at = 0; lock = false;
      want = w.s.replace(/[.!?]$/, '').split(' ');
      if (!w.id.startsWith('a1') && !/^(I\b|Mr|Ms)/.test(want[0])) want[0] = want[0][0].toLowerCase() + want[0].slice(1);
      $('#mean', stage).textContent = w.sth; line.textContent = ''; line.className = 'line';
      planks.innerHTML = want.map(() => '<i></i>').join('');
      let mix = shuffle(want); for (let n = 0; n < 5 && mix.join() === want.join(); n++) mix = shuffle(want);
      chips.innerHTML = mix.map(c => `<button type="button" class="chip">${esc(c)}</button>`).join('');
      go(0, 0, 1);
    };
    chips.onclick = async e => {
      const b = e.target.closest('.chip'); if (!b || lock || b.classList.contains('used')) return;
      if (b.textContent !== want[at]) { miss++; Sfx.bad(); shake(b); anim(planks.children[at], { transform: ['none', 'translateY(26px) rotate(14deg)', 'none'], opacity: [0.4, 1, 0.4] }, 380); return; }
      b.classList.add('used'); planks.children[at].className = 'set'; Sfx.plank();
      line.textContent += (at ? ' ' : '') + b.textContent; at++;
      go(pos(at - 1), pos(at), 260);
      if (at < want.length) return;
      lock = true; api.progress((i + 1) / list.length); line.textContent = w.s; line.className = 'line ok'; Sfx.good();
      const say = Voice.say(w, 's'); await wait(280); await go(pos(at), 1, 900);
      if (!api.alive()) return;
      $('.mascot', walker).classList.add('cheer'); Fx.at(walker, 22); await say; await wait(300);
      $('.mascot', walker)?.classList.remove('cheer'); next();
    };
    next();
  },

  /* ---- ด่านทดสอบ: ตอบถูกแล้วบอลลูนลอยขึ้น ---- */
  boss(stage, words, api) {
    const gapOf = w => { const i = w.s.toLowerCase().indexOf(w.en.toLowerCase()); return i < 0 ? null : [w.s.slice(0, i), w.s.slice(i + w.en.length)]; };
    const pool = shuffle(words), qs = [];
    for (let k = 0; qs.length < QUIZ; k++) { const w = pool[k]; let t = ['listen', 'gap', 'pic'][qs.length % 3]; if (t === 'gap' && !gapOf(w)) t = 'pic'; qs.push([t, w]); }
    let i = -1, score = 0, w;
    stage.className = 'g-boss';
    stage.innerHTML = `<div class="climb" id="climb"><div class="hill"></div><span class="flag" style="bottom:${PASS / QUIZ * 74 + 6}%">ผ่านที่ ${PASS} ข้อ</span><div class="ship" id="ship"><svg viewBox="0 0 100 74" aria-hidden="true"><path d="M50 2c30 0 46 19 46 38 0 16-20 26-30 34H34C24 66 4 56 4 40 4 21 20 2 50 2z" fill="#ef4f3c"/><path d="M50 2c12 0 18 19 18 38 0 16-6 26-9 34H41c-3-8-9-18-9-34C32 21 38 2 50 2z" fill="#ffd24a"/><path d="M4 40c0 16 20 26 30 34h7C30 66 16 56 14 34 9 34 4 36 4 40z" fill="#c93625"/></svg><div class="ropes"></div><div class="rider">${mascot()}</div><div class="basket"></div></div></div>
      <div class="quiz"><div class="q" id="q" aria-live="polite"></div><div class="opts" id="opts"></div><button type="button" class="btn" id="nx" hidden>ข้อต่อไป</button></div>`;
    const ship = $('#ship', stage), q = $('#q', stage), opts = $('#opts', stage), nx = $('#nx', stage);
    const rise = () => ship.style.bottom = score / QUIZ * 74 + '%';
    const next = () => {
      if (!api.alive()) return; nx.hidden = true;
      if (++i >= QUIZ) return api.done({ score, stars: score >= 14 ? 3 : score >= PASS ? 2 : score >= 8 ? 1 : 0, line: `ตอบถูก ${score} จาก ${QUIZ} ข้อ` });
      const [t, x] = qs[i]; w = x;
      const other = shuffle(words.filter(o => o !== w)).slice(0, 3), four = shuffle([w, ...other]);
      q.innerHTML = `<p class="n">ข้อ ${i + 1} จาก ${QUIZ}</p>` + (t === 'listen' ? `<p>ฟังแล้วเลือกความหมาย</p><div class="aud">${speakBtn('s1', 1)}${slowBtn('s2')}</div>`
        : t === 'pic' ? `<p>ภาพนี้คือคำว่าอะไร</p><div class="pq">${pic(w.art, 'hero')}<span>${esc(w.th)}</span></div>`
        : `<p>เติมคำให้ประโยคสมบูรณ์</p><p class="sent">${esc(gapOf(w)[0])}<u></u>${esc(gapOf(w)[1])}</p><p class="sth">${esc(w.sth)}</p>`);
      opts.innerHTML = four.map(o => `<button type="button" class="opt ${t === 'listen' ? '' : 'eng'}" data-id="${o.id}">${esc(t === 'listen' ? o.th : o.en)}</button>`).join('');
      if (t === 'listen') { $('#s1', q).onclick = () => Voice.say(w); $('#s2', q).onclick = () => Voice.say(w, 'w', true); Voice.say(w); }
    };
    opts.onclick = async e => {
      const b = e.target.closest('.opt'); if (!b || b.disabled) return;
      $$('.opt', opts).forEach(o => { o.disabled = true; if (o.dataset.id === w.id) o.classList.add('right'); });
      const u = $('u', q); if (u) u.textContent = w.en;
      api.progress((i + 1) / QUIZ);
      if (b.dataset.id === w.id) { score++; Sfx.good(); rise(); Fx.at(b, 14, undefined, 5); $('.mascot', ship).classList.add('cheer'); if (qs[i][0] !== 'listen') Voice.say(w, u ? 's' : 'w'); await wait(1300); if (api.alive()) $('.mascot', ship).classList.remove('cheer'); next(); }
      else { b.classList.add('wrong'); P.slip(w); Sfx.bad(); shake(ship); Voice.say(w); nx.hidden = false; nx.focus({ preventScroll: true }); nx.scrollIntoView({ block: 'nearest' }); }
    };
    nx.onclick = next; rise(); next();
  },
};
