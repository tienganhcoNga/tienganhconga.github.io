/* Học tiếng Trung từ đầu. Trang khai báo window.ZH rồi nạp file này.
   Hash: #lo-trinh (lộ trình, thanh điệu, pinyin), #u1…#u8 (bài).
   Mỗi Unit 5 bước: 👂 Nghe → 🗣️ Nói theo → 🎮 Chơi → 🎤 Tự nói → 💡 Mẹo.
   Từ: [hình, chữ Hán, pinyin, nghĩa, {s:"tiếng kêu", sp:"pinyin tiếng kêu"}?]
   Hình: emoji, "n:3" (ô số), "c:#hex" (ô màu).
   Câu: [chữ Hán, pinyin, nghĩa] (hội thoại thêm vai 0 = 🐼, 1 = 🙂). Từ khóa bài nói bọc <b>…</b>.
   Trò chơi: pick (mode listen | read | sound), phrase, count, simon, match. Mẫu câu dùng {w} (từ), {s} (tiếng kêu). */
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
  var W = function (a) { return { ic: a[0], zh: a[1], py: a[2], vi: a[3], x: a[4] }; };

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
    o = o || {}; text = strip(text).replace(/…+/g, "，");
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
  function stopAll() { RUN++; if (hasSpeech) speechSynthesis.cancel(); $$(".on").forEach(function (e) { e.classList.remove("on"); }); $$(".z-yt").forEach(function (e) { e.remove(); }); }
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
    stopAll(); b.classList.add("on");
    speak(b.getAttribute("data-zh"), { role: +(b.getAttribute("data-role") || 0), onend: function () { b.classList.remove("on"); } });
  });

  /* ---------- hiển thị ---------- */
  function icon(ic) {
    ic = String(ic || "");
    if (/^n:/.test(ic)) return '<span class="ic-n">' + esc(ic.slice(2)) + "</span>";
    if (/^c:/.test(ic)) return '<span class="ic-c" style="background:' + esc(ic.slice(2)) + '"></span>';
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
  $("#pTitle").innerHTML = Z.title; $("#pLead").textContent = Z.lead;
  $("#pStats").innerHTML = Z.stats.map(function (s) { return '<span class="stat"><b>' + s[0] + "</b>" + esc(s[1]) + "</span>"; }).join("");
  var PY = store.get("py", "1") === "1", VI = store.get("vi", "1") === "1";
  function applyView() { document.body.classList.toggle("no-py", !PY); document.body.classList.toggle("no-vi", !VI); }
  applyView();
  $("#zTools").innerHTML =
    '<button type="button" class="z-tg" id="tgPy" aria-pressed="' + PY + '">Pinyin</button>' +
    '<button type="button" class="z-tg" id="tgVi" aria-pressed="' + VI + '">Nghĩa</button>' +
    '<span class="z-speed" role="group" aria-label="Tốc độ đọc">' + [[0.6, "🐌 Rất chậm"], [0.8, "🐢 Chậm"], [1, "🐇 Thường"]].map(function (s) {
      return '<button type="button" class="z-tg" data-speed="' + s[0] + '" aria-pressed="' + (s[0] === SPEED) + '">' + s[1] + "</button>"; }).join("") + "</span>" +
    '<label class="z-vsel">🔊 <select id="zVoice" aria-label="Giọng đọc"></select></label>';
  $("#tgPy").onclick = function () { PY = !PY; store.set("py", PY ? "1" : "0"); this.setAttribute("aria-pressed", PY); applyView(); };
  $("#tgVi").onclick = function () { VI = !VI; store.set("vi", VI ? "1" : "0"); this.setAttribute("aria-pressed", VI); applyView(); };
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
    box.innerHTML = '<b>Máy chưa có giọng đọc tiếng Trung</b>, nên bấm 🔊 sẽ không nghe được hoặc đọc sai. Cách thêm:' +
      "<ul><li><b>Máy tính Windows:</b> dễ nhất là mở trang bằng <b>Microsoft Edge</b> (có sẵn giọng Xiaoxiao rất hay). Hoặc vào Cài đặt → Thời gian và ngôn ngữ → Giọng nói → Thêm giọng nói → Tiếng Trung (Giản thể).</li>" +
      "<li><b>iPhone, iPad:</b> Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Trung, tải một giọng về.</li>" +
      "<li><b>Android:</b> Cài đặt → Hệ thống → Ngôn ngữ → Chuyển văn bản thành giọng nói → Dịch vụ của Google → tải gói Tiếng Trung.</li></ul>Thêm xong thì tải lại trang.";
  }
  setTimeout(warnVoice, 1200);

  $("#units").insertAdjacentHTML("beforeend",
    '<a href="#lo-trinh" data-v="lo-trinh">🗺️ Lộ trình</a>' +
    Z.units.map(function (u) { return '<a href="#' + u.id + '" data-v="' + u.id + '"><span aria-hidden="true">' + u.ic + "</span> " + esc(u.n) + "</a>"; }).join(""));
  var unitById = function (id) { return Z.units.filter(function (u) { return u.id === id; })[0]; };

  /* ---------- sao đã học ---------- */
  var STARS = (function () { try { return JSON.parse(store.get("stars", "{}")) || {}; } catch (e) { return {}; } })();
  function star(uid, k) { var a = STARS[uid] = STARS[uid] || []; if (a.indexOf(k) < 0) { a.push(k); store.set("stars", JSON.stringify(STARS)); } }
  var hasStar = function (uid, k) { return (STARS[uid] || []).indexOf(k) >= 0; };

  /* ---------- lộ trình ---------- */
  function roadmap() {
    var h = '<div class="u-head"><span class="u-ic" aria-hidden="true">🗺️</span><div><span class="u-n">' + esc(Z.phase) + '</span><h2>Lộ trình</h2><span class="u-vi">' + esc(Z.span) + "</span></div></div>";
    h += '<div class="block"><h3 class="z-h3">Mục tiêu sau giai đoạn này</h3><ul class="z-list">' + Z.goals.map(function (g) { return "<li>" + g + "</li>"; }).join("") + "</ul>" +
      (Z.knowNote ? '<p class="z-note">' + Z.knowNote + "</p>" : "") + "</div>";
    h += '<div class="block"><h3 class="z-h3">🎵 Bốn thanh điệu</h3><p class="muted">Bấm vào từng ô để nghe. Mỗi buổi học, khởi động bằng cách đọc theo 4 ô này.</p><div class="z-tones">' +
      Z.tones.map(function (t) { return '<button type="button" class="z-tone" data-zh="' + esc(t[0]) + '"><span class="z-tmark">' + esc(t[4]) + '</span><span class="hz" lang="zh-CN">' + esc(t[0]) + '</span><span class="py">' + esc(t[1]) + "</span><b>" + esc(t[2]) + "</b><small>" + esc(t[3]) + "</small></button>"; }).join("") +
      '</div><button type="button" class="z-drill" data-zh="' + esc(Z.toneDrill[0]) + '">' + line3(esc(Z.toneDrill[0]), esc(Z.toneDrill[1]), Z.toneDrill[2]) + "</button>" +
      '<ul class="z-list">' + Z.toneRules.map(function (r) { return "<li>" + r + "</li>"; }).join("") + "</ul></div>";
    h += '<div class="block"><h3 class="z-h3">🔤 Âm pinyin người Việt hay nhầm</h3><p class="muted">Bấm vào dòng để nghe các chữ ví dụ.</p><div class="z-tblw"><table class="z-tbl"><thead><tr><th>Âm</th><th>Ví dụ</th><th>Cách đọc</th></tr></thead><tbody>' +
      Z.pinyin.map(function (r) { return '<tr data-zh="' + esc(r[1].replace(/\s*\/\s*/g, "。")) + '"><td><b>' + esc(r[0]) + '</b></td><td><span class="hz" lang="zh-CN">' + esc(r[1]) + '</span><span class="py">' + esc(r[2]) + "</span></td><td>" + esc(r[3]) + "</td></tr>"; }).join("") +
      "</tbody></table></div></div>";
    h += '<div class="block"><h3 class="z-h3">Một buổi học 25 phút</h3><div class="z-plan">' +
      Z.lessonPlan.map(function (s) { return '<div class="z-pstep"><span class="z-min">' + s[0] + "′</span><div><b>" + esc(s[1]) + "</b><small>" + esc(s[2]) + "</small></div></div>"; }).join("") + "</div></div>";
    h += '<div class="block"><h3 class="z-h3">Lịch ' + Z.units.length + ' tuần · mỗi tuần 1 Unit, 3 buổi</h3><div class="z-tblw"><table class="z-tbl"><thead><tr><th>Tuần</th><th>Unit</th>' +
      Z.sessionParts.map(function (s, i) { return "<th>Buổi " + "ABC"[i] + "<small>" + esc(s) + "</small></th>"; }).join("") + "</tr></thead><tbody>" +
      Z.units.map(function (u, i) {
        var nw = u.words.length;
        return "<tr><td>" + (i + 1) + '</td><td><a href="#' + u.id + '">' + u.ic + " " + esc(u.n) + '</a><br><span class="hz" lang="zh-CN">' + esc(u.zh) + '</span><span class="vi-plain">' + esc(u.vi) + "</span></td>" +
          "<td>👂 " + nw + " từ mới, thanh điệu</td><td>🗣️ Hội thoại, 🎮 trò chơi</td><td>🎤 Bài nói" + '<span class="hz" lang="zh-CN">' + esc(u.speech.t[0]) + "</span></td></tr>";
      }).join("") + "</tbody></table></div></div>";
    h += '<div class="z-ucards">' + Z.units.map(function (u) {
      var n = ["listen", "talk", "play", "speak", "tips"].filter(function (k) { return hasStar(u.id, k); }).length;
      return '<a class="z-ucard" href="#' + u.id + '"><span class="z-uic">' + u.ic + '</span><span class="u-n">' + esc(u.n) + '</span><span class="hz" lang="zh-CN">' + esc(u.zh) + '</span><span class="py">' + esc(u.py) + '</span><span class="vi-plain">' + esc(u.vi) + " · " + u.words.length + ' từ</span><span class="z-ust">' + (n ? "⭐".repeat(n) : "☆ chưa học") + "</span></a>";
    }).join("") + "</div>";
    if (Z.next) h += '<div class="block z-nextb"><b>' + esc(Z.next) + "</b></div>";
    return h;
  }

  /* ---------- các bước của Unit ---------- */
  var STEPS = [["listen", "👂", "Nghe"], ["talk", "🗣️", "Nói theo"], ["play", "🎮", "Chơi"], ["speak", "🎤", "Tự nói"], ["tips", "💡", "Mẹo"]];
  var curStep = {};

  function stepListen(u) {
    var ws = u.words.map(W);
    return '<p class="z-guide">Bấm vào từng thẻ để nghe, rồi nói theo 3 lần. Chú ý dấu thanh trên pinyin.</p>' +
      '<div class="z-acts"><button type="button" class="btn primary" id="playWords">▶ Nghe tất cả</button><button type="button" class="btn" id="stopW">⏹ Dừng</button></div>' +
      '<div class="z-words">' + ws.map(function (w) {
        var t = w.zh + (w.x && w.x.s ? "。" + w.x.s + "！" : "");
        return '<button type="button" class="z-word" data-zh="' + esc(t) + '"><span class="z-wic">' + icon(w.ic) + "</span>" + line3(esc(w.zh), esc(w.py), w.vi) +
          (w.x && w.x.s ? '<span class="z-snd"><span class="hz" lang="zh-CN">' + esc(w.x.s) + '</span> <span class="py">' + esc(w.x.sp) + "</span></span>" : "") + "</button>";
      }).join("") + "</div>";
  }
  function bindListen(box) {
    $("#playWords", box).onclick = async function () {
      stopAll(); var my = RUN;
      for (var el of $$(".z-word", box)) {
        if (my !== RUN) return; el.classList.add("on"); el.scrollIntoView({ block: "nearest", behavior: "smooth" });
        await say(el.getAttribute("data-zh")); if (my !== RUN) return;
        await wait(900); el.classList.remove("on");
      }
    };
    $("#stopW", box).onclick = stopAll;
  }

  function stepTalk(u) {
    return '<p class="z-guide">Bấm từng câu để nghe. Nghe cả đoạn 2 lần, rồi đóng vai: máy nói vai 🐼, đến lượt bạn thì nói câu của 🙂 (máy đọc lại để bạn so).</p>' +
      '<div class="z-acts"><button type="button" class="btn primary" data-run="all">▶ Nghe cả đoạn</button><button type="button" class="btn" data-run="1">🎭 Bạn là 🙂</button><button type="button" class="btn" data-run="0">🎭 Bạn là 🐼</button><button type="button" class="btn" data-run="stop">⏹ Dừng</button></div>' +
      '<div class="z-talk">' + u.talk.map(function (l, i) {
        var r = l[3] || 0;
        return '<div class="z-line r' + r + '"><span class="z-av" aria-hidden="true">' + (r ? "🙂" : "🐼") + '</span><button type="button" class="z-bub" data-i="' + i + '" data-role="' + r + '" data-zh="' + esc(strip(l[0])) + '">' + line3(l[0], l[1], l[2]) + "</button></div>";
      }).join("") + "</div>";
  }
  function turnBadge(el, txt) { var s = document.createElement("span"); s.className = "z-yt"; s.textContent = txt || "🎤 Đến lượt bạn!"; el.appendChild(s); return s; }
  function bindTalk(box) {
    $$("[data-run]", box).forEach(function (b) {
      b.onclick = async function () {
        var mode = b.getAttribute("data-run"); stopAll(); if (mode === "stop") return;
        var my = RUN, me = mode === "all" ? -1 : +mode;
        for (var el of $$(".z-bub", box)) {
          if (my !== RUN) return;
          var r = +el.getAttribute("data-role"), t = el.getAttribute("data-zh");
          el.classList.add("on"); el.scrollIntoView({ block: "nearest", behavior: "smooth" });
          if (r === me) { var bd = turnBadge(el); await wait(Math.max(2600, t.length * 520 / SPEED)); if (my !== RUN) return; bd.remove(); }
          await say(t, r); if (my !== RUN) return;
          await wait(500); el.classList.remove("on");
        }
      };
    });
  }

  function stepPlay(u) {
    return '<p class="z-guide">Chọn một trò. Sai thì thử lại, không bị trừ điểm.</p><div class="z-gtabs" role="tablist">' +
      u.games.map(function (g, i) { return '<button type="button" class="z-tg" data-g="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(g.name) + "</button>"; }).join("") +
      '</div><div class="z-game" id="gameBox"></div>';
  }
  function bindPlay(box, u) {
    function start(i) {
      stopAll();
      $$("[data-g]", box).forEach(function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-g") === i)); });
      var host = $("#gameBox", box), g = u.games[i], el = document.createElement("div");
      host.innerHTML = ""; host.appendChild(el);
      GAMES[g.type](el, u, g, function () { star(u.id, "play"); markSteps(u); });
    }
    $$("[data-g]", box).forEach(function (b) { b.onclick = function () { start(+b.getAttribute("data-g")); }; });
    start(0);
  }

  function spLine(l, ic) {
    var kw = (l[0].match(/<b>(.*?)<\/b>/g) || []).map(strip).join(" … ");
    return '<button type="button" class="z-spl" data-zh="' + esc(strip(l[0])) + '">' + (ic ? '<span class="z-spic">' + esc(ic) + "</span>" : "") +
      '<span class="z-full">' + line3(l[0], l[1], l[2]) + '</span><span class="z-kw"><span class="hz" lang="zh-CN">' + esc(kw || "…") + "</span></span></button>";
  }
  function stepSpeak(u) {
    var s = u.speech;
    return '<p class="z-guide">Bài nói ngắn trước “khán giả”: <b>1.</b> Nghe cả bài. <b>2.</b> Nói theo từng câu. <b>3.</b> Bấm 🙈 Ẩn chữ, chỉ nhìn hình và từ khóa để tự nói cả bài.</p>' +
      '<div class="z-acts"><button type="button" class="btn primary" data-sp="all">▶ Nghe cả bài</button><button type="button" class="btn" data-sp="rep">🔁 Nói theo từng câu</button><button type="button" class="btn" id="spHide" aria-pressed="false">🙈 Ẩn chữ</button><button type="button" class="btn" data-sp="stop">⏹ Dừng</button></div>' +
      '<div class="z-sp"><h3 class="z-sptitle">' + line3(esc(s.t[0]), esc(s.t[1]), s.t[2]) + "</h3>" + spLine(s.intro, "🎤") + s.lines.map(function (l) { return spLine(l.slice(1), l[0]); }).join("") + spLine(s.end, "👏") + "</div>";
  }
  function bindSpeak(box) {
    var sp = $(".z-sp", box);
    $("#spHide", box).onclick = function () { var on = !sp.classList.contains("hide"); sp.classList.toggle("hide", on); this.setAttribute("aria-pressed", String(on)); };
    $$("[data-sp]", box).forEach(function (b) {
      b.onclick = async function () {
        var mode = b.getAttribute("data-sp"); stopAll(); if (mode === "stop") return;
        var my = RUN;
        for (var el of $$(".z-spl", box)) {
          if (my !== RUN) return; var t = el.getAttribute("data-zh");
          el.classList.add("on"); el.scrollIntoView({ block: "nearest", behavior: "smooth" });
          await say(t); if (my !== RUN) return;
          if (mode === "rep") { var bd = turnBadge(el, "🎤 Nói lại nào!"); await wait(Math.max(2600, t.length * 560 / SPEED)); if (my !== RUN) return; bd.remove(); }
          await wait(500); el.classList.remove("on");
        }
        if (mode === "all") { chime(true); }
      };
    });
  }

  function stepTips(u) {
    return '<div class="z-tipb"><h3 class="z-h3">🗣️ Phát âm</h3><ul class="z-list">' + u.tips.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul></div>" +
      '<div class="z-tipb"><h3 class="z-h3">🏠 Luyện thêm trong ngày</h3><ul class="z-list">' + u.home.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul></div>";
  }

  var STEP_FN = { listen: [stepListen, bindListen], talk: [stepTalk, bindTalk], play: [stepPlay, bindPlay], speak: [stepSpeak, bindSpeak], tips: [stepTips, function () {}] };
  function markSteps(u) {
    $$(".z-stp").forEach(function (b) { b.classList.toggle("done", hasStar(u.id, b.getAttribute("data-s"))); });
  }
  function unitView(u) {
    var idx = Z.units.indexOf(u);
    var h = '<div class="u-head"><span class="u-ic" aria-hidden="true">' + u.ic + '</span><div><span class="u-n">' + esc(u.n) + '</span><h2 class="hz" lang="zh-CN">' + esc(u.zh) + '</h2><span class="py z-hpy">' + esc(u.py) + '</span> <span class="u-vi">' + esc(u.vi) + "</span></div></div>";
    if (u.review) h += '<p class="z-review">🔁 ' + u.review + "</p>";
    h += '<nav class="z-steps" aria-label="Các bước">' + STEPS.map(function (s, i) { return '<button type="button" class="z-stp" data-s="' + s[0] + '" data-i="' + i + '"><span aria-hidden="true">' + s[1] + "</span> " + (i + 1) + ". " + s[2] + "</button>"; }).join("") + "</nav>";
    h += '<section class="block z-stepbox" id="stepBox"></section><div class="z-next" id="stepNext"></div>';
    $("#view").innerHTML = h;
    function go(i, scroll) {
      stopAll(); curStep[u.id] = i;
      var s = STEPS[i], box = $("#stepBox");
      $$(".z-stp").forEach(function (b) { b.setAttribute("aria-current", String(+b.getAttribute("data-i") === i)); });
      box.innerHTML = '<h3 class="z-sth"><span aria-hidden="true">' + s[1] + "</span> " + s[2] + "</h3>" + STEP_FN[s[0]][0](u);
      STEP_FN[s[0]][1](box, u);
      var nx = $("#stepNext"), last = i === STEPS.length - 1, nu = Z.units[idx + 1];
      nx.innerHTML = last
        ? (nu ? '<a class="btn primary big" href="#' + nu.id + '">🏆 Xong! Sang ' + esc(nu.n) + " ▶</a>" : '<a class="btn primary big" href="#lo-trinh">🏆 Xong cả giai đoạn! Về Lộ trình</a>')
        : '<button type="button" class="btn primary big" id="goNext">Xong bước này ▶ ' + STEPS[i + 1][1] + " " + STEPS[i + 1][2] + "</button>";
      if (last) { star(u.id, "tips"); markSteps(u); }
      var gb = $("#goNext"); if (gb) gb.onclick = function () { star(u.id, s[0]); markSteps(u); go(i + 1, true); };
      if (scroll) $(".z-steps").scrollIntoView({ block: "start", behavior: "smooth" });
    }
    $$(".z-stp").forEach(function (b) { b.onclick = function () { go(+b.getAttribute("data-i")); }; });
    markSteps(u); go(curStep[u.id] || 0);
  }

  /* ---------- trò chơi ---------- */
  function finish(el, ok, total, again) {
    var p = PRAISE[Math.floor(Math.random() * PRAISE.length)];
    el.innerHTML = '<div class="z-done"><div class="z-big">🎉</div><b class="hz" lang="zh-CN">' + p + "</b><p>Đúng ngay lần đầu: <b>" + ok + " / " + total + '</b></p><button type="button" class="btn primary">🔁 Chơi lại</button></div>';
    chime(true); speak(p); $("button", el).onclick = again;
  }
  function optLabel(k) { return "Lựa chọn " + (k + 1); }
  var GAMES = {
    pick: function (el, u, g, done) {
      var pool = u.words.map(W); if (g.mode === "sound") pool = pool.filter(function (w) { return w.x && w.x.s; });
      var P = g.prompt || ["{w}", "{w}", "{w}"], A = g.after || ["{w}！", "{w}!", "{w}"];
      var R = g.rounds || Math.min(8, Math.max(6, pool.length)), order, i, ok, tried, lock;
      function reset() { order = []; while (order.length < R) order = order.concat(shuffle(pool)); order = order.slice(0, R); i = 0; ok = 0; round(); }
      function round() {
        if (i >= R) { finish(el, ok, R, reset); done(); return; }
        var t = order[i]; tried = false; lock = false;
        var opts = shuffle([t].concat(shuffle(pool.filter(function (w) { return w !== t && w.ic !== t.ic; })).slice(0, (g.options || 3) - 1)));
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
        el.innerHTML = '<div class="z-prog">' + (i + 1) + " / " + items.length + '</div><div class="z-q"><div class="z-pic">' + esc(it.pic) + "</div>" +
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
            say(x.o[1]).then(function () { return wait(600); }).then(function () { i++; round(); });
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
    match: function (el, u, g, done) {
      var sel, left, right, n, tried;
      function reset() {
        sel = null; n = 0; tried = {};
        left = shuffle(g.pairs.map(function (p, k) { return k; })); right = shuffle(left);
        el.innerHTML = '<p class="muted z-mhelp">Bấm một con vật ở cột trái, rồi bấm việc nó làm được ở cột phải.</p><div class="z-match"><div class="z-mcol">' +
          left.map(function (k) { var p = g.pairs[k]; return '<button type="button" class="z-opt z-mi" data-l="' + k + '"><span class="z-oic">' + icon(p[0]) + "</span><span>" + line3(esc(p[1]), esc(p[2]), "") + "</span></button>"; }).join("") +
          '</div><div class="z-mcol">' + right.map(function (k) { var p = g.pairs[k]; return '<button type="button" class="z-opt z-mi" data-r="' + k + '"><span class="z-oic">' + icon(p[3]) + "</span><span>" + line3(esc(p[4]), esc(p[5]), "") + "</span></button>"; }).join("") +
          '</div></div><div class="z-fb" aria-live="polite"></div>';
        $$("[data-l]", el).forEach(function (b) {
          b.onclick = function () {
            if (b.classList.contains("right")) return;
            $$("[data-l]", el).forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); sel = +b.getAttribute("data-l");
            speak(g.pairs[sel][1]);
          };
        });
        $$("[data-r]", el).forEach(function (b) {
          b.onclick = function () {
            if (b.classList.contains("right")) return;
            var k = +b.getAttribute("data-r");
            if (sel === null) { speak(g.pairs[k][4]); return; }
            if (k !== sel) { tried[sel] = 1; b.classList.add("wrong"); oops(b); setTimeout(function () { b.classList.remove("wrong"); }, 700); return; }
            var lb = $('[data-l="' + k + '"]', el); lb.classList.remove("sel"); lb.classList.add("right"); b.classList.add("right");
            var s = g.pairs[k][6]; chime(true); n++; sel = null;
            $(".z-fb", el).innerHTML = line3(esc(s[0]), esc(s[1]), s[2]);
            say(s[0]).then(function () {
              if (n === g.pairs.length) wait(600).then(function () { finish(el, g.pairs.length - Object.keys(tried).length, g.pairs.length, reset); done(); });
            });
          };
        });
      }
      reset();
    }
  };

  /* ---------- định tuyến ---------- */
  function route() {
    stopAll();
    var id = (location.hash || "#lo-trinh").slice(1), u = unitById(id);
    if (!u) id = "lo-trinh";
    $$("#units a[data-v]").forEach(function (a) { if (a.getAttribute("data-v") === id) { a.setAttribute("aria-current", "page"); a.scrollIntoView({ inline: "center", block: "nearest" }); } else a.removeAttribute("aria-current"); });
    if (u) unitView(u); else $("#view").innerHTML = roadmap();
    document.title = (u ? u.n + " · " + u.zh : "Lộ trình") + " · Tiếng Trung từ đầu";
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
