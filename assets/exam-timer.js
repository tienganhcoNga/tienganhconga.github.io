/* ⏱️ Đồng hồ làm bài thi (dùng chung cho mọi trang đề thi)
   ExamTimer.mount(khung, { id:"de1", minutes:40 })
   - Cô chọn số phút (nút có sẵn hoặc − / +), bấm ▶ Bắt đầu, ⏸ Tạm dừng, ↺ Làm lại.
   - Khi chạy: đồng hồ nổi ở góc trên bên phải, cuộn trang vẫn thấy. Còn 5 phút: màu cam; còn 1 phút: màu đỏ.
   - Hết giờ: chuông 3 tiếng + thông báo "Hết giờ!". Đổi đề thì đồng hồ dừng và về số phút đã chọn.
   - Nhớ số phút cô chọn lần trước (localStorage lophoc.examMin). */
(function () {
  var CSS = '.xt{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;margin-top:12px}' +
    '.xt button{font:inherit;font-weight:800;border:2px solid var(--line,#ccd);background:var(--surface,#fff);color:inherit;border-radius:999px;padding:6px 12px;cursor:pointer}' +
    '.xt button:hover{border-color:var(--accent,#2a7a67)}' +
    '.xt .xt-min[aria-pressed=true]{background:var(--accent,#2a7a67);border-color:var(--accent,#2a7a67);color:#fff}' +
    '.xt .xt-go{background:#2a7a67;border-color:#2a7a67;color:#fff;font-size:1.05rem;padding:8px 18px}' +
    '.xt .xt-clock{font-family:var(--f-display,inherit);font-size:1.7rem;font-weight:800;min-width:4.2em;text-align:center;font-variant-numeric:tabular-nums}' +
    '.xt-float{position:fixed;top:10px;right:10px;z-index:9999;display:flex;align-items:center;gap:6px;padding:6px 8px 6px 14px;border-radius:999px;background:#1c2a36;color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.25);font-weight:800}' +
    '.xt-float[hidden]{display:none!important}.xt-float .xt-fc{font-size:1.5rem;font-variant-numeric:tabular-nums}' +
    '.xt-float button{font:inherit;border:0;border-radius:999px;background:rgba(255,255,255,.15);color:#fff;padding:4px 10px;cursor:pointer}' +
    '.xt-warn .xt-clock,.xt-float.xt-warn{color:#f59e0b}.xt-float.xt-warn{color:#fff;background:#c2620c}' +
    '.xt-end .xt-clock{color:#dc2626}.xt-float.xt-end{background:#dc2626;animation:xtp 1s infinite}' +
    '@keyframes xtp{50%{transform:scale(1.08)}}@media (prefers-reduced-motion:reduce){.xt-float.xt-end{animation:none}}' +
    '.xt-up{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45)}' +
    '.xt-up div{background:#fff;color:#1c2a36;border-radius:24px;padding:28px 36px;text-align:center;font-weight:800;font-size:1.6rem;box-shadow:0 10px 40px rgba(0,0,0,.3)}' +
    '.xt-up button{margin-top:14px;font:inherit;font-size:1.1rem;font-weight:800;border:0;border-radius:999px;padding:10px 24px;background:#2a7a67;color:#fff;cursor:pointer}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  var CHOICES = [15, 20, 30, 40, 45, 60];
  var T = null; /* đồng hồ đang gắn */

  function fmt(s) { s = Math.max(0, Math.ceil(s)); var m = Math.floor(s / 60), x = s % 60; return (m < 10 ? '0' : '') + m + ':' + (x < 10 ? '0' : '') + x; }
  /* Âm thanh phải "mở khóa" lúc cô bấm ▶ Bắt đầu (iPad/Chrome chặn tiếng nếu không có cú bấm) */
  var AC = null;
  function unlockAudio() {
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      var b = AC.createBuffer(1, 1, 22050), s = AC.createBufferSource(); s.buffer = b; s.connect(AC.destination); s.start(0);
    } catch (e) {}
  }
  /* Chuông reng: 1 tiếng chuông = nhiều âm bội tắt dần; reng 2 hồi, mỗi hồi 3 tiếng */
  function bell(A, t0) {
    [[1, .5], [2.76, .25], [5.4, .12], [8.93, .06]].forEach(function (h) {
      var o = A.createOscillator(), g = A.createGain(); o.type = 'sine'; o.frequency.value = 784 * h[0];
      o.connect(g); g.connect(A.destination);
      g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(h[1], t0 + .01);
      g.gain.exponentialRampToValueAtTime(.0001, t0 + 1.4); o.start(t0); o.stop(t0 + 1.5);
    });
  }
  function beep() {
    try {
      if (!AC) unlockAudio();
      var A = AC; if (A.state === 'suspended') A.resume();
      var n = A.currentTime + .05;
      [0, .35, .7, 1.8, 2.15, 2.5].forEach(function (t) { bell(A, n + t); });
    } catch (e) {}
    try { navigator.vibrate && navigator.vibrate([400, 150, 400, 150, 400, 600, 400, 150, 400, 150, 400]); } catch (e) {}
  }

  function mount(box, opt) {
    if (T) T.destroy();
    opt = opt || {};
    var min = opt.minutes || 40;
    try { var m0 = parseInt(localStorage.getItem('lophoc.examMin'), 10); if (m0 > 0) min = m0; } catch (e) {}
    var left = min * 60, endAt = 0, tick = null, running = false, pinned = false;

    var el = document.createElement('div'); el.className = 'xt'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Test timer');
    box.appendChild(el);
    var fl = document.createElement('div'); fl.className = 'xt-float'; fl.hidden = true;
    fl.innerHTML = '<span aria-hidden="true">⏱️</span><span class="xt-fc" aria-live="off"></span><button type="button" class="xt-fp"></button><button type="button" class="xt-fr" aria-label="Start again" title="Start again">↺</button>';
    document.body.appendChild(fl);

    function draw() {
      var warn = running || left < min * 60;
      el.innerHTML = '<span aria-hidden="true" style="font-size:1.4rem">⏱️</span>' +
        (running || left < min * 60 ? '' :
          CHOICES.map(function (c) { return '<button type="button" class="xt-min" data-m="' + c + '" aria-pressed="' + (c === min) + '">' + c + ' min</button>'; }).join('') +
          '<button type="button" class="xt-dn" aria-label="Take away 1 minute">−</button>') +
        '<span class="xt-clock" aria-live="polite">' + fmt(left) + '</span>' +
        (running || left < min * 60 ? '' : '<button type="button" class="xt-up1" aria-label="Add 1 minute">+</button>') +
        '<button type="button" class="xt-go">' + (running ? '⏸ Pause<span class="vi-t in" lang="vi">Tạm dừng</span>' : left < min * 60 && left > 0 ? '▶ Go on<span class="vi-t in" lang="vi">Chạy tiếp</span>' : left <= 0 ? '↺ Start again<span class="vi-t in" lang="vi">Làm lại</span>' : '▶ Start<span class="vi-t in" lang="vi">Bắt đầu</span>') + '</button>' +
        (warn && left > 0 ? '<button type="button" class="xt-rs">↺ Start again<span class="vi-t in" lang="vi">Làm lại</span></button>' : '<button type="button" class="xt-bell" aria-label="Test the bell" title="Test the bell">🔔</button>');
      paint();
    }
    function paint() {
      var c = el.querySelector('.xt-clock'); if (c) c.textContent = fmt(left);
      fl.querySelector('.xt-fc').textContent = fmt(left);
      fl.querySelector('.xt-fp').textContent = running ? '⏸' : '▶';
      fl.hidden = !running && !pinned && !(left > 0 && left < min * 60);
      var w = left <= 300 && left > 60, e = left <= 60;
      [el, fl].forEach(function (x) { x.classList.toggle('xt-warn', w); x.classList.toggle('xt-end', e); });
    }
    function setMin(m) { min = Math.max(1, Math.min(180, m)); left = min * 60; try { localStorage.setItem('lophoc.examMin', String(min)); } catch (e) {} draw(); }
    function start() { unlockAudio(); if (left <= 0) left = min * 60; running = true; endAt = Date.now() + left * 1000; tick = setInterval(step, 250); draw(); }
    function pause() { running = false; clearInterval(tick); left = Math.max(0, (endAt - Date.now()) / 1000); draw(); }
    function reset() { running = false; clearInterval(tick); left = min * 60; draw(); }
    function step() {
      left = (endAt - Date.now()) / 1000;
      if (left <= 0) { left = 0; running = false; clearInterval(tick); draw(); timeUp(); return; }
      paint();
    }
    function timeUp() {
      beep();
      var up = document.createElement('div'); up.className = 'xt-up'; up.setAttribute('role', 'alertdialog');
      up.innerHTML = '<div>⏰ Time\'s up!<br><span style="font-size:1rem;font-weight:600">Stop writing and check your answers.<span class="vi-t" lang="vi">Hết giờ! Dừng bút và bấm Check hoặc Submit nhé.</span></span><br><button type="button">OK</button></div>';
      document.body.appendChild(up);
      up.querySelector('button').onclick = function () { up.remove(); fl.hidden = true; };
      up.querySelector('button').focus();
    }
    function toggle() { running ? pause() : start(); }

    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.m) setMin(+b.dataset.m);
      else if (b.classList.contains('xt-dn')) setMin(min - 1);
      else if (b.classList.contains('xt-up1')) setMin(min + 1);
      else if (b.classList.contains('xt-rs')) { pinned = false; reset(); }
      else if (b.classList.contains('xt-bell')) { unlockAudio(); beep(); }
      else if (b.classList.contains('xt-go')) { if (left <= 0) reset(); else toggle(); }
    });
    fl.querySelector('.xt-fr').onclick = function () { pinned = true; reset(); }; /* ở nguyên chỗ, đồng hồ nổi vẫn hiện để bấm ▶ chạy lại */
    fl.querySelector('.xt-fp').onclick = function () { unlockAudio(); toggle(); };

    draw();
    T = { destroy: function () { clearInterval(tick); fl.remove(); el.remove(); T = null; } };
    return T;
  }
  window.ExamTimer = { mount: mount };
})();
