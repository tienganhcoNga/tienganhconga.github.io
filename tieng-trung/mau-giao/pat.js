/* 🎨 Picture talk tiếng Trung Mầm non: mẫu câu của từng Unit, dịch theo assets/vocab/mau-giao-pat.js (web tiếng Anh).
   Dùng ở tieng-trung/mau-giao/tu-vung-mau-giao.html, zh.js đọc. Khóa = mã Unit trong tu-vung.js (a1…d10).
   Mỗi mẫu: { zh, py, vi, f }. {x} = chỗ thay từ.
   f: "*" = mọi từ của Unit; chuỗi = các chữ Hán của từ trong Unit, cách nhau bằng dấu cách (pinyin, nghĩa lấy từ thẻ từ);
      mảng = cụm thay cả cụm: [chữ Hán của từ, cụm chữ Hán, cụm pinyin, cụm nghĩa].
   CÂU VÍ DỤ của mỗi thẻ từ lấy từ đây: mẫu đầu tiên có chứa từ đó (từ được tô đỏ). Muốn đổi câu ví dụ thì sửa mẫu ở đây. */
window.ZHPAT = {
  a1: [
    { zh:"我{x}！", py:"Wǒ {x}!", vi:"Tớ {x}!", f:[["高兴","很高兴","hěn gāoxìng","vui lắm"],["很好","很好","hěn hǎo","khỏe"],["困","困了","kùn le","buồn ngủ rồi"],["饿","饿了","è le","đói rồi"],["难过","很难过","hěn nánguò","buồn lắm"],["生气","很生气","hěn shēngqì","giận lắm"],["惊讶","很惊讶","hěn jīngyà","ngạc nhiên quá"],["害怕","很害怕","hěn hàipà","sợ lắm"],["害羞","很害羞","hěn hàixiū","ngại lắm"]] },
    { zh:"你{x}吗？", py:"Nǐ {x} ma?", vi:"Bạn có {x} không?", f:"高兴 困 饿 难过 生气 害怕 害羞" },
    { zh:"{x}！", py:"{x}!", vi:"{x}!", f:[["高兴","高兴就拍拍手","gāoxìng jiù pāi pāi shǒu","vui thì vỗ tay"],["生气","生气就跺跺脚","shēngqì jiù duò duò jiǎo","giận thì dậm chân"],["害怕","害怕就说“哎呀”","hàipà jiù shuō “āiyā”","sợ thì nói “Ôi”"],["困","困了就睡一觉","kùn le jiù shuì yí jiào","buồn ngủ thì đi ngủ một giấc"]] }
  ],
  a2: [
    { zh:"看！是{x}！", py:"Kàn! Shì {x}!", vi:"Nhìn kìa! {x}!", f:"*" },
    { zh:"{x}！", py:"{x}!", vi:"{x}!", f:[["牛","牛哞哞叫","niú mōu mōu jiào","con bò kêu ủm bò"],["猪","猪哼哼叫","zhū hēng hēng jiào","con lợn kêu ụt ịt"],["鸭子","鸭子嘎嘎叫","yāzi gā gā jiào","con vịt kêu quạc quạc"],["鸡","鸡咯咯叫","jī gē gē jiào","con gà kêu cục tác"],["狗","狗汪汪叫","gǒu wāng wāng jiào","con chó kêu gâu gâu"],["猫","猫喵喵叫","māo miāo miāo jiào","con mèo kêu meo meo"],["羊","羊咩咩叫","yáng miē miē jiào","con cừu kêu be be"],["马","马咴咴叫","mǎ huī huī jiào","con ngựa hí hí"],["公鸡","公鸡喔喔叫","gōngjī wō wō jiào","gà trống gáy ò ó o"],["小鸡","小鸡叽叽叫","xiǎojī jī jī jiào","gà con kêu chíp chíp"],["火鸡","火鸡咕噜咕噜叫","huǒjī gūlū gūlū jiào","gà tây kêu gù gù"],["老鼠","老鼠吱吱叫","lǎoshǔ zhī zhī jiào","con chuột kêu chít chít"],["驴","驴呃啊呃啊叫","lǘ è'ā è'ā jiào","con lừa kêu be-he"]] },
    { zh:"我看到{x}了！", py:"Wǒ kàndào {x} le!", vi:"Tớ nhìn thấy {x}!", f:"*" },
    { zh:"{x}，早上好！", py:"{x}, zǎoshang hǎo!", vi:"Chào buổi sáng, {x}!", f:"*" }
  ],
  a3: [
    { zh:"看！是{x}！", py:"Kàn! Shì {x}!", vi:"Nhìn kìa! {x}!", f:"*" },
    { zh:"我看到{x}了！", py:"Wǒ kàndào {x} le!", vi:"Tớ nhìn thấy {x}!", f:"*" },
    { zh:"{x}，游啊游！", py:"{x}, yóu a yóu!", vi:"{x} ơi, bơi đi bơi đi!", f:"鱼 鲨鱼 鲸鱼 章鱼 海龟 海豚 小丑鱼 海马 河豚" }
  ],
  a4: [
    { zh:"摸摸你的{x}！", py:"Mōmo nǐ de {x}!", vi:"Chạm vào {x} của bạn nào!", f:"头 眼睛 耳朵 鼻子 嘴巴 手 脚 头发 胳膊 腿 手指 牙齿 舌头 肩膀 膝盖 脚趾 脖子 下巴 脸蛋 肚子 后背 胳膊肘" },
    { zh:"我们一起{x}！", py:"Wǒmen yìqǐ {x}!", vi:"Cùng {x} nào!", f:"拍拍手 跺跺脚 摸摸鼻子 挥挥手 张开嘴巴" },
    { zh:"这是我的{x}。", py:"Zhè shì wǒ de {x}.", vi:"Đây là {x} của tớ.", f:"头 鼻子 嘴巴 头发 舌头 脖子 下巴 肚子 后背 眼睛 耳朵 胳膊 腿 手指 牙齿 肩膀 膝盖 脚趾 脸蛋" },
    { zh:"我有两只{x}。", py:"Wǒ yǒu liǎng zhī {x}.", vi:"Tớ có hai {x}.", f:[["眼睛","眼睛","yǎnjing","mắt"],["耳朵","耳朵","ěrduo","tai"],["手","手","shǒu","bàn tay"],["脚","脚","jiǎo","bàn chân"]] },
    { zh:"你的{x}在哪儿？", py:"Nǐ de {x} zài nǎr?", vi:"{x} của bạn đâu?", f:"头发 舌头 脖子 下巴 肚子 后背 鼻子 胳膊 腿 手指 牙齿 肩膀 膝盖 脚趾 脸蛋 眼睛" },
    { zh:"动动你的{x}！", py:"Dòngdong nǐ de {x}!", vi:"Nhúc nhích {x} nào!", f:"胳膊 腿 手指 脚趾 肩膀 膝盖 胳膊肘" }
  ],
  a5: [
    { zh:"我喜欢{x}！", py:"Wǒ xǐhuan {x}!", vi:"Tớ thích {x}!", f:"*" },
    { zh:"我最喜欢{x}。", py:"Wǒ zuì xǐhuan {x}.", vi:"Tớ thích {x} nhất.", f:"*" }
  ],
  a6: [
    { zh:"伸出{x}根手指！", py:"Shēnchū {x} gēn shǒuzhǐ!", vi:"Giơ {x} ngón tay ra nào!", f:[["一","一","yì","một"],["二","两","liǎng","hai"],["三","三","sān","ba"],["四","四","sì","bốn"],["五","五","wǔ","năm"],["六","六","liù","sáu"],["七","七","qī","bảy"],["八","八","bā","tám"],["九","九","jiǔ","chín"],["十","十","shí","mười"]] },
    { zh:"我们数到{x}！", py:"Wǒmen shǔ dào {x}!", vi:"Cùng đếm đến {x} nào!", f:[["二","二","èr","hai"],["三","三","sān","ba"],["四","四","sì","bốn"],["五","五","wǔ","năm"],["六","六","liù","sáu"],["七","七","qī","bảy"],["八","八","bā","tám"],["九","九","jiǔ","chín"],["十","十","shí","mười"]] }
  ],
  a7: [
    { zh:"我会{x}！", py:"Wǒ huì {x}!", vi:"Tớ biết {x}!", f:"跳 跑 游泳 爬 跳舞 走 单脚跳 在地上爬 说话 唱歌 拍手 跺脚" },
    { zh:"我们一起{x}吧！", py:"Wǒmen yìqǐ {x} ba!", vi:"Cùng {x} nào!", f:"跳 跑 游泳 爬 吃 跳舞 走 单脚跳 睡觉" },
    { zh:"{x}！", py:"{x}!", vi:"{x}!", f:[["飞","小鸟会飞","xiǎoniǎo huì fēi","chim biết bay"],["游泳","鱼会游泳","yú huì yóuyǒng","cá biết bơi"],["单脚跳","青蛙会跳","qīngwā huì tiào","ếch biết nhảy"],["爬","猴子会爬树","hóuzi huì pá shù","khỉ biết leo cây"],["跑","马跑得很快","mǎ pǎo de hěn kuài","ngựa chạy rất nhanh"],["说话","鹦鹉会说话","yīngwǔ huì shuōhuà","vẹt biết nói"],["在地上爬","宝宝会在地上爬","bǎobao huì zài dì shang pá","em bé biết bò"]] },
    { zh:"你会{x}吗？会！", py:"Nǐ huì {x} ma? Huì!", vi:"Bạn có biết {x} không? Có!", f:"跳 跑 跳舞 唱歌 拍手 跺脚 走 单脚跳" }
  ],
  a8: [
    { zh:"看我的{x}！", py:"Kàn wǒ de {x}!", vi:"Nhìn {x} của tớ này!", f:"球 汽车 娃娃 玩具熊 书 超人" },
    { zh:"我的{x}在哪儿？", py:"Wǒ de {x} zài nǎr?", vi:"{x} của tớ đâu rồi?", f:"球 汽车 娃娃 玩具熊 书 超人" },
    { zh:"玩具熊在{x}。", py:"Wánjùxióng zài {x}.", vi:"Gấu bông ở {x}.", f:[["里面","箱子里面","xiāngzi lǐmian","trong hộp"],["上面","椅子上面","yǐzi shàngmian","trên ghế"],["下面","床下面","chuáng xiàmian","dưới gầm giường"],["床","床上","chuáng shang","trên giường"],["椅子","椅子下面","yǐzi xiàmian","dưới ghế"]] }
  ],
  b1: [
    { zh:"这是我{x}。", py:"Zhè shì wǒ {x}.", vi:"Đây là {x} của tớ.", f:"妈妈 爸爸 哥哥 姐姐 弟弟 妹妹 奶奶 爷爷 家人 家" },
    { zh:"我爱我{x}！", py:"Wǒ ài wǒ {x}!", vi:"Tớ yêu {x} của tớ!", f:"妈妈 爸爸 哥哥 姐姐 奶奶 爷爷 家人" },
    { zh:"{x}好！", py:"{x} hǎo!", vi:"Chào {x}!", f:"妈妈 爸爸 奶奶 爷爷 宝宝" }
  ],
  b2: [
    { zh:"我喜欢{x}！", py:"Wǒ xǐhuan {x}!", vi:"Tớ thích {x}!", f:"糖 棒棒糖 巧克力 蛋糕 冰淇淋 苹果 香蕉 米饭 面包 牛奶 果汁 西瓜 面条 鸡蛋" },
    { zh:"请给我一点{x}，好吗？", py:"Qǐng gěi wǒ yìdiǎn {x}, hǎo ma?", vi:"Cho tớ một chút {x} được không ạ?", f:"糖 巧克力 蛋糕 冰淇淋 米饭 面包 牛奶 水 果汁" },
    { zh:"{x}！", py:"{x}!", vi:"{x}!", f:[["喝","喝牛奶吧","hē niúnǎi ba","uống sữa đi"],["咬","咬一大口","yǎo yí dà kǒu","cắn một miếng thật to"],["嚼","嚼一嚼，嚼一嚼","jiáo yi jiáo, jiáo yi jiáo","nhai, nhai, nhai nào"],["吹","吹一吹，很烫","chuī yi chuī, hěn tàng","thổi đi, nóng lắm"],["舔","舔一舔棒棒糖","tiǎn yi tiǎn bàngbàngtáng","liếm kẹo mút nào"],["啃","小兔子在啃胡萝卜","xiǎo tùzi zài kěn húluóbo","thỏ con đang gặm cà rốt"],["啄","小鸡在啄米","xiǎojī zài zhuó mǐ","gà con đang mổ thóc"],["啃骨头","小狗在啃骨头","xiǎogǒu zài kěn gǔtou","cún con đang gặm xương"]] }
  ],
  b3: [
    { zh:"{x}！", py:"{x}!", vi:"{x}!", f:[["帽子","戴上帽子","dàishang màozi","đội mũ vào"],["鞋子","穿上鞋子","chuānshang xiézi","đi giày vào"],["袜子","穿上袜子","chuānshang wàzi","đi tất vào"],["短袖","穿上短袖","chuānshang duǎnxiù","mặc áo phông vào"],["裙子","穿上裙子","chuānshang qúnzi","mặc váy vào"],["外套","穿上外套","chuānshang wàitào","mặc áo khoác vào"]] },
    { zh:"今天{x}！", py:"Jīntiān {x}!", vi:"Hôm nay {x}!", f:[["晴天","是晴天","shì qíngtiān","trời nắng"],["下雨","下雨了","xiàyǔ le","trời mưa"],["刮风","刮风了","guāfēng le","trời có gió"],["热","很热","hěn rè","trời nóng"],["冷","很冷","hěn lěng","trời lạnh"]] },
    { zh:"看我的{x}！", py:"Kàn wǒ de {x}!", vi:"Nhìn {x} của tớ này!", f:"帽子 鞋子 袜子 短袖 裙子 外套 雨伞" }
  ],
  b4: [
    { zh:"这是我的{x}。", py:"Zhè shì wǒ de {x}.", vi:"Đây là {x} của tớ.", f:"朋友 老师 学校 书 蜡笔 书包 椅子" },
    { zh:"我们一起{x}吧！", py:"Wǒmen yìqǐ {x} ba!", vi:"Cùng {x} nào!", f:"玩 分享 唱歌 画画" },
    { zh:"我的{x}在哪儿？", py:"Wǒ de {x} zài nǎr?", vi:"{x} của tớ đâu rồi?", f:"朋友 老师 书 蜡笔 书包 椅子" }
  ],
  b5: [
    { zh:"看！是{x}！", py:"Kàn! Shì {x}!", vi:"Nhìn kìa! {x}!", f:"圆形 正方形 三角形 星星 爱心 菱形" },
    { zh:"我会画{x}。", py:"Wǒ huì huà {x}.", vi:"Tớ biết vẽ {x}.", f:"圆形 正方形 三角形 星星 爱心 菱形" },
    { zh:"它很{x}！", py:"Tā hěn {x}!", vi:"Nó {x} quá!", f:"大 小 长" }
  ],
  b6: [
    { zh:"我会{x}！", py:"Wǒ huì {x}!", vi:"Tớ biết {x}!", f:[["飞","飞","fēi","bay"],["爬","爬","pá","leo trèo"],["跳","跳","tiào","nhảy"],["帮助","帮助别人","bāngzhù biérén","giúp đỡ mọi người"]] },
    { zh:"我{x}！", py:"Wǒ {x}!", vi:"Tớ {x}!", f:[["超级英雄","是超级英雄","shì chāojí yīngxióng","là siêu anh hùng"],["强壮","很强壮","hěn qiángzhuàng","rất khỏe"],["快","跑得很快","pǎo de hěn kuài","chạy rất nhanh"],["勇敢","很勇敢","hěn yǒnggǎn","rất dũng cảm"]] },
    { zh:"看！是{x}！", py:"Kàn! Shì {x}!", vi:"Nhìn kìa! {x}!", f:"超级英雄 面具 蜘蛛 蜘蛛网" }
  ],
  b7: [
    { zh:"该{x}了！", py:"Gāi {x} le!", vi:"Đến giờ {x} rồi!", f:"起床 刷牙 洗脸 吃早饭 上学 玩 洗澡 看书 睡觉" },
    { zh:"我早上{x}。", py:"Wǒ zǎoshang {x}.", vi:"Buổi sáng tớ {x}.", f:"起床 刷牙 洗脸 吃早饭 上学" },
    { zh:"我晚上{x}。", py:"Wǒ wǎnshang {x}.", vi:"Buổi tối tớ {x}.", f:"刷牙 洗澡 看书 睡觉" }
  ],
  b8: [
    { zh:"{x}", py:"{x}", vi:"{x}", f:[["我可以一起玩吗？","我可以一起玩吗？","wǒ kěyǐ yìqǐ wán ma?","tớ chơi cùng được không?"],["一起玩吧！","一起玩吧！","yìqǐ wán ba!","cùng chơi nào!"],["轮到我了","轮到我了！","lúndào wǒ le!","đến lượt tớ!"],["轮到你了","轮到你了！","lúndào nǐ le!","đến lượt bạn!"],["请","请给我。","qǐng gěi wǒ.","cho tớ xin ạ."],["谢谢","谢谢！","xièxie!","cảm ơn!"],["对不起","对不起！","duìbuqǐ!","xin lỗi!"],["没关系","没关系！","méi guānxi!","không sao!"],["给你","给你！","gěi nǐ!","của bạn đây!"],["你没事吧？","你没事吧？","nǐ méishì ba?","bạn có sao không?"],["真棒！","真棒！","zhēn bàng!","giỏi quá!"]] }
  ],
  c1: [
    { zh:"猫在盒子{x}。", py:"Māo zài hézi {x}.", vi:"Con mèo ở {x} cái hộp.", f:[["里面","里面","lǐmiàn","trong"],["上面","上面","shàngmiàn","trên"],["下面","下面","xiàmiàn","dưới"],["旁边","旁边","pángbiān","bên cạnh"],["后面","后面","hòumiàn","đằng sau"],["前面","前面","qiánmiàn","đằng trước"]] },
    { zh:"我的球在桌子{x}。", py:"Wǒ de qiú zài zhuōzi {x}.", vi:"Quả bóng của tớ ở {x} cái bàn.", f:[["上面","上面","shàngmiàn","trên"],["下面","下面","xiàmiàn","dưới"],["旁边","旁边","pángbiān","bên cạnh"],["后面","后面","hòumiàn","đằng sau"],["前面","前面","qiánmiàn","đằng trước"]] }
  ],
  c2: [
    { zh:"{x}！", py:"{x}!", vi:"{x}!", f:[["左边","往左边走","wǎng zuǒbiān zǒu","đi sang trái"],["右边","往右边走","wǎng yòubiān zǒu","đi sang phải"],["上","往上走","wǎng shàng zǒu","đi lên"],["下","往下走","wǎng xià zǒu","đi xuống"],["一直走","一直走","yìzhí zǒu","đi thẳng"],["转一圈","转一圈","zhuàn yì quān","xoay một vòng"],["走","预备，走","yùbèi, zǒu","chuẩn bị, đi"],["停","停","tíng","dừng lại"]] },
    { zh:"指指{x}！", py:"Zhǐzhi {x}!", vi:"Chỉ {x} nào!", f:[["左边","左边","zuǒbiān","bên trái"],["右边","右边","yòubiān","bên phải"],["这儿","这儿","zhèr","chỗ này"],["那儿","那儿","nàr","đằng kia"]] }
  ],
  c3: [
    { zh:"看！是{x}！", py:"Kàn! Shì {x}!", vi:"Nhìn kìa! {x}!", f:"大象 老鼠 长颈鹿 企鹅 蚂蚁 恐龙" },
    { zh:"{x}！", py:"{x}!", vi:"{x}!", f:[["大象","大象很大","dàxiàng hěn dà","con voi to quá"],["老鼠","老鼠很小","lǎoshǔ hěn xiǎo","con chuột nhỏ quá"],["长颈鹿","长颈鹿很高","chángjǐnglù hěn gāo","hươu cao cổ cao quá"],["企鹅","企鹅很矮","qǐ'é hěn ǎi","chim cánh cụt thấp quá"],["蚂蚁","蚂蚁小小的","mǎyǐ xiǎoxiǎo de","con kiến bé xíu"],["恐龙","恐龙好大好大","kǒnglóng hǎo dà hǎo dà","khủng long to khổng lồ"]] },
    { zh:"我很{x}！", py:"Wǒ hěn {x}!", vi:"Tớ {x} lắm!", f:"大 小 高 矮" }
  ],
  c4: [
    { zh:"看它的{x}！", py:"Kàn tā de {x}!", vi:"Nhìn {x} của nó kìa!", f:"脖子 尾巴 爪子 翅膀 嘴 毛 鱼鳍 角" },
    { zh:"{x}！", py:"{x}!", vi:"{x}!", f:[["蛇","蛇很长","shé hěn cháng","con rắn dài quá"],["虫子","虫子短短的","chóngzi duǎnduǎn de","con sâu ngắn ngủn"],["火车","火车很长","huǒchē hěn cháng","tàu hỏa dài quá"],["围巾","我的围巾很长","wǒ de wéijīn hěn cháng","khăn quàng của tớ dài lắm"],["铅笔","我的铅笔很短","wǒ de qiānbǐ hěn duǎn","bút chì của tớ ngắn lắm"],["头发","她的头发很长","tā de tóufa hěn cháng","tóc bạn ấy dài lắm"]] }
  ],
  c5: [
    { zh:"看！{x}！", py:"Kàn! {x}!", vi:"Nhìn kìa! {x}!", f:[["花","一朵漂亮的花","yì duǒ piàoliang de huā","một bông hoa đẹp"],["裙子","一条新裙子","yì tiáo xīn qúnzi","một chiếc váy mới"],["怪兽","一只丑怪兽","yì zhī chǒu guàishòu","một con quái vật xấu xí"],["美丽","一只美丽的孔雀","yì zhī měilì de kǒngquè","một con công thật đẹp"],["旧","一只旧玩具熊","yì zhī jiù wánjùxióng","một con gấu bông cũ"]] },
    { zh:"我的裙子很{x}。", py:"Wǒ de qúnzi hěn {x}.", vi:"Váy của tớ {x} lắm.", f:"漂亮 美丽 干净 脏 新 旧" }
  ],
  c6: [
    { zh:"{x}", py:"{x}", vi:"{x}", f:[["好吃","真好吃！","zhēn hǎochī!","ngon quá!"],["难吃","好难吃！","hǎo nánchī!","dở quá!"],["太好吃了","太好吃了！","tài hǎochī le!","ngon tuyệt!"],["我喜欢","我喜欢！","wǒ xǐhuan!","tớ thích!"],["我不喜欢","我不喜欢！","wǒ bù xǐhuan!","tớ không thích!"],["烫","好烫！","hǎo tàng!","nóng quá!"],["凉","好凉！","hǎo liáng!","lạnh quá!"]] },
    { zh:"我喜欢吃{x}。", py:"Wǒ xǐhuan chī {x}.", vi:"Tớ thích ăn {x}.", f:"披萨 西兰花 面条" },
    { zh:"嗯，{x}真好吃！", py:"Ńg, {x} zhēn hǎochī!", vi:"Ừm, {x} ngon quá!", f:"披萨 面条 西兰花" }
  ],
  c7: [
    { zh:"好{x}啊！", py:"Hǎo {x} a!", vi:"{x} quá!", f:"甜 酸 咸 苦 辣" },
    { zh:"{x}！", py:"{x}!", vi:"{x}!", f:[["柠檬","柠檬是酸的","níngméng shì suān de","chanh thì chua"],["辣椒","辣椒是辣的","làjiāo shì là de","ớt thì cay"],["蜂蜜","蜂蜜是甜的","fēngmì shì tián de","mật ong thì ngọt"],["盐","盐是咸的","yán shì xián de","muối thì mặn"],["药","药是苦的","yào shì kǔ de","thuốc thì đắng"]] },
    { zh:"我们尝尝{x}吧。", py:"Wǒmen chángchang {x} ba.", vi:"Mình nếm thử {x} nhé.", f:"柠檬 辣椒 蜂蜜 盐" }
  ],
  c8: [
    { zh:"今天{x}！", py:"Jīntiān {x}!", vi:"Hôm nay {x}!", f:[["热","很热","hěn rè","trời nóng"],["冷","很冷","hěn lěng","trời lạnh"],["暖和","很暖和","hěn nuǎnhuo","trời ấm"],["凉快","很凉快","hěn liángkuai","trời mát"],["晴天","是晴天","shì qíngtiān","trời nắng"],["多云","多云","duōyún","trời nhiều mây"],["下雨","下雨了","xià yǔ le","trời mưa"],["刮风","刮风了","guā fēng le","trời có gió"],["下雪","下雪了","xià xuě le","trời có tuyết"],["暴风雨","有暴风雨","yǒu bàofēngyǔ","có bão"]] },
    { zh:"天气怎么样？{x}。", py:"Tiānqì zěnmeyàng? {x}.", vi:"Thời tiết thế nào? {x}.", f:"晴天 多云 下雨 刮风 下雪" },
    { zh:"我好{x}。", py:"Wǒ hǎo {x}.", vi:"Tớ {x} quá.", f:[["热","热","rè","nóng"],["冷","冷","lěng","lạnh"],["暖和","暖和","nuǎnhuo","ấm"]] }
  ],
  c9: [
    { zh:"我喜欢{x}。", py:"Wǒ xǐhuan {x}.", vi:"Tớ thích {x}.", f:"春天 夏天 秋天 冬天 鲜花 游泳" },
    { zh:"{x}到了！", py:"{x} dào le!", vi:"{x} đến rồi!", f:"春天 夏天 秋天 冬天" },
    { zh:"我看到{x}了。", py:"Wǒ kàndào {x} le.", vi:"Tớ nhìn thấy {x}.", f:"鲜花 叶子 大衣 围巾" }
  ],
  c10: [
    { zh:"看！是{x}！", py:"Kàn! Shì {x}!", vi:"Nhìn kìa! {x}!", f:"地图 宝藏 树 石头 桥" },
    { zh:"我们去找{x}吧！", py:"Wǒmen qù zhǎo {x} ba!", vi:"Mình đi tìm {x} nào!", f:"地图 宝藏 树 石头 桥" },
    { zh:"{x}", py:"{x}", vi:"{x}", f:[["一直走","一直走！","yìzhí zǒu!","đi thẳng!"],["向左转","向左转！","xiàng zuǒ zhuǎn!","rẽ trái!"],["向右转","向右转！","xiàng yòu zhuǎn!","rẽ phải!"],["找到","我找到了！","wǒ zhǎodào le!","tớ tìm thấy rồi!"],["太好了","太好了！","tài hǎo le!","hoan hô!"]] }
  ],
  d1: [
    { zh:"这是我的{x}。", py:"Zhè shì wǒ de {x}.", vi:"Đây là {x} của tớ.", f:"房子 城市 家人" },
    { zh:"我爱我的{x}。", py:"Wǒ ài wǒ de {x}.", vi:"Tớ yêu {x} của tớ.", f:"房子 城市 家人" }
  ],
  d2: [
    { zh:"{x}", py:"{x}", vi:"{x}", f:[["看见","眼睛能看见。","yǎnjing néng kànjiàn.","mắt nhìn thấy được."],["听见","耳朵能听见。","ěrduo néng tīngjiàn.","tai nghe thấy được."],["闻","鼻子能闻。","bízi néng wén.","mũi ngửi được."],["尝","舌头能尝。","shétou néng cháng.","lưỡi nếm được."],["摸","小手能摸。","xiǎo shǒu néng mō.","bàn tay sờ được."],["感觉","皮肤能感觉。","pífū néng gǎnjué.","da cảm nhận được."]] },
    { zh:"我会自己{x}！", py:"Wǒ huì zìjǐ {x}!", vi:"Tớ tự {x} được!", f:"洗手 刷牙 洗澡" }
  ],
  d3: [
    { zh:"看！是{x}！", py:"Kàn! Shì {x}!", vi:"Nhìn kìa! {x}!", f:"种子 小芽 叶子 植物 花 太阳" },
    { zh:"{x}在长大！", py:"{x} zài zhǎng dà!", vi:"{x} đang lớn lên!", f:"种子 小芽 植物 花 叶子" },
    { zh:"我看到{x}了。", py:"Wǒ kàndào {x} le.", vi:"Tớ nhìn thấy {x}.", f:"种子 土 水 小芽 叶子 植物 花 太阳" }
  ],
  d4: [
    { zh:"看！是{x}！", py:"Kàn! Shì {x}!", vi:"Nhìn kìa! {x}!", f:"*" },
    { zh:"我喜欢{x}。", py:"Wǒ xǐhuan {x}.", vi:"Tớ thích {x}.", f:"*" },
    { zh:"{x}！", py:"{x}!", vi:"{x}!", f:[["狗","狗汪汪叫","gǒu wāng wāng jiào","con chó kêu gâu gâu"],["老虎","老虎嗷呜嗷呜","lǎohǔ áowū áowū","con hổ gầm gừ"],["猴子","猴子吱吱叫","hóuzi zhī zhī jiào","con khỉ kêu chí chí"],["蜜蜂","蜜蜂嗡嗡叫","mìfēng wēng wēng jiào","con ong kêu vo ve"],["青蛙","青蛙呱呱叫","qīngwā guā guā jiào","con ếch kêu ộp ộp"]] }
  ],
  d5: [
    { zh:"我会数到{x}！", py:"Wǒ huì shǔ dào {x}!", vi:"Tớ đếm được đến {x}!", f:"*" },
    { zh:"我们来数{x}颗星星！", py:"Wǒmen lái shǔ {x} kē xīngxing!", vi:"Cùng đếm {x} ngôi sao nào!", f:"*" },
    { zh:"你能找到数字{x}吗？", py:"Nǐ néng zhǎodào shùzì {x} ma?", vi:"Bạn tìm được số {x} không?", f:"*" }
  ],
  d6: [
    { zh:"{x}", py:"{x}", vi:"{x}", f:[["加","二加一等于三。","èr jiā yī děngyú sān.","hai cộng một bằng ba."],["再加一个","四个，再加一个，是五个！","sì ge, zài jiā yí ge, shì wǔ ge!","bốn, thêm một là năm!"],["一共","一共有几个苹果？","yígòng yǒu jǐ ge píngguǒ?","tất cả có mấy quả táo?"],["减","五减二等于三。","wǔ jiǎn èr děngyú sān.","năm trừ hai bằng ba."],["少一个","三个，少一个，是两个。","sān ge, shǎo yí ge, shì liǎng ge.","ba, bớt một là hai."],["零","二减二等于零。","èr jiǎn èr děngyú líng.","hai trừ hai bằng không."],["等于","一加一等于二。","yī jiā yī děngyú èr.","một cộng một bằng hai."],["多少","你看到多少只猫？","nǐ kàndào duōshao zhī māo?","bạn thấy bao nhiêu con mèo?"]] }
  ],
  d7: [
    { zh:"看！是{x}！", py:"Kàn! Shì {x}!", vi:"Nhìn kìa! {x}!", f:"圆形 正方形 三角形 长方形" },
    { zh:"我会画{x}。", py:"Wǒ huì huà {x}.", vi:"Tớ biết vẽ {x}.", f:"圆形 正方形 三角形 长方形" },
    { zh:"{x}", py:"{x}", vi:"{x}", f:[["三角形","三角形有三条边。","sānjiǎoxíng yǒu sān tiáo biān.","hình tam giác có ba cạnh."],["正方形","正方形有四条边。","zhèngfāngxíng yǒu sì tiáo biān.","hình vuông có bốn cạnh."],["长方形","长方形有四个角。","chángfāngxíng yǒu sì ge jiǎo.","hình chữ nhật có bốn góc."],["圆形","圆形没有角。","yuánxíng méiyǒu jiǎo.","hình tròn không có góc."],["边","我们来数数边！","wǒmen lái shǔshu biān!","cùng đếm các cạnh nào!"],["角","我们来数数角！","wǒmen lái shǔshu jiǎo!","cùng đếm các góc nào!"],["下一个","下一个是什么？","xià yí ge shì shénme?","tiếp theo là gì?"],["规律","找找规律！","zhǎozhao guīlǜ!","tìm quy luật nào!"]] }
  ],
  d8: [
    { zh:"{x}", py:"{x}", vi:"{x}", f:[["重","石头很重。","shítou hěn zhòng.","hòn đá nặng."],["轻","气球很轻。","qìqiú hěn qīng.","quả bóng bay nhẹ."],["长","火车很长。","huǒchē hěn cháng.","tàu hỏa dài."],["短","铅笔很短。","qiānbǐ hěn duǎn.","bút chì ngắn."],["高","长颈鹿很高。","chángjǐnglù hěn gāo.","hươu cao cổ cao."],["秤","我们用秤称一称！","wǒmen yòng chèng chēng yi chēng!","mình dùng cân để cân nào!"],["量","我们来量一量！","wǒmen lái liáng yi liáng!","mình đo thử nào!"],["一样","它们一样！","tāmen yíyàng!","chúng bằng nhau!"]] },
    { zh:"好{x}啊！", py:"Hǎo {x} a!", vi:"{x} quá!", f:"重 轻 长 短 高" }
  ],
  d9: [
    { zh:"现在是{x}！", py:"Xiànzài shì {x}!", vi:"Bây giờ là {x}!", f:"白天 晚上" },
    { zh:"{x}！", py:"{x}!", vi:"{x}!", f:[["刮风","刮风了","guāfēng le","có gió rồi"],["暴风雨","暴风雨来了","bàofēngyǔ lái le","bão đến rồi"]] },
    { zh:"我们一起{x}吧！", py:"Wǒmen yìqǐ {x} ba!", vi:"Cùng {x} nào!", f:[["节约用水","节约用水","jiéyuē yòng shuǐ","tiết kiệm nước"],["回收","回收","huíshōu","tái chế"],["垃圾","捡垃圾","jiǎn lājī","nhặt rác"],["星星","看星星","kàn xīngxing","ngắm sao"]] }
  ],
  d10: [
    { zh:"{x}！", py:"{x}!", vi:"{x}!", f:[["停","红灯停","hóngdēng tíng","đèn đỏ thì dừng"],["走","绿灯走","lǜdēng zǒu","đèn xanh thì đi"],["等","黄灯等一等","huángdēng děng yi děng","đèn vàng thì chờ"],["红绿灯","看红绿灯","kàn hónglǜdēng","nhìn đèn giao thông"],["斑马线","走斑马线","zǒu bānmǎxiàn","đi trên vạch qua đường"],["头盔","戴上头盔","dàishang tóukuī","đội mũ bảo hiểm vào"],["安全带","系好安全带","jìhǎo ānquándài","thắt dây an toàn vào"],["书包","别忘了书包","bié wàng le shūbāo","đừng quên cặp sách"],["安全","拉着我的手，注意安全","lāzhe wǒ de shǒu, zhùyì ānquán","nắm tay tớ cho an toàn"]] },
    { zh:"小心！{x}！", py:"Xiǎoxīn! {x}!", vi:"Cẩn thận! {x}!", f:[["烫","很烫","hěn tàng","nóng lắm"],["锋利","很锋利","hěn fēnglì","sắc lắm"],["危险","很危险","hěn wēixiǎn","nguy hiểm lắm"]] }
  ]
};
