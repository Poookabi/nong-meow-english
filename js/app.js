// หน้าจอหลัก: แผนที่ ทบทวน คลังคำ ความก้าวหน้า และตัวควบคุมกิจกรรม
{
const view = $('#view'), sheet = $('#sheet'), play = $('#play');
const TABS = [['map', 'แผนที่', 'world-map'], ['review', 'ทบทวน', 'brain'], ['novel', 'นิยาย', 'open-book'], ['toeic', 'TOEIC', 'briefcase'], ['words', 'คลังคำ', 'books'], ['me', 'ผลเรียน', 'trophy']];
let tab = 'map', playing = null, lastSpot = null, wordLevel = null, query = '';

/* ---------- แถบบน/ล่าง ---------- */
function bars() {
  const due = P.due().length, xp = P.todayXp(), goal = S.set.goal, p = Math.min(1, xp / goal), st = P.streak();
  $('#tabs').innerHTML = TABS.map(([id, n, a]) => `<button type="button" id="tab-${id}" ${tab === id ? 'aria-current="page"' : ''}>${pic(a)}<span>${n}</span>${id === 'review' && due ? `<em aria-label="${due} คำรอทบทวน">${due}</em>` : ''}</button>`).join('');
  $('#gold').hidden = tab !== 'map' || !due; $('#gold').innerHTML = due ? `${pic('hourglass-not-done')}<span>ถึงเวลาทองของ <b>${due}</b> คำ</span><em>ทวนเลย</em>` : '';
  $('#lands').innerHTML = tab !== 'map' ? '' : LEVELS.map((L, i) => `<button type="button" id="go-${L.id}" class="${P.levelOpen(i) ? '' : 'shut'}">${L.code}</button>`).join('');
  $('#goal').innerHTML = `${pic('fire', st ? '' : 'dim')}<b>${st}</b><svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="14"/><circle class="v" cx="18" cy="18" r="14" pathLength="100" stroke-dasharray="${p * 100} 100"/></svg><span>${xp}/${goal}</span>`;
  $('#goal').setAttribute('aria-label', `เรียนต่อเนื่อง ${st} วัน วันนี้ได้ ${xp} จากเป้า ${goal} แต้ม`);
}
$('#tabs').onclick = e => { const b = e.target.closest('button'); if (b) { Sfx.tap(); show(b.id.slice(4)); } };
$('#goal').onclick = () => show('me');
$('#gold').onclick = () => { Sfx.tap(); startReview(); };
// คำที่ครบสิบนาทีระหว่างเปิดหน้าค้างไว้ต้องขึ้นมาเอง
let dueWas = 0;
const tick = () => { if (playing || document.hidden) return; const n = P.due().length; if (n !== dueWas) { dueWas = n; tab === 'review' ? show('review', true) : bars(); } };
setInterval(tick, 15000); document.addEventListener('visibilitychange', tick);
$('#lands').onclick = e => { const b = e.target.closest('button'); if (b) $(`#land-${b.id.slice(3)} .sign`)?.scrollIntoView({ block: 'end', behavior: calm.matches ? 'auto' : 'smooth' }); };

// ปุ่มเปิดปิดเพลง อยู่บนแผนที่และหัวหน้าจอเกม
const SONG = { review: 'a1', novel: 'c1', toeic: 'b1', words: 'a2', me: 'a2' };
function noteBtns() { $$('.bgm').forEach(b => { b.innerHTML = pic('musical-notes'); b.setAttribute('aria-pressed', Music.level > 0); }); $('#bgm').hidden = tab !== 'map'; }
document.addEventListener('click', e => {
  if (!e.target.closest('.bgm')) return;
  const on = !Music.level; Music.set(on ? S.set.bgmWas || 1 : 0); Music.wake(); noteBtns();
});
// บนแผนที่ เพลงเปลี่ยนตามดินแดนที่อยู่กลางจอ
const mapSong = d => { const m = view.scrollTop + view.clientHeight / 2, w = $$('.world', view).find(x => x.offsetTop + x.offsetHeight > m); if (w) Music.scene(w.id.slice(5), d); };
view.addEventListener('scroll', () => { if (tab === 'map' && !playing) mapSong(700); }, { passive: true });

function show(id, keep) {
  tab = id; const y = view.scrollTop;
  view.className = 'v-' + id; bars();
  ({ map: drawMap, review: drawReview, novel: drawNovel, toeic: drawToeic, words: drawWords, me: drawMe })[id](keep);
  if (id !== 'map') view.scrollTop = keep ? y : 0;
  noteBtns(); if (!playing) id === 'map' ? mapSong() : Music.scene(SONG[id]);
}

/* ---------- แผนที่ ---------- */
const STEP = 146, BASE = 250, TOP = 250;
const spotX = i => Math.sin(i * 1.05 + 0.5);
function drawMap(keep) {
  const y = view.scrollTop, cur = P.current(), curId = typeof cur === 'string' ? cur : cur.id;
  view.innerHTML = [...LEVELS].reverse().map(L => {
    const li = LEVELS.indexOf(L), H = BASE + STEP * 8 + TOP, open = P.levelOpen(li), done = (S.boss[L.id] || 0) >= PASS;
    const spots = L.lessons.map((l, i) => {
      const s = P.stars(l.id), ok = P.open(l);
      return `<div class="spot" style="bottom:${BASE + STEP * i}px;--sx:${spotX(i).toFixed(3)}" data-spot="${l.id}"><button type="button" id="spot-${l.id}" class="disc ${ok ? '' : 'shut'} ${l.id === curId ? 'now' : ''} ${s >= NEED ? 'done' : ''}" aria-label="บทที่ ${l.n} ${l.th} ${ok ? s + ' จาก 15 ดาว' : 'ยังไม่เปิด'}">
        <svg class="ringp" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/><circle class="v" cx="50" cy="50" r="46" pathLength="100" stroke-dasharray="${s / 15 * 100} 100"/></svg>${pic(l.words[0].art)}${ok ? '' : `<i>${pic('locked')}</i>`}</button><span class="lab">${l.n}. ${esc(l.th)}</span></div>`;
    }).join('');
    return `<section class="world ${open ? '' : 'far'}" id="land-${L.id}" style="height:${H}px" aria-label="ระดับ ${L.code}">${land(L.id)}<svg class="path" aria-hidden="true"></svg>${spots}
      <div class="spot boss" style="bottom:${BASE + STEP * 8 + 10}px;--sx:0" data-spot="${L.id}-boss"><button type="button" id="spot-${L.id}-boss" class="disc ${curId === L.id + '-boss' ? 'now' : ''} ${done ? 'done' : ''}" aria-label="ด่านทดสอบ ${L.code}">${pic(done ? '1st-place-medal' : 'trophy')}</button><span class="lab">ด่านทดสอบ ${L.code}</span></div>
      <button type="button" class="sign" id="sign-${L.id}" style="--c:${GUIDE[L.id].color}" aria-label="ระดับ ${L.code} ${GUIDE[L.id].hard} ดูรายละเอียด"><b>${L.code}</b><span>${L.name}<small>${GUIDE[L.id].hard} · ดูรายละเอียด</small></span>${hardBars(li)}</button></section>`;
  }).join(`<div class="seam" aria-hidden="true">${shot('cloud', 'puff')}</div>`) + `<div id="hero">${mascot('idle')}</div>`;
  $$('.path', view).forEach(drawPath);
  const from = lastSpot; lastSpot = curId;
  const spot = placeHero(curId);
  if (keep) view.scrollTop = y; else view.scrollTop = curId === 'a1-1' ? view.scrollHeight : spot.y - view.clientHeight * 0.5;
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
  return { x: cx - v.left + (right ? b.width / 2 - 2 : -b.width / 2 - 98), y: b.top - v.top + view.scrollTop + b.height - 78, flip: right };
}
function placeHero(id) { const p = heroAt(id), h = $('#hero'); h.style.transform = `translate(${p.x}px,${p.y}px)`; h.classList.toggle('flip', p.flip); return p; }
async function hop(from, to) {
  const h = $('#hero'), a = heroAt(from), b = heroAt(to), e = $('.mascot', h); e.classList.remove('idle'); e.classList.add('walk'); h.classList.toggle('flip', b.x < a.x);
  await anim(h, { transform: [`translate(${a.x}px,${a.y}px)`, `translate(${(a.x + b.x) / 2}px,${Math.min(a.y, b.y) - 40}px)`, `translate(${b.x}px,${b.y}px)`] }, { duration: 1300, easing: 'ease-in-out', delay: 350, fill: 'backwards' });
  if (!h.isConnected) return; h.classList.toggle('flip', b.flip); e.classList.remove('walk'); e.classList.add('cheer'); Sfx.good(); await wait(900); e.classList.remove('cheer'); e.classList.add('idle');
}
new ResizeObserver(() => { if (tab === 'map' && $('#hero')) { $$('.path', view).forEach(drawPath); placeHero(lastSpot); } }).observe(view);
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
  toast(P.levelOpen(i) ? `เก็บให้ได้ ${NEED} ดาวในบทที่ ${l.n - 1} เพื่อเปิดบทนี้` : `ผ่านด่านทดสอบ ${LEVELS[i - 1].code} หรือวัดระดับ เพื่อเปิดระดับ ${LEVELS[i].code}`);
});

/* ---------- แผ่นรายละเอียดบท ---------- */
function openSheet(html) { sheet.innerHTML = `<button type="button" class="x" id="sheet-x" aria-label="ปิด">✕</button>${html}`; if (!sheet.open) sheet.showModal(); sheet.scrollTop = 0; $('#sheet-x').onclick = () => sheet.close(); }
sheet.onclick = e => { if (e.target === sheet) sheet.close(); };
function lessonSheet(l) {
  Voice.load(l.id);
  const r = S.les[l.id] || {}, next = ACTS.find(a => !r[a]) || ACTS.find(a => r[a] < 3) || 'cards', s = P.stars(l.id);
  openSheet(`<header>${pic(l.words[0].art)}<div><h2>${l.n}. ${esc(l.th)}</h2><p class="lvl"><span class="eng">${esc(l.en)}</span>${l.level === 'tc' ? '<span>ศัพท์ TOEIC</span>' : `${hardBars(LEVELS.findIndex(L => L.id === l.level), 1)}<span>${l.level.toUpperCase()} ${GUIDE[l.level].hard}</span>`}</p></div></header>
    <p class="tip">${esc(l.tip)}</p>
    <ul class="acts">${ACTS.map(a => `<li><button type="button" id="act-${a}" class="${a === next ? 'next' : ''}">${pic(GAME[a].art)}<span><b>${GAME[a].name}</b><small>${GAME[a].how}</small></span>${starRow(r[a] || 0)}</button></li>`).join('')}</ul>
    <p class="hint">${s >= NEED || l.level === 'tc' ? `ได้ ${s} จาก 15 ดาว` : `ได้ ${s} ดาว อีก ${NEED - s} ดาวจะเปิดบทถัดไป`}</p>
    <button type="button" class="btn wide" id="act-go">${r[next] ? 'เล่นซ้ำ' : 'เริ่ม'} ${GAME[next].name}</button>`);
  sheet.onclick = e => {
    if (e.target === sheet) return sheet.close();
    const b = e.target.closest('[id^=act-]'); if (!b) return;
    sheet.close(); startLesson(l, b.id === 'act-go' ? next : b.id.slice(4));
  };
}
/* ---------- ระดับและการวัดระดับ ---------- */
function guideSheet(focus) {
  const me = S.place.ts ? S.place.start : -1;
  openSheet(`<h2>แต่ละระดับยากแค่ไหน</h2><p class="hint">ระดับตามกรอบ CEFR ที่ใช้กันทั่วโลก จากง่ายไปยาก</p>
    <div class="guide">${LEVELS.map((L, i) => { const g = GUIDE[L.id], w = BY_ID[g.eg]; return `<details name="lv" ${L.id === (focus || LEVELS[Math.max(0, Math.min(me, LEVELS.length - 1))].id) ? 'open' : ''} style="--c:${g.color}"><summary><b>${L.code}</b><span>${g.hard}<small>${L.name}${me === i || (me > i && i === LEVELS.length - 1) ? ' · แนะนำสำหรับคุณ' : ''}</small></span>${hardBars(i, 1)}</summary>
      <dl><dt>เหมาะกับ</dt><dd>${g.who}</dd><dt>เรียนแล้วทำได้</dt><dd>${g.can}</dd><dt>ไวยากรณ์</dt><dd>${g.gram}</dd><dt>เทียบชั้นเรียน</dt><dd>${g.school}</dd><dt>เทียบ TOEIC</dt><dd>${toeicOf(i)}${BANDS[i] ? ` (ฟัง ${BANDS[i][1]} อ่าน ${BANDS[i][2]})` : ''}</dd></dl>
      <button type="button" class="ex" data-ex="${w.id}">${esc(w.s)}</button><small class="exth">${esc(w.sth)}</small>
      <button type="button" class="slow" data-to="${L.id}">${P.levelOpen(i) ? `ไปที่ ${L.code}` : `ยังไม่เปิด ดูแผนที่ ${L.code}`}</button></details>`; }).join('')}</div>
    <button type="button" class="btn wide" id="pl-go">${S.place.ts ? 'วัดระดับอีกครั้ง' : 'วัดระดับของฉัน'}</button><p class="hint mid">เลือกได้ทั้งแบบละเอียด 48 ข้อ และแบบเร็ว 20 ข้อ</p>`);
  sheet.onclick = e => {
    if (e.target === sheet || e.target.closest('#sheet-x')) return sheet.close();
    if (e.target.closest('#pl-go')) { sheet.close(); return placeSheet(); }
    const x = e.target.closest('[data-ex]'); if (x) return void Voice.say(BY_ID[x.dataset.ex], 's');
    const t = e.target.closest('[data-to]'); if (t) { sheet.close(); if (tab !== 'map') show('map'); $('#go-' + t.dataset.to).click(); }
  };
}
const toeicOf = i => BANDS[i] ? `${BANDS[i][1] + BANDS[i][2]} คะแนนขึ้นไป` : `${BANDS.at(-1)[1] + BANDS.at(-1)[2]} คะแนนขึ้นไป (TOEIC วัดแยกได้ถึง C1)`;
// เลือกแบบทดสอบ หรือทำต่อจากที่ค้างไว้
function placeSheet() {
  const d = Draft.get();
  openSheet(`<h2>วัดระดับภาษาอังกฤษ</h2><p class="hint">วัดได้ตั้งแต่ก่อน A1 ถึง C2 ข้อถัดไปจะยากหรือง่ายตามคำตอบของคุณ</p>
    ${d ? `<button type="button" class="btn wide" id="pt-resume">ทำต่อจากข้อ ${d.log.length + 1}</button><p class="hint mid">หรือเริ่มใหม่</p>` : ''}
    <ul class="acts"><li><button type="button" id="pt-full" class="${d ? '' : 'next'}">${pic('microscope')}<span><b>แบบละเอียด 48 ข้อ</b><small>ทักษะละ 12 ข้อ ราว 20–25 นาที แม่นกว่า และรู้ระดับแยกทักษะชัดกว่า</small></span></button></li>
    <li><button type="button" id="pt-quick">${pic('high-voltage')}<span><b>แบบเร็ว 20 ข้อ</b><small>ทักษะละ 5 ข้อ ราว 8–10 นาที ใช้หาจุดเริ่มเรียนคร่าว ๆ</small></span></button></li></ul>
    <p class="tip">วัดคำศัพท์ ไวยากรณ์ การฟัง และการอ่าน ถ้าไม่รู้ให้กดข้าม อย่าเดา ผลจะแม่นขึ้น ออกกลางคันแล้วกลับมาทำต่อได้ภายใน 3 วัน</p>`);
  sheet.onclick = e => {
    if (e.target === sheet) return sheet.close();
    const id = e.target.closest('button')?.id; if (!/^pt-/.test(id || '')) return;
    sheet.close(); Sfx.tap(); if (id !== 'pt-resume') Draft.set(null);
    startPlace(id === 'pt-resume' ? d : { per: id === 'pt-full' ? 12 : 5 });
  };
}
function startPlace(opt) {
  run('place', 'วัดระดับ', { ...opt, seen: S.place.seen }, r => {
    const n = LEVELS.length, start = r.lv + 1, st = Math.min(start, n - 1), L = LEVELS[st], right = r.log.filter(a => a[1]).length, now = Date.now();
    const code = i => i < 0 ? 'ก่อน A1' : LEVELS[i].code, name = code(r.lv);
    const near = r.next > r.prev ? r.lv + 1 : r.lv - 1, sure = r.conf >= .75;
    const own = r.skills.map((t, i) => [t, i]).filter(x => x[0] !== null).sort((a, b) => a[0] - b[0]), low = own[0], gap = own.length > 1 && own.at(-1)[0] - low[0] >= .5;
    S.place = { start, open: Math.max(S.place.open, start), right, asked: r.log.length, ts: now, skills: r.skills, per: r.per, seen: r.log.map(a => a[0]),
      hist: [...(S.place.hist || []), { ts: now, th: +r.th.toFixed(2), n: r.log.length }].slice(-10) };
    tab = 'map';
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
  run((stage, _w, api) => {
    const its = miss.map(([id, , pick]) => ({ ...Cat.item(id), pick })).sort((a, b) => a.i - b.i);
    stage.className = 'g-toeic';
    stage.innerHTML = its.map((x, n) => `<section class="rev"><div class="thead"><b style="background:${GUIDE[LEVELS[x.i].id].color}">${LEVELS[x.i].code}</b><span>${SKILLS.find(s => s.k === x.k).th}</span>${x.say || x.en ? speakBtn('rv-' + n) : ''}</div>
      ${x.say || x.read ? `<div class="script"><p>${esc(x.say || x.read)}</p></div>` : ''}<div class="tq"><p class="tqq">${x.gap ? esc(x.gap).replace('___', `<u>${esc(x.opts[0])}</u>`) : esc(x.en || x.ask)}</p>
      <div class="tos">${x.pick ? `<button type="button" disabled class="wrong"><i>✕</i><span>${esc(x.pick)}</span></button>` : ''}<button type="button" disabled class="right"><i>✓</i><span>${esc(x.opts[0])}</span></button></div>${x.pick ? '' : '<p class="why">ข้ามข้อนี้ไป</p>'}</div></section>`).join('') + '<button type="button" class="btn wide" id="rv-end">ไปที่แผนที่</button>';
    stage.onclick = e => { const b = e.target.closest('[id^=rv-]'); if (!b) return; if (b.id === 'rv-end') return leave(); const x = its[b.id.slice(3)]; x.say ? Voice.clip('p' + x.id, 'pl-' + LEVELS[x.i].id, x.say, false, 60000) : Voice.say(BY_ID[x.id.slice(2)]); };
    api.progress(1);
  }, 'เฉลย', [], () => {});
}
// ถามครั้งเดียวเมื่อเปิดครั้งแรกและยังไม่เคยเรียน
function welcome() {
  const K = 'nguang.hi'; let seen; try { seen = localStorage.getItem(K); } catch {}
  if (seen || !P.isNew() || playing || sheet.open || tab !== 'map') return;
  openSheet(`<div class="hey">${mascot('idle')}<h2>สวัสดี เราชื่อเหมียว</h2><p>อยากเริ่มเรียนตรงไหนดี ถ้าไม่แน่ใจว่าตัวเองอยู่ระดับไหน ลองวัดระดับก่อนได้</p></div>
    <button type="button" class="btn wide" id="hi-test">วัดระดับก่อน</button><button type="button" class="btn ghost wide" id="hi-a1">เริ่มจากศูนย์ที่ A1</button><button type="button" class="slow wide" id="hi-guide">ดูว่าแต่ละระดับยากแค่ไหน</button>`);
  const mark = () => { try { localStorage.setItem(K, 1); } catch {} };
  sheet.addEventListener('close', mark, { once: true });
  sheet.onclick = e => {
    const id = e.target.closest('button')?.id;
    if (id === 'hi-guide') { mark(); return guideSheet('a1'); }
    if (e.target === sheet || id) { sheet.close(); if (id === 'hi-test') placeSheet(); }
  };
}

function bossSheet(L) {
  const best = S.boss[L.id] || 0, i = LEVELS.indexOf(L);
  openSheet(`<header>${pic(best >= PASS ? '1st-place-medal' : 'trophy')}<div><h2>ด่านทดสอบ ${L.code}</h2><p>${QUIZ} ข้อ ผ่านที่ ${PASS} ข้อ</p></div></header>
    <p class="tip">ตอบถูกแต่ละข้อ บอลลูนของน้องเหมียวจะลอยสูงขึ้น ถ้าผ่านจะ${LEVELS[i + 1] ? `เปิดระดับ ${LEVELS[i + 1].code}` : 'ได้เหรียญของระดับสูงสุด'} ถ้ารู้คำระดับนี้อยู่แล้ว สอบข้ามได้เลยโดยไม่ต้องเรียนครบทุกบท</p>
    ${best ? `<p class="hint">คะแนนดีที่สุด ${best} จาก ${QUIZ}</p>` : ''}
    <button type="button" class="btn wide" id="boss-go">เริ่มทดสอบ</button>`);
  $('#boss-go').onclick = () => { sheet.close(); startBoss(L); };
}

/* ---------- ตัวควบคุมกิจกรรม ---------- */
function run(kind, title, words, onDone) {
  playing?.abort.abort(); Fx.bits = [];
  if (Array.isArray(words)) new Set(words.map(w => w.id.replace(/-\d+$/, ''))).forEach(id => Voice.load(id));
  const me = playing = { abort: new AbortController() };
  const lv = /^(?:nv-)?([abc][12])/.exec(words?.[0]?.id || '')?.[1] || 'b1';
  const song = kind === 'place' ? null : typeof kind === 'function' ? kind.song : lv; // วัดระดับและ TOEIC ต้องเงียบ
  play.className = typeof kind === 'function' || kind === 'place' ? 'p-read' : `p-scene p-${lv}`;
  play.hidden = false; $('#top').inert = view.inert = $('#tabs').inert = true;
  play.innerHTML = `<header><button type="button" class="x" id="quit" aria-label="ออกจากกิจกรรม">✕</button><div class="bar" role="progressbar" aria-label="ความคืบหน้า" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>${!song ? '' : '<button type="button" class="bgm" aria-label="เพลงพื้นหลัง"></button>'}<span>${esc(title)}</span></header><div id="stage"></div>`;
  Music.scene(song || null); noteBtns();
  const alive = () => playing === me;
  $('#quit').onclick = leave;
  addEventListener('keydown', e => { if (e.key === 'Escape') leave(); }, { signal: me.abort.signal });
  (typeof kind === 'function' ? kind : Games[kind])($('#stage'), words, {
    alive,
    progress(p) { const b = $('.bar', play); if (!b) return; b.setAttribute('aria-valuenow', Math.round(p * 100)); $('i', b).style.width = p * 100 + '%'; },
    keys(fn) { addEventListener('keydown', fn, { signal: me.abort.signal }); },
    done(r) { if (alive()) { me.abort.abort(); onDone(r); } },
  });
  ($('#go', play) || $('#quit')).focus({ preventScroll: true });
}
function leave() {
  playing?.abort.abort(); playing = null; Tc.stop(); Fx.bits = []; Pwa.settle();
  play.hidden = true; play.innerHTML = ''; play.className = ''; $('#top').inert = view.inert = $('#tabs').inert = false;
  show(tab, tab !== 'map' || P.current().id === lastSpot || P.current() === lastSpot);
}
// main/second = [ข้อความปุ่ม, ฟังก์ชัน]
function result({ head, line, stars, xp, main, second, sad, extra = '' }) {
  const before = P.todayXp(); P.addXp(xp); bars();
  const hitGoal = before < S.set.goal && before + xp >= S.set.goal;
  $('#stage').className = 'g-end'; $('#stage').scrollTop = 0;
  $('#stage').innerHTML = `<div class="podium">${mascot(sad ? 'idle' : 'cheer')}</div><h2 tabindex="-1">${head}</h2>${stars === undefined ? '' : `<div class="big3">${starRow(stars)}</div>`}
    <p>${esc(line)}</p><p class="xp">+${xp} แต้ม${hitGoal ? ' ถึงเป้าหมายวันนี้แล้ว' : ''}</p>${extra}
    <div class="col"><button type="button" class="btn wide" id="r1">${main[0]}</button>${second ? `<button type="button" class="btn ghost wide" id="r2">${second[0]}</button>` : ''}</div>`;
  $('#r1').onclick = main[1]; if (second) $('#r2').onclick = second[1];
  const kids = $$('.big3 .on', play);
  kids.forEach((s, i) => { anim(s, { transform: ['scale(0) rotate(-90deg)', 'scale(1.35)', 'scale(1)'] }, { duration: 460, delay: 200 + i * 260, fill: 'backwards' }); setTimeout(() => s.isConnected && Fx.at(s, 12, ['#ffd24a', '#fff'], 4), calm.matches ? 0 : 520 + i * 260); });
  if (!sad) { Sfx.win(); Fx.rain(); }
  $('h2', play).focus({ preventScroll: true });
}
function startLesson(l, act) {
  run(act, GAME[act].name, act === 'cards' ? l.words : shuffle(l.words), r => {
    const before = P.stars(l.id); P.setStars(l.id, act, r.stars);
    const now = P.stars(l.id), nl = LESSONS[LESSONS.indexOf(l) + 1], opened = before < NEED && now >= NEED;
    const due = P.due().length, k = ACTS.find(a => !S.les[l.id][a]), back = l.level === 'tc' ? 'กลับไปหน้า TOEIC' : 'กลับไปที่แผนที่';
    result({
      head: r.stars === 3 ? 'เยี่ยมไปเลย' : r.stars === 2 ? 'ทำได้ดีมาก' : 'ผ่านแล้ว', line: r.line + (act === 'cards' && !due ? ` · ทวนรอบหน้า ${nextDue()}` : '') + (opened && nl?.level === l.level ? ` · เปิดบท “${nl.th}” แล้ว` : ''), stars: r.stars, xp: 10 + r.stars * 5,
      main: k ? [`ต่อด้วย ${GAME[k].name}`, () => startLesson(l, k)] : [back, leave],
      second: due ? [`ทวน ${Math.min(SET, due)} คำที่ถึงเวลาทอง`, () => startReview()] : k ? [back, leave] : ['เล่นอีกครั้ง', () => startLesson(l, act)],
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
      main: ok ? ['กลับไปที่แผนที่', leave] : ['ลองอีกครั้ง', () => startBoss(L)], second: ok ? null : ['กลับไปที่แผนที่', leave],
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
  view.innerHTML = `<div class="page"><div class="banner">${mascot('idle')}<div><h2>${due.length ? `ถึงเวลาทองของ ${due.length}\u00a0คำ` : known.length ? 'ทวนครบตามนัดแล้ว' : 'ยังไม่มีคำให้ทบทวน'}</h2>
    <p>${due.length ? 'ทวนตอนที่กำลังจะลืม แล้วจะจำได้นานขึ้นทุกรอบ' : known.length ? `นัดถัดไป ${nx}` : 'เรียนบัตรคำในบทแรกก่อน แล้วแอปจะนัดทวนคำเหล่านั้นให้ที่นี่'}</p>
    ${due.length ? `<button type="button" class="btn" id="rv">เริ่มทบทวน ${Math.min(SET, due.length)} คำ</button>` : known.length ? '<button type="button" class="btn" id="rw">ฝึกคำที่ยังไม่แม่น</button>' : '<button type="button" class="btn" id="rm">ไปที่แผนที่</button>'}</div></div>
    ${known.length ? `<h3>คำของคุณอยู่ตรงไหนแล้ว</h3><div class="steps">${steps.map(([t, c]) => `<div><b>${c}</b><span>${t}</span><i style="width:${c / known.length * 100}%"></i></div>`).join('')}</div>
    <h3>นัดทวนที่รออยู่</h3><ul class="plan">${plan.map(([t, c], i) => `<li class="${i ? '' : 'on'}"><span>${t}</span><i><b style="width:${c / top * 100}%"></b></i><em>${c}</em></li>`).join('')}</ul>` : ''}
    <button type="button" class="btn ghost wide" id="why">เวลาทองทำงานอย่างไร</button></div>`;
  if ($('#rv')) $('#rv').onclick = () => startReview();
  if ($('#rw')) $('#rw').onclick = () => startReview(weak);
  if ($('#rm')) $('#rm').onclick = () => show('map');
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
    <p class="hint">ตัวเลขเหล่านี้เป็นแนวทาง ไม่ใช่เวลาตายตัว แอปเล็งให้ทวนตอนโอกาสจำได้เหลือราว 90% ด้วยสูตร FSRS และไม่มีการแจ้งเตือนเมื่อปิดแอป</p>
    <button type="button" class="btn wide" id="gold-ok">เข้าใจแล้ว</button>`);
  sheet.onclick = e => { if (e.target === sheet || e.target.closest('#gold-ok')) sheet.close(); };
}

/* ---------- นิยาย ---------- */
const myLevel = () => S.place.ts ? Math.max(0, Math.min(S.place.start, LEVELS.length - 1)) : LEVELS.findLastIndex((L, i) => P.levelOpen(i));
const code = b => b.id.toUpperCase();
function drawNovel() {
  const fit = STORIES[myLevel()], mark = S.nvAt && CHAPTERS.find(c => c.key === S.nvAt.k), book = mark?.book || fit, c = Novel.at(book), all = Novel.done(book) === book.chapters.length;
  view.innerHTML = `<div class="page"><div class="banner shelf" style="--c:${book.bg}">${Novel.art(book)}<div><p>${mark ? (all ? 'อ่านจบแล้ว' : 'อ่านต่อจากครั้งก่อน') : `เหมาะกับระดับของคุณ`}</p><h2>${esc(book.th)}</h2><p>${all ? `ครบ ${book.chapters.length} ตอน` : `ตอนที่ ${c.n} ${esc(c.th)}`}</p><button type="button" class="btn" id="nv-go">${all ? 'เลือกตอนอ่านซ้ำ' : mark ? 'อ่านต่อ' : 'เริ่มอ่าน'}</button></div></div>
    <h3>ชั้นหนังสือ</h3><p class="hint">อ่านไปฟังไป แตะคำไหนก็ดูความหมายได้ เรื่องละ 5 ตอน ตอนละ 1–3 นาที</p>
    <div class="books">${STORIES.map((b, i) => { const n = Novel.done(b); return `<button type="button" class="cov" id="bk-${b.id}" style="--c:${b.bg}">${Novel.scene(b.chapters[0])}<span class="lvc">${code(b)}</span><b>${esc(b.th)}</b><small class="eng">${esc(Novel.curly(b.en))}</small><small>${b === fit ? 'เหมาะกับคุณ' : `${b.kind} · ${GUIDE[b.id].hard}`}</small><i role="img" aria-label="อ่านแล้ว ${n} จาก 5 ตอน">${b.chapters.map(c => `<u class="${S.nv[c.key] ? 'on' : ''}"></u>`).join('')}</i></button>`; }).join('')}</div></div>`;
  $('#nv-go').onclick = () => { Sfx.tap(); all ? bookSheet(book) : startNovel(c); };
}
view.addEventListener('click', e => { const b = e.target.closest('[id^=bk-]'); if (b) { Sfx.tap(); bookSheet(STORIES.find(x => x.id === b.id.slice(3))); } });
function bookSheet(b) {
  const now = Novel.at(b), done = Novel.done(b) === b.chapters.length;
  Voice.load(now.id);
  openSheet(`<header>${Novel.art(b)}<div><h2>${esc(b.th)}</h2><p class="lvl"><span class="eng">${esc(Novel.curly(b.en))}</span>${hardBars(STORIES.indexOf(b), 1)}<span>${code(b)} ${GUIDE[b.id].hard}</span></p></div></header><p class="tip">${esc(b.about)}</p>
    <ul class="acts chs">${b.chapters.map(c => { const ok = Novel.open(c); return `<li><button type="button" id="nvc-${c.n}" class="${c === now && !done ? 'next' : ''}" ${ok ? '' : 'disabled'}>${ok ? `<b class="no">${c.n}</b>` : pic('locked')}<span><b>${ok ? esc(c.th) : `ตอนที่ ${c.n}`}</b><small>${ok ? `<span class="eng">${esc(Novel.curly(c.en))}</span>` : 'อ่านตอนก่อนหน้าให้จบก่อน'}</small></span>${ok ? starRow(Novel.stars(c)) : ''}</button></li>`; }).join('')}</ul>
    <button type="button" class="btn wide" id="nvc-${now.n}-go">${done ? 'อ่านใหม่ตั้งแต่ตอนแรก' : S.nvAt?.k === now.key ? `อ่านต่อตอนที่ ${now.n}` : `อ่านตอนที่ ${now.n}`}</button>`);
  sheet.onclick = e => {
    if (e.target === sheet) return sheet.close();
    const x = e.target.closest('[id^=nvc-]'); if (x) { sheet.close(); startNovel(b.chapters[parseInt(x.id.slice(4)) - 1]); }
  };
}
function startNovel(c) {
  run(Object.assign(Novel.read(c), { song: c.id.slice(3, 5) }), code(c.book), [], r => {
    const nx = Novel.next(c), left = c.words.filter(w => !S.w[w.id]).length, on = nx ? [`อ่านตอนที่ ${nx.n} ${nx.th}`, () => startNovel(nx)] : ['กลับไปชั้นหนังสือ', leave];
    S.nv[c.key] = Math.max(S.nv[c.key] || 0, r.stars); S.nvAt = { k: (nx || c).key, i: 0, ts: Date.now() }; Store.save();
    result({ head: nx ? `จบตอนที่ ${c.n}` : `จบเรื่อง ${c.book.th}`, stars: r.stars, xp: 15 + r.right * 5, line: `ตอบถูก ${r.right} จาก ${c.quiz.length} ข้อ`,
      extra: `<div class="card2 kw"><p><b>คำเด่นในตอนนี้</b></p><ul>${c.words.map(w => `<li>${pic(w.art)}<b class="eng">${esc(w.en)}</b><span>${esc(w.th)}</span></li>`).join('')}</ul></div>`,
      main: left ? [`ฝึก ${c.words.length} คำนี้ด้วยบัตรคำ`, () => novelCards(c, on)] : on, second: left ? on : nx ? ['กลับไปชั้นหนังสือ', leave] : null });
  });
}
function novelCards(c, on) {
  run('cards', 'คำจากนิยาย', c.words, r => result({ head: 'เก็บเข้าบัตรคำแล้ว', stars: r.stars, xp: 10, line: `${r.line} · ทวนรอบหน้า ${nextDue() || 'ตอนนี้'}`, main: on, second: on[1] === leave ? null : ['กลับไปชั้นหนังสือ', leave] }));
}

/* ---------- TOEIC ---------- */
function drawToeic() {
  const t = S.tc.tests.at(-1), r = t && Tc.range(t), lv = t && Tc.level(t), all = S.tc.tests;
  view.innerHTML = `<div class="tband"><div class="page"><h2>${t ? `คะแนนประเมิน ${r[0]}–${r[1]}` : 'เตรียมสอบ TOEIC'}</h2>
      <p>${t ? `การฟังราว ${t.l} การอ่านราว ${t.r} ${lv ? `เทียบได้กับระดับ ${lv}` : 'ยังไม่ถึงเกณฑ์ A1'}` : 'ลองสอบย่อยเพื่อดูว่าตอนนี้อยู่ช่วงคะแนนไหน'}</p>${Tc.scale(t)}
      <button type="button" class="btn" id="tc-mock">${t ? 'จำลองสอบอีกครั้ง' : 'จำลองสอบย่อย'}</button><p class="small">36 ข้อ ครบ 7 พาร์ต ประมาณ 20 นาที เสียงเล่นรอบเดียวเหมือนสอบจริง</p></div></div>
    <div class="page">${all.length > 1 ? `<h3>คะแนนที่ผ่านมา</h3><ul class="hist">${all.slice(-6).map(x => `<li><span>${new Date(x.ts).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })}</span><i><b style="width:${(x.l + x.r) / 9.9}%"></b></i><span>ราว ${x.l + x.r}</span></li>`).join('')}</ul>` : ''}
    <h3>ฝึกทีละพาร์ต</h3><p class="hint">เฉลยพร้อมเหตุผลทุกข้อ ฟังซ้ำและฟังช้าได้</p>
    ${[['l', 'การฟัง', '100 ข้อ ประมาณ 45 นาที'], ['r', 'การอ่าน', '100 ข้อ 75 นาที']].map(([s, n, real]) => `<p class="sec"><b>${n}</b> ข้อสอบจริง ${real}</p><ul class="acts parts">${PARTS.filter(p => p.sec === s).map(p => { const [ok = 0, k = 0] = S.tc.parts[p.n] || []; return `<li><button type="button" id="part-${p.n}">${pic(p.art)}<span><b>Part ${p.n} ${p.th}</b><small>${p.how}</small></span><em>${k ? `ถูก ${Math.round(ok / k * 100)}%` : `จริง ${p.real} ข้อ`}</em></button></li>`; }).join('')}</ul>`).join('')}
    <h3>ศัพท์ที่ออกบ่อยในที่ทำงาน</h3><div class="tles">${TC.lessons.map(l => `<button type="button" id="tcl-${l.id}">${pic(l.words[0].art)}<b>${esc(l.th)}</b><small>${P.stars(l.id)}/15 ดาว</small></button>`).join('')}</div>
    <h3>คะแนนเท่าไรคือระดับไหน</h3><table><thead><tr><th>ระดับ</th><th>การฟัง</th><th>การอ่าน</th><th>รวม</th></tr></thead><tbody>${BANDS.map(b => `<tr class="${lv === b[0] ? 'me' : ''}"><td><b>${b[0]}</b></td><td>${b[1]}</td><td>${b[2]}</td><td>${b[1] + b[2]}</td></tr>`).join('')}</tbody></table>
    <p class="hint">คะแนนขั้นต่ำตามตารางของ ETS ต้องถึงทั้งสองส่วน คะแนนรวมคือผลบวกของสองช่อง</p>
    <p class="hint">คะแนนประเมินในแอปคิดจากสัดส่วนข้อที่ตอบถูก ใช้ดูแนวโน้มเท่านั้น โจทย์เขียนขึ้นใหม่ตามรูปแบบข้อสอบ TOEIC เป็นเครื่องหมายการค้าของ ETS แอปนี้ไม่เกี่ยวข้องและไม่ได้รับการรับรองจาก ETS</p></div>`;
  $('#tc-mock').onclick = startMock;
}
view.addEventListener('click', e => {
  const b = e.target.closest('[id^=part-],[id^=tcl-]'); if (!b) return; Sfx.tap();
  if (b.id.startsWith('part-')) startPart(+b.id.slice(5)); else lessonSheet(TC.lessons.find(l => l.id === b.id.slice(4)));
});
function startPart(p) {
  const n = { 1: 4, 2: 6, 3: 2, 4: 2, 5: 8, 6: 1, 7: 2 }[p];
  run(Tc.runner(shuffle(Tc.units(p)).slice(0, n)), `Part ${p}`, [], us => {
    Tc.save(us); const r = us.reduce((k, u) => k + Tc.right(u), 0), q = us.reduce((k, u) => k + u.qs.length, 0);
    result({ head: r === q ? 'ถูกหมดทุกข้อ' : r / q >= .6 ? 'ทำได้ดีมาก' : 'ค่อย ๆ เก็บไป', line: `Part ${p} ตอบถูก ${r} จาก ${q} ข้อ`, stars: r / q >= .85 ? 3 : r / q >= .6 ? 2 : 1, xp: 10 + r * 2, main: ['ฝึกอีกชุด', () => startPart(p)], second: ['กลับไปหน้า TOEIC', leave] });
  });
}
function startMock() {
  run(Tc.runner(Tc.mock(), true), 'จำลองสอบ', [], us => {
    const t = Tc.score(us), [a, b] = Tc.range(t), lv = Tc.level(t), miss = us.filter(u => Tc.right(u) < u.qs.length); Tc.save(us, t);
    const weak = PARTS.map(p => { const m = us.filter(u => u.p === p.n), n = m.reduce((k, u) => k + u.qs.length, 0), r = m.reduce((k, u) => k + Tc.right(u), 0); return { p, r, n }; });
    const low = [...weak].sort((x, y) => x.r / x.n - y.r / y.n)[0];
    result({ head: `ราว ${a}–${b} คะแนน`, xp: 60, line: `${lv ? `เทียบได้กับระดับ ${lv}` : 'ยังไม่ถึงเกณฑ์ A1'} · ฟังถูก ${t.lr}/${t.ln} อ่านถูก ${t.rr}/${t.rn}`,
      extra: `<div class="card2 pw">${weak.map(({ p, r, n }) => `<div><span>Part ${p.n}</span><i><b style="width:${r / n * 100}%"></b></i><span>${r}/${n}</span></div>`).join('')}<p>${low.r < low.n ? `ควรฝึกเพิ่มที่ Part ${low.p.n} ${low.p.th}` : 'ทำได้ครบทุกพาร์ต'}</p></div>`,
      main: miss.length ? [`ดูเฉลย ${miss.length} หน้าที่มีข้อผิด`, () => reviewMock(miss)] : ['กลับไปหน้า TOEIC', leave], second: miss.length ? ['กลับไปหน้า TOEIC', leave] : null });
  });
}
function reviewMock(us) {
  run((stage, _w, api) => {
    stage.className = 'g-toeic';
    stage.innerHTML = us.map((x, n) => `<section class="rev"><div class="thead"><b>Part ${x.p}</b><span>${PARTS[x.p - 1].th}</span>${x.p < 5 ? speakBtn('rv-' + n) : ''}</div>${Tc.html(x, true)}</section>`).join('') + '<button type="button" class="btn wide" id="rv-end">กลับไปหน้า TOEIC</button>';
    stage.onclick = e => { const b = e.target.closest('[id^=rv-]'); if (!b) return; if (b.id === 'rv-end') return leave(); Tc.play(us[b.id.slice(3)], api.alive); };
    api.progress(1);
  }, 'เฉลย', [], () => {});
}

/* ---------- คลังคำ ---------- */
const row = w => `<li><button type="button" class="wd" data-say="${w.id}w" aria-label="ฟัง ${esc(w.en)}">${pic(w.art)}</button><div><p><b class="eng">${esc(w.en)}</b> ${esc(w.th)}</p><button type="button" class="ex" data-say="${w.id}s">${esc(w.s)}</button><small>${esc(w.sth)}</small></div></li>`;
view.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (!b) return; const k = b.dataset.say; Voice.say(BY_ID[k.slice(0, -1)], k.slice(-1)); anim(b, { transform: ['scale(1)', 'scale(1.06)', 'scale(1)'] }, 240); });
function drawWords() {
  wordLevel ||= LEVELS[LEVELS.findLastIndex((L, i) => P.levelOpen(i))].id;
  view.innerHTML = `<div class="page"><h2>คลังคำ</h2><p class="hint">แตะภาพเพื่อฟังคำ แตะประโยคเพื่อฟังทั้งประโยค</p>
    <input id="find" type="search" placeholder="ค้นหาคำอังกฤษหรือไทย" autocomplete="off" value="${esc(query)}" aria-label="ค้นหาคำ">
    <div class="seg" role="group" aria-label="ระดับ">${[...LEVELS, TC].map(L => `<button type="button" data-lv="${L.id}">${L.code}</button>`).join('')}</div><div id="found"></div></div>`;
  const fill = () => {
    const q = query.trim().toLowerCase(), L = [...LEVELS, TC].find(x => x.id === wordLevel);
    $$('.seg button', view).forEach(b => b.setAttribute('aria-pressed', !q && b.dataset.lv === wordLevel));
    const hit = q && WORDS.filter(w => w.en.toLowerCase().includes(q) || w.th.includes(q) || w.s.toLowerCase().includes(q));
    $('#found').innerHTML = q ? (hit.length ? `<ul class="list">${hit.map(row).join('')}</ul>` : '<p class="hint">ไม่พบคำนี้ในบทเรียน ลองคำที่สั้นลง</p>')
      : L.lessons.map(l => `<h3>${l.n}. ${esc(l.th)}</h3><ul class="list">${l.words.map(row).join('')}</ul>`).join('');
  };
  $('#find').oninput = e => { query = e.target.value; fill(); };
  $('.seg', view).onclick = e => { const b = e.target.closest('button'); if (b) { wordLevel = b.dataset.lv; query = $('#find').value = ''; fill(); } };
  fill();
}

/* ---------- ความก้าวหน้า ---------- */
function drawMe() {
  const t = today(), st = P.streak(), known = P.known().length, dow = (t + 4) % 7; // วันที่ 0 ของยูนิกซ์คือพฤหัสบดี
  const start = t - dow - 28, fmt = d => new Date(d * 864e5).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const medals = [['seedling', 'ก้าวแรก', 'จบกิจกรรมแรก', Object.keys(S.les).length > 0], ['fire', '7 วันติด', 'เรียนต่อเนื่อง 7 วัน', st >= 7], ['gem-stone', '50 คำ', 'เรียนรู้ครบ 50 คำ', known >= 50], ['books', '150 คำ', 'เรียนรู้ครบ 150 คำ', known >= 150],
    ...LEVELS.map((L, i) => [['sports-medal', '1st-place-medal', 'trophy', 'crown', 'graduation-cap', 'glowing-star'][i], 'ผ่าน ' + L.code, `ผ่านด่านทดสอบ ${L.code}`, (S.boss[L.id] || 0) >= PASS])];
  view.innerHTML = `<div class="page"><h2>ความก้าวหน้า</h2>
    <div class="figs"><div><b>${st}</b><span>วันต่อเนื่อง</span></div><div><b>${known}</b><span>คำที่เรียนแล้ว</span></div><div><b>${P.xp().toLocaleString('th-TH')}</b><span>แต้มทั้งหมด</span></div></div>
    <div class="banner lvme">${S.place.ts ? `<b class="code">${S.place.start ? LEVELS[S.place.start - 1].code : 'เริ่มต้น'}</b>` : mascot('idle')}<div><h3>${S.place.ts ? (S.place.start >= LEVELS.length ? 'ผ่านทุกระดับในแอป' : `แนะนำให้เรียน ${LEVELS[S.place.start].code}`) : 'ยังไม่ได้วัดระดับ'}</h3>
      <p>${S.place.ts ? `วัดเมื่อ ${new Date(S.place.ts).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' })} ตอบถูก ${S.place.right} จาก ${S.place.asked} ข้อ` : 'วัดคำศัพท์ ไวยากรณ์ การฟัง และการอ่าน ตั้งแต่ A1 ถึง C2'}</p><div class="aud"><button type="button" class="btn" id="me-test">${S.place.ts ? 'วัดอีกครั้ง' : 'วัดระดับ'}</button><button type="button" class="slow" id="me-guide">ความยากแต่ละระดับ</button></div></div></div>
    ${S.place.skills ? `<h3>ระดับแยกทักษะ</h3>${skillBars(S.place.skills)}` : ''}
    ${(S.place.hist || []).length > 1 ? `<h3>ผลวัดระดับที่ผ่านมา</h3><ul class="hist">${S.place.hist.slice(-6).map(h => { const i = Cat.level(h.th); return `<li><span>${new Date(h.ts).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })}</span><i><b style="width:${Cat.pos(h.th)}%"></b></i><span>${i < 0 ? 'ก่อน A1' : LEVELS[i].code}</span></li>`; }).join('')}</ul>` : ''}
    <h3>ความคืบหน้าแต่ละระดับ</h3><div class="lv">${LEVELS.map(L => { const s = L.lessons.reduce((n, l) => n + P.stars(l.id), 0), m = L.lessons.length * 15; return `<div><b>${L.code}</b><span class="track"><i style="width:${s / m * 100}%"></i></span><span>${s}/${m} ดาว</span></div>`; }).join('')}<div><b>นิยาย</b><span class="track"><i style="width:${Object.keys(S.nv).length / CHAPTERS.length * 100}%"></i></span><span>${Object.keys(S.nv).length}/${CHAPTERS.length} ตอน</span></div></div>
    <h3>ห้าสัปดาห์ล่าสุด</h3><div class="cal">${['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'].map(d => `<span>${d}</span>`).join('')}${Array.from({ length: 35 }, (_, i) => { const d = start + i, x = S.days[d] || 0; return `<i class="${d > t ? 'fut' : x >= S.set.goal ? 'full' : x ? 'some' : ''} ${d === t ? 'tdy' : ''}" title="${fmt(d)} ${x} แต้ม">${new Date(d * 864e5).getUTCDate()}</i>`; }).join('')}</div>
    <h3>เหรียญ</h3><div class="medals">${medals.map(([a, n, h, ok]) => `<div class="${ok ? '' : 'off'}">${pic(a)}<b>${n}</b><small>${ok ? 'ได้แล้ว' : h}</small></div>`).join('')}</div>
    <h3>ตั้งค่า</h3><div class="set"><p>เป้าหมายต่อวัน</p><div class="seg" id="goals">${[20, 50, 100].map(g => `<button type="button" data-g="${g}" aria-pressed="${S.set.goal === g}">${g} แต้ม</button>`).join('')}</div>
      <p>เพลงพื้นหลัง</p><div class="seg" id="song">${['ปิด', 'เบา', 'ดัง'].map((t, i) => `<button type="button" data-v="${i}" aria-pressed="${Music.level === i}">${t}</button>`).join('')}</div>
      <label for="sfx">เสียงเอฟเฟกต์ในเกม</label><input type="checkbox" role="switch" id="sfx" ${S.set.sfx ? 'checked' : ''}>
      <p>ที่เก็บความก้าวหน้า</p><p class="where">${Store.where === 'cloud' ? 'บัญชี Claude ของคุณ เรียนต่อจากเครื่องไหนก็ได้' : 'เบราว์เซอร์ในเครื่องนี้'}</p>
      <p>เริ่มใหม่ทั้งหมด</p><button type="button" class="btn ghost" id="reset">ล้างความก้าวหน้า</button></div>
    <div id="app-set"></div>
    <div class="host"><claude-people></claude-people><claude-comment></claude-comment><claude-share></claude-share></div>
    <p class="hint">ภาพประกอบ Fluent Emoji โดย Microsoft (MIT)</p></div>`;
  const set = o => { Object.assign(S.set, o, { ts: Date.now() }); Store.save(); };
  appRows();
  $('#me-test').onclick = placeSheet; $('#me-guide').onclick = () => guideSheet();
  $('#goals').onclick = e => { const b = e.target.closest('button'); if (b) { set({ goal: +b.dataset.g }); show('me', true); } };
  $('#song').onclick = e => { const b = e.target.closest('button'); if (b) { Music.set(+b.dataset.v); Music.wake(); $$('#song button').forEach(x => x.setAttribute('aria-pressed', x === b)); } };
  $('#sfx').onchange = e => { set({ sfx: e.target.checked }); Sfx.good(); };
  $('#reset').onclick = () => {
    openSheet(`<header>${mascot('idle')}<div><h2>ล้างความก้าวหน้า?</h2></div></header><p class="tip">ดาว แต้ม วันต่อเนื่อง และคำที่จำได้จะหายทั้งหมด และเรียกคืนไม่ได้</p><div class="two"><button type="button" class="btn ghost" id="rs-no">เก็บไว้</button><button type="button" class="btn" id="rs-yes">ล้างทั้งหมด</button></div>`);
    $('#rs-no').onclick = () => sheet.close();
    $('#rs-yes').onclick = () => { S = { ...blank(Date.now()), set: S.set }; lastSpot = null; Store.save(); sheet.close(); show('map'); toast('เริ่มใหม่แล้ว'); };
  };
}

/* ---------- แอปติดตั้งได้ ---------- */
Pwa.busy = () => !!playing;
Pwa.changed = () => { const b = $('#fresh'); b.hidden = false; b.innerHTML = `${pic('sparkles')}<span>มีเวอร์ชันใหม่พร้อมใช้</span><em>อัปเดตเลย</em>`; if (tab === 'me' && !playing) appRows(); };
$('#fresh').onclick = () => { $('#fresh em').textContent = 'กำลังอัปเดต'; Pwa.apply(); };
async function appRows() {
  const box = $('#app-set'); if (!box || !Pwa.on) return;
  const i = await Pwa.info(); if (!box.isConnected) return;
  const mb = i && Math.max(1, Math.round(i.bytes / 1e6));
  box.innerHTML = `<h3>แอปในเครื่อง</h3><div class="set">
    <p>ติดตั้งแอป</p>${Pwa.installed() ? '<p class="where">ติดตั้งแล้ว</p>' : Pwa.ask ? '<button type="button" class="btn ghost" id="ap-in">ติดตั้งลงเครื่อง</button>' : `<p class="where">${Pwa.ios() ? 'เปิดใน Safari กดปุ่มแชร์ แล้วเลือก “เพิ่มไปยังหน้าจอโฮม”' : 'เปิดเมนูของเบราว์เซอร์ แล้วเลือก “ติดตั้งแอป” หรือ “เพิ่มลงในหน้าจอหลัก”'}</p>`}
    <p>เล่นออฟไลน์</p>${!i ? '<p class="where">พร้อมใช้หลังเปิดแอปครั้งถัดไป</p>' : i.left.length ? `<button type="button" class="btn ghost" id="ap-all">โหลดเสียงทั้งหมด (${mb} MB)</button>` : '<p class="where">โหลดครบแล้ว เล่นได้ทุกบทโดยไม่ใช้เน็ต</p>'}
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
const start = d => show(TABS.some(t => t[0] === d?.tab) ? d.tab : 'map');
window.claude?.hot?.snapshot?.(() => ({ tab }));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
document.fonts?.ready.then(() => { if (tab === 'map' && $('#hero')) placeHero(lastSpot); });
Store.connect(changed => {
  // ข้อมูลจากบัญชีมาถึงหลังเปิดหน้าทักทาย: ถ้าเคยเรียนแล้วให้ปิดไป
  if (sheet.open && $('#hi-test') && !P.isNew()) sheet.close();
  if (!playing && !sheet.open && (changed || tab === 'me')) show(tab, tab !== 'map');
  welcome();
});
setTimeout(welcome, window.claude?.use ? 4000 : 300);
Pwa.start();
}
