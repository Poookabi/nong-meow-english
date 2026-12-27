// โจทย์ไวยากรณ์ประจำบท ใช้ประโยคตัวอย่าง (และเสียง) ของคำในบทเดียวกัน
// บรรทัด: ลำดับคำในบท|คำตอบที่ถูก (ต้องมีอยู่ในประโยคนั้น)|ตัวหลอก|ตัวหลอก|เหตุผล
const GRAM = {
  'a1-1': `
1|is|am|are|my name เป็นสิ่งเดียว จึงใช้ is
6|am|is|are|I ใช้คู่กับ am เสมอ
2|your|you|yours|หน้าคำนามใช้ your แปลว่า “ของคุณ”
7|a|an|some|student ขึ้นต้นด้วยเสียงพยัญชนะ จึงใช้ a`,
  'a1-2': `
2|drives|drive|driving|My father เป็นคนเดียวและทำเป็นประจำ กริยาจึงเติม -s
7|has|have|having|He, she, it และคนคนเดียวใช้ has
8|have|has|having|I ใช้กับ have
1|is|are|am|My mother เป็นคนเดียว จึงใช้ is`,
  'a1-3': `
2|some|a|an|water นับเป็นชิ้นไม่ได้ จึงไม่ใส่ a หรือ an แต่ใช้ some
3|an|a|two|egg ขึ้นต้นด้วยเสียงสระ และมีฟองเดียว จึงใช้ an
4|This|These|Those|bread นับไม่ได้ จึงใช้ This แบบสิ่งเดียว
5|is|are|am|The apple มีลูกเดียว จึงใช้ is`,
  'a1-4': `
2|in|at|on|ใช้ in กับ the morning และ the afternoon
4|at|in|on|night เป็นคำพิเศษ ใช้ at night
7|in|on|at|ชื่อเดือนใช้ in เช่น in May
6|are|is|am|seven days มีหลายวัน จึงใช้ There are`,
  'a1-5': `
4|on|at|to|on แปลว่าอยู่บน แมวอยู่บนเตียง
8|in|on|at|in แปลว่าอยู่ข้างใน อยู่ในครัว
6|is|are|am|my key มีดอกเดียว จึงใช้ is
2|close|closes|closing|ประโยคขอร้องใช้กริยารูปเดิม`,
  'a1-6': `
5|An|A|Two|elephant ขึ้นต้นด้วยเสียงสระ จึงใช้ An
6|ride|rides|riding|หลัง can ใช้กริยารูปเดิมเสมอ
8|likes|like|liking|The monkey มีตัวเดียว กริยาเติม -s
3|A|An|Two|bird ขึ้นต้นด้วยเสียงพยัญชนะ และมีตัวเดียว จึงใช้ A`,
  'a1-7': `
4|red dress|dress red|reds dress|คำบอกสีอยู่หน้าคำนาม และไม่เติม -s
2|are|is|am|shoes มีสองข้าง จึงใช้ are
1|This|These|Those|shirt ตัวเดียวใช้ This ถ้าหลายตัวจึงใช้ These
3|has|have|having|He ใช้กับ has`,
  'a1-8': `
1|by|on|with|บอกวิธีเดินทางใช้ by + ยานพาหนะ โดยไม่ใส่ a หรือ the
7|opens|open|opening|The shop มีร้านเดียว กริยาเติม -s
6|Is|Are|Do|a hospital มีแห่งเดียว ถามด้วย Is there
8|on|at|in|ชื่อวันใช้ on เช่น on Sundays`,
  'a2-1': `
1|usually wake|wake usually|am usually wake|คำบอกความถี่วางไว้หน้ากริยาหลัก
5|never does|does never|never do|never อยู่หน้ากริยา และ My brother ใช้ does
7|to relax|relax|relaxes|like ตามด้วย to + กริยารูปเดิม
6|get|got|getting|เล่ากิจวัตรใช้ปัจจุบัน ทั้งสองส่วนของประโยค`,
  'a2-2': `
2|will be|was|is being|tomorrow คือพรุ่งนี้ คาดการณ์ด้วย will be
3|was|is|will be|yesterday คือเมื่อวาน จึงใช้ was
4|broke|break|broken|เกิดขึ้นแล้ว อดีตของ break คือ broke
7|too|enough|to|too + คำคุณศัพท์ + to แปลว่า “เกินไปจนทำไม่ได้”`,
  'a2-3': `
1|forgot|forgotten|forgetting|อดีตของ forget คือ forgot
7|bought|buyed|buying|buy เปลี่ยนรูปเป็น bought ไม่เติม -ed
3|arrived at|arrived to|arrived in|ถึงสถานที่อย่างสนามบินใช้ arrive at
6|take|takes|to take|หลัง should ใช้กริยารูปเดิม`,
  'a2-4': `
3|see|sees|to see|หลัง should ใช้กริยารูปเดิม
6|ate|eated|eaten|อดีตของ eat คือ ate
5|has|have|having|he ใช้กับ has
8|Eating|Eat|Eats|เอากริยามาเป็นประธานให้เติม -ing`,
  'a2-5': `
3|too|enough|to|too อยู่หน้าคำคุณศัพท์ แปลว่า “เกินไป”
6|to return|returning|return|ใช้ to + กริยา บอกจุดประสงค์
7|is full of|is full with|is fully of|full จับคู่กับ of เสมอ
8|for|to|at|ซื้อให้ใครใช้ buy ... for`,
  'a2-6': `
1|explains|explain|explaining|My teacher เป็นคนเดียว กริยาเติม -s
6|a|an|some|บอกอาชีพต้องมี a หรือ an และ pilot ขึ้นต้นด้วยเสียงพยัญชนะ
8|is studying|are studying|studying|กำลังทำอยู่ใช้ is + -ing กับคนเดียว
3|asked|asks|asking|เล่าเรื่องที่เกิดแล้ว กริยาเติม -ed`,
  'a2-7': `
2|painting|paint|to paint|หลัง enjoy ใช้กริยาเติม -ing
3|swimming|swim|to swim|หลัง good at ใช้กริยาเติม -ing
1|to play|play|playing to|learn ตามด้วย to + กริยารูปเดิม
7|went|gone|going|last month คืออดีต ใช้ went`,
  'a2-8': `
1|higher|high|highest|เทียบสองสิ่งด้วย than ใช้ -er
3|most beautiful|more beautiful|beautifulest|ขั้นสุดของคำยาวใช้ the most
2|got lost|get losted|got lose|get lost แปลว่าหลงทาง อดีตคือ got lost
8|fell|falled|felt|อดีตของ fall คือ fell ส่วน felt มาจาก feel`,
  'b1-1': `
2|disappointed|disappointing|disappoint|คนรู้สึกใช้ -ed ส่วนสิ่งที่ทำให้รู้สึกใช้ -ing
5|exhausted|exhausting|exhaust|พูดถึงความรู้สึกของตัวเองใช้ -ed
4|embarrassed|embarrassing|embarrass|เขาเป็นคนรู้สึกอาย จึงใช้ -ed
1|more confident|confidenter|most confident|คำยาวเทียบด้วย more ... than`,
  'b1-2': `
2|has worked|works|is working|เริ่มในอดีตและยังทำอยู่ ใช้ has + ช่อง 3 กับ for
1|to finish|finishing|finish|have to แปลว่าต้อง ตามด้วยกริยารูปเดิม
5|carefully|careful|care|ขยายกริยา read ต้องใช้คำลงท้าย -ly
6|leading|lead|led|หลังคำบุพบทอย่าง after ใช้กริยาเติม -ing`,
  'b1-3': `
6|to back up|backing up|back up|remember to do คือจำไว้ว่าต้องทำ
3|by itself|by it|by himself|robot เป็นสิ่งของ ทำเองได้ใช้ by itself
1|regularly|regular|regularity|ขยายกริยา change ต้องใช้คำลงท้าย -ly
4|is|are|be|signal ในที่นี้นับไม่ได้ จึงใช้ There is`,
  'b1-4': `
1|will waste|wasted|would waste|If + ปัจจุบัน คู่กับ will + กริยา
4|saves|save|saving|ประธานคือการปิดไฟ นับเป็นหนึ่งเรื่อง กริยาจึงเติม -s
7|were passed|was passed|were passing|กฎหมายถูกออก ใช้ be + ช่อง 3 และ laws เป็นพหูพจน์
8|has risen|has rose|has raised|ช่อง 3 ของ rise คือ risen ส่วน raise ต้องมีกรรม`,
  'b1-5': `
4|is shown|is show|shown|โฆษณาถูกฉาย ใช้ be + ช่อง 3
6|be broadcast|broadcast|being broadcast|อนาคตแบบถูกกระทำใช้ will be + ช่อง 3
2|known for|known to|known with|known for แปลว่ามีชื่อเสียงเรื่องนั้น
5|some|any|much|ประโยคบอกเล่ากับของหลายอย่างใช้ some`,
  'b1-6': `
2|got engaged|got engage|got engaging|get + คำคุณศัพท์ คำนี้คือ engaged
4|has never lied|has never lie|never have lied|has + never + ช่อง 3
5|to apologise|apologise|apologising|ought ต้องตามด้วย to
8|passed|passing|to pass|สอบผ่านไปแล้ว จึงใช้อดีต`,
  'b1-7': `
4|must have cost|must has cost|must cost have|เดาเรื่องในอดีตใช้ must have + ช่อง 3
3|under|below|over|สำนวน under the weather แปลว่าไม่ค่อยสบาย เปลี่ยนคำไม่ได้
7|Who spilled|Who did spilled|Who was spilled|เมื่อ Who เป็นประธาน ไม่ต้องใช้ did
6|can't go|can't going|can't to go|หลัง can't ใช้กริยารูปเดิม`,
  'b1-8': `
1|were|am|will be|เรื่องสมมติใช้ were ได้กับทุกประธาน
2|had|have|will have|wish + อดีต ใช้พูดถึงสิ่งที่อยากให้เป็นแต่ไม่ได้เป็น
3|was launched|were launched|was launching|จรวดถูกปล่อย และมีลำเดียว ใช้ was + ช่อง 3
5|the longest|the longer|longest|ขั้นสุดใช้ the + -est`,
  'b2-1': `
3|to change|changing|change|persuade someone to do แปลว่าโน้มน้าวให้ทำ
4|highly|high|highest|ขยายคำคุณศัพท์ด้วย highly แปลว่าอย่างยิ่ง
6|reach|reached|reaching|had to ตามด้วยกริยารูปเดิม
8|agrees|agree|agreeing|everyone นับเป็นเอกพจน์ กริยาเติม -s`,
  'b2-2': `
3|made|did|took|คำที่ใช้คู่กันคือ make a profit
8|went|made|did|คำที่ใช้คู่กันคือ go bankrupt
1|has been|have been|had being|a sharp decline มีหนึ่งครั้ง ใช้ There has been
4|to invest|investing|invest|decide ตามด้วย to + กริยารูปเดิม`,
  'b2-3': `
4|has been tested|has tested|has been testing|วัคซีนถูกทดสอบ ใช้ has been + ช่อง 3
8|was funded|funded|was funding|งานวิจัยได้รับทุน ใช้ was + ช่อง 3 คู่กับ by
7|is heated|is heat|heating|สารถูกทำให้ร้อน ใช้ is + ช่อง 3
2|will examine|will be examined|will examining|นักวิทยาศาสตร์เป็นผู้ลงมือทำ จึงไม่ใช้รูปถูกกระทำ`,
  'b2-4': `
1|will be held|will hold|will be holding|การเลือกตั้งถูกจัดขึ้น ใช้ will be + ช่อง 3
6|have become|has become|have became|rules เป็นพหูพจน์ และช่อง 3 ของ become คือ become
3|to cut|cutting|cut|promise ตามด้วย to + กริยารูปเดิม
5|lives|living|to live|the population นับเป็นหนึ่งกลุ่ม กริยาเติม -s`,
  'b2-5': `
1|too|so|very|too ... to แปลว่า “เกินกว่าจะ”
7|to lend|lending|lend|reluctant ตามด้วย to + กริยารูปเดิม
4|the most|the more|most|ขั้นสุดของคำยาวต้องมี the most
6|has always been|has always be|is always been|has + always + ช่อง 3 คือเป็นมาตลอด`,
  'b2-6': `
1|smoking|smoke|to smoke|หลังกริยาวลี give up ใช้กริยาเติม -ing
3|put off|put on|put out|put off แปลว่าเลื่อนออกไป
5|look after|look for|look at|look after แปลว่าดูแล
6|to get over|getting over|get over|It took + คน + เวลา + to + กริยา`,
  'b2-7': `
1|is based on|is base on|bases on|based on แปลว่าสร้างจาก ใช้รูปถูกกระทำ
3|was carved|carved|was carving|ประติมากรรมถูกแกะ ใช้ was + ช่อง 3
7|called|called as|were called|call + กรรม + คำเรียก ไม่ต้องมี as
6|wrote|has written|writes|เล่าเหตุการณ์ในอดีตทั้งประโยค ใช้ wrote`,
  'b2-8': `
2|would have taken|would take|will have taken|If + had + ช่อง 3 คู่กับ would have + ช่อง 3
1|not learning|not to learn|didn't learn|regret เรื่องที่ผ่านมาแล้วใช้ -ing
3|the best|the better|best|ขั้นสุดของ good คือ the best
7|had changed|had change|has changed|เปลี่ยนไปก่อนที่จะรู้ตัว ใช้ had + ช่อง 3`,
  'c1-1': `
7|for being|to be|of being|criticise ... for ตามด้วย -ing
3|undermine|undermined|to undermine|หลัง could ใช้กริยารูปเดิม
8|to give|giving|gave|fail ตามด้วย to + กริยารูปเดิม
1|has already failed|has already fail|have already failed|the policy เป็นเอกพจน์ ใช้ has + ช่อง 3`,
  'c1-2': `
1|being left|leaving|be left|หลัง about ใช้ -ing และเธอเป็นฝ่ายถูกทิ้ง จึงเป็น being left
4|moving|move|to move|หลังคำบุพบท about ใช้กริยาเติม -ing
2|feel|to feel|feeling|make + คน + กริยารูปเดิม
6|by|for|of|overwhelmed จับคู่กับ by`,
  'c1-3': `
2|will be|is being|has been|within five years หมายถึงอนาคต
6|vulnerable to|vulnerable for|vulnerable by|vulnerable จับคู่กับ to
8|would change|will changed|to change|มองอนาคตจากจุดในอดีต ใช้ would
5|to implement|implementing|implement|It took + เวลา + to + กริยา`,
  'c1-4': `
6|was accused of|was accused for|accused of|accuse จับคู่กับ of และรัฐมนตรีเป็นฝ่ายถูกกล่าวหา
5|depend on|depend of|depend to|depend จับคู่กับ on
1|has pushed up|have pushed up|has push up|Inflation นับไม่ได้ ใช้ has + ช่อง 3
8|must allocate|must to allocate|must allocating|หลัง must ใช้กริยารูปเดิม`,
  'c1-5': `
8|may be|maybe|may to be|ในตำแหน่งกริยาเขียนแยกเป็น may be ส่วน maybe แปลว่าบางที
6|will replace|would replace|replaced|If + ปัจจุบัน คู่กับ will
1|famous for|famous of|famous with|famous จับคู่กับ for
5|would destroy|would destroyed|would be destroy|หลัง would ใช้กริยารูปเดิม`,
  'c1-6': `
5|discuss|discuss about|to discuss|discuss มีกรรมตามได้ทันที ไม่ต้องมี about
7|when it comes to|when it comes|when comes to|ทั้งชุดคือ when it comes to แปลว่าเมื่อพูดถึงเรื่อง
2|to break|for break|broke|บอกจุดประสงค์ใช้ to + กริยารูปเดิม
6|to bite|bite|bites|It is + คำคุณศัพท์ + to + กริยา`,
  'c1-7': `
2|between|among|from|correlation between A and B
6|These|This|That|findings เป็นพหูพจน์ ใช้ These
7|is falling|are falling|falling|demand นับไม่ได้ ใช้ is
1|stand up to|stand up|stand up for|stand up to แปลว่าทนต่อการตรวจสอบ ส่วน stand up for แปลว่าปกป้อง`,
  'c1-8': `
1|have I met|I have met|I met|ขึ้นต้นด้วย Rarely ต้องสลับกริยาช่วยมาหน้าประธาน
2|did she sign|she signed|she did sign|ขึ้นต้นด้วย Only after ต้องสลับ ใช้ did + ประธาน + กริยารูปเดิม
6|did they know|they knew|they did know|ขึ้นต้นด้วย Little ต้องสลับกริยาช่วย
7|had scarcely sat|have scarcely sat|had scarcely sit|เหตุการณ์ที่เกิดก่อนใช้ had + ช่อง 3`,
  'c2-1': `
5|more ephemeral than|more ephemeral as|most ephemeral than|เปรียบเทียบใช้ more ... than
6|have become|has become|have became|Smartphones เป็นพหูพจน์ และช่อง 3 คือ become
7|is|are|be|ประธานจริงคือ The link ไม่ใช่ events จึงใช้ is
8|sounded like|sounded as|sounded|sound like ตามด้วยคำนาม`,
  'c2-2': `
3|both|either|neither|both ... and แปลว่าทั้งสองอย่าง
1|without|with|not|without any แปลว่าโดยไม่มีเลย
4|to insinuate|insinuating|insinuate|try to do แปลว่าพยายามจะทำ
8|has met with|has met by|has meet with|meet with opposition แปลว่าเจอการคัดค้าน`,
  'c2-3': `
8|that|what|who|decision เป็นสิ่งของ เชื่อมด้วย that
2|to win|winning|won|บอกจุดประสงค์ใช้ to + กริยารูปเดิม
7|find|finds|are find|New colleagues เป็นพหูพจน์ กริยาไม่เติม -s
5|in victory|on victory|at victory|ใช้ in กับสภาวะ เช่น in victory, in defeat`,
  'c2-4': `
4|was charged with|was charged for|charged with|charge someone with แปลว่าตั้งข้อหา และพยานเป็นฝ่ายถูกกระทำ
6|equally|equal|equality|ขยายคำคุณศัพท์ culpable ต้องใช้คำลงท้าย -ly
5|could exonerate|could be exonerated|could exonerated|หลักฐานเป็นผู้ทำ และหลัง could ใช้กริยารูปเดิม
1|must be|must being|must to be|หลัง must ใช้กริยารูปเดิม`,
  'c2-5': `
4|remains|remain|remaining|ประธานเป็นทั้งวลี How to pay for it นับเป็นเอกพจน์
1|makes|make|making|more choice นับไม่ได้ กริยาเติม -s
5|proved|was proved|proving|prove + คำคุณศัพท์ แปลว่ากลายเป็นว่า ไม่ต้องมี was
3|are|is|was|Language and cognition มีสองสิ่ง ใช้ are`,
  'c2-6': `
2|hatch|will hatch|to hatch|หลัง before ใช้ปัจจุบันแทนอนาคต ไม่ใช้ will
3|cry|will cry|cried|If + ปัจจุบัน คู่กับ will
5|let's|lets|let|let's ย่อจาก let us ต้องมีเครื่องหมาย ’
7|hang|hangs|hanging|Hundreds of jobs เป็นพหูพจน์ กริยาไม่เติม -s`,
  'c2-7': `
5|too|so|very|too ... to แปลว่า “เกินกว่าจะ”
6|runs|run|running|A quiet melancholy เป็นเอกพจน์ กริยาเติม -s
1|loses|lose|losing|The protagonist เป็นคนเดียว กริยาเติม -s
8|ends with|ends by|ends|end with แปลว่าจบด้วย`,
  'c2-8': `
1|Winning|Win|Won|เอากริยามาเป็นประธานให้เติม -ing
3|has been|have been|has being|advice นับไม่ได้ ใช้ has been
2|less than|less from|least than|เปรียบเทียบใช้ less than
6|to finish|finishing|finish|It took + เวลา + to + กริยา`,
};
for (const id in GRAM) GRAM[id] = GRAM[id].trim().split('\n').map(r => { const [n, a, x, y, why] = r.split('|'); return { w: `${id}-${n}`, a, o: [a, x, y], why }; });
// ตัดประโยครอบคำตอบ: คืน [ก่อน, หลัง]
const gramCut = (s, a) => { const m = new RegExp(`(^|[^A-Za-z'])(${a})(?![A-Za-z'])`).exec(s); return m && [s.slice(0, m.index + m[1].length), s.slice(m.index + m[0].length)]; };
if (typeof module !== 'undefined') module.exports = { GRAM, gramCut };
