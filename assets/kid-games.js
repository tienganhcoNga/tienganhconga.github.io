/* 5 trò chơi thêm cho Mầm non (cô dặn 2026-12-10: "Mầm non đang ít game, làm thêm").
   Bé chưa biết chữ: máy tự đọc, đáp án chỉ có hình, không có chữ. Trò tự thiết kế, không chép game có sẵn.
   Chấm sao bằng KID.score (assets/steps.js).

     🌑 Shadows      : máy đọc một từ, bé bấm đúng cái bóng đen; đúng thì bóng hiện màu.
     🦊 Help Foxy    : cáo con xin "Cat, please!", bé bấm hình, hình bay sang cho cáo, cáo cảm ơn.
     🏠 Hop home     : thỏ đi về nhà, mỗi bước có 2 hòn đá có hình; bấm đúng hình máy đọc thì thỏ nhảy tới.
     🐹 Peekaboo     : hình thò lên từ các cái hang; máy đọc một từ, hình đó thò lên thì bấm ngay.
     🎴 Picture pairs: lật thẻ tìm hai hình giống nhau, lật thẻ nào máy đọc tên thẻ đó (chỉ trang Giai đoạn; Ôn tập nói đã có 🎴 Memory).

   Trang dùng: KidGames.list(skip) → [[mã, emoji, tên]] · KidGames.start(mã, hộp, ctx) · KidGames.stop()
   ctx giống WordGames: { words:[[hình HTML hoặc mã hình, từ]], icon(hình), speak(text,{queue,onend}), esc, shuffle, KID, SPK, chime(đúng?), onEnd(sao) }
   Dùng ở: mau-giao/giai-doan-1…4.html (assets/preschool.js, type "kg"), mau-giao/on-tap-noi.html (assets/speaking.js, mã "kg-…"). */
(function () {
  "use strict";
  var LIST = [["shadow", "🌑", "Shadows"], ["fox", "🦊", "Help Foxy"], ["home", "🏠", "Hop home"], ["peek", "🐹", "Peekaboo"], ["pairs", "🎴", "Picture pairs"]];
  var S = null, C = null, timers = [];
  function later(f, ms) { var t = setTimeout(f, ms); timers.push(t); return t; }
  function stop() { timers.forEach(function (t) { clearTimeout(t); clearInterval(t); }); timers = []; S = null; }

  var css = document.createElement("style");
  css.textContent =
    ".kg-top{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px}" +
    ".kg-dots{display:flex;gap:6px;flex-wrap:wrap}.kg-dots i{width:14px;height:14px;border-radius:50%;border:2px solid var(--line,#d9d4c7);background:#fff}" +
    ".kg-dots i.d{background:#ffd23f;border-color:#e0a800}.kg-dots i.c{background:#ff4f86;border-color:#c2185b;transform:scale(1.2)}" +
    ".kg-head{display:flex;align-items:center;justify-content:center;gap:12px;margin:4px 0 12px}" +
    ".kg-say{width:64px;height:64px;border-radius:50%;border:3px solid var(--line,#d9d4c7);background:#fff;color:var(--accent,#2b7a5f);display:grid;place-items:center;cursor:pointer;padding:0}.kg-say svg{width:30px;height:30px}" +
    ".kg-hint{font-size:2.4rem;line-height:1}" +
    ".kg-pic{display:inline-grid;place-items:center;line-height:1}.kg-pic img{height:1em;width:auto}.kg-pic .ball{width:.9em;height:.9em}" +
    ".kg-opts{display:flex;flex-wrap:wrap;justify-content:center;gap:16px}" +
    ".kg-opt{font:inherit;font-size:4.2rem;width:150px;height:150px;border-radius:24px;border:4px solid var(--line,#d9d4c7);background:#fff;cursor:pointer;display:grid;place-items:center;padding:0;transition:transform .2s}" +
    ".kg-opt:hover{transform:translateY(-3px)}.kg-opt.ok{border-color:#2e7d32;background:#e3f4e4;animation:kgPop .5s}.kg-opt.no{animation:kgShake .4s}" +
    ".kg-opt.shadow .kg-pic{filter:brightness(0);opacity:.85;transition:filter .5s,opacity .5s}.kg-opt.shadow.ok .kg-pic{filter:none;opacity:1}" +
    "@keyframes kgPop{40%{transform:scale(1.15)}}@keyframes kgShake{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}" +
    /* cáo */
    ".kg-fox{display:flex;align-items:flex-end;justify-content:center;gap:10px;margin:0 0 14px}.kg-fox .f{font-size:5rem;line-height:1;display:inline-block}.kg-fox .f.yum{animation:kgPop .6s}.kg-fox .f.no{animation:kgShake .4s}" +
    ".kg-bub{background:#fff3cf;border:3px solid #e0a800;border-radius:18px;padding:8px 14px;font-size:3rem;line-height:1;min-width:90px;text-align:center}" +
    ".kg-fly{position:fixed;z-index:60;font-size:4rem;pointer-events:none;transition:transform .7s ease-in,opacity .7s}" +
    /* thỏ về nhà */
    ".kg-path{position:relative;display:flex;justify-content:space-between;align-items:center;margin:60px 10px 18px;height:30px}" +
    ".kg-path::before{content:'';position:absolute;left:0;right:0;top:50%;height:8px;margin-top:-4px;border-radius:4px;background:repeating-linear-gradient(90deg,#c8a97e 0 14px,transparent 14px 22px)}" +
    ".kg-step{position:relative;z-index:1;width:22px;height:22px;border-radius:50%;background:#e8dcc8;border:3px solid #a1887f}.kg-step.on{background:#8bc34a;border-color:#558b2f}" +
    ".kg-step.end{width:auto;height:auto;border:0;background:none;font-size:2.4rem;line-height:1}" +
    ".kg-bun{position:absolute;top:-44px;font-size:2.6rem;line-height:1;transform:translateX(-50%) scaleX(-1);transition:left .6s cubic-bezier(.3,1.6,.5,1);z-index:2}" +
    ".kg-opts.stones .kg-opt{border-radius:50% 50% 44% 44%;background:#efebe9;border-color:#a1887f}" +
    /* hang */
    ".kg-holes{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;max-width:520px;margin:0 auto}" +
    ".kg-hole{position:relative;height:130px;border-radius:20px;background:linear-gradient(#a5d6a7,#81c784);overflow:hidden;border:3px solid #558b2f;cursor:pointer;padding:0;font:inherit}" +
    ".kg-hole::after{content:'';position:absolute;left:12%;right:12%;bottom:10px;height:30px;border-radius:50%;background:#4e342e;z-index:0}" +
    ".kg-hole .kg-pic{position:absolute;left:0;right:0;bottom:16px;font-size:3.6rem;transform:translateY(110%);transition:transform .35s;z-index:1}" +
    ".kg-hole.up .kg-pic{transform:translateY(0)}.kg-hole.ok{border-color:#ffd23f;background:linear-gradient(#fff59d,#ffe082)}.kg-hole.no{animation:kgShake .4s}" +
    /* lật thẻ */
    ".kg-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;max-width:470px;margin:0 auto}" +
    ".kg-card{font:inherit;aspect-ratio:1;border-radius:18px;border:4px solid #5c6bc0;background:repeating-linear-gradient(45deg,#7986cb 0 10px,#9fa8da 10px 20px);cursor:pointer;font-size:3rem;display:grid;place-items:center;padding:0}" +
    ".kg-card .kg-pic{visibility:hidden}.kg-card.open,.kg-card.done{background:#fff}.kg-card.open .kg-pic,.kg-card.done .kg-pic{visibility:visible}" +
    ".kg-card.done{border-color:#2e7d32;background:#e3f4e4}.kg-card.no{animation:kgShake .4s}" +
    ".kg-nav{display:flex;justify-content:center;gap:12px;margin-top:16px}" +
    ".kg-navb{font:inherit;font-weight:800;font-size:1.05rem;padding:10px 22px;border-radius:999px;border:3px solid var(--line,#d9d4c7);background:#fff;cursor:pointer}.kg-navb.go{background:var(--accent,#2b7a5f);border-color:var(--accent,#2b7a5f);color:#fff}.kg-navb:disabled{opacity:.4}" +
    ".kg-done{text-align:center;display:grid;gap:10px;justify-items:center}" +
    "@media (max-width:560px){.kg-opt{width:110px;height:110px;font-size:3.2rem}.kg-hole{height:104px}.kg-hole .kg-pic{font-size:2.8rem}.kg-cards{gap:8px}.kg-card{font-size:2.2rem}}" +
    "@media (prefers-reduced-motion:reduce){.kg-opt,.kg-bun,.kg-hole .kg-pic,.kg-fly{transition:none}.kg-opt.ok,.kg-opt.no,.kg-hole.no,.kg-card.no,.kg-fox .f{animation:none}}";
  document.head.appendChild(css);

  /* ---------- dùng chung ---------- */
  function words(c) {
    var seen = {}, out = [];
    c.words.forEach(function (w) { if (w[1] && !seen[w[0]] && !seen["w:" + w[1]]) { seen[w[0]] = seen["w:" + w[1]] = 1; out.push(w); } });
    return out;
  }
  /* bóng đen chỉ nhận ra được với hình có dáng riêng: bỏ ô màu, ô số, hình khối, và NODUP = các hình tô đen thì giống hệt nhau
     (bạn nhỏ tô màu bộ phận cơ thể, hình tròn các màu, ô số 1️⃣, ô mũi tên ⬅️, tranh vị trí) */
  var NODUP = /body-[a-z]+\.svg|(chest|pink|gray)\.svg|class="pos|pos:|scene:|\u20e3|\ud83d\udd1f|\ud83d[\udd34\udd35]|\ud83d[\udfe0-\udfe4]|[\u26aa\u26ab]|[\u2b05\u27a1\u2b06\u2b07]|\ud83d\udd04/;
  function shapely(c) { return words(c).filter(function (w) { var h = pic(c, w); return !NODUP.test(h + " " + w[0]) && !/class="(ball|sk-sw|sk-nb|sk-shp)|c:#|^n:|^s:/.test(h + " " + w[0]); }); }
  function pic(c, w) { return c.icon ? c.icon(w[0]) : w[0]; }
  function P(c, w) { return '<span class="kg-pic" aria-hidden="true">' + pic(c, w) + "</span>"; }
  function others(c, q, k, pool) { return c.shuffle((pool || words(c)).filter(function (w) { return w[1] !== q[1] && w[0] !== q[0]; })).slice(0, k); }
  function good(c) { if (c.chime) c.chime(true); }
  function bad(c) { if (c.chime) c.chime(false); }
  function sayBtn(c) { return '<button class="kg-say" type="button" data-kg="hear" aria-label="Listen">' + (c.SPK || "🔊") + "</button>"; }
  function top() {
    var d = ""; for (var k = 0; k < S.n; k++) d += '<i class="' + (k in S.ans ? "d" : k === S.i ? "c" : "") + '"></i>';
    return '<div class="kg-top"><span class="kg-dots" aria-label="' + (S.i + 1) + " / " + S.n + '">' + d + "</span><span>" + (S.ok ? "⭐".repeat(S.ok) : "") + "</span></div>";
  }
  function nav() {
    return '<div class="kg-nav"><button class="kg-navb" type="button" data-kg="prev"' + (S.i ? "" : " disabled") + ' aria-label="Back">◀</button>' +
      '<button class="kg-navb go" type="button" data-kg="next">Next ▶</button></div>';
  }
  function mark() { S.ans[S.i] = S.tries === 0; S.ok = 0; for (var k in S.ans) if (S.ans[k]) S.ok++; }
  function finish(c, res, n) {
    if (!res) { res = []; for (var k = 0; k < S.n; k++) if (k in S.ans) res.push(S.ans[k]); }
    var ok = res.filter(Boolean).length, sc = c.KID.score({ ok: ok, n: n || res.length || S.n, res: res });
    S.over = true;
    c.box.innerHTML = '<div class="kg-done">' + sc.html + '<button class="btn primary" type="button" data-kg="again">↺ Play again</button></div>';
    c.speak(sc.say);
    if (c.onEnd) c.onEnd(sc.stars);
  }
  /* đọc lời hướng dẫn lần đầu, sau đó chỉ đọc câu hỏi */
  function ask(c, text) {
    if (S.intro) { c.speak(S.intro); S.intro = null; c.speak(text, { queue: true }); }
    else later(function () { c.speak(text); }, 250);
  }
  function nextQ(c, ms) { var s = S; later(function () { if (S !== s) return; S.i++; QF[S.kind](c); }, ms || 1500); }
  function jump(c, d) {
    if (S.i + d < 0) return;
    var o = {}, k; for (k in S) o[k] = S[k]; S = o; S.i += d;
    if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) {}
    QF[S.kind](c);
  }

  /* ---------- 🌑 Shadows ---------- */
  function shadow(c) { S.pool = shapely(c); S.qs = c.shuffle(S.pool).slice(0, 6); S.n = S.qs.length; S.intro = "Listen and find the shadow!"; shadowQ(c); }
  function shadowQ(c) {
    if (S.i >= S.n) return finish(c);
    var q = S.qs[S.i]; S.tries = 0; S.q = q; S.lock = false; S.got = false;
    var opts = c.shuffle([q].concat(others(c, q, 2, S.pool)));
    c.box.innerHTML = top() + '<div class="kg-head">' + sayBtn(c) + '<span class="kg-hint" aria-hidden="true">🔦</span></div>' +
      '<div class="kg-opts">' + opts.map(function (w) { return '<button class="kg-opt shadow" type="button" data-kg="pick" data-w="' + c.esc(w[1]) + '" aria-label="shadow">' + P(c, w) + "</button>"; }).join("") + "</div>" + nav();
    ask(c, q[1]);
  }
  /* ---------- 🦊 Help Foxy ---------- */
  function fox(c) { S.qs = c.shuffle(words(c)).slice(0, 6); S.n = S.qs.length; S.intro = "Foxy needs your help! Listen and give it to Foxy."; foxQ(c); }
  function foxQ(c) {
    if (S.i >= S.n) return finish(c);
    var q = S.qs[S.i]; S.tries = 0; S.q = q; S.lock = false; S.got = false;
    var opts = c.shuffle([q].concat(others(c, q, 2)));
    c.box.innerHTML = top() + '<div class="kg-fox"><span class="f" id="kgFox" aria-hidden="true">🦊</span><span class="kg-bub" id="kgBub">' + sayBtn(c) + "</span></div>" +
      '<div class="kg-opts">' + opts.map(function (w) { return '<button class="kg-opt" type="button" data-kg="pick" data-w="' + c.esc(w[1]) + '">' + P(c, w) + "</button>"; }).join("") + "</div>" + nav();
    ask(c, q[1] + ", please!");
  }
  function flyTo(b, target, html) {
    var a = b.getBoundingClientRect(), t = target.getBoundingClientRect(), f = document.createElement("span");
    f.className = "kg-fly"; f.innerHTML = html; f.style.left = a.left + a.width / 2 - 32 + "px"; f.style.top = a.top + a.height / 2 - 32 + "px";
    document.body.appendChild(f); void f.offsetWidth;
    f.style.transform = "translate(" + (t.left + t.width / 2 - a.left - a.width / 2) + "px," + (t.top + t.height / 2 - a.top - a.height / 2) + "px) scale(.4)"; f.style.opacity = ".2";
    setTimeout(function () { f.remove(); }, 800);
  }
  /* ---------- 🏠 Hop home ---------- */
  function home(c) { S.qs = c.shuffle(words(c)).slice(0, 6); S.n = S.qs.length; S.intro = "Help Bunny hop home! Listen and tap the right stone."; homeQ(c); }
  function homeQ(c) {
    if (S.i >= S.n) { c.speak("Home sweet home!"); return later(function () { finish(c); }, 1200); }
    var q = S.qs[S.i]; S.tries = 0; S.q = q; S.lock = false; S.got = false;
    var opts = c.shuffle([q].concat(others(c, q, 1))), steps = "";
    for (var k = 0; k < S.n; k++) steps += '<span class="kg-step' + (k < S.i ? " on" : "") + '"></span>';
    var left = S.n ? (S.i / S.n) * 100 : 0;
    c.box.innerHTML = top() + '<div class="kg-path">' + steps + '<span class="kg-step end" aria-hidden="true">🏠</span><span class="kg-bun" id="kgBun" style="left:' + left + '%" aria-hidden="true">🐇</span></div>' +
      '<div class="kg-head">' + sayBtn(c) + "</div>" +
      '<div class="kg-opts stones">' + opts.map(function (w) { return '<button class="kg-opt" type="button" data-kg="pick" data-w="' + c.esc(w[1]) + '">' + P(c, w) + "</button>"; }).join("") + "</div>" + nav();
    ask(c, q[1]);
  }
  /* ---------- 🐹 Peekaboo ---------- */
  function peek(c) { S.qs = c.shuffle(words(c)).slice(0, 6); S.n = S.qs.length; S.intro = "Listen! When you see it, tap it fast!"; peekQ(c); }
  function peekQ(c) {
    if (S.i >= S.n) return finish(c);
    var q = S.qs[S.i]; S.tries = 0; S.q = q; S.lock = false; S.got = false; S.cast = [q].concat(others(c, q, 3)); S.pops = 0;
    var h = ""; for (var k = 0; k < 6; k++) h += '<button class="kg-hole" type="button" data-kg="hole" data-h="' + k + '" aria-label="hole"></button>';
    c.box.innerHTML = top() + '<div class="kg-head">' + sayBtn(c) + "</div>" + '<div class="kg-holes">' + h + "</div>" + nav();
    ask(c, q[1]);
    var s = S;
    later(function pop() {
      if (S !== s || S.got) return;
      var holes = c.box.querySelectorAll(".kg-hole:not(.up)"); if (!holes.length) return later(pop, 600);
      var hole = holes[Math.floor(Math.random() * holes.length)];
      /* hình đúng thò lên ít nhất 1 trong 2 lần */
      var w = S.pops % 2 === 1 || Math.random() < 0.4 ? q : S.cast[1 + Math.floor(Math.random() * 3)] || q;
      S.pops++;
      hole.setAttribute("data-w", w[1]); hole.innerHTML = P(c, w); void hole.offsetWidth; hole.classList.add("up");
      later(function () { if (S === s && !S.got && hole.isConnected) { hole.classList.remove("up"); hole.removeAttribute("data-w"); } }, 2600);
      later(pop, 1500);
    }, 1800);
  }
  /* ---------- 🎴 Picture pairs ---------- */
  function pairs(c) {
    var ws = c.shuffle(words(c)).slice(0, 6); S.n = ws.length; S.found = 0; S.miss = 0; S.res = []; S.open = [];
    S.cards = c.shuffle(ws.concat(ws));
    c.box.innerHTML = '<div class="kg-cards">' + S.cards.map(function (w, k) { return '<button class="kg-card" type="button" data-kg="card" data-k="' + k + '" aria-label="card">' + P(c, w) + "</button>"; }).join("") + "</div>";
    c.speak("Find two pictures that are the same!");
  }
  function cardPick(c, b) {
    if (S.lock || b.classList.contains("open") || b.classList.contains("done")) return;
    var w = S.cards[+b.getAttribute("data-k")];
    b.classList.add("open"); c.speak(w[1]); S.open.push(b);
    if (S.open.length < 2) return;
    var a = S.open[0], wa = S.cards[+a.getAttribute("data-k")];
    S.lock = true;
    if (wa[1] === w[1]) {
      later(function () { a.classList.add("done"); b.classList.add("done"); good(c); S.res.push(S.miss <= 2); S.miss = 0; S.found++; S.open = []; S.lock = false;
        if (S.found === S.n) later(function () { finish(c, S.res, S.n); }, 900); }, 700);
    } else {
      S.miss++;
      later(function () { a.classList.add("no"); b.classList.add("no"); bad(c); }, 700);
      later(function () { [a, b].forEach(function (x) { x.classList.remove("open", "no"); }); S.open = []; S.lock = false; }, 1500);
    }
  }

  /* ---------- bấm chọn (Shadows, Foxy, Hop home) ---------- */
  function pick(c, b) {
    if (S.lock) return;
    var q = S.q;
    if (b.getAttribute("data-w") !== q[1]) {
      S.tries++; b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); bad(c);
      if (S.kind === "fox") { var f = document.getElementById("kgFox"); if (f) { f.classList.remove("no"); void f.offsetWidth; f.classList.add("no"); } c.speak("No, thank you! " + q[1] + ", please!"); }
      else c.speak(q[1]);
      return;
    }
    S.lock = true; mark(); good(c); b.classList.add("ok"); b.classList.remove("shadow");
    if (S.kind === "fox") {
      var fx = document.getElementById("kgFox"); flyTo(b, fx, b.querySelector(".kg-pic").innerHTML);
      later(function () { fx.classList.add("yum"); var bub = document.getElementById("kgBub"); if (bub) bub.innerHTML = "💖"; }, 650);
      c.speak(q[1] + "! Thank you!");
    } else if (S.kind === "home") {
      var bun = document.getElementById("kgBun"); if (bun) bun.style.left = ((S.i + 1) / S.n) * 100 + "%";
      var st = c.box.querySelectorAll(".kg-step:not(.end)")[S.i]; if (st) st.classList.add("on");
      c.speak(q[1] + "! Hop!");
    } else c.speak(q[1] + "!");
    nextQ(c, 1600);
  }
  function holePick(c, b) {
    if (S.got) return;
    var w = b.getAttribute("data-w"); if (!w || !b.classList.contains("up")) return;
    if (w !== S.q[1]) { S.tries++; b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); bad(c); c.speak(S.q[1]); return; }
    S.got = true; mark(); good(c); b.classList.add("ok"); c.speak("Got it! " + S.q[1] + "!");
    nextQ(c, 1700);
  }

  var RUN = { shadow: shadow, fox: fox, home: home, peek: peek, pairs: pairs };
  var QF = { shadow: shadowQ, fox: foxQ, home: homeQ, peek: peekQ };
  function enough(k, c) { return (k === "shadow" ? shapely(c) : words(c)).length >= (k === "home" ? 2 : 3); }
  function list(skip, c) { skip = skip || []; return LIST.filter(function (g) { return skip.indexOf(g[0]) < 0 && (!c || enough(g[0], c)); }); }
  function start(kind, box, c) {
    stop(); if (!box || !RUN[kind]) return;
    c.box = box; C = c; S = { kind: kind, i: 0, ok: 0, ans: {}, n: 0 };
    if (!enough(kind, c)) { box.innerHTML = '<p class="muted">Not enough pictures for this game.</p>'; S = null; return; }
    RUN[kind](c);
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-kg]"); if (!b || !S || !C || !C.box.contains(b)) return;
    var a = b.getAttribute("data-kg"), c = C;
    if (a === "again") return start(S.kind, c.box, c);
    if (S.over) return;
    if (a === "prev" || a === "next") return jump(c, a === "next" ? 1 : -1);
    if (a === "hear") { if (S.q) c.speak(S.kind === "fox" ? S.q[1] + ", please!" : S.q[1]); return; }
    if (a === "pick") return pick(c, b);
    if (a === "hole") return holePick(c, b);
    if (a === "card") return cardPick(c, b);
  });
  window.KidGames = { list: list, has: function (k) { return !!RUN[k]; }, start: start, stop: stop };
})();
