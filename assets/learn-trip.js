/* 💡 Learn của Lớp 2 dạng "chuyến đi" (cô Ngà dặn 2026-12-29: giao diện thú vị cho bé hứng thú).
   Bé bấm Let's go → bạn vẹt dẫn đi từng chặng. Mỗi chặng: cảnh vẽ, nhân vật bấm vào thì nhảy và nói tên,
   từng câu của bài (NC_DATA[mã].learn), rồi một câu đố bấm hình để nhận sao. Đủ sao thì có huy hiệu.
   Câu đố kiến thức (NC_DATA[mã].sets, trước đây là bước ✏️ Practice) nằm luôn trong các chặng theo bảng ASK, nên trang không có bước Practice nữa (cô duyệt 2026-12-29).
   Trang dùng: extra:function(r){ return LearnTrip.wrap(NangCao.steps(r), r); } (nạp sau nang-cao.js).
   Bài không có dữ liệu TRIP bên dưới thì giữ nguyên Learn cũ.
   TRIP[mã] = mỗi chặng một dòng: "cảnh|nhân vật|câu hỏi|nghĩa|hình đúng|hình sai|hình sai".
     cảnh: meadow beach deep forest room school city storm; nhân vật cách nhau bằng dấu cách; hình: emoji hoặc i:<file> (assets/img/<file>.svg), n:27 là số.
     Chặng "Try it!" (hình ✏️): chỉ ghi cảnh|nhân vật, cuối chặng là nút I'll try it.
   Hình mới thì thêm tên vào NAME. */
(function () {
  "use strict";
  var TRIP = {
    u1: ["room|👵 👴 👩 👨 🎂|Find Grandma!|Tìm bà nào!|👵|👶|👦", "meadow|👵 👴|Find Grandpa!|Tìm ông nào!|👴|👧|👶", "room|👩 👨|Who is the mom?|Ai là mẹ?|👩|👴|👶", "meadow|👧 👦 👶|Who is the youngest?|Ai nhỏ tuổi nhất?|👶|👩|👵", "room|🌳 ✏️ 📄"],
    u2: ["meadow|🌻 🌳 🐶|Which one is a plant?|Cái nào là cây?|🌻|🐶|⚽", "meadow|🌳 🌻 🌵|Which plant lives in the hot desert?|Cây nào sống ở sa mạc nóng?|🌵|🌳|🌻", "beach|i:lotus 🐸 🐟|Which plant lives in water?|Cây nào sống dưới nước?|i:lotus|🌵|🌳", "meadow|☀️ 💧 🌻|What do plants need?|Cây cần gì?|💧|🍬|🧸", "meadow|🌱 💧 ✏️"],
    u3: ["beach|🦀 i:starfish i:seagull|Find the crab!|Tìm con cua nào!|🦀|🦋|🐘", "forest|🐘 🐫 🐒|Who lives on land?|Ai sống trên cạn?|🐘|🐳|🐙", "deep|🐟 🐳 🐙|Who swims with fins?|Ai bơi bằng vây?|🐟|🐒|🐘", "beach|🐢 🐸 🦀|Who can live on land and in the water?|Ai sống được cả trên cạn lẫn dưới nước?|🐸|🐳|🐫", "forest|🐦 🦇 🐝|Who can fly?|Ai biết bay?|🦇|🐘|🐟"],
    u4: ["meadow|🌳 🐄 🌻|Where does clean air come from?|Không khí sạch đến từ đâu?|🌳|🏭|🚗", "meadow|👃 i:lungs|Where does the air go in?|Không khí đi vào đâu?|👃|👂|👣", "meadow|i:lungs 🎈|Tap the lungs!|Chạm vào lá phổi nào!|i:lungs|🦷|🦴", "city|😷 🚗 🏭|What do you wear on a dusty road?|Đường bụi thì đeo gì?|😷|👑|🎀", "room|👃 i:lungs ✋"],
    u5: ["school|✏️ 📚 ✂️|What do you use in class?|Trong lớp cậu dùng gì?|✏️|🛏️|🛁", "school|🥁 🎉 👧|What says, \"Let's start!\"?|Cái gì báo \"Bắt đầu thôi\"?|🥁|🧦|🍌", "school|📖 🦸 👦|What do we share on reading day?|Ngày hội đọc sách, mình chia sẻ gì?|📚|🧦|🦷", "school|📚 🔖|What helps you find your page?|Cái gì giúp cậu nhớ trang đang đọc?|🔖|🍦|🥤", "room|🔖 ✏️ 📄"],
    u6: ["meadow|🚜 👩‍🌾 🐔|Who drives the tractor?|Ai lái máy kéo?|👩‍🌾|👩‍⚕️|👨‍🍳", "city|👩‍⚕️ 👨‍🍳 👷|Who helps sick people?|Ai giúp người ốm?|👩‍⚕️|👷|👨‍🍳", "city|💵 🍚 🏠|What do people earn at work?|Đi làm thì kiếm được gì?|💵|🍂|🧸", "city|i:street-cleaner 🗑️ 🌳|Who keeps the streets clean?|Ai giữ đường phố sạch?|i:street-cleaner|👨‍🍳|👩‍⚕️", "room|👩 👨 ✏️"],
    u7: ["room|🥞 🍲 🍳|What can you eat?|Cái nào ăn được?|🥞|🧴|💊", "room|🧴 💊 ⚠️|Which one is NOT candy?|Cái nào KHÔNG phải kẹo?|💊|🍬|🍭", "room|👀 👃 🥛|What do you smell with?|Cậu ngửi bằng gì?|👃|👂|✋", "room|🤢 📞 👩|How do you call for help?|Cậu gọi người giúp bằng gì?|📞|🥄|🎈", "room|👩 👦 🧴"],
    u8: ["meadow|🚐 🛵 🏠|What can take you to the village?|Đi gì về làng được?|🚐|🛋️|🛁", "city|🚌 🚆 ⛴️ ✈️|Which one goes on rails?|Cái nào chạy trên đường ray?|🚆|✈️|⛴️", "city|🚦 🚗 👧|What color means stop?|Màu nào là dừng lại?|🔴|🟡|🟢", "city|🛵 🚗 ⛵|What do you wear on a motorbike?|Đi xe máy thì đội gì?|i:helmet|👑|👒", "city|🚦 🎒 👦"],
    u9: ["room|🛒 🍞 🍎|What do you push at the store?|Ở cửa hàng, cậu đẩy cái gì?|🛒|🛏️|🐘", "city|👩‍💼 🛍️ 👧|What does the customer give the seller?|Khách đưa gì cho người bán?|💵|🧦|🍂", "city|🏪 📱 👨|Where can we shop?|Mua sắm ở đâu được?|🏪|🌋|🛏️", "room|🍚 👕 🧸|What do we need every day?|Ngày nào mình cũng cần gì?|🍚|🧸|🍭", "room|🛍️ 💵 🧸"],
    u10: ["forest|🦓 🐘 🐒|Find the zebra!|Tìm ngựa vằn nào!|🦓|🐯|🐘", "forest|🐯 🐒 🌲|Where does the tiger live?|Hổ sống ở đâu?|🌲|🏠|🚗", "city|🏭 🔥 🗑️|What can burn the forest?|Cái gì làm cháy rừng?|🔥|🌧️|🌈", "forest|🌳 ♻️ 👧|What can you plant?|Cậu trồng được gì?|🌳|🚗|⚽", "meadow|🧤 🗑️ 👦"],
    u11: ["meadow|🎠 👧 👦|Where do you play?|Cậu chơi ở đâu?|🎠|🔥|🗑️", "meadow|⚽ 🏃 👦|What can you throw to a friend?|Cậu ném gì cho bạn được?|⚽|🐈|🥛", "school|👧 👦 💧|What makes the floor wet?|Cái gì làm sàn ướt?|💧|📚|☀️", "school|🤕 👩‍⚕️|Who can help when you get hurt?|Bị đau thì ai giúp cậu?|👩‍⚕️|👶|🐈", "school|⚠️ ✏️ 📄"],
    u12: ["room|🥤 🍵 🥛|Which one is a drink?|Cái nào để uống?|🥤|🍞|🍪", "room|i:kidneys 💧|Tap the kidneys!|Chạm vào quả thận nào!|i:kidneys|👂|🦷", "room|💧 🚽|Where does the pee go?|Nước tiểu đi vào đâu?|🚽|🛏️|👟", "room|🥛 💧 🧼|What is good for your kidneys?|Cái gì tốt cho thận?|💧|🍟|🧂", "room|🥛 ✏️ 📄"],
    u13: ["school|✋ 🔢|How many bones are in one hand?|Một bàn tay có bao nhiêu xương?|n:27|n:2|n:5", "meadow|🦴 🐶|Which one is a bone?|Cái nào là xương?|🦴|🍌|🥕", "meadow|💪 🏃 ⚽|What pulls your bones?|Cái gì kéo xương của cậu?|💪|🧦|🎈", "meadow|i:bend 🤸|Which one is a joint?|Cái nào là khớp?|i:body-elbows|👂|👃", "meadow|🥛 🐟 🤸|What makes your bones strong?|Cái gì làm xương chắc khỏe?|🥛|🍭|🍟", "room|🥤 ✋ ✏️"],
    u14: ["room|🧹 🌱 👨‍👩‍👧|What do you sweep with?|Cậu quét bằng gì?|🧹|🥄|🎸", "room|🧸 📦 🛏️|Where do the toys go?|Đồ chơi cất vào đâu?|📦|🛁|🍳", "school|🧽 🧹 👧|What do you wipe the board with?|Cậu lau bảng bằng gì?|🧽|🍞|🍌", "room|🧤 😷 🗑️|What do you wear to pick up trash?|Nhặt rác thì đeo gì?|🧤|👑|🎀", "room|🧸 🧹 👦"],
    u15: ["room|👕 🧤 👗|What do you wear on your hands?|Tay thì đeo gì?|🧤|🧦|👒", "meadow|🌸 ☀️ 🍂 ⛄|Which one is winter?|Cái nào là mùa đông?|⛄|🌸|🍂", "storm|🌧️ ☔ 👧|Which one is the rainy season?|Cái nào là mùa mưa?|🌧️|☀️|⛄", "meadow|🧥 👒 ☔|What do you take when it rains?|Trời mưa thì mang gì?|☔|🕶️|🎈", "room|🌈 👕 👦"],
    u16: ["forest|🏕️ 🔦 💧|What gives you light at night?|Ban đêm cái gì soi sáng?|🔦|🧦|🥄", "storm|🌀 🌊 🏠|Find the typhoon!|Tìm cơn bão nào!|🌀|🌈|☀️", "room|📺 🎒 👨|What goes in the emergency bag?|Cái gì bỏ vào túi khẩn cấp?|💧|🛋️|🐘", "storm|🏠 ⚡ 🌧️|Where are you safe in a storm?|Có bão thì ở đâu an toàn?|🏠|🌳|⛵", "forest|🌳 🌲 🐿️|What holds the soil?|Cái gì giữ đất?|🌳|🎈|🚗", "room|📞 👩 👨"]
  };
  /* ASK[mã] = mỗi chặng (cách nhau bằng /) có những câu nào trong 8 câu của sets; dấu "-" đầu chặng: bỏ câu đố hình của TRIP vì trùng ý */
  var ASK = {
    u1: "7/0 6/1 4/- 3 2/5", u2: "/- 1 2 4/0/3 5 6/7", u3: "/1 5/- 0 4/- 2/3 6 7", u4: "- 5/- 0 7 2/1/- 3 4 6/", u5: "3 5/- 0 1 2/6/- 4 7/",
    u6: "0/- 1 2 3/- 4 6/- 5 7/", u7: "6/- 0 1 3/- 2 4 7/5/", u8: "/- 2 3/- 0 7 4/- 1 5/6", u9: "6/0 2/3 4/- 1 5/7", u10: "5/- 0/3 4/- 2 6 7/1",
    u11: "7/2 6/- 0 1 3/- 4 5/", u12: "3/0 1/5 2/- 4 6 7/", u13: "/0/- 1 6 7/2/- 4 3 5/", u14: "- 1/0 5/2 6/- 3 4/7", u15: "/3 1/2 6/- 0 4 5/7", u16: "3/4 1/2/- 0 7 5/- 6/"
  };
  var NAME = {}, RAW = "👵grandma=bà;👴grandpa=ông;👩mom=mẹ;👨dad=bố;👧girl=bạn gái;👦boy=bạn trai;👶baby=em bé;🎂birthday cake=bánh sinh nhật;🌳tree=cây;✏️pencil=bút chì;📄paper=tờ giấy;🌻sunflower=hoa hướng dương;🐶dog=chó;⚽ball=quả bóng;🌵cactus=xương rồng;i:lotus lotus=hoa sen;🐸frog=ếch;🐟fish=cá;☀️sun=mặt trời;💧water=nước;🍬candy=kẹo;🧸teddy bear=gấu bông;🌱little plant=cây con;" +
    "🦀crab=cua;i:starfish starfish=sao biển;i:seagull seagull=hải âu;🦋butterfly=bướm;🐘elephant=voi;🐫camel=lạc đà;🐒monkey=khỉ;🐳whale=cá voi;🐙octopus=bạch tuộc;🐢turtle=rùa;🐦bird=chim;🦇bat=dơi;🐝bee=ong;🐄cow=bò;🏭factory=nhà máy;🚗car=ô tô;👃nose=mũi;👂ear=tai;👣feet=bàn chân;i:lungs lungs=phổi;🎈balloon=bóng bay;🦷tooth=răng;🦴bone=xương;😷mask=khẩu trang;👑crown=vương miện;🎀bow=cái nơ;✋hand=bàn tay;" +
    "📚books=sách;✂️scissors=kéo;🛏️bed=giường;🛁bathtub=bồn tắm;🥁drum=cái trống;🎉party popper=pháo giấy;🧦socks=tất;🍌banana=chuối;📖book=quyển sách;🦸superhero=siêu anh hùng;🔖bookmark=cái đánh dấu trang;🍦ice cream=kem;🥤drink=đồ uống;🚜tractor=máy kéo;👩‍🌾farmer=nông dân;🐔hen=gà mái;👩‍⚕️doctor=bác sĩ;👨‍🍳cook=đầu bếp;👷builder=thợ xây;💵money=tiền;🍚rice=cơm;🏠house=ngôi nhà;🍂leaves=lá rụng;i:street-cleaner street cleaner=cô lao công;🗑️trash can=thùng rác;" +
    "🥞pancakes=bánh kếp;🍲soup=canh;🍳egg=trứng rán;🧴cleaning liquid=nước tẩy rửa;💊pills=thuốc viên;⚠️danger sign=biển nguy hiểm;🍭lollipop=kẹo mút;👀eyes=mắt;🥛milk=sữa;🤢sick face=mặt buồn nôn;📞phone=điện thoại;🥄spoon=cái thìa;🚐van=xe van;🛵motorbike=xe máy;🛋️sofa=ghế sofa;🚌bus=xe buýt;🚆train=tàu hỏa;⛴️ferry=phà;✈️airplane=máy bay;🚦traffic light=đèn giao thông;🔴red=màu đỏ;🟡yellow=màu vàng;🟢green=màu xanh;⛵boat=thuyền;i:helmet helmet=mũ bảo hiểm;👒hat=mũ;🎒backpack=ba lô;" +
    "🛒shopping cart=xe đẩy;🍞bread=bánh mì;🍎apple=táo;👩‍💼seller=người bán hàng;🛍️shopping bags=túi mua sắm;🏪store=cửa hàng;📱cell phone=điện thoại di động;🌋volcano=núi lửa;👕T-shirt=áo phông;🦓zebra=ngựa vằn;🐯tiger=hổ;🌲forest tree=cây rừng;🔥fire=lửa;🌧️rain=mưa;🌈rainbow=cầu vồng;♻️recycle=tái chế;🧤gloves=găng tay;🎠merry-go-round=vòng quay ngựa gỗ;🏃runner=người chạy;🐈cat=mèo;🤕hurt=bị đau;🍵tea=trà;🍪cookie=bánh quy;i:kidneys kidneys=quả thận;🚽toilet=bồn cầu;👟shoe=giày;🧼soap=xà phòng;🍟fries=khoai tây chiên;🧂salt=muối;" +
    "🔢numbers=các con số;n:27 twenty-seven=hai mươi bảy;n:2 two=hai;n:5 five=năm;🥕carrot=cà rốt;💪muscle=cơ bắp;i:bend bend=gập người;🤸cartwheel=nhào lộn;i:body-elbows elbow=khuỷu tay;🧹broom=cái chổi;👨‍👩‍👧family=gia đình;🎸guitar=đàn ghi-ta;📦box=cái hộp;🧽sponge=miếng bọt biển;👗dress=váy;🌸flower=bông hoa;⛄snowman=người tuyết;☔umbrella=cái ô;🧥coat=áo khoác;🕶️sunglasses=kính râm;🏕️campsite=khu cắm trại;🔦flashlight=đèn pin;🌀typhoon=bão;🌊wave=con sóng;📺TV=ti vi;⚡lightning=tia chớp;🐿️squirrel=sóc";
  RAW.split(";").forEach(function (s) { var m = /^((?:i|n):[\w-]+) (.+)=(.+)$/.exec(s) || /^([^A-Za-z]+)(.+?)=(.+)$/.exec(s); if (m) NAME[m[1]] = [m[2], m[3]]; });

  var IMG = ((document.currentScript && document.currentScript.src) || "").replace(/[^\/]*$/, "") + "img/";
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var vi = function (t) { return t ? '<span class="vi-t" lang="vi">' + esc(t) + "</span>" : ""; };
  var plain = function (s) { return String(s).replace(/<[^>]+>/g, ""); };
  function pic(s) { return s.indexOf("i:") === 0 ? '<img src="' + IMG + s.slice(2) + '.svg" alt="">' : s.indexOf("n:") === 0 ? '<span class="lt-num">' + s.slice(2) + "</span>" : s; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- cảnh vẽ ---------- */
  var SUN = '<circle class="lt-sun" cx="700" cy="88" r="36" fill="#ffd54a"/>', CL = '<g class="lt-cloud" fill="#fff" opacity=".9"><ellipse cx="150" cy="92" rx="56" ry="19"/><ellipse cx="172" cy="76" rx="32" ry="22"/></g><g class="lt-cloud b" fill="#fff" opacity=".8"><ellipse cx="470" cy="70" rx="46" ry="15"/><ellipse cx="452" cy="59" rx="24" ry="16"/></g>';
  function r(x, y, w, h, f, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (o || "") + "/>"; }
  function tree(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><path d="M-7 0h14v34H-7z" fill="#8a5a3a"/><path d="M0-92L42-28H-42zM0-60L50 6H-50z" fill="#3f9b57"/></g>'; }
  var SC = {
    meadow: r(0, 0, 800, 340, "#bfe8ff") + SUN + CL + '<path d="M0 220q160-90 340-20t460-30v170H0z" fill="#a5dd84"/><path d="M0 262q220-50 420-10t380-20v108H0z" fill="#7cc862"/>',
    beach: r(0, 0, 800, 340, "#c9efff") + SUN + CL + r(0, 150, 800, 120, "#4fb9e6") + '<path class="lt-wave" d="M-80 218q40-18 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0v60H-80z" fill="#83d4f2"/><path d="M0 252q200-26 420 0t380-6v94H0z" fill="#ffe3a3"/>',
    deep: r(0, 0, 800, 340, "#3aa5dc") + r(0, 130, 800, 210, "#2580bd") + '<path d="M0 300q200-34 400-8t400-6v54H0z" fill="#e9cf8e"/><path d="M90 306q-22-40 0-74t0-70M720 306q22-40 0-74t4-60" fill="none" stroke="#3fae74" stroke-width="12" stroke-linecap="round"/><g class="lt-bub" fill="#fff" opacity=".6"><circle cx="190" cy="280" r="8"/><circle cx="210" cy="240" r="5"/><circle cx="590" cy="270" r="9"/><circle cx="610" cy="220" r="5"/><circle cx="400" cy="250" r="6"/></g>',
    forest: r(0, 0, 800, 340, "#d3f1d6") + SUN + '<path d="M0 210q200-70 400-20t400-20v170H0z" fill="#9ad18c"/>' + tree(70, 200, 1.25) + tree(190, 180, .9) + tree(620, 180, .95) + tree(735, 205, 1.3) + '<path d="M0 262q220-40 420-8t380-14v100H0z" fill="#6fb95d"/>',
    room: r(0, 0, 800, 340, "#ffe9cf") + r(0, 240, 800, 100, "#dcae7c") + r(0, 234, 800, 9, "#fff") + r(80, 40, 150, 120, "#bfe8ff", ' stroke="#fff" stroke-width="10" rx="6"') + '<path d="M155 40v120M80 100h150" stroke="#fff" stroke-width="7"/><path d="M590 120h140" stroke="#b9804a" stroke-width="10" stroke-linecap="round"/><path d="M606 114V78h16v36zM626 114V68h14v46zM644 114V84h18v30z" fill="#ef7f6d"/><circle cx="700" cy="98" r="15" fill="#5fb0dd"/><ellipse cx="400" cy="296" rx="240" ry="26" fill="#f2c5b0"/>',
    school: r(0, 0, 800, 340, "#fff3c9") + r(0, 244, 800, 96, "#d9b382") + r(200, 30, 400, 150, "#3c7a5d", ' stroke="#a9713f" stroke-width="12" rx="8"') + '<path d="M250 84q30-34 60 0t60 0M250 128h130M430 72h110M430 100h80" stroke="#fff" stroke-width="5" fill="none" opacity=".75" stroke-linecap="round"/><path d="M50 36l70 14-70 14zM680 36l70 14-70 14z" fill="#ef7f6d"/>',
    city: r(0, 0, 800, 340, "#c9ecff") + CL + r(30, 90, 90, 160, "#f4b183") + r(130, 50, 80, 200, "#9ec5e8") + r(220, 110, 110, 140, "#f7d774") + r(470, 70, 90, 180, "#e59aa8") + r(570, 110, 100, 140, "#9fd3b4") + r(680, 56, 90, 194, "#b9a7e0") + '<path d="M48 110h54M48 140h54M48 170h54M146 74h48M146 104h48M146 134h48M240 132h70M240 162h70M488 94h54M488 124h54M488 154h54M588 134h64M588 164h64M698 80h54M698 110h54M698 140h54" stroke="#fff" stroke-width="13" stroke-dasharray="14 10" opacity=".85"/>' + r(0, 236, 800, 104, "#7d8794") + '<path d="M0 314h800" stroke="#fff" stroke-width="6" stroke-dasharray="44 30"/>',
    storm: r(0, 0, 800, 340, "#6c7f9b") + '<g fill="#4b5a73"><ellipse cx="160" cy="44" rx="130" ry="36"/><ellipse cx="420" cy="34" rx="160" ry="38"/><ellipse cx="680" cy="48" rx="130" ry="38"/></g><g class="lt-rain" stroke="#bfe0f7" stroke-width="4" stroke-linecap="round" opacity=".75"><path d="M80 90l-12 34M180 110l-12 34M280 84l-12 34M380 116l-12 34M480 90l-12 34M580 112l-12 34M680 88l-12 34M760 116l-12 34M130 170l-12 34M330 180l-12 34M530 174l-12 34M720 184l-12 34"/></g><path d="M0 262q220-40 420-8t380-14v100H0z" fill="#5c8f5b"/>'
  };
  function scene(n) { return '<svg class="lt-bg" viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + (SC[n] || SC.meadow) + "</svg>"; }

  /* ---------- tiếng ---------- */
  var AC = null, RUN = 0;
  function tone(list) {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume();
      list.forEach(function (f, i) { var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i * 0.11; o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.14, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + 0.26); });
    } catch (e) {}
  }
  function speak(t) {
    var g = document.querySelector(".lt-guide"), id = ++RUN;
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(plain(t)), sp = 1; try { sp = parseFloat(localStorage.getItem("lophoc.speed")) || 1; } catch (e) {}
    u.lang = "en-US"; u.rate = 0.9 * sp; if (window.LopHocVoice) LopHocVoice.apply(u, 0);
    u.onstart = function () { if (id === RUN && g) g.classList.add("talk"); };
    u.onend = u.onerror = function () { if (g) g.classList.remove("talk"); };
    window.__ltUtt = u; speechSynthesis.speak(u);
  }

  /* ---------- chuyến đi ---------- */
  var S = null;
  function key(id) { return "lophoc.trip." + id; }
  function load(id) { try { return JSON.parse(localStorage.getItem(key(id)) || "[]"); } catch (e) { return []; } }
  function save() { try { localStorage.setItem(key(S.id), JSON.stringify(S.got)); } catch (e) {} }
  function stop(k) { var a = S.trip[k].split("|"); return { sc: a[0], cast: a[1].split(" "), q: a[2], qv: a[3], ok: a[4], o: a.slice(4) }; }
  function actor(s, i, extra) {
    var n = NAME[s] || ["", ""];
    return '<button type="button" class="lt-act" style="--d:' + (i * 0.35) + 's" ' + (extra || 'data-lt="act"') + ' data-say="' + esc(n[0]) + '" aria-label="' + esc(n[0]) + '"><span class="lt-tag">' + esc(n[0]) + vi(n[1]) + '</span><span class="lt-pic" aria-hidden="true">' + pic(s) + "</span></button>";
  }
  function road() {
    var n = S.L.length;
    return '<div class="lt-top"><button type="button" class="lt-exit" data-lt="exit"><span aria-hidden="true">✕</span> <span>Exit' + vi("Thoát") + '</span></button><div class="lt-road" role="group" aria-label="Stops">' + S.L.map(function (x, k) {
      return '<button type="button" class="lt-stop' + (S.got[k] ? " got" : "") + '" data-lt="go" data-i="' + k + '"' + (k === S.k && S.on ? ' aria-current="step"' : "") + ' aria-label="Stop ' + (k + 1) + ": " + esc(x.t) + '">' + (S.got[k] ? "⭐" : k + 1) + "</button>";
    }).join("") + '<span class="lt-walk" style="left:calc(' + (S.on === 2 ? 100 : n > 1 ? S.k / (n - 1) * 100 : 0) + '% + ' + (S.on === 2 ? -23 : n > 1 ? 23 - S.k / (n - 1) * 46 : 23) + 'px)" aria-hidden="true">🦜</span></div></div>';
  }
  /* thứ tự trên màn hình: đường đi → vẹt nói (câu hoặc câu hỏi) → cảnh → hàng nút dưới cùng */
  function foot(right) { return '<div class="lt-foot">' + (S.i > 0 ? '<button type="button" class="lt-back" data-lt="back"><span aria-hidden="true">◀</span> <span>Back' + vi("Câu trước") + "</span></button>" : "<span></span>") + '<div class="lt-act-r">' + right + "</div></div>"; }
  var HINT = function (t, v) { return '<span class="lt-hint">👆 ' + t + vi(v) + "</span>"; };
  function bubble(html, btn, cls) {
    return '<div class="lt-talk ' + (cls || "") + '"><span class="lt-guide" aria-hidden="true">🦜</span><div class="lt-bub-box" aria-live="polite">' + html + "</div>" + (btn || "") + "</div>";
  }
  function big(act, en, v, ic) { return '<button type="button" class="btn primary lt-next" data-lt="' + act + '">' + (ic ? '<span aria-hidden="true">' + ic + "</span> " : "") + "<span>" + esc(en) + vi(v) + "</span></button>"; }
  function ear(t) { return '<button type="button" class="lt-ear" data-lt="ear" data-say="' + esc(plain(t)) + '" aria-label="Listen again">🔊</button>'; }
  /* việc của từng chặng: câu nói (l) → câu đố hình (p) → câu đố kiến thức (q) → làm thử (t) */
  function build(L, T, id, Q) {
    var A = (ASK[id] || "").split("/");
    return L.map(function (x, k) {
      var p = T[k].split("|"), a = (A[k] || "").split(" "), it = x.s.map(function (s) { return { l: s }; });
      if (p[2] && a[0] !== "-") it.push({ p: 1 });
      a.forEach(function (n) { if (/\d/.test(n) && Q[+n]) it.push({ q: Q[+n] }); });
      if (!p[2]) it.push({ t: 1 });
      return it;
    });
  }
  function cur() { return S.items[S.k][S.i]; }
  function dots() { var it = S.items[S.k]; return '<span class="lt-dots" aria-hidden="true">' + it.map(function (x, i) { return '<i class="' + (x.l ? "" : "q") + (i <= S.i ? " on" : "") + '"></i>'; }).join("") + "</span>"; }
  var NEXT = function () { return big("next", "Next", "Tiếp", "▶"); };
  function view() {
    var n = S.L.length, mid, low, ft;
    if (!S.on) {
      var c = stop(0), all = []; S.trip.forEach(function (_, k) { stop(k).cast.forEach(function (a) { if (all.indexOf(a) < 0 && k < n - 1) all.push(a); }); });
      var pals = [0, 1, 2, 3].map(function (i) { return all[Math.floor(i * all.length / 4)]; });
      return '<div class="lt-stage">' + scene(c.sc) + '<div class="lt-cast pals">' + pals.map(function (a, i) { return actor(a, i); }).join("") + '</div><div class="lt-cover"><span class="lt-hero" aria-hidden="true">🦜</span><b>' + esc(S.title) + vi(S.titleV) + "</b>" + big("start", "Let's go!", "Đi thôi!", "🎒") + "</div></div>";
    }
    if (S.on === 2) {
      var g = S.L.filter(function (_, k) { return S.got[k]; }).length;
      return road() + '<div class="lt-stage">' + scene(stop(n - 1).sc) + '<div class="lt-cover"><span class="lt-medal" aria-hidden="true"><i>' + S.ic + '</i></span><b>You did it!' + vi("Con làm được rồi!") + '</b><span class="lt-stars" aria-label="' + g + ' stars">' + "⭐".repeat(g) + '<span style="opacity:.5">' + "☆".repeat(n - g) + '</span></span><button type="button" class="btn" data-lt="again">🔄 <span>Play again' + vi("Đi lại lần nữa") + '</span></button></div></div><div class="lt-foot"><span></span><div class="lt-act-r">' + big("done", "Done", "Xong, học tiếp", "✅") + "</div></div>";
    }
    var x = S.L[S.k], p = stop(S.k), c1 = cur();
    if (c1.p) {
      if (!S.opt) S.opt = shuffle(p.o);
      mid = '<div class="lt-cast quiz">' + S.opt.map(function (o, i) { return actor(o, i, 'data-lt="pick"' + (o === p.ok ? ' data-ok="1"' : "")); }).join("") + "</div>";
      low = bubble('<p class="lt-line q">' + esc(p.q) + vi(p.qv) + "</p>", ear(p.q), "ask"); ft = HINT("Tap the right picture", "Bấm vào hình đúng");
    } else if (c1.q) {
      if (!S.opt) S.opt = shuffle(c1.q.o.map(function (o, i) { return [o[0], o[1], i === 0]; }));
      mid = '<div class="lt-know"><span class="lt-pic" aria-hidden="true">' + c1.q.pic + '</span><div class="lt-signs">' + S.opt.map(function (o, i) {
        return '<button type="button" class="lt-sign" style="--d:' + i * 0.24 + 's" data-lt="pick"' + (o[2] ? ' data-ok="1"' : "") + ' data-say="' + esc(o[0]) + '">' + esc(o[0]) + vi(o[1]) + "</button>";
      }).join("") + "</div></div>";
      low = bubble('<p class="lt-line q">' + esc(c1.q.q) + vi(c1.q.v) + "</p>", ear(now()), "ask"); ft = HINT("Tap the right answer", "Bấm vào câu đúng");
    } else {
      mid = '<div class="lt-cast ' + p.sc + '">' + p.cast.map(function (a, i) { return actor(a, i); }).join("") + "</div>";
      low = c1.t ? bubble('<p class="lt-line q">Can you try it at home?' + vi("Con về nhà làm thử nhé?") + "</p>", "", "ask")
        : bubble('<p class="lt-line">' + c1.l[0] + vi(c1.l[1]) + "</p>", ear(c1.l[0]));
      ft = c1.t ? big("try", "Yes, I can!", "Dạ được!", "🙋") : NEXT();
    }
    return road() + low + '<div class="lt-stage">' + scene(p.sc) + (c1.q ? "" : '<h4 class="lt-title">' + esc(x.t) + vi(x.tv) + "</h4>") + mid + "</div>" + foot(dots() + ft);
  }
  function paint(say) { var b = document.getElementById("lt"); if (!b) return; b.innerHTML = view(); b.classList.toggle("full", !!S.on); var h = b.closest(".kstep"); if (h) h.classList.toggle("lt-on", !!S.on); if (say) speak(say); }
  function now() {
    var x = S.L[S.k], c = cur();
    if (c.l) return (S.i === 0 ? x.t + " " : "") + c.l[0];
    if (c.p) return stop(S.k).q;
    if (c.q) return c.q.q + " " + (S.opt || []).map(function (o) { return o[0]; }).join("? ") + "?";
    return "Can you try it at home?";
  }
  function step() { S.opt = null; S.won = false; paint(); speak(now()); }
  function to(k) { S.on = 1; S.k = k; S.i = 0; step(); }
  function win() {
    S.won = true; tone([660, 880, 1175]); burst(8);
    if (S.i < S.items[S.k].length - 1) return; /* việc cuối của chặng mới được sao */
    S.got[S.k] = 1; save();
    var st = document.querySelectorAll(".lt-stop")[S.k]; if (st) { st.classList.add("got", "pop"); st.textContent = "⭐"; }
  }
  function burst(n) {
    var st = document.querySelector(".lt-stage"); if (!st) return;
    for (var i = 0; i < n; i++) { var e = document.createElement("span"); e.className = "lt-fx burst"; e.setAttribute("aria-hidden", "true"); e.textContent = ["⭐", "🌟", "🎉", "✨"][i % 4]; e.style.left = 8 + Math.random() * 84 + "%"; e.style.animationDelay = Math.random() * 0.5 + "s"; st.appendChild(e); setTimeout(e.remove.bind(e), 2200); }
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-lt]"); if (!b || !S) return;
    var a = b.getAttribute("data-lt"), t = b.getAttribute("data-say");
    if (a === "start") { tone([523, 784]); var f0 = 0; while (f0 < S.L.length && S.got[f0]) f0++; to(f0 < S.L.length ? f0 : 0); } /* đi tiếp từ chặng chưa có sao */
    else if (a === "exit" || a === "done") {
      RUN++; if ("speechSynthesis" in window) speechSynthesis.cancel();
      S.on = 0; S.opt = null; var hb = document.getElementById("lt").closest(".kstep"); paint();
      var nx = a === "done" && hb && hb.querySelector(".go-next"); if (nx) nx.click(); window.scrollTo(0, 0);
    }
    else if (a === "back") { if (S.i > 0) S.i--; step(); }
    else if (a === "again") { S.got = []; save(); to(0); }
    else if (a === "go") to(+b.getAttribute("data-i"));
    else if (a === "ear") speak(t);
    else if (a === "act") { b.classList.remove("hop"); void b.offsetWidth; b.classList.add("hop"); tone([700 + Math.random() * 300]); speak(t); setTimeout(function () { b.classList.remove("hop"); }, 1900); }
    else if (a === "try") { win(); b.outerHTML = big("next", "Next", "Tiếp", "▶"); var q = document.querySelector(".lt-line"); if (q) q.innerHTML = "Great! Have fun!" + vi("Tuyệt! Làm vui nhé!"); speak("Great! Have fun!"); }
    else if (a === "pick") {
      if (S.won) { speak(t); return; }
      if (b.hasAttribute("data-ok")) {
        var c = cur(), box = document.querySelector(".lt-talk"), ln = document.querySelector(".lt-line");
        b.classList.add("right", "hop"); win();
        if (c.q) { ln.innerHTML = "🌟 " + esc(c.q.x) + vi(c.q.xv); speak("That's right! " + c.q.x); } else speak("That's right! " + t + "!");
        var er = box.querySelector(".lt-ear"); if (er && c.q) er.setAttribute("data-say", c.q.x);
        var hn = document.querySelector(".lt-hint"); if (hn) hn.outerHTML = NEXT();
      } else { b.classList.remove("no"); void b.offsetWidth; b.classList.add("no", "seen"); tone([260, 220]); speak(t + "? Try again!"); }
    }
    else if (a === "next") {
      if (S.i < S.items[S.k].length - 1) { S.i++; step(); }
      else if (S.k + 1 < S.L.length) to(S.k + 1);
      else { S.on = 2; paint("You did it! Great job!"); tone([523, 659, 784, 1047]); burst(18); }
    }
  });
  document.addEventListener("lophoc:stop", function () { RUN++; var g = document.querySelector(".lt-guide"); if (g) g.classList.remove("talk"); });

  /* đang đi: ẩn dòng tiêu đề của bước để cảnh và nút Next vừa một màn hình iPad */
  var css = ".lt-on>.step-head{display:none}.lt-cast.deep .lt-act:nth-child(even){margin-bottom:56px}.lt-cast.deep .lt-act:nth-child(1){margin-bottom:18px}.lt{max-width:900px;margin:0 auto}.lt-road{position:relative;display:flex;justify-content:space-between;align-items:center;margin:26px 4px 12px}.lt-road::before{content:'';position:absolute;left:20px;right:20px;top:50%;border-top:5px dotted var(--line)}" +
    ".lt-stop{position:relative;width:46px;height:46px;border-radius:50%;border:3px solid var(--line);background:var(--surface);color:var(--ink);font:800 1.15rem var(--f-display);cursor:pointer;padding:0}.lt-stop[aria-current]{border-color:var(--accent);background:var(--accent-soft);transform:scale(1.12)}.lt-stop.got{border-color:#f2b600;background:#fff6d1}.lt-stop.pop{animation:ltPop .7s}" +
    ".lt-walk{position:absolute;top:-24px;font-size:1.7rem;transform:translateX(-50%);animation:ltBob 1.2s ease-in-out infinite alternate;pointer-events:none}" +
    ".lt-stage{position:relative;height:clamp(230px,41vh,350px);border-radius:24px;overflow:hidden;border:3px solid var(--line);background:#bfe8ff}.lt-bg{position:absolute;inset:0;width:100%;height:100%}" +
    ".lt-title{position:absolute;left:50%;top:12px;transform:translateX(-50%);margin:0;z-index:2;background:rgba(255,255,255,.94);color:#1f2d3a;border-radius:16px;padding:6px 18px;font:800 1.25rem/1.25 var(--f-display);text-align:center;max-width:88%;width:max-content}.lt-stage .vi-t{color:#4a5a68}" +
    ".lt-cast{position:absolute;left:0;right:0;bottom:12px;display:flex;justify-content:space-evenly;align-items:flex-end;padding:0 10px}" +
    ".lt-act{position:relative;border:0;background:none;padding:0;cursor:pointer;font:inherit;animation:ltIn .5s backwards;animation-delay:calc(var(--d)/2)}.lt-pic{display:block;font-size:clamp(3.4rem,10.5vw,6.4rem);line-height:1.12;filter:drop-shadow(0 5px 3px rgba(0,0,0,.22));animation:ltBob 1.5s ease-in-out infinite alternate;animation-delay:var(--d)}.lt-pic img{display:block;width:1.12em;height:1.12em}" +
    ".lt-num{display:grid;place-items:center;width:1.5em;height:1.5em;border-radius:22%;background:#fff;color:#1f5fa8;font:800 .62em/1 var(--f-display)}" +
    ".lt-tag{position:absolute;left:50%;bottom:100%;transform:translateX(-50%) scale(.4);opacity:0;transition:.18s;background:#fff;color:#1f2d3a;border-radius:14px;padding:4px 14px;font:800 1.15rem/1.2 var(--f-display);white-space:nowrap;pointer-events:none;z-index:3;text-align:center}.lt-act.hop .lt-tag{opacity:1;transform:translateX(-50%) scale(1)}.lt-act.hop .lt-pic{animation:ltHop .6s 2}" +
    ".lt-act:first-child .lt-tag{left:0;transform:scale(.4)}.lt-act:first-child.hop .lt-tag{transform:none}.lt-act:last-child .lt-tag{left:auto;right:0;transform:scale(.4)}.lt-act:last-child.hop .lt-tag{transform:none}" +
    ".lt-cast.quiz .lt-act{background:rgba(255,255,255,.86);border:4px solid #fff;border-radius:26px;padding:8px 14px}.lt-act.no{animation:ltNo .45s}.lt-act.seen{opacity:.55}.lt-cast.quiz .lt-act.right{border-color:#35b45a;background:#e6fbe9}.lt-cast.quiz .lt-tag{bottom:calc(100% + 6px)}" +
    ".lt-talk{display:flex;align-items:center;gap:12px;margin-top:14px;min-height:104px}.lt-guide{flex:none;font-size:3.6rem;line-height:1}.lt-guide.talk{animation:ltTalk .32s ease-in-out infinite alternate}" +
    ".lt-bub-box{position:relative;flex:1;min-width:0;background:var(--accent-soft);border-radius:20px;padding:12px 18px}.lt-bub-box::before{content:'';position:absolute;left:-10px;top:50%;margin-top:-9px;border:9px solid transparent;border-left:0;border-right-color:var(--accent-soft)}.lt-line{margin:0;font-size:1.4rem;line-height:1.35;font-weight:600;animation:ltIn .35s}.lt-line b{color:var(--accent)}.lt-line .vi-t{font-weight:400}.lt-line.q{font-weight:800}.ask .lt-bub-box{background:#fff3c4;color:#1f2d3a}.ask .lt-bub-box::before{border-right-color:#fff3c4}.ask .vi-t{color:#5c5130}" +
    ".lt-dots{display:flex;gap:6px;margin-top:8px}.lt-dots i{width:9px;height:9px;border-radius:50%;background:var(--line)}.lt-dots i.on{background:var(--accent)}.lt-dots i.q{width:12px;height:12px;margin-top:-1px;border-radius:3px;transform:rotate(45deg)}.lt-dots i.q.on{background:#f2a900}" +
    ".lt-know{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:4%;padding:12px 16px}.lt-know>.lt-pic{flex:none;max-width:38%;text-align:center}.lt-know>.lt-pic img{display:inline-block;width:auto;height:1.5em!important}.lt-signs{display:flex;flex-direction:column;gap:12px;flex:0 1 460px;min-width:0}.lt-sign{border:4px solid #a9713f;background:#fff4da;color:#1f2d3a;border-radius:18px;padding:10px 18px;min-height:62px;font:800 1.3rem/1.2 var(--f-display);cursor:pointer;text-align:left;box-shadow:0 5px 0 #a9713f;animation:ltIn .4s backwards;animation-delay:var(--d)}.lt-sign:active{transform:translateY(3px)}html.bi .lt-sign .vi-t{display:block}.lt-sign .vi-t{font:italic 400 1rem/1.25 var(--f-body)}.lt-sign.seen{opacity:.55}.lt-sign.no{animation:ltNo .45s}.lt-sign.right{background:#d9f7df;border-color:#35b45a;box-shadow:0 5px 0 #35b45a;animation:ltPopS .5s}@keyframes ltPopS{50%{transform:scale(1.07)}}" +
    ".lt-ear{flex:none;width:52px;height:52px;border-radius:50%;border:2px solid var(--line);background:var(--surface);font-size:1.4rem;cursor:pointer}.lt-next{flex:none;font-size:1.15rem;padding:14px 22px;border-radius:18px}.lt-next .vi-t{color:inherit!important;opacity:.9}" +
    ".lt-cover{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;pointer-events:none}.lt-cover .btn{pointer-events:auto}.pals .lt-act:nth-child(2){margin-right:15%}.pals .lt-act:nth-child(3){margin-left:15%}.lt-cover>b{background:rgba(255,255,255,.94);color:#1f2d3a;border-radius:18px;padding:8px 24px;font:800 1.7rem/1.2 var(--f-display)}.lt-hero{font-size:5rem;line-height:1;animation:ltBob .9s ease-in-out infinite alternate}" +
    ".lt-medal{width:104px;height:104px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(#fff6c9,#ffc933);border:7px solid #f2a900;font-size:3.4rem;animation:ltPop .8s}.lt-medal i{font-style:normal;line-height:1}.lt-stars{font-size:1.7rem;letter-spacing:4px}" +
    ".lt-fx{position:absolute;top:-40px;font-size:2rem;z-index:4;pointer-events:none;animation:ltFall 1.6s ease-in forwards}" +
    ".lt-cloud{animation:ltDrift 14s ease-in-out infinite alternate}.lt-cloud.b{animation-duration:20s;animation-direction:alternate-reverse}.lt-wave{animation:ltWave 4s linear infinite}.lt-bub{animation:ltBub 5s ease-in infinite}.lt-rain{animation:ltRain .7s linear infinite}" +
    "@keyframes ltBob{to{transform:translateY(-7px)}}.lt-walk{animation-name:ltBobW}@keyframes ltBobW{from{transform:translateX(-50%)}to{transform:translate(-50%,-5px)}}@keyframes ltHop{40%{transform:translateY(-38px) rotate(-9deg) scale(1.1)}70%{transform:translateY(0) scale(1.06,.92)}}@keyframes ltIn{from{opacity:0;transform:translateY(24px)}}@keyframes ltNo{25%{transform:translateX(-12px)}50%{transform:translateX(12px)}75%{transform:translateX(-7px)}}@keyframes ltTalk{to{transform:rotate(-9deg) scale(1.08)}}@keyframes ltPop{0%{transform:scale(.2)}60%{transform:scale(1.35)}}@keyframes ltFall{to{transform:translateY(420px) rotate(260deg);opacity:0}}@keyframes ltDrift{to{transform:translateX(70px)}}@keyframes ltWave{to{transform:translateX(80px)}}@keyframes ltBub{to{transform:translateY(-240px);opacity:0}}@keyframes ltRain{to{transform:translate(-12px,34px)}}" +
    /* đang đi: chiếm trọn khung bài, mọi thứ vừa một màn hình, không phải cuộn (cô dặn 2026-12-29: giao diện khó dùng) */
    ".lt.full{position:fixed;inset:0;z-index:60;max-width:none;margin:0;background:var(--bg);display:flex;flex-direction:column;gap:10px;padding:10px max(16px,calc((100vw - 1100px)/2)) 12px}html:has(.kstep.on .lt.full){overflow:hidden}.lt.full>*{flex:none}.lt.full .lt-stage{flex:1 1 0;height:auto;min-height:120px}" +
    ".lt-top{display:flex;align-items:center;gap:18px;padding-top:16px}.lt-top .lt-road{flex:1;margin:0}.lt-exit,.lt-back{flex:none;border:2px solid var(--line);background:var(--surface);color:var(--ink);border-radius:16px;min-height:48px;padding:6px 16px;font:700 1.05rem/1.15 var(--f-display);cursor:pointer}.lt-exit .vi-t,.lt-back .vi-t{display:none}" +
    ".lt.full .lt-talk{margin:0;min-height:84px}.lt-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:62px}.lt-act-r{display:flex;align-items:center;gap:18px}.lt-act-r .lt-dots{margin:0}.lt-act-r .lt-next{min-width:150px;min-height:60px;font-size:1.3rem;margin:0}.lt-hint{font-weight:700;font-size:1.1rem;color:var(--muted)}" +
    ".lt.full .lt-pic{font-size:clamp(3rem,min(10.5vw,19vh),7rem)}.lt-know{overflow:auto}.lt:not(.full) .lt-stage{min-height:290px}.lt:not(.full) .lt-hero{font-size:4rem}" +
    "@media(max-height:560px){.lt.full{gap:6px;padding-top:4px;padding-bottom:6px}.lt.full .lt-talk{min-height:0}.lt.full .lt-guide{font-size:2.4rem}.lt.full .lt-line{font-size:1.15rem}.lt.full .lt-bub-box{padding:6px 14px}.lt-act-r .lt-next{min-height:48px;padding:6px 18px}.lt-foot{min-height:50px}.lt-sign{min-height:44px;padding:5px 14px;font-size:1.1rem}.lt-signs{gap:8px}.lt-title{font-size:1rem;padding:3px 14px}}" +
    "@media(max-width:620px){.lt-top{gap:10px}.lt-exit>span:last-child{display:none}.lt-hint{font-size:1rem}.lt-act-r{gap:10px}.lt-act-r .lt-next{min-width:120px}}" +
    "@media(max-width:620px){.lt-talk{flex-wrap:nowrap}.lt-guide{font-size:2.6rem}.lt-bub-box{flex:1 1 60%}.lt-line{font-size:1.2rem}.lt-next{margin-left:auto}.lt-stop{width:40px;height:40px}.lt-title{font-size:1.05rem}.lt-cast.quiz .lt-act{padding:5px 8px;border-radius:18px}.lt-know{flex-direction:column;gap:6px;padding:6px 10px}.lt-know>.lt-pic{font-size:2.6rem;max-width:none}.lt-signs{flex:none;width:100%;gap:9px}.lt-sign{font-size:1.05rem;padding:6px 12px;min-height:48px}.lt-sign .vi-t{font-size:.85rem}}" +
    "@media(prefers-reduced-motion:reduce){.lt *{animation:none!important}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  window.LearnTrip = {
    TRIP: TRIP, NAME: NAME, ASK: ASK, SC: SC, build: build,
    wrap: function (steps, r) {
      var d = (window.NC_DATA || {})[r.id], T = TRIP[r.id];
      if (!d || !d.learn || !T || T.length !== d.learn.length) return steps;
      var w = window.SPEAK && SPEAK.units[r.units[r.units.length - 1]] || {};
      var Q = ((d.sets || [])[0] || [])[2] || [];
      S = { id: r.id, L: d.learn, trip: T, items: build(d.learn, T, r.id, Q), k: 0, i: 0, on: 0, got: load(r.id), ic: pic(w.ic || "🏅"), title: w.en || r.title, titleV: w.vi };
      return steps.filter(function (s) { return s.k !== "prac" || !ASK[r.id]; }).map(function (s) {
        return s.k !== "learn" ? s : { k: "learn", ic: s.ic, t: s.t, say: "Let's go on a trip! Tap to start.", vi: "Cùng đi khám phá nào! Bấm nút để bắt đầu.", body: '<div class="lt" id="lt">' + view() + "</div>" };
      });
    }
  };
})();
