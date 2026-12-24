// เนื้อหาหมวด TOEIC: ศัพท์ธุรกิจ และโจทย์แนวข้อสอบที่เขียนขึ้นใหม่ (ไม่ใช่ข้อสอบจริง)
// แก้ศัพท์หรือโจทย์ฟังแล้วให้รัน tools/build-art.mjs และ tools/build-audio.py ใหม่
const TC = { id: 'tc', code: 'TOEIC', name: 'ศัพท์ TOEIC', lessons: [
  { th: 'สำนักงาน', en: 'The office', tip: 'อีเมลธุรกิจมักใช้ Please find attached … แปลว่า ได้แนบ … มาด้วยแล้ว', words: `
spiral-notepad|agenda|วาระการประชุม|Please send me the agenda before the meeting.|กรุณาส่งวาระการประชุมให้ฉันก่อนประชุม
printer|equipment|อุปกรณ์|The office equipment needs to be replaced.|อุปกรณ์สำนักงานต้องเปลี่ยนใหม่แล้ว
paperclip|attach|แนบ|Please attach your receipt to the form.|กรุณาแนบใบเสร็จไปกับแบบฟอร์ม
identification-card|badge|บัตรติดตัว|Visitors must wear a badge at all times.|ผู้มาติดต่อต้องติดบัตรตลอดเวลา
clipboard|memo|บันทึกภายใน|The memo was sent to all staff.|บันทึกภายในถูกส่งถึงพนักงานทุกคน
file-cabinet|document|เอกสาร|Keep this document in a safe place.|เก็บเอกสารนี้ไว้ในที่ปลอดภัย
telephone-receiver|extension|เบอร์ต่อ|You can call me on extension 205.|โทรหาฉันได้ที่เบอร์ต่อ 205
office-building|headquarters|สำนักงานใหญ่|The company moved its headquarters to Bangkok.|บริษัทย้ายสำนักงานใหญ่มากรุงเทพฯ` },
  { th: 'การจ้างงาน', en: 'Hiring', tip: 'apply for ตามด้วยตำแหน่ง (apply for the job) แต่ apply to ตามด้วยบริษัท (apply to the company)', words: `
page-facing-up|application|ใบสมัคร|Your application was received yesterday.|เราได้รับใบสมัครของคุณเมื่อวานนี้
man-office-worker|candidate|ผู้สมัคร|The best candidate has five years of experience.|ผู้สมัครที่ดีที่สุดมีประสบการณ์ห้าปี
handshake|hire|ว่าจ้าง|We plan to hire ten new people.|เราวางแผนจะจ้างคนใหม่สิบคน
graduation-cap|qualified|มีคุณสมบัติเหมาะสม|She is highly qualified for this position.|เธอมีคุณสมบัติเหมาะกับตำแหน่งนี้มาก
teacher|training|การฝึกอบรม|All new staff must attend the training.|พนักงานใหม่ทุกคนต้องเข้ารับการฝึกอบรม
wrapped-gift|benefits|สวัสดิการ|The benefits include health insurance.|สวัสดิการรวมประกันสุขภาพด้วย
waving-hand|resign|ลาออก|Mr. Lee decided to resign in June.|คุณลีตัดสินใจลาออกในเดือนมิถุนายน
chair|vacancy|ตำแหน่งว่าง|There is a vacancy in the sales department.|แผนกขายมีตำแหน่งว่าง` },
  { th: 'การเงิน', en: 'Money matters', tip: 'due แปลว่าถึงกำหนด เช่น The invoice is due on Friday ส่วน due to แปลว่าเนื่องจาก', words: `
receipt|invoice|ใบแจ้งหนี้|The invoice is due at the end of the month.|ใบแจ้งหนี้ครบกำหนดชำระสิ้นเดือน
bar-chart|budget|งบประมาณ|The project went over budget.|โครงการใช้เงินเกินงบประมาณ
money-with-wings|expense|ค่าใช้จ่าย|Travel is our biggest expense.|การเดินทางเป็นค่าใช้จ่ายที่มากที่สุดของเรา
credit-card|payment|การชำระเงิน|We have not received your payment yet.|เรายังไม่ได้รับการชำระเงินของคุณ
chart-increasing|revenue|รายได้|Our revenue increased by ten percent.|รายได้ของเราเพิ่มขึ้นสิบเปอร์เซ็นต์
magnifying-glass-tilted-left|audit|การตรวจสอบบัญชี|The annual audit will begin on Monday.|การตรวจสอบบัญชีประจำปีจะเริ่มวันจันทร์
coin|refund|เงินคืน|You can get a full refund within thirty days.|คุณขอเงินคืนเต็มจำนวนได้ภายในสามสิบวัน
abacus|estimate|ประเมินราคา|Can you estimate the cost of the repairs?|ช่วยประเมินค่าซ่อมให้หน่อยได้ไหม` },
  { th: 'การขายและลูกค้า', en: 'Sales and customers', tip: 'satisfied with ใช้กับสิ่งที่พอใจ และ complain about ใช้กับเรื่องที่ร้องเรียน', words: `
label|discount|ส่วนลด|Members receive a twenty percent discount.|สมาชิกได้รับส่วนลดยี่สิบเปอร์เซ็นต์
rocket|launch|เปิดตัว|We will launch the new product in May.|เราจะเปิดตัวสินค้าใหม่ในเดือนพฤษภาคม
smiling-face-with-smiling-eyes|satisfied|พึงพอใจ|Most customers were satisfied with the service.|ลูกค้าส่วนใหญ่พึงพอใจกับบริการ
pouting-face|complaint|ข้อร้องเรียน|The manager dealt with the complaint quickly.|ผู้จัดการจัดการข้อร้องเรียนอย่างรวดเร็ว
shield|warranty|การรับประกันสินค้า|This laptop comes with a two-year warranty.|แล็ปท็อปเครื่องนี้รับประกันสองปี
check-box-with-check|survey|แบบสำรวจ|Please take a minute to fill out this survey.|กรุณาสละเวลาสักครู่กรอกแบบสำรวจนี้
chess-pawn|competitor|คู่แข่ง|Our main competitor has lowered its prices.|คู่แข่งหลักของเราลดราคาลงแล้ว
convenience-store|retail|ค้าปลีก|The retail price is printed on the box.|ราคาขายปลีกพิมพ์อยู่บนกล่อง` },
  { th: 'การผลิตและขนส่ง', en: 'Production and shipping', tip: 'by Friday คือไม่เกินวันศุกร์ (ทำเสร็จก่อนได้) ส่วน until Friday คือต่อเนื่องไปจนถึงวันศุกร์', words: `
delivery-truck|shipment|สินค้าที่จัดส่ง|The shipment will arrive on Friday.|สินค้าที่จัดส่งจะมาถึงวันศุกร์
package|warehouse|คลังสินค้า|The boxes are stored in the warehouse.|กล่องเหล่านั้นเก็บไว้ในคลังสินค้า
card-file-box|inventory|สินค้าคงคลัง|We check our inventory every month.|เราตรวจสินค้าคงคลังทุกเดือน
wrench|defective|ชำรุด|You can return any defective item for free.|คุณคืนสินค้าที่ชำรุดได้โดยไม่เสียค่าใช้จ่าย
hourglass-not-done|delay|ความล่าช้า|We apologize for the delay.|เราขออภัยในความล่าช้า
factory|manufacture|ผลิต|They manufacture car parts in Rayong.|พวกเขาผลิตชิ้นส่วนรถยนต์ที่ระยอง
shopping-cart|purchase|ซื้อ|You can purchase tickets online.|คุณซื้อตั๋วทางออนไลน์ได้
wrench|maintenance|การบำรุงรักษา|The elevator is closed for maintenance.|ลิฟต์ปิดเพื่อบำรุงรักษา` },
  { th: 'เดินทางธุรกิจ', en: 'Business travel', tip: 'fare คือค่าโดยสาร, fee คือค่าธรรมเนียม, fine คือค่าปรับ', words: `
calendar|reservation|การจอง|I'd like to confirm my reservation.|ฉันขอยืนยันการจองค่ะ
world-map|itinerary|กำหนดการเดินทาง|Your itinerary is attached to this email.|กำหนดการเดินทางของคุณแนบมากับอีเมลนี้
airplane-departure|departure|การออกเดินทาง|Please arrive two hours before departure.|กรุณามาถึงก่อนออกเดินทางสองชั่วโมง
ticket|fare|ค่าโดยสาร|The bus fare has gone up again.|ค่ารถเมล์ขึ้นอีกแล้ว
hotel|accommodation|ที่พัก|The price includes accommodation and breakfast.|ราคานี้รวมที่พักและอาหารเช้า
luggage|baggage|สัมภาระ|Your baggage must weigh under twenty kilos.|สัมภาระของคุณต้องหนักไม่ถึงยี่สิบกิโลกรัม
seat|aisle|ทางเดินระหว่างที่นั่ง|Would you like a window or an aisle seat?|คุณต้องการที่นั่งริมหน้าต่างหรือริมทางเดิน
prohibited|cancel|ยกเลิก|We had to cancel the trip.|เราต้องยกเลิกการเดินทาง` } ] };
TC.lessons.forEach((l, i) => {
  l.id = `tc-${i + 1}`; l.level = 'tc'; l.n = i + 1;
  l.words = l.words.trim().split('\n').map((row, k) => { const [art, en, th, s, sth] = row.split('|'); return { id: `${l.id}-${k + 1}`, art, en, th, s, sth }; });
});

// ทุกโจทย์: ตัวเลือกแรกคือคำตอบที่ถูก (แอปสลับลำดับให้เอง)
const rows = s => s.trim().split('\n').map(r => r.split('|'));
const TOEIC = {
  // ฉาก: [ภาพ, ซ้าย %, ล่าง %, กว้าง %] / สีฟ้า / สีพื้น
  p1: [
    { sky: '#cfe9f2', floor: '#c9b08a', scene: [['potted-plant', 6, 18, 18], ['woman-technologist', 32, 8, 38], ['spiral-calendar', 78, 50, 14]], o: ["She's working on a laptop.", "She's watering a plant.", "She's hanging up a calendar.", "She's leaving the office."], why: 'ผู้หญิงกำลังใช้แล็ปท็อป ต้นไม้และปฏิทินมีอยู่ในภาพ แต่เธอไม่ได้ทำอะไรกับมัน' },
    { sky: '#bfe6f5', floor: '#8a979c', scene: [['deciduous-tree', 4, 26, 24], ['man-biking', 34, 10, 36], ['deciduous-tree', 76, 26, 20]], o: ["He's riding a bicycle.", "He's repairing a bicycle.", "He's getting off a bus.", "He's cutting down a tree."], why: 'riding คือกำลังขี่ ระวังตัวลวงที่ใช้คำว่า bicycle เหมือนกันแต่กริยาต่างกัน' },
    { sky: '#d9eef3', floor: '#2f9fb5', scene: [['mountain', 4, 34, 30], ['man-rowing-boat', 34, 8, 40]], o: ["He's rowing a boat.", "He's swimming across a lake.", "A boat is being loaded onto a truck.", "People are standing on a bridge."], why: 'row a boat แปลว่าพายเรือ' },
    { sky: '#cdeaf4', floor: '#9aa5a8', scene: [['house-with-garden', 4, 22, 38], ['delivery-truck', 50, 6, 40]], o: ['A truck is parked near a house.', 'A truck is crossing a bridge.', 'A house is being painted.', 'Some boxes are being carried inside.'], why: 'is being + ช่อง 3 แปลว่ากำลังถูกทำอยู่ตอนนั้น แต่ในภาพไม่มีใครทาสีหรือยกกล่อง' },
    { sky: '#f3e6d0', floor: '#b98a5c', scene: [['window', 38, 50, 20], ['chair', 6, 10, 24], ['chair', 38, 10, 24], ['chair', 70, 10, 24]], o: ['Some chairs are unoccupied.', 'People are seated in a row.', 'A window is being cleaned.', 'A chair is being repaired.'], why: 'unoccupied แปลว่าไม่มีคนนั่ง เป็นคำที่พบบ่อยในภาพสถานที่ว่าง' },
    { sky: '#f6dfe0', floor: '#d8c5b4', scene: [['man-getting-haircut', 30, 8, 40], ['mirror', 76, 40, 16]], o: ["He's having his hair cut.", "He's cleaning a mirror.", "He's washing his face.", "He's trying on a hat."], why: 'have his hair cut แปลว่าให้คนอื่นตัดผมให้' },
    { sky: '#d5ecf6', floor: '#a7b0b3', scene: [['bus-stop', 4, 14, 22], ['person-standing', 26, 8, 24], ['bus', 58, 8, 36]], o: ['Someone is standing at a bus stop.', 'Passengers are boarding a train.', 'The bus is being washed.', 'Someone is driving a taxi.'], why: 'ที่ป้ายมีคนยืนอยู่ ส่วนตัวเลือกอื่นพูดถึงสิ่งที่ไม่มีในภาพ' },
    { sky: '#e6efe2', floor: '#c4a57c', scene: [['woman-teacher', 30, 8, 42], ['books', 6, 14, 18]], o: ["She's standing in front of a board.", "She's cleaning a window.", 'A board is being taken down.', 'Students are leaving the room.'], why: 'in front of แปลว่าข้างหน้า' },
  ],
  // คำถาม|คำตอบ|ลวง|ลวง|เหตุผล
  p2: rows(`
When does the meeting start?|At half past nine.|In the conference room.|Yes, I met him.|When ถามเวลา ส่วน met เป็นตัวลวงเพราะเสียงคล้าย meeting
Where can I find the printer paper?|In the cabinet by the door.|It was printed yesterday.|About fifty pages.|Where ถามสถานที่
Who's in charge of the new project?|Ms. Tanaka is.|It's free of charge.|By next Friday.|in charge of แปลว่ารับผิดชอบ ส่วน free of charge แปลว่าไม่คิดเงิน
Would you like tea or coffee?|Coffee, please.|Yes, I made a copy.|At the café downstairs.|คำถามให้เลือก (or) ต้องตอบสิ่งที่เลือก ไม่ตอบ Yes
Why was the flight delayed?|Because of bad weather.|At gate twelve.|I had a window seat.|Why ถามเหตุผล มองหา Because
How long will the repairs take?|About three days.|It's two meters long.|I'll take it with me.|How long ถามระยะเวลา ไม่ใช่ความยาว
You've finished the report, haven't you?|Not yet. I need one more day.|It was reported on the news.|The airport is closed today.|ประโยคปิดท้ายด้วย haven't you ใช้ถามให้ยืนยัน ตอบตามความจริง
Could you help me move these boxes?|Sure, just a moment.|She moved to London.|There are six of them.|Could you …? เป็นคำขอ จึงตอบรับหรือปฏิเสธ
Which hotel are you staying at?|The one near the station.|For two nights.|Yes, it's very comfortable.|Which ถามว่าแห่งไหน ใช้ The one … แทนชื่อได้
Isn't Mr. Brown coming to lunch?|No, he's meeting a client.|I had a sandwich.|It's launching in May.|คำถามปฏิเสธตอบเหมือนคำถามปกติ ไม่มาก็ตอบ No
The elevator is out of order again.|I'll call maintenance.|I'd like to order now.|On the tenth floor.|เป็นประโยคบอกเล่า ให้หาคำตอบที่แก้ปัญหา out of order แปลว่าเสีย
How much does the membership cost?|It's sixty dollars a year.|He's a new member.|I remember the coast.|How much ถามราคา
Should we take a taxi or walk?|Let's walk. It's not far.|Yes, we should.|The tax is included.|คำถามให้เลือกไม่ตอบ Yes ส่วน tax เสียงคล้าย taxi
Do you know what time the bank closes?|At four, I think.|The clothes are on sale.|It's next to the post office.|ใจความอยู่ที่ what time ส่วน clothes เสียงคล้าย closes`),
  // บทสนทนา: W/M = ผู้พูด, qs: คำถาม|คำตอบ|ลวง 3|หลักฐานในบท
  p3: [
    { say: [['W', "Hi, Daniel. Have you finished the slides for tomorrow's client meeting?"], ['M', "Almost. I'm still waiting for the sales figures from the finance department."], ['W', "The meeting has been moved up to nine o'clock, so we need everything ready tonight."], ['M', "I see. I'll call finance right now and ask them to send the numbers."]],
      qs: rows(`What are the speakers preparing for?|A client meeting|A job interview|A product launch|A training course|the slides for tomorrow's client meeting
What is the man waiting for?|Sales figures|A room key|A customer's signature|New software|I'm still waiting for the sales figures
What will the man probably do next?|Call the finance department|Cancel the meeting|Print some tickets|Leave the office|I'll call finance right now`) },
    { say: [['M', 'Good evening. I have a reservation under the name Carter.'], ['W', "Welcome, Mr. Carter. I'm afraid your room isn't ready yet. The cleaning staff need another twenty minutes."], ['M', "That's fine. Is there somewhere I can get something to eat while I wait?"], ['W', "Yes, the café on the second floor is open until ten. And here's a coupon for a free drink."]],
      qs: rows(`Where most likely are the speakers?|At a hotel|At an airport|At a restaurant|At a cleaning company|I have a reservation … your room isn't ready
What is the problem?|A room is not ready.|A reservation was lost.|A café is closed.|A payment was refused.|your room isn't ready yet
What does the woman give the man?|A coupon|A room key|A menu|A map|here's a coupon for a free drink`) },
    { say: [['M', 'Thank you for calling Greenfield Office Supply. How can I help you?'], ['W', 'I ordered four desk lamps last week, but one of them arrived broken.'], ['M', "I'm sorry about that. Would you prefer a refund or a replacement?"], ['W', 'A replacement, please. We need all four before our new office opens on Monday.'], ['M', "No problem. I'll send it by express delivery at no extra cost."]],
      qs: rows(`Why is the woman calling?|To report a damaged item|To place a new order|To change her address|To ask about opening hours|one of them arrived broken
What will happen on Monday?|A new office will open.|A sale will begin.|A refund will be sent.|A technician will visit.|before our new office opens on Monday
What does the man offer to do?|Send an item by express delivery|Give a discount on the next order|Repair a lamp|Call back on Monday|I'll send it by express delivery`) },
  ],
  p4: [
    { voice: 'en-AU-NatashaNeural', kind: 'ประกาศที่สถานีรถไฟ', text: 'Attention, passengers. The ten fifteen train to Riverside will leave from platform six instead of platform two because of track repairs. The train will also depart about fifteen minutes late. Passengers who need help with their luggage should speak to a staff member near the ticket office. We apologize for any inconvenience.',
      qs: rows(`Why has the platform been changed?|Because of track repairs|Because of bad weather|Because the station is crowded|Because of an accident|instead of platform two because of track repairs
When will the train probably leave?|At about 10:30|At about 10:00|At about 10:15|At about 11:00|The ten fifteen train … about fifteen minutes late
What should passengers who need help with luggage do?|Speak to a staff member|Go to platform two|Call a phone number|Buy another ticket|should speak to a staff member near the ticket office`) },
    { voice: 'en-CA-LiamNeural', kind: 'ข้อความเสียง', text: "Hello, this message is for Ms. Wong. This is Peter from Lakeside Dental Clinic. I'm calling to remind you of your appointment this Thursday at two p.m. Please arrive ten minutes early, because we need you to complete a new patient form. If you have to change the time, call us by Wednesday at noon. Thank you.",
      qs: rows(`What is the purpose of the message?|To remind someone of an appointment|To offer someone a job|To report some test results|To ask for a payment|I'm calling to remind you of your appointment
Why should Ms. Wong arrive early?|To complete a form|To find a parking space|To pay a bill|To meet a new doctor|we need you to complete a new patient form
By when should Ms. Wong call to change the time?|Wednesday at noon|Wednesday evening|Thursday morning|Thursday at 2 p.m.|call us by Wednesday at noon`) },
    { voice: 'en-GB-OliverNeural', kind: 'การพูดต้อนรับ', text: "Good morning, everyone, and welcome to your first day at Norton Foods. This morning, I'll show you around the factory. After lunch, you'll watch a short safety video, and then you'll each receive a uniform. Please remember that phones are not allowed in the production area, so leave them in your locker before we start the tour.",
      qs: rows(`Who most likely are the listeners?|New employees|Restaurant customers|Food critics|Company investors|welcome to your first day at Norton Foods
What will the listeners do after lunch?|Watch a video|Tour a factory|Meet the president|Prepare a meal|After lunch, you'll watch a short safety video
What are the listeners asked to do before the tour?|Leave their phones in a locker|Sign a contract|Wash their uniforms|Take some photographs|leave them in your locker before we start the tour`) },
  ],
  // ประโยค|คำตอบ|ลวง 3|เหตุผล
  p5: rows(`
The manager asked all employees to submit ___ reports by Friday.|their|they|them|theirs|หน้าคำนาม reports ใช้คำแสดงความเป็นเจ้าของ their
Ms. Park speaks ___ enough to lead the training session.|clearly|clear|clarity|clearest|ขยายกริยา speaks ต้องใช้คำกริยาวิเศษณ์ (-ly)
The new software will be installed ___ the weekend.|during|while|between|among|during ตามด้วยคำนาม ส่วน while ตามด้วยประโยค
All visitors must sign in at reception ___ entering the building.|before|until|because|unless|ลงชื่อก่อนเข้าอาคาร และ before ตามด้วย -ing ได้
The company is looking for an ___ accountant to join its finance team.|experienced|experience|experiencing|experiences|ขยายคำนาม accountant ต้องใช้คำคุณศัพท์ experienced
The invoice ___ to the client yesterday afternoon.|was sent|sent|is sending|has sent|ใบแจ้งหนี้ถูกส่ง และ yesterday บอกอดีต
___ the budget was reduced, the project was completed on time.|Although|Despite|Because of|During|ข้างหลังเป็นประโยคเต็มและความหมายขัดกัน จึงใช้ Although
Mr. Silva is responsible ___ training new staff.|for|to|at|with|ใช้คู่กันเสมอ responsible for
Sales this quarter were ___ than we had expected.|higher|high|highest|highly|เห็น than ให้ใช้ขั้นกว่า
Please contact us if you have any ___ about your order.|questions|questionable|questioned|questionably|หลัง any ต้องเป็นคำนาม
The conference room ___ for renovation since Monday.|has been closed|is closing|closes|will close|since Monday บอกว่าเริ่มแล้วต่อเนื่องถึงตอนนี้ ใช้ has been
Neither the director ___ her assistant was available for comment.|nor|or|and|but|ใช้เป็นคู่ neither … nor
The hotel offers a free shuttle ___ runs every thirty minutes.|that|who|where|whose|แทนสิ่งของที่เป็นประธานของ runs ใช้ that
We look forward to ___ with you again.|working|work|worked|works|look forward to ตามด้วย -ing หรือคำนาม
The package should arrive ___ three business days.|within|by|until|since|within + ช่วงเวลา แปลว่าภายใน ส่วน by ใช้กับจุดเวลา
Customers are ___ satisfied with our delivery service.|generally|general|generalize|generality|ขยายคำคุณศัพท์ satisfied ต้องใช้คำลงท้าย -ly
If the shipment ___ late, please notify the warehouse immediately.|is|will be|are|being|หลัง if ใช้ปัจจุบันกาล ไม่ใช้ will และ shipment เป็นเอกพจน์
The ___ of the new branch will take place next month.|opening|open|opened|openly|หลัง The และหน้า of ต้องเป็นคำนาม
Ms. Chen has worked here longer than ___ else in the department.|anyone|who|other|one another|anyone else แปลว่าใครคนอื่น ๆ
The store will remain open late ___ the holiday season.|throughout|although|meanwhile|as well|throughout + คำนาม แปลว่าตลอดช่วง
Employees who wish to take leave must ___ their supervisor in advance.|notify|notice|announce|mention|notify + คน แปลว่าแจ้งให้ทราบ ส่วน announce และ mention ไม่ตามด้วยคนตรง ๆ
The meeting was postponed ___ several members were absent.|because|because of|due to|despite|ข้างหลังเป็นประโยคเต็ม จึงใช้ because ส่วน because of และ due to ตามด้วยคำนาม
The report must be ___ by the legal department before it is published.|reviewed|reviewing|review|reviews|must be + ช่อง 3 แปลว่าต้องถูกตรวจ
Our prices are very ___ compared with those of other suppliers.|competitive|competition|compete|competitively|หลัง are very ต้องเป็นคำคุณศัพท์
Mr. Ito prepared the entire presentation by ___.|himself|his|him|he|by himself แปลว่าด้วยตัวคนเดียว
The factory has doubled its ___ since the new machines arrived.|production|productive|producing|productively|หลัง its ต้องเป็นคำนาม`),
  p6: [
    { head: 'To: All staff\nSubject: Parking area closed', text: 'Dear colleagues,\n\nThe parking area behind the main building will be closed [1] Monday, May 4, to Wednesday, May 6. During this time, workers will [2] the old surface. [3] Employees who drive to work may use the public parking area on Hill Street. The company will [4] the cost, so please keep your receipts.\n\nThank you for your patience.',
      qs: rows(`ช่องที่ 1|from|at|since|by|from … to … บอกช่วงเวลาเริ่มถึงสิ้นสุด
ช่องที่ 2|replace|replacing|replaced|replacement|หลัง will ใช้กริยารูปเดิม
ช่องที่ 3|We are sorry for any inconvenience this may cause.|The cafeteria menu changes every week.|Your car is now ready to be collected.|Please park behind the main building as usual.|ประโยคก่อนหน้าแจ้งปิดที่จอดรถ จึงต่อด้วยการขออภัย
ช่องที่ 4|cover|covering|coverage|be covered|cover the cost แปลว่าออกค่าใช้จ่ายให้`) },
    { head: 'To: Elena Ramos\nSubject: Your application', text: 'Dear Ms. Ramos,\n\nThank you for your [1] in the position of sales assistant at Bell & Co. We were impressed by your application and would like to invite you [2] an interview. The interview will take place on June 10 at our head office. [3] If you are unable to attend on this date, please contact me as [4] as possible.\n\nSincerely,\nMark Bell',
      qs: rows(`ช่องที่ 1|interest|interested|interesting|interestingly|หลัง your ต้องเป็นคำนาม และใช้คู่กับ in
ช่องที่ 2|to|of|by|from|invite someone to แปลว่าเชิญมาที่
ช่องที่ 3|Please bring a copy of your résumé with you.|Unfortunately, the position has already been filled.|Our products are sold in many countries.|We hope you enjoyed working here.|กำลังพูดถึงการมาสัมภาษณ์ จึงบอกสิ่งที่ต้องนำมา
ช่องที่ 4|soon|sooner|soonest|lately|as soon as possible แปลว่าโดยเร็วที่สุด`) },
  ],
  p7: [
    { kind: 'โฆษณา', head: 'Sunrise Fitness: Summer Offer', text: 'Join before June 30 and pay no registration fee!\n\n• Monthly membership: $35 (students $25 with a valid ID)\n• Open daily from 6 a.m. to 10 p.m. (closed on public holidays)\n• Free yoga class for members every Saturday\n\nTo join, visit our front desk or sign up on our website.',
      qs: rows(`What will people who join before June 30 receive?|Free registration|A free T-shirt|A student ID|Half-price membership|pay no registration fee
What must students do to pay $25 a month?|Show a valid ID|Join a yoga class|Sign up on the website|Come on a Saturday|students $25 with a valid ID
When is the gym closed?|On public holidays|Every Sunday|On Saturday mornings|After 6 p.m.|closed on public holidays`) },
    { kind: 'อีเมล', head: "From: Laura Kim\nTo: Tom Evans\nSubject: Change to Thursday's visit", text: 'Hi Tom,\n\nOur clients from Osaka will now arrive on Thursday at 3 p.m. instead of 10 a.m. because their flight was changed. Could you move the factory tour to Friday morning?\n\nDinner on Thursday stays the same: 7 p.m. at Blue River Restaurant. I have already told the restaurant that two of our guests do not eat meat.\n\nPlease send me the new schedule by the end of today.\n\nLaura',
      qs: rows(`Why did Ms. Kim write the email?|To explain a change of plan|To cancel a dinner|To book a flight|To introduce a new client|will now arrive on Thursday at 3 p.m. instead of 10 a.m.
What is Mr. Evans asked to do?|Reschedule a tour|Call a restaurant|Meet clients at the airport|Buy some food|Could you move the factory tour to Friday morning?
What is suggested about the clients?|Some of them have special food needs.|They will arrive in the morning.|They have visited the factory before.|They will not attend the dinner.|two of our guests do not eat meat`) },
    { kind: 'แชตในที่ทำงาน', head: 'Front desk team', text: 'Maria (9:12)  Is anyone free to cover the front desk at noon? I have a dentist appointment.\n\nKen (9:14)  I can, but only until one. I have a call with a supplier then.\n\nMaria (9:15)  That’s plenty of time. I’ll be back by 12:45.\n\nKen (9:16)  Then it’s no problem.',
      qs: rows(`Why does Maria need help?|She has an appointment.|She is feeling tired.|She has lost a key.|She has to call a supplier.|I have a dentist appointment
At 9:15, what does Maria mean when she writes, “That’s plenty of time”?|She will return before Ken has to leave.|She would like a longer lunch break.|Her appointment was cancelled.|She has already finished her work.|only until one … I’ll be back by 12:45
What will Ken do at one o’clock?|Speak with a supplier|Go to the dentist|Have lunch with Maria|Close the front desk|I have a call with a supplier then`) },
    { kind: 'ข่าวท้องถิ่น', head: 'Harbor Bridge to Close for Repairs', text: 'The city will close Harbor Bridge from September 1 to November 30. The bridge, built in 1962, is used by nearly 8,000 drivers a day.\n\nDuring the work, drivers should use Canal Road, which will have an extra lane. Bus number 14 will not run, but a free shuttle will connect the two sides of the river every 20 minutes.\n\n“We know this is difficult for local shops,” said Mayor Anna Reyes, “so parking downtown will be free until the bridge reopens.”',
      qs: rows(`How long will the bridge be closed?|For three months|For one month|For two months|For six months|from September 1 to November 30
What are drivers advised to do?|Use Canal Road|Take bus number 14|Drive only at night|Wait 20 minutes|drivers should use Canal Road
How will the city help local shops?|By offering free parking|By lowering taxes|By giving them money|By building a new road|parking downtown will be free until the bridge reopens`) },
  ],
};
if (typeof module !== 'undefined') module.exports = { TC, TOEIC };
