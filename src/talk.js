// ================= talk practice data: patterns, conversations and stories for every language =================
// Pattern frames for the Mandarin stops, by stop index. '{}' is the slot. Fills: [hanzi, pinyin, the whole sentence in English].
const ZH_PATS = [
 { f:['{}','很','好'], s:[['妈妈','mā ma','Mum is very well.'],['我','wǒ','I am very well.'],['你','nǐ','You are very well.'],['马','mǎ','The horse is very well.']] },
 { f:['{}','好','吗'], s:[['你','nǐ','Are you well?'],['他','tā','Is he well?'],['她','tā','Is she well?'],['妈妈','mā ma','Is mum well?']] },
 { f:['我','不','是','{}'], s:[['马','mǎ','I am not a horse.'],['妈妈','mā ma','I am not mum.'],['他','tā','I am not him.'],['她','tā','I am not her.']] },
 { f:['{}','个','人'], s:[['一','yí','One person'],['三','sān','Three people'],['四','sì','Four people'],['五','wǔ','Five people']] },
 { f:['我们','是','{}','个','人'], s:[['六','liù','We are six people.'],['七','qī','We are seven people.'],['八','bā','We are eight people.'],['十','shí','We are ten people.']] },
 { f:['我','要','{}'], s:[['喝水','hē shuǐ','I want to drink water.'],['吃饭','chī fàn','I want to eat.'],['喝茶','hē chá','I want to drink tea.'],['水','shuǐ','I want water.']] },
 { f:['{}','多少','钱'], s:[['这个','zhè ge','How much is this one?'],['茶','chá','How much is the tea?'],['水','shuǐ','How much is the water?'],['饭','fàn','How much is the rice?']] },
 { f:['我','喜欢','{}'], s:[['茶','chá','I like tea.'],['中国','zhōng guó','I like China.'],['你','nǐ','I like you.'],['喝茶','hē chá','I like drinking tea.']] },
 { f:['现在','{}'], s:[['三点','sān diǎn','It is three o\'clock now.'],['三点半','sān diǎn bàn','It is half past three now.'],['十点','shí diǎn','It is ten o\'clock now.'],['六点半','liù diǎn bàn','It is half past six now.']] },
 { f:['{}','在','哪里'], s:[['厕所','cè suǒ','Where is the toilet?'],['酒店','jiǔ diàn','Where is the hotel?'],['你','nǐ','Where are you?'],['妈妈','mā ma','Where is mum?']] },
 { f:['我','要','{}'], s:[['两杯茶','liǎng bēi chá','I want two cups of tea.'],['一瓶水','yì píng shuǐ','I want a bottle of water.'],['三杯水','sān bēi shuǐ','I want three cups of water.'],['两个','liǎng gè','I want two of them.']] },
 { f:['这个','是','{}','的'], s:[['我','wǒ','This is mine.'],['你','nǐ','This is yours.'],['她','tā','This is hers.'],['我朋友','wǒ péng you','This is my friend\'s.']] },
 { f:['我','去','{}'], s:[['酒店','jiǔ diàn','I am going to the hotel.'],['北京','běi jīng','I am going to Beijing.'],['上海','shàng hǎi','I am going to Shanghai.'],['厕所','cè suǒ','I am going to the toilet.']] },
 { f:['我','去','过','{}'], s:[['北京','běi jīng','I have been to Beijing.'],['上海','shàng hǎi','I have been to Shanghai.'],['中国','zhōng guó','I have been to China.'],['青岛','qīng dǎo','I have been to Qingdao.']] },
 { f:['我','想','{}'], s:[['喝茶','hē chá','I would like to drink tea.'],['去北京','qù běi jīng','I would like to go to Beijing.'],['吃饭','chī fàn','I would like to eat.'],['坐这里','zuò zhè lǐ','I would like to sit here.']] },
 { f:['我','有点','{}'], s:[['累','lèi','I am a bit tired.'],['饿','è','I am a bit hungry.'],['冷','lěng','I am a bit cold.'],['热','rè','I am a bit hot.']] },
 { f:['我','是','{}'], s:[['法国人','fǎ guó rén','I am French.'],['体育老师','tǐ yù lǎo shī','I am a PE teacher.'],['老师','lǎo shī','I am a teacher.'],['马来西亚人','mǎ lái xī yà rén','I am Malaysian.']] },
];
// Conversations: a local talks, you reply by building the sentence. after = stops that must be done first.
const ZH_CONV = [
 { t:'At the tea shop', after:8, turns:[
   [['你好！你要什么？','nǐ hǎo nǐ yào shén me','Hello! What would you like?'], ['I want to drink tea.',['我','要','喝','茶']]],
   [['你也吃饭吗？','nǐ yě chī fàn ma','Are you eating too?'], ['I am not eating rice.',['我','不','吃','饭']]],
   [['好。茶十五块。','hǎo chá shí wǔ kuài','OK. The tea is fifteen kuai.'], ['Too expensive!',['太','贵','了']]],
   [['十块，好吗？','shí kuài hǎo ma','Ten kuai, OK?'], ['OK, thank you.',['好','谢谢']]]] },
 { t:'A new friend', after:8, turns:[
   [['你好！你叫什么名字？','nǐ hǎo nǐ jiào shén me míng zi','Hello! What is your name?'], ['My name is Leo.',['我','叫','Leo']]],
   [['你是中国人吗？','nǐ shì zhōng guó rén ma','Are you Chinese?'], ['I am not Chinese.',['我','不','是','中国','人']]],
   [['你喜欢中国吗？','nǐ xǐ huan zhōng guó ma','Do you like China?'], ['I like China a lot.',['我','很','喜欢','中国']]],
   [['我们是朋友！','wǒ men shì péng you','We are friends!'], ['Thank you, goodbye!',['谢谢','再见']]]] },
 { t:'In a taxi', after:16, turns:[
   [['你好，你去哪里？','nǐ hǎo nǐ qù nǎ li','Hello, where are you going?'], ['I am going to the hotel.',['我','去','酒店']]],
   [['你会说中文吗？','nǐ huì shuō zhōng wén ma','Can you speak Chinese?'], ['I can speak a little Chinese.',['我','会','说','一点','中文']]],
   [['你来过武汉吗？','nǐ lái guo wǔ hàn ma','Have you been to Wuhan before?'], ['Never.',['没','来','过']]],
   [['一共三十块。','yí gòng sān shí kuài','Thirty kuai altogether.'], ['OK, thank you, goodbye.',['好','谢谢','再见']]]] },
 { t:'Evening at the hotel', after:16, turns:[
   [['你好！你几点吃饭？','nǐ hǎo nǐ jǐ diǎn chī fàn','Hello! What time do you eat?'], ['I eat at seven.',['我','七','点','吃饭']]],
   [['你饿吗？','nǐ è ma','Are you hungry?'], ['I am a bit hungry.',['我','有点','饿']]],
   [['你想喝什么？','nǐ xiǎng hē shén me','What would you like to drink?'], ['I want two cups of tea.',['我','要','两','杯','茶']]],
   [['我们明天去哪里？','wǒ men míng tiān qù nǎ li','Where are we going tomorrow?'], ['Tomorrow we are going to Shanghai.',['我们','明天','去','上海']]]] },
];
const ZH_STORIES = [
 { t:'Tea or water?', after:8, lines:[
   ['她是我朋友。','tā shì wǒ péng you','She is my friend.'],
   ['她是中国人。','tā shì zhōng guó rén','She is Chinese.'],
   ['她很喜欢喝茶。','tā hěn xǐ huan hē chá','She really likes drinking tea.'],
   ['我也喜欢喝茶。','wǒ yě xǐ huan hē chá','I like drinking tea too.'],
   ['这个茶多少钱？','zhè ge chá duō shao qián','How much is this tea?'],
   ['五十块。','wǔ shí kuài','Fifty kuai.'],
   ['太贵了！我们不要。','tài guì le wǒ men bú yào','Too expensive! We do not want it.'],
   ['我们喝水。','wǒ men hē shuǐ','We drink water.']],
   qs:[['Who likes tea?',['Both of them','Only her','Nobody']],['What do they drink in the end?',['Water','Tea','Nothing']]] },
 { t:'Dinner for six', after:8, lines:[
   ['我们几个人？','wǒ men jǐ gè rén','How many of us are there?'],
   ['我们六个人。','wǒ men liù gè rén','There are six of us.'],
   ['我要吃饭，也要喝水。','wǒ yào chī fàn yě yào hē shuǐ','I want to eat, and I want water too.'],
   ['她不吃饭，她要喝茶。','tā bù chī fàn tā yào hē chá','She is not eating, she wants tea.'],
   ['这个多少钱？','zhè ge duō shao qián','How much is this?'],
   ['八十块。不贵！','bā shí kuài bú guì','Eighty kuai. Not expensive!']],
   qs:[['How many people are eating?',['Six','Eight','Ten']],['What does she want?',['Tea','Rice','Water']]] },
 { t:'A cold day in Harbin', after:16, lines:[
   ['今天星期六。','jīn tiān xīng qī liù','Today is Saturday.'],
   ['天气很冷。','tiān qì hěn lěng','The weather is very cold.'],
   ['现在八点半。','xiàn zài bā diǎn bàn','It is half past eight now.'],
   ['我想去喝茶。','wǒ xiǎng qù hē chá','I would like to go and drink tea.'],
   ['我朋友在酒店。','wǒ péng you zài jiǔ diàn','My friend is at the hotel.'],
   ['酒店不远，我坐出租车去。','jiǔ diàn bù yuǎn wǒ zuò chū zū chē qù','The hotel is not far, I take a taxi.'],
   ['我们喝了两杯茶。','wǒ men hē le liǎng bēi chá','We drank two cups of tea.'],
   ['一共四十块，不贵。','yí gòng sì shí kuài bú guì','Forty kuai altogether, not expensive.']],
   qs:[['What is the weather like?',['Cold','Hot','Nice']],['How does he get to the hotel?',['By taxi','By metro','On foot']]] },
 { t:'My older sister', after:16, lines:[
   ['我姐姐二十八岁。','wǒ jiě jie èr shí bā suì','My older sister is twenty-eight.'],
   ['她会说一点中文。','tā huì shuō yì diǎn zhōng wén','She can speak a little Chinese.'],
   ['她去过北京，没去过上海。','tā qù guo běi jīng méi qù guo shàng hǎi','She has been to Beijing, but never to Shanghai.'],
   ['她昨天来青岛了。','tā zuó tiān lái qīng dǎo le','She came to Qingdao yesterday.'],
   ['她有点累，也有点饿。','tā yǒu diǎn lèi yě yǒu diǎn è','She is a bit tired and a bit hungry.'],
   ['我们现在去吃饭。','wǒ men xiàn zài qù chī fàn','We are going to eat now.']],
   qs:[['How old is the sister?',['28','18','8']],['Where has she never been?',['Shanghai','Beijing','Qingdao']]] },
];

// ---- Bahasa Indonesia ----
const ID_PATS = [
 { f:['{}','baik'], s:[['Aku','','I am fine.'],['Aku juga','','I am fine too.'],['Aku nggak','','I am not fine.'],['Kamu','','You are kind.']] },
 { f:['Aku','mau','{}'], s:[['makan','','I want to eat.'],['minum kopi','','I want to drink coffee.'],['nasi','','I want rice.'],['makan nasi','','I want to eat rice.']] },
 { f:['Aku','nggak','{}'], s:[['mau','','I do not want it.'],['suka kopi','','I do not like coffee.'],['makan','','I am not eating.'],['minum','','I am not drinking.']] },
 { f:['Aku','mau','{}','kopi'], s:[['satu','','I want one coffee.'],['dua','','I want two coffees.'],['tiga','','I want three coffees.'],['lima','','I want five coffees.']] },
 { f:['{}','orang'], s:[['Enam','','Six people.'],['Tujuh','','Seven people.'],['Delapan','','Eight people.'],['Sepuluh','','Ten people.']] },
 { f:['Aku','{}','makan'], s:[['udah','','I have already eaten.'],['belum','','I have not eaten yet.'],['lagi','','I am eating right now.'],['nanti','','I will eat later.']] },
 { f:['Aku','mau','{}'], s:[['pulang','','I want to go home.'],['ke Bali','','I want to go to Bali.'],['pergi besok','','I want to go tomorrow.'],['ke rumah','','I want to go to the house.']] },
 { f:['Aku','{}','kamu'], s:[['kangen','','I miss you.'],['cinta','','I love you.'],['suka','','I like you.']] },
 { f:['Sekarang','jam','{}'], s:[['tiga','','It is three o\'clock now.'],['setengah tiga','','It is half past two now.'],['delapan','','It is eight o\'clock now.'],['sepuluh','','It is ten o\'clock now.']] },
 { f:['{}','di mana'], s:[['Kamar mandi','','Where is the bathroom?'],['Hotel','','Where is the hotel?'],['Kamu','','Where are you?'],['Rumah kamu','','Where is your house?']] },
 { f:['Aku','mau','beli','{}'], s:[['dua botol air','','I want to buy two bottles of water.'],['kopi','','I want to buy coffee.'],['satu botol air','','I want to buy one bottle of water.'],['nasi','','I want to buy rice.']] },
 { f:['Ini','{}','aku'], s:[['ibu','','This is my mother.'],['bapak','','This is my father.'],['kakak','','This is my older sister.'],['adik','','This is my younger brother.']] },
 { f:['Aku','naik','{}'], s:[['ojek','','I take a motorbike taxi.'],['taksi','','I take a taxi.'],['bus','','I take the bus.']] },
 { f:['Aku','pernah','ke','{}'], s:[['Bali','','I have been to Bali.'],['Jakarta','','I have been to Jakarta.'],['Manado','','I have been to Manado.'],['Lombok','','I have been to Lombok.']] },
 { f:['Boleh','{}'], s:[['coba','','May I try?'],['minum','','May I drink?'],['makan di sini','','May I eat here?'],['pulang','','May I go home?']] },
 { f:['Aku','agak','{}'], s:[['capek','','I am a bit tired.'],['lapar','','I am a bit hungry.'],['dingin','','I am a bit cold.'],['panas','','I am a bit hot.']] },
 { f:['Aku','{}'], s:[['orang Prancis','','I am French.'],['guru olahraga','','I am a PE teacher.'],['guru','','I am a teacher.'],['tinggal di Malaysia','','I live in Malaysia.']] },
];
const ID_CONV = [
 { t:'At the warung', after:8, turns:[
   [['Halo! Mau apa?','','Hello! What would you like?'], ['I want to eat rice.',['Aku','mau','makan','nasi']]],
   [['Minum apa?','','What to drink?'], ['Two coffees.',['Dua','kopi']]],
   [['Oke. Mau pedas?','','OK. Do you want it spicy?'], ['No, thank you.',['Nggak','makasih']]],
   [['Nanti, ya!','','Coming soon!'], ['OK, thank you.',['Iya','makasih']]]] },
 { t:'A new friend', after:8, turns:[
   [['Halo! Apa kabar?','','Hi! How are you?'], ['Good. You?',['Baik','kamu']]],
   [['Aku juga baik. Kamu suka kopi?','','I am good too. Do you like coffee?'], ['I really like coffee.',['Aku','suka','kopi','banget']]],
   [['Kapan kamu pulang?','','When are you going home?'], ['Tomorrow.',['Besok']]],
   [['Oh! Aku kangen kamu nanti.','','Oh! I will miss you.'], ['Me too.',['Aku','juga']]]] },
 { t:'On an ojek', after:16, turns:[
   [['Mau ke mana, Kak?','','Where to?'], ['To the hotel, please.',['Ke','hotel','ya']]],
   [['Kamu bisa bahasa Indonesia?','','Can you speak Indonesian?'], ['A little.',['Bisa','sedikit']]],
   [['Kamu pernah ke Medan?','','Have you ever been to Medan?'], ['Never.',['Belum','pernah']]],
   [['Udah sampai. Dua puluh ribu.','','We are here. Twenty thousand.'], ['Stop here. Thanks!',['Berhenti','di sini','makasih']]]] },
 { t:'Evening with family', after:16, turns:[
   [['Kamu lapar?','','Are you hungry?'], ['I am a bit hungry.',['Aku','agak','lapar']]],
   [['Mau minum apa?','','What would you like to drink?'], ['A bottle of water, please.',['Satu','botol','air','ya']]],
   [['Ini ibu aku. Umur kamu berapa?','','This is my mother. How old are you?'], ['Twenty-eight.',['Dua puluh delapan','tahun']]],
   [['Kamu kerja apa?','','What do you do?'], ['I am a PE teacher.',['Aku','guru','olahraga']]]] },
];
const ID_STORIES = [
 { t:'Coffee for two', after:8, lines:[
   ['Aku suka kopi.','','I like coffee.'],
   ['Kamu juga suka kopi.','','You like coffee too.'],
   ['Kemarin aku minum dua kopi.','','Yesterday I drank two coffees.'],
   ['Hari ini aku nggak mau kopi.','','Today I do not want coffee.'],
   ['Aku mau makan nasi.','','I want to eat rice.'],
   ['Nanti aku pulang.','','Later I go home.']],
   qs:[['How many coffees did the writer drink yesterday?',['Two','One','Five']],['What does the writer want today?',['Rice','Coffee','Nothing']]] },
 { t:'Miss you', after:8, lines:[
   ['Sayang, kamu di mana?','','Darling, where are you?'],
   ['Aku di rumah.','','I am at home.'],
   ['Kapan kamu pulang?','','When are you coming home?'],
   ['Besok, ya.','','Tomorrow, OK.'],
   ['Aku kangen kamu banget.','','I miss you so much.'],
   ['Aku juga!','','Me too!']],
   qs:[['Where is the writer?',['At home','In Bali','At a café']],['When does the other person come home?',['Tomorrow','Today','Yesterday']]] },
 { t:'A rainy day in Bogor', after:16, lines:[
   ['Sekarang jam delapan pagi.','','It is eight in the morning.'],
   ['Hari ini hujan, agak dingin.','','Today it is raining, a bit cold.'],
   ['Aku mau beli kopi.','','I want to buy coffee.'],
   ['Kopi di sana, nggak jauh. Aku naik ojek.','','The coffee is over there, not far. I take a motorbike taxi.'],
   ['Kopi satu sepuluh ribu. Murah!','','One coffee is ten thousand. Cheap!'],
   ['Aku minum dua.','','I drink two.']],
   qs:[['What is the weather like?',['Rainy and a bit cold','Hot','Sunny']],['How does the writer get there?',['By motorbike taxi','On foot','By bus']]] },
 { t:'My older sister', after:16, lines:[
   ['Kakak aku umur dua puluh delapan tahun.','','My older sister is twenty-eight.'],
   ['Kakak aku guru di Bandung.','','My older sister is a teacher in Bandung.'],
   ['Kakak pernah ke Bali, belum pernah ke Lombok.','','She has been to Bali, but never to Lombok.'],
   ['Kemarin kakak pergi ke Jakarta.','','Yesterday she went to Jakarta.'],
   ['Kakak agak capek, juga lapar.','','She is a bit tired, and hungry too.'],
   ['Sekarang kakak mau makan.','','Now she wants to eat.']],
   qs:[['What is her job?',['Teacher','Doctor','Driver']],['Where has she never been?',['Lombok','Bali','Jakarta']]] },
];

// ---- Tiếng Việt ----
const VI_PATS = [
 { f:['{}','khỏe','không'], s:[['Bạn','','Are you well?'],['Anh','','Are you well? (to a man)'],['Chị','','Are you well? (to an older woman)'],['Em','','Are you well? (to a younger person)']] },
 { f:['Tôi','là','{}'], s:[['người Pháp','','I am French.'],['người Việt Nam','','I am Vietnamese.'],['Leo','','I am Leo.']] },
 { f:['{}','tên','là','gì'], s:[['Anh','','What is your name? (to a man)'],['Chị','','What is your name? (to an older woman)'],['Em','','What is your name? (to a younger person)'],['Bạn','','What is your name?']] },
 { f:['{}','người'], s:[['Một','','One person'],['Hai','','Two people'],['Ba','','Three people'],['Năm','','Five people']] },
 { f:['{}','người'], s:[['Sáu','','Six people'],['Tám','','Eight people'],['Mười','','Ten people'],['Hai mươi','','Twenty people']] },
 { f:['Tôi','muốn','{}'], s:[['uống nước','','I want to drink water.'],['ăn cơm','','I want to eat.'],['uống cà phê','','I want to drink coffee.'],['ăn','','I want to eat.']] },
 { f:['{}','bao nhiêu','tiền'], s:[['Cái này','','How much is this one?'],['Cà phê','','How much is the coffee?'],['Nước','','How much is the water?'],['Cơm','','How much is the rice?']] },
 { f:['Anh','{}','em'], s:[['yêu','','I love you.'],['nhớ','','I miss you.'],['cũng yêu','','I love you too.']] },
 { f:['Bây giờ','là','{}'], s:[['ba giờ','','It is three o\'clock now.'],['ba giờ rưỡi','','It is half past three now.'],['mười giờ','','It is ten o\'clock now.'],['sáu giờ rưỡi','','It is half past six now.']] },
 { f:['{}','ở đâu'], s:[['Nhà vệ sinh','','Where is the toilet?'],['Bạn','','Where are you?'],['Cà phê','','Where is the coffee?'],['Mẹ','','Where is mum?']] },
 { f:['Tôi','mua','{}'], s:[['hai chai nước','','I will buy two bottles of water.'],['một cốc cà phê','','I will buy a cup of coffee.'],['cái này','','I will buy this one.'],['ba chai','','I will buy three bottles.']] },
 { f:['Đây','là','{}','của','tôi'], s:[['mẹ','','This is my mother.'],['bố','','This is my father.'],['chị gái','','This is my older sister.'],['em trai','','This is my younger brother.']] },
 { f:['Rẽ','{}'], s:[['trái','','Turn left.'],['phải','','Turn right.']] },
 { f:['Tôi','{}','rồi'], s:[['ăn','','I have eaten already.'],['uống','','I have drunk already.'],['xong','','I am done already.'],['mua','','I have bought it already.']] },
 { f:['Tôi','thích','{}'], s:[['cà phê','','I like coffee.'],['tiếng Việt','','I like Vietnamese.'],['Hà Nội','','I like Hà Nội.'],['ăn cơm','','I like eating rice.']] },
 { f:['Tôi','hơi','{}'], s:[['mệt','','I am a bit tired.'],['đói','','I am a bit hungry.'],['lạnh','','I am a bit cold.'],['nóng','','I am a bit hot.']] },
 { f:['Tôi','là','{}'], s:[['người Pháp','','I am French.'],['giáo viên thể dục','','I am a PE teacher.'],['giáo viên','','I am a teacher.']] },
];
const VI_CONV = [
 { t:'At the café', after:8, turns:[
   [['Chào anh! Anh muốn uống gì?','','Hello! What would you like to drink?'], ['I want to drink coffee.',['Tôi','muốn','uống','cà phê']]],
   [['Anh ăn cơm không?','','Are you eating too?'], ['No, thank you.',['Không','cảm ơn']]],
   [['Hai mươi nghìn.','','Twenty thousand.'], ['Too expensive!',['Đắt','quá']]],
   [['Mười lăm nghìn, được không?','','Fifteen thousand, OK?'], ['Yes, thank you.',['Vâng','cảm ơn']]]] },
 { t:'A new friend', after:8, turns:[
   [['Xin chào! Anh tên là gì?','','Hello! What is your name?'], ['My name is Leo.',['Tôi','tên','là','Leo']]],
   [['Anh là người Mỹ à?','','Are you American?'], ['No, I am French.',['Không','tôi','là','người Pháp']]],
   [['Anh khỏe không?','','How are you?'], ['I am well, thank you.',['Tôi','khỏe','cảm ơn']]],
   [['Tạm biệt anh!','','Goodbye!'], ['Goodbye!',['Tạm biệt']]]] },
 { t:'On a motorbike taxi', after:16, turns:[
   [['Anh đi đâu?','','Where are you going?'], ['I am going to the old quarter.',['Tôi','đi','phố cổ']]],
   [['Anh biết nói tiếng Việt không?','','Can you speak Vietnamese?'], ['A little.',['Biết','một chút']]],
   [['Anh từng đi Sa Pa chưa?','','Have you ever been to Sa Pa?'], ['Never.',['Chưa bao giờ']]],
   [['Đến rồi. Ba mươi nghìn.','','We are here. Thirty thousand.'], ['Stop here, thank you.',['Dừng','ở','đây','cảm ơn']]]] },
 { t:'Dinner with family', after:16, turns:[
   [['Em đói không?','','Are you hungry?'], ['I am a bit hungry.',['Tôi','hơi','đói']]],
   [['Em muốn uống gì?','','What would you like to drink?'], ['A bottle of water.',['Một','chai','nước']]],
   [['Đây là mẹ của anh. Em bao nhiêu tuổi?','','This is my mother. How old are you?'], ['I am twenty-eight.',['Tôi','hai mươi tám','tuổi']]],
   [['Em làm nghề gì?','','What do you do?'], ['I am a PE teacher.',['Tôi','là','giáo viên','thể dục']]]] },
];
const VI_STORIES = [
 { t:'Coffee in Sài Gòn', after:8, lines:[
   ['Tôi là người Pháp.','','I am French.'],
   ['Tôi thích cà phê lắm.','','I really like coffee.'],
   ['Cà phê ở đây không đắt.','','The coffee here is not expensive.'],
   ['Một cốc mười lăm nghìn.','','One cup is fifteen thousand.'],
   ['Tôi uống hai cốc.','','I drink two cups.'],
   ['Bạn tôi uống nước.','','My friend drinks water.']],
   qs:[['How many cups does the writer drink?',['Two','One','Five']],['What does the friend drink?',['Water','Coffee','Nothing']]] },
 { t:'Good night', after:8, lines:[
   ['Em khỏe không?','','Are you well?'],
   ['Em khỏe, cảm ơn anh.','','I am well, thank you.'],
   ['Anh nhớ em lắm.','','I miss you a lot.'],
   ['Em cũng nhớ anh.','','I miss you too.'],
   ['Em đẹp lắm!','','You are very beautiful!'],
   ['Ngủ ngon!','','Sleep well!']],
   qs:[['How is she?',['Well','Tired','Hungry']],['What does he say at the end?',['Sleep well','Goodbye','Thank you']]] },
 { t:'A rainy day in Hà Nội', after:16, lines:[
   ['Bây giờ là tám giờ rưỡi.','','It is half past eight.'],
   ['Hôm nay trời mưa, hơi lạnh.','','Today it is raining, a bit cold.'],
   ['Tôi muốn uống cà phê.','','I want to drink coffee.'],
   ['Cà phê ở đó, không xa. Tôi đi xe ôm.','','The coffee is over there, not far. I go by motorbike taxi.'],
   ['Tôi mua hai cốc. Tất cả ba mươi nghìn.','','I buy two cups. Thirty thousand altogether.'],
   ['Rẻ lắm!','','Very cheap!']],
   qs:[['What is the weather like?',['Rainy and a bit cold','Hot','Sunny']],['How does the writer get there?',['By motorbike taxi','On foot','By bus']]] },
 { t:'My older sister', after:16, lines:[
   ['Chị gái tôi hai mươi tám tuổi.','','My older sister is twenty-eight.'],
   ['Chị là giáo viên ở Huế.','','She is a teacher in Huế.'],
   ['Chị từng đi Hà Nội, chưa bao giờ đi Sa Pa.','','She has been to Hà Nội, but never to Sa Pa.'],
   ['Hôm nay chị hơi mệt, cũng hơi đói.','','Today she is a bit tired, and a bit hungry too.'],
   ['Bây giờ chị muốn ăn cơm.','','Now she wants to eat.']],
   qs:[['What is her job?',['Teacher','Doctor','Driver']],['Where has she never been?',['Sa Pa','Hà Nội','Huế']]] },
];

// ---- Tagalog ----
const TL_PATS = [
 { f:['{}','po'], s:[['Salamat','','Thank you (polite).'],['Kumusta','','How are you? (polite)'],['Mabuti','','Fine (polite).']] },
 { f:['Gusto','{}'], s:[['ko ng kape','','I want coffee.'],['ko ng kanin','','I want rice.'],['mo ng kape','','You want coffee.'],['kong kumain','','I want to eat.']] },
 { f:['Oo,','{}'], s:[['sige','','Yes, OK.'],['salamat','','Yes, thank you.'],['pakiusap','','Yes, please.']] },
 { f:['{}','kape'], s:[['Isang','','One coffee.'],['Dalawang','','Two coffees.'],['Tatlong','','Three coffees.'],['Limang','','Five coffees.']] },
 { f:['{}','tao'], s:[['Anim na','','Six people.'],['Pitong','','Seven people.'],['Walong','','Eight people.'],['Sampung','','Ten people.']] },
 { f:['{}','na','ako'], s:[['Kumain','','I have eaten already.'],['Umuwi','','I have gone home already.'],['Mabuti','','I am fine now.']] },
 { f:['Uuwi','ako','{}'], s:[['bukas','','I will go home tomorrow.'],['mamaya','','I will go home later.'],['ngayon','','I will go home now.']] },
 { f:['{}','kita'], s:[['Mahal','','I love you.'],['Miss na','','I miss you.'],['Mahal na mahal','','I love you so much.']] },
 { f:['Alas','{}','na'], s:[['tres','','It is three o\'clock.'],['otso','','It is eight o\'clock.'],['diyes','','It is ten o\'clock.'],['tres y medya','','It is half past three.']] },
 { f:['Nasaan','ang','{}'], s:[['CR','','Where is the toilet?'],['bahay mo','','Where is your house?'],['kape','','Where is the coffee?']] },
 { f:['Magkano','ang','{}'], s:[['kape','','How much is the coffee?'],['tubig','','How much is the water?'],['kanin','','How much is the rice?'],['isang bote','','How much is one bottle?']] },
 { f:['{}','ko','siya'], s:[['Ate','','She is my older sister.'],['Kuya','','He is my older brother.'],['Nanay','','She is my mother.'],['Tatay','','He is my father.']] },
 { f:['Sa','{}','po'], s:[['kanan','','To the right, please.'],['kaliwa','','To the left, please.'],['Makati','','To Makati, please.']] },
 { f:['Nakapunta','na','ako','sa','{}'], s:[['Maynila','','I have been to Manila.'],['Boracay','','I have been to Boracay.'],['Palawan','','I have been to Palawan.'],['Baguio','','I have been to Baguio.']] },
 { f:['Pwede','ba','akong','{}'], s:[['kumain dito','','May I eat here?'],['umuwi','','May I go home?'],['magsalita','','May I speak?']] },
 { f:['Medyo','{}'], s:[['malamig','','It is a bit cold.'],['mainit','','It is a bit hot.'],['pagod ako','','I am a bit tired.'],['gutom ako','','I am a bit hungry.']] },
 { f:['{}','ako'], s:[['Taga-Pransya','','I am from France.'],['Guro','','I am a teacher.'],['Guro ng PE','','I am a PE teacher.']] },
];
const TL_CONV = [
 { t:'At the carinderia', after:8, turns:[
   [['Magandang araw po! Ano ang gusto mo?','','Good day! What would you like?'], ['I want rice.',['Gusto','ko','ng','kanin']]],
   [['Kape rin?','','Coffee too?'], ['Yes, two coffees.',['Oo','dalawang','kape']]],
   [['Sige po. Animnapung piso po.','','OK. Sixty pesos.'], ['Thank you.',['Salamat','po']]],
   [['Ingat po!','','Take care!'], ['Thank you, take care!',['Salamat','ingat']]]] },
 { t:'A new friend', after:8, turns:[
   [['Kumusta ka?','','How are you?'], ['I am fine. You?',['Mabuti','ako','ikaw']]],
   [['Mabuti rin. Gusto mo ng kape?','','Fine too. Do you want coffee?'], ['No, thank you.',['Hindi','salamat']]],
   [['Kailan ka uuwi?','','When are you going home?'], ['Tomorrow.',['Bukas']]],
   [['Ingat ka!','','Take care!'], ['Thank you!',['Salamat']]]] },
 { t:'In a jeepney', after:16, turns:[
   [['Saan ka pupunta?','','Where are you going?'], ['To Makati, please.',['Sa','Makati','po']]],
   [['Marunong ka bang magsalita ng Tagalog?','','Can you speak Tagalog?'], ['A little.',['Konti','lang']]],
   [['Nakapunta ka na ba sa Coron?','','Have you been to Coron?'], ['Not yet.',['Hindi','pa']]],
   [['Makati na po!','','This is Makati!'], ['Stop, please! Thank you.',['Para','po','salamat']]]] },
 { t:'Dinner with family', after:16, turns:[
   [['Gutom ka na?','','Are you hungry?'], ['I am a bit hungry.',['Medyo','gutom','ako']]],
   [['Gusto mo ng tubig?','','Would you like water?'], ['Yes, one bottle.',['Oo','isang','bote']]],
   [['Ito ang nanay ko. Ilang taon ka na?','','This is my mother. How old are you?'], ['Twenty-eight.',['Dalawampu\'t walo']]],
   [['Ano ang trabaho mo?','','What is your job?'], ['I am a PE teacher.',['Guro','ako','ng','PE']]]] },
];
const TL_STORIES = [
 { t:'Coffee time', after:8, lines:[
   ['Gusto ko ng kape.','','I like coffee.'],
   ['Kumain na ako ng kanin.','','I have already eaten rice.'],
   ['Ngayon, gusto ko ng dalawang kape.','','Now I want two coffees.'],
   ['Mamaya, uuwi ako.','','Later, I will go home.'],
   ['Bukas, kape!','','Tomorrow, coffee!']],
   qs:[['How many coffees does the writer want now?',['Two','One','Five']],['What has the writer already eaten?',['Rice','Nothing','Bread']]] },
 { t:'Miss you', after:8, lines:[
   ['Nasaan ka?','','Where are you?'],
   ['Sa bahay.','','At home.'],
   ['Kailan ka uuwi?','','When are you coming home?'],
   ['Bukas.','','Tomorrow.'],
   ['Miss na kita!','','I miss you!'],
   ['Mahal kita sobra. Ingat!','','I love you so much. Take care!']],
   qs:[['Where is the other person?',['At home','In Boracay','At a café']],['When are they coming home?',['Tomorrow','Today','Yesterday']]] },
 { t:'A rainy morning', after:16, lines:[
   ['Alas otso na ng umaga.','','It is eight in the morning.'],
   ['Umuulan ngayon, medyo malamig.','','It is raining now, a bit cold.'],
   ['Gusto kong bumili ng kape.','','I want to buy coffee.'],
   ['Hindi malayo. Sumakay ako ng dyip.','','It is not far. I take a jeepney.'],
   ['Magkano ang kape? Tatlumpung piso. Mura!','','How much is the coffee? Thirty pesos. Cheap!'],
   ['Gusto ko ng dalawang kape!','','I want two coffees!']],
   qs:[['What is the weather like?',['Rainy and a bit cold','Hot','Sunny']],['How does the writer get there?',['By jeepney','On foot','By taxi']]] },
 { t:'My older sister', after:16, lines:[
   ['Dalawampu\'t walong taon na ang ate ko.','','My older sister is twenty-eight.'],
   ['Guro siya sa Maynila.','','She is a teacher in Manila.'],
   ['Nakapunta na siya sa Boracay.','','She has been to Boracay.'],
   ['Hindi pa siya nakapunta sa Coron.','','She has not been to Coron yet.'],
   ['Medyo pagod siya ngayon.','','She is a bit tired today.'],
   ['Gutom na siya!','','She is hungry now!']],
   qs:[['What is her job?',['Teacher','Doctor','Driver']],['Where has she not been yet?',['Coron','Boracay','Manila']]] },
];

// ---- Bisaya ----
const CEB_PATS = [
 { f:['Maayo','{}'], s:[['ko','','I am fine.'],['pud ko','','I am fine too.'],['pud','','Good too.']] },
 { f:['Gusto','ko','og','{}'], s:[['kape','','I want coffee.'],['kan-on','','I want rice.'],['inom','','I want a drink.']] },
 { f:['Oo,','{}'], s:[['sige','','Yes, OK.'],['salamat','','Yes, thank you.'],['palihug','','Yes, please.']] },
 { f:['{}','ka','kape'], s:[['Usa','','One coffee.'],['Duha','','Two coffees.'],['Tulo','','Three coffees.'],['Lima','','Five coffees.']] },
 { f:['{}','ka','tawo'], s:[['Unom','','Six people.'],['Pito','','Seven people.'],['Walo','','Eight people.'],['Napulo','','Ten people.']] },
 { f:['{}','na','ko'], s:[['Nikaon','','I have eaten already.'],['Niuli','','I have gone home already.'],['Maayo','','I am fine now.']] },
 { f:['Mouli','ko','{}'], s:[['ugma','','I will go home tomorrow.'],['unya','','I will go home later.'],['karon','','I will go home now.']] },
 { f:['{}','kaayo','ka'], s:[['Gwapa','','You are very beautiful.'],['Maayo','','You are very good.']] },
 { f:['Alas','{}','na'], s:[['tres','','It is three o\'clock.'],['otso','','It is eight o\'clock.'],['diyes','','It is ten o\'clock.']] },
 { f:['Asa','ang','{}'], s:[['CR','','Where is the toilet?'],['balay','','Where is the house?'],['kape','','Where is the coffee?']] },
 { f:['Pila','ang','{}'], s:[['kape','','How much is the coffee?'],['tubig','','How much is the water?'],['kan-on','','How much is the rice?']] },
 { f:['{}','nako','siya'], s:[['Magulang','','She is my older sister.'],['Manghod','','He is my younger brother.'],['Nanay','','She is my mother.'],['Tatay','','He is my father.']] },
 { f:['Sa','{}','palihug'], s:[['tuo','','To the right, please.'],['wala','','To the left, please.'],['balay','','To the house, please.']] },
 { f:['Nakaadto','na','ko','sa','{}'], s:[['Sugbo','','I have been to Cebu.'],['Bohol','','I have been to Bohol.'],['Siargao','','I have been to Siargao.'],['Davao','','I have been to Davao.']] },
 { f:['Pwede','ko','{}'], s:[['mokaon diri','','May I eat here?'],['mouli','','May I go home?'],['moinom','','May I have a drink?']] },
 { f:['Medyo','{}'], s:[['bugnaw','','It is a bit cold.'],['init','','It is a bit hot.'],['kapoy ko','','I am a bit tired.'],['gutom ko','','I am a bit hungry.']] },
 { f:['{}','ko'], s:[['Taga-Pransya','','I am from France.'],['Magtutudlo','','I am a teacher.'],['Magtutudlo sa PE','','I am a PE teacher.']] },
];
const CEB_CONV = [
 { t:'At the carenderia', after:8, turns:[
   [['Maayong adlaw! Unsa imong gusto?','','Good day! What would you like?'], ['I want rice.',['Gusto','ko','og','kan-on']]],
   [['Kape pud?','','Coffee too?'], ['Yes, two coffees.',['Oo','duha','ka','kape']]],
   [['Sige. Kan-uman pesos.','','OK. Sixty pesos.'], ['Thank you.',['Salamat']]],
   [['Amping!','','Take care!'], ['Thank you, take care!',['Salamat','amping']]]] },
 { t:'A new friend', after:8, turns:[
   [['Kumusta ka?','','How are you?'], ['I am fine. You?',['Maayo','ko','ikaw']]],
   [['Maayo pud. Gusto ka og kape?','','Fine too. Do you want coffee?'], ['No, thank you.',['Dili','salamat']]],
   [['Kanus-a ka mouli?','','When are you going home?'], ['Tomorrow.',['Ugma']]],
   [['Amping!','','Take care!'], ['Thank you!',['Salamat']]]] },
 { t:'In a jeepney', after:16, turns:[
   [['Asa ka moadto?','','Where are you going?'], ['To Cebu, please.',['Sa','Sugbo','palihug']]],
   [['Kahibalo ka mag-Bisaya?','','Can you speak Bisaya?'], ['Just a little.',['Gamay','ra']]],
   [['Nakaadto ka na sa Siargao?','','Have you been to Siargao?'], ['Not yet.',['Wala','pa']]],
   [['Naa na ta sa Sugbo!','','We are in Cebu!'], ['Stop here! Thank you.',['Lugar','lang','salamat']]]] },
 { t:'Dinner with family', after:16, turns:[
   [['Gutom ka?','','Are you hungry?'], ['I am a bit hungry.',['Medyo','gutom','ko']]],
   [['Gusto ka og tubig?','','Would you like water?'], ['Yes, one bottle.',['Oo','usa','ka','botelya']]],
   [['Mao ni akong nanay. Pila na imong edad?','','This is my mother. How old are you?'], ['Twenty-eight.',['Baynte','otso']]],
   [['Unsa imong trabaho?','','What is your job?'], ['I am a PE teacher.',['Magtutudlo','ko','sa','PE']]]] },
];
const CEB_STORIES = [
 { t:'Coffee time', after:8, lines:[
   ['Gusto ko og kape.','','I like coffee.'],
   ['Nikaon na ko og kan-on.','','I have already eaten rice.'],
   ['Karon, gusto ko og duha ka kape.','','Now I want two coffees.'],
   ['Unya, mouli ko.','','Later, I will go home.'],
   ['Ugma, kape!','','Tomorrow, coffee!']],
   qs:[['How many coffees does the writer want now?',['Two','One','Five']],['What has the writer already eaten?',['Rice','Nothing','Bread']]] },
 { t:'Miss you', after:8, lines:[
   ['Asa ka?','','Where are you?'],
   ['Sa balay.','','At home.'],
   ['Kanus-a ka mouli?','','When are you coming home?'],
   ['Ugma.','','Tomorrow.'],
   ['Gimingaw ko nimo, palangga!','','I miss you, darling!'],
   ['Gihigugma ta ka. Amping!','','I love you. Take care!']],
   qs:[['Where is the other person?',['At home','In Davao','At a café']],['When are they coming home?',['Tomorrow','Today','Yesterday']]] },
 { t:'A rainy morning', after:16, lines:[
   ['Alas otso na sa buntag.','','It is eight in the morning.'],
   ['Nag-uwan karon, medyo bugnaw.','','It is raining now, a bit cold.'],
   ['Gusto ko mopalit og kape.','','I want to buy coffee.'],
   ['Dili layo. Musakay ko og jeep.','','It is not far. I take a jeepney.'],
   ['Pila ang kape? Traynta pesos. Barato!','','How much is the coffee? Thirty pesos. Cheap!'],
   ['Gusto ko og duha ka kape!','','I want two coffees!']],
   qs:[['What is the weather like?',['Rainy and a bit cold','Hot','Sunny']],['How does the writer get there?',['By jeepney','On foot','By taxi']]] },
 { t:'My older sister', after:16, lines:[
   ['Baynte otso na ang edad sa akong magulang.','','My older sister is twenty-eight.'],
   ['Magtutudlo siya sa Sugbo.','','She is a teacher in Cebu.'],
   ['Nakaadto na siya sa Bohol.','','She has been to Bohol.'],
   ['Wala pa siya makaadto sa Siargao.','','She has not been to Siargao yet.'],
   ['Medyo kapoy siya karon.','','She is a bit tired today.'],
   ['Gutom na siya!','','She is hungry now!']],
   qs:[['What is her job?',['Teacher','Doctor','Driver']],['Where has she not been yet?',['Siargao','Bohol','Cebu']]] },
];
