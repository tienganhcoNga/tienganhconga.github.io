/* 🎓 Bài nói kiểu THI CUỐI KỲ cho Lớp 4 (cô dặn 2026-12-15): mỗi Speaking r1–r10 có 2 bài, đặt cuối danh sách.
   1) talk: giám khảo (A) hỏi – bé (B) trả lời về bản thân, như phần "Getting to know you" trong đề thi.
   2) show: nói 4–6 câu về một chủ đề, như "Talk about your school".
   Chỉ dùng từ của các Unit bé đã học tới Speaking đó. speaking.js ghép vào r.tasks (gen:true, last:true). */
(function () {
  var EX = ["👩‍🏫", "Examiner"], ME = ["🧒", "{name}"];
  function talk(title, ic, tip, lines) { return { type: "talk", title: "Exam: " + title, ic: ic, roles: { A: EX, B: ME }, tip: tip, lines: lines }; }
  function show(title, ic, tip, lines) { return { type: "show", title: "Exam: " + title, ic: ic, tip: tip, lines: lines }; }
  var TIP_T = "Luyện như phòng thi: cô (hoặc máy) làm giám khảo hỏi, bé trả lời thành câu đầy đủ, nói về chính mình. Lần sau bé thay chỗ ___ bằng thông tin thật của bé.";
  var TIP_S = "Luyện phần nói 4–5 câu trong đề thi: bé nói liền một mạch, không nhìn chữ. Cô có thể bấm Ẩn để bé tự nói.";

  window.L4_EXAM = {
    r1: [
      talk("Getting to know you", "🙋", TIP_T, [
        ["A", "Hello! What's your name?", "Chào em! Em tên là gì?"],
        ["B", "<b>Hello</b>! My name is {name}.", "Em chào cô! Em tên là {name}."],
        ["A", "Where are you <b>from</b>?", "Em đến từ đâu?"],
        ["B", "I'm from <b>Viet Nam</b>.", "Em đến từ Việt Nam."],
        ["A", "What time do you <b>get up</b>?", "Em ngủ dậy lúc mấy giờ?"],
        ["B", "I get up at six <b>o'clock</b>.", "Em dậy lúc sáu giờ."],
        ["A", "Do you go to school on <b>Saturdays</b>?", "Thứ Bảy em có đi học không?"],
        ["B", "No, I don't. I go to school from <b>Monday</b> to <b>Friday</b>.", "Dạ không. Em đi học từ thứ Hai đến thứ Sáu."],
        ["A", "Great. Thank you, {name}!", "Tốt lắm. Cảm ơn em, {name}!"],
        ["B", "Thank you. <b>Goodbye</b>!", "Em cảm ơn cô. Em chào cô ạ!"]]),
      show("My day", "⏰", TIP_S, [
        ["📢", "Today, I'm going to tell you about my day.", "Hôm nay tớ sẽ kể về một ngày của tớ."],
        ["⏰", "I <b>get up</b> at six <b>o'clock</b>.", "Tớ dậy lúc sáu giờ."],
        ["🍞", "I <b>have breakfast</b> at six <b>thirty</b>.", "Tớ ăn sáng lúc sáu giờ rưỡi."],
        ["🏫", "I <b>go to school</b> at seven o'clock.", "Tớ đi học lúc bảy giờ."],
        ["📺", "I don't <b>watch TV</b> in the evening.", "Buổi tối tớ không xem ti vi."],
        ["📖", "I <b>do my homework</b> and go to bed at nine o'clock.", "Tớ làm bài tập rồi đi ngủ lúc chín giờ."]])
    ],
    r2: [
      talk("Birthdays and things I can do", "🎂", TIP_T, [
        ["A", "When's your <b>birthday</b>?", "Sinh nhật em vào khi nào?"],
        ["B", "It's in <b>May</b>.", "Vào tháng Năm ạ."],
        ["A", "What do you want to eat at your <b>party</b>?", "Em muốn ăn gì ở bữa tiệc?"],
        ["B", "I want some <b>chips</b> and a big <b>cake</b>.", "Em muốn ăn khoai tây chiên và một cái bánh to."],
        ["A", "Can you <b>swim</b>?", "Em biết bơi không?"],
        ["B", "No, I can't. But I can <b>ride a bike</b>.", "Dạ không. Nhưng em biết đi xe đạp."],
        ["A", "What can your best friend do?", "Bạn thân của em biết làm gì?"],
        ["B", "She can <b>sing</b> and <b>dance</b>.", "Bạn ấy biết hát và nhảy."],
        ["A", "Very good. Thank you, {name}!", "Rất tốt. Cảm ơn em, {name}!"],
        ["B", "Thank you. Goodbye!", "Em cảm ơn cô. Em chào cô ạ!"]]),
      show("My birthday party", "🎉", TIP_S, [
        ["📢", "Today, I'm going to tell you about my birthday party.", "Hôm nay tớ sẽ kể về bữa tiệc sinh nhật của tớ."],
        ["🎂", "My <b>birthday</b> is in <b>May</b>.", "Sinh nhật tớ vào tháng Năm."],
        ["👫", "My friends come to my house.", "Các bạn đến nhà tớ."],
        ["🍟", "We eat <b>chips</b> and a big <b>cake</b>.", "Chúng tớ ăn khoai tây chiên và một cái bánh to."],
        ["🎤", "My friend Mai can <b>sing</b> very well.", "Bạn Mai hát rất hay."],
        ["💃", "I can't sing, but I can <b>dance</b>! It's a fun party.", "Tớ không biết hát, nhưng tớ biết nhảy! Bữa tiệc vui lắm."]])
    ],
    r3: [
      talk("My school", "🏫", TIP_T, [
        ["A", "Where is your <b>school</b>?", "Trường em ở đâu?"],
        ["B", "It's in the city.", "Trường em ở trong thành phố."],
        ["A", "How many <b>buildings</b> are there?", "Trường em có mấy tòa nhà?"],
        ["B", "There are three buildings.", "Có ba tòa nhà ạ."],
        ["A", "Is there a <b>swimming pool</b>?", "Trường em có bể bơi không?"],
        ["B", "No, there isn't. But there's a big <b>playground</b>.", "Dạ không có. Nhưng có một sân chơi lớn."],
        ["A", "What subjects do you have today?", "Hôm nay em học những môn gì?"],
        ["B", "I have <b>Vietnamese</b>, <b>maths</b> and <b>English</b>.", "Em học tiếng Việt, toán và tiếng Anh."],
        ["A", "When do you have English?", "Em học tiếng Anh vào hôm nào?"],
        ["B", "I have it on <b>Mondays</b> and <b>Thursdays</b>.", "Em học vào thứ Hai và thứ Năm."]]),
      show("My school", "🏫", TIP_S, [
        ["📢", "Today, I'm going to tell you about my school.", "Hôm nay tớ sẽ kể về trường của tớ."],
        ["🏙️", "My school is in the city.", "Trường tớ ở trong thành phố."],
        ["🏢", "There are three <b>buildings</b>.", "Trường có ba tòa nhà."],
        ["📚", "There's a <b>library</b>, a <b>playground</b> and a <b>computer room</b>.", "Có thư viện, sân chơi và phòng máy tính."],
        ["🏊", "There isn't a <b>swimming pool</b>.", "Trường không có bể bơi."],
        ["❤️", "My favourite place is the library because I like reading books.", "Chỗ tớ thích nhất là thư viện vì tớ thích đọc sách."]])
    ],
    r4: [
      talk("Subjects and sports day", "🏅", TIP_T, [
        ["A", "What's your <b>favourite subject</b>?", "Môn học em thích nhất là gì?"],
        ["B", "It's <b>English</b>.", "Là tiếng Anh ạ."],
        ["A", "Why do you like it?", "Vì sao em thích môn đó?"],
        ["B", "Because I want to talk to my friends from other countries.", "Vì em muốn nói chuyện với các bạn ở nước khác."],
        ["A", "Do you like <b>maths</b>?", "Em có thích toán không?"],
        ["B", "No, I don't. It's difficult for me.", "Dạ không. Môn đó khó với em."],
        ["A", "When is your <b>sports day</b>?", "Hội thao của trường em vào khi nào?"],
        ["B", "It's in <b>November</b>.", "Vào tháng Mười Một ạ."],
        ["A", "What do you want to do on sports day?", "Ở hội thao em muốn chơi gì?"],
        ["B", "I want to <b>play volleyball</b> with my friends.", "Em muốn chơi bóng chuyền với các bạn."]]),
      show("Our sports day", "🏐", TIP_S, [
        ["📢", "Today, I'm going to tell you about our sports day.", "Hôm nay tớ sẽ kể về hội thao của trường tớ."],
        ["📅", "Our <b>sports day</b> is in <b>November</b>.", "Hội thao của trường tớ vào tháng Mười Một."],
        ["🏐", "I want to <b>play volleyball</b>.", "Tớ muốn chơi bóng chuyền."],
        ["🏃", "My friends want to <b>run a race</b>.", "Các bạn tớ muốn chạy thi."],
        ["🏓", "I don't want to <b>play table tennis</b>. It's too hard!", "Tớ không muốn chơi bóng bàn. Khó quá!"],
        ["📣", "We cheer for our team. I love sports day!", "Chúng tớ cổ vũ cho đội mình. Tớ rất thích hội thao!"]])
    ],
    r5: [
      talk("Holidays and home", "🏖️", TIP_T, [
        ["A", "Where were you last <b>summer</b>?", "Hè năm ngoái em ở đâu?"],
        ["B", "I was in the <b>countryside</b> with my family.", "Em ở quê với gia đình."],
        ["A", "Were you at the <b>beach</b>?", "Em có ra biển không?"],
        ["B", "No, I wasn't. I was at my grandparents' house.", "Dạ không. Em ở nhà ông bà."],
        ["A", "Where do you live now?", "Bây giờ em sống ở đâu?"],
        ["B", "I live in Tran Phu <b>Street</b>.", "Em sống ở đường Trần Phú."],
        ["A", "What's your street like?", "Con đường nhà em thế nào?"],
        ["B", "It's <b>busy</b> and <b>noisy</b>.", "Đường đông người và ồn ào ạ."],
        ["A", "Is your house big?", "Nhà em có to không?"],
        ["B", "No, it isn't. It's small, but it's very <b>nice</b>.", "Dạ không to. Nhà nhỏ nhưng rất đẹp."]]),
      show("My summer holiday", "🌾", TIP_S, [
        ["📢", "Today, I'm going to tell you about my summer holiday.", "Hôm nay tớ sẽ kể về kỳ nghỉ hè của tớ."],
        ["🌾", "Last <b>summer</b>, I was in the <b>countryside</b> with my family.", "Hè năm ngoái, tớ về quê với gia đình."],
        ["👵", "My grandparents live there.", "Ông bà tớ sống ở đó."],
        ["🏡", "The village is <b>quiet</b> and nice.", "Ngôi làng yên tĩnh và đẹp."],
        ["🏖️", "We weren't at the <b>beach</b>, but I could fly a kite every day.", "Chúng tớ không ra biển, nhưng ngày nào tớ cũng được thả diều."],
        ["😊", "I had a great holiday!", "Tớ đã có một kỳ nghỉ thật tuyệt!"]])
    ],
    r6: [
      talk("Jobs and people", "👩‍⚕️", TIP_T, [
        ["A", "What does your father do?", "Bố em làm nghề gì?"],
        ["B", "He's a <b>doctor</b>.", "Bố em là bác sĩ."],
        ["A", "Where does he work?", "Bố em làm việc ở đâu?"],
        ["B", "He works in a <b>hospital</b>.", "Bố em làm ở bệnh viện."],
        ["A", "What do you want to be? Why?", "Em muốn làm nghề gì? Vì sao?"],
        ["B", "I want to be a <b>teacher</b> because I like children.", "Em muốn làm giáo viên vì em thích trẻ con."],
        ["A", "What does your best friend look like?", "Bạn thân của em trông như thế nào?"],
        ["B", "She's <b>tall</b> and she has <b>long</b> hair.", "Bạn ấy cao và có tóc dài."],
        ["A", "Is she <b>short</b>?", "Bạn ấy có thấp không?"],
        ["B", "No, she isn't. She's taller than me!", "Dạ không. Bạn ấy còn cao hơn em!"]]),
      show("My best friend", "👭", TIP_S, [
        ["📢", "Today, I'm going to tell you about my best friend.", "Hôm nay tớ sẽ kể về bạn thân của tớ."],
        ["👧", "My best friend is Lan. She's from <b>Viet Nam</b>.", "Bạn thân của tớ là Lan. Bạn ấy đến từ Việt Nam."],
        ["📏", "She's <b>tall</b> and she has <b>long</b> hair.", "Bạn ấy cao và có tóc dài."],
        ["🎤", "She can sing and dance.", "Bạn ấy biết hát và nhảy."],
        ["🧮", "She doesn't like maths, but she loves music.", "Bạn ấy không thích toán, nhưng rất thích âm nhạc."],
        ["👩‍🎤", "She wants to be a <b>singer</b>. We play together at the weekend.", "Bạn ấy muốn làm ca sĩ. Cuối tuần chúng tớ chơi cùng nhau."]])
    ],
    r7: [
      talk("Daily activities and weekends", "🏡", TIP_T, [
        ["A", "What do you do in the <b>morning</b>?", "Buổi sáng em làm gì?"],
        ["B", "I <b>wash my face</b> and have breakfast.", "Em rửa mặt và ăn sáng."],
        ["A", "What does your mother do on <b>Saturdays</b>?", "Thứ Bảy mẹ em làm gì?"],
        ["B", "She <b>does yoga</b> in the morning.", "Buổi sáng mẹ em tập yoga."],
        ["A", "Where do you go on <b>Sundays</b>?", "Chủ nhật em đi đâu?"],
        ["B", "We go to the <b>cinema</b> together.", "Cả nhà em đi xem phim."],
        ["A", "Do you <b>clean the house</b> at the weekend?", "Cuối tuần em có dọn nhà không?"],
        ["B", "Yes, I do. I help my mum <b>wash the dishes</b>, too.", "Dạ có. Em còn giúp mẹ rửa bát nữa."],
        ["A", "Does your father work on Sundays?", "Chủ nhật bố em có đi làm không?"],
        ["B", "No, he doesn't. He <b>plays tennis</b> at the <b>sports centre</b>.", "Dạ không. Bố em chơi quần vợt ở trung tâm thể thao."]]),
      show("My family's weekends", "🎬", TIP_S, [
        ["📢", "Today, I'm going to tell you about my family's weekends.", "Hôm nay tớ sẽ kể về những ngày cuối tuần của gia đình tớ."],
        ["🎾", "On <b>Saturdays</b>, my father goes to the <b>sports centre</b>. He <b>plays tennis</b>.", "Thứ Bảy, bố tớ đến trung tâm thể thao. Bố chơi quần vợt."],
        ["🧘", "My mother <b>does yoga</b> in the morning.", "Mẹ tớ tập yoga vào buổi sáng."],
        ["🍽️", "I help my mum <b>wash the dishes</b>.", "Tớ giúp mẹ rửa bát."],
        ["🎬", "On <b>Sundays</b>, we go to the <b>cinema</b> together.", "Chủ nhật, cả nhà tớ đi xem phim."],
        ["❤️", "We don't stay at home all day. I love weekends!", "Nhà tớ không ở nhà cả ngày. Tớ rất thích cuối tuần!"]])
    ],
    r8: [
      talk("Weather and my town", "🌦️", TIP_T, [
        ["A", "What's the <b>weather</b> like today?", "Hôm nay thời tiết thế nào?"],
        ["B", "It's <b>sunny</b> and <b>hot</b>.", "Trời nắng và nóng ạ."],
        ["A", "Do you like <b>rainy</b> days?", "Em có thích ngày mưa không?"],
        ["B", "No, I don't. I can't play outside.", "Dạ không. Em không được chơi ngoài trời."],
        ["A", "Is there a <b>park</b> near your house?", "Gần nhà em có công viên không?"],
        ["B", "Yes, there is. It's <b>next to</b> the <b>supermarket</b>.", "Dạ có. Nó ở cạnh siêu thị."],
        ["A", "How can I get to the <b>post office</b>?", "Cô đi đến bưu điện bằng cách nào?"],
        ["B", "<b>Go straight</b> and <b>turn left</b>. It's on your right.", "Cô đi thẳng rồi rẽ trái. Bưu điện ở bên phải cô."],
        ["A", "Thank you very much, {name}!", "Cảm ơn em nhiều nhé, {name}!"],
        ["B", "You're welcome!", "Dạ không có gì ạ!"]]),
      show("My town", "🏙️", TIP_S, [
        ["📢", "Today, I'm going to tell you about my town.", "Hôm nay tớ sẽ kể về thị trấn của tớ."],
        ["☀️", "The <b>weather</b> is often <b>sunny</b> and <b>hot</b>.", "Thời tiết thường nắng và nóng."],
        ["🌳", "There's a big <b>park</b> near my house.", "Gần nhà tớ có một công viên lớn."],
        ["🛒", "The <b>supermarket</b> is <b>next to</b> the park.", "Siêu thị ở cạnh công viên."],
        ["🏟️", "There isn't a <b>stadium</b> in my town.", "Thị trấn tớ không có sân vận động."],
        ["🚲", "I ride my bike to the park when it isn't <b>rainy</b>.", "Khi trời không mưa, tớ đạp xe ra công viên."]])
    ],
    r9: [
      talk("Shopping and animals", "🦁", TIP_T, [
        ["A", "Where do you want to go this weekend?", "Cuối tuần này em muốn đi đâu?"],
        ["B", "I want to go to the <b>shopping centre</b>.", "Em muốn đi trung tâm mua sắm."],
        ["A", "What do you want to buy?", "Em muốn mua gì?"],
        ["B", "I want to buy a <b>T-shirt</b> and some <b>books</b>.", "Em muốn mua một cái áo phông và mấy quyển sách."],
        ["A", "Do you want to buy <b>shoes</b>?", "Em có muốn mua giày không?"],
        ["B", "No, I don't. My shoes are new.", "Dạ không. Giày của em còn mới."],
        ["A", "What animal do you like? Why?", "Em thích con vật nào? Vì sao?"],
        ["B", "I like <b>elephants</b> because they're big and <b>friendly</b>.", "Em thích voi vì voi to và thân thiện."],
        ["A", "Can elephants <b>climb</b> trees?", "Voi có trèo cây được không?"],
        ["B", "No, they can't! But <b>monkeys</b> can.", "Dạ không ạ! Nhưng khỉ thì trèo được."]]),
      show("My favourite animal", "🐘", TIP_S, [
        ["📢", "Today, I'm going to tell you about my favourite animal.", "Hôm nay tớ sẽ kể về con vật tớ thích nhất."],
        ["🐘", "My favourite animal is the <b>elephant</b>.", "Con vật tớ thích nhất là con voi."],
        ["🦒", "I saw some elephants at the <b>zoo</b> last Sunday.", "Chủ nhật vừa rồi tớ thấy mấy con voi ở sở thú."],
        ["💪", "They're very big and <b>strong</b>.", "Chúng rất to và khỏe."],
        ["🌳", "Elephants can't <b>climb</b> trees, but they can <b>swim</b>.", "Voi không trèo cây được, nhưng biết bơi."],
        ["🥰", "They're <b>friendly</b>. I love elephants!", "Voi rất thân thiện. Tớ rất yêu voi!"]])
    ],
    r10: [
      talk("My English year", "🏆", TIP_T, [
        ["A", "Hello, {name}! How old are you?", "Chào {name}! Em bao nhiêu tuổi?"],
        ["B", "I'm ten years old.", "Em mười tuổi ạ."],
        ["A", "What did you learn in English this year?", "Năm nay em học được gì trong môn tiếng Anh?"],
        ["B", "I learned about my school, my family and animals.", "Em học về trường, gia đình và các con vật."],
        ["A", "Where do you want to go this <b>summer</b>?", "Hè này em muốn đi đâu?"],
        ["B", "I want to go to a <b>summer camp</b>.", "Em muốn đi trại hè."],
        ["A", "What do you want to do there?", "Ở đó em muốn làm gì?"],
        ["B", "I want to <b>make friends</b> and <b>play games</b>.", "Em muốn kết bạn và chơi trò chơi."],
        ["A", "Is English difficult for you?", "Tiếng Anh có khó với em không?"],
        ["B", "No, it isn't. It's fun! I love English.", "Dạ không. Tiếng Anh vui lắm! Em rất thích tiếng Anh."]]),
      show("My summer camp", "🏕️", TIP_S, [
        ["📢", "Today, I'm going to tell you about my summer camp.", "Hôm nay tớ sẽ kể về trại hè của tớ."],
        ["🏕️", "This summer, I want to go to a <b>summer camp</b>.", "Hè này tớ muốn đi trại hè."],
        ["🚌", "My friends and I go there by bus.", "Tớ và các bạn đi xe buýt đến đó."],
        ["🔥", "We <b>play games</b> and sing songs around the <b>campfire</b>.", "Chúng tớ chơi trò chơi và hát quanh lửa trại."],
        ["📱", "We can't play games on our phones, but it's fine!", "Chúng tớ không được chơi điện thoại, nhưng không sao cả!"],
        ["🤝", "I want to <b>make</b> lots of new <b>friends</b> there.", "Tớ muốn kết thật nhiều bạn mới ở đó."]])
    ]
  };
})();
