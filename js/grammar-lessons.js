// บทเรียนไวยากรณ์ เรียงตามระดับ แต่ละเรื่องเริ่มด้วยบรรทัด @ แล้วตามด้วยบรรทัดที่ขึ้นต้นด้วยเครื่องหมายเหล่านี้
//   @ ภาพ|ชื่อไทย|ชื่ออังกฤษ|บทที่เกี่ยวข้อง (คั่นด้วย ,)
//   > คำอธิบาย (ย่อหน้าละบรรทัด)
//   T หัวตาราง|...   t แถวตาราง|...
//   = ประโยคตัวอย่าง|คำแปล   o เหมือน = แต่นำไปทำโจทย์เรียงคำด้วย (ต้องเรียงถูกได้แบบเดียว)
//   x ประโยคผิด|ประโยคถูก|เหตุผล
//   ? ประโยคที่มี ___|คำตอบ|ตัวหลอก|ตัวหลอก|เหตุผล|คำแปล
//   f ประโยคที่มี [คำผิด]|คำที่ถูก|เหตุผล|คำแปล
// *ตัวหนา* ใช้ได้ในคำอธิบาย ตาราง และตัวอย่าง · แก้ประโยคแล้วให้รัน python tools/build-audio.py --grammar
const GL = { a1: `
@ waving-hand|ใช้ am, is, are ให้ถูกคน|The verb be|a1-1
> ภาษาไทยพูดว่า “ฉันเหนื่อย” ได้เลย แต่ภาษาอังกฤษต้องมีคำกริยาเสมอ ถ้าไม่มีกริยาอื่น ให้ใส่ *am, is, are* ซึ่งแปลว่า เป็น อยู่ หรือ คือ
> จะใช้คำไหนให้ดูที่ประธาน ประโยคปฏิเสธเติม *not* ข้างหลัง ส่วนคำถามให้ย้าย am, is, are มาไว้หน้าประธาน
T ประธาน|ใช้|รูปย่อ
t I|*am*|I'm
t he, she, it, คนเดียว, สิ่งเดียว|*is*|he's, it's
t you, we, they, หลายคน, หลายสิ่ง|*are*|you're, they're
o I *am* tired today.|วันนี้ฉันเหนื่อย
= My brother *is* at school.|น้องชายของฉันอยู่ที่โรงเรียน
o They *are not* my friends.|พวกเขาไม่ใช่เพื่อนของฉัน
= *Are* you hungry?|คุณหิวไหม
x She very happy.|She is very happy.|happy ไม่ใช่กริยา จึงต้องมี is
x I am agree.|I agree.|agree เป็นกริยาอยู่แล้ว ไม่ต้องใส่ am
? My parents ___ at home.|are|is|am|parents คือพ่อกับแม่ สองคน จึงใช้ are|พ่อแม่ของฉันอยู่บ้าน
? ___ your sister a nurse?|Is|Are|Am|your sister มีคนเดียว คำถามจึงขึ้นต้นด้วย Is|พี่สาวของคุณเป็นพยาบาลหรือเปล่า
? I ___ late. Sorry!|am|is|are|I ใช้คู่กับ am เสมอ|ฉันมาสาย ขอโทษนะ
? The water ___ not cold.|is|are|am|water นับเป็นสิ่งเดียว จึงใช้ is|น้ำไม่เย็น
? Ben and I ___ students.|are|am|is|Ben and I คือพวกเรา มีสองคน จึงใช้ are|เบนกับฉันเป็นนักเรียน
f We [is] in the same class.|are|we มีหลายคน ใช้ are|พวกเราอยู่ห้องเดียวกัน

@ red-apple|a, an, some กับคำนาม|Articles and plurals|a1-3
> คำนามภาษาอังกฤษแบ่งเป็น *นับได้* เช่น egg, book กับ *นับไม่ได้* เช่น water, rice, money คำนามนับได้ที่มีชิ้นเดียวจะอยู่ลอย ๆ ไม่ได้ ต้องมี a หรือ an นำหน้า
> เลือก a หรือ an จาก *เสียง* ไม่ใช่ตัวสะกด เช่น an hour (อ่านว่า อาว) แต่ a university (อ่านว่า ยูนิเวอร์ซิที)
T แบบ|ใช้|ตัวอย่าง
t หนึ่งชิ้น เสียงพยัญชนะ|*a*|a banana
t หนึ่งชิ้น เสียงสระ|*an*|an egg
t หลายชิ้น|*some* + คำเติม -s|some eggs
t นับไม่ได้|*some* ไม่เติม -s|some water
= She has *an* orange and *a* banana.|เธอมีส้มหนึ่งลูกและกล้วยหนึ่งลูก
o I need *some* milk.|ฉันต้องการนมหน่อย
= There are *three boxes* on the table.|มีกล่องสามใบบนโต๊ะ
o He is *an* honest man.|เขาเป็นผู้ชายที่ซื่อสัตย์
x I have dog.|I have a dog.|dog นับได้และมีตัวเดียว ต้องมี a
x I want a water.|I want some water.|water นับไม่ได้ จึงใช้ some
? He eats ___ apple every day.|an|a|some|apple ขึ้นต้นด้วยเสียงสระ และมีลูกเดียว|เขากินแอปเปิลวันละหนึ่งลูก
? Can I have ___ rice, please?|some|a|an|rice นับไม่ได้ จึงใช้ some|ขอข้าวหน่อยได้ไหม
? We wait for ___ hour.|an|a|some|ตัว h ใน hour ไม่ออกเสียง จึงขึ้นต้นด้วยเสียงสระ|พวกเรารอหนึ่งชั่วโมง
? I have two ___.|sisters|sister|a sister|มีสองคน คำนามเติม -s|ฉันมีพี่น้องผู้หญิงสองคน
? My mother is ___ teacher.|a|an|some|บอกอาชีพของคนเดียวต้องมี a หรือ an|แม่ของฉันเป็นครู
f She works at [an] university.|a|university ขึ้นต้นด้วยเสียง “ยู” ซึ่งเป็นเสียงพยัญชนะ|เธอทำงานที่มหาวิทยาลัยแห่งหนึ่ง

@ t-shirt|this, that, these, those|Pointing words|a1-7
> คำว่า “นี้” กับ “นั้น” ในภาษาอังกฤษต้องดูสองอย่าง คือ *อยู่ใกล้หรือไกล* และ *มีชิ้นเดียวหรือหลายชิ้น*
> คำนามที่ตามหลัง these กับ those ต้องเป็นรูปหลายชิ้น เช่น these shoes
T จำนวน|ใกล้ตัว|ไกลตัว
t ชิ้นเดียว|*this* bag|*that* bag
t หลายชิ้น|*these* bags|*those* bags
o *This* shirt is new.|เสื้อตัวนี้ใหม่
o *Those* birds are beautiful.|นกพวกนั้นสวย
= Is *that* your car over there?|นั่นรถของคุณที่อยู่ตรงโน้นหรือเปล่า
= *These* are my keys.|พวกนี้คือกุญแจของฉัน
x This shoes are big.|These shoes are big.|shoes มีสองข้าง จึงใช้ these
x Those is my books.|Those are my books.|those คือหลายสิ่ง ใช้กับ are
? ___ flowers here are for you.|These|This|Those|อยู่ใกล้ (here) และมีหลายดอก|ดอกไม้ตรงนี้เป็นของคุณ
? Look at ___ star in the sky!|that|this|those|ดาวดวงเดียวและอยู่ไกล|ดูดาวดวงนั้นบนฟ้าสิ
? ___ is my friend, Nam.|This|These|Those|แนะนำคนหนึ่งคนที่อยู่ตรงนี้ใช้ This is|นี่น้ำ เพื่อนของฉัน
? ___ people over there are teachers.|Those|That|These|people คือหลายคน และ over there คืออยู่ไกล|คนพวกนั้นที่อยู่ตรงโน้นเป็นครู
? How much are ___ socks?|these|this|that|socks มีหลายข้าง ใช้ these|ถุงเท้าคู่นี้ราคาเท่าไร
f [That] houses are old.|Those|houses มีหลายหลัง ใช้ those|บ้านพวกนั้นเก่า

@ people-hugging|บอกว่าของใคร|my, his, 's and have|a1-2
> ภาษาไทยวางเจ้าของไว้หลัง เช่น “แมวของฉัน” แต่ภาษาอังกฤษวางเจ้าของไว้ *หน้า* สิ่งของเสมอ คือ my cat
> ถ้าเจ้าของเป็นชื่อคน ให้เติม *'s* เช่น Mali's cat ส่วนคำว่า “มี” ใช้ *have* แต่ถ้าประธานเป็น he, she, it หรือคนเดียวใช้ *has*
T ประธาน|ของ|มี
t I / you|*my* / *your*|have
t he / she / it|*his* / *her* / *its*|has
t we / they|*our* / *their*|have
o *Her* name is Anna.|เธอชื่อแอนนา
o This is *my father's* car.|นี่คือรถของพ่อฉัน
= He *has* two sons.|เขามีลูกชายสองคน
= We love *our* new house.|พวกเรารักบ้านใหม่ของเรา
x The car of Tom is red.|Tom's car is red.|เจ้าของเป็นคน นิยมใช้ 's มากกว่า of
x She have a cat.|She has a cat.|she ใช้กับ has
? Tom loves ___ dog.|his|her|he|Tom เป็นผู้ชาย ของเขาใช้ his|ทอมรักหมาของเขา
? My sister ___ long hair.|has|have|is|คนเดียว “มี” ใช้ has|พี่สาวของฉันผมยาว
? They live with ___ grandmother.|their|they|them|หน้าคำนามใช้ their แปลว่าของพวกเขา|พวกเขาอยู่กับยาย
? This is ___ bag.|Mali's|Mali|of Mali|ชื่อคนเติม 's เพื่อบอกว่าเป็นของคนนั้น|นี่คือกระเป๋าของมะลิ
? I ___ a small garden.|have|has|am|I ใช้กับ have|ฉันมีสวนเล็ก ๆ
f Is this [you] phone?|your|หน้าคำนามต้องใช้ your|นี่โทรศัพท์ของคุณหรือเปล่า

@ sunrise|เล่าสิ่งที่ทำเป็นประจำ|Present simple|a1-2,a1-6
> ใช้ *present simple* กับสิ่งที่ทำเป็นประจำ ความจริงทั่วไป และความชอบ
> จุดที่คนไทยลืมบ่อยที่สุดคือ ถ้าประธานเป็น he, she, it หรือคนเดียว สิ่งเดียว *กริยาต้องเติม -s* คำที่ลงท้ายด้วย -ch, -sh, -s, -x, -o เติม -es และคำอย่าง study เปลี่ยนเป็น studies
T ประธาน|กริยา|ตัวอย่าง
t I, you, we, they|รูปเดิม|I work, they play
t he, she, it|เติม *-s*|she works, he plays
t he, she, it|เติม *-es*|he goes, she watches
o She *works* in a bank.|เธอทำงานในธนาคาร
o We *play* football on Sundays.|พวกเราเล่นฟุตบอลทุกวันอาทิตย์
= The sun *rises* in the east.|ดวงอาทิตย์ขึ้นทางทิศตะวันออก
= He *goes* to bed at ten.|เขาเข้านอนตอนสี่ทุ่ม
x My mother cook every day.|My mother cooks every day.|แม่คนเดียว กริยาเติม -s
x I am go to school by bus.|I go to school by bus.|มีกริยา go แล้ว ไม่ต้องใส่ am
? My father ___ coffee every morning.|drinks|drink|is drink|พ่อคนเดียวและทำเป็นประจำ เติม -s|พ่อของฉันดื่มกาแฟทุกเช้า
? They ___ near the beach.|live|lives|are live|they ใช้กริยารูปเดิม|พวกเขาอยู่ใกล้ทะเล
? She ___ TV after dinner.|watches|watch|watchs|watch ลงท้ายด้วย -ch จึงเติม -es|เธอดูทีวีหลังมื้อเย็น
? I ___ English at night.|study|studies|am study|I ใช้กริยารูปเดิม|ฉันเรียนภาษาอังกฤษตอนกลางคืน
? The shop ___ at nine.|opens|open|is open at|ร้านเดียว กริยาเติม -s|ร้านเปิดตอนเก้าโมง
f My cat [sleep] all day.|sleeps|แมวตัวเดียว กริยาเติม -s|แมวของฉันนอนทั้งวัน

@ speech-balloon|ถามและปฏิเสธด้วย do, does|Questions and negatives|a1-8
> ภาษาไทยเติม “ไหม” ท้ายประโยคก็เป็นคำถาม แต่ภาษาอังกฤษใช้ *Do* หรือ *Does* ขึ้นต้นประโยค ส่วนประโยคปฏิเสธใช้ *don't* หรือ *doesn't* หน้ากริยา
> เมื่อมี does หรือ doesn't แล้ว ตัว -s ย้ายไปอยู่ที่ does แล้ว *กริยาหลักจึงกลับเป็นรูปเดิม*
T ประธาน|ปฏิเสธ|คำถาม
t I, you, we, they|I *don't* like|*Do* you like...?
t he, she, it|she *doesn't* like|*Does* she like...?
o *Do* you *like* spicy food?|คุณชอบอาหารเผ็ดไหม
o He *doesn't eat* meat.|เขาไม่กินเนื้อสัตว์
= Where *does* she *live*?|เธออยู่ที่ไหน
= I *don't know* the answer.|ฉันไม่รู้คำตอบ
x She doesn't likes tea.|She doesn't like tea.|มี doesn't แล้ว กริยาไม่เติม -s
x You like coffee?|Do you like coffee?|คำถามต้องมี Do นำหน้า
? ___ your brother play the guitar?|Does|Do|Is|น้องชายคนเดียว ใช้ Does|น้องชายของคุณเล่นกีตาร์ไหม
? We ___ have a car.|don't|doesn't|aren't|we ใช้ don't และ have เป็นกริยาหลัก|พวกเราไม่มีรถ
? Does he ___ here?|work|works|working|มี Does แล้ว กริยาเป็นรูปเดิม|เขาทำงานที่นี่ไหม
? What time ___ the bus leave?|does|do|is|the bus มีคันเดียว และ leave เป็นกริยาหลัก|รถเมล์ออกกี่โมง
? My sister ___ drink milk.|doesn't|don't|isn't|คนเดียวใช้ doesn't|น้องสาวของฉันไม่ดื่มนม
f Do they [likes] fish?|like|หลัง do กริยาเป็นรูปเดิม|พวกเขาชอบปลาไหม

@ couch-and-lamp|บอกว่ามีอะไรอยู่ตรงไหน|There is / There are|a1-5
> “มี” ในภาษาไทยแปลได้สองแบบ ถ้า *คนเป็นเจ้าของ* ใช้ have แต่ถ้าบอกว่า *มีสิ่งหนึ่งอยู่ที่ใดที่หนึ่ง* ใช้ There is หรือ There are
> เลือก is หรือ are จากคำนามที่ตามมา แล้วบอกตำแหน่งด้วย *in* (ข้างใน) *on* (บน) *under* (ใต้) *next to* (ข้าง ๆ)
T แบบ|หนึ่งชิ้น|หลายชิ้น
t บอกเล่า|*There is* a bed|*There are* two beds
t ปฏิเสธ|There *isn't* a bed|There *aren't* any beds
t คำถาม|*Is there* a bed?|*Are there* any beds?
o *There is* a cat *under* the chair.|มีแมวหนึ่งตัวอยู่ใต้เก้าอี้
o *There are* many people *in* the park.|มีคนเยอะในสวนสาธารณะ
= *Is there* a bank near here?|แถวนี้มีธนาคารไหม
= The lamp is *next to* the bed.|โคมไฟอยู่ข้างเตียง
x Have a dog in the garden.|There is a dog in the garden.|บอกว่ามีอะไรอยู่ตรงไหนใช้ There is
x There is two windows.|There are two windows.|หน้าต่างสองบาน ใช้ are
? ___ three books on the desk.|There are|There is|Have|หนังสือสามเล่ม ใช้ There are|มีหนังสือสามเล่มบนโต๊ะ
? ___ a hospital in your town?|Is there|Are there|There is|ถามถึงโรงพยาบาลแห่งเดียว ใช้ Is there|ในเมืองของคุณมีโรงพยาบาลไหม
? The milk is ___ the fridge.|in|on|under|นมอยู่ข้างในตู้เย็น ใช้ in|นมอยู่ในตู้เย็น
? There aren't ___ chairs in this room.|any|a|one|ประโยคปฏิเสธกับของหลายชิ้นใช้ any|ห้องนี้ไม่มีเก้าอี้เลย
? There ___ some water in the glass.|is|are|have|water นับไม่ได้ ใช้ is|มีน้ำอยู่ในแก้ว
f There [is] five rooms in my house.|are|ห้าห้อง ใช้ are|ในบ้านของฉันมีห้าห้อง

@ alarm-clock|in, on, at กับเวลา|Prepositions of time|a1-4
> ภาษาไทยใช้คำว่า “ตอน” หรือไม่ใช้อะไรเลย แต่ภาษาอังกฤษต้องเลือก *in, on, at* วิธีจำคือไล่จากช่วงเวลากว้างไปแคบ
> คำว่า today, tomorrow, yesterday, every, next, last *ไม่ต้องมี* in, on, at นำหน้า
T คำ|ใช้กับ|ตัวอย่าง
t *in*|เดือน ปี ช่วงของวัน|in May, in 2020, in the morning
t *on*|วัน และวันที่|on Monday, on 5 June
t *at*|เวลานาฬิกา และ night|at six, at noon, at night
= My birthday is *in* March.|วันเกิดของฉันอยู่ในเดือนมีนาคม
o We meet *on* Friday.|พวกเราเจอกันวันศุกร์
o The film starts *at* seven.|หนังเริ่มตอนหนึ่งทุ่ม
= I see her *every* day.|ฉันเจอเธอทุกวัน
x I get up in six o'clock.|I get up at six o'clock.|เวลานาฬิกาใช้ at
x See you on tomorrow.|See you tomorrow.|หน้า tomorrow ไม่ต้องมีคำบุพบท
? The party is ___ Saturday.|on|in|at|ชื่อวันใช้ on|งานเลี้ยงมีวันเสาร์
? School starts ___ eight o'clock.|at|in|on|เวลานาฬิกาใช้ at|โรงเรียนเริ่มตอนแปดโมง
? It is hot ___ April.|in|on|at|ชื่อเดือนใช้ in|เดือนเมษายนอากาศร้อน
? We play games ___ the evening.|in|on|at|ช่วงของวันใช้ in the evening|พวกเราเล่นเกมตอนเย็น
? I don't work ___ night.|at|in|on|night เป็นคำพิเศษ ใช้ at night|ฉันไม่ทำงานตอนกลางคืน
f Her birthday is [in] 10 May.|on|มีวันที่ชัดเจน ใช้ on|วันเกิดของเธอคือวันที่ 10 พฤษภาคม

@ monkey|ทำได้ ทำไม่ได้ ใช้ can|Can and can't|a1-6
> ใช้ *can* บอกความสามารถ ขออนุญาต และขอให้ช่วย ข้อดีคือ can ใช้รูปเดียวกับทุกประธาน
> หลัง can ใช้ *กริยารูปเดิมเสมอ* ไม่เติม -s ไม่ใส่ to ส่วนคำถามให้ย้าย can มาไว้หน้าประธาน
T แบบ|โครงสร้าง|ตัวอย่าง
t บอกเล่า|can + กริยา|She *can swim*.
t ปฏิเสธ|can't + กริยา|She *can't swim*.
t คำถาม|Can + ประธาน + กริยา|*Can* she *swim*?
o My sister *can speak* Japanese.|พี่สาวของฉันพูดภาษาญี่ปุ่นได้
o I *can't find* my phone.|ฉันหาโทรศัพท์ไม่เจอ
= *Can* you *help* me, please?|ช่วยฉันหน่อยได้ไหม
= *Can* I *sit* here?|ฉันนั่งตรงนี้ได้ไหม
x He can to drive.|He can drive.|หลัง can ไม่มี to
x She cans sing.|She can sing.|can ไม่เติม -s แม้ประธานเป็น she
? Birds can ___.|fly|flies|to fly|หลัง can ใช้กริยารูปเดิม|นกบินได้
? ___ you open the window, please?|Can|Do|Are|ขอให้ช่วยใช้ Can you|ช่วยเปิดหน้าต่างหน่อยได้ไหม
? My grandfather ___ use a computer.|can't|doesn't can|isn't can|ปฏิเสธใช้ can't คำเดียว|ปู่ของฉันใช้คอมพิวเตอร์ไม่เป็น
? Can he ___ the piano?|play|plays|playing|หลัง can ใช้กริยารูปเดิม แม้ประธานเป็น he|เขาเล่นเปียโนได้ไหม
? It's dark. I ___ see anything.|can't|can|don't can|มืดจนมองไม่เห็น จึงใช้ can't|มืดจัง ฉันมองไม่เห็นอะไรเลย
f We can [to go] by train.|go|หลัง can ไม่มี to|พวกเราไปรถไฟได้
`, a2: `
@ camera|เล่าเรื่องที่จบไปแล้ว|Past simple|a2-3,a2-4
> ภาษาไทยเล่าอดีตโดยเติม “แล้ว” หรือ “เมื่อวาน” แต่ภาษาอังกฤษต้อง *เปลี่ยนรูปกริยา* ด้วย แม้จะมีคำว่า yesterday อยู่แล้วก็ตาม
> กริยาส่วนใหญ่เติม *-ed* แต่กริยาที่ใช้บ่อยหลายคำเปลี่ยนรูปเอง ต้องค่อย ๆ จำ รูปอดีตใช้เหมือนกันกับทุกประธาน
T กริยา|อดีต|ตัวอย่าง
t ทั่วไป|เติม *-ed*|work → worked, stop → stopped
t am, is / are|*was* / *were*|I was, they were
t เปลี่ยนรูป|จำเป็นคำ ๆ|go → went, buy → bought, see → saw
o We *went* to the beach yesterday.|เมื่อวานพวกเราไปทะเล
= She *called* me last night.|เธอโทรหาฉันเมื่อคืน
= I *was* tired after work.|ฉันเหนื่อยหลังเลิกงาน
o They *bought* a new house.|พวกเขาซื้อบ้านหลังใหม่
x Yesterday I go to the market.|Yesterday I went to the market.|yesterday เป็นอดีต กริยาต้องเปลี่ยนเป็น went
x We was late.|We were late.|we ใช้กับ were
? I ___ my old teacher last week.|saw|see|seen|last week เป็นอดีต อดีตของ see คือ saw|ฉันเจอครูเก่าเมื่อสัปดาห์ก่อน
? The children ___ hungry yesterday.|were|was|are|เด็กหลายคน และเล่าอดีต ใช้ were|เมื่อวานเด็ก ๆ หิว
? She ___ the door and left.|closed|closes|closing|left เป็นอดีต กริยาคู่กันต้องเป็นอดีตด้วย|เธอปิดประตูแล้วออกไป
? He ___ me a birthday card in 2019.|gave|gives|given|อดีตของ give คือ gave|เขาให้การ์ดวันเกิดฉันเมื่อปี 2019
? The bus ___ ten minutes ago.|left|leaves|leaved|ago เป็นอดีต อดีตของ leave คือ left|รถเมล์ออกไปสิบนาทีที่แล้ว
f We [eated] pizza last night.|ate|อดีตของ eat คือ ate|เมื่อคืนพวกเรากินพิซซ่า

@ magnifying-glass-tilted-left|ถามและปฏิเสธเรื่องอดีต|Did and didn't|a2-3
> ถามเรื่องอดีตใช้ *Did* ขึ้นต้น และปฏิเสธใช้ *didn't* ใช้ได้กับทุกประธาน
> did บอกความเป็นอดีตไปแล้ว *กริยาหลักจึงกลับเป็นรูปเดิม* ยกเว้น was กับ were ซึ่งไม่ใช้ did แต่เติม not หรือย้ายไปหน้าประธานได้เลย
T แบบ|กริยาทั่วไป|was / were
t ปฏิเสธ|I *didn't go*|I *wasn't* there
t คำถาม|*Did* you *go*?|*Were* you there?
t ถามด้วย Wh-|Where *did* you *go*?|Where *were* you?
o *Did* you *sleep* well?|คุณหลับสบายไหม
o She *didn't answer* my message.|เธอไม่ตอบข้อความของฉัน
= What *did* he *say*?|เขาพูดว่าอะไร
= *Were* they at the party?|พวกเขาไปงานเลี้ยงหรือเปล่า
x I didn't went out.|I didn't go out.|มี didn't แล้ว กริยาเป็นรูปเดิม
x Did you were busy?|Were you busy?|was กับ were ไม่ใช้คู่กับ did
? Did she ___ the train?|miss|missed|misses|หลัง Did ใช้กริยารูปเดิม|เธอตกรถไฟหรือเปล่า
? We ___ have time to eat.|didn't|don't had|weren't|have เป็นกริยาหลัก ปฏิเสธอดีตใช้ didn't|พวกเราไม่มีเวลากินข้าว
? Where ___ you born?|were|did|are|be born เป็นอดีต ใช้ were|คุณเกิดที่ไหน
? When ___ the film finish?|did|was|does it|finish เป็นกริยาหลัก ถามอดีตใช้ did|หนังจบเมื่อไร
? The food ___ very good, so we left.|wasn't|didn't|weren't|good ไม่ใช่กริยา จึงใช้ was + not|อาหารไม่ค่อยอร่อย พวกเราเลยกลับ
f He didn't [paid] the bill.|pay|หลัง didn't ใช้กริยารูปเดิม|เขาไม่ได้จ่ายเงิน

@ cooking|กำลังทำ กับ ทำเป็นประจำ|Present continuous|a2-6
> *Present continuous* คือ am, is, are + กริยาเติม -ing ใช้กับสิ่งที่กำลังเกิดตอนนี้ หรือเกิดชั่วคราวในช่วงนี้ ส่วน *present simple* ใช้กับสิ่งที่ทำเป็นประจำ
> กริยาบอกความรู้สึกหรือความรู้ เช่น *know, like, want, need, understand* ไม่ใช้รูป -ing แม้จะหมายถึงตอนนี้
T รูป|ใช้เมื่อ|คำที่มักเจอ
t She *cooks*|ทำเป็นประจำ|every day, usually
t She *is cooking*|กำลังทำ|now, at the moment
o I *am looking* for my keys.|ฉันกำลังหากุญแจอยู่
o It *is raining* now.|ตอนนี้ฝนกำลังตก
= She *is staying* with us this week.|สัปดาห์นี้เธอพักอยู่กับพวกเรา
= I *want* some coffee.|ฉันอยากได้กาแฟ
x She cooking dinner now.|She is cooking dinner now.|ต้องมี is หน้า cooking
x I am knowing the answer.|I know the answer.|know ไม่ใช้รูป -ing
? Be quiet. The baby ___.|is sleeping|sleeps|sleeping|กำลังนอนอยู่ตอนนี้ ใช้ is + -ing|เงียบหน่อย เด็กกำลังนอนอยู่
? He usually ___ to work by bus.|goes|is going|going|usually คือทำเป็นประจำ|ปกติเขาไปทำงานด้วยรถเมล์
? I ___ what you mean.|understand|am understanding|understanding|understand ไม่ใช้รูป -ing|ฉันเข้าใจที่คุณหมายถึง
? What ___ at the moment?|are you doing|do you do|you are doing|at the moment คือตอนนี้ และคำถามต้องสลับ are|ตอนนี้คุณกำลังทำอะไรอยู่
? They ___ TV right now.|are watching|watch|watches|right now คือกำลังทำ|พวกเขากำลังดูทีวีอยู่ตอนนี้
f Look! The bus [comes].|is coming|Look! บอกว่ากำลังเกิดต่อหน้า|ดูสิ รถเมล์กำลังมาแล้ว

@ calendar|บอกว่าบ่อยแค่ไหน|Adverbs of frequency|a2-1
> คำบอกความถี่เรียงจากมากไปน้อยคือ *always, usually, often, sometimes, rarely, never*
> ตำแหน่งคือ *หน้ากริยาหลัก* แต่อยู่ *หลัง am, is, are* ส่วน never มีความหมายปฏิเสธอยู่แล้ว จึงไม่ใช้คู่กับ don't คำยาว ๆ เช่น every day, twice a week อยู่ท้ายประโยค
T ตำแหน่ง|ตัวอย่าง
t หน้ากริยาหลัก|I *often* cook.
t หลัง am, is, are|He is *always* late.
t ท้ายประโยค|I run *twice a week*.
o She *always* drinks tea.|เธอดื่มชาเสมอ
o He is *never* late for work.|เขาไม่เคยไปทำงานสาย
= We *rarely* eat out.|พวกเราแทบไม่ได้กินข้าวนอกบ้าน
= How *often* do you exercise?|คุณออกกำลังกายบ่อยแค่ไหน
x I drink always coffee.|I always drink coffee.|always อยู่หน้ากริยา drink
x I don't never smoke.|I never smoke.|never เป็นปฏิเสธอยู่แล้ว
? My father ___ TV at night.|usually watches|watches usually|usually watch|คำบอกความถี่อยู่หน้ากริยา และพ่อคนเดียวเติม -es|ปกติพ่อของฉันดูทีวีตอนกลางคืน
? They ___ busy on Mondays.|are often|often are be|are be often|often อยู่หลัง are|พวกเขามักยุ่งในวันจันทร์
? I ___ eat meat. I'm a vegetarian.|never|always|usually|เป็นมังสวิรัติ จึงไม่กินเลย|ฉันไม่กินเนื้อสัตว์เลย ฉันเป็นมังสวิรัติ
? We visit them ___.|twice a month|two in month|twice in the months|จำนวนครั้ง + a + ช่วงเวลา|พวกเราไปเยี่ยมพวกเขาเดือนละสองครั้ง
? ___ do you call your parents?|How often|How long|How many|ถามความถี่ใช้ How often|คุณโทรหาพ่อแม่บ่อยแค่ไหน
f She [is always] forgets my name.|always|มีกริยา forgets แล้ว ไม่ต้องมี is|เธอลืมชื่อฉันตลอด

@ airplane-departure|พูดถึงอนาคต|Will and be going to|a2-2
> คำว่า “จะ” มีสองแบบหลัก *be going to* ใช้กับแผนที่ตั้งใจไว้แล้ว หรือสิ่งที่เห็นสัญญาณว่ากำลังจะเกิด ส่วน *will* ใช้ตอนเพิ่งตัดสินใจ ให้สัญญา เสนอช่วย หรือคาดเดา
> ทั้งสองแบบตามด้วย *กริยารูปเดิม* และหลัง when, before, after, if ให้ใช้ present simple แม้จะหมายถึงอนาคต
T แบบ|ใช้เมื่อ|ตัวอย่าง
t *be going to*|วางแผนไว้แล้ว|I'm going to visit Japan.
t *will*|เพิ่งตัดสินใจ สัญญา|I'll help you.
t *won't*|จะไม่|I won't tell anyone.
o We *are going to move* next month.|เดือนหน้าพวกเราจะย้ายบ้าน
= Don't worry. I *will call* you tonight.|ไม่ต้องห่วง คืนนี้ฉันจะโทรหา
= Look at those clouds. It *is going to rain*.|ดูเมฆพวกนั้นสิ ฝนกำลังจะตก
o I *won't be* late again.|ฉันจะไม่มาสายอีก
x I will to buy a car.|I will buy a car.|หลัง will ไม่มี to
x I going to cook tonight.|I am going to cook tonight.|ต้องมี am หน้า going to
? The phone is ringing. I ___ it!|will answer|am going to answering|answered|เพิ่งตัดสินใจตอนนั้น ใช้ will|โทรศัพท์ดัง เดี๋ยวฉันรับเอง
? She bought paint. She ___ her room.|is going to paint|going to paint|will painting|ซื้อสีมาแล้ว แสดงว่าวางแผนไว้|เธอซื้อสีมา เธอจะทาสีห้อง
? I'll text you when I ___ home.|get|will get|am going to get|หลัง when ใช้ present simple แทนอนาคต|ถึงบ้านแล้วฉันจะส่งข้อความหา
? I promise I ___ anyone.|won't tell|don't telling|am not tell|สัญญาว่าจะไม่ทำ ใช้ won't|ฉันสัญญาว่าจะไม่บอกใคร
? What ___ do this weekend?|are you going to|will you to|do you going to|ถามแผน ใช้ are you going to + กริยา|สุดสัปดาห์นี้คุณจะทำอะไร
f Maybe he will [comes] later.|come|หลัง will ใช้กริยารูปเดิม|บางทีเขาอาจจะมาทีหลัง

@ giraffe|เปรียบเทียบและที่สุด|Comparatives and superlatives|a2-8
> เทียบสองสิ่งใช้ *-er* หรือ *more* แล้วตามด้วย *than* (กว่า) เทียบว่าที่สุดในกลุ่มใช้ *the -est* หรือ *the most*
> คำสั้นหนึ่งพยางค์และคำที่ลงท้ายด้วย -y เติม -er, -est ส่วนคำยาวใช้ more, the most เลือกใช้อย่างเดียว ห้ามใช้ซ้อนกัน
T คำ|กว่า|ที่สุด
t tall, big|taller, bigger|the tallest, the biggest
t happy|happier|the happiest
t expensive|*more* expensive|*the most* expensive
t good / bad|better / worse|the best / the worst
o My brother is *taller than* me.|น้องชายของฉันสูงกว่าฉัน
= This phone is *more expensive than* that one.|โทรศัพท์เครื่องนี้แพงกว่าเครื่องนั้น
o She is *the best* player in the team.|เธอเป็นผู้เล่นที่เก่งที่สุดในทีม
= Today is *as hot as* yesterday.|วันนี้ร้อนเท่ากับเมื่อวาน
x He is more taller than me.|He is taller than me.|taller แปลว่าสูงกว่าอยู่แล้ว ไม่ต้องมี more
x It is most beautiful beach.|It is the most beautiful beach.|ที่สุดต้องมี the
? A train is ___ than a bus.|faster|more fast|fastest|fast คำสั้น เติม -er|รถไฟเร็วกว่ารถเมล์
? This is ___ restaurant in town.|the most popular|more popular|the popularest|popular คำยาว ที่สุดใช้ the most|นี่เป็นร้านอาหารที่ดังที่สุดในเมือง
? My cold is ___ today than yesterday.|worse|badder|worst|กว่าของ bad คือ worse|วันนี้หวัดของฉันแย่กว่าเมื่อวาน
? She is as tall ___ her mother.|as|than|like|เท่ากันใช้ as ... as|เธอสูงเท่าแม่
? It was ___ day of my life.|the happiest|happier|the most happiest|ที่สุดของ happy คือ the happiest|เป็นวันที่มีความสุขที่สุดในชีวิตของฉัน
f Gold is heavier [that] silver.|than|“กว่า” คือ than|ทองหนักกว่าเงิน

@ artist-palette|กริยาตามด้วย to หรือ -ing|Verb patterns|a2-7
> เมื่อกริยาสองคำอยู่ติดกัน ภาษาไทยวางต่อกันได้เลย เช่น “ชอบว่ายน้ำ” แต่ภาษาอังกฤษตัวที่สองต้องเป็น *to + กริยา* หรือ *กริยาเติม -ing* ขึ้นอยู่กับกริยาตัวแรก
> หลังคำบุพบท เช่น at, of, about ใช้ *-ing เสมอ*
T แบบ|กริยาตัวแรก
t *to* + กริยา|want, need, decide, plan, hope, learn
t *-ing*|enjoy, finish, mind, practise, keep
t ได้ทั้งสองแบบ|like, love, hate, start
o I *want to learn* Korean.|ฉันอยากเรียนภาษาเกาหลี
o She *enjoys reading* at night.|เธอชอบอ่านหนังสือตอนกลางคืน
= He is good *at cooking*.|เขาทำอาหารเก่ง
= We *decided to stay* home.|พวกเราตัดสินใจอยู่บ้าน
x I want go home.|I want to go home.|want ต้องมี to
x I enjoy to swim.|I enjoy swimming.|enjoy ตามด้วย -ing
? We need ___ some milk.|to buy|buying|buy|need ตามด้วย to|พวกเราต้องซื้อนม
? Have you finished ___ your homework?|doing|to do|do|finish ตามด้วย -ing|คุณทำการบ้านเสร็จหรือยัง
? They hope ___ us next year.|to visit|visiting|visit|hope ตามด้วย to|พวกเขาหวังว่าจะมาเยี่ยมเราปีหน้า
? I'm interested in ___ photos.|taking|to take|take|หลังคำบุพบท in ใช้ -ing|ฉันสนใจการถ่ายรูป
? Do you mind ___ the window?|closing|to close|close|mind ตามด้วย -ing|ช่วยปิดหน้าต่างหน่อยได้ไหม
f He is afraid of [fly].|flying|หลังคำบุพบท of ใช้ -ing|เขากลัวการขึ้นเครื่องบิน

@ health-worker|แนะนำและบอกว่าต้องทำ|Should, must, have to|a2-3,a2-4
> *should* คือ ควร ใช้ให้คำแนะนำ *must* และ *have to* คือ ต้อง โดย have to มักเป็นกฎหรือความจำเป็นจากภายนอก
> จุดที่พลาดบ่อย *mustn't* แปลว่า ห้ามทำ แต่ *don't have to* แปลว่า ไม่จำเป็นต้องทำ (จะทำก็ได้)
T คำ|ความหมาย|ตัวอย่าง
t *should* / *shouldn't*|ควร / ไม่ควร|You should rest.
t *must* / *mustn't*|ต้อง / ห้าม|You mustn't smoke here.
t *have to*|ต้อง|I have to work.
t *don't have to*|ไม่จำเป็นต้อง|You don't have to pay.
o You *should see* a doctor.|คุณควรไปหาหมอ
o She *has to wear* a uniform.|เธอต้องใส่ชุดเครื่องแบบ
= You *mustn't park* here.|ห้ามจอดรถตรงนี้
= Tomorrow is Sunday. I *don't have to get up* early.|พรุ่งนี้วันอาทิตย์ ฉันไม่ต้องตื่นเช้า
x You should to rest.|You should rest.|หลัง should ไม่มี to
x He have to go now.|He has to go now.|he ใช้ has to
? You look tired. You ___ go to bed.|should|has to|mustn't|ให้คำแนะนำใช้ should|คุณดูเหนื่อย ควรไปนอนนะ
? The museum is free. You ___ pay.|don't have to|mustn't|shouldn't to|ไม่จำเป็นต้องจ่าย ไม่ใช่ห้ามจ่าย|พิพิธภัณฑ์เข้าฟรี คุณไม่ต้องจ่ายเงิน
? You ___ touch that. It's dangerous!|mustn't|don't have to|must|อันตราย จึงห้ามแตะ|ห้ามแตะสิ่งนั้น มันอันตราย
? My father ___ work on Saturdays.|has to|have to|must to|พ่อคนเดียว ใช้ has to|พ่อของฉันต้องทำงานวันเสาร์
? What should I ___?|do|to do|doing|หลัง should ใช้กริยารูปเดิม|ฉันควรทำอย่างไรดี
f Children shouldn't [eating] too many sweets.|eat|หลัง shouldn't ใช้กริยารูปเดิม|เด็ก ๆ ไม่ควรกินขนมหวานมากเกินไป

@ shopping-cart|มาก น้อย เกินไป พอ|Quantity, too and enough|a2-5,a2-2
> “มาก” กับ “น้อย” เลือกคำตามคำนาม *many, a few* ใช้กับสิ่งที่นับได้ *much, a little* ใช้กับสิ่งที่นับไม่ได้ ส่วน *a lot of* ใช้ได้ทั้งคู่
> *too* (เกินไป) อยู่หน้าคำคุณศัพท์ แต่ *enough* (พอ) อยู่หลังคำคุณศัพท์ และอยู่หน้าคำนาม
T ความหมาย|นับได้|นับไม่ได้
t มาก|*many* books|*much* time
t นิดหน่อย|*a few* books|*a little* time
t ถาม|How many books?|How much time?
o This bag is *too heavy*.|กระเป๋าใบนี้หนักเกินไป
o He is not *old enough* to drive.|เขาอายุไม่ถึงพอที่จะขับรถ
= We have *a few* minutes.|พวกเรามีเวลาไม่กี่นาที
= How *much* money do you need?|คุณต้องการเงินเท่าไร
x I don't have many money.|I don't have much money.|money นับไม่ได้ ใช้ much
x She isn't enough tall.|She isn't tall enough.|enough อยู่หลังคำคุณศัพท์
? How ___ people came to the party?|many|much|a lot|people นับได้ ใช้ many|มีคนมางานเลี้ยงกี่คน
? Add ___ salt to the soup.|a little|a few|many|salt นับไม่ได้ ใช้ a little|ใส่เกลือลงในซุปนิดหน่อย
? The tea is ___ hot to drink.|too|enough|much|too ... to แปลว่าเกินไปจนทำไม่ได้|ชาร้อนเกินกว่าจะดื่ม
? We don't have ___ for everyone.|enough chairs|chairs enough of|too chairs|enough อยู่หน้าคำนาม|พวกเรามีเก้าอี้ไม่พอสำหรับทุกคน
? There isn't ___ milk left.|much|many|a few|milk นับไม่ได้ ใช้ much|เหลือนมไม่มาก
f I have [a little] friends in Japan.|a few|friends นับได้ ใช้ a few|ฉันมีเพื่อนสองสามคนในญี่ปุ่น
`, b1: `
@ luggage|เคยทำ ทำแล้ว ทำมาจนถึงตอนนี้|Present perfect|b1-2,b1-6
> *have / has + กริยาช่อง 3* ใช้เชื่อมอดีตกับปัจจุบัน เช่น ประสบการณ์ที่เคยมี สิ่งที่เพิ่งเสร็จและมีผลตอนนี้ หรือสิ่งที่เริ่มในอดีตและยังเป็นอยู่
> บอกระยะเวลาด้วย *for* + ช่วงเวลา (for two years) และ *since* + จุดเริ่ม (since 2020) ถ้าระบุเวลาที่จบแล้ว เช่น yesterday, last year ต้องกลับไปใช้ past simple
T ใช้เมื่อ|คำที่มักเจอ|ตัวอย่าง
t ประสบการณ์|ever, never|I *have been* to Laos.
t เพิ่งเสร็จ ยังไม่เสร็จ|just, already, yet|She *has just left*.
t ยังเป็นอยู่|for, since|We *have lived* here for years.
o She *has never eaten* durian.|เธอไม่เคยกินทุเรียน
o I *have lost* my keys.|ฉันทำกุญแจหาย (และยังหาไม่เจอ)
= *Have* you *finished* yet?|คุณทำเสร็จหรือยัง
= We *have known* each other *since* 2015.|พวกเรารู้จักกันมาตั้งแต่ปี 2015
x I have seen him yesterday.|I saw him yesterday.|มี yesterday ต้องใช้ past simple
x I live here for ten years.|I have lived here for ten years.|เริ่มในอดีตและยังอยู่ ใช้ have + ช่อง 3
? He has worked here ___ January.|since|for|from|January เป็นจุดเริ่ม ใช้ since|เขาทำงานที่นี่มาตั้งแต่เดือนมกราคม
? ___ ever been to Chiang Mai?|Have you|Did you|Are you|ถามประสบการณ์ใช้ Have you ever|คุณเคยไปเชียงใหม่ไหม
? I ___ that film last week.|saw|have seen|have saw|last week จบไปแล้ว ใช้ past simple|ฉันดูหนังเรื่องนั้นเมื่อสัปดาห์ก่อน
? They haven't arrived ___.|yet|already|just|ประโยคปฏิเสธว่ายังไม่ ใช้ yet ท้ายประโยค|พวกเขายังมาไม่ถึง
? My sister has ___ a new job.|found|find|finds|หลัง has ใช้ช่อง 3 ของ find คือ found|น้องสาวของฉันได้งานใหม่แล้ว
f We have been married [since] six years.|for|six years เป็นช่วงเวลา ใช้ for|พวกเราแต่งงานกันมาหกปีแล้ว

@ cloud-with-lightning-and-rain|กำลังทำอยู่ แล้วอีกอย่างก็เกิด|Past continuous|b1-7
> *was / were + -ing* ใช้กับเหตุการณ์ที่ *กำลังดำเนินอยู่* ณ เวลาหนึ่งในอดีต ส่วนเหตุการณ์สั้น ๆ ที่เข้ามาแทรกใช้ past simple
> *when* มักนำหน้าเหตุการณ์สั้น ส่วน *while* มักนำหน้าเหตุการณ์ยาว ถ้าทำอะไรต่อ ๆ กันไป ใช้ past simple ทั้งหมด
T เหตุการณ์|รูป|ตัวอย่าง
t ยาว กำลังทำอยู่|was / were + *-ing*|I *was sleeping*
t สั้น เข้ามาแทรก|past simple|when the phone *rang*
t ยาวพร้อมกันสองอย่าง|ทั้งคู่ *-ing*|while she *was cooking*, I *was reading*
o I *was sleeping* when you *called*.|ฉันกำลังนอนอยู่ตอนที่คุณโทรมา
= While we *were walking*, it *started* to rain.|ขณะที่พวกเรากำลังเดินอยู่ ฝนก็เริ่มตก
= What *were* you *doing* at eight last night?|เมื่อคืนตอนสองทุ่มคุณกำลังทำอะไรอยู่
o They *were not listening* to the teacher.|พวกเขาไม่ได้ฟังครูอยู่ตอนนั้น
x When I arrived, she cooked dinner.|When I arrived, she was cooking dinner.|กำลังทำอยู่ตอนที่ฉันไปถึง ใช้ was + -ing
x I was knowing the truth.|I knew the truth.|know ไม่ใช้รูป -ing
? She ___ a shower when the lights went out.|was having|has|had been|กำลังทำอยู่แล้วไฟดับ|เธอกำลังอาบน้ำอยู่ตอนที่ไฟดับ
? While I was driving, I ___ a deer.|saw|was seeing|see|การเห็นเป็นเหตุการณ์สั้นที่แทรกเข้ามา|ขณะกำลังขับรถ ฉันเห็นกวางตัวหนึ่ง
? At six this morning they ___ still sleeping.|were|was|did|they ใช้ were + -ing|หกโมงเช้าวันนี้พวกเขายังนอนกันอยู่
? He got up, ___ dressed and went out.|got|was getting|gets|ทำต่อ ๆ กันไป ใช้ past simple ทั้งหมด|เขาลุกขึ้น แต่งตัว แล้วออกไป
? I met my husband ___ I was studying in London.|while|during|for|ตามด้วยประโยคใช้ while ส่วน during ตามด้วยคำนาม|ฉันเจอสามีตอนที่กำลังเรียนอยู่ลอนดอน
f He broke his leg while he [skied].|was skiing|หลัง while เป็นเหตุการณ์ที่กำลังดำเนินอยู่|เขาขาหักขณะกำลังเล่นสกี

@ clapper-board|ประธานถูกกระทำ|The passive|b1-4,b1-5,b1-8,b2-3
> ใช้ *be + กริยาช่อง 3* เมื่อประธานเป็นฝ่าย *ถูกกระทำ* หรือเมื่อไม่รู้หรือไม่สำคัญว่าใครทำ ต่างจากคำว่า “ถูก” ในภาษาไทยตรงที่ใช้กับเรื่องดีก็ได้
> เวลาของประโยคอยู่ที่ be ส่วนช่อง 3 ไม่เปลี่ยน ถ้าต้องการบอกผู้กระทำ ใช้ *by*
T เวลา|รูป|ตัวอย่าง
t ปัจจุบัน|am / is / are + ช่อง 3|It *is made* in Japan.
t อดีต|was / were + ช่อง 3|It *was built* in 1900.
t อนาคต|will be + ช่อง 3|It *will be sent* today.
o This bridge *was built* in 1932.|สะพานนี้สร้างขึ้นเมื่อปี 1932
o English *is spoken* in many countries.|มีการพูดภาษาอังกฤษในหลายประเทศ
= The winner *will be announced* tomorrow.|จะประกาศชื่อผู้ชนะพรุ่งนี้
= The song *was written by* a teenager.|เพลงนี้แต่งโดยวัยรุ่นคนหนึ่ง
x My bag was stole.|My bag was stolen.|ต้องใช้ช่อง 3 คือ stolen
x This house built in 1990.|This house was built in 1990.|บ้านสร้างตัวเองไม่ได้ ต้องมี was
? These cars ___ in Thailand.|are made|make|are making|รถถูกผลิต และมีหลายคัน|รถพวกนี้ผลิตในประเทศไทย
? The window ___ last night.|was broken|broke by|is broken|last night เป็นอดีต ใช้ was + ช่อง 3|หน้าต่างถูกทำแตกเมื่อคืน
? The meeting ___ next week.|will be held|will hold|is hold|อนาคตแบบถูกกระทำใช้ will be + ช่อง 3|การประชุมจะจัดขึ้นสัปดาห์หน้า
? Penicillin was discovered ___ Alexander Fleming.|by|from|with|บอกผู้กระทำใช้ by|เพนิซิลลินถูกค้นพบโดยอเล็กซานเดอร์ เฟลมมิง
? Someone ___ my bike yesterday!|stole|was stolen|is stolen|Someone เป็นผู้ลงมือทำ จึงใช้รูปปกติ|เมื่อวานมีคนขโมยจักรยานของฉัน
f The letters were [send] this morning.|sent|be ตามด้วยช่อง 3 คือ sent|จดหมายถูกส่งไปเมื่อเช้านี้

@ light-bulb|ถ้า... แล้วจะ...|Zero and first conditional|b1-4
> เงื่อนไขที่ *เป็นไปได้จริง* มีสองแบบ แบบแรกเป็นความจริงเสมอ ใช้ present simple ทั้งสองฝั่ง แบบที่สองเป็นเรื่องที่อาจเกิดในอนาคต ฝั่งผลใช้ *will*
> หลัง *if ไม่ใช้ will* แม้ภาษาไทยจะพูดว่า “ถ้าฝนจะตก” ส่วน *unless* แปลว่า ถ้าไม่ จึงไม่ต้องมี not ซ้ำ
T แบบ|ฝั่ง if|ฝั่งผล
t จริงเสมอ|If you *heat* ice,|it *melts*.
t อาจเกิดขึ้น|If it *rains*,|we *will stay* home.
t ถ้าไม่|Unless you *hurry*,|you *will miss* the bus.
o We *will go* swimming if it *is* sunny.|ถ้าแดดออกพวกเราจะไปว่ายน้ำ
= If you *mix* blue and yellow, you *get* green.|ถ้าผสมสีน้ำเงินกับสีเหลืองจะได้สีเขียว
= If you *see* Tom, *tell* him to call me.|ถ้าเจอทอม บอกให้เขาโทรหาฉันด้วย
o You *won't pass* unless you *study*.|คุณจะสอบไม่ผ่านถ้าไม่อ่านหนังสือ
x If it will rain, I will stay home.|If it rains, I will stay home.|หลัง if ไม่ใช้ will
x Unless you don't eat, you will be hungry.|Unless you eat, you will be hungry.|unless แปลว่าถ้าไม่อยู่แล้ว
? If she ___ now, she will catch the train.|leaves|will leave|left|หลัง if ใช้ present simple|ถ้าเธอออกตอนนี้จะทันรถไฟ
? If you don't water plants, they ___.|die|died|would die|ความจริงเสมอ ใช้ present simple ทั้งสองฝั่ง|ถ้าไม่รดน้ำต้นไม้ มันก็ตาย
? I ___ you if I hear any news.|will tell|told|would told|เรื่องที่อาจเกิดในอนาคต ฝั่งผลใช้ will|ถ้าได้ข่าวอะไรฉันจะบอกคุณ
? ___ we hurry, we'll be late.|Unless|If|When|ความหมายคือ ถ้าไม่รีบ|ถ้าไม่รีบ พวกเราจะสาย
? What will you do if you ___ your passport?|lose|will lose|lost|หลัง if ใช้ present simple|คุณจะทำอย่างไรถ้าทำพาสปอร์ตหาย
f If he [will call], I'll let you know.|calls|หลัง if ไม่ใช้ will|ถ้าเขาโทรมา ฉันจะบอกคุณ

@ rocket|เรื่องสมมติในตอนนี้|Second conditional and wish|b1-8
> ใช้พูดถึงสิ่งที่ *ไม่จริงหรือแทบเป็นไปไม่ได้* ในปัจจุบัน ใช้รูปอดีตทั้งที่ไม่ได้หมายถึงอดีต รูปอดีตในที่นี้บอกว่าห่างจากความจริง
> ฝั่งผลใช้ *would + กริยา* และกับ be นิยมใช้ *were* ได้กับทุกประธาน ส่วน *wish + อดีต* แปลว่า อยากให้เป็นแบบนั้น (แต่ไม่ได้เป็น)
T แบบ|รูป|ความหมายจริง
t If I *had* time, I *would help*.|if + อดีต, would|ตอนนี้ไม่มีเวลา
t If I *were* you, ...|ให้คำแนะนำ|ฉันไม่ใช่คุณ
t I *wish* I *had* a car.|wish + อดีต|ตอนนี้ไม่มีรถ
= If I *were* you, I *would apologise*.|ถ้าฉันเป็นคุณ ฉันจะขอโทษ
o I *would travel* if I *had* time.|ถ้ามีเวลาฉันจะไปเที่ยว
o She *wishes* she *could sing*.|เธออยากร้องเพลงเป็น
= What *would* you *do* if you *won* the lottery?|ถ้าถูกลอตเตอรี่คุณจะทำอะไร
x If I would have wings, I would fly.|If I had wings, I would fly.|หลัง if ไม่ใช้ would
x I wish I am rich.|I wish I were rich.|หลัง wish ใช้รูปอดีต
? If I ___ his number, I would call him.|knew|know|would know|ความจริงคือไม่รู้เบอร์ ใช้ if + อดีต|ถ้ารู้เบอร์เขา ฉันก็จะโทรหา
? We ___ happier if we lived by the sea.|would be|will be|are|เรื่องสมมติ ฝั่งผลใช้ would|พวกเราคงมีความสุขกว่านี้ถ้าได้อยู่ริมทะเล
? I wish it ___ so hot today.|weren't|isn't|won't be|ความจริงคือร้อน wish ตามด้วยอดีต|ฉันอยากให้วันนี้ไม่ร้อนขนาดนี้
? If I ___ you, I'd take the job.|were|am|would be|สำนวนให้คำแนะนำคือ If I were you|ถ้าฉันเป็นคุณ ฉันจะรับงานนั้น
? Where would you live if you ___ choose any country?|could|can|will|รูปอดีตของ can คือ could|ถ้าเลือกประเทศไหนก็ได้ คุณจะอยู่ที่ไหน
f If cats [can] talk, what would they say?|could|เรื่องสมมติ ใช้รูปอดีต could|ถ้าแมวพูดได้ มันจะพูดว่าอะไร

@ link|ขยายคำนามด้วย who, which, that|Relative clauses|b1-5,b1-7
> คำว่า “ที่” หรือ “ซึ่ง” ในภาษาไทย ภาษาอังกฤษเลือกตามคำนามข้างหน้า *who* สำหรับคน *which* สำหรับสิ่งของ *that* ใช้ได้ทั้งคู่ *where* สำหรับสถานที่ และ *whose* บอกความเป็นเจ้าของ
> เมื่อ who หรือ which แทนประธานหรือกรรมไปแล้ว *ห้ามใส่ he, she, it ซ้ำ* ถ้ามันเป็นกรรมจะละทิ้งได้ เช่น the book (that) I read
T คำ|ใช้กับ|ตัวอย่าง
t *who / that*|คน|the man *who* lives here
t *which / that*|สิ่งของ|the bus *that* goes to town
t *where*|สถานที่|the town *where* I was born
t *whose*|เจ้าของ|the girl *whose* bag was lost
= The woman *who* called you is my boss.|ผู้หญิงที่โทรหาคุณคือหัวหน้าของฉัน
o This is the café *where* we met.|นี่คือร้านกาแฟที่พวกเราเจอกันครั้งแรก
= I lost the pen *that* you gave me.|ฉันทำปากกาที่คุณให้หาย
o I know a man *whose* son is famous.|ฉันรู้จักผู้ชายที่ลูกชายมีชื่อเสียง
x The film that I saw it was boring.|The film that I saw was boring.|that แทนหนังแล้ว ไม่ต้องมี it
x The man which lives next door is a cook.|The man who lives next door is a cook.|คนใช้ who
? I have a friend ___ speaks five languages.|who|which|whose|ขยายคน ใช้ who|ฉันมีเพื่อนที่พูดได้ห้าภาษา
? The shop ___ sells fresh bread is closed.|that|where|who|ร้านเป็นประธานของ sells จึงใช้ that|ร้านที่ขายขนมปังสดปิดแล้ว
? That's the hotel ___ we stayed last year.|where|which|that is|พักที่โรงแรม ใช้ where แทน at which|นั่นคือโรงแรมที่พวกเราพักเมื่อปีก่อน
? She's the student ___ phone rang in class.|whose|who|who's|โทรศัพท์ของเธอ ใช้ whose|เธอคือนักเรียนที่โทรศัพท์ดังในห้องเรียน
? The cake you made ___ delicious.|was|it was|which was|ประธานคือ the cake ไม่ต้องมี it ซ้ำ|เค้กที่คุณทำอร่อยมาก
f The people [which] live upstairs are noisy.|who|people คือคน ใช้ who|คนที่อยู่ชั้นบนเสียงดัง

@ astonished-face|bored หรือ boring และคำลงท้าย -ly|Adjectives and adverbs|b1-1,b1-2,b1-3
> คำคุณศัพท์คู่ *-ed* กับ *-ing* มาจากกริยาเดียวกันแต่ความหมายต่างกัน -ed คือคนที่ *รู้สึก* ส่วน -ing คือสิ่งที่ *ทำให้รู้สึก* ถ้าพูดว่า I am boring จะแปลว่า ฉันเป็นคนน่าเบื่อ
> คำคุณศัพท์ขยายคำนาม ส่วนคำกริยาวิเศษณ์ (มักลงท้าย *-ly*) ขยายกริยา แต่หลัง *be, feel, look, sound, taste* ใช้คำคุณศัพท์
T แบบ|ตัวอย่าง|ความหมาย
t *-ed*|I am *bored*.|ฉันรู้สึกเบื่อ
t *-ing*|The film is *boring*.|หนังน่าเบื่อ
t *-ly*|She sings *beautifully*.|เธอร้องเพลงเพราะ
t ไม่เติม -ly|drive *fast*, work *hard*|ขับเร็ว ทำงานหนัก
o We were *surprised* by the news.|พวกเราประหลาดใจกับข่าวนั้น
= It was a very *tiring* day.|เป็นวันที่เหนื่อยมาก
o He speaks English *well*.|เขาพูดภาษาอังกฤษได้ดี
= You look *tired*.|คุณดูเหนื่อยนะ
x I am very exciting.|I am very excited.|ตัวเราเป็นฝ่ายรู้สึก ใช้ -ed
x She drives careful.|She drives carefully.|ขยายกริยา drives ใช้ -ly
? The lesson was so ___ that I fell asleep.|boring|bored|bore|บทเรียนเป็นสิ่งที่ทำให้เบื่อ|บทเรียนน่าเบื่อมากจนฉันหลับ
? I'm ___ in Thai history.|interested|interesting|interest|คนรู้สึกสนใจ ใช้ interested in|ฉันสนใจประวัติศาสตร์ไทย
? Please speak more ___.|slowly|slow|slowness|ขยายกริยา speak ใช้ -ly|กรุณาพูดช้าลงหน่อย
? This soup tastes ___.|good|well|goodly|หลัง taste ใช้คำคุณศัพท์|ซุปนี้อร่อย
? She works very ___.|hard|hardly|harder|hard เป็นกริยาวิเศษณ์ได้เลย ส่วน hardly แปลว่าแทบไม่|เธอทำงานหนักมาก
f The team played very [good].|well|ขยายกริยา played ใช้ well|ทีมเล่นได้ดีมาก

@ detective|เดาจากหลักฐาน|must, might, can't|b1-7
> ใช้คำเหล่านี้บอกว่าเรา *มั่นใจแค่ไหน* กับการเดา must คือมั่นใจว่าใช่ might, may, could คืออาจจะ และ can't คือมั่นใจว่าไม่ใช่
> เดาเรื่องปัจจุบันใช้ *+ กริยารูปเดิม* เดาเรื่องอดีตใช้ *+ have + ช่อง 3* ระวังว่าตรงข้ามของ must แบบเดาคือ can't ไม่ใช่ mustn't
T ความมั่นใจ|ปัจจุบัน|อดีต
t ต้องใช่แน่|*must* be|*must have* been
t อาจจะ|*might* be|*might have* been
t เป็นไปไม่ได้|*can't* be|*can't have* been
o You *must be* hungry after that walk.|เดินมาขนาดนั้นคุณต้องหิวแน่
= She *might be* at the library.|เธออาจจะอยู่ที่ห้องสมุด
= That *can't be* Tom. He's in Japan.|นั่นไม่ใช่ทอมแน่ เขาอยู่ญี่ปุ่น
o I *must have left* my phone at home.|ฉันต้องลืมโทรศัพท์ไว้ที่บ้านแน่ ๆ
x He mustn't be her father. He's too young.|He can't be her father. He's too young.|มั่นใจว่าไม่ใช่ ใช้ can't
x She must forgot.|She must have forgotten.|เดาเรื่องอดีตใช้ must have + ช่อง 3
? The lights are off. They ___ be out.|must|can't|mustn't|ไฟปิดเป็นหลักฐานชัด จึงมั่นใจว่าใช่|ไฟปิดอยู่ พวกเขาต้องออกไปข้างนอกแน่
? I'm not sure, but it ___ rain later.|might|must|can't|ไม่แน่ใจ ใช้ might|ฉันไม่แน่ใจ แต่เดี๋ยวฝนอาจจะตก
? You just ate! You ___ be hungry.|can't|must|might|เพิ่งกินไป จึงเป็นไปไม่ได้|คุณเพิ่งกินเอง ไม่น่าหิวได้
? The ground is wet. It must ___ last night.|have rained|rain|rained|เดาเรื่องเมื่อคืน ใช้ must have + ช่อง 3|พื้นเปียก เมื่อคืนฝนต้องตกแน่
? He isn't answering. He ___ be driving.|could|can't to|must to|อาจจะเป็นไปได้ ใช้ could + กริยา|เขาไม่รับสาย อาจจะขับรถอยู่
f She might [has] missed the bus.|have|หลัง might ใช้ have เสมอ แม้ประธานเป็น she|เธออาจจะตกรถเมล์
`, b2: `
@ speaking-head|เล่าต่อว่าใครพูดอะไร|Reported speech|b2-1,b2-4
> เมื่อเล่าคำพูดของคนอื่น กริยามักถอยไปเป็นอดีตหนึ่งขั้น คำสรรพนามและคำบอกเวลาเปลี่ยนตามมุมของผู้เล่า ถ้าสิ่งที่พูดยังเป็นจริงอยู่ จะไม่ถอยเวลาก็ได้
> *say* ไม่ต้องมีคนฟัง แต่ *tell* ต้องมีคนฟังตามทันที ส่วนการเล่าคำถามให้เรียงแบบ *ประโยคบอกเล่า* และใช้ if หรือ whether กับคำถามใช่หรือไม่
T คำพูดเดิม|เมื่อเล่าต่อ
t "I *am* tired."|She said she *was* tired.
t "I *will* help."|He said he *would* help.
t "I *have seen* it."|She said she *had seen* it.
t "Where *do you live*?"|He asked where I *lived*.
o He *told me* that he *was* busy.|เขาบอกฉันว่าเขายุ่ง
o She *asked* where I *lived*.|เธอถามว่าฉันอยู่ที่ไหน
= They *asked if* we *had* a reservation.|พวกเขาถามว่าเราจองไว้หรือเปล่า
= The doctor *told her to rest*.|หมอบอกให้เธอพักผ่อน
x He said me that he was ill.|He told me that he was ill.|มีคนฟังตามทันที ใช้ tell
x She asked me where was the station.|She asked me where the station was.|เล่าคำถามให้เรียงแบบประโยคบอกเล่า
? "I will call you." He said he ___ me.|would call|will calling|calling|will ถอยเป็น would|เขาบอกว่าจะโทรหาฉัน
? She ___ us that the shop was closed.|told|said|spoke|มี us ตามทันที ใช้ told|เธอบอกพวกเราว่าร้านปิดแล้ว
? I asked him what time ___.|it was|was it|is it|เล่าคำถามให้วางประธานหน้ากริยา|ฉันถามเขาว่ากี่โมงแล้ว
? He wanted to know ___ I could swim.|whether|that|what|คำถามใช่หรือไม่ใช้ if หรือ whether|เขาอยากรู้ว่าฉันว่ายน้ำเป็นหรือเปล่า
? The teacher told us ___ late.|not to be|don't be|to not being|เล่าคำสั่งห้ามใช้ told + คน + not to|ครูบอกพวกเราว่าอย่ามาสาย
f She [said] me a secret.|told|มีคนฟังตามทันที ใช้ told|เธอเล่าความลับให้ฉันฟัง

@ hourglass-done|เกิดก่อนอีกเหตุการณ์ในอดีต|Past perfect|b2-8
> *had + ช่อง 3* ใช้เมื่อเล่าเรื่องอดีตอยู่แล้ว และต้องการย้อนไปบอกสิ่งที่ *เกิดก่อนหน้านั้นอีก* ช่วยให้ผู้ฟังรู้ลำดับ
> ถ้าเล่าตามลำดับอยู่แล้ว หรือมี before, after บอกชัดเจน ใช้ past simple ก็พอ ส่วน *had been + -ing* เน้นว่าทำต่อเนื่องมาก่อนหน้านั้น
T รูป|ตัวอย่าง|ลำดับ
t past simple|the film *started*|เกิดทีหลัง
t *had* + ช่อง 3|we *had arrived*|เกิดก่อน
t *had been* + -ing|I *had been waiting* for an hour|ทำต่อเนื่องมาก่อน
o The train *had left* when we *arrived*.|รถไฟออกไปแล้วตอนที่พวกเราไปถึง
= She was upset because she *had lost* her ring.|เธอเสียใจเพราะทำแหวนหายไปก่อนหน้านั้น
o I *had never flown* before that trip.|ก่อนทริปนั้นฉันไม่เคยขึ้นเครื่องบินมาก่อน
= He was tired because he *had been driving* all day.|เขาเหนื่อยเพราะขับรถมาทั้งวัน
x When I got home, my family already ate.|When I got home, my family had already eaten.|กินเสร็จก่อนที่ฉันจะถึงบ้าน
x She had went out.|She had gone out.|หลัง had ใช้ช่อง 3 คือ gone
? I couldn't get in because I ___ my key.|had forgotten|have forgotten|forget|ลืมกุญแจก่อน แล้วจึงเข้าบ้านไม่ได้|ฉันเข้าบ้านไม่ได้เพราะลืมกุญแจ
? By the time we got there, the shop ___.|had closed|has closed|closes|ปิดไปก่อนที่เราจะไปถึง|กว่าพวกเราจะไปถึง ร้านก็ปิดไปแล้ว
? They ___ for two hours when help finally came.|had been waiting|are waiting|have been waiting|รอต่อเนื่องมาก่อนเหตุการณ์ในอดีต|พวกเขารอมาสองชั่วโมงกว่าความช่วยเหลือจะมาถึง
? She recognised him because they ___ before.|had met|have met|meet|เคยเจอกันก่อนที่จะจำได้|เธอจำเขาได้เพราะเคยเจอกันมาก่อน
? He opened the door, ___ in and sat down.|walked|had walked|has walked|เล่าตามลำดับ ใช้ past simple|เขาเปิดประตู เดินเข้ามา แล้วนั่งลง
f The match had [began] before we found our seats.|begun|ช่อง 3 ของ begin คือ begun|การแข่งขันเริ่มไปแล้วก่อนที่พวกเราจะหาที่นั่งเจอ

@ crystal-ball|ย้อนอดีตไม่ได้แล้ว|Third conditional|b2-8
> ใช้สมมติสิ่งที่ *ตรงข้ามกับอดีตที่เกิดขึ้นจริง* มักแสดงความเสียดายหรือโล่งใจ ฝั่ง if ใช้ *had + ช่อง 3* ฝั่งผลใช้ *would have + ช่อง 3*
> ถ้าอดีตส่งผลมาถึง *ตอนนี้* ให้ผสมกัน คือ if + had + ช่อง 3 แล้วฝั่งผลใช้ would + กริยา ส่วน wish + had + ช่อง 3 คือเสียดายเรื่องที่ผ่านไปแล้ว
T แบบ|ฝั่ง if|ฝั่งผล
t อดีต → อดีต|If I *had known*,|I *would have come*.
t อดีต → ตอนนี้|If I *had slept*,|I *would feel* better now.
t เสียดาย|I *wish* I *had studied*.|(แต่ไม่ได้เรียน)
= If we *had left* earlier, we *would have caught* the train.|ถ้าออกเร็วกว่านี้พวกเราคงทันรถไฟ
o She *would have passed* if she *had studied*.|เธอคงสอบผ่านถ้าได้อ่านหนังสือ
= If he *had saved* money, he *would be* rich now.|ถ้าเขาเก็บเงินไว้ ตอนนี้คงรวยแล้ว
o I *wish* I *had listened* to you.|ฉันน่าจะฟังคุณ
x If I would have known, I would have helped.|If I had known, I would have helped.|หลัง if ใช้ had + ช่อง 3 ไม่ใช้ would
x If she had asked, I would helped her.|If she had asked, I would have helped her.|เรื่องอดีต ฝั่งผลต้องมี have
? If you ___ me, I would have picked you up.|had called|called|would have called|สมมติเรื่องอดีต ใช้ had + ช่อง 3|ถ้าคุณโทรมา ฉันคงไปรับคุณ
? We ___ lost if we had used a map.|wouldn't have got|won't get|didn't get|ผลในอดีตใช้ would not have + ช่อง 3|พวกเราคงไม่หลงถ้าใช้แผนที่
? If I had taken that job, I ___ in Tokyo now.|would be living|would have lived|had lived|now บอกผลในปัจจุบัน จึงใช้ would|ถ้ารับงานนั้น ตอนนี้ฉันคงอยู่โตเกียว
? I wish I ___ that email yesterday.|hadn't sent|didn't send|haven't sent|เสียดายเรื่องเมื่อวาน ใช้ wish + had + ช่อง 3|ฉันไม่น่าส่งอีเมลนั้นเมื่อวานเลย
? He might have won if he ___ hurt.|hadn't been|isn't|wouldn't be|ความจริงคือเขาบาดเจ็บ ใช้ hadn't been|เขาอาจจะชนะถ้าไม่บาดเจ็บ
f If they had [knew], they would have told us.|known|หลัง had ใช้ช่อง 3 คือ known|ถ้าพวกเขารู้ก็คงบอกเราแล้ว

@ pensive-face|น่าจะทำ ไม่น่าทำ|should have, could have|b2-8,b2-1
> *กริยาช่วย + have + ช่อง 3* ใช้มองย้อนกลับไปที่อดีต should have คือควรทำแต่ไม่ได้ทำ shouldn't have คือไม่ควรทำแต่ทำไปแล้ว
> *could have* คือทำได้หรือเกิดขึ้นได้ แต่ไม่ได้เกิด ส่วน *needn't have* คือทำไปแล้วทั้งที่ไม่จำเป็น เวลาพูดมักย่อเป็น should've, could've (ไม่ใช่ should of)
T รูป|ความหมาย|ความจริง
t *should have* + ช่อง 3|น่าจะทำ|ไม่ได้ทำ
t *shouldn't have* + ช่อง 3|ไม่น่าทำเลย|ทำไปแล้ว
t *could have* + ช่อง 3|ทำได้ อาจเกิดได้|ไม่ได้เกิด
t *needn't have* + ช่อง 3|ไม่ต้องทำก็ได้|ทำไปแล้ว
o You *should have told* me earlier.|คุณน่าจะบอกฉันให้เร็วกว่านี้
o I *shouldn't have eaten* so much.|ฉันไม่น่ากินเยอะขนาดนี้เลย
= That was dangerous. You *could have been* hurt.|อันตรายมาก คุณอาจจะบาดเจ็บได้
= You *needn't have brought* any food.|คุณไม่เห็นต้องเอาอาหารมาเลย
x I should went to bed earlier.|I should have gone to bed earlier.|เรื่องอดีตต้องมี have + ช่อง 3
x You should of asked.|You should have asked.|เสียงคล้ายกัน แต่ต้องเขียน have
? I failed. I ___ harder.|should have studied|should study|must have studied|เสียดายที่ไม่ได้ทำในอดีต|ฉันสอบตก ฉันน่าจะอ่านหนังสือหนักกว่านี้
? She's crying. You ___ said that.|shouldn't have|shouldn't|mustn't|พูดไปแล้วและไม่ควรพูด|เธอร้องไห้แล้ว คุณไม่น่าพูดแบบนั้นเลย
? Why did you take a taxi? I ___ you!|could have driven|can drive|could drove|ทำได้ในอดีตแต่ไม่ได้ทำ|ทำไมนั่งแท็กซี่ล่ะ ฉันขับไปส่งก็ได้
? We ___ hurried. The film started late.|needn't have|couldn't have|shouldn't|รีบไปแล้วทั้งที่ไม่จำเป็น|พวกเราไม่ต้องรีบก็ได้ หนังเริ่มช้า
? They should have ___ by now.|arrived|arrive|arriving|หลัง have ใช้ช่อง 3|ป่านนี้พวกเขาน่าจะถึงแล้ว
f He could [has] called us.|have|หลัง could ใช้ have เสมอ|เขาโทรหาเราก็ได้แท้ ๆ

@ no-smoking|ความหมายเปลี่ยนเมื่อใช้ to หรือ -ing|Gerund or infinitive|b2-1,b2-2,b2-5,b2-8,b2-6
> กริยาบางคำใช้ได้ทั้ง to และ -ing แต่ *ความหมายไม่เหมือนกัน* หลักจำคือ -ing มักมองย้อนกลับไปที่สิ่งที่ทำแล้ว ส่วน to มักมองไปข้างหน้าว่าจะทำ
> ระวัง to ที่เป็นคำบุพบท ต้องตามด้วย *-ing* เช่น look forward to, be used to, object to
T กริยา|+ -ing|+ to
t *stop*|เลิกทำสิ่งนั้น|หยุดเพื่อไปทำสิ่งนั้น
t *remember / forget*|จำได้ว่าเคยทำ|ไม่ลืมที่จะทำ
t *try*|ลองทำดู|พยายามทำ
t *regret*|เสียใจที่ทำไป|เสียใจที่ต้องแจ้ง
o He *stopped smoking* last year.|เขาเลิกบุหรี่เมื่อปีที่แล้ว
= We *stopped to buy* some water.|พวกเราแวะซื้อน้ำ
= I *remember meeting* her in Paris.|ฉันจำได้ว่าเคยเจอเธอที่ปารีส
o I'm *looking forward to seeing* you.|ฉันตั้งตารอที่จะได้เจอคุณ
x I look forward to hear from you.|I look forward to hearing from you.|to ในสำนวนนี้เป็นคำบุพบท ใช้ -ing
x Please remember locking the door.|Please remember to lock the door.|ยังไม่ได้ทำ เตือนให้ทำ ใช้ to
? Don't forget ___ the lights off.|to turn|turning|turn|เตือนให้ทำในอนาคต ใช้ to|อย่าลืมปิดไฟ
? I'll never forget ___ the sea for the first time.|seeing|to see|see|นึกถึงสิ่งที่เคยเกิดแล้ว ใช้ -ing|ฉันไม่มีวันลืมตอนที่เห็นทะเลครั้งแรก
? If the door is stuck, try ___ it hard.|pushing|to pushing|pushed|ลองทำดูว่าได้ผลไหม ใช้ -ing|ถ้าประตูติด ลองผลักแรง ๆ ดู
? She is used to ___ up early.|getting|get|got|be used to แปลว่าเคยชิน ตามด้วย -ing|เธอชินกับการตื่นเช้า
? He avoided ___ my question.|answering|to answer|answer|avoid ตามด้วย -ing เสมอ|เขาเลี่ยงที่จะตอบคำถามของฉัน
f We object to [pay] extra.|paying|to หลัง object เป็นคำบุพบท ใช้ -ing|พวกเราไม่เห็นด้วยที่ต้องจ่ายเพิ่ม

@ hammer-and-wrench|ให้คนอื่นทำให้|Causatives|b2-7
> “ฉันไปตัดผม” ในภาษาไทยไม่ได้บอกว่าใครตัด แต่ I cut my hair แปลว่า *ตัดเอง* ถ้าให้ช่างทำให้ ใช้ *have / get + สิ่งของ + ช่อง 3*
> ถ้าพูดถึงคนที่เราให้ทำ รูปกริยาต่างกันตามคำ *make, have, let* + คน + กริยารูปเดิม แต่ *get* + คน + to + กริยา
T รูป|ความหมาย|ตัวอย่าง
t *have* + ของ + ช่อง 3|จ้างหรือให้คนอื่นทำ|have my car *repaired*
t *make* + คน + กริยา|บังคับให้ทำ|make him *apologise*
t *let* + คน + กริยา|อนุญาตให้ทำ|let me *go*
t *get* + คน + to|โน้มน้าวให้ทำ|get her *to help*
o I *had my hair cut* yesterday.|เมื่อวานฉันไปตัดผมมา
= We need to *get the roof fixed*.|พวกเราต้องให้ช่างมาซ่อมหลังคา
o My parents *let me stay* up late.|พ่อแม่ให้ฉันนอนดึกได้
= I finally *got him to agree*.|ในที่สุดฉันก็ทำให้เขายอมตกลงได้
x She made me to cry.|She made me cry.|หลัง make + คน ไม่มี to
x I repaired my car at the garage. (ช่างซ่อม)|I had my car repaired at the garage.|ช่างเป็นคนซ่อม ใช้ have + ของ + ช่อง 3
? I must have my passport ___.|renewed|renew|renewing|พาสปอร์ตถูกต่ออายุโดยเจ้าหน้าที่ ใช้ช่อง 3|ฉันต้องไปต่ออายุพาสปอร์ต
? The teacher made us ___ the essay again.|write|to write|writing|make + คน + กริยารูปเดิม|ครูให้พวกเราเขียนเรียงความใหม่
? How did you get the baby ___?|to sleep|sleep|slept|get + คน + to + กริยา|คุณทำให้เด็กหลับได้อย่างไร
? They had their house ___ blue.|painted|paint|to paint|จ้างคนทาสี ใช้ have + ของ + ช่อง 3|พวกเขาให้ช่างทาบ้านเป็นสีฟ้า
? My boss never lets us ___ early.|leave|to leave|leaving|let + คน + กริยารูปเดิม|หัวหน้าไม่เคยให้พวกเรากลับก่อนเวลา
f She got her brother [carry] the bags.|to carry|get + คน ต้องมี to|เธอให้น้องชายช่วยถือกระเป๋า

@ classical-building|ขยายความเพิ่มด้วยเครื่องหมายจุลภาค|Non-defining relative clauses|b2-7
> ถ้าส่วนขยาย *จำเป็น* เพื่อรู้ว่าหมายถึงใคร ไม่ใส่จุลภาค แต่ถ้าเป็นข้อมูล *เพิ่มเติม* ตัดออกแล้วยังรู้ว่าหมายถึงใคร ให้คั่นด้วยจุลภาค
> แบบมีจุลภาค *ใช้ that ไม่ได้* และละ who, which ไม่ได้ นอกจากนี้ *, which* ยังใช้พูดถึงเรื่องทั้งประโยคข้างหน้าได้ด้วย
T แบบ|จุลภาค|ใช้ that
t ข้อมูลจำเป็น|ไม่มี|ได้
t ข้อมูลเพิ่มเติม|มี|ไม่ได้
t ขยายทั้งประโยค|, *which*|ไม่ได้
= My mother, *who* is 70, still swims every day.|แม่ของฉันซึ่งอายุ 70 ยังว่ายน้ำทุกวัน
= The museum, *which* opened in 1950, is free.|พิพิธภัณฑ์ซึ่งเปิดเมื่อปี 1950 เข้าชมฟรี
o He passed the exam, *which* surprised everyone.|เขาสอบผ่าน ซึ่งทำให้ทุกคนประหลาดใจ
o She has two sons, *both of whom* are doctors.|เธอมีลูกชายสองคน ซึ่งเป็นหมอทั้งคู่
x Bangkok, that is the capital, is busy.|Bangkok, which is the capital, is busy.|มีจุลภาคแล้วใช้ that ไม่ได้
x It rained all day, what ruined our plan.|It rained all day, which ruined our plan.|ขยายทั้งประโยคใช้ which
? My boss, ___ is from Canada, speaks Thai.|who|that|which|ข้อมูลเพิ่มเติมของคน ใช้ who|หัวหน้าของฉันซึ่งมาจากแคนาดาพูดไทยได้
? The train was late, ___ made me miss the meeting.|which|that|what|ขยายทั้งประโยคข้างหน้า ใช้ which|รถไฟมาสาย ซึ่งทำให้ฉันพลาดประชุม
? This novel, ___ I read in one day, won a prize.|which|that|it|มีจุลภาคคั่น ใช้ that ไม่ได้|นิยายเรื่องนี้ซึ่งฉันอ่านจบในวันเดียวได้รับรางวัล
? He has many friends, most of ___ live abroad.|whom|who|them|หลังคำบุพบท of ใช้ whom|เขามีเพื่อนหลายคน ส่วนใหญ่อยู่ต่างประเทศ
? Picasso, ___ paintings are famous, was Spanish.|whose|who|which|ภาพวาดของเขา ใช้ whose|ปีกัสโซซึ่งมีภาพวาดโด่งดังเป็นชาวสเปน
f Her car, [that] is very old, never breaks down.|which|มีจุลภาคคั่น ใช้ which แทน that|รถของเธอซึ่งเก่ามากไม่เคยเสียเลย

@ balance-scale|เชื่อมความขัดแย้งและเหตุผล|although, despite, however|b2-1,b2-5
> คำว่า “แม้ว่า” และ “แต่” มีหลายคำ ต้องดูว่า *ข้างหลังเป็นอะไร* although ตามด้วยประโยค ส่วน despite และ in spite of ตามด้วยคำนามหรือ -ing
> *however* เริ่มประโยคใหม่และมีจุลภาคตามหลัง ภาษาไทยพูด “ถึงแม้...แต่...” ได้ แต่ภาษาอังกฤษใช้ although *หรือ* but อย่างเดียว
T คำ|ตามด้วย|ตัวอย่าง
t *although, even though*|ประโยค|although it was late
t *despite, in spite of*|คำนาม, -ing|despite the rain
t *because*|ประโยค|because it rained
t *because of, due to*|คำนาม|because of the rain
= *Although* he was ill, he went to work.|ถึงแม้เขาป่วย เขาก็ไปทำงาน
o We went out *despite* the heavy rain.|พวกเราออกไปข้างนอกทั้งที่ฝนตกหนัก
= The hotel was cheap. *However*, it was very clean.|โรงแรมราคาถูก อย่างไรก็ตาม มันสะอาดมาก
o The flight was cancelled *because of* fog.|เที่ยวบินถูกยกเลิกเพราะหมอก
x Although it was cold, but we swam.|Although it was cold, we swam.|มี although แล้วไม่ต้องมี but
x Despite he was tired, he kept going.|Despite being tired, he kept going.|despite ตามด้วยคำนามหรือ -ing
? ___ the traffic, we arrived on time.|Despite|Although|However|the traffic เป็นคำนาม ใช้ despite|ทั้งที่รถติด พวกเราก็ไปถึงตรงเวลา
? ___ she is only ten, she speaks four languages.|Although|Despite|However|ข้างหลังเป็นประโยค ใช้ although|ถึงแม้เธออายุแค่สิบขวบ แต่พูดได้สี่ภาษา
? The plan is risky. ___, it might work.|However|Although|Despite|เริ่มประโยคใหม่และมีจุลภาคตาม|แผนนี้เสี่ยง อย่างไรก็ตาม มันอาจได้ผล
? The match was stopped ___ bad weather.|due to|because|although|bad weather เป็นคำนาม ใช้ due to|การแข่งขันหยุดลงเพราะอากาศไม่ดี
? In spite of ___ hard, he failed.|studying|he studied|study|in spite of ตามด้วย -ing|ทั้งที่ตั้งใจเรียน เขาก็สอบตก
f She stayed home [because] her cold.|because of|her cold เป็นคำนาม ใช้ because of|เธออยู่บ้านเพราะเป็นหวัด
`, c1: `
@ star-struck|สลับคำเพื่อเน้น|Negative inversion|c1-8
> เมื่อยกคำที่มีความหมายปฏิเสธหรือจำกัด เช่น *never, rarely, not only, only after, little* มาไว้ต้นประโยค ต้อง *สลับกริยาช่วยมาไว้หน้าประธาน* เหมือนประโยคคำถาม ใช้ในงานเขียนและคำพูดที่เป็นทางการ
> ถ้าประโยคเดิมไม่มีกริยาช่วย ให้เติม do, does, did ส่วน only after, only when, not until ให้สลับใน *ประโยคหลัก* ไม่ใช่ส่วนที่ตามมาทันที
T แบบปกติ|แบบเน้น
t I have *never* seen...|*Never have I* seen...
t She *rarely* complains.|*Rarely does she* complain.
t He not only sings...|*Not only does he* sing...
t I understood *only when*...|*Only when* it ended *did I* understand.
o *Never have I felt* so proud.|ฉันไม่เคยภูมิใจขนาดนี้มาก่อน
o *Rarely does he admit* his mistakes.|น้อยครั้งนักที่เขาจะยอมรับผิด
= *Not only did she win*, but she also broke the record.|เธอไม่เพียงชนะ แต่ยังทำลายสถิติด้วย
= *Only when* I got home *did I realise* my mistake.|กว่าจะรู้ตัวว่าทำพลาดก็ตอนที่ถึงบ้านแล้ว
x Never I have seen such a mess.|Never have I seen such a mess.|ขึ้นต้นด้วย Never ต้องสลับ have มาหน้า I
x Only after he left we spoke.|Only after he left did we speak.|ขึ้นต้นด้วย Only after ต้องสลับในประโยคหลัก จึงเป็น did we speak
? Seldom ___ such an honest answer.|do we hear|we hear|we do hear|Seldom มีความหมายปฏิเสธ ต้องสลับและเติม do|น้อยครั้งนักที่เราจะได้ยินคำตอบที่จริงใจขนาดนี้
? Not until midnight ___ home.|did they get|they got|they did get|Not until + เวลา แล้วสลับในประโยคหลัก|กว่าพวกเขาจะถึงบ้านก็เที่ยงคืน
? No sooner had we sat down ___ the phone rang.|than|when|that|สำนวนคือ No sooner ... than|พวกเราเพิ่งนั่งลง โทรศัพท์ก็ดัง
? Under no circumstances ___ this door.|should you open|you should open|you open|วลีปฏิเสธขึ้นต้น ต้องสลับ should|ไม่ว่ากรณีใดก็ห้ามเปิดประตูนี้
? Only by working together ___ succeed.|can we|we can|we could|Only by ขึ้นต้น ต้องสลับ can|มีแต่ต้องร่วมมือกันเท่านั้นเราจึงจะสำเร็จ
f Little [he knew] that he was being watched.|did he know|Little ขึ้นต้น ต้องสลับและเติม did|เขาแทบไม่รู้เลยว่ากำลังถูกจับตามอง

@ bullseye|เน้นส่วนที่สำคัญของประโยค|Cleft sentences|c1-6,c1-1
> ภาษาไทยเน้นด้วยคำว่า “ต่างหาก” หรือ “สิ่งที่...คือ” ภาษาอังกฤษแบ่งประโยคออกเป็นสองส่วน แบบแรกคือ *It is / was + สิ่งที่เน้น + that / who*
> แบบที่สองคือ *What + ประโยค + is / was* ใช้เน้นข้อมูลที่อยู่ท้ายประโยค และ *All + ประโยค + is* แปลว่า ทั้งหมดที่...ก็คือ
T แบบ|ตัวอย่าง
t ปกติ|Tom broke the window.
t It ... that / who|*It was Tom who* broke the window.
t What ... is / was|*What I need is* a holiday.
t All ... is / was|*All I want is* some sleep.
o *It was* the noise *that woke* me.|เสียงดังนั่นแหละที่ปลุกฉัน
o *What* I *like is* the simple design.|สิ่งที่ฉันชอบคือดีไซน์ที่เรียบง่าย
= *It was* in Paris *that* they first met.|พวกเขาพบกันครั้งแรกที่ปารีสต่างหาก
= *What* she *did was* call the police.|สิ่งที่เธอทำคือโทรแจ้งตำรวจ
x That I need is more time.|What I need is more time.|“สิ่งที่” ขึ้นต้นประโยคใช้ What
x It was yesterday what I saw him.|It was yesterday that I saw him.|โครงสร้างคือ It was + สิ่งที่เน้น + that
? It was my grandmother ___ taught me to cook.|who|which|what|เน้นคน ใช้ who หรือ that|คนที่สอนฉันทำอาหารคือยายของฉัน
? ___ annoys me is his attitude.|What|That|It|“สิ่งที่” ขึ้นต้นประโยคใช้ What|สิ่งที่ทำให้ฉันรำคาญคือทัศนคติของเขา
? It was not until 1990 ___ the law changed.|that|when that|which|It was not until ... that|กว่ากฎหมายจะเปลี่ยนก็ปี 1990
? All you have to do ___ press this button.|is|are|be|All ในความหมายว่า สิ่งเดียวที่ ใช้ is|ทั้งหมดที่คุณต้องทำก็แค่กดปุ่มนี้
? What we need ___ more volunteers, not more money.|is|it is|that is|ส่วน What we need เป็นประธานแล้ว ไม่ต้องมี it|สิ่งที่เราต้องการคืออาสาสมัครเพิ่ม ไม่ใช่เงิน
f It was the price [what] put me off.|that|โครงสร้าง It was ... ใช้ that|ราคานั่นแหละที่ทำให้ฉันเปลี่ยนใจ

@ footprints|ย่อประโยคด้วย -ing และช่อง 3|Participle clauses|c1-2,c1-5
> เมื่อสองประโยคมี *ประธานเดียวกัน* ย่อประโยคหนึ่งได้โดยตัดคำเชื่อมและประธานออก ใช้ *-ing* ถ้าประธานเป็นผู้ทำ และใช้ *ช่อง 3* ถ้าประธานถูกกระทำ
> ถ้าเรื่องหนึ่งเสร็จก่อน ใช้ *having + ช่อง 3* จุดที่ต้องระวังที่สุดคือประธานของทั้งสองส่วนต้องเป็นคนหรือสิ่งเดียวกัน
T แบบ|ใช้เมื่อ|ตัวอย่าง
t *-ing*|ประธานทำ พร้อมกันหรือเป็นเหตุ|*Feeling* tired, she left.
t *ช่อง 3*|ประธานถูกกระทำ|*Built* in 1800, it is still strong.
t *having* + ช่อง 3|ทำเสร็จก่อน|*Having eaten*, we left.
o *Not knowing* what to say, he smiled.|เขาไม่รู้จะพูดอะไรจึงยิ้ม
= *Written* in simple English, the book is easy to read.|หนังสือเล่มนี้เขียนด้วยภาษาอังกฤษง่าย ๆ จึงอ่านง่าย
= *Having lived* there for years, she knew every street.|เธออยู่ที่นั่นมาหลายปีจึงรู้จักถนนทุกสาย
= She sat by the window *reading* a letter.|เธอนั่งอ่านจดหมายอยู่ริมหน้าต่าง
o The man *arrested* yesterday was innocent.|ผู้ชายที่ถูกจับเมื่อวานเป็นผู้บริสุทธิ์
x Walking home, the rain started.|Walking home, I got caught in the rain.|ฝนไม่ได้เดินกลับบ้าน ประธานต้องเป็นคนเดียวกัน
x Knowing not the way, we asked.|Not knowing the way, we asked.|not อยู่หน้า -ing
? ___ by a dog, the boy was afraid of animals.|Bitten|Biting|Having bitten|เด็กถูกหมากัด ใช้ช่อง 3|เด็กชายเคยถูกหมากัดจึงกลัวสัตว์
? ___ the email, she turned off her computer.|Having sent|Sent|Send|ส่งเสร็จก่อนแล้วจึงปิด ใช้ having + ช่อง 3|ส่งอีเมลเสร็จแล้วเธอก็ปิดคอมพิวเตอร์
? ___ in the countryside, he loves nature.|Raised|Raising|Having raised|เขาถูกเลี้ยงดูมา ใช้ช่อง 3|เขาเติบโตในชนบทจึงรักธรรมชาติ
? Looking out of the window, ___.|I saw a rainbow|a rainbow appeared|there was a rainbow|คนที่มองออกไปคือฉัน ประธานจึงต้องเป็น I|ฉันมองออกไปนอกหน้าต่างแล้วเห็นรุ้ง
? The road ___ to the village is closed.|leading|led|leads|ย่อจาก which leads ใช้ -ing|ถนนที่มุ่งไปหมู่บ้านปิดอยู่
f [Seeing] from above, the city looks tiny.|Seen|เมืองถูกมองจากข้างบน ใช้ช่อง 3|เมื่อมองจากข้างบน เมืองดูเล็กนิดเดียว

@ telescope|มองย้อนจากอนาคต|Future perfect and continuous|c1-3
> *will have + ช่อง 3* คือเมื่อถึงเวลาหนึ่งในอนาคต สิ่งนั้นจะ *เสร็จไปแล้ว* มักใช้กับ by ส่วน *will be + -ing* คือ ณ เวลานั้นจะ *กำลังทำอยู่*
> *will have been + -ing* เน้นว่าทำต่อเนื่องมานานเท่าไรแล้วเมื่อถึงเวลานั้น ส่วน *was going to / would* ใช้มองอนาคตจากจุดในอดีต
T รูป|ความหมาย|ตัวอย่าง
t will *be + -ing*|กำลังทำอยู่ตอนนั้น|At noon I'll be flying.
t will *have* + ช่อง 3|เสร็จก่อนตอนนั้น|By noon I'll have landed.
t will *have been + -ing*|ทำต่อเนื่องมาถึงตอนนั้น|By May I'll have been working here for a year.
o They *will have finished* by Friday.|พวกเขาจะทำเสร็จภายในวันศุกร์
o This time tomorrow we *will be flying* home.|เวลานี้ของวันพรุ่งนี้พวกเราจะกำลังบินกลับบ้าน
= In June, she *will have been teaching* for thirty years.|เดือนมิถุนายนนี้เธอจะสอนหนังสือมาครบสามสิบปี
= He *was going to* call, but he forgot.|เขาตั้งใจจะโทร แต่ลืม
x By 2030 they will finish it already.|By 2030 they will have finished it.|เสร็จก่อนถึงเวลานั้น ใช้ will have + ช่อง 3
x Don't call at nine. I will sleep.|Don't call at nine. I will be sleeping.|ณ เวลานั้นกำลังหลับอยู่ ใช้ will be + -ing
? By the time you arrive, we ___ dinner.|will have eaten|will be eat|have ate|กินเสร็จก่อนที่คุณจะมาถึง|กว่าคุณจะมาถึง พวกเราก็กินมื้อเย็นเสร็จแล้ว
? At ten tomorrow, I ___ an exam.|will be taking|will have been taken|am taken|สิบโมงพรุ่งนี้กำลังสอบอยู่|พรุ่งนี้สิบโมงฉันจะกำลังสอบอยู่
? Next month we ___ married for ten years.|will have been|will be being|have been being|นับระยะเวลาถึงจุดในอนาคต|เดือนหน้าพวกเราจะแต่งงานกันครบสิบปี
? The report will ___ by Monday.|have been written|have written|be writing|รายงานถูกเขียน ใช้ will have been + ช่อง 3|รายงานจะเขียนเสร็จภายในวันจันทร์
? She knew that one day she ___ back.|would come|will have come|comes|มองอนาคตจากอดีต ใช้ would|เธอรู้ว่าสักวันหนึ่งเธอจะกลับมา
f By next year, prices will have [rise] again.|risen|หลัง have ใช้ช่อง 3 คือ risen|ภายในปีหน้าราคาจะสูงขึ้นอีก

@ scroll|เสนอและเรียกร้องอย่างเป็นทางการ|The subjunctive|c1-1,c1-4
> หลังกริยาแนะนำ เรียกร้อง หรือยืนกราน เช่น *suggest, recommend, insist, demand, request* และหลัง *It is essential / important / vital that* ใช้ *กริยารูปเดิม* กับทุกประธาน แม้เป็น he หรือเป็นเรื่องอดีต
> ปฏิเสธใส่ *not* หน้ากริยาโดยไม่มี do ถ้าเป็นภาษาอังกฤษแบบบริติชใช้ should + กริยาแทนได้ ข้อควรระวังคือ suggest ไม่ตามด้วย คน + to
T แบบ|ตัวอย่าง
t กริยารูปเดิม|I suggest that he *see* a lawyer.
t ปฏิเสธ|They asked that we *not be* late.
t ถูกกระทำ|She insisted that it *be done* today.
t แบบบริติช|I suggest that he *should see* a lawyer.
o The doctor recommended that she *rest*.|หมอแนะนำให้เธอพักผ่อน
= It is essential that every child *have* access to books.|จำเป็นอย่างยิ่งที่เด็กทุกคนต้องเข้าถึงหนังสือได้
= They demanded that the manager *be replaced*.|พวกเขาเรียกร้องให้เปลี่ยนตัวผู้จัดการ
o He asked that his name *not be* published.|เขาขอไม่ให้เผยแพร่ชื่อของเขา
x I suggest you to take a break.|I suggest that you take a break.|suggest ไม่ตามด้วย คน + to
x It is vital that he doesn't know.|It is vital that he not know.|แบบทางการปฏิเสธใช้ not + กริยารูปเดิม
? The judge ordered that he ___ released.|be|is|was|หลัง order that ใช้กริยารูปเดิม คือ be|ผู้พิพากษาสั่งให้ปล่อยตัวเขา
? I recommended that she ___ early.|arrive|to arrive|arrived to|หลัง recommend that ใช้กริยารูปเดิม|ฉันแนะนำให้เธอมาถึงแต่เนิ่น ๆ
? They insisted that we ___ for dinner.|stay|to stay|staying|หลัง insist that ใช้กริยารูปเดิม|พวกเขายืนกรานให้พวกเราอยู่กินมื้อเย็น
? What do you suggest ___?|we do|us to do|we to do|suggest ไม่ตามด้วย คน + to|คุณแนะนำให้พวกเราทำอะไรดี
? It is important that the form ___ in full.|be completed|complete|completing|แบบฟอร์มถูกกรอก ใช้ be + ช่อง 3|สิ่งสำคัญคือต้องกรอกแบบฟอร์มให้ครบถ้วน
f He proposed that the meeting [to be] postponed.|be|หลัง propose that ใช้กริยารูปเดิม ไม่มี to|เขาเสนอให้เลื่อนการประชุม

@ newspaper|เขียนให้ระวังและเป็นกลาง|Hedging and impersonal passive|c1-1,c1-7
> งานเขียนวิชาการและข่าวเลี่ยงการฟันธง ใช้คำลดน้ำหนัก เช่น *tend to, appear to, seem to, be likely to* หรือกริยาช่วยอย่าง may, might
> ถ้าอ้างว่าคนทั่วไปเชื่อหรือรายงานว่าอย่างไร ใช้ *It is said that...* หรือยกประธานขึ้นมาเป็น *He is said to...* ถ้าเป็นเรื่องอดีตใช้ *to have + ช่อง 3*
T แบบ|ตัวอย่าง
t ฟันธง|Exercise *cures* stress.
t ระวังคำ|Exercise *tends to reduce* stress.
t It is + ช่อง 3 + that|*It is believed that* he fled.
t ประธาน + is + ช่อง 3 + to|He *is believed to have fled*.
o Older people *tend to sleep* less.|ผู้สูงอายุมักนอนน้อยลง
= *It is thought that* the temple is 900 years old.|เชื่อกันว่าวัดนี้มีอายุ 900 ปี
= The company *is said to be* in trouble.|ว่ากันว่าบริษัทกำลังมีปัญหา
o The results *appear to support* this theory.|ผลลัพธ์ดูเหมือนจะสนับสนุนทฤษฎีนี้
x He is said that he is rich.|He is said to be rich.|ขึ้นต้นด้วยคน ต้องตามด้วย to
x Sales seem falling.|Sales seem to be falling.|ประธาน + seem to be + -ing
? The suspect is believed ___ the country already.|to have left|that he left|to leaving|เรื่องที่เกิดไปแล้ว ใช้ to have + ช่อง 3|เชื่อกันว่าผู้ต้องสงสัยออกนอกประเทศไปแล้ว
? Children ___ to copy their parents.|tend|are tend|tending|tend เป็นกริยาหลัก ไม่ต้องมี are|เด็กมักเลียนแบบพ่อแม่
? ___ that prices will rise again.|It is expected|They are expected|There is expected|ตามด้วย that ใช้ It is expected|คาดกันว่าราคาจะสูงขึ้นอีก
? The new law is ___ to cause protests.|likely|probably|possible|be likely to แปลว่ามีแนวโน้มว่าจะ|กฎหมายใหม่มีแนวโน้มว่าจะทำให้เกิดการประท้วง
? The data ___ that the drug is safe.|suggest|suggest to|are suggested|ข้อมูลชี้ให้เห็นว่า ใช้ suggest that|ข้อมูลบ่งชี้ว่ายานี้ปลอดภัย
f She is thought [that] be the best candidate.|to|ประธาน + is thought + to|คิดกันว่าเธอเป็นผู้สมัครที่ดีที่สุด
`, c2: `
@ judge|เงื่อนไขแบบไม่มี if|Formal conditionals|c2-4,c2-8
> ภาษาทางการตัด if ออกแล้ว *ย้าย had, were, should มาไว้หน้าประธาน* ความหมายเหมือนเดิม ใช้ในงานเขียน จดหมายธุรกิจ และสุนทรพจน์
> *Were it not for* แปลว่า ถ้าไม่ใช่เพราะ (ตอนนี้) ส่วน *Had it not been for* ใช้กับอดีต และ *But for* + คำนามใช้ได้ทั้งสองแบบ รูปปฏิเสธห้ามย่อ คือ Had I not known ไม่ใช่ Hadn't I known
T แบบมี if|แบบทางการ
t If you should need help,|*Should you need* help,
t If I were to resign,|*Were I to resign*,
t If we had known,|*Had we known*,
t If it weren't for you,|*Were it not for* you,
= *Had I known* the truth, I would have acted differently.|หากฉันรู้ความจริง ฉันคงทำต่างออกไป
= *Should you require* assistance, please ring the bell.|หากท่านต้องการความช่วยเหลือ กรุณากดกริ่ง
= *Were it not for* his salary, he would quit.|ถ้าไม่ใช่เพราะเงินเดือน เขาคงลาออก
o We would have drowned *but for* your help.|ถ้าไม่ได้คุณช่วย พวกเราคงจมน้ำไปแล้ว
o I would refuse *were he to ask* me.|ฉันจะปฏิเสธหากเขามาขอ
x Hadn't it rained, we would have gone.|Had it not rained, we would have gone.|แบบสลับห้ามย่อ not
x Should you will need anything, call me.|Should you need anything, call me.|หลัง should + ประธาน ใช้กริยารูปเดิม
? ___ you change your mind, let me know.|Should|Would|Had|แทน If you should change|หากคุณเปลี่ยนใจ บอกฉันได้
? ___ for the seat belt, she would have died.|Had it not been|Were it not being|If not it was|เรื่องอดีต ใช้ Had it not been for|ถ้าไม่ได้เข็มขัดนิรภัย เธอคงเสียชีวิตไปแล้ว
? ___ the government to raise taxes, people would protest.|Were|Should|Had|โครงสร้าง Were + ประธาน + to|หากรัฐบาลขึ้นภาษี ผู้คนคงประท้วง
? Had they arrived earlier, they ___ the ceremony.|would have seen|will see|had seen|ผลในอดีตใช้ would have + ช่อง 3|หากพวกเขามาถึงเร็วกว่านี้ ก็คงได้เห็นพิธี
? But ___ your advice, I would have given up.|for|of|with|สำนวนคือ but for แปลว่าถ้าไม่มี|ถ้าไม่ได้คำแนะนำของคุณ ฉันคงล้มเลิกไปแล้ว
f Had we [knew] the risks, we would have refused.|known|Had + ประธาน + ช่อง 3 คือ known|หากพวกเรารู้ความเสี่ยง คงปฏิเสธไปแล้ว

@ fountain-pen|คำเชื่อมแบบทางการ|lest, whereby, insofar as|c2-3,c2-5
> คำเชื่อมกลุ่มนี้ทำให้งานเขียนกระชับและบอกความสัมพันธ์ได้แม่น *lest* แปลว่า เผื่อไม่ให้ ตามด้วยกริยารูปเดิมหรือ should *whereby* แปลว่า ซึ่งโดยวิธีนั้น *insofar as* แปลว่า เท่าที่
> *albeit* แปลว่า แม้จะ ใช้หน้าคำคุณศัพท์หรือวลีเท่านั้น ไม่ใช้หน้าประโยคเต็ม ส่วน *notwithstanding* แปลว่า ทั้งที่มี ตามด้วยคำนาม
T คำ|ความหมาย|ตามด้วย
t *lest*|เพื่อไม่ให้|ประโยค กริยารูปเดิม
t *whereby*|โดยวิธีนั้น|ประโยค
t *insofar as*|เท่าที่|ประโยค
t *albeit*|แม้จะ|คำคุณศัพท์ วลี
t *notwithstanding*|ทั้งที่มี|คำนาม
o He whispered *lest* he *wake* the baby.|เขากระซิบเพื่อไม่ให้เด็กตื่น
= They have a system *whereby* staff can work from home.|พวกเขามีระบบที่ให้พนักงานทำงานจากบ้านได้
o It was a useful, *albeit* expensive, lesson.|เป็นบทเรียนที่มีประโยชน์ แม้จะราคาแพง
= I will help *insofar as* I am able.|ฉันจะช่วยเท่าที่ฉันทำได้
x She ran lest she will be late.|She ran lest she be late.|หลัง lest ใช้กริยารูปเดิมหรือ should
x Albeit it was small, the room was nice.|Although it was small, the room was nice.|albeit ไม่ใช้หน้าประโยคเต็ม
? Write it down lest you ___.|forget|will forget|forgot|หลัง lest ใช้กริยารูปเดิม|จดไว้เผื่อลืม
? We signed a deal ___ both sides share the profits.|whereby|lest|albeit|ข้อตกลงซึ่งโดยวิธีนั้นทั้งสองฝ่ายแบ่งกำไร|พวกเราเซ็นข้อตกลงที่ทั้งสองฝ่ายแบ่งกำไรกัน
? He agreed, ___ reluctantly.|albeit|despite|lest|หน้าคำกริยาวิเศษณ์สั้น ๆ ใช้ albeit|เขาตกลง แม้จะไม่เต็มใจ
? ___ the bad reviews, the film was a hit.|Notwithstanding|Albeit|Whereby|ตามด้วยคำนาม ใช้ notwithstanding|ทั้งที่คำวิจารณ์แย่ หนังก็ประสบความสำเร็จ
? The rule is fair ___ it applies to everyone.|insofar as|lest|notwithstanding|เท่าที่มันใช้กับทุกคน|กฎนี้ยุติธรรมในแง่ที่ว่ามันใช้กับทุกคน
f They hid the letter lest she [found] it.|find|หลัง lest ใช้กริยารูปเดิม แม้เล่าอดีต|พวกเขาซ่อนจดหมายเพื่อไม่ให้เธอเจอ

@ scissors|ตัดคำซ้ำอย่างเป็นธรรมชาติ|Ellipsis and substitution|c2-8,c2-6
> เจ้าของภาษาเลี่ยงการพูดซ้ำโดย *ละคำ* หรือ *ใช้คำแทน* เช่น I think so, neither do I, I'd love to ถ้าพูดเต็มทุกครั้งจะฟังแข็ง
> ใช้ *so / not* แทนทั้งประโยคหลัง think, hope, be afraid ใช้ *do so* แทนกริยาทั้งวลีในภาษาทางการ และหยุดที่ *to* เมื่อกริยาที่ตามมาซ้ำกับที่พูดไปแล้ว
T แทนอะไร|ใช้|ตัวอย่าง
t ทั้งประโยค|*so / not*|I hope *so*. I hope *not*.
t กริยาวลี|*do so*|He refused to *do so*.
t กริยาหลัง to|หยุดที่ *to*|I'd love *to*.
t เหมือนกัน|*So / Neither* + กริยาช่วย + ประธาน|*Neither do* I.
= "Will it rain?" "I hope *not*."|“ฝนจะตกไหม” “หวังว่าไม่นะ”
= She asked me to sign, but I refused *to do so*.|เธอขอให้ฉันเซ็น แต่ฉันปฏิเสธที่จะทำ
o You can leave now if you *want to*.|คุณกลับตอนนี้ได้เลยถ้าต้องการ
o He doesn't eat meat and *neither do* I.|เขาไม่กินเนื้อสัตว์ และฉันก็เช่นกัน
x "Is he coming?" "I don't hope so."|"Is he coming?" "I hope not."|hope แบบปฏิเสธใช้ I hope not
x I like jazz and so does my parents.|I like jazz and so do my parents.|กริยาช่วยต้องตรงกับประธานที่ตามมา
? "I've never been there." "Neither ___ I."|have|did|do|ตามกริยาช่วยของประโยคเดิม คือ have|“ฉันไม่เคยไปที่นั่น” “ฉันก็ไม่เคย”
? I meant to call you, but I forgot ___.|to|to do it so|it to|หยุดที่ to โดยไม่ต้องพูดกริยาซ้ำ|ฉันตั้งใจจะโทรหาคุณแต่ลืม
? "Is the shop open?" "I'm afraid ___."|not|no|don't|แทนประโยคปฏิเสธใช้ I'm afraid not|“ร้านเปิดไหม” “เกรงว่าไม่”
? Members who wish to vote may ___ online.|do so|so do|do such|แทนกริยาวลี vote ในภาษาทางการใช้ do so|สมาชิกที่ประสงค์จะลงคะแนนทำได้ทางออนไลน์
? Some guests left early; ___ stayed all night.|others|other|the another|แทน other guests ใช้ others|แขกบางคนกลับก่อน บางคนอยู่ทั้งคืน
f She can swim and so [does] her sister.|can|ประโยคเดิมใช้ can จึงต้องใช้ can|เธอว่ายน้ำเป็น และพี่สาวของเธอก็ว่ายเป็น

@ performing-arts|น้ำเสียงที่ซ่อนในกริยาช่วย|Nuances of modality|c2-1,c2-7
> ระดับนี้กริยาช่วยไม่ได้บอกแค่ความสามารถหรือหน้าที่ แต่บอก *ทัศนคติของผู้พูด* เช่น He will interrupt people (เน้นเสียง will) คือบ่นว่าเขาชอบขัดจังหวะเป็นนิสัย
> *may well* คือมีโอกาสสูง *might as well* คือไหน ๆ ก็ทำเสียเลย *needn't* คือไม่จำเป็น และ *be to* ใช้กับกำหนดการหรือคำสั่งที่เป็นทางการ
T รูป|น้ำเสียง
t *may well*|เป็นไปได้มาก
t *might as well*|ไหน ๆ ก็ทำเถอะ ไม่มีอะไรดีกว่านี้
t *would* + กริยา|นิสัยในอดีต เล่าแบบคิดถึง
t *is / are to* + กริยา|กำหนดการ คำสั่งทางการ
t *may* ... *but*|ยอมรับก่อนแล้วค่อยแย้ง
o You *may well* be right about that.|เรื่องนั้นคุณน่าจะพูดถูกทีเดียว
o We *might as well* walk home.|ไหน ๆ ก็เดินกลับบ้านเลยดีกว่า
= As a child, I *would* sit by the river for hours.|ตอนเด็กฉันมักนั่งริมแม่น้ำเป็นชั่วโมง ๆ
= The president *is to visit* Japan in May.|ประธานาธิบดีมีกำหนดเยือนญี่ปุ่นในเดือนพฤษภาคม
x When I was young, I would have a dog.|When I was young, I used to have a dog.|would ใช้กับการกระทำซ้ำ ๆ ไม่ใช้กับสภาวะ เช่น มี อยู่ เป็น
x We may as well to start.|We may as well start.|หลัง may as well ใช้กริยารูปเดิม
? The bus isn't coming. We ___ take a taxi.|might as well|may well|would rather to|ไหน ๆ รถก็ไม่มา ใช้ might as well|รถเมล์ไม่มาแล้ว ไหน ๆ ก็นั่งแท็กซี่เถอะ
? He ___ be rich, but he isn't happy.|may|needn't|is to|ยอมรับก่อนแล้วค่อยแย้ง ใช้ may ... but|เขาอาจจะรวย แต่ก็ไม่มีความสุข
? Every summer my grandfather ___ take us fishing.|would|was|had|นิสัยในอดีตใช้ would + กริยา|ทุกฤดูร้อนปู่มักพาพวกเราไปตกปลา
? All staff ___ report to the main office at once.|are to|are|will to|คำสั่งทางการใช้ are to + กริยา|พนักงานทุกคนต้องไปรายงานตัวที่สำนักงานใหญ่ทันที
? She trained for years, so she ___ win.|may well|might as well|needn't|มีโอกาสสูง ใช้ may well|เธอฝึกมาหลายปี จึงมีโอกาสชนะสูง
f You needn't [to worry] about the cost.|worry|หลัง needn't ใช้กริยารูปเดิม ไม่มี to|คุณไม่ต้องกังวลเรื่องค่าใช้จ่าย
` };
// แปลงข้อความด้านบนเป็นรายการบท รหัสบท gl-<ระดับ>-<ลำดับ>
const TOPICS = Object.entries(GL).flatMap(([lv, text]) => text.trim().split(/\n(?=@ )/).map((block, i) => {
  const t = { id: `gl-${lv}-${i + 1}`, level: lv, n: i + 1, say: [], head: null, rows: [], ex: [], bad: [], q: [] };
  const plain = s => s.replace(/\*/g, ''), clip = en => t.say.push(en) - 1;
  for (const line of block.trim().split('\n').filter(Boolean)) {
    const k = line[0], c = line.slice(2).split('|');
    if (k === '@') [t.art, t.th, t.en, t.les] = [c[0], c[1], c[2], c[3].split(',')];
    else if (k === '>') (t.text ||= []).push(line.slice(2));
    else if (k === 'T') t.head = c;
    else if (k === 't') t.rows.push(c);
    else if (k === '=' || k === 'o') {
      const e = { en: c[0], th: c[1], say: clip(plain(c[0])) }; t.ex.push(e);
      if (k === 'o') t.q.push({ k: 'order', s: plain(c[0]), th: c[1], say: e.say });
    } else if (k === 'x') t.bad.push(c);
    else if (k === '?') { const s = c[0].replace('___', c[1]); t.q.push({ k: 'pick', gap: c[0], a: c[1], o: c.slice(1, 4), why: c[4], th: c[5], s, say: clip(s) }); }
    else if (k === 'f') { const [, a, w, z] = /^(.*)\[(.+)\](.*)$/.exec(c[0]), s = a + c[1] + z; t.q.push({ k: 'fix', a, w, z, to: c[1], why: c[2], th: c[3], s, say: clip(s) }); }
    else throw new Error('บรรทัดไวยากรณ์ผิดรูป: ' + line);
  }
  return t;
}));
if (typeof module !== 'undefined') module.exports = { TOPICS };
