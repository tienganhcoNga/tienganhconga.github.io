/* 🎁 Mystery box: trò nói cho bé Mầm non và Lớp 1 (bé chưa cần biết chữ).
   Mỗi lượt một hộp quà: hộp rung, nắp hé ra, hình ló lên một nửa → máy hỏi "What's in the box?" → bé nói to tên hình.
   Máy KHÔNG chấm đúng sai, chỉ nghe xem bé có nói không: cột năng lượng nhảy theo giọng bé, nói xong thì hộp bật mở,
   máy đọc lại từ đúng, rồi chú vẹt 🦜 nhại lại giọng bé (the thé, buồn cười).
   - Không có micro hoặc ba mẹ không cho dùng micro: bé nói, ba mẹ bấm "✓ I said it!".
   - 💡 Help: máy đọc mẫu cho bé nói theo; lượt đó tính 🔁 (chưa tự nói được).
   - Trên iPhone/iPad: chỉ mở micro lúc nghe, nghe xong tắt ngay và trả tiếng về loa ngoài, không đọc khi micro đang mở.
   Dùng: MysteryBox.start(box, {items:[{pic:html, word:"cat", say?:"cat"}], speak(text,{onend,rate}), chime(ok), confetti(),
     head(i) → html phía trên (tiến độ), onResult(i, ok), onEnd()}); MysteryBox.stop() khi rời trò. Nút chính dùng .btn.primary (cta.js). */
(function () {
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var vi = function (t) { return '<span class="vi-t" lang="vi">' + esc(t) + "</span>"; };
  var canMic = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext));
  var COLORS = [["#e5484d", "#ffd54f"], ["#3e7bfa", "#ff8a65"], ["#8e5cd9", "#ffd54f"], ["#2fa36b", "#ff6b9a"], ["#f08c2e", "#4fc3f7"]];
  var S = null, actx = null, MIC = null, PAR = null;

  function ac() {
    try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended" && actx.resume) actx.resume(); } catch (e) {}
    return actx;
  }
  function audioSession(t) { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch (e) {} }
  function recType() {
    var T = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"];
    for (var i = 0; i < T.length; i++) { try { if (window.MediaRecorder && MediaRecorder.isTypeSupported(T[i])) return T[i]; } catch (e) {} }
    return "";
  }
  function $(sel) { return S && S.box.querySelector(sel); }
  function live(tok) { return S && !S.dead && S.tok === tok && document.body.contains(S.box) && S.box.querySelector(".mb"); }
  /* máy đọc; nếu máy không báo đọc xong thì vẫn đi tiếp sau một lúc */
  function say(text, then, rate) {
    var done = false, fin = function () { if (done) return; done = true; if (then) then(); };
    S.o.speak(text, { rate: rate || 0.85, onend: fin });
    setTimeout(fin, 1200 + String(text).length * 110);
  }
  /* tiếng "bụp" khi hộp mở */
  function pop() {
    var c = ac(); if (!c) return;
    try {
      var o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
      o.type = "sine"; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(880, t + 0.12);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.3);
    } catch (e) {}
  }
  function boxSvg(c) {
    return '<svg class="mb-front" viewBox="0 0 200 130" aria-hidden="true"><rect x="16" y="4" width="168" height="122" rx="10" fill="' + c[0] + '" stroke="#1d2a44" stroke-width="5"/>' +
      '<rect x="88" y="4" width="24" height="122" fill="' + c[1] + '" stroke="#1d2a44" stroke-width="4"/><circle cx="52" cy="40" r="7" fill="#fff" opacity=".35"/><circle cx="150" cy="92" r="9" fill="#fff" opacity=".25"/></svg>' +
      '<svg class="mb-lid" viewBox="0 0 200 74" aria-hidden="true"><path d="M100 36 C76 6 52 10 62 30 C68 40 88 38 100 36 C112 38 132 40 138 30 C148 10 124 6 100 36 Z" fill="' + c[1] + '" stroke="#1d2a44" stroke-width="5" stroke-linejoin="round"/>' +
      '<rect x="6" y="34" width="188" height="36" rx="8" fill="' + c[0] + '" stroke="#1d2a44" stroke-width="5"/><rect x="88" y="34" width="24" height="36" fill="' + c[1] + '" stroke="#1d2a44" stroke-width="4"/></svg>';
  }

  /* ---------- micro: nghe xem bé có nói không, đồng thời ghi lại cho chú vẹt ---------- */
  function micOff() {
    if (S) S.lis = false;
    var m = MIC; MIC = null; if (!m) return;
    clearInterval(m.iv);
    try { if (m.rec && m.rec.state !== "inactive") m.rec.stop(); } catch (e) {}
    try { m.src.disconnect(); } catch (e) {}
    if (!m.rec) m.stream.getTracks().forEach(function (t) { t.stop(); });
    audioSession("playback"); ac();
  }
  function listen() {
    var tok = S.tok, msg = $(".mb-msg"), mic = $(".mb-mic"), meter = $(".mb-meter");
    if (!canMic || S.noMic) return noMic();
    if (S.lis) return; S.lis = true; /* đang nghe rồi thì thôi */
    if (mic) { mic.disabled = true; mic.classList.add("on"); }
    if (msg) msg.innerHTML = "🎤 I'm listening… Say it!" + vi("Cô đang nghe… Con nói đi!");
    if (meter) meter.hidden = false;
    audioSession("play-and-record");
    /* máy chưa trả lời xin quyền micro (ba mẹ chưa bấm Cho phép): 8 giây sau cho bé bấm 🎤 lại */
    setTimeout(function () { if (live(tok) && S.lis && !MIC) { S.lis = false; quiet(); } }, 8000);
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (stream) {
      if (!live(tok) || !S.lis) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
      S.micOk = true; /* đã được phép dùng micro: từ lượt sau máy tự nghe */
      var c = ac(), src = c.createMediaStreamSource(stream), an = c.createAnalyser(); an.fftSize = 1024; src.connect(an);
      var m = MIC = { stream: stream, src: src, chunks: [], t0: Date.now(), floor: 0, n: 0, voiced: 0, quiet: 0, start: 0 };
      if (window.MediaRecorder) {
        try {
          var ty = recType(); m.rec = ty ? new MediaRecorder(stream, { mimeType: ty }) : new MediaRecorder(stream);
          m.rec.ondataavailable = function (e) { if (e.data && e.data.size) m.chunks.push(e.data); };
          m.rec.onstop = function () {
            stream.getTracks().forEach(function (t) { t.stop(); });
            if (m.chunks.length && S && S.tok === tok) S.clip = new Blob(m.chunks, { type: m.chunks[0].type || ty || "audio/webm" });
          };
          m.rec.start(250);
        } catch (e) { m.rec = null; }
      }
      var buf = new Uint8Array(an.fftSize), bar = $(".mb-meter i");
      m.iv = setInterval(function () {
        if (!live(tok) || MIC !== m) { if (MIC === m) micOff(); else clearInterval(m.iv); return; }
        if (S.box.offsetParent === null) { micOff(); return quiet(); } /* bé chuyển sang bước khác: tắt micro */
        an.getByteTimeDomainData(buf);
        var sum = 0; for (var i = 0; i < buf.length; i++) { var v = (buf[i] - 128) / 128; sum += v * v; }
        var rms = Math.sqrt(sum / buf.length), now = Date.now();
        if (now - m.t0 < 300) { m.floor += rms; m.n++; return; } /* đo tiếng ồn nền */
        var thr = Math.max(0.025, (m.n ? m.floor / m.n : 0) * 3 + 0.012);
        if (bar) bar.style.width = Math.min(100, Math.round(rms / thr * 45)) + "%";
        if (rms > thr) { m.voiced += 50; m.quiet = 0; if (!m.start && m.voiced >= 150) { m.start = now; S.box.querySelector(".mb-stage").classList.add("loud"); } }
        else if (m.start) m.quiet += 50;
        if (m.start && (m.quiet >= 650 || now - m.start > 3200)) { micOff(); return opened(); }
        if (!m.start && now - m.t0 > 7000) { micOff(); quiet(); }
      }, 50);
    }).catch(function () { if (live(tok)) { S.lis = false; S.noMic = true; noMic(); } });
  }
  /* bé chưa nói (hoặc nói nhỏ quá): mời bấm 🎤 thử lại */
  function quiet() {
    var mic = $(".mb-mic"), msg = $(".mb-msg"), meter = $(".mb-meter");
    if (mic) { mic.disabled = false; mic.classList.remove("on"); }
    if (meter) meter.hidden = true;
    if (msg) msg.innerHTML = "Say it louder! Tap 🎤" + vi("Con nói to hơn nhé! Bấm 🎤");
    var st = $(".mb-stage"); if (st) { st.classList.remove("shake"); void st.offsetWidth; st.classList.add("shake"); }
  }
  /* không dùng được micro: bé nói, ba mẹ bấm ✓ */
  function noMic() {
    var mic = $(".mb-mic"), ok = $(".mb-said"), msg = $(".mb-msg");
    if (mic) mic.hidden = true;
    if (ok) ok.classList.add("primary");
    if (msg) msg.innerHTML = "Say it! Then tap ✓" + vi("Con nói to tên hình, rồi bấm ✓");
  }

  /* ---------- chú vẹt nhại lại giọng bé ---------- */
  function stopParrot() { if (PAR) { try { PAR.stop(); } catch (e) {} PAR = null; } }
  function parrot(then) {
    var tok = S.tok, clip = S.clip, p = $(".mb-parrot");
    if (!clip || !window.fetch) return then();
    var c = ac(), fin = function () { if (p) p.classList.remove("on"); stopParrot(); if (live(tok)) then(); }, gone = false;
    var go = function () { if (!gone) { gone = true; fin(); } };
    setTimeout(go, 5000);
    clip.arrayBuffer().then(function (ab) {
      return new Promise(function (ok, no) { var pr = c.decodeAudioData(ab, ok, no); if (pr && pr.then) pr.then(ok, no); });
    }).then(function (b) {
      if (!live(tok) || gone) return;
      var s = PAR = c.createBufferSource(); s.buffer = b; s.playbackRate.value = 1.45; s.connect(c.destination);
      s.onended = function () { setTimeout(go, 300); };
      if (p) p.classList.add("on");
      s.start(0);
    }).catch(go);
  }

  /* ---------- một lượt ---------- */
  function round() {
    var it = S.items[S.i], tok = S.tok = {}, c = COLORS[S.i % COLORS.length];
    S.miss = false; S.clip = null; micOff(); stopParrot();
    S.box.innerHTML = (S.o.head ? S.o.head(S.i) : "") + '<div class="mb">' +
      '<button class="mb-stage" type="button" data-mb="box" aria-label="Mystery box"><span class="mb-pic" aria-hidden="true">' + it.pic + "</span>" + boxSvg(c) +
      '<span class="mb-parrot" aria-hidden="true">🦜</span></button>' +
      '<div class="mb-meter" hidden><i></i></div>' +
      '<p class="mb-msg">What\'s in the box?' + vi("Trong hộp có gì nhỉ?") + "</p>" +
      '<p class="mb-word" hidden>' + esc(it.word) + "</p>" +
      '<div class="mb-ctl"><button class="btn primary mb-mic" type="button" data-mb="mic">🎤 Say it!' + vi("Nói nào!") + "</button>" +
      '<button class="btn mb-said" type="button" data-mb="said">✓ I said it!' + vi("Con nói rồi") + "</button>" +
      '<button class="btn mb-help" type="button" data-mb="help">💡 Help' + vi("Nghe mẫu") + "</button></div></div>";
    var st = $(".mb-stage");
    setTimeout(function () { if (live(tok)) st.classList.add("peek"); }, 350);
    if (!canMic || S.noMic) noMic();
    /* lượt đầu cần bé bấm 🎤 (máy hỏi quyền dùng micro); từ lượt sau máy tự nghe sau khi hỏi xong */
    var auto = canMic && !S.noMic && S.micOk;
    if (auto) { var mic = $(".mb-mic"); if (mic) mic.disabled = true; }
    say("What's in the box? Say it!", function () { if (!live(tok) || !auto) return; if (S.box.offsetParent !== null) listen(); else quiet(); });
  }
  function opened() {
    var tok = S.tok, it = S.items[S.i], ok = !S.miss, st = $(".mb-stage");
    if (!st || st.classList.contains("open")) return;
    st.classList.remove("peek", "shake"); st.classList.add("open"); st.disabled = true;
    S.box.querySelectorAll(".mb-ctl .btn").forEach(function (b) { b.disabled = true; b.setAttribute("data-cta-done", ""); });
    var ctl = $(".mb-ctl"); if (ctl) ctl.style.visibility = "hidden"; /* hộp mở rồi: cất nút cho gọn */
    var mt = $(".mb-meter"); if (mt) mt.hidden = true;
    var w = $(".mb-word"); if (w) w.hidden = false;
    var msg = $(".mb-msg"); if (msg) msg.innerHTML = (ok ? "🎉 Great job!" : "👍 Good!") + vi(ok ? "Giỏi quá!" : "Tốt lắm!");
    pop(); if (S.o.chime) S.o.chime(true); if (S.o.confetti) S.o.confetti(ok ? 28 : 12);
    S.res[S.i] = ok; if (S.o.onResult) S.o.onResult(S.i, ok);
    setTimeout(function () {
      if (!live(tok)) return;
      say((it.say || it.word) + "!", function () {
        if (!live(tok)) return;
        parrot(function () { setTimeout(function () { if (!live(tok)) return; S.i++; if (S.i >= S.items.length) { var o = S.o; MB.stop(); o.onEnd(); } else round(); }, 500); });
      }, 0.8);
    }, 450);
  }

  var MB = window.MysteryBox = {
    start: function (box, o) {
      MB.stop(); ac();
      S = { box: box, o: o, items: o.items, i: 0, res: [], micOk: false, noMic: false };
      round();
    },
    stop: function () { micOff(); stopParrot(); if (S) S.dead = true; S = null; }
  };

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-mb]"); if (!b || !S || !S.box.contains(b) || b.disabled) return;
    var a = b.getAttribute("data-mb"); ac();
    if (a === "mic" || (a === "box" && !MIC)) {
      if (a === "box") { b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); }
      if (S.noMic || !canMic) return;
      if (window.speechSynthesis) speechSynthesis.cancel();
      listen();
    } else if (a === "said") { micOff(); S.clip = null; opened(); }
    else if (a === "help") {
      var tok = S.tok, it = S.items[S.i]; S.miss = true; micOff(); S.clip = null;
      var mic = $(".mb-mic"); if (mic) { mic.disabled = true; mic.classList.remove("on"); }
      var mt = $(".mb-meter"); if (mt) mt.hidden = true;
      var st = $(".mb-stage"); if (st) st.classList.add("hint");
      var msg = $(".mb-msg"); if (msg) msg.innerHTML = "Listen and say it!" + vi("Nghe rồi nói theo nhé");
      say(it.say || it.word, function () { if (live(tok) && canMic && !S.noMic) listen(); else if (mic) mic.disabled = false; }, 0.7);
    }
  });
  window.addEventListener("hashchange", function () { if (S && !document.body.contains(S.box)) MB.stop(); });
  document.addEventListener("visibilitychange", function () { if (document.hidden) micOff(); });

  var css = document.createElement("style");
  css.textContent =
    ".mb{display:flex;flex-direction:column;align-items:center;gap:8px;padding:6px 0 4px}" +
    ".mb-stage{position:relative;width:240px;height:270px;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}" +
    ".mb-pic{position:absolute;left:0;right:0;bottom:18px;height:124px;display:grid;place-items:center;font-size:96px;line-height:1;z-index:1;transform:translateY(0);transition:transform .7s cubic-bezier(.3,1.6,.5,1)}" +
    ".mb-pic img,.mb-pic svg{max-height:112px;width:auto;height:1em}.mb-pic svg.pos{width:2.4em;height:1.2em}.mb-pic .ic{font-size:1em;line-height:1}.mb-pic .ball{width:100px;height:100px}" +
    ".mb-front{position:absolute;left:20px;bottom:0;width:200px;height:130px;z-index:2}" +
    ".mb-lid{position:absolute;left:20px;bottom:112px;width:200px;height:74px;z-index:3;transform-origin:12% 90%;transition:transform .6s cubic-bezier(.3,1.5,.5,1),opacity .5s}" +
    ".mb-stage.peek .mb-pic{transform:translateY(-58px)}.mb-stage.hint .mb-pic{transform:translateY(-100px)}" +
    ".mb-stage.peek .mb-lid,.mb-stage.hint .mb-lid{transform:translate(-6px,-34px) rotate(-16deg)}" +
    ".mb-stage.open .mb-pic{transform:translateY(-150px) scale(1.15)}" +
    ".mb-stage.open .mb-lid{transform:translate(-130px,-60px) rotate(-75deg);opacity:0}" +
    ".mb-stage.loud .mb-front{animation:mbJig .25s ease-in-out infinite}" +
    ".mb-stage.shake{animation:mbShake .5s}" +
    ".mb-stage.peek:not(.loud){animation:mbWob 1.6s ease-in-out infinite}" +
    "@keyframes mbWob{0%,100%{transform:rotate(0)}10%{transform:rotate(-4deg)}20%{transform:rotate(4deg)}30%{transform:rotate(0)}}" +
    "@keyframes mbShake{0%,100%{transform:none}20%{transform:translateX(-8px) rotate(-3deg)}40%{transform:translateX(8px) rotate(3deg)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}" +
    "@keyframes mbJig{0%,100%{transform:none}50%{transform:scale(1.04,.96)}}" +
    ".mb-parrot{position:absolute;right:-30px;top:40px;font-size:52px;line-height:1;z-index:4;opacity:0;transform:scale(.3);transition:transform .35s,opacity .35s}" +
    ".mb-parrot.on{opacity:1;transform:scale(1);animation:mbTalk .3s ease-in-out infinite alternate}" +
    "@keyframes mbTalk{to{transform:rotate(-12deg) translateY(-4px)}}" +
    ".mb-meter{width:220px;height:16px;border-radius:99px;background:var(--line,#e3ddd0);overflow:hidden;box-shadow:inset 0 1px 2px rgba(0,0,0,.15)}" +
    ".mb-meter i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#7bd389,#2fa36b,#f5b700);transition:width .08s}" +
    ".mb-msg{margin:0;font-family:var(--f-display,inherit);font-weight:800;font-size:1.35rem;text-align:center;color:var(--ink,#1d2a44)}" +
    "html.bi .mb-msg .vi-t,html.bi .mb-ctl .vi-t{display:block;font-size:.8rem;font-weight:500;font-style:italic;color:var(--muted,#6b7280)}" +
    ".mb-word{margin:0;font-family:var(--f-display,inherit);font-weight:800;font-size:2.2rem;color:var(--lacquer,#b3261e);line-height:1}" +
    ".mb-ctl{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}" +
    ".mb-ctl .btn{font-size:1.05rem;padding:10px 18px;border-radius:14px}" +
    ".mb-ctl .mb-mic{font-size:1.35rem;padding:12px 26px;border-radius:99px}" +
    ".mb-mic.on{animation:mbRing 1s ease-out infinite}" +
    "@keyframes mbRing{0%{box-shadow:0 0 0 0 rgba(47,163,107,.6)}100%{box-shadow:0 0 0 18px rgba(47,163,107,0)}}" +
    "@media (prefers-reduced-motion:reduce){.mb-stage,.mb-stage *{animation:none!important;transition:none!important}}";
  document.head.appendChild(css);
})();
