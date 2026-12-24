// บทเรียนทั้งหมด แต่ละบรรทัดของ words: ภาพ|คำศัพท์|คำแปล|ประโยคตัวอย่าง|คำแปลประโยค
// ภาพ = ชื่อไอคอนในชุด Fluent Emoji Flat (ดู tools/build-art.mjs)
// แก้ไขเนื้อหาแล้วให้รัน tools/build-art.mjs และ tools/build-audio.py ใหม่
const LEVELS = [
  { id: 'a1', code: 'A1', name: 'เริ่มต้น', land: 'ทะเล', lessons: [
    { th: 'ทักทาย', en: 'Hello!', tip: 'เวลาพูดจริงมักย่อ I am เป็น I’m และ What is เป็น What’s', words: `
waving-hand|hello|สวัสดี|Hello, my name is Ben.|สวัสดี ฉันชื่อเบน
identification-card|name|ชื่อ|What is your name?|คุณชื่ออะไร
handshake|meet|พบ, รู้จัก|Nice to meet you.|ยินดีที่ได้รู้จัก
people-hugging|friend|เพื่อน|This is my friend, Mali.|นี่มะลิ เพื่อนของฉัน
folded-hands|thank you|ขอบคุณ|Thank you for your help.|ขอบคุณที่ช่วยนะ
pleading-face|sorry|ขอโทษ|Sorry, I am late.|ขอโทษที่มาสาย
check-mark-button|yes|ใช่|Yes, I am a student.|ใช่ ฉันเป็นนักเรียน
cross-mark|no|ไม่|No, I am not tired.|ไม่ ฉันไม่เหนื่อย` },
    { th: 'ครอบครัว', en: 'My family', tip: 'sister และ brother ใช้ได้ทั้งพี่และน้อง ถ้าจะระบุให้เติม older (พี่) หรือ younger (น้อง)', words: `
woman|mother|แม่|My mother is a teacher.|แม่ของฉันเป็นครู
man|father|พ่อ|My father drives a bus.|พ่อของฉันขับรถเมล์
girl|sister|พี่สาว, น้องสาว|My sister is seven years old.|น้องสาวของฉันอายุเจ็ดขวบ
boy|brother|พี่ชาย, น้องชาย|My brother likes football.|น้องชายของฉันชอบฟุตบอล
baby|baby|เด็กทารก|The baby is sleeping now.|เด็กน้อยกำลังนอนหลับอยู่
old-woman|grandmother|ย่า, ยาย|My grandmother makes good soup.|ยายของฉันทำซุปอร่อย
old-man|grandfather|ปู่, ตา|My grandfather has a white dog.|ปู่ของฉันมีหมาสีขาว
busts-in-silhouette|family|ครอบครัว|I have a big family.|ฉันมีครอบครัวใหญ่` },
    { th: 'อาหาร', en: 'Food and drink', tip: 'rice, water, bread และ milk นับเป็นชิ้นไม่ได้ จึงไม่ใส่ a ข้างหน้า แต่ใช้ some เช่น some water', words: `
cooked-rice|rice|ข้าว|I eat rice every day.|ฉันกินข้าวทุกวัน
droplet|water|น้ำ|Can I have some water?|ขอน้ำหน่อยได้ไหม
egg|egg|ไข่|She eats an egg for breakfast.|เธอกินไข่เป็นอาหารเช้า
bread|bread|ขนมปัง|This bread is very good.|ขนมปังนี้อร่อยมาก
red-apple|apple|แอปเปิล|The apple is red and sweet.|แอปเปิลลูกนี้แดงและหวาน
poultry-leg|chicken|ไก่|We have chicken for dinner.|เรามีไก่เป็นอาหารเย็น
hot-beverage|coffee|กาแฟ|He drinks coffee in the morning.|เขาดื่มกาแฟตอนเช้า
glass-of-milk|milk|นม|The milk is cold.|นมเย็น` },
    { th: 'เวลา', en: 'Time', tip: 'ใช้ in กับ the morning และ the afternoon แต่ใช้ at กับ night และเวลาบนนาฬิกา เช่น at six', words: `
alarm-clock|time|เวลา|What time is it?|ตอนนี้กี่โมงแล้ว
sunrise|morning|ตอนเช้า|I get up at six in the morning.|ฉันตื่นตอนหกโมงเช้า
sun|afternoon|ตอนบ่าย|We play in the afternoon.|พวกเราเล่นกันตอนบ่าย
crescent-moon|night|กลางคืน|I read a book at night.|ฉันอ่านหนังสือตอนกลางคืน
tear-off-calendar|today|วันนี้|Today is Monday.|วันนี้เป็นวันจันทร์
spiral-calendar|week|สัปดาห์|There are seven days in a week.|หนึ่งสัปดาห์มีเจ็ดวัน
birthday-cake|birthday|วันเกิด|My birthday is in May.|วันเกิดของฉันอยู่ในเดือนพฤษภาคม
stopwatch|minute|นาที|Wait one minute, please.|กรุณารอหนึ่งนาที` },
    { th: 'บ้านของฉัน', en: 'At home', tip: 'on คืออยู่บน, in คืออยู่ข้างใน, next to คืออยู่ข้าง ๆ', words: `
house-with-garden|house|บ้าน|My house is small but nice.|บ้านของฉันเล็กแต่น่าอยู่
door|door|ประตู|Please close the door.|กรุณาปิดประตู
window|window|หน้าต่าง|Open the window, please.|ช่วยเปิดหน้าต่างหน่อย
bed|bed|เตียง|The cat is on the bed.|แมวอยู่บนเตียง
chair|chair|เก้าอี้|You can sit on this chair.|คุณนั่งเก้าอี้ตัวนี้ได้
key|key|กุญแจ|Where is my key?|กุญแจของฉันอยู่ไหน
bathtub|bathroom|ห้องน้ำ|The bathroom is next to my room.|ห้องน้ำอยู่ข้างห้องของฉัน
cooking|kitchen|ห้องครัว|Mum is in the kitchen.|แม่อยู่ในครัว` },
    { th: 'สัตว์', en: 'Animals', tip: 'ใช้ an หน้าคำที่ขึ้นต้นด้วยเสียงสระ เช่น an elephant นอกนั้นใช้ a เช่น a dog', words: `
dog|dog|หมา|I walk my dog every day.|ฉันพาหมาเดินเล่นทุกวัน
cat|cat|แมว|The cat is under the table.|แมวอยู่ใต้โต๊ะ
bird|bird|นก|A bird is in the tree.|มีนกอยู่บนต้นไม้
tropical-fish|fish|ปลา|I can see a little fish.|ฉันเห็นปลาตัวเล็กตัวหนึ่ง
elephant|elephant|ช้าง|An elephant is very big.|ช้างตัวใหญ่มาก
horse|horse|ม้า|She can ride a horse.|เธอขี่ม้าเป็น
rabbit|rabbit|กระต่าย|The rabbit eats carrots.|กระต่ายกินแคร์รอต
monkey|monkey|ลิง|The monkey likes bananas.|ลิงชอบกล้วย` },
    { th: 'เสื้อผ้า', en: 'Clothes', tip: 'ภาษาอังกฤษวางคำบอกสีหรือลักษณะไว้หน้าคำนาม เช่น a red dress ไม่ใช่ a dress red', words: `
t-shirt|shirt|เสื้อ|This blue shirt is nice.|เสื้อสีฟ้าตัวนี้สวย
running-shoe|shoes|รองเท้า|My shoes are new.|รองเท้าของฉันใหม่
top-hat|hat|หมวก|He has a black hat.|เขามีหมวกสีดำ
dress|dress|ชุดกระโปรง|She is wearing a red dress.|เธอใส่ชุดกระโปรงสีแดง
handbag|bag|กระเป๋า|My phone is in my bag.|โทรศัพท์ของฉันอยู่ในกระเป๋า
socks|socks|ถุงเท้า|I need warm socks.|ฉันต้องการถุงเท้าอุ่น ๆ
umbrella-with-rain-drops|umbrella|ร่ม|Take your umbrella with you.|เอาร่มไปด้วยนะ
glasses|glasses|แว่นตา|I wear glasses at school.|ฉันใส่แว่นตาที่โรงเรียน` },
    { th: 'ในเมือง', en: 'In the city', tip: 'บอกวิธีเดินทางด้วย by + ยานพาหนะ โดยไม่ใส่ a หรือ the เช่น by bus, by train', words: `
bus|bus|รถเมล์|I go to work by bus.|ฉันไปทำงานด้วยรถเมล์
train|train|รถไฟ|The train is late today.|วันนี้รถไฟมาช้า
automobile|car|รถยนต์|My car is very old.|รถของฉันเก่ามาก
bicycle|bicycle|จักรยาน|I ride my bicycle to school.|ฉันขี่จักรยานไปโรงเรียน
school|school|โรงเรียน|The school is near my house.|โรงเรียนอยู่ใกล้บ้านของฉัน
hospital|hospital|โรงพยาบาล|Is there a hospital near here?|แถวนี้มีโรงพยาบาลไหม
convenience-store|shop|ร้านค้า|The shop opens at nine.|ร้านเปิดตอนเก้าโมง
national-park|park|สวนสาธารณะ|We walk in the park on Sundays.|เราเดินเล่นในสวนทุกวันอาทิตย์` } ] },

  { id: 'a2', code: 'A2', name: 'พื้นฐาน', land: 'ป่าเขา', lessons: [
    { th: 'กิจวัตร', en: 'Daily routine', tip: 'คำบอกความถี่ เช่น always, usually, never วางไว้หน้ากริยาหลัก เช่น I usually wake up early', words: `
alarm-clock|wake up|ตื่นนอน|I usually wake up at half past six.|ปกติฉันตื่นตอนหกโมงครึ่ง
shower|shower|อาบน้ำฝักบัว|I take a shower before breakfast.|ฉันอาบน้ำก่อนกินอาหารเช้า
pancakes|breakfast|อาหารเช้า|We always have breakfast together.|เรากินอาหารเช้าด้วยกันเสมอ
flexed-biceps|exercise|ออกกำลังกาย|I exercise three times a week.|ฉันออกกำลังกายสัปดาห์ละสามครั้ง
broom|housework|งานบ้าน|My brother never does the housework.|พี่ชายฉันไม่เคยทำงานบ้านเลย
cook|cook|ทำอาหาร|I cook dinner when I get home.|ฉันทำอาหารเย็นเมื่อถึงบ้าน
couch-and-lamp|relax|พักผ่อน|I like to relax on the sofa after work.|ฉันชอบพักผ่อนบนโซฟาหลังเลิกงาน
person-in-bed|go to bed|เข้านอน|I go to bed early on Sundays.|ฉันเข้านอนเร็วในวันอาทิตย์` },
    { th: 'อากาศ', en: 'Weather', tip: 'พูดถึงอากาศให้ขึ้นต้นด้วย It เช่น It is hot และใช้ will กับการคาดการณ์ เช่น It will be sunny', words: `
cloud-with-rain|rain|ฝน|The rain stopped an hour ago.|ฝนหยุดตกไปเมื่อหนึ่งชั่วโมงก่อน
sun-with-face|sunny|แดดออก|It will be sunny tomorrow.|พรุ่งนี้แดดจะออก
cloud|cloudy|มีเมฆมาก|It was cloudy yesterday morning.|เมื่อวานตอนเช้ามีเมฆมาก
cloud-with-lightning-and-rain|storm|พายุ|The storm broke our window.|พายุทำหน้าต่างของเราแตก
wind-face|windy|ลมแรง|It is too windy to play badminton.|ลมแรงเกินไปที่จะเล่นแบดมินตัน
snowflake|snow|หิมะ|They played in the snow all day.|พวกเขาเล่นหิมะกันทั้งวัน
hot-face|hot|ร้อน|It is too hot to go outside.|อากาศร้อนเกินกว่าจะออกไปข้างนอก
cold-face|cold|หนาว|I was cold, so I closed the window.|ฉันหนาวก็เลยปิดหน้าต่าง` },
    { th: 'ท่องเที่ยว', en: 'Travel', tip: 'กริยาอดีตหลายคำเปลี่ยนรูป เช่น forget → forgot, buy → bought, take → took', words: `
passport-control|passport|หนังสือเดินทาง|I forgot my passport at home.|ฉันลืมหนังสือเดินทางไว้ที่บ้าน
ticket|ticket|ตั๋ว|How much is a ticket to Chiang Mai?|ตั๋วไปเชียงใหม่ราคาเท่าไร
airplane-departure|airport|สนามบิน|We arrived at the airport two hours early.|เราถึงสนามบินก่อนเวลาสองชั่วโมง
luggage|luggage|กระเป๋าเดินทาง|Can you help me with my luggage?|ช่วยยกกระเป๋าเดินทางให้หน่อยได้ไหม
hotel|hotel|โรงแรม|Our hotel was near the sea.|โรงแรมของเราอยู่ใกล้ทะเล
world-map|map|แผนที่|You should take a map with you.|คุณควรเอาแผนที่ติดตัวไปด้วย
camera|camera|กล้องถ่ายรูป|I bought this camera in Japan.|ฉันซื้อกล้องตัวนี้ที่ญี่ปุ่น
beach-with-umbrella|beach|ชายหาด|The beach was quiet and beautiful.|ชายหาดเงียบสงบและสวยงาม` },
    { th: 'สุขภาพ', en: 'Health', tip: 'ใช้ should + กริยาช่องที่ 1 เพื่อแนะนำ เช่น You should rest และ shouldn’t เมื่อแนะนำว่าไม่ควร', words: `
face-with-head-bandage|headache|ปวดหัว|I have a headache, so I will lie down.|ฉันปวดหัว เลยจะไปนอนพัก
face-with-thermometer|fever|ไข้|She had a fever last night.|เมื่อคืนเธอมีไข้
health-worker|doctor|หมอ|You should see a doctor.|คุณควรไปหาหมอ
pill|medicine|ยา|Take this medicine after meals.|กินยานี้หลังอาหาร
sneezing-face|flu|ไข้หวัดใหญ่|He can't come because he has the flu.|เขามาไม่ได้เพราะเป็นไข้หวัดใหญ่
tooth|toothache|ปวดฟัน|I ate too many sweets and got a toothache.|ฉันกินขนมหวานเยอะไปจนปวดฟัน
adhesive-bandage|hurt|เจ็บ|Does your foot still hurt?|เท้าของคุณยังเจ็บอยู่ไหม
broccoli|healthy|สุขภาพดี|Eating vegetables keeps you healthy.|การกินผักทำให้สุขภาพดี` },
    { th: 'ซื้อของ', en: 'Shopping', tip: 'เปรียบเทียบคำสั้นให้เติม -er เช่น cheaper ส่วนคำยาวใช้ more เช่น more expensive', words: `
label|price|ราคา|What is the price of this bag?|กระเป๋าใบนี้ราคาเท่าไร
coin|cheap|ราคาถูก|The food here is cheap and tasty.|อาหารที่นี่ถูกและอร่อย
gem-stone|expensive|แพง|That ring is too expensive for me.|แหวนวงนั้นแพงเกินไปสำหรับฉัน
dollar-banknote|cash|เงินสด|Do you want to pay in cash?|คุณต้องการจ่ายเป็นเงินสดไหม
credit-card|credit card|บัตรเครดิต|Can I pay by credit card?|จ่ายด้วยบัตรเครดิตได้ไหม
receipt|receipt|ใบเสร็จ|You need a receipt to return this.|คุณต้องมีใบเสร็จถ้าจะคืนของชิ้นนี้
shopping-cart|cart|รถเข็น|Our cart is full of fruit.|รถเข็นของเราเต็มไปด้วยผลไม้
wrapped-gift|present|ของขวัญ|I bought a present for my mother.|ฉันซื้อของขวัญให้แม่` },
    { th: 'อาชีพ', en: 'Jobs', tip: 'บอกอาชีพต้องมี a หรือ an เสมอ เช่น She is a pilot ไม่ใช่ She is pilot', words: `
woman-teacher|teacher|ครู|My teacher explains things clearly.|ครูของฉันอธิบายได้ชัดเจน
man-farmer|farmer|ชาวนา, เกษตรกร|The farmer grows rice and corn.|ชาวนาปลูกข้าวและข้าวโพด
police-officer|police officer|ตำรวจ|We asked a police officer for help.|เราขอความช่วยเหลือจากตำรวจ
man-firefighter|firefighter|นักดับเพลิง|The firefighter saved a little dog.|นักดับเพลิงช่วยหมาตัวเล็กไว้ได้
woman-mechanic|mechanic|ช่างซ่อมรถ|The mechanic fixed my motorbike.|ช่างซ่อมมอเตอร์ไซค์ของฉันแล้ว
woman-pilot|pilot|นักบิน|She wants to become a pilot.|เธออยากเป็นนักบิน
man-artist|artist|ศิลปิน|The artist painted this picture.|ศิลปินคนนั้นวาดภาพนี้
woman-scientist|scientist|นักวิทยาศาสตร์|The scientist is studying this plant.|นักวิทยาศาสตร์กำลังศึกษาพืชชนิดนี้` },
    { th: 'งานอดิเรก', en: 'Hobbies', tip: 'หลัง enjoy, love และ good at ให้ใช้กริยาเติม -ing เช่น I enjoy painting', words: `
guitar|guitar|กีตาร์|He is learning to play the guitar.|เขากำลังเรียนเล่นกีตาร์
artist-palette|painting|การวาดภาพระบายสี|I enjoy painting at weekends.|ฉันชอบวาดภาพในวันหยุดสุดสัปดาห์
person-swimming|swimming|การว่ายน้ำ|She is good at swimming.|เธอว่ายน้ำเก่ง
open-book|book|หนังสือ|I am reading a book about space.|ฉันกำลังอ่านหนังสือเกี่ยวกับอวกาศ
potted-plant|gardening|การทำสวน|My dad loves gardening.|พ่อฉันรักการทำสวน
chess-pawn|chess|หมากรุก|Do you know how to play chess?|คุณเล่นหมากรุกเป็นไหม
hiking-boot|hiking|การเดินป่า|We went hiking in the mountains last month.|เดือนที่แล้วเราไปเดินป่าบนภูเขา
woman-dancing|dancing|การเต้นรำ|They go dancing every Friday.|พวกเขาไปเต้นรำทุกวันศุกร์` },
    { th: 'ธรรมชาติ', en: 'Nature', tip: 'ขั้นสุดใช้ the + -est เช่น the highest หรือ the most + คำยาว เช่น the most beautiful', words: `
snow-capped-mountain|mountain|ภูเขา|This mountain is higher than that one.|ภูเขาลูกนี้สูงกว่าลูกนั้น
evergreen-tree|forest|ป่า|We got lost in the forest.|พวกเราหลงทางในป่า
desert-island|island|เกาะ|It is the most beautiful island in the country.|มันเป็นเกาะที่สวยที่สุดในประเทศ
water-wave|wave|คลื่น|A big wave hit the boat.|คลื่นลูกใหญ่ซัดเรือ
sunset|sunset|พระอาทิตย์ตก|We watched the sunset from the bridge.|เราดูพระอาทิตย์ตกจากบนสะพาน
full-moon|moon|ดวงจันทร์|The moon is very bright tonight.|คืนนี้ดวงจันทร์สว่างมาก
butterfly|butterfly|ผีเสื้อ|A butterfly landed on my hand.|ผีเสื้อตัวหนึ่งเกาะบนมือฉัน
fallen-leaf|leaf|ใบไม้|A yellow leaf fell on the grass.|ใบไม้สีเหลืองใบหนึ่งร่วงลงบนหญ้า` } ] },

  { id: 'b1', code: 'B1', name: 'ระดับกลาง', land: 'ห้วงอวกาศ', lessons: [
    { th: 'ความรู้สึก', en: 'Feelings', tip: 'คำลงท้าย -ed บอกความรู้สึกของคน (I’m bored) ส่วน -ing บอกลักษณะของสิ่งนั้น (The film is boring)', words: `
smiling-face-with-sunglasses|confident|มั่นใจ|You look more confident than last year.|คุณดูมั่นใจกว่าปีที่แล้ว
disappointed-face|disappointed|ผิดหวัง|I was disappointed when the concert was cancelled.|ฉันผิดหวังตอนที่คอนเสิร์ตถูกยกเลิก
anxious-face-with-sweat|nervous|ประหม่า, กังวล|She always feels nervous before an exam.|เธอรู้สึกประหม่าก่อนสอบเสมอ
flushed-face|embarrassed|อับอาย, เขิน|He was embarrassed because he had forgotten her name.|เขาอายเพราะลืมชื่อเธอ
tired-face|exhausted|หมดแรง|I'm exhausted after working all weekend.|ฉันหมดแรงหลังจากทำงานทั้งสุดสัปดาห์
pouting-face|furious|โกรธจัด|My boss was furious about the mistake.|หัวหน้าโกรธจัดเรื่องความผิดพลาดนั้น
astonished-face|astonished|ประหลาดใจมาก|We were astonished by how quickly she learned.|พวกเราประหลาดใจมากที่เธอเรียนรู้ได้เร็วขนาดนั้น
face-holding-back-tears|grateful|ซาบซึ้ง, ขอบคุณ|I'm really grateful for everything you've done.|ฉันซาบซึ้งจริง ๆ กับทุกอย่างที่คุณทำให้` },
    { th: 'ที่ทำงาน', en: 'At work', tip: 'have/has + กริยาช่องที่ 3 ใช้ for กับช่วงเวลา (for ten years) และ since กับจุดเริ่มต้น (since 2015)', words: `
hourglass-not-done|deadline|กำหนดส่ง|We have to finish this before the deadline.|เราต้องทำสิ่งนี้ให้เสร็จก่อนกำหนดส่ง
office-worker|colleague|เพื่อนร่วมงาน|My colleague has worked here for ten years.|เพื่อนร่วมงานของฉันทำงานที่นี่มาสิบปีแล้ว
money-bag|salary|เงินเดือน|The salary is good, but the hours are long.|เงินเดือนดี แต่ชั่วโมงทำงานยาว
speaking-head|interview|สัมภาษณ์|I've got a job interview on Thursday.|ฉันมีสัมภาษณ์งานวันพฤหัสบดี
page-with-curl|contract|สัญญา|Read the contract carefully before you sign it.|อ่านสัญญาให้ละเอียดก่อนเซ็น
chart-increasing|promotion|การเลื่อนตำแหน่ง|She got a promotion after leading the project.|เธอได้เลื่อนตำแหน่งหลังจากนำโครงการนั้น
calendar|schedule|ตารางงาน|My schedule is completely full this week.|สัปดาห์นี้ตารางงานของฉันเต็มหมดเลย
bar-chart|presentation|การนำเสนอ|His presentation was clear and easy to follow.|การนำเสนอของเขาชัดเจนและเข้าใจง่าย` },
    { th: 'เทคโนโลยี', en: 'Technology', tip: 'remember to do คือจำไว้ว่าต้องทำ ส่วน remember doing คือจำได้ว่าเคยทำแล้ว', words: `
locked-with-key|password|รหัสผ่าน|You should change your password regularly.|คุณควรเปลี่ยนรหัสผ่านเป็นประจำ
battery|battery|แบตเตอรี่|The battery runs out too quickly.|แบตเตอรี่หมดเร็วเกินไป
robot|robot|หุ่นยนต์|This robot can clean the floor by itself.|หุ่นยนต์ตัวนี้ทำความสะอาดพื้นเองได้
antenna-bars|signal|สัญญาณ|There is no signal in the mountains.|บนภูเขาไม่มีสัญญาณ
electric-plug|charge|ชาร์จไฟ|Could you charge my phone, please?|ช่วยชาร์จโทรศัพท์ให้ฉันหน่อยได้ไหม
floppy-disk|back up|สำรองข้อมูล|Remember to back up your files.|อย่าลืมสำรองข้อมูลไฟล์ของคุณ
magnifying-glass-tilted-left|search|ค้นหา|I tried to search online, but I found nothing.|ฉันลองค้นหาในอินเทอร์เน็ตแล้ว แต่ไม่เจออะไรเลย
satellite|satellite|ดาวเทียม|The satellite sends pictures back to Earth.|ดาวเทียมส่งภาพกลับมายังโลก` },
    { th: 'สิ่งแวดล้อม', en: 'Environment', tip: 'If + ปัจจุบัน, will + กริยา ใช้กับสิ่งที่มีโอกาสเกิดจริง เช่น If it rains, we will stay home', words: `
recycling-symbol|recycle|รีไซเคิล|If we recycle more, we will waste less.|ถ้าเรารีไซเคิลมากขึ้น เราจะทิ้งของน้อยลง
factory|pollution|มลพิษ|Air pollution is a serious problem in big cities.|มลพิษทางอากาศเป็นปัญหาร้ายแรงในเมืองใหญ่
wastebasket|rubbish|ขยะ|People shouldn't throw rubbish into the river.|คนไม่ควรทิ้งขยะลงแม่น้ำ
high-voltage|energy|พลังงาน|Turning off the lights saves energy.|การปิดไฟช่วยประหยัดพลังงาน
globe-showing-asia-australia|planet|ดาวเคราะห์|We only have one planet to live on.|เรามีดาวให้อยู่อาศัยเพียงดวงเดียว
desert|drought|ภัยแล้ง|The drought destroyed most of the crops.|ภัยแล้งทำลายพืชผลไปเกือบหมด
shield|protect|ปกป้อง|New laws were passed to protect the forest.|มีการออกกฎหมายใหม่เพื่อปกป้องผืนป่า
thermometer|temperature|อุณหภูมิ|The temperature has risen over the last few years.|อุณหภูมิสูงขึ้นในช่วงไม่กี่ปีที่ผ่านมา` },
    { th: 'สื่อบันเทิง', en: 'Media', tip: 'ประโยคถูกกระทำใช้ be + กริยาช่องที่ 3 เช่น The film was made in Thailand', words: `
newspaper|headline|พาดหัวข่าว|The headline caught my attention.|พาดหัวข่าวนั้นดึงดูดความสนใจของฉัน
clapper-board|director|ผู้กำกับ|The director is known for his horror films.|ผู้กำกับคนนี้มีชื่อเสียงเรื่องหนังสยองขวัญ
television|episode|ตอน (ของซีรีส์)|I watched the last episode twice.|ฉันดูตอนสุดท้ายสองรอบ
megaphone|advert|โฆษณา|That advert is shown every ten minutes.|โฆษณานั้นฉายทุกสิบนาที
studio-microphone|journalist|นักข่าว|The journalist asked some difficult questions.|นักข่าวถามคำถามยาก ๆ หลายข้อ
radio|broadcast|ออกอากาศ|The match will be broadcast live.|การแข่งขันจะถูกถ่ายทอดสด
performing-arts|stage|เวที|All the actors came back on stage.|นักแสดงทุกคนกลับขึ้นมาบนเวที
trophy|award|รางวัล|The film won an award for its music.|หนังเรื่องนี้ได้รางวัลด้านดนตรี` },
    { th: 'ความสัมพันธ์', en: 'Relationships', tip: 'get + คำคุณศัพท์ แปลว่าเปลี่ยนไปเป็น เช่น get engaged (หมั้น), get married (แต่งงาน), get angry (โกรธ)', words: `
wedding|wedding|งานแต่งงาน|They invited two hundred guests to the wedding.|พวกเขาเชิญแขกสองร้อยคนมางานแต่งงาน
ring|engaged|หมั้นแล้ว|They got engaged while they were travelling.|พวกเขาหมั้นกันระหว่างไปเที่ยว
right-anger-bubble|argument|การทะเลาะ|We had an argument, but we're fine now.|เราทะเลาะกัน แต่ตอนนี้ดีกันแล้ว
handshake|trust|ไว้ใจ|I trust her because she has never lied to me.|ฉันไว้ใจเธอเพราะเธอไม่เคยโกหกฉัน
person-bowing|apologise|กล่าวขอโทษ|You ought to apologise for what you said.|คุณควรขอโทษกับสิ่งที่พูดออกไป
houses|neighbour|เพื่อนบ้าน|Our neighbour feeds the cat when we're away.|เพื่อนบ้านช่วยให้อาหารแมวตอนเราไม่อยู่
graduation-cap|graduate|เรียนจบ|She will graduate from university next year.|เธอจะเรียนจบมหาวิทยาลัยปีหน้า
party-popper|celebrate|ฉลอง|We should celebrate because you passed your exam.|เราควรฉลองกันเพราะคุณสอบผ่าน` },
    { th: 'สำนวน', en: 'Idioms', tip: 'สำนวนแปลตรงตัวไม่ได้ ให้จำทั้งก้อนพร้อมสถานการณ์ที่ใช้', words: `
shortcake|a piece of cake|เรื่องง่ายมาก|Don't worry, the test will be a piece of cake.|ไม่ต้องห่วง ข้อสอบจะง่ายมาก
leg|break a leg|ขอให้โชคดี|Break a leg tonight! You'll be great.|คืนนี้ขอให้โชคดี คุณต้องทำได้เยี่ยมแน่
sun-behind-rain-cloud|under the weather|ไม่ค่อยสบาย|I'm feeling a bit under the weather today.|วันนี้ฉันรู้สึกไม่ค่อยสบาย
money-with-wings|cost an arm and a leg|แพงหูฉี่|That watch must have cost an arm and a leg.|นาฬิกาเรือนนั้นต้องแพงหูฉี่แน่ ๆ
new-moon-face|once in a blue moon|นาน ๆ ที|We only eat out once in a blue moon.|เรากินข้าวนอกบ้านแค่นาน ๆ ที
books|hit the books|ลุยอ่านหนังสือ|I can't go out because I have to hit the books.|ฉันออกไปข้างนอกไม่ได้เพราะต้องลุยอ่านหนังสือ
beans|spill the beans|เผลอบอกความลับ|Who spilled the beans about the party?|ใครเผลอบอกความลับเรื่องงานเลี้ยง
butterfly|have butterflies|ตื่นเต้นจนใจสั่น|I always have butterflies before I go on stage.|ฉันตื่นเต้นจนใจสั่นเสมอก่อนขึ้นเวที` },
    { th: 'อนาคต', en: 'Dreams and the future', tip: 'If + อดีต, would + กริยา ใช้กับเรื่องสมมติ และใช้ were ได้กับทุกประธาน เช่น If I were you', words: `
astronaut|astronaut|นักบินอวกาศ|If I were an astronaut, I would miss real food.|ถ้าฉันเป็นนักบินอวกาศ ฉันคงคิดถึงอาหารจริง ๆ
compass|explore|สำรวจ|I wish I had more time to explore the city.|ฉันอยากมีเวลาสำรวจเมืองนี้มากกว่านี้
rocket|rocket|จรวด|The rocket was launched early this morning.|จรวดถูกปล่อยเมื่อเช้าตรู่วันนี้
bullseye|goal|เป้าหมาย|My goal is to speak English without fear.|เป้าหมายของฉันคือพูดภาษาอังกฤษโดยไม่กลัว
footprints|journey|การเดินทาง|It was the longest journey of my life.|มันเป็นการเดินทางที่ยาวนานที่สุดในชีวิตฉัน
milky-way|universe|จักรวาล|Nobody knows how big the universe is.|ไม่มีใครรู้ว่าจักรวาลใหญ่แค่ไหน
telescope|discover|ค้นพบ|Scientists hope to discover life on other planets.|นักวิทยาศาสตร์หวังว่าจะค้นพบสิ่งมีชีวิตบนดาวดวงอื่น
crystal-ball|future|อนาคต|Nobody can predict the future perfectly.|ไม่มีใครทำนายอนาคตได้อย่างแม่นยำ` } ] },

  { id: 'b2', code: 'B2', name: 'กลางค่อนสูง', land: 'ดาวดวงใหม่', lessons: [
    { th: 'ความคิดเห็น', en: 'Opinions', tip: 'although ตามด้วยประโยค (although it was late) ส่วน despite ตามด้วยคำนามหรือ -ing (despite the rain)', words: `
balance-scale|fair|เป็นธรรม|It's only fair to hear both sides.|การรับฟังทั้งสองฝ่ายจึงจะเป็นธรรม
light-bulb|insight|ความเข้าใจลึกซึ้ง|Her comments gave me a real insight into the problem.|ความเห็นของเธอทำให้ฉันเข้าใจปัญหานี้ลึกซึ้งขึ้นมาก
magnet|persuade|โน้มน้าว|I managed to persuade him to change his mind.|ฉันโน้มน้าวให้เขาเปลี่ยนใจได้สำเร็จ
warning|controversial|เป็นที่ถกเถียง|The new rule is highly controversial.|กฎใหม่นี้เป็นที่ถกเถียงกันอย่างมาก
magnifying-glass-tilted-right|evidence|หลักฐาน|There is little evidence to support that claim.|แทบไม่มีหลักฐานสนับสนุนคำกล่าวอ้างนั้น
handshake|compromise|การประนีประนอม|Both sides had to reach a compromise.|ทั้งสองฝ่ายต้องหาทางประนีประนอมกัน
chequered-flag|conclusion|ข้อสรุป|I've come to the conclusion that you were right.|ฉันได้ข้อสรุปว่าคุณเป็นฝ่ายถูก
brain|assume|ทึกทักเอาเอง|Don't assume that everyone agrees with you.|อย่าทึกทักเอาเองว่าทุกคนเห็นด้วยกับคุณ` },
    { th: 'ธุรกิจ', en: 'Business', tip: 'จำคำที่ใช้คู่กันเป็นชุด เช่น make a profit, take out a loan, go bankrupt', words: `
chart-decreasing|decline|การลดลง|There has been a sharp decline in sales.|ยอดขายลดลงอย่างรวดเร็ว
bank|loan|เงินกู้|They took out a loan to start the business.|พวกเขากู้เงินมาเริ่มทำธุรกิจ
money-bag|profit|กำไร|The company made a huge profit last year.|ปีที่แล้วบริษัททำกำไรได้มหาศาล
seedling|invest|ลงทุน|She decided to invest in a small start-up.|เธอตัดสินใจลงทุนในสตาร์ตอัปเล็ก ๆ แห่งหนึ่ง
left-speech-bubble|negotiate|เจรจาต่อรอง|We need to negotiate a better price.|เราต้องเจรจาต่อรองให้ได้ราคาที่ดีกว่านี้
package|supplier|ผู้จัดหาสินค้า|Our supplier couldn't deliver on time.|ผู้จัดหาสินค้าของเราส่งของไม่ทันกำหนด
briefcase|entrepreneur|ผู้ประกอบการ|The young entrepreneur runs three companies.|ผู้ประกอบการหนุ่มสาวคนนั้นบริหารสามบริษัท
money-with-wings|bankrupt|ล้มละลาย|The airline nearly went bankrupt during the crisis.|สายการบินนั้นเกือบล้มละลายในช่วงวิกฤต` },
    { th: 'วิทยาศาสตร์', en: 'Science', tip: 'ประโยคถูกกระทำใช้ได้กับทุกกาล เช่น is tested, was tested, has been tested, will be tested', words: `
test-tube|experiment|การทดลอง|The experiment didn't go as planned.|การทดลองไม่เป็นไปตามแผน
microscope|examine|ตรวจดูอย่างละเอียด|Scientists will examine the sample under a microscope.|นักวิทยาศาสตร์จะตรวจตัวอย่างด้วยกล้องจุลทรรศน์
dna|gene|ยีน|This gene is passed down from parent to child.|ยีนนี้ถ่ายทอดจากพ่อแม่สู่ลูก
syringe|vaccine|วัคซีน|The vaccine has been tested on thousands of people.|วัคซีนนี้ผ่านการทดสอบกับคนหลายพันคนแล้ว
atom-symbol|theory|ทฤษฎี|His theory was proved wrong years later.|หลายปีต่อมาทฤษฎีของเขาถูกพิสูจน์ว่าผิด
microbe|bacteria|แบคทีเรีย|Most bacteria are harmless to humans.|แบคทีเรียส่วนใหญ่ไม่เป็นอันตรายต่อมนุษย์
alembic|substance|สาร|This substance turns blue when it is heated.|สารนี้เปลี่ยนเป็นสีน้ำเงินเมื่อโดนความร้อน
petri-dish|research|งานวิจัย|The research was funded by the government.|งานวิจัยนี้ได้รับทุนจากรัฐบาล` },
    { th: 'สังคม', en: 'Society', tip: 'the number of ใช้กริยาเอกพจน์ (The number of cars is rising) แต่ a number of ใช้พหูพจน์ (A number of people are waiting)', words: `
ballot-box-with-ballot|election|การเลือกตั้ง|The election will be held in March.|การเลือกตั้งจะจัดขึ้นในเดือนมีนาคม
judge|justice|ความยุติธรรม|The family is still fighting for justice.|ครอบครัวนั้นยังคงต่อสู้เพื่อความยุติธรรม
classical-building|government|รัฐบาล|The government has promised to cut taxes.|รัฐบาลสัญญาว่าจะลดภาษี
placard|protest|การประท้วง|Thousands of people joined the protest.|ผู้คนหลายพันคนเข้าร่วมการประท้วง
busts-in-silhouette|population|ประชากร|Half of the population lives in cities.|ประชากรครึ่งหนึ่งอาศัยอยู่ในเมือง
passport-control|immigration|การเข้าเมือง|The immigration rules have become stricter.|กฎการเข้าเมืองเข้มงวดขึ้น
derelict-house|poverty|ความยากจน|The charity aims to reduce poverty.|องค์กรการกุศลนี้มุ่งลดความยากจน
raised-fist|equality|ความเท่าเทียม|We still have a long way to go to achieve equality.|เรายังต้องไปอีกไกลกว่าจะบรรลุความเท่าเทียม` },
    { th: 'นิสัยคน', en: 'Personality', tip: 'ระวังคู่ที่คล้ายกัน sensible แปลว่ามีเหตุผล ส่วน sensitive แปลว่าอ่อนไหวง่าย', words: `
ox|stubborn|ดื้อรั้น|He's too stubborn to admit he was wrong.|เขาดื้อเกินกว่าจะยอมรับว่าตัวเองผิด
owl|sensible|มีเหตุผล|She gave me some sensible advice.|เธอให้คำแนะนำที่มีเหตุผลกับฉัน
lion|courageous|กล้าหาญ|It was courageous of you to speak up.|คุณกล้าหาญมากที่พูดออกมา
honeybee|diligent|ขยันหมั่นเพียร|My sister is the most diligent person I know.|พี่สาวฉันเป็นคนที่ขยันที่สุดเท่าที่ฉันรู้จัก
peacock|arrogant|หยิ่งยโส|He seems arrogant, but he's actually just shy.|เขาดูหยิ่ง แต่จริง ๆ แล้วแค่ขี้อาย
dog-face|loyal|ภักดี, ไม่ทอดทิ้ง|She has always been loyal to her friends.|เธอไม่เคยทอดทิ้งเพื่อนเลย
sloth|reluctant|ลังเล, ไม่เต็มใจ|I was reluctant to lend him money again.|ฉันไม่ค่อยเต็มใจให้เขายืมเงินอีก
pleading-face|sensitive|อ่อนไหวง่าย|Be gentle, because he's quite sensitive to criticism.|พูดเบา ๆ หน่อย เพราะเขาอ่อนไหวกับคำวิจารณ์` },
    { th: 'กริยาวลี', en: 'Phrasal verbs', tip: 'บางวลีแทรก it ตรงกลางได้ เช่น turn it down, put it off แต่บางวลีแยกไม่ได้ เช่น look after it', words: `
no-smoking|give up|เลิก, ยอมแพ้|My father is trying to give up smoking.|พ่อกำลังพยายามเลิกบุหรี่
hourglass-done|run out of|ใช้จนหมด|We're about to run out of time.|เรากำลังจะหมดเวลาแล้ว
calendar|put off|ผัดไปก่อน|Don't put off your homework until Sunday night.|อย่าผัดการบ้านไปจนถึงคืนวันอาทิตย์
detective|find out|สืบให้รู้|We need to find out who did it.|เราต้องสืบให้รู้ว่าใครทำ
baby|look after|ดูแล|Could you look after the baby for an hour?|ช่วยดูแลเด็กให้สักชั่วโมงได้ไหม
adhesive-bandage|get over|ทำใจได้|It took her months to get over the breakup.|เธอใช้เวลาหลายเดือนกว่าจะทำใจเรื่องเลิกกันได้
stop-sign|turn down|ปฏิเสธ|I had to turn down the job offer.|ฉันต้องปฏิเสธข้อเสนองานนั้น
airplane-departure|take off|(เครื่องบิน) ขึ้น|The plane will take off in ten minutes.|เครื่องบินจะขึ้นในอีกสิบนาที` },
    { th: 'ศิลปะ', en: 'The arts', tip: 'ขยายคำนามด้วย who (คน), which (สิ่งของ) และ where (สถานที่) เช่น the museum where we met', words: `
open-book|novel|นวนิยาย|The novel is based on a true story.|นวนิยายเรื่องนี้สร้างจากเรื่องจริง
framed-picture|exhibition|นิทรรศการ|The exhibition runs until the end of May.|นิทรรศการจัดถึงสิ้นเดือนพฤษภาคม
moai|sculpture|ประติมากรรม|The sculpture was carved from a single stone.|ประติมากรรมชิ้นนี้แกะจากหินก้อนเดียว
scroll|poem|บทกวี|He wrote a poem about his hometown.|เขาเขียนบทกวีเกี่ยวกับบ้านเกิด
dragon|myth|ตำนาน|In the myth, a dragon sleeps under the hill.|ในตำนาน มีมังกรหลับอยู่ใต้เนินเขา
musical-score|composer|นักแต่งเพลง|The composer was almost deaf when he wrote it.|นักแต่งเพลงคนนั้นเกือบหูหนวกแล้วตอนที่แต่งเพลงนี้
artist-palette|masterpiece|ผลงานชิ้นเอก|Many critics called the film a masterpiece.|นักวิจารณ์หลายคนยกให้หนังเรื่องนี้เป็นผลงานชิ้นเอก
pencil|sketch|ภาพร่าง|She made a quick sketch before she started painting.|เธอร่างภาพคร่าว ๆ ก่อนเริ่มลงสี` },
    { th: 'มองย้อนกลับไป', en: 'Looking back', tip: 'If + had + ช่อง 3, would have + ช่อง 3 ใช้กับอดีตที่แก้ไม่ได้แล้ว เช่น If I had known, I would have come', words: `
pensive-face|regret|เสียดาย, เสียใจ|I regret not learning English sooner.|ฉันเสียดายที่ไม่ได้เรียนภาษาอังกฤษให้เร็วกว่านี้
door|opportunity|โอกาส|If I had known, I would have taken the opportunity.|ถ้าฉันรู้ ฉันคงคว้าโอกาสนั้นไว้แล้ว
motorway|decision|การตัดสินใจ|It was the best decision I've ever made.|มันเป็นการตัดสินใจที่ดีที่สุดในชีวิตฉัน
collision|consequence|ผลที่ตามมา|Every choice you make has a consequence.|ทุกทางเลือกของคุณมีผลที่ตามมา
snow-capped-mountain|overcome|เอาชนะอุปสรรค|She has overcome many difficulties in her life.|เธอเอาชนะความยากลำบากมามากมายในชีวิต
trophy|achieve|ทำสำเร็จ|You can achieve more than you think.|คุณทำได้สำเร็จมากกว่าที่คิด
mirror|realise|ตระหนัก, รู้ตัว|I didn't realise how much I had changed.|ฉันไม่รู้ตัวเลยว่าเปลี่ยนไปมากแค่ไหน
four-leaf-clover|fortunately|โชคดีที่|Fortunately, nobody was hurt in the accident.|โชคดีที่ไม่มีใครบาดเจ็บในอุบัติเหตุ` } ] },
  { id: 'c1', code: 'C1', name: 'ระดับสูง', land: 'เกาะลอยฟ้า', lessons: [
    { th: 'การโต้แย้ง', en: 'Making a case', tip: 'ลดน้ำหนักคำพูดให้สุภาพและเป็นวิชาการด้วย tend to, seem to หรือ It could be argued that …', words: `
speaking-head|assert|ยืนยันหนักแน่น|Critics assert that the policy has already failed.|นักวิจารณ์ยืนยันว่านโยบายนี้ล้มเหลวไปแล้ว
hole|flaw|ข้อบกพร่อง|There is a serious flaw in your argument.|ข้อโต้แย้งของคุณมีข้อบกพร่องร้ายแรง
axe|undermine|บั่นทอน|Constant delays could undermine public confidence.|ความล่าช้าไม่หยุดหย่อนอาจบั่นทอนความเชื่อมั่นของประชาชน
bullseye|valid|มีน้ำหนัก, สมเหตุสมผล|She raised several valid objections.|เธอยกข้อคัดค้านที่มีน้ำหนักขึ้นมาหลายข้อ
person-bowing|concede|จำต้องยอมรับ|Even his rivals concede that he is brilliant.|แม้แต่คู่แข่งก็ยังต้องยอมรับว่าเขาเก่งมาก
face-with-raised-eyebrow|sceptical|กังขา, ไม่ค่อยเชื่อ|Many experts remain sceptical about the results.|ผู้เชี่ยวชาญหลายคนยังกังขากับผลลัพธ์นี้
compass|biased|ลำเอียง|The report was criticised for being biased.|รายงานนี้ถูกวิจารณ์ว่าลำเอียง
puzzle-piece|coherent|เป็นเรื่องเป็นราว, สอดคล้องกัน|He failed to give a coherent explanation.|เขาอธิบายให้เป็นเรื่องเป็นราวไม่ได้` },
    { th: 'อารมณ์ซับซ้อน', en: 'Complex feelings', tip: 'คำขยายบางคำจับคู่กับอารมณ์เฉพาะคำ เช่น deeply moved, bitterly disappointed, utterly exhausted', words: `
face-with-rolling-eyes|resentful|ขุ่นเคืองใจ|She felt resentful about being left out.|เธอขุ่นเคืองใจที่ถูกมองข้าม
smiling-face-with-tear|nostalgic|คิดถึงวันเก่า ๆ|That song always makes me feel nostalgic.|เพลงนั้นทำให้ฉันคิดถึงวันเก่า ๆ เสมอ
person-shrugging|indifferent|เฉยเมย|He seemed completely indifferent to the news.|เขาดูเฉยเมยกับข่าวนี้อย่างสิ้นเชิง
thought-balloon|ambivalent|สองจิตสองใจ|I feel ambivalent about moving abroad.|ฉันยังสองจิตสองใจเรื่องย้ายไปต่างประเทศ
anxious-face-with-sweat|apprehensive|หวั่นใจ|Most students are apprehensive before an exam.|นักเรียนส่วนใหญ่หวั่นใจก่อนสอบ
face-with-spiral-eyes|overwhelmed|รับมือไม่ไหว, ท่วมท้น|I was overwhelmed by the amount of work.|งานเยอะจนฉันรับมือไม่ไหว
hugging-face|empathy|ความเห็นอกเห็นใจ|A good nurse needs patience and empathy.|พยาบาลที่ดีต้องมีความอดทนและความเห็นอกเห็นใจ
loudly-crying-face|devastated|ใจสลาย|The whole town was devastated by the loss.|คนทั้งเมืองใจสลายกับการสูญเสียครั้งนั้น` },
    { th: 'โลกที่เปลี่ยนไป', en: 'A changing world', tip: 'will have + ช่อง 3 ใช้พูดถึงสิ่งที่จะเสร็จก่อนเวลาหนึ่งในอนาคต เช่น By 2050, we will have found a cure.', words: `
light-bulb|breakthrough|การค้นพบครั้งสำคัญ|Scientists have made a major breakthrough in battery design.|นักวิทยาศาสตร์ค้นพบครั้งสำคัญด้านการออกแบบแบตเตอรี่
floppy-disk|obsolete|ล้าสมัย|This machine will be obsolete within five years.|เครื่องนี้จะล้าสมัยภายในห้าปี
mechanical-arm|automate|ทำให้เป็นระบบอัตโนมัติ|The factory plans to automate its entire production line.|โรงงานวางแผนจะทำให้สายการผลิตทั้งหมดเป็นระบบอัตโนมัติ
video-camera|surveillance|การเฝ้าระวังสอดส่อง|The building is under constant surveillance.|อาคารนี้ถูกเฝ้าระวังอยู่ตลอดเวลา
hammer-and-wrench|implement|นำมาใช้จริง|It took a year to implement the new system.|ใช้เวลาหนึ่งปีกว่าจะนำระบบใหม่มาใช้จริงได้
spider-web|vulnerable|เปราะบาง, เสี่ยงถูกโจมตี|Old software is vulnerable to attack.|ซอฟต์แวร์เก่าเสี่ยงต่อการถูกโจมตี
high-speed-train|unprecedented|ไม่เคยมีมาก่อน|Change is happening at an unprecedented speed.|การเปลี่ยนแปลงกำลังเกิดขึ้นเร็วอย่างที่ไม่เคยมีมาก่อน
crystal-ball|foresee|คาดการณ์ล่วงหน้า|Nobody could foresee how quickly things would change.|ไม่มีใครคาดการณ์ได้ว่าสิ่งต่าง ๆ จะเปลี่ยนเร็วขนาดนี้` },
    { th: 'เศรษฐกิจและอำนาจ', en: 'Money and power', tip: 'ใช้คำนามแทนกริยาให้เป็นทางการขึ้น เช่น They decided to expand → Their decision to expand', words: `
chart-increasing|inflation|เงินเฟ้อ|Inflation has pushed up the price of food.|เงินเฟ้อทำให้ราคาอาหารสูงขึ้น
crown|authority|อำนาจหน้าที่|The committee has no authority to change the law.|คณะกรรมการไม่มีอำนาจเปลี่ยนกฎหมาย
ladder|disparity|ความเหลื่อมล้ำ|There is a growing disparity between rich and poor.|ความเหลื่อมล้ำระหว่างคนรวยกับคนจนกว้างขึ้นเรื่อย ๆ
scissors|austerity|มาตรการรัดเข็มขัด|Years of austerity have damaged public services.|มาตรการรัดเข็มขัดหลายปีทำให้บริการสาธารณะเสียหาย
sheaf-of-rice|subsidy|เงินอุดหนุน|Many farmers depend on a government subsidy.|เกษตรกรจำนวนมากต้องพึ่งเงินอุดหนุนจากรัฐบาล
money-mouth-face|corruption|การทุจริต|The minister was accused of corruption.|รัฐมนตรีถูกกล่าวหาว่าทุจริต
chess-pawn|monopoly|การผูกขาด|One company has a monopoly on the market.|บริษัทเดียวผูกขาดตลาดนี้อยู่
bank|allocate|จัดสรร|We must allocate more money to education.|เราต้องจัดสรรเงินให้การศึกษามากขึ้น` },
    { th: 'ธรรมชาติในวิกฤต', en: 'Nature in crisis', tip: 'rather than ช่วยเปรียบเทียบทางเลือกได้กระชับ เช่น We should repair things rather than replace them.', words: `
honeybee|biodiversity|ความหลากหลายทางชีวภาพ|The forest is famous for its biodiversity.|ป่านี้ขึ้นชื่อเรื่องความหลากหลายทางชีวภาพ
dodo|extinction|การสูญพันธุ์|Thousands of species are facing extinction.|สิ่งมีชีวิตหลายพันชนิดกำลังเผชิญการสูญพันธุ์
evergreen-tree|sustainable|ยั่งยืน|We need a more sustainable way of living.|เราต้องการวิถีชีวิตที่ยั่งยืนกว่านี้
factory|emissions|การปล่อยก๊าซ|The city has cut its emissions by half.|เมืองนี้ลดการปล่อยก๊าซลงได้ครึ่งหนึ่ง
polar-bear|habitat|ถิ่นที่อยู่ตามธรรมชาติ|The new road would destroy their habitat.|ถนนสายใหม่จะทำลายถิ่นที่อยู่ของพวกมัน
oil-drum|deplete|ใช้จนร่อยหรอ|If we deplete these resources, nothing will replace them.|ถ้าเราใช้ทรัพยากรเหล่านี้จนร่อยหรอ ก็ไม่มีอะไรมาแทนได้
desert|barren|แห้งแล้งปลูกอะไรไม่ขึ้น|The once green valley is now barren.|หุบเขาที่เคยเขียวขจีตอนนี้แห้งแล้ง
ice|irreversible|ย้อนกลับไม่ได้|Some of the damage may be irreversible.|ความเสียหายบางส่วนอาจแก้กลับคืนไม่ได้` },
    { th: 'สำนวนน่ารู้', en: 'Useful idioms', tip: 'สำนวนเปลี่ยนคำข้างในไม่ได้ ต้องจำทั้งชุด และมักใช้พูดมากกว่าเขียนทางการ', words: `
fire|play with fire|เล่นกับไฟ|You play with fire when you lie to the police.|โกหกตำรวจก็เหมือนเล่นกับไฟ
ice|break the ice|ทำให้หายเกร็ง|He told a joke to break the ice.|เขาเล่าเรื่องตลกเพื่อให้ทุกคนหายเกร็ง
elephant|the elephant in the room|เรื่องใหญ่ที่ไม่มีใครกล้าพูดถึง|Money was the elephant in the room.|เรื่องเงินเป็นเรื่องใหญ่ที่ไม่มีใครกล้าพูดถึง
open-book|read between the lines|อ่านความหมายที่ซ่อนอยู่|You have to read between the lines.|คุณต้องอ่านความหมายที่ซ่อนอยู่ให้ออก
nut-and-bolt|the nuts and bolts|รายละเอียดในทางปฏิบัติ|Let's discuss the nuts and bolts of the plan.|มาคุยรายละเอียดในทางปฏิบัติของแผนกัน
tongue|bite your tongue|กลั้นไว้ไม่พูด|Sometimes it's wiser to bite your tongue.|บางครั้งกลั้นไว้ไม่พูดจะฉลาดกว่า
scissors|cut corners|ทำลวก ๆ เพื่อประหยัด|Never cut corners when it comes to safety.|อย่าทำลวก ๆ ในเรื่องความปลอดภัย
hourglass-not-done|in the long run|ในระยะยาว|It will save you money in the long run.|มันจะช่วยคุณประหยัดเงินในระยะยาว` },
    { th: 'ภาษาวิชาการ', en: 'Academic English', tip: 'whereas ใช้เปรียบต่าง ส่วน hence และ thus แปลว่าดังนั้น พบมากในงานเขียนทางการ', words: `
magnifying-glass-tilted-right|scrutiny|การตรวจสอบอย่างละเอียด|The theory does not stand up to scrutiny.|ทฤษฎีนี้ไม่ผ่านการตรวจสอบอย่างละเอียด
link|correlation|ความสัมพันธ์ทางสถิติ|There is a clear correlation between sleep and memory.|การนอนกับความจำมีความสัมพันธ์กันชัดเจน
test-tube|hypothesis|สมมติฐาน|The data did not support our hypothesis.|ข้อมูลไม่สนับสนุนสมมติฐานของเรา
ledger|comprehensive|ครอบคลุมครบถ้วน|The book offers a comprehensive guide to grammar.|หนังสือเล่มนี้เป็นคู่มือไวยากรณ์ที่ครอบคลุมครบถ้วน
gear|mechanism|กลไก|The exact mechanism is still not understood.|กลไกที่แน่ชัดยังไม่เป็นที่เข้าใจ
footprints|preliminary|เบื้องต้น|These preliminary findings look promising.|ผลเบื้องต้นเหล่านี้ดูมีแนวโน้มดี
right-anger-bubble|imply|บอกเป็นนัย|The figures imply that demand is falling.|ตัวเลขบอกเป็นนัยว่าความต้องการกำลังลดลง
prohibited|constraint|ข้อจำกัด|Time was the main constraint on the study.|เวลาเป็นข้อจำกัดหลักของการศึกษานี้` },
    { th: 'เน้นให้หนักแน่น', en: 'Adding emphasis', tip: 'ขึ้นต้นด้วยคำเชิงปฏิเสธแล้วสลับกริยาช่วยมาไว้หน้าประธาน เช่น Never have I seen such a crowd.', words: `
star-struck|remarkable|น่าทึ่ง|Rarely have I met such a remarkable person.|ฉันแทบไม่เคยเจอคนที่น่าทึ่งขนาดนี้
hundred-points|thoroughly|อย่างถี่ถ้วน|Only after checking it thoroughly did she sign.|เธอเซ็นก็ต่อเมื่อตรวจอย่างถี่ถ้วนแล้ว
bomb|drastic|ขนานใหญ่, รุนแรง|Nothing less than a drastic change will work.|ต้องเปลี่ยนแปลงขนานใหญ่เท่านั้นถึงจะได้ผล
key|crucial|สำคัญยิ่ง|What is crucial is that we act now.|สิ่งสำคัญยิ่งคือเราต้องลงมือตอนนี้
ring-buoy|resilience|พลังในการลุกขึ้นใหม่|It was her resilience that impressed everyone.|พลังในการลุกขึ้นใหม่ของเธอนี่เองที่ทำให้ทุกคนประทับใจ
cactus|endure|ทนฝ่าฟัน|Little did they know what they would endure.|พวกเขาแทบไม่รู้เลยว่าจะต้องทนฝ่าฟันอะไรบ้าง
stopwatch|scarcely|แทบจะยังไม่|I had scarcely sat down when the phone rang.|ฉันแทบจะยังไม่ทันนั่ง โทรศัพท์ก็ดัง
flexed-biceps|determination|ความมุ่งมั่น|Not once did she lose her determination.|เธอไม่เคยเสียความมุ่งมั่นเลยสักครั้ง` } ] },
  { id: 'c2', code: 'C2', name: 'ระดับเชี่ยวชาญ', land: 'สุดขอบจักรวาล', lessons: [
    { th: 'ความหมายละเอียด', en: 'Shades of meaning', tip: 'คำที่แปลไทยใกล้กันอาจให้ความรู้สึกต่างกัน thrifty คือประหยัดแบบน่าชม ส่วน stingy คือขี้เหนียว', words: `
artist-palette|nuance|ความต่างอันละเอียดอ่อน|The translation misses every nuance of the original.|คำแปลนี้เก็บความละเอียดอ่อนของต้นฉบับไม่ได้เลย
foggy|nebulous|เลือนราง ไม่ชัดเจน|His plans for the future remain nebulous.|แผนอนาคตของเขายังเลือนรางไม่ชัดเจน
sewing-needle|meticulous|พิถีพิถัน|The restoration required meticulous attention to detail.|งานบูรณะนี้ต้องใส่ใจรายละเอียดอย่างพิถีพิถัน
firecracker|volatile|ผันผวน ปะทุง่าย|The situation on the border remains volatile.|สถานการณ์ที่ชายแดนยังคงผันผวน
candle|ephemeral|อยู่เพียงชั่วครู่|Fame is often more ephemeral than people expect.|ชื่อเสียงมักอยู่สั้นกว่าที่คนคิด
mobile-phone|ubiquitous|มีอยู่ทุกหนทุกแห่ง|Smartphones have become ubiquitous in modern life.|สมาร์ตโฟนมีอยู่ทุกหนทุกแห่งในชีวิตสมัยใหม่
feather|tenuous|เบาบาง ไม่หนักแน่น|The link between the two events is tenuous.|ความเชื่อมโยงระหว่างสองเหตุการณ์นี้เบาบางมาก
lady-beetle|innocuous|ไม่มีพิษภัย|It sounded like an innocuous remark at first.|ตอนแรกฟังดูเป็นคำพูดที่ไม่มีพิษภัย` },
    { th: 'วาทศิลป์', en: 'Rhetoric', tip: 'นักพูดเก่ง ๆ ชอบใช้ชุดสาม เช่น We came, we saw, we conquered. และถามคำถามที่ไม่ต้องการคำตอบ', words: `
studio-microphone|eloquent|พูดได้คมคาย|She gave an eloquent speech without any notes.|เธอกล่าวสุนทรพจน์ได้คมคายโดยไม่ดูโพย
parrot|platitude|คำพูดเฝือ ๆ|The speech offered one platitude after another.|สุนทรพจน์นั้นมีแต่คำพูดเฝือ ๆ ต่อกันไป
boomerang|rebuttal|การโต้กลับ|His rebuttal was both swift and convincing.|การโต้กลับของเขาทั้งรวดเร็วและน่าเชื่อ
smirking-face|insinuate|พูดเหน็บเป็นนัย|Are you trying to insinuate that I lied?|คุณกำลังจะเหน็บว่าฉันโกหกเหรอ
fishing-pole|provocative|ยั่วให้ถกเถียง|The title of the article is deliberately provocative.|ชื่อบทความนี้จงใจยั่วให้คนถกเถียง
shushing-face|reticent|ไม่ค่อยยอมพูด|He was reticent about his past.|เขาไม่ค่อยยอมพูดเรื่องอดีตของตัวเอง
clamp|succinct|สั้นกระชับ|Her summary was succinct but complete.|บทสรุปของเธอสั้นกระชับแต่ครบถ้วน
megaphone|vociferous|ส่งเสียงคัดค้านอื้ออึง|The plan has met with vociferous opposition.|แผนนี้เจอเสียงคัดค้านอื้ออึง` },
    { th: 'นิสัยและท่าที', en: 'Character and manner', tip: 'คำบอกนิสัยมีน้ำเสียงในตัว confident เป็นบวก ส่วน conceited และ haughty เป็นลบ', words: `
fox|shrewd|หลักแหลมทันคน|She is a shrewd judge of character.|เธอดูคนออกอย่างหลักแหลม
snake|devious|เจ้าเล่ห์|He used devious methods to win the contract.|เขาใช้วิธีเจ้าเล่ห์เพื่อให้ได้สัญญา
wind-face|capricious|เอาแน่เอานอนไม่ได้|The weather in the mountains is capricious.|อากาศบนภูเขาเอาแน่เอานอนไม่ได้
rock|stoic|นิ่งอดทน|He remained stoic throughout the whole ordeal.|เขานิ่งอดทนตลอดช่วงเวลาอันเลวร้ายนั้น
dove|magnanimous|ใจกว้างไม่ถือสา|The champion was magnanimous in victory.|แชมป์ใจกว้างแม้ในยามที่ชนะ
sloth|lethargic|เฉื่อยชาไม่มีแรง|The heat made everyone feel lethargic.|อากาศร้อนทำให้ทุกคนเฉื่อยชา
cat-face|aloof|ไว้ตัว ห่างเหิน|New colleagues often find him cold and aloof.|เพื่อนร่วมงานใหม่มักรู้สึกว่าเขาเย็นชาและไว้ตัว
high-voltage|impetuous|หุนหันพลันแล่น|It was an impetuous decision that he later regretted.|มันเป็นการตัดสินใจหุนหันที่เขามาเสียใจทีหลัง` },
    { th: 'กฎหมายและจริยธรรม', en: 'Law and ethics', tip: 'ภาษาทางการใช้ should ขึ้นต้นแทน if ได้ เช่น Should you have any questions, please contact us.', words: `
judge|impartial|เป็นกลาง|A judge must be impartial at all times.|ผู้พิพากษาต้องเป็นกลางตลอดเวลา
scroll|jurisdiction|เขตอำนาจ|The case falls outside the court's jurisdiction.|คดีนี้อยู่นอกเขตอำนาจของศาล
unlocked|loophole|ช่องโหว่ของกฎหมาย|The company exploited a loophole in the tax law.|บริษัทใช้ประโยชน์จากช่องโหว่ของกฎหมายภาษี
lying-face|perjury|การเบิกความเท็จ|The witness was charged with perjury.|พยานถูกตั้งข้อหาเบิกความเท็จ
bird|exonerate|พิสูจน์ว่าไม่ผิด|New evidence could exonerate him completely.|หลักฐานใหม่อาจพิสูจน์ได้ว่าเขาไม่ผิดเลย
balance-scale|culpable|มีความผิด|The inquiry found both drivers equally culpable.|ผลสอบสวนพบว่าคนขับทั้งสองมีความผิดเท่ากัน
no-entry|infringe|ละเมิด|The new rule may infringe our basic rights.|กฎใหม่อาจละเมิดสิทธิขั้นพื้นฐานของเรา
smiling-face-with-horns|unscrupulous|ไร้จรรยาบรรณ|Some unscrupulous sellers target elderly people.|ผู้ขายไร้จรรยาบรรณบางคนมุ่งเป้าไปที่ผู้สูงอายุ` },
    { th: 'ปรัชญาและความคิด', en: 'Ideas and thought', tip: 'were it not for + คำนาม แปลว่าถ้าไม่มี เช่น Were it not for music, life would be dull.', words: `
infinity|paradox|เรื่องที่ขัดแย้งในตัวเอง|It's a paradox that more choice makes us unhappy.|ยิ่งมีตัวเลือกมากเรายิ่งไม่มีความสุข เป็นเรื่องที่ขัดแย้งในตัวเอง
yin-yang|dichotomy|การแบ่งเป็นสองขั้ว|There is a false dichotomy between art and science.|การแบ่งศิลปะกับวิทยาศาสตร์เป็นสองขั้วนั้นไม่จริง
brain|cognition|กระบวนการรู้คิด|Language and cognition are closely connected.|ภาษากับกระบวนการรู้คิดเชื่อมโยงกันใกล้ชิด
puzzle-piece|conundrum|ปัญหาที่ขบไม่แตก|How to pay for it remains a conundrum.|จะหาเงินจากไหนมาจ่ายยังเป็นปัญหาที่ขบไม่แตก
wilted-flower|futile|เปล่าประโยชน์|All attempts to persuade her proved futile.|ความพยายามโน้มน้าวเธอทั้งหมดเปล่าประโยชน์
magic-wand|intuition|ลางสังหรณ์|Trust your intuition when the facts are unclear.|เชื่อลางสังหรณ์ของคุณเมื่อข้อเท็จจริงไม่ชัดเจน
telescope|profound|ลึกซึ้ง|The book had a profound effect on my thinking.|หนังสือเล่มนี้มีผลลึกซึ้งต่อความคิดของฉัน
mirror|introspection|การสำรวจใจตัวเอง|A long walk gives you time for introspection.|การเดินเล่นนาน ๆ ทำให้มีเวลาสำรวจใจตัวเอง` },
    { th: 'สำนวนเจ้าของภาษา', en: 'Native-like idioms', tip: 'ได้ยินบ่อยในข่าวและที่ทำงาน ฟังให้เข้าใจก่อน แล้วค่อยหัดใช้ทีละสำนวน', words: `
hammer|hit the nail on the head|พูดได้ตรงประเด็น|You have hit the nail on the head.|คุณพูดได้ตรงประเด็นพอดี
hatching-chick|count your chickens|ดีใจล่วงหน้าเร็วเกินไป|Don't count your chickens before they hatch.|อย่าเพิ่งดีใจก่อนที่เรื่องจะสำเร็จ
wolf|cry wolf|ร้องหลอกจนไม่มีใครเชื่อ|If you cry wolf, nobody will believe you later.|ถ้าคุณร้องหลอก ต่อไปจะไม่มีใครเชื่อ
salt|with a pinch of salt|แบบฟังหูไว้หู|Take his stories with a pinch of salt.|เรื่องที่เขาเล่าต้องฟังหูไว้หู
ear|play it by ear|ว่ากันไปตามสถานการณ์|We have no plan, so let's play it by ear.|เราไม่มีแผน งั้นก็ว่ากันไปตามสถานการณ์
cat|let the cat out of the bag|เผลอทำความลับแตก|Someone let the cat out of the bag.|มีคนเผลอทำความลับแตก
thread|hang by a thread|แขวนอยู่บนเส้นด้าย|Hundreds of jobs now hang by a thread.|ตอนนี้งานหลายร้อยตำแหน่งแขวนอยู่บนเส้นด้าย
goal-net|move the goalposts|เปลี่ยนกติกากลางคัน|They always move the goalposts at the last minute.|พวกเขาชอบเปลี่ยนกติกากลางคันในนาทีสุดท้าย` },
    { th: 'ภาษาวรรณกรรม', en: 'Literary language', tip: 'อุปลักษณ์ (metaphor) เปรียบสิ่งหนึ่งเป็นอีกสิ่งโดยไม่ใช้ like หรือ as เช่น Time is a thief.', words: `
performing-arts|protagonist|ตัวละครเอก|The protagonist slowly loses his grip on reality.|ตัวละครเอกค่อย ๆ หลุดจากโลกความจริง
derelict-house|desolate|ร้างไร้ผู้คน|The story opens on a desolate stretch of coast.|เรื่องเปิดฉากที่ชายฝั่งร้างไร้ผู้คน
crystal-ball|foreshadow|บอกใบ้เหตุการณ์ข้างหน้า|The opening lines foreshadow the tragic ending.|บรรทัดแรก ๆ บอกใบ้ตอนจบอันน่าเศร้า
musical-notes|evocative|ปลุกภาพและความรู้สึก|Her writing is rich and evocative.|งานเขียนของเธอละเมียดละไมและปลุกภาพในใจ
spider-web|convoluted|ซับซ้อนวกวน|The plot is too convoluted to follow.|โครงเรื่องวกวนเกินกว่าจะตามทัน
sunset|melancholy|ความเศร้าหม่น|A quiet melancholy runs through the whole novel.|ความเศร้าหม่นเงียบ ๆ แทรกอยู่ทั่วทั้งเล่ม
moai|enigmatic|ลึกลับน่าฉงน|She answered with an enigmatic smile.|เธอตอบด้วยรอยยิ้มลึกลับน่าฉงน
ghost|haunting|ตราตรึงชวนหลอน|The film ends with a haunting image.|หนังจบด้วยภาพที่ตราตรึงชวนหลอน` },
    { th: 'สู่ความเชี่ยวชาญ', en: 'The road to mastery', tip: 'ระดับนี้ไม่ได้วัดที่คำยาก แต่วัดที่เลือกคำได้พอดีกับคน สถานที่ และน้ำเสียง', words: `
snow-capped-mountain|pinnacle|จุดสูงสุด|Winning the prize was the pinnacle of her career.|การได้รางวัลนั้นคือจุดสูงสุดในอาชีพของเธอ
ant|perseverance|ความเพียร|Talent matters less than perseverance.|พรสวรรค์สำคัญน้อยกว่าความเพียร
gem-stone|invaluable|มีค่าจนประเมินไม่ได้|Your advice has been invaluable to us.|คำแนะนำของคุณมีค่ากับเราจนประเมินไม่ได้
check-mark|unequivocal|ชัดเจนไม่มีข้อสงสัย|The answer was an unequivocal no.|คำตอบคือไม่ อย่างชัดเจนไม่มีข้อสงสัย
bridge-at-night|seamless|ราบรื่นไร้รอยต่อ|The change from one system to another was seamless.|การเปลี่ยนจากระบบหนึ่งไปอีกระบบราบรื่นไร้รอยต่อ
hourglass-done|painstaking|ละเอียดลออด้วยความอุตสาหะ|It took years of painstaking work to finish.|ต้องทำงานละเอียดลออหลายปีกว่าจะเสร็จ
books|erudite|รอบรู้คงแก่เรียน|He is erudite, yet never shows off.|เขารอบรู้มากแต่ไม่เคยอวด
rocket|surpass|เหนือกว่า, เกินกว่า|The results surpass our wildest expectations.|ผลลัพธ์เกินกว่าที่เราเคยคาดฝันไว้มาก` } ] },
];

for (const L of LEVELS) L.lessons.forEach((l, i) => {
  l.id = `${L.id}-${i + 1}`; l.level = L.id; l.n = i + 1;
  l.words = l.words.trim().split('\n').map((row, k) => {
    const [art, en, th, s, sth] = row.split('|');
    return { id: `${l.id}-${k + 1}`, art, en, th, s, sth };
  });
});

if (typeof module !== 'undefined') module.exports = { LEVELS };
