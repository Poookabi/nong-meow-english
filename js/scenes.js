// ตัวละครและฉาก (แมว tools/build-cat3d.py ฉาก tools/render-worlds.py)
// fit = ชุด: explorer scholar detective pajama rain swim pilot party crown music read ไม่ใส่ = wave มีแค่ปลอกคอ
const mascot = (cls = '', fit = 'wave') => `<b-mascot class="mascot ${cls}" data-p="${fit}" role="img" aria-label="น้องเหมียว"><b-in><img src="img/fit-${fit}.webp" alt=""></b-in></b-mascot>`;
// จอแคบใช้ภาพแนวตั้งที่จัดของไว้ชิดขอบ จอกว้างใช้ภาพที่กระจายของเต็มความกว้าง
const shot = (n, cls) => `<picture><source media="(min-width:561px)" srcset="img/${n}-w.webp"><img class="${cls}" src="img/${n}-n.webp" alt="" loading="lazy" decoding="async"></picture>`;
// ของตกแต่งที่ขยับได้: [ภาพ, กว้าง px, ท่า, จอแคบ, จอกว้าง] ตำแหน่ง = [ห่างจากกึ่งกลาง px, สูง %] ของจุดกลางภาพ, 0 = ไม่แสดง
// วัดจากกึ่งกลางเพราะฉากยึดความสูง ตำแหน่งจึงไม่เลื่อนไปทับของในฉากเมื่อจอกว้างขึ้น
const DECOR = {
  a1: [['spouting-whale', 112, 'bob', [-133, 26.3], [-218, 31]], ['octopus', 70, 'bob', [142, 27], [395, 24]], ['dolphin', 88, 'leap', [71, 46.5], [244, 57]], ['turtle', 66, 'drift', [-100, 70], [-244, 70]], ['crab', 54, 'scuttle', 0, [403, 95.5]], ['spiral-shell', 38, '', 0, [-245, 97]]],
  a2: [['balloon', 74, 'bob', [-62, 16.5], [-94, 26]], ['fox', 70, '', [-78, 86.5], [-245, 77]], ['deer', 86, '', [-74, 77], [242, 83]], ['hedgehog', 52, 'scuttle', 0, [-254, 59]]],
  b1: [['astronaut', 82, 'bob', [-135, 7], [-190, 7]], ['satellite', 74, 'drift', [130, 41.5], [380, 42]], ['flying-saucer', 86, 'drift', [122, 29], [290, 29]], ['comet', 76, 'drift', [-83, 22], [230, 11]]],
  b2: [['dodo', 84, 'drift', [-104, 6.5], [-210, 7]], ['alien', 62, 'sway', [-137, 28], [-260, 29]], ['flying-saucer', 88, 'drift', [106, 40], [269, 42]], ['robot', 68, 'sway', [132, 60.5], [269, 60]], ['alien-monster', 62, 'scuttle', [-92, 64.5], [-244, 66]], ['rocket', 80, 'leap', [134, 85.5], [250, 87]], ['sauropod', 104, '', 0, [292, 17]], ['ringed-planet', 86, 'bob', 0, [-395, 90.5]]],
  c1: [['balloon', 64, 'bob', [68, 47], [208, 42]], ['parachute', 72, 'bob', [130, 87], [260, 83]], ['dove', 60, 'drift', [-50, 83], [-195, 79]], ['eagle', 80, 'drift', 0, [205, 53]], ['kite', 66, 'sway', 0, [-212, 64]]],
  c2: [['crown', 74, 'bob', [106, 5.5], [207, 6]], ['rocket', 76, 'leap', [-132, 15.5], [-386, 16]], ['flying-saucer', 84, 'drift', [131, 42], [274, 29]], ['astronaut', 80, 'bob', [-70, 76], [-185, 72]], ['dragon', 108, 'drift', 0, [-264, 64]], ['comet', 78, 'drift', 0, [270, 88]]],
};
const land = id => shot(id, 'land') +
  DECOR[id].map(([a, w, m, n, d], i) => `<span class="decor ${m}${n ? '' : ' wide-only'}" style="${n ? `--nx:${n[0]}px;--ny:${n[1]}%;` : ''}--wx:${d[0]}px;--wy:${d[1]}%;--w:${w}px;animation-delay:${-i * 1.3}s">${pic(a)}</span>`).join('');
