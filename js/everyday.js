// คำในชีวิตประจำวัน แบ่งชุดละ 8 คำตามระดับ CEFR (A1–C2) เปิดเรียนได้ทุกชุดโดยไม่ต้องปลดล็อก
// แต่ละบรรทัดของ words: ภาพ|คำศัพท์|คำแปล|ประโยคตัวอย่าง|คำแปลประโยค (คำต้องอยู่ในประโยคตรงตัว)
// แก้แล้วรัน: node tools/check-everyday.mjs · node tools/build-art.mjs · python tools/build-audio.py --everyday
// ภาพ num- day- mon- pos- freq- ปั้นเองด้วย tools/render-everyday-icons.py
const EVERYDAY = [
  { id: 'a1', sets: [
    { th: 'เลข 1 ถึง 8', en: 'Numbers 1–8', tip: 'ของตั้งแต่สองชิ้นขึ้นไป คำนามต้องเติม -s เช่น two coffees', words: `
num-1|one|หนึ่ง|I have one question.|ฉันมีคำถามหนึ่งข้อ
num-2|two|สอง|Two coffees, please.|ขอกาแฟสองแก้ว
num-3|three|สาม|We stay for three nights.|เราพักสามคืน
num-4|four|สี่|A table for four, please.|ขอโต๊ะสำหรับสี่คน
num-5|five|ห้า|I will be there in five minutes.|ฉันจะไปถึงในห้านาที
num-6|six|หก|The shop closes at six.|ร้านปิดหกโมง
num-7|seven|เจ็ด|I get up at seven every day.|ฉันตื่นเจ็ดโมงทุกวัน
num-8|eight|แปด|She works eight hours a day.|เธอทำงานวันละแปดชั่วโมง` },
    { th: 'เลขที่ใหญ่ขึ้น', en: 'Bigger numbers', tip: 'hundred และ thousand ที่มีตัวเลขนำหน้าไม่ต้องเติม -s เช่น two hundred baht', words: `
num-9|nine|เก้า|The bus leaves at nine.|รถเมล์ออกเก้าโมง
num-10|ten|สิบ|It costs ten dollars.|มันราคาสิบดอลลาร์
num-11|eleven|สิบเอ็ด|I go to bed at eleven.|ฉันเข้านอนห้าทุ่ม
num-12|twelve|สิบสอง|There are twelve eggs in the box.|ในกล่องมีไข่สิบสองฟอง
num-20|twenty|ยี่สิบ|The walk takes twenty minutes.|เดินใช้เวลายี่สิบนาที
num-50|fifty|ห้าสิบ|This shirt is fifty baht.|เสื้อตัวนี้ห้าสิบบาท
num-100|hundred|ร้อย|I need two hundred baht.|ฉันต้องใช้เงินสองร้อยบาท
num-1000|thousand|พัน|The room is one thousand baht a night.|ห้องราคาคืนละหนึ่งพันบาท` },
    { th: 'วันในสัปดาห์', en: 'Days of the week', tip: 'ใช้ on หน้าชื่อวัน เช่น on Monday และขึ้นต้นด้วยตัวใหญ่เสมอ', words: `
day-1|Monday|วันจันทร์|I start work on Monday.|ฉันเริ่มงานวันจันทร์
day-2|Tuesday|วันอังคาร|We have a meeting on Tuesday.|เรามีประชุมวันอังคาร
day-3|Wednesday|วันพุธ|The museum is free on Wednesday.|พิพิธภัณฑ์เข้าฟรีวันพุธ
day-4|Thursday|วันพฤหัสบดี|Can you come on Thursday?|คุณมาวันพฤหัสได้ไหม
day-5|Friday|วันศุกร์|Let's have dinner on Friday.|ไปกินข้าวเย็นกันวันศุกร์นะ
day-6|Saturday|วันเสาร์|I clean my room on Saturday.|ฉันทำความสะอาดห้องวันเสาร์
day-7|Sunday|วันอาทิตย์|The bank is closed on Sunday.|ธนาคารปิดวันอาทิตย์
sun-with-face|day|วัน|Have a nice day!|ขอให้เป็นวันที่ดีนะ` },
    { th: 'เดือน มกราคมถึงสิงหาคม', en: 'January to August', tip: 'ใช้ in หน้าชื่อเดือน เช่น in May แต่ถ้ามีวันที่ด้วยใช้ on เช่น on May 5', words: `
mon-1|January|มกราคม|It is cool in January.|เดือนมกราคมอากาศเย็น
mon-2|February|กุมภาพันธ์|My exam is in February.|ฉันสอบเดือนกุมภาพันธ์
mon-3|March|มีนาคม|School ends in March.|โรงเรียนปิดเทอมเดือนมีนาคม
mon-4|April|เมษายน|Songkran is in April.|สงกรานต์อยู่ในเดือนเมษายน
mon-5|May|พฤษภาคม|The rain starts in May.|ฝนเริ่มตกเดือนพฤษภาคม
mon-6|June|มิถุนายน|We are moving house in June.|เราจะย้ายบ้านเดือนมิถุนายน
mon-7|July|กรกฎาคม|Her birthday is in July.|วันเกิดเธออยู่เดือนกรกฎาคม
mon-8|August|สิงหาคม|I am on holiday in August.|ฉันหยุดพักร้อนเดือนสิงหาคม` },
    { th: 'กันยายนถึงธันวาคม และช่วงปี', en: 'September to December', tip: 'last month คือเดือนที่แล้ว next year คือปีหน้า ไม่ต้องใส่ in ข้างหน้า', words: `
mon-9|September|กันยายน|The course starts in September.|คอร์สเริ่มเดือนกันยายน
mon-10|October|ตุลาคม|It rains a lot in October.|เดือนตุลาคมฝนตกเยอะ
mon-11|November|พฤศจิกายน|Loy Krathong is in November.|ลอยกระทงอยู่เดือนพฤศจิกายน
mon-12|December|ธันวาคม|Many people travel in December.|คนเที่ยวกันเยอะในเดือนธันวาคม
spiral-calendar|month|เดือน|I get paid every month.|ฉันได้เงินเดือนทุกเดือน
fireworks|year|ปี|Happy New Year!|สวัสดีปีใหม่
couch-and-lamp|weekend|สุดสัปดาห์|What are you doing this weekend?|สุดสัปดาห์นี้คุณจะทำอะไร
beach-with-umbrella|holiday|วันหยุด|Tomorrow is a holiday.|พรุ่งนี้เป็นวันหยุด` },
    { th: 'สี', en: 'Colours', tip: 'คำบอกสีวางหน้าคำนาม เช่น a red car ไม่ใช่ a car red', words: `
red-heart|red|สีแดง|Stop at the red light.|หยุดที่ไฟแดง
blue-heart|blue|สีน้ำเงิน, สีฟ้า|My bag is the blue one.|กระเป๋าฉันใบสีน้ำเงิน
green-heart|green|สีเขียว|I would like the green curry.|ฉันขอแกงเขียวหวาน
yellow-heart|yellow|สีเหลือง|She has a yellow umbrella.|เธอมีร่มสีเหลือง
white-heart|white|สีขาว|He is wearing a white shirt.|เขาใส่เสื้อสีขาว
black-heart|black|สีดำ|I drink black coffee.|ฉันดื่มกาแฟดำ
pink-heart|pink|สีชมพู|The pink taxi is ours.|แท็กซี่คันสีชมพูเป็นของเรา
brown-heart|brown|สีน้ำตาล|She has brown eyes.|เธอมีตาสีน้ำตาล` },
    { th: 'คำถามที่ใช้ทุกวัน', en: 'Question words', tip: 'คำถามพวกนี้วางไว้หน้าประโยคเสมอ แล้วตามด้วย is, are, do หรือ does', words: `
red-question-mark|what|อะไร|What is this?|นี่คืออะไร
round-pushpin|where|ที่ไหน|Where is the toilet?|ห้องน้ำอยู่ที่ไหน
tear-off-calendar|when|เมื่อไร|When does it open?|มันเปิดเมื่อไร
bust-in-silhouette|who|ใคร|Who is that man?|ผู้ชายคนนั้นคือใคร
thinking-face|why|ทำไม|Why are you late?|ทำไมคุณมาสาย
gear|how|อย่างไร|How do I get there?|ฉันจะไปที่นั่นอย่างไร
backhand-index-pointing-up|which|อันไหน|Which bus goes to the airport?|รถเมล์สายไหนไปสนามบิน
money-bag|how much|เท่าไร|How much is this?|อันนี้เท่าไร` },
    { th: 'ผู้คน', en: 'People', tip: 'คนเดียวใช้ child หลายคนใช้ children ส่วน people คือคนหลายคนอยู่แล้ว ไม่ต้องเติม -s', words: `
man|man|ผู้ชาย|That man works here.|ผู้ชายคนนั้นทำงานที่นี่
woman|woman|ผู้หญิง|The woman in red is my boss.|ผู้หญิงชุดแดงคือหัวหน้าฉัน
boy|boy|เด็กผู้ชาย|The boy is playing outside.|เด็กผู้ชายเล่นอยู่ข้างนอก
girl|girl|เด็กผู้หญิง|The girl has long hair.|เด็กผู้หญิงคนนั้นผมยาว
child|child|เด็ก|One ticket for a child, please.|ขอตั๋วเด็กหนึ่งใบ
busts-in-silhouette|people|ผู้คน|There are many people here.|ที่นี่คนเยอะมาก
person-in-tuxedo|husband|สามี|My husband is at work.|สามีฉันอยู่ที่ทำงาน
person-with-veil|wife|ภรรยา|His wife is a doctor.|ภรรยาเขาเป็นหมอ` },
    { th: 'หน้าตาและร่างกาย', en: 'Face and body', tip: 'พูดถึงอวัยวะต้องบอกเจ้าของ เช่น my hand, your nose', words: `
bust-in-silhouette|head|หัว, ศีรษะ|Mind your head.|ระวังหัวนะ
person-getting-haircut|hair|ผม|I wash my hair every day.|ฉันสระผมทุกวัน
eye|eye|ตา|Something is in my eye.|มีอะไรเข้าตาฉัน
ear|ear|หู|My ear hurts.|ฉันเจ็บหู
nose|nose|จมูก|The baby has a small nose.|เด็กทารกจมูกเล็ก
mouth|mouth|ปาก|Open your mouth, please.|กรุณาอ้าปาก
raised-hand|hand|มือ|Hold my hand.|จับมือฉันไว้
foot|foot|เท้า|I hurt my foot.|ฉันเจ็บเท้า` },
    { th: 'ของกินของดื่ม', en: 'More food and drink', tip: 'สั่งของกินให้สุภาพ ใช้ Can I have ... , please?', words: `
teacup-without-handle|tea|ชา|I would like hot tea, please.|ขอชาร้อนค่ะ
beverage-box|juice|น้ำผลไม้|Do you have orange juice?|มีน้ำส้มไหม
candy|sugar|น้ำตาล|No sugar, please.|ไม่ใส่น้ำตาลนะ
salt|salt|เกลือ|Can you pass the salt?|ช่วยส่งเกลือให้หน่อย
cut-of-meat|meat|เนื้อสัตว์|I don't eat meat.|ฉันไม่กินเนื้อสัตว์
broccoli|vegetable|ผัก|Which vegetable do you like?|คุณชอบผักอะไร
grapes|fruit|ผลไม้|Fruit is good for you.|ผลไม้ดีต่อร่างกาย
soft-ice-cream|ice cream|ไอศกรีม|The children want ice cream.|เด็ก ๆ อยากกินไอศกรีม` },
    { th: 'ผักและผลไม้', en: 'Fruit and vegetables', tip: 'ซื้อของในตลาดพูดว่า a kilo of ... เช่น a kilo of mangoes', words: `
banana|banana|กล้วย|I eat a banana every morning.|ฉันกินกล้วยทุกเช้า
tangerine|orange|ส้ม|This orange is very sweet.|ส้มลูกนี้หวานมาก
mango|mango|มะม่วง|I love mango with sticky rice.|ฉันชอบข้าวเหนียวมะม่วง
watermelon|watermelon|แตงโม|Cold watermelon is great in summer.|หน้าร้อนกินแตงโมเย็น ๆ ดีที่สุด
pineapple|pineapple|สับปะรด|Is there pineapple on this pizza?|พิซซ่านี้มีสับปะรดไหม
tomato|tomato|มะเขือเทศ|Put a tomato in the salad.|ใส่มะเขือเทศในสลัดหนึ่งลูก
potato|potato|มันฝรั่ง|He is cooking a potato.|เขากำลังทำมันฝรั่ง
carrot|carrot|แครอท|Rabbits like carrot tops.|กระต่ายชอบใบแครอท` },
    { th: 'หิวแล้ว', en: 'Time to eat', tip: 'หิวใช้ I am hungry ไม่ใช่ I hungry เพราะ hungry เป็นคำบอกลักษณะ ต้องมี am', words: `
fork-and-knife-with-plate|eat|กิน|Let's eat together.|มากินด้วยกันเถอะ
cup-with-straw|drink|ดื่ม|I drink a lot of water.|ฉันดื่มน้ำเยอะ
bento-box|lunch|อาหารกลางวัน|What do you want for lunch?|กลางวันนี้อยากกินอะไร
curry-rice|dinner|อาหารเย็น|Dinner is ready!|อาหารเย็นเสร็จแล้ว
drooling-face|hungry|หิว|I am so hungry.|ฉันหิวมาก
hot-face|thirsty|กระหายน้ำ|Are you thirsty?|คุณหิวน้ำไหม
face-savoring-food|delicious|อร่อย|This soup is delicious.|ซุปนี้อร่อยมาก
hot-pepper|spicy|เผ็ด|Not too spicy, please.|ขอไม่เผ็ดมากนะ` },
    { th: 'ไป มา ฟัง พูด', en: 'Everyday actions', tip: 'ประธานเป็น he, she, it ต้องเติม -s ที่กริยา เช่น she goes, he reads', words: `
person-walking|go|ไป|I go to work by train.|ฉันไปทำงานด้วยรถไฟ
rightwards-hand|come|มา|Come here, please.|มานี่หน่อย
eyes|see|เห็น|I can see the sea from here.|จากตรงนี้ฉันเห็นทะเล
ear-with-hearing-aid|hear|ได้ยิน|Can you hear me?|ได้ยินฉันไหม
speaking-head|speak|พูด|Do you speak English?|คุณพูดภาษาอังกฤษได้ไหม
open-book|read|อ่าน|I read the news every day.|ฉันอ่านข่าวทุกวัน
writing-hand|write|เขียน|Please write your name here.|กรุณาเขียนชื่อตรงนี้
headphone|listen|ฟัง|I listen to music on the bus.|ฉันฟังเพลงบนรถเมล์` },
    { th: 'เปิด ปิด หยุด รอ', en: 'Open, close, stop', tip: 'ขอให้หยุดหรือรอแบบสุภาพ เติม please ท้ายประโยค เช่น Wait here, please.', words: `
unlocked|open|เปิด|Can you open the window?|ช่วยเปิดหน้าต่างหน่อยได้ไหม
door|close|ปิด|Please close the door.|กรุณาปิดประตู
seat|sit|นั่ง|You can sit here.|คุณนั่งตรงนี้ได้
person-standing|stand|ยืน|Please stand behind the line.|กรุณายืนหลังเส้น
footprints|walk|เดิน|We can walk to the market.|เราเดินไปตลาดได้
person-running|run|วิ่ง|I run in the park.|ฉันวิ่งในสวน
stop-sign|stop|หยุด|Stop here, please.|จอดตรงนี้ครับ
hourglass-not-done|wait|รอ|Wait a minute, please.|รอสักครู่นะ` },
    { th: 'อยากได้ ต้องการ ชอบ', en: 'Want, need, like', tip: 'want to, need to, like to ตามด้วยกริยารูปเดิม เช่น I want to go home', words: `
star-struck|want|อยาก, อยากได้|I want a new phone.|ฉันอยากได้โทรศัพท์ใหม่
sos-button|need|จำเป็นต้องมี|I need some help.|ฉันต้องการความช่วยเหลือ
thumbs-up|like|ชอบ|I like this song.|ฉันชอบเพลงนี้
heart-hands|love|รัก|I love my family.|ฉันรักครอบครัว
backpack|have|มี|Do you have a pen?|คุณมีปากกาไหม
wrapped-gift|give|ให้|Give me your number.|ขอเบอร์คุณหน่อย
pinching-hand|take|เอา, หยิบ|You can take this one.|คุณเอาอันนี้ไปได้
shopping-bags|buy|ซื้อ|I want to buy some fruit.|ฉันอยากซื้อผลไม้` },
    { th: 'ใหญ่ เล็ก ใหม่ เก่า', en: 'Opposites 1', tip: 'old ใช้ได้ทั้งของเก่าและคนอายุมาก ถ้าพูดถึงคน ตรงข้ามคือ young', words: `
elephant|big|ใหญ่|This room is very big.|ห้องนี้ใหญ่มาก
mouse|small|เล็ก|The shoes are too small.|รองเท้าเล็กเกินไป
snake|long|ยาว|It is a long way from here.|จากนี่ไปไกลมาก
shorts|short|สั้น|I had a short break.|ฉันพักสั้น ๆ
new-button|new|ใหม่|Is this phone new?|โทรศัพท์นี้ใหม่ไหม
amphora|old|เก่า|My computer is old.|คอมพิวเตอร์ฉันเก่าแล้ว
high-speed-train|fast|เร็ว|This train is really fast.|รถไฟขบวนนี้เร็วมาก
snail|slow|ช้า|The internet is slow today.|วันนี้เน็ตช้า` },
    { th: 'ดี แย่ ง่าย ยาก', en: 'Opposites 2', tip: 'too แปลว่าเกินไป ส่วน very แปลว่ามาก เช่น too difficult คือยากเกินไป', words: `
thumbs-up|good|ดี|That is a good idea.|เป็นความคิดที่ดี
thumbs-down|bad|แย่|The weather is bad today.|วันนี้อากาศแย่
ok-hand|easy|ง่าย|This game is easy.|เกมนี้ง่าย
puzzle-piece|difficult|ยาก|Is English difficult for you?|ภาษาอังกฤษยากสำหรับคุณไหม
sparkles|clean|สะอาด|The kitchen is clean now.|ตอนนี้ห้องครัวสะอาดแล้ว
pig|dirty|สกปรก|My shoes are dirty.|รองเท้าฉันสกปรก
battery|full|เต็ม|Sorry, the bus is full.|ขอโทษครับ รถเต็มแล้ว
empty-nest|empty|ว่างเปล่า|The bottle is empty.|ขวดว่างเปล่า` },
    { th: 'รู้สึกอย่างไร', en: 'How do you feel?', tip: 'คำที่ลงท้าย -ed บอกความรู้สึกของคน เช่น I am bored แปลว่าฉันเบื่อ', words: `
grinning-face-with-smiling-eyes|happy|มีความสุข|I am happy to see you.|ดีใจที่ได้เจอคุณ
crying-face|sad|เศร้า|Why are you sad?|ทำไมคุณเศร้า
angry-face|angry|โกรธ|Please don't be angry.|อย่าโกรธเลยนะ
weary-face|tired|เหนื่อย|I am tired after work.|ฉันเหนื่อยหลังเลิกงาน
sleepy-face|sleepy|ง่วง|The movie made me sleepy.|หนังเรื่องนี้ทำให้ฉันง่วง
unamused-face|bored|เบื่อ|The kids are bored at home.|เด็ก ๆ เบื่อที่ต้องอยู่บ้าน
fearful-face|scared|กลัว|She is scared of snakes.|เธอกลัวงู
partying-face|excited|ตื่นเต้น|We are excited about the trip.|เราตื่นเต้นกับทริปนี้` },
    { th: 'อยู่ตรงไหน', en: 'Where is it?', tip: 'in คืออยู่ข้างใน on คือแตะอยู่บนผิว ส่วน above คืออยู่เหนือโดยไม่แตะกัน', words: `
pos-in|in|ใน|The milk is in the bag.|นมอยู่ในถุง
pos-on|on|บน|Your key is on the table.|กุญแจคุณอยู่บนโต๊ะ
pos-under|under|ใต้|The cat is under the bed.|แมวอยู่ใต้เตียง
pos-behind|behind|ข้างหลัง|There is a garden behind the house.|หลังบ้านมีสวน
pos-front|in front of|ข้างหน้า|The bus stops in front of my house.|รถเมล์จอดหน้าบ้านฉัน
pos-next|next to|ข้าง ๆ|The bank is next to the hotel.|ธนาคารอยู่ข้างโรงแรม
pos-between|between|ระหว่าง|Sit between Mum and Dad.|นั่งระหว่างแม่กับพ่อ
pos-above|above|เหนือ|The clock is above the door.|นาฬิกาอยู่เหนือประตู` },
    { th: 'ของในบ้าน', en: 'Around the house', tip: 'ในบ้านใช้ at home เช่น I am at home ส่วนเปิดปิดไฟใช้ turn on, turn off', words: `
couch-and-lamp|sofa|โซฟา|Dad is asleep on the sofa.|พ่อหลับอยู่บนโซฟา
toilet|toilet|ห้องน้ำ, โถส้วม|Can I use the toilet?|ขอเข้าห้องน้ำได้ไหม
mirror|mirror|กระจกเงา|Look in the mirror.|ลองส่องกระจกดู
mantelpiece-clock|clock|นาฬิกาตั้งโต๊ะหรือแขวน|The clock is five minutes slow.|นาฬิกาเดินช้าไปห้านาที
television|television|โทรทัศน์|We watch television after dinner.|เราดูทีวีหลังมื้อเย็น
light-bulb|light|ไฟ, แสงสว่าง|Turn off the light, please.|ช่วยปิดไฟหน่อย
framed-picture|picture|รูปภาพ|There is a picture on the wall.|มีรูปภาพอยู่บนผนัง
potted-plant|plant|ต้นไม้|This plant needs water.|ต้นไม้ต้นนี้ต้องรดน้ำ` },
    { th: 'ของบนโต๊ะอาหาร', en: 'On the table', tip: 'a glass of water คือน้ำหนึ่งแก้ว a cup of tea คือชาหนึ่งถ้วย', words: `
fork-and-knife-with-plate|plate|จาน|Can I have a clean plate?|ขอจานสะอาดใบหนึ่งได้ไหม
teacup-without-handle|cup|ถ้วย|I need a cup of coffee.|ฉันต้องการกาแฟสักถ้วย
glass-of-milk|glass|แก้ว|One glass of water, please.|ขอน้ำหนึ่งแก้ว
spoon|spoon|ช้อน|Eat it with a spoon.|กินด้วยช้อน
fork-and-knife|fork|ส้อม|I dropped my fork.|ฉันทำส้อมตก
kitchen-knife|knife|มีด|Be careful with that knife.|ระวังมีดเล่มนั้นนะ
bowl-with-spoon|bowl|ชาม|He ate a bowl of noodles.|เขากินก๋วยเตี๋ยวหนึ่งชาม
baby-bottle|bottle|ขวด|This bottle is for the baby.|ขวดนี้ของเด็กน้อย` },
    { th: 'ของติดตัว', en: 'Things you carry', tip: 'ก่อนออกจากบ้านถามตัวเองว่า Do I have my phone, wallet and keys?', words: `
mobile-phone|phone|โทรศัพท์|Where is my phone?|โทรศัพท์ฉันอยู่ไหน
laptop|computer|คอมพิวเตอร์|I use a computer at work.|ฉันใช้คอมพิวเตอร์ที่ทำงาน
dollar-banknote|money|เงิน|I don't have any money.|ฉันไม่มีเงินเลย
purse|wallet|กระเป๋าสตางค์|I lost my wallet.|ฉันทำกระเป๋าสตางค์หาย
pen|pen|ปากกา|Can I borrow your pen?|ขอยืมปากกาหน่อยได้ไหม
page-facing-up|paper|กระดาษ|Write it on this paper.|เขียนลงกระดาษแผ่นนี้
watch|watch|นาฬิกาข้อมือ|My watch is broken.|นาฬิกาข้อมือฉันเสีย
envelope|letter|จดหมาย|There is a letter for you.|มีจดหมายถึงคุณ` },
    { th: 'สถานที่ใกล้บ้าน', en: 'Places nearby', tip: 'ถามทางใช้ Is there a bank near here? แปลว่าแถวนี้มีธนาคารไหม', words: `
bank|bank|ธนาคาร|Is there a bank near here?|แถวนี้มีธนาคารไหม
shopping-bags|market|ตลาด|The night market is fun.|ตลาดนัดกลางคืนสนุกมาก
fork-and-knife|restaurant|ร้านอาหาร|This restaurant opens at ten.|ร้านอาหารนี้เปิดสิบโมง
post-office|post office|ไปรษณีย์|The post office is closed today.|วันนี้ไปรษณีย์ปิด
station|station|สถานี|Get off at the next station.|ลงสถานีหน้า
cinema|cinema|โรงหนัง|Let's meet at the cinema.|เจอกันที่โรงหนังนะ
convenience-store|supermarket|ซูเปอร์มาร์เก็ต|I am going to the supermarket.|ฉันกำลังจะไปซูเปอร์มาร์เก็ต
motorway|street|ถนน|My house is on this street.|บ้านฉันอยู่ถนนนี้` },
    { th: 'ประโยคติดปาก', en: 'Everyday phrases', tip: 'ก่อนถามคนแปลกหน้าหรือขอทางใช้ excuse me ส่วน sorry ใช้หลังทำผิด', words: `
sunrise|good morning|สวัสดีตอนเช้า|Good morning, did you sleep well?|อรุณสวัสดิ์ หลับสบายไหม
crescent-moon|good night|ราตรีสวัสดิ์|Good night, sleep well.|ราตรีสวัสดิ์ หลับฝันดี
waving-hand|goodbye|ลาก่อน|She said goodbye and left.|เธอบอกลาแล้วก็ไป
calendar|see you later|แล้วเจอกัน|I have to go, see you later.|ฉันต้องไปแล้ว แล้วเจอกัน
person-raising-hand|excuse me|ขอโทษนะ (เรียกหรือขอทาง)|Excuse me, is this seat free?|ขอโทษนะคะ ที่นั่งนี้ว่างไหม
smiling-face-with-smiling-eyes|you're welcome|ไม่เป็นไร, ยินดี (ตอบคำขอบคุณ)|Oh, you're welcome.|โอ้ ยินดีเลย
handshake|how are you|สบายดีไหม|Hi, how are you today?|สวัสดี วันนี้เป็นอย่างไรบ้าง
folded-hands|please|กรุณา, ได้โปรด|Can you help me, please?|ช่วยฉันหน่อยได้ไหม` },
    { th: 'พ่อแม่พี่น้อง', en: 'My relatives', tip: 'cousin ใช้ได้ทั้งลูกพี่ลูกน้องผู้หญิงและผู้ชาย ไม่ต้องแยก', words: `
woman|mum|แม่ (เรียกแบบสนิท)|My mum makes great curry.|แม่ฉันทำแกงอร่อยมาก
man|dad|พ่อ (เรียกแบบสนิท)|Your dad is so funny.|พ่อคุณตลกจัง
busts-in-silhouette|parents|พ่อแม่|I live with my parents.|ฉันอยู่กับพ่อแม่
boy|son|ลูกชาย|Their son is five.|ลูกชายพวกเขาห้าขวบ
girl|daughter|ลูกสาว|My daughter goes to this school.|ลูกสาวฉันเรียนโรงเรียนนี้
person-beard|uncle|ลุง, น้าชาย, อาชาย|My uncle has a shop.|ลุงฉันมีร้านค้า
person-curly-hair|aunt|ป้า, น้าสาว, อาสาว|My aunt lives in Japan.|ป้าฉันอยู่ญี่ปุ่น
people-hugging|cousin|ลูกพี่ลูกน้อง|This is my cousin, Ton.|นี่ต้น ลูกพี่ลูกน้องฉัน` },
    { th: 'คำเชื่อมง่าย ๆ', en: 'Little joining words', tip: 'because ตามด้วยประโยคบอกเหตุผล เช่น because I am tired', words: `
plus|and|และ|I like tea and coffee.|ฉันชอบชาและกาแฟ
balance-scale|or|หรือ|Do you want rice or noodles?|เอาข้าวหรือก๋วยเตี๋ยว
warning|but|แต่|It is small but nice.|มันเล็กแต่ดี
thinking-face|because|เพราะ|I am late because of the rain.|ฉันมาสายเพราะฝน
handshake|with|กับ|Come with me.|มากับฉันสิ
wrapped-gift|for|สำหรับ|This is for you.|อันนี้สำหรับคุณ
round-pushpin|from|จาก|I am from Thailand.|ฉันมาจากประเทศไทย
speech-balloon|about|เกี่ยวกับ|Tell me about your family.|เล่าเรื่องครอบครัวคุณให้ฟังหน่อย` },
    { th: 'มากน้อยแค่ไหน', en: 'How many, how much', tip: 'many ใช้กับของนับได้ เช่น many people ส่วน much ใช้กับของนับไม่ได้ เช่น much time', words: `
books|many|มาก (นับได้)|I don't have many friends here.|ที่นี่ฉันมีเพื่อนไม่มาก
hourglass-not-done|much|มาก (นับไม่ได้)|We don't have much time.|เรามีเวลาไม่มาก
pinching-hand|a little|นิดหน่อย|I speak a little English.|ฉันพูดอังกฤษได้นิดหน่อย
plus|more|เพิ่มอีก, มากกว่า|Can I have some more rice?|ขอข้าวเพิ่มได้ไหม
pizza|all|ทั้งหมด|He ate all the pizza.|เขากินพิซซ่าหมดเลย
repeat-button|every|ทุก|I see her every week.|ฉันเจอเธอทุกสัปดาห์
candy|some|บ้าง, จำนวนหนึ่ง|I bought some sweets.|ฉันซื้อขนมมานิดหน่อย
index-pointing-up|only|เพียงแค่|I only have ten baht.|ฉันมีแค่สิบบาท` },
    { th: 'ที่นี่ ที่นั่น', en: 'Here and there', tip: 'กลับบ้านพูดว่า go home ไม่ต้องมี to', words: `
round-pushpin|here|ที่นี่|I live here.|ฉันอยู่ที่นี่
backhand-index-pointing-up|there|ที่นั่น|Put your bag over there.|วางกระเป๋าไว้ตรงโน้น
up-arrow|up|ขึ้น|Hands up, please.|กรุณายกมือขึ้น
down-arrow|down|ลง|Please sit down.|เชิญนั่งลง
house|inside|ข้างใน|It is cool inside.|ข้างในเย็นดี
deciduous-tree|outside|ข้างนอก|The children play outside.|เด็ก ๆ เล่นอยู่ข้างนอก
house-with-garden|home|บ้าน|I want to go home.|ฉันอยากกลับบ้าน
globe-showing-asia-australia|away|ออกไป, ไม่อยู่|My boss is away today.|วันนี้หัวหน้าฉันไม่อยู่` },
    { th: 'ทำงาน เล่น นอน', en: 'What we do', tip: 'ถามว่าทำงานอะไรใช้ What do you do? ไม่ต้องมีคำว่า work', words: `
hammer|make|ทำ, สร้าง|I make breakfast for my kids.|ฉันทำอาหารเช้าให้ลูก ๆ
briefcase|work|ทำงาน|Where do you work?|คุณทำงานที่ไหน
soccer-ball|play|เล่น|The boys play every evening.|เด็กผู้ชายเล่นกันทุกเย็น
sleeping-face|sleep|นอนหลับ|I sleep eight hours a night.|ฉันนอนคืนละแปดชั่วโมง
play-button|start|เริ่ม|What time does it start?|มันเริ่มกี่โมง
chequered-flag|finish|จบ, เสร็จ|I finish work at five.|ฉันเลิกงานห้าโมง
house|live|อาศัยอยู่|Where do you live?|คุณอยู่ที่ไหน
light-bulb|know|รู้, รู้จัก|I don't know the answer.|ฉันไม่รู้คำตอบ` },
    { th: 'พูด บอก ถาม', en: 'Say, tell, ask', tip: 'say ตามด้วยคำพูด ส่วน tell ต้องบอกว่าบอกใคร เช่น tell me', words: `
speech-balloon|say|พูดว่า|How do you say this in English?|อันนี้ภาษาอังกฤษพูดว่าอะไร
loudspeaker|tell|บอก|Please tell me your name.|บอกชื่อคุณหน่อย
red-question-mark|ask|ถาม|Can I ask you something?|ขอถามอะไรหน่อยได้ไหม
speaking-head|talk|คุย|We talk on the phone every night.|เราคุยโทรศัพท์กันทุกคืน
eyes|look|ดู, มอง|Look at this photo!|ดูรูปนี้สิ
backhand-index-pointing-up|show|ให้ดู, แสดง|Can you show me the menu?|ขอดูเมนูหน่อย
graduation-cap|learn|เรียนรู้|I want to learn English.|ฉันอยากเรียนภาษาอังกฤษ
brain|think|คิด|I think it is a good film.|ฉันคิดว่าเป็นหนังที่ดี` },
    { th: 'รูปร่างหน้าตา', en: 'How things look', tip: 'ถามว่าหน้าตาเป็นอย่างไร ใช้ What does he look like?', words: `
baby|young|อายุน้อย|She looks very young.|เธอดูเด็กมาก
giraffe|tall|สูง|My brother is tall.|น้องชายฉันตัวสูง
cherry-blossom|beautiful|สวยงาม|What a beautiful day!|วันนี้อากาศดีจริง ๆ
person-in-tuxedo|handsome|หล่อ|Your son is very handsome.|ลูกชายคุณหล่อมาก
elephant|heavy|หนัก|This bag is too heavy.|กระเป๋าใบนี้หนักเกินไป
smiling-face|nice|ดี, น่ารัก|Your friends are nice.|เพื่อนคุณน่ารักดี
puzzle-piece|different|แตกต่าง|These two are different.|สองอันนี้ไม่เหมือนกัน
glowing-star|favourite|ที่ชอบที่สุด|Blue is my favourite colour.|สีฟ้าคือสีโปรดของฉัน` },
    { th: 'ในสมุดและหนังสือ', en: 'Words on a page', tip: 'ไม่รู้ความหมายให้ถามว่า What does this word mean?', words: `
input-latin-letters|word|คำ|What does this word mean?|คำนี้แปลว่าอะไร
page-with-curl|page|หน้า (หนังสือ)|Open your book to page ten.|เปิดหนังสือหน้าสิบ
open-book|story|เรื่องราว, นิทาน|Tell me a story.|เล่านิทานให้ฟังหน่อย
memo|test|แบบทดสอบ|The test was easy.|ข้อสอบง่าย
input-numbers|number|ตัวเลข, หมายเลข|What is your room number?|ห้องคุณหมายเลขอะไร
red-question-mark|question|คำถาม|That is a good question.|เป็นคำถามที่ดี
straight-ruler|ruler|ไม้บรรทัด|Can I use your ruler?|ขอใช้ไม้บรรทัดหน่อย
school|class|ชั้นเรียน, คาบเรียน|My English class is at ten.|ฉันเรียนอังกฤษตอนสิบโมง` },
    { th: 'ของกินเล่น', en: 'Snacks and quick meals', tip: 'a piece of ใช้นับขนมเป็นชิ้น เช่น a piece of cake', words: `
steaming-bowl|noodles|ก๋วยเตี๋ยว, เส้น|I would like chicken noodles.|ขอก๋วยเตี๋ยวไก่
pot-of-food|soup|ซุป|This soup is too hot.|ซุปนี้ร้อนเกินไป
sandwich|sandwich|แซนด์วิช|I had a sandwich for lunch.|กลางวันฉันกินแซนด์วิช
shortcake|cake|เค้ก|One piece of cake, please.|ขอเค้กหนึ่งชิ้น
pizza|pizza|พิซซ่า|Let's order a pizza.|สั่งพิซซ่ากันเถอะ
cheese-wedge|cheese|ชีส|I don't like cheese.|ฉันไม่ชอบชีส
chocolate-bar|chocolate|ช็อกโกแลต|She gave me some chocolate.|เธอให้ช็อกโกแลตฉัน
hamburger|burger|เบอร์เกอร์|A burger and chips, please.|ขอเบอร์เกอร์กับมันฝรั่งทอด` },
    { th: 'ท้องฟ้าและธรรมชาติ', en: 'Sky and nature', tip: 'the sun, the sky, the sea มีสิ่งเดียวที่รู้กัน จึงใช้ the', words: `
sun|sun|ดวงอาทิตย์|The sun is very strong today.|วันนี้แดดแรงมาก
sun-behind-cloud|sky|ท้องฟ้า|The sky is so blue.|ท้องฟ้าสีฟ้าสดมาก
star|star|ดาว|I can see one star.|ฉันเห็นดาวหนึ่งดวง
water-wave|sea|ทะเล|Let's swim in the sea.|ไปว่ายน้ำทะเลกัน
deciduous-tree|tree|ต้นไม้ใหญ่|There is a big tree near my house.|ใกล้บ้านฉันมีต้นไม้ใหญ่
sunflower|flower|ดอกไม้|This flower smells nice.|ดอกไม้นี้หอมดี
national-park|river|แม่น้ำ|The river is very long.|แม่น้ำสายนี้ยาวมาก
fire|fire|ไฟ (ที่ลุกไหม้)|Don't go near the fire.|อย่าเข้าใกล้กองไฟ` },
    { th: 'สัตว์ในฟาร์มและป่า', en: 'Farm and wild animals', tip: 'แกะตัวเดียวหรือหลายตัวก็คือ sheep เหมือนกัน', words: `
cow|cow|วัว|The cow is eating grass.|วัวกำลังกินหญ้า
pig|pig|หมู|My uncle has a fat pig.|ลุงฉันมีหมูอ้วนหนึ่งตัว
duck|duck|เป็ด|Look at that little duck!|ดูเป็ดน้อยตัวนั้นสิ
ewe|sheep|แกะ|There are ten sheep on the farm.|ในฟาร์มมีแกะสิบตัว
tiger|tiger|เสือ|We saw a tiger at the zoo.|เราเห็นเสือที่สวนสัตว์
lion|lion|สิงโต|The lion is sleeping.|สิงโตกำลังนอน
snake|snake|งู|There is a snake in the garden!|มีงูอยู่ในสวน
bear|bear|หมี|The bear likes honey.|หมีชอบน้ำผึ้ง` },
    { th: 'เลข 0 และ 13 ถึง 19', en: 'Zero and the teens', tip: 'คำที่ลงท้าย -teen ให้ลงเสียงหนักที่ teen', words: `
num-0|zero|ศูนย์|It is zero degrees outside.|ข้างนอกศูนย์องศา
num-13|thirteen|สิบสาม|My son is thirteen.|ลูกชายฉันอายุสิบสาม
num-14|fourteen|สิบสี่|I have fourteen days off.|ฉันมีวันหยุดสิบสี่วัน
num-15|fifteen|สิบห้า|Wait fifteen minutes.|รอสิบห้านาที
num-16|sixteen|สิบหก|She is sixteen today.|วันนี้เธออายุครบสิบหก
num-17|seventeen|สิบเจ็ด|The answer is seventeen.|คำตอบคือสิบเจ็ด
num-18|eighteen|สิบแปด|You must be eighteen to vote.|ต้องอายุสิบแปดถึงเลือกตั้งได้
num-19|nineteen|สิบเก้า|We have nineteen students.|เรามีนักเรียนสิบเก้าคน` },
    { th: 'เลขหลักสิบและหลักล้าน', en: 'Tens and a million', tip: 'forty ไม่มีตัว u ทั้งที่ four มี', words: `
num-30|thirty|สามสิบ|It takes thirty minutes.|ใช้เวลาสามสิบนาที
num-40|forty|สี่สิบ|My dad is forty.|พ่อฉันอายุสี่สิบ
num-60|sixty|หกสิบ|An hour has sixty minutes.|หนึ่งชั่วโมงมีหกสิบนาที
num-70|seventy|เจ็ดสิบ|My grandma is seventy.|ยายฉันอายุเจ็ดสิบ
num-80|eighty|แปดสิบ|This costs eighty baht.|อันนี้ราคาแปดสิบบาท
num-90|ninety|เก้าสิบ|He can count to ninety.|เขานับได้ถึงเก้าสิบ
num-1m|million|หนึ่งล้าน|A million people live here.|มีคนอยู่ที่นี่หนึ่งล้านคน
num-12|dozen|หนึ่งโหล|I need a dozen eggs.|ฉันอยากได้ไข่หนึ่งโหล` },
    { th: 'ที่หนึ่ง ที่สอง', en: 'Second, third, last', tip: 'บอกวันที่ใช้คำกลุ่มนี้ เช่น the third of May', words: `
num-2|second|ที่สอง|Take the second street on the left.|เลี้ยวซ้ายถนนที่สอง
num-3|third|ที่สาม|My room is on the third floor.|ห้องฉันอยู่ชั้นสาม
num-4|fourth|ที่สี่|This is my fourth cup of tea.|นี่ชาแก้วที่สี่ของฉัน
num-5|fifth|ที่ห้า|Today is his fifth birthday.|วันนี้วันเกิดครบห้าขวบของเขา
num-6|sixth|ที่หก|She finished in sixth place.|เธอเข้าเส้นชัยที่หก
num-7|seventh|ที่เจ็ด|Sunday is the seventh day.|วันอาทิตย์คือวันที่เจ็ด
num-10|tenth|ที่สิบ|We live on the tenth floor.|เราอยู่ชั้นสิบ
chequered-flag|last|สุดท้าย|This is the last bus.|นี่คือรถเมล์เที่ยวสุดท้าย` },
    { th: 'ฉัน เธอ เขา เรา', en: 'I, you, he, she', tip: 'he คือผู้ชาย she คือผู้หญิง it คือสิ่งของหรือสัตว์', words: `
raising-hands|I|ฉัน, ผม|I am from Chiang Mai.|ฉันมาจากเชียงใหม่
index-pointing-at-the-viewer|you|คุณ, เธอ|You are very kind.|คุณใจดีมาก
man|he|เขา (ผู้ชาย)|He is my brother.|เขาเป็นพี่ชายฉัน
woman|she|เธอ (ผู้หญิง)|She is a good cook.|เธอทำอาหารเก่ง
dog|it|มัน (สัตว์ สิ่งของ)|It is a very big dog.|มันเป็นหมาตัวใหญ่มาก
handshake|we|พวกเรา|We are good friends.|เราเป็นเพื่อนกัน
busts-in-silhouette|they|พวกเขา|They are at school.|พวกเขาอยู่ที่โรงเรียน
globe-showing-asia-australia|everybody|ทุกคน|Hello, everybody!|สวัสดีทุกคน` },
    { th: 'ของฉัน ของเธอ', en: 'My, your, our', tip: 'my ต้องมีคำนามตามหลัง ส่วน mine ใช้ลอย ๆ ได้', words: `
backpack|my|ของฉัน|This is my bag.|นี่กระเป๋าฉัน
coat|your|ของคุณ|Is that your coat?|นั่นเสื้อโค้ตคุณเหรอ
automobile|his|ของเขา|His car is red.|รถเขาสีแดง
cat|her|ของเธอ|Her cat is so cute.|แมวเธอน่ารักมาก
house|our|ของพวกเรา|Our house is small.|บ้านเราหลังเล็ก
baby|their|ของพวกเขา|Their baby is asleep.|ลูกพวกเขาหลับอยู่
hot-beverage|mine|ของฉัน (ใช้ลอย ๆ)|That coffee is mine.|กาแฟแก้วนั้นของฉัน
key|yours|ของคุณ (ใช้ลอย ๆ)|Are these keys yours?|กุญแจพวกนี้ของคุณไหม` },
    { th: 'ผู้ถูกกระทำ', en: 'Me, him, us, them', tip: 'หลังคำกริยาใช้ me, him, us, them ไม่ใช่ I, he, we, they', words: `
raising-hands|me|ฉัน (เป็นผู้ถูกกระทำ)|Can you help me?|ช่วยฉันหน่อยได้ไหม
man|him|เขา (เป็นผู้ถูกกระทำ)|I like him a lot.|ฉันชอบเขามาก
handshake|us|พวกเรา (เป็นผู้ถูกกระทำ)|Come with us!|มากับเราสิ
busts-in-silhouette|them|พวกเขา (เป็นผู้ถูกกระทำ)|I can see them.|ฉันมองเห็นพวกเขา
selfie|myself|ตัวฉันเอง|I made it myself.|ฉันทำเองเลย
mirror|yourself|ตัวคุณเอง|Tell us about yourself.|เล่าเรื่องตัวคุณให้ฟังหน่อย
two-hearts|each other|กันและกัน|They love each other.|พวกเขารักกัน
red-question-mark|someone|ใครบางคน|There is someone at the door.|มีใครอยู่ที่ประตู` },
    { th: 'ได้ จะ ต้อง ควร', en: 'Can, will, must', tip: 'หลังคำพวกนี้ใช้กริยารูปเดิมเสมอ ไม่เติม s หรือ to', words: `
flexed-biceps|can|สามารถ|I can swim.|ฉันว่ายน้ำเป็น
crystal-ball|will|จะ|I will call you later.|เดี๋ยวฉันโทรหา
red-exclamation-mark|must|ต้อง|You must be home by ten.|คุณต้องกลับบ้านก่อนสี่ทุ่ม
light-bulb|should|ควร|You should see a doctor.|คุณควรไปหาหมอ
hourglass-done|could|สามารถ (อดีต), อาจจะ|She could read at four.|เธออ่านหนังสือได้ตอนสี่ขวบ
game-die|might|อาจจะ|It might rain today.|วันนี้ฝนอาจจะตก
thought-balloon|would|คงจะ, อยากจะ|I would love a coffee.|ฉันอยากได้กาแฟสักแก้ว
raised-hand|shall|ไหม (ใช้ชวนหรือเสนอ)|Shall we go?|ไปกันไหม` },
    { th: 'มาก เกินไป เหมือนกัน', en: 'Very, too, so', tip: 'too แปลว่า มากเกินไป เมื่ออยู่หน้าคำบอกลักษณะ เช่น too hot', words: `
hot-face|very|มาก|It is very hot today.|วันนี้ร้อนมาก
hot-pepper|too|เกินไป, ด้วย|This is too spicy for me.|อันนี้เผ็ดเกินไปสำหรับฉัน
star-struck|so|มาก, ดังนั้น|You are so funny!|คุณตลกจัง
hundred-points|really|จริง ๆ|I really like this song.|ฉันชอบเพลงนี้จริง ๆ
ok-hand|quite|ค่อนข้าง|The room is quite big.|ห้องค่อนข้างใหญ่
plus|also|อีกด้วย|He also speaks Chinese.|เขาพูดจีนได้ด้วย
pinching-hand|just|แค่, เพิ่งจะ|I just want some water.|ฉันแค่อยากได้น้ำ
exploding-head|even|แม้แต่|Even my dad laughed.|แม้แต่พ่อฉันยังหัวเราะ` },
    { th: 'อันนี้ อันนั้น', en: 'This, that, these', tip: 'ชิ้นเดียวใช้ this, that หลายชิ้นใช้ these, those', words: `
backhand-index-pointing-down|this|อันนี้|Is this seat free?|ที่นี่ว่างไหม
index-pointing-up|that|อันนั้น|What is that?|นั่นอะไร
shopping-bags|these|พวกนี้|How much are these?|พวกนี้ราคาเท่าไร
star|those|พวกนั้น|Look at those stars!|ดูดาวพวกนั้นสิ
puzzle-piece|other|อื่น|Where is the other shoe?|รองเท้าอีกข้างอยู่ไหน
yin-yang|same|เหมือนกัน|We have the same bag.|เรามีกระเป๋าเหมือนกัน
red-question-mark|any|บ้าง (คำถาม ปฏิเสธ)|Do you have any milk?|มีนมบ้างไหม
check-mark-button|such|เช่นนั้น, ช่าง ... เหลือเกิน|It is such a nice day.|วันนี้อากาศดีเหลือเกิน` },
    { th: 'บางสิ่ง ทุกสิ่ง', en: 'Something, anything', tip: 'ประโยคคำถามและปฏิเสธมักใช้ any- เช่น anything, anyone', words: `
wrapped-gift|something|บางอย่าง|I have something for you.|ฉันมีของมาให้คุณ
empty-nest|anything|อะไรก็ตาม|I can't see anything.|ฉันมองไม่เห็นอะไรเลย
package|everything|ทุกอย่าง|Everything is ready.|ทุกอย่างพร้อมแล้ว
bust-in-silhouette|anyone|ใครก็ตาม|Is anyone home?|มีใครอยู่บ้านไหม
prohibited|nobody|ไม่มีใคร|Nobody knows the answer.|ไม่มีใครรู้คำตอบ
round-pushpin|somewhere|ที่ไหนสักแห่ง|My keys are somewhere here.|กุญแจฉันอยู่แถวนี้แหละ
world-map|everywhere|ทุกที่|I looked everywhere.|ฉันหาทุกที่แล้ว
desert|nowhere|ไม่มีที่ไหน|There is nowhere to sit.|ไม่มีที่ให้นั่งเลย` },
    { th: 'ร่างกายของเรา', en: 'More body parts', tip: 'เจ็บตรงไหนพูดว่า My ... hurts เช่น My knee hurts.', words: `
person-standing|body|ร่างกาย|My whole body hurts.|ฉันปวดไปทั้งตัว
person-lifting-weights|shoulder|ไหล่|Put it on your shoulder.|พาดไว้บนไหล่
leg|knee|หัวเข่า|I hurt my knee.|ฉันเจ็บหัวเข่า
mens-room|beard|หนวดเครา|My dad has a beard.|พ่อฉันมีเครา
footprints|toe|นิ้วเท้า|You stepped on my toe!|คุณเหยียบนิ้วเท้าฉัน
lotion-bottle|skin|ผิวหนัง|The sun is bad for your skin.|แดดไม่ดีต่อผิว
nail-polish|nail|เล็บ, ตะปู|I broke a nail.|เล็บฉันหัก
kissing-face|lip|ริมฝีปาก|He cut his lip.|เขาปากแตก` },
    { th: 'เสื้อผ้าที่ใส่ทุกวัน', en: 'Clothes for every day', tip: 'a pair of ใช้กับของเป็นคู่ เช่น a pair of trousers', words: `
coat|coat|เสื้อโค้ต|Take a coat, it is cold.|เอาเสื้อโค้ตไปด้วย อากาศหนาว
jeans|trousers|กางเกงขายาว|These trousers are too long.|กางเกงตัวนี้ยาวเกินไป
dress|skirt|กระโปรง|I like your new skirt.|ฉันชอบกระโปรงใหม่เธอ
t-shirt|t-shirt|เสื้อยืด|He wears a T-shirt every day.|เขาใส่เสื้อยืดทุกวัน
briefs|underwear|ชุดชั้นใน|I need clean underwear.|ฉันต้องใช้ชุดชั้นในสะอาด
billed-cap|cap|หมวกแก๊ป|Whose cap is this?|หมวกแก๊ปนี้ของใคร
watch|wear|สวมใส่|What will you wear tonight?|คืนนี้คุณจะใส่อะไร
yarn|sweater|เสื้อกันหนาว|This sweater is so warm.|เสื้อกันหนาวตัวนี้อุ่นมาก` },
    { th: 'เล่นสนุก', en: 'Toys and games', tip: 'play ตามด้วยชื่อเกมได้เลย ไม่ต้องมี the', words: `
video-game|game|เกม|This game is fun.|เกมนี้สนุก
soccer-ball|ball|ลูกบอล|Throw me the ball.|โยนบอลมาให้ฉัน
teddy-bear|toy|ของเล่น|The toy is under the bed.|ของเล่นอยู่ใต้เตียง
nesting-dolls|doll|ตุ๊กตา|She sleeps with her doll.|เธอนอนกอดตุ๊กตา
kite|kite|ว่าว|Let's fly a kite.|ไปเล่นว่าวกัน
party-popper|fun|ความสนุก|We had so much fun.|เราสนุกกันมาก
joker|card|การ์ด, ไพ่|Pick a card.|หยิบไพ่หนึ่งใบ
trophy|winner|ผู้ชนะ|You are the winner!|คุณคือผู้ชนะ` },
    { th: 'วิชาในโรงเรียน', en: 'School subjects', tip: 'ชื่อวิชาไม่ต้องมี the เช่น I like math.', words: `
divide|math|คณิตศาสตร์|I am good at math.|ฉันเก่งเลข
test-tube|science|วิทยาศาสตร์|Science is my best subject.|วิทยาศาสตร์คือวิชาที่ฉันถนัด
artist-palette|art|ศิลปะ|We have art on Friday.|เรามีเรียนศิลปะวันศุกร์
musical-notes|music|ดนตรี|I love music.|ฉันรักเสียงดนตรี
classical-building|history|ประวัติศาสตร์|History is full of stories.|ประวัติศาสตร์เต็มไปด้วยเรื่องเล่า
student|student|นักเรียน, นักศึกษา|I am a student.|ฉันเป็นนักเรียน
books|study|เรียน, อ่านหนังสือ|I study every evening.|ฉันอ่านหนังสือทุกเย็น
graduation-cap|college|วิทยาลัย|She goes to college.|เธอเรียนวิทยาลัย` },
    { th: 'ของบนโต๊ะเรียน', en: 'On my desk', tip: 'ขอยืมของพูดว่า Can I borrow your ...?', words: `
chair|desk|โต๊ะทำงาน, โต๊ะเรียน|My desk is a mess.|โต๊ะฉันรกมาก
crayon|colour|สี|What colour do you want?|เอาสีอะไร
page-facing-up|sentence|ประโยค|Write a sentence.|เขียนหนึ่งประโยค
memo|note|โน้ต, ข้อความสั้น|I left you a note.|ฉันเขียนโน้ตทิ้งไว้ให้
framed-picture|board|กระดาน|Look at the board.|มองที่กระดาน
name-badge|title|ชื่อเรื่อง, ตำแหน่ง|What is the title of the book?|หนังสือชื่อเรื่องอะไร
scroll|list|รายการ|Make a list.|จดรายการไว้
file-folder|homework book|สมุดการบ้าน|Where is your homework book?|สมุดการบ้านเธออยู่ไหน` },
    { th: 'สัตว์ตัวเล็ก', en: 'Small animals', tip: 'หนูหนึ่งตัวคือ mouse หลายตัวคือ mice', words: `
mouse|mouse|หนู|There is a mouse in the kitchen!|มีหนูอยู่ในครัว
chicken|hen|แม่ไก่|The hen has five eggs.|แม่ไก่มีไข่ห้าฟอง
goat|goat|แพะ|The goat ate my hat.|แพะกินหมวกฉัน
dog-face|pet|สัตว์เลี้ยง|Do you have a pet?|คุณมีสัตว์เลี้ยงไหม
paw-prints|animal|สัตว์|What is your favourite animal?|คุณชอบสัตว์อะไร
hamster|hamster|หนูแฮมสเตอร์|My hamster sleeps all day.|หนูแฮมสเตอร์ฉันนอนทั้งวัน
bat|bat|ค้างคาว|A bat sleeps in the day.|ค้างคาวนอนกลางวัน
parrot|parrot|นกแก้ว|The parrot can talk.|นกแก้วตัวนี้พูดได้` },
    { th: 'ฤดูกาลและอากาศ', en: 'Seasons', tip: 'ใช้ in กับฤดู เช่น in summer', words: `
sun-with-face|summer|ฤดูร้อน|Summer is hot here.|ที่นี่หน้าร้อนร้อนมาก
snowman|winter|ฤดูหนาว|It snows in winter.|หน้าหนาวหิมะตก
cherry-blossom|spring|ฤดูใบไม้ผลิ|Flowers open in spring.|ดอกไม้บานในฤดูใบไม้ผลิ
maple-leaf|autumn|ฤดูใบไม้ร่วง|The leaves fall in autumn.|ใบไม้ร่วงในฤดูใบไม้ร่วง
sun-behind-rain-cloud|weather|อากาศ|The weather is nice.|อากาศดี
cloud|cloud|เมฆ|Look at that big cloud.|ดูเมฆก้อนใหญ่นั่นสิ
sunflower|grass|หญ้า|Don't walk on the grass.|อย่าเดินบนหญ้า
cloud-with-rain|rainy|ฝนตกบ่อย|It is a rainy day.|วันนี้ฝนตก` },
    { th: 'ที่ใกล้บ้าน', en: 'Places near home', tip: 'go to the shops คือไปซื้อของ', words: `
cityscape|city|เมืองใหญ่|Bangkok is a big city.|กรุงเทพเป็นเมืองใหญ่
hut|village|หมู่บ้าน|My village is very quiet.|หมู่บ้านฉันเงียบมาก
globe-showing-europe-africa|country|ประเทศ|Which country are you from?|คุณมาจากประเทศไหน
motorway|road|ถนน|This road is very long.|ถนนเส้นนี้ยาวมาก
church|church|โบสถ์|They got married in a church.|เขาแต่งงานกันในโบสถ์
tractor|farm|ฟาร์ม, ไร่|My uncle has a farm.|ลุงฉันมีฟาร์ม
building-construction|building|อาคาร|That building is new.|ตึกนั้นใหม่
round-pushpin|place|สถานที่|This is a nice place.|ที่นี่ดีจัง` },
    { th: 'เพื่อนและคนรู้จัก', en: 'People we know', tip: 'kid ใช้พูดแบบกันเอง ส่วน child ใช้ได้ทุกที่', words: `
child|kid|เด็ก|The kid is five.|เด็กคนนี้ห้าขวบ
beer-mug|guy|ผู้ชาย, หนุ่ม|He is a nice guy.|เขาเป็นผู้ชายนิสัยดี
crown|lady|สุภาพสตรี|Who is that lady?|ผู้หญิงคนนั้นใคร
heart-with-ribbon|boyfriend|แฟนหนุ่ม|My boyfriend can cook.|แฟนฉันทำอาหารเป็น
bouquet|girlfriend|แฟนสาว|His girlfriend is a nurse.|แฟนเขาเป็นพยาบาล
bellhop-bell|guest|แขก|We have a guest tonight.|คืนนี้เรามีแขก
man-raising-hand|sir|คุณผู้ชาย (สุภาพ)|Can I help you, sir?|มีอะไรให้ช่วยไหมครับ
busts-in-silhouette|group|กลุ่ม|Our group has six people.|กลุ่มเรามีหกคน` },
    { th: 'ขยับและใช้มือ', en: 'Simple actions', tip: 'kick, blow, wash เป็นกริยาปกติ เติม -ed เมื่อเป็นอดีต ยกเว้น blow-blew', words: `
rugby-football|kick|เตะ|Kick the ball to me.|เตะบอลมาให้ฉัน
soap|wash|ล้าง, ซัก|Wash your hands first.|ล้างมือก่อน
inbox-tray|put|วาง, ใส่|Put it on the table.|วางไว้บนโต๊ะ
backhand-index-pointing-up|point|ชี้|Don't point at people.|อย่าชี้คนอื่น
crossed-fingers|pick|เลือก, เด็ด|Pick a number.|เลือกมาหนึ่งเลข
umbrella|keep|เก็บไว้, ทำต่อไป|You can keep it.|คุณเก็บไว้ได้เลย
wind-face|blow|เป่า|Blow out the candles!|เป่าเทียนเลย
clapping-hands|clap|ปรบมือ|Clap your hands.|ปรบมือ` },
    { th: 'ทำด้วยกัน', en: 'Things we do together', tip: 'laugh at someone แปลว่าหัวเราะเยาะ ต่างจาก laugh with', words: `
face-with-tears-of-joy|laugh|หัวเราะ|You make me laugh.|คุณทำให้ฉันหัวเราะ
crying-face|cry|ร้องไห้|Please don't cry.|อย่าร้องไห้เลยนะ
grinning-face|smile|ยิ้ม|She has a lovely smile.|เธอยิ้มสวย
kissing-face-with-closed-eyes|kiss|จูบ, หอม|Give Mum a kiss.|หอมแม่หน่อย
people-hugging|hug|กอด|I need a hug.|ฉันอยากได้กอด
microphone|song|เพลง|Do you know this song?|รู้จักเพลงนี้ไหม
performing-arts|act|แสดง, ทำตัว|Don't act like a baby.|อย่าทำตัวเป็นเด็ก
party-popper|cheer|ส่งเสียงเชียร์|We cheer for our team.|เราเชียร์ทีมของเรา` },
    { th: 'เครื่องดื่มและของหวาน', en: 'Drinks and sweets', tip: 'a cup of ใช้กับเครื่องดื่มร้อน a glass of ใช้กับเครื่องดื่มเย็น', words: `
beer-mug|beer|เบียร์|A cold beer, please.|ขอเบียร์เย็น ๆ
wine-glass|wine|ไวน์|She drinks red wine.|เธอดื่มไวน์แดง
bubble-tea|bubble tea|ชานมไข่มุก|Let's get bubble tea.|ไปซื้อชานมไข่มุกกัน
candy|candy|ลูกอม|Too much candy is bad.|กินลูกอมเยอะไม่ดี
cookie|cookie|คุกกี้|Can I have a cookie?|ขอคุกกี้ได้ไหม
pie|pie|พาย|Mum made an apple pie.|แม่ทำพายแอปเปิล
butter|butter|เนย|Bread and butter, please.|ขอขนมปังกับเนย
fork-and-knife-with-plate|meal|มื้ออาหาร|Thank you for the meal.|ขอบคุณสำหรับอาหารมื้อนี้` },
    { th: 'ผักผลไม้เพิ่มเติม', en: 'More fruit and vegetables', tip: 'ผลไม้นับชิ้นได้ เติม -s เช่น two lemons', words: `
lemon|lemon|เลมอน|Tea with lemon, please.|ขอชาใส่เลมอน
grapes|grape|องุ่น|This grape is sour.|องุ่นลูกนี้เปรี้ยว
strawberry|strawberry|สตรอว์เบอร์รี|I love strawberry cake.|ฉันชอบเค้กสตรอว์เบอร์รี
ear-of-corn|corn|ข้าวโพด|The corn is sweet.|ข้าวโพดหวาน
beans|bean|ถั่ว|I had bean soup.|ฉันกินซุปถั่ว
onion|onion|หัวหอม|No onion, please.|ไม่ใส่หัวหอมนะ
green-salad|salad|สลัด|I will have a salad.|ฉันขอสลัด
cucumber|cucumber|แตงกวา|Cut the cucumber thin.|หั่นแตงกวาบาง ๆ` },
    { th: 'รถและการไป', en: 'Getting there', tip: 'เดินไปใช้ on foot ส่วนนั่งรถไปใช้ by car, by bus', words: `
kick-scooter|ride|ขี่|Can you ride a bike?|ขี่จักรยานเป็นไหม
oncoming-automobile|drive|ขับรถ|I drive to work.|ฉันขับรถไปทำงาน
sailboat|boat|เรือ|We took a boat to the island.|เรานั่งเรือไปเกาะ
airplane|plane|เครื่องบิน|The plane is late.|เครื่องบินมาช้า
articulated-lorry|truck|รถบรรทุก|A big truck stopped here.|รถบรรทุกคันใหญ่จอดตรงนี้
bird|fly|บิน|Birds fly south in winter.|หน้าหนาวนกบินลงใต้
world-map|trip|การเดินทาง, ทริป|Have a good trip!|เที่ยวให้สนุกนะ
bridge-at-night|bridge|สะพาน|Walk over the bridge.|เดินข้ามสะพานไป` },
    { th: 'ดี ดีกว่า ดีที่สุด', en: 'Good, better, best', tip: 'ของสองอย่างใช้ better ส่วนดีที่สุดในกลุ่มใช้ the best', words: `
thumbs-up|well|ดี (บอกว่าทำได้ดี)|You speak English well.|คุณพูดอังกฤษดี
chart-increasing|better|ดีกว่า|I feel better now.|ตอนนี้ฉันรู้สึกดีขึ้น
1st-place-medal|best|ดีที่สุด|You are the best!|คุณเยี่ยมที่สุด
sparkles|great|ยอดเยี่ยม|That is a great idea.|เป็นความคิดที่เยี่ยมมาก
check-mark-button|true|จริง|Is that true?|จริงเหรอ
cross-mark|wrong|ผิด|You have the wrong number.|คุณโทรผิดเบอร์
teddy-bear|cute|น่ารัก|What a cute puppy!|ลูกหมาน่ารักจัง
snowflake|perfect|สมบูรณ์แบบ|The day was perfect.|วันนั้นสมบูรณ์แบบมาก` },
    { th: 'ลักษณะที่ต้องบอกบ่อย', en: 'Everyday adjectives', tip: 'ของเก่าที่ตรงข้ามกับ new คือ old ส่วน thick ตรงข้ามกับ thin', words: `
feather|thin|บาง, ผอม|This paper is very thin.|กระดาษนี้บางมาก
books|thick|หนา|It is a thick book.|หนังสือเล่มหนา
pig-face|fat|อ้วน|Our cat is fat.|แมวเราอ้วน
sun|bright|สว่าง, สดใส|The light is too bright.|ไฟสว่างเกินไป
gem-stone|rich|รวย|He is rich and famous.|เขารวยและมีชื่อเสียง
coin|poor|จน, น่าสงสาร|They were very poor.|พวกเขาเคยจนมาก
hatching-chick|ugly|น่าเกลียด|The ugly duck became a swan.|เป็ดขี้เหร่กลายเป็นหงส์
smiling-face-with-sunglasses|okay|โอเค, ใช้ได้|Are you okay?|คุณโอเคไหม` },
    { th: 'ชีวิตและโลก', en: 'Life and the world', tip: 'love, life, time เป็นคำนามที่มักไม่มี a หรือ the', words: `
seedling|life|ชีวิต|Life is good.|ชีวิตมันดี
globe-showing-americas|world|โลก|I want to see the world.|ฉันอยากเห็นโลก
flexed-biceps|health|สุขภาพ|Smoking is bad for your health.|บุหรี่ไม่ดีต่อสุขภาพ
package|thing|สิ่งของ, เรื่อง|What is that thing?|ของนั่นคืออะไร
puzzle-piece|part|ส่วน|This is the best part.|นี่แหละส่วนที่ดีที่สุด
label|kind of|ประเภท, ค่อนข้าง|What kind of music do you like?|คุณชอบเพลงแนวไหน
right-arrow|way|ทาง, วิธี|Which way is it?|ไปทางไหน
warning|problem|ปัญหา|We have a problem.|เรามีปัญหา` },
    { th: 'คำเล็กที่ใช้ทุกประโยค', en: 'Tiny words', tip: 'by bus, by car บอกว่าไปอย่างไร ไม่ต้องมี the', words: `
right-arrow|to|ไปยัง, ถึง|I go to work by bus.|ฉันนั่งรถเมล์ไปทำงาน
round-pushpin|at|ที่, ตอน|See you at six.|เจอกันหกโมง
puzzle-piece|of|ของ, แห่ง|A cup of tea, please.|ขอชาหนึ่งถ้วย
cross-mark|off|ออก, ปิด|The TV is off.|ทีวีปิดอยู่
bus|by|โดย, ข้าง ๆ|We went by train.|เราไปโดยรถไฟ
balance-scale|than|กว่า|He is taller than me.|เขาสูงกว่าฉัน
thinking-face|if|ถ้า|Call me if you need help.|ถ้าอยากให้ช่วยก็โทรมา
alarm-clock|now|ตอนนี้|I am busy now.|ตอนนี้ฉันยุ่ง` },
    { th: 'ของในบ้านและรอบบ้าน', en: 'Around the home', tip: 'flat คือห้องชุดแบบอังกฤษ เท่ากับ apartment', words: `
chair|table|โต๊ะ|Dinner is on the table.|อาหารเย็นอยู่บนโต๊ะ
door|room|ห้อง|This room is cold.|ห้องนี้หนาว
fork-and-knife-with-plate|food|อาหาร|I love Thai food.|ฉันชอบอาหารไทย
building-construction|flat|แฟลต, แบน|Our flat is very small.|แฟลตเราเล็กมาก
hot-beverage|cafe|ร้านกาแฟ|Meet me at the cafe.|เจอกันที่ร้านกาแฟ
bell|bell|กระดิ่ง, ระฆัง|Ring the bell.|กดกระดิ่ง
closed-mailbox-with-raised-flag|mail|จดหมาย, ไปรษณีย์|Is there any mail?|มีจดหมายไหม
artist-palette|purple|สีม่วง|Her room is purple.|ห้องเธอสีม่วง` },
    { th: 'เล่าเรื่องที่ผ่านมา 1', en: 'Past verbs 1', tip: 'กริยากลุ่มนี้เปลี่ยนรูปเมื่อเล่าอดีต เช่น go เป็น went', words: `
airplane-departure|went|ไป (อดีต)|We went to the beach.|เราไปทะเลมา
eyes|saw|เห็น (อดีต)|I saw your sister today.|วันนี้ฉันเห็นพี่สาวของคุณ
door|came|มา (อดีต)|He came home late.|เขากลับบ้านดึก
fork-and-knife-with-plate|ate|กิน (อดีต)|We ate noodles for lunch.|เรากินก๋วยเตี๋ยวเป็นมื้อเที่ยง
wrapped-gift|gave|ให้ (อดีต)|She gave me a book.|เธอให้หนังสือฉันเล่มหนึ่ง
shopping-bags|bought|ซื้อ (อดีต)|I bought new shoes yesterday.|เมื่อวานฉันซื้อรองเท้าใหม่
cook|made|ทำ (อดีต)|Mom made a cake.|แม่ทำเค้ก
speech-balloon|told|บอก (อดีต)|He told me his name.|เขาบอกชื่อเขากับฉัน` },
    { th: 'เล่าเรื่องที่ผ่านมา 2', en: 'Past verbs 2', tip: 'คำถามอดีตใช้ did แล้วกริยาหลักกลับเป็นรูปเดิม เช่น Did you go?', words: `
inbox-tray|got|ได้รับ (อดีต)|I got your message.|ฉันได้รับข้อความของคุณแล้ว
red-question-mark|did|คำช่วยถามเรื่องอดีต|Did you sleep well?|เมื่อคืนนอนหลับดีไหม
busts-in-silhouette|were|เป็น, อยู่ (อดีต พหูพจน์)|We were at school together.|เราเคยเรียนที่เดียวกัน
house|had|มี (อดีต)|We had a small house.|เราเคยมีบ้านหลังเล็ก
ear|heard|ได้ยิน (อดีต)|I heard a loud noise.|ฉันได้ยินเสียงดัง
seat|sat|นั่ง (อดีต)|They sat near the window.|พวกเขานั่งใกล้หน้าต่าง
memo|wrote|เขียน (อดีต)|She wrote a long letter.|เธอเขียนจดหมายยาว
brain|knew|รู้ (อดีต)|I knew the answer.|ฉันรู้คำตอบ` },
    { th: 'คำเรียกคนในครอบครัว', en: 'Calling the family', tip: 'mom กับ daddy เป็นคำที่เด็กและคนอเมริกันใช้พูดกับพ่อแม่', words: `
woman|mom|แม่ (คำเรียก)|My mom is a nurse.|แม่ฉันเป็นพยาบาล
man|daddy|พ่อ (คำเรียกของเด็ก)|Daddy is in the garden.|พ่ออยู่ในสวน
child|children|เด็ก ๆ, ลูก ๆ|They have two children.|พวกเขามีลูกสองคน
people-hugging|parent|พ่อหรือแม่|A parent must sign this form.|พ่อหรือแม่ต้องเซ็นแบบฟอร์มนี้
person-in-tuxedo|men|ผู้ชาย (หลายคน)|Two men are at the door.|มีผู้ชายสองคนอยู่ที่ประตู
nesting-dolls|women|ผู้หญิง (หลายคน)|Three women work here.|มีผู้หญิงทำงานที่นี่สามคน
bust-in-silhouette|person|คน (หนึ่งคน)|She is a kind person.|เธอเป็นคนใจดี
baby|babies|เด็กทารก (หลายคน)|The babies are asleep.|เด็กทารกหลับอยู่` },
    { th: 'ของรอบตัวแบบอเมริกัน', en: 'American English', tip: 'อังกฤษใช้ trousers, football และ grey ส่วนอเมริกันใช้ pants, soccer และ gray', words: `
jeans|pants|กางเกงขายาว|These pants are too long.|กางเกงตัวนี้ยาวเกินไป
soccer-ball|soccer|ฟุตบอล|We play soccer after school.|เราเล่นฟุตบอลหลังเลิกเรียน
elephant|gray|สีเทา|I have a gray cat.|ฉันมีแมวสีเทา
artist-palette|color|สี|What color is your car?|รถคุณสีอะไร
performing-arts|theater|โรงละคร, โรงหนัง|The theater is full tonight.|คืนนี้โรงละครเต็ม
red-heart|favorite|ที่ชอบที่สุด|This is my favorite song.|นี่คือเพลงโปรดของฉัน
house-with-garden|yard|สนามรอบบ้าน|The dog is in the yard.|หมาอยู่ในสนามหน้าบ้าน
dollar-banknote|dollar|ดอลลาร์|This pen is one dollar.|ปากกาด้ามนี้หนึ่งดอลลาร์` },
    { th: 'กีฬาและเวลาว่าง', en: 'Sports and free time', tip: 'กีฬาใช้ play ส่วนกิจกรรมที่ลงท้าย -ing ใช้ go เช่น go swimming', words: `
person-running|sport|กีฬา|My favourite sport is tennis.|กีฬาที่ฉันชอบที่สุดคือเทนนิส
badminton|club|ชมรม, สโมสร|I joined a badminton club.|ฉันเข้าชมรมแบดมินตัน
diving-mask|pool|สระว่ายน้ำ|The hotel has a pool.|โรงแรมมีสระว่ายน้ำ
person-biking|bike|จักรยาน|I go to work by bike.|ฉันปั่นจักรยานไปทำงาน
high-heeled-shoe|dance|เต้นรำ|I like to dance.|ฉันชอบเต้นรำ
video-game|activity|กิจกรรม|This is a fun activity.|นี่เป็นกิจกรรมที่สนุก
musical-notes|album|อัลบั้ม|Her new album is great.|อัลบั้มใหม่ของเธอดีมาก
baseball|baseball|เบสบอล|He plays baseball on Sunday.|เขาเล่นเบสบอลวันอาทิตย์` },
    { th: 'คำสั้นที่เจอบ่อย', en: 'Short useful words', tip: 'a lot ใช้ได้ทั้งของที่นับได้และนับไม่ได้', words: `
prohibited|not|ไม่|I am not hungry.|ฉันไม่หิว
gem-stone|real|จริง, ของแท้|Is this real gold?|นี่ทองแท้หรือเปล่า
books|lot|จำนวนมาก (a lot of)|She has a lot of books.|เธอมีหนังสือเยอะมาก
receipt|item|รายการ, ชิ้น|This item is on sale.|สินค้าชิ้นนี้ลดราคา
abacus|sum|ผลรวม|The sum of two and two is four.|ผลรวมของสองกับสองคือสี่
waving-hand|bye|บ๊ายบาย|Bye, see you tomorrow!|บ๊ายบาย พรุ่งนี้เจอกัน
sun|everyday|ในทุก ๆ วัน|These are my everyday shoes.|นี่คือรองเท้าที่ฉันใส่ทุกวัน
smiling-face|wonderful|ยอดเยี่ยม|We had a wonderful day.|วันนี้เป็นวันที่ยอดเยี่ยม` },
    { th: 'ตัวเราและการเรียน', en: 'Me and my study', tip: 'practice ในแบบอังกฤษ คำกริยาสะกด practise', words: `
open-book|section|ส่วน, ตอน|Read the first section.|อ่านส่วนแรก
repeat-button|practice|การฝึกฝน|Speaking needs practice.|การพูดต้องฝึกฝน
brain|memory|ความจำ|My mother has a good memory.|แม่ฉันความจำดี
person-raising-hand|self|ตัวเอง|Be your true self.|เป็นตัวของตัวเองที่แท้จริง
trophy|successful|ประสบความสำเร็จ|Her shop is very successful.|ร้านของเธอประสบความสำเร็จมาก
clapper-board|role|บทบาท|He has a big role.|เขามีบทบาทสำคัญ
light-bulb|suggestion|ข้อเสนอแนะ|Do you have a suggestion?|คุณมีข้อเสนอแนะไหม
clinking-glasses|social|เกี่ยวกับสังคม|She has a busy social life.|เธอมีชีวิตสังคมที่ยุ่งมาก` },
    { th: 'เล่าเรื่องที่ผ่านมา 3', en: 'Past verbs 3', tip: 'รูปที่ใช้หลัง have ชื่อว่ากริยาช่องสาม เช่น I have seen it.', words: `
telescope|seen|เคยเห็น (ช่อง 3)|Have you seen my keys?|เห็นกุญแจฉันไหม
seedling|began|เริ่ม (อดีต)|The film began at eight.|หนังเริ่มตอนสองทุ่ม
house-with-garden|built|สร้าง (อดีต)|My grandfather built this house.|ปู่ฉันสร้างบ้านหลังนี้
butterfly|became|กลายเป็น (อดีต)|She became a doctor.|เธอได้เป็นหมอ
thought-balloon|forgot|ลืม (อดีต)|I forgot my umbrella.|ฉันลืมร่ม
running-shoe|ran|วิ่ง (อดีต)|He ran to the station.|เขาวิ่งไปสถานี
speaking-head|spoke|พูด (อดีต)|We spoke on the phone.|เราคุยกันทางโทรศัพท์
t-shirt|wore|สวม (อดีต)|She wore a red dress.|เธอสวมชุดสีแดง` },
  ] },
  { id: 'a2', sets: [
    { th: 'ทำงานบ้าน', en: 'Doing the chores', tip: 'งานบ้านมักใช้คู่กับ do หรือ wash เช่น do the laundry, wash the dishes', words: `
broom|sweep|กวาด|I sweep the floor every evening.|ฉันกวาดพื้นทุกเย็น
bucket|mop|ถูพื้น|Can you mop the kitchen?|ช่วยถูพื้นครัวหน่อยได้ไหม
fork-and-knife-with-plate|wash the dishes|ล้างจาน|It is your turn to wash the dishes.|ถึงตาคุณล้างจานแล้ว
t-shirt|do the laundry|ซักผ้า|We do the laundry on Sundays.|เราซักผ้าทุกวันอาทิตย์
bed|make the bed|เก็บที่นอน|Don't forget to make the bed.|อย่าลืมเก็บที่นอนนะ
wastebasket|throw away|ทิ้ง|Please throw away the old food.|ช่วยทิ้งอาหารเก่าหน่อย
potted-plant|water the plants|รดน้ำต้นไม้|I water the plants before work.|ฉันรดน้ำต้นไม้ก่อนไปทำงาน
wrench|fix|ซ่อม|Dad can fix the door.|พ่อซ่อมประตูได้` },
    { th: 'เข้าครัวทำอาหาร', en: 'In the kitchen', tip: 'fry คือทอดหรือผัดในกระทะ ถ้าจะบอกว่าผัดเร็ว ๆ แบบไทยใช้ stir-fry', words: `
cooking|fry|ทอด|I fry two eggs for breakfast.|ฉันทอดไข่สองฟองเป็นมื้อเช้า
pot-of-food|boil|ต้ม|First, boil some water.|อย่างแรก ต้มน้ำก่อน
kitchen-knife|cut|หั่น, ตัด|He cut the chicken into small pieces.|เขาหั่นไก่เป็นชิ้นเล็ก ๆ
bowl-with-spoon|mix|ผสม, คลุก|Now mix the sugar and butter.|ทีนี้ผสมน้ำตาลกับเนย
birthday-cake|bake|อบ|She will bake a cake for me.|เธอจะอบเค้กให้ฉัน
tongue|taste|ชิม, มีรสชาติ|Do you want to taste it?|อยากลองชิมไหม
notebook|recipe|สูตรอาหาร|This recipe is easy to follow.|สูตรนี้ทำตามง่าย
garlic|garlic|กระเทียม|Thai food uses a lot of garlic.|อาหารไทยใช้กระเทียมเยอะ` },
    { th: 'รสชาติและความสด', en: 'How food tastes', tip: 'บอกว่ารสเป็นอย่างไรใช้ taste ตามด้วยคำบอกลักษณะ เช่น It tastes sweet.', words: `
honey-pot|sweet|หวาน|This drink is too sweet.|เครื่องดื่มนี้หวานเกินไป
lemon|sour|เปรี้ยว|The soup is hot and sour.|ซุปนี้ทั้งเผ็ดทั้งเปรี้ยว
hot-beverage|bitter|ขม|Black coffee tastes bitter.|กาแฟดำมีรสขม
salt|salty|เค็ม|The fish is a bit salty.|ปลาเค็มไปนิดหนึ่ง
leafy-green|fresh|สด|They sell fresh vegetables here.|ที่นี่ขายผักสด
sushi|raw|ดิบ|I can't eat raw fish.|ฉันกินปลาดิบไม่ได้
french-fries|crispy|กรอบ|I like crispy chips.|ฉันชอบมันฝรั่งทอดกรอบ ๆ
ice|frozen|แช่แข็ง|We buy frozen shrimp.|เราซื้อกุ้งแช่แข็ง` },
    { th: 'ไปร้านอาหาร', en: 'Eating out', tip: 'เรียกเก็บเงินพูดว่า Can we have the bill, please? ในอเมริกาใช้ check แทน bill', words: `
open-book|menu|เมนู|Could we see the menu?|ขอดูเมนูหน่อยได้ไหม
memo|order|สั่งอาหาร|Are you ready to order?|พร้อมสั่งหรือยัง
receipt|bill|บิล, ใบเรียกเก็บเงิน|Can we have the bill, please?|เก็บเงินด้วย
bellhop-bell|waiter|พนักงานเสิร์ฟ|The waiter was very friendly.|พนักงานเสิร์ฟเป็นมิตรมาก
coin|tip|ทิป|We left a tip on the table.|เราวางทิปไว้บนโต๊ะ
custard|dessert|ของหวาน|What do you have for dessert?|มีของหวานอะไรบ้าง
takeout-box|takeaway|อาหารสั่งกลับบ้าน|Let's get a takeaway tonight.|คืนนี้ซื้อกลับมากินกันเถอะ
green-salad|vegetarian|มังสวิรัติ|Do you have vegetarian food?|มีอาหารมังสวิรัติไหม` },
    { th: 'โทรและส่งข้อความ', en: 'Calls and messages', tip: 'รับสายพูดว่า Hello, this is ... speaking. ไม่ใช่ I am ...', words: `
telephone-receiver|call|โทรหา|I will call you tonight.|คืนนี้ฉันจะโทรหา
speech-balloon|message|ข้อความ|Did you get my message?|ได้รับข้อความฉันไหม
left-arrow-curving-right|reply|ตอบกลับ|She didn't reply to me.|เธอไม่ได้ตอบฉัน
e-mail|email|อีเมล|Please send me an email.|ช่วยส่งอีเมลมาให้ฉัน
camera-with-flash|photo|รูปถ่าย|Can you take a photo of us?|ช่วยถ่ายรูปให้เราหน่อยได้ไหม
video-camera|video|วิดีโอ|Watch this funny video.|ดูวิดีโอตลกนี่สิ
telephone|answer|รับสาย, ตอบ|Nobody will answer the phone.|ไม่มีใครรับโทรศัพท์เลย
mobile-phone-off|hang up|วางสาย|Don't hang up, please.|อย่าเพิ่งวางสายนะ` },
    { th: 'ใช้มือถือและเน็ต', en: 'Going online', tip: 'ต่อเน็ตได้พูดว่า I am online ส่วนขอรหัส Wi-Fi พูดว่า What is the Wi-Fi password?', words: `
wireless|online|ออนไลน์|I buy most things online.|ฉันซื้อของส่วนใหญ่ทางออนไลน์
globe-with-meridians|website|เว็บไซต์|The website is not working.|เว็บไซต์เข้าไม่ได้
inbox-tray|download|ดาวน์โหลด|You can download it for free.|ดาวน์โหลดได้ฟรี
outbox-tray|upload|อัปโหลด|I will upload the photos later.|เดี๋ยวฉันจะอัปโหลดรูปทีหลัง
mobile-phone|app|แอป|This app helps me learn English.|แอปนี้ช่วยให้ฉันเรียนอังกฤษ
desktop-computer|screen|หน้าจอ|My phone screen is broken.|หน้าจอโทรศัพท์ฉันแตก
keyboard|type|พิมพ์|Just type your name here.|แค่พิมพ์ชื่อคุณตรงนี้
link|share|แบ่งปัน, แชร์|Can you share the link?|แชร์ลิงก์ให้หน่อยได้ไหม` },
    { th: 'เดินทางในเมือง', en: 'Getting around', tip: 'ขึ้นรถเมล์ รถไฟใช้ get on แต่ขึ้นแท็กซี่ รถยนต์ใช้ get in', words: `
oncoming-taxi|taxi|แท็กซี่|Let's take a taxi.|นั่งแท็กซี่กันเถอะ
motor-scooter|motorbike|มอเตอร์ไซค์|He rides a motorbike to work.|เขาขี่มอเตอร์ไซค์ไปทำงาน
metro|underground|รถไฟใต้ดิน|The underground is faster.|รถไฟใต้ดินเร็วกว่า
ferry|ferry|เรือข้ามฟาก|We took the ferry to the island.|เรานั่งเรือข้ามฟากไปเกาะ
bus-stop|bus stop|ป้ายรถเมล์|Wait for me at the bus stop.|รอฉันที่ป้ายรถเมล์นะ
fuel-pump|petrol station|ปั๊มน้ำมัน|Is there a petrol station nearby?|แถวนี้มีปั๊มน้ำมันไหม
rescue-workers-helmet|helmet|หมวกกันน็อก|Always wear a helmet.|ใส่หมวกกันน็อกทุกครั้ง
oncoming-automobile|traffic jam|รถติด|Sorry, I am in a traffic jam.|ขอโทษที ฉันติดอยู่บนถนน` },
    { th: 'บอกทาง', en: 'Giving directions', tip: 'เลี้ยวซ้ายพูดว่า turn left ไม่ต้องมี to ส่วนอยู่ทางซ้ายใช้ on the left', words: `
left-arrow|left|ซ้าย|The toilet is on your left.|ห้องน้ำอยู่ทางซ้ายมือ
right-arrow|right|ขวา|My house is on the right.|บ้านฉันอยู่ทางขวา
up-arrow|straight|ตรงไป|Go straight for two minutes.|ตรงไปสองนาที
right-arrow-curving-up|turn|เลี้ยว|Now turn at the traffic lights.|ทีนี้เลี้ยวตรงไฟแดง
children-crossing|cross|ข้าม|Look both ways and cross the road.|มองสองข้างแล้วค่อยข้ามถนน
triangular-ruler|corner|หัวมุม|The café is on the corner.|ร้านกาแฟอยู่ตรงหัวมุม
round-pushpin|near|ใกล้|Do you live near here?|คุณอยู่แถวนี้ไหม
telescope|far|ไกล|It is not far from the station.|ไม่ไกลจากสถานี` },
    { th: 'สนามบินและที่พัก', en: 'Flights and hotels', tip: 'ถึงโรงแรมแล้วพูดว่า I would like to check in. ตอนออกใช้ check out', words: `
airplane|flight|เที่ยวบิน|My flight is at noon.|เที่ยวบินฉันตอนเที่ยง
airplane-arrival|arrive|มาถึง|What time do we arrive?|เราจะถึงกี่โมง
airplane-departure|leave|ออกเดินทาง|We leave early tomorrow.|พรุ่งนี้เราออกแต่เช้า
admission-tickets|boarding pass|บัตรขึ้นเครื่อง|Please show your boarding pass.|กรุณาแสดงบัตรขึ้นเครื่อง
bellhop-bell|check in|เช็กอิน|Can we check in now?|เราเช็กอินตอนนี้ได้ไหม
luggage|suitcase|กระเป๋าเดินทาง|My suitcase is very heavy.|กระเป๋าเดินทางฉันหนักมาก
elevator|lift|ลิฟต์|Take the lift to the fifth floor.|ขึ้นลิฟต์ไปชั้นห้า
globe-showing-asia-australia|abroad|ต่างประเทศ|Have you ever been abroad?|เคยไปต่างประเทศไหม` },
    { th: 'เสื้อผ้าเพิ่มเติม', en: 'More clothes', tip: 'jeans, shorts, gloves เป็นคู่ จึงใช้รูปพหูพจน์เสมอ เช่น These jeans are nice.', words: `
coat|jacket|เสื้อแจ็กเก็ต|Take a jacket, it is cold.|เอาแจ็กเก็ตไปด้วย อากาศหนาว
jeans|jeans|กางเกงยีนส์|These jeans are too tight.|กางเกงยีนส์ตัวนี้คับไป
shorts|shorts|กางเกงขาสั้น|You can't wear shorts in the temple.|ใส่กางเกงขาสั้นเข้าวัดไม่ได้
gloves|gloves|ถุงมือ|She wears gloves when she cleans.|เธอใส่ถุงมือเวลาทำความสะอาด
scarf|scarf|ผ้าพันคอ|He gave me a warm scarf.|เขาให้ผ้าพันคออุ่น ๆ ฉัน
womans-boot|boots|รองเท้าบูต|My boots are still wet.|รองเท้าบูตฉันยังเปียกอยู่
necktie|tie|เนกไท|Do I have to wear a tie?|ฉันต้องใส่เนกไทไหม
mirror|try on|ลองสวม|Can I try on this shirt?|ขอลองเสื้อตัวนี้ได้ไหม` },
    { th: 'จ่ายเงินซื้อของ', en: 'Paying for things', tip: 'จ่ายด้วยบัตรใช้ by card จ่ายเงินสดใช้ in cash', words: `
dollar-banknote|pay|จ่าย|Can I pay by card?|จ่ายด้วยบัตรได้ไหม
coin|change|เงินทอน|Here is your change.|นี่เงินทอนของคุณ
label|sale|ลดราคา|Everything is on sale today.|วันนี้ทุกอย่างลดราคา
straight-ruler|size|ขนาด, ไซซ์|Do you have a bigger size?|มีไซซ์ใหญ่กว่านี้ไหม
busts-in-silhouette|queue|แถว, ต่อคิว|There is a long queue.|คิวยาวมาก
no-entry|sold out|ขายหมด|The tickets are sold out.|ตั๋วขายหมดแล้ว
money-with-wings|spend|ใช้เงิน|I spend too much on food.|ฉันใช้เงินค่ากินเยอะเกินไป
money-bag|save|เก็บออม|We want to save for a trip.|เราอยากเก็บเงินไปเที่ยว` },
    { th: 'ไม่ค่อยสบาย', en: 'Feeling ill', tip: 'บอกอาการใช้ I have ... เช่น I have a sore throat ไม่ใช่ I am sore throat', words: `
sneezing-face|catch a cold|เป็นหวัด|You will catch a cold in the rain.|ตากฝนเดี๋ยวเป็นหวัดนะ
face-with-medical-mask|sore throat|เจ็บคอ|I have a sore throat.|ฉันเจ็บคอ
nauseated-face|stomach ache|ปวดท้อง|He has a stomach ache.|เขาปวดท้อง
peanuts|allergic|แพ้|I am allergic to peanuts.|ฉันแพ้ถั่วลิสง
pill|pill|ยาเม็ด|Take one pill after meals.|กินยาหนึ่งเม็ดหลังอาหาร
tooth|dentist|หมอฟัน|I am going to the dentist today.|วันนี้ฉันจะไปหาหมอฟัน
health-worker|nurse|พยาบาล|The nurse was very kind.|พยาบาลใจดีมาก
ambulance|ambulance|รถพยาบาล|Please call an ambulance!|ช่วยเรียกรถพยาบาลที` },
    { th: 'ส่วนต่าง ๆ ของร่างกาย', en: 'Parts of the body', tip: 'ฟันซี่เดียวคือ tooth หลายซี่คือ teeth เช่นเดียวกับ foot และ feet', words: `
flexed-biceps|arm|แขน|He broke his arm.|เขาแขนหัก
leg|leg|ขา|My leg is really sore.|ฉันปวดขามาก
index-pointing-up|finger|นิ้วมือ|I cut my finger.|ฉันมีดบาดนิ้ว
tooth|tooth|ฟัน|This tooth hurts a lot.|ฟันซี่นี้ปวดมาก
anatomical-heart|heart|หัวใจ|Running is good for your heart.|การวิ่งดีต่อหัวใจ
bone|bone|กระดูก|Milk makes your bone strong.|นมช่วยให้กระดูกแข็งแรง
brain|brain|สมอง|Sleep helps your brain.|การนอนช่วยเรื่องสมอง
slightly-smiling-face|face|ใบหน้า|Wash your face before bed.|ล้างหน้าก่อนนอน` },
    { th: 'ดูแลตัวเอง', en: 'Looking after yourself', tip: 'ไปให้ช่างตัดผมใช้ get a haircut ส่วน cut my hair คือตัดเอง', words: `
toothbrush|brush your teeth|แปรงฟัน|Always brush your teeth before bed.|แปรงฟันก่อนนอนทุกครั้ง
razor|shave|โกน|My dad has to shave every day.|พ่อฉันต้องโกนหนวดทุกวัน
hair-pick|comb|หวี|Can I use your comb?|ขอใช้หวีหน่อยได้ไหม
soap|soap|สบู่|Wash your hands with soap.|ล้างมือด้วยสบู่
lotion-bottle|shampoo|แชมพู|We are out of shampoo.|แชมพูหมดแล้ว
person-getting-haircut|haircut|การตัดผม|I need a haircut.|ฉันต้องไปตัดผมแล้ว
necktie|get dressed|แต่งตัว|I get dressed in ten minutes.|ฉันแต่งตัวเสร็จในสิบนาที
lipstick|make-up|เครื่องสำอาง|She doesn't wear make-up at home.|อยู่บ้านเธอไม่แต่งหน้า` },
    { th: 'บ่อยแค่ไหน', en: 'How often?', tip: 'คำบอกความถี่อยู่หน้ากริยาหลัก แต่อยู่หลัง am, is, are เช่น She is always late.', words: `
freq-100|always|เสมอ|I always drink coffee in the morning.|ฉันดื่มกาแฟตอนเช้าเสมอ
freq-80|usually|โดยปกติ|We usually eat at home.|ปกติเรากินข้าวที่บ้าน
freq-60|often|บ่อย ๆ|Do you often come here?|คุณมาที่นี่บ่อยไหม
freq-40|sometimes|บางครั้ง|I sometimes work at night.|บางครั้งฉันทำงานกลางคืน
freq-15|rarely|แทบไม่, นาน ๆ ที|He rarely watches TV.|เขาแทบไม่ดูทีวี
freq-0|never|ไม่เคย|She is never late.|เธอไม่เคยสาย
calendar|every day|ทุกวัน|I study English every day.|ฉันเรียนอังกฤษทุกวัน
num-1|once|หนึ่งครั้ง|I go swimming once a week.|ฉันไปว่ายน้ำสัปดาห์ละครั้ง` },
    { th: 'เมื่อไรดี', en: 'Talking about time', tip: 'yesterday, tomorrow ไม่ต้องมี on หรือ in ข้างหน้า', words: `
fast-reverse-button|yesterday|เมื่อวาน|I called you yesterday.|เมื่อวานฉันโทรหาคุณ
fast-forward-button|tomorrow|พรุ่งนี้|See you tomorrow!|เจอกันพรุ่งนี้
play-button|right now|ตอนนี้เลย|I am busy right now.|ตอนนี้ฉันยุ่งอยู่
soon-arrow|soon|เร็ว ๆ นี้|Dinner will be ready soon.|เดี๋ยวอาหารเย็นก็เสร็จ
sunrise-over-mountains|early|เช้า, เร็วกว่าเวลา|The train was early today.|วันนี้รถไฟมาก่อนเวลา
alarm-clock|late|สาย|I don't want to be late.|ฉันไม่อยากไปสาย
hourglass-not-done|later|ทีหลัง|Can we talk later?|คุยกันทีหลังได้ไหม
mantelpiece-clock|hour|ชั่วโมง|I will be back in an hour.|ฉันจะกลับมาในหนึ่งชั่วโมง` },
    { th: 'ในห้องเรียน', en: 'In the classroom', tip: 'ทำการบ้านใช้ do homework ทำผิดใช้ make a mistake', words: `
notebook|homework|การบ้าน|Have you done your homework?|ทำการบ้านหรือยัง
memo|exam|การสอบ|I have an exam next week.|สัปดาห์หน้าฉันมีสอบ
open-book|lesson|บทเรียน|The lesson starts at nine.|บทเรียนเริ่มเก้าโมง
school|classroom|ห้องเรียน|Our classroom is upstairs.|ห้องเรียนเราอยู่ชั้นบน
blue-book|dictionary|พจนานุกรม|Look it up in a dictionary.|ลองเปิดพจนานุกรมดู
pencil|pencil|ดินสอ|Please use a pencil.|กรุณาใช้ดินสอ
cross-mark|mistake|ความผิดพลาด|Everyone makes a mistake sometimes.|ใคร ๆ ก็ทำผิดได้บ้าง
repeat-button|practise|ฝึกฝน|You need to practise every day.|คุณต้องฝึกทุกวัน` },
    { th: 'เวลาว่าง', en: 'Free time', tip: 'กีฬาที่ใช้ลูกบอลใช้ play เช่น play football กิจกรรมที่ลงท้าย -ing ใช้ go เช่น go fishing', words: `
soccer-ball|football|ฟุตบอล|We play football after school.|เราเล่นฟุตบอลหลังเลิกเรียน
basketball|basketball|บาสเกตบอล|He is good at basketball.|เขาเล่นบาสเก่ง
camping|camping|การตั้งแคมป์|Let's go camping in December.|เดือนธันวาไปตั้งแคมป์กัน
fishing-pole|fishing|การตกปลา|My uncle goes fishing every week.|ลุงฉันไปตกปลาทุกสัปดาห์
person-biking|cycling|การปั่นจักรยาน|I go cycling on Sundays.|ฉันไปปั่นจักรยานทุกวันอาทิตย์
microphone|sing|ร้องเพลง|She can sing very well.|เธอร้องเพลงเพราะมาก
video-game|video game|วิดีโอเกม|This video game is hard.|เกมนี้ยาก
trophy|win|ชนะ|I hope we win today.|หวังว่าวันนี้เราจะชนะ` },
    { th: 'นัดเพื่อน', en: 'Making plans', tip: 'ชวนเพื่อนใช้ Do you want to ...? หรือ Let’s ... ก็ได้', words: `
spiral-calendar|plan|แผน, วางแผน|What is your plan for tonight?|คืนนี้มีแผนอะไร
love-letter|invite|เชิญ, ชวน|I want to invite you to dinner.|ฉันอยากชวนคุณไปกินข้าวเย็น
party-popper|party|งานเลี้ยง|Are you coming to the party?|คุณจะมางานเลี้ยงไหม
face-with-spiral-eyes|busy|ยุ่ง|Sorry, I am busy on Friday.|ขอโทษที วันศุกร์ฉันยุ่ง
beach-with-umbrella|free|ว่าง|Are you free this evening?|เย็นนี้ว่างไหม
chequered-flag|ready|พร้อม|Are you ready to go?|พร้อมไปหรือยัง
raising-hands|join|เข้าร่วม|Do you want to join us?|อยากมากับพวกเราไหม
light-bulb|idea|ความคิด, ไอเดีย|I have a better idea.|ฉันมีไอเดียที่ดีกว่า` },
    { th: 'เขาเป็นคนอย่างไร', en: 'What are they like?', tip: 'ถามนิสัยใช้ What is she like? ส่วน What does she like? แปลว่าเธอชอบอะไร', words: `
smiling-face-with-hearts|kind|ใจดี|Our neighbour is very kind.|เพื่อนบ้านเราใจดีมาก
face-with-tears-of-joy|funny|ตลก|My friend is so funny.|เพื่อนฉันตลกมาก
person-bowing|polite|สุภาพ|It is polite to say thank you.|พูดขอบคุณเป็นมารยาทที่ดี
sloth|lazy|ขี้เกียจ|I feel lazy on Mondays.|วันจันทร์ฉันขี้เกียจ
owl|clever|ฉลาด|She is a clever student.|เธอเป็นนักเรียนที่ฉลาด
person-lifting-weights|strong|แข็งแรง|He is strong enough to carry it.|เขาแข็งแรงพอจะยกได้
lion|brave|กล้าหาญ|You were very brave.|คุณกล้ามาก
shushing-face|quiet|เงียบ|Please be quiet in here.|ในนี้กรุณาเงียบหน่อย` },
    { th: 'กริยาที่ต้องใช้บ่อย', en: 'Very useful verbs', tip: 'bring คือเอามาทางนี้ ส่วน take คือเอาไปที่อื่น', words: `
ring-buoy|help|ช่วย|Can you help me with this bag?|ช่วยถือถุงนี้หน่อยได้ไหม
magnifying-glass-tilted-left|find|หาเจอ|I can't find my glasses.|ฉันหาแว่นไม่เจอ
hole|lose|ทำหาย|Don't lose your ticket.|อย่าทำตั๋วหายนะ
package|bring|เอามา|Please bring your own cup.|กรุณาเอาแก้วมาเอง
incoming-envelope|send|ส่ง|I will send it tomorrow.|ฉันจะส่งพรุ่งนี้
brain|remember|จำได้|I don't remember his name.|ฉันจำชื่อเขาไม่ได้
melting-face|forget|ลืม|Don't forget your umbrella.|อย่าลืมร่มนะ
backhand-index-pointing-down|choose|เลือก|You can choose any colour.|เลือกสีไหนก็ได้` },
    { th: 'ป้ายที่เจอบ่อย', en: 'Signs you see', tip: 'หน้าประตู push คือผลัก pull คือดึง จำสลับกันบ่อย', words: `
door|entrance|ทางเข้า|The entrance is on the other side.|ทางเข้าอยู่อีกฝั่ง
person-running|exit|ทางออก|Where is the exit?|ทางออกอยู่ไหน
warning|danger|อันตราย|The sign says danger.|ป้ายเขียนว่าอันตราย
no-entry|no entry|ห้ามเข้า|It says no entry on the gate.|ที่ประตูเขียนว่าห้ามเข้า
no-smoking|no smoking|ห้ามสูบบุหรี่|There is a no smoking sign here.|ตรงนี้มีป้ายห้ามสูบบุหรี่
construction|out of order|เสีย, ใช้งานไม่ได้|The lift is out of order.|ลิฟต์เสีย
sos-button|emergency|เหตุฉุกเฉิน|Use this door in an emergency.|ใช้ประตูนี้เมื่อเกิดเหตุฉุกเฉิน
rightwards-pushing-hand|push|ผลัก, กด|Just push the green button.|แค่กดปุ่มสีเขียว` },
    { th: 'เล่าตามลำดับ', en: 'First, then, next', tip: 'เล่าเรื่องหรือบอกขั้นตอน เริ่มด้วย First แล้วต่อด้วย Then, Next, Finally', words: `
1st-place-medal|first|อันดับแรก|First, wash your hands.|ก่อนอื่น ล้างมือก่อน
right-arrow|then|จากนั้น|Then add two eggs.|จากนั้นใส่ไข่สองฟอง
next-track-button|next|ถัดไป|What do I do next?|ฉันต้องทำอะไรต่อ
chequered-flag|finally|ในที่สุด|We finally got home at midnight.|ในที่สุดเราก็ถึงบ้านตอนเที่ยงคืน
left-arrow|before|ก่อน|Call me before you come.|โทรหาฉันก่อนมานะ
fast-forward-button|after|หลังจาก|I feel sleepy after lunch.|ฉันง่วงหลังมื้อเที่ยง
left-right-arrow|while|ระหว่างที่|Don't text while you drive.|อย่าพิมพ์ข้อความระหว่างขับรถ
hourglass-done|until|จนกระทั่ง|The shop is open until nine.|ร้านเปิดถึงสามทุ่ม` },
    { th: 'แล้วหรือยัง', en: 'Already, still, yet', tip: 'yet อยู่ท้ายประโยคคำถามหรือปฏิเสธ เช่น Are you ready yet?', words: `
repeat-button|again|อีกครั้ง|Can you say that again?|พูดอีกครั้งได้ไหม
check-mark-button|already|เรียบร้อยแล้ว|I already ate.|ฉันกินแล้ว
hourglass-not-done|still|ยังคง|Are you still at work?|ยังอยู่ที่ทำงานเหรอ
cross-mark|yet|ยัง (ไม่)|I haven't finished yet.|ฉันยังทำไม่เสร็จ
low-battery|almost|เกือบ|My battery is almost dead.|แบตฉันเกือบหมดแล้ว
thinking-face|maybe|บางที|Maybe we should wait.|บางทีเราควรรอ
people-hugging|together|ด้วยกัน|Let's go together.|ไปด้วยกันเถอะ
person-standing|alone|คนเดียว|She likes to travel alone.|เธอชอบเที่ยวคนเดียว` },
    { th: 'พอดี เกิน ครึ่งหนึ่ง', en: 'Enough, extra, half', tip: 'enough อยู่หลังคำบอกลักษณะ แต่อยู่หน้าคำนาม เช่น big enough, enough money', words: `
ok-hand|enough|เพียงพอ|Do we have enough food?|เรามีอาหารพอไหม
plus|extra|เพิ่มพิเศษ|Can I get extra cheese?|ขอเพิ่มชีสได้ไหม
last-quarter-moon|half|ครึ่ง|Just give me half, please.|ขอแค่ครึ่งเดียว
victory-hand|both|ทั้งสอง|I like them both.|ฉันชอบทั้งสองอัน
bust-in-silhouette|each|แต่ละ|Tickets are fifty baht each.|ตั๋วใบละห้าสิบบาท
pie|whole|ทั้งอัน, ทั้งหมด|He slept the whole day.|เขานอนทั้งวัน
repeat-button|another|อีกอัน|Can I have another glass?|ขออีกแก้วได้ไหม
empty-nest|nothing|ไม่มีอะไร|There is nothing in the fridge.|ในตู้เย็นไม่มีอะไรเลย` },
    { th: 'ผ่าน ข้าม รอบ', en: 'Moving around', tip: 'ชุดนี้บอกทิศการเคลื่อนที่ มักใช้คู่กับ walk, go, drive', words: `
door|into|เข้าไปใน|She walked into the room.|เธอเดินเข้าไปในห้อง
person-running|out of|ออกจาก|Everyone ran out of the building.|ทุกคนวิ่งออกจากตึก
hole|through|ผ่าน, ทะลุ|We drove through the tunnel.|เราขับผ่านอุโมงค์
bridge-at-night|across|ข้ามไปอีกฝั่ง|There is a café across the street.|ฝั่งตรงข้ามมีร้านกาแฟ
motorway|along|ไปตาม|We walked along the beach.|เราเดินไปตามชายหาด
clockwise-vertical-arrows|around|รอบ ๆ|Let me show you around the house.|เดี๋ยวพาเดินดูรอบบ้าน
rainbow|over|เหนือ, ข้าม|The cat jumped over the box.|แมวกระโดดข้ามกล่อง
next-track-button|past|เลยไป|Go past the school and turn left.|เลยโรงเรียนไปแล้วเลี้ยวซ้าย` },
    { th: 'ห้องและส่วนของบ้าน', en: 'Rooms and parts of a house', tip: 'ชั้นล่างใช้ downstairs ชั้นบนใช้ upstairs ไม่ต้องมี to ข้างหน้า', words: `
bed|bedroom|ห้องนอน|My bedroom is quite small.|ห้องนอนฉันค่อนข้างเล็ก
couch-and-lamp|living room|ห้องนั่งเล่น|The TV is in the living room.|ทีวีอยู่ในห้องนั่งเล่น
house-with-garden|garden|สวน|Mum grows herbs in the garden.|แม่ปลูกสมุนไพรในสวน
house|roof|หลังคา|There is a cat on the roof.|มีแมวอยู่บนหลังคา
brick|wall|ผนัง, กำแพง|We painted the wall yellow.|เราทาผนังเป็นสีเหลือง
broom|floor|พื้น, ชั้น|The floor is wet, be careful.|พื้นเปียก ระวังนะ
ladder|upstairs|ชั้นบน|The bathroom is upstairs.|ห้องน้ำอยู่ชั้นบน
locked|gate|ประตูรั้ว|Please lock the gate.|ช่วยล็อกประตูรั้วหน่อย` },
    { th: 'อุปกรณ์ในครัว', en: 'Kitchen tools', tip: 'fridge คือตู้เย็นทั่วไป ส่วน freezer คือช่องแช่แข็ง', words: `
ice|fridge|ตู้เย็น|Put the milk in the fridge.|เอานมใส่ตู้เย็น
fire|oven|เตาอบ|The bread is in the oven.|ขนมปังอยู่ในเตาอบ
shallow-pan-of-food|pan|กระทะ|The pan is still hot.|กระทะยังร้อนอยู่
pot-of-food|pot|หม้อ|I need a bigger pot.|ฉันต้องใช้หม้อใหญ่กว่านี้
teapot|kettle|กาต้มน้ำ|Can you put the kettle on?|ช่วยต้มน้ำหน่อยได้ไหม
wastebasket|bin|ถังขยะ|Put it in the bin.|ทิ้งลงถังขยะเลย
potable-water|tap|ก๊อกน้ำ|Can I drink the tap water?|น้ำก๊อกดื่มได้ไหม
chopsticks|chopsticks|ตะเกียบ|Can you use chopsticks?|ใช้ตะเกียบเป็นไหม` },
    { th: 'แมลงและสัตว์ทะเล', en: 'Insects and sea life', tip: 'โดนยุงกัดใช้ mosquito bite โดนผึ้งต่อยใช้ bee sting', words: `
ant|ant|มด|An ant is on your cake.|มีมดอยู่บนเค้กคุณ
honeybee|bee|ผึ้ง|Stand still, there is a bee.|ยืนนิ่ง ๆ มีผึ้งอยู่
mosquito|mosquito|ยุง|A mosquito bit me last night.|เมื่อคืนยุงกัดฉัน
spider|spider|แมงมุม|There is a spider in the bath!|มีแมงมุมในอ่างอาบน้ำ
shark|shark|ฉลาม|We saw a shark from the boat.|เราเห็นฉลามจากบนเรือ
spouting-whale|whale|วาฬ|A whale is bigger than a bus.|วาฬตัวใหญ่กว่ารถบัส
crab|crab|ปู|Fried rice with crab, please.|ขอข้าวผัดปู
turtle|turtle|เต่า|The turtle went back to the sea.|เต่ากลับลงทะเลไป` },
    { th: 'ทำจากอะไร', en: 'What is it made of?', tip: 'บอกว่าทำจากอะไรใช้ made of เช่น made of wood', words: `
wood|wood|ไม้|This table is made of wood.|โต๊ะนี้ทำจากไม้
nut-and-bolt|metal|โลหะ|The door is made of metal.|ประตูทำจากโลหะ
shopping-bags|plastic|พลาสติก|I don't need a plastic bag.|ฉันไม่เอาถุงพลาสติก
1st-place-medal|gold|ทอง|She wears a gold ring.|เธอใส่แหวนทอง
2nd-place-medal|silver|เงิน (โลหะ)|He bought a silver necklace.|เขาซื้อสร้อยเงิน
rock|stone|หิน|There is a stone in my shoe.|มีก้อนหินในรองเท้าฉัน
yarn|wool|ขนแกะ, ไหมพรม|This jumper is pure wool.|เสื้อกันหนาวตัวนี้ขนแกะแท้
t-shirt|cotton|ผ้าฝ้าย|Cotton shirts are cool in summer.|เสื้อผ้าฝ้ายใส่สบายในหน้าร้อน` },
    { th: 'อากาศวันนี้', en: 'Today\'s weather', tip: 'ถามอากาศใช้ What is the weather like today?', words: `
fog|fog|หมอก|I can't see in this fog.|หมอกแบบนี้ฉันมองไม่เห็น
cloud-with-lightning|lightning|ฟ้าแลบ, ฟ้าผ่า|The lightning scared the dog.|ฟ้าแลบทำให้หมาตกใจ
rainbow|rainbow|รุ้ง|Look, there is a rainbow!|ดูสิ มีรุ้งด้วย
wind-face|wind|ลม|The wind is strong today.|วันนี้ลมแรง
sun-with-face|warm|อบอุ่น|It is warm enough to swim.|อุ่นพอจะว่ายน้ำได้
snowflake|cool|เย็นสบาย|The evenings are cool here.|ที่นี่ตอนเย็นอากาศเย็นสบาย
droplet|wet|เปียก|My clothes are all wet.|เสื้อผ้าฉันเปียกหมด
desert|dry|แห้ง|My hair is dry now.|ผมฉันแห้งแล้ว` },
    { th: 'อาชีพรอบตัว', en: 'People at work', tip: 'ถามอาชีพใช้ What does she do? ตอบว่า She is a chef. ต้องมี a', words: `
construction-worker|builder|ช่างก่อสร้าง|The builder comes at eight.|ช่างก่อสร้างมาตอนแปดโมง
broom|cleaner|พนักงานทำความสะอาด|The cleaner has the key.|แม่บ้านมีกุญแจ
taxi|driver|คนขับรถ|Ask the driver to stop here.|บอกคนขับให้จอดตรงนี้
cook|chef|พ่อครัว, แม่ครัว|The chef made this for us.|เชฟทำจานนี้ให้เรา
singer|singer|นักร้อง|Who is your favourite singer?|นักร้องคนโปรดคุณคือใคร
performing-arts|actor|นักแสดง|That actor is very famous.|นักแสดงคนนั้นดังมาก
scissors|hairdresser|ช่างทำผม|My hairdresser is on holiday.|ช่างทำผมฉันลาพักร้อน
gear|engineer|วิศวกร|My sister is an engineer.|พี่สาวฉันเป็นวิศวกร` },
    { th: 'ที่ออฟฟิศ', en: 'At the office', tip: 'หยุดงานหนึ่งวันพูดว่า have a day off', words: `
office-building|office|สำนักงาน|Our office is on the third floor.|ออฟฟิศเราอยู่ชั้นสาม
factory|company|บริษัท|She works for a big company.|เธอทำงานบริษัทใหญ่
office-worker|boss|หัวหน้า|My boss is really nice.|หัวหน้าฉันใจดีมาก
speech-balloon|meeting|การประชุม|The meeting starts in five minutes.|อีกห้านาทีประชุมจะเริ่ม
briefcase|job|งาน (อาชีพ)|I am looking for a job.|ฉันกำลังหางาน
busts-in-silhouette|team|ทีม|We have a great team.|เรามีทีมที่ดีมาก
hot-beverage|break|พัก|Let's take a short break.|พักกันสักครู่
beach-with-umbrella|day off|วันหยุดงาน|Tomorrow is my day off.|พรุ่งนี้เป็นวันหยุดของฉัน` },
    { th: 'รูปทรงและขนาด', en: 'Shapes and sizes', tip: 'ถามความสูงใช้ How high กับสิ่งของ ใช้ How tall กับคน', words: `
red-circle|circle|วงกลม|Draw a circle here.|วาดวงกลมตรงนี้
blue-square|square|สี่เหลี่ยมจัตุรัส|Cut the paper into a square.|ตัดกระดาษเป็นสี่เหลี่ยมจัตุรัส
red-triangle|triangle|สามเหลี่ยม|The sign is a red triangle.|ป้ายเป็นรูปสามเหลี่ยมสีแดง
left-right-arrow|wide|กว้าง|The road is not very wide.|ถนนไม่ค่อยกว้าง
mountain|high|สูง (สิ่งของ)|How high is that mountain?|ภูเขาลูกนั้นสูงเท่าไร
down-arrow|low|ต่ำ|The chair is too low.|เก้าอี้เตี้ยเกินไป
diving-mask|deep|ลึก|The water is deep here.|น้ำตรงนี้ลึก
soccer-ball|round|กลม|She has a round face.|เธอหน้ากลม` },
    { th: 'ชมและติ', en: 'Good and bad things', tip: 'คำลงท้าย -ing บอกว่าสิ่งนั้นเป็นอย่างไร เช่น a boring film หนังน่าเบื่อ', words: `
red-exclamation-mark|important|สำคัญ|This paper is important.|เอกสารนี้สำคัญ
hammer-and-wrench|useful|มีประโยชน์|That is a useful app.|แอปนั้นมีประโยชน์
face-with-monocle|interesting|น่าสนใจ|Your job sounds interesting.|งานคุณฟังดูน่าสนใจ
yawning-face|boring|น่าเบื่อ|The film was so boring.|หนังน่าเบื่อมาก
star-struck|amazing|น่าทึ่ง|The view is amazing!|วิวสวยน่าทึ่งมาก
thumbs-down|terrible|แย่มาก|The traffic was terrible.|รถติดแย่มาก
wrapped-gift|special|พิเศษ|Today is a special day.|วันนี้เป็นวันพิเศษ
alien|strange|แปลก|There is a strange noise outside.|ข้างนอกมีเสียงแปลก ๆ` },
    { th: 'ปลอดภัย ดัง ทันสมัย', en: 'Safe, famous, modern', tip: 'safe เป็นคำบอกลักษณะ ส่วนความปลอดภัยใช้ safety', words: `
shield|safe|ปลอดภัย|Is it safe to walk at night?|เดินกลางคืนปลอดภัยไหม
warning|dangerous|อันตราย (บอกลักษณะ)|This road is dangerous.|ถนนเส้นนี้อันตราย
glowing-star|famous|มีชื่อเสียง|The town is famous for its food.|เมืองนี้ขึ้นชื่อเรื่องอาหาร
fire|popular|เป็นที่นิยม|This café is really popular.|ร้านกาแฟนี้คนนิยมมาก
cityscape|modern|ทันสมัย|They live in a modern flat.|เขาอยู่แฟลตสมัยใหม่
four-leaf-clover|lucky|โชคดี|You are so lucky!|คุณโชคดีจัง
loudspeaker|noisy|เสียงดัง|The hotel was a bit noisy.|โรงแรมเสียงดังไปหน่อย
couch-and-lamp|comfortable|สบาย|This bed is very comfortable.|เตียงนี้นอนสบายมาก` },
    { th: 'ยก ดึง โยน', en: 'Actions with your body', tip: 'อดีตของคำพวกนี้หลายคำเปลี่ยนรูป เช่น throw-threw, fall-fell', words: `
backpack|carry|ถือ, แบก|Let me carry that for you.|เดี๋ยวฉันถือให้
raised-fist|hold|จับ, ถือไว้|Can you hold this for a second?|ช่วยถือนี่แป๊บนึงได้ไหม
hook|pull|ดึง|Pull the door, don't push.|ดึงประตู อย่าผลัก
flying-disc|throw|ขว้าง, โยน|Throw the ball to me.|โยนบอลมาให้ฉัน
goal-net|catch|รับ, จับ|Can you catch it?|รับได้ไหม
person-climbing|climb|ปีน|Cats love to climb trees.|แมวชอบปีนต้นไม้
kangaroo|jump|กระโดด|The kids jump on the bed.|เด็ก ๆ กระโดดบนเตียง
fallen-leaf|fall|ล้ม, ตก|Be careful, don't fall.|ระวังนะ อย่าล้ม` },
    { th: 'คิด หวัง เข้าใจ', en: 'Thinking and hoping', tip: 'hope ใช้กับเรื่องที่อาจเป็นจริง เช่น I hope you like it.', words: `
crossed-fingers|hope|หวัง|I hope you like it.|หวังว่าคุณจะชอบ
folded-hands|believe|เชื่อ|I can't believe it!|ไม่อยากจะเชื่อเลย
light-bulb|understand|เข้าใจ|Sorry, I don't understand.|ขอโทษที ฉันไม่เข้าใจ
game-die|guess|เดา|Can you guess my age?|ลองเดาอายุฉันสิ
backhand-index-pointing-up|decide|ตัดสินใจ|I can't decide what to eat.|ฉันตัดสินใจไม่ได้ว่าจะกินอะไร
thought-balloon|dream|ฝัน, ความฝัน|I had a strange dream.|ฉันฝันแปลก ๆ
face-with-raised-eyebrow|mean|หมายความว่า|What do you mean?|คุณหมายความว่าอย่างไร
sad-but-relieved-face|worry|กังวล (กริยา)|You worry too much.|คุณกังวลมากเกินไป` },
    { th: 'สร้าง วาด เยี่ยม', en: 'Useful action verbs', tip: 'visit ตามด้วยสถานที่หรือคนได้เลย เช่น visit my grandma ไม่ต้องมี to', words: `
building-construction|build|สร้าง|They want to build a new school.|พวกเขาอยากสร้างโรงเรียนใหม่
crayon|draw|วาด|My son can draw cats.|ลูกชายฉันวาดแมวได้
seedling|grow|ปลูก, โต|We grow our own vegetables.|เราปลูกผักกินเอง
house-with-garden|visit|ไปเยี่ยม, ไปเที่ยว|Come and visit us soon.|มาเยี่ยมเราเร็ว ๆ นะ
airplane|travel|เดินทาง|I love to travel by train.|ฉันชอบเดินทางด้วยรถไฟ
gem-stone|collect|สะสม, เก็บ|I collect old coins.|ฉันสะสมเหรียญเก่า
see-no-evil-monkey|hide|ซ่อน|Where did you hide my present?|เอาของขวัญฉันไปซ่อนไหน
raised-hand|touch|แตะ, จับ|Please don't touch the glass.|กรุณาอย่าแตะกระจก` },
    { th: 'ที่เที่ยวในเมือง', en: 'Places to visit', tip: 'ถามเวลาเปิดใช้ What time does the museum open?', words: `
classical-building|museum|พิพิธภัณฑ์|The museum is closed on Mondays.|พิพิธภัณฑ์ปิดวันจันทร์
hindu-temple|temple|วัด|Take off your shoes at the temple.|เข้าวัดต้องถอดรองเท้า
zebra|zoo|สวนสัตว์|The kids loved the zoo.|เด็ก ๆ ชอบสวนสัตว์มาก
microphone|concert|คอนเสิร์ต|The concert was sold out.|คอนเสิร์ตบัตรหมด
castle|castle|ปราสาท|We visited an old castle.|เราไปเที่ยวปราสาทเก่า
books|library|ห้องสมุด|I study at the library.|ฉันอ่านหนังสือที่ห้องสมุด
stadium|stadium|สนามกีฬา|The stadium was full of fans.|สนามเต็มไปด้วยแฟนบอล
person-lifting-weights|gym|โรงยิม, ฟิตเนส|I go to the gym after work.|ฉันไปฟิตเนสหลังเลิกงาน` },
    { th: 'เรียนภาษา', en: 'Learning a language', tip: 'ขอให้พูดช้าลงใช้ Could you speak more slowly, please?', words: `
globe-with-meridians|language|ภาษา|Which language do you speak?|คุณพูดภาษาอะไร
input-latin-lowercase|spell|สะกด|How do you spell your name?|ชื่อคุณสะกดอย่างไร
mouth|pronounce|ออกเสียง|How do you pronounce this?|คำนี้ออกเสียงอย่างไร
left-right-arrow|translate|แปล|Can you translate this for me?|ช่วยแปลอันนี้ให้หน่อยได้ไหม
repeat-button|repeat|พูดซ้ำ, ทำซ้ำ|Could you repeat that, please?|ช่วยพูดซ้ำได้ไหม
speech-balloon|conversation|บทสนทนา|We had a nice conversation.|เราคุยกันสนุกดี
blue-book|vocabulary|คำศัพท์|I learn new vocabulary every day.|ฉันเรียนคำศัพท์ใหม่ทุกวัน
open-book|grammar|ไวยากรณ์|English grammar is not so hard.|ไวยากรณ์อังกฤษไม่ยากขนาดนั้น` },
    { th: 'ขอและตอบรับ', en: 'Asking politely', tip: 'Could you ...? สุภาพกว่า Can you ...?', words: `
person-raising-hand|could you|ช่วย ... ได้ไหม (สุภาพ)|Could you help me, please?|รบกวนช่วยหน่อยได้ไหม
hot-beverage|would you like|รับ ... ไหม (สุภาพ)|Would you like some tea?|รับชาไหม
thumbs-up|of course|แน่นอน, ได้เลย|Yes, of course you can.|ได้สิ แน่นอน
ok-hand|no problem|ไม่มีปัญหา|Sure, no problem.|ได้เลย ไม่มีปัญหา
bell|let me know|บอกฉันด้วย|Please let me know tomorrow.|พรุ่งนี้บอกฉันด้วยนะ
raised-hand|hold on|รอแป๊บ, ถือสายรอ|Please hold on a moment.|รอสักครู่นะ
right-arrow|go ahead|เชิญเลย|Sure, go ahead.|ได้ เชิญเลย
sad-but-relieved-face|I'm afraid|เกรงว่า|Sorry, I'm afraid we are closed.|ขอโทษค่ะ เกรงว่าร้านปิดแล้ว` },
    { th: 'ห่วงใยและให้กำลังใจ', en: 'Kind words', tip: 'get well soon พูดกับคนป่วย ส่วน take care ใช้บอกลาแบบห่วงใย', words: `
party-popper|have fun|ขอให้สนุก|Have fun at the party!|ขอให้สนุกกับงานเลี้ยงนะ
heart-hands|take care|ดูแลตัวเองนะ|Bye, take care!|บาย ดูแลตัวเองนะ
bouquet|get well soon|หายไว ๆ นะ|We hope you get well soon.|ขอให้หายไว ๆ นะ
clapping-hands|well done|เก่งมาก, ทำได้ดี|Well done, you passed!|เก่งมาก คุณสอบผ่านแล้ว
people-hugging|don't worry|ไม่ต้องห่วง|Please don't worry about me.|ไม่ต้องห่วงฉันนะ
sun-with-face|cheer up|ร่าเริงหน่อย|Hey, cheer up!|เฮ้ ร่าเริงหน่อยสิ
musical-notes|sounds good|ฟังดูดี, เอาสิ|Friday sounds good to me.|วันศุกร์ก็ดีนะ
crossed-fingers|fingers crossed|ขอให้สำเร็จ, ลุ้นอยู่|My exam is tomorrow, fingers crossed!|พรุ่งนี้ฉันสอบ ลุ้นอยู่เลย` },
    { th: 'ใช้กริยาพื้นฐาน', en: 'Everyday verbs', tip: 'let ตามด้วยคนแล้วตามด้วยกริยาเดิม เช่น Let me help.', words: `
open-hands|let|ให้, ปล่อยให้|Let me help you.|ให้ฉันช่วยนะ
bed|lie|นอนราบ, โกหก|Lie down for a minute.|นอนพักสักครู่
thinking-face|seem|ดูเหมือน|You seem tired.|คุณดูเหนื่อย ๆ
heart-hands|feel|รู้สึก|How do you feel?|คุณรู้สึกอย่างไร
magnifying-glass-tilted-left|check|ตรวจ, เช็ก|Check your bag again.|เช็กกระเป๋าอีกรอบ
bubbles|happen|เกิดขึ้น|How did it happen?|มันเกิดขึ้นได้อย่างไร
plus|add|เติม, เพิ่ม|Add some salt.|เติมเกลือหน่อย
beaming-face-with-smiling-eyes|enjoy|เพลิดเพลิน|Enjoy your meal!|ทานให้อร่อยนะ` },
    { th: 'เปิดปิดและจัดการ', en: 'Handling things', tip: 'drop ใช้ได้ทั้งของตกจากมือและแวะส่งของ', words: `
droplet|fill|เติมให้เต็ม|Fill the glass with water.|เติมน้ำให้เต็มแก้ว
fallen-leaf|drop|ทำตก|Don't drop my phone!|อย่าทำโทรศัพท์ฉันตก
elevator|raise|ยกขึ้น, เพิ่ม|Raise your hand.|ยกมือขึ้น
wrapped-gift|wrap|ห่อ|Can you wrap this, please?|ช่วยห่ออันนี้หน่อย
shaking-face|shake|เขย่า|Shake the bottle first.|เขย่าขวดก่อน
chains|tie up|มัด, ผูก|Tie up your hair.|มัดผมหน่อย
hammer|hit|ตี, ชน|The ball hit my head.|บอลโดนหัวฉัน
wheel|roll|กลิ้ง, ม้วน|Roll the ball to him.|กลิ้งบอลไปให้เขา` },
    { th: 'ใช้หัวคิด', en: 'Using your head', tip: 'remind คือเตือนให้คนอื่นจำ ส่วน remember คือจำได้เอง', words: `
bell|remind|เตือนความจำ|Remind me to call Dad.|เตือนฉันให้โทรหาพ่อด้วย
rainbow|imagine|จินตนาการ|Imagine you are on a beach.|ลองนึกว่าคุณอยู่ที่ชายหาด
face-with-monocle|consider|พิจารณา|We should consider the price.|เราควรดูเรื่องราคาด้วย
crystal-ball|expect|คาดหวัง, คาดว่า|I expect him at noon.|ฉันคาดว่าเขาจะมาตอนเที่ยง
star|wish|ปรารถนา|Make a wish!|ขอพรสิ
eyes|recognise|จำได้, รู้จัก|I didn't recognise you!|ฉันจำคุณไม่ได้เลย
abacus|count|นับ|Count to ten.|นับถึงสิบ
pushpin|matter|สำคัญ|It doesn't matter.|ไม่เป็นไรหรอก` },
    { th: 'พูดและตอบ', en: 'More talking words', tip: 'discuss ตามด้วยเรื่องได้เลย ไม่ต้องมี about', words: `
speech-balloon|discuss|พูดคุยหารือ|Let's discuss it later.|ไว้คุยกันทีหลัง
megaphone|shout|ตะโกน|Don't shout at me.|อย่าตะโกนใส่ฉัน
shushing-face|whisper|กระซิบ|Why do you whisper?|กระซิบทำไม
face-with-tears-of-joy|joke|เรื่องตลก|It was just a joke.|แค่ล้อเล่นน่ะ
memo|describe|บรรยาย|Can you describe the man?|ช่วยบรรยายลักษณะชายคนนั้นหน่อย
ok-hand|accept|ยอมรับ, รับ|Do you accept cards?|รับบัตรไหม
hand-with-fingers-splayed|refuse|ปฏิเสธ|I refuse to pay that.|ฉันไม่ยอมจ่ายแบบนั้น
folded-hands|pray|สวดมนต์, ภาวนา|We pray before we eat.|เราสวดมนต์ก่อนกินข้าว` },
    { th: 'ความคิดเห็น', en: 'Facts and opinions', tip: 'In my opinion ใช้เกริ่นก่อนบอกความเห็น', words: `
thought-balloon|opinion|ความเห็น|In my opinion, it is too long.|ฉันว่ามันยาวไป
information|fact|ข้อเท็จจริง|Is that a fact?|นั่นเรื่องจริงเหรอ
books|information|ข้อมูล|I need more information.|ฉันต้องการข้อมูลเพิ่ม
label|example|ตัวอย่าง|Can you give me an example?|ยกตัวอย่างให้หน่อยได้ไหม
balance-scale|truth|ความจริง|Tell me the truth.|บอกความจริงมา
bullseye|point of view|มุมมอง|What is your point of view?|คุณมองเรื่องนี้อย่างไร
puzzle-piece|difference|ความแตกต่าง|What is the difference?|ต่างกันอย่างไร
hundred-points|sure|แน่ใจ|Are you sure?|แน่ใจนะ` },
    { th: 'เวลาและช่วงชีวิต', en: 'Time words', tip: 'ago ใช้กับอดีต วางหลังเวลา เช่น two days ago', words: `
calendar|date of birth|วันเกิด (ในแบบฟอร์ม)|What is your date of birth?|คุณเกิดวันที่เท่าไร
hourglass-done|ago|ที่แล้ว, มาแล้ว|I met her two years ago.|ฉันเจอเธอเมื่อสองปีก่อน
old-man|age|อายุ|We are the same age.|เราอายุเท่ากัน
hourglass-not-done|during|ในระหว่าง|Don't talk during the film.|อย่าคุยตอนหนังฉาย
chart-increasing|since|ตั้งแต่|I have lived here since May.|ฉันอยู่ที่นี่ตั้งแต่พฤษภาคม
high-voltage|suddenly|ทันใดนั้น|Suddenly, the lights went out.|จู่ ๆ ไฟก็ดับ
snail|slowly|อย่างช้า ๆ|Please speak slowly.|กรุณาพูดช้า ๆ
dashing-away|quickly|อย่างรวดเร็ว|He ate quickly.|เขากินเร็วมาก` },
    { th: 'ตรงไหนของสิ่งของ', en: 'Which part?', tip: 'at the top คือด้านบนสุด at the bottom คือด้านล่างสุด', words: `
mountain|top|ด้านบน, ยอด|We walked to the top.|เราเดินขึ้นไปถึงยอด
down-arrow|bottom|ด้านล่าง|Sign at the bottom.|เซ็นด้านล่าง
left-right-arrow|side|ด้าน, ข้าง|Which side of the bed?|นอนฝั่งไหนของเตียง
bullseye|middle|ตรงกลาง|She sat in the middle.|เธอนั่งตรงกลาง
straight-ruler|edge|ขอบ|Stay away from the edge.|อย่าเข้าใกล้ขอบ
chequered-flag|end|ปลาย, จบ|Turn at the end of the road.|เลี้ยวตรงสุดถนน
umbrella-on-ground|below|ข้างล่าง|The shop is below our flat.|ร้านอยู่ใต้ห้องเรา
seat|against|พิงกับ, ต่อต้าน|Put the chair against the wall.|วางเก้าอี้ชิดผนัง` },
    { th: 'ทิศทั้งสี่', en: 'North, south, east, west', tip: 'the north of Thailand คือภาคเหนือของไทย', words: `
compass|north|ทิศเหนือ|It is colder in the north.|ภาคเหนือหนาวกว่า
palm-tree|south|ทิศใต้|The south has great beaches.|ภาคใต้มีหาดสวย
sunrise|east|ทิศตะวันออก|The sun rises in the east.|ดวงอาทิตย์ขึ้นทางตะวันออก
sunset|west|ทิศตะวันตก|The wind is from the west.|ลมมาจากทางตะวันตก
world-map|area|พื้นที่, ย่าน|Is this a safe area?|ย่านนี้ปลอดภัยไหม
right-arrow|direction|ทิศทาง|We are going in the wrong direction.|เราไปผิดทาง
hut|local|ในท้องถิ่น|Try the local food.|ลองอาหารท้องถิ่นดูสิ
globe-with-meridians|foreign|ต่างประเทศ|I like foreign films.|ฉันชอบหนังต่างประเทศ` },
    { th: 'รายละเอียดการนับ', en: 'Amounts and measures', tip: 'a pair ใช้กับของที่มาเป็นคู่ เช่น a pair of socks', words: `
socks|pair|คู่|I bought a pair of socks.|ฉันซื้อถุงเท้าหนึ่งคู่
baguette-bread|slice|แผ่น, ชิ้นบาง|One slice of bread, please.|ขอขนมปังหนึ่งแผ่น
shortcake|piece|ชิ้น|Have a piece of cake.|กินเค้กสักชิ้นสิ
repeat-button|twice|สองครั้ง|I called you twice.|ฉันโทรหาคุณสองรอบ
last-quarter-moon|quarter|หนึ่งในสี่, สิบห้านาที|It is a quarter past nine.|เก้าโมงสิบห้า
multiply|double|สองเท่า|Can I have a double burger?|ขอเบอร์เกอร์สองชั้น
pinching-hand|a few|สองสามอัน|I have a few questions.|ฉันมีคำถามสองสามข้อ
empty-nest|none|ไม่มีเลย|None of us can drive.|พวกเราไม่มีใครขับรถเป็น` },
    { th: 'คนในครอบครัวขยาย', en: 'Bigger family', tip: 'grandparents คือปู่ย่าตายายรวมกัน', words: `
older-person|grandparents|ปู่ย่าตายาย|My grandparents live with us.|ปู่ย่าอยู่กับเรา
girl|niece|หลานสาว (ลูกพี่น้อง)|My niece is so sweet.|หลานสาวฉันน่ารักมาก
old-woman|elderly|สูงอายุ|Give your seat to elderly people.|ลุกให้ผู้สูงอายุนั่ง
baby-bottle|newborn|ทารกแรกเกิด|A newborn baby sleeps a lot.|ทารกแรกเกิดนอนเยอะ
ring|couple|คู่รัก|They are a lovely couple.|เขาเป็นคู่ที่น่ารัก
child|teenager|วัยรุ่น|My son is a teenager now.|ลูกชายฉันเป็นวัยรุ่นแล้ว
bust-in-silhouette|adult|ผู้ใหญ่|Two adult tickets, please.|ขอตั๋วผู้ใหญ่สองใบ
handshake|partner|คู่ชีวิต, คู่หู|Bring your partner.|พาแฟนมาด้วยนะ` },
    { th: 'ตัวฉันและคนอื่น', en: 'Personal details', tip: 'full name คือชื่อเต็ม surname คือนามสกุล', words: `
identification-card|surname|นามสกุล|How do you spell your surname?|นามสกุลคุณสะกดอย่างไร
house|address|ที่อยู่|What is your address?|ที่อยู่คุณคืออะไร
mens-room|male|เพศชาย|A male nurse helped me.|พยาบาลชายช่วยฉัน
womens-room|female|เพศหญิง|Is your cat female?|แมวคุณตัวเมียไหม
ring|single|โสด, เดี่ยว|Are you single?|คุณโสดไหม
briefcase|occupation|อาชีพ|Please write your occupation.|กรุณากรอกอาชีพ
speech-balloon|nationality|สัญชาติ|My nationality is Thai.|ฉันสัญชาติไทย
office-building|business|ธุรกิจ|I have my own business.|ฉันมีธุรกิจของตัวเอง` },
    { th: 'ของในห้องนอน', en: 'In the bedroom', tip: 'make the bed คือปูที่นอน', words: `
bed|blanket|ผ้าห่ม|Can I have a blanket?|ขอผ้าห่มหน่อย
sleeping-face|pillow|หมอน|I need a softer pillow.|ฉันอยากได้หมอนนุ่มกว่านี้
file-cabinet|drawer|ลิ้นชัก|It is in the top drawer.|อยู่ในลิ้นชักบนสุด
door|wardrobe|ตู้เสื้อผ้า|My wardrobe is full.|ตู้เสื้อผ้าฉันเต็ม
books|shelf|ชั้นวาง|Put it back on the shelf.|เอาวางคืนบนชั้น
light-bulb|lamp|โคมไฟ|Turn on the lamp.|เปิดโคมไฟหน่อย
window|curtain|ผ้าม่าน|Close the curtain, please.|ปิดม่านหน่อย
wind-chime|fan|พัดลม, แฟนคลับ|The fan is broken.|พัดลมเสีย` },
    { th: 'ของในห้องน้ำ', en: 'In the bathroom', tip: 'have a bath คืออาบน้ำในอ่าง have a shower คืออาบฝักบัว', words: `
bathtub|bath|อ่างอาบน้ำ, การอาบน้ำ|I had a hot bath.|ฉันแช่น้ำอุ่น
toothbrush|toothbrush|แปรงสีฟัน|I forgot my toothbrush.|ฉันลืมแปรงสีฟัน
tooth|toothpaste|ยาสีฟัน|We need toothpaste.|ยาสีฟันหมดแล้ว
roll-of-paper|toilet paper|กระดาษชำระ|There is no toilet paper.|ไม่มีกระดาษชำระ
scarf|towel|ผ้าเช็ดตัว|Can I have a clean towel?|ขอผ้าเช็ดตัวสะอาดหน่อย
razor|razor|มีดโกน|Whose razor is this?|มีดโกนนี้ของใคร
sponge|sponge|ฟองน้ำ|Use a wet sponge.|ใช้ฟองน้ำเปียก
toilet|flush|กดชักโครก|Don't forget to flush.|อย่าลืมกดชักโครก` },
    { th: 'ซักผ้าและเก็บบ้าน', en: 'Cleaning tools', tip: 'vacuum ใช้เป็นกริยาได้ แปลว่าดูดฝุ่น', words: `
bucket|bucket|ถังน้ำ|Fill the bucket with water.|เติมน้ำใส่ถัง
broom|broom|ไม้กวาด|Where is the broom?|ไม้กวาดอยู่ไหน
socks|washing machine|เครื่องซักผ้า|The washing machine is broken.|เครื่องซักผ้าเสีย
dashing-away|vacuum|ดูดฝุ่น|I vacuum on Saturdays.|ฉันดูดฝุ่นทุกวันเสาร์
high-voltage|iron|เตารีด, รีดผ้า|Can you iron my shirt?|รีดเสื้อให้หน่อยได้ไหม
wastebasket|garbage|ขยะ|Take out the garbage.|เอาขยะไปทิ้ง
file-folder|tidy|เป็นระเบียบ, เก็บกวาด|Her room is always tidy.|ห้องเธอเป็นระเบียบเสมอ
confounded-face|mess|ความรก|What a mess!|รกอะไรอย่างนี้` },
    { th: 'เครื่องมือช่าง', en: 'Tools and fixing', tip: 'nail ใช้กับ hammer ส่วน screw ใช้กับ screwdriver', words: `
toolbox|tool|เครื่องมือ|I need the right tool.|ฉันต้องใช้เครื่องมือที่ถูกต้อง
hammer|hammer|ค้อน|Pass me the hammer.|ส่งค้อนให้หน่อย
nut-and-bolt|screw|สกรู, นอต|One screw is missing.|นอตหายไปหนึ่งตัว
knot|rope|เชือก|Hold the rope.|จับเชือกไว้
scissors|scissors|กรรไกร|Can I use your scissors?|ขอยืมกรรไกรหน่อย
paintbrush|paint|ทาสี, สี|We will paint it white.|เราจะทาสีขาว
ladder|ladder|บันไดพาด|Hold the ladder for me.|ช่วยจับบันไดให้หน่อย
axe|cut down|ตัดโค่น|They cut down the old tree.|เขาตัดต้นไม้เก่าทิ้ง` },
    { th: 'อุปกรณ์อิเล็กทรอนิกส์', en: 'Gadgets', tip: 'charge the battery คือชาร์จแบต', words: `
laptop|laptop|โน้ตบุ๊ก|My laptop is very slow.|โน้ตบุ๊กฉันช้ามาก
keyboard|keyboard|แป้นพิมพ์|This keyboard is loud.|แป้นพิมพ์นี้เสียงดัง
printer|printer|เครื่องพิมพ์|The printer is out of ink.|เครื่องพิมพ์หมึกหมด
headphone|headphones|หูฟัง|I can't find my headphones.|ฉันหาหูฟังไม่เจอ
speaker-high-volume|speaker|ลำโพง, ผู้พูด|Turn the speaker down.|เบาลำโพงหน่อย
radio|radio|วิทยุ|I heard it on the radio.|ฉันได้ยินจากวิทยุ
electric-plug|electric|ใช้ไฟฟ้า|She drives an electric car.|เธอขับรถไฟฟ้า
control-knobs|button|ปุ่ม, กระดุม|Press the red button.|กดปุ่มแดง` },
    { th: 'ใช้อินเทอร์เน็ต', en: 'On the internet', tip: 'click on แล้วตามด้วยสิ่งที่กด เช่น click on the link', words: `
globe-with-meridians|internet|อินเทอร์เน็ต|The internet is down.|อินเทอร์เน็ตล่ม
link|link|ลิงก์|I will send you the link.|เดี๋ยวฉันส่งลิงก์ให้
computer-mouse|click|คลิก|Click here to start.|คลิกตรงนี้เพื่อเริ่ม
speech-balloon|chat|แชต, คุยเล่น|We chat every day.|เราแชตกันทุกวัน
open-file-folder|file|ไฟล์, แฟ้ม|I can't open this file.|ฉันเปิดไฟล์นี้ไม่ได้
bust-in-silhouette|user|ผู้ใช้|Enter your user name.|ใส่ชื่อผู้ใช้
technologist|blog|บล็อก|She writes a food blog.|เธอเขียนบล็อกอาหาร
antenna-bars|connection|การเชื่อมต่อ|My connection is very slow.|เน็ตฉันช้ามาก` },
    { th: 'ดูหนังฟังเพลง', en: 'Entertainment', tip: 'on stage คือบนเวที', words: `
film-projector|movie|หนัง|Let's watch a movie.|ดูหนังกันเถอะ
guitar|band|วงดนตรี|My brother is in a band.|พี่ชายฉันอยู่วงดนตรี
drum|drum|กลอง|He plays the drum.|เขาตีกลอง
musical-keyboard|piano|เปียโน|She plays the piano.|เธอเล่นเปียโน
newspaper|magazine|นิตยสาร|I read it in a magazine.|ฉันอ่านเจอในนิตยสาร
rolled-up-newspaper|newspaper|หนังสือพิมพ์|Dad reads the newspaper.|พ่ออ่านหนังสือพิมพ์
clown-face|cartoon|การ์ตูน|This cartoon is for kids.|การ์ตูนเรื่องนี้สำหรับเด็ก
performing-arts|theatre|โรงละคร|We went to the theatre.|เราไปดูละครเวที` },
    { th: 'เล่นกีฬา', en: 'Sport', tip: 'ใช้ play กับกีฬาที่มีบอล ใช้ go กับ -ing เช่น go swimming', words: `
tennis|tennis|เทนนิส|Do you play tennis?|คุณเล่นเทนนิสไหม
badminton|badminton|แบดมินตัน|We play badminton at the park.|เราตีแบดที่สวน
person-running|race|การแข่งวิ่ง|Who won the race?|ใครชนะการแข่ง
running-shirt|player|ผู้เล่น|He is the best player.|เขาเป็นผู้เล่นที่เก่งที่สุด
stopwatch|coach|โค้ช|Our coach is strict.|โค้ชเราเข้มงวด
stadium|match|การแข่งขัน|The match was exciting.|การแข่งสนุกมาก
goal-net|score|ทำคะแนน, คะแนน|What is the score?|คะแนนเท่าไรแล้ว
skateboard|exciting|น่าตื่นเต้น|That was so exciting!|ตื่นเต้นสุด ๆ` },
    { th: 'ขึ้นรถลงเรือ', en: 'On the move', tip: 'miss the train คือตกรถไฟ', words: `
railway-track|railway|ทางรถไฟ|The railway is very old.|ทางรถไฟสายนี้เก่ามาก
alarm-clock|miss|พลาด, คิดถึง|I don't want to miss the train.|ฉันไม่อยากตกรถไฟ
passenger-ship|passenger|ผู้โดยสาร|Every passenger must wear a belt.|ผู้โดยสารทุกคนต้องคาดเข็มขัด
wheel|wheel|ล้อ, พวงมาลัย|The wheel came off.|ล้อหลุดออกมา
seat|seat belt|เข็มขัดนิรภัย|Put on your seat belt.|คาดเข็มขัดด้วย
motorway|highway|ทางหลวง|Take the highway, it is faster.|ใช้ทางหลวงดีกว่า เร็วกว่า
bus-stop|get off|ลงรถ|Where do I get off?|ฉันต้องลงตรงไหน
collision|crash|ชนกัน|There was a car crash.|มีรถชนกัน` },
    { th: 'แผนเที่ยว', en: 'Holiday words', tip: 'go on holiday คือไปเที่ยวพักผ่อน', words: `
beach-with-umbrella|vacation|วันหยุดพักผ่อน|We are on vacation.|เรากำลังพักร้อน
camera-with-flash|tourist|นักท่องเที่ยว|The town is full of tourist shops.|เมืองนี้เต็มไปด้วยร้านสำหรับนักท่องเที่ยว
tent|tent|เต็นท์|The tent is easy to set up.|เต็นท์นี้กางง่าย
world-map|tour|ทัวร์|We took a boat tour.|เราไปทัวร์ทางเรือ
ticket|book a room|จองห้อง|I want to book a room.|ฉันอยากจองห้อง
fishing-pole|lake|ทะเลสาบ|We swam in the lake.|เราว่ายน้ำในทะเลสาบ
sunglasses|sunglasses|แว่นกันแดด|Don't forget your sunglasses.|อย่าลืมแว่นกันแดด
lotion-bottle|sunscreen|ครีมกันแดด|Put on some sunscreen.|ทาครีมกันแดดหน่อย` },
    { th: 'ภูเขาและทะเล', en: 'Land and sea', tip: 'hill คือเนินเขา เล็กกว่า mountain', words: `
mount-fuji|hill|เนินเขา|The house is on a hill.|บ้านอยู่บนเนินเขา
beach-with-umbrella|sand|ทราย|There is sand in my shoes.|มีทรายในรองเท้าฉัน
water-wave|ocean|มหาสมุทร|The ocean is very deep.|มหาสมุทรลึกมาก
rock|rock|ก้อนหิน|He sat on a rock.|เขานั่งบนก้อนหิน
national-park|valley|หุบเขา|The valley is green.|หุบเขาเขียวขจี
fountain|waterfall|น้ำตก|The waterfall is amazing.|น้ำตกสวยมาก
milky-way|nature|ธรรมชาติ|I love being in nature.|ฉันชอบอยู่กับธรรมชาติ
fog|air|อากาศ|The air is fresh here.|อากาศที่นี่สดชื่น` },
    { th: 'พืชและแมลง', en: 'Plants and bugs', tip: 'plant เป็นทั้งต้นไม้และกริยาที่แปลว่าปลูก', words: `
seedling|seed|เมล็ด|Plant the seed in the pot.|ปลูกเมล็ดลงในกระถาง
rose|rose|กุหลาบ|He gave me a red rose.|เขาให้กุหลาบแดงฉัน
evergreen-tree|branch|กิ่งไม้, สาขา|A bird is on that branch.|มีนกอยู่บนกิ่งนั้น
beetle|insect|แมลง|I hate every kind of insect.|ฉันเกลียดแมลงทุกชนิด
cockroach|cockroach|แมลงสาบ|There is a cockroach in the kitchen!|มีแมลงสาบในครัว
worm|worm|หนอน, ไส้เดือน|There is a worm in the apple.|มีหนอนในแอปเปิล
bird|wing|ปีก|The bird has a broken wing.|นกตัวนี้ปีกหัก
nest-with-eggs|nest|รัง|There is a nest in the tree.|มีรังนกบนต้นไม้` },
    { th: 'สัตว์ป่า', en: 'Wild animals', tip: 'ถ้าเจอสัตว์ป่าอย่าให้อาหาร Do not feed the animals.', words: `
giraffe|giraffe|ยีราฟ|The giraffe has a long neck.|ยีราฟคอยาว
crocodile|crocodile|จระเข้|A crocodile lives in this river.|มีจระเข้อยู่ในแม่น้ำนี้
panda|panda|แพนด้า|The panda eats all day.|แพนด้ากินทั้งวัน
penguin|penguin|เพนกวิน|A penguin can't fly.|เพนกวินบินไม่ได้
wolf|wolf|หมาป่า|I heard a wolf at night.|กลางคืนฉันได้ยินเสียงหมาป่า
fox|fox|จิ้งจอก|A fox ran across the road.|จิ้งจอกวิ่งข้ามถนน
owl|owl|นกฮูก|The owl hunts at night.|นกฮูกออกล่าตอนกลางคืน
dolphin|dolphin|โลมา|We saw a dolphin near the boat.|เราเห็นโลมาใกล้เรือ` },
    { th: 'เนื้อและอาหารทะเล', en: 'Meat and seafood', tip: 'beef คือเนื้อวัว pork คือเนื้อหมู', words: `
cut-of-meat|beef|เนื้อวัว|I don't eat beef.|ฉันไม่กินเนื้อวัว
bacon|pork|เนื้อหมู|Is there pork in this?|อันนี้มีหมูไหม
shrimp|shrimp|กุ้ง|The shrimp is fresh.|กุ้งสดมาก
lobster|seafood|อาหารทะเล|I am allergic to seafood.|ฉันแพ้อาหารทะเล
hot-dog|sausage|ไส้กรอก|One sausage, please.|ขอไส้กรอกหนึ่งชิ้น
squid|squid|ปลาหมึก|I love grilled squid.|ฉันชอบปลาหมึกย่าง
turkey|turkey|ไก่งวง|We eat turkey at Christmas.|เรากินไก่งวงตอนคริสต์มาส
ram|lamb|เนื้อแกะ|The lamb is really good here.|เนื้อแกะที่นี่อร่อยจริง ๆ` },
    { th: 'เครื่องปรุงและของแห้ง', en: 'Cooking basics', tip: 'oil, flour, honey นับไม่ได้ ใช้ some นำหน้า', words: `
olive|oil|น้ำมัน|Use less oil.|ใช้น้ำมันน้อยลง
sheaf-of-rice|flour|แป้ง|We need two cups of flour.|เราต้องใช้แป้งสองถ้วย
honey-pot|honey|น้ำผึ้ง|Tea with honey, please.|ขอชาใส่น้ำผึ้ง
hot-pepper|chilli|พริก|How much chilli do you want?|เอาพริกแค่ไหน
canned-food|tin|กระป๋อง|Open a tin of fish.|เปิดปลากระป๋อง
pancakes|pancake|แพนเค้ก|I made one big pancake.|ฉันทำแพนเค้กอันใหญ่
spaghetti|pasta|พาสต้า|Do you want rice or pasta?|เอาข้าวหรือพาสต้า
jar|jam|แยม|Toast with jam, please.|ขอขนมปังปิ้งทาแยม` },
    { th: 'เฉลิมฉลอง', en: 'Celebrations', tip: 'Merry Christmas! และ Happy New Year! คือคำอวยพร', words: `
christmas-tree|christmas|คริสต์มาส|Merry Christmas, everyone!|สุขสันต์วันคริสต์มาส
fireworks|festival|เทศกาล|The festival starts tonight.|เทศกาลเริ่มคืนนี้
wrapped-gift|gift|ของขวัญ|This gift is from all of us.|ของขวัญนี้จากพวกเราทุกคน
partying-face|birthday party|งานวันเกิด|Come to my birthday party.|มางานวันเกิดฉันนะ
balloon|balloon|ลูกโป่ง|The balloon flew away.|ลูกโป่งลอยหายไป
clinking-glasses|cheers|ชนแก้ว, ไชโย|Cheers, everybody!|ชนแก้วทุกคน
confetti-ball|event|งาน, เหตุการณ์|It is a big event.|เป็นงานใหญ่
exploding-head|surprise|เรื่องประหลาดใจ|What a nice surprise!|เซอร์ไพรส์จริง ๆ` },
    { th: 'ร่างกายและอาการ', en: 'Body and symptoms', tip: 'have a cough, have a cold ต้องมี a', words: `
sneezing-face|cough|ไอ|I have a bad cough.|ฉันไอหนักมาก
face-with-medical-mask|mask|หน้ากาก|Please wear a mask.|กรุณาใส่หน้ากาก
drop-of-blood|blood|เลือด|Is that blood?|นั่นเลือดเหรอ
adhesive-bandage|bandage|ผ้าพันแผล|You need a bandage.|คุณต้องพันแผล
stethoscope|chest|หน้าอก|My chest hurts.|ฉันเจ็บหน้าอก
face-with-head-bandage|broken|หัก, พัง|I have a broken arm.|แขนฉันหัก
sleepy-face|stomach|ท้อง|My stomach feels full.|ฉันอิ่มท้องแล้ว
syringe|injection|การฉีดยา|The injection didn't hurt.|ฉีดยาไม่เจ็บเลย` },
    { th: 'ความรู้สึกเพิ่มเติม', en: 'More feelings', tip: 'be afraid of แล้วตามด้วยสิ่งที่กลัว', words: `
fearful-face|afraid|กลัว|Don't be afraid.|ไม่ต้องกลัว
smiling-face-with-smiling-eyes|glad|ดีใจ|I am glad you came.|ฉันดีใจที่คุณมา
pouting-face|mad|โกรธ, บ้า|Are you mad at me?|โกรธฉันเหรอ
loudly-crying-face|upset|เสียใจ, ไม่สบายใจ|She is upset about the test.|เธอเสียใจเรื่องสอบ
hushed-face|shocked|ตกใจ|I was shocked by the news.|ฉันตกใจกับข่าวนี้
red-heart|fall in love|ตกหลุมรัก|You will fall in love with it.|คุณจะหลงรักมัน
smiling-face-with-hearts|crush|คนที่แอบชอบ|He is my crush.|เขาคือคนที่ฉันแอบชอบ
face-with-rolling-eyes|hate|เกลียด|I hate waiting.|ฉันเกลียดการรอ` },
    { th: 'นิสัยที่ดีและไม่ดี', en: 'What people are like', tip: 'ชมคนว่าใจดีมากใช้ That is so kind of you.', words: `
sparkles|lovely|น่ารัก, งดงาม|You have a lovely home.|บ้านคุณน่าอยู่มาก
thinking-face|smart|ฉลาด|Your daughter is smart.|ลูกสาวคุณฉลาด
melting-face|silly|งี่เง่า, บ๊อง|Don't be silly!|อย่าบ๊องน่า
exploding-head|crazy|บ้า, เพี้ยน|That is a crazy idea.|ความคิดนั้นบ้ามาก
eagle|careful|ระมัดระวัง|Be careful with that.|ระวังอันนั้นด้วย
dango|sweet-natured|จิตใจอ่อนโยน|He is a sweet-natured boy.|เขาเป็นเด็กจิตใจอ่อนโยน
ninja|strict|เข้มงวด|My teacher is very strict.|ครูฉันเข้มงวดมาก
clown-face|naughty|ซน|Your son is so naughty.|ลูกชายคุณซนจัง` },
    { th: 'ง่ายหรือยาก', en: 'Easy or hard', tip: 'hard แปลได้ทั้ง ยาก และ แข็ง', words: `
brick|hard|ยาก, แข็ง|The exam was really hard.|ข้อสอบยากมาก
feather|simple|เรียบง่าย|It is very simple.|มันง่ายนิดเดียว
check-mark-button|possible|เป็นไปได้|Is it possible to change it?|เปลี่ยนได้ไหม
ok-hand|correct|ถูกต้อง|That is correct.|ถูกต้องแล้ว
magnifying-glass-tilted-right|clear|ชัดเจน, ใส|Is that clear?|ชัดเจนไหม
sparkle|fantastic|ยอดเยี่ยม|You look fantastic!|คุณดูดีมาก
thumbs-down|awful|แย่มาก|The food was awful.|อาหารแย่มาก
fire|worst|แย่ที่สุด|This is the worst day.|วันนี้เป็นวันที่แย่ที่สุด` },
    { th: 'ประเภทและแบบ', en: 'Kinds of things', tip: 'enormous ใหญ่กว่า large', words: `
elephant|large|ขนาดใหญ่|A large pizza, please.|ขอพิซซ่าถาดใหญ่
busts-in-silhouette|private|ส่วนตัว|This is a private beach.|นี่หาดส่วนตัว
globe-showing-asia-australia|public|สาธารณะ|Is there a public toilet?|มีห้องน้ำสาธารณะไหม
trophy|main|หลัก|Where is the main door?|ประตูหลักอยู่ไหน
house|normal|ปกติ|That is normal.|เรื่องปกติ
sunflower|natural|ธรรมชาติ|It is all natural.|ทำจากธรรมชาติล้วน ๆ
soap|usual|ตามปกติ|I will have my usual coffee.|ฉันขอกาแฟแบบเดิม
locked|closed|ปิดแล้ว|Sorry, we are closed.|ขอโทษค่ะ ร้านปิดแล้ว` },
    { th: 'ซื้อขาย', en: 'Buying and selling', tip: 'sell คือขาย อดีตคือ sold', words: `
money-with-wings|sell|ขาย|Do you sell stamps?|มีแสตมป์ขายไหม
department-store|store|ร้านค้า|The store opens at ten.|ร้านเปิดสิบโมง
label|cost|ราคา, มีราคา|How much does it cost?|ราคาเท่าไร
shopping-cart|shopping|การซื้อของ|I hate shopping.|ฉันเกลียดการซื้อของ
coin|coin|เหรียญ|I need a ten baht coin.|ฉันต้องการเหรียญสิบ
bank|cash machine|ตู้กดเงิน|Is there a cash machine near here?|แถวนี้มีตู้กดเงินไหม
busts-in-silhouette|customer|ลูกค้า|The customer is always right.|ลูกค้าถูกเสมอ
gem-stone|jewellery|เครื่องประดับ|She sells jewellery.|เธอขายเครื่องประดับ` },
    { th: 'คนในร้านและบริการ', en: 'People who help us', tip: 'ถามพนักงานได้ว่า Do you work here?', words: `
convenience-store|shop assistant|พนักงานขาย|Ask the shop assistant.|ถามพนักงานขายดู
crown|manager|ผู้จัดการ|Can I speak to the manager?|ขอคุยกับผู้จัดการ
saluting-face|security guard|รปภ.|The security guard has a key.|รปภ. มีกุญแจ
bread|baker|คนทำขนมปัง|The baker starts at four.|คนทำขนมปังเริ่มงานตีสี่
lab-coat|pharmacist|เภสัชกร|Ask the pharmacist about it.|ถามเภสัชกรดู
pen|writer|นักเขียน|She is a famous writer.|เธอเป็นนักเขียนชื่อดัง
judge|lawyer|ทนายความ|I need a lawyer.|ฉันต้องหาทนาย
military-helmet|soldier|ทหาร|His father was a soldier.|พ่อเขาเคยเป็นทหาร` },
    { th: 'สำนักงานและเงินเดือน', en: 'Office basics', tip: 'สมัครงานใช้ apply for งานพาร์ตไทม์ใช้ part-time job', words: `
hourglass-not-done|part-time|ไม่เต็มเวลา|I have a part-time job.|ฉันทำงานพาร์ตไทม์
construction-worker|worker|คนงาน|Each worker gets a break.|คนงานทุกคนได้พัก
desktop-computer|secretary|เลขานุการ|My secretary will call you.|เลขาฉันจะโทรหาคุณ
wrench|handle|รับมือ, จัดการ|I can handle it.|ฉันจัดการได้
card-index|business card|นามบัตร|Here is my business card.|นี่นามบัตรผม
printer|print|พิมพ์ออกมา|Please print two copies.|พิมพ์สองชุดนะ
page-facing-up|copy|สำเนา, คัดลอก|Can you copy this for me?|ถ่ายสำเนานี้ให้หน่อย
bookmark|diary|สมุดบันทึก|Let me check my diary.|ขอดูสมุดนัดก่อน` },
    { th: 'โรงเรียนและการเรียน', en: 'School life', tip: 'skip a class คือโดดเรียน', words: `
school|primary school|โรงเรียนประถม|My son is in primary school.|ลูกชายฉันเรียนประถม
hundred-points|mark|คะแนน, ทำเครื่องหมาย|I got a good mark.|ฉันได้คะแนนดี
books|textbook|ตำราเรียน|Open your textbook.|เปิดหนังสือเรียน
speaking-head|speech|สุนทรพจน์|He gave a short speech.|เขากล่าวสุนทรพจน์สั้น ๆ
teacher|teach|สอน|She can teach you.|เธอสอนคุณได้
page-with-curl|topic|หัวข้อ|What is the topic today?|วันนี้หัวข้ออะไร
busts-in-silhouette|classmate|เพื่อนร่วมชั้น|He was my classmate.|เขาเคยเป็นเพื่อนร่วมชั้นฉัน
graduation-cap|university|มหาวิทยาลัย|She studies at university.|เธอเรียนมหาวิทยาลัย` },
    { th: 'วิธีและระดับ', en: 'How it is done', tip: 'คำลงท้าย -ly บอกว่าทำอย่างไร เช่น drive carefully', words: `
eagle|carefully|อย่างระมัดระวัง|Drive carefully!|ขับรถดี ๆ นะ
thumbs-down|badly|อย่างแย่|I slept badly.|ฉันนอนไม่ค่อยหลับ
seat|quietly|อย่างเงียบ ๆ|Close the door quietly.|ปิดประตูเบา ๆ
feather|easily|อย่างง่ายดาย|She makes friends easily.|เธอหาเพื่อนง่าย
bullseye|perfectly|อย่างสมบูรณ์แบบ|It fits perfectly.|มันพอดีเป๊ะ
hot-pepper|nearly|เกือบ|We are nearly there.|ใกล้ถึงแล้ว
cherry-blossom|certainly|แน่นอน|Certainly, sir.|ได้เลยครับท่าน
hundred-points|extremely|อย่างยิ่ง|It is extremely hot.|มันร้อนสุด ๆ` },
    { th: 'ถามและเลือก', en: 'Choosing', tip: 'rather than แปลว่า แทนที่จะ', words: `
index-pointing-up|either|อันใดอันหนึ่ง|Either day is fine.|วันไหนก็ได้
prohibited|neither|ไม่ทั้งสอง|Neither of them came.|ไม่มีใครมาทั้งคู่
hot-beverage|rather|มากกว่า, ค่อนข้าง|I would rather have tea.|ฉันอยากได้ชามากกว่า
backhand-index-pointing-up|whether|หรือไม่|Ask whether it is open.|ถามดูว่าเปิดไหม
people-hugging|whose|ของใคร|Whose phone is ringing?|โทรศัพท์ใครดัง
wrapped-gift|whatever|อะไรก็ตาม|Take whatever you want.|หยิบอะไรก็ได้ที่อยากได้
round-pushpin|anywhere|ที่ไหนก็ได้|Sit anywhere you like.|นั่งตรงไหนก็ได้
plus|else|อื่นอีก|Anything else?|รับอะไรเพิ่มไหม` },
    { th: 'ทำสำเร็จหรือพลาด', en: 'Trying and doing', tip: 'manage to ทำสำเร็จทั้งที่ยาก', words: `
flexed-biceps|try|ลอง, พยายาม|Try this one.|ลองอันนี้สิ
trophy|manage|จัดการได้, ทำสำเร็จ|I can manage, thanks.|ฉันจัดการได้ ขอบคุณ
key|allow|อนุญาต|They don't allow pets.|เขาไม่อนุญาตให้นำสัตว์เข้า
detective|follow|ตาม|Follow me, please.|ตามฉันมาเลย
hand-with-index-finger-and-thumb-crossed|prepare|เตรียม|I will prepare dinner.|ฉันจะเตรียมอาหารเย็น
play-button|begin|เริ่มต้น|Let's begin.|มาเริ่มกันเลย
magnifying-glass-tilted-left|search for|ค้นหา|I need to search for a hotel.|ฉันต้องหาโรงแรม
gear|control|ควบคุม|I can't control my hair.|ผมฉันจัดทรงไม่อยู่` },
    { th: 'เรื่องร้ายและดี', en: 'Good and bad events', tip: 'happy ending คือตอนจบแบบมีความสุข', words: `
coffin|die|ตาย|Plants die without water.|ต้นไม้ขาดน้ำก็ตาย
headstone|dead|ตายแล้ว|My phone is dead.|โทรศัพท์ฉันแบตหมด
crossed-swords|war|สงคราม|The war ended in May.|สงครามจบเดือนพฤษภาคม
boxing-glove|fight|ต่อสู้, ทะเลาะ|Don't fight with your sister.|อย่าทะเลาะกับน้อง
detective|thief|ขโมย|The thief ran away.|ขโมยวิ่งหนีไป
dove|peace|สันติภาพ, ความสงบ|I need some peace and quiet.|ฉันอยากได้ความสงบ
military-medal|hero|วีรบุรุษ|You are my hero!|คุณคือฮีโร่ของฉัน
four-leaf-clover|luck|โชค|I need some luck.|ฉันต้องการโชคหน่อย` },
    { th: 'โลกนิทาน', en: 'Story world', tip: 'เล่านิทานมักเริ่มด้วย Once upon a time', words: `
crown|king|กษัตริย์|The king had two sons.|กษัตริย์มีลูกชายสององค์
princess|princess|เจ้าหญิง|The princess lost her shoe.|เจ้าหญิงทำรองเท้าหาย
ghost|ghost|ผี|Do you believe in a ghost?|คุณเชื่อเรื่องผีไหม
magic-wand|magic|เวทมนตร์|It works like magic.|ได้ผลราวกับเวทมนตร์
baby-angel|angel|นางฟ้า, เทวดา|You are an angel!|คุณคือนางฟ้าของฉัน
ogre|monster|สัตว์ประหลาด|There is a monster under the bed!|มีสัตว์ประหลาดใต้เตียง
hole|hole|รู, หลุม|There is a hole in my sock.|ถุงเท้าฉันมีรู
dragon|dragon|มังกร|The dragon breathes fire.|มังกรพ่นไฟ` },
    { th: 'พลังและมุมมอง', en: 'State and view', tip: 'a good view คือวิวสวย', words: `
high-voltage|power|พลัง, ไฟฟ้า|The power is back on.|ไฟมาแล้ว
map-of-japan|state|รัฐ, สภาพ|The house is in a bad state.|บ้านอยู่ในสภาพแย่
clapper-board|film|ภาพยนตร์|What film did you see?|คุณดูหนังเรื่องอะไร
optical-disk|record|บันทึก, สถิติ|He broke the record.|เขาทำลายสถิติ
sunrise-over-mountains|view|ทิวทัศน์|I want a room with a view.|ฉันอยากได้ห้องวิวสวย
nose|sense|ประสาทสัมผัส, ความรู้สึก|Dogs have a good sense of smell.|หมาจมูกดี
input-numbers|figure|ตัวเลข, รูปร่าง|What is the final figure?|ตัวเลขสุดท้ายเท่าไร
crayon|design|ออกแบบ|I like the design.|ฉันชอบแบบนี้` },
    { th: 'ลักษณะอื่น ๆ', en: 'More describing words', tip: 'quick กับ fast แปลว่าเร็ว แต่ quick ใช้กับเรื่องที่ใช้เวลาน้อย', words: `
dashing-away|quick|รวดเร็ว|Can I ask a quick question?|ขอถามแป๊บเดียว
seedling|alive|มีชีวิตอยู่|The plant is still alive.|ต้นไม้ยังไม่ตาย
calendar|regular|สม่ำเสมอ, ปกติ|I am a regular customer.|ฉันเป็นลูกค้าประจำ
wilted-flower|ill|ป่วย|My son is ill today.|วันนี้ลูกชายฉันป่วย
eyes|awake|ตื่นอยู่|Are you awake?|ตื่นหรือยัง
page-facing-up|blank|ว่างเปล่า|Leave this part blank.|เว้นส่วนนี้ว่างไว้
label|certain|แน่นอน, บางอย่าง|I am not certain.|ฉันไม่แน่ใจ
house-with-garden|familiar|คุ้นเคย|Your face looks familiar.|หน้าคุณคุ้น ๆ` },
    { th: 'กริยาที่ยังขาด', en: 'Verbs you still need', tip: 'include แปลว่ารวมถึง ใช้ถามราคาได้ดี', words: `
package|include|รวมถึง|Does the price include lunch?|ราคารวมมื้อเที่ยงไหม
ghost|exist|มีอยู่จริง|Do ghosts really exist?|ผีมีอยู่จริงไหม
triangular-flag|lead|นำ|You lead, I will follow.|คุณนำไป เดี๋ยวฉันตาม
butter|spread|ทา, แพร่|Spread the butter on the bread.|ทาเนยบนขนมปัง
delivery-truck|load|บรรทุก, โหลด|Help me load the car.|ช่วยขนของขึ้นรถหน่อย
guard|guard|เฝ้า, ยาม|Two dogs guard the house.|หมาสองตัวเฝ้าบ้าน
movie-camera|shoot|ถ่าย (วิดีโอ), ยิง|Let's shoot a short video.|มาถ่ายคลิปสั้นกัน
person-raising-hand|represent|เป็นตัวแทน|She will represent our school.|เธอจะเป็นตัวแทนโรงเรียนเรา` },
    { th: 'เล่าเรื่องที่ผ่านมา 4', en: 'Past verbs 4', tip: 'หลายคำใช้รูปเดียวกันทั้งช่องสองและช่องสาม เช่น felt, sent, spent', words: `
raised-hand|took|เอา, ใช้เวลา (อดีต)|The trip took two hours.|การเดินทางใช้เวลาสองชั่วโมง
smiling-face-with-hearts|felt|รู้สึก (อดีต)|I felt much better today.|วันนี้ฉันรู้สึกดีขึ้นมาก
incoming-envelope|sent|ส่ง (อดีต)|I sent you an email.|ฉันส่งอีเมลให้คุณแล้ว
money-with-wings|spent|ใช้จ่าย (อดีต)|We spent too much money.|เราใช้เงินมากเกินไป
handshake|met|พบ (อดีต)|We met at university.|เราพบกันที่มหาวิทยาลัย
teacher|taught|สอน (อดีต)|He taught me to swim.|เขาสอนฉันว่ายน้ำ
delivery-truck|brought|นำมา (อดีต)|She brought some fruit.|เธอเอาผลไม้มาด้วย
trophy|won|ชนะ (อดีต)|Our team won the game.|ทีมเราชนะการแข่งขัน` },
    { th: 'เล่าเรื่องที่ผ่านมา 5', en: 'Past verbs 5', tip: 'fell คืออดีตของ fall ส่วน felt คืออดีตของ feel อย่าสลับกัน', words: `
fallen-leaf|fell|ตก, ล้ม (อดีต)|He fell off his bike.|เขาตกจักรยาน
hammer|broke|แตก, พัง (อดีต)|I broke a glass.|ฉันทำแก้วแตก
fishing-pole|caught|จับได้ (อดีต)|He caught a big fish.|เขาจับปลาตัวใหญ่ได้
locked|kept|เก็บ (อดีต)|She kept all my letters.|เธอเก็บจดหมายของฉันไว้ทุกฉบับ
person-standing|stood|ยืน (อดีต)|We stood in line for hours.|เรายืนต่อแถวหลายชั่วโมง
automobile|drove|ขับรถ (อดีต)|My father drove us home.|พ่อขับรถพาเรากลับบ้าน
magnifying-glass-tilted-left|found|หาเจอ (อดีต)|I found your phone.|ฉันเจอโทรศัพท์คุณแล้ว
bullseye|chose|เลือก (อดีต)|She chose the blue one.|เธอเลือกอันสีฟ้า` },
    { th: 'รูปหลัง have และ be', en: 'After have and be', tip: 'ช่องสามใช้กับ have และใช้กับ be เพื่อบอกว่าถูกกระทำ', words: `
world-map|been|เคยไป, เป็น (ช่อง 3)|Have you been to Japan?|คุณเคยไปญี่ปุ่นไหม
dashing-away|gone|ไปแล้ว (ช่อง 3)|The last train has gone.|รถไฟเที่ยวสุดท้ายออกไปแล้ว
seat|taken|มีคนใช้แล้ว, ถูกเอาไป|Is this seat taken?|ที่นั่งนี้มีคนนั่งไหม
wrapped-gift|given|ได้รับมอบ (ช่อง 3)|I was given a free ticket.|ฉันได้ตั๋วฟรีมา
memo|written|ถูกเขียน (ช่อง 3)|It is written in Thai.|มันเขียนเป็นภาษาไทย
detective|stolen|ถูกขโมย|My wallet was stolen.|กระเป๋าสตางค์ฉันถูกขโมย
globe-with-meridians|known|เป็นที่รู้จัก|He is known all over Asia.|เขาเป็นที่รู้จักทั่วเอเชีย
light-bulb|meant|หมายความว่า (อดีต)|I meant to call you.|ฉันตั้งใจจะโทรหาคุณ` },
    { th: 'ตัวเขาเอง ตัวเธอเอง', en: 'Himself, herself', tip: 'คำกลุ่ม -self ใช้เมื่อผู้ทำกับผู้ถูกทำเป็นคนเดียวกัน', words: `
man|himself|ตัวเขาเอง|He made it himself.|เขาทำมันด้วยตัวเอง
woman|herself|ตัวเธอเอง|She lives by herself.|เธออยู่คนเดียว
robot|itself|ตัวมันเอง|The door locks itself.|ประตูล็อกเอง
busts-in-silhouette|themselves|ตัวพวกเขาเอง|They enjoyed themselves at the party.|พวกเขาสนุกกันในงานเลี้ยง
people-hugging|ourselves|ตัวพวกเราเอง|We painted the house ourselves.|เราทาสีบ้านกันเอง
red-question-mark|anybody|ใครสักคน|Is anybody home?|มีใครอยู่บ้านไหม
person-shrugging|whoever|ใครก็ตามที่|Whoever comes first can choose.|ใครมาก่อนได้เลือกก่อน
envelope|whom|ผู้ซึ่ง (แบบสุภาพ)|To whom should I write?|ฉันควรเขียนถึงใคร` },
    { th: 'ประเทศที่พูดถึงบ่อย 1', en: 'Countries 1', tip: 'ชื่อประเทศขึ้นต้นด้วยตัวใหญ่เสมอ และส่วนใหญ่ไม่ใช้ the', words: `
elephant|Thailand|ประเทศไทย|I was born in Thailand.|ฉันเกิดที่ประเทศไทย
map-of-japan|Japan|ญี่ปุ่น|We visit Japan every winter.|เราไปเที่ยวญี่ปุ่นทุกฤดูหนาว
panda|China|จีน|This tea comes from China.|ชานี้มาจากประเทศจีน
steaming-bowl|Korea|เกาหลี|She studies in Korea.|เธอเรียนอยู่ที่เกาหลี
hindu-temple|India|อินเดีย|India is a very big country.|อินเดียเป็นประเทศใหญ่มาก
kangaroo|Australia|ออสเตรเลีย|My aunt lives in Australia.|ป้าฉันอยู่ออสเตรเลีย
teapot|England|อังกฤษ|It often rains in England.|ที่อังกฤษฝนตกบ่อย
statue-of-liberty|America|อเมริกา|He moved to America last year.|เขาย้ายไปอเมริกาเมื่อปีที่แล้ว` },
    { th: 'ประเทศที่พูดถึงบ่อย 2', en: 'Countries 2', tip: 'ยุโรปและเอเชียเป็นทวีป ใช้ in เหมือนประเทศ', words: `
baguette-bread|France|ฝรั่งเศส|France is famous for bread.|ฝรั่งเศสมีชื่อเรื่องขนมปัง
pizza|Italy|อิตาลี|We ate great food in Italy.|เรากินอาหารอร่อยที่อิตาลี
beer-mug|Germany|เยอรมนี|This car was made in Germany.|รถคันนี้ผลิตในเยอรมนี
shallow-pan-of-food|Spain|สเปน|Dinner is late in Spain.|ที่สเปนกินมื้อเย็นกันดึก
maple-leaf|Canada|แคนาดา|Canada is very cold in winter.|แคนาดาหนาวมากในหน้าหนาว
snowflake|Russia|รัสเซีย|Russia is larger than China.|รัสเซียใหญ่กว่าจีน
globe-showing-europe-africa|Europe|ทวีปยุโรป|We travelled around Europe by train.|เรานั่งรถไฟเที่ยวรอบยุโรป
globe-showing-asia-australia|Asia|ทวีปเอเชีย|Asia has many beautiful islands.|เอเชียมีเกาะสวยหลายแห่ง` },
    { th: 'ภาษาและสัญชาติ 1', en: 'Languages and nationality 1', tip: 'คำเดียวกันใช้ได้ทั้งภาษา คน และสิ่งของของประเทศนั้น', words: `
input-latin-letters|English|ภาษาอังกฤษ|I practise English every day.|ฉันฝึกภาษาอังกฤษทุกวัน
dango|Japanese|ญี่ปุ่น (ภาษา, คน)|I love Japanese food.|ฉันชอบอาหารญี่ปุ่น
moon-cake|Chinese|จีน (ภาษา, คน)|Can you read Chinese?|คุณอ่านภาษาจีนได้ไหม
microphone|Korean|เกาหลี (ภาษา, คน)|She watches Korean dramas.|เธอดูซีรีส์เกาหลี
curry-rice|Indian|อินเดีย (คน, สิ่งของ)|Is Indian curry very spicy?|แกงอินเดียเผ็ดมากไหม
statue-of-liberty|American|อเมริกัน|My boss is American.|เจ้านายฉันเป็นคนอเมริกัน
teacup-without-handle|British|ของอังกฤษ, คนอังกฤษ|He has a British accent.|เขาพูดสำเนียงอังกฤษ
globe-showing-asia-australia|Asian|ชาวเอเชีย, ของเอเชีย|The shop sells Asian food.|ร้านนี้ขายอาหารเอเชีย` },
    { th: 'ภาษาและสัญชาติ 2', en: 'Languages and nationality 2', tip: 'บอกสัญชาติไม่ต้องใส่ a เช่น She is German.', words: `
baguette-bread|French|ฝรั่งเศส (ภาษา, คน)|He speaks French at home.|เขาพูดภาษาฝรั่งเศสที่บ้าน
automobile|German|เยอรมัน (ภาษา, คน)|German cars are expensive.|รถเยอรมันราคาแพง
guitar|Spanish|สเปน (ภาษา, คน)|Spanish is easy to read.|ภาษาสเปนอ่านง่าย
spaghetti|Italian|อิตาลี (ภาษา, คน)|Let's try the Italian restaurant.|ลองร้านอาหารอิตาลีกัน
nesting-dolls|Russian|รัสเซีย (ภาษา, คน)|Her husband is Russian.|สามีเธอเป็นคนรัสเซีย
kangaroo|Australian|ชาวออสเตรเลีย|Our teacher is Australian.|ครูของเราเป็นคนออสเตรเลีย
globe-showing-europe-africa|European|ชาวยุโรป, ของยุโรป|Many European cities are old.|หลายเมืองในยุโรปเก่าแก่
lion|African|ชาวแอฟริกา, ของแอฟริกา|We saw African elephants.|เราเห็นช้างแอฟริกา` },
    { th: 'ช่วงเวลาในเรื่องเล่า', en: 'Time in a story', tip: 'beginning คือช่วงเริ่มต้น ส่วน sudden คือเกิดขึ้นทันที', words: `
sunrise|beginning|ตอนเริ่มต้น|I missed the beginning of the film.|ฉันพลาดตอนต้นของหนัง
fast-reverse-button|earlier|ก่อนหน้านี้|I called you earlier.|ฉันโทรหาคุณก่อนหน้านี้
calendar|daily|รายวัน, ทุกวัน|Coffee is part of my daily life.|กาแฟเป็นส่วนหนึ่งของชีวิตประจำวัน
crescent-moon|midnight|เที่ยงคืน|The bar closes at midnight.|บาร์ปิดเที่ยงคืน
collision|sudden|กะทันหัน|There was a sudden noise.|มีเสียงดังขึ้นกะทันหัน
new-button|latest|ล่าสุด|Have you heard the latest news?|ได้ยินข่าวล่าสุดหรือยัง
hourglass-not-done|recent|เมื่อไม่นานมานี้|This is a recent photo.|นี่คือรูปที่ถ่ายไม่นานนี้
stopwatch|instant|ทันที, สำเร็จรูป|I drink instant coffee.|ฉันดื่มกาแฟสำเร็จรูป` },
    { th: 'ป้าย ข้อความ และเอกสาร', en: 'Signs and texts', tip: 'text เป็นคำกริยาได้ด้วย แปลว่าส่งข้อความ', words: `
stop-sign|sign|ป้าย, เซ็นชื่อ|The sign says no parking.|ป้ายเขียนว่าห้ามจอด
mobile-phone|text|ข้อความ|Send me a text later.|เดี๋ยวส่งข้อความมานะ
page-facing-up|description|คำอธิบาย|Read the description before you buy.|อ่านคำอธิบายก่อนซื้อ
speaking-head|expression|สำนวน, สีหน้า|This is a common expression.|นี่เป็นสำนวนที่ใช้บ่อย
warning|error|ข้อผิดพลาด|There is an error on this page.|มีข้อผิดพลาดในหน้านี้
speech-balloon|response|การตอบกลับ|I am waiting for a response.|ฉันกำลังรอคำตอบ
wrapped-gift|sample|ตัวอย่างสินค้า|Would you like a free sample?|รับตัวอย่างฟรีไหม
heart-suit|symbol|สัญลักษณ์|A heart is a symbol of love.|หัวใจเป็นสัญลักษณ์ของความรัก` },
    { th: 'ของใช้และวัสดุ', en: 'Things and materials', tip: 'wooden เป็นคำคุณศัพท์ แปลว่าทำจากไม้', words: `
wood|wooden|ทำจากไม้|We sat on a wooden chair.|เรานั่งบนเก้าอี้ไม้
crown|golden|สีทอง|She has golden hair.|เธอผมสีทอง
brick|block|ก้อน, ช่วงตึก|The bank is one block away.|ธนาคารอยู่ถัดไปหนึ่งช่วงตึก
pushpin|tape|เทปกาว|I need some tape for this box.|ฉันต้องใช้เทปปิดกล่องนี้
toolbox|kit|ชุดอุปกรณ์|Keep a first aid kit at home.|มีชุดปฐมพยาบาลไว้ที่บ้าน
chains|chain|โซ่|My bike chain is broken.|โซ่จักรยานฉันขาด
gem-stone|diamond|เพชร|Her ring has a small diamond.|แหวนเธอมีเพชรเม็ดเล็ก
amphora|clay|ดินเหนียว|The pot is made of clay.|หม้อใบนี้ทำจากดินเหนียว` },
    { th: 'ที่ในเมือง', en: 'Places in town', tip: 'downtown ใช้ได้ทั้งบอกที่และบอกทิศทาง เช่น go downtown', words: `
cityscape|downtown|ใจกลางเมือง|My office is downtown.|ออฟฟิศฉันอยู่ใจกลางเมือง
department-store|mall|ห้างสรรพสินค้า|We met at the mall.|เราเจอกันที่ห้าง
school|campus|บริเวณมหาวิทยาลัย|She lives on campus.|เธอพักในมหาวิทยาลัย
wrench|garage|โรงรถ, อู่ซ่อมรถ|The car is in the garage.|รถอยู่ในโรงรถ
seat|bench|ม้านั่ง|We sat on a bench.|เรานั่งบนม้านั่ง
round-pushpin|spot|จุด, ที่|This is a good spot.|ตรงนี้เป็นจุดที่ดี
bullseye|centre|ศูนย์กลาง|The hotel is in the city centre.|โรงแรมอยู่ใจกลางเมือง
shushing-face|zone|เขต, โซน|This is a quiet zone.|ตรงนี้เป็นเขตงดเสียงดัง` },
    { th: 'เรื่องงานบ้านและที่ดิน', en: 'Land and property', tip: 'owner คือเจ้าของ ส่วน ownership คือความเป็นเจ้าของ', words: `
national-park|land|ที่ดิน, แผ่นดิน|They bought land near the river.|พวกเขาซื้อที่ดินใกล้แม่น้ำ
old-key|ownership|ความเป็นเจ้าของ|Home ownership is expensive.|การมีบ้านเป็นของตัวเองแพง
herb|root|ราก|This plant has a deep root.|ต้นนี้มีรากลึก
straight-ruler|unit|หน่วย, ห้องชุด|A metre is a unit of length.|เมตรเป็นหน่วยวัดความยาว
bed|condition|สภาพ|The bed is in good condition.|เตียงยังอยู่ในสภาพดี
thumbs-up|proper|เหมาะสม, ถูกต้อง|You need a proper meal.|คุณควรกินข้าวให้เป็นมื้อ
receipt|collection|ของสะสม, การเก็บ|He has a large coin collection.|เขามีเหรียญสะสมเยอะมาก
framed-picture|background|พื้นหลัง, ภูมิหลัง|The background of the photo is blue.|พื้นหลังของรูปเป็นสีฟ้า` },
    { th: 'บอกว่ามากแค่ไหน', en: 'How much, how many', tip: 'less ใช้กับสิ่งที่นับไม่ได้ เช่น less sugar', words: `
chart-decreasing|less|น้อยกว่า|I want to eat less sugar.|ฉันอยากกินน้ำตาลให้น้อยลง
crown|most|มากที่สุด|Most people like music.|คนส่วนใหญ่ชอบดนตรี
pinching-hand|bit|นิดหน่อย (a bit)|I am a bit tired.|ฉันเหนื่อยนิดหน่อย
wrapped-gift|plenty|มากมายพอ|We have plenty of time.|เรามีเวลาเหลือเฟือ
hundred-points|fully|อย่างเต็มที่|The room is fully booked.|ห้องถูกจองเต็มแล้ว
plus|additional|เพิ่มเติม|There is no additional cost.|ไม่มีค่าใช้จ่ายเพิ่มเติม
check-mark-button|simply|แค่, เพียงแต่|Simply press this button.|แค่กดปุ่มนี้
footprints|further|ไกลออกไป, เพิ่มเติม|The station is further than I thought.|สถานีไกลกว่าที่ฉันคิด` },
    { th: 'คำเชื่อมตำแหน่งและเรื่องราว', en: 'Linking and position', tip: 'among ใช้กับตั้งแต่สามสิ่ง ส่วน between ใช้กับสองสิ่ง', words: `
pos-between|among|ท่ามกลาง|She sat among her friends.|เธอนั่งท่ามกลางเพื่อน ๆ
house|within|ภายใน|I will reply within two days.|ฉันจะตอบภายในสองวัน
no-entry|without|โดยไม่มี|I drink coffee without sugar.|ฉันดื่มกาแฟไม่ใส่น้ำตาล
mountain|beyond|เลย, ไกลกว่า|The village is beyond that hill.|หมู่บ้านอยู่เลยเนินนั้นไป
up-arrow|upon|บน, เมื่อ|Once upon a time, there was a king.|กาลครั้งหนึ่งมีพระราชาองค์หนึ่ง
hourglass-not-done|till|จนถึง|The shop is open till nine.|ร้านเปิดถึงสามทุ่ม
person-shrugging|anyway|ยังไงก็ตาม|It rained, but we went anyway.|ฝนตก แต่เราก็ไปอยู่ดี
stop-sign|anymore|อีกต่อไป|I don't live here anymore.|ฉันไม่ได้อยู่ที่นี่แล้ว` },
    { th: 'ใช้พูดให้เป็นธรรมชาติ', en: 'Everyday talk', tip: 'คำกลุ่มนี้ใช้พูดกับเพื่อน ในอีเมลงานใช้ yes หรือ very แทน', words: `
grinning-face|yeah|ใช่ (ภาษาพูด)|Yeah, I think so.|ใช่ ฉันก็ว่างั้น
waving-hand|hey|เฮ้, นี่|Hey, how are you?|เฮ้ เป็นไงบ้าง
ok-hand|alright|โอเค, ไม่เป็นไร|Are you alright?|คุณโอเคไหม
sparkles|pretty|ค่อนข้าง, สวย|The test was pretty easy.|ข้อสอบค่อนข้างง่าย
love-letter|dear|เรียน, ที่รัก|Dear Anna, thank you for your letter.|ถึงแอนนา ขอบคุณสำหรับจดหมาย
thought-balloon|wonder|สงสัย|I wonder where she is.|ฉันสงสัยว่าเธออยู่ไหน
crossed-fingers|possibly|อาจจะ, เป็นไปได้|Could you possibly help me?|พอจะช่วยฉันได้ไหม
star-struck|super|สุด ๆ|The food was super good.|อาหารอร่อยสุด ๆ` },
    { th: 'คุณเป็นคนแบบไหน', en: 'Personality words', tip: 'fool เป็นคำค่อนข้างแรง ใช้กับตัวเองหรือเพื่อนสนิทเท่านั้น', words: `
nerd-face|intelligent|ฉลาด|Dolphins are very intelligent.|โลมาฉลาดมาก
clown-face|fool|คนโง่|I felt like a fool.|ฉันรู้สึกเหมือนคนโง่
smiling-face-with-smiling-eyes|pleasant|น่าพอใจ, น่าอยู่|It was a pleasant evening.|เป็นเย็นที่น่าอยู่
rose|romantic|โรแมนติก|They had a romantic dinner.|พวกเขากินมื้อเย็นแสนโรแมนติก
rolling-on-the-floor-laughing|comic|ขำขัน, การ์ตูน|He reads a comic every night.|เขาอ่านการ์ตูนทุกคืน
boxing-glove|violent|รุนแรง|The film is too violent.|หนังเรื่องนี้รุนแรงเกินไป
owl|wisdom|ปัญญา|My grandmother is full of wisdom.|ยายฉันเปี่ยมด้วยปัญญา
performing-arts|mood|อารมณ์|He is in a bad mood.|เขาอารมณ์ไม่ดี` },
    { th: 'ความรู้สึกกับความงาม', en: 'Feelings and beauty', tip: 'be in tears แปลว่าร้องไห้อยู่', words: `
smiling-face-with-tear|tears|น้ำตา|She was in tears.|เธอร้องไห้
sparkling-heart|beauty|ความงาม|I love the beauty of this place.|ฉันชอบความงามของที่นี่
crying-face|death|ความตาย|His death was very sudden.|การจากไปของเขากะทันหันมาก
light-bulb|inspiration|แรงบันดาลใจ|My mother is my inspiration.|แม่คือแรงบันดาลใจของฉัน
smiling-face-with-hearts|lover|คนรัก, ผู้ชื่นชอบ|He is a real music lover.|เขาเป็นคนรักดนตรีตัวจริง
two-hearts|romance|ความรัก, นิยายรัก|I enjoy reading romance.|ฉันชอบอ่านนิยายรัก
four-leaf-clover|fortune|โชค, เงินก้อนโต|That car cost a fortune.|รถคันนั้นราคาแพงมาก
gem-stone|impact|ผลกระทบ|The trip had a big impact on me.|ทริปนั้นมีผลต่อฉันมาก` },
    { th: 'อ่านป้ายและสมัครสมาชิก', en: 'Forms and services', tip: 'enter แปลว่ากรอกข้อมูลก็ได้ เช่น enter your name', words: `
keyboard|enter|เข้า, กรอก|Please enter your password.|กรุณากรอกรหัสผ่าน
person-standing|host|เจ้าภาพ, พิธีกร|Our host was very kind.|เจ้าภาพใจดีมาก
detective|agent|ตัวแทน, นายหน้า|A travel agent booked our trip.|ตัวแทนท่องเที่ยวจองทริปให้เรา
office-building|agency|บริษัทตัวแทน|She works for a travel agency.|เธอทำงานบริษัทท่องเที่ยว
high-voltage|automatically|โดยอัตโนมัติ|The lights turn on automatically.|ไฟเปิดเองอัตโนมัติ
identification-card|license|ใบอนุญาต|May I see your driving license?|ขอดูใบขับขี่หน่อยครับ
globe-with-meridians|web|เว็บ|I found it on the web.|ฉันเจอมันบนเว็บ
gear|default|ค่าเริ่มต้น|This is the default setting.|นี่คือค่าเริ่มต้น` },
    { th: 'เรียนและทำงานกลุ่ม', en: 'School and group work', tip: 'grade ในอเมริกาใช้บอกชั้นเรียนด้วย เช่น sixth grade', words: `
graduation-cap|grade|เกรด, ชั้นเรียน|She got a good grade.|เธอได้เกรดดี
memo|essay|เรียงความ|My essay is two pages long.|เรียงความฉันยาวสองหน้า
violin|instrument|เครื่องดนตรี, เครื่องมือ|Do you play an instrument?|คุณเล่นเครื่องดนตรีไหม
musical-keyboard|tune|ทำนอง|I know this tune.|ฉันรู้จักทำนองนี้
loudspeaker|audio|เสียง|The audio is not clear.|เสียงไม่ชัด
telescope|scientific|ทางวิทยาศาสตร์|It is a scientific fact.|นี่คือข้อเท็จจริงทางวิทยาศาสตร์
classical-building|architecture|สถาปัตยกรรม|I love Thai architecture.|ฉันชอบสถาปัตยกรรมไทย
camera-with-flash|photography|การถ่ายภาพ|Photography is my hobby.|การถ่ายภาพเป็นงานอดิเรกของฉัน` },
    { th: 'กีฬาระดับแข่งขัน', en: 'Competitive sport', tip: 'final คือรอบชิง ส่วน championship คือการแข่งชิงแชมป์', words: `
chequered-flag|final|รอบชิง, สุดท้าย|They lost the final game.|พวกเขาแพ้เกมสุดท้าย
trophy|championship|การแข่งชิงแชมป์|He won the world championship.|เขาชนะการแข่งชิงแชมป์โลก
flag-in-hole|golf|กอล์ฟ|My uncle plays golf.|ลุงฉันเล่นกอล์ฟ
snowflake|hockey|ฮอกกี้|Hockey is popular in Canada.|ฮอกกี้เป็นที่นิยมในแคนาดา
rugby-football|rugby|รักบี้|Rugby is a hard game.|รักบี้เป็นกีฬาที่หนัก
1st-place-medal|Olympic|โอลิมปิก|She has an Olympic medal.|เธอได้เหรียญโอลิมปิก
person-running|coverage|การรายงานข่าว, ความครอบคลุม|The TV coverage was great.|การถ่ายทอดข่าวทางทีวีดีมาก
mantelpiece-clock|strike|ตี, นัดหยุดงาน|The clock will strike twelve.|นาฬิกากำลังจะตีสิบสองที` },
    { th: 'กฎ อำนาจ และชาติ', en: 'Country and power', tip: 'national เกี่ยวกับทั้งชาติ เช่น national holiday', words: `
triangular-flag|national|ของชาติ|Today is a national holiday.|วันนี้เป็นวันหยุดของชาติ
military-helmet|military|ทางทหาร|He wore a military uniform.|เขาสวมเครื่องแบบทหาร
ballot-box-with-ballot|political|ทางการเมือง|I avoid political talk at dinner.|ฉันเลี่ยงคุยการเมืองตอนกินข้าว
crown|kingdom|ราชอาณาจักร|Thailand is a kingdom.|ไทยเป็นราชอาณาจักร
dove|liberty|เสรีภาพ|They fought for liberty.|พวกเขาต่อสู้เพื่อเสรีภาพ
raised-fist|independence|อิสรภาพ|Children need some independence.|เด็กต้องการอิสระบ้าง
globe-showing-americas|western|ทางตะวันตก|He likes western food.|เขาชอบอาหารตะวันตก
classical-building|ministry|กระทรวง|She works at the health ministry.|เธอทำงานที่กระทรวงสาธารณสุข` },
    { th: 'อันตรายและธรรมชาติ', en: 'Danger and nature', tip: 'wild ใช้กับสัตว์ป่าและพืชที่ขึ้นเอง', words: `
wolf|wild|ป่า, ที่อยู่ตามธรรมชาติ|There are wild elephants here.|ที่นี่มีช้างป่า
hole|trap|กับดัก|The mouse is in the trap.|หนูอยู่ในกับดัก
globe-showing-asia-australia|earth|โลก|The earth goes round the sun.|โลกโคจรรอบดวงอาทิตย์
collision|shot|ยิง (อดีต), ช็อต|He shot the ball into the net.|เขายิงบอลเข้าตาข่าย
bone|dying|กำลังจะตาย|The plant is dying.|ต้นไม้กำลังจะตาย
sun-behind-rain-cloud|bay|อ่าว|The boat is in the bay.|เรืออยู่ในอ่าว
umbrella-on-ground|forecast|พยากรณ์|The forecast says rain.|พยากรณ์บอกว่าฝนจะตก
sun|source|แหล่งที่มา|The sun is a source of energy.|ดวงอาทิตย์เป็นแหล่งพลังงาน` },
    { th: 'คำทั่วไปในแต่ละวัน', en: 'Everyday extras', tip: 'noon คือเที่ยงวัน ส่วน midnight คือเที่ยงคืน', words: `
sun-with-face|noon|เที่ยงวัน|Let's meet at noon.|เจอกันตอนเที่ยงวันนะ
crescent-moon|overnight|ข้ามคืน|We took an overnight bus.|เรานั่งรถเมล์ข้ามคืน
hourglass-done|decade|ทศวรรษ, สิบปี|I have worked here for a decade.|ฉันทำงานที่นี่มาสิบปีแล้ว
counterclockwise-arrows-button|programme|รายการ, โครงการ|My favourite programme is on now.|รายการโปรดของฉันกำลังฉายอยู่
left-right-arrow|opposite|ตรงข้าม|The bank is opposite the hotel.|ธนาคารอยู่ตรงข้ามโรงแรม
trophy|achievement|ความสำเร็จ|Learning English is a great achievement.|การเรียนภาษาอังกฤษได้เป็นความสำเร็จที่ยิ่งใหญ่
mobile-phone|mobile|มือถือ, เคลื่อนที่ได้|What is your mobile number?|เบอร์มือถือคุณเบอร์อะไร
crossed-fingers|someday|สักวันหนึ่ง|Someday I will see the northern lights.|สักวันฉันจะได้เห็นแสงเหนือ` },
    { th: 'ของในบ้านเพิ่มเติม', en: 'More home things', tip: 'couch กับ sofa ใช้แทนกันได้', words: `
couch-and-lamp|couch|โซฟา|He fell asleep on the couch.|เขาหลับบนโซฟา
house|ceiling|เพดาน|The ceiling is very high.|เพดานสูงมาก
roll-of-paper|carpet|พรม|I spilled coffee on the carpet.|ฉันทำกาแฟหกใส่พรม
coat|closet|ตู้เสื้อผ้า|My closet is full.|ตู้เสื้อผ้าฉันเต็ม
file-cabinet|cabinet|ตู้มีบานเปิด|The cups are in the cabinet.|ถ้วยอยู่ในตู้
telephone|telephone|โทรศัพท์บ้าน|The telephone is ringing.|โทรศัพท์ดังอยู่
bacon|bacon|เบคอน|I had bacon and eggs.|ฉันกินเบคอนกับไข่
razor|blade|ใบมีด|The blade is very sharp.|ใบมีดคมมาก` },
  ] },
  { id: 'b1', sets: [
    { th: 'เรื่องเงินในชีวิตจริง', en: 'Managing money', tip: 'can’t afford ใช้บ่อยมาก แปลว่าไม่มีเงินพอจะซื้อหรือจ่าย', words: `
atm-sign|withdraw|ถอนเงิน|I need to withdraw some cash.|ฉันต้องถอนเงินสดหน่อย
bank|bank account|บัญชีธนาคาร|I would like to open a bank account.|ฉันอยากเปิดบัญชีธนาคาร
currency-exchange|transfer|โอน|I will transfer the money today.|ฉันจะโอนเงินให้วันนี้
money-mouth-face|earn|หาเงินได้|She can earn more in the city.|อยู่ในเมืองเธอหาเงินได้มากกว่า
money-with-wings|afford|มีเงินพอจ่าย|We can't afford a new car.|เรามีเงินไม่พอซื้อรถใหม่
house|rent|ค่าเช่า|The rent is due on the first.|ค่าเช่าครบกำหนดวันที่หนึ่ง
memo|owe|เป็นหนี้|How much do I owe you?|ฉันติดเงินคุณเท่าไร
classical-building|tax|ภาษี|The price includes tax.|ราคานี้รวมภาษีแล้ว` },
    { th: 'บ้านมีปัญหา', en: 'Problems at home', tip: 'ให้ช่างมาซ่อมใช้ have it repaired หรือ get it fixed ไม่ใช่ I repair', words: `
droplet|leak|รั่ว|There is a leak under the sink.|มีน้ำรั่วใต้อ่างล้างจาน
candle|power cut|ไฟดับ|We had a power cut last night.|เมื่อคืนไฟดับ
plunger|plumber|ช่างประปา|The plumber is coming at two.|ช่างประปาจะมาตอนบ่ายสอง
electric-plug|electrician|ช่างไฟฟ้า|Call an electrician before you touch it.|เรียกช่างไฟก่อนไปแตะมัน
hammer-and-wrench|repair|ซ่อมแซม|It costs too much to repair.|ค่าซ่อมแพงเกินไป
oncoming-automobile|break down|เสีย (รถ, เครื่อง)|I hope the car won't break down.|หวังว่ารถจะไม่เสียนะ
locked-with-key|locked out|เข้าบ้านไม่ได้เพราะล็อก|I got locked out this morning.|เมื่อเช้าฉันเข้าบ้านไม่ได้
old-key|landlord|เจ้าของบ้านเช่า|My landlord lives downstairs.|เจ้าของบ้านเช่าฉันอยู่ชั้นล่าง` },
    { th: 'คุยกับหมอ', en: 'At the clinic', tip: 'นัดหมอใช้ make an appointment ส่วน date มักหมายถึงนัดเดต', words: `
thermometer|symptom|อาการ|Fever is a common symptom.|ไข้เป็นอาการที่พบบ่อย
spiral-calendar|appointment|การนัดหมาย|I have an appointment at three.|ฉันมีนัดตอนบ่ายสาม
clipboard|prescription|ใบสั่งยา|You need a prescription for this.|ยานี้ต้องมีใบสั่งยา
high-voltage|pain|ความเจ็บปวด|The pain comes and goes.|อาการปวดเป็น ๆ หาย ๆ
foot|swollen|บวม|My ankle is swollen.|ข้อเท้าฉันบวม
adhesive-bandage|injury|การบาดเจ็บ|It is not a serious injury.|บาดเจ็บไม่ร้ายแรง
syringe|blood test|ตรวจเลือด|The doctor wants a blood test.|หมอให้ตรวจเลือด
smiling-face-with-smiling-eyes|recover|หายดี, ฟื้นตัว|It took a week to recover.|ใช้เวลาหนึ่งสัปดาห์กว่าจะหาย` },
    { th: 'ใช้ชีวิตให้แข็งแรง', en: 'Healthy habits', tip: 'ลดน้ำหนักใช้ lose weight น้ำหนักขึ้นใช้ put on weight', words: `
green-salad|diet|อาหารการกิน|A good diet makes a difference.|กินดีแล้วเห็นผลต่างจริง ๆ
balance-scale|lose weight|ลดน้ำหนัก|I am trying to lose weight.|ฉันกำลังพยายามลดน้ำหนัก
exploding-head|stress|ความเครียด|Exercise helps me with stress.|ออกกำลังกายช่วยให้ฉันหายเครียด
repeat-button|habit|นิสัย, สิ่งที่ทำประจำ|Reading before bed is a good habit.|อ่านหนังสือก่อนนอนเป็นนิสัยที่ดี
tangerine|vitamin|วิตามิน|Oranges are full of vitamin C.|ส้มมีวิตามินซีเยอะ
no-smoking|quit|เลิก|He decided to quit smoking.|เขาตัดสินใจเลิกบุหรี่
person-in-lotus-position|calm|สงบ, ใจเย็น|Deep breaths keep me calm.|หายใจลึก ๆ ช่วยให้ฉันใจเย็น
person-running|keep fit|รักษาหุ่นให้ฟิต|I cycle to keep fit.|ฉันปั่นจักรยานให้ร่างกายฟิต` },
    { th: 'สั่งของและเปลี่ยนคืน', en: 'Orders and returns', tip: 'ขอเปลี่ยนเป็นไซซ์อื่นใช้ exchange ขอคืนของใช้ return ขอเงินคืนใช้ get a refund', words: `
delivery-truck|deliver|ส่งของ|Can you deliver it tomorrow?|ส่งของพรุ่งนี้ได้ไหม
back-arrow|return|คืนของ|I would like to return this.|ฉันขอคืนสินค้าชิ้นนี้
clockwise-vertical-arrows|exchange|แลกเปลี่ยน|Can I exchange it for a larger one?|ขอเปลี่ยนเป็นตัวใหญ่กว่าได้ไหม
broken-heart|damaged|เสียหาย|The box arrived damaged.|กล่องมาถึงในสภาพเสียหาย
person-pouting|complain|ร้องเรียน, บ่น|I called to complain about the noise.|ฉันโทรไปร้องเรียนเรื่องเสียงดัง
shield|guarantee|การรับประกัน|It comes with a two-year guarantee.|สินค้านี้รับประกันสองปี
headphone|customer service|ฝ่ายบริการลูกค้า|I spoke to customer service.|ฉันคุยกับฝ่ายบริการลูกค้าแล้ว
label|bargain|ของราคาคุ้ม|This bag was a real bargain.|กระเป๋าใบนี้ได้มาคุ้มมาก` },
    { th: 'เที่ยวเอง', en: 'Travelling on your own', tip: 'หลงทางใช้ get lost หรือ I am lost ส่วน I lost my way ก็ใช้ได้', words: `
station|platform|ชานชาลา|The train leaves from platform nine.|รถไฟออกจากชานชาลาเก้า
bullet-train|direct|ตรง, ไม่ต้องต่อ|Is there a direct train?|มีรถไฟตรงไม่ต้องต่อไหม
people-hugging|crowded|แออัด|The beach gets crowded at weekends.|เสาร์อาทิตย์ชายหาดคนแน่น
world-map|get lost|หลงทาง|It is easy to get lost here.|ที่นี่หลงทางง่าย
sleepy-face|jet lag|อาการเพลียจากต่างเวลา|I still have jet lag.|ฉันยังเพลียจากการเปลี่ยนเวลาอยู่
yen-banknote|currency|สกุลเงิน|What currency do they use?|ที่นั่นใช้เงินสกุลอะไร
camera|sightseeing|การเที่ยวชมสถานที่|We went sightseeing all day.|เราเที่ยวชมเมืองทั้งวัน
teddy-bear|souvenir|ของที่ระลึก|I bought a souvenir for my mum.|ฉันซื้อของที่ระลึกให้แม่` },
    { th: 'กริยาวลีที่ใช้ทุกวัน', en: 'Phrasal verbs 1', tip: 'พูดได้ทั้ง turn on the light และ turn the light on แต่ถ้าใช้ it ต้องแทรกกลาง คือ turn it on', words: `
alarm-clock|get up|ลุกจากที่นอน|I hate to get up early.|ฉันไม่ชอบตื่นเช้าเลย
light-bulb|turn on|เปิด (เครื่อง, ไฟ)|Could you turn on the fan?|ช่วยเปิดพัดลมหน่อยได้ไหม
electric-plug|turn off|ปิด (เครื่อง, ไฟ)|Remember to turn off the gas.|อย่าลืมปิดแก๊ส
automobile|pick up|ไปรับ|I will pick up the kids at four.|ฉันจะไปรับลูกตอนสี่โมง
coat|put on|สวมใส่|You should put on a jacket.|คุณน่าจะใส่แจ็กเก็ต
memo|fill in|กรอก|Please fill in this form.|กรุณากรอกแบบฟอร์มนี้
magnifying-glass-tilted-left|look for|มองหา|I went back to look for my keys.|ฉันกลับไปหากุญแจ
bus-stop|drop off|ส่ง (ลงจากรถ)|You can drop off the bags here.|คุณเอากระเป๋ามาส่งตรงนี้ได้` },
    { th: 'กริยาวลีเรื่องผู้คน', en: 'Phrasal verbs 2', tip: 'เข้ากันได้ดีกับใครใช้ get along with เช่น I get along with my boss.', words: `
people-hugging|get along|เข้ากันได้ดี|We get along really well.|เราเข้ากันได้ดีมาก
bubble-tea|hang out|ไปเที่ยวเล่นด้วยกัน|Do you want to hang out later?|เดี๋ยวไปเที่ยวเล่นกันไหม
door|show up|โผล่มา, มาตามนัด|He didn't show up last night.|เมื่อคืนเขาไม่มาตามนัด
puzzle-piece|figure out|คิดออก, หาคำตอบได้|I can't figure out this map.|ฉันดูแผนที่นี้ไม่ออก
face-exhaling|calm down|ใจเย็นลง|Try to calm down first.|ลองใจเย็น ๆ ก่อน
turtle|slow down|ช้าลง|Please slow down a little.|ช่วยขับช้าลงหน่อย
seedling|grow up|เติบโต|Children grow up so fast.|เด็ก ๆ โตเร็วเหลือเกิน
handshake|make up|คืนดีกัน|They argue but always make up.|เขาทะเลาะกันแต่ก็คืนดีกันเสมอ` },
    { th: 'บอกความคิดเห็น', en: 'Giving your opinion', tip: 'agree เป็นกริยาอยู่แล้ว พูดว่า I agree ไม่ใช่ I am agree', words: `
thumbs-up|agree|เห็นด้วย|I completely agree with you.|ฉันเห็นด้วยกับคุณเต็มที่
thumbs-down|disagree|ไม่เห็นด้วย|It is fine to disagree.|เห็นไม่ตรงกันก็ไม่เป็นไร
light-bulb|suggest|เสนอแนะ|Can you suggest a good place?|ช่วยแนะนำที่ดี ๆ หน่อยได้ไหม
red-heart|prefer|ชอบมากกว่า|I prefer tea to coffee.|ฉันชอบชามากกว่ากาแฟ
face-with-raised-eyebrow|doubt|สงสัย, ไม่แน่ใจ|I doubt it will rain today.|ฉันว่าวันนี้ฝนคงไม่ตก
woman-teacher|explain|อธิบาย|Could you explain that again?|ช่วยอธิบายอีกครั้งได้ไหม
brain|make sense|สมเหตุสมผล, เข้าใจได้|That doesn't make sense to me.|ฉันว่ามันไม่สมเหตุสมผล
balance-scale|depend on|ขึ้นอยู่กับ|Our plans depend on the weather.|แผนของเราขึ้นอยู่กับอากาศ` },
    { th: 'อารมณ์ในแต่ละวัน', en: 'Everyday emotions', tip: 'worried about, proud of, jealous of จำคู่กับคำบุพบทไปเลย', words: `
worried-face|worried|กังวล|I am worried about the exam.|ฉันกังวลเรื่องสอบ
sports-medal|proud|ภูมิใจ|We are so proud of you.|เราภูมิใจในตัวคุณมาก
pouting-face|jealous|อิจฉา, หึง|He gets jealous too easily.|เขาหึงง่ายเกินไป
astonished-face|surprised|ประหลาดใจ|I was surprised by the price.|ฉันตกใจกับราคา
pensive-face|lonely|เหงา|She felt lonely in the new city.|เธอรู้สึกเหงาในเมืองใหม่
relieved-face|relieved|โล่งใจ|I am relieved that you are safe.|โล่งใจที่คุณปลอดภัย
face-with-rolling-eyes|annoyed|รำคาญ|My boss was annoyed with me.|หัวหน้ารำคาญฉัน
face-with-monocle|curious|อยากรู้|Children are naturally curious.|เด็ก ๆ อยากรู้อยากเห็นเป็นธรรมชาติ` },
    { th: 'นิสัยคนรอบตัว', en: 'People you know', tip: 'เติม un-, im-, dis- ข้างหน้าได้ความหมายตรงข้าม เช่น unreliable, impatient, dishonest', words: `
hundred-points|reliable|เชื่อถือได้, พึ่งพาได้|Ask Nan, she is very reliable.|ถามแนนสิ เธอพึ่งพาได้มาก
wrapped-gift|generous|ใจกว้าง|It was generous of you to pay.|คุณใจดีมากที่เลี้ยงเรา
hourglass-not-done|patient|อดทน, ใจเย็นรอได้|Thank you for being so patient.|ขอบคุณที่ใจเย็นรอนะ
smiling-face-with-halo|honest|ซื่อสัตย์, พูดตรง|To be honest, I don't like it.|พูดตรง ๆ ฉันไม่ชอบ
smirking-face|selfish|เห็นแก่ตัว|Don't be selfish, share it.|อย่าเห็นแก่ตัว แบ่งกันสิ
speaking-head|talkative|ช่างพูด|My taxi driver was very talkative.|คนขับแท็กซี่คุยเก่งมาก
clinking-glasses|sociable|เข้าสังคมเก่ง|She is more sociable than me.|เธอเข้าสังคมเก่งกว่าฉัน
collision|careless|สะเพร่า|It was a careless mistake.|เป็นความผิดพลาดจากความสะเพร่า` },
    { th: 'เรื่องในครอบครัว', en: 'Family life', tip: 'แต่งงานกับใครใช้ get married to ไม่ใช่ get married with', words: `
ring|get married|แต่งงาน|They will get married in May.|พวกเขาจะแต่งงานเดือนพฤษภา
pregnant-woman|pregnant|ตั้งครรภ์|My sister is pregnant.|พี่สาวฉันท้อง
baby|be born|เกิด|The baby will be born in June.|เด็กจะเกิดเดือนมิถุนา
broken-heart|divorced|หย่าร้าง|His parents are divorced.|พ่อแม่เขาหย่ากันแล้ว
person-feeding-baby|bring up|เลี้ยงดูจนโต|It is hard to bring up children alone.|เลี้ยงลูกคนเดียวเป็นเรื่องยาก
busts-in-silhouette|relative|ญาติ|A relative of mine lives there.|ญาติฉันคนหนึ่งอยู่ที่นั่น
boy|nephew|หลานชาย (ลูกของพี่น้อง)|My nephew loves dinosaurs.|หลานชายฉันชอบไดโนเสาร์มาก
older-person|retire|เกษียณ|Dad is going to retire next year.|พ่อจะเกษียณปีหน้า` },
    { th: 'มือถือและความปลอดภัย', en: 'Staying safe online', tip: 'เข้าสู่ระบบใช้ log in ออกจากระบบใช้ log out', words: `
key|log in|เข้าสู่ระบบ|I can't log in to my account.|ฉันเข้าสู่ระบบไม่ได้
fishing-pole|scam|กลโกง, หลอกลวง|Be careful, this is a scam.|ระวังนะ อันนี้หลอกลวง
wastebasket|delete|ลบ|Did you delete the photo?|คุณลบรูปไปหรือเปล่า
clockwise-vertical-arrows|update|อัปเดต|You should update your phone.|คุณควรอัปเดตโทรศัพท์
gear|settings|การตั้งค่า|Go to settings and choose Thai.|ไปที่การตั้งค่าแล้วเลือกภาษาไทย
inbox-tray|install|ติดตั้ง|It takes a minute to install.|ใช้เวลาติดตั้งหนึ่งนาที
shield|privacy|ความเป็นส่วนตัว|I worry about my privacy online.|ฉันกังวลเรื่องความเป็นส่วนตัวในโลกออนไลน์
bell|notification|การแจ้งเตือน|I got a notification from the bank.|ฉันได้รับแจ้งเตือนจากธนาคาร` },
    { th: 'เหตุฉุกเฉินและข่าว', en: 'Emergencies and news', tip: 'ร้องขอความช่วยเหลือสั้น ๆ พูดว่า Help! หรือ Call the police!', words: `
water-wave|flood|น้ำท่วม|The flood closed many roads.|น้ำท่วมทำให้ถนนหลายสายปิด
derelict-house|earthquake|แผ่นดินไหว|Did you feel the earthquake?|รู้สึกถึงแผ่นดินไหวไหม
bell|fire alarm|สัญญาณเตือนไฟไหม้|The fire alarm went off at night.|สัญญาณไฟไหม้ดังตอนกลางคืน
helicopter|rescue|ช่วยเหลือ, กู้ภัย|A team came to rescue them.|ทีมกู้ภัยมาช่วยพวกเขา
collision|accident|อุบัติเหตุ|There was an accident on the highway.|มีอุบัติเหตุบนทางหลวง
eye|witness|พยาน|The police need a witness.|ตำรวจต้องการพยาน
ninja|steal|ขโมย|Someone tried to steal my bag.|มีคนพยายามขโมยกระเป๋าฉัน
police-car|report|แจ้งความ, รายงาน|You should report it to the police.|คุณควรแจ้งตำรวจ` },
    { th: 'เอกสารและติดต่อราชการ', en: 'Forms and documents', tip: 'บัตรหมดอายุใช้ expire ต่ออายุใช้ renew สองคำนี้เจอคู่กันเสมอ', words: `
page-facing-up|form|แบบฟอร์ม|Which form do I need?|ฉันต้องใช้แบบฟอร์มไหน
writing-hand|signature|ลายเซ็น|We need your signature here.|ขอลายเซ็นของคุณตรงนี้
hourglass-done|expire|หมดอายุ|When does your passport expire?|พาสปอร์ตคุณหมดอายุเมื่อไร
clockwise-vertical-arrows|renew|ต่ออายุ|I have to renew my visa.|ฉันต้องต่อวีซ่า
passport-control|visa|วีซ่า|Do Thais need a visa for Japan?|คนไทยต้องขอวีซ่าไปญี่ปุ่นไหม
coin|fee|ค่าธรรมเนียม|There is a small fee.|มีค่าธรรมเนียมเล็กน้อย
printer|photocopy|สำเนาเอกสาร|Bring a photocopy of your ID card.|นำสำเนาบัตรประชาชนมาด้วย
identification-card|driving licence|ใบขับขี่|Can I see your driving licence?|ขอดูใบขับขี่หน่อย` },
    { th: 'คุยให้เป็นธรรมชาติ', en: 'Natural small talk', tip: 'วลีพวกนี้จำทั้งก้อนแล้วใช้ได้เลย ไม่ต้องแปลทีละคำ', words: `
ok-hand|no worries|ไม่เป็นไร, ไม่ต้องห่วง|Hey, no worries at all.|เฮ้ ไม่เป็นไรเลย
left-speech-bubble|by the way|ว่าแต่, อ้อแล้วก็|Oh, by the way, I met your brother.|อ้อ ว่าแต่ ฉันเจอพี่ชายคุณด้วย
sloth|take your time|ค่อย ๆ ทำ ไม่ต้องรีบ|There is no rush, take your time.|ไม่ต้องรีบ ค่อย ๆ ทำ
palms-up-together|up to you|แล้วแต่คุณ|Pizza or noodles, it is up to you.|พิซซ่าหรือก๋วยเตี๋ยว แล้วแต่คุณเลย
mobile-phone-with-arrow|keep in touch|ติดต่อกันไว้นะ|Let's keep in touch after this trip.|จบทริปนี้แล้วติดต่อกันไว้นะ
four-leaf-clover|good luck|ขอให้โชคดี|I wish you good luck with the interview.|ขอให้โชคดีกับการสัมภาษณ์นะ
person-shrugging|never mind|ช่างมันเถอะ|Well, never mind, we can try again.|เอาน่า ช่างมัน ลองใหม่ได้
party-popper|congratulations|ยินดีด้วย|Big congratulations on your new job!|ยินดีด้วยมาก ๆ กับงานใหม่` },
    { th: 'คำเชื่อมให้คุยลื่น', en: 'Joining ideas', tip: 'although กับ but ใช้พร้อมกันในประโยคเดียวไม่ได้ เลือกใช้คำเดียว', words: `
cloud-with-rain|although|ถึงแม้ว่า|Although it rained, we had fun.|ถึงฝนจะตก เราก็สนุก
left-right-arrow|however|อย่างไรก็ตาม|It is cheap. However, it is far.|มันถูก แต่ว่ามันไกล
counterclockwise-arrows-button|instead|แทน|Let's take the train instead.|นั่งรถไฟแทนกันเถอะ
prohibited|unless|เว้นแต่ว่า|Don't call unless it is urgent.|อย่าโทรมาเว้นแต่มีเรื่องด่วน
plus|including|รวมถึง|Everyone came, including my boss.|ทุกคนมา รวมถึงหัวหน้าฉันด้วย
bullseye|especially|โดยเฉพาะ|I love fruit, especially mangoes.|ฉันชอบผลไม้ โดยเฉพาะมะม่วง
warning|otherwise|ไม่อย่างนั้น|Hurry up, otherwise we will be late.|รีบหน่อย ไม่งั้นเราจะสาย
link|therefore|ดังนั้น|It was full. Therefore, we went home.|ที่เต็ม เราจึงกลับบ้าน` },
    { th: 'พูดให้หนักแน่น', en: 'Adding emphasis', tip: 'absolutely ตอบเดี่ยว ๆ ได้ แปลว่า แน่นอนที่สุด', words: `
hundred-points|definitely|แน่นอน|I will definitely be there.|ฉันไปแน่นอน
clapping-hands|absolutely|อย่างยิ่ง, แน่นอน|You are absolutely right.|คุณพูดถูกที่สุด
check-mark-button|completely|อย่างสิ้นเชิง|I completely forgot!|ฉันลืมสนิทเลย
thinking-face|probably|น่าจะ|It will probably rain later.|เดี๋ยวฝนน่าจะตก
high-voltage|immediately|ทันที|Please call me immediately.|กรุณาโทรหาฉันทันที
bullseye|exactly|ตรงเป๊ะ|That is exactly what I need.|นั่นแหละที่ฉันต้องการ
eyes|actually|จริง ๆ แล้ว|Actually, I don't eat meat.|จริง ๆ แล้วฉันไม่กินเนื้อ
folded-hands|hopefully|หวังว่า|Hopefully, it won't take long.|หวังว่าจะไม่นาน` },
    { th: 'สมัครงาน', en: 'Applying for a job', tip: 'apply for ตามด้วยงานที่สมัคร เช่น apply for this job', words: `
memo|apply|สมัคร|I want to apply for this job.|ฉันอยากสมัครงานนี้
envelope|cover letter|จดหมายสมัครงาน|Do I need a cover letter?|ต้องมีจดหมายสมัครงานไหม
page-facing-up|CV|ประวัติส่วนตัวสมัครงาน|Please send us your CV.|กรุณาส่งประวัติของคุณมาให้เรา
briefcase|full-time|เต็มเวลา|Is this a full-time job?|งานนี้ทำเต็มเวลาไหม
hammer-and-wrench|skill|ทักษะ|Cooking is a useful skill.|การทำอาหารเป็นทักษะที่มีประโยชน์
trophy|experience|ประสบการณ์|Do you have any experience?|คุณมีประสบการณ์ไหม
party-popper|employ|จ้างงาน|They employ fifty people.|เขาจ้างพนักงานห้าสิบคน
ladder|career|อาชีพ, เส้นทางอาชีพ|She started her career as a nurse.|เธอเริ่มอาชีพจากการเป็นพยาบาล` },
    { th: 'ชีวิตที่ทำงาน', en: 'Life at work', tip: 'ทำงานล่วงเวลาใช้ work overtime ไม่ใช่ do OT', words: `
hourglass-done|on time|ตรงเวลา|We finished the work on time.|เราทำงานเสร็จตรงเวลา
busts-in-silhouette|client|ลูกค้า (ของบริษัท)|I am meeting a client at two.|ฉันมีนัดกับลูกค้าตอนบ่ายสอง
clipboard|project|โครงการ|We are starting a new project.|เรากำลังเริ่มโครงการใหม่
bar-chart|chart|แผนภูมิ, กราฟ|This chart shows our sales.|แผนภูมินี้แสดงยอดขายของเรา
crescent-moon|overtime|ล่วงเวลา|I worked overtime all week.|ฉันทำโอทีมาทั้งสัปดาห์
sunrise|shift|กะทำงาน|My shift starts at six.|กะฉันเริ่มหกโมง
chart-increasing|pay rise|การขึ้นเงินเดือน|I want to ask for a pay rise.|ฉันอยากขอขึ้นเงินเดือน
waving-hand|notice|การแจ้งล่วงหน้า, ประกาศ|You must give a month's notice.|คุณต้องแจ้งล่วงหน้าหนึ่งเดือน` },
    { th: 'อาการเจ็บป่วย', en: 'Feeling unwell', tip: 'have a rash, have a cold อาการส่วนใหญ่ใช้ have a', words: `
face-with-spiral-eyes|dizzy|เวียนหัว|I feel dizzy when I stand up.|ฉันเวียนหัวเวลาลุกขึ้น
nauseated-face|be sick|อาเจียน, ป่วย|I think I am going to be sick.|ฉันว่าฉันจะอาเจียน
sneezing-face|allergy|ภูมิแพ้|I have an allergy to dust.|ฉันแพ้ฝุ่น
raised-hand|rash|ผื่น|This rash is really itchy.|ผื่นนี้คันมาก
drop-of-blood|bleed|เลือดออก|Does it bleed a lot?|เลือดออกเยอะไหม
bone|sprain|เคล็ด, แพลง|Did I break it or sprain it?|ฉันกระดูกหักหรือแค่แพลง
leg|cramp|ตะคริว|I have a cramp in my leg.|ฉันเป็นตะคริวที่ขา
flexed-biceps|feel better|รู้สึกดีขึ้น|I hope you feel better soon.|หวังว่าคุณจะดีขึ้นเร็ว ๆ` },
    { th: 'เริ่มมีบ้านเอง', en: 'Renting a home', tip: 'ค่ามัดจำ deposit จะได้คืนตอนย้ายออก ถ้าไม่มีอะไรเสียหาย', words: `
house|tenant|ผู้เช่า|The last tenant left in May.|ผู้เช่าคนก่อนย้ายออกเดือนพฤษภาคม
people-hugging|flatmate|เพื่อนร่วมห้องเช่า|I am looking for a flatmate.|ฉันกำลังหาเพื่อนร่วมห้อง
money-with-wings|deposit|เงินมัดจำ|You pay a deposit of two months.|มัดจำล่วงหน้าสองเดือน
memo|lease|สัญญาเช่า|Read the lease before you sign.|อ่านสัญญาเช่าก่อนเซ็น
couch-and-lamp|furniture|เฟอร์นิเจอร์|The flat comes with furniture.|ห้องมีเฟอร์นิเจอร์ให้
delivery-truck|move in|ย้ายเข้า|When can I move in?|ฉันย้ายเข้าได้เมื่อไร
houses|neighbourhood|ย่าน, ละแวกบ้าน|It is a quiet neighbourhood.|เป็นย่านที่เงียบสงบ
light-bulb|electricity|ไฟฟ้า|Is electricity included in the rent?|ค่าเช่ารวมค่าไฟหรือยัง` },
    { th: 'โลกของเรา', en: 'Our planet', tip: 'reduce, reuse, recycle คือ ลด ใช้ซ้ำ และรีไซเคิล', words: `
recycling-symbol|reuse|ใช้ซ้ำ|You can reuse this bag.|ถุงใบนี้ใช้ซ้ำได้
factory|smoke|ควัน|The factory makes a lot of smoke.|โรงงานปล่อยควันเยอะมาก
globe-showing-asia-australia|environment|สิ่งแวดล้อม|Plastic is bad for the environment.|พลาสติกไม่ดีต่อสิ่งแวดล้อม
wastebasket|waste|ของเสีย, สิ้นเปลือง|Don't waste water.|อย่าใช้น้ำสิ้นเปลือง
thermometer|climate|ภูมิอากาศ|The climate is getting hotter.|ภูมิอากาศร้อนขึ้นเรื่อย ๆ
chart-decreasing|reduce|ลด|We should reduce our waste.|เราควรลดขยะ
light-bulb|save energy|ประหยัดพลังงาน|Turn off the lights to save energy.|ปิดไฟเพื่อประหยัดพลังงาน
sun|solar power|พลังงานแสงอาทิตย์|Our house runs on solar power.|บ้านเราใช้พลังงานแสงอาทิตย์` },
    { th: 'ธรรมชาติและภัยพิบัติ', en: 'Nature at its strongest', tip: 'คำว่า thunder คือเสียงฟ้าร้อง ส่วน lightning คือแสงฟ้าแลบ', words: `
mountain|landslide|ดินถล่ม|The landslide blocked the road.|ดินถล่มปิดถนน
water-wave|tsunami|สึนามิ|The tsunami warning is over.|ประกาศเตือนสึนามิจบแล้ว
cloud-with-lightning-and-rain|thunder|ฟ้าร้อง|My dog is afraid of thunder.|หมาฉันกลัวเสียงฟ้าร้อง
volcano|volcano|ภูเขาไฟ|The volcano is still active.|ภูเขาไฟลูกนี้ยังไม่ดับ
palm-tree|jungle|ป่าดงดิบ|They walked through the jungle.|พวกเขาเดินผ่านป่าดงดิบ
desert|desert|ทะเลทราย|It never rains in this desert.|ทะเลทรายนี้ฝนไม่เคยตก
beach-with-umbrella|coast|ชายฝั่ง|We drove along the coast.|เราขับรถเลียบชายฝั่ง
sunrise|sunrise|พระอาทิตย์ขึ้น|We got up to see the sunrise.|เราตื่นมาดูพระอาทิตย์ขึ้น` },
    { th: 'ข่าวและสื่อ', en: 'In the news', tip: 'news นับเป็นเอกพจน์ เช่น The news is good.', words: `
newspaper|article|บทความ|I read an article about sleep.|ฉันอ่านบทความเรื่องการนอน
microphone|reporter|ผู้สื่อข่าว|A reporter asked him a question.|ผู้สื่อข่าวถามคำถามเขา
satellite-antenna|breaking news|ข่าวด่วน|We have some breaking news.|เรามีข่าวด่วน
classical-building|politician|นักการเมือง|The politician promised lower prices.|นักการเมืองสัญญาว่าราคาจะลดลง
ballot-box-with-ballot|vote|ลงคะแนนเสียง|Everyone should vote on Sunday.|ทุกคนควรไปเลือกตั้งวันอาทิตย์
police-car-light|crime|อาชญากรรม|There is not much crime here.|ที่นี่อาชญากรรมไม่มาก
chart-increasing|economy|เศรษฐกิจ|The economy is getting better.|เศรษฐกิจกำลังดีขึ้น
busts-in-silhouette|citizen|พลเมือง|Every citizen has rights.|พลเมืองทุกคนมีสิทธิ` },
    { th: 'เรียนและสอบ', en: 'Study and exams', tip: 'สอบผ่านใช้ pass an exam ส่วน take an exam แปลว่าเข้าสอบ', words: `
person-running|attend|เข้าร่วม, เข้าเรียน|I attend evening classes.|ฉันเรียนภาคค่ำ
open-book|revise|ทบทวนบทเรียน|I have to revise for the exam.|ฉันต้องอ่านทบทวนก่อนสอบ
check-mark-button|pass|สอบผ่าน|Did you pass your driving test?|สอบใบขับขี่ผ่านไหม
cross-mark|fail|สอบตก, ล้มเหลว|Don't worry if you fail.|ไม่ต้องกังวลถ้าสอบตก
graduation-cap|degree|ปริญญา|She has a degree in science.|เธอจบปริญญาวิทยาศาสตร์
scroll|certificate|ใบรับรอง|You get a certificate at the end.|จบแล้วจะได้ใบรับรอง
books|subject|วิชา, หัวข้อ|What was your favourite subject?|วิชาโปรดของคุณคืออะไร
bar-chart|result|ผลลัพธ์|I am waiting for my result.|ฉันกำลังรอผลสอบ` },
    { th: 'เงินเข้า เงินออก', en: 'Money in, money out', tip: 'pay in cash คือจ่ายเงินสด ส่วน pay in instalments คือผ่อนจ่าย', words: `
money-bag|income|รายได้|My income changes every month.|รายได้ฉันเปลี่ยนทุกเดือน
coin|cash back|เงินคืน|You get ten baht cash back.|คุณได้เงินคืนสิบบาท
calendar|instalment|เงินผ่อนแต่ละงวด|Each instalment is two thousand baht.|ผ่อนงวดละสองพันบาท
bank|pay back|ใช้คืน|I will pay back the money soon.|ฉันจะคืนเงินเร็ว ๆ นี้
balance-scale|balance|ยอดคงเหลือ, สมดุล|I checked my bank balance.|ฉันเช็กยอดเงินในบัญชี
shield|insurance|ประกัน|Do you have travel insurance?|มีประกันการเดินทางไหม
wrapped-gift|good value|คุ้มราคา|This set is good value.|ชุดนี้คุ้มราคา
money-with-wings|debt|หนี้|He finally paid off his debt.|ในที่สุดเขาก็ใช้หนี้หมด` },
    { th: 'อธิบายสิ่งของ', en: 'Describing things', tip: 'ไม่รู้ชื่อสิ่งของ บอกลักษณะแทนได้ เช่น It is a tiny plastic thing.', words: `
elephant|huge|ใหญ่มหึมา|They live in a huge house.|พวกเขาอยู่บ้านหลังใหญ่มาก
ant|tiny|เล็กจิ๋ว|The screw is tiny.|นอตตัวนี้เล็กจิ๋ว
cactus|rough|หยาบ, ขรุขระ|The wall feels rough.|ผนังจับแล้วหยาบ
teddy-bear|soft|นุ่ม|This pillow is so soft.|หมอนใบนี้นุ่มมาก
kitchen-knife|sharp|คม|Careful, that knife is sharp.|ระวัง มีดเล่มนั้นคม
soap|smooth|เรียบ, ลื่น|Your skin is so smooth.|ผิวคุณเรียบเนียนจัง
wine-glass|fragile|แตกง่าย|Be careful, it is fragile.|ระวังนะ มันแตกง่าย
gem-stone|rare|หายาก|This stamp is very rare.|แสตมป์ดวงนี้หายากมาก` },
    { th: 'เปลี่ยนแปลง', en: 'Things that change', tip: 'improve ใช้กับทักษะที่ดีขึ้น เช่น My English has improved.', words: `
chart-increasing|improve|ทำให้ดีขึ้น|I want to improve my English.|ฉันอยากให้ภาษาอังกฤษดีขึ้น
butterfly|become|กลายเป็น|She wants to become a doctor.|เธออยากเป็นหมอ
up-arrow|increase|เพิ่มขึ้น|Prices increase every year.|ราคาขึ้นทุกปี
wrapped-gift|replace|เปลี่ยนใหม่, แทนที่|We need to replace the battery.|เราต้องเปลี่ยนแบตเตอรี่
hourglass-done|disappear|หายไป|Where did he disappear to?|เขาหายไปไหน
seedling|develop|พัฒนา|Children develop at different speeds.|เด็ก ๆ พัฒนาเร็วช้าต่างกัน
counterclockwise-arrows-button|switch|สลับ, เปลี่ยน|Can we switch seats?|ขอสลับที่นั่งได้ไหม
lizard|adapt|ปรับตัว|You will adapt to the new city.|เดี๋ยวคุณก็ปรับตัวกับเมืองใหม่ได้` },
    { th: 'ช่วยแก้ปัญหา', en: 'Solving problems', tip: 'advise เป็นกริยา ส่วน advice คือคำแนะนำ และไม่เติม s', words: `
puzzle-piece|solve|แก้ปัญหา|We can solve this together.|เราแก้เรื่องนี้ด้วยกันได้
light-bulb|solution|ทางแก้|I think I have a solution.|ฉันว่าฉันมีทางแก้
magnifying-glass-tilted-left|work out|คิดออก, ไปได้สวย|I can't work out this map.|ฉันดูแผนที่นี้ไม่ออก
speech-balloon|advise|ให้คำแนะนำ|What do you advise me to do?|คุณแนะนำให้ฉันทำอย่างไร
raised-hand|avoid|หลีกเลี่ยง|Let's avoid the traffic.|เลี่ยงรถติดกันเถอะ
shield|prevent|ป้องกัน|A mask can prevent colds.|หน้ากากช่วยป้องกันหวัดได้
backhand-index-pointing-up|choice|ตัวเลือก, ทางเลือก|You made a good choice.|คุณเลือกได้ดี
red-question-mark|reason|เหตุผล|There must be a reason.|มันต้องมีเหตุผล` },
    { th: 'ความสัมพันธ์', en: 'Getting along', tip: 'get on with someone แปลว่าเข้ากับใครได้ดี', words: `
red-heart|best friend|เพื่อนสนิทที่สุด|She has been my best friend for years.|เธอเป็นเพื่อนสนิทฉันมาหลายปี
people-hugging|get on|เข้ากันได้|We get on really well.|เราเข้ากันได้ดีมาก
angry-face|argue|เถียง, ทะเลาะ|They argue about money.|พวกเขาทะเลาะกันเรื่องเงิน
folded-hands|forgive|ให้อภัย|Please forgive me.|ยกโทษให้ฉันนะ
shushing-face|secret|ความลับ|Can you keep a secret?|คุณเก็บความลับได้ไหม
sparkling-heart|relationship|ความสัมพันธ์|They have a strong relationship.|พวกเขาสัมพันธ์กันแน่นแฟ้น
glowing-star|respect|เคารพ, นับถือ|I really respect her.|ฉันนับถือเธอมาก
crossed-fingers|promise|สัญญา (ให้คำมั่น)|I promise I will call you.|ฉันสัญญาว่าจะโทรหา` },
    { th: 'ถูก ผิด กฎหมาย', en: 'Rules and the law', tip: 'illegal คือผิดกฎหมาย เติม il- ข้างหน้า legal', words: `
balance-scale|law|กฎหมาย|It is against the law.|มันผิดกฎหมาย
prohibited|illegal|ผิดกฎหมาย|It is illegal to park here.|จอดตรงนี้ผิดกฎหมาย
police-officer|arrest|จับกุม|Did the police arrest him?|ตำรวจจับเขาไหม
receipt|fine|ค่าปรับ|I had to pay a fine.|ฉันต้องเสียค่าปรับ
locked|prison|เรือนจำ|He spent a year in prison.|เขาติดคุกหนึ่งปี
judge|judge|ผู้พิพากษา, ตัดสิน|Don't judge people by their clothes.|อย่าตัดสินคนจากเสื้อผ้า
magnifying-glass-tilted-right|proof|หลักฐาน|Do you have any proof?|คุณมีหลักฐานไหม
ok-hand|permission|การอนุญาต|You need permission to film here.|ถ่ายวิดีโอที่นี่ต้องขออนุญาต` },
    { th: 'ใช้เทคโนโลยี', en: 'Using technology', tip: 'ปิดแล้วเปิดใหม่พูดว่า restart หรือ turn it off and on again', words: `
floppy-disk|software|ซอฟต์แวร์|This software is easy to use.|ซอฟต์แวร์นี้ใช้ง่าย
laptop|device|อุปกรณ์|Connect your device to the wifi.|เชื่อมต่ออุปกรณ์กับไวไฟ
gear|storage|พื้นที่เก็บข้อมูล|My phone storage is full.|พื้นที่ในมือถือฉันเต็ม
robot|artificial intelligence|ปัญญาประดิษฐ์|Is artificial intelligence always right?|ปัญญาประดิษฐ์ถูกเสมอไหม
electric-plug|plug in|เสียบปลั๊ก|Did you plug in the charger?|เสียบสายชาร์จหรือยัง
bug|bug|ข้อผิดพลาดในโปรแกรม|There is a bug in this app.|แอปนี้มีข้อผิดพลาด
framed-picture|screenshot|ภาพหน้าจอ|Send me a screenshot of it.|แคปหน้าจอส่งมาให้หน่อย
backhand-index-pointing-down|scroll down|เลื่อนลง|Scroll down to see more.|เลื่อนลงเพื่อดูเพิ่ม` },
    { th: 'กริยาวลีใช้บ่อย', en: 'Phrasal verbs to know', tip: 'คำพวกนี้แปลตรงตัวไม่ได้ ให้จำทั้งก้อน', words: `
telephone-receiver|call off|ยกเลิก|They had to call off the match.|เขาต้องยกเลิกการแข่งขัน
running-shoe|catch up|ตามให้ทัน|Go ahead, I will catch up.|ไปก่อนเลย เดี๋ยวฉันตามไป
person-walking|run into|บังเอิญเจอ|I often run into her there.|ฉันบังเอิญเจอเธอที่นั่นบ่อย
clipboard|deal with|จัดการ, รับมือกับ|I will deal with it tomorrow.|พรุ่งนี้ฉันจะจัดการเรื่องนี้
person-shrugging|put up with|ทนกับ|I can't put up with this noise.|ฉันทนเสียงนี้ไม่ไหว
bed|stay up|นอนดึก, ไม่นอน|Don't stay up too late.|อย่านอนดึกเกินไป
detective|look into|ตรวจสอบ, หาข้อมูล|I will look into it for you.|เดี๋ยวฉันตรวจสอบเรื่องนี้ให้
broom|sort out|จัดการให้เรียบร้อย|Let me sort out the tickets.|เดี๋ยวฉันจัดการเรื่องตั๋วเอง` },
    { th: 'มารยาทในสังคม', en: 'Being polite', tip: 'excuse me ใช้เรียกความสนใจ ส่วน sorry ใช้ขอโทษ', words: `
open-hands|manners|มารยาท|Your kids have lovely manners.|ลูก ๆ คุณมารยาทดีมาก
heart-hands|appreciate|ซาบซึ้ง, ขอบคุณ|I really appreciate your help.|ขอบคุณมากที่ช่วย
person-raising-hand|interrupt|ขัดจังหวะ|Sorry to interrupt you.|ขอโทษที่ขัดจังหวะ
face-with-hand-over-mouth|rude|หยาบคาย|That was a rude question.|นั่นเป็นคำถามที่เสียมารยาท
waving-hand|greet|ทักทาย|We greet people with a smile.|เราทักทายผู้คนด้วยรอยยิ้ม
love-letter|invitation|คำเชิญ|Thank you for the invitation.|ขอบคุณที่เชิญ
wrapped-gift|offer|เสนอ, ข้อเสนอ|That is a very kind offer.|เป็นข้อเสนอที่ใจดีมาก
bouquet|congratulate|แสดงความยินดี|I want to congratulate you both.|ฉันขอแสดงความยินดีกับทั้งคู่` },
    { th: 'เป้าหมายและความสำเร็จ', en: 'Goals and success', tip: 'succeed เป็นกริยา ส่วน success คือความสำเร็จ', words: `
bullseye|ambition|ความใฝ่ฝัน|My ambition is to open a café.|ความใฝ่ฝันของฉันคือเปิดร้านกาแฟ
trophy|succeed|ประสบความสำเร็จ|I know you will succeed.|ฉันรู้ว่าคุณจะสำเร็จ
flexed-biceps|effort|ความพยายาม|Thanks for all your effort.|ขอบคุณสำหรับความพยายาม
mountain|challenge|ความท้าทาย|I love a new challenge.|ฉันชอบความท้าทายใหม่ ๆ
chart-increasing|progress|ความคืบหน้า|You are making good progress.|คุณก้าวหน้าไปมาก
seedling|potential|ศักยภาพ|You have a lot of potential.|คุณมีศักยภาพมาก
glowing-star|confidence|ความมั่นใจ|Speaking gives you confidence.|การพูดทำให้มั่นใจขึ้น
person-climbing|give it a try|ลองดู|Come on, give it a try!|เอาน่า ลองดูสักครั้ง` },
    { th: 'บ้านเมืองและผู้คน', en: 'Country and people', tip: 'the public คือประชาชนทั่วไป', words: `
busts-in-silhouette|society|สังคม|Our society is changing fast.|สังคมเราเปลี่ยนเร็วมาก
globe-with-meridians|nation|ชาติ|The whole nation watched the match.|คนทั้งชาติดูแมตช์นี้
classical-building|president|ประธานาธิบดี, ประธาน|The president gave a speech.|ประธานาธิบดีกล่าวสุนทรพจน์
office-building|department|แผนก, กรม|Which department do you work in?|คุณทำงานแผนกไหน
crown|leader|ผู้นำ|She is a natural leader.|เธอเป็นผู้นำโดยธรรมชาติ
people-hugging|member|สมาชิก|Are you a member of the club?|คุณเป็นสมาชิกคลับไหม
military-helmet|army|กองทัพ|He joined the army at twenty.|เขาเป็นทหารตอนอายุยี่สิบ
cityscape|capital|เมืองหลวง|Tokyo is the capital of Japan.|โตเกียวเป็นเมืองหลวงของญี่ปุ่น` },
    { th: 'เพศ วัย และตัวตน', en: 'Who we are', tip: 'identity คือตัวตน ส่วน ID คือบัตรประจำตัว', words: `
bust-in-silhouette|identity|ตัวตน|Language is part of our identity.|ภาษาเป็นส่วนหนึ่งของตัวตนเรา
yin-yang|gender|เพศ|The job is open to any gender.|งานนี้รับทุกเพศ
older-person|generation|รุ่น, เจเนอเรชัน|My generation grew up with phones.|คนรุ่นฉันโตมากับมือถือ
person-standing|human|มนุษย์|We all make mistakes, we are human.|ใคร ๆ ก็พลาดได้ เราเป็นมนุษย์
globe-showing-europe-africa|native|เจ้าของภาษา, พื้นเมือง|She is a native speaker.|เธอเป็นเจ้าของภาษา
child|youth|วัยเยาว์, เยาวชน|He played football in his youth.|สมัยหนุ่มเขาเล่นฟุตบอล
performing-arts|personality|บุคลิก|He has a great personality.|เขาบุคลิกดีมาก
index-pointing-up|individual|รายบุคคล|Each individual is different.|แต่ละคนไม่เหมือนกัน` },
    { th: 'ศาสนาและความเชื่อ', en: 'Belief', tip: 'believe in แปลว่าเชื่อว่ามีจริง หรือศรัทธา', words: `
folded-hands|religion|ศาสนา|We never talk about religion.|เราไม่เคยคุยเรื่องศาสนา
place-of-worship|holy|ศักดิ์สิทธิ์|This is a holy place.|ที่นี่เป็นสถานที่ศักดิ์สิทธิ์
candle|prayer|บทสวด, คำอธิษฐาน|She said a short prayer.|เธอสวดภาวนาสั้น ๆ
dove|soul|จิตวิญญาณ|Music is good for the soul.|ดนตรีดีต่อจิตใจ
sparkles|spirit|จิตใจ, วิญญาณ|I love your team spirit.|ฉันชอบความเป็นทีมของคุณ
cloud|heaven|สวรรค์|This cake is heaven!|เค้กนี้อร่อยราวกับสวรรค์
latin-cross|faith|ศรัทธา|Have a little faith in me.|เชื่อใจฉันหน่อยสิ
wedding|ceremony|พิธี|The ceremony lasted an hour.|พิธีใช้เวลาหนึ่งชั่วโมง` },
    { th: 'ประเพณีและวัฒนธรรม', en: 'Culture', tip: 'traditional ใช้บอกของดั้งเดิม เช่น traditional food', words: `
lotus|culture|วัฒนธรรม|I want to learn about Thai culture.|ฉันอยากเรียนรู้วัฒนธรรมไทย
moon-cake|tradition|ประเพณี|It is a family tradition.|มันเป็นธรรมเนียมของครอบครัว
amphora|ancient|โบราณ|This is an ancient city.|นี่คือเมืองโบราณ
sari|traditional|ดั้งเดิม|She wore a traditional dress.|เธอใส่ชุดประจำชาติ
flute|folk music|ดนตรีพื้นบ้าน|My grandpa loves folk music.|ปู่ฉันชอบเพลงพื้นบ้าน
castle|royal|เกี่ยวกับราชวงศ์|We visited the royal palace.|เราไปเที่ยวพระราชวัง
classical-building|palace|วัง|The palace is open to visitors.|วังเปิดให้เข้าชม
globe-showing-asia-australia|international|นานาชาติ|It is an international school.|เป็นโรงเรียนนานาชาติ` },
    { th: 'อาชญากรรม', en: 'Crime and danger', tip: 'steal ใช้กับของ rob ใช้กับคนหรือสถานที่', words: `
detective|criminal|อาชญากร|The criminal is in jail.|อาชญากรอยู่ในคุก
bank|rob|ปล้น|They tried to rob a bank.|พวกเขาพยายามปล้นธนาคาร
knocked-out-face|murder|ฆาตกรรม|The book is about a murder.|หนังสือเล่มนี้เกี่ยวกับฆาตกรรม
crossed-swords|weapon|อาวุธ|A knife can be a weapon.|มีดก็เป็นอาวุธได้
locked|jail|คุก|He spent a night in jail.|เขาติดคุกหนึ่งคืน
face-with-head-bandage|victim|เหยื่อ|The victim is safe now.|เหยื่อปลอดภัยแล้ว
fire|attack|โจมตี|The dog didn't attack anyone.|หมาไม่ได้ทำร้ายใคร
boxing-glove|violence|ความรุนแรง|There is too much violence in films.|ในหนังมีความรุนแรงมากเกินไป` },
    { th: 'ความปลอดภัยและความเสี่ยง', en: 'Risk and safety', tip: 'take a risk คือยอมเสี่ยง', words: `
warning|risk|ความเสี่ยง|It is worth the risk.|คุ้มที่จะเสี่ยง
shield|security|การรักษาความปลอดภัย|Airport security was slow today.|วันนี้ตรวจความปลอดภัยที่สนามบินช้า
ring-buoy|safety|ความปลอดภัย|Safety comes first.|ความปลอดภัยต้องมาก่อน
collision|damage|ความเสียหาย|The storm caused a lot of damage.|พายุทำความเสียหายมาก
skull|threat|ภัยคุกคาม|The snake is not a threat.|งูตัวนี้ไม่เป็นอันตราย
red-exclamation-mark|alert|แจ้งเตือน, ตื่นตัว|I got a weather alert.|ฉันได้รับแจ้งเตือนสภาพอากาศ
person-running|escape|หนี|We need to escape the heat.|เราต้องหนีร้อน
helicopter|survive|รอดชีวิต|How did they survive?|พวกเขารอดมาได้อย่างไร` },
    { th: 'แพทย์และโรค', en: 'Health matters', tip: 'disease ใช้กับโรคที่มีชื่อ ส่วน illness ใช้กับอาการป่วยทั่วไป', words: `
microbe|disease|โรค|Is it a serious disease?|เป็นโรคร้ายแรงไหม
thermometer|illness|ความเจ็บป่วย|He missed work because of illness.|เขาขาดงานเพราะป่วย
reminder-ribbon|cancer|มะเร็ง|She beat cancer last year.|ปีที่แล้วเธอเอาชนะมะเร็งได้
pill|drug|ยา, ยาเสพติด|This drug can make you sleepy.|ยานี้อาจทำให้ง่วง
hospital|treatment|การรักษา|The treatment is working.|การรักษาได้ผล
stethoscope|medical|ทางการแพทย์|I need medical help.|ฉันต้องการความช่วยเหลือทางการแพทย์
microscope|virus|ไวรัส|The virus spreads fast.|ไวรัสแพร่เร็ว
flexed-biceps|cure|รักษาหาย|There is no cure for a cold.|ไข้หวัดไม่มียารักษาให้หายขาด` },
    { th: 'กายและใจ', en: 'Body and mind', tip: 'mental health คือสุขภาพจิต', words: `
brain|mental|ทางจิตใจ|Take care of your mental health.|ดูแลสุขภาพจิตด้วย
person-lifting-weights|physical|ทางร่างกาย|It is a very physical job.|เป็นงานที่ใช้แรงมาก
mechanical-arm|muscle|กล้ามเนื้อ|I pulled a muscle.|กล้ามเนื้อฉันอักเสบ
flexed-biceps|strength|ความแข็งแรง, จุดแข็ง|I have no strength left.|ฉันไม่มีแรงเหลือแล้ว
balance-scale|weight|น้ำหนัก|I want to lose some weight.|ฉันอยากลดน้ำหนัก
straight-ruler|height|ความสูง|What is your height?|คุณสูงเท่าไร
wilted-flower|weak|อ่อนแอ|My legs feel weak.|ขาฉันไม่มีแรง
pensive-face|depression|ภาวะซึมเศร้า|Many people live with depression.|หลายคนอยู่กับโรคซึมเศร้า` },
    { th: 'อารมณ์เป็นคำนาม', en: 'Naming emotions', tip: 'คำนามอารมณ์หลายคำลงท้าย -ness เช่น happiness, sadness', words: `
grinning-face|happiness|ความสุข|Money can't buy happiness.|เงินซื้อความสุขไม่ได้
face-with-steam-from-nose|anger|ความโกรธ|He shouted in anger.|เขาตะโกนด้วยความโกรธ
fearful-face|fear|ความกลัว|My biggest fear is flying.|ฉันกลัวการบินที่สุด
partying-face|joy|ความเบิกบาน|The kids jumped for joy.|เด็ก ๆ กระโดดด้วยความดีใจ
clapping-hands|pride|ความภูมิใจ|She smiled with pride.|เธอยิ้มอย่างภูมิใจ
fire|passion|ความหลงใหล|Cooking is my passion.|ฉันหลงใหลการทำอาหาร
face-with-hand-over-mouth|shame|ความน่าเสียดาย, ความอับอาย|What a shame!|น่าเสียดายจัง
two-hearts|friendship|มิตรภาพ|Our friendship means a lot.|มิตรภาพของเรามีความหมายมาก` },
    { th: 'ความรู้สึกต่อสิ่งต่าง ๆ', en: 'Reactions', tip: 'คำลงท้าย -ing ใช้กับสิ่งของ ลงท้าย -ed ใช้กับคน', words: `
star-struck|incredible|น่าเหลือเชื่อ|The view is incredible.|วิวเหลือเชื่อมาก
glowing-star|awesome|เจ๋งมาก|That is awesome news!|ข่าวดีสุด ๆ
melting-face|weird|แปลกประหลาด|This soup tastes weird.|ซุปนี้รสแปลก ๆ
face-with-rolling-eyes|annoying|น่ารำคาญ|That noise is so annoying.|เสียงนั้นน่ารำคาญมาก
face-screaming-in-fear|scary|น่ากลัว|The film was really scary.|หนังน่ากลัวมาก
grimacing-face|painful|เจ็บปวด|My tooth is very painful.|ฟันฉันปวดมาก
smiling-face-with-hearts|attractive|มีเสน่ห์|He is an attractive man.|เขาเป็นผู้ชายมีเสน่ห์
clown-face|ridiculous|ไร้สาระ, น่าขัน|You look ridiculous in that hat.|ใส่หมวกนั่นแล้วดูตลก` },
    { th: 'พูดและแสดงออก', en: 'Expressing yourself', tip: 'express yourself คือแสดงความรู้สึกหรือความคิดออกมา', words: `
performing-arts|express|แสดงออก|It is hard to express my feelings.|ฉันแสดงความรู้สึกไม่เก่ง
memo|mention|กล่าวถึง|Did I mention the price?|ฉันบอกราคาหรือยัง
speech-balloon|respond|ตอบสนอง|Please respond by Friday.|กรุณาตอบภายในวันศุกร์
raising-hands|admit|ยอมรับผิด|I admit I was wrong.|ฉันยอมรับว่าฉันผิด
shushing-face|deny|ปฏิเสธว่าไม่จริง|He will deny everything.|เขาจะปฏิเสธทุกอย่าง
grimacing-face|swear|สบถ, สาบาน|I swear I didn't do it.|ฉันสาบานว่าไม่ได้ทำ
index-pointing-at-the-viewer|blame|โทษ|Don't blame me.|อย่ามาโทษฉัน
clapping-hands|praise|ชมเชย|Everyone needs some praise.|ทุกคนต้องการคำชม` },
    { th: 'สื่อสารให้เข้าใจ', en: 'Clear communication', tip: 'in detail คืออย่างละเอียด', words: `
satellite-antenna|communication|การสื่อสาร|Good communication is the key.|การสื่อสารที่ดีคือกุญแจสำคัญ
magnifying-glass-tilted-left|detail|รายละเอียด|Tell me every detail.|เล่ามาให้หมดทุกรายละเอียด
light-bulb|explanation|คำอธิบาย|I need an explanation.|ฉันต้องการคำอธิบาย
page-facing-up|statement|คำแถลง, รายการเดินบัญชี|I need a bank statement.|ฉันต้องใช้รายการเดินบัญชี
speech-balloon|comment|ความเห็น|She left a comment on my photo.|เธอคอมเมนต์รูปฉัน
speaking-head|discussion|การพูดคุยหารือ|We had a long discussion.|เราคุยกันนาน
telephone|contact|ติดต่อ|You can contact me by email.|ติดต่อฉันทางอีเมลได้
scroll|brief|สั้นกระชับ|Please keep it brief.|ขอสั้น ๆ นะ` },
    { th: 'ข้อตกลงและความขัดแย้ง', en: 'Agreement and conflict', tip: 'reach an agreement คือตกลงกันได้', words: `
handshake|agreement|ข้อตกลง|We reached an agreement.|เราตกลงกันได้แล้ว
crossed-swords|conflict|ความขัดแย้ง|I try to avoid conflict.|ฉันพยายามเลี่ยงความขัดแย้ง
speaking-head|debate|ถกเถียง|We had a debate about it.|เราถกเถียงเรื่องนี้กัน
no-entry|reject|ปฏิเสธ, ไม่รับ|The bank may reject your request.|ธนาคารอาจปฏิเสธคำขอ
raised-hand|request|คำขอ|I have a small request.|ฉันมีเรื่องขอเล็กน้อย
check-mark-button|approve|อนุมัติ|My boss must approve it.|หัวหน้าฉันต้องอนุมัติก่อน
megaphone|demand|เรียกร้อง, ความต้องการ|The workers demand better pay.|คนงานเรียกร้องค่าจ้างที่ดีขึ้น
thumbs-up|support|สนับสนุน|I will always support you.|ฉันจะสนับสนุนคุณเสมอ` },
    { th: 'คิดวิเคราะห์', en: 'Thinking it through', tip: 'make sense of คือทำความเข้าใจ', words: `
brain|knowledge|ความรู้|Knowledge is power.|ความรู้คือพลัง
light-bulb|intelligence|สติปัญญา|Dogs have great intelligence.|หมาฉลาดมาก
owl|wise|ฉลาดรอบรู้|My grandma is very wise.|ยายฉันรอบรู้มาก
balance-scale|comparison|การเปรียบเทียบ|It is not a fair comparison.|เปรียบแบบนี้ไม่ยุติธรรม
puzzle-piece|complex|ซับซ้อน|The rules are too complex.|กฎซับซ้อนเกินไป
gear|logic|ตรรกะ|I don't follow your logic.|ฉันตามเหตุผลคุณไม่ทัน
memo|summary|สรุป|Write a short summary.|เขียนสรุปสั้น ๆ
magnifying-glass-tilted-right|suspect|สงสัย|I suspect he is lying.|ฉันสงสัยว่าเขาโกหก` },
    { th: 'วางแผนและลงมือ', en: 'Plans and action', tip: 'on purpose แปลว่า โดยตั้งใจ', words: `
round-pushpin|purpose|จุดประสงค์|What is the purpose of your visit?|จุดประสงค์การมาเยือนคืออะไร
chess-pawn|strategy|กลยุทธ์|We need a new strategy.|เราต้องมีกลยุทธ์ใหม่
bullseye|target|เป้า|We reached our target.|เราทำได้ตามเป้า
rocket|action|การลงมือทำ|It is time for action.|ถึงเวลาลงมือทำแล้ว
gear|process|กระบวนการ|It is a slow process.|เป็นกระบวนการที่ช้า
test-tube|method|วิธีการ|This method works for me.|วิธีนี้ได้ผลกับฉัน
flexed-biceps|attempt|ความพยายาม|It was my first attempt.|นี่เป็นครั้งแรกที่ฉันลองทำ
stopwatch|instantly|ทันที|I fell asleep instantly.|ฉันหลับทันที` },
    { th: 'มีได้ ทำได้', en: 'Ability', tip: 'be able to ใช้แทน can ได้ทุกกาล', words: `
person-cartwheeling|able|สามารถ|I won't be able to come.|ฉันคงมาไม่ได้
no-entry|unable|ไม่สามารถ|We are unable to help.|เราไม่สามารถช่วยได้
trophy|ability|ความสามารถ|She has a natural ability.|เธอมีความสามารถโดยธรรมชาติ
star|talent|พรสวรรค์|Your son has real talent.|ลูกคุณมีพรสวรรค์จริง ๆ
brain|capable|มีความสามารถพอ|You are capable of more.|คุณทำได้มากกว่านี้
hammer-and-wrench|technique|เทคนิค|He taught me a new technique.|เขาสอนเทคนิคใหม่ให้ฉัน
artist-palette|creative|มีความคิดสร้างสรรค์|She is very creative.|เธอมีความคิดสร้างสรรค์มาก
graduation-cap|expert|ผู้เชี่ยวชาญ|I am not an expert.|ฉันไม่ใช่ผู้เชี่ยวชาญ` },
    { th: 'แข่งขัน', en: 'Competition', tip: 'come first คือได้ที่หนึ่ง', words: `
trophy|competition|การแข่งขัน|She won the singing competition.|เธอชนะประกวดร้องเพลง
1st-place-medal|champion|แชมป์|He is the world champion.|เขาเป็นแชมป์โลก
crossed-flags|victory|ชัยชนะ|It was an easy victory.|เป็นชัยชนะที่ง่ายดาย
boxing-glove|beat|เอาชนะ|You can't beat me!|คุณเอาชนะฉันไม่ได้หรอก
sports-medal|medal|เหรียญรางวัล|She won a gold medal.|เธอได้เหรียญทอง
wrapped-gift|prize|รางวัล|First prize is a car.|รางวัลที่หนึ่งคือรถ
stadium|tournament|ทัวร์นาเมนต์|The tournament starts today.|ทัวร์นาเมนต์เริ่มวันนี้
running-shoe|athlete|นักกีฬา|She trains like an athlete.|เธอฝึกหนักราวกับนักกีฬา` },
    { th: 'ได้ เสีย เปลี่ยนมือ', en: 'Giving and getting', tip: 'provide สุภาพและเป็นทางการกว่า give', words: `
inbox-tray|receive|ได้รับ|Did you receive my email?|ได้รับอีเมลฉันไหม
outbox-tray|provide|จัดหาให้|We provide free wifi.|เรามีไวไฟให้ฟรี
bellhop-bell|serve|เสิร์ฟ, ให้บริการ|They serve breakfast until ten.|เขาเสิร์ฟอาหารเช้าถึงสิบโมง
shopping-bags|supply|จัดหา, เสบียง|Our water supply is low.|น้ำของเราเหลือน้อย
gem-stone|belong|เป็นของ|Does this belong to you?|อันนี้เป็นของคุณไหม
key|own|เป็นเจ้าของ|Do you own this car?|รถคันนี้ของคุณเหรอ
trophy|deserve|สมควรได้รับ|You deserve a rest.|คุณควรได้พัก
magnet|gain|ได้มา, เพิ่มขึ้น|You will gain experience.|คุณจะได้ประสบการณ์` },
    { th: 'ขนาดของการเปลี่ยน', en: 'Trends', tip: 'rise ขึ้นเอง ส่วน raise ต้องมีคนทำให้ขึ้น', words: `
chart-increasing|rise|เพิ่มสูงขึ้น|Prices always rise in summer.|ราคาขึ้นทุกหน้าร้อน
seedling|growth|การเติบโต|The company saw strong growth.|บริษัทเติบโตดีมาก
bar-chart|average|เฉลี่ย|The average age is thirty.|อายุเฉลี่ยคือสามสิบ
hundred-points|percent|เปอร์เซ็นต์|Ten percent off today!|วันนี้ลดสิบเปอร์เซ็นต์
abacus|amount|จำนวน|Pay the full amount.|จ่ายเต็มจำนวน
receipt|total|ยอดรวม|The total is five hundred baht.|ยอดรวมห้าร้อยบาท
up-arrow|maximum|สูงสุด|The maximum is ten people.|สูงสุดสิบคน
down-arrow|minimum|ขั้นต่ำ|Is there a minimum order?|มียอดสั่งขั้นต่ำไหม` },
    { th: 'ธุรกิจและอุตสาหกรรม', en: 'Business world', tip: 'industry คืออุตสาหกรรมหรือวงการ เช่น the film industry', words: `
factory|industry|อุตสาหกรรม, วงการ|He works in the film industry.|เขาทำงานในวงการหนัง
package|product|ผลิตภัณฑ์|This product is new.|ผลิตภัณฑ์นี้ใหม่
bellhop-bell|service|บริการ|The service here is great.|บริการที่นี่ดีมาก
passenger-ship|trade|การค้า|Trade between us is growing.|การค้าระหว่างเราเติบโต
gear|produce|ผลิต|They produce milk here.|ที่นี่ผลิตนม
person-in-tuxedo|chairman|ประธาน|The chairman spoke first.|ประธานพูดเป็นคนแรก
busts-in-silhouette|consumer|ผู้บริโภค|Every consumer wants good value.|ผู้บริโภคทุกคนอยากได้ของคุ้มราคา
money-bag|wealth|ความมั่งคั่ง|Health is better than wealth.|สุขภาพดีกว่าเงินทอง` },
    { th: 'ทรัพย์สินและเงิน', en: 'Property and finance', tip: 'credit คือเครดิต ใช้ได้ทั้งการเงินและคำชม', words: `
house|property|อสังหาริมทรัพย์, ทรัพย์สิน|He owns property in Phuket.|เขามีอสังหาริมทรัพย์ในภูเก็ต
chart-increasing|value|มูลค่า|The value of gold went up.|มูลค่าทองขึ้น
credit-card|credit|เครดิต, สินเชื่อ|Do you take credit?|รับบัตรเครดิตไหม
bank|financial|ทางการเงิน|We had financial problems.|เรามีปัญหาการเงิน
gem-stone|valuable|มีค่า|This watch is very valuable.|นาฬิกาเรือนนี้มีค่ามาก
money-with-wings|bonus|โบนัส|I got a bonus this year.|ปีนี้ฉันได้โบนัส
label|luxury|ความหรูหรา|A long nap is a luxury.|งีบยาว ๆ คือความหรูหรา
coin|fund|กองทุน, ให้ทุน|We started a travel fund.|เราตั้งกองทุนเที่ยว` },
    { th: 'ในองค์กร', en: 'Organisations', tip: 'be in charge of คือรับผิดชอบดูแล', words: `
office-building|organisation|องค์กร|I work for a small organisation.|ฉันทำงานองค์กรเล็ก ๆ
busts-in-silhouette|staff|พนักงาน|The staff are friendly.|พนักงานเป็นมิตร
clipboard|responsibility|ความรับผิดชอบ|It is a big responsibility.|เป็นความรับผิดชอบที่ใหญ่
check-box-with-check|responsible|รับผิดชอบ|Who is responsible for this?|ใครรับผิดชอบเรื่องนี้
necktie|professional|มืออาชีพ|She is very professional.|เธอมืออาชีพมาก
name-badge|position|ตำแหน่ง|He applied for the position.|เขาสมัครตำแหน่งนี้
memo|task|งานที่ได้รับมอบหมาย|This task is easy.|งานนี้ง่าย
ladder|senior|อาวุโส|Ask a senior nurse.|ถามพยาบาลอาวุโส` },
    { th: 'ระบบและโครงสร้าง', en: 'Systems', tip: 'the whole system คือทั้งระบบ', words: `
gear|system|ระบบ|The system is down.|ระบบล่ม
building-construction|structure|โครงสร้าง|The structure is very old.|โครงสร้างนี้เก่ามาก
spider-web|network|เครือข่าย|Which network do you use?|คุณใช้เครือข่ายไหน
scroll|policy|นโยบาย|What is your return policy?|นโยบายคืนสินค้าเป็นอย่างไร
key|access|เข้าถึง, เข้าใช้งาน|I can't access my account.|ฉันเข้าบัญชีไม่ได้
wrench|function|การทำงาน, หน้าที่|What is the function of this button?|ปุ่มนี้มีหน้าที่อะไร
robot|automatic|อัตโนมัติ|The doors are automatic.|ประตูเป็นแบบอัตโนมัติ
input-numbers|digital|ดิจิทัล|I prefer digital books.|ฉันชอบหนังสือดิจิทัลมากกว่า` },
    { th: 'เปลี่ยนให้ดีขึ้น', en: 'Improving things', tip: 'get rid of แปลว่ากำจัด', words: `
broom|get rid of|กำจัด|I need to get rid of this sofa.|ฉันต้องกำจัดโซฟาตัวนี้
sponge|remove|เอาออก|This will remove the stain.|อันนี้จะเอาคราบออกได้
wrench|adjust|ปรับ|You can adjust the seat.|คุณปรับเบาะได้
sparkles|improvement|การพัฒนาให้ดีขึ้น|I can see a big improvement.|ฉันเห็นว่าดีขึ้นมาก
artist-palette|create|สร้างสรรค์|Let's create something new.|มาสร้างสิ่งใหม่กัน
puzzle-piece|combine|รวมกัน|Combine the eggs and sugar.|ผสมไข่กับน้ำตาลเข้าด้วยกัน
scissors|separate|แยก|Separate the whites from the colours.|แยกผ้าขาวกับผ้าสี
shield|maintain|ดูแลรักษา|It is easy to maintain.|ดูแลรักษาง่าย` },
    { th: 'ของรอบตัวและวัสดุ', en: 'Materials', tip: 'made of steel ใช้เมื่อยังเห็นวัสดุเดิมอยู่', words: `
wood|material|วัสดุ|What material is this?|นี่วัสดุอะไร
handbag|leather|หนัง (สัตว์)|I bought a leather bag.|ฉันซื้อกระเป๋าหนัง
clamp|steel|เหล็กกล้า|The bridge is made of steel.|สะพานทำจากเหล็กกล้า
lab-coat|cloth|ผ้า|Clean it with a soft cloth.|เช็ดด้วยผ้านุ่ม ๆ
ice|solid|แข็ง, แน่น|The lake was frozen solid.|ทะเลสาบแข็งเป็นน้ำแข็ง
pouring-liquid|liquid|ของเหลว|No liquid over 100 ml.|ห้ามของเหลวเกิน 100 มล.
oil-drum|gas|แก๊ส, น้ำมันรถ|I can smell gas.|ฉันได้กลิ่นแก๊ส
mirror-ball|surface|พื้นผิว|Clean the surface first.|ทำความสะอาดพื้นผิวก่อน` },
    { th: 'ในโรงรถและบนถนน', en: 'On the road', tip: 'be stuck in traffic คือติดอยู่ในรถติด', words: `
automobile|vehicle|ยานพาหนะ|Please move your vehicle.|กรุณาเลื่อนรถ
gear|engine|เครื่องยนต์|The engine won't start.|เครื่องยนต์ไม่ติด
fuel-pump|fuel|เชื้อเพลิง|We are low on fuel.|น้ำมันเหลือน้อย
vertical-traffic-light|stuck|ติดอยู่|I am stuck in traffic.|ฉันติดอยู่ในรถติด
dashing-away|speed|ความเร็ว|What is the speed limit?|จำกัดความเร็วเท่าไร
stop-sign|brake|เบรก|Use the brake gently.|แตะเบรกเบา ๆ
motorway|lane|ช่องทางเดินรถ|Stay in the left lane.|อยู่เลนซ้าย
straight-ruler|distance|ระยะทาง|It is a short distance.|ระยะทางใกล้ ๆ` },
    { th: 'แผนที่และตำแหน่ง', en: 'Where things are', tip: 'elsewhere คือที่อื่น', words: `
round-pushpin|location|ตำแหน่งที่ตั้ง|Send me your location.|ส่งโลเคชันมาให้หน่อย
house|nearby|ใกล้ ๆ|Is there a bank nearby?|แถวนี้มีธนาคารไหม
world-map|region|ภูมิภาค|This region grows rice.|ภูมิภาคนี้ปลูกข้าว
customs|border|ชายแดน|We crossed the border at night.|เราข้ามชายแดนตอนกลางคืน
beach-with-umbrella|shore|ชายฝั่ง|We walked along the shore.|เราเดินเลียบชายฝั่ง
footprints|path|ทางเดิน|Follow this path.|เดินตามทางนี้ไป
cityscape|central|ใจกลาง|The hotel is very central.|โรงแรมอยู่ใจกลางเมืองเลย
compass|elsewhere|ที่อื่น|Let's look elsewhere.|ไปดูที่อื่นกัน` },
    { th: 'อาคารและที่พัก', en: 'Buildings', tip: 'ground floor คือชั้นล่างสุดแบบอังกฤษ เท่ากับชั้นหนึ่งของไทย', words: `
office-building|apartment|อพาร์ตเมนต์|My apartment has a big window.|อพาร์ตเมนต์ฉันมีหน้าต่างใหญ่
tokyo-tower|tower|หอคอย|We went up the tower.|เราขึ้นไปบนหอคอย
framed-picture|gallery|หอศิลป์|The gallery is free on Sundays.|หอศิลป์เข้าฟรีวันอาทิตย์
house|cottage|บ้านหลังเล็กในชนบท|We rented a cottage by the sea.|เราเช่าบ้านหลังเล็กริมทะเล
brick|basement|ชั้นใต้ดิน|The car park is in the basement.|ที่จอดรถอยู่ชั้นใต้ดิน
seat|hall|ห้องโถง|Wait for me in the hall.|รอฉันที่ห้องโถง
factory|facility|สิ่งอำนวยความสะดวก|The gym is a new facility.|ยิมเป็นสิ่งอำนวยความสะดวกใหม่
window|balcony|ระเบียง|I drink coffee on the balcony.|ฉันดื่มกาแฟที่ระเบียง` },
    { th: 'ธรรมชาติรอบตัว', en: 'The natural world', tip: 'the ground คือพื้นดินด้านนอก ส่วน the floor คือพื้นในบ้าน', words: `
seedling|soil|ดิน|The soil is too dry.|ดินแห้งเกินไป
sun|heat|ความร้อน|I can't stand the heat.|ฉันทนร้อนไม่ไหว
hot-beverage|steam|ไอน้ำ|Steam came out of the pot.|ไอน้ำออกมาจากหม้อ
ringed-planet|space|อวกาศ, ที่ว่าง|Is there space for one more?|มีที่อีกหนึ่งคนไหม
paw-prints|wildlife|สัตว์ป่า|The park is full of wildlife.|อุทยานเต็มไปด้วยสัตว์ป่า
lion|hunt|ล่า|Lions hunt in groups.|สิงโตล่าเป็นกลุ่ม
rock|ground|พื้นดิน|He sat on the ground.|เขานั่งบนพื้น
spiral-shell|shell|เปลือกหอย|I found a pretty shell.|ฉันเจอเปลือกหอยสวย ๆ` },
    { th: 'แสงและเสียง', en: 'Light and sound', tip: 'look, sound, smell ตามด้วยคำบอกลักษณะ เช่น sounds nice', words: `
bell|sound|เสียง, ฟังดู|What is that sound?|เสียงอะไรน่ะ
speaker-high-volume|loud|ดัง|The music is too loud.|เพลงดังเกินไป
loudspeaker|noise|เสียงรบกวน|Did you hear that noise?|ได้ยินเสียงนั่นไหม
flashlight|shine|ส่องแสง|Stars shine at night.|ดาวส่องแสงตอนกลางคืน
new-moon|darkness|ความมืด|I am not afraid of darkness.|ฉันไม่กลัวความมืด
person-walking|shadow|เงา|My shadow is long.|เงาฉันยาว
control-knobs|volume|ระดับเสียง|Turn down the volume.|เบาเสียงลงหน่อย
high-voltage|flash|แสงวาบ, แฟลช|Please don't use flash.|กรุณาอย่าใช้แฟลช` },
    { th: 'กลิ่นและการสัมผัส', en: 'The senses', tip: 'tasty ใช้ชมอาหารว่าอร่อย', words: `
nose|smell|กลิ่น, ได้กลิ่น|I love the smell of coffee.|ฉันชอบกลิ่นกาแฟ
raised-hand|gentle|อ่อนโยน|Be gentle with the baby.|เบามือกับน้องหน่อย
bouquet|perfume|น้ำหอม|Your perfume is nice.|น้ำหอมคุณหอมดี
honey-pot|sticky|เหนียว|My hands are sticky.|มือฉันเหนียว
eyes|sight|สายตา, ภาพที่เห็น|My sight is getting worse.|สายตาฉันแย่ลง
hot-face|sweat|เหงื่อออก|I sweat a lot in summer.|หน้าร้อนฉันเหงื่อออกเยอะ
thread|loose|หลวม|My trousers are too loose.|กางเกงฉันหลวมไป
running-shoe|tight|คับ, แน่น|These shoes are tight.|รองเท้าคู่นี้คับ` },
    { th: 'ทำด้วยแรง', en: 'Strong actions', tip: 'burn the rice คือทำข้าวไหม้', words: `
fire|burn|ไหม้, เผา|Don't burn the toast.|อย่าทำขนมปังไหม้
raised-fist|knock|เคาะ|Please knock first.|กรุณาเคาะประตูก่อน
hammer-and-pick|dig|ขุด|The dog likes to dig.|หมาชอบขุดดิน
hook|hang|แขวน|Hang your coat here.|แขวนเสื้อโค้ตตรงนี้
open-hands|grab|คว้า|Let's grab a coffee.|ไปหากาแฟกินกัน
water-wave|sink|จม, อ่างล้างจาน|The boat began to sink.|เรือเริ่มจม
yo-yo|swing|แกว่ง, ชิงช้า|The kids love the swing.|เด็ก ๆ ชอบชิงช้า
footprints|step|ก้าว, ขั้น|Watch your step.|ระวังก้าว` },
    { th: 'ร่างกายทำงาน', en: 'What bodies do', tip: 'breathe เป็นกริยา ส่วน breath เป็นคำนาม', words: `
lungs|breathe|หายใจ|Breathe slowly.|หายใจช้า ๆ
tooth|bite|กัด|Does your dog bite?|หมาคุณกัดไหม
face-exhaling|sigh|ถอนหายใจ|Why did you sigh?|ถอนหายใจทำไม
winking-face|blink|กะพริบตา|Try not to blink.|พยายามอย่ากะพริบตา
eye|stare|จ้อง|Don't stare at people.|อย่าจ้องคนอื่น
woozy-face|faint|เป็นลม, เลือนราง|I think I will faint.|ฉันว่าฉันจะเป็นลม
person-bowing|bend|งอ, ก้ม|Bend your knees.|งอเข่า
person-in-lotus-position|stretch|ยืดเส้น|Stretch before you run.|ยืดเส้นก่อนวิ่ง` },
    { th: 'ศิลปะและบันเทิง', en: 'Art and shows', tip: 'be based on คือสร้างมาจาก เช่น based on a true story', words: `
clapper-board|scene|ฉาก|I cried at the last scene.|ฉันร้องไห้ฉากสุดท้าย
performing-arts|performance|การแสดง|Her performance was amazing.|การแสดงของเธอน่าทึ่งมาก
busts-in-silhouette|audience|ผู้ชม|The audience loved it.|ผู้ชมชอบมาก
microphone|perform|แสดง|They perform every Friday.|พวกเขาแสดงทุกวันศุกร์
rolling-on-the-floor-laughing|comedy|เรื่องตลก, หนังตลก|I prefer comedy to horror.|ฉันชอบหนังตลกมากกว่าหนังผี
ghost|horror|สยองขวัญ|I can't watch horror films.|ฉันดูหนังสยองขวัญไม่ได้
television|series|ซีรีส์|This series has ten episodes.|ซีรีส์นี้มีสิบตอน
glowing-star|celebrity|คนดัง|She became a celebrity.|เธอกลายเป็นคนดัง` },
    { th: 'หนังสือและภาษา', en: 'Books and writing', tip: 'once upon a time ใช้เปิดเรื่องนิทาน', words: `
open-book|chapter|บท|Read chapter one.|อ่านบทที่หนึ่ง
books|literature|วรรณกรรม|He teaches literature.|เขาสอนวรรณกรรม
page-with-curl|paragraph|ย่อหน้า|Read the first paragraph.|อ่านย่อหน้าแรก
fountain-pen|phrase|วลี|Learn this phrase by heart.|จำวลีนี้ให้ขึ้นใจ
magnifying-glass-tilted-left|mystery|เรื่องลึกลับ|It is still a mystery.|มันยังเป็นปริศนา
compass|adventure|การผจญภัย|Life is an adventure.|ชีวิตคือการผจญภัย
rocket|fiction|เรื่องแต่ง|I read a lot of fiction.|ฉันอ่านเรื่องแต่งเยอะ
memo|script|บทพูด|I forgot my script.|ฉันลืมบท` },
    { th: 'บอกตามจริง', en: 'Honest adverbs', tip: 'honestly วางหน้าประโยคได้ แปลว่า พูดจริง ๆ นะ', words: `
speech-balloon|honestly|พูดตรง ๆ, จริง ๆ นะ|Honestly, I don't care.|พูดจริง ๆ นะ ฉันไม่สน
eyes|clearly|อย่างชัดเจน|I can't see clearly.|ฉันมองไม่ค่อยชัด
magnifying-glass-tilted-right|obviously|เห็นได้ชัดว่า|Obviously, I said yes.|แน่นอนว่าฉันตอบตกลง
cross-mark|seriously|อย่างจริงจัง|Are you seriously going out now?|นี่จะออกไปตอนนี้จริง ๆ เหรอ
sparkles|truly|อย่างแท้จริง|I am truly sorry.|ฉันเสียใจจริง ๆ
puzzle-piece|basically|โดยพื้นฐานแล้ว|Basically, it is free.|พูดง่าย ๆ คือฟรี
bust-in-silhouette|personally|โดยส่วนตัว|Personally, I like it.|ส่วนตัวฉันชอบนะ
person-shrugging|somehow|ด้วยวิธีใดวิธีหนึ่ง|We will fix it somehow.|เราจะซ่อมมันได้สักทาง` },
    { th: 'มากหรือน้อยแค่ไหน', en: 'How much, how often', tip: 'slightly น้อยกว่า quite', words: `
pinching-hand|slightly|เล็กน้อย|It is slightly cheaper.|ถูกกว่านิดหน่อย
last-quarter-moon|partly|บางส่วน|It was partly my fault.|ฉันก็ผิดส่วนหนึ่ง
hundred-points|totally|โดยสิ้นเชิง|I totally agree.|ฉันเห็นด้วยที่สุด
bar-chart|mostly|ส่วนใหญ่|We mostly eat at home.|เราส่วนใหญ่กินที่บ้าน
desert|hardly|แทบจะไม่|I hardly know him.|ฉันแทบไม่รู้จักเขา
repeat-button|constantly|ตลอดเวลา|He is constantly on his phone.|เขาเล่นมือถือตลอดเวลา
calendar|frequently|บ่อย ๆ|I frequently work from home.|ฉันทำงานที่บ้านบ่อย ๆ
abacus|approximately|ประมาณ|It takes approximately an hour.|ใช้เวลาประมาณหนึ่งชั่วโมง` },
    { th: 'เวลาแบบละเอียด', en: 'Time in detail', tip: 'recently มักใช้กับ have เช่น I have moved recently.', words: `
tear-off-calendar|recently|เมื่อเร็ว ๆ นี้|I moved here recently.|ฉันเพิ่งย้ายมาเมื่อเร็ว ๆ นี้
hourglass-not-done|currently|ปัจจุบันนี้|I am currently on holiday.|ตอนนี้ฉันพักร้อนอยู่
hourglass-done|temporary|ชั่วคราว|It is only a temporary job.|เป็นแค่งานชั่วคราว
infinity|permanent|ถาวร|Is this a permanent address?|นี่ที่อยู่ถาวรไหม
fast-forward-button|meanwhile|ในระหว่างนั้น|Meanwhile, boil the rice.|ระหว่างนั้นก็หุงข้าว
older-person|century|ศตวรรษ|The house is a century old.|บ้านหลังนี้อายุหนึ่งศตวรรษ
alarm-clock|whenever|เมื่อไรก็ตามที่|Come whenever you like.|มาเมื่อไรก็ได้
stopwatch|at once|ทันที, พร้อมกัน|Come here at once!|มานี่เดี๋ยวนี้` },
    { th: 'เลือกและแทนกัน', en: 'Options', tip: 'no alternative แปลว่าไม่มีทางเลือกอื่น', words: `
backhand-index-pointing-up|option|ตัวเลือก|What is the best option?|ตัวเลือกไหนดีที่สุด
counterclockwise-arrows-button|alternative|ทางเลือกอื่น|Is there an alternative?|มีทางเลือกอื่นไหม
rainbow|variety|ความหลากหลาย|They have a wide variety.|เขามีให้เลือกหลากหลาย
bento-box|selection|สิ่งที่คัดมาให้เลือก|There is a good selection of wine.|มีไวน์ให้เลือกเยอะดี
check-mark-button|suitable|เหมาะสม|Is it suitable for children?|เหมาะกับเด็กไหม
puzzle-piece|fit|พอดี|These jeans don't fit me.|กางเกงยีนส์ตัวนี้ฉันใส่ไม่พอดี
card-index-dividers|category|หมวดหมู่|Choose a category.|เลือกหมวดหมู่
game-die|random|สุ่ม|Pick a random card.|หยิบการ์ดมาแบบสุ่ม` },
    { th: 'คุณภาพของสิ่งต่าง ๆ', en: 'Quality', tip: 'ถ้าของดีสมราคาใช้ good quality', words: `
gem-stone|quality|คุณภาพ|The quality is very good.|คุณภาพดีมาก
unicorn|unique|ไม่เหมือนใคร|Every fingerprint is unique.|ลายนิ้วมือทุกคนไม่ซ้ำกัน
bullseye|accurate|แม่นยำ|This clock is accurate.|นาฬิกาเรือนนี้ตรง
high-voltage|effective|ได้ผล|This cream is very effective.|ครีมนี้ได้ผลดีมาก
droplet|pure|บริสุทธิ์|This is pure orange juice.|นี่น้ำส้มแท้
label|standard|มาตรฐาน|This is the standard size.|นี่ขนาดมาตรฐาน
crown|excellent|ยอดเยี่ยม|Your English is excellent.|ภาษาอังกฤษคุณยอดเยี่ยม
minus|basic|ขั้นพื้นฐาน|I only know basic French.|ฉันรู้ฝรั่งเศสแค่พื้นฐาน` },
    { th: 'ความจำเป็น', en: 'What we need', tip: 'necessary เขียนด้วย c หนึ่งตัว s สองตัว', words: `
red-exclamation-mark|necessary|จำเป็น|Is that really necessary?|จำเป็นจริง ๆ เหรอ
key|essential|จำเป็นอย่างยิ่ง|Water is essential.|น้ำจำเป็นอย่างยิ่ง
clipboard|require|ต้องการ, กำหนดให้มี|Pets require a lot of time.|สัตว์เลี้ยงต้องใช้เวลามาก
warning|serious|ร้ายแรง, จริงจัง|Is it serious?|ร้ายแรงไหม
passport-control|required|จำเป็นต้องมี|A visa is required.|ต้องมีวีซ่า
umbrella|in case|เผื่อไว้|Take a coat in case it rains.|เอาโค้ตไปด้วยเผื่อฝนตก
bookmark|requirement|ข้อกำหนด|English is a requirement.|ภาษาอังกฤษเป็นข้อกำหนด
light-bulb|critical|สำคัญยิ่ง, วิกฤต|The next hour is critical.|ชั่วโมงต่อไปสำคัญมาก` },
    { th: 'เหตุและผล', en: 'Reasons and results', tip: 'as a result แปลว่า ผลก็คือ', words: `
collision|cause|สาเหตุ, ทำให้เกิด|What is the cause of the pain?|สาเหตุของอาการปวดคืออะไร
butterfly|effect|ผลกระทบ|Coffee has no effect on me.|กาแฟไม่มีผลกับฉัน
magnet|influence|อิทธิพล|My mum is a big influence.|แม่มีอิทธิพลกับฉันมาก
link|due to|เนื่องจาก|It is closed due to rain.|ปิดเนื่องจากฝนตก
bar-chart|as a result|ผลก็คือ|As a result, we were late.|ผลก็คือเราไปสาย
boomerang|affect|ส่งผลต่อ|Stress can affect your sleep.|ความเครียดส่งผลต่อการนอน
chains|depend|ขึ้นอยู่กับ|Prices depend on the season.|ราคาขึ้นกับฤดูกาล
trophy|success|ความสำเร็จ|The party was a success.|งานเลี้ยงประสบความสำเร็จ` },
    { th: 'เชื่อมความคิด', en: 'More connectors', tip: 'despite ตามด้วยคำนาม ไม่ใช่ประโยค', words: `
umbrella-with-rain-drops|despite|แม้จะมี|We went out despite the rain.|เราออกไปทั้งที่ฝนตก
counterclockwise-arrows-button|besides|นอกจากนี้|Besides, it is too far.|อีกอย่าง มันไกลเกินไป
no-entry|except|ยกเว้น|Open every day except Monday.|เปิดทุกวันยกเว้นวันจันทร์
left-right-arrow|unlike|ไม่เหมือนกับ|Unlike me, she loves sport.|เธอชอบกีฬา ไม่เหมือนฉัน
globe-with-meridians|throughout|ตลอดทั่ว|It rained throughout the day.|ฝนตกตลอดทั้งวัน
right-arrow|towards|ไปทาง|He walked towards me.|เขาเดินมาทางฉัน
plus|in addition|นอกจากนั้นแล้ว|In addition, you get a gift.|นอกจากนั้นคุณยังได้ของขวัญ
label|for example|ตัวอย่างเช่น|I love fruit, for example, mangoes.|ฉันชอบผลไม้ เช่น มะม่วง` },
    { th: 'ค้นพบและทดลอง', en: 'Science and discovery', tip: 'do research คือทำวิจัย ไม่เติม s', words: `
telescope|discovery|การค้นพบ|It was a big discovery.|เป็นการค้นพบครั้งใหญ่
test-tube|chemical|สารเคมี|This chemical is dangerous.|สารเคมีนี้อันตราย
dna|cell|เซลล์|Every cell needs energy.|ทุกเซลล์ต้องการพลังงาน
rocket|technology|เทคโนโลยี|Technology changes our lives.|เทคโนโลยีเปลี่ยนชีวิตเรา
light-bulb|invent|ประดิษฐ์|Who will invent the next big thing?|ใครจะประดิษฐ์สิ่งยิ่งใหญ่ชิ้นต่อไป
microscope|professor|ศาสตราจารย์|The professor is from India.|อาจารย์มาจากอินเดีย
atom-symbol|physics|ฟิสิกส์|Physics was hard for me.|ฟิสิกส์ยากสำหรับฉัน
satellite|laboratory|ห้องทดลอง|She works in a laboratory.|เธอทำงานในห้องทดลอง` },
    { th: 'การศึกษา', en: 'Education', tip: 'education นับไม่ได้ แต่พูดว่า a good education ได้', words: `
school|education|การศึกษา|Education is important.|การศึกษาสำคัญ
teacher|instructor|ผู้สอน|My yoga instructor is great.|ครูโยคะฉันเก่งมาก
graduation-cap|academic|ทางวิชาการ|It is an academic book.|เป็นหนังสือวิชาการ
open-book|course|หลักสูตร|I am doing an online course.|ฉันกำลังเรียนคอร์สออนไลน์
nerd-face|concentrate|ตั้งสมาธิ|I can't concentrate here.|ที่นี่ฉันไม่มีสมาธิ
backpack|field trip|ทัศนศึกษา|We had a field trip to the zoo.|เราไปทัศนศึกษาที่สวนสัตว์
memo|assignment|งานที่ครูสั่ง|The assignment is due today.|งานต้องส่งวันนี้
pencil|draft|ร่างแรก|This is my first draft.|นี่ร่างแรกของฉัน` },
    { th: 'ครัวขั้นต่อไป', en: 'Better cooking', tip: 'well done ใช้กับสเต๊กแปลว่าสุกมาก', words: `
fork-and-knife|dish|จานอาหาร, เมนู|This dish is very popular.|เมนูนี้ขายดีมาก
hot-pepper|spice|เครื่องเทศ|Add one more spice.|ใส่เครื่องเทศเพิ่มอีกอย่าง
bowl-with-spoon|stir|คน (อาหาร)|Stir the soup slowly.|คนซุปช้า ๆ
meat-on-bone|grill|ย่าง|Let's grill some fish.|มาย่างปลากัน
cheese-wedge|melt|ละลาย|Melt the butter first.|ละลายเนยก่อน
kitchen-knife|chop|สับ, หั่น|Chop the onions.|สับหัวหอม
cooking|steak|สเต๊ก|I like my steak well done.|ฉันชอบสเต๊กสุก ๆ
face-savoring-food|tasty|อร่อย|The noodles are so tasty.|ก๋วยเตี๋ยวอร่อยมาก` },
    { th: 'เสื้อผ้าและแฟชั่น', en: 'Fashion', tip: 'in fashion คืออินเทรนด์ out of fashion คือเอาต์', words: `
necktie|suit|ชุดสูท|You look great in a suit.|คุณใส่สูทแล้วดูดี
high-heeled-shoe|high heels|รองเท้าส้นสูง|I can't walk in high heels.|ฉันเดินส้นสูงไม่ได้
womans-clothes|style|สไตล์|I love your style.|ฉันชอบสไตล์คุณ
sari|fashion|แฟชั่น|She works in fashion.|เธอทำงานวงการแฟชั่น
martial-arts-uniform|belt|เข็มขัด|I need a black belt.|ฉันต้องใช้เข็มขัดสีดำ
ring|ring|แหวน|He gave her a ring.|เขาให้แหวนเธอ
prayer-beads|necklace|สร้อยคอ|This necklace was my mother's.|สร้อยเส้นนี้เป็นของแม่ฉัน
thong-sandal|sandals|รองเท้าแตะ|I wear sandals every day.|ฉันใส่รองเท้าแตะทุกวัน` },
    { th: 'ครอบครัวและชีวิตคู่', en: 'Couples and family', tip: 'get engaged คือหมั้น get married คือแต่งงาน', words: `
wedding|marriage|การแต่งงาน|They have a happy marriage.|ชีวิตแต่งงานเขามีความสุข
bouquet|bride|เจ้าสาว|The bride looks beautiful.|เจ้าสาวสวยมาก
top-hat|groom|เจ้าบ่าว|The groom is nervous.|เจ้าบ่าวตื่นเต้น
baby|pregnancy|การตั้งครรภ์|Rest a lot during pregnancy.|พักเยอะ ๆ ตอนตั้งครรภ์
broken-heart|split up|เลิกกัน|They decided to split up.|เขาตัดสินใจเลิกกัน
people-hugging|twin|ฝาแฝด|She has a twin sister.|เธอมีน้องสาวฝาแฝด
rosette|anniversary|วันครบรอบ|Happy anniversary!|สุขสันต์วันครบรอบ
hugging-face|adopt|รับเลี้ยง|They want to adopt a child.|พวกเขาอยากรับเด็กมาเลี้ยง` },
    { th: 'พบปะผู้คน', en: 'Social life', tip: 'hang out กับ meet up เป็นภาษากันเองทั้งคู่', words: `
hot-beverage|meet up|นัดเจอกัน|Let's meet up on Friday.|วันศุกร์นัดเจอกันนะ
door|visitor|ผู้มาเยือน|You have a visitor.|มีคนมาหาคุณ
clinking-beer-mugs|join in|เข้าร่วมด้วย|Come and join in!|มาเล่นด้วยกันสิ
bust-in-silhouette|stranger|คนแปลกหน้า|Don't talk to a stranger.|อย่าคุยกับคนแปลกหน้า
busts-in-silhouette|crowd|ฝูงชน|I lost him in the crowd.|ฉันคลาดกับเขาในฝูงชน
handshake|introduce|แนะนำให้รู้จัก|Let me introduce my wife.|ขอแนะนำภรรยาผม
crying-face|miss you|คิดถึงคุณ|I will miss you.|ฉันจะคิดถึงคุณ
person-raising-hand|encourage|ให้กำลังใจ, ส่งเสริม|My parents encourage me.|พ่อแม่คอยให้กำลังใจฉัน` },
    { th: 'เล่าเรื่องร้าย', en: 'Things going wrong', tip: 'it is not my fault แปลว่าไม่ใช่ความผิดฉัน', words: `
warning|fault|ความผิด|It is not my fault.|ไม่ใช่ความผิดฉัน
exploding-head|trouble|ปัญหา, ความเดือดร้อน|I am in trouble.|ฉันเดือดร้อนแล้ว
tornado|disaster|หายนะ|The dinner was a disaster.|มื้อเย็นเละเทะหมด
face-with-diagonal-mouth|difficulty|ความลำบาก|I have difficulty sleeping.|ฉันนอนหลับยาก
cross-mark|failure|ความล้มเหลว|Failure is part of learning.|ความล้มเหลวคือส่วนหนึ่งของการเรียนรู้
persevering-face|struggle|ดิ้นรน|I struggle with math.|ฉันมีปัญหากับเลข
crying-face|suffer|ทนทุกข์|Animals suffer in the heat.|สัตว์ทรมานเพราะความร้อน
face-with-symbols-on-mouth|bother|รบกวน|Sorry to bother you.|ขอโทษที่รบกวน` },
    { th: 'ลักษณะของพื้นที่และสิ่งของ', en: 'Shape and pattern', tip: 'broad กับ wide แปลว่ากว้างทั้งคู่ แต่ wide ใช้บ่อยกว่า', words: `
eight-pointed-star|shape|รูปร่าง|What shape is the table?|โต๊ะรูปทรงอะไร
artist-palette|pattern|ลวดลาย|I like the pattern on your shirt.|ฉันชอบลายเสื้อคุณ
straight-ruler|length|ความยาว|Measure the length of the room.|วัดความยาวห้อง
knot|string|เชือกเส้นเล็ก|Tie it with string.|มัดด้วยเชือก
diving-mask|depth|ความลึก|What is the depth of the pool?|สระลึกเท่าไร
t-rex|giant|ยักษ์, ใหญ่ยักษ์|They made a giant pizza.|เขาทำพิซซ่ายักษ์
elevator|upper|ด้านบน|My upper back hurts.|ฉันปวดหลังส่วนบน
hook|curved|โค้ง|The screen is curved.|จอเป็นแบบโค้ง` },
    { th: 'วัดและนับ', en: 'Measuring', tip: 'inch กับ mile ใช้มากในอเมริกา', words: `
level-slider|measure|วัด|Can you measure this for me?|ช่วยวัดอันนี้ให้หน่อย
control-knobs|level|ระดับ|What level is your English?|ภาษาอังกฤษคุณอยู่ระดับไหน
chart-decreasing|scale|ขนาด, ตาชั่ง|Rate it on a scale of ten.|ให้คะแนนเต็มสิบ
bucket|tank|ถัง|The tank is half full.|ถังมีน้ำอยู่ครึ่งหนึ่ง
motorway|mile|ไมล์|The beach is a mile away.|หาดอยู่ห่างไปหนึ่งไมล์
pinching-hand|inch|นิ้ว (หน่วยวัด)|Move it an inch to the left.|ขยับไปทางซ้ายหนึ่งนิ้ว
stopwatch|rate|อัตรา|What is the exchange rate?|อัตราแลกเปลี่ยนเท่าไร
busts-in-silhouette|several|หลาย|I have been there several times.|ฉันเคยไปที่นั่นหลายครั้ง` },
    { th: 'ใหญ่และเล็กในความสำคัญ', en: 'Major and minor', tip: 'major สำคัญมาก ส่วน minor เล็กน้อย', words: `
crown|major|สำคัญ, ใหญ่|It is a major city.|เป็นเมืองสำคัญ
ant|minor|เล็กน้อย|It is only a minor problem.|เป็นแค่ปัญหาเล็กน้อย
glowing-star|significant|สำคัญ, มีนัย|There is a significant change.|มีการเปลี่ยนแปลงที่สำคัญ
high-voltage|powerful|ทรงพลัง|It has a powerful engine.|มันมีเครื่องยนต์ทรงพลัง
fire|extreme|สุดขั้ว|We had extreme weather this year.|ปีนี้อากาศสุดขั้ว
globe-showing-americas|global|ทั่วโลก|It is a global problem.|เป็นปัญหาระดับโลก
unicorn|unusual|ไม่ธรรมดา|That is an unusual name.|เป็นชื่อที่ไม่ค่อยมีใครใช้
label|typical|ตามแบบฉบับ|This is a typical Thai breakfast.|นี่อาหารเช้าแบบไทย ๆ` },
    { th: 'กฎและข้อบังคับ', en: 'Rules', tip: 'allowed to คือได้รับอนุญาตให้ทำ', words: `
scroll|rule|กฎ|That is the house rule.|นั่นคือกฎของบ้าน
prohibited|ban|ห้าม|They want to ban phones at school.|เขาอยากห้ามใช้โทรศัพท์ที่โรงเรียน
stop-sign|limit|ขีดจำกัด|There is a time limit.|มีจำกัดเวลา
police-officer|legal|ถูกกฎหมาย|Is it legal here?|ที่นี่ถูกกฎหมายไหม
raised-fist|freedom|อิสรภาพ|I enjoy my freedom.|ฉันมีความสุขกับอิสรภาพ
judge|court|ศาล, สนามกีฬา|The case went to court.|คดีขึ้นศาล
crossed-swords|disobey|ไม่เชื่อฟัง|Don't disobey your mum.|อย่าดื้อกับแม่
key|right to|สิทธิที่จะ|You have the right to know.|คุณมีสิทธิ์ที่จะรู้` },
    { th: 'กริยาที่เจอบ่อยในข่าว', en: 'Verbs from the news', tip: 'claim คืออ้างโดยยังไม่มีหลักฐาน', words: `
newspaper|claim|อ้างว่า|They claim it is safe.|เขาอ้างว่ามันปลอดภัย
loudspeaker|announce|ประกาศ|They will announce the winner soon.|เดี๋ยวเขาจะประกาศผู้ชนะ
satellite-antenna|reveal|เปิดเผย|She didn't reveal the secret.|เธอไม่ได้เปิดเผยความลับ
magnifying-glass-tilted-left|investigate|สืบสวน|Police will investigate the fire.|ตำรวจจะสืบสวนเหตุไฟไหม้
magnifying-glass-tilted-right|prove|พิสูจน์|Can you prove it?|พิสูจน์ได้ไหม
fire-engine|destroy|ทำลาย|Fire can destroy a forest.|ไฟทำลายป่าทั้งป่าได้
hourglass-not-done|remain|ยังคงอยู่|Please remain in your seat.|กรุณานั่งอยู่กับที่
bubbles|appear|ปรากฏ|Stars appear at night.|ดาวปรากฏตอนกลางคืน` },
    { th: 'พยายามต่อไป', en: 'Keep going', tip: 'keep on ตามด้วย -ing เช่น keep on trying', words: `
play-button|continue|ทำต่อ|Please continue.|เชิญต่อเลย
flexed-biceps|keep on|ทำต่อไปเรื่อย ๆ|You must keep on trying.|คุณต้องพยายามต่อไป
bullseye|focus|จดจ่อ|I need to focus.|ฉันต้องตั้งใจ
ladder|reach|ไปถึง, เอื้อมถึง|I can't reach the shelf.|ฉันเอื้อมไม่ถึงชั้น
person-climbing|make progress|ก้าวหน้า|You will make progress every day.|คุณจะก้าวหน้าทุกวัน
magnet|attract|ดึงดูด|Flowers attract bees.|ดอกไม้ดึงดูดผึ้ง
puzzle-piece|complete|ทำให้ครบ, สมบูรณ์|Please complete this form.|กรุณากรอกแบบฟอร์มให้ครบ
star|hopeful|มีความหวัง|I am still hopeful.|ฉันยังมีความหวัง` },
    { th: 'ความสนใจ', en: 'Interest and attention', tip: 'pay attention to คือตั้งใจฟังหรือดู', words: `
eyes|attention|ความสนใจ|Can I have your attention?|ขอความสนใจหน่อย
face-with-monocle|interest|ความสนใจ, ดอกเบี้ย|I have no interest in golf.|ฉันไม่สนใจกอล์ฟเลย
pushpin|importance|ความสำคัญ|I know the importance of sleep.|ฉันรู้ว่าการนอนสำคัญ
red-heart|desire|ความปรารถนา|He has a strong desire to win.|เขาอยากชนะมาก
backhand-index-pointing-up|preference|สิ่งที่ชอบมากกว่า|Do you have a preference?|คุณชอบแบบไหนเป็นพิเศษไหม
thinking-face|attitude|ทัศนคติ|I like your attitude.|ฉันชอบทัศนคติคุณ
person-raising-hand|behaviour|พฤติกรรม|His behaviour is getting better.|พฤติกรรมเขาดีขึ้น
light-bulb|inspire|สร้างแรงบันดาลใจ|You inspire me.|คุณเป็นแรงบันดาลใจให้ฉัน` },
    { th: 'บวกและลบ', en: 'Positive and negative', tip: 'look on the bright side คือมองในแง่ดี', words: `
plus|positive|เชิงบวก|Try to stay positive.|พยายามคิดบวกเข้าไว้
minus|negative|เชิงลบ|Stop the negative talk.|เลิกพูดเชิงลบเถอะ
trophy|advantage|ข้อได้เปรียบ|Speaking Thai is an advantage.|พูดไทยได้คือข้อได้เปรียบ
thumbs-down|disadvantage|ข้อเสียเปรียบ|What is the disadvantage?|ข้อเสียคืออะไร
sun|bright side|แง่ดี|Look on the bright side.|มองในแง่ดีเข้าไว้
wrapped-gift|benefit|ประโยชน์|The main benefit is the price.|ข้อดีหลักคือราคา
magnifying-glass-tilted-left|lack|การขาดแคลน|The problem is lack of time.|ปัญหาคือไม่มีเวลา
puzzle-piece|issue|ประเด็น, ปัญหา|Money is not the issue.|เรื่องเงินไม่ใช่ปัญหา` },
    { th: 'ช่วยเหลือกัน', en: 'Helping out', tip: 'do me a favour แปลว่าช่วยอะไรฉันหน่อย', words: `
handshake|favour|การช่วยเหลือเล็กน้อย|Can you do me a favour?|ช่วยอะไรหน่อยได้ไหม
people-hugging|assist|ช่วยเหลือ|I am happy to assist you.|ยินดีช่วยเหลือครับ
light-bulb|advice|คำแนะนำ|Thanks for the good advice.|ขอบคุณสำหรับคำแนะนำดี ๆ
memo|instructions|คำสั่ง, วิธีใช้|Read the instructions first.|อ่านวิธีใช้ก่อน
compass|guide|ไกด์, คู่มือ|Our guide speaks good English.|ไกด์เราพูดอังกฤษเก่ง
red-heart|care|ดูแล, ใส่ใจ|I really care about you.|ฉันใส่ใจคุณจริง ๆ
wrapped-gift|donate|บริจาค|I want to donate some clothes.|ฉันอยากบริจาคเสื้อผ้า
thumbs-up|helpful|มีน้ำใจช่วย, เป็นประโยชน์|You have been very helpful.|คุณช่วยได้มากเลย` },
    { th: 'ของใช้และภาชนะ', en: 'Containers', tip: 'a box of, a bag of ใช้บอกปริมาณตามภาชนะ', words: `
package|box|กล่อง|What is in the box?|ในกล่องมีอะไร
jar|jar|โหล, ขวดปากกว้าง|I can't open this jar.|ฉันเปิดโหลนี้ไม่ออก
shopping-bags|contain|บรรจุ, มีส่วนผสม|Does it contain nuts?|มีถั่วผสมอยู่ไหม
locked|lock|ล็อก, แม่กุญแจ|Don't forget to lock the door.|อย่าลืมล็อกประตู
lab-coat|cover|ปิดคลุม, ปก|Cover the pan for ten minutes.|ปิดฝากระทะสิบนาที
luggage|pack|เก็บของใส่กระเป๋า|I need to pack my bag.|ฉันต้องจัดกระเป๋า
canned-food|lid|ฝา|Put the lid back on.|ปิดฝากลับด้วย
paperclip|stick|ติด, แท่งไม้|Stick it on the wall.|ติดมันบนผนัง` },
    { th: 'คำบอกลักษณะใช้บ่อย', en: 'Common adjectives', tip: 'available ใช้ถามได้ทั้งของและเวลาว่าง', words: `
globe-with-meridians|general|ทั่วไป|I have a general question.|ฉันมีคำถามทั่วไป
check-mark-button|available|ว่าง, มีให้ใช้|Are you available tomorrow?|พรุ่งนี้คุณว่างไหม
bento-box|various|หลากหลาย|We sell various kinds of tea.|เราขายชาหลายชนิด
person-running|active|กระฉับกระเฉง|My grandpa is very active.|ปู่ฉันกระฉับกระเฉงมาก
hindu-temple|cultural|ทางวัฒนธรรม|It is a cultural event.|เป็นงานทางวัฒนธรรม
balance-scale|equal|เท่าเทียม|Everyone is equal.|ทุกคนเท่าเทียมกัน
rock|stable|มั่นคง|He has a stable job.|เขามีงานมั่นคง
knot|complicated|ยุ่งยากซับซ้อน|It is complicated.|เรื่องมันซับซ้อน` },
    { th: 'คำนามรอบตัว', en: 'Common nouns', tip: 'a sort of แปลว่า ประเภทหนึ่งของ', words: `
maple-leaf|season|ฤดู, ช่วง|Mango season starts in March.|ฤดูมะม่วงเริ่มเดือนมีนาคม
soccer-ball|league|ลีก|They are top of the league.|พวกเขาอยู่หัวตารางลีก
test-tube|element|องค์ประกอบ, ธาตุ|Trust is a key element.|ความไว้ใจคือองค์ประกอบสำคัญ
label|sort|ประเภท, จัดเรียง|What sort of films do you like?|คุณชอบหนังประเภทไหน
brick|foundation|รากฐาน|The house needs a strong foundation.|บ้านต้องมีฐานรากแข็งแรง
sparkles|feature|คุณสมบัติ, ฟีเจอร์|My favourite feature is the camera.|ฟีเจอร์ที่ฉันชอบคือกล้อง
crown|mayor|นายกเทศมนตรี|The mayor opened the park.|นายกเทศมนตรีเปิดสวน
person-cartwheeling|movement|การเคลื่อนไหว|I saw a movement outside.|ฉันเห็นอะไรขยับข้างนอก` },
    { th: 'กริยาช่วยคิดช่วยทำ', en: 'Handy verbs', tip: 'recommend ตามด้วยคำนามหรือ -ing เช่น I recommend trying it.', words: `
thumbs-up|recommend|แนะนำ|What do you recommend?|คุณแนะนำอะไร
thinking-face|suppose|คิดว่า, สมมุติ|I suppose you are right.|ฉันว่าคุณคงถูก
see-no-evil-monkey|ignore|เมิน, ไม่สนใจ|Don't ignore my messages.|อย่าเมินข้อความฉัน
link|connect|เชื่อมต่อ|I can't connect to the wifi.|ฉันต่อไวไฟไม่ได้
camera-with-flash|capture|จับภาพ, จับกุม|Try to capture this moment.|เก็บภาพช่วงเวลานี้ไว้
locked-with-key|ensure|ทำให้แน่ใจ|Please ensure the door is locked.|กรุณาตรวจให้แน่ใจว่าล็อกประตูแล้ว
megaphone|promote|โปรโมต, เลื่อนขั้น|They promote the show online.|เขาโปรโมตงานทางออนไลน์
wrapped-gift|reward|รางวัลตอบแทน|This cake is my reward.|เค้กชิ้นนี้คือรางวัลของฉัน` },
    { th: 'คำวิเศษณ์ที่ใช้บ่อย', en: 'Everyday adverbs', tip: 'normally กับ usually ใช้แทนกันได้', words: `
glowing-star|particularly|เป็นพิเศษ|I particularly like this one.|ฉันชอบอันนี้เป็นพิเศษ
globe-showing-asia-australia|generally|โดยทั่วไป|It is generally safe here.|ที่นี่โดยทั่วไปปลอดภัย
house|normally|ตามปกติ|I normally wake up at six.|ปกติฉันตื่นหกโมง
sunflower|naturally|โดยธรรมชาติ|Her hair is naturally curly.|ผมเธอหยิกโดยธรรมชาติ
stopwatch|shortly|ในไม่ช้า|We will arrive shortly.|เราใกล้จะถึงแล้ว
right-arrow|directly|โดยตรง|Talk to him directly.|คุยกับเขาโดยตรงเลย
hundred-points|surely|แน่นอน, คงจะ|Surely you are joking!|คุณล้อเล่นแน่ ๆ
chart-increasing|rapidly|อย่างรวดเร็ว|The city is growing rapidly.|เมืองโตเร็วมาก` },
    { th: 'บอกเหตุผลและเงื่อนไข', en: 'Reasons and conditions', tip: 'though วางท้ายประโยคได้ในภาษาพูด แปลว่าแต่ก็', words: `
balance-scale|though|แม้ว่า, แต่ก็|It was fun, though a bit long.|สนุกนะ แม้จะยาวไปหน่อย
magnifying-glass-tilted-left|according|ตาม (according to)|According to the news, it will rain.|ตามข่าว ฝนจะตก
right-arrow|thus|ดังนั้น|He worked hard and thus did well.|เขาขยันและจึงทำได้ดี
cross-mark|nor|และก็ไม่|She doesn't smoke, nor does he.|เธอไม่สูบบุหรี่ เขาก็ไม่สูบ
stopwatch|per|ต่อ|It costs ten dollars per day.|ค่าใช้จ่ายสิบดอลลาร์ต่อวัน
round-pushpin|wherever|ที่ไหนก็ตาม|Sit wherever you like.|นั่งตรงไหนก็ได้ตามใจ
airplane|via|ผ่านทาง|We flew to London via Dubai.|เราบินไปลอนดอนผ่านดูไบ
index-pointing-up|least|น้อยที่สุด|You should at least try.|อย่างน้อยคุณควรลอง` },
    { th: 'ทิศและภูมิภาค', en: 'Regions', tip: 'northern, southern เป็นคำคุณศัพท์ วางหน้าคำนาม', words: `
compass|northern|ทางเหนือ|Northern Thailand has many mountains.|ภาคเหนือของไทยมีภูเขามาก
palm-tree|southern|ทางใต้|Southern food is very spicy.|อาหารใต้เผ็ดมาก
sunrise|eastern|ทางตะวันออก|We drove along the eastern coast.|เราขับรถเลียบชายฝั่งตะวันออก
world-map|regional|ของภูมิภาค|It is a regional airport.|เป็นสนามบินประจำภูมิภาค
round-pushpin|located|ตั้งอยู่|The hotel is located near the beach.|โรงแรมตั้งอยู่ใกล้ชายหาด
houses|district|เขต, อำเภอ|This is the business district.|ที่นี่คือย่านธุรกิจ
ship|port|ท่าเรือ|The ship is leaving the port.|เรือกำลังออกจากท่า
globe-with-meridians|worldwide|ทั่วโลก|The song is popular worldwide.|เพลงนี้ดังไปทั่วโลก` },
    { th: 'งานและองค์กร', en: 'Work and organisations', tip: 'management คือการบริหาร หรือฝ่ายบริหารก็ได้', words: `
necktie|management|การบริหาร, ฝ่ายบริหาร|She studied hotel management.|เธอเรียนการบริหารโรงแรม
building-construction|development|การพัฒนา|The project is still in development.|โครงการยังอยู่ระหว่างพัฒนา
gear|operation|การดำเนินงาน, การผ่าตัด|The operation went well.|การผ่าตัดเป็นไปด้วยดี
office-building|organization|องค์กร|He works for a large organization.|เขาทำงานในองค์กรใหญ่
handshake|union|สหภาพ|The workers joined a union.|คนงานเข้าร่วมสหภาพ
folded-hands|assistance|ความช่วยเหลือ|Do you need any assistance?|คุณต้องการความช่วยเหลือไหม
delivery-truck|delivery|การจัดส่ง|Delivery is free this week.|สัปดาห์นี้ส่งฟรี
briefcase|employment|การจ้างงาน|She found employment in a bank.|เธอได้งานทำในธนาคาร` },
    { th: 'ผู้คนในองค์กร', en: 'Who does what', tip: 'representative มักย่อในภาษาพูดว่า rep', words: `
busts-in-silhouette|council|สภา|The city council built a new park.|สภาเมืองสร้างสวนสาธารณะใหม่
necktie|governor|ผู้ว่าการ|The governor visited our school.|ผู้ว่ามาเยี่ยมโรงเรียนเรา
speaking-head|representative|ผู้แทน|Talk to a sales representative.|คุยกับตัวแทนขาย
clapper-board|producer|ผู้ผลิต, ผู้อำนวยการสร้าง|He is a film producer.|เขาเป็นผู้อำนวยการสร้างหนัง
performing-arts|actress|นักแสดงหญิง|The actress won an award.|นักแสดงหญิงคนนั้นได้รางวัล
lab-coat|specialist|ผู้เชี่ยวชาญ|I need to see a skin specialist.|ฉันต้องไปหาหมอผิวหนัง
school|principal|ครูใหญ่|The principal knows every student.|ครูใหญ่รู้จักนักเรียนทุกคน
pilot|captain|กัปตัน|The captain welcomed us on board.|กัปตันต้อนรับเราขึ้นเครื่อง` },
    { th: 'วางแผนและตัดสินใจ', en: 'Planning and deciding', tip: 'commit to แปลว่าตกลงจะทำจริงจัง', words: `
thinking-face|determine|กำหนด, หาคำตอบ|We must determine the cause.|เราต้องหาสาเหตุให้ได้
handshake|commit|ให้คำมั่น, ทุ่มเท|I can't commit to a date yet.|ฉันยังรับปากวันไม่ได้
bullseye|intention|ความตั้งใจ|It was not my intention to hurt you.|ฉันไม่ได้ตั้งใจทำให้คุณเจ็บ
compass|guidance|คำแนะนำ|Thank you for your guidance.|ขอบคุณสำหรับคำแนะนำ
clipboard|preparation|การเตรียมตัว|Good preparation saves time.|เตรียมตัวดีช่วยประหยัดเวลา
label|define|นิยาม, กำหนด|How do you define success?|คุณนิยามความสำเร็จว่าอย่างไร
puzzle-piece|arrangement|การจัดเตรียม|We have a new work arrangement.|เรามีการจัดงานแบบใหม่
balance-scale|consideration|การพิจารณา|Thank you for your consideration.|ขอบคุณที่รับไว้พิจารณา` },
    { th: 'แจ้งข่าวและประกาศ', en: 'News and notices', tip: 'announcement มักได้ยินที่สถานีและสนามบิน', words: `
megaphone|announcement|ประกาศ|Listen to the announcement.|ฟังประกาศนะ
warning|warning|คำเตือน|There is a storm warning today.|วันนี้มีคำเตือนพายุ
chequered-flag|official|ที่เป็นทางการ|This is the official website.|นี่คือเว็บไซต์ทางการ
newspaper|publish|ตีพิมพ์, เผยแพร่|They publish a magazine every month.|พวกเขาออกนิตยสารทุกเดือน
clapping-hands|formal|เป็นทางการ|It is a formal letter.|เป็นจดหมายทางการ
scroll|edition|ฉบับพิมพ์|This is the first edition.|นี่คือฉบับพิมพ์ครั้งแรก
page-facing-up|registration|การลงทะเบียน|Registration opens on Monday.|เปิดลงทะเบียนวันจันทร์
speech-balloon|dialogue|บทสนทนา|The dialogue in this film is funny.|บทสนทนาในหนังเรื่องนี้ตลก` },
    { th: 'ความรู้สึกที่ลึกขึ้น', en: 'Deeper feelings', tip: 'stunning แรงกว่า beautiful มาก ใช้เมื่อสวยจนอึ้ง', words: `
astonished-face|shock|ความตกใจ|The news was a shock.|ข่าวนั้นน่าตกใจ
face-screaming-in-fear|panic|ตื่นตระหนก|Don't panic, we have time.|อย่าตกใจ เรามีเวลา
star-struck|stunning|สวยตะลึง|The view is stunning.|วิวสวยตะลึง
grinning-face|pleasure|ความยินดี|It was a pleasure to meet you.|ยินดีที่ได้พบคุณ
people-hugging|celebration|การเฉลิมฉลอง|It was a big celebration.|เป็นงานฉลองที่ยิ่งใหญ่
lion|courage|ความกล้า|It takes courage to say sorry.|การขอโทษต้องใช้ความกล้า
grimacing-face|awkward|กระอักกระอ่วน|There was an awkward silence.|เกิดความเงียบที่กระอักกระอ่วน
pensive-face|concern|ความกังวล|I understand your concern.|ฉันเข้าใจความกังวลของคุณ` },
    { th: 'ติชมให้ชัด', en: 'Praise and complaints', tip: 'คำว่า stupid แรงมาก ควรใช้กับการกระทำ ไม่ใช้กับคน', words: `
glowing-star|extraordinary|ไม่ธรรมดา|She has an extraordinary voice.|เธอมีเสียงที่ไม่ธรรมดา
bouquet|gorgeous|งดงามมาก|You look gorgeous tonight.|คืนนี้คุณสวยมาก
nauseated-face|disgusting|น่ารังเกียจ|The smell was disgusting.|กลิ่นนั้นน่ารังเกียจ
thumbs-down|horrible|แย่มาก|We had horrible weather.|เราเจออากาศแย่มาก
face-with-rolling-eyes|stupid|โง่, งี่เง่า|I made a stupid mistake.|ฉันทำพลาดงี่เง่ามาก
wastebasket|useless|ไร้ประโยชน์|This old map is useless.|แผนที่เก่านี้ใช้ไม่ได้แล้ว
trophy|worthy|คู่ควร|He is a worthy winner.|เขาเป็นผู้ชนะที่คู่ควร
face-with-diagonal-mouth|insane|บ้าบอ, เหลือเชื่อ|The prices here are insane.|ราคาที่นี่บ้าไปแล้ว` },
    { th: 'คุณเป็นคนแบบไหน 2', en: 'Personality words 2', tip: 'conservative ใช้กับแต่งตัวหรือความคิดแบบอนุรักษ์', words: `
person-running|productive|ทำงานได้ผลมาก|I am most productive in the morning.|ฉันทำงานได้ผลที่สุดตอนเช้า
shield|defensive|ปกป้องตัวเอง|Don't get so defensive.|อย่าเพิ่งร้อนตัวสิ
top-hat|conservative|หัวอนุรักษ์|My parents are quite conservative.|พ่อแม่ฉันค่อนข้างหัวโบราณ
gem-stone|precious|ล้ำค่า|Time with family is precious.|เวลากับครอบครัวมีค่ามาก
snail|steady|สม่ำเสมอ, มั่นคง|He has a steady job.|เขามีงานที่มั่นคง
shushing-face|silent|เงียบงัน|The whole room was silent.|ทั้งห้องเงียบกริบ
face-with-symbols-on-mouth|offensive|หยาบคาย, ทำให้ขุ่นเคือง|That joke is offensive.|มุกนั้นทำให้คนไม่พอใจ
t-shirt|casual|ลำลอง|You can wear casual clothes.|ใส่ชุดลำลองได้เลย` },
    { th: 'ร่างกายและการรักษา', en: 'Body and care', tip: 'blind ใช้ได้ทั้งคนและสัตว์ เช่น a blind man', words: `
leg|hip|สะโพก|She broke her hip last year.|ปีที่แล้วเธอสะโพกหัก
open-hands|palm|ฝ่ามือ|Hold it in your palm.|ถือไว้ในฝ่ามือ
person-lifting-weights|fitness|ความฟิตของร่างกาย|He goes to a fitness class.|เขาไปคลาสออกกำลังกาย
roll-of-paper|tissue|ทิชชู|Can I have a tissue?|ขอทิชชูหน่อย
sunglasses|blind|ตาบอด|The old dog is almost blind.|หมาแก่ตัวนั้นแทบมองไม่เห็นแล้ว
lungs|oxygen|ออกซิเจน|We need oxygen to live.|เราต้องใช้ออกซิเจนเพื่อมีชีวิต
heart-with-ribbon|aid|ความช่วยเหลือ|They sent aid to the village.|พวกเขาส่งความช่วยเหลือไปหมู่บ้าน
ring-buoy|survival|การอยู่รอด|Water is necessary for survival.|น้ำจำเป็นต่อการอยู่รอด` },
    { th: 'บ้าน ของ และเครื่องมือ', en: 'Home and tools', tip: 'trash เป็นคำอเมริกัน อังกฤษใช้ rubbish', words: `
wastebasket|trash|ขยะ|Please take out the trash.|ช่วยเอาขยะไปทิ้งที
framed-picture|frame|กรอบ|I need a frame for this photo.|ฉันต้องใช้กรอบสำหรับรูปนี้
roll-of-paper|sheet|แผ่น, ผ้าปูที่นอน|Give me a sheet of paper.|ขอกระดาษแผ่นหนึ่ง
fuel-pump|pump|ปั๊ม, สูบ|The water pump is broken.|ปั๊มน้ำเสีย
paperclip|clip|คลิป, หนีบ|I watched a funny clip.|ฉันดูคลิปตลก
sponge|filter|ตัวกรอง|Change the water filter every year.|เปลี่ยนไส้กรองน้ำทุกปี
bucket|dirt|ดิน, สิ่งสกปรก|There is dirt on your shoes.|รองเท้าคุณเปื้อนดิน
wheel|rubber|ยาง|Tyres are made of rubber.|ล้อรถทำจากยาง` },
    { th: 'เที่ยวและเดินทาง', en: 'Trips and travel', tip: 'cruise คือล่องเรือสำราญ ส่วน resort คือที่พักตากอากาศ', words: `
ferry|cruise|ล่องเรือสำราญ|They went on a cruise.|พวกเขาไปล่องเรือสำราญ
beach-with-umbrella|resort|รีสอร์ต|We stayed at a beach resort.|เราพักที่รีสอร์ตริมทะเล
luggage|tourism|การท่องเที่ยว|Tourism is important to Thailand.|การท่องเที่ยวสำคัญต่อไทย
airplane-arrival|arrival|การมาถึง|Check in on arrival.|เช็กอินเมื่อมาถึง
bellhop-bell|reception|แผนกต้อนรับ|Leave your key at reception.|ฝากกุญแจไว้ที่แผนกต้อนรับ
bus|van|รถตู้|We rented a van for the trip.|เราเช่ารถตู้ไปเที่ยว
railway-track|rail|ราง, ทางรถไฟ|I prefer to travel by rail.|ฉันชอบเดินทางด้วยรถไฟมากกว่า
sailboat|canal|คลอง|There is a market by the canal.|มีตลาดอยู่ริมคลอง` },
    { th: 'เวลาและลำดับ', en: 'Time and order', tip: 'afterwards แปลว่าหลังจากนั้น วางต้นหรือท้ายประโยคก็ได้', words: `
fast-forward-button|afterwards|หลังจากนั้น|We ate and went home afterwards.|เรากินข้าวแล้วค่อยกลับบ้าน
clockwise-vertical-arrows|routine|กิจวัตร|Exercise is part of my routine.|การออกกำลังกายเป็นกิจวัตรของฉัน
calendar|previous|ก่อนหน้า|My previous job was boring.|งานก่อนหน้านี้ของฉันน่าเบื่อ
input-numbers|sequence|ลำดับ|Put the pictures in sequence.|เรียงภาพตามลำดับ
party-popper|upcoming|ที่กำลังจะมาถึง|I am ready for my upcoming exam.|ฉันพร้อมสำหรับการสอบที่จะถึงแล้ว
high-voltage|rapid|รวดเร็ว|The city has seen rapid change.|เมืองนี้เปลี่ยนแปลงรวดเร็ว
repeat-button|frequent|บ่อย|There are frequent buses to town.|มีรถเมล์เข้าเมืองบ่อย
seedling|initially|ในตอนแรก|I was initially afraid of dogs.|ตอนแรกฉันกลัวหมา` },
    { th: 'อดีตและประวัติศาสตร์', en: 'Looking back', tip: 'historic คือสำคัญทางประวัติศาสตร์ ส่วน historical คือเกี่ยวกับอดีต', words: `
castle|historic|สำคัญในประวัติศาสตร์|We walked around the historic centre.|เราเดินรอบย่านเมืองเก่า
scroll|historical|เชิงประวัติศาสตร์|She writes historical novels.|เธอเขียนนิยายอิงประวัติศาสตร์
crossed-swords|enemy|ศัตรู|Cats are the enemy of mice.|แมวเป็นศัตรูของหนู
latin-cross|priest|บาทหลวง, พระ|The priest spoke softly.|บาทหลวงพูดเสียงเบา
chains|slave|ทาส|The book is about a slave.|หนังสือเล่มนี้เกี่ยวกับทาสคนหนึ่ง
crown|emperor|จักรพรรดิ|The emperor lived in this palace.|จักรพรรดิเคยประทับในวังนี้
horse|knight|อัศวิน|The knight rode a white horse.|อัศวินขี่ม้าขาว
open-book|tale|นิทาน, เรื่องเล่า|Grandma told us a tale.|ยายเล่านิทานให้เราฟัง` },
    { th: 'ความจริงและความเห็น', en: 'What is true', tip: 'exact คือตรงเป๊ะ ส่วน correct คือถูกต้อง', words: `
bullseye|exact|แน่นอน, เป๊ะ|I need the exact price.|ฉันต้องการราคาที่แน่นอน
no-entry|absolute|โดยสิ้นเชิง|The party was an absolute disaster.|งานเลี้ยงพังไม่เป็นท่า
herb|original|ดั้งเดิม, ต้นฉบับ|The original film is better.|หนังต้นฉบับดีกว่า
person-shrugging|apparent|เห็นได้ชัด|He left for no apparent reason.|เขาออกไปโดยไม่มีเหตุผลชัดเจน
input-latin-letters|definition|คำนิยาม|Check the definition of this word.|ดูความหมายของคำนี้
folded-hands|belief|ความเชื่อ|She has a strong belief in God.|เธอมีความเชื่อในพระเจ้าอย่างแรงกล้า
thought-balloon|impression|ความประทับใจ, ภาพจำ|He made a good first impression.|เขาสร้างความประทับใจแรกที่ดี
light-bulb|imagination|จินตนาการ|Children have a great imagination.|เด็ก ๆ มีจินตนาการดีมาก` },
    { th: 'ปริมาณและการเปลี่ยนแปลง', en: 'Amounts and change', tip: 'reduction มาจาก reduce ใช้พูดถึงส่วนลดก็ได้', words: `
chart-decreasing|reduction|การลดลง|There is a reduction in price today.|วันนี้มีการลดราคา
straight-ruler|extend|ขยาย, ต่อเวลา|Can I extend my stay?|ฉันขอพักต่อได้ไหม
control-knobs|range|ช่วง, ความหลากหลาย|The shop has a wide range of shoes.|ร้านนี้มีรองเท้าหลากหลาย
telephone-receiver|numerous|มากมาย|He made numerous phone calls.|เขาโทรศัพท์ไปหลายครั้ง
glass-of-milk|capacity|ความจุ|The hall has a capacity of 500.|ห้องโถงจุคนได้ 500 คน
mountain|vast|กว้างใหญ่|The desert is vast.|ทะเลทรายกว้างใหญ่
balance-scale|moderate|ปานกลาง|Cook it over moderate heat.|ปรุงด้วยไฟปานกลาง
thermometer|vary|แตกต่างกันไป|Prices vary from shop to shop.|ราคาต่างกันไปแต่ละร้าน` },
    { th: 'อุบัติเหตุและภัย', en: 'Accidents and danger', tip: 'by accident แปลว่าโดยไม่ตั้งใจ เหมือน accidentally', words: `
collision|explosion|การระเบิด|We heard an explosion.|เราได้ยินเสียงระเบิด
face-with-open-eyes-and-hand-over-mouth|accidentally|โดยไม่ได้ตั้งใจ|I accidentally deleted the file.|ฉันลบไฟล์โดยไม่ตั้งใจ
banana|slip|ลื่น|Be careful not to slip.|ระวังลื่นนะ
wilted-flower|harm|อันตราย, ทำร้าย|Too much sun can harm your skin.|แดดมากไปทำร้ายผิวได้
bomb|bomb|ระเบิด|The bomb did not go off.|ระเบิดไม่ทำงาน
derelict-house|destruction|การทำลายล้าง|The storm caused great destruction.|พายุสร้างความเสียหายมหาศาล
police-officer|prisoner|นักโทษ|The prisoner tried to escape.|นักโทษพยายามหนี
tornado|chaos|ความโกลาหล|The airport was in chaos.|สนามบินวุ่นวายไปหมด` },
    { th: 'กฎหมายและความปลอดภัย', en: 'Law and safety', tip: 'secure คือปลอดภัยจากคนร้าย ส่วน safe ใช้ทั่วไป', words: `
locked-with-key|secure|มั่นคงปลอดภัย|Use a secure password.|ใช้รหัสผ่านที่ปลอดภัย
clipboard|regulation|ข้อบังคับ|There is a new safety regulation.|มีข้อบังคับความปลอดภัยใหม่
umbrella|protection|การปกป้อง|This cream gives protection from the sun.|ครีมนี้ช่วยกันแดด
raised-fist|defend|ป้องกัน, ปกป้อง|You have the right to defend yourself.|คุณมีสิทธิ์ป้องกันตัว
judge|punishment|การลงโทษ|The punishment was too hard.|บทลงโทษหนักเกินไป
passport-control|permit|ใบอนุญาต, อนุญาต|You need a work permit.|คุณต้องมีใบอนุญาตทำงาน
prohibited|refusal|การปฏิเสธ|His refusal surprised us.|การปฏิเสธของเขาทำให้เราแปลกใจ
scroll|copyright|ลิขสิทธิ์|This photo is under copyright.|รูปนี้มีลิขสิทธิ์` },
    { th: 'เรื่องเรียนและวิจัย', en: 'Study and research', tip: 'psychology ตัว p ไม่ออกเสียง', words: `
test-tube|chemistry|เคมี|Chemistry was my best subject.|เคมีเป็นวิชาที่ฉันเก่งที่สุด
microbe|biology|ชีววิทยา|She teaches biology.|เธอสอนชีววิทยา
bar-chart|economics|เศรษฐศาสตร์|He has a degree in economics.|เขาจบเศรษฐศาสตร์
feather|poetry|บทกวี|I sometimes write poetry.|บางครั้งฉันเขียนบทกวี
input-numbers|formula|สูตร|Do you remember the formula?|คุณจำสูตรได้ไหม
graduation-cap|academy|สถาบัน, โรงเรียนเฉพาะทาง|He studies at a music academy.|เขาเรียนที่สถาบันดนตรี
classical-building|institute|สถาบัน|She works at a language institute.|เธอทำงานที่สถาบันภาษา
triangular-ruler|angle|มุม|Try a different camera angle.|ลองเปลี่ยนมุมกล้อง` },
    { th: 'คุยเรื่องประชุมและเอกสาร', en: 'Meetings and files', tip: 'session คือช่วงเวลาทำกิจกรรมหนึ่งครั้ง', words: `
alarm-clock|session|ช่วงเวลา, รอบ|The training session lasts an hour.|การอบรมรอบหนึ่งนานหนึ่งชั่วโมง
page-with-curl|term|ภาคเรียน, คำศัพท์เฉพาะ|The new term starts in May.|ภาคเรียนใหม่เริ่มเดือนพฤษภาคม
bookmark|format|รูปแบบ|Save it in PDF format.|บันทึกเป็นรูปแบบ PDF
floppy-disk|index|ดัชนี|Look for the word in the index.|หาคำนี้ในดัชนี
hourglass-done|current|ปัจจุบัน|What is your current address?|ที่อยู่ปัจจุบันของคุณคืออะไร
door|setting|ฉาก, การตั้งค่า|Open the setting for sound.|เปิดการตั้งค่าเสียง
bust-in-silhouette|status|สถานะ|Check the status of your order.|ตรวจสถานะคำสั่งซื้อของคุณ
artist-palette|logo|โลโก้|I like the new logo.|ฉันชอบโลโก้ใหม่` },
    { th: 'ติดต่อกับผู้คน', en: 'Between people', tip: 'absence กับ presence เป็นคำตรงข้ามกัน', words: `
raising-hands|participation|การมีส่วนร่วม|Thank you for your participation.|ขอบคุณที่มีส่วนร่วม
houses|household|ครัวเรือน|Each household gets one box.|แต่ละครัวเรือนได้หนึ่งกล่อง
clinking-glasses|buddy|เพื่อนซี้|He is my old school buddy.|เขาเป็นเพื่อนซี้สมัยเรียน
link|relation|ความสัมพันธ์|What is the relation between them?|พวกเขามีความสัมพันธ์กันอย่างไร
couch-and-lamp|presence|การอยู่ด้วย, การปรากฏตัว|I feel calm in her presence.|ฉันรู้สึกสงบเวลาเธออยู่ด้วย
empty-nest|absence|การไม่อยู่|Nobody noticed my absence.|ไม่มีใครสังเกตว่าฉันไม่อยู่
speaking-head|interaction|การมีปฏิสัมพันธ์|Children learn through interaction.|เด็กเรียนรู้ผ่านการมีปฏิสัมพันธ์
people-hugging|humanity|มนุษยชาติ, ความเมตตา|She treats everyone with humanity.|เธอปฏิบัติต่อทุกคนอย่างมีเมตตา` },
    { th: 'กริยาที่ใช้บ่อย', en: 'Useful verbs', tip: 'pretend to be แปลว่าแกล้งเป็น', words: `
clown-face|pretend|แกล้งทำ|Let's pretend to be asleep.|มาแกล้งหลับกัน
raised-hand|dare|กล้า|I didn't dare to ask.|ฉันไม่กล้าถาม
package|occur|เกิดขึ้น|Mistakes occur every day.|ความผิดพลาดเกิดขึ้นทุกวัน
unlocked|enable|ทำให้สามารถ|Enable sound to hear the word.|เปิดเสียงเพื่อฟังคำศัพท์
gear|generate|สร้าง, ผลิต|Wind can generate electricity.|ลมผลิตไฟฟ้าได้
teacher|engage|มีส่วนร่วม, หมั้น|Good teachers engage their students.|ครูที่ดีทำให้นักเรียนมีส่วนร่วม
clapping-hands|recognize|จำได้, ยอมรับ|I didn't recognize you.|ฉันจำคุณไม่ได้
musical-notes|reflect|สะท้อน|The lake can reflect the sky.|ทะเลสาบสะท้อนท้องฟ้าได้` },
    { th: 'กริยาที่ใช้บ่อย 2', en: 'Useful verbs 2', tip: 'relate to แปลว่าเกี่ยวข้องกับ หรือเข้าใจความรู้สึก', words: `
heart-hands|relate|เกี่ยวข้อง, เข้าใจความรู้สึก|I can relate to that story.|ฉันเข้าใจเรื่องนั้นเลย
evergreen-tree|surround|ล้อมรอบ|Trees surround the house.|ต้นไม้ล้อมรอบบ้าน
trophy|compete|แข่งขัน|Ten teams will compete today.|วันนี้มีสิบทีมลงแข่ง
hourglass-not-done|reserve|จอง, สำรอง|I would like to reserve a table.|ฉันอยากจองโต๊ะ
magnifying-glass-tilted-left|observe|สังเกต|Observe the birds quietly.|สังเกตนกเงียบ ๆ
chart-increasing|monitor|เฝ้าติดตาม, จอภาพ|Doctors monitor his heart.|หมอเฝ้าดูอาการหัวใจเขา
gear|modify|ดัดแปลง|You can modify the recipe.|คุณปรับสูตรอาหารได้
backhand-index-pointing-up|select|เลือก|Select your language first.|เลือกภาษาของคุณก่อน` },
    { th: 'เสียง เพลง และศิลปะ', en: 'Sound, music and art', tip: 'opera, jazz และ classical ใช้บอกแนวเพลงได้', words: `
performing-arts|musical|ละครเพลง, ทางดนตรี|We saw a musical in London.|เราดูละครเพลงที่ลอนดอน
drum|jazz|เพลงแจ๊ส|This bar plays jazz.|บาร์นี้เปิดเพลงแจ๊ส
musical-score|classical|คลาสสิก (ดนตรี)|I study with classical music on.|ฉันเปิดเพลงคลาสสิกตอนอ่านหนังสือ
wine-glass|opera|โอเปรา|Have you ever been to the opera?|คุณเคยดูโอเปราไหม
paintbrush|portrait|ภาพเหมือนบุคคล|He painted a portrait of his wife.|เขาวาดภาพเหมือนภรรยา
speaker-high-volume|pitch|ระดับเสียง, สนาม|Her voice has a high pitch.|เสียงเธอแหลมสูง
yarn|craft|งานฝีมือ|I bought it at a craft market.|ฉันซื้อมาจากตลาดงานฝีมือ
framed-picture|visual|ทางสายตา, ด้านภาพ|The film has great visual effects.|หนังมีภาพพิเศษที่ดีมาก` },
    { th: 'ธรรมชาติและของมีค่า', en: 'Nature and materials', tip: 'coal เป็นนามนับไม่ได้ ไม่เติม s', words: `
rock|coal|ถ่านหิน|They burn coal for heat.|พวกเขาเผาถ่านหินเพื่อความร้อน
water-wave|stream|ลำธาร, สตรีม|A small stream runs behind the house.|มีลำธารเล็กหลังบ้าน
dolphin|marine|เกี่ยวกับทะเล|She studies marine animals.|เธอศึกษาสัตว์ทะเล
evergreen-tree|outdoor|กลางแจ้ง|The hotel has an outdoor pool.|โรงแรมมีสระกลางแจ้ง
ringed-planet|Mars|ดาวอังคาร|Could people live on Mars?|คนจะอยู่บนดาวอังคารได้ไหม
wilted-flower|grave|หลุมศพ, ร้ายแรง|They put flowers on the grave.|พวกเขาวางดอกไม้ที่หลุมศพ
cow|bull|วัวตัวผู้|The bull is very strong.|วัวตัวผู้แข็งแรงมาก
ogre|beast|สัตว์ร้าย|The beast lives in the forest.|สัตว์ร้ายอยู่ในป่า` },
    { th: 'เงินและการซื้อขาย', en: 'Money and trade', tip: 'consumption ใช้กับการใช้ไฟ น้ำ และอาหาร', words: `
beverage-box|consumption|การบริโภค, การใช้|Reduce your sugar consumption.|ลดการกินน้ำตาล
credit-card|loss|การสูญเสีย, ขาดทุน|The company made a loss.|บริษัทขาดทุน
label|exclusive|เฉพาะกลุ่ม, หรูหรา|It is an exclusive hotel.|เป็นโรงแรมสุดหรู
balance-scale|equivalent|เทียบเท่า|One mile is equivalent to 1.6 kilometres.|หนึ่งไมล์เทียบเท่า 1.6 กิโลเมตร
money-bag|economic|ทางเศรษฐกิจ|The country has economic problems.|ประเทศมีปัญหาเศรษฐกิจ
shopping-cart|ads|โฆษณา (หลายชิ้น)|There are too many ads online.|โฆษณาออนไลน์เยอะเกินไป
bank|bond|พันธะ, ความผูกพัน|They share a strong bond.|พวกเขาผูกพันกันมาก
currency-exchange|settlement|การตกลง, การชำระ|They reached a settlement.|พวกเขาตกลงกันได้` },
    { th: 'มนุษย์กับสังคม', en: 'People and society', tip: 'homeless ใช้พูดถึงคนไร้บ้าน the homeless หมายถึงทั้งกลุ่ม', words: `
derelict-house|homeless|ไร้บ้าน|He helps homeless people.|เขาช่วยเหลือคนไร้บ้าน
chart-decreasing|unemployment|การว่างงาน|Unemployment is rising again.|การว่างงานเพิ่มขึ้นอีกแล้ว
dna|genetic|ทางพันธุกรรม|It is a genetic disease.|มันเป็นโรคทางพันธุกรรม
place-of-worship|religious|เกี่ยวกับศาสนา|It is a religious holiday.|เป็นวันหยุดทางศาสนา
person-in-lotus-position|spiritual|ทางจิตวิญญาณ|Yoga can be a spiritual practice.|โยคะเป็นการฝึกจิตใจได้
raised-fist|unity|ความสามัคคี|Unity makes us strong.|ความสามัคคีทำให้เราเข้มแข็ง
no-smoking|restriction|ข้อจำกัด|There is an age restriction.|มีการจำกัดอายุ
ballot-box-with-ballot|politics|การเมือง|They never discuss politics.|พวกเขาไม่เคยคุยเรื่องการเมือง` },
    { th: 'คำบอกลักษณะ', en: 'Describing problems and looks', tip: 'mechanical ใช้กับเครื่องกล ส่วน electrical ใช้กับไฟฟ้า', words: `
wrench|mechanical|เกี่ยวกับเครื่องกล|The bus had a mechanical problem.|รถเมล์มีปัญหาเครื่องยนต์
electric-plug|electrical|เกี่ยวกับไฟฟ้า|We sell electrical goods.|เราขายเครื่องใช้ไฟฟ้า
face-with-head-bandage|severe|รุนแรง, สาหัส|She has a severe headache.|เธอปวดหัวรุนแรง
rolled-up-newspaper|widespread|แพร่หลาย|The news caused widespread worry.|ข่าวทำให้คนกังวลไปทั่ว
glowing-star|prominent|โดดเด่น|He is a prominent lawyer.|เขาเป็นทนายที่มีชื่อเสียง
high-voltage|immediate|ทันที|We need an immediate answer.|เราต้องการคำตอบทันที
page-facing-up|plain|เรียบ ๆ, ไม่มีลาย|She wore a plain white shirt.|เธอใส่เสื้อขาวเรียบ ๆ
eyes|visible|มองเห็นได้|The stars are visible tonight.|คืนนี้มองเห็นดาว` },
    { th: 'ดูหนังและเรื่องแต่ง', en: 'Film and fiction', tip: 'entertainment เป็นนามนับไม่ได้', words: `
movie-camera|entertainment|ความบันเทิง|The hotel offers live entertainment.|โรงแรมมีการแสดงสด
dragon|fantasy|แฟนตาซี, จินตนาการ|I love fantasy books.|ฉันชอบหนังสือแฟนตาซี
magic-wand|trick|กล, อุบาย|He showed us a card trick.|เขาเล่นกลไพ่ให้เราดู
thought-balloon|theme|ธีม, หัวข้อหลัก|What is the theme of the party?|งานเลี้ยงธีมอะไร
crown|glory|ความรุ่งโรจน์|He remembers his days of glory.|เขายังจำวันอันรุ่งโรจน์ได้
speech-balloon|narrative|เรื่องเล่า, การเล่าเรื่อง|The narrative is easy to follow.|การเล่าเรื่องติดตามง่าย
sparkles|magical|ราวกับมีเวทมนตร์|It was a magical night.|เป็นคืนที่ราวกับมีเวทมนตร์
artist-palette|classic|คลาสสิก, อมตะ|It is a classic film.|เป็นหนังอมตะ` },
    { th: 'อาหารและรสชาติ', en: 'Food and flavour', tip: 'raw แปลว่าดิบ ส่วน rare คือสุกน้อย', words: `
face-savoring-food|flavor|รสชาติ|What flavor do you want?|อยากได้รสอะไร
hot-pepper|sauce|ซอส|This sauce is very hot.|ซอสนี้เผ็ดมาก
sandwich|ham|แฮม|I would like a ham sandwich.|ขอแซนด์วิชแฮม
cherries|cherry|เชอร์รี|There is a cherry on the cake.|มีเชอร์รีอยู่บนเค้ก
pear|pear|ลูกแพร์|This pear is very sweet.|ลูกแพร์ลูกนี้หวานมาก
bowl-with-spoon|mixture|ส่วนผสม|Pour the mixture into a pan.|เทส่วนผสมลงในกระทะ
cup-with-straw|soda|น้ำอัดลม|Can I have a soda?|ขอน้ำอัดลมหนึ่งแก้ว
peanuts|nut|ถั่วเปลือกแข็ง|She has a nut allergy.|เธอแพ้ถั่ว` },
    { th: 'อารมณ์ของฉัน', en: 'My emotions', tip: 'depressed แรงกว่า sad มาก ใช้กับภาวะซึมเศร้าด้วย', words: `
red-heart|emotion|อารมณ์|He never shows emotion.|เขาไม่เคยแสดงอารมณ์
anxious-face-with-sweat|anxious|วิตกกังวล|I feel anxious before exams.|ฉันกังวลก่อนสอบ
pouting-face|rage|ความเดือดดาล|He shouted in rage.|เขาตะโกนด้วยความเดือดดาล
disappointed-face|miserable|ทุกข์ใจ|She looked miserable.|เธอดูทุกข์ใจ
flushed-face|ashamed|ละอายใจ|He was ashamed of his words.|เขาละอายใจกับคำพูดตัวเอง
beaming-face-with-smiling-eyes|delighted|ปลื้มใจมาก|We are delighted with the result.|เราปลื้มกับผลลัพธ์มาก
high-heeled-shoe|uncomfortable|อึดอัด, ไม่สบายตัว|These shoes are uncomfortable.|รองเท้าคู่นี้ใส่ไม่สบาย
rolling-on-the-floor-laughing|humor|อารมณ์ขัน|I like his sense of humor.|ฉันชอบอารมณ์ขันของเขา` },
    { th: 'ในเมืองและการเดินทาง 2', en: 'Getting around 2', tip: 'metro คือรถไฟฟ้าใต้ดิน อเมริกันใช้ subway', words: `
metro|subway|รถไฟใต้ดิน (อเมริกัน)|Take the subway to the museum.|นั่งรถไฟใต้ดินไปพิพิธภัณฑ์
motorway|avenue|ถนนใหญ่|The shop is on Fifth Avenue.|ร้านอยู่ที่ถนนฟิฟท์อเวนิว
house|cabin|กระท่อม, ห้องโดยสาร|We rented a cabin in the woods.|เราเช่ากระท่อมในป่า
bellhop-bell|inn|โรงแรมเล็ก|We slept at a small inn.|เรานอนที่โรงแรมเล็ก ๆ
motor-scooter|motorcycle|มอเตอร์ไซค์|He rides a motorcycle to work.|เขาขี่มอเตอร์ไซค์ไปทำงาน
high-speed-train|transportation|การขนส่ง|Public transportation is cheap here.|ขนส่งสาธารณะที่นี่ถูก
houses|neighborhood|ย่านที่อยู่|This is a quiet neighborhood.|ย่านนี้เงียบสงบ
round-pushpin|nowadays|ทุกวันนี้|Nowadays, everyone has a phone.|ทุกวันนี้ทุกคนมีโทรศัพท์` },
    { th: 'สายน้ำ ต้นไม้ และสัตว์', en: 'Nature around us', tip: 'creature ใช้กับสิ่งมีชีวิตทุกชนิดยกเว้นพืช', words: `
water-wave|creek|ลำห้วย|The children play in the creek.|เด็ก ๆ เล่นในลำห้วย
paw-prints|creature|สิ่งมีชีวิต|The whale is a huge creature.|วาฬเป็นสัตว์ตัวใหญ่มหึมา
mountain|cliff|หน้าผา|Stay away from the cliff.|อยู่ห่างหน้าผาไว้
sun|sunshine|แสงแดด|I love the morning sunshine.|ฉันชอบแดดยามเช้า
tornado|hurricane|พายุเฮอร์ริเคน|The hurricane destroyed many homes.|เฮอร์ริเคนทำลายบ้านหลายหลัง
deer|deer|กวาง|A deer crossed the road.|กวางตัวหนึ่งข้ามถนน
umbrella-on-ground|shade|ร่มเงา|Let's sit in the shade.|ไปนั่งในร่มกัน
palm-tree|tropical|เขตร้อน|Mango is a tropical fruit.|มะม่วงเป็นผลไม้เขตร้อน` },
    { th: 'สุขภาพและหมอ', en: 'Health and doctors', tip: 'medication คือยาที่หมอสั่งให้ใช้ต่อเนื่อง', words: `
pill|medication|ยาที่ต้องใช้|Are you taking any medication?|คุณกินยาอะไรอยู่ไหม
lab-coat|surgeon|ศัลยแพทย์|The surgeon saved his life.|ศัลยแพทย์ช่วยชีวิตเขาไว้
lungs|lung|ปอด|Smoking can cause lung disease.|การสูบบุหรี่ทำให้เป็นโรคปอดได้
hospital|clinic|คลินิก|The clinic opens at nine.|คลินิกเปิดเก้าโมง
candy|diabetes|เบาหวาน|My grandfather has diabetes.|ปู่ฉันเป็นเบาหวาน
telescope|eyesight|สายตา|My eyesight is getting worse.|สายตาฉันแย่ลง
person-in-lotus-position|yoga|โยคะ|She does yoga every morning.|เธอเล่นโยคะทุกเช้า
broken-heart|weakness|จุดอ่อน|Chocolate is my weakness.|ช็อกโกแลตคือจุดอ่อนของฉัน` },
    { th: 'เรียนต่อและสอบ', en: 'Further study', tip: 'scholarship คือทุนการศึกษาที่ให้ตามผลงาน', words: `
graduation-cap|scholarship|ทุนการศึกษา|She won a scholarship.|เธอได้ทุนการศึกษา
teacher|lecture|การบรรยาย|The lecture was too long.|การบรรยายยาวเกินไป
calendar|semester|ภาคเรียน (อเมริกัน)|The semester ends in December.|ภาคเรียนจบเดือนธันวาคม
input-numbers|equation|สมการ|I can't solve this equation.|ฉันแก้สมการนี้ไม่ได้
school|elementary|ระดับประถม|He is in elementary school.|เขาเรียนชั้นประถม
bar-chart|graph|กราฟ|Look at the graph on page two.|ดูกราฟหน้าสอง
party-popper|graduation|พิธีจบการศึกษา|My family came to my graduation.|ครอบครัวมางานรับปริญญาฉัน
input-latin-letters|translation|การแปล|This is a good translation.|นี่เป็นคำแปลที่ดี` },
    { th: 'กริยาในบ้านและที่ทำงาน', en: 'Verbs for daily life', tip: 'skip breakfast แปลว่าไม่กินมื้อเช้า', words: `
next-track-button|skip|ข้าม|I often skip breakfast.|ฉันมักไม่กินมื้อเช้า
magnifying-glass-tilted-left|seek|แสวงหา|You should seek help.|คุณควรขอความช่วยเหลือ
person-pouting|quarrel|ทะเลาะ|They quarrel about money.|พวกเขาทะเลาะกันเรื่องเงิน
crystal-ball|predict|ทำนาย|Nobody can predict the future.|ไม่มีใครทำนายอนาคตได้
globe-showing-asia-australia|wander|เดินเที่ยวเรื่อยเปื่อย|We like to wander around the old town.|เราชอบเดินเล่นรอบเมืองเก่า
people-hugging|embrace|โอบกอด, เปิดรับ|Embrace new ideas.|เปิดรับความคิดใหม่ ๆ
input-symbols|indicate|บ่งบอก|These signs indicate danger.|ป้ายเหล่านี้บอกว่ามีอันตราย
counterclockwise-arrows-button|swap|สลับ, แลกกัน|Can we swap seats?|เราสลับที่นั่งกันได้ไหม` },
    { th: 'กริยาในบ้านและที่ทำงาน 2', en: 'Verbs for daily life 2', tip: 'scan a code แปลว่าสแกนโค้ด ใช้บ่อยเวลาจ่ายเงิน', words: `
teapot|pour|เท, ริน|Pour the tea slowly.|รินชาช้า ๆ
person-standing|lean|พิง, เอนตัว|Don't lean on the door.|อย่าพิงประตู
knot|bind|ผูก, มัด|Bind the papers together.|มัดกระดาษเข้าด้วยกัน
hammer|smash|ทุบแตก|Be careful not to smash the glass.|ระวังอย่าทำแก้วแตก
eyes|scan|สแกน, กวาดตาดู|Scan this code to pay.|สแกนโค้ดนี้เพื่อจ่ายเงิน
ice|freeze|แช่แข็ง|You can freeze the bread.|แช่แข็งขนมปังไว้ได้
crayon|scratch|เกา, ขีดข่วน|The cat might scratch you.|แมวอาจข่วนคุณ
face-screaming-in-fear|scream|กรีดร้อง|I heard someone scream.|ฉันได้ยินเสียงคนกรีดร้อง` },
    { th: 'คำบอกลักษณะที่ใช้บ่อย', en: 'Handy adjectives', tip: 'pale ใช้ได้กับทั้งสีหน้าและสีอ่อน', words: `
face-with-thermometer|pale|ซีด, สีอ่อน|You look pale today.|วันนี้คุณดูซีด
droplet|shallow|ตื้น|The water is shallow here.|น้ำตรงนี้ตื้น
high-voltage|urgent|เร่งด่วน|I have an urgent message.|ฉันมีข้อความด่วน
sparkles|charming|มีเสน่ห์|It is a charming little town.|เป็นเมืองเล็ก ๆ ที่มีเสน่ห์
clown-face|bizarre|ประหลาดพิลึก|I had a bizarre dream.|ฉันฝันประหลาดมาก
dove|humble|ถ่อมตัว|He is famous but humble.|เขาดังแต่ถ่อมตัว
money-with-wings|wealthy|ร่ำรวย|She comes from a wealthy family.|เธอมาจากครอบครัวร่ำรวย
ok-hand|convenient|สะดวก|Is Friday convenient for you?|วันศุกร์คุณสะดวกไหม` },
    { th: 'คำบอกลักษณะที่ใช้บ่อย 2', en: 'Handy adjectives 2', tip: 'unfair มาจาก un กับ fair แปลว่าไม่ยุติธรรม', words: `
balance-scale|unfair|ไม่ยุติธรรม|That rule is unfair.|กฎนั้นไม่ยุติธรรม
bullseye|realistic|สมจริง, อยู่กับความจริง|Set a realistic goal.|ตั้งเป้าหมายที่เป็นจริงได้
artist-palette|artistic|มีหัวศิลปะ|My sister is very artistic.|พี่สาวฉันมีหัวศิลปะมาก
star-struck|fascinating|น่าหลงใหล|It was a fascinating story.|เป็นเรื่องที่น่าทึ่ง
wilted-flower|tragic|น่าเศร้าสลด|It was a tragic accident.|เป็นอุบัติเหตุที่น่าสลดใจ
trophy|glorious|งดงาม, รุ่งโรจน์|We had glorious weather.|เราเจออากาศดีงดงาม
shield|harmless|ไม่มีอันตราย|This spider is harmless.|แมงมุมตัวนี้ไม่มีอันตราย
ghost|invisible|มองไม่เห็น|The ghost is invisible.|ผีมองไม่เห็นด้วยตา` },
    { th: 'อุปกรณ์และดิจิทัล', en: 'Devices and digital', tip: 'clue คือคำใบ้ มักใช้ว่า I have no clue. แปลว่าไม่รู้เลย', words: `
laptop|tablet|แท็บเล็ต, ยาเม็ด|I read books on my tablet.|ฉันอ่านหนังสือบนแท็บเล็ต
wireless|wireless|ไร้สาย|These are wireless headphones.|นี่คือหูฟังไร้สาย
backhand-index-pointing-up|icon|ไอคอน, สัญลักษณ์|Tap the icon to open the app.|แตะไอคอนเพื่อเปิดแอป
detective|clue|เบาะแส, คำใบ้|Give me a clue.|ขอคำใบ้หน่อย
page-facing-up|layout|การจัดวาง|I like the layout of this page.|ฉันชอบการจัดวางของหน้านี้
puzzle-piece|patch|แผ่นปะ, แพตช์|The game needs a new patch.|เกมต้องลงแพตช์ใหม่
camera|lens|เลนส์|The camera lens is dirty.|เลนส์กล้องสกปรก
joystick|console|เครื่องเล่นเกม|He got a game console for his birthday.|เขาได้เครื่องเล่นเกมเป็นของขวัญวันเกิด` },
    { th: 'ผู้คนรอบตัว', en: 'People around us', tip: 'gentleman ใช้พูดถึงผู้ชายอย่างสุภาพ พหูพจน์คือ gentlemen', words: `
person-in-tuxedo|gentleman|สุภาพบุรุษ|A gentleman helped me with my bag.|สุภาพบุรุษคนหนึ่งช่วยถือกระเป๋าให้ฉัน
old-woman|widow|หญิงม่าย|The widow lives alone.|หญิงม่ายอยู่คนเดียว
student|pupil|นักเรียน|Every pupil has a desk.|นักเรียนทุกคนมีโต๊ะ
open-book|poet|กวี|The poet was born here.|กวีคนนั้นเกิดที่นี่
person-running|rival|คู่แข่ง|He beat his old rival.|เขาเอาชนะคู่แข่งเก่าได้
baby-angel|fairy|นางฟ้า|She dressed up as a fairy.|เธอแต่งตัวเป็นนางฟ้า
dog-face|companion|เพื่อนร่วมทาง|A dog is a good companion.|หมาเป็นเพื่อนที่ดี
headphone|listener|ผู้ฟัง|You are a good listener.|คุณเป็นผู้ฟังที่ดี` },
  ] },
  { id: 'b2', sets: [
    { th: 'ปรับสมดุลชีวิต', en: 'Work and life balance', tip: 'burnt out ใช้กับคนที่หมดไฟเพราะทำงานหนักเกินไป', words: `
low-battery|burnt out|หมดไฟ|I feel completely burnt out.|ฉันหมดไฟสุด ๆ
water-wave|swamped|งานท่วมหัว|I am swamped with work.|งานฉันท่วมหัว
clipboard|workload|ปริมาณงาน|My workload doubled this year.|ปีนี้งานฉันเพิ่มเป็นสองเท่า
house-with-garden|remote|ทางไกล|I have a remote job.|ฉันทำงานแบบทางไกล
person-cartwheeling|flexible|ยืดหยุ่น|My hours are quite flexible.|เวลาทำงานฉันค่อนข้างยืดหยุ่น
metro|commute|การเดินทางไปทำงาน|My commute takes an hour.|ฉันเดินทางไปทำงานหนึ่งชั่วโมง
stop-sign|set boundaries|กำหนดขอบเขต|Learn to set boundaries at work.|หัดกำหนดขอบเขตในที่ทำงาน
beach-with-umbrella|unwind|ผ่อนคลาย|I cook to unwind.|ฉันทำอาหารเพื่อผ่อนคลาย` },
    { th: 'ในห้องประชุม', en: 'In meetings', tip: 'follow up คือติดตามเรื่องต่อหลังคุยกันแล้ว', words: `
clipboard|minutes|บันทึกการประชุม|Who is taking the minutes today?|วันนี้ใครจดบันทึกการประชุม
balance-scale|consensus|ความเห็นพ้อง|We finally reached a consensus.|ในที่สุดเราก็เห็นพ้องกัน
incoming-envelope|follow up|ติดตามเรื่อง|I will follow up by email.|ฉันจะตามเรื่องทางอีเมล
speech-balloon|feedback|ความเห็นกลับ|Thanks for the honest feedback.|ขอบคุณสำหรับความเห็นตรง ๆ
red-exclamation-mark|priority|เรื่องสำคัญอันดับแรก|Safety is our top priority.|ความปลอดภัยสำคัญที่สุด
glowing-star|initiative|ความคิดริเริ่ม|She shows a lot of initiative.|เธอมีความคิดริเริ่มมาก
light-bulb|brainstorm|ระดมความคิด|Let's brainstorm some ideas.|มาระดมความคิดกันเถอะ
hourglass-not-done|postpone|เลื่อนออกไป|We need to postpone the launch.|เราต้องเลื่อนการเปิดตัว` },
    { th: 'ซื้อของอย่างฉลาด', en: 'Smart shopping', tip: 'worth ตามด้วยราคาหรือ -ing เช่น It is worth buying.', words: `
money-bag|affordable|ราคาเอื้อมถึง|We need affordable housing.|เราต้องการที่อยู่ราคาเอื้อมถึง
shopping-cart|groceries|ของกินของใช้เข้าบ้าน|I buy groceries on Sundays.|ฉันซื้อของเข้าบ้านทุกวันอาทิตย์
label|brand|ยี่ห้อ|Which brand do you prefer?|คุณชอบยี่ห้อไหนกว่ากัน
gem-stone|worth|คุ้มค่า|It is worth every baht.|คุ้มทุกบาท
credit-card|subscription|การสมัครสมาชิกรายเดือน|I cancelled my subscription.|ฉันยกเลิกสมาชิกแล้ว
bar-chart|compare|เปรียบเทียบ|Always compare prices online.|เทียบราคาในเน็ตก่อนเสมอ
shopping-bags|impulse buy|ของที่ซื้อเพราะอยากได้ชั่ววูบ|This hat was an impulse buy.|หมวกใบนี้ฉันซื้อเพราะอยากได้ชั่ววูบ
wrench|second-hand|มือสอง|I love second-hand clothes.|ฉันชอบเสื้อผ้ามือสอง` },
    { th: 'กินดีมีรสชาติ', en: 'Talking about food', tip: 'portion คือปริมาณอาหารต่อหนึ่งคน', words: `
pot-of-food|ingredient|ส่วนผสม|Garlic is the main ingredient.|กระเทียมเป็นส่วนผสมหลัก
carrot|organic|ออร์แกนิก, ปลอดสาร|These carrots are organic.|แครอตพวกนี้ปลอดสารเคมี
leafy-green|vegan|วีแกน, ไม่กินผลิตภัณฑ์สัตว์|Do you have vegan options?|มีเมนูวีแกนไหม
flexed-biceps|protein|โปรตีน|Eggs are full of protein.|ไข่มีโปรตีนเยอะ
steaming-bowl|leftovers|อาหารเหลือ|We ate leftovers for lunch.|กลางวันเรากินของเหลือ
herb|flavour|รสชาติ|This soup has a rich flavour.|ซุปนี้รสเข้มข้น
bread|homemade|ทำเอง|Nothing beats homemade bread.|ไม่มีอะไรสู้ขนมปังทำเอง
face-savoring-food|crave|อยากกินมาก|I always crave something sweet.|ฉันอยากกินของหวานตลอด` },
    { th: 'สุขภาพใจ', en: 'Looking after your mind', tip: 'พูดว่า I am going through a hard time เมื่อเจอช่วงยากลำบาก', words: `
face-with-open-eyes-and-hand-over-mouth|anxiety|ความวิตกกังวล|Exercise helps with my anxiety.|ออกกำลังกายช่วยลดความกังวลฉัน
couch-and-lamp|therapy|การบำบัด|Therapy really helped me.|การบำบัดช่วยฉันได้มาก
people-hugging|supportive|คอยสนับสนุน|My friends are very supportive.|เพื่อน ๆ คอยสนับสนุนฉันดีมาก
person-in-lotus-position|mindful|มีสติรู้ตัว|Be mindful of your breathing.|มีสติรู้ลมหายใจของคุณ
mountain|cope|รับมือ|How do you cope with stress?|คุณรับมือความเครียดอย่างไร
face-with-peeking-eye|self-conscious|ประหม่า, เขินตัวเอง|I feel self-conscious on camera.|ฉันประหม่าเวลาอยู่หน้ากล้อง
hot-beverage|comfort|ความสบายใจ, ปลอบ|I tried to comfort her.|ฉันพยายามปลอบเธอ
bathtub|self-care|การดูแลใจและกายตัวเอง|A hot bath is my self-care.|แช่น้ำอุ่นคือการดูแลตัวเองของฉัน` },
    { th: 'หมอและการรักษา', en: 'Medical matters', tip: 'surgery คือการผ่าตัด ใช้โดยไม่ต้องมี a', words: `
stethoscope|chronic|เรื้อรัง|He has chronic back pain.|เขาปวดหลังเรื้อรัง
clipboard|diagnosis|ผลวินิจฉัย|We are waiting for the diagnosis.|เรากำลังรอผลวินิจฉัย
pill|side effect|ผลข้างเคียง|Is there any side effect?|มีผลข้างเคียงไหม
hospital|surgery|การผ่าตัด|He needs surgery on his knee.|เขาต้องผ่าตัดเข่า
shield|immune system|ระบบภูมิคุ้มกัน|Sleep helps your immune system.|การนอนช่วยระบบภูมิคุ้มกัน
microbe|infection|การติดเชื้อ|It is just a small infection.|แค่ติดเชื้อนิดหน่อย
sneezing-face|contagious|ติดต่อกันได้|Is it contagious?|มันติดต่อกันได้ไหม
heart-suit|heart attack|หัวใจวาย|He survived a heart attack.|เขารอดจากหัวใจวาย` },
    { th: 'บอกนิสัยให้ลึก', en: 'Describing people well', tip: 'ถามนิสัยใช้ What is she like? ไม่ใช่ How is she?', words: `
cloud-with-lightning|moody|อารมณ์แปรปรวน|My teenage son is moody.|ลูกชายวัยรุ่นฉันอารมณ์แปรปรวน
deciduous-tree|mature|เป็นผู้ใหญ่|She is mature for her age.|เธอเป็นผู้ใหญ่เกินวัย
bouquet|thoughtful|ใส่ใจผู้อื่น|What a thoughtful gift!|เป็นของขวัญที่ใส่ใจมาก
light-bulb|open-minded|เปิดใจกว้าง|Stay open-minded when you travel.|เที่ยวต้องเปิดใจกว้าง
mountain|determined|มุ่งมั่น|She is determined to win.|เธอมุ่งมั่นจะชนะ
clown-face|sarcastic|ประชดประชัน|Are you being sarcastic?|นี่ประชดหรือเปล่า
smiling-face-with-sunglasses|easy-going|สบาย ๆ|Our boss is very easy-going.|หัวหน้าเราสบาย ๆ มาก
rocket|ambitious|ทะเยอทะยาน|He is young and ambitious.|เขายังหนุ่มและทะเยอทะยาน` },
    { th: 'ความรู้สึกซับซ้อน', en: 'Mixed feelings', tip: 'homesick คือคิดถึงบ้าน ใช้กับ feel หรือ be', words: `
relieved-face|content|พอใจสุขใจ|I am content with my life.|ฉันพอใจกับชีวิตฉัน
face-with-steam-from-nose|frustrated|หงุดหงิดคับข้องใจ|I get frustrated with my phone.|ฉันหงุดหงิดกับมือถือ
pensive-face|guilty|รู้สึกผิด|I feel guilty about it.|ฉันรู้สึกผิดเรื่องนี้
woozy-face|homesick|คิดถึงบ้าน|I was homesick for months.|ฉันคิดถึงบ้านอยู่หลายเดือน
face-with-rolling-eyes|envious|อิจฉา|I am envious of your garden.|ฉันอิจฉาสวนของคุณ
hugging-face|touched|ซาบซึ้งใจ|I was touched by your letter.|จดหมายคุณทำฉันซึ้งใจ
face-exhaling|drained|หมดพลัง|I feel drained after meetings.|ฉันหมดพลังหลังประชุม
smiling-face-with-hearts|thrilled|ดีใจสุด ๆ|We are thrilled for you!|เราดีใจกับคุณสุด ๆ` },
    { th: 'เมืองและชุมชน', en: 'City living', tip: 'public transport คือขนส่งสาธารณะ ไม่มีเติม s', words: `
cityscape|urban|เกี่ยวกับเมือง|Urban life can be stressful.|ชีวิตในเมืองอาจเครียดได้
sheaf-of-rice|rural|เกี่ยวกับชนบท|I grew up in a rural area.|ฉันโตมาในชนบท
houses|community|ชุมชน|We have a friendly community.|ชุมชนเราเป็นมิตร
motorway|infrastructure|โครงสร้างพื้นฐาน|The infrastructure here is excellent.|โครงสร้างพื้นฐานที่นี่ดีเยี่ยม
construction|construction|การก่อสร้าง|The construction starts at seven.|เริ่มก่อสร้างเจ็ดโมง
person-walking|pedestrian|คนเดินเท้า|This street is pedestrian only.|ถนนนี้สำหรับคนเดินเท่านั้น
bus|public transport|ขนส่งสาธารณะ|I use public transport every day.|ฉันใช้ขนส่งสาธารณะทุกวัน
ferris-wheel|vibrant|มีชีวิตชีวา|It is a vibrant city at night.|กลางคืนเมืองนี้มีชีวิตชีวา` },
    { th: 'โลกออนไลน์', en: 'Life online', tip: 'go viral คือดังเป็นไวรัล', words: `
fire|go viral|เป็นไวรัล|I hope my video will go viral.|หวังว่าคลิปฉันจะเป็นไวรัล
glowing-star|influencer|ผู้มีอิทธิพลในโซเชียล|My cousin is an influencer.|ลูกพี่ลูกน้องฉันเป็นอินฟลูเอนเซอร์
newspaper|fake news|ข่าวปลอม|Don't share fake news.|อย่าแชร์ข่าวปลอม
bust-in-silhouette|anonymous|ไม่เปิดเผยชื่อ|The writer is anonymous.|คนเขียนไม่เปิดเผยชื่อ
prohibited|troll|คนป่วนออนไลน์|Just ignore the troll.|อย่าไปสนใจคนป่วน
loudspeaker|trend|กระแส|This trend won't last long.|กระแสนี้อยู่ไม่นานหรอก
shield|cybersecurity|ความปลอดภัยไซเบอร์|She works in cybersecurity.|เธอทำงานด้านความปลอดภัยไซเบอร์
hourglass-done|screen time|เวลาอยู่หน้าจอ|I am cutting down my screen time.|ฉันกำลังลดเวลาหน้าจอ` },
    { th: 'เล่าหนังและหนังสือ', en: 'Films and books', tip: 'spoiler คือการเล่าเนื้อเรื่องจนหมดสนุก', words: `
clapper-board|plot|โครงเรื่อง|The plot was hard to follow.|เนื้อเรื่องตามยาก
performing-arts|character|ตัวละคร|Who is your favourite character?|คุณชอบตัวละครไหน
shushing-face|spoiler|การสปอยล์|No spoiler, please!|ขออย่าสปอยล์นะ
exploding-head|plot twist|จุดหักมุม|The plot twist surprised everyone.|จุดหักมุมทำทุกคนตกใจ
pencil|author|ผู้เขียน|Who is the author of this book?|ใครเป็นคนเขียนเล่มนี้
loudly-crying-face|moving|ซาบซึ้งกินใจ|It was a moving story.|เป็นเรื่องที่กินใจ
star|review|บทวิจารณ์, รีวิว|I read a review before I go.|ฉันอ่านรีวิวก่อนไป
rolling-on-the-floor-laughing|hilarious|ตลกมาก|That scene was hilarious.|ฉากนั้นตลกมาก` },
    { th: 'แสดงความคิดเห็น', en: 'Making your point', tip: 'on the other hand ใช้พูดอีกด้านของเรื่อง', words: `
balance-scale|on the other hand|ในอีกด้านหนึ่ง|On the other hand, it is cheaper.|แต่อีกด้านหนึ่ง มันถูกกว่า
face-with-monocle|perspective|มุมมอง|I like your perspective.|ฉันชอบมุมมองของคุณ
hundred-points|convince|โน้มน้าวให้เชื่อ|You don't have to convince me.|ไม่ต้องโน้มน้าวฉันหรอก
check-mark-button|persuasive|น่าโน้มน้าวใจ|Her argument was persuasive.|เหตุผลของเธอน่าคล้อยตาม
speaking-head|debatable|ยังถกเถียงกันได้|Well, that is debatable.|เรื่องนั้นยังเถียงกันได้
eyes|obvious|เห็นได้ชัด|The answer is obvious.|คำตอบเห็นชัดอยู่แล้ว
speech-balloon|criticism|คำวิจารณ์|He can't take criticism.|เขารับคำวิจารณ์ไม่ได้
sparkles|overall|โดยรวม|Overall, I enjoyed it.|โดยรวมแล้วฉันชอบ` },
    { th: 'พูดแบบมีน้ำหนัก', en: 'Useful adverbs', tip: 'literally คนชอบใช้เน้นคำพูด แม้ไม่ได้เกิดขึ้นจริงตามนั้น', words: `
exploding-head|literally|จริง ๆ เลย, ตามตัวอักษร|I literally just got here.|ฉันเพิ่งมาถึงจริง ๆ
sad-but-relieved-face|unfortunately|น่าเสียดายที่|Unfortunately, we missed the bus.|น่าเสียดายที่เราตกรถ
eyes|apparently|ดูเหมือนว่า, ได้ข่าวว่า|Apparently, they broke up.|ได้ข่าวว่าเขาเลิกกันแล้ว
hourglass-done|eventually|ท้ายที่สุด|She will understand eventually.|สุดท้ายเธอจะเข้าใจ
chart-increasing|significantly|อย่างมีนัยสำคัญ|Prices have risen significantly.|ราคาขึ้นไปมาก
calendar|previously|ก่อนหน้านี้|I previously worked in a bank.|ก่อนหน้านี้ฉันทำงานธนาคาร
magnifying-glass-tilted-right|specifically|โดยเจาะจง|I specifically asked for no sugar.|ฉันบอกชัดว่าไม่เอาน้ำตาล
person-shrugging|regardless|โดยไม่คำนึงถึง|I love you regardless.|ฉันรักคุณไม่ว่าอะไรจะเกิดขึ้น` },
    { th: 'กริยาวลีขั้นกลาง', en: 'More phrasal verbs', tip: 'carry on ตามด้วย -ing เช่น carry on working', words: `
school|drop out|เรียนไม่จบ, ถอนตัว|I don't want to drop out.|ฉันไม่อยากเลิกเรียนกลางคัน
raised-fist|stand up for|ปกป้อง, ออกหน้าแทน|You must stand up for yourself.|คุณต้องปกป้องตัวเอง
girl|take after|หน้าตาหรือนิสัยเหมือน|I take after my mother.|ฉันเหมือนแม่
chart-decreasing|cut down on|ลดปริมาณ|I should cut down on coffee.|ฉันควรลดกาแฟ
light-bulb|come up with|คิดขึ้นมาได้|Did you come up with a name?|คิดชื่อออกหรือยัง
face-with-raised-eyebrow|turn out|กลายเป็นว่า|How did the cake turn out?|เค้กออกมาเป็นอย่างไร
flexed-biceps|carry on|ทำต่อไป|Please carry on without me.|ทำต่อไปได้เลยไม่ต้องรอฉัน
handshake|rely on|พึ่งพา|You can rely on me.|คุณพึ่งฉันได้` },
    { th: 'สำนวนที่ได้ยินบ่อย', en: 'Everyday idioms', tip: 'สำนวนแปลตรงตัวไม่ได้ เช่น hit the road แปลว่าออกเดินทาง', words: `
crescent-moon|call it a day|พอแค่นี้สำหรับวันนี้|I'm tired, let's call it a day.|เหนื่อยแล้ว วันนี้พอแค่นี้เถอะ
open-book|on the same page|เข้าใจตรงกัน|Are we on the same page?|เราเข้าใจตรงกันไหม
snail|better late than never|มาช้าดีกว่าไม่มา|Oh well, better late than never.|เอาเถอะ มาช้าดีกว่าไม่มา
smiling-face-with-horns|speak of the devil|พูดถึงก็มาพอดี|Speak of the devil, here he is!|พูดถึงก็มาพอดีเลย
mountain|easier said than done|พูดง่ายแต่ทำยาก|Losing weight is easier said than done.|ลดน้ำหนักพูดง่ายแต่ทำยาก
globe-showing-asia-australia|small world|โลกกลมจัง|You know her? What a small world!|คุณรู้จักเธอด้วยเหรอ โลกกลมจัง
game-die|it depends|แล้วแต่|Well, it depends on the weather.|ก็แล้วแต่อากาศ
hammer|hit the road|ออกเดินทาง|It is late, let's hit the road.|สายแล้ว ออกเดินทางกันเถอะ` },
    { th: 'เที่ยวแบบมือโปร', en: 'Travel like a pro', tip: 'off the beaten track คือที่เที่ยวที่คนไม่ค่อยไป', words: `
backpack|backpacking|เที่ยวแบบแบกเป้|We went backpacking in Vietnam.|เราไปแบกเป้เที่ยวเวียดนาม
statue-of-liberty|landmark|สถานที่สำคัญ|The tower is a famous landmark.|หอคอยนี้เป็นสถานที่สำคัญที่มีชื่อ
luggage|travel light|เดินทางแบบของน้อย|I always travel light.|ฉันเดินทางแบบพกของน้อยเสมอ
bed|hostel|โฮสเทล|The hostel was clean and cheap.|โฮสเทลสะอาดและถูก
passport-control|customs|ศุลกากร|It took an hour to clear customs.|ผ่านศุลกากรหนึ่งชั่วโมง
compass|off the beaten track|นอกเส้นทางนักท่องเที่ยว|The village is off the beaten track.|หมู่บ้านนี้คนไม่ค่อยไป
airplane-departure|layover|แวะต่อเครื่อง|We have a layover in Dubai.|เราแวะต่อเครื่องที่ดูไบ
postbox|postcard|โปสการ์ด|Send me a postcard!|ส่งโปสการ์ดมาให้ฉันด้วยนะ` },
    { th: 'ความคิดเชิงนามธรรม', en: 'Abstract ideas', tip: 'concept คือแนวคิด idea คือความคิดทั่วไป', words: `
light-bulb|concept|แนวคิด|It is a simple concept.|เป็นแนวคิดง่าย ๆ
thought-balloon|philosophy|ปรัชญา|My philosophy is to stay kind.|ปรัชญาฉันคือใจดีเข้าไว้
eyes|vision|วิสัยทัศน์, การมองเห็น|She has a clear vision.|เธอมีวิสัยทัศน์ชัดเจน
milky-way|existence|การมีอยู่|He forgot my existence.|เขาลืมว่ามีฉันอยู่
scroll|principle|หลักการ|It is a matter of principle.|เป็นเรื่องของหลักการ
crystal-ball|possibility|ความเป็นไปได้|Rain is a real possibility.|มีโอกาสฝนตกจริง ๆ
globe-with-meridians|reality|ความเป็นจริง|The reality is different.|ความเป็นจริงมันต่างออกไป
hourglass-done|fate|โชคชะตา|I believe in fate.|ฉันเชื่อในโชคชะตา` },
    { th: 'โต้แย้งอย่างมีเหตุผล', en: 'Building an argument', tip: 'justify ใช้เมื่อต้องอธิบายว่าทำไมจึงสมควร', words: `
balance-scale|reasonable|สมเหตุสมผล|The price is reasonable.|ราคาสมเหตุสมผล
speaking-head|justify|ให้เหตุผลรองรับ|I can't justify the cost.|ฉันหาเหตุผลให้ราคานี้ไม่ได้
magnifying-glass-tilted-right|relevant|เกี่ยวข้อง|Is that relevant?|มันเกี่ยวกันไหม
counterclockwise-arrows-button|contradict|ขัดแย้งกับ|Your words contradict your actions.|คำพูดคุณขัดกับการกระทำ
memo|refer to|อ้างถึง|Please refer to page two.|กรุณาดูหน้าสอง
crossed-swords|oppose|ต่อต้าน|Many people oppose the plan.|หลายคนคัดค้านแผนนี้
bullseye|emphasise|เน้นย้ำ|I want to emphasise this point.|ฉันอยากเน้นประเด็นนี้
puzzle-piece|aspect|แง่มุม|I love every aspect of my job.|ฉันรักงานฉันทุกแง่มุม` },
    { th: 'โครงการและการบริหาร', en: 'Running a project', tip: 'in progress คือกำลังดำเนินการ', words: `
triangular-flag|phase|ช่วง, ระยะ|The first phase is over.|ระยะแรกจบแล้ว
busts-in-silhouette|committee|คณะกรรมการ|The committee meets on Monday.|คณะกรรมการประชุมวันจันทร์
crown|executive|ผู้บริหาร|She is a senior executive.|เธอเป็นผู้บริหารระดับสูง
clipboard|proposal|ข้อเสนอโครงการ|I sent the proposal last night.|ฉันส่งข้อเสนอไปเมื่อคืน
hammer-and-wrench|resource|ทรัพยากร|Time is our best resource.|เวลาคือทรัพยากรที่ดีที่สุดของเรา
bar-chart|analysis|การวิเคราะห์|The analysis takes a week.|การวิเคราะห์ใช้เวลาหนึ่งสัปดาห์
hourglass-not-done|ongoing|กำลังดำเนินอยู่|The work is still ongoing.|งานยังดำเนินอยู่
chart-increasing|outcome|ผลลัพธ์สุดท้าย|We are happy with the outcome.|เราพอใจกับผลลัพธ์` },
    { th: 'ตลาดและการลงทุน', en: 'Markets', tip: 'stock คือหุ้น หรือสินค้าคงคลัง', words: `
chart-increasing|investment|การลงทุน|Education is a good investment.|การศึกษาคือการลงทุนที่ดี
package|in stock|มีสินค้า|Do you have it in stock?|มีของไหม
office-building|corporate|เกี่ยวกับบริษัทใหญ่|I left the corporate world.|ฉันออกจากโลกบริษัทใหญ่
money-bag|asset|ทรัพย์สิน, ข้อได้เปรียบ|You are an asset to the team.|คุณมีค่ากับทีมมาก
coin|wage|ค่าจ้าง|The minimum wage went up.|ค่าแรงขั้นต่ำขึ้น
factory|sector|ภาคส่วน|She works in the health sector.|เธอทำงานภาคสาธารณสุข
globe-showing-europe-africa|import|นำเข้า|We import coffee from Laos.|เรานำเข้ากาแฟจากลาว
ship|export|ส่งออก|Thailand can export more rice.|ไทยส่งออกข้าวได้มากกว่านี้` },
    { th: 'การเมืองการปกครอง', en: 'Politics', tip: 'democracy คือประชาธิปไตย', words: `
classical-building|parliament|รัฐสภา|Parliament opens next week.|รัฐสภาเปิดสัปดาห์หน้า
ballot-box-with-ballot|democracy|ประชาธิปไตย|Voting is part of democracy.|การเลือกตั้งเป็นส่วนหนึ่งของประชาธิปไตย
necktie|minister|รัฐมนตรี|The minister answered every question.|รัฐมนตรีตอบทุกคำถาม
megaphone|campaign|แคมเปญ, การรณรงค์|The campaign was a success.|แคมเปญประสบความสำเร็จ
scroll|reform|ปฏิรูป|The schools need reform.|โรงเรียนต้องปฏิรูป
crown|authorities|เจ้าหน้าที่รัฐ|Tell the authorities about it.|แจ้งเจ้าหน้าที่เรื่องนี้
raised-fist|revolution|การปฏิวัติ|Phones started a revolution.|โทรศัพท์ทำให้เกิดการปฏิวัติ
handshake|treaty|สนธิสัญญา|They signed a peace treaty.|พวกเขาลงนามสนธิสัญญาสันติภาพ` },
    { th: 'กฎหมายและคดี', en: 'Law and justice', tip: 'guilty คือมีความผิด innocent คือบริสุทธิ์', words: `
judge|trial|การพิจารณาคดี|The trial lasts two weeks.|การพิจารณาคดีใช้เวลาสองสัปดาห์
baby-angel|innocent|บริสุทธิ์|He says he is innocent.|เขาบอกว่าเขาบริสุทธิ์
busts-in-silhouette|jury|คณะลูกขุน|The jury needs more time.|คณะลูกขุนต้องการเวลาเพิ่ม
locked|lawsuit|คดีฟ้องร้อง|They won the lawsuit.|พวกเขาชนะคดี
receipt|penalty|บทลงโทษ|The penalty is a big fine.|บทลงโทษคือปรับหนัก
detective|fraud|การฉ้อโกง|It was a case of fraud.|เป็นคดีฉ้อโกง
magnifying-glass-tilted-left|investigation|การสืบสวน|The investigation is still open.|การสืบสวนยังไม่จบ
crossed-swords|dispute|ข้อพิพาท|They have a dispute over land.|พวกเขามีข้อพิพาทเรื่องที่ดิน` },
    { th: 'สุขภาพขั้นลึก', en: 'Deeper health words', tip: 'recovery คือการฟื้นตัว', words: `
flexed-biceps|recovery|การฟื้นตัว|I wish you a fast recovery.|ขอให้ฟื้นตัวเร็ว ๆ
bed|nursing|การพยาบาล|She is studying nursing.|เธอเรียนพยาบาล
face-with-spiral-eyes|unconscious|หมดสติ|He was unconscious for a minute.|เขาหมดสติไปหนึ่งนาที
brain|disorder|ความผิดปกติ|She has a sleep disorder.|เธอมีความผิดปกติด้านการนอน
adhesive-bandage|wound|บาดแผล|Keep the wound clean.|รักษาแผลให้สะอาด
beer-mug|addiction|การเสพติด|Gambling is an addiction.|การพนันเป็นสิ่งเสพติด
manual-wheelchair|disabled|พิการ|This seat is for disabled people.|ที่นั่งนี้สำหรับผู้พิการ
drop-of-blood|blood pressure|ความดันโลหิต|My blood pressure is high.|ความดันฉันสูง` },
    { th: 'บรรยายตัวละคร', en: 'Describing character', tip: 'ใช้ seem เมื่อไม่แน่ใจ เช่น He seems decent.', words: `
smiling-face-with-halo|decent|ดีพอใช้, มีคุณธรรม|He is a decent man.|เขาเป็นคนดี
lion|aggressive|ก้าวร้าว|That dog looks aggressive.|หมาตัวนั้นดูดุ
trophy|competitive|ชอบแข่งขัน|My brother is so competitive.|พี่ชายฉันชอบเอาชนะมาก
chess-pawn|independent|พึ่งพาตัวเองได้|She is very independent.|เธอพึ่งตัวเองได้ดีมาก
clipboard|efficient|มีประสิทธิภาพ|Trains here are efficient.|รถไฟที่นี่มีประสิทธิภาพ
rock|tough|แกร่ง, ยากลำบาก|It was a tough year.|เป็นปีที่ยากลำบาก
mirror|vain|หลงตัวเอง|He is a bit vain.|เขาหลงตัวเองนิดหน่อย
wilted-flower|desperate|สิ้นหวัง, อยากมาก|I am desperate for a holiday.|ฉันอยากพักร้อนใจจะขาด` },
    { th: 'อารมณ์รุนแรง', en: 'Strong feelings', tip: 'in shock คืออยู่ในอาการช็อก', words: `
face-screaming-in-fear|terrified|หวาดผวา|I am terrified of heights.|ฉันกลัวความสูงมาก
pleading-face|sympathy|ความเห็นใจ|You have my sympathy.|ฉันเห็นใจคุณ
broken-heart|heartbroken|หัวใจสลาย|She was heartbroken.|เธอหัวใจสลาย
crying-face|grief|ความโศกเศร้า|Grief takes time.|ความโศกเศร้าต้องใช้เวลา
fire|intense|เข้มข้น, รุนแรง|The heat was intense.|ความร้อนรุนแรงมาก
astonished-face|stunned|ตะลึง|We were stunned by the news.|เราตะลึงกับข่าว
expressionless-face|numb|ชา, ไร้ความรู้สึก|My fingers are numb.|นิ้วฉันชา
smiling-face-with-tear|emotional|เกี่ยวกับอารมณ์, อ่อนไหว|Weddings make me emotional.|งานแต่งทำให้ฉันน้ำตาซึม` },
    { th: 'เปลี่ยนและพัฒนา', en: 'Growth and change', tip: 'evolve ค่อยเป็นค่อยไป transform เปลี่ยนไปอย่างมาก', words: `
butterfly|transform|เปลี่ยนโฉม|Paint can transform a room.|สีช่วยเปลี่ยนโฉมห้องได้
monkey|evolve|วิวัฒน์|Languages evolve over time.|ภาษาวิวัฒน์ไปตามกาลเวลา
balloon|expand|ขยาย|We want to expand the shop.|เราอยากขยายร้าน
chart-increasing|boost|เพิ่ม, กระตุ้น|This will boost your energy.|อันนี้จะช่วยเพิ่มพลัง
wilted-flower|fade|จางลง|Colours fade in the sun.|สีซีดเมื่อโดนแดด
derelict-house|collapse|พังทลาย|The old roof may collapse.|หลังคาเก่าอาจพังลงมา
hourglass-done|gradually|ทีละน้อย|It gets easier gradually.|มันจะค่อย ๆ ง่ายขึ้น
right-arrow|transition|การเปลี่ยนผ่าน|The transition was smooth.|การเปลี่ยนผ่านราบรื่นดี` },
    { th: 'เทคโนโลยีและข้อมูล', en: 'Data and tech', tip: 'data พูดได้ทั้ง เดต้า และ ดาต้า', words: `
bar-chart|data|ข้อมูลดิบ|We lost all the data.|เราทำข้อมูลหายหมด
file-cabinet|database|ฐานข้อมูล|Your name is in our database.|ชื่อคุณอยู่ในฐานข้อมูลเรา
desktop-computer|hardware|ฮาร์ดแวร์|It is a hardware problem.|เป็นปัญหาที่ฮาร์ดแวร์
control-knobs|manual|ใช้มือ, คู่มือ|I drive a manual car.|ฉันขับรถเกียร์ธรรมดา
bullseye|precise|แม่นยำละเอียด|We need precise numbers.|เราต้องการตัวเลขที่แม่นยำ
magnifying-glass-tilted-left|detect|ตรวจจับ|It can detect smoke.|มันตรวจจับควันได้
light-bulb|innovation|นวัตกรรม|Innovation takes courage.|นวัตกรรมต้องใช้ความกล้า
globe-with-meridians|virtual|เสมือนจริง|We had a virtual tour.|เราไปทัวร์เสมือนจริง` },
    { th: 'สื่อและการสร้างสรรค์', en: 'Media and making', tip: 'behind the scenes คือเบื้องหลัง', words: `
television|media|สื่อ|The media loves this story.|สื่อชอบเรื่องนี้
film-projector|documentary|สารคดี|I watched a documentary on cats.|ฉันดูสารคดีเรื่องแมว
pencil|editor|บรรณาธิการ|My editor changed the title.|บรรณาธิการฉันเปลี่ยนชื่อเรื่อง
framed-picture|image|ภาพ, ภาพลักษณ์|The image is not clear.|ภาพไม่ชัด
speaking-head|interviewer|ผู้สัมภาษณ์|The interviewer was friendly.|ผู้สัมภาษณ์เป็นมิตร
performing-arts|dramatic|น่าตื่นเต้น, เกินเหตุ|Don't be so dramatic.|อย่าทำเรื่องเล็กเป็นเรื่องใหญ่
musical-score|lyrics|เนื้อเพลง|I know all the lyrics.|ฉันจำเนื้อเพลงได้หมด
camera|footage|คลิปวิดีโอที่บันทึกไว้|Police have footage of the crash.|ตำรวจมีคลิปตอนรถชน` },
    { th: 'ประวัติศาสตร์และสงคราม', en: 'History and war', tip: 'in the past คือในอดีต', words: `
castle|empire|จักรวรรดิ|The empire lasted 300 years.|จักรวรรดินี้อยู่นาน 300 ปี
military-helmet|troops|กองทหาร|The troops went home.|กองทหารกลับบ้านแล้ว
crossed-swords|battle|การรบ|They won the battle.|พวกเขาชนะการรบ
raised-fist|resist|ต่อต้าน, อดใจ|I can't resist chocolate.|ฉันอดใจกับช็อกโกแลตไม่ได้
amphora|heritage|มรดก|This temple is a world heritage site.|วัดนี้เป็นมรดกโลก
headstone|memorial|อนุสรณ์|We visited the war memorial.|เราไปเยี่ยมอนุสรณ์สงคราม
hourglass-done|era|ยุคสมัย|It is the end of an era.|ถึงจุดสิ้นสุดของยุคสมัย
crown|legacy|มรดกตกทอด|Her music is her legacy.|ดนตรีคือมรดกที่เธอทิ้งไว้` },
    { th: 'สิ่งแวดล้อมและธรรมชาติ', en: 'Environment', tip: 'species เขียนเหมือนกันทั้งเอกพจน์และพหูพจน์', words: `
frog|species|สายพันธุ์|This species is very rare.|สายพันธุ์นี้หายากมาก
sheaf-of-rice|agriculture|เกษตรกรรม|Agriculture needs a lot of water.|เกษตรกรรมใช้น้ำมาก
seedling|crop|พืชผล|Rice is our main crop.|ข้าวเป็นพืชหลักของเรา
cityscape-at-dusk|landscape|ภูมิทัศน์|The landscape is beautiful.|ภูมิทัศน์สวยงาม
fuel-pump|fossil fuel|เชื้อเพลิงฟอสซิล|Coal is a fossil fuel.|ถ่านหินเป็นเชื้อเพลิงฟอสซิล
national-park|conservation|การอนุรักษ์|She works in conservation.|เธอทำงานด้านการอนุรักษ์
rock|mineral|แร่ธาตุ|Salt is a mineral.|เกลือเป็นแร่ธาตุ
thermometer|global warming|โลกร้อน|Global warming affects us all.|โลกร้อนกระทบเราทุกคน` },
    { th: 'คำวิเศษณ์ขั้นกลาง', en: 'Precise adverbs', tip: 'virtually แปลว่าแทบจะ ไม่ได้แปลว่าออนไลน์เสมอไป', words: `
last-quarter-moon|somewhat|ค่อนข้าง|It is somewhat expensive.|มันค่อนข้างแพง
key|essentially|โดยแก่นแล้ว|They are essentially the same.|โดยแก่นแล้วมันเหมือนกัน
low-battery|virtually|แทบจะ|It is virtually impossible.|มันแทบเป็นไปไม่ได้
counterclockwise-arrows-button|consistently|อย่างสม่ำเสมอ|She consistently does well.|เธอทำได้ดีสม่ำเสมอ
crystal-ball|presumably|สันนิษฐานว่า|Presumably, he is at home.|เขาน่าจะอยู่บ้าน
bullseye|deliberately|โดยเจตนา|He did it deliberately.|เขาทำโดยเจตนา
pushpin|primarily|โดยหลักแล้ว|It is primarily for children.|หลัก ๆ แล้วทำไว้สำหรับเด็ก
sun-behind-cloud|occasionally|เป็นครั้งคราว|I occasionally eat meat.|ฉันกินเนื้อบ้างเป็นครั้งคราว` },
    { th: 'กริยาทางการที่เจอบ่อย', en: 'Useful formal verbs', tip: 'obtain ทางการกว่า get', words: `
inbox-tray|obtain|ได้มา|You must obtain a permit.|คุณต้องขอใบอนุญาต
clipboard|submit|ยื่น, ส่ง|Submit your work online.|ส่งงานทางออนไลน์
receipt|transaction|ธุรกรรม|The transaction failed.|ธุรกรรมไม่สำเร็จ
check-mark-button|confirm|ยืนยัน|Please confirm your booking.|กรุณายืนยันการจอง
busts-in-silhouette|participate|เข้าร่วม|Everyone can participate.|ทุกคนร่วมได้
gear|operate|ใช้งานเครื่อง, ดำเนินการ|Can you operate this machine?|ใช้เครื่องนี้เป็นไหม
magnifying-glass-tilted-left|identify|ระบุตัว|Can you identify the problem?|ระบุปัญหาได้ไหม
link|involve|เกี่ยวข้องกับ|Does the job involve travel?|งานนี้ต้องเดินทางไหม` },
    { th: 'ระดับและปริมาณ', en: 'Degree and quantity', tip: 'sufficient ทางการกว่า enough', words: `
check-mark-button|sufficient|เพียงพอ|Is that sufficient?|เท่านั้นพอไหม
elephant|massive|มหึมา|It was a massive mistake.|เป็นความผิดพลาดมหึมา
bar-chart|majority|ส่วนใหญ่|The majority said yes.|ส่วนใหญ่ตอบตกลง
pinching-hand|minority|ส่วนน้อย|We are in the minority.|เราเป็นเสียงส่วนน้อย
pie|proportion|สัดส่วน|A large proportion of students work.|นักเรียนส่วนใหญ่ทำงานด้วย
infinity|countless|นับไม่ถ้วน|I have countless photos of him.|ฉันมีรูปเขานับไม่ถ้วน
grapes|bunch|พวง, กลุ่ม|A bunch of grapes, please.|ขอองุ่นหนึ่งพวง
calendar|annual|ประจำปี|It is our annual party.|เป็นงานเลี้ยงประจำปีของเรา` },
    { th: 'อธิบายสถานการณ์', en: 'Situations', tip: 'in this case แปลว่า ในกรณีนี้', words: `
thinking-face|situation|สถานการณ์|It is a difficult situation.|เป็นสถานการณ์ที่ลำบาก
label|context|บริบท|Read the word in context.|อ่านคำในบริบท
sun-behind-rain-cloud|circumstances|สภาวการณ์|Under the circumstances, we did well.|ในสถานการณ์แบบนั้นเราทำได้ดีแล้ว
calendar|occasion|โอกาส, วาระ|It was a special occasion.|เป็นโอกาสพิเศษ
puzzle-piece|incident|เหตุการณ์|Tell me about the incident.|เล่าเหตุการณ์ให้ฟังหน่อย
fire|crisis|วิกฤต|We got through the crisis.|เราผ่านวิกฤตมาได้
bookmark|instance|กรณีตัวอย่าง|This is one instance of many.|นี่เป็นหนึ่งในหลายกรณี
stop-sign|obstacle|อุปสรรค|Every obstacle teaches something.|ทุกอุปสรรคสอนอะไรบางอย่าง` },
    { th: 'มุมมองต่อคุณภาพ', en: 'Judging quality', tip: 'superior ตามด้วย to ไม่ใช่ than', words: `
1st-place-medal|superior|เหนือกว่า|This one is superior.|อันนี้เหนือกว่า
thumbs-up|impressive|น่าประทับใจ|Your results are impressive.|ผลงานคุณน่าประทับใจ
check-mark-button|appropriate|เหมาะสม|Is this dress appropriate?|ชุดนี้เหมาะสมไหม
gem-stone|authentic|ของแท้|It is authentic Italian food.|เป็นอาหารอิตาเลียนแท้ ๆ
hourglass-done|outdated|ล้าสมัย|This map is outdated.|แผนที่นี้ล้าสมัยแล้ว
star|ideal|ในอุดมคติ|It is an ideal place to rest.|เป็นที่พักผ่อนในอุดมคติ
minus|inferior|ด้อยกว่า|Never feel inferior.|อย่ารู้สึกด้อยกว่าใคร
shield|durable|ทนทาน|These boots are durable.|รองเท้าบูตคู่นี้ทน` },
    { th: 'การอยู่ร่วมกัน', en: 'Living together', tip: 'settle down คือลงหลักปักฐาน', words: `
house|resident|ผู้อยู่อาศัย|Every resident gets a key.|ผู้อยู่อาศัยทุกคนได้กุญแจ
luggage|immigrant|ผู้อพยพ|My grandpa was an immigrant.|ปู่ฉันเป็นผู้อพยพ
handshake|cooperate|ร่วมมือ|Let's cooperate on this.|เรื่องนี้มาร่วมมือกัน
rainbow|tolerance|ความอดกลั้น, การยอมรับความต่าง|We should teach tolerance.|เราควรสอนให้ยอมรับความต่าง
hut|shelter|ที่พักพิง|We found shelter from the rain.|เราหาที่หลบฝนได้
person-raising-hand|contribution|การมีส่วนช่วย|Thank you for your contribution.|ขอบคุณที่มีส่วนช่วย
seedling|settle down|ลงหลักปักฐาน|They want to settle down.|พวกเขาอยากลงหลักปักฐาน
people-hugging|solidarity|ความเป็นน้ำหนึ่งใจเดียว|We stand in solidarity.|เรายืนหยัดเคียงข้างกัน` },
    { th: 'กริยาวลีในที่ทำงาน', en: 'Phrasal verbs at work', tip: 'take on คือรับงานหรือรับคนเพิ่ม', words: `
clipboard|take on|รับ (งาน) เพิ่ม|I can't take on more work.|ฉันรับงานเพิ่มไม่ไหว
pencil|note down|จดไว้|Let me note down your number.|ขอจดเบอร์คุณหน่อย
handshake|take over|รับช่วงต่อ|Who will take over from you?|ใครจะรับช่วงต่อจากคุณ
door|step down|ลงจากตำแหน่ง|He will step down in May.|เขาจะลงจากตำแหน่งเดือนพฤษภาคม
magnifying-glass-tilted-left|go over|ทบทวน, ตรวจดู|Let's go over the plan again.|มาดูแผนกันอีกรอบ
rocket|set up|จัดตั้ง, ติดตั้ง|She set up her own company.|เธอตั้งบริษัทของตัวเอง
inbox-tray|hand in|ส่งงาน|Hand in your report by five.|ส่งรายงานก่อนห้าโมง
waving-hand|lay off|เลิกจ้าง|They had to lay off staff.|เขาต้องเลิกจ้างพนักงาน` },
    { th: 'กริยาวลีในชีวิต', en: 'Phrasal verbs for life', tip: 'look forward to ตามด้วยคำนามหรือ -ing', words: `
calendar|look forward to|ตั้งตารอ|I look forward to meeting you.|ฉันตั้งตารอพบคุณ
baby|look like|หน้าตาเหมือน|You look like your dad.|คุณหน้าเหมือนพ่อ
mountain|go through|ผ่านพ้น, เผชิญ|We all go through hard times.|เราทุกคนต้องเจอช่วงยากลำบาก
no-entry|cut off|ตัดขาด|Don't cut off your friends.|อย่าตัดขาดจากเพื่อน
broom|clear up|เก็บกวาด, คลี่คลาย|Let's clear up this mess.|มาเก็บกวาดกันเถอะ
luggage|get away|หนีไปพัก|I need to get away for a weekend.|ฉันอยากหนีไปพักสักสุดสัปดาห์
puzzle-piece|end up|ลงเอย|We always end up at the same café.|เรามักลงเอยที่ร้านเดิม
flexed-biceps|get through|ฝ่าไปได้|We will get through this.|เราจะฝ่ามันไปได้` },
    { th: 'สำนวนชีวิตประจำวัน', en: 'More everyday idioms', tip: 'make up your mind แปลว่าตัดสินใจสักที', words: `
brain|make up your mind|ตัดสินใจสักที|Please make up your mind!|ตัดสินใจสักทีเถอะ
eyes|keep an eye on|คอยดูให้|Can you keep an eye on my bag?|ช่วยดูกระเป๋าให้หน่อยได้ไหม
leg|cold feet|ใจฝ่อ, ป๊อด|I got cold feet at the last minute.|ฉันใจฝ่อตอนนาทีสุดท้าย
coin|two cents|ความเห็นเล็ก ๆ|That is just my two cents.|นั่นแค่ความเห็นเล็ก ๆ ของฉัน
ear|all ears|ตั้งใจฟังอยู่|Tell me, I'm all ears.|เล่ามาเลย ฉันตั้งใจฟังอยู่
fork-and-knife|to die for|ดีเลิศ, อร่อยสุด ๆ|Her cake is to die for.|เค้กเธออร่อยสุด ๆ
four-leaf-clover|by chance|โดยบังเอิญ|We met by chance.|เราเจอกันโดยบังเอิญ
crossed-fingers|better safe than sorry|กันไว้ดีกว่าแก้|Take it, better safe than sorry.|เอาไปเถอะ กันไว้ดีกว่าแก้` },
    { th: 'การเดินทางและขนส่ง', en: 'Transport and logistics', tip: 'ahead of schedule คือเร็วกว่ากำหนด', words: `
delivery-truck|transport|ขนส่ง|They transport food by train.|เขาขนอาหารทางรถไฟ
ship|cargo|สินค้าที่ขนส่ง|The ship carries heavy cargo.|เรือบรรทุกสินค้าหนัก
airplane|aircraft|อากาศยาน|The aircraft is very old.|เครื่องบินลำนี้เก่ามาก
station|terminal|อาคารผู้โดยสาร|Our flight is from terminal two.|เที่ยวบินเราออกจากอาคารสอง
compass|navigate|นำทาง|I navigate with my phone.|ฉันใช้มือถือนำทาง
construction|tunnel|อุโมงค์|The tunnel is two miles long.|อุโมงค์ยาวสองไมล์
world-map|destination|จุดหมายปลายทาง|What is your final destination?|จุดหมายสุดท้ายคุณคือที่ไหน
stopwatch|rush hour|ชั่วโมงเร่งด่วน|Avoid the rush hour.|เลี่ยงชั่วโมงเร่งด่วน` },
    { th: 'ธุรกิจและบริษัท', en: 'Business and companies', tip: 'corporation คือบริษัทขนาดใหญ่', words: `
office-building|corporation|บริษัทขนาดใหญ่|She runs a large corporation.|เธอบริหารบริษัทขนาดใหญ่
rocket|venture|กิจการใหม่ที่เสี่ยง|It is his first business venture.|นี่คือธุรกิจแรกที่เขาลองทำ
handshake|partnership|การเป็นหุ้นส่วน|The two firms formed a partnership.|สองบริษัทจับมือเป็นหุ้นส่วน
seedling|founder|ผู้ก่อตั้ง|The founder still works here.|ผู้ก่อตั้งยังทำงานที่นี่
bust-in-silhouette|employee|พนักงาน|Each employee has a card.|พนักงานแต่ละคนมีบัตร
money-bag|earnings|รายได้|Her earnings went up this year.|ปีนี้รายได้เธอเพิ่มขึ้น
label|commercial|เชิงพาณิชย์, โฆษณาทีวี|The film was a commercial success.|หนังประสบความสำเร็จด้านรายได้
globe-with-meridians|enterprise|กิจการ|He started a small enterprise.|เขาเริ่มกิจการเล็ก ๆ` },
    { th: 'การเงินขั้นต่อไป', en: 'More about finance', tip: 'savings ลงท้าย s เสมอเมื่อหมายถึงเงินเก็บ', words: `
bank|finance|การเงิน|She works in finance.|เธอทำงานด้านการเงิน
pig-face|savings|เงินเก็บ|I used my savings to travel.|ฉันใช้เงินเก็บไปเที่ยว
house|estate|ที่ดิน, อสังหาริมทรัพย์|He sells real estate.|เขาขายอสังหาริมทรัพย์
adhesive-bandage|compensation|ค่าชดเชย|They paid him compensation.|พวกเขาจ่ายค่าชดเชยให้เขา
older-person|retirement|การเกษียณ|She is enjoying her retirement.|เธอกำลังมีความสุขกับวัยเกษียณ
shopping-cart|commerce|การพาณิชย์|Online commerce is growing fast.|การค้าออนไลน์โตเร็ว
divide|portion|ส่วน, ปริมาณต่อที่|The portion is too big for me.|ปริมาณต่อจานเยอะเกินไปสำหรับฉัน
chart-increasing|expansion|การขยายตัว|The expansion will create new jobs.|การขยายตัวจะสร้างงานใหม่` },
    { th: 'ในที่ทำงาน', en: 'Working well', tip: 'commitment คือการผูกมัดตัวเองว่าจะทำให้ถึงที่สุด', words: `
clipboard|procedure|ขั้นตอนปฏิบัติ|Please follow the safety procedure.|กรุณาทำตามขั้นตอนความปลอดภัย
check-mark-button|approval|การอนุมัติ|We need the manager's approval.|เราต้องได้รับอนุมัติจากผู้จัดการ
compass|guidelines|แนวปฏิบัติ|Read the guidelines carefully.|อ่านแนวปฏิบัติให้ละเอียด
counterclockwise-arrows-button|replacement|ตัวแทน, ของทดแทน|We are looking for a replacement.|เรากำลังหาคนมาแทน
high-voltage|efficiency|ประสิทธิภาพ|The new system improved efficiency.|ระบบใหม่เพิ่มประสิทธิภาพ
raised-fist|commitment|ความมุ่งมั่น|Marriage is a big commitment.|การแต่งงานเป็นพันธสัญญาที่ยิ่งใหญ่
puzzle-piece|collaboration|การทำงานร่วมกัน|The book was a collaboration.|หนังสือเล่มนี้เป็นงานที่ทำร่วมกัน
outbox-tray|output|ผลผลิต|The factory doubled its output.|โรงงานเพิ่มผลผลิตเป็นสองเท่า` },
    { th: 'กฎหมายและศาล', en: 'Law and courts', tip: 'appeal แปลได้ทั้งอุทธรณ์และดึงดูดใจ', words: `
judge|appeal|อุทธรณ์, ดึงดูดใจ|He lost his appeal.|เขาแพ้อุทธรณ์
necktie|attorney|ทนายความ|Speak to your attorney first.|คุยกับทนายก่อน
memo|consent|การยินยอม|You need written consent.|คุณต้องมีหนังสือยินยอม
scroll|legislation|กฎหมาย, การออกกฎหมาย|The new legislation protects workers.|กฎหมายใหม่คุ้มครองคนงาน
locked|custody|การดูแล, การควบคุมตัว|She got custody of the children.|เธอได้สิทธิ์เลี้ยงดูลูก
warning|offense|ความผิด|It is a serious offense.|มันเป็นความผิดร้ายแรง
police-officer|enforcement|การบังคับใช้กฎหมาย|He works in law enforcement.|เขาทำงานด้านบังคับใช้กฎหมาย
raising-hands|petition|คำร้อง, ล่ารายชื่อ|Thousands signed the petition.|คนนับพันลงชื่อในคำร้อง` },
    { th: 'รัฐและการปกครอง', en: 'Government', tip: 'federal คือระดับประเทศของรัฐรวม เช่น สหรัฐ', words: `
classical-building|federal|ของรัฐบาลกลาง|It is a federal law.|เป็นกฎหมายของรัฐบาลกลาง
world-map|province|จังหวัด|Which province are you from?|คุณมาจากจังหวัดไหน
round-pushpin|territory|ดินแดน, อาณาเขต|The dog is guarding its territory.|หมากำลังเฝ้าอาณาเขตของมัน
necktie|senator|วุฒิสมาชิก|The senator gave a speech.|วุฒิสมาชิกกล่าวสุนทรพจน์
handshake|ambassador|ทูต|She is the ambassador to France.|เธอเป็นทูตประจำฝรั่งเศส
identification-card|deputy|รอง|He is the deputy manager.|เขาเป็นรองผู้จัดการ
ballot-box-with-ballot|democratic|เป็นประชาธิปไตย|It was a democratic decision.|เป็นการตัดสินใจแบบประชาธิปไตย
crossed-flags|coalition|รัฐบาลผสม, กลุ่มพันธมิตร|Three parties formed a coalition.|สามพรรคตั้งรัฐบาลผสม` },
    { th: 'การต่อสู้และความมั่นคง', en: 'Conflict and defence', tip: 'defence แบบอังกฤษ ส่วนอเมริกันสะกด defense', words: `
shield|defense|การป้องกัน|Our defense was weak today.|วันนี้แนวรับเราอ่อน
ship|navy|กองทัพเรือ|My uncle is in the navy.|ลุงฉันอยู่กองทัพเรือ
military-medal|commander|ผู้บัญชาการ|The commander gave the order.|ผู้บัญชาการออกคำสั่ง
crossed-swords|invasion|การรุกราน|The invasion began at dawn.|การรุกรานเริ่มตอนรุ่งสาง
wilted-flower|defeat|ความพ่ายแพ้|They accepted defeat.|พวกเขายอมรับความพ่ายแพ้
military-helmet|veteran|ทหารผ่านศึก, ผู้ช่ำชอง|He is a war veteran.|เขาเป็นทหารผ่านศึก
face-screaming-in-fear|terror|ความหวาดกลัวสุดขีด|She screamed in terror.|เธอกรีดร้องด้วยความหวาดกลัว
raised-fist|resistance|การต่อต้าน|There was strong resistance to the plan.|มีการต่อต้านแผนนี้อย่างหนัก` },
    { th: 'เรื่องร้ายในข่าว', en: 'Hard news', tip: 'abuse เป็นได้ทั้งคำนามและคำกริยา', words: `
no-entry|abuse|การทำร้าย, ใช้ในทางผิด|He was fired for abuse of power.|เขาถูกไล่ออกเพราะใช้อำนาจผิด
boxing-glove|assault|การทำร้ายร่างกาย|He was arrested for assault.|เขาถูกจับข้อหาทำร้ายร่างกาย
bullseye|execution|การดำเนินการ, การประหาร|The idea was good but the execution was poor.|ความคิดดีแต่ทำออกมาไม่ดี
broken-heart|racism|การเหยียดเชื้อชาติ|We must speak out against racism.|เราต้องพูดต่อต้านการเหยียดเชื้อชาติ
person-running|refugee|ผู้ลี้ภัย|She came here as a refugee.|เธอมาที่นี่ในฐานะผู้ลี้ภัย
detective|conspiracy|การสมคบคิด|He loves conspiracy theories.|เขาชอบทฤษฎีสมคบคิด
busts-in-silhouette|gang|แก๊ง|The gang robbed a bank.|แก๊งนั้นปล้นธนาคาร
smiling-face-with-horns|evil|ชั่วร้าย|The evil king lost his crown.|ราชาผู้ชั่วร้ายเสียมงกุฎ` },
    { th: 'ความคิดและการวิเคราะห์', en: 'Thinking and analysis', tip: 'factor คือสิ่งหนึ่งในหลายอย่างที่มีผล', words: `
puzzle-piece|factor|ปัจจัย|Price is an important factor.|ราคาเป็นปัจจัยสำคัญ
magnifying-glass-tilted-left|assessment|การประเมิน|We did a risk assessment.|เราทำการประเมินความเสี่ยง
bar-chart|statistics|สถิติ|The statistics tell a different story.|สถิติบอกอีกเรื่องหนึ่ง
world-map|approach|แนวทาง, เข้าใกล้|Let's try a new approach.|ลองแนวทางใหม่กัน
light-bulb|perception|การรับรู้, มุมมอง|Colour can change our perception of size.|สีเปลี่ยนการรับรู้เรื่องขนาดของเราได้
gear|component|ส่วนประกอบ|This component is broken.|ชิ้นส่วนนี้เสีย
eyes|recognition|การยอมรับ, การจดจำ|She deserves more recognition.|เธอควรได้รับการยอมรับมากกว่านี้
books|reference|การอ้างอิง|Keep this for reference.|เก็บไว้อ้างอิง` },
    { th: 'บอกลักษณะแบบชัดเจน', en: 'Precise adjectives', tip: 'contemporary ใช้กับศิลปะและดนตรียุคนี้', words: `
sparkles|contemporary|ร่วมสมัย|I enjoy contemporary art.|ฉันชอบศิลปะร่วมสมัย
clockwise-vertical-arrows|constant|ต่อเนื่องตลอด|She is in constant pain.|เธอเจ็บปวดตลอดเวลา
straight-ruler|consistent|สม่ำเสมอ, คงเส้นคงวา|His work is always consistent.|งานของเขาคงเส้นคงวาเสมอ
globe-with-meridians|universal|เป็นสากล|Music is a universal language.|ดนตรีเป็นภาษาสากล
wrench|technical|ทางเทคนิค|We have a technical problem.|เรามีปัญหาทางเทคนิค
mountain|ultimate|สูงสุด, ขั้นสุดท้าย|Winning is the ultimate goal.|ชัยชนะคือเป้าหมายสูงสุด
brain|intellectual|ทางปัญญา|Chess is an intellectual game.|หมากรุกเป็นเกมใช้ปัญญา
hospital|clinical|ทางคลินิก|The drug is in clinical trials.|ยานี้อยู่ในการทดลองทางคลินิก` },
    { th: 'บอกลักษณะแบบชัดเจน 2', en: 'Precise adjectives 2', tip: 'bold ใช้กับทั้งความกล้า สีจัด และตัวหนา', words: `
lion|bold|กล้า, ตัวหนา|It was a bold decision.|เป็นการตัดสินใจที่กล้าหาญ
nauseated-face|toxic|เป็นพิษ|The smoke is toxic.|ควันเป็นพิษ
crown|noble|สูงส่ง|He gave his life for a noble cause.|เขาสละชีวิตเพื่อเป้าหมายอันสูงส่ง
detective|odd|แปลก|I heard an odd noise.|ฉันได้ยินเสียงแปลก ๆ
collision|radical|สุดขั้ว, ถอนรากถอนโคน|We need radical change.|เราต้องการการเปลี่ยนแปลงครั้งใหญ่
high-voltage|dynamic|มีพลัง, เปลี่ยนแปลงเสมอ|She is a dynamic leader.|เธอเป็นผู้นำที่มีพลัง
crossed-fingers|mutual|ซึ่งกันและกัน|We have a mutual friend.|เรามีเพื่อนที่รู้จักร่วมกัน
house-with-garden|domestic|ในประเทศ, ในบ้าน|I booked a domestic flight.|ฉันจองเที่ยวบินในประเทศ` },
    { th: 'ข้าวของและวัสดุ', en: 'Objects and materials', tip: 'wire คือลวดหรือสายไฟ ส่วน cable คือสายที่หนากว่า', words: `
electric-plug|wire|ลวด, สายไฟ|Don't touch that wire.|อย่าแตะสายไฟนั้น
link|cable|สายเคเบิล|I need a longer cable.|ฉันต้องใช้สายที่ยาวกว่านี้
building-construction|concrete|คอนกรีต, เป็นรูปธรรม|The wall is made of concrete.|กำแพงทำจากคอนกรีต
gem-stone|crystal|คริสตัล|She gave me a crystal glass.|เธอให้แก้วคริสตัลฉัน
coin|copper|ทองแดง|The pipe is made of copper.|ท่อทำจากทองแดง
soap|powder|ผง|We are out of washing powder.|ผงซักฟอกหมดแล้ว
hook|hook|ตะขอ|Hang your coat on the hook.|แขวนเสื้อโค้ตไว้ที่ตะขอ
test-tube|acid|กรด|Lemon juice contains acid.|น้ำมะนาวมีกรด` },
    { th: 'บันเทิงและสื่อ', en: 'Shows and media', tip: 'cast คือนักแสดงทั้งเรื่อง ส่วน crew คือทีมงาน', words: `
performing-arts|cast|ทีมนักแสดง|The cast was amazing.|ทีมนักแสดงยอดเยี่ยม
movie-camera|crew|ทีมงาน, ลูกเรือ|The crew worked all night.|ทีมงานทำงานทั้งคืน
clapper-board|trailer|ตัวอย่างหนัง|Have you seen the trailer?|ดูตัวอย่างหนังหรือยัง
star-struck|fame|ชื่อเสียง|Fame changed his life.|ชื่อเสียงเปลี่ยนชีวิตเขา
input-latin-letters|quote|คำพูดที่ยกมา, ใบเสนอราคา|This is my favourite quote.|นี่คือคำคมที่ฉันชอบที่สุด
newspaper|controversy|ข้อถกเถียง|The ad caused controversy.|โฆษณานั้นทำให้เกิดข้อถกเถียง
stadium|arena|สนามกีฬาในร่ม|The concert is at the arena.|คอนเสิร์ตจัดที่อารีนา
round-pushpin|venue|สถานที่จัดงาน|We changed the wedding venue.|เราเปลี่ยนสถานที่จัดงานแต่ง` },
    { th: 'ชีวิต ความรู้สึก และผู้คน', en: 'Life and feelings', tip: 'relief คือความโล่งใจ What a relief! แปลว่าโล่งอกไปที', words: `
relieved-face|relief|ความโล่งใจ|What a relief to be home!|กลับถึงบ้านแล้วโล่งใจจัง
folded-hands|mercy|ความเมตตา|The king showed mercy.|พระราชาแสดงความเมตตา
smirking-face|revenge|การแก้แค้น|He wants revenge.|เขาอยากแก้แค้น
crossed-swords|encounter|พบเจอโดยไม่คาดคิด|You may encounter some problems.|คุณอาจเจอปัญหาบ้าง
broken-heart|divorce|การหย่า|They are getting a divorce.|พวกเขากำลังจะหย่ากัน
weary-face|burden|ภาระ|I don't want to be a burden.|ฉันไม่อยากเป็นภาระ
exploding-head|genius|อัจฉริยะ|That child is a genius.|เด็กคนนั้นเป็นอัจฉริยะ
clapping-hands|supporter|ผู้สนับสนุน|He is a loyal supporter of the team.|เขาเป็นแฟนทีมที่เหนียวแน่น` },
    { th: 'กริยาระดับสูงขึ้น', en: 'Stronger verbs', tip: 'chase ใช้ได้ทั้งไล่ตามคนและไล่ตามความฝัน', words: `
person-running|chase|ไล่ตาม|Dogs love to chase cats.|หมาชอบไล่แมว
counterclockwise-arrows-button|reverse|ถอยหลัง, กลับด้าน|Reverse the car slowly.|ถอยรถช้า ๆ
wastebasket|abandon|ทอดทิ้ง, เลิกล้ม|They had to abandon the ship.|พวกเขาต้องสละเรือ
prohibited|restrict|จำกัด|They restrict parking in this area.|เขาจำกัดการจอดรถในบริเวณนี้
rocket|upgrade|อัปเกรด|I want to upgrade my phone.|ฉันอยากอัปเกรดโทรศัพท์
warning|threaten|ข่มขู่, คุกคาม|Floods threaten the village.|น้ำท่วมคุกคามหมู่บ้าน
puzzle-piece|integrate|รวมเข้าด้วยกัน|We need to integrate the two systems.|เราต้องรวมสองระบบเข้าด้วยกัน
outbox-tray|distribute|แจกจ่าย|Volunteers distribute food to the poor.|อาสาสมัครแจกอาหารให้คนยากจน` },
    { th: 'คำเชื่อมในการเขียน', en: 'Linking in writing', tip: 'ultimately มักวางต้นประโยคเพื่อสรุป', words: `
chequered-flag|ultimately|ในที่สุดแล้ว|Ultimately, it is your choice.|ท้ายที่สุดแล้ว มันอยู่ที่คุณเลือก
fast-reverse-button|originally|แต่เดิม|I am originally from Chiang Mai.|เดิมทีฉันมาจากเชียงใหม่
balance-scale|versus|เทียบกับ, ปะทะ|It is Thailand versus Japan tonight.|คืนนี้ไทยปะทะญี่ปุ่น
person-shrugging|necessarily|เสมอไป, จำเป็นต้อง|Expensive is not necessarily better.|แพงไม่ได้แปลว่าดีกว่าเสมอไป
hourglass-done|formerly|แต่ก่อน|The hotel was formerly a school.|โรงแรมนี้แต่ก่อนเป็นโรงเรียน
speech-balloon|concerning|เกี่ยวกับ|I have a question concerning my bill.|ฉันมีคำถามเกี่ยวกับบิลของฉัน
people-hugging|alongside|เคียงข้าง|He works alongside his father.|เขาทำงานเคียงข้างพ่อ
right-arrow|subsequently|ต่อมา|He subsequently became a judge.|ต่อมาเขาได้เป็นผู้พิพากษา` },
    { th: 'พื้นที่และรูปทรง', en: 'Space and shape', tip: 'rear คือด้านหลัง ใช้กับรถและอาคาร', words: `
automobile|rear|ด้านหลัง|Please use the rear door.|กรุณาใช้ประตูหลัง
couch-and-lamp|interior|ภายใน|I love the interior of this cafe.|ฉันชอบการตกแต่งภายในของคาเฟ่นี้
house|external|ภายนอก|The external walls need paint.|กำแพงด้านนอกต้องทาสี
mountain|peak|ยอดเขา, จุดสูงสุด|We reached the peak at noon.|เราถึงยอดเขาตอนเที่ยง
red-apple|core|แกน, แก่น|Don't eat the apple core.|อย่ากินแกนแอปเปิล
person-walking|route|เส้นทาง|What is the fastest route?|เส้นทางไหนเร็วที่สุด
left-right-arrow|parallel|ขนาน|The road runs parallel to the river.|ถนนขนานไปกับแม่น้ำ
page-facing-up|margin|ขอบกระดาษ, ส่วนต่าง|Write notes in the margin.|จดโน้ตไว้ที่ขอบกระดาษ` },
    { th: 'บอกปริมาณและระดับ', en: 'Degree and amount', tip: 'partially คือบางส่วน ตรงข้ามกับ completely', words: `
last-quarter-moon|partially|บางส่วน|The road is partially closed.|ถนนปิดบางส่วน
hundred-points|altogether|รวมทั้งหมด|Altogether, it costs fifty dollars.|รวมทั้งหมดห้าสิบดอลลาร์
rocket|increasingly|มากขึ้นเรื่อย ๆ|It is increasingly hard to find a job.|หางานยากขึ้นเรื่อย ๆ
exploding-head|incredibly|อย่างเหลือเชื่อ|The exam was incredibly hard.|ข้อสอบยากอย่างเหลือเชื่อ
hourglass-done|temporarily|ชั่วคราว|The shop is temporarily closed.|ร้านปิดชั่วคราว
repeat-button|repeatedly|ซ้ำ ๆ|I called him repeatedly.|ฉันโทรหาเขาซ้ำหลายครั้ง
feather|gently|อย่างเบามือ|Wash your face gently.|ล้างหน้าเบา ๆ
astonished-face|surprisingly|อย่างน่าแปลกใจ|The food was surprisingly good.|อาหารอร่อยเกินคาด` },
    { th: 'นามธรรมที่ใช้บ่อย', en: 'Values and character', tip: 'dignity คือศักดิ์ศรี ใช้กับการปฏิบัติต่อคนอย่างให้เกียรติ', words: `
crown|dignity|ศักดิ์ศรี|Everyone deserves dignity.|ทุกคนสมควรได้รับศักดิ์ศรี
musical-notes|harmony|ความกลมกลืน, เสียงประสาน|They live in harmony.|พวกเขาอยู่กันอย่างกลมกลืน
handshake|loyalty|ความภักดี|We value loyalty.|เราให้คุณค่ากับความภักดี
wrapped-gift|courtesy|มารยาท, ความสุภาพ|Treat guests with courtesy.|ปฏิบัติต่อแขกอย่างสุภาพ
hourglass-not-done|patience|ความอดทน|Teaching requires patience.|การสอนต้องใช้ความอดทน
key|privilege|สิทธิพิเศษ|It is a privilege to work here.|การได้ทำงานที่นี่ถือเป็นเกียรติ
star|destiny|โชคชะตา|She believes in destiny.|เธอเชื่อในโชคชะตา
pensive-face|guilt|ความรู้สึกผิด|He felt no guilt.|เขาไม่รู้สึกผิดเลย` },
    { th: 'กริยาทางการ', en: 'Formal verbs', tip: 'acknowledge ใช้ตอบว่ารับทราบ หรือยอมรับความจริง', words: `
check-mark-button|acknowledge|ยอมรับ, รับทราบ|Please acknowledge this email.|กรุณาตอบรับอีเมลนี้
wastebasket|eliminate|กำจัด, ตัดออก|We want to eliminate mistakes.|เราอยากกำจัดข้อผิดพลาด
clapping-hands|accomplish|ทำสำเร็จ|You can accomplish a lot in a day.|วันเดียวคุณทำอะไรสำเร็จได้มาก
receipt|declare|ประกาศ, สำแดง|Do you have anything to declare?|มีของต้องสำแดงไหม
chart-increasing|enhance|เพิ่มคุณค่า, เสริม|Herbs enhance the taste.|สมุนไพรช่วยเสริมรสชาติ
teacher|demonstrate|สาธิต, แสดงให้เห็น|Let me demonstrate how it works.|ฉันจะสาธิตวิธีใช้ให้ดู
warning|violate|ฝ่าฝืน|Don't violate the rules.|อย่าฝ่าฝืนกฎ
magnet|retain|รักษาไว้|The jacket helps retain heat.|เสื้อตัวนี้ช่วยเก็บความร้อน` },
    { th: 'วิทยาศาสตร์และเทคโนโลยี', en: 'Science and technology', tip: 'orbit เป็นได้ทั้งคำนามและคำกริยา', words: `
satellite|orbit|วงโคจร, โคจร|The satellite is in orbit.|ดาวเทียมอยู่ในวงโคจร
milky-way|galaxy|กาแล็กซี|Our galaxy has billions of stars.|กาแล็กซีของเรามีดาวหลายพันล้านดวง
red-apple|gravity|แรงโน้มถ่วง|There is less gravity on the moon.|บนดวงจันทร์มีแรงโน้มถ่วงน้อยกว่า
dna|evolution|วิวัฒนาการ|We learned about evolution.|เราเรียนเรื่องวิวัฒนาการ
gear|machinery|เครื่องจักร|The factory bought new machinery.|โรงงานซื้อเครื่องจักรใหม่
electric-plug|voltage|แรงดันไฟฟ้า|Check the voltage before you plug it in.|เช็กแรงดันไฟก่อนเสียบปลั๊ก
microscope|compound|สารประกอบ|Water is a simple compound.|น้ำเป็นสารประกอบอย่างง่าย
flashlight|beam|ลำแสง, คาน|I saw a beam of light.|ฉันเห็นลำแสง` },
    { th: 'ข่าวและการสืบสวน', en: 'Investigations', tip: 'testimony คือคำให้การของพยาน', words: `
detective|inquiry|การสอบสวน, การสอบถาม|The police opened an inquiry.|ตำรวจเปิดการสอบสวน
speaking-head|testimony|คำให้การ|Her testimony changed the case.|คำให้การของเธอเปลี่ยนรูปคดี
money-bag|theft|การลักทรัพย์|He reported the theft to the police.|เขาแจ้งความเรื่องของถูกขโมย
newspaper|scandal|เรื่องอื้อฉาว|The scandal ended his career.|เรื่องอื้อฉาวจบอาชีพของเขา
judge|verdict|คำตัดสิน|The jury reached a verdict.|คณะลูกขุนได้คำตัดสินแล้ว
magnifying-glass-tilted-right|inspection|การตรวจสอบ|The kitchen passed the inspection.|ครัวผ่านการตรวจสอบ
no-entry|breach|การละเมิด|It was a breach of contract.|เป็นการผิดสัญญา
locked|confession|คำสารภาพ|He made a full confession.|เขาสารภาพทั้งหมด` },
    { th: 'งานและเส้นทางอาชีพ', en: 'Career path', tip: 'resign คือลาออก ส่วน retire คือเกษียณ', words: `
memo|resignation|การลาออก|She handed in her resignation.|เธอยื่นใบลาออก
office-worker|consultant|ที่ปรึกษา|We hired a consultant.|เราจ้างที่ปรึกษา
file-folder|portfolio|แฟ้มผลงาน|Bring your portfolio to the interview.|นำแฟ้มผลงานมาวันสัมภาษณ์
graduation-cap|expertise|ความเชี่ยวชาญ|We need your expertise.|เราต้องการความเชี่ยวชาญของคุณ
construction-worker|contractor|ผู้รับเหมา|The contractor finished the roof.|ผู้รับเหมาทำหลังคาเสร็จแล้ว
chart-increasing|productivity|ผลิตภาพ|Music can improve productivity.|ดนตรีช่วยให้ทำงานได้มากขึ้น
hammer-and-wrench|workshop|เวิร์กช็อป, โรงซ่อม|I joined a cooking workshop.|ฉันเข้าเวิร์กช็อปทำอาหาร
fire|motivation|แรงจูงใจ|Money is not my only motivation.|เงินไม่ใช่แรงจูงใจเดียวของฉัน` },
    { th: 'สังคมและวัฒนธรรม', en: 'Culture and society', tip: 'tribe กับ colony มักเจอในข่าวและสารคดี', words: `
world-map|continent|ทวีป|Africa is a huge continent.|แอฟริกาเป็นทวีปที่ใหญ่มาก
busts-in-silhouette|tribe|ชนเผ่า|The tribe has its own language.|ชนเผ่านี้มีภาษาของตัวเอง
crossed-flags|colony|อาณานิคม|The island was once a colony.|เกาะนี้เคยเป็นอาณานิคม
classical-building|civilization|อารยธรรม|We studied an ancient civilization.|เราเรียนเรื่องอารยธรรมโบราณ
baby|adoption|การรับบุตรบุญธรรม|They chose adoption.|พวกเขาเลือกรับบุตรบุญธรรม
moai|statue|รูปปั้น|There is a statue in the square.|มีรูปปั้นอยู่กลางลาน
candle|ritual|พิธีกรรม, กิจวัตร|Morning coffee is my ritual.|กาแฟตอนเช้าคือกิจวัตรของฉัน
sari|ethnic|เกี่ยวกับชาติพันธุ์|The city has many ethnic groups.|เมืองนี้มีหลายกลุ่มชาติพันธุ์` },
    { th: 'คำวิจารณ์และความเห็น', en: 'Reviews and opinions', tip: 'overwhelming ใช้ได้ทั้งดีและไม่ดี แปลว่ามากจนรับไม่ไหว', words: `
water-wave|overwhelming|ท่วมท้น|The support was overwhelming.|กำลังใจท่วมท้นมาก
sparkles|magnificent|งดงามตระการตา|The palace is magnificent.|พระราชวังงดงามตระการตา
glowing-star|exceptional|ยอดเยี่ยมเป็นพิเศษ|The service was exceptional.|บริการยอดเยี่ยมเป็นพิเศษ
face-with-rolling-eyes|disappointing|น่าผิดหวัง|The ending was disappointing.|ตอนจบน่าผิดหวัง
exploding-head|unbelievable|ไม่น่าเชื่อ|His story is unbelievable.|เรื่องของเขาไม่น่าเชื่อ
detective|suspicious|น่าสงสัย|I got a suspicious email.|ฉันได้อีเมลน่าสงสัย
person-shrugging|unnecessary|ไม่จำเป็น|That comment was unnecessary.|ความเห็นนั้นไม่จำเป็นเลย
money-mouth-face|profitable|ทำกำไร|The cafe is finally profitable.|ในที่สุดคาเฟ่ก็ทำกำไร` },
    { th: 'ปัญหาและทางออก', en: 'Problems and solutions', tip: 'barrier คือสิ่งกีดขวาง ทั้งจับต้องได้และจับต้องไม่ได้', words: `
construction|barrier|สิ่งกีดขวาง|Language can be a barrier.|ภาษาอาจเป็นอุปสรรคได้
fog|confusion|ความสับสน|Sorry for the confusion.|ขอโทษที่ทำให้สับสน
prohibited|limitation|ข้อจำกัด (ความสามารถ)|Every tool has a limitation.|เครื่องมือทุกชิ้นมีข้อจำกัด
chart-decreasing|shortage|การขาดแคลน|There is a water shortage.|มีการขาดแคลนน้ำ
adhesive-bandage|remedy|วิธีรักษา, ทางแก้|Honey is an old remedy for a cough.|น้ำผึ้งเป็นยาแก้ไอโบราณ
balance-scale|stability|ความมั่นคง|Children need stability.|เด็ก ๆ ต้องการความมั่นคง
hammer-and-wrench|intervention|การเข้าแทรกแซง|Early intervention can help.|การช่วยเหลือตั้งแต่เนิ่น ๆ ช่วยได้
light-bulb|flexibility|ความยืดหยุ่น|I like the flexibility of this job.|ฉันชอบความยืดหยุ่นของงานนี้` },
    { th: 'ส่วนประกอบของบทสนทนา', en: 'Talking it through', tip: 'frankly ใช้นำหน้าความเห็นตรง ๆ', words: `
speaking-head|frankly|พูดตรง ๆ|Frankly, I don't like it.|พูดตรง ๆ ฉันไม่ชอบ
balance-scale|likewise|เช่นเดียวกัน|He paid, and I did likewise.|เขาจ่าย ฉันก็จ่ายเหมือนกัน
light-bulb|notion|แนวคิด, ความเชื่อ|I had no notion of the time.|ฉันไม่รู้เวลาเลย
folded-hands|apology|คำขอโทษ|She wrote him an apology.|เธอเขียนคำขอโทษถึงเขา
scroll|remark|ข้อสังเกต, คำพูด|His remark made everyone laugh.|คำพูดของเขาทำให้ทุกคนหัวเราะ
fire|outrage|ความโกรธแค้น|The decision caused public outrage.|คำตัดสินทำให้ผู้คนโกรธแค้น
face-with-raised-eyebrow|doubtful|ไม่แน่ใจ, น่าสงสัย|I am doubtful about the plan.|ฉันไม่ค่อยแน่ใจเรื่องแผนนี้
handshake|negotiation|การเจรจาต่อรอง|The negotiation took all day.|การเจรจาใช้เวลาทั้งวัน` },
  ] },
  { id: 'c1', sets: [
    { th: 'ผู้นำในที่ทำงาน', en: 'Leading at work', tip: 'delegate คือแบ่งงานให้คนอื่นทำ', words: `
clipboard|delegate|มอบหมายงาน|Good leaders delegate well.|ผู้นำที่ดีมอบหมายงานเก่ง
gear|streamline|ทำให้กระชับคล่องตัว|We need to streamline the process.|เราต้องทำขั้นตอนให้กระชับ
glowing-star|outstanding|โดดเด่นยอดเยี่ยม|Your work has been outstanding.|งานคุณยอดเยี่ยมมาก
handshake|collaborate|ร่วมมือกัน|Our teams collaborate every week.|ทีมเราทำงานร่วมกันทุกสัปดาห์
round-pushpin|milestone|หมุดหมายสำคัญ|This is a big milestone for us.|นี่เป็นก้าวสำคัญของเรา
hourglass-not-done|time-consuming|กินเวลามาก|The paperwork is time-consuming.|งานเอกสารกินเวลามาก
chart-increasing|thrive|เติบโตได้ดี|I thrive under pressure.|ฉันทำได้ดีเมื่อมีแรงกดดัน
key|accountable|รับผิดชอบต่อผล|We are all accountable for this.|เราทุกคนต้องรับผิดชอบเรื่องนี้` },
    { th: 'รู้ทันการเงิน', en: 'Managing your finances', tip: 'save for a rainy day คือเก็บเงินไว้ใช้ยามจำเป็น', words: `
chart-increasing|stock market|ตลาดหุ้น|The stock market fell today.|วันนี้ตลาดหุ้นตก
chart-decreasing|recession|เศรษฐกิจถดถอย|Many shops closed in the recession.|หลายร้านปิดไปช่วงเศรษฐกิจถดถอย
house|mortgage|เงินกู้บ้าน|We pay the mortgage every month.|เราผ่อนบ้านทุกเดือน
older-person|pension|เงินบำนาญ|My parents live on a pension.|พ่อแม่ฉันอยู่ด้วยเงินบำนาญ
money-bag|lucrative|ทำเงินได้ดี|It is a lucrative business.|เป็นธุรกิจที่ทำเงินดี
pinching-hand|frugal|ประหยัดมัธยัสถ์|She is frugal but generous.|เธอประหยัดแต่ใจกว้าง
umbrella|rainy day fund|เงินเก็บยามฉุกเฉิน|Everyone needs a rainy day fund.|ทุกคนต้องมีเงินเก็บฉุกเฉิน
ladder|make ends meet|หาเงินพอใช้|It is hard to make ends meet.|หาเงินให้พอใช้มันยาก` },
    { th: 'มองคนให้ลึก', en: 'Reading people', tip: 'genuine ใช้ได้ทั้งของแท้และคนจริงใจ', words: `
smiling-face-with-halo|genuine|จริงใจ, แท้|She has a genuine smile.|เธอยิ้มอย่างจริงใจ
shield|resilient|ฟื้นตัวเก่ง, อดทน|Children are very resilient.|เด็ก ๆ ปรับตัวฟื้นได้เก่ง
heart-hands|compassionate|เห็นอกเห็นใจ|Nurses are often compassionate.|พยาบาลมักเห็นอกเห็นใจคน
peacock|condescending|พูดจาดูถูก|His tone was condescending.|น้ำเสียงเขาดูถูกคน
magnifying-glass-tilted-left|conscientious|ตั้งใจและรอบคอบ|She is a conscientious student.|เธอเป็นนักเรียนที่ตั้งใจและรอบคอบ
turtle|introverted|ชอบเก็บตัว|I am quite introverted.|ฉันค่อนข้างเก็บตัว
brain|insightful|มองทะลุ, ลึกซึ้ง|That was an insightful comment.|เป็นความเห็นที่ลึกซึ้ง
globe-with-meridians|down-to-earth|ติดดิน|He is rich but down-to-earth.|เขารวยแต่ติดดิน` },
    { th: 'พูดอ้อมให้สุภาพ', en: 'Softening what you say', tip: 'with all due respect ใช้ก่อนจะแย้งอย่างสุภาพ', words: `
folded-hands|with all due respect|ด้วยความเคารพ|With all due respect, I disagree.|ด้วยความเคารพ ฉันไม่เห็นด้วย
thinking-face|I was wondering|ไม่ทราบว่า ... ได้ไหม|I was wondering if you could help.|ไม่ทราบว่าพอจะช่วยได้ไหม
face-with-raised-eyebrow|to some extent|ในระดับหนึ่ง|I agree to some extent.|ฉันเห็นด้วยในระดับหนึ่ง
person-shrugging|tend to|มักจะ|I tend to worry too much.|ฉันมักจะกังวลมากไป
raised-hand|hesitant|ลังเล|I am hesitant to say yes.|ฉันยังลังเลที่จะตอบตกลง
light-bulb|bear in mind|คำนึงไว้|Please bear in mind the time.|ช่วยคำนึงเรื่องเวลาด้วย
speech-balloon|as far as I know|เท่าที่ฉันรู้|He is single, as far as I know.|เท่าที่ฉันรู้ เขาโสด
ok-hand|fair enough|ก็สมเหตุสมผล|Fair enough, let's do it.|ก็มีเหตุผล งั้นทำกันเลย` },
    { th: 'คุยเรื่องสังคม', en: 'Talking about society', tip: 'inequality คือความไม่เท่าเทียม ตรงข้ามกับ equality', words: `
balance-scale|inequality|ความเหลื่อมล้ำ|Inequality is a growing problem.|ความเหลื่อมล้ำเป็นปัญหาที่โตขึ้น
rainbow|diversity|ความหลากหลาย|Our city celebrates diversity.|เมืองเราชื่นชมความหลากหลาย
face-with-hand-over-mouth|prejudice|อคติ|We all have some prejudice.|เราทุกคนมีอคติบ้าง
hammer-and-wrench|workforce|กำลังแรงงาน|Women are half the workforce.|ผู้หญิงเป็นครึ่งหนึ่งของแรงงาน
heart-hands|charity|องค์กรการกุศล|I give to charity every year.|ฉันบริจาคการกุศลทุกปี
person-raising-hand|volunteer|เป็นอาสาสมัคร|I volunteer at a dog shelter.|ฉันเป็นอาสาที่บ้านพักหมา
shield|welfare|สวัสดิการ|The welfare system helps many people.|ระบบสวัสดิการช่วยคนมากมาย
loudspeaker|raise awareness|สร้างความตระหนัก|We want to raise awareness.|เราอยากให้คนตระหนัก` },
    { th: 'ใช้ชีวิตยั่งยืน', en: 'Living sustainably', tip: 'carbon footprint คือปริมาณคาร์บอนที่เราปล่อย', words: `
droplet|conserve|อนุรักษ์, ใช้อย่างประหยัด|We must conserve water.|เราต้องใช้น้ำอย่างประหยัด
footprints|carbon footprint|รอยเท้าคาร์บอน|Flying raises your carbon footprint.|การบินเพิ่มรอยเท้าคาร์บอน
high-voltage|renewable|หมุนเวียน (พลังงาน)|Wind is a renewable energy source.|ลมเป็นแหล่งพลังงานหมุนเวียน
sauropod|extinct|สูญพันธุ์|These birds are nearly extinct.|นกพวกนี้เกือบสูญพันธุ์
sheaf-of-rice|famine|ความอดอยาก|The famine affected millions.|ความอดอยากกระทบคนนับล้าน
wastebasket|single-use|ใช้ครั้งเดียวทิ้ง|Avoid single-use plastic.|เลี่ยงพลาสติกใช้ครั้งเดียว
evergreen-tree|ecosystem|ระบบนิเวศ|The reef is a fragile ecosystem.|แนวปะการังเป็นระบบนิเวศที่เปราะบาง
leaf-fluttering-in-wind|eco-friendly|เป็นมิตรต่อสิ่งแวดล้อม|Our packaging is eco-friendly.|บรรจุภัณฑ์เราเป็นมิตรต่อโลก` },
    { th: 'คุยให้ดูเป็นธรรมชาติ', en: 'Natural expressions', tip: 'to be honest ใช้เกริ่นก่อนพูดความจริงที่อาจไม่น่าฟัง', words: `
speech-balloon|to be honest|พูดตรง ๆ นะ|To be honest, I'm bored.|พูดตรง ๆ นะ ฉันเบื่อ
water-wave|go with the flow|ปล่อยไปตามสถานการณ์|Relax and go with the flow.|สบาย ๆ ปล่อยไปตามสถานการณ์
thinking-face|on second thought|คิดดูอีกที|On second thought, I'll have tea.|คิดดูอีกที เอาชาดีกว่า
scroll|long story short|สรุปสั้น ๆ ก็คือ|Long story short, we got married.|สรุปสั้น ๆ คือเราแต่งงานกัน
performing-arts|take it personally|เก็บไปคิดมาก|Please don't take it personally.|อย่าเก็บไปคิดมากนะ
bullseye|get to the point|เข้าประเด็น|Can you get to the point?|เข้าประเด็นเลยได้ไหม
sleeping-face|sleep on it|ขอเก็บไปคิดก่อน|Let me sleep on it.|ขอเก็บไปคิดคืนนึงก่อน
balloon|over the moon|ดีใจมาก|She was over the moon.|เธอดีใจสุด ๆ` },
    { th: 'อธิบายเหตุและผล', en: 'Cause and effect', tip: 'affect เป็นกริยา ส่วน effect เป็นคำนาม', words: `
cyclone|aftermath|ผลหลังเหตุการณ์|The aftermath of the storm was terrible.|สภาพหลังพายุแย่มาก
fire|trigger|กระตุ้นให้เกิด|Dust can trigger my allergy.|ฝุ่นทำให้ภูมิแพ้ฉันกำเริบ
red-heart|vital|สำคัญยิ่ง|Water is vital for life.|น้ำสำคัญยิ่งต่อชีวิต
seedling|stem from|มีต้นตอมาจาก|Many problems stem from stress.|หลายปัญหามาจากความเครียด
stop-sign|hinder|ขัดขวาง|Noise can hinder your sleep.|เสียงดังรบกวนการนอนของคุณได้
warning|inevitable|หลีกเลี่ยงไม่ได้|Change is inevitable.|การเปลี่ยนแปลงเลี่ยงไม่ได้
light-bulb|clarify|ทำให้ชัดเจน|Could you clarify that point?|ช่วยอธิบายจุดนั้นให้ชัดได้ไหม
puzzle-piece|contribute|มีส่วนร่วม, มีส่วนทำให้|Everyone can contribute something.|ทุกคนมีส่วนช่วยได้` },
    { th: 'กริยาวลีขั้นสูง', en: 'Advanced phrasal verbs', tip: 'หลายคำใช้แทนกริยาทางการได้ เช่น rule out แทน exclude', words: `
prohibited|rule out|ตัดความเป็นไปได้ออก|We can't rule out rain.|ฝนอาจตกก็ได้
hourglass-done|drag on|ยืดเยื้อ|Meetings here always drag on.|ประชุมที่นี่ยืดเยื้อเสมอ
person-running|get away with|ทำผิดแล้วรอดตัว|You won't get away with it.|คุณไม่รอดตัวหรอก
backhand-index-pointing-up|point out|ชี้ให้เห็น|Thanks for that, let me point out one thing.|ขอบคุณ ขอชี้ให้เห็นอย่างหนึ่ง
face-with-peeking-eye|back out|ถอนตัว|It is too late to back out.|สายเกินจะถอนตัวแล้ว
ear|catch on|เริ่มเข้าใจ, เป็นที่นิยม|You catch on fast.|คุณเข้าใจเร็วจัง
building-construction|fall through|ล้มเหลวไม่เกิดขึ้น|I hope our plans don't fall through.|หวังว่าแผนเราจะไม่ล่ม
compass|come across|บังเอิญเจอ|Did you come across my keys?|เจอกุญแจฉันบ้างไหม` },
    { th: 'คิดให้รอบคอบ', en: 'Thinking critically', tip: 'misleading ข้อมูลอาจจริง แต่ชวนให้เข้าใจผิด ต่างจาก false ที่แปลว่าเท็จ', words: `
newspaper|one-sided|มองด้านเดียว|This article is very one-sided.|บทความนี้พูดแค่ด้านเดียว
magnifying-glass-tilted-right|verify|ตรวจสอบยืนยัน|Always verify the source.|ตรวจสอบแหล่งที่มาเสมอ
unicorn|far-fetched|เหลือเชื่อ, เกินจริง|That story sounds far-fetched.|เรื่องนั้นฟังดูเกินจริง
fog|misleading|ชวนให้เข้าใจผิด|The title is misleading.|ชื่อเรื่องชวนเข้าใจผิด
check-mark-button|credible|น่าเชื่อถือ|Is this website credible?|เว็บนี้น่าเชื่อถือไหม
balance-scale|objective|เป็นกลาง|Try to be objective.|พยายามเป็นกลางหน่อย
brain|assumption|ข้อสันนิษฐาน|That is just an assumption.|นั่นแค่ข้อสันนิษฐาน
cross-mark|irrelevant|ไม่เกี่ยวข้อง|His age is irrelevant.|อายุเขาไม่เกี่ยว` },
    { th: 'พูดถึงความเปลี่ยนแปลง', en: 'Subtle change', tip: 'shift ใช้กับทัศนคติได้ เช่น a shift in attitude', words: `
butterfly|profoundly|อย่างลึกซึ้ง|It profoundly changed me.|มันเปลี่ยนฉันอย่างลึกซึ้ง
chart-increasing|escalate|บานปลาย|Don't let the problem escalate.|อย่าปล่อยให้ปัญหาบานปลาย
wilted-flower|deteriorate|เสื่อมลง|His health began to deteriorate.|สุขภาพเขาเริ่มเสื่อมลง
counterclockwise-arrows-button|fluctuate|ขึ้น ๆ ลง ๆ|Prices fluctuate every day.|ราคาขึ้นลงทุกวัน
hourglass-done|prolong|ยืดเวลาออกไป|Don't prolong the pain.|อย่ายืดความเจ็บปวด
fire|erupt|ปะทุ|The volcano could erupt.|ภูเขาไฟอาจปะทุ
key|pivotal|เป็นจุดเปลี่ยนสำคัญ|It was a pivotal moment.|เป็นช่วงเวลาจุดเปลี่ยน
seedling|flourish|เจริญงอกงาม|Children flourish with love.|เด็กงอกงามเมื่อได้ความรัก` },
    { th: 'คำบรรยายที่คมขึ้น', en: 'Sharper adjectives', tip: 'vivid ใช้กับความทรงจำ สี และความฝัน', words: `
rainbow|vivid|แจ่มชัด|I had a vivid dream.|ฉันฝันชัดมาก
kitchen-knife|blunt|ทื่อ, พูดตรง|Sorry to be blunt.|ขอโทษที่พูดตรงไป
balloon|exaggerated|เกินจริง|The story was exaggerated.|เรื่องเล่าเกินจริง
fog|vague|คลุมเครือ|Your answer is vague.|คำตอบคุณคลุมเครือ
cactus|harsh|รุนแรง, โหดร้าย|That was a harsh comment.|เป็นความเห็นที่แรงไป
feather|delicate|บอบบาง|These flowers are delicate.|ดอกไม้พวกนี้บอบบาง
puzzle-piece|fragmented|กระจัดกระจาย|My sleep is fragmented.|ฉันนอนหลับ ๆ ตื่น ๆ
gem-stone|compelling|น่าติดตาม, จับใจ|It is a compelling story.|เป็นเรื่องที่น่าติดตาม` },
  ] },
  { id: 'c2', sets: [
    { th: 'สีสันของความหมาย', en: 'Shades of meaning', tip: 'คำระดับนี้ช่วยให้พูดได้ตรงใจขึ้น ใช้ทีละคำก็พอ', words: `
sunset|bittersweet|สุขปนเศร้า|Leaving was bittersweet.|การจากลามีทั้งสุขและเศร้า
fog|ambiguous|กำกวม|Her answer was ambiguous.|คำตอบเธอกำกวม
candle|subtle|แยบยล, บางเบา|There is a subtle difference.|มีความต่างเล็กน้อยที่สังเกตยาก
butterfly|fleeting|อยู่เพียงชั่วครู่|We had a fleeting chat.|เราคุยกันแค่ชั่วครู่
puzzle-piece|intricate|ซับซ้อนละเอียด|The pattern is intricate.|ลวดลายซับซ้อนละเอียด
teacup-without-handle|quintessential|เป็นแบบฉบับที่แท้|This is the quintessential Thai dish.|นี่คืออาหารไทยแบบฉบับแท้ ๆ
sparkles|exquisite|งดงามประณีต|The food was exquisite.|อาหารประณีตเลิศรส
wilted-flower|mundane|ธรรมดาน่าเบื่อ|I enjoy even mundane tasks.|แม้งานจำเจฉันก็ชอบ` },
    { th: 'คนหลายแบบ', en: 'Rich words for people', tip: 'candid เป็นคำชม แปลว่าพูดจากใจจริง', words: `
microphone|candid|พูดตรงไปตรงมา|Thank you for being so candid.|ขอบคุณที่พูดตรงไปตรงมา
sun-with-face|gregarious|ชอบเข้าสังคม|My aunt is loud and gregarious.|ป้าฉันเสียงดังและชอบเข้าสังคม
owl|astute|หลักแหลม|He is an astute businessman.|เขาเป็นนักธุรกิจที่หลักแหลม
face-with-steam-from-nose|petulant|งอแงเอาแต่ใจ|Don't be so petulant.|อย่างอแงแบบนี้สิ
glowing-star|charismatic|มีเสน่ห์ดึงดูด|The host is very charismatic.|พิธีกรมีเสน่ห์มาก
hedgehog|standoffish|ไว้ตัว ไม่เป็นมิตร|He seems standoffish at first.|แรก ๆ เขาดูไว้ตัว
mountain|tenacious|ไม่ยอมแพ้ง่าย ๆ|She is a tenacious fighter.|เธอเป็นนักสู้ที่ไม่ยอมแพ้
people-hugging|altruistic|ทำเพื่อผู้อื่น|Her altruistic work inspires us.|งานเพื่อผู้อื่นของเธอเป็นแรงบันดาลใจเรา` },
    { th: 'พูดอย่างมีชั้นเชิง', en: 'Speaking with finesse', tip: 'play devil\'s advocate คือแกล้งแย้งเพื่อให้คิดรอบด้าน', words: `
smiling-face-with-horns|play devil's advocate|แกล้งแย้งเพื่อให้คิดรอบด้าน|Let me play devil's advocate here.|ขอลองแย้งดูสักหน่อย
musical-notes|jump on the bandwagon|แห่ตามกระแส|Everyone wants to jump on the bandwagon.|ใคร ๆ ก็อยากแห่ตามกระแส
tooth|bite the bullet|กัดฟันทำ|I'll bite the bullet and call him.|ฉันจะกัดฟันโทรหาเขา
fire|add fuel to the fire|ราดน้ำมันบนกองไฟ|Don't add fuel to the fire.|อย่าราดน้ำมันบนกองไฟ
rock|set in stone|ตายตัว|The plan is not set in stone.|แผนยังไม่ตายตัว
ice|tip of the iceberg|แค่ยอดภูเขาน้ำแข็ง|This is just the tip of the iceberg.|นี่เป็นแค่ยอดภูเขาน้ำแข็ง
fork-and-knife|food for thought|เรื่องให้เก็บไปคิด|Your talk gave me food for thought.|เรื่องที่คุณพูดทำให้ฉันได้คิด
dagger|a double-edged sword|ดาบสองคม|Fame is a double-edged sword.|ชื่อเสียงเป็นดาบสองคม` },
    { th: 'กริยาทรงพลัง', en: 'Powerful verbs', tip: 'alleviate ใช้กับการบรรเทาอาการหรือปัญหา', words: `
pill|alleviate|บรรเทา|This will alleviate the pain.|อันนี้จะช่วยบรรเทาปวด
chart-increasing|exacerbate|ทำให้แย่ลง|Stress can exacerbate the problem.|ความเครียดทำให้ปัญหาแย่ลง
snail|procrastinate|ผัดวันประกันพรุ่ง|I procrastinate when I'm tired.|เวลาเหนื่อยฉันชอบผัดวันประกันพรุ่ง
speaking-head|articulate|พูดออกมาได้ชัดเจน|I can't articulate how I feel.|ฉันพูดความรู้สึกออกมาไม่ถูก
handshake|reconcile|คืนดี, ปรองดอง|The brothers want to reconcile.|พี่น้องคู่นี้อยากคืนดีกัน
magnifying-glass-tilted-left|scrutinise|ตรวจอย่างละเอียด|They scrutinise every receipt.|เขาตรวจใบเสร็จทุกใบอย่างละเอียด
gem-stone|cherish|ทะนุถนอม, หวงแหน|I cherish our friendship.|ฉันหวงแหนมิตรภาพของเรา
hot-beverage|savour|ดื่มด่ำ|Slow down and savour the moment.|ช้าลงแล้วดื่มด่ำกับช่วงเวลานี้` },
    { th: 'คำเชื่อมขั้นสูง', en: 'Advanced connectors', tip: 'คำพวกนี้เจอบ่อยในงานเขียน ส่วนเวลาคุยกันใช้ but กับ so ก็พอ', words: `
counterclockwise-arrows-button|nevertheless|ถึงอย่างนั้นก็ตาม|It was hard. Nevertheless, we won.|มันยาก ถึงอย่างนั้นเราก็ชนะ
plus|furthermore|ยิ่งไปกว่านั้น|Furthermore, it saves money.|ยิ่งไปกว่านั้น มันประหยัดเงิน
umbrella-with-rain-drops|albeit|แม้ว่าจะ|It works, albeit slowly.|มันใช้ได้ แม้จะช้า
left-right-arrow|whereas|ในขณะที่ (ต่างกัน)|I like tea, whereas he likes coffee.|ฉันชอบชา ส่วนเขาชอบกาแฟ
right-arrow|hence|เพราะเหตุนี้|He is ill, hence the delay.|เขาป่วย จึงล่าช้า
stop-sign|notwithstanding|ทั้ง ๆ ที่มี|We went out, notwithstanding the rain.|เราออกไปทั้งที่ฝนตก
speech-balloon|so to speak|พูดเปรียบเปรยก็คือ|He is the boss, so to speak.|เขาก็เหมือนเป็นหัวหน้านั่นแหละ
bullseye|in a nutshell|สรุปสั้น ๆ|That is my life in a nutshell.|สรุปสั้น ๆ ชีวิตฉันก็แบบนี้` },
    { th: 'ความคิดและจิตใจ', en: 'Mind and ideas', tip: 'solitude คืออยู่คนเดียวอย่างสุขใจ ต่างจาก loneliness ที่แปลว่าเหงา', words: `
new-moon-face|solitude|ความสันโดษ|I enjoy the solitude of early mornings.|ฉันชอบความสันโดษยามเช้าตรู่
framed-picture|nostalgia|ความคิดถึงอดีต|Old songs fill me with nostalgia.|เพลงเก่าทำให้ฉันคิดถึงวันวาน
person-in-lotus-position|serenity|ความสงบใจ|I love the serenity of the lake.|ฉันชอบความสงบของทะเลสาบ
performing-arts|irony|ความย้อนแย้งชวนขำ|Do you see the irony?|เห็นความย้อนแย้งไหม
game-die|serendipity|ความบังเอิญที่โชคดี|We met by pure serendipity.|เราเจอกันด้วยความบังเอิญที่โชคดี
thought-balloon|epiphany|การคิดได้ขึ้นมาฉับพลัน|I had an epiphany in the shower.|ฉันปิ๊งขึ้นมาตอนอาบน้ำ
locked|integrity|ความซื่อตรง|She is a woman of integrity.|เธอเป็นคนซื่อตรง
airplane|wanderlust|ความอยากออกเดินทาง|Travel videos give me wanderlust.|คลิปท่องเที่ยวทำฉันอยากออกเดินทาง` },
  ] },
];
for (const L of EVERYDAY) L.sets.forEach((l, i) => {
  l.id = `ev-${L.id}-${i + 1}`; l.level = L.id; l.n = i + 1; l.ev = true;
  l.words = l.words.trim().split('\n').map((row, k) => {
    const [art, en, th, s, sth] = row.split('|');
    return { id: `${l.id}-${k + 1}`, art, en, th, s, sth };
  });
});
const EV_SETS = EVERYDAY.flatMap(L => L.sets);

if (typeof module !== 'undefined') module.exports = { EVERYDAY, EV_SETS };
