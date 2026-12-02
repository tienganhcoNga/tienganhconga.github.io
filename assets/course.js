/* Trang ôn tập theo từng Unit. Mỗi trang khai báo window.COURSE = { title, sub, note, parentNote, reading, units:[...] } trước khi nạp file này.
   unit: { id:'u1', n:'Unit 1', en:'At school', vi:'Ở trường', ic:'🏫', words:[[emoji,english,tiếng Việt]], patterns:[[english,tiếng Việt]], phonics:{label:'a', words:[[emoji,word]]} } */
(function () {
  "use strict";
  var C = window.COURSE; if (!C) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var SPK = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/></svg>';
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* speech */
  var hasSpeech = "speechSynthesis" in window, voices = [];
  if (!hasSpeech) document.documentElement.classList.add("no-speech");
  function loadVoices() { voices = hasSpeech ? speechSynthesis.getVoices().filter(function (v) { return /^en[-_]/i.test(v.lang); }) : []; }
  if (hasSpeech) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function speak(text, o) {
    o = o || {}; if (!hasSpeech) return;
    if (!o.queue) speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = o.rate || 0.8;
    if (window.LopHocVoice) LopHocVoice.apply(u, 0); else if (voices.length) u.voice = voices[0];
    if (o.onstart) u.onstart = o.onstart; if (o.onend) { u.onend = o.onend; u.onerror = o.onend; }
    window.__lastUtt = u; // keep a reference: Chrome can drop onend for utterances that get garbage-collected
    speechSynthesis.speak(u);
  }
  /* Speak, then run next() only after the speech has finished (and at least minMs after starting).
     A fallback timer moves on if the browser never reports the end. */
  function sayThen(text, next, minMs) {
    var t0 = Date.now(), fired = false;
    var go = function () { if (fired) return; fired = true; setTimeout(next, Math.max(250, minMs - (Date.now() - t0))); };
    if (!hasSpeech) { go(); return; }
    speak(text, { onend: go });
    setTimeout(go, minMs + 6000);
  }
  var clean = function (w) { return w.replace(/ \/ /g, ", "); };
  var sayBtn = function (t) { return '<button class="say" type="button" data-say="' + esc(t) + '" aria-label="Listen: ' + esc(t) + '">' + SPK + "</button>"; };
  document.addEventListener("click", function (e) { var b = e.target.closest("[data-say]"); if (b) { e.stopPropagation(); speak(b.getAttribute("data-say")); } });

  /* header + unit chips */
  $("#cTitle").innerHTML = C.title; $("#cSub").textContent = C.sub;
  if (C.note) $("#cNote").textContent = C.note; else if ($("#cNote")) $("#cNote").hidden = true;
  $("#units").insertAdjacentHTML("beforeend", C.units.map(function (u) {
    return '<a href="#' + u.id + '" data-u="' + u.id + '"><span aria-hidden="true">' + u.ic + "</span> " + esc(u.n) + "</a>";
  }).join(""));

  var cur = null, game = null;
  function show(id) {
    var u = C.units.filter(function (x) { return x.id === id; })[0] || C.units[0];
    cur = u;
    document.querySelectorAll("#units a[data-u]").forEach(function (a) { a.setAttribute("aria-current", a.getAttribute("data-u") === u.id ? "page" : "false"); });
    var i = C.units.indexOf(u), prev = C.units[i - 1], next = C.units[i + 1];
    var html = '<div class="u-head"><span class="u-ic" aria-hidden="true">' + u.ic + '</span><div><span class="u-n">' + esc(u.n) + "</span><h2>" + esc(u.en) + "</h2></div></div>";
    html += '<div class="block"><div class="b-head"><h3>Words</h3><button class="btn" type="button" id="playWords">▶ Listen to all</button></div><div class="words">' +
      u.words.map(function (w, k) { return '<button class="word" type="button" data-k="' + k + '"><span class="ic" aria-hidden="true">' + w[0] + '</span><span class="w">' + esc(w[1]) + "</span></button>"; }).join("") + "</div></div>";
    html += '<div class="block"><div class="b-head"><h3>Sentences</h3><button class="btn" type="button" id="playPat">▶ Listen to all</button></div><div class="pats">' +
      u.patterns.map(function (p, k) { return '<div class="pat" data-k="' + k + '">' + sayBtn(p[0]) + '<div><span class="en">' + esc(p[0]) + "</span></div></div>"; }).join("") + "</div></div>";
    if (u.phonics) html += '<div class="block"><div class="b-head"><h3>Phonics</h3></div><div class="phon"><button class="letter" type="button" data-say="' + esc(u.phonics.say || u.phonics.label) + '">' + esc(u.phonics.label) + '</button><div class="pwords">' +
      u.phonics.words.map(function (w) { return '<button class="pw" type="button" data-say="' + esc(w[1]) + '"><span class="ic" aria-hidden="true">' + w[0] + "</span>" + hl(w[1], u.phonics.mark || u.phonics.label) + "</button>"; }).join("") + "</div></div></div>";
    html += '<div class="block"><div class="b-head"><h3>Games</h3></div><div class="gtabs" role="group" aria-label="Games">' +
      '<button class="chip" type="button" data-g="listen" aria-pressed="true">🎧 Listen and choose</button>' +
      (C.reading ? '<button class="chip" type="button" data-g="read" aria-pressed="false">📖 Read and choose</button><button class="chip" type="button" data-g="pic" aria-pressed="false">🖼️ Look and choose</button>' : "") +
      '</div><div class="game" id="game" aria-live="polite"></div></div>';
    html += '<div class="u-nav">' + (prev ? '<a class="btn" href="#' + prev.id + '">← ' + esc(prev.n) + ": " + esc(prev.en) + "</a>" : "<span></span>") +
      (next ? '<a class="btn primary" href="#' + next.id + '">' + esc(next.n) + ": " + esc(next.en) + " →</a>" : "") + "</div>";
    $("#unit").innerHTML = html;
    startGame("listen");
  }
  function hl(word, mark) {
    var m = String(mark).split(/[ ,/]+/).filter(function (x) { return x && x.indexOf("-") < 0; });
    var out = esc(word);
    for (var i = 0; i < m.length; i++) { var idx = word.toLowerCase().indexOf(m[i].toLowerCase()); if (idx >= 0) { out = esc(word.slice(0, idx)) + "<b>" + esc(word.slice(idx, idx + m[i].length)) + "</b>" + esc(word.slice(idx + m[i].length)); break; } }
    return '<span class="pt">' + out + "</span>";
  }

  /* games */
  function startGame(kind) {
    if (hasSpeech) speechSynthesis.cancel();
    document.querySelectorAll(".gtabs .chip").forEach(function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-g") === kind); });
    var pool = cur.words.map(function (w, k) { return k; });
    game = { kind: kind, order: shuffle(pool).slice(0, Math.min(8, pool.length)), i: 0, ok: 0, miss: false };
    round();
  }
  function round() {
    var box = $("#game"); if (!box) return;
    if (game.i >= game.order.length) {
      var _n = Math.max(1, game.order.length), _st = game.ok >= _n ? 3 : (_n - game.ok) / _n > 0.7 ? 1 : 2, _ln = _st === 3 ? "Perfect! All correct!" : _st === 2 ? "Great job!" : "Good try! Let's play again. You can do it!";
      /* cùng luật sao với KID.score (assets/steps.js): đúng hết 3 sao, sai quá 70% 1 sao kèm lời động viên */
      box.innerHTML = '<div class="done"><div class="stars">' + "⭐".repeat(_st) + '<span style="opacity:.35">' + "☆".repeat(3 - _st) + '</span></div><p><b>' + _ln + '</b></p><p>✅ <b>' + game.ok + " / " + game.order.length + '</b> correct</p><button class="btn primary" type="button" id="again">↺ Play again</button></div>';
      speak(_ln);
      return;
    }
    var k = game.order[game.i], w = cur.words[k];
    var others = shuffle(cur.words.map(function (x, j) { return j; }).filter(function (j) { return j !== k && cur.words[j][0] !== w[0]; })).slice(0, 3);
    var opts = shuffle([k].concat(others));
    game.ans = k; game.miss = false; game.answered = false;
    var prompt;
    if (game.kind === "listen") prompt = '<button class="btn primary big" type="button" id="hear">🔊 Listen</button><span class="muted">Listen and tap the picture.</span>';
    else if (game.kind === "read") prompt = '<span class="read-w">' + esc(w[1]) + "</span>" + sayBtn(clean(w[1]));
    else prompt = '<span class="pic-q" aria-hidden="true">' + w[0] + '</span><span class="muted">What is it?</span>';
    box.innerHTML = '<div class="g-top"><span class="g-count">' + (game.i + 1) + "/" + game.order.length + '</span><span class="g-score">⭐ ' + game.ok + "</span></div>" +
      '<div class="g-prompt">' + prompt + "</div>" +
      '<div class="g-opts ' + (game.kind === "pic" ? "txt" : "") + '">' + opts.map(function (j, n) {
        var o = cur.words[j];
        return '<button class="g-opt" type="button" data-j="' + j + '" aria-label="' + esc(game.kind === "pic" ? o[1] : "Picture " + (n + 1)) + '">' + (game.kind === "pic" ? esc(o[1]) : '<span aria-hidden="true">' + o[0] + "</span>") + "</button>";
      }).join("") + "</div>";
    // The word is read only when the child presses 🔊 Listen (no automatic reading).
  }
  document.addEventListener("click", function (e) {
    var t = e.target;
    var g = t.closest(".gtabs .chip"); if (g) { startGame(g.getAttribute("data-g")); return; }
    if (t.closest("#again")) { startGame(game.kind); return; }
    if (t.closest("#hear")) { speak(clean(cur.words[game.ans][1])); return; }
    var o = t.closest(".g-opt");
    if (o && game && !o.disabled) {
      var j = +o.getAttribute("data-j"), w = cur.words[game.ans];
      if (j === game.ans) {
        o.classList.add("right"); game.answered = true; if (!game.miss) game.ok++;
        document.querySelectorAll(".g-opt").forEach(function (b) { b.disabled = true; });
        var mine = game;
        sayThen("Yes! " + clean(w[1]), function () { if (game === mine) { game.i++; round(); } }, 1000);
      } else { o.classList.add("wrong"); game.miss = true; o.disabled = true; }
      return;
    }
    var wd = t.closest(".word");
    if (wd) { var x = cur.words[+wd.getAttribute("data-k")]; wd.classList.add("speaking"); speak(clean(x[1]), { onend: function () { wd.classList.remove("speaking"); } }); return; }
    if (t.closest("#playWords")) { if (hasSpeech) speechSynthesis.cancel(); var cards = document.querySelectorAll(".word"); cur.words.forEach(function (x, k) { speak(clean(x[1]), { queue: true, onstart: function () { cards.forEach(function (c) { c.classList.remove("speaking"); }); cards[k].classList.add("speaking"); }, onend: function () { cards[k].classList.remove("speaking"); } }); }); return; }
    if (t.closest("#playPat")) { if (hasSpeech) speechSynthesis.cancel(); var rows = document.querySelectorAll(".pat"); cur.patterns.forEach(function (p, k) { speak(p[0], { queue: true, onstart: function () { rows.forEach(function (r) { r.classList.remove("speaking"); }); rows[k].classList.add("speaking"); }, onend: function () { rows[k].classList.remove("speaking"); } }); }); return; }
  });

  /* Answer key for parents (only if the page has #answerBox and pin.js is loaded).
     Lesson screens above are English only; the Vietnamese meanings (u.vi, w[2], p[1]) are shown only here. */
  var ansBox = $("#answerBox");
  if (ansBox && window.LopHocPIN) window.LopHocPIN.guard(ansBox, function (box) {
    var li = function (a, b) { return '<li><b>' + esc(a) + "</b> – " + esc(b) + "</li>"; };
    box.innerHTML = (C.parentNote ? '<p class="muted" style="margin-bottom:10px">' + esc(C.parentNote) + "</p>" : "") +
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px;align-items:start">' +
      C.units.map(function (u) {
        return '<details class="block" style="margin:0"><summary style="cursor:pointer;font-weight:700">' + u.ic + " " + esc(u.n) + ": " + esc(u.en) + (u.vi ? ' <span class="muted">(' + esc(u.vi) + ")</span>" : "") + "</summary>" +
          '<ul style="margin:8px 0 0;padding-left:1.3em">' + u.words.map(function (w) { return li(w[1], w[2] || ""); }).join("") + "</ul>" +
          '<ul style="margin:8px 0 0;padding-left:1.3em">' + u.patterns.map(function (p) { return '<li><span class="en">' + esc(p[0]) + "</span><br>" + esc(p[1] || "") + "</li>"; }).join("") + "</ul></details>";
      }).join("") + "</div>";
  });

  // A hash that is not a unit id (e.g. #answers) just scrolls there and keeps the current unit.
  function isUnit(id) { return C.units.some(function (x) { return x.id === id; }); }
  function route() { var id = location.hash.slice(1); if (cur && !isUnit(id)) return false; show(id); return true; }
  window.addEventListener("hashchange", function () { if (!route()) return; var m = $("#unit"); if (m && document.documentElement.scrollTop > m.offsetTop) m.scrollIntoView(); });
  route();
})();
