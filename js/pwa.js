// แอปติดตั้งได้: ลงทะเบียน service worker ตรวจอัปเดต และโหลดไว้เล่นออฟไลน์
// ใช้เฉพาะบนเว็บที่ build ด้วย tools/build-pwa.mjs เปิดจากไฟล์ในเครื่องหรือใน Claude จะข้ามทั้งหมด
const Pwa = {
  on: !!$('meta[name=build]') && !window.claude && 'serviceWorker' in navigator && isSecureContext,
  reg: null, next: null, ask: null, stale: false, last: 0,
  busy: () => false,       // app.js บอกว่ากำลังเล่นอยู่หรือไม่
  changed: () => {},       // app.js วาดแถบ "มีเวอร์ชันใหม่"
  installed: () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true,
  ios: () => /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1,

  async start() {
    if (!this.on) return;
    const sw = navigator.serviceWorker, had = !!sw.controller;
    // เวอร์ชันใหม่เข้าคุมหน้านี้แล้ว: เปิดหน้าใหม่ให้ตรงกัน แต่ไม่ตัดกลางเกม
    sw.addEventListener('controllerchange', () => { if (had || this.stale) { this.stale = true; this.settle(); } });
    addEventListener('beforeinstallprompt', e => { e.preventDefault(); this.ask = e; });
    addEventListener('appinstalled', () => { this.ask = null; navigator.storage?.persist?.(); });
    try { this.reg = await sw.register('sw.js', { updateViaCache: 'none' }); } catch { return; }
    this.last = Date.now();
    const ready = w => { this.next = w; this.changed(); };
    if (this.reg.waiting && sw.controller) ready(this.reg.waiting);
    this.reg.addEventListener('updatefound', () => {
      const w = this.reg.installing;
      w?.addEventListener('statechange', () => { if (w.state === 'installed' && sw.controller) ready(w); });
    });
    // ตรวจทุกครั้งที่กลับเข้าแอป (ไม่ถี่กว่าสิบนาที) และทุกชั่วโมงที่เปิดค้าง · พับแอปไว้เมื่อไรก็อัปเดตให้เงียบ ๆ
    document.addEventListener('visibilitychange', () => { if (document.hidden) { if (this.next && !this.busy()) this.apply(); } else if (Date.now() - this.last > 6e5) this.check(); });
    setInterval(() => this.check(), 36e5);
  },
  async check() { this.last = Date.now(); try { await this.reg?.update(); return true; } catch { return false; } },
  apply() { this.stale = true; this.next?.postMessage('go'); },
  // เรียกซ้ำเมื่อออกจากกิจกรรม
  settle() { if (this.stale && !this.busy() && !(this.next && this.next.state === 'installed')) { this.stale = false; location.reload(); } },
  info() {
    const w = navigator.serviceWorker?.controller; if (!this.on || !w) return Promise.resolve(null);
    return new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = e => r(e.data); w.postMessage('info', [c.port2]); setTimeout(r, 4000, null); });
  },
  // โหลดไฟล์ที่ยังไม่มีในเครื่องผ่าน service worker ซึ่งจะเก็บไว้ให้
  async fill(step) {
    const i = await this.info(); if (!i) return false;
    navigator.storage?.persist?.();
    const all = i.left.length; let n = 0, bad = 0; const q = [...i.left];
    await Promise.all(Array.from({ length: 4 }, async () => { while (q.length) { try { const r = await fetch(q.shift()); await r.arrayBuffer(); if (!r.ok) bad++; } catch { bad++; } step(++n / all); } }));
    return !bad && !(await this.info())?.left.length;
  },
};

// แผนฟรีของ Netlify ติดป้ายไว้มุมขวาล่าง (ห้ามซ่อน) เว้นที่ด้านล่างให้ป้าย ปุ่มของแอปจะได้ไม่ถูกทับ
if (Pwa.on) {
  const see = () => document.documentElement.classList.toggle('hosted', !!document.getElementById('nl-badge-frame'));
  new MutationObserver(see).observe(document.body, { childList: true }); see();
}
