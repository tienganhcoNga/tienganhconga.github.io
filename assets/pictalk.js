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
    ".pt-head{display:flex;align-items:center;gap:6px;width:100%;font:inherit;font-size:1.05em;margin:0;padding:2px 0;border:0;background:none;text-align:left;cursor:pointer;color:inherit}" +
    ".pt-car{margin-left:auto;font-size:1.4em;padding:0 6px;line-height:1;transition:transform .2s}.pt.shut .pt-car{transform:rotate(-90deg)}.pt.shut .pt-in{display:none}.pt-in{margin-top:8px}" +
    ".pt-more{border-style:dashed;padding:5px 10px}.pt-row{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}" +
    ".pt-chip{border:2px solid #d5dde5;background:#fff;border-radius:999px;padding:5px 12px;font:inherit;font-weight:700;cursor:pointer}" +
    ".pt-chip[aria-pressed=true]{border-color:#1E88E5;background:#E3F2FD}" +
    ".pt-say{display:flex;align-items:center;gap:14px;width:100%;border:3px solid #1E88E5;background:#fff;border-radius:16px;padding:10px 14px;font:inherit;text-align:left;cursor:pointer;margin-bottom:10px}" +
    ".pt-big{font-size:3.2em;line-height:1;min-width:1.2em;text-align:center}.pt-big img,.pt-pic img{height:1.2em!important;width:auto!important;max-width:none!important}" +
    ".pt-s{flex:1}.pt-en{display:block;font-size:1.5em;font-weight:800}.pt-en b{color:#E53935}.pt-ear{font-size:1.6em}" +
    ".pt-grid{display:flex;flex-wrap:wrap;gap:8px}" +
    ".pt-pic{font-size:2em;line-height:1;width:1.9em;height:1.9em;display:grid;place-items:center;border:2px solid #d5dde5;background:#fff;border-radius:14px;cursor:pointer;padding:0}" +
    ".pt-pic[aria-pressed=true]{border-color:#E53935;box-shadow:0 0 0 3px rgba(229,57,53,.25);transform:scale(1.08)}" +
    /* minh họa sinh động (cô dặn 2026-12-15): hình to trong vòng tròn màu, nhún nhảy; ô chọn hình to hơn */
    ".pt-big{font-size:4.2em!important;width:1.5em;height:1.5em;display:grid;place-items:center;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#ffe9a8 60%,#ffd166);box-shadow:0 6px 14px -6px rgba(0,0,0,.35);animation:ptBob 2.2s ease-in-out infinite;flex:none}" +
    ".pt-big img,.pt-big .ani{height:1em!important;width:1em!important}" +
    "@keyframes ptBob{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-6px) rotate(-4deg)}60%{transform:translateY(0) rotate(3deg)}}" +
    ".pt-say{min-height:120px}" +
    ".pt-pic{font-size:2.6em!important}.pt-pic img,.pt-pic .ani{height:1em!important;width:1em!important}" +
    ".pt-pic:hover{transform:translateY(-3px) scale(1.06)}" +
    ".pt-scn{display:flex;align-items:flex-end;gap:2px;flex:none;padding:6px 10px 4px;border-radius:20px;background:linear-gradient(#e3f4ff,#fdf6e3)}" +
    ".pt-kid{font-size:3.2em;line-height:1;animation:ptKid 1.8s ease-in-out infinite}.pt-kid img,.pt-cue img{height:1em!important;width:1em!important}" +
    ".pt-cue{font-size:1.9em;line-height:1;align-self:flex-start;background:#fff;border-radius:50%;width:1.5em;height:1.5em;display:grid;place-items:center;box-shadow:0 2px 6px rgba(0,0,0,.15);animation:ptPop 1.8s ease-in-out infinite}" +
    ".pt-place{font-size:3.4em;line-height:1;position:relative;align-self:center;animation:ptPop 2.2s ease-in-out infinite}.pt-place img{height:1em!important;width:1em!important}" +
    ".pt-place.neg::after{content:'';position:absolute;inset:-6%;border:6px solid #E53935;border-radius:50%;background:linear-gradient(45deg,transparent 46%,#E53935 46%,#E53935 54%,transparent 54%)}" +
        ".pt-big.neg{position:relative}.pt-big.neg::after{content:'';position:absolute;inset:12%;border:6px solid #E53935;border-radius:50%;background:linear-gradient(45deg,transparent 46%,#E53935 46%,#E53935 54%,transparent 54%)}" +
    ".pt-art{flex:none;width:min(220px,38vw);aspect-ratio:1;border-radius:20px;overflow:hidden;box-shadow:0 6px 16px -8px rgba(0,0,0,.4);animation:ptIn .45s ease}.pt-art img{width:100%;height:100%;object-fit:cover;display:block}" +
    "@keyframes ptIn{from{transform:scale(.85);opacity:0}}" +
        "@keyframes ptKid{50%{transform:translateY(-4px)}}@keyframes ptPop{50%{transform:scale(1.15)}}" +
    "@media (prefers-reduced-motion:reduce){.pt-big,.pt-kid,.pt-cue{animation:none}}";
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

  /* nghĩa tiếng Việt của mọi từ trong Unit (kho từ: [hình, từ, nghĩa]) */
  function viOf(b) { var o = {}; (b.opt.words[b.u] || []).forEach(function (w) { if (w[1] && w[2]) o[String(w[1]).toLowerCase()] = w[2]; }); return o; }
  function has(units) { return (units || []).some(function (id) { return D[id] && D[id].length; }); }

  function picOf(b, w) {
    var list = b.opt.words[b.u] || [];
    for (var i = 0; i < list.length; i++) if (list[i][1] === w) return b.opt.icon(list[i][0]);
    return "";
  }
  /* Tranh cảnh cho câu (cô dặn 2026-12-15: "có hình minh họa nhìn được, học người ta"): bạn nhỏ + bong bóng hành động + hình chính;
     câu phủ định thì gạch chéo hình, câu hỏi thì có dấu hỏi. Tự đoán theo chữ trong câu, mọi Unit đều có. */
  var CUE = [[/\b(see|look|watch)\b/, "👀"], [/\bsmell/, "🌸"], [/\b(hear|listen|sing|song)\b/, "🎵"], [/\b(eat|chew|hungry|yummy|lunch|breakfast|dinner)\b/, "😋"],
    [/\b(drink|thirsty)\b/, "🥤"], [/\b(like|love|favou?rite)\b/, "❤️"], [/\bclap/, "👏"], [/\b(walk|run|jump|hop|swim|climb|fly|dance|stomp|kick)\b/, "💨"],
    [/\b(good morning|hello|hi|bye|good night)\b/, "👋"], [/\b(count|how many|how old)\b/, "🔢"], [/\b(touch|point|show me)\b/, "👆"], [/\b(wear|put on)\b/, "✨"],
    [/\b(play|let's)\b/, "🎉"], [/\b(says|say)\b/, "💬"], [/\b(have|has|got)\b/, "🤲"], [/\b(want|please)\b/, "🙏"], [/\b(sleep|nap|tired)\b/, "💤"], [/\b(wash|brush|clean)\b/, "💧"]];
  /* Tranh vẽ riêng cho câu (fill.img, ví dụ "pt/a4-eyes.webp" trong assets/img/) thay cho tranh ghép */
  var ART = (function () { var sc = document.querySelector('script[src*="pictalk.js"]'); return sc ? sc.getAttribute("src").replace(/pictalk\.js.*$/, "img/") : "../assets/img/"; })();
  var PLACE = [[/\b(home|house)\b/, "🏠"], [/\bschool\b/, "🏫"], [/\bpark\b/, "🌳"], [/\bzoo\b/, "🦁"], [/\bmarket\b/, "🛒"], [/\b(beach|sea)\b/, "🏖️"],
    [/\bfarm\b/, "🚜"], [/\bgarden\b/, "🌷"], [/\bkitchen\b/, "🍳"], [/\bbathroom\b/, "🛁"], [/\bbedroom\b/, "🛏️"], [/\bhospital\b/, "🏥"], [/\b(shop|store)\b/, "🏪"], [/\blibrary\b/, "📚"]];
  function scene(b, text, pic) {
    var t = text.toLowerCase(), cue = "✨", neg = /n't\b|\bnot\b|\bno\b/.test(t), q = /\?\s*$/.test(text);
    var place = null;
    for (var j = 0; j < PLACE.length; j++) if (PLACE[j][0].test(t)) { place = PLACE[j][1]; break; }
    for (var i = 0; i < CUE.length; i++) if (CUE[i][0].test(t)) { cue = CUE[i][1]; break; }
    /* câu có chỗ chốn ("Grandpa isn't home."): hiện chỗ đó, phủ định thì gạch chỗ đó chứ không gạch người */
    if (place) { var I0 = b.opt.icon; return '<span class="pt-scn" aria-hidden="true"><span class="pt-big">' + pic + '</span><span class="pt-place' + (neg ? " neg" : "") + '">' + I0(place) + '</span>' + (q ? '<span class="pt-cue">' + I0("❓") + "</span>" : "") + "</span>"; }
    var I = b.opt.icon;
    return '<span class="pt-scn" aria-hidden="true"><span class="pt-kid">' + I("🧒") + '</span><span class="pt-cue">' + I(q ? "❓" : cue) + '</span>' +
      '<span class="pt-big' + (neg ? " neg" : "") + '">' + pic + "</span></span>";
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
      if (!b.more && P.length > 3 && k !== b.p) return "";
      return '<button class="pt-chip pt-pat" type="button" data-pt="p" data-v="' + k + '" aria-pressed="' + (k === b.p) + '">' + esc(p.en.replace(/^\{x\}/, "").replace(/\{x\}/, "___").length > 3 ? put(p.en, "___") : put(p.en, p.fills[0].en)) + "</button>";
    }).join("") + (P.length > 3 ? '<button class="pt-chip pt-more" type="button" data-pt="more" aria-expanded="' + !!b.more + '" aria-label="' + (b.more ? "Fewer sentences" : "More sentences") + '">' + (b.more ? "▴" : "▾ More") + "</button>" : "") + "</div>";
    h += '<button class="pt-say" type="button" data-pt="say">' + (f.img ? '<span class="pt-art" aria-hidden="true"><img src="' + ART + esc(f.img) + '" alt=""></span>' : scene(b, plain(put(pat.en, f.en)), picOf(b, f.w))) + '<span class="pt-s"><span class="pt-en">' +
      put(esc(pat.en), "<b>" + esc(f.en) + "</b>") + '</span><span class="vi-t" lang="vi">' + esc(put(pat.vi, f.vi)) + "</span></span><span class=\"pt-ear\" aria-hidden=\"true\">🔊</span></button>";
    h += '<div class="pt-grid">' + pat.fills.map(function (x, k) {
      return '<button class="pt-pic" type="button" data-pt="k" data-v="' + k + '" aria-pressed="' + (k === b.k) + '" aria-label="' + esc(x.w) + '">' + picOf(b, x.w) + "</button>";
    }).join("") + '<button class="pt-pic pt-dice" type="button" data-pt="dice" aria-label="Surprise me">🎲</button></div>';
    return h;
  }
  function sentence(b) { var pat = D[b.u][b.p], f = pat.fills[b.k]; return put(pat.en, f.en); }

  function wre(w) { return new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "gi"); }
  /* con vật: hình và tiếng kêu (mỗi tiếng một âm, "Quack quack" đổi từng âm) để đổi luôn tiếng kêu và tên vai */
  var ANI = { cow: ["🐄", "moo"], pig: ["🐖", "oink"], duck: ["🦆", "quack"], chicken: ["🐔", "cluck"], sheep: ["🐑", "baa"], dog: ["🐶", "woof"],
    cat: ["🐱", "meow"], horse: ["🐴", "neigh"], frog: ["🐸", "ribbit"], lion: ["🦁", "roar"], bird: ["🐦", "tweet"], owl: ["🦉", "hoot"],
    bee: ["🐝", "buzz"], snake: ["🐍", "hiss"], mouse: ["🐭", "squeak"], goat: ["🐐", "meh"], rooster: ["🐓", "cock-a-doodle-doo"], chick: ["🐤", "cheep"], turkey: ["🦃", "gobble"], donkey: ["🫏", "hee-haw"], tiger: ["🐯", "grr"], monkey: ["🐵", "ooh ooh"],
    fish: ["🐟"], crab: ["🦀"], whale: ["🐳"], shark: ["🦈"], turtle: ["🐢"], octopus: ["🐙"], starfish: ["⭐"], rabbit: ["🐰"], elephant: ["🐘"] };
  /* nghĩa tiếng Việt: [từ, các cách viết tiếng kêu] để dòng Song ngữ đổi theo */
  var VI = { cow: ["bò", ["ụm bò", "ủm bò", "ò ò", "ò"]], pig: ["lợn", ["ụt ịt"]], duck: ["vịt", ["cạp cạp", "quạc quạc"]], chicken: ["gà", ["cục tác"]], sheep: ["cừu", ["be be"]],
    dog: ["chó", ["gâu gâu"]], cat: ["mèo", ["meo meo", "meo"]], horse: ["ngựa", ["hí hí"]], goat: ["dê", ["be he"]], rooster: ["gà trống", ["ò ó o"]], chick: ["gà con", ["chiếp chiếp"]], turkey: ["gà tây", ["gộp gộp"]], donkey: ["lừa", ["hí ho"]], mouse: ["chuột", ["chít chít"]], rabbit: ["thỏ"], frog: ["ếch", ["ộp ộp"]], bird: ["chim", ["chíp chíp"]],
    fish: ["cá"], crab: ["cua"], whale: ["cá voi"], shark: ["cá mập"], turtle: ["rùa"], octopus: ["bạch tuộc"], starfish: ["sao biển"],
    happy: ["vui"], sad: ["buồn"], hungry: ["đói"], sleepy: ["buồn ngủ"], good: ["khỏe"], angry: ["tức"], scared: ["sợ"], surprised: ["ngạc nhiên"], shy: ["ngại"] };
  /* phần chính của nghĩa trong kho từ: "cái mũi" → "mũi", "màu đỏ" → "đỏ", "anh, em trai" → "anh" */
  function core(v) { return String(v || "").split(/[,;(]/)[0].trim().toLowerCase().replace(/^(con|cái|chiếc|đôi bàn|đôi|quả|màu|bông|cây|tờ|quyển|ngón) /, ""); }
  /* không đổi khi từ nằm trong từ dài hơn: "kẹo" không đụng "kẹo mút", "buồn" không đụng "buồn ngủ" */
  function viRe(w, longer) {
    var tails = ["ngủ", "voi", "mập", "biển", "bò", "trống", "con", "tây"].concat((longer || []).filter(function (x) { return x.indexOf(w + " ") === 0; }).map(function (x) { return esc2(x.slice(w.length + 1)); }));
    return new RegExp("(^|[^\\p{L}])(" + esc2(w) + ")(?![\\p{L}]| (" + tails.join("|") + ")(?![\\p{L}]))", "giu");
  }
  /* QUY LUẬT ĐỔI (cô Ngà duyệt 2026-12-04):
     1. Chỉ đổi MỘT từ chính: từ đầu tiên trong bài thuộc nhóm hình bé bấm (sub.from).
     2. Câu có từ khác cùng nhóm (vd "The duck says quack quack!") giữ nguyên cả câu (sub.fixed).
     3. Đi cùng từ chính thì đổi theo: tiếng kêu, số nhiều (cows → dogs), a/an, cụm của chính từ đó trong mẫu câu.
     4. Chỉ đổi nguyên từ, đổi một lần từ bài gốc (không đổi chồng: không ra "chickenen").
     5. Bé chọn trúng từ đã có câu riêng trong bài (sub.fixed) thì bài giữ nguyên.
     6. Tiếng Việt theo đúng các quy luật trên. */
  var PL = { butterfly: "butterflies", puppy: "puppies", teeth: "teeth", feet: "feet", hair: "hair", sheep: "sheep", fish: "fish", mouse: "mice", goose: "geese", octopus: "octopuses", starfish: "starfish", fox: "foxes", bus: "buses" };
  function plural(w) { return PL[w] || (/s$/.test(w) ? w : w + "s"); }
  function esc2(w) { return w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function keepCase(m, w) { return m[0] === m[0].toUpperCase() ? w[0].toUpperCase() + w.slice(1) : w; }
  /* từ (cả số nhiều) đứng riêng, không nằm trong từ khác */
  function wordRe(w) { return new RegExp("(^|[^A-Za-z])(" + esc2(w) + "|" + esc2(plural(w)) + ")(?![A-Za-z])", "gi"); }
  function hasWord(h, w) { return wordRe(w).test(String(h).replace(/<[^>]+>/g, "")); }
  /* các từ cùng nhóm đã có câu riêng trong bài: những câu đó giữ nguyên */
  function fixedOf(texts, set, from) { return set.filter(function (w) { return w !== from && texts.some(function (t) { return hasWord(t, w); }); }); }
  function subPhr(h, sub, i, any) {
    var fk = sub.set ? sub.set.indexOf(sub.from) : -1;
    if (!sub.phr || fk < 0 || !h) return h;
    var a = sub.phr[fk][i], b = sub.phr[sub.k][i];
    if (!any && !/[ ,]/.test(a)) return h; /* chỉ là một từ: để phần đổi từ lo */
    if (!a || !b) return h;
    return h.replace(new RegExp("(^|[^\\p{L}])" + esc2(a) + "(?![\\p{L}])", "giu"), function (m, p) { var o = m.slice(p.length); return p + (o[0] === o[0].toUpperCase() ? b[0].toUpperCase() : b[0].toLowerCase()) + b.slice(1); })
      .replace(/([!?])(["”])( nào)?[!.]/g, "$1$2"); /* bỏ dấu chấm than thừa: say "Oh no!"! */
  }
  function subWord(h, sub) {
    if (sub.to === sub.from) return h;
    h = subPhr(h, sub, 0);
    var a = ANI[sub.from], b = ANI[sub.to];
    if (a && a[1] && b && b[1]) h = h.replace(new RegExp("(^|[^A-Za-z])(" + esc2(a[1]) + ")(?![A-Za-z])", "gi"), function (m, p, s) { return p + keepCase(s, b[1]); });
    return h.replace(wordRe(sub.from), function (m, p, w) { return p + keepCase(w, w.toLowerCase() === sub.from ? sub.to : plural(sub.to)); })
      .replace(/\b([Aa])n? (<b>)?([a-z])/g, function (m, a, b, c) { return (/[aeiou]/.test(c) ? a + "n " : a + " ") + (b || "") + c; });
  }
  function subVi(h, sub) {
    if (sub.to === sub.from || !h) return h;
    h = subPhr(h, sub, 1);
    var vw = sub.viw || {}, a = VI[sub.from] || (vw[sub.from] && [core(vw[sub.from])]), b = VI[sub.to] || (vw[sub.to] && [core(vw[sub.to])]);
    if (!a || !b || !a[0] || !b[0]) return h;
    var longer = Object.keys(vw).map(function (k) { return core(vw[k]); });
    /* tiếng kêu: chỉ khớp khi đứng riêng (không đụng chữ "bò"), cách viết dài thử trước; đổi một lượt cho cả câu */
    if (a[1]) { var snd = a[1].slice().sort(function (x, y) { return y.length - x.length; }).join("|");
      if (b[1]) h = h.replace(new RegExp("(^|[^\\p{L}])(" + snd + ")(?![\\p{L}])", "giu"), function (m, p, s) { return p + keepCase(s, b[1][0]); }); }
    return h.replace(viRe(a[0], longer), function (m, p, w) { return p + keepCase(w, b[0]); });
  }
  /* đổi một câu (tiếng Anh + tiếng Việt); câu có từ cố định thì giữ nguyên */
  /* Mẫu câu "cùng khung": mọi ô điền là [a/an] + từ + phần giống nhau (A cow / A pig) → đổi từng từ.
     Khác khung (under the bed / on the chair, happy, clap your hands) → chỉ thay nguyên cụm có trong bài. */
  function sameFrame(set, phr) {
    var fr = null;
    return set.every(function (w, i) {
      var en = String(phr[i][0]).toLowerCase(), m = en.match(new RegExp("(^|[^a-z])" + esc2(w) + "(?![a-z])"));
      if (!m) return false;
      var f = (en.slice(0, m.index + m[1].length) + "#" + en.slice(m.index + m[0].length)).replace(/^an? /, "a ");
      if (fr === null) fr = f; return f === fr;
    });
  }
  /* tạo cách đổi từ bài gốc (texts: các câu tiếng Anh) và hình bé vừa bấm (d: detail của sự kiện pictalk) */
  /* câu mẫu đầy đủ: mẫu câu + ô điền ("Lemons are sour"), bỏ dấu câu cuối */
  function frameOf(P, fl, i) { return String(i ? P.vi : P.en).replace("{x}", i ? fl.vi : fl.en).replace(/[.!?]+$/, ""); }
  function frameRe(P, fl, i) {
    var s = frameOf(P, fl, i), head = /^\{x\}/.test(i ? P.vi : P.en) ? "(^|[.!?…]\\s+)" : "(^|[^\\p{L}])";
    return new RegExp(head + "(" + esc2(s) + ")(?![\\p{L}])([.!?]*)", "iu");
  }
  /* dấu câu cuối của câu mẫu đầy đủ, nếu ô điền tự có dấu ("Can I play?") */
  function endOf(P, fl, i) { var full = String(i ? P.vi : P.en).replace("{x}", i ? fl.vi : fl.en), m = full.match(/[.!?]+$/), tail = String(i ? P.vi : P.en).match(/[.!?]+$/); return m && !tail ? m[0] : ""; }
  function fillOf(P, w) { for (var i = 0; i < P.fills.length; i++) if (String(P.fills[i].w).toLowerCase() === w) return P.fills[i]; return null; }
  /* thay câu mẫu của từ cũ bằng câu mẫu của từ mới (mọi mẫu câu có cả hai từ) */
  function subFrames(en, vi, sub, pats) {
    var done = false;
    pats.forEach(function (P) {
      if (!P) return; var fa = fillOf(P, sub.from), fb = fillOf(P, sub.to); if (!fa || !fb || done) return;
      var re = frameRe(P, fa, 0); if (!re.test(en)) return;
      en = en.replace(re, function (m, h, s, e) { return h + keepCase(s, frameOf(P, fb, 0)) + (endOf(P, fb, 0) || e); });
      var rv = frameRe(P, fa, 1);
      if (vi && fa.vi && fb.vi) {
        /* 1. tiếng Việt: câu mẫu, không thì cụm của ô điền ("vui thì vỗ tay" → "tức giận thì dậm chân"), không thì đổi từ */
        var ia = vi.toLowerCase().indexOf(String(fa.vi).toLowerCase());
        if (rv.test(vi)) vi = vi.replace(rv, function (m, h, s, e) { return h + keepCase(s, frameOf(P, fb, 1)) + (endOf(P, fb, 1) || e); });
        else if (/ /.test(fa.vi) && ia >= 0) vi = vi.slice(0, ia) + keepCase(vi.slice(ia), String(fb.vi)) + vi.slice(ia + String(fa.vi).length);
        else vi = subVi(vi, sub);
      }
      done = true;
    });
    return done ? [en, vi] : null;
  }
  function wc(s) { return String(s).trim().split(/\s+/).length; }
  /* tạo cách đổi từ bài gốc (texts: các câu tiếng Anh) và hình bé vừa bấm (d: detail của sự kiện pictalk) */
  function makeSub(texts, d, viw) {
    var set = d.set.map(function (x) { return String(x).toLowerCase(); }), phr = d.phr || set.map(function (w) { return [w, ""]; });
    var P = (d.pats && d.pats[d.pi]) || null;
    /* bé bấm hình ở mẫu câu thêm (x:1): bài Say đổi theo mẫu câu gốc có cùng từ; không có thì giữ nguyên bài */
    if (P && P.x) {
      var wd = d.set[d.k], Q = d.pats.filter(function (q) { return !q.x && q.fills.some(function (f) { return f.w === wd; }); })[0];
      if (!Q) return null;
      return makeSub(texts, { word: wd, set: Q.fills.map(function (f) { return f.w; }), phr: Q.fills.map(function (f) { return [f.en, f.vi]; }), k: Q.fills.map(function (f) { return f.w; }).indexOf(wd), viw: d.viw, pats: d.pats, pi: d.pats.indexOf(Q) }, viw);
    }
    P = P || { en: d.pat || "{x}", vi: "{x}", fills: set.map(function (w, i) { return { w: w, en: phr[i][0], vi: phr[i][1] }; }) };
    var to = set[d.k], plain = texts.map(function (t) { return String(t).replace(/<[^>]+>/g, ""); }), all = plain.join("\n"), from = null, best = 1e9;
    /* mẫu câu thêm (x:1, câu phủ định / câu hỏi) chỉ để bé nói, không dùng để dò câu trong bài Say */
    var base = { to: to, set: set, phr: phr, k: d.k, viw: viw || d.viw, pats: (d.pats || [P]).filter(function (q) { return !q.x || q === P; }), P: P };
    var mk = function (mode, fixed) { var o = {}; for (var k in base) o[k] = base[k]; o.mode = mode; o.from = from; o.fixed = fixed || []; return o; };
    /* 1. câu mẫu đầy đủ có trong bài thì từ của nó là từ chính */
    P.fills.forEach(function (fl) { var m = frameRe(P, fl, 0).exec(all); if (m && m.index < best) { best = m.index; from = String(fl.w).toLowerCase(); } });
    /* cụm chỉ chứa đúng từ của nó (The cow says moo): thay cụm rồi đổi luôn từ đó ở câu khác */
    var same = sameFrame(set, phr), own = set.every(function (w, i) { return set.every(function (x, j) { return hasWord(phr[i][0], x) === (i === j); }); });
    if (same || own) {
      if (!from) set.forEach(function (w, i) { var j = / /.test(phr[i][0]) ? all.toLowerCase().indexOf(String(phr[i][0]).toLowerCase()) : -1; if (j >= 0 && j < best) { best = j; from = w; } });
      if (!from) set.forEach(function (w) { var m = wordRe(w).exec(all); if (m && m.index < best) { best = m.index; from = w; } });
      if (!from) return null;
      var fixed = fixedOf(plain, set, from), fi = set.indexOf(from);
      /* chọn trúng từ đã có câu riêng, hoặc hai cụm dài ngắn khác nhau: chỉ thay câu mẫu, không đổi từ lẻ */
      var np = function (i) { return new RegExp("^(a|an|the|some)\\s+([a-z]+\\s+)?" + esc2(set[i]) + "$", "i").test(String(phr[i][0]).trim()); };
      if (fixed.indexOf(to) >= 0 || (!same && wc(phr[fi][0]) !== wc(phr[d.k][0]) && !(np(fi) && np(d.k)))) return mk("fixed", fixed);
      return mk("word", fixed);
    }
    /* 2. khác khung: cụm của ô điền nào có trong bài thì đó là cụm chính */
    if (!from) set.forEach(function (w, i) { var j = all.toLowerCase().indexOf(String(phr[i][0]).toLowerCase()); if (j >= 0 && j < best) { best = j; from = w; } });
    if (!from) return null;
    return mk("phrase");
  }
  function subLine(en, vi, sub) {
    if (!sub || sub.to === sub.from) return [en, vi];
    /* câu trùng câu mẫu: thay nguyên câu mẫu (mọi mẫu câu của Unit khi đổi từ, chỉ mẫu đang bấm khi không) */
    var fr = subFrames(en, vi, sub, (sub.mode === "word" ? sub.pats : [sub.P]) || []);
    var tidy = function (s) { return String(s).replace(/!{2,}/g, "!").replace(/([!?])(["”])( nào)?[!.]/g, "$1$2"); };
    if (fr) {
      /* câu mẫu xong mà câu còn nhắc lại từ cũ ("I can see a whale. Hello, whale!"): đổi nốt */
      if (sub.mode === "word" && !hasWord(sub.to, sub.from) && hasWord(fr[0], sub.from) && !(sub.fixed || []).some(function (w) { return hasWord(fr[0], w); })) fr = [subWord(fr[0], sub), subVi(fr[1], sub)];
      return [tidy(fr[0]), tidy(fr[1])];
    }
    if (sub.mode === "fixed") return [en, vi]; /* chỉ thay câu mẫu (ở trên), không đổi gì thêm */
    if (sub.mode !== "word") {
      var e2 = subPhr(en, sub, 0, sub.mode === "phrase");
      return e2 === en ? [en, vi] : [e2, subPhr(vi, sub, 1, sub.mode === "phrase")];
    }
    if ((sub.fixed || []).some(function (w) { return hasWord(en, w); })) return [en, vi];
    /* câu trùng câu mẫu của một mẫu câu không có cả từ cũ lẫn từ mới ("The seed is growing" mà bé chọn sun,
       "Lemons are sour" mà bé chọn sweet): giữ nguyên */
    if ((sub.pats || []).some(function (P) { return P && !(fillOf(P, sub.from) && fillOf(P, sub.to)) && P.fills.some(function (fl) { return /\{x\}./.test(P.en) || / /.test(fl.en) ? frameRe(P, fl, 0).test(en) : false; }); })) return [en, vi];
    /* câu có tiếng kêu mà con mới không kêu (thỏ, cá…): giữ nguyên câu cho khỏi cụt */
    var a = ANI[sub.from], b = ANI[sub.to];
    if (a && a[1] && !(b && b[1]) && new RegExp("(^|[^A-Za-z])" + esc2(a[1]) + "(?![A-Za-z])", "i").test(en)) return [en, vi];
    /* một bên là từ đơn, một bên là cả cụm (see ↔ brush my teeth): đổi sẽ ra câu vô nghĩa nên giữ nguyên */
    if (/ /.test(sub.from) !== / /.test(sub.to)) return [en, vi];
    var e3 = subWord(en, sub).replace(/!{2,}/g, "!");
    return e3 === en ? [en, vi] : [e3, subVi(vi, sub)];
  }
  /* Bài nói tự dựng từ mẫu câu của một Unit (cô dặn 2026-12-05): mỗi mẫu câu 4–5 hình một bài; từ có trong từ 2 mẫu câu thì thêm bài nói về từ đó;
     còn ít bài thì thêm bài ôn trộn. Mở đầu "Today, I'm going to tell you about <chủ đề>." (window.PICTALK_TOPIC). icOf(w) = hình của từ. */
  function speeches(key, icOf, min) {
    var P = D[key], out = []; if (!P || !P.length) return out;
    var tp = (window.PICTALK_TOPIC || {})[key] || ["my pictures", "tranh của tớ"];
    var cap = function (s) { return s.replace(/(^|\s)([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }).replace(/ (And|Of|The|On|To) /g, function (m, w) { return " " + w.toLowerCase() + " "; }); };
    var intro = ["Today, I'm going to tell you about " + tp[0] + ".", "Hôm nay tớ sẽ kể cho mọi người nghe về " + tp[1] + "."];
    var end = ["That's all. Thank you!", "Hết rồi. Cảm ơn mọi người!"];
    var line = function (p, f) { return [icOf(f.w) || "", p.en.replace("{x}", "<b>" + f.en + "</b>"), p.vi.replace("{x}", f.vi)]; };
    var mk = function (t, ls, it) { return { t: t, auto: 1, intro: it || intro, lines: ls, end: end }; };
    var n0 = 0;
    P.forEach(function (p) {
      var n = p.fills.length, parts = Math.max(1, Math.round(n / 5)), size = Math.ceil(n / parts);
      for (var i = 0; i < n; i += size) {
        var fs = p.fills.slice(i, i + size); if (fs.length < 2 && out.length) { out[out.length - 1].lines.push(line(p, fs[0])); continue; }
        out.push(mk(cap(tp[0]) + " " + (++n0), fs.map(function (f) { return line(p, f); })));
      }
    });
    var by = {}; P.forEach(function (p) { p.fills.forEach(function (f) { (by[f.w] = by[f.w] || []).push(line(p, f)); }); });
    Object.keys(by).forEach(function (w) {
      if (by[w].length > 1) out.push(mk((icOf(w) || "") + " " + cap(w), by[w]));
    });
    var all = []; P.forEach(function (p) { p.fills.forEach(function (f) { all.push(line(p, f)); }); });
    for (var r = 1; out.length < (min || 6) && all.length > 2 && r <= 6; r++) {
      var rot = all.slice(r * 2 % all.length).concat(all.slice(0, r * 2 % all.length)), mix = (r % 2 ? rot.reverse() : rot).slice(0, 5);
      out.push(mk(cap(tp[0]) + " Mix " + r, mix));
    }
    return out;
  }
  window.PicTalk = {
    speeches: speeches,
    has: has, subWord: subWord, subVi: subVi, subLine: subLine, fixedOf: fixedOf, makeSub: makeSub, ANI: ANI,
    html: function (opt) {
      if (!has(opt.units)) return "";
      var id = "pt" + (++ST.box), us = opt.units.filter(function (u) { return D[u] && D[u].length; });
      var b = BOXES[id] = { opt: opt, u: opt.start && D[opt.start] ? opt.start : us[us.length - 1], p: 0, k: 0 };
      var shut = true; try { shut = localStorage.getItem("pt-shut") !== "0"; } catch (e) {}
      return '<div class="pt' + (shut ? " shut" : "") + '" id="' + id + '"><button class="pt-head" type="button" data-pt="fold" aria-expanded="' + !shut + '">🎨 <b>Picture talk</b><span class="vi-t in" lang="vi"> Bấm hình để đổi từ trong câu</span><span class="pt-car" aria-hidden="true">▾</span></button><div class="pt-in">' + body(b) + "</div></div>";
    }
  };

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-pt]"); if (!t) return;
    var box = t.closest(".pt"), b = box && BOXES[box.id]; if (!b) return;
    var a = t.getAttribute("data-pt"), v = t.getAttribute("data-v"), speakNow = true;
    if (a === "fold") { var sh = box.classList.toggle("shut"); t.setAttribute("aria-expanded", !sh); try { localStorage.setItem("pt-shut", sh ? "1" : "0"); } catch (e) {} return; }
    if (a === "more") { b.more = !b.more; box.querySelector(".pt-in").innerHTML = body(b); return; }
    if (a === "u") { b.u = v; b.p = 0; b.k = 0; speakNow = false; }
    if (a === "p") { b.p = +v; b.k = 0; b.more = false; }
    if (a === "k") b.k = +v;
    if (a === "dice") { var n = D[b.u][b.p].fills.length, k = b.k; if (n > 1) while (k === b.k) k = Math.floor(Math.random() * n); b.k = k; }
    box.querySelector(".pt-in").innerHTML = body(b);
    if (speakNow) say(plain(sentence(b)));
    /* báo cho trang: bé vừa chọn từ nào trong nhóm từ nào, để bài nói bên dưới đổi theo (cả khi đổi mẫu câu: hình đầu được chọn) */
    if (a === "k" || a === "dice" || a === "p") { var pt = D[b.u][b.p]; document.dispatchEvent(new CustomEvent("pictalk", { detail: { word: pt.fills[b.k].w, set: pt.fills.map(function (x) { return x.w; }), viw: viOf(b), pats: D[b.u], pi: b.p, phr: pt.fills.map(function (x) { return [x.en, x.vi]; }), k: b.k } })); }
  });
})();
