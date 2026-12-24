// ตัวละครและฉาก (เรนเดอร์ 3D ด้วย tools/render-cat.py และ tools/render-worlds.py)
const mascot = (cls = '') => `<b-mascot class="mascot ${cls}" role="img" aria-label="น้องเหมียว"><b-in></b-in></b-mascot>`;
// จอแคบใช้ภาพแนวตั้งที่จัดของไว้ชิดขอบ จอกว้างใช้ภาพที่กระจายของเต็มความกว้าง
const shot = (n, cls) => `<picture><source media="(min-width:561px)" srcset="img/${n}-w.webp"><img class="${cls}" src="img/${n}-n.webp" alt="" loading="lazy" decoding="async"></picture>`;
// [ภาพ, ฝั่ง l/r, ระยะจากขอบ %, ความสูงจากบน %, ขนาด px, ท่า]
const DECOR = {
  a1: [['crab', 'r', 6, 94, 54, 'scuttle'], ['spiral-shell', 'l', 24, 96, 38, ''], ['sailboat', 'r', 4, 66, 104, 'bob'], ['turtle', 'l', 5, 73, 66, 'drift'], ['dolphin', 'r', 7, 46, 88, 'leap'], ['tropical-fish', 'l', 7, 53, 52, 'drift'], ['spouting-whale', 'l', 4, 27, 118, 'bob'], ['octopus', 'r', 6, 22, 70, 'bob']],
  a2: [['fox', 'l', 6, 87, 70, ''], ['mushroom', 'r', 8, 92, 48, ''], ['deer', 'r', 6, 72, 86, ''], ['sunflower', 'l', 5, 73, 64, 'sway'], ['owl', 'r', 7, 52, 62, 'sway'], ['hedgehog', 'l', 8, 43, 52, 'scuttle'], ['balloon', 'r', 6, 14, 74, 'bob']],
  b1: [['rocket', 'l', 5, 68, 88, 'leap'], ['satellite', 'r', 7, 40, 74, 'drift'], ['flying-saucer', 'r', 5, 22, 92, 'drift'], ['comet', 'l', 7, 19, 80, 'drift'], ['astronaut', 'l', 6, 5, 82, 'bob']],
  b2: [['ringed-planet', 'l', 5, 88, 90, 'bob'], ['rocket', 'r', 6, 84, 80, 'leap'], ['alien-monster', 'l', 6, 65, 66, 'scuttle'], ['robot', 'r', 7, 59, 70, 'sway'], ['unicorn', 'l', 5, 47, 78, 'bob'], ['flying-saucer', 'r', 5, 38, 88, 'drift'], ['alien', 'l', 7, 27, 62, 'sway'], ['sauropod', 'r', 5, 16, 108, ''], ['dodo', 'l', 5, 6, 88, 'drift']],
  c1: [['dove', 'l', 9, 88, 60, 'drift'], ['parachute', 'r', 8, 86, 72, 'bob'], ['cherry-blossom', 'l', 6, 73, 52, 'sway'], ['kite', 'l', 6, 57, 68, 'sway'], ['eagle', 'r', 6, 53, 84, 'drift'], ['rainbow', 'r', -1.5, 44, 110, ''], ['balloon', 'r', 5, 34, 66, 'bob'], ['unicorn', 'l', 7, 9, 80, 'bob'], ['full-moon', 'r', 6, 13, 76, 'bob']],
  c2: [['comet', 'r', 6, 88, 80, 'drift'], ['astronaut', 'l', 6, 74, 80, 'bob'], ['telescope', 'r', 7, 66, 70, ''], ['dragon', 'l', 4, 49, 112, 'drift'], ['flying-saucer', 'r', 6, 40, 84, 'drift'], ['glowing-star', 'r', 7, 25, 64, 'bob'], ['rocket', 'l', 7, 14, 76, 'leap'], ['crown', 'r', 6, 7, 76, 'bob']],
};
const land = id => shot(id, 'land') +
  DECOR[id].map(([a, side, x, y, w, m], i) => `<span class="decor ${m}" style="${side === 'l' ? 'left' : 'right'}:${x}%;top:${y}%;--w:${w}px;animation-delay:${-i * 1.3}s">${pic(a)}</span>`).join('');
