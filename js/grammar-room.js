// ห้องไวยากรณ์: หน้าอ่านบทเรียน แบบฝึก และการเลือกโจทย์ (เนื้อหาอยู่ใน grammar-lessons.js)
const Gl = {
  of: id => TOPICS.find(t => t.id === id),
  at: lv => TOPICS.filter(t => t.level === lv),
  forLesson: id => TOPICS.filter(t => t.les.includes(id)),
  stars: t => S.gl[t.id] || 0,
  // เรื่องที่ควรเรียนต่อในระดับนี้: เรื่องแรกที่ยังไม่ได้ทำ แล้วค่อยเก็บเรื่องที่ดาวยังไม่เต็ม
  next(lv) { const l = this.at(lv); return l.find(t => !this.stars(t)) || l.find(t => this.stars(t) < 3); },
  after: t => TOPICS[TOPICS.indexOf(t) + 1],
  rich: s => esc(s).replace(/\*(.+?)\*/g, '<b>$1</b>').replace(/(^|[\s>])(-[a-z]+)/g, '$1<span class="nb">$2</span>'), // -ing ต้องไม่ถูกตัดบรรทัดหลังขีด
  say: (t, n, slow) => { Voice.now = {}; return Voice.clip(`${t.id}_${n}`, t.id, t.say[n], slow); },
  set: t => shuffle(t.q).map(q => ({ ...q, t })),
  // ฝึกรวม: สุ่มจากเรื่องที่เรียนแล้ว เรื่องที่ดาวน้อยออกบ่อยกว่า และไม่เกินเรื่องละสามข้อ
  mix(lv, n = 10) {
    const done = this.at(lv).filter(t => this.stars(t)), k = {};
    return done.flatMap(t => t.q.map(q => [Math.random() ** (1 / (4 - this.stars(t))), { ...q, t }])).sort((a, b) => b[0] - a[0])
      .map(x => x[1]).filter(q => (k[q.t.id] = (k[q.t.id] || 0) + 1) <= Math.max(3, Math.ceil(n / done.length))).slice(0, n);
  },

  // ภาพประจำเรื่อง (ตัดจาก art-in/grammar ด้วย tools/build-grammar-art.py) ถ้ายังโหลดไม่ได้จะเห็นไอคอนแทน
  img: (t, cls = '', now) => `<span class="glpic ${cls}" style="--c:${GUIDE[t.level].color}">${pic(t.art)}<img src="img/${t.id}.webp" alt="" ${now ? '' : 'loading="lazy"'} decoding="async" onerror="this.remove()"></span>`,

  /* ---- หน้าอ่าน: ทีละขั้น ขั้นละเรื่องเดียว ---- */
  read: t => (stage, _w, api) => {
    stage.className = 'g-gl'; Voice.load(t.id); let i = 0;
    const cell = c => `<td class="${/[ก-๙]/.test(c) ? '' : 'eng'}">${Gl.rich(c)}</td>`, chip = `<span class="lchip" style="--c:${GUIDE[t.level].color}">${t.level.toUpperCase()} · เรื่องที่ ${t.n}</span>`;
    const top = h => `<header class="glh">${Gl.img(t, 'sm', 1)}<div><p class="hint">${esc(t.th)}</p><h2 tabindex="-1">${h}</h2></div></header>`;
    const steps = [
      () => `${Gl.img(t, 'big', 1)}<section class="pan glt up3">${chip}<h2 tabindex="-1">${esc(t.th)}</h2><p class="eng hint">${esc(t.en)}</p>${t.text.map(p => `<p>${Gl.rich(p)}</p>`).join('')}</section>`,
      () => `${top('จำรูปแบบนี้ไว้')}<section class="pan gltab"><table><thead><tr>${t.head.map(h => `<th scope="col">${Gl.rich(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(cell).join('')}</tr>`).join('')}</tbody></table></section>`,
      () => `${top('ฟังแล้วพูดตาม')}<ul class="glex">${t.ex.map(e => `<li><button type="button" class="pan" id="ge-${e.say}" aria-label="ฟัง ${esc(e.en.replace(/\*/g, ''))}"><i class="ply"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg></i><span><span class="eng">${Gl.rich(e.en)}</span><small>${esc(e.th)}</small></span></button></li>`).join('')}</ul>`,
      () => `${top('จุดที่คนไทยพลาดบ่อย')}<ul class="glno">${t.bad.map(([no, ok, why]) => `<li class="pan"><p class="eng no"><i aria-label="ผิด">${ic('x')}</i><span>${esc(no)}</span></p><p class="eng ok"><i aria-label="ถูก">${ic('check')}</i><span>${esc(ok)}</span></p><small>${esc(why)}</small></li>`).join('')}</ul>`,
    ];
    const show = back => {
      Voice.stop(); const end = i === steps.length - 1;
      stage.innerHTML = `<div class="glst">${steps[i]()}</div><div class="glgo"><button type="button" class="rnd" id="gl-back" aria-label="ย้อนกลับ" ${i ? '' : 'hidden'}><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="btn wide" id="gl-go">${end ? `ทำแบบฝึก ${t.q.length} ข้อ` : 'ต่อไป'}</button></div>`;
      stage.scrollTop = 0; api.progress((i + 1) / steps.length);
      anim($('.glst', stage), { transform: [`translateX(${back ? -26 : 26}px)`, 'none'], opacity: [.2, 1] }, 240);
      $('h2', stage).focus({ preventScroll: true });
    };
    const go = d => { if (d > 0 && i === steps.length - 1) { Voice.stop(); return api.done(); } i = Math.max(0, i + d); show(d < 0); };
    stage.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.id === 'gl-go' || b.id === 'gl-back') { Sfx.tap(); return go(b.id === 'gl-go' ? 1 : -1); }
      if (!b.id.startsWith('ge-')) return;
      $$('.on', stage).forEach(x => x.classList.remove('on')); b.classList.add('on');
      Gl.say(t, +b.id.slice(3)).then(() => b.classList.remove('on'));
    };
    api.keys(e => { if (e.key === 'ArrowRight' && i < steps.length - 1) go(1); else if (e.key === 'ArrowLeft' && i) go(-1); });
    api.quit(() => Voice.stop());
    show();
  },

  /* ---- แบบฝึก: เติมคำ เรียงคำ และหาคำผิด ตอบพลาดจะได้เหตุผลแล้ววนกลับมา ---- */
  drill: qs => (stage, _w, api) => {
    const queue = [...qs], lost = new Set(); let ok = 0, miss = 0;
    new Set(qs.map(q => q.t.id)).forEach(id => Voice.load(id));
    api.quit(() => Voice.stop());
    const next = () => {
      if (!api.alive()) return;
      Voice.stop();
      if (!queue.length) return api.done({ miss, lost: [...lost], right: qs.length - [...firstMiss].length, stars: grade(miss, 1, 3), line: miss ? `ตอบพลาด ${miss} ครั้ง` : 'ถูกหมดทุกข้อ' });
      const q = queue[0];
      stage.className = 'g-gram g-drill'; stage.onclick = null; stage.scrollTop = 0;
      const end = good => {
        queue.shift();
        if (good) { ok++; Sfx.good(); } else { miss++; lost.add(q.t.id); firstMiss.add(q); queue.push(q); Sfx.bad(); }
        api.progress(ok / qs.length); Gl.say(q.t, q.say);
        const s = $('#say', stage), n = $('#nx', stage); s.hidden = n.hidden = false; s.className = 'say' + (good ? ' good' : '');
        s.innerHTML = `<b>${good ? 'ถูกต้อง' : q.k === 'pick' ? `คำตอบคือ <span class="eng">${esc(q.a)}</span>` : q.k === 'fix' ? `ต้องแก้ <span class="eng">${esc(q.w)}</span> เป็น <span class="eng">${esc(q.to)}</span>` : 'ประโยคที่ถูกอยู่ด้านบน'}</b>${q.why ? `<p>${esc(q.why)}</p>` : ''}${good ? '' : '<small>เดี๋ยวข้อนี้จะกลับมาให้ลองอีกครั้ง</small>'}<button type="button" class="slow" id="hear">ฟังประโยคอีกครั้ง</button>`;
        $('#hear', stage).onclick = () => Gl.say(q.t, q.say);
        n.onclick = next; n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' });
      };
      const tail = '<div class="say" id="say" role="status" hidden></div><button type="button" class="btn wide" id="nx" hidden>ไปต่อ</button>';
      Gl.ask[q.k](stage, q, end, tail);
    };
    const firstMiss = new Set();
    next();
  },
  ask: {
    pick(stage, q, end, tail) {
      const [a, b] = q.gap.split('___');
      stage.innerHTML = `<div class="q"><p class="ask0">เติมคำในช่องว่าง</p><p class="sent">${esc(a)}<u></u>${esc(b)}</p><p class="sth">${esc(q.th)}</p></div>
        <div class="opts">${shuffle(q.o).map(o => `<button type="button" class="opt eng" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>${tail}`;
      $('.opts', stage).onclick = e => {
        const c = e.target.closest('.opt'); if (!c || c.disabled) return;
        const good = c.dataset.o === q.a;
        $$('.opt', stage).forEach(x => { x.disabled = true; if (x.dataset.o === q.a) x.classList.add('right'); });
        $('u', stage).textContent = q.a;
        if (good) Fx.at(c, 14, undefined, 5); else { c.classList.add('wrong'); shake(c); }
        end(good);
      };
    },
    fix(stage, q, end, tail) {
      const [, p, z] = /^([^\s\w]*)(.*)$/.exec(q.z), cut = s => s.trim().split(/\s+/).filter(Boolean);
      const bits = [...cut(q.a).map(w => [w]), [q.w + p, 1], ...cut(z).map(w => [w])];
      stage.innerHTML = `<div class="q"><p class="ask0">แตะคำที่ผิดในประโยคนี้</p><p class="sent fxs">${bits.map(([w, bad]) => `<button type="button" class="fx" ${bad ? 'data-bad' : ''}>${esc(w)}</button>`).join(' ')}</p><p class="sth">${esc(q.th)}</p></div>${tail}`;
      const box = $('.fxs', stage);
      box.onclick = e => {
        const c = e.target.closest('.fx'); if (!c || c.disabled) return;
        const good = 'bad' in c.dataset, bad = $('[data-bad]', box);
        $$('.fx', box).forEach(x => x.disabled = true);
        if (!good) { c.classList.add('miss'); shake(c); }
        bad.innerHTML = `<s>${esc(q.w)}</s> <ins>${esc(q.to)}</ins>${esc(p)}`; if (good) Fx.at(bad, 14, undefined, 5);
        end(good);
      };
    },
    order(stage, q, end, tail) {
      const want = q.s.replace(/[.!?]$/, '').split(' '), dot = q.s.slice(want.join(' ').length); let at = 0, slip = 0, mix = shuffle(want);
      for (let n = 0; n < 5 && mix.join() === want.join(); n++) mix = shuffle(want);
      stage.innerHTML = `<div class="q"><p class="ask0">เรียงคำให้เป็นประโยค</p><p class="sth big">${esc(q.th)}</p><p class="line" aria-live="polite"></p><div class="chips">${mix.map(c => `<button type="button" class="chip">${esc(c)}</button>`).join('')}</div></div>${tail}`;
      const line = $('.line', stage), chips = $('.chips', stage);
      chips.onclick = e => {
        const c = e.target.closest('.chip'); if (!c || c.classList.contains('used')) return;
        if (c.textContent !== want[at]) { slip++; Sfx.bad(); return void shake(c); }
        c.classList.add('used'); line.textContent += (at ? ' ' : '') + want[at++]; Sfx.tap();
        if (at < want.length) return;
        line.textContent += dot; line.classList.add('ok'); chips.hidden = true;
        // แตะพลาดได้หนึ่งครั้ง มากกว่านั้นให้กลับมาลองใหม่
        end(slip < 2);
      };
    },
  },
};
