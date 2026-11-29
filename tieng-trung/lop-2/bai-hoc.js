/* BÀI ĐÀM THOẠI TIẾNG TRUNG LỚP 2: SỬA Ở ĐÂY. 40 bài theo chủ đề đàm thoại hằng ngày, câu do mình tự viết (không chép sách).
   Dùng ở tieng-trung/lop-2/dam-thoai.html (l1 = Bài 1 … l40 = Bài 40).
   Mỗi bài: { n, zh, py, vi, ic, review?, keys:[[chữ Hán, pinyin, nghĩa]] (📝 Câu mẫu), w:[[hình, chữ Hán, pinyin, nghĩa, câu ví dụ, pinyin câu, nghĩa câu]],
     talk:[[chữ Hán, pinyin, nghĩa, vai 0=🧑 người kia, 1=🙂 秋芽]], speech:{t,intro,lines,end}, tips:[…], home:[…] }
   Nhân vật: 秋芽 Qiūyá (cô), 李明, 张丽, 王老师. */
/* Tiếng Trung Lớp 2: Đàm thoại hằng ngày, phần 1: Bài 1–10 (l1…l10). */
(window.ZHV = window.ZHV || {}).l1 = { n:"Bài 1", zh:"你好", py:"Nǐ hǎo", vi:"Chào hỏi", ic:"👋",
  keys:[
    ["你好！","Nǐ hǎo!","Chào bạn!"],
    ["您好！","Nín hǎo!","Chào ông/bà ạ! (kính trọng)"],
    ["你们好！","Nǐmen hǎo!","Chào các bạn!"],
    ["早上好！","Zǎoshang hǎo!","Chào buổi sáng!"],
    ["晚上好！","Wǎnshang hǎo!","Chào buổi tối!"],
    ["好久不见！","Hǎojiǔ bú jiàn!","Lâu rồi không gặp!"],
    ["明天见！","Míngtiān jiàn!","Mai gặp lại nhé!"],
    ["再见！","Zàijiàn!","Tạm biệt!"]
  ],
  w:[
    ["👋","你好","nǐ hǎo","chào bạn","<b>你好</b>，李明！","<b>Nǐ hǎo</b>, Lǐ Míng!","Chào Lý Minh!"],
    ["🙇","您","nín","ông, bà, ngài (kính trọng)","<b>您</b>好，王老师！","<b>Nín</b> hǎo, Wáng lǎoshī!","Em chào cô Vương ạ!"],
    ["👥","你们","nǐmen","các bạn","<b>你们</b>好！","<b>Nǐmen</b> hǎo!","Chào các bạn!"],
    ["🙌","大家","dàjiā","mọi người","<b>大家</b>好！","<b>Dàjiā</b> hǎo!","Chào mọi người!"],
    ["🌅","早上","zǎoshang","buổi sáng","<b>早上</b>好，张丽！","<b>Zǎoshang</b> hǎo, Zhāng Lì!","Chào buổi sáng, Trương Lệ!"],
    ["🌙","晚上","wǎnshang","buổi tối","<b>晚上</b>好！","<b>Wǎnshang</b> hǎo!","Chào buổi tối!"],
    ["⏳","好久不见","hǎojiǔ bú jiàn","lâu rồi không gặp","李明，<b>好久不见</b>！","Lǐ Míng, <b>hǎojiǔ bú jiàn</b>!","Lý Minh, lâu quá không gặp!"],
    ["👀","见","jiàn","gặp","晚上<b>见</b>！","Wǎnshang <b>jiàn</b>!","Tối gặp nhé!"],
    ["📅","明天","míngtiān","ngày mai","<b>明天</b>见，王老师！","<b>Míngtiān</b> jiàn, Wáng lǎoshī!","Mai gặp lại cô ạ!"],
    ["🙋","再见","zàijiàn","tạm biệt","老师，<b>再见</b>！","Lǎoshī, <b>zàijiàn</b>!","Em chào cô, tạm biệt cô ạ!"]
  ],
  talk:[
    ["秋芽，早上好！","Qiūyá, zǎoshang hǎo!","Thu Ngà, chào buổi sáng!",0],
    ["李明，早上好！好久不见！","Lǐ Míng, zǎoshang hǎo! Hǎojiǔ bú jiàn!","Lý Minh, chào buổi sáng! Lâu quá không gặp!",1],
    ["是啊，好久不见！","Shì a, hǎojiǔ bú jiàn!","Ừ, lâu quá không gặp!",0],
    ["王老师，您好！","Wáng lǎoshī, nín hǎo!","Em chào cô Vương ạ!",1],
    ["你们好！","Nǐmen hǎo!","Chào các em!",0],
    ["大家好！","Dàjiā hǎo!","Chào mọi người!",0],
    ["张丽，你好！","Zhāng Lì, nǐ hǎo!","Chào Trương Lệ!",1],
    ["秋芽，明天见！","Qiūyá, míngtiān jiàn!","Thu Ngà, mai gặp nhé!",0],
    ["好，明天见！再见！","Hǎo, míngtiān jiàn! Zàijiàn!","Ừ, mai gặp! Tạm biệt!",1]
  ],
  speech:{
    t:["打招呼","Dǎ zhāohu","Chào hỏi"],
    intro:["你们好！我叫秋芽。","Nǐmen hǎo! Wǒ jiào Qiūyá.","Chào các bạn! Mình tên là Thu Ngà."],
    lines:[
      ["🌅","<b>早上</b>，我说“早上好”。","<b>Zǎoshang</b>, wǒ shuō “zǎoshang hǎo”.","Buổi sáng, mình nói “chào buổi sáng”."],
      ["🙇","见老师，我说“<b>您好</b>”。","Jiàn lǎoshī, wǒ shuō “<b>nín hǎo</b>”.","Gặp thầy cô, mình nói “chào thầy/cô ạ”."],
      ["👥","见朋友们，我说“<b>你们好</b>”。","Jiàn péngyoumen, wǒ shuō “<b>nǐmen hǎo</b>”.","Gặp các bạn, mình nói “chào các bạn”."],
      ["🌙","<b>晚上</b>，我说“晚上好”。","<b>Wǎnshang</b>, wǒ shuō “wǎnshang hǎo”.","Buổi tối, mình nói “chào buổi tối”."],
      ["🙋","走的时候，我说“<b>再见</b>”。","Zǒu de shíhou, wǒ shuō “<b>zàijiàn</b>”.","Lúc ra về, mình nói “tạm biệt”."]
    ],
    end:["用中文问好很简单！","Yòng Zhōngwén wènhǎo hěn jiǎndān!","Chào hỏi bằng tiếng Trung thật đơn giản!"]
  },
  tips:[
    "<span class=\"hz\">你好</span> là hai thanh 3 đi liền: khi nói, <span class=\"hz\">你</span> đọc gần như thanh 2 (ní hǎo), nhưng pinyin vẫn viết nǐ hǎo.",
    "<span class=\"hz\">您</span> (nín) lịch sự hơn <span class=\"hz\">你</span>: dùng với thầy cô, người lớn tuổi, khách hàng. Chào nhiều người thì nói <span class=\"hz\">你们好</span> hoặc <span class=\"hz\">大家好</span>.",
    "Công thức chào rất dễ: tên / chức danh / buổi + <span class=\"hz\">好</span>: <span class=\"hz\">老师好、大家好、早上好</span>.",
    "<span class=\"hz\">不</span> đứng trước thanh 4 đổi thành thanh 2: <span class=\"hz\">好久不见</span> đọc hǎojiǔ bú jiàn.",
    "<span class=\"hz\">再见</span> zàijiàn: z đọc như “ts” không bật hơi, đừng đọc thành “d” tiếng Việt; j trong jiàn gần với “ch” tiếng Việt.",
    "Thời gian + <span class=\"hz\">见</span> = “hẹn gặp lúc…”: <span class=\"hz\">明天见、晚上见</span>."
  ],
  home:[
    "Mỗi sáng thức dậy, nói <span class=\"hz\">早上好</span> với người nhà (hoặc với gương!).",
    "Khi nhắn tin cho bạn người Trung, mở đầu bằng <span class=\"hz\">你好</span> và kết thúc bằng <span class=\"hz\">明天见</span> hay <span class=\"hz\">再见</span>.",
    "Gặp người lớn tuổi hoặc thầy cô, tập nói <span class=\"hz\">您好</span> thay cho <span class=\"hz\">你好</span>."
  ]
};

window.ZHV.l2 = { n:"Bài 2", zh:"你最近好吗", py:"Nǐ zuìjìn hǎo ma", vi:"Hỏi thăm sức khỏe", ic:"💪",
  review:"Ôn Bài 1: <span class=\"hz\">好久不见！</span>",
  keys:[
    ["你最近好吗？","Nǐ zuìjìn hǎo ma?","Dạo này bạn khỏe không?"],
    ["我很好，谢谢！","Wǒ hěn hǎo, xièxie!","Mình khỏe, cảm ơn!"],
    ["你呢？","Nǐ ne?","Còn bạn?"],
    ["我也很好。","Wǒ yě hěn hǎo.","Mình cũng khỏe."],
    ["你身体怎么样？","Nǐ shēntǐ zěnmeyàng?","Sức khỏe bạn thế nào?"],
    ["还可以。","Hái kěyǐ.","Cũng tạm được."],
    ["你爸爸妈妈好吗？","Nǐ bàba māma hǎo ma?","Bố mẹ bạn khỏe không?"],
    ["他们都很好。","Tāmen dōu hěn hǎo.","Bố mẹ mình đều khỏe."]
  ],
  w:[
    ["📆","最近","zuìjìn","dạo này, gần đây","你<b>最近</b>好吗？","Nǐ <b>zuìjìn</b> hǎo ma?","Dạo này bạn khỏe không?"],
    ["💪","身体","shēntǐ","sức khỏe, cơ thể","他<b>身体</b>很好。","Tā <b>shēntǐ</b> hěn hǎo.","Anh ấy rất khỏe."],
    ["❓","吗","ma","…không? (trợ từ hỏi)","你好<b>吗</b>？","Nǐ hǎo <b>ma</b>?","Bạn khỏe không?"],
    ["👍","很","hěn","rất","我<b>很</b>好。","Wǒ <b>hěn</b> hǎo.","Mình khỏe."],
    ["🙏","谢谢","xièxie","cảm ơn","我很好，<b>谢谢</b>！","Wǒ hěn hǎo, <b>xièxie</b>!","Mình khỏe, cảm ơn!"],
    ["↩️","呢","ne","còn … thì sao?","我很好，你<b>呢</b>？","Wǒ hěn hǎo, nǐ <b>ne</b>?","Mình khỏe, còn bạn?"],
    ["➕","也","yě","cũng","我<b>也</b>很好。","Wǒ <b>yě</b> hěn hǎo.","Mình cũng khỏe."],
    ["👪","都","dōu","đều","我们<b>都</b>很好。","Wǒmen <b>dōu</b> hěn hǎo.","Chúng mình đều khỏe."],
    ["🤔","怎么样","zěnmeyàng","thế nào","你身体<b>怎么样</b>？","Nǐ shēntǐ <b>zěnmeyàng</b>?","Sức khỏe bạn thế nào?"],
    ["👌","还可以","hái kěyǐ","cũng được, tạm ổn","我最近<b>还可以</b>。","Wǒ zuìjìn <b>hái kěyǐ</b>.","Dạo này mình cũng tạm."],
    ["😩","累","lèi","mệt","我今天很<b>累</b>。","Wǒ jīntiān hěn <b>lèi</b>.","Hôm nay mình rất mệt."],
    ["🛋️","休息","xiūxi","nghỉ ngơi","你多<b>休息</b>！","Nǐ duō <b>xiūxi</b>!","Bạn nghỉ ngơi nhiều vào nhé!"]
  ],
  talk:[
    ["秋芽，你好！好久不见！","Qiūyá, nǐ hǎo! Hǎojiǔ bú jiàn!","Thu Ngà, chào bạn! Lâu quá không gặp!",0],
    ["张丽，你好！你最近好吗？","Zhāng Lì, nǐ hǎo! Nǐ zuìjìn hǎo ma?","Chào Trương Lệ! Dạo này bạn khỏe không?",1],
    ["我很好，谢谢！你呢？","Wǒ hěn hǎo, xièxie! Nǐ ne?","Mình khỏe, cảm ơn! Còn bạn?",0],
    ["我也很好。你爸爸妈妈好吗？","Wǒ yě hěn hǎo. Nǐ bàba māma hǎo ma?","Mình cũng khỏe. Bố mẹ bạn khỏe không?",1],
    ["他们都很好。你身体怎么样？","Tāmen dōu hěn hǎo. Nǐ shēntǐ zěnmeyàng?","Bố mẹ mình đều khỏe. Còn sức khỏe bạn thế nào?",0],
    ["还可以，我最近很累。","Hái kěyǐ, wǒ zuìjìn hěn lèi.","Cũng tạm, dạo này mình hơi mệt.",1],
    ["你多休息！","Nǐ duō xiūxi!","Bạn nhớ nghỉ ngơi nhiều nhé!",0],
    ["好的，谢谢你！","Hǎo de, xièxie nǐ!","Ừ, cảm ơn bạn!",1],
    ["王老师，您好！您身体好吗？","Wáng lǎoshī, nín hǎo! Nín shēntǐ hǎo ma?","Em chào cô Vương! Cô có khỏe không ạ?",1],
    ["很好，谢谢。你们都好吗？","Hěn hǎo, xièxie. Nǐmen dōu hǎo ma?","Cô khỏe, cảm ơn em. Các em đều khỏe chứ?",0],
    ["我们都很好！","Wǒmen dōu hěn hǎo!","Chúng em đều khỏe ạ!",1]
  ],
  speech:{
    t:["问候","Wènhòu","Hỏi thăm"],
    intro:["我有很多中国朋友。","Wǒ yǒu hěn duō Zhōngguó péngyou.","Mình có nhiều bạn Trung Quốc."],
    lines:[
      ["💬","见朋友，我常问：“你<b>最近</b>好吗？”","Jiàn péngyou, wǒ cháng wèn: “Nǐ <b>zuìjìn</b> hǎo ma?”","Gặp bạn, mình hay hỏi: “Dạo này bạn khỏe không?”"],
      ["🙇","见老师，我问：“您<b>身体</b>好吗？”","Jiàn lǎoshī, wǒ wèn: “Nín <b>shēntǐ</b> hǎo ma?”","Gặp thầy cô, mình hỏi: “Thầy/cô có khỏe không ạ?”"],
      ["👪","我也问：“你爸爸妈妈<b>都</b>好吗？”","Wǒ yě wèn: “Nǐ bàba māma <b>dōu</b> hǎo ma?”","Mình cũng hỏi: “Bố mẹ bạn đều khỏe chứ?”"],
      ["🙏","朋友说：“我很好，<b>谢谢</b>！你<b>呢</b>？”","Péngyou shuō: “Wǒ hěn hǎo, <b>xièxie</b>! Nǐ <b>ne</b>?”","Bạn nói: “Mình khỏe, cảm ơn! Còn bạn?”"],
      ["😊","我说：“我<b>也</b>很好！”","Wǒ shuō: “Wǒ <b>yě</b> hěn hǎo!”","Mình nói: “Mình cũng khỏe!”"]
    ],
    end:["问候让朋友很高兴。","Wènhòu ràng péngyou hěn gāoxìng.","Lời hỏi thăm làm bạn bè vui lắm."]
  },
  tips:[
    "Thêm <span class=\"hz\">吗</span> vào cuối câu kể là thành câu hỏi có/không, không cần đổi trật tự từ: <span class=\"hz\">你很忙。→ 你很忙吗？</span>",
    "<span class=\"hz\">呢</span> dùng để hỏi lại “còn … thì sao?”: <span class=\"hz\">我很好，你呢？</span> Đây là cách hỏi lại tự nhiên nhất.",
    "Tính từ làm vị ngữ thường có <span class=\"hz\">很</span> đứng trước, và <span class=\"hz\">很</span> lúc này không mạnh như “rất”. Không dùng <span class=\"hz\">是</span>: nói <span class=\"hz\">我很好</span>, không nói <span class=\"hz\">我是好</span>.",
    "<span class=\"hz\">也</span> và <span class=\"hz\">都</span> đứng sau chủ ngữ, trước động từ/tính từ; đi cùng nhau thì <span class=\"hz\">也</span> trước <span class=\"hz\">都</span>: <span class=\"hz\">我们也都很好</span>.",
    "<span class=\"hz\">你好</span> là lời chào; <span class=\"hz\">你好吗</span> là câu hỏi thăm người đã quen, gặp lần đầu không dùng.",
    "<span class=\"hz\">身体</span> shēntǐ: sh cong lưỡi (như “s” miền Nam), t bật hơi nhẹ; <span class=\"hz\">谢谢</span> xièxie: chữ sau đọc thanh nhẹ, ngắn."
  ],
  home:[
    "Nhắn tin hỏi một người bạn: <span class=\"hz\">你最近好吗？</span> và tập trả lời bằng <span class=\"hz\">我很好，你呢？</span>",
    "Khi gọi điện cho bố mẹ, tập hỏi thầm bằng tiếng Trung trước: <span class=\"hz\">你们身体好吗？</span>",
    "Mỗi tối tự trả lời câu <span class=\"hz\">你今天怎么样？</span> bằng <span class=\"hz\">很好 / 还可以 / 很累</span>."
  ]
};

window.ZHV.l3 = { n:"Bài 3", zh:"你忙吗", py:"Nǐ máng ma", vi:"Công việc, bận rộn", ic:"💼",
  review:"Ôn Bài 2: <span class=\"hz\">我很好，你呢？</span>",
  keys:[
    ["你工作忙吗？","Nǐ gōngzuò máng ma?","Công việc của bạn có bận không?"],
    ["我最近很忙。","Wǒ zuìjìn hěn máng.","Dạo này mình rất bận."],
    ["不太忙。","Bú tài máng.","Không bận lắm."],
    ["你累不累？","Nǐ lèi bu lèi?","Bạn có mệt không?"],
    ["你做什么工作？","Nǐ zuò shénme gōngzuò?","Bạn làm nghề gì?"],
    ["我是软件测试员。","Wǒ shì ruǎnjiàn cèshìyuán.","Mình là nhân viên kiểm thử phần mềm."],
    ["我在家工作。","Wǒ zài jiā gōngzuò.","Mình làm việc ở nhà."],
    ["我也学习汉语。","Wǒ yě xuéxí Hànyǔ.","Mình cũng học tiếng Trung."]
  ],
  w:[
    ["💼","工作","gōngzuò","công việc; làm việc","你<b>工作</b>忙吗？","Nǐ <b>gōngzuò</b> máng ma?","Công việc của bạn bận không?"],
    ["🏃","忙","máng","bận","我最近很<b>忙</b>。","Wǒ zuìjìn hěn <b>máng</b>.","Dạo này mình rất bận."],
    ["🤏","不太","bú tài","không … lắm","我<b>不太</b>累。","Wǒ <b>bú tài</b> lèi.","Mình không mệt lắm."],
    ["🔨","做","zuò","làm","你<b>做</b>什么工作？","Nǐ <b>zuò</b> shénme gōngzuò?","Bạn làm nghề gì?"],
    ["❔","什么","shénme","gì, cái gì","这是<b>什么</b>？","Zhè shì <b>shénme</b>?","Đây là cái gì?"],
    ["🔤","英语","Yīngyǔ","tiếng Anh","她是<b>英语</b>老师。","Tā shì <b>Yīngyǔ</b> lǎoshī.","Cô ấy là giáo viên tiếng Anh."],
    ["🏫","学校","xuéxiào","trường học","她在<b>学校</b>工作。","Tā zài <b>xuéxiào</b> gōngzuò.","Cô ấy làm việc ở trường học."],
    ["📍","在","zài","ở, tại","我<b>在</b>家。","Wǒ <b>zài</b> jiā.","Mình ở nhà."],
    ["🏢","公司","gōngsī","công ty","李明在<b>公司</b>工作。","Lǐ Míng zài <b>gōngsī</b> gōngzuò.","Lý Minh làm việc ở công ty."],
    ["🩺","医生","yīshēng","bác sĩ","她妈妈是<b>医生</b>。","Tā māma shì <b>yīshēng</b>.","Mẹ cô ấy là bác sĩ."],
    ["📖","学习","xuéxí","học","我也<b>学习</b>汉语。","Wǒ yě <b>xuéxí</b> Hànyǔ.","Mình cũng học tiếng Trung."],
    ["🀄","汉语","Hànyǔ","tiếng Hán (tiếng Trung)","<b>汉语</b>很有意思。","<b>Hànyǔ</b> hěn yǒu yìsi.","Tiếng Trung rất thú vị."]
  ],
  talk:[
    ["秋芽，你工作忙吗？","Qiūyá, nǐ gōngzuò máng ma?","Thu Ngà, công việc của bạn có bận không?",0],
    ["我最近很忙。你呢？","Wǒ zuìjìn hěn máng. Nǐ ne?","Dạo này mình rất bận. Còn bạn?",1],
    ["我不太忙。","Wǒ bú tài máng.","Mình không bận lắm.",0],
    ["你做什么工作？","Nǐ zuò shénme gōngzuò?","Bạn làm nghề gì?",1],
    ["我在公司工作。你呢？","Wǒ zài gōngsī gōngzuò. Nǐ ne?","Mình làm ở công ty. Còn bạn?",0],
    ["我是软件测试员，在家工作。","Wǒ shì ruǎnjiàn cèshìyuán, zài jiā gōngzuò.","Mình là nhân viên kiểm thử phần mềm, làm việc ở nhà.",1],
    ["你累不累？","Nǐ lèi bu lèi?","Bạn có mệt không?",0],
    ["不太累。我上午学习汉语，下午工作。","Bú tài lèi. Wǒ shàngwǔ xuéxí Hànyǔ, xiàwǔ gōngzuò.","Không mệt lắm. Buổi sáng mình học tiếng Trung, buổi chiều làm việc.",1],
    ["你真棒！汉语难吗？","Nǐ zhēn bàng! Hànyǔ nán ma?","Bạn giỏi thật! Tiếng Trung có khó không?",0],
    ["不太难，很有意思！","Bú tài nán, hěn yǒu yìsi!","Không khó lắm, rất thú vị!",1]
  ],
  speech:{
    t:["我的工作","Wǒ de gōngzuò","Công việc của mình"],
    intro:["我是秋芽，我是越南人。","Wǒ shì Qiūyá, wǒ shì Yuènán rén.","Mình là Thu Ngà, mình là người Việt Nam."],
    lines:[
      ["💻","我是软件测试员，<b>在</b>家<b>工作</b>。","Wǒ shì ruǎnjiàn cèshìyuán, <b>zài</b> jiā <b>gōngzuò</b>.","Mình là nhân viên kiểm thử phần mềm, làm việc ở nhà."],
      ["🏢","我不在<b>公司</b>工作，我做自由职业。","Wǒ bú zài <b>gōngsī</b> gōngzuò, wǒ zuò zìyóu zhíyè.","Mình không làm ở công ty, mình làm việc tự do."],
      ["🏃","我的工作很<b>忙</b>。","Wǒ de gōngzuò hěn <b>máng</b>.","Công việc của mình rất bận."],
      ["😌","可是我<b>不太</b>累。","Kěshì wǒ <b>bú tài</b> lèi.","Nhưng mình không mệt lắm."],
      ["🀄","上午我<b>学习</b>汉语。","Shàngwǔ wǒ <b>xuéxí</b> Hànyǔ.","Buổi sáng mình học tiếng Trung."]
    ],
    end:["我很喜欢我的工作！","Wǒ hěn xǐhuan wǒ de gōngzuò!","Mình rất thích công việc của mình!"]
  },
  tips:[
    "<span class=\"hz\">不</span> trước thanh 4 đọc bú: <span class=\"hz\">不太</span> bú tài, <span class=\"hz\">不累</span> bú lèi; trước thanh 1, 2, 3 vẫn đọc bù: <span class=\"hz\">不忙</span> bù máng.",
    "Câu hỏi chính phản: <span class=\"hz\">累不累？忙不忙？</span> nghĩa như <span class=\"hz\">累吗？忙吗？</span> Đã dùng kiểu này thì không thêm <span class=\"hz\">吗</span>; <span class=\"hz\">不</span> ở giữa đọc nhẹ.",
    "<span class=\"hz\">在</span> + nơi chốn đứng TRƯỚC động từ: <span class=\"hz\">我在家工作</span> (tiếng Việt nói ngược: “làm việc ở nhà”).",
    "<span class=\"hz\">什么</span> đứng đúng chỗ của từ cần hỏi, không đưa lên đầu câu: <span class=\"hz\">你做什么工作？</span>",
    "<span class=\"hz\">不太</span> + tính từ là cách nói nhẹ nhàng, lịch sự hơn <span class=\"hz\">不</span>: <span class=\"hz\">不太忙、不太难</span>.",
    "<span class=\"hz\">汉语</span> Hànyǔ, <span class=\"hz\">英语</span> Yīngyǔ: âm ü tròn môi như nói “u” nhưng lưỡi đặt như nói “i”; đừng đọc thành “du”."
  ],
  home:[
    "Hỏi một người bạn: <span class=\"hz\">你工作忙吗？</span> và trả lời thật lòng bằng <span class=\"hz\">很忙 / 不太忙</span>.",
    "Giới thiệu nghề của mình trong 3 câu: <span class=\"hz\">我是…，我在…工作，我的工作很…</span>",
    "Mỗi tối tự hỏi <span class=\"hz\">今天累不累？</span> rồi trả lời thành câu đầy đủ."
  ]
};

window.ZHV.l4 = { n:"Bài 4", zh:"你叫什么名字", py:"Nǐ jiào shénme míngzi", vi:"Hỏi họ tên", ic:"📛",
  review:"Ôn Bài 3: <span class=\"hz\">你做什么工作？</span>",
  keys:[
    ["您贵姓？","Nín guìxìng?","Ông/bà họ gì ạ?"],
    ["我姓王。","Wǒ xìng Wáng.","Tôi họ Vương."],
    ["你叫什么名字？","Nǐ jiào shénme míngzi?","Bạn tên là gì?"],
    ["我叫秋芽。","Wǒ jiào Qiūyá.","Mình tên là Thu Ngà."],
    ["你是哪国人？","Nǐ shì nǎ guó rén?","Bạn là người nước nào?"],
    ["我是越南人。","Wǒ shì Yuènán rén.","Mình là người Việt Nam."],
    ["认识你很高兴。","Rènshi nǐ hěn gāoxìng.","Rất vui được làm quen với bạn."],
    ["我也很高兴。","Wǒ yě hěn gāoxìng.","Mình cũng rất vui."]
  ],
  w:[
    ["🎩","贵姓","guìxìng","quý danh (hỏi họ lịch sự)","您<b>贵姓</b>？","Nín <b>guìxìng</b>?","Ông họ gì ạ?"],
    ["🏷️","姓","xìng","họ; mang họ","我<b>姓</b>李。","Wǒ <b>xìng</b> Lǐ.","Tôi họ Lý."],
    ["📣","叫","jiào","tên là, gọi là","我<b>叫</b>张丽。","Wǒ <b>jiào</b> Zhāng Lì.","Mình tên là Trương Lệ."],
    ["📛","名字","míngzi","tên","你叫什么<b>名字</b>？","Nǐ jiào shénme <b>míngzi</b>?","Bạn tên là gì?"],
    ["🌏","哪","nǎ","nào","你是<b>哪</b>国人？","Nǐ shì <b>nǎ</b> guó rén?","Bạn là người nước nào?"],
    ["🧑","人","rén","người","他是北京<b>人</b>。","Tā shì Běijīng <b>rén</b>.","Anh ấy là người Bắc Kinh."],
    ["🌾","越南","Yuènán","Việt Nam","我是<b>越南</b>人。","Wǒ shì <b>Yuènán</b> rén.","Mình là người Việt Nam."],
    ["🏯","中国","Zhōngguó","Trung Quốc","李明是<b>中国</b>人。","Lǐ Míng shì <b>Zhōngguó</b> rén.","Lý Minh là người Trung Quốc."],
    ["🤝","认识","rènshi","quen biết, làm quen","<b>认识</b>你很高兴。","<b>Rènshi</b> nǐ hěn gāoxìng.","Rất vui được làm quen với bạn."],
    ["😄","高兴","gāoxìng","vui, vui mừng","我很<b>高兴</b>。","Wǒ hěn <b>gāoxìng</b>.","Mình rất vui."],
    ["🙅","不是","bú shì","không phải","我<b>不是</b>中国人。","Wǒ <b>bú shì</b> Zhōngguó rén.","Mình không phải người Trung Quốc."]
  ],
  talk:[
    ["您好！请问，您贵姓？","Nín hǎo! Qǐngwèn, nín guìxìng?","Chào anh! Xin hỏi, anh họ gì ạ?",1],
    ["我姓陈。你叫什么名字？","Wǒ xìng Chén. Nǐ jiào shénme míngzi?","Tôi họ Trần. Cô tên là gì?",0],
    ["我叫秋芽。","Wǒ jiào Qiūyá.","Tôi tên là Thu Ngà.",1],
    ["秋芽，你的名字很好听！你是哪国人？","Qiūyá, nǐ de míngzi hěn hǎotīng! Nǐ shì nǎ guó rén?","Thu Ngà, tên cô hay quá! Cô là người nước nào?",0],
    ["我是越南人。您是北京人吗？","Wǒ shì Yuènán rén. Nín shì Běijīng rén ma?","Tôi là người Việt Nam. Anh là người Bắc Kinh à?",1],
    ["不是，我是上海人。","Bú shì, wǒ shì Shànghǎi rén.","Không phải, tôi là người Thượng Hải.",0],
    ["陈先生，认识您很高兴。","Chén xiānsheng, rènshi nín hěn gāoxìng.","Anh Trần, rất vui được làm quen với anh.",1],
    ["认识你，我也很高兴。","Rènshi nǐ, wǒ yě hěn gāoxìng.","Được làm quen với cô, tôi cũng rất vui.",0],
    ["你的汉语很好！","Nǐ de Hànyǔ hěn hǎo!","Tiếng Trung của cô tốt quá!",0],
    ["谢谢！我还在学习。","Xièxie! Wǒ hái zài xuéxí.","Cảm ơn anh! Tôi vẫn đang học.",1]
  ],
  speech:{
    t:["我的名字","Wǒ de míngzi","Tên của mình"],
    intro:["大家好！","Dàjiā hǎo!","Chào mọi người!"],
    lines:[
      ["🏷️","越南有很多人<b>姓</b>阮。","Yuènán yǒu hěn duō rén <b>xìng</b> Ruǎn.","Ở Việt Nam rất nhiều người họ Nguyễn."],
      ["📛","我的中文<b>名字</b><b>叫</b>秋芽。","Wǒ de Zhōngwén <b>míngzi</b> <b>jiào</b> Qiūyá.","Tên tiếng Trung của mình là Qiūyá."],
      ["🌾","我是<b>越南</b>人。","Wǒ shì <b>Yuènán</b> rén.","Mình là người Việt Nam."],
      ["🙅","我<b>不是</b>中国人，可是我有很多<b>中国</b>朋友。","Wǒ <b>bú shì</b> Zhōngguó rén, kěshì wǒ yǒu hěn duō <b>Zhōngguó</b> péngyou.","Mình không phải người Trung Quốc, nhưng mình có nhiều bạn Trung Quốc."],
      ["🤝","<b>认识</b>你们，我很<b>高兴</b>！","<b>Rènshi</b> nǐmen, wǒ hěn <b>gāoxìng</b>!","Được làm quen với các bạn, mình rất vui!"]
    ],
    end:["请多关照！","Qǐng duō guānzhào!","Mong mọi người giúp đỡ!"]
  },
  tips:[
    "<span class=\"hz\">您贵姓？</span> chỉ dùng để hỏi họ người khác một cách lịch sự; trả lời <span class=\"hz\">我姓…</span>, không bao giờ nói <span class=\"hz\">我贵姓…</span>",
    "<span class=\"hz\">姓</span> + họ; <span class=\"hz\">叫</span> + họ tên hoặc tên: <span class=\"hz\">我姓李，叫李明</span>.",
    "<span class=\"hz\">哪</span> nǎ (nào) và <span class=\"hz\">那</span> nà (kia, đó) chỉ khác thanh điệu: <span class=\"hz\">哪国人？</span> đọc lên giọng xuống giọng rõ ràng.",
    "<span class=\"hz\">人</span> rén, <span class=\"hz\">认识</span> rènshi: r cong lưỡi, gần “r” đọc nhẹ, không rung, đừng đọc thành “d” hay “l”.",
    "Họ Việt Nam có chữ Hán riêng: Nguyễn <span class=\"hz\">阮</span> Ruǎn, Trần <span class=\"hz\">陈</span> Chén, Lê <span class=\"hz\">黎</span> Lí, Phạm <span class=\"hz\">范</span> Fàn, Lý <span class=\"hz\">李</span> Lǐ.",
    "<span class=\"hz\">认识你很高兴</span> chỉ nói khi gặp lần đầu. <span class=\"hz\">不是</span> đọc bú shì vì <span class=\"hz\">是</span> là thanh 4."
  ],
  home:[
    "Tìm chữ Hán của họ mình (ví dụ Nguyễn <span class=\"hz\">阮</span>) và tập nói <span class=\"hz\">我姓阮</span>.",
    "Tự giới thiệu trước gương: <span class=\"hz\">我叫…，我是越南人，认识你很高兴</span>.",
    "Khi xem phim Trung Quốc, để ý nghe câu <span class=\"hz\">你叫什么名字？</span> và <span class=\"hz\">您贵姓？</span>"
  ]
};

window.ZHV.l5 = { n:"Bài 5", zh:"这是我朋友", py:"Zhè shì wǒ péngyou", vi:"Giới thiệu người khác", ic:"👫",
  review:"Ôn Bài 4: <span class=\"hz\">认识你很高兴。</span>",
  keys:[
    ["我来介绍一下。","Wǒ lái jièshào yíxià.","Để mình giới thiệu một chút."],
    ["这是我的朋友张丽。","Zhè shì wǒ de péngyou Zhāng Lì.","Đây là bạn mình, Trương Lệ."],
    ["他是我的同学。","Tā shì wǒ de tóngxué.","Anh ấy là bạn học của mình."],
    ["她是谁？","Tā shì shéi?","Cô ấy là ai?"],
    ["那是我们的老师。","Nà shì wǒmen de lǎoshī.","Kia là cô giáo của chúng mình."],
    ["你们是同事吗？","Nǐmen shì tóngshì ma?","Các bạn là đồng nghiệp à?"],
    ["我们是好朋友。","Wǒmen shì hǎo péngyou.","Chúng mình là bạn thân."],
    ["欢迎你！","Huānyíng nǐ!","Chào mừng bạn!"]
  ],
  w:[
    ["🎤","介绍","jièshào","giới thiệu","我<b>介绍</b>一下。","Wǒ <b>jièshào</b> yíxià.","Mình giới thiệu một chút."],
    ["☝️","一下","yíxià","một chút (làm nhẹ động từ)","请等<b>一下</b>。","Qǐng děng <b>yíxià</b>.","Xin chờ một chút."],
    ["👉","这","zhè","đây, này","<b>这</b>是李明。","<b>Zhè</b> shì Lǐ Míng.","Đây là Lý Minh."],
    ["👈","那","nà","kia, đó","<b>那</b>是王老师。","<b>Nà</b> shì Wáng lǎoshī.","Kia là cô Vương."],
    ["🔗","的","de","của","这是我<b>的</b>手机。","Zhè shì wǒ <b>de</b> shǒujī.","Đây là điện thoại của mình."],
    ["👫","朋友","péngyou","bạn bè","她是我的好<b>朋友</b>。","Tā shì wǒ de hǎo <b>péngyou</b>.","Cô ấy là bạn thân của mình."],
    ["🎒","同学","tóngxué","bạn học","他是我的<b>同学</b>。","Tā shì wǒ de <b>tóngxué</b>.","Anh ấy là bạn học của mình."],
    ["💼","同事","tóngshì","đồng nghiệp","她是我的<b>同事</b>。","Tā shì wǒ de <b>tóngshì</b>.","Cô ấy là đồng nghiệp của mình."],
    ["🕵️","谁","shéi","ai","他是<b>谁</b>？","Tā shì <b>shéi</b>?","Anh ấy là ai?"],
    ["👩","她","tā","cô ấy, chị ấy","<b>她</b>是张丽。","<b>Tā</b> shì Zhāng Lì.","Cô ấy là Trương Lệ."],
    ["🎉","欢迎","huānyíng","hoan nghênh, chào mừng","<b>欢迎</b>你们！","<b>Huānyíng</b> nǐmen!","Chào mừng các bạn!"]
  ],
  talk:[
    ["秋芽，她是谁？","Qiūyá, tā shì shéi?","Thu Ngà, cô ấy là ai thế?",0],
    ["她是我的好朋友张丽。我来介绍一下。","Tā shì wǒ de hǎo péngyou Zhāng Lì. Wǒ lái jièshào yíxià.","Cô ấy là bạn thân của mình, Trương Lệ. Để mình giới thiệu nhé.",1],
    ["张丽，这是李明，他是我的同学。","Zhāng Lì, zhè shì Lǐ Míng, tā shì wǒ de tóngxué.","Trương Lệ, đây là Lý Minh, anh ấy là bạn học của mình.",1],
    ["你好，张丽！认识你很高兴。","Nǐ hǎo, Zhāng Lì! Rènshi nǐ hěn gāoxìng.","Chào Trương Lệ! Rất vui được làm quen với bạn.",0],
    ["认识你，我也很高兴！","Rènshi nǐ, wǒ yě hěn gāoxìng!","Được quen bạn, mình cũng rất vui!",0],
    ["秋芽，那是谁？","Qiūyá, nà shì shéi?","Thu Ngà, kia là ai vậy?",0],
    ["那是我们的老师，王老师。","Nà shì wǒmen de lǎoshī, Wáng lǎoshī.","Kia là cô giáo của chúng mình, cô Vương.",1],
    ["王老师，您好！这是我的朋友张丽。","Wáng lǎoshī, nín hǎo! Zhè shì wǒ de péngyou Zhāng Lì.","Em chào cô Vương! Đây là bạn em, Trương Lệ.",1],
    ["张丽，欢迎你！你们是同事吗？","Zhāng Lì, huānyíng nǐ! Nǐmen shì tóngshì ma?","Chào mừng em, Trương Lệ! Hai em là đồng nghiệp à?",0],
    ["不是，我们是好朋友。","Bú shì, wǒmen shì hǎo péngyou.","Không ạ, chúng em là bạn thân.",1]
  ],
  speech:{
    t:["我的朋友们","Wǒ de péngyoumen","Những người bạn của mình"],
    intro:["我来介绍一下我的朋友们。","Wǒ lái jièshào yíxià wǒ de péngyoumen.","Mình xin giới thiệu những người bạn của mình."],
    lines:[
      ["👩","<b>这</b>是张丽，<b>她</b>是我的好朋友。","<b>Zhè</b> shì Zhāng Lì, <b>tā</b> shì wǒ de hǎo péngyou.","Đây là Trương Lệ, cô ấy là bạn thân của mình."],
      ["👨","这是李明，他是我的<b>同学</b>。","Zhè shì Lǐ Míng, tā shì wǒ de <b>tóngxué</b>.","Đây là Lý Minh, anh ấy là bạn học của mình."],
      ["📚","<b>那</b>是王老师，她是我们<b>的</b>汉语老师。","<b>Nà</b> shì Wáng lǎoshī, tā shì wǒmen <b>de</b> Hànyǔ lǎoshī.","Kia là cô Vương, cô ấy là cô giáo tiếng Trung của chúng mình."],
      ["💼","李明的<b>同事</b>也是我的朋友。","Lǐ Míng de <b>tóngshì</b> yě shì wǒ de péngyou.","Đồng nghiệp của Lý Minh cũng là bạn mình."],
      ["🎉","他们都很<b>欢迎</b>我。","Tāmen dōu hěn <b>huānyíng</b> wǒ.","Họ đều rất chào đón mình."]
    ],
    end:["有朋友真好！","Yǒu péngyou zhēn hǎo!","Có bạn bè thật tuyệt!"]
  },
  tips:[
    "<span class=\"hz\">一下</span> đặt sau động từ làm câu nhẹ nhàng: <span class=\"hz\">介绍一下、等一下、看一下</span>. <span class=\"hz\">一</span> trước thanh 4 đọc thanh 2: yíxià.",
    "<span class=\"hz\">他</span> (anh ấy), <span class=\"hz\">她</span> (cô ấy), <span class=\"hz\">它</span> (nó, con vật, đồ vật) đều đọc tā, chỉ khác chữ viết.",
    "<span class=\"hz\">谁</span> có hai cách đọc: shéi (khẩu ngữ, phổ biến) và shuí; cả hai đều đúng.",
    "<span class=\"hz\">的</span> = “của”: <span class=\"hz\">我的手机</span>. Với người thân, bạn bè gần gũi thường bỏ <span class=\"hz\">的</span>: <span class=\"hz\">我朋友、我妈妈</span>.",
    "Khi giới thiệu ai đó, người Trung chỉ tay và nói <span class=\"hz\">这是…</span> (đây là…) chứ không nói <span class=\"hz\">他是…</span> ngay từ đầu.",
    "<span class=\"hz\">这</span> zhè: zh cong lưỡi, không bật hơi; <span class=\"hz\">同学</span> tóngxué: t bật hơi mạnh, xué tròn môi ở âm ü."
  ],
  home:[
    "Mở ảnh gia đình hoặc bạn bè, chỉ từng người và nói <span class=\"hz\">这是我的…，他/她是…</span>",
    "Lần tới giới thiệu hai người bạn với nhau, mở đầu bằng <span class=\"hz\">我来介绍一下</span>.",
    "Viết 3 câu về một đồng nghiệp: <span class=\"hz\">她是我的同事，她叫…，她是…人</span>."
  ]
};

window.ZHV.l6 = { n:"Bài 6", zh:"今天几号", py:"Jīntiān jǐ hào", vi:"Ngày sinh, ngày tháng", ic:"🎂",
  review:"Ôn Bài 5: <span class=\"hz\">我来介绍一下。</span>",
  keys:[
    ["今天几月几号？","Jīntiān jǐ yuè jǐ hào?","Hôm nay là ngày mấy tháng mấy?"],
    ["今天五月二十号。","Jīntiān wǔ yuè èrshí hào.","Hôm nay là ngày 20 tháng 5."],
    ["今天星期几？","Jīntiān xīngqī jǐ?","Hôm nay thứ mấy?"],
    ["今天星期三。","Jīntiān xīngqīsān.","Hôm nay thứ Tư."],
    ["你的生日是几月几号？","Nǐ de shēngrì shì jǐ yuè jǐ hào?","Sinh nhật bạn là ngày mấy tháng mấy?"],
    ["李明的生日是八月十五号。","Lǐ Míng de shēngrì shì bā yuè shíwǔ hào.","Sinh nhật Lý Minh là ngày 15 tháng 8."],
    ["祝你生日快乐！","Zhù nǐ shēngrì kuàilè!","Chúc bạn sinh nhật vui vẻ!"],
    ["我们晚上一起吃饭吧！","Wǒmen wǎnshang yìqǐ chīfàn ba!","Tối nay chúng mình cùng ăn cơm nhé!"]
  ],
  w:[
    ["🈷️","月","yuè","tháng","现在是五<b>月</b>。","Xiànzài shì wǔ <b>yuè</b>.","Bây giờ là tháng Năm."],
    ["📅","号","hào","ngày (trong tháng)","今天十五<b>号</b>。","Jīntiān shíwǔ <b>hào</b>.","Hôm nay ngày 15."],
    ["🔢","几","jǐ","mấy","今天星期<b>几</b>？","Jīntiān xīngqī <b>jǐ</b>?","Hôm nay thứ mấy?"],
    ["📆","星期","xīngqī","tuần; thứ","今天<b>星期</b>三。","Jīntiān <b>xīngqī</b>sān.","Hôm nay thứ Tư."],
    ["☀️","今天","jīntiān","hôm nay","<b>今天</b>几号？","<b>Jīntiān</b> jǐ hào?","Hôm nay ngày mấy?"],
    ["⏪","昨天","zuótiān","hôm qua","<b>昨天</b>是星期二。","<b>Zuótiān</b> shì xīngqī'èr.","Hôm qua là thứ Ba."],
    ["🎂","生日","shēngrì","sinh nhật","你的<b>生日</b>是几号？","Nǐ de <b>shēngrì</b> shì jǐ hào?","Sinh nhật bạn là ngày mấy?"],
    ["🎁","祝","zhù","chúc","<b>祝</b>你生日快乐！","<b>Zhù</b> nǐ shēngrì kuàilè!","Chúc bạn sinh nhật vui vẻ!"],
    ["🥳","快乐","kuàilè","vui vẻ","新年<b>快乐</b>！","Xīnnián <b>kuàilè</b>!","Chúc mừng năm mới!"],
    ["🤗","一起","yìqǐ","cùng nhau","我们<b>一起</b>去吧。","Wǒmen <b>yìqǐ</b> qù ba.","Chúng mình cùng đi nhé."],
    ["🍚","吃饭","chīfàn","ăn cơm","晚上一起<b>吃饭</b>吧！","Wǎnshang yìqǐ <b>chīfàn</b> ba!","Tối nay cùng ăn cơm nhé!"],
    ["💡","吧","ba","nhé, đi (lời rủ, gợi ý)","我们走<b>吧</b>！","Wǒmen zǒu <b>ba</b>!","Chúng mình đi thôi!"]
  ],
  talk:[
    ["秋芽，今天几月几号？","Qiūyá, jīntiān jǐ yuè jǐ hào?","Thu Ngà, hôm nay ngày mấy tháng mấy nhỉ?",0],
    ["今天八月十四号，星期五。","Jīntiān bā yuè shísì hào, xīngqīwǔ.","Hôm nay ngày 14 tháng 8, thứ Sáu.",1],
    ["明天是李明的生日！","Míngtiān shì Lǐ Míng de shēngrì!","Mai là sinh nhật Lý Minh đấy!",0],
    ["真的吗？明天是八月十五号，星期六……","Zhēn de ma? Míngtiān shì bā yuè shíwǔ hào, xīngqīliù……","Thật à? Mai là ngày 15 tháng 8, thứ Bảy…",1],
    ["我们晚上一起吃饭吧！","Wǒmen wǎnshang yìqǐ chīfàn ba!","Tối mai chúng mình cùng đi ăn nhé!",1],
    ["好啊！秋芽，你的生日是几月几号？","Hǎo a! Qiūyá, nǐ de shēngrì shì jǐ yuè jǐ hào?","Hay đấy! Thu Ngà, sinh nhật bạn là ngày nào?",0],
    ["我的生日在十二月。你呢？","Wǒ de shēngrì zài shí'èr yuè. Nǐ ne?","Sinh nhật mình vào tháng 12. Còn bạn?",1],
    ["我的生日是三月八号。","Wǒ de shēngrì shì sān yuè bā hào.","Sinh nhật mình là ngày 8 tháng 3.",0],
    ["李明，祝你生日快乐！","Lǐ Míng, zhù nǐ shēngrì kuàilè!","Lý Minh, chúc bạn sinh nhật vui vẻ!",1],
    ["谢谢你们！我今天很高兴！","Xièxie nǐmen! Wǒ jīntiān hěn gāoxìng!","Cảm ơn các bạn! Hôm nay mình vui lắm!",0]
  ],
  speech:{
    t:["李明的生日","Lǐ Míng de shēngrì","Sinh nhật Lý Minh"],
    intro:["李明的生日是八月十五号。","Lǐ Míng de shēngrì shì bā yuè shíwǔ hào.","Sinh nhật Lý Minh là ngày 15 tháng 8."],
    lines:[
      ["📆","今年八月十五号是<b>星期</b>六。","Jīnnián bā yuè shíwǔ hào shì <b>xīngqī</b>liù.","Năm nay ngày 15 tháng 8 là thứ Bảy."],
      ["🤗","朋友们都去他家，我们<b>一起</b>吃饭。","Péngyoumen dōu qù tā jiā, wǒmen <b>yìqǐ</b> chīfàn.","Bạn bè đều đến nhà anh ấy, chúng mình cùng ăn cơm."],
      ["🎂","我们吃<b>生日</b>蛋糕。","Wǒmen chī <b>shēngrì</b> dàngāo.","Chúng mình ăn bánh sinh nhật."],
      ["🎁","我们说：“<b>祝</b>你生日<b>快乐</b>！”","Wǒmen shuō: “<b>Zhù</b> nǐ shēngrì <b>kuàilè</b>!”","Chúng mình nói: “Chúc bạn sinh nhật vui vẻ!”"],
      ["😊","那天他很<b>高兴</b>。","Nà tiān tā hěn <b>gāoxìng</b>.","Hôm đó anh ấy rất vui."]
    ],
    end:["你的生日是几月几号？","Nǐ de shēngrì shì jǐ yuè jǐ hào?","Còn sinh nhật bạn là ngày nào?"]
  },
  tips:[
    "Thứ tự ngày tháng ngược với tiếng Việt: năm → tháng → ngày: <span class=\"hz\">二〇二六年五月二十号</span> = ngày 20 tháng 5 năm 2026.",
    "Khẩu ngữ dùng <span class=\"hz\">号</span>, văn viết dùng <span class=\"hz\">日</span>: nói <span class=\"hz\">五月二十号</span>, viết <span class=\"hz\">五月二十日</span>.",
    "<span class=\"hz\">星期一</span> là thứ Hai, <span class=\"hz\">星期二</span> là thứ Ba… (số lệch một so với tiếng Việt!). Chủ nhật là <span class=\"hz\">星期天</span> hoặc <span class=\"hz\">星期日</span>.",
    "<span class=\"hz\">几</span> hỏi số nhỏ, đã biết phạm vi: <span class=\"hz\">几月、几号、星期几</span>. Từ hỏi đứng đúng chỗ câu trả lời: <span class=\"hz\">今天星期几？→ 今天星期三。</span>",
    "<span class=\"hz\">吧</span> cuối câu biến câu thành lời rủ: <span class=\"hz\">我们一起吃饭吧！</span> <span class=\"hz\">一起</span> đọc yìqǐ vì <span class=\"hz\">一</span> trước thanh 3 đọc thanh 4.",
    "<span class=\"hz\">生日</span> shēngrì: sh và r đều cong lưỡi; <span class=\"hz\">日</span> rì đừng đọc thành “dư” hay “rư”."
  ],
  home:[
    "Mỗi sáng nhìn lịch và nói: <span class=\"hz\">今天…月…号，星期…</span>",
    "Ghi sinh nhật người thân bằng tiếng Trung, ví dụ <span class=\"hz\">妈妈的生日是…月…号</span>.",
    "Lần tới có bạn sinh nhật, nhắn <span class=\"hz\">祝你生日快乐！</span>"
  ]
};

window.ZHV.l7 = { n:"Bài 7", zh:"我的家人", py:"Wǒ de jiārén", vi:"Gia đình", ic:"👪",
  review:"Ôn Bài 6: <span class=\"hz\">今天几月几号？</span>",
  keys:[
    ["你家有几口人？","Nǐ jiā yǒu jǐ kǒu rén?","Nhà bạn có mấy người?"],
    ["我家有四口人。","Wǒ jiā yǒu sì kǒu rén.","Nhà mình có bốn người."],
    ["爸爸、妈妈、我和弟弟。","Bàba, māma, wǒ hé dìdi.","Bố, mẹ, mình và em trai."],
    ["你有哥哥姐姐吗？","Nǐ yǒu gēge jiějie ma?","Bạn có anh chị không?"],
    ["我有好几个姐姐。","Wǒ yǒu hǎo jǐ ge jiějie.","Mình có mấy người chị gái."],
    ["你结婚了吗？","Nǐ jiéhūn le ma?","Bạn lập gia đình chưa?"],
    ["还没有，我还没结婚。","Hái méiyǒu, wǒ hái méi jiéhūn.","Chưa, mình chưa lập gia đình."],
    ["她们在越南各地工作。","Tāmen zài Yuènán gèdì gōngzuò.","Các chị ấy làm việc ở nhiều nơi khắp Việt Nam."]
  ],
  w:[
    ["🏠","家","jiā","nhà, gia đình","我<b>家</b>在胡志明市。","Wǒ <b>jiā</b> zài Húzhìmíng Shì.","Nhà mình ở Thành phố Hồ Chí Minh."],
    ["👄","口","kǒu","(lượng từ đếm người trong nhà)","他家有三<b>口</b>人。","Tā jiā yǒu sān <b>kǒu</b> rén.","Nhà anh ấy có ba người."],
    ["✋","有","yǒu","có","我<b>有</b>好几个姐姐。","Wǒ <b>yǒu</b> hǎo jǐ ge jiějie.","Mình có mấy người chị gái."],
    ["🚫","没有","méiyǒu","không có","我<b>没有</b>孩子。","Wǒ <b>méiyǒu</b> háizi.","Mình chưa có con."],
    ["➕","和","hé","và","爸爸<b>和</b>妈妈都很忙。","Bàba <b>hé</b> māma dōu hěn máng.","Bố và mẹ đều rất bận."],
    ["👦","哥哥","gēge","anh trai","他是李明的<b>哥哥</b>。","Tā shì Lǐ Míng de <b>gēge</b>.","Anh ấy là anh trai Lý Minh."],
    ["👧","姐姐","jiějie","chị gái","我<b>姐姐</b>在岘港工作。","Wǒ <b>jiějie</b> zài Xiàngǎng gōngzuò.","Chị gái mình làm việc ở Đà Nẵng."],
    ["🧒","弟弟","dìdi","em trai","他<b>弟弟</b>是学生。","Tā <b>dìdi</b> shì xuésheng.","Em trai anh ấy là học sinh."],
    ["💍","结婚","jiéhūn","kết hôn, lập gia đình","你<b>结婚</b>了吗？","Nǐ <b>jiéhūn</b> le ma?","Bạn lập gia đình chưa?"],
    ["👶","孩子","háizi","con, đứa trẻ","王老师有两个<b>孩子</b>。","Wáng lǎoshī yǒu liǎng ge <b>háizi</b>.","Cô Vương có hai đứa con."],
    ["🔟","岁","suì","tuổi","她孩子六<b>岁</b>。","Tā háizi liù <b>suì</b>.","Con cô ấy sáu tuổi."],
    ["💑","爱人","àiren","chồng / vợ","她<b>爱人</b>也是老师。","Tā <b>àiren</b> yě shì lǎoshī.","Chồng cô ấy cũng là giáo viên."]
  ],
  talk:[
    ["秋芽，你家有几口人？","Qiūyá, nǐ jiā yǒu jǐ kǒu rén?","Thu Ngà, nhà bạn có mấy người?",0],
    ["我家人很多，我有好几个姐姐。","Wǒ jiā rén hěn duō, wǒ yǒu hǎo jǐ ge jiějie.","Nhà mình đông người lắm, mình có mấy người chị gái.",1],
    ["你结婚了吗？","Nǐ jiéhūn le ma?","Bạn lập gia đình chưa?",0],
    ["还没有，我还没结婚。你呢？","Hái méiyǒu, wǒ hái méi jiéhūn. Nǐ ne?","Chưa, mình chưa lập gia đình. Còn bạn?",1],
    ["我也没有。我家有四口人：爸爸、妈妈、我和弟弟。","Wǒ yě méiyǒu. Wǒ jiā yǒu sì kǒu rén: bàba, māma, wǒ hé dìdi.","Mình cũng chưa. Nhà mình có bốn người: bố, mẹ, mình và em trai.",0],
    ["你弟弟做什么工作？","Nǐ dìdi zuò shénme gōngzuò?","Em trai bạn làm nghề gì?",1],
    ["他是学生。你姐姐们做什么工作？","Tā shì xuésheng. Nǐ jiějiemen zuò shénme gōngzuò?","Nó là sinh viên. Các chị bạn làm nghề gì?",0],
    ["她们在越南各地工作。","Tāmen zài Yuènán gèdì gōngzuò.","Các chị ấy làm việc ở nhiều nơi khắp Việt Nam.",1],
    ["她们都在哪儿？","Tāmen dōu zài nǎr?","Các chị ấy ở những đâu?",0],
    ["一个在河内，一个在岘港，一个在芹苴。","Yí ge zài Hénèi, yí ge zài Xiàngǎng, yí ge zài Qínjū.","Một chị ở Hà Nội, một chị ở Đà Nẵng, một chị ở Cần Thơ.",1],
    ["你爸爸妈妈身体好吗？","Nǐ bàba māma shēntǐ hǎo ma?","Bố mẹ bạn có khỏe không?",0],
    ["他们都很好，谢谢！","Tāmen dōu hěn hǎo, xièxie!","Bố mẹ mình đều khỏe, cảm ơn bạn!",1]
  ],
  speech:{
    t:["我的家","Wǒ de jiā","Gia đình mình"],
    intro:["我来介绍一下我的家。","Wǒ lái jièshào yíxià wǒ de jiā.","Mình xin giới thiệu về gia đình mình."],
    lines:[
      ["🏠","我<b>家</b>在胡志明市。","Wǒ <b>jiā</b> zài Húzhìmíng Shì.","Nhà mình ở Thành phố Hồ Chí Minh."],
      ["👧","我<b>有</b>好几个<b>姐姐</b>。","Wǒ <b>yǒu</b> hǎo jǐ ge <b>jiějie</b>.","Mình có mấy người chị gái."],
      ["🗺️","她们在河内、岘港<b>和</b>芹苴工作。","Tāmen zài Hénèi, Xiàngǎng <b>hé</b> Qínjū gōngzuò.","Các chị ấy làm việc ở Hà Nội, Đà Nẵng và Cần Thơ."],
      ["💍","我今年二十七岁，还没<b>结婚</b>。","Wǒ jīnnián èrshíqī suì, hái méi <b>jiéhūn</b>.","Năm nay mình 27 tuổi, chưa lập gia đình."],
      ["👶","我也<b>没有</b>孩子。","Wǒ yě <b>méiyǒu</b> háizi.","Mình cũng chưa có con."]
    ],
    end:["我很爱我的家！","Wǒ hěn ài wǒ de jiā!","Mình rất yêu gia đình mình!"]
  },
  tips:[
    "<span class=\"hz\">口</span> là lượng từ chỉ dùng khi đếm người trong gia đình: <span class=\"hz\">你家有几口人？</span> Đếm người nói chung dùng <span class=\"hz\">个</span>: <span class=\"hz\">三个人</span>.",
    "Phủ định của <span class=\"hz\">有</span> là <span class=\"hz\">没有</span>, KHÔNG BAO GIỜ nói <span class=\"hz\">不有</span>.",
    "<span class=\"hz\">一个</span> đọc yí ge: <span class=\"hz\">个</span> gốc là thanh 4 nên <span class=\"hz\">一</span> đổi sang thanh 2, còn <span class=\"hz\">个</span> thường đọc nhẹ.",
    "<span class=\"hz\">和</span> chỉ nối danh từ: <span class=\"hz\">爸爸和妈妈</span>. Không dùng <span class=\"hz\">和</span> nối hai tính từ hay hai câu như chữ “và” tiếng Việt: không nói <span class=\"hz\">我很忙和很累</span>.",
    "<span class=\"hz\">你结婚了吗？</span>: <span class=\"hz\">了</span> báo việc đã xảy ra; trả lời <span class=\"hz\">结婚了</span> (rồi) hoặc <span class=\"hz\">没有</span> (chưa). Hỏi tuổi trẻ nhỏ dùng <span class=\"hz\">几岁</span>.",
    "<span class=\"hz\">爱人</span> àiren = chồng hoặc vợ; trong khẩu ngữ người trẻ hay nói <span class=\"hz\">老公</span> (chồng), <span class=\"hz\">老婆</span> (vợ)."
  ],
  home:[
    "Vẽ cây gia đình và ghi tên gọi bằng chữ Hán: <span class=\"hz\">爸爸、妈妈、哥哥、姐姐、弟弟、妹妹</span>.",
    "Nói về gia đình mình trong 4 câu, bắt đầu bằng <span class=\"hz\">我家有…口人</span>.",
    "Hỏi một người bạn Trung Quốc: <span class=\"hz\">你家有几口人？</span> rồi ghi lại câu trả lời."
  ]
};

window.ZHV.l8 = { n:"Bài 8", zh:"你几点起床", py:"Nǐ jǐ diǎn qǐchuáng", vi:"Giờ giấc", ic:"⏰",
  review:"Ôn Bài 7: <span class=\"hz\">你家有几口人？</span>",
  keys:[
    ["现在几点？","Xiànzài jǐ diǎn?","Bây giờ là mấy giờ?"],
    ["现在八点半。","Xiànzài bā diǎn bàn.","Bây giờ là tám giờ rưỡi."],
    ["差五分九点。","Chà wǔ fēn jiǔ diǎn.","Chín giờ kém năm."],
    ["你几点起床？","Nǐ jǐ diǎn qǐchuáng?","Bạn dậy lúc mấy giờ?"],
    ["我早上六点起床。","Wǒ zǎoshang liù diǎn qǐchuáng.","Mình dậy lúc sáu giờ sáng."],
    ["你几点上课？","Nǐ jǐ diǎn shàngkè?","Mấy giờ bạn vào học?"],
    ["我七点一刻去学校。","Wǒ qī diǎn yí kè qù xuéxiào.","Bảy giờ mười lăm mình đến trường."],
    ["我晚上十一点睡觉。","Wǒ wǎnshang shíyī diǎn shuìjiào.","Mình đi ngủ lúc mười một giờ đêm."]
  ],
  w:[
    ["⌚","现在","xiànzài","bây giờ","<b>现在</b>几点？","<b>Xiànzài</b> jǐ diǎn?","Bây giờ là mấy giờ?"],
    ["🕗","点","diǎn","giờ","现在八<b>点</b>。","Xiànzài bā <b>diǎn</b>.","Bây giờ là tám giờ."],
    ["⏱️","分","fēn","phút","九点十<b>分</b>。","Jiǔ diǎn shí <b>fēn</b>.","Chín giờ mười phút."],
    ["🕤","半","bàn","rưỡi","现在九点<b>半</b>。","Xiànzài jiǔ diǎn <b>bàn</b>.","Bây giờ là chín giờ rưỡi."],
    ["🕒","刻","kè","khắc (15 phút)","三点一<b>刻</b>。","Sān diǎn yí <b>kè</b>.","Ba giờ mười lăm."],
    ["➖","差","chà","kém, thiếu","<b>差</b>五分十点。","<b>Chà</b> wǔ fēn shí diǎn.","Mười giờ kém năm."],
    ["🛏️","起床","qǐchuáng","thức dậy","我六点<b>起床</b>。","Wǒ liù diǎn <b>qǐchuáng</b>.","Mình dậy lúc sáu giờ."],
    ["📚","上课","shàngkè","vào học, lên lớp","八点<b>上课</b>。","Bā diǎn <b>shàngkè</b>.","Tám giờ vào học."],
    ["🔔","下课","xiàkè","tan học","你几点<b>下课</b>？","Nǐ jǐ diǎn <b>xiàkè</b>?","Mấy giờ bạn tan học?"],
    ["😴","睡觉","shuìjiào","đi ngủ","我十一点<b>睡觉</b>。","Wǒ shíyī diǎn <b>shuìjiào</b>.","Mình đi ngủ lúc mười một giờ."],
    ["🌇","下午","xiàwǔ","buổi chiều","<b>下午</b>三点见！","<b>Xiàwǔ</b> sān diǎn jiàn!","Ba giờ chiều gặp nhé!"],
    ["🚶","去","qù","đi","我们几点<b>去</b>？","Wǒmen jǐ diǎn <b>qù</b>?","Mấy giờ chúng mình đi?"]
  ],
  talk:[
    ["李明，现在几点？","Lǐ Míng, xiànzài jǐ diǎn?","Lý Minh, bây giờ mấy giờ rồi?",1],
    ["差五分八点。你几点上课？","Chà wǔ fēn bā diǎn. Nǐ jǐ diǎn shàngkè?","Tám giờ kém năm. Mấy giờ bạn vào học?",0],
    ["八点半上课。","Bā diǎn bàn shàngkè.","Tám rưỡi mình vào học.",1],
    ["你每天几点起床？","Nǐ měitiān jǐ diǎn qǐchuáng?","Hằng ngày bạn dậy lúc mấy giờ?",0],
    ["我早上六点起床。你呢？","Wǒ zǎoshang liù diǎn qǐchuáng. Nǐ ne?","Mình dậy lúc sáu giờ sáng. Còn bạn?",1],
    ["我七点一刻起床。","Wǒ qī diǎn yí kè qǐchuáng.","Mình dậy lúc bảy giờ mười lăm.",0],
    ["你晚上几点睡觉？","Nǐ wǎnshang jǐ diǎn shuìjiào?","Buổi tối mấy giờ bạn đi ngủ?",1],
    ["十二点。","Shí'èr diǎn.","Mười hai giờ.",0],
    ["太晚了！我十点半睡觉。","Tài wǎn le! Wǒ shí diǎn bàn shuìjiào.","Muộn quá! Mình đi ngủ lúc mười rưỡi.",1],
    ["你下午几点下课？","Nǐ xiàwǔ jǐ diǎn xiàkè?","Buổi chiều mấy giờ bạn tan học?",0],
    ["四点下课。","Sì diǎn xiàkè.","Bốn giờ mình tan học.",1],
    ["好，下午四点半见！","Hǎo, xiàwǔ sì diǎn bàn jiàn!","Được, bốn rưỡi chiều gặp nhé!",0]
  ],
  speech:{
    t:["我的一天","Wǒ de yì tiān","Một ngày của mình"],
    intro:["我每天都很忙。","Wǒ měitiān dōu hěn máng.","Ngày nào mình cũng rất bận."],
    lines:[
      ["🛏️","我早上六点<b>起床</b>。","Wǒ zǎoshang liù diǎn <b>qǐchuáng</b>.","Mình dậy lúc sáu giờ sáng."],
      ["🚶","七点<b>半</b>我<b>去</b>学校。","Qī diǎn <b>bàn</b> wǒ <b>qù</b> xuéxiào.","Bảy rưỡi mình đến trường."],
      ["📚","八点<b>上课</b>，十一点<b>下课</b>。","Bā diǎn <b>shàngkè</b>, shíyī diǎn <b>xiàkè</b>.","Tám giờ vào học, mười một giờ tan học."],
      ["🌇","<b>下午</b>我在宿舍工作。","<b>Xiàwǔ</b> wǒ zài sùshè gōngzuò.","Buổi chiều mình làm việc ở ký túc xá."],
      ["😴","晚上十点<b>睡觉</b>。","Wǎnshang shí diǎn <b>shuìjiào</b>.","Mười giờ tối mình đi ngủ."]
    ],
    end:["这就是我的一天。","Zhè jiù shì wǒ de yì tiān.","Đó là một ngày của mình."]
  },
  tips:[
    "Thời gian đứng TRƯỚC động từ: <span class=\"hz\">我六点起床</span>, không nói <span class=\"hz\">我起床六点</span>.",
    "Buổi đứng trước giờ (ngược tiếng Việt): <span class=\"hz\">早上六点</span> = sáu giờ sáng, <span class=\"hz\">下午三点</span> = ba giờ chiều.",
    "Hai giờ là <span class=\"hz\">两点</span>, không nói <span class=\"hz\">二点</span>: <span class=\"hz\">两点十分</span>. Nhưng 12 giờ vẫn là <span class=\"hz\">十二点</span>.",
    "<span class=\"hz\">一刻</span> = 15 phút, <span class=\"hz\">三刻</span> = 45 phút. “Kém” dùng <span class=\"hz\">差</span> + phút + giờ: <span class=\"hz\">差五分九点</span> = chín giờ kém năm.",
    "<span class=\"hz\">起床</span> qǐchuáng: q và ch đều bật hơi mạnh; đặt tờ giấy trước miệng, đọc đúng thì tờ giấy rung.",
    "<span class=\"hz\">睡觉</span> shuìjiào: chữ <span class=\"hz\">觉</span> ở đây đọc jiào (giấc ngủ), khác <span class=\"hz\">觉得</span> juéde (cảm thấy)."
  ],
  home:[
    "Đổi ngôn ngữ đồng hồ báo thức trên điện thoại sang tiếng Trung và đọc to giờ báo thức mỗi sáng.",
    "Viết lịch một ngày của mình: <span class=\"hz\">我…点起床，…点上课，…点睡觉</span>.",
    "Mỗi lần nhìn đồng hồ, tự hỏi và trả lời: <span class=\"hz\">现在几点？现在…</span>"
  ]
};

window.ZHV.l9 = { n:"Bài 9", zh:"你住在哪儿", py:"Nǐ zhù zài nǎr", vi:"Nơi ở, địa chỉ", ic:"🏘️",
  review:"Ôn Bài 8: <span class=\"hz\">现在几点？</span>",
  keys:[
    ["你住在哪儿？","Nǐ zhù zài nǎr?","Bạn sống ở đâu?"],
    ["我住在学校附近。","Wǒ zhù zài xuéxiào fùjìn.","Mình sống gần trường."],
    ["你住几号楼？","Nǐ zhù jǐ hào lóu?","Bạn ở tòa nhà số mấy?"],
    ["我住八号楼，三零二号。","Wǒ zhù bā hào lóu, sān líng èr hào.","Mình ở tòa số 8, phòng 302."],
    ["离这儿远吗？","Lí zhèr yuǎn ma?","Có xa đây không?"],
    ["不远，很近。","Bù yuǎn, hěn jìn.","Không xa, gần lắm."],
    ["你的手机号码是多少？","Nǐ de shǒujī hàomǎ shì duōshao?","Số điện thoại của bạn là bao nhiêu?"],
    ["欢迎你来我家玩儿！","Huānyíng nǐ lái wǒ jiā wánr!","Mời bạn đến nhà mình chơi nhé!"]
  ],
  w:[
    ["🏡","住","zhù","sống, ở","我<b>住</b>在胡志明市。","Wǒ <b>zhù</b> zài Húzhìmíng Shì.","Mình sống ở Thành phố Hồ Chí Minh."],
    ["🧭","哪儿","nǎr","ở đâu, chỗ nào","你住在<b>哪儿</b>？","Nǐ zhù zài <b>nǎr</b>?","Bạn sống ở đâu?"],
    ["📍","附近","fùjìn","gần đây, quanh","我家在学校<b>附近</b>。","Wǒ jiā zài xuéxiào <b>fùjìn</b>.","Nhà mình ở gần trường."],
    ["🏢","楼","lóu","tòa nhà; tầng","我住五号<b>楼</b>。","Wǒ zhù wǔ hào <b>lóu</b>.","Mình ở tòa nhà số 5."],
    ["🚪","房间","fángjiān","phòng","我的<b>房间</b>很小。","Wǒ de <b>fángjiān</b> hěn xiǎo.","Phòng của mình rất nhỏ."],
    ["📱","手机","shǒujī","điện thoại di động","这是我的<b>手机</b>。","Zhè shì wǒ de <b>shǒujī</b>.","Đây là điện thoại của mình."],
    ["☎️","号码","hàomǎ","số (điện thoại, phòng)","你的<b>号码</b>是多少？","Nǐ de <b>hàomǎ</b> shì duōshao?","Số của bạn là bao nhiêu?"],
    ["🔢","多少","duōshao","bao nhiêu","你们班有<b>多少</b>人？","Nǐmen bān yǒu <b>duōshao</b> rén?","Lớp các bạn có bao nhiêu người?"],
    ["📏","离","lí","cách (khoảng cách)","我家<b>离</b>学校很近。","Wǒ jiā <b>lí</b> xuéxiào hěn jìn.","Nhà mình cách trường rất gần."],
    ["🏔️","远","yuǎn","xa","你家<b>远</b>吗？","Nǐ jiā <b>yuǎn</b> ma?","Nhà bạn có xa không?"],
    ["🤏","近","jìn","gần","超市很<b>近</b>。","Chāoshì hěn <b>jìn</b>.","Siêu thị rất gần."],
    ["🎈","玩儿","wánr","chơi","来我家<b>玩儿</b>吧！","Lái wǒ jiā <b>wánr</b> ba!","Đến nhà mình chơi nhé!"]
  ],
  talk:[
    ["秋芽，你住在哪儿？","Qiūyá, nǐ zhù zài nǎr?","Thu Ngà, bạn sống ở đâu?",0],
    ["我住在学校附近。","Wǒ zhù zài xuéxiào fùjìn.","Mình sống gần trường.",1],
    ["你住几号楼？","Nǐ zhù jǐ hào lóu?","Bạn ở tòa nhà số mấy?",0],
    ["我住八号楼，三零二号。你呢？","Wǒ zhù bā hào lóu, sān líng èr hào. Nǐ ne?","Mình ở tòa số 8, phòng 302. Còn bạn?",1],
    ["我住在人民路。","Wǒ zhù zài Rénmín Lù.","Mình sống ở đường Nhân Dân.",0],
    ["离这儿远吗？","Lí zhèr yuǎn ma?","Có xa đây không?",1],
    ["不远，很近，坐车十分钟。","Bù yuǎn, hěn jìn, zuò chē shí fēnzhōng.","Không xa, gần lắm, đi xe mười phút.",0],
    ["你的手机号码是多少？","Nǐ de shǒujī hàomǎ shì duōshao?","Số điện thoại của bạn là bao nhiêu?",0],
    ["一三八零零一二三四五六。","Yāo sān bā líng líng yāo èr sān sì wǔ liù.","Một ba tám, không không một hai, ba bốn năm sáu.",1],
    ["好。欢迎你来我家玩儿！","Hǎo. Huānyíng nǐ lái wǒ jiā wánr!","Được rồi. Mời bạn đến nhà mình chơi nhé!",0],
    ["谢谢！你也来我家玩儿吧！","Xièxie! Nǐ yě lái wǒ jiā wánr ba!","Cảm ơn! Bạn cũng đến nhà mình chơi nhé!",1]
  ],
  speech:{
    t:["我住的地方","Wǒ zhù de dìfang","Nơi mình ở"],
    intro:["我现在住在北京。","Wǒ xiànzài zhù zài Běijīng.","Bây giờ mình sống ở Bắc Kinh."],
    lines:[
      ["📍","我<b>住</b>在学校<b>附近</b>。","Wǒ <b>zhù</b> zài xuéxiào <b>fùjìn</b>.","Mình sống gần trường."],
      ["🏢","我住八号<b>楼</b>，三零二号。","Wǒ zhù bā hào <b>lóu</b>, sān líng èr hào.","Mình ở tòa số 8, phòng 302."],
      ["🚪","我的<b>房间</b>不大，可是很干净。","Wǒ de <b>fángjiān</b> bú dà, kěshì hěn gānjìng.","Phòng của mình không to nhưng rất sạch sẽ."],
      ["🤏","这儿<b>离</b>超市很<b>近</b>。","Zhèr <b>lí</b> chāoshì hěn <b>jìn</b>.","Chỗ này cách siêu thị rất gần."],
      ["🎈","欢迎你们来我家<b>玩儿</b>！","Huānyíng nǐmen lái wǒ jiā <b>wánr</b>!","Mời các bạn đến nhà mình chơi!"]
    ],
    end:["我很喜欢这儿！","Wǒ hěn xǐhuan zhèr!","Mình rất thích nơi này!"]
  },
  tips:[
    "<span class=\"hz\">住在</span> + nơi chốn: <span class=\"hz\">我住在胡志明市</span>; cũng có thể nói <span class=\"hz\">我在胡志明市住</span>.",
    "<span class=\"hz\">哪儿</span> nǎr (giọng miền Bắc Trung Quốc) = <span class=\"hz\">哪里</span> nǎlǐ (giọng miền Nam); <span class=\"hz\">这儿</span> zhèr = <span class=\"hz\">这里</span> zhèlǐ. Âm <span class=\"hz\">儿</span> là cuốn lưỡi lên ở cuối âm, không đọc thành một tiếng riêng.",
    "Số điện thoại, số phòng đọc từng chữ số; số 1 thường đọc yāo để khỏi nhầm với <span class=\"hz\">七</span> qī: 302 → <span class=\"hz\">三零二</span>, 138 → yāo sān bā.",
    "<span class=\"hz\">多少</span> hỏi số lớn hoặc không đoán trước được (số điện thoại, số người trong lớp, giá tiền); <span class=\"hz\">几</span> hỏi số nhỏ, thường dưới 10.",
    "A <span class=\"hz\">离</span> B + <span class=\"hz\">远/近</span>: <span class=\"hz\">我家离学校很近</span>. Không nói <span class=\"hz\">我家很近学校</span> theo kiểu tiếng Việt.",
    "<span class=\"hz\">不远</span> đọc bù yuǎn (<span class=\"hz\">远</span> thanh 3), nhưng <span class=\"hz\">不大</span> đọc bú dà (<span class=\"hz\">大</span> thanh 4)."
  ],
  home:[
    "Tập nói địa chỉ nhà mình: <span class=\"hz\">我住在…路…号</span>.",
    "Đọc số điện thoại của mình bằng tiếng Trung từng chữ số một, nhớ đọc số 1 là yāo.",
    "Nói khoảng cách từ nhà đến chỗ làm: <span class=\"hz\">我家离…很近</span> hoặc <span class=\"hz\">我家离…很远</span>."
  ]
};

window.ZHV.l10 = { n:"Bài 10", zh:"邮局在哪儿", py:"Yóujú zài nǎr", vi:"Hỏi đường", ic:"🗺️",
  review:"Ôn Bài 9: <span class=\"hz\">离这儿远吗？</span>",
  keys:[
    ["请问，邮局在哪儿？","Qǐngwèn, yóujú zài nǎr?","Xin hỏi, bưu điện ở đâu ạ?"],
    ["一直往前走。","Yìzhí wǎng qián zǒu.","Cứ đi thẳng về phía trước."],
    ["到红绿灯往左拐。","Dào hónglǜdēng wǎng zuǒ guǎi.","Đến đèn giao thông thì rẽ trái."],
    ["超市在银行旁边。","Chāoshì zài yínháng pángbiān.","Siêu thị ở bên cạnh ngân hàng."],
    ["离这儿远不远？","Lí zhèr yuǎn bu yuǎn?","Cách đây có xa không?"],
    ["走路十分钟就到。","Zǒulù shí fēnzhōng jiù dào.","Đi bộ mười phút là tới."],
    ["对不起，我也不知道。","Duìbuqǐ, wǒ yě bù zhīdào.","Xin lỗi, tôi cũng không biết."],
    ["谢谢您！——不客气。","Xièxie nín! —— Bú kèqi.","Cảm ơn ông/bà! — Không có gì."]
  ],
  w:[
    ["🙋‍♀️","请问","qǐngwèn","xin hỏi","<b>请问</b>，超市在哪儿？","<b>Qǐngwèn</b>, chāoshì zài nǎr?","Xin hỏi, siêu thị ở đâu ạ?"],
    ["📮","邮局","yóujú","bưu điện","<b>邮局</b>在哪儿？","<b>Yóujú</b> zài nǎr?","Bưu điện ở đâu?"],
    ["🛒","超市","chāoshì","siêu thị","<b>超市</b>在银行旁边。","<b>Chāoshì</b> zài yínháng pángbiān.","Siêu thị ở cạnh ngân hàng."],
    ["🏦","银行","yínháng","ngân hàng","附近有<b>银行</b>吗？","Fùjìn yǒu <b>yínháng</b> ma?","Gần đây có ngân hàng không?"],
    ["⬆️","一直","yìzhí","thẳng, cứ thế","<b>一直</b>往前走。","<b>Yìzhí</b> wǎng qián zǒu.","Cứ đi thẳng về phía trước."],
    ["➡️","往","wǎng","về phía, hướng về","<b>往</b>前走。","<b>Wǎng</b> qián zǒu.","Đi về phía trước."],
    ["⬅️","左","zuǒ","trái","往<b>左</b>拐。","Wǎng <b>zuǒ</b> guǎi.","Rẽ trái."],
    ["👉","右","yòu","phải","邮局在<b>右</b>边。","Yóujú zài <b>yòu</b>bian.","Bưu điện ở bên phải."],
    ["↪️","拐","guǎi","rẽ","前边往右<b>拐</b>。","Qiánbian wǎng yòu <b>guǎi</b>.","Phía trước rẽ phải."],
    ["↔️","旁边","pángbiān","bên cạnh","邮局在超市<b>旁边</b>。","Yóujú zài chāoshì <b>pángbiān</b>.","Bưu điện ở cạnh siêu thị."],
    ["🚦","红绿灯","hónglǜdēng","đèn giao thông","到<b>红绿灯</b>往左拐。","Dào <b>hónglǜdēng</b> wǎng zuǒ guǎi.","Đến đèn giao thông thì rẽ trái."],
    ["😊","不客气","bú kèqi","không có gì, đừng khách sáo","<b>不客气</b>，再见！","<b>Bú kèqi</b>, zàijiàn!","Không có gì, tạm biệt!"]
  ],
  talk:[
    ["请问，邮局在哪儿？","Qǐngwèn, yóujú zài nǎr?","Xin hỏi, bưu điện ở đâu ạ?",1],
    ["对不起，我也不知道，我不是这儿的人。","Duìbuqǐ, wǒ yě bù zhīdào, wǒ bú shì zhèr de rén.","Xin lỗi, tôi cũng không biết, tôi không phải người ở đây.",0],
    ["没关系。您好，请问，邮局在哪儿？","Méi guānxi. Nín hǎo, qǐngwèn, yóujú zài nǎr?","Không sao ạ. (hỏi người khác) Chào bác, xin hỏi, bưu điện ở đâu ạ?",1],
    ["邮局？一直往前走，到红绿灯往左拐。","Yóujú? Yìzhí wǎng qián zǒu, dào hónglǜdēng wǎng zuǒ guǎi.","Bưu điện à? Cứ đi thẳng, đến đèn giao thông thì rẽ trái.",0],
    ["离这儿远不远？","Lí zhèr yuǎn bu yuǎn?","Cách đây có xa không ạ?",1],
    ["不远，走路十分钟就到。","Bù yuǎn, zǒulù shí fēnzhōng jiù dào.","Không xa, đi bộ mười phút là tới.",0],
    ["附近有超市吗？","Fùjìn yǒu chāoshì ma?","Gần đây có siêu thị không ạ?",1],
    ["有，超市就在邮局旁边。","Yǒu, chāoshì jiù zài yóujú pángbiān.","Có, siêu thị ở ngay cạnh bưu điện.",0],
    ["谢谢您！","Xièxie nín!","Cháu cảm ơn bác!",1],
    ["不客气。","Bú kèqi.","Không có gì.",0]
  ],
  speech:{
    t:["我家附近","Wǒ jiā fùjìn","Quanh nhà mình"],
    intro:["我家附近有很多地方。","Wǒ jiā fùjìn yǒu hěn duō dìfang.","Quanh nhà mình có nhiều chỗ lắm."],
    lines:[
      ["🚶","从我家出来，<b>一直</b>往前走。","Cóng wǒ jiā chūlai, <b>yìzhí</b> wǎng qián zǒu.","Ra khỏi nhà mình, cứ đi thẳng về phía trước."],
      ["🚦","到<b>红绿灯</b>往<b>左</b>拐，就是银行。","Dào <b>hónglǜdēng</b> wǎng <b>zuǒ</b> guǎi, jiù shì yínháng.","Đến đèn giao thông rẽ trái là tới ngân hàng."],
      ["🛒","<b>超市</b>在银行<b>旁边</b>。","<b>Chāoshì</b> zài yínháng <b>pángbiān</b>.","Siêu thị ở cạnh ngân hàng."],
      ["📮","<b>邮局</b>在超市<b>右</b>边。","<b>Yóujú</b> zài chāoshì <b>yòu</b>bian.","Bưu điện ở bên phải siêu thị."],
      ["🙋‍♀️","不知道路的时候，我就说“<b>请问</b>”。","Bù zhīdào lù de shíhou, wǒ jiù shuō “<b>qǐngwèn</b>”.","Khi không biết đường, mình nói “xin hỏi”."]
    ],
    end:["问路一点儿也不难！","Wèn lù yìdiǎnr yě bù nán!","Hỏi đường chẳng khó chút nào!"]
  },
  tips:[
    "Hỏi vị trí: <span class=\"hz\">…在哪儿？</span> Trả lời: A <span class=\"hz\">在</span> B <span class=\"hz\">旁边 / 左边 / 右边 / 前边</span>: <span class=\"hz\">超市在银行旁边</span>.",
    "<span class=\"hz\">往</span> + hướng + động từ: <span class=\"hz\">往前走、往左拐、往右拐</span>. Thứ tự này cố định, không nói <span class=\"hz\">拐往左</span>.",
    "<span class=\"hz\">一直</span> đọc yìzhí (<span class=\"hz\">一</span> trước thanh 2 đọc thanh 4); <span class=\"hz\">不客气</span> đọc bú kèqi (<span class=\"hz\">不</span> trước thanh 4 đọc thanh 2).",
    "<span class=\"hz\">请问</span> dùng mở đầu khi hỏi người lạ. Bị từ chối thì đáp <span class=\"hz\">没关系</span> (không sao); được giúp thì <span class=\"hz\">谢谢</span>, người kia đáp <span class=\"hz\">不客气</span>.",
    "<span class=\"hz\">绿</span> lǜ: đây là âm ü. Sau l và n phải giữ hai chấm (lǜ, nǚ); sau j, q, x, y thì bỏ hai chấm nhưng vẫn đọc ü (qù, xué, yú).",
    "<span class=\"hz\">左</span> zuǒ (trái) và <span class=\"hz\">右</span> yòu (phải) dễ lẫn: nhớ <span class=\"hz\">右</span> có chữ <span class=\"hz\">口</span> (miệng), tay phải cầm đũa đưa thức ăn vào miệng."
  ],
  home:[
    "Vẽ bản đồ đường từ nhà đến chợ hoặc trường học, rồi chỉ đường bằng tiếng Trung: <span class=\"hz\">一直往前走，到…往左拐</span>.",
    "Mở ứng dụng bản đồ trên điện thoại, đổi ngôn ngữ sang tiếng Trung để nghe giọng chỉ đường.",
    "Tập hỏi và đáp với người nhà: <span class=\"hz\">请问，…在哪儿？——在…旁边。</span>"
  ]
};

(window.ZHV = window.ZHV || {}).l11 = {
  n:"Bài 11", zh:"买水果", py:"Mǎi shuǐguǒ", vi:"Mua hoa quả, mặc cả", ic:"🍊",
  review:"Ôn Bài 10: <span class=\"hz\">请问，邮局在哪儿？</span>",
  keys:[
    ["你要买什么？","Nǐ yào mǎi shénme?","Chị muốn mua gì?"],
    ["橘子多少钱一斤？","Júzi duōshao qián yì jīn?","Quýt bao nhiêu tiền nửa ký?"],
    ["三块五一斤。","Sān kuài wǔ yì jīn.","Ba đồng rưỡi nửa ký."],
    ["太贵了，便宜一点儿吧。","Tài guì le, piányi yìdiǎnr ba.","Đắt quá, bớt một chút đi."],
    ["我要两斤。","Wǒ yào liǎng jīn.","Tôi lấy hai cân (một ký)."],
    ["还要别的吗？","Hái yào bié de ma?","Còn lấy gì nữa không?"],
    ["一共多少钱？","Yígòng duōshao qián?","Tổng cộng bao nhiêu tiền?"],
    ["找您十块。","Zhǎo nín shí kuài.","Thối lại chị mười đồng."]
  ],
  w:[
    ["🍊","橘子","júzi","quả quýt","我要买两斤<b>橘子</b>。","Wǒ yào mǎi liǎng jīn <b>júzi</b>.","Tôi muốn mua một ký quýt."],
    ["⚖️","斤","jīn","cân Trung Quốc (500 gam, nửa ký)","苹果五块一<b>斤</b>。","Píngguǒ wǔ kuài yì <b>jīn</b>.","Táo năm đồng nửa ký."],
    ["💸","贵","guì","đắt","这个太<b>贵</b>了。","Zhège tài <b>guì</b> le.","Cái này đắt quá."],
    ["🏷️","便宜","piányi","rẻ","<b>便宜</b>一点儿吧。","<b>Piányi</b> yìdiǎnr ba.","Rẻ một chút đi."],
    ["🤏","一点儿","yìdiǎnr","một chút","我只要<b>一点儿</b>。","Wǒ zhǐ yào <b>yìdiǎnr</b>.","Tôi chỉ lấy một chút."],
    ["➕","别的","bié de","cái khác, thứ khác","还要<b>别的</b>吗？","Hái yào <b>bié de</b> ma?","Còn lấy gì khác không?"],
    ["🧮","一共","yígòng","tổng cộng","<b>一共</b>十二块。","<b>Yígòng</b> shí'èr kuài.","Tổng cộng mười hai đồng."],
    ["💵","找","zhǎo","thối (tiền), trả lại","<b>找</b>您三块。","<b>Zhǎo</b> nín sān kuài.","Thối lại chị ba đồng."],
    ["👅","尝","cháng","nếm thử","您<b>尝</b>一个吧。","Nín <b>cháng</b> yí ge ba.","Chị nếm thử một quả đi."],
    ["🍯","甜","tián","ngọt","这个苹果真<b>甜</b>！","Zhège píngguǒ zhēn <b>tián</b>!","Quả táo này ngọt thật!"],
    ["🌿","新鲜","xīnxiān","tươi","这些水果很<b>新鲜</b>。","Zhèxiē shuǐguǒ hěn <b>xīnxiān</b>.","Chỗ hoa quả này rất tươi."],
    ["🛒","卖","mài","bán","你们<b>卖</b>香蕉吗？","Nǐmen <b>mài</b> xiāngjiāo ma?","Các anh có bán chuối không?"]
  ],
  talk:[
    ["您好！您要买什么？","Nín hǎo! Nín yào mǎi shénme?","Chào chị! Chị muốn mua gì ạ?",0],
    ["橘子多少钱一斤？","Júzi duōshao qián yì jīn?","Quýt bao nhiêu tiền nửa ký?",1],
    ["三块五一斤。很甜，您尝一个吧。","Sān kuài wǔ yì jīn. Hěn tián, nín cháng yí ge ba.","Ba đồng rưỡi nửa ký. Ngọt lắm, chị nếm thử một quả đi.",0],
    ["真甜！可是太贵了，便宜一点儿吧。","Zhēn tián! Kěshì tài guì le, piányi yìdiǎnr ba.","Ngọt thật! Nhưng đắt quá, bớt một chút đi.",1],
    ["好，三块一斤。您要几斤？","Hǎo, sān kuài yì jīn. Nín yào jǐ jīn?","Thôi được, ba đồng nửa ký. Chị lấy mấy cân?",0],
    ["我要两斤。","Wǒ yào liǎng jīn.","Tôi lấy hai cân (một ký).",1],
    ["还要别的吗？苹果也很新鲜。","Hái yào bié de ma? Píngguǒ yě hěn xīnxiān.","Chị còn lấy gì nữa không? Táo cũng tươi lắm.",0],
    ["那我也要一斤苹果。一共多少钱？","Nà wǒ yě yào yì jīn píngguǒ. Yígòng duōshao qián?","Vậy tôi lấy thêm nửa ký táo. Tổng cộng bao nhiêu tiền?",1],
    ["苹果四块一斤，一共十块。","Píngguǒ sì kuài yì jīn, yígòng shí kuài.","Táo bốn đồng nửa ký, tổng cộng mười đồng.",0],
    ["给您二十块。","Gěi nín èrshí kuài.","Gửi anh hai mươi đồng.",1],
    ["找您十块。您慢走！","Zhǎo nín shí kuài. Nín màn zǒu!","Thối lại chị mười đồng. Chị đi thong thả nhé!",0],
    ["谢谢，再见！","Xièxie, zàijiàn!","Cảm ơn anh, tạm biệt!",1]
  ],
  speech:{
    t:["在水果店","Zài shuǐguǒdiàn","Ở cửa hàng hoa quả"],
    intro:["我常常去买水果。","Wǒ chángcháng qù mǎi shuǐguǒ.","Tôi thường đi mua hoa quả."],
    lines:[
      ["🍊","我喜欢吃<b>橘子</b>，很<b>甜</b>。","Wǒ xǐhuan chī <b>júzi</b>, hěn <b>tián</b>.","Tôi thích ăn quýt, rất ngọt."],
      ["🏷️","橘子三块五<b>一斤</b>。","Júzi sān kuài wǔ <b>yì jīn</b>.","Quýt ba đồng rưỡi nửa ký."],
      ["💸","我说：“太<b>贵</b>了，<b>便宜</b>一点儿吧！”","Wǒ shuō: “Tài <b>guì</b> le, <b>piányi</b> yìdiǎnr ba!”","Tôi nói: “Đắt quá, bớt một chút đi!”"],
      ["⚖️","我买了<b>两斤</b>橘子和一斤苹果。","Wǒ mǎile <b>liǎng jīn</b> júzi hé yì jīn píngguǒ.","Tôi mua một ký quýt và nửa ký táo."],
      ["🧮","<b>一共</b>十块钱，真<b>便宜</b>！","<b>Yígòng</b> shí kuài qián, zhēn <b>piányi</b>!","Tổng cộng mười đồng, rẻ thật!"]
    ],
    end:["我很高兴！","Wǒ hěn gāoxìng!","Tôi rất vui!"]
  },
  tips:[
    "<span class=\"hz\">斤</span> (jīn) là cân của Trung Quốc, bằng 500 gam (nửa ký). Muốn mua một ký thì nói <span class=\"hz\">两斤</span> hoặc <span class=\"hz\">一公斤</span>.",
    "Hỏi giá: <span class=\"hz\">……多少钱一斤？</span> hoặc <span class=\"hz\">……怎么卖？</span> (bán thế nào?). Người bán hay đáp gọn <span class=\"hz\">三块五</span> = ba đồng năm hào, bỏ chữ <span class=\"hz\">毛</span> ở cuối.",
    "Tiền khi nói: <span class=\"hz\">块</span> (kuài) = đồng, <span class=\"hz\">毛</span> (máo) = hào, 10 hào = 1 đồng. Trên biển giá viết <span class=\"hz\">元</span> và <span class=\"hz\">角</span>.",
    "<span class=\"hz\">二</span> và <span class=\"hz\">两</span>: đếm số thì nói <span class=\"hz\">二</span>, trước lượng từ thì nói <span class=\"hz\">两</span>: <span class=\"hz\">两斤</span>, <span class=\"hz\">两块</span> (không nói 二斤).",
    "Tính từ + <span class=\"hz\">一点儿</span> = …hơn một chút: <span class=\"hz\">便宜一点儿吧</span> là câu mặc cả quen thuộc. <span class=\"hz\">一</span> đọc yì vì đứng trước thanh 3.",
    "Phát âm: <span class=\"hz\">橘子</span> júzi — sau j, q, x thì chữ u là ü, chu tròn môi như «uy» kéo dài; <span class=\"hz\">子</span> đọc nhẹ, ngắn. Khi khách ra về, người bán chào <span class=\"hz\">您慢走</span> = «đi thong thả nhé»."
  ],
  home:[
    "Đi chợ hay siêu thị, nhìn từng loại quả và nói giá bằng tiếng Trung: <span class=\"hz\">苹果五块一斤</span>.",
    "Tập mặc cả với người nhà: một người bán, một người mua, dùng <span class=\"hz\">太贵了，便宜一点儿吧</span>.",
    "Mua hàng xong, tự tính và nói: <span class=\"hz\">一共……块</span>, <span class=\"hz\">找您……块</span>."
  ]
};

window.ZHV.l12 = {
  n:"Bài 12", zh:"买毛衣", py:"Mǎi máoyī", vi:"Mua quần áo: cỡ và màu", ic:"🧶",
  review:"Ôn Bài 11: <span class=\"hz\">太贵了，便宜一点儿吧。</span>",
  keys:[
    ["我想买一件毛衣。","Wǒ xiǎng mǎi yí jiàn máoyī.","Tôi muốn mua một chiếc áo len."],
    ["有没有红色的？","Yǒu méiyǒu hóngsè de?","Có màu đỏ không?"],
    ["这件怎么样？","Zhè jiàn zěnmeyàng?","Chiếc này thế nào?"],
    ["我可以试试吗？","Wǒ kěyǐ shìshi ma?","Tôi mặc thử được không?"],
    ["这件有点儿小。","Zhè jiàn yǒudiǎnr xiǎo.","Chiếc này hơi nhỏ."],
    ["有大一点儿的吗？","Yǒu dà yìdiǎnr de ma?","Có chiếc to hơn một chút không?"],
    ["不大也不小，正好。","Bú dà yě bù xiǎo, zhènghǎo.","Không to cũng không nhỏ, vừa khéo."],
    ["就要这件吧。","Jiù yào zhè jiàn ba.","Lấy chiếc này nhé."]
  ],
  w:[
    ["🧶","毛衣","máoyī","áo len","这件<b>毛衣</b>很好看。","Zhè jiàn <b>máoyī</b> hěn hǎokàn.","Chiếc áo len này rất đẹp."],
    ["👕","件","jiàn","chiếc (lượng từ cho áo)","这<b>件</b>多少钱？","Zhè <b>jiàn</b> duōshao qián?","Chiếc này bao nhiêu tiền?"],
    ["👚","穿","chuān","mặc","我<b>穿</b>这件好看吗？","Wǒ <b>chuān</b> zhè jiàn hǎokàn ma?","Tôi mặc chiếc này có đẹp không?"],
    ["👗","试","shì","thử","我可以<b>试</b>一下吗？","Wǒ kěyǐ <b>shì</b> yíxià ma?","Tôi thử một chút được không?"],
    ["🎨","颜色","yánsè","màu sắc","你喜欢什么<b>颜色</b>？","Nǐ xǐhuan shénme <b>yánsè</b>?","Chị thích màu gì?"],
    ["🔢","号","hào","cỡ (số đo quần áo)","我穿中<b>号</b>。","Wǒ chuān zhōng <b>hào</b>.","Tôi mặc cỡ vừa."],
    ["😕","有点儿","yǒudiǎnr","hơi (hơi quá)","这件<b>有点儿</b>大。","Zhè jiàn <b>yǒudiǎnr</b> dà.","Chiếc này hơi to."],
    ["👌","正好","zhènghǎo","vừa khéo, vừa đúng","不大不小，<b>正好</b>。","Bú dà bù xiǎo, <b>zhènghǎo</b>.","Không to không nhỏ, vừa khéo."],
    ["✅","合适","héshì","vừa, hợp","这条裤子很<b>合适</b>。","Zhè tiáo kùzi hěn <b>héshì</b>.","Chiếc quần này rất vừa."],
    ["⬛","深","shēn","đậm (màu)","我不喜欢<b>深</b>颜色。","Wǒ bù xǐhuan <b>shēn</b> yánsè.","Tôi không thích màu đậm."],
    ["⬜","浅","qiǎn","nhạt (màu)","有<b>浅</b>一点儿的吗？","Yǒu <b>qiǎn</b> yìdiǎnr de ma?","Có chiếc nhạt màu hơn một chút không?"],
    ["👖","裤子","kùzi","quần dài","这条<b>裤子</b>太长了。","Zhè tiáo <b>kùzi</b> tài cháng le.","Chiếc quần này dài quá."]
  ],
  talk:[
    ["欢迎光临！您想买什么？","Huānyíng guānglín! Nín xiǎng mǎi shénme?","Xin chào quý khách! Chị muốn mua gì ạ?",0],
    ["我想买一件毛衣。","Wǒ xiǎng mǎi yí jiàn máoyī.","Tôi muốn mua một chiếc áo len.",1],
    ["您喜欢什么颜色？","Nín xǐhuan shénme yánsè?","Chị thích màu gì?",0],
    ["有没有红色的？","Yǒu méiyǒu hóngsè de?","Có màu đỏ không?",1],
    ["有。您看这件怎么样？","Yǒu. Nín kàn zhè jiàn zěnmeyàng?","Có ạ. Chị xem chiếc này thế nào?",0],
    ["很好看。我可以试试吗？","Hěn hǎokàn. Wǒ kěyǐ shìshi ma?","Đẹp lắm. Tôi mặc thử được không?",1],
    ["可以，您试试吧。","Kěyǐ, nín shìshi ba.","Được ạ, chị thử đi.",0],
    ["这件有点儿小。有大一点儿的吗？","Zhè jiàn yǒudiǎnr xiǎo. Yǒu dà yìdiǎnr de ma?","Chiếc này hơi nhỏ. Có chiếc to hơn một chút không?",1],
    ["您试试这件，这是大号的。","Nín shìshi zhè jiàn, zhè shì dà hào de.","Chị thử chiếc này xem, đây là cỡ lớn.",0],
    ["不大也不小，正好。多少钱？","Bú dà yě bù xiǎo, zhènghǎo. Duōshao qián?","Không to cũng không nhỏ, vừa khéo. Bao nhiêu tiền?",1],
    ["二百八十块。","Èrbǎi bāshí kuài.","Hai trăm tám mươi đồng.",0],
    ["好，就要这件吧。","Hǎo, jiù yào zhè jiàn ba.","Được, lấy chiếc này nhé.",1]
  ],
  speech:{
    t:["我的新毛衣","Wǒ de xīn máoyī","Chiếc áo len mới của tôi"],
    intro:["天冷了，我去商店买衣服。","Tiān lěng le, wǒ qù shāngdiàn mǎi yīfu.","Trời lạnh rồi, tôi đi cửa hàng mua quần áo."],
    lines:[
      ["🧶","我想买一件<b>毛衣</b>。","Wǒ xiǎng mǎi yí jiàn <b>máoyī</b>.","Tôi muốn mua một chiếc áo len."],
      ["🎨","我喜欢红色的，不喜欢<b>深</b>颜色。","Wǒ xǐhuan hóngsè de, bù xǐhuan <b>shēn</b> yánsè.","Tôi thích màu đỏ, không thích màu đậm."],
      ["👗","第一件<b>有点儿</b>小。","Dì yī jiàn <b>yǒudiǎnr</b> xiǎo.","Chiếc thứ nhất hơi nhỏ."],
      ["👌","第二件不大不小，<b>正好</b>。","Dì èr jiàn bú dà bù xiǎo, <b>zhènghǎo</b>.","Chiếc thứ hai không to không nhỏ, vừa khéo."],
      ["🏷️","二百八十块，不太<b>贵</b>。","Èrbǎi bāshí kuài, bú tài <b>guì</b>.","Hai trăm tám mươi đồng, không đắt lắm."]
    ],
    end:["我很喜欢我的新毛衣！","Wǒ hěn xǐhuan wǒ de xīn máoyī!","Tôi rất thích chiếc áo len mới của mình!"]
  },
  tips:[
    "<span class=\"hz\">件</span> là lượng từ cho áo (<span class=\"hz\">一件毛衣</span>), <span class=\"hz\">条</span> cho quần, váy (<span class=\"hz\">一条裤子</span>). Hỏi giá một món: <span class=\"hz\">这件多少钱？</span>",
    "<span class=\"hz\">有点儿</span> + tính từ = hơi… (thường mang ý chê, không vừa ý): <span class=\"hz\">有点儿小</span>. Còn tính từ + <span class=\"hz\">一点儿</span> = …hơn một chút (khi so sánh, đề nghị): <span class=\"hz\">大一点儿的</span>.",
    "Câu hỏi chính phản <span class=\"hz\">有没有……？</span> = <span class=\"hz\">有……吗？</span>: <span class=\"hz\">有没有红色的？</span> = <span class=\"hz\">有红色的吗？</span> Đã dùng <span class=\"hz\">有没有</span> thì không thêm 吗.",
    "Động từ lặp lại cho nhẹ nhàng: <span class=\"hz\">试试</span> = <span class=\"hz\">试一下</span> (thử một chút). Chữ thứ hai đọc nhẹ: shìshi.",
    "<span class=\"hz\">不大也不小</span>: trước thanh 4 (<span class=\"hz\">大</span>) thì <span class=\"hz\">不</span> đọc bú; trước thanh 3 (<span class=\"hz\">小</span>) vẫn đọc bù.",
    "Phát âm: <span class=\"hz\">试</span> shì (cong lưỡi) khác <span class=\"hz\">四</span> sì (lưỡi thẳng, chạm răng dưới). <span class=\"hz\">深</span> shēn (đậm) và <span class=\"hz\">浅</span> qiǎn (nhạt) là cặp từ trái nghĩa nên học cùng."
  ],
  home:[
    "Mở tủ quần áo, cầm từng chiếc và nói kèm lượng từ: <span class=\"hz\">一件毛衣</span>, <span class=\"hz\">一条裤子</span>.",
    "Khi thử đồ ở cửa hàng, tự nhủ bằng tiếng Trung: <span class=\"hz\">有点儿大</span>, <span class=\"hz\">有点儿小</span>, <span class=\"hz\">正好</span>.",
    "Đóng vai người bán và người mua với bạn, dùng <span class=\"hz\">有没有……的？</span> và <span class=\"hz\">我可以试试吗？</span>"
  ]
};

window.ZHV.l13 = {
  n:"Bài 13", zh:"要换车", py:"Yào huàn chē", vi:"Đi xe buýt, đổi xe", ic:"🚌",
  review:"Ôn Bài 12: <span class=\"hz\">我可以试试吗？</span>",
  keys:[
    ["这路车去天安门吗？","Zhè lù chē qù Tiān'ānmén ma?","Xe tuyến này có đi Thiên An Môn không?"],
    ["去天安门要换车吗？","Qù Tiān'ānmén yào huàn chē ma?","Đi Thiên An Môn có phải đổi xe không?"],
    ["在哪儿换车？","Zài nǎr huàn chē?","Đổi xe ở đâu?"],
    ["你在西单换十路车。","Nǐ zài Xīdān huàn shí lù chē.","Chị đổi sang xe tuyến 10 ở Tây Đơn."],
    ["一张票多少钱？","Yì zhāng piào duōshao qián?","Một vé bao nhiêu tiền?"],
    ["到了请告诉我。","Dàole qǐng gàosu wǒ.","Đến nơi xin báo cho tôi biết."],
    ["下一站是西单。","Xià yí zhàn shì Xīdān.","Bến sau là Tây Đơn."],
    ["我在这儿下车。","Wǒ zài zhèr xià chē.","Tôi xuống xe ở đây."]
  ],
  w:[
    ["🚌","公共汽车","gōnggòng qìchē","xe buýt","我坐<b>公共汽车</b>去。","Wǒ zuò <b>gōnggòng qìchē</b> qù.","Tôi đi xe buýt."],
    ["🔢","路","lù","tuyến (xe buýt)","你坐十五<b>路</b>车。","Nǐ zuò shíwǔ <b>lù</b> chē.","Chị đi xe tuyến 15."],
    ["🚏","站","zhàn","bến, trạm, ga","下一<b>站</b>是哪儿？","Xià yí <b>zhàn</b> shì nǎr?","Bến sau là đâu?"],
    ["🔄","换","huàn","đổi","在这儿<b>换</b>车。","Zài zhèr <b>huàn</b> chē.","Đổi xe ở đây."],
    ["💺","坐","zuò","đi (xe, tàu), ngồi","我们<b>坐</b>地铁吧。","Wǒmen <b>zuò</b> dìtiě ba.","Chúng mình đi tàu điện ngầm nhé."],
    ["⬆️","上车","shàng chē","lên xe","快<b>上车</b>吧！","Kuài <b>shàng chē</b> ba!","Lên xe nhanh đi!"],
    ["⬇️","下车","xià chē","xuống xe","我在西单<b>下车</b>。","Wǒ zài Xīdān <b>xià chē</b>.","Tôi xuống xe ở Tây Đơn."],
    ["🎫","票","piào","vé","我买两张<b>票</b>。","Wǒ mǎi liǎng zhāng <b>piào</b>.","Tôi mua hai vé."],
    ["📄","张","zhāng","tấm, tờ (lượng từ cho vé, giấy)","一<b>张</b>票两块。","Yì <b>zhāng</b> piào liǎng kuài.","Một vé hai đồng."],
    ["🗣️","告诉","gàosu","nói cho biết, báo","请<b>告诉</b>我。","Qǐng <b>gàosu</b> wǒ.","Xin báo cho tôi biết."],
    ["💳","刷卡","shuā kǎ","quẹt thẻ","上车请<b>刷卡</b>。","Shàng chē qǐng <b>shuā kǎ</b>.","Lên xe xin quẹt thẻ."],
    ["🚇","地铁","dìtiě","tàu điện ngầm","<b>地铁</b>站在哪儿？","<b>Dìtiě</b> zhàn zài nǎr?","Ga tàu điện ngầm ở đâu?"]
  ],
  talk:[
    ["师傅，这路车去天安门吗？","Shīfu, zhè lù chē qù Tiān'ānmén ma?","Bác tài ơi, xe tuyến này có đi Thiên An Môn không?",1],
    ["不去天安门，去西单。","Bú qù Tiān'ānmén, qù Xīdān.","Không đi Thiên An Môn, đi Tây Đơn.",0],
    ["去天安门要换车吗？","Qù Tiān'ānmén yào huàn chē ma?","Đi Thiên An Môn có phải đổi xe không?",1],
    ["要换车。您在西单换十路车。","Yào huàn chē. Nín zài Xīdān huàn shí lù chē.","Phải đổi xe. Chị đổi sang xe tuyến 10 ở Tây Đơn.",0],
    ["好，我上车。一张票多少钱？","Hǎo, wǒ shàng chē. Yì zhāng piào duōshao qián?","Vâng, tôi lên xe. Một vé bao nhiêu tiền?",1],
    ["两块。您也可以刷卡。","Liǎng kuài. Nín yě kěyǐ shuā kǎ.","Hai đồng. Chị cũng có thể quẹt thẻ.",0],
    ["我刷卡吧。到西单坐几站？","Wǒ shuā kǎ ba. Dào Xīdān zuò jǐ zhàn?","Tôi quẹt thẻ vậy. Đến Tây Đơn đi mấy bến?",1],
    ["五站。","Wǔ zhàn.","Năm bến.",0],
    ["到了请告诉我，好吗？","Dàole qǐng gàosu wǒ, hǎo ma?","Đến nơi bác báo cho tôi nhé, được không?",1],
    ["没问题。……下一站是西单，您在这儿下车。","Méi wèntí. …… Xià yí zhàn shì Xīdān, nín zài zhèr xià chē.","Không vấn đề gì. … Bến sau là Tây Đơn, chị xuống ở đây nhé.",0],
    ["好，我在这儿下车。谢谢师傅！","Hǎo, wǒ zài zhèr xià chē. Xièxie shīfu!","Vâng, tôi xuống ở đây. Cảm ơn bác tài!",1]
  ],
  speech:{
    t:["我坐公共汽车","Wǒ zuò gōnggòng qìchē","Tôi đi xe buýt"],
    intro:["今天我去天安门。","Jīntiān wǒ qù Tiān'ānmén.","Hôm nay tôi đi Thiên An Môn."],
    lines:[
      ["🚏","我在<b>车站</b>等十五路车。","Wǒ zài <b>chēzhàn</b> děng shíwǔ lù chē.","Tôi đợi xe tuyến 15 ở bến xe."],
      ["💳","我<b>上车</b>，<b>刷卡</b>。","Wǒ <b>shàng chē</b>, <b>shuā kǎ</b>.","Tôi lên xe, quẹt thẻ."],
      ["🔄","这路车不去天安门，我要<b>换车</b>。","Zhè lù chē bú qù Tiān'ānmén, wǒ yào <b>huàn chē</b>.","Xe tuyến này không đi Thiên An Môn, tôi phải đổi xe."],
      ["🗣️","师傅<b>告诉</b>我在西单<b>下车</b>。","Shīfu <b>gàosu</b> wǒ zài Xīdān <b>xià chē</b>.","Bác tài bảo tôi xuống xe ở Tây Đơn."],
      ["🚌","我在西单换十<b>路</b>车，很快就到了。","Wǒ zài Xīdān huàn shí <b>lù</b> chē, hěn kuài jiù dào le.","Tôi đổi sang xe tuyến 10 ở Tây Đơn, rất nhanh là tới."]
    ],
    end:["坐公共汽车很方便！","Zuò gōnggòng qìchē hěn fāngbiàn!","Đi xe buýt rất tiện!"]
  },
  tips:[
    "<span class=\"hz\">路</span> là tuyến xe buýt: <span class=\"hz\">十五路</span> = tuyến 15. Hỏi đường xe: <span class=\"hz\">这路车去……吗？</span> (Xe tuyến này có đi… không?).",
    "<span class=\"hz\">坐</span> nghĩa gốc là ngồi, nhưng đi xe buýt, tàu, máy bay đều dùng <span class=\"hz\">坐</span>: <span class=\"hz\">坐公共汽车</span>, <span class=\"hz\">坐地铁</span>. Đi xe đạp, xe máy thì dùng <span class=\"hz\">骑</span>.",
    "Gọi tài xế, thợ sửa… một cách lịch sự là <span class=\"hz\">师傅</span> (shīfu), giống «bác tài», «anh ơi» trong tiếng Việt.",
    "Nơi chốn đứng TRƯỚC động từ: <span class=\"hz\">在西单换车</span>, <span class=\"hz\">在这儿下车</span> — ngược với tiếng Việt «đổi xe ở Tây Đơn», «xuống ở đây».",
    "Hỏi số bến dùng <span class=\"hz\">几</span> vì số nhỏ: <span class=\"hz\">坐几站？</span> <span class=\"hz\">下一站</span> đọc xià yí zhàn: <span class=\"hz\">一</span> thành yí trước thanh 4.",
    "Phát âm: <span class=\"hz\">车</span> chē — «ch» cong lưỡi, bật hơi; e đọc gần «ơ». <span class=\"hz\">站</span> zhàn cong lưỡi nhưng không bật hơi; đừng đọc thành «zan»."
  ],
  home:[
    "Khi đi xe buýt ở Việt Nam, nhẩm số tuyến bằng tiếng Trung: <span class=\"hz\">我坐三十二路</span>.",
    "Mỗi lần xe đến bến, tự nói: <span class=\"hz\">下一站是……</span>, <span class=\"hz\">我在这儿下车</span>.",
    "Vẽ sơ đồ đường từ nhà đến chỗ làm, tập chỉ đường có đổi xe: <span class=\"hz\">你在……换……路车</span>."
  ]
};

window.ZHV.l14 = {
  n:"Bài 14", zh:"我要换钱", py:"Wǒ yào huàn qián", vi:"Đổi tiền", ic:"💱",
  review:"Ôn Bài 13: <span class=\"hz\">在哪儿换车？</span>",
  keys:[
    ["我要换钱。","Wǒ yào huàn qián.","Tôi muốn đổi tiền."],
    ["您换什么钱？","Nín huàn shénme qián?","Chị đổi tiền gì?"],
    ["我要换人民币。","Wǒ yào huàn rénmínbì.","Tôi muốn đổi sang nhân dân tệ."],
    ["今天一美元换多少人民币？","Jīntiān yì měiyuán huàn duōshao rénmínbì?","Hôm nay một đô la Mỹ đổi được bao nhiêu nhân dân tệ?"],
    ["您换多少？","Nín huàn duōshao?","Chị đổi bao nhiêu?"],
    ["我换五百美元。","Wǒ huàn wǔbǎi měiyuán.","Tôi đổi năm trăm đô la Mỹ."],
    ["请您填一下这张表。","Qǐng nín tián yíxià zhè zhāng biǎo.","Mời chị điền vào tờ đơn này."],
    ["请数一数。","Qǐng shǔ yi shǔ.","Xin chị đếm lại."]
  ],
  w:[
    ["💱","换钱","huàn qián","đổi tiền","我去银行<b>换钱</b>。","Wǒ qù yínháng <b>huàn qián</b>.","Tôi đến ngân hàng đổi tiền."],
    ["🏦","银行","yínháng","ngân hàng","<b>银行</b>几点开门？","<b>Yínháng</b> jǐ diǎn kāi mén?","Ngân hàng mấy giờ mở cửa?"],
    ["💴","人民币","rénmínbì","nhân dân tệ (tiền Trung Quốc)","我没有<b>人民币</b>。","Wǒ méiyǒu <b>rénmínbì</b>.","Tôi không có nhân dân tệ."],
    ["💵","美元","měiyuán","đô la Mỹ","我换一百<b>美元</b>。","Wǒ huàn yìbǎi <b>měiyuán</b>.","Tôi đổi một trăm đô la Mỹ."],
    ["💰","越南盾","Yuènándùn","tiền đồng Việt Nam","这儿能换<b>越南盾</b>吗？","Zhèr néng huàn <b>Yuènándùn</b> ma?","Ở đây đổi được tiền đồng Việt Nam không?"],
    ["🛂","护照","hùzhào","hộ chiếu","请给我您的<b>护照</b>。","Qǐng gěi wǒ nín de <b>hùzhào</b>.","Xin đưa tôi hộ chiếu của chị."],
    ["✍️","填","tián","điền (vào đơn)","请<b>填</b>一下这张表。","Qǐng <b>tián</b> yíxià zhè zhāng biǎo.","Mời điền vào tờ đơn này."],
    ["📝","表","biǎo","tờ khai, mẫu đơn","这张<b>表</b>怎么填？","Zhè zhāng <b>biǎo</b> zěnme tián?","Tờ đơn này điền thế nào?"],
    ["🖊️","签字","qiān zì","ký tên","请在这儿<b>签字</b>。","Qǐng zài zhèr <b>qiān zì</b>.","Mời ký tên ở đây."],
    ["🔢","数","shǔ","đếm","请您<b>数</b>一数。","Qǐng nín <b>shǔ</b> yi shǔ.","Mời chị đếm lại."],
    ["⏳","等","děng","đợi, chờ","请<b>等</b>一下。","Qǐng <b>děng</b> yíxià.","Xin đợi một chút."]
  ],
  talk:[
    ["您好！请坐。","Nín hǎo! Qǐng zuò.","Chào chị! Mời chị ngồi.",0],
    ["您好！我要换钱。","Nín hǎo! Wǒ yào huàn qián.","Chào anh! Tôi muốn đổi tiền.",1],
    ["您换什么钱？","Nín huàn shénme qián?","Chị đổi tiền gì?",0],
    ["我要换人民币。今天一美元换多少人民币？","Wǒ yào huàn rénmínbì. Jīntiān yì měiyuán huàn duōshao rénmínbì?","Tôi muốn đổi sang nhân dân tệ. Hôm nay một đô la Mỹ đổi được bao nhiêu nhân dân tệ?",1],
    ["一美元换七块一。您换多少？","Yì měiyuán huàn qī kuài yī. Nín huàn duōshao?","Một đô la Mỹ đổi được bảy đồng một hào. Chị đổi bao nhiêu?",0],
    ["我换五百美元。","Wǒ huàn wǔbǎi měiyuán.","Tôi đổi năm trăm đô la Mỹ.",1],
    ["请给我您的护照，再填一下这张表。","Qǐng gěi wǒ nín de hùzhào, zài tián yíxià zhè zhāng biǎo.","Xin đưa tôi hộ chiếu của chị, rồi điền vào tờ đơn này.",0],
    ["填好了。在哪儿签字？","Tián hǎo le. Zài nǎr qiān zì?","Điền xong rồi. Ký tên ở đâu ạ?",1],
    ["在这儿签字。请等一下。……这是三千五百五十块，请数一数。","Zài zhèr qiān zì. Qǐng děng yíxià. …… Zhè shì sānqiān wǔbǎi wǔshí kuài, qǐng shǔ yi shǔ.","Ký ở đây. Xin đợi một chút. … Đây là ba nghìn năm trăm năm mươi đồng, chị đếm lại nhé.",0],
    ["对，没错。这儿能换越南盾吗？","Duì, méi cuò. Zhèr néng huàn Yuènándùn ma?","Đúng rồi, không sai. Ở đây đổi được tiền đồng Việt Nam không?",1],
    ["对不起，不能换。","Duìbuqǐ, bù néng huàn.","Xin lỗi, không đổi được.",0],
    ["没关系。谢谢您！","Méi guānxi. Xièxie nín!","Không sao. Cảm ơn anh!",1]
  ],
  speech:{
    t:["在银行换钱","Zài yínháng huàn qián","Đổi tiền ở ngân hàng"],
    intro:["我的人民币不多了。","Wǒ de rénmínbì bù duō le.","Nhân dân tệ của tôi sắp hết rồi."],
    lines:[
      ["🏦","我去<b>银行</b>换钱。","Wǒ qù <b>yínháng</b> huàn qián.","Tôi đến ngân hàng đổi tiền."],
      ["💵","一<b>美元</b>换七块一。","Yì <b>měiyuán</b> huàn qī kuài yī.","Một đô la Mỹ đổi được bảy đồng một hào."],
      ["🛂","我给她我的<b>护照</b>，<b>填</b>了一张表。","Wǒ gěi tā wǒ de <b>hùzhào</b>, <b>tián</b>le yì zhāng biǎo.","Tôi đưa cô ấy hộ chiếu của mình và điền một tờ đơn."],
      ["🖊️","我在表上<b>签字</b>。","Wǒ zài biǎo shang <b>qiān zì</b>.","Tôi ký tên vào tờ đơn."],
      ["💴","我换了三千五百五十块<b>人民币</b>。","Wǒ huànle sānqiān wǔbǎi wǔshí kuài <b>rénmínbì</b>.","Tôi đổi được ba nghìn năm trăm năm mươi đồng nhân dân tệ."]
    ],
    end:["现在我有人民币了！","Xiànzài wǒ yǒu rénmínbì le!","Bây giờ tôi có nhân dân tệ rồi!"]
  },
  tips:[
    "Tiền Trung Quốc là <span class=\"hz\">人民币</span> (rénmínbì). Khi nói dùng <span class=\"hz\">块</span>, <span class=\"hz\">毛</span>; trên hóa đơn viết <span class=\"hz\">元</span>, <span class=\"hz\">角</span>. <span class=\"hz\">七块一</span> = bảy đồng một hào.",
    "Số lớn: <span class=\"hz\">百</span> trăm, <span class=\"hz\">千</span> nghìn, <span class=\"hz\">万</span> vạn (mười nghìn). <span class=\"hz\">五万</span> = 50.000; 100.000 là <span class=\"hz\">十万</span> (mười vạn), không nói «trăm nghìn».",
    "Động từ + <span class=\"hz\">一下</span> làm lời đề nghị nhẹ nhàng, lịch sự: <span class=\"hz\">填一下</span>, <span class=\"hz\">等一下</span>. <span class=\"hz\">一</span> đọc yí vì <span class=\"hz\">下</span> là thanh 4.",
    "<span class=\"hz\">数一数</span> (shǔ yi shǔ): động từ một chữ lặp lại, <span class=\"hz\">一</span> ở giữa đọc nhẹ. <span class=\"hz\">数</span> là động từ «đếm» đọc shǔ (thanh 3); danh từ «con số» đọc shù.",
    "<span class=\"hz\">能</span> hỏi điều kiện có cho phép không: <span class=\"hz\">这儿能换越南盾吗？</span> Trả lời: <span class=\"hz\">能</span> / <span class=\"hz\">不能</span>. Động từ + <span class=\"hz\">好了</span> = làm xong rồi: <span class=\"hz\">填好了</span>.",
    "Phát âm: <span class=\"hz\">人</span> rén — «r» cong lưỡi, gần «r» nhẹ của tiếng Việt nhưng không rung. <span class=\"hz\">钱</span> qián: «q» bật hơi mạnh, môi dẹt."
  ],
  home:[
    "Lấy vài tờ tiền Việt, tập nói số tiền bằng tiếng Trung: 50.000 đồng = <span class=\"hz\">五万越南盾</span>.",
    "Tra tỉ giá hôm nay và nói thành câu: <span class=\"hz\">一块人民币换……越南盾</span>.",
    "Đóng vai nhân viên ngân hàng: <span class=\"hz\">请填一下这张表</span>, <span class=\"hz\">请在这儿签字</span>, <span class=\"hz\">请数一数</span>."
  ]
};

window.ZHV.l15 = {
  n:"Bài 15", zh:"照张相", py:"Zhào zhāng xiàng", vi:"Chụp ảnh", ic:"📷",
  review:"Ôn Bài 14: <span class=\"hz\">我要换钱。</span>",
  keys:[
    ["我想在这儿照张相。","Wǒ xiǎng zài zhèr zhào zhāng xiàng.","Tôi muốn chụp một tấm ảnh ở đây."],
    ["这儿可以照相吗？","Zhèr kěyǐ zhàoxiàng ma?","Ở đây có được chụp ảnh không?"],
    ["你能帮我照张相吗？","Nǐ néng bāng wǒ zhào zhāng xiàng ma?","Bạn chụp giúp tôi một tấm được không?"],
    ["按这儿就行。","Àn zhèr jiù xíng.","Bấm vào đây là được."],
    ["往左一点儿。","Wǎng zuǒ yìdiǎnr.","Sang trái một chút."],
    ["笑一笑！一、二、三！","Xiào yi xiào! Yī, èr, sān!","Cười lên nào! Một, hai, ba!"],
    ["这张照片真好看！","Zhè zhāng zhàopiàn zhēn hǎokàn!","Tấm ảnh này đẹp thật!"],
    ["我们一起照一张吧。","Wǒmen yìqǐ zhào yì zhāng ba.","Chúng mình chụp chung một tấm nhé."]
  ],
  w:[
    ["📷","照相","zhàoxiàng","chụp ảnh","我们在这儿<b>照相</b>吧。","Wǒmen zài zhèr <b>zhàoxiàng</b> ba.","Chúng mình chụp ảnh ở đây nhé."],
    ["🖼️","照片","zhàopiàn","tấm ảnh","这张<b>照片</b>真好看！","Zhè zhāng <b>zhàopiàn</b> zhēn hǎokàn!","Tấm ảnh này đẹp thật!"],
    ["🤝","帮","bāng","giúp","请你<b>帮</b>我一下。","Qǐng nǐ <b>bāng</b> wǒ yíxià.","Nhờ bạn giúp tôi một chút."],
    ["👆","按","àn","bấm, ấn","<b>按</b>这儿就行。","<b>Àn</b> zhèr jiù xíng.","Bấm vào đây là được."],
    ["📱","手机","shǒujī","điện thoại di động","用我的<b>手机</b>照吧。","Yòng wǒ de <b>shǒujī</b> zhào ba.","Chụp bằng điện thoại của tôi nhé."],
    ["😄","笑","xiào","cười","大家<b>笑</b>一笑！","Dàjiā <b>xiào</b> yi xiào!","Mọi người cười lên nào!"],
    ["🧭","往","wǎng","về phía","<b>往</b>前走一点儿。","<b>Wǎng</b> qián zǒu yìdiǎnr.","Đi lên phía trước một chút."],
    ["⬅️","左","zuǒ","bên trái","往<b>左</b>一点儿。","Wǎng <b>zuǒ</b> yìdiǎnr.","Sang trái một chút."],
    ["➡️","右","yòu","bên phải","你站在我<b>右</b>边。","Nǐ zhàn zài wǒ <b>yòu</b>bian.","Bạn đứng bên phải tôi."],
    ["👭","一起","yìqǐ","cùng nhau","我们<b>一起</b>照吧。","Wǒmen <b>yìqǐ</b> zhào ba.","Chúng mình chụp chung nhé."],
    ["✔️","可以","kěyǐ","được (phép), có thể","这儿<b>可以</b>照相吗？","Zhèr <b>kěyǐ</b> zhàoxiàng ma?","Ở đây có được chụp ảnh không?"],
    ["🌸","漂亮","piàoliang","đẹp","这儿的花真<b>漂亮</b>！","Zhèr de huā zhēn <b>piàoliang</b>!","Hoa ở đây đẹp thật!"]
  ],
  talk:[
    ["张丽，这儿的花真漂亮！我想在这儿照张相。","Zhāng Lì, zhèr de huā zhēn piàoliang! Wǒ xiǎng zài zhèr zhào zhāng xiàng.","Trương Lệ ơi, hoa ở đây đẹp thật! Mình muốn chụp một tấm ảnh ở đây.",1],
    ["好啊。用你的手机照吧。","Hǎo a. Yòng nǐ de shǒujī zhào ba.","Được đấy. Chụp bằng điện thoại của cậu nhé.",0],
    ["你能帮我照张相吗？按这儿就行。","Nǐ néng bāng wǒ zhào zhāng xiàng ma? Àn zhèr jiù xíng.","Cậu chụp giúp mình một tấm được không? Bấm vào đây là được.",1],
    ["好。往左一点儿……好！笑一笑！一、二、三！","Hǎo. Wǎng zuǒ yìdiǎnr …… Hǎo! Xiào yi xiào! Yī, èr, sān!","Được. Sang trái một chút… Được rồi! Cười lên nào! Một, hai, ba!",0],
    ["照好了吗？我看看。","Zhào hǎo le ma? Wǒ kànkan.","Chụp xong chưa? Để mình xem nào.",1],
    ["你看，这张照片真好看！","Nǐ kàn, zhè zhāng zhàopiàn zhēn hǎokàn!","Cậu xem này, tấm ảnh này đẹp thật!",0],
    ["真不错！我们一起照一张吧。","Zhēn búcuò! Wǒmen yìqǐ zhào yì zhāng ba.","Đẹp thật! Chúng mình chụp chung một tấm nhé.",1],
    ["好啊。我们请那位先生帮我们照吧。","Hǎo a. Wǒmen qǐng nà wèi xiānsheng bāng wǒmen zhào ba.","Được đấy. Mình nhờ anh kia chụp giúp nhé.",0],
    ["先生，您能帮我们照张相吗？","Xiānsheng, nín néng bāng wǒmen zhào zhāng xiàng ma?","Anh ơi, anh chụp giúp chúng tôi một tấm được không ạ?",1],
    ["可以。……一、二、三！好了。","Kěyǐ. …… Yī, èr, sān! Hǎo le.","Được thôi. … Một, hai, ba! Xong rồi.",0],
    ["谢谢您！","Xièxie nín!","Cảm ơn anh ạ!",1]
  ],
  speech:{
    t:["在公园照相","Zài gōngyuán zhàoxiàng","Chụp ảnh ở công viên"],
    intro:["星期天我和张丽去公园。","Xīngqītiān wǒ hé Zhāng Lì qù gōngyuán.","Chủ nhật tôi và Trương Lệ đi công viên."],
    lines:[
      ["🌸","公园里的花很<b>漂亮</b>。","Gōngyuán li de huā hěn <b>piàoliang</b>.","Hoa trong công viên rất đẹp."],
      ["📱","我请张丽用我的<b>手机</b>给我<b>照相</b>。","Wǒ qǐng Zhāng Lì yòng wǒ de <b>shǒujī</b> gěi wǒ <b>zhàoxiàng</b>.","Tôi nhờ Trương Lệ dùng điện thoại của tôi chụp ảnh cho tôi."],
      ["⬅️","她说：“往<b>左</b>一点儿，<b>笑</b>一笑！”","Tā shuō: “Wǎng <b>zuǒ</b> yìdiǎnr, <b>xiào</b> yi xiào!”","Cô ấy nói: “Sang trái một chút, cười lên nào!”"],
      ["👭","我们也<b>一起</b>照了一张。","Wǒmen yě <b>yìqǐ</b> zhàole yì zhāng.","Chúng tôi cũng chụp chung một tấm."],
      ["🖼️","这些<b>照片</b>都很好看。","Zhèxiē <b>zhàopiàn</b> dōu hěn hǎokàn.","Những tấm ảnh này đều rất đẹp."]
    ],
    end:["我很喜欢照相！","Wǒ hěn xǐhuan zhàoxiàng!","Tôi rất thích chụp ảnh!"]
  },
  tips:[
    "<span class=\"hz\">照相</span> = chụp ảnh; <span class=\"hz\">照张相</span> = chụp một tấm (lược bỏ <span class=\"hz\">一</span>). Tấm ảnh là <span class=\"hz\">照片</span>, lượng từ <span class=\"hz\">张</span>: <span class=\"hz\">一张照片</span>.",
    "<span class=\"hz\">能</span> và <span class=\"hz\">可以</span>: nhờ người khác giúp dùng <span class=\"hz\">你能帮我……吗？</span>; xin phép dùng <span class=\"hz\">……可以……吗？</span> (<span class=\"hz\">这儿可以照相吗？</span>). Không cho phép: <span class=\"hz\">不可以</span> hoặc <span class=\"hz\">不行</span>.",
    "<span class=\"hz\">往</span> + hướng + <span class=\"hz\">一点儿</span>: <span class=\"hz\">往左一点儿</span>, <span class=\"hz\">往右一点儿</span>, <span class=\"hz\">往前一点儿</span>, <span class=\"hz\">往后一点儿</span> — những câu nghe suốt khi chụp ảnh.",
    "<span class=\"hz\">……就行</span> = …là được: <span class=\"hz\">按这儿就行</span>. Rất tiện khi hướng dẫn người khác làm gì đó.",
    "Phát âm: <span class=\"hz\">照</span> zhào cong lưỡi; <span class=\"hz\">相</span> xiàng — «x» gần «x» tiếng Việt nhưng môi dẹt, đầu lưỡi chạm răng dưới. <span class=\"hz\">左</span> zuǒ và <span class=\"hz\">走</span> zǒu dễ lẫn: zuǒ tròn môi từ đầu.",
    "Khi đếm chụp ảnh, người Trung Quốc hay nói <span class=\"hz\">一、二、三，茄子！</span> (qiézi = cà tím), vì đọc chữ này miệng tự cười."
  ],
  home:[
    "Lần tới chụp ảnh gia đình, chỉ huy bằng tiếng Trung: <span class=\"hz\">往左一点儿</span>, <span class=\"hz\">笑一笑</span>, <span class=\"hz\">一、二、三！</span>",
    "Mở album ảnh trên điện thoại, chỉ từng tấm và nói: <span class=\"hz\">这张照片真好看</span>, <span class=\"hz\">这是我和妈妈</span>.",
    "Tập câu nhờ người lạ cho trôi chảy, nói to 5 lần: <span class=\"hz\">您能帮我照张相吗？按这儿就行。</span>"
  ]
};

window.ZHV.l16 = {
  n:"Bài 16", zh:"你看过京剧吗", py:"Nǐ kànguo jīngjù ma", vi:"Bạn đã từng xem Kinh kịch chưa?", ic:"🎭",
  review:"Ôn Bài 15: <span class=\"hz\">你能帮我照张相吗？</span>",
  keys:[
    ["你看过京剧吗？","Nǐ kànguo jīngjù ma?","Bạn đã từng xem Kinh kịch chưa?"],
    ["我没看过。","Wǒ méi kànguo.","Tôi chưa xem bao giờ."],
    ["我看过一次。","Wǒ kànguo yí cì.","Tôi đã xem một lần."],
    ["听说京剧很有意思。","Tīngshuō jīngjù hěn yǒu yìsi.","Nghe nói Kinh kịch rất hay."],
    ["什么时候演？","Shénme shíhou yǎn?","Khi nào diễn?"],
    ["我们一起去看吧。","Wǒmen yìqǐ qù kàn ba.","Chúng mình cùng đi xem nhé."],
    ["票已经买好了。","Piào yǐjīng mǎi hǎo le.","Vé đã mua xong rồi."],
    ["你去过长城没有？","Nǐ qùguo Chángchéng méiyǒu?","Bạn đã từng đến Vạn Lý Trường Thành chưa?"]
  ],
  w:[
    ["🎭","京剧","jīngjù","Kinh kịch (ca kịch Bắc Kinh)","我喜欢看<b>京剧</b>。","Wǒ xǐhuan kàn <b>jīngjù</b>.","Tôi thích xem Kinh kịch."],
    ["⏮️","过","guo","đã từng (trợ từ sau động từ)","我没看<b>过</b>京剧。","Wǒ méi kàn<b>guo</b> jīngjù.","Tôi chưa từng xem Kinh kịch."],
    ["1️⃣","次","cì","lần","我去过两<b>次</b>。","Wǒ qùguo liǎng <b>cì</b>.","Tôi đã đến hai lần."],
    ["👂","听说","tīngshuō","nghe nói","<b>听说</b>他会唱京剧。","<b>Tīngshuō</b> tā huì chàng jīngjù.","Nghe nói anh ấy biết hát Kinh kịch."],
    ["🤩","有意思","yǒu yìsi","hay, thú vị","这个电影很<b>有意思</b>。","Zhège diànyǐng hěn <b>yǒu yìsi</b>.","Bộ phim này rất hay."],
    ["🎬","演","yǎn","diễn","今天晚上<b>演</b>什么？","Jīntiān wǎnshang <b>yǎn</b> shénme?","Tối nay diễn vở gì?"],
    ["💃","演员","yǎnyuán","diễn viên","她是京剧<b>演员</b>。","Tā shì jīngjù <b>yǎnyuán</b>.","Cô ấy là diễn viên Kinh kịch."],
    ["🏛️","剧场","jùchǎng","nhà hát","<b>剧场</b>离这儿远吗？","<b>Jùchǎng</b> lí zhèr yuǎn ma?","Nhà hát có xa đây không?"],
    ["🏯","长城","Chángchéng","Vạn Lý Trường Thành","你去过<b>长城</b>吗？","Nǐ qùguo <b>Chángchéng</b> ma?","Bạn đã từng đến Vạn Lý Trường Thành chưa?"],
    ["🕰️","已经","yǐjīng","đã (rồi)","我<b>已经</b>买票了。","Wǒ <b>yǐjīng</b> mǎi piào le.","Tôi đã mua vé rồi."],
    ["💡","懂","dǒng","hiểu","我不太<b>懂</b>京剧。","Wǒ bú tài <b>dǒng</b> jīngjù.","Tôi không hiểu Kinh kịch lắm."],
    ["🦆","烤鸭","kǎoyā","vịt quay","你吃过北京<b>烤鸭</b>吗？","Nǐ chīguo Běijīng <b>kǎoyā</b> ma?","Bạn đã từng ăn vịt quay Bắc Kinh chưa?"]
  ],
  talk:[
    ["秋芽，你看过京剧吗？","Qiūyá, nǐ kànguo jīngjù ma?","Thu Ngà, cậu đã từng xem Kinh kịch chưa?",0],
    ["没看过。听说京剧很有意思。","Méi kànguo. Tīngshuō jīngjù hěn yǒu yìsi.","Chưa xem bao giờ. Nghe nói Kinh kịch rất hay.",1],
    ["对，很有意思。我看过三次。","Duì, hěn yǒu yìsi. Wǒ kànguo sān cì.","Đúng, hay lắm. Mình đã xem ba lần rồi.",0],
    ["什么时候演？我也想去看看。","Shénme shíhou yǎn? Wǒ yě xiǎng qù kànkan.","Khi nào diễn? Mình cũng muốn đi xem thử.",1],
    ["这个星期六晚上七点半。我们一起去看吧。","Zhège xīngqīliù wǎnshang qī diǎn bàn. Wǒmen yìqǐ qù kàn ba.","Bảy giờ rưỡi tối thứ bảy tuần này. Chúng mình cùng đi xem nhé.",0],
    ["好啊！票贵不贵？","Hǎo a! Piào guì bu guì?","Hay quá! Vé có đắt không?",1],
    ["票已经买好了，我买了两张。","Piào yǐjīng mǎi hǎo le, wǒ mǎile liǎng zhāng.","Vé mua xong rồi, mình mua hai vé.",0],
    ["你真好！谢谢你！对了，你去过长城没有？","Nǐ zhēn hǎo! Xièxie nǐ! Duì le, nǐ qùguo Chángchéng méiyǒu?","Cậu tốt quá! Cảm ơn cậu! À này, cậu đến Vạn Lý Trường Thành chưa?",1],
    ["去过一次。你呢？","Qùguo yí cì. Nǐ ne?","Mình đến một lần rồi. Còn cậu?",0],
    ["我还没去过。","Wǒ hái méi qùguo.","Mình vẫn chưa đến bao giờ.",1],
    ["下个月我们一起去吧！","Xià ge yuè wǒmen yìqǐ qù ba!","Tháng sau chúng mình cùng đi nhé!",0],
    ["太好了！","Tài hǎo le!","Tuyệt quá!",1]
  ],
  speech:{
    t:["我第一次看京剧","Wǒ dì yī cì kàn jīngjù","Lần đầu tiên tôi xem Kinh kịch"],
    intro:["我来中国以前，没看过京剧。","Wǒ lái Zhōngguó yǐqián, méi kànguo jīngjù.","Trước khi đến Trung Quốc, tôi chưa từng xem Kinh kịch."],
    lines:[
      ["👂","<b>听说</b>京剧很<b>有意思</b>。","<b>Tīngshuō</b> jīngjù hěn <b>yǒu yìsi</b>.","Nghe nói Kinh kịch rất hay."],
      ["🎫","李明<b>已经</b>买好了两张票。","Lǐ Míng <b>yǐjīng</b> mǎi hǎo le liǎng zhāng piào.","Lý Minh đã mua sẵn hai vé."],
      ["🏛️","星期六晚上，我们去<b>剧场</b>看京剧。","Xīngqīliù wǎnshang, wǒmen qù <b>jùchǎng</b> kàn jīngjù.","Tối thứ bảy, chúng tôi đến nhà hát xem Kinh kịch."],
      ["💃","<b>演员</b>的衣服真漂亮！","<b>Yǎnyuán</b> de yīfu zhēn piàoliang!","Trang phục của diễn viên đẹp thật!"],
      ["💡","我不太<b>懂</b>，可是很喜欢。","Wǒ bú tài <b>dǒng</b>, kěshì hěn xǐhuan.","Tôi không hiểu lắm, nhưng rất thích."]
    ],
    end:["现在我看过京剧了！","Xiànzài wǒ kànguo jīngjù le!","Bây giờ tôi đã từng xem Kinh kịch rồi!"]
  },
  tips:[
    "Động từ + <span class=\"hz\">过</span> (guo, đọc nhẹ) = đã từng làm (nói về kinh nghiệm): <span class=\"hz\">我看过京剧</span>. Phủ định dùng <span class=\"hz\">没</span>, KHÔNG dùng 不, và vẫn giữ <span class=\"hz\">过</span>: <span class=\"hz\">我没看过</span>.",
    "Hỏi: <span class=\"hz\">你去过长城吗？</span> hoặc <span class=\"hz\">你去过长城没有？</span> Trả lời ngắn: <span class=\"hz\">去过</span> / <span class=\"hz\">没去过</span>; «vẫn chưa từng» = <span class=\"hz\">还没……过</span>.",
    "Số lần đứng SAU động từ + <span class=\"hz\">过</span>: <span class=\"hz\">看过一次</span>, <span class=\"hz\">去过两次</span> (không nói 一次看过). <span class=\"hz\">一次</span> đọc yí cì.",
    "<span class=\"hz\">过</span> khác <span class=\"hz\">了</span>: <span class=\"hz\">我去了长城</span> = tôi đã đi Trường Thành (một việc cụ thể đã xong); <span class=\"hz\">我去过长城</span> = tôi từng đến Trường Thành (có kinh nghiệm này).",
    "<span class=\"hz\">听说</span> đứng đầu câu = nghe nói…: <span class=\"hz\">听说京剧很有意思</span>. <span class=\"hz\">有意思</span> = hay, thú vị; ngược lại là <span class=\"hz\">没意思</span> = chán.",
    "Phát âm: <span class=\"hz\">京剧</span> jīngjù — «j» gần «ch» tiếng Việt nhưng môi dẹt; jù là ü chu tròn môi. <span class=\"hz\">次</span> cì: «c» bật hơi mạnh như «ts»."
  ],
  home:[
    "Viết 5 câu về những nơi đã từng đến và chưa đến: <span class=\"hz\">我去过河内</span>, <span class=\"hz\">我没去过北京</span>.",
    "Hỏi người nhà <span class=\"hz\">你吃过北京烤鸭吗？</span> và tập trả lời có số lần: <span class=\"hz\">吃过一次</span>.",
    "Xem một đoạn Kinh kịch trên mạng, rồi kể lại: <span class=\"hz\">我看过京剧了，很有意思</span>."
  ]
};

window.ZHV.l17 = {
  n:"Bài 17", zh:"去动物园", py:"Qù dòngwùyuán", vi:"Đi sở thú, hẹn gặp", ic:"🐼",
  review:"Ôn Bài 16: <span class=\"hz\">你看过京剧吗？</span>",
  keys:[
    ["明天你有空吗？","Míngtiān nǐ yǒu kòng ma?","Ngày mai bạn có rảnh không?"],
    ["我们去动物园吧。","Wǒmen qù dòngwùyuán ba.","Chúng mình đi sở thú nhé."],
    ["我们怎么去？","Wǒmen zěnme qù?","Chúng mình đi bằng gì?"],
    ["骑自行车去吧。","Qí zìxíngchē qù ba.","Đi xe đạp nhé."],
    ["我们几点见面？","Wǒmen jǐ diǎn jiàn miàn?","Mấy giờ chúng mình gặp nhau?"],
    ["在哪儿见面？","Zài nǎr jiàn miàn?","Gặp nhau ở đâu?"],
    ["八点半在学校门口见。","Bā diǎn bàn zài xuéxiào ménkǒu jiàn.","Tám giờ rưỡi gặp ở cổng trường."],
    ["不见不散！","Bú jiàn bú sàn!","Không gặp không về!"]
  ],
  w:[
    ["🦁","动物园","dòngwùyuán","sở thú, vườn bách thú","我们去<b>动物园</b>吧。","Wǒmen qù <b>dòngwùyuán</b> ba.","Chúng mình đi sở thú nhé."],
    ["🐼","熊猫","xióngmāo","gấu trúc","我想看大<b>熊猫</b>。","Wǒ xiǎng kàn dà <b>xióngmāo</b>.","Tôi muốn xem gấu trúc."],
    ["🛋️","有空","yǒu kòng","rảnh, có thời gian","你明天<b>有空</b>吗？","Nǐ míngtiān <b>yǒu kòng</b> ma?","Ngày mai bạn có rảnh không?"],
    ["👋","见面","jiàn miàn","gặp mặt, gặp nhau","我们几点<b>见面</b>？","Wǒmen jǐ diǎn <b>jiàn miàn</b>?","Mấy giờ chúng mình gặp nhau?"],
    ["🚪","门口","ménkǒu","cổng, cửa ra vào","在学校<b>门口</b>见。","Zài xuéxiào <b>ménkǒu</b> jiàn.","Gặp ở cổng trường."],
    ["🚴","骑","qí","đi (xe đạp, xe máy), cưỡi","他<b>骑</b>车去上班。","Tā <b>qí</b> chē qù shàngbān.","Anh ấy đạp xe đi làm."],
    ["🚲","自行车","zìxíngchē","xe đạp","这是我的<b>自行车</b>。","Zhè shì wǒ de <b>zìxíngchē</b>.","Đây là xe đạp của tôi."],
    ["❓","怎么","zěnme","thế nào, bằng cách nào","你<b>怎么</b>去？","Nǐ <b>zěnme</b> qù?","Bạn đi bằng gì?"],
    ["☝️","一定","yídìng","nhất định","我<b>一定</b>去！","Wǒ <b>yídìng</b> qù!","Tôi nhất định đi!"],
    ["⏰","迟到","chídào","đến muộn","对不起，我<b>迟到</b>了。","Duìbuqǐ, wǒ <b>chídào</b> le.","Xin lỗi, tôi đến muộn."],
    ["🌅","早","zǎo","sớm","我们<b>早</b>点儿去吧。","Wǒmen <b>zǎo</b> diǎnr qù ba.","Chúng mình đi sớm một chút nhé."],
    ["🤞","不见不散","bú jiàn bú sàn","không gặp không về","九点见，<b>不见不散</b>！","Jiǔ diǎn jiàn, <b>bú jiàn bú sàn</b>!","Chín giờ gặp nhé, không gặp không về!"]
  ],
  talk:[
    ["秋芽，明天你有空吗？","Qiūyá, míngtiān nǐ yǒu kòng ma?","Thu Ngà, ngày mai cậu có rảnh không?",0],
    ["有空。有什么事？","Yǒu kòng. Yǒu shénme shì?","Rảnh. Có chuyện gì thế?",1],
    ["我们去动物园吧，看大熊猫。","Wǒmen qù dòngwùyuán ba, kàn dà xióngmāo.","Chúng mình đi sở thú nhé, xem gấu trúc.",0],
    ["太好了！我还没看过大熊猫。我们怎么去？","Tài hǎo le! Wǒ hái méi kànguo dà xióngmāo. Wǒmen zěnme qù?","Tuyệt quá! Mình chưa từng xem gấu trúc. Chúng mình đi bằng gì?",1],
    ["骑自行车去吧，不太远。","Qí zìxíngchē qù ba, bú tài yuǎn.","Đi xe đạp nhé, không xa lắm.",0],
    ["好。我们几点见面？","Hǎo. Wǒmen jǐ diǎn jiàn miàn?","Được. Mấy giờ chúng mình gặp nhau?",1],
    ["九点，怎么样？","Jiǔ diǎn, zěnmeyàng?","Chín giờ, được không?",0],
    ["有点儿晚。我们早点儿去吧，八点半，好吗？","Yǒudiǎnr wǎn. Wǒmen zǎo diǎnr qù ba, bā diǎn bàn, hǎo ma?","Hơi muộn. Mình đi sớm chút đi, tám giờ rưỡi nhé?",1],
    ["好。在哪儿见面？","Hǎo. Zài nǎr jiàn miàn?","Được. Gặp nhau ở đâu?",0],
    ["在学校门口见吧。","Zài xuéxiào ménkǒu jiàn ba.","Gặp ở cổng trường nhé.",1],
    ["好，八点半在学校门口见。不见不散！","Hǎo, bā diǎn bàn zài xuéxiào ménkǒu jiàn. Bú jiàn bú sàn!","Được, tám giờ rưỡi gặp ở cổng trường. Không gặp không về!",0],
    ["不见不散！","Bú jiàn bú sàn!","Không gặp không về!",1]
  ],
  speech:{
    t:["我们去动物园","Wǒmen qù dòngwùyuán","Chúng tôi đi sở thú"],
    intro:["星期六我和张丽去动物园。","Xīngqīliù wǒ hé Zhāng Lì qù dòngwùyuán.","Thứ bảy tôi và Trương Lệ đi sở thú."],
    lines:[
      ["🛋️","那天我们都<b>有空</b>。","Nà tiān wǒmen dōu <b>yǒu kòng</b>.","Hôm đó chúng tôi đều rảnh."],
      ["🚪","我们八点半在学校<b>门口</b>见面。","Wǒmen bā diǎn bàn zài xuéxiào <b>ménkǒu</b> jiàn miàn.","Chúng tôi gặp nhau lúc tám giờ rưỡi ở cổng trường."],
      ["🚲","我们<b>骑自行车</b>去。","Wǒmen <b>qí zìxíngchē</b> qù.","Chúng tôi đi xe đạp."],
      ["🐼","大<b>熊猫</b>真可爱！","Dà <b>xióngmāo</b> zhēn kě'ài!","Gấu trúc đáng yêu thật!"],
      ["🦁","我们还看了<b>狮子</b>和<b>老虎</b>。","Wǒmen hái kànle <b>shīzi</b> hé <b>lǎohǔ</b>.","Chúng tôi còn xem sư tử và hổ."]
    ],
    end:["动物园真好玩儿！","Dòngwùyuán zhēn hǎowánr!","Sở thú vui thật!"]
  },
  tips:[
    "Rủ rê: câu + <span class=\"hz\">吧</span> = …nhé: <span class=\"hz\">我们去动物园吧</span>. Đồng ý: <span class=\"hz\">好啊</span>, <span class=\"hz\">好的</span>, <span class=\"hz\">没问题</span>.",
    "Khi hẹn, thứ tự là thời gian → nơi chốn → động từ: <span class=\"hz\">八点半在学校门口见</span>. Tiếng Việt thường ngược lại: «gặp ở cổng trường lúc tám giờ rưỡi».",
    "<span class=\"hz\">怎么去？</span> = đi bằng cách nào? Trả lời: <span class=\"hz\">坐公共汽车去</span>, <span class=\"hz\">骑自行车去</span>, <span class=\"hz\">走路去</span> — phương tiện đứng trước <span class=\"hz\">去</span>.",
    "<span class=\"hz\">见面</span> đã chứa tân ngữ <span class=\"hz\">面</span>, nên nói <span class=\"hz\">跟你见面</span>, KHÔNG nói 见面你. <span class=\"hz\">不见不散</span> là câu chốt hẹn rất thân thiện; <span class=\"hz\">不</span> đọc bú vì đứng trước thanh 4.",
    "<span class=\"hz\">有空</span> (yǒu kòng) = rảnh; <span class=\"hz\">空</span> ở đây đọc kòng (thanh 4), khác <span class=\"hz\">空气</span> kōngqì (không khí).",
    "Phát âm: <span class=\"hz\">熊猫</span> xióngmāo — xióng bắt đầu môi dẹt rồi tròn lại; <span class=\"hz\">骑</span> qí: «q» bật hơi mạnh. <span class=\"hz\">一定</span> đọc yídìng."
  ],
  home:[
    "Nhắn tin hẹn bạn bè bằng tiếng Trung: <span class=\"hz\">明天你有空吗？我们……吧。</span>",
    "Đọc to các câu hẹn với giờ và nơi khác nhau: <span class=\"hz\">七点在门口见</span>, <span class=\"hz\">十点半在商店门口见</span>.",
    "Xem tranh ảnh về sở thú, gọi tên con vật bằng tiếng Trung: <span class=\"hz\">熊猫</span>, <span class=\"hz\">老虎</span>, <span class=\"hz\">狮子</span>."
  ]
};

window.ZHV.l18 = {
  n:"Bài 18", zh:"路上辛苦了", py:"Lùshang xīnkǔ le", vi:"Đón bạn ở sân bay", ic:"✈️",
  review:"Ôn Bài 17: <span class=\"hz\">八点半在学校门口见。</span>",
  keys:[
    ["我来机场接你。","Wǒ lái jīchǎng jiē nǐ.","Tôi đến sân bay đón bạn."],
    ["路上辛苦了！","Lùshang xīnkǔ le!","Đi đường vất vả rồi!"],
    ["谢谢你来接我。","Xièxie nǐ lái jiē wǒ.","Cảm ơn bạn đã đến đón tôi."],
    ["飞机晚点了吗？","Fēijī wǎndiǎn le ma?","Máy bay có trễ giờ không?"],
    ["飞机晚点了半个小时。","Fēijī wǎndiǎnle bàn ge xiǎoshí.","Máy bay trễ nửa tiếng."],
    ["一点儿也不累。","Yìdiǎnr yě bú lèi.","Không mệt chút nào."],
    ["行李多吗？我来拿。","Xíngli duō ma? Wǒ lái ná.","Hành lý có nhiều không? Để tôi xách."],
    ["我们坐出租车回去吧。","Wǒmen zuò chūzūchē huíqu ba.","Chúng mình đi tắc-xi về nhé."]
  ],
  w:[
    ["🛫","机场","jīchǎng","sân bay","我去<b>机场</b>接朋友。","Wǒ qù <b>jīchǎng</b> jiē péngyou.","Tôi ra sân bay đón bạn."],
    ["🤗","接","jiē","đón","谢谢你来<b>接</b>我。","Xièxie nǐ lái <b>jiē</b> wǒ.","Cảm ơn bạn đã đến đón tôi."],
    ["😓","辛苦","xīnkǔ","vất vả","路上<b>辛苦</b>了！","Lùshang <b>xīnkǔ</b> le!","Đi đường vất vả rồi!"],
    ["😩","累","lèi","mệt","你<b>累</b>不累？","Nǐ <b>lèi</b> bu lèi?","Bạn có mệt không?"],
    ["✈️","飞机","fēijī","máy bay","<b>飞机</b>几点到？","<b>Fēijī</b> jǐ diǎn dào?","Máy bay mấy giờ đến?"],
    ["⏱️","晚点","wǎndiǎn","trễ giờ, chậm chuyến","飞机<b>晚点</b>了。","Fēijī <b>wǎndiǎn</b> le.","Máy bay bị trễ giờ."],
    ["⌛","小时","xiǎoshí","tiếng (đồng hồ)","我等了一个<b>小时</b>。","Wǒ děngle yí ge <b>xiǎoshí</b>.","Tôi đã đợi một tiếng."],
    ["🧳","行李","xíngli","hành lý","你的<b>行李</b>多吗？","Nǐ de <b>xíngli</b> duō ma?","Hành lý của bạn có nhiều không?"],
    ["✋","拿","ná","cầm, xách","我来<b>拿</b>吧。","Wǒ lái <b>ná</b> ba.","Để tôi xách cho."],
    ["🚕","出租车","chūzūchē","xe tắc-xi","我们坐<b>出租车</b>吧。","Wǒmen zuò <b>chūzūchē</b> ba.","Chúng mình đi tắc-xi nhé."],
    ["📍","到","dào","đến (nơi)","飞机<b>到</b>了！","Fēijī <b>dào</b> le!","Máy bay đến rồi!"],
    ["👍","顺利","shùnlì","thuận lợi, suôn sẻ","路上<b>顺利</b>吗？","Lùshang <b>shùnlì</b> ma?","Đi đường có suôn sẻ không?"]
  ],
  talk:[
    ["张丽！我在这儿！","Zhāng Lì! Wǒ zài zhèr!","Trương Lệ! Mình ở đây!",1],
    ["秋芽！你来了！","Qiūyá! Nǐ lái le!","Thu Ngà! Cậu đến rồi!",0],
    ["我来机场接你。路上辛苦了！","Wǒ lái jīchǎng jiē nǐ. Lùshang xīnkǔ le!","Mình ra sân bay đón cậu. Đi đường vất vả rồi!",1],
    ["不辛苦。谢谢你来接我。","Bù xīnkǔ. Xièxie nǐ lái jiē wǒ.","Không vất vả đâu. Cảm ơn cậu đã đến đón mình.",0],
    ["不客气。飞机晚点了吗？","Bú kèqi. Fēijī wǎndiǎn le ma?","Không có gì. Máy bay có trễ giờ không?",1],
    ["晚点了半个小时。你等了很长时间吧？","Wǎndiǎnle bàn ge xiǎoshí. Nǐ děngle hěn cháng shíjiān ba?","Trễ nửa tiếng. Cậu đợi lâu lắm phải không?",0],
    ["没有，我也刚到。累不累？","Méiyǒu, wǒ yě gāng dào. Lèi bu lèi?","Không đâu, mình cũng vừa mới đến. Cậu có mệt không?",1],
    ["一点儿也不累。","Yìdiǎnr yě bú lèi.","Không mệt chút nào.",0],
    ["行李多吗？我来拿。","Xíngli duō ma? Wǒ lái ná.","Hành lý có nhiều không? Để mình xách.",1],
    ["不多，就一个箱子。谢谢！","Bù duō, jiù yí ge xiāngzi. Xièxie!","Không nhiều, chỉ một cái va li thôi. Cảm ơn nhé!",0],
    ["我们坐出租车回去吧。","Wǒmen zuò chūzūchē huíqu ba.","Chúng mình đi tắc-xi về nhé.",1],
    ["好，走吧！","Hǎo, zǒu ba!","Được, đi thôi!",0]
  ],
  speech:{
    t:["去机场接朋友","Qù jīchǎng jiē péngyou","Ra sân bay đón bạn"],
    intro:["今天张丽从上海回来。","Jīntiān Zhāng Lì cóng Shànghǎi huílai.","Hôm nay Trương Lệ từ Thượng Hải trở về."],
    lines:[
      ["🛫","我去<b>机场</b>接她。","Wǒ qù <b>jīchǎng</b> jiē tā.","Tôi ra sân bay đón cô ấy."],
      ["⏱️","<b>飞机</b>晚点了半个<b>小时</b>。","<b>Fēijī</b> wǎndiǎnle bàn ge <b>xiǎoshí</b>.","Máy bay trễ nửa tiếng."],
      ["😓","我对她说：“路上<b>辛苦</b>了！”","Wǒ duì tā shuō: “Lùshang <b>xīnkǔ</b> le!”","Tôi nói với cô ấy: “Đi đường vất vả rồi!”"],
      ["🧳","她的<b>行李</b>不多，我帮她<b>拿</b>。","Tā de <b>xíngli</b> bù duō, wǒ bāng tā <b>ná</b>.","Hành lý của cô ấy không nhiều, tôi xách giúp."],
      ["🚕","我们坐<b>出租车</b>回家。","Wǒmen zuò <b>chūzūchē</b> huí jiā.","Chúng tôi đi tắc-xi về nhà."]
    ],
    end:["见到好朋友，我真高兴！","Jiàndào hǎo péngyou, wǒ zhēn gāoxìng!","Gặp được bạn thân, tôi vui thật!"]
  },
  tips:[
    "<span class=\"hz\">路上辛苦了！</span> là câu chào quen thuộc khi đón người đi xa về. Đáp lại khiêm tốn: <span class=\"hz\">不辛苦</span> hoặc <span class=\"hz\">还好</span>, rồi cảm ơn: <span class=\"hz\">谢谢你来接我</span>.",
    "<span class=\"hz\">了</span> sau động từ cho biết việc đã xảy ra: <span class=\"hz\">飞机晚点了</span>. Khoảng thời gian đứng SAU động từ + <span class=\"hz\">了</span>: <span class=\"hz\">晚点了半个小时</span>, <span class=\"hz\">等了一个小时</span>.",
    "<span class=\"hz\">一点儿也不……</span> = không… chút nào: <span class=\"hz\">一点儿也不累</span>. Chú ý <span class=\"hz\">不</span> đọc bú trước <span class=\"hz\">累</span> (thanh 4).",
    "<span class=\"hz\">我来……</span> = để tôi làm: <span class=\"hz\">我来拿</span> (để tôi xách). <span class=\"hz\">来</span> ở đây không có nghĩa «đến», mà là xung phong làm việc gì đó.",
    "<span class=\"hz\">小时</span> (tiếng đồng hồ, chỉ khoảng thời gian) khác <span class=\"hz\">点</span> (giờ trên mặt đồng hồ): <span class=\"hz\">三点</span> = ba giờ; <span class=\"hz\">三个小时</span> = ba tiếng. Nửa tiếng: <span class=\"hz\">半个小时</span>.",
    "Phát âm: <span class=\"hz\">辛苦</span> xīnkǔ — xīn cao và bằng, kǔ thanh 3 hạ thấp. <span class=\"hz\">出租车</span> chūzūchē: chū và chē cong lưỡi, zū lưỡi thẳng."
  ],
  home:[
    "Lần tới đón ai ở bến xe, sân bay, thử chào bằng tiếng Trung: <span class=\"hz\">路上辛苦了！</span>",
    "Nói thời gian chờ đợi trong ngày: <span class=\"hz\">我等了十分钟</span>, <span class=\"hz\">我坐了两个小时的车</span>.",
    "Đóng vai với người nhà: một người vừa xuống máy bay, một người ra đón, dùng hết 8 câu mẫu."
  ]
};

window.ZHV.l19 = {
  n:"Bài 19", zh:"欢迎你", py:"Huānyíng nǐ", vi:"Đến nhà bạn chơi", ic:"🏠",
  review:"Ôn Bài 18: <span class=\"hz\">路上辛苦了！</span>",
  keys:[
    ["欢迎你！快请进！","Huānyíng nǐ! Kuài qǐng jìn!","Chào mừng bạn! Mời vào đi!"],
    ["打扰你们了。","Dǎrǎo nǐmen le.","Làm phiền cả nhà rồi."],
    ["你家真漂亮！","Nǐ jiā zhēn piàoliang!","Nhà bạn đẹp thật!"],
    ["你喝茶还是喝咖啡？","Nǐ hē chá háishi hē kāfēi?","Bạn uống trà hay cà phê?"],
    ["我喝茶吧，谢谢。","Wǒ hē chá ba, xièxie.","Tôi uống trà nhé, cảm ơn."],
    ["时间不早了，我该走了。","Shíjiān bù zǎo le, wǒ gāi zǒu le.","Muộn rồi, tôi phải về đây."],
    ["欢迎你常来玩儿。","Huānyíng nǐ cháng lái wánr.","Mong bạn thường đến chơi."],
    ["慢走，再见！","Màn zǒu, zàijiàn!","Đi thong thả nhé, tạm biệt!"]
  ],
  w:[
    ["🎉","欢迎","huānyíng","chào mừng, hoan nghênh","<b>欢迎</b>你来我家！","<b>Huānyíng</b> nǐ lái wǒ jiā!","Chào mừng bạn đến nhà tôi!"],
    ["🚪","进","jìn","vào","快请<b>进</b>！","Kuài qǐng <b>jìn</b>!","Mời vào đi!"],
    ["🍵","茶","chá","trà","请喝<b>茶</b>。","Qǐng hē <b>chá</b>.","Mời uống trà."],
    ["☕","咖啡","kāfēi","cà phê","我不喝<b>咖啡</b>。","Wǒ bù hē <b>kāfēi</b>.","Tôi không uống cà phê."],
    ["↔️","还是","háishi","hay là (trong câu hỏi)","你喝茶<b>还是</b>喝咖啡？","Nǐ hē chá <b>háishi</b> hē kāfēi?","Bạn uống trà hay cà phê?"],
    ["🙇","打扰","dǎrǎo","làm phiền","<b>打扰</b>您了。","<b>Dǎrǎo</b> nín le.","Làm phiền bác rồi."],
    ["🙏","客气","kèqi","khách sáo","您太<b>客气</b>了！","Nín tài <b>kèqi</b> le!","Bác khách sáo quá!"],
    ["⌚","该","gāi","nên, đến lúc phải","我<b>该</b>走了。","Wǒ <b>gāi</b> zǒu le.","Tôi phải về rồi."],
    ["🔁","常","cháng","thường, hay","欢迎你<b>常</b>来。","Huānyíng nǐ <b>cháng</b> lái.","Mong bạn thường đến."],
    ["🎈","玩儿","wánr","chơi","有空来<b>玩儿</b>吧！","Yǒu kòng lái <b>wánr</b> ba!","Khi nào rảnh thì đến chơi nhé!"],
    ["👨","叔叔","shūshu","chú (gọi bố của bạn)","<b>叔叔</b>好！","<b>Shūshu</b> hǎo!","Cháu chào chú ạ!"],
    ["👩","阿姨","āyí","cô, dì (gọi mẹ của bạn)","<b>阿姨</b>，您做的菜真好吃！","<b>Āyí</b>, nín zuò de cài zhēn hǎochī!","Cô ơi, món cô nấu ngon quá!"]
  ],
  talk:[
    ["秋芽，欢迎你！快请进！这是我爸爸妈妈。","Qiūyá, huānyíng nǐ! Kuài qǐng jìn! Zhè shì wǒ bàba māma.","Thu Ngà, chào mừng cậu! Mời vào đi! Đây là bố mẹ mình.",0],
    ["叔叔好！阿姨好！打扰你们了。","Shūshu hǎo! Āyí hǎo! Dǎrǎo nǐmen le.","Cháu chào chú, chào cô ạ! Cháu làm phiền cả nhà rồi.",1],
    ["不打扰。快请坐！","Bù dǎrǎo. Kuài qǐng zuò!","Không phiền đâu. Cháu ngồi đi!",0],
    ["阿姨，您家真漂亮！","Āyí, nín jiā zhēn piàoliang!","Cô ơi, nhà cô đẹp quá!",1],
    ["秋芽，你喝茶还是喝咖啡？","Qiūyá, nǐ hē chá háishi hē kāfēi?","Thu Ngà, cậu uống trà hay cà phê?",0],
    ["我喝茶吧，谢谢。","Wǒ hē chá ba, xièxie.","Mình uống trà nhé, cảm ơn.",1],
    ["吃点儿水果吧，这些橘子很甜。","Chī diǎnr shuǐguǒ ba, zhèxiē júzi hěn tián.","Cháu ăn chút hoa quả đi, chỗ quýt này ngọt lắm.",0],
    ["谢谢阿姨，您太客气了。","Xièxie āyí, nín tài kèqi le.","Cháu cảm ơn cô, cô khách sáo quá ạ.",1],
    ["秋芽，在我家吃晚饭吧！","Qiūyá, zài wǒ jiā chī wǎnfàn ba!","Thu Ngà, ở lại nhà mình ăn cơm tối nhé!",0],
    ["不了，谢谢。时间不早了，我该走了。","Bù le, xièxie. Shíjiān bù zǎo le, wǒ gāi zǒu le.","Thôi, cảm ơn cậu. Muộn rồi, mình phải về đây.",1],
    ["好吧。欢迎你常来玩儿！慢走！","Hǎo ba. Huānyíng nǐ cháng lái wánr! Màn zǒu!","Thôi được. Cháu nhớ thường đến chơi nhé! Đi thong thả!",0],
    ["好，叔叔阿姨再见！","Hǎo, shūshu āyí zàijiàn!","Vâng, cháu chào chú, chào cô ạ!",1]
  ],
  speech:{
    t:["去朋友家做客","Qù péngyou jiā zuòkè","Đến nhà bạn chơi"],
    intro:["星期天我去李明家做客。","Xīngqītiān wǒ qù Lǐ Míng jiā zuòkè.","Chủ nhật tôi đến nhà Lý Minh chơi."],
    lines:[
      ["🎉","李明说：“<b>欢迎</b>你！快请<b>进</b>！”","Lǐ Míng shuō: “<b>Huānyíng</b> nǐ! Kuài qǐng <b>jìn</b>!”","Lý Minh nói: “Chào mừng cậu! Mời vào đi!”"],
      ["👩","我说：“<b>叔叔</b>好！<b>阿姨</b>好！”","Wǒ shuō: “<b>Shūshu</b> hǎo! <b>Āyí</b> hǎo!”","Tôi nói: “Cháu chào chú! Cháu chào cô!”"],
      ["🍵","我喝了一杯<b>茶</b>，吃了一些水果。","Wǒ hēle yì bēi <b>chá</b>, chīle yìxiē shuǐguǒ.","Tôi uống một chén trà, ăn một ít hoa quả."],
      ["😊","叔叔阿姨都很<b>热情</b>。","Shūshu āyí dōu hěn <b>rèqíng</b>.","Chú và cô đều rất nhiệt tình."],
      ["⌚","晚上六点，我<b>该</b>走了。","Wǎnshang liù diǎn, wǒ <b>gāi</b> zǒu le.","Sáu giờ tối, tôi phải về."]
    ],
    end:["阿姨说：“欢迎你常来玩儿！”","Āyí shuō: “Huānyíng nǐ cháng lái wánr!”","Cô nói: “Cháu nhớ thường đến chơi nhé!”"]
  },
  tips:[
    "Đến nhà người Trung Quốc, chào bố mẹ bạn là <span class=\"hz\">叔叔</span> (chú) và <span class=\"hz\">阿姨</span> (cô): <span class=\"hz\">叔叔好！阿姨好！</span> — giống cách gọi «hai bác», «cô chú» của người Việt.",
    "Câu hỏi lựa chọn dùng <span class=\"hz\">还是</span>: <span class=\"hz\">你喝茶还是喝咖啡？</span> KHÔNG thêm 吗 ở cuối. Trả lời bằng cách chọn một: <span class=\"hz\">我喝茶</span>.",
    "<span class=\"hz\">打扰您了</span> / <span class=\"hz\">打扰你们了</span> = làm phiền rồi, nói khi đến hoặc khi về. Chủ nhà đáp: <span class=\"hz\">不打扰</span>.",
    "<span class=\"hz\">该……了</span> = đến lúc phải…: <span class=\"hz\">我该走了</span>. <span class=\"hz\">时间不早了</span> (muộn rồi) là câu mở đầu lịch sự để xin về; từ chối lời mời ở lại: <span class=\"hz\">不了，谢谢</span>.",
    "Chủ nhà tiễn khách: <span class=\"hz\">慢走</span> (đi thong thả) và <span class=\"hz\">欢迎你常来玩儿</span>. <span class=\"hz\">玩儿</span> đọc wánr, cuốn lưỡi ở cuối kiểu giọng Bắc Kinh.",
    "Phát âm: <span class=\"hz\">茶</span> chá (cong lưỡi, bật hơi) khác <span class=\"hz\">家</span> jiā; <span class=\"hz\">咖啡</span> kāfēi: hai thanh 1 đều cao và bằng; <span class=\"hz\">打扰</span> dǎrǎo: hai thanh 3 liền nhau, chữ đầu đọc lên giọng như thanh 2."
  ],
  home:[
    "Khi có khách đến nhà, thử chào bằng tiếng Trung: <span class=\"hz\">欢迎！快请进！请坐！</span>",
    "Hỏi người nhà bằng câu <span class=\"hz\">还是</span>: <span class=\"hz\">你吃米饭还是吃面条？</span>, <span class=\"hz\">你喝茶还是喝水？</span>",
    "Tập trọn đoạn xin về: <span class=\"hz\">时间不早了，我该走了。打扰你们了！</span> và câu tiễn khách <span class=\"hz\">慢走！</span>"
  ]
};

window.ZHV.l20 = {
  n:"Bài 20", zh:"干杯！", py:"Gānbēi!", vi:"Bữa tiệc, nâng ly", ic:"🥂",
  review:"Ôn Bài 19: <span class=\"hz\">你喝茶还是喝咖啡？</span>",
  keys:[
    ["大家多吃点儿！","Dàjiā duō chī diǎnr!","Mọi người ăn nhiều vào nhé!"],
    ["你尝尝这个菜。","Nǐ chángchang zhège cài.","Bạn nếm thử món này đi."],
    ["这个菜真好吃！","Zhège cài zhēn hǎochī!","Món này ngon thật!"],
    ["我不会喝酒，我喝果汁吧。","Wǒ bú huì hē jiǔ, wǒ hē guǒzhī ba.","Tôi không biết uống rượu, tôi uống nước hoa quả nhé."],
    ["来，我们干杯！","Lái, wǒmen gānbēi!","Nào, chúng ta cạn ly!"],
    ["为我们的友谊干杯！","Wèi wǒmen de yǒuyì gānbēi!","Vì tình bạn của chúng ta, cạn ly!"],
    ["祝你身体健康！","Zhù nǐ shēntǐ jiànkāng!","Chúc bạn mạnh khỏe!"],
    ["我吃饱了，谢谢！","Wǒ chībǎo le, xièxie!","Tôi no rồi, cảm ơn!"]
  ],
  w:[
    ["🥂","干杯","gānbēi","cạn ly","来，<b>干杯</b>！","Lái, <b>gānbēi</b>!","Nào, cạn ly!"],
    ["💞","为","wèi","vì","<b>为</b>我们的友谊干杯！","<b>Wèi</b> wǒmen de yǒuyì gānbēi!","Vì tình bạn của chúng ta, cạn ly!"],
    ["🤝","友谊","yǒuyì","tình bạn, tình hữu nghị","为<b>友谊</b>干杯！","Wèi <b>yǒuyì</b> gānbēi!","Vì tình bạn, cạn ly!"],
    ["🎊","祝","zhù","chúc","<b>祝</b>你生日快乐！","<b>Zhù</b> nǐ shēngrì kuàilè!","Chúc bạn sinh nhật vui vẻ!"],
    ["💪","健康","jiànkāng","khỏe mạnh","祝您身体<b>健康</b>！","Zhù nín shēntǐ <b>jiànkāng</b>!","Chúc bác mạnh khỏe!"],
    ["🍶","酒","jiǔ","rượu","我不喝<b>酒</b>。","Wǒ bù hē <b>jiǔ</b>.","Tôi không uống rượu."],
    ["🧃","果汁","guǒzhī","nước hoa quả","我要一杯<b>果汁</b>。","Wǒ yào yì bēi <b>guǒzhī</b>.","Tôi muốn một cốc nước hoa quả."],
    ["🎓","会","huì","biết (làm gì, nhờ học)","你<b>会</b>做中国菜吗？","Nǐ <b>huì</b> zuò Zhōngguó cài ma?","Bạn có biết nấu món Trung Quốc không?"],
    ["🍲","菜","cài","món ăn","这个<b>菜</b>真好吃！","Zhège <b>cài</b> zhēn hǎochī!","Món này ngon thật!"],
    ["🥢","筷子","kuàizi","đôi đũa","我会用<b>筷子</b>。","Wǒ huì yòng <b>kuàizi</b>.","Tôi biết dùng đũa."],
    ["😋","饱","bǎo","no","我吃<b>饱</b>了。","Wǒ chī<b>bǎo</b> le.","Tôi ăn no rồi."],
    ["🥛","杯","bēi","cốc, ly","再来一<b>杯</b>！","Zài lái yì <b>bēi</b>!","Thêm một ly nữa!"]
  ],
  talk:[
    ["菜来了！大家多吃点儿！","Cài lái le! Dàjiā duō chī diǎnr!","Món lên rồi! Mọi người ăn nhiều vào nhé!",0],
    ["谢谢！这个菜真好吃！","Xièxie! Zhège cài zhēn hǎochī!","Cảm ơn! Món này ngon thật!",1],
    ["秋芽，你尝尝这个菜，这是北京烤鸭。","Qiūyá, nǐ chángchang zhège cài, zhè shì Běijīng kǎoyā.","Thu Ngà, cậu nếm thử món này đi, đây là vịt quay Bắc Kinh.",0],
    ["我第一次吃烤鸭，真香！","Wǒ dì yī cì chī kǎoyā, zhēn xiāng!","Lần đầu tiên mình ăn vịt quay, thơm thật!",1],
    ["秋芽，你会用筷子吗？","Qiūyá, nǐ huì yòng kuàizi ma?","Thu Ngà, cậu biết dùng đũa không?",0],
    ["会，在越南我们也用筷子。","Huì, zài Yuènán wǒmen yě yòng kuàizi.","Biết chứ, ở Việt Nam chúng mình cũng dùng đũa.",1],
    ["来，喝一杯酒吧！","Lái, hē yì bēi jiǔ ba!","Nào, uống một ly rượu nhé!",0],
    ["我不会喝酒，我喝果汁吧。","Wǒ bú huì hē jiǔ, wǒ hē guǒzhī ba.","Mình không biết uống rượu, mình uống nước hoa quả nhé.",1],
    ["好。来，我们干杯！为我们的友谊干杯！","Hǎo. Lái, wǒmen gānbēi! Wèi wǒmen de yǒuyì gānbēi!","Được. Nào, chúng ta cạn ly! Vì tình bạn của chúng ta, cạn ly!",0],
    ["干杯！祝王老师身体健康！","Gānbēi! Zhù Wáng lǎoshī shēntǐ jiànkāng!","Cạn ly! Chúc cô Vương mạnh khỏe!",1],
    ["谢谢！秋芽，再多吃点儿！","Xièxie! Qiūyá, zài duō chī diǎnr!","Cảm ơn em! Thu Ngà, ăn thêm nữa đi!",0],
    ["我吃饱了，谢谢老师！","Wǒ chībǎo le, xièxie lǎoshī!","Em no rồi, em cảm ơn cô!",1]
  ],
  speech:{
    t:["朋友的聚会","Péngyou de jùhuì","Buổi họp mặt bạn bè"],
    intro:["昨天晚上我和朋友们一起吃饭。","Zuótiān wǎnshang wǒ hé péngyoumen yìqǐ chī fàn.","Tối qua tôi ăn cơm cùng các bạn."],
    lines:[
      ["🍲","<b>菜</b>很多，都很好吃。","<b>Cài</b> hěn duō, dōu hěn hǎochī.","Có rất nhiều món, món nào cũng ngon."],
      ["🥢","在越南我们也用<b>筷子</b>。","Zài Yuènán wǒmen yě yòng <b>kuàizi</b>.","Ở Việt Nam chúng tôi cũng dùng đũa."],
      ["🧃","我不会喝<b>酒</b>，我喝<b>果汁</b>。","Wǒ bú huì hē <b>jiǔ</b>, wǒ hē <b>guǒzhī</b>.","Tôi không biết uống rượu, tôi uống nước hoa quả."],
      ["🥂","我们一起说：“为<b>友谊</b>干杯！”","Wǒmen yìqǐ shuō: “Wèi <b>yǒuyì</b> gānbēi!”","Chúng tôi cùng nói: “Vì tình bạn, cạn ly!”"],
      ["😋","我吃了很多，吃<b>饱</b>了。","Wǒ chīle hěn duō, chī<b>bǎo</b> le.","Tôi ăn rất nhiều, no rồi."]
    ],
    end:["那天晚上我们都很开心！","Nà tiān wǎnshang wǒmen dōu hěn kāixīn!","Tối hôm đó chúng tôi đều rất vui!"]
  },
  tips:[
    "<span class=\"hz\">为……干杯</span> = vì… cạn ly: <span class=\"hz\">为我们的友谊干杯！</span>, <span class=\"hz\">为健康干杯！</span> <span class=\"hz\">为</span> ở đây đọc wèi (thanh 4).",
    "<span class=\"hz\">祝</span> + người + lời chúc: <span class=\"hz\">祝你身体健康</span>, <span class=\"hz\">祝你生日快乐</span>. <span class=\"hz\">祝</span> hướng tới người được chúc, còn <span class=\"hz\">为</span> nêu lý do nâng ly.",
    "<span class=\"hz\">会</span> = biết làm (phải học mới biết): <span class=\"hz\">我会用筷子</span>. <span class=\"hz\">我不会喝酒</span> là cách từ chối rượu rất lịch sự trên bàn tiệc; <span class=\"hz\">不</span> đọc bú trước <span class=\"hz\">会</span>.",
    "Mời ăn: <span class=\"hz\">尝尝</span> = nếm thử một chút; <span class=\"hz\">多吃点儿</span> = ăn nhiều vào — chủ nhà Trung Quốc nói câu này liên tục để mời khách.",
    "<span class=\"hz\">吃饱了</span> = ăn no rồi: kết quả đứng ngay sau động từ (<span class=\"hz\">吃</span> + <span class=\"hz\">饱</span>). Muốn từ chối thêm món, nói <span class=\"hz\">我吃饱了，谢谢！</span>",
    "Phát âm: <span class=\"hz\">干杯</span> gānbēi — hai thanh 1 cao và bằng; <span class=\"hz\">酒</span> jiǔ và <span class=\"hz\">九</span> jiǔ đọc giống hệt nhau; <span class=\"hz\">筷子</span> kuàizi: zi đọc nhẹ."
  ],
  home:[
    "Trong bữa cơm gia đình, mời mọi người bằng tiếng Trung: <span class=\"hz\">多吃点儿！</span>, <span class=\"hz\">你尝尝这个菜</span>.",
    "Học thuộc ba câu nâng ly: <span class=\"hz\">干杯！</span>, <span class=\"hz\">为我们的友谊干杯！</span>, <span class=\"hz\">祝你身体健康！</span>",
    "Kể bằng tiếng Trung những việc bạn biết và không biết làm: <span class=\"hz\">我会做饭</span>, <span class=\"hz\">我不会喝酒</span>."
  ]
};

(window.ZHV = window.ZHV || {}).l21 = {
  n:"Bài 21", zh:"请你参加晚会", py:"Qǐng nǐ cānjiā wǎnhuì", vi:"Mời bạn dự buổi liên hoan", ic:"💌",
  review:"Ôn Bài 20: <span class=\"hz\">为我们的友谊干杯！祝你身体健康！</span>",
  keys:[
    ["星期六晚上你有空吗？","Xīngqīliù wǎnshang nǐ yǒu kòng ma?","Tối thứ Bảy bạn có rảnh không?"],
    ["我们有一个晚会。","Wǒmen yǒu yí ge wǎnhuì.","Chúng tôi có một buổi liên hoan."],
    ["请你参加我们的晚会。","Qǐng nǐ cānjiā wǒmen de wǎnhuì.","Mời bạn tham gia buổi liên hoan của chúng tôi."],
    ["晚会几点开始？","Wǎnhuì jǐ diǎn kāishǐ?","Buổi liên hoan mấy giờ bắt đầu?"],
    ["在哪儿举行？","Zài nǎr jǔxíng?","Tổ chức ở đâu?"],
    ["我可以带朋友来吗？","Wǒ kěyǐ dài péngyou lái ma?","Tôi có thể dẫn bạn đến không?"],
    ["欢迎你们来！","Huānyíng nǐmen lái!","Rất hoan nghênh các bạn đến!"],
    ["我一定去。","Wǒ yídìng qù.","Tôi nhất định sẽ đi."]
  ],
  w:[
    ["💌","参加","cānjiā","tham gia","我想<b>参加</b>晚会。","Wǒ xiǎng <b>cānjiā</b> wǎnhuì.","Tôi muốn tham gia buổi liên hoan."],
    ["🎉","晚会","wǎnhuì","buổi liên hoan, dạ hội","今天晚上有<b>晚会</b>。","Jīntiān wǎnshang yǒu <b>wǎnhuì</b>.","Tối nay có buổi liên hoan."],
    ["🕐","有空","yǒu kòng","rảnh, có thời gian","明天你<b>有空</b>吗？","Míngtiān nǐ <b>yǒu kòng</b> ma?","Ngày mai bạn có rảnh không?"],
    ["▶️","开始","kāishǐ","bắt đầu","电影八点<b>开始</b>。","Diànyǐng bā diǎn <b>kāishǐ</b>.","Phim bắt đầu lúc tám giờ."],
    ["🏛️","举行","jǔxíng","tổ chức (sự kiện)","晚会在学校<b>举行</b>。","Wǎnhuì zài xuéxiào <b>jǔxíng</b>.","Buổi liên hoan tổ chức ở trường."],
    ["✅","一定","yídìng","nhất định, chắc chắn","我<b>一定</b>来。","Wǒ <b>yídìng</b> lái.","Tôi nhất định sẽ đến."],
    ["👫","带","dài","dẫn theo, mang theo","可以<b>带</b>孩子吗？","Kěyǐ <b>dài</b> háizi ma?","Có thể dẫn con theo không?"],
    ["💃","跳舞","tiàowǔ","nhảy, khiêu vũ","我们一起<b>跳舞</b>吧。","Wǒmen yìqǐ <b>tiàowǔ</b> ba.","Chúng mình cùng nhảy nhé."],
    ["🎤","唱歌","chànggē","hát","她很喜欢<b>唱歌</b>。","Tā hěn xǐhuan <b>chànggē</b>.","Cô ấy rất thích hát."],
    ["📩","邀请","yāoqǐng","mời; lời mời","谢谢你的<b>邀请</b>！","Xièxie nǐ de <b>yāoqǐng</b>!","Cảm ơn lời mời của bạn!"],
    ["🍰","聚会","jùhuì","buổi họp mặt, tụ tập","周末有个<b>聚会</b>。","Zhōumò yǒu ge <b>jùhuì</b>.","Cuối tuần có một buổi họp mặt."]
  ],
  talk:[
    ["秋芽，星期六晚上你有空吗？","Qiūyá, xīngqīliù wǎnshang nǐ yǒu kòng ma?","Thu Ngà, tối thứ Bảy bạn có rảnh không?",0],
    ["有空。有什么事吗？","Yǒu kòng. Yǒu shénme shì ma?","Rảnh. Có việc gì không?",1],
    ["我们班有一个晚会，请你参加。","Wǒmen bān yǒu yí ge wǎnhuì, qǐng nǐ cānjiā.","Lớp mình có một buổi liên hoan, mời bạn tham gia.",0],
    ["太好了！谢谢你的邀请。晚会几点开始？","Tài hǎo le! Xièxie nǐ de yāoqǐng. Wǎnhuì jǐ diǎn kāishǐ?","Tuyệt quá! Cảm ơn lời mời của bạn. Buổi liên hoan mấy giờ bắt đầu?",1],
    ["七点开始。","Qī diǎn kāishǐ.","Bảy giờ bắt đầu.",0],
    ["在哪儿举行？","Zài nǎr jǔxíng?","Tổ chức ở đâu?",1],
    ["在学校的大教室。我们唱歌、跳舞，还有很多好吃的。","Zài xuéxiào de dà jiàoshì. Wǒmen chànggē, tiàowǔ, hái yǒu hěn duō hǎochī de.","Ở phòng học lớn của trường. Bọn mình hát, nhảy, còn có nhiều món ngon nữa.",0],
    ["我可以带朋友来吗？","Wǒ kěyǐ dài péngyou lái ma?","Mình có thể dẫn bạn đến không?",1],
    ["当然可以，欢迎你们来！","Dāngrán kěyǐ, huānyíng nǐmen lái!","Tất nhiên là được, rất hoan nghênh các bạn đến!",0],
    ["好，我一定去。星期六见！","Hǎo, wǒ yídìng qù. Xīngqīliù jiàn!","Được, mình nhất định sẽ đi. Hẹn gặp thứ Bảy!",1]
  ],
  speech:{
    t:["我请朋友参加晚会","Wǒ qǐng péngyou cānjiā wǎnhuì","Tôi mời bạn bè dự liên hoan"],
    intro:["这个星期六我姐姐从河内来北京看我。","Zhège xīngqīliù wǒ jiějie cóng Hénèi lái Běijīng kàn wǒ.","Thứ Bảy này chị gái tôi từ Hà Nội sang Bắc Kinh thăm tôi."],
    lines:[
      ["🏠","我在宿舍里举行一个小<b>晚会</b>。","Wǒ zài sùshè li jǔxíng yí ge xiǎo <b>wǎnhuì</b>.","Tôi tổ chức một buổi liên hoan nhỏ ở ký túc xá."],
      ["📩","我<b>邀请</b>了李明和张丽。","Wǒ <b>yāoqǐng</b> le Lǐ Míng hé Zhāng Lì.","Tôi đã mời Lý Minh và Trương Lệ."],
      ["🕖","晚会晚上七点<b>开始</b>。","Wǎnhuì wǎnshang qī diǎn <b>kāishǐ</b>.","Buổi liên hoan bắt đầu lúc bảy giờ tối."],
      ["🎤","我们一起<b>唱歌</b>、<b>跳舞</b>。","Wǒmen yìqǐ <b>chànggē</b>, <b>tiàowǔ</b>.","Chúng tôi cùng nhau hát, nhảy."],
      ["👫","朋友们都说一定<b>参加</b>。","Péngyoumen dōu shuō yídìng <b>cānjiā</b>.","Các bạn đều nói nhất định sẽ tham gia."]
    ],
    end:["我很高兴！","Wǒ hěn gāoxìng!","Tôi rất vui!"]
  },
  tips:[
    "<span class=\"hz\">一定</span> đọc yídìng: 一 đứng trước thanh 4 (定 dìng) thì đổi thành thanh 2.",
    "<span class=\"hz\">参加</span> cānjiā: c đọc như \"ts\" có bật hơi mạnh, không đọc như chữ c tiếng Việt.",
    "<span class=\"hz\">有空</span> yǒu kòng: 空 nghĩa \"rảnh\" đọc thanh 4 kòng; đọc thanh 1 kōng thì nghĩa là \"trống rỗng\".",
    "Câu mời: <span class=\"hz\">请 + người + động từ</span>: <span class=\"hz\">请你参加、请你来我家</span>.",
    "<span class=\"hz\">带 + người/vật + 来/去</span> = dẫn/mang… đến/đi: <span class=\"hz\">带朋友来、带伞去</span>.",
    "<span class=\"hz\">举行</span> dùng cho sự kiện (晚会、比赛、婚礼); nói chuyện thường ngày có thể chỉ dùng <span class=\"hz\">有</span>: <span class=\"hz\">我们有一个晚会</span>."
  ],
  home:[
    "Nhắn tin mời một người bạn: <span class=\"hz\">星期六晚上你有空吗？请你来我家吃饭。</span>",
    "Khi nhận lời mời, tập hỏi đủ ba câu: <span class=\"hz\">几点开始？在哪儿举行？我可以带朋友来吗？</span>",
    "Nghĩ về một sự kiện sắp tới trong nhà và nói to: <span class=\"hz\">……在……举行，……点开始。</span>"
  ]
};

window.ZHV.l22 = {
  n:"Bài 22", zh:"这次我不能去", py:"Zhè cì wǒ bù néng qù", vi:"Lần này tôi không đi được", ic:"🙅",
  review:"Ôn Bài 21: <span class=\"hz\">请你参加我们的晚会。</span>",
  keys:[
    ["谢谢你请我。","Xièxie nǐ qǐng wǒ.","Cảm ơn bạn đã mời tôi."],
    ["真不好意思，我不能去。","Zhēn bù hǎoyìsi, wǒ bù néng qù.","Thật ngại quá, tôi không đi được."],
    ["那天我有事。","Nà tiān wǒ yǒu shì.","Hôm đó tôi có việc."],
    ["星期一我有考试。","Xīngqīyī wǒ yǒu kǎoshì.","Thứ Hai tôi có bài thi."],
    ["我只能去一会儿。","Wǒ zhǐ néng qù yíhuìr.","Tôi chỉ có thể đến một lát thôi."],
    ["太可惜了！","Tài kěxī le!","Tiếc quá!"],
    ["没关系，下次再说吧。","Méi guānxi, xià cì zài shuō ba.","Không sao, để lần sau tính nhé."],
    ["下次我一定去！","Xià cì wǒ yídìng qù!","Lần sau tôi nhất định sẽ đi!"]
  ],
  w:[
    ["🚫","不能","bù néng","không thể, không được","明天我<b>不能</b>来。","Míngtiān wǒ <b>bù néng</b> lái.","Ngày mai tôi không đến được."],
    ["😳","不好意思","bù hǎoyìsi","ngại quá, xin lỗi nhé","真<b>不好意思</b>！","Zhēn <b>bù hǎoyìsi</b>!","Thật ngại quá!"],
    ["📌","有事","yǒu shì","có việc bận","今天下午我<b>有事</b>。","Jīntiān xiàwǔ wǒ <b>yǒu shì</b>.","Chiều nay tôi có việc."],
    ["🤝","陪","péi","đi cùng, ở bên","我<b>陪</b>你去吧。","Wǒ <b>péi</b> nǐ qù ba.","Để tôi đi cùng bạn nhé."],
    ["📝","考试","kǎoshì","thi; bài thi","明天我有<b>考试</b>。","Míngtiān wǒ yǒu <b>kǎoshì</b>.","Ngày mai tôi có bài thi."],
    ["🔜","下次","xià cì","lần sau","<b>下次</b>我一定去。","<b>Xià cì</b> wǒ yídìng qù.","Lần sau tôi nhất định đi."],
    ["😞","可惜","kěxī","tiếc, đáng tiếc","太<b>可惜</b>了！","Tài <b>kěxī</b> le!","Tiếc quá!"],
    ["☝️","只","zhǐ","chỉ","我<b>只</b>有十块钱。","Wǒ <b>zhǐ</b> yǒu shí kuài qián.","Tôi chỉ có mười đồng."],
    ["🔄","再说","zài shuō","để sau hãy tính","这件事以后<b>再说</b>。","Zhè jiàn shì yǐhòu <b>zài shuō</b>.","Việc này để sau hãy tính."],
    ["😟","恐怕","kǒngpà","e rằng, sợ là","<b>恐怕</b>我不能去。","<b>Kǒngpà</b> wǒ bù néng qù.","E rằng tôi không đi được."],
    ["💼","加班","jiābān","làm thêm giờ","今天我要<b>加班</b>。","Jīntiān wǒ yào <b>jiābān</b>.","Hôm nay tôi phải làm thêm giờ."]
  ],
  talk:[
    ["秋芽，这个星期天我们去爬山，你也来吧！","Qiūyá, zhège xīngqītiān wǒmen qù pá shān, nǐ yě lái ba!","Thu Ngà, Chủ nhật này bọn mình đi leo núi, bạn cũng đi nhé!",0],
    ["谢谢你请我。可是真不好意思，那天我不能去。","Xièxie nǐ qǐng wǒ. Kěshì zhēn bù hǎoyìsi, nà tiān wǒ bù néng qù.","Cảm ơn bạn đã mời mình. Nhưng thật ngại quá, hôm đó mình không đi được.",1],
    ["为什么？你有事吗？","Wèi shénme? Nǐ yǒu shì ma?","Sao vậy? Bạn có việc à?",0],
    ["对，星期一我有考试，我要在家复习。","Duì, xīngqīyī wǒ yǒu kǎoshì, wǒ yào zài jiā fùxí.","Ừ, thứ Hai mình có bài thi, mình phải ở nhà ôn bài.",1],
    ["太可惜了！你能去一会儿吗？","Tài kěxī le! Nǐ néng qù yíhuìr ma?","Tiếc quá! Bạn đi một lát được không?",0],
    ["恐怕不行。下午我还要陪朋友去买东西。","Kǒngpà bù xíng. Xiàwǔ wǒ hái yào péi péngyou qù mǎi dōngxi.","E là không được. Buổi chiều mình còn phải đi mua đồ cùng bạn.",1],
    ["没关系，下次再说吧。","Méi guānxi, xià cì zài shuō ba.","Không sao, để lần sau tính nhé.",0],
    ["下次我一定去！祝你们玩儿得高兴！","Xià cì wǒ yídìng qù! Zhù nǐmen wánr de gāoxìng!","Lần sau mình nhất định đi! Chúc các bạn chơi vui!",1],
    ["谢谢！考试加油！","Xièxie! Kǎoshì jiāyóu!","Cảm ơn! Thi cố lên nhé!",0],
    ["好的，谢谢！","Hǎo de, xièxie!","Ừ, cảm ơn bạn!",1]
  ],
  speech:{
    t:["这个周末我很忙","Zhège zhōumò wǒ hěn máng","Cuối tuần này tôi rất bận"],
    intro:["朋友们请我去爬山。","Péngyoumen qǐng wǒ qù pá shān.","Các bạn mời tôi đi leo núi."],
    lines:[
      ["😳","可是我<b>不能</b>去，真<b>不好意思</b>。","Kěshì wǒ <b>bù néng</b> qù, zhēn <b>bù hǎoyìsi</b>.","Nhưng tôi không đi được, thật ngại quá."],
      ["📝","星期一我有<b>考试</b>。","Xīngqīyī wǒ yǒu <b>kǎoshì</b>.","Thứ Hai tôi có bài thi."],
      ["🤝","星期天下午我还要<b>陪</b>朋友买东西。","Xīngqītiān xiàwǔ wǒ hái yào <b>péi</b> péngyou mǎi dōngxi.","Chiều Chủ nhật tôi còn phải đi mua đồ cùng bạn."],
      ["😞","不能去爬山，太<b>可惜</b>了！","Bù néng qù pá shān, tài <b>kěxī</b> le!","Không đi leo núi được, tiếc quá!"],
      ["🔜","<b>下次</b>我一定去。","<b>Xià cì</b> wǒ yídìng qù.","Lần sau tôi nhất định sẽ đi."]
    ],
    end:["谢谢朋友们的邀请！","Xièxie péngyoumen de yāoqǐng!","Cảm ơn lời mời của các bạn!"]
  },
  tips:[
    "<span class=\"hz\">不能</span> đọc bù néng (能 thanh 2 nên 不 giữ thanh 4); nhưng <span class=\"hz\">不去</span> đọc bú qù vì 去 thanh 4.",
    "<span class=\"hz\">不好意思</span> bù hǎoyìsi: 思 đọc nhẹ. Dùng khi ngại ngùng, xin lỗi nhẹ nhàng — mềm hơn <span class=\"hz\">对不起</span>.",
    "Từ chối lịch sự theo ba bước: cảm ơn (<span class=\"hz\">谢谢你请我</span>) → lý do (<span class=\"hz\">我有事 / 我要……</span>) → hẹn lần sau (<span class=\"hz\">下次吧</span>).",
    "<span class=\"hz\">不能</span> = không thể (vì hoàn cảnh không cho phép). Đừng nói <span class=\"hz\">我不会去</span> khi muốn nói \"không đi được\": 不会 là \"sẽ không\" hoặc \"không biết làm\".",
    "<span class=\"hz\">恐怕</span> kǒngpà (thanh 3 + thanh 4) dùng mở đầu lời từ chối mềm mỏng: <span class=\"hz\">恐怕不行</span> = e là không được.",
    "<span class=\"hz\">陪 + người + động từ</span>: <span class=\"hz\">陪朋友去买东西</span> = đi mua đồ cùng bạn. p trong 陪 bật hơi mạnh."
  ],
  home:[
    "Tập từ chối một lời mời tưởng tượng: <span class=\"hz\">谢谢你请我。真不好意思，那天我有事。下次吧！</span>",
    "Khi người khác từ chối mình, đáp lại: <span class=\"hz\">没关系，下次再说。</span>",
    "Viết ba việc bận của chính bạn tuần này, mỗi câu bắt đầu bằng <span class=\"hz\">我要……</span>"
  ]
};

window.ZHV.l23 = {
  n:"Bài 23", zh:"对不起，我来晚了", py:"Duìbuqǐ, wǒ lái wǎn le", vi:"Xin lỗi, tôi đến muộn", ic:"🙇",
  review:"Ôn Bài 22: <span class=\"hz\">真不好意思，我不能去。</span>",
  keys:[
    ["对不起，我来晚了。","Duìbuqǐ, wǒ lái wǎn le.","Xin lỗi, tôi đến muộn."],
    ["路上堵车了。","Lùshang dǔ chē le.","Trên đường bị tắc xe."],
    ["让你久等了。","Ràng nǐ jiǔ děng le.","Để bạn phải đợi lâu rồi."],
    ["没事儿，我也刚到。","Méi shìr, wǒ yě gāng dào.","Không sao, tôi cũng vừa mới đến."],
    ["真抱歉，我弄坏了你的伞。","Zhēn bàoqiàn, wǒ nònghuài le nǐ de sǎn.","Thật xin lỗi, tôi làm hỏng ô của bạn rồi."],
    ["我不是故意的。","Wǒ bú shì gùyì de.","Tôi không cố ý."],
    ["我买一把新的还给你。","Wǒ mǎi yì bǎ xīn de huán gěi nǐ.","Tôi mua cái mới trả lại bạn."],
    ["没关系，别着急。","Méi guānxi, bié zháojí.","Không sao, đừng lo."]
  ],
  w:[
    ["🐢","晚","wǎn","muộn, trễ","我来<b>晚</b>了。","Wǒ lái <b>wǎn</b> le.","Tôi đến muộn."],
    ["🚗","堵车","dǔ chē","tắc đường","早上常常<b>堵车</b>。","Zǎoshang chángcháng <b>dǔ chē</b>.","Buổi sáng hay tắc đường."],
    ["⌛","久","jiǔ","lâu","让你<b>久</b>等了。","Ràng nǐ <b>jiǔ</b> děng le.","Để bạn đợi lâu rồi."],
    ["🙏","让","ràng","để, khiến","<b>让</b>我看看。","<b>Ràng</b> wǒ kànkan.","Để tôi xem thử."],
    ["⏱️","刚","gāng","vừa mới","我<b>刚</b>到家。","Wǒ <b>gāng</b> dào jiā.","Tôi vừa mới về đến nhà."],
    ["🙇","抱歉","bàoqiàn","xin lỗi, áy náy","很<b>抱歉</b>，我错了。","Hěn <b>bàoqiàn</b>, wǒ cuò le.","Rất xin lỗi, tôi sai rồi."],
    ["💥","弄坏","nònghuài","làm hỏng","我<b>弄坏</b>了你的笔。","Wǒ <b>nònghuài</b> le nǐ de bǐ.","Tôi làm hỏng bút của bạn rồi."],
    ["🎯","故意","gùyì","cố ý","我不是<b>故意</b>的。","Wǒ bú shì <b>gùyì</b> de.","Tôi không cố ý."],
    ["☂️","伞","sǎn","cái ô, cái dù","外面下雨，带<b>伞</b>吧。","Wàimian xià yǔ, dài <b>sǎn</b> ba.","Ngoài trời mưa, mang ô đi nhé."],
    ["📘","还","huán","trả lại","明天<b>还</b>你书。","Míngtiān <b>huán</b> nǐ shū.","Mai trả sách cho bạn."],
    ["😰","着急","zháojí","sốt ruột, lo lắng","别<b>着急</b>，慢慢来。","Bié <b>zháojí</b>, mànmàn lái.","Đừng sốt ruột, cứ từ từ."],
    ["👌","没事儿","méi shìr","không sao đâu","<b>没事儿</b>，别担心。","<b>Méi shìr</b>, bié dānxīn.","Không sao đâu, đừng lo."]
  ],
  talk:[
    ["对不起，李明，我来晚了！","Duìbuqǐ, Lǐ Míng, wǒ lái wǎn le!","Xin lỗi Lý Minh, mình đến muộn!",1],
    ["没关系。怎么了？","Méi guānxi. Zěnme le?","Không sao. Có chuyện gì vậy?",0],
    ["路上堵车了。让你久等了！","Lùshang dǔ chē le. Ràng nǐ jiǔ děng le!","Trên đường bị tắc xe. Để bạn đợi lâu rồi!",1],
    ["没事儿，我也刚到。","Méi shìr, wǒ yě gāng dào.","Không sao, mình cũng vừa mới đến.",0],
    ["还有，真抱歉，我弄坏了你的伞。","Hái yǒu, zhēn bàoqiàn, wǒ nònghuài le nǐ de sǎn.","Còn nữa, thật xin lỗi, mình làm hỏng ô của bạn rồi.",1],
    ["是吗？怎么坏的？","Shì ma? Zěnme huài de?","Vậy à? Sao lại hỏng?",0],
    ["风太大了。我不是故意的。","Fēng tài dà le. Wǒ bú shì gùyì de.","Gió to quá. Mình không cố ý đâu.",1],
    ["没关系，别着急，那把伞很旧了。","Méi guānxi, bié zháojí, nà bǎ sǎn hěn jiù le.","Không sao, đừng lo, cái ô đó cũ lắm rồi.",0],
    ["我买一把新的还给你吧。","Wǒ mǎi yì bǎ xīn de huán gěi nǐ ba.","Để mình mua cái mới trả lại bạn nhé.",1],
    ["不用，不用！我们走吧，电影快开始了。","Bú yòng, bú yòng! Wǒmen zǒu ba, diànyǐng kuài kāishǐ le.","Không cần, không cần đâu! Mình đi thôi, phim sắp bắt đầu rồi.",0],
    ["好，走吧！","Hǎo, zǒu ba!","Ừ, đi thôi!",1]
  ],
  speech:{
    t:["今天我说了很多“对不起”","Jīntiān wǒ shuō le hěn duō “duìbuqǐ”","Hôm nay tôi nói rất nhiều câu “xin lỗi”"],
    intro:["今天真不顺利。","Jīntiān zhēn bú shùnlì.","Hôm nay thật không suôn sẻ."],
    lines:[
      ["🚗","路上<b>堵车</b>，我来<b>晚</b>了。","Lùshang <b>dǔ chē</b>, wǒ lái <b>wǎn</b> le.","Đường tắc, tôi đến muộn."],
      ["⌛","我对李明说：“让你<b>久</b>等了！”","Wǒ duì Lǐ Míng shuō: “Ràng nǐ <b>jiǔ</b> děng le!”","Tôi nói với Lý Minh: “Để bạn đợi lâu rồi!”"],
      ["☂️","我还<b>弄坏</b>了他的<b>伞</b>。","Wǒ hái <b>nònghuài</b> le tā de <b>sǎn</b>.","Tôi còn làm hỏng ô của anh ấy."],
      ["🙇","我说：“真<b>抱歉</b>，我不是<b>故意</b>的。”","Wǒ shuō: “Zhēn <b>bàoqiàn</b>, wǒ bú shì <b>gùyì</b> de.”","Tôi nói: “Thật xin lỗi, tôi không cố ý.”"],
      ["😊","李明说：“<b>没关系</b>，别着急。”","Lǐ Míng shuō: “<b>Méi guānxi</b>, bié zháojí.”","Lý Minh nói: “Không sao, đừng lo.”"]
    ],
    end:["有这样的好朋友，我很高兴。","Yǒu zhèyàng de hǎo péngyou, wǒ hěn gāoxìng.","Có người bạn tốt như vậy, tôi rất vui."]
  },
  tips:[
    "<span class=\"hz\">对不起</span> duìbuqǐ: 不 ở giữa đọc nhẹ. Câu đáp quen thuộc: <span class=\"hz\">没关系</span> méi guānxi hoặc <span class=\"hz\">没事儿</span> méi shìr.",
    "Mức độ xin lỗi: <span class=\"hz\">不好意思</span> (lỗi nhỏ, ngại) → <span class=\"hz\">对不起</span> → <span class=\"hz\">真抱歉 / 非常抱歉</span> (trang trọng, lỗi lớn hơn).",
    "<span class=\"hz\">让 + người + động từ</span> = để/khiến ai làm gì: <span class=\"hz\">让你久等了</span>. ràng: r uốn lưỡi nhẹ, không đọc thành \"z\" hay \"d\".",
    "<span class=\"hz\">还</span> có hai cách đọc: huán = trả lại (<span class=\"hz\">还给你</span>), hái = còn, vẫn (<span class=\"hz\">还有</span>).",
    "<span class=\"hz\">弄坏</span> = động từ + kết quả (弄 làm + 坏 hỏng). Tương tự: <span class=\"hz\">写错</span> viết sai, <span class=\"hz\">做完</span> làm xong.",
    "<span class=\"hz\">别着急</span>: 着 ở đây đọc zháo, không đọc zhe. <span class=\"hz\">别 + động từ</span> = đừng…"
  ],
  home:[
    "Lần tới đến muộn (dù chỉ một phút), nói thầm: <span class=\"hz\">对不起，我来晚了。路上堵车了。</span>",
    "Khi ai xin lỗi bạn, tập đáp thật nhanh: <span class=\"hz\">没关系 / 没事儿 / 别着急</span>.",
    "Đặt câu với ba cụm \"động từ + kết quả\": <span class=\"hz\">弄坏、写错、做完</span>, mỗi cụm một câu về hôm nay."
  ]
};

window.ZHV.l24 = {
  n:"Bài 24", zh:"真遗憾，没见到她", py:"Zhēn yíhàn, méi jiàndào tā", vi:"Tiếc quá, không gặp được cô ấy", ic:"😔",
  review:"Ôn Bài 23: <span class=\"hz\">让你久等了。</span>",
  keys:[
    ["张丽在家吗？","Zhāng Lì zài jiā ma?","Trương Lệ có nhà không?"],
    ["她不在，出去了。","Tā bú zài, chūqu le.","Cô ấy không có nhà, ra ngoài rồi."],
    ["她什么时候回来？","Tā shénme shíhou huílai?","Khi nào cô ấy về?"],
    ["我也不知道。","Wǒ yě bù zhīdào.","Tôi cũng không biết."],
    ["真遗憾！","Zhēn yíhàn!","Tiếc thật!"],
    ["我本来想请她看电影。","Wǒ běnlái xiǎng qǐng tā kàn diànyǐng.","Tôi vốn định mời cô ấy xem phim."],
    ["我给她留个条儿吧。","Wǒ gěi tā liú ge tiáor ba.","Tôi để lại cho cô ấy mảnh giấy nhắn nhé."],
    ["请您告诉她我来过。","Qǐng nín gàosu tā wǒ lái guo.","Nhờ bác nói với cô ấy là tôi đã đến."]
  ],
  w:[
    ["😔","遗憾","yíhàn","tiếc, đáng tiếc","真<b>遗憾</b>！","Zhēn <b>yíhàn</b>!","Tiếc thật!"],
    ["🚪","出去","chūqu","đi ra ngoài","他<b>出去</b>了。","Tā <b>chūqu</b> le.","Anh ấy ra ngoài rồi."],
    ["🔙","回来","huílai","trở về, quay lại","你几点<b>回来</b>？","Nǐ jǐ diǎn <b>huílai</b>?","Mấy giờ bạn về?"],
    ["👀","见到","jiàndào","gặp được","今天我<b>见到</b>了老师。","Jīntiān wǒ <b>jiàndào</b> le lǎoshī.","Hôm nay tôi gặp được thầy cô."],
    ["💬","告诉","gàosu","nói cho biết","请<b>告诉</b>我你的电话。","Qǐng <b>gàosu</b> wǒ nǐ de diànhuà.","Hãy cho tôi biết số điện thoại của bạn."],
    ["📝","留","liú","để lại","我<b>留</b>个电话吧。","Wǒ <b>liú</b> ge diànhuà ba.","Tôi để lại số điện thoại nhé."],
    ["📄","条儿","tiáor","mảnh giấy nhắn","桌子上有个<b>条儿</b>。","Zhuōzi shang yǒu ge <b>tiáor</b>.","Trên bàn có một mảnh giấy nhắn."],
    ["📞","打电话","dǎ diànhuà","gọi điện thoại","晚上我给你<b>打电话</b>。","Wǎnshang wǒ gěi nǐ <b>dǎ diànhuà</b>.","Tối tôi gọi điện cho bạn."],
    ["⚡","马上","mǎshàng","ngay, lập tức","她<b>马上</b>就回来。","Tā <b>mǎshàng</b> jiù huílai.","Cô ấy về ngay bây giờ."],
    ["✈️","出差","chūchāi","đi công tác","爸爸去上海<b>出差</b>了。","Bàba qù Shànghǎi <b>chūchāi</b> le.","Bố đi Thượng Hải công tác rồi."],
    ["🗓️","改天","gǎitiān","hôm khác","我们<b>改天</b>再见吧。","Wǒmen <b>gǎitiān</b> zài jiàn ba.","Hôm khác mình gặp lại nhé."],
    ["💭","本来","běnlái","vốn định, lúc đầu","我<b>本来</b>想去看你。","Wǒ <b>běnlái</b> xiǎng qù kàn nǐ.","Tôi vốn định đi thăm bạn."]
  ],
  talk:[
    ["阿姨，您好！张丽在家吗？","Āyí, nín hǎo! Zhāng Lì zài jiā ma?","Cháu chào bác ạ! Trương Lệ có nhà không ạ?",1],
    ["你好！她不在，出去了。","Nǐ hǎo! Tā bú zài, chūqu le.","Chào cháu! Nó không có nhà, ra ngoài rồi.",0],
    ["她什么时候回来？","Tā shénme shíhou huílai?","Khi nào bạn ấy về ạ?",1],
    ["我也不知道。她去朋友家了，可能晚上回来。","Wǒ yě bù zhīdào. Tā qù péngyou jiā le, kěnéng wǎnshang huílai.","Bác cũng không biết. Nó sang nhà bạn rồi, có lẽ tối mới về.",0],
    ["真遗憾！我本来想请她看电影。","Zhēn yíhàn! Wǒ běnlái xiǎng qǐng tā kàn diànyǐng.","Tiếc thật! Cháu vốn định mời bạn ấy xem phim.",1],
    ["你给她打电话了吗？","Nǐ gěi tā dǎ diànhuà le ma?","Cháu gọi điện cho nó chưa?",0],
    ["打了，她的手机关机了。","Dǎ le, tā de shǒujī guānjī le.","Cháu gọi rồi, điện thoại bạn ấy tắt máy ạ.",1],
    ["你进来坐一会儿吧？","Nǐ jìnlai zuò yíhuìr ba?","Cháu vào nhà ngồi một lát nhé?",0],
    ["不了，谢谢您。我给她留个条儿吧。","Bù le, xièxie nín. Wǒ gěi tā liú ge tiáor ba.","Thôi ạ, cháu cảm ơn bác. Cháu để lại cho bạn ấy mảnh giấy nhắn ạ.",1],
    ["好，我一定告诉她你来过。","Hǎo, wǒ yídìng gàosu tā nǐ lái guo.","Được, bác nhất định sẽ nói với nó là cháu đã đến.",0],
    ["谢谢阿姨，再见！","Xièxie āyí, zàijiàn!","Cháu cảm ơn bác, cháu chào bác ạ!",1]
  ],
  speech:{
    t:["没见到张丽","Méi jiàndào Zhāng Lì","Không gặp được Trương Lệ"],
    intro:["今天下午我去张丽家找她。","Jīntiān xiàwǔ wǒ qù Zhāng Lì jiā zhǎo tā.","Chiều nay tôi đến nhà Trương Lệ tìm cô ấy."],
    lines:[
      ["🚪","可是她不在，<b>出去</b>了。","Kěshì tā bú zài, <b>chūqu</b> le.","Nhưng cô ấy không có nhà, ra ngoài rồi."],
      ["💭","我<b>本来</b>想请她看电影。","Wǒ <b>běnlái</b> xiǎng qǐng tā kàn diànyǐng.","Tôi vốn định mời cô ấy xem phim."],
      ["📄","我给她<b>留</b>了一个<b>条儿</b>。","Wǒ gěi tā <b>liú</b> le yí ge <b>tiáor</b>.","Tôi để lại cho cô ấy một mảnh giấy nhắn."],
      ["📞","晚上她给我<b>打电话</b>了。","Wǎnshang tā gěi wǒ <b>dǎ diànhuà</b> le.","Buổi tối cô ấy đã gọi điện cho tôi."],
      ["🗓️","我们说好<b>改天</b>一起去。","Wǒmen shuōhǎo <b>gǎitiān</b> yìqǐ qù.","Chúng tôi hẹn hôm khác cùng đi."]
    ],
    end:["今天没见到她，真遗憾！","Jīntiān méi jiàndào tā, zhēn yíhàn!","Hôm nay không gặp được cô ấy, tiếc thật!"]
  },
  tips:[
    "<span class=\"hz\">遗憾</span> yíhàn: thanh 2 + thanh 4. Nghĩa giống <span class=\"hz\">可惜</span> nhưng trang trọng và nặng hơn một chút.",
    "Phủ định việc đã qua dùng <span class=\"hz\">没</span>, không dùng 不: <span class=\"hz\">我没见到她</span>. Câu đã có 没 thì bỏ 了.",
    "<span class=\"hz\">出去 / 回来 / 进来</span>: 来 = hướng về phía người nói, 去 = rời xa người nói. Âm tiết sau đọc nhẹ: chūqu, huílai, jìnlai.",
    "<span class=\"hz\">động từ + 过</span> nói về việc đã từng xảy ra: <span class=\"hz\">我来过</span> = tôi đã đến (rồi). 过 đọc nhẹ guo.",
    "<span class=\"hz\">告诉</span> gàosu: 诉 đọc nhẹ. Sau 告诉 là người rồi đến nội dung: <span class=\"hz\">告诉她我来过</span>.",
    "<span class=\"hz\">条儿</span> tiáor: âm -r uốn lưỡi đọc liền vào âm trước thành một âm tiết, không tách làm hai."
  ],
  home:[
    "Tập gọi điện tìm một người không có nhà: <span class=\"hz\">他在吗？他什么时候回来？</span>",
    "Viết một mảnh giấy nhắn bằng chữ Hán: <span class=\"hz\">张丽：我下午来过，你不在。晚上给我打电话。秋芽</span>",
    "Kể lại một lần lỡ hẹn: <span class=\"hz\">我本来想……，可是……，真遗憾！</span>"
  ]
};

window.ZHV.l25 = {
  n:"Bài 25", zh:"你画得真好", py:"Nǐ huà de zhēn hǎo", vi:"Bạn vẽ đẹp quá", ic:"🎨",
  review:"Ôn Bài 24: <span class=\"hz\">真遗憾，我没见到她。</span>",
  keys:[
    ["这张画儿真美！","Zhè zhāng huàr zhēn měi!","Bức tranh này đẹp thật!"],
    ["是你画的吗？","Shì nǐ huà de ma?","Là bạn vẽ à?"],
    ["你画得真好！","Nǐ huà de zhēn hǎo!","Bạn vẽ đẹp thật!"],
    ["你真厉害！","Nǐ zhēn lìhai!","Bạn giỏi thật!"],
    ["你过奖了。","Nǐ guòjiǎng le.","Bạn quá khen rồi."],
    ["你的汉语说得很流利。","Nǐ de Hànyǔ shuō de hěn liúlì.","Bạn nói tiếng Trung rất lưu loát."],
    ["哪里，还差得远呢。","Nǎli, hái chà de yuǎn ne.","Đâu có, còn kém xa lắm."],
    ["你的汉语进步很大。","Nǐ de Hànyǔ jìnbù hěn dà.","Tiếng Trung của bạn tiến bộ nhiều lắm."]
  ],
  w:[
    ["🖼️","画儿","huàr","bức tranh","墙上有一张<b>画儿</b>。","Qiáng shang yǒu yì zhāng <b>huàr</b>.","Trên tường có một bức tranh."],
    ["🖌️","画","huà","vẽ","她会<b>画</b>熊猫。","Tā huì <b>huà</b> xióngmāo.","Cô ấy biết vẽ gấu trúc."],
    ["🌸","美","měi","đẹp","这里的花真<b>美</b>！","Zhèli de huā zhēn <b>měi</b>!","Hoa ở đây đẹp thật!"],
    ["👗","好看","hǎokàn","đẹp, dễ nhìn; hay","这件衣服很<b>好看</b>。","Zhè jiàn yīfu hěn <b>hǎokàn</b>.","Bộ quần áo này rất đẹp."],
    ["🗣️","流利","liúlì","lưu loát","他说得很<b>流利</b>。","Tā shuō de hěn <b>liúlì</b>.","Anh ấy nói rất lưu loát."],
    ["😊","过奖","guòjiǎng","quá khen","您<b>过奖</b>了！","Nín <b>guòjiǎng</b> le!","Bác quá khen rồi!"],
    ["🙈","哪里","nǎli","đâu có (khiêm tốn)","<b>哪里哪里</b>，还差得远。","<b>Nǎli nǎli</b>, hái chà de yuǎn.","Đâu có đâu có, còn kém xa."],
    ["💪","厉害","lìhai","giỏi, cừ","你真<b>厉害</b>！","Nǐ zhēn <b>lìhai</b>!","Bạn giỏi thật!"],
    ["🎨","画家","huàjiā","họa sĩ","他爸爸是<b>画家</b>。","Tā bàba shì <b>huàjiā</b>.","Bố anh ấy là họa sĩ."],
    ["👍","棒","bàng","tuyệt, giỏi","你真<b>棒</b>！","Nǐ zhēn <b>bàng</b>!","Bạn tuyệt quá!"],
    ["📈","进步","jìnbù","tiến bộ","你的汉语<b>进步</b>很大。","Nǐ de Hànyǔ <b>jìnbù</b> hěn dà.","Tiếng Trung của bạn tiến bộ nhiều."]
  ],
  talk:[
    ["哇，这张画儿真美！","Wā, zhè zhāng huàr zhēn měi!","Ôi, bức tranh này đẹp thật!",1],
    ["是吗？谢谢！","Shì ma? Xièxie!","Thật à? Cảm ơn bạn!",0],
    ["是你画的吗？","Shì nǐ huà de ma?","Là bạn vẽ à?",1],
    ["对，是我画的。画得不好。","Duì, shì wǒ huà de. Huà de bù hǎo.","Ừ, mình vẽ đấy. Vẽ chưa đẹp đâu.",0],
    ["哪里！你画得真好，你真厉害！","Nǎli! Nǐ huà de zhēn hǎo, nǐ zhēn lìhai!","Đâu có! Bạn vẽ đẹp thật, bạn giỏi quá!",1],
    ["你过奖了。我学了五年了。","Nǐ guòjiǎng le. Wǒ xué le wǔ nián le.","Bạn quá khen rồi. Mình học được năm năm rồi.",0],
    ["难怪！你可以当画家了。","Nánguài! Nǐ kěyǐ dāng huàjiā le.","Thảo nào! Bạn có thể làm họa sĩ được rồi đấy.",1],
    ["哪里哪里。秋芽，你的汉语说得很流利啊！","Nǎli nǎli. Qiūyá, nǐ de Hànyǔ shuō de hěn liúlì a!","Đâu có đâu có. Thu Ngà này, bạn nói tiếng Trung lưu loát lắm đấy!",0],
    ["哪里，还差得远呢。","Nǎli, hái chà de yuǎn ne.","Đâu có, còn kém xa lắm.",1],
    ["真的，你的汉语进步很大。","Zhēn de, nǐ de Hànyǔ jìnbù hěn dà.","Thật mà, tiếng Trung của bạn tiến bộ nhiều lắm.",0],
    ["谢谢你常常帮助我！","Xièxie nǐ chángcháng bāngzhù wǒ!","Cảm ơn bạn hay giúp đỡ mình!",1]
  ],
  speech:{
    t:["我的朋友李明","Wǒ de péngyou Lǐ Míng","Bạn tôi, Lý Minh"],
    intro:["李明是我的好朋友，他很会画画儿。","Lǐ Míng shì wǒ de hǎo péngyou, tā hěn huì huà huàr.","Lý Minh là bạn thân của tôi, anh ấy vẽ rất giỏi."],
    lines:[
      ["🖼️","他的房间里有很多<b>画儿</b>。","Tā de fángjiān li yǒu hěn duō <b>huàr</b>.","Trong phòng anh ấy có rất nhiều tranh."],
      ["🌸","有一张熊猫画儿，真<b>美</b>！","Yǒu yì zhāng xióngmāo huàr, zhēn <b>měi</b>!","Có một bức tranh gấu trúc, đẹp thật!"],
      ["💪","我说：“你画得真好，你真<b>厉害</b>！”","Wǒ shuō: “Nǐ huà de zhēn hǎo, nǐ zhēn <b>lìhai</b>!”","Tôi nói: “Bạn vẽ đẹp thật, bạn giỏi quá!”"],
      ["😊","他说：“你<b>过奖</b>了。”","Tā shuō: “Nǐ <b>guòjiǎng</b> le.”","Anh ấy nói: “Bạn quá khen rồi.”"],
      ["📈","他还说我的汉语<b>进步</b>很大。","Tā hái shuō wǒ de Hànyǔ <b>jìnbù</b> hěn dà.","Anh ấy còn nói tiếng Trung của tôi tiến bộ nhiều."]
    ],
    end:["听到朋友的称赞，我很开心。","Tīngdào péngyou de chēngzàn, wǒ hěn kāixīn.","Được bạn khen, tôi rất vui."]
  },
  tips:[
    "Bổ ngữ trạng thái: <span class=\"hz\">động từ + 得 + (很/真) + tính từ</span>: <span class=\"hz\">画得真好、说得很流利</span>. 得 đọc nhẹ de.",
    "Có tân ngữ thì lặp lại động từ hoặc đưa tân ngữ lên trước: <span class=\"hz\">她说汉语说得很好 / 她汉语说得很好</span>. Không nói 她说汉语得很好.",
    "Được khen, người Trung Quốc hay đáp khiêm tốn: <span class=\"hz\">哪里哪里 / 你过奖了 / 还差得远呢</span>; ngày nay đáp <span class=\"hz\">谢谢</span> cũng rất tự nhiên.",
    "<span class=\"hz\">画</span> huà (vẽ, động từ) và <span class=\"hz\">画儿</span> huàr (bức tranh, danh từ): -r cuối uốn lưỡi, đọc liền một âm tiết. <span class=\"hz\">画画儿</span> = vẽ tranh.",
    "<span class=\"hz\">美</span> dùng cho cảnh, tranh, người (đẹp có tính thẩm mỹ); <span class=\"hz\">好看</span> dùng rộng hơn trong khẩu ngữ: quần áo đẹp, phim hay đều là 好看.",
    "<span class=\"hz\">厉害</span> lìhai: 害 đọc nhẹ. Lời khen ngắn hay dùng: <span class=\"hz\">真棒！太好了！</span>"
  ],
  home:[
    "Mỗi ngày khen một thứ quanh bạn: <span class=\"hz\">这件衣服真好看！这儿的花真美！</span>",
    "Tập đáp lời khen theo ba cách: <span class=\"hz\">谢谢！/ 哪里哪里。/ 你过奖了。</span>",
    "Khen một người thân bằng ba câu có 得: <span class=\"hz\">他跑得很快、她唱得很好、妈妈做菜做得很好吃</span>."
  ]
};

window.ZHV.l26 = {
  n:"Bài 26", zh:"祝贺你！", py:"Zhùhè nǐ!", vi:"Chúc mừng bạn!", ic:"🎊",
  review:"Ôn Bài 25: <span class=\"hz\">你画得真好！</span>",
  keys:[
    ["你考得怎么样？","Nǐ kǎo de zěnmeyàng?","Bạn thi thế nào?"],
    ["我考得不错。","Wǒ kǎo de búcuò.","Tôi thi khá tốt."],
    ["祝贺你！","Zhùhè nǐ!","Chúc mừng bạn!"],
    ["听说你找到新工作了？","Tīngshuō nǐ zhǎodào xīn gōngzuò le?","Nghe nói bạn tìm được việc mới rồi à?"],
    ["祝你工作顺利！","Zhù nǐ gōngzuò shùnlì!","Chúc bạn công việc thuận lợi!"],
    ["我们应该庆祝一下儿。","Wǒmen yīnggāi qìngzhù yíxiàr.","Chúng ta nên ăn mừng một chút."],
    ["祝你生日快乐！","Zhù nǐ shēngrì kuàilè!","Chúc bạn sinh nhật vui vẻ!"],
    ["谢谢大家！","Xièxie dàjiā!","Cảm ơn mọi người!"]
  ],
  w:[
    ["🎊","祝贺","zhùhè","chúc mừng","<b>祝贺</b>你们！","<b>Zhùhè</b> nǐmen!","Chúc mừng các bạn!"],
    ["👂","听说","tīngshuō","nghe nói","<b>听说</b>她结婚了。","<b>Tīngshuō</b> tā jiéhūn le.","Nghe nói cô ấy kết hôn rồi."],
    ["💍","结婚","jiéhūn","kết hôn","他们下个月<b>结婚</b>。","Tāmen xià ge yuè <b>jiéhūn</b>.","Tháng sau họ kết hôn."],
    ["💼","找到","zhǎodào","tìm được","我<b>找到</b>工作了。","Wǒ <b>zhǎodào</b> gōngzuò le.","Tôi tìm được việc rồi."],
    ["📝","考","kǎo","thi","你<b>考</b>得怎么样？","Nǐ <b>kǎo</b> de zěnmeyàng?","Bạn thi thế nào?"],
    ["👍","不错","búcuò","khá tốt, không tệ","这个菜<b>不错</b>。","Zhège cài <b>búcuò</b>.","Món này khá ngon."],
    ["🏅","成绩","chéngjì","thành tích, điểm số","她的<b>成绩</b>很好。","Tā de <b>chéngjì</b> hěn hǎo.","Điểm của cô ấy rất tốt."],
    ["🥳","快乐","kuàilè","vui vẻ","新年<b>快乐</b>！","Xīnnián <b>kuàilè</b>!","Chúc mừng năm mới!"],
    ["🍀","顺利","shùnlì","thuận lợi, suôn sẻ","祝你一切<b>顺利</b>！","Zhù nǐ yíqiè <b>shùnlì</b>!","Chúc bạn mọi việc suôn sẻ!"],
    ["🍾","庆祝","qìngzhù","ăn mừng","我们去<b>庆祝</b>一下儿！","Wǒmen qù <b>qìngzhù</b> yíxiàr!","Mình đi ăn mừng một chút nào!"],
    ["🙌","应该","yīnggāi","nên","你<b>应该</b>休息。","Nǐ <b>yīnggāi</b> xiūxi.","Bạn nên nghỉ ngơi."]
  ],
  talk:[
    ["秋芽，听说你的汉语考试成绩出来了？","Qiūyá, tīngshuō nǐ de Hànyǔ kǎoshì chéngjì chūlai le?","Thu Ngà, nghe nói điểm thi tiếng Trung của bạn có rồi à?",0],
    ["对，昨天出来了。","Duì, zuótiān chūlai le.","Ừ, hôm qua có rồi.",1],
    ["你考得怎么样？","Nǐ kǎo de zěnmeyàng?","Bạn thi thế nào?",0],
    ["我考得不错，考了九十分！","Wǒ kǎo de búcuò, kǎo le jiǔshí fēn!","Mình thi khá tốt, được chín mươi điểm!",1],
    ["太好了！祝贺你！","Tài hǎo le! Zhùhè nǐ!","Tuyệt quá! Chúc mừng bạn!",0],
    ["谢谢！听说你也找到新工作了？","Xièxie! Tīngshuō nǐ yě zhǎodào xīn gōngzuò le?","Cảm ơn! Nghe nói bạn cũng tìm được việc mới rồi à?",1],
    ["是啊，下个星期一开始上班。","Shì a, xià ge xīngqīyī kāishǐ shàngbān.","Ừ, thứ Hai tuần sau bắt đầu đi làm.",0],
    ["祝贺你！祝你工作顺利！","Zhùhè nǐ! Zhù nǐ gōngzuò shùnlì!","Chúc mừng bạn! Chúc bạn công việc thuận lợi!",1],
    ["谢谢！我们应该庆祝一下儿。","Xièxie! Wǒmen yīnggāi qìngzhù yíxiàr.","Cảm ơn! Chúng mình nên ăn mừng một chút.",0],
    ["好主意！今天晚上我请你吃饭！","Hǎo zhǔyi! Jīntiān wǎnshang wǒ qǐng nǐ chī fàn!","Ý hay đấy! Tối nay mình mời bạn ăn cơm!",1],
    ["好，那下次我请你！","Hǎo, nà xià cì wǒ qǐng nǐ!","Được, vậy lần sau mình mời bạn nhé!",0]
  ],
  speech:{
    t:["快乐的一天","Kuàilè de yì tiān","Một ngày vui vẻ"],
    intro:["今天是王老师的生日，还有很多好消息。","Jīntiān shì Wáng lǎoshī de shēngrì, hái yǒu hěn duō hǎo xiāoxi.","Hôm nay là sinh nhật cô Vương, lại còn có nhiều tin vui."],
    lines:[
      ["📝","我的汉语考试<b>成绩</b>出来了，我考得<b>不错</b>。","Wǒ de Hànyǔ kǎoshì <b>chéngjì</b> chūlai le, wǒ kǎo de <b>búcuò</b>.","Điểm thi tiếng Trung của tôi đã có, tôi thi khá tốt."],
      ["💼","张丽<b>找到</b>了新工作。","Zhāng Lì <b>zhǎodào</b> le xīn gōngzuò.","Trương Lệ tìm được việc mới."],
      ["🎊","我对她说：“<b>祝贺</b>你！祝你工作<b>顺利</b>！”","Wǒ duì tā shuō: “<b>Zhùhè</b> nǐ! Zhù nǐ gōngzuò <b>shùnlì</b>!”","Tôi nói với cô ấy: “Chúc mừng bạn! Chúc bạn công việc thuận lợi!”"],
      ["🍾","晚上我们一起去饭馆<b>庆祝</b>。","Wǎnshang wǒmen yìqǐ qù fànguǎn <b>qìngzhù</b>.","Buổi tối chúng tôi cùng đi nhà hàng ăn mừng."],
      ["🥳","我们对王老师说：“祝您生日<b>快乐</b>！”","Wǒmen duì Wáng lǎoshī shuō: “Zhù nín shēngrì <b>kuàilè</b>!”","Chúng tôi nói với cô Vương: “Chúc cô sinh nhật vui vẻ!”"]
    ],
    end:["谢谢大家！我今天特别高兴！","Xièxie dàjiā! Wǒ jīntiān tèbié gāoxìng!","Cảm ơn mọi người! Hôm nay tôi đặc biệt vui!"]
  },
  tips:[
    "<span class=\"hz\">祝贺</span> zhùhè = chúc mừng việc đã xảy ra (thi đỗ, cưới, có việc mới); <span class=\"hz\">祝 + lời chúc</span> = chúc cho tương lai: <span class=\"hz\">祝你生日快乐、祝你工作顺利</span>.",
    "zh trong <span class=\"hz\">祝</span> zhù: uốn lưỡi, đầu lưỡi cong lên sau lợi trên; khác z trong <span class=\"hz\">在</span> zài (đầu lưỡi thẳng).",
    "<span class=\"hz\">不错</span> đọc búcuò (不 trước thanh 4 thành thanh 2), nghĩa là \"khá tốt\", không phải \"không sai\".",
    "<span class=\"hz\">听说 + tin tức</span> = nghe nói…: <span class=\"hz\">听说你找到新工作了？</span> 了 cuối câu báo một việc mới xảy ra.",
    "<span class=\"hz\">一下儿</span> yíxiàr sau động từ làm câu nhẹ nhàng: <span class=\"hz\">庆祝一下儿、介绍一下儿、休息一下儿</span>.",
    "<span class=\"hz\">快乐</span> kuàilè: 乐 ở đây đọc lè (vui); cùng chữ này trong <span class=\"hz\">音乐</span> lại đọc yuè (âm nhạc)."
  ],
  home:[
    "Khi bạn bè có tin vui, nhắn: <span class=\"hz\">听说你……了？祝贺你！</span>",
    "Học thuộc bốn lời chúc: <span class=\"hz\">祝你生日快乐！新年快乐！祝你工作顺利！祝你身体健康！</span>",
    "Kể một tin vui của bạn trong tháng này: <span class=\"hz\">这个月我……了，我很高兴。</span>"
  ]
};

window.ZHV.l27 = {
  n:"Bài 27", zh:"别抽烟了", py:"Bié chōu yān le", vi:"Đừng hút thuốc nữa", ic:"🚭",
  review:"Ôn Bài 26: <span class=\"hz\">祝贺你！祝你工作顺利！</span>",
  keys:[
    ["你别抽烟了。","Nǐ bié chōu yān le.","Bạn đừng hút thuốc nữa."],
    ["抽烟对身体不好。","Chōu yān duì shēntǐ bù hǎo.","Hút thuốc không tốt cho sức khỏe."],
    ["你最好早点儿睡觉。","Nǐ zuìhǎo zǎo diǎnr shuìjiào.","Tốt nhất là bạn nên ngủ sớm một chút."],
    ["你应该多运动。","Nǐ yīnggāi duō yùndòng.","Bạn nên vận động nhiều hơn."],
    ["少喝点儿酒吧。","Shǎo hē diǎnr jiǔ ba.","Uống ít rượu thôi nhé."],
    ["你说得对。","Nǐ shuō de duì.","Bạn nói đúng."],
    ["好，我听你的。","Hǎo, wǒ tīng nǐ de.","Được, tôi nghe bạn."],
    ["我试试吧。","Wǒ shìshi ba.","Để tôi thử xem."]
  ],
  w:[
    ["🚬","抽烟","chōu yān","hút thuốc","这儿不能<b>抽烟</b>。","Zhèr bù néng <b>chōu yān</b>.","Ở đây không được hút thuốc."],
    ["🚭","戒烟","jiè yān","cai thuốc lá","爸爸<b>戒烟</b>了。","Bàba <b>jiè yān</b> le.","Bố đã cai thuốc rồi."],
    ["😷","咳嗽","késou","ho","他最近常常<b>咳嗽</b>。","Tā zuìjìn chángcháng <b>késou</b>.","Dạo này anh ấy hay ho."],
    ["❤️","健康","jiànkāng","sức khỏe; khỏe mạnh","运动对<b>健康</b>有好处。","Yùndòng duì <b>jiànkāng</b> yǒu hǎochù.","Vận động có lợi cho sức khỏe."],
    ["🏃","运动","yùndòng","vận động, thể thao","每天<b>运动</b>半小时。","Měi tiān <b>yùndòng</b> bàn xiǎoshí.","Mỗi ngày vận động nửa tiếng."],
    ["🌟","最好","zuìhǎo","tốt nhất là","你<b>最好</b>去医院看看。","Nǐ <b>zuìhǎo</b> qù yīyuàn kànkan.","Tốt nhất bạn nên đi bệnh viện khám."],
    ["🍺","酒","jiǔ","rượu, bia","他不喝<b>酒</b>。","Tā bù hē <b>jiǔ</b>.","Anh ấy không uống rượu."],
    ["🔽","少","shǎo","ít","<b>少</b>吃点儿糖。","<b>Shǎo</b> chī diǎnr táng.","Ăn ít đường thôi."],
    ["😴","睡觉","shuìjiào","ngủ","我十一点<b>睡觉</b>。","Wǒ shíyī diǎn <b>shuìjiào</b>.","Tôi đi ngủ lúc mười một giờ."],
    ["🧪","试","shì","thử","你<b>试试</b>这个。","Nǐ <b>shìshi</b> zhège.","Bạn thử cái này xem."],
    ["🌱","好处","hǎochù","lợi ích, điều tốt","喝水有很多<b>好处</b>。","Hē shuǐ yǒu hěn duō <b>hǎochù</b>.","Uống nước có nhiều lợi ích."],
    ["💡","建议","jiànyì","lời khuyên, đề nghị","谢谢你的<b>建议</b>。","Xièxie nǐ de <b>jiànyì</b>.","Cảm ơn lời khuyên của bạn."]
  ],
  talk:[
    ["李明，你怎么常常咳嗽？","Lǐ Míng, nǐ zěnme chángcháng késou?","Lý Minh, sao bạn hay ho thế?",1],
    ["最近太累了，每天晚上都工作到很晚。","Zuìjìn tài lèi le, měi tiān wǎnshang dōu gōngzuò dào hěn wǎn.","Dạo này mệt quá, tối nào cũng làm việc đến khuya.",0],
    ["你还抽烟吗？","Nǐ hái chōu yān ma?","Bạn vẫn còn hút thuốc à?",1],
    ["抽，一天一包。","Chōu, yì tiān yì bāo.","Có, một ngày một bao.",0],
    ["你别抽烟了！抽烟对身体不好。","Nǐ bié chōu yān le! Chōu yān duì shēntǐ bù hǎo.","Bạn đừng hút thuốc nữa! Hút thuốc không tốt cho sức khỏe.",1],
    ["我知道，可是很难戒。","Wǒ zhīdào, kěshì hěn nán jiè.","Mình biết, nhưng khó cai lắm.",0],
    ["你最好早点儿睡觉，也应该多运动。","Nǐ zuìhǎo zǎo diǎnr shuìjiào, yě yīnggāi duō yùndòng.","Tốt nhất bạn nên ngủ sớm một chút, cũng nên vận động nhiều hơn.",1],
    ["你说得对。","Nǐ shuō de duì.","Bạn nói đúng.",0],
    ["还有，少喝点儿酒吧。","Hái yǒu, shǎo hē diǎnr jiǔ ba.","Còn nữa, uống ít rượu thôi nhé.",1],
    ["好，我听你的。从明天开始，我试试戒烟。","Hǎo, wǒ tīng nǐ de. Cóng míngtiān kāishǐ, wǒ shìshi jiè yān.","Được, mình nghe bạn. Từ ngày mai, mình thử cai thuốc.",0],
    ["太好了！我每天早上叫你去跑步！","Tài hǎo le! Wǒ měi tiān zǎoshang jiào nǐ qù pǎobù!","Tuyệt quá! Sáng nào mình cũng gọi bạn đi chạy bộ!",1],
    ["谢谢你的建议！","Xièxie nǐ de jiànyì!","Cảm ơn lời khuyên của bạn!",0]
  ],
  speech:{
    t:["健康的生活","Jiànkāng de shēnghuó","Lối sống lành mạnh"],
    intro:["我的朋友李明最近身体不太好。","Wǒ de péngyou Lǐ Míng zuìjìn shēntǐ bú tài hǎo.","Dạo này sức khỏe của bạn tôi, Lý Minh, không tốt lắm."],
    lines:[
      ["🚬","他每天<b>抽烟</b>，还常常<b>咳嗽</b>。","Tā měi tiān <b>chōu yān</b>, hái chángcháng <b>késou</b>.","Ngày nào anh ấy cũng hút thuốc, lại hay ho."],
      ["💡","我给了他几个<b>建议</b>。","Wǒ gěi le tā jǐ ge <b>jiànyì</b>.","Tôi cho anh ấy vài lời khuyên."],
      ["😴","晚上<b>最好</b>早点儿<b>睡觉</b>。","Wǎnshang <b>zuìhǎo</b> zǎo diǎnr <b>shuìjiào</b>.","Buổi tối tốt nhất nên ngủ sớm một chút."],
      ["🏃","每天应该多<b>运动</b>，少喝<b>酒</b>。","Měi tiān yīnggāi duō <b>yùndòng</b>, shǎo hē <b>jiǔ</b>.","Mỗi ngày nên vận động nhiều, uống ít rượu."],
      ["🚭","现在他在<b>戒烟</b>，我每天陪他跑步。","Xiànzài tā zài <b>jiè yān</b>, wǒ měi tiān péi tā pǎobù.","Bây giờ anh ấy đang cai thuốc, ngày nào tôi cũng chạy bộ cùng anh ấy."]
    ],
    end:["身体健康最重要！","Shēntǐ jiànkāng zuì zhòngyào!","Sức khỏe là quan trọng nhất!"]
  },
  tips:[
    "<span class=\"hz\">别 + động từ + 了</span> = đừng… nữa (đang làm thì thôi đi): <span class=\"hz\">别抽烟了、别看手机了</span>.",
    "Khuyên mềm mỏng hơn: <span class=\"hz\">你最好……</span>, <span class=\"hz\">你应该……</span>, cuối câu thêm <span class=\"hz\">吧</span>: <span class=\"hz\">少喝点儿酒吧</span>.",
    "<span class=\"hz\">多 / 少 + động từ</span> = làm nhiều / ít hơn: <span class=\"hz\">多运动、少吃糖</span>. Thứ tự ngược với tiếng Việt (\"vận động nhiều\").",
    "<span class=\"hz\">A 对 B 好 / 不好</span> = A tốt / không tốt cho B: <span class=\"hz\">抽烟对身体不好、运动对健康好</span>.",
    "<span class=\"hz\">抽烟</span> chōu yān: ch uốn lưỡi, bật hơi; yān đọc gần \"iên\", không đọc \"yan\".",
    "<span class=\"hz\">咳嗽</span> késou: 嗽 đọc nhẹ. <span class=\"hz\">睡觉</span> shuìjiào: 觉 ở đây đọc jiào, còn trong <span class=\"hz\">觉得</span> đọc jué."
  ],
  home:[
    "Viết ba lời khuyên cho người thân: <span class=\"hz\">你别……了 / 你最好…… / 你应该多……</span>",
    "Khi ai khuyên bạn, tập đáp: <span class=\"hz\">你说得对，我听你的。</span>",
    "Đặt mục tiêu sức khỏe tuần này bằng tiếng Trung: <span class=\"hz\">我要多……，少……</span>"
  ]
};

window.ZHV.l28 = {
  n:"Bài 28", zh:"今天比昨天冷多了", py:"Jīntiān bǐ zuótiān lěng duō le", vi:"Hôm nay lạnh hơn hôm qua nhiều", ic:"🌡️",
  review:"Ôn Bài 27: <span class=\"hz\">你别抽烟了。</span>",
  keys:[
    ["今天天气怎么样？","Jīntiān tiānqì zěnmeyàng?","Hôm nay thời tiết thế nào?"],
    ["今天比昨天冷。","Jīntiān bǐ zuótiān lěng.","Hôm nay lạnh hơn hôm qua."],
    ["今天多少度？","Jīntiān duōshao dù?","Hôm nay bao nhiêu độ?"],
    ["最低气温零下二度。","Zuì dī qìwēn língxià èr dù.","Nhiệt độ thấp nhất là âm hai độ."],
    ["北京比胡志明市冷多了。","Běijīng bǐ Húzhìmíng Shì lěng duō le.","Bắc Kinh lạnh hơn Thành phố Hồ Chí Minh nhiều."],
    ["胡志明市没有北京冷。","Húzhìmíng Shì méiyǒu Běijīng lěng.","Thành phố Hồ Chí Minh không lạnh bằng Bắc Kinh."],
    ["明天会下雪吗？","Míngtiān huì xià xuě ma?","Ngày mai có tuyết rơi không?"],
    ["多穿点儿衣服吧。","Duō chuān diǎnr yīfu ba.","Mặc thêm áo vào nhé."]
  ],
  w:[
    ["⚖️","比","bǐ","so với, hơn","我<b>比</b>她高。","Wǒ <b>bǐ</b> tā gāo.","Tôi cao hơn cô ấy."],
    ["🌡️","度","dù","độ (nhiệt độ)","今天三十<b>度</b>。","Jīntiān sānshí <b>dù</b>.","Hôm nay ba mươi độ."],
    ["📊","气温","qìwēn","nhiệt độ không khí","白天<b>气温</b>很高。","Báitiān <b>qìwēn</b> hěn gāo.","Ban ngày nhiệt độ rất cao."],
    ["🥶","零下","língxià","âm (dưới không độ)","夜里<b>零下</b>五度。","Yèli <b>língxià</b> wǔ dù.","Ban đêm âm năm độ."],
    ["❄️","下雪","xià xuě","tuyết rơi","北京冬天常<b>下雪</b>。","Běijīng dōngtiān cháng <b>xià xuě</b>.","Mùa đông Bắc Kinh hay có tuyết."],
    ["🌬️","刮风","guā fēng","gió thổi, có gió","今天<b>刮风</b>了。","Jīntiān <b>guā fēng</b> le.","Hôm nay trời có gió."],
    ["🧥","穿","chuān","mặc, đi (giày)","多<b>穿</b>点儿衣服。","Duō <b>chuān</b> diǎnr yīfu.","Mặc thêm áo vào."],
    ["☀️","暖和","nuǎnhuo","ấm áp","春天很<b>暖和</b>。","Chūntiān hěn <b>nuǎnhuo</b>.","Mùa xuân rất ấm áp."],
    ["🍂","凉快","liángkuai","mát mẻ","秋天很<b>凉快</b>。","Qiūtiān hěn <b>liángkuai</b>.","Mùa thu rất mát mẻ."],
    ["⛄","冬天","dōngtiān","mùa đông","胡志明市没有<b>冬天</b>。","Húzhìmíng Shì méiyǒu <b>dōngtiān</b>.","Thành phố Hồ Chí Minh không có mùa đông."],
    ["📺","天气预报","tiānqì yùbào","dự báo thời tiết","你看<b>天气预报</b>了吗？","Nǐ kàn <b>tiānqì yùbào</b> le ma?","Bạn xem dự báo thời tiết chưa?"]
  ],
  talk:[
    ["秋芽，今天真冷啊！","Qiūyá, jīntiān zhēn lěng a!","Thu Ngà, hôm nay lạnh thật đấy!",0],
    ["是啊，今天比昨天冷多了。今天多少度？","Shì a, jīntiān bǐ zuótiān lěng duō le. Jīntiān duōshao dù?","Đúng vậy, hôm nay lạnh hơn hôm qua nhiều. Hôm nay bao nhiêu độ?",1],
    ["天气预报说，最低气温零下二度。","Tiānqì yùbào shuō, zuì dī qìwēn língxià èr dù.","Dự báo thời tiết nói nhiệt độ thấp nhất là âm hai độ.",0],
    ["零下二度！胡志明市没有冬天，一年四季都很热。","Língxià èr dù! Húzhìmíng Shì méiyǒu dōngtiān, yì nián sìjì dōu hěn rè.","Âm hai độ! Thành phố Hồ Chí Minh không có mùa đông, quanh năm đều nóng.",1],
    ["北京比胡志明市冷多了吧？","Běijīng bǐ Húzhìmíng Shì lěng duō le ba?","Bắc Kinh lạnh hơn Thành phố Hồ Chí Minh nhiều nhỉ?",0],
    ["对，胡志明市没有北京冷。明天会下雪吗？","Duì, Húzhìmíng Shì méiyǒu Běijīng lěng. Míngtiān huì xià xuě ma?","Đúng, Thành phố Hồ Chí Minh không lạnh bằng Bắc Kinh. Ngày mai có tuyết không?",1],
    ["天气预报说明天会下雪，比今天还冷。","Tiānqì yùbào shuō míngtiān huì xià xuě, bǐ jīntiān hái lěng.","Dự báo nói ngày mai sẽ có tuyết, còn lạnh hơn hôm nay.",0],
    ["太好了！我还没见过雪呢！","Tài hǎo le! Wǒ hái méi jiàn guo xuě ne!","Tuyệt quá! Mình chưa thấy tuyết bao giờ!",1],
    ["那你明天出去看看吧。多穿点儿衣服！","Nà nǐ míngtiān chūqu kànkan ba. Duō chuān diǎnr yīfu!","Vậy mai bạn ra ngoài xem đi. Nhớ mặc thêm áo nhé!",0],
    ["好的，谢谢你！","Hǎo de, xièxie nǐ!","Ừ, cảm ơn bạn!",1]
  ],
  speech:{
    t:["北京的冬天","Běijīng de dōngtiān","Mùa đông Bắc Kinh"],
    intro:["我在北京过第一个冬天。","Wǒ zài Běijīng guò dì yī ge dōngtiān.","Tôi đón mùa đông đầu tiên ở Bắc Kinh."],
    lines:[
      ["🥶","这儿的冬天很冷，常常<b>零下</b>几度。","Zhèr de dōngtiān hěn lěng, chángcháng <b>língxià</b> jǐ dù.","Mùa đông ở đây rất lạnh, thường âm mấy độ."],
      ["⚖️","北京<b>比</b>胡志明市冷多了。","Běijīng <b>bǐ</b> Húzhìmíng Shì lěng duō le.","Bắc Kinh lạnh hơn Thành phố Hồ Chí Minh nhiều."],
      ["🌬️","这儿还常常<b>刮风</b>。","Zhèr hái chángcháng <b>guā fēng</b>.","Ở đây còn hay có gió."],
      ["❄️","昨天<b>下雪</b>了，我第一次看到雪。","Zuótiān <b>xià xuě</b> le, wǒ dì yī cì kàndào xuě.","Hôm qua tuyết rơi, lần đầu tiên tôi thấy tuyết."],
      ["🧥","出门的时候，我<b>穿</b>很多衣服。","Chūmén de shíhou, wǒ <b>chuān</b> hěn duō yīfu.","Khi ra ngoài, tôi mặc rất nhiều áo."]
    ],
    end:["胡志明市没有冬天，可是我很喜欢北京的冬天。","Húzhìmíng Shì méiyǒu dōngtiān, kěshì wǒ hěn xǐhuan Běijīng de dōngtiān.","Thành phố Hồ Chí Minh không có mùa đông, nhưng tôi rất thích mùa đông Bắc Kinh."]
  },
  tips:[
    "Câu so sánh: <span class=\"hz\">A 比 B + tính từ</span>: <span class=\"hz\">今天比昨天冷</span>. Không thêm 很 hay 非常 trước tính từ (không nói 今天比昨天很冷).",
    "Hơn nhiều / hơn một chút: đặt <span class=\"hz\">多了 / 一点儿</span> sau tính từ: <span class=\"hz\">冷多了、冷一点儿</span>. \"Còn… hơn\": <span class=\"hz\">比今天还冷</span>.",
    "Phủ định so sánh: <span class=\"hz\">A 没有 B + tính từ</span>: <span class=\"hz\">胡志明市没有北京冷</span> = Thành phố Hồ Chí Minh không lạnh bằng Bắc Kinh.",
    "Nhiệt độ: <span class=\"hz\">零下二度</span> = âm hai độ; <span class=\"hz\">三十度、二十五度</span>. Hỏi: <span class=\"hz\">今天多少度？</span>",
    "<span class=\"hz\">暖和</span> nuǎnhuo, <span class=\"hz\">凉快</span> liángkuai: âm tiết sau đọc nhẹ. <span class=\"hz\">雪</span> xuě: tròn môi, \"ue\" đọc gần \"uê\".",
    "<span class=\"hz\">会</span> còn dùng để đoán việc tương lai: <span class=\"hz\">明天会下雪吗？明天会更冷。</span>"
  ],
  home:[
    "Mỗi sáng xem dự báo thời tiết và nói: <span class=\"hz\">今天……度，比昨天……</span>",
    "So sánh hai thành phố bạn biết: <span class=\"hz\">……比……热 / ……没有……冷</span>",
    "So sánh người trong nhà: <span class=\"hz\">姐姐比我高，我没有妈妈忙。</span>"
  ]
};

window.ZHV.l29 = {
  n:"Bài 29", zh:"你有什么爱好？", py:"Nǐ yǒu shénme àihào?", vi:"Bạn có sở thích gì?", ic:"🏊",
  review:"Ôn Bài 28: <span class=\"hz\">今天比昨天冷多了。</span>",
  keys:[
    ["你有什么爱好？","Nǐ yǒu shénme àihào?","Bạn có sở thích gì?"],
    ["我喜欢游泳。","Wǒ xǐhuan yóuyǒng.","Tôi thích bơi."],
    ["我也喜欢游泳。","Wǒ yě xǐhuan yóuyǒng.","Tôi cũng thích bơi."],
    ["你一个星期游几次？","Nǐ yí ge xīngqī yóu jǐ cì?","Một tuần bạn bơi mấy lần?"],
    ["你会打乒乓球吗？","Nǐ huì dǎ pīngpāngqiú ma?","Bạn biết chơi bóng bàn không?"],
    ["我会一点儿。","Wǒ huì yìdiǎnr.","Tôi biết một chút."],
    ["有空的时候，你做什么？","Yǒu kòng de shíhou, nǐ zuò shénme?","Lúc rảnh bạn làm gì?"],
    ["我们一起去吧！","Wǒmen yìqǐ qù ba!","Chúng mình cùng đi nhé!"]
  ],
  w:[
    ["🎯","爱好","àihào","sở thích","我的<b>爱好</b>是画画儿。","Wǒ de <b>àihào</b> shì huà huàr.","Sở thích của tôi là vẽ tranh."],
    ["🏊","游泳","yóuyǒng","bơi","夏天我常去<b>游泳</b>。","Xiàtiān wǒ cháng qù <b>yóuyǒng</b>.","Mùa hè tôi hay đi bơi."],
    ["🏓","乒乓球","pīngpāngqiú","bóng bàn","他<b>乒乓球</b>打得很好。","Tā <b>pīngpāngqiú</b> dǎ de hěn hǎo.","Anh ấy chơi bóng bàn rất giỏi."],
    ["⚽","踢足球","tī zúqiú","đá bóng","弟弟喜欢<b>踢足球</b>。","Dìdi xǐhuan <b>tī zúqiú</b>.","Em trai thích đá bóng."],
    ["📚","看书","kàn shū","đọc sách","睡觉前我<b>看书</b>。","Shuìjiào qián wǒ <b>kàn shū</b>.","Trước khi ngủ tôi đọc sách."],
    ["🎵","音乐","yīnyuè","âm nhạc","我喜欢听<b>音乐</b>。","Wǒ xǐhuan tīng <b>yīnyuè</b>.","Tôi thích nghe nhạc."],
    ["⛰️","爬山","pá shān","leo núi","周末我们去<b>爬山</b>。","Zhōumò wǒmen qù <b>pá shān</b>.","Cuối tuần chúng tôi đi leo núi."],
    ["🔁","次","cì","lần","我去过两<b>次</b>。","Wǒ qù guo liǎng <b>cì</b>.","Tôi đã đi hai lần."],
    ["🍳","做饭","zuò fàn","nấu cơm, nấu ăn","妈妈<b>做饭</b>做得很好。","Māma <b>zuò fàn</b> zuò de hěn hǎo.","Mẹ nấu ăn rất ngon."],
    ["🏋️","健身房","jiànshēnfáng","phòng tập thể hình","我常去<b>健身房</b>。","Wǒ cháng qù <b>jiànshēnfáng</b>.","Tôi hay đến phòng tập."],
    ["🏃","跑步","pǎobù","chạy bộ","每天早上我<b>跑步</b>。","Měi tiān zǎoshang wǒ <b>pǎobù</b>.","Sáng nào tôi cũng chạy bộ."]
  ],
  talk:[
    ["秋芽，你有什么爱好？","Qiūyá, nǐ yǒu shénme àihào?","Thu Ngà, bạn có sở thích gì?",0],
    ["我喜欢游泳，也喜欢看书。你呢？","Wǒ xǐhuan yóuyǒng, yě xǐhuan kàn shū. Nǐ ne?","Mình thích bơi, cũng thích đọc sách. Còn bạn?",1],
    ["我也喜欢游泳！我每个星期都去。","Wǒ yě xǐhuan yóuyǒng! Wǒ měi ge xīngqī dōu qù.","Mình cũng thích bơi! Tuần nào mình cũng đi.",0],
    ["你一个星期游几次？","Nǐ yí ge xīngqī yóu jǐ cì?","Một tuần bạn bơi mấy lần?",1],
    ["两三次。我还喜欢打乒乓球。你会打乒乓球吗？","Liǎng sān cì. Wǒ hái xǐhuan dǎ pīngpāngqiú. Nǐ huì dǎ pīngpāngqiú ma?","Hai ba lần. Mình còn thích chơi bóng bàn. Bạn biết chơi bóng bàn không?",0],
    ["我会一点儿，可是打得不好。","Wǒ huì yìdiǎnr, kěshì dǎ de bù hǎo.","Mình biết một chút, nhưng chơi chưa giỏi.",1],
    ["没关系，我可以教你。","Méi guānxi, wǒ kěyǐ jiāo nǐ.","Không sao, mình có thể dạy bạn.",0],
    ["太好了！有空的时候，你还做什么？","Tài hǎo le! Yǒu kòng de shíhou, nǐ hái zuò shénme?","Tuyệt quá! Lúc rảnh bạn còn làm gì nữa?",1],
    ["听音乐，有时候去爬山。","Tīng yīnyuè, yǒushíhou qù pá shān.","Nghe nhạc, đôi khi đi leo núi.",0],
    ["这个星期六我们一起去游泳吧！","Zhège xīngqīliù wǒmen yìqǐ qù yóuyǒng ba!","Thứ Bảy này chúng mình cùng đi bơi nhé!",1],
    ["好啊！游完泳我们去打乒乓球！","Hǎo a! Yóu wán yǒng wǒmen qù dǎ pīngpāngqiú!","Được đấy! Bơi xong chúng mình đi đánh bóng bàn!",0]
  ],
  speech:{
    t:["我的爱好","Wǒ de àihào","Sở thích của tôi"],
    intro:["我有很多爱好。","Wǒ yǒu hěn duō àihào.","Tôi có nhiều sở thích."],
    lines:[
      ["🏊","我最喜欢<b>游泳</b>，一个星期游两<b>次</b>。","Wǒ zuì xǐhuan <b>yóuyǒng</b>, yí ge xīngqī yóu liǎng <b>cì</b>.","Tôi thích bơi nhất, một tuần bơi hai lần."],
      ["📚","晚上有空的时候，我喜欢<b>看书</b>。","Wǎnshang yǒu kòng de shíhou, wǒ xǐhuan <b>kàn shū</b>.","Buổi tối lúc rảnh, tôi thích đọc sách."],
      ["🎵","<b>做饭</b>的时候，我常常听<b>音乐</b>。","<b>Zuò fàn</b> de shíhou, wǒ chángcháng tīng <b>yīnyuè</b>.","Khi nấu ăn, tôi thường nghe nhạc."],
      ["🏓","李明在教我打<b>乒乓球</b>。","Lǐ Míng zài jiāo wǒ dǎ <b>pīngpāngqiú</b>.","Lý Minh đang dạy tôi chơi bóng bàn."],
      ["⛰️","周末我们有时候一起去<b>爬山</b>。","Zhōumò wǒmen yǒushíhou yìqǐ qù <b>pá shān</b>.","Cuối tuần đôi khi chúng tôi cùng đi leo núi."]
    ],
    end:["有爱好，生活更有意思！","Yǒu àihào, shēnghuó gèng yǒu yìsi!","Có sở thích, cuộc sống thú vị hơn!"]
  },
  tips:[
    "<span class=\"hz\">也</span> luôn đứng trước động từ: <span class=\"hz\">我也喜欢游泳</span> (không nói 也我喜欢). Đi với 都: <span class=\"hz\">我们也都喜欢</span>.",
    "Môn chơi bằng tay dùng <span class=\"hz\">打</span> (<span class=\"hz\">打乒乓球、打篮球</span>), bằng chân dùng <span class=\"hz\">踢</span> (<span class=\"hz\">踢足球</span>).",
    "Số lần: <span class=\"hz\">động từ + số + 次</span>: <span class=\"hz\">游两次、去过三次</span>. Hỏi: <span class=\"hz\">一个星期游几次？</span>",
    "<span class=\"hz\">会</span> = biết làm (phải học mới biết): <span class=\"hz\">我会游泳</span>; <span class=\"hz\">会一点儿</span> = biết một chút.",
    "<span class=\"hz\">游泳</span> yóuyǒng: thanh 2 + thanh 3, chữ sau xuống thấp. <span class=\"hz\">乒乓球</span> pīngpāngqiú: hai âm đầu thanh 1, giữ cao và đều.",
    "Tần suất đặt trước động từ: <span class=\"hz\">每天</span> mỗi ngày, <span class=\"hz\">常常</span> thường xuyên, <span class=\"hz\">有时候</span> đôi khi."
  ],
  home:[
    "Giới thiệu sở thích của bạn trong ba câu: <span class=\"hz\">我的爱好是……，我常常……，一个星期……次。</span>",
    "Hỏi một người thân: <span class=\"hz\">你有什么爱好？</span> rồi đáp lại bằng <span class=\"hz\">我也……</span> hoặc <span class=\"hz\">我不太喜欢……</span>",
    "Mỗi khi làm việc mình thích, nói to: <span class=\"hz\">我在听音乐 / 我在做饭 / 我在看书</span>."
  ]
};

window.ZHV.l30 = {
  n:"Bài 30", zh:"请你说慢一点儿", py:"Qǐng nǐ shuō màn yìdiǎnr", vi:"Xin bạn nói chậm một chút", ic:"🐌",
  review:"Ôn Bài 29: <span class=\"hz\">你有什么爱好？</span>",
  keys:[
    ["对不起，我没听懂。","Duìbuqǐ, wǒ méi tīngdǒng.","Xin lỗi, tôi nghe không hiểu."],
    ["你说得太快了。","Nǐ shuō de tài kuài le.","Bạn nói nhanh quá."],
    ["请你说慢一点儿。","Qǐng nǐ shuō màn yìdiǎnr.","Xin bạn nói chậm một chút."],
    ["请你再说一遍。","Qǐng nǐ zài shuō yí biàn.","Xin bạn nói lại một lần nữa."],
    ["这个词是什么意思？","Zhège cí shì shénme yìsi?","Từ này nghĩa là gì?"],
    ["这个字怎么读？","Zhège zì zěnme dú?","Chữ này đọc thế nào?"],
    ["用汉语怎么说？","Yòng Hànyǔ zěnme shuō?","Tiếng Trung nói thế nào?"],
    ["我学汉语学了一年了。","Wǒ xué Hànyǔ xué le yì nián le.","Tôi học tiếng Trung được một năm rồi."]
  ],
  w:[
    ["🐌","慢","màn","chậm","请说<b>慢</b>一点儿。","Qǐng shuō <b>màn</b> yìdiǎnr.","Xin nói chậm một chút."],
    ["⚡","快","kuài","nhanh","他走得很<b>快</b>。","Tā zǒu de hěn <b>kuài</b>.","Anh ấy đi rất nhanh."],
    ["👂","听懂","tīngdǒng","nghe hiểu","你<b>听懂</b>了吗？","Nǐ <b>tīngdǒng</b> le ma?","Bạn nghe hiểu chưa?"],
    ["🔁","遍","biàn","lượt, lần (từ đầu đến cuối)","请再说一<b>遍</b>。","Qǐng zài shuō yí <b>biàn</b>.","Xin nói lại một lần nữa."],
    ["📖","读","dú","đọc","这个字怎么<b>读</b>？","Zhège zì zěnme <b>dú</b>?","Chữ này đọc thế nào?"],
    ["🔤","词","cí","từ","这个<b>词</b>很难。","Zhège <b>cí</b> hěn nán.","Từ này rất khó."],
    ["💭","意思","yìsi","ý nghĩa","这是什么<b>意思</b>？","Zhè shì shénme <b>yìsi</b>?","Cái này nghĩa là gì?"],
    ["🛠️","用","yòng","dùng","<b>用</b>汉语怎么说？","<b>Yòng</b> Hànyǔ zěnme shuō?","Dùng tiếng Trung nói thế nào?"],
    ["🗣️","发音","fāyīn","phát âm","你的<b>发音</b>很好。","Nǐ de <b>fāyīn</b> hěn hǎo.","Phát âm của bạn rất tốt."],
    ["🧩","难","nán","khó","汉字很<b>难</b>吗？","Hànzì hěn <b>nán</b> ma?","Chữ Hán khó lắm à?"],
    ["✏️","练习","liànxí","luyện tập","我每天<b>练习</b>口语。","Wǒ měi tiān <b>liànxí</b> kǒuyǔ.","Ngày nào tôi cũng luyện nói."],
    ["📕","词典","cídiǎn","từ điển","我用手机查<b>词典</b>。","Wǒ yòng shǒujī chá <b>cídiǎn</b>.","Tôi tra từ điển trên điện thoại."]
  ],
  talk:[
    ["您好！去哪儿？","Nín hǎo! Qù nǎr?","Chào cô! Đi đâu ạ?",0],
    ["师傅，去人民公园。","Shīfu, qù Rénmín Gōngyuán.","Bác tài ơi, cho tôi đến công viên Nhân Dân.",1],
    ["人民公园东门还是西门？今天路上车多，可能要四十分钟。","Rénmín Gōngyuán dōngmén háishi xīmén? Jīntiān lùshang chē duō, kěnéng yào sìshí fēnzhōng.","Công viên Nhân Dân cổng đông hay cổng tây? Hôm nay đường đông xe, có thể mất bốn mươi phút.",0],
    ["对不起，我没听懂。您说得太快了，请您说慢一点儿。","Duìbuqǐ, wǒ méi tīngdǒng. Nín shuō de tài kuài le, qǐng nín shuō màn yìdiǎnr.","Xin lỗi, tôi nghe không hiểu. Bác nói nhanh quá, xin bác nói chậm một chút.",1],
    ["好，我说慢一点儿。东门，还是西门？","Hǎo, wǒ shuō màn yìdiǎnr. Dōngmén, háishi xīmén?","Được, tôi nói chậm thôi. Cổng đông, hay cổng tây?",0],
    ["“西门”是什么意思？","“Xīmén” shì shénme yìsi?","“Tây môn” nghĩa là gì ạ?",1],
    ["就是西边的门。","Jiù shì xībian de mén.","Tức là cái cổng ở phía tây.",0],
    ["哦，明白了。去东门，谢谢！","Ò, míngbai le. Qù dōngmén, xièxie!","À, tôi hiểu rồi. Đến cổng đông, cảm ơn bác!",1],
    ["你的汉语说得不错！学了多长时间了？","Nǐ de Hànyǔ shuō de búcuò! Xué le duō cháng shíjiān le?","Cô nói tiếng Trung khá đấy! Học bao lâu rồi?",0],
    ["我学汉语学了一年了。","Wǒ xué Hànyǔ xué le yì nián le.","Tôi học tiếng Trung được một năm rồi.",1],
    ["学得真快！","Xué de zhēn kuài!","Học nhanh thật!",0],
    ["哪里，我的发音还不太好，我每天都练习。","Nǎli, wǒ de fāyīn hái bú tài hǎo, wǒ měi tiān dōu liànxí.","Đâu có, phát âm của tôi còn chưa tốt lắm, ngày nào tôi cũng luyện.",1]
  ],
  speech:{
    t:["我学汉语","Wǒ xué Hànyǔ","Tôi học tiếng Trung"],
    intro:["我学汉语学了一年了。","Wǒ xué Hànyǔ xué le yì nián le.","Tôi học tiếng Trung được một năm rồi."],
    lines:[
      ["🧩","汉字很<b>难</b>，可是很有意思。","Hànzì hěn <b>nán</b>, kěshì hěn yǒu yìsi.","Chữ Hán rất khó, nhưng rất thú vị."],
      ["⚡","中国人说得很<b>快</b>，我常常听不懂。","Zhōngguórén shuō de hěn <b>kuài</b>, wǒ chángcháng tīng bu dǒng.","Người Trung Quốc nói rất nhanh, tôi thường nghe không hiểu."],
      ["🐌","我就说：“请您说<b>慢</b>一点儿，再说一<b>遍</b>。”","Wǒ jiù shuō: “Qǐng nín shuō <b>màn</b> yìdiǎnr, zài shuō yí <b>biàn</b>.”","Thế là tôi nói: “Xin bác nói chậm một chút, nói lại một lần nữa.”"],
      ["📖","不认识的字，我就问：“这个字怎么<b>读</b>？”","Bú rènshi de zì, wǒ jiù wèn: “Zhège zì zěnme <b>dú</b>?”","Chữ nào không biết, tôi hỏi: “Chữ này đọc thế nào?”"],
      ["✏️","我每天<b>练习</b>半个小时<b>发音</b>。","Wǒ měi tiān <b>liànxí</b> bàn ge xiǎoshí <b>fāyīn</b>.","Mỗi ngày tôi luyện phát âm nửa tiếng."]
    ],
    end:["我相信，我的汉语会越来越好！","Wǒ xiāngxìn, wǒ de Hànyǔ huì yuè lái yuè hǎo!","Tôi tin tiếng Trung của tôi sẽ ngày càng giỏi!"]
  },
  tips:[
    "Nói thời lượng: <span class=\"hz\">động từ + tân ngữ + lặp động từ + 了 + thời gian + 了</span>: <span class=\"hz\">我学汉语学了一年了</span> = học được một năm rồi (và vẫn đang học).",
    "<span class=\"hz\">说慢一点儿</span>: <span class=\"hz\">tính từ + 一点儿</span> đứng sau để yêu cầu \"hơn một chút\"; cũng nói <span class=\"hz\">慢点儿说</span>. Không nói 一点儿慢.",
    "<span class=\"hz\">一遍</span> yí biàn (一 trước thanh 4 thành thanh 2) = một lượt trọn vẹn từ đầu đến cuối; <span class=\"hz\">次</span> chỉ số lần nói chung.",
    "<span class=\"hz\">没听懂</span> = vừa rồi nghe không hiểu; <span class=\"hz\">听不懂</span> tīng bu dǒng = không đủ sức nghe hiểu (不 ở giữa đọc nhẹ).",
    "<span class=\"hz\">词</span> cí: c như \"ts\" bật hơi, i sau c đọc gần \"ư\". Khác <span class=\"hz\">字</span> zì: z không bật hơi.",
    "Hai câu cứu cánh khi nói chuyện: <span class=\"hz\">……用汉语怎么说？</span> và <span class=\"hz\">……是什么意思？</span> — học thuộc để hỏi người bản xứ."
  ],
  home:[
    "Xem một đoạn video tiếng Trung, chỗ nào không hiểu thì nói to: <span class=\"hz\">请再说一遍！请说慢一点儿！</span>",
    "Chọn năm đồ vật trong nhà, tra từ điển rồi tự hỏi tự đáp: <span class=\"hz\">……用汉语怎么说？</span>",
    "Ghi âm câu <span class=\"hz\">我学汉语学了……了</span> rồi nghe lại để chỉnh phát âm."
  ]
};

/* Lớp 2: Đàm thoại hằng ngày — Bài 31–40 */

(window.ZHV = window.ZHV || {}).l31 = {
  n:"Bài 31", zh:"那儿的风景美极了", py:"Nàr de fēngjǐng měi jí le", vi:"Du lịch, ngắm phong cảnh", ic:"🏞️",
  review:"Ôn Bài 30: <span class=\"hz\">请你说慢一点儿。请你再说一遍。</span>",
  keys:[
    ["你去过桂林吗？","Nǐ qùguo Guìlín ma?","Bạn đã đi Quế Lâm bao giờ chưa?"],
    ["我上个月去桂林旅游了。","Wǒ shàng ge yuè qù Guìlín lǚyóu le.","Tháng trước tôi đi du lịch Quế Lâm."],
    ["那儿的风景美极了！","Nàr de fēngjǐng měi jí le!","Phong cảnh ở đó đẹp tuyệt vời!"],
    ["你是怎么去的？","Nǐ shì zěnme qù de?","Bạn đi bằng gì?"],
    ["我是坐火车去的。","Wǒ shì zuò huǒchē qù de.","Tôi đi bằng tàu hỏa."],
    ["你玩儿了几天？","Nǐ wánrle jǐ tiān?","Bạn đi chơi mấy ngày?"],
    ["我照了很多照片。","Wǒ zhàole hěn duō zhàopiàn.","Tôi chụp rất nhiều ảnh."],
    ["下次我们一起去吧。","Xià cì wǒmen yìqǐ qù ba.","Lần sau chúng mình cùng đi nhé."]
  ],
  w:[
    ["🧳","旅游","lǚyóu","du lịch","我喜欢去<b>旅游</b>。","Wǒ xǐhuan qù <b>lǚyóu</b>.","Tôi thích đi du lịch."],
    ["🏞️","风景","fēngjǐng","phong cảnh","这儿的<b>风景</b>很美。","Zhèr de <b>fēngjǐng</b> hěn měi.","Phong cảnh ở đây rất đẹp."],
    ["🤩","极了","jí le","…cực kỳ, tuyệt","这个菜好吃<b>极了</b>！","Zhège cài hǎochī <b>jí le</b>!","Món này ngon tuyệt!"],
    ["🚆","火车","huǒchē","tàu hỏa","我坐<b>火车</b>去上海。","Wǒ zuò <b>huǒchē</b> qù Shànghǎi.","Tôi đi Thượng Hải bằng tàu hỏa."],
    ["📸","照片","zhàopiàn","tấm ảnh","你看这张<b>照片</b>。","Nǐ kàn zhè zhāng <b>zhàopiàn</b>.","Bạn xem tấm ảnh này."],
    ["⛰️","爬山","páshān","leo núi","星期天我们去<b>爬山</b>。","Xīngqītiān wǒmen qù <b>páshān</b>.","Chủ nhật chúng mình đi leo núi."],
    ["⛵","坐船","zuò chuán","đi thuyền","我们在河上<b>坐船</b>。","Wǒmen zài hé shang <b>zuò chuán</b>.","Chúng tôi đi thuyền trên sông."],
    ["🌟","有名","yǒumíng","nổi tiếng","桂林很<b>有名</b>。","Guìlín hěn <b>yǒumíng</b>.","Quế Lâm rất nổi tiếng."],
    ["📍","地方","dìfang","nơi, chỗ","这是什么<b>地方</b>？","Zhè shì shénme <b>dìfang</b>?","Đây là nơi nào?"],
    ["🍃","空气","kōngqì","không khí","山上的<b>空气</b>很好。","Shān shang de <b>kōngqì</b> hěn hǎo.","Không khí trên núi rất trong lành."]
  ],
  talk:[
    ["秋芽，好久不见！你去哪儿了？","Qiūyá, hǎojiǔ bú jiàn! Nǐ qù nǎr le?","Thu Ngà, lâu quá không gặp! Bạn đi đâu thế?",0],
    ["我上个月去桂林旅游了。","Wǒ shàng ge yuè qù Guìlín lǚyóu le.","Tháng trước mình đi du lịch Quế Lâm.",1],
    ["是吗？你是怎么去的？","Shì ma? Nǐ shì zěnme qù de?","Thế à? Bạn đi bằng gì?",0],
    ["我是坐火车去的。","Wǒ shì zuò huǒchē qù de.","Mình đi bằng tàu hỏa.",1],
    ["你玩儿了几天？","Nǐ wánrle jǐ tiān?","Bạn chơi mấy ngày?",0],
    ["我玩儿了五天。那儿的风景美极了！","Wǒ wánrle wǔ tiān. Nàr de fēngjǐng měi jí le!","Mình chơi năm ngày. Phong cảnh ở đó đẹp tuyệt vời!",1],
    ["你去爬山了吗？","Nǐ qù páshān le ma?","Bạn có đi leo núi không?",0],
    ["去了，我还在河上坐船了。我照了很多照片。","Qù le, wǒ hái zài hé shang zuò chuán le. Wǒ zhàole hěn duō zhàopiàn.","Có, mình còn đi thuyền trên sông nữa. Mình chụp rất nhiều ảnh.",1],
    ["太好了！给我看看吧。","Tài hǎo le! Gěi wǒ kànkan ba.","Hay quá! Cho mình xem với.",0],
    ["好啊。你去过桂林吗？","Hǎo a. Nǐ qùguo Guìlín ma?","Được chứ. Bạn đã đi Quế Lâm bao giờ chưa?",1],
    ["没去过，我很想去。","Méi qùguo, wǒ hěn xiǎng qù.","Chưa đi bao giờ, mình rất muốn đi.",0],
    ["下次我们一起去吧。","Xià cì wǒmen yìqǐ qù ba.","Lần sau chúng mình cùng đi nhé.",1]
  ],
  speech:{
    t:["去桂林旅游","Qù Guìlín lǚyóu","Đi du lịch Quế Lâm"],
    intro:["上个月我去桂林旅游了。","Shàng ge yuè wǒ qù Guìlín lǚyóu le.","Tháng trước tôi đi du lịch Quế Lâm."],
    lines:[
      ["🚆","我是坐<b>火车</b>去的，坐了一个晚上。","Wǒ shì zuò <b>huǒchē</b> qù de, zuòle yí ge wǎnshang.","Tôi đi bằng tàu hỏa, ngồi suốt một đêm."],
      ["🏞️","那儿的<b>风景</b>美<b>极了</b>，山很绿，水很清。","Nàr de <b>fēngjǐng</b> měi <b>jí le</b>, shān hěn lǜ, shuǐ hěn qīng.","Phong cảnh ở đó đẹp tuyệt, núi rất xanh, nước rất trong."],
      ["⛵","我们在河上<b>坐船</b>，还去<b>爬山</b>了。","Wǒmen zài hé shang <b>zuò chuán</b>, hái qù <b>páshān</b> le.","Chúng tôi đi thuyền trên sông, còn đi leo núi nữa."],
      ["📸","我照了很多<b>照片</b>，发给家人看。","Wǒ zhàole hěn duō <b>zhàopiàn</b>, fā gěi jiārén kàn.","Tôi chụp rất nhiều ảnh, gửi cho người nhà xem."]
    ],
    end:["我还想再去一次！","Wǒ hái xiǎng zài qù yí cì!","Tôi còn muốn đi thêm một lần nữa!"]
  },
  tips:[
    "<span class=\"hz\">是……的</span> nhấn mạnh cách thức, thời gian, nơi chốn của một việc ĐÃ xảy ra: <span class=\"hz\">我是坐火车去的。</span> (Tôi đi BẰNG tàu hỏa). Không dùng cho việc chưa xảy ra.",
    "<span class=\"hz\">……极了</span> = …cực kỳ, …tuyệt: đặt SAU tính từ: <span class=\"hz\">美极了、好吃极了、累极了</span>. Không nói <span class=\"hz\">极美了</span>.",
    "<span class=\"hz\">了</span> sau động từ + số lượng cho biết việc đã xong và được bao nhiêu: <span class=\"hz\">玩儿了五天、照了很多照片</span>.",
    "Âm cuốn lưỡi <span class=\"hz\">儿</span>: <span class=\"hz\">那儿 nàr、玩儿 wánr</span> đọc thành MỘT âm tiết, cong lưỡi ở cuối, không đọc tách thành \"na ơ\".",
    "<span class=\"hz\">旅 lǚ</span> có ü: tròn môi như \"uy\" nhưng giữ lưỡi như \"i\"; đừng nhầm với <span class=\"hz\">路 lù</span> (con đường).",
    "<span class=\"hz\">风景 fēngjǐng</span>: \"eng\", \"ing\" kết thúc bằng âm mũi \"ng\" như tiếng Việt; <span class=\"hz\">景 jǐng</span> thanh 3, hạ thấp rồi mới lên."
  ],
  home:[
    "Lấy một tấm ảnh du lịch của mình, tả bằng 3 câu: <span class=\"hz\">这是……。那儿的风景……极了。我是坐……去的。</span>",
    "Hỏi một người bạn: <span class=\"hz\">你去过哪儿旅游？你是怎么去的？</span>",
    "Tập nói <span class=\"hz\">……极了</span> với 5 tính từ đã học: <span class=\"hz\">好吃、好看、热、累、高兴</span>."
  ]
};

window.ZHV.l32 = {
  n:"Bài 32", zh:"你买到票了没有", py:"Nǐ mǎidào piào le méiyǒu", vi:"Mua vé tàu xe", ic:"🎫",
  review:"Ôn Bài 31: <span class=\"hz\">那儿的风景美极了！</span>",
  keys:[
    ["我要买两张去上海的火车票。","Wǒ yào mǎi liǎng zhāng qù Shànghǎi de huǒchēpiào.","Tôi muốn mua hai vé tàu đi Thượng Hải."],
    ["您要哪天的？","Nín yào nǎ tiān de?","Chị muốn vé ngày nào?"],
    ["有没有明天上午的票？","Yǒu méiyǒu míngtiān shàngwǔ de piào?","Có vé sáng mai không?"],
    ["对不起，票卖完了。","Duìbuqǐ, piào màiwán le.","Xin lỗi, vé bán hết rồi."],
    ["一张票多少钱？","Yì zhāng piào duōshao qián?","Một vé bao nhiêu tiền?"],
    ["火车几点到？","Huǒchē jǐ diǎn dào?","Tàu mấy giờ đến nơi?"],
    ["你买到票了没有？","Nǐ mǎidào piào le méiyǒu?","Bạn mua được vé chưa?"],
    ["买到了，是明天下午的。","Mǎidào le, shì míngtiān xiàwǔ de.","Mua được rồi, chuyến chiều mai."]
  ],
  w:[
    ["🎫","票","piào","vé","我买了两张<b>票</b>。","Wǒ mǎile liǎng zhāng <b>piào</b>.","Tôi đã mua hai vé."],
    ["🚉","火车站","huǒchēzhàn","ga tàu hỏa","<b>火车站</b>在哪儿？","<b>Huǒchēzhàn</b> zài nǎr?","Ga tàu ở đâu?"],
    ["🚫","卖完","màiwán","bán hết","今天的票<b>卖完</b>了。","Jīntiān de piào <b>màiwán</b> le.","Vé hôm nay bán hết rồi."],
    ["✅","买到","mǎidào","mua được","我<b>买到</b>票了！","Wǒ <b>mǎidào</b> piào le!","Tôi mua được vé rồi!"],
    ["🚄","开","kāi","(tàu, xe) chạy, khởi hành","火车八点<b>开</b>。","Huǒchē bā diǎn <b>kāi</b>.","Tàu chạy lúc tám giờ."],
    ["✈️","飞机","fēijī","máy bay","我坐<b>飞机</b>去广州。","Wǒ zuò <b>fēijī</b> qù Guǎngzhōu.","Tôi đi Quảng Châu bằng máy bay."],
    ["💺","座位","zuòwèi","chỗ ngồi","这是我的<b>座位</b>。","Zhè shì wǒ de <b>zuòwèi</b>.","Đây là chỗ ngồi của tôi."],
    ["🔁","往返","wǎngfǎn","khứ hồi","我要<b>往返</b>票。","Wǒ yào <b>wǎngfǎn</b> piào.","Tôi muốn vé khứ hồi."],
    ["🛏️","卧铺","wòpù","giường nằm (trên tàu)","我要一张<b>卧铺</b>。","Wǒ yào yì zhāng <b>wòpù</b>.","Tôi muốn một vé giường nằm."],
    ["🧍","排队","páiduì","xếp hàng","请<b>排队</b>买票。","Qǐng <b>páiduì</b> mǎi piào.","Vui lòng xếp hàng mua vé."]
  ],
  talk:[
    ["您好，您要去哪儿？","Nín hǎo, nín yào qù nǎr?","Chào chị, chị muốn đi đâu?",0],
    ["我要买两张去上海的火车票。","Wǒ yào mǎi liǎng zhāng qù Shànghǎi de huǒchēpiào.","Tôi muốn mua hai vé tàu đi Thượng Hải.",1],
    ["您要哪天的？","Nín yào nǎ tiān de?","Chị muốn vé ngày nào?",0],
    ["有没有明天上午的票？","Yǒu méiyǒu míngtiān shàngwǔ de piào?","Có vé sáng mai không?",1],
    ["对不起，明天上午的票卖完了。还有下午两点的。","Duìbuqǐ, míngtiān shàngwǔ de piào màiwán le. Hái yǒu xiàwǔ liǎng diǎn de.","Xin lỗi, vé sáng mai bán hết rồi. Còn chuyến hai giờ chiều.",0],
    ["好，我要下午的。一张票多少钱？","Hǎo, wǒ yào xiàwǔ de. Yì zhāng piào duōshao qián?","Được, tôi lấy chuyến chiều. Một vé bao nhiêu tiền?",1],
    ["一张一百五十块，两张三百块。","Yì zhāng yìbǎi wǔshí kuài, liǎng zhāng sānbǎi kuài.","Một vé một trăm năm mươi tệ, hai vé ba trăm tệ.",0],
    ["给您钱。火车几点到？","Gěi nín qián. Huǒchē jǐ diǎn dào?","Gửi chị tiền. Tàu mấy giờ đến nơi?",1],
    ["晚上七点到。这是您的票。","Wǎnshang qī diǎn dào. Zhè shì nín de piào.","Bảy giờ tối đến. Đây là vé của chị.",0],
    ["谢谢！","Xièxie!","Cảm ơn!",1],
    ["（李明打电话）秋芽，你买到票了没有？","(Lǐ Míng dǎ diànhuà) Qiūyá, nǐ mǎidào piào le méiyǒu?","(Lý Minh gọi điện) Thu Ngà, bạn mua được vé chưa?",0],
    ["买到了，是明天下午的。","Mǎidào le, shì míngtiān xiàwǔ de.","Mua được rồi, chuyến chiều mai.",1]
  ],
  speech:{
    t:["买火车票","Mǎi huǒchēpiào","Mua vé tàu"],
    intro:["下个星期我要去上海看朋友。","Xià ge xīngqī wǒ yào qù Shànghǎi kàn péngyou.","Tuần sau tôi đi Thượng Hải thăm bạn."],
    lines:[
      ["🚉","今天我去<b>火车站</b>买票，人很多，要<b>排队</b>。","Jīntiān wǒ qù <b>huǒchēzhàn</b> mǎi piào, rén hěn duō, yào <b>páiduì</b>.","Hôm nay tôi ra ga mua vé, đông người lắm, phải xếp hàng."],
      ["🚫","上午的票都<b>卖完</b>了。","Shàngwǔ de piào dōu <b>màiwán</b> le.","Vé buổi sáng bán hết cả rồi."],
      ["✅","我<b>买到</b>了一张下午的<b>票</b>。","Wǒ <b>mǎidào</b>le yì zhāng xiàwǔ de <b>piào</b>.","Tôi mua được một vé buổi chiều."],
      ["🚄","火车下午两点<b>开</b>，晚上七点到。","Huǒchē xiàwǔ liǎng diǎn <b>kāi</b>, wǎnshang qī diǎn dào.","Tàu chạy lúc hai giờ chiều, bảy giờ tối đến nơi."]
    ],
    end:["我有点儿累，可是很高兴！","Wǒ yǒudiǎnr lèi, kěshì hěn gāoxìng!","Tôi hơi mệt, nhưng rất vui!"]
  },
  tips:[
    "Bổ ngữ kết quả <span class=\"hz\">到</span>: <span class=\"hz\">买到</span> = mua ĐƯỢC (có kết quả). <span class=\"hz\">买了</span> chỉ là đã mua. Phủ định: <span class=\"hz\">没买到</span> (không mua được).",
    "<span class=\"hz\">完</span> = xong, hết: <span class=\"hz\">卖完了</span> (bán hết rồi), <span class=\"hz\">吃完了</span> (ăn xong rồi).",
    "Câu hỏi <span class=\"hz\">……了没有？</span> = …chưa?: <span class=\"hz\">你买到票了没有？</span> giống <span class=\"hz\">你买到票了吗？</span> Trả lời: <span class=\"hz\">买到了</span> hoặc <span class=\"hz\">还没有</span>.",
    "<span class=\"hz\">去上海的火车票</span>: phần bổ nghĩa đứng TRƯỚC <span class=\"hz\">的</span>, danh từ chính đứng sau — ngược với tiếng Việt \"vé tàu đi Thượng Hải\".",
    "Trước lượng từ dùng <span class=\"hz\">两 liǎng</span>: <span class=\"hz\">两张票</span>, không nói <span class=\"hz\">二张</span>.",
    "<span class=\"hz\">票 piào</span> bật hơi mạnh (đặt tay trước miệng thấy hơi), khác <span class=\"hz\">表 biǎo</span>; <span class=\"hz\">站 zhàn</span> \"zh\" uốn lưỡi, không bật hơi."
  ],
  home:[
    "Đóng vai mua vé: một người là <span class=\"hz\">售票员</span> (người bán vé), một người hỏi <span class=\"hz\">有没有……的票？多少钱？几点开？</span>",
    "Viết lịch trình một chuyến đi tưởng tượng: <span class=\"hz\">几号、几点开、几点到、多少钱</span>.",
    "Khi đặt vé xe trên mạng, đọc to thông tin bằng tiếng Trung, ví dụ <span class=\"hz\">下午三点开，一张两百块</span>."
  ]
};

window.ZHV.l33 = {
  n:"Bài 33", zh:"我们预订了房间", py:"Wǒmen yùdìngle fángjiān", vi:"Đặt phòng khách sạn", ic:"🏨",
  review:"Ôn Bài 32: <span class=\"hz\">你买到票了没有？</span>",
  keys:[
    ["我们预订了一个房间。","Wǒmen yùdìngle yí ge fángjiān.","Chúng tôi đã đặt trước một phòng."],
    ["请给我看一下儿您的护照。","Qǐng gěi wǒ kàn yíxiàr nín de hùzhào.","Xin cho tôi xem hộ chiếu của chị."],
    ["我要一个双人间。","Wǒ yào yí ge shuāngrénjiān.","Tôi muốn một phòng đôi."],
    ["一天多少钱？","Yì tiān duōshao qián?","Một ngày bao nhiêu tiền?"],
    ["你们住几天？","Nǐmen zhù jǐ tiān?","Các chị ở mấy ngày?"],
    ["房间里能上网吗？","Fángjiān li néng shàngwǎng ma?","Trong phòng có lên mạng được không?"],
    ["早饭几点开始？","Zǎofàn jǐ diǎn kāishǐ?","Bữa sáng bắt đầu lúc mấy giờ?"],
    ["这是您的房卡。","Zhè shì nín de fángkǎ.","Đây là thẻ phòng của chị."]
  ],
  w:[
    ["📝","预订","yùdìng","đặt trước","我想<b>预订</b>房间。","Wǒ xiǎng <b>yùdìng</b> fángjiān.","Tôi muốn đặt phòng."],
    ["🚪","房间","fángjiān","căn phòng","这个<b>房间</b>很干净。","Zhège <b>fángjiān</b> hěn gānjìng.","Phòng này rất sạch."],
    ["🛂","护照","hùzhào","hộ chiếu","这是我的<b>护照</b>。","Zhè shì wǒ de <b>hùzhào</b>.","Đây là hộ chiếu của tôi."],
    ["🛏️","双人间","shuāngrénjiān","phòng đôi","一个<b>双人间</b>多少钱？","Yí ge <b>shuāngrénjiān</b> duōshao qián?","Một phòng đôi bao nhiêu tiền?"],
    ["🛌","单人间","dānrénjiān","phòng đơn","我要一个<b>单人间</b>。","Wǒ yào yí ge <b>dānrénjiān</b>.","Tôi muốn một phòng đơn."],
    ["💳","房卡","fángkǎ","thẻ phòng","请拿好<b>房卡</b>。","Qǐng náhǎo <b>fángkǎ</b>.","Xin cầm kỹ thẻ phòng."],
    ["📶","上网","shàngwǎng","lên mạng","这儿可以<b>上网</b>吗？","Zhèr kěyǐ <b>shàngwǎng</b> ma?","Ở đây lên mạng được không?"],
    ["🍳","早饭","zǎofàn","bữa sáng","<b>早饭</b>在二楼。","<b>Zǎofàn</b> zài èr lóu.","Bữa sáng ở tầng hai."],
    ["🛎️","前台","qiántái","quầy lễ tân","有问题请找<b>前台</b>。","Yǒu wèntí qǐng zhǎo <b>qiántái</b>.","Có vấn đề gì xin gọi lễ tân."],
    ["🏨","宾馆","bīnguǎn","khách sạn","这家<b>宾馆</b>不贵。","Zhè jiā <b>bīnguǎn</b> bú guì.","Khách sạn này không đắt."]
  ],
  talk:[
    ["您好！欢迎光临。","Nín hǎo! Huānyíng guānglín.","Xin chào! Hân hạnh đón tiếp quý khách.",0],
    ["你好，我们预订了一个房间，我叫秋芽。","Nǐ hǎo, wǒmen yùdìngle yí ge fángjiān, wǒ jiào Qiūyá.","Chào anh, chúng tôi đã đặt trước một phòng, tôi tên là Thu Ngà.",1],
    ["请给我看一下儿您的护照。","Qǐng gěi wǒ kàn yíxiàr nín de hùzhào.","Xin cho tôi xem hộ chiếu của chị.",0],
    ["给您。我要的是双人间，对吗？","Gěi nín. Wǒ yào de shì shuāngrénjiān, duì ma?","Gửi anh. Tôi đặt phòng đôi, đúng không?",1],
    ["对，一个双人间。你们住几天？","Duì, yí ge shuāngrénjiān. Nǐmen zhù jǐ tiān?","Đúng, một phòng đôi. Các chị ở mấy ngày?",0],
    ["住三天。一天多少钱？","Zhù sān tiān. Yì tiān duōshao qián?","Ở ba ngày. Một ngày bao nhiêu tiền?",1],
    ["一天四百块，有早饭。","Yì tiān sìbǎi kuài, yǒu zǎofàn.","Một ngày bốn trăm tệ, có bữa sáng.",0],
    ["早饭几点开始？","Zǎofàn jǐ diǎn kāishǐ?","Bữa sáng bắt đầu lúc mấy giờ?",1],
    ["早上七点开始，在二楼。","Zǎoshang qī diǎn kāishǐ, zài èr lóu.","Bảy giờ sáng bắt đầu, ở tầng hai.",0],
    ["房间里能上网吗？","Fángjiān li néng shàngwǎng ma?","Trong phòng có lên mạng được không?",1],
    ["能，密码在桌子上。这是您的房卡，房间在八楼。","Néng, mìmǎ zài zhuōzi shang. Zhè shì nín de fángkǎ, fángjiān zài bā lóu.","Được, mật khẩu để trên bàn. Đây là thẻ phòng của chị, phòng ở tầng tám.",0],
    ["好的，谢谢！","Hǎo de, xièxie!","Vâng, cảm ơn anh!",1]
  ],
  speech:{
    t:["住宾馆","Zhù bīnguǎn","Ở khách sạn"],
    intro:["我和张丽去西安玩儿，住在一家宾馆。","Wǒ hé Zhāng Lì qù Xī'ān wánr, zhù zài yì jiā bīnguǎn.","Tôi và Trương Lệ đi Tây An chơi, ở một khách sạn."],
    lines:[
      ["📝","我们在网上<b>预订</b>了一个<b>双人间</b>。","Wǒmen zài wǎng shang <b>yùdìng</b>le yí ge <b>shuāngrénjiān</b>.","Chúng tôi đặt trước một phòng đôi trên mạng."],
      ["🛂","到了<b>前台</b>，我给服务员看了<b>护照</b>。","Dàole <b>qiántái</b>, wǒ gěi fúwùyuán kànle <b>hùzhào</b>.","Đến quầy lễ tân, tôi đưa nhân viên xem hộ chiếu."],
      ["🚪","<b>房间</b>不大，可是很干净。","<b>Fángjiān</b> bú dà, kěshì hěn gānjìng.","Phòng không rộng, nhưng rất sạch."],
      ["📶","房间里能<b>上网</b>，<b>早饭</b>也很好吃。","Fángjiān li néng <b>shàngwǎng</b>, <b>zǎofàn</b> yě hěn hǎochī.","Trong phòng lên mạng được, bữa sáng cũng rất ngon."]
    ],
    end:["住在这儿很方便！","Zhù zài zhèr hěn fāngbiàn!","Ở đây rất tiện!"]
  },
  tips:[
    "<span class=\"hz\">预订了</span>: <span class=\"hz\">了</span> ngay sau động từ cho biết việc đã làm xong (đã đặt rồi).",
    "<span class=\"hz\">一下儿 yíxiàr</span> sau động từ làm câu nhẹ nhàng, lịch sự: <span class=\"hz\">看一下儿、等一下儿</span>. <span class=\"hz\">一</span> đọc thanh 2 vì đứng trước thanh 4.",
    "Tầng: số đứng trước <span class=\"hz\">楼</span>: <span class=\"hz\">二楼、八楼</span>. Ở Trung Quốc <span class=\"hz\">一楼</span> là tầng trệt, <span class=\"hz\">二楼</span> tương đương tầng một ở Việt Nam.",
    "<span class=\"hz\">能</span> hỏi điều kiện có cho phép không: <span class=\"hz\">房间里能上网吗？</span> Trả lời <span class=\"hz\">能</span> hoặc <span class=\"hz\">不能</span>.",
    "<span class=\"hz\">双 shuāng</span>: \"sh\" uốn lưỡi + \"uang\"; <span class=\"hz\">护照 hùzhào</span> hai thanh 4 liền nhau, đọc dứt khoát từ cao xuống thấp.",
    "<span class=\"hz\">宾馆、酒店</span> đều là khách sạn; <span class=\"hz\">饭店</span> có thể là khách sạn lớn hoặc nhà hàng, tùy ngữ cảnh."
  ],
  home:[
    "Tập câu nhận phòng trước gương: <span class=\"hz\">你好，我们预订了一个房间，我叫……。</span>",
    "Mở một trang đặt phòng, đọc to giá phòng bằng tiếng Trung: <span class=\"hz\">一天三百五十块</span>.",
    "Lập danh sách câu hỏi cho lễ tân: <span class=\"hz\">能上网吗？早饭几点开始？几点退房？</span> (<span class=\"hz\">退房</span> = trả phòng)."
  ]
};

window.ZHV.l34 = {
  n:"Bài 34", zh:"我头疼", py:"Wǒ tóu téng", vi:"Đi khám bệnh", ic:"🤒",
  review:"Ôn Bài 33: <span class=\"hz\">我们预订了一个房间。</span>",
  keys:[
    ["你哪儿不舒服？","Nǐ nǎr bù shūfu?","Chị thấy khó chịu ở đâu?"],
    ["我头疼，还有点儿发烧。","Wǒ tóu téng, hái yǒudiǎnr fāshāo.","Tôi đau đầu, còn hơi sốt nữa."],
    ["从什么时候开始的？","Cóng shénme shíhou kāishǐ de?","Bắt đầu từ lúc nào?"],
    ["从昨天晚上开始的。","Cóng zuótiān wǎnshang kāishǐ de.","Từ tối hôm qua."],
    ["我先给你检查一下儿。","Wǒ xiān gěi nǐ jiǎnchá yíxiàr.","Để tôi khám cho chị trước đã."],
    ["你感冒了。","Nǐ gǎnmào le.","Chị bị cảm rồi."],
    ["这种药一天吃三次。","Zhè zhǒng yào yì tiān chī sān cì.","Loại thuốc này một ngày uống ba lần."],
    ["多喝水，好好儿休息。","Duō hē shuǐ, hǎohāor xiūxi.","Uống nhiều nước, nghỉ ngơi cho tốt."]
  ],
  w:[
    ["🤕","头疼","tóu téng","đau đầu","我今天<b>头疼</b>。","Wǒ jīntiān <b>tóu téng</b>.","Hôm nay tôi đau đầu."],
    ["🤒","发烧","fāshāo","sốt","你<b>发烧</b>了吗？","Nǐ <b>fāshāo</b> le ma?","Bạn bị sốt à?"],
    ["😌","舒服","shūfu","dễ chịu, khỏe","我有点儿不<b>舒服</b>。","Wǒ yǒudiǎnr bù <b>shūfu</b>.","Tôi hơi khó chịu trong người."],
    ["🤧","感冒","gǎnmào","bị cảm","我<b>感冒</b>了。","Wǒ <b>gǎnmào</b> le.","Tôi bị cảm rồi."],
    ["😷","咳嗽","késou","ho","我晚上<b>咳嗽</b>。","Wǒ wǎnshang <b>késou</b>.","Buổi tối tôi bị ho."],
    ["👄","嗓子","sǎngzi","họng","我<b>嗓子</b>疼。","Wǒ <b>sǎngzi</b> téng.","Tôi đau họng."],
    ["🩺","检查","jiǎnchá","khám, kiểm tra","医生给我<b>检查</b>。","Yīshēng gěi wǒ <b>jiǎnchá</b>.","Bác sĩ khám cho tôi."],
    ["💊","药","yào","thuốc","你吃<b>药</b>了吗？","Nǐ chī <b>yào</b> le ma?","Bạn uống thuốc chưa?"],
    ["🔢","次","cì","lần","一天吃两<b>次</b>。","Yì tiān chī liǎng <b>cì</b>.","Một ngày uống hai lần."],
    ["😴","休息","xiūxi","nghỉ ngơi","你要多<b>休息</b>。","Nǐ yào duō <b>xiūxi</b>.","Bạn phải nghỉ ngơi nhiều."],
    ["🏥","医院","yīyuàn","bệnh viện","我去<b>医院</b>看病。","Wǒ qù <b>yīyuàn</b> kànbìng.","Tôi đến bệnh viện khám bệnh."]
  ],
  talk:[
    ["请坐。你哪儿不舒服？","Qǐng zuò. Nǐ nǎr bù shūfu?","Mời chị ngồi. Chị thấy khó chịu ở đâu?",0],
    ["我头疼，还有点儿发烧。","Wǒ tóu téng, hái yǒudiǎnr fāshāo.","Tôi đau đầu, còn hơi sốt nữa.",1],
    ["从什么时候开始的？","Cóng shénme shíhou kāishǐ de?","Bắt đầu từ lúc nào?",0],
    ["从昨天晚上开始的。我嗓子也疼。","Cóng zuótiān wǎnshang kāishǐ de. Wǒ sǎngzi yě téng.","Từ tối hôm qua. Tôi cũng đau họng.",1],
    ["咳嗽吗？","Késou ma?","Có ho không?",0],
    ["有点儿咳嗽。","Yǒudiǎnr késou.","Hơi ho một chút.",1],
    ["我先给你检查一下儿。……三十八度，你感冒了。","Wǒ xiān gěi nǐ jiǎnchá yíxiàr. …… Sānshíbā dù, nǐ gǎnmào le.","Để tôi khám cho chị trước đã. … Ba mươi tám độ, chị bị cảm rồi.",0],
    ["要打针吗？","Yào dǎzhēn ma?","Có phải tiêm không ạ?",1],
    ["不用打针，吃点儿药就行。这种药一天吃三次。","Búyòng dǎzhēn, chī diǎnr yào jiù xíng. Zhè zhǒng yào yì tiān chī sān cì.","Không cần tiêm, uống ít thuốc là được. Loại thuốc này một ngày uống ba lần.",0],
    ["饭前吃还是饭后吃？","Fàn qián chī háishi fàn hòu chī?","Uống trước bữa ăn hay sau bữa ăn ạ?",1],
    ["饭后吃。多喝水，好好儿休息。","Fàn hòu chī. Duō hē shuǐ, hǎohāor xiūxi.","Uống sau bữa ăn. Uống nhiều nước, nghỉ ngơi cho tốt.",0],
    ["谢谢大夫！","Xièxie dàifu!","Cảm ơn bác sĩ!",1]
  ],
  speech:{
    t:["我感冒了","Wǒ gǎnmào le","Tôi bị cảm"],
    intro:["昨天晚上我开始不舒服。","Zuótiān wǎnshang wǒ kāishǐ bù shūfu.","Tối hôm qua tôi bắt đầu thấy khó chịu."],
    lines:[
      ["🤕","我<b>头疼</b>，<b>嗓子</b>也疼。","Wǒ <b>tóu téng</b>, <b>sǎngzi</b> yě téng.","Tôi đau đầu, họng cũng đau."],
      ["🤒","今天早上我还<b>发烧</b>了，三十八度。","Jīntiān zǎoshang wǒ hái <b>fāshāo</b> le, sānshíbā dù.","Sáng nay tôi còn bị sốt, ba mươi tám độ."],
      ["🏥","我去<b>医院</b>看病，医生给我<b>检查</b>了一下儿。","Wǒ qù <b>yīyuàn</b> kànbìng, yīshēng gěi wǒ <b>jiǎnchá</b>le yíxiàr.","Tôi đến bệnh viện khám, bác sĩ khám cho tôi một lượt."],
      ["💊","医生说我<b>感冒</b>了，给了我一些<b>药</b>。","Yīshēng shuō wǒ <b>gǎnmào</b> le, gěile wǒ yìxiē <b>yào</b>.","Bác sĩ nói tôi bị cảm, cho tôi một ít thuốc."]
    ],
    end:["现在我要多喝水，好好儿休息。","Xiànzài wǒ yào duō hē shuǐ, hǎohāor xiūxi.","Bây giờ tôi phải uống nhiều nước, nghỉ ngơi cho tốt."]
  },
  tips:[
    "<span class=\"hz\">疼</span> đứng SAU bộ phận cơ thể: <span class=\"hz\">头疼、嗓子疼、肚子疼</span> (đau đầu, đau họng, đau bụng).",
    "<span class=\"hz\">有点儿</span> + tính từ/động từ dùng cho điều không vui, hơi khó chịu: <span class=\"hz\">有点儿发烧、有点儿累</span>. Không nói <span class=\"hz\">有点儿好</span>.",
    "<span class=\"hz\">从……开始</span> = bắt đầu từ…: <span class=\"hz\">从昨天晚上开始的</span>.",
    "<span class=\"hz\">次</span> là lượng từ chỉ số lần, đứng sau số: <span class=\"hz\">一天三次</span> (một ngày ba lần), <span class=\"hz\">去过两次</span> (đã đi hai lần).",
    "<span class=\"hz\">舒服 shūfu、休息 xiūxi、咳嗽 késou</span>: âm tiết thứ hai đọc thanh nhẹ, ngắn và không nhấn.",
    "<span class=\"hz\">医生 yīshēng</span> là bác sĩ (từ chung); <span class=\"hz\">大夫 dàifu</span> là cách gọi bác sĩ trong khẩu ngữ — chữ <span class=\"hz\">大</span> ở đây đọc dài, không đọc dà."
  ],
  home:[
    "Chỉ vào từng bộ phận cơ thể và nói <span class=\"hz\">我……疼</span>: <span class=\"hz\">头、嗓子、肚子、牙</span>.",
    "Đóng vai bác sĩ và bệnh nhân với các câu: <span class=\"hz\">你哪儿不舒服？从什么时候开始的？</span>",
    "Đọc hướng dẫn trên một hộp thuốc ở nhà rồi nói bằng tiếng Trung: <span class=\"hz\">一天吃两次，饭后吃</span>."
  ]
};

window.ZHV.l35 = {
  n:"Bài 35", zh:"你好点儿了吗", py:"Nǐ hǎo diǎnr le ma", vi:"Thăm người ốm", ic:"💐",
  review:"Ôn Bài 34: <span class=\"hz\">我头疼，还有点儿发烧。</span>",
  keys:[
    ["听说你住院了。","Tīngshuō nǐ zhùyuàn le.","Nghe nói bạn phải nằm viện."],
    ["你好点儿了吗？","Nǐ hǎo diǎnr le ma?","Bạn đỡ hơn chưa?"],
    ["好多了，谢谢你来看我。","Hǎo duō le, xièxie nǐ lái kàn wǒ.","Đỡ nhiều rồi, cảm ơn bạn đến thăm mình."],
    ["这是我给你买的花儿。","Zhè shì wǒ gěi nǐ mǎi de huār.","Đây là hoa mình mua cho bạn."],
    ["医生说什么时候能出院？","Yīshēng shuō shénme shíhou néng chūyuàn?","Bác sĩ nói khi nào được ra viện?"],
    ["别着急，好好儿养病。","Bié zháojí, hǎohāor yǎngbìng.","Đừng sốt ruột, cứ dưỡng bệnh cho tốt."],
    ["你想吃什么，我给你做。","Nǐ xiǎng chī shénme, wǒ gěi nǐ zuò.","Bạn muốn ăn gì, mình nấu cho."],
    ["祝你早日恢复健康！","Zhù nǐ zǎorì huīfù jiànkāng!","Chúc bạn sớm bình phục!"]
  ],
  w:[
    ["👂","听说","tīngshuō","nghe nói","<b>听说</b>你病了。","<b>Tīngshuō</b> nǐ bìng le.","Nghe nói bạn bị ốm."],
    ["🏥","住院","zhùyuàn","nằm viện","他<b>住院</b>三天了。","Tā <b>zhùyuàn</b> sān tiān le.","Anh ấy nằm viện ba ngày rồi."],
    ["🚶","出院","chūyuàn","ra viện","我明天<b>出院</b>。","Wǒ míngtiān <b>chūyuàn</b>.","Mai tôi ra viện."],
    ["👍","好多了","hǎo duō le","đỡ nhiều rồi","我今天<b>好多了</b>。","Wǒ jīntiān <b>hǎo duō le</b>.","Hôm nay tôi đỡ nhiều rồi."],
    ["💐","花儿","huār","hoa","这些<b>花儿</b>真香！","Zhèxiē <b>huār</b> zhēn xiāng!","Mấy bông hoa này thơm quá!"],
    ["😟","着急","zháojí","sốt ruột, lo","别<b>着急</b>，慢慢来。","Bié <b>zháojí</b>, mànmàn lái.","Đừng vội, từ từ thôi."],
    ["🛌","养病","yǎngbìng","dưỡng bệnh","你在家<b>养病</b>吧。","Nǐ zài jiā <b>yǎngbìng</b> ba.","Bạn ở nhà dưỡng bệnh nhé."],
    ["💪","健康","jiànkāng","khỏe mạnh, sức khỏe","祝你身体<b>健康</b>！","Zhù nǐ shēntǐ <b>jiànkāng</b>!","Chúc bạn mạnh khỏe!"],
    ["🌅","早日","zǎorì","sớm ngày","祝你<b>早日</b>出院！","Zhù nǐ <b>zǎorì</b> chūyuàn!","Chúc bạn sớm ra viện!"],
    ["👩‍⚕️","护士","hùshi","y tá","<b>护士</b>对我很好。","<b>Hùshi</b> duì wǒ hěn hǎo.","Y tá đối xử với tôi rất tốt."]
  ],
  talk:[
    ["张丽，听说你住院了。你好点儿了吗？","Zhāng Lì, tīngshuō nǐ zhùyuàn le. Nǐ hǎo diǎnr le ma?","Trương Lệ, nghe nói bạn phải nằm viện. Bạn đỡ hơn chưa?",1],
    ["好多了，谢谢你来看我。","Hǎo duō le, xièxie nǐ lái kàn wǒ.","Đỡ nhiều rồi, cảm ơn bạn đến thăm mình.",0],
    ["这是我给你买的花儿。","Zhè shì wǒ gěi nǐ mǎi de huār.","Đây là hoa mình mua cho bạn.",1],
    ["真漂亮！太谢谢你了。","Zhēn piàoliang! Tài xièxie nǐ le.","Đẹp quá! Cảm ơn bạn nhiều lắm.",0],
    ["你还发烧吗？","Nǐ hái fāshāo ma?","Bạn còn sốt không?",1],
    ["不发烧了，就是还有点儿咳嗽。","Bù fāshāo le, jiùshì hái yǒudiǎnr késou.","Hết sốt rồi, chỉ còn hơi ho thôi.",0],
    ["医生说什么时候能出院？","Yīshēng shuō shénme shíhou néng chūyuàn?","Bác sĩ nói khi nào được ra viện?",1],
    ["医生说下个星期。我很想回家。","Yīshēng shuō xià ge xīngqī. Wǒ hěn xiǎng huí jiā.","Bác sĩ nói tuần sau. Mình nhớ nhà lắm.",0],
    ["别着急，好好儿养病。你想吃什么，我给你做。","Bié zháojí, hǎohāor yǎngbìng. Nǐ xiǎng chī shénme, wǒ gěi nǐ zuò.","Đừng sốt ruột, cứ dưỡng bệnh cho tốt. Bạn muốn ăn gì, mình nấu cho.",1],
    ["我想喝你做的鸡汤。","Wǒ xiǎng hē nǐ zuò de jītāng.","Mình muốn uống canh gà bạn nấu.",0],
    ["没问题，明天我给你带来。祝你早日恢复健康！","Méi wèntí, míngtiān wǒ gěi nǐ dàilai. Zhù nǐ zǎorì huīfù jiànkāng!","Không thành vấn đề, mai mình mang đến cho bạn. Chúc bạn sớm bình phục!",1],
    ["谢谢你，秋芽！","Xièxie nǐ, Qiūyá!","Cảm ơn bạn, Thu Ngà!",0]
  ],
  speech:{
    t:["去医院看朋友","Qù yīyuàn kàn péngyou","Vào viện thăm bạn"],
    intro:["我的朋友张丽病了，住院了。","Wǒ de péngyou Zhāng Lì bìng le, zhùyuàn le.","Bạn tôi là Trương Lệ bị ốm, phải nằm viện."],
    lines:[
      ["💐","今天下午我买了一些<b>花儿</b>，去医院看她。","Jīntiān xiàwǔ wǒ mǎile yìxiē <b>huār</b>, qù yīyuàn kàn tā.","Chiều nay tôi mua ít hoa, vào viện thăm bạn ấy."],
      ["👍","她说她已经<b>好多了</b>，不发烧了。","Tā shuō tā yǐjīng <b>hǎo duō le</b>, bù fāshāo le.","Bạn ấy nói đã đỡ nhiều rồi, hết sốt rồi."],
      ["👩‍⚕️","医院的<b>护士</b>和医生都对她很好。","Yīyuàn de <b>hùshi</b> hé yīshēng dōu duì tā hěn hǎo.","Y tá và bác sĩ ở bệnh viện đều đối xử với bạn ấy rất tốt."],
      ["🚶","医生说她下个星期能<b>出院</b>。","Yīshēng shuō tā xià ge xīngqī néng <b>chūyuàn</b>.","Bác sĩ nói tuần sau bạn ấy được ra viện."]
    ],
    end:["我希望她早日恢复健康！","Wǒ xīwàng tā zǎorì huīfù jiànkāng!","Tôi mong bạn ấy sớm bình phục!"]
  },
  tips:[
    "<span class=\"hz\">你好点儿了吗？</span>: <span class=\"hz\">了</span> cuối câu chỉ sự thay đổi (đã đỡ hơn trước chưa). Trả lời: <span class=\"hz\">好多了</span> (đỡ nhiều rồi), <span class=\"hz\">好一点儿了</span> (đỡ một chút rồi).",
    "<span class=\"hz\">不……了</span> = không… nữa: <span class=\"hz\">不发烧了</span> (hết sốt rồi), <span class=\"hz\">不疼了</span> (hết đau rồi).",
    "<span class=\"hz\">别</span> + động từ = đừng…: <span class=\"hz\">别着急、别担心</span>.",
    "<span class=\"hz\">我给你买的花儿</span>: cả cụm <span class=\"hz\">我给你买</span> đứng trước <span class=\"hz\">的</span> để bổ nghĩa cho <span class=\"hz\">花儿</span> (hoa mà tôi mua cho bạn).",
    "<span class=\"hz\">着急</span> đọc zháojí, không đọc zhe; <span class=\"hz\">花儿 huār</span> cuốn lưỡi, đọc thành một âm tiết.",
    "Khi thăm người ốm ở Trung Quốc thường mang hoa quả, sữa hoặc hoa; tránh tặng hoa cúc trắng vì gắn với tang lễ."
  ],
  home:[
    "Gọi điện hỏi thăm một người bạn (thật hoặc tưởng tượng): <span class=\"hz\">听说你病了，你好点儿了吗？</span>",
    "Viết một tấm thiệp ngắn: <span class=\"hz\">祝你早日恢复健康！</span>",
    "Tập nói các câu an ủi: <span class=\"hz\">别着急、好好儿休息、多喝水</span>."
  ]
};

window.ZHV.l36 = {
  n:"Bài 36", zh:"我要回国了", py:"Wǒ yào huí guó le", vi:"Sắp về nước", ic:"✈️",
  review:"Ôn Bài 35: <span class=\"hz\">你好点儿了吗？</span>",
  keys:[
    ["我下个月就要回国了。","Wǒ xià ge yuè jiù yào huí guó le.","Tháng sau tôi về nước rồi."],
    ["时间过得真快！","Shíjiān guò de zhēn kuài!","Thời gian trôi nhanh thật!"],
    ["你在中国住了多长时间？","Nǐ zài Zhōngguó zhùle duō cháng shíjiān?","Bạn sống ở Trung Quốc bao lâu rồi?"],
    ["我在这儿住了五个月了。","Wǒ zài zhèr zhùle wǔ ge yuè le.","Tôi sống ở đây được năm tháng rồi."],
    ["东西都准备好了吗？","Dōngxi dōu zhǔnbèi hǎo le ma?","Đồ đạc chuẩn bị xong hết chưa?"],
    ["还没有，我得去买点儿礼物。","Hái méiyǒu, wǒ děi qù mǎi diǎnr lǐwù.","Chưa, tôi phải đi mua ít quà."],
    ["我会想你们的。","Wǒ huì xiǎng nǐmen de.","Tôi sẽ nhớ các bạn lắm."],
    ["回国以后常给我们打电话。","Huí guó yǐhòu cháng gěi wǒmen dǎ diànhuà.","Về nước rồi nhớ hay gọi điện cho chúng tôi nhé."]
  ],
  w:[
    ["✈️","回国","huí guó","về nước","他明天<b>回国</b>。","Tā míngtiān <b>huí guó</b>.","Mai anh ấy về nước."],
    ["⏳","时间","shíjiān","thời gian","<b>时间</b>过得真快。","<b>Shíjiān</b> guò de zhēn kuài.","Thời gian trôi nhanh thật."],
    ["🎒","准备","zhǔnbèi","chuẩn bị","我在<b>准备</b>考试。","Wǒ zài <b>zhǔnbèi</b> kǎoshì.","Tôi đang chuẩn bị thi."],
    ["🧳","行李","xíngli","hành lý","我的<b>行李</b>很多。","Wǒ de <b>xíngli</b> hěn duō.","Hành lý của tôi rất nhiều."],
    ["🎁","礼物","lǐwù","quà","这是给妈妈的<b>礼物</b>。","Zhè shì gěi māma de <b>lǐwù</b>.","Đây là quà cho mẹ."],
    ["🎫","机票","jīpiào","vé máy bay","我买好<b>机票</b>了。","Wǒ mǎihǎo <b>jīpiào</b> le.","Tôi mua xong vé máy bay rồi."],
    ["⏭️","以后","yǐhòu","sau khi, sau này","下课<b>以后</b>我去买菜。","Xiàkè <b>yǐhòu</b> wǒ qù mǎi cài.","Tan học xong tôi đi chợ."],
    ["💭","想","xiǎng","nhớ","我很<b>想</b>家。","Wǒ hěn <b>xiǎng</b> jiā.","Tôi rất nhớ nhà."],
    ["🔁","常","cháng","thường, hay","你要<b>常</b>来玩儿。","Nǐ yào <b>cháng</b> lái wánr.","Bạn nhớ hay đến chơi nhé."],
    ["❗","得","děi","phải","我<b>得</b>走了。","Wǒ <b>děi</b> zǒu le.","Tôi phải đi rồi."],
    ["🎓","留学","liúxué","du học","她在北京<b>留学</b>。","Tā zài Běijīng <b>liúxué</b>.","Cô ấy du học ở Bắc Kinh."]
  ],
  talk:[
    ["李明，我下个月就要回国了。","Lǐ Míng, wǒ xià ge yuè jiù yào huí guó le.","Lý Minh, tháng sau mình về nước rồi.",1],
    ["真的吗？时间过得真快！你在中国住了多长时间？","Zhēn de ma? Shíjiān guò de zhēn kuài! Nǐ zài Zhōngguó zhùle duō cháng shíjiān?","Thật à? Thời gian trôi nhanh thật! Bạn sống ở Trung Quốc bao lâu rồi?",0],
    ["我在这儿住了五个月了。","Wǒ zài zhèr zhùle wǔ ge yuè le.","Mình sống ở đây được năm tháng rồi.",1],
    ["你什么时候走？机票买好了吗？","Nǐ shénme shíhou zǒu? Jīpiào mǎihǎo le ma?","Khi nào bạn đi? Mua vé máy bay chưa?",0],
    ["买好了，是十五号的。","Mǎihǎo le, shì shíwǔ hào de.","Mua rồi, ngày mười lăm.",1],
    ["东西都准备好了吗？","Dōngxi dōu zhǔnbèi hǎo le ma?","Đồ đạc chuẩn bị xong hết chưa?",0],
    ["还没有，我得去买点儿礼物。","Hái méiyǒu, wǒ děi qù mǎi diǎnr lǐwù.","Chưa, mình phải đi mua ít quà.",1],
    ["我周末陪你去买吧。","Wǒ zhōumò péi nǐ qù mǎi ba.","Cuối tuần mình đi mua cùng bạn nhé.",0],
    ["太好了，谢谢你！我会想你们的。","Tài hǎo le, xièxie nǐ! Wǒ huì xiǎng nǐmen de.","Hay quá, cảm ơn bạn! Mình sẽ nhớ các bạn lắm.",1],
    ["我们也会想你的。回国以后常给我们打电话。","Wǒmen yě huì xiǎng nǐ de. Huí guó yǐhòu cháng gěi wǒmen dǎ diànhuà.","Bọn mình cũng sẽ nhớ bạn. Về nước rồi nhớ hay gọi điện cho bọn mình nhé.",0],
    ["一定！你们也来胡志明市玩儿吧。","Yídìng! Nǐmen yě lái Húzhìmíng Shì wánr ba.","Nhất định rồi! Các bạn cũng đến Thành phố Hồ Chí Minh chơi nhé.",1],
    ["好啊，有机会一定去。","Hǎo a, yǒu jīhuì yídìng qù.","Được chứ, có dịp nhất định sẽ đi.",0]
  ],
  speech:{
    t:["回国以前","Huí guó yǐqián","Trước khi về nước"],
    intro:["我在中国住了五个月了，下个月就要回国了。","Wǒ zài Zhōngguó zhùle wǔ ge yuè le, xià ge yuè jiù yào huí guó le.","Tôi sống ở Trung Quốc được năm tháng rồi, tháng sau sẽ về nước."],
    lines:[
      ["⏳","<b>时间</b>过得真快，五个月过去了。","<b>Shíjiān</b> guò de zhēn kuài, wǔ ge yuè guòqu le.","Thời gian trôi nhanh thật, năm tháng đã qua."],
      ["🧳","这几天我在<b>准备行李</b>。","Zhè jǐ tiān wǒ zài <b>zhǔnbèi xíngli</b>.","Mấy hôm nay tôi đang chuẩn bị hành lý."],
      ["🎁","我还<b>得</b>给家人买一些<b>礼物</b>。","Wǒ hái <b>děi</b> gěi jiārén mǎi yìxiē <b>lǐwù</b>.","Tôi còn phải mua ít quà cho người nhà."],
      ["💭","回国<b>以后</b>，我会<b>想</b>我的中国朋友。","Huí guó <b>yǐhòu</b>, wǒ huì <b>xiǎng</b> wǒ de Zhōngguó péngyou.","Về nước rồi, tôi sẽ nhớ những người bạn Trung Quốc của tôi."]
    ],
    end:["我希望以后还能再来中国！","Wǒ xīwàng yǐhòu hái néng zài lái Zhōngguó!","Tôi mong sau này còn được quay lại Trung Quốc!"]
  },
  tips:[
    "<span class=\"hz\">就要……了 / 快要……了</span> = sắp… rồi: <span class=\"hz\">我下个月就要回国了</span>. Khi có thời gian cụ thể (<span class=\"hz\">下个月、明天</span>) thì dùng <span class=\"hz\">就要</span>, không dùng <span class=\"hz\">快要</span>.",
    "Bổ ngữ trạng thái với <span class=\"hz\">得 de</span>: động từ + <span class=\"hz\">得</span> + lời nhận xét: <span class=\"hz\">过得真快、说得很好</span>.",
    "<span class=\"hz\">住了五个月了</span> (hai chữ 了) = đã ở năm tháng và VẪN đang ở. <span class=\"hz\">住了五个月</span> (một chữ 了) thường là đã ở năm tháng, giờ không ở nữa.",
    "<span class=\"hz\">得 děi</span> = phải (khẩu ngữ): <span class=\"hz\">我得去买礼物</span>. Cùng chữ với <span class=\"hz\">得 de</span> trong <span class=\"hz\">过得快</span> nhưng khác âm, khác nghĩa.",
    "<span class=\"hz\">会……的</span> = chắc chắn sẽ…: <span class=\"hz\">我会想你们的</span>.",
    "<span class=\"hz\">想</span> có hai nghĩa: muốn (<span class=\"hz\">想吃</span>) và nhớ (<span class=\"hz\">想家、想你</span>). Đọc xiǎng: mặt lưỡi nâng cao, môi dẹt, thanh 3 hạ thấp."
  ],
  home:[
    "Kể về một chuyến đi sắp tới bằng <span class=\"hz\">就要……了</span>: <span class=\"hz\">下个星期我就要去……了</span>.",
    "Lập danh sách đồ cần chuẩn bị cho một chuyến đi bằng tiếng Trung: <span class=\"hz\">护照、机票、行李、礼物</span>.",
    "Mỗi khi đi xa, nói với người thân <span class=\"hz\">我会想你的</span>."
  ]
};

window.ZHV.l37 = {
  n:"Bài 37", zh:"真舍不得你走", py:"Zhēn shěbude nǐ zǒu", vi:"Chia tay lưu luyến", ic:"🤗",
  review:"Ôn Bài 36: <span class=\"hz\">我下个月就要回国了。</span>",
  keys:[
    ["真舍不得你走！","Zhēn shěbude nǐ zǒu!","Thật không nỡ để bạn đi!"],
    ["我也舍不得离开你们。","Wǒ yě shěbude líkāi nǐmen.","Mình cũng không nỡ xa các bạn."],
    ["这几个月你帮了我很多忙。","Zhè jǐ ge yuè nǐ bāngle wǒ hěn duō máng.","Mấy tháng qua bạn đã giúp mình rất nhiều."],
    ["别客气，我们是好朋友嘛。","Bié kèqi, wǒmen shì hǎo péngyou ma.","Đừng khách sáo, chúng mình là bạn tốt mà."],
    ["我们一起拍张照吧。","Wǒmen yìqǐ pāi zhāng zhào ba.","Chúng mình cùng chụp một tấm ảnh nhé."],
    ["我们要常联系。","Wǒmen yào cháng liánxì.","Chúng mình phải thường xuyên liên lạc nhé."],
    ["有空儿来越南玩儿。","Yǒu kòngr lái Yuènán wánr.","Rảnh thì sang Việt Nam chơi nhé."],
    ["我们一定会再见面的！","Wǒmen yídìng huì zài jiànmiàn de!","Chúng mình nhất định sẽ gặp lại!"]
  ],
  w:[
    ["🥺","舍不得","shěbude","không nỡ, luyến tiếc","我<b>舍不得</b>走。","Wǒ <b>shěbude</b> zǒu.","Tôi không nỡ đi."],
    ["🚶‍♀️","离开","líkāi","rời khỏi, xa","他<b>离开</b>北京了。","Tā <b>líkāi</b> Běijīng le.","Anh ấy rời Bắc Kinh rồi."],
    ["🤝","帮忙","bāngmáng","giúp đỡ","谢谢你<b>帮忙</b>！","Xièxie nǐ <b>bāngmáng</b>!","Cảm ơn bạn đã giúp!"],
    ["📱","联系","liánxì","liên lạc","我们常<b>联系</b>吧。","Wǒmen cháng <b>liánxì</b> ba.","Chúng mình hay liên lạc nhé."],
    ["📷","拍照","pāizhào","chụp ảnh","这儿可以<b>拍照</b>吗？","Zhèr kěyǐ <b>pāizhào</b> ma?","Ở đây có được chụp ảnh không?"],
    ["🕐","空儿","kòngr","thời gian rảnh","你明天有<b>空儿</b>吗？","Nǐ míngtiān yǒu <b>kòngr</b> ma?","Mai bạn có rảnh không?"],
    ["👋","见面","jiànmiàn","gặp mặt","我们在哪儿<b>见面</b>？","Wǒmen zài nǎr <b>jiànmiàn</b>?","Chúng mình gặp nhau ở đâu?"],
    ["✔️","一定","yídìng","nhất định","我<b>一定</b>来。","Wǒ <b>yídìng</b> lái.","Tôi nhất định sẽ đến."],
    ["😢","难过","nánguò","buồn","别<b>难过</b>了。","Bié <b>nánguò</b> le.","Đừng buồn nữa."],
    ["😭","哭","kū","khóc","她<b>哭</b>了。","Tā <b>kū</b> le.","Cô ấy khóc rồi."]
  ],
  talk:[
    ["秋芽，你明天就走了。真舍不得你走！","Qiūyá, nǐ míngtiān jiù zǒu le. Zhēn shěbude nǐ zǒu!","Thu Ngà, mai bạn đi rồi. Thật không nỡ để bạn đi!",0],
    ["我也舍不得离开你们。这几个月你帮了我很多忙。","Wǒ yě shěbude líkāi nǐmen. Zhè jǐ ge yuè nǐ bāngle wǒ hěn duō máng.","Mình cũng không nỡ xa các bạn. Mấy tháng qua bạn đã giúp mình rất nhiều.",1],
    ["别客气，我们是好朋友嘛。","Bié kèqi, wǒmen shì hǎo péngyou ma.","Đừng khách sáo, chúng mình là bạn tốt mà.",0],
    ["你看，我都要哭了。","Nǐ kàn, wǒ dōu yào kū le.","Bạn xem, mình sắp khóc rồi đây.",1],
    ["别难过，以后还有机会。","Bié nánguò, yǐhòu hái yǒu jīhuì.","Đừng buồn, sau này vẫn còn dịp mà.",0],
    ["对！我们一起拍张照吧。","Duì! Wǒmen yìqǐ pāi zhāng zhào ba.","Đúng rồi! Chúng mình cùng chụp một tấm ảnh nhé.",1],
    ["好啊。李明，帮我们拍一张！","Hǎo a. Lǐ Míng, bāng wǒmen pāi yì zhāng!","Được đó. Lý Minh, chụp giúp bọn mình một tấm!",0],
    ["回国以后，我会把照片发给你们。","Huí guó yǐhòu, wǒ huì bǎ zhàopiàn fā gěi nǐmen.","Về nước rồi, mình sẽ gửi ảnh cho các bạn.",1],
    ["好，我们要常联系。","Hǎo, wǒmen yào cháng liánxì.","Ừ, chúng mình phải thường xuyên liên lạc nhé.",0],
    ["一定！有空儿来越南玩儿。","Yídìng! Yǒu kòngr lái Yuènán wánr.","Nhất định rồi! Rảnh thì sang Việt Nam chơi nhé.",1],
    ["好，有机会我一定去。","Hǎo, yǒu jīhuì wǒ yídìng qù.","Ừ, có dịp mình nhất định sẽ đi.",0],
    ["我们一定会再见面的！","Wǒmen yídìng huì zài jiànmiàn de!","Chúng mình nhất định sẽ gặp lại!",1]
  ],
  speech:{
    t:["和朋友告别","Hé péngyou gàobié","Chia tay bạn bè"],
    intro:["明天我就要离开中国了。","Míngtiān wǒ jiù yào líkāi Zhōngguó le.","Ngày mai tôi sẽ rời Trung Quốc."],
    lines:[
      ["🥺","我真<b>舍不得</b>我的中国朋友。","Wǒ zhēn <b>shěbude</b> wǒ de Zhōngguó péngyou.","Tôi thật không nỡ xa những người bạn Trung Quốc."],
      ["🤝","这几个月，李明和张丽<b>帮</b>了我很多<b>忙</b>。","Zhè jǐ ge yuè, Lǐ Míng hé Zhāng Lì <b>bāng</b>le wǒ hěn duō <b>máng</b>.","Mấy tháng qua, Lý Minh và Trương Lệ đã giúp tôi rất nhiều."],
      ["📷","今天我们一起吃饭，还<b>拍照</b>了。","Jīntiān wǒmen yìqǐ chīfàn, hái <b>pāizhào</b> le.","Hôm nay chúng tôi cùng ăn cơm, còn chụp ảnh nữa."],
      ["📱","我们说好了，以后要常<b>联系</b>。","Wǒmen shuōhǎo le, yǐhòu yào cháng <b>liánxì</b>.","Chúng tôi đã hẹn nhau, sau này phải thường xuyên liên lạc."]
    ],
    end:["朋友们，我们一定会再见面的！","Péngyoumen, wǒmen yídìng huì zài jiànmiàn de!","Các bạn ơi, chúng ta nhất định sẽ gặp lại!"]
  },
  tips:[
    "<span class=\"hz\">舍不得 shěbude</span> = không nỡ, tiếc không muốn rời; ngược lại là <span class=\"hz\">舍得</span>. Chữ <span class=\"hz\">得</span> ở đây đọc nhẹ \"de\".",
    "<span class=\"hz\">帮忙</span> là động từ ly hợp, có thể chen chữ vào giữa: <span class=\"hz\">帮了我很多忙、帮个忙</span>. Không nói <span class=\"hz\">帮忙我</span>; nói <span class=\"hz\">帮我</span> hoặc <span class=\"hz\">帮我的忙</span>.",
    "<span class=\"hz\">见面</span> cũng là động từ ly hợp: nói <span class=\"hz\">跟你见面</span>, không nói <span class=\"hz\">见面你</span>.",
    "<span class=\"hz\">嘛</span> cuối câu nhấn một điều hiển nhiên, giống \"mà\" trong tiếng Việt: <span class=\"hz\">我们是好朋友嘛</span>.",
    "Câu chữ <span class=\"hz\">把</span>: <span class=\"hz\">把</span> + đồ vật + động từ + phần sau, để nói mình xử lý đồ vật đó thế nào: <span class=\"hz\">我会把照片发给你们</span> (tôi sẽ gửi ảnh cho các bạn).",
    "<span class=\"hz\">空儿 kòngr</span> (thời gian rảnh) đọc thanh 4, khác <span class=\"hz\">空 kōng</span> (trống rỗng) thanh 1."
  ],
  home:[
    "Viết một tin nhắn chia tay ngắn cho một người bạn: <span class=\"hz\">真舍不得你走，我们要常联系！</span>",
    "Tập nói câu có <span class=\"hz\">把</span>: <span class=\"hz\">我把照片发给你、我把书给你</span>.",
    "Nhớ lại một lần chia tay của mình và kể lại bằng 3 câu tiếng Trung."
  ]
};

window.ZHV.l38 = {
  n:"Bài 38", zh:"这是我的一点儿心意", py:"Zhè shì wǒ de yìdiǎnr xīnyì", vi:"Tặng quà", ic:"🎁",
  review:"Ôn Bài 37: <span class=\"hz\">真舍不得你走！</span>",
  keys:[
    ["这是我的一点儿心意。","Zhè shì wǒ de yìdiǎnr xīnyì.","Đây là chút lòng thành của tôi."],
    ["你太客气了！","Nǐ tài kèqi le!","Bạn khách sáo quá!"],
    ["我可以打开看看吗？","Wǒ kěyǐ dǎkāi kànkan ma?","Tôi mở ra xem được không?"],
    ["这是越南的特产。","Zhè shì Yuènán de tèchǎn.","Đây là đặc sản Việt Nam."],
    ["真漂亮，我很喜欢！","Zhēn piàoliang, wǒ hěn xǐhuan!","Đẹp quá, tôi rất thích!"],
    ["你怎么知道我喜欢这个？","Nǐ zěnme zhīdào wǒ xǐhuan zhège?","Sao bạn biết tôi thích cái này?"],
    ["这本书送给你做个纪念。","Zhè běn shū sòng gěi nǐ zuò ge jìniàn.","Cuốn sách này tặng bạn làm kỷ niệm."],
    ["我会好好儿保存的。","Wǒ huì hǎohāor bǎocún de.","Tôi sẽ giữ gìn cẩn thận."]
  ],
  w:[
    ["❤️","心意","xīnyì","tấm lòng, lòng thành","这是我的<b>心意</b>。","Zhè shì wǒ de <b>xīnyì</b>.","Đây là tấm lòng của tôi."],
    ["🤲","送","sòng","tặng","我<b>送</b>你一本书。","Wǒ <b>sòng</b> nǐ yì běn shū.","Tôi tặng bạn một cuốn sách."],
    ["📦","打开","dǎkāi","mở ra","请<b>打开</b>窗户。","Qǐng <b>dǎkāi</b> chuānghu.","Làm ơn mở cửa sổ ra."],
    ["🍯","特产","tèchǎn","đặc sản","这是北京<b>特产</b>。","Zhè shì Běijīng <b>tèchǎn</b>.","Đây là đặc sản Bắc Kinh."],
    ["🏅","纪念","jìniàn","kỷ niệm","送你做个<b>纪念</b>。","Sòng nǐ zuò ge <b>jìniàn</b>.","Tặng bạn làm kỷ niệm."],
    ["🗄️","保存","bǎocún","giữ gìn, cất giữ","这张照片我会<b>保存</b>。","Zhè zhāng zhàopiàn wǒ huì <b>bǎocún</b>.","Tấm ảnh này tôi sẽ giữ gìn."],
    ["☕","咖啡","kāfēi","cà phê","越南<b>咖啡</b>很香。","Yuènán <b>kāfēi</b> hěn xiāng.","Cà phê Việt Nam rất thơm."],
    ["🧣","丝巾","sījīn","khăn lụa","这条<b>丝巾</b>真漂亮。","Zhè tiáo <b>sījīn</b> zhēn piàoliang.","Chiếc khăn lụa này đẹp quá."],
    ["🙏","收下","shōuxià","nhận lấy","请你<b>收下</b>吧。","Qǐng nǐ <b>shōuxià</b> ba.","Bạn nhận cho tôi nhé."],
    ["😊","客气","kèqi","khách sáo","你别<b>客气</b>。","Nǐ bié <b>kèqi</b>.","Bạn đừng khách sáo."]
  ],
  talk:[
    ["王老师，这是我的一点儿心意，请您收下。","Wáng lǎoshī, zhè shì wǒ de yìdiǎnr xīnyì, qǐng nín shōuxià.","Thưa cô Vương, đây là chút lòng thành của em, mời cô nhận cho.",1],
    ["你太客气了！是什么？","Nǐ tài kèqi le! Shì shénme?","Em khách sáo quá! Cái gì thế?",0],
    ["是越南咖啡和一条丝巾。","Shì Yuènán kāfēi hé yì tiáo sījīn.","Là cà phê Việt Nam và một chiếc khăn lụa ạ.",1],
    ["我可以打开看看吗？","Wǒ kěyǐ dǎkāi kànkan ma?","Cô mở ra xem được không?",0],
    ["当然可以。","Dāngrán kěyǐ.","Tất nhiên là được ạ.",1],
    ["真漂亮，我很喜欢！","Zhēn piàoliang, wǒ hěn xǐhuan!","Đẹp quá, cô rất thích!",0],
    ["这种咖啡是越南的特产，很香。","Zhè zhǒng kāfēi shì Yuènán de tèchǎn, hěn xiāng.","Loại cà phê này là đặc sản Việt Nam, thơm lắm ạ.",1],
    ["我最喜欢喝咖啡了。你怎么知道我喜欢这个？","Wǒ zuì xǐhuan hē kāfēi le. Nǐ zěnme zhīdào wǒ xǐhuan zhège?","Cô thích uống cà phê nhất đấy. Sao em biết cô thích cái này?",0],
    ["上课的时候，您常常喝咖啡。","Shàngkè de shíhou, nín chángcháng hē kāfēi.","Lúc lên lớp, cô hay uống cà phê mà.",1],
    ["哈哈，谢谢你！这本书送给你做个纪念。","Hāhā, xièxie nǐ! Zhè běn shū sòng gěi nǐ zuò ge jìniàn.","Ha ha, cảm ơn em! Cuốn sách này tặng em làm kỷ niệm.",0],
    ["谢谢老师！我会好好儿保存的。","Xièxie lǎoshī! Wǒ huì hǎohāor bǎocún de.","Em cảm ơn cô! Em sẽ giữ gìn cẩn thận.",1],
    ["回国以后也要好好儿学习汉语啊！","Huí guó yǐhòu yě yào hǎohāor xuéxí Hànyǔ a!","Về nước rồi cũng phải chăm học tiếng Trung nhé!",0]
  ],
  speech:{
    t:["送礼物","Sòng lǐwù","Tặng quà"],
    intro:["回国以前，我给中国朋友准备了一些礼物。","Huí guó yǐqián, wǒ gěi Zhōngguó péngyou zhǔnbèile yìxiē lǐwù.","Trước khi về nước, tôi chuẩn bị ít quà cho các bạn Trung Quốc."],
    lines:[
      ["☕","我<b>送</b>给王老师越南<b>咖啡</b>。","Wǒ <b>sòng</b> gěi Wáng lǎoshī Yuènán <b>kāfēi</b>.","Tôi tặng cô Vương cà phê Việt Nam."],
      ["🧣","我还送给她一条<b>丝巾</b>。","Wǒ hái sòng gěi tā yì tiáo <b>sījīn</b>.","Tôi còn tặng cô một chiếc khăn lụa."],
      ["🍯","我送给张丽和李明越南的<b>特产</b>。","Wǒ sòng gěi Zhāng Lì hé Lǐ Míng Yuènán de <b>tèchǎn</b>.","Tôi tặng Trương Lệ và Lý Minh đặc sản Việt Nam."],
      ["📖","王老师送我一本书做<b>纪念</b>，我会好好儿<b>保存</b>。","Wáng lǎoshī sòng wǒ yì běn shū zuò <b>jìniàn</b>, wǒ huì hǎohāor <b>bǎocún</b>.","Cô Vương tặng tôi một cuốn sách làm kỷ niệm, tôi sẽ giữ gìn cẩn thận."]
    ],
    end:["礼物不贵，是我的一点儿心意。","Lǐwù bú guì, shì wǒ de yìdiǎnr xīnyì.","Quà không đắt, chỉ là chút lòng thành của tôi."]
  },
  tips:[
    "<span class=\"hz\">一点儿心意</span> = chút lòng thành — cách nói khiêm tốn khi tặng quà. Người nhận thường đáp <span class=\"hz\">你太客气了！</span>",
    "<span class=\"hz\">送</span> + người + vật, hoặc <span class=\"hz\">送给</span> + người + vật: <span class=\"hz\">我送你一本书 / 我送给你一本书</span>. Cũng có thể nói <span class=\"hz\">这本书送给你</span>.",
    "Động từ lặp lại <span class=\"hz\">看看、试试</span> làm câu nhẹ nhàng, nghĩa là \"…thử xem\"; chữ lặp thứ hai đọc nhẹ.",
    "Lượng từ: <span class=\"hz\">一条丝巾</span> (vật dài, mềm), <span class=\"hz\">一本书</span> (sách), <span class=\"hz\">一盒咖啡</span> (hộp).",
    "<span class=\"hz\">心意 xīnyì</span>: thanh 1 rồi thanh 4; <span class=\"hz\">特产 tèchǎn</span>: \"t\" bật hơi, <span class=\"hz\">产</span> \"ch\" uốn lưỡi và bật hơi.",
    "Văn hóa: người Trung Quốc thường không mở quà ngay trước mặt người tặng; muốn mở thì hỏi <span class=\"hz\">我可以打开看看吗？</span> Tránh tặng đồng hồ treo tường vì <span class=\"hz\">送钟</span> đồng âm với <span class=\"hz\">送终</span> (lo hậu sự)."
  ],
  home:[
    "Chọn một món quà Việt Nam để tặng bạn người Trung Quốc, tập nói: <span class=\"hz\">这是越南的特产，是我的一点儿心意。</span>",
    "Tập đáp lời khi nhận quà: <span class=\"hz\">你太客气了！我可以打开看看吗？真漂亮！</span>",
    "Kể tên 5 đặc sản Việt Nam bằng tiếng Trung, ví dụ <span class=\"hz\">咖啡、茶、芒果</span>."
  ]
};

window.ZHV.l39 = {
  n:"Bài 39", zh:"不能送你去机场了", py:"Bù néng sòng nǐ qù jīchǎng le", vi:"Không tiễn bạn được", ic:"😔",
  review:"Ôn Bài 38: <span class=\"hz\">这是我的一点儿心意。</span>",
  keys:[
    ["你是几号的飞机？","Nǐ shì jǐ hào de fēijī?","Bạn bay ngày mấy?"],
    ["真不好意思，我不能送你去机场了。","Zhēn bù hǎoyìsi, wǒ bù néng sòng nǐ qù jīchǎng le.","Thật ngại quá, mình không tiễn bạn ra sân bay được rồi."],
    ["那天我要去上海出差。","Nà tiān wǒ yào qù Shànghǎi chūchāi.","Hôm đó mình phải đi công tác Thượng Hải."],
    ["没关系，你忙你的吧。","Méi guānxi, nǐ máng nǐ de ba.","Không sao, bạn cứ lo việc của bạn đi."],
    ["我请张丽送你，好吗？","Wǒ qǐng Zhāng Lì sòng nǐ, hǎo ma?","Mình nhờ Trương Lệ tiễn bạn, được không?"],
    ["不用麻烦了，我自己打车去。","Búyòng máfan le, wǒ zìjǐ dǎchē qù.","Không cần phiền đâu, mình tự bắt tắc-xi đi."],
    ["到了以后给我发个短信。","Dàole yǐhòu gěi wǒ fā ge duǎnxìn.","Đến nơi rồi nhắn tin cho mình nhé."],
    ["你放心吧！","Nǐ fàngxīn ba!","Bạn yên tâm đi!"]
  ],
  w:[
    ["🛫","机场","jīchǎng","sân bay","<b>机场</b>离这儿很远。","<b>Jīchǎng</b> lí zhèr hěn yuǎn.","Sân bay cách đây rất xa."],
    ["👋","送","sòng","tiễn, đưa (ai đi)","我<b>送</b>你回家。","Wǒ <b>sòng</b> nǐ huí jiā.","Tôi đưa bạn về nhà."],
    ["💼","出差","chūchāi","đi công tác","爸爸去<b>出差</b>了。","Bàba qù <b>chūchāi</b> le.","Bố đi công tác rồi."],
    ["😅","不好意思","bù hǎoyìsi","ngại quá, xin lỗi","<b>不好意思</b>，我来晚了。","<b>Bù hǎoyìsi</b>, wǒ lái wǎn le.","Ngại quá, tôi đến muộn."],
    ["😓","麻烦","máfan","làm phiền, phiền","<b>麻烦</b>你了！","<b>Máfan</b> nǐ le!","Làm phiền bạn rồi!"],
    ["🚕","打车","dǎchē","bắt tắc-xi","我们<b>打车</b>去吧。","Wǒmen <b>dǎchē</b> qù ba.","Chúng mình bắt tắc-xi đi nhé."],
    ["🙋","自己","zìjǐ","tự mình","我<b>自己</b>去。","Wǒ <b>zìjǐ</b> qù.","Tôi tự đi."],
    ["✉️","短信","duǎnxìn","tin nhắn","我给你发<b>短信</b>。","Wǒ gěi nǐ fā <b>duǎnxìn</b>.","Tôi nhắn tin cho bạn."],
    ["😌","放心","fàngxīn","yên tâm","妈妈，你<b>放心</b>吧。","Māma, nǐ <b>fàngxīn</b> ba.","Mẹ ơi, mẹ yên tâm đi."],
    ["✈️","起飞","qǐfēi","cất cánh","飞机十点<b>起飞</b>。","Fēijī shí diǎn <b>qǐfēi</b>.","Máy bay cất cánh lúc mười giờ."],
    ["🛬","航班","hángbān","chuyến bay","我的<b>航班</b>晚点了。","Wǒ de <b>hángbān</b> wǎndiǎn le.","Chuyến bay của tôi bị trễ."]
  ],
  talk:[
    ["喂，秋芽，你是几号的飞机？","Wéi, Qiūyá, nǐ shì jǐ hào de fēijī?","A lô, Thu Ngà, bạn bay ngày mấy?",0],
    ["十五号上午十点的。","Shíwǔ hào shàngwǔ shí diǎn de.","Mười giờ sáng ngày mười lăm.",1],
    ["真不好意思，我不能送你去机场了。","Zhēn bù hǎoyìsi, wǒ bù néng sòng nǐ qù jīchǎng le.","Thật ngại quá, mình không tiễn bạn ra sân bay được rồi.",0],
    ["怎么了？","Zěnme le?","Sao thế?",1],
    ["那天我要去上海出差。","Nà tiān wǒ yào qù Shànghǎi chūchāi.","Hôm đó mình phải đi công tác Thượng Hải.",0],
    ["没关系，你忙你的吧。","Méi guānxi, nǐ máng nǐ de ba.","Không sao, bạn cứ lo việc của bạn đi.",1],
    ["我请张丽送你，好吗？","Wǒ qǐng Zhāng Lì sòng nǐ, hǎo ma?","Mình nhờ Trương Lệ tiễn bạn, được không?",0],
    ["不用麻烦了，我自己打车去。","Búyòng máfan le, wǒ zìjǐ dǎchē qù.","Không cần phiền đâu, mình tự bắt tắc-xi đi.",1],
    ["那你的行李多吗？重不重？","Nà nǐ de xíngli duō ma? Zhòng bu zhòng?","Thế hành lý của bạn có nhiều không? Có nặng không?",0],
    ["不太多，就两个箱子。","Bú tài duō, jiù liǎng ge xiāngzi.","Không nhiều lắm, chỉ hai cái vali.",1],
    ["好吧。到了以后给我发个短信。","Hǎo ba. Dàole yǐhòu gěi wǒ fā ge duǎnxìn.","Thôi được. Đến nơi rồi nhắn tin cho mình nhé.",0],
    ["你放心吧！","Nǐ fàngxīn ba!","Bạn yên tâm đi!",1]
  ],
  speech:{
    t:["一个人去机场","Yí ge rén qù jīchǎng","Một mình ra sân bay"],
    intro:["我是十五号上午的飞机。","Wǒ shì shíwǔ hào shàngwǔ de fēijī.","Tôi bay sáng ngày mười lăm."],
    lines:[
      ["💼","李明那天要去<b>出差</b>，不能<b>送</b>我。","Lǐ Míng nà tiān yào qù <b>chūchāi</b>, bù néng <b>sòng</b> wǒ.","Hôm đó Lý Minh phải đi công tác, không tiễn tôi được."],
      ["😅","他觉得很<b>不好意思</b>，我说没关系。","Tā juéde hěn <b>bù hǎoyìsi</b>, wǒ shuō méi guānxi.","Anh ấy thấy rất ngại, tôi bảo không sao."],
      ["🚕","我不想<b>麻烦</b>朋友，我自己<b>打车</b>去。","Wǒ bù xiǎng <b>máfan</b> péngyou, wǒ zìjǐ <b>dǎchē</b> qù.","Tôi không muốn làm phiền bạn bè, tôi tự bắt tắc-xi đi."],
      ["✉️","到了机场以后，我会给他发<b>短信</b>。","Dàole jīchǎng yǐhòu, wǒ huì gěi tā fā <b>duǎnxìn</b>.","Đến sân bay rồi, tôi sẽ nhắn tin cho anh ấy."]
    ],
    end:["朋友们，你们放心吧！","Péngyoumen, nǐmen fàngxīn ba!","Các bạn ơi, cứ yên tâm nhé!"]
  },
  tips:[
    "<span class=\"hz\">送</span> có hai nghĩa: tặng (<span class=\"hz\">送礼物</span>) và tiễn, đưa (<span class=\"hz\">送你去机场、送你回家</span>).",
    "<span class=\"hz\">不能……了</span>: <span class=\"hz\">了</span> cuối câu báo kế hoạch đã thay đổi — trước định tiễn, giờ không tiễn được nữa.",
    "<span class=\"hz\">你是几号的飞机？</span> là cách hỏi ngắn gọn trong khẩu ngữ = chuyến bay của bạn ngày mấy. Trả lời: <span class=\"hz\">十五号的</span>.",
    "<span class=\"hz\">你忙你的吧</span> = bạn cứ lo việc của bạn đi — câu thân mật để người kia khỏi áy náy.",
    "<span class=\"hz\">不好意思</span> (ngại quá) nhẹ hơn <span class=\"hz\">对不起</span> (xin lỗi). Đọc bù hǎoyìsi, chữ <span class=\"hz\">思</span> đọc nhẹ.",
    "<span class=\"hz\">出差 chūchāi</span>: hai âm \"ch\" uốn lưỡi bật hơi liền nhau; chữ <span class=\"hz\">差</span> ở đây đọc chāi, không đọc chà."
  ],
  home:[
    "Đóng vai gọi điện xin lỗi vì không đi được: <span class=\"hz\">真不好意思，我不能……了，因为……。</span>",
    "Tập đáp lời lịch sự: <span class=\"hz\">没关系、不用麻烦了、你放心吧</span>.",
    "Khi đi xa đến nơi, nhắn cho người thân một câu tiếng Trung: <span class=\"hz\">我到了，放心吧！</span>"
  ]
};

window.ZHV.l40 = {
  n:"Bài 40", zh:"祝你一路平安", py:"Zhù nǐ yílù píng'ān", vi:"Chúc lên đường bình an", ic:"🛫",
  review:"Ôn Bài 39: <span class=\"hz\">我不能送你去机场了。</span>",
  keys:[
    ["你的行李都托运了吗？","Nǐ de xíngli dōu tuōyùn le ma?","Hành lý của bạn ký gửi hết chưa?"],
    ["托运了，这是我的登机牌。","Tuōyùn le, zhè shì wǒ de dēngjīpái.","Ký gửi rồi, đây là thẻ lên máy bay của mình."],
    ["离起飞还有一个小时。","Lí qǐfēi hái yǒu yí ge xiǎoshí.","Còn một tiếng nữa là máy bay cất cánh."],
    ["谢谢你来送我。","Xièxie nǐ lái sòng wǒ.","Cảm ơn bạn đã đến tiễn mình."],
    ["到了越南，替我问你家人好。","Dàole Yuènán, tì wǒ wèn nǐ jiārén hǎo.","Về đến Việt Nam, cho mình gửi lời hỏi thăm gia đình bạn."],
    ["欢迎你们来越南！","Huānyíng nǐmen lái Yuènán!","Chào đón các bạn sang Việt Nam!"],
    ["时间不早了，你快进去吧。","Shíjiān bù zǎo le, nǐ kuài jìnqu ba.","Không còn sớm nữa, bạn mau vào đi."],
    ["祝你一路平安！","Zhù nǐ yílù píng'ān!","Chúc bạn lên đường bình an!"]
  ],
  w:[
    ["🌈","一路平安","yílù píng'ān","thượng lộ bình an","祝你<b>一路平安</b>！","Zhù nǐ <b>yílù píng'ān</b>!","Chúc bạn thượng lộ bình an!"],
    ["🧳","托运","tuōyùn","ký gửi (hành lý)","这个箱子要<b>托运</b>。","Zhège xiāngzi yào <b>tuōyùn</b>.","Cái vali này phải ký gửi."],
    ["🎟️","登机牌","dēngjīpái","thẻ lên máy bay","请拿好<b>登机牌</b>。","Qǐng náhǎo <b>dēngjīpái</b>.","Xin cầm kỹ thẻ lên máy bay."],
    ["⏰","小时","xiǎoshí","tiếng, giờ đồng hồ","我等了一个<b>小时</b>。","Wǒ děngle yí ge <b>xiǎoshí</b>.","Tôi đã đợi một tiếng."],
    ["📏","离","lí","cách (thời gian, khoảng cách)","<b>离</b>上课还有五分钟。","<b>Lí</b> shàngkè hái yǒu wǔ fēnzhōng.","Còn năm phút nữa là vào học."],
    ["🔄","替","tì","thay cho","请<b>替</b>我谢谢他。","Qǐng <b>tì</b> wǒ xièxie tā.","Xin thay tôi cảm ơn anh ấy."],
    ["👋","问好","wènhǎo","hỏi thăm, gửi lời chào","请向你妈妈<b>问好</b>。","Qǐng xiàng nǐ māma <b>wènhǎo</b>.","Cho tôi gửi lời hỏi thăm mẹ bạn."],
    ["🚪","进去","jìnqu","đi vào (trong đó)","我们<b>进去</b>吧。","Wǒmen <b>jìnqu</b> ba.","Chúng mình vào trong đi."],
    ["🔍","安检","ānjiǎn","kiểm tra an ninh","<b>安检</b>的人很多。","<b>Ānjiǎn</b> de rén hěn duō.","Chỗ kiểm tra an ninh rất đông người."],
    ["💖","保重","bǎozhòng","giữ gìn sức khỏe","你多<b>保重</b>！","Nǐ duō <b>bǎozhòng</b>!","Bạn giữ gìn sức khỏe nhé!"],
    ["🍀","顺利","shùnlì","thuận lợi","祝你工作<b>顺利</b>！","Zhù nǐ gōngzuò <b>shùnlì</b>!","Chúc bạn công việc thuận lợi!"]
  ],
  talk:[
    ["秋芽，你的行李都托运了吗？","Qiūyá, nǐ de xíngli dōu tuōyùn le ma?","Thu Ngà, hành lý của bạn ký gửi hết chưa?",0],
    ["托运了，这是我的登机牌。","Tuōyùn le, zhè shì wǒ de dēngjīpái.","Ký gửi rồi, đây là thẻ lên máy bay của mình.",1],
    ["离起飞还有多长时间？","Lí qǐfēi hái yǒu duō cháng shíjiān?","Còn bao lâu nữa thì cất cánh?",0],
    ["离起飞还有一个小时。谢谢你来送我。","Lí qǐfēi hái yǒu yí ge xiǎoshí. Xièxie nǐ lái sòng wǒ.","Còn một tiếng nữa là cất cánh. Cảm ơn bạn đã đến tiễn mình.",1],
    ["别客气。到了越南，替我问你家人好。","Bié kèqi. Dàole Yuènán, tì wǒ wèn nǐ jiārén hǎo.","Đừng khách sáo. Về đến Việt Nam, cho mình gửi lời hỏi thăm gia đình bạn.",0],
    ["好的。欢迎你们来越南！我带你们在胡志明市玩儿。","Hǎo de. Huānyíng nǐmen lái Yuènán! Wǒ dài nǐmen zài Húzhìmíng Shì wánr.","Ừ. Chào đón các bạn sang Việt Nam! Mình sẽ dẫn các bạn đi chơi ở Thành phố Hồ Chí Minh.",1],
    ["太好了！明年我们一定去。","Tài hǎo le! Míngnián wǒmen yídìng qù.","Tuyệt quá! Sang năm bọn mình nhất định sẽ đi.",0],
    ["李明呢？他出差回来了吗？","Lǐ Míng ne? Tā chūchāi huílai le ma?","Còn Lý Minh thì sao? Anh ấy đi công tác về chưa?",1],
    ["还没有。他让我对你说：多保重！","Hái méiyǒu. Tā ràng wǒ duì nǐ shuō: duō bǎozhòng!","Chưa. Anh ấy nhờ mình nói với bạn: giữ gìn sức khỏe nhé!",0],
    ["你们也多保重！","Nǐmen yě duō bǎozhòng!","Các bạn cũng giữ gìn sức khỏe nhé!",1],
    ["时间不早了，你快进去吧。祝你一路平安！","Shíjiān bù zǎo le, nǐ kuài jìnqu ba. Zhù nǐ yílù píng'ān!","Không còn sớm nữa, bạn mau vào đi. Chúc bạn lên đường bình an!",0],
    ["谢谢！再见！","Xièxie! Zàijiàn!","Cảm ơn! Tạm biệt!",1]
  ],
  speech:{
    t:["再见了，中国！","Zàijiàn le, Zhōngguó!","Tạm biệt Trung Quốc!"],
    intro:["今天我要坐飞机回胡志明市了。","Jīntiān wǒ yào zuò fēijī huí Húzhìmíng Shì le.","Hôm nay tôi đi máy bay về Thành phố Hồ Chí Minh."],
    lines:[
      ["🧳","在机场，我<b>托运</b>了行李，拿到了<b>登机牌</b>。","Zài jīchǎng, wǒ <b>tuōyùn</b>le xíngli, nádàole <b>dēngjīpái</b>.","Ở sân bay, tôi ký gửi hành lý, nhận thẻ lên máy bay."],
      ["👭","张丽来送我，她让我向家人<b>问好</b>。","Zhāng Lì lái sòng wǒ, tā ràng wǒ xiàng jiārén <b>wènhǎo</b>.","Trương Lệ đến tiễn tôi, bạn ấy nhờ tôi gửi lời hỏi thăm gia đình."],
      ["⏰","<b>离</b>起飞还有一个<b>小时</b>，我们聊了很多。","<b>Lí</b> qǐfēi hái yǒu yí ge <b>xiǎoshí</b>, wǒmen liáole hěn duō.","Còn một tiếng nữa mới cất cánh, chúng tôi trò chuyện rất nhiều."],
      ["🔍","最后，我和她说再见，进去<b>安检</b>了。","Zuìhòu, wǒ hé tā shuō zàijiàn, jìnqu <b>ānjiǎn</b> le.","Cuối cùng, tôi chào tạm biệt bạn ấy rồi vào kiểm tra an ninh."],
      ["🍀","中国的朋友们，谢谢你们！祝你们一切<b>顺利</b>！","Zhōngguó de péngyoumen, xièxie nǐmen! Zhù nǐmen yíqiè <b>shùnlì</b>!","Các bạn Trung Quốc ơi, cảm ơn các bạn! Chúc các bạn mọi việc thuận lợi!"]
    ],
    end:["我们越南见！","Wǒmen Yuènán jiàn!","Hẹn gặp lại ở Việt Nam!"]
  },
  tips:[
    "<span class=\"hz\">离</span> + mốc + <span class=\"hz\">还有</span> + khoảng thời gian: <span class=\"hz\">离起飞还有一个小时</span> = còn một tiếng nữa là cất cánh.",
    "Gửi lời hỏi thăm: <span class=\"hz\">替我问……好</span> hoặc <span class=\"hz\">向……问好</span>. <span class=\"hz\">替</span> = thay cho: <span class=\"hz\">替我问你家人好</span>.",
    "Bổ ngữ xu hướng <span class=\"hz\">进去 / 进来</span>: <span class=\"hz\">去</span> = đi xa người nói, <span class=\"hz\">来</span> = về phía người nói. Người đứng ngoài tiễn nói <span class=\"hz\">你快进去吧</span>.",
    "Lời chúc khi chia tay: <span class=\"hz\">一路平安</span> (lên đường bình an), <span class=\"hz\">多保重</span> (giữ gìn sức khỏe), <span class=\"hz\">一切顺利</span> (mọi việc thuận lợi). Có người kiêng chúc người đi máy bay <span class=\"hz\">一路顺风</span>, nên dùng <span class=\"hz\">一路平安</span> là an toàn nhất.",
    "<span class=\"hz\">一路 yílù</span>: <span class=\"hz\">一</span> đọc thanh 2 vì đứng trước thanh 4. <span class=\"hz\">平安 píng'ān</span> có dấu cách âm (') để không đọc nhầm thành \"pín gān\".",
    "<span class=\"hz\">托运 tuōyùn</span>: \"yùn\" có ü, tròn môi; <span class=\"hz\">登机牌 dēngjīpái</span>: \"d\" không bật hơi, \"p\" bật hơi mạnh."
  ],
  home:[
    "Đóng vai ở sân bay: <span class=\"hz\">你的行李托运了吗？离起飞还有多长时间？</span>",
    "Viết 3 lời chúc cho một người sắp đi xa: <span class=\"hz\">祝你一路平安！多保重！工作顺利！</span>",
    "Ôn lại cả Lớp 2: chọn 5 bài thích nhất, nói lại các câu mẫu của mỗi bài mà không nhìn chữ."
  ]
};
