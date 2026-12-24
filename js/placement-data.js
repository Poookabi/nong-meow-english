// คลังข้อสอบวัดระดับ ระดับละ 31 ข้อ เขียนขึ้นใหม่ทั้งหมด
// v คำศัพท์ / g ไวยากรณ์: ประโยค|คำตอบ|ตัวลวง 3 ตัว
// l การฟัง: บทพูด|คำถาม|คำตอบ|ตัวลวง 3 ตัว (แก้แล้วให้รัน tools/build-audio.py) / r การอ่าน: เนื้อความ|คำถาม|คำตอบ|ตัวลวง 3 ตัว
const PT = {
  v: {
    a1: `I'm thirsty. Can I have some ___?|water|bread|shoes|music
My mother's sister is my ___.|aunt|uncle|cousin|daughter
We sleep in the ___.|bedroom|kitchen|garden|office
The opposite of "big" is ___.|small|long|old|fast
Monday, Tuesday, ___, Thursday.|Wednesday|Friday|Sunday|Saturday
It's cold. Put on your ___.|coat|chair|plate|key
She works in a restaurant. She is a ___.|waitress|driver|nurse|farmer
I ___ to music on the bus.|listen|hear|watch|look`,
    a2: `Can I ___ your pen? I'll give it back tomorrow.|borrow|lend|buy|sell
The bus was full, so we had to ___ for the next one.|wait|stay|catch|miss
Three brothers? That's a big family! Do you have any ___, too?|sisters|parents|fathers|husbands
He was late because he ___ the train.|missed|lost|forgot|left
This soup is too ___. It burned my mouth.|hot|salty|sour|cold
We're ___ a party on Saturday. Can you come?|having|doing|going|being
I need to go to the ___ to get some money.|bank|library|bakery|museum
Turn left at the traffic ___.|lights|signs|lamps|colours`,
    b1: `I'm trying to ___ weight before the summer.|lose|miss|waste|fall
The meeting was ___ because the boss was ill.|cancelled|refused|denied|avoided
She has a lot of ___ in teaching young children.|experience|experiment|advice|career
Could you give me some ___ on what to wear?|advice|advise|opinion|suggestion
I can't ___ a new car at the moment. It's too expensive.|afford|pay|spend|cost
The doctor gave me a ___ for some medicine.|prescription|recipe|receipt|formula
He looks much healthier since he ___ up smoking.|gave|put|set|made
Please ___ me to lock the door.|remind|remember|memorise|recall`,
    b2: `The company has ___ a new policy on working from home.|introduced|invented|discovered|founded
The jury took two hours to ___ him of murder.|convict|blame|sue|condemn
She has an excellent ___ of French grammar.|grasp|catch|hold|grip
Prices have risen ___ over the past ten years.|steadily|heavily|strongly|deeply
I was so tired that I ___ off during the lecture.|dozed|slept|rested|napped
His explanation just doesn't add ___.|up|on|in|to
The two reports ___ on one important point.|differ|vary|change|separate
Working nights is starting to take its ___ on his health.|toll|cost|price|damage`,
    c1: `The results were, to say the ___, disappointing.|least|last|less|worst
___ to popular belief, bats are not blind.|Contrary|Opposite|Against|Unlike
The government has come under ___ to change the law.|pressure|stress|force|weight
The new evidence ___ doubt on his story.|casts|gives|makes|puts
He has a ___ memory and never forgets a face.|photographic|picturesque|graphical|visible
The talks broke ___ after only two hours.|down|out|away|over
I need time to ___ the contract before I sign it.|scrutinise|overlook|disregard|recollect
The factory was forced to close, ___ in 300 job losses.|resulting|causing|leading|producing`,
    c2: `His remarks were so ___ that nobody knew what he really meant.|oblique|blunt|candid|lucid
The scandal ___ the minister's otherwise spotless reputation.|tarnished|embellished|bolstered|gilded
She has a ___ disregard for the rules.|flagrant|fragrant|fluent|frugal
They tried to ___ over the cracks instead of solving the problem.|paper|skate|cross|hand
The speech was a thinly ___ attack on his rival.|veiled|covered|masked|dressed
The old custom has largely fallen into ___.|abeyance|absence|avoidance|abstinence
He was given short ___ when he complained.|shrift|measure|drift|temper
Critics ___ the film, calling it the worst of the decade.|panned|praised|peeled|hailed`,
  },
  g: {
    a1: `She ___ a teacher.|is|are|am|be
I ___ coffee every morning.|drink|drinks|drinking|am drink
There ___ two cats in the house.|are|is|am|be
___ is your birthday?|When|Who|Where|How
He ___ like milk.|doesn't|don't|isn't|not
This is ___ book.|my|me|I|mine
They ___ from Japan.|are|is|am|be
___ you like pizza?|Do|Does|Are|Is
I ___ swim very well.|can|am|do|have
The cat is sleeping ___ the table.|under|of|to|from
There is ___ orange on the plate.|an|a|some|any
She ___ got two brothers.|has|have|is|does`,
    a2: `We ___ to the beach last weekend.|went|go|gone|going
This bag is ___ than that one.|cheaper|cheap|cheapest|more cheap
I'm going ___ my aunt tomorrow.|to visit|visit|visited|to visiting
Sugar is bad for you. You ___ eat so much of it.|shouldn't|should|aren't|haven't
She was cooking when I ___ home.|got|get|getting|have got
How ___ water do you drink a day?|much|many|long|often
She is ___ girl in the class.|the tallest|taller|tallest|the most tall
I think it ___ rain tonight.|will|is|does|going
There aren't ___ eggs in the fridge.|any|some|much|a
He ___ finished his homework yet.|hasn't|didn't|isn't|doesn't
My birthday is ___ July.|in|on|at|of
___ you ever been to London?|Have|Did|Are|Do`,
    b1: `I ___ here since 2019.|have lived|live|am living|lived
If it rains tomorrow, we ___ at home.|will stay|stayed|have stayed|staying
This bridge ___ in 1995.|was built|built|has built|is building
She asked me where I ___.|lived|do live|did live|living
He's used to ___ up early.|getting|get|got|gets
The man ___ lives next door is a doctor.|who|which|whose|what
I wish I ___ more time to read.|had|have|will have|having
You ___ wear a helmet. It's the law.|must|might|could|would
This is the ___ film I've ever seen.|most boring|more boring|boringest|bored
The homework must ___ by Monday.|be finished|finish|finished|be finishing
I'm interested ___ learning to cook.|in|on|for|at
He told me ___ touch the wire.|not to|don't|didn't|no to`,
    b2: `If I had studied harder, I ___ the exam.|would have passed|will have passed|had passed|will pass
___ the heavy rain, the match went ahead.|Despite|Although|However|Even
By the time we arrived, the film ___.|had already started|has already started|already starts|was already start
I'd rather you ___ anyone about this.|didn't tell|won't tell|not tell|not telling
She denied ___ the money.|taking|to take|take|took
The more you practise, ___ you will become.|the better|better|the best|best
You ___ have told me earlier! Now it's too late.|should|must|would|can
It's high time we ___ home.|went|going|will go|gone
He spoke so quietly that I could ___ hear him.|hardly|hard|harder|hardest
The house, ___ roof was damaged, has been sold.|whose|which|that|who
She is said ___ the richest woman in the country.|to be|being|be|is
I'm having my car ___ tomorrow.|repaired|repair|repairing|to repair`,
    c1: `Never before ___ such a beautiful sunset.|have I seen|I have seen|I saw|did I saw
Had I known about the traffic, I ___ earlier.|would have left|will have left|had left|will leave
By next June, she ___ here for ten years.|will have worked|will work|has worked|is working
___ finished the report, he went home early.|Having|Being|To have|He had
It is essential that every visitor ___ a badge.|wear|wearing|to wear|wore
Only when I got home ___ that my wallet was gone.|did I realise|I realised|I did realise|had I realise
She would sooner ___ than ask him for help.|resign|to resign|resigning|resigned
He was made ___ for two hours.|to wait|wait|waiting|waited
What surprised me most ___ how calm she was.|was|were|it was|being
If it hadn't been ___ your help, I would have failed.|for|by|with|to
Much ___ I admire her, I can't agree with her on this.|as|like|so|that
She objected to ___ like a child.|being treated|be treated|treat|having treat`,
    c2: `Were it not ___ her salary, they would be homeless.|for|by|with|of
So ___ was the storm that every flight was cancelled.|severe|severely|severity|much severe
Try ___ he might, he couldn't open the jar.|as|so|however|since
He can't have been listening, ___ he would have known the answer.|otherwise|unless|whereas|lest
She hid the letter ___ he should find it.|lest|unless|despite|whereas
Come ___ may, we will finish this project.|what|whatever|which|that
No sooner had we sat down ___ the lights went out.|than|as|then|that
He is not so much a teacher ___ a performer.|as|than|but|rather
The minister is understood ___ before the scandal broke.|to have resigned|to resign|resigning|having resigned
Far be it ___ me to criticise, but this is a mess.|from|for|to|with
If need ___, we can work through the weekend.|be|is|were|being
Little ___ that the decision would change his life.|did he suspect|he suspected|he did suspect|had he suspect`,
  },
  l: {
    a1: `Hello. My name is Anna. I'm from Canada.|แอนนามาจากที่ไหน|แคนาดา|จีน|อังกฤษ|ออสเตรเลีย
It's half past seven. Let's have breakfast.|ตอนนี้กี่โมง|7:30 น.|7:00 น.|6:30 น.|8:30 น.
The red bag is ten dollars, and the blue bag is fifteen dollars.|กระเป๋าสีน้ำเงินราคาเท่าไร|15 ดอลลาร์|10 ดอลลาร์|50 ดอลลาร์|5 ดอลลาร์
I have one brother and two sisters.|ผู้พูดมีพี่น้องผู้หญิงกี่คน|สองคน|หนึ่งคน|สามคน|ไม่มีเลย
My father is a doctor. He works in a big hospital.|พ่อของผู้พูดทำงานอะไร|หมอ|ครู|ตำรวจ|พ่อครัว
It's raining today. Please take your umbrella.|ผู้พูดบอกให้เอาอะไรไป|ร่ม|หมวก|เสื้อกันหนาว|ขวดน้ำ`,
    a2: `Excuse me, the library is next to the bank, opposite the post office.|ห้องสมุดอยู่ตรงไหน|ติดกับธนาคาร|ติดกับไปรษณีย์|ตรงข้ามธนาคาร|หลังไปรษณีย์
I usually drive to work, but yesterday my car broke down, so I took the train.|เมื่อวานผู้พูดไปทำงานอย่างไร|นั่งรถไฟ|ขับรถ|นั่งรถเมล์|เดิน
The film starts at eight, but let's meet at quarter past seven to get something to eat.|นัดเจอกันกี่โมง|7:15 น.|8:00 น.|6:45 น.|7:45 น.
Last summer we went to Italy. The food was great, but it rained almost every day.|อะไรที่ไม่ดีในทริปนี้|อากาศ|อาหาร|โรงแรม|ผู้คน
Can you buy some milk and eggs on your way home? We don't need any bread.|ต้องซื้ออะไรบ้าง|นมกับไข่|นมกับขนมปัง|ไข่กับขนมปัง|นม ไข่ และขนมปัง
I'm sorry, Doctor Lee isn't free on Tuesday. Is Thursday morning okay for you?|หมอลีว่างเมื่อไร|เช้าวันพฤหัสบดี|บ่ายวันพฤหัสบดี|เช้าวันอังคาร|วันพุธ`,
    b1: `I was going to study medicine, but after working in a school one summer, I realised that teaching was what I really wanted to do.|สุดท้ายผู้พูดอยากทำอะไร|สอนหนังสือ|เป็นหมอ|ทำงานช่วงฤดูร้อน|เรียนต่อต่างประเทศ
The flat is a bit small, and the kitchen is quite old. Still, it's close to my office and the rent is low, so I've decided to take it.|ผู้พูดตัดสินใจอย่างไร|เช่าห้องนี้|หาห้องที่ใหญ่กว่า|ขอลดค่าเช่า|ซ่อมครัวก่อน
Attention, please. The swimming pool will close one hour earlier than usual today because of cleaning. The gym will stay open until ten as normal.|วันนี้มีอะไรเปลี่ยน|สระว่ายน้ำปิดเร็วขึ้น|ยิมปิดเร็วขึ้น|สระว่ายน้ำปิดทั้งวัน|ยิมเปิดช้าลง
I've had this headache for three days now. I've tried taking tablets, but they haven't helped, so I think I should see someone about it.|ผู้พูดน่าจะทำอะไรต่อ|ไปหาหมอ|กินยาเพิ่ม|นอนพัก|ไปทำงานตามปกติ
If you order before noon, we'll deliver it the same day. Anything ordered after that will arrive the following morning.|ถ้าสั่งตอนบ่ายสอง จะได้ของเมื่อไร|เช้าวันรุ่งขึ้น|เย็นวันเดียวกัน|บ่ายวันรุ่งขึ้น|อีกสองวัน
Tom said he'd be here by six, but it's nearly seven and he isn't answering his phone. It's not like him at all.|ผู้พูดรู้สึกอย่างไร|เป็นห่วง|ดีใจ|เบื่อ|โล่งใจ`,
    b2: `I can't say I was blown away by the restaurant. The service was friendly enough, but for what we paid, I expected the food to be far more interesting.|ผู้พูดคิดอย่างไรกับร้านนี้|อาหารไม่คุ้มราคา|บริการแย่มาก|ประทับใจทุกอย่าง|ราคาถูกเกินคาด
We were about to sign the contract when our lawyer spotted a problem with the delivery dates. It's frustrating, but I'm glad she caught it when she did.|เกิดอะไรขึ้น|พบปัญหาก่อนเซ็นสัญญา|พบปัญหาหลังเซ็นสัญญา|ทนายมาสาย|ของมาส่งไม่ทัน
People assume that working from home means more free time. In my case, I've saved two hours of travelling, only to fill them with extra meetings.|ผู้พูดต้องการบอกอะไร|ไม่ได้มีเวลาว่างเพิ่มขึ้น|ดีใจที่มีเวลาว่างมากขึ้น|อยากกลับไปทำที่ออฟฟิศ|ประชุมน้อยลงกว่าเดิม
The museum was supposed to reopen in March, but the work has taken longer than planned. They're now hoping to have it ready in time for the summer holidays.|ตอนนี้พิพิธภัณฑ์เป็นอย่างไร|ยังปรับปรุงไม่เสร็จ|เปิดตั้งแต่มีนาคมแล้ว|ปิดถาวร|เปิดเฉพาะฤดูร้อน
I'd have taken the job if they had let me start in September. As it turned out, they needed someone straight away, so we had to leave it there.|ทำไมผู้พูดไม่ได้ทำงานนี้|เริ่มงานทันทีไม่ได้|เงินเดือนน้อยเกินไป|บริษัทให้รอนานเกินไป|ไม่ชอบบริษัท
Sales went up by nearly a fifth last year. Before we celebrate, though, remember that most of that came from a single customer, and they've just told us they're leaving.|ผู้พูดเตือนเรื่องอะไร|ยอดขายอาจลดลง|ปีที่แล้วยอดขายตก|มีลูกค้ามากเกินไป|งานฉลองแพงเกินไป`,
    c1: `It's not that I disagree with the proposal in principle. What worries me is that nobody has explained who will be responsible if the whole thing goes wrong.|ผู้พูดกังวลเรื่องอะไร|ไม่ชัดว่าใครรับผิดชอบ|หลักการของข้อเสนอผิด|ค่าใช้จ่ายสูงเกินไป|ไม่มีใครเห็นด้วยเลย
The author sets out to challenge our assumptions about ageing, and for the first hundred pages she does so brilliantly. After that, sadly, she mostly repeats herself.|ผู้พูดวิจารณ์หนังสืออย่างไร|เริ่มดีแต่ช่วงหลังซ้ำซาก|เริ่มช้าแต่ตอนจบดีมาก|ยอดเยี่ยมทั้งเล่ม|สั้นเกินไป
You'd think that adding more roads would ease the traffic. In practice, it tends to attract more drivers, and within a few years you're back where you started.|ผู้พูดบอกว่าการสร้างถนนเพิ่มเป็นอย่างไร|ไม่ช่วยในระยะยาว|ลดรถติดได้ถาวร|ทำให้คนขับรถน้อยลง|ต้องรอหลายปีจึงจะได้ผล
I'd hardly call it a failure. We may not have hit our target, but we learned more in those six months than in the previous five years.|ผู้พูดมองโครงการนี้อย่างไร|คุ้มค่าแม้ไม่ถึงเป้า|ล้มเหลวโดยสิ้นเชิง|สำเร็จเกินเป้า|ใช้เวลานานเกินไป
Had the warning been taken seriously, the damage would have been limited. Instead, the report sat on someone's desk for the best part of a month.|เกิดอะไรขึ้นกับคำเตือน|ถูกปล่อยทิ้งไว้เกือบเดือน|ถูกจัดการทันที|ไม่เคยมีใครเตือน|ส่งมาหลังเกิดเหตุแล้ว
The study has been widely quoted, which is unfortunate, because it was based on only twenty people, all of whom had volunteered after seeing an advertisement.|ผู้พูดเห็นว่างานวิจัยมีปัญหาอะไร|กลุ่มตัวอย่างไม่น่าเชื่อถือ|ไม่มีใครนำไปอ้างอิง|ใช้คนมากเกินไป|ค่าโฆษณาแพงเกินไป`,
    c2: `He's nothing if not consistent. Every year he promises to retire, and every year we go through the motions of organising a farewell that nobody quite believes in.|ผู้พูดหมายความว่าอย่างไร|เขาคงไม่เกษียณจริง|ปีนี้เขาเกษียณแน่นอน|งานเลี้ยงอำลาสนุกมาก|เขาไม่อยากให้จัดงานอำลา
Far be it from me to question the committee's wisdom, but one does wonder how a bridge to an island with eleven residents came to be a national priority.|ผู้พูดมีน้ำเสียงอย่างไร|ประชดว่าโครงการไม่สมเหตุผล|ชื่นชมคณะกรรมการจากใจ|สนับสนุนให้สร้างสะพาน|รายงานข้อมูลอย่างเป็นกลาง
The reforms were not so much abandoned as quietly allowed to wither, with each successive minister paying lip service to them while diverting the funds elsewhere.|เกิดอะไรขึ้นกับการปฏิรูป|ถูกปล่อยให้เงียบหายไป|ถูกประกาศยกเลิกชัดเจน|สำเร็จตามแผน|ได้งบประมาณเพิ่ม
For all its technical polish, the performance left me cold. It was rather like being shown around an immaculate house in which nobody had ever lived.|ผู้พูดรู้สึกกับการแสดงอย่างไร|ฝีมือดีแต่ไร้ชีวิตชีวา|ผิดพลาดหลายจุด|อบอุ่นและน่าประทับใจ|ชอบฉากบ้านมากที่สุด
To describe the minister's answer as evasive would be generous. He managed to speak for ten minutes without once troubling himself with the question.|ผู้พูดต้องการบอกอะไร|รัฐมนตรีไม่ตอบคำถามเลย|รัฐมนตรีตอบได้ครบถ้วน|รัฐมนตรีพูดสั้นเกินไป|รัฐมนตรีเป็นคนใจกว้าง
The merger makes sense on paper, and I'd be the first to admit it. But then, so did the last one, and we're still picking up the pieces.|ผู้พูดคิดอย่างไรกับการควบรวมครั้งนี้|ระแวงเพราะครั้งก่อนล้มเหลว|มั่นใจเพราะครั้งก่อนสำเร็จ|ไม่เห็นข้อดีเลยสักข้อ|อยากให้รีบทำทันที`,
  },
  r: {
    a1: `Hi! I'm Ben. I'm ten years old. I have a dog. His name is Max. Max is black and white.|What is Max?|A dog|A boy|A cat|A school friend
Café open: Monday to Friday, 8 a.m. to 5 p.m. Closed on Saturday and Sunday.|When can you go to the café?|Wednesday at 10 a.m.|Sunday at 10 a.m.|Friday at 6 p.m.|Monday at 7 a.m.
Dear Mum, I am at the beach. It is hot and sunny. I swim every day. Love, Kate|Where is Kate?|At the beach|At home|At school|At a swimming pool
Sam gets up at six. He has breakfast and then walks to school. He goes home at four o'clock.|How does Sam go to school?|On foot|By bus|By car|By bicycle
For sale: small white table and two chairs. $30. Call Lisa after 6 p.m.|What is Lisa selling?|Some furniture|A house|Some white clothes|A phone`,
    a2: `Hi Jo, sorry I can't come to dinner tonight. My daughter is ill and I have to stay with her. Can we meet next week instead? Mia|Why can't Mia come?|She has to look after her child.|She is ill.|She has to work late tonight.|She forgot about the dinner.
Please do not feed the ducks with bread. It makes them sick. You can buy duck food at the park shop for one dollar.|What does the sign say?|You can give the ducks special food.|You must never feed the ducks.|The park shop sells bread for ducks.|The ducks are for sale.
We stayed at the Star Hotel for three nights. The room was small but very clean, and the staff helped us a lot. The only problem was the noise from the street.|What did the writer not like?|The noise|The staff|The price|The dirty room
Nina started learning the piano when she was five. She stopped when she was twelve, but last year she began again, and now she plays every evening.|What is true about Nina?|She plays the piano now.|She has never stopped playing.|She first played the piano last year.|She stopped playing last year.
The bus to the airport leaves every 30 minutes from 5 a.m. The journey takes about one hour. Buy your ticket from the machine, not from the driver.|What should passengers do?|Use the ticket machine|Pay the driver|Book one hour before|Wait at the airport`,
    b1: `I used to think running was boring. Then a friend persuaded me to join her club, and everything changed. I still don't enjoy the first ten minutes, but chatting with the others keeps me going, and I always feel great afterwards.|What helps the writer to keep running?|Talking to other people|The first ten minutes|Winning races|Running alone
Thank you for your order. Unfortunately, the blue jacket is out of stock. We can send you the same jacket in green, or return your money. Please let us know which you would prefer by Friday.|What does the customer have to do?|Choose between two options|Send back the jacket|Pay some more money|Wait for the blue jacket
Although the town is famous for its summer festival, local people say the best time to visit is autumn. The crowds have gone, hotels are cheaper, and the forests turn red and gold.|Why do local people recommend autumn?|It is quieter and costs less.|The festival takes place then.|The weather is hotter then.|More hotels are open.
A study of 2,000 teenagers found that those who read for pleasure slept better than those who played games before bed. However, the researchers say that the light from screens, not the games themselves, may be the reason.|What may cause the sleep problems?|Light from screens|Exciting games|Reading too late|Too much homework
Dan had always been afraid of flying. When his sister got married in Australia, he had no choice. To his surprise, he slept for most of the flight and is now planning another trip.|How did the flight change Dan?|He became less afraid.|He became more afraid.|He got angry with his sister.|He decided to stay at home.`,
    b2: `Electric scooters were introduced to the city as a clean alternative to cars. Surveys suggest, however, that most riders would otherwise have walked or taken a bus, which means the effect on pollution has been far smaller than promised.|Why has the effect on pollution been small?|Most riders were not giving up a car.|The scooters are not really electric.|Too few people ride the scooters.|The city's buses have become dirtier.
The manager's email was polite, but the message was clear: unless the team met its deadline this time, there would be no further funding. Nobody mentioned it at lunch, though hardly anyone finished their meal.|How did the team probably feel?|Worried|Proud|Bored|Relieved
While many parents worry that children learn less from screens than from books, the research is mixed. What seems to matter most is not the device but whether an adult talks with the child about the story.|What is the main point?|Discussion matters more than the device.|Screens are always worse than books.|Books should replace all screens.|Children learn best by reading alone.
The old theatre was saved from demolition at the last minute when a local businesswoman bought it. She has refused to say what she paid, joking only that it was "more than was sensible and less than it was worth".|What does she suggest about the price?|It was high, but she does not regret it.|It was so low that she felt guilty.|It was a mistake that she regrets.|It was unfair to the previous owner.
Learning a language as an adult is often compared with climbing a mountain, but that is misleading. A mountain has a top. With a language, you simply find that the view keeps getting better.|Why does the writer reject the comparison?|Learning a language has no end point.|Languages are easier than climbing.|Adults can never speak a language well.|Mountains are more beautiful.`,
    c1: `The popularity of "natural" products rests on an assumption that is rarely examined: that what comes from nature must be good for us. Yet arsenic is natural, and so is snake venom. The label tells us where something comes from, not what it will do.|What is the writer's purpose?|To question a common belief|To advertise natural products|To warn readers about snakes|To explain how labels are made
Critics of the four-day week tend to assume that less time means less output. The companies that have tried it report otherwise, although it should be noted that those who volunteer for such trials are hardly typical.|What reservation does the writer express?|The companies may not be representative.|Output fell in most of the companies.|The critics have not read the reports.|Four days are too few for most workers.
Memory is less like a recording than a story we retell. Each time we recall an event we rebuild it, borrowing details from later conversations and photographs, until we can no longer tell the original from the additions.|What does the writer claim about memories?|They change each time we recall them.|They are accurate if we have photographs.|They disappear unless we share them.|They are stored like recordings.
The council insists that the library is not closing but "moving online". For the pensioners who come in as much for the heating and the company as for the books, the distinction is unlikely to offer much comfort.|What does the writer imply?|The council's wording hides a real loss.|Most pensioners enjoy reading online.|The library building was too cold.|The new service will suit everyone.
Few inventions have been declared dead as often as the printed book. Sales of e-books did rise sharply at first, but they soon levelled off, and it is now the electronic readers that gather dust in drawers.|What happened to e-books?|Their early growth did not last.|They replaced printed books.|They were never popular.|Their sales are now rising sharply.`,
    c2: `To call the novel flawed is to miss the point, rather as one might miss the point of a ruin by listing the stones that have fallen. Its gaps are where the reader is meant to stand.|What does the writer think of the novel's gaps?|They are essential to how it works.|They show the author's carelessness.|They should be filled in by an editor.|They make the book impossible to read.
The biographer is scrupulous to a fault. No laundry bill goes unrecorded, no dinner guest unnamed, and by page six hundred one knows everything about the great man except why anyone should have thought him great.|What is the main criticism of the biography?|It offers detail without insight.|It contains many factual errors.|It is too admiring of its subject.|It leaves out his private life.
Nostalgia is usually dismissed as a harmless indulgence. But a longing for a past that never existed can be put to work, and those who promise to restore it seldom feel obliged to say whose past they have in mind.|What does the writer warn about?|Nostalgia can be used to manipulate people.|People forget the past too easily.|Nostalgia is a waste of time.|History is no longer taught properly.
The committee's report is a masterpiece of its kind. It regrets without apologising, recommends without requiring, and concludes, after two hundred pages, that further study is needed.|What is the tone of the passage?|Ironic|Admiring|Apologetic|Neutral
It would be unfair to say that the reforms achieved nothing. They generated a great many consultants, several handsome logos, and a vocabulary in which failure could be described at length without ever being named.|What does the writer really think of the reforms?|They were a failure.|They were a modest success.|They were unfairly criticised.|They needed more consultants.`,
  },
};
for (const k in PT) for (const lv in PT[k]) PT[k][lv] = PT[k][lv].split('\n').map(r => r.split('|'));
if (typeof module !== 'undefined') module.exports = { PT };
