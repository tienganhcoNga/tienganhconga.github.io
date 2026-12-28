# Hướng dẫn đưa trang lên GitHub Pages

## Cấu trúc thư mục

```
lop-hoc/
├── index.html              ← Trang chủ: cột trái Khối lớp → Chủ đề, bên phải là bài học + tab Đáp án. Trang đầu có mục 📖 Hướng dẫn cho ba mẹ (tab Cách dùng chung · Mầm non · Lớp 1 · Lớp 4; link #huong-dan hoặc #huong-dan/lop-1), viết thẳng trong index.html: thêm phần mới cho bé thì sửa cả ở đây
├── manifest.webmanifest, sw.js, assets/app/ ← Web App (cài lên màn hình điện thoại): sw.js luôn lấy bản mới trên mạng trước, mất mạng thì dùng bản đã mở; đổi cách lưu thì tăng CACHE trong sw.js. Nút 📲 Cài app ở cột trái index.html
├── .nojekyll               ← File rỗng, giữ nguyên (để GitHub không xử lý lại file)
├── assets/
│   ├── pin.js              ← Khóa phần Đáp án bằng mã PIN (đổi mã PIN ở đây)
│   ├── course.js / course.css       ← course.css: màu, chữ, khung .block, nút, thẻ dùng chung cho mọi trang bài học (kể cả thanh các bước và ô chọn trò chơi). course.js: trang "Ôn 10 chủ đề" lớp 1
│   ├── steps.js            ← Con đường các bước cho bé tự dùng, MỘT bộ cho mọi trang (Mầm non, Ôn tập nói, Giáo án lớp 1, Từ vựng lớp 4): thanh bước ⭐, khung mỗi bước (icon, tên, 🔊, lời hướng dẫn, nút phụ), nút ▶ to sang bước sau, 🏆 ▶ sang bài sau. Trang chỉ khai báo các bước rồi gọi KID.use / KID.bar / KID.panel; cách dùng ghi ở đầu file. Phải nạp trước preschool.js / speaking.js / script của units-lop-4.html
│   ├── cta.js              ← Nút "bấm tiếp đây": mỗi lúc chỉ MỘT nút chính nhún và có vệt sáng (lớp .cta-now, kiểu ở course.css), theo thứ tự trái → phải, trên → dưới; bé bấm rồi thì sang nút kế tiếp; nút sang Unit/bài khác chỉ nhún ở bước cuối. Nạp ngay sau course.css ở mọi trang của bé
│   ├── preschool.js / preschool.css ← Phần chạy chung cho lộ trình mẫu giáo (thẻ hình, hội thoại, trò chơi, cẩm nang). Mỗi Unit là con đường cho bé 4–6 tuổi tự đi: 👂 Listen → 🗣️ Say → 🎵 Sing (nếu có) → 🎮 Play → 🎤 Speak, mỗi lần hiện một bước (`data-step`), máy đọc lời hướng dẫn, nút ▶ to sang bước sau, xong bước được ⭐ (localStorage `lophoc.mg.steps`); trò chơi không ghi điểm số, câu sai hiện 🔁 màu cam. Trang nào có `book:{title,note,rows}` thì Lộ trình hiện bảng đối chiếu với sách học trên lớp
│   ├── pos-art.js          ← Hình vị trí dùng chung cho Mầm non: POS('in' | 'on' | 'under' | 'next to' | 'behind' | 'in front of' | 'table'); tranh cảnh cho trò 📍 Where is it?: POS.scene('🐈','on','box') (con/vật, vị trí, chỗ: box, water, rock, boat, bed, chair, table, desk, bag, door, house, tree, bridge hoặc một emoji); preschool.js tự thêm bậc nghe "👂 Listen and find" sau mỗi trò có tranh cảnh
│   ├── mystery.js          ← Trò 🎁 Mystery box (Mầm non: preschool.js, Lớp 1 + Ôn tập nói Mầm non: speaking.js): hộp quà hé nắp, bé nói to tên hình thì hộp mở, chú vẹt 🦜 nhại lại giọng bé. Trang nào nạp file này (trước preschool.js/speaking.js) mới có trò
│   ├── pictalk.js          ← 🎨 Picture talk (Mầm non, bước Say của trang Giai đoạn + Talk của Ôn tập nói): một mẫu câu, bé bấm hình của Unit để thay từ. Mẫu câu từng Unit ở vocab/mau-giao-pat.js (nạp cả hai file trước preschool.js/speaking.js)
│   ├── vocab.js            ← 📚 Kho từ vựng dùng chung (LopHocVocab): mỗi khối lớp MỘT file trong assets/vocab/, các trang chỉ trỏ tới Unit, không chép từ. Cách dùng ghi ở đầu file
│   ├── vocab/mau-giao.js   ← TỪ VỰNG MẦM NON (26 Unit a1–a8, b1–b8, c1–c10). Sửa từ ở đây là trang Giai đoạn 1–3, Ôn tập nói Mầm non và 📒 Words I know của Giáo án lớp 1 cùng đổi
│   ├── vocab/lop-1.js      ← TỪ VỰNG LỚP 1 (g1–g16, Math, Science, truyện, chủ đề thêm). Sửa ở đây là Giáo án lớp 1 và Ôn tập nói lớp 1 (Word bank, Bài tập về nhà) cùng đổi
│   ├── vocab/chuyen-nganh.js ← TỪ VỰNG TIẾNG ANH CHUYÊN NGÀNH (u0–u23, 24 Unit theo 5 giai đoạn, nguồn bộ từ vựng của team, A2–C2)
│   ├── vocab/my-thuat.js   ← TỪ VỰNG TIẾNG ANH DẠY MỸ THUẬT (người lớn 20–40 tuổi dạy studio vẽ): s1–s12 = Starter (ôn ~150 từ cơ bản hằng ngày, 12 nhóm, một bài #m00); m0–m7 = GĐ1 giao tiếp; m8–m15 = GĐ2 đứng lớp vẽ; m16–m19 = GĐ3 phong cách, từ chuyên môn, mạng xã hội, triển lãm; m20–m23 = GĐ4 hỏi đáp tư vấn, họa cụ chuyên sâu, dạy online, tin nhắn mẫu; t1–t12 = 12 bài Giao tiếp hằng ngày theo tuần. Hình tự vẽ: elevator, line-up/down/across, curved-line, banh-chung
│   ├── img/                ← Hình vẽ tay (SVG) cho từ không có emoji phù hợp; trong kho từ ghi hình là "i:ten-file.svg"
│   ├── bilingual.js        ← Nút 🇻🇳 Song ngữ cho phụ huynh (Mầm non, Lớp 1, Lớp 4: Từ vựng và Ôn tập nói): mặc định chỉ tiếng Anh; bật lên thì hiện các <span class="vi-t"> (nghĩa tiếng Việt). Nút nằm trên thanh chọn bài (kidnav.js), nạp trước kidnav.js; preschool.js và speaking.js tự ghi nghĩa từ, câu, tiêu đề
│   ├── vi-dict.js          ← Từ điển Song ngữ (bilingual.js tự nạp): bật Song ngữ thì mọi chữ tiếng Anh trên trang có trong từ điển (nút, tên bài, câu hỏi, lời bài hát, lời nhắc trong trò chơi…) tự hiện thêm nghĩa. Cặp Anh–Việt có sẵn trong dữ liệu trang cũng tự được dùng. Thêm bài mới: mở trang với ?vimiss (vd. on-tap-noi.html?vimiss#r1) để xem chữ còn thiếu nghĩa, rồi thêm vào phần dict
│   ├── speaking.js / speaking.css   ← Phần chạy chung cho các trang "Ôn tập nói" và "Giáo án lớp 1". Mỗi bài là con đường các bước cho bé tự đi: 👂 Listen (thẻ từ / Word bank) → 🎮 Play (nếu có trò chơi) → 🗣️ Talk (bài nói) → 🏠 Home (bài tập về nhà), mỗi lần hiện một bước (`data-step`), máy đọc lời hướng dẫn, nút ▶ to sang bước sau, xong bước được ⭐; `#hw-<unit>` mở thẳng bước 🏠 Home
│   ├── word-games.js       ← 4 trò ôn từ dùng chung cho bước 🎮 Play của từng Unit: 🏎️ Word race, 🎣 Go fishing, 🚇 Metro (xếp câu) / 🚂 Choo-choo (Mầm non: nghe 2–3 từ, bấm hình theo thứ tự), 💂 Royal guard (chọn chính tả / Mầm non: 👍👎). Mầm non chỉ có nghe và hình. Thêm 3 trò "hình bay lên" như thả cảm xúc khi gọi video (chỉ Mầm non và Lớp 1, không có ở Lớp 4): 👏 Reactions (thanh biểu tượng tròn dưới màn hình gọi video), ☁️ Up and away (bong bóng mang hình bay lên, bấm đúng thì nổ), 📹 Video call (4 ô bạn cầm hình, đúng thì ô sáng viền, bạn giơ tay ✋); máy đọc từ, bé bấm đúng hình thì chùm hình bay lên (flyUp). Gắn ở lop-4/units-lop-4.html, lop-1/giao-an-lop-1.html (speaking.js, mã wg-…), mau-giao/giai-doan-1…4.html (preschool.js, type "wg"); trang nào nạp file này mới có trò
│   ├── more-games.js       ← Chỉ Giáo án Lớp 1 (nạp sau word-games.js, trước speaking.js): 12 trò (8 xếp câu NGẮN, 4 ôn từ): 3–5 chữ lấy từ câu ví dụ của Unit (tách theo . ! ?): 🚀 Rocket (bấm chữ theo thứ tự, tên lửa bay lên Mặt Trăng), 🧹 Magic broom (chữ là ngôi sao trên trời đêm, phù thủy bay tới theo thứ tự), 🐒 Mix-up (khỉ tráo hai chữ, bé đổi lại), 🐛 Caterpillar (chọn 1 trong 2 chữ đi tiếp, sâu dài ra rồi hóa bướm), 🐸 Frog jump (nghe câu, chọn chữ còn thiếu), 🧩 Puzzle (ghép nửa đầu với nửa sau), 🕵️ Detective (câu đúng hay sai: câu sai tráo hai chữ, không đọc to), 📻 Radio (nghe, chọn câu vừa nghe trong 3 câu thật của Unit); và 4 trò ôn từ: ✈️ Sky pilot (nhìn hình, lái máy bay vào mây có từ đúng), 🔮 Crystal ball (hình mờ rõ dần, đoán từ), 📮 Stamp album (chọn chữ cái thiếu, nhận tem; album lưu ở localStorage lophoc.stamps), 🎈 Balloon pop (bấm bóng theo thứ tự chữ cái để đánh vần). Loa 🔊 trong các trò này to (84px) và nhún tới khi bé bấm. Nhân vật luôn chuyển động (tên lửa rung và phụt lửa, phù thủy lơ lửng và để vệt ✨, máy bay chao, khỉ và thám tử lắc lư, sâu ngọ nguậy, ếch thở, đài có nốt nhạc bay, quả cầu phát sáng); máy tắt hiệu ứng chuyển động thì đứng yên. File này cũng thêm chuyển động cho các trò CŨ, chỉ trên trang Lớp 1 (CSS gắn html[data-grade="lop-1"]): Listen / Look / Fill / Memory / Say it của speaking.js và Word race, Go fishing, Metro, Royal guard của word-games.js (đáp án hiện lần lượt, đúng thì nảy, hình bồng bềnh, loa to, xe rung, ao có bong bóng, lính gác bước đều, thẻ Memory lật). Metro của Unit 1–4 chỉ dùng câu 3–5 chữ: ghi shortSent:/^u[1-4]$/ trong SPEAK của giao-an-lop-1.html, speaking.js truyền maxWords:5 cho word-games.js. 🧩 Puzzle: mỗi lượt một câu, máy đọc câu, bé chọn mảnh ghép xanh (nửa sau) khớp vào mảnh cam (nửa đầu). Trò nào chỉ có chữ câu hỏi (Detective, Crystal ball, Look and choose, Word race, Sky pilot) có loa đọc câu hỏi. Dưới mỗi trò của more-games.js và word-games.js có ◀ câu trước · Next ▶ câu sau (câu bỏ qua không tính sai, điểm theo S.ans); bấm thẻ trò hoặc tên trò to ở giữa thì chơi lại với bộ câu mới. Stamp album và Balloon pop: chữ cái to (3rem / 2.2rem). Mã trò trong speaking.js là mg-…. Cũng biến thanh chọn trò của bước 🎮 Play thành carousel (cả Mầm non Giai đoạn 1–4 và thanh trò trong nút 🎮 Play của từng nhóm từ ở Ôn tập nói Mầm non: các trang này nạp more-games.js chỉ để có carousel, không thêm trò xếp câu): vuốt ngang, nút ‹ › sang trò trước/sau, trò đang mở phóng to, vào giữa, tên trò hiện to bên dưới
│   ├── kid-games.js        ← 5 trò thêm cho Mầm non (bé chỉ nghe và bấm hình, không có chữ): 🌑 Shadows (bấm đúng cái bóng đen, đúng thì hiện màu; bỏ ô màu, ô số, hình khối), 🦊 Help Foxy (cáo xin "Cat, please!", hình bay sang cáo), 🏠 Hop home (thỏ đi về nhà, chọn 1 trong 2 hòn đá), 🐹 Peekaboo (hình thò lên từ hang, nghe tên thì bấm ngay), 🎴 Picture pairs (lật thẻ tìm cặp hình giống nhau, chỉ trang Giai đoạn). Gắn ở mau-giao/giai-doan-1…4.html (preschool.js, type "kg") và mau-giao/on-tap-noi.html (speaking.js, mã kg-…, trong nút 🎮 Play của từng nhóm từ; trang này cũng nạp word-games.js nên có thêm Word race, Go fishing, Choo-choo, Royal guard, Reactions, Up and away, Video call)
│   └── homework.js         ← 🏠 Bài tập về nhà theo Unit (Lớp 1, Mầm non, Lớp 4), nằm ở cuối mỗi bài Ôn tập nói: tự sinh 11 dạng bài từ kho từ của Unit (nghe chọn hình, nhìn chọn từ, Yes/No, nối, điền chữ cái, xếp chữ, gõ từ, điền câu, xếp câu, Memory, nói) + 💬 Talk at home + bài riêng của Unit + 🖨️ phiếu in có đáp án. Dữ liệu ghi tay ở `homework:` trong lop-1/on-tap-noi.html (cách ghi xem đầu file). #hw = bảng 16 Unit, #hw-g5 = bài tập Unit 5. Mầm non (mau-giao/on-tap-noi.html, `homework:{young:true, types:[…]}`): 7 dạng nghe – nhìn – nói, phiếu in tô chữ / nghe khoanh hình / nối / vẽ; phần Talk at home chép từ dòng hw: của từng Unit ở trang Giai đoạn; #hw-a1…#hw-c10. Lớp 4 (lop-4/on-tap-noi.html, `homework:{showVi, sentences, qa}`): câu Fill the gap / Make a sentence lấy từ mẫu câu (lop4-words.js) và hội thoại (lop4-dialogues.js), dạng 🙋 Ask and answer từ các cặp hỏi – đáp, hiện luôn nghĩa tiếng Việt; #hw-s, #hw-u1…#hw-u20
├── lop-1/
│   ├── giao-an-lop-1.html  ← Giáo án lớp 1: 16 Unit giao tiếp theo chủ đề sách trên lớp (mỗi Unit một chữ cái, 2 bài nói), Math / Science (tiếng Anh cho Toán – Khoa học), chủ đề thêm (Days, Directions, Opposites, Tastes, Seasons, 👕 Clothes: quần áo hằng ngày của học sinh, đồng phục, khăn quàng đỏ, mũ bảo hiểm; từ ở `cl` trong assets/vocab/lop-1.js, bài nói ở giao-an-lop-1/clothes.js), Story Time (5 truyện cổ tích), 8 bài nói về con vật (Easy / Challenge). Đã lọc bỏ mẫu câu vượt lớp 1. Menu Lớp 1 chỉ còn: Giáo án, Ôn tập nói, Bài tập về nhà (theo 16 Unit, mở vào cuối các bài Ôn tập nói)
│   ├── unit-lop-1.html     ← (đã bỏ khỏi menu, nội dung gom vào Giáo án) Units lớp 1: Starter + 9 Unit (mỗi Unit 4 Lesson: từ → mở rộng mẫu câu → truyện + Value → liên môn; Phonics & Chant; Games) + 4 Review; #lo-trinh = lộ trình và nghĩa tiếng Việt cho cô và phụ huynh. Phần chạy ở assets/units.js
│   ├── on-tap-noi.html     ← Ôn tập nói lớp 1 theo 16 Unit của Giáo án (từ g1–g16 lấy từ assets/vocab/lop-1.js, dùng chung với Giáo án): sau Unit 3, 5, 7, 9, 11, 13, 15 và Big Show; mỗi lần gom từ của tất cả Unit đã học, 5 kiểu bài nói; thêm tab "Speech": bài thuyết trình dài có tranh vẽ tay (tranh ở assets/speech-art.js, khóa l1_), có 3 Level trong cùng một tab: Level 1 cho bé khoảng 4 tuổi hoặc chưa học tiếng Anh, Level 2 cho bé 5 tuổi, Level 3 bài đầy đủ (các bài cùng `group:'speech'`, ghi `level` và `levelNote`). Thêm 4 bài ôn theo chủ đề sau Big Show: #sp-math (Math 1–5), #sp-sci (Science 1–6), #sp-topics (ngày tháng, chỉ đường, trái nghĩa, vị, mùa), #sp-tales (truyện cổ tích, thuyết trình con vật); mỗi bài trộn từ của chủ đề (fresh) với từ 16 Unit (`U16`), ghi `noHome:true` nên không có khối Bài tập về nhà · KHÔNG còn trên menu: mở với ?embed trong bước 🌟 Review của Giáo án lớp 1 (rev:"on-tap-noi.html#r1" ở u3…u16, math5, sci6, seasons, speeches; speaking.js revPart) và phần 🎤 Our Vietnam! Talk (#vn-talk) của van-hoa-viet-nam.html
│   ├── van-hoa-viet-nam.html ← 🏮 Câu đố Văn hóa Việt Nam: 23 câu chia 4 phần (#country, #nature, #places, #arts) + #weather (Thời tiết) và #geography (Địa lý), mỗi phần 5 thẻ và 8 câu + #festivals (8 thẻ lễ hội và 5 câu) + 4 phần hội thoại điền câu 4 lựa chọn (#hello, #food, #trip, #fun, 8 câu mỗi phần, dùng từ vựng Lớp 1 g1–g16; thêm 5 phần mở rộng #proud, #same, #kind (hội thoại), #world, #green (câu đố 3 lựa chọn), mỗi phần có cards = thẻ hoạt động nhìn – chạm – làm, các bạn nước ngoài sang Việt Nam giao lưu; dữ liệu talk:true, d = các lượt nói, null = chỗ trống) + #vn-talk (🎤 Our Vietnam! Talk = bài ôn sp-vn, dữ liệu ở on-tap-noi/sp-vn.js: 35 bài có 3 Level (16, 20, 28 câu; bài 26–35 là Thời tiết và Địa lý; cô dặn: Level 1 15–20, Level 2 18–26, Level 3 25–35), 7 Talk together xen kẽ, 8 chủ đề dài có Level) + #big (10 câu ngẫu nhiên). Câu hỏi tiếng Anh, bật Song ngữ hiện câu gốc tiếng Việt; #answers (khóa PIN) có đáp án và bảng lễ hội. Sửa câu hỏi ở PARTS / FESTS đầu file
│   ├── bai-tap-ve-nha.html ← (đã bỏ) chỉ còn chuyển link cũ sang Bài tập về nhà mới trong on-tap-noi.html (#numbers → Unit 16, #animals → Unit 10)
│   ├── tieng-anh-lop-1.html ← (đã bỏ khỏi menu, nội dung gom vào Giáo án) Tiếng Anh lớp 1 (About Me, cơ thể, vị trí, bộ phận của cây, đồ dùng học tập, hình khối, đồ vật trong nhà, ôn tập, các phòng, hoạt động phòng tắm – phòng ngủ)
│   └── chu-de-lop-1.html   ← (đã bỏ khỏi menu, phần hợp lớp 1 gom vào Giáo án) Ôn 10 chủ đề (dữ liệu nằm trong file, phần chạy ở assets/course.js)
├── lop-2/, lop-3/         ← Lớp 2 (đủ 16 Unit, 4 bài ôn r1–r4), Lớp 3 (đang soạn): giao-an-lop-N.html (sườn của Giáo án Lớp 1, bước 🏠 Home chạy ngay trong trang bằng homework.js), bài nói ở giao-an-lop-N/u1.js, từ vựng assets/vocab/lop-2.js (h1…), lop-3.js (k1…), mẫu câu lop-2-pat.js, lop-3-pat.js. Lớp 3 có thêm 🌍 My World (Tự nhiên và Xã hội bằng tiếng Anh, 16 chủ đề): từ vựng mã n1… trong lop-3.js, bài nói world1.js…. Danh sách Unit và chủ đề dự kiến: #lo-trinh. Bậc khó tính theo số từ mỗi câu của bài nói: Lớp 1 ≈ 7,6 · Lớp 2 ≈ 8,5 · Lớp 3 ≈ 9,5–10 · Lớp 4 ≈ 10,3
├── lop-4/
│   ├── units-lop-4.html    ← Từ vựng & Lộ trình lớp 4: #lo-trinh (lịch 35 tuần), #tu-dien (tra tất cả từ), #s, #u1…#u20 (từ, mẫu câu, hội thoại trong bài + lời bài nghe có đóng vai, 7 trò luyện từ: 3 trò gốc + 🏎️ Word race, 🎣 Go fishing, 🚇 Metro xếp câu, 💂 Royal guard chọn chính tả ở assets/word-games.js). Từ ở assets/lop4-words.js, hội thoại ở assets/lop4-dialogues.js. Bước 🗣️ Talk: Unit nào có bài nói mới trong assets/lop4-unit-talks.js (10 bài không theo sách, dùng từ và ngữ pháp cũ, lồng kiến thức Unit) thì nhúng lop-4/noi-unit.html#<mã Unit>: khung bài nói chung của speaking.js (giống Mầm non, Lớp 1; chỉ bước Speak, `only:["talk"]`), tự kéo cao theo nội dung, On stage phóng toàn màn hình, Song ngữ theo trang mẹ. Màn hình Unit chỉ có tiếng Anh; nghĩa từ, mẫu câu, hội thoại và lời nhắc chỉ hiện khi bật 🇻🇳 Song ngữ (Lộ trình và Tra từ vẫn tiếng Việt) (Bài nói 🗣️ Talk của từng Unit: mỗi Unit một file assets/lop4-unit-talks/<mã>.js; assets/lop4-unit-talks.js chỉ còn quy luật viết và danh sách Unit có bài nói.)
│   ├── toan-nang-cao.html  ← ➗ Toán nâng cao bằng tiếng Anh (Maths 1–10, #m1…#m10, không bắt buộc): Listen, Play, 💡 Learn, ✏️ Practice (2 mức, đề do máy sinh), Speak. Bài giảng và máy ra đề: assets/nang-cao/toan.js; bài nói: toan-nang-cao/m1.js…; sửa đề xong chạy `node assets/nang-cao/kiem-tra.js`
│   ├── doc-nang-cao.html   ← 📖 Đọc và viết nâng cao (Reading 1–8, #t1…#t8, không bắt buộc): Listen, Play, 📖 Read, ✏️ Practice, 📝 Write (lưu trên máy), Speak. Bài đọc, câu hỏi: assets/nang-cao/doc.js; bài nói: doc-nang-cao/t1.js…. Từ của cả hai trang: assets/vocab/lop-4-nc.js; máy chạy chung: assets/nang-cao.js (gắn vào speaking.js qua SPEAK.extra)
│   ├── on-tap-noi.html     ← Ôn tập nói lớp 4: sau Unit 3, rồi cứ 2 Unit một lần (5, 7, … 19), cuối năm Big Show; mỗi lần 5 kiểu bài nói · KHÔNG còn trên menu: mở với ?embed trong bước 🌟 Review cuối Unit 3, 5… 19, 20 của units-lop-4.html (REV, revFrame)
│   ├── su-viet-ioe.html    ← Bài Sử Việt IOE lớp 4
│   └── tieng-anh-ioe.html  ← Tiếng Anh IOE lớp 4 (từ vựng, ngữ pháp, hội thoại, luyện đề, tập chép). Cả 3 trang Ôn thi HK1, Tiếng Anh IOE, Sử Việt IOE: câu lệnh và nút viết tiếng Anh qua hàm T("English","nghĩa"), nghĩa chỉ hiện khi bật Song ngữ. Mục Grammar: 8 bài Learn + Practice như Toán nâng cao, dữ liệu ở assets/nang-cao/ioe-np.js (sửa xong chạy kiem-tra.js)
├── lop-5/                 ← Lớp 5 (đang soạn, mới có Unit 1): giao-an-lop-5.html (cùng sườn Lớp 3, dữ liệu trong file; bước 🏠 Home chạy ngay trong trang), bài nói ở giao-an-lop-5/u1.js, từ vựng assets/vocab/lop-5.js (v1…), mẫu câu lop-5-pat.js. 📒 Words I know lấy từ Lớp 4 (lop4-words.js, thêm tiền tố p4). Danh sách 20 Unit và mẫu câu chính: #lo-trinh. Mức: ≈ 11 từ mỗi câu bài nói như Lớp 4 nhưng bài dài hơn (Level 1: 15–17 câu, Level 2: 22 câu)
├── chuyen-nganh/
│   ├── giao-an.html        ← Tiếng Anh chuyên ngành: 🗺️ Lộ trình và Từ vựng theo Unit 0–24, 5 giai đoạn (u0–u24), sắp theo nền tảng, chung, nhánh vai trò, nâng cao, QC, mỗi Unit có Listen / Play / Talk
│   ├── on-tap-noi.html     ← Ôn tập nói chuyên ngành (r1–r4: ôn sau mỗi giai đoạn, Big Show) + 🏠 Bài tập về nhà theo Unit 0–24 (hw-u0…hw-u24)
│   └── phong-van.html      ← Phỏng vấn chuyên ngành (9 vòng: giới thiệu, kinh nghiệm test, đánh giá Dev, Claude AI cho test tự động và e2e, viết e2e, giao tiếp, tự đánh giá, tư duy BA; mỗi vòng có hội thoại và phần tự kể). Không có từ vựng Unit; hội thoại và tự kể.
├── my-thuat/              ← Tiếng Anh dạy Mỹ thuật (màu tím --plum, đặt ngay trong từng trang)
│   ├── giao-an.html        ← 🗺️ Lộ trình (3 giai đoạn, buổi 60 phút / học thật 45 phút, cách dạy người lớn, thử thách ngoài đời mỗi tuần) + Starter (m00, chỉ từ vựng và phần nói) + Unit 0–19, mỗi Unit Listen / Play / Talk + 🏠 Bài tập về nhà (#hw, #hw-m0…hw-m19, lưu lophoc.hw.mt). Ô 🎂 Age 20–40 (SPEAK.ages). Ô 🏡 Hometown (SPEAK.profile, speaking.js profFill: chữ "Quang Ngai" (quê mặc định) trong bài đổi theo quê học viên gõ, lưu lophoc-profile-town). Mọi bài nói của mục là truyện ngắn / kịch ngắn 2 vai, 20–28 câu, có 2–3 thành ngữ và cả thì hiện tại hoàn thành lẫn hiện tại tiếp diễn mỗi bài (Mochi là chó cái: she; vợ và 2 con gái của Mark ở Canada)
│   └── giao-tiep.html      ← 💬 Giao tiếp hằng ngày: 12 bài t1–t12 (mỗi tuần một bài: hỏi thăm, ngày lễ, giúp đỡ, thời tiết, xin lỗi/cảm ơn, hàng xóm, nghề nghiệp, kết thúc câu chuyện, quên từ, món ăn, rủ cà phê, cuối tuần), mỗi bài 10 bài nói (3 chỉ khẳng định), mỗi bài 20–28 câu
├── tieng-trung/           ← 🐼 Tiếng Trung cô Ngà (link: /tieng-trung/). Chỉ có chữ Hán, pinyin, nghĩa tiếng Việt, không xen tiếng Anh. Tên của cô trong bài: 秋芽 Qiūyá (Thu Ngà)
│   ├── index.html          ← Trang chủ tiếng Trung: chép bố cục trang chủ tiếng Anh (menu trái Khối lớp → phần → bài, bài mở trong khung, ⋯). Danh sách bài ở GRADES (sinh từ dữ liệu từng khối); thêm khối lớp mới thì thêm một mục vào đây
│   ├── zh.js / zh.css      ← Phần chạy chung mọi trang bài tiếng Trung: thanh ‹ Unit › … Pinyin · Nghĩa · ☰ Tất cả · ⚙️ (tốc độ, giọng zh-CN, bỏ giọng Quảng Đông), các bước dùng assets/steps.js (👂 Nghe → 📝 Câu mẫu (nếu có) → 🗣️ Nói theo → 🎮 Chơi → 🎤 Tự nói → 💡 Mẹo). 🎮 Chơi dùng chung bộ trò của web tiếng Anh (word-games, kid-games (Mầm non), more-games ✈️ 🔮 + carousel, scene-games; trang nạp trước zh.js), máy chỉ đọc chữ Hán, chữ tiếng Anh của trò đổi sang tiếng Việt; games/moreGames = trò viết tay (❓ Đố vui…) đứng đầu. Cách ghi dữ liệu ở đầu zh.js
│   ├── mau-giao/           ← Mầm non, KHÔNG chia giai đoạn: tu-vung.js = 36 Unit (a1–d10 của assets/vocab/mau-giao.js, dịch sang tiếng Trung, cùng thứ tự và hình, mỗi từ có câu ví dụ). tu-vung-mau-giao.html dựng Unit 1–36, MG_GAMES trong trang = trò viết tay của một số Unit. pat.js = mẫu câu 🎨 Nói theo tranh của từng Unit (dịch từ assets/vocab/mau-giao-pat.js), hiện ở đầu bước 🗣️ Nói theo; bé bấm hình thì câu và bài hội thoại đổi từ theo. Câu ví dụ của thẻ từ cũng lấy từ pat.js (mẫu đầu tiên có từ đó), nên mọi Unit cùng một kiểu ví dụ; muốn đổi câu ví dụ thì sửa pat.js on-tap-noi.html = 🎤 Ôn tập nói (16 bài ôn: r1–r12 dịch từ tiếng Anh, r13–r16 viết mới cho Unit 27–36; nút 🌟 Lên sân khấu = On stage, có ghi âm, mỗi bài 6 bài nói có tranh: hội thoại, kể chuyện, thuyết trình, so sánh, kể về mình, Speech), nội dung ở on-tap-noi.js (dịch từ mau-giao/on-tap-noi.html), zh.js vẽ bước 🎤 Luyện nói từ u.tasks; hình dz:tên = tranh vẽ tay speech-art.js, pos:in = pos-art.js.
│   ├── lop-1/              ← Lớp 1: tu-vung.js = 16 Unit (g1–g16 của assets/vocab/lop-1.js, 346 từ, mỗi từ có câu ví dụ). tu-vung-lop-1.html dựng Unit 1–16 on-tap-noi.html + on-tap-noi.js = 🎤 Ôn tập nói Lớp 1 (8 bài ôn dịch từ tiếng Anh, Speech 3 mức, có 🌟 Lên sân khấu, thêm 4 bài ôn chủ đề sp-math/sp-sci/sp-topics/sp-tales). chu-de.js = Toán 1–5, Khoa học 1–6 và các chủ đề thêm (thứ, hướng, trái nghĩa, vị, mùa, truyện, bài nói), hiện sau Unit 16. van-hoa.html + van-hoa.js = câu đố Văn hóa Việt Nam (28 câu).
│   └── lop-2/              ← Lớp 2 · Đàm thoại hằng ngày: bai-hoc.js = 40 bài theo trình tự chủ đề đàm thoại (câu tự viết, không chép sách), mỗi bài có 📝 7–8 câu mẫu, từ mới, hội thoại (🧑 và 🙂 秋芽), bài tự nói. dam-thoai.html dựng Bài 1–40 on-tap-noi.html + on-tap-noi.js = 🎤 Ôn tập nói Lớp 2 (10 bài ôn viết mới, cứ 4 bài một lần).
│       (Cả 3 khối: bài nói 🎤 Luyện nói của trang từ vựng / đàm thoại nằm MỖI UNIT MỘT FILE trong thư mục bai-noi/ của khối, vd. lop-2/bai-noi/l1.js; sửa file đó rồi đổi số của Unit đó trong window.ZH_TF ở trang)
└── mau-giao/
    ├── giai-doan-1.html    ← Lộ trình 5 tháng đầu cho bé mới bắt đầu: 8 tuần làm quen + 8 Unit, 40 buổi (#lo-trinh, #u1…#u8, #answers = cẩm nang)
    ├── giai-doan-2.html    ← Giai đoạn 2 (tháng 4–6): 8 Unit khó hơn, nhiều hội thoại
    ├── giai-doan-3.html    ← Giai đoạn 3 (tháng 7–10, 10 Unit): vị trí, chỉ đường, to – nhỏ, dài – ngắn, đẹp – xấu, ngon – dở, các vị, nóng – lạnh và thời tiết, bốn mùa; Unit 10 tìm kho báu ôn cả giai đoạn
    ├── giai-doan-4.html    ← Giai đoạn 4: Tiền tiểu học 5–6 tuổi (tháng 11–14, 10 Unit d1–d10): bản thân, giác quan, cây, nhóm con vật, đếm đến 20, thêm – bớt, hình và quy luật, đo lường, ngày – đêm và môi trường, an toàn giao thông. Mỗi Unit có thêm pre: giáo án tích hợp 30 phút ở nhà (Khoa học → Toán → Âm và nét chữ → Tổng kết), hiện trong 🗺️ Lộ trình (preschool.js prePlans). Thêm P.classPlans: giáo án dạy tiếng Anh 30 phút với cô (TPR, đồ thật, dạy được qua camera), mỗi giáo án gom 1–2 Unit (preschool.js classPlans). Kiến thức cốt lõi cho ba mẹ: index.html, Hướng dẫn cho ba mẹ → Mầm non → 📎 Phụ trợ (#tien-tieu-hoc)
    ├── on-tap-noi.html     ← Ôn tập nói: GĐ1 + GĐ2 + GĐ3 tính liền 26 Unit, ôn sau Unit 3, 5, 7, 9, 11, 13, 15, Big Show sau Unit 16, rồi GĐ3 ôn sau Unit 19, 22, 24 và Big Show 2 sau Unit 26 (từ của 26 Unit lấy từ assets/vocab/mau-giao.js, dùng chung với 3 trang Giai đoạn; hình vị trí "pos:in" vẽ bằng assets/pos-art.js). Mỗi bài ôn có thêm tab "Speech": bài thuyết trình mẫu có tranh vẽ tay (tranh nằm ở assets/speech-art.js, dùng trong câu bằng DZ.tên_tranh) · KHÔNG còn trên menu: mở với ?embed trong bước 🌟 Review của trang Giai đoạn 1–3 (rev:[…] ở Unit, preschool.js revBlock; Lộ trình tự liệt kê)
    └── english-speeches.html ← Bản bài nói cũ (đã bỏ khỏi menu; bài nói nay nằm trong mục 4 "Bé thuyết trình" của từng Unit)

Cả 3 giai đoạn Mầm non có bảng **Đối chiếu với sách học trên lớp** trong 🗺️ Lộ trình (dòng `book:` trên đầu file trang): mỗi Unit của bé nối với Unit/Lesson tương ứng của sách Level 1 và ghi giới từ lồng vào. Giới từ dạy dần: in, on (GĐ1 Unit 2) → under (Unit 3) → ôn cả ba (Unit 8) → behind, next to, in front of (GĐ2 Unit 1, 4, 5) → đủ 6 giới từ và chỉ đường (GĐ3). Trên trang chỉ ghi "sách học trên lớp", không ghi tên sách.

Bài tập về nhà cho ba mẹ (Mầm non): Lộ trình mỗi giai đoạn có khối **🏠 Bài tập về nhà** gồm 4 kỹ thuật giúp bé nói sõi (mở rộng câu, tạo tình huống cần nói, câu hỏi lựa chọn, đọc sách tranh trước khi ngủ) và 3 kỹ thuật thêm (tường thuật, làm quá với đồ thật, nói theo cụm). Ví dụ riêng cho từng Unit nằm ở dòng `hw:{e,s,c,b,x}` ngay trên `guide:` của Unit: `e` [bé nói, ba mẹ mở rộng], `s` [tình huống, câu bé nói], `c` [câu hỏi lựa chọn, bé trả lời], `b` [hỏi khi đọc tranh, bé trả lời], `x` từ dùng thêm ở nhà. Phần này hiện ở Lộ trình và trong Cẩm nang.

Mỗi Unit mẫu giáo có mục "4. Bé thuyết trình". Nội dung bài nói nằm ở dòng `speech:{...}` ngay dưới `talk:` của Unit đó: `t` là tên bài, `intro` là câu mở đầu, `lines` là các câu (hình, câu tiếng Anh, nghĩa), `end` là câu kết. Từ nào muốn làm từ khóa (còn hiện khi bé tự nói) thì bọc trong `<b>…</b>`.

Trang "Ôn tập nói" (`on-tap-noi.html`): mỗi bài ôn có 5 bài nói (hội thoại, kể chuyện, thuyết trình, so sánh, tự sự). Dữ liệu nằm trong `reviews:` của file; cách ghi xem ở đầu `assets/speaking.js`. **Trang lớn để bài nói ở file riêng** (từ 2026-12-16, cho web nhẹ): ví dụ bài nói của Unit 1 Giáo án Lớp 1 nằm ở `lop-1/giao-an-lop-1/u1.js`. Sửa bài nói thì sửa file đó, rồi đổi số `"tv"` của bài đó trong trang để máy các em lấy bản mới. Trong trang chỉ còn `"tf":1` và tên các bài (`"tl"`) cho bảng Lộ trình. Kho từ (`units:`) KHÔNG chép tay nữa: Mầm non và Lớp 1 lấy từ `assets/vocab/<khối>.js` (ví dụ `units:LopHocVocab.units("lop-1", { only:/^g[0-9]+$/ })`), Lớp 4 lấy từ `assets/lop4-words.js`. Sửa từ ở file kho từ là mọi trang dùng Unit đó cùng đổi. Nhãn "Words from" tự dò từ trong câu, không cần ghi tay.

Từ vựng theo tiếng Anh – Mỹ ở mọi khối; từ Anh – Anh chỉ để trong ngoặc (Lớp 4: bảng `uk` trong `assets/lop4-words.js`, trang Từ vựng tự hiện). Giữ nguyên: mẫu câu Lớp 4 theo sách, đề thi, IOE.

Không ghi tên sách giáo khoa hay nhà xuất bản lên trang (vì bản quyền). Bài do cô tự soạn theo chủ đề.
```

Xem thử trên máy: mở thẳng từng file bài học bằng trình duyệt. Riêng trang chủ (`index.html`) cần chạy trên web mới hoạt động đầy đủ, nên muốn xem trang chủ thì đưa lên GitHub rồi mở link.

## Lần đầu: tạo trang (khoảng 10 phút)

1. Vào https://github.com, đăng nhập bằng **tài khoản cá nhân**, không dùng tài khoản công ty.
2. Bấm **New repository**:
   - Repository name: `tienganhcoNga` (tên này sẽ nằm trong link)
   - Chọn **Public** (gói miễn phí chỉ bật Pages được cho repo Public)
   - Bấm **Create repository**
3. Đưa file lên, chọn **một** trong hai cách:

   **Cách A: kéo thả, không cần gõ lệnh**
   - Bấm **uploading an existing file**
   - Kéo toàn bộ nội dung bên trong thư mục `lop-hoc` vào (gồm `index.html`, thư mục `lop-4`)
   - Bấm **Commit changes**
   - Lưu ý: `.nojekyll` là file ẩn nên có thể không kéo được. Nếu vậy, bấm **Add file → Create new file**, đặt tên `.nojekyll`, để trống nội dung, bấm **Commit**.

   **Cách B: dùng git**
   ```bash
   cd ~/Documents/lop-hoc
   git init -b main
   git add .
   git commit -m "Trang hoc dau tien"
   git remote add origin https://github.com/<ten-tai-khoan>/tienganhcoNga.git
   git push -u origin main
   ```

4. Bật Pages: vào repo, chọn **Settings → Pages**:
   - Source: **Deploy from a branch**
   - Branch: **main**, thư mục **/ (root)**, bấm **Save**
5. Chờ 1–2 phút, tải lại trang Settings → Pages sẽ thấy link:
   `https://<ten-tai-khoan>.github.io/tienganhcoNga/`
   Gửi link này cho học sinh và phụ huynh.

## Các lần sau: thêm bài mới

1. Bỏ file bài mới vào đúng thư mục (`mau-giao/`, `lop-1/` hoặc `lop-4/`).
2. Mở `index.html`, tìm danh sách `GRADES` (gần đầu phần `<script>`):
   - Thêm bài vào `lessons` của khối lớp tương ứng: `id`, biểu tượng `ic`, tên `name`, đường dẫn `file`, danh sách chủ đề `topics` (mã chủ đề là phần sau dấu `#` trong bài).
   - Ghi `answers: true` nếu bài có mục Đáp án (`<section id="answers">`).
   - Muốn thêm khối lớp mới (ví dụ Mầm, Chồi, Lá): thêm một mục mới vào `GRADES`. Màu `c` chọn một trong: `gold`, `sky`, `jade`, `lacquer`.
3. Đưa lên GitHub:
   - Cách A: vào repo, bấm **Add file → Upload files**, kéo file mới vào (giữ đúng thư mục), bấm **Commit**.
   - Cách B: `git add . && git commit -m "Them bai moi" && git push`
4. Khoảng 1 phút sau trang tự cập nhật. Nếu chưa thấy thay đổi, nhấn Ctrl + F5.

## Sửa từ vựng và viết giáo án cho khối lớp mới (Lớp 2, 3, 5…)

**Sửa từ của một Unit:** chỉ sửa trong `assets/vocab/<khối>.js` (Mầm non: `mau-giao.js`, Lớp 1: `lop-1.js`). Mọi trang dùng Unit đó tự đổi theo. Sau đó đổi `?v=` của file đó (tìm `vocab/mau-giao.js?v=` hoặc `vocab/lop-1.js?v=` trong các trang) để máy các em lấy bản mới. Trang Giai đoạn Mầm non có trò chơi chọn từ theo số thứ tự (`only:[2,3,…]`), nên thêm từ mới thì thêm vào cuối Unit.

**Mỗi từ ghi:** `["🐶","dog","con chó","I have a <b>dog</b>.","Tớ có một con chó."]` (hình, từ, nghĩa, câu ví dụ, nghĩa câu). Hình: emoji bản 12 trở xuống; không có emoji phù hợp thì vẽ SVG vào `assets/img/` và ghi `"i:ten-file.svg"`.

**Khối lớp mới (ví dụ Lớp 2):**
1. Tạo `assets/vocab/lop-2.js`: `LopHocVocab.add("lop-2", { u1:{ n:"Unit 1", en:"My school", vi:"Trường của em", ic:"🏫", w:[ … ] }, u2:{…} });`. Muốn ôn lại từ lớp dưới thì không chép: trang Lớp 2 nạp luôn `vocab/lop-1.js` và dùng `LopHocVocab.units("lop-1", { prefix:"p" })`, giống 📒 Words I know của Lớp 1 dùng từ Mầm non.
2. Tạo thư mục `lop-2/`, chép `lop-1/giao-an-lop-1.html` thành `lop-2/giao-an-lop-2.html`: đổi `data-grade="lop-2"`, tiêu đề, phần `<script src>` kho từ (`vocab.js` rồi `vocab/lop-2.js`), `units:LopHocVocab.units("lop-2")`, và viết `reviews:` (mỗi bài: `id`, `n`, `ic`, `title`, `units:["u1"]`, `fresh:["u1"]`, `tasks:[…]`; cách ghi bài nói ở đầu `assets/speaking.js`). Ôn tập nói thì chép `lop-1/on-tap-noi.html` theo cùng cách.
3. Thêm khối vào `GRADES` trong `index.html` (`{id:'lop-2', name:'Lớp 2', c:'sky', note:'…', lessons:[…]}`) và một khung giới thiệu cho ba mẹ, rồi thêm dòng vào bản đồ file ở đầu hướng dẫn này.

## Mã PIN

Tất cả mã PIN nằm trong `assets/pin.js`. Đổi mã: sửa số trong ngoặc kép, rồi đổi số phiên bản `?v=...` sau chữ `pin.js` trong các file `.html` (tìm `pin.js?v=`, thay bằng số mới, ví dụ ngày sửa) để trình duyệt của các em lấy ngay mã mới thay vì giữ bản cũ tới 10 phút. Sau đó đưa lên lại.

**Mã PIN từng khối lớp** (`GRADE_PINS`): **đang tạm tắt**, các em vào học thẳng không cần nhập mã. Muốn bật lại: trong `assets/pin.js` bỏ dấu `//` ở các dòng trong `GRADE_PINS`. Khi bật:
- Mỗi khối có một mã riêng. Chưa nhập đúng mã thì không xem được bài của khối đó, kể cả khi mở thẳng link bài.
- Nhập đúng thì khối đó mở cho đến khi đóng tab trình duyệt. Nếu tick **Nhớ trên máy này** thì máy đó lần sau không phải nhập lại.
- Nút **🔐 Khóa đáp án** ở cột trái trang chủ sẽ khóa lại phần Đáp án (và mọi khối nếu đang bật mã khối) (dùng khi máy dùng chung).
- Muốn thêm khối mới có mã riêng: thêm một dòng vào `GRADE_PINS` và `GRADE_NAMES`, và ghi `data-grade="<mã khối>"` vào thẻ `<html>` của các trang bài thuộc khối đó.

**Mã PIN Đáp án** (`ANSWER_PIN`)
- Tab **Đáp án** luôn khóa sẵn. Nhập đúng một lần thì mọi bài mở đáp án cho đến khi đóng tab hoặc bấm **Khóa lại**.

Đây chỉ là khóa để các em không vào nhầm khối hay xem đáp án. Người rành máy tính vẫn đọc được mã trong code, nên đừng dùng nó để giấu thông tin quan trọng.

## Lưu ý

- Repo để Public nghĩa là ai có link cũng xem được nội dung. Không đưa tên, ảnh hay điểm số của học sinh lên đây.
- Điểm luyện đề chỉ lưu trên máy của từng em, cô không xem được kết quả của các em.
