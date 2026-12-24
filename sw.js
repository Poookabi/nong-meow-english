// Service worker ของแอป: เล่นออฟไลน์และอัปเดตเอง · tools/build-pwa.mjs เติมรายชื่อไฟล์ให้ แล้ววางไว้ที่ dist/sw.js
// ทุกไฟล์เก็บคู่กับลายนิ้วมือของเนื้อหา อัปเดตจึงโหลดเฉพาะไฟล์ที่เปลี่ยน และไม่มีวันได้ไฟล์คนละเวอร์ชันปนกัน
const VERSION = '174e9421';
const FILES = {"manifest.json":["e9732902e0874118",741],"css/style.css":["6aa11e30ca698106",44088],"js/app.js":["0feb39d4f501c0ac",59951],"js/art.js":["f8f1f4c3f4153fa2",8392],"js/content.js":["4007f3baad6ef056",84034],"js/core.js":["c8cea58c95d43954",20584],"js/games.js":["fd2317dea3c72b05",24800],"js/glossary.js":["014feb5613dd9401",39582],"js/memory.js":["c3916d689e9ec46f",5180],"js/novel.js":["72e8288d94b04acc",11398],"js/placement-data.js":["148449ff86a760ae",31433],"js/placement.js":["bf3f670472a5e32e",15592],"js/pwa.js":["190eb72f628bbd5f",3958],"js/scenes.js":["7c83591039bc7180",2862],"js/stories.js":["204df0e92954e626",95733],"js/toeic-data.js":["5f95c2f45da3ee75",34345],"js/toeic.js":["bf907704326cf27c",11605],"img/a0.webp":["84a801ad43576ea7",314672],"img/a1-n.webp":["c671a0af7e8d66f1",66684],"img/a1-w.webp":["5a93c20d931411f2",102186],"img/a1.webp":["426c7fe565652a66",311436],"img/a2-n.webp":["b36e49c70d091995",52898],"img/a2-w.webp":["b38d7f69b0c9bbd0",81976],"img/a2.webp":["2543e852b5f80d28",299502],"img/a3.webp":["c07dbb9f4948c975",292414],"img/a4.webp":["ab074cf1576daffa",326082],"img/a5.webp":["b1ff48d02be860da",325074],"img/a6.webp":["bd3bd71e9325ba56",304842],"img/a7.webp":["b5282aa31dc320ed",9160],"img/b1-n.webp":["12579b6cae8d8ba8",36138],"img/b1-w.webp":["40f41a67fa5cb924",60882],"img/b2-n.webp":["e57fff979002c309",39722],"img/b2-w.webp":["55a2b8aa6f6caa96",62806],"img/c1-n.webp":["e1f1e6e015e7868a",40948],"img/c1-w.webp":["be0b727437d92b84",69398],"img/c2-n.webp":["f2b3691816e26b82",84304],"img/c2-w.webp":["4212fe541002156b",115054],"img/cloud-n.webp":["bdb29c8839a6b5f1",8426],"img/cloud-w.webp":["bdcea63c8b2d6db5",14564],"img/icon-180.png":["8d1fab3a81d6a701",24637],"img/icon-192.png":["f751bed74f8b3680",27055],"img/icon-512.png":["19d92e1d1103346a",137419],"img/icon-mask.png":["100341bbfede37cb",114630],"img/mascot.webp":["b9f7013c83dfb0e8",351754],"audio/a1-1.js":["98344f6d9f323157",247754],"audio/a1-2.js":["9c8294138165b9df",255242],"audio/a1-3.js":["0b629c67b91f77b8",249482],"audio/a1-4.js":["66d999366a9db82d",246602],"audio/a1-5.js":["256429374e80245d",250442],"audio/a1-6.js":["235665a1b46389d2",249866],"audio/a1-7.js":["e658fb2a85f4261e",249098],"audio/a1-8.js":["e7ec42adc155fa61",253898],"audio/a2-1.js":["763a7d9a3399143c",285770],"audio/a2-2.js":["0a35eaa0bf3ec4c5",267722],"audio/a2-3.js":["9b22f709b4feff0f",271370],"audio/a2-4.js":["b1c8cc3d7f83795b",270410],"audio/a2-5.js":["83f155d7896a141e",261578],"audio/a2-6.js":["bf880c85c1e51449",287114],"audio/a2-7.js":["54d670eba9ce6f31",262346],"audio/a2-8.js":["12dd6c6bd33ad171",273674],"audio/b1-1.js":["1d366be83066bde7",320714],"audio/b1-2.js":["dd859f75da01551c",318602],"audio/b1-3.js":["4e202c5f82b4ae9a",297290],"audio/b1-4.js":["085341f48da0f264",309962],"audio/b1-5.js":["f4ac6c2e7946eec5",294602],"audio/b1-6.js":["11984c95f9f356bc",308234],"audio/b1-7.js":["bb22768cf224aa72",326474],"audio/b1-8.js":["2f7afd9be8df82dc",312650],"audio/b2-1.js":["5b268654102d3bf2",307274],"audio/b2-2.js":["e8885b9c4ee4dc5a",307082],"audio/b2-3.js":["2a6040cc54a9f60c",321674],"audio/b2-4.js":["84e853a86dac8ae3",304586],"audio/b2-5.js":["4c100d8505234004",308426],"audio/b2-6.js":["26ac1af0110fc311",275978],"audio/b2-7.js":["50166c7be88f5ba5",313226],"audio/b2-8.js":["6986da72f007f75c",308042],"audio/bgm-a1.js":["743015ffcddc6f0c",474344],"audio/bgm-a2.js":["1820113b4e4decb1",469608],"audio/bgm-b1.js":["0612c4a5a86ee8b0",435336],"audio/bgm-b2.js":["148384c219e2455e",435336],"audio/bgm-c1.js":["d0ffbe4ce693d4b7",413044],"audio/bgm-c2.js":["ceeedbf2067d42a7",496356],"audio/c1-1.js":["378ed459deab3662",320906],"audio/c1-2.js":["4b38951fdce95649",315914],"audio/c1-3.js":["f92ef5c081938d00",332810],"audio/c1-4.js":["8af0a26917a8571e",325322],"audio/c1-5.js":["c7b073efeae0a737",322058],"audio/c1-6.js":["a7463f1f6bede5bb",307274],"audio/c1-7.js":["955861ed61490a54",330698],"audio/c1-8.js":["1160814edc5db741",308618],"audio/c2-1.js":["a1867ad93a45c737",342410],"audio/c2-2.js":["728099313fe15f8c",315722],"audio/c2-3.js":["f3b6d78129a38b1c",317834],"audio/c2-4.js":["5fd4cf3979493d9d",334154],"audio/c2-5.js":["4af2b6417d68cc7b",328202],"audio/c2-6.js":["cff0fb229c8255c7",325322],"audio/c2-7.js":["e421885d7df09517",323210],"audio/c2-8.js":["e380e129c56d0913",321482],"audio/nv-a1-1.js":["55169f51502195e7",358535],"audio/nv-a1-2.js":["16aa242d97078946",426758],"audio/nv-a1-3.js":["aea6be041a24e70a",352097],"audio/nv-a1-4.js":["2c6239b95934a516",360209],"audio/nv-a1-5.js":["c4218e5f98e2a712",433879],"audio/nv-a2-1.js":["b0c14fea0a56d6c3",394094],"audio/nv-a2-2.js":["0c2134ab06e2d305",368793],"audio/nv-a2-3.js":["0572ecbc51797540",357372],"audio/nv-a2-4.js":["3fd504e58eb85ad3",342291],"audio/nv-a2-5.js":["c246b3acf9475869",403800],"audio/nv-b1-1.js":["c3c3d101387c3251",425021],"audio/nv-b1-2.js":["ce9a8a8e7fba6faf",360610],"audio/nv-b1-3.js":["fc82bd1ff3af6e81",368414],"audio/nv-b1-4.js":["3f134e3b317108e6",380085],"audio/nv-b1-5.js":["50f8b7878e61e0b9",407811],"audio/nv-b2-1.js":["b68a1d226a47749a",541330],"audio/nv-b2-2.js":["d115cc83f52989a7",468108],"audio/nv-b2-3.js":["0a94599ec544c501",496121],"audio/nv-b2-4.js":["59feb825d9ffe3dc",468804],"audio/nv-b2-5.js":["a6423e181286f51d",513153],"audio/nv-c1-1.js":["c73e03e03daab365",505149],"audio/nv-c1-2.js":["a34832faff54575c",481381],"audio/nv-c1-3.js":["11b582e69d863a96",530106],"audio/nv-c1-4.js":["9b44ee705870fed8",507962],"audio/nv-c1-5.js":["393734f634126056",528423],"audio/nv-c2-1.js":["fe50fdf7d3539706",461437],"audio/nv-c2-2.js":["401b30d8b11d92f5",463205],"audio/nv-c2-3.js":["8b3513ce8c7e7c0c",450525],"audio/nv-c2-4.js":["f038f5583329aa89",424292],"audio/nv-c2-5.js":["652207ff85a4e72f",524293],"audio/pl-a1.js":["1d38ff853e5df387",213812],"audio/pl-a2.js":["3772a8f8919cd697",286388],"audio/pl-b1.js":["914b93b9c980475c",420212],"audio/pl-b2.js":["18bae9725592c14b",465524],"audio/pl-c1.js":["2235777d1cb1c614",463796],"audio/pl-c2.js":["c47ef00cc2dc845d",456692],"audio/tc-1.js":["49c287c5c5f30b5a",300362],"audio/tc-2.js":["df87b386e8acfa1d",304586],"audio/tc-3.js":["765bb2374a85c5f1",286346],"audio/tc-4.js":["124bdb1dcab38792",305162],"audio/tc-5.js":["1f5f257485684985",291530],"audio/tc-6.js":["cdd200002a536526",299978],"audio/tl-1.js":["0296871900dc3f10",687494],"audio/tl-2.js":["5e2d093637e2a6a3",1068730],"audio/tl-3.js":["e40ebd9bb8c8363a",582014],"audio/tl-4.js":["cd7995959f63739d",521150],"index.html":["598d030115748cec",2913]};        // { เส้นทาง: [ลายนิ้วมือ, ขนาดเป็นไบต์] }
const CACHE = 'nguang-files', FONTS = 'nguang-fonts';
const BASE = new URL('./', self.location).href;
const key = p => `${BASE}${p}?v=${FILES[p][0]}`;
const core = p => !p.startsWith('audio/');  // เสียงมีมาก เก็บเมื่อเปิดใช้ หรือเมื่อผู้ใช้กดโหลดทั้งหมด

async function good(p, res) {
  if (!res.ok) return false;
  if (p === 'index.html') return (await res.clone().text()).includes(`content="${VERSION}"`); // บางโฮสต์แทรกโค้ดในหน้าเว็บ จึงดูแค่เลขเวอร์ชัน
  const h = await crypto.subtle.digest('SHA-256', await res.clone().arrayBuffer());
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('').startsWith(FILES[p][0]);
}
async function grab(cache, p) {
  const k = key(p), hit = await cache.match(k); if (hit) return hit;
  // ขอหน้าแรกด้วย ./ เพราะบางโฮสต์เปลี่ยนทาง index.html ซึ่งใช้เปิดหน้าไม่ได้
  const res = await fetch(p === 'index.html' ? `${BASE}?v=${FILES[p][0]}` : k, { cache: 'no-store' });
  if (await good(p, res)) await cache.put(k, res.clone()); else if (core(p)) throw new Error('ไฟล์ไม่ตรงเวอร์ชัน ' + p);
  return res;
}

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE), list = Object.keys(FILES).filter(core);
  // โหลดไม่ครบถือว่าติดตั้งไม่สำเร็จ ผู้ใช้อยู่กับเวอร์ชันเดิมต่อ แล้วลองใหม่รอบหน้า
  await Promise.all(Array.from({ length: 6 }, async () => { while (list.length) await grab(c, list.shift()); }));
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE), keep = new Set(Object.keys(FILES).map(key));
  for (const r of await c.keys()) if (!keep.has(r.url)) await c.delete(r);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    return e.respondWith((async () => { const c = await caches.open(FONTS), hit = await c.match(r); if (hit) return hit; const res = await fetch(r); if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; })());
  }
  if (!r.url.startsWith(BASE)) return;
  const p = decodeURIComponent(u.href.slice(BASE.length).replace(/[?#].*$/, '')) || 'index.html';
  if (!FILES[p]) return;
  e.respondWith((async () => grab(await caches.open(CACHE), p))());
});

self.addEventListener('message', e => {
  if (e.data === 'go') return self.skipWaiting();
  if (e.data === 'info') e.waitUntil((async () => {
    const c = await caches.open(CACHE), have = new Set((await c.keys()).map(r => r.url)), left = Object.keys(FILES).filter(p => !have.has(key(p)));
    e.ports[0].postMessage({ version: VERSION, left, bytes: left.reduce((n, p) => n + FILES[p][1], 0) });
  })());
});
