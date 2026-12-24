// นิยายแต่งใหม่ไล่ระดับ เรื่องละ 5 ตอน
// บรรทัด: เสียง|อังกฤษ|ไทย · บรรทัดว่าง = ขึ้นย่อหน้า · *คำ|ความหมาย|ภาพ = คำเด่นที่ส่งเข้าบัตรคำได้
// ?คำถาม|คำตอบถูก|ผิด|ผิด|ข้อความในเรื่องที่เป็นหลักฐาน
const STORIES = [
  { id: 'a1', en: 'The Little Blue Door', th: 'ประตูสีฟ้าบานเล็ก', kind: 'แฟนตาซี', bg: '#0b7f92', art: 'door',
    about: 'มีอาเจอประตูสีฟ้าบานจิ๋วหลังต้นไม้ของยาย ข้างในมีเมืองที่ไม่เคยเช้า',
    voices: { N: 'en-US-AvaNeural', M: 'en-US-AnaNeural', P: 'en-GB-ThomasNeural', F: 'en-US-RogerNeural', G: 'en-US-MichelleNeural' },
    chapters: [
      { en: 'The Door', th: 'ประตู', sky: '#bfe6f5', floor: '#7cc45f', scene: [['deciduous-tree', 4, 22, 40], ['door', 46, 20, 14], ['soccer-ball', 62, 12, 10], ['girl', 76, 14, 20]], text: `
N|Mia is ten years old. She lives with her grandma.|มีอาอายุสิบขวบ เธออยู่กับคุณยาย
N|Their house is small, but the garden is big.|บ้านของพวกเธอหลังเล็ก แต่สวนกว้างใหญ่

N|One day, Mia plays with her ball. The ball goes behind an old tree.|วันหนึ่งมีอาเล่นลูกบอล ลูกบอลกลิ้งไปหลังต้นไม้เก่าแก่
N|Mia looks behind the tree. She sees a little blue door!|มีอามองไปหลังต้นไม้ เธอเห็นประตูสีฟ้าบานเล็ก ๆ
M|"Grandma, what is this?"|“ยายจ๋า นี่อะไรคะ”
N|But Grandma is in the kitchen. She does not hear.|แต่ยายอยู่ในครัว ยายไม่ได้ยิน

N|Mia puts her hand on the door. It is warm.|มีอาวางมือบนประตู มันอุ่น
N|Then she hears a small voice.|แล้วเธอก็ได้ยินเสียงเล็ก ๆ
P|"Please help me!"|“ช่วยฉันด้วย!”
N|Mia opens the door.|มีอาเปิดประตู
*garden|สวน|potted-plant
*behind|ข้างหลัง|deciduous-tree
*voice|เสียงพูด|speaking-head
*warm|อุ่น|sun
?ประตูสีฟ้าอยู่ที่ไหน|หลังต้นไม้|ในครัว|ใต้เตียง|Mia looks behind the tree
?ทำไมยายไม่ตอบมีอา|ยายอยู่ในครัวและไม่ได้ยิน|ยายหลับอยู่|ยายไม่อยู่บ้าน|But Grandma is in the kitchen
?มีอาได้ยินอะไรจากประตู|เสียงเล็ก ๆ ขอให้ช่วย|เสียงเพลง|เสียงแมวร้อง|Please help me!` },
      { en: 'Pip', th: 'ปิ๊ป', sky: '#31406b', floor: '#6b4a34', scene: [['window', 8, 50, 22], ['chair', 44, 12, 24], ['mouse', 46, 28, 20], ['candle', 74, 14, 14]], text: `
N|Behind the door, there is a small room. It is dark.|หลังประตูมีห้องเล็ก ๆ ในนั้นมืด
N|A gray mouse sits on a chair. He has a red hat and a candle.|หนูสีเทาตัวหนึ่งนั่งอยู่บนเก้าอี้ เขามีหมวกแดงและเทียนหนึ่งเล่ม
P|"Hello! My name is Pip."|“สวัสดี ฉันชื่อปิ๊ป”
M|"You can talk!"|“เธอพูดได้ด้วย!”
P|"Of course I can talk. Can you help me?"|“แน่นอน ฉันพูดได้ ช่วยฉันได้ไหม”

N|Pip opens a window. Mia looks out. She sees a little town, but there is no sun.|ปิ๊ปเปิดหน้าต่าง มีอามองออกไป เธอเห็นเมืองเล็ก ๆ แต่ไม่มีดวงอาทิตย์
P|"It is always night here. We have a big sun clock, but I lost the key."|“ที่นี่เป็นกลางคืนตลอด เรามีนาฬิกาดวงอาทิตย์เรือนใหญ่ แต่ฉันทำกุญแจหาย”
N|Pip is very sad. Mia takes his little hand.|ปิ๊ปเศร้ามาก มีอาจับมือเล็ก ๆ ของเขา
M|"Don't cry, Pip. We can find it."|“อย่าร้องไห้เลยปิ๊ป เราหามันเจอแน่”
*dark|มืด|new-moon
*candle|เทียน|candle
*town|เมืองเล็ก|houses
*always|เสมอ, ตลอด|infinity
?ปิ๊ปเป็นตัวอะไร|หนู|แมว|กบ|A gray mouse sits on a chair
?เมืองของปิ๊ปมีปัญหาอะไร|เป็นกลางคืนตลอด|ฝนตกทุกวัน|ไม่มีอาหาร|It is always night here
?ปิ๊ปทำอะไรหาย|กุญแจ|หมวก|เทียน|I lost the key` },
      { en: 'The Dark Town', th: 'เมืองมืด', sky: '#22315c', floor: '#2f6f86', scene: [['house', 2, 34, 24], ['house', 24, 36, 18], ['crescent-moon', 74, 62, 14], ['frog', 60, 14, 24]], text: `
N|Mia and Pip walk to the town. The streets are quiet and cold.|มีอากับปิ๊ปเดินไปที่เมือง ถนนเงียบและหนาว
N|They look under the beds. They look in the shoes. They look in the soup!|พวกเขาหาใต้เตียง หาในรองเท้า แล้วก็หาในซุปด้วย!
N|There is no key.|ไม่มีกุญแจเลย

N|An old frog sits by the river.|กบแก่ตัวหนึ่งนั่งอยู่ริมแม่น้ำ
F|"I know about your key. A big animal has it."|“ข้ารู้เรื่องกุญแจของเจ้า สัตว์ตัวใหญ่เอาไป”
M|"What animal?"|“สัตว์อะไรคะ”
F|"It has green eyes and a long tail. It sleeps all day."|“มันมีตาสีเขียวและหางยาว มันนอนทั้งวัน”
N|Mia thinks. Then she smiles.|มีอาคิด แล้วเธอก็ยิ้ม
M|"I know that animal!"|“หนูรู้จักสัตว์ตัวนั้น!”
*quiet|เงียบ|shushing-face
*river|แม่น้ำ|national-park
*frog|กบ|frog
*tail|หาง|monkey
?ในเมืองเป็นอย่างไร|เงียบและหนาว|เสียงดังและร้อน|มีคนเยอะ|The streets are quiet and cold
?ใครบอกเรื่องกุญแจ|กบแก่ริมแม่น้ำ|หมวกแดง|คุณยาย|An old frog sits by the river
?สัตว์ที่มีกุญแจเป็นอย่างไร|ตาเขียว หางยาว|ตาแดง หูยาว|ตัวเล็ก ไม่มีหาง|It has green eyes and a long tail` },
      { en: 'The Cat', th: 'แมว', sky: '#f6dfc4', floor: '#c98f62', scene: [['couch-and-lamp', 4, 14, 46], ['cat', 24, 30, 20], ['fish', 60, 14, 14], ['girl', 76, 12, 20]], text: `
N|Mia runs home. Her cat, Momo, is on the sofa. He is asleep.|มีอาวิ่งกลับบ้าน โมโม่แมวของเธออยู่บนโซฟา มันหลับอยู่
N|Something yellow is under his neck. It is a little gold key!|มีของสีเหลืองอยู่ใต้คอของมัน มันคือกุญแจทองดอกเล็ก!
M|"Momo! You bad cat!"|“โมโม่! เจ้าแมวดื้อ!”
N|Momo opens one green eye. He does not want to give it to her.|โมโม่ลืมตาสีเขียวขึ้นข้างเดียว มันไม่อยากให้เธอ

N|Mia gets a fish from the kitchen. Momo looks at the fish. He looks at Mia.|มีอาหยิบปลามาจากครัว โมโม่มองปลา แล้วมองมีอา
N|He jumps down and eats the fish. Mia takes the key.|มันกระโดดลงมากินปลา มีอาหยิบกุญแจ
M|"Thank you, Momo!"|“ขอบใจนะโมโม่!”
N|She runs back to the blue door.|เธอวิ่งกลับไปที่ประตูสีฟ้า
*asleep|หลับอยู่|sleeping-face
*gold|ทอง, สีทอง|coin
*neck|คอ|giraffe
*sofa|โซฟา|couch-and-lamp
?กุญแจอยู่ที่ไหน|ใต้คอของโมโม่|ใต้โซฟา|ในตัวปลา|Something yellow is under his neck
?มีอาใช้อะไรแลกกุญแจ|ปลา|นม|ลูกบอล|Mia gets a fish from the kitchen
?ตอนแรกโมโม่ยอมให้กุญแจไหม|ไม่ยอม|ยอมทันที|ไม่ได้อยู่บ้าน|He does not want to give it to her` },
      { en: 'Good Morning', th: 'อรุณสวัสดิ์', sky: '#ffc9a3', floor: '#7cc45f', scene: [['sunrise', 28, 26, 44], ['mantelpiece-clock', 6, 18, 24], ['mouse', 62, 12, 14], ['girl', 78, 12, 18]], text: `
N|Pip and Mia climb the tall clock. There are one hundred stairs!|ปิ๊ปกับมีอาปีนขึ้นหอนาฬิกาสูง มีบันไดตั้งหนึ่งร้อยขั้น!
N|Mia puts the key in the clock. She turns it one, two, three times.|มีอาเสียบกุญแจเข้าไปในนาฬิกา เธอหมุนหนึ่ง สอง สามรอบ
N|Tick, tock. Tick, tock.|ติ๊ก ต่อก ติ๊ก ต่อก

N|The sky is pink, then orange, then blue. The sun comes up!|ท้องฟ้าเป็นสีชมพู แล้วก็ส้ม แล้วก็ฟ้า ดวงอาทิตย์ขึ้นแล้ว!
N|All the mice open their windows. They sing and dance.|หนูทุกตัวเปิดหน้าต่าง พวกมันร้องเพลงและเต้นรำ
P|"Good morning, Mia! You are our friend forever."|“อรุณสวัสดิ์มีอา เธอเป็นเพื่อนของเราตลอดไป”

N|Now it is evening. Mia is in the garden, and the blue door is very small.|ตอนนี้เย็นแล้ว มีอาอยู่ในสวน และประตูสีฟ้าก็เล็กนิดเดียว
G|"Mia! Dinner is ready! Where were you?"|“มีอา ข้าวเย็นเสร็จแล้ว หนูไปไหนมา”
N|Mia smiles. There is a little red hat in her hand.|มีอายิ้ม ในมือของเธอมีหมวกแดงใบเล็ก ๆ
*climb|ปีน, ไต่ขึ้น|person-climbing
*stairs|บันได|ladder
*forever|ตลอดไป|two-hearts
*evening|ตอนเย็น|cityscape-at-dusk
?มีอาหมุนกุญแจกี่รอบ|สามรอบ|หนึ่งรอบ|ร้อยรอบ|She turns it one, two, three times
?หลังจากหมุนกุญแจเกิดอะไรขึ้น|ดวงอาทิตย์ขึ้น|ฝนตก|นาฬิกาพัง|The sun comes up!
?ตอนจบในมือมีอามีอะไร|หมวกแดงใบเล็ก|กุญแจทอง|เทียน|There is a little red hat in her hand` },
    ] },

  { id: 'a2', en: 'The Last Bus', th: 'รถเมล์เที่ยวสุดท้าย', kind: 'อบอุ่นหัวใจ', bg: '#2c7d3f', art: 'oncoming-bus',
    about: 'สมุดสีเขียวบนเบาะรถเมล์เขียนว่า “เขียนเรื่องจริงสักอย่าง” แล้วคืนถัดมาก็มีคนตอบ',
    voices: { N: 'en-US-AndrewNeural', I: 'en-US-EmmaNeural', O: 'en-US-RogerNeural', U: 'en-US-JennyNeural', D: 'en-US-ChristopherNeural' },
    chapters: [
      { en: 'The Notebook', th: 'สมุดบันทึก', sky: '#2b3f63', floor: '#56656e', scene: [['cloud-with-rain', 6, 58, 24], ['bus', 28, 12, 50], ['green-book', 82, 12, 13]], text: `
N|Nina worked at a small café after school. Every night, she took the last bus home.|นีน่าทำงานที่ร้านกาแฟเล็ก ๆ หลังเลิกเรียน ทุกคืนเธอนั่งรถเมล์เที่ยวสุดท้ายกลับบ้าน
N|It was always the same: the same bus, the same driver, and almost no passengers.|มันเหมือนเดิมเสมอ รถคันเดิม คนขับคนเดิม และแทบไม่มีผู้โดยสาร

N|One rainy Monday, she saw a green notebook on her seat.|วันจันทร์ที่ฝนตกวันหนึ่ง เธอเห็นสมุดสีเขียวอยู่บนที่นั่งของเธอ
N|There was no name on it. She opened the first page.|ไม่มีชื่อเขียนไว้ เธอเปิดหน้าแรก
N|It said, "Write something true."|ในนั้นเขียนว่า “เขียนเรื่องจริงสักอย่าง”

N|Nina looked around. An old man was sleeping at the back. A nurse was reading a magazine.|นีน่ามองไปรอบ ๆ ชายแก่คนหนึ่งหลับอยู่ข้างหลัง พยาบาลคนหนึ่งกำลังอ่านนิตยสาร
N|She found a pen in her bag and thought for a minute.|เธอหาปากกาเจอในกระเป๋า แล้วคิดอยู่ครู่หนึ่ง
N|Then she wrote, "I love singing, but I am too shy to sing for other people."|แล้วเธอก็เขียนว่า “ฉันรักการร้องเพลง แต่ขี้อายเกินกว่าจะร้องให้คนอื่นฟัง”
N|She left the notebook on the seat and got off the bus.|เธอวางสมุดไว้บนที่นั่ง แล้วลงจากรถ
*notebook|สมุดบันทึก|notebook
*almost|เกือบ, แทบจะ|hourglass-done
*shy|ขี้อาย|face-with-peeking-eye
*seat|ที่นั่ง|seat
?นีน่าพบสมุดที่ไหน|บนที่นั่งในรถเมล์|ในร้านกาแฟ|ในกระเป๋าของเธอ|she saw a green notebook on her seat
?หน้าแรกของสมุดเขียนว่าอะไร|เขียนเรื่องจริงสักอย่าง|ห้ามเปิดอ่าน|กรุณาคืนเจ้าของ|Write something true
?เรื่องจริงของนีน่าคืออะไร|รักการร้องเพลงแต่ขี้อาย|เบื่องานที่ร้าน|ไม่ชอบขึ้นรถเมล์|I love singing, but I am too shy` },
      { en: 'The Answer', th: 'คำตอบ', sky: '#33496f', floor: '#4a5a63', scene: [['seat', 6, 10, 26], ['old-man', 12, 24, 22], ['green-book', 44, 14, 16], ['girl', 70, 12, 22]], text: `
N|The next night, the notebook was there again. Nina sat down quickly and opened it.|คืนถัดมาสมุดอยู่ที่นั่นอีก นีน่ารีบนั่งลงแล้วเปิดดู
N|Under her words, there was a new message in blue ink.|ใต้ข้อความของเธอมีข้อความใหม่เขียนด้วยหมึกสีน้ำเงิน
N|"When I was young, I was shy too. I never told my best friend that I loved her. Don't wait like me."|“ตอนหนุ่ม ๆ ฉันก็ขี้อาย ฉันไม่เคยบอกเพื่อนสนิทว่าฉันรักเธอ อย่ารอเหมือนฉันเลย”

N|Nina read it three times. Who wrote it?|นีน่าอ่านสามรอบ ใครเป็นคนเขียนนะ
N|She looked at the old man. He had a blue pen in his pocket!|เธอมองชายแก่ เขามีปากกาสีน้ำเงินในกระเป๋าเสื้อ!
I|"Excuse me, sir. Is this your notebook?"|“ขอโทษค่ะคุณตา นี่สมุดของคุณตาหรือเปล่าคะ”
O|"No, dear. I only write shopping lists."|“เปล่าจ้ะหนู ตาเขียนแต่รายการซื้อของ”

N|So Nina wrote another line. "There is a music contest on Friday. Should I go?"|นีน่าจึงเขียนอีกบรรทัด “วันศุกร์มีประกวดร้องเพลง ฉันควรไปไหม”
*message|ข้อความ|speech-balloon
*ink|หมึก|fountain-pen
*pocket|กระเป๋าเสื้อ/กางเกง|jeans
*contest|การประกวด, การแข่งขัน|trophy
?คนที่ตอบในสมุดเสียดายเรื่องอะไร|ไม่เคยบอกรักเพื่อนสนิท|ไม่ได้เรียนดนตรี|ทำสมุดหาย|I never told my best friend that I loved her
?ทำไมนีน่าคิดว่าชายแก่เป็นคนเขียน|เขามีปากกาสีน้ำเงิน|เขาถือสมุดอยู่|เขายิ้มให้เธอ|He had a blue pen in his pocket!
?วันศุกร์มีอะไร|การประกวดร้องเพลง|วันเกิดของนีน่า|วันหยุดของร้าน|There is a music contest on Friday` },
      { en: 'Questions', th: 'คำถาม', sky: '#3a4f7a', floor: '#4a5a63', scene: [['woman-health-worker', 8, 10, 28], ['ticket', 44, 44, 16], ['water-wave', 42, 12, 20], ['girl', 70, 12, 22]], text: `
N|On Wednesday, the answer was only one word: "Yes."|วันพุธ คำตอบมีแค่คำเดียว “ไป”
N|Nina laughed out loud. The nurse looked up and smiled at her.|นีน่าหัวเราะออกมาดัง ๆ พยาบาลเงยหน้าขึ้นแล้วยิ้มให้เธอ
I|"Is it you? Are you writing to me?"|“คุณใช่ไหมคะ คุณเขียนถึงฉันหรือเปล่า”
U|"Writing? No, I'm sorry. But I saw that notebook last month. I wrote in it too."|“เขียนเหรอ เปล่าจ้ะ ขอโทษนะ แต่เดือนที่แล้วฉันเห็นสมุดเล่มนั้น ฉันก็เขียนเหมือนกัน”
I|"What did you write?"|“คุณเขียนว่าอะไรคะ”
U|"I wrote that I wanted to see the sea again. The next day, someone put a train ticket between the pages."|“ฉันเขียนว่าอยากเห็นทะเลอีกครั้ง วันรุ่งขึ้นมีคนสอดตั๋วรถไฟไว้ระหว่างหน้ากระดาษ”

N|Nina looked at the notebook in a new way.|นีน่ามองสมุดเล่มนั้นเปลี่ยนไป
N|Somebody on this bus was listening to everyone.|ใครบางคนบนรถคันนี้กำลังรับฟังทุกคนอยู่
*nurse|พยาบาล|woman-health-worker
*everyone|ทุกคน|busts-in-silhouette
*between|ระหว่าง|left-right-arrow
*somebody|ใครบางคน|bust-in-silhouette
?คำตอบวันพุธคืออะไร|ให้ไปประกวด|ไม่ให้ไป|ให้รอปีหน้า|the answer was only one word
?พยาบาลเคยเขียนว่าอยากได้อะไร|อยากเห็นทะเลอีกครั้ง|อยากได้งานใหม่|อยากกลับบ้านเร็ว|I wanted to see the sea again
?พยาบาลได้อะไรในวันรุ่งขึ้น|ตั๋วรถไฟ|ดอกไม้|ปากกา|someone put a train ticket between the pages` },
      { en: 'The Contest', th: 'วันประกวด', sky: '#5b2f5f', floor: '#8a5a34', scene: [['studio-microphone', 42, 10, 16], ['woman-singer', 58, 10, 28], ['musical-notes', 24, 52, 14], ['police-officer', 4, 10, 18]], text: `
N|On Friday evening, Nina stood behind the stage. Her hands were cold, and her heart was beating fast.|เย็นวันศุกร์ นีน่ายืนอยู่หลังเวที มือของเธอเย็น และหัวใจเต้นเร็ว
N|There were two hundred people in the room. She wanted to run away.|มีคนสองร้อยคนอยู่ในห้อง เธออยากวิ่งหนี
N|Then she took the green notebook out of her bag. There was a new line in blue ink.|แล้วเธอก็หยิบสมุดสีเขียวออกจากกระเป๋า มีบรรทัดใหม่เขียนด้วยหมึกสีน้ำเงิน
N|"Sing to one person. The others can listen."|“ร้องให้คนเดียวฟัง คนอื่นก็ฟังไปด้วยได้”

N|Nina walked onto the stage and looked for one friendly face.|นีน่าเดินขึ้นเวที แล้วมองหาใบหน้าที่เป็นมิตรสักคน
N|In the last row, she saw a man in a dark blue uniform. He took off his hat.|ที่แถวสุดท้าย เธอเห็นชายในเครื่องแบบสีน้ำเงินเข้ม เขาถอดหมวกออก
N|It was the bus driver.|เขาคือคนขับรถเมล์
N|She closed her eyes and began to sing.|เธอหลับตาแล้วเริ่มร้องเพลง
*heart|หัวใจ|red-heart
*row|แถว|seat
*uniform|เครื่องแบบ|police-officer
*friendly|เป็นมิตร|smiling-face-with-smiling-eyes
?ก่อนขึ้นเวทีนีน่ารู้สึกอย่างไร|ตื่นเต้นจนอยากหนี|มั่นใจมาก|เบื่อ|She wanted to run away
?สมุดแนะนำให้เธอทำอะไร|ร้องให้คนเดียวฟัง|ร้องเพลงสั้น ๆ|หายใจลึก ๆ|Sing to one person
?ชายในเครื่องแบบคือใคร|คนขับรถเมล์|กรรมการ|ตำรวจ|It was the bus driver` },
      { en: 'The Last Ride', th: 'เที่ยวสุดท้าย', sky: '#1f2f55', floor: '#4a5a63', scene: [['oncoming-bus', 30, 12, 38], ['bouquet', 8, 12, 16], ['musical-notes', 72, 54, 16], ['glowing-star', 10, 66, 9]], text: `
N|Nina didn't win the contest. She came third, but she felt like a queen.|นีน่าไม่ชนะการประกวด เธอได้ที่สาม แต่รู้สึกเหมือนเป็นราชินี
N|That night she ran to the bus stop. The driver opened the door and smiled.|คืนนั้นเธอวิ่งไปที่ป้ายรถเมล์ คนขับเปิดประตูแล้วยิ้ม
I|"It was you. Every night, it was you."|“คุณนี่เอง ทุกคืนเลย เป็นคุณนี่เอง”
D|"I drive people home, but nobody talks anymore. So I bought a notebook."|“ผมขับรถพาคนกลับบ้าน แต่เดี๋ยวนี้ไม่มีใครคุยกันแล้ว ผมเลยซื้อสมุดมาเล่มหนึ่ง”

N|Then Nina saw flowers next to his seat.|แล้วนีน่าก็เห็นดอกไม้ข้างที่นั่งของเขา
D|"Tonight is my last night. I'm sixty-five, and I'm going to visit an old friend. I have something to tell her."|“คืนนี้เป็นคืนสุดท้ายของผม ผมหกสิบห้าแล้ว และผมจะไปหาเพื่อนเก่า ผมมีบางอย่างจะบอกเธอ”

N|Nina opened the notebook and wrote one more true thing: "You helped us all."|นีน่าเปิดสมุดแล้วเขียนเรื่องจริงอีกอย่าง “คุณช่วยพวกเราทุกคน”
N|Then she started to sing, and this time the whole bus sang with her.|แล้วเธอก็เริ่มร้องเพลง และครั้งนี้คนทั้งรถร้องไปกับเธอ
*queen|ราชินี|crown
*visit|ไปเยี่ยม, ไปหา|house-with-garden
*tonight|คืนนี้|night-with-stars
*whole|ทั้งหมด, ทั้ง|hundred-points
?นีน่าได้ที่เท่าไร|ที่สาม|ที่หนึ่ง|ไม่ได้รางวัล|She came third
?ทำไมคนขับถึงซื้อสมุด|เพราะไม่มีใครคุยกันแล้ว|เพราะอยากเป็นนักเขียน|เพราะลืมง่าย|nobody talks anymore
?ผู้อ่านเดาได้ว่าเขาจะบอกอะไรกับเพื่อนเก่า|บอกว่าเขารักเธอ|บอกว่าเขาตกงาน|ขอเงินคืน|I have something to tell her` },
    ] },

  { id: 'b1', en: 'The Island Without Clocks', th: 'เกาะที่ไม่มีนาฬิกา', kind: 'ผจญภัย', bg: '#17407a', art: 'desert-island',
    about: 'พายุพัดไคไปติดเกาะที่ไม่มีใครรู้เวลา สวยเหมือนฝัน จนเขาสังเกตว่าดวงจันทร์ไม่เคยขยับ',
    voices: { N: 'en-US-BrianNeural', K: 'en-US-EricNeural', L: 'en-US-AvaNeural', F: 'en-US-RogerNeural', M: 'en-US-MichelleNeural' },
    chapters: [
      { en: 'The Storm', th: 'พายุ', sky: '#5d7288', floor: '#1c6f8a', scene: [['cloud-with-lightning-and-rain', 8, 52, 30], ['sailboat', 44, 18, 26], ['water-wave', 72, 8, 26]], text: `
N|The sky was clear when Kai left the harbor in his uncle's fishing boat.|ท้องฟ้าแจ่มใสตอนที่ไคออกจากท่าเรือด้วยเรือประมงของลุง
N|He only wanted to catch a few fish before lunch, so he hadn't checked the weather.|เขาแค่อยากจับปลาสักสองสามตัวก่อนมื้อเที่ยง จึงไม่ได้ดูพยากรณ์อากาศ
N|By noon, black clouds had covered the sun, and the waves were taller than the boat.|พอเที่ยงวัน เมฆดำก็บังดวงอาทิตย์ และคลื่นสูงกว่าเรือ

N|Kai held on as tightly as he could, but a huge wave threw him into the water.|ไคเกาะไว้แน่นที่สุด แต่คลื่นยักษ์ก็เหวี่ยงเขาลงน้ำ
N|When he opened his eyes, he was lying on a white beach he had never seen before.|พอลืมตา เขานอนอยู่บนหาดสีขาวที่ไม่เคยเห็นมาก่อน
N|His phone was dead, and his watch had stopped at 12:07.|โทรศัพท์ดับ และนาฬิกาข้อมือหยุดที่ 12:07

N|A girl with bare feet was standing over him, holding a coconut.|เด็กสาวเท้าเปล่าคนหนึ่งยืนก้มมองเขา ในมือถือมะพร้าว
L|"You're late. We've been expecting you."|“เธอมาช้านะ พวกเรารอเธออยู่”
K|"Who are you? Where am I?"|“เธอเป็นใคร ที่นี่ที่ไหน”
L|"My name is Lani. Come on, or you'll miss breakfast."|“ฉันชื่อลานี มาเร็ว เดี๋ยวพลาดมื้อเช้า”
N|"Breakfast?" thought Kai. "But it's the middle of the day."|“มื้อเช้าเหรอ” ไคคิด “แต่นี่กลางวันแสก ๆ เลยนะ”
*harbor|ท่าเรือ|anchor
*tightly|แน่น|handshake
*bare|เปล่าเปลือย|foot
*coconut|มะพร้าว|coconut
?Why was Kai surprised by the storm?|He hadn't checked the weather.|His uncle had lied to him.|He was asleep in the boat.|he hadn't checked the weather
?What had happened to his watch?|It had stopped at 12:07.|He had lost it in the sea.|It showed the wrong day.|his watch had stopped at 12:07
?What was strange about Lani's words?|She talked about breakfast at midday.|She spoke another language.|She knew his uncle.|you'll miss breakfast` },
      { en: 'No Clocks', th: 'ไม่มีนาฬิกา', sky: '#f9bf90', floor: '#ffe2a4', scene: [['palm-tree', 4, 16, 34], ['hut', 38, 18, 26], ['fire', 66, 12, 12], ['turtle', 80, 10, 16]], text: `
N|The village was built around an enormous tree. Everyone seemed relaxed, and nobody was in a hurry.|หมู่บ้านสร้างล้อมรอบต้นไม้ยักษ์ ทุกคนดูผ่อนคลาย ไม่มีใครรีบร้อน
N|People ate when they were hungry and slept when they were tired.|ผู้คนกินเมื่อหิว และนอนเมื่อเหนื่อย
K|"What time is it?"|“ตอนนี้กี่โมงแล้วครับ”
N|The old fisherman looked confused, as if Kai had spoken a foreign language.|ชาวประมงแก่ทำหน้างง ราวกับไคพูดภาษาต่างประเทศ
F|"Time? We don't keep any of that here."|“เวลารึ ที่นี่เราไม่เก็บของพรรค์นั้นไว้หรอก”

N|At first, Kai thought it was wonderful. There was no school, no homework, and no alarm in the morning.|ตอนแรกไคคิดว่ามันวิเศษมาก ไม่มีโรงเรียน ไม่มีการบ้าน ไม่มีเสียงปลุกตอนเช้า
N|He swam with turtles, learned to climb trees, and told stories by the fire.|เขาว่ายน้ำกับเต่า หัดปีนต้นไม้ และเล่าเรื่องข้างกองไฟ
N|But on the third night, he noticed something strange.|แต่ในคืนที่สาม เขาสังเกตเห็นบางอย่างแปลก ๆ
N|The moon hadn't moved at all since he arrived.|ดวงจันทร์ไม่ขยับเลยตั้งแต่เขามาถึง
*enormous|ใหญ่มหึมา|sauropod
*hurry|ความรีบร้อน|person-running
*confused|งุนงง, สับสน|confused-face
*strange|แปลก|flying-saucer
?How did people decide when to eat?|They ate when they felt hungry.|They looked at the sun.|A bell told them.|People ate when they were hungry
?How did Kai feel about the island at first?|He thought it was wonderful.|He was bored.|He was afraid of the people.|Kai thought it was wonderful
?What did he notice on the third night?|The moon was not moving.|The village was empty.|The fire had gone out.|The moon hadn't moved at all` },
      { en: 'The Names on the Tree', th: 'ชื่อบนต้นไม้', sky: '#16264d', floor: '#2f5a45', scene: [['deciduous-tree', 24, 14, 50], ['full-moon', 76, 60, 15], ['boy', 6, 10, 18], ['girl', 78, 10, 18]], text: `
N|Kai couldn't sleep, so he walked to the great tree alone.|ไคนอนไม่หลับ จึงเดินไปที่ต้นไม้ใหญ่ตามลำพัง
N|Hundreds of names were carved into its trunk, and next to each name was a date.|มีชื่อหลายร้อยชื่อสลักอยู่บนลำต้น และข้างแต่ละชื่อมีวันที่
N|He found Lani's name near the bottom. The date beside it was 1954.|เขาเจอชื่อลานีใกล้โคนต้น ปีที่อยู่ข้าง ๆ คือ 1954

K|"That's impossible. She's about fifteen."|“เป็นไปไม่ได้ เธออายุราวสิบห้าเองนะ”
L|"I was fifteen when my ship sank."|“ฉันอายุสิบห้าตอนที่เรือของฉันจม”
N|Lani stepped out of the shadows. For the first time, she wasn't smiling.|ลานีก้าวออกมาจากเงามืด เป็นครั้งแรกที่เธอไม่ยิ้ม
L|"Nobody gets older here, Kai. But nobody ever goes home, either."|“ที่นี่ไม่มีใครแก่ขึ้นหรอกไค แต่ก็ไม่มีใครได้กลับบ้านเหมือนกัน”
K|"My family must be looking for me!"|“ครอบครัวฉันต้องกำลังตามหาฉันอยู่แน่!”
L|"They are. Out there, a whole month has passed since you arrived."|“ใช่ ข้างนอกนั่นผ่านไปหนึ่งเดือนเต็มแล้วตั้งแต่เธอมาถึง”
*trunk|ลำต้น|wood
*date|วันที่|calendar
*impossible|เป็นไปไม่ได้|no-entry
*ship|เรือใหญ่|ship
?What was written next to each name?|A date|A country|A number of days|next to each name was a date
?Why was Kai shocked by the year 1954?|Lani looked only fifteen.|The tree was younger than that.|It was his father's birthday.|She's about fifteen
?How long had passed in the outside world?|A month|Three days|A year|a whole month has passed` },
      { en: 'The Choice', th: 'ทางเลือก', sky: '#2a2f5f', floor: '#e3c58c', scene: [['watch', 40, 22, 24], ['full-moon', 74, 60, 15], ['boy', 10, 12, 20], ['spiral-shell', 74, 12, 9]], text: `
L|"There is one way to leave. You have to start your watch again."|“มีทางออกอยู่ทางเดียว เธอต้องทำให้นาฬิกาเดินอีกครั้ง”
K|"Is that all?"|“แค่นั้นเองเหรอ”
L|"It isn't as easy as it sounds. When it starts, you'll remember everything you have to lose. That's why most people stop trying."|“มันไม่ง่ายอย่างที่ฟังดู พอมันเดิน เธอจะนึกถึงทุกอย่างที่เธออาจสูญเสีย คนส่วนใหญ่ถึงเลิกพยายาม”

N|Kai sat on the beach and held the watch in his hand. It had belonged to his father.|ไคนั่งบนหาด กำนาฬิกาไว้ในมือ มันเคยเป็นของพ่อเขา
N|He thought about his mother's cooking, his noisy little brother, and even his terrible math teacher.|เขาคิดถึงกับข้าวฝีมือแม่ น้องชายจอมเสียงดัง และแม้แต่ครูเลขแสนโหด
N|Life at home was often difficult, but it was his.|ชีวิตที่บ้านมักจะลำบาก แต่มันเป็นชีวิตของเขา

N|He took a deep breath and turned the tiny wheel on the side of the watch.|เขาสูดหายใจลึก แล้วหมุนเม็ดมะยมเล็กจิ๋วข้างนาฬิกา
N|Nothing happened.|ไม่มีอะไรเกิดขึ้น
N|Then he heard it: a single, quiet tick.|แล้วเขาก็ได้ยิน เสียงติ๊กเบา ๆ หนึ่งครั้ง
N|The moon began to move.|ดวงจันทร์เริ่มเคลื่อน
*lose|สูญเสีย, ทำหาย|money-with-wings
*noisy|เสียงดัง, หนวกหู|loudspeaker
*breath|ลมหายใจ|wind-face
*tiny|เล็กจิ๋ว|ant
?What must Kai do to leave?|Make his watch work again|Build a new boat|Carve his name on the tree|You have to start your watch again
?Why do most people stop trying?|They remember what they could lose.|They cannot find a watch.|They are not allowed to leave.|you'll remember everything you have to lose
?Whose watch was it originally?|His father's|His uncle's|Lani's|It had belonged to his father` },
      { en: 'Twelve-oh-eight', th: 'สิบสองนาฬิกาแปดนาที', sky: '#d9ecf3', floor: '#b9ced4', scene: [['hospital', 4, 20, 32], ['bed', 38, 12, 30], ['coconut', 84, 12, 10], ['girl', 72, 12, 18]], text: `
N|"Come with me!" Kai shouted as the wind grew stronger.|“มากับฉันสิ!” ไคตะโกนขณะที่ลมแรงขึ้นเรื่อย ๆ
N|Lani shook her head, but there were tears in her eyes.|ลานีส่ายหน้า แต่มีน้ำตาคลออยู่ในตา
L|"Everyone I knew is gone. What would I do there?"|“ทุกคนที่ฉันรู้จักจากไปหมดแล้ว ฉันจะไปทำอะไรที่นั่น”
K|"You would find out. That's the whole point."|“เดี๋ยวเธอก็รู้เอง นั่นแหละคือหัวใจของมัน”

N|The sea rose around them. Kai reached out his hand, and everything went white.|ทะเลเอ่อขึ้นรอบตัวพวกเขา ไคยื่นมือออกไป แล้วทุกอย่างก็ขาวโพลน
N|He woke up in a hospital bed. His mother was holding his hand, and his watch said 12:08.|เขาตื่นขึ้นบนเตียงโรงพยาบาล แม่กุมมือเขาอยู่ และนาฬิกาบอกเวลา 12:08
M|"You were missing for thirty-one days."|“ลูกหายไปสามสิบเอ็ดวัน”

N|Kai looked at the window, feeling a little sad. Perhaps it had only been a dream.|ไคมองไปที่หน้าต่าง รู้สึกเศร้านิด ๆ บางทีมันอาจเป็นแค่ความฝัน
N|Then somebody knocked on the door.|แล้วก็มีคนเคาะประตู
N|A girl with bare feet was standing there, holding a coconut and looking completely lost.|เด็กสาวเท้าเปล่ายืนอยู่ตรงนั้น ในมือถือมะพร้าว ท่าทางงุนงงสุดขีด
L|"Excuse me. What time is it?"|“ขอโทษนะ ตอนนี้กี่โมงแล้ว”
*wind|ลม|leaf-fluttering-in-wind
*missing|หายไป, สูญหาย|magnifying-glass-tilted-left
*perhaps|บางที, อาจจะ|thinking-face
*completely|อย่างสิ้นเชิง|check-mark-button
?Why didn't Lani want to go at first?|Everyone she knew was gone.|She was afraid of the sea.|She was angry with Kai.|Everyone I knew is gone
?How long had Kai been missing?|Thirty-one days|Three days|One minute|You were missing for thirty-one days
?What shows that the island was real?|Lani came to the hospital.|His mother had seen it.|His phone had photos.|A girl with bare feet was standing there` },
    ] },

  { id: 'b2', en: 'The Voice in Room 9', th: 'เสียงในห้องหมายเลข 9', kind: 'ลึกลับระทึกขวัญ', bg: '#7d2b22', art: 'studio-microphone',
    about: 'คลาราเปิดเทปปี 1987 แล้วได้ยินเสียงของตัวเอง ทั้งที่ตอนนั้นเธอยังไม่เกิด',
    voices: { N: 'en-GB-LibbyNeural', C: 'en-GB-SoniaNeural', V: 'en-GB-SoniaNeural', D: 'en-GB-RyanNeural' },
    chapters: [
      { en: 'Tape 114', th: 'เทปหมายเลข 114', sky: '#2a2233', floor: '#4b3a35', scene: [['videocassette', 10, 14, 24], ['headphone', 40, 20, 24], ['level-slider', 70, 14, 20], ['mantelpiece-clock', 44, 60, 12]], text: `
N|Clara Voss had been restoring old recordings for six years, and she had learned to enjoy the silence between sounds.|คลารา วอสส์ ซ่อมแซมเทปบันทึกเสียงเก่ามาหกปี และเธอเรียนรู้ที่จะเพลิดเพลินกับความเงียบระหว่างเสียง
N|The radio station was about to be demolished, so she had been hired to save whatever was left in its archive.|สถานีวิทยุกำลังจะถูกรื้อ เธอจึงถูกจ้างมาเก็บรักษาทุกอย่างที่ยังเหลือในห้องเก็บเอกสาร
N|Most of the tapes were dull: weather reports, interviews with farmers, advertisements for shops that had closed decades ago.|เทปส่วนใหญ่น่าเบื่อ ทั้งรายงานอากาศ บทสัมภาษณ์ชาวนา และโฆษณาร้านที่ปิดไปหลายสิบปีแล้ว

N|It was nearly midnight when she played tape 114. The label said "Room 9, October 1987."|เกือบเที่ยงคืนแล้วตอนที่เธอเปิดเทป 114 ป้ายเขียนว่า “ห้อง 9 ตุลาคม 1987”
N|For a few seconds there was only a hiss. Then a woman began to speak.|สองสามวินาทีแรกมีแต่เสียงซ่า แล้วผู้หญิงคนหนึ่งก็เริ่มพูด
N|Clara's hand froze above the controls.|มือของคลาราชะงักค้างเหนือแผงควบคุม
N|The accent, the rhythm, even the slight pause before difficult words were unmistakable.|ทั้งสำเนียง จังหวะ แม้แต่การหยุดนิดหนึ่งก่อนคำยาก ไม่มีทางผิดแน่
N|It was her own voice.|มันคือเสียงของเธอเอง
V|"Clara, if you're hearing this, they never found what I hid."|“คลารา ถ้าเธอได้ยินเสียงนี้ แปลว่าพวกเขาไม่เคยเจอสิ่งที่ฉันซ่อนไว้”

N|Clara had been born in 1988.|คลาราเกิดปี 1988
*archive|คลังเอกสารเก่า|file-cabinet
*dull|น่าเบื่อ, ทึบ|yawning-face
*accent|สำเนียง|speaking-head
*silence|ความเงียบ|muted-speaker
?Why had Clara been hired?|To save recordings before the building was demolished|To repair the radio transmitter|To interview local farmers|she had been hired to save whatever was left
?What shocked her about tape 114?|The voice sounded exactly like hers.|It was completely silent.|It had been recorded that morning.|It was her own voice
?Why does the last sentence matter?|She was born after the recording was made.|It was her birthday that night.|She was older than she thought.|Clara had been born in 1988` },
      { en: 'There Is No Room 9', th: 'ไม่มีห้อง 9', sky: '#3b3444', floor: '#6b5a4a', scene: [['door', 6, 14, 18], ['door', 76, 14, 18], ['old-man', 30, 10, 22], ['straight-ruler', 56, 30, 14]], text: `
N|The next morning she asked the caretaker, Mr. Doyle, how to get to Room 9.|เช้าวันรุ่งขึ้นเธอถามคุณดอยล์ ผู้ดูแลอาคาร ว่าไปห้อง 9 อย่างไร
N|He had worked in the building since he was nineteen, and he usually enjoyed answering questions.|เขาทำงานในตึกนี้ตั้งแต่อายุสิบเก้า และปกติชอบตอบคำถาม
N|"There is no Room 9," he said, a little too quickly. "The numbers go from eight to ten. They always have."|“ไม่มีห้อง 9” เขาตอบ เร็วเกินไปนิด “เลขห้องข้ามจากแปดไปสิบ เป็นแบบนี้มาตลอด”
C|"Don't you think that's odd?"|“คุณไม่คิดว่ามันแปลกเหรอคะ”
D|"I think some things are better left alone, Miss Voss."|“ผมคิดว่าบางเรื่องปล่อยไว้เฉย ๆ จะดีกว่าครับ คุณวอสส์”

N|Clara waited until he had gone to lunch, and then she measured the corridor.|คลารารอจนเขาไปกินมื้อเที่ยง แล้วจึงวัดความยาวทางเดิน
N|Between Room 8 and Room 10 there were almost four metres of wall that didn't appear on any plan.|ระหว่างห้อง 8 กับห้อง 10 มีผนังยาวเกือบสี่เมตรที่ไม่ปรากฏบนแบบแปลนใด ๆ
N|She knocked. Instead of the dull sound of brick, she heard an echo.|เธอเคาะ แทนที่จะเป็นเสียงทึบของอิฐ เธอกลับได้ยินเสียงก้อง
N|Somebody had gone to a lot of trouble to make a room disappear.|ใครบางคนลงแรงไปมากเพื่อทำให้ห้องหนึ่งหายไป
*caretaker|ผู้ดูแลอาคาร|broom
*corridor|ทางเดินในอาคาร|door
*brick|อิฐ|brick
*echo|เสียงก้อง|speaker-high-volume
?What suggested that Mr. Doyle was hiding something?|He answered too quickly.|He refused to speak.|He laughed at her.|a little too quickly
?What did Clara discover by measuring?|There was unexplained wall between two rooms.|The corridor was too short.|Room 10 was larger than Room 8.|almost four metres of wall
?What did the echo mean?|There was an empty space behind the wall.|The wall was made of solid brick.|Someone was knocking back.|Instead of the dull sound of brick` },
      { en: 'The Fire', th: 'ไฟไหม้', sky: '#4a2a2a', floor: '#3a2a2a', scene: [['newspaper', 8, 14, 28], ['fire', 42, 16, 24], ['magnifying-glass-tilted-left', 70, 24, 20]], text: `
N|Old newspapers filled in part of the story. In October 1987, a fire had damaged the second floor of the station.|หนังสือพิมพ์เก่าช่วยเติมเรื่องราวบางส่วน เดือนตุลาคม 1987 ไฟไหม้ทำให้ชั้นสองของสถานีเสียหาย
N|One employee, a journalist called Helen Marsh, was reported missing and was never seen again.|พนักงานคนหนึ่ง นักข่าวชื่อเฮเลน มาร์ช ถูกแจ้งว่าหายตัวไป และไม่มีใครพบเธออีกเลย
N|According to the article, she had been investigating a chemical company that was also the station's biggest sponsor.|ตามเนื้อข่าว เธอกำลังสืบเรื่องบริษัทเคมีแห่งหนึ่งซึ่งเป็นผู้สนับสนุนรายใหญ่ที่สุดของสถานีด้วย

N|There was a photograph. Clara stared at it until the letters around it blurred.|มีรูปถ่ายหนึ่งใบ คลาราจ้องมันจนตัวหนังสือรอบ ๆ พร่าเลือน
N|The woman had her eyes, her chin, and the same crooked smile.|ผู้หญิงในรูปมีดวงตาของเธอ คางของเธอ และรอยยิ้มเบี้ยว ๆ แบบเดียวกัน
N|Clara had always known that she was adopted. Her parents had told her that her birth mother had left no name.|คลารารู้มาตลอดว่าเธอเป็นลูกบุญธรรม พ่อแม่บอกว่าแม่ผู้ให้กำเนิดไม่ได้ทิ้งชื่อไว้
N|She took out her phone and listened to the recording again, this time to the very end.|เธอหยิบโทรศัพท์ออกมาฟังเสียงที่บันทึกไว้อีกครั้ง คราวนี้ฟังจนจบ
V|"Look behind the voice. That's where I've always been."|“มองหลังเสียงนั้น ฉันอยู่ตรงนั้นมาตลอด”
*photograph|รูปถ่าย|framed-picture
*sponsor|ผู้สนับสนุนทุน|money-bag
*chin|คาง|man-beard
*crooked|เบี้ยว, คด|wavy-dash
?What was Helen Marsh doing before she disappeared?|Investigating a chemical company|Training a new presenter|Planning to buy the station|she had been investigating a chemical company
?Why was her investigation awkward for the station?|The company was its biggest sponsor.|She had no permission to travel.|Her articles were boring.|the station's biggest sponsor
?What does the photograph suggest?|Helen was Clara's birth mother.|Clara had met Helen before.|The newspaper had made a mistake.|The woman had her eyes, her chin` },
      { en: 'Behind the Voice', th: 'หลังเสียงนั้น', sky: '#241d2b', floor: '#3b2f33', scene: [['loudspeaker', 6, 40, 22], ['flashlight', 32, 14, 18], ['card-file-box', 54, 12, 20], ['old-man', 78, 10, 20]], text: `
N|"Behind the voice" could only mean one thing. In the old studio, the loudspeakers were built into the wall.|“หลังเสียง” หมายความได้อย่างเดียว ในสตูดิโอเก่า ลำโพงฝังอยู่ในผนัง
N|Clara unscrewed the left one with shaking hands. Behind it was a narrow gap, just wide enough for a person to squeeze through.|คลาราไขลำโพงตัวซ้ายออกด้วยมือสั่น ๆ ข้างหลังมีช่องแคบ กว้างพอให้คนเบียดตัวผ่านไปได้พอดี
N|Room 9 smelled of dust and smoke. There was a desk, a broken chair, and a metal box that the flames hadn't reached.|ห้อง 9 มีกลิ่นฝุ่นและควัน มีโต๊ะ เก้าอี้หัก และกล่องโลหะที่เปลวไฟลามไปไม่ถึง
N|Inside lay a bundle of documents proving that the company had poisoned the town's water and paid people to keep quiet.|ข้างในมีเอกสารมัดหนึ่ง พิสูจน์ว่าบริษัททำให้น้ำของเมืองปนเปื้อนพิษ และจ่ายเงินให้คนปิดปาก

N|Then the floor creaked behind her.|แล้วพื้นข้างหลังเธอก็ลั่นเอี๊ยด
D|"I told you to leave it alone."|“ผมบอกคุณแล้วว่าให้ปล่อยมันไว้”
N|Mr. Doyle looked neither angry nor surprised. He simply looked exhausted.|คุณดอยล์ไม่ได้ดูโกรธหรือแปลกใจ เขาแค่ดูเหนื่อยล้าเหลือเกิน
D|"I've been guarding this wall for more than thirty years."|“ผมเฝ้ากำแพงนี้มากว่าสามสิบปี”
*narrow|แคบ|left-right-arrow
*gap|ช่องว่าง|hole
*dust|ฝุ่น|dashing-away
*bundle|มัด, ห่อ|scroll
?Where was the entrance to Room 9?|Behind a loudspeaker|Under the corridor floor|Inside Room 10|Behind it was a narrow gap
?What did the documents prove?|The company had poisoned the water.|Helen had started the fire.|The station owed money.|the company had poisoned the town's water
?How did Mr. Doyle seem when he found her?|Worn out|Furious|Astonished|He simply looked exhausted` },
      { en: 'On Air', th: 'ออกอากาศ', sky: '#1f2a44', floor: '#4b3a35', scene: [['studio-microphone', 40, 10, 20], ['satellite-antenna', 6, 20, 26], ['telephone', 70, 12, 22]], text: `
C|"You covered it up. You let everyone believe she was dead."|“คุณปกปิดเรื่องนี้ คุณปล่อยให้ทุกคนเชื่อว่าเธอตายแล้ว”
D|"I built that wall because she asked me to. If they had found the evidence, they would have found her, too."|“ผมสร้างกำแพงนั้นเพราะเธอขอ ถ้าพวกมันเจอหลักฐาน พวกมันก็จะเจอเธอด้วย”
N|It took Clara a moment to understand what he was saying.|คลาราใช้เวลาครู่หนึ่งกว่าจะเข้าใจสิ่งที่เขาพูด
C|"You mean she survived?"|“คุณหมายความว่าเธอรอดเหรอ”
D|"She got out that night, and she was expecting you. She gave you up so that nobody could use you to reach her."|“เธอหนีออกมาได้คืนนั้น และตอนนั้นเธอกำลังท้องคุณ เธอยอมยกคุณให้คนอื่น เพื่อไม่ให้ใครใช้คุณตามหาเธอได้”

N|Clara could have gone to the police. Instead, she switched on the old transmitter and read every page aloud to the whole town.|คลาราจะไปหาตำรวจก็ได้ แต่เธอกลับเปิดเครื่องส่งสัญญาณเก่า แล้วอ่านทุกหน้าให้คนทั้งเมืองฟัง
N|When she had finished, the studio telephone rang.|พอเธออ่านจบ โทรศัพท์ในสตูดิโอก็ดังขึ้น
N|Nobody had that number any more. Nobody, that is, except the people who had once worked there.|ไม่มีใครมีเบอร์นั้นอีกแล้ว ไม่มีใครเลย นอกจากคนที่เคยทำงานที่นั่น
N|Clara picked it up, and for a while neither of them spoke.|คลารายกหูขึ้น และครู่หนึ่งที่ไม่มีใครพูดอะไร
V|"You have my voice," the woman said at last.|“ลูกมีเสียงเหมือนแม่เลย” ผู้หญิงคนนั้นพูดขึ้นในที่สุด
*studio|ห้องอัดเสียง|control-knobs
*transmitter|เครื่องส่งสัญญาณ|satellite-antenna
*aloud|ออกเสียงดัง|loudspeaker
*moment|ชั่วขณะ|stopwatch
?Why did Mr. Doyle build the wall?|Helen asked him to.|The company paid him.|The fire had made it necessary.|I built that wall because she asked me to
?Why did Helen give Clara up?|To stop anyone using her to find Helen|Because she had no money|Because Mr. Doyle insisted|nobody could use you to reach her
?Who is most likely on the phone at the end?|Clara's mother|The police|The owner of the company|You have my voice` },
    ] },

  { id: 'c1', en: "The Town That Wasn't There", th: 'เมืองที่ไม่มีอยู่จริง', kind: 'วรรณกรรมร่วมสมัย', bg: '#5b4a9e', art: 'world-map',
    about: 'พ่อของไอริสแต่งเมืองปลอมไว้บนแผนที่เพื่อดักคนลอกงาน วันหนึ่งมีจดหมายส่งมาจากเมืองนั้น',
    voices: { N: 'en-GB-SoniaNeural', I: 'en-GB-SoniaNeural', W: 'en-US-MichelleNeural' },
    chapters: [
      { en: 'A Trap for Thieves', th: 'กับดักหัวขโมย', sky: '#e9dfc7', floor: '#8a5a34', scene: [['world-map', 6, 16, 40], ['envelope', 52, 14, 18], ['desktop-computer', 72, 14, 24]], text: `
N|Every map contains a lie. My father taught me that before he taught me to ride a bicycle.|แผนที่ทุกแผ่นมีเรื่องโกหกซ่อนอยู่ พ่อสอนฉันเรื่องนี้ก่อนจะสอนให้ปั่นจักรยานเสียอีก
N|Cartographers, he explained, invent a street or a village here and there, so that anyone who copies their work can be caught red-handed.|พ่ออธิบายว่านักทำแผนที่จะแต่งถนนหรือหมู่บ้านขึ้นมาประปราย เพื่อให้จับคนที่ลอกงานได้คาหนังคาเขา
N|His own invention was a town called Wren Hollow, which he had placed at the end of a road that led nowhere in particular.|สิ่งที่พ่อแต่งขึ้นคือเมืองชื่อเรนฮอลโลว์ ซึ่งพ่อวางไว้สุดถนนที่ไม่ได้มุ่งไปไหนเป็นพิเศษ

N|When he died, I inherited his desk, his debts, and his position at the firm.|เมื่อพ่อเสีย ฉันรับช่วงต่อทั้งโต๊ะทำงาน หนี้สิน และตำแหน่งของพ่อที่บริษัท
N|My first task was a tedious one: to strip the old errors out of the digital edition.|งานแรกของฉันแสนน่าเบื่อ คือลบข้อผิดพลาดเก่า ๆ ออกจากฉบับดิจิทัล
N|I had just highlighted Wren Hollow, and my finger was hovering over the key, when the morning post arrived.|ฉันเพิ่งเลือกเรนฮอลโลว์ไว้ นิ้วกำลังลอยอยู่เหนือปุ่ม ตอนที่จดหมายรอบเช้ามาถึง

N|Among the bills was a cream envelope addressed to my father in an elegant hand.|ท่ามกลางใบเรียกเก็บเงินมีซองสีครีมจ่าหน้าถึงพ่อด้วยลายมืองดงาม
N|There was nothing remarkable about it, apart from the postmark.|ไม่มีอะไรน่าสะดุดตา นอกจากตราประทับไปรษณีย์
N|It had been sent from Wren Hollow.|มันถูกส่งมาจากเรนฮอลโลว์
*particular|เฉพาะเจาะจง|bullseye
*tedious|น่าเบื่อหน่าย, ซ้ำซาก|yawning-face
*envelope|ซองจดหมาย|envelope
*elegant|งดงามมีรสนิยม|fountain-pen
?Why do cartographers add false places?|To catch people who copy their maps|To amuse their children|To fill empty areas|anyone who copies their work can be caught red-handed
?What was the narrator about to do when the post came?|Delete Wren Hollow|Sell her father's desk|Print a new edition|my finger was hovering over the key
?What made the letter extraordinary?|It came from a town that had been invented.|It contained a large bill.|It was written by her father.|It had been sent from Wren Hollow` },
      { en: 'The End of the Road', th: 'สุดถนน', sky: '#c9d8e6', floor: '#8fae6b', scene: [['house-with-garden', 34, 22, 30], ['automobile', 6, 8, 22], ['rose', 72, 12, 10], ['woman-farmer', 80, 12, 18]], text: `
N|The letter consisted of a single sentence: "You promised you would come back before the apples were picked."|จดหมายมีเพียงประโยคเดียว “คุณสัญญาว่าจะกลับมาก่อนเก็บแอปเปิล”
N|I told myself it was a prank, and a rather cruel one. Nevertheless, by Friday I was driving north with the map spread across the passenger seat.|ฉันบอกตัวเองว่าเป็นเรื่องแกล้งกัน และใจร้ายพอดู แต่ถึงอย่างนั้น พอวันศุกร์ฉันก็ขับรถขึ้นเหนือ โดยกางแผนที่ไว้บนเบาะข้าง

N|The road grew narrower with every mile, until the tarmac gave way to gravel and the gravel to grass.|ถนนแคบลงทุกไมล์ จนยางมะตอยกลายเป็นกรวด และกรวดกลายเป็นหญ้า
N|According to every satellite image I had consulted, there should have been nothing ahead of me but fields.|ตามภาพถ่ายดาวเทียมทุกใบที่ฉันเปิดดู ข้างหน้าไม่ควรมีอะไรนอกจากทุ่งหญ้า
N|Instead, there was a signpost, freshly painted, and beyond it a cluster of stone cottages with smoke curling from their chimneys.|แต่กลับมีป้ายบอกทางที่เพิ่งทาสีใหม่ และเลยไปเป็นกลุ่มกระท่อมหิน มีควันลอยม้วนจากปล่องไฟ

N|A woman was pruning roses beside the gate. She straightened up and studied my face.|ผู้หญิงคนหนึ่งกำลังตัดแต่งกุหลาบข้างประตูรั้ว เธอยืดตัวขึ้นแล้วพินิจหน้าฉัน
W|"You must be Iris. You have his way of looking at things as though they might move."|“เธอคงเป็นไอริส เธอมองสิ่งต่าง ๆ แบบเดียวกับเขา ราวกับว่ามันอาจขยับได้”
*cruel|ใจร้าย|angry-face-with-horns
*gravel|กรวด|rock
*nevertheless|ถึงอย่างนั้นก็ตาม|counterclockwise-arrows-button
*cluster|กลุ่มก้อน|grapes
?How did the narrator first explain the letter?|As a cruel joke|As a printing error|As a message from a client|I told myself it was a prank
?What did the satellite images show at that place?|Only fields|A ruined village|A new motorway|nothing ahead of me but fields
?How did the woman recognise Iris?|By the way she looked at things|By her car|By a photograph|You have his way of looking at things` },
      { en: 'How to Build a Lie', th: 'วิธีสร้างเรื่องโกหก', sky: '#f0d9b8', floor: '#a9805a', scene: [['teapot', 10, 14, 20], ['teacup-without-handle', 34, 14, 14], ['hammer', 56, 18, 16], ['house', 74, 14, 24]], text: `
N|Her name was Margaret, and over tea she told me what my father never had.|เธอชื่อมาร์กาเร็ต และระหว่างดื่มชา เธอเล่าสิ่งที่พ่อไม่เคยเล่าให้ฉันฟัง
W|"The first of us came in 1979, a man whose marriage had collapsed. He saw a town on a map that nobody had ever mentioned, and he thought it sounded peaceful."|“คนแรกของพวกเรามาในปี 1979 เป็นผู้ชายที่ชีวิตแต่งงานพังลง เขาเห็นเมืองหนึ่งบนแผนที่ที่ไม่เคยมีใครพูดถึง และคิดว่าฟังดูสงบดี”
I|"And when he found an empty field?"|“แล้วพอเขาพบแค่ทุ่งโล่งล่ะคะ”
W|"He was too stubborn to turn round, so he built a house. The following spring, two more people turned up, clutching the same map."|“เขาดื้อเกินกว่าจะหันหลังกลับ เลยสร้างบ้านขึ้นมาหลังหนึ่ง ฤดูใบไม้ผลิถัดมาก็มีคนโผล่มาอีกสองคน กำแผนที่แบบเดียวกันไว้แน่น”

N|One by one they had come: the grieving, the bankrupt, the simply worn out.|พวกเขาทยอยมาทีละคน ทั้งคนที่โศกเศร้า คนล้มละลาย และคนที่แค่เหนื่อยเหลือเกิน
N|Since the place did not officially exist, nobody could follow them there.|เพราะที่นี่ไม่มีอยู่อย่างเป็นทางการ จึงไม่มีใครตามพวกเขามาได้
N|My father had discovered them by accident, when he drove out to photograph his own joke.|พ่อพบพวกเขาโดยบังเอิญ ตอนที่ขับรถออกไปถ่ายรูปมุกของตัวเอง
N|He had intended to stay an hour. He stayed for the entire summer, and returned every autumn for thirty years.|พ่อตั้งใจจะอยู่แค่ชั่วโมงเดียว แต่อยู่ตลอดฤดูร้อน และกลับมาทุกฤดูใบไม้ร่วงเป็นเวลาสามสิบปี
N|"He told us he was surveying the coast," I said.|“พ่อบอกพวกเราว่าไปสำรวจชายฝั่ง” ฉันพูด
*peaceful|สงบสุข|dove
*officially|อย่างเป็นทางการ|classical-building
*entire|ทั้งหมด, ตลอดทั้ง|hundred-points
*coast|ชายฝั่ง|beach-with-umbrella
?Why did the first man build a house there?|He was too stubborn to go back.|He had been paid to do so.|He already owned the land.|He was too stubborn to turn round
?Why did the settlers feel safe?|The town had no official existence.|The gates were always locked.|They all used false names.|Since the place did not officially exist
?What had Iris's father told his family?|That he was working on the coast|That he had bought an orchard|That he was visiting friends|he was surveying the coast` },
      { en: 'An Error to Correct', th: 'ข้อผิดพลาดที่ต้องแก้', sky: '#6a5a94', floor: '#5f8f57', scene: [['deciduous-tree', 2, 20, 26], ['deciduous-tree', 24, 22, 22], ['red-apple', 50, 12, 10], ['mobile-phone', 66, 16, 13], ['clipboard', 82, 16, 14]], text: `
N|I ought to have been furious. What I felt, to my surprise, was closer to envy.|ฉันควรจะโกรธจัด แต่สิ่งที่ฉันรู้สึกกลับใกล้เคียงกับความอิจฉามากกว่า จนฉันเองยังแปลกใจ
N|That evening they showed me his orchard, forty trees planted in rows as straight as lines of latitude.|เย็นนั้นพวกเขาพาฉันไปดูสวนผลไม้ของพ่อ ต้นไม้สี่สิบต้นปลูกเรียงแถวตรงราวกับเส้นละติจูด
N|Then a message from the office lit up my phone: the final files were due at midnight, and Wren Hollow was still flagged as an error.|แล้วข้อความจากสำนักงานก็สว่างขึ้นบนโทรศัพท์ ไฟล์สุดท้ายต้องส่งภายในเที่ยงคืน และเรนฮอลโลว์ยังถูกทำเครื่องหมายว่าเป็นข้อผิดพลาด

W|"If you delete us, nothing changes. We'll still be here in the morning."|“ถ้าเธอลบพวกเราออก ก็ไม่มีอะไรเปลี่ยน พรุ่งนี้เช้าพวกเราก็ยังอยู่ที่นี่”
I|"And if I leave you on the map?"|“แล้วถ้าฉันปล่อยให้อยู่บนแผนที่ล่ะคะ”
W|"Then, sooner or later, someone sensible will come with a clipboard. Roads will be widened. Taxes will be collected."|“ถ้าอย่างนั้น ไม่ช้าก็เร็วก็จะมีคนมีเหตุผลถือแฟ้มหนีบกระดาษมา ถนนจะถูกขยาย ภาษีจะถูกเก็บ”

N|It struck me that accuracy, the value on which I had built my whole career, had never once been questioned in our house.|ฉันเพิ่งฉุกคิดว่า ความแม่นยำ คุณค่าที่ฉันใช้สร้างอาชีพมาทั้งชีวิต ไม่เคยถูกตั้งคำถามในบ้านเราเลยสักครั้ง
N|A map tells the truth about places. It had not occurred to me that it might also have a duty towards people.|แผนที่บอกความจริงเกี่ยวกับสถานที่ ฉันไม่เคยนึกเลยว่ามันอาจมีหน้าที่ต่อผู้คนด้วย
*duty|หน้าที่|shield
*envy|ความอิจฉา|green-heart
*orchard|สวนผลไม้|red-apple
*accuracy|ความแม่นยำ|bullseye
?What did Iris feel when she learned the truth?|Something close to envy|Pure anger|Total indifference|closer to envy
?According to Margaret, what would staying on the map bring?|Officials, roads and taxes|More visitors and money|Better harvests|someone sensible will come with a clipboard
?What new idea occurs to Iris?|Maps may have a responsibility to people.|Accuracy is the only thing that matters.|Her father was a poor cartographer.|it might also have a duty towards people` },
      { en: 'The Margin', th: 'ขอบแผนที่', sky: '#f3c9a8', floor: '#7ea868', scene: [['church', 8, 22, 22], ['house-with-garden', 34, 22, 24], ['duck', 62, 10, 12], ['red-apple', 78, 12, 9], ['envelope', 86, 12, 11]], text: `
N|At eleven fifty-eight I opened the file and removed the town my father had made up.|เวลาห้าทุ่มห้าสิบแปดนาที ฉันเปิดไฟล์แล้วลบเมืองที่พ่อแต่งขึ้น
N|The label vanished without a sound, and the screen showed an unbroken stretch of green.|ป้ายชื่อหายวับไปอย่างไร้เสียง หน้าจอเหลือเพียงผืนสีเขียวต่อเนื่อง
N|Then, because I was his daughter, I moved forty miles to the west and added a village of my own.|แล้วเพราะฉันเป็นลูกสาวของพ่อ ฉันเลื่อนไปทางตะวันตกสี่สิบไมล์ และเพิ่มหมู่บ้านของฉันเองลงไป

N|I called it Little Envy. It has a church, a pond, and a road that fades out just before the hills.|ฉันตั้งชื่อว่าลิตเติลเอนวี มีโบสถ์ มีสระน้ำ และถนนที่เลือนหายไปก่อนถึงเนินเขาพอดี
N|It is, of course, entirely fictitious. It exists solely to protect our copyright.|แน่นอนว่ามันเป็นเรื่องแต่งทั้งหมด มีไว้เพื่อปกป้องลิขสิทธิ์ของเราเท่านั้น

N|We picked the apples the next day, and I drove home with two crates of them on the back seat.|วันรุ่งขึ้นเราเก็บแอปเปิลกัน แล้วฉันก็ขับรถกลับบ้านพร้อมแอปเปิลสองลังบนเบาะหลัง
N|That was four years ago. Last week a letter arrived at the office, addressed to me in handwriting I didn't recognise.|นั่นคือเมื่อสี่ปีก่อน สัปดาห์ที่แล้วมีจดหมายมาถึงสำนักงาน จ่าหน้าถึงฉันด้วยลายมือที่ฉันไม่รู้จัก
N|It smelled faintly of woodsmoke.|มันมีกลิ่นควันไม้จาง ๆ
N|"Dear Madam," it began, "we were wondering whether you might like to come and see what we have done with the pond."|“เรียนคุณผู้หญิง” จดหมายขึ้นต้น “เราสงสัยว่าคุณอยากมาดูไหมว่าเราทำอะไรกับสระน้ำบ้าง”
*pond|สระน้ำ|duck
*fictitious|ที่แต่งขึ้น, ไม่จริง|unicorn
*solely|เพียงเท่านั้น|index-pointing-up
*handwriting|ลายมือ|writing-hand
?What did Iris do with Wren Hollow?|She took it off the map.|She left it exactly as it was.|She gave it a new name.|removed the town my father had made up
?What do we understand about Little Envy when Iris says it exists only for copyright?|She is not telling the whole truth.|She regrets having added it.|She was ordered to add it.|It exists solely to protect our copyright
?What does the final letter imply?|People have settled in the village she invented.|The firm has been sued.|Margaret wants the apples back.|see what we have done with the pond` },
    ] },

  { id: 'c2', en: 'What the River Kept', th: 'สิ่งที่สายน้ำเก็บไว้', kind: 'วรรณกรรม', bg: '#2a1f5c', art: 'bell',
    about: 'น้ำแล้งจนหมู่บ้านที่จมมาหกสิบปีโผล่ขึ้นมา กวีพาแม่กลับบ้าน แล้วพบว่าบทกวีดังของเขาผิดทั้งบท',
    voices: { N: 'en-GB-RyanNeural', M: 'en-GB-LibbyNeural' },
    chapters: [
      { en: 'Low Water', th: 'น้ำลด', sky: '#e8c48f', floor: '#9a7a55', scene: [['derelict-house', 6, 24, 24], ['church', 34, 22, 26], ['old-woman', 66, 12, 20], ['sun', 82, 64, 13]], text: `
N|The summer the reservoir gave up its dead, my mother announced that she would like to go home.|ฤดูร้อนที่อ่างเก็บน้ำยอมคายสิ่งที่มันกลืนไว้ แม่ประกาศว่าอยากกลับบ้าน
N|There was nothing ambiguous about the request, except that home had been lying under sixty feet of water since 1961.|คำขอนั้นไม่มีอะไรกำกวม เว้นแต่ว่าบ้านจมอยู่ใต้น้ำลึกหกสิบฟุตมาตั้งแต่ปี 1961
N|The valley had been flooded to slake the thirst of a city none of its inhabitants had ever visited.|หุบเขาถูกปล่อยน้ำท่วมเพื่อดับกระหายให้เมืองที่ชาวบ้านไม่มีใครเคยไปเยือน

N|But that August, after eleven months without rain, the water shrank back like a gum from a tooth, and the village of Carrow emerged, stump by blackened stump.|แต่เดือนสิงหาคมปีนั้น หลังไร้ฝนมาสิบเอ็ดเดือน น้ำก็ร่นลงเหมือนเหงือกร่นจากฟัน แล้วหมู่บ้านแคร์โรว์ก็โผล่ขึ้นมา ทีละตอดำ ๆ
N|The newspapers were enchanted. Day-trippers came in droves to picnic on the mud.|หนังสือพิมพ์พากันหลงใหล นักท่องเที่ยวไปเช้าเย็นกลับแห่กันมาปิกนิกบนโคลน
N|My mother, who at eighty-four regarded enthusiasm as a symptom, watched the footage with her lips pursed.|แม่ผู้ซึ่งในวัยแปดสิบสี่ถือว่าความกระตือรือร้นเป็นอาการป่วยอย่างหนึ่ง ดูภาพข่าวพลางเม้มปาก
M|"They've got the church the wrong way round."|“เขาวางโบสถ์กลับด้าน”
N|"It's a ruin, Mam," I told her. "It doesn't have a way round."|“มันเป็นซากนะแม่” ผมบอก “มันไม่มีด้านหรอก”
*reservoir|อ่างเก็บน้ำ|droplet
*ambiguous|กำกวม|red-question-mark
*enthusiasm|ความกระตือรือร้น|star-struck
*ruin|ซากปรักหักพัง|derelict-house
?Why was the mother's request impossible in normal times?|Her home lay at the bottom of a reservoir.|She was too frail to travel.|The village had been sold.|home had been lying under sixty feet of water
?What does "regarded enthusiasm as a symptom" suggest about her?|She distrusted excitement.|She had been ill for years.|She admired the visitors.|regarded enthusiasm as a symptom
?Why had the valley been flooded?|To supply a distant city with water|To create a tourist attraction|To stop a disease|to slake the thirst of a city` },
      { en: 'The Bell', th: 'ระฆัง', sky: '#7f8fb8', floor: '#8a7358', scene: [['bell', 8, 26, 22], ['scroll', 36, 16, 18], ['man', 58, 12, 18], ['old-woman', 76, 12, 18]], text: `
N|Every drowned village has its bell. On still evenings, so the legend goes, you can hear it tolling beneath the surface.|หมู่บ้านจมน้ำทุกแห่งมีระฆังของมัน ตำนานเล่าว่าในค่ำคืนที่ลมสงบ จะได้ยินมันดังกังวานอยู่ใต้ผิวน้ำ
N|I grew up on that story. I had dined out on it for years, embellishing it a little with each retelling, and had once even wept at my own description.|ผมโตมากับเรื่องนั้น ใช้มันเล่าเอาใจวงข้าวมาหลายปี เติมสีสันทีละนิดทุกครั้งที่เล่าซ้ำ และครั้งหนึ่งถึงกับร้องไห้ให้กับคำบรรยายของตัวเอง
N|I had also, I should confess, built a modest literary reputation on a poem about it, which schoolchildren are still obliged to memorise.|ผมควรสารภาพด้วยว่า ผมสร้างชื่อเสียงเล็ก ๆ ทางวรรณกรรมจากบทกวีเรื่องนี้ ซึ่งเด็กนักเรียนยังต้องท่องจำจนทุกวันนี้

N|My mother had never commented on the poem, beyond remarking that it was shorter than she had feared.|แม่ไม่เคยวิจารณ์บทกวีนั้น นอกจากเปรยว่ามันสั้นกว่าที่กลัวไว้
N|Now, picking her way across the cracked silt on my arm, she nodded towards the stump of the tower.|ตอนนี้ขณะเกาะแขนผมก้าวหลบไปบนตะกอนแตกระแหง แม่พยักหน้าไปทางตอหอระฆัง
M|"You'll want to see your bell, I suppose."|“คงอยากเห็นระฆังของแกล่ะสิ”
N|There was a glint in her eye that I ought to have recognised. It was the look she wore at cards, just before she ruined you.|มีแววบางอย่างในตาแม่ที่ผมควรจะจำได้ มันคือแววตาตอนเล่นไพ่ ก่อนที่แม่จะทำให้เราหมดตัว
*legend|ตำนาน|dragon
*modest|พอประมาณ, ไม่มากนัก|seedling
*reputation|ชื่อเสียง|star
*glint|ประกายวาบ|sparkles
?What had the narrator done with the legend over the years?|Made it more dramatic each time he told it|Tried to prove it was false|Refused to discuss it|embellishing it a little with each retelling
?What was the mother's only comment on the poem?|It was not as long as she had feared.|It had moved her to tears.|It contained a spelling mistake.|it was shorter than she had feared
?What does the glint in her eye suggest?|She knows something he does not.|She is about to cry.|She is feeling unwell.|It was the look she wore at cards` },
      { en: 'An Empty Tower', th: 'หอระฆังว่างเปล่า', sky: '#25305a', floor: '#5a4a3c', scene: [['derelict-house', 6, 20, 28], ['crescent-moon', 44, 64, 11], ['bell', 48, 22, 16], ['horse', 70, 10, 24]], text: `
N|The belfry had toppled long ago, yet the stone cradle in which the bell had hung lay intact among the rubble.|หอระฆังพังครืนไปนานแล้ว ทว่าแท่นหินที่เคยแขวนระฆังยังอยู่ครบสมบูรณ์กลางกองซาก
N|There were no brackets, no bolts, not so much as a flake of rust.|ไม่มีเหล็กยึด ไม่มีสลัก ไม่มีแม้แต่เศษสนิม
N|"It must have been salvaged," I ventured.|“คงมีคนกู้ไปแล้ว” ผมลองเดา
N|"Salvaged," said my mother, savouring the word as though it were a boiled sweet. "That's one way of putting it."|“กู้ไป” แม่พูดพลางลิ้มรสคำนั้นราวกับอมลูกกวาด “จะเรียกอย่างนั้นก็ได้”

N|It emerged, in fits and starts, that on the night before the valley was sealed, four women had gone up the tower with a hay cart, two mattresses, and a bottle of communion wine.|เรื่องราวค่อย ๆ เผยออกมาเป็นช่วง ๆ ว่าในคืนก่อนปิดหุบเขา ผู้หญิงสี่คนขึ้นไปบนหอ พร้อมเกวียนขนฟาง ที่นอนสองหลัง และไวน์ศีลมหาสนิทหนึ่งขวด
N|The bishop had earmarked the bell for a wealthy parish in the city. The women had taken a dim view of this.|ท่านบิชอปหมายตาระฆังไว้ให้โบสถ์ร่ำรวยในเมือง พวกผู้หญิงไม่เห็นดีเห็นงามด้วยเลย
M|"They'd had our water. They weren't having our music."|“น้ำของเราเขาก็เอาไปแล้ว เสียงเพลงของเราอย่าหวังว่าจะได้”
N|By dawn the bell was gone, and by noon so was everything else.|พอรุ่งสางระฆังก็หายไป และพอเที่ยงวันทุกอย่างก็หายตามไปด้วย
*intact|อยู่ครบสมบูรณ์|egg
*rubble|เศษซากอิฐหิน|rock
*rust|สนิม|nut-and-bolt
*dawn|รุ่งสาง|sunrise
?What struck the narrator about the bell's stone support?|There was no trace of metal left.|It was covered in rust.|It had been recently repaired.|not so much as a flake of rust
?Why did the women object to the bishop's plan?|The city was already taking their water.|They wanted to sell the bell themselves.|They disliked the sound of bells.|They weren't having our music
?What does "taken a dim view" mean here?|Disapproved|Failed to notice|Agreed reluctantly|The women had taken a dim view of this` },
      { en: 'The Weight of It', th: 'น้ำหนักของมัน', sky: '#bcd6c6', floor: '#6d9a5a', scene: [['bell', 34, 14, 32], ['hibiscus', 26, 12, 12], ['hibiscus', 62, 12, 12], ['bicycle', 70, 10, 26]], text: `
N|"So where is it?" I asked, though a dreadful suspicion had begun to take shape.|“แล้วมันอยู่ที่ไหน” ผมถาม ทั้งที่ความสงสัยอันน่ากลัวเริ่มก่อตัวขึ้นแล้ว
N|All through my childhood there had stood in our back garden a squat, ungainly object, draped in canvas and smothered in nasturtiums.|ตลอดวัยเด็กของผม ในสวนหลังบ้านมีวัตถุเตี้ยม่อต้อเทอะทะตั้งอยู่ คลุมด้วยผ้าใบและมีดอกแนสเตอร์เตียมขึ้นท่วม
N|We had been told it was a water tank. I had learned to walk by clinging to it. I had carved my initials in its hem.|เขาบอกพวกเราว่าเป็นถังน้ำ ผมหัดเดินโดยเกาะมัน ผมสลักอักษรย่อชื่อตัวเองไว้ที่ขอบมัน

N|"You let me write that poem," I said, when I could trust my voice.|“แม่ปล่อยให้ผมเขียนบทกวีนั้น” ผมพูด เมื่อคุมเสียงตัวเองได้แล้ว
N|"You let me stand up in front of people and weep."|“แม่ปล่อยให้ผมยืนร้องไห้ต่อหน้าผู้คน”
M|"You looked so happy. And it was a nice poem. It just wasn't true."|“แกดูมีความสุขออก แล้วมันก็เป็นบทกวีที่ดี แค่ไม่จริงเท่านั้นเอง”

N|I had spent forty years listening for a bell at the bottom of a lake, and all that time I had been leaning my bicycle against it.|ผมใช้เวลาสี่สิบปีเงี่ยหูฟังระฆังที่ก้นทะเลสาบ ทั้งที่ตลอดเวลานั้นผมเอาจักรยานพิงมันอยู่
*suspicion|ความสงสัย, ความระแวง|detective
*canvas|ผ้าใบ|artist-palette
*weep|ร่ำไห้|loudly-crying-face
*childhood|วัยเด็ก|teddy-bear
?What was the "water tank" in reality?|The missing bell|A real tank full of rainwater|A statue from the church|We had been told it was a water tank
?Why had the mother never told him the truth?|The poem had made him so happy.|She had forgotten all about it.|She was afraid of the police.|You looked so happy
?What is ironic about the final sentence?|He had been touching the thing he was searching for.|He had never learned to ride a bicycle.|The lake had never contained water.|I had been leaning my bicycle against it` },
      { en: 'What Remains', th: 'สิ่งที่เหลืออยู่', sky: '#c9d3e6', floor: '#7f9a6a', scene: [['bell', 36, 28, 28], ['ladder', 14, 10, 18], ['cooking', 74, 14, 14], ['cloud-with-rain', 72, 58, 18]], text: `
N|The rains came in October, and Carrow slipped under again with barely a ripple.|ฝนมาในเดือนตุลาคม แล้วแคร์โรว์ก็จมกลับลงไปแทบไม่มีระลอกคลื่น
N|My mother did not live to see it. She died as she had lived, in the middle of correcting someone.|แม่ไม่ได้อยู่ดูมัน แม่จากไปอย่างที่เคยใช้ชีวิต คือระหว่างกำลังแก้คำพูดของใครสักคน

N|After the funeral, the daughters of the other three women helped me strip away the canvas and hoist the bell onto a frame. Then we stood back, suddenly bashful.|หลังงานศพ ลูกสาวของผู้หญิงอีกสามคนช่วยผมรื้อผ้าใบออก แล้วยกระฆังขึ้นแขวนบนโครง จากนั้นเราก็ถอยออกมา จู่ ๆ ก็พากันเขิน
N|None of us had ever heard it. It occurred to me that I had no idea what it would sound like, for all that I had described it in such exquisite detail.|ไม่มีใครในพวกเราเคยได้ยินมัน ผมเพิ่งนึกได้ว่าไม่รู้เลยว่าเสียงมันจะเป็นอย่างไร ทั้งที่เคยบรรยายไว้ละเอียดงดงามปานนั้น
N|I swung the clapper.|ผมเหวี่ยงลูกตุ้ม

N|It was not the silvery, sorrowful note of my poem. It was a great, flat, cheerful clank, like somebody dropping a tray of saucepans at a wedding.|มันไม่ใช่เสียงใสราวเงินแสนเศร้าในบทกวีของผม แต่เป็นเสียงโครมใหญ่แบน ๆ ร่าเริง เหมือนใครทำถาดหม้อหล่นกลางงานแต่ง
N|We laughed until we had to hold on to one another.|เราหัวเราะกันจนต้องเกาะกันไว้
N|I have not revised the poem. But whenever I am asked to read it aloud, I find I have to stop before the final verse, and people kindly assume that I am overcome.|ผมไม่ได้แก้บทกวีนั้น แต่ทุกครั้งที่ถูกขอให้อ่านออกเสียง ผมต้องหยุดก่อนถึงบทสุดท้ายเสมอ และผู้คนก็กรุณาเข้าใจไปว่าผมซาบซึ้งจนพูดไม่ออก
*ripple|ระลอกคลื่น|water-wave
*barely|แทบจะไม่|pinching-hand
*sorrowful|โศกเศร้า|crying-face
*funeral|งานศพ|white-flower
?How does the narrator describe his mother's death?|As entirely in character|As long and painful|As a surprise to everyone|She died as she had lived
?What was the real sound of the bell like?|Loud, flat and cheerful|Soft and sorrowful|Too quiet to hear|a great, flat, cheerful clank
?Why does he really stop before the final verse?|He is trying not to laugh.|He has forgotten the words.|He is overcome with grief.|people kindly assume that I am overcome` },
    ] },
];

for (const b of STORIES) b.chapters.forEach((c, i) => {
  c.id = `nv-${b.id}-${i + 1}`; c.key = `${b.id}-${i + 1}`; c.n = i + 1; c.book = b; c.lines = []; c.words = []; c.quiz = [];
  let para = 0;
  for (const raw of c.text.trim().split('\n')) {
    const p = raw.split('|');
    if (!raw) para++;
    else if (raw[0] === '*') c.words.push({ id: `${c.id}-${c.words.length + 1}`, en: p[0].slice(1), th: p[1], art: p[2] });
    else if (raw[0] === '?') c.quiz.push({ q: p[0].slice(1), o: p.slice(1, 4), at: c.lines.findIndex(l => l.en.includes(p[4])) });
    else c.lines.push({ v: p[0], en: p[1], th: p[2], p: para });
  }
  // คำเด่นใช้ประโยคและเสียงจากในเรื่อง
  for (const w of c.words) {
    const k = c.lines.findIndex(l => new RegExp(`\\b${w.en}\\b`, 'i').test(l.en));
    Object.assign(w, { s: c.lines[k]?.en, sth: c.lines[k]?.th, clip: `${c.id}_${k}` });
  }
  delete c.text;
});
const CHAPTERS = STORIES.flatMap(b => b.chapters);
if (typeof module !== 'undefined') module.exports = { STORIES, CHAPTERS };
