/* Trang Tiếng Anh mẫu giáo theo lộ trình. Mỗi trang khai báo window.PRESCHOOL rồi nạp file này.
   Hash: #lo-trinh (lộ trình), #u1..#u8 (bài), #answers (cẩm nang, khóa PIN). */
(function () {
  "use strict";
  var P = window.PRESCHOOL; if (!P) return;
  /* Hình tự vẽ thay emoji Windows 10 không hiện: ghi "i:feather.svg" (cả chuỗi, hoặc chen trong chuỗi như "⬅️i:rock.svg")
     → <img> lấy từ assets/img/. Đổi một lần cho toàn bộ dữ liệu trang trước khi vẽ. */
  (function () {
    var IMG = ((document.currentScript && document.currentScript.src) || "").replace(/[^\/]*$/, "") + "img/", seen = [];
    var rx = /(^|[^A-Za-z0-9_])i:([a-z0-9-]+\.svg)/g;
    function fix(o) {
      if (!o || typeof o !== "object" || seen.indexOf(o) >= 0) return; seen.push(o);
      Object.keys(o).forEach(function (k) {
        var v = o[k];
        /* hình vị trí ghi dạng chuỗi (bài nói viết tay lưu JSON): "pos:in" → POS('in'), "scene:🐱|in|box" → POS.scene('🐱','in','box') */
        if (typeof v === "string" && window.POS && /^(pos|scene):/.test(v)) { var q = v.split(":"), r = q.slice(1).join(":"); v = o[k] = q[0] === "pos" ? POS(r) : POS.scene.apply(null, r.split("|")); }
        if (typeof v === "string") { if (v.indexOf("i:") >= 0) o[k] = v.replace(rx, function (m, a, f) { return a + '<img class="ps-img" src="' + IMG + f + '" alt="" draggable="false">'; }); }
        else fix(v);
      });
    }
    fix(P);
    var s = document.createElement("style"); s.textContent = ".ps-img{height:1.1em;width:auto;vertical-align:-.15em}"; document.head.appendChild(s);
  })();
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var SPK = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/></svg>';
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pickN(a, n) { return shuffle(a).slice(0, n); }

  /* ---------- sound ---------- */
  var hasSpeech = "speechSynthesis" in window, voices = [];
  if (!hasSpeech) document.documentElement.classList.add("no-speech");
  function loadVoices() { voices = hasSpeech ? speechSynthesis.getVoices().filter(function (v) { return /^en[-_]/i.test(v.lang); }) : []; }
  if (hasSpeech) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  /* tốc độ đọc chung cho mọi trang (Rất chậm / Chậm / Bình thường), lưu trên trình duyệt */
  var SPEEDS = [[0.65, "🐌", "Very slow"], [0.8, "🐢", "Slow"], [1, "🐇", "Normal"], [1.2, "🐆", "Native"]];
  var SPEED = (function () { try { var v = parseFloat(localStorage.getItem("lophoc.speed")); if (v > 0) return v; } catch (e) {} return 1; })();
  function speedBar() {
    return '<span class="speed" role="group" aria-label="Speaking speed">' + SPEEDS.map(function (s) {
      /* bé chưa đọc được chữ: nút chỉ có hình con vật, tên tốc độ để trong aria-label và title */
      return '<button type="button" data-speed="' + s[0] + '" aria-pressed="' + (s[0] === SPEED) + '" aria-label="' + s[2] + '" title="' + s[2] + '">' + s[1] + "</button>"; }).join("") + "</span>";
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-speed]"); if (!b) return;
    SPEED = parseFloat(b.getAttribute("data-speed")); try { localStorage.setItem("lophoc.speed", String(SPEED)); } catch (err) {}
    document.querySelectorAll("[data-speed]").forEach(function (x) { x.setAttribute("aria-pressed", String(parseFloat(x.getAttribute("data-speed")) === SPEED)); });
  });
  function speak(text, o) {
    o = o || {}; if (!hasSpeech || !text) return;
    if (!o.queue) speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = Math.max(0.4, (o.rate || 0.8) * SPEED);
    if (window.LopHocVoice) LopHocVoice.apply(u, o.voice || 0); else if (voices.length) u.voice = voices[(o.voice || 0) % voices.length];
    u.pitch = voices.length > 1 ? 1 : (o.voice ? 0.85 : 1.15);
    if (o.onstart) u.onstart = o.onstart; if (o.onend) { u.onend = o.onend; u.onerror = o.onend; }
    speechSynthesis.speak(u);
  }
  var actx = null;
  function chime(happy) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var notes = happy ? [523, 659, 784, 1047] : [330, 294];
      notes.forEach(function (f, i) {
        var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.09;
        o.type = "triangle"; o.frequency.value = f; o.connect(g); g.connect(actx.destination);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        o.start(t); o.stop(t + 0.25);
      });
    } catch (e) {}
  }
  var PRAISE = ["Great job!", "Well done!", "Super!", "Yay! Good job!", "Excellent!"];
  function praise(extra) { chime(true); speak((extra ? extra + " " : "") + PRAISE[Math.floor(Math.random() * PRAISE.length)]); }
  function oops(el) { chime(false); speak("Try again!"); if (el) { el.classList.remove("wiggle"); void el.offsetWidth; el.classList.add("wiggle"); } }
  function burst(el) {
    var r = el.getBoundingClientRect(), box = document.createElement("div"); box.className = "burst";
    box.style.left = (r.left + r.width / 2) + "px"; box.style.top = (r.top + r.height / 2) + "px";
    box.innerHTML = "<span>⭐</span><span>✨</span><span>🎉</span>";
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 900);
  }
  var sayBtn = function (t, label) { return '<button class="say" type="button" data-say="' + esc(t) + '" aria-label="Nghe: ' + esc(label || t) + '">' + SPK + "</button>"; };
  document.addEventListener("click", function (e) { var b = e.target.closest("[data-say]"); if (b) { e.stopPropagation(); speak(b.getAttribute("data-say")); } });

  /* ---------- page chrome ---------- */
  $("#pTitle").innerHTML = P.title; $("#pLead").textContent = P.lead;
  $("#pStats").innerHTML = P.stats.map(function (s) { return '<span class="stat"><b>' + s[0] + "</b>" + esc(s[1]) + "</span>"; }).join("");
  $("#units").insertAdjacentHTML("beforeend",
    '<a href="#lo-trinh" data-v="lo-trinh">🗺️ Lộ trình</a>' +
    P.units.map(function (u) { return '<a href="#' + u.id + '" data-v="' + u.id + '"><span aria-hidden="true">' + u.ic + "</span> " + esc(u.n) + "</a>"; }).join("") +
    '<a href="#answers" data-v="answers" class="ans-link">🔒 Cẩm nang</a>');

  var unitById = function (id) { return P.units.filter(function (u) { return u.id === id; })[0]; };
  var W = function (w) { return { ic: w[0], en: w[1], vi: w[2], x: w[3] }; };
  /* Song ngữ cho phụ huynh: <span class="vi-t"> bị ẩn (preschool.css), chỉ hiện khi bật nút 🇻🇳 Song ngữ (assets/bilingual.js). */
  var vi = function (t, inl) { return t ? '<span class="vi-t' + (inl ? " in" : "") + '" lang="vi">' + esc(t) + "</span>" : ""; };

  /* ---------- roadmap ---------- */
  function roadmap() {
    var S = P.sessionParts, total = P.units.length * S.length, perWeek = 2, weeks = total / perWeek,
      pre = P.extra && P.extra.start && P.extra.start.weeks && P.weekStart ? P.extra.start.weeks.length : 0;
    var h = '<div class="v-head"><span class="v-ic" aria-hidden="true">🗺️</span><div><span class="v-n">' + esc(P.phase) + "</span><h2>Lộ trình " + esc(P.span) + '</h2><span class="v-vi">' + (pre ? (pre + weeks) + " tuần · " + pre * 2 + " buổi làm quen + " + total + " buổi học Unit" : weeks + " tuần · " + total + " buổi") + " · mỗi tuần 2 buổi · mỗi buổi 30–45 phút</span></div></div>";
    if (pre) {
      var m0 = P.monthStart, u0 = P.weekStart || 1, mEnd = m0 + Math.ceil(weeks / 4) - 1;
      h += '<div class="block"><h3>🗓️ Thời gian cả giai đoạn</h3><ul>' +
        "<li><b>Tháng 1–" + (m0 - 1) + " (Tuần 1–" + pre + "): " + pre * 2 + " buổi làm quen</b>, ngoài giáo án. Bé xem video, hát, làm động tác, chơi game (xem mục 🎬 bên dưới).</li>" +
        "<li><b>Tháng " + m0 + "–" + mEnd + " (Tuần " + u0 + "–" + (u0 + weeks - 1) + "): " + total + " buổi học giáo án</b>, " + P.units.length + " Unit, mỗi Unit " + S.length + " buổi (1 tuần rưỡi). Lịch từng buổi ở bảng theo tháng bên dưới.</li>" +
        "<li><b>Tổng:</b> " + (pre + weeks) + " tuần, " + (pre * 2 + total) + " buổi, khoảng " + mEnd + " tháng.</li></ul></div>";
    }
    h += '<div class="block"><h3>Mục tiêu sau giai đoạn này</h3><ul class="goals">' + P.goals.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") + "</ul></div>";
    /* Xem và chơi thêm (P.extra): video làm quen cho tuần đầu, rồi game Wordwall, video YouTube theo từng Unit.
       start:{ note, links:[[kiểu,"tên","url"]] }, units:[[mã Unit, [[kiểu,"tên","url"]]]] (kiểu: "game" | "video" | "song") */
    if (P.extra) {
      var KI = { game: "🎮", video: "📺", song: "🎵" };
      var lk = function (L) { return '<ul class="ex-links">' + L.map(function (x) { return '<li><span aria-hidden="true">' + (KI[x[0]] || "🔗") + '</span> <a href="' + esc(x[2]) + '" target="_blank" rel="noopener">' + esc(x[1]) + "</a></li>"; }).join("") + "</ul>"; };
      var st = P.extra.start;
      h += '<div class="block"><h3>🎬 ' + (st.weeks ? st.weeks.length + " tuần đầu" : "Tuần đầu") + (st.span ? " (" + st.span + ")" : "") + ': xem video, chơi game để làm quen trước Unit 1</h3>' + (st.note ? "<p>" + st.note + "</p>" : "") + (st.guide ? st.guide.map(function (g) { return "<h4>" + g[0] + "</h4><ul>" + g[1].map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; }).join("") : "") +
        (st.weeks ? st.weeks.map(function (w) { return "<p><b>" + esc(w[0]) + "</b><br><span class=\"muted\">🎯 " + esc(w[1]) + "</span></p>" + lk(w[2]); }).join("") : lk(st.links)) + (st.hw ? "<p>📹 " + esc(st.hw) + "</p>" : "") + "</div>";
      if (st.talk) h += '<div class="block"><h3>💬 Mẫu câu bé trả lời cô</h3><ul class="ex-links">' + st.talk.map(function (t) { return t.length < 2 ? '<li style="margin-top:8px"><b>' + esc(t[0]) + "</b></li>" : '<li><b lang="en">' + esc(t[0]) + "</b> → " + esc(t[1]) + "</li>"; }).join("") + "</ul></div>";
      h += '<div class="block"><h3>🎮 Xem và chơi thêm ở nhà theo từng Unit</h3><p class="muted">' + esc(P.extra.note || "") + "</p>" +
        P.extra.units.map(function (r) { var u = unitById(r[0]); return "<p><b>" + (u ? '<a href="#' + u.id + '">' + u.ic + " " + esc(u.n) + ": " + esc(u.en) + "</a>" : esc(r[0])) + "</b></p>" + lk(r[1]); }).join("") + "</div>";
    }
    if (P.units.some(function (u) { return u.pre; })) h += prePlans();
    if (P.classPlans) h += classPlans();
    /* Đối chiếu với sách học trên lớp (nếu trang có P.book): mỗi dòng [mã Unit, phần sách tương ứng, giới từ và mẫu câu lồng vào] */
    if (P.book) h += '<div class="block book"><h3>📘 ' + esc(P.book.title) + "</h3>" + (P.book.note ? '<p class="muted">' + P.book.note + "</p>" : "") +
      '<div class="bk-wrap"><table class="bk-tbl"><thead><tr><th>Unit của bé</th><th>Sách học trên lớp</th><th>📍 Giới từ và mẫu câu lồng vào</th></tr></thead><tbody>' +
      P.book.rows.map(function (r) { var u = unitById(r[0]); return '<tr><td><a href="#' + r[0] + '">' + (u ? u.ic + " " + esc(u.n) + ": " + esc(u.en) : esc(r[0])) + "</a></td><td>" + r[1] + "</td><td>" + r[2] + "</td></tr>"; }).join("") +
      "</tbody></table></div>" + (P.book.after ? '<p class="muted" style="margin-top:8px">' + P.book.after + "</p>" : "") + "</div>";
    h += '<div class="block"><h3>Khung một buổi học</h3><p class="muted">Buổi 30 phút bỏ bớt phần có dấu *. Buổi 45 phút làm đủ.</p><div class="plan">' +
      P.lessonPlan.map(function (s) { return '<div class="step" style="--w:' + s[0] + '"><div class="mins">' + s[0] + "′" + (s[3] ? "*" : "") + '</div><div><b>' + esc(s[1]) + "</b><small>" + esc(s[2]) + "</small></div></div>"; }).join("") + "</div></div>";
    h += '<div class="block"><h3>Mỗi Unit học trong 3 buổi</h3><div class="parts">' + S.map(function (s, i) { return '<div class="part"><span class="pl">Buổi ' + "ABC"[i] + "</span><b>" + esc(s[0]) + "</b><small>" + esc(s[1]) + "</small></div>"; }).join("") + "</div></div>";
    h += '<div class="block"><h3>Trong bài học chỉ có tiếng Anh</h3><p>Để bé không bị lẫn, màn hình bài học và trò chơi chỉ ghi tiếng Anh. Nghĩa tiếng Việt của từ, câu và bài nói nằm trong <b>🔒 Cẩm nang</b> (cần mã PIN), ba mẹ xem trước để hiểu bé đang học gì.</p></div>';
    h += '<div class="block"><h3>🎤 Bé thuyết trình (bước 🎤 Speak, cuối mỗi Unit)</h3><div class="parts">' +
      [["1. Listen", "Nghe mẫu", "Máy đọc cả bài, bé nghe và nhìn hình."], ["2. Repeat", "Nói theo", "Máy đọc từng câu rồi dừng, bé nhắc lại khi thấy chữ “Your turn!”."],
       ["3. Say it alone", "Tự nói", "Chữ được ẩn, chỉ còn hình và từ khóa. Bé nhìn hình để nói. Bấm vào tờ giấy để xem gợi ý."], ["4. On stage!", "Lên sân khấu", "Bé tự bấm Next để nói từng câu. Hết bài cả lớp vỗ tay. Có thể tick “Record my voice” để bé nghe lại giọng mình."]]
        .map(function (x) { return '<div class="part"><span class="pl">' + x[0] + "</span><b>" + x[1] + "</b><small>" + x[2] + "</small></div>"; }).join("") +
      '</div><p class="muted" style="margin-top:8px">Gõ tên bé vào ô “My name” một lần, bài nói sẽ tự điền “My name is …”.</p></div>';
    /* 🌟 Ôn tập nói: Unit nào có rev thì bài ôn nằm ở bước Review cuối Unit đó (revBlock) */
    var rvU = P.units.filter(function (u) { return u.rev; });
    if (rvU.length) h += '<div class="block"><h3>🌟 Ôn tập nói (bước 🌟 Review, cuối Unit)</h3><p>Bài ôn nói nằm ngay trong Unit, không phải mở trang khác. Học xong các bước của Unit thì bấm <b>🌟 Review</b>: bé nghe lại từ của tất cả Unit đã học, tập nói và lên sân khấu (On stage), cuối bài có 🏠 Bài tập về nhà.</p><ul>' +
      rvU.map(function (u) { return '<li><a href="#' + u.id + '">' + u.ic + " " + esc(u.n) + ": " + esc(u.en) + "</a> → " + u.rev[1] + " <b>" + esc(u.rev[2]) + "</b></li>"; }).join("") + "</ul></div>";
    if (P.units.some(function (u) { return u.hw; })) h += homework();
    var k = 0, months = Math.ceil(weeks / 4);
    for (var m = 0; m < months; m++) {
      h += '<div class="block month"><h3>Tháng ' + (P.monthStart + m) + "</h3><div class='weeks'>";
      for (var wk = 0; wk < 4 && k < total; wk++) {
        h += '<div class="week"><div class="wk">Tuần ' + (m * 4 + wk + (P.weekStart || 1)) + "</div>";
        for (var s = 0; s < perWeek && k < total; s++, k++) {
          var u = P.units[Math.floor(k / S.length)], part = k % S.length;
          h += '<a class="sess" href="#' + u.id + '"><span class="sn">Buổi ' + (k + 1) + '</span><span class="su"><span aria-hidden="true">' + u.ic + "</span> " + esc(u.n) + ": " + esc(u.en) + '</span><span class="sp">' + "ABC"[part] + " · " + esc(S[part][0]) + "</span></a>";
        }
        h += "</div>";
      }
      h += "</div></div>";
    }
    if (P.next) h += '<div class="block next"><b>' + esc(P.next.text) + '</b> <a class="btn primary" target="_top" href="' + P.next.href + '">' + esc(P.next.label) + "</a></div>";
    return h;
  }

  /* ---------- Tiền tiểu học (Giai đoạn 4): giáo án tích hợp tại nhà 30 phút, mỗi Unit một giáo án ----------
     Unit ghi pre:{ sum:[khoa học, toán, âm và nét chữ] (một dòng trong bảng tổng quan), cu:"học cụ",
       parts:[[giai đoạn, số phút, môn, [ba mẹ / cô làm gì], [bé làm được]]], task:"nhiệm vụ mỗi ngày", en:"từ tiếng Anh lồng vào" }.
     Trang ghi thêm P.preNote (lời dẫn), P.preRules (nguyên tắc vàng), P.preLink (dòng cuối, vd. link tới phần kiến thức cốt lõi). */
  function prePlans() {
    var U = P.units.filter(function (u) { return u.pre; });
    var li = function (a) { return "<ul>" + a.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; };
    return '<div class="block pre" id="giao-an"><h3>📋 Giáo án tích hợp tại nhà (30 phút mỗi buổi)</h3>' + (P.preNote ? "<p>" + P.preNote + "</p>" : "") +
      '<div class="bk-wrap"><table class="bk-tbl"><thead><tr><th>Unit</th><th>🔬 Khoa học</th><th>🔢 Toán</th><th>✏️ Âm và nét chữ</th></tr></thead><tbody>' +
      U.map(function (u) { var m = u.pre.sum; return '<tr><td><a href="#' + u.id + '">' + u.ic + " " + esc(u.n) + "</a></td><td>" + m[0] + "</td><td>" + m[1] + "</td><td>" + m[2] + "</td></tr>"; }).join("") +
      "</tbody></table></div><h4>Giáo án từng Unit</h4>" +
      U.map(function (u) {
        var p = u.pre;
        return '<details class="hw-unit pre-unit"><summary>' + u.ic + " " + esc(u.n) + ": " + esc(u.vi || u.en) + "</summary>" +
          '<p><b>🧺 Học cụ:</b> ' + p.cu + "</p>" +
          '<div class="bk-wrap"><table class="bk-tbl pre-tbl"><thead><tr><th>Giai đoạn</th><th>Môn</th><th>Ba mẹ (cô) làm gì</th><th>Bé làm được</th></tr></thead><tbody>' +
          p.parts.map(function (r) { return "<tr><td>" + r[0] + "<small>" + r[1] + " phút</small></td><td>" + r[2] + "</td><td>" + li(r[3]) + "</td><td>" + li(r[4]) + "</td></tr>"; }).join("") +
          "</tbody></table></div>" +
          (p.task ? "<p><b>📌 Nhiệm vụ mỗi ngày:</b> " + p.task + "</p>" : "") +
          (p.en ? '<p><b>🔤 Từ tiếng Anh lồng vào:</b> <i>' + p.en + '</i> · <a href="#' + u.id + '">mở Unit để bé nghe và chơi</a></p>' : "") + "</details>";
      }).join("") +
      (P.preRules ? "<h4>⭐ Nguyên tắc vàng khi dạy bé tại nhà</h4>" + li(P.preRules) : "") +
      (P.preLink ? '<p class="muted">' + P.preLink + "</p>" : "") + "</div>";
  }

  /* ---------- Giáo án dạy tiếng Anh 30 phút với cô (P.classPlans): TPR, đồ thật, dạy tại lớp hoặc trực tuyến ----------
     Mỗi giáo án: { units:["u7","u8"], t:"tên", goal:"mục tiêu", cu:"học cụ", vocab:[[nhóm, "từ (nghĩa), …"]], say:["mẫu câu"],
       parts:[[giai đoạn, số phút, lĩnh vực, [cô làm gì], [bé phản hồi]]], tips:["mẹo"] }. P.classNote: lời dẫn. */
  function classPlans() {
    var li = function (a) { return "<ul>" + a.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; };
    return '<div class="block pre" id="giao-an-lop"><h3>🎓 Giáo án dạy tiếng Anh với cô (30 phút)</h3>' + (P.classNote ? "<p>" + P.classNote + "</p>" : "") +
      P.classPlans.map(function (c) {
        var us = c.units.map(unitById).filter(Boolean);
        return '<details class="hw-unit pre-unit"><summary>' + us.map(function (u) { return u.ic; }).join("") + " " + esc(c.t) + ' <span class="muted">(' + us.map(function (u) { return esc(u.n); }).join(" + ") + ")</span></summary>" +
          "<p><b>🎯 Mục tiêu:</b> " + c.goal + "</p><p><b>🧺 Học cụ (đồ thật):</b> " + c.cu + "</p>" +
          "<p><b>🔤 Từ vựng trọng tâm:</b></p>" + li(c.vocab.map(function (v) { return "<b>" + v[0] + ":</b> " + v[1]; })) +
          "<p><b>💬 Mẫu câu:</b></p>" + li(c.say) +
          '<div class="bk-wrap"><table class="bk-tbl pre-tbl"><thead><tr><th>Giai đoạn</th><th>Lĩnh vực</th><th>Cô làm gì (TPR, tương tác)</th><th>Bé phản hồi</th></tr></thead><tbody>' +
          c.parts.map(function (r) { return "<tr><td>" + r[0] + "<small>" + r[1] + " phút</small></td><td>" + r[2] + "</td><td>" + li(r[3]) + "</td><td>" + li(r[4]) + "</td></tr>"; }).join("") +
          "</tbody></table></div>" + (c.tips ? "<h4>👧🧒 Dạy hai bé cùng lúc (5 tuổi và 7 tuổi)</h4>" + li(c.tips) : "") +
          '<p class="muted">Ôn lại ở nhà: ' + us.map(function (u) { return '<a href="#' + u.id + '">' + u.ic + " " + esc(u.n) + ": " + esc(u.en) + "</a>"; }).join(" · ") + "</p></details>";
      }).join("") + "</div>";
  }

  /* ---------- bài tập về nhà: kỹ thuật giúp bé nói sõi (ba mẹ làm cùng con) ----------
     Mỗi Unit ghi hw:{e:[bé nói, ba mẹ mở rộng], s:[tình huống, câu bé nói], c:[câu hỏi lựa chọn, bé trả lời], b:[hỏi khi đọc tranh, bé trả lời], x:"từ dùng thêm ở nhà"} */
  var HW_TECH = [
    ["1", "🗣️ Mở rộng câu", "Bé nói một từ, ba mẹ nhắc lại và thêm 1–2 từ thành câu. Không chê bé nói thiếu, không bắt bé nói lại.", "Bé: <i>Dog!</i> → Ba mẹ: <i>Yes! A big dog. The dog is running!</i> Bé nói tiếng Việt “Chó!” cũng được: <i>Yes, a dog! Woof woof!</i>"],
    ["2", "🎁 Tạo tình huống cần nói", "Đừng phục vụ bé quá nhanh. Cố tình thiếu một thứ rồi chờ 5 giây để bé mở lời. Bé chưa nói được thì ba mẹ nói mẫu, chờ bé nhắc lại rồi mới đưa.", "Đưa bát cơm nhưng không đưa thìa: <i>What do you need?</i> → Bé: <i>Spoon, please!</i>"],
    ["3", "✌️ Câu hỏi lựa chọn", "Thay vì hỏi mở (<i>What do you want?</i>), đưa ra 2 lựa chọn: từ bé cần nói đã nằm sẵn trong câu hỏi.", "<i>Banana or apple?</i> → <i>Banana, please!</i>"],
    ["4", "📚 Đọc sách tranh trước khi ngủ", "10 phút, không cần đọc hết chữ. Chỉ vào tranh và hỏi. Trẻ 2–5 tuổi học từ qua tranh nhanh hơn nhiều so với chỉ nghe nói.", "<i>What is it? What is the bear doing? Where is the rabbit? – It's under the tree!</i>"]];
  var HW_MORE = [
    ["🎙️", "Tường thuật", "Ba mẹ “bình luận” việc bé đang làm bằng câu ngắn. Bé không cần trả lời, chỉ cần được nghe đi nghe lại.", "<i>You're washing your hands. Wash, wash! Now they're clean!</i>"],
    ["🍌", "Làm quá và dùng đồ thật", "Nét mặt, động tác thật to; cho bé cầm, ngửi, nếm đồ thật.", "Quả chuối: <i>Peel it! Smell it! Take a big bite! It's soft and sweet. Yummy!</i>"],
    ["🧩", "Nói theo cụm", "Ghép Danh từ + Động từ + Tính từ thay vì dạy từng từ rời.", "<i>a yellow banana · peel the banana · it's soft</i>"]];
  function hwItems(u) {
    var x = u.hw, q = function (t) { return "“<i>" + esc(t) + "</i>”"; };
    return '<ul class="hw-list">' +
      "<li><b>🗣️ Mở rộng câu:</b> Bé: " + q(x.e[0]) + " → Ba mẹ: " + q(x.e[1]) + "</li>" +
      "<li><b>🎁 Tạo tình huống:</b> " + esc(x.s[0]) + " Chờ 5 giây → bé nói: " + q(x.s[1]) + "</li>" +
      "<li><b>✌️ Câu hỏi lựa chọn:</b> " + q(x.c[0]) + " → " + q(x.c[1]) + "</li>" +
      "<li><b>📚 Đọc tranh trước khi ngủ:</b> " + q(x.b[0]) + " → " + q(x.b[1]) + "</li>" +
      (x.x ? "<li><b>🏠 Từ dùng thêm ở nhà (đồ thật):</b> <i>" + esc(x.x) + "</i></li>" : "") + "</ul>";
  }
  function homework() {
    var card = function (pl, t, d, ex) { return '<div class="part"><span class="pl">' + pl + "</span><b>" + t + "</b><small>" + d + '</small><small class="ex">' + ex + "</small></div>"; };
    return '<div class="block hw" id="hw"><h3>🏠 Bài tập về nhà: ba mẹ giúp con nói sõi</h3>' +
      "<p>Bé học với cô 2 buổi một tuần. Nói sõi là nhờ ba mẹ nói cùng con <b>10–15 phút mỗi ngày</b>, chia nhỏ vào giờ ăn, giờ tắm và trước khi ngủ. Ba mẹ không cần giỏi tiếng Anh: dùng đúng câu trong bài, bấm loa trên web để nghe mẫu.</p>" +
      "<h4>4 kỹ thuật vàng</h4><div class=\"parts\">" + HW_TECH.map(function (t) { return card("Kỹ thuật " + t[0], t[1], t[2], t[3]); }).join("") + "</div>" +
      "<h4>Thêm 3 kỹ thuật từ giờ học của cô</h4><div class=\"parts\">" + HW_MORE.map(function (t) { return card(t[0], t[1], t[2], t[3]); }).join("") + "</div>" +
      '<ul class="hw-rules"><li>Cứ 3–5 phút cho bé đứng dậy vận động: chạy đi lấy đồ, nhảy, vỗ tay.</li>' +
      "<li>Khen ngay khi bé mở lời (<i>Good job!</i>). Không sửa lỗi giữa chừng, chỉ nhắc lại câu đúng một lần như kỹ thuật 1.</li>" +
      "<li>Web chỉ để nghe mẫu và chơi 5–10 phút. Phần còn lại là nói chuyện thật với đồ thật.</li></ul>" +
      (P.hwPre ? "<h4>🏠 Bước Home trong từng Unit</h4><p>Bài tập trên web nằm ngay trong Unit, ở bước <b>🏠 Home</b> (sau 🎤 Speak): trò nghe chọn hình, nhìn chọn hình, Yes or no, nối, Memory, 🎤 Say it!, 💬 Talk at home. Mỗi ngày chơi 2–3 trò, 5–10 phút. Bấm <b>🖨️ Worksheet</b> để in phiếu tô chữ, khoanh hình, nối, vẽ.</p>" : "") +
      "<h4>Bài tập theo từng Unit</h4><p class=\"muted\">Mỗi Unit có một ví dụ cho từng kỹ thuật, dùng đúng từ bé đang học.</p>" +
      P.units.filter(function (u) { return u.hw; }).map(function (u) {
        return '<details class="hw-unit"><summary>' + u.ic + " " + esc(u.n) + ": " + esc(u.en) + "</summary>" + hwItems(u) + "</details>";
      }).join("") + "</div>";
  }

  var VI = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
  function enOnly(t) { if (!t) return ""; var x = String(t); if (VI.test(x) && x.indexOf(":") >= 0) x = x.slice(x.indexOf(":") + 1).trim(); return VI.test(x) ? "" : x; }
  /* ---------- unit ----------
     Bé 4–6 tuổi tự dùng: mỗi Unit là một con đường nhiều bước (👂 Nghe → 🗣️ Nói → 🎵 Hát → 🎮 Chơi → 🎤 Thuyết trình).
     Mỗi lần chỉ hiện một bước; vào bước nào máy đọc lời hướng dẫn của bước đó; xong bước được ⭐ (nhớ trên máy). */
  function stepsOf(u) {
    /* Bước Say gộp vào Speak (cô dặn 2026-12-15): Unit có bài thuyết trình thì hội thoại + Picture talk nằm đầu bước Speak;
       Unit chưa có bài thuyết trình thì bước hội thoại mang tên Speak. */
    var s = [{ k: "words", ic: "👂", t: "Listen", say: "Tap a picture and listen!", vi: "Bấm vào hình để nghe" }];
    if (!u.speech) s.push({ k: "talk", ic: "🎤", t: "Speak", say: "Listen and say it!", vi: "Nghe rồi nói theo" });
    if (u.song) s.push({ k: "song", ic: "🎵", t: "Sing", say: "Let's sing and dance!", vi: "Cùng hát và múa" });
    s.push({ k: "games", ic: "🎮", t: "Play", say: "Let's play a game!", vi: "Cùng chơi" });
    if (u.speech) s.push({ k: "speech", ic: "🎤", t: "Speak", say: "Let's make a speech!", vi: "Tập thuyết trình" });
    if (hwId(u)) s.push({ k: "hwk", ic: "🏠", t: "Home", say: "Homework time! Let's play and talk at home.", vi: "Bài tập về nhà" });
    if (u.rev) s.push({ k: "rev", ic: "🌟", t: "Review", say: "Great job! Let's review and talk!", vi: "Ôn tập nói" });
    return s;
  }
  /* thanh các bước, khung mỗi bước, nút ▶ và ⭐ dùng chung: assets/steps.js (KID) */
  var KID = window.KID, STEP = null;
  KID.setup({ store: "lophoc.mg.steps", id: function () { return cur && cur.id; }, say: function (t) { speak(t); },
    stop: function () { spStop(); if (hasSpeech) speechSynthesis.cancel(); },
    talk: function (st) { STEP = st.k; if (st.k === "games" && G) gameIntro(); else speak(st.say); } });
  function markStep(key) { KID.mark(key); }
  function showStep(key, talk) { if (!cur) return; KID.show(key, talk); STEP = KID.cur(); }
  function unitView(u) {
    var i = P.units.indexOf(u), prev = P.units[i - 1], next = P.units[i + 1];
    /* Không đưa nút 🏆 cuối bước (K.next END): cuối trang đã có nút "Unit sau →" ở .u-nav rồi,
       hai nút giống hệt nhau đứng sát nhau dễ khiến bé bấm nhầm qua Unit khác (cô dặn 2026-12-05). */
    STEP = KID.use(stepsOf(u), STEP);
    var h = '<div class="v-head"><span class="v-ic" aria-hidden="true">' + u.ic + '</span><div><span class="v-n">' + esc(u.n) + "</span><h2>" + esc(u.en) + "</h2>" + vi(u.vi) + '</div></div>';
    var rv = enOnly(u.review); if (rv) h += '<p class="review">🔁 Review: ' + esc(rv) + vi("Ôn lại: " + u.review) + "</p>";
    else if (u.review) h += '<p class="review vi-t" lang="vi">🔁 Ôn lại: ' + esc(u.review) + "</p>";
    h += KID.bar();
    var lastG = null;
    h += KID.panel("words", { extra: '<button class="btn all" type="button" data-act="all-words" aria-label="Listen to all">🔊 All</button>', body: u.words.map(function (w, k) {
      var o = W(w), g = w[4] || "", head = "";
      if (g !== lastG) { head = (lastG !== null ? "</div>" : "") + (lastG !== null ? '<div class="grp-gap"></div>' : "") + '<div class="cards">'; lastG = g; }
      return head + '<button class="card" type="button" data-w="' + k + '">' + vis(o, true) + '<span class="en">' + esc(o.en) + "</span>" + vi(o.vi) + '<i class="heard" aria-hidden="true">⭐</i></button>';
    }).join("") + "</div>" });
    if (!u.speech) h += KID.panel("talk", { extra: talkExtra(), body: talkBody(u) });
    h += songBlock(u);
    var gs = gamesOf(u);
    h += KID.panel("games", { body: '<div class="gtabs">' + gs.map(function (g, k) { var m = /^(\S+)\s+(.*)$/.exec(g.name) || [0, "🎮", g.name]; return '<button class="chip gt" type="button" data-g="' + k + '" aria-pressed="' + (k === 0) + '"><span class="e" aria-hidden="true">' + m[1] + "</span><small>" + esc(m[2]) + "</small></button>"; }).join("") + "</div>" +
      '<div class="g-guide" id="gguide" hidden></div>' +
      '<div class="gq"><div class="game" id="game" aria-live="polite"></div><aside class="gside" id="gside" hidden></aside></div>' });
    h += speechBlock(u);
    h += hwBlock(u);
    h += revBlock(u);
    h += '<div class="u-nav">' + (prev ? '<a class="btn" href="#' + prev.id + '">← ' + esc(prev.n) + "</a>" : '<a class="btn" href="#lo-trinh">← Start</a>') +
      (next ? '<a class="btn primary" href="#' + next.id + '">' + esc(next.n) + ": " + esc(next.en) + " →</a>" : (P.next ? '<a class="btn primary" target="_top" href="' + P.next.href + '">' + esc(P.next.label) + " →</a>" : "")) + "</div>";
    return h;
  }
  /* 🌟 Review: Unit nào là chỗ ôn (sau Unit 3, 5, 7…) ghi rev:['r1','🐮','Hello, Animals!'] → bước cuối chứa luôn bài Ôn tập nói đó
     (mau-giao/on-tap-noi.html?embed#r1 trong khung, tự giãn theo chiều cao), phụ huynh học hết trong Unit, không phải sang trang khác. */
  /* 🏠 Home: bài tập về nhà của Unit (homework.js trong mau-giao/on-tap-noi.html, mã #hw-a1…#hw-c10) nằm luôn trong Unit.
     Trang ghi hwPre:'a' (GĐ1) / 'b' / 'c': Unit uN → #hw-<hwPre>N. */
  function hwId(u) { var m = P.hwPre && /^u(\d+)$/.exec(u.id); return m ? "hw-" + P.hwPre + m[1] : ""; }
  function hwBlock(u) {
    var id = hwId(u); if (!id) return "";
    return KID.panel("hwk", { body: '<iframe class="rev-frame" src="on-tap-noi.html?embed#' + id + '" loading="lazy" allow="microphone; autoplay" title="Homework" style="display:block;width:100%;height:900px;border:0;background:transparent"></iframe>' });
  }
  function revBlock(u) {
    if (!u.rev) return "";
    return KID.panel("rev", { body: '<iframe class="rev-frame" src="on-tap-noi.html?embed#' + u.rev[0] + '" loading="lazy" allow="microphone; autoplay" title="' + esc(u.rev[2]) + '" style="display:block;width:100%;height:900px;border:0;background:transparent"></iframe>' });
  }
  (function () { var st = document.createElement("style"); st.textContent = "iframe.rev-frame.rev-full{position:fixed!important;inset:0;width:100vw!important;height:100vh!important;height:100dvh!important;z-index:9999;background:var(--bg,#fff)!important}"; document.head.appendChild(st); })();
  window.addEventListener("message", function (e) {
    var d = e.data; if (!d || !("rvH" in d || "rvStage" in d)) return;
    Array.prototype.forEach.call(document.querySelectorAll(".rev-frame"), function (f) {
      if (f.contentWindow !== e.source) return;
      if ("rvStage" in d) { f.classList.toggle("rev-full", !!d.rvStage); document.documentElement.style.overflow = d.rvStage ? "hidden" : ""; return; }
      f.style.height = Math.max(400, d.rvH + 10) + "px";
    });
  });
  /* 🎨 Picture talk (assets/pictalk.js): một mẫu câu, bé bấm hình của Unit để thay từ. Unit nào có mẫu câu trong mau-giao-pat.js thì hiện. */
  function picTalk(u) {
    if (!window.PicTalk || !window.PICTALK) return "";
    var ws = {}; u.words.forEach(function (w) { ws[w[1]] = 1; });
    var key = Object.keys(window.PICTALK).filter(function (k) { var P = window.PICTALK[k]; return P.length && P.every(function (p) { return p.fills.every(function (f) { return ws[f.w]; }); }); })[0];
    if (!key) return "";
    var o = {}; o[key] = u.words;
    return PicTalk.html({ units: [key], words: o, icon: function (ic) { return ani(ic); } }); /* hình động (cô dặn 2026-12-15) */
  }
  /* ---------- bài hát ----------
     Unit khai báo song:{t, verses:[{ic, cue:[gợi ý EN, gợi ý VI], lines:[câu (có <b>)], vi:"nghĩa"}]}.
     Trong bài chỉ hiện tiếng Anh; nghĩa và gợi ý động tác tiếng Việt nằm ở cẩm nang. */
  function songBlock(u) {
    if (!u.song) return "";
    var s = u.song;
    return KID.panel("song", { cls: "song", id: "song", extra: '<span class="muted">' + esc(s.t) + '</span><button class="btn all" type="button" data-act="all-song" aria-label="Listen to all">🔊 All</button>', body:
      '<div class="verses">' +
      s.verses.map(function (v, k) {
        return '<button class="verse c-' + NOTE_C[k % NOTE_C.length] + '" type="button" data-verse="' + k + '"><span class="v-art" aria-hidden="true">' + v.ic + '</span><span class="v-lines">' +
          v.lines.map(function (l) { return '<span class="v-line">' + l + "</span>"; }).join("") + vi(v.vi) + "</span>" + cueTag(v.cue && v.cue[0]) + "</button>";
      }).join("") + "</div>" });
  }
  /* đọc lần lượt các dòng của bài hát, tô sáng dòng đang đọc */
  function singLines(els) {
    if (!hasSpeech || !els.length) return;
    speechSynthesis.cancel();
    els.forEach(function (el) {
      speak(plain(el.innerHTML), { queue: true, rate: 0.85,
        onstart: function () { $$(".v-line.on,.verse.on").forEach(function (x) { x.classList.remove("on"); }); el.classList.add("on"); el.closest(".verse").classList.add("on"); },
        onend: function () { el.classList.remove("on"); } });
    });
  }
  function vis(o, big) {
    if (o.x && o.x.color) return '<span class="ball" style="--c:' + o.x.color + '" aria-hidden="true"></span>';
    return '<span class="ic" aria-hidden="true">' + ani(o.ic) + "</span>";
  }
  /* Hình động (cô dặn 2026-12-15: bé dễ hiểu hơn): emoji đơn thì dùng bản động Noto Animated Emoji của Google;
     emoji nào chưa có bản động (ảnh lỗi) thì tự quay về emoji tĩnh. Hình SVG / HTML giữ nguyên. */
  function ani(ic) {
    var s = String(ic || "");
    if (!s || /[<&a-z0-9]/i.test(s) || s.length > 16) return s;
    var cp = Array.from(s).map(function (c) { return c.codePointAt(0).toString(16); }).filter(function (x) { return x !== "fe0f"; });
    if (!cp.length || parseInt(cp[0], 16) < 0x2000) return s;
    /* hai emoji ghép (🐶💬): không có bản động, giữ emoji tĩnh */
    if (cp.indexOf("200d") < 0 && cp.filter(function (x) { return !/^(1f3f[b-f]|20e3)$/.test(x); }).length > 1) return s;
    /* Trang nhanh (2026-12-18): hiện emoji tĩnh ngay, LopHocAni đổi sang ảnh động (300–600 KB mỗi hình) khi hình lên màn hình và đủ to */
    return '<span class="ani-e" data-ani="' + cp.join("_") + '">' + s + "</span>";
  }
  /* Bộ đổi emoji tĩnh → ảnh động (dùng chung với preschool.js, ai nạp trước thì dựng; giữ hai bản giống nhau) */
  if (!window.LopHocAni) window.LopHocAni = (function () {
    var BASE = "https://fonts.gstatic.com/s/e/notoemoji/latest/", ok = {}, bad = {}, BIG = 56, PICK = ".sk-wic,.card .ic,.opt .ic,.ani-big";
    function want(el) { var fs = parseFloat(getComputedStyle(el).fontSize) || 0; return fs >= BIG || !!el.closest(PICK); }
    function swap(el, k) { if (!el.isConnected) return; var i = document.createElement("img"); i.className = "ani"; i.alt = el.textContent; i.draggable = false; i.src = BASE + k + "/512.webp"; el.replaceWith(i); }
    function load(k, then) {
      if (ok[k]) return then && then();
      if (bad[k]) return;
      var im = new Image(); im.onload = function () { ok[k] = 1; if (then) then(); }; im.onerror = function () { bad[k] = 1; }; im.src = BASE + k + "/512.webp";
    }
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (!e.isIntersecting) return; var el = e.target; io.unobserve(el); if (want(el)) { var k = el.getAttribute("data-ani"); load(k, function () { swap(el, k); }); } });
    }, { rootMargin: "150px" }) : null;
    var queued = false;
    function scan() { queued = false; if (!io) return; document.querySelectorAll("span.ani-e:not([data-w])").forEach(function (el) { el.setAttribute("data-w", "1"); io.observe(el); }); }
    function later() { if (!queued) { queued = true; (window.requestAnimationFrame || setTimeout)(scan); } }
    var mo = new MutationObserver(later);
    function start() { mo.observe(document.body, { childList: true, subtree: true }); later(); }
    if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
    /* tải sẵn (câu kế tiếp trên sân khấu): nhận chuỗi HTML có span.ani-e */
    function pre(html) { String(html || "").replace(/data-ani="([^"]+)"/g, function (m, k) { load(k); return m; }); }
    return { pre: pre };
  })();

  /* ---------- games ---------- */
  var G = null, cur = null;
  /* 🎨 Picture talk → phần Talk của Unit: bé chọn từ nào (cảm xúc, con vật…) thì câu nói đổi theo từ đó, cả dòng tiếng Việt */
  document.addEventListener("pictalk", function (e) {
    var u = cur; if (!u || !u.talk || !e.detail || !window.PicTalk) return;
    if (!u.talk0) u.talk0 = u.talk.map(function (x) { return x.slice(); });
    /* luôn tính lại từ bài gốc — quy luật ở assets/pictalk.js */
    var s = u.sub = PicTalk.makeSub(u.talk0.map(function (x) { return x[0]; }), e.detail);
    if (!s) return;
    u.talk = u.talk0.map(function (x) { var y = x.slice(), r = PicTalk.subLine(x[0], x[1], s); y[0] = r[0]; y[1] = r[1]; return y; });
    u.talk.forEach(function (x, k) {
      var b = document.querySelector('.bb[data-t="' + k + '"]'); if (!b) return;
      var en = b.querySelector(".en"), v = b.querySelector(".vi-t");
      if (en) en.textContent = x[0]; if (v) v.textContent = x[1];
    });
  });
  /* Mỗi bài có thêm trò "🎁 Mystery box" (assets/mystery.js): hộp quà bí mật, bé nói to tên hình thì hộp mở. */
  function mixGames(list, seed, cap) {
    /* Cô dặn 2026-12-15: mỗi Unit xáo thứ tự trò (bé không nhớ vị trí), tối đa 15 trò; Unit sau trượt cửa sổ 5 trò → có trò mới, vài Unit sau gặp lại trò cũ */
    function rnd(s) { return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
    function sh(a, s) { var r = rnd(s), b = a.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
    seed = Math.abs(seed | 0); var out = list;
    if (list.length > cap) { var all = sh(list, 7), st = (seed * 5) % all.length; out = []; for (var i = 0; i < cap; i++) out.push(all[(st + i) % all.length]); }
    return sh(out, seed * 31 + 11);
  }
  function gamesOf(u) {
    if (!u._gs) {
      u._gs = [];
      u.games.forEach(function (g) {
        u._gs.push(g);
        /* Trò vị trí có tranh cảnh (POS.scene) thì thêm bậc khó "👂 Listen and find": không có hình câu hỏi, không có chữ ở đáp án.
           Máy đọc câu hỏi kèm câu trả lời ("Where is the cat? On the box!"), bé nghe rồi bấm đúng hình (bé chưa biết chữ). */
        if (g.type !== "phrase" || g.listen) return;
        var its = (g.items || []).filter(function (it) { return /class="pos scn"/.test(it.pic) && it.o.every(function (o) { return /class="pos scn"/.test(o[0]); }); });
        if (its.length >= 2) u._gs.push({ type: "phrase", listen: true, name: "👂 Listen and find", items: its });
      });
      if (window.MysteryBox) u._gs.push({ type: "mystery", name: "🎁 Mystery box" });
      /* 🏎️ 🎣 🚂 💂 (assets/word-games.js, bản Mầm non: chỉ nghe và hình, không có chữ) */
      if (window.WordGames) WordGames.list(true).forEach(function (g) { u._gs.push({ type: "wg", kind: g[0], name: g[1] + " " + g[2] }); });
      /* 🌑 🦊 🏠 🐹 🎴 (assets/kid-games.js, thêm 2026-12-10: Mầm non ít trò) */
      if (window.KidGames) KidGames.list([], { words: u.words.map(function (w) { var o = W(w); return [vis(o), o.en]; }) }).forEach(function (g) { u._gs.push({ type: "kg", kind: g[0], name: g[1] + " " + g[2] }); });
      /* 🌻 🕷️ 👾 🏰 🧙 ✨ trò có cảnh (assets/scene-games.js); Mầm non: trò nào cũng nghe rồi bấm hình */
      if (window.SceneGames) SceneGames.list(true, { words: u.words.map(function (w) { var o = W(w); return [vis(o), o.en]; }) }).forEach(function (g) { u._gs.push({ type: "sg", kind: g[0], name: g[1] + " " + g[2] }); });      var sd = 0; String(u.id || u.title || u.name || "").split("").forEach(function (c) { sd = (sd * 31 + c.charCodeAt(0)) % 100003; });
      u._gs = mixGames(u._gs, sd, 15);
    }
    return u._gs;
  }
  var ROUND = { pick: 1, count: 1, scene: 1, basket: 1, phrase: 1, mystery: 1 };
  /* lời hướng dẫn máy đọc khi bé mở trò chơi (bé chưa đọc được chữ) */
  var GI = { pick: "Listen and tap the picture!", count: "Count and tap the number!", scene: "Listen and find it!", basket: "Listen and put it in the basket!",
    match: "Tap an animal. Then tap what it can do!", phrase: "What do you say?", simon: "Stand up! Listen and do it!" };
  function gameIntro() {
    if (!G || G.cfg.type === "mystery" || G.cfg.type === "wg" || G.cfg.type === "sg") return; /* hai loại này tự đọc lời hướng dẫn */ /* Mystery box tự hỏi "What's in the box?" */
    speak(G.cfg.listen ? "Listen and find it!" : GI[G.cfg.type] || "Let's play!");
    if (G.say && ROUND[G.cfg.type]) speak(G.say, { queue: true });
  }
  /* Hướng dẫn chơi (cô dặn 2026-12-15 "trò chơi mầm non nên có hướng dẫn"): dải trên mỗi trò = hình các bước (bé chưa đọc chữ) + câu tiếng Anh
     + nghĩa tiếng Việt khi bật Song ngữ + nút 🔊 nghe lại. Khoá: kiểu trò (GI) hoặc mã trò kg/wg/sg. */
  var HOW = {
    pick: ["👂 👆 ⭐", "Listen and tap the picture!", "Nghe rồi bấm vào hình đúng."],
    count: ["👀 🔢 👆", "Count and tap the number!", "Đếm rồi bấm vào số đúng."],
    scene: ["👂 🔍 👆", "Listen and find it in the picture!", "Nghe rồi tìm trong tranh."],
    basket: ["👂 👆 🧺", "Listen and put it in the basket!", "Nghe rồi bỏ đúng đồ vào giỏ."],
    match: ["👆 🐶 ➜ 👆 🏃", "Tap an animal. Then tap what it can do!", "Bấm một con vật, rồi bấm việc nó làm được."],
    phrase: ["👀 💬 👆", "Look and tap what you say!", "Nhìn tranh rồi bấm câu nên nói."],
    listen: ["👂 🔍 👆", "Listen and find it!", "Nghe rồi tìm hình đúng."],
    simon: ["🧍 👂 🙌", "Stand up! Listen and do it!", "Đứng lên, nghe rồi làm theo."],
    mystery: ["🎁 👂 🗣️", "What's in the box? Say it!", "Đoán xem trong hộp có gì, nói to lên."],
    shadow: ["👂 🌑 👆", "Listen and tap the shadow!", "Nghe rồi bấm vào cái bóng đúng."],
    fox: ["👂 👆 🦊", "Listen and give it to Foxy!", "Nghe rồi đưa đúng đồ cho bạn Cáo."],
    home: ["👂 👆 🐰 🏠", "Listen and tap the stone. Help Bunny hop home!", "Nghe rồi bấm hòn đá đúng để Thỏ nhảy về nhà."],
    peek: ["👂 👀 👆", "Listen. When you see it, tap it fast!", "Nghe, thấy hình đúng hiện lên thì bấm thật nhanh."],
    pairs: ["👆 👆 🎴🎴", "Find two pictures that are the same!", "Lật thẻ, tìm hai hình giống nhau."],
    memory: ["👆 👆 🎴🎴", "Find two pictures that are the same!", "Lật thẻ, tìm hai hình giống nhau."],
    race: ["👂 👆 🏎️", "Listen and tap the picture. Win the race!", "Nghe rồi bấm hình đúng để xe về đích."],
    fish: ["👂 👆 🎣", "Listen and catch the right fish!", "Nghe rồi câu con cá có hình đúng."],
    train: ["👂 👆 👆 🚂", "Listen. Tap the pictures in order!", "Nghe rồi bấm các hình theo đúng thứ tự."],
    guard: ["👂 👀 👍 👎", "Is it the same? Tap yes or no!", "Nghe và nhìn: giống thì bấm có, khác thì bấm không."],
    sun: ["👂 👆 🌻", "Listen and tap the picture. Grow a sunflower!", "Nghe rồi bấm hình đúng để hoa lớn lên."],
    spider: ["👂 👆 🕷️", "Listen and tap the picture. Help the spider climb!", "Nghe rồi bấm hình đúng để nhện leo lên."],
    monster: ["👂 👆 👾", "Listen and feed the monster the right picture!", "Nghe rồi cho quái vật ăn đúng hình."],
    castle: ["👂 👆 🏰", "Listen and tap the picture. Build the castle!", "Nghe rồi bấm hình đúng để xây lâu đài."],
    witch: ["👂 👆 🧪", "Listen and tap the picture. Drop it in the pot!", "Nghe rồi bấm hình đúng để thả vào nồi."],
    wand: ["👂 👆 ✨", "Listen and tap the picture. Abracadabra!", "Nghe rồi bấm hình đúng, phép thuật hiện ra."]
  };
  function howOf(cfg) { return HOW[cfg.kind] || HOW[cfg.listen ? "listen" : cfg.type] || null; }
  function guide(cfg) {
    var el = $("#gguide"); if (!el) return; var h = howOf(cfg);
    el.hidden = !h; if (!h) return;
    el.innerHTML = '<button class="gg-say" type="button" data-act="g-guide" aria-label="Listen to how to play">🔊</button>' +
      '<span class="gg-steps" aria-hidden="true">' + h[0] + '</span><span class="gg-txt"><b class="en">How to play: </b><span class="en">' + esc(h[1]) + "</span>" + vi(h[2]) + "</span>";
  }
  function startGame(k) {
    $$(".gtabs .chip").forEach(function (c) { c.setAttribute("aria-pressed", +c.getAttribute("data-g") === k); });
    var cfg = gamesOf(cur)[k];
    G = { cfg: cfg, k: k, i: 0, ok: 0, miss: false, res: [] };
    if (window.MysteryBox) MysteryBox.stop();
    if (window.WordGames) WordGames.stop();
    if (window.KidGames) KidGames.stop();
    if (window.SceneGames) SceneGames.stop();
    var box = $("#game");
    guide(cfg);
    side();
    if (cfg.type === "kg") return KidGames.start(cfg.kind, box, { words: cur.words.map(function (w) { var o = W(w); return [vis(o), o.en]; }),
      icon: function (h) { return h; }, speak: speak, esc: esc, shuffle: shuffle, KID: KID, chime: chime, SPK: SPK,
      onEnd: function (st) { if (st === 3) confetti(); markStep("games"); } });
    if (cfg.type === "sg") return SceneGames.start(cfg.kind, box, { young: true, words: cur.words.map(function (w) { var o = W(w); return [vis(o), o.en]; }),
      icon: function (h) { return h; }, speak: speak, esc: esc, shuffle: shuffle, KID: KID, chime: chime,
      onEnd: function (st) { if (st === 3) confetti(); markStep("games"); } });
    if (cfg.type === "wg") return WordGames.start(cfg.kind, box, { young: true, words: cur.words.map(function (w) { var o = W(w); return [vis(o), o.en]; }),
      icon: function (h) { return h; }, speak: speak, esc: esc, viT: function (t) { return vi(t); }, shuffle: shuffle, KID: KID, chime: chime, SPK: SPK,
      onEnd: function (st) { if (st === 3) confetti(); markStep("games"); } });
    if (cfg.type === "mystery") { G.order = pickN(cur.words.map(function (_, j) { return j; }), 8); return mystery(box); }
    if (cfg.type === "simon") return simon(box, cfg);
    if (cfg.type === "match") return match(box, cfg);
    if (cfg.type === "scene") { G.order = shuffle(idx(cfg)); return scene(box); }
    if (cfg.type === "basket") { G.order = shuffle(idx(cfg)); G.left = idx(cfg).slice(); return basket(box); }
    if (cfg.type === "count") { G.order = pickN([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(function (n) { return n <= (cfg.max || 10); }), cfg.rounds || 6); return count(box); }
    if (cfg.type === "phrase") { G.order = shuffle(cfg.items.map(function (_, j) { return j; })); return phrase(box); }
    G.order = pickN(idx(cfg), Math.min(cfg.rounds || 6, idx(cfg).length)); pick(box);
  }
  function idx(cfg) { return cfg.only || cur.words.map(function (_, j) { return j; }); }
  function fill(t, o) { return t.replace("{w}", o.en).replace("{s}", o.x && o.x.sound || "").replace("{a}", /^[aeiou]/i.test(o.en) ? "an" : "a"); }
  function top() { setTimeout(side, 0); return '<div class="g-top"><span class="stars">' + "⭐".repeat(G.ok) + "</span></div>"; }
  /* nút ‹ › dưới mỗi câu: bé bấm Tiếp để xem câu sau dù chưa trả lời (không tính sai), bấm ‹ để xem lại câu trước.
     Giống nút ‹ › bé quen dùng ở thanh chuyển bài (assets/kidnav.js). Chỉ dùng cho trò có G.order (pick/count/scene/basket/phrase). */
  function navRow() {
    return '<div class="g-nav"><button class="gn-arw' + (G.i ? "" : " hide") + '" type="button" data-act="g-prev" aria-label="Back">‹</button>' +
      '<button class="gn-arw" type="button" data-act="g-next" aria-label="Next">›</button></div>';
  }
  /* Khung điểm bên phải: mỗi câu một ô, xanh = đúng ngay lần đầu, đỏ = có chọn sai. */
  function wrongs() { return G.order.filter(function (_, i) { return G.res[i] === false; }); }
  function side() {
    var box = $("#gside"), gq = $(".gq"); if (!box || !gq) return;
    var on = !!(G && ROUND[G.cfg.type] && G.order);
    box.hidden = !on; gq.classList.toggle("has-side", on); if (!on) return;
    /* mỗi câu một ô: ⭐ = đúng ngay, 🔁 = câu cần làm lại (màu cam nhẹ, không báo đỏ) */
    box.innerHTML = '<div class="gs-dots">' + G.order.map(function (_, i) { var r = G.res[i]; return '<span class="gs-dot' + (i === G.i ? " cur" : "") + (r === true ? " r" : r === false ? " w" : "") + '" aria-hidden="true">' + (r === true ? "⭐" : r === false ? "🔁" : "") + "</span>"; }).join("") + "</div>" +
      '<button class="btn" type="button" data-act="replay" aria-label="Play again">↺ Again</button>' +
      '<button class="btn" type="button" data-act="g-wrong" aria-label="Try the missed ones again"' + (wrongs().length ? "" : " disabled") + ">🔁 Try again</button>";
  }
  function mark(ok) { if (G.res[G.i] === undefined) G.res[G.i] = ok; side(); }
  function fb(ok, text) {
    var box = $("#game"); $$(".feedback", box).forEach(function (f) { f.remove(); });
    box.insertAdjacentHTML("beforeend", ok ? '<div class="feedback good"><b>✅ Yes!</b> <span class="en">' + esc(text || "") + "</span></div>"
      : '<div class="feedback bad"><b>🤔 Try again!</b></div>');
  }
  function renderRound() { var box = $("#game"), t = G.cfg.type; ({ pick: pick, count: count, scene: scene, basket: basket, phrase: phrase, mystery: mystery })[t](box); if (box) box.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
  function retryWrong() {
    var w = wrongs(); if (!w.length) return;
    G = { cfg: G.cfg, k: G.k, i: 0, ok: 0, miss: false, res: [], order: shuffle(w), heard: true };
    if (G.cfg.type === "basket") G.left = idx(G.cfg).slice();
    renderRound();
  }
  function done(box) {
    /* luật sao: KID.score trong assets/steps.js (đúng hết 3 sao, sai quá 70% 1 sao kèm lời động viên).
       Câu bé bấm Tiếp bỏ qua (chưa trả lời, G.res[i] undefined) không tính vào tổng, không tính sai. */
    var answered = G.order ? G.order.map(function (_, i) { return i; }).filter(function (i) { return G.res[i] !== undefined; }) : null;
    var w = G.order ? wrongs().length : 0, n = answered ? answered.length : G.ok;
    var ok = answered ? answered.filter(function (i) { return G.res[i] === true; }).length : G.ok;
    var S = KID.score({ ok: ok, n: n, res: answered ? answered.map(function (i) { return G.res[i] === true; }) : null });
    box.innerHTML = '<div class="done"><div class="big">' + (S.stars === 1 ? "💪" : "🎉") + "</div>" + S.html +
      '<div class="row-tools center">' + (w ? '<button class="btn primary big" type="button" data-act="g-wrong" aria-label="Try the missed ones again">🔁 Try again</button>' : "") +
      '<button class="btn big' + (w ? "" : " primary") + '" type="button" data-act="replay" aria-label="Play again">↺ Again</button></div></div>';
    side(); chime(true); speak(S.say + (w && S.stars > 1 ? " Let's try the missed ones!" : "")); if (S.stars === 3) confetti(); markStep("games");
  }
  /* 🎁 Mystery box: mỗi lượt một hộp quà, hình ló lên một nửa, bé nói to tên hình thì hộp mở (assets/mystery.js) */
  function mystery(box) {
    G.i = 0; G.ok = 0; G.res = [];
    MysteryBox.start(box, {
      items: G.order.map(function (j) { var w = cur.words[j], o = W(w); return { pic: vis(o, true), word: o.en, say: w[1].replace(/ \/ /g, ", ") }; }),
      speak: speak, chime: chime, confetti: confetti,
      head: function (i) { G.i = i; return top(); },
      onResult: function (i, ok) { G.res[i] = ok; if (ok) G.ok++; side(); },
      onEnd: function () { G.i = G.order.length; done($("#game")); }
    });
  }
  /* pick: nghe rồi chọn 1 trong 3 hình */
  function pick(box) {
    if (G.i >= G.order.length) return done(box);
    var cfg = G.cfg, k = G.order[G.i], o = W(cur.words[k]);
    var pool = idx(cfg).filter(function (j) { return j !== k; });
    var opts = shuffle([k].concat(pickN(pool, (cfg.options || 3) - 1)));
    var say = fill(cfg.prompt || "{w}", o);
    G.ans = k; G.miss = false; G.say = say;
    box.innerHTML = top() + '<div class="g-ask"><button class="btn primary big" type="button" data-act="hear">🔊 Listen</button>' + (cfg.showText ? '<span class="ask-t">' + esc(say) + "</span>" : "") + "</div>" +
      '<div class="g-opts n' + opts.length + '">' + opts.map(function (j) { var w = W(cur.words[j]); return '<button class="opt" type="button" data-j="' + j + '" aria-label="' + esc(w.en) + '">' + vis(w) + "</button>"; }).join("") + "</div>" + navRow();
  }
  function answerPick(btn) {
    var j = +btn.getAttribute("data-j"), o = W(cur.words[G.ans]);
    if (j === G.ans) {
      if (!G.miss) G.ok++; mark(true); btn.classList.add("right"); burst(btn); $$(".opt").forEach(function (b) { b.disabled = true; });
      var said = G.cfg.after ? fill(G.cfg.after, o) : o.en + "!"; praise(said); fb(true, said);
      setTimeout(function () { G.i++; pick($("#game")); }, 1900);
    } else { G.miss = true; mark(false); fb(false); oops(btn); }
  }
  /* count: đếm hình, chọn số */
  var NUM = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  /* Trò đếm: hỏi đủ câu "How many seeds?" (cô dặn 2026-12-15: đừng hỏi ngắn "How many?"), trả lời "Four seeds!".
     Tên số nhiều theo hình; trang có thể ghi items:[['🌰','seeds'], …] để tự đặt tên. */
  var PLURAL = { "🌰": "seeds", "🌱": "sprouts", "🍃": "leaves", "🌻": "sunflowers", "💧": "drops of water", "🐞": "ladybugs", "🍎": "apples", "🍌": "bananas", "🍪": "cookies",
    "🎈": "balloons", "🐟": "fish", "🍬": "candies", "🕷️": "spiders", "⭐": "stars", "🍭": "lollipops", "🍰": "cakes", "⚽": "balls", "🎲": "dice", "🧸": "teddy bears", "🧩": "puzzle pieces",
    "❤️": "hearts", "🔺": "triangles", "🔷": "diamonds", "🟢": "circles", "👶": "babies", "👧": "girls", "👦": "boys", "👵": "grandmas", "🕸️": "webs", "🎭": "masks", "⚡": "lightning bolts",
    "🦸": "superheroes", "🖍️": "crayons", "📖": "books", "🎒": "backpacks", "✏️": "pencils", "🧒": "kids", "🦷": "teeth", "🥚": "eggs", "🛁": "bathtubs", "⏰": "clocks", "🧦": "socks",
    "👟": "shoes", "👒": "hats", "☂️": "umbrellas", "👕": "T-shirts" };
  function cntItem(x) { return Array.isArray(x) ? { ic: x[0], pl: x[1] } : { ic: x, pl: PLURAL[x] || "" }; }
  function count(box) {
    if (G.i >= G.order.length) return done(box);
    var n = G.order[G.i], ci = cntItem(G.cfg.items[G.i % G.cfg.items.length]), item = ci.ic, q = "How many" + (ci.pl ? " " + ci.pl : "") + "?";
    G.pl = ci.pl;
    var others = pickN([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(function (x) { return x !== n && x <= (G.cfg.max || 10) && Math.abs(x - n) <= 3; }), 2);
    var opts = shuffle([n].concat(others)); G.ans = n; G.miss = false; G.say = q;
    box.innerHTML = top() + '<div class="g-ask"><button class="btn primary big" type="button" data-act="hear">🔊 ' + q + '</button></div>' +
      '<div class="tray-items" aria-label="' + n + '">' + new Array(n + 1).join('<span aria-hidden="true">' + item + "</span>") + "</div>" +
      '<div class="g-opts n3">' + opts.map(function (x) { return '<button class="opt num" type="button" data-n="' + x + '">' + x + "<small>" + NUM[x] + "</small></button>"; }).join("") + "</div>" + navRow();
  }
  /* simon: cô bấm, máy đọc lệnh, bé làm theo */
  function simon(box, cfg) {
    G.order = shuffle(cfg.cmds.map(function (_, j) { return j; })); G.i = -1;
    box.innerHTML = ''+
      '<div class="simon"><div class="cmd" id="cmd"><span class="big" aria-hidden="true">👂</span><span class="ct">Are you ready?</span></div>' +
      '<div class="row"><button class="btn primary big" type="button" data-act="cmd">🎲 Next</button><button class="btn" type="button" data-act="cmd-again">🔊 Again</button>' +
      '<label class="ss"><input type="checkbox" id="simonSays"> ' + esc(cfg.says || "Simon says") + '</label></div></div>';
  }
  function nextCmd(again) {
    var cfg = G.cfg; if (!again) { G.i = (G.i + 1) % G.order.length; G.simon = $("#simonSays") && $("#simonSays").checked ? Math.random() < 0.65 : true; }
    var c = cfg.cmds[G.order[G.i]], say = (G.simon && $("#simonSays").checked ? (cfg.says || "Simon says") + ", " : "") + c[1];
    $("#cmd").innerHTML = '<span class="big" aria-hidden="true">' + c[0] + '</span><span class="ct">' + esc(say) + "</span>";
    speak(say, { rate: 0.85 });
  }
  /* scene: tìm con vật trong bức tranh */
  var SPOTS = [[12, 22], [36, 14], [62, 24], [84, 16], [20, 58], [48, 50], [74, 60], [30, 82], [58, 80], [86, 84], [8, 84], [92, 44]];
  function scene(box) {
    if (G.i >= G.order.length) return done(box);
    var cfg = G.cfg, k = G.order[G.i], o = W(cur.words[k]); G.ans = k; G.miss = false; G.say = fill(cfg.prompt, o);
    var all = idx(cfg), spots = shuffle(SPOTS);
    box.innerHTML = top() + '<div class="g-ask"><button class="btn primary big" type="button" data-act="hear">🔊 ' + esc(G.say) + "</button></div>" +
      '<div class="scene ' + (cfg.bg || "") + '">' + (cfg.deco || []).map(function (d) { return '<span class="deco" style="left:' + d[1] + "%;top:" + d[2] + '%" aria-hidden="true">' + d[0] + "</span>"; }).join("") +
      all.map(function (j, n) { var w = W(cur.words[j]), s = spots[n % spots.length]; return '<button class="spot" type="button" data-j="' + j + '" style="left:' + s[0] + "%;top:" + s[1] + '%" aria-label="' + esc(w.en) + '">' + w.ic + "</button>"; }).join("") + "</div>" + navRow();
  }
  /* basket: bỏ đồ vào giỏ */
  function basket(box) {
    if (G.i >= G.order.length) return done(box);
    var cfg = G.cfg, k = G.order[G.i], o = W(cur.words[k]); G.ans = k; G.miss = false; G.say = fill(cfg.prompt, o);
    box.innerHTML = top() + '<div class="g-ask"><button class="btn primary big" type="button" data-act="hear">🔊 Listen</button></div>' +
      '<div class="room"><div class="floor">' + G.left.map(function (j) { var w = W(cur.words[j]); return '<button class="opt" type="button" data-j="' + j + '" aria-label="' + esc(w.en) + '">' + vis(w) + "</button>"; }).join("") +
      '</div><div class="bin" aria-label="Basket"><span class="bin-ic" aria-hidden="true">' + (cfg.bin || "🧺") + '</span><div class="in">' + G.order.slice(0, G.i).map(function (j) { return '<span aria-hidden="true">' + cur.words[j][0] + "</span>"; }).join("") + "</div></div></div>" + navRow();
  }
  /* match: nối con vật với việc nó làm được */
  function match(box, cfg) {
    G.pairs = cfg.pairs; G.sel = null; G.done = 0; G.ok = 0; G.miss = false;
    var L = shuffle(cfg.pairs.map(function (_, j) { return j; })), R = shuffle(L);
    box.innerHTML = '<div class="match"><div class="col">' +
      L.map(function (j) { var p = cfg.pairs[j]; return '<button class="mi" type="button" data-l="' + j + '"><span class="ic" aria-hidden="true">' + p[0] + "</span>" + esc(p[1]) + "</button>"; }).join("") +
      '</div><div class="col">' + R.map(function (j) { var p = cfg.pairs[j]; return '<button class="mi" type="button" data-r="' + j + '"><span class="ic" aria-hidden="true">' + p[2] + "</span>" + esc(p[3]) + "</button>"; }).join("") + "</div></div>";
  }
  /* phrase: tình huống, chọn câu nói đúng */
  function phrase(box) {
    if (G.i >= G.order.length) return done(box);
    var it = G.cfg.items[G.order[G.i]]; G.ans = it.a; G.miss = false; G.say = it.say || it.en || "";
    var opts = shuffle(it.o.map(function (_, j) { return j; }));
    if (G.cfg.listen) {
      /* bậc nghe: chỉ có loa và các hình; máy tự đọc câu hỏi kèm câu trả lời */
      G.say = (it.say || it.en || "") + " " + it.o[it.a][1];
      box.innerHTML = top() + '<div class="situ lis"><button class="btn primary big-ear" type="button" data-act="hear" aria-label="Listen again">🔊</button><span class="sv">' + esc(it.say || it.en || "") + "</span></div>" +
        '<div class="phr lis">' + opts.map(function (j) { return '<button class="opt ph lis" type="button" data-p="' + j + '" aria-label="' + esc(it.o[j][1]) + '"><span class="ic" aria-hidden="true">' + it.o[j][0] + "</span></button>"; }).join("") + "</div>" + navRow();
      if (G.heard) speak(G.say); G.heard = true;
      return;
    }
    /* dãy hình dài (quy luật, phép cộng trừ) thu nhỏ để nằm trên một dòng */
    var n = /<svg/.test(it.pic) ? 1 : Array.from(String(it.pic).replace(/<img[^>]*>/g, "x").replace(/[\s️‍]/g, "")).length; /* tranh cảnh vị trí (POS.scene) là một hình */
    box.innerHTML = top() + '<div class="situ"><span class="big' + (n > 8 ? " xl" : n > 3 ? " lg" : "") + '" aria-hidden="true">' + it.pic + '</span><span class="sv">' + esc(it.en || "") + "</span>" + (it.say ? '<span class="sv said">“' + esc(it.say) + "”</span>" : "") + '<button class="btn primary" type="button" data-act="hear">🔊 Listen</button></div>' +
      '<div class="phr">' + opts.map(function (j) { return '<button class="opt ph" type="button" data-p="' + j + '"><span class="ic" aria-hidden="true">' + it.o[j][0] + "</span>" + esc(it.o[j][1]) + "</button>"; }).join("") + "</div>" + navRow();
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    var a = t.closest("[data-act]");
    if (a) {
      var act = a.getAttribute("data-act");
      if (act === "hear") speak(G.say);
      if (act === "g-guide") { var hw = G && howOf(G.cfg); if (hw) speak(hw[1]); return; }
      if (act === "replay") { startGame(G ? G.k : 0); gameIntro(); }
      if (act === "g-wrong") retryWrong();
      if (act === "cmd") nextCmd(false);
      if (act === "cmd-again" && G.i >= 0) nextCmd(true);
      if (act === "g-prev" && G.i > 0) { G.i--; renderRound(); }
      if (act === "g-next") { G.i++; renderRound(); }
      if (act === "all-words") { if (hasSpeech) speechSynthesis.cancel(); var cards = $$(".card"); cur.words.forEach(function (w, k) { speak(w[1].replace(/ \/ /g, ", "), { queue: true, onstart: function () { cards.forEach(function (c) { c.classList.remove("on"); }); cards[k].classList.add("on"); }, onend: function () { cards[k].classList.remove("on"); } }); }); }
      if (act === "all-song") singLines($$(".verses .v-line"));
      if (act === "all-talk") { if (hasSpeech) speechSynthesis.cancel(); var bs = $$(".bub"); cur.talk.forEach(function (x, k) { speak(x[0], { queue: true, voice: x[2] || 0, onstart: function () { bs.forEach(function (c) { c.classList.remove("on"); }); bs[k].classList.add("on"); }, onend: function () { bs[k].classList.remove("on"); } }); }); }
      return;
    }
    var gt = t.closest(".gtabs .chip"); if (gt) { startGame(+gt.getAttribute("data-g")); gameIntro(); return; }
    if (t.closest("[data-step-go],a.go-next,[data-ksay]")) return; /* nút bước: assets/steps.js */
    var vs = t.closest(".verse"); if (vs) { singLines($$(".v-line", vs)); return; }
    var card = t.closest(".card");
    if (card) {
      card.classList.add("heard");
      if (!$$(".card:not(.heard)").length && !KID.done().words) { markStep("words"); setTimeout(function () { burst(card); chime(true); }, 700); }
      var w = cur.words[+card.getAttribute("data-w")]; card.classList.add("on", "zoom"); speak(w[1].replace(/ \/ /g, ", "), { onend: function () { card.classList.remove("on"); } }); setTimeout(function () { card.classList.remove("zoom"); }, 450); return; }
    var bb = t.closest(".bb"); if (bb) { var x = cur.talk[+bb.getAttribute("data-t")]; speak(x[0], { voice: x[2] || 0 }); return; }
    if (!G) return;
    var type = G.cfg.type;
    var opt = t.closest(".opt");
    if (opt && !opt.disabled && type === "pick") return answerPick(opt);
    if (opt && type === "count") {
      if (+opt.getAttribute("data-n") === G.ans) { if (!G.miss) G.ok++; mark(true); opt.classList.add("right"); burst(opt); $$(".opt").forEach(function (b) { b.disabled = true; }); var an = NUM[G.ans].charAt(0).toUpperCase() + NUM[G.ans].slice(1) + (G.pl ? " " + (G.ans === 1 ? "" : G.pl) : ""); praise(G.pl && G.ans !== 1 ? an + "!" : NUM[G.ans] + "!"); fb(true, G.ans + " – " + (G.pl && G.ans !== 1 ? an : NUM[G.ans]) + "!"); setTimeout(function () { G.i++; count($("#game")); }, 1900); }
      else { G.miss = true; mark(false); fb(false); oops(opt); }
      return;
    }
    if (opt && type === "basket" && !opt.disabled) {
      if (+opt.getAttribute("data-j") === G.ans) {
        if (!G.miss) G.ok++; mark(true); opt.disabled = true; opt.classList.add("fly"); burst(opt);
        G.left = G.left.filter(function (j) { return j !== G.ans; });
        var bs = G.cfg.after ? fill(G.cfg.after, W(cur.words[G.ans])) : W(cur.words[G.ans]).en + "!";
        praise(G.cfg.after ? bs : ""); fb(true, bs);
        setTimeout(function () { G.i++; basket($("#game")); }, 1700);
      } else { G.miss = true; mark(false); fb(false); oops(opt); }
      return;
    }
    if (opt && type === "phrase" && !opt.disabled) {
      var it = G.cfg.items[G.order[G.i]], p = +opt.getAttribute("data-p");
      speak(it.o[p][1]);
      if (p === G.ans) { if (!G.miss) G.ok++; mark(true); opt.classList.add("right"); burst(opt); $$(".opt").forEach(function (b) { b.disabled = true; }); fb(true, it.o[p][1]); setTimeout(function () { chime(true); }, 600); setTimeout(function () { G.i++; phrase($("#game")); }, 2400); }
      else { G.miss = true; mark(false); setTimeout(function () { fb(false); oops(opt); }, 900); }
      return;
    }
    var sp = t.closest(".spot");
    if (sp && type === "scene" && !sp.disabled) {
      if (+sp.getAttribute("data-j") === G.ans) { if (!G.miss) G.ok++; mark(true); sp.classList.add("found"); burst(sp); $$(".spot").forEach(function (b) { b.disabled = true; }); var ss = G.cfg.after ? fill(G.cfg.after, W(cur.words[G.ans])) : W(cur.words[G.ans]).en + "!"; praise(ss); fb(true, ss); setTimeout(function () { G.i++; scene($("#game")); }, 1900); }
      else { G.miss = true; mark(false); fb(false); oops(sp); }
      return;
    }
    var mi = t.closest(".mi");
    if (mi && type === "match" && !mi.disabled) {
      if (mi.hasAttribute("data-l")) { $$(".mi[data-l]").forEach(function (b) { b.classList.remove("sel"); }); mi.classList.add("sel"); G.sel = +mi.getAttribute("data-l"); speak(G.pairs[G.sel][1]); return; }
      if (G.sel === null) { speak(G.pairs[+mi.getAttribute("data-r")][3]); return; }
      var r = +mi.getAttribute("data-r");
      if (r === G.sel) {
        var l = $('.mi[data-l="' + r + '"]'); l.classList.remove("sel"); l.classList.add("paired"); mi.classList.add("paired"); KID.pairColor(l, mi); l.disabled = mi.disabled = true;
        burst(mi); praise(G.pairs[r][4]); G.sel = null; G.done++;
        if (G.done === G.pairs.length) setTimeout(function () { G.ok = G.pairs.length; done($("#game")); }, 1900);
      } else oops(mi);
    }
  });

  /* ---------- speech: bé tập thuyết trình ----------
     Mỗi Unit khai báo speech:{t, intro:[en,vi], lines:[[hình, câu (có <b>), nghĩa]], end:[en,vi]}.
     4 bước: Nghe mẫu → Nói theo (máy đọc, dừng chờ bé nói) → Tự nói (ẩn chữ, chỉ còn hình và từ khóa) → Lên sân khấu. */
  var NOTE_C = ["yellow", "blue", "pink", "green", "orange", "lilac"];
  var SP = { run: null, timers: [], st: null, rec: null, chunks: [], url: null, stream: null, lvl: 3 };
  var canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  /* tuổi bé: ô 🎂 cạnh ô tên; câu "I'm six years old" trong bài nói tự đổi theo tuổi đã chọn */
  var AGE_EN = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  var AGE_VI = ["", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười", "mười một", "mười hai"];
  function kidAge() { try { return +(localStorage.getItem("lophoc-kid-age") || 0); } catch (e) { return 0; } }
  function setKidAge(v) { try { localStorage.setItem("lophoc-kid-age", v || ""); } catch (e) {} }
  var AGE_RE = new RegExp("(I'm |I am )(<b>)?(" + AGE_EN.slice(1).join("|") + ")(</b>)?( years? old|(?=[.!,]))", "g");
  var AGE_VRE = new RegExp("(" + AGE_VI.slice(1).reverse().join("|") + ") tuổi", "g");
  function ageFill(h) { var a = kidAge(); return a ? String(h).replace(AGE_RE, function (m, p, b1, w, b2, y) { return p + (b1 || "") + AGE_EN[a] + (b2 || "") + (y || ""); }) : h; }
  function ageVi(h, en) { var a = kidAge(); return a && AGE_RE.test(en) ? (AGE_RE.lastIndex = 0, String(h).replace(AGE_VRE, AGE_VI[a] + " tuổi")) : (AGE_RE.lastIndex = 0, h); }
  function ageHit(h) { AGE_RE.lastIndex = 0; var r = AGE_RE.test(String(h || "")); AGE_RE.lastIndex = 0; return r; }
  function ageSel(id) { var a = kidAge(), o = '<option value="">?</option>'; for (var i = 3; i <= 12; i++) o += "<option" + (i === a ? " selected" : "") + ">" + i + "</option>"; return '<label>🎂 Age: <select id="' + id + '">' + o + "</select></label>"; }
  function kidName() { try { return (localStorage.getItem("lophoc-kid-name") || "").trim(); } catch (e) { return ""; } }
  function setKidName(v) { try { localStorage.setItem("lophoc-kid-name", v); } catch (e) {} }
  var plain = function (h) { return String(h).replace(/<br>/g, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); };
  /* Một Unit có thể có nhiều bài nói: speech (bài chính) + speeches:[...] (bài thêm).
     Bài thêm có thể tự viết câu chào hello:[en có {name}, vi, gợi ý EN, gợi ý VI] và câu kết bye:[en, vi, gợi ý EN, gợi ý VI];
     mỗi dòng lines có thể thêm gợi ý biểu cảm: [hình, câu, nghĩa, "😄 Big smile!", "Cười thật tươi"].
     Gợi ý EN hiện trên thẻ, gợi ý VI chỉ ở cẩm nang. */
  /* Bài nói thêm tự dựng từ mẫu câu Picture talk (cô dặn 2026-12-05: mỗi Unit ít nhất 7 bài nói để bé lặp lại từ mới):
     mỗi mẫu câu chia 4–5 hình một bài; mỗi từ có trong từ 2 mẫu câu trở lên thì thêm một bài "nói về một từ". */
  function ptKey(u) {
    if (!window.PICTALK) return null;
    var ws = {}; u.words.forEach(function (w) { ws[w[1]] = 1; });
    return Object.keys(window.PICTALK).filter(function (k) { var P = window.PICTALK[k]; return P.length && P.every(function (p) { return p.fills.every(function (f) { return ws[f.w]; }); }); })[0] || null;
  }
  function ptSpeeches(u) {
    if (u._pts) return u._pts;
    var key = ptKey(u), ic = {}; u.words.forEach(function (w) { if (!ic[w[1]]) ic[w[1]] = w[0]; });
    return (u._pts = key && window.PicTalk && PicTalk.speeches ? PicTalk.speeches(key, function (w) { return ic[w] || u.ic; }) : []);
  }
  /* Độ khó một bài nói (cô dặn 2026-12-05: xếp bài theo độ khó tăng dần, trái sang phải, trên xuống dưới):
     số chữ trung bình mỗi câu + số câu/3 + câu phủ định/câu hỏi cộng thêm 0,5 mỗi câu */
  function diffOf(texts) {
    var ws = 0, extra = 0;
    texts.forEach(function (h) { var t = String(h || "").replace(/<[^>]+>/g, " "); ws += (t.match(/[A-Za-z']+/g) || []).length; if (/n't\b|\bnot\b|\?/i.test(t)) extra += 0.5; });
    return texts.length ? ws / texts.length + texts.length / 3 + extra : 0;
  }
  function spList(u) {
    if (u._spl) return u._spl;
    var L = (u.speech ? [u.speech] : []).concat(u.speeches || []); if (window.LopHocBaMe) LopHocBaMe.mark(L);
    L = L.length && u.auto !== 0 && L.length < 7 ? L.concat(ptSpeeches(u).slice(0, Math.max(6, 12 - L.length))) : L;
    var sc = L.map(function (s, k) { return [diffOf(s.lines.map(function (l) { return l[1]; })), k]; });
    sc.sort(function (x, y) { return x[0] - y[0] || x[1] - y[1]; });
    return (u._spl = sc.map(function (x) { return L[x[1]]; }));
  }
  function spCur(u) { var L = spList(u); return L[Math.min(SP.k || 0, L.length - 1)]; }
  /* Level 1: 3 dòng đầu, mỗi câu rút gọn còn vế đầu; Level 2: 5 dòng đầu; Level 3: đầy đủ */
  function spShorten(html, maxWords) {
    var text = html.replace(/<[^>]+>/g, '');
    var first = text.split(/\.\s+/)[0]; /* lấy trước dấu ". " */
    if (first.split(/\s+/).length > (maxWords || 7)) first = first.split(/\s+/).slice(0, maxWords || 7).join(' ');
    first = first.replace(/\s+(?:and|or|but|so|then|with|too|a|an|the)$/i, ''); /* bỏ từ thừa cuối */
    return first.replace(/[.!?]*$/, '') + '!';
  }
  function spL1Lines(s) {
    return s.lines.slice(0, 3).map(function (l) {
      return [l[0], spShorten(l[1], 7), spShorten(l[2], 8), l[3]];
    });
  }
  function spL2Lines(s) { return s.lines.slice(0, 5); }
  /* hình câu mở đầu "Today, I'm going to tell you about …" phải đúng chủ đề của bài, không lấy hình chung của Unit
     (cô báo 2026-12-10: bài cá hề lại hiện cá voi). Ưu tiên s.ic; rồi hình của câu có từ in đậm nằm trong câu mở đầu
     (octopus → 🐙); rồi hình câu đầu tiên; cuối cùng mới đến hình Unit. */
  function introIc(s, u) {
    if (s.ic) return s.ic;
    var it = " " + plain(s.intro[0]).toLowerCase().replace(/[^a-z']+/g, " ") + " ", hit = null;
    s.lines.some(function (l) {
      var bs = (String(l[1]).match(/<b>[^<]+<\/b>/g) || []).map(function (b) { return plain(b).toLowerCase(); });
      return bs.some(function (b) { var w = b.replace(/s$/, ""); return (it.indexOf(" " + b + " ") >= 0 || it.indexOf(" " + w + " ") >= 0 || it.indexOf(" " + w + "s ") >= 0) && (hit = l[0]); });
    });
    var bad = /^(❓|❔|🤔|😊|😮|😲|😢|😨|🙅|👋|🙇)$/;
    return hit || (s.lines[0] && !bad.test(s.lines[0][0]) ? s.lines[0][0] : u.ic);
  }
  function segs(u) {
    var s = spCur(u), nm = kidName(), nmHtml = '<b class="sp-nm">' + (nm ? esc(nm) : "_____") + "</b>";
    /* bài đã có câu tuổi (I'm five.) thì lời chào không nói tuổi nữa; câu đó đổi theo tuổi bé, hình đổi thành 🎂 */
    var hasAge = s.lines.some(function (l) { return ageHit(l[1]); });
    var out = [s.hello ? { ic: "👋", html: s.hello[0].replace("{name}", nmHtml), vi: s.hello[1], cue: s.hello[2], wide: true }
      : { ic: "👋", html: "Hi teacher and everyone!<br>My name is " + nmHtml + "." + (kidAge() && !hasAge ? " I'm " + AGE_EN[kidAge()] + " years old." : ""), vi: "Chào cô và các bạn! Tớ tên là …" + (kidAge() && !hasAge ? " Tớ " + AGE_VI[kidAge()] + " tuổi." : ""), wide: true }];
    if (s.intro) out.push({ ic: introIc(s, u), html: s.intro[0], vi: s.intro[1], wide: true });
    var lvl = SP.lvl || 3; var ll = s.l1 && lvl === 1 ? s.l1 : s.l2 && lvl === 2 ? s.l2 : lvl === 1 ? spL1Lines(s) : lvl === 2 ? spL2Lines(s) : s.lines;
    ll.forEach(function (l) { out.push({ ic: l[0], html: l[1], vi: l[2], cue: l[3] }); });
    out.push(s.bye ? { ic: "🙇", html: s.bye[0], vi: s.bye[1], cue: s.bye[2], wide: true }
      : { ic: "🙇", html: s.end[0] + "<br><span class=\"sp-ty\">Thank you for listening!</span>", vi: s.end[1] + " Cảm ơn mọi người đã lắng nghe!", wide: true });
    /* chưa nhập tên thì bỏ câu có chỗ trống khi đọc mẫu */
    out.forEach(function (g) { if (kidAge() && !g.wide && ageHit(g.html)) g.ic = "🎂"; g.html = ageFill(g.html); g.vi = ageVi(g.vi || "", g.html); g.say = plain(g.html).replace(/[^.!?]*_____[^.!?]*[.!?]\s*/g, "").trim(); });
    return out;
  }
  /* trình chiếu cho bé 4–8 tuổi: mỗi câu một dòng; nhiều hình thì thu nhỏ để mắt bé vẫn nhìn vào chữ */
  function sentLines(h) {
    return String(h).replace(/([.!?]+(?:<\/(?:b|span)>)*)[ \t]+(?=\S)/g, function (m, p, off, s) {
      return /\b(Mr|Mrs|Ms|Dr|St)$/.test(s.slice(Math.max(0, off - 4), off)) ? m : p + "<br>";
    });
  }
  function bigFit(el) {
    var b = el && el.querySelector(".sp-big"); if (!b) return;
    var n = b.querySelectorAll("img,svg,.sk-nb,.sk-m-g>span,.sk-m-op").length;
    var t = Array.from((b.textContent || "").replace(/[\s\uFE0F\u200D]|[\u{1F3FB}-\u{1F3FF}]/gu, "")).length;
    if (n + t > 3) b.classList.add("many");
  }
  var cueTag = function (c) { return c ? '<span class="sp-cue">' + esc(c) + "</span>" : ""; };
  function talkExtra() { return speedBar(); }
  function talkBody(u) {
    /* Bỏ hội thoại dưới Picture talk ở mọi Unit (cô dặn 2026-12-15), chỉ giữ Picture talk */
    return picTalk(u);
    return picTalk(u) + '<div class="talk">' + u.talk.map(function (t, k) {
      var who = P.chars[t[2] || 0];
      return '<div class="bub ' + ((t[2] || 0) === 2 ? "r" : "") + '" data-t="' + k + '"><span class="who" aria-hidden="true">' + who + '</span><button class="bb" type="button" data-t="' + k + '"><span class="en">' + esc(t[0]) + "</span>" + vi(t[1]) + "</button></div>";
    }).join("") + "</div>";
  }
  /* Bài hội thoại (Say) là một bài trong hàng chọn bài nói của bước Speak, không đứng riêng (cô dặn 2026-12-15) */
  function speechBlock(u) {
    if (!u.speech) return "";
    var S = segs(u), L = spList(u), s = spCur(u), hasTalk = !!picTalk(u), say = hasTalk && SP.say;
    var pick = (L.length > 1 || hasTalk) ? '<div class="sp-pick" role="group" aria-label="Choose a speech">' +
      (hasTalk ? '<button class="chip" type="button" data-sp="say" aria-pressed="' + !!say + '"><span class="sp-no">1</span><span class="sp-thumb" aria-hidden="true">🗣️</span><small>Say: ' + esc(u.en) + '</small></button>' : "") +
      L.map(function (x, k) {
        return '<button class="chip" type="button" data-sp="pick" data-k="' + k + '" aria-pressed="' + (!say && x === s) + '"><span class="sp-no">' + (k + (hasTalk ? 2 : 1)) + '</span><span class="sp-thumb" aria-hidden="true">' + (x.intro && x.lines && x.lines.length ? introIc(x, u) : x.lines && x.lines[0] && x.lines[0][0] || u.ic || "🎤") + '</span><small>' + esc(x.t) + '</small></button>'; }).join("") + "</div>" : "";
    if (say) return KID.panel("speech", { cls: "speech", id: "speech", extra: talkExtra(), body: pick + talkBody(u) +
      '<div class="u-nav"><span></span><button class="btn primary" type="button" data-sp="pick" data-k="0">' + esc(L[0].t) + " →</button></div>" });
    var modes = [["listen", "👂", "Listen", "Listen and look"], ["repeat", "🦜", "Repeat", "Listen and say it"],
      ["stage", "🌟", "On stage!", "Speak to the class"]];
    return KID.panel("speech", { cls: "speech", id: "speech", extra: '<span class="muted">' + esc(s.t) + "</span>", body:
      pick +
      '<div class="sp-lvls" role="group" aria-label="Speech level">' + [["1","🌱","Easy"],["2","🌿","Medium"],["3","🌳","Full"]].map(function (lv) { var on = +(SP.lvl || 3) === +lv[0]; return '<button class="chip' + (on ? " on" : "") + '" type="button" data-sp="lvl" data-lvl="' + lv[0] + '" aria-pressed="' + on + '">' + lv[1] + " " + lv[2] + "</button>"; }).join("") + "</div>" +
      '<p class="muted sp-tip">Speak loud. Look at your friends. Smile! 😊</p>' +
      '<div class="sp-modes">' + modes.map(function (m) { return '<button class="sp-mode ' + m[0] + '" type="button" data-sp="' + m[0] + '" aria-pressed="false"><span class="e" aria-hidden="true">' + m[1] + "</span><b>" + m[2] + "</b><small>" + m[3] + "</small></button>"; }).join("") + "</div>" +
      '<div class="sp-bar"><label>✏️ My name: <input id="spName" type="text" maxlength="24" placeholder="Bin" autocomplete="off" value="' + esc(kidName()) + '"></label>' + ageSel("spAge") + speedBar() +
      '<button class="btn" type="button" data-sp="stop" id="spStop" hidden>⏹ Stop</button><span class="sp-status" id="spStatus" aria-live="polite"></span></div>' +
      '<div class="sp-paper" id="spPaper">' + S.map(function (g, k) {
        return '<button class="sp-note c-' + NOTE_C[k % NOTE_C.length] + (g.wide ? " wide" : "") + '" type="button" data-sp-s="' + k + '"><span class="sp-art" aria-hidden="true">' + g.ic + "</span>" +
          '<span class="sp-body"><span class="sp-txt">' + g.html + "</span>" + vi(g.vi) + cueTag(g.cue) + '<span class="sp-turn" aria-hidden="true">🎤 Your turn!<i></i></span></span></button>';
      }).join("") + "</div>" + (window.LopHocBaMe ? LopHocBaMe.html(u.id, s) : "") + /* 👪 Ba mẹ: assets/ba-me.js */
      /* Nút qua bài nói khác trong Unit, không cần kéo lên bấm lại chip 🎤 ở trên (cô dặn 2026-12-05) */
      ((L.length > 1 || hasTalk) ? '<div class="u-nav">' +
        ((SP.k || 0) > 0 ? '<button class="btn" type="button" data-sp="prevsp">← ' + esc(L[(SP.k || 0) - 1].t) + "</button>" : (hasTalk ? '<button class="btn" type="button" data-sp="say">← 🗣️ Say</button>' : "<span></span>")) +
        ((SP.k || 0) < L.length - 1 ? '<button class="btn primary" type="button" data-sp="nextsp">' + esc(L[(SP.k || 0) + 1].t) + " →</button>" : "") +
        "</div>" : "") });
  }
  function later(fn, ms) { SP.timers.push(setTimeout(fn, ms)); }
  function spStatus(t) { var s = $("#spStatus"); if (s) s.textContent = t || ""; }
  function spStop() {
    SP.run = null; SP.timers.forEach(clearTimeout); SP.timers = [];
    if (hasSpeech) speechSynthesis.cancel();
    $$(".sp-note").forEach(function (n) { n.classList.remove("on", "turn"); });
    $$(".sp-mode.listen,.sp-mode.repeat").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
    var st = $("#spStop"); if (st) st.hidden = true; spStatus("");
  }
  /* đọc một câu, xong thì gọi then (kể cả khi máy không có giọng đọc) */
  function sayThen(text, rate, then) {
    var token = SP.run, fired = false, go = function () { if (fired || SP.run !== token) return; fired = true; then(); };
    if (!hasSpeech) { later(go, 1200 + text.split(" ").length * 350); return; }
    speak(text, { rate: rate, onend: go });
    later(go, (4000 + text.length * 160) / SPEED); /* phòng khi trình duyệt không báo đọc xong */
  }
  function spRun(repeat) {
    spStop(); var S = segs(cur), notes = $$("#spPaper .sp-note"), i = 0;
    SP.run = {}; $("#spStop").hidden = false;
    $$(".sp-mode." + (repeat ? "repeat" : "listen")).forEach(function (b) { b.setAttribute("aria-pressed", "true"); });
    (function step() {
      notes.forEach(function (n) { n.classList.remove("on", "turn"); });
      if (i >= S.length) { spStop(); if (repeat) { praise("You did it!"); spStatus("🎉 Great job!"); } return; }
      var n = notes[i], g = S[i]; n.classList.add("on"); n.scrollIntoView({ block: "nearest", behavior: "smooth" });
      spStatus("👂 " + (i + 1) + "/" + S.length);
      sayThen(g.say, repeat ? 0.72 : 0.8, function () {
        if (!repeat) { i++; later(step, 450); return; }
        var wait = Math.max(2600, g.say.split(" ").length * 700 + 1400) / SPEED;
        n.style.setProperty("--wait", wait + "ms"); n.classList.add("turn"); spStatus("🎤 Your turn!");
        later(function () { i++; step(); }, wait);
      });
    })();
  }
  function spSelf(btn) {
    spStop(); var p = $("#spPaper"), on = !p.classList.contains("hide-text");
    p.classList.toggle("hide-text", on); btn.setAttribute("aria-pressed", on ? "true" : "false");
    spStatus(on ? "🙈 Look at the pictures and say it!" : "");
    if (on) speak("Now you try! Look at the pictures.");
  }
  /* ---- sân khấu ---- */
  /* vỗ tay: len = số giây (mặc định 2,6; một tràng ngắn sau mỗi câu nói dùng 1) */
  function applause(len) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      len = len || 2.6; var sr = actx.sampleRate, buf = actx.createBuffer(1, Math.floor(sr * len), sr), d = buf.getChannelData(0);
      for (var c = 0; c < Math.round(54 * len); c++) {
        var t0 = Math.floor(Math.pow(Math.random(), 1.6) * (len - 0.1) * sr), amp = 0.25 + Math.random() * 0.4;
        for (var j = 0; j < sr * 0.03 && t0 + j < d.length; j++) d[t0 + j] += (Math.random() * 2 - 1) * amp * Math.exp(-j / (sr * 0.005));
      }
      var src = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain();
      src.buffer = buf; f.type = "bandpass"; f.frequency.value = 1600; f.Q.value = 0.5; g.gain.value = 0.6;
      src.connect(f); f.connect(g); g.connect(actx.destination); src.start();
    } catch (e) {}
  }
  /* mưa sao: n = mức khen (70 thường, 110 cuối bài, 24 sau mỗi câu) đổi ra 4–12 hình */
  function confetti(n) {
    /* ít hình thôi (cô dặn 16/12): 4–12 hình, dựng một lần cho máy nhẹ */
    var em = ["⭐", "🌟", "✨", "🎉"], box = document.createElement("div"), k, h = "", m = Math.max(4, Math.min(12, Math.round((n || 70) / 9)));
    box.className = "sp-confetti";
    for (k = 0; k < m; k++) h += '<span style="left:' + (5 + Math.random() * 90).toFixed(1) + "%;animation-delay:" + (Math.random() * 0.6).toFixed(2) + "s;animation-duration:" + (2 + Math.random() * 1.4).toFixed(2) + 's">' + em[k % em.length] + "</span>";
    box.innerHTML = h; document.body.appendChild(box); setTimeout(function () { box.remove(); }, 4200);
  }
  /* Ghi âm trên sân khấu.
     - Chọn định dạng mà chính máy này phát lại được (iPhone/iPad thường là mp4, máy khác webm).
     - Ghi từng đoạn 0,5 giây để không bị mất tiếng; xong thì trả tiếng về loa ngoài
       (iPhone/iPad sau khi dùng micro hay phát ra loa nghe gọi, rất nhỏ, tưởng như không chạy).
     - Phát lại không được thì thử cách thứ hai (giải mã rồi phát bằng Web Audio). */
  function recType() {
    var T = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"], a = document.createElement("audio");
    for (var i = 0; i < T.length; i++) { try { if (MediaRecorder.isTypeSupported(T[i]) && a.canPlayType(T[i].split(";")[0])) return T[i]; } catch (e) {} }
    return "";
  }
  function audioSession(t) { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch (e) {} }
  function recStart(cb) {
    SP.err = "";
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      SP.stream = stream; SP.chunks = [];
      var ty = recType(), r;
      try { r = ty ? new MediaRecorder(stream, { mimeType: ty }) : new MediaRecorder(stream); } catch (e) { r = new MediaRecorder(stream); }
      SP.rec = r;
      r.ondataavailable = function (e) { if (e.data && e.data.size) SP.chunks.push(e.data); };
      r.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); }); if (SP.stream === stream) SP.stream = null;
        audioSession("playback");
        if (SP.url) URL.revokeObjectURL(SP.url);
        SP.url = SP.chunks.length ? URL.createObjectURL(new Blob(SP.chunks, { type: (SP.chunks[0].type || r.mimeType || ty || "audio/webm") })) : null;
        var b = $("#spPlay"); if (b) { b.hidden = false; if (!SP.url) { b.disabled = true; b.innerHTML = "🎙️ No sound – try ↺ Again" + '<span class="vi-t" lang="vi">Chưa thu được tiếng, bấm ↺ Again để thử lại</span>'; } }
      };
      r.start(); cb(true);
    }).catch(function (e) { SP.err = "mic: " + ((e && (e.name || e.message)) || "?"); cb(false); });
  }
  function recStop() { if (SP.rec && SP.rec.state !== "inactive") SP.rec.stop(); SP.rec = null; }
  /* nghe lại bản thu: bấm lần nữa (⏹ Stop), ✕ Close hoặc ↺ Again là dừng */
  function playStop() {
    if (SP.audio) { SP.audio.onended = null; SP.audio.pause(); SP.audio = null; }
    var b = $("#spPlay"); if (b && !b.disabled) b.textContent = "▶ Hear my voice";
  }
  function playRec(b) {
    if (SP.audio) { playStop(); return; }
    if (hasSpeech) speechSynthesis.cancel();
    audioSession("playback");
    var au = SP.audio = new Audio(); au.setAttribute("playsinline", ""); au.preload = "auto"; au.src = SP.url;
    au.onended = playStop; b.textContent = "⏹ Stop";
    var fail = function (e) { if (SP.audio !== au) return; au.onerror = null; SP.audio = null; SP.err = "audio: " + ((e && (e.name || e.message)) || (au.error && "code " + au.error.code) || "?"); playBuf(b); };
    au.onerror = fail;
    try { var p = au.play(); if (p && p.catch) p.catch(fail); } catch (err) { fail(); }
  }
  /* không phát được: báo trên nút, kèm dòng nhỏ ghi định dạng và lý do (để cô chụp gửi lại khi cần sửa) */
  function cantPlay(b, why) {
    b.disabled = true; b.innerHTML = "😕 Can't play here" + '<span class="vi-t" lang="vi">Máy này chưa phát lại được</span><small style="display:block;font-size:.7rem;font-weight:500;opacity:.8">' + esc(((SP.chunks[0] && SP.chunks[0].type) || "?") + " · " + why) + "</small>";
  }
  /* cách thứ hai: giải mã bản thu rồi phát bằng Web Audio */
  function playBuf(b) {
    var me = { onended: null, pause: function () { me.dead = true; try { if (me.src) me.src.stop(); } catch (e) {} } };
    SP.audio = me; b.textContent = "⏹ Stop";
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.resume) actx.resume();
      fetch(SP.url).then(function (r) { return r.arrayBuffer(); }).then(function (ab) {
        return new Promise(function (ok, no) { var pr = actx.decodeAudioData(ab, ok, no); if (pr && pr.then) pr.then(ok, no); });
      }).then(function (buf) {
        if (me.dead || SP.audio !== me) return;
        var s = me.src = actx.createBufferSource(); s.buffer = buf; s.connect(actx.destination);
        s.onended = function () { if (SP.audio === me) playStop(); }; s.start(0);
      }).catch(function (e) { if (SP.audio === me) playStop(); cantPlay(b, (SP.err ? SP.err + " · " : "") + "decode: " + ((e && (e.name || e.message)) || "?")); });
    } catch (e) { playStop(); cantPlay(b, (e && (e.name || e.message)) || "?"); }
  }
  function stageOpen() {
    spStop(); closeStage();
    SP.st = { S: segs(cur), i: -1, text: true, rec: false };
    var o = document.createElement("div"); o.className = "sp-stage"; o.id = "spStage";
    o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "On stage");
    o.innerHTML = '<div class="sp-curtain l" aria-hidden="true"></div><div class="sp-curtain r" aria-hidden="true"></div>' +
      '<div class="sp-top"><button class="sp-btn sm" type="button" data-sp="st-close">✕ Exit</button><div class="sp-dots" id="spDots"></div><span class="sp-rec-on" id="spRecOn" hidden>● REC</span></div>' +
      '<div class="sp-card" id="spCard"></div><div class="sp-ctl" id="spCtl"></div>';
    document.body.appendChild(o); document.documentElement.classList.add("sp-lock");
    stageReady();
  }
  function stageReady() {
    var c = $("#spCard"); c.className = "sp-card c-yellow enter";
    c.innerHTML = '<span class="sp-big" aria-hidden="true">🎤</span><p class="sp-line">Ready? Let\'s go!</p><p class="sp-sub">Stand tall. Look at your friends. Speak loud!</p>' +
      (canRec ? '<label class="sp-check"><input type="checkbox" id="spRecBox"> 🎙️ Record my voice</label>' : "");
    $("#spDots").innerHTML = ""; $("#spCtl").innerHTML = '<button class="sp-btn go" type="button" data-sp="st-start">Start ▶</button>';
    speak("Ready? Let's go!");
  }
  function stageStart() {
    var go = function () { SP.st.i = 0; stageShow(); };
    var box = $("#spRecBox");
    if (box && box.checked) recStart(function (ok) { SP.st.rec = ok; SP.st.recFail = !ok; $("#spRecOn").hidden = !ok; go(); });
    else go();
  }
  function stageShow() {
    var st = SP.st, g = st.S[st.i], c = $("#spCard");
    if (hasSpeech) speechSynthesis.cancel();
    c.className = "sp-card c-" + NOTE_C[st.i % NOTE_C.length]; void c.offsetWidth; c.classList.add("enter");
    c.innerHTML = '<span class="sp-big" aria-hidden="true">' + g.ic + '</span><p class="sp-line' + (st.text ? "" : " hid") + '">' + sentLines(g.html) + "</p>" + cueTag(g.cue); bigFit(c);
    $("#spDots").innerHTML = st.S.map(function (_, k) { return '<i class="' + (k < st.i ? "ok" : k === st.i ? "now" : "") + '"></i>'; }).join("");
    $("#spCtl").innerHTML = '<button class="sp-btn" type="button" data-sp="st-prev"' + (st.i ? "" : " disabled") + ' aria-label="Back">◀</button>' +
      '<button class="sp-btn" type="button" data-sp="st-hint">🔊 Help</button>' +
      '<button class="sp-btn" type="button" data-sp="st-text">' + (st.text ? "🙈 Hide words" : "👀 Show words") + "</button>" +
      '<button class="sp-btn go" type="button" data-sp="st-next">' + (st.i === st.S.length - 1 ? "Finish! 🎉" : "Next ▶") + "</button>";
    chime(true);
  }
  function stageEnd() {
    var st = SP.st; recStop(); $("#spRecOn").hidden = true;
    $("#spDots").innerHTML = st.S.map(function () { return '<i class="ok"></i>'; }).join("");
    var c = $("#spCard"); c.className = "sp-card c-pink enter";
    c.innerHTML = '<span class="sp-big" aria-hidden="true">🏆</span><p class="sp-line">Wonderful speech!</p><p class="sp-sub">Everyone, clap your hands! 👏👏👏</p><div class="sp-stars" aria-hidden="true">⭐⭐⭐⭐⭐</div>';
    /* Còn bài Speak khác trong Unit (spList) thì có nút ▶ Next để mở thẳng bài đó, bấm là vào sân khấu luôn,
       không phải đóng ra rồi bấm lại chip chọn bài (cô dặn 2026-12-05). */
    var L = spList(cur), nx = L[(SP.k || 0) + 1];
    /* nút nghe lại hiện ra khi bản thu đã lưu xong (recorder.onstop) */
    $("#spCtl").innerHTML = (st.rec ? '<button class="sp-btn go" type="button" data-sp="st-play" id="spPlay" hidden>▶ Hear my voice</button>' :
      /* đã tick ghi âm mà micro không mở được: báo rõ, kèm lý do */
      st.recFail ? '<button class="sp-btn" type="button" disabled>🎙️ No recording<span class="vi-t" lang="vi">Chưa ghi âm được</span><small style="display:block;font-size:.7rem;font-weight:500;opacity:.8">' + esc(SP.err || "?") + "</small></button>" : "") +
      (nx ? '<button class="sp-btn go" type="button" data-sp="st-nextsp">▶ Next: ' + esc(nx.t) + "</button>" : "") +
      '<button class="sp-btn" type="button" data-sp="st-again">↺ Again</button><button class="sp-btn" type="button" data-sp="st-close">✕ Close</button>';
    applause(3.5); confetti(110); markStep("speech"); setTimeout(function () { if (SP.st && !SP.audio) speak("Wonderful! Great job!"); }, 900);
  }
  function closeStage() {
    playStop(); recStop(); if (SP.stream) { SP.stream.getTracks().forEach(function (t) { t.stop(); }); SP.stream = null; }
    var o = $("#spStage"); if (o) o.remove(); document.documentElement.classList.remove("sp-lock");
    if (SP.st) { SP.st = null; if (hasSpeech) speechSynthesis.cancel(); }
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-sp]"), note = e.target.closest(".sp-note");
    if (note && !b) {
      spStop(); var g = segs(cur)[+note.getAttribute("data-sp-s")];
      $$(".sp-note").forEach(function (n) { n.classList.remove("on", "peek"); }); note.classList.add("on", "peek");
      speak(g.say, { onend: function () { note.classList.remove("on"); setTimeout(function () { note.classList.remove("peek"); }, 1500); } });
      return;
    }
    if (!b) return;
    var a = b.getAttribute("data-sp"), st = SP.st;
    if (a === "jump") { var sp = $("#speech"); if (sp) sp.scrollIntoView({ behavior: "smooth" }); }
    if (a === "say" && cur) {
      spStop(); SP.say = true;
      var o3 = $("#speech"); if (o3) { o3.outerHTML = speechBlock(cur); $("#speech").scrollIntoView({ block: "nearest" }); }
      return;
    }
    if (a === "pick" && cur) {
      spStop(); SP.say = false; SP.k = +b.getAttribute("data-k");
      var old = $("#speech"); if (old) { old.outerHTML = speechBlock(cur); $("#speech").scrollIntoView({ block: "nearest" }); }
      return;
    }
    if (a === "lvl" && cur) {
      spStop(); SP.lvl = +b.getAttribute("data-lvl") || 3;
      var old = $("#speech"); if (old) { old.outerHTML = speechBlock(cur); }
      return;
    }
    if ((a === "prevsp" || a === "nextsp") && cur) {
      spStop(); SP.say = false; SP.k = (SP.k || 0) + (a === "nextsp" ? 1 : -1);
      var old2 = $("#speech"); if (old2) { old2.outerHTML = speechBlock(cur); var sp = $("#speech"); if (sp) sp.scrollIntoView({ block: "start", behavior: "smooth" }); }
      return;
    }
    if (a === "listen") spRun(false);
    if (a === "repeat") spRun(true);
    if (a === "stop") spStop();
    if (a === "self") spSelf(b);
    if (a === "stage") stageOpen();
    if (a === "st-close") closeStage();
    if (a === "st-start") stageStart();
    if (a === "st-again") { closeStage(); stageOpen(); }
    if (a === "st-nextsp") {
      SP.k = (SP.k || 0) + 1; closeStage();
      var old = $("#speech"); if (old && cur) old.outerHTML = speechBlock(cur);
      stageOpen();
    }
    if (a === "st-play" && SP.url) playRec(b);
    if (!st || st.i < 0) return;
    if (a === "st-next") { if (st.i >= st.S.length - 1) stageEnd(); else { applause(1); confetti(24); st.i++; stageShow(); } }
    if (a === "st-prev" && st.i > 0) { st.i--; stageShow(); }
    if (a === "st-hint") speak(st.S[st.i].say, { rate: 0.75 });
    if (a === "st-text") { st.text = !st.text; $(".sp-line").classList.toggle("hid", !st.text); b.textContent = st.text ? "🙈 Hide words" : "👀 Show words"; }
  });
  document.addEventListener("change", function (e) {
    if (e.target.id !== "spAge") return;
    setKidAge(e.target.value);
    var old = $("#speech"); if (old && cur) old.outerHTML = speechBlock(cur);
  });
  document.addEventListener("input", function (e) {
    if (e.target.id !== "spName") return;
    var v = e.target.value.trim(); setKidName(v);
    $$(".sp-nm").forEach(function (n) { n.textContent = v || "_____"; });
  });
  document.addEventListener("keydown", function (e) {
    if (!SP.st) return;
    if (e.key === "Escape") closeStage();
    if ((e.key === "ArrowRight" || e.key === " ") && SP.st.i >= 0 && !e.target.closest("button,input")) { e.preventDefault(); var n = $('[data-sp="st-next"]'); if (n) n.click(); }
  });

  /* ---------- answers / guide (PIN) ---------- */
  function guideView() {
    return '<div class="v-head"><span class="v-ic" aria-hidden="true">📒</span><div><span class="v-n">Dành cho cô và ba mẹ</span><h2>Cẩm nang phụ huynh &amp; giáo viên</h2><span class="v-vi">Đáp án trò chơi, kịch bản hỏi đáp 2 phút ở nhà, mẹo phát âm</span></div></div><div id="answerBox"></div>';
  }
  function guideBody(box) {
    box.innerHTML = '<div class="gchips">' + P.units.map(function (u) { return '<a class="chip" href="#g-' + u.id + '">' + u.ic + " " + esc(u.n) + "</a>"; }).join("") + "</div>" +
      P.units.map(function (u) {
        var g = u.guide;
        return '<div class="block guide" id="g-' + u.id + '"><h3>' + u.ic + " " + esc(u.n) + ": " + esc(u.en) + "</h3>" +
          '<div class="gcols"><div><h4>✅ Đáp án nhanh</h4><ul>' + g.answers.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div>" +
          '<div><h4>🏠 Kịch bản 2 phút ở nhà</h4><ul>' + g.home.map(function (x) { return "<li>" + x + "</li>"; }).join("") +
            (u.speech ? "<li>🎤 Mỗi tối bé nói bài <i>" + esc(u.speech.t) + "</i> (bước 🎤 Speak cuối bài) cho cả nhà nghe. Ba mẹ làm khán giả, vỗ tay thật to sau mỗi lần nói.</li>" : "") + "</ul></div>" +
          (u.hw ? '<div><h4>🏠 Bài tập về nhà: 4 kỹ thuật</h4>' + hwItems(u) + '<p class="muted"><a href="#lo-trinh">Cách làm từng kỹ thuật: xem Lộ trình</a></p></div>' : "") +
          '<div><h4>🗣️ Mẹo phát âm</h4><ul>' + g.tips.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div></div>" +
          meaningBox(u) + "</div>";
      }).join("");
  }
  /* Trong bài học chỉ có tiếng Anh, nên nghĩa tiếng Việt của từ, câu và bài nói được gom vào cẩm nang cho ba mẹ. */
  function meaningBox(u) {
    var h = '<details class="gmean"><summary>📖 Nghĩa tiếng Việt của từ, câu và bài nói</summary>' +
      '<h4>Từ mới</h4><p class="gwords">' + u.words.map(function (w) { return "<span><b>" + esc(w[1]) + "</b> " + esc(w[2]) + "</span>"; }).join("") + "</p>" +
      "<h4>Nói theo nào</h4><ul>" + u.talk.map(function (t) { return "<li><i>" + esc(t[0]) + "</i> → " + esc(t[1]) + "</li>"; }).join("") + "</ul>";
    if (u.song) h += "<h4>🎵 Bài hát: " + esc(u.song.t) + "</h4><ul>" + u.song.verses.map(function (v) {
      return "<li><i>" + v.lines.map(plain).join(" / ") + "</i> → " + esc(v.vi || "") + (v.cue ? ' <span class="gact">(' + esc(v.cue[0]) + " → " + esc(v.cue[1]) + ")</span>" : "") + "</li>"; }).join("") + "</ul>";
    var act = function (en, vi) { return vi ? ' <span class="gact">(' + esc(en || "") + " → " + esc(vi) + ")</span>" : ""; };
    spList(u).forEach(function (s) {
      h += "<h4>🎤 Bài nói: " + esc(s.t) + "</h4><ul>" +
        (s.hello ? "<li><i>" + plain(s.hello[0].replace("{name}", "…")) + "</i> → " + esc(s.hello[1]) + act(s.hello[2], s.hello[3]) + "</li>"
          : "<li><i>Hi teacher and everyone! My name is …</i> → Chào cô và các bạn! Tớ tên là …</li>") +
        (s.intro ? "<li><i>" + plain(s.intro[0]) + "</i> → " + esc(s.intro[1]) + "</li>" : "") +
        s.lines.map(function (l) { return "<li><i>" + plain(l[1]) + "</i> → " + esc(l[2]) + act(l[3], l[4]) + "</li>"; }).join("") +
        (s.bye ? "<li><i>" + plain(s.bye[0]) + "</i> → " + esc(s.bye[1]) + act(s.bye[2], s.bye[3]) + "</li>"
          : "<li><i>" + plain(s.end[0]) + " Thank you for listening!</i> → " + esc(s.end[1]) + " Cảm ơn mọi người đã lắng nghe!</li>") + "</ul>";
    });
    return h + "</details>";
  }

  /* ---------- router ---------- */
  function route() {
    var id = location.hash.slice(1) || "lo-trinh", view = $("#view");
    if (id.indexOf("g-") === 0) { var el = document.getElementById(id); if (el) { el.scrollIntoView(); return; } id = "answers"; }
    var u = unitById(id);
    $$("#units a[data-v]").forEach(function (a) { a.setAttribute("aria-current", a.getAttribute("data-v") === (u ? u.id : id) ? "page" : "false"); });
    spStop(); closeStage();
    document.body.classList.toggle("in-unit", !!u); /* bài học chỉ tiếng Anh: ẩn phần giới thiệu tiếng Việt ở đầu trang */
    if (u) { if (cur !== u) { SP.k = 0; SP.say = true; STEP = null; } cur = u; STEP = STEP || "words"; view.innerHTML = unitView(u); startGame(0); showStep(STEP, false); }
    else if (id === "answers") { cur = null; G = null; view.innerHTML = guideView(); if (window.LopHocPIN) LopHocPIN.guard($("#answerBox"), guideBody); else guideBody($("#answerBox")); }
    else { cur = null; G = null; view.innerHTML = roadmap(); collapseRoadmap(); }
    var nav = $(".nav"); if (nav && nav.getBoundingClientRect().top <= 0) view.scrollIntoView();
  }
  function collapseRoadmap() {
    $$('#view .block h3').forEach(function (h3, idx) {
      var blk = h3.parentElement;
      var btn = document.createElement('button');
      btn.className = 'blk-tog'; btn.type = 'button'; btn.setAttribute('aria-label', 'Thu gọn/mở');
      btn.textContent = '▾';
      h3.appendChild(btn);
      if (idx >= 2) { blk.classList.add('blk-collapsed'); btn.textContent = '▸'; }
      btn.onclick = function (e) {
        e.stopPropagation();
        var col = blk.classList.toggle('blk-collapsed');
        btn.textContent = col ? '▸' : '▾';
      };
    });
  }
  window.addEventListener("hashchange", route);
  route();
  if (window.LopHocPIN) LopHocPIN.onChange(function (u) { $$(".ans-link").forEach(function (a) { a.textContent = (u ? "🔓" : "🔒") + " Cẩm nang"; }); });
})();
