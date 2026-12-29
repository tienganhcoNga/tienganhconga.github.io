/* Bảng vẽ ✏️ cho cô: nút nổi góc dưới trái trang chủ, mở bảng trắng (hoặc vẽ đè lên bài).
   Bút nhiều màu, cỡ nét, tẩy, gõ chữ (bấm chỗ nào gõ chỗ đó), dán emoji, hoàn tác, xoá hết.
   Chạy bằng chuột, ngón tay và bút iPad. Hình được giữ lại khi đóng/mở bảng. */
(function () {
  if (window.__board) return; window.__board = 1;
  var css = `
#bd-btn{position:fixed;left:14px;bottom:14px;z-index:9998;width:54px;height:54px;border-radius:50%;border:0;
  background:#ffcf33;box-shadow:0 4px 12px rgba(0,0,0,.25);font-size:26px;cursor:pointer}
#bd-btn:hover{transform:scale(1.08)}
#bd{position:fixed;right:16px;bottom:16px;width:min(640px,90vw);height:min(460px,75vh);min-width:300px;min-height:220px;z-index:9999;display:none;flex-direction:column;background:#fff;border:3px solid #6c4bd8;border-radius:14px;overflow:hidden;box-shadow:0 8px 28px rgba(0,0,0,.3)}
#bd.full{inset:0;width:auto!important;height:auto!important;left:0!important;top:0!important;border-radius:0}
#bd.full .grip,#bd.full .mv{display:none}
#bd .mv{cursor:move;font-size:22px;padding:0 6px;user-select:none;touch-action:none;color:#6c4bd8}
#bd .grip{position:absolute;right:0;bottom:0;width:30px;height:30px;cursor:nwse-resize;touch-action:none;
  background:linear-gradient(135deg,transparent 50%,#6c4bd8 50%,#6c4bd8 60%,transparent 60%,transparent 70%,#6c4bd8 70%,#6c4bd8 80%,transparent 80%)}
#bd.on{display:flex}#bd.glass{background:transparent}
#bd .bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 8px;background:#f3f0ff;
  box-shadow:0 2px 6px rgba(0,0,0,.15);font:600 15px 'Baloo 2',sans-serif}
#bd .bar button{min-width:40px;height:40px;border-radius:10px;border:2px solid #ddd;background:#fff;font-size:20px;cursor:pointer;padding:0 6px}
#bd .bar button.sel{border-color:#6c4bd8;box-shadow:0 0 0 2px #6c4bd8}
#bd .bar .c{width:34px;min-width:34px;height:34px;border-radius:50%}
#bd .bar .sp{flex:1}
#bd canvas{flex:1;touch-action:none;cursor:crosshair;display:block;width:100%;min-height:0}
#bd .tx{position:fixed;border:2px dashed #6c4bd8;outline:0;background:rgba(255,255,255,.85);font:700 32px 'Baloo 2',sans-serif;min-width:120px;padding:2px 6px}`;
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var COLORS = ['#222', '#e53935', '#1e88e5', '#43a047', '#fb8c00', '#8e24aa'];
  var SIZES = [[4, '•'], [9, '●'], [18, '⬤']];
  var STAMPS = ['⭐', '❤️', '🍎', '🐱', '🐶', '🌞', '🚗', '⚽', '➡️', '✅'];

  var btn = document.createElement('button'); btn.id = 'bd-btn'; btn.title = 'Bảng vẽ'; btn.textContent = '✏️';
  var box = document.createElement('div'); box.id = 'bd';
  var h = '<div class="bar"><span class="mv" title="Giữ để kéo bảng đi chỗ khác">🖊️</span>';
  COLORS.forEach(function (c, i) { h += '<button class="c' + (i ? '' : ' sel') + '" data-c="' + c + '" style="background:' + c + '"></button>'; });
  h += '<span style="width:8px"></span>';
  SIZES.forEach(function (s, i) { h += '<button data-s="' + s[0] + '"' + (i == 1 ? ' class="sel"' : '') + ' title="Cỡ nét">' + s[1] + '</button>'; });
  h += '<span style="width:8px"></span><button data-t="pen" class="sel" title="Bút">✏️</button><button data-t="erase" title="Tẩy">🧽</button><button data-t="text" title="Gõ chữ: bấm vào chỗ muốn viết">🔤</button>';
  h += '<select id="bd-st" title="Dán hình" style="height:40px;font-size:20px;border-radius:10px"><option value="">🖼️</option>' + STAMPS.map(function (e) { return '<option>' + e + '</option>'; }).join('') + '</select>';
  h += '<span class="sp"></span><button data-a="full" title="Phóng to / thu nhỏ">⛶</button><button data-a="glass" title="Vẽ đè lên bài / bảng trắng">📄</button><button data-a="undo" title="Hoàn tác">↩️</button><button data-a="clear" title="Xoá hết">🗑️</button><button data-a="close" title="Đóng">✖️</button></div><canvas></canvas><div class="grip" title="Kéo để đổi cỡ bảng"></div>';
  box.innerHTML = h;
  document.body.appendChild(btn); document.body.appendChild(box);

  var cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
  var color = COLORS[0], size = 9, tool = 'pen', stamp = '', hist = [], drawing = false, last = null;

  function snap() { hist.push(ctx.getImageData(0, 0, cv.width, cv.height)); if (hist.length > 40) hist.shift(); }
  function fit() {
    var r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    var w = Math.round(r.width * d), hh = Math.round(r.height * d);
    if (w === cv.width && hh === cv.height) return;
    var old = cv.width ? ctx.getImageData(0, 0, cv.width, cv.height) : null;
    cv.width = w; cv.height = hh; if (old) ctx.putImageData(old, 0, 0);
  }
  function pt(e) { var r = cv.getBoundingClientRect(), d = cv.width / r.width; return { x: (e.clientX - r.left) * d, y: (e.clientY - r.top) * d, d: d }; }
  function sel(attr, el) { box.querySelectorAll('[' + attr + ']').forEach(function (b) { b.classList.toggle('sel', b === el); }); }

  if (window.ResizeObserver) new ResizeObserver(function () { if (box.classList.contains('on')) fit(); }).observe(cv);
  /* Kéo bảng (🖊️) và đổi cỡ (góc ◢): giữ chuột (capture) nên thả ra ở đâu cũng dừng, không dính theo chuột. */
  function grab(el, onMove) {
    el.addEventListener('pointerdown', function (e) {
      if (box.classList.contains('full')) return;
      e.preventDefault(); var r = box.getBoundingClientRect(), sx = e.clientX, sy = e.clientY;
      box.style.left = r.left + 'px'; box.style.top = r.top + 'px'; box.style.right = box.style.bottom = 'auto';
      el.setPointerCapture(e.pointerId);
      function mv(m) { if (!m.buttons) return up(); onMove(r, m.clientX - sx, m.clientY - sy); }
      function up() { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); el.removeEventListener('lostpointercapture', up); fit(); }
      el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
    });
  }
  grab(box.querySelector('.mv'), function (r, dx, dy) {
    box.style.left = Math.min(innerWidth - 80, Math.max(0, r.left + dx)) + 'px';
    box.style.top = Math.min(innerHeight - 60, Math.max(0, r.top + dy)) + 'px';
  });
  grab(box.querySelector('.grip'), function (r, dx, dy) {
    box.style.width = Math.max(300, r.width + dx) + 'px'; box.style.height = Math.max(220, r.height + dy) + 'px';
  });
  function open() { box.classList.add('on'); fit(); }
  btn.onclick = open;
  window.addEventListener('resize', function () { if (box.classList.contains('on')) fit(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('on')) return;
    if (e.key === 'Escape' && !box.querySelector('.tx')) box.classList.remove('on');
    if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); undo(); }
  });
  function undo() { var s = hist.pop(); if (s) ctx.putImageData(s, 0, 0); }

  box.querySelector('.bar').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.c) { color = b.dataset.c; sel('data-c', b); if (tool === 'erase') { tool = 'pen'; sel('data-t', box.querySelector('[data-t=pen]')); } }
    else if (b.dataset.s) { size = +b.dataset.s; sel('data-s', b); }
    else if (b.dataset.t) { tool = b.dataset.t; stamp = ''; box.querySelector('#bd-st').value = ''; sel('data-t', b); }
    else if (b.dataset.a === 'undo') undo();
    else if (b.dataset.a === 'clear') { snap(); ctx.clearRect(0, 0, cv.width, cv.height); }
    else if (b.dataset.a === 'glass') { box.classList.toggle('glass'); b.classList.toggle('sel'); }
    else if (b.dataset.a === 'full') { box.classList.toggle('full'); b.classList.toggle('sel'); fit(); }
    else if (b.dataset.a === 'close') box.classList.remove('on');
  });
  box.querySelector('#bd-st').onchange = function () { stamp = this.value; if (stamp) { tool = 'stamp'; sel('data-t', null); } };

  cv.addEventListener('pointerdown', function (e) {
    var p = pt(e);
    if (tool === 'text') { e.preventDefault(); return addText(e, p); }
    snap();
    if (tool === 'stamp') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.font = (size * 7 * p.d) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(stamp, p.x, p.y); return;
    }
    drawing = true; last = p; cv.setPointerCapture(e.pointerId); line(p, p);
  });
  cv.addEventListener('pointermove', function (e) { if (!drawing) return; var p = pt(e); line(last, p); last = p; });
  ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { drawing = false; }); });
  function line(a, b) {
    ctx.globalCompositeOperation = tool === 'erase' ? 'destination-out' : 'source-over';
    ctx.strokeStyle = color; ctx.lineWidth = (tool === 'erase' ? size * 4 : size) * a.d;
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x + 0.01, b.y); ctx.stroke();
  }
  function addText(e, p) {
    var old = box.querySelector('.tx'); if (old) { old.blur(); return; }
    var fs = Math.max(24, size * 3.5);
    var t = document.createElement('div'); t.className = 'tx'; t.contentEditable = 'true';
    t.style.left = e.clientX + 'px'; t.style.top = (e.clientY - fs * 0.7) + 'px'; t.style.color = color; t.style.fontSize = fs + 'px';
    box.appendChild(t); setTimeout(function () { t.focus(); }, 0);
    var done = false;
    function commit() {
      if (done) return; done = true;
      var s = t.innerText.trim(), lines = s ? s.split('\n') : [];
      if (lines.length) {
        snap(); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = color;
        ctx.font = '700 ' + (fs * p.d) + "px 'Baloo 2',sans-serif"; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        lines.forEach(function (l, i) { ctx.fillText(l, p.x, p.y + i * fs * 1.2 * p.d); });
      }
      t.remove();
    }
    t.addEventListener('blur', commit);
    t.addEventListener('keydown', function (k) { if (k.key === 'Escape' || (k.key === 'Enter' && !k.shiftKey)) { k.preventDefault(); t.blur(); } });
  }
})();

/* Chuột sáng 🔦: vòng vàng phát sáng đi theo chuột, bấm thì loé vòng đỏ — để bé học online nhìn theo.
   Nút tròn ngay trên nút ✏️; nhớ bật/tắt. Theo được chuột cả trong khung bài (iframe cùng trang). */
(function () {
  if (window.__glow) return; window.__glow = 1;
  var st = document.createElement('style');
  st.textContent = '#gl-btn{position:fixed;left:14px;bottom:76px;z-index:9998;width:54px;height:54px;border-radius:50%;border:0;background:#fff;box-shadow:0 4px 12px rgba(0,0,0,.25);font-size:26px;cursor:pointer}' +
    '#gl-btn.on{background:#ffcf33}' +
    '#gl-dot{position:fixed;left:0;top:0;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;pointer-events:none;z-index:10000;display:none;' +
    'background:rgba(255,220,0,.35);border:3px solid rgba(255,190,0,.9);box-shadow:0 0 18px 6px rgba(255,210,0,.55)}' +
    '.gl-ring{position:fixed;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;border:4px solid #e53935;pointer-events:none;z-index:10000;animation:glr .5s ease-out forwards}' +
    '@keyframes glr{to{transform:scale(3.5);opacity:0}}';
  document.head.appendChild(st);
  var b = document.createElement('button'); b.id = 'gl-btn'; b.title = 'Chuột sáng (dạy online)'; b.textContent = '🔦';
  var dot = document.createElement('div'); dot.id = 'gl-dot';
  document.body.appendChild(b); document.body.appendChild(dot);
  var on = localStorage.getItem('glow') === '1';
  function set(v) { on = v; b.classList.toggle('on', on); dot.style.display = on ? 'block' : 'none'; localStorage.setItem('glow', on ? '1' : '0'); }
  set(on); b.onclick = function () { set(!on); };
  function move(x, y) { dot.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }
  function ring(x, y) { if (!on) return; var r = document.createElement('div'); r.className = 'gl-ring'; r.style.left = x + 'px'; r.style.top = y + 'px'; document.body.appendChild(r); setTimeout(function () { r.remove(); }, 550); }
  function hook(win, fr) {
    try {
      var d = win.document; if (d.__gl) return; d.__gl = 1;
      function off() { if (!fr) return [0, 0, 1]; var r = fr.getBoundingClientRect(), z = r.width / fr.offsetWidth || 1; return [r.left + fr.clientLeft * z, r.top + fr.clientTop * z, z]; } /* z: cỡ màn hình đang thu/phóng ở trang chủ */
      d.addEventListener('pointermove', function (e) { var o = off(); move(e.clientX * o[2] + o[0], e.clientY * o[2] + o[1]); }, true);
      d.addEventListener('pointerdown', function (e) { var o = off(); ring(e.clientX * o[2] + o[0], e.clientY * o[2] + o[1]); }, true);
    } catch (e) {}
  }
  hook(window, null);
  function scan() { document.querySelectorAll('iframe').forEach(function (f) { if (!f.__gl) { f.__gl = 1; f.addEventListener('load', function () { f.contentWindow.document.__gl = 0; hook(f.contentWindow, f); }); } hook(f.contentWindow, f); }); }
  scan(); new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
})();
