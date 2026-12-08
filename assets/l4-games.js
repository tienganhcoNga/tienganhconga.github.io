/* Trò chơi thêm cho bước 🎮 Play của từng Unit lớp 4 (lop-4/units-lop-4.html).
   Theo khung "🎮 Lười học khô khan → ôn từ bằng game". Trò tự thiết kế, không chép game có sẵn.
   🏎️ Word race   : nhìn hình, chọn từ đúng; xe của bé chạy lên một chặng, đua với xe máy chạy đều.
   🎣 Go fishing  : nghe từ, câu đúng con cá mang từ đó (cá bơi qua lại).
   🚇 Metro       : xếp chữ thành câu theo mẫu câu của Unit; mỗi chữ đúng tàu chạy tới một ga.
   💂 Royal guard : lính gác hỏi mật khẩu = từ đúng chính tả (hai lựa chọn còn lại viết sai).
   Chấm sao bằng KID.score (assets/steps.js). Trang gọi L4Games.start(loại, hộp #game, ctx) và L4Games.stop(). */
(function () {
  "use strict";
  var LIST = [["race", "🏎️", "Word race"], ["fish", "🎣", "Go fishing"], ["metro", "🚇", "Metro"], ["guard", "💂", "Royal guard"]];
  var S = null, timers = [];
  function later(f, ms) { var t = setTimeout(f, ms); timers.push(t); return t; }
  function stop() { timers.forEach(function (t) { clearTimeout(t); clearInterval(t); }); timers = []; S = null; }

  var css = document.createElement("style");
  css.textContent =
    ".lg-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 12px;text-align:center;margin:6px 0 12px}" +
    ".lg-head .muted{flex-basis:100%}" +
    /* đua xe */
    ".lg-track{background:#55606e;border-radius:16px;padding:8px 10px;margin:8px 0 14px;display:flex;flex-direction:column;gap:6px}" +
    ".lg-lane{position:relative;height:48px;border-bottom:3px dashed rgba(255,255,255,.55)}.lg-lane:last-child{border-bottom:0}" +
    ".lg-car{position:absolute;top:2px;font-size:2.3rem;line-height:1;transition:left .6s ease}.lg-car span{display:inline-block;transform:scaleX(-1)}" +
    ".lg-finish{position:absolute;right:0;top:4px;font-size:2rem}" +
    ".lg-tag{position:absolute;left:4px;bottom:-2px;font-size:.7rem;font-weight:800;color:#fff;opacity:.85}" +
    /* câu cá */
    ".lg-pond{position:relative;height:300px;border-radius:18px;background:linear-gradient(#bfe8ff,#4fa9e0);overflow:hidden;margin:8px 0 12px}" +
    ".lg-fish{position:absolute;left:0;display:flex;flex-direction:column;align-items:center;gap:0;background:none;border:0;padding:4px;cursor:pointer;font:inherit;color:#123;width:130px;animation:lgSwim var(--d) ease-in-out var(--dl) infinite alternate}" +
    ".lg-fish .fe{font-size:2.6rem;line-height:1;animation:lgTurn calc(var(--d)*2) step-end var(--dl) infinite}" +
    ".lg-fish .fw{background:rgba(255,255,255,.92);border-radius:999px;padding:2px 10px;font-weight:800;font-size:1rem;white-space:nowrap;border:2px solid transparent}" +
    ".lg-fish:hover .fw,.lg-fish:focus-visible .fw{border-color:var(--accent)}" +
    ".lg-fish.wrong .fw{border-color:var(--bad);background:var(--bad-soft)}.lg-fish.wrong{animation-play-state:paused}" +
    ".lg-fish.caught{animation:none;left:calc(50% - 65px)!important;top:-90px!important;transition:top .9s ease-in}.lg-fish.caught .fw{border-color:var(--ok);background:var(--ok-soft)}" +
    "@keyframes lgSwim{from{left:0}to{left:calc(100% - 130px)}}" +
    "@keyframes lgTurn{0%{transform:scaleX(-1)}50%{transform:scaleX(1)}}" +
    ".lg-catch{text-align:center;font-size:1.6rem;min-height:2rem;letter-spacing:2px}" +
    /* tàu điện ngầm */
    ".lg-line{position:relative;display:flex;justify-content:space-between;align-items:center;margin:44px 8px 6px;height:34px}" +
    ".lg-line::before{content:'';position:absolute;left:0;right:0;top:50%;height:6px;margin-top:-3px;background:var(--line);border-radius:3px}" +
    ".lg-st{position:relative;width:18px;height:18px;border-radius:50%;background:var(--surface);border:4px solid var(--line);z-index:1}.lg-st.on{border-color:var(--accent);background:var(--accent)}" +
    ".lg-train{position:absolute;top:-30px;font-size:2rem;line-height:1;transition:left .5s ease;z-index:2;transform:translateX(-50%)}" +
    ".lg-sent{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;min-height:2.6rem;margin:14px 0;font-size:1.25rem;font-weight:800}" +
    ".lg-slot{min-width:3.2em;border-bottom:3px solid var(--line);text-align:center;padding:0 4px}.lg-slot.on{border-color:var(--accent);color:var(--accent)}" +
    ".lg-tiles{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;max-width:620px;margin:0 auto}" +
    ".lg-tile{font:inherit;font-size:1.15rem;font-weight:800;padding:10px 14px;border-radius:14px;border:3px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer}" +
    ".lg-tile:hover{border-color:var(--accent)}.lg-tile.wrong{border-color:var(--bad);background:var(--bad-soft);animation:lgShake .35s}.lg-tile.used{visibility:hidden}" +
    "@keyframes lgShake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}" +
    /* lính gác */
    ".lg-gate{display:flex;align-items:flex-end;justify-content:center;gap:10px;font-size:2.6rem;line-height:1;margin:6px 0}" +
    ".lg-gate .in{font-size:1.4rem;letter-spacing:1px;min-width:4em;text-align:left}" +
    ".lg-bub{background:var(--gold-soft);border-radius:14px;padding:6px 12px;font-weight:800;font-size:1.05rem;align-self:center}" +
    ".g-opts.txt.lg-3{grid-template-columns:repeat(3,1fr);max-width:620px}@media (max-width:560px){.g-opts.txt.lg-3{grid-template-columns:1fr;max-width:320px}}" +
    "@media (prefers-reduced-motion:reduce){.lg-fish,.lg-fish .fe{animation:none}.lg-car,.lg-train{transition:none}.lg-tile.wrong{animation:none}}";
  document.head.appendChild(css);

  /* ---------- dùng chung ---------- */
  function head(c, html) { return '<div class="lg-head">' + html + "</div>"; }
  function top(c) { return '<div class="g-top"><span>' + (S.i + 1) + " / " + S.n + "</span><span>⭐ " + S.ok + "</span></div>"; }
  function finish(c, extra, extraVi) {
    var sc = c.KID.score({ ok: S.ok, n: S.n, res: S.res });
    c.box.innerHTML = '<div class="done">' + (extra ? '<p style="margin:0;font-size:1.3rem;font-weight:800">' + c.esc(extra) + c.viT(extraVi) + "</p>" : "") + sc.html +
      '<button class="btn primary" type="button" data-lg="again">↺ Play again</button></div>';
    c.speak((extra ? extra + " " : "") + sc.say);
    var mine = S; mine.over = true;
  }
  function wordsOf(c) { return c.u.w.filter(function (w) { return w[1]; }); }
  function distract(c, ans, k) {
    return c.shuffle(wordsOf(c).filter(function (w) { return w[1] !== ans[1] && w[0] !== ans[0]; })).slice(0, k);
  }

  /* ---------- 🏎️ Word race ---------- */
  var RIVAL_MS = 5000;
  function race(c) {
    S.qs = c.shuffle(wordsOf(c)).slice(0, 8); S.n = S.qs.length; S.me = 0; S.rival = 0; S.won = null;
    var iv = setInterval(function () {
      if (!S || S.kind !== "race" || S.over) { clearInterval(iv); return; }
      if (!document.contains(c.box)) { clearInterval(iv); return; }
      if (!c.box.offsetParent) return; /* bước Play đang ẩn: xe máy dừng chờ */
      if (S.rival < S.n) { S.rival++; carPos(); if (S.rival >= S.n && S.won === null) S.won = false; }
    }, RIVAL_MS);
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
    var opts = c.shuffle([q].concat(distract(c, q, 2)));
    c.box.innerHTML = top(c) +
      '<div class="lg-track" aria-hidden="true"><div class="lg-lane"><span class="lg-tag">YOU</span><span class="lg-car me" style="left:' + pct(S.me) + '"><span>🏎️</span></span><span class="lg-finish">🏁</span></div>' +
      '<div class="lg-lane"><span class="lg-car rv" style="left:' + pct(S.rival) + '"><span>🚙</span></span><span class="lg-finish">🏁</span></div></div>' +
      head(c, '<span class="pic-q" aria-hidden="true">' + c.icon(q[0]) + '</span><span class="muted">What is it? Tap fast to win the race!' + c.viT("Đây là gì? Bấm nhanh để thắng cuộc đua!") + "</span>") +
      '<div class="g-opts txt lg-3">' + opts.map(function (w) { return '<button class="g-opt" type="button" data-lg="race" data-w="' + c.esc(w[1]) + '">' + c.esc(w[1]) + "</button>"; }).join("") + "</div>";
  }
  function racePick(c, b) {
    var q = S.qs[S.i];
    if (b.getAttribute("data-w") !== q[1]) { if (!b.classList.contains("wrong")) S.tries++; b.classList.add("wrong"); b.disabled = true; return; }
    b.classList.add("right"); [].forEach.call(c.box.querySelectorAll(".g-opt"), function (x) { x.disabled = true; });
    S.res.push(S.tries === 0); if (S.tries === 0) S.ok++;
    S.me++; if (S.me >= S.n && S.won === null) S.won = true; carPos();
    c.speak(q[1]); var mine = S; later(function () { if (S === mine) { S.i++; raceQ(c); } }, 1100);
  }

  /* ---------- 🎣 Go fishing ---------- */
  var FISH = ["🐟", "🐠", "🐡", "🐟"];
  function fish(c) { S.qs = c.shuffle(wordsOf(c)).slice(0, 6); S.n = S.qs.length; S.bag = ""; fishQ(c); }
  function fishQ(c) {
    if (S.i >= S.n) return finish(c, "🎣 You caught " + S.ok + " fish!", "Con câu được " + S.ok + " con cá!");
    var q = S.qs[S.i]; S.tries = 0;
    var opts = c.shuffle([q].concat(distract(c, q, 3)));
    c.box.innerHTML = top(c) +
      head(c, '<button class="say big-say" type="button" data-lg="hear" aria-label="Listen">' + c.SPK + '</button><span class="muted">Tap 🔊, listen and catch the right fish!' + c.viT("Bấm 🔊 nghe từ, rồi câu đúng con cá mang từ đó") + "</span>") +
      '<div class="lg-pond">' + opts.map(function (w, k) {
        var d = 7 + Math.random() * 5, dl = -Math.random() * d;
        return '<button class="lg-fish" type="button" data-lg="fish" data-fe="' + FISH[k % 4] + '" data-w="' + c.esc(w[1]) + '" style="top:' + (14 + k * 68) + "px;--d:" + d.toFixed(1) + "s;--dl:" + dl.toFixed(1) + 's"><span class="fe" aria-hidden="true">' + FISH[k % 4] + '</span><span class="fw">' + c.esc(w[1]) + "</span></button>";
      }).join("") + "</div>" +
      '<div class="lg-catch" aria-label="My fish">' + S.bag + "</div>";
  }
  function fishPick(c, b) {
    var q = S.qs[S.i];
    if (b.classList.contains("caught") || S.lock) return;
    if (b.getAttribute("data-w") !== q[1]) { if (!b.classList.contains("wrong")) S.tries++; b.classList.add("wrong"); c.speak("Not this one!"); return; }
    S.lock = true;
    var r = b.getBoundingClientRect(), p = b.parentNode.getBoundingClientRect();
    b.style.left = (r.left - p.left) + "px"; b.style.top = (r.top - p.top) + "px";
    b.classList.add("caught"); void b.offsetWidth; b.style.top = "-90px";
    S.res.push(S.tries === 0); if (S.tries === 0) S.ok++;
    S.bag += b.getAttribute("data-fe");
    c.speak("Yes! " + q[1]); var mine = S;
    later(function () { if (S === mine) { S.lock = false; S.i++; fishQ(c); } }, 1400);
  }

  /* ---------- 🚇 Metro ---------- */
  function sentences(c) {
    var out = [];
    c.u.p.forEach(function (p) {
      p[0].split(/\s+[–\/]\s+/).forEach(function (s) {
        s = s.trim(); var n = s.split(/\s+/).length;
        if (n >= 3 && n <= 9 && out.indexOf(s) < 0 && !/_{2,}|…/.test(s)) out.push(s);
      });
    });
    return out;
  }
  function metro(c) { S.qs = c.shuffle(sentences(c)).slice(0, 5); S.n = S.qs.length; metroQ(c); }
  function metroQ(c) {
    if (S.i >= S.n) return finish(c, "🚇 All stations done!", "Tàu đã chạy hết các ga!");
    S.words = S.qs[S.i].split(/\s+/); S.pos = 0; S.tries = 0;
    var tiles = c.shuffle(S.words.map(function (w, k) { return [w, k]; }));
    c.box.innerHTML = top(c) +
      head(c, '<button class="say" type="button" data-lg="hear" aria-label="Listen">' + c.SPK + '</button><span class="muted">Tap the words in order. Drive the train to the last station!' + c.viT("Bấm các chữ theo đúng thứ tự để tàu chạy tới ga cuối") + "</span>") +
      '<div class="lg-line" aria-hidden="true">' + S.words.map(function () { return '<span class="lg-st"></span>'; }).join("") + '<span class="lg-st"></span><span class="lg-train">🚇</span></div>' +
      '<div class="lg-sent">' + S.words.map(function () { return '<span class="lg-slot">&nbsp;</span>'; }).join("") + "</div>" +
      '<div class="lg-tiles">' + tiles.map(function (t) { return '<button class="lg-tile" type="button" data-lg="tile" data-w="' + c.esc(t[0]) + '">' + c.esc(t[0]) + "</button>"; }).join("") + "</div>";
    train();
  }
  function train() {
    var line = document.querySelector(".lg-line"); if (!line) return;
    var st = line.querySelectorAll(".lg-st"), t = line.querySelector(".lg-train"), cur = st[S.pos];
    [].forEach.call(st, function (s, k) { s.classList.toggle("on", k <= S.pos); });
    if (cur && t) t.style.left = (cur.offsetLeft + cur.offsetWidth / 2) + "px";
  }
  function tilePick(c, b) {
    if (b.classList.contains("used") || S.pos >= S.words.length) return;
    if (b.getAttribute("data-w") !== S.words[S.pos]) { S.tries++; b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong"); return; }
    b.classList.remove("wrong"); b.classList.add("used");
    var slot = c.box.querySelectorAll(".lg-slot")[S.pos]; slot.textContent = S.words[S.pos]; slot.classList.add("on");
    S.pos++; train();
    if (S.pos >= S.words.length) {
      S.res.push(S.tries === 0); if (S.tries === 0) S.ok++;
      var mine = S, done = false, go = function () { if (!done && S === mine) { done = true; S.i++; metroQ(c); } };
      c.speak(S.qs[S.i], { onend: function () { later(go, 600); } }); later(go, 2500 + S.words.length * 500);
    }
  }

  /* ---------- 💂 Royal guard ---------- */
  var VOW = "aeiou";
  function misspell(word) {
    var toks = word.split(/(\s+)/), best = -1;
    toks.forEach(function (t, k) { if (/^[A-Za-z']{3,}$/.test(t) && (best < 0 || t.length > toks[best].length)) best = k; });
    if (best < 0) return [];
    var w = toks[best], out = [];
    for (var i = 1; i < w.length - 1; i++) if (w[i] !== w[i + 1] && /[a-z]/.test(w[i]) && /[a-z]/.test(w[i + 1])) out.push(w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2));
    for (i = 1; i < w.length; i++) if (w[i] !== w[i - 1]) out.push(w.slice(0, i) + w.slice(i + 1));
    for (i = 1; i < w.length; i++) if (/[bcdfglmnprst]/.test(w[i]) && w[i] !== w[i - 1] && w[i] !== w[i + 1]) out.push(w.slice(0, i) + w[i] + w.slice(i));
    for (i = 0; i < w.length; i++) { var v = VOW.indexOf(w[i]); if (v >= 0) out.push(w.slice(0, i) + VOW[(v + 1 + Math.floor(Math.random() * 4)) % 5] + w.slice(i + 1)); }
    return out.map(function (x) { var t = toks.slice(); t[best] = x; return t.join(""); })
      .filter(function (x, k, a) { return x.toLowerCase() !== word.toLowerCase() && a.indexOf(x) === k; });
  }
  function guard(c) {
    S.qs = c.shuffle(wordsOf(c).filter(function (w) { return misspell(w[1]).length >= 2; })).slice(0, 8); S.n = S.qs.length; S.pass = 0; guardQ(c);
  }
  function guardQ(c) {
    if (S.i >= S.n) return finish(c, "💂 Everyone is inside the castle!", "Mọi người đã vào lâu đài!");
    var q = S.qs[S.i]; S.tries = 0;
    var opts = c.shuffle([q[1]].concat(c.shuffle(misspell(q[1])).slice(0, 2)));
    c.box.innerHTML = top(c) +
      '<div class="lg-gate" aria-hidden="true"><span>🧒</span><span class="lg-bub">Halt! What&#39;s the password?</span><span>💂</span><span>🏰</span><span class="in">' + "🚶".repeat(S.pass) + "</span></div>" +
      head(c, '<span class="pic-q" aria-hidden="true">' + c.icon(q[0]) + '</span><button class="say" type="button" data-lg="hear" aria-label="Listen">' + c.SPK + '</button><span class="muted">The password is the word for this picture. Pick the right spelling!' + c.viT("Mật khẩu là từ của hình này. Chọn cách viết đúng chính tả!") + "</span>") +
      '<div class="g-opts txt lg-3">' + opts.map(function (w) { return '<button class="g-opt" type="button" data-lg="pass" data-w="' + c.esc(w) + '">' + c.esc(w) + "</button>"; }).join("") + "</div>";
  }
  function passPick(c, b) {
    var q = S.qs[S.i];
    if (b.getAttribute("data-w") !== q[1]) { if (!b.classList.contains("wrong")) S.tries++; b.classList.add("wrong"); b.disabled = true; c.speak("Wrong password! Try again."); return; }
    b.classList.add("right"); [].forEach.call(c.box.querySelectorAll(".g-opt"), function (x) { x.disabled = true; });
    S.res.push(S.tries === 0); if (S.tries === 0) S.ok++; S.pass++;
    var inn = c.box.querySelector(".lg-gate .in"); if (inn) inn.textContent = "🚶".repeat(S.pass);
    var mine = S, done = false, go = function () { if (!done && S === mine) { done = true; S.i++; guardQ(c); } };
    c.speak(q[1] + ". You may pass!", { onend: function () { later(go, 400); } }); later(go, 3500);
  }

  /* ---------- điều phối ---------- */
  var RUN = { race: race, fish: fish, metro: metro, guard: guard }, CTX = null;
  function start(kind, box, c) {
    stop(); if (!box || !RUN[kind]) return;
    c.box = box; CTX = c; S = { kind: kind, i: 0, ok: 0, res: [], n: 0 };
    RUN[kind](c);
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-lg]"); if (!b || !S || !CTX || !CTX.box.contains(b)) return;
    var a = b.getAttribute("data-lg"), c = CTX;
    if (a === "again") return start(S.kind, c.box, c);
    if (S.over) return;
    if (a === "hear") { var q = S.qs[S.i]; if (q) c.speak(typeof q === "string" ? q : q[1]); return; }
    if (a === "race") return racePick(c, b);
    if (a === "fish") return fishPick(c, b);
    if (a === "tile") return tilePick(c, b);
    if (a === "pass") return passPick(c, b);
  });
  window.addEventListener("resize", function () { if (S && S.kind === "metro") train(); });
  window.L4Games = { list: LIST, has: function (k) { return !!RUN[k]; }, start: start, stop: stop };
})();
