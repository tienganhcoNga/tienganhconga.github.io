/* Lớp 4 nâng cao: các bước riêng của 2 trang lop-4/toan-nang-cao.html (Toán) và lop-4/doc-nang-cao.html (Đọc – viết).
   speaking.js lo Listen, Play, Speak; file này thêm (qua SPEAK.extra = NangCao.steps):
     💬 Say       mẫu câu của Unit (Lớp 3)         data.say:   [[câu, nghĩa]…]
     💡 Learn     bài giảng từng bước              data.learn: [{ t, tv, pic?, s:[[câu, nghĩa]…] }]
     📖 Read      bài đọc                          data.read:  { t, tv, l:[[hình, câu, nghĩa]…] }
     ✏️ Practice  10 câu tự chấm. Toán: đề do máy sinh, bấm "New questions" là có đề mới (data.gen: [[hàm Level 1…],[hàm Level 2…]]);
                  Đọc: câu viết sẵn, 2 phần (data.sets: [[tên, nghĩa, [câu…]]…])
     🌏 Real Life Lớp 5: tình huống đời sống lồng kiến thức môn học, dùng từ của Unit   data.life: [{ ic, t, tv, from (mã bài môn), words:"kho/mã",
                  scene:[[hình, câu, nghĩa]…], learn, ask có thể bỏ trống (Lớp 4, bước Discover: assets/nang-cao/lop-4-units.js), learn:[thẻ…] (như Learn), sets:[[tên, nghĩa, [câu…]]…], more:"t1" (đề máy ra của bài Toán đó), ask:[[câu hỏi mở, nghĩa, câu trả lời mẫu, nghĩa]…], write? }…]
                  Thẻ tự dựng: { ic, t, tv, body: hàm trả về HTML }; thẻ truyện { ic, t, tv, story: data có read, sets } (chỉ khi window.NC_FLOW: Lớp 3, mỗi màn hình một thẻ)
     📝 Write     viết đoạn văn có gợi ý           data.write: { t, tv, ask:[[câu hỏi, nghĩa]…], words:"…", model:[[câu, nghĩa]…] }
   Dữ liệu: window.NC_DATA = { mã bài: {…} } trong assets/nang-cao/toan.js và doc.js.
   Một câu hỏi: { q, v, pic?, o:[đáp án đúng, sai, sai…] (máy tự xáo) hoặc n: số phải gõ (được là số thập phân), u?: đơn vị, x: giải thích, xv: nghĩa }.
   Kiểm tra mọi đề do máy sinh: node assets/nang-cao/kiem-tra.js */
(function () {
  "use strict";
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  /* trang ghi SPEAK.frac:true (Toán lớp 5): 3/4 hiện thành phân số có gạch ngang, 2 3/4 là hỗn số */
  var FR = function () { return !!(window.SPEAK && SPEAK.frac); };
  var fr = function (h) { return FR() ? h.replace(/(^|[^\d\/])(\d+)\/(\d+)(?![\d\/])/g, '$1<span class="nc-fr" role="img" aria-label="$2/$3"><span>$2</span><span>$3</span></span>').replace(/(\d+) (<span class="nc-fr".*?<\/span><\/span>)/g, '<span style="white-space:nowrap">$1$2</span>') : h; };
  var vi = function (t) { return t ? '<span class="vi-t" lang="vi">' + fr(esc(t)) + "</span>" : ""; };
  var SPK = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/></svg>';
  var DATA = function () { return window.NC_DATA || {}; }, Q = null, CUR = null;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- giọng đọc: đổi ký hiệu toán thành lời ---------- */
  var ORD = ",,half,third,fourth,fifth,sixth,seventh,eighth,ninth,tenth,eleventh,twelfth,thirteenth,fourteenth,fifteenth,sixteenth,seventeenth,eighteenth,nineteenth,twentieth".split(","); ORD[100] = "hundredth"; ORD[1000] = "thousandth";
  function frWords(t) {
    return t.replace(/(\d) (?=\d+\/\d)/g, "$1 and ").replace(/(\d+)\/(\d+)/g, function (m, a, b) { return ORD[b] ? a + " " + (+a === 1 ? ORD[b] : b === "2" ? "halves" : ORD[b] + "s") : a + " over " + b; })
      .replace(/km\/h/g, "kilometers per hour").replace(/m\/min/g, "meters per minute").replace(/m\/s/g, "meters per second")
      .replace(/([kcdm]?)m([²³])/g, function (m, p, e) { return (e === "²" ? "square " : "cubic ") + ({ k: "kilo", c: "centi", d: "deci", m: "milli" }[p] || "") + "meters"; })
      .replace(/(\d) dm\b/g, "$1 decimeters").replace(/(\d) ha\b/g, "$1 hectares").replace(/(\d) L\b/g, "$1 liters").replace(/(\d) mL\b/g, "$1 milliliters").replace(/≈/g, " is about ");
  }
  function words(t) {
    t = String(t).replace(/<[^>]+>/g, ""); if (FR()) t = frWords(t);
    return t.replace(/(\d),(?=\d{3})/g, "$1").replace(/_{2,}/g, " what ").replace(/×/g, " times ").replace(/÷/g, " divided by ")
      .replace(/\s[−–]\s/g, " minus ").replace(/\+/g, " plus ").replace(/=/g, " equals ").replace(/cm²/g, "square centimeters").replace(/(\d) cm\b/g, "$1 centimeters")
      .replace(/(\d) mm\b/g, "$1 millimeters").replace(/(\d) km\b/g, "$1 kilometers").replace(/(\d) kg\b/g, "$1 kilograms").replace(/(\d) g\b/g, "$1 grams").replace(/(\d) m\b/g, "$1 meters")
      .replace(/ > /g, " is greater than ").replace(/ < /g, " is less than ").replace(/1\/2/g, "one half").replace(/1\/3/g, "one third").replace(/1\/4/g, "one quarter").replace(/1\/(\d)/g, "one over $1");
  }
  var TOK = 0;
  function speak(t, end) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(words(t)), sp = 1; try { sp = parseFloat(localStorage.getItem("lophoc.speed")) || 1; } catch (e) {}
    u.lang = "en-US"; u.rate = 0.9 * sp; if (window.LopHocVoice) LopHocVoice.apply(u, 0);
    if (end) u.onend = end;
    window.__ncUtt = u; speechSynthesis.speak(u);
  }
  function unlight() { Array.prototype.forEach.call(document.querySelectorAll(".nc-ln.on"), function (e) { e.classList.remove("on"); }); }
  function readAll(box) {
    var L = Array.prototype.slice.call(box.querySelectorAll(".nc-ln")), id = TOK, i = 0;
    (function next() {
      if (id !== TOK) return; unlight(); var el = L[i++]; if (!el || !el.isConnected) return;
      el.classList.add("on"); speak(el.getAttribute("data-say"), function () { setTimeout(next, 250); });
    })();
  }
  document.addEventListener("lophoc:stop", function () { TOK++; unlight(); });

  /* ---------- 💡 Learn, 📖 Read ---------- */
  /* hình trong bài đọc: emoji, "i:<file>.svg" (assets/img/) hoặc "n:chữ" */
  var IMG = ((document.currentScript && document.currentScript.src) || "").replace(/[^\/]*$/, "") + "img/";
  function icon(s) { return s.indexOf("i:") === 0 ? '<img src="' + esc(IMG + s.slice(2)) + '" alt="" style="width:1.3em;height:1.3em">' : s.indexOf("n:") === 0 ? '<span class="sk-nb">' + esc(s.slice(2)) + "</span>" : s; }
  function line(en, v, ic) {
    return '<button type="button" class="nc-ln" data-nc="say" data-say="' + esc(en.replace(/<[^>]+>/g, "")) + '">' + (ic ? '<span class="nc-i" aria-hidden="true">' + icon(ic) + "</span>" : "") + "<span>" + fr(en) + vi(v) + "</span></button>";
  }
  /* hình: chuỗi HTML/emoji, hoặc "@pizza(3,4)" = hàm vẽ trong NC_PIC (assets/nang-cao/lop-5-toan.js) */
  function pic(p) { var m = /^@(\w+)\((.*)\)$/.exec(p); return m ? (window.NC_PIC && NC_PIC[m[1]] ? NC_PIC[m[1]].apply(null, JSON.parse("[" + m[2] + "]")) : "") : p; }
  function learnBody(d) {
    return '<div class="nc-ex">' + d.learn.map(function (x, k) {
      return '<section class="nc-card"><h4><span class="nc-no">' + (k + 1) + "</span><span>" + esc(x.t) + vi(x.tv) + "</span></h4>" + (x.pic ? '<div class="nc-pic">' + pic(x.pic) + "</div>" : "") +
        x.s.map(function (s) { return line(s[0], s[1]); }).join("") + "</section>"; }).join("") + "</div>";
  }
  function readBody(d) {
    return '<div class="nc-story"><div class="nc-st"><h4>' + esc(d.read.t) + vi(d.read.tv) + '</h4><button class="btn primary" type="button" data-nc="all" data-playall>▶ Listen to the story</button></div>' +
      d.read.l.map(function (x) { return line(x[1], x[2], x[0]); }).join("") + "</div>";
  }

  /* 💬 Say: mẫu câu, bấm để nghe */
  function sayBody(d) {
    return '<div class="nc-story"><div class="nc-st"><h4>🎯 After this unit, I can say:' + vi("Học xong bài này con nói được:") + '</h4><button class="btn primary" type="button" data-nc="all" data-playall>🔊 All</button></div>' +
      d.say.map(function (x) { return line(x[0], x[1], "💬"); }).join("") + "</div>";
  }

  /* ---------- ✏️ Practice ---------- */
  function pracBody(d) {
    start(d, 0);
    var lv = d.gen ? [["🌱 Level 1", "Mức 1: làm quen"], ["🌳 Level 2", "Mức 2: thử sức"]] : (d.sets || []);
    if (d.more) lv = lv.concat([["🎲 More practice 1", "Luyện thêm, mức 1"], ["🎲 More practice 2", "Luyện thêm, mức 2"]]);
    return '<div class="nc-lv" role="group" aria-label="Level"' + (lv.length < 2 ? " hidden" : "") + ">" + lv.map(function (x, i) {
      return '<button type="button" class="nc-lb" data-nc="lv" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(x[0]) + vi(x[1]) + "</button>"; }).join("") +
      '</div><div class="nc-q" id="ncQ">' + qView() + "</div>";
  }
  function start(d, lv) {
    var L, m = d.more && lv >= d.sets.length ? DATA()[d.more] : null;
    if (d.gen || m) { L = []; var G = m ? m.gen[lv - d.sets.length] : d.gen[lv], seen = {}, i = 0, tries = 0;
      while (L.length < 10 && tries++ < 300) { var x = G[i % G.length](), key = x.q + (x.pic || ""); if (seen[key]) { if (tries % 5 === 0) i++; continue; } seen[key] = 1; L.push(x); i++; }
    } else L = d.sets[lv][2];
    Q = { d: d, lv: lv, i: 0, res: [], miss: 0, done: false, L: L.map(function (x) { return { x: x, o: x.o ? shuffle(x.o.map(function (t, k) { return [t, k === 0]; })) : null }; }) };
  }
  function ot(o) { return Array.isArray(o) ? [o[0], o[1]] : [o, ""]; }
  function qView() {
    if (Q.i >= Q.L.length) {
      var S = window.KID.score({ ok: Q.res.filter(Boolean).length, n: Q.L.length, res: Q.res });
      return '<div class="nc-end">' + S.html + '<button class="btn primary big" type="button" data-nc="again">' + (Q.d.gen || Q.d.more && Q.lv >= Q.d.sets.length ? "🎲 New questions" : "🔁 Try again") + "</button></div>";
    }
    var c = Q.L[Q.i], x = c.x;
    return '<div class="nc-top"><span>Question ' + (Q.i + 1) + " of " + Q.L.length + vi("Câu " + (Q.i + 1) + " trên " + Q.L.length) + '</span></div>' +
      (x.pic ? '<div class="nc-pic">' + pic(x.pic) + "</div>" : "") +
      '<div class="nc-qt"><button class="say" type="button" data-nc="say" data-say="' + esc(x.q) + '" aria-label="Listen">' + SPK + "</button><p>" + fr(esc(x.q)) + vi(x.v) + "</p></div>" +
      /* phần Từ và câu: nghĩa của lựa chọn chỉ hiện sau khi trả lời, để Song ngữ không lộ đáp án */
      (c.o ? '<div class="nc-os' + (Q.d.sets && Q.lv && !(Q.d.more && Q.lv >= Q.d.sets.length) ? " nc-hv" : "") + '">' + c.o.map(function (o, k) { var t = ot(o[0]); return '<button type="button" class="nc-o" data-nc="opt" data-k="' + k + '"><i>' + "ABCD"[k] + "</i><span>" + fr(esc(t[0])) + vi(t[1] === t[0] ? "" : t[1]) + "</span></button>"; }).join("") + "</div>"
        : '<form class="nc-f"><label><input id="ncIn" inputmode="' + (FR() ? "decimal" : "numeric") + '" autocomplete="off" maxlength="11" aria-label="Your answer">' + (x.u ? " <b>" + esc(x.u) + vi(x.uv) + "</b>" : "") + '</label><button class="btn primary" type="submit">Check</button></form>') +
      '<div class="nc-fb" id="ncFb" aria-live="polite"></div>';
  }
  function paint() { var b = document.getElementById("ncQ"); if (b) b.innerHTML = qView(); }
  function feedback(ok, show) {
    var x = Q.L[Q.i].x, b = document.getElementById("ncFb"); if (!b) return;
    b.className = "nc-fb " + (ok ? "ok" : "no");
    b.innerHTML = "<p><b>" + (ok ? "✅ Correct!" : show ? "📘 Let's look at the answer." : "🔁 Not quite. Try again!") + "</b>" + vi(ok ? "Đúng rồi!" : show ? "Cùng xem lời giải nhé." : "Chưa đúng, con thử lại nhé!") + "</p>" +
      (ok || show ? "<p>" + fr(esc(x.x)) + vi(x.xv) + '</p><button class="btn primary" type="button" data-nc="next">Next ▶</button>' : "");
    if (ok || show) { var hv = document.querySelector(".nc-hv"); if (hv) hv.classList.remove("nc-hv"); Q.done = true; Q.res[Q.i] = ok && !Q.miss; var n = b.querySelector("[data-nc=next]"); if (n) n.focus({ preventScroll: true }); }
  }

  /* ---------- 🌏 Real Life: mỗi thẻ một tình huống (cảnh, kiến thức, câu hỏi, tự nói, tự viết) ---------- */
  var LI = 0, LP = 0, LR = ""; /* LI: tình huống, LP: phần 0 = nghe và hiểu, 1 = giải, nói, viết */
  function lifeWords(x) {
    var W = x.words && window.LopHocVocab ? window.LopHocVocab.w(x.words) : []; if (!W.length) return "";
    return '<h3 class="nc-dt">🔤 Words you\'ll meet' + vi("Những từ sẽ gặp trong bài, bấm để nghe") + '</h3><div class="nc-ws">' + W.map(function (w) {
      return '<button type="button" class="nc-w" data-nc="word" data-say="' + esc(w[1]) + '" data-ex="' + esc(w[3] || "") + '" data-exv="' + esc(w[4] || "") + '">' + '<span class="nc-i" aria-hidden="true">' + (window.SPEAK && SPEAK.icon ? SPEAK.icon(w[0]) : icon(w[0])) + "</span><span>" + esc(w[1]) + vi(w[2]) + "</span></button>"; }).join("") + '</div><div class="nc-wx" id="ncWx" aria-live="polite"></div>';
  }
  /* window.NC_FLOW (Lớp 3): mỗi màn hình một thẻ, Back / Next luôn thấy; LP là số trang */
  function qPage(x, k) { start(x, k); return '<h3 class="nc-dt">' + esc(x.sets[k][0]) + vi(x.sets[k][1]) + '</h3><div class="nc-q" id="ncQ">' + qView() + "</div>"; }
  function box(t, tv, p, L) { return '<div class="nc-story"><div class="nc-st"><h4>' + esc(t) + vi(tv) + '</h4><button class="btn primary" type="button" data-nc="all" data-playall>▶ Listen</button></div>' + '<div class="nc-two">' + (p ? '<div class="nc-pic">' + pic(p) + "</div>" : "") + "<div>" + L.map(function (l) { return line(l[0], l[1], l[2]); }).join("") + "</div></div></div>"; }
  function flowPages(x) {
    if (x.body) return [x.body];
    var P = x.story ? [function () { return readBody(x.story); }] : [function () { return box(x.t, x.tv, "", x.scene.map(function (l) { return [l[1], l[2], l[0]]; })); }]
      .concat(x.learn.map(function (c) { return function () { return box(c.t, c.tv, c.pic, c.s); }; }));
    if (x.words) P.push(function () { return lifeWords(x); });
    (x.story || x).sets.forEach(function (s, k) { P.push(function () { return qPage(x.story || x, k); }); });
    if (x.ask) P.push(function () { return '<h3 class="nc-dt">💬 Your turn to talk' + vi("Đến lượt con nói. Trả lời thật về con, câu dưới chỉ là gợi ý.") + '</h3><div class="nc-ex">' + x.ask.map(function (a) { return '<section class="nc-card">' + line("<b>" + a[0] + "</b>", a[1], "🙋") + line(a[2], a[3], "💡") + "</section>"; }).join("") + "</div>"; });
    return P;
  }
  function flowView(d) {
    var P = flowPages(d.life[LI]), nx = d.life[LI + 1], end = LP >= P.length - 1, b = function (i, p, c, t) { return '<button class="' + c + '" type="button" data-nc="life" data-i="' + i + '" data-p="' + p + '">' + t + "</button>"; };
    return '<div class="nc-fl' + (end && !nx ? "" : " nc-more") + '">' + P[LP]() + '<div class="nc-nav">' + (LP ? b(LI, LP - 1, "btn big", "◀ Back" + vi("Lùi")) : "<span></span>") +
      (P.length > 1 ? '<span class="nc-dots" aria-label="' + (LP + 1) + " of " + P.length + '">' + P.map(function (y, i) { return "<i" + (i === LP ? ' class="on"' : "") + "></i>"; }).join("") + "</span>" : "") +
      (!end ? b(LI, LP + 1, "btn primary big", "Next ▶" + vi("Tiếp")) : nx ? b(LI + 1, 0, "btn primary big go-next", nx.ic + " " + esc(nx.t) + " ▶" + vi(nx.tv)) : "<span></span>") + "</div></div>";
  }
  function lifeView(d) {
    if (window.NC_FLOW) return flowView(d);
    var x = d.life[LI], nx = d.life[LI + 1], go = function (i, p, t, v) { return '<div class="nc-go"><button class="btn primary big" type="button" data-nc="life" data-i="' + i + '" data-p="' + p + '">' + t + vi(v) + "</button></div>"; };
    if (x.body) return x.body() + (nx ? go(LI + 1, 0, nx.ic + " " + esc(nx.t) + " ▶", nx.tv).replace("btn primary big", "btn primary big go-next") : "");
    var top = '<div class="nc-lv nc-pt" role="group" aria-label="Part">' + [["👂 Listen and learn", "Buổi 1: nghe và hiểu"], x.ask ? ["🧩 Solve and talk", "Buổi 2: giải quyết và nói"] : x.write ? ["🧩 Answer and write", "Phần 2: trả lời và viết"] : ["🧩 Your turn", "Phần 2: đến lượt con"]].map(function (y, p) { return '<button type="button" class="nc-lb nc-lt" data-nc="life" data-i="' + LI + '" data-p="' + p + '" aria-pressed="' + (p === LP) + '">' + y[0] + vi(y[1]) + "</button>"; }).join("") + "</div>";
    if (!LP) return top + '<div class="nc-story"><div class="nc-st"><h4>' + esc(x.t) + vi(x.tv) + '</h4><button class="btn primary" type="button" data-nc="all" data-playall>▶ Listen</button></div>' + x.scene.map(function (l) { return line(l[1], l[2], l[0]); }).join("") + "</div>" +
      (x.learn ? '<h3 class="nc-dt">💡 Think it through' + vi("Cùng tìm hiểu") + "</h3>" + learnBody(x) : "") + lifeWords(x) + go(LI, 1, x.ask ? "🧩 Solve and talk ▶" : "🧩 Your turn ▶", x.ask ? "Sang phần giải quyết" : "Đến lượt con");
    return top + '<h3 class="nc-dt">🧩 Solve it' + vi("Tự giải quyết") + "</h3>" + pracBody(x) +
      (!x.ask ? "" : '<h3 class="nc-dt">💬 Your turn to talk' + vi("Đến lượt con nói. Trả lời thật về con, câu dưới chỉ là gợi ý.") + '</h3><div class="nc-ex">' + x.ask.map(function (a) { return '<section class="nc-card">' + line("<b>" + a[0] + "</b>", a[1], "🙋") + line(a[2], a[3], "💡") + "</section>"; }).join("") + "</div>") +
      (x.write ? '<h3 class="nc-dt">📝 Write' + vi("Tự viết") + "</h3>" + writeBody(x) : "") + (nx ? go(LI + 1, 0, nx.ic + " " + esc(nx.t) + " ▶", nx.tv) : "");
  }
  function lifeBody(r, d) {
    if (LR !== r.id) { LR = r.id; LI = LP = 0; }
    return '<div class="nc-lv" role="tablist" aria-label="Real Life">' + d.life.map(function (x, i) { return '<button type="button" class="nc-lb nc-lt" role="tab" data-nc="life" data-p="0" data-i="' + i + '" aria-selected="' + (i === LI) + '"><span aria-hidden="true">' + x.ic + "</span> " + esc(x.t) + vi(x.tv) + "</button>"; }).join("") + '</div><div id="ncLife" role="tabpanel">' + lifeView(d) + "</div>";
  }

  /* ---------- 📝 Write ---------- */
  function writeKey() { return "lophoc.nc.write." + CUR; }
  function writeBody(d) {
    var w = d.write, old = ""; try { old = localStorage.getItem(writeKey()) || ""; } catch (e) {}
    return '<div class="nc-wr"><h4>' + esc(w.t) + vi(w.tv) + '</h4><ul class="nc-ask">' + w.ask.map(function (a) { return "<li>" + esc(a[0]) + vi(a[1]) + "</li>"; }).join("") + "</ul>" +
      '<p class="nc-wb">' + w.words.split(", ").map(function (x) { var y = x.split("="); return '<span class="chip">' + esc(y[0]) + vi(y[1]) + "</span>"; }).join(" ") + "</p>" +
      '<textarea id="ncText" rows="8" spellcheck="true" aria-label="Write here" placeholder="Write here…">' + esc(old) + "</textarea>" +
      '<div class="nc-row"><button class="btn primary" type="button" data-nc="mine">🔊 Listen to my writing</button><button class="btn" type="button" data-nc="model" aria-expanded="false">👀 See an example</button></div>' +
      '<div class="nc-story" id="ncModel" hidden>' + w.model.map(function (m) { return line(m[0], m[1]); }).join("") + "</div></div>";
  }

  document.addEventListener("input", function (e) { if (e.target.id === "ncText") try { localStorage.setItem(writeKey(), e.target.value); } catch (x) {} });
  document.addEventListener("submit", function (e) {
    if (!e.target.classList.contains("nc-f")) return; e.preventDefault(); if (!Q || Q.done) return;
    var inp = document.getElementById("ncIn"), raw = inp.value.replace(/\s/g, ""), n = Q.L[Q.i].x.n; if (!/^\d*([.,]\d+)*$/.test(raw) || !/\d/.test(raw)) { inp.focus(); return; }
    /* dấu chấm, dấu phẩy: nhận cả kiểu ngăn hàng nghìn (12,345) lẫn kiểu số thập phân (3.5 hay 3,5) */
    var ok = (/^\d{1,3}([.,]\d{3})+$/.test(raw) && +raw.replace(/[.,]/g, "") === n) || Math.abs(+raw.replace(/[.,](?=.*[.,])/g, "").replace(",", ".") - n) < 1e-9;
    if (ok) { inp.disabled = true; inp.classList.add("right"); e.target.querySelector("button").hidden = true; feedback(true); }
    else { Q.miss++; if (Q.miss >= 2) { inp.disabled = true; e.target.querySelector("button").hidden = true; } feedback(false, Q.miss >= 2); if (Q.miss < 2) inp.select(); }
  });
  /* bấm bất kỳ chỗ nào khác thì chuỗi đọc cả bài tự dừng */
  document.addEventListener("click", function (e) { if (!e.target.closest("[data-nc=all]")) { TOK++; unlight(); } }, true);
  window.addEventListener("hashchange", function () { TOK++; });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-nc]"); if (!b) return;
    var a = b.getAttribute("data-nc");
    if (a === "say") { if (b.classList.contains("nc-ln")) { b.classList.add("on"); speak(b.getAttribute("data-say"), function () { b.classList.remove("on"); }); } else speak(b.getAttribute("data-say")); }
    else if (a === "life") {
      LI = +b.getAttribute("data-i"); LP = +b.getAttribute("data-p"); var box = document.getElementById("ncLife"), down = !b.classList.contains("nc-lt"); box.innerHTML = lifeView(DATA()[CUR]);
      Array.prototype.forEach.call(document.querySelectorAll(".nc-lt[role=tab]"), function (x, i) { x.setAttribute("aria-selected", String(i === LI)); });
      if (window.NC_FLOW) { var rc = box.getBoundingClientRect(), pt = box.parentNode.getBoundingClientRect().top; if (pt < 60 || rc.bottom > window.innerHeight) window.scrollBy(0, pt - 74); }
      else if (down) box.parentNode.scrollIntoView({ block: "start" });
    }
    else if (a === "word") {
      var ex = b.getAttribute("data-ex"); speak(b.getAttribute("data-say") + ". " + ex);
      document.getElementById("ncWx").innerHTML = ex ? line(ex, b.getAttribute("data-exv"), "💬") : "";
    }
    else if (a === "all") { TOK++; readAll(b.closest(".nc-story")); }
    else if (a === "lv" || a === "again") {
      start(Q.d, a === "lv" ? +b.getAttribute("data-i") : Q.lv);
      Array.prototype.forEach.call(document.querySelectorAll(".nc-lb:not(.nc-lt)"), function (x, i) { x.setAttribute("aria-pressed", String(i === Q.lv)); }); paint();
    }
    else if (a === "opt" && !Q.done) {
      var o = Q.L[Q.i].o[+b.getAttribute("data-k")];
      if (o[1]) { b.classList.add("right"); Array.prototype.forEach.call(document.querySelectorAll(".nc-o"), function (x) { x.disabled = true; }); feedback(true); }
      else { Q.miss++; b.classList.add("wrong"); b.disabled = true; feedback(false); }
    }
    else if (a === "next") {
      Q.i++; Q.miss = 0; Q.done = false; paint();
      if (Q.i >= Q.L.length) { window.KID.mark(Q.d.scene || window.NC_FLOW ? "life" : "prac"); speak(window.KID.score({ ok: Q.res.filter(Boolean).length, n: Q.L.length }).say); }
      else { var i = document.getElementById("ncIn"); if (i) i.focus({ preventScroll: true }); }
    }
    else if (a === "mine") { var t = document.getElementById("ncText"); if (t.value.trim()) speak(t.value); else t.focus(); }
    else if (a === "model") { var m = document.getElementById("ncModel"); m.hidden = !m.hidden; b.setAttribute("aria-expanded", String(!m.hidden)); }
  });

  var css = ".nc-ex{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:14px}" +
    ".nc-card,.nc-story,.nc-q{border:1px solid var(--line);border-radius:18px;padding:16px;background:var(--bg)}" +
    ".nc-q{max-width:760px}.nc-story{max-width:860px}" +
    ".nc-card h4,.nc-story h4,.nc-wr h4{margin:0 0 10px;font-family:var(--f-display);font-size:1.3rem;line-height:1.25;display:flex;gap:10px;align-items:center}.nc-story h4,.nc-wr h4{display:block;margin:0}" +
    ".nc-no{flex:none;width:32px;height:32px;border-radius:50%;background:var(--accent);color:var(--surface);display:grid;place-items:center;font-size:1.05rem}" +
    ".nc-st{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:10px}" +
    ".nc-ln{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;border:0;background:none;border-radius:12px;padding:7px 10px;font-size:1.12rem;line-height:1.5;cursor:pointer}" +
    ".nc-ln:hover,.nc-ln.on{background:var(--accent-soft)}.nc-ln b{color:var(--accent)}.nc-i{flex:none;font-size:1.5rem;line-height:1.2}" +
    ".nc-pic{display:flex;justify-content:center;margin:4px 0 12px}.nc-pic svg{width:min(100%,280px);height:auto;max-height:230px}.nc-pic table{border-collapse:collapse;font-size:1.05rem}.nc-pic td,.nc-pic th{border:1px solid var(--line);padding:6px 14px;background:var(--surface)}" +
    ".nc-lv[hidden]{display:none!important}.nc-lv{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px}.nc-lb{border:2px solid var(--line);background:var(--surface);border-radius:14px;padding:8px 18px;font-weight:800;cursor:pointer;min-height:46px}.nc-lb[aria-pressed=true],.nc-lb[aria-selected=true]{border-color:var(--accent);background:var(--accent-soft)}" +
    ".nc-go{text-align:center;margin-top:20px}.nc-pt .nc-lb{padding:6px 16px;border-radius:999px}#ncLife{scroll-margin-top:90px}" +
    ".nc-fl .nc-dt{margin-top:4px}.nc-fl>.nc-story,.nc-fl>.nc-q{max-width:none}.nc-nav{position:sticky;bottom:0;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0 8px;margin-top:8px;background:var(--surface)}.nc-nav .btn{min-height:50px}.nc-nav .vi-t,.nc-fl .nc-st h4 .vi-t{display:none}html.bi .nc-nav .vi-t,html.bi .nc-fl .nc-st h4 .vi-t{display:inline;margin-left:8px}.nc-two>div:last-child{flex:1}@media(min-width:700px){.nc-two{display:flex;gap:18px;align-items:center}.nc-two>.nc-pic{flex:0 0 200px;margin:0}}.nc-fl:has(.lt) .nc-nav{position:static}@media(max-width:620px){.nc-nav .nc-dots{display:none}.nc-nav .btn:not(.go-next){white-space:nowrap;padding:8px 16px}.nc-nav .go-next{font-size:1.05rem}.kstep:has(.nc-fl) .nc-lt[role=tab]{padding:6px 12px}.kstep:has(.nc-fl) .nc-lt[role=tab][aria-selected=false]{font-size:0}.kstep:has(.nc-fl) .nc-lt[role=tab][aria-selected=false]>span[aria-hidden]{font-size:1.5rem}.kstep:has(.nc-fl) .nc-lt[role=tab][aria-selected=false] .vi-t{display:none}.nc-fl .nc-st{flex-wrap:nowrap}}.nc-dots{display:flex;gap:7px}.nc-dots i{width:10px;height:10px;border-radius:50%;background:var(--line)}.nc-dots i.on{background:var(--accent);transform:scale(1.3)}.kstep:has(.nc-more) .step-next{display:none}.kstep:has(.nc-fl)>.step-head{display:none}" +
    ".nc-dt{margin:22px 0 10px;font-family:var(--f-display);font-size:1.35rem;line-height:1.25}.nc-ws{display:flex;flex-wrap:wrap;gap:8px}.nc-w{display:flex;gap:8px;align-items:center;text-align:left;border:1px solid var(--line);background:var(--surface);border-radius:14px;padding:6px 12px;min-height:46px;font-weight:700;font-size:1.05rem;line-height:1.25;cursor:pointer}.nc-w:hover{border-color:var(--accent)}.nc-wx{margin-top:8px}" +
    ".nc-top{font-weight:700;color:var(--muted);margin-bottom:10px}.nc-qt{display:flex;gap:10px;align-items:flex-start;margin-bottom:14px}.nc-qt p{flex:1;font-family:var(--f-display);font-weight:700;font-size:clamp(1.2rem,3.2vw,1.5rem);line-height:1.35}" +
    ".nc-os{display:grid;grid-template-columns:1fr 1fr;gap:10px}.nc-o{display:flex;gap:12px;align-items:center;text-align:left;min-height:62px;padding:10px 14px;border:2px solid var(--line);border-radius:16px;background:var(--surface);font-weight:700;font-size:1.12rem;line-height:1.3;cursor:pointer}" +
    ".nc-o:hover:not(:disabled){border-color:var(--accent)}.nc-o i{flex:none;font-style:normal;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent)}" +
    ".nc-o.right,#ncIn.right{border-color:var(--ok);background:var(--ok-soft)}.nc-o.wrong{border-color:var(--bad);background:var(--bad-soft);opacity:.65}.nc-o:disabled{cursor:default}" +
    ".nc-f{display:flex;flex-wrap:wrap;gap:12px;align-items:center}#ncIn{font:inherit;font-size:1.5rem;font-weight:800;width:7.5em;padding:8px 14px;border:2px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink)}.nc-f .btn[hidden]{display:none}.nc-f b{font-size:1.2rem}.nc-f .btn{min-height:50px;font-size:1.1rem;padding:8px 22px}" +
    "html.bi .nc-hv .vi-t{display:none}" +
    ".nc-fb{border-radius:14px;margin-top:14px;font-size:1.08rem}.nc-fb.ok,.nc-fb.no{padding:12px 14px}.nc-fb.ok{background:var(--ok-soft)}.nc-fb.no{background:var(--gold-soft)}.nc-fb .btn{margin-top:10px;min-height:46px;font-size:1.05rem;padding:8px 20px}" +
    ".nc-fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-size:.82em;margin:0 .15em}.nc-fr span:first-child{border-bottom:2px solid currentColor;padding:0 .2em .06em}.nc-fr span:last-child{padding:.08em .2em 0}" +
    ".nc-end{text-align:center;display:grid;gap:12px;justify-items:center;padding:12px}" +
    ".nc-wr{max-width:860px;display:grid;gap:12px}.nc-ask{margin:0;padding-left:1.4em;font-size:1.1rem;display:grid;gap:4px}.nc-wb{display:flex;flex-wrap:wrap;gap:8px}.nc-wr textarea{font:inherit;font-size:1.15rem;line-height:1.7;width:100%;padding:12px 14px;border:2px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);resize:vertical}.nc-row{display:flex;flex-wrap:wrap;gap:10px}.nc-story[hidden]{display:none}" +
    "html.bi .btn.primary .vi-t{color:inherit;opacity:.9}@media(max-width:560px){.nc-os{grid-template-columns:1fr}.nc-card,.nc-story,.nc-q{padding:12px}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  window.NangCao = {
    steps: function (r) {
      var d = DATA()[r.id]; CUR = r.id; if (!d) return [];
      var out = [];
      if (d.say) out.push({ k: "say", ic: "💬", t: "Say", say: "Tap a sentence. Listen and say it.", vi: "Bấm vào từng câu, nghe rồi nói theo", body: sayBody(d) });
      if (d.learn) out.push({ k: "learn", ic: "💡", t: "Learn", say: "Let's learn how to do it.", vi: "Xem cách làm từng bước, bấm vào câu để nghe", body: learnBody(d) });
      if (d.life) out.push({ k: "life", ic: "🌏", t: "Real Life", say: "Use your new words in real life!", vi: "Dùng từ mới vào chuyện đời thường. Mỗi buổi một tình huống là vừa.", body: lifeBody(r, d) });
      if (d.read) out.push({ k: "read", ic: "📖", t: "Read", say: "Listen and read the story.", vi: "Nghe và đọc bài, bấm vào câu để nghe lại", body: readBody(d) });
      if (d.gen || d.sets) out.push({ k: "prac", ic: "✏️", t: "Practice", say: "Now it's your turn. Take your time!", vi: "Đến lượt con làm bài, cứ từ từ nhé", body: pracBody(d) });
      if (d.write) out.push({ k: "write", ic: "📝", t: "Write", say: "Now write your own paragraph.", vi: "Con tự viết một đoạn văn", body: writeBody(d) });
      return out;
    }
  };
})();
