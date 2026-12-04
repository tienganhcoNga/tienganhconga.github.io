/* Cờ các nước vẽ bằng SVG thay cho emoji lá cờ (Windows 10 hiện 🇻🇳 thành chữ "VN").
   Nạp file này ở mọi trang tiếng Anh: tự đổi mọi emoji cờ trên trang (kể cả phần trang tự vẽ sau) thành hình vẽ.
   Thêm nước mới: thêm mã 2 chữ vào F. Cô dặn 2026-12-05: "đổi hết cờ sang hình vẽ". */
(function () {
  function star(cx, cy, r, rot) {
    var p = [], a0 = (rot || 0) - Math.PI / 2;
    for (var i = 0; i < 10; i++) { var rr = i % 2 ? r * 0.382 : r, a = a0 + i * Math.PI / 5; p.push((cx + rr * Math.cos(a)).toFixed(2) + "," + (cy + rr * Math.sin(a)).toFixed(2)); }
    return p.join(" ");
  }
  function S(fill, pts) { return '<polygon fill="' + fill + '" points="' + pts + '"/>'; }
  function R(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>'; }
  /* lá cờ Anh trong khung 60x30 */
  var UJ = R(0, 0, 60, 30, "#012169") +
    '<path d="M0,0 60,30 M60,0 0,30" stroke="#fff" stroke-width="6"/>' +
    '<path d="M0,0 60,30 M60,0 0,30" stroke="#C8102E" stroke-width="2"/>' +
    '<path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/>' +
    '<path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/>';
  var F = {
    VN: [30, 20, R(0, 0, 30, 20, "#DA251D") + S("#FFDD00", star(15, 10.5, 6))],
    GB: [60, 30, UJ],
    US: [38, 20, (function () { var s = R(0, 0, 38, 20, "#fff"); for (var i = 0; i < 7; i++) s += R(0, i * 20 / 6.5, 38, 20 / 13, "#B22234"); s += R(0, 0, 16, 20 * 7 / 13, "#3C3B6E"); for (var y = 0; y < 4; y++) for (var x = 0; x < 5; x++) s += '<circle cx="' + (1.8 + x * 3.1 + (y % 2) * 1.5) + '" cy="' + (1.6 + y * 2.6) + '" r=".6" fill="#fff"/>'; return s; })()],
    JP: [30, 20, R(0, 0, 30, 20, "#fff") + '<circle cx="15" cy="10" r="6" fill="#BC002D"/>'],
    TH: [30, 20, R(0, 0, 30, 20, "#A51931") + R(0, 3.33, 30, 13.33, "#F4F5F8") + R(0, 6.67, 30, 6.67, "#2D2A4A")],
    AU: [60, 30, R(0, 0, 60, 30, "#012169") + '<svg x="0" y="0" width="30" height="15" viewBox="0 0 60 30">' + UJ + "</svg>" + S("#fff", star(15, 23, 4.2)) + S("#fff", star(45, 7, 2)) + S("#fff", star(38, 14, 2)) + S("#fff", star(52, 12, 2)) + S("#fff", star(45, 25, 2))],
    MY: [56, 28, (function () { var s = ""; for (var i = 0; i < 14; i++) s += R(0, i * 2, 56, 2, i % 2 ? "#fff" : "#CC0001"); return s + R(0, 0, 28, 16, "#010066") + '<circle cx="11" cy="8" r="6" fill="#FFCC00"/><circle cx="13" cy="8" r="5" fill="#010066"/>' + S("#FFCC00", star(21, 8, 4)); })()],
    SG: [30, 20, R(0, 0, 30, 20, "#fff") + R(0, 0, 30, 10, "#EF3340") + '<circle cx="7.5" cy="5" r="3.6" fill="#fff"/><circle cx="9" cy="5" r="3.6" fill="#EF3340"/>' +
      [[12, 2.6], [14.2, 4.2], [13.4, 6.8], [10.6, 6.8], [9.8, 4.2]].map(function (p) { return S("#fff", star(p[0], p[1], 0.9)); }).join("")],
    CN: [30, 20, R(0, 0, 30, 20, "#EE1C25") + S("#FFFF00", star(5, 5, 3)) + S("#FFFF00", star(10, 2, 1)) + S("#FFFF00", star(12, 4, 1)) + S("#FFFF00", star(12, 7, 1)) + S("#FFFF00", star(10, 9, 1))],
    KR: [30, 20, R(0, 0, 30, 20, "#fff") + '<circle cx="15" cy="10" r="5" fill="#003478"/><path d="M10,10a5,5 0 0 1 10,0a2.5,2.5 0 0 1-5,0a2.5,2.5 0 0 0-5,0z" fill="#CD2E3A"/>' +
      '<g stroke="#000" stroke-width="1.1"><path d="M4,4.5l3,-2.2M4.7,5.6l3,-2.2M5.4,6.7l3,-2.2"/><path d="M22.6,13.3l3,2.2M23.3,12.2l3,2.2M24,11.1l3,2.2"/><path d="M22.6,6.7l3,-2.2M23.3,7.8l3,-2.2M24,8.9l3,-2.2"/><path d="M4,15.5l3,2.2M4.7,14.4l3,2.2M5.4,13.3l3,2.2"/></g>'],
    FR: [30, 20, R(0, 0, 10, 20, "#002395") + R(10, 0, 10, 20, "#fff") + R(20, 0, 10, 20, "#ED2939")],
    IN: [30, 20, R(0, 0, 30, 20, "#fff") + R(0, 0, 30, 6.67, "#FF9933") + R(0, 13.33, 30, 6.67, "#138808") + '<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".7"/><circle cx="15" cy="10" r=".7" fill="#000080"/>'],
    KH: [30, 20, R(0, 0, 30, 20, "#032EA1") + R(0, 5, 30, 10, "#E00025") + '<path d="M9,13.5h12v-1.5h-1v-2h-1v-2h-1.2l-.8-2.5-1,-1.5-1,1.5-.8,2.5h-1.2v2h-1v2h-1z" fill="#fff"/>'],
    LA: [30, 20, R(0, 0, 30, 20, "#CE1126") + R(0, 5, 30, 10, "#002868") + '<circle cx="15" cy="10" r="4" fill="#fff"/>']
  };
  var A = 0x1F1E6, RE = /[\u{1F1E6}-\u{1F1FF}]{2}/gu;
  function code(e) { var c = Array.from(e); return String.fromCharCode(65 + c[0].codePointAt(0) - A) + String.fromCharCode(65 + c[1].codePointAt(0) - A); }
  function svg(e) {
    var k = code(e), f = F[k];
    if (!f) return null;
    return '<svg class="flag-svg" viewBox="0 0 ' + f[0] + " " + f[1] + '" role="img" aria-label="' + k + ' flag" style="height:.82em;width:auto;vertical-align:-.08em;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,.18);display:inline-block">' + f[2] + "</svg>";
  }
  window.FlagSVG = svg;
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE|NOSCRIPT)$/;
  function fix(root) {
    if (!root) return;
    if (root.nodeType === 3) { one(root); return; }
    if (root.nodeType !== 1 || SKIP.test(root.nodeName)) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), list = [], n;
    while ((n = w.nextNode())) { RE.lastIndex = 0; if (RE.test(n.nodeValue)) list.push(n); }
    list.forEach(one);
  }
  function one(t) {
    var p = t.parentNode; if (!p || SKIP.test(p.nodeName) || p.closest && p.closest("svg")) return;
    var s = t.nodeValue; RE.lastIndex = 0; if (!RE.test(s)) return;
    var html = s.replace(/[&<>]/g, function (c) { return c === "&" ? "&amp;" : c === "<" ? "&lt;" : "&gt;"; }).replace(RE, function (e) { return svg(e) || e; });
    var box = document.createElement("span"); box.innerHTML = html;
    var frag = document.createDocumentFragment(); while (box.firstChild) frag.appendChild(box.firstChild);
    p.replaceChild(frag, t);
  }
  function start() {
    fix(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "characterData") fix(m.target);
        else for (var i = 0; i < m.addedNodes.length; i++) fix(m.addedNodes[i]);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
