/* Ôn tập nói: dùng chung cho Mầm non và Lớp 1.
   Dữ liệu nằm trong trang (window.SPEAK):
   - units: { mã: { n, en, ic, w:[[biểu tượng, từ, nghĩa]] } }  ← kho từ của từng Unit
   - reviews: [{ id, n, span (tiếng Anh), when (tiếng Việt), ic, title, units:[mã…], fresh:[mã của 2–3 Unit mới], tasks:[…] }]
   - task: { type, title, ic, tip, lines, swap:[…], ask:[…] }  (nhãn "Words from" tự dò từ trong câu)
   - 📦 Trang lớn (Giáo án Lớp 1, Ôn tập nói Lớp 1 và Mầm non, Lớp vẽ, Chuyên ngành, Giao tiếp) để tasks ở FILE RIÊNG mỗi bài:
     <thư mục trang>/<tên trang>/<id>.js = SPEAK_TASKS("id", [ …bài nói… ]); trong trang bài đó chỉ ghi "tf":1,"tv":"…","tl":[[kiểu, tên]].
     Sửa bài nói thì sửa file riêng đó rồi đổi "tv" (và tl nếu đổi tên bài). Bé mở bài nào máy tải bài đó (needTasks).
   Bài học của bé chỉ có tiếng Anh. Phần tiếng Việt (when, tip, nghĩa từng câu) chỉ hiện ở 🗺️ Lộ trình và 🔒 Cẩm nang (#answers, khóa PIN).
       type "talk"    (hội thoại):   roles:{A:[hình, tên], B:[hình, tên]}, lines:[[A|B, câu, nghĩa, hình?]]
       type "story"   (kể chuyện):   lines:[[hình, câu, nghĩa]]  → tranh truyện, tự thêm "The end!"
       type "show"    (thuyết trình): lines:[[hình, câu, nghĩa]]  → tự thêm câu chào và câu cảm ơn
       type "compare" (so sánh):     left:[hình, tên], right:[hình, tên], lines:[[L|R|B, hình, câu, nghĩa]]
       type "me"      (tự sự):       lines:[[hình, câu, nghĩa]]  → các bước nối nhau, tự thêm câu cảm ơn
   Trong câu: <b>từ khóa</b> (còn hiện khi bé tự nói), {name} = tên bé. */
(function () {
  "use strict";
  var D = window.SPEAK;
  /* thư mục ảnh assets/img/ (tính từ chỗ đặt speaking.js, dùng được ở mọi trang) */
  var IMG = ((document.currentScript && document.currentScript.src) || "").replace(/[^\/]*$/, "") + "img/";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var plain = function (h) { return String(h).replace(/<br>/g, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); };

  /* ---------- giọng đọc ---------- */
  var hasSpeech = "speechSynthesis" in window, voices = [];
  function loadVoices() { voices = hasSpeech ? speechSynthesis.getVoices().filter(function (v) { return /^en[-_]/i.test(v.lang); }) : []; }
  if (hasSpeech) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; } else document.documentElement.classList.add("no-speech");
  /* tốc độ đọc chung cho mọi trang (Rất chậm / Chậm / Bình thường), lưu trên trình duyệt */
  var SPEEDS = [[0.65, "🐌", "Very slow"], [0.8, "🐢", "Slow"], [1, "🐇", "Normal"], [1.2, "🐆", "Native"]];
  var SPEED = (function () { try { var v = parseFloat(localStorage.getItem("lophoc.speed")); if (v > 0) return v; } catch (e) {} return 1; })();
  function speedBar() {
    return '<span class="speed" role="group" aria-label="Speaking speed">' + SPEEDS.map(function (s) {
      return '<button type="button" data-speed="' + s[0] + '" aria-pressed="' + (s[0] === SPEED) + '" title="' + s[2] + '" aria-label="' + s[2] + '"><span aria-hidden="true">' + s[1] + "</span></button>"; }).join("") + "</span>";
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-speed]"); if (!b) return;
    SPEED = parseFloat(b.getAttribute("data-speed")); try { localStorage.setItem("lophoc.speed", String(SPEED)); } catch (err) {}
    document.querySelectorAll("[data-speed]").forEach(function (x) { x.setAttribute("aria-pressed", String(parseFloat(x.getAttribute("data-speed")) === SPEED)); });
  });
  /* AW: số lượt "Play all". Đọc câu khác (không xếp hàng) hoặc bấm ⏹ Stop (sự kiện lophoc:stop từ voice.js) thì tăng AW, chuỗi Play all đang chạy tự dừng */
  var AW = 0;
  document.addEventListener("lophoc:stop", function () { AW++; });
  function speak(text, o) {
    o = o || {};
    if (!o.queue && !o.keep) AW++;
    if (!hasSpeech) { if (o.onend) setTimeout(o.onend, 600); return; }
    if (!o.queue) speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(String(text).replace(/\.\.\./g, ","));
    u.lang = "en-US"; u.rate = Math.max(0.4, (o.rate || D.rate || 0.85) * SPEED); u.pitch = o.pitch || 1.1;
    if (window.LopHocVoice) LopHocVoice.apply(u, o.voice || 0); else if (voices.length) u.voice = voices[(o.voice || 0) % voices.length];
    if (o.onstart) u.onstart = o.onstart;
    if (o.onend) { u.onend = o.onend; u.onerror = o.onend; }
    speechSynthesis.speak(u);
  }
  var actx;
  function chime(up) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended" && actx.resume) actx.resume(); /* iPad: sau khi dùng micro, âm thanh hay bị tạm dừng */
      var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
      o.frequency.setValueAtTime(up ? 660 : 520, t); o.frequency.exponentialRampToValueAtTime(up ? 990 : 780, t + 0.15);
      g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.32);
    } catch (e) {}
  }

  /* ---------- biểu tượng (giống trang Units lớp 1) ---------- */
  var SH = { circle: '<circle cx="50" cy="50" r="40"/>', square: '<rect x="13" y="13" width="74" height="74" rx="4"/>', triangle: '<polygon points="50,9 93,88 7,88"/>',
    rectangle: '<rect x="5" y="25" width="90" height="50" rx="4"/>', star: '<polygon points="50,5 61,38 96,38 68,58 79,92 50,71 21,92 32,58 4,38 39,38"/>',
    heart: '<path d="M50 88C12 61 5 33 24 21c14-8 26 3 26 9 0-6 12-17 26-9 19 12 12 40-26 67z"/>',
    cube: '<rect x="14" y="34" width="52" height="52"/><polygon points="14,34 34,14 86,14 66,34"/><polygon points="66,34 86,14 86,66 66,86"/><polygon points="14,34 34,14 86,14 66,34" fill="#fff" fill-opacity=".4"/><polygon points="66,34 86,14 86,66 66,86" fill="#000" fill-opacity=".2"/>',
    cuboid: '<rect x="6" y="40" width="66" height="40"/><polygon points="6,40 28,18 94,18 72,40"/><polygon points="72,40 94,18 94,58 72,80"/><polygon points="6,40 28,18 94,18 72,40" fill="#fff" fill-opacity=".4"/><polygon points="72,40 94,18 94,58 72,80" fill="#000" fill-opacity=".2"/>',
    sphere: '<circle cx="50" cy="50" r="40"/><ellipse cx="36" cy="34" rx="12" ry="8" fill="#fff" fill-opacity=".45" stroke="none"/>',
    cylinder: '<path d="M22 20v60a28 9 0 0 0 56 0V20"/><ellipse cx="50" cy="20" rx="28" ry="9"/><ellipse cx="50" cy="20" rx="28" ry="9" fill="#fff" fill-opacity=".4"/>',
    cone: '<path d="M50 8L80 78a30 10 0 0 1-60 0z"/><ellipse cx="50" cy="78" rx="30" ry="10" fill="#000" fill-opacity=".15"/>' };
  /* Hình toán: "m:🍎*3 + 🍎*2" — X*N = N cái X; X/N = N cái X bị gạch (lấy đi); chữ khác = dấu/số */
  function mathPic(s) {
    return '<span class="sk-m">' + s.split(" ").map(function (t) {
      var m = t.match(/^(.+?)([*\/])(\d+)$/);
      if (!m) return t.indexOf(":") > 0 ? icon(t) : '<b class="sk-m-op">' + esc(t) + "</b>";
      var one = icon(m[1]), out = "";
      for (var i = 0; i < +m[3]; i++) out += m[2] === "/" ? '<span class="sk-m-x">' + one + "</span>" : "<span>" + one + "</span>";
      return '<span class="sk-m-g" style="grid-template-columns:repeat(' + Math.min(+m[3], 5) + ',auto)">' + out + "</span>";
    }).join("") + "</span>";
  }

  if (D && !D.icon) D.icon = function (s) { return icon(s); }; /* nang-cao.js dùng chung hình của từ */
  function icon(s) {
    s = String(s || "");
    if (s.indexOf("c:") === 0) return '<span class="sk-sw" style="background:' + esc(s.slice(2)) + '"></span>';
    if (s.indexOf("n:") === 0) return '<span class="sk-nb">' + esc(s.slice(2)) + "</span>";
    if (s.indexOf("s:") === 0) { var p = s.slice(2).split(":"); return '<svg class="sk-shp" viewBox="0 0 100 100" aria-hidden="true"><g fill="' + esc(p[1] || "#1E88E5") + '" stroke="rgba(0,0,0,.25)" stroke-width="3">' + (SH[p[0]] || "") + "</g></svg>"; }
    if (s.indexOf("i:") === 0) return '<img class="sk-img" src="' + esc(IMG + s.slice(2)) + '" alt="" draggable="false">';
    if (s.indexOf("m:") === 0) return mathPic(s.slice(2));
    if (s.indexOf("z:") === 0) { var q = s.slice(2).split(":"); return '<span class="sk-z-' + esc(q[0]) + '">' + q.slice(1).join(":") + "</span>"; }
    return ANI ? ani(s) : s;
  }
  /* Hình động cho Lớp 1 (cô dặn 2026-12-15, giống Mầm non): emoji đơn dùng bản động Noto Animated Emoji;
     emoji chưa có bản động (ảnh lỗi) thì tự quay về emoji tĩnh. */
  var ANI = true; /* mọi khối (cô dặn 2026-12-15: các lớp khác cũng làm tương tự) */
  if (ANI) { var aniCss = document.createElement("style"); aniCss.textContent = "img.ani{width:1em;height:1em;vertical-align:-.12em;object-fit:contain}"; document.head.appendChild(aniCss); }
  function ani(ic) {
    var t = String(ic || "");
    if (!t || /[<&a-z0-9]/i.test(t) || t.length > 16) return t;
    var cp = Array.from(t).map(function (c) { return c.codePointAt(0).toString(16); }).filter(function (x) { return x !== "fe0f"; });
    if (!cp.length || parseInt(cp[0], 16) < 0x2000) return t;
    /* hai emoji ghép (🐶💬 = bark, 🦵⚽ = kick): không có bản động, giữ emoji tĩnh, khỏi tải ảnh lỗi */
    if (cp.indexOf("200d") < 0 && cp.filter(function (x) { return !/^(1f3f[b-f]|20e3)$/.test(x); }).length > 1) return t;
    /* Trang nhanh (cô báo Speak / On stage chậm, 2026-12-18): mỗi ảnh động nặng 300–600 KB. Hiện emoji tĩnh ngay,
       LopHocAni chỉ đổi sang ảnh động khi hình đã lên màn hình VÀ đủ to (sân khấu, hình trò chơi, thẻ từ Listen) */
    return '<span class="ani-e" data-ani="' + cp.join("_") + '">' + t + "</span>";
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

  /* ---------- tên bé (dùng chung với mục "Bé thuyết trình" của trang mẫu giáo) ---------- */
  function kidName() { try { return (localStorage.getItem("lophoc-kid-name") || "").trim(); } catch (e) { return ""; } }
  function setKidName(v) { try { localStorage.setItem("lophoc-kid-name", v); } catch (e) {} }
  var nameOf = function () { return kidName() || D.kid || "Bin"; };
  /* tuổi bé: ô 🎂 cạnh ô tên; câu "I'm six years old" trong bài nói tự đổi theo tuổi đã chọn.
     Mặc định 3–12 tuổi. Trang người lớn ghi SPEAK.ages:[20,40] (khoảng tuổi riêng, lưu riêng ở lophoc-adult-age). */
  var AGES = D.ages || [3, 12], AGE_KEY = D.ages ? "lophoc-adult-age" : "lophoc-kid-age";
  var EN1 = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  var VI1 = ["", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
  var AGE_EN = [], AGE_VI = [];
  for (var ai = 0; ai <= AGES[1]; ai++) {
    var at = Math.floor(ai / 10), ao = ai % 10;
    AGE_EN.push(ai < 20 ? EN1[ai] : ["", "", "twenty", "thirty", "forty", "fifty", "sixty"][at] + (ao ? "-" + EN1[ao] : ""));
    AGE_VI.push(ai < 10 ? VI1[ai] : ai < 20 ? "mười" + (ao ? " " + (ao === 5 ? "lăm" : VI1[ao]) : "") : VI1[at] + " mươi" + (ao ? " " + (ao === 1 ? "mốt" : ao === 4 ? "tư" : ao === 5 ? "lăm" : VI1[ao]) : ""));
  }
  function kidAge() { try { var a = +(localStorage.getItem(AGE_KEY) || 0); return a >= AGES[0] && a <= AGES[1] ? a : 0; } catch (e) { return 0; } }
  function setKidAge(v) { try { localStorage.setItem(AGE_KEY, v || ""); } catch (e) {} }
  var AGE_RE = new RegExp("(I'm |I am )(<b>)?(" + AGE_EN.slice(1).join("|") + ")(</b>)?( years? old|(?=[.!,]))", "g");
  var AGE_VRE = new RegExp("(" + AGE_VI.slice(1).reverse().join("|") + ") tuổi", "g");
  function ageFill(h) { var a = kidAge(); return a ? String(h).replace(AGE_RE, function (m, p, b1, w, b2, y) { return p + (b1 || "") + AGE_EN[a] + (b2 || "") + (y || ""); }) : h; }
  function ageVi(h, en) { var a = kidAge(); return a && AGE_RE.test(en) ? (AGE_RE.lastIndex = 0, String(h).replace(AGE_VRE, AGE_VI[a] + " tuổi")) : (AGE_RE.lastIndex = 0, h); }
  function ageHit(h) { AGE_RE.lastIndex = 0; var r = AGE_RE.test(String(h || "")); AGE_RE.lastIndex = 0; return r; }
  function ageSel(id) { var a = kidAge(), o = '<option value="">?</option>'; for (var i = AGES[0]; i <= AGES[1]; i++) o += "<option" + (i === a ? " selected" : "") + ">" + i + "</option>"; return '<label>🎂 Age: <select id="' + id + '">' + o + "</select></label>"; }
  /* thông tin người học (trang người lớn): SPEAK.profile = [{k, ic, label, def, re?, vre?}]. Ô nhập nằm cạnh ô tên.
     Người học gõ quê thật thì mọi câu khớp re (mặc định chữ def) đổi theo; nghĩa tiếng Việt đổi phần khớp vre. Lưu ở lophoc-profile-<k>. */
  var PROF = D.profile || [];
  function profVal(p) { try { return (localStorage.getItem("lophoc-profile-" + p.k) || "").trim(); } catch (e) { return ""; } }
  function profFill(g) {
    PROF.forEach(function (p) {
      var v = profVal(p); if (!v || v === p.def) return;
      var re = new RegExp(p.re || "\\b" + p.def + "\\b", "g");
      if (!re.test(String(g.html))) return;
      re.lastIndex = 0;
      g.html = String(g.html).replace(re, esc(v));
      if (p.vre) g.vi = String(g.vi || "").replace(new RegExp(p.vre, "g"), v);
    });
  }
  function profBar() {
    return PROF.map(function (p) {
      return "<label>" + p.ic + " " + esc(p.label) + ': <input class="sk-prof" data-pk="' + esc(p.k) + '" type="text" maxlength="30" placeholder="' + esc(p.def) + '" autocomplete="off" value="' + esc(profVal(p)) + '"></label>';
    }).join("");
  }
  function fill(h) { return String(ageFill(h)).replace(/\{name\}/g, '<span class="sk-nm">' + esc(nameOf()) + "</span>"); }

  var TYPES = {
    talk: { ic: "💬", en: "Talk together", vi: "Hội thoại" },
    story: { ic: "📖", en: "Tell a story", vi: "Kể chuyện" },
    show: { ic: "🎤", en: "Show and tell", vi: "Thuyết trình" },
    compare: { ic: "⚖️", en: "Compare", vi: "So sánh" },
    me: { ic: "🧒", en: "My story", vi: "Tự sự: kể về mình" }
  };
  var VOICE = { A: { voice: 0, pitch: 1.05 }, B: { voice: 1, pitch: 1.45 }, N: { voice: 0, pitch: 1.15 }, L: { voice: 0, pitch: 1.1 }, R: { voice: 1, pitch: 1.4 } };

  /* Gom các câu của một bài về một dạng chung */
  function lines(t) {
    var out = [];
    if (t.type === "talk") t.lines.forEach(function (l) { out.push({ who: l[0], ic: l[3] || "", html: l[1], vi: l[2] }); });
    else if (t.type === "compare") t.lines.forEach(function (l) { out.push({ who: l[0], ic: l[1], html: l[2], vi: l[3] }); });
    else {
      /* own: bài tự có câu chào và câu kết, không thêm tự động */
      if (t.type === "show" && !t.own) out.push({ who: "N", ic: "👋", html: (D.hello || "Hello, everyone! My name is {name}." + (kidAge() ? " I'm " + AGE_EN[kidAge()] + " years old." : "")), vi: D.hello ? "Chào cả lớp! Tớ tên là …" : "Chào cả lớp! Tớ tên là …" + (kidAge() ? " Tớ " + AGE_VI[kidAge()] + " tuổi." : ""), extra: true });
      t.lines.forEach(function (l) { out.push({ who: "N", ic: l[0], html: l[1], vi: l[2] }); });
      if (t.type === "story") out.push({ who: "N", ic: "📕", html: "The end!", vi: "Hết truyện!", extra: true });
      else if (!t.own) out.push({ who: "N", ic: "🙇", html: "Thank you for listening!", vi: "Cảm ơn mọi người đã lắng nghe!", extra: true });
    }
    if (t.sub && window.PicTalk) out.forEach(function (g) { var r = PicTalk.subLine(g.html, g.vi, t.sub); g.html = r[0]; g.vi = r[1]; });
    out.forEach(function (g, k) { g.k = k; profFill(g); g.html = fill(g.html); g.say = plain(g.html); g.vi = ageVi(String(g.vi || "").replace(/\{name\}/g, nameOf()), g.say); });
    return out;
  }
  /* Bài nói dùng từ của Unit nào: tự dò từ trong kho từ (bỏ qua vài từ quá ngắn hay gặp như in, on, OK) */
  var SKIP = /^(in|on|under|ok|hi|name|i|it)$/i;
  var reCache = {};
  function wordRe(w) {
    var k = w.toLowerCase();
    return reCache[k] || (reCache[k] = new RegExp("(^|[^a-z'])" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+") + "(s|es)?(?![a-z])", "i"));
  }
  function usedUnits(r, t) {
    var txt = t.lines.map(function (l) { return plain(t.type === "compare" ? l[2] : l[1]); }).join(" | ");
    return r.units.filter(function (id) { var u = D.units[id]; return u && u.w.some(function (w) { return !SKIP.test(w[1]) && wordRe(w[1]).test(txt); }); });
  }
  function roleName(t, r) { return plain(fill((t.roles[r] || [])[1] || r)); }

  /* ---------- trạng thái ---------- */
  var cur = { r: null, ti: 0 };
  var RUN = { id: null, timers: [] };
  var ST = null, REC = { rec: null, chunks: [], url: null, stream: null };
  var canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);

  /* ---------- khung trang ----------
     Phần bài học chỉ có tiếng Anh. Tiếng Việt (gợi ý cho cô, nghĩa từng câu) chỉ nằm ở
     🗺️ Lộ trình và 🔒 Cẩm nang (#answers, khóa PIN). */
  function head() {
    $("#pTitle").innerHTML = D.title; $("#pLead").innerHTML = D.lead;
    var nav = $("#units");
    nav.insertAdjacentHTML("beforeend", '<a href="#lo-trinh" data-id="lo-trinh">🗺️ ' + esc(D.guideName || "Lộ trình") + "</a>" +
      D.reviews.map(function (r) { return '<a href="#' + r.id + '" data-id="' + r.id + '">' + r.ic + " " + esc(r.n) + "</a>"; }).join("") +
      (HW ? '<a href="#hw" data-id="hw">🏠 Homework</a>' +
        /* chuỗi bài của trang Bài tập về nhà (#hw-g1…): ẩn, chỉ hiện thay chuỗi Speaking khi đang mở bài tập một Unit */
        HW.units().map(function (g) { var u = D.units[g]; return '<a href="#hw-' + g + '" data-id="hw-' + g + '" data-hwu hidden>' + u.ic + " " + esc(u.n) + "</a>"; }).join("") : "") +
      '<a href="#answers" data-id="answers">🔒 Cẩm nang</a>');
  }
  /* thanh chọn bài đi theo trang đang mở: bài tập một Unit → chuỗi Unit của Bài tập; còn lại → chuỗi Speaking */
  function navMode(hw) {
    $$("#units a[data-id]").forEach(function (a) {
      var isHw = a.hasAttribute("data-hwu"), isRev = D.reviews.some(function (r) { return r.id === a.getAttribute("data-id"); });
      if (isHw) a.hidden = !hw; else if (isRev) a.hidden = hw;
    });
  }
  function unitLabel(id) { var u = D.units[id]; return u ? u.n : id; }

  /* guideLock:true — trang Lộ trình cho bé: chỉ có thẻ Unit có hình; lịch học (tiếng Việt) khóa PIN */
  function kidsGuide() {
    return '<style>.lg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin:14px 0 22px}' +
      '.lg-grid .lg-card{height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;justify-content:flex-start;display:flex;flex-direction:column;align-items:center;gap:4px;padding:14px 10px;border-radius:16px;background:var(--surface,#fff);border:2px solid var(--line,#ddd);text-decoration:none;color:inherit;text-align:center}' +
      '.lg-card:hover{border-color:var(--accent,#4a90d9)}.lg-card .lg-ic{font-size:2.4rem;line-height:1.1}.lg-card b{font-size:1.05rem}.lg-card .lg-t{display:block;font-size:.85rem;font-weight:600;opacity:.75;line-height:1.3}</style>' +
      '<div class="u-head"><span class="u-ic" aria-hidden="true">🗺️</span><div><h2>' + esc(D.guideTitle || "Lộ trình") + "</h2></div></div>" +
      '<div class="lg-grid">' + D.reviews.filter(function (r) { return !r.teach; }).map(function (r) {
        return '<a class="lg-card" href="#' + r.id + '"><span class="lg-ic" aria-hidden="true">' + r.ic + "</span><b>" + esc(r.n) + "</b><span class=\"lg-t\">" + esc(r.title || "") + "</span></a>";
      }).join("") + "</div>" + '<div id="guideBox"></div>';
  }
  function guide() {
    var rows = D.reviews.map(function (r) {
      return "<tr><td><a href=\"#" + r.id + "\">" + r.ic + " " + esc(r.n) + "</a></td><td>" + esc(r.when) + "</td><td>" + esc(r.span) + "</td><td>" +
        (r.tasks || (r.tl || []).map(function (x) { return { type: x[0], title: x[1] }; })).map(function (t) { return TYPES[t.type].ic + " " + esc(t.title); }).filter(function (x, i, a) { return a.indexOf(x) === i; }).join("<br>") + "</td></tr>";
    }).join("");
    var th = D.tableHead || ["Bài ôn", "Học sau", "Từ vựng của", "5 bài nói"];
    return '<div class="u-head"><span class="u-ic" aria-hidden="true">🗺️</span><div><div class="u-n">' + esc(D.guideName || "Lộ trình") + "</div><h2>" + esc(D.guideTitle || "Ôn tập nói") + "</h2>" +
      (D.guideSub === "" ? "" : '<div class="u-vi">' + esc(D.guideSub || "Cứ học xong vài Unit thì có một buổi ôn nói, gom lại toàn bộ từ đã học.") + "</div>") + "</div></div>" +
      '<div class="block sk-guide">' + D.guide + "</div>" +
      '<div class="block"><div class="b-head"><h3>' + esc(D.tableTitle || "Lịch ôn tập") + '</h3></div><div class="sk-tw"><table class="sk-t"><thead><tr>' + th.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" + rows + "</tbody></table></div></div>" +
      /* guideTypes: false = không hiện khối giải thích 5 kiểu bài nói */
      (D.guideTypes === false ? "" : '<div class="block"><div class="b-head"><h3>5 kiểu bài nói</h3></div><div class="sk-types">' +
      [["talk", "Hai bạn (hoặc cô và bé) hỏi – đáp. Bấm “Be A / Be B”: máy đọc vai kia, đến lượt bé thì máy chờ."],
        ["story", "Nhìn tranh kể lại một câu chuyện có mở đầu, rắc rối và kết thúc. Bé kể ở ngôi thứ ba: <i>He… She… The dog…</i>"],
        ["show", "Đứng trước lớp giới thiệu một thứ: đồ chơi, gia đình, con vật… Có câu chào và câu cảm ơn."],
        ["compare", "Hai bé đứng cạnh nhau, mỗi bé nói một bên. Câu ở giữa cả hai cùng nói. Luyện <i>but / too / both</i>."],
        ["me", "Bé kể chuyện của chính mình theo thứ tự: <i>First… Then… Finally…</i> Bé thay chi tiết thật của mình vào."]]
        .map(function (x) { var T = TYPES[x[0]]; return '<div class="sk-type"><span class="e" aria-hidden="true">' + T.ic + "</span><b>" + T.vi + "</b><small>" + T.en + "</small><p>" + x[1] + "</p></div>"; }).join("") +
      "</div></div>");
  }

  /* ---------- 📚 Word bank ----------
     Hai cách xem: 🗂️ Topics (mặc định) và 📘 Units (như cũ, theo từng Unit).
     Topics: kho từ chủ đề assets/wordbank.js (window.WORDBANK). Mỗi chủ đề hiện:
       ✓ từ đã học trong các Unit của bài ôn (giữ hình và nghĩa như trong bài và trong game, nhãn NEW cho Unit mới),
       💬 từ có trong 5 bài nói của bài ôn mà Unit chưa dạy,
       ➕ từ mở rộng của chủ đề (lọc theo khối: Mầm non ^1, Lớp 1 ^2, Lớp 4 ^3).
     Mỗi chủ đề có nút 🎮 Play: chơi Listen and choose / Look and choose / Memory / Say it với từ của chủ đề. */
  var WB = window.WORDBANK, WBT = null;
  var LV = { "mau-giao": 1, "lop-1": 2, "lop-4": 3 }[document.documentElement.getAttribute("data-grade")] || D.bankLevel || 3;
  var bkey = function (s) { return String(s).toLowerCase().replace(/[?!.,]+$/, "").replace(/\s+/g, " ").trim(); };
  /* từ ngắn, hay gặp hoặc nhiều nghĩa: không dò trong bài nói */
  var LSTOP = /^(it|can|he|she|name|top|match|fall|point|watch|light|kind|fine|good|nice|like|love|live|go|may|march|cook|slide|swing|bank|glass|glasses|cool|kid|fly|times|more|less|same|first|second|third|half|total|sum|even|odd|add|count|sink|man|hi|bye|on|in|up|down|yes|no|what|who|where|why|shake|wave|open|close|give|hot|cold|big|small|long|short|tall|little|many|new|old|fun)$/;
  function wbParse() {
    if (WBT || !WB) return WBT;
    var keys = {};
    WBT = { keys: keys, sections: WB.sections.map(function (s) {
      return { id: s.id, ic: s.ic, en: s.en, vi: s.vi, topics: s.topics.map(function (t, ti) {
        var w = String(t.w).split(";").map(function (x) {
          var m = x.trim().match(/^(\S+) (.+?)=(.+?)(?:\^(\d))?$/); if (!m) return null;
          var o = { ic: m[1], w: m[2], vi: m[3], lv: +(m[4] || 1), k: bkey(m[2]) }; keys[o.k] = o; return o;
        }).filter(Boolean);
        return { id: s.id + "-" + ti, ic: t.ic, en: t.en, vi: t.vi, nm: !!t.nm, w: w };
      }) };
    }) };
    return WBT;
  }
  /* từ của Unit → từ trong kho chủ đề (thử cả dạng số ít: leaves → leaf, hands → hand) */
  function wbFind(k) {
    var K = WBT.keys, c = [k, k.replace(/ies$/, "y"), k.replace(/ves$/, "f"), k.replace(/es$/, ""), k.replace(/s$/, "")];
    for (var i = 0; i < c.length; i++) if (K[c[i]]) return c[i];
    return null;
  }
  function bankData(r) {
    if (r._wb) return r._wb;
    var learned = {}, said = {}, other = [], n = 0;
    r.units.forEach(function (id) {
      var u = D.units[id]; if (!u) return; var isNew = r.fresh.indexOf(id) >= 0;
      u.w.forEach(function (w) {
        var k = wbFind(bkey(w[1]));
        if (!k) { if (!other.some(function (x) { return x.w === w[1]; })) other.push({ ic: w[0], w: w[1], vi: w[2] || "", fresh: isNew }); return; }
        if (learned[k]) { if (isNew) learned[k].fresh = true; return; }
        learned[k] = { ic: w[0], w: w[1], vi: w[2] || "", fresh: isNew }; n++;
      });
    });
    /* dò từ trong bài nói: cụm dài trước, gặp rồi thì xóa khỏi câu để từ ngắn không bị tính lại (ice cream ≠ ice, sea turtle ≠ sea) */
    var txt = r.tasks.map(function (t) { return t.lines.map(function (l) { return plain(t.type === "compare" ? l[2] : l[1]); }).join(" | "); }).join(" | ");
    var cut = function (w) { var re = new RegExp(wordRe(w).source, "gi"), hit = re.test(txt); if (hit) txt = txt.replace(re, "$1 # "); return hit; };
    var byLen = function (a, b) { return b.length - a.length; };
    var cand = {};
    WBT.sections.forEach(function (s) { s.topics.forEach(function (t) { if (!t.nm) t.w.forEach(function (x) { cand[x.k] = x.w; }); }); });
    Object.keys(learned).forEach(function (k) { cand[k] = learned[k].w; });
    Object.keys(cand).sort(byLen).forEach(function (k) {
      if (learned[k]) { cut(cand[k]); return; }
      if (k.length >= 3 && !LSTOP.test(k) && cut(cand[k])) said[k] = 1;
    });
    return (r._wb = { learned: learned, said: said, other: other, n: n + other.length });
  }
  /* các từ của một chủ đề cho bài ôn r: đã học → có trong bài nói → mở rộng */
  function topicWords(r, t, withMore) {
    var B = bankData(r), a = [], b = [], c = [], seen = {};
    t.w.forEach(function (x) {
      var L = B.learned[x.k]; if (seen[x.k]) return; seen[x.k] = 1;
      if (L) a.push({ ic: L.ic, w: L.w, vi: L.vi, st: "l", fresh: L.fresh });
      else if (B.said[x.k]) b.push({ ic: x.ic, w: x.w, vi: x.vi, st: "s" });
      else if (withMore && x.lv <= LV) c.push({ ic: x.ic, w: x.w, vi: x.vi, st: "m" });
    });
    return a.concat(b, c);
  }
  /* Màn hình của bé (bước 👂 Listen) cho dễ hiểu:
     - mặc định chỉ hiện TỪ CỦA BÀI (view "lesson"): từ của Unit mới (fresh) và từ có trong bài nói, xếp theo nhóm nhỏ
       (Numbers 0–10, Numbers 11–20…); NEW ghi một lần ở tên nhóm; không có số đếm, chấm, chú thích;
     - ➕ More words (mặc định tắt): thêm từ mở rộng của các nhóm đang hiện;
     - 🗂️ All topics (view "all"): lưới mọi chủ đề, chọn một chủ đề để xem các từ đã học của nó;
     - xem từ theo Unit thì nằm trong 📒 Cẩm nang (khóa PIN) cho cô và ba mẹ. */
  var BK = { view: "lesson", sec: null, more: false, shown: {} };
  function wbChip(x) {
    return '<button class="sk-chip wb-c ' + x.st + '" type="button" data-say="' + esc(x.w) + '"><span class="ic" aria-hidden="true">' + icon(x.ic) + "</span>" + esc(x.w) +
      vi(x.vi, true) + "</button>";
  }
  /* các từ hiện trong một nhóm: view "lesson" chỉ lấy từ mới của bài và từ có trong bài nói (+ từ mở rộng khi bật More words) */
  function shownWords(r, t) { return BK.shown[t.id] ? BK.shown[t.id].W : topicWords(r, t, BK.more); }
  function wbBlock(t, W, play) {
    var pics = {}; W.forEach(function (x) { pics[x.ic] = 1; });
    BK.shown[t.id] = { t: t, W: W }; /* 🎮 Play chơi đúng các từ đang hiện trong nhóm */
    return '<div class="wb-topic" id="wb-' + t.id + '"><div class="wb-th"><div><b>' + esc(t.en) + "</b>" + /* không có hình ở tên nhóm: hình đã có trên từng từ */
      (W.some(function (x) { return x.fresh; }) ? ' <span class="sk-new">NEW</span>' : "") + vi(t.vi) + "</div>" +
      (play && Object.keys(pics).length >= 4 ? '<button class="btn wb-play" type="button" data-wb="play" data-t="' + t.id + '"><span class="wb-pi" aria-hidden="true">🎮</span> Play' + vi("Chơi", true) + "</button>" : "") + "</div>" +
      '<div class="sk-chips">' + W.map(wbChip).join("") + "</div></div>";
  }
  function wbBar() {
    return '<div class="wb-bar">' +
      '<button class="chip" type="button" data-wb="more" aria-pressed="' + BK.more + '">➕ More words' + vi("Thêm từ mở rộng", true) + "</button>" +
      (BK.view === "all" ? (BK.none ? "" : '<button class="chip" type="button" data-wb="view" data-v="lesson">📖 Lesson words' + vi("Từ của bài", true) + "</button>")
        : '<button class="chip" type="button" data-wb="view" data-v="all">🗂️ All topics' + vi("Tất cả chủ đề", true) + "</button>") + "</div>";
  }
  function lessonView(r) {
    /* nhóm có từ mới của bài: hiện đủ cả nhóm (cả từ đã học ở bài trước, vd. one…nine cạnh zero, ten);
       từ lẻ chỉ có trong bài nói (star, cookie…): gom một nhóm 💬 ở cuối, không rải thành nhiều nhóm một từ */
    /* nhóm chỉ có MỘT từ mới (vd. "body" trong bài Toán) thì không kéo cả nhóm Body parts vào: từ đó vào 📌 Other words */
    var B = bankData(r), html = "", seen = {}, talk = [], lone = [];
    var fresh = function (x) { return !seen[x.w] && (seen[x.w] = 1); };
    var isNew = function (x) { return x.fresh; };
    WBT.sections.forEach(function (s) { s.topics.forEach(function (t) {
      var W = topicWords(r, t, BK.more).filter(function (x) { return !seen[x.w]; });
      if (W.filter(isNew).length >= 2) { W = W.filter(fresh); html += wbBlock(t, W, true); return; }
      W.forEach(function (x) { if (x.fresh) lone.push(x); else if (x.st === "s") talk.push(x); });
    }); });
    talk = talk.filter(fresh);
    if (talk.length) html += wbBlock({ id: "talk", ic: "💬", en: "Words in our talks", vi: "Từ có trong bài nói" }, talk, true);
    var oth = lone.concat(B.other.filter(isNew).map(function (x) { return { ic: x.ic, w: x.w, vi: x.vi, st: "l", fresh: true }; })).filter(fresh);
    if (oth.length) html += wbBlock({ id: "other", ic: "📌", en: "Other words", vi: "Từ khác trong bài" }, oth, true);
    if (!html) { BK.view = "all"; BK.none = true; return topicView(r); } /* bài không có từ mới, không có từ trong bài nói: mở luôn tất cả chủ đề */
    return html + wbBar();
  }
  function unitGroups(r) {
    return r.units.map(function (id) {
      var u = D.units[id]; if (!u) return "";
      var isNew = r.fresh.indexOf(id) >= 0;
      return '<details class="sk-ug' + (isNew ? " new" : "") + '"' + (isNew ? " open" : "") + '><summary><span aria-hidden="true">' + u.ic + "</span> <b>" + esc(u.n) + "</b> " + esc(u.en) +
        (isNew ? ' <span class="sk-new">NEW</span>' : "") + ' <span class="muted">· ' + u.w.length + "</span>" + vi(u.vi, true) + "</summary>" +
        '<div class="sk-chips">' + u.w.map(function (w) {
          return '<button class="sk-chip" type="button" data-say="' + esc(w[1]) + '"><span class="ic" aria-hidden="true">' + icon(w[0]) + "</span>" + esc(w[1]) + vi(w[2], true) + "</button>";
        }).join("") + "</div></details>";
    }).join("");
  }
  function topicView(r) {
    var B = bankData(r);
    var secs = WBT.sections.map(function (s) {
      var got = 0, fresh = 0;
      s.topics.forEach(function (t) { topicWords(r, t, false).forEach(function (x) { got++; if (x.fresh) fresh++; }); });
      return { s: s, got: got, fresh: fresh };
    });
    if (B.other.length) secs.push({ s: { id: "other", ic: "📌", en: "Other words", vi: "Từ khác trong bài", topics: [] }, got: B.other.length, fresh: B.other.filter(function (x) { return x.fresh; }).length });
    if (!BK.sec || !secs.some(function (x) { return x.s.id === BK.sec; })) {
      var best = secs.slice().sort(function (a, b) { return b.fresh - a.fresh || b.got - a.got; })[0]; BK.sec = best.s.id;
    }
    var cs = secs.filter(function (x) { return x.s.id === BK.sec; })[0].s;
    var html = wbBar() + '<div class="wb-secs">' + secs.map(function (x) {
      return '<button class="wb-sec" type="button" data-wb="sec" data-id="' + x.s.id + '" aria-pressed="' + (x.s.id === BK.sec) + '"><span class="e" aria-hidden="true">' + x.s.ic + "</span><b>" + esc(x.s.en) + "</b>" + vi(x.s.vi) + "</button>";
    }).join("") + "</div>";
    if (cs.id === "other") return html + wbBlock({ id: "other", ic: "📌", en: "Other words", vi: "Từ khác trong bài" }, B.other.map(function (x) { return { ic: x.ic, w: x.w, vi: x.vi, st: "l", fresh: x.fresh }; }), false);
    var shown = 0;
    html += cs.topics.map(function (t) {
      var W = shownWords(r, t); if (!W.length) return "";
      shown++;
      return wbBlock(t, W, true);
    }).join("");
    if (!shown) html += '<p class="muted wb-empty">No words yet. Tap ➕ More words!' + vi("Chưa có từ đã học. Bấm ➕ More words để xem thêm từ.") + "</p>";
    return html;
  }
  function bankInner(r) { BK.shown = {}; return !wbParse() ? unitGroups(r) : BK.view === "all" ? topicView(r) : lessonView(r); }
  function bank(r) {
    return { cls: "sk-bank", id: "wbank", body:
      '<p class="muted sk-hint">Tap a word to hear it. Use these words in your talk!</p><div id="wbBody">' + bankInner(r) + "</div>" +
      '<div class="wb-game" id="wbGame" hidden></div>' };
  }
  function bankRefresh() {
    var el = $("#wbBody"); if (!el || !cur.r) return;
    el.innerHTML = bankInner(cur.r);
    var g = $("#wbGame"); if (g) { g.hidden = true; g.innerHTML = ""; } if (G && G.wb) G = null;
  }
  function wbTopic(id) { var t = null; WBT.sections.forEach(function (s) { s.topics.forEach(function (x) { if (x.id === id) t = x; }); }); return t; }
  function bankPlay(id) {
    var t = BK.shown[id] ? BK.shown[id].t : wbTopic(id), box = $("#wbGame"); if (!t || !box || !cur.r) return;
    GP = shownWords(cur.r, t).map(function (x) { return { ic: x.ic, w: x.w, vi: x.vi, ex: "", exVi: "", st: x.st }; });
    box.hidden = false;
    box.innerHTML = '<div class="wb-gh"><span class="e" aria-hidden="true">' + icon(t.ic) + "</span><h4>🎮 " + esc(t.en) + vi(t.vi, true) + '</h4><button class="btn" type="button" data-wb="gclose">✕</button></div>' +
      '<div class="sk-gtabs wb-gtabs">' + GAMES.filter(function (g) { return g[0] !== "fill" && (g[0] !== "kg-shadow" || KidGames.list([], { words: GP.map(function (x) { return [x.ic, x.w]; }), icon: icon }).some(function (k) { return k[0] === "shadow"; })) && (g[0].indexOf("wg-") !== 0 || (WG_YOUNG && g[0] !== "wg-metro")) && g[0].indexOf("mg-") !== 0; }).map(function (g) {
        return '<button class="chip gt" type="button" data-g="start" data-wbp="1" data-gt="' + g[0] + '" aria-pressed="false"><span class="e" aria-hidden="true">' + g[1] + "</span><small>" + g[2] + "</small></button>";
      }).join("") + '</div><div class="sk-gbox" id="wbGameBox"></div>';
    var tc = $("#wb-" + id); if (tc) tc.insertAdjacentElement("afterend", box);
    gameStart("memory", true); /* trò mở sẵn của 🎮 Play trong Word bank (Listen and choose đã bỏ) */
    box.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-wb]"); if (!b || !cur.r) return;
    var a = b.getAttribute("data-wb");
    if (a === "view") { BK.view = b.getAttribute("data-v"); bankRefresh(); var wb = $("#wbBody"); if (wb) wb.scrollIntoView({ block: "start", behavior: "smooth" }); }
    if (a === "sec") { BK.sec = b.getAttribute("data-id"); bankRefresh(); }
    if (a === "more") { BK.more = !BK.more; bankRefresh(); }
    if (a === "play") bankPlay(b.getAttribute("data-t"));
    if (a === "gclose") { var g = $("#wbGame"); if (g) { g.hidden = true; g.innerHTML = ""; } G = null; if (hasSpeech) speechSynthesis.cancel(); }
  });

  var MODE_VI = { listen: "Nghe mẫu", roleA: "Con nói phần này", roleB: "Con nói phần này", repeat: "Nghe rồi nói theo", self: "Tự nói, chữ được ẩn", stage: "Lên sân khấu nói cho cả lớp" };
  function modeBtns(t) {
    var m = [["listen", "👂", "Listen", "Listen and look"]];
    if (t.type === "talk") m.push(["roleA", t.roles.A[0], "Be " + roleName(t, "A"), "You say " + roleName(t, "A") + "'s part"], ["roleB", t.roles.B[0], "Be " + roleName(t, "B"), "You say " + roleName(t, "B") + "'s part"]);
    else m.push(["repeat", "🦜", "Repeat", "Listen and say it"]);
    m.push(["self", "🙈", "Say it alone", "Look at the pictures"], ["stage", "🌟", "On stage!", "Speak to the class"]);
    return '<div class="sp-modes">' + m.map(function (x) {
      return '<button class="sp-mode m-' + x[0] + '" type="button" data-sk="' + x[0] + '" aria-pressed="false"><span class="e" aria-hidden="true">' + x[1] + "</span><b>" + esc(x[2]) + "</b><small>" + esc(x[3]) + vi(MODE_VI[x[0]]) + "</small></button>";
    }).join("") + "</div>";
  }

  /* Song ngữ cho phụ huynh: <span class="vi-t"> bị ẩn (speaking.css), chỉ hiện khi bật nút 🇻🇳 Song ngữ (assets/bilingual.js). */
  function vi(t, inl) { return t ? '<span class="vi-t' + (inl ? " in" : "") + '" lang="vi">' + escB(t) + "</span>" : ""; }
  function escB(t) { return esc(t).replace(/&lt;(\/?)b&gt;/g, "<$1b>"); } /* nghĩa có từ in đậm <b>…</b> thì hiện đậm, không hiện chữ <b> */
  function lineBody(g) {
    return '<span class="sk-txt">' + g.html + "</span>" + vi(g.vi) + '<span class="sk-turn" aria-hidden="true">🎤 Your turn!<i></i></span>';
  }
  function content(t, L) {
    if (t.type === "talk") {
      return '<div class="sk-chat">' + L.map(function (g) {
        var R = t.roles[g.who] || ["🙂", g.who];
        return '<button class="sk-ln sk-bub side-' + g.who + '" type="button" data-k="' + g.k + '"><span class="sk-av" aria-hidden="true">' + R[0] + '</span><span class="sk-bb"><span class="sk-who">' + esc(roleName(t, g.who)) + "</span>" +
          (g.ic ? '<span class="sk-pic" aria-hidden="true">' + icon(g.ic) + "</span>" : "") + lineBody(g) + "</span></button>";
      }).join("") + "</div>";
    }
    if (t.type === "story") {
      return '<div class="sk-comic">' + L.map(function (g, k) {
        return '<button class="sk-ln sk-panel' + (g.extra ? " end" : "") + '" type="button" data-k="' + g.k + '"><span class="sk-pn">' + (g.extra ? "★" : k + 1) + '</span><span class="sk-art" aria-hidden="true">' + icon(g.ic) + "</span>" + lineBody(g) + "</button>";
      }).join("") + "</div>";
    }
    if (t.type === "show") {
      return '<div class="sk-board">' + L.map(function (g) {
        return '<button class="sk-ln sk-card' + (g.extra ? " wide" : "") + '" type="button" data-k="' + g.k + '"><span class="sk-art" aria-hidden="true">' + icon(g.ic) + '</span><span class="sk-body">' + lineBody(g) + "</span></button>";
      }).join("") + "</div>";
    }
    if (t.type === "me") {
      return '<ol class="sk-steps">' + L.map(function (g, k) {
        return '<li><button class="sk-ln sk-step' + (g.extra ? " end" : "") + '" type="button" data-k="' + g.k + '"><span class="sk-dot">' + (g.extra ? "★" : k + 1) + '</span><span class="sk-art" aria-hidden="true">' + icon(g.ic) + '</span><span class="sk-body">' + lineBody(g) + "</span></button></li>";
      }).join("") + "</ol>";
    }
    /* compare: hai cột, câu chung (B) nằm giữa */
    var html = '<div class="sk-vs"><div class="sk-side L"><span class="sk-art" aria-hidden="true">' + icon(t.left[0]) + "</span><b>" + fill(t.left[1]) + '</b></div><span class="sk-vs-x" aria-hidden="true">VS</span>' +
      '<div class="sk-side R"><span class="sk-art" aria-hidden="true">' + icon(t.right[0]) + "</span><b>" + fill(t.right[1]) + "</b></div></div><div class=\"sk-cmp\">";
    var cell = function (g) { return '<button class="sk-ln sk-cell side-' + g.who + '" type="button" data-k="' + g.k + '"><span class="sk-art" aria-hidden="true">' + icon(g.ic) + '</span><span class="sk-body">' + lineBody(g) + "</span></button>"; };
    for (var i = 0; i < L.length; i++) {
      var g = L[i];
      if (g.who === "B") html += '<div class="sk-both">' + cell(g) + "</div>";
      else if (g.who === "L" && L[i + 1] && L[i + 1].who === "R") { html += cell(g) + cell(L[i + 1]); i++; }
      else html += g.who === "R" ? '<span></span>' + cell(g) : cell(g) + "<span></span>";
    }
    return html + "</div>";
  }

  function extras(t) {
    var h = "";
    if (t.swap && t.swap.length) h += '<div class="sk-x sk-swap"><h4>🔄 Make it yours!' + vi("Đổi từ in đậm để thành bài của con", true) + '</h4><p class="muted">Change the words. Make it your talk!</p><ul>' +
      t.swap.map(function (s) { return "<li>" + fill(s) + "</li>"; }).join("") + "</ul></div>";
    if (t.ask && t.ask.length) h += '<div class="sk-x sk-ask"><h4>❓ Teacher asks' + vi("Cô hỏi, con tự trả lời", true) + '</h4><p class="muted">Answer in your own words.</p><ul>' +
      t.ask.map(function (s) { var q = fill(s); return '<li><button class="sk-q" type="button" data-say="' + esc(plain(q)) + '">🔊</button> ' + q + "</li>"; }).join("") + "</ul></div>";
    return h ? '<div class="sk-xs">' + h + "</div>" : "";
  }

  /* Nhóm Level: các bài liền nhau có cùng group (vd. "speech") dùng chung một tab, chọn Level bằng nút trong bài.
     Mỗi bài trong nhóm ghi thêm level:"🌱 Level 1" (tên nút) và levelNote (dòng nhỏ dưới nút). */
  var tabNo = 0;
  function sameGroup(r, a, b) { var x = r.tasks[a], y = r.tasks[b]; return a === b || !!(x && y && x.group && x.group === y.group); }
  function groupOf(r, ti) { var out = []; r.tasks.forEach(function (t, k) { if (sameGroup(r, ti, k)) out.push(k); }); return out; }
  function nextTi(r, ti) { var j = ti + 1; while (j < r.tasks.length && sameGroup(r, ti, j)) j++; return j < r.tasks.length ? j : -1; }
  function prevTi(r, ti) { var j = ti - 1; while (j >= 0 && sameGroup(r, ti, j)) j--; if (j < 0) return -1; return groupOf(r, j)[0]; }
  function levelBar(r, ti) {
    var g = groupOf(r, ti); if (g.length < 2) return "";
    return '<div class="sk-lvs" role="group" aria-label="Level">' + g.map(function (k) {
      var t = r.tasks[k];
      return '<button class="sk-lv" type="button" data-lv="' + k + '" aria-pressed="' + (k === ti) + '"><b>' + esc(t.level || "Level") + "</b>" + (t.levelNote ? "<small>" + esc(t.levelNote) + "</small>" : "") + "</button>";
    }).join("") + "</div>";
  }

  /* ---------- 🎲 Math Maker: bài nói Toán tự sinh, cô chọn phép tính và đồ vật, bấm 🎲 ra đề mới ----------
     Trong reviews: { type:"talk", gen:"math", title:"Math Maker", ops:["count","cmp","order","add","sub"] } */
  var MG = {
    ops: [["count", "🔢", "Count", "Đếm"], ["cmp", "⚖️", "> < =", "So sánh"], ["order", "↔️", "Before / after", "Trước / sau"], ["add", "➕", "Plus", "Cộng"], ["sub", "➖", "Minus", "Trừ"], ["mul", "✖️", "Times", "Nhân"], ["div", "➗", "Divide", "Chia"], ["tens", "🔟", "Tens and ones", "Chục và đơn vị"]],
    things: [
      ["🍎", "apple", "apples", "quả", "táo", "eat"], ["🍌", "banana", "bananas", "quả", "chuối", "eat"], ["🍊", "orange", "oranges", "quả", "cam", "eat"],
      ["🍪", "cookie", "cookies", "cái", "bánh quy", "eat"], ["🐱", "cat", "cats", "con", "mèo", "run"], ["🐶", "dog", "dogs", "con", "chó", "run"],
      ["🦆", "duck", "ducks", "con", "vịt", "swim"], ["🐦", "bird", "birds", "con", "chim", "fly"], ["🐸", "frog", "frogs", "con", "ếch", "hop"],
      ["🎈", "balloon", "balloons", "quả", "bóng bay", "fly"], ["🚗", "car", "cars", "chiếc", "ô tô", "drive"], ["✏️", "pencil", "pencils", "cái", "bút chì", "give"]
    ],
    en: (function () {
      var o = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"],
        t = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
      for (var n = 20; n < 100; n++) o.push(t[Math.floor(n / 10)] + (n % 10 ? "-" + o[n % 10] : ""));
      o.push("one hundred"); return o;
    })(),
    vi: (function () {
      var o = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười"];
      for (var n = 11; n < 100; n++) {
        var t = Math.floor(n / 10), u = n % 10;
        o.push((t === 1 ? "mười" : o[t] + " mươi") + (u === 0 ? "" : u === 5 ? " lăm" : u === 1 && t > 1 ? " mốt" : " " + o[u]));
      }
      o.push("một trăm"); return o;
    })(),
    go: { eat: ["We eat {n}.", "Mình ăn {n}."], run: ["{n} {v} away.", "{n} chạy mất."], swim: ["{n} {v} away.", "{n} bơi đi mất."], fly: ["{n} {v} away.", "{n} bay mất."],
      hop: ["{n} {v} away.", "{n} nhảy đi mất."], drive: ["{n} {v} away.", "{n} chạy đi mất."], give: ["We give away {n}.", "Mình cho đi {n}."] }
  };
  var rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  function mathGen(t) {
    var o = t.opt || (t.opt = { ops: (t.ops || ["count", "cmp", "add", "sub"]).slice(), th: "mix" });
    var ops = o.ops.length ? o.ops : ["count"], L = [], used = {};
    var pick = function () {
      if (o.th !== "mix") return MG.things.filter(function (x) { return x[0] === o.th; })[0];
      var free = MG.things.filter(function (x) { return !used[x[0]]; }); var x = free[rnd(0, free.length - 1)]; used[x[0]] = 1; return x;
    };
    var E = MG.en, V = MG.vi;
    var nm = function (x, n) { return E[n] + " " + (n === 1 ? x[1] : x[2]); };
    var nv = function (x, n) { return V[n] + " " + x[3] + " " + x[4]; };
    var A = function (h, v, ic) { L.push(["A", h, v, ic]); }, B = function (h, v, ic) { L.push(["B", h, v, ic]); };
    var order = ops.slice().sort(function () { return Math.random() - 0.5; });
    for (var q = 0; q < Math.min(6, Math.max(4, ops.length)); q++) {
      var op = order[q % order.length], x = pick(), p = x[0], a, b;
      if (op === "count") {
        a = rnd(2, 10);
        A("<b>How many</b> " + x[2] + " are there?", "Có bao nhiêu " + x[3] + " " + x[4] + "?", "m:" + p + "*" + a);
        B("Let me <b>count</b>… There are " + nm(x, a) + "!", "Để con đếm… Có " + nv(x, a) + " ạ!", "m:" + p + "*" + a + " = n:" + a);
      } else if (op === "cmp") {
        a = rnd(1, 10); b = Math.random() < 0.2 ? a : rnd(1, 10);
        var s = a > b ? ">" : a < b ? "<" : "=";
        A("Look at " + E[a] + " and " + E[b] + ". Is " + E[a] + " <b>greater than</b>, <b>less than</b> or <b>equal to</b> " + E[b] + "?",
          "Nhìn số " + V[a] + " và số " + V[b] + ". " + cap(V[a]) + " lớn hơn, bé hơn hay bằng " + V[b] + "?", "m:" + p + "*" + a + " ❓ " + p + "*" + b);
        B(s === ">" ? cap(E[a]) + " is <b>greater than</b> " + E[b] + "!" : s === "<" ? cap(E[a]) + " is <b>less than</b> " + E[b] + "!" : cap(E[a]) + " is <b>equal to</b> " + E[b] + ". They're <b>the same</b>!",
          s === ">" ? cap(V[a]) + " lớn hơn " + V[b] + " ạ!" : s === "<" ? cap(V[a]) + " bé hơn " + V[b] + " ạ!" : cap(V[a]) + " bằng " + V[b] + " ạ. Bằng nhau!",
          "m:" + p + "*" + a + " " + s + " " + p + "*" + b);
      } else if (op === "order") {
        if (Math.random() < 0.5) {
          a = rnd(0, 9);
          A("Which number comes <b>after</b> " + E[a] + "?", "Số nào đứng liền sau số " + V[a] + "?", "m:n:" + a + " ➡️ ❓");
          B(cap(E[a + 1]) + " comes after " + E[a] + ".", "Số " + V[a + 1] + " đứng liền sau số " + V[a] + " ạ.", "m:n:" + a + " ➡️ n:" + (a + 1));
        } else {
          a = rnd(1, 10);
          A("Which number comes <b>before</b> " + E[a] + "?", "Số nào đứng liền trước số " + V[a] + "?", "m:❓ ⬅️ n:" + a);
          B(cap(E[a - 1]) + " comes before " + E[a] + ".", "Số " + V[a - 1] + " đứng liền trước số " + V[a] + " ạ.", "m:n:" + (a - 1) + " ⬅️ n:" + a);
        }
      } else if (op === "add") {
        a = rnd(1, 6); b = rnd(1, 10 - a);
        A("There " + (a === 1 ? "is " : "are ") + nm(x, a) + ". Here " + (b === 1 ? "is " : "are ") + E[b] + " more. How many " + x[2] + " <b>altogether</b>?",
          "Có " + nv(x, a) + ". Thêm " + V[b] + " " + x[3] + " nữa. Tất cả có bao nhiêu " + x[3] + " " + x[4] + "?", "m:" + p + "*" + a + " + " + p + "*" + b + " = ❓");
        B(cap(E[a]) + " <b>plus</b> " + E[b] + " <b>equals</b> " + E[a + b] + ". " + cap(nm(x, a + b)) + "!",
          cap(V[a]) + " cộng " + V[b] + " bằng " + V[a + b] + ". " + cap(nv(x, a + b)) + " ạ!", "m:" + p + "*" + a + " + " + p + "*" + b + " = n:" + (a + b));
      } else if (op === "mul") {
        a = rnd(2, 5); b = rnd(2, 5); var grp = [];
        for (var i = 0; i < a; i++) grp.push(p + "*" + b);
        A("There are " + E[a] + " groups. Each group has " + nm(x, b) + ". How many " + x[2] + " <b>altogether</b>?",
          "Có " + V[a] + " nhóm, mỗi nhóm có " + nv(x, b) + ". Tất cả có bao nhiêu " + x[3] + " " + x[4] + "?", "m:" + grp.join(" ") + " = ❓");
        B(cap(E[a]) + " <b>times</b> " + E[b] + " equals " + E[a * b] + ". " + cap(nm(x, a * b)) + "!",
          cap(V[a]) + " nhân " + V[b] + " bằng " + V[a * b] + ". " + cap(nv(x, a * b)) + " ạ!", "m:" + grp.join(" ") + " = n:" + (a * b));
      } else if (op === "div") {
        b = rnd(2, 4); var each = rnd(2, 5), tot = b * each, gq = [];
        for (var j = 0; j < b; j++) gq.push(p + "*" + each);
        A("Let's put " + nm(x, tot) + " into " + E[b] + " equal groups. How many " + x[2] + " are in <b>each group</b>?",
          "Mình chia " + nv(x, tot) + " thành " + V[b] + " nhóm bằng nhau. Mỗi nhóm có mấy " + x[3] + "?", "m:" + p + "*" + tot + " ➗ n:" + b + " = ❓");
        B(cap(E[tot]) + " <b>divided by</b> " + E[b] + " equals " + E[each] + ". There are " + nm(x, each) + " in each group!",
          cap(V[tot]) + " chia " + V[b] + " bằng " + V[each] + ". Mỗi nhóm có " + nv(x, each) + " ạ!", "m:" + gq.join(" ") + " = n:" + each);
      } else if (op === "tens") {
        a = rnd(1, 9); b = rnd(1, 9); var N = a * 10 + b;
        A("Look at the sticks. How many <b>tens</b> and how many <b>ones</b>?", "Nhìn các que tính nhé. Có mấy chục và mấy đơn vị?", "m:🔟*" + a + " 🟡*" + b);
        B(cap(E[a]) + (a === 1 ? " ten" : " tens") + " and " + E[b] + (b === 1 ? " one" : " ones") + " make " + E[N] + "!",
          cap(V[a]) + " chục và " + V[b] + " đơn vị là " + V[N] + " ạ!", "m:🔟*" + a + " + 🟡*" + b + " = n:" + N);
      } else {
        a = rnd(3, 10); b = rnd(1, a - 1);
        var g = MG.go[x[5]], vb = { run: "run", swim: "swim", fly: "fly", hop: "hop", drive: "drive" }[x[5]] || "";
        if (b === 1) vb = vb === "fly" ? "flies" : vb + "s";
        var goEn = g[0].replace("{n}", E[b]).replace("{v}", vb), goVi = g[1].replace("{n}", V[b] + " " + x[3]);
        A("There are " + nm(x, a) + ". " + cap(goEn) + " How many are <b>left</b>?",
          "Có " + nv(x, a) + ". " + cap(goVi) + " Còn lại mấy " + x[3] + "?", "m:" + p + "*" + (a - b) + " " + p + "/" + b + " = ❓");
        B(cap(E[a]) + " <b>minus</b> " + E[b] + " equals " + E[a - b] + ". " + cap(nm(x, a - b)) + (a - b === 1 ? " is" : " are") + " left!",
          cap(V[a]) + " trừ " + V[b] + " bằng " + V[a - b] + ". Còn lại " + nv(x, a - b) + " ạ!", "m:" + p + "*" + (a - b) + " " + p + "/" + b + " = n:" + (a - b));
      }
    }
    A("Great job, {name}! You're a math star!", "Giỏi lắm, {name}! Con là ngôi sao toán học!", "⭐");
    t.lines = L;
  }
  function mgBar(t) {
    var o = t.opt, chip = function (k, v, on, ic, en, vv) { return '<button class="sk-mg-c" type="button" data-mg="' + k + '" data-v="' + esc(v) + '" aria-pressed="' + on + '">' + ic + (en ? " " + esc(en) : "") + (vv ? vi(vv) : "") + "</button>"; };
    return '<div class="sk-mg"><div class="sk-mg-r">' + MG.ops.map(function (x) { return chip("op", x[0], o.ops.indexOf(x[0]) >= 0, x[1], x[2], x[3]); }).join("") + "</div>" +
      '<div class="sk-mg-r">' + chip("th", "mix", o.th === "mix", "🎲", "Mix", "Trộn") + MG.things.map(function (x) { return chip("th", x[0], o.th === x[0], x[0], "", ""); }).join("") + "</div>" +
      '<button class="btn primary sk-mg-new" type="button" data-mg="new">🎲 New questions' + vi("Đổi đề mới", true) + "</button></div>";
  }
  /* Các bước chuẩn bị bài nói (sinh bài Toán, thêm bài Lớp 4, bài tự dựng, xếp theo độ khó) chạy cho TỪNG bài trong prep(r):
     bài có tasks ngay trong trang thì chạy lúc mở trang; bài để ở file riêng (tf) thì chạy khi file đó tải xong (xem needTasks). */
  function prepMath(r) { (r.tasks || []).forEach(function (t) { if (t.gen === "math") mathGen(t); }); }
  /* Bài Show and tell tự dựng cho các Unit mới của mỗi bài (cô dặn 2026-12-05, theo khuôn Mầm non):
     Mầm non lấy mẫu câu Picture talk (PicTalk.speeches); Lớp 1 lấy câu ví dụ của từng từ; Lớp 4 lấy mẫu câu p của Unit.
     Mở đầu "Today, I'm going to tell you about <chủ đề>." Bài chỉ có một Unit mới thì đủ 7 bài nói, nhiều Unit thì 2–3 bài mỗi Unit. */
  function topicOf(U) {
    var en = String(U.en || "").replace(/[!?.]+$/, "").split(/[:!?]/)[0].trim(), low = en.charAt(0).toLowerCase() + en.slice(1);
    if (/^(in|at|on|under|around|out|after|before|with)\b/i.test(en)) low = "what I do " + low.toLowerCase();
    else if (/^(my|our|the|a|an)\b/i.test(en)) low = low.toLowerCase();
    return ["Today, I'm going to tell you about " + low + ".", "Hôm nay tớ sẽ kể cho mọi người nghe về " + String(U.vi || "").toLowerCase() + "."];
  }
  function autoSpeeches(id, want) {
    var U = D.units[id]; if (!U) return [];
    var ic = {}; (U.w || []).forEach(function (w) { if (!ic[w[1]]) ic[w[1]] = w[0]; });
    if (window.PicTalk && PicTalk.speeches && (window.PICTALK || {})[id]) return PicTalk.speeches(id, function (w) { return ic[w] || U.ic; }, want).map(function (s) { return { t: s.t, lines: [[U.ic, s.intro[0], s.intro[1]]].concat(s.lines) }; });
    var all = [];
    (U.w || []).forEach(function (w) { if (w[3]) all.push([w[0], w[3], w[4] || ""]); });
    /* mẫu câu hỏi – đáp: bài thuyết trình chỉ giữ câu trả lời */
    var ans = function (s) { var k = String(s).split(/\s+[–-]\s+/); return k[k.length - 1]; };
    (U.p || []).forEach(function (x) { all.push([U.ic, ans(x[0]), ans(x[1] || "")]); });
    if (all.length < 2) return [];
    var tp = topicOf(U), out = [], name = String(U.en || U.n || "").replace(/[!?.]+$/, "").split(":")[0].replace(/(^|\s)([a-z])/g, function (m, s, c) { return s + c.toUpperCase(); }).replace(/ (And|Of|The|On|In|At|To|A) /g, function (m, w) { return " " + w.toLowerCase() + " "; });
    var size = all.length <= 6 ? all.length : Math.ceil(all.length / Math.ceil(all.length / 5));
    for (var i = 0; i < all.length; i += size) { var part = all.slice(i, i + size); if (part.length < 2 && out.length) out[out.length - 1].ls = out[out.length - 1].ls.concat(part); else out.push({ ls: part }); }
    for (var r = 1; out.length < want && r <= 8; r++) {
      var k = (r * 3) % all.length, rot = all.slice(k).concat(all.slice(0, k)); if (r % 2) rot.reverse();
      out.push({ ls: rot.slice(0, Math.min(5, all.length)), mix: 1 });
    }
    var n = 0, m = 0;
    return out.map(function (o) { return { t: name + (o.mix ? " Mix " + (++m) : " " + (++n)), lines: [[U.ic, tp[0], tp[1]]].concat(o.ls) }; });
  }
  /* Lớp 4 (cô dặn 2026-12-05): mỗi Speaking giữ 3 bài cũ toàn câu khẳng định (dễ nhất) + 7 bài viết tay có cả khẳng định,
     phủ định (window.L4_TALK, chia đều các Unit mới); 10 bài xếp theo độ khó tăng dần (độ dài bài). */
  var NEG = /n't\b|\bnot\b|\bnever\b|\bno\b/i;
  function plain(s) { return String(s || "").replace(/<[^>]+>/g, ""); }
  function enOf(l) { return plain(/^[LR]$/.test(l[0]) ? l[2] : l[1]); }
  function hard(t) { return (t.lines || []).reduce(function (n, l) { return n + enOf(l).split(/\s+/).length; }, 0); }
  function hasNeg(t) { return (t.lines || []).some(function (l) { return NEG.test(enOf(l)); }); }
  function prepL4(r) {
    if (!window.L4_TALK) return;
    if (r.teach || !(r.tasks || []).length) return;
    var per = (r.fresh || []).map(function (id) {
      var U = D.units[id] || {};
      return (window.L4_TALK[id] || []).map(function (s) { return { type: "show", ic: s.ic || U.ic, title: s.t, tip: s.tip, lines: s.lines }; }).sort(function (a, b) { return hard(a) - hard(b); });
    }).filter(function (a) { return a.length; });
    /* bài ôn tổng hợp cả nhóm Unit (window.L4_REVIEW_TALK, đã xếp dễ → khó) được ưu tiên; không có thì nhặt bài của từng Unit */
    var RV = (window.L4_REVIEW_TALK || {})[r.id];
    var pick = [], k = 0;
    if (RV && RV.length) pick = RV.map(function (s) { return { type: "show", ic: s.ic || r.ic, title: s.t, tip: s.tip, lines: s.lines }; });
    else if (!per.length) return;
    else while (pick.length < 7 && per.some(function (a) { return a.length; })) { var a = per[k++ % per.length]; if (a.length) pick.push(a.shift()); }
    /* bài toàn khẳng định: không phủ định; ưu tiên bài không có câu hỏi */
    var nq = function (t) { return (t.lines || []).filter(function (l) { return enOf(l).indexOf("?") >= 0; }).length; };
    var keep = r.tasks.filter(function (t) { return !t.gen && !hasNeg(t); }).sort(function (a, b) { return (nq(a) > 0) - (nq(b) > 0) || hard(a) - hard(b); }).slice(0, 3);
    var other = r.tasks.filter(function (t) { return t.gen; });
    r.tasks = keep.concat(pick.sort(function (a, b) { return hard(a) - hard(b); }), other);
    r.auto = 0;
  }
  /* 🎓 Bài nói kiểu thi cuối kỳ Lớp 4 (assets/lop4-exam-talks.js): luôn đứng cuối (last) */
  function prepExam(r) {
    var ex = (window.L4_EXAM || {})[r.id]; if (!ex || r.teach || !r.tasks) return;
    ex.forEach(function (t, i) { var c = JSON.parse(JSON.stringify(t)); c.gen = true; c.last = true; r.tasks.push(c); });
  }
  function prepAuto(r) {
    /* auto:0 = bài nói của Unit này đã viết tay đủ, không dựng thêm */
    if (r.teach || r.auto === 0 || !(r.tasks || []).length) return;
    var fr = r.fresh || [], one = fr.length === 1;
    fr.forEach(function (id) {
      var U = D.units[id]; if (!U) return;
      autoSpeeches(id, one ? 7 : 0).slice(0, one ? 7 : 3).forEach(function (s) {
        r.tasks.push({ type: "show", auto: 1, ic: U.ic, title: s.t, lines: s.lines });
      });
    });
  }
  /* Độ khó một bài nói (cô dặn 2026-12-05: xếp bài theo độ khó tăng dần, trái sang phải, trên xuống dưới):
     số chữ trung bình mỗi câu + số câu/3 + câu phủ định/câu hỏi cộng thêm 0,5 mỗi câu */
  function diffOf(texts) {
    var ws = 0, extra = 0;
    texts.forEach(function (h) { var t = String(h || "").replace(/<[^>]+>/g, " "); ws += (t.match(/[A-Za-z']+/g) || []).length; if (/n't\b|\bnot\b|\?/i.test(t)) extra += 0.5; });
    return texts.length ? ws / texts.length + texts.length / 3 + extra : 0;
  }
  /* xếp bài trong mỗi bài ôn theo độ khó tăng dần; các bài cùng group (Level) đi liền nhau theo bài đầu nhóm */
  function prepSort(r) {
    if (!r.tasks || r.tasks.length < 2 || r.keepOrder) return;
    var txt = function (t) { return (t.lines || []).map(function (l) { return t.type === "compare" ? l[2] : t.type === "talk" ? l[1] : l[1]; }); };
    var gs = [], seen = {};
    r.tasks.forEach(function (t, k) { var g = t.group; if (g && seen[g]) { seen[g].items.push(t); return; } var o = { items: [t], k: k, d: t.first ? -1e9 : diffOf(txt(t)) + (t.last ? 1e9 : 0) }; /* first:true = ghim bài lên đầu; last:true = để cuối (bài Ôn tập nói của giai đoạn) */ gs.push(o); if (g) seen[g] = o; });
    gs.sort(function (x, y) { return x.d - y.d || x.k - y.k; });
    r.tasks = [].concat.apply([], gs.map(function (o) { return o.items; }));
  }
  function prep(r) { if (r._prep || !r.tasks) return; r._prep = 1; prepMath(r); prepL4(r); prepExam(r); if (window.L4_REVIEW_TALK && window.LopHocBaMe) LopHocBaMe.mark(r.tasks); prepAuto(r); prepSort(r); }
  (D.reviews || []).forEach(prep);

  /* 📦 Bài nói để ở file riêng (cho trang nhẹ, cô dặn 2026-12-16): bài ghi tf:1 không có tasks trong trang,
     tasks nằm ở file <D.taskDir><id>.js?v=<tv> (mặc định: thư mục cùng tên trang, vd. lop-1/giao-an-lop-1/u1.js),
     file đó gọi SPEAK_TASKS("u1", [ …bài nói… ]). tl: [[kiểu, tên]] để bảng Lộ trình hiện tên bài khi chưa tải.
     Mở bài nào thì tải bài đó (và tải sẵn bài kế tiếp); Cẩm nang cần mọi bài nên tải hết. */
  var TDIR = D.taskDir || location.pathname.replace(/^.*\//, "").replace(/\.html?$/i, "") + "/";
  var TWAIT = {};
  window.SPEAK_TASKS = function (id, tasks) {
    var r = D.reviews.filter(function (x) { return x.id === id; })[0]; if (!r || r.tasks) return;
    r.tasks = tasks; if (window.LopHocBaMe) LopHocBaMe.mark(tasks); prep(r);
    if (window.LopHocBi && LopHocBi.add) LopHocBi.add({}); /* nút Song ngữ học thêm nghĩa từ bài vừa tải */
  };
  function needTasks(r, cb) {
    if (r.tasks || !r.tf) { cb(true); return; }
    var w = TWAIT[r.id];
    if (w) { w.push(cb); return; }
    w = TWAIT[r.id] = [cb];
    var sc = document.createElement("script");
    sc.src = TDIR + r.id + ".js" + (r.tv ? "?v=" + r.tv : "");
    var done = function (ok) { delete TWAIT[r.id]; sc.remove(); w.forEach(function (f) { f(ok && !!r.tasks); }); };
    sc.onload = function () { done(true); }; sc.onerror = function () { done(false); };
    document.head.appendChild(sc);
  }
  function needAll(cb) {
    var R = D.reviews.filter(function (r) { return !r.tasks && r.tf; }), n = R.length, ok = true;
    if (!n) { cb(true); return; }
    R.forEach(function (r) { needTasks(r, function (y) { ok = ok && y; if (!--n) cb(ok); }); });
  }
  function loadingView(r, failed) {
    return '<div class="block" style="text-align:center;padding:40px 16px"><div style="font-size:2.6rem" aria-hidden="true">' + (failed ? "📶" : icon(r.ic)) + "</div>" +
      (failed ? "<p><b>Oops! Can't open this lesson.</b>" + vi("Không tải được bài. Kiểm tra mạng rồi thử lại nhé.", true) + '</p><button class="btn primary" type="button" data-sk="reload-tasks">🔄 Try again</button>'
        : "<p><b>" + esc(r.n) + "</b> …</p>") + "</div>";
  }
  document.addEventListener("click", function (e) { if (e.target.closest('[data-sk="reload-tasks"]')) route(); });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-mg]"), t = curTask(); if (!b || !t || !t.opt) return;
    var k = b.getAttribute("data-mg"), v = b.getAttribute("data-v");
    if (k === "op") { var i = t.opt.ops.indexOf(v); if (i >= 0) { if (t.opt.ops.length > 1) t.opt.ops.splice(i, 1); } else t.opt.ops.push(v); }
    if (k === "th") t.opt.th = v;
    mathGen(t); showTask(cur.ti);
  });

  /* 🎨 Picture talk (assets/pictalk.js, chỉ Mầm non): một mẫu câu, bé bấm hình của Unit để thay từ */
  function picTalk(r) {
    if (!window.PicTalk || !PicTalk.has(r.units)) return "";
    var ws = {}; r.units.forEach(function (id) { if (D.units[id]) ws[id] = D.units[id].w; });
    return PicTalk.html({ units: r.units, start: r.ptStart || r.fresh && r.fresh[r.fresh.length - 1], words: ws, meta: D.units, icon: icon });
  }
  function taskView(r, ti) {
    var t = r.tasks[ti], T = TYPES[t.type], L = lines(t), pi = prevTi(r, ti), ni = nextTi(r, ti);
    /* tên bài nói đã ghi trên nút chọn bài (.sk-tab) nên không lặp lại tiêu đề ở đây */
    return '<div class="sk-task type-' + t.type + '" id="task">' +
      levelBar(r, ti) + (t.gen === "math" ? mgBar(t) : "") + modeBtns(t) +
      '<div class="sk-bar"><label>✏️ My name: <input id="skName" type="text" maxlength="24" placeholder="' + esc(D.kid || "Bin") + '" autocomplete="off" value="' + esc(kidName()) + '"></label>' + ageSel("skAge") + profBar() + speedBar() +
      '<button class="btn" type="button" data-sk="stop" id="skStop" hidden>⏹ Stop</button><span class="sk-status" id="skStatus" aria-live="polite"></span></div>' +
      '<div class="sk-area" id="skArea">' + content(t, L) + "</div>" + extras(t) + (window.LopHocBaMe ? LopHocBaMe.html(r.id, t) : "") + /* 👪 Ba mẹ: assets/ba-me.js */
      '<div class="u-nav">' + (pi >= 0 ? '<button class="btn" type="button" data-sk="prevtask">← ' + esc(r.tasks[pi].title.replace(/\{name\}/g, nameOf())) + "</button>" : "<span></span>") +
      (ni >= 0 ? '<button class="btn primary" type="button" data-sk="nexttask">' + esc(r.tasks[ni].title.replace(/\{name\}/g, nameOf())) + " →</button>" : "") + "</div></div>";
  }

  /* ---------- con đường các bước cho bé tự dùng: 👂 Listen → 🎮 Play → 🗣️ Talk → 🏠 Home ----------
     Thanh các bước, khung mỗi bước, nút ▶ và ⭐ dùng chung với các trang khác: assets/steps.js (KID). */
  var KID = window.KID, STEP = null;
  var STEP_INFO = {
    words: { k: "words", ic: "👂", t: "Listen", say: "Tap a card and listen!", vi: "Bấm vào thẻ để nghe" },
    games: { k: "games", ic: "🎮", t: "Play", say: "Let's play a game!", vi: "Cùng chơi nào" },
    talk: { k: "talk", ic: "🗣️", t: "Speak", say: "Let's speak! Listen first, then say it.", vi: "Cùng nói nào: nghe mẫu trước rồi nói theo" },
    home: { k: "home", ic: "🏠", t: "Home", say: "Homework time! Choose your unit and play.", vi: "Bài tập về nhà: chọn Unit rồi chơi" },
    hwk: { k: "hwk", ic: "🏠", t: "Home", say: "Homework time! Let's play and talk at home.", vi: "Bài tập về nhà" },
    rev: { k: "rev", ic: "🌟", t: "Review", say: "Great job! Let's review and talk!", vi: "Ôn tập nói" }
  };
  if (D.homework && D.homework.say) { STEP_INFO.home.say = D.homework.say[0]; STEP_INFO.home.vi = D.homework.say[1]; } /* lời dẫn riêng của bước Home (Lớp 2) */
  /* 🌟 Review: bài nào là chỗ ôn ghi rev:"on-tap-noi.html#r1" (đường dẫn tính từ trang này) → bước cuối chứa luôn bài Ôn tập nói đó
     trong khung tự giãn (trang ôn mở với ?embed, tự báo chiều cao). Lớp 1: lop-1/giao-an-lop-1.html. */
  function revPart(r, key) {
    var m = /^([^#]+)#(.+)$/.exec(r[key || "rev"]); if (!m) return null;
    return { body: '<iframe class="rev-frame" src="' + m[1] + "?embed#" + m[2] + '" loading="lazy" allow="microphone; autoplay" title="Review" style="display:block;width:100%;height:900px;border:0;background:transparent"></iframe>' };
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
  KID.setup({ store: "lophoc.sk.steps." + (D.pageName || location.pathname), id: function () { return cur.r && cur.r.id; }, say: function (t) { speak(t); },
    stop: function () { stop(); if (hasSpeech) speechSynthesis.cancel(); AW++; },
    talk: function (st) { STEP = st.k; speak(st.say); } });
  function markStep(key) { KID.mark(key); }
  function showStep(key, talk) { KID.show(key, talk); STEP = KID.cur(); }
  /* bài liền trước / liền sau trong chuỗi bài của bé: bỏ qua bài teach:true (vd. 📒 Words I know, chỉ cô và ba mẹ mở) */
  function kidSib(r, dir) {
    for (var i = D.reviews.indexOf(r) + dir; i >= 0 && i < D.reviews.length; i += dir) if (!D.reviews[i].teach) return D.reviews[i];
    return null;
  }
  function reviewView(r) {
    var pr = kidSib(r, -1), nr = kidSib(r, 1);
    var parts = {
      words: D.cards && !r.noCards && hasEx(r) ? cardsBlock(r) : bank(r),
      games: D.games && !r.noGames ? gamesBlock(r) : null,
      talk: r.tasks.length ? { cls: "sk-talk", body: "" } : null,
      home: HW && !r.noHome ? HW.parts(r) : null, /* noHome: bài ôn theo chủ đề (Toán, Khoa học…) không có khối Bài tập về nhà */
      hwk: r.hw ? revPart(r, "hw") : null, /* 🏠 Home: bài tập về nhà của Unit (Giáo án lớp 1: hw:"on-tap-noi.html#hw-g1") */
      rev: r.rev ? revPart(r) : null
    };
    /* D.only: chỉ giữ một số bước (vd. ["talk"] ở lop-4/noi-unit.html, phần nói nhúng vào bước Talk của từng Unit lớp 4) */
    if (D.only) Object.keys(parts).forEach(function (k) { if (D.only.indexOf(k) < 0) parts[k] = null; });
    /* Không đưa nút 🏆 cuối bước (K.next END): cuối trang đã có nút "Bài sau →" ở .u-nav rồi,
       hai nút giống hệt nhau đứng sát nhau dễ khiến bé bấm nhầm qua bài khác (cô dặn 2026-12-05). */
    /* D.extra(r) → [{ k, ic, t, say, vi, body }]: bước riêng của trang (💡 Learn, 📖 Read, ✏️ Practice… ở Lớp 4 nâng cao, assets/nang-cao.js), đứng trước bước Speak */
    var EX = D.extra ? D.extra(r) || [] : [];
    /* e.into:"home" → không thành bước riêng mà nối vào cuối bước đó (Lớp 3: ✏️ Write nằm trong 🏠 Home) */
    EX = EX.filter(function (e) { if (!e.into) return true; if (parts[e.into]) parts[e.into].body += e.body; return false; });
    EX.forEach(function (e) { parts[e.k] = { body: e.body }; STEP_INFO[e.k] = e; });
    /* D.stepOrder: thứ tự các bước riêng của trang (Lớp 3: Listen, Say, Read, Practice, Speak, Play, Write, Home) */
    STEP = KID.use((D.stepOrder || ["words", "games"].concat(EX.map(function (e) { return e.k; }), ["talk", "home", "hwk", "rev"])).filter(function (k) { return parts[k]; }).map(function (k) { return STEP_INFO[k]; }), STEP);
    return '<div class="u-head"><span class="u-ic" aria-hidden="true">' + r.ic + '</span><div><div class="u-n">' + esc(r.n) + " · " + esc(r.span) + "</div><h2>" + esc(r.title) + "</h2>" + vi(r.when) +
      /* các Unit của bài ôn: hàng icon nhỏ ngay dưới tên bài (bài chỉ một Unit thì không cần) */
      (r.units.length > 1 ? '<div class="sk-map" aria-label="Units">' + r.units.map(function (id) { var u = D.units[id]; return '<span class="' + (r.fresh.indexOf(id) >= 0 ? "new" : "") + '" title="' + esc(u.n + ": " + u.en) + '">' + u.ic + "</span>"; }).join("") + "</div>" : "") + "</div></div>" +
      KID.bar() +
      KID.panel("words", parts.words) + KID.panel("games", parts.games) + EX.map(function (e) { return KID.panel(e.k, parts[e.k]); }).join("") +
      /* mục chỉ có từ và trò chơi (tasks rỗng) thì không có phần bài nói */
      KID.panel("talk", r.tasks.length ? { cls: "sk-talk", body: '<div class="sk-tabs" role="tablist">' + r.tasks.map(function (t, k) {
        var T = TYPES[t.type];
        if (k === 0) tabNo = 0;
        if (k > 0 && sameGroup(r, k - 1, k)) return ""; /* nhóm Level: chỉ một tab */
        /* thẻ chọn bài nói: loại bài (Talk together…) và ngay dưới là tên bài (tóm tắt đề bài) */
        tabNo++; /* số thứ tự bài trên góc thẻ (cô dặn 2026-12-28); nhóm Level tính là một bài */
        return '<button class="sk-tab" type="button" role="tab" data-ti="' + k + '" data-type="' + t.type + '" aria-selected="' + sameGroup(r, k, cur.ti) + '"><span class="sk-no">' + tabNo + '</span><span class="sk-thumb" aria-hidden="true">' + icon(t.ic || T.ic) + '</span><span class="sk-tab-body"><b>' + esc(T.en) + "</b>" + vi(T.vi) + "<small>" + (t.badge ? esc(t.badge) + " · " : "") + fill(t.title) + "</small></span></button>";
      }).join("") + "</div>" +
      (D.picTalk ? picTalk(r) : "") + /* 🎨 Picture talk trong bước Speak (D.picTalk: Giáo án lớp 1…, cô dặn 2026-12-15) */
      '<div id="taskBox">' + taskView(r, cur.ti) + "</div>" } : null) +
      KID.panel("home", parts.home) + KID.panel("hwk", parts.hwk) + KID.panel("rev", parts.rev) +
      '<div class="u-nav">' + (pr ? '<a class="btn" href="#' + pr.id + '">← ' + esc(pr.n) + "</a>" : '<a class="btn" href="#lo-trinh">← 🗺️</a>') +
      (nr ? '<a class="btn primary" href="#' + nr.id + '">' + esc(nr.n) + " →</a>" : "") + "</div>";
  }

  /* ---------- cẩm nang cho cô và ba mẹ (khóa PIN): gợi ý dạy và nghĩa tiếng Việt từng câu ---------- */
  function notesView() {
    return '<div class="u-head"><span class="u-ic" aria-hidden="true">📒</span><div><div class="u-n">Dành cho cô và ba mẹ</div><h2>Cẩm nang ôn tập nói</h2>' +
      '<div class="u-vi">Gợi ý cách dạy từng bài nói và nghĩa tiếng Việt của từng câu. Trong bài học của bé chỉ có tiếng Anh.</div></div></div><div id="notesBox"></div>';
  }
  function notesAll(box) {
    if (!D.reviews.some(function (r) { return !r.tasks && r.tf; })) { notesBody(box); return; }
    box.innerHTML = '<p class="muted">⏳ …</p>';
    needAll(function (ok) { if (!box.isConnected) return; if (ok) notesBody(box); else box.innerHTML = '<p>📶 Không tải được hết bài nói. Kiểm tra mạng rồi mở lại Cẩm nang.</p>'; });
  }
  function notesBody(box) {
    box.innerHTML = '<div class="sk-nchips">' + D.reviews.map(function (r) { return '<a class="chip" href="#n-' + r.id + '">' + r.ic + " " + esc(r.n) + "</a>"; }).join("") + "</div>" +
      D.reviews.map(function (r) {
        return '<div class="block sk-notes" id="n-' + r.id + '"><div class="b-head"><h3>' + r.ic + " " + esc(r.n) + ": " + esc(r.title) + '</h3><span class="muted">' + esc(r.when) + " · " + esc(r.span) + "</span></div>" +
          /* từ của bài xếp theo Unit (màn hình của bé chỉ xếp theo chủ đề) */
          (r.units.length ? '<details class="sk-nt"><summary>📘 <b>Từ theo Unit</b>: ' + r.units.filter(function (id) { return D.units[id]; }).length + " Unit</summary>" + unitGroups(r) + "</details>" : "") +
          r.tasks.map(function (t) {
            var T = TYPES[t.type];
            return '<details class="sk-nt"><summary>' + T.ic + " <b>" + T.vi + "</b>: " + fill(t.title) + (t.level ? " · " + esc(t.level) + (t.levelNote ? " (" + esc(t.levelNote) + ")" : "") : "") + "</summary>" +
              (t.tip ? '<p class="sk-ntip">👩‍🏫 ' + t.tip + "</p>" : "") +
              "<ul>" + lines(t).map(function (g) {
                var who = t.type === "talk" ? roleName(t, g.who) + ": " : t.type === "compare" ? (g.who === "B" ? "Cả hai: " : plain(fill((g.who === "L" ? t.left : t.right)[1])) + ": ") : "";
                return "<li><i>" + esc(who) + esc(g.say) + "</i> → " + escB(String(g.vi || "").replace(/\{name\}/g, nameOf())) + "</li>";
              }).join("") + "</ul></details>";
          }).join("") + "</div>";
      }).join("");
  }

  function route() {
    stop(); closeStage();
    var id = location.hash.slice(1), r = D.reviews.filter(function (x) { return x.id === id; })[0];
    var main = $("#view"), hw = HW && HW.match(id);
    if (HW) HW.reset();
    if (id.indexOf("n-") === 0) { var el = document.getElementById(id); if (el) { el.scrollIntoView(); return; } id = "answers"; }
    G = null; GP = null;
    var hwPage = !!(hw && hw.r); /* #hw-g11: trang bài tập riêng của Unit, không mở cả bài Speaking chứa Unit đó */
    navMode(hwPage);
    document.body.classList.toggle("in-unit", !!r || hwPage); /* đang học một bài: ẩn phần giới thiệu, thu gọn đầu bài (course.css) */
    if (hwPage) { cur.r = null; main.innerHTML = HW.page(hw.g); window.scrollTo(0, 0); }
    else if (r && !r.tasks && r.tf) {
      cur.r = null; main.innerHTML = loadingView(r, false);
      needTasks(r, function (ok) { if (location.hash.slice(1) !== r.id) return; if (ok) route(); else main.innerHTML = loadingView(r, true); });
    }
    else if (r) { if (cur.r !== r) { cur.ti = 0; BK.sec = null; BK.view = "lesson"; BK.more = false; BK.none = false; STEP = null; } cur.r = r; main.innerHTML = reviewView(r); showStep(STEP, false);
      var nx = D.reviews[D.reviews.indexOf(r) + 1]; if (nx && nx.tf && !nx.tasks) setTimeout(function () { needTasks(nx, function () {}); }, 1500); }
    else if (id === "answers") {
      cur.r = null; main.innerHTML = notesView();
      if (window.LopHocPIN) window.LopHocPIN.guard($("#notesBox"), notesAll); else notesAll($("#notesBox"));
    }
    else if (hw && hw.hub) { cur.r = null; main.innerHTML = HW.hub(); }
    else if (D.guideLock && window.LopHocPIN) { cur.r = null; id = "lo-trinh"; main.innerHTML = kidsGuide();
      window.LopHocPIN.guard($("#guideBox"), function (b) { b.innerHTML = guide(); collapseGuide(); }, "📒 Lịch học dành cho cô và ba mẹ"); }
    else { cur.r = null; id = "lo-trinh"; main.innerHTML = guide(); collapseGuide(); }
    $$("#units a[data-id]").forEach(function (a) { a.setAttribute("aria-current", a.getAttribute("data-id") === id ? "page" : "false"); });
    var on = $('#units a[aria-current="page"]'); if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest", inline: "center" });
    document.title = (hwPage ? "Homework " + unitLabel(hw.g) + ": " + D.units[hw.g].en : r ? r.n + ": " + r.title : id === "answers" ? "Cẩm nang" : hw && hw.hub ? "Homework" : "Lộ trình") + " · " + D.pageName;
  }
  function showTask(ti) {
    stop(); cur.ti = ti;
    $("#taskBox").innerHTML = taskView(cur.r, ti);
    $$(".sk-tab").forEach(function (b) { b.setAttribute("aria-selected", sameGroup(cur.r, +b.getAttribute("data-ti"), ti) ? "true" : "false"); });
  }
  function curTask() { return cur.r && cur.r.tasks[cur.ti]; }
  /* 🎨 Picture talk → bài nói: từ bé chọn thay cho từ cùng nhóm (cảm xúc, con vật…) trong bài nói đang mở */
  var subWord = function (h, x) { return window.PicTalk ? PicTalk.subWord(h, x) : h; }, subVi = function (h, x) { return window.PicTalk ? PicTalk.subVi(h, x) : h; }, ANI = (window.PicTalk && PicTalk.ANI) || {};
  document.addEventListener("pictalk", function (e) {
    var t = curTask(); if (!t || !t.lines || !e.detail) return;
    /* luôn tính lại từ bài gốc (bỏ cách đổi cũ) — quy luật ở assets/pictalk.js */
    delete t.sub; var L = lines(t), s = PicTalk.makeSub(L.map(function (g) { return g.html; }), e.detail);
    if (!s) return;
    t.sub = s;
    var keep = s.to === s.from || s.mode !== "word";
    if (t.roles) { /* tên vai và hình vai đổi theo */
      if (!t.roles0) t.roles0 = JSON.parse(JSON.stringify(t.roles));
      t.roles = JSON.parse(JSON.stringify(t.roles0));
      if (!keep) Object.keys(t.roles).forEach(function (k) {
        var R = t.roles[k], n = subWord(R[1], t.sub);
        if (n !== R[1] && ANI[t.sub.from] && ANI[t.sub.to] && R[0] === ANI[t.sub.from][0]) R[0] = ANI[t.sub.to][0];
        R[1] = n;
      });
    }
    showTask(cur.ti);
  });

  /* ---------- chạy mẫu: nghe / nói theo / đóng vai ---------- */
  function later(fn, ms) { RUN.timers.push(setTimeout(fn, ms)); }
  function status(t) { var s = $("#skStatus"); if (s) s.textContent = t || ""; }
  function stop() {
    RUN.id = null; RUN.timers.forEach(clearTimeout); RUN.timers = [];
    if (hasSpeech) speechSynthesis.cancel();
    $$(".sk-ln").forEach(function (n) { n.classList.remove("on", "turn"); });
    $$(".sp-mode.m-listen,.sp-mode.m-repeat,.sp-mode.m-roleA,.sp-mode.m-roleB").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
    var st = $("#skStop"); if (st) st.hidden = true; status("");
  }
  function sayThen(g, rate, then) {
    var token = RUN.id, fired = false, go = function () { if (fired || RUN.id !== token) return; fired = true; then(); };
    var v = VOICE[g.who] || VOICE.N;
    if (!hasSpeech) { later(go, 1200 + g.say.split(" ").length * 350); return; }
    speak(g.say, { rate: rate, voice: v.voice, pitch: v.pitch, onend: go });
    later(go, (4000 + g.say.length * 170) / SPEED);
  }
  var waitFor = function (g) { return Math.max(2800, g.say.split(" ").length * (D.waitWord || 750) + 1500) / SPEED; };
  function run(mode) {
    var t = curTask(); if (!t) return;
    stop(); var L = lines(t), els = $$("#skArea .sk-ln"), i = 0, mine = mode === "roleA" ? "A" : mode === "roleB" ? "B" : null;
    RUN.id = {}; $("#skStop").hidden = false;
    $$(".sp-mode.m-" + mode).forEach(function (b) { b.setAttribute("aria-pressed", "true"); });
    var slow = mode === "listen" ? (D.rate || 0.85) : (D.rate || 0.85) - 0.1;
    (function step() {
      els.forEach(function (n) { n.classList.remove("on", "turn"); });
      if (i >= L.length) { stop(); if (mode !== "listen") { applause(); confetti(); status("🎉 Great job!"); speak("Great job!"); } return; }
      var n = els[i], g = L[i]; n.classList.add("on"); n.scrollIntoView({ block: "nearest", behavior: "smooth" });
      var yourTurn = function () {
        var w = waitFor(g); n.style.setProperty("--wait", w + "ms"); n.classList.add("turn"); status("🎤 Your turn!");
        later(function () { i++; step(); }, w);
      };
      if (mine && g.who === mine) { chime(false); yourTurn(); return; }
      status((mine ? "👂 " : mode === "repeat" ? "🦜 " : "👂 ") + (i + 1) + "/" + L.length);
      sayThen(g, slow, function () { if (mode === "repeat") yourTurn(); else { i++; later(step, 450); } });
    })();
  }
  function selfMode(btn) {
    stop(); var a = $("#skArea"), on = !a.classList.contains("sk-hide");
    a.classList.toggle("sk-hide", on); btn.setAttribute("aria-pressed", on ? "true" : "false");
    status(on ? "🙈 Look at the pictures and say it!" : "");
    if (on) speak("Now you try! Look at the pictures.");
  }

  /* ---------- sân khấu ---------- */
  /* vỗ tay: len = số giây (mặc định 2,6; một tràng ngắn sau mỗi câu nói dùng 1) */
  function applause(len) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended" && actx.resume) actx.resume();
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
    box.className = "sk-confetti";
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
  /* Lý do micro không mở được, nói bằng tiếng Việt (iPad hay gặp khi Google Meet đang giữ micro) */
  function micReason(e) {
    var n = (e && e.name) || "";
    if (n === "NotAllowedError" || n === "SecurityError") return "chưa cho phép micro: vào Cài đặt > Safari > Micro rồi cho phép";
    if (n === "NotReadableError" || n === "AbortError" || n === "TrackStartError") return "micro đang bị ứng dụng khác dùng (ví dụ Google Meet): thoát Meet hoặc tắt micro trong Meet rồi thử lại";
    if (n === "NotFoundError" || n === "DevicesNotFoundError") return "không tìm thấy micro trên máy này";
    return "mic: " + (n || (e && e.message) || "?");
  }
  function recStart(cb) {
    REC.err = "";
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      REC.stream = stream; REC.chunks = [];
      var ty = recType(), r;
      try { r = ty ? new MediaRecorder(stream, { mimeType: ty }) : new MediaRecorder(stream); } catch (e) { r = new MediaRecorder(stream); }
      REC.rec = r;
      r.ondataavailable = function (e) { if (e.data && e.data.size) REC.chunks.push(e.data); };
      r.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); }); if (REC.stream === stream) REC.stream = null;
        audioSession("playback");
        if (REC.url) URL.revokeObjectURL(REC.url);
        var got = REC.chunks.reduce(function (t, c) { return t + c.size; }, 0);
        if (got < 1500) REC.err = "micro thu gần như không có tiếng: thường do Google Meet đang giữ micro. Thoát Meet hoặc tắt micro trong Meet, rồi thử lại";
        REC.url = REC.chunks.length ? URL.createObjectURL(new Blob(REC.chunks, { type: (REC.chunks[0].type || r.mimeType || ty || "audio/webm") })) : null;
        var b = $("#skPlay"); if (b) { b.hidden = false; if (!REC.url) { b.disabled = true; b.innerHTML = "🎙️ No sound – try ↺ Again" + '<span class="vi-t" lang="vi">Chưa thu được tiếng, bấm ↺ Again để thử lại</span>' + (REC.err ? '<small style="display:block;font-size:.7rem;font-weight:500;opacity:.8">' + esc(REC.err) + "</small>" : ""); } }
      };
      r.start(); cb(true);
    }).catch(function (e) { REC.err = micReason(e); cb(false); });
  }
  function recStop() { if (REC.rec && REC.rec.state !== "inactive") REC.rec.stop(); REC.rec = null; }
  /* nghe lại bản thu: bấm lần nữa (⏹ Stop), ✕ Close hoặc ↺ Again là dừng */
  function playStop() {
    if (REC.audio) { REC.audio.onended = null; REC.audio.pause(); REC.audio = null; }
    var b = $("#skPlay"); if (b && !b.disabled) b.textContent = "▶ Hear my voice";
  }
  function playRec(b) {
    if (REC.audio) { playStop(); return; }
    if (hasSpeech) speechSynthesis.cancel();
    audioSession("playback");
    var au = REC.audio = new Audio(); au.setAttribute("playsinline", ""); au.preload = "auto"; au.src = REC.url;
    au.onended = playStop; b.textContent = "⏹ Stop";
    var fail = function (e) { if (REC.audio !== au) return; au.onerror = null; REC.audio = null; REC.err = "audio: " + ((e && (e.name || e.message)) || (au.error && "code " + au.error.code) || "?"); playBuf(b); };
    au.onerror = fail;
    try { var p = au.play(); if (p && p.catch) p.catch(fail); } catch (err) { fail(); }
  }
  /* không phát được: báo trên nút, kèm dòng nhỏ ghi định dạng và lý do (để cô chụp gửi lại khi cần sửa) */
  function cantPlay(b, why) {
    b.disabled = true; b.innerHTML = "😕 Can't play here" + '<span class="vi-t" lang="vi">Máy này chưa phát lại được</span><small style="display:block;font-size:.7rem;font-weight:500;opacity:.8">' + esc(((REC.chunks[0] && REC.chunks[0].type) || "?") + " · " + why) + "</small>";
  }
  /* cách thứ hai: giải mã bản thu rồi phát bằng Web Audio */
  function playBuf(b) {
    var me = { onended: null, pause: function () { me.dead = true; try { if (me.src) me.src.stop(); } catch (e) {} } };
    REC.audio = me; b.textContent = "⏹ Stop";
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.resume) actx.resume();
      fetch(REC.url).then(function (r) { return r.arrayBuffer(); }).then(function (ab) {
        return new Promise(function (ok, no) { var pr = actx.decodeAudioData(ab, ok, no); if (pr && pr.then) pr.then(ok, no); });
      }).then(function (buf) {
        if (me.dead || REC.audio !== me) return;
        var s = me.src = actx.createBufferSource(); s.buffer = buf; s.connect(actx.destination);
        s.onended = function () { if (REC.audio === me) playStop(); }; s.start(0);
      }).catch(function (e) { if (REC.audio === me) playStop(); cantPlay(b, (REC.err ? REC.err + " · " : "") + "decode: " + ((e && (e.name || e.message)) || "?")); });
    } catch (e) { playStop(); cantPlay(b, (e && (e.name || e.message)) || "?"); }
  }
  var CARD_C = ["c1", "c2", "c3", "c4", "c5", "c6"];
  function stageOpen() {
    var t = curTask(); if (!t) return;
    stop(); closeStage();
    ST = { t: t, L: lines(t), i: -1, text: true, rec: false };
    var o = document.createElement("div"); o.className = "sk-stage"; o.id = "skStage";
    o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "On stage");
    o.innerHTML = '<div class="sk-curtain l" aria-hidden="true"></div><div class="sk-curtain r" aria-hidden="true"></div>' +
      '<div class="sk-top"><button class="sp-btn sm" type="button" data-sk="st-close">✕ Exit</button><div class="sk-dots" id="skDots"></div><span class="sk-rec-on" id="skRecOn" hidden>● REC</span></div>' +
      '<div class="sk-scard" id="skCard"></div><div class="sk-ctl" id="skCtl"></div>';
    document.body.appendChild(o); document.documentElement.classList.add("sk-lock");
    var c = $("#skCard"); c.className = "sk-scard c1 enter";
    var T = TYPES[t.type];
    c.innerHTML = '<span class="sk-big" aria-hidden="true">' + icon(t.ic || T.ic) + '</span><p class="sk-sline">' + fill(t.title) + '</p><p class="sk-ssub">' + T.ic + " " + T.en +
      (t.type === "talk" ? " · " + esc(roleName(t, "A")) + " & " + esc(roleName(t, "B")) : t.type === "compare" ? " · two friends, one side each" : "") + "</p>" +
      '<p class="sk-ssub">Stand tall. Look at your friends. Speak loud!</p>' +
      (canRec ? '<label class="sk-check"><input type="checkbox" id="skRecBox"> 🎙️ Record my voice</label>' : "");
    $("#skCtl").innerHTML = '<button class="sp-btn go" type="button" data-sk="st-start">Start ▶</button>';
    if (ST.L[0] && window.LopHocAni) LopHocAni.pre(icon(ST.L[0].ic || ""));
    speak("Ready? Let's go!");
    var s = $("#skCtl button"); if (s) s.focus();
  }
  function stageStart() {
    var go = function () { ST.i = 0; stageShow(); };
    var box = $("#skRecBox");
    if (box && box.checked) recStart(function (ok) { ST.rec = ok; ST.recFail = !ok; $("#skRecOn").hidden = !ok; go(); });
    else go();
  }
  function whoTag(g) {
    var t = ST.t;
    if (t.type === "talk") { var R = t.roles[g.who]; return '<span class="sk-swho side-' + g.who + '">' + R[0] + " " + esc(roleName(t, g.who)) + "</span>"; }
    if (t.type === "compare") return '<span class="sk-swho side-' + g.who + '">' + (g.who === "B" ? "👫 Together!" : (g.who === "L" ? icon(t.left[0]) + " " + fill(t.left[1]) : icon(t.right[0]) + " " + fill(t.right[1]))) + "</span>";
    return "";
  }
  /* trình chiếu cho bé 4–8 tuổi: mỗi câu một dòng; nhiều hình thì thu nhỏ để mắt bé vẫn nhìn vào chữ */
  function sentLines(h) {
    return String(h).replace(/([.!?]+(?:<\/(?:b|span)>)*)[ \t]+(?=\S)/g, function (m, p, off, s) {
      return /\b(Mr|Mrs|Ms|Dr|St)$/.test(s.slice(Math.max(0, off - 4), off)) ? m : p + "<br>";
    });
  }
  function bigFit(el) {
    var b = el && el.querySelector(".sk-big"); if (!b) return;
    var n = b.querySelectorAll("img,svg,.sk-nb,.sk-m-g>span,.sk-m-op").length;
    var t = Array.from((b.textContent || "").replace(/[\s\uFE0F\u200D]|[\u{1F3FB}-\u{1F3FF}]/gu, "")).length;
    if (n + t > 3) b.classList.add("many");
  }
  function stageShow() {
    var g = ST.L[ST.i], c = $("#skCard");
    if (hasSpeech) speechSynthesis.cancel();
    c.className = "sk-scard " + CARD_C[ST.i % CARD_C.length]; void c.offsetWidth; c.classList.add("enter");
    c.innerHTML = whoTag(g) + '<span class="sk-big" aria-hidden="true">' + icon(g.ic || (ST.t.type === "talk" ? ST.t.roles[g.who][0] : "🎤")) + '</span><p class="sk-sline' + (ST.text ? "" : " hid") + '">' + sentLines(g.html) + "</p>"; bigFit(c);
    $("#skDots").innerHTML = ST.L.map(function (_, k) { return '<i class="' + (k < ST.i ? "ok" : k === ST.i ? "now" : "") + '"></i>'; }).join("");
    $("#skCtl").innerHTML = '<button class="sp-btn" type="button" data-sk="st-prev"' + (ST.i ? "" : " disabled") + ' aria-label="Back">◀</button>' +
      '<button class="sp-btn" type="button" data-sk="st-hint">🔊 Help</button>' +
      '<button class="sp-btn" type="button" data-sk="st-text">' + (ST.text ? "🙈 Hide words" : "👀 Show words") + "</button>" +
      '<button class="sp-btn go" type="button" data-sk="st-next">' + (ST.i === ST.L.length - 1 ? "Finish! 🎉" : "Next ▶") + "</button>";
    var nx = ST.L[ST.i + 1]; if (nx && window.LopHocAni) LopHocAni.pre(icon(nx.ic || (ST.t.type === "talk" ? ST.t.roles[nx.who][0] : "🎤")));
    chime(true);
  }
  /* TA chuyên ngành, TA Mỹ thuật, Học trò lấy gốc (người lớn; trang khác thì ghi quiet:true): On stage không có hiệu ứng chúc mừng (cô dặn 2026-12-14) */
  var STAGE_QUIET = /\/(chuyen-nganh|my-thuat|lay-goc|hoc-tro)[^/]*\//.test(location.pathname) || D.quiet;
  function stageEnd() {
    recStop(); $("#skRecOn").hidden = true;
    $("#skDots").innerHTML = ST.L.map(function () { return '<i class="ok"></i>'; }).join("");
    var c = $("#skCard"); c.className = "sk-scard c3 enter";
    c.innerHTML = STAGE_QUIET ? '<p class="sk-sline">Done</p>' : '<span class="sk-big" aria-hidden="true">🏆</span><p class="sk-sline">Wonderful!</p><p class="sk-ssub">Everyone, clap your hands! 👏👏👏</p><div class="sk-stars" aria-hidden="true">⭐⭐⭐⭐⭐</div>';
    $("#skCtl").innerHTML = (ST.rec ? '<button class="sp-btn go" type="button" data-sk="st-play" id="skPlay" hidden>▶ Hear my voice</button>' :
      /* đã tick ghi âm mà micro không mở được: báo rõ, kèm lý do */
      ST.recFail ? '<button class="sp-btn" type="button" disabled>🎙️ No recording<span class="vi-t" lang="vi">Chưa ghi âm được</span><small style="display:block;font-size:.7rem;font-weight:500;opacity:.8">' + esc(REC.err || "?") + "</small></button>" : "") +
      /* Còn bài nói sau trong mục (nextTi) thì có nút ▶ Next: bấm là mở thẳng sân khấu bài đó, giống trang Unit Mầm non (cô dặn 2026-12-14) */
      (cur && nextTi(cur.r, cur.ti) >= 0 ? '<button class="sp-btn go" type="button" data-sk="st-nexttask">▶ Next: ' + esc(cur.r.tasks[nextTi(cur.r, cur.ti)].title.replace(/\{name\}/g, nameOf())) + "</button>" : "") +
      '<button class="sp-btn" type="button" data-sk="st-again">↺ Again</button><button class="sp-btn" type="button" data-sk="st-close">✕ Close</button>';
    if (STAGE_QUIET) { markStep("talk"); return; }
    applause(3.5); confetti(110); markStep("talk"); setTimeout(function () { if (ST && !REC.audio) speak("Wonderful! Great job!"); }, 900);
  }
  function closeStage() {
    playStop(); recStop(); if (REC.stream) { REC.stream.getTracks().forEach(function (t) { t.stop(); }); REC.stream = null; }
    var o = $("#skStage"); if (o) o.remove(); document.documentElement.classList.remove("sk-lock");
    if (ST) { ST = null; if (hasSpeech) speechSynthesis.cancel(); }
  }

  /* ---------- thẻ từ có câu ví dụ (D.cards) ----------
     Từ trong kho: [hình, từ, nghĩa, câu ví dụ (có <b>), nghĩa câu]. Bấm thẻ: đọc từ rồi đọc câu. */
  function poolOf(r) {
    var ids = r.fresh && r.fresh.length ? r.fresh : r.units, seen = {}, out = [];
    ids.forEach(function (id) { (D.units[id] ? D.units[id].w : []).forEach(function (w) { if (!seen[w[1]]) { seen[w[1]] = 1; out.push({ ic: w[0], w: w[1], vi: w[2] || "", ex: w[3] || "", exVi: w[4] || "", g: id }); } }); });
    return out;
  }
  function hasEx(r) { return poolOf(r).some(function (x) { return x.ex; }); }
  function cardsBlock(r) {
    var P = poolOf(r);
    function card(x, k) {
      return '<button class="sk-wc" type="button" data-card="' + k + '"><span class="sk-wic" aria-hidden="true">' + icon(x.ic) + '</span><span class="sk-ww">' + esc(x.w) + "</span>" + vi(x.vi) +
        (x.ex ? '<span class="sk-wex">' + fill(x.ex) + "</span>" + vi(x.exVi) : "") + "</button>";
    }
    var all = '<button class="btn all" type="button" data-g="allwords" aria-label="Listen to all">🔊 All</button>';
    if (!r.groupCards) return { cls: "sk-words", id: "words", extra: all, body: '<div class="sk-wcards">' + P.map(card).join("") + "</div>" };
    /* r.groupCards: bài gồm nhiều nhóm từ (vd. Starter của Tiếng Anh dạy Mỹ thuật). Mỗi nhóm một khung thu gọn được
       (bấm tiêu đề để mở / gọn, mũi tên ▾). Mặc định chỉ mở nhóm đầu (openCards:true: mở hết, vd. Lớp 2); máy nhớ nhóm đang mở trong localStorage "lophoc.wgrp.<bài>". */
    var openSet = null; try { openSet = JSON.parse(localStorage.getItem("lophoc.wgrp." + r.id) || "null"); } catch (e) {}
    var groups = [];
    P.forEach(function (x, k) { if (!groups.length || groups[groups.length - 1].g !== x.g) groups.push({ g: x.g, items: [] }); groups[groups.length - 1].items.push(card(x, k)); });
    return { cls: "sk-words", id: "words", extra: all, body: '<style>.sk-wgrp{border:1px solid var(--line);border-radius:14px;margin:0 0 10px;background:var(--surface)}' +
      ".sk-wgrp>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;padding:10px 14px;font-family:var(--f-display);font-weight:800;font-size:1.05rem}" +
      ".sk-wgrp>summary::-webkit-details-marker{display:none}" +
      ".sk-wgrp>summary::after{content:'▾';margin-left:auto;color:var(--accent);font-size:1.5rem;line-height:1;transition:transform .2s}.sk-wgrp:not([open])>summary::after{transform:rotate(-90deg)}" +
      ".sk-wgrp>.sk-wcards{padding:0 12px 12px}</style>" +
      groups.map(function (G, i) {
        var u = D.units[G.g] || { ic: "", en: G.g }, open = openSet ? openSet.indexOf(G.g) >= 0 : i === 0 || !!r.openCards;
        return '<details class="sk-wgrp" data-wg="' + esc(G.g) + '"' + (open ? " open" : "") + '><summary><span aria-hidden="true">' + icon(u.ic) + "</span><span>" + esc(u.en) + vi(u.vi) + '</span></summary>' +
          '<div class="sk-wcards">' + G.items.join("") + "</div></details>";
      }).join("") };
  }
  function sayCard(x, el, then) {
    if (el) { $$(".sk-wc").forEach(function (c) { c.classList.remove("on"); }); el.classList.add("on"); }
    var id = then ? AW : ++AW, live = function () { return id === AW; };
    speak(x.w, { rate: 0.8, keep: true, onend: function () {
      if (!x.ex || !live()) { if (el) el.classList.remove("on"); if (then && live()) then(); return; }
      setTimeout(function () { if (!live()) { if (el) el.classList.remove("on"); return; } speak(plain(fill(x.ex)), { keep: true, onend: function () { if (el) el.classList.remove("on"); if (then && live()) then(); } }); }, 250);
    } });
  }

  /* ---------- trò chơi với từ của bài (D.games) ---------- */
  /* Cô dặn 2026-12-15: Listen and choose, Look and choose, Fill the gap, Say it! nhàm chán → bỏ ở MỌI trang, chỉ giữ 🎴 Memory
     (code các trò đó vẫn còn trong gameShow, chỉ không bày ra nữa). */
  var GAMES = [["memory", "🎴", "Memory"]];
  /* 🎁 Mystery box (assets/mystery.js): chỉ trang nào nạp mystery.js mới có (Mầm non, Lớp 1) */
  if (window.MysteryBox) GAMES.push(["mystery", "🎁", "Mystery box"]);
  /* 🏎️ 🎣 🚇/🚂 💂 (assets/word-games.js): chỉ trang nào nạp word-games.js mới có (Giáo án Lớp 1). Mầm non dùng bản chỉ nghe và hình. */
  var WG_YOUNG = LV === 1;
  if (window.WordGames) WordGames.list(WG_YOUNG).forEach(function (g) { GAMES.push(["wg-" + g[0], g[1], g[2]]); });
  /* 🚀 🧹 🐒 🐛 xếp câu ngắn + thanh chọn trò dạng carousel (assets/more-games.js): chỉ trang nào nạp more-games.js mới có (Giáo án Lớp 1) */
  if (window.MoreGames) MoreGames.list(WG_YOUNG).forEach(function (g) { GAMES.push(["mg-" + g[0], g[1], g[2]]); });
  /* 🌑 🦊 🏠 🐹 (assets/kid-games.js): chỉ Mầm non (trang nào nạp kid-games.js); đã có 🎴 Memory nên bỏ Picture pairs */
  if (window.KidGames && WG_YOUNG) KidGames.list(["pairs"]).forEach(function (g) { GAMES.push(["kg-" + g[0], g[1], g[2]]); });
  /* 🌻 🕷️ 👾 🏰 🧙 ✨ trò có cảnh (assets/scene-games.js, cùng cảnh với Bài tập về nhà): trang nào nạp file đó mới có */
  if (window.SceneGames) SceneGames.list(WG_YOUNG).forEach(function (g) { GAMES.push(["sg-" + g[0], g[1], g[2]]); });
  var G = null, GP = null; /* GP: từ của chủ đề đang chơi trong Word bank */
  function gbox() { return $(G && G.wb ? "#wbGameBox" : "#gameBox"); }
  /* game của Word bank: hỏi từ đã học trước, rồi mới đến từ mở rộng */
  function learnedFirst(p) { return shuffle(p.filter(function (x) { return x.st !== "m"; })).concat(shuffle(p.filter(function (x) { return x.st === "m"; }))); }
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* SPEAK.dropGames = [mã trò] (Giáo án lớp 1, cô dặn 2026-12-15: Listen and choose, Look and choose, Fill the gap, Say it! nhàm chán, bỏ; giữ Memory) */
  function mixGames(list, seed, cap) {
    /* Cô dặn 2026-12-15: mỗi Unit xáo thứ tự trò (bé không nhớ vị trí), tối đa 15 trò; Unit sau trượt cửa sổ 5 trò → có trò mới, vài Unit sau gặp lại trò cũ */
    function rnd(s) { return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
    function sh(a, s) { var r = rnd(s), b = a.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
    seed = Math.abs(seed | 0); var out = list;
    if (list.length > cap) { var all = sh(list, 7), st = (seed * 5) % all.length; out = []; for (var i = 0; i < cap; i++) out.push(all[(st + i) % all.length]); }
    return sh(out, seed * 31 + 11);
  }
  function pickGames(r, list) { var d = D.dropGames || [], k = (D.reviews || []).indexOf(r); return mixGames(list.filter(function (g) { return d.indexOf(g[0]) < 0; }), k < 0 ? 0 : k, D.gameCap || 15); }
  function gamesBlock(r) {
    var P = poolOf(r), ex = P.some(function (x) { return x.ex; });
    return { cls: "sk-games", id: "games", body: '<div class="sk-gtabs">' + pickGames(r, GAMES.filter(function (g) { return (g[0] !== "fill" && g[0] !== "wg-metro" && g[0].indexOf("mg-") !== 0) || ex; })).map(function (g) {
        return '<button class="chip gt" type="button" data-g="start" data-gt="' + g[0] + '" aria-pressed="false"><span class="e" aria-hidden="true">' + g[1] + "</span><small>" + g[2] + "</small></button>";
      }).join("") + '</div><div class="sk-gbox" id="gameBox"><p class="muted sk-gstart">Choose a game! 👆</p></div>' };
  }
  function options(item, n, key) {
    /* lựa chọn sai: khác từ, khác hình (để không có hai đáp án giống nhau) */
    var others = shuffle(G.pool.filter(function (x) { return x.w !== item.w && x.ic !== item.ic && x[key] !== item[key]; })), picked = [], seen = {};
    seen[item[key]] = 1;
    others.forEach(function (x) { if (picked.length < n - 1 && !seen[x[key]]) { seen[x[key]] = 1; picked.push(x); } });
    return shuffle(picked.concat([item]));
  }
  var GI = { listen: "Listen and tap the picture!", look: "Look and choose the word!", fill: "Choose the missing word!", memory: "Find the pairs!", say: "Look and say the word!" };
  function gameStart(type, wb) {
    var r = cur.r; if (!r) return;
    if (wb && !GP) return;
    var pool = wb ? GP : poolOf(r);
    if (type === "fill") pool = pool.filter(function (x) { return x.ex; });
    G = { type: type, wb: !!wb, pool: pool, list: (wb ? learnedFirst(pool) : shuffle(pool)).slice(0, Math.min(8, pool.length)), i: 0, score: 0, miss: false, res: [] };
    $$((wb ? ".wb-gtabs" : ".sk-gtabs:not(.wb-gtabs)") + " .chip").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-gt") === type ? "true" : "false"); });
    if (window.MysteryBox) MysteryBox.stop();
    if (window.WordGames) WordGames.stop();
    if (window.MoreGames) MoreGames.stop();
    if (window.KidGames) KidGames.stop();
    if (window.SceneGames) SceneGames.stop();
    var gb0 = gbox(); if (gb0) { gb0.removeAttribute("data-th"); gb0.classList.remove("won"); } /* bỏ cảnh của trò chọn đáp án trước */
    var WG = type.indexOf("wg-") === 0 ? window.WordGames : type.indexOf("mg-") === 0 ? window.MoreGames : type.indexOf("kg-") === 0 ? window.KidGames : type.indexOf("sg-") === 0 ? window.SceneGames : null;
    if (WG) return WG.start(type.slice(3), gbox(), { words: pool.map(function (x) { return [x.ic, x.w]; }),
      sentences: pool.filter(function (x) { return x.ex; }).map(function (x) { return plain(fill(x.ex)); }), young: WG_YOUNG,
      maxWords: D.shortSent && D.shortSent.test(r.id) ? 5 : 0, /* SPEAK.shortSent: các bài chỉ xếp câu ngắn (Metro) */
      speak: speak, icon: icon, esc: esc, viT: vi, shuffle: shuffle, KID: KID, chime: chime, SPK: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/></svg>',
      onEnd: function (st) { if (st === 3) confetti(); if (!wb) markStep("games"); } });
    if (type === "mystery") return mysStart(); /* trò này tự hỏi "What's in the box?" */
    speak(GI[type] || "Let's play!");
    if (type === "memory") return memStart();
    gameShow();
  }
  /* tiến độ bằng chấm tròn (bé chưa đọc số), sao là số câu đúng ngay */
  function gTop() { return '<div class="sk-gtop"><span class="sk-prog" aria-label="' + (G.i + 1) + " / " + G.list.length + '">' + G.list.map(function (_, i) { return '<i class="' + (i < G.i ? "d" : i === G.i ? "c" : "") + '"></i>'; }).join("") + "</span><span>" + (G.score ? "⭐".repeat(G.score) : "") + "</span></div>"; }
  /* nút ◀ Next ▶ dưới mỗi câu, giống nút ◀ ▶ của On Stage (stageShow): bé bấm Next để xem câu sau dù chưa trả lời
     (không tính sai, xem gameEnd), bấm ◀ để xem lại câu trước. "say" đã có nút tiến (said/mic) nên chỉ thêm ◀. */
  function gNav() {
    var back = '<button class="sp-btn" type="button" data-g="g-prev"' + (G.i ? "" : " disabled") + ' aria-label="Back">◀</button>';
    return '<div class="sk-ctl" style="margin-top:10px">' + back + (G.type === "say" ? "" : '<button class="sp-btn go" type="button" data-g="g-next">Next ▶</button>') + "</div>";
  }
  /* Cảnh cho các trò chọn đáp án (Listen, Look, Fill the gap, Say it): mỗi câu một cảnh khác nhau, nút đáp án theo cảnh,
     trả lời đúng có hiệu ứng riêng (cô dặn 2026-12-15: trò này đơn điệu). CSS: .sk-gbox[data-th] trong speaking.css. */
  var GTH = [["space", "🚀 ✨ 🌙 ⭐"], ["garden", "🐝 🌻 🌷 🦋"], ["sea", "🐠 🐙 🐚 🐳"], ["candy", "🍭 🍬 🧁 🍩"], ["train", "🚂 🚃 🚃 🚃"]];
  function gTheme(box) {
    if (G.th == null) G.th = Math.floor(Math.random() * GTH.length);
    var t = GTH[(G.th + G.i) % GTH.length]; box.setAttribute("data-th", t[0]);
    return '<div class="sk-gdeco" aria-hidden="true">' + t[1].split(" ").map(function (e, k) { return '<b style="animation-delay:' + (k * 0.3) + 's">' + e + "</b>"; }).join("") + "</div>";
  }
  function gameShow() {
    var box = gbox(); if (!box || !G) return;
    box.removeAttribute("data-th"); box.classList.remove("won");
    if (G.i >= G.list.length) return gameEnd();
    box.scrollIntoView({ block: "nearest", behavior: "smooth" });
    var it = G.list[G.i]; G.miss = false;
    var TH = /^(listen|look|fill|say)$/.test(G.type) ? gTheme(box) : "";
    if (G.type === "listen") {
      box.innerHTML = TH + gTop() + '<div class="sk-gq"><button class="sp-btn go" type="button" data-g="hear">🔊 Listen</button></div><div class="sk-opts pics">' +
        options(it, 4, "ic").map(function (o) { return '<button class="sk-opt" type="button" data-g="ans" data-w="' + esc(o.w) + '" aria-label="picture">' + icon(o.ic) + "</button>"; }).join("") + "</div>" + gNav();
      setTimeout(function () { speak(it.w, { rate: 0.8, queue: true }); }, 300);
    } else if (G.type === "look") {
      box.innerHTML = TH + gTop() + '<div class="sk-gq"><span class="sk-gpic" aria-hidden="true">' + icon(it.ic) + '</span><span class="muted">What is it?</span></div><div class="sk-opts words">' +
        options(it, 4, "w").map(function (o) { return '<button class="sk-opt" type="button" data-g="ans" data-w="' + esc(o.w) + '">' + esc(o.w) + "</button>"; }).join("") + "</div>" + gNav();
    } else if (G.type === "fill") {
      var gap = fill(it.ex).replace(/<b>[\s\S]*?<\/b>/, '<span class="sk-gap">____</span>');
      box.innerHTML = TH + gTop() + '<div class="sk-gq col"><span class="sk-gpic sm" aria-hidden="true">' + icon(it.ic) + '</span><p class="sk-gsent">' + gap + '</p></div><div class="sk-opts words">' +
        options(it, 3, "w").map(function (o) { return '<button class="sk-opt" type="button" data-g="ans" data-w="' + esc(o.w) + '">' + esc(o.w) + "</button>"; }).join("") + "</div>" + gNav();
    } else if (G.type === "say") {
      box.innerHTML = TH + gTop() + '<div class="sk-gq col"><span class="sk-gpic" aria-hidden="true">' + icon(it.ic) + '</span><p class="sk-gword" id="gWord" hidden>' + esc(it.w) + "</p>" +
        '<p class="sk-gmsg" id="gMsg">' + (SR ? "Say the word!" : "Say the word, then check!") + "</p></div>" +
        '<div class="sk-ctl">' + (SR ? '<button class="sp-btn go" type="button" data-g="mic">🎤 Say it</button>' : "") +
        '<button class="sp-btn" type="button" data-g="hint">🔊 Help</button>' +
        '<button class="sp-btn" type="button" data-g="said">' + (SR ? "Next ▶" : "✓ I said it!") + "</button></div>" + gNav();
    }
  }
  function gameAnswer(btn) {
    var it = G.list[G.i], ok = btn.getAttribute("data-w") === it.w;
    if (!ok) { btn.classList.add("bad"); btn.disabled = true; G.miss = true; chime(false); return; }
    if (!G.miss) G.score++; G.res[G.i] = !G.miss;
    btn.classList.add("ok", "win"); var gb = gbox(); if (gb) gb.classList.add("won"); $$(".sk-opt").forEach(function (b) { b.disabled = true; }); chime(true);
    var next = function () { G.i++; gameShow(); };
    if (G.type === "fill") { var s = $(".sk-gsent"); if (s) s.innerHTML = fill(it.ex); speak(plain(fill(it.ex)), { onend: function () { setTimeout(next, 500); } }); }
    else { speak(it.w, { rate: 0.8 }); setTimeout(next, 1300); }
  }
  /* Say it: bé nói xong LUÔN có âm thanh. Đúng: chuông → máy đọc lại từ đúng → vỗ tay → câu sau.
     Sai: máy đọc mẫu để bé nói lại. Máy không nghe được gì: máy cũng đọc mẫu. */
  function sayResult(ok) {
    var it = G.list[G.i], m = $("#gMsg"), w = $("#gWord"), at = G.i; if (w) w.hidden = false;
    if (ok) {
      if (!G.miss) G.score++; G.res[G.i] = !G.miss; chime(true); confetti(24); if (m) m.textContent = "🎉 Great! " + it.w + "!";
      var done = false, fin = function () { if (done || !G || G.i !== at) return; done = true; applause(1); setTimeout(function () { if (G && G.i === at) { G.i++; gameShow(); } }, 1000); };
      setTimeout(function () { speak(it.w, { rate: 0.8, onend: fin }); }, 250); setTimeout(fin, 3000);
    }
    else { G.miss = true; chime(false); if (m) m.textContent = "Try again! Listen: " + it.w; setTimeout(function () { speak(it.w, { rate: 0.75 }); }, 250); }
  }
  function micListen() {
    var it = G.list[G.i], m = $("#gMsg"), rec, heard = null, over = false;
    try { rec = new SR(); } catch (e) { return; }
    rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 5;
    if (m) m.textContent = "👂 Listening…";
    /* chỉ phát âm thanh khi micro đã tắt hẳn (onend): iPad đang ghi âm thì không phát ra loa */
    function finish() {
      if (over) return; over = true;
      if (heard) {
        var target = it.w.toLowerCase();
        sayResult(heard.some(function (h) { return h.indexOf(target) >= 0 || target.indexOf(h) >= 0 && h.length > 2; }));
      } else {
        chime(false); if (m) m.textContent = "I can't hear you. Listen: " + it.w + ". Tap 🎤 and say it again!";
        setTimeout(function () { speak(it.w, { rate: 0.75 }); }, 250);
      }
    }
    rec.onresult = function (e) {
      heard = [];
      for (var i = 0; i < e.results[0].length; i++) heard.push(e.results[0][i].transcript.toLowerCase().trim());
      try { rec.stop(); } catch (x) {}
    };
    rec.onend = finish;
    rec.onerror = function () { setTimeout(finish, 300); };
    setTimeout(function () { if (!over) { try { rec.abort(); } catch (x) {} setTimeout(finish, 400); } }, 9000);
    rec.start();
  }
  function memStart() {
    var pick = (G.wb ? learnedFirst(G.pool) : shuffle(G.pool)).filter(function (x, k, a) { return a.findIndex(function (y) { return y.ic === x.ic; }) === k; }).slice(0, 6), cards = [];
    pick.forEach(function (x, k) { cards.push({ k: k, face: icon(x.ic), w: x.w, pic: true }, { k: k, face: esc(x.w), w: x.w }); });
    G.cards = shuffle(cards); G.open = []; G.done = 0; G.moves = 0; G.pairs = pick.length;
    gbox().innerHTML = '<div class="sk-gtop"><span>Find the pairs!</span><span id="gMoves">0 moves</span></div><div class="sk-mem">' +
      G.cards.map(function (c, i) { return '<button class="sk-mc' + (c.pic ? " pic" : "") + '" type="button" data-g="flip" data-i="' + i + '"><span class="back">?</span><span class="face">' + c.face + "</span></button>"; }).join("") + "</div>";
  }
  function memFlip(btn) {
    var i = +btn.getAttribute("data-i"), c = G.cards[i];
    if (btn.classList.contains("up") || G.open.length >= 2) return;
    btn.classList.add("up"); G.open.push({ i: i, el: btn }); if (!c.pic) speak(c.w, { rate: 0.85 });
    if (G.open.length < 2) return;
    G.moves++; var mv = $("#gMoves"); if (mv) mv.textContent = G.moves + " moves";
    var a = G.open[0], b = G.open[1];
    if (G.cards[a.i].k === G.cards[b.i].k) {
      a.el.classList.add("ok"); b.el.classList.add("ok"); KID.pairColor(a.el, b.el); G.open = []; G.done++; chime(true);
      if (G.done === G.pairs) setTimeout(gameEnd, 700);
    } else setTimeout(function () { a.el.classList.remove("up"); b.el.classList.remove("up"); G.open = []; }, 900);
  }
  /* 🎁 Mystery box: hộp quà bí mật, bé nói to tên hình thì hộp mở, chú vẹt nhại lại giọng bé */
  function mysStart() {
    MysteryBox.start(gbox(), {
      items: G.list.map(function (it) { return { pic: icon(it.ic), word: it.w }; }),
      speak: speak, chime: chime, confetti: confetti,
      head: function (i) { G.i = i; return gTop(); },
      onResult: function (i, ok) { G.res[i] = ok; if (ok) G.score++; },
      onEnd: function () { G.i = G.list.length; gameEnd(); }
    });
  }
  function gameEnd() {
    /* luật sao: KID.score trong assets/steps.js. Memory: lật mỗi cặp đúng = 1 lượt; tối đa gấp đôi số cặp vẫn 3 sao.
       Câu bé bấm Next bỏ qua (chưa trả lời, G.res[i] undefined) không tính vào tổng, không tính sai. */
    var doneRes = G.res.filter(function (r) { return r !== undefined; });
    var S = G.type === "memory" ? KID.score({ ok: G.pairs, n: G.moves, stars: (G.moves - G.pairs) / G.moves > 0.7 ? 1 : G.moves <= G.pairs * 2 ? 3 : 2,
        count: ["✅ " + G.pairs + " pairs · " + G.moves + " moves", G.pairs + " cặp · " + G.moves + " lượt lật"] })
      : KID.score({ ok: doneRes.filter(Boolean).length, n: doneRes.length, res: doneRes });
    gbox().innerHTML = '<div class="sk-gend">' + S.html +
      '<button class="btn primary" type="button" data-g="start"' + (G.wb ? ' data-wbp="1"' : "") + ' data-gt="' + G.type + '">↺ Play again</button></div>';
    speak(S.say); if (S.stars === 3) confetti(); if (!G.wb) markStep("games");
  }
  document.addEventListener("click", function (e) {
    var card = e.target.closest("[data-card]");
    if (card && cur.r) { if (hasSpeech) speechSynthesis.cancel(); sayCard(poolOf(cur.r)[+card.getAttribute("data-card")], card); return; }
    var b = e.target.closest("[data-g]"); if (!b) return;
    var a = b.getAttribute("data-g");
    if (a === "allwords" && cur.r) {
      var P = poolOf(cur.r), els = $$(".sk-wc"), k = 0, id = ++AW;
      (function nx() { if (k >= P.length || id !== AW) return; var x = P[k], el = els[k]; k++; if (el) { var dg = el.closest("details"); if (dg && !dg.open) dg.open = true; el.scrollIntoView({ block: "nearest", behavior: "smooth" }); } sayCard(x, el, function () { setTimeout(nx, 400); }); })();
      return;
    }
    if (a === "start") { gameStart(b.getAttribute("data-gt"), b.hasAttribute("data-wbp")); return; }
    if (!G) return;
    if (a === "hear") speak(G.list[G.i].w, { rate: 0.75 });
    if (a === "ans") gameAnswer(b);
    if (a === "flip") memFlip(b);
    if (a === "mic") micListen();
    if (a === "hint") { G.miss = true; var w = $("#gWord"); if (w) w.hidden = false; speak(G.list[G.i].w, { rate: 0.75 }); }
    if (a === "said") sayResult(true);
    if (a === "g-prev" && G.i > 0) { G.i--; gameShow(); }
    if (a === "g-next") { G.i++; gameShow(); }
  });

  /* ---------- sự kiện ---------- */
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-step-go],a.go-next,[data-ksay]")) return; /* nút bước: assets/steps.js */
    var b = e.target.closest("[data-sk]");
    var sayB = e.target.closest("[data-say]");
    if (sayB && !b) { speak(sayB.getAttribute("data-say")); sayB.classList.add("on"); setTimeout(function () { sayB.classList.remove("on"); }, 900); return; }
    var tab = e.target.closest(".sk-tab"); if (tab) { showTask(+tab.getAttribute("data-ti")); return; }
    var lv = e.target.closest(".sk-lv"); if (lv) { showTask(+lv.getAttribute("data-lv")); return; }
    var ln = e.target.closest(".sk-ln");
    if (ln && !b) {
      stop(); var g = lines(curTask())[+ln.getAttribute("data-k")], v = VOICE[g.who] || VOICE.N;
      $$(".sk-ln").forEach(function (n) { n.classList.remove("on", "peek"); }); ln.classList.add("on", "peek");
      speak(g.say, { voice: v.voice, pitch: v.pitch, onend: function () { ln.classList.remove("on"); setTimeout(function () { ln.classList.remove("peek"); }, 1500); } });
      return;
    }
    if (!b) return;
    var a = b.getAttribute("data-sk");
    if (a === "listen" || a === "repeat" || a === "roleA" || a === "roleB") { if (b.getAttribute("aria-pressed") === "true") stop(); else run(a); }
    if (a === "stop") stop();
    if (a === "self") selfMode(b);
    if (a === "stage") stageOpen();
    if (a === "prevtask") { showTask(prevTi(cur.r, cur.ti)); $("#task").scrollIntoView({ behavior: "smooth" }); }
    if (a === "nexttask") { showTask(nextTi(cur.r, cur.ti)); $("#task").scrollIntoView({ behavior: "smooth" }); }
    if (a === "st-close") closeStage();
    if (a === "st-start") stageStart();
    if (a === "st-again") stageOpen();
    if (a === "st-nexttask" && cur && nextTi(cur.r, cur.ti) >= 0) { closeStage(); showTask(nextTi(cur.r, cur.ti)); stageOpen(); }
    if (a === "st-play" && REC.url) playRec(b);
    if (!ST || ST.i < 0) return;
    if (a === "st-next") { if (ST.i >= ST.L.length - 1) stageEnd(); else { if (!STAGE_QUIET) { applause(1); confetti(24); } ST.i++; stageShow(); } }
    if (a === "st-prev" && ST.i > 0) { ST.i--; stageShow(); }
    if (a === "st-hint") { var g = ST.L[ST.i], v = VOICE[g.who] || VOICE.N; speak(g.say, { rate: (D.rate || 0.85) - 0.1, voice: v.voice, pitch: v.pitch }); }
    if (a === "st-text") { ST.text = !ST.text; stageShow(); }
  });
  document.addEventListener("keydown", function (e) {
    if (!ST) return;
    if (e.key === "Escape") closeStage();
    if (ST && ST.i >= 0 && (e.key === "ArrowRight" || e.key === " ") && e.target.tagName !== "BUTTON") { e.preventDefault(); if (ST.i >= ST.L.length - 1) stageEnd(); else { ST.i++; stageShow(); } }
    if (ST && ST.i > 0 && e.key === "ArrowLeft") { ST.i--; stageShow(); }
  });
  document.addEventListener("input", function (e) {
    if (e.target.id !== "skName") return;
    setKidName(e.target.value);
    /* cập nhật tên trong bài mà không vẽ lại ô nhập */
    var n = nameOf(); $$(".sk-nm").forEach(function (s) { s.textContent = n; });
  });
  /* nhóm từ thu gọn (groupCards): nhớ các nhóm đang mở của bài */
  document.addEventListener("toggle", function (e) {
    if (!e.target.classList || !e.target.classList.contains("sk-wgrp") || !cur.r) return;
    var open = $$(".sk-wgrp[open]").map(function (d) { return d.getAttribute("data-wg"); });
    try { localStorage.setItem("lophoc.wgrp." + cur.r.id, JSON.stringify(open)); } catch (err) {}
  }, true);
  /* ô thông tin người học: gõ xong (rời ô hoặc Enter) thì lưu và vẽ lại bài */
  document.addEventListener("change", function (e) {
    if (!e.target.classList || !e.target.classList.contains("sk-prof")) return;
    try { localStorage.setItem("lophoc-profile-" + e.target.getAttribute("data-pk"), e.target.value.trim()); } catch (err) {}
    if (cur.r) showTask(cur.ti);
  });
  document.addEventListener("change", function (e) { if (e.target.id === "skAge") setKidAge(e.target.value); if ((e.target.id === "skName" || e.target.id === "skAge") && cur.r) showTask(cur.ti); });

  /* Bài tập về nhà theo Unit (assets/homework.js, nạp trước file này; chỉ bật khi trang có SPEAK.homework) */
  var HW = D.homework && window.SpeakHomework ? window.SpeakHomework({ D: D, speak: speak, chime: chime, icon: icon, esc: esc, plain: plain, fill: fill, vi: vi, shuffle: shuffle, confetti: confetti, applause: applause, stop: stop }) : null;

  head();
  route();
  function collapseGuide() {
    var blocks = $$('#view .block, #main .block');
    blocks.forEach(function (blk, idx) {
      var h3 = blk.querySelector('h3'); if (!h3) return;
      var btn = document.createElement('button');
      btn.className = 'blk-tog'; btn.type = 'button'; btn.setAttribute('aria-label', 'Thu gon/mo');
      btn.textContent = idx < 2 ? '▾' : '▸';
      h3.appendChild(btn);
      if (idx >= 2) blk.classList.add('blk-collapsed');
      btn.onclick = function (e) {
        e.stopPropagation();
        var col = blk.classList.toggle('blk-collapsed');
        btn.textContent = col ? '▸' : '▾';
      };
    });
  }
  window.addEventListener("hashchange", function () { route(); var m = $("#view"); if (m && document.documentElement.scrollTop > m.offsetTop) m.scrollIntoView(); });
})();
