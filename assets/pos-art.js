/* Hình vị trí dùng chung cho trang Mầm non: POS("in" | "on" | "under" | "next to" | "behind" | "in front of" | "table")
   trả về một SVG nhỏ (quả bóng đỏ ở trong / trên / dưới / cạnh / sau / trước cái hộp), cao bằng cỡ chữ. */
window.POS = function (p) {
  var S = 'stroke="#1d2a44" stroke-width="4" stroke-linejoin="round"';
  var box = '<rect x="34" y="44" width="56" height="44" rx="3" fill="#d9a066" ' + S + '/><path d="M34 58 h56" stroke="#a0622d" stroke-width="3"/>';
  var ball = function (x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 12) + '" fill="#ef4b4b" ' + S + '/><path d="M' + (x - 5) + ' ' + (y - 5) + ' q4 -4 9 -2" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'; };
  var floor = '<path d="M4 90 h112" stroke="#9aa1ad" stroke-width="3" stroke-linecap="round"/>';
  var body = {
    "in": floor + '<path d="M34 44 l-12 -14 M90 44 l12 -14" ' + S + '/>' + ball(62, 42) + box,
    "on": floor + box + ball(62, 30),
    "under": floor + '<rect x="18" y="34" width="84" height="10" rx="3" fill="#c98a4b" ' + S + '/><path d="M26 44 v44 M94 44 v44" ' + S + ' stroke-width="6"/>' + ball(60, 76),
    "next to": floor + box.replace(/x="34"/, 'x="14"').replace(/M34 58 h56/, 'M14 58 h56') + ball(94, 76),
    "behind": floor + ball(82, 40, 13) + box,
    "in front of": floor + box + ball(62, 74, 15),
    "table": floor + '<rect x="14" y="34" width="92" height="11" rx="3" fill="#c98a4b" ' + S + '/><path d="M24 45 v43 M96 45 v43" ' + S + ' stroke-width="6"/>'
  }[p];
  return '<svg class="pos" viewBox="0 0 120 96" aria-hidden="true">' + body + '</svg>';
};
/* Tranh cảnh vị trí cho trò 📍 Where is it?: POS.scene(con/vật, vị trí, chỗ)
   Vẽ ĐÚNG con vật hay đồ vật đó nằm ĐÚNG vị trí so với chỗ đó, để bé nhìn là hiểu câu, không phải đoán.
   ví dụ POS.scene("🐈","on","box") = con mèo ngồi trên cái hộp; POS.scene("🐢","under","boat") = rùa bơi dưới thuyền.
   vị trí: in | on | under | next to | behind | in front of
   chỗ có vẽ sẵn: box, water, rock, boat, bed, chair, table, desk, bag, door, house, tree, bridge;
   chỗ khác ghi bằng emoji (ví dụ "🐄", "🧒") thì dùng emoji đó.
   Câu hỏi và mọi lựa chọn nên dùng CÙNG một con/vật, chỉ khác vị trí, để bé so hình. */
window.POS.scene = (function () {
  var K = 'stroke="#1d2a44" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var FONT = "font-family:'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";
  var FLOOR = '<path d="M4 90 h112" stroke="#b8bec8" stroke-width="3" stroke-linecap="round"/>';
  function E(c, x, y, s) { return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" text-anchor="middle" dy=".35em" style="' + FONT + '">' + c + "</text>"; }
  var at = null; /* chỗ con/vật được hỏi đang đứng: [x, y, cỡ] */
  function W(c, x, y, s) { at = [x, y, s]; return E(c, x, y, s); }
  /* Mũi tên chỉ vào con/vật đang được hỏi (chỉ hiện ở hình câu hỏi, xem CSS .pa).
     Thường chỉ từ trên xuống; khi ở dưới gầm (under) hay sát mép trên thì chỉ ngang. */
  function arrow(pos) {
    var x = at[0], y = at[1], h = at[2] / 2, top = y - h, d, k, A = ' fill="#e53935" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"';
    if (pos !== "under" && top >= 27) { d = "M" + x + " " + (top - 4) + " l-10 -11 h6 v-11 h8 v11 h6 z"; k = "pa-d"; }
    else if (x + h + 28 <= 119) { d = "M" + (x + h + 4) + " " + y + " l11 -10 v6 h13 v8 h-13 v6 z"; k = "pa-l"; }
    else { d = "M" + (x - h - 4) + " " + y + " l-11 -10 v6 h-13 v8 h13 v6 z"; k = "pa-r"; }
    return '<g class="pa ' + k + '"><path d="' + d + '"' + A + "/></g>";
  }
  function sit(surf, s) { return Math.round(surf - s * 0.46); } /* tâm emoji để emoji đứng trên mặt phẳng surf */
  function R(x, y, w, h, fill, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 2) + '" fill="' + fill + '" ' + K + "/>"; }
  function P(d, fill) { return '<path d="' + d + '" fill="' + (fill || "none") + '" ' + K + "/>"; }
  var SWIM = /🐟|🐠|🐡|🦈|🐳|🐋|🐙|🦑|🦀|🐢/;
  /* Mỗi chỗ: body = hình; top = [x, mặt trên]; under = [x, y, cỡ]; inn(who) = cảnh "ở trong"; ground:false = không vẽ sàn */
  var PLACE = {
    box: {
      body: P("M36 58 l10 -10 h46 l-10 10 z", "#ebb97f") + P("M82 58 l10 -10 v32 l-10 10 z", "#c48543") + R(36, 58, 46, 32, "#d9a066", 1) + '<path d="M59 58 v10" stroke="#a0622d" stroke-width="3"/>',
      top: [62, 53],
      inn: function (w) {
        return P("M46 48 l-4 -16 h46 l4 16 z", "#ebb97f") + P("M36 58 l10 -10 h46 l-10 10 z", "#6b4220") + W(w, 62, 52, 30) +
          P("M82 58 l10 -10 v32 l-10 10 z", "#c48543") + R(36, 58, 46, 32, "#d9a066", 1) + P("M36 58 l-12 -10 l8 -8 l14 8 z", "#ebb97f");
      }
    },
    water: {
      ground: false,
      body: P("M4 58 q14 -8 28 0 t28 0 t28 0 t28 0 V92 H4 z", "#8fd0f5"),
      inn: function (w) {
        var back = this.body;
        if (SWIM.test(w)) return back + W(w, 60, 76, 26) + '<circle cx="82" cy="66" r="3" fill="#fff" opacity=".8"/><circle cx="88" cy="60" r="2" fill="#fff" opacity=".8"/>';
        return back + W(w, 60, 52, 32) + P("M4 66 q14 -8 28 0 t28 0 t28 0 t28 0 V92 H4 z", "#4aa8e6");
      }
    },
    rock: {
      body: P("M28 90 Q22 64 42 54 Q62 44 82 52 Q100 62 94 90 Z", "#9aa3ad") + P("M46 62 q8 -6 16 -4", "none"),
      top: [62, 50],
      under: function (w) {
        return P("M22 90 l6 -18 h8 l4 18 z", "#7d8691") + P("M84 90 l4 -18 h8 l6 18 z", "#7d8691") + W(w, 60, 78, 30) +
          P("M18 70 Q16 48 40 38 Q62 30 84 36 Q106 46 102 70 Q60 62 18 70 Z", "#9aa3ad") + P("M44 48 q8 -6 16 -4", "none");
      }
    },
    boat: {
      ground: false,
      body: R(4, 66, 112, 26, "#8fd0f5", 6) + P("M22 54 H98 L88 70 H32 Z", "#e2574c") + P("M60 54 V18", "none") + P("M63 21 V50 H88 Z", "#ffffff"),
      top: [40, 54],
      under: [60, 82, 22]
    },
    bed: {
      body: '<path d="M16 64 V90 M104 64 V90" stroke="#6d4c41" stroke-width="5" stroke-linecap="round"/>' + R(8, 30, 10, 40, "#8d6e63", 3) + R(14, 48, 94, 12, "#fbf7ef", 4) + R(14, 59, 94, 6, "#a1887f", 2) + '<ellipse cx="30" cy="44" rx="11" ry="5" fill="#fff" ' + K + "/>",
      top: [70, 48],
      under: [60, 77, 22],
      inn: function (w) { return this.body + W(w, 31, 36, 22) + P("M40 40 H104 V60 H40 Z", "#7fb3e6"); }
    },
    chair: {
      body: '<path d="M42 64 V90 M76 64 V90" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>' + R(70, 20, 8, 42, "#c98a4b", 2) + R(36, 56, 44, 8, "#c98a4b", 2),
      top: [54, 56],
      under: [58, 78, 22]
    },
    table: {
      body: '<path d="M22 54 V90 M98 54 V90" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>' + R(12, 44, 96, 10, "#c98a4b", 3),
      top: [60, 44],
      under: [60, 74, 30]
    },
    desk: {
      body: '<path d="M22 54 V90 M98 54 V90" stroke="#546e7a" stroke-width="6" stroke-linecap="round"/>' + R(62, 54, 36, 12, "#90a4ae", 2) + R(12, 44, 96, 10, "#b0bec5", 3),
      top: [60, 44],
      under: [42, 76, 26]
    },
    bag: {
      body: P("M44 50 q16 -14 32 0", "none") + R(36, 50, 48, 40, "#e76f51", 12) + R(46, 68, 28, 14, "#c4553d", 5),
      top: [60, 48],
      inn: function (w) { return P("M44 50 q16 -14 32 0", "none") + W(w, 60, 48, 28) + R(36, 52, 48, 38, "#e76f51", 12) + R(46, 68, 28, 14, "#c4553d", 5); }
    },
    door: {
      body: R(38, 14, 44, 76, "#a0703c", 3) + R(44, 22, 32, 26, "#b9854d", 2) + R(44, 54, 32, 28, "#b9854d", 2) + '<circle cx="74" cy="52" r="3" fill="#ffd54f" ' + K + "/>",
      behind: [86, 52, 34]
    },
    house: {
      body: P("M18 48 L60 14 L102 48 Z", "#e2574c") + R(28, 46, 64, 44, "#f6d38b", 1) + R(40, 54, 40, 32, "#fff6d8", 3),
      inn: function (w) { return P("M18 48 L60 14 L102 48 Z", "#e2574c") + R(28, 46, 64, 44, "#f6d38b", 1) + R(40, 54, 40, 32, "#fff6d8", 3) + W(w, 60, 71, 30); }
    },
    tree: {
      body: R(54, 52, 12, 38, "#8d6e63", 2) + '<circle cx="60" cy="36" r="26" fill="#5cb85c" ' + K + '/><circle cx="42" cy="46" r="14" fill="#4caf50" ' + K + '/><circle cx="78" cy="46" r="14" fill="#4caf50" ' + K + "/>",
      top: [60, 12],
      behind: [84, 46, 32],
      inn: function (w) { return this.body + W(w, 60, 34, 24); }
    },
    bridge: {
      ground: false,
      body: R(4, 76, 112, 16, "#8fd0f5", 4) + P("M8 44 V90 H28 Q60 34 92 90 H112 V44 Z", "#bcaaa4") + R(4, 36, 112, 9, "#8d6e63", 2),
      top: [60, 36],
      under: [60, 76, 24]
    }
  };
  /* chỗ không vẽ sẵn: dùng emoji */
  function emojiPlace(c) { return { emoji: c, body: E(c, 60, sit(90, 52), 52), top: [56, 52], inn: function (w) { return E(c, 60, sit(90, 52), 52) + W(w, 60, 56, 24); } }; }
  return function (who, pos, where) {
    var pl = PLACE[where] || emojiPlace(where), s = 30, body = pl.body, out; at = [60, 50, 30];
    if (pos === "in") out = pl.inn ? pl.inn(who) : body + W(who, 60, 56, 24);
    else if (pos === "on") { var t = pl.top || [60, 40]; out = body + W(who, t[0], sit(t[1], s), s); }
    else if (pos === "under") out = typeof pl.under === "function" ? pl.under(who) : body + W(who, (pl.under || [60])[0], (pl.under || [0, 78])[1], (pl.under || [0, 0, 24])[2]);
    else if (pos === "next to") out = pl.emoji ? E(pl.emoji, 36, sit(90, 42), 42) + W(who, 86, sit(90, 42), 42) : '<g transform="translate(-26 0)">' + body + "</g>" + W(who, 94, sit(90, 32), 32);
    else if (pos === "behind") { var b = pl.behind || [80, 46, 30]; out = W(who, b[0], b[1], b[2]) + body; }
    else out = body + W(who, 66, sit(94, 36), 36); /* in front of */
    return '<svg class="pos scn" viewBox="0 0 120 96" aria-hidden="true">' + (pl.ground === false ? "" : FLOOR) + out + arrow(pos) + "</svg>";
  };
})();
(function () { var s = document.createElement("style"); s.textContent = ".pos{width:1.25em;height:1em;vertical-align:middle;overflow:visible}.pos.scn{width:2.6em;height:2.08em;overflow:hidden}.situ .big .pos.scn{width:2.9em;height:2.32em;background:var(--surface,#fff);border-radius:.18em;box-shadow:0 2px 0 rgba(0,0,0,.08)}.opt.ph .ic .pos.scn{width:3.3em;height:2.64em}.pos .pa{display:none}.situ .big .pos .pa{display:inline;animation:paB 1s ease-in-out infinite}@keyframes paB{50%{transform:translateY(3px)}}.situ .big .pos .pa-l{animation-name:paL}@keyframes paL{50%{transform:translateX(-3px)}}.situ .big .pos .pa-r{animation-name:paR}@keyframes paR{50%{transform:translateX(3px)}}@media (prefers-reduced-motion:reduce){.situ .big .pos .pa{animation:none}}"; document.head.appendChild(s); })();
