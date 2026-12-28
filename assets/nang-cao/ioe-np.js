/* Ngữ pháp IOE Lớp 4 (lop-4/tieng-anh-ioe.html, mục Grammar): 8 bài, trình bày như Toán nâng cao.
   Cách ghi learn và sets: xem đầu assets/nang-cao.js. Đáp án đúng luôn đứng đầu trong o (máy tự xáo).
   Trong câu không dùng " – " (máy đọc thành "minus"). Sửa xong chạy: node assets/nang-cao/kiem-tra.js */
(function () {
  "use strict";
  /* ---------- hình vẽ ---------- */
  var LN = 'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  var svg = function (w, h, b, label) { return '<svg viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + label + '" font-family="inherit">' + b + "</svg>"; };
  var txt = function (x, y, t, s, c) { return '<text x="' + x + '" y="' + y + '" font-size="' + (s || 14) + '" font-weight="700" text-anchor="middle" fill="' + (c || "currentColor") + '">' + t + "</text>"; };

  /* quả bóng đỏ và cái hộp: chỉ vị trí quả bóng thay đổi */
  function pos(k) {
    var bx = function (x, w, c) { return '<rect x="' + x + '" y="50" width="' + w + '" height="45" rx="3" fill="' + (c || "var(--gold-soft)") + '" ' + LN + "/>"; };
    var ball = function (x, y, r) { r = r || 13; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="var(--lacquer)" ' + LN + '/><path d="M' + (x - r + 3) + " " + (y - 3) + " q" + (r - 3) + " 8 " + (2 * r - 6) + ' 0" fill="none" stroke="var(--surface)" stroke-width="1.5"/>'; };
    var s = "";
    if (k === "in") s = '<path d="M55 58 V93 H105 V58" fill="var(--gold-soft)" ' + LN + "/>" + ball(80, 60) + '<rect x="55" y="66" width="50" height="29" rx="3" fill="var(--gold-soft)" ' + LN + '/><path d="M55 58 l-10 -9 M105 58 l10 -9" ' + LN + "/>";
    if (k === "on") s = bx(55, 50) + ball(80, 36);
    if (k === "under") s = '<rect x="35" y="38" width="90" height="9" rx="2" fill="var(--jade)" ' + LN + '/><rect x="42" y="47" width="7" height="48" fill="var(--jade)" ' + LN + '/><rect x="111" y="47" width="7" height="48" fill="var(--jade)" ' + LN + "/>" + ball(80, 82);
    if (k === "behind") s = ball(98, 44, 12) + bx(55, 50);
    if (k === "next to") s = bx(42, 50) + ball(108, 82);
    if (k === "near") s = bx(14, 50) + ball(122, 82);
    if (k === "between") s = bx(12, 44, "var(--lacquer-soft)") + bx(104, 44, "var(--sky-soft)") + ball(80, 82);
    if (k === "in front of") s = bx(55, 50) + ball(80, 86, 16);
    return svg(160, 88, '<g transform="translate(0 -18)"><path d="M4 95 H156" opacity=".45" ' + LN + "/>" + s + "</g>", "a ball and a box");
  }
  function clock(h, m) {
    var s = '<circle cx="60" cy="60" r="54" fill="var(--surface)" ' + LN + "/>", i, a, e = function (r, t) { return (60 + r * Math.sin(t)).toFixed(1) + '" y2="' + (60 - r * Math.cos(t)).toFixed(1); };
    for (i = 1; i <= 12; i++) { a = i * Math.PI / 6; s += txt((60 + 43 * Math.sin(a)).toFixed(1), (64.5 - 43 * Math.cos(a)).toFixed(1), i, 12); }
    s += '<line x1="60" y1="60" x2="' + e(22, (h % 12 + m / 60) * Math.PI / 6) + '" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="60" x2="' + e(33, m * Math.PI / 30) + '" stroke="var(--sky)" stroke-width="3.5" stroke-linecap="round"/>';
    return s;
  }
  var one = function (h, m) { return svg(120, 120, clock(h, m), "clock"); };
  function cal(top, big, c) { return svg(130, 120, '<rect x="10" y="14" width="110" height="98" rx="10" fill="var(--surface)" ' + LN + '/><path d="M10 44 V24 a10 10 0 0 1 10 -10 H110 a10 10 0 0 1 10 10 V44 Z" fill="' + c + '" ' + LN + '/><path d="M38 6 V22 M92 6 V22" ' + LN + "/>" + txt(65, 36, top, 16, "var(--surface)") + txt(65, 90, big, big.length > 3 ? 21 : 38), "calendar"); }
  /* IN rộng nhất, AT nhỏ nhất */
  var funnel = svg(260, 156, '<path d="M10 6 H250 L212 50 H48 Z" fill="var(--sky-soft)" ' + LN + '/><path d="M52 54 H208 L172 98 H88 Z" fill="var(--gold-soft)" ' + LN + '/><path d="M92 102 H168 L154 148 H106 Z" fill="var(--lacquer-soft)" ' + LN + "/>" + txt(130, 24, "IN", 17) + txt(130, 42, "months, years, seasons", 12.5) + txt(130, 72, "ON", 17) + txt(130, 89, "days, dates", 12.5) + txt(130, 122, "AT", 16) + txt(130, 136, "times", 11.5), "in, on, at from big to small");
  /* đường thời gian: past, now, future */
  function line(kind) {
    var d = function (x, r) { return '<circle cx="' + x + '" cy="50" r="' + (r || 7) + '" fill="var(--lacquer)" ' + LN + "/>"; }, s = "";
    if (kind === "simple") s = [30, 65, 100, 135, 170, 205, 240].map(function (x) { return d(x, 6); }).join("");
    if (kind === "now") s = '<rect x="105" y="41" width="60" height="18" rx="9" fill="var(--sky)" opacity=".45"/>' + d(135, 8);
    if (kind === "past") s = d(55, 8);
    if (kind === "future") s = '<path d="M140 38 Q178 8 212 36 M212 36 l-12 -3 M212 36 l1 -12" fill="none" ' + LN + "/>" + d(215, 8);
    return svg(270, 84, '<path d="M8 50 H262 M262 50 l-9 -6 M262 50 l-9 6 M135 40 V60" fill="none" ' + LN + "/>" + s + txt(50, 78, "PAST", 13) + txt(135, 78, "NOW", 13) + txt(218, 78, "FUTURE", 13), "timeline");
  }
  var tbl = function (rows, head) { return "<table>" + (head ? "<tr>" + head.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr>" : "") + rows.map(function (r) { return "<tr>" + r.map(function (x) { return "<td>" + x + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>"; };
  var em = function (s) { return '<span aria-hidden="true" style="font-size:3rem;line-height:1.15">' + s + "</span>"; };
  var L1 = ["🌱 Level 1", "Mức 1: làm quen"], L2 = ["🌳 Level 2", "Mức 2: thử sức"];
  var sets = function (a, b) { return [[L1[0], L1[1], a], [L2[0], L2[1], b]]; };
  var q = function (Q, v, o, x, xv, pic) { var r = { q: Q, v: v, o: o, x: x, xv: xv }; if (pic) r.pic = pic; return r; };
  var c = function (t, tv, pic, s) { return { t: t, tv: tv, pic: pic, s: s }; };

  var IN = ["in", "ở trong"], ON = ["on", "ở trên"], UN = ["under", "ở dưới"], BE = ["behind", "ở phía sau"], NX = ["next to", "sát bên cạnh"], NE = ["near", "ở gần"], BT = ["between", "ở giữa hai vật"], FR = ["in front of", "ở phía trước"];
  var W = function (k, o, x, xv, p) { return q("Where is the ball? It's ___ the " + (p || "box") + ".", "Quả bóng ở đâu? Nó ở ___ " + (p === "table" ? "cái bàn" : p === "two boxes" ? "hai cái hộp" : "cái hộp") + ".", o, x, xv, pos(k)); };

  window.NC_DATA = window.NC_DATA || {};
  var D = window.NC_DATA;

  /* ========== 1. Vị trí ========== */
  D.np1 = {
    learn: [
      c("in", "ở trong", pos("in"), [["The ball is <b>in</b> the box.", "Quả bóng ở trong hộp."], ["The box is all around the ball.", "Cái hộp bao quanh quả bóng."]]),
      c("on", "ở trên, chạm vào mặt", pos("on"), [["The ball is <b>on</b> the box.", "Quả bóng ở trên cái hộp."], ["The ball touches the top of the box.", "Quả bóng chạm vào mặt trên của hộp."]]),
      c("under", "ở dưới", pos("under"), [["The ball is <b>under</b> the table.", "Quả bóng ở dưới cái bàn."], ["The table is above the ball.", "Cái bàn ở phía trên quả bóng."]]),
      c("behind", "ở phía sau", pos("behind"), [["The ball is <b>behind</b> the box.", "Quả bóng ở sau cái hộp."], ["The box hides part of the ball.", "Cái hộp che mất một phần quả bóng."]]),
      c("in front of", "ở phía trước", pos("in front of"), [["The ball is <b>in front of</b> the box.", "Quả bóng ở trước cái hộp."], ["Don't forget the word <b>of</b>!", "Đừng quên chữ “of”!"]]),
      c("next to", "sát bên cạnh", pos("next to"), [["The ball is <b>next to</b> the box.", "Quả bóng ở ngay cạnh cái hộp."], ["Next to means right beside.", "“Next to” là ngay sát bên."]]),
      c("near", "ở gần", pos("near"), [["The ball is <b>near</b> the box.", "Quả bóng ở gần cái hộp."], ["Near is close, but not as close as next to.", "“Near” là gần, nhưng không sát bằng “next to”."]]),
      c("between … and …", "ở giữa hai vật", pos("between"), [["The ball is <b>between</b> the red box <b>and</b> the blue box.", "Quả bóng ở giữa hộp đỏ và hộp xanh."], ["Between needs two things.", "“Between” cần có hai vật."]]),
      c("Ask about places", "Hỏi về nơi chốn", em("🏪📚"), [["Where is the bookstore?", "Hiệu sách ở đâu?"], ["It's <b>next to</b> the pharmacy.", "Nó ở cạnh hiệu thuốc."], ["It's <b>between</b> the bakery and the bank.", "Nó ở giữa tiệm bánh và ngân hàng."]])
    ],
    sets: sets([
      W("on", [ON, UN, IN, BE], "The ball touches the top of the box, so we say on.", "Quả bóng chạm mặt trên của hộp nên dùng “on”."),
      W("in", [IN, ON, NX, UN], "The box is all around the ball, so we say in.", "Hộp bao quanh quả bóng nên dùng “in”."),
      W("under", [UN, ON, IN, BE], "The ball is below the table, so we say under.", "Quả bóng ở bên dưới cái bàn nên dùng “under”.", "table"),
      W("behind", [BE, IN, FR, UN], "The box hides part of the ball. The ball is behind it.", "Hộp che một phần quả bóng, nên bóng ở phía sau."),
      W("next to", [NX, ON, IN, UN], "The ball is right beside the box, so we say next to.", "Quả bóng ở ngay sát bên hộp nên dùng “next to”."),
      W("between", [BT, BE, UN, IN], "There is a box on each side, so we say between.", "Hai bên đều có hộp nên dùng “between”.", "two boxes")
    ], [
      W("in front of", [FR, BE, IN, UN], "We can see the whole ball. It is in front of the box.", "Ta thấy cả quả bóng, nó ở phía trước hộp."),
      q("The bakery is ___ to the bookstore.", "Tiệm bánh ở ___ hiệu sách.", [["next", "(next to) bên cạnh"], ["near", "gần"], ["between", "ở giữa"], ["behind", "phía sau"]], "Only next goes with to: next to.", "Chỉ có “next” đi với “to”: next to."),
      q("The bank is between the school ___ the park.", "Ngân hàng ở giữa trường học ___ công viên.", [["and", "và"], ["or", "hoặc"], ["to", "đến"], ["of", "của"]], "We say between one thing and another thing.", "Mẫu câu: between … and …"),
      q("The bus stop is in front ___ my house.", "Trạm xe buýt ở phía trước nhà mình.", ["of", "to", "at", "on"], "The three words go together: in front of.", "Ba chữ luôn đi cùng nhau: in front of."),
      q("Which sentence is correct?", "Câu nào đúng?", [["The cat is under the bed.", "Con mèo ở dưới giường."], ["The cat under is the bed.", ""], ["The cat is the under bed.", ""], ["The cat is bed under.", ""]], "Say is, then the place word, then the thing.", "Thứ tự: is, rồi giới từ, rồi đồ vật."),
      q("Where is the pharmacy? ___", "Hiệu thuốc ở đâu? ___", [["It's near the hospital.", "Nó ở gần bệnh viện."], ["Yes, it is.", "Đúng vậy."], ["It's Monday.", "Hôm nay thứ Hai."], ["I like it.", "Mình thích nó."]], "Where asks about a place.", "“Where” hỏi về nơi chốn.")
    ])
  };

  /* ========== 2. at, on, in ========== */
  D.np2 = {
    learn: [
      c("From big to small", "Từ lớn đến nhỏ", funnel, [["Use <b>in</b> for a long time.", "“in” dùng cho khoảng thời gian dài."], ["Use <b>on</b> for one day.", "“on” dùng cho một ngày."], ["Use <b>at</b> for a clock time.", "“at” dùng cho giờ trên đồng hồ."]]),
      c("AT + time", "at + giờ", one(7, 0), [["I get up <b>at</b> seven o'clock.", "Mình dậy lúc bảy giờ."], ["We have dinner <b>at</b> six thirty.", "Nhà mình ăn tối lúc sáu giờ rưỡi."]]),
      c("ON + day or date", "on + thứ, ngày", cal("MAY", "5", "var(--gold)"), [["We have English <b>on</b> Monday.", "Mình có tiết tiếng Anh vào thứ Hai."], ["My birthday is <b>on</b> May 5th.", "Sinh nhật mình vào ngày 5 tháng 5."], ["National Day is <b>on</b> the second of September.", "Quốc khánh vào ngày 2 tháng 9."], ["We sing <b>on</b> Children's Day and <b>on</b> Christmas Day.", "Tụi mình hát vào ngày Thiếu nhi và ngày Giáng sinh. Có chữ “Day” thì dùng “on”."]]),
      c("IN + month, year, season", "in + tháng, năm, mùa", cal("2024", "MAY", "var(--sky)"), [["My birthday is <b>in</b> May.", "Sinh nhật mình vào tháng 5. Chỉ có tháng thì dùng “in”."], ["He was born <b>in</b> 2016.", "Bạn ấy sinh năm 2016."], ["We go swimming <b>in</b> summer.", "Mùa hè tụi mình đi bơi."]]),
      c("Parts of the day", "Các buổi trong ngày", em("🌅☀️🌇🌙"), [["<b>in</b> the morning, <b>in</b> the afternoon, <b>in</b> the evening", "vào buổi sáng, buổi chiều, buổi tối"], ["Be careful! We say <b>at</b> night.", "Cẩn thận! Ban đêm thì nói “at night”."]]),
      c("More times with AT", "Những lúc khác cũng dùng at", em("🎄🔔"), [["<b>at</b> Christmas, <b>at</b> Tet", "vào dịp Giáng sinh, dịp Tết"], ["<b>at</b> break time", "vào giờ ra chơi"], ["<b>on</b> the weekend, or <b>at</b> the weekend", "vào cuối tuần. Người Mỹ nói “on”, người Anh nói “at”; đề IOE hay dùng “at”."]]),
      c("Places", "Nơi chốn", em("🏠🏥🚜"), [["I am <b>at</b> home. She is <b>at</b> school.", "Mình ở nhà. Bạn ấy ở trường."], ["A doctor works <b>in</b> a hospital. A worker works <b>in</b> a factory.", "Bác sĩ làm ở bệnh viện. Công nhân làm ở nhà máy. “work at” hay “work in a hospital” đều được."], ["A farmer works <b>on</b> a farm.", "Nông dân làm ở nông trại. Nông trại dùng “on”."], ["Ha Noi is <b>in</b> the north of Vietnam.", "Hà Nội ở miền Bắc Việt Nam."]]),
      c("Words that go together", "Cụm từ cần thuộc lòng", em("🎧👀🎨"), [["listen <b>to</b> music, listen <b>to</b> the teacher", "nghe nhạc, nghe cô giáo giảng"], ["look <b>at</b> the board", "nhìn lên bảng"], ["be good <b>at</b> drawing", "giỏi vẽ"], ["stand <b>up</b>, sit <b>down</b>", "đứng lên, ngồi xuống"], ["borrow a book <b>from</b> a friend", "mượn sách của bạn"], ["lend a book <b>to</b> a friend", "cho bạn mượn sách"]])
    ],
    sets: sets([
      q("I get up ___ six o'clock.", "Mình dậy lúc sáu giờ.", ["at", "on", "in", "to"], "Use at with a clock time.", "Giờ trên đồng hồ dùng “at”.", one(6, 0)),
      q("We have Art ___ Tuesday.", "Tụi mình có tiết Mĩ thuật vào thứ Ba.", ["on", "in", "at", "to"], "Use on with a day.", "Thứ trong tuần dùng “on”."),
      q("Our school festival is ___ November.", "Lễ hội trường mình vào tháng 11.", ["in", "on", "at", "to"], "There is only a month, so use in.", "Chỉ có tháng nên dùng “in”."),
      q("I do my homework ___ the evening.", "Mình làm bài tập vào buổi tối.", ["in", "at", "on", "to"], "We say in the evening.", "Các buổi: in the evening."),
      q("We can see the moon ___ night.", "Ban đêm ta thấy mặt trăng.", ["at", "in", "on", "to"], "We say at night.", "Riêng ban đêm dùng “at night”.", em("🌙")),
      q("It is hot ___ summer.", "Mùa hè trời nóng.", ["in", "on", "at", "to"], "Use in with a season.", "Mùa dùng “in”.")
    ], [
      q("My birthday is ___ the tenth of December.", "Sinh nhật mình vào ngày 10 tháng 12.", ["on", "in", "at", "to"], "There is a date and a month, so use on.", "Có cả ngày và tháng nên dùng “on”."),
      q("A hardworking farmer works ___ a large farm.", "Bác nông dân chăm chỉ làm việc ở một nông trại lớn.", ["on", "in", "at", "to"], "We say on a farm.", "Nông trại dùng “on”: on a farm.", em("🚜")),
      q("We play games ___ break time.", "Tụi mình chơi trò chơi vào giờ ra chơi.", ["at", "on", "in", "to"], "We say at break time.", "Cụm từ: at break time."),
      q("Please listen ___ the teacher.", "Hãy nghe cô giáo giảng nhé.", ["to", "at", "on", "in"], "Listen always goes with to.", "“listen” luôn đi với “to”."),
      q("My sister is good ___ drawing.", "Chị mình vẽ giỏi.", ["at", "in", "on", "to"], "We say good at something.", "Cụm từ: good at."),
      q("There is a party ___ Children's Day.", "Có một bữa tiệc vào ngày Thiếu nhi.", ["on", "in", "at", "to"], "The word Day tells us to use on.", "Có chữ “Day” thì dùng “on”."),
      q("Can I borrow a pencil ___ you?", "Mình mượn bạn một cây bút chì được không?", ["from", "to", "at", "on"], "We borrow something from someone.", "Mượn của ai: borrow … from …")
    ])
  };

  /* ========== 3. Hiện tại đơn ========== */
  D.np3 = {
    learn: [
      c("When do we use it?", "Khi nào dùng?", line("simple"), [["We use it for things we do again and again.", "Dùng cho thói quen, việc lặp đi lặp lại."], ["He <b>gets</b> up at six o'clock every morning.", "Sáng nào bạn ấy cũng dậy lúc sáu giờ."], ["We use it for true things, too. Fish <b>live</b> in water.", "Cũng dùng cho sự thật. Cá sống dưới nước."]]),
      c("Who is it?", "Ai làm việc đó?", tbl([["I, You, We, They", "<b>get</b> up"], ["He, She, It", "<b>gets</b> up"]]), [["I <b>get</b> up early. He <b>gets</b> up early, too.", "Mình dậy sớm. Bạn ấy cũng dậy sớm."], ["With he, she, or it, add <b>s</b> to the verb.", "Với he, she, it thì động từ thêm “s”."], ["Nam <b>likes</b> milk. My mom <b>cooks</b> dinner.", "Nam là he, mẹ là she, nên cũng thêm “s”."]]),
      c("Special spelling", "Cách viết đặc biệt", tbl([["go", "go<b>es</b>"], ["teach", "teach<b>es</b>"], ["watch", "watch<b>es</b>"], ["study", "stud<b>ies</b>"], ["have", "<b>has</b>"]]), [["She <b>goes</b> to school at 6:45.", "Bạn ấy đi học lúc 6 giờ 45."], ["My mother <b>teaches</b> English.", "Mẹ mình dạy tiếng Anh. Từ tận cùng là o, ch, sh, s, x thì thêm “es”."], ["He <b>has</b> a new bike.", "Bạn ấy có xe đạp mới. “have” đổi thành “has”."]]),
      c("Say no", "Câu phủ định", tbl([["I, You, We, They", "<b>don't</b> like"], ["He, She, It", "<b>doesn't</b> like"]]), [["We <b>don't have</b> English on Wednesdays.", "Thứ Tư tụi mình không có tiết tiếng Anh."], ["She <b>doesn't like</b> noodles.", "Bạn ấy không thích mì."], ["After doesn't, the verb has no s.", "Sau “doesn't” động từ không còn “s”."]]),
      c("Ask a question", "Câu hỏi", tbl([["<b>Do</b>", "you, we, they", "like …?"], ["<b>Does</b>", "he, she, it", "like …?"]]), [["<b>Do</b> you like Math? Yes, I do.", "Bạn có thích Toán không? Có."], ["<b>Does</b> he go to school by bike? No, he doesn't.", "Bạn ấy có đi học bằng xe đạp không? Không."], ["After does, the verb has no s: Does he <b>go</b>?", "Sau “does” động từ giữ nguyên: go."]]),
      c("am, is, are", "Động từ be", tbl([["I", "<b>am</b>"], ["He, She, It", "<b>is</b>"], ["You, We, They", "<b>are</b>"]]), [["This skirt <b>is</b> yellow.", "Cái váy này màu vàng. Một cái thì dùng “is”."], ["Fish and vegetables <b>are</b> healthy.", "Cá và rau tốt cho sức khỏe. Từ hai thứ trở lên thì dùng “are”."]]),
      c("Clue words", "Từ gợi ý", em("📅🔁"), [["<b>every day</b>, <b>every morning</b>", "mỗi ngày, mỗi sáng"], ["<b>always</b>, <b>usually</b>, <b>often</b>", "luôn luôn, thường, hay"], ["<b>on Mondays</b>, <b>on the weekend</b>", "vào các thứ Hai, vào cuối tuần"], ["My sister <b>usually</b> goes to school at 6:45 a.m.", "Chị mình thường đi học lúc 6 giờ 45 sáng."]])
    ],
    sets: sets([
      q("He ___ up at six o'clock every morning.", "Sáng nào bạn ấy cũng ___ lúc sáu giờ.", ["gets", "get", "getting", "to get"], "He needs a verb with s: gets.", "Chủ ngữ “he” thì động từ thêm “s”."),
      q("They ___ soccer on Sundays.", "Các bạn ấy ___ bóng đá vào các Chủ nhật.", ["play", "plays", "playing", "is play"], "They goes with play. There is no s.", "“they” đi với động từ không có “s”.", em("⚽")),
      q("My mother ___ dinner every day.", "Mẹ mình ___ bữa tối mỗi ngày.", ["cooks", "cook", "cooking", "are cook"], "My mother is she, so add s.", "Mẹ là “she” nên thêm “s”."),
      q("I ___ milk every morning.", "Sáng nào mình cũng ___ sữa.", ["drink", "drinks", "drinking", "am drink"], "I goes with drink. There is no s.", "“I” đi với động từ không có “s”.", em("🥛")),
      q("Fish and vegetables ___ healthy.", "Cá và rau ___ tốt cho sức khỏe.", ["are", "is", "am", "be"], "Fish and vegetables are two things, so use are.", "Hai thứ là số nhiều nên dùng “are”."),
      q("We ___ like rainy days.", "Tụi mình ___ thích ngày mưa.", ["don't", "doesn't", "isn't", "aren't"], "We goes with don't.", "“we” đi với “don't”.")
    ], [
      q("My mother is a teacher. She ___ English at our school.", "Mẹ mình là giáo viên. Mẹ ___ tiếng Anh ở trường mình.", ["teaches", "teach", "teachs", "teaching"], "Teach ends in ch, so add es: teaches.", "“teach” tận cùng là “ch” nên thêm “es”."),
      q("She doesn't ___ beef and noodles.", "Bạn ấy không ___ thịt bò và mì.", ["like", "likes", "liking", "liked"], "After doesn't, the verb has no s.", "Đã có “doesn't” thì động từ giữ nguyên."),
      q("Does he ___ to school by bike?", "Bạn ấy có ___ học bằng xe đạp không?", ["go", "goes", "going", "went"], "After does, the verb has no s.", "Đã có “does” thì động từ giữ nguyên.", em("🚲")),
      q("Does April have 31 days? ___", "Tháng Tư có 31 ngày không? ___", ["No, it doesn't.", "Yes, it is.", "No, it isn't.", "Yes, it does."], "April has 30 days. A question with does needs an answer with does or doesn't.", "Tháng Tư có 30 ngày. Hỏi bằng “does” thì trả lời bằng “does” hoặc “doesn't”."),
      q("Linda ___ a small dog and two cats.", "Linda ___ một chú chó nhỏ và hai con mèo.", ["has", "have", "haves", "having"], "Linda is she. Have changes to has.", "Linda là “she”, “have” đổi thành “has”."),
      q("Which word is a clue for the present simple?", "Từ nào là dấu hiệu của thì hiện tại đơn?", [["usually", "thường"], ["yesterday", "hôm qua"], ["right now", "ngay bây giờ"], ["next week", "tuần sau"]], "Usually tells us about a habit.", "“usually” nói về thói quen.")
    ])
  };

  /* ========== 4. Hiện tại tiếp diễn ========== */
  D.np4 = {
    learn: [
      c("When do we use it?", "Khi nào dùng?", line("now"), [["We use it for things happening right now.", "Dùng cho việc đang xảy ra ngay lúc nói."], ["What <b>is</b> she <b>doing</b>?", "Bạn ấy đang làm gì?"], ["She<b>'s flying</b> a kite.", "Bạn ấy đang thả diều."]]),
      c("How do we make it?", "Cách viết", tbl([["I", "<b>am</b>", "reading"], ["He, She, It", "<b>is</b>", "reading"], ["You, We, They", "<b>are</b>", "reading"]]), [["It has two parts: <b>am, is, are</b> and a verb with <b>ing</b>.", "Có hai phần: am, is, are và động từ thêm “ing”."], ["The baby <b>is sleeping</b>.", "Em bé đang ngủ."], ["The boys <b>are running</b> in the schoolyard.", "Các bạn nam đang chạy trong sân trường."]]),
      c("Double the last letter", "Gấp đôi chữ cuối", tbl([["run", "ru<b>nn</b>ing"], ["swim", "swi<b>mm</b>ing"], ["sit", "si<b>tt</b>ing"]]), [["The boy is <b>running</b> after the bus.", "Bạn nam đang chạy theo xe buýt."], ["Nam and Phong are <b>swimming</b>.", "Nam và Phong đang bơi."]]),
      c("Drop the e", "Bỏ chữ e", tbl([["ride", "rid<b>ing</b>"], ["dance", "danc<b>ing</b>"], ["write", "writ<b>ing</b>"]]), [["Tony is <b>riding</b> a bike.", "Tony đang đi xe đạp."], ["The girls are <b>dancing</b>.", "Các bạn nữ đang múa."]]),
      c("Say no and ask", "Phủ định và câu hỏi", em("😴❓"), [["He <b>isn't</b> sleeping. He is reading.", "Bạn ấy không ngủ. Bạn ấy đang đọc sách."], ["<b>Are</b> they singing? Yes, they are.", "Các bạn ấy đang hát à? Đúng rồi."], ["<b>Is</b> she cooking? No, she isn't.", "Cô ấy đang nấu ăn à? Không."]]),
      c("Clue words", "Từ gợi ý", em("👀👂🤫"), [["<b>Look!</b> The cat is climbing the tree.", "Nhìn kìa! Con mèo đang trèo cây."], ["<b>Listen!</b> The birds are singing.", "Nghe này! Chim đang hót."], ["<b>Be quiet!</b> The baby is sleeping.", "Im lặng nào! Em bé đang ngủ."], ["<b>now</b>, <b>right now</b>, <b>at the moment</b>", "bây giờ, ngay bây giờ, vào lúc này"]]),
      c("Every day or right now?", "Mỗi ngày hay ngay bây giờ?", tbl([["every day", "He <b>plays</b> soccer."], ["now", "He <b>is playing</b> soccer."]]), [["He <b>plays</b> soccer every day.", "Ngày nào bạn ấy cũng đá bóng."], ["He <b>is playing</b> soccer now.", "Bây giờ bạn ấy đang đá bóng."], ["Look for the clue word first.", "Hãy tìm từ gợi ý trước đã."]])
    ],
    sets: sets([
      q("Look! The girl ___ a kite.", "Nhìn kìa! Bạn nữ ___ diều.", ["is flying", "flies", "fly", "are flying"], "Look! tells us it is happening now. The girl is one person, so use is.", "“Look!” báo việc đang xảy ra. Một bạn nữ nên dùng “is”."),
      q("Listen! The birds ___ in the garden.", "Nghe này! Chim ___ trong vườn.", ["are singing", "sings", "is singing", "sing"], "Listen! tells us it is happening now. The birds are many, so use are.", "“Listen!” báo việc đang xảy ra. Nhiều con chim nên dùng “are”.", em("🐦🎵")),
      q("I ___ a book now.", "Mình ___ sách.", ["am reading", "is reading", "are reading", "reads"], "I goes with am.", "“I” đi với “am”.", em("📖")),
      q("Be quiet! The baby ___ in the bedroom.", "Im lặng nào! Em bé ___ trong phòng ngủ.", ["is sleeping", "sleeps", "sleep", "are sleeping"], "Be quiet! tells us the baby is sleeping now.", "“Be quiet!” cho biết em bé đang ngủ.", em("👶💤")),
      q("What are you ___?", "Bạn đang ___ gì vậy?", ["doing", "do", "does", "did"], "After are, use a verb with ing.", "Sau “are” là động từ thêm “ing”."),
      q("They ___ orange juice now.", "Các bạn ấy ___ nước cam.", ["are drinking", "drinks", "is drinking", "am drinking"], "They goes with are.", "“they” đi với “are”.", em("🍊"))
    ], [
      q("Look! That boy is ___ after the bus.", "Nhìn kìa! Bạn nam đó ___ theo xe buýt.", ["running", "runing", "runs", "run"], "Double the n: run, running.", "Gấp đôi chữ “n”: run, running.", em("🏃🚌")),
      q("Look! Nam and Phong are ___ in the pool.", "Nhìn kìa! Nam và Phong ___ trong hồ.", ["swimming", "swiming", "swim", "swims"], "Double the m: swim, swimming.", "Gấp đôi chữ “m”: swim, swimming.", em("🏊")),
      q("Tony is ___ a bike in the park.", "Tony ___ xe đạp trong công viên.", ["riding", "rideing", "ridding", "rides"], "Drop the e: ride, riding.", "Bỏ chữ “e”: ride, riding.", em("🚴")),
      q("Nam ___ a Technology lesson at the moment.", "Nam ___ tiết Công nghệ vào lúc này.", ["is having", "has", "had", "are having"], "At the moment means now.", "“at the moment” nghĩa là ngay bây giờ."),
      q("Is she cooking? No, she ___.", "Cô ấy đang nấu ăn à? Không, ___.", ["isn't", "doesn't", "don't", "aren't"], "A question with is needs an answer with is or isn't.", "Hỏi bằng “is” thì trả lời bằng “is” hoặc “isn't”."),
      q("Which sentence is about right now?", "Câu nào nói về việc đang xảy ra?", [["He is playing the piano.", "Bạn ấy đang chơi đàn piano."], ["He plays the piano every day.", "Ngày nào bạn ấy cũng chơi piano."], ["He played the piano yesterday.", "Hôm qua bạn ấy chơi piano."], ["He can play the piano.", "Bạn ấy biết chơi piano."]], "Is playing tells us it is happening now.", "“is playing” cho biết việc đang xảy ra.")
    ])
  };

  /* ========== 5. Quá khứ đơn ========== */
  D.np5 = {
    learn: [
      c("When do we use it?", "Khi nào dùng?", line("past"), [["We use it for things that are finished.", "Dùng cho việc đã xảy ra và đã xong."], ["We <b>went</b> to the zoo yesterday.", "Hôm qua tụi mình đi sở thú."]]),
      c("was and were", "was và were", tbl([["I, He, She, It", "<b>was</b>"], ["You, We, They", "<b>were</b>"]]), [["Where <b>were</b> you yesterday?", "Hôm qua bạn ở đâu?"], ["I <b>was</b> at the zoo.", "Mình ở sở thú."], ["They <b>were</b> at the school library.", "Các bạn ấy ở thư viện trường."]]),
      c("Add ed", "Thêm ed", tbl([["visit", "visit<b>ed</b>"], ["play", "play<b>ed</b>"], ["dance", "danc<b>ed</b>"], ["study", "stud<b>ied</b>"]]), [["They <b>visited</b> Ha Long Bay last summer.", "Mùa hè trước các bạn ấy đi vịnh Hạ Long."], ["I <b>played</b> chess with my dad.", "Mình chơi cờ với bố."]]),
      c("Words that change", "Động từ đổi hẳn", tbl([["go", "<b>went</b>", "eat", "<b>ate</b>"], ["see", "<b>saw</b>", "drink", "<b>drank</b>"], ["have", "<b>had</b>", "draw", "<b>drew</b>"], ["do", "<b>did</b>", "buy", "<b>bought</b>"]]), [["These verbs don't take ed. Learn them by heart.", "Các từ này không thêm “ed”, con học thuộc nhé."], ["We <b>went</b> to the zoo and <b>saw</b> many tigers.", "Tụi mình đi sở thú và thấy nhiều hổ."], ["He <b>drew</b> a picture of a monkey.", "Bạn ấy vẽ một bức tranh con khỉ."]]),
      c("did and didn't", "did và didn't", em("🐅❓"), [["What <b>did</b> you <b>see</b> at the zoo?", "Bạn thấy gì ở sở thú?"], ["He <b>didn't skip</b> with his friends.", "Bạn ấy không nhảy dây với các bạn."], ["After did or didn't, use the plain verb: see, not saw.", "Sau “did”, “didn't” dùng động từ nguyên mẫu: see, không phải saw."]]),
      c("Clue words", "Từ gợi ý", em("📅⏪"), [["<b>yesterday</b>, <b>last night</b>", "hôm qua, tối qua"], ["<b>last Sunday</b>, <b>last summer</b>, <b>last year</b>", "Chủ nhật trước, hè trước, năm ngoái"], ["two days <b>ago</b>, ten years <b>ago</b>", "hai ngày trước, mười năm trước"], ["Mai went fishing with her brother two days <b>ago</b>.", "Hai ngày trước Mai đi câu cá với anh trai."]])
    ],
    sets: sets([
      q("Where were you last night? I ___ at home.", "Tối qua bạn ở đâu? Mình ___ ở nhà.", ["was", "were", "am", "is"], "I goes with was. Last night is in the past.", "“I” đi với “was”; tối qua là quá khứ."),
      q("They ___ at the zoo yesterday.", "Hôm qua các bạn ấy ___ ở sở thú.", ["were", "was", "are", "is"], "They goes with were.", "“they” đi với “were”.", em("🐘")),
      q("We ___ to the beach last summer.", "Mùa hè trước tụi mình ___ biển.", ["went", "go", "goes", "goed"], "Go changes to went.", "“go” đổi thành “went”.", em("🏖️")),
      q("I ___ chess with my dad yesterday.", "Hôm qua mình ___ cờ với bố.", ["played", "play", "plays", "playing"], "Yesterday tells us to add ed.", "“yesterday” là quá khứ nên thêm “ed”."),
      q("She ___ two apples yesterday.", "Hôm qua bạn ấy ___ hai quả táo.", ["ate", "eat", "eats", "eated"], "Eat changes to ate.", "“eat” đổi thành “ate”.", em("🍎🍎")),
      q("Which words tell us about the past?", "Từ nào chỉ quá khứ?", [["two days ago", "hai ngày trước"], ["next week", "tuần sau"], ["every day", "mỗi ngày"], ["right now", "ngay bây giờ"]], "Ago always tells us about the past.", "“ago” luôn chỉ quá khứ.")
    ], [
      q("Where ___ you and your classmates yesterday morning?", "Sáng hôm qua bạn và các bạn cùng lớp ___ ở đâu?", ["were", "was", "are", "did"], "You and your classmates are many people, so use were.", "Nhiều người nên dùng “were”."),
      q("What did you ___ at the zoo last Sunday?", "Chủ nhật trước bạn ___ gì ở sở thú?", ["see", "saw", "seeing", "sees"], "After did, use the plain verb.", "Đã có “did” thì động từ giữ nguyên.", em("🐯")),
      q("Last year, he ___ short, but now he is very tall.", "Năm ngoái bạn ấy ___ thấp, nhưng giờ rất cao.", ["was", "is", "were", "are"], "Last year is in the past, and he goes with was.", "Năm ngoái là quá khứ, “he” đi với “was”."),
      q("Quan ___ PE and Vietnamese yesterday afternoon.", "Chiều hôm qua Quân ___ tiết Thể dục và Tiếng Việt.", ["had", "has", "have", "haved"], "Have changes to had.", "“have” đổi thành “had”."),
      q("He ___ skip with his friends because he was tired.", "Bạn ấy ___ nhảy dây với các bạn vì bị mệt.", ["didn't", "doesn't", "wasn't", "isn't"], "Was tells us it is in the past. For an action, say didn't.", "Có “was” là quá khứ. Phủ định của hành động là “didn't”."),
      q("Which sentence is correct?", "Câu nào đúng?", [["He drew a picture yesterday.", "Hôm qua bạn ấy vẽ một bức tranh."], ["He drawed a picture yesterday.", ""], ["He draws a picture yesterday.", ""], ["He did drew a picture yesterday.", ""]], "Draw changes to drew.", "“draw” đổi thành “drew”.")
    ])
  };

  /* ========== 6. be going to ========== */
  D.np6 = {
    learn: [
      c("When do we use it?", "Khi nào dùng?", line("future"), [["We use it for plans.", "Dùng cho kế hoạch, dự định."], ["What <b>are</b> you <b>going to</b> do this summer?", "Hè này bạn định làm gì?"], ["I<b>'m going to</b> visit Ha Long Bay.", "Mình định đi vịnh Hạ Long."]]),
      c("How do we make it?", "Cách viết", tbl([["I", "<b>am</b>", "going to swim"], ["He, She, It", "<b>is</b>", "going to swim"], ["You, We, They", "<b>are</b>", "going to swim"]]), [["It has three parts: <b>am, is, are</b>, then <b>going to</b>, then a verb.", "Có ba phần: am, is, are, rồi “going to”, rồi động từ."], ["She <b>is going to</b> buy a new bag.", "Bạn ấy định mua cặp mới."]]),
      c("Use the plain verb", "Động từ giữ nguyên", tbl([["going to <b>have</b>", "✅"], ["going to having", "❌"], ["going to has", "❌"]]), [["We are going to <b>have</b> a big party.", "Tụi mình sắp có bữa tiệc lớn."], ["After going to, don't add s, ed, or ing.", "Sau “going to” không thêm s, ed hay ing."]]),
      c("Say no and ask", "Phủ định và câu hỏi", em("🏖️❓"), [["I<b>'m not</b> going to stay at home.", "Mình không định ở nhà."], ["<b>Is</b> he going to visit Da Nang? Yes, he is.", "Bạn ấy định đi Đà Nẵng à? Đúng vậy."], ["<b>Are</b> they going to swim? No, they aren't.", "Các bạn ấy định đi bơi à? Không."]]),
      c("Clue words", "Từ gợi ý", em("📅⏩"), [["<b>tomorrow</b>, <b>next week</b>", "ngày mai, tuần sau"], ["<b>this weekend</b>, <b>this summer</b>", "cuối tuần này, hè này"], ["We're going to have a party <b>next weekend</b>.", "Cuối tuần sau tụi mình sẽ có tiệc."]])
    ],
    sets: sets([
      q("I ___ going to visit my grandma tomorrow.", "Ngày mai mình định đi thăm bà.", ["am", "is", "are", "do"], "I goes with am.", "“I” đi với “am”.", em("👵")),
      q("They ___ going to play soccer this weekend.", "Cuối tuần này các bạn ấy định đá bóng.", ["are", "is", "am", "do"], "They goes with are.", "“they” đi với “are”.", em("⚽")),
      q("She is going ___ buy a new bag.", "Bạn ấy định mua một cái cặp mới.", ["to", "for", "at", "in"], "The words go together: going to.", "Cụm từ: going to.", em("🎒")),
      q("He is going to ___ a cake.", "Bạn ấy định ___ một cái bánh.", ["make", "makes", "making", "made"], "After going to, use the plain verb.", "Sau “going to” động từ giữ nguyên.", em("🎂")),
      q("What are you going to ___ this summer?", "Hè này bạn định ___ gì?", ["do", "does", "doing", "did"], "After going to, use the plain verb.", "Sau “going to” động từ giữ nguyên."),
      q("Which word tells us about a plan?", "Từ nào nói về việc sắp làm?", [["tomorrow", "ngày mai"], ["yesterday", "hôm qua"], ["last week", "tuần trước"], ["two days ago", "hai ngày trước"]], "Tomorrow has not come yet.", "Ngày mai chưa tới.")
    ], [
      q("We are going to ___ a big party next weekend.", "Cuối tuần sau tụi mình sẽ ___ một bữa tiệc lớn.", ["have", "having", "has", "had"], "After going to, use the plain verb: have.", "Sau “going to” là động từ nguyên mẫu: have.", em("🎉")),
      q("My parents ___ to visit Da Nang next month.", "Tháng sau bố mẹ mình định đi Đà Nẵng.", ["are going", "is going", "went", "go"], "My parents are two people, so use are going to.", "Bố mẹ là hai người nên dùng “are going to”."),
      q("Is he going to swim? No, he ___.", "Bạn ấy định đi bơi à? Không, ___.", ["isn't", "doesn't", "didn't", "aren't"], "A question with is needs an answer with is or isn't.", "Hỏi bằng “is” thì trả lời bằng “is” hoặc “isn't”."),
      q("I'm ___ going to watch TV tonight. I have a test.", "Tối nay mình ___ xem TV. Mình có bài kiểm tra.", ["not", "don't", "no", "didn't"], "Say I'm not going to.", "Phủ định: I'm not going to."),
      q("Which sentence is correct?", "Câu nào đúng?", [["She is going to cook dinner.", "Cô ấy sắp nấu bữa tối."], ["She going to cook dinner.", ""], ["She is going cook dinner.", ""], ["She is going to cooks dinner.", ""]], "We need all three parts: is, going to, and cook.", "Phải có đủ ba phần: is, going to và cook."),
      q("What are you going to do this summer? ___", "Hè này bạn định làm gì? ___", [["I'm going to learn to swim.", "Mình định học bơi."], ["I went to the beach.", "Mình đã đi biển."], ["I'm swimming now.", "Mình đang bơi."], ["I swim every day.", "Ngày nào mình cũng bơi."]], "The question is about a plan, so answer with going to.", "Câu hỏi về dự định nên trả lời bằng “going to”.")
    ])
  };

  /* ========== 7. Hỏi và đáp ========== */
  D.np7 = {
    learn: [
      c("Countries", "Quốc gia, quốc tịch", em("🌏"), [["Where are you from?", "Bạn đến từ nước nào?"], ["I'm from <b>Japan</b>.", "Mình đến từ Nhật Bản. Sau “from” là tên nước."], ["What nationality are you?", "Bạn là người nước nào?"], ["I'm <b>Japanese</b>.", "Mình là người Nhật. Sau “I'm” là quốc tịch."]]),
      c("Days", "Thứ trong tuần", cal("TODAY", "Monday", "var(--jade)"), [["What <b>day</b> is it today?", "Hôm nay là thứ mấy?"], ["It's <b>Monday</b>.", "Hôm nay thứ Hai."]]),
      c("Dates", "Ngày tháng", cal("OCTOBER", "5", "var(--lacquer)"), [["What is the <b>date</b> today?", "Hôm nay là ngày mấy?"], ["What <b>date</b> is it today?", "Hôm nay là ngày mấy? (cách hỏi khác)"], ["It's <b>the 5th of October</b>.", "Hôm nay là ngày 5 tháng 10. Mẫu: the + số thứ tự + of + tháng."]]),
      c("Birthdays", "Sinh nhật", em("🎂"), [["When's your birthday?", "Sinh nhật bạn khi nào?"], ["It's <b>in</b> August.", "Vào tháng 8. Chỉ có tháng: in."], ["It's <b>on</b> the 7th of August.", "Vào ngày 7 tháng 8. Có ngày: on."]]),
      c("School", "Trường lớp", em("🏫"), [["What's the name of your school?", "Trường bạn tên gì?"], ["My school is Nguyen Du Primary School.", "Trường mình là Tiểu học Nguyễn Du."], ["Where is your school? It's <b>on</b> Tran Hung Dao Street.", "Trường bạn ở đâu? Ở đường Trần Hưng Đạo. Sách Anh cũng viết “in … Street”."], ["Which class are you in? I'm <b>in</b> class 4A.", "Bạn học lớp nào? Mình học lớp 4A."]]),
      c("Subjects", "Môn học", em("📚"), [["What subjects do you have today?", "Hôm nay bạn có những môn gì?"], ["I <b>have</b> Math, English, and Art.", "Mình có Toán, tiếng Anh và Mĩ thuật. Đề IOE viết “Maths”."], ["When do you have English? I have it <b>on</b> Mondays.", "Khi nào bạn có tiếng Anh? Vào các thứ Hai."]]),
      c("Hobbies", "Sở thích", em("⚽🍳"), [["What do you like doing? I like <b>cooking</b>.", "Bạn thích làm gì? Mình thích nấu ăn. like + động từ thêm “ing”."], ["What is his hobby? His hobby is <b>playing</b> soccer.", "Sở thích của bạn ấy là gì? Là chơi bóng đá. Đề IOE viết “football”."]]),
      c("What you can do", "Khả năng", em("🎹"), [["What can you do? I <b>can swim</b>.", "Bạn biết làm gì? Mình biết bơi."], ["Can you play the piano?", "Bạn biết chơi piano không?"], ["Yes, I <b>can</b>. No, I <b>can't</b>.", "Mình biết. / Mình không biết."]]),
      c("Time", "Giờ giấc", one(7, 30), [["What time is it? It's half past seven.", "Mấy giờ rồi? Bảy giờ rưỡi."], ["What time do you get up? I get up <b>at</b> six o'clock.", "Bạn dậy lúc mấy giờ? Lúc sáu giờ."]]),
      c("Jobs", "Nghề nghiệp", em("👨‍⚕️👨‍🌾"), [["What does your father do? He is <b>a</b> doctor.", "Bố bạn làm nghề gì? Bố là bác sĩ. Nhớ chữ “a”."], ["Where does a doctor work? A doctor works <b>in</b> a hospital.", "Bác sĩ làm việc ở đâu? Ở bệnh viện."], ["Where does a farmer work? A farmer works <b>on</b> a farm.", "Nông dân làm việc ở đâu? Ở nông trại."]]),
      c("Food", "Đồ ăn", em("🍞🍜"), [["What's your favorite food? My favorite food is noodles.", "Bạn thích món gì nhất? Mình thích mì nhất. Đề IOE viết “favourite”."], ["Would you like some bread?", "Bạn dùng chút bánh mì nhé?"], ["<b>Yes, please.</b> <b>No, thanks.</b>", "Vâng ạ. / Dạ không, cảm ơn."]]),
      c("Looks", "Ngoại hình", em("🧍🧍‍♀️"), [["What does he look like? He is tall and slim.", "Bạn ấy trông thế nào? Cao và mảnh khảnh."], ["Who is taller, Nam or Tony? Nam is <b>taller than</b> Tony.", "Ai cao hơn, Nam hay Tony? Nam cao hơn Tony."]]),
      c("Places", "Vị trí", em("🗺️"), [["Where is the bookstore?", "Hiệu sách ở đâu?"], ["It's <b>next to</b> the pharmacy.", "Nó ở cạnh hiệu thuốc."]]),
      c("Prices", "Giá tiền", em("🧥👟"), [["How much <b>is</b> this T-shirt? <b>It's</b> 100,000 dong.", "Cái áo này giá bao nhiêu? 100.000 đồng. Một cái: is, it's."], ["How much <b>are</b> these shoes? <b>They're</b> 200,000 dong.", "Đôi giày này giá bao nhiêu? 200.000 đồng. Nhiều cái: are, they're."]]),
      c("The past", "Quá khứ", em("🦁"), [["Where <b>were</b> you yesterday? I <b>was</b> at the zoo.", "Hôm qua bạn ở đâu? Mình ở sở thú."], ["What <b>did</b> you <b>do</b>? I <b>saw</b> many lions.", "Bạn đã làm gì? Mình thấy nhiều sư tử."]]),
      c("Plans", "Dự định", em("🏖️"), [["What are you going to do this summer?", "Hè này bạn định làm gì?"], ["I'm <b>going to visit</b> Da Nang.", "Mình định đi Đà Nẵng."]])
    ],
    sets: sets([
      q("What day is it today? ___", "Hôm nay là thứ mấy? ___", [["It's Monday.", "Thứ Hai."], ["It's the 5th of May.", "Ngày 5 tháng 5."], ["It's seven o'clock.", "Bảy giờ."], ["It's sunny.", "Trời nắng."]], "What day asks for Monday, Tuesday, and so on.", "“What day” hỏi thứ trong tuần."),
      q("What time is it? ___", "Mấy giờ rồi? ___", [["It's half past seven.", "Bảy giờ rưỡi."], ["It's Tuesday.", "Thứ Ba."], ["It's in May.", "Vào tháng 5."], ["It's a clock.", "Đó là đồng hồ."]], "The short hand is after 7, and the long hand is on 6.", "Kim ngắn qua số 7, kim dài chỉ số 6.", one(7, 30)),
      q("Where are you from? ___", "Bạn đến từ đâu? ___", [["I'm from Vietnam.", "Mình đến từ Việt Nam."], ["I'm from Vietnamese.", ""], ["I'm nine years old.", "Mình chín tuổi."], ["I'm at school.", "Mình ở trường."]], "After from, say the country.", "Sau “from” là tên nước."),
      q("Would you like some bread? ___", "Bạn dùng chút bánh mì nhé? ___", [["Yes, please.", "Vâng ạ."], ["Yes, I do.", "Có, mình có."], ["Yes, I can.", "Có, mình biết."], ["Yes, it is.", "Đúng vậy."]], "Say yes, please when you want something.", "Khi muốn dùng, trả lời “Yes, please.”", em("🍞")),
      q("What does your father do? ___", "Bố bạn làm nghề gì? ___", [["He is a doctor.", "Bố là bác sĩ."], ["He is tall.", "Bố cao."], ["He is at home.", "Bố ở nhà."], ["He likes tea.", "Bố thích trà."]], "This question asks about a job.", "Câu này hỏi nghề nghiệp."),
      q("Can you play the piano? ___", "Bạn biết chơi piano không? ___", ["No, I can't.", "No, I don't.", "No, I'm not.", "No, it isn't."], "A question with can needs an answer with can or can't.", "Hỏi bằng “can” thì trả lời bằng “can” hoặc “can't”.", em("🎹")),
      q("What's your hobby? My hobby is ___ stamps.", "Sở thích của bạn là gì? Sở thích của mình là ___ tem.", ["collecting", "collect", "collects", "collected"], "After my hobby is, use a verb with ing.", "Sau “hobby is” là động từ thêm “ing”.")
    ], [
      q("___ is your birthday? It's in August.", "Sinh nhật bạn ___? Vào tháng 8.", [["When", "khi nào"], ["Where", "ở đâu"], ["Who", "ai"], ["What", "gì"]], "In August is a time, so ask with when.", "“in August” là thời gian nên hỏi “when”.", em("🎂")),
      q("___ does a farmer work? On a farm.", "Nông dân làm việc ___? Ở nông trại.", [["Where", "ở đâu"], ["When", "khi nào"], ["What", "gì"], ["Who", "ai"]], "On a farm is a place, so ask with where.", "“on a farm” là nơi chốn nên hỏi “where”.", em("👨‍🌾")),
      q("How much ___ these shoes?", "Đôi giày này giá bao nhiêu?", ["are", "is", "do", "does"], "Shoes are more than one, so use are.", "Đôi giày là số nhiều nên dùng “are”.", em("👟")),
      q("How much is this T-shirt? ___", "Cái áo này giá bao nhiêu? ___", [["It's 100,000 dong.", "100.000 đồng."], ["They're 100,000 dong.", "Chúng giá 100.000 đồng."], ["It's blue.", "Nó màu xanh."], ["There are two.", "Có hai cái."]], "One T-shirt is it, so say it's.", "Một cái áo là “it” nên nói “It's …”.", em("👕")),
      q("What does he look like? ___", "Bạn ấy trông thế nào? ___", [["He is tall and slim.", "Cao và mảnh khảnh."], ["He likes soccer.", "Bạn ấy thích bóng đá."], ["He is a teacher.", "Bạn ấy là giáo viên."], ["He is fine.", "Bạn ấy khỏe."]], "Look like asks what someone looks like, not what they like.", "“look like” hỏi về ngoại hình, không phải sở thích."),
      q("Nam is taller ___ Tony.", "Nam cao hơn Tony.", ["than", "then", "that", "to"], "We say taller than.", "So sánh hơn: taller than."),
      q("What is the date today? ___", "Hôm nay là ngày mấy? ___", [["It's the 5th of October.", "Ngày 5 tháng 10."], ["It's Friday.", "Thứ Sáu."], ["It's half past five.", "Năm giờ rưỡi."], ["It's October.", "Tháng 10."]], "The date needs a number and a month.", "Ngày tháng phải có cả số và tháng.")
    ])
  };

  /* ========== 8. Bẫy IOE ========== */
  D.np8 = {
    learn: [
      c("Country or nationality?", "Tên nước hay quốc tịch?", tbl([["from <b>Japan</b>", "<b>Japanese</b>"], ["from <b>Australia</b>", "<b>Australian</b>"], ["from <b>Vietnam</b>", "<b>Vietnamese</b>"]]), [["He is from <b>Japan</b>. He is <b>Japanese</b>.", "Bạn ấy đến từ Nhật. Bạn ấy là người Nhật."], ["Don't say “from Japanese”.", "Không nói “from Japanese”."]]),
      c("Music has the. Sports don't.", "Nhạc cụ có the, thể thao không có", em("🎹🎸⚽"), [["play <b>the</b> piano, play <b>the</b> guitar", "chơi piano, chơi ghi-ta"], ["play soccer, play badminton", "chơi bóng đá, chơi cầu lông"], ["Don't say “play the soccer”.", "Không nói “play the soccer” hay “play the football”."]]),
      c("on a farm", "Nông trại dùng on", em("🚜"), [["A farmer works <b>on</b> a farm.", "Nông dân làm việc ở nông trại."], ["Don't say “in a farm”.", "Không nói “in a farm”."]]),
      c("was or were?", "was hay were?", tbl([["I, He, She, It", "<b>was</b>"], ["You, We, They", "<b>were</b>"]]), [["They <b>were</b> at home.", "Họ đã ở nhà."], ["Don't say “They was”.", "Không nói “They was”."]]),
      c("He and she need s", "he, she thì thêm s", em("👦👧"), [["He <b>gets</b> up at six.", "Bạn ấy dậy lúc sáu giờ."], ["She <b>teaches</b> English.", "Cô ấy dạy tiếng Anh."], ["Don't say “He get up”.", "Không nói “He get up”."]]),
      c("does and can take the s away", "Có does, can thì động từ giữ nguyên", tbl([["He <b>goes</b>.", "Does he <b>go</b>?"], ["She <b>dances</b>.", "She can <b>dance</b>."]]), [["<b>Does</b> he <b>go</b>? She <b>can dance</b>.", "Bạn ấy có đi không? Bạn ấy biết múa."], ["Don't say “Does he goes” or “can drives”.", "Không nói “Does he goes” hay “can drives”."], ["I know <b>how to skate</b>.", "Mình biết trượt patin. Sau “how to” cũng giữ nguyên."]]),
      c("likes, not is like", "likes, không phải is like", em("🏊❤️"), [["She <b>likes</b> swimming.", "Bạn ấy thích bơi."], ["Don't say “She is like swimming”.", "Không nói “She is like swimming”."]]),
      c("Date or month?", "Ngày tháng hay chỉ có tháng?", cal("DEC", "10", "var(--lacquer)"), [["<b>on</b> the tenth of December", "vào ngày 10 tháng 12: có ngày thì dùng “on”"], ["<b>in</b> November", "vào tháng 11: chỉ có tháng thì dùng “in”"], ["Don't say “in the fifth of May”.", "Không nói “in the fifth of May”."]]),
      c("at night, in the morning", "at night, in the morning", em("🌙🌅"), [["<b>at</b> six o'clock, <b>at</b> night", "lúc sáu giờ, vào ban đêm"], ["<b>in</b> the morning", "vào buổi sáng"], ["Don't say “in night”.", "Không nói “in night”."]]),
      c("a or an?", "a hay an?", tbl([["<b>an</b> apple", "<b>a</b> banana"], ["<b>an</b> office", "<b>a</b> school"], ["<b>an</b> hour", "<b>a</b> house"]]), [["Use <b>an</b> before a vowel sound: a, e, i, o, u.", "Dùng “an” trước âm nguyên âm."], ["We say <b>an</b> hour because the h is silent.", "Nói “an hour” vì chữ “h” không đọc."], ["Don't say “a hour”.", "Không nói “a hour”."]]),
      c("Tricky spelling", "Từ khó viết", tbl([["We<b>d</b>nesday"], ["Feb<b>r</b>uary"], ["Th<b>u</b>rsday"]]), [["Wednesday has a silent <b>d</b>.", "“Wednesday” có chữ “d” không đọc, đừng viết “Wenesday”."], ["February has an <b>r</b> after the b.", "“February” có chữ “r” sau chữ “b”."], ["Thursday starts with <b>Th</b>.", "“Thursday” bắt đầu bằng “Th”, đừng nhầm với “Tuesday”."]]),
      c("borrow or lend?", "Mượn hay cho mượn?", em("🤲📕"), [["Can I <b>borrow</b> your book?", "Cho mình mượn sách của bạn nhé? Mượn về: borrow … from …"], ["Can you <b>lend</b> me your pen?", "Bạn cho mình mượn bút nhé? Đưa cho người khác: lend … to …"]])
    ],
    sets: sets([
      q("Tony is from Sydney. He is ___.", "Tony đến từ Sydney. Bạn ấy là ___.", [["Australian", "người Úc"], ["Australia", "nước Úc"], ["England", "nước Anh"], ["from Australian", ""]], "After he is, say the nationality: Australian.", "Sau “He is” là quốc tịch: Australian."),
      q("Can your brother play ___ guitar?", "Anh bạn biết chơi ghi-ta không?", ["the", "a", "an", "to"], "Musical instruments need the.", "Nhạc cụ đi với “the”.", em("🎸")),
      q("___ hour has 60 minutes.", "Một giờ có 60 phút.", ["An", "A", "Two", "In"], "The h in hour is silent, so use an.", "Chữ “h” trong “hour” không đọc nên dùng “an”.", one(1, 0)),
      q("She ___ swimming and playing badminton.", "Bạn ấy ___ bơi và chơi cầu lông.", ["likes", "is like", "like", "is likes"], "Say likes. Don't use is with like.", "Dùng “likes”, không thêm “is”."),
      q("My father can ___ a car very well.", "Bố mình lái xe rất giỏi.", ["drive", "drives", "driving", "drove"], "After can, use the plain verb.", "Sau “can” động từ giữ nguyên.", em("🚗")),
      q("I am from ___.", "Mình đến từ ___.", [["Japan", "nước Nhật"], ["Japanese", "người Nhật"], ["a Japan", ""], ["the Japanese", "người Nhật"]], "After from, say the country.", "Sau “from” là tên nước.")
    ], [
      q("Which word is correct?", "Từ nào viết đúng?", ["Wednesday", "Wenesday", "Wednsday", "Wensday"], "Remember the silent d: We-d-nes-day.", "Nhớ chữ “d” không đọc: Wed-nes-day."),
      q("My brother wants to learn how to ___.", "Em trai mình muốn học ___.", ["skate", "skating", "skates", "skated"], "After how to, use the plain verb.", "Sau “how to” động từ giữ nguyên."),
      q("Can you ___ me your pen, please?", "Bạn cho mình mượn bút nhé?", [["lend", "cho mượn"], ["borrow", "mượn"], ["take", "lấy"], ["look", "nhìn"]], "You give the pen to me, so say lend.", "Bạn đưa bút cho mình nên dùng “lend”."),
      q("Where does a farmer work?", "Nông dân làm việc ở đâu?", ["on a farm", "in a farm", "at a farm in", "to a farm"], "We say on a farm.", "Nông trại dùng “on”: on a farm.", em("🚜")),
      q("My birthday is ___ the fifth of May.", "Sinh nhật mình vào ngày 5 tháng 5.", ["on", "in", "at", "to"], "There is a date, so use on.", "Có ngày cụ thể nên dùng “on”.", cal("MAY", "5", "var(--gold)")),
      q("Which sentence is correct?", "Câu nào đúng?", [["Does he go to school by bike?", "Bạn ấy có đi học bằng xe đạp không?"], ["Does he goes to school by bike?", ""], ["Do he go to school by bike?", ""], ["Is he go to school by bike?", ""]], "He goes with does, and the verb has no s.", "“he” đi với “does”, động từ không có “s”.", em("🚲"))
    ])
  };
})();
