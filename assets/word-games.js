/* 4 trò chơi ôn từ dùng chung cho bước 🎮 Play của từng Unit (khung "🎮 Lười học khô khan → ôn từ bằng game").
   Trò tự thiết kế, không chép game có sẵn. Chấm sao bằng KID.score (assets/steps.js).

   Lớp 1, Lớp 4 (bé đọc được chữ):
     🏎️ Word race   : nhìn hình, chọn từ; mỗi câu đúng xe của bé chạy một chặng, đua với xe máy chạy đều.
     🎣 Go fishing  : nghe từ, câu đúng con cá mang từ đó (cá bơi qua lại).
     🚇 Metro       : xếp chữ thành câu (mẫu câu / câu ví dụ của Unit); mỗi chữ đúng tàu chạy tới một ga.
     💂 Royal guard : lính gác hỏi mật khẩu = từ viết đúng chính tả (hai lựa chọn kia sai một chữ).
   Mầm non (young:true — bé chưa biết chữ: máy tự đọc, đáp án chỉ có hình, không có chữ):
     🏎️ Word race   : nghe từ, bấm đúng hình.
     🎣 Go fishing  : nghe từ, câu con cá mang đúng hình.
     🚂 Choo-choo   : máy đọc 2–3 từ, bé bấm hình theo đúng thứ tự, mỗi hình đúng thành một toa tàu.
     💂 Royal guard : máy đọc một từ, bé xem hình bạn nhỏ cầm có đúng không: 👍 / 👎.
   Mầm non và Lớp 1 (trò "hình bay lên" như thả cảm xúc khi gọi video; nghe từ, bấm đúng hình thì hình bay lên):
     👏 Reactions · ☁️ Up and away · 📹 Video call

   Trang dùng:  WordGames.list(young) → [[mã, emoji, tên]]
                WordGames.start(mã, hộp, ctx) · WordGames.stop()
   ctx = { words:[[hình, từ], …], sentences:[câu, …] (cho Metro), young, speak(text,{queue,onend}), icon(hình),
           esc, viT(chữ Việt) (có thể bỏ), shuffle, KID, SPK (svg loa), chime(đúng?) (có thể bỏ), onEnd(stars) (có thể bỏ) }
   Dùng ở: lop-4/units-lop-4.html, lop-1/giao-an-lop-1.html (assets/speaking.js), mau-giao/giai-doan-1…4.html (assets/preschool.js). */
(function () {
  "use strict";
  var OLD = [["race", "🏎️", "Word race"], ["fish", "🎣", "Go fishing"], ["metro", "🚇", "Metro"], ["guard", "💂", "Royal guard"]];
  var YOUNG = [["race", "🏎️", "Word race"], ["fish", "🎣", "Go fishing"], ["train", "🚂", "Choo-choo"], ["guard", "💂", "Royal guard"]];
  var S = null, CTX = null, timers = [];
  function later(f, ms) { var t = setTimeout(f, ms); timers.push(t); return t; }
  function stop() { timers.forEach(function (t) { clearTimeout(t); clearInterval(t); }); timers = []; S = null; }

  var css = document.createElement("style");
  css.textContent =
    ":root{--lg-ok:var(--ok,#2e7d32);--lg-okb:var(--ok-soft,#e3f4e4);--lg-bad:var(--bad,#c62828);--lg-badb:var(--bad-soft,#fde7e7);--lg-line:var(--line,#d9d4c7);--lg-acc:var(--accent,#2b7a5f);--lg-bg:var(--surface,#fff);--lg-ink:var(--ink,#1d1d1d)}" +
    ".lg-top{display:flex;justify-content:space-between;font-weight:700;color:var(--muted,#777)}" +
    ".lg-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 12px;text-align:center;margin:6px 0 12px}.lg-head .muted{flex-basis:100%}" +
    ".lg-pic{font-size:4rem;line-height:1}.lg-pic img{height:1em;width:auto}" +
    ".lg-say{width:64px;height:64px;border-radius:50%;border:3px solid var(--lg-line);background:var(--lg-bg);color:var(--lg-acc);display:grid;place-items:center;cursor:pointer;padding:0}.lg-say svg{width:30px;height:30px}.lg-say.sm{width:44px;height:44px}.lg-say.sm svg{width:22px;height:22px}" +
    ".lg-opts{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:620px;margin:0 auto}" +
    ".lg-opts.pics{grid-template-columns:repeat(4,1fr);max-width:560px}" +
    ".lg-opt{font:inherit;font-size:1.2rem;font-weight:800;padding:14px;border:3px solid var(--lg-line);background:var(--lg-bg);color:var(--lg-ink);border-radius:18px;cursor:pointer}" +
    ".lg-opts.pics .lg-opt{aspect-ratio:1;font-size:3rem;display:grid;place-items:center;padding:0}.lg-opt img{height:1em;width:auto}" +
    ".lg-opt:hover{border-color:var(--lg-acc)}.lg-opt.right{border-color:var(--lg-ok);background:var(--lg-okb)}.lg-opt.wrong{border-color:var(--lg-bad);background:var(--lg-badb);opacity:.6}" +
    "@media (max-width:560px){.lg-opts{grid-template-columns:1fr;max-width:320px}.lg-opts.pics{grid-template-columns:repeat(2,1fr);max-width:320px}}" +
    ".lg-done{text-align:center;display:flex;flex-direction:column;gap:10px;align-items:center;padding:20px 0}" +
    /* đua xe */
    ".lg-track{background:#55606e;border-radius:16px;padding:8px 10px;margin:8px 0 14px;display:flex;flex-direction:column;gap:6px}" +
    ".lg-lane{position:relative;height:48px;border-bottom:3px dashed rgba(255,255,255,.55)}.lg-lane:last-child{border-bottom:0}" +
    ".lg-car{position:absolute;top:2px;font-size:2.3rem;line-height:1;transition:left .6s ease}.lg-car span{display:inline-block;transform:scaleX(-1)}" +
    ".lg-finish{position:absolute;right:0;top:4px;font-size:2rem}" +
    /* câu cá */
    ".lg-pond{position:relative;height:300px;border-radius:18px;background:linear-gradient(#bfe8ff,#4fa9e0);overflow:hidden;margin:8px 0 12px}" +
    ".lg-fish{position:absolute;left:0;display:flex;flex-direction:column;align-items:center;background:none;border:0;padding:4px;cursor:pointer;font:inherit;color:#123;width:130px;animation:lgSwim var(--d) ease-in-out var(--dl) infinite alternate}" +
    ".lg-fish.pic{flex-direction:row;gap:2px}" +
    ".lg-fish .fe{font-size:2.6rem;line-height:1;animation:lgTurn calc(var(--d)*2) step-end var(--dl) infinite}" +
    ".lg-fish .fw{background:rgba(255,255,255,.92);border-radius:999px;padding:2px 10px;font-weight:800;font-size:1rem;white-space:nowrap;border:2px solid transparent}" +
    ".lg-fish.pic .fw{font-size:2rem;line-height:1;padding:6px;border-radius:50%}.lg-fish .fw img{height:1em;width:auto}" +
    ".lg-fish:hover .fw,.lg-fish:focus-visible .fw{border-color:var(--lg-acc)}" +
    ".lg-fish.wrong .fw{border-color:var(--lg-bad);background:var(--lg-badb)}.lg-fish.wrong{animation-play-state:paused}" +
    ".lg-fish.caught{animation:none;transition:top .9s ease-in}.lg-fish.caught .fw{border-color:var(--lg-ok);background:var(--lg-okb)}" +
    "@keyframes lgSwim{from{left:0}to{left:calc(100% - 130px)}}@keyframes lgTurn{0%{transform:scaleX(-1)}50%{transform:scaleX(1)}}" +
    ".lg-catch{text-align:center;font-size:1.6rem;min-height:2rem;letter-spacing:2px}" +
    /* tàu điện ngầm */
    ".lg-line{position:relative;display:flex;justify-content:space-between;align-items:center;margin:44px 8px 6px;height:34px}" +
    ".lg-line::before{content:'';position:absolute;left:0;right:0;top:50%;height:6px;margin-top:-3px;background:var(--lg-line);border-radius:3px}" +
    ".lg-st{position:relative;width:18px;height:18px;border-radius:50%;background:var(--lg-bg);border:4px solid var(--lg-line);z-index:1}.lg-st.on{border-color:var(--lg-acc);background:var(--lg-acc)}" +
    ".lg-train{position:absolute;top:-30px;font-size:2rem;line-height:1;transition:left .5s ease;z-index:2;transform:translateX(-50%)}" +
    ".lg-sent{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;min-height:2.6rem;margin:14px 0;font-size:1.25rem;font-weight:800}" +
    ".lg-slot{min-width:3.2em;border-bottom:3px solid var(--lg-line);text-align:center;padding:0 4px}.lg-slot.on{border-color:var(--lg-acc);color:var(--lg-acc)}" +
    ".lg-tiles{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;max-width:620px;margin:0 auto}" +
    ".lg-tile{font:inherit;font-size:1.15rem;font-weight:800;padding:10px 14px;border-radius:14px;border:3px solid var(--lg-line);background:var(--lg-bg);color:var(--lg-ink);cursor:pointer}" +
    ".lg-tile:hover{border-color:var(--lg-acc)}.lg-tile.wrong,.lg-opt.shake{animation:lgShake .35s}.lg-tile.wrong{border-color:var(--lg-bad);background:var(--lg-badb)}.lg-tile.used{visibility:hidden}" +
    "@keyframes lgShake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}" +
    /* tàu hỏa Mầm non */
    ".lg-choo{display:flex;align-items:flex-end;justify-content:center;gap:4px;margin:10px 0 16px;min-height:72px}" +
    ".lg-choo .eng{font-size:3.4rem;line-height:1;display:inline-block}" +
    ".lg-car2{width:64px;height:56px;border-radius:10px 10px 6px 6px;border:4px solid #c0392b;background:#fff4e0;display:grid;place-items:center;font-size:2rem;position:relative}" +
    ".lg-car2::after{content:'';position:absolute;bottom:-12px;left:8px;right:8px;height:12px;background:radial-gradient(circle at 8px 6px,#333 5px,transparent 6px) left/24px 12px repeat-x}" +
    ".lg-car2.on{background:#ffe7b0}.lg-car2 img{height:1em;width:auto}" +
    /* lính gác */
    ".lg-gate{display:flex;align-items:flex-end;justify-content:center;gap:10px;font-size:2.6rem;line-height:1;margin:6px 0}" +
    ".lg-gate .in{font-size:1.4rem;letter-spacing:1px;min-width:4em;text-align:left}" +
    ".lg-bub{background:var(--gold-soft,#fff3cf);border-radius:14px;padding:6px 12px;font-weight:800;font-size:1.05rem;align-self:center}" +
    ".lg-card{display:inline-grid;place-items:center;width:120px;height:120px;border-radius:18px;background:var(--lg-bg);border:4px solid var(--lg-line);font-size:4rem}.lg-card img{height:1em;width:auto}" +
    ".lg-yn{display:flex;justify-content:center;gap:18px}.lg-yn .lg-opt{font-size:3rem;width:120px;padding:10px}" +
    /* ◀ câu trước · Next ▶ câu sau (dưới mỗi trò) */
    ".lg-nav{display:flex;justify-content:center;gap:12px;margin-top:16px}" +
    ".lg-navb{font:inherit;font-weight:800;font-size:1.05rem;padding:10px 22px;border-radius:999px;border:3px solid var(--lg-line);background:var(--lg-bg);color:var(--lg-ink);cursor:pointer}" +
    ".lg-navb.go{background:var(--lg-acc);border-color:var(--lg-acc);color:#fff}.lg-navb:disabled{opacity:.4;cursor:default}" +
    "@media (prefers-reduced-motion:reduce){.lg-fish,.lg-fish .fe{animation:none}.lg-car,.lg-train{transition:none}.lg-tile.wrong,.lg-opt.shake{animation:none}}";
  document.head.appendChild(css);

  /* ---------- dùng chung ---------- */
  var vi = function (c, t) { return c.viT ? c.viT(t) : ""; };
  /* ◀ câu trước · Next ▶ câu sau (cô dặn 2026-12-09). Câu bỏ qua không tính sai: điểm tính theo các câu đã trả lời (S.ans). */
  function navAdd() {
    if (!S || S.over || !CTX || !CTX.box || CTX.box.querySelector(".lg-nav")) return;
    CTX.box.insertAdjacentHTML("beforeend", '<div class="lg-nav"><button class="lg-navb" type="button" data-lg="prev"' + (S.i ? "" : " disabled") +
      ' aria-label="Back">◀</button><button class="lg-navb go" type="button" data-lg="next">Next ▶</button></div>');
  }
  function mark() { S.ans[S.i] = S.tries === 0; S.ok = 0; for (var k in S.ans) if (S.ans[k]) S.ok++; }
  function answered() { var r = []; for (var k = 0; k < S.n; k++) if (k in S.ans) r.push(S.ans[k]); return r; }
  /* sang câu khác: S mới (chép S cũ) để các hẹn giờ của câu đang dở tự bỏ */
  function jump(c, d) {
    if (S.i + d < 0) return;
    var o = {}, k; for (k in S) o[k] = S[k]; S = o; S.lock = false; S.i += d;
    if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) {}
    QF[S.kind](c);
  }
  function top() { later(navAdd, 0); return '<div class="lg-top"><span>' + (S.i + 1) + " / " + S.n + "</span><span>" + (S.ok ? "⭐".repeat(S.ok) : "") + "</span></div>"; }
  function say(c, big) { return '<button class="lg-say' + (big ? "" : " sm") + '" type="button" data-lg="hear" aria-label="Listen">' + c.SPK + "</button>"; }
  function good(c) { if (c.chime) c.chime(true); }
  function bad(c) { if (c.chime) c.chime(false); }
  function finish(c, extra, extraVi) {
    var res = answered(), sc = c.KID.score({ ok: S.ok, n: res.length || S.n, res: res });
    S.over = true;
    c.box.innerHTML = '<div class="lg-done">' + (extra ? '<p style="margin:0;font-size:1.3rem;font-weight:800">' + c.esc(extra) + vi(c, extraVi) + "</p>" : "") + sc.html +
      '<button class="btn primary" type="button" data-lg="again">↺ Play again</button></div>';
    c.speak((extra && !c.young ? extra.replace(/^\W+/, "") + " " : "") + sc.say);
    if (c.onEnd) c.onEnd(sc.stars);
  }
  /* từ có hình khác nhau (trò chơi cần hình không trùng) */
  function words(c) {
    var seen = {}, out = [];
    c.words.forEach(function (w) { if (w[1] && !seen[w[0]] && !seen["w:" + w[1]]) { seen[w[0]] = seen["w:" + w[1]] = 1; out.push(w); } });
    return out;
  }
  function distract(c, ans, k) { return c.shuffle(words(c).filter(function (w) { return w[1] !== ans[1] && w[0] !== ans[0]; })).slice(0, k); }
  function pic(c, w) { return '<span aria-hidden="true">' + c.icon(w[0]) + "</span>"; }
  /* đọc lời hướng dẫn (lần đầu) rồi đọc từ của câu hỏi */
  function sayQ(c, text) {
    if (S.intro) { c.speak(S.intro); S.intro = null; c.speak(text, { queue: true }); }
    else later(function () { c.speak(text); }, 250);
  }

  /* ---------- 🏎️ Word race ---------- */
  function race(c) {
    S.qs = c.shuffle(words(c)).slice(0, 8); S.n = S.qs.length; S.me = 0; S.rival = 0; S.won = null;
    S.intro = c.young ? "Listen and tap the picture. Win the race!" : null;
    var iv = setInterval(function () {
      if (!S || S.kind !== "race" || S.over || !document.contains(c.box)) { clearInterval(iv); return; }
      if (!c.box.offsetParent) return; /* bước chơi đang ẩn: xe máy dừng chờ */
      if (S.rival < S.n) { S.rival++; carPos(); if (S.rival >= S.n && S.won === null) S.won = false; }
    }, c.young ? 7000 : 5000);
    timers.push(iv);
    raceQ(c);
  }
  function pct(k) { return "calc(" + (k / S.n) * 100 + "% * .86)"; }
  function carPos() {
    var a = document.querySelector(".lg-car.me"), b = document.querySelector(".lg-car.rv");
    if (a) a.style.left = pct(S.me); if (b) b.style.left = pct(S.rival);
  }
  function raceQ(c) {
    if (S.i >= S.n) {
      var win = S.won !== false;
      return finish(c, win ? "🏆 You win the race!" : "🚙 The blue car won this time.", win ? "Con thắng cuộc đua!" : "Lần này xe xanh về trước rồi.");
    }
    var q = S.qs[S.i]; S.tries = 0;
    var opts = c.shuffle([q].concat(distract(c, q, c.young ? 3 : 2)));
    var track = '<div class="lg-track" aria-hidden="true"><div class="lg-lane"><span class="lg-car me" style="left:' + pct(S.me) + '"><span>🏎️</span></span><span class="lg-finish">🏁</span></div>' +
      '<div class="lg-lane"><span class="lg-car rv" style="left:' + pct(S.rival) + '"><span>🚙</span></span><span class="lg-finish">🏁</span></div></div>';
    if (c.young) {
      c.box.innerHTML = top() + track + '<div class="lg-head">' + say(c, true) + "</div>" +
        '<div class="lg-opts pics">' + opts.map(function (w, k) { return '<button class="lg-opt" type="button" data-lg="race" data-w="' + c.esc(w[1]) + '" aria-label="picture ' + (k + 1) + '">' + pic(c, w) + "</button>"; }).join("") + "</div>";
      sayQ(c, q[1]);
    } else {
      c.box.innerHTML = top() + track +
        '<div class="lg-head"><span class="lg-pic" aria-hidden="true">' + c.icon(q[0]) + '</span><span class="muted">What is it? Tap fast to win the race!' + vi(c, "Đây là gì? Bấm nhanh để thắng cuộc đua!") + "</span></div>" +
        '<div class="lg-opts">' + opts.map(function (w) { return '<button class="lg-opt" type="button" data-lg="race" data-w="' + c.esc(w[1]) + '">' + c.esc(w[1]) + "</button>"; }).join("") + "</div>";
    }
  }
  function racePick(c, b) {
    var q = S.qs[S.i];
    if (b.getAttribute("data-w") !== q[1]) { if (!b.classList.contains("wrong")) S.tries++; b.classList.add("wrong"); b.disabled = true; bad(c); return; }
    b.classList.add("right"); [].forEach.call(c.box.querySelectorAll(".lg-opt"), function (x) { x.disabled = true; });
    mark();
    S.me++; if (S.me >= S.n && S.won === null) S.won = true; carPos(); good(c);
    c.speak(q[1]); var mine = S; later(function () { if (S === mine) { S.i++; raceQ(c); } }, 1300);
  }

  /* ---------- 🎣 Go fishing ---------- */
  var FISH = ["🐟", "🐡", "🐟", "🐡"];
  function fish(c) {
    S.qs = c.shuffle(words(c)).slice(0, 6); S.n = S.qs.length; S.bag = "";
    S.intro = c.young ? "Listen and catch the fish!" : null; fishQ(c);
  }
  function fishQ(c) {
    if (S.i >= S.n) return finish(c, "🎣 You caught " + S.ok + " fish!", "Con câu được " + S.ok + " con cá!");
    var q = S.qs[S.i]; S.tries = 0;
    var opts = c.shuffle([q].concat(distract(c, q, 3)));
    c.box.innerHTML = top() +
      '<div class="lg-head">' + say(c, true) + (c.young ? "" : '<span class="muted">Tap 🔊, listen and catch the right fish!' + vi(c, "Bấm 🔊 nghe từ, rồi câu đúng con cá mang từ đó") + "</span>") + "</div>" +
      '<div class="lg-pond">' + opts.map(function (w, k) {
        var d = 7 + Math.random() * 5, dl = -Math.random() * d;
        return '<button class="lg-fish' + (c.young ? " pic" : "") + '" type="button" data-lg="fish" data-fe="' + FISH[k % 4] + '" data-w="' + c.esc(w[1]) + '"' + (c.young ? ' aria-label="fish ' + (k + 1) + '"' : "") +
          ' style="top:' + (14 + k * 68) + "px;--d:" + d.toFixed(1) + "s;--dl:" + dl.toFixed(1) + 's"><span class="fe" aria-hidden="true">' + FISH[k % 4] + '</span><span class="fw">' + (c.young ? pic(c, w) : c.esc(w[1])) + "</span></button>";
      }).join("") + "</div>" +
      '<div class="lg-catch" aria-hidden="true">' + S.bag + "</div>";
    if (c.young) sayQ(c, q[1]);
  }
  function fishPick(c, b) {
    var q = S.qs[S.i];
    if (b.classList.contains("caught") || S.lock) return;
    if (b.getAttribute("data-w") !== q[1]) { if (!b.classList.contains("wrong")) S.tries++; b.classList.add("wrong"); bad(c); c.speak(c.young ? q[1] : "Not this one!"); return; }
    S.lock = true;
    var r = b.getBoundingClientRect(), p = b.parentNode.getBoundingClientRect();
    b.style.left = (r.left - p.left) + "px"; b.style.top = (r.top - p.top) + "px";
    b.classList.add("caught"); void b.offsetWidth; b.style.top = "-90px";
    mark();
    S.bag += b.getAttribute("data-fe"); good(c);
    c.speak("Yes! " + q[1]); var mine = S;
    later(function () { if (S === mine) { S.lock = false; S.i++; fishQ(c); } }, 1500);
  }

  /* ---------- 🚇 Metro (bé đọc được chữ) ---------- */
  /* c.maxWords (vd. 5 cho Lớp 1 Unit 1–4): tách thêm theo dấu . ! ? và chỉ giữ câu ngắn; không đủ 2 câu thì dùng câu thường */
  function sentences(c, max) {
    var out = [], lim = max || c.maxWords || 9;
    (c.sentences || []).forEach(function (p) {
      String(p).replace(/<[^>]+>/g, "").split(/\s+[–\/]\s+/).forEach(function (part) {
        ((max || c.maxWords) ? (part.match(/[^.!?]+[.!?]*/g) || []) : [part]).forEach(function (s) {
          s = s.trim(); var n = s.split(/\s+/).length;
          if (n >= 3 && n <= lim && out.indexOf(s) < 0 && !/_{2,}|…|\{/.test(s)) out.push(s);
        });
      });
    });
    if (c.maxWords && !max && out.length < 2) { var keep = c.maxWords; c.maxWords = 0; out = sentences(c); c.maxWords = keep; }
    return out;
  }
  function metro(c) { S.qs = c.shuffle(sentences(c)).slice(0, 5); S.n = S.qs.length; metroQ(c); }
  function metroQ(c) {
    if (S.i >= S.n) return finish(c, "🚇 All stations done!", "Tàu đã chạy hết các ga!");
    S.words = S.qs[S.i].split(/\s+/); S.pos = 0; S.tries = 0;
    var tiles = c.shuffle(S.words.slice());
    c.box.innerHTML = top() +
      '<div class="lg-head">' + say(c) + '<span class="muted">Tap the words in order. Drive the train to the last station!' + vi(c, "Bấm các chữ theo đúng thứ tự để tàu chạy tới ga cuối") + "</span></div>" +
      '<div class="lg-line" aria-hidden="true">' + S.words.map(function () { return '<span class="lg-st"></span>'; }).join("") + '<span class="lg-st"></span><span class="lg-train">🚇</span></div>' +
      '<div class="lg-sent">' + S.words.map(function () { return '<span class="lg-slot">&nbsp;</span>'; }).join("") + "</div>" +
      '<div class="lg-tiles">' + tiles.map(function (t) { return '<button class="lg-tile" type="button" data-lg="tile" data-w="' + c.esc(t) + '">' + c.esc(t) + "</button>"; }).join("") + "</div>";
    station();
  }
  function station() {
    var line = document.querySelector(".lg-line"); if (!line || !S || !S.words) return;
    var st = line.querySelectorAll(".lg-st"), t = line.querySelector(".lg-train"), cur = st[S.pos];
    [].forEach.call(st, function (s, k) { s.classList.toggle("on", k <= S.pos); });
    if (cur && t) t.style.left = (cur.offsetLeft + cur.offsetWidth / 2) + "px";
  }
  function tilePick(c, b) {
    if (b.classList.contains("used") || S.pos >= S.words.length) return;
    if (b.getAttribute("data-w") !== S.words[S.pos]) { S.tries++; b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong"); bad(c); return; }
    b.classList.remove("wrong"); b.classList.add("used");
    var slot = c.box.querySelectorAll(".lg-slot")[S.pos]; slot.textContent = S.words[S.pos]; slot.classList.add("on");
    S.pos++; station();
    if (S.pos >= S.words.length) {
      mark(); good(c);
      var mine = S, done = false, go = function () { if (!done && S === mine) { done = true; S.i++; metroQ(c); } };
      c.speak(S.qs[S.i], { onend: function () { later(go, 600); } }); later(go, 2500 + S.words.length * 500);
    }
  }

  /* ---------- 🚂 Choo-choo (Mầm non): nghe 2–3 từ, bấm hình đúng thứ tự ---------- */
  function train(c) {
    var ws = words(c); S.n = Math.min(5, Math.max(1, ws.length - 1)); S.qs = [];
    for (var r = 0; r < S.n; r++) S.qs.push(c.shuffle(ws).slice(0, r < 3 || ws.length < 5 ? 2 : 3));
    S.intro = "Listen. Tap the pictures in order!"; trainQ(c);
  }
  function seqText(seq) { return seq.map(function (w) { return w[1]; }).join(". ") + "."; }
  function trainQ(c) {
    if (S.i >= S.n) return finish(c, "🚂 Choo-choo!", "Tàu chạy rồi!");
    var seq = S.qs[S.i]; S.pos = 0; S.tries = 0;
    var opts = c.shuffle(seq.concat(c.shuffle(words(c).filter(function (w) { return seq.indexOf(w) < 0; })).slice(0, 4 - seq.length)));
    c.box.innerHTML = top() + '<div class="lg-head">' + say(c, true) + "</div>" +
      '<div class="lg-choo" aria-hidden="true"><span class="eng">🚂</span>' + seq.map(function () { return '<span class="lg-car2"></span>'; }).join("") + "</div>" +
      '<div class="lg-opts pics">' + opts.map(function (w, k) { return '<button class="lg-opt" type="button" data-lg="car" data-w="' + c.esc(w[1]) + '" aria-label="picture ' + (k + 1) + '">' + pic(c, w) + "</button>"; }).join("") + "</div>";
    sayQ(c, seqText(seq));
  }
  function carPick(c, b) {
    var seq = S.qs[S.i]; if (S.pos >= seq.length || S.lock) return;
    var w = seq[S.pos];
    if (b.getAttribute("data-w") !== w[1]) { S.tries++; b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); bad(c); c.speak(seqText(seq)); return; }
    var car = c.box.querySelectorAll(".lg-car2")[S.pos]; car.innerHTML = c.icon(w[0]); car.classList.add("on");
    c.speak(w[1]); S.pos++;
    if (S.pos >= seq.length) {
      mark(); good(c); S.lock = true;
      var mine = S; later(function () { if (S === mine) { S.lock = false; S.i++; trainQ(c); } }, 1600);
    }
  }

  /* ---------- 💂 Royal guard ---------- */
  var VOW = "aeiou";
  function misspell(word) {
    var toks = word.split(/(\s+)/), best = -1;
    toks.forEach(function (t, k) { if (/^[A-Za-z']{3,}$/.test(t) && (best < 0 || t.length > toks[best].length)) best = k; });
    if (best < 0) return [];
    var w = toks[best], out = [], i;
    for (i = 1; i < w.length - 1; i++) if (w[i] !== w[i + 1] && /[a-z]/.test(w[i]) && /[a-z]/.test(w[i + 1])) out.push(w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2));
    for (i = 1; i < w.length; i++) if (w[i] !== w[i - 1]) out.push(w.slice(0, i) + w.slice(i + 1));
    for (i = 1; i < w.length; i++) if (/[bcdfglmnprst]/.test(w[i]) && w[i] !== w[i - 1] && w[i] !== w[i + 1]) out.push(w.slice(0, i) + w[i] + w.slice(i));
    for (i = 0; i < w.length; i++) { var v = VOW.indexOf(w[i]); if (v >= 0) out.push(w.slice(0, i) + VOW[(v + 1 + Math.floor(Math.random() * 4)) % 5] + w.slice(i + 1)); }
    return out.map(function (x) { var t = toks.slice(); t[best] = x; return t.join(""); })
      .filter(function (x, k, a) { return x.toLowerCase() !== word.toLowerCase() && a.indexOf(x) === k; });
  }
  function guard(c) {
    if (c.young) {
      var ws = c.shuffle(words(c)).slice(0, 8);
      /* một nửa số lượt máy đọc đúng tên hình, nửa kia đọc tên hình khác */
      var yes = c.shuffle(ws.map(function (_, k) { return k < Math.ceil(ws.length / 2); }));
      S.qs = ws.map(function (w, k) { return { w: w, say: yes[k] ? w : (distract(c, w, 1)[0] || w) }; });
      S.intro = "Listen and look. Is it the same? Yes or no?";
    } else S.qs = c.shuffle(words(c).filter(function (w) { return misspell(w[1]).length >= 2; })).slice(0, 8);
    S.n = S.qs.length; S.pass = 0; guardQ(c);
  }
  function gate() { return '<div class="lg-gate" aria-hidden="true"><span>💂</span><span>🏰</span><span class="in">' + "🚶".repeat(S.pass) + "</span></div>"; }
  function guardQ(c) {
    if (S.i >= S.n) return finish(c, "💂 Everyone is inside the castle!", "Mọi người đã vào lâu đài!");
    var q = S.qs[S.i]; S.tries = 0;
    if (c.young) {
      c.box.innerHTML = top() + gate() +
        '<div class="lg-head"><span aria-hidden="true" style="font-size:3rem">🧒</span><span class="lg-card" aria-hidden="true">' + c.icon(q.w[0]) + "</span>" + say(c) + "</div>" +
        '<div class="lg-yn"><button class="lg-opt" type="button" data-lg="yn" data-v="1" aria-label="Yes">👍</button><button class="lg-opt" type="button" data-lg="yn" data-v="0" aria-label="No">👎</button></div>';
      sayQ(c, q.say[1] + "?");
      return;
    }
    var opts = c.shuffle([q[1]].concat(c.shuffle(misspell(q[1])).slice(0, 2)));
    c.box.innerHTML = top() +
      '<div class="lg-gate" aria-hidden="true"><span>🧒</span><span class="lg-bub">Halt! What&#39;s the password?</span><span>💂</span><span>🏰</span><span class="in">' + "🚶".repeat(S.pass) + "</span></div>" +
      '<div class="lg-head"><span class="lg-pic" aria-hidden="true">' + c.icon(q[0]) + "</span>" + say(c) + '<span class="muted">The password is the word for this picture. Pick the right spelling!' + vi(c, "Mật khẩu là từ của hình này. Chọn cách viết đúng chính tả!") + "</span></div>" +
      '<div class="lg-opts">' + opts.map(function (w) { return '<button class="lg-opt" type="button" data-lg="pass" data-w="' + c.esc(w) + '">' + c.esc(w) + "</button>"; }).join("") + "</div>";
  }
  function passed(c, b, text) {
    b.classList.add("right"); [].forEach.call(c.box.querySelectorAll(".lg-opt"), function (x) { x.disabled = true; });
    mark(); S.pass++; good(c);
    var inn = c.box.querySelector(".lg-gate .in"); if (inn) inn.textContent = "🚶".repeat(S.pass);
    var mine = S, done = false, go = function () { if (!done && S === mine) { done = true; S.i++; guardQ(c); } };
    c.speak(text, { onend: function () { later(go, 400); } }); later(go, 3500);
  }
  function passPick(c, b) {
    var q = S.qs[S.i];
    if (b.getAttribute("data-w") !== q[1]) { if (!b.classList.contains("wrong")) S.tries++; b.classList.add("wrong"); b.disabled = true; bad(c); c.speak("Wrong password! Try again."); return; }
    passed(c, b, q[1] + ". You may pass!");
  }
  function ynPick(c, b) {
    var q = S.qs[S.i], same = q.say === q.w, ok = (b.getAttribute("data-v") === "1") === same;
    if (!ok) { if (!b.classList.contains("wrong")) S.tries++; b.classList.add("wrong"); b.disabled = true; bad(c); c.speak(q.say[1] + "?"); return; }
    passed(c, b, same ? "Yes! " + q.w[1] + "!" : "No! " + q.w[1] + "!");
  }

  /* ---------- Trò "biểu tượng bay lên" (giống thả cảm xúc khi gọi video, cô dặn 2026-12-10) ----------
     Máy đọc một từ, bé bấm đúng hình thì hình đó bay lên thành chùm (lắc lư, mờ dần). Chỉ nghe và hình, không có chữ.
     👏 Reactions   : thanh biểu tượng tròn ở dưới màn hình gọi video, bấm đúng thì hình bay lên.
     ☁️ Up and away : hình trong bong bóng bay dần lên, bé bấm đúng bong bóng có hình vừa nghe.
     📹 Video call  : 4 ô bạn trong cuộc gọi, mỗi bạn cầm một hình; bấm đúng thì ô sáng viền, bạn giơ tay, hình bay lên. */
  var css2 = document.createElement("style");
  css2.textContent =
    ".lg-fly{position:fixed;z-index:9999;pointer-events:none;font-size:2.6rem;line-height:1;margin:-.5em 0 0 -.5em;opacity:0;animation:lgFly var(--t,2.6s) ease-out var(--dl,0s) forwards}" +
    ".lg-fly>i{display:inline-block;font-style:normal;animation:lgSway .9s ease-in-out var(--dl,0s) infinite alternate}.lg-fly img{height:1em;width:auto}.lg-fly .ball{width:1em;height:1em}" +
    "@keyframes lgFly{0%{opacity:0;transform:translate(0,0) scale(.5)}10%{opacity:1;transform:translate(0,-6vh) scale(1.15)}75%{opacity:1}100%{opacity:0;transform:translate(var(--dx,0),var(--up,-62vh)) scale(.9)}}" +
    "@keyframes lgSway{from{transform:translateX(-12px) rotate(-8deg)}to{transform:translateX(12px) rotate(8deg)}}" +
    /* 👏 Reactions */
    ".lg-meet{position:relative;max-width:620px;margin:0 auto;border-radius:22px;background:#202124;padding:14px 14px 12px;color:#fff}" +
    ".lg-scr{position:relative;height:200px;border-radius:16px;background:linear-gradient(160deg,#3c4043,#2a2c2f);display:grid;place-items:center;overflow:hidden}" +
    ".lg-scr .me{font-size:5.5rem;line-height:1;animation:lgNod 2.4s ease-in-out infinite}" +
    ".lg-scr .lg-say{position:absolute;right:12px;top:12px}" +
    "@keyframes lgNod{50%{transform:translateY(-6px) rotate(-3deg)}}" +
    ".lg-bar{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:12px auto 0;padding:8px 12px;border-radius:999px;background:#3c4043;width:max-content;max-width:100%}" +
    ".lg-rx{width:68px;height:68px;border-radius:50%;border:0;background:#4a4e52;font-size:2.3rem;line-height:1;display:grid;place-items:center;cursor:pointer;padding:0;transition:transform .15s,background .15s}" +
    ".lg-rx:hover,.lg-rx:focus-visible{background:#5f6368;transform:translateY(-4px) scale(1.08)}.lg-rx img{height:1em;width:auto}.lg-rx .ball{width:1em;height:1em}" +
    ".lg-rx.right{background:#1e8e3e}.lg-rx.wrong{background:#a50e0e;opacity:.55}" +
    /* ☁️ Up and away */
    ".lg-sky{position:relative;height:340px;border-radius:18px;overflow:hidden;background:linear-gradient(#8fd3ff,#d9f2ff 70%,#fff6dc);margin:8px 0 12px}" +
    ".lg-bub2{position:absolute;bottom:-100px;width:92px;height:92px;margin-left:-46px;border-radius:50%;border:3px solid rgba(255,255,255,.95);background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.95),rgba(255,255,255,.35) 30%,rgba(160,215,255,.35) 70%,rgba(255,255,255,.6));box-shadow:0 4px 12px rgba(0,60,120,.18);font-size:2.6rem;line-height:1;display:grid;place-items:center;cursor:pointer;padding:0;animation:lgRise var(--t,7s) linear forwards}" +
    ".lg-bub2>i{font-style:normal;display:inline-block;animation:lgSway 1.3s ease-in-out infinite alternate}.lg-bub2 img{height:1em;width:auto}.lg-bub2 .ball{width:1em;height:1em}" +
    ".lg-bub2.wrong{animation-play-state:paused;border-color:var(--lg-bad)}" +
    "@keyframes lgRise{to{transform:translateY(calc(-340px - 200px))}}@keyframes lgPop{to{transform:scale(1.6);opacity:0}}" +
    /* 📹 Video call */
    ".lg-call{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;max-width:min(560px,max(300px,calc((100vh - 330px) * 1.25)));margin:0 auto;padding:10px;border-radius:22px;background:#202124}" +
    ".lg-tile2{position:relative;aspect-ratio:4/3;border-radius:14px;border:4px solid transparent;cursor:pointer;padding:0;display:grid;place-items:center;font-size:3.6rem;line-height:1;transition:border-color .2s,transform .15s}" +
    ".lg-tile2:hover,.lg-tile2:focus-visible{transform:scale(1.03)}.lg-tile2 img{height:1em;width:auto}.lg-tile2 .ball{width:1em;height:1em}" +
    ".lg-tile2 .fr{position:absolute;left:8px;bottom:6px;font-size:1.6rem;background:rgba(0,0,0,.35);border-radius:999px;padding:2px 6px}" +
    ".lg-tile2 .mic{position:absolute;right:8px;top:6px;font-size:1.1rem;background:rgba(0,0,0,.35);border-radius:50%;width:30px;height:30px;display:grid;place-items:center}" +
    ".lg-tile2 .hand{position:absolute;left:8px;top:6px;font-size:1.8rem;animation:lgWave .5s ease-in-out infinite alternate}" +
    ".lg-tile2.talk{border-color:#8ab4f8;box-shadow:0 0 0 4px rgba(138,180,248,.45)}.lg-tile2.wrong{animation:lgShake .35s;filter:grayscale(.6)}" +
    "@keyframes lgWave{from{transform:rotate(-15deg)}to{transform:rotate(15deg)}}" +
    "@media (max-width:560px){.lg-rx{width:56px;height:56px;font-size:1.9rem}.lg-scr{height:150px}.lg-sky{height:300px}.lg-bub2{width:80px;height:80px;margin-left:-40px;font-size:2.2rem}}" +
    "@media (prefers-reduced-motion:reduce){.lg-fly{animation:lgFade 1.2s ease-out var(--dl,0s) forwards}.lg-fly>i,.lg-bub2>i,.lg-scr .me,.lg-tile2 .hand{animation:none}.lg-bub2{animation-duration:14s}@keyframes lgFade{0%,60%{opacity:1}100%{opacity:0}}}";
  document.head.appendChild(css2);
  /* chùm hình bay lên từ phần tử el (như thả cảm xúc) */
  function flyUp(c, el, ic, n) {
    var r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 3;
    for (var k = 0; k < (n || 4); k++) {
      var s = document.createElement("span"); s.className = "lg-fly"; s.setAttribute("aria-hidden", "true");
      s.innerHTML = "<i>" + c.icon(ic) + "</i>";
      s.style.left = (x + (Math.random() - 0.5) * r.width * 0.5) + "px"; s.style.top = y + "px";
      s.style.setProperty("--dx", Math.round((Math.random() - 0.5) * 160) + "px");
      s.style.setProperty("--up", -(45 + Math.random() * 25) + "vh");
      s.style.setProperty("--dl", (k * 0.13).toFixed(2) + "s");
      s.style.setProperty("--t", (2.2 + Math.random() * 0.8).toFixed(2) + "s");
      if (k % 3 === 2) s.style.fontSize = "1.9rem";
      document.body.appendChild(s);
      (function (s) { setTimeout(function () { s.remove(); }, 4200); })(s);
    }
  }
  /* bấm đúng: bay lên, khen, sang câu sau */
  function flyRight(c, b, q, ms) {
    mark(); good(c); S.lock = true; flyUp(c, b, q[0]);
    c.speak("Yes! " + q[1] + "!");
    var mine = S; later(function () { if (S === mine) { S.lock = false; S.i++; QF[S.kind](c); } }, ms || 1900);
  }
  function flyWrong(c, b, q) {
    if (!b.classList.contains("wrong")) S.tries++;
    b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong"); bad(c); c.speak(q[1]);
    if (S.kind === "rise") later(function () { b.classList.remove("wrong"); }, 700); /* bong bóng sai đứng lại một chút rồi bay tiếp */
  }
  function flyEnd(c, emo) { return finish(c, emo + " Yay!", "Giỏi quá!"); }

  /* 👏 Reactions */
  function react(c) { S.qs = c.shuffle(words(c)).slice(0, 8); S.n = S.qs.length; S.intro = "Listen and tap the picture. Watch it fly!"; reactQ(c); }
  function reactQ(c) {
    if (S.i >= S.n) return flyEnd(c, "👏");
    var q = S.qs[S.i]; S.tries = 0;
    var opts = c.shuffle([q].concat(distract(c, q, 4)));
    c.box.innerHTML = top() + '<div class="lg-meet"><div class="lg-scr"><span class="me" aria-hidden="true">🧒</span>' + say(c, true) + "</div>" +
      '<div class="lg-bar">' + opts.map(function (w, k) { return '<button class="lg-rx" type="button" data-lg="fly" data-w="' + c.esc(w[1]) + '" aria-label="picture ' + (k + 1) + '">' + pic(c, w) + "</button>"; }).join("") + "</div></div>";
    sayQ(c, q[1]);
  }

  /* ☁️ Up and away: bong bóng bay lên, bé bấm đúng bong bóng có hình vừa nghe */
  function rise(c) { S.qs = c.shuffle(words(c)).slice(0, 6); S.n = S.qs.length; S.intro = "Listen. Tap the right bubble!"; riseQ(c); }
  function riseQ(c) {
    if (S.i >= S.n) return flyEnd(c, "☁️");
    var q = S.qs[S.i], mine = S; S.tries = 0;
    var pool = [q].concat(distract(c, q, 3)), lane = 0, cnt = 0, LANES = [14, 38, 62, 86];
    c.box.innerHTML = top() + '<div class="lg-head">' + say(c, true) + '</div><div class="lg-sky" aria-label="sky"></div>';
    var sky = c.box.querySelector(".lg-sky");
    function spawn() {
      if (S !== mine || S.lock || !document.contains(sky)) return false;
      if (!sky.offsetParent) return true; /* bước chơi đang ẩn: chờ */
      /* hình đúng ra ít nhất một lần trong mỗi 3 bong bóng */
      var others = pool.slice(1), w = cnt % 3 === 1 || !others.length ? q : others[Math.floor(Math.random() * others.length)]; cnt++;
      lane = (lane + 1 + Math.floor(Math.random() * 3)) % 4;
      var b = document.createElement("button"); b.type = "button"; b.className = "lg-bub2";
      b.setAttribute("data-lg", "fly"); b.setAttribute("data-w", w[1]); b.setAttribute("aria-label", "bubble " + cnt);
      b.style.left = LANES[lane] + "%"; b.style.setProperty("--t", (c.young ? 7.5 : 6) + Math.random() * 1.5 + "s");
      b.innerHTML = "<i>" + pic(c, w) + "</i>";
      b.addEventListener("animationend", function (e) { if (e.animationName === "lgRise") b.remove(); });
      sky.appendChild(b); return true;
    }
    later(function () {
      if (!spawn()) return;
      var iv = setInterval(function () { if (!spawn()) clearInterval(iv); }, c.young ? 1500 : 1200); timers.push(iv);
    }, S.intro ? 1500 : 500);
    sayQ(c, q[1]);
  }
  function risePick(c, b, q) {
    var sky = b.parentNode, r = b.getBoundingClientRect(), p = sky.getBoundingClientRect();
    /* giữ bong bóng đứng lại tại chỗ rồi nổ */
    b.style.animation = "none"; b.style.bottom = (p.bottom - r.bottom) + "px"; void b.offsetWidth; b.style.animation = "lgPop .35s ease-out forwards";
    flyRight(c, b, q, 2000);
    later(function () { [].forEach.call(sky.querySelectorAll(".lg-bub2"), function (x) { x.style.animationPlayState = "paused"; x.style.opacity = ".35"; }); }, 0);
  }

  /* 📹 Video call: 4 bạn, mỗi bạn cầm một hình */
  var FRIENDS = ["🐶", "🐱", "🐰", "🐻", "🐼", "🦊"], TILE_BG = ["#5b8def", "#e8710a", "#12a4af", "#d93a8f", "#7c4dff", "#188038"];
  function call(c) { S.qs = c.shuffle(words(c)).slice(0, 8); S.n = S.qs.length; S.intro = "Listen. Who has it? Tap your friend!"; S.fr = c.shuffle(FRIENDS.slice()).slice(0, 4); callQ(c); }
  function callQ(c) {
    if (S.i >= S.n) return flyEnd(c, "📹");
    var q = S.qs[S.i]; S.tries = 0;
    var opts = c.shuffle([q].concat(distract(c, q, 3))), bg = c.shuffle(TILE_BG.slice());
    c.box.innerHTML = top() + '<div class="lg-head">' + say(c, true) + "</div>" +
      '<div class="lg-call">' + opts.map(function (w, k) {
        return '<button class="lg-tile2" type="button" data-lg="fly" data-w="' + c.esc(w[1]) + '" aria-label="friend ' + (k + 1) + '" style="background:' + bg[k] + '">' + pic(c, w) +
          '<span class="fr" aria-hidden="true">' + S.fr[k % S.fr.length] + '</span><span class="mic" aria-hidden="true">🔇</span></button>';
      }).join("") + "</div>";
    sayQ(c, q[1]);
  }
  function callPick(c, b, q) {
    b.classList.add("talk"); b.insertAdjacentHTML("beforeend", '<span class="hand" aria-hidden="true">✋</span>');
    var m = b.querySelector(".mic"); if (m) m.textContent = "🎤";
    flyRight(c, b, q);
  }
  function flyPick(c, b) {
    var q = S.qs[S.i]; if (!q || S.lock) return;
    if (b.getAttribute("data-w") !== q[1]) return flyWrong(c, b, q);
    if (S.kind === "rise") return risePick(c, b, q);
    if (S.kind === "call") return callPick(c, b, q);
    b.classList.add("right"); flyRight(c, b, q);
  }

  /* ---------- điều phối ---------- */
  var RUN = { race: race, fish: fish, metro: metro, train: train, guard: guard, react: react, rise: rise, call: call };
  var QF = { race: raceQ, fish: fishQ, metro: metroQ, train: trainQ, guard: guardQ, react: reactQ, rise: riseQ, call: callQ };
  /* Trò bay lên: Mầm non và Lớp 1 (Lớp 4 đã lớn, không thêm) */
  var FLY = [["react", "👏", "Reactions"], ["rise", "☁️", "Up and away"], ["call", "📹", "Video call"]];
  function list(young, c) {
    var g = document.documentElement.getAttribute("data-grade");
    return (young ? YOUNG : OLD).concat(young || g === "lop-1" ? FLY : []).filter(function (g) { return g[0] !== "metro" || !c || sentences(c).length >= 2; });
  }
  function start(kind, box, c) {
    stop(); if (!box || !RUN[kind]) return;
    if (!c.words && c.u) { c.words = c.u.w; c.sentences = c.sentences || (c.u.p || []).map(function (p) { return p[0]; }); }
    c.box = box; CTX = c; S = { kind: kind, i: 0, ok: 0, res: [], ans: {}, n: 0 };
    RUN[kind](c);
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-lg]"); if (!b || !S || !CTX || !CTX.box.contains(b)) return;
    var a = b.getAttribute("data-lg"), c = CTX;
    if (a === "again") return start(S.kind, c.box, c);
    if (S.over) return;
    if (a === "prev" || a === "next") return jump(c, a === "next" ? 1 : -1);
    if (a === "hear") {
      var q = S.qs[S.i]; if (!q) return;
      c.speak(typeof q === "string" ? q : q.say ? q.say[1] + "?" : Array.isArray(q[0]) ? seqText(q) : q[1]); return;
    }
    if (a === "race") return racePick(c, b);
    if (a === "fish") return fishPick(c, b);
    if (a === "tile") return tilePick(c, b);
    if (a === "car") return carPick(c, b);
    if (a === "pass") return passPick(c, b);
    if (a === "yn") return ynPick(c, b);
    if (a === "fly") return flyPick(c, b);
  });
  window.addEventListener("resize", function () { if (S && S.kind === "metro") station(); });
  window.WordGames = { list: list, has: function (k) { return !!RUN[k]; }, start: start, stop: stop };
})();
/* Hình to hơn trong trò chơi (cô dặn 2026-12-15, mọi khối — cả trang Lớp 4 không nạp more-games.js) */
(function () {
  var st = document.createElement("style");
  st.textContent =
    ".lg-tile2{font-size:min(6rem,13vw)!important}" +
    ".lg-opts.pics .lg-opt{font-size:min(5rem,12vw)!important}" +
    ".lg-scr{height:240px!important}.lg-scr .me{font-size:7.5rem!important}" +
    ".lg-rx{width:min(96px,17vw)!important;height:min(96px,17vw)!important;font-size:min(3.8rem,10vw)!important}" +
    ".lg-fish{width:200px!important}.lg-fish .fe{font-size:3.8rem!important}.lg-fish .fw{font-size:1.35rem!important}.lg-fish.pic .fw{font-size:3.2rem!important;padding:8px!important}" +
    ".lg-bub2{font-size:3.4rem!important}"
    ".opt .ic:has(svg.pos),.sg-o:has(svg.pos),.lg-opt:has(svg.pos),.sk-opt:has(svg.pos),.kg-opt:has(svg.pos),.lg-tile2:has(svg.pos),.lg-rx:has(svg.pos),.lg-fish .fw:has(svg.pos){font-size:4rem!important}" +
    "";
  document.head.appendChild(st);
})();
