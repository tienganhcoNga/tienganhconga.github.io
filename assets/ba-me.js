/* 👪 Ba mẹ: Hỏi chuyện cùng con — tóm tắt, 3 câu hỏi và 5 từ chính dưới mỗi bài nói (cô duyệt 2026-12-29).
   Trang Tiếng Anh Mỹ thuật (người lớn tự học) thì là ✅ Check yourself, câu hỏi tiếng Anh, nghĩa ở nút Song ngữ.
   Dùng chung cho speaking.js và preschool.js. Nạp TRƯỚC hai file đó.
   Dữ liệu: assets/ba-me/<khối>_<trang>/<mã bài>.js = BA_ME("<mã bài>", { "Tên bài|Level|thứ tự": {s, q, w, e?} })
     s: tóm tắt tiếng Việt; w: [[hình, từ, nghĩa]]; q: [[câu hỏi, đáp án]]; Mỹ thuật: q: [[hỏi EN, đáp EN, hỏi VN, đáp VN]], e: tóm tắt EN.
     "thứ tự" = 0, bài trùng tên trùng Level trong cùng một file thì 1, 2…
   Lớp 4: Unit (lop-4_noi-unit), Ôn tập nói, Toán và Đọc nâng cao; Ôn tập nói đánh số sau khi prepL4/prepExam ghép xong bài.
   Sửa bài nói, đổi tên bài hay Level thì sửa luôn mục tương ứng rồi đổi VER. Bài không có mục nào thì nút không hiện. */
(function () {
  "use strict";
  var VER = "20261229l4";
  var ROOT = ((document.currentScript && document.currentScript.src) || "").replace(/[^\/]*$/, "") + "ba-me/";
  var P = location.pathname.replace(/\/+$/, "").split("/"), PAGE = (P[P.length - 2] || "") + "_" + (P[P.length - 1] || "").replace(/\.html?$/i, "");
  var ADULT = /^my-thuat_/.test(PAGE), DATA = {}, ASK = {}, OPEN = false;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var vt = function (s) { return '<span class="vi-t in" lang="vi">' + esc(s) + "</span>"; };
  function body(d) {
    var w = d.w.map(function (x) { return '<span class="bm-w"><span aria-hidden="true">' + x[0] + "</span> <b lang=\"en\">" + esc(x[1]) + "</b> " + (ADULT ? vt(x[2]) : esc(x[2])) + "</span>"; }).join("");
    if (ADULT) return '<details data-no-vi class="bm"' + (OPEN ? " open" : "") + '><summary>✅ Check yourself' + vt("Tự kiểm tra") + '</summary><div class="bm-in">' +
      "<ol>" + d.q.map(function (q) { return "<li>" + esc(q[0]) + vt(q[2]) + '<details class="bm-a"><summary>Show answer' + vt("Xem đáp án") + "</summary>" + esc(q[1]) + vt(q[3]) + "</details></li>"; }).join("") + "</ol>" +
      '<p class="bm-h">Key words' + vt("Từ chính") + '</p><p class="bm-ws">' + w + "</p>" +
      '<details class="bm-a"><summary>Main idea' + vt("Ý chính") + "</summary>" + esc(d.e) + vt(d.s) + "</details></div></details>";
    return '<details data-no-vi class="bm" lang="vi"' + (OPEN ? " open" : "") + '><summary>👪 Ba mẹ: hỏi chuyện cùng con</summary><div class="bm-in">' +
      '<p><b>Bài kể về:</b> ' + esc(d.s) + "</p>" +
      '<p class="bm-h">Hỏi con (trả lời tiếng Việt cũng được)</p><ol>' + d.q.map(function (q) { return "<li>" + esc(q[0]) + ' <i>(' + esc(q[1]) + ")</i></li>"; }).join("") + "</ol>" +
      '<p class="bm-h">Từ chính</p><p class="bm-ws">' + w + "</p>" +
      '<p class="bm-n">Con trả lời được 1–2 câu là tốt rồi. Câu nào chưa biết, cô sẽ dạy trên lớp.</p></div></details>';
  }
  function fillAll() {
    Array.prototype.forEach.call(document.querySelectorAll(".bm-slot"), function (el) {
      var D = DATA[el.getAttribute("data-id")]; if (!D) return;
      var d = D[el.getAttribute("data-key")]; if (d) el.outerHTML = body(d); else el.remove();
    });
  }
  window.BA_ME = function (id, o) { DATA[id] = o; fillAll(); };
  function need(id) {
    if (ASK[id]) return; ASK[id] = 1;
    var s = document.createElement("script"); s.src = ROOT + (PAGE === "lop-4_noi-unit" && /^t\d/.test(id) ? "lop-4_doc-nang-cao" /* bài nói theo truyện, nhúng qua noi-unit */ : PAGE) + "/" + encodeURIComponent(id) + ".js?v=" + VER;
    s.onload = function () { s.remove(); }; s.onerror = function () { s.remove(); ASK[id] = 0; };
    document.head.appendChild(s);
  }
  document.addEventListener("toggle", function (e) { if (e.target.classList && e.target.classList.contains("bm")) OPEN = e.target.open; }, true);
  /* đánh số bài theo thứ tự trong file, gọi trước khi trang xếp lại bài */
  function mark(list) {
    var n = {}; (list || []).forEach(function (t) { var k = (t.title || t.t) + "|" + (t.level || ""); n[k] = n[k] || 0; t.bmKey = k + "|" + n[k]++; });
  }
  function html(id, t) {
    if (!t || !t.bmKey) return "";
    var D = DATA[id]; if (D) return D[t.bmKey] ? body(D[t.bmKey]) : "";
    need(id); return '<div class="bm-slot" data-id="' + esc(id) + '" data-key="' + esc(t.bmKey) + '"></div>';
  }
  var css = document.createElement("style");
  css.textContent = ".bm{margin:18px 0 4px;border:1px solid var(--line,#d5dfda);border-radius:14px;font-size:.98rem;text-align:left}" +
    ".bm>summary{cursor:pointer;padding:10px 14px;font-weight:600;color:var(--muted,#5b6b66)}.bm-in{padding:0 16px 12px;line-height:1.55}.bm-in p{margin:6px 0}.bm-in ol{margin:4px 0 8px;padding-left:1.4em}.bm-in li{margin:4px 0}" +
    ".bm-in i{color:var(--muted,#5b6b66)}.bm-h{font-weight:700}.bm-ws{display:flex;flex-wrap:wrap;gap:6px 16px}.bm-n{color:var(--muted,#5b6b66);font-size:.92rem}.bm-a{margin:2px 0}.bm-a summary{cursor:pointer;color:var(--accent,#2b6f9c)}";
  document.head.appendChild(css);
  window.LopHocBaMe = { mark: mark, html: html };
})();
