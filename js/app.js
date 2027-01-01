// หน้าจอหลัก: แผนที่ ทบทวน คลังคำ ความก้าวหน้า และตัวควบคุมกิจกรรม
{
const view = $('#view'), sheet = $('#sheet'), play = $('#play');
const TABS = [['today', 'วันนี้', 'house-with-garden'], ['path', 'เส้นทาง', 'world-map'], ['review', 'ทบทวน', 'brain'], ['me', 'ผลเรียน', 'trophy']];
// หน้าย่อยในแท็บ เรียกด้วยชื่อเดียวจากที่ไหนก็ได้
const SUB = { map: ['path', 'les'], grammar: ['path', 'gra'], novel: ['path', 'nov'], toeic: ['path', 'toe'], daily: ['path', 'day'], words: ['review', 'words'] };
let tab = 'today', seg = 'les', pack = 'due', lev = null, playing = null, lastSpot = null, curWas = '', wordLevel = null, gramLevel = null, dayLevel = null, query = '';
const page = () => tab === 'path' ? { les: 'map', gra: 'grammar', nov: 'novel', toe: 'toeic', day: 'daily' }[seg] : tab === 'review' && pack === 'words' ? 'words' : tab;
const backTo = () => ({ today: 'กลับหน้าวันนี้', review: 'กลับหน้าทบทวน', words: 'กลับไปที่คลังคำ', me: 'กลับหน้าผลเรียน', map: 'กลับไปที่เส้นทาง', grammar: 'กลับไปหน้าไวยากรณ์', novel: 'กลับไปชั้นหนังสือ', toeic: 'กลับไปหน้า TOEIC', daily: 'กลับไปหน้าชีวิตประจำวัน' })[page()];

/* ---------- แถบบน/ล่าง ---------- */
function bars() {
  const due = P.due().length, xp = P.todayXp(), goal = S.set.goal, p = Math.min(1, xp / goal), st = P.streak();
  $('#top h1').textContent = TABS.find(t => t[0] === tab)[1];
  $('#tabs').innerHTML = TABS.map(([id, n, a]) => `<button type="button" id="tab-${id}" ${tab === id ? 'aria-current="page"' : ''}>${pic(a)}<span>${n}</span>${id === 'review' && due ? `<em aria-label="${due} คำรอทบทวน">${due}</em>` : ''}</button>`).join('');
  $('#goal').innerHTML = `${pic('fire', st ? '' : 'dim')}<b>${st}</b><svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="14"/><circle class="v" cx="18" cy="18" r="14" pathLength="100" stroke-dasharray="${p * 100} 100"/></svg><span>${xp}/${goal}</span>`;
  $('#goal').setAttribute('aria-label', `เรียนต่อเนื่อง ${st} วัน วันนี้ได้ ${xp} จากเป้า ${goal} แต้ม`);
}
// แตะแท็บเดิม = เลื่อนกลับขึ้นบนสุด · กลับมาแท็บเดิมทีหลัง = อยู่ตรงที่เลื่อนค้างไว้ เหมือนแอปทั่วไป
const kept = {};
$('#tabs').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const id = b.id.slice(4); Sfx.tap();
  if (id === tab && page() !== 'map' && view.scrollTop > 4) return view.scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' });
  kept[page()] = view.scrollTop; const moved = id !== tab; show(id); const y = kept[page()]; if (moved && y && page() !== 'map') view.scrollTop = y;
  if (moved) enter();
};
const enter = () => $$('.stack>*,.page>*', view).filter(e => !e.matches('.herop')).slice(0, 8).forEach((e, i) => anim(e, { transform: ['translateY(14px)', 'none'], opacity: [.3, 1] }, { duration: 220, delay: i * 22, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.3,1)' }));
$('#goal').onclick = () => show('me');
// คำที่ครบสิบนาทีระหว่างเปิดหน้าค้างไว้ต้องขึ้นมาเอง
let dueWas = P.due().length, dayWas = today(); // ข้ามเที่ยงคืนก็ต้องเริ่มนับแต้มวันใหม่เอง
const tick = () => { if (playing || document.hidden) return; const n = P.due().length, d = today(); if (n !== dueWas || d !== dayWas) { dueWas = n; dayWas = d; ['review', 'today'].includes(page()) ? show(tab, true) : bars(); } };
setInterval(tick, 15000); document.addEventListener('visibilitychange', tick);

// ปุ่มเปิดปิดเพลง อยู่บนแผนที่และหัวหน้าจอเกม
const SONG = { today: 'a1', review: 'a1', grammar: 'a2', novel: 'c1', toeic: 'b1', daily: 'a1', words: 'a2', me: 'a2' };
function noteBtns() { $$('.bgm').forEach(b => { b.innerHTML = pic('musical-notes'); b.setAttribute('aria-pressed', Music.level > 0); }); $('#bgm').hidden = page() !== 'map'; }
document.addEventListener('click', e => {
  if (!e.target.closest('.bgm')) return;
  const on = !Music.level; Music.set(on ? S.set.bgmWas || 1 : 0); Music.wake(); noteBtns();
});

function show(id, keep) {
  if (SUB[id]) { const [t, k] = SUB[id]; id = t; t === 'path' ? seg = k : pack = k; }
  const y = view.scrollTop, cat = $('.herop', view); tab = id; const p = page();
  view.className = 'v-' + p; bars();
  ({ today: drawToday, map: drawMap, review: drawReview, grammar: drawGrammar, novel: drawNovel, toeic: drawToeic, daily: drawDaily, words: drawWords, me: drawMe })[p](keep);
  const now = $('.herop', view); if (cat && now && cat.dataset.s === now.dataset.s && cat.className.replace(' live', '').trim() === now.className.trim()) now.replaceWith(cat); // วาดหน้าเดิมซ้ำ แมวตัวเดิมขยับต่อไม่สะดุด
  if (p !== 'map') view.scrollTop = keep ? y : 0;
  noteBtns(); if (!playing) Music.scene(p === 'map' ? lev : SONG[p]);
}
const pick = (kind, list, now) => `<div class="pseg" role="group">${list.map(([k, n]) => `<button type="button" data-${kind}="${k}" aria-pressed="${k === now}">${n}</button>`).join('')}</div>`;
const pathBar = () => pick('seg', [['les', 'บทเรียน'], ['day', 'ชีวิตประจำวัน'], ['gra', 'ไวยากรณ์'], ['nov', 'นิยาย'], ['toe', 'TOEIC']], seg);
const packBar = () => pick('pack', [['due', 'ทบทวน'], ['words', 'คลังคำ']], pack);
view.addEventListener('click', e => {
  const b = e.target.closest('[data-seg],[data-pack],[data-lev],[data-go]'); if (!b) return; const d = b.dataset; Sfx.tap();
  if (d.seg) { seg = d.seg; show('path'); } else if (d.pack) { pack = d.pack; show('review'); } else if (d.lev) { lev = d.lev; show('map'); } else show(d.go);
});

/* ---------- วันนี้ ---------- */
// ลำดับที่แนะนำในหนึ่งบท: รู้จักคำ → ฟัง → ไวยากรณ์ → เรียงประโยค → พูด → แต่งประโยคเอง → เก็บดาวที่เหลือ
const FLOW = ['cards', 'pop', 'gram', 'bridge', 'talk', 'write', 'match', 'spell'];
const flow = l => FLOW.filter(a => a !== 'gram' || GRAM[l.id]);
const nextAct = l => { const r = S.les[l.id] || {}, f = flow(l); return f.find(a => !r[a]) || f.find(a => r[a] < 3) || 'cards'; };
// บทของวันนี้: บทแรกที่ยังไม่จบบัตรคำ
const lessonNow = () => P.current();
const dots = (n, t) => `<span class="dots" role="img" aria-label="${t} ${n} จาก 3">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}">${i <= n ? ic('check') : ''}</i>`).join('')}</span>`;
// ชุดของน้องเหมียวเปลี่ยนตามวัน หลังหนึ่งทุ่มใส่ชุดนอน ถ้ากดเปลี่ยนเองจะจำไว้จนหมดวัน
const FIT = { swim: 'ว่ายน้ำ', wave: 'เที่ยวทะเล', explorer: 'นักสำรวจ', scholar: 'บัณฑิต', pilot: 'นักบิน', detective: 'นักสืบ', party: 'ปาร์ตี้', rain: 'กันฝน', pajama: 'นอน' };
const todayFit = () => { const f = S.set.fit, now = new Date(), h = now.getHours(); return f?.d === today() && FIT[f.n] ? f.n : h >= 19 || h < 4 ? 'pajama' : Object.keys(FIT)[now.getDay()]; };
const todayHero = () => hero3d(todayFit(), `น้องเหมียวใส่ชุด${FIT[todayFit()]}`);
let todo = {}; // กิจกรรมที่เลือกไว้ในหน้าวันนี้ รอกดยืนยัน
function drawToday() {
  const c = lessonNow(), boss = typeof c === 'string' && LEVELS.find(L => c === L.id + '-boss'), due = P.due().length, L = boss || LEVELS.find(x => x.id === c.level), r = boss ? {} : S.les[c.id] || {}, act = boss ? '' : nextAct(c);
  const mark = S.nvAt && CHAPTERS.find(x => x.key === S.nvAt.k), book = mark?.book || STORIES[myLevel()], ch = Novel.at(book), all = Novel.done(book) === book.chapters.length;
  const ev = Ev.next(), was = !S.place.ts && Draft.get();
  const won = boss && (S.boss[L.id] || 0) >= PASS;
  const rows = boss ? [] : [['cards', 'joker', 'บัตรคำ', r.cards || 0, 'ได้ดาว'], ['gram', 'puzzle-piece', 'ไวยากรณ์', r.gram || 0, 'ได้ดาว'], ['talk', 'studio-microphone', 'ฝึกพูด', r.talk || 0, 'ได้ดาว'], ['write', 'writing-hand', 'แต่งประโยค', r.write || 0, 'ได้ดาว']];
  if (todo.id !== (c.id || c)) todo = { id: c.id || c, a: '' };
  view.innerHTML = `<div class="tday"><div class="heroz">${todayHero()}<button type="button" class="fitb" id="td-fit">${ic('fit')}เปลี่ยนชุด</button><button type="button" class="fitb talkb" id="td-chat" aria-label="คุยกับเหมียว">${ic('chat')}คุยกัน</button></div><div class="stack up">
    ${S.place.ts ? '' : `<button type="button" class="pan rvw lvl1" id="td-pl">${pic('graduation-cap')}<span><b>วัดระดับก่อนเริ่มเรียน</b><small>${was ? `ทำค้างไว้ที่ข้อ ${was.log.length + 1} แตะเพื่อทำต่อ` : 'จะได้เริ่มเรียนตรงระดับที่พอดี'}</small></span>${ic('next')}</button>`}
    <section class="pan"><div class="line1"><div><span class="lchip" style="--c:${GUIDE[L.id].color}">${L.code} · ${boss ? 'ท้ายระดับ' : `บทที่ ${c.n}`}</span><h2>${boss ? `ด่านทดสอบ ${L.code}` : esc(c.th)}</h2></div><span class="mins">${ic('clock')}ราว 5 นาที</span></div>
      ${boss ? `<button type="button" class="btn wide" id="td-go">${won ? 'ทดสอบอีกครั้ง' : 'เริ่มทดสอบ'}</button><p class="hint mid">${QUIZ} ข้อ ผ่านที่ ${PASS} ข้อ</p>`
    : `<div class="todo" role="radiogroup" aria-label="เลือกกิจกรรมของบทนี้">${rows.map(([a, art, t, n, say]) => `<label id="td-${a}"><input type="radio" name="td" value="${a}" ${todo.a === a ? 'checked' : ''}>${pic(art)}<span><b>${t}</b>${a === 'cards' ? '<small>เรียนจบ บทถัดไปเปิดทันที</small>' : ''}${dots(n, say)}</span>${a === 'cards' ? '<em>เริ่มที่นี่</em>' : ''}</label>`).join('')}</div>
      <p class="hint mid" id="td-how" aria-live="polite"></p><button type="button" class="btn wide" id="td-go"></button>`}</section>
    <nav class="goto" aria-label="ทางลัด">${[['grammar', 'puzzle-piece', 'ไวยากรณ์'], ['novel', 'open-book', 'นิยาย'], ['toeic', 'headphone', 'TOEIC'], ['words', 'magnifying-glass-tilted-left', 'คลังคำ']].map(([k, a, t]) => `<button type="button" data-go="${k}"><span>${pic(a)}</span>${t}</button>`).join('')}</nav>
    ${due ? `<button type="button" class="pan rvw" id="td-rv">${pic('brain')}<span><b>ทบทวน ${due} คำ</b><small>ถึงเวลาทวนก่อนลืม</small></span>${ic('next')}</button>` : ''}
    ${ev ? `<section class="pan nov1">${Ev.img(ev, 'cov evc')}<div><p class="hint">ชีวิตประจำวัน ${ev.level.toUpperCase()} · ชุดที่ ${ev.n}</p><h3>${esc(ev.th)}</h3><button type="button" class="btn mid1" id="td-ev">${Ev.got(ev) ? 'เรียนต่อ' : 'เริ่ม 8 คำ'}</button></div></section>` : ''}
    <section class="pan nov1">${Novel.cover(book)}<div><p class="hint">นิยาย ${code(book)}${all ? '' : ` · ตอนที่ ${ch.n}`}</p><h3>${esc(all ? book.th : ch.n === 1 ? book.th : ch.th)}</h3><button type="button" class="btn mid1" id="td-nv">${all ? 'เลือกตอนอ่านซ้ำ' : mark ? 'อ่านต่อ' : 'เริ่มอ่าน'}</button></div></section></div></div>`;
  $('#td-fit').onclick = () => {
    const all = Object.keys(FIT); Object.assign(S.set, { fit: { d: today(), n: all[(all.indexOf(todayFit()) + 1) % all.length] }, ts: Date.now() }); Store.save(); Sfx.tap();
    $('.heroz b-scene').outerHTML = todayHero(); toast(`ชุด${FIT[todayFit()]}`); Meow.say('hi', $('.heroz b-scene'), 1500, 250);
  };
  $('#td-chat').onclick = () => { Sfx.tap(); Chat.open(); };
  const say = () => { const a = todo.a, b = $('#td-go'); b.disabled = !a; b.textContent = a ? `ยืนยัน เริ่ม${GAME[a].name}` : 'เลือกกิจกรรมก่อน'; $('#td-how').textContent = a ? GAME[a].how : 'แตะเลือกหนึ่งอย่าง แล้วกดยืนยันเพื่อเริ่ม'; };
  if (!boss) { say(); $('.todo', view).onchange = e => { todo.a = e.target.value; Sfx.tap(); say(); }; }
  $('#td-go').onclick = () => { Sfx.tap(); if (boss) return bossSheet(L); const a = todo.a; if (a) { todo.a = ''; startLesson(c, a); } };
  if (due) $('#td-rv').onclick = () => { Sfx.tap(); sureSheet({ img: pic('brain'), head: 'ทบทวน', name: `ทบทวน ${Math.min(SET, due)} คำ`, line: 'คำที่ถึงเวลาทวนก่อนลืม', facts: due > SET ? [`รอทวนทั้งหมด ${due} คำ`] : ['ราว 3 นาที'], ok: 'ยืนยัน เริ่มทบทวน', go: () => startReview() }); };
  if (ev) $('#td-ev').onclick = () => { Sfx.tap(); const a = nextAct(ev); sureSheet({ img: Ev.img(ev, 'cov evc'), head: `ชีวิตประจำวัน ${ev.level.toUpperCase()} · ชุดที่ ${ev.n}`, name: ev.th, line: GAME[a].how, facts: [GAME[a].name, `${ev.words.length} คำ`], ok: `ยืนยัน เริ่ม${GAME[a].name}`, go: () => startLesson(ev, a) }); };
  if ($('#td-pl')) $('#td-pl').onclick = placeSheet;
  $('#td-nv').onclick = () => { Sfx.tap(); if (all) return bookSheet(book); sureSheet({ img: Novel.cover(book), head: `นิยาย ${code(book)}`, name: book.th, line: ch.th === book.th ? '' : esc(ch.th), facts: [`ตอนที่ ${ch.n}`, `ทั้งหมด ${book.chapters.length} ตอน`], ok: mark ? 'ยืนยัน อ่านต่อ' : 'ยืนยัน เริ่มอ่าน', go: () => startNovel(ch) }); };
  Meow.invite($('.heroz b-scene'));
}

/* ---------- แผนที่ ---------- */
const STEP = 146, BASE = 250, TOP = 250;
const spotX = i => Math.sin(i * 1.05 + 0.5);
function drawMap(keep) {
  const y = view.scrollTop, cur = P.current(), curId = typeof cur === 'string' ? cur : cur.id, mine = curId.slice(0, 2);
  lev ||= mine; const L = LEVELS.find(x => x.id === lev);
  const li = LEVELS.indexOf(L), H = BASE + STEP * 8 + TOP, open = P.levelOpen(li), done = (S.boss[L.id] || 0) >= PASS;
    const spots = L.lessons.map((l, i) => {
      const s = P.stars(l.id), ok = P.open(l);
      return `<div class="spot" style="bottom:${BASE + STEP * i}px;--sx:${spotX(i).toFixed(3)}" data-spot="${l.id}"><button type="button" id="spot-${l.id}" class="disc ${ok ? '' : 'shut'} ${l.id === curId ? 'now' : ''} ${P.finished(l.id) ? 'done' : ''}" aria-label="บทที่ ${l.n} ${l.th} ${ok ? s + ' จาก 15 ดาว' : 'ยังไม่เปิด'}">
        <svg class="ringp" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/><circle class="v" cx="50" cy="50" r="46" pathLength="100" stroke-dasharray="${s / 15 * 100} 100"/></svg>${pic(l.words[0].art)}${ok ? '' : `<i>${pic('locked')}</i>`}</button><span class="lab">${l.n}. ${esc(l.th)}</span></div>`;
    }).join('');
    const world = `<section class="world ${open ? '' : 'far'}" id="land-${L.id}" style="height:${H}px" aria-label="ระดับ ${L.code}">${land(L.id)}<svg class="path" aria-hidden="true"></svg>${spots}
      <div class="spot boss" style="bottom:${BASE + STEP * 8 + 10}px;--sx:0" data-spot="${L.id}-boss"><button type="button" id="spot-${L.id}-boss" class="disc ${curId === L.id + '-boss' ? 'now' : ''} ${done ? 'done' : ''}" aria-label="ด่านทดสอบ ${L.code}">${pic(done ? '1st-place-medal' : 'trophy')}</button><span class="lab">ด่านทดสอบ ${L.code}</span></div>
      <button type="button" class="sign" id="sign-${L.id}" style="--c:${GUIDE[L.id].color}" aria-label="ระดับ ${L.code} ${GUIDE[L.id].hard} ดูรายละเอียด"><b>${L.code}</b><span>${L.name}<small>${GUIDE[L.id].hard} · ดูรายละเอียด</small></span>${hardBars(li)}</button></section>`;
  const l = open && L.lessons.find(x => P.open(x) && !P.finished(x.id)), go = !open ? `วัดระดับเพื่อเปิด ${L.code}` : l ? `${Object.keys(S.les[l.id] || {}).length ? 'เรียนต่อบทที่' : 'เริ่มบทที่'} ${l.n}` : done ? '' : `ทำด่านทดสอบ ${L.code}`;
  view.innerHTML = `<div class="head">${pathBar()}<div class="lvs" role="group" aria-label="ระดับ">${LEVELS.map((x, i) => `<button type="button" id="go-${x.id}" data-lev="${x.id}" class="${P.levelOpen(i) ? '' : 'shut'}" aria-pressed="${x === L}">${x.code}</button>`).join('')}</div></div>${world}${go ? `<div class="stick"><button type="button" class="btn wide" id="map-go">${go}</button></div>` : ''}${mine === lev ? `<div id="hero">${mascot('idle', 'explorer')}</div>` : ''}`;
  if (go) $('#map-go').onclick = () => { Sfx.tap(); !open ? placeSheet() : l ? lessonSheet(l) : bossSheet(L); };
  $$('.path', view).forEach(drawPath);
  if (mine !== lev) { view.scrollTop = keep ? y : view.scrollHeight; return; }
  const from = lastSpot; lastSpot = curId;
  const spot = placeHero(curId);
  view.scrollTop = keep ? y : curId.endsWith('-1') && curId === mine + '-1' ? view.scrollHeight : spot.y - view.clientHeight * 0.45;
  if (from && from !== curId && view.querySelector(`[data-spot="${from}"]`)) hop(from, curId);
}
function drawPath(svg) {
  const w = svg.clientWidth, h = svg.clientHeight, amp = Math.min(150, w * 0.24);
  const pts = [[w / 2, h - 130], ...Array.from({ length: 8 }, (_, i) => [w / 2 + spotX(i) * amp, h - BASE - STEP * i - 44]), [w / 2, h - BASE - STEP * 8 - 60]];
  let d = `M${pts[0]}`; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], m = (a[1] + b[1]) / 2; d += `C${a[0]} ${m} ${b[0]} ${m} ${b}`; }
  svg.innerHTML = `<path d="${d}" class="p1"/><path d="${d}" class="p2"/>`;
}
function heroAt(id) {
  const s = view.querySelector(`[data-spot="${id}"]`), b = $('.disc', s).getBoundingClientRect(), v = view.getBoundingClientRect();
  const cx = b.left + b.width / 2, right = cx < v.left + v.width / 2 + 1;
  return { x: cx - v.left + (right ? b.width / 2 - 2 : -b.width / 2 - 98), y: b.top - v.top + view.scrollTop + b.height - 109, flip: right };
}
function placeHero(id) { const p = heroAt(id), h = $('#hero'); h.style.transform = `translate(${p.x}px,${p.y}px)`; h.classList.toggle('flip', p.flip); return p; }
async function hop(from, to) {
  const h = $('#hero'), a = heroAt(from), b = heroAt(to), e = $('.mascot', h); e.classList.remove('idle'); e.classList.add('walk'); h.classList.toggle('flip', b.x < a.x);
  await anim(h, { transform: [`translate(${a.x}px,${a.y}px)`, `translate(${(a.x + b.x) / 2}px,${Math.min(a.y, b.y) - 40}px)`, `translate(${b.x}px,${b.y}px)`] }, { duration: 1300, easing: 'ease-in-out', delay: 350, fill: 'backwards' });
  if (!h.isConnected) return; h.classList.toggle('flip', b.flip); e.classList.remove('walk'); e.classList.add('cheer'); Sfx.good(); await wait(900); e.classList.remove('cheer'); e.classList.add('idle');
}
new ResizeObserver(() => { if (page() !== 'map') return; $$('.path', view).forEach(drawPath); if ($('#hero')) placeHero(lastSpot); }).observe(view);
view.addEventListener('click', e => {
  const sg = e.target.closest('.sign'); if (sg) { Sfx.tap(); return guideSheet(sg.id.slice(5)); }
  const d = e.target.closest('.disc'); if (!d) return;
  const id = d.id.slice(5), boss = LEVELS.find(L => id === L.id + '-boss');
  Sfx.tap();
  if (boss) return bossSheet(boss);
  const l = LESSONS.find(x => x.id === id);
  if (P.open(l)) return lessonSheet(l);
  shake(d);
  const i = LEVELS.findIndex(L => L.id === l.level);
  toast(P.levelOpen(i) ? `เรียนบัตรคำบทที่ ${l.n - 1} ให้จบ แล้วบทนี้จะเปิด` : `เรียนบัตรคำ ${LEVELS[i - 1].code} ให้ครบทุกบท หรือวัดระดับ เพื่อเปิดระดับ ${LEVELS[i].code}`);
});

/* ---------- แผ่นรายละเอียดบท ---------- */
function openSheet(html, cls = '') {
  if (shutting) sheet.getAnimations().forEach(a => a.cancel()); sheet.className = cls; sheet.style.transform = ''; sheet.innerHTML = `<i class="grab" aria-hidden="true"></i><button type="button" class="x" id="sheet-x" aria-label="ปิด">${ic('x')}</button>${html}`;
  if (!sheet.open) sheet.showModal(); sheet.scrollTop = 0; $('#sheet-x').onclick = shut; sheet.onclick = null;
}
// ปิดแบบเลื่อนลง ใช้กับปุ่มปิด แตะพื้นหลัง และปัดลง
let shutting = null;
const stay = () => sheet.classList.contains('stay'); // แผ่นที่ต้องเลือกก่อน: แตะพื้นหลังหรือปัดลงพลาดแล้วไม่หาย ปิดได้ด้วยปุ่มกากบาท
function shut() {
  if (!sheet.open || shutting) return; const from = sheet.style.transform || 'none', wide = innerWidth >= 620 && from === 'none';
  sheet.classList.add('bye'); shutting = anim(sheet, wide ? { opacity: [1, 0], transform: ['none', 'translateY(18px)'] } : { transform: [from, 'translateY(105%)'] }, { duration: 210, easing: 'cubic-bezier(.4,0,.8,.5)', fill: 'forwards' }).then(() => { shutting = null; if (sheet.classList.contains('bye')) sheet.close(); });
}
sheet.addEventListener('close', () => { sheet.getAnimations().forEach(a => a.cancel()); sheet.classList.remove('bye'); sheet.style.transform = ''; });
sheet.addEventListener('cancel', e => { e.preventDefault(); if (!stay()) shut(); });
sheet.addEventListener('click', e => { if (e.target !== sheet || stay()) return; const r = sheet.getBoundingClientRect(); if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) shut(); });
// ปัดแผ่นลงเพื่อปิด: เริ่มลากได้เมื่อเนื้อหาอยู่บนสุดแล้วเท่านั้น จะได้ไม่ชนกับการเลื่อนอ่าน
let pull = null;
sheet.addEventListener('touchstart', e => {
  const t = e.touches[0]; pull = null; if (e.touches.length > 1 || shutting || stay() || innerWidth >= 620 || e.target.closest('input,textarea')) return;
  for (let n = e.target; n && n !== document; n = n.parentNode) { if (n.scrollTop > 0) return; if (n === sheet) break; }
  if (t.clientY >= sheet.getBoundingClientRect().top) pull = { x: t.clientX, y: t.clientY, d: 0, t: performance.now(), v: 0, on: false };
}, { passive: true });
sheet.addEventListener('touchmove', e => {
  if (!pull) return; const t = e.touches[0], dx = t.clientX - pull.x, dy = t.clientY - pull.y;
  if (!pull.on) { if (Math.hypot(dx, dy) < 7) return; if (dy <= 0 || Math.abs(dx) > dy) { pull = null; return; } pull.on = true; }
  if (e.cancelable) e.preventDefault(); const d = Math.max(0, dy - 7), now = performance.now(); pull.v = pull.v * .6 + (d - pull.d) / Math.max(1, now - pull.t) * .4; pull.d = d; pull.t = now; sheet.style.transform = `translateY(${d}px)`;
}, { passive: false });
const drop = () => { const p = pull; pull = null; if (!p?.on) return; if (p.d > 110 || p.v > .55 && p.d > 24) return shut(); const f = sheet.style.transform; sheet.style.transform = ''; anim(sheet, { transform: [f || 'none', 'none'] }, { duration: 240, easing: 'cubic-bezier(.2,.9,.3,1)' }); };
sheet.addEventListener('touchend', drop); sheet.addEventListener('touchcancel', drop);
document.addEventListener('touchstart', () => {}, { passive: true }); // ให้ iPhone แสดงสถานะตอนกดปุ่ม (:active)
document.addEventListener('contextmenu', e => { if (!e.target.closest('input,textarea')) e.preventDefault(); }); // แตะค้างแล้วไม่มีเมนูของเบราว์เซอร์
document.addEventListener('dragstart', e => { if (!e.target.closest?.('[draggable=true]')) e.preventDefault(); });
function lessonSheet(l) {
  Voice.load(l.id);
  const r = S.les[l.id] || {}, next = nextAct(l), s = P.stars(l.id);
  openSheet(`<header>${pic(l.words[0].art)}<div><h2>${l.n}. ${esc(l.th)}</h2><p class="lvl"><span class="eng">${esc(l.en)}</span>${l.level === 'tc' ? '<span>ศัพท์ TOEIC</span>' : `${hardBars(LEVELS.findIndex(L => L.id === l.level), 1)}<span>${l.level.toUpperCase()} ${GUIDE[l.level].hard}</span>`}</p></div></header>
    <p class="tip">${esc(l.tip)}</p>
    <p class="hint" id="act-h">แตะเลือกกิจกรรม แล้วกดยืนยันเพื่อเริ่ม</p><div class="acts pick1" role="radiogroup" aria-labelledby="act-h">${flow(l).map(a => `<label id="act-${a}"><input type="radio" name="act" value="${a}" ${a === next ? 'checked' : ''}>${pic(GAME[a].art)}<span><b>${GAME[a].name}</b><small>${GAME[a].how}</small></span>${starRow(r[a] || 0)}${a === next ? `<em>${Object.keys(r).length ? 'ถัดไป' : 'แนะนำ'}</em>` : ''}</label>`).join('')}</div>
    ${Gl.forLesson(l.id).map(t => `<button type="button" class="glk" data-gl="${t.id}">${Gl.img(t)}<span><small>อ่านหลักไวยากรณ์ที่ใช้ในบทนี้</small><b>${esc(t.th)}</b></span>${ic('next')}</button>`).join('')}
    <p class="hint">${P.finished(l.id) || l.level === 'tc' || l.ev ? `ได้ ${s} จาก 15 ดาว` : 'จบบัตรคำแล้วไปต่อได้เลย กิจกรรมอื่นเป็นของเสริม'}</p>
    <button type="button" class="btn wide" id="act-go"></button>`);
  const got = () => $('.pick1 input:checked', sheet).value, say = () => { const a = got(); $('#act-go').textContent = `ยืนยัน ${r[a] ? 'เล่นซ้ำ' : 'เริ่ม'}${GAME[a].name}`; }; say();
  $('.pick1', sheet).onchange = () => { Sfx.tap(); say(); };
  sheet.onclick = e => {
    const g = e.target.closest('[data-gl]'); if (g) { sheet.close(); return readTopic(Gl.of(g.dataset.gl)); }
    if (!e.target.closest('#act-go')) return; const a = got(); Sfx.tap(); sheet.close(); startLesson(l, a);
  };
}
/* ---------- ระดับและการวัดระดับ ---------- */
function guideSheet(focus) {
  const me = S.place.ts ? S.place.start : -1;
  openSheet(`<h2>แต่ละระดับยากแค่ไหน</h2><p class="hint">ระดับตามกรอบ CEFR ที่ใช้กันทั่วโลก จากง่ายไปยาก</p>
    <div class="guide">${LEVELS.map((L, i) => { const g = GUIDE[L.id], w = BY_ID[g.eg]; return `<details name="lv" ${L.id === (focus || LEVELS[Math.max(0, Math.min(me, LEVELS.length - 1))].id) ? 'open' : ''} style="--c:${g.color}"><summary><b>${L.code}</b><span>${g.hard}<small>${L.name}${me === i || (me > i && i === LEVELS.length - 1) ? ' · แนะนำสำหรับคุณ' : ''}</small></span>${hardBars(i, 1)}</summary>
      <dl><dt>เหมาะกับ</dt><dd>${g.who}</dd><dt>เรียนแล้วทำได้</dt><dd>${g.can}</dd><dt>ไวยากรณ์</dt><dd>${g.gram}</dd><dt>เทียบชั้นเรียน</dt><dd>${g.school}</dd><dt>เทียบ TOEIC</dt><dd>${toeicOf(i)}${BANDS[i] ? ` (ฟัง ${BANDS[i][1]} อ่าน ${BANDS[i][2]})` : ''}</dd></dl>
      <button type="button" class="ex" data-ex="${w.id}">${esc(w.s)}</button><small class="exth">${esc(w.sth)}</small>
      <button type="button" class="slow" data-to="${L.id}">${P.levelOpen(i) ? `ไปที่ ${L.code}` : `ยังไม่เปิด ดูเส้นทาง ${L.code}`}</button></details>`; }).join('')}</div>
    <button type="button" class="btn wide" id="pl-go">${S.place.ts ? 'วัดระดับอีกครั้ง' : 'วัดระดับของฉัน'}</button><p class="hint mid">เลือกได้ทั้งแบบละเอียด 48 ข้อ และแบบเร็ว 20 ข้อ</p>`);
  sheet.onclick = e => {
    if (e.target.closest('#pl-go')) { sheet.close(); return placeSheet(); }
    const x = e.target.closest('[data-ex]'); if (x) return void Voice.say(BY_ID[x.dataset.ex], 's');
    const t = e.target.closest('[data-to]'); if (t) { sheet.close(); lev = t.dataset.to; show('map'); }
  };
}
const toeicOf = i => BANDS[i] ? `${BANDS[i][1] + BANDS[i][2]} คะแนนขึ้นไป` : `${BANDS.at(-1)[1] + BANDS.at(-1)[2]} คะแนนขึ้นไป (TOEIC วัดแยกได้ถึง C1)`;
// ถามยืนยันก่อนเริ่มกิจกรรมจากหน้าวันนี้: บอกให้ชัดว่ากำลังจะเริ่มอะไร
function sureSheet({ img, head, name, line, facts, ok, go }) {
  openSheet(`<div class="sure">${img}<p class="hint">${head}</p><h2>${esc(name)}</h2>${line ? `<p>${line}</p>` : ''}<i class="facts">${facts.map(f => `<em>${f}</em>`).join('')}</i></div>
    <button type="button" class="btn wide" id="ok-go">${ok}</button><button type="button" class="slow wide" id="ok-no">ยังก่อน</button>`);
  $('#ok-go').onclick = () => { Sfx.tap(); sheet.close(); go(); }; $('#ok-no').onclick = () => { Sfx.tap(); shut(); };
}
const card1 = (group, v, art, name, line, facts) => `<label><input type="radio" name="${group}" value="${v}">${pic(art)}<span><b>${name}</b><small>${line}</small><i class="facts">${facts.map(f => `<em>${f}</em>`).join('')}</i></span></label>`;
const PLACE = [['full', 'microscope', 'แบบละเอียด', 'แม่นกว่า และรู้ระดับแยกทักษะชัดกว่า', ['48 ข้อ', '20–25 นาที']], ['quick', 'high-voltage', 'แบบเร็ว', 'ใช้หาจุดเริ่มเรียนคร่าว ๆ', ['20 ข้อ', '8–10 นาที']]];
// เลือกแบบทดสอบก่อน แล้วกดยืนยันจึงเริ่ม: แตะการ์ดคือเลือกเฉย ๆ เปลี่ยนใจได้จนกว่าจะกดปุ่มเริ่ม
function placeSheet() {
  const d = Draft.get(), kind = n => n >= 12 ? ['แบบละเอียด', 48] : ['แบบเร็ว', 20];
  openSheet(`<h2 id="pt-h">วัดระดับแบบไหนดี</h2><p class="hint">แตะเลือกหนึ่งแบบ แล้วกดยืนยันเพื่อเริ่ม</p>
    <div class="choose1" role="radiogroup" aria-labelledby="pt-h">
    ${d ? card1('pt', 'resume', 'hourglass-not-done', 'ทำต่อจากที่ค้างไว้', `${kind(d.per)[0]} ทำไปแล้ว ${d.log.length} ข้อ`, [`ต่อข้อ ${d.log.length + 1}`]) : ''}
    ${PLACE.map(x => card1('pt', ...x)).join('')}</div>
    <p class="tip" id="pt-tip" aria-live="polite">วัดคำศัพท์ ไวยากรณ์ การฟัง และการอ่าน ข้อไหนไม่รู้ให้กดข้าม ออกกลางคันแล้วกลับมาทำต่อได้ภายใน 3 วัน</p>
    <button type="button" class="btn wide" id="pt-ok" disabled>เลือกแบบทดสอบก่อน</button>`);
  const ok = $('#pt-ok'), tip = $('#pt-tip'), was = tip.textContent, got = () => $('.choose1 input:checked', sheet)?.value;
  $('.choose1', sheet).onchange = () => {
    const v = got(); Sfx.tap(); ok.disabled = false; ok.textContent = v === 'resume' ? `ยืนยัน ทำต่อข้อ ${d.log.length + 1}` : `ยืนยัน เริ่ม${v === 'full' ? 'แบบละเอียด 48' : 'แบบเร็ว 20'} ข้อ`;
    tip.textContent = d && v !== 'resume' ? `เริ่มใหม่แล้ว ${d.log.length} ข้อที่ทำค้างไว้จะหายไป` : was;
  };
  ok.onclick = () => { const v = got(); if (!v) return; sheet.close(); Sfx.tap(); if (v !== 'resume') Draft.set(null); startPlace(v === 'resume' ? d : { per: v === 'full' ? 12 : 5 }); };
}
function startPlace(opt) {
  run('place', 'วัดระดับ', { ...opt, seen: S.place.seen }, r => {
    const n = LEVELS.length, start = r.lv + 1, st = Math.min(start, n - 1), L = LEVELS[st], right = r.log.filter(a => a[1]).length, now = Date.now();
    const code = i => i < 0 ? 'ก่อน A1' : LEVELS[i].code, name = code(r.lv);
    const near = r.next > r.prev ? r.lv + 1 : r.lv - 1, sure = r.conf >= .75;
    const own = r.skills.map((t, i) => [t, i]).filter(x => x[0] !== null).sort((a, b) => a[0] - b[0]), low = own[0], gap = own.length > 1 && own.at(-1)[0] - low[0] >= .5;
    S.place = { start, open: Math.max(S.place.open, start), right, asked: r.log.length, ts: now, skills: r.skills, per: r.per, seen: r.log.map(a => a[0]),
      hist: [...(S.place.hist || []), { ts: now, th: +r.th.toFixed(2), n: r.log.length }].slice(-10) };
    tab = 'path'; seg = 'les'; lev = null;
    const miss = r.log.filter(a => !a[1]);
    result({
      head: start ? `ระดับของคุณคือ ${name}` : 'เริ่มต้นที่ A1 กัน', xp: r.per >= 12 ? 40 : 20, line: `ตอบถูก ${right} จาก ${r.log.length} ข้อ${start ? ` · เทียบ TOEIC ราว ${toeicOf(r.lv)}` : ''}`,
      extra: `<div class="card2 ptres">${skillBars(r.skills)}<p><b>${sure ? 'ผลค่อนข้างชัดเจน' : `อยู่คาบเกี่ยวระหว่าง ${near < r.lv ? `${code(near)} กับ ${name}` : `${name} กับ ${code(near)}`}`}</b> ${sure ? 'คำตอบส่วนใหญ่ชี้ไปที่ระดับเดียวกัน' : r.per < 12 ? 'ลองแบบละเอียดเพื่อให้ชัดขึ้น' : 'ถือว่าอยู่ช่วงรอยต่อของสองระดับ'}</p>
        <p>${start >= n ? 'คุณผ่านทุกระดับแล้ว เปิดบทเรียนให้ครบทุกบท ลองเก็บคำที่ยังไม่คุ้นใน C2' : start ? `แนะนำให้เรียน ${L.code} (${GUIDE[L.id].hard}) บทก่อนหน้านี้เปิดให้ย้อนทบทวนได้ทุกบท` : GUIDE.a1.can}${gap ? ` และฝึก${SKILLS[low[1]].th}เพิ่ม เพราะเป็นทักษะที่อ่อนที่สุดตอนนี้` : ''}</p></div>`,
      main: [`เริ่มเรียนที่ ${L.code}`, leave], second: miss.length ? [`ดูเฉลยข้อที่พลาด ${miss.length} ข้อ`, () => reviewPlace(miss)] : ['ดูว่าแต่ละระดับยากแค่ไหน', () => { leave(); guideSheet(L.id); }],
    });
  });
}
function reviewPlace(miss) {
  // ข้อศัพท์จากบทเรียนตอบเป็นความหมายไทย หน้าเฉลยจึงแสดงเป็นคำอังกฤษในประโยค แล้วให้กดดูความหมาย
  const view1 = ([id, , pick]) => {
    const x = Cat.item(id);
    if (x.en) {
      const w = BY_ID[id.slice(2)], p = pick && LEVELS[x.i].lessons.flatMap(l => l.words).find(o => o.th === pick), at = w.s.toLowerCase().indexOf(w.en.toLowerCase());
      return { ...x, q: at < 0 ? esc(w.s) : `${esc(w.s.slice(0, at))}<u>${esc(w.s.slice(at, at + w.en.length))}</u>${esc(w.s.slice(at + w.en.length))}`, qt: w.sth, no: p && [p.en, p.th], ok: [w.en, w.th] };
    }
    // แบบทดสอบที่ทำค้างไว้ก่อนเปลี่ยนเป็นอังกฤษเก็บคำตอบเป็นภาษาไทย
    const n = pick ? Math.max(x.opts.indexOf(pick), x.th.indexOf(pick, 2) - 2) : -1;
    if (x.gap) return { ...x, q: esc(x.gap).replace('___', `<u>${esc(x.opts[0])}</u>`), qt: x.th[0], no: n > 0 && [x.opts[n]], ok: [x.opts[0]] };
    return { ...x, q: esc(x.ask), qt: x.th[1], no: n > 0 && [x.opts[n], x.th[2 + n]], ok: [x.opts[0], x.th[2]] };
  };
  run((stage, _w, api) => {
    const its = miss.map(view1).sort((a, b) => a.i - b.i), row = (c, i, [en, th]) => `<button type="button" disabled class="${c}"><i>${ic(i)}</i><span>${esc(en)}${thai(th)}</span></button>`;
    stage.className = 'g-toeic';
    stage.innerHTML = its.map((x, n) => `<section class="rev"><div class="thead"><b style="background:${GUIDE[LEVELS[x.i].id].color}">${LEVELS[x.i].code}</b><span>${SKILLS.find(s => s.k === x.k).th}</span>${x.say || x.en ? speakBtn('rv-' + n) : ''}</div>
      ${x.say || x.read ? `<div class="script"><p>${esc(x.say || x.read)}</p>${thai(x.th[0])}</div>` : ''}<div class="tq"><p class="tqq">${x.q}</p>${thai(x.qt)}
      <div class="tos">${x.no ? row('wrong', 'x', x.no) : ''}${row('right', 'check', x.ok)}</div>${x.no ? '' : '<p class="why">ข้ามข้อนี้ไป</p>'}${thaiBtn()}</div></section>`).join('') + '<button type="button" class="btn wide" id="rv-end">ไปที่เส้นทาง</button>';
    stage.onclick = e => { const s = e.target.closest('.rev'); if (s && thaiTap(e, s)) return; const b = e.target.closest('[id^=rv-]'); if (!b) return; if (b.id === 'rv-end') return leave(); const x = its[b.id.slice(3)]; x.say ? Voice.clip('p' + x.id, 'pl-' + LEVELS[x.i].id, x.say, false, 60000) : Voice.say(BY_ID[x.id.slice(2)]); };
    api.progress(1);
  }, 'เฉลย', [], () => {});
}
// บนเว็บ: ชวนเชื่อมบัญชีครั้งเดียว ทั้งคนใหม่และคนที่เรียนอยู่แล้ว
function inviteAccount() {
  const K = 'nguang.acct'; let seen; try { seen = localStorage.getItem(K); } catch {}
  if (seen || !Cloud.ready || Cloud.user || playing || sheet.open || tab !== 'today') return false;
  try { localStorage.setItem(K, 1); } catch {}
  openSheet(`<div class="hey">${mascot('idle', todayFit())}<h2 id="ac-h" tabindex="-1">เชื่อมบัญชีไว้ไหม</h2><p>เรียนต่อได้ทั้งคอมและมือถือ ดาว แต้ม และคำที่จำได้ไม่หาย เคยมีบัญชีแล้วให้เข้าด้วยอีเมลเดิม</p></div>
    <button type="button" class="btn wide" id="ac-yes">เข้าสู่ระบบด้วย Google</button><button type="button" class="slow wide" id="ac-later">ไว้ทีหลัง</button>
    <p class="hint">เราเก็บอีเมลและความก้าวหน้าของคุณไว้ออนไลน์ <a href="privacy.html" target="_blank" rel="noopener">นโยบายความเป็นส่วนตัว</a></p>`);
  $('#ac-h').focus(); $('#ac-yes').onclick = () => Cloud.login(); $('#ac-later').onclick = shut;
  sheet.addEventListener('close', () => setTimeout(welcome, 60), { once: true });
  return true;
}
// เพิ่งเข้าสู่ระบบ: บอกว่าเป็นบัญชีใหม่หรือบัญชีเดิม
function greetAccount() {
  if (!Cloud.fresh || Cloud.state !== 'ok' || !Cloud.user || playing || sheet.open) return false;
  Cloud.fresh = false;
  const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  openSheet(`<div class="hey">${mascot('idle', todayFit())}<h2 id="ac-h" tabindex="-1">${Cloud.had ? 'ยินดีต้อนรับกลับ' : 'เชื่อมบัญชีแล้ว'}</h2><p>${Cloud.had ? 'ดึงความคืบหน้าจากบัญชีเดิมมาให้แล้ว' : 'บันทึกความคืบหน้าขึ้นบัญชีใหม่ให้แล้ว'}<br><b class="acmail">${esc(Cloud.user.email)}</b></p></div>
    <button type="button" class="btn wide" id="ac-ok">เรียนต่อ</button>`);
  $('#ac-h').focus(); $('#ac-ok').onclick = shut;
  sheet.addEventListener('close', () => setTimeout(welcome, 60), { once: true });
  return true;
}
// ถามครั้งเดียวเมื่อเปิดครั้งแรกและยังไม่เคยเรียน
function welcome() {
  if (inviteAccount()) return;
  const K = 'nguang.hi'; let seen; try { seen = localStorage.getItem(K); } catch {}
  if (seen || !P.isNew() || playing || sheet.open || tab !== 'today') return;
  openSheet(`<div class="hey">${mascot('idle', todayFit())}<h2 id="hi-h" tabindex="-1">สวัสดี เราชื่อเหมียว</h2><p>วัดระดับก่อน จะได้เริ่มเรียนตรงที่พอดี แตะเลือกแล้วกดยืนยัน</p></div>
    <div class="choose1" role="radiogroup" aria-labelledby="hi-h">${PLACE.slice().reverse().map(([v, art, n, line, f]) => card1('hi', v, art, 'วัดระดับ' + n, line, f)).join('')}
    ${card1('hi', 'a1', 'seedling', 'ยังไม่วัด เริ่มที่ A1', 'เหมาะกับคนที่เพิ่งเริ่มเรียน', ['ไม่ต้องสอบ'])}</div>
    <button type="button" class="slow wide" id="hi-guide">ดูว่าแต่ละระดับยากแค่ไหน</button><button type="button" class="btn wide" id="hi-ok" disabled>เลือกหนึ่งอย่างก่อน</button>`, 'stay');
  const mark = () => { try { localStorage.setItem(K, 1); } catch {} }, got = () => $('.choose1 input:checked', sheet)?.value, ok = $('#hi-ok');
  $('#hi-h').focus(); $('#sheet-x').onclick = () => { mark(); shut(); };
  $('.choose1', sheet).onchange = () => { const v = got(); Sfx.tap(); ok.disabled = false; ok.textContent = v === 'a1' ? 'ยืนยัน เริ่มที่ A1' : `ยืนยัน เริ่มวัดระดับ ${v === 'full' ? 48 : 20} ข้อ`; };
  ok.onclick = () => { const v = got(); if (!v) return; mark(); Sfx.tap(); sheet.close(); if (v === 'a1') return toast('เริ่มที่ A1 บทที่ 1 เลือกกิจกรรมแรกได้เลย'); Draft.set(null); startPlace({ per: v === 'full' ? 12 : 5 }); };
  $('#hi-guide').onclick = () => { guideSheet('a1'); sheet.addEventListener('close', () => setTimeout(welcome, 60), { once: true }); }; // ดูระดับเสร็จแล้วกลับมาเลือกต่อ
}

function bossSheet(L) {
  const best = S.boss[L.id] || 0, i = LEVELS.indexOf(L);
  openSheet(`<header>${pic(best >= PASS ? '1st-place-medal' : 'trophy')}<div><h2>ด่านทดสอบ ${L.code}</h2><p>${QUIZ} ข้อ ผ่านที่ ${PASS} ข้อ</p></div></header>
    <p class="tip">ตอบถูกแต่ละข้อ บอลลูนของน้องเหมียวจะลอยสูงขึ้น ถ้าผ่านจะ${LEVELS[i + 1] ? `เปิดระดับ ${LEVELS[i + 1].code}` : 'ได้เหรียญของระดับสูงสุด'} ไม่บังคับ เรียนบัตรคำครบทุกบทก็ไปต่อได้ ถ้ารู้คำระดับนี้อยู่แล้ว สอบข้ามได้เลย</p>
    ${best ? `<p class="hint">คะแนนดีที่สุด ${best} จาก ${QUIZ}</p>` : ''}
    <button type="button" class="btn wide" id="boss-go">เริ่มทดสอบ</button>`);
  $('#boss-go').onclick = () => { sheet.close(); startBoss(L); };
}

/* ---------- ตัวควบคุมกิจกรรม ---------- */
function run(kind, title, words, onDone) {
  if (!playing) { const c = P.current(); curWas = c.id || c; hadBadges = badges(); }
  playing?.abort.abort(); Fx.bits = [];
  if (Array.isArray(words)) new Set(words.map(w => w.id.replace(/-\d+$/, ''))).forEach(id => Voice.load(id));
  const me = playing = { abort: new AbortController() };
  const lv = /^(?:nv-|ev-)?([abc][12])/.exec(words?.[0]?.id || '')?.[1] || 'b1';
  const song = kind === 'place' ? null : typeof kind === 'function' ? kind.song : lv; // วัดระดับและ TOEIC ต้องเงียบ
  play.className = kind.scene ? `p-scene p-${kind.scene}` : typeof kind === 'function' || kind === 'place' ? 'p-read' : `p-scene p-${lv}`;
  play.hidden = false; $('#top').inert = view.inert = $('#tabs').inert = true;
  play.innerHTML = `<header><button type="button" class="x" id="quit" aria-label="ออกจากกิจกรรม">${ic('x')}</button><div class="bar" role="progressbar" aria-label="ความคืบหน้า" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>${!song ? '' : '<button type="button" class="bgm" aria-label="เพลงพื้นหลัง"></button>'}<span>${esc(title)}</span></header><div id="stage"></div>`;
  Music.scene(song || null); noteBtns();
  const alive = () => playing === me;
  $('#quit').onclick = leave;
  addEventListener('keydown', e => { if (e.key === 'Escape') leave(); }, { signal: me.abort.signal });
  (typeof kind === 'function' ? kind : Games[kind])($('#stage'), words, {
    alive,
    progress(p) { const b = $('.bar', play); if (!b) return; b.setAttribute('aria-valuenow', Math.round(p * 100)); $('i', b).style.width = p * 100 + '%'; },
    quit(fn) { me.abort.signal.addEventListener('abort', fn); },
    keys(fn) { addEventListener('keydown', fn, { signal: me.abort.signal }); },
    done(r) { if (alive() && !me.abort.signal.aborted) { me.abort.abort(); onDone(r); } },
  });
  if (!kind.quiet) { const off = Pal.mount(play, $('#stage'), typeof kind === 'function' && !kind.song || kind === 'place' ? 'scholar' : todayFit(), alive); me.abort.signal.addEventListener('abort', off); }
  anim(play, { transform: ['translateY(36px)', 'none'], opacity: [0, 1] }, { duration: 230, easing: 'cubic-bezier(.2,.8,.3,1)' });
  ($('#go', play) || $('#quit')).focus({ preventScroll: true });
}
function leave() {
  playing?.abort.abort(); playing = null; Tc.stop(); Fx.bits = []; Pwa.settle();
  play.hidden = true; play.innerHTML = ''; play.className = ''; $('#top').inert = view.inert = $('#tabs').inert = false;
  const c = P.current(), id = c.id || c, same = id === curWas; if (!same) lev = null; show(tab, page() !== 'map' || same);
}
// main/second = [ข้อความปุ่ม, ฟังก์ชัน]
function result({ head, line, stars, xp, main, second, sad, extra = '' }) {
  const before = P.todayXp(); P.addXp(xp); bars();
  const hitGoal = before < S.set.goal && before + xp >= S.set.goal;
  $('#stage').className = 'g-end'; $('#stage').scrollTop = 0;
  $('#stage').innerHTML = `<div class="podium">${sad ? mascot('idle', 'rain') : mascot('cheer', 'party')}</div><h2 tabindex="-1">${head}</h2>${stars === undefined ? '' : `<div class="big3">${starRow(stars)}</div>`}
    <p>${esc(line)}</p><p class="xp">+${xp} แต้ม${hitGoal ? ' ถึงเป้าหมายวันนี้แล้ว' : ''}</p>${newBadges()}${extra}
    <div class="col"><button type="button" class="btn wide" id="r1">${main[0]}</button>${second ? `<button type="button" class="btn ghost wide" id="r2">${second[0]}</button>` : ''}</div>`;
  $('#r1').onclick = main[1]; if (second) $('#r2').onclick = second[1];
  const kids = $$('.big3 .on', play);
  kids.forEach((s, i) => { anim(s, { transform: ['scale(0) rotate(-90deg)', 'scale(1.35)', 'scale(1)'] }, { duration: 460, delay: 200 + i * 260, fill: 'backwards' }); setTimeout(() => s.isConnected && Fx.at(s, 12, ['#ffd24a', '#fff'], 4), calm.matches ? 0 : 520 + i * 260); });
  if (!sad) { Sfx.win(); Fx.rain(); }
  Meow.say(sad ? 'aww' : 'win', $('.podium .mascot', play), 0, sad ? 300 : 650).then(() => sad || $('.podium .mascot', play)?.after?.('purr')); // ร้องดีใจ แล้วหลับตาครางต่อ
  $('h2', play).focus({ preventScroll: true });
}
function startLesson(l, act) {
  run(act, GAME[act].name, act === 'cards' ? l.words : shuffle(l.words), r => {
    // บทหรือชุดต่อไปมาก่อนเสมอ ศัพท์ TOEIC ไม่มีบทต่อ
    const list = l.ev ? EV_SETS : LESSONS, at = list.indexOf(l), nl = at < 0 ? null : list[at + 1], was = nl && (l.ev || P.open(nl)); P.setStars(l.id, act, r.stars);
    const can = nl && (l.ev || P.open(nl)), opened = can && !was, on = can && P.finished(l.id) && !S.les[nl.id]?.cards;
    const due = P.due().length, k = flow(l).find(a => !S.les[l.id][a]), back = [backTo(), leave];
    const more = k && [k === 'cards' ? 'เรียนบัตรคำของบทนี้' : `ฝึกเสริม ${GAME[k].name}`, () => startLesson(l, k)];
    const go = on && [`${l.ev ? 'ชุดต่อไป' : nl.level === l.level ? `บทที่ ${nl.n}` : `ไปต่อ ${nl.level.toUpperCase()}`} ${nl.th}`, () => { if (l.ev) dayLevel = nl.level; startLesson(nl, 'cards'); }];
    const first = k === 'cards' ? more : go || back, rv = due && [`ทวน ${Math.min(SET, due)} คำที่ถึงเวลาทอง`, () => startReview()];
    result({
      head: r.stars === 3 ? 'เยี่ยมไปเลย' : r.stars === 2 ? 'ทำได้ดีมาก' : 'ผ่านแล้ว', line: r.line + (act === 'cards' && !due ? ` · ทวนรอบหน้า ${nextDue()}` : '') + (opened ? ` · เปิด${nl.level === l.level ? `บท “${nl.th}”` : `ระดับ ${nl.level.toUpperCase()}`} แล้ว` : ''), stars: r.stars, xp: 10 + r.stars * 5,
      main: first, second: rv || (more && first !== more ? more : first !== back ? back : ['เล่นอีกครั้ง', () => startLesson(l, act)]),
    });
  });
}
function startBoss(L) {
  run('boss', 'ด่านทดสอบ ' + L.code, L.lessons.flatMap(l => l.words), r => {
    const ok = r.score >= PASS, first = ok && (S.boss[L.id] || 0) < PASS, nl = LEVELS[LEVELS.indexOf(L) + 1];
    S.boss[L.id] = Math.max(S.boss[L.id] || 0, r.score); Store.save();
    result({
      head: ok ? `ผ่านระดับ ${L.code} แล้ว` : 'เกือบถึงแล้ว', stars: r.stars, sad: !ok, xp: ok ? (first ? 100 : 40) : 15,
      line: r.line + (ok ? (first && nl ? ` · เปิดระดับ ${nl.code} แล้ว` : '') : ` ต้องได้ ${PASS} ข้อ คำที่ผิดจะกลับมาให้ทวนในอีก 10 นาที`),
      main: ok ? [backTo(), leave] : ['ลองอีกครั้ง', () => startBoss(L)], second: ok ? null : [backTo(), leave],
    });
  });
}
const SET = 12; // คำต่อรอบทวน
function startReview(words = P.due().slice(0, SET)) {
  run('cards', 'ทบทวน', words, r => {
    const left = P.due().length, nx = nextDue();
    result({ head: 'ทบทวนเสร็จแล้ว', line: r.line + (left || !nx ? '' : ` · นัดทวนรอบหน้า ${nx}`), xp: words.length * 2, main: left ? [`ทบทวนต่ออีก ${Math.min(SET, left)} คำ`, () => startReview()] : ['เสร็จสิ้น', leave], second: left ? ['พอก่อน', leave] : null });
  });
}
const nextDue = () => { const now = Date.now(), t = P.known().map(P.dueAt).filter(x => x > now); const s = t.length ? Mem.when(Math.min(...t), now) : ''; return /^\d/.test(s) ? 'ในอีก ' + s : s; };

/* ---------- ทบทวน ---------- */
function drawReview() {
  const now = Date.now(), due = P.due(), known = P.known(), nx = nextDue();
  const weak = known.map(w => [Mem.read(S.w[w.id]).s, w]).sort((a, b) => a[0] - b[0]).slice(0, SET).map(x => x[1]);
  const m = known.map(w => Mem.read(S.w[w.id])), n = f => m.filter(f).length, far = k => x => x.due > now && Mem.dayOf(x.due) - Mem.dayOf(now) <= k;
  const steps = [['เพิ่งเริ่ม', n(x => x.stage < 2)], ['เริ่มจำได้', n(x => x.stage > 1 && x.s < 21)], ['จำได้นาน', n(x => x.stage > 1 && x.s >= 21)]];
  const plan = [['ถึงเวลาแล้ว', due.length], ['วันนี้', n(far(0))], ['พรุ่งนี้', n(far(1)) - n(far(0))], ['ใน 7 วัน', n(far(7)) - n(far(1))], ['ใน 30 วัน', n(far(30)) - n(far(7))], ['หลังจากนั้น', n(x => x.due > now) - n(far(30))]];
  const top = Math.max(1, ...plan.map(p => p[1]));
  view.innerHTML = `${packBar()}<div class="page">${known.length && !due.length ? hero3d('music', 'น้องเหมียวใส่หูฟัง', 'rd') : ''}<div class="banner">${known.length && !due.length ? '' : mascot('idle', 'detective')}<div><h2>${due.length ? `ถึงเวลาทองของ ${due.length}\u00a0คำ` : known.length ? 'ทวนครบตามนัดแล้ว' : 'ยังไม่มีคำให้ทบทวน'}</h2>
    <p>${due.length ? 'ทวนตอนที่กำลังจะลืม แล้วจะจำได้นานขึ้นทุกรอบ' : known.length ? `นัดถัดไป ${nx}` : 'เรียนบัตรคำในบทแรกก่อน แล้วแอปจะนัดทวนคำเหล่านั้นให้ที่นี่'}</p>
    ${due.length ? `<button type="button" class="btn" id="rv">เริ่มทบทวน ${Math.min(SET, due.length)} คำ</button>` : known.length ? '<button type="button" class="btn" id="rw">ฝึกคำที่ยังไม่แม่น</button>' : '<button type="button" class="btn" id="rm">เริ่มบทแรก</button>'}</div></div>
    ${known.length ? `<h3>คำของคุณอยู่ตรงไหนแล้ว</h3><div class="steps">${steps.map(([t, c]) => `<div><b>${c}</b><span>${t}</span><i style="width:${c / known.length * 100}%"></i></div>`).join('')}</div>
    <h3>นัดทวนที่รออยู่</h3><ul class="plan">${plan.map(([t, c], i) => `<li class="${i ? '' : 'on'}"><span>${t}</span><i><b style="width:${c / top * 100}%"></b></i><em>${c}</em></li>`).join('')}</ul>` : ''}
    ${known.length && Remind.state === 'off' ? `<button type="button" class="pan rvw" id="rv-rm">${pic('bell')}<span><b>ให้เหมียวเตือนไหม</b><small>แจ้งเตือนเมื่อถึงเวลาทองของแต่ละคำ</small></span>${ic('next')}</button>` : ''}
    <button type="button" class="btn ghost wide" id="why">เวลาทองทำงานอย่างไร</button></div>`;
  if ($('#rv')) $('#rv').onclick = () => startReview();
  if ($('#rw')) $('#rw').onclick = () => startReview(weak);
  if ($('#rm')) $('#rm').onclick = () => show('map');
  if ($('#rv-rm')) $('#rv-rm').onclick = () => { Sfx.tap(); sureSheet({ img: pic('bell'), head: 'แจ้งเตือน', name: 'เตือนตามเวลาทอง', line: 'เตือนตอนที่กำลังจะลืม ปิดได้ที่หน้าผลเรียน', facts: ['10 นาทีหลังเรียน', 'วันที่คำถึงนัด'], ok: 'เปิดแจ้งเตือน', go: remindOn }); };
  $('#why').onclick = goldSheet;
}
// ภาพประกอบหลักการ ไม่ใช่ข้อมูลของผู้เรียน
function goldSheet() {
  const X = [34, 84, 144, 226, 330], end = [70, 66, 62, 58], names = ['10 นาที', '1 วัน', '~สัปดาห์', '~เดือน'];
  const arc = (a, b, y) => `C${a + (b - a) * .25} ${y - 6} ${a + (b - a) * .55} ${y} ${b} ${y}`;
  openSheet(`<h2>เวลาทองของการทวน</h2><p>ความจำใหม่จางเร็ว การทวนช่วงที่เกือบลืมแต่ยังพอนึกออก ทำให้รอบต่อไปลืมช้าลง</p>
    <svg class="curve" viewBox="0 0 340 178" role="img" aria-label="ภาพหลักการ ถ้าไม่ทวนความจำจะลดลงเรื่อย ๆ ถ้าทวนที่ 10 นาที 1 วัน ราวหนึ่งสัปดาห์ และราวหนึ่งเดือน ความจำจะกลับขึ้นมาและลดช้าลง">
      <path class="ax" d="M34 14V146H334"/><path class="no" d="M34 22C60 92 120 122 332 134"/>
      ${end.map((y, i) => `<path class="yes" d="M${X[i]} 22${arc(X[i], X[i + 1], y)}"/><path class="up" d="M${X[i + 1]} ${y}V${i < 3 ? 24 : y}"/>`).join('')}
      ${end.map((y, i) => `<circle cx="${X[i + 1]}" cy="${y}" r="6"/><text x="${Math.min(X[i + 1], 314)}" y="166" text-anchor="middle">${names[i]}</text>`).join('')}
      <text x="196" y="116" class="nt">ถ้าไม่ทวน</text><text x="14" y="86" text-anchor="middle" transform="rotate(-90 14 86)">ความจำ</text></svg>
    <ul class="how"><li><b>นึกเองก่อนดูเฉลย</b>บัตรจะไม่โชว์ภาพหรือคำแปลทันที เพราะการพยายามนึกช่วยให้จำได้ดีกว่าการอ่านซ้ำ</li>
      <li><b>รอบแรก 10 นาที รอบสองวันถัดไป</b>หลังจากนั้นแอปนัดเองตามคำตอบ ถ้าจำได้ตลอดจะห่างเป็นราวหนึ่งสัปดาห์ หนึ่งเดือน และหลายเดือน</li>
      <li><b>แต่ละคำมีจังหวะของตัวเอง</b>คำที่ลืมจะกลับมาใน 10 นาที คำที่ง่ายจะห่างออกไปเร็ว</li>
      <li><b>มาช้ากว่านัดก็ไม่เสีย</b>ถ้ายังจำได้ แอปจะนับว่าคำนั้นแม่นขึ้นและนัดไกลกว่าเดิม</li></ul>
    <p class="hint">ตัวเลขเหล่านี้เป็นแนวทาง ไม่ใช่เวลาตายตัว แอปเล็งให้ทวนตอนโอกาสจำได้เหลือราว 90% ด้วยสูตร FSRS ตั้งเตือนทุกวันได้ที่หน้าผลเรียน</p>
    <button type="button" class="btn wide" id="gold-ok">เข้าใจแล้ว</button>`);
  sheet.onclick = e => { if (e.target.closest('#gold-ok')) shut(); };
}

/* ---------- ไวยากรณ์ ---------- */
function drawGrammar() {
  gramLevel ||= LEVELS[myLevel()].id;
  const L = LEVELS.find(x => x.id === gramLevel), list = Gl.at(gramLevel), done = list.filter(t => Gl.stars(t)), nx = Gl.next(gramLevel);
  view.innerHTML = `${pathBar()}<div class="lvs" role="group" aria-label="ระดับ">${LEVELS.map(x => `<button type="button" data-glv="${x.id}" aria-pressed="${x === L}">${x.code}</button>`).join('')}</div>
    <div class="page">${hero3d('scholar', 'น้องเหมียวใส่ชุดบัณฑิต', 'rd')}
    <section class="pan nov1 up2">${nx ? Gl.img(nx, 'cov', 1) : ''}<div><p class="hint">${nx ? (done.length ? 'เรื่องต่อไป' : `เริ่มไวยากรณ์ ${L.code}`) : `ได้ดาวครบทุกเรื่องใน ${L.code} แล้ว`}</p><h3>${esc(nx ? nx.th : 'ทวนด้วยแบบฝึกรวม')}</h3><button type="button" class="btn mid1" id="gr-go">${nx ? (Gl.stars(nx) ? 'เรียนอีกรอบ' : 'เริ่มเรียน') : 'เริ่มฝึกรวม'}</button></div></section>
    <div class="glhd"><h3>${L.code} ${GUIDE[L.id].hard}</h3><span class="hint">เรียนแล้ว ${done.length} จาก ${list.length} เรื่อง</span></div><div class="track glbar"><i style="width:${done.length / list.length * 100}%"></i></div>
    <div class="gls">${list.map(t => `<button type="button" data-topic="${t.id}" class="${t === nx ? 'next' : ''}" aria-label="${t.n}. ${esc(t.th)} ${Gl.stars(t)} จาก 3 ดาว">${Gl.img(t)}<em style="--c:${GUIDE[t.level].color}">${t.n}</em>${Gl.stars(t) ? `<i class="gok">${ic('check')}</i>` : ''}<span class="nm2"><b>${esc(t.th)}</b>${starRow(Gl.stars(t))}</span></button>`).join('')}</div>
    ${nx ? `<button type="button" class="pan rvw" id="gr-mix" ${done.length > 1 ? '' : 'disabled'}>${pic('puzzle-piece')}<span><b>ฝึกรวม ${L.code}</b><small>${done.length > 1 ? 'สุ่ม 10 ข้อจากเรื่องที่เรียนแล้ว' : 'เรียนให้จบ 2 เรื่องก่อน แล้วจะเปิดให้ฝึก'}</small></span>${ic('next')}</button>` : ''}</div>`;
  const mix = () => { Sfx.tap(); sureSheet({ img: pic('puzzle-piece'), head: 'ไวยากรณ์', name: `ฝึกรวม ${L.code}`, line: 'สุ่มจากเรื่องที่เรียนแล้ว เรื่องที่ยังไม่แม่นจะออกบ่อยกว่า', facts: ['10 ข้อ', 'มีเหตุผลทุกข้อ'], ok: 'ยืนยัน เริ่มฝึก', go: () => mixTopics(L.id) }); };
  $('#gr-go').onclick = () => { if (!nx) return mix(); Sfx.tap(); readTopic(nx); };
  if (nx) $('#gr-mix').onclick = mix;
}
view.addEventListener('click', e => {
  const b = e.target.closest('[data-glv],[data-topic]'); if (!b) return; Sfx.tap();
  if (b.dataset.glv) { gramLevel = b.dataset.glv; show('grammar', true); } else readTopic(Gl.of(b.dataset.topic));
});
function readTopic(t) { run(Object.assign(Gl.read(t), { song: t.level, quiet: true }), 'ไวยากรณ์', [], () => drillTopic(t)); }
function drillTopic(t) {
  run(Object.assign(Gl.drill(Gl.set(t)), { song: t.level, scene: t.level }), 'แบบฝึก', [], r => {
    S.gl[t.id] = Math.max(Gl.stars(t), r.stars); gramLevel = t.level; Store.save();
    const nx = Gl.after(t), low = r.stars < 2, again = ['อ่านบทเรียนอีกครั้ง', () => readTopic(t)], on = nx && [`ต่อไป ${nx.th}`, () => readTopic(nx)];
    result({ head: r.stars === 3 ? 'เยี่ยมไปเลย' : r.stars === 2 ? 'ทำได้ดีมาก' : 'ผ่านแล้ว', stars: r.stars, xp: 10 + r.stars * 5, line: `${t.th} · ${r.line}`,
      main: low ? again : on || [backTo(), leave], second: low && on ? on : [backTo(), leave] });
  });
}
function mixTopics(lv) {
  const qs = Gl.mix(lv);
  run(Object.assign(Gl.drill(qs), { song: lv, scene: lv }), 'ฝึกรวม', [], r => {
    const weak = r.lost.map(Gl.of);
    result({ head: r.miss ? 'ฝึกครบแล้ว' : 'ถูกหมดทุกข้อ', xp: 10 + r.right * 2, line: `ตอบถูกตั้งแต่ครั้งแรก ${r.right} จาก ${qs.length} ข้อ`,
      extra: weak.length ? `<div class="card2 ptres"><p><b>เรื่องที่ควรอ่านทวน</b></p>${weak.map(t => `<p>${esc(t.th)}</p>`).join('')}</div>` : '',
      main: weak.length ? [`ทวน ${weak[0].th}`, () => readTopic(weak[0])] : ['ฝึกอีกชุด', () => mixTopics(lv)], second: [backTo(), leave] });
  });
}

/* ---------- คำในชีวิตประจำวัน ---------- */
const Ev = {
  sets: lv => EVERYDAY.find(L => L.id === lv).sets,
  got: l => P.stars(l.id),
  done: l => !!S.les[l.id]?.cards,   // จบบัตรคำแล้ว เกมเป็นของเสริม
  after: l => EV_SETS[EV_SETS.indexOf(l) + 1],
  level: () => EVERYDAY[Math.min(myLevel(), EVERYDAY.length - 1)].id,
  // ชุดที่ควรเรียนต่อ: ชุดที่ทำค้างไว้ก่อน แล้วค่อยเริ่มชุดใหม่ในระดับของผู้เรียน ครบแล้วขยับไปชุดที่ยังเหลือ
  next(lv) { const l = this.sets(lv || this.level()), f = x => x.find(s => this.got(s) && !this.done(s)) || x.find(s => !this.done(s)); return f(l) || (lv ? null : f(EV_SETS)); },
  // ภาพประจำชุด: สามคำแรกที่ภาพเด่นวางซ้อนกันบนสีของระดับ
  img: (l, cls = '') => `<span class="glpic evp ${cls}" style="--c:${GUIDE[l.level].color}">${[1, 2, 0].map(i => pic(l.words[i].art)).join('')}</span>`,
};
const PART = 20, dayPart = {};
function drawDaily() {
  dayLevel ||= Ev.level();
  const L = EVERYDAY.find(x => x.id === dayLevel), all = L.sets.flatMap(l => l.words), known = all.filter(w => S.w[w.id]).length, nx = Ev.next(dayLevel), up = EVERYDAY[EVERYDAY.indexOf(L) + 1], parts = Math.max(1, Math.ceil((L.sets.length - 4) / PART)), end = i => i === parts - 1 ? L.sets.length : (i + 1) * PART; // เศษไม่เกิน 4 ชุดรวมไว้ช่วงสุดท้าย
  view.innerHTML = `${pathBar()}<div class="lvs" role="group" aria-label="ระดับ">${EVERYDAY.map(x => `<button type="button" data-dlv="${x.id}" aria-pressed="${x === L}">${x.id.toUpperCase()}</button>`).join('')}</div>
    <div class="page">${hero3d('wave', 'น้องเหมียวนั่งที่ชายหาด', 'rd')}
    <section class="pan nov1 up2">${nx ? Ev.img(nx, 'cov evc') : ''}<div><p class="hint">${nx ? (known ? 'ชุดต่อไป' : 'เริ่มจากชุดนี้') : `เรียนครบทุกชุดใน ${dayLevel.toUpperCase()} แล้ว`}</p><h3>${esc(nx ? nx.th : up ? `ไปต่อที่ ${up.id.toUpperCase()}` : 'ทวนคำที่เรียนแล้ว')}</h3><button type="button" class="btn mid1" id="ev-go">${nx ? (Ev.got(nx) ? 'เรียนต่อ' : 'เริ่ม 8 คำ') : up ? 'ดูชุดคำ' : 'ไปหน้าทบทวน'}</button></div></section>
    <div class="glhd"><h3>ชีวิตประจำวัน ${dayLevel.toUpperCase()}</h3><span class="hint">รู้จักแล้ว ${known} จาก ${all.length} คำ</span></div><div class="track glbar"><i style="width:${known / all.length * 100}%"></i></div>
    ${parts > 1 ? `<div class="prts" role="group" aria-label="ช่วงของชุดคำ">${Array.from({ length: parts }, (_, i) => `<button type="button" data-prt="${i}">${i * PART + 1}–${end(i)}</button>`).join('')}</div>` : ''}<div class="gls" id="ev-sets"></div></div>`;
  const cell = l => { const n = Math.floor(Ev.got(l) / 5); return `<button type="button" data-ev="${l.id}" class="${l === nx ? 'next' : ''}" aria-label="ชุดที่ ${l.n} ${esc(l.th)} ${Ev.got(l)} จาก 15 ดาว">${Ev.img(l)}<em style="--c:${GUIDE[l.level].color}">${l.n}</em>${Ev.done(l) ? `<i class="gok">${ic('check')}</i>` : ''}<span class="nm2"><b>${esc(l.th)}</b>${starRow(n)}</span></button>`; };
  // ระดับที่มีหลายชุดแบ่งดูทีละช่วง เปิดมาตรงช่วงที่กำลังเรียน
  const fill = i => { dayPart[dayLevel] = i; $$('[data-prt]', view).forEach(b => b.setAttribute('aria-pressed', +b.dataset.prt === i)); $('#ev-sets').innerHTML = L.sets.slice(i * PART, end(i)).map(cell).join(''); };
  fill(Math.min(parts - 1, dayPart[dayLevel] ?? (nx ? Math.floor((nx.n - 1) / PART) : 0)));
  $('.prts', view)?.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { Sfx.tap(); fill(+b.dataset.prt); } });
  $('#ev-go').onclick = () => { Sfx.tap(); if (nx) lessonSheet(nx); else if (up) { dayLevel = up.id; show('daily'); } else show('review'); };
}
view.addEventListener('click', e => {
  const b = e.target.closest('[data-dlv],[data-ev]'); if (!b) return; Sfx.tap();
  if (b.dataset.dlv) { dayLevel = b.dataset.dlv; show('daily', true); } else lessonSheet(EV_SETS.find(l => l.id === b.dataset.ev));
});

/* ---------- นิยาย ---------- */
const myLevel = () => S.place.ts ? Math.max(0, Math.min(S.place.start, LEVELS.length - 1)) : LEVELS.findLastIndex((L, i) => P.levelOpen(i));
const code = b => b.id.toUpperCase();
function drawNovel() {
  const fit = STORIES[myLevel()], mark = S.nvAt && CHAPTERS.find(c => c.key === S.nvAt.k), book = mark?.book || fit, c = Novel.at(book), all = Novel.done(book) === book.chapters.length;
  view.innerHTML = `${pathBar()}<div class="page">${hero3d('read', 'น้องเหมียวอ่านหนังสือในห้องสมุด', 'rd')}
    <section class="pan nov1 up2">${Novel.cover(book)}<div><p class="hint">${mark ? (all ? 'อ่านจบแล้ว' : 'อ่านต่อจากครั้งก่อน') : 'เหมาะกับระดับของคุณ'}</p><h3>${esc(book.th)}</h3><p class="hint">${all ? `ครบ ${book.chapters.length} ตอน` : `ตอนที่ ${c.n} ${esc(c.th)}`}</p><button type="button" class="btn mid1" id="nv-go">${all ? 'เลือกตอนอ่านซ้ำ' : mark ? 'อ่านต่อ' : 'เริ่มอ่าน'}</button></div></section>
    <h3>ชั้นหนังสือ</h3><p class="hint">อ่านไปฟังไป แตะคำไหนก็ดูความหมายได้ เรื่องละ 5 ตอน ตอนละ 1–3 นาที</p>
    <div class="shelf">${STORIES.map(b => { const n = Novel.done(b); return `<button type="button" class="bkc" id="bk-${b.id}" style="--c:${GUIDE[b.id].color}" aria-label="${code(b)} ${esc(b.th)} อ่านแล้ว ${n} จาก 5 ตอน"><span class="cv">${Novel.cover(b)}<i>${code(b)}</i></span><span class="nm"><b>${esc(b.th)}</b><small>${b === fit ? 'เหมาะกับคุณ' : b.kind}</small><u>${b.chapters.map(c => `<s class="${S.nv[c.key] ? 'on' : ''}"></s>`).join('')}</u></span></button>`; }).join('')}</div></div>`;
  $('#nv-go').onclick = () => { Sfx.tap(); all ? bookSheet(book) : startNovel(c); };
}
view.addEventListener('click', e => { const b = e.target.closest('[id^=bk-]'); if (b) { Sfx.tap(); bookSheet(STORIES.find(x => x.id === b.id.slice(3))); } });
function bookSheet(b) {
  const now = Novel.at(b), done = Novel.done(b) === b.chapters.length;
  Voice.load(now.id);
  openSheet(`<header>${Novel.cover(b)}<div><h2>${esc(b.th)}</h2><p class="lvl"><span class="eng">${esc(Novel.curly(b.en))}</span>${hardBars(STORIES.indexOf(b), 1)}<span>${code(b)} ${GUIDE[b.id].hard}</span></p></div></header><p class="tip">${esc(b.about)}</p>
    <ul class="acts chs">${b.chapters.map(c => { const ok = Novel.open(c); return `<li><button type="button" id="nvc-${c.n}" class="${c === now && !done ? 'next' : ''}" ${ok ? '' : 'disabled'}>${ok ? `<b class="no">${c.n}</b>` : pic('locked')}<span><b>${ok ? esc(c.th) : `ตอนที่ ${c.n}`}</b><small>${ok ? `<span class="eng">${esc(Novel.curly(c.en))}</span>` : 'อ่านตอนก่อนหน้าให้จบก่อน'}</small></span>${ok ? starRow(Novel.stars(c)) : ''}</button></li>`; }).join('')}</ul>
    <button type="button" class="btn wide" id="nvc-${now.n}-go">${done ? 'อ่านใหม่ตั้งแต่ตอนแรก' : S.nvAt?.k === now.key ? `อ่านต่อตอนที่ ${now.n}` : `อ่านตอนที่ ${now.n}`}</button>`);
  sheet.onclick = e => {
    const x = e.target.closest('[id^=nvc-]'); if (x) { sheet.close(); startNovel(b.chapters[parseInt(x.id.slice(4)) - 1]); }
  };
}
function startNovel(c) {
  run(Object.assign(Novel.read(c), { song: c.id.slice(3, 5) }), code(c.book), [], r => {
    const nx = Novel.next(c), left = c.words.filter(w => !S.w[w.id]).length, on = nx ? [`อ่านตอนที่ ${nx.n} ${nx.th}`, () => startNovel(nx)] : [backTo(), leave];
    S.nv[c.key] = Math.max(S.nv[c.key] || 0, r.stars); S.nvAt = { k: (nx || c).key, i: 0, ts: Date.now() }; Store.save();
    result({ head: nx ? `จบตอนที่ ${c.n}` : `จบเรื่อง ${c.book.th}`, stars: r.stars, xp: 15 + r.right * 5, line: `ตอบถูก ${r.right} จาก ${c.quiz.length} ข้อ`,
      extra: `<div class="card2 kw"><p><b>คำเด่นในตอนนี้</b></p><ul>${c.words.map(w => `<li>${pic(w.art)}<b class="eng">${esc(w.en)}</b><span>${esc(w.th)}</span>${Pos.tag(w)}</li>`).join('')}</ul></div>`,
      main: left ? [`ฝึก ${c.words.length} คำนี้ด้วยบัตรคำ`, () => novelCards(c, on)] : on, second: left ? on : nx ? [backTo(), leave] : null });
  });
}
function novelCards(c, on) {
  run('cards', 'คำจากนิยาย', c.words, r => result({ head: 'เก็บเข้าบัตรคำแล้ว', stars: r.stars, xp: 10, line: `${r.line} · ทวนรอบหน้า ${nextDue() || 'ตอนนี้'}`, main: on, second: on[1] === leave ? null : [backTo(), leave] }));
}

/* ---------- TOEIC ---------- */
function drawToeic() {
  const t = S.tc.tests.at(-1), r = t && Tc.range(t), lv = t && Tc.level(t), all = S.tc.tests, ex = Exam.get();
  view.innerHTML = `${pathBar()}<div class="tband"><div class="page"><h2>${t ? `คะแนนประเมิน ${r[0]}–${r[1]}` : 'เตรียมสอบ TOEIC'}</h2>
      <p>${t ? `การฟังราว ${t.l} การอ่านราว ${t.r} ${lv ? `เทียบได้กับระดับ ${lv}` : 'ยังไม่ถึงเกณฑ์ A1'}` : 'ลองสอบย่อยเพื่อดูว่าตอนนี้อยู่ช่วงคะแนนไหน'}</p>${Tc.scale(t)}
      <button type="button" class="btn" id="tc-mock">${t ? 'จำลองสอบอีกครั้ง' : 'จำลองสอบย่อย'}</button><p class="small">36 ข้อ ครบ 7 พาร์ต ประมาณ 20 นาที เสียงเล่นรอบเดียวเหมือนสอบจริง</p></div></div>
    <div class="page">${all.length > 1 ? `<h3>คะแนนที่ผ่านมา</h3><ul class="hist">${all.slice(-6).map(x => `<li><span>${new Date(x.ts).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })}</span><i><b style="width:${(x.l + x.r) / 9.9}%"></b></i><span>ราว ${x.l + x.r}</span></li>`).join('')}</ul>` : ''}
    <section class="exhero"><img src="img/cat-read.webp" alt=""><div><h2>${ex ? `ทำค้างไว้: ${Exam.NAME[ex.sec]}` : 'ข้อสอบเต็มชุด 200 ข้อ'}</h2>${ex ? `<p>ตอบแล้ว ${ex.a.filter(a => a[1] !== null).length} จาก ${ex.a.length} ข้อ</p><i class="exbar"><b style="width:${ex.a.filter(a => a[1] !== null).length / ex.a.length * 100}%"></b></i>` : `<ul class="chips">${[['headphone', 'ฟัง 100 ข้อ'], ['open-book', 'อ่าน 100 ข้อ'], ['stopwatch', 'ราว 2 ชั่วโมง']].map(([a, t]) => `<li>${pic(a)}${t}</li>`).join('')}</ul><p>พักแล้วกลับมาทำต่อได้ทุกเมื่อ</p>`}<button type="button" class="btn wide" id="tc-full">${ex ? 'ทำต่อ' : 'เลือกวิธีสอบ'}</button></div></section>
    <h3>ฝึกทีละพาร์ต</h3><p class="hint">เฉลยพร้อมเหตุผลทุกข้อ ฟังซ้ำและฟังช้าได้</p>
    ${[['l', 'การฟัง', '100 ข้อ ประมาณ 45 นาที'], ['r', 'การอ่าน', '100 ข้อ 75 นาที']].map(([s, n, real]) => `<p class="sec"><b>${n}</b> ข้อสอบจริง ${real}</p><ul class="acts parts">${PARTS.filter(p => p.sec === s).map(p => { const [ok = 0, k = 0] = S.tc.parts[p.n] || []; return `<li><button type="button" id="part-${p.n}">${pic(p.art)}<span><b>Part ${p.n} ${p.th}</b><small>${p.how}</small></span><em>${k ? `ถูก ${Math.round(ok / k * 100)}%` : `จริง ${p.real} ข้อ`}</em></button></li>`; }).join('')}</ul>`).join('')}
    <h3>ศัพท์ที่ออกบ่อยในที่ทำงาน</h3><div class="tles">${TC.lessons.map(l => `<button type="button" id="tcl-${l.id}">${pic(l.words[0].art)}<b>${esc(l.th)}</b><small>${P.stars(l.id)}/15 ดาว</small></button>`).join('')}</div>
    <h3>คะแนนเท่าไรคือระดับไหน</h3><table><thead><tr><th>ระดับ</th><th>การฟัง</th><th>การอ่าน</th><th>รวม</th></tr></thead><tbody>${BANDS.map(b => `<tr class="${lv === b[0] ? 'me' : ''}"><td><b>${b[0]}</b></td><td>${b[1]}</td><td>${b[2]}</td><td>${b[1] + b[2]}</td></tr>`).join('')}</tbody></table>
    <p class="hint">คะแนนขั้นต่ำตามตารางของ ETS ต้องถึงทั้งสองส่วน คะแนนรวมคือผลบวกของสองช่อง</p>
    <p class="hint">คะแนนประเมินในแอปคิดจากสัดส่วนข้อที่ตอบถูก ใช้ดูแนวโน้มเท่านั้น โจทย์เขียนขึ้นใหม่ตามรูปแบบข้อสอบ TOEIC เป็นเครื่องหมายการค้าของ ETS แอปนี้ไม่เกี่ยวข้องและไม่ได้รับการรับรองจาก ETS</p></div>`;
  $('#tc-mock').onclick = () => { Sfx.tap(); sureSheet({ img: pic('stopwatch'), head: 'TOEIC', name: 'จำลองสอบย่อย', line: 'ครบ 7 พาร์ต เสียงเล่นรอบเดียวเหมือนสอบจริง และเฉลยตอนจบ', facts: ['36 ข้อ', 'ราว 20 นาที', 'ใช้เสียง'], ok: 'ยืนยัน เริ่มสอบ', go: startMock }); }; $('#tc-full').onclick = examSheet;
}
view.addEventListener('click', e => {
  const b = e.target.closest('[id^=part-],[id^=tcl-]'); if (!b) return; Sfx.tap();
  if (b.id.startsWith('part-')) { const p = PARTS[b.id.slice(5) - 1]; sureSheet({ img: pic(p.art), head: 'ฝึก TOEIC ทีละพาร์ต', name: `Part ${p.n} ${p.th}`, line: p.how, facts: [[3, 4, 6, 7].includes(p.n) ? `${PNUM[p.n]} ชุด` : `${PNUM[p.n]} ข้อ`, 'เฉลยทุกข้อ', ...(p.sec === 'l' ? ['ฟังซ้ำได้'] : [])], ok: `ยืนยัน เริ่ม Part ${p.n}`, go: () => startPart(p.n) }); } else lessonSheet(TC.lessons.find(l => l.id === b.id.slice(4)));
});
const PNUM = { 1: 4, 2: 6, 3: 2, 4: 2, 5: 8, 6: 1, 7: 2 }; // จำนวนข้อหรือชุดต่อการฝึกหนึ่งรอบ
function startPart(p) {
  const n = PNUM[p];
  run(Tc.runner(shuffle(Tc.units(p)).slice(0, n)), `Part ${p}`, [], us => {
    Tc.save(us); const r = us.reduce((k, u) => k + Tc.right(u), 0), q = us.reduce((k, u) => k + u.qs.length, 0);
    result({ head: r === q ? 'ถูกหมดทุกข้อ' : r / q >= .6 ? 'ทำได้ดีมาก' : 'ค่อย ๆ เก็บไป', line: `Part ${p} ตอบถูก ${r} จาก ${q} ข้อ`, stars: r / q >= .85 ? 3 : r / q >= .6 ? 2 : 1, xp: 10 + r * 2, main: ['ฝึกอีกชุด', () => startPart(p)], second: [backTo(), leave] });
  });
}
function examSheet() {
  Sfx.tap(); const d = Exam.get(), done = d && d.a.filter(a => a[1] !== null).length;
  // แตะการ์ดคือเลือกเฉย ๆ คำตอบที่ทำค้างไว้จะถูกล้างเมื่อกดยืนยันเริ่มชุดใหม่เท่านั้น
  openSheet(`<h2 id="tf-h">ข้อสอบ TOEIC เต็มชุด</h2><p class="hint">โจทย์แต่งใหม่ 200 ข้อ ไม่ซ้ำกับข้อฝึก เฉลยหลังส่งคำตอบ</p>
    <div class="choose1" role="radiogroup" aria-labelledby="tf-h">${d ? card1('tf', 'resume', 'hourglass-not-done', 'ทำต่อจากที่ค้างไว้', Exam.NAME[d.sec], [`ตอบแล้ว ${done} จาก ${d.a.length} ข้อ`]) : ''}
    ${[['all', 'trophy', 'เต็มชุด', 'ได้คะแนนประเมินรวม', ['200 ข้อ', 'ราว 2 ชั่วโมง']], ['l', 'headphone', 'เฉพาะการฟัง', 'Part 1–4 ใช้หูฟังจะชัดกว่า', ['100 ข้อ', 'ราว 40 นาที']], ['r', 'open-book', 'เฉพาะการอ่าน', 'Part 5–7 จับเวลา', ['100 ข้อ', '75 นาที']]].map(x => card1('tf', ...x)).join('')}</div>
    <p class="tip" id="tf-tip" aria-live="polite">ออกกลางคันได้ คำตอบเก็บไว้ในเครื่องนี้ 30 วัน</p>
    <button type="button" class="btn wide" id="tf-ok" disabled>เลือกวิธีสอบก่อน</button>`);
  const ok = $('#tf-ok'), tip = $('#tf-tip'), was = tip.textContent, got = () => $('.choose1 input:checked', sheet)?.value;
  $('.choose1', sheet).onchange = () => {
    const v = got(); Sfx.tap(); ok.disabled = false; ok.textContent = v === 'resume' ? 'ยืนยัน ทำต่อ' : `ยืนยัน เริ่ม${{ all: 'เต็มชุด 200', l: 'การฟัง 100', r: 'การอ่าน 100' }[v]} ข้อ`;
    tip.textContent = d && v !== 'resume' ? `เริ่มใหม่แล้ว ${done} ข้อที่ตอบค้างไว้จะหายไป` : was;
  };
  ok.onclick = () => { const v = got(); if (!v) return; sheet.close(); Sfx.tap(); if (v === 'resume') return startExam(d.sec, d); Exam.set(null); startExam(v); };
}
function startExam(sec, d) {
  run(Object.assign(Exam.runner(sec, d), { quiet: true }), 'TOEIC ' + { all: 'เต็มชุด', l: 'การฟัง', r: 'การอ่าน' }[sec], [], us => {
    if (sec === 'all') return mockResult(us, 150);
    const r = us.reduce((n, u) => n + Tc.right(u), 0), n = us.reduce((k, u) => k + u.qs.length, 0), v = Math.round((5 + 490 * r / n) / 5) * 5;
    Tc.save(us); mockEnd(us, { head: `${sec === 'l' ? 'การฟัง' : 'การอ่าน'}ราว ${Math.max(5, v - 50)}–${Math.min(495, v + 50)}`, xp: 75, line: `ตอบถูก ${r} จาก ${n} ข้อ จากคะแนนเต็มส่วนละ 495` });
  });
}
function startMock() {
  run(Object.assign(Tc.runner(Tc.mock(), true), { quiet: true }), 'จำลองสอบ', [], us => mockResult(us, 60));
}
function mockResult(us, xp) {
  const t = Tc.score(us), [a, b] = Tc.range(t), lv = Tc.level(t); Tc.save(us, t);
  mockEnd(us, { head: `ราว ${a}–${b} คะแนน`, xp, line: `${lv ? `เทียบได้กับระดับ ${lv}` : 'ยังไม่ถึงเกณฑ์ A1'} · ฟังถูก ${t.lr}/${t.ln} อ่านถูก ${t.rr}/${t.rn}` });
}
function mockEnd(us, top) {
  const miss = us.filter(u => Tc.right(u) < u.qs.length);
  const weak = PARTS.filter(p => us.some(u => u.p === p.n)).map(p => { const m = us.filter(u => u.p === p.n), n = m.reduce((k, u) => k + u.qs.length, 0), r = m.reduce((k, u) => k + Tc.right(u), 0); return { p, r, n }; });
  const low = [...weak].sort((x, y) => x.r / x.n - y.r / y.n)[0];
  result({ ...top,
    extra: `<div class="card2 pw">${weak.map(({ p, r, n }) => `<div><span>Part ${p.n}</span><i><b style="width:${r / n * 100}%"></b></i><span>${r}/${n}</span></div>`).join('')}<p>${low.r < low.n ? `ควรฝึกเพิ่มที่ Part ${low.p.n} ${low.p.th}` : 'ทำได้ครบทุกพาร์ต'}</p></div>`,
    main: miss.length ? [`ดูเฉลย ${miss.length} หน้าที่มีข้อผิด`, () => reviewMock(miss)] : [backTo(), leave], second: miss.length ? [backTo(), leave] : null });
}
function reviewMock(us) {
  run((stage, _w, api) => {
    stage.className = 'g-toeic';
    stage.innerHTML = us.map((x, n) => `<section class="rev"><div class="thead"><b>Part ${x.p}</b><span>${PARTS[x.p - 1].th}</span>${x.p < 5 ? speakBtn('rv-' + n) : ''}</div>${Tc.html(x, true)}</section>`).join('') + `<button type="button" class="btn wide" id="rv-end">${backTo()}</button>`;
    stage.onclick = e => { const b = e.target.closest('[id^=rv-]'); if (!b) return; if (b.id === 'rv-end') return leave(); Tc.play(us[b.id.slice(3)], api.alive); };
    api.progress(1);
  }, 'เฉลย', [], () => {});
}

/* ---------- คลังคำ ---------- */
const row = w => `<li><button type="button" class="wd" data-say="${w.id}w" aria-label="ฟัง ${esc(w.en)}">${pic(w.art)}</button><div><p><b class="eng">${esc(w.en)}</b> ${esc(w.th)} ${Pos.tag(w)}</p><button type="button" class="ex" data-say="${w.id}s">${esc(w.s)}</button><small>${esc(w.sth)}</small></div></li>`;
view.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (!b) return; const k = b.dataset.say; Voice.say(BY_ID[k.slice(0, -1)], k.slice(-1)); anim(b, { transform: ['scale(1)', 'scale(1.06)', 'scale(1)'] }, 240); });
const PACKS = [...LEVELS, { id: 'ev', code: 'ชีวิตประจำวัน' }, TC];
// ผลค้นหา: ตรงทั้งคำมาก่อน ตามด้วยขึ้นต้นตรงกัน มีคำนี้อยู่ข้างใน แล้วค่อยเป็นคำที่เจอในประโยค
const hits = q => WORDS.map((w, i) => { const en = w.en.toLowerCase(), th = w.th.split(/\s*,\s*/); return [en === q || th.includes(q) ? 0 : en.startsWith(q) || w.th.startsWith(q) ? 1 : en.includes(q) || w.th.includes(q) ? 2 : w.s.toLowerCase().includes(q) ? 3 : 9, i, w]; }).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]);
let evWords = null, watch = null;
function drawWords() {
  wordLevel ||= LEVELS[LEVELS.findLastIndex((L, i) => P.levelOpen(i))].id; evWords ||= Ev.level();
  view.innerHTML = `${packBar()}<div class="page"><p class="hint">แตะภาพเพื่อฟังคำ แตะประโยคเพื่อฟังทั้งประโยค แตะป้ายสีเพื่อดูว่าเป็นคำชนิดไหน</p>
    <input id="find" type="search" placeholder="ค้นหาคำอังกฤษหรือไทย" autocomplete="off" value="${esc(query)}" aria-label="ค้นหาคำ">
    <div class="seg" id="wd-lv" role="group" aria-label="ระดับ">${PACKS.map(L => `<button type="button" data-lv="${L.id}">${L.code}</button>`).join('')}</div>
    <div class="prts" id="wd-ev" role="group" aria-label="ระดับของคำในชีวิตประจำวัน">${EVERYDAY.map(L => `<button type="button" data-ew="${L.id}">${L.id.toUpperCase()}</button>`).join('')}</div><div id="found"></div></div>`;
  const fill = () => {
    const q = query.trim().toLowerCase(), ev = wordLevel === 'ev', list = ev ? Ev.sets(evWords) : PACKS.find(x => x.id === wordLevel).lessons, box = $('#found'); watch?.disconnect();
    $$('[data-lv]', view).forEach(b => b.setAttribute('aria-pressed', !q && b.dataset.lv === wordLevel)); $('#wd-ev').hidden = !!q || !ev;
    $$('[data-ew]', view).forEach(b => b.setAttribute('aria-pressed', b.dataset.ew === evWords));
    if (q) { const hit = hits(q); box.innerHTML = hit.length ? `<ul class="list">${hit.slice(0, 80).map(row).join('')}</ul>${hit.length > 80 ? `<p class="hint">แสดง 80 จาก ${hit.length} คำ พิมพ์เพิ่มเพื่อให้แคบลง</p>` : ''}` : '<p class="hint">ไม่พบคำนี้ในบทเรียน ลองคำที่สั้นลง</p>'; return; }
    // วาดทีละ 10 ชุด เลื่อนใกล้ถึงท้ายแล้วค่อยต่อ หน้าจึงไม่หน่วงแม้มีหลายพันคำ
    let at = 0; box.innerHTML = '<i id="wd-end"></i>'; const end = $('#wd-end');
    const more = () => { end.insertAdjacentHTML('beforebegin', list.slice(at, at + 10).map(l => `<h3>${l.n}. ${esc(l.th)}</h3><ul class="list">${l.words.map(row).join('')}</ul>`).join('')); at += 10; if (at >= list.length) watch?.disconnect(); };
    more(); if (at < list.length) { watch = new IntersectionObserver(x => x.some(y => y.isIntersecting) && more(), { root: view, rootMargin: '1200px' }); watch.observe(end); }
  };
  $('#find').oninput = e => { query = e.target.value; fill(); };
  $('#wd-lv').onclick = e => { const b = e.target.closest('button'); if (b) { Sfx.tap(); wordLevel = b.dataset.lv; query = $('#find').value = ''; fill(); } };
  $('#wd-ev').onclick = e => { const b = e.target.closest('button'); if (b) { Sfx.tap(); evWords = b.dataset.ew; fill(); } };
  fill();
}

/* ---------- ความก้าวหน้า ---------- */
// เหรียญคิดจากผลเรียนที่มีอยู่แล้ว ไม่ต้องเก็บเพิ่ม: [ภาพ ชื่อ เงื่อนไข ได้แล้วหรือยัง]
function medalList() {
  const st = P.best(), known = P.known().length, les = Object.values(S.les), gl = Object.keys(S.gl).length, has = a => les.some(r => r[a]);
  return [['seedling', 'ก้าวแรก', 'จบกิจกรรมแรก', les.length > 0], ['studio-microphone', 'กล้าพูด', 'ฝึกพูดครั้งแรก', has('talk')], ['writing-hand', 'นักเขียน', 'แต่งประโยคครั้งแรก', has('write')], ['fire', '7 วันติด', 'เรียนต่อเนื่อง 7 วัน', st >= 7], ['shooting-star', '30 วันติด', 'เรียนต่อเนื่อง 30 วัน', st >= 30],
    ['gem-stone', '50 คำ', 'เรียนรู้ครบ 50 คำ', known >= 50], ['books', '150 คำ', 'เรียนรู้ครบ 150 คำ', known >= 150], ['rocket', '300 คำ', 'เรียนรู้ครบ 300 คำ', known >= 300], ['rainbow', '500 คำ', 'เรียนรู้ครบ 500 คำ', known >= 500], ['castle', '1,000 คำ', 'เรียนรู้ครบ 1,000 คำ', known >= 1000], ['milky-way', '2,000 คำ', 'เรียนรู้ครบ 2,000 คำ', known >= 2000], ['ringed-planet', '3,000 คำ', 'เรียนรู้ครบ 3,000 คำ', known >= 3000],
    ['puzzle-piece', 'ไวยากรณ์', 'เรียนครบ 5 เรื่อง', gl >= 5], ['open-book', 'นักอ่าน', 'อ่านนิยายจบ 1 เรื่อง', STORIES.some(b => Novel.done(b) === b.chapters.length)], ['headphone', 'สนามสอบ', 'จำลองสอบ TOEIC ครั้งแรก', S.tc.tests.length > 0], ['hundred-points', 'ดาวเต็มบท', 'ได้ 15 ดาวใน 1 บท', Object.keys(S.les).some(id => P.stars(id) === 15)],
    ...LEVELS.map((L, i) => [['sports-medal', '1st-place-medal', 'trophy', 'crown', 'graduation-cap', 'glowing-star'][i], 'ผ่าน ' + L.code, `ผ่านด่านทดสอบ ${L.code}`, (S.boss[L.id] || 0) >= PASS])];
}
// ของสะสมของน้องเหมียว ได้ตามเลเวล เลเวลละ 500 แต้ม
const GIFTS = [['yarn', 'ไหมพรม', 2], ['fish', 'ปลา', 3], ['luggage', 'กระเป๋า', 6], ['top-hat', 'หมวก', 11], ['teddy-bear', 'ตุ๊กตา', 16], ['house-with-garden', 'บ้าน', 21], ['sailboat', 'เรือใบ', 30], ['castle', 'ปราสาท', 40]];
const catLv = () => 1 + Math.floor(P.xp() / 500), badges = () => new Set([...medalList().filter(m => m[3]).map(m => m[1]), ...GIFTS.filter(g => catLv() >= g[2]).map(g => g[1])]);
let hadBadges = null; // จดไว้ก่อนเริ่มกิจกรรม จบแล้วเทียบว่าได้อะไรใหม่
function newBadges() {
  const was = hadBadges || badges(), got = [...medalList().filter(m => m[3]).map(m => [m[0], m[1], 'ได้เหรียญใหม่']), ...GIFTS.filter(g => catLv() >= g[2]).map(g => [g[0], g[1], `น้องเหมียว Lv. ${g[2]}`])].filter(g => !was.has(g[1])); hadBadges = badges();
  return got.length ? `<ul class="gotit">${got.slice(0, 3).map(([a, n, h]) => `<li>${pic(a)}<span><small>${h}</small><b>${n}</b></span></li>`).join('')}</ul>` : '';
}
function drawMe() {
  const t = today(), st = P.streak(), known = P.known().length, dow = (t + 4) % 7; // วันที่ 0 ของยูนิกซ์คือพฤหัสบดี
  const start = t - dow - 28, fmt = d => new Date(d * 864e5).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const medals = medalList();
  const xp = P.xp(), lv = 1 + Math.floor(xp / 500), wk = Array.from({ length: 7 }, (_, i) => t - 6 + i), top = Math.max(S.set.goal, ...wk.map(d => S.days[d] || 0));
  view.innerHTML = `<div class="tday">${hero3d('crown', 'น้องเหมียวสวมมงกุฎบนเกาะ')}<div class="stack up"><section class="pan"><div class="line1"><h2>น้องเหมียว Lv.\u00a0${lv}</h2><b class="hint">${xp % 500}/500 แต้ม</b></div><div class="track"><i style="width:${xp % 500 / 5}%"></i></div>
    <div class="grow4">${GIFTS.map(([a, n, v]) => `<div class="${lv >= v ? 'got' : 'no'}"><span>${pic(a)}</span>${n}<small>${lv >= v ? 'ได้แล้ว' : `Lv. ${v}`}</small></div>`).join('')}</div></section>
    <section class="pan"><h3 class="h0">แต้ม 7 วันล่าสุด</h3><div class="wk">${wk.map(d => `<div><b>${S.days[d] || 0}</b><i style="height:${(S.days[d] || 0) / top * 92}px"></i>${['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'][(d + 4) % 7]}</div>`).join('')}</div></section></div></div><div class="page">
    <div class="figs"><div><b>${st}</b><span>วันต่อเนื่อง</span></div><div><b>${known}</b><span>คำที่เรียนแล้ว</span></div><div><b>${P.xp().toLocaleString('th-TH')}</b><span>แต้มทั้งหมด</span></div></div>
    <div class="banner lvme">${S.place.ts ? `<b class="code">${S.place.start ? LEVELS[S.place.start - 1].code : 'เริ่มต้น'}</b>` : mascot('idle', 'scholar')}<div><h3>${S.place.ts ? (S.place.start >= LEVELS.length ? 'ผ่านทุกระดับในแอป' : `แนะนำให้เรียน ${LEVELS[S.place.start].code}`) : 'ยังไม่ได้วัดระดับ'}</h3>
      <p>${S.place.ts ? `วัดเมื่อ ${new Date(S.place.ts).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' })} ตอบถูก ${S.place.right} จาก ${S.place.asked} ข้อ` : 'วัดคำศัพท์ ไวยากรณ์ การฟัง และการอ่าน ตั้งแต่ A1 ถึง C2'}</p><div class="aud"><button type="button" class="btn" id="me-test">${S.place.ts ? 'วัดอีกครั้ง' : 'วัดระดับ'}</button><button type="button" class="slow" id="me-guide">ความยากแต่ละระดับ</button></div></div></div>
    ${S.place.skills ? `<h3>ระดับแยกทักษะ</h3>${skillBars(S.place.skills)}` : ''}
    ${(S.place.hist || []).length > 1 ? `<h3>ผลวัดระดับที่ผ่านมา</h3><ul class="hist">${S.place.hist.slice(-6).map(h => { const i = Cat.level(h.th); return `<li><span>${new Date(h.ts).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })}</span><i><b style="width:${Cat.pos(h.th)}%"></b></i><span>${i < 0 ? 'ก่อน A1' : LEVELS[i].code}</span></li>`; }).join('')}</ul>` : ''}
    <h3>ความคืบหน้าแต่ละระดับ</h3><div class="lv">${LEVELS.map(L => { const s = L.lessons.reduce((n, l) => n + P.stars(l.id), 0), m = L.lessons.length * 15; return `<div><b>${L.code}</b><span class="track"><i style="width:${s / m * 100}%"></i></span><span>${s}/${m} ดาว</span></div>`; }).join('')}<div><b>ชีวิตประจำวัน</b><span class="track"><i style="width:${EV_SETS.filter(Ev.done).length / EV_SETS.length * 100}%"></i></span><span>${EV_SETS.filter(Ev.done).length}/${EV_SETS.length} ชุด</span></div><div><b>นิยาย</b><span class="track"><i style="width:${Object.keys(S.nv).length / CHAPTERS.length * 100}%"></i></span><span>${Object.keys(S.nv).length}/${CHAPTERS.length} ตอน</span></div></div>
    <h3>ห้าสัปดาห์ล่าสุด</h3><div class="cal">${['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'].map(d => `<span>${d}</span>`).join('')}${Array.from({ length: 35 }, (_, i) => { const d = start + i, x = S.days[d] || 0; return `<i class="${d > t ? 'fut' : x >= S.set.goal ? 'full' : x ? 'some' : ''} ${d === t ? 'tdy' : ''}" title="${fmt(d)} ${x} แต้ม">${new Date(d * 864e5).getUTCDate()}</i>`; }).join('')}</div>
    <div class="glhd"><h3>เหรียญ</h3><span class="hint">ได้แล้ว ${medals.filter(m => m[3]).length} จาก ${medals.length}</span></div><div class="medals">${medals.map(([a, n, h, ok]) => `<div class="${ok ? '' : 'off'}">${pic(a)}<b>${n}</b><small>${ok ? 'ได้แล้ว' : h}</small></div>`).join('')}</div>
    <div id="acct-set"></div>
    <h3>ตั้งค่า</h3><div class="set"><p>เป้าหมายต่อวัน</p><div class="seg" id="goals">${[20, 50, 100].map(g => `<button type="button" data-g="${g}" aria-pressed="${S.set.goal === g}">${g} แต้ม</button>`).join('')}</div>
      <p>เพลงพื้นหลัง</p><div class="seg" id="song">${['ปิด', 'เบา', 'ดัง'].map((t, i) => `<button type="button" data-v="${i}" aria-pressed="${Music.level === i}">${t}</button>`).join('')}</div>
      <label for="sfx">เสียงเอฟเฟกต์ในเกม</label><input type="checkbox" role="switch" id="sfx" ${S.set.sfx ? 'checked' : ''}>
      <label for="catv">เสียงน้องเหมียว</label><input type="checkbox" role="switch" id="catv" ${Meow.on ? 'checked' : ''}>
      <p>ที่เก็บความก้าวหน้า</p><p class="where">${Store.where === 'cloud' ? 'บัญชี Claude ของคุณ เรียนต่อจากเครื่องไหนก็ได้' : Cloud.user ? 'บัญชี Google ของคุณ และเครื่องนี้' : 'เบราว์เซอร์ในเครื่องนี้'}</p>
      <p>เริ่มใหม่ทั้งหมด</p><button type="button" class="btn ghost" id="reset">ล้างความก้าวหน้า</button></div>
    <h3>เตือนให้กลับมาทบทวน</h3><section class="pan rmd" id="rm">${pic('bell')}<div><p id="rm-say"></p><div class="aud" id="rm-do"></div><div class="rmc" id="rm-cal"><p class="hint" id="rm-or">หรือลงนัดเรียนทุกวันในปฏิทิน ตามเวลาที่เลือก</p><div class="seg" id="rm-at">${REMIND.map(([h, t]) => `<button type="button" data-h="${h}" aria-pressed="${remindAt() === h}">${t}<small>${h}</small></button>`).join('')}</div><div class="aud"><a class="slow" id="rm-g" target="_blank" rel="noopener">Google ปฏิทิน</a><button type="button" class="slow" id="rm-f" hidden>ปฏิทิน iPhone</button></div></div></div></section>
    <div id="app-set"></div>
    <div class="host"><claude-people></claude-people><claude-comment></claude-comment><claude-share></claude-share></div>
    <p class="hint">ภาพประกอบ Fluent Emoji โดย Microsoft (MIT)</p></div>`;
  const set = o => { Object.assign(S.set, o, { ts: Date.now() }); Store.save(); };
  appRows(); acctRows();
  $('#me-test').onclick = placeSheet; $('#me-guide').onclick = () => guideSheet();
  $('#goals').onclick = e => { const b = e.target.closest('button'); if (b) { set({ goal: +b.dataset.g }); show('me', true); } };
  $('#song').onclick = e => { const b = e.target.closest('button'); if (b) { Music.set(+b.dataset.v); Music.wake(); $$('#song button').forEach(x => x.setAttribute('aria-pressed', x === b)); } };
  $('#catv').onchange = e => { set({ cat: e.target.checked }); e.target.checked ? Meow.say('hi', $('b-scene', view)) : Meow.hush(); };
  $('#sfx').onchange = e => { set({ sfx: e.target.checked }); Sfx.good(); };
  remindRow(set);
  $('#reset').onclick = () => {
    openSheet(`<header>${mascot('idle', 'rain')}<div><h2>ล้างความก้าวหน้า?</h2></div></header><p class="tip">ดาว แต้ม วันต่อเนื่อง และคำที่จำได้จะหายทั้งหมด และเรียกคืนไม่ได้</p><div class="two"><button type="button" class="btn ghost" id="rs-no">เก็บไว้</button><button type="button" class="btn" id="rs-yes">ล้างทั้งหมด</button></div>`);
    $('#rs-no').onclick = shut;
    $('#rs-yes').onclick = () => { S = { ...blank(Math.max(Date.now(), S.epoch + 1)), set: S.set }; Draft.set(null); Exam.set(null); lastSpot = lev = null; Store.save(); sheet.close(); show('today'); toast('เริ่มใหม่แล้ว'); };
  };
}

/* ---------- เตือนให้กลับมาเรียน ----------
   เว็บที่ล็อกอินแล้วส่งแจ้งเตือนได้เอง (js/remind.js) ที่อื่นฝากไว้กับปฏิทินของผู้เรียน */
const REMIND = [['08:00', 'เช้า'], ['12:30', 'เที่ยง'], ['20:00', 'ค่ำ']], remindAt = () => S.set.at || '20:00';
const remindDay = () => { const [h, m] = remindAt().split(':').map(Number), d = new Date(); d.setHours(h, m, 0, 0); if (d < new Date()) d.setDate(d.getDate() + 1); const two = n => String(n).padStart(2, '0'), f = x => `${x.getFullYear()}${two(x.getMonth() + 1)}${two(x.getDate())}T${two(x.getHours())}${two(x.getMinutes())}00`; return [f(d), f(new Date(+d + 6e5))]; };
const remindText = () => ['เรียนอังกฤษกับน้องเหมียว', `วันละ ${S.set.goal} แต้มก็พอ${window.claude || !/^https?:/.test(location.protocol) ? '' : ' ' + location.origin + location.pathname}`];
function remindDraw() {
  const box = $('#rm'); if (!box) return; const st = Remind.state, act = $('#rm-do');
  $('#rm-say').innerHTML = {
    on: '<b>เปิดอยู่</b> เหมียวจะเตือนตามเวลาที่แต่ละคำต้องทบทวน คือ 10 นาทีหลังเรียน แล้ววันที่คำถึงนัด',
    off: 'เหมียวจะเตือนตามเวลาที่แต่ละคำต้องทบทวน คือ 10 นาทีหลังเรียน แล้ววันที่คำถึงนัด แม้ปิดแอปอยู่',
    login: 'เข้าสู่ระบบก่อน แล้วเหมียวจะเตือนได้แม้ปิดแอปอยู่',
    home: 'บน iPhone ต้องเพิ่มแอปไว้หน้าจอโฮมก่อน กดปุ่มแชร์ใน Safari เลือก “เพิ่มไปยังหน้าจอโฮม” เปิดจากไอคอนนั้น แล้วกลับมาที่หน้านี้',
    denied: Pwa.ios() ? 'เครื่องนี้ปิดแจ้งเตือนของแอปไว้ เปิดได้ที่ การตั้งค่า → การแจ้งเตือน → น้องเหมียว' : 'เบราว์เซอร์ปิดแจ้งเตือนของเว็บนี้ไว้ แตะไอคอนหน้าที่อยู่เว็บ แล้วอนุญาตการแจ้งเตือน',
    none: 'ใส่นัดเรียนทุกวันลงในปฏิทิน แล้วมือถือจะเตือนเองตามเวลา',
  }[st];
  act.innerHTML = { on: '<button type="button" class="btn ghost" id="rm-try">ลองส่งดู</button><button type="button" class="slow" id="rm-off">ปิดแจ้งเตือน</button>', off: '<button type="button" class="btn" id="rm-on">เปิดแจ้งเตือน</button>', login: '<button type="button" class="btn" id="rm-in">เข้าสู่ระบบด้วย Google</button>' }[st] || '';
  act.hidden = !act.innerHTML; $('#rm-cal').hidden = st === 'on'; $('#rm-or').hidden = st === 'none';
  if ($('#rm-in')) $('#rm-in').onclick = () => Cloud.login();
  for (const b of [$('#rm-on'), $('#rm-try')]) if (b) b.onclick = () => { b.disabled = true; b.textContent = 'รอสักครู่'; remindOn(); };
  if ($('#rm-off')) $('#rm-off').onclick = async e => { e.currentTarget.disabled = true; await Remind.off(true); remindDraw(); toast('ปิดแจ้งเตือนแล้ว'); };
}
// ปุ่มเปิดอยู่ทั้งหน้าผลเรียนและหน้าทบทวน
async function remindOn() {
  const r = await Remind.on();
  toast({ ok: 'ส่งแจ้งเตือนตัวอย่างแล้ว ลองดูที่เครื่อง', denied: 'เครื่องนี้ไม่อนุญาตแจ้งเตือน ดูวิธีเปิดได้ที่หน้าผลเรียน', skip: 'ยังไม่ได้เปิดแจ้งเตือน', error: 'ส่งแจ้งเตือนไม่ได้ ลองใหม่เมื่อมีเน็ต' }[r]);
  remindDraw(); if (tab === 'review' && !playing && !sheet.open) show('review', true);
}
async function remindRow(set) {
  remindDraw();
  const g = $('#rm-g'), file = $('#rm-f'), link = () => { const [a, b] = remindDay(), [t, d] = remindText(); g.href = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: t, details: d, dates: `${a}/${b}`, recur: 'RRULE:FREQ=DAILY' }); }; link();
  $('#rm-at').onclick = e => { const b = e.target.closest('button'); if (!b) return; Sfx.tap(); set({ at: b.dataset.h }); $$('#rm-at button').forEach(x => x.setAttribute('aria-pressed', x === b)); link(); remindDraw(); };
  let save = null; if (window.claude) { try { save = await claude.use?.('downloads'); } catch {} } else save = { save: ({ filename, data }) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'text/calendar' })); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); } };
  if (!save || !file.isConnected) return; file.hidden = false;
  file.onclick = async () => {
    const [a, b] = remindDay(), [t, d] = remindText(), ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//nong-nguang//TH', 'BEGIN:VEVENT', `UID:nong-nguang-daily`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART:${a}`, `DTEND:${b}`, 'RRULE:FREQ=DAILY', `SUMMARY:${t}`, `DESCRIPTION:${d}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${t}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
    try { await save.save({ filename: 'nong-miao.ics', data: ics }); toast('เปิดไฟล์แล้วกดเพิ่มลงในปฏิทิน'); } catch { toast('บันทึกไฟล์ไม่ได้ ลองใช้ Google ปฏิทินแทน'); }
  };
}

/* ---------- บัญชีบนเว็บ ---------- */
function acctRows() {
  const box = $('#acct-set'), u = Cloud.user; if (!box || !(u || Cloud.ready)) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  box.innerHTML = `<h3>เรียนต่อได้ทุกเครื่อง</h3><section class="pan rmd">${pic('rocket')}<div>${u
    ? `<p><b class="acmail">${esc(u.email)}</b><br>${{ busy: 'กำลังบันทึกขึ้นบัญชี…', error: 'ยังบันทึกขึ้นบัญชีไม่ได้ จะลองใหม่ให้เอง' }[Cloud.state] || 'บันทึกขึ้นบัญชีแล้ว'}</p><div class="aud"><button type="button" class="slow" id="ac-out">ออกจากระบบ</button></div>`
    : `<p>เข้าสู่ระบบแล้วดาว แต้ม และคำที่จำได้จะตามไปทั้งคอมและมือถือ เราเก็บอีเมลและความก้าวหน้าของคุณไว้ออนไลน์ <a href="privacy.html" target="_blank" rel="noopener">นโยบายความเป็นส่วนตัว</a></p><div class="aud"><button type="button" class="btn" id="ac-in">เข้าสู่ระบบด้วย Google</button></div>`}</div></section>`;
  if ($('#ac-in')) $('#ac-in').onclick = () => Cloud.login();
  if ($('#ac-out')) $('#ac-out').onclick = async e => { e.currentTarget.disabled = true; await Cloud.logout(); show('me', true); toast('ออกจากระบบแล้ว ความก้าวหน้ายังอยู่ในเครื่องนี้'); };
}

/* ---------- แอปติดตั้งได้ ---------- */
Pwa.busy = () => !!playing || Cloud.signing;
Pwa.changed = () => { const b = $('#fresh'); b.hidden = false; b.innerHTML = `${pic('sparkles')}<span>มีเวอร์ชันใหม่พร้อมใช้</span><em>อัปเดตเลย</em>`; if (tab === 'me' && !playing) appRows(); };
$('#fresh').onclick = () => { $('#fresh em').textContent = 'กำลังอัปเดต'; Pwa.apply(); };
async function appRows() {
  const box = $('#app-set'); if (!box || !Pwa.on) return;
  const i = await Pwa.info(); if (!box.isConnected) return;
  const mb = i && Math.max(1, Math.round(i.bytes / 1e6));
  box.innerHTML = `<h3>แอปในเครื่อง</h3><div class="set">
    <p>ติดตั้งแอป</p>${Pwa.installed() ? '<p class="where">ติดตั้งแล้ว</p>' : Pwa.ask ? '<button type="button" class="btn ghost" id="ap-in">ติดตั้งลงเครื่อง</button>' : `<p class="where">${Pwa.ios() ? 'เปิดใน Safari กดปุ่มแชร์ (ถ้าไม่เห็น กด ••• ก่อน) แล้วเลือก “เพิ่มไปยังหน้าจอโฮม”' : 'เปิดเมนูของเบราว์เซอร์ แล้วเลือก “ติดตั้งแอป” หรือ “เพิ่มลงในหน้าจอหลัก”'}</p>`}
    <p>เล่นออฟไลน์</p>${!i ? '<p class="where">พร้อมใช้หลังเปิดแอปครั้งถัดไป</p>' : i.left.length ? `<button type="button" class="btn ghost" id="ap-all">โหลดเสียงและภาพทั้งหมด (${mb} MB)</button>` : '<p class="where">โหลดครบแล้ว เล่นได้ทุกบทโดยไม่ใช้เน็ต</p>'}
    <p>เวอร์ชัน ${i ? i.version : ''}</p><button type="button" class="btn ghost" id="ap-up">${Pwa.next ? 'อัปเดตเลย' : 'เช็กอัปเดต'}</button></div>`;
  if ($('#ap-in')) $('#ap-in').onclick = async () => { const a = Pwa.ask; Pwa.ask = null; a.prompt(); await a.userChoice; appRows(); };
  if ($('#ap-all')) $('#ap-all').onclick = async e => { const b = e.currentTarget; b.disabled = true; const ok = await Pwa.fill(p => b.textContent = `กำลังโหลด ${Math.floor(p * 100)}%`); toast(ok ? 'โหลดครบแล้ว เล่นออฟไลน์ได้ทุกบท' : 'โหลดไม่ครบ ลองกดใหม่เมื่อมีเน็ต'); appRows(); };
  $('#ap-up').onclick = async e => {
    if (Pwa.next) return Pwa.apply();
    const b = e.currentTarget; b.disabled = true; b.textContent = 'กำลังเช็ก'; const ok = await Pwa.check(); await wait(800);
    if (!ok) toast('เช็กไม่ได้ ลองใหม่เมื่อมีเน็ต'); else if (!Pwa.next) toast(Pwa.reg?.installing ? 'พบเวอร์ชันใหม่ กำลังโหลด' : 'ใช้เวอร์ชันล่าสุดอยู่แล้ว'); appRows();
  };
}

let tt; function toast(s) { const t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200); }

/* ---------- เริ่ม ---------- */
const start = d => { if (d?.seg) seg = d.seg; if (d?.pack) pack = d.pack; show(SUB[d?.tab] || TABS.some(t => t[0] === d?.tab) ? d.tab : 'today'); };
window.claude?.hot?.snapshot?.(() => ({ tab, seg, pack }));
// แตะแจ้งเตือน: เปิดแอปมาที่หน้าทบทวนเลย ถ้ากำลังเล่นอยู่ไม่ตัดกลางเกม
const goReview = () => { if (!playing) { if (sheet.open) sheet.close(); show('review'); } };
const noted = location.hash === '#review'; if (noted) history.replaceState(history.state, '', location.pathname + location.search);
navigator.serviceWorker?.addEventListener('message', e => { if (e.data?.go === 'review') goReview(); });
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(noted ? { tab: 'review' } : window.claude?.hot?.data);
document.fonts?.ready.then(() => { if (page() === 'map' && $('#hero')) placeHero(lastSpot); });
let late = false;
const redo = () => { if (!late || playing || sheet.open) return; late = false; show(tab, page() !== 'map'); };
sheet.addEventListener('close', redo); view.addEventListener('focusout', e => { if (e.target.id === 'find') setTimeout(redo, 250); });
const synced = changed => {
  // ข้อมูลจากบัญชีมาถึงหลังเปิดหน้าทักทาย: ถ้าเคยเรียนแล้วให้ปิดไป
  if (sheet.open && $('#hi-ok') && !P.isNew()) sheet.close();
  if (changed) lev = null;
  if (changed && !playing && (sheet.open || document.activeElement?.id === 'find')) late = true; // กำลังอ่านแผ่นหรือพิมพ์ค้นหาอยู่ ค่อยวาดเมื่อเสร็จ
  else if (!playing && !sheet.open && (changed || tab === 'me')) show(tab, page() !== 'map');
  welcome();
};
Store.connect(synced); Store.moved = synced;
// บัญชีบนเว็บ: มีข้อมูลใหม่จากเครื่องอื่นให้วาดหน้าใหม่แบบเดียวกับใน Claude
Cloud.changed = changed => { if (changed) synced(true); else if (tab === 'me' && !playing) { acctRows(); remindDraw(); } };
Cloud.failed = () => toast('เข้าสู่ระบบไม่สำเร็จ ลองใหม่อีกครั้ง');
Cloud.expired = () => toast('บัญชีหลุดจากระบบแล้ว เข้าใหม่ได้ที่หน้าผลเรียน ความก้าวหน้ายังอยู่ในเครื่อง');
// บนเว็บรอให้รู้สถานะบัญชีและดึงข้อมูลเสร็จก่อนค่อยทักทาย
if (Cloud.on) Cloud.start().then(() => { Pwa.settle(); Remind.renew(); if (tab === 'review' && !playing && !sheet.open) show('review', true); setTimeout(() => { if (Cloud.fresh && Cloud.state === 'error') toast('เข้าสู่ระบบแล้ว แต่ยังบันทึกขึ้นบัญชีไม่ได้ จะลองใหม่ให้เอง'); greetAccount() || welcome(); }, 300); });
else setTimeout(welcome, window.claude?.use ? 4000 : 300);
Pwa.start();
Chat.app = { todayFit, FIT, myLevel };
}
