// น้องเหมียว 3D: ยกภาพต้นฉบับเป็นตาข่ายที่มีความลึกจริง แล้วหันหัว หายใจ กะพริบตา โบกมือ และมองตามเมาส์หรือนิ้ว
// ชุดที่มีคลิปใน js/clips.js จะเล่นคลิปที่ขยับจริงแทนตาข่าย ตาข่ายเป็นตัวสำรองเมื่อเครื่องไม่ยอมเล่นวิดีโอ
// ใช้ WebGL2 ผืนเดียวร่วมกันทุกตัวในหน้า แล้ววาดลง canvas ของแต่ละตัว ถ้าเครื่องไม่รองรับจะเห็นภาพเดิม
const Cat3D = (() => {
  // ชุดที่ ChatGPT วาดเพิ่มกับฉากหลังของแต่ละชุด (ตรงกับ BG ใน tools/build-cat3d.py) และตำแหน่งเท้ากับขนาดของแมวในฉาก
  const FITS = { wave: 'beach', read: 'library', crown: 'island', music: 'music', explorer: 'jungle', scholar: 'class', detective: 'class', pajama: 'bedroom', rain: 'jungle', swim: 'beach', pilot: 'clouds', party: 'clouds' }, FOOT = [400, 426], SIZE = .8;
  const packs = {}, live = new Set(), VS = `#version 300 es
  precision highp float; in vec2 a; in vec4 m; uniform vec4 box, view; uniform vec3 head; uniform vec2 neck, arm, tail, foot; uniform vec4 mv; uniform vec4 body; uniform vec2 arm2; uniform vec4 fl[4], fw, fk, bell, mw; uniform float bgOn, layer; out vec2 uv, px;
  vec2 rot(vec2 p, float r) { float c = cos(r), s = sin(r); return vec2(p.x * c - p.y * s, p.x * s + p.y * c); }
  void main() {
    uv = a; px = box.xy + a * box.zw; vec2 p = px; float z = m.x * 141.7 - 20., hw = layer < .5 ? m.y : 0., aw = layer > .5 && layer < 1.5 ? m.z : 0., tw = layer > 1.5 ? m.w : 0.; z = mix(mix(z, 34., aw), 0., tw);
    if (bgOn > .5) { gl_Position = vec4(p.x / view.z * 2. - 1., 1. - p.y / view.w * 2., 0., 1.); return; }
    bool left = p.x < (arm.x + arm2.x) * .5; vec2 sh = left ? arm2 : arm; p = sh + rot(p - sh, (left ? mw.x : mv.x) * aw);
    p = tail + rot(p - tail, mv.y * tw + mv.w * tw * tw); p.x += tw * mv.z;
    // หู พู่ ผ้าพันคอ และกระดิ่ง แกว่งรอบโคนของตัวเอง ปลายไปมากกว่าโคน
    if (layer < .5) {
      for (int i = 0; i < 4; i++) if (fw[i] > 0.) { vec2 ax = fl[i].zw - fl[i].xy, q = p - fl[i].xy; float n = length(ax), t = dot(q, ax) / (n * n), side = abs(q.x * ax.y - q.y * ax.x) / n; p = fl[i].xy + rot(q, fk[i] * smoothstep(0., 1.1, t) * (1. - smoothstep(fw[i] * .75, fw[i] * 1.35, side))); }
      vec2 q = px - bell.xy; float n = 1. - smoothstep(bell.z * .55, bell.z * 1.25, length(q)); p += n * (rot(q + vec2(0., bell.z), bell.w) - q - vec2(0., bell.z));
    }
    // หัว: เอียง แล้วก้มเงย แล้วหัน รอบคอ
    vec3 h = vec3(rot(p - neck, head.z * hw), z); float py = head.y * hw, yw = head.x * hw, hy = h.y + 70.;
    h = vec3(h.x, hy * cos(py) - h.z * sin(py) - 70., hy * sin(py) + h.z * cos(py)); h = vec3(h.x * cos(yw) + h.z * sin(yw), h.y, h.z * cos(yw) - h.x * sin(yw)); h.x += yw * 20.; p = neck + h.xy; z = h.z;
    // ทั้งตัว: อกพองตามลมหายใจ บิดตัว ยืดหด เอียง และลอย โดยยึดเท้าไว้
    vec2 b = p - foot; float up = clamp(-b.y / 220., 0., 1.), chest = sin(3.1416 * clamp(-b.y / 215., 0., 1.)); b.x *= 1. + mw.y * chest * (1. - hw); b.x = b.x * cos(body.w * up) + z * sin(body.w * up); b = rot(b * vec2(1. - body.x * .6, 1. + body.x), body.y); b.y -= body.z + mw.z * up * 100.; p = foot + b;
    float d = 1000. / (1000. - z); vec2 c = foot + vec2(0., -170.); p = c + (p - c) * mix(1., d / 1.03, up);
    p = (p - view.xy) / view.zw; gl_Position = vec4(p.x * 2. - 1., 1. - p.y * 2., 0., 1.);
  }`, FS = `#version 300 es
  precision highp float; in vec2 uv, px; uniform sampler2D t0, t1, t2; uniform vec4 e0, e1, lidBox, box; uniform vec2 er, gaze; uniform float lid, bgOn, layer, k; uniform vec4 shade; uniform float dark; out vec4 o;
  vec2 turn(vec2 q, float r) { float c = cos(r), s = sin(r); return vec2(q.x * c + q.y * s, q.y * c - q.x * s); }
  float eye(vec4 e, float r) { return length(turn(px - e.xy, r) / e.zw); }
  void main() {
    if (bgOn > .5) { o = texture(t0, uv); vec2 q = (px - shade.xy) / shade.zw; float s = dot(q, q); o.rgb *= 1. - dark * (exp(-s) + .55 * exp(-s * 5.)); return; }
    vec3 part = texture(t2, uv).rgb; float mul = layer < .5 ? part.r : layer < 1.5 ? part.g : part.b;
    float a = eye(e0, er.x), b = eye(e1, er.y); vec2 off = gaze * ((1. - smoothstep(.45, .93, a)) * e0.zw + (1. - smoothstep(.45, .93, b)) * e1.zw);
    o = texture(t0, uv - off / box.zw);
    // เปลือกตาบนกับล่างเลื่อนมาบรรจบกันที่เส้นตายิ้ม เส้นตามีเส้นเดียวและอยู่ที่ขอบเปลือกตาเสมอ
    if (lid > 0. && layer < .5 && min(a, b) < 1.4) {
      vec4 e = a < b ? e0 : e1; vec2 q = turn(px - e.xy, er.x - .244), R = e.zw * 1.17; float u = q.x / (e.z * .8), hh = e.w * .52, arc = (u * u - .5) * hh + 4. * k, dome = R.y * sqrt(max(0., 1. - q.x * q.x / (R.x * R.x)));
      float top = mix(-dome, arc, lid), low = mix(dome, arc, lid * lid), slope = mix(q.x * R.y / (R.x * sqrt(max(1., R.x * R.x - q.x * q.x))), 2. * u * hh / (e.z * .8), lid), n = 1. / sqrt(1. + slope * slope), w = .9 * k;
      float open = smoothstep(-w, w, (q.y - top) * n) * smoothstep(-w, w, (low - q.y) * n), edge = 1. - smoothstep(1.17, 1.29, min(a, b)); vec4 s = texture(t1, (px - lidBox.xy) / lidBox.zw); s *= edge * (1. - open) * mix(1., smoothstep(.1, .9, lid), smoothstep(1.05, 1.18, min(a, b))); o = o * (1. - s.a) + s;
      float reach = abs(q.x) / (e.z * mix(.92, .84, lid)), d = (q.y - top) * n, half_ = k * (1.1 + mix(.5, 1.7, lid) * (1. - min(u * u, 1.))) * sqrt(max(0., 1. - pow(reach, 4.))), on = smoothstep(.22, .42, lid) * o.a;
      float glow = exp(-pow((d + 5.5 * k) / (3.2 * k), 2.)) * .3 * lid * (1. - smoothstep(.7, 1.05, reach)); o.rgb = mix(o.rgb, vec3(.80, .62, .52) * o.a, glow * o.a);
      o.rgb = mix(o.rgb, vec3(.045, .02, .02) * o.a, on * (1. - smoothstep(half_ - .7 * k, half_ + .7 * k, abs(d))) * step(reach, 1.));
    }
    o *= mul;
  }`;
  let gl, prog, U, cv, idx, raf = 0, last = 0, losses = 0, slow = 16, tick = 0, ptr = { x: 0, y: 0, t: -1e9 };
  const rad = d => d * Math.PI / 180, mix = (a, b, k) => a + (b - a) * k, S = Math.sin;
  function start() {
    if (gl !== undefined) return gl;
    if (cv) cv.width = cv.height = 0;
    cv = document.createElement('canvas'); gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: 'low-power' });
    if (!gl) return gl = null;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(prog, 0, 'a'); gl.bindAttribLocation(prog, 1, 'm'); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn('cat3d', gl.getProgramInfoLog(prog)); return gl = null; }
    gl.useProgram(prog); U = new Proxy({}, { get: (o, k) => k in o ? o[k] : o[k] = gl.getUniformLocation(prog, k) });
    gl.uniform1i(U.t0, 0); gl.uniform1i(U.t1, 1); gl.uniform1i(U.t2, 2); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    cv.addEventListener('webglcontextlost', () => { // มือถือคืนหน่วยความจำตอนพับแอป: กลับไปใช้ภาพนิ่งก่อน แล้วสร้างใหม่ทั้งชุด
      const els = $$('b-mascot,b-scene').filter(e => e.cat); for (const e of els) { e.cat.fail(); e.cat = null; }
      for (const k in packs) delete packs[k]; idx = 0; fp = null; probe = null; gl = ++losses > 4 ? null : undefined; if (gl !== null) setTimeout(() => els.forEach(e => e.isConnected && e.connectedCallback()), 600);
    });
    const see = e => { ptr = { x: e.clientX, y: e.clientY, t: performance.now(), mouse: e.pointerType === 'mouse' }; };
    addEventListener('pointermove', see, { passive: true }); addEventListener('pointerdown', e => { see(e); for (const c of live) if (c.stuck) { c.stuck = 0; const R = c.show.at(-1)?.R || c.reels.idle; if (R) spin(c, R); } }, { passive: true });
    document.addEventListener('visibilitychange', () => run());
    return gl;
  }
  const tex = src => new Promise((ok, no) => {
    const i = new Image(); i.onerror = no; i.onload = () => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.generateMipmap(gl.TEXTURE_2D);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); ok(t);
    }; i.src = src;
  });
  const need = name => packs[name] ||= new Promise((ok, no) => { const s = document.createElement('script'); need[name] = ok; s.src = `js/cat-${name}.js`; s.onerror = () => { delete packs[name]; s.remove(); no(); }; document.head.append(s); }).then(async d => {
    if (!d.cat) return { ...d, scene: () => d.bgt ||= tex(d.bg) };
    const n = d.n, v = gl.createVertexArray(), pos = new Float32Array(n * n * 2), m = Uint8Array.from(atob(d.mesh), c => c.charCodeAt(0));
    for (let i = 0; i < n * n; i++) { pos[i * 2] = i % n / (n - 1); pos[i * 2 + 1] = (i / n | 0) / (n - 1); }
    if (!idx) { const q = []; for (let y = 0; y < n - 1; y++) for (let x = 0; x < n - 1; x++) { const a = y * n + x; q.push(a, a + 1, a + n, a + 1, a + n + 1, a + n); } idx = new Uint16Array(q); }
    gl.bindVertexArray(v); const buf = (t, data) => { gl.bindBuffer(t, gl.createBuffer()); gl.bufferData(t, data, gl.STATIC_DRAW); };
    buf(gl.ARRAY_BUFFER, pos); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    buf(gl.ARRAY_BUFFER, m); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.UNSIGNED_BYTE, true, 0, 0); buf(gl.ELEMENT_ARRAY_BUFFER, idx); gl.bindVertexArray(null);
    const [cat, shut, part] = await Promise.all([tex(d.cat), tex(d.shut), tex(d.part)]); return { ...d, v, cat, shut, part, scene: () => d.bgt ||= tex(d.bg) };
  });

  /* คลิป: ครึ่งบนเป็นสี ครึ่งล่างเป็นความทึบ ทุกท่าเริ่มและจบที่ภาพเดียวกัน จึงสลับท่าด้วยการกลืนภาพสั้น ๆ
     กันภาพวูบ: ท่าใหม่เล่นรออยู่ข้างหลังจนมีภาพจริงก่อน ท่าเดิมค้างไว้เต็มตัวจนท่าใหม่ทับสนิท แล้วจึงเอาออก */
  const films = {}, rolls = {}, got = {}, FVS = `#version 300 es
  in vec2 a; uniform vec4 box, view; uniform vec4 mv; uniform vec2 give; out vec2 uv; void main() { uv = a; vec2 p = box.xy + a * box.zw; p.y -= mv.x; vec2 q = (p - mv.zy) * mv.w; p = mv.zy + vec2(q.x * (1. - give.x * .7) - q.y * give.y, q.y * (1. + give.x)); p -= view.xy; gl_Position = vec4(p.x / view.z * 2. - 1., 1. - p.y / view.w * 2., 0., 1.); }`, FFS = `#version 300 es
  precision highp float; in vec2 uv; uniform sampler2D t0; uniform float h, k; out vec4 o; void main() { float e = 1.5 / h; vec3 c = texture(t0, vec2(uv.x, min(uv.y * .5, .5 - e))).rgb; float a = smoothstep(.05, .95, texture(t0, vec2(uv.x, max(.5 + uv.y * .5, .5 + e))).g) * k; o = vec4(c * a, a); }`;
  let fp, FU, quad, nook;
  const fetchReel = f => rolls[f] ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = `js/clip-${f}.js`; s.onload = ok; s.onerror = () => { delete rolls[f]; s.remove(); no(); }; document.head.append(s); });
  const reel = name => films[name] ||= fetchReel(CLIPS[name].file).then(() => { const b = got[name]; delete got[name]; const t = atob(b), u = new Uint8Array(t.length); for (let i = 0; i < u.length; i++) u[i] = t.charCodeAt(i); return URL.createObjectURL(new Blob([u], { type: 'video/mp4' })); }).catch(e => { delete films[name]; throw e; });
  function shoot() { // ตัววาดคลิป สร้างครั้งเดียวต่อหนึ่ง WebGL
    if (fp) return; const p = gl.createProgram();
    for (const [k, src] of [[gl.VERTEX_SHADER, FVS], [gl.FRAGMENT_SHADER, FFS]]) { const x = gl.createShader(k); gl.shaderSource(x, src); gl.compileShader(x); gl.attachShader(p, x); }
    gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); fp = { p }; FU = Object.fromEntries(['box', 'view', 'mv', 'give', 'h', 'k'].map(n => [n, gl.getUniformLocation(p, n)]));
    quad = gl.createVertexArray(); gl.bindVertexArray(quad); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
  }
  const has = (c, k) => typeof CLIPS === 'object' && CLIPS[c.set + '-' + k];
  // ท่าของแมวจริง: ว่างอยู่ก็ก้มดม หมอบ หรือหลับตาพริ้ม สลับกับมองรอบตัว ส่วนท่าที่มีคนเรียก (joy ดีใจ · oops ปลอบ · meow ร้อง · purr คราง) แปลงเป็นชื่อคลิปที่นี่
  const TREAT = ['sniff', 'loaf', 'purr', 'look'], WIDE = ['sniff', 'loaf', 'look'], /* ท่ากว้างหรือหันไกล ไม่ทำในที่แคบ เพราะหางจะทับข้อความหรือล้นตะกร้าบอลลูน */ real = c => !!has(c, 'meow'), glad = () => 'meow';
  const act = (c, how) => how === 'joy' ? 'meow' : how === 'oops' ? 'tilt' : how;
  const treat = c => { const a = TREAT.filter(k => k !== c.did && !(c.tight && WIDE.includes(k)) && has(c, k) && c.reels[k]?.ok); return a.length && c.rest++ > 0 && Math.random() < .7 ? (c.rest = 0, c.did = a[Math.random() * a.length | 0]) : 'idle'; };
  // ม้วนคลิปของแมวหนึ่งตัว: วิดีโอต้องอยู่ในหน้าจึงจะเล่นบน iPhone ได้ เลยซ่อนไว้จุดเล็ก ๆ มุมจอ
  function roll(c, k) {
    if (c.reels[k]) return c.reels[k]; const R = c.reels[k] = { k, m: has(c, k), v: null, t: null, ok: false, fresh: false };
    reel(c.set + '-' + k).then(url => {
      if (!live.has(c)) return; if (!nook) { nook = document.createElement('div'); nook.className = 'reels'; nook.setAttribute('aria-hidden', 'true'); document.body.append(nook); }
      const v = R.v = document.createElement('video'); v.muted = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.disableRemotePlayback = true; v.tabIndex = -1; v.preload = 'auto'; v.loop = k === 'walk' || k === 'idle' && !real(c);
      v.onloadeddata = () => { R.ok = R.fresh = true; }; v.onended = () => { R.over = true; };
      if (v.requestVideoFrameCallback) { const f = (n, d) => { R.fresh = true; R.at = Math.round(d.mediaTime * R.m.fps); if (!v.paused && R.at < 14) R.live = true; v.requestVideoFrameCallback(f); }; v.requestVideoFrameCallback(f); } else v.ontimeupdate = v.onseeked = null, R.poll = true;
      v.src = url; nook.append(v); v.load();
    }, () => { R.bad = true; }); return R;
  }
  const spin = (c, R) => { if (!R.v || !R.v.paused || R.over) return; R.v.play().then(() => { c.stuck = 0; }, e => { if (e.name === 'NotAllowedError') c.stuck = performance.now(); }); };
  const stop = c => { for (const k in c.reels || {}) { const { v, t } = c.reels[k]; if (v) { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); } if (t && gl) gl.deleteTexture(t); } c.reels = {}; c.show = []; c.next = null; };
  // ภาพแรกของวิดีโอบน iPhone อาจยังว่างอยู่แม้เครื่องบอกว่าพร้อม จึงดูแถวกลางของครึ่งความทึบก่อนว่ามีตัวแมวจริง (ดูทั้งแถว เพราะท่าหมอบแมวไม่ได้เริ่มที่กลางกรอบ)
  let eye; const solid = v => { eye ||= Object.assign(document.createElement('canvas'), { width: 8, height: 16 }).getContext('2d', { willReadFrequently: true }); try { eye.drawImage(v, 0, 0, 8, 16); return eye.getImageData(0, 12, 8, 2).data.some((x, i) => i % 4 === 1 && x > 60); } catch { return true; } };
  const set = R => R.good ||= (R.live || R.poll && !R.v.seeking && R.v.currentTime > .02) && R.v.readyState > 1 && !R.v.seeking && solid(R.v);
  function begin(c, k, called) { const R = c.reels[k]; Object.assign(R, { live: false, good: false, over: false, heard: -1, called }); R.v.playbackRate = 1; if (R.v.currentTime > .02) R.v.currentTime = 0; c.next = { R, at: performance.now() }; c.rush = 0; spin(c, R); }
  // เลือกว่าตอนนี้ควรเล่นท่าไหน คืนค่ารายการคลิปที่ต้องวาดพร้อมน้ำหนัก หรือ null ถ้ายังไม่มีอะไรให้เล่น
  function cue(c, now) {
    if (!has(c, 'idle') || calm.matches) return null; const idle = roll(c, 'idle'); if (idle.bad || c.dud) return null;
    if (c.stuck) return c.show; // เครื่องยังไม่ยอมเล่น (โหมดประหยัดแบต): ค้างภาพเดิมไว้จนกว่าจะแตะจอ
    if (!c.show.length) {
// เริ่มครั้งแรก: รอจนวิดีโอมีภาพจริง ย้อนไปหยุดที่เฟรมแรก ซึ่งตรงกับภาพนิ่ง img/cat-*.webp กับ img/fit-*.webp ทุกจุด แล้วค่อยให้ขยับ ระหว่างรอเห็นภาพนิ่ง
      const v = idle.v; if (!c.prime) { if (v) spin(c, idle); if (!idle.ok || !set(idle)) { if (v && (c.tries = (c.tries || 0) + 1) > 500) c.dud = true; return c.dud ? null : []; } v.pause(); v.currentTime = 0; idle.fresh = false; c.prime = now; return []; }
      if ((v.seeking || !idle.fresh && !idle.poll) && now - c.prime < 800) return [];
      c.show = [{ R: idle, from: now }]; c.first = now; ['meow', 'walk', 'tilt', ...TREAT].filter(k => has(c, k) && !(c.tight && WIDE.includes(k)) && (k !== 'walk' || c.mood === 'walk')).forEach((k, i) => setTimeout(() => live.has(c) && roll(c, k), 300 + i * 900));
    }
    const top = c.show.at(-1), T = top.R, can = k => has(c, k) && roll(c, k).ok, joy = glad(c), nx = c.next;
    if (nx) { // ท่าใหม่เล่นรออยู่ พอมีภาพจริงแล้วจึงกลืนเข้าไป
      if (set(nx.R)) { if (T.k !== 'walk') T.v.pause(); c.show = c.show.filter(x => x.R !== nx.R); c.show.push({ R: nx.R, from: now }); c.next = null; }
      else if (now - nx.at > 1500) { nx.R.v.pause(); c.next = null; } else spin(c, nx.R);
    } else if (c.ask) {
      // ท่าที่ขยับมากอยู่ รีบกลับท่าตั้งต้นก่อน ภาพสองท่าจะได้ไม่ซ้อนกัน: ท่อนหลังของคลิปคือท่อนแรกเล่นย้อน จึงไปต่อที่จุดเดียวกันของขากลับแล้วเร่งพอดูทัน
      const v = T.v, F = T.m.fps, E = T.m.ends, at = v.currentTime * F, e = E.findIndex(x => at < x), A = e > 0 ? E[e - 1] : 0, D = (E[e] ?? E.at(-1) ?? 0) - A, i = at - A;
      const rest = T.k === 'idle' && T.m.calm, free = rest && rest.some(([a, b]) => at >= a && at < b);
      if (!can(c.ask) || c.ask === T.k && !T.over && !c.rush) c.ask = '';
      else if (rest && !free && !T.over) { if (!c.rush) { c.rush = now; T.heard = 1e9; c.stopAt = 1e9; if (at > 32 && at < 47) v.currentTime = (96 - at) / F; v.playbackRate = 2; } } // หัวยังอยู่ไกลท่าตั้งต้นหรือกำลังหลับตา: รอให้กลับมาก่อนครึ่งวินาที ภาพสองท่าจะได้ไม่ซ้อนกัน
      else if (T.over || T.k === 'walk' || T.k === 'idle' || !v.seeking && (i < 4 || at > (c.rush ? c.stopAt : A + D) - 5)) { begin(c, c.ask, true); if (c.ask === joy) c.sung = true; c.ask = ''; }
      else if (!c.rush) { c.rush = now; T.heard = 1e9; c.stopAt = A + D; if (i < D / 2) v.currentTime = (A + D - 4 - i) / F; v.playbackRate = 2.2; }
    } else if (T.over || T.v.loop) {
      let called = false, want = T.k; const fond = now - c.petted < 700 && can('purr');
      if (fond) { want = 'purr'; called = true; } else if (c.then && T.over && can(c.then)) { want = c.then; c.then = ''; called = true; }
      else if (c.mood === 'walk' && can('walk')) want = 'walk'; else if (c.mood === 'cheer' && !c.sung && can(joy)) { want = joy; called = c.sung = true; } else if (T.over || T.k === 'walk') want = T.k === 'idle' ? treat(c) : 'idle';
      if (want !== T.k) begin(c, want, called); else if (T.over) { T.over = false; T.heard = -1; T.called = called; T.v.playbackRate = 1; T.v.currentTime = 0; } // มองรอบตัวหรือครางต่ออีกรอบ
    }
    const N = c.show.at(-1).R; if (N.m.cue && !c.rush && !N.v.seeking) { const n = N.v.currentTime * N.m.fps; for (const [f, s] of N.m.cue) if (f > (N.heard ?? -1) && f <= n) typeof Meow === 'object' && Meow.cue(s, c.el, N.called && (c.by || true)); N.heard = Math.max(n, N.heard ?? -1); } // เสียงดังตรงเฟรมที่ทำท่านั้น
    if (N === c.show.at(-1).R && !(c.next && N.over)) spin(c, N);
    while (c.show.length > 1 && now - c.show[1].from > 280) { const { R } = c.show.shift(); R.v.pause(); R.v.playbackRate = 1; R.over = false; R.v.currentTime = 0; } return c.show;
  }
  // บน iPhone ภาพแรกที่ส่งเข้าการ์ดจออาจยังว่าง จึงอ่านแถวกลางของครึ่งความทึบกลับมาดูก่อนใช้
  let probe; const inked = (t, w, h) => { probe ||= gl.createFramebuffer(); const q = new Uint8Array(w * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, probe); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) gl.readPixels(0, h * .77 | 0, w, 1, gl.RGBA, gl.UNSIGNED_BYTE, q); else q[1] = 255; gl.bindFramebuffer(gl.FRAMEBUFFER, null); return q.some((x, i) => i % 4 === 1 && x > 60); };
  function screen(c, show, now) {
    shoot(); gl.useProgram(fp.p); gl.bindVertexArray(quad); gl.uniform4f(FU.view, ...c.view); gl.activeTexture(gl.TEXTURE0);
    const G = c.give, j = now - c.jump, up = j < 930 ? hop(j / 930, 26)[0] : 0, [fx, fy] = c.d.foot, q = c.out.getBoundingClientRect(), py = c.bg ? parseFloat(getComputedStyle(c.out).objectPosition.split(' ')[1]) / 100 : 0, roof = c.view[1] + (c.view[3] - Math.min(c.view[3], c.view[2] * q.height / q.width)) * py + 8; let first = true;
    for (const { R, from } of show) {
      const v = R.v, [x0, y0, x1, y1] = R.m.box; if (!R.t) { R.t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, R.t); for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x); R.fresh = true; } else gl.bindTexture(gl.TEXTURE_2D, R.t);
      if ((R.fresh || R.poll) && v.readyState > 1 && !v.seeking) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v); gl.generateMipmap(gl.TEXTURE_2D); R.fresh = false; R.has = true; R.n = R.poll || R.at === undefined ? Math.round(v.currentTime * R.m.fps) : R.at; if (!R.sure) { R.sure = inked(R.t, v.videoWidth, v.videoHeight); if (!R.sure) { R.has = false; R.fresh = true; } } } if (!R.has && show.length > 1 && R === show[1].R) show[1].from = now; // ภาพยังไม่มา ท่าเดิมห้ามจาง
      if (!R.has) continue;
      gl.uniform4f(FU.box, x0, y0, x1 - x0, y1 - y0); const n = R.n, top = (R.m.top[Math.min(n, R.m.top.length - 1)] ?? 0) - up, low = Math.min(Math.max(0, roof - top), (R.m.lift[n] || 0) + up); // หัวจะพ้นกรอบ: กระโดดให้เตี้ยลงก่อน ถ้ายังไม่พอจึงย่อตัวเล็กน้อย
      gl.uniform4f(FU.mv, up - low, fy, fx, Math.min(1, (fy - roof) / (fy - top - low))); gl.uniform1f(FU.h, v.videoHeight); gl.uniform2f(FU.give, G.sq, G.lean); gl.uniform1f(FU.k, first ? show.length > 1 ? 1 - soft((now - show[1].from - 150) / 110) : 1 : soft((now - from) / 150)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); first = false;
    }
    gl.useProgram(prog); return !first;
  }

  // แมวมองไปรอบ ๆ เอง: ตาไปถึงก่อน หัวออกตัวช้า เร่ง แล้วค่อย ๆ หยุด จากนั้นนิ่งมองอยู่พักหนึ่ง
  const rnd = (a, b) => a + (b - a) * Math.random(), soft = x => (x = Math.max(0, Math.min(1, x)), x * x * (3 - 2 * x)), glide = x => (x = Math.max(0, Math.min(1, x)), x * x * x * (10 + x * (6 * x - 15)));
  function look(c, t) {
    const a = c.a, slow = c.mood === 'pajama' ? 1.7 : 1, u = glide((t - a.t0 - .09) / a.dur), at = i => a.from[i] + (a.to[i] - a.from[i]) * u;
    if (t > a.next) {
      const now = [at(0), at(1), at(2)], home = a.aside || Math.random() < .3, y = home ? rnd(-2, 1.5) : Math.random() < .6 ? rnd(-8, -4.5) : rnd(3, 5.5), far = Math.abs(y - now[0]);
      Object.assign(a, { from: now, to: [y, home ? rnd(-1, 1) : rnd(-2.5, 2.5), home ? rnd(-2.5, 2.5) : y * .5 + rnd(-2, 2)], aside: !home, t0: t, dur: (.5 + far * .045) * slow, next: t + (home ? rnd(2.8, 5.5) : rnd(1.6, 3)) * slow, far });
      if (far > 5 && Math.random() < .6) c.blink = Math.min(c.blink, t + .05); return look(c, t);
    }
    if (t > a.tiny) { a.eye = [rnd(-.025, .025), rnd(-.02, .02)]; a.tiny = t + rnd(.5, 1.7); }
    const mid = Math.sin(Math.PI * Math.min(1, Math.max(0, (t - a.t0 - .09) / a.dur))); return { yaw: at(0), pitch: at(1) + a.far * .22 * mid * mid, tilt: at(2), aside: a.aside, goal: a.to, eye: a.eye };
  }
  // กระโดดหนึ่งครั้ง: ย่อตัว ลอยขึ้นเป็นเส้นโค้ง แล้วยุบตัวตอนลงพื้น คืนค่า [ลอย, ยืดหด]
  const hop = (u, high) => u < .16 ? [0, -.075 * soft(u / .16)] : u < .56 ? [high * 4 * (u - .16) / .4 * (.56 - u) / .4, .05 * Math.cos(Math.PI * (u - .16) / .4)] : [0, -.07 * Math.exp(-(u - .56) * 9) * Math.cos((u - .56) * 13)];
  // เป้าหมายของท่าทางในแต่ละเสี้ยววินาที: หน่วยองศา ยกเว้น lid 0-1 และ lift เป็นพิกเซลของภาพ
  function pose(c, t) {
    const a = look(c, t), M = c.mood, sleepy = M === 'pajama', br = t * (sleepy ? 1.5 : 2.3);
    const o = { yaw: a.yaw + .5 * S(t * .7), pitch: a.pitch - .7 * S(br - .3), roll: a.tilt + .6 * S(t * .8 + 1.2), goal: a.goal, eye: a.eye, arm: 2.5 * S(br - .6), arm2: 2.5 * S(br - .9), tail: 6 * S(t * 1.4) + 2.5 * S(t * 2.7), tip: 11 * S(t * 1.4 - 1.1) + 4 * S(t * 2.7 - 1.3), air: S(br), sq: 0, lean: .9 * S(t * .55), lift: 0, lid: 0, wind: 0 };
    o.roll -= o.lean * .8;
    if (M === 'music') { const b = t * 3.6; o.roll += 6 * S(b); o.lean += 1.6 * S(b - .5); o.pitch += 2.5 - 2.5 * Math.cos(b * 2 - .4); o.sq -= .014 * Math.cos(b * 2); o.tail += 7 * S(b - .6); o.tip += 8 * S(b - 1.5); }
    if (M === 'read') { const u = t % 9, down = u < 6.2; o.pitch = (down ? 7 : -2) + 1.5 * S(t); o.yaw = down ? 7 * S(t * 1.05) : a.yaw * .6; o.look = down ? [.13 * S(t * 2.1), .2] : null; }
    if (sleepy) { const u = t % 13, nod = soft((u - 6) / 3.4) * (1 - soft((u - 10.2) / .35)); o.pitch += 9 * nod; o.roll += 5 * nod; o.lid = nod; o.yaw *= .6 * (1 - nod); if (u > 10.4 && u < 12.2) { const y = Math.sin(Math.PI * (u - 10.4) / 1.8) ** 2; o.lid = Math.max(o.lid, .75 * y); o.pitch -= 5 * y; } o.tail *= .5; o.tip *= .6; o.air *= 1.5; }
    const W = c.w.walk; if (W > .001) { const h = .5 - .5 * Math.cos(t * 15.6); o.lift = mix(o.lift, 24 * h, W); o.sq = mix(o.sq, -.045 + .09 * h, W); o.arm = mix(o.arm, -7 + 13 * h, W); o.lean += 3 * S(t * 7.8) * W; o.yaw = mix(o.yaw, 4, W); o.pitch = mix(o.pitch, 0, W); }
    const j = c.w.cheer; if (j > .001) { const [up, sq] = hop(M === 'cheer' ? t % .95 : (t - c.joy) % .95, 34); o.lift = mix(o.lift, up, j); o.sq = mix(o.sq, sq, j); o.arm = mix(o.arm, 13 * S(t * 11), j); o.arm2 = mix(o.arm2, 13 * S(t * 11 + .6), j); o.roll = mix(o.roll, 5 * S(t * 3.3), j); o.yaw = mix(o.yaw, 0, j); o.pitch = mix(o.pitch, -3, j); o.goal = null; if (M !== 'cheer' || t % 3 > .6 && t % 3 < 1.7) o.shut = 1; }
    const y = t - c.oops; if (y > 0 && y < 2.1) { const e = soft(y / .28) * soft((2.1 - y) / .5), up = soft((y - .95) / .4); o.roll = mix(o.roll, -9 + 3 * up, e); o.pitch = mix(o.pitch, 7 - 10 * up, e); o.yaw = mix(o.yaw, 2, e); o.lid = Math.max(o.lid, .30 * e * (1 - up)); o.droop = e * (1 - up); o.lean += 1.5 * e; o.arm = mix(o.arm, -4, e); o.goal = null; o.look = e > .5 && !up ? [0, .1] : o.look; }
    if (c.talk) { const i = (t - c.talk[0] + .05) / .04, e = c.talk[1]; if (i >= e.length) c.talk = null; else if (i >= 0) { o.pitch -= 3 * e[i | 0] / 9; } } // ปากอ้าตามเสียงร้อง
    if (t > c.blink) { const b = (t - c.blink) / (sleepy ? .5 : .24); if (b > 1) c.blink = t + (Math.random() < .2 ? .16 : 2 + Math.random() * 3.2); else { const e = b < .35 ? b / .35 : b < .5 ? 1 : (1 - b) / .5; o.lid = Math.max(o.lid, e * e * (3 - 2 * e)); } }
    return o;
  }
  function draw(c, now) {
    const d = c.d, t = now / 1000 + c.seed, r = c.out.getBoundingClientRect(); if (!r.width) return;
    const w = Math.min(1500, Math.round(c.out.clientWidth * Math.min(2, devicePixelRatio || 1))), h = Math.round(w * (c.bg ? d.h / d.w : c.view[3] / c.view[2])); if (w < 2 || h < 2) return;
    if (c.out.width !== w || c.out.height !== h) { c.out.width = w; c.out.height = h; }
    if (cv.width < w) cv.width = w; if (cv.height < h) cv.height = h;
    const show = cue(c, now), hold = !!show, roll1 = show?.at(-1)?.R; if (!c.on && (hold && !show.length || calm.matches && has(c, 'idle'))) return; // hold = รอคลิปอยู่หรือกำลังเล่นคลิป ตาข่ายจึงยืนนิ่งเป็นภาพตั้งต้น
    const G = c.give, warm = now - ptr.t < 1600 && !calm.matches && (now - c.petted < 900 || ptr.mouse && ptr.x > r.left && ptr.x < r.right && ptr.y > r.top && ptr.y < r.bottom); // กำลังลูบหรือชี้อยู่: เอนตัวเข้าหาเล็กน้อย
    if (show?.length === 1 && !c.ask && c.on && !c.born && !roll1.fresh && !roll1.poll && !warm && !G.on && now - c.jump > 960 && c.wh === w + h) return; c.wh = w + h;
    const dt = Math.min(.05, Math.max(.001, (now - c.was) / 1000)), ease = (n, to, sp) => c.w[n] = mix(c.w[n], to, 1 - Math.exp(-dt * sp)); c.was = now;
    { const to = warm ? Math.max(-1, Math.min(1, (ptr.x - r.left - r.width * c.at[0]) / 130)) * .026 : 0; for (let n = Math.ceil(dt / .008), q = dt / n; n--;) { G.vs += (-520 * G.sq - 17 * G.vs) * q; G.sq += G.vs * q; G.vl += (70 * (to - G.lean) - 15 * G.vl) * q; G.lean += G.vl * q; } G.on = Math.abs(G.sq) + Math.abs(G.vs) * .02 + Math.abs(G.lean) + Math.abs(G.vl) * .1 > .0006; if (!G.on && !warm) G.sq = G.vs = G.lean = G.vl = 0; }
    ease('in', hold ? 0 : 1, hold ? 9 : 2.2); ease('walk', c.mood === 'walk' ? 1 : 0, 9); ease('cheer', c.mood === 'cheer' || t - c.joy < 1.86 ? 1 : 0, 9);
    const s = c.s, v = c.v, o = pose(c, t), near = now - ptr.t < 2600 && !calm.matches, nw = ease('near', near ? 1 : 0, 5);
    if (near) { const x = Math.max(-1, Math.min(1, (ptr.x - r.left - r.width * c.at[0]) / Math.max(180, innerWidth * .4))), y = Math.max(-1, Math.min(1, (ptr.y - r.top - r.height * c.at[1]) / Math.max(180, innerHeight * .4))); c.to = [(x > 0 ? 6 : 9) * x, 4.5 * y, .16 * x, .13 * y]; }
    if (c.to) { o.yaw = mix(o.yaw, o.yaw * .2 + c.to[0], nw); o.pitch = mix(o.pitch, c.to[1], nw); }
    // ตาพุ่งไปที่เป้าหมายก่อน พอหัวหันตามทัน ตาก็กลับมาตรงกลาง
    const cut = (x, m) => Math.max(-m, Math.min(m, x)); const aim = o.goal || [o.yaw, o.pitch]; let gx = cut((aim[0] - s.yaw) * .028 + aim[0] * .010 + o.eye[0], .2), gy = cut((aim[1] - (s.pitch || 0)) * .014 + aim[1] * .008 + o.eye[1], .15); if (c.to) { gx = mix(gx, cut(gx + c.to[2], .2), nw); gy = mix(gy, cut(gy + c.to[3], .16), nw); } if (o.look) { gx = mix(o.look[0], gx, nw); gy = mix(o.look[1], gy, nw); }
    // ทุกส่วนเป็นสปริง [เป้าหมาย, ความเร็ว, ความหน่วง] จึงออกตัวนุ่ม เลยเป้านิดหนึ่งแล้วเด้งกลับเหมือนของจริง
    const V = { yaw: [o.yaw, mix(15, 6, nw), 1], pitch: [o.pitch, mix(13, 7, nw), 1], roll: [o.roll, 8, .9], twist: [s.yaw * .25, 4, .95], lean: [o.lean, 9, .8], sq: [o.sq, 27, .55], arm: [o.arm, 19, .6], arm2: [o.arm2, 19, .6], tail: [o.tail - (v.yaw || 0) * .06, 7, .5], tip: [o.tip - (v.yaw || 0) * .12, 6, .4], gx: [gx, 24, 1], gy: [gy, 24, 1] };
    // หู กระดิ่ง พู่ และผ้าพันคอ แกว่งจากแรงที่หัวกับลำตัวพาไป บางครั้งหูกระดิกเอง
    const jump = ((o.lift - (c.high ?? o.lift)) / dt) || 0; c.high = o.lift; const turn = (v.yaw || 0) * .5 + (v.roll || 0) + (v.lean || 0) * 1.5; if (t > (c.flick ||= t + 2)) { c.ear = [Math.random() < .5 ? 0 : 1, t]; c.flick = t + rnd(2.2, 6); }
    V.bell = [cut(-turn * .45 - jump * .02, 26), 11, .14]; d.flaps.forEach((f, i) => { const side = f[2] < f[0] ? 1 : -1, kind = f[5], tw = kind || !d.flaps.length || c.ear[1] === undefined || i % 2 !== c.ear[0] ? 0 : t - c.ear[1] < .3 ? 11 * S((t - c.ear[1]) * 42) : 0; V['f' + i] = kind === 2 ? [o.wind * (5 * S(t * 3.3) + 3 * S(t * 5.9 + 1)) - turn * .15, 9, .4] : kind ? [cut(-turn * .5 - side * jump * .05, 17), 7, .16] : [cut(-turn * .16 - side * jump * .035, 9) + side * tw + side * 11 * (o.droop || 0), 17, .3]; });
    if (hold) for (const k in V) V[k][0] *= c.w.in; // กำลังจะเข้าคลิป: กลับท่าตั้งต้นอย่างนุ่ม ๆ
    for (let n = Math.ceil(dt / .012), q = dt / n; n--;) for (const k in V) { const [to, f, z] = V[k], x = s[k] || 0; v[k] = (v[k] || 0) + (f * f * (to - x) - 2 * z * f * (v[k] || 0)) * q; s[k] = x + v[k] * q; }
    if (hold && c.w.in < .05) { for (const k in V) s[k] = v[k] = 0; } if (hold) { Object.assign(o, { lift: roll1 ? roll1.m.lift[roll1.n ?? 0] || 0 : 0, air: 0, lid: 0, shut: 0 }); }
    s.shut = mix(s.shut || 0, o.shut || 0, 1 - Math.exp(-dt * 13)); const A = c.w.in, lid = Math.min(1, Math.max(o.lid, s.shut > .97 ? 1 : s.shut < .02 ? 0 : s.shut));
    gl.viewport(0, 0, w, h); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.bindVertexArray(d.v);
    const T = (n, x) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, x); };
    if (c.bg) { const f = 1 - Math.min(.5, o.lift / 70); gl.uniform4f(U.view, 0, 0, d.w, d.h); gl.uniform4f(U.shade, FOOT[0] + 2, FOOT[1] - 3, 112 * f, 15 * f); gl.uniform1f(U.dark, c.fit ? .36 * f : 0); gl.uniform1f(U.bgOn, 1); gl.uniform4f(U.box, 0, 0, d.w, d.h); T(0, c.bg); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0); }
    if (!show?.length) { const [x0, y0, x1, y1] = d.box, e = d.eyes; gl.uniform4f(U.view, ...c.view); gl.uniform1f(U.bgOn, 0); gl.uniform4f(U.box, x0, y0, x1 - x0, y1 - y0);
    gl.uniform3f(U.head, rad(s.yaw), rad(s.pitch), rad(s.roll * A)); gl.uniform2f(U.neck, ...d.neck); gl.uniform2f(U.arm, ...d.arm); gl.uniform2f(U.arm2, ...d.arm2); gl.uniform2f(U.tail, ...d.tail); gl.uniform2f(U.foot, ...d.foot);
    gl.uniform4f(U.mv, rad(s.arm * A), rad(s.tail * A), -s.yaw * .5, rad(s.tip * A)); gl.uniform4f(U.body, s.sq * A, rad(s.lean * A), o.lift, rad(s.twist)); gl.uniform4f(U.mw, rad(-s.arm2 * A), o.air * .022 * A, o.air * .018 * A, 0);
    const f = d.flaps, F = [0, 1, 2, 3].map(i => f[i] || [0, 0, 1, 1, 0, 0]); gl.uniform4fv(U.fl, F.flatMap(x => x.slice(0, 4))); gl.uniform4f(U.fw, ...F.map(x => x[4])); gl.uniform4f(U.fk, ...F.map((x, i) => rad(s['f' + i] || 0))); gl.uniform4f(U.bell, ...d.bell, rad(s.bell));
    gl.uniform4f(U.e0, ...e[0].slice(0, 4)); gl.uniform4f(U.e1, ...e[1].slice(0, 4)); gl.uniform2f(U.er, rad(e[0][4]), rad(e[1][4])); gl.uniform2f(U.gaze, s.gx, s.gy); gl.uniform1f(U.lid, lid); gl.uniform1f(U.k, d.k);
    const l = d.lid; gl.uniform4f(U.lidBox, l[0], l[1], l[2] - l[0], l[3] - l[1]); T(0, d.cat); T(1, d.shut); T(2, d.part); for (const n of [2, 1, 0]) if (n !== 1 || d.arms) { gl.uniform1f(U.layer, n); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0); }
    } if (show?.length && !screen(c, show, now) && !c.on) return; const g = c.g ||= c.out.getContext('2d'); g.clearRect(0, 0, w, h); g.drawImage(cv, 0, cv.height - h, w, h, 0, 0, w, h);
    if (!c.on) { c.on = true; c.born = now; }
    // ค่อย ๆ ทับภาพนิ่ง เผื่อสีของวิดีโอในเครื่องนั้นต่างไปเล็กน้อย ปรับเองทีละเฟรมเพราะ animate() ใน WebKit กะพริบหนึ่งเฟรมตอนจบ
    if (c.born) { const u = calm.matches ? 1 : (now - c.born) / 320; c.out.style.opacity = u < 1 ? soft(u) : ''; if (u >= 1) { c.born = 0; c.el.classList.add('live'); } }
  }
  function loop(now) {
    raf = 0; if (document.hidden || !live.size || !gl) return;
    slow = mix(slow, Math.min(60, now - tick), .05); tick = now; if (now - last > (slow > 22 ? 30 : 14)) { last = now; const cover = !$('#play').hidden, sheet = $('#sheet').open; for (const c of live) { const on = c.d && c.seen && (!cover || c.el.closest('#play')) && (!sheet || c.el.closest('#sheet') || !c.on); if (on) { if (!calm.matches || !c.on) draw(c, now); } else { for (const { R } of c.show) R.v.pause(); if (c.next) { c.next.R.v.pause(); c.next = null; } } } }
    raf = requestAnimationFrame(loop);
  }
  const run = () => { if (!raf && live.size && gl) raf = requestAnimationFrame(loop); };
  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => { const c = e.target.cat; if (c) c.seen = e.isIntersecting; }));

  // <b-mascot> ตัวเล็กพื้นโปร่ง · <b-scene data-s="ชื่อฉาก"> ภาพใหญ่พร้อมฉากหลัง
  class Cat extends HTMLElement {
    connectedCallback() {
      if (this.cat || this.closest('.bk') || !start()) return;
      const scene = this.dataset.s, fit = this.dataset.p || scene || 'wave', c = this.cat = { el: this, seen: !io, seed: Math.random() * 6, blink: 0, joy: -9, oops: -9, was: 0, mood: '', fit, s: { yaw: 0 }, v: {}, a: { from: [0, 0, 0], to: [0, 0, 0], t0: 0, dur: 1, next: 0, tiny: 0, far: 0, eye: [0, 0] }, ear: [], w: { in: 0, walk: 0, cheer: 0, near: 0 }, at: scene ? [.55, .4] : [.5, .4], set: fit, reels: {}, show: [], next: null, ask: '', then: '', petted: -1e9, first: -1e9, give: { sq: 0, vs: 0, lean: 0, vl: 0, on: false }, tight: !scene && !this.closest('.hey,#pal'), rush: 0, rest: 0, did: '', jump: -9e3, born: 0, stuck: 0, fail: () => { live.delete(c); stop(c); c.out?.remove(); this.classList.remove('live'); } };
      if (has(c, 'idle') && !calm.matches) fetchReel(CLIPS[fit + '-idle'].file).catch(() => {}); // โหลดคลิปไปพร้อมกัน จะได้เริ่มขยับเร็ว
      Promise.all([need(fit), scene ? need('bg-' + FITS[scene]) : 0]).then(async ([d, b]) => {
        if (scene) c.bg = await b.scene();
        if (!this.isConnected || this.cat !== c || !gl) return;
        c.d = d; c.blink = performance.now() / 1000 + c.seed + 1.5; c.a.next = c.blink + 1.2; c.out = document.createElement('canvas'); c.out.style.opacity = 0;
        const [fx, fy] = d.foot; // ฉาก: วางแมวให้เท้าอยู่ที่ FOOT · ตัวเล็ก: กรอบเดียวกับภาพนิ่ง img/fit-*.webp (เผื่อด้านบนไว้กระโดด)
        c.view = scene ? [fx - FOOT[0] / SIZE, fy - FOOT[1] / SIZE, d.w / SIZE, d.h / SIZE] : [fx - 358, fy - 525, 716, 556];
        (scene ? this : this.firstElementChild).append(c.out); io ? io.observe(c.out) : 0; c.out.cat = c; live.add(c); this.mood(); run();
      }, () => { this.cat = null; });
      this.eyes ||= new MutationObserver(() => this.mood()); this.eyes.observe(this, { attributes: true, attributeFilter: ['class'] });
      
    }
    speak(env) { const c = this.cat; if (c) c.talk = [performance.now() / 1000 + c.seed, env]; }
    real() { return !!this.cat && real(this.cat); }
    can(how) { const c = this.cat, k = c && act(c, how); return !!(k && has(c, k) && c.reels[k]?.ok && !c.stuck); }
    // จุดบนจออยู่ตรงไหนของแมว: head หัว · face หน้า · belly ลำตัว · paw เท้า · tail หาง · '' ข้างนอก (พิกัดเดียวกับภาพต้นฉบับ)
    spot(x, y) {
      const c = this.cat, d = c?.d; if (!d || !c.out) return 'head'; const q = c.out.getBoundingClientRect(), [vx, vy, vw, vh] = c.view, k = Math.max(q.width / vw, q.height / vh), P = c.bg ? getComputedStyle(c.out).objectPosition.split(' ').map(n => parseFloat(n) / 100) : [.5, .5];
      const X = (x - q.left - (q.width - vw * k) * P[0]) / k + vx, Y = (y - q.top - (q.height - vh * k) * P[1]) / k + vy, [x0, y0, x1, y1] = d.box, e = d.eyes, ex = (e[0][0] + e[1][0]) / 2, ey = (e[0][1] + e[1][1]) / 2;
      if (X < x0 - 14 || X > x1 + 14 || Y < y0 - 14 || Y > y1 + 14 || X < d.tail[0] && Y < ey - 20) return ''; return Y < d.neck[1] ? Y > ey - 20 && Math.abs(X - ex) < 74 ? 'face' : 'head' : X < d.tail[0] + 14 ? 'tail' : Y > d.foot[1] - 48 ? 'paw' : 'belly';
    }
    press() { const c = this.cat; if (c && !calm.matches) { c.give.vs = -.62; c.give.on = true; } } // ยวบนิด ๆ ใต้นิ้วทันที
    fond() { const c = this.cat; if (!c) return; c.petted = performance.now(); if (c.show?.at(-1)?.R.k !== 'purr' && c.next?.R.k !== 'purr' && c.ask !== 'purr') this.react('purr', 'tap'); } // กำลังถูกลูบ: หลับตาครางไปจนกว่าจะหยุดลูบ
    after(k) { const c = this.cat; if (c) c.then = k; }
    get doing() { const c = this.cat; return c?.show?.at(-1)?.R.k || ''; }
    // คืนค่า true ถ้าท่านั้นมีเสียงของตัวเองอยู่แล้ว
    react(how, by) { const c = this.cat; if (c) { c.by = by || how; c.then = ''; const k = act(c, how), ok = has(c, k) && c.reels[k]?.ok && !c.stuck; c.ask = k; if (how !== 'oops' && !real(c)) how = 'joy'; if (how === 'joy' && !ok && !real(c)) c.jump = performance.now(); const now = performance.now() / 1000 + c.seed; if (how === 'joy') { c.joy = now; c.oops = -9; } else if (how === 'oops') { c.oops = now; c.joy = -9; } return !!(ok && has(c, k).cue); } }
    mood() { const c = this.cat; if (!c) return; const m = this.dataset.s || (this.classList.contains('walk') ? 'walk' : this.classList.contains('cheer') ? 'cheer' : this.dataset.p || ''); if (m !== c.mood && m === 'cheer') { c.sung = c.show?.at(-1)?.R.k === 'meow'; if (!c.sung && real(c)) c.ask = 'meow'; } c.mood = m; } // ดีใจ = ร้องหนึ่งที แล้วกลับไปทำท่าแมวตามปกติ
    disconnectedCallback() { setTimeout(() => this.isConnected || this.end()); }
    end() { const c = this.cat; if (!c) return; live.delete(c); stop(c); if (c.out) { io && io.unobserve(c.out); c.out.remove(); } this.eyes?.disconnect(); this.classList.remove('live'); this.cat = null; }
  }
  customElements.define('b-mascot', class extends Cat {}); customElements.define('b-scene', class extends Cat {});
  return { add: (n, d) => need[n](d), film: (n, b) => { got[n] = b; }, fits: FITS };
})();
const hero3d = (s, alt, cls = '') => `<b-scene class="herop ${cls}" data-s="${s}" role="button" tabindex="0" aria-label="${alt} แตะเพื่อเล่นด้วย"><img src="img/cat-${s}.webp" alt=""></b-scene>`;
