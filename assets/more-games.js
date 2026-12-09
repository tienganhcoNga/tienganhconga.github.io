/* 4 trò xếp câu NGẮN (3–5 chữ) cho bước 🎮 Play của Lớp 1, cùng họ với 🚇 Metro (assets/word-games.js) nhưng câu ngắn hơn,
   và thanh chọn trò chơi dạng carousel (vuốt ngang, trò đang mở được phóng to, đưa vào giữa, tên trò hiện to phía trên).
   Trò tự thiết kế, không chép game có sẵn. Chấm sao bằng KID.score (assets/steps.js).

     🚀 Rocket       : bấm các chữ theo thứ tự, mỗi chữ đúng tên lửa bay lên một nấc, đủ câu thì bay tới Mặt Trăng.
     🧹 Magic broom  : các chữ là ngôi sao rải trên trời đêm, bấm theo thứ tự, phù thủy cưỡi chổi bay tới từng sao.
     🐒 Mix-up       : khỉ tráo chỗ hai chữ trong câu, bé bấm hai chữ đó để đổi lại cho đúng.
     🐛 Caterpillar  : mỗi lượt chọn 1 trong 2 chữ đi tiếp theo, sâu con dài thêm một đốt, đủ câu thì hóa bướm.

   Câu lấy từ câu ví dụ của Unit, tách thành từng câu (. ! ?), chỉ giữ câu 3–5 chữ.
   Dùng CSS .lg-* của assets/word-games.js: nạp word-games.js TRƯỚC file này, rồi mới đến speaking.js.
   Trang dùng: MoreGames.list(young, ctx) → [[mã, emoji, tên]] · MoreGames.start(mã, hộp, ctx) · MoreGames.stop()
   ctx giống WordGames (words, sentences, speak, esc, viT, shuffle, KID, SPK, chime, onEnd).
   Dùng ở: lop-1/giao-an-lop-1.html (assets/speaking.js, mã trò "mg-…"). */
(function () {
  "use strict";
  var LIST = [["rocket", "🚀", "Rocket"], ["broom", "🧹", "Magic broom"], ["mixup", "🐒", "Mix-up"], ["cater", "🐛", "Caterpillar"]];
  var S = null, CTX = null, timers = [];
  function later(f, ms) { var t = setTimeout(f, ms); timers.push(t); return t; }
  function stop() { timers.forEach(function (t) { clearTimeout(t); }); timers = []; S = null; }

  var css = document.createElement("style");
  css.textContent =
    /* carousel chọn trò */
    ".mg-carw{position:relative;margin:0 0 4px}" +
    ".sk-gtabs.mg-car{position:relative;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:14px 48px;margin:0;gap:10px;scroll-padding-inline:48px;" +
    "-webkit-mask-image:linear-gradient(90deg,transparent,#000 44px,#000 calc(100% - 44px),transparent);mask-image:linear-gradient(90deg,transparent,#000 44px,#000 calc(100% - 44px),transparent)}" +
    ".sk-gtabs.mg-car::-webkit-scrollbar{display:none}" +
    ".mg-car .chip.gt{flex:0 0 auto;scroll-snap-align:center;min-width:100px;min-height:84px;transition:transform .25s,opacity .25s,box-shadow .25s}" +
    ".mg-car.on .chip.gt{opacity:.55}" +
    ".mg-car.on .chip.gt[aria-pressed=\"true\"]{opacity:1;transform:scale(1.15);box-shadow:0 6px 16px rgba(0,0,0,.18)}" +
    ".mg-car .chip.gt[aria-pressed=\"true\"] small{font-size:.85rem}" +
    ".mg-arr{position:absolute;top:50%;transform:translateY(-50%);z-index:2;width:40px;height:40px;border-radius:50%;border:2px solid var(--line,#d9d4c7);background:var(--surface,#fff);color:var(--accent,#2b7a5f);font:inherit;font-size:1.5rem;font-weight:800;line-height:1;cursor:pointer;display:grid;place-items:center;padding:0}" +
    ".mg-arr.l{left:0}.mg-arr.r{right:0}.mg-arr:disabled{opacity:.3;cursor:default}" +
    ".mg-title{text-align:center;font-family:'Baloo 2',inherit;font-size:1.6rem;font-weight:800;line-height:1.2;color:var(--accent,#2b7a5f);margin:0 0 8px}" +
    /* dùng chung */
    ".mg-tip{display:flex;align-items:center;justify-content:center;gap:8px;font-size:2.2rem;line-height:1;margin:4px 0}" +
    ".mg-ok{border-color:var(--lg-ok)!important;background:var(--lg-okb)!important}" +
    /* 🚀 Rocket */
    ".mg-launch{display:flex;gap:14px;align-items:stretch;max-width:640px;margin:0 auto}" +
    ".mg-pad{position:relative;flex:0 0 84px;height:230px;border-radius:16px;overflow:hidden;background:linear-gradient(#0b1d4a,#2c4f9e 70%,#7fb2e5)}" +
    ".mg-pad::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 20% 30%,#fff 1px,transparent 2px),radial-gradient(circle at 70% 55%,#fff 1px,transparent 2px),radial-gradient(circle at 40% 75%,#fff 1px,transparent 2px);background-size:40px 40px}" +
    ".mg-moon{position:absolute;top:8px;left:50%;transform:translateX(-50%);font-size:2rem;line-height:1}" +
    ".mg-rk{position:absolute;left:50%;bottom:6%;font-size:2.4rem;line-height:1;transform:translateX(-50%) rotate(-45deg);transition:bottom .5s ease}" +
    ".mg-rk.go{bottom:115%;transition:bottom 1.3s ease-in}" +
    ".mg-main{flex:1;display:flex;flex-direction:column;justify-content:center;min-width:0}" +
    /* 🧹 Magic broom */
    ".mg-night{position:relative;height:250px;border-radius:18px;overflow:hidden;margin:6px 0 4px;background:radial-gradient(circle at 85% 18%,#fff6c4 0 18px,transparent 19px),linear-gradient(#141b4d,#3b3f8f)}" +
    ".mg-star{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:0;background:none;border:0;padding:2px;cursor:pointer;font:inherit;color:#fff}" +
    ".mg-star .s{font-size:2rem;line-height:1;animation:mgTw 1.8s ease-in-out infinite alternate}" +
    ".mg-star .w{background:rgba(255,255,255,.95);color:#1d1d1d;border-radius:999px;padding:3px 12px;font-weight:800;font-size:1.1rem;white-space:nowrap;border:3px solid transparent}" +
    ".mg-star:hover .w,.mg-star:focus-visible .w{border-color:#ffd54a}" +
    ".mg-star.wrong{animation:lgShake .35s}.mg-star.wrong .w{border-color:var(--lg-bad);background:var(--lg-badb)}" +
    ".mg-star.got{opacity:0;transition:opacity .5s .4s;pointer-events:none}" +
    ".mg-witch{position:absolute;transform:translate(-50%,-50%);font-size:2.4rem;line-height:1;transition:left .6s ease,top .6s ease;z-index:2;pointer-events:none}" +
    ".mg-witch b{display:block;font-size:1.6rem;margin-top:-14px;transform:rotate(-60deg);font-weight:400}" +
    "@keyframes mgTw{from{transform:scale(.9)}to{transform:scale(1.1)}}" +
    /* 🐒 Mix-up */
    ".mg-mix{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:16px auto;max-width:620px}" +
    ".mg-mw{font:inherit;font-size:1.3rem;font-weight:800;padding:12px 16px;border-radius:14px;border:3px solid var(--lg-line);background:var(--lg-bg);color:var(--lg-ink);cursor:pointer;transition:transform .2s}" +
    ".mg-mw:hover{border-color:var(--lg-acc)}.mg-mw.sel{border-color:var(--gold,#e0a800);background:var(--gold-soft,#fff3cf);transform:translateY(-6px)}" +
    ".mg-mw.wrong{border-color:var(--lg-bad);background:var(--lg-badb);animation:lgShake .35s}" +
    /* 🐛 Caterpillar */
    ".mg-cat{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:0;min-height:70px;margin:10px 0 16px}" +
    ".mg-seg{background:#8bc34a;border:3px solid #558b2f;color:#1b3a0c;border-radius:999px;padding:8px 14px;font-weight:800;font-size:1.15rem;margin-left:-6px;animation:mgPop .3s ease-out}" +
        ".mg-head{font-size:2.6rem;line-height:1;margin-right:4px}.mg-head.fly{animation:mgFly 1.4s ease-in-out infinite alternate}" +
    "@keyframes mgPop{from{transform:scale(.3)}to{transform:scale(1)}}@keyframes mgFly{from{transform:translateY(4px)}to{transform:translateY(-10px)}}" +
    ".mg-two{display:grid;grid-template-columns:1fr 1fr;gap:14px;max-width:420px;margin:0 auto}" +
    "@media (max-width:560px){.mg-launch{flex-direction:row}.mg-pad{flex-basis:64px}.mg-star .w{font-size:.95rem;padding:2px 9px}}" +
    "@media (prefers-reduced-motion:reduce){.mg-rk,.mg-rk.go,.mg-witch,.mg-mw{transition:none}.mg-star .s,.mg-head.fly,.mg-seg,.mg-star.wrong,.mg-mw.wrong{animation:none}.mg-car .chip.gt{transition:none}}";
  document.head.appendChild(css);

  /* ---------- dùng chung ---------- */
  var vi = function (c, t) { return c.viT ? c.viT(t) : ""; };
  function top() { return '<div class="lg-top"><span>' + (S.i + 1) + " / " + S.n + "</span><span>" + (S.ok ? "⭐".repeat(S.ok) : "") + "</span></div>"; }
  function say(c) { return '<button class="lg-say sm" type="button" data-mg="hear" aria-label="Listen">' + c.SPK + "</button>"; }
  function head(c, en, vn) { return '<div class="lg-head">' + say(c) + '<span class="muted">' + c.esc(en) + vi(c, vn) + "</span></div>"; }
  function good(c) { if (c.chime) c.chime(true); }
  function bad(c) { if (c.chime) c.chime(false); }
  function shake(b) { b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong"); }
  function finish(c, extra, extraVi) {
    var sc = c.KID.score({ ok: S.ok, n: S.n, res: S.res });
    S.over = true;
    c.box.innerHTML = '<div class="lg-done"><p style="margin:0;font-size:1.3rem;font-weight:800">' + c.esc(extra) + vi(c, extraVi) + "</p>" + sc.html +
      '<button class="btn primary" type="button" data-mg="again">↺ Play again</button></div>';
    c.speak(extra.replace(/^\W+/, "") + " " + sc.say);
    if (c.onEnd) c.onEnd(sc.stars);
  }
  /* câu ngắn 3–5 chữ: tách câu ví dụ theo " – ", " / " rồi theo dấu . ! ? */
  function short(c) {
    var out = [];
    (c.sentences || []).forEach(function (p) {
      String(p).replace(/<[^>]+>/g, "").split(/\s+[–\/]\s+/).forEach(function (part) {
        (part.match(/[^.!?]+[.!?]*/g) || []).forEach(function (s) {
          s = s.trim(); var n = s.split(/\s+/).length;
          if (n >= 3 && n <= 5 && out.indexOf(s) < 0 && !/_{2,}|…|\{|\(/.test(s)) out.push(s);
        });
      });
    });
    return out;
  }
  function pickQs(c, k) { var a = c.shuffle(short(c)); return a.slice(0, Math.min(k, a.length)); }
  function sentSlots(c) {
    return '<div class="lg-sent" data-no-vi>' + S.words.map(function (w, k) { return '<span class="lg-slot' + (k < S.pos ? " on" : "") + '">' + (k < S.pos ? c.esc(w) : "&nbsp;") + "</span>"; }).join("") + "</div>";
  }
  function fillSlot(c) { var sl = c.box.querySelectorAll(".lg-slot")[S.pos]; if (sl) { sl.textContent = S.words[S.pos]; sl.classList.add("on"); } }
  /* xáo chữ, tránh trùng đúng thứ tự gốc */
  function mixed(c, ws) {
    var t = ws.slice();
    for (var k = 0; k < 6; k++) { t = c.shuffle(ws); if (t.join(" ") !== ws.join(" ")) break; }
    return t;
  }
  /* xong một câu: chấm, đọc cả câu, rồi sang câu sau */
  function roundDone(c, next, wait) {
    S.res.push(S.tries === 0); if (S.tries === 0) S.ok++; good(c); S.lock = true;
    var mine = S, done = false, go = function () { if (!done && S === mine) { done = true; S.lock = false; S.i++; next(c); } };
    later(function () { if (S === mine) c.speak(S.qs[S.i], { onend: function () { later(go, 600); } }); }, wait || 0);
    later(go, (wait || 0) + 2500 + S.words.length * 500);
  }

  /* ---------- 🚀 Rocket ---------- */
  function rocket(c) { S.qs = pickQs(c, 5); S.n = S.qs.length; rocketQ(c); }
  function rocketQ(c) {
    if (S.i >= S.n) return finish(c, "🚀 Blast off! You reached the moon!", "Phóng! Con đã bay tới Mặt Trăng!");
    S.words = S.qs[S.i].split(/\s+/); S.pos = 0; S.tries = 0;
    c.box.innerHTML = top() + head(c, "Tap the words in order. Fly the rocket to the moon!", "Bấm các chữ theo đúng thứ tự để tên lửa bay lên Mặt Trăng") +
      '<div class="mg-launch"><div class="mg-pad" aria-hidden="true"><span class="mg-moon">🌕</span><span class="mg-rk">🚀</span></div><div class="mg-main">' + sentSlots(c) +
      '<div class="lg-tiles" data-no-vi>' + mixed(c, S.words).map(function (t) { return '<button class="lg-tile" type="button" data-mg="rtile" data-w="' + c.esc(t) + '">' + c.esc(t) + "</button>"; }).join("") + "</div></div></div>";
  }
  function rocketPick(c, b) {
    if (S.lock || b.classList.contains("used") || S.pos >= S.words.length) return;
    if (b.getAttribute("data-w") !== S.words[S.pos]) { S.tries++; shake(b); bad(c); return; }
    b.classList.remove("wrong"); b.classList.add("used"); fillSlot(c); S.pos++;
    var rk = c.box.querySelector(".mg-rk");
    if (S.pos < S.words.length) { if (rk) rk.style.bottom = (6 + (S.pos / S.words.length) * 62) + "%"; return; }
    if (rk) { rk.style.bottom = ""; rk.classList.add("go"); }
    roundDone(c, rocketQ, 300);
  }

  /* ---------- 🧹 Magic broom ---------- */
  var CELLS = [[16, 22], [50, 20], [82, 34], [20, 62], [52, 58], [82, 74]];
  function broom(c) { S.qs = pickQs(c, 5); S.n = S.qs.length; broomQ(c); }
  function broomQ(c) {
    if (S.i >= S.n) return finish(c, "🧹 You collected all the stars!", "Con đã nhặt hết các ngôi sao!");
    S.words = S.qs[S.i].split(/\s+/); S.pos = 0; S.tries = 0;
    var cells = c.shuffle(CELLS.slice()), order = mixed(c, S.words);
    c.box.innerHTML = top() + head(c, "Fly to the stars in order and make a sentence!", "Bay tới các ngôi sao theo đúng thứ tự để ghép thành câu") +
      '<div class="mg-night" data-no-vi><span class="mg-witch" style="left:7%;top:86%" aria-hidden="true">🧙‍♀️<b>🧹</b></span>' +
      order.map(function (t, k) {
        var p = cells[k], x = p[0] + (Math.random() * 6 - 3), y = p[1] + (Math.random() * 6 - 3);
        return '<button class="mg-star" type="button" data-mg="star" data-w="' + c.esc(t) + '" style="left:' + x.toFixed(1) + "%;top:" + y.toFixed(1) + '%"><span class="s" aria-hidden="true">⭐</span><span class="w">' + c.esc(t) + "</span></button>";
      }).join("") + "</div>" + sentSlots(c);
  }
  function broomPick(c, b) {
    if (S.lock || b.classList.contains("got") || S.pos >= S.words.length) return;
    if (b.getAttribute("data-w") !== S.words[S.pos]) { S.tries++; shake(b); bad(c); return; }
    b.classList.remove("wrong"); b.classList.add("got"); fillSlot(c); S.pos++;
    var wt = c.box.querySelector(".mg-witch"); if (wt) { wt.style.left = b.style.left; wt.style.top = b.style.top; }
    if (S.pos >= S.words.length) roundDone(c, broomQ, 500);
  }

  /* ---------- 🐒 Mix-up: tráo hai chữ, bé đổi lại ---------- */
  function mixup(c) {
    /* câu phải có ít nhất hai chữ khác nhau thì mới tráo được */
    S.qs = c.shuffle(short(c)).filter(function (s) { var w = s.split(/\s+/); return w.some(function (x) { return x !== w[0]; }); }).slice(0, 5);
    S.n = S.qs.length; mixQ(c);
  }
  function mixQ(c) {
    if (S.i >= S.n) return finish(c, "🐒 Thank you! All the sentences are right now.", "Cảm ơn con! Giờ các câu đều đúng rồi.");
    S.words = S.qs[S.i].split(/\s+/); S.tries = 0; S.sel = -1; S.pos = 0;
    /* câu từ 4 chữ: không tráo chữ cuối (chữ mang dấu . ! ?), để câu bị tráo vẫn trông như một câu */
    var i, j, n = S.words.length, m = n >= 4 && S.words.slice(0, n - 1).some(function (x) { return x !== S.words[0]; }) ? n - 1 : n;
    do { i = Math.floor(Math.random() * m); j = Math.floor(Math.random() * m); } while (i === j || S.words[i] === S.words[j]);
    S.cur = S.words.slice(); S.cur[i] = S.words[j]; S.cur[j] = S.words[i];
    c.box.innerHTML = top() +
      '<div class="mg-tip" aria-hidden="true"><span>🐒</span><span class="lg-bub">Oops! I mixed up two words.' + vi(c, "Ối! Tớ tráo nhầm hai chữ rồi.") + '</span></div>' +
      head(c, "Tap two words to swap them back.", "Bấm hai chữ để đổi chỗ lại cho đúng") + '<div class="mg-mix" data-no-vi></div>';
    mixRow(c);
  }
  function mixRow(c, okAll) {
    var row = c.box.querySelector(".mg-mix"); if (!row) return;
    row.innerHTML = S.cur.map(function (t, k) { return '<button class="mg-mw' + (okAll ? " mg-ok" : k === S.sel ? " sel" : "") + '" type="button" data-mg="mw" data-k="' + k + '">' + c.esc(t) + "</button>"; }).join("");
  }
  function mixPick(c, b) {
    if (S.lock) return;
    var k = +b.getAttribute("data-k");
    if (S.sel < 0) { S.sel = k; mixRow(c); return; }
    if (S.sel === k) { S.sel = -1; mixRow(c); return; }
    var a = S.sel, t = S.cur[a]; S.cur[a] = S.cur[k]; S.cur[k] = t; S.sel = -1;
    if (S.cur.join(" ") === S.words.join(" ")) { mixRow(c, true); S.pos = S.words.length; return roundDone(c, mixQ, 200); }
    /* đổi chưa đúng: hiện một chút rồi đổi về */
    S.tries++; bad(c); mixRow(c); S.lock = true;
    var bs = c.box.querySelectorAll(".mg-mw"); [a, k].forEach(function (x) { if (bs[x]) shake(bs[x]); });
    var mine = S;
    later(function () { if (S !== mine) return; t = S.cur[a]; S.cur[a] = S.cur[k]; S.cur[k] = t; S.lock = false; mixRow(c); }, 800);
  }

  /* ---------- 🐛 Caterpillar: chọn 1 trong 2 chữ đi tiếp theo ---------- */
  function cater(c) { S.qs = pickQs(c, 5); S.n = S.qs.length; S.all = []; short(c).forEach(function (s) { S.all = S.all.concat(s.split(/\s+/)); }); caterQ(c); }
  function caterQ(c) {
    if (S.i >= S.n) return finish(c, "🦋 All the caterpillars turned into butterflies!", "Các bạn sâu đã hóa thành bướm hết rồi!");
    S.words = S.qs[S.i].split(/\s+/); S.pos = 0; S.tries = 0; caterShow(c);
  }
  function caterShow(c, flying) {
    var right = S.words[S.pos], opts = "";
    if (!flying) {
      var low = function (x) { return x.toLowerCase(); };
      var rest = S.words.slice(S.pos + 1).filter(function (x) { return low(x) !== low(right); });
      var pool = rest.length ? rest : S.all.filter(function (x) { return low(x) !== low(right) && S.words.indexOf(x) < 0; });
      var wrong = c.shuffle(pool)[0] || "";
      opts = '<div class="mg-two" data-no-vi>' + c.shuffle(wrong ? [right, wrong] : [right]).map(function (t) { return '<button class="lg-opt" type="button" data-mg="cat" data-w="' + c.esc(t) + '">' + c.esc(t) + "</button>"; }).join("") + "</div>";
    }
    c.box.innerHTML = top() + head(c, "Which word comes next? Help the caterpillar grow!", "Chữ nào đứng tiếp theo? Giúp sâu con lớn lên!") +
      '<div class="mg-cat" data-no-vi><span class="mg-head' + (flying ? " fly" : "") + '" aria-hidden="true">' + (flying ? "🦋" : "🐛") + "</span>" +
      S.words.slice(0, S.pos).map(function (t) { return '<span class="mg-seg">' + c.esc(t) + "</span>"; }).join("") + "</div>" + opts;
  }
  function caterPick(c, b) {
    if (S.lock || S.pos >= S.words.length) return;
    if (b.getAttribute("data-w") !== S.words[S.pos]) { if (!b.classList.contains("wrong")) S.tries++; b.classList.add("wrong"); b.disabled = true; bad(c); return; }
    S.pos++;
    if (S.pos < S.words.length) { caterShow(c); return; }
    caterShow(c, true); roundDone(c, caterQ, 300);
  }

  /* ---------- điều phối ---------- */
  var RUN = { rocket: rocket, broom: broom, mixup: mixup, cater: cater };
  /* Mầm non (young) chưa đọc được chữ: không có trò nào */
  function list(young, c) { return young ? [] : LIST.filter(function () { return !c || short(c).length >= 2; }); }
  function start(kind, box, c) {
    stop(); if (!box || !RUN[kind]) return;
    c.box = box; CTX = c; S = { kind: kind, i: 0, ok: 0, res: [], n: 0 };
    if (short(c).length < 2) { box.innerHTML = '<p class="muted sk-gstart">No short sentences in this unit yet.' + vi(c, "Unit này chưa có câu ngắn để chơi") + "</p>"; S = null; return; }
    RUN[kind](c);
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-mg]"); if (!b || !S || !CTX || !CTX.box.contains(b)) return;
    var a = b.getAttribute("data-mg"), c = CTX;
    if (a === "again") return start(S.kind, c.box, c);
    if (S.over) return;
    if (a === "hear") { if (S.qs[S.i]) c.speak(S.qs[S.i]); return; }
    if (a === "rtile") return rocketPick(c, b);
    if (a === "star") return broomPick(c, b);
    if (a === "mw") return mixPick(c, b);
    if (a === "cat") return caterPick(c, b);
  });

  /* ---------- carousel chọn trò (thanh .sk-gtabs của bước 🎮 Play, không đụng thanh của Word bank) ----------
     Vuốt ngang để xem các trò; ‹ › mở trò trước / sau; trò đang mở phóng to, đưa vào giữa, tên hiện to ở dòng dưới. */
  function chips(car) { return [].slice.call(car.querySelectorAll(".chip.gt")); }
  function decorate() {
    [].forEach.call(document.querySelectorAll(".sk-gtabs:not(.wb-gtabs):not(.mg-car)"), function (car) {
      var w = document.createElement("div"); w.className = "mg-carw";
      car.parentNode.insertBefore(w, car); w.appendChild(car); car.classList.add("mg-car");
      w.insertAdjacentHTML("afterbegin", '<button class="mg-arr l" type="button" data-mgc="-1" aria-label="Previous game">‹</button>');
      w.insertAdjacentHTML("beforeend", '<button class="mg-arr r" type="button" data-mgc="1" aria-label="Next game">›</button>');
      w.insertAdjacentHTML("afterend", '<div class="mg-title" aria-live="polite" hidden></div>');
      sync(car);
    });
  }
  function sync(car) {
    var cs = chips(car), on = car.querySelector('.chip.gt[aria-pressed="true"]'), k = cs.indexOf(on), w = car.parentNode;
    car.classList.toggle("on", !!on);
    var l = w.querySelector(".mg-arr.l"), r = w.querySelector(".mg-arr.r");
    if (l) l.disabled = k <= 0; if (r) r.disabled = k >= cs.length - 1;
    var t = w.nextElementSibling;
    if (t && t.classList.contains("mg-title")) {
      var sm = on && on.querySelector("small"), txt = on ? ((on.querySelector(".e") || {}).textContent || "") + " " + (sm && sm.firstChild ? sm.firstChild.textContent : "") : "";
      if (t.textContent !== txt) t.textContent = txt;
      if (t.hidden === !!on) t.hidden = !on;
    }
    if (on && car._on !== on) {
      car._on = on;
      var x = on.offsetLeft - (car.clientWidth - on.offsetWidth) / 2;
      try { car.scrollTo({ left: x, behavior: "smooth" }); } catch (e) { car.scrollLeft = x; }
    }
  }
  function syncAll() { decorate(); [].forEach.call(document.querySelectorAll(".mg-car"), sync); }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-mgc]"); if (!b) return;
    var car = b.parentNode.querySelector(".mg-car"); if (!car) return;
    var cs = chips(car), k = cs.indexOf(car.querySelector('.chip.gt[aria-pressed="true"]')), d = +b.getAttribute("data-mgc");
    var to = cs[k < 0 ? (d > 0 ? 0 : cs.length - 1) : k + d]; if (to) to.click();
  });
  if (window.MutationObserver) new MutationObserver(syncAll).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-pressed"] });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", syncAll); else syncAll();

  window.MoreGames = { list: list, has: function (k) { return !!RUN[k]; }, start: start, stop: stop };
})();
