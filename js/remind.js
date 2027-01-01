// แจ้งเตือนทบทวน: เซิร์ฟเวอร์ส่งให้ตามเวลาทอง (10 นาทีหลังเรียน และในวันนัดของคำ) แม้ปิดแอปอยู่
// ใช้ได้เฉพาะบนเว็บที่ล็อกอินแล้ว (js/pwa.js กับ js/cloud.js) ฝั่งเซิร์ฟเวอร์อยู่ใน supabase/functions/remind กับ tools/remind.sql
const Remind = {
  K: 'nguang.push',        // เครื่องนี้เปิดแจ้งเตือนไว้
  // none = เครื่องหรือหน้านี้ทำไม่ได้ · home = iPhone ต้องเพิ่มไปหน้าจอโฮมก่อน · login · denied · off · on
  get state() {
    if (!Pwa.on || !Cloud.on || !(Cloud.user || Cloud.ready)) return 'none';
    if (Pwa.ios() && !Pwa.installed()) return 'home';
    if (!('PushManager' in window && 'Notification' in window)) return 'none';
    if (!Cloud.user) return 'login';
    if (Notification.permission === 'denied') return 'denied';
    return Cloud.get(this.K) && Notification.permission === 'granted' ? 'on' : 'off';
  },
  async call(body) {
    const t = body && await Cloud.token(); if (body && !t) throw new Error('signed out');
    const r = await Cloud.call('/functions/v1/remind', body ? { method: 'POST', headers: { Authorization: 'Bearer ' + t }, body: JSON.stringify(body) } : {});
    if (!r.ok) throw new Error('remind ' + r.status); return r.json();
  },
  async sub(make) {
    const reg = await navigator.serviceWorker.ready, had = await reg.pushManager.getSubscription(); if (had || !make) return had;
    const { key } = await this.call(), pad = key.replace(/-/g, '+').replace(/_/g, '/');
    return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Uint8Array.from(atob(pad + '='.repeat(-pad.length & 3)), c => c.charCodeAt(0)) });
  },
  // ต้องเรียกจากการแตะโดยตรง เพราะ iPhone ยอมถามสิทธิ์เฉพาะตอนนั้น · คืน ok | denied | error
  async on() {
    try {
      if (await Notification.requestPermission() !== 'granted') return Notification.permission === 'denied' ? 'denied' : 'skip';
      const s = await this.sub(true), r = await this.call({ on: s.toJSON(), tz: this.tz(), hello: true });
      Cloud.put(this.K, 1); return r.push >= 200 && r.push < 300 ? 'ok' : 'error';
    } catch { return 'error'; }
  },
  tz: () => Intl.DateTimeFormat().resolvedOptions().timeZone,
  // forget = ผู้ใช้ปิดเอง ถ้าแค่ออกจากระบบจะจำไว้ แล้วเปิดคืนเมื่อเข้าใหม่
  async off(forget) {
    if (forget) Cloud.put(this.K, null);
    if (!Pwa.on || !('PushManager' in window)) return;
    try { const s = await this.sub(); if (!s) return; let ok = false; try { await this.call({ off: s.endpoint }); ok = true; } catch {} if (forget || !ok) await s.unsubscribe(); } catch {} // แจ้งเซิร์ฟเวอร์ไม่ได้ก็ยกเลิกที่เครื่อง
  },
  // เปิดแอปหรือเข้าบัญชี: ลงทะเบียนซ้ำ เผื่อที่อยู่ส่งเปลี่ยน โซนเวลาเปลี่ยน หรือเปลี่ยนบัญชี
  async renew() { if (this.state === 'on') try { await this.call({ on: (await this.sub(true)).toJSON(), tz: this.tz() }); } catch {} },
};
