/* 6 trò có cảnh cho bước 🎮 Play (cô dặn 2026-12-15: đưa các trò cảnh của Bài tập về nhà vào Play luôn).
   Cùng cảnh với assets/homework.js (th-sun, th-spider…): mỗi câu đúng làm cảnh đổi.
     🌻 Sunflower garden · 🕷️ Spider climb · 👾 Feed the monster · 🏰 Build a castle : nghe từ, bấm hình đúng
     🧙 Witch's potion · ✨ Magic wand : nhìn hình, bấm chữ đúng (Mầm non chưa đọc chữ: cũng nghe và bấm hình)
   Trang dùng: SceneGames.list(young, ctx) → [[mã, emoji, tên]] · SceneGames.start(mã, hộp, ctx) · SceneGames.stop()
   ctx: words [[hình, từ]], speak, icon, esc, shuffle, KID, chime, onEnd, young.
   Dùng ở: assets/speaking.js (mã "sg-…"), assets/preschool.js (type "sg"). */
(function () {
  "use strict";
  var LIST = [["sun", "🌻", "Sunflower garden"], ["spider", "🕷️", "Spider climb"], ["monster", "👾", "Feed the monster"],
    ["castle", "🏰", "Build a castle"], ["witch", "🧙", "Witch's potion"], ["wand", "✨", "Magic wand"]];
  var PIC = { sun: 1, spider: 1, monster: 1, castle: 1 };
  var SAY = { sun: "Listen. Tap the right picture. Grow a sunflower!", spider: "Listen and tap the picture. Help the spider climb up!",
    monster: "The monster is hungry! Listen and give it the right picture.", castle: "Listen and tap the picture. Build the castle brick by brick!",
    witch: "Look at the picture. Tap its word to drop it in the pot!", wand: "Abracadabra! Look at the picture and tap its word." };
  var S = null, timers = [];
  function later(f, ms) { var t = setTimeout(f, ms); timers.push(t); return t; }
  function stop() { timers.forEach(clearTimeout); timers = []; S = null; }

  var css = document.createElement("style");
  css.textContent =
    ".sg{text-align:center}" +
    ".sg-sc{display:flex;align-items:flex-end;justify-content:center;gap:4px;min-height:110px;margin:4px auto 12px;padding:8px 12px;border-radius:18px;position:relative}" +
    ".sg-sc .pop{animation:sgPop .6s ease}@keyframes sgPop{0%{transform:scale(.2)}60%{transform:scale(1.35)}100%{transform:scale(1)}}" +
    ".sg-sc.sun{background:linear-gradient(#bfe9ff,#e9f9d6);flex-wrap:wrap}.sg-sc.sun .f{font-size:2.6rem;line-height:1}" +
    ".sg-sc.spider{height:200px;background:radial-gradient(circle at 50% 20%,#4a3f6b,#221d36);align-items:stretch}.sg-sc.spider .thr{position:absolute;left:50%;top:24px;bottom:6px;border-left:2px dashed #ddd}" +
    ".sg-sc.spider .top{position:absolute;top:2px;left:50%;transform:translateX(-50%);font-size:1.7rem}.sg-sc.spider .sp{position:absolute;left:50%;transform:translateX(-50%);font-size:2.8rem;transition:bottom .7s cubic-bezier(.3,1.6,.5,1)}" +
    ".sg-sc.monster{background:linear-gradient(#e7ffe0,#b8f0c8);align-items:center;gap:14px}.sg-sc.monster .m{line-height:1;transition:font-size .5s}.sg-sc.monster .yum{font-family:var(--f-display);font-weight:800;font-size:1.3rem;background:#fff;border-radius:14px;padding:4px 12px}" +
    ".sg-sc.witch{background:linear-gradient(#3a2b5e,#6b4fa0)}.sg-sc.witch .w{font-size:3.6rem;line-height:1}.sg-sc.witch .bb{animation:sgBub 1.6s ease-in-out infinite}@keyframes sgBub{50%{transform:translateY(-6px)}}" +
    ".sg-sc.wand{background:linear-gradient(#20143d,#45307a);align-items:center;gap:10px}.sg-sc.wand .wd{font-size:3rem;animation:sgWave 1.4s ease-in-out infinite;transform-origin:20% 80%}.sg-sc.wand .stars{font-size:1.7rem;display:flex;flex-wrap:wrap;max-width:300px}@keyframes sgWave{50%{transform:rotate(-18deg)}}" +
    ".sg-pic.magic{animation:sgMagic .9s ease}@keyframes sgMagic{0%{opacity:0;transform:scale(.1) rotate(-200deg);filter:blur(6px)}100%{opacity:1;transform:none;filter:none}}" +
    ".sg-sc.castle{background:linear-gradient(#cfeaff,#fff6d8);min-height:160px}.sg-sc.castle .tw{display:grid;grid-template-columns:repeat(3,auto);direction:rtl;align-content:end;transform:scaleY(-1)}.sg-sc.castle .b{font-size:2.1rem;line-height:1;transform:scaleY(-1)}.sg-sc.castle .done{font-size:5rem;line-height:1}" +
    ".sg-top{display:flex;justify-content:space-between;font-weight:700;color:var(--muted,#777);margin-bottom:6px}" +
    ".sg-q{display:flex;justify-content:center;align-items:center;gap:12px;margin:6px 0 14px;min-height:64px}" +
    ".sg-pic{font-size:4.5rem;line-height:1}" +
    ".sg-opts{display:grid;gap:12px;max-width:640px;margin:0 auto}.sg-opts.pics{max-width:min(640px,max(320px,calc((100vh - 420px) * 4)))}.sg-opts.pics{grid-template-columns:repeat(4,1fr)}.sg-opts.words{grid-template-columns:repeat(auto-fit,minmax(140px,1fr))}" +
    ".sg-o{border:3px solid var(--line,#ddd);background:var(--surface,#fff);border-radius:18px;cursor:pointer;padding:12px;font:inherit;font-weight:800;font-size:1.25rem;color:var(--ink,#222)}" +
    ".sg-opts.pics .sg-o{aspect-ratio:1;font-size:3rem;display:grid;place-items:center;padding:0}" +
    ".sg-o:hover:not(:disabled){border-color:var(--accent,#2b7a5f)}.sg-o.ok{border-color:var(--ok,#3aa76d);background:var(--ok-soft,#e3f6ea)}" +
    ".sg-o.bad{border-color:var(--bad,#e57373);opacity:.55;animation:sgShake .3s}@keyframes sgShake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}" +
    ".sg-nav{display:flex;justify-content:center;gap:10px;margin-top:12px}" +
    ".sg-done{text-align:center;padding:20px 0}.sg-done .btn{margin-top:12px}";
  document.head.appendChild(css);

  var WAND = '<svg viewBox="0 0 64 64" width="1.2em" height="1.2em" style="vertical-align:-.2em" aria-hidden="true"><path d="M10 54 40 24" stroke="#3b2a4a" stroke-width="7" stroke-linecap="round"/><path d="M34 30 40 24" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M48 4l3.5 8.5 9 .8-6.9 5.9 2.1 8.8L48 23.3 40.3 28l2.1-8.8-6.9-5.9 9-.8z" fill="#ffc83d" stroke="#c98a00" stroke-width="2"/></svg>';
  function caul(n) {
    var b = ""; for (var i = 0; i < n; i++) b += '<circle class="bb" cx="' + (22 + (i * 13) % 44) + '" cy="' + (30 - (i % 3) * 7) + '" r="' + (4 + i % 3) + '" fill="' + ["#9be15d", "#c77dff", "#5ee7df", "#ffd166"][i % 4] + '" style="animation-delay:' + (i % 4) * 0.35 + 's"/>';
    return '<svg viewBox="0 0 88 80" width="150" height="136" aria-hidden="true">' + b + '<ellipse cx="44" cy="40" rx="34" ry="8" fill="#7bd389"/><path d="M10 40c0 22 12 34 34 34s34-12 34-34z" fill="#2b2b3a"/><ellipse cx="44" cy="40" rx="34" ry="8" fill="none" stroke="#2b2b3a" stroke-width="5"/><path d="M22 72l-4 7M66 72l4 7" stroke="#2b2b3a" stroke-width="5" stroke-linecap="round"/></svg>';
  }
  function scene(id, p, n, nw) {
    var i, h = "", pop = function (k) { return nw && k === p - 1 ? " pop" : ""; };
    if (id === "sun") { for (i = 0; i < n; i++) h += '<span class="f' + pop(i) + '">' + (i < p ? "🌻" : "🌱") + "</span>"; return '<div class="sg-sc sun">' + h + "</div>"; }
    if (id === "spider") return '<div class="sg-sc spider"><div class="thr"></div><span class="top">🍯</span><span class="sp' + (nw ? " pop" : "") + '" style="bottom:' + Math.round(4 + p / n * 70) + '%">🕷️</span></div>';
    if (id === "monster") return '<div class="sg-sc monster"><span class="m' + (nw ? " pop" : "") + '" style="font-size:' + (3 + p * 0.35).toFixed(2) + 'rem">👾</span><span class="yum">' + (p ? (nw ? "Yum yum!" : "Yum!") : "I'm hungry!") + "</span></div>";
    if (id === "witch") return '<div class="sg-sc witch"><span class="w">🧙</span>' + caul(p) + "</div>";
    if (id === "wand") { for (i = 0; i < p; i++) h += '<span class="' + pop(i).trim() + '">⭐</span>'; return '<div class="sg-sc wand"><span class="wd">' + WAND + '</span><span class="stars">' + h + "</span></div>"; }
    if (id === "castle") { for (i = 0; i < p; i++) h += '<span class="b' + pop(i) + '">🧱</span>'; return '<div class="sg-sc castle">' + (p >= n ? '<span class="done pop">🏰</span>' : '<div class="tw">' + h + "</div>") + "</div>"; }
    return "";
  }
  function uniq(words) { var seen = {}, out = []; words.forEach(function (w) { var k = String(w[0]); if (!seen[k] && w[1]) { seen[k] = 1; out.push(w); } }); return out; }
  function list(young, c) { var n = c ? uniq(c.words || []).length : 4; return n >= 4 ? LIST.slice() : []; }

  function top(c) {
    var d = ""; for (var i = 0; i < S.n; i++) d += i < S.i ? "●" : i === S.i ? "◉" : "○";
    return '<div class="sg-top"><span aria-label="' + (S.i + 1) + " / " + S.n + '">' + d + "</span><span>" + (S.ok ? "⭐".repeat(S.ok) : "") + "</span></div>";
  }
  function show(c, nw) {
    if (!S) return;
    if (S.i >= S.n) return finish(c);
    var it = S.list[S.i], pic = PIC[S.kind] || c.young, h = '<div class="sg">' + top(c) + scene(S.kind, S.ok, S.n, nw);
    S.miss = false; S.opts = c.shuffle(c.shuffle(S.pool.filter(function (w) { return w !== it; })).slice(0, 3).concat([it]));
    if (pic) {
      h += '<div class="sg-q"><button class="sp-btn go" type="button" data-sg="hear">🔊 Listen</button></div><div class="sg-opts pics">' +
        S.opts.map(function (o, k) { return '<button class="sg-o" type="button" data-sg="ans" data-k="' + k + '" aria-label="picture">' + c.icon(o[0]) + "</button>"; }).join("") + "</div>";
    } else {
      h += '<div class="sg-q"><span class="sg-pic' + (S.kind === "wand" ? " magic" : "") + '" aria-hidden="true">' + c.icon(it[0]) + '</span></div><div class="sg-opts words">' +
        S.opts.map(function (o, k) { return '<button class="sg-o" type="button" data-sg="ans" data-k="' + k + '">' + c.esc(o[1]) + "</button>"; }).join("") + "</div>";
    }
    h += '<div class="sg-nav"><button class="sp-btn" type="button" data-sg="prev"' + (S.i ? "" : " disabled") + ' aria-label="Back">◀</button><button class="sp-btn go" type="button" data-sg="next">Next ▶</button></div></div>';
    c.box.innerHTML = h;
    if (pic) { if (S.intro) { c.speak(S.intro); S.intro = null; c.speak(ask(it), { queue: true }); } else later(function () { c.speak(ask(it)); }, 300); }
    else if (S.intro) { c.speak(S.intro); S.intro = null; c.speak("What's this? Tap the word!", { queue: true }); }
    else later(function () { c.speak("What's this? Tap the word!"); }, 300);
  }
  /* Hỏi đủ câu (cô dặn 2026-12-15: đừng hỏi một từ, để bé nghe nhiều) */
  function ask(it) { return "Listen: " + it[1] + "! Which picture is it?"; }
  function finish(c) {
    var res = []; for (var k = 0; k < S.n; k++) if (k in S.ans) res.push(S.ans[k]);
    var sc = c.KID.score({ ok: res.filter(Boolean).length, n: res.length || S.n, res: res });
    S.over = true;
    c.box.innerHTML = '<div class="sg-done">' + scene(S.kind, S.ok, S.n, false) + sc.html + '<button class="btn primary" type="button" data-sg="again">↺ Play again</button></div>';
    c.speak(sc.say);
    if (c.onEnd) c.onEnd(sc.stars);
  }
  function answer(c, b) {
    var it = S.list[S.i], o = S.opts[+b.getAttribute("data-k")];
    if (o !== it) { b.classList.add("bad"); b.disabled = true; S.miss = true; if (c.chime) c.chime(false); return; }
    b.classList.add("ok"); Array.prototype.forEach.call(c.box.querySelectorAll(".sg-o"), function (x) { x.disabled = true; });
    if (c.chime) c.chime(true);
    S.ans[S.i] = !S.miss; S.ok = 0; for (var k in S.ans) if (S.ans[k]) S.ok++;
    var sc = c.box.querySelector(".sg-sc"); if (sc) sc.outerHTML = scene(S.kind, S.ok, S.n, !S.miss);
    c.speak("Yes! " + it[1] + "!");
    var s = S; later(function () { if (S !== s) return; S.i++; show(c, false); }, 1500);
  }
  function start(kind, box, c) {
    stop(); if (!box || !SAY[kind]) return;
    c.box = box;
    var pool = uniq(c.words || []);
    S = { kind: kind, pool: pool, list: c.shuffle(pool).slice(0, Math.min(8, pool.length)), i: 0, ok: 0, ans: {}, intro: SAY[kind] };
    S.n = S.list.length;
    box.onclick = function (e) {
      var b = e.target.closest("[data-sg]"); if (!b || !S) return;
      var a = b.getAttribute("data-sg");
      if (a === "again") return start(kind, box, c);
      if (a === "hear") c.speak(PIC[S.kind] || c.young ? ask(S.list[S.i]) : S.list[S.i][1]);
      if (a === "ans") answer(c, b);
      if (a === "next") { timers.forEach(clearTimeout); S.i++; show(c, false); }
      if (a === "prev" && S.i > 0) { timers.forEach(clearTimeout); S.i--; show(c, false); }
    };
    show(c, false);
  }
  window.SceneGames = { list: list, start: start, stop: stop };
})();
