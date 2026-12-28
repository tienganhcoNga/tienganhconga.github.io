/* Kiểm tra dữ liệu Lớp 4 nâng cao và các môn Lớp 5: node assets/nang-cao/kiem-tra.js (chạy ở thư mục lop-hoc). Không nạp vào trang. */
const fs = require("fs"), vm = require("vm"), path = require("path"), dir = __dirname;
const ctx = { console, Math, Object, String, Set, Array }; ctx.window = ctx; vm.createContext(ctx);
["toan.js", "doc.js", "ioe-np.js", "lop-5-khoa-hoc.js", "lop-5-my-thuat.js", "lop-5-am-nhac.js", "lop-5-su-dia.js", "lop-5-dao-duc.js", "lop-5-toan.js"].forEach(f => { const p = path.join(dir, f); if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, "utf8"), ctx); });
let bad = 0, n = 0; const say = (...a) => { if (bad++ < 40) console.log("LỖI", ...a); };
/* phân số 3/4 và hỗn số 2 3/4 được bọc ngoặc trước khi tính */
const ev = s => eval(s.replace(/,/g, "").replace(/(\d+) (\d+)\/(\d+)/g, "($1+$2#$3)").replace(/(\d+)\/(\d+)/g, "($1/$2)").replace(/#/g, "/").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-"));
function check(id, x) {
  n++;
  const all = JSON.stringify([x.q, x.v, x.o || 0, x.x, x.xv, x.o ? 0 : x.n]);
  if (/NaN|undefined|null|Infinity/.test(all)) say(id, all);
  if (!x.q || !x.v || !x.x || !x.xv) say(id, "thiếu chữ", all);
  if (x.o) { const t = x.o.map(o => Array.isArray(o) ? o[0] : o); if (new Set(t).size !== t.length || t.length < 2) say(id, "lựa chọn trùng", all); }
  else if (typeof x.n !== "number" || !(x.n >= 0) || x.n * 1e4 !== Math.round(x.n * 1e4) && Math.abs(x.n * 1e4 - Math.round(x.n * 1e4)) > 1e-6) say(id, "đáp số lạ", all);
  const m = /^([\d.,() +−×÷\/]+) = ___$/.exec(x.q); if (m && !x.o && Math.abs(ev(m[1]) - x.n) > 1e-9) say(id, "sai đáp số", all);
  /* mọi phép tính viết trong lời giải phải đúng */
  (x.x.match(/[\d(][\d.,() +−×÷\/]*[+−×÷][\d.,() +−×÷\/]* = \d[\d,]*(\.\d+)?( \d+\/\d+|\/\d+)?(?! remainder)(?![\d,\/]| \d+\/| [+−×÷])/g) || []).forEach(e => { let [l, r] = e.split(" = "); l = l.replace(/^.*[.,;] /, ""); if (!/[+−×÷]/.test(l)) return; if (Math.abs(ev(l) - ev(r.replace(/,$/, ""))) > 1e-9) say(id, "lời giải sai", e, "|", x.q); });
}
for (const [id, d] of Object.entries(ctx.NC_DATA)) {
  if (d.gen) d.gen.forEach((G, lv) => G.forEach((g, k) => { for (let i = 0; i < 1500; i++) check(id + " L" + (lv + 1) + " #" + k, g()); }));
  if (d.sets) d.sets.forEach(s => { if (s[2].length < 5) say(id, "thiếu câu", s[0]); s[2].forEach(x => check(id, x)); });
}
console.log(Object.keys(ctx.NC_DATA).length + " bài, " + n + " câu đã thử, " + bad + " lỗi"); process.exit(bad ? 1 : 0);
