/* Nút "bấm tiếp đây": mỗi lúc chỉ MỘT nút kêu gọi hành động (CTA) được nhún và có vệt sáng (lớp .cta-now, kiểu ở course.css).
   - Nút CTA: nút chính màu đậm (.btn.primary, .sp-btn.go, .go-next), nút chọn cách học trong bài nói
     (👂 Listen → 🦜 Repeat → 🙈 By myself → 🌟 On stage: .sp-mode) và ô chọn trò chơi (.gtabs/.sk-gtabs .chip,
     chỉ khi bé chưa chọn trò nào; đã chọn thì nhường cho nút trong trò chơi).
   - Thứ tự: từ trái sang phải, từ trên xuống dưới. Bé bấm nút nào rồi thì nút đó thôi nhún, nút kế tiếp nhún.
   - Nút rời khỏi Unit/bài đang học (link sang Unit khác, bài khác) xếp sau cùng: chỉ nhún khi trong bài không còn nút nào khác
     (tức là ở bước cuối của Unit).
   - Đang mở sân khấu (On stage) hay hộp thoại thì chỉ xét các nút trong đó.
   - Bỏ qua phần của ba mẹ (🔒 Đáp án, 🗺️ Lộ trình, nút in) và nút bị khóa. */
(function () {
  var SEL = ".btn.primary, .sp-btn.go, .go-next, .sp-mode, .gtabs .chip, .sk-gtabs .chip";
  var SKIP = "#answers, #lo-trinh, .pin-box, .ans, .teach, #printCopy, .kn-pop";
  /* hình khen bay (mưa sao, chùm sao, hình bay lên) thêm vào rồi tự xoá: không cần dò lại nút */
  var FX = ".sk-confetti, .sp-confetti, .burst, .lg-fly";
  var cur = null, timer = null;

  function leaves(el) {
    if (el.tagName !== "A") return false;
    if (el.target === "_top") return true;
    var h = el.getAttribute("href") || "";
    return !el.hasAttribute("data-step-go") && h !== "#" && h !== "";
  }
  function shown(el) {
    if (el.disabled || el.hasAttribute("data-cta-done") || el.closest(SKIP)) return false;
    if (el.classList.contains("chip") && el.parentNode.querySelector('[aria-pressed="true"]')) return false;
    var r = el.getBoundingClientRect(); if (!r.width || !r.height) return false;
    return getComputedStyle(el).visibility !== "hidden";
  }
  function pick() {
    timer = null;
    var root = document.querySelector(".sk-stage, .sp-stage, [aria-modal='true']") || document;
    var y = window.scrollY || 0, list = Array.prototype.filter.call(root.querySelectorAll(SEL), shown).map(function (el) {
      var r = el.getBoundingClientRect(); return { el: el, top: r.top + y, mid: r.top + y + r.height / 2, left: r.left, out: leaves(el) };
    });
    /* cùng một hàng (lệch nhau dưới 24px) thì xét trái trước phải; khác hàng thì trên trước dưới */
    list.sort(function (a, b) { return a.out - b.out || (Math.abs(a.mid - b.mid) > 24 ? a.top - b.top : a.left - b.left); });
    var now = list.length ? list[0].el : null;
    if (now === cur) return;
    if (cur) cur.classList.remove("cta-now");
    cur = now; if (now) now.classList.add("cta-now");
  }
  function later(ms) { if (timer) clearTimeout(timer); timer = setTimeout(pick, ms || 150); }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(SEL);
    if (b) b.setAttribute("data-cta-done", "1");
    later(80); setTimeout(pick, 700);
  }, true);
  window.addEventListener("hashchange", function () { later(120); });
  window.addEventListener("resize", function () { later(250); });
  function start() {
    pick();
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var t = ms[i].target;
        if (ms[i].type === "attributes" && ms[i].attributeName === "class" && t === cur) continue;
        if (t.closest && t.closest(FX)) continue;
        if (ms[i].type === "childList" && Array.prototype.every.call(ms[i].addedNodes.length ? ms[i].addedNodes : ms[i].removedNodes, function (n) { return n.nodeType !== 1 || n.matches(FX); })) continue;
        return later(250);
      }
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden", "disabled", "aria-current"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
