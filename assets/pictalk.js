/* 🎨 Picture talk (Mầm non): MỘT mẫu câu, bé bấm hình trong chủ đề đang học để thay từ vào câu, máy đọc mẫu.
   Dữ liệu mẫu câu: assets/vocab/mau-giao-pat.js (window.PICTALK = { a2:[{en:"Look! {x}!", vi:"Nhìn kìa! {x}!", fills:[{w,en,vi}]}] }).
   Dùng:  PicTalk.html({ units:["a2","a3"], words:{a2:[[hình,từ,…]]}, icon:function(hinh){return html;} })
   - units: các Unit được chọn (nhiều Unit thì hiện nút chọn Unit, mặc định Unit cuối).
   - icon: hàm đổi hình (emoji, "i:…svg", "pos:…") thành HTML của trang. */
(function () {
  var D = window.PICTALK || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ST = { box: 0, opt: null, u: null, p: 0, k: 0 };
  var css = document.createElement("style");
  css.textContent = ".pt{margin:14px 0;padding:12px;border-radius:16px;background:rgba(30,136,229,.07)}" +
    ".pt-head{font-size:1.05em;margin-bottom:8px}.pt-row{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}" +
    ".pt-chip{border:2px solid #d5dde5;background:#fff;border-radius:999px;padding:5px 12px;font:inherit;font-weight:700;cursor:pointer}" +
    ".pt-chip[aria-pressed=true]{border-color:#1E88E5;background:#E3F2FD}" +
    ".pt-say{display:flex;align-items:center;gap:14px;width:100%;border:3px solid #1E88E5;background:#fff;border-radius:16px;padding:10px 14px;font:inherit;text-align:left;cursor:pointer;margin-bottom:10px}" +
    ".pt-big{font-size:3.2em;line-height:1;min-width:1.2em;text-align:center}.pt-big img,.pt-pic img{height:1.2em!important;width:auto!important;max-width:none!important}" +
    ".pt-s{flex:1}.pt-en{display:block;font-size:1.5em;font-weight:800}.pt-en b{color:#E53935}.pt-ear{font-size:1.6em}" +
    ".pt-grid{display:flex;flex-wrap:wrap;gap:8px}" +
    ".pt-pic{font-size:2em;line-height:1;width:1.9em;height:1.9em;display:grid;place-items:center;border:2px solid #d5dde5;background:#fff;border-radius:14px;cursor:pointer;padding:0}" +
    ".pt-pic[aria-pressed=true]{border-color:#E53935;box-shadow:0 0 0 3px rgba(229,57,53,.25);transform:scale(1.08)}";
  document.head.appendChild(css);
  var BOXES = {};

  function say(t) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices().filter(function (x) { return /^en[-_]/i.test(x.lang); });
    if (v.length) u.voice = v.filter(function (x) { return /en[-_]US/i.test(x.lang); })[0] || v[0];
    u.lang = "en-US"; u.rate = 0.85; speechSynthesis.speak(u);
  }
  var put = function (fr, x) { return fr.replace("{x}", x); };
  var plain = function (h) { return String(h).replace(/<[^>]+>/g, ""); };

  function has(units) { return (units || []).some(function (id) { return D[id] && D[id].length; }); }

  function picOf(b, w) {
    var list = b.opt.words[b.u] || [];
    for (var i = 0; i < list.length; i++) if (list[i][1] === w) return b.opt.icon(list[i][0]);
    return "";
  }
  function body(b) {
    var P = D[b.u] || [], pat = P[b.p] || P[0], f = pat.fills[b.k] || pat.fills[0];
    var units = b.opt.units.filter(function (id) { return D[id] && D[id].length; });
    var h = "";
    if (units.length > 1) h += '<div class="pt-row pt-units">' + units.map(function (id) {
      var u = (b.opt.meta && b.opt.meta[id]) || {};
      return '<button class="pt-chip" type="button" data-pt="u" data-v="' + id + '" aria-pressed="' + (id === b.u) + '">' + (u.ic || "") + " " + esc(u.en || id) + "</button>";
    }).join("") + "</div>";
    h += '<div class="pt-row pt-pats">' + P.map(function (p, k) {
      return '<button class="pt-chip pt-pat" type="button" data-pt="p" data-v="' + k + '" aria-pressed="' + (k === b.p) + '">' + esc(p.en.replace(/^\{x\}/, "").replace(/\{x\}/, "___").length > 3 ? put(p.en, "___") : put(p.en, p.fills[0].en)) + "</button>";
    }).join("") + "</div>";
    h += '<button class="pt-say" type="button" data-pt="say"><span class="pt-big" aria-hidden="true">' + picOf(b, f.w) + '</span><span class="pt-s"><span class="pt-en">' +
      put(esc(pat.en), "<b>" + esc(f.en) + "</b>") + '</span><span class="vi-t" lang="vi">' + esc(put(pat.vi, f.vi)) + "</span></span><span class=\"pt-ear\" aria-hidden=\"true\">🔊</span></button>";
    h += '<div class="pt-grid">' + pat.fills.map(function (x, k) {
      return '<button class="pt-pic" type="button" data-pt="k" data-v="' + k + '" aria-pressed="' + (k === b.k) + '" aria-label="' + esc(x.w) + '">' + picOf(b, x.w) + "</button>";
    }).join("") + '<button class="pt-pic pt-dice" type="button" data-pt="dice" aria-label="Surprise me">🎲</button></div>';
    return h;
  }
  function sentence(b) { var pat = D[b.u][b.p], f = pat.fills[b.k]; return put(pat.en, f.en); }

  window.PicTalk = {
    has: has,
    html: function (opt) {
      if (!has(opt.units)) return "";
      var id = "pt" + (++ST.box), us = opt.units.filter(function (u) { return D[u] && D[u].length; });
      var b = BOXES[id] = { opt: opt, u: opt.start && D[opt.start] ? opt.start : us[us.length - 1], p: 0, k: 0 };
      return '<div class="pt" id="' + id + '"><div class="pt-head">🎨 <b>Picture talk</b><span class="vi-t in" lang="vi"> Bấm hình để đổi từ trong câu</span></div><div class="pt-in">' + body(b) + "</div></div>";
    }
  };

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-pt]"); if (!t) return;
    var box = t.closest(".pt"), b = box && BOXES[box.id]; if (!b) return;
    var a = t.getAttribute("data-pt"), v = t.getAttribute("data-v"), speakNow = true;
    if (a === "u") { b.u = v; b.p = 0; b.k = 0; speakNow = false; }
    if (a === "p") { b.p = +v; b.k = 0; }
    if (a === "k") b.k = +v;
    if (a === "dice") { var n = D[b.u][b.p].fills.length, k = b.k; if (n > 1) while (k === b.k) k = Math.floor(Math.random() * n); b.k = k; }
    box.querySelector(".pt-in").innerHTML = body(b);
    if (speakNow) say(plain(sentence(b)));
    /* báo cho trang: bé vừa chọn từ nào trong nhóm từ nào, để bài nói bên dưới đổi theo */
    if (a === "k" || a === "dice") { var pt = D[b.u][b.p]; document.dispatchEvent(new CustomEvent("pictalk", { detail: { word: pt.fills[b.k].en, set: pt.fills.map(function (x) { return x.en; }) } })); }
  });
})();
