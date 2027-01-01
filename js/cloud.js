// บัญชีของผู้เรียนบนเว็บ: ล็อกอินด้วย Google แล้วเก็บความก้าวหน้าไว้ใน Supabase จึงเรียนต่อได้จากทุกเครื่อง
// ใช้เฉพาะบนเว็บ เปิดใน Claude จะใช้บัญชี Claude ตามเดิม (ดู Store ใน core.js)
// คีย์ด้านล่างเป็นคีย์สาธารณะ ใครเห็นก็ได้ ข้อมูลกันด้วย row level security ให้แต่ละคนอ่านเขียนได้เฉพาะของตัวเอง
const Cloud = {
  url: 'https://pypflaqzobjzocvnfwih.supabase.co',
  key: 'sb_publishable_T3WWzi4Q6H2ZgIj-g68CPQ_EwGr3Mnm',
  on: !window.claude && /^https?:$/.test(location.protocol),
  ready: false,            // เปิดผู้ให้บริการ Google ใน Supabase แล้วหรือยัง ถ้ายังจะไม่แสดงปุ่ม
  state: 'idle',           // idle | busy | ok | error
  timer: 0, running: null, again: false,
  fresh: false,            // เพิ่งกลับมาจากหน้าเข้าสู่ระบบ
  had: null,               // บัญชีนี้มีความก้าวหน้าเก็บไว้อยู่แล้วหรือไม่
  changed: () => {},       // app.js วาดหน้าจอใหม่
  failed: () => {},        // app.js แจ้งเมื่อเข้าสู่ระบบไม่สำเร็จ
  expired: () => {},       // app.js แจ้งเมื่อเซสชันหมดอายุ ต้องเข้าสู่ระบบใหม่
  signing: false,          // กำลังแลกโค้ดจาก Google ห้ามโหลดหน้าใหม่ตอนนี้
  mine: null,              // เจ้าของข้อมูลที่แท็บนี้ถืออยู่

  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  put(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  get user() { return this.on ? this.get('nguang.auth')?.user || null : null; },

  call(path, { headers, ...o } = {}) {
    return fetch(this.url + path, { cache: 'no-store', signal: AbortSignal.timeout?.(45000), ...o, headers: { apikey: this.key, 'Content-Type': 'application/json', ...headers } });
  },

  async login() {
    const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const verifier = b64(crypto.getRandomValues(new Uint8Array(48)));
    this.put('nguang.pkce', verifier);
    const challenge = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
    location.assign(`${this.url}/auth/v1/authorize?` + new URLSearchParams({ provider: 'google', redirect_to: location.origin + location.pathname, code_challenge: challenge, code_challenge_method: 's256' }));
  },

  keep(d) {
    this.put('nguang.auth', { access: d.access_token, refresh: d.refresh_token, until: Date.now() + d.expires_in * 1000, user: { id: d.user.id, email: d.user.email } });
  },

  // กลับมาจากหน้า Google จะมี ?code= ต่อท้าย: แลกเป็นเซสชันแล้วเก็บกวาดที่อยู่เว็บ
  async finish() {
    const q = new URLSearchParams(location.search), code = q.get('code'), error = q.get('error_description') || q.get('error');
    if (!code && !error) return;
    history.replaceState(history.state, '', location.pathname + location.hash);
    const verifier = this.get('nguang.pkce'); this.put('nguang.pkce', null);
    if (!code || !verifier) return this.failed();
    this.signing = true;
    try {
      const r = await this.call('/auth/v1/token?grant_type=pkce', { method: 'POST', body: JSON.stringify({ auth_code: code, code_verifier: verifier }) });
      if (!r.ok) return this.failed();
      this.keep(await r.json()); this.fresh = true;
    } catch { this.failed(); } finally { this.signing = false; }
  },

  async token() {
    const s = this.get('nguang.auth'); if (!s) return null;
    if (s.until - Date.now() > 60000) return s.access;
    const r = await this.call('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: s.refresh }) });
    if (r.ok) { this.keep(await r.json()); return this.get('nguang.auth').access; }
    // อีกแท็บอาจต่ออายุไปก่อนแล้ว จึงดูของในเครื่องอีกครั้งก่อนสรุปว่าหมดอายุ
    const now = this.get('nguang.auth');
    if (now && now.refresh !== s.refresh) return now.access;
    // ตัดเซสชันเฉพาะเมื่อเซิร์ฟเวอร์ปฏิเสธจริง 408 กับ 429 คือให้ลองใหม่ทีหลัง
    if ([400, 401, 403, 404, 422].includes(r.status)) { this.put('nguang.auth', null); this.expired(); return null; }
    throw new Error('auth ' + r.status);
  },

  async rest(path, o = {}, again) {
    const t = await this.token(); if (!t) throw new Error('signed out');
    const r = await this.call('/rest/v1/' + path, { ...o, headers: { Authorization: 'Bearer ' + t, ...o.headers } });
    if (r.status === 401) { const s = this.get('nguang.auth'); if (s?.access === t) this.put('nguang.auth', { ...s, until: 0 }); if (!again) return this.rest(path, o, true); } // โทเคนถูกยกเลิกก่อนกำหนด: ขอใหม่หนึ่งครั้ง
    if (!r.ok && r.status !== 409) throw new Error('rest ' + r.status);
    return r;
  },

  // ดึง รวม แล้วส่ง · rev กันสองเครื่องเขียนทับกัน ถ้าชนจะดึงมารวมใหม่
  async once() {
    const id = this.user?.id; if (!id || Store.stale()) return false;
    const row = (await (await this.rest(`progress?user_id=eq.${id}&select=data,rev`)).json())[0];
    if (this.user?.id !== id || Store.stale()) return false;   // ออกจากระบบ หรือแท็บอื่นเปลี่ยนบัญชีระหว่างรอ
    this.had ??= !!row;
    const remote = row && merge(blank(), Pack.open(row.data)), owner = this.get('nguang.owner'), before = stable(S);
    if (owner && owner !== id) {
      // เครื่องนี้เก็บของบัญชีอื่นอยู่ ห้ามเอาไปปนกับบัญชีนี้
      // พักของบัญชีเดิมไว้ก่อน เผื่อมีบทที่ยังส่งขึ้นไม่ได้ กลับมาเข้าบัญชีนั้นเมื่อไรค่อยรวมคืน
      const was = this.get('nguang.was.' + id), raw = k => { try { return localStorage.getItem(k); } catch { return null; } };
      this.put('nguang.was.' + owner, { s: S, pt: raw(Draft.key), tf: raw(Exam.key) });
      S = was ? merge(was.s, remote || blank(was.s.epoch)) : remote || blank();
      for (const [k, v] of [[Draft.key, was?.pt], [Exam.key, was?.tf]]) try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch {}
      this.put('nguang.was.' + id, null);
    } else if (remote) {
      // ผูกบัญชีครั้งแรก: รวมของในเครื่องกับของออนไลน์ ไม่ให้การ "เริ่มใหม่" เก่าของฝั่งใดลบอีกฝั่ง
      S = merge(owner ? S : { ...S, epoch: remote.epoch }, remote);
    }
    this.mine = id; this.put('nguang.owner', id);
    if (stable(S) !== before) { this.put(KEY, S); this.changed(true); }
    const sent = merge(blank(), S);
    if (row && stable(sent) === stable(remote)) return false;
    const r = row
      ? await this.rest(`progress?user_id=eq.${id}&rev=eq.${row.rev}`, { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ data: Pack.zip(sent), rev: row.rev + 1, updated_at: new Date().toISOString() }) })
      : await this.rest('progress', { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ user_id: id, data: Pack.zip(sent) }) });
    return r.status === 409 || !(await r.json()).length;   // true = ชนกับเครื่องอื่น ต้องทำซ้ำ
  },

  sync() {
    if (!this.on || !this.user) return Promise.resolve();
    if (this.running) { this.again = true; return this.running; }
    clearTimeout(this.timer); this.state = 'busy';
    return this.running = (async () => {
      try {
        let clash, n = 0;
        do { this.again = false; clash = await this.once(); } while ((clash || this.again) && ++n < 5);
        this.state = clash ? 'error' : 'ok';
      } catch { this.state = 'error'; }
      this.running = null;
      if (this.state === 'error' && this.user) this.later(30000);
      this.changed(false);
    })();
  },
  later(ms = 2000) { if (!this.on || !this.user) return; clearTimeout(this.timer); this.timer = setTimeout(() => this.sync(), ms); },

  async logout() {
    await this.sync();   // ส่งของที่ค้างอยู่ก่อน
    await Remind.off();   // เครื่องนี้ไม่ควรได้แจ้งเตือนของบัญชีที่ออกไปแล้ว
    clearTimeout(this.timer);
    const t = this.get('nguang.auth')?.access;
    this.put('nguang.auth', null); this.state = 'idle';
    try { await this.call('/auth/v1/logout?scope=local', { method: 'POST', headers: { Authorization: 'Bearer ' + t } }); } catch {}
    this.changed(false);
  },

  async start() {
    if (!this.on) return;
    Store.onSave = () => this.later();
    // อีกแท็บเข้าบัญชีอื่นไปแล้ว: แท็บนี้ถือข้อมูลของบัญชีเดิมอยู่ ต้องเปิดหน้าใหม่ ห้ามบันทึกหรือส่ง
    this.mine = this.get('nguang.owner'); let gone = false;
    Store.stale = () => { const o = this.get('nguang.owner'); if (!gone && this.mine && o && o !== this.mine) { gone = true; location.reload(); } else if (!this.mine) this.mine = o; return gone; };
    addEventListener('storage', e => { if (e.key === 'nguang.owner') Store.stale(); });
    document.addEventListener('visibilitychange', () => this.sync());
    addEventListener('online', () => this.sync());
    await this.finish();
    try { this.ready = !!(await (await this.call('/auth/v1/settings')).json()).external?.google; } catch {}
    this.changed(false);
    await this.sync();
  },
};
