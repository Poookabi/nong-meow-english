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
    a1: `Hello. My name is Anna. I'm from Canada.|Where is Anna from?|Canada|China|England|Australia
It's half past seven. Let's have breakfast.|What time is it?|7:30|7:00|6:30|8:30
The red bag is ten dollars, and the blue bag is fifteen dollars.|How much is the blue bag?|15 dollars|10 dollars|50 dollars|5 dollars
I have one brother and two sisters.|How many sisters does the speaker have?|Two|One|Three|None
My father is a doctor. He works in a big hospital.|What is the father's job?|A doctor|A teacher|A police officer|A cook
It's raining today. Please take your umbrella.|What should you take?|An umbrella|A hat|A coat|A bottle of water`,
    a2: `Excuse me, the library is next to the bank, opposite the post office.|Where is the library?|Next to the bank|Next to the post office|Opposite the bank|Behind the post office
I usually drive to work, but yesterday my car broke down, so I took the train.|How did the speaker get to work yesterday?|By train|By car|By bus|On foot
The film starts at eight, but let's meet at quarter past seven to get something to eat.|What time will they meet?|7:15|8:00|6:45|7:45
Last summer we went to Italy. The food was great, but it rained almost every day.|What was bad about the trip?|The weather|The food|The hotel|The people
Can you buy some milk and eggs on your way home? We don't need any bread.|What does the listener need to buy?|Milk and eggs|Milk and bread|Eggs and bread|Milk, eggs and bread
I'm sorry, Doctor Lee isn't free on Tuesday. Is Thursday morning okay for you?|When is Doctor Lee free?|Thursday morning|Thursday afternoon|Tuesday morning|Wednesday`,
    b1: `I was going to study medicine, but after working in a school one summer, I realised that teaching was what I really wanted to do.|What does the speaker want to do now?|Teach|Become a doctor|Find a summer job|Study abroad
The flat is a bit small, and the kitchen is quite old. Still, it's close to my office and the rent is low, so I've decided to take it.|What has the speaker decided to do?|Rent the flat|Look for a bigger flat|Ask for a lower rent|Repair the kitchen first
Attention, please. The swimming pool will close one hour earlier than usual today because of cleaning. The gym will stay open until ten as normal.|What is different today?|The pool will close earlier.|The gym will close earlier.|The pool is closed all day.|The gym will open later.
I've had this headache for three days now. I've tried taking tablets, but they haven't helped, so I think I should see someone about it.|What will the speaker probably do next?|See a doctor|Take more tablets|Get some rest|Go to work as usual
If you order before noon, we'll deliver it the same day. Anything ordered after that will arrive the following morning.|If you order at 2 p.m., when will it arrive?|The next morning|The same evening|The next afternoon|In two days
Tom said he'd be here by six, but it's nearly seven and he isn't answering his phone. It's not like him at all.|How does the speaker feel?|Worried|Pleased|Bored|Relieved`,
    b2: `I can't say I was blown away by the restaurant. The service was friendly enough, but for what we paid, I expected the food to be far more interesting.|What does the speaker think of the restaurant?|The food was not worth the price.|The service was terrible.|Everything was impressive.|It was surprisingly cheap.
We were about to sign the contract when our lawyer spotted a problem with the delivery dates. It's frustrating, but I'm glad she caught it when she did.|What happened?|A problem was found before they signed.|A problem was found after they signed.|The lawyer arrived late.|The goods were delivered late.
People assume that working from home means more free time. In my case, I've saved two hours of travelling, only to fill them with extra meetings.|What is the speaker's point?|They have not gained any free time.|They are happy to have more free time.|They want to go back to the office.|They have fewer meetings than before.
The museum was supposed to reopen in March, but the work has taken longer than planned. They're now hoping to have it ready in time for the summer holidays.|What is the situation at the museum now?|The work is not finished yet.|It has been open since March.|It has closed for good.|It opens only in summer.
I'd have taken the job if they had let me start in September. As it turned out, they needed someone straight away, so we had to leave it there.|Why didn't the speaker take the job?|They couldn't start straight away.|The pay was too low.|The company kept them waiting too long.|They didn't like the company.
Sales went up by nearly a fifth last year. Before we celebrate, though, remember that most of that came from a single customer, and they've just told us they're leaving.|What is the speaker warning about?|Sales may fall.|Sales fell last year.|There are too many customers.|The celebration will cost too much.`,
    c1: `It's not that I disagree with the proposal in principle. What worries me is that nobody has explained who will be responsible if the whole thing goes wrong.|What is the speaker worried about?|It is unclear who will be responsible.|The idea behind the proposal is wrong.|The cost is too high.|Nobody agrees with the proposal.
The author sets out to challenge our assumptions about ageing, and for the first hundred pages she does so brilliantly. After that, sadly, she mostly repeats herself.|What does the speaker say about the book?|It starts well but becomes repetitive.|It starts slowly but ends well.|It is brilliant from start to finish.|It is too short.
You'd think that adding more roads would ease the traffic. In practice, it tends to attract more drivers, and within a few years you're back where you started.|What does the speaker say about building more roads?|It does not help in the long run.|It solves traffic problems for good.|It makes fewer people drive.|It takes years to have any effect.
I'd hardly call it a failure. We may not have hit our target, but we learned more in those six months than in the previous five years.|How does the speaker see the project?|It was worthwhile despite missing its target.|It was a complete failure.|It did better than expected.|It took far too long.
Had the warning been taken seriously, the damage would have been limited. Instead, the report sat on someone's desk for the best part of a month.|What happened to the warning?|It was ignored for almost a month.|It was dealt with immediately.|Nobody ever gave one.|It arrived after the damage was done.
The study has been widely quoted, which is unfortunate, because it was based on only twenty people, all of whom had volunteered after seeing an advertisement.|What problem does the speaker see in the study?|The people studied were not a reliable sample.|Nobody has quoted it.|It used too many people.|The advertising cost too much.`,
    c2: `He's nothing if not consistent. Every year he promises to retire, and every year we go through the motions of organising a farewell that nobody quite believes in.|What does the speaker mean?|He probably won't retire.|He will definitely retire this year.|The farewell parties are great fun.|He doesn't want a farewell party.
Far be it from me to question the committee's wisdom, but one does wonder how a bridge to an island with eleven residents came to be a national priority.|What is the speaker's tone?|Ironic about a project that makes little sense|Sincerely admiring of the committee|Supportive of building the bridge|Neutral, simply reporting the facts
The reforms were not so much abandoned as quietly allowed to wither, with each successive minister paying lip service to them while diverting the funds elsewhere.|What happened to the reforms?|They were left to fade away.|They were openly cancelled.|They succeeded as planned.|They were given more money.
For all its technical polish, the performance left me cold. It was rather like being shown around an immaculate house in which nobody had ever lived.|How did the speaker feel about the performance?|It was skilful but lifeless.|It was full of mistakes.|It was warm and moving.|The house on stage was the best part.
To describe the minister's answer as evasive would be generous. He managed to speak for ten minutes without once troubling himself with the question.|What is the speaker's point?|The minister did not answer the question.|The minister gave a complete answer.|The minister spoke too briefly.|The minister is a generous person.
The merger makes sense on paper, and I'd be the first to admit it. But then, so did the last one, and we're still picking up the pieces.|What does the speaker think of the merger?|Wary, because the last one went badly|Confident, because the last one went well|Unable to see any advantage in it|Eager for it to happen at once`,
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
// คำแปลไทยของทุกข้อ เรียงตรงกับ PT: v g = คำแปลประโยคที่เติมคำแล้ว / l r = บทพูดหรือเนื้อเรื่อง|คำถาม|ตัวเลือกตามลำดับเดิม
const PT_TH = {
  v: {
    a1: `ฉันหิวน้ำ ขอน้ำหน่อยได้ไหม
พี่สาวหรือน้องสาวของแม่คือป้าหรือน้าของฉัน
เรานอนในห้องนอน
คำตรงข้ามของ "ใหญ่" คือ "เล็ก"
วันจันทร์ วันอังคาร วันพุธ วันพฤหัสบดี
อากาศหนาว ใส่เสื้อโค้ตด้วย
เธอทำงานในร้านอาหาร เธอเป็นพนักงานเสิร์ฟ
ฉันฟังเพลงบนรถเมล์`,
    a2: `ขอยืมปากกาหน่อยได้ไหม พรุ่งนี้จะคืนให้
รถเมล์เต็ม เราเลยต้องรอคันต่อไป
พี่น้องผู้ชายสามคนเลยหรือ ครอบครัวใหญ่จัง มีพี่น้องผู้หญิงด้วยไหม
เขามาสายเพราะตกรถไฟ
ซุปนี้ร้อนเกินไป ลวกปากฉันเลย
เราจะจัดงานเลี้ยงวันเสาร์ คุณมาได้ไหม
ฉันต้องไปธนาคารเพื่อถอนเงิน
เลี้ยวซ้ายที่สัญญาณไฟจราจร`,
    b1: `ฉันกำลังพยายามลดน้ำหนักก่อนถึงหน้าร้อน
การประชุมถูกยกเลิกเพราะหัวหน้าป่วย
เธอมีประสบการณ์สอนเด็กเล็กมามาก
ช่วยแนะนำหน่อยได้ไหมว่าควรใส่ชุดอะไร
ตอนนี้ฉันยังซื้อรถใหม่ไม่ไหว มันแพงเกินไป
หมอเขียนใบสั่งยาให้ฉัน
เขาดูแข็งแรงขึ้นมากตั้งแต่เลิกบุหรี่
ช่วยเตือนฉันให้ล็อกประตูด้วย`,
    b2: `บริษัทเริ่มใช้นโยบายใหม่เรื่องการทำงานที่บ้าน
คณะลูกขุนใช้เวลาสองชั่วโมงกว่าจะตัดสินว่าเขาผิดฐานฆาตกรรม
เธอเข้าใจไวยากรณ์ฝรั่งเศสอย่างดีเยี่ยม
ราคาสูงขึ้นอย่างต่อเนื่องตลอดสิบปีที่ผ่านมา
ฉันเหนื่อยมากจนเผลอหลับระหว่างฟังบรรยาย
คำอธิบายของเขาฟังไม่สมเหตุสมผล
รายงานสองฉบับนี้ต่างกันในประเด็นสำคัญข้อหนึ่ง
การทำงานกลางคืนเริ่มส่งผลเสียต่อสุขภาพของเขา`,
    c1: `ผลที่ออกมาน่าผิดหวัง พูดแบบเบาที่สุดแล้วนะ
ค้างคาวไม่ได้ตาบอด ตรงข้ามกับที่คนส่วนใหญ่เชื่อ
รัฐบาลถูกกดดันให้แก้กฎหมาย
หลักฐานใหม่ทำให้เรื่องที่เขาเล่าน่าสงสัย
เขาความจำแม่นเหมือนภาพถ่าย ไม่เคยลืมหน้าใคร
การเจรจาล้มลงหลังคุยกันแค่สองชั่วโมง
ฉันต้องใช้เวลาตรวจสัญญาอย่างละเอียดก่อนเซ็น
โรงงานจำต้องปิด ทำให้คนตกงาน 300 คน`,
    c2: `คำพูดของเขาอ้อมค้อมจนไม่มีใครรู้ว่าจริง ๆ แล้วหมายถึงอะไร
เรื่องอื้อฉาวทำให้ชื่อเสียงที่เคยไร้ที่ติของรัฐมนตรีมัวหมอง
เธอไม่สนใจกฎอย่างโจ่งแจ้ง
พวกเขาพยายามกลบเกลื่อนปัญหาแทนที่จะแก้ไข
สุนทรพจน์นั้นเป็นการโจมตีคู่แข่งแบบแทบไม่ปิดบัง
ธรรมเนียมเก่านี้แทบไม่มีใครปฏิบัติแล้ว
พอเขาร้องเรียน ก็แทบไม่มีใครสนใจ
นักวิจารณ์สับหนังเรื่องนี้เละ เรียกว่าแย่ที่สุดในรอบสิบปี`,
  },
  g: {
    a1: `เธอเป็นครู
ฉันดื่มกาแฟทุกเช้า
ในบ้านมีแมวสองตัว
วันเกิดคุณคือเมื่อไร
เขาไม่ชอบนม
นี่คือหนังสือของฉัน
พวกเขามาจากญี่ปุ่น
คุณชอบพิซซ่าไหม
ฉันว่ายน้ำเก่งมาก
แมวนอนอยู่ใต้โต๊ะ
มีส้มหนึ่งลูกอยู่บนจาน
เธอมีพี่น้องผู้ชายสองคน`,
    a2: `สุดสัปดาห์ที่แล้วเราไปทะเล
กระเป๋าใบนี้ถูกกว่าใบนั้น
พรุ่งนี้ฉันจะไปเยี่ยมป้า
น้ำตาลไม่ดีต่อคุณ คุณไม่ควรกินเยอะขนาดนี้
เธอกำลังทำอาหารอยู่ตอนที่ฉันกลับถึงบ้าน
คุณดื่มน้ำวันละเท่าไร
เธอเป็นผู้หญิงที่สูงที่สุดในห้อง
ฉันคิดว่าคืนนี้ฝนจะตก
ในตู้เย็นไม่มีไข่เลย
เขายังทำการบ้านไม่เสร็จ
วันเกิดฉันอยู่ในเดือนกรกฎาคม
คุณเคยไปลอนดอนไหม`,
    b1: `ฉันอยู่ที่นี่มาตั้งแต่ปี 2019
ถ้าพรุ่งนี้ฝนตก เราจะอยู่บ้าน
สะพานนี้สร้างขึ้นในปี 1995
เธอถามฉันว่าฉันอยู่ที่ไหน
เขาชินกับการตื่นเช้าแล้ว
ผู้ชายที่อยู่บ้านข้าง ๆ เป็นหมอ
ฉันอยากมีเวลาอ่านหนังสือมากกว่านี้
คุณต้องสวมหมวกกันน็อก เป็นกฎหมาย
นี่เป็นหนังที่น่าเบื่อที่สุดเท่าที่ฉันเคยดูมา
การบ้านต้องเสร็จภายในวันจันทร์
ฉันสนใจเรียนทำอาหาร
เขาบอกฉันว่าอย่าแตะสายไฟ`,
    b2: `ถ้าตอนนั้นฉันตั้งใจเรียนกว่านี้ ฉันคงสอบผ่านไปแล้ว
แม้ฝนจะตกหนัก การแข่งขันก็ยังดำเนินต่อไป
ตอนที่เราไปถึง หนังก็เริ่มไปแล้ว
ฉันอยากให้คุณไม่บอกเรื่องนี้กับใคร
เธอปฏิเสธว่าไม่ได้เอาเงินไป
ยิ่งฝึกมาก คุณก็จะยิ่งเก่งขึ้น
คุณน่าจะบอกฉันเร็วกว่านี้ ตอนนี้สายไปแล้ว
ถึงเวลาที่เราควรกลับบ้านได้แล้ว
เขาพูดเบามากจนฉันแทบไม่ได้ยิน
บ้านที่หลังคาเสียหายหลังนั้นขายไปแล้ว
ว่ากันว่าเธอเป็นผู้หญิงที่รวยที่สุดในประเทศ
พรุ่งนี้ฉันจะเอารถไปให้ช่างซ่อม`,
    c1: `ฉันไม่เคยเห็นพระอาทิตย์ตกที่สวยขนาดนี้มาก่อนเลย
ถ้าฉันรู้ว่ารถติด ฉันคงออกมาเร็วกว่านี้
พอถึงมิถุนายนปีหน้า เธอจะทำงานที่นี่ครบสิบปี
พอทำรายงานเสร็จแล้ว เขาก็กลับบ้านเร็ว
ผู้มาเยือนทุกคนจำเป็นต้องติดบัตร
พอกลับถึงบ้าน ฉันถึงได้รู้ว่ากระเป๋าสตางค์หายไป
เธอยอมลาออกดีกว่าต้องขอให้เขาช่วย
เขาถูกบังคับให้รอสองชั่วโมง
สิ่งที่ทำให้ฉันแปลกใจที่สุดคือเธอใจเย็นมาก
ถ้าไม่ได้คุณช่วย ฉันคงล้มเหลวไปแล้ว
แม้ฉันจะชื่นชมเธอมาก แต่เรื่องนี้ฉันเห็นด้วยไม่ได้
เธอไม่พอใจที่ถูกปฏิบัติเหมือนเด็ก`,
    c2: `ถ้าไม่มีเงินเดือนของเธอ พวกเขาคงไร้บ้าน
พายุรุนแรงมากจนทุกเที่ยวบินถูกยกเลิก
ไม่ว่าจะพยายามแค่ไหน เขาก็เปิดขวดโหลไม่ได้
เขาคงไม่ได้ฟังอยู่ ไม่อย่างนั้นคงรู้คำตอบ
เธอซ่อนจดหมายไว้ด้วยกลัวว่าเขาจะเจอ
ไม่ว่าอะไรจะเกิดขึ้น เราจะทำโครงการนี้ให้เสร็จ
เรานั่งลงได้ไม่ทันไร ไฟก็ดับ
เขาเป็นนักแสดงมากกว่าจะเป็นครู
เป็นที่เข้าใจกันว่ารัฐมนตรีลาออกก่อนที่เรื่องอื้อฉาวจะแดงขึ้นมา
ฉันไม่ได้อยากวิจารณ์หรอกนะ แต่นี่มันเละเทะมาก
ถ้าจำเป็น เราทำงานช่วงสุดสัปดาห์ก็ได้
เขาไม่เคยคิดเลยว่าการตัดสินใจนั้นจะเปลี่ยนชีวิตเขา`,
  },
  l: {
    a1: `สวัสดี ฉันชื่อแอนนา ฉันมาจากแคนาดา|แอนนามาจากที่ไหน|แคนาดา|จีน|อังกฤษ|ออสเตรเลีย
เจ็ดโมงครึ่งแล้ว ไปกินข้าวเช้ากัน|ตอนนี้กี่โมง|7:30 น.|7:00 น.|6:30 น.|8:30 น.
กระเป๋าสีแดงสิบดอลลาร์ ส่วนกระเป๋าสีน้ำเงินสิบห้าดอลลาร์|กระเป๋าสีน้ำเงินราคาเท่าไร|15 ดอลลาร์|10 ดอลลาร์|50 ดอลลาร์|5 ดอลลาร์
ฉันมีพี่น้องผู้ชายหนึ่งคนและพี่น้องผู้หญิงสองคน|ผู้พูดมีพี่น้องผู้หญิงกี่คน|สองคน|หนึ่งคน|สามคน|ไม่มีเลย
พ่อฉันเป็นหมอ พ่อทำงานในโรงพยาบาลใหญ่|พ่อของผู้พูดทำงานอะไร|หมอ|ครู|ตำรวจ|พ่อครัว
วันนี้ฝนตก เอาร่มไปด้วยนะ|ผู้พูดบอกให้เอาอะไรไป|ร่ม|หมวก|เสื้อกันหนาว|ขวดน้ำ`,
    a2: `ขอโทษนะ ห้องสมุดอยู่ติดกับธนาคาร ตรงข้ามไปรษณีย์|ห้องสมุดอยู่ตรงไหน|ติดกับธนาคาร|ติดกับไปรษณีย์|ตรงข้ามธนาคาร|หลังไปรษณีย์
ปกติฉันขับรถไปทำงาน แต่เมื่อวานรถเสีย เลยนั่งรถไฟไป|เมื่อวานผู้พูดไปทำงานอย่างไร|นั่งรถไฟ|ขับรถ|นั่งรถเมล์|เดิน
หนังเริ่มสองทุ่ม แต่มาเจอกันตอนหนึ่งทุ่มสิบห้าเถอะ จะได้หาอะไรกินก่อน|นัดเจอกันกี่โมง|7:15 น.|8:00 น.|6:45 น.|7:45 น.
หน้าร้อนที่แล้วเราไปอิตาลี อาหารอร่อยมาก แต่ฝนตกแทบทุกวัน|อะไรที่ไม่ดีในทริปนี้|อากาศ|อาหาร|โรงแรม|ผู้คน
ขากลับบ้านช่วยซื้อนมกับไข่ให้หน่อยได้ไหม ขนมปังไม่ต้อง|ต้องซื้ออะไรบ้าง|นมกับไข่|นมกับขนมปัง|ไข่กับขนมปัง|นม ไข่ และขนมปัง
ขอโทษด้วย หมอลีไม่ว่างวันอังคาร เช้าวันพฤหัสบดีสะดวกไหม|หมอลีว่างเมื่อไร|เช้าวันพฤหัสบดี|บ่ายวันพฤหัสบดี|เช้าวันอังคาร|วันพุธ`,
    b1: `เดิมฉันจะเรียนหมอ แต่พอได้ทำงานในโรงเรียนช่วงหน้าร้อนปีหนึ่ง ก็รู้ว่าสิ่งที่อยากทำจริง ๆ คือการสอน|สุดท้ายผู้พูดอยากทำอะไร|สอนหนังสือ|เป็นหมอ|ทำงานช่วงฤดูร้อน|เรียนต่อต่างประเทศ
ห้องค่อนข้างเล็กและครัวก็เก่าพอสมควร แต่อยู่ใกล้ที่ทำงานและค่าเช่าถูก ฉันเลยตัดสินใจเอาห้องนี้|ผู้พูดตัดสินใจอย่างไร|เช่าห้องนี้|หาห้องที่ใหญ่กว่า|ขอลดค่าเช่า|ซ่อมครัวก่อน
โปรดทราบ วันนี้สระว่ายน้ำจะปิดเร็วกว่าปกติหนึ่งชั่วโมงเพราะทำความสะอาด ส่วนยิมเปิดถึงสี่ทุ่มตามปกติ|วันนี้มีอะไรเปลี่ยน|สระว่ายน้ำปิดเร็วขึ้น|ยิมปิดเร็วขึ้น|สระว่ายน้ำปิดทั้งวัน|ยิมเปิดช้าลง
ฉันปวดหัวมาสามวันแล้ว ลองกินยาก็ไม่ดีขึ้น คิดว่าควรไปให้ใครสักคนตรวจดู|ผู้พูดน่าจะทำอะไรต่อ|ไปหาหมอ|กินยาเพิ่ม|นอนพัก|ไปทำงานตามปกติ
ถ้าสั่งก่อนเที่ยง เราจะส่งให้ในวันเดียวกัน ถ้าสั่งหลังจากนั้นจะได้ของเช้าวันถัดไป|ถ้าสั่งตอนบ่ายสอง จะได้ของเมื่อไร|เช้าวันรุ่งขึ้น|เย็นวันเดียวกัน|บ่ายวันรุ่งขึ้น|อีกสองวัน
ทอมบอกว่าจะมาถึงก่อนหกโมง แต่นี่เกือบเจ็ดโมงแล้ว โทรไปก็ไม่รับ ปกติเขาไม่เป็นแบบนี้เลย|ผู้พูดรู้สึกอย่างไร|เป็นห่วง|ดีใจ|เบื่อ|โล่งใจ`,
    b2: `จะบอกว่าประทับใจร้านนี้มากก็คงไม่ใช่ บริการก็เป็นมิตรดี แต่ราคาขนาดนี้ ฉันคาดว่าอาหารจะน่าสนใจกว่านี้มาก|ผู้พูดคิดอย่างไรกับร้านนี้|อาหารไม่คุ้มราคา|บริการแย่มาก|ประทับใจทุกอย่าง|ราคาถูกเกินคาด
เรากำลังจะเซ็นสัญญาอยู่แล้ว ทนายก็เจอปัญหาเรื่องวันส่งของ น่าหงุดหงิดนะ แต่ก็ดีใจที่เธอเจอทันเวลา|เกิดอะไรขึ้น|พบปัญหาก่อนเซ็นสัญญา|พบปัญหาหลังเซ็นสัญญา|ทนายมาสาย|ของมาส่งไม่ทัน
คนมักคิดว่าทำงานที่บ้านแล้วจะมีเวลาว่างมากขึ้น แต่สำหรับฉัน ประหยัดเวลาเดินทางได้สองชั่วโมง ก็ต้องเอาไปประชุมเพิ่มจนหมด|ผู้พูดต้องการบอกอะไร|ไม่ได้มีเวลาว่างเพิ่มขึ้น|ดีใจที่มีเวลาว่างมากขึ้น|อยากกลับไปทำที่ออฟฟิศ|ประชุมน้อยลงกว่าเดิม
พิพิธภัณฑ์ควรจะเปิดอีกครั้งในเดือนมีนาคม แต่งานใช้เวลานานกว่าที่วางแผน ตอนนี้หวังว่าจะเสร็จทันช่วงปิดเทอมหน้าร้อน|ตอนนี้พิพิธภัณฑ์เป็นอย่างไร|ยังปรับปรุงไม่เสร็จ|เปิดตั้งแต่มีนาคมแล้ว|ปิดถาวร|เปิดเฉพาะฤดูร้อน
ฉันคงรับงานนั้นไปแล้วถ้าเขาให้เริ่มเดือนกันยายน แต่กลายเป็นว่าเขาต้องการคนทันที เลยต้องจบกันแค่นั้น|ทำไมผู้พูดไม่ได้ทำงานนี้|เริ่มงานทันทีไม่ได้|เงินเดือนน้อยเกินไป|บริษัทให้รอนานเกินไป|ไม่ชอบบริษัท
ปีที่แล้วยอดขายเพิ่มขึ้นเกือบหนึ่งในห้า แต่ก่อนจะฉลอง อย่าลืมว่าส่วนใหญ่มาจากลูกค้ารายเดียว และเขาเพิ่งบอกว่าจะเลิกซื้อกับเรา|ผู้พูดเตือนเรื่องอะไร|ยอดขายอาจลดลง|ปีที่แล้วยอดขายตก|มีลูกค้ามากเกินไป|งานฉลองแพงเกินไป`,
    c1: `ไม่ใช่ว่าฉันไม่เห็นด้วยกับหลักการของข้อเสนอ ที่กังวลคือยังไม่มีใครอธิบายว่าถ้าเรื่องทั้งหมดผิดพลาด ใครจะรับผิดชอบ|ผู้พูดกังวลเรื่องอะไร|ไม่ชัดว่าใครรับผิดชอบ|หลักการของข้อเสนอผิด|ค่าใช้จ่ายสูงเกินไป|ไม่มีใครเห็นด้วยเลย
ผู้เขียนตั้งใจท้าทายความเชื่อเดิมของเราเรื่องความชรา และทำได้ยอดเยี่ยมในร้อยหน้าแรก น่าเสียดายที่หลังจากนั้นส่วนใหญ่เป็นการพูดซ้ำ|ผู้พูดวิจารณ์หนังสืออย่างไร|เริ่มดีแต่ช่วงหลังซ้ำซาก|เริ่มช้าแต่ตอนจบดีมาก|ยอดเยี่ยมทั้งเล่ม|สั้นเกินไป
เราอาจคิดว่าสร้างถนนเพิ่มแล้วรถจะติดน้อยลง แต่ในความเป็นจริงมักดึงให้คนขับรถมากขึ้น ไม่กี่ปีก็กลับไปเหมือนเดิม|ผู้พูดบอกว่าการสร้างถนนเพิ่มเป็นอย่างไร|ไม่ช่วยในระยะยาว|ลดรถติดได้ถาวร|ทำให้คนขับรถน้อยลง|ต้องรอหลายปีจึงจะได้ผล
ฉันไม่เรียกว่าล้มเหลวหรอก เราอาจไปไม่ถึงเป้า แต่หกเดือนนั้นเราได้เรียนรู้มากกว่าห้าปีก่อนหน้ารวมกัน|ผู้พูดมองโครงการนี้อย่างไร|คุ้มค่าแม้ไม่ถึงเป้า|ล้มเหลวโดยสิ้นเชิง|สำเร็จเกินเป้า|ใช้เวลานานเกินไป
ถ้ามีคนใส่ใจคำเตือนนั้น ความเสียหายคงไม่มาก แต่รายงานกลับถูกวางทิ้งไว้บนโต๊ะใครสักคนเกือบทั้งเดือน|เกิดอะไรขึ้นกับคำเตือน|ถูกปล่อยทิ้งไว้เกือบเดือน|ถูกจัดการทันที|ไม่เคยมีใครเตือน|ส่งมาหลังเกิดเหตุแล้ว
งานวิจัยนี้ถูกอ้างถึงอย่างกว้างขวาง ซึ่งน่าเสียดาย เพราะศึกษาจากคนแค่ยี่สิบคน และทุกคนอาสาเข้ามาหลังเห็นโฆษณา|ผู้พูดเห็นว่างานวิจัยมีปัญหาอะไร|กลุ่มตัวอย่างไม่น่าเชื่อถือ|ไม่มีใครนำไปอ้างอิง|ใช้คนมากเกินไป|ค่าโฆษณาแพงเกินไป`,
    c2: `เขาเป็นคนเสมอต้นเสมอปลายจริง ๆ ทุกปีเขาสัญญาว่าจะเกษียณ และทุกปีเราก็จัดงานอำลาไปตามพิธี ทั้งที่ไม่มีใครเชื่อสักเท่าไร|ผู้พูดหมายความว่าอย่างไร|เขาคงไม่เกษียณจริง|ปีนี้เขาเกษียณแน่นอน|งานเลี้ยงอำลาสนุกมาก|เขาไม่อยากให้จัดงานอำลา
ฉันไม่บังอาจสงสัยในสติปัญญาของคณะกรรมการหรอก แต่ก็อดคิดไม่ได้ว่าสะพานไปเกาะที่มีคนอยู่สิบเอ็ดคนกลายเป็นเรื่องเร่งด่วนระดับชาติได้อย่างไร|ผู้พูดมีน้ำเสียงอย่างไร|ประชดว่าโครงการไม่สมเหตุผล|ชื่นชมคณะกรรมการจากใจ|สนับสนุนให้สร้างสะพาน|รายงานข้อมูลอย่างเป็นกลาง
การปฏิรูปไม่ได้ถูกยกเลิก แต่ถูกปล่อยให้เฉาไปเงียบ ๆ รัฐมนตรีแต่ละคนที่เข้ามาก็แค่พูดสนับสนุนแต่ปาก แล้วโยกงบไปใช้ที่อื่น|เกิดอะไรขึ้นกับการปฏิรูป|ถูกปล่อยให้เงียบหายไป|ถูกประกาศยกเลิกชัดเจน|สำเร็จตามแผน|ได้งบประมาณเพิ่ม
แม้ฝีมือจะขัดเกลามาอย่างดี แต่การแสดงนี้ไม่ทำให้ฉันรู้สึกอะไรเลย เหมือนถูกพาชมบ้านที่สะอาดไร้ที่ติแต่ไม่เคยมีใครอยู่|ผู้พูดรู้สึกกับการแสดงอย่างไร|ฝีมือดีแต่ไร้ชีวิตชีวา|ผิดพลาดหลายจุด|อบอุ่นและน่าประทับใจ|ชอบฉากบ้านมากที่สุด
จะบอกว่าคำตอบของรัฐมนตรีเลี่ยงคำถามก็ยังถือว่าใจดีเกินไป เขาพูดได้สิบนาทีโดยไม่แตะคำถามเลยสักครั้ง|ผู้พูดต้องการบอกอะไร|รัฐมนตรีไม่ตอบคำถามเลย|รัฐมนตรีตอบได้ครบถ้วน|รัฐมนตรีพูดสั้นเกินไป|รัฐมนตรีเป็นคนใจกว้าง
การควบรวมนี้ดูสมเหตุสมผลบนกระดาษ ฉันยอมรับเป็นคนแรกเลย แต่ครั้งก่อนก็ดูดีแบบนี้ และเรายังตามแก้ปัญหากันอยู่|ผู้พูดคิดอย่างไรกับการควบรวมครั้งนี้|ระแวงเพราะครั้งก่อนล้มเหลว|มั่นใจเพราะครั้งก่อนสำเร็จ|ไม่เห็นข้อดีเลยสักข้อ|อยากให้รีบทำทันที`,
  },
  r: {
    a1: `สวัสดี ฉันชื่อเบน อายุสิบขวบ ฉันมีหมาหนึ่งตัวชื่อแม็กซ์ แม็กซ์สีดำสลับขาว|แม็กซ์คืออะไร|หมา|เด็กผู้ชาย|แมว|เพื่อนที่โรงเรียน
คาเฟ่เปิดวันจันทร์ถึงศุกร์ 8 โมงเช้าถึง 5 โมงเย็น ปิดวันเสาร์และอาทิตย์|ไปคาเฟ่ได้เมื่อไร|วันพุธ 10 โมงเช้า|วันอาทิตย์ 10 โมงเช้า|วันศุกร์ 6 โมงเย็น|วันจันทร์ 7 โมงเช้า
ถึงแม่ หนูอยู่ที่ทะเล อากาศร้อนและแดดดี หนูว่ายน้ำทุกวัน รักแม่ เคต|เคตอยู่ที่ไหน|ที่ทะเล|ที่บ้าน|ที่โรงเรียน|ที่สระว่ายน้ำ
แซมตื่นหกโมง กินข้าวเช้าแล้วเดินไปโรงเรียน เขากลับบ้านสี่โมงเย็น|แซมไปโรงเรียนอย่างไร|เดิน|นั่งรถเมล์|นั่งรถยนต์|ปั่นจักรยาน
ขายโต๊ะเล็กสีขาวหนึ่งตัวกับเก้าอี้สองตัว ราคา 30 ดอลลาร์ โทรหาลิซ่าหลัง 6 โมงเย็น|ลิซ่าขายอะไร|เฟอร์นิเจอร์|บ้าน|เสื้อผ้าสีขาว|โทรศัพท์`,
    a2: `สวัสดีโจ ขอโทษนะ คืนนี้ฉันไปกินข้าวเย็นไม่ได้ ลูกสาวฉันป่วย ต้องอยู่กับลูก เจอกันสัปดาห์หน้าแทนได้ไหม มีอา|ทำไมมีอามาไม่ได้|เธอต้องดูแลลูก|เธอป่วย|เธอต้องทำงานดึกคืนนี้|เธอลืมนัดกินข้าว
กรุณาอย่าให้ขนมปังเป็ด เพราะทำให้เป็ดป่วย ซื้ออาหารเป็ดได้ที่ร้านในสวนราคาหนึ่งดอลลาร์|ป้ายบอกว่าอะไร|ให้อาหารสำหรับเป็ดได้|ห้ามให้อาหารเป็ดเด็ดขาด|ร้านในสวนขายขนมปังสำหรับเป็ด|เป็ดมีไว้ขาย
เราพักที่โรงแรมสตาร์สามคืน ห้องเล็กแต่สะอาดมาก พนักงานช่วยเหลือเราดี ปัญหาเดียวคือเสียงดังจากถนน|ผู้เขียนไม่ชอบอะไร|เสียงดัง|พนักงาน|ราคา|ห้องสกปรก
นีน่าเริ่มเรียนเปียโนตอนห้าขวบ และเลิกตอนอายุสิบสอง แต่ปีที่แล้วเธอกลับมาเริ่มใหม่ ตอนนี้เธอเล่นทุกเย็น|ข้อใดถูกเกี่ยวกับนีน่า|ตอนนี้เธอเล่นเปียโน|เธอไม่เคยหยุดเล่นเลย|เธอเล่นเปียโนครั้งแรกปีที่แล้ว|เธอเลิกเล่นปีที่แล้ว
รถเมล์ไปสนามบินออกทุก 30 นาทีตั้งแต่ตีห้า ใช้เวลาเดินทางราวหนึ่งชั่วโมง ซื้อตั๋วจากเครื่อง ไม่ใช่จากคนขับ|ผู้โดยสารควรทำอะไร|ใช้เครื่องขายตั๋ว|จ่ายเงินให้คนขับ|จองล่วงหน้าหนึ่งชั่วโมง|รอที่สนามบิน`,
    b1: `ฉันเคยคิดว่าการวิ่งน่าเบื่อ จนเพื่อนชวนให้เข้าชมรมของเธอ แล้วทุกอย่างก็เปลี่ยนไป ฉันยังไม่ชอบสิบนาทีแรก แต่การได้คุยกับคนอื่นทำให้ไปต่อได้ และหลังวิ่งก็รู้สึกดีเสมอ|อะไรช่วยให้ผู้เขียนวิ่งต่อไปได้|การได้คุยกับคนอื่น|สิบนาทีแรก|การชนะการแข่งขัน|การวิ่งคนเดียว
ขอบคุณสำหรับคำสั่งซื้อ น่าเสียดายที่แจ็กเก็ตสีน้ำเงินหมด เราส่งแบบเดียวกันสีเขียวให้ได้ หรือจะคืนเงินก็ได้ กรุณาแจ้งว่าต้องการแบบไหนภายในวันศุกร์|ลูกค้าต้องทำอะไร|เลือกหนึ่งในสองทาง|ส่งแจ็กเก็ตคืน|จ่ายเงินเพิ่ม|รอแจ็กเก็ตสีน้ำเงิน
แม้เมืองนี้จะมีชื่อเรื่องเทศกาลหน้าร้อน แต่คนท้องถิ่นบอกว่าช่วงที่น่าเที่ยวที่สุดคือฤดูใบไม้ร่วง เพราะคนไม่เยอะ โรงแรมถูกลง และป่าเปลี่ยนเป็นสีแดงและทอง|ทำไมคนท้องถิ่นแนะนำฤดูใบไม้ร่วง|เงียบกว่าและถูกกว่า|เทศกาลจัดช่วงนั้น|อากาศร้อนกว่า|มีโรงแรมเปิดมากกว่า
งานวิจัยในวัยรุ่น 2,000 คนพบว่าคนที่อ่านหนังสือเพื่อความเพลิดเพลินหลับดีกว่าคนที่เล่นเกมก่อนนอน แต่นักวิจัยบอกว่าสาเหตุอาจเป็นแสงจากหน้าจอ ไม่ใช่ตัวเกม|อะไรอาจเป็นสาเหตุของปัญหาการนอน|แสงจากหน้าจอ|เกมที่น่าตื่นเต้น|การอ่านหนังสือดึกเกินไป|การบ้านมากเกินไป
แดนกลัวการนั่งเครื่องบินมาตลอด พอน้องสาวแต่งงานที่ออสเตรเลีย เขาจึงไม่มีทางเลือก แต่เขากลับหลับเกือบตลอดเที่ยวบิน และตอนนี้กำลังวางแผนเที่ยวครั้งต่อไป|เที่ยวบินนั้นเปลี่ยนแดนอย่างไร|เขากลัวน้อยลง|เขากลัวมากขึ้น|เขาโกรธน้องสาว|เขาตัดสินใจอยู่บ้าน`,
    b2: `เมืองนี้นำสกูตเตอร์ไฟฟ้ามาใช้เป็นทางเลือกที่สะอาดกว่ารถยนต์ แต่ผลสำรวจชี้ว่าคนใช้ส่วนใหญ่ถ้าไม่มีสกูตเตอร์ก็คงเดินหรือนั่งรถเมล์ ผลต่อมลพิษจึงน้อยกว่าที่สัญญาไว้มาก|ทำไมผลต่อมลพิษจึงน้อย|คนใช้ส่วนใหญ่ไม่ได้ใช้แทนรถยนต์|สกูตเตอร์ไม่ได้ใช้ไฟฟ้าจริง|คนใช้สกูตเตอร์น้อยเกินไป|รถเมล์ในเมืองปล่อยมลพิษมากขึ้น
อีเมลของผู้จัดการสุภาพ แต่ใจความชัดเจน ถ้าครั้งนี้ทีมทำไม่ทันกำหนด จะไม่มีงบให้อีก ตอนมื้อเที่ยงไม่มีใครพูดถึง แต่ก็แทบไม่มีใครกินข้าวหมด|ทีมน่าจะรู้สึกอย่างไร|กังวล|ภูมิใจ|เบื่อ|โล่งใจ
พ่อแม่หลายคนกังวลว่าเด็กเรียนรู้จากหน้าจอได้น้อยกว่าจากหนังสือ แต่ผลวิจัยยังไม่ตรงกัน สิ่งที่ดูจะสำคัญที่สุดไม่ใช่อุปกรณ์ แต่คือมีผู้ใหญ่คุยกับเด็กเรื่องที่อ่านหรือไม่|ใจความสำคัญคืออะไร|การพูดคุยสำคัญกว่าอุปกรณ์|หน้าจอแย่กว่าหนังสือเสมอ|หนังสือควรแทนที่หน้าจอทั้งหมด|เด็กเรียนรู้ได้ดีที่สุดเมื่ออ่านคนเดียว
โรงละครเก่ารอดจากการถูกรื้อในนาทีสุดท้าย เมื่อนักธุรกิจหญิงในท้องถิ่นซื้อไว้ เธอไม่ยอมบอกราคา พูดติดตลกเพียงว่า "มากกว่าที่ควรจ่าย แต่น้อยกว่าคุณค่าของมัน"|เธอบอกเป็นนัยเรื่องราคาว่าอย่างไร|ราคาสูง แต่เธอไม่เสียใจ|ราคาต่ำจนเธอรู้สึกผิด|เป็นความผิดพลาดที่เธอเสียใจ|ไม่ยุติธรรมกับเจ้าของเดิม
การเรียนภาษาตอนโตมักถูกเปรียบกับการปีนเขา แต่นั่นทำให้เข้าใจผิด ภูเขามียอด ส่วนภาษานั้น คุณจะพบเพียงว่าวิวสวยขึ้นเรื่อย ๆ|ทำไมผู้เขียนไม่เห็นด้วยกับการเปรียบเทียบนี้|การเรียนภาษาไม่มีจุดสิ้นสุด|ภาษาง่ายกว่าการปีนเขา|ผู้ใหญ่ไม่มีทางพูดภาษาได้ดี|ภูเขาสวยกว่า`,
    c1: `ความนิยมของผลิตภัณฑ์ "ธรรมชาติ" ตั้งอยู่บนความเชื่อที่แทบไม่มีใครตรวจสอบ ว่าสิ่งที่มาจากธรรมชาติต้องดีต่อเรา แต่สารหนูก็มาจากธรรมชาติ พิษงูก็เช่นกัน ฉลากบอกแค่ว่ามาจากไหน ไม่ได้บอกว่าจะเกิดผลอะไร|จุดประสงค์ของผู้เขียนคืออะไร|ตั้งคำถามกับความเชื่อที่พบทั่วไป|โฆษณาผลิตภัณฑ์ธรรมชาติ|เตือนผู้อ่านเรื่องงู|อธิบายวิธีทำฉลาก
คนที่ค้านการทำงานสัปดาห์ละสี่วันมักคิดว่าเวลาน้อยลงแปลว่างานน้อยลง บริษัทที่ลองแล้วบอกว่าไม่จริง แต่ก็ควรสังเกตว่าบริษัทที่อาสาทดลองนั้นไม่ใช่บริษัททั่วไป|ผู้เขียนตั้งข้อสงวนเรื่องอะไร|บริษัทเหล่านั้นอาจไม่ใช่ตัวแทนที่ดี|ผลงานของบริษัทส่วนใหญ่ลดลง|คนที่วิจารณ์ยังไม่ได้อ่านรายงาน|สี่วันน้อยเกินไปสำหรับคนทำงานส่วนใหญ่
ความทรงจำไม่เหมือนภาพที่บันทึกไว้ แต่เหมือนเรื่องที่เราเล่าซ้ำ ทุกครั้งที่นึกถึงเหตุการณ์ เราสร้างมันขึ้นใหม่ โดยหยิบรายละเอียดจากบทสนทนาและรูปถ่ายภายหลังมาใส่ จนแยกไม่ออกว่าส่วนไหนเป็นของเดิม|ผู้เขียนกล่าวถึงความทรงจำว่าอย่างไร|มันเปลี่ยนไปทุกครั้งที่เรานึกถึง|มันแม่นยำถ้าเรามีรูปถ่าย|มันหายไปถ้าเราไม่เล่าให้ใครฟัง|มันถูกเก็บไว้เหมือนเทปบันทึก
สภายืนยันว่าห้องสมุดไม่ได้ปิด แค่ "ย้ายไปออนไลน์" แต่สำหรับคนวัยเกษียณที่มาเพราะความอบอุ่นและเพื่อนพอ ๆ กับมาเพราะหนังสือ ความต่างนี้คงช่วยปลอบใจได้ไม่มาก|ผู้เขียนบอกเป็นนัยว่าอะไร|ถ้อยคำของสภาปิดบังการสูญเสียที่เกิดขึ้นจริง|คนวัยเกษียณส่วนใหญ่ชอบอ่านออนไลน์|อาคารห้องสมุดหนาวเกินไป|บริการใหม่จะเหมาะกับทุกคน
มีสิ่งประดิษฐ์ไม่กี่อย่างที่ถูกประกาศว่าตายแล้วบ่อยเท่าหนังสือเล่ม ช่วงแรกยอดขายอีบุ๊กพุ่งขึ้นจริง แต่ไม่นานก็ทรงตัว และตอนนี้กลายเป็นเครื่องอ่านอิเล็กทรอนิกส์ที่นอนฝุ่นจับในลิ้นชัก|เกิดอะไรขึ้นกับอีบุ๊ก|การเติบโตช่วงแรกอยู่ได้ไม่นาน|มันเข้ามาแทนหนังสือเล่ม|มันไม่เคยเป็นที่นิยม|ตอนนี้ยอดขายกำลังพุ่งขึ้น`,
    c2: `การบอกว่านิยายเรื่องนี้มีข้อบกพร่องคือการมองไม่เห็นแก่นของมัน เหมือนมองซากโบราณสถานแล้วมัวนับหินที่หล่นลงมา ช่องว่างในเรื่องคือที่ที่ผู้อ่านควรเข้าไปยืน|ผู้เขียนคิดอย่างไรกับช่องว่างในนิยาย|จำเป็นต่อการทำงานของเรื่อง|แสดงถึงความสะเพร่าของผู้แต่ง|บรรณาธิการควรเติมให้เต็ม|ทำให้อ่านหนังสือเล่มนี้ไม่ได้
ผู้เขียนชีวประวัติละเอียดจนเกินพอดี ค่าซักผ้าทุกใบถูกบันทึก แขกมื้อเย็นทุกคนมีชื่อ พอถึงหน้าหกร้อยเรารู้ทุกอย่างเกี่ยวกับบุรุษผู้ยิ่งใหญ่ ยกเว้นว่าทำไมใครถึงคิดว่าเขายิ่งใหญ่|คำวิจารณ์หลักต่อชีวประวัตินี้คืออะไร|มีรายละเอียดแต่ขาดความเข้าใจลึกซึ้ง|มีข้อมูลผิดหลายจุด|ชื่นชมเจ้าของเรื่องมากเกินไป|ไม่ได้เล่าชีวิตส่วนตัวของเขา
ความโหยหาอดีตมักถูกมองว่าเป็นความเพลิดเพลินที่ไม่มีพิษภัย แต่ความคิดถึงอดีตที่ไม่เคยมีอยู่จริงถูกนำไปใช้ประโยชน์ได้ และคนที่สัญญาว่าจะนำมันกลับมาก็มักไม่บอกว่าหมายถึงอดีตของใคร|ผู้เขียนเตือนเรื่องอะไร|ความโหยหาอดีตใช้ชักจูงคนได้|คนลืมอดีตง่ายเกินไป|ความโหยหาอดีตเป็นเรื่องเสียเวลา|ไม่มีการสอนประวัติศาสตร์อย่างถูกต้องแล้ว
รายงานของคณะกรรมการเป็นผลงานชิ้นเอกในแบบของมัน แสดงความเสียใจโดยไม่ขอโทษ แนะนำโดยไม่บังคับ และหลังผ่านไปสองร้อยหน้าก็สรุปว่าต้องศึกษาเพิ่มเติม|น้ำเสียงของข้อความเป็นอย่างไร|ประชดประชัน|ชื่นชม|ขออภัย|เป็นกลาง
คงไม่ยุติธรรมถ้าจะบอกว่าการปฏิรูปไม่ได้อะไรเลย มันสร้างที่ปรึกษาจำนวนมาก โลโก้สวย ๆ หลายอัน และชุดคำศัพท์ที่บรรยายความล้มเหลวได้ยืดยาวโดยไม่ต้องเอ่ยชื่อมันเลย|จริง ๆ แล้วผู้เขียนคิดอย่างไรกับการปฏิรูป|มันล้มเหลว|มันสำเร็จพอประมาณ|มันถูกวิจารณ์อย่างไม่ยุติธรรม|มันต้องการที่ปรึกษามากกว่านี้`,
  },
};
for (const T of [PT, PT_TH]) for (const k in T) for (const lv in T[k]) T[k][lv] = T[k][lv].split('\n').map(r => r.split('|'));
if (typeof module !== 'undefined') module.exports = { PT, PT_TH };
