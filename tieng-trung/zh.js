/* Tiếng Trung: phần chạy chung cho mọi trang bài học (Mầm non, Lớp 1, các lớp sau).
   Trang khai báo window.ZH rồi nạp ../../assets/steps.js và file này. Trang chạy trong khung của tieng-trung/index.html
   (menu trái theo cấp lớp, giống web tiếng Anh), mở riêng cũng được.
   Hash: #lo-trinh (lộ trình, thanh điệu, pinyin), #u1, #u2… (bài).
   ZH = { key:"mau-giao/gd1" (khóa lưu ⭐), phase, span, title, lead, stats, goals, knowNote, lessonPlan, sessionParts, next,
          img:"../../assets/img/" (thư mục hình vẽ), units:[…] }
   Unit = { id:"u2", n:"Unit 2", zh, py, vi, ic, review?, words:[…], keys?:[[Hán, pinyin, nghĩa]] (bước 📝 Câu mẫu), talk:[…], roles?:["👨","🙂"],
          speech:{t,intro,lines,end}, games?:[…], moreGames?:[…], tips:[…], home:[…] }   ZH.roles: nhân vật hội thoại của cả trang (mặc định 🐼, 🙂)
   Từ: [hình, chữ Hán, pinyin, nghĩa, {s:"tiếng kêu", sp:"pinyin"}?]  hoặc  [hình, chữ Hán, pinyin, nghĩa, câu ví dụ, pinyin câu, nghĩa câu]
   Hình: emoji, "n:3" (ô số), "c:#hex" (ô màu), "i:ten.svg" (hình vẽ trong assets/img/).
   Câu: [chữ Hán, pinyin, nghĩa] (hội thoại thêm vai 0 = 🐼, 1 = 🙂). Từ khóa bọc <b>…</b>.
   Trò viết tay (games / moreGames): pick (mode listen | read | sound), phrase, count, simon, match, pairs, gap, đứng đầu bước 🎮 Chơi;
   sau đó là bộ trò dùng chung của web tiếng Anh (xem sharedGames). Mẫu câu dùng {w} (từ), {s} (tiếng kêu). */
(function () {
  "use strict";
  var Z = window.ZH; if (!Z) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var strip = function (s) { return String(s || "").replace(/<[^>]+>/g, ""); };
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("zh." + k); return v === null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("zh." + k, v); } catch (e) {} }
  };
  var NUM = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];
  var NUMPY = ["líng", "yī", "èr", "sān", "sì", "wǔ", "liù", "qī", "bā", "jiǔ", "shí"];
  /* 3 kiểu ghi từ: [hình, Hán, pinyin, nghĩa, {s,sp}?] · [hình, Hán, pinyin, nghĩa, câu, pinyin câu, nghĩa câu] (Lớp 1)
     · [hình, Hán, pinyin, nghĩa, {s,sp} hoặc "", câu, pinyin câu, nghĩa câu] (Mầm non) */
  var W = function (a) {
    var o = { ic: a[0], zh: a[1], py: a[2], vi: a[3] };
    if (a.length >= 8) { if (a[4] && typeof a[4] === "object") o.x = a[4]; if (a[5]) o.ex = [a[5], a[6] || "", a[7] || ""]; }
    else if (a[4] && typeof a[4] === "object") o.x = a[4]; else if (a[4]) o.ex = [a[4], a[5] || "", a[6] || ""];
    return o;
  };
  var inFrame = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();

  /* ---------- thanh điệu, pinyin (dùng chung mọi trang, trang có thể ghi đè) ---------- */
  var TONES = Z.tones || [
    ["妈", "mā", "Thanh 1", "Cao và phẳng, giữ giọng như hát một nốt cao. Gần thanh ngang tiếng Việt nhưng cao hơn.", "ˉ"],
    ["麻", "má", "Thanh 2", "Đi từ giữa lên cao, như dấu sắc khi hỏi lại “hả?”.", "ˊ"],
    ["马", "mǎ", "Thanh 3", "Xuống thấp rồi lên, như dấu hỏi kéo dài. Trong câu nói nhanh chỉ cần xuống thấp, gần dấu nặng.", "ˇ"],
    ["骂", "mà", "Thanh 4", "Từ cao rơi mạnh xuống, dứt khoát như ra lệnh. Ngắn hơn dấu huyền.", "ˋ"],
    ["吗", "ma", "Thanh nhẹ", "Ngắn, nhẹ, không dấu. Hay gặp ở chữ thứ hai: 爸爸, 谢谢.", "·"]];
  var TONE_DRILL = Z.toneDrill || ["妈妈骂马吗？", "Māma mà mǎ ma?", "Mẹ mắng con ngựa à?"];
  var TONE_RULES = Z.toneRules || [
    'Hai thanh 3 đứng liền nhau: chữ đầu đọc thành thanh 2. <span class="hz">你好</span> nǐ hǎo → <b>ní</b> hǎo.',
    '<span class="hz">不</span> bù đứng trước thanh 4 đọc thành bú: <span class="hz">不是</span> bú shì, <span class="hz">不会</span> bú huì.',
    '<span class="hz">一</span> yī trước thanh 4 đọc yí (<span class="hz">一个</span> yí ge), trước thanh 1, 2, 3 đọc yì (<span class="hz">一只</span> yì zhī). Đếm số đứng riêng vẫn đọc yī.'];
  var PINYIN = Z.pinyin || [
    ["b – p", "八 / 怕", "bā / pà", "b không bật hơi (gần “p” trong “pin” tiếng Việt). p bật hơi mạnh: để tờ giấy trước miệng, giấy phải rung."],
    ["d – t", "大 / 他", "dà / tā", "d như “t” tiếng Việt, không bật hơi. t bật hơi mạnh như “th”."],
    ["g – k", "哥 / 可", "gē / kě", "g như “c” tiếng Việt. k bật hơi mạnh."],
    ["j – q – x", "鸡 / 七 / 西", "jī / qī / xī", "Miệng dẹt như đang cười. j gần “ch” mềm, q là “ch” bật hơi, x gần “x”. Không đọc j thành “gi”."],
    ["zh – ch – sh – r", "猪 / 吃 / 书 / 热", "zhū / chī / shū / rè", "Uốn đầu lưỡi lên vòm miệng. zh gần “tr”, ch là “tr” bật hơi, sh gần “s” uốn lưỡi, r gần “r” nhẹ."],
    ["z – c – s", "子 / 菜 / 四", "zǐ / cài / sì", "Lưỡi thẳng, chạm sau răng trên. z gần “ch” đầu lưỡi, c là z bật hơi (“ts”), s như “x”."],
    ["i sau z c s zh ch sh r", "四 / 吃", "sì / chī", "Chữ i ở đây đọc như “ư”, không đọc “i”."],
    ["ü", "绿 / 鱼", "lǜ / yú", "Tròn môi như nói “u” nhưng lưỡi đặt như nói “i”. Sau j q x y viết u nhưng vẫn đọc ü: 去 qù."],
    ["e", "饿 / 喝", "è / hē", "Gần “ưa” hoặc “ơ”, không đọc “e” tiếng Việt."],
    ["er", "二 / 耳", "èr / ěr", "Nói “ơ” rồi cuốn lưỡi lên."],
    ["-n – -ng", "山 / 上", "shān / shàng", "-n như “an”, -ng như “ang” (âm mũi ở phía sau)."]];

  /* ---------- giọng đọc tiếng Trung ---------- */
  var hasSpeech = "speechSynthesis" in window;
  var SPEED = parseFloat(store.get("speed", "1")) || 1;
  function lang(v) { return String(v.lang || "").replace("_", "-").toLowerCase(); }
  function score(v) {
    var l = lang(v), n = v.name || "", s = 0;
    if (/^zh-(hk|mo)|yue/.test(l) || /cantonese|粤/i.test(n)) return -100; /* tiếng Quảng Đông: bỏ */
    if (/^(zh-cn|cmn|zh-hans|zh$)/.test(l)) s += 20; else if (/^zh-tw/.test(l)) s += 6;
    if (/natural|neural|premium|enhanced|online/i.test(n)) s += 40;
    if (/google/i.test(n)) s += 30;
    if (/xiaoxiao|xiaoyi|yunxi|yunjian|tingting|lili|yaoyao|huihui|kangkang/i.test(n)) s += 10;
    return s;
  }
  function zhVoices() {
    if (!hasSpeech) return [];
    return speechSynthesis.getVoices().filter(function (v) { return /^(zh|cmn)/.test(lang(v)); })
      .map(function (v, i) { return { v: v, s: score(v), i: i }; }).filter(function (x) { return x.s > -50; })
      .sort(function (a, b) { return b.s - a.s || a.i - b.i; }).map(function (x) { return x.v; });
  }
  var vid = function (v) { return v.voiceURI || v.name; };
  function voiceFor(role) {
    var vs = zhVoices(); if (!vs.length) return null;
    var want = store.get("voice", ""), main = vs[0];
    vs.forEach(function (v) { if (vid(v) === want) main = v; });
    if (!role) return main;
    var rest = vs.filter(function (v) { return v !== main; });
    return rest.length ? rest[(role - 1) % rest.length] : main;
  }
  function speak(text, o) {
    o = o || {}; text = strip(text).replace(/…+/g, "，").replace(/＿+/g, "，");
    if (!hasSpeech || !text) { if (o.onend) setTimeout(o.onend, 600); return; }
    if (!o.queue) speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text); u.lang = "zh-CN";
    var v = voiceFor(o.role || 0); if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = Math.max(0.4, (o.rate || 0.85) * SPEED);
    if (o.role && zhVoices().length < 2) u.pitch = 1.35;
    var fired = false, end = function () { if (!fired) { fired = true; if (o.onend) o.onend(); } };
    u.onend = end; u.onerror = end;
    /* Chrome đôi khi không báo đọc xong: tự đi tiếp sau thời gian ước tính */
    setTimeout(end, 1500 + text.length * 380 / SPEED);
    speechSynthesis.speak(u);
  }
  var say = function (text, role) { return new Promise(function (r) { speak(text, { queue: true, role: role, onend: r }); }); };
  var RUN = 0;
  function stopAll() { RUN++; if (typeof stopShared === "function") stopShared(); if (hasSpeech) speechSynthesis.cancel(); $$(".on-say").forEach(function (e) { e.classList.remove("on-say"); }); $$(".z-yt").forEach(function (e) { e.remove(); }); }
  if (hasSpeech) speechSynthesis.onvoiceschanged = function () { fillVoices(); warnVoice(); };

  var actx = null;
  function chime(happy) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      (happy ? [523, 659, 784, 1047] : [330, 294]).forEach(function (f, i) {
        var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.09;
        o.type = "triangle"; o.frequency.value = f; o.connect(g); g.connect(actx.destination);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        o.start(t); o.stop(t + 0.25);
      });
    } catch (e) {}
  }
  var PRAISE = ["真棒！", "太好了！", "很好！", "你真厉害！"];
  function oops(el) { chime(false); speak("再试一次！"); if (el) { el.classList.remove("wiggle"); void el.offsetWidth; el.classList.add("wiggle"); } }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-zh]"); if (!b) return;
    stopAll(); b.classList.add("on-say");
    var t = b.getAttribute("data-zh"), ex = b.getAttribute("data-ex");
    speak(t, { role: +(b.getAttribute("data-role") || 0), onend: function () { if (!ex) b.classList.remove("on-say"); } });
    if (ex) speak(ex, { queue: true, onend: function () { b.classList.remove("on-say"); } });
  });

  /* ---------- hiển thị ---------- */
  var IMG = Z.img || "../../assets/img/";
  /* hình khối "s:cube:#1E88E5", hình toán "m:🍎*3 + 🍎/2", chữ to "t:S", cờ "f:vn", hoa sen "lotus" (chép từ speaking.js và van-hoa-viet-nam.html) */
  var SH = { circle: '<circle cx="50" cy="50" r="40"/>', square: '<rect x="13" y="13" width="74" height="74" rx="4"/>', triangle: '<polygon points="50,9 93,88 7,88"/>',
    rectangle: '<rect x="5" y="25" width="90" height="50" rx="4"/>', star: '<polygon points="50,5 61,38 96,38 68,58 79,92 50,71 21,92 32,58 4,38 39,38"/>',
    heart: '<path d="M50 88C12 61 5 33 24 21c14-8 26 3 26 9 0-6 12-17 26-9 19 12 12 40-26 67z"/>',
    cube: '<rect x="14" y="34" width="52" height="52"/><polygon points="14,34 34,14 86,14 66,34"/><polygon points="66,34 86,14 86,66 66,86"/><polygon points="14,34 34,14 86,14 66,34" fill="#fff" fill-opacity=".4"/><polygon points="66,34 86,14 86,66 66,86" fill="#000" fill-opacity=".2"/>',
    cuboid: '<rect x="6" y="40" width="66" height="40"/><polygon points="6,40 28,18 94,18 72,40"/><polygon points="72,40 94,18 94,58 72,80"/><polygon points="6,40 28,18 94,18 72,40" fill="#fff" fill-opacity=".4"/><polygon points="72,40 94,18 94,58 72,80" fill="#000" fill-opacity=".2"/>',
    sphere: '<circle cx="50" cy="50" r="40"/><ellipse cx="36" cy="34" rx="12" ry="8" fill="#fff" fill-opacity=".45" stroke="none"/>',
    cylinder: '<path d="M22 20v60a28 9 0 0 0 56 0V20"/><ellipse cx="50" cy="20" rx="28" ry="9"/><ellipse cx="50" cy="20" rx="28" ry="9" fill="#fff" fill-opacity=".4"/>',
    cone: '<path d="M50 8L80 78a30 10 0 0 1-60 0z"/><ellipse cx="50" cy="78" rx="30" ry="10" fill="#000" fill-opacity=".15"/>' };
  function star5(cx, cy, r, fill) { var p = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.4 : r; p.push((cx + rr * Math.cos(a)).toFixed(1) + "," + (cy + rr * Math.sin(a)).toFixed(1)); } return '<polygon points="' + p.join(" ") + '" fill="' + fill + '"/>'; }
  function flagSvg(bg, inner) { return '<svg class="ic-flag" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" rx="3" fill="' + bg + '" stroke="rgba(0,0,0,.15)"/>' + inner + "</svg>"; }
  var FLAGS = { vn: function () { return flagSvg("#DA251D", star5(30, 20, 11, "#FFDD00")); }, blue: function () { return flagSvg("#2F6FC0", star5(30, 20, 11, "#FFFFFF")); }, yellow: function () { return flagSvg("#F3C623", '<circle cx="30" cy="20" r="10" fill="#D7261E"/>'); } };
  var LOTUS = '<svg class="ic-flag" viewBox="0 0 60 50" aria-hidden="true"><path d="M30 44C18 44 8 38 4 30c8 0 16 3 26 14z" fill="#3E9A6A"/><path d="M30 44c12 0 22-6 26-14-8 0-16 3-26 14z" fill="#3E9A6A"/>' +
    '<path d="M30 42C20 36 14 26 16 14c8 6 13 16 14 28z" fill="#E98AA8"/><path d="M30 42c10-6 16-16 14-28-8 6-13 16-14 28z" fill="#E98AA8"/>' +
    '<path d="M30 42c-6-8-7-22 0-36 7 14 6 28 0 36z" fill="#F4B6C8" stroke="#D9668A" stroke-width="1"/></svg>';
  function mathPic(s) {
    return '<span class="z-m">' + s.split(" ").map(function (t) {
      var m = t.match(/^(.+?)([*\/])(\d+)$/);
      if (!m) return t.indexOf(":") > 0 ? icon(t) : '<b class="z-m-op">' + esc(t) + "</b>";
      var one = icon(m[1]), out = "";
      for (var i = 0; i < +m[3]; i++) out += m[2] === "/" ? '<span class="z-m-x">' + one + "</span>" : "<span>" + one + "</span>";
      return '<span class="z-m-g" style="grid-template-columns:repeat(' + Math.min(+m[3], 5) + ',auto)">' + out + "</span>";
    }).join("") + "</span>";
  }
  function icon(ic) {
    ic = String(ic || "");
    if (!ic) return "";
    if (/^n:/.test(ic)) return '<span class="ic-n">' + esc(ic.slice(2)) + "</span>";
    if (/^c:/.test(ic)) return '<span class="ic-c" style="background:' + esc(ic.slice(2)) + '"></span>';
    if (/^s:/.test(ic)) { var sp = ic.slice(2).split(":"); return '<span class="ic-e"><svg class="ic-shp" viewBox="0 0 100 100" aria-hidden="true"><g fill="' + esc(sp[1] || "#1E88E5") + '" stroke="rgba(0,0,0,.25)" stroke-width="3">' + (SH[sp[0]] || "") + "</g></svg></span>"; }
    if (/^m:/.test(ic)) return mathPic(ic.slice(2));
    if (/^t:/.test(ic)) return '<span class="ic-n">' + esc(ic.slice(2)) + "</span>";
    if (/^f:/.test(ic) && FLAGS[ic.slice(2)]) return '<span class="ic-e">' + FLAGS[ic.slice(2)]() + "</span>";
    if (ic === "lotus") return '<span class="ic-e">' + LOTUS + "</span>";
    if (/^i:/.test(ic)) return '<img class="ic-i" src="' + esc(IMG + ic.slice(2)) + '" alt="">';
    if (/^dz:/.test(ic)) ic = (window.SPEECH_ART || {})[ic.slice(3)] || "🖼️"; /* tranh vẽ tay của bài Speech (assets/speech-art.js) */
    else if (/^pos:/.test(ic)) ic = window.POS ? window.POS(ic.slice(4)) : "📦"; /* hình vị trí (assets/pos-art.js) */
    if (/^<svg[\s>]/.test(ic)) return '<span class="ic-e">' + ic.replace(/<script[\s\S]*?<\/script>|\son\w+=/gi, "") + "</span>"; /* hình vẽ sẵn trong kho từ tiếng Anh */
    return '<span class="ic-e">' + esc(ic) + "</span>";
  }
  /* chữ Hán + pinyin + nghĩa; chữ Hán và pinyin cho phép <b> (từ khóa) */
  function line3(zh, py, vi) {
    return (zh ? '<span class="hz" lang="zh-CN">' + zh + "</span>" : "") + (py ? '<span class="py">' + py + "</span>" : "") + (vi ? '<span class="vi">' + esc(vi) + "</span>" : "");
  }
  function tpl(t, w, k) {
    var s = w.x && w.x.s ? (k === 0 ? w.x.s : w.x.sp) : "";
    return String(t[k] || "").replace(/\{w\}/g, [w.zh, w.py, w.vi][k]).replace(/\{s\}/g, s);
  }

  /* ---------- đầu trang ---------- */
  if ($("#pTitle")) $("#pTitle").innerHTML = Z.title;
  if ($("#pLead")) $("#pLead").textContent = Z.lead;
  if ($("#pStats")) $("#pStats").innerHTML = (Z.stats || []).map(function (s) { return '<span class="stat"><b>' + s[0] + "</b>" + esc(s[1]) + "</span>"; }).join("");
  var PY = store.get("py", "1") === "1", VI = store.get("vi", "1") === "1";
  function applyView() { document.body.classList.toggle("no-py", !PY); document.body.classList.toggle("no-vi", !VI); }
  applyView();


  /* ---------- 👤 Thông tin của tôi: mỗi người tự điền, bài học tự đổi theo ----------
     Dữ liệu bài viết theo hồ sơ mặc định (cô Ngà). Khi chạy, các chuỗi mặc định dưới đây được thay bằng thông tin người học:
       tên 秋芽 / Qiūyá / Thu Ngà · thành phố 胡志明市 / Húzhìmíng Shì / Thành phố Hồ Chí Minh
       nghề 软件测试员 / ruǎnjiàn cèshìyuán / nhân viên kiểm thử phần mềm · tuổi 二十七岁 / èrshíqī suì / 27 tuổi · năm sinh 一九九九年 / yī jiǔ jiǔ jiǔ nián / năm 1999
     Viết bài mới thì dùng đúng các chuỗi này khi nói về người học. Tuổi tự tính theo năm sinh (sang năm tự tăng). */
  /* Gợi ý: 34 tỉnh thành (từ 1/7/2025) và các nghề hay gặp, [tên tiếng Việt, chữ Hán, pinyin]. Người học tự gõ được tỉnh thành, nghề khác. */
  var CITIES = [
    ["Thành phố Hồ Chí Minh", "胡志明市", "Húzhìmíng Shì"], ["Hà Nội", "河内", "Hénèi"], ["Huế", "顺化", "Shùnhuà"], ["Hải Phòng", "海防", "Hǎifáng"],
    ["Đà Nẵng", "岘港", "Xiàngǎng"], ["Cần Thơ", "芹苴", "Qínjū"], ["Tuyên Quang", "宣光", "Xuānguāng"], ["Cao Bằng", "高平", "Gāopíng"],
    ["Lai Châu", "莱州", "Láizhōu"], ["Lào Cai", "老街", "Lǎojiē"], ["Thái Nguyên", "太原", "Tàiyuán"], ["Điện Biên", "奠边", "Diànbiān"],
    ["Lạng Sơn", "谅山", "Liàngshān"], ["Sơn La", "山罗", "Shānluó"], ["Phú Thọ", "富寿", "Fùshòu"], ["Bắc Ninh", "北宁", "Běiníng"],
    ["Quảng Ninh", "广宁", "Guǎngníng"], ["Hưng Yên", "兴安", "Xīng'ān"], ["Ninh Bình", "宁平", "Níngpíng"], ["Thanh Hóa", "清化", "Qīnghuà"],
    ["Nghệ An", "乂安", "Yì'ān"], ["Hà Tĩnh", "河静", "Héjìng"], ["Quảng Trị", "广治", "Guǎngzhì"], ["Quảng Ngãi", "广义", "Guǎngyì"],
    ["Gia Lai", "嘉莱", "Jiālái"], ["Khánh Hòa", "庆和", "Qìnghé"], ["Lâm Đồng", "林同", "Líntóng"], ["Đắk Lắk", "多乐", "Duōlè"],
    ["Đồng Nai", "同奈", "Tóngnài"], ["Tây Ninh", "西宁", "Xīníng"], ["Vĩnh Long", "永隆", "Yǒnglóng"], ["Đồng Tháp", "同塔", "Tóngtǎ"],
    ["Cà Mau", "金瓯", "Jīn'ōu"], ["An Giang", "安江", "Ānjiāng"]];
  var JOBS = [
    ["nhân viên kiểm thử phần mềm", "软件测试员", "ruǎnjiàn cèshìyuán"], ["lập trình viên", "程序员", "chéngxùyuán"], ["giáo viên", "老师", "lǎoshī"],
    ["sinh viên", "学生", "xuésheng"], ["kỹ sư", "工程师", "gōngchéngshī"], ["bác sĩ", "医生", "yīshēng"], ["y tá", "护士", "hùshi"],
    ["nhân viên văn phòng", "公司职员", "gōngsī zhíyuán"], ["kế toán", "会计", "kuàijì"], ["nhà thiết kế", "设计师", "shèjìshī"],
    ["nhân viên bán hàng", "销售员", "xiāoshòuyuán"], ["người kinh doanh", "商人", "shāngrén"], ["tài xế", "司机", "sījī"],
    ["đầu bếp", "厨师", "chúshī"], ["công nhân", "工人", "gōngrén"], ["nông dân", "农民", "nóngmín"], ["nội trợ", "家庭主妇", "jiātíng zhǔfù"]];
  var DEF_PROFILE = { zh: "秋芽", py: "Qiūyá", vi: "Thu Ngà", year: 1999, cityVi: "Thành phố Hồ Chí Minh", cityZh: "胡志明市", cityPy: "Húzhìmíng Shì",
    jobVi: "nhân viên kiểm thử phần mềm", jobZh: "软件测试员", jobPy: "ruǎnjiàn cèshìyuán" };
  var PROFILE = (function () { try { return Object.assign({}, DEF_PROFILE, JSON.parse(store.get("profile", "{}")) || {}); } catch (e) { return Object.assign({}, DEF_PROFILE); } })();
  function numZh(n) { if (n <= 10) return NUM[n]; var t = Math.floor(n / 10), u = n % 10; return (t > 1 ? NUM[t] : "") + "十" + (u ? NUM[u] : ""); }
  function numPy(n) { if (n <= 10) return NUMPY[n]; var t = Math.floor(n / 10), u = n % 10; return (t > 1 ? NUMPY[t] : "") + "shí" + (u ? NUMPY[u] : ""); }
  function yearZh(y) { return String(y).split("").map(function (d) { return NUM[+d]; }).join("").replace(/零/g, "〇"); }
  function yearPy(y) { return String(y).split("").map(function (d) { return NUMPY[+d]; }).join(" "); }
  function applyProfile() {
    var now = new Date().getFullYear(), dAge = now - DEF_PROFILE.year, age = Math.max(1, Math.min(99, now - (+PROFILE.year || DEF_PROFILE.year)));
    var D = DEF_PROFILE, P = PROFILE, or = function (a, b) { return a || b; };
    var name = { zh: PROFILE.zh || PROFILE.vi || DEF_PROFILE.zh, py: PROFILE.py || PROFILE.vi || PROFILE.zh || DEF_PROFILE.py, vi: PROFILE.vi || PROFILE.zh || DEF_PROFILE.vi };
    var y = +PROFILE.year || DEF_PROFILE.year;
    /* tuổi viết sẵn trong bài là 27 (cô sinh 1999, viết năm 2026) */
    var pairs = [
      ["二十七<b>岁</b>", numZh(age) + "<b>岁</b>"], ["èrshíqī <b>suì</b>", numPy(age) + " <b>suì</b>"],
      ["二十七岁", numZh(age) + "岁"], ["èrshíqī suì", numPy(age) + " suì"], ["27 tuổi", age + " tuổi"],
      ["一九九九年", yearZh(y) + "年"], ["yī jiǔ jiǔ jiǔ nián", yearPy(y) + " nián"], ["năm 1999", "năm " + y],
      [D.cityZh, or(P.cityZh, P.cityVi || D.cityZh)], [D.cityPy, or(P.cityPy, P.cityVi || D.cityPy)], [D.cityVi, or(P.cityVi, D.cityVi)],
      [D.jobZh, or(P.jobZh, P.jobVi || D.jobZh)], [D.jobPy, or(P.jobPy, P.jobVi || D.jobPy)], [D.jobVi, or(P.jobVi, D.jobVi)],
      ["秋芽", name.zh], ["Qiūyá", name.py], ["Thu Ngà", name.vi]
    ].filter(function (p) { return p[0] !== p[1]; });
    if (!pairs.length) return;
    var fix = function (str) { pairs.forEach(function (p) { str = str.split(p[0]).join(p[1]); }); return str; };
    (function walk(o) {
      if (!o || typeof o !== "object") return;
      Object.keys(o).forEach(function (k) { var v = o[k]; if (typeof v === "string") o[k] = fix(v); else if (v && typeof v === "object") walk(v); });
    })(Z.units);
    ["goals", "knowNote", "lead"].forEach(function (k) { if (typeof Z[k] === "string") Z[k] = fix(Z[k]); else if (Z[k]) Z[k] = Z[k].map(fix); });
  }
  applyProfile();
  function profileLine() {
    var age = new Date().getFullYear() - (+PROFILE.year || DEF_PROFILE.year);
    return '<span class="hz" lang="zh-CN">' + esc(PROFILE.zh || PROFILE.vi) + "</span> " + esc(PROFILE.vi) + " · " + age + " tuổi · " + esc(PROFILE.cityVi) + " · " + esc(PROFILE.jobVi);
  }
  function openProfile() {
    closeAll();
    var dl = function (id, list) { return '<datalist id="' + id + '">' + list.map(function (x) { return '<option value="' + esc(x[0]) + '">' + esc(x[1]) + "</option>"; }).join("") + "</datalist>"; };
    var trio = function (k, label, list, ph) {
      return '<fieldset class="zp-set"><legend>' + label + '</legend><label>Tiếng Việt (gõ hoặc chọn gợi ý)<input name="' + k + 'Vi" list="zp-' + k + '" value="' + esc(PROFILE[k + "Vi"]) + '" placeholder="' + esc(ph[0]) + '" autocomplete="off"></label>' +
        '<span class="zp-row"><label>Chữ Hán<input name="' + k + 'Zh" value="' + esc(PROFILE[k + "Zh"]) + '" placeholder="' + esc(ph[1]) + '" lang="zh-CN"></label><label>Pinyin<input name="' + k + 'Py" value="' + esc(PROFILE[k + "Py"]) + '" placeholder="' + esc(ph[2]) + '"></label></span>' + dl("zp-" + k, list) + "</fieldset>";
    };
    allBg = document.createElement("div"); allBg.className = "zn-bg";
    allBg.innerHTML = '<form class="zn-box zp-box" role="dialog" aria-modal="true" aria-label="Thông tin của tôi"><div class="zn-head"><h3>👤 Thông tin của tôi</h3><button type="button" class="zn-x" aria-label="Đóng">✕</button></div>' +
      '<div class="zp-body"><p class="muted">Bài học (giới thiệu bản thân, hội thoại, bài tự nói) sẽ dùng tên, tuổi, thành phố và nghề của bạn. Thông tin chỉ lưu trên máy này.</p>' +
      '<label>Tên tiếng Trung (chữ Hán)<input name="zh" value="' + esc(PROFILE.zh) + '" placeholder="秋芽" lang="zh-CN"></label>' +
      '<label>Pinyin của tên<input name="py" value="' + esc(PROFILE.py) + '" placeholder="Qiūyá"></label>' +
      '<label>Tên tiếng Việt<input name="vi" value="' + esc(PROFILE.vi) + '" placeholder="Thu Ngà"></label>' +
      '<label>Năm sinh<input name="year" type="number" min="1930" max="' + new Date().getFullYear() + '" value="' + esc(PROFILE.year) + '"></label>' +
      trio("city", "Tỉnh, thành phố", CITIES, ["Đà Nẵng", "岘港", "Xiàngǎng"]) + trio("job", "Nghề", JOBS, ["kế toán", "会计", "kuàijì"]) +
      '<p class="muted zp-tip">Chọn gợi ý (34 tỉnh thành mới, các nghề hay gặp) thì chữ Hán và pinyin tự điền. Không có trong gợi ý thì tự gõ. Để trống chữ Hán thì bài dùng tên tiếng Việt.</p>' +
      '<div class="zp-acts"><button type="submit" class="btn primary">💾 Lưu và tải lại bài</button><button type="button" class="btn" data-reset>↺ Về mặc định</button></div></div></form>';
    document.body.appendChild(allBg);
    var f = $("form", allBg);
    allBg.addEventListener("click", function (e) { if (e.target === allBg || e.target.closest(".zn-x")) setTimeout(closeAll, 0); });
    allBg.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
    $("[data-reset]", f).onclick = function () { store.set("profile", "{}"); location.reload(); };
    [["city", CITIES], ["job", JOBS]].forEach(function (x) {
      var k = x[0], el = f.elements[k + "Vi"];
      el.addEventListener("input", function () {
        var low = el.value.trim().toLowerCase(), m = x[1].filter(function (r) { return r[0].toLowerCase() === low; })[0];
        if (m) { f.elements[k + "Zh"].value = m[1]; f.elements[k + "Py"].value = m[2]; }
      });
    });
    f.onsubmit = function (e) {
      e.preventDefault();
      var v = function (n) { return String(f.elements[n].value || "").trim(); };
      store.set("profile", JSON.stringify({ zh: v("zh"), py: v("py"), vi: v("vi"), year: +v("year") || DEF_PROFILE.year,
        cityVi: v("cityVi"), cityZh: v("cityZh"), cityPy: v("cityPy"), jobVi: v("jobVi"), jobZh: v("jobZh"), jobPy: v("jobPy") }));
      location.reload();
    };
    f.elements.zh.focus();
  }

  /* thanh trên của bài (giống thanh ‹ Unit › … ☰ của web tiếng Anh) */
  var units = Z.units, unitById = function (id) { return units.filter(function (u) { return u.id === id; })[0]; };
  /* 📦 Bài nói 🎤 Luyện nói mỗi Unit một file <khối>/bai-noi/<mã>.js (cho trang nhẹ, cô dặn 2026-12-16).
     Trang ghi window.ZH_TF = { mã: phiên bản }; file gọi ZH_TASKS("mã", function (V) { V.tasks = [...]; V.tasks.unshift(...); }).
     Mở Unit nào thì tải bài nói của Unit đó (và tải sẵn Unit kế tiếp). */
  var ZTF = window.ZH_TF || {}, ZDIR = Z.taskDir || "bai-noi/", ZWAIT = {};
  window.ZH_TASKS = function (k, fn) {
    var V = (window.ZHV || {})[k]; if (!V || V._tf) return; V._tf = 1; fn(V);
    units.forEach(function (u) { if (u.src === k) { u.tasks = V.tasks; u._tf = 1; } });
  };
  needZ.ok = function (u) { return !u.src || !ZTF[u.src] || !!u._tf; };
  function needZ(u, cb) {
    if (!u || !u.src || !ZTF[u.src] || u._tf) { cb(true); return; }
    var w = ZWAIT[u.src]; if (w) { w.push(cb); return; }
    w = ZWAIT[u.src] = [cb];
    var sc = document.createElement("script"); sc.src = ZDIR + u.src + ".js?v=" + ZTF[u.src];
    var done = function () { delete ZWAIT[u.src]; sc.remove(); w.forEach(function (f) { f(!!u._tf); }); };
    sc.onload = done; sc.onerror = done; document.head.appendChild(sc);
  }

  /* ---------- 🎨 Picture talk: mẫu câu của Unit (window.ZHPAT, vd mau-giao/pat.js), bấm hình để thay từ ----------
     Câu ví dụ của mỗi thẻ từ cũng lấy từ đây (mẫu đầu tiên có từ đó), để mọi Unit cùng một cách ví dụ. */
  var ZPAT = window.ZHPAT || {};
  var cap1 = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  function putX(frame, val, caps) { var i = frame.indexOf("{x}"); if (i < 0) return frame; var before = frame.slice(0, i); if (caps && /(^|[.!?]\s*)$/.test(before) && !/^</.test(val)) val = cap1(val); return before + val + frame.slice(i + 3); }
  function boldIn(s, w) { var i = String(s).toLowerCase().indexOf(String(w).toLowerCase()); return i < 0 ? "<b>" + s + "</b>" : s.slice(0, i) + "<b>" + s.slice(i, i + w.length) + "</b>" + s.slice(i + w.length); }
  function patsOf(u) {
    if (u._pats !== undefined) return u._pats;
    var P = ZPAT[u.src]; if (!P) return (u._pats = null);
    var by = {}; u.words.forEach(function (a) { by[a[1]] = a; });
    u._pats = P.map(function (p) {
      var f = p.f === "*" ? u.words.map(function (a) { return [a[1], a[1], a[2], a[3]]; })
        : typeof p.f === "string" ? p.f.split(" ").filter(function (z) { return by[z]; }).map(function (z) { var a = by[z]; return [z, z, a[2], a[3]]; })
        : p.f.filter(function (x) { return by[x[0]]; });
      return { zh: p.zh, py: p.py, vi: p.vi, fills: f.map(function (x) { return { w: x[0], ic: by[x[0]][0], zh: x[1], py: x[2], vi: x[3] }; }) };
    }).filter(function (p) { return p.fills.length; });
    return u._pats;
  }
  function patLine(p, f, bold) {
    return [putX(p.zh, bold ? boldIn(f.zh, f.w) : f.zh, false), putX(p.py, bold ? boldIn(f.py, bold) : f.py, true), putX(p.vi, f.vi, true)];
  }
  /* câu ví dụ của thẻ từ = mẫu câu đầu tiên có chứa đúng chữ của từ */
  units.forEach(function (u) {
    var P = patsOf(u); if (!P) return;
    u.words = u.words.map(function (a) {
      for (var i = 0; i < P.length; i++) for (var j = 0; j < P[i].fills.length; j++) {
        var f = P[i].fills[j]; if (f.w !== a[1] || f.zh.indexOf(a[1]) < 0) continue;
        var pyw = f.py.toLowerCase().indexOf(String(a[2]).toLowerCase()) >= 0 ? a[2] : f.py;
        var l = patLine(P[i], f, pyw);
        return [a[0], a[1], a[2], a[3], (a[4] && typeof a[4] === "object") ? a[4] : "", l[0], l[1], l[2]];
      }
      return a;
    });
  });
  var PT = { p: 0, k: 0 };
  function ptBody(u) {
    var P = patsOf(u); if (!P) return "";
    if (!P[PT.p]) PT.p = 0; var p = P[PT.p]; if (!p.fills[PT.k]) PT.k = 0; var f = p.fills[PT.k], l = patLine(p, f, f.py);
    var chip = function (q) { var x = q.fills[0]; return /^\{x\}[。！？!?.]?$/.test(q.zh) ? x.zh : q.zh.replace("{x}", "＿"); };
    var shut = store.get("ptshut", "1") !== "0";
    return '<div class="z-pt' + (shut ? " shut" : "") + '"><button type="button" class="z-pth" data-ptfold aria-expanded="' + !shut + '">🎨 <b>Nói theo tranh</b> <span class="muted">Bấm một hình để thay từ vào câu.</span><span class="z-ptcar" aria-hidden="true">▾</span></button><div class="z-ptin">' +
      (P.length > 1 ? '<div class="z-ptpats">' + P.map(function (q, i) { return '<button type="button" class="z-ptc" data-ptp="' + i + '" aria-pressed="' + (i === PT.p) + '"><span class="hz" lang="zh-CN">' + esc(chip(q)) + "</span></button>"; }).join("") + "</div>" : "") +
      '<button type="button" class="z-ptsay" data-zh="' + esc(strip(l[0])) + '"><span class="z-ptbig">' + icon(f.ic) + '</span><span class="z-ptl">' + line3(l[0], l[1], l[2]) + '</span><span aria-hidden="true">🔊</span></button>' +
      '<div class="z-ptgrid">' + p.fills.map(function (x, k) { return '<button type="button" class="z-ptpic" data-ptk="' + k + '" aria-pressed="' + (k === PT.k) + '" aria-label="' + esc(x.vi) + '">' + icon(x.ic) + "</button>"; }).join("") +
      '<button type="button" class="z-ptpic" data-ptk="dice" aria-label="Chọn ngẫu nhiên">🎲</button></div></div></div>';
  }
  /* bé chọn từ mới: các câu trong bài Nói theo có từ cùng nhóm thì đổi theo (chữ Hán, pinyin, nghĩa) */
  /* tiếng kêu tiếng Việt, để câu nghĩa đổi theo khi đổi con vật */
  var VISND = { "哞哞": "ủm bò", "哼哼": "ụt ịt", "嘎嘎": "quạc quạc", "咯咯": "cục tác", "汪汪": "gâu gâu", "喵喵": "meo meo", "咩咩": "be be", "咴咴": "hí hí", "喔喔": "ò ó o", "叽叽": "chíp chíp", "咕噜咕噜": "gù gù", "吱吱": "chít chít", "呃啊": "be-he" };
  function ptSubTalk(box, u) {
    var P = patsOf(u), p = P[PT.p], to = p.fills[PT.k]; if (!u.talk) return;
    if (!u.talk0) u.talk0 = u.talk.map(function (l) { return l.slice(); });
    var by = {}; u.words.forEach(function (a) { by[a[1]] = a; });
    var all = u.talk0.map(function (l) { return l[0]; }).join("|");
    var from = p.fills.map(function (x) { return by[x.w]; }).filter(function (a) { return a && all.indexOf(a[1]) >= 0; }).sort(function (a, b) { return all.indexOf(a[1]) - all.indexOf(b[1]) || b[1].length - a[1].length; })[0];
    var toA = by[to.w];
    var rep = function (s, a, b) { return a && b && a !== b ? String(s).split(a).join(b) : s; };
    var repCI = function (s, a, b) { if (!a || !b || a === b) return s; return String(s).replace(new RegExp(a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), function (m) { return m.charAt(0) === m.charAt(0).toUpperCase() ? cap1(b) : b; }); };
    $$(".z-bub", box).forEach(function (el) {
      var i = +el.getAttribute("data-i"), l = u.talk0[i].slice(), hide = false;
      if (from && toA && from !== toA) {
        var fs = from[4] && from[4].s, ts = toA[4] && toA[4].s;
        l[0] = rep(l[0], from[1], toA[1]); l[1] = repCI(l[1], from[2], toA[2]); l[2] = repCI(l[2], from[3], toA[3]);
        if (fs && ts) { l[0] = rep(l[0], fs, ts); l[1] = repCI(l[1], from[4].sp, toA[4].sp); l[2] = repCI(l[2], VISND[fs], VISND[ts]); }
        hide = !!(fs && !ts && u.talk0[i][0].indexOf(fs) >= 0);
      }
      el.closest(".z-line").style.display = hide ? "none" : "";
      el.setAttribute("data-zh", strip(l[0])); el.innerHTML = line3(l[0], l[1], l[2]);
    });
  }
  function bindPT(box, u) {
    var host = $(".z-pthost", box); if (!host) return;
    host.onclick = function (e) {
      var fb = e.target.closest("[data-ptfold]");
      if (fb) { var sh = fb.parentNode.classList.toggle("shut"); fb.setAttribute("aria-expanded", String(!sh)); store.set("ptshut", sh ? "1" : "0"); return; }
      var b = e.target.closest("[data-ptp],[data-ptk]"); if (!b) return;
      var P = patsOf(u);
      if (b.hasAttribute("data-ptp")) { PT.p = +b.getAttribute("data-ptp"); PT.k = 0; }
      else { var v = b.getAttribute("data-ptk"), n = P[PT.p].fills.length; PT.k = v === "dice" ? (n > 1 ? (PT.k + 1 + Math.floor(Math.random() * (n - 1))) % n : 0) : +v; }
      host.innerHTML = ptBody(u);
      stopAll(); speak($(".z-ptsay", host).getAttribute("data-zh"));
      if (b.hasAttribute("data-ptk")) ptSubTalk(box, u);
    };
  }
  document.body.classList.add("zn-ready");
  $("#units").innerHTML = '<div class="zn">' +
    '<a class="zn-arw" id="znPrev" href="#" aria-label="Bài trước">‹</a>' +
    '<button type="button" class="zn-cur" id="znCur" title="Tất cả bài"></button>' +
    '<a class="zn-arw" id="znNext" href="#" aria-label="Bài sau">›</a>' +
    '<span class="zn-title" id="znTitle"></span><span class="zn-sp"></span>' +
    '<button type="button" class="zn-btn zn-tg" id="tgPy" aria-pressed="' + PY + '" title="Hiện/ẩn pinyin">Pinyin</button>' +
    '<button type="button" class="zn-btn zn-tg" id="tgVi" aria-pressed="' + VI + '" title="Hiện/ẩn nghĩa tiếng Việt">Nghĩa</button>' +
    '<button type="button" class="zn-btn" id="znAll" title="Tất cả bài">☰ <b>Tất cả</b></button>' +
    '<span class="zn-pop"><button type="button" class="zn-btn zn-gear" id="znGear" aria-haspopup="true" aria-expanded="false" title="Tốc độ đọc, giọng đọc, lộ trình">⚙️</button>' +
    '<span class="zn-menu" id="znMenu" hidden><b class="zn-mh">Tốc độ đọc</b><span class="zn-speed">' +
    [[0.6, "🐌 Rất chậm"], [0.8, "🐢 Chậm"], [1, "🐇 Thường"]].map(function (s) { return '<button type="button" class="z-tg" data-speed="' + s[0] + '" aria-pressed="' + (s[0] === SPEED) + '">' + s[1] + "</button>"; }).join("") +
    '</span><b class="zn-mh">Hiện chữ</b><span class="zn-speed"><button type="button" class="z-tg" data-tg="py" aria-pressed="' + PY + '">Pinyin</button><button type="button" class="z-tg" data-tg="vi" aria-pressed="' + VI + '">Nghĩa</button></span><b class="zn-mh">Giọng đọc</b><select id="zVoice" aria-label="Giọng đọc"></select><button type="button" class="zn-mi" id="znProfile">👤 Thông tin của tôi</button><a class="zn-mi" href="#lo-trinh">🗺️ Lộ trình, thanh điệu, pinyin</a></span></span></div>';
  function syncTg() {
    $$("#tgPy,[data-tg=py]").forEach(function (b) { b.setAttribute("aria-pressed", String(PY)); });
    $$("#tgVi,[data-tg=vi]").forEach(function (b) { b.setAttribute("aria-pressed", String(VI)); });
    applyView();
  }
  $$("#tgPy,[data-tg=py]").forEach(function (b) { b.onclick = function () { PY = !PY; store.set("py", PY ? "1" : "0"); syncTg(); }; });
  $$("#tgVi,[data-tg=vi]").forEach(function (b) { b.onclick = function () { VI = !VI; store.set("vi", VI ? "1" : "0"); syncTg(); }; });
  var gear = $("#znGear"), menu = $("#znMenu");
  gear.onclick = function (e) { e.stopPropagation(); menu.hidden = !menu.hidden; gear.setAttribute("aria-expanded", String(!menu.hidden)); if (!menu.hidden) fillVoices(); };
  document.addEventListener("click", function (e) { if (!e.target.closest(".zn-pop")) { menu.hidden = true; gear.setAttribute("aria-expanded", "false"); } });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) menu.hidden = true; });
  $$("[data-speed]").forEach(function (b) {
    b.onclick = function () {
      SPEED = parseFloat(b.getAttribute("data-speed")); store.set("speed", String(SPEED));
      $$("[data-speed]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      speak("你好，我是熊猫。");
    };
  });
  function fillVoices() {
    var sel = $("#zVoice"); if (!sel) return;
    var vs = zhVoices(), cur = voiceFor(0);
    sel.innerHTML = vs.length ? vs.map(function (v) { return '<option value="' + esc(vid(v)) + '"' + (cur && vid(cur) === vid(v) ? " selected" : "") + ">" + esc(v.name.replace(/^Microsoft\s+/, "").replace(/\s*-\s*Chinese.*$/, "")) + "</option>"; }).join("") : "<option>Chưa có giọng tiếng Trung</option>";
    sel.disabled = !vs.length;
  }
  $("#zVoice").onchange = function () { store.set("voice", this.value); speak("你好，我是熊猫。"); };
  fillVoices();
  function warnVoice() {
    var box = $("#zWarn"); if (!box) return;
    if (!hasSpeech) { box.hidden = false; box.innerHTML = "<b>Trình duyệt này không đọc được.</b> Mở trang bằng Chrome, Edge hoặc Safari."; return; }
    box.hidden = zhVoices().length > 0;
    box.innerHTML = '<details><summary><b>🔇 Máy chưa có giọng đọc tiếng Trung</b>, bấm 🔊 sẽ không nghe được. Bấm vào đây xem cách thêm.</summary>' +
      "<ul><li><b>Máy tính Windows:</b> dễ nhất là mở trang bằng <b>Microsoft Edge</b> (có sẵn giọng Xiaoxiao rất hay). Hoặc vào Cài đặt → Thời gian và ngôn ngữ → Giọng nói → Thêm giọng nói → Tiếng Trung (Giản thể).</li>" +
      "<li><b>iPhone, iPad:</b> Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Trung, tải một giọng về.</li>" +
      "<li><b>Android:</b> Cài đặt → Hệ thống → Ngôn ngữ → Chuyển văn bản thành giọng nói → Dịch vụ của Google → tải gói Tiếng Trung.</li></ul>Thêm xong thì tải lại trang.</details>";
  }
  setTimeout(warnVoice, 1200);

  /* bảng ☰ Tất cả bài: thẻ hình to */
  var allBg = null;
  function closeAll() { if (allBg) { allBg.remove(); allBg = null; } }
  function openAll() {
    closeAll();
    allBg = document.createElement("div"); allBg.className = "zn-bg";
    allBg.innerHTML = '<div class="zn-box" role="dialog" aria-modal="true" aria-label="Tất cả bài"><div class="zn-head"><h3>' + esc(Z.phase || "Tất cả bài") + '</h3><button type="button" class="zn-x" aria-label="Đóng">✕</button></div><div class="zn-grid">' +
      '<a class="zn-card zn-teach" href="#lo-trinh"><span class="zn-cic">🗺️</span><b>Lộ trình</b><small>Thanh điệu, pinyin, lịch học</small></a>' +
      units.map(function (u) {
        var d = doneCount(u);
        return '<a class="zn-card" href="#' + u.id + '"' + (location.hash === "#" + u.id ? ' aria-current="page"' : "") + '><span class="zn-cic">' + u.ic + "</span><b>" + esc(u.n) + '</b><span class="hz" lang="zh-CN">' + esc(u.zh) + "</span><small>" + esc(u.vi) + "</small>" + (d ? '<i class="zn-st">' + "⭐".repeat(d) + "</i>" : "") + "</a>";
      }).join("") + "</div></div>";
    document.body.appendChild(allBg);
    allBg.addEventListener("click", function (e) { if (e.target === allBg || e.target.closest(".zn-x") || e.target.closest(".zn-card")) setTimeout(closeAll, 0); });
    allBg.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
    $(".zn-x", allBg).focus();
  }
  $("#znAll").onclick = openAll; $("#znCur").onclick = openAll;
  $("#znProfile").onclick = function () { menu.hidden = true; openProfile(); };
  document.addEventListener("click", function (e) { if (e.target.closest("[data-profile]")) openProfile(); });
  function syncBar(u) {
    var i = u ? units.indexOf(u) : -1, p = units[i - 1], n = units[i + 1];
    var prev = $("#znPrev"), next = $("#znNext");
    prev.href = p ? "#" + p.id : "#lo-trinh"; prev.setAttribute("aria-disabled", String(!u));
    next.href = n ? "#" + n.id : (u ? "#lo-trinh" : "#" + units[0].id); next.setAttribute("aria-disabled", String(!!u && !n));
    $("#znCur").innerHTML = u ? '<span class="zn-cic">' + u.ic + "</span><span>" + esc(u.n) + "</span>" : '<span class="zn-cic">🗺️</span><span>Lộ trình</span>';
    $("#znTitle").innerHTML = u ? '<span class="hz" lang="zh-CN">' + esc(u.zh) + "</span>" + '<span class="zn-tvi">' + esc(u.vi) + "</span>" : esc(Z.phase || "");
  }

  /* ---------- sao đã học (dùng chung với thanh bước của steps.js) ---------- */
  var KEY = Z.key || location.pathname;
  var STEPS = [
    { k: "listen", ic: "👂", t: "Nghe", say: "Bấm vào từng thẻ để nghe, rồi nói theo 3 lần. Chú ý dấu thanh trên pinyin." },
    { k: "keys", ic: "📝", t: "Câu mẫu", say: "Nghe từng câu mẫu, nói theo, rồi bấm 🙈 Ẩn chữ và nhìn nghĩa để tự nói câu tiếng Trung." },
    { k: "talk", ic: "🗣️", t: "Nói theo", say: "Nghe cả đoạn 2 lần, rồi đóng vai: đến lượt bạn thì nói, máy đọc lại để bạn so." },
    { k: "play", ic: "🎮", t: "Chơi", say: "Chọn một trò. Sai thì thử lại, không bị trừ điểm." },
    { k: "speak", ic: "🎤", t: "Tự nói", say: "Nghe cả bài, nói theo từng câu, rồi bấm 🙈 Ẩn chữ và tự nói cả bài." },
    { k: "tasks", ic: "🎤", t: "Luyện nói", say: "Chọn một bài nói. Nghe cả bài, nói theo từng câu, đóng vai, rồi bấm 🙈 Ẩn chữ để tự nói nhìn tranh." },
    { k: "write", ic: "✍️", t: "Luyện viết", say: "Chọn một từ. Bấm ▶ Xem cách viết, rồi ✍️ Tự viết từng nét lên ô. Viết được rồi thì thử 🙈 Không nhìn mẫu." },
    { k: "tips", ic: "💡", t: "Mẹo", say: "Mẹo phát âm và cách luyện thêm trong ngày." }];
  var curUnit = null;
  if (window.KID) KID.setup({ store: "zh.steps", id: function () { return curUnit ? KEY + "/" + curUnit.id : null; }, stop: stopAll, say: function () {} });
  function doneCount(u) {
    try { var a = JSON.parse(localStorage.getItem("zh.steps") || "{}")[KEY + "/" + u.id] || {}; return Object.keys(a).length; } catch (e) { return 0; }
  }

  /* ---------- lộ trình ---------- */
  function roadmap() {
    if (Z.guide) return '<div class="u-head"><span class="u-ic" aria-hidden="true">🗺️</span><div><span class="u-n">' + esc(Z.phase) + '</span><h2>Cách ôn và lịch ôn</h2><span class="u-vi">' + esc(Z.span) + "</span></div></div>" +
      '<div class="block zp-card"><span class="zp-ic" aria-hidden="true">👤</span><div><b>Bài nói đang dùng thông tin của:</b><br>' + profileLine() + '</div><button type="button" class="btn" data-profile>✏️ Sửa</button></div>' +
      '<div class="block">' + Z.guide + "</div>" +
      '<div class="block"><h3 class="z-h3">Các bài ôn</h3><div class="z-tblw"><table class="z-tbl"><thead><tr><th>Bài</th><th>Khi nào</th><th>Bài nói</th></tr></thead><tbody>' +
      units.map(function (u) { return '<tr><td><a href="#' + u.id + '">' + u.ic + " " + esc(u.n) + '</a><span class="hz" lang="zh-CN">' + esc(u.zh) + '</span><span class="vi-plain">' + esc(u.vi) + "</span></td><td>" + esc(u.when || "") + "</td><td>" + (u.tasks || []).map(function (t) { return icon(t.ic) + " " + esc(t.vi); }).join("<br>") + "</td></tr>"; }).join("") +
      "</tbody></table></div></div>";
    var h = '<div class="u-head"><span class="u-ic" aria-hidden="true">🗺️</span><div><span class="u-n">' + esc(Z.phase) + '</span><h2>Lộ trình</h2><span class="u-vi">' + esc(Z.span) + "</span></div></div>";
    h += '<div class="block zp-card"><span class="zp-ic" aria-hidden="true">👤</span><div><b>Bài học đang dùng thông tin của:</b><br>' + profileLine() + '</div><button type="button" class="btn" data-profile>✏️ Sửa</button></div>';
    h += '<div class="block"><h3 class="z-h3">Mục tiêu</h3><ul class="z-list">' + (Z.goals || []).map(function (g) { return "<li>" + g + "</li>"; }).join("") + "</ul>" +
      (Z.knowNote ? '<p class="z-note">' + Z.knowNote + "</p>" : "") + "</div>";
    h += '<div class="block"><h3 class="z-h3">🎵 Bốn thanh điệu</h3><p class="muted">Bấm vào từng ô để nghe. Mỗi buổi học, khởi động bằng cách đọc theo 4 ô này.</p><div class="z-tones">' +
      TONES.map(function (t) { return '<button type="button" class="z-tone" data-zh="' + esc(t[0]) + '"><span class="z-tmark">' + esc(t[4]) + '</span><span class="hz" lang="zh-CN">' + esc(t[0]) + '</span><span class="py">' + esc(t[1]) + "</span><b>" + esc(t[2]) + "</b><small>" + esc(t[3]) + "</small></button>"; }).join("") +
      '</div><button type="button" class="z-drill" data-zh="' + esc(TONE_DRILL[0]) + '">' + line3(esc(TONE_DRILL[0]), esc(TONE_DRILL[1]), TONE_DRILL[2]) + "</button>" +
      '<ul class="z-list">' + TONE_RULES.map(function (r) { return "<li>" + r + "</li>"; }).join("") + "</ul></div>";
    h += '<div class="block"><h3 class="z-h3">🔤 Âm pinyin người Việt hay nhầm</h3><p class="muted">Bấm vào dòng để nghe các chữ ví dụ.</p><div class="z-tblw"><table class="z-tbl"><thead><tr><th>Âm</th><th>Ví dụ</th><th>Cách đọc</th></tr></thead><tbody>' +
      PINYIN.map(function (r) { return '<tr data-zh="' + esc(r[1].replace(/\s*\/\s*/g, "。")) + '"><td><b>' + esc(r[0]) + '</b></td><td><span class="hz" lang="zh-CN">' + esc(r[1]) + '</span><span class="py">' + esc(r[2]) + "</span></td><td>" + esc(r[3]) + "</td></tr>"; }).join("") +
      "</tbody></table></div></div>";
    if (Z.lessonPlan) h += '<div class="block"><h3 class="z-h3">Một buổi học 25 phút</h3><div class="z-plan">' +
      Z.lessonPlan.map(function (s) { return '<div class="z-pstep"><span class="z-min">' + s[0] + "′</span><div><b>" + esc(s[1]) + "</b><small>" + esc(s[2]) + "</small></div></div>"; }).join("") + "</div></div>";
    var parts = Z.sessionParts || ["Làm quen từ mới", "Mẫu câu và trò chơi", "Tự nói và ôn"];
    h += '<div class="block"><h3 class="z-h3">' + esc(Z.schedTitle || ("Lịch " + units.length + " tuần · mỗi tuần 1 Unit, 3 buổi")) + '</h3><div class="z-tblw"><table class="z-tbl"><thead><tr><th>' + esc(Z.schedCol || "Tuần") + "</th><th>" + esc(Z.unitWord || "Unit") + "</th>" +
      parts.map(function (s, i) { return "<th>Buổi " + "ABC"[i] + "<small>" + esc(s) + "</small></th>"; }).join("") + "</tr></thead><tbody>" +
      units.map(function (u, i) {
        return "<tr><td>" + (i + 1) + '</td><td><a href="#' + u.id + '">' + u.ic + " " + esc(u.n) + '</a><span class="hz" lang="zh-CN">' + esc(u.zh) + '</span><span class="vi-plain">' + esc(u.vi) + "</span></td>" +
          "<td>👂 " + u.words.length + " từ mới" + (u.keys ? ", 📝 " + u.keys.length + " câu mẫu" : ", thanh điệu") + "</td><td>🗣️ Hội thoại, 🎮 trò chơi</td><td>🎤 Bài nói" + '<span class="hz" lang="zh-CN">' + esc(u.speech ? u.speech.t[0] : "") + "</span></td></tr>";
      }).join("") + "</tbody></table></div></div>";
    if (Z.next) h += '<div class="block z-nextb"><b>' + esc(Z.next) + "</b></div>";
    return h;
  }

  /* ---------- nội dung các bước ---------- */
  function stepListen(u) {
    var ws = u.words.map(W), hasEx = ws.some(function (w) { return w.ex; });
    return '<div class="z-words' + (hasEx ? " has-ex" : "") + '">' + ws.map(function (w) {
      var t = w.zh + (w.x && w.x.s ? "。" + w.x.s + "！" : "");
      return '<button type="button" class="z-word" data-zh="' + esc(t) + '"' + (w.ex ? ' data-ex="' + esc(strip(w.ex[0])) + '"' : "") + '><span class="z-wic">' + icon(w.ic) + "</span>" + line3(esc(w.zh), esc(w.py), w.vi) +
        (w.x && w.x.s ? '<span class="z-snd"><span class="hz" lang="zh-CN">' + esc(w.x.s) + '</span> <span class="py">' + esc(w.x.sp) + "</span></span>" : "") +
        (w.ex ? '<span class="z-ex">' + line3(w.ex[0], w.ex[1], w.ex[2]) + "</span>" : "") + "</button>";
    }).join("") + "</div>";
  }
  function bindListen(box) {
    $("[data-act=allw]", box).onclick = async function () {
      stopAll(); var my = RUN;
      for (var el of $$(".z-word", box)) {
        if (my !== RUN) return; el.classList.add("on-say"); el.scrollIntoView({ block: "nearest", behavior: "smooth" });
        await say(el.getAttribute("data-zh")); if (my !== RUN) return;
        await wait(900); el.classList.remove("on-say");
      }
    };
  }

  var ROLES = Z.roles || ["🐼", "🙂"];
  function stepTalk(u) {
    PT = { p: 0, k: 0 };
    var R = u.roles || ROLES, pt = patsOf(u) ? '<div class="z-pthost">' + ptBody(u) + "</div>" : "";
    if (!u.talk || !u.talk.length) return pt;
    return pt + '<div class="z-acts"><button type="button" class="btn primary" data-run="all">▶ Nghe cả đoạn</button><button type="button" class="btn" data-run="1">🎭 Bạn là ' + R[1] + '</button><button type="button" class="btn" data-run="0">🎭 Bạn là ' + R[0] + '</button><button type="button" class="btn" data-run="stop">⏹ Dừng</button></div>' +
      '<div class="z-talk">' + (u.talk || []).map(function (l, i) {
        var r = l[3] || 0;
        return '<div class="z-line r' + r + '"><span class="z-av" aria-hidden="true">' + (r ? R[1] : R[0]) + '</span><button type="button" class="z-bub" data-i="' + i + '" data-role="' + r + '" data-zh="' + esc(strip(l[0])) + '">' + line3(l[0], l[1], l[2]) + "</button></div>";
      }).join("") + "</div>";
  }
  function turnBadge(el, txt) { var s = document.createElement("span"); s.className = "z-yt"; s.textContent = txt || "🎤 Đến lượt bạn!"; el.appendChild(s); return s; }
  function bindTalk(box, u) {
    if (u) bindPT(box, u);
    $$("[data-run]", box).forEach(function (b) {
      b.onclick = async function () {
        var mode = b.getAttribute("data-run"); stopAll(); if (mode === "stop") return;
        var my = RUN, me = mode === "all" ? -1 : +mode;
        for (var el of $$(".z-bub", box)) {
          if (my !== RUN) return; if (el.closest(".z-line").style.display === "none") continue;
          var r = +el.getAttribute("data-role"), t = el.getAttribute("data-zh");
          el.classList.add("on-say"); el.scrollIntoView({ block: "nearest", behavior: "smooth" });
          if (r === me) { var bd = turnBadge(el); await wait(Math.max(2600, t.length * 520 / SPEED)); if (my !== RUN) return; bd.remove(); }
          await say(t, r); if (my !== RUN) return;
          await wait(500); el.classList.remove("on-say");
        }
      };
    });
  }

  /* ---------- 🎮 Chơi: dùng chung bộ trò của web tiếng Anh (cô dặn 2026-12-16 "làm Game như của Tiếng Anh, thay các game cũ") ----------
     assets/word-games.js (🏎️ 🎣 🚂 💂 👏 ☁️ 📹), kid-games.js (🌑 🦊 🏠 🐹 🎴, chỉ Mầm non), more-games.js (✈️ 🔮 + thanh chọn trò carousel),
     scene-games.js (🌻 🕷️ 👾 🏰 🧙 ✨). Trang nạp các file đó trước zh.js. Mầm non: bản chỉ nghe và bấm hình; Lớp 1 trở lên: nhìn hình chọn chữ Hán.
     Máy chỉ đọc phần chữ Hán (lời hướng dẫn tiếng Anh của trò thì bỏ qua); chữ tiếng Anh trên màn hình thay bằng nghĩa tiếng Việt (zhGameVi).
     Trò viết tay của Unit (games / moreGames, ví dụ ❓ Đố vui của Văn hóa) vẫn giữ, đứng đầu. */
  var YOUNG = /^mau-giao\//.test(KEY);
  var GNAME = { race: "Đua xe", fish: "Câu cá", train: "Tàu hỏa", guard: "Lính gác", react: "Thả tim", rise: "Bay lên mây", call: "Gọi video",
    shadow: "Tìm bóng", fox: "Giúp cáo con", home: "Thỏ về nhà", peek: "Ú òa", pairs: "Lật thẻ", plane: "Lái máy bay", ball: "Quả cầu pha lê",
    sun: "Vườn hoa", spider: "Nhện leo", monster: "Cho quái vật ăn", castle: "Xây lâu đài", witch: "Nồi phép thuật", wand: "Đũa thần" };
  function gWords(u) {
    var seen = {};
    return (u.words || []).map(W).filter(function (w) { if (!w.ic || !w.zh || seen[w.ic] || seen[w.zh]) return false; seen[w.ic] = seen[w.zh] = 1; return true; })
      .map(function (w) { return [icon(w.ic), w.zh]; });
  }
  function sharedGames(u) {
    var ws = gWords(u), out = [], add = function (lib, k, e) { out.push({ type: "shared", lib: lib, kind: k, name: e + " " + (GNAME[k] || k) }); };
    if (ws.length < 4) return out;
    if (window.WordGames) (YOUNG ? [["race", "🏎️"], ["fish", "🎣"], ["train", "🚂"], ["guard", "💂"]] : [["race", "🏎️"], ["fish", "🎣"]])
      .concat([["react", "👏"], ["rise", "☁️"], ["call", "📹"]]).forEach(function (g) { if (WordGames.has(g[0])) add("WordGames", g[0], g[1]); });
    if (window.KidGames && YOUNG) KidGames.list([], { words: ws }).forEach(function (g) { add("KidGames", g[0], g[1]); });
    if (window.MoreGames && !YOUNG) [["plane", "✈️"], ["ball", "🔮"]].forEach(function (g) { if (MoreGames.has(g[0])) add("MoreGames", g[0], g[1]); });
    if (window.SceneGames) SceneGames.list(YOUNG, { words: ws }).forEach(function (g) { add("SceneGames", g[0], g[1]); });
    /* mỗi Unit xáo thứ tự trò (giống web tiếng Anh), tối đa 15 trò */
    var sd = 0; String(KEY + "/" + u.id).split("").forEach(function (c) { sd = (sd * 31 + c.charCodeAt(0)) % 100003; });
    var r = function () { sd = (sd * 9301 + 49297) % 233280; return sd / 233280; };
    for (var i = out.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = out[i]; out[i] = out[j]; out[j] = t; }
    return out.slice(0, 15);
  }
  function gamesOf(u) { return u._g = u._g || (u.games || u.moreGames || []).concat(sharedGames(u)); }
  function stopShared() { ["WordGames", "KidGames", "MoreGames", "SceneGames"].forEach(function (k) { if (window[k]) try { window[k].stop(); } catch (e) {} }); }
  /* máy chỉ đọc chữ Hán: "猫, please!" → "猫"; câu toàn tiếng Anh (lời hướng dẫn, lời khen) thì bỏ qua */
  function gSpeak(t, o) {
    o = o || {}; var m = strip(t).match(/[㐀-鿿，。！？]+/g), zh = m ? m.join("，").replace(/^[，。！？]+/, "") : "";
    if (!/[㐀-鿿]/.test(zh)) { if (o.onend) setTimeout(o.onend, 300); return; }
    speak(zh, { queue: o.queue, rate: o.rate ? o.rate * 0.95 : 0.8, onend: o.onend });
  }
  /* chữ tiếng Anh của trò → tiếng Việt: dòng có sẵn nghĩa (.vi-t) thì bỏ phần tiếng Anh; nút lẻ thì tra bảng */
  var GVI = { "↺ Play again": "↺ Chơi lại", "Play again": "Chơi lại", "Next ▶": "Tiếp ▶", "Next": "Tiếp", "Back": "Lùi", "Yes": "Đúng", "No": "Sai",
    "Not this one!": "Không phải!", "Start": "Bắt đầu", "Go!": "Bắt đầu!", "Ready?": "Sẵn sàng?" };
  function zhGameVi(root) {
    $$(".vi-t:not([data-zv])", root).forEach(function (s) {
      s.setAttribute("data-zv", "1"); s.style.display = "inline";
      for (var p = s.previousSibling; p && p.nodeType === 3; p = p.previousSibling) if (/[A-Za-z]/.test(p.nodeValue)) p.nodeValue = p.nodeValue.replace(/[A-Za-z0-9][\s\S]*$/, "");
    });
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, k;
    while ((n = tw.nextNode())) { k = n.nodeValue.trim(); if (GVI[k]) n.nodeValue = n.nodeValue.replace(k, GVI[k]); }
  }
  function stepPlay(u) {
    /* thanh chọn trò giống web tiếng Anh (.gtabs .chip.gt): more-games.js tự đổi thành carousel vuốt ngang */
    return '<div class="gtabs z-gtabs" role="tablist">' + gamesOf(u).map(function (g, i) {
      var m = /^(\S+)\s+([\s\S]*)$/.exec(String(g.name || "")), e = m && !/[A-Za-zÀ-ỹ0-9一-鿿]/.test(m[1]) ? m[1] : "", nm = e ? m[2] : g.name;
      return '<button type="button" class="chip gt" data-g="' + i + '" aria-pressed="false">' + (e ? '<span class="e" aria-hidden="true">' + esc(e) + "</span>" : "") + "<small>" + esc(nm) + "</small></button>"; }).join("") +
      '</div><div class="z-game" data-gamebox></div>';
  }
  function bindPlay(box, u) {
    var started = false, host = $("[data-gamebox]", box), obs = null;
    function start(i) {
      stopAll(); stopShared(); started = true;
      $$("[data-g]", box).forEach(function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-g") === i)); });
      var g = gamesOf(u)[i], el = document.createElement("div"), done = function () { if (window.KID) KID.mark("play"); };
      host.innerHTML = ""; host.appendChild(el);
      if (g.type !== "shared") return GAMES[g.type](el, u, g, done);
      if (!obs && window.MutationObserver) { obs = new MutationObserver(function () { zhGameVi(host); }); obs.observe(host, { childList: true, subtree: true, characterData: false }); }
      window[g.lib].start(g.kind, el, { young: YOUNG, words: gWords(u), sentences: [], icon: function (h) { return h; }, speak: gSpeak, esc: esc,
        viT: function (t) { return '<span class="vi-t" lang="vi">' + esc(t) + "</span>"; }, shuffle: shuffle, KID: KID, chime: chime,
        SPK: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/></svg>',
        onEnd: function (st) { if (st === 3) confetti(60); done(); } });
      zhGameVi(host);
    }
    $$("[data-g]", box).forEach(function (b) { b.onclick = function () { start(+b.getAttribute("data-g")); }; });
    /* trò đầu chỉ bắt đầu khi mở bước Chơi (để máy không đọc khi đang ở bước khác) */
    box._start = function () { if (!started && gamesOf(u).length) start(0); };
  }

  function spLine(l, ic) {
    var kw = (l[0].match(/<b>(.*?)<\/b>/g) || []).map(strip).join(" … ");
    return '<button type="button" class="z-spl" data-zh="' + esc(strip(l[0])) + '">' + (ic ? '<span class="z-spic">' + icon(ic) + "</span>" : "") +
      '<span class="z-full">' + line3(l[0], l[1], l[2]) + '</span><span class="z-kw"><span class="hz" lang="zh-CN">' + esc(kw || "…") + "</span></span></button>";
  }
  function stepKeys(u) {
    if (!u.keys || !u.keys.length) return "";
    return '<div class="z-acts"><button type="button" class="btn primary" data-sp="all">▶ Nghe tất cả</button><button type="button" class="btn" data-sp="rep">🔁 Nói theo từng câu</button><button type="button" class="btn" data-act="hide" aria-pressed="false">🙈 Ẩn chữ</button><button type="button" class="btn" data-sp="stop">⏹ Dừng</button></div>' +
      '<div class="z-sp z-keys">' + u.keys.map(function (l, i) { return spLine(l, "n:" + (i + 1)); }).join("") + "</div>";
  }
  function stepSpeak(u) {
    var s = u.speech; if (!s) return "";
    return '<div class="z-acts"><button type="button" class="btn primary" data-sp="all">▶ Nghe cả bài</button><button type="button" class="btn" data-sp="rep">🔁 Nói theo từng câu</button><button type="button" class="btn" data-act="hide" aria-pressed="false">🙈 Ẩn chữ</button><button type="button" class="btn" data-sp="stop">⏹ Dừng</button></div>' +
      '<div class="z-sp"><h3 class="z-sptitle">' + line3(esc(s.t[0]), esc(s.t[1]), s.t[2]) + "</h3>" + spLine(s.intro, "🎤") + s.lines.map(function (l) { return spLine(l.slice(1), l[0]); }).join("") + spLine(s.end, "👏") + "</div>";
  }
  function bindSpeak(box) {
    var sp = $(".z-sp", box); if (!sp) return;
    $("[data-act=hide]", box).onclick = function () { var on = !sp.classList.contains("hide"); sp.classList.toggle("hide", on); this.setAttribute("aria-pressed", String(on)); };
    $$("[data-sp]", box).forEach(function (b) {
      b.onclick = async function () {
        var mode = b.getAttribute("data-sp"); stopAll(); if (mode === "stop") return;
        var my = RUN;
        for (var el of $$(".z-spl", box)) {
          if (my !== RUN) return; var t = el.getAttribute("data-zh");
          el.classList.add("on-say"); el.scrollIntoView({ block: "nearest", behavior: "smooth" });
          await say(t); if (my !== RUN) return;
          if (mode === "rep") { var bd = turnBadge(el, "🎤 Nói lại nào!"); await wait(Math.max(2600, t.length * 560 / SPEED)); if (my !== RUN) return; bd.remove(); }
          await wait(500); el.classList.remove("on-say");
        }
        if (mode === "all") chime(true);
      };
    });
  }

  /* ---------- 🎤 Luyện nói (trang Ôn tập nói): u.tasks = các bài nói của một bài ôn, giống Speaking bên web tiếng Anh ---------- */
  var TASKT = { talk: "Hội thoại", story: "Kể chuyện", show: "Thuyết trình", compare: "So sánh", me: "Kể về mình" };
  function tkText(zh, py, vi) {
    var kw = (zh.match(/<b>(.*?)<\/b>/g) || []).map(strip).join(" … ");
    return '<span class="z-full">' + line3(zh, py, vi) + '</span><span class="z-kw"><span class="hz" lang="zh-CN">' + esc(kw || "…") + "</span></span>";
  }
  /* ---------- 🎲 Toán tự ra đề (giống Math Maker bên web tiếng Anh): task {type:"talk", gen:"math", ops:[count,cmp,order,add,sub,mul,div,tens]} ---------- */
  var MG = {
    ops: [["count", "🔢", "Đếm"], ["cmp", "⚖️", "So sánh"], ["order", "↔️", "Trước / sau"], ["add", "➕", "Cộng"], ["sub", "➖", "Trừ"], ["mul", "✖️", "Nhân"], ["div", "➗", "Chia"], ["tens", "🔟", "Chục, đơn vị"]],
    /* [hình, chữ Hán, pinyin, lượng từ, pinyin lượng từ, lượng từ Việt, tên Việt, cách đi mất] */
    things: [["🍎", "苹果", "píngguǒ", "个", "ge", "quả", "táo", "eat"], ["🍌", "香蕉", "xiāngjiāo", "根", "gēn", "quả", "chuối", "eat"], ["🍊", "橙子", "chéngzi", "个", "ge", "quả", "cam", "eat"],
      ["🍪", "饼干", "bǐnggān", "块", "kuài", "cái", "bánh quy", "eat"], ["🐱", "小猫", "xiǎo māo", "只", "zhī", "con", "mèo", "run"], ["🐶", "小狗", "xiǎo gǒu", "只", "zhī", "con", "chó", "run"],
      ["🦆", "鸭子", "yāzi", "只", "zhī", "con", "vịt", "swim"], ["🐦", "小鸟", "xiǎo niǎo", "只", "zhī", "con", "chim", "fly"], ["🐸", "青蛙", "qīngwā", "只", "zhī", "con", "ếch", "hop"],
      ["🎈", "气球", "qìqiú", "个", "ge", "quả", "bóng bay", "fly"], ["🚗", "汽车", "qìchē", "辆", "liàng", "chiếc", "ô tô", "drive"], ["✏️", "铅笔", "qiānbǐ", "支", "zhī", "cái", "bút chì", "give"]],
    go: { eat: ["我们吃了", "wǒmen chī le ", "Mình ăn mất "], give: ["我们送走了", "wǒmen sòngzǒu le ", "Mình cho đi "], run: ["跑走了", "pǎozǒu le", "chạy mất"], swim: ["游走了", "yóuzǒu le", "bơi đi mất"],
      fly: ["飞走了", "fēizǒu le", "bay mất"], hop: ["跳走了", "tiàozǒu le", "nhảy đi mất"], drive: ["开走了", "kāizǒu le", "chạy đi mất"] }
  };
  var ZD = "零一二三四五六七八九十".split(""), ZP = ["líng", "yī", "èr", "sān", "sì", "wǔ", "liù", "qī", "bā", "jiǔ", "shí"];
  function zN(n) { if (n <= 10) return ZD[n]; if (n === 100) return "一百"; var t = Math.floor(n / 10), u = n % 10; return (t > 1 ? ZD[t] : "") + "十" + (u ? ZD[u] : ""); }
  function zP(n) { if (n <= 10) return ZP[n]; if (n === 100) return "yìbǎi"; var t = Math.floor(n / 10), u = n % 10; return (t > 1 ? ZP[t] : "") + "shí" + (u ? ZP[u] : ""); }
  var VN = (function () { var o = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười"]; for (var n = 11; n < 100; n++) { var t = Math.floor(n / 10), u = n % 10; o.push((t === 1 ? "mười" : o[t] + " mươi") + (u === 0 ? "" : u === 5 ? " lăm" : u === 1 && t > 1 ? " mốt" : " " + o[u])); } o.push("một trăm"); return o; })();
  var rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  /* số + lượng từ: 2 đọc 两; 1 biến điệu yí / yì */
  function cz(n, x) { return (n === 2 ? "两" : zN(n)) + x[3]; }
  function cp(n, x) { return (n === 2 ? "liǎng" : n === 1 ? (/ge|kuài|liàng/.test(x[4]) ? "yí" : "yì") : zP(n)) + " " + x[4]; }
  function cv(n, x) { return VN[n] + " " + x[5] + " " + x[6]; }
  function mathGen(t) {
    var o = t.opt || (t.opt = { ops: (t.ops || ["count", "cmp", "add", "sub"]).slice(), th: "mix" });
    var ops = o.ops.length ? o.ops : ["count"], L = [], used = {};
    var pick = function () {
      if (o.th !== "mix") return MG.things.filter(function (x) { return x[0] === o.th; })[0];
      var free = MG.things.filter(function (x) { return !used[x[0]]; }); var x = free[rnd(0, free.length - 1)]; used[x[0]] = 1; return x;
    };
    var A = function (z, p, v, ic) { L.push(["A", z, p, v, ic]); }, B = function (z, p, v, ic) { L.push(["B", z, p, v, ic]); };
    var order = ops.slice().sort(function () { return Math.random() - 0.5; });
    for (var q = 0; q < Math.min(6, Math.max(4, ops.length)); q++) {
      var op = order[q % order.length], x = pick(), e = x[0], a, b, c;
      if (op === "count") {
        a = rnd(2, 10);
        A("<b>有几</b>" + x[3] + x[1] + "？", "<b>Yǒu jǐ</b> " + x[4] + " " + x[2] + "?", "Có bao nhiêu " + x[5] + " " + x[6] + "?", "m:" + e + "*" + a);
        B("我<b>数一数</b>……有" + cz(a, x) + x[1] + "！", "Wǒ <b>shǔ yi shǔ</b>… Yǒu " + cp(a, x) + " " + x[2] + "!", "Để con đếm… Có " + cv(a, x) + " ạ!", "m:" + e + "*" + a + " = n:" + a);
      } else if (op === "cmp") {
        a = rnd(1, 10); b = Math.random() < 0.2 ? a : rnd(1, 10);
        var s = a > b ? ">" : a < b ? "<" : "=";
        A(zN(a) + "和" + zN(b) + "，" + zN(a) + "<b>大于</b>、<b>小于</b>还是<b>等于</b>" + zN(b) + "？", cap1(zP(a)) + " hé " + zP(b) + ", " + zP(a) + " <b>dàyú</b>, <b>xiǎoyú</b> háishi <b>děngyú</b> " + zP(b) + "?",
          cap1(VN[a]) + " và " + VN[b] + ": " + VN[a] + " lớn hơn, bé hơn hay bằng " + VN[b] + "?", "m:" + e + "*" + a + " ❓ " + e + "*" + b);
        var w = s === ">" ? ["大于", "dàyú", "lớn hơn"] : s === "<" ? ["小于", "xiǎoyú", "bé hơn"] : ["等于", "děngyú", "bằng"];
        B(zN(a) + "<b>" + w[0] + "</b>" + zN(b) + "！" + (s === "=" ? "一样多！" : ""), cap1(zP(a)) + " <b>" + w[1] + "</b> " + zP(b) + "!" + (s === "=" ? " Yíyàng duō!" : ""),
          cap1(VN[a]) + " " + w[2] + " " + VN[b] + " ạ!" + (s === "=" ? " Bằng nhau!" : ""), "m:" + e + "*" + a + " " + s + " " + e + "*" + b);
      } else if (op === "order") {
        if (Math.random() < 0.5) {
          a = rnd(0, 9);
          A(zN(a) + "<b>后面</b>是几？", cap1(zP(a)) + " <b>hòumiàn</b> shì jǐ?", "Số nào đứng liền sau số " + VN[a] + "?", "m:n:" + a + " ➡️ ❓");
          B(zN(a) + "后面是" + zN(a + 1) + "。", cap1(zP(a)) + " hòumiàn shì " + zP(a + 1) + ".", "Số " + VN[a + 1] + " đứng liền sau số " + VN[a] + " ạ.", "m:n:" + a + " ➡️ n:" + (a + 1));
        } else {
          a = rnd(1, 10);
          A(zN(a) + "<b>前面</b>是几？", cap1(zP(a)) + " <b>qiánmiàn</b> shì jǐ?", "Số nào đứng liền trước số " + VN[a] + "?", "m:❓ ⬅️ n:" + a);
          B(zN(a) + "前面是" + zN(a - 1) + "。", cap1(zP(a)) + " qiánmiàn shì " + zP(a - 1) + ".", "Số " + VN[a - 1] + " đứng liền trước số " + VN[a] + " ạ.", "m:n:" + (a - 1) + " ⬅️ n:" + a);
        }
      } else if (op === "add") {
        a = rnd(1, 6); b = rnd(1, 10 - a); c = a + b;
        A("有" + cz(a, x) + x[1] + "，又来了" + cz(b, x) + "。<b>一共</b>有几" + x[3] + "？", "Yǒu " + cp(a, x) + " " + x[2] + ", yòu lái le " + cp(b, x) + ". <b>Yígòng</b> yǒu jǐ " + x[4] + "?",
          "Có " + cv(a, x) + ". Thêm " + VN[b] + " " + x[5] + " nữa. Tất cả có bao nhiêu " + x[5] + "?", "m:" + e + "*" + a + " + " + e + "*" + b + " = ❓");
        B(zN(a) + "<b>加</b>" + zN(b) + "<b>等于</b>" + zN(c) + "。一共有" + cz(c, x) + x[1] + "！", cap1(zP(a)) + " <b>jiā</b> " + zP(b) + " <b>děngyú</b> " + zP(c) + ". Yígòng yǒu " + cp(c, x) + " " + x[2] + "!",
          cap1(VN[a]) + " cộng " + VN[b] + " bằng " + VN[c] + ". Tất cả có " + cv(c, x) + " ạ!", "m:" + e + "*" + a + " + " + e + "*" + b + " = n:" + c);
      } else if (op === "mul") {
        a = rnd(2, 5); b = rnd(2, 5); c = a * b; var grp = [];
        for (var i = 0; i < a; i++) grp.push(e + "*" + b);
        A("有" + (a === 2 ? "两" : zN(a)) + "组，每组" + cz(b, x) + x[1] + "。<b>一共</b>有几" + x[3] + "？", "Yǒu " + (a === 2 ? "liǎng" : zP(a)) + " zǔ, měi zǔ " + cp(b, x) + " " + x[2] + ". <b>Yígòng</b> yǒu jǐ " + x[4] + "?",
          "Có " + VN[a] + " nhóm, mỗi nhóm có " + cv(b, x) + ". Tất cả có bao nhiêu " + x[5] + "?", "m:" + grp.join(" ") + " = ❓");
        B(zN(a) + "<b>乘</b>" + zN(b) + "等于" + zN(c) + "。一共有" + cz(c, x) + x[1] + "！", cap1(zP(a)) + " <b>chéng</b> " + zP(b) + " děngyú " + zP(c) + ". Yígòng yǒu " + cp(c, x) + " " + x[2] + "!",
          cap1(VN[a]) + " nhân " + VN[b] + " bằng " + VN[c] + ". Tất cả có " + cv(c, x) + " ạ!", "m:" + grp.join(" ") + " = n:" + c);
      } else if (op === "div") {
        b = rnd(2, 4); var each = rnd(2, 5), tot = b * each, gq = [];
        for (var j = 0; j < b; j++) gq.push(e + "*" + each);
        A("把" + cz(tot, x) + x[1] + "<b>平均分</b>成" + (b === 2 ? "两" : zN(b)) + "组，<b>每组</b>有几" + x[3] + "？", "Bǎ " + cp(tot, x) + " " + x[2] + " <b>píngjūn fēn</b> chéng " + (b === 2 ? "liǎng" : zP(b)) + " zǔ, <b>měi zǔ</b> yǒu jǐ " + x[4] + "?",
          "Chia " + cv(tot, x) + " thành " + VN[b] + " nhóm bằng nhau. Mỗi nhóm có mấy " + x[5] + "?", "m:" + e + "*" + tot + " ➗ n:" + b + " = ❓");
        B(zN(tot) + "<b>除以</b>" + zN(b) + "等于" + zN(each) + "。每组有" + cz(each, x) + x[1] + "！", cap1(zP(tot)) + " <b>chúyǐ</b> " + zP(b) + " děngyú " + zP(each) + ". Měi zǔ yǒu " + cp(each, x) + " " + x[2] + "!",
          cap1(VN[tot]) + " chia " + VN[b] + " bằng " + VN[each] + ". Mỗi nhóm có " + cv(each, x) + " ạ!", "m:" + gq.join(" ") + " = n:" + each);
      } else if (op === "tens") {
        a = rnd(1, 9); b = rnd(1, 9); c = a * 10 + b;
        A("看小棒。有几个<b>十</b>和几个<b>一</b>？", "Kàn xiǎobàng. Yǒu jǐ ge <b>shí</b> hé jǐ ge <b>yī</b>?", "Nhìn que tính nhé. Có mấy chục và mấy đơn vị?", "m:🔟*" + a + " 🟡*" + b);
        B((a === 2 ? "两" : zN(a)) + "个十和" + (b === 2 ? "两" : zN(b)) + "个一是" + zN(c) + "！", cap1(a === 2 ? "liǎng" : a === 1 ? "yí" : zP(a)) + " ge shí hé " + (b === 2 ? "liǎng" : b === 1 ? "yí" : zP(b)) + " ge yī shì " + zP(c) + "!",
          cap1(VN[a]) + " chục và " + VN[b] + " đơn vị là " + VN[c] + " ạ!", "m:🔟*" + a + " + 🟡*" + b + " = n:" + c);
      } else {
        a = rnd(3, 10); b = rnd(1, a - 1); c = a - b;
        var g = MG.go[x[7]], pre = x[7] === "eat" || x[7] === "give";
        var gz = pre ? g[0] + cz(b, x) + "。" : cz(b, x) + g[0] + "。", gp = pre ? cap1(g[1]) + cp(b, x) + "." : cap1(cp(b, x)) + " " + g[1] + ".", gv = pre ? g[2] + VN[b] + " " + x[5] + "." : cap1(VN[b]) + " " + x[5] + " " + g[2] + ".";
        A("有" + cz(a, x) + x[1] + "。" + gz + "<b>还剩</b>几" + x[3] + "？", "Yǒu " + cp(a, x) + " " + x[2] + ". " + gp + " <b>Hái shèng</b> jǐ " + x[4] + "?",
          "Có " + cv(a, x) + ". " + gv + " Còn lại mấy " + x[5] + "?", "m:" + e + "*" + c + " " + e + "/" + b + " = ❓");
        B(zN(a) + "<b>减</b>" + zN(b) + "等于" + zN(c) + "。还剩" + cz(c, x) + x[1] + "！", cap1(zP(a)) + " <b>jiǎn</b> " + zP(b) + " děngyú " + zP(c) + ". Hái shèng " + cp(c, x) + " " + x[2] + "!",
          cap1(VN[a]) + " trừ " + VN[b] + " bằng " + VN[c] + ". Còn lại " + cv(c, x) + " ạ!", "m:" + e + "*" + c + " " + e + "/" + b + " = n:" + c);
      }
    }
    A("真棒，秋芽！你是数学小明星！", "Zhēn bàng, Qiūyá! Nǐ shì shùxué xiǎo míngxīng!", "Giỏi lắm, Thu Ngà! Con là ngôi sao toán học!", "⭐");
    t.lines = L;
  }
  function mgBar(t) {
    var o = t.opt, chip = function (k, v, on, ic, lb) { return '<button class="z-tg" type="button" data-mg="' + k + '" data-v="' + esc(v) + '" aria-pressed="' + on + '">' + ic + (lb ? " " + esc(lb) : "") + "</button>"; };
    return '<div class="z-mg"><div class="z-gtabs">' + MG.ops.map(function (x) { return chip("op", x[0], o.ops.indexOf(x[0]) >= 0, x[1], x[2]); }).join("") + "</div>" +
      '<div class="z-gtabs">' + chip("th", "mix", o.th === "mix", "🎲", "Trộn") + MG.things.map(function (x) { return chip("th", x[0], o.th === x[0], x[0], ""); }).join("") + "</div>" +
      '<button class="btn primary" type="button" data-mg="new">🎲 Đổi đề mới</button></div>';
  }
  function taskBody(t) {
    if (t.gen === "math" && !t.lines) mathGen(t);
    var two = t.type === "talk" || t.type === "compare";
    var who = t.type === "talk" ? [t.roles.A, t.roles.B] : t.type === "compare" ? [t.left, t.right] : null;
    var acts = '<div class="z-acts"><button type="button" class="btn primary" data-tk="all">▶ Nghe cả bài</button><button type="button" class="btn" data-tk="rep">🔁 Nói theo từng câu</button>' +
      (two ? who.map(function (w, i) { return '<button type="button" class="btn" data-tk="' + i + '">🎭 Bạn là ' + icon(w[0]) + " " + esc(w[3]) + "</button>"; }).reverse().join("") : "") +
      '<button type="button" class="btn" data-act="tkhide" aria-pressed="false">🙈 Ẩn chữ</button><button type="button" class="btn z-stbtn" data-act="stage">🌟 Lên sân khấu</button><button type="button" class="btn" data-tk="stop">⏹ Dừng</button></div>';
    var head = '<h3 class="z-sptitle"><span class="z-badge">' + esc(t.speech ? "Speech" + (t.level ? " · " + t.level : "") : TASKT[t.type] || "") + "</span>" + line3(esc(t.zh), esc(t.py), t.vi) + "</h3>" +
      (t.tip ? '<p class="z-tktip">💡 ' + esc(t.tip) + "</p>" : "") +
      (two ? '<div class="z-tkwho">' + who.map(function (w) { return '<span><span class="z-tkav">' + icon(w[0]) + "</span>" + line3(esc(w[1]), esc(w[2]), w[3]) + "</span>"; }).join("<b>↔</b>") + "</div>" : "");
    var body = t.lines.map(function (l) {
      if (two) {
        var tk = t.type === "talk", side = l[0];
        var r = side === "A" || side === "L" ? 0 : side === "B" && !tk ? 2 : 1;
        var zh = tk ? l[1] : l[2], py = tk ? l[2] : l[3], vi = tk ? l[3] : l[4], pic = tk ? l[4] : l[1];
        var av = r === 2 ? icon(who[0][0]) + icon(who[1][0]) : icon(who[r][0]);
        return '<div class="z-line z-tl r' + (r === 1 ? 1 : 0) + (r === 2 ? " both" : "") + '"><span class="z-av" aria-hidden="true">' + av + '</span><button type="button" class="z-bub z-tline" data-role="' + r + '" data-zh="' + esc(strip(zh)) + '">' +
          (pic ? '<span class="z-tpic">' + icon(pic) + "</span>" : "") + tkText(zh, py, vi) + "</button></div>";
      }
      return '<button type="button" class="z-spl z-tline z-tbig" data-role="0" data-zh="' + esc(strip(l[1])) + '"><span class="z-tpic">' + icon(l[0]) + "</span>" + tkText(l[1], l[2], l[3]) + "</button>";
    }).join("");
    var swap = (t.swap || []).length ? '<div class="z-tipb"><h3 class="z-h3">🔄 Đổi từ, nói thành bài của mình</h3><ul class="z-list">' + t.swap.map(function (x) { return '<li class="z-swap">' + line3(x[0], x[1], "") + "</li>"; }).join("") + "</ul></div>" : "";
    var ask = (t.ask || []).length ? '<div class="z-tipb"><h3 class="z-h3">❓ Cô hỏi, bé trả lời</h3><div class="z-tkask">' + t.ask.map(function (x) { return '<button type="button" class="z-qline" data-zh="' + esc(strip(x[0])) + '">🔊 ' + line3(esc(x[0]), esc(x[1]), x[2]) + "</button>"; }).join("") + "</div></div>" : "";
    return head + (t.gen === "math" ? mgBar(t) : "") + acts + '<div class="z-sp z-tk' + (two ? " two" : "") + '">' + body + "</div>" + swap + ask;
  }
  function stepTasks(u) {
    if (!u.tasks || !u.tasks.length) return "";
    return '<div class="z-gtabs z-tktabs" role="tablist">' + u.tasks.map(function (t, i) { return '<button type="button" class="z-tg" data-tki="' + i + '" aria-pressed="' + (i === 0) + '">' + icon(t.ic) + ' <span class="hz" lang="zh-CN">' + esc(t.zh) + "</span>" + (t.speech ? " 🎤" : "") + (t.level ? ' <small class="z-lv">' + esc(t.level) + "</small>" : "") + "</button>"; }).join("") +
      "</div><div data-tkbox>" + taskBody(u.tasks[0]) + "</div>";
  }
  function bindTasks(box, u) {
    var host = $("[data-tkbox]", box); if (!host) return;
    $$("[data-tki]", box).forEach(function (b) {
      b.onclick = function () {
        stopAll(); var i = +b.getAttribute("data-tki");
        $$("[data-tki]", box).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        host._t = u.tasks[i]; host.innerHTML = taskBody(u.tasks[i]); wire();
      };
    });
    function wire() {
      var sp = $(".z-tk", host);
      $$("[data-mg]", host).forEach(function (b) {
        b.onclick = function () {
          var t = host._t, k = b.getAttribute("data-mg"), v = b.getAttribute("data-v");
          if (k === "op") { var i = t.opt.ops.indexOf(v); if (i >= 0) { if (t.opt.ops.length > 1) t.opt.ops.splice(i, 1); } else t.opt.ops.push(v); }
          if (k === "th") t.opt.th = v;
          stopAll(); mathGen(t); host.innerHTML = taskBody(t); wire();
        };
      });
      $("[data-act=stage]", host).onclick = function () { stageOpen(host._t, u.tasks, function (t) { var b = $$("[data-tki]", box)[u.tasks.indexOf(t)]; if (b) b.click(); }); };
      $("[data-act=tkhide]", host).onclick = function () { var on = !sp.classList.contains("hide"); sp.classList.toggle("hide", on); this.setAttribute("aria-pressed", String(on)); };
      $$("[data-tk]", host).forEach(function (b) {
        b.onclick = async function () {
          var mode = b.getAttribute("data-tk"); stopAll(); if (mode === "stop") return;
          var my = RUN, me = /^\d$/.test(mode) ? +mode : -1;
          for (var el of $$(".z-tline", host)) {
            if (my !== RUN) return;
            var r = +el.getAttribute("data-role"), t = el.getAttribute("data-zh");
            el.classList.add("on-say"); el.scrollIntoView({ block: "nearest", behavior: "smooth" });
            if (me >= 0 && (r === me || r === 2)) { var bd = turnBadge(el); await wait(Math.max(2600, t.length * 520 / SPEED)); if (my !== RUN) return; bd.remove(); }
            await say(t, r === 1 ? 1 : 0); if (my !== RUN) return;
            if (mode === "rep") { var bd2 = turnBadge(el, "🎤 Nói lại nào!"); await wait(Math.max(2600, t.length * 560 / SPEED)); if (my !== RUN) return; bd2.remove(); }
            await wait(450); el.classList.remove("on-say");
          }
          chime(true); if (window.KID) KID.mark("tasks");
        };
      });
    }
    host._t = u.tasks[0]; wire();
  }

  /* ---------- 🌟 Lên sân khấu (giống On stage bên web tiếng Anh): mỗi câu một thẻ to có tranh, ẩn chữ được, ghi âm rồi nghe lại ---------- */
  var ST = null, REC = { rec: null, chunks: [], url: null, stream: null, audio: null, err: "" }, SACTX = null;
  var canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  function applause(len) {
    try {
      SACTX = SACTX || new (window.AudioContext || window.webkitAudioContext)(); if (SACTX.state === "suspended" && SACTX.resume) SACTX.resume();
      len = len || 2.6; var sr = SACTX.sampleRate, buf = SACTX.createBuffer(1, Math.floor(sr * len), sr), d = buf.getChannelData(0);
      for (var c = 0; c < Math.round(54 * len); c++) {
        var t0 = Math.floor(Math.pow(Math.random(), 1.6) * (len - 0.1) * sr), amp = 0.25 + Math.random() * 0.4;
        for (var j = 0; j < sr * 0.03 && t0 + j < d.length; j++) d[t0 + j] += (Math.random() * 2 - 1) * amp * Math.exp(-j / (sr * 0.005));
      }
      var s = SACTX.createBufferSource(), g = SACTX.createGain(); g.gain.value = 0.5; s.buffer = buf; s.connect(g); g.connect(SACTX.destination); s.start();
    } catch (e) {}
  }
  function confetti(n) {
    /* ít hình thôi (cô dặn 16/12): 4–12 hình, dựng một lần cho máy nhẹ */
    var em = ["⭐", "🌟", "✨", "🎉"], box = document.createElement("div"), k, h = "", m = Math.max(4, Math.min(12, Math.round((n || 70) / 9)));
    box.className = "sk-confetti";
    for (k = 0; k < m; k++) h += '<span style="left:' + (5 + Math.random() * 90).toFixed(1) + "%;animation-delay:" + (Math.random() * 0.6).toFixed(2) + "s;animation-duration:" + (2 + Math.random() * 1.4).toFixed(2) + 's">' + em[k % em.length] + "</span>";
    box.innerHTML = h; document.body.appendChild(box); setTimeout(function () { box.remove(); }, 4200);
  }
  /* ghi âm: chọn định dạng máy này phát lại được (iPhone/iPad: mp4), xong trả tiếng về loa ngoài, phát lỗi thì giải mã bằng Web Audio */
  function recType() {
    var T = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"], a = document.createElement("audio");
    for (var i = 0; i < T.length; i++) { try { if (MediaRecorder.isTypeSupported(T[i]) && a.canPlayType(T[i].split(";")[0])) return T[i]; } catch (e) {} }
    return "";
  }
  function audioSession(t) { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch (e) {} }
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
        REC.url = REC.chunks.length ? URL.createObjectURL(new Blob(REC.chunks, { type: REC.chunks[0].type || r.mimeType || ty || "audio/webm" })) : null;
        var b = $("#skPlay"); if (b) { b.hidden = false; if (!REC.url) { b.disabled = true; b.textContent = "🎙️ Chưa thu được tiếng, bấm ↺ Nói lại"; } }
      };
      r.start(); cb(true);
    }).catch(function (e) { REC.err = "micro: " + ((e && (e.name || e.message)) || "?"); cb(false); });
  }
  function recStop() { if (REC.rec && REC.rec.state !== "inactive") REC.rec.stop(); REC.rec = null; }
  function playStop() {
    if (REC.audio) { REC.audio.onended = null; REC.audio.pause(); REC.audio = null; }
    var b = $("#skPlay"); if (b && !b.disabled) b.textContent = "▶ Nghe lại giọng mình";
  }
  function playBuf(b) {
    var me = { pause: function () { me.dead = true; try { if (me.src) me.src.stop(); } catch (e) {} } };
    REC.audio = me; b.textContent = "⏹ Dừng";
    try {
      SACTX = SACTX || new (window.AudioContext || window.webkitAudioContext)(); if (SACTX.resume) SACTX.resume();
      fetch(REC.url).then(function (r) { return r.arrayBuffer(); }).then(function (ab) {
        return new Promise(function (ok, no) { var pr = SACTX.decodeAudioData(ab, ok, no); if (pr && pr.then) pr.then(ok, no); });
      }).then(function (buf) {
        if (me.dead || REC.audio !== me) return;
        var s = me.src = SACTX.createBufferSource(); s.buffer = buf; s.connect(SACTX.destination);
        s.onended = function () { if (REC.audio === me) playStop(); }; s.start(0);
      }).catch(function (e) { if (REC.audio === me) playStop(); b.disabled = true; b.textContent = "😕 Máy này chưa phát lại được (" + ((e && (e.name || e.message)) || "?") + ")"; });
    } catch (e) { playStop(); }
  }
  function playRec(b) {
    if (REC.audio) { playStop(); return; }
    if (hasSpeech) speechSynthesis.cancel();
    audioSession("playback");
    var au = REC.audio = new Audio(); au.setAttribute("playsinline", ""); au.preload = "auto"; au.src = REC.url;
    au.onended = playStop; b.textContent = "⏹ Dừng";
    var fail = function () { if (REC.audio !== au) return; au.onerror = null; REC.audio = null; playBuf(b); };
    au.onerror = fail;
    try { var p = au.play(); if (p && p.catch) p.catch(fail); } catch (err) { fail(); }
  }
  /* các câu của bài nói, dạng chung {who, ic, zh, py, vi} */
  function stLines(t) {
    return t.lines.map(function (l) {
      if (t.type === "talk") return { who: l[0], ic: l[4] || t.roles[l[0]][0], zh: l[1], py: l[2], vi: l[3] };
      if (t.type === "compare") return { who: l[0], ic: l[1], zh: l[2], py: l[3], vi: l[4] };
      return { who: "", ic: l[0], zh: l[1], py: l[2], vi: l[3] };
    });
  }
  function stWho(g) {
    var t = ST.t;
    if (t.type === "talk") { var R = t.roles[g.who]; return '<span class="sk-swho side-' + g.who + '">' + icon(R[0]) + " " + esc(R[1]) + " · " + esc(R[3]) + "</span>"; }
    if (t.type === "compare") return '<span class="sk-swho side-' + g.who + '">' + (g.who === "B" ? "👫 Cùng nói!" : icon((g.who === "L" ? t.left : t.right)[0]) + " " + esc((g.who === "L" ? t.left : t.right)[1])) + "</span>";
    return "";
  }
  var sentBr = function (h) { return String(h).replace(/([。！？])(?=[^<]|<b>)/g, "$1<br>"); };
  /* nút chuyển bài nói: ở hàng nút dưới (thanh trên bị rèm che) */
  function stSw(d) {
    if (!ST || ST.list.length < 2) return "";
    var n = ST.list.indexOf(ST.t) + 1;
    return d === "tprev" ? '<button class="sp-btn" type="button" data-st="tprev">◀ Bài trước</button>'
      : '<button class="sp-btn" type="button" data-st="tnext">Bài khác ▶ <small>' + n + "/" + ST.list.length + "</small></button>";
  }
  function stageOpen(t, list, sync) {
    stopAll(); closeStage();
    list = (list || [t]).filter(function (x) { return x.lines && x.lines.length; });
    ST = { t: t, L: stLines(t), i: -1, text: true, rec: false, list: list, sync: sync };
    var o = document.createElement("div"); o.className = "sk-stage z-stage"; o.id = "skStage";
    o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "Lên sân khấu");
    o.innerHTML = '<div class="sk-curtain l" aria-hidden="true"></div><div class="sk-curtain r" aria-hidden="true"></div>' +
      '<div class="sk-top"><button class="sp-btn sm" type="button" data-st="close">✕ Thoát</button><div class="sk-dots" id="skDots"></div><span class="sk-rec-on" id="skRecOn" hidden>● Đang ghi</span></div>' +
      '<div class="sk-scard" id="skCard"></div><div class="sk-ctl" id="skCtl"></div>';
    document.body.appendChild(o); document.documentElement.classList.add("sk-lock");
    var c = $("#skCard"); c.className = "sk-scard c1 enter";
    c.innerHTML = '<span class="sk-big" aria-hidden="true">' + icon(t.ic) + '</span><p class="sk-sline">' + line3(esc(t.zh), esc(t.py), t.vi) + "</p>" +
      (t.type === "talk" ? '<p class="sk-ssub">🎭 ' + esc(t.roles.A[3]) + " & " + esc(t.roles.B[3]) + "</p>" : t.type === "compare" ? '<p class="sk-ssub">👫 Hai bạn, mỗi bạn một bên</p>' : "") +
      '<p class="sk-ssub">Đứng thẳng, nhìn mọi người, nói thật to!</p>' +
      (canRec ? '<label class="sk-check"><input type="checkbox" id="skRecBox"> 🎙️ Ghi âm giọng mình</label>' : "");
    $("#skCtl").innerHTML = stSw("tprev") + '<button class="sp-btn go" type="button" data-st="start">Bắt đầu ▶</button>' + stSw("tnext");
    speak("准备好了吗？开始！");
  }
  function stageShow() {
    var g = ST.L[ST.i], c = $("#skCard");
    if (hasSpeech) speechSynthesis.cancel();
    c.className = "sk-scard c" + (ST.i % 6 + 1); void c.offsetWidth; c.classList.add("enter");
    c.innerHTML = stWho(g) + '<span class="sk-big" aria-hidden="true">' + icon(g.ic) + '</span><p class="sk-sline' + (ST.text ? "" : " hid") + '">' + line3(sentBr(g.zh), g.py, g.vi) + "</p>";
    $("#skDots").innerHTML = ST.L.map(function (_, k) { return '<i class="' + (k < ST.i ? "ok" : k === ST.i ? "now" : "") + '"></i>'; }).join("");
    $("#skCtl").innerHTML = '<button class="sp-btn" type="button" data-st="prev"' + (ST.i ? "" : " disabled") + ' aria-label="Câu trước">◀</button>' +
      '<button class="sp-btn" type="button" data-st="hint">🔊 Nhắc</button>' +
      '<button class="sp-btn" type="button" data-st="text">' + (ST.text ? "🙈 Ẩn chữ" : "👀 Hiện chữ") + "</button>" +
      '<button class="sp-btn go" type="button" data-st="next">' + (ST.i === ST.L.length - 1 ? "Xong! 🎉" : "Tiếp ▶") + "</button>";
    chime(true);
  }
  function stageEnd() {
    recStop(); $("#skRecOn").hidden = true;
    $("#skDots").innerHTML = ST.L.map(function () { return '<i class="ok"></i>'; }).join("");
    var c = $("#skCard"); c.className = "sk-scard c3 enter";
    c.innerHTML = '<span class="sk-big" aria-hidden="true">🏆</span><p class="sk-sline">' + line3("太棒了！", "Tài bàng le!", "Giỏi quá!") + '</p><p class="sk-ssub">Mọi người vỗ tay nào! 👏👏👏</p><div class="sk-stars" aria-hidden="true">⭐⭐⭐⭐⭐</div>';
    $("#skCtl").innerHTML = (ST.rec ? '<button class="sp-btn go" type="button" data-st="play" id="skPlay" hidden>▶ Nghe lại giọng mình</button>' :
      ST.recFail ? '<button class="sp-btn" type="button" disabled>🎙️ Chưa ghi âm được<small style="display:block;font-size:.7rem;font-weight:500">' + esc(REC.err || "?") + "</small></button>" : "") +
      '<button class="sp-btn" type="button" data-st="again">↺ Nói lại</button>' + stSw("tnext") + '<button class="sp-btn" type="button" data-st="close">✕ Đóng</button>';
    applause(3.5); confetti(110); if (window.KID) KID.mark("tasks");
    setTimeout(function () { if (ST && !REC.audio) speak("太棒了！"); }, 900);
  }
  function closeStage() {
    playStop(); recStop(); if (REC.stream) { REC.stream.getTracks().forEach(function (t) { t.stop(); }); REC.stream = null; }
    var o = $("#skStage"); if (o) o.remove(); document.documentElement.classList.remove("sk-lock");
    if (ST) { ST = null; if (hasSpeech) speechSynthesis.cancel(); }
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-st]"); if (!b || !ST) return;
    var a = b.getAttribute("data-st");
    if (a === "close") closeStage();
    else if (a === "start") { var go = function () { ST.i = 0; stageShow(); }, box = $("#skRecBox"); if (box && box.checked) recStart(function (ok) { ST.rec = ok; ST.recFail = !ok; $("#skRecOn").hidden = !ok; go(); }); else go(); }
    else if (a === "again") stageOpen(ST.t, ST.list, ST.sync);
    else if (a === "tprev" || a === "tnext") {
      var Ls = ST.list, sy = ST.sync, nt = Ls[(Ls.indexOf(ST.t) + (a === "tnext" ? 1 : Ls.length - 1)) % Ls.length];
      if (sy) sy(nt); stageOpen(nt, Ls, sy);
    }
    else if (a === "hint") speak(strip(ST.L[ST.i].zh), { role: ST.L[ST.i].who === "B" && ST.t.type === "talk" || ST.L[ST.i].who === "R" ? 1 : 0 });
    else if (a === "next") { if (ST.i >= ST.L.length - 1) stageEnd(); else { applause(1); confetti(24); ST.i++; stageShow(); } }
    else if (a === "prev" && ST.i > 0) { ST.i--; stageShow(); }
    else if (a === "text") { ST.text = !ST.text; stageShow(); }
    else if (a === "play") playRec(b);
  });
  document.addEventListener("keydown", function (e) {
    if (!ST) return;
    if (e.key === "Escape") closeStage();
    else if (ST.i >= 0 && (e.key === "ArrowRight" || e.key === " ") && e.target.tagName !== "BUTTON") { e.preventDefault(); if (ST.i >= ST.L.length - 1) stageEnd(); else { ST.i++; stageShow(); } }
    else if (ST.i > 0 && e.key === "ArrowLeft") { ST.i--; stageShow(); }
  });

  function stepTips(u) {
    return '<div class="z-tipb"><h3 class="z-h3">🗣️ Phát âm</h3><ul class="z-list">' + (u.tips || []).map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul></div>" +
      '<div class="z-tipb"><h3 class="z-h3">🏠 Luyện thêm trong ngày</h3><ul class="z-list">' + (u.home || []).map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul></div>";
  }

  /* ---------- ✍️ Luyện viết: từng từ, từng chữ Hán, viết theo thứ tự nét (Hanzi Writer, nét chữ tải qua mạng) ---------- */
  var HAN = /[㐀-鿿]/;
  function writeWords(u) {
    if (u.units) return []; /* trang Ôn tập nói: không có bước viết */
    var seen = {};
    return (u.words || []).map(W).filter(function (w) { var k = String(w.zh).replace(/[^㐀-鿿]/g, ""); if (!k || seen[k]) return false; seen[k] = 1; return true; });
  }
  var hwP = null;
  function loadHW() {
    if (window.HanziWriter) return Promise.resolve();
    if (!hwP) hwP = new Promise(function (ok, no) { var sc = document.createElement("script"); sc.src = "https://cdn.jsdelivr.net/npm/hanzi-writer@3.7.2/dist/hanzi-writer.min.js"; sc.onload = ok; sc.onerror = function () { hwP = null; no(); }; document.head.appendChild(sc); });
    return hwP;
  }
  var GRID = '<svg class="z-wgrid" viewBox="0 0 100 100" aria-hidden="true"><rect x="1" y="1" width="98" height="98" fill="none" stroke="#e0a0a0" stroke-width="2"/><path d="M1 50H99M50 1V99M1 1L99 99M99 1L1 99" stroke="#ecc8c8" stroke-width="1" stroke-dasharray="4 4"/></svg>';
  function stepWrite(u) {
    var ws = writeWords(u); if (!ws.length) return "";
    return '<div class="z-gtabs z-wtabs">' + ws.map(function (w, i) { return '<button type="button" class="z-tg" data-wi="' + i + '" aria-pressed="' + (i === 0) + '">' + icon(w.ic) + ' <span class="hz" lang="zh-CN">' + esc(w.zh) + "</span></button>"; }).join("") + "</div>" +
      '<div class="z-wcard"></div>';
  }
  function bindWrite(box, u) {
    var ws = writeWords(u), card = $(".z-wcard", box), cur = -1, writers = [];
    if (!card) return;
    function show(i) {
      cur = i; writers = [];
      $$("[data-wi]", box).forEach(function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-wi") === i)); });
      var w = ws[i], chars = String(w.zh).split("").filter(function (c) { return HAN.test(c); });
      card.innerHTML = '<div class="z-whead"><span class="z-wic">' + icon(w.ic) + '</span><button type="button" class="z-wsay" data-zh="' + esc(w.zh) + '">' + line3(esc(w.zh), esc(w.py), w.vi) + " 🔊</button></div>" +
        '<div class="z-acts"><button type="button" class="btn primary" data-w="anim">▶ Xem cách viết</button><button type="button" class="btn" data-w="quiz">✍️ Tự viết</button><button type="button" class="btn" data-w="blind">🙈 Không nhìn mẫu</button>' +
        (i < ws.length - 1 ? '<button type="button" class="btn" data-w="next">Từ tiếp →</button>' : "") + "</div>" +
        '<div class="z-wboxes">' + chars.map(function () { return '<div class="z-wbox">' + GRID + '<div class="z-whw"></div></div>'; }).join("") + "</div>" +
        '<p class="z-wmsg muted"></p>';
      var msg = $(".z-wmsg", card);
      loadHW().then(function () {
        if (cur !== i) return;
        $$(".z-wbox", card).forEach(function (b, k) {
          var sz = b.clientWidth || 180;
          writers[k] = HanziWriter.create($(".z-whw", b), chars[k], { width: sz, height: sz, padding: 8, showOutline: true, showCharacter: false, strokeColor: "#333", outlineColor: "#ddd", highlightColor: "#ff4f86", drawingColor: "#1e66d0", drawingWidth: 6, strokeAnimationSpeed: 1, delayBetweenStrokes: 250,
            onLoadCharDataError: function () { msg.textContent = "Chưa tải được nét mẫu của chữ " + chars[k] + ". Kiểm tra mạng rồi thử lại."; } });
        });
      }, function () { msg.textContent = "Cần mạng để tải nét chữ. Kiểm tra mạng rồi bấm lại từ này."; });
      $$("[data-w]", card).forEach(function (b) {
        b.onclick = async function () {
          var m = b.getAttribute("data-w");
          if (m === "next") { stopAll(); show(cur + 1); return; }
          if (!writers.length) return;
          stopAll(); var my = RUN;
          writers.forEach(function (wr) { wr.cancelQuiz(); });
          if (m === "anim") {
            msg.textContent = "Nhìn kỹ thứ tự từng nét…"; speak(w.zh);
            writers.forEach(function (wr) { wr.showOutline(); wr.hideCharacter(); });
            for (var k = 0; k < writers.length; k++) { if (my !== RUN) return; await writers[k].animateCharacter(); await wait(300); }
            if (my === RUN) msg.textContent = "Giờ bấm ✍️ Tự viết, viết từng nét lên ô.";
            return;
          }
          var left = writers.length, miss = 0;
          msg.textContent = m === "blind" ? "Tự viết, không có chữ mờ. Sai 3 lần thì máy chỉ nét." : "Viết từng nét theo thứ tự lên chữ mờ. Sai 2 lần thì máy chỉ nét.";
          writers.forEach(function (wr) {
            wr.hideCharacter(); if (m === "blind") wr.hideOutline(); else wr.showOutline();
            wr.quiz({ showHintAfterMisses: m === "blind" ? 3 : 2, onMistake: function () { miss++; },
              onComplete: function () {
                if (my !== RUN || --left > 0) return;
                chime(true); speak(w.zh);
                msg.textContent = miss ? "Xong rồi! Sai " + miss + " nét, viết lại lần nữa cho nhớ nhé." : "Tuyệt vời! Đúng hết các nét 🎉";
                if (window.KID) KID.mark("write");
              } });
          });
        };
      });
    }
    $$("[data-wi]", box).forEach(function (b) { b.onclick = function () { stopAll(); show(+b.getAttribute("data-wi")); }; });
    show(0);
  }


  function unitView(u) {
    curUnit = u;
    /* bài cũ của Unit chỉ giữ phần toàn câu khẳng định: Unit đã có hội thoại mới trong 🎤 Luyện nói thì ẩn hội thoại cũ (trùng nội dung) */
    if (!u.units && u.talk && (u.tasks || []).some(function (t) { return t.type === "talk"; })) u.talk = null;
    var idx = units.indexOf(u), nu = units[idx + 1], pu = units[idx - 1];
    var steps = STEPS.filter(function (s) { return s.k !== "talk" || (u.talk && u.talk.length) || patsOf(u); }).filter(function (s) { return s.k !== "speak" || u.speech; }).filter(function (s) { return s.k !== "keys" || (u.keys && u.keys.length); })
      .filter(function (s) { return s.k !== "tasks" || (u.tasks && u.tasks.length); }).filter(function (s) { return s.k === "play" ? gamesOf(u).length > 0 : s.k !== "listen" || (u.words && u.words.length >= 3); }).filter(function (s) { return s.k !== "tips" || u.tips || u.home; })
      .filter(function (s) { return s.k !== "write" || writeWords(u).length; });
    var want = (function () { try { return sessionStorage.getItem("zh.step." + KEY + "/" + u.id); } catch (e) { return null; } })();
    /* Không đưa nút cuối bước (K.next END): cuối trang đã có nút chuyển Unit ở .u-nav rồi, bỏ cho khỏi trùng */
    KID.use(steps, want);
    var h = '<div class="u-head"><span class="u-ic" aria-hidden="true">' + u.ic + '</span><div><span class="u-n">' + esc(u.n) + '</span><h2 class="hz" lang="zh-CN">' + esc(u.zh) + '</h2><span class="py z-hpy">' + esc(u.py) + '</span> <span class="u-vi">' + esc(u.vi) + "</span></div></div>";
    if (u.review) h += '<p class="z-review">🔁 ' + u.review + "</p>";
    h += KID.bar();
    h += KID.panel("listen", { body: stepListen(u), extra: '<button type="button" class="btn" data-act="allw">🔊 Tất cả</button>' });
    h += KID.panel("keys", { body: stepKeys(u) });
    h += KID.panel("talk", { body: stepTalk(u) });
    h += KID.panel("play", { body: stepPlay(u) });
    h += KID.panel("speak", { body: stepSpeak(u) });
    h += KID.panel("tasks", { body: stepTasks(u) });
    h += KID.panel("write", { body: stepWrite(u) });
    h += KID.panel("tips", { body: stepTips(u) });
    h += '<div class="u-nav">' + (pu ? '<a class="btn" href="#' + pu.id + '">← ' + esc(pu.n) + "</a>" : '<a class="btn" href="#lo-trinh">← Lộ trình</a>') +
      (nu ? '<a class="btn primary" href="#' + nu.id + '">' + esc(nu.n) + ": " + esc(nu.vi) + " →</a>" : "") + "</div>";
    $("#view").innerHTML = h;
    var bind = { listen: bindListen, keys: bindSpeak, talk: bindTalk, play: bindPlay, speak: bindSpeak, tasks: bindTasks, write: bindWrite };
    $$(".kstep[data-step]").forEach(function (box) { var f = bind[box.getAttribute("data-step")]; if (f) f(box, u); });
    function onShow() {
      var k = KID.cur();
      try { sessionStorage.setItem("zh.step." + KEY + "/" + u.id, k); } catch (e) {}
      if (k === "tips") KID.mark("tips");
      var pb = $('.kstep[data-step="play"]'); if (k === "play" && pb && pb._start) pb._start();
    }
    onShowFn = onShow; onShow();
  }
  /* steps.js tự đổi bước; theo dõi để mở trò chơi và nhớ bước đang học */
  var onShowFn = null;
  $("#view").addEventListener("click", function (e) { if (onShowFn && e.target.closest("[data-step-go]")) setTimeout(onShowFn, 0); });

  /* ---------- trò chơi ---------- */
  function finish(el, ok, total, again) {
    var p = PRAISE[Math.floor(Math.random() * PRAISE.length)];
    el.innerHTML = '<div class="z-done"><div class="z-big">🎉</div><b class="hz" lang="zh-CN">' + p + "</b><p>Đúng ngay lần đầu: <b>" + ok + " / " + total + '</b></p><button type="button" class="btn primary">🔁 Chơi lại</button></div>';
    chime(true); speak(p); $("button", el).onclick = again;
  }
  function optLabel(k) { return "Lựa chọn " + (k + 1); }
  function uniqIc(ws) { var seen = {}; return ws.filter(function (w) { if (seen[w.ic]) return false; seen[w.ic] = 1; return true; }); }
  var GAMES = {
    pick: function (el, u, g, done) {
      var pool = u.words.map(W); if (g.mode === "sound") pool = pool.filter(function (w) { return w.x && w.x.s; });
      var P = g.prompt || ["{w}", "{w}", "{w}"], A = g.after || ["{w}！", "{w}!", "{w}"];
      var R = g.rounds || Math.min(8, Math.max(6, pool.length)), order, i, ok, tried, lock;
      function reset() { order = []; while (order.length < R) order = order.concat(shuffle(pool)); order = order.slice(0, R); i = 0; ok = 0; round(); }
      function round() {
        if (i >= R) { finish(el, ok, R, reset); done(); return; }
        var t = order[i]; tried = false; lock = false;
        var opts = shuffle([t].concat(uniqIc(shuffle(pool.filter(function (w) { return w !== t && w.ic !== t.ic; }))).slice(0, (g.options || 3) - 1)));
        var q = g.mode === "read"
          ? '<div class="z-bighz hz" lang="zh-CN">' + esc(t.zh) + '</div><span class="py">' + esc(t.py) + '</span><p class="muted">Chữ này là hình nào?</p>'
          : '<button type="button" class="btn big" data-again>🔊 Nghe lại</button><p class="muted">' + (g.mode === "sound" ? "Con nào kêu thế?" : "Nghe và chọn hình đúng") + "</p>";
        el.innerHTML = '<div class="z-prog">' + (i + 1) + " / " + R + '</div><div class="z-q">' + q + '</div><div class="z-opts">' +
          opts.map(function (w, k) { return '<button type="button" class="z-opt" data-k="' + k + '" aria-label="' + optLabel(k) + '">' + icon(w.ic) + "</button>"; }).join("") + '</div><div class="z-fb" aria-live="polite"></div>';
        var sayQ = function () { speak(tpl(P, t, 0)); };
        if (g.mode !== "read") setTimeout(sayQ, 250);
        var ag = $("[data-again]", el); if (ag) ag.onclick = sayQ;
        $$(".z-opt", el).forEach(function (b) {
          b.onclick = function () {
            if (lock) return; var w = opts[+b.getAttribute("data-k")];
            if (w !== t) { tried = true; b.classList.add("wrong"); oops(b); return; }
            lock = true; b.classList.add("right"); if (!tried) ok++; chime(true);
            $(".z-fb", el).innerHTML = line3(esc(tpl(A, t, 0)), esc(tpl(A, t, 1)), tpl(A, t, 2));
            say(tpl(A, t, 0)).then(function () { return wait(500); }).then(function () { i++; round(); });
          };
        });
      }
      reset();
    },
    phrase: function (el, u, g, done) {
      var items, i, ok, tried, lock;
      function reset() { items = shuffle(g.items); i = 0; ok = 0; round(); }
      function round() {
        if (i >= items.length) { finish(el, ok, items.length, reset); done(); return; }
        var it = items[i], q = it.q; tried = false; lock = false;
        var opts = shuffle(it.o.map(function (o, k) { return { o: o, right: k === (it.a || 0) }; }));
        el.innerHTML = '<div class="z-prog">' + (i + 1) + " / " + items.length + '</div><div class="z-q"><div class="z-pic">' + icon(it.pic) + "</div>" +
          (it.ctx ? '<p class="z-ctx">' + esc(it.ctx) + "</p>" : "") +
          (q ? '<button type="button" class="z-qline" data-again>🔊 ' + line3(esc(q[0]), esc(q[1]), q[2]) + "</button>" : "") +
          '</div><div class="z-opts txt">' + opts.map(function (x, k) { return '<button type="button" class="z-opt" data-k="' + k + '"><span class="z-oic">' + icon(x.o[0]) + "</span><span>" + line3(esc(x.o[1]), esc(x.o[2]), x.o[3]) + "</span></button>"; }).join("") + '</div><div class="z-fb" aria-live="polite"></div>';
        var sayQ = function () { if (q) speak(q[0]); };
        setTimeout(sayQ, 250);
        var ag = $("[data-again]", el); if (ag) ag.onclick = sayQ;
        $$(".z-opt", el).forEach(function (b) {
          b.onclick = function () {
            if (lock) return; var x = opts[+b.getAttribute("data-k")];
            if (!x.right) { tried = true; b.classList.add("wrong"); oops(b); return; }
            lock = true; b.classList.add("right"); if (!tried) ok++; chime(true);
            if (it.f) $(".z-fb", el).innerHTML = line3(esc(it.f[0]), esc(it.f[1]), it.f[2]);
            say(x.o[1]).then(function () { return it.f ? say(it.f[0]).then(function () { return wait(900); }) : wait(600); }).then(function () { i++; round(); });
          };
        });
      }
      reset();
    },
    /* điền từ vào câu: câu ví dụ của từ, từ chính (trong <b>) bị che */
    gap: function (el, u, g, done) {
      var pool = u.words.map(W).filter(function (w) { return w.ex && /<b>.*?<\/b>/.test(w.ex[0]); });
      var R = Math.min(g.rounds || 6, pool.length), items, i, ok, tried, lock;
      var hole = function (s) { return String(s).replace(/<b>.*?<\/b>/, '<span class="z-hole">＿＿</span>'); };
      function reset() { items = shuffle(pool).slice(0, R); i = 0; ok = 0; round(); }
      function round() {
        if (i >= R) { finish(el, ok, R, reset); done(); return; }
        var t = items[i]; tried = false; lock = false;
        var opts = shuffle([t].concat(shuffle(pool.concat(u.words.map(W)).filter(function (w) { return w.zh !== t.zh; })).filter(function (w, k, a) { return a.findIndex(function (x) { return x.zh === w.zh; }) === k; }).slice(0, 2)));
        el.innerHTML = '<div class="z-prog">' + (i + 1) + " / " + R + '</div><div class="z-q"><div class="z-pic">' + icon(t.ic) + '</div><div class="z-gapq">' + line3(hole(t.ex[0]), hole(t.ex[1]), t.ex[2]) + '</div><p class="muted">Chọn từ còn thiếu</p></div><div class="z-opts txt">' +
          opts.map(function (w, k) { return '<button type="button" class="z-opt" data-k="' + k + '"><span>' + line3(esc(w.zh), esc(w.py), w.vi) + "</span></button>"; }).join("") + '</div><div class="z-fb" aria-live="polite"></div>';
        $$(".z-opt", el).forEach(function (b) {
          b.onclick = function () {
            if (lock) return; var w = opts[+b.getAttribute("data-k")];
            if (w.zh !== t.zh) { tried = true; b.classList.add("wrong"); oops(b); return; }
            lock = true; b.classList.add("right"); if (!tried) ok++; chime(true);
            $(".z-gapq", el).innerHTML = line3(t.ex[0], t.ex[1], t.ex[2]);
            say(t.ex[0]).then(function () { return wait(600); }).then(function () { i++; round(); });
          };
        });
      }
      reset();
    },
    count: function (el, u, g, done) {
      var R = g.rounds || 6, max = g.max || 10, i, ok, tried, lock, last = 0;
      var cnt = function (n) { return (n === 2 ? "两" : NUM[n]) + "个"; };
      var cntPy = function (n) { return (n === 2 ? "liǎng" : NUMPY[n]) + " ge"; };
      function reset() { i = 0; ok = 0; round(); }
      function round() {
        if (i >= R) { finish(el, ok, R, reset); done(); return; }
        tried = false; lock = false;
        var n; do { n = 1 + Math.floor(Math.random() * max); } while (n === last); last = n;
        var item = g.items[i % g.items.length], others = shuffle(Array.from({ length: max }, function (_, k) { return k + 1; }).filter(function (k) { return k !== n; })).slice(0, 2);
        var opts = shuffle([n].concat(others));
        el.innerHTML = '<div class="z-prog">' + (i + 1) + " / " + R + '</div><div class="z-q"><div class="z-cnt">' + new Array(n + 1).join('<span>' + item + "</span>") + '</div><button type="button" class="z-qline" data-again>🔊 ' + line3("有几个？", "Yǒu jǐ ge?", "Có mấy cái?") + '</button></div><div class="z-opts">' +
          opts.map(function (k, j) { return '<button type="button" class="z-opt z-num" data-k="' + j + '"><span class="ic-n">' + k + '</span><span class="hz" lang="zh-CN">' + NUM[k] + "</span></button>"; }).join("") + '</div><div class="z-fb" aria-live="polite"></div>';
        var sayQ = function () { speak("有几个？"); }; setTimeout(sayQ, 250); $("[data-again]", el).onclick = sayQ;
        $$(".z-opt", el).forEach(function (b) {
          b.onclick = function () {
            if (lock) return; var k = opts[+b.getAttribute("data-k")];
            if (k !== n) { tried = true; b.classList.add("wrong"); oops(b); return; }
            lock = true; b.classList.add("right"); if (!tried) ok++; chime(true);
            $(".z-fb", el).innerHTML = line3(cnt(n) + "！", cntPy(n) + "!", n + " cái!");
            say(cnt(n) + "！").then(function () { return wait(500); }).then(function () { i++; round(); });
          };
        });
      }
      reset();
    },
    simon: function (el, u, g, done) {
      var R = g.rounds || 8, i, ok, lock, prev;
      function reset() { i = 0; ok = 0; round(); }
      function round() {
        if (i >= R) { finish(el, ok, R, reset); done(); return; }
        lock = false;
        var c; do { c = g.cmds[Math.floor(Math.random() * g.cmds.length)]; } while (c === prev); prev = c;
        var withSays = Math.random() < 0.6, zh = (withSays ? g.says[0] + "：" : "") + c[1] + "！";
        el.innerHTML = '<div class="z-prog">' + (i + 1) + " / " + R + '</div><div class="z-q"><div class="z-pic">🐼</div><button type="button" class="btn big" data-again>🔊 Nghe lại</button>' +
          '<p class="muted">Chỉ làm theo khi có câu <span class="hz" lang="zh-CN">' + esc(g.says[0]) + '</span> <span class="py">' + esc(g.says[1]) + '</span> (' + esc(g.says[2]) + ') ở đầu.</p></div>' +
          '<div class="z-opts txt z-two"><button type="button" class="z-opt" data-do="1"><span class="z-oic">✅</span><span><b>Làm theo</b></span></button><button type="button" class="z-opt" data-do="0"><span class="z-oic">✋</span><span><b>Đứng yên</b></span></button></div><div class="z-fb" aria-live="polite"></div>';
        var sayQ = function () { speak(zh); }; setTimeout(sayQ, 250); $("[data-again]", el).onclick = sayQ;
        $$(".z-opt", el).forEach(function (b) {
          b.onclick = function () {
            if (lock) return; lock = true;
            var right = (b.getAttribute("data-do") === "1") === withSays;
            b.classList.add(right ? "right" : "wrong");
            if (right) { ok++; chime(true); } else oops(b);
            $(".z-fb", el).innerHTML = '<span class="z-oic">' + esc(c[0]) + "</span> " + line3(esc(zh), esc((withSays ? g.says[1] + ": " : "") + c[2] + "!"), (withSays ? g.says[2] + ": " : "") + c[3]) +
              '<p class="muted">' + (withSays ? "Có " + esc(g.says[2]) + " nên phải làm theo." : "Không có " + esc(g.says[2]) + " nên đứng yên.") + "</p>";
            wait(right ? 1600 : 2600).then(function () { i++; round(); });
          };
        });
      }
      reset();
    },
    /* nối chữ với hình: tự lấy 5 từ có hình khác nhau của Unit */
    pairs: function (el, u, g, done) {
      var gg = { help: "Bấm một chữ ở cột trái, rồi bấm hình đúng ở cột phải.", pairs: null, pick: function () {
        return uniqIc(shuffle(u.words.map(W))).slice(0, 5).map(function (w) { return ["", w.zh, w.py, w.ic, "", "", [w.zh, w.py, w.vi]]; });
      } };
      GAMES.match(el, u, gg, done);
    },
    match: function (el, u, g, done) {
      var sel, left, right, n, tried, P;
      function reset() {
        P = g.pick ? g.pick() : g.pairs;
        sel = null; n = 0; tried = {};
        left = shuffle(P.map(function (p, k) { return k; })); right = shuffle(left);
        el.innerHTML = '<p class="muted z-mhelp">' + esc(g.help || "Bấm một con vật ở cột trái, rồi bấm việc nó làm được ở cột phải.") + '</p><div class="z-match"><div class="z-mcol">' +
          left.map(function (k) { var p = P[k]; return '<button type="button" class="z-opt z-mi" data-l="' + k + '">' + (p[0] ? '<span class="z-oic">' + icon(p[0]) + "</span>" : "") + "<span>" + line3(esc(p[1]), esc(p[2]), "") + "</span></button>"; }).join("") +
          '</div><div class="z-mcol">' + right.map(function (k) { var p = P[k]; return '<button type="button" class="z-opt z-mi' + (p[4] ? "" : " z-mpic") + '" data-r="' + k + '"><span class="z-oic">' + icon(p[3]) + "</span>" + (p[4] ? "<span>" + line3(esc(p[4]), esc(p[5]), "") + "</span>" : "") + "</button>"; }).join("") +
          '</div></div><div class="z-fb" aria-live="polite"></div>';
        $$("[data-l]", el).forEach(function (b) {
          b.onclick = function () {
            if (b.classList.contains("right")) return;
            $$("[data-l]", el).forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); sel = +b.getAttribute("data-l");
            speak(P[sel][1]);
          };
        });
        $$("[data-r]", el).forEach(function (b) {
          b.onclick = function () {
            if (b.classList.contains("right")) return;
            var k = +b.getAttribute("data-r");
            if (sel === null) { if (P[k][4]) speak(P[k][4]); return; }
            if (k !== sel) { tried[sel] = 1; b.classList.add("wrong"); oops(b); setTimeout(function () { b.classList.remove("wrong"); }, 700); return; }
            var lb = $('[data-l="' + k + '"]', el); lb.classList.remove("sel"); lb.classList.add("right"); b.classList.add("right");
            var s = P[k][6]; chime(true); n++; sel = null;
            $(".z-fb", el).innerHTML = line3(esc(s[0]), esc(s[1]), s[2]);
            say(s[0]).then(function () {
              if (n === P.length) wait(600).then(function () { finish(el, P.length - Object.keys(tried).length, P.length, reset); done(); });
            });
          };
        });
      }
      reset();
    }
  };

  /* ---------- định tuyến ---------- */
  function route() {
    stopAll(); closeAll(); if (typeof closeStage === "function") closeStage();
    var id = (location.hash || "#lo-trinh").slice(1), u = unitById(id);
    if (!u) { id = "lo-trinh"; curUnit = null; onShowFn = null; }
    syncBar(u);
    $("#view").classList.toggle("is-unit", !!u);
    if (u && !needZ.ok(u)) {
      $("#view").innerHTML = '<div class="block" style="text-align:center;padding:40px 16px"><div style="font-size:2.6rem" aria-hidden="true">' + u.ic + "</div><p><b>" + esc(u.n) + "</b> …</p></div>";
      needZ(u, function (ok) {
        if ((location.hash || "#lo-trinh").slice(1) !== id) return;
        if (ok) route(); else $("#view").innerHTML = '<div class="block" style="text-align:center;padding:40px 16px"><div style="font-size:2.6rem" aria-hidden="true">📶</div><p><b>Không tải được bài.</b> Kiểm tra mạng rồi thử lại nhé.</p><button class="btn primary" type="button" onclick="location.reload()">🔄 Thử lại</button></div>';
      });
    }
    else if (u) { unitView(u); var nu = units[units.indexOf(u) + 1]; if (nu) setTimeout(function () { needZ(nu, function () {}); }, 1500); }
    else { $("#view").innerHTML = roadmap(); collapseRoadmap(); }
    document.title = (u ? u.n + " · " + u.zh : "Lộ trình") + " · Tiếng Trung";
    window.scrollTo(0, 0);
  }
  function collapseRoadmap() {
    var blocks = $$('#view .block');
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
  window.addEventListener("hashchange", route);
  route();
})();
