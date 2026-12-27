// น้องเหมียวเพื่อนเรียน: โผล่มายืนใต้กิจกรรมเมื่อหน้าจอมีที่ว่างพอ ใส่ชุดเดียวกับที่เลือกไว้ในหน้าวันนี้
/* เสียงแมวจริง: ร้องพร้อมขยับปาก และเงียบให้ทันทีเมื่อแอปอ่านภาษาอังกฤษหรือกำลังอัดเสียงผู้เรียน */
const Meow = {
  bufs: {}, src: null, gain: null, last: '', at: -1e9, taps: [], turn: 0,
  set: { hi: 3, yes: 3, win: 2, aww: 2, purr: 0 },
  get on() { return S.set.cat !== false; },
  busy: () => !Voice.el.paused || !!window.speechSynthesis?.speaking || !!$('#mic.rec'),
  hush() { const g = this.gain, c = Sfx.ctx; if (!g || !this.src) return; g.gain.cancelScheduledValues(c.currentTime); g.gain.setTargetAtTime(0, c.currentTime, .03); try { this.src.stop(c.currentTime + .15); } catch {} this.src = null; },
  // kind: hi ทัก · yes ถูก · win จบกิจกรรม · aww ปลอบใจ · purr คราง — gap = เว้นจากครั้งก่อนกี่ ms
  async say(kind, el, gap = 0, delay = 0) {
    if (!this.on || performance.now() - this.at < gap) return;
    const was = this.at; this.at = performance.now();
    // ชุดที่มีคลิปท่าแมวจริง: ให้แมวทำท่านั้น แล้วเสียงดังตรงปากในคลิปเอง
    const how = { hi: 'meow', yes: 'joy', win: 'joy', aww: 'oops' }[kind]; if (how && el?.real?.()) { const t = this.turn; await wait(delay); for (let i = 0; i < 20 && el.isConnected && t === this.turn && !calm.matches; i++) { if (el.can(how)) return void el.react(how); await wait(200); } if (!el.isConnected || t !== this.turn) return; delay = 0; }
    if (!this.set[kind]) kind = 'purr'; else { const n = this.set[kind]; let k; do k = kind + (1 + Math.random() * n | 0); while (k === this.last && n > 1); kind = this.last = k; }
    try {
      const c = Sfx.ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (c.state === 'suspended') c.resume(); // ต้องปลุกตอนที่แตะจึงจะมีเสียงบน iPhone
      if (!await Voice.load('cat')) return;
      const buf = this.bufs[kind] ||= await new Promise((ok, no) => c.decodeAudioData(Uint8Array.from(atob(AUDIO['cat-' + kind]), x => x.charCodeAt(0)).buffer, ok, no));
      // เสียงที่ร้องเองรอให้อ่านประโยคจบก่อน ถ้าผู้เรียนแตะไปข้ออื่นแล้วก็ไม่ต้องร้อง
      const turn = this.turn; if (delay) { await wait(delay); for (let i = 0; i < 24 && this.busy(); i++) { await wait(180); if (turn !== this.turn) break; } }
      if (turn !== this.turn || this.busy() || document.hidden || !el?.isConnected) { this.at = was; return; }
      this.hush(); const s = this.src = c.createBufferSource(), g = this.gain = c.createGain(); s.buffer = buf; g.gain.value = kind === 'purr' ? .5 : .62; s.connect(g).connect(c.destination); s.onended = () => { if (this.src === s) this.src = null; }; s.start();
      if (kind !== 'purr') el.speak?.(CATVOICE[kind]);
    } catch {}
  },
  // เสียงตามท่าในคลิป: cat3d.js เรียกตรงเฟรมที่แมวอ้าปาก เลียขน ดมพื้น หรือกระพรวนแกว่ง · called = มีคนแตะหรือตอบข้อ ไม่ใช่แมวทำเอง
  cues: { meow: ['hi', 3, .62], again: ['hi', 3, .5], soft: ['aww', 2, .5], chirp: ['yes', 3, .55], yawn: ['aww2', 0, .42, .78], purr: ['purr', 0, .5], lick: ['lick', 0, .2], sniff: ['sniff', 0, .16], bell: ['bell', 0, .16] }, lastCue: -1e9,
  async cue(name, el, called) {
    if (name === 'chirp' && called === 'oops') name = 'soft'; // ตอบผิด: ร้องเบา ๆ ปลอบใจ
    const [k, n, vol, rate = 1] = this.cues[name] || [], c = Sfx.ctx, now = performance.now(), cry = ['meow', 'soft', 'chirp'].includes(name), again = name === 'again'; if (again && !this.sang) return; if (cry) this.sang = false; if (!k || !this.on || !c || c.state !== 'running' || this.busy() || document.hidden) return;
    if (!called && (cry || el.closest('#play'))) return; if (cry && called !== 'tap' && el.closest('#pal') && now - this.lastCue < 5000) return; if (cry) { this.lastCue = now; this.sang = true; } // again = ปากอ้ารอบสองของคลิปเดียวกัน ดังเฉพาะเมื่อรอบแรกได้ร้อง
    try {
      const buf = await this.load(n ? k + (1 + Math.random() * n | 0) : k); if (!buf || performance.now() - now > 250 || this.busy()) return;
      const s = c.createBufferSource(), g = c.createGain(); s.buffer = buf; s.playbackRate.value = rate * (['lick', 'sniff'].includes(name) ? .92 + Math.random() * .16 : 1); g.gain.value = vol; s.connect(g).connect(c.destination);
      if (!['lick', 'sniff', 'bell'].includes(name)) { this.hush(); this.src = s; this.gain = g; s.onended = () => { if (this.src === s) this.src = null; }; } s.start();
    } catch {}
  },
  async load(kind) { if (!await Voice.load('cat')) return null; const b64 = AUDIO['cat-' + kind]; return this.bufs[kind] ||= await new Promise((ok, no) => Sfx.ctx.decodeAudioData(Uint8Array.from(atob(b64), x => x.charCodeAt(0)).buffer, ok, no)); },
  // ปลุกเสียงตอนแตะครั้งแรก แล้วเตรียมเสียงไว้ก่อน จะได้ตรงจังหวะ
  wake() { if (!this.on || this.woke) return; this.woke = true; try { const c = Sfx.ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (c.state === 'suspended') c.resume(); setTimeout(async () => { for (const k of ['hi1', 'hi2', 'hi3', 'purr', 'lick', 'sniff', 'bell', 'yes1', 'yes2', 'yes3', 'aww1', 'aww2']) await this.load(k); }, 400); } catch {} },
  // แตะแล้วแมวตอบตามจุดที่แตะ เลือกท่าแรกที่ชุดนั้นมีและไม่ซ้ำกับครั้งก่อน เสียงมากับท่าในคลิปเอง
  plays: { head: ['purr', 'meow'], face: ['meow', 'sniff', 'tilt'], belly: ['tilt', 'loaf', 'meow'], paw: ['sniff', 'tilt', 'meow'], tail: ['look', 'tilt', 'meow'], '': ['tilt', 'look', 'meow'] }, did: '',
  // แมวตอบเป็นประโยคอังกฤษสั้น ๆ ระดับ A1 พร้อมคำแปล ให้เข้ากับท่าที่ทำ
  talk: {
    purr: [['So nice!', 'ชื่นใจจัง'], ['That feels good.', 'สบายจังเลย'], ['More, please!', 'ขออีกหน่อยนะ'], ['I like you.', 'ฉันชอบเธอนะ']], meow: [['Hi there!', 'หวัดดีจ้า'], ['Let\'s learn!', 'มาเรียนกันเถอะ'], ['I\'m here!', 'ฉันอยู่นี่'], ['Good to see you!', 'ดีใจที่ได้เจอ']],
    tilt: [['What is it?', 'อะไรเหรอ'], ['Hmm?', 'หืม'], ['Tell me more.', 'เล่าต่อสิ']], look: [['Who is there?', 'ใครอยู่ตรงนั้น'], ['Hey, my tail!', 'นั่นหางฉันนะ']], sniff: [['Smells good!', 'หอมจัง'], ['Is it food?', 'ของกินหรือเปล่า']], loaf: [['I\'m so comfy.', 'นอนสบายจัง'], ['Nap time?', 'งีบกันไหม']],
  },
  bubble(el, how) {
    const set = this.talk[how]; if (!set) return; let k; do k = set[Math.random() * set.length | 0]; while (k === this.line && set.length > 1); this.line = k;
    const pal = el.closest('#pal'); if (pal) return Pal.tell(k[0], k[1]); if (!el.matches('.herop')) return;
    let p = $('.csay', el); if (!p) { p = document.createElement('p'); p.className = 'csay'; p.setAttribute('aria-hidden', 'true'); el.append(p); p.offsetWidth; } p.innerHTML = `<b lang="en">${k[0]}</b>${k[1]}`; p.classList.add('on'); clearTimeout(p.t); p.t = setTimeout(() => p.classList.remove('on'), 2600);
  },
  // หัวใจ ตัวโน้ต และดาว ลอยขึ้นจากจุดที่แตะ
  float(x, y, how, n = 1) {
    if (calm.matches) return; const box = $('#sheet').open ? $('#sheet') : document.body;
    for (let i = 0; i < n; i++) {
      const e = document.createElement('i'), w = 26 + Math.random() * 12, dx = (Math.random() - .5) * 54, r = (Math.random() - .5) * 36; e.className = 'puff'; e.innerHTML = how === 'purr' || how === 'loaf' ? '<img src="img/pet-heart.webp" alt="">' : pic(how === 'meow' ? 'musical-notes' : 'star'); e.style.cssText = `left:${x - w / 2}px;top:${y - w / 2 - 14}px;width:${w}px;height:${w}px`; box.append(e);
      anim(e, { transform: ['translate(0,8px) scale(.3)', `translate(${dx * .4}px,-26px) scale(1.12) rotate(${r * .5}deg)`, `translate(${dx}px,-92px) scale(.9) rotate(${r}deg)`], opacity: [0, 1, 1, 0] }, { duration: 1150, delay: i * 130, fill: 'both', easing: 'cubic-bezier(.25,.7,.4,1)' }).then(() => e.remove());
    }
  },
  pet(el, x, y) {
    const now = performance.now(), at = el.spot?.(x, y) ?? 'head', sleepy = el.dataset.s === 'pajama' || el.dataset.p === 'pajama'; el.press?.(); this.taps = [...this.taps.filter(t => now - t < 2600), now];
    const free = this.plays[at].filter(k => el.can?.(k)), how = at && (sleepy && at === 'head' || this.taps.length > 2) && el.can?.('purr') ? 'purr' : free.find(k => k !== this.did) || free[0]; // แตะรัว ๆ ก็คือเกา ให้คราง
    this.known(); if (!how) { this.bubble(el, 'meow'); if (el.react?.('meow', 'tap')) return; this.say(at === 'head' && this.taps.length > 2 ? 'purr' : 'hi', el, this.src ? 1500 : 0); return this.float(x, y, 'meow'); }
    this.did = how; el.react(how, 'tap'); this.float(x, y, how, 2); this.bubble(el, how);
  },
  // ลูบ: ครางยาวไปจนกว่าจะหยุดลูบ มีหัวใจลอยตามนิ้ว
  stroke(el, x, y) { const now = performance.now(); el.fond?.(); if (now - (this.puffed || 0) > 380) { this.puffed = now; this.float(x, y, 'purr'); } if (!this.stroked) { this.stroked = true; this.did = 'purr'; this.known(); this.bubble(el, 'purr'); } },
  known() { try { localStorage.setItem('nguang.pet', 1); } catch {} $('.csay.tip')?.remove(); },
  // ชวนลูบครั้งแรก: ป้ายเล็ก ๆ ข้างแมวในหน้าวันนี้ หายไปเมื่อแตะแมวแล้ว
  invite(el) { try { if (localStorage.getItem('nguang.pet')) return; } catch { return; } const p = document.createElement('p'); p.className = 'csay tip on'; p.innerHTML = '<b lang="en">Pet me!</b>แตะหรือลูบฉันได้นะ'; el.append(p); },
};
document.addEventListener('pointerdown', () => { Meow.turn++; }, true);
Voice.el.addEventListener('play', () => Meow.hush());
document.addEventListener('visibilitychange', () => document.hidden && Meow.hush());
// นิ้วบนตัวแมว: แตะ = ทักทาย ลากไปมา = ลูบ (ลากขึ้นลงบนมือถือยังเลื่อนหน้าได้ตามปกติ)
let paw = null; const cat4 = e => { const el = e.target.closest?.('b-scene,b-mascot'); return el && !el.closest('.bk,button:not(.herop)') ? el : null; };
document.addEventListener('pointerdown', e => { const el = cat4(e); paw = el && { el, id: e.pointerId, x: e.clientX, y: e.clientY, d: 0 }; Meow.stroked = false; });
document.addEventListener('pointermove', e => { if (!paw || e.pointerId !== paw.id) return; paw.d += Math.hypot(e.clientX - paw.x, e.clientY - paw.y); paw.x = e.clientX; paw.y = e.clientY; if (paw.d > 26 && paw.el.isConnected && (Meow.stroked || paw.el.spot?.(paw.x, paw.y))) Meow.stroke(paw.el, paw.x, paw.y); }, { passive: true });
for (const e of ['pointerup', 'pointercancel']) document.addEventListener(e, () => { paw = null; });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.herop')) { e.preventDefault(); e.target.click(); } });
document.addEventListener('click', e => { const el = cat4(e); if (!el) return; if (Meow.stroked) { Meow.stroked = false; return; } const r = el.getBoundingClientRect(), key = !e.clientX && !e.clientY; Meow.pet(el, key ? r.left + r.width * .57 : e.clientX, key ? r.top + r.height * .3 : e.clientY); });
if (typeof CLIPS === 'object' && Object.values(CLIPS).some(c => c.cue)) for (const e of ['pointerup', 'keydown']) document.addEventListener(e, () => Meow.wake(), true);

const Pal = {
  el: null, timer: 0,
  run: 0, // ตอบถูกติดกันกี่ข้อ
  yes: [['Great!', 'เก่งมาก'], ['That\'s right!', 'ถูกต้อง'], ['Well done!', 'เยี่ยมเลย'], ['Yes!', 'ใช่เลย']], no: [['It\'s okay.', 'ไม่เป็นไรนะ'], ['So close!', 'เกือบแล้ว'], ['Try again!', 'ลองใหม่ได้เสมอ'], ['Take your time.', 'ค่อย ๆ คิดนะ']],
  mount(play, stage, fit, alive) {
    const el = document.createElement('div'); el.id = 'pal'; el.className = 'off'; el.innerHTML = `${mascot('', fit)}<p aria-hidden="true"></p>`;
    play.append(el); this.el = el;
    // ที่ว่าง = ความสูงของเวทีลบเนื้อหา ถ้าเนื้อหาจัดกึ่งกลางอยู่ จะดันขึ้นให้แมวยืนข้างล่างได้
    let job = 0; const fitIn = () => {
      job = 0; if (!alive() || !el.isConnected) return;
      stage.style.paddingBottom = '';
      const kids = [...stage.children].filter(e => e.offsetParent && getComputedStyle(e).position !== 'absolute').map(e => e.getBoundingClientRect()), box = stage.getBoundingClientRect(), pad = getComputedStyle(stage);
      const busy = !kids.length || $('.mascot', stage) || $('#dock', play) || !stage.offsetParent || stage.scrollHeight > stage.clientHeight + 2;
      const room = busy ? 0 : box.height - parseFloat(pad.paddingTop) - (Math.max(...kids.map(k => k.bottom)) - Math.min(...kids.map(k => k.top))) - 22, w = Math.min(190, room / 1.14);
      el.classList.toggle('off', w < 64); if (w < 64) return;
      el.style.setProperty('--w', w + 'px'); stage.style.paddingBottom = w * 1.14 + 12 + 'px';
    };
    const ask = () => job ||= requestAnimationFrame(fitIn);
    const mo = new MutationObserver(ask), ro = new ResizeObserver(ask); mo.observe(stage, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class'] }); ro.observe(play); ask();
    return () => { mo.disconnect(); ro.disconnect(); stage.style.paddingBottom = ''; el.remove(); if (this.el === el) this.el = null; };
  },
  act(how) {
    const m = this.el && !this.el.classList.contains('off') && $('.mascot', this.el); if (!m) return false;
    this.said = m.react?.(how); if (!m.classList.contains('live')) anim(m, { transform: how === 'joy' ? ['none', 'translateY(-14px)', 'none'] : ['none', 'rotate(-5deg)', 'none'] }, 420); return true;
  },
  react(ok) {
    this.run = ok ? this.run + 1 : 0; if (!this.act(ok ? this.run % 3 === 0 && $('.mascot', this.el || document)?.can?.('purr') ? 'purr' : 'joy' : 'oops')) return; // ถูกทุกสามข้อติดกัน หลับตาครางดีใจ
    if (!this.said) Meow.say(ok ? 'yes' : 'aww', $('.mascot', this.el), 5000, 320); // เว้นช่วงไว้ไม่ให้ร้องทุกข้อ
    const set = ok ? this.yes : this.no; this.tell(...set[Math.random() * set.length | 0]);
    if (ok) { const r = $('.mascot', this.el).getBoundingClientRect(); Meow.float(r.left + r.width * .6, r.top + r.height * .25, this.run > 2 ? 'purr' : 'meow', this.run > 2 ? 3 : 1); }
  },
  tell(en, th) { const p = $('p', this.el); p.innerHTML = `<b lang="en">${en}</b>${th}`; p.classList.add('on'); clearTimeout(this.timer); this.timer = setTimeout(() => p.classList.remove('on'), 1900); },
};
for (const k of ['good', 'bad']) { const f = Sfx[k]; Sfx[k] = function (...a) { f.apply(this, a); Pal.react(k === 'good'); }; }
