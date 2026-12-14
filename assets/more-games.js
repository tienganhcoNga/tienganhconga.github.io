/* 4 trò xếp câu NGẮN (3–5 chữ) cho bước 🎮 Play của Lớp 1, cùng họ với 🚇 Metro (assets/word-games.js) nhưng câu ngắn hơn,
   và thanh chọn trò chơi dạng carousel (vuốt ngang, trò đang mở được phóng to, đưa vào giữa, tên trò hiện to phía trên).
   Trò tự thiết kế, không chép game có sẵn. Chấm sao bằng KID.score (assets/steps.js).

     🚀 Rocket       : bấm các chữ theo thứ tự, mỗi chữ đúng tên lửa bay lên một nấc, đủ câu thì bay tới Mặt Trăng.
     🧹 Magic broom  : các chữ là ngôi sao rải trên trời đêm, bấm theo thứ tự, phù thủy cưỡi chổi bay tới từng sao.
     🐒 Swap it! (cũ: Mix-up): khỉ tráo chỗ hai chữ trong câu, bé bấm hai chữ đó để đổi lại cho đúng.
     🐛 Caterpillar  : mỗi lượt chọn 1 trong 2 chữ đi tiếp theo, sâu con dài thêm một đốt, đủ câu thì hóa bướm.

   Câu lấy từ câu ví dụ của Unit, tách thành từng câu (. ! ?), chỉ giữ câu 3–5 chữ.
   Dùng CSS .lg-* của assets/word-games.js: nạp word-games.js TRƯỚC file này, rồi mới đến speaking.js.
   Trang dùng: MoreGames.list(young, ctx) → [[mã, emoji, tên]] · MoreGames.start(mã, hộp, ctx) · MoreGames.stop()
   ctx giống WordGames (words, sentences, speak, esc, viT, shuffle, KID, SPK, chime, onEnd).
   Dùng ở: lop-1/giao-an-lop-1.html (assets/speaking.js, mã trò "mg-…"). */
(function () {
  "use strict";
  var LIST = [["rocket", "🚀", "Rocket"], ["broom", "🧹", "Magic broom"], ["mixup", "🐒", "Swap it!"], ["cater", "🐛", "Caterpillar"],
    ["frog", "🐸", "Frog jump"], ["puzzle", "🧩", "Puzzle"], ["detect", "🕵️", "Detective"], ["radio", "📻", "Radio"],
    ["plane", "✈️", "Sky pilot"], ["ball", "🔮", "Crystal ball"], ["stamp", "📮", "Stamp album"], ["balloon", "🎈", "Balloon pop"]];
  var WORDS = /^(plane|ball|stamp|balloon)$/; /* trò ôn từ (cần hình), các trò còn lại cần câu ngắn */
  var S = null, CTX = null, timers = [];
  function later(f, ms) { var t = setTimeout(f, ms); timers.push(t); return t; }
  function stop() { timers.forEach(function (t) { clearTimeout(t); }); timers = []; S = null; }

  var css = document.createElement("style");
  css.textContent =
    /* carousel chọn trò */
    ".mg-carw{position:relative;margin:0 0 4px}" +
    ".mg-car{position:relative;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:14px 48px;margin:0;gap:10px;scroll-padding-inline:48px;" +
    "-webkit-mask-image:linear-gradient(90deg,transparent,#000 44px,#000 calc(100% - 44px),transparent);mask-image:linear-gradient(90deg,transparent,#000 44px,#000 calc(100% - 44px),transparent)}" +
    ".mg-car::-webkit-scrollbar{display:none}" +
    ".mg-car .chip.gt{flex:0 0 auto;scroll-snap-align:center;min-width:100px;min-height:84px;transition:transform .25s,opacity .25s,box-shadow .25s}" +
    ".mg-car.on .chip.gt{opacity:.55}" +
    ".mg-car.on .chip.gt[aria-pressed=\"true\"]{opacity:1;transform:scale(1.15);box-shadow:0 6px 16px rgba(0,0,0,.18)}" +
    ".mg-car .chip.gt[aria-pressed=\"true\"] small{font-size:.85rem}" +
    ".mg-arr{position:absolute;top:50%;transform:translateY(-50%);z-index:2;width:40px;height:40px;border-radius:50%;border:2px solid var(--line,#d9d4c7);background:var(--surface,#fff);color:var(--accent,#2b7a5f);font:inherit;font-size:1.5rem;font-weight:800;line-height:1;cursor:pointer;display:grid;place-items:center;padding:0}" +
    ".mg-arr.l{left:0}.mg-arr.r{right:0}.mg-arr:disabled{opacity:.3;cursor:default}" +
    ".mg-title{cursor:pointer;text-align:center;font-family:'Baloo 2',inherit;font-size:1.6rem;font-weight:800;line-height:1.2;color:var(--accent,#2b7a5f);margin:0 0 8px}" +
    /* dùng chung */
    ".mg-tip{display:flex;align-items:center;justify-content:center;gap:8px;font-size:2.2rem;line-height:1;margin:4px 0}" +
    ".mg-ok{border-color:var(--lg-ok)!important;background:var(--lg-okb)!important}" +
    /* 🚀 Rocket */
    ".mg-launch{display:flex;gap:14px;align-items:stretch;max-width:640px;margin:0 auto}" +
    ".mg-pad{position:relative;flex:0 0 84px;height:230px;border-radius:16px;overflow:hidden;background:linear-gradient(#0b1d4a,#2c4f9e 70%,#7fb2e5)}" +
    ".mg-pad::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 20% 30%,#fff 1px,transparent 2px),radial-gradient(circle at 70% 55%,#fff 1px,transparent 2px),radial-gradient(circle at 40% 75%,#fff 1px,transparent 2px);background-size:40px 40px}" +
    ".mg-moon{position:absolute;top:8px;left:50%;transform:translateX(-50%);font-size:2rem;line-height:1}" +
    ".mg-rk{position:absolute;left:50%;bottom:6%;font-size:2.4rem;line-height:1;transform:translateX(-50%);transition:bottom .5s ease}" +
    ".mg-rk.go{bottom:115%;transition:bottom 1.3s ease-in}" +
    ".mg-main{flex:1;display:flex;flex-direction:column;justify-content:center;min-width:0}" +
    /* 🧹 Magic broom */
    ".mg-night{position:relative;height:250px;border-radius:18px;overflow:hidden;margin:6px 0 4px;background:radial-gradient(circle at 85% 18%,#fff6c4 0 18px,transparent 19px),linear-gradient(#141b4d,#3b3f8f)}" +
    ".mg-star{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:0;background:none;border:0;padding:2px;cursor:pointer;font:inherit;color:#fff}" +
    ".mg-star .s{font-size:2rem;line-height:1;animation:mgTw 1.8s ease-in-out infinite alternate}" +
    ".mg-star .w{background:rgba(255,255,255,.95);color:#1d1d1d;border-radius:999px;padding:3px 12px;font-weight:800;font-size:1.1rem;white-space:nowrap;border:3px solid transparent}" +
    ".mg-star:hover .w,.mg-star:focus-visible .w{border-color:#ffd54a}" +
    ".mg-star.wrong{animation:lgShake .35s}.mg-star.wrong .w{border-color:var(--lg-bad);background:var(--lg-badb)}" +
    ".mg-star.got{opacity:0;transition:opacity .5s .4s;pointer-events:none}" +
    ".mg-witch{position:absolute;transform:translate(-50%,-50%);font-size:2.4rem;line-height:1;transition:left .6s ease,top .6s ease;z-index:2;pointer-events:none}" +
    ".mg-witch .wb{display:inline-block;animation:mgFloatY 1.6s ease-in-out infinite}.mg-witch b{display:block;font-size:1.6rem;margin-top:-14px;transform:rotate(-60deg);font-weight:400}" +
    "@keyframes mgTw{from{transform:scale(.9)}to{transform:scale(1.1)}}" +
    /* 🐒 Mix-up */
    ".mg-mix{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:16px auto;max-width:620px}" +
    ".mg-mw{font:inherit;font-size:1.3rem;font-weight:800;padding:12px 16px;border-radius:14px;border:3px solid var(--lg-line);background:var(--lg-bg);color:var(--lg-ink);cursor:pointer;transition:transform .2s}" +
    ".mg-mw:hover{border-color:var(--lg-acc)}.mg-mw.sel{border-color:var(--gold,#e0a800);background:var(--gold-soft,#fff3cf);transform:translateY(-6px)}" +
    ".mg-demo .mg-mw{position:relative;cursor:default;transition:all .3s}.mg-hand{position:absolute;left:50%;top:70%;font-size:2rem;line-height:1;pointer-events:none;animation:mgTap .7s ease-in-out infinite alternate}" +
    "@keyframes mgTap{from{transform:translate(-30%,10px)}to{transform:translate(-30%,-4px)}}" +
    ".mg-show{font:inherit;font-weight:700;font-size:1rem;padding:6px 14px;border-radius:999px;border:2px solid var(--lg-line);background:var(--lg-bg);color:var(--lg-ink);cursor:pointer;margin-top:4px}" +
    ".mg-mw.hint{border-color:var(--gold,#e0a800);animation:mgHint 1s ease-in-out infinite alternate}@keyframes mgHint{from{box-shadow:0 0 0 0 rgba(224,168,0,.5)}to{box-shadow:0 0 0 7px rgba(224,168,0,0)}}" +
    ".mg-mw.wrong{border-color:var(--lg-bad);background:var(--lg-badb);animation:lgShake .35s}" +
    /* 🐛 Caterpillar */
    ".mg-cat{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:0;min-height:70px;margin:10px 0 16px}" +
    ".mg-seg{background:#8bc34a;border:3px solid #558b2f;color:#1b3a0c;border-radius:999px;padding:8px 14px;font-weight:800;font-size:1.15rem;margin-left:-6px;animation:mgPop .3s ease-out,mgWave 1.2s ease-in-out .3s infinite}.mg-seg:nth-child(even){animation-delay:0s,.9s}" +
        ".mg-head{display:inline-block;font-size:2.6rem;line-height:1;margin-right:4px;animation:mgWiggle .9s ease-in-out infinite}.mg-head.fly{animation:mgFly 1.4s ease-in-out infinite alternate}" +
    "@keyframes mgPop{from{transform:scale(.3)}to{transform:scale(1)}}@keyframes mgFly{from{transform:translateY(4px)}to{transform:translateY(-10px)}}" +
    ".mg-two{display:grid;grid-template-columns:1fr 1fr;gap:14px;max-width:420px;margin:0 auto}" +
    /* loa to */
    ".lg-say.mg-say{width:84px;height:84px;border-width:4px;box-shadow:0 4px 0 var(--lg-line)}.lg-say.mg-say svg{width:42px;height:42px}" +
    ".lg-say.mg-say:not(.heard){animation:mgCall 1.6s ease-in-out infinite}@keyframes mgCall{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}" +
    /* 🐸 */
    ".mg-pond{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;padding:18px 12px;border-radius:18px;background:linear-gradient(#bfe8ff,#5fb3e6);margin:8px 0 14px}" +
    ".mg-lily{background:#66bb6a;border:3px solid #2e7d32;color:#0d2b0f;border-radius:50%/60% 60% 40% 40%;padding:10px 14px;font-weight:800;font-size:1.15rem}" +
    ".mg-lily.gap{background:rgba(255,255,255,.35);border-style:dashed;color:#fff;min-width:3em;text-align:center}.mg-lily.gap.on{background:#a5d6a7;border-style:solid;color:#0d2b0f}" +
    ".mg-frog{display:inline-block;font-size:2.2rem;line-height:1;animation:mgBreath 1.3s ease-in-out infinite;transform-origin:50% 100%}.mg-frog.hop{animation:mgHop .24s ease-out}.mg-goal{font-size:2rem;line-height:1}@keyframes mgHop{50%{transform:translateY(-16px)}}" +
    /* 🧩 mảnh ghép: nửa đầu (cam) có núm lồi bên phải, nửa sau (xanh) có ngàm lõm bên trái */
    ".mg-pzrow{display:flex;justify-content:center;align-items:stretch;margin:14px 0 20px}" +
    ".mg-pzl{position:relative;z-index:1;background:#ffcc80;border:3px solid #ef6c00;color:#3e2000;border-radius:14px 4px 4px 14px;padding:14px 24px 14px 18px;font-weight:800;font-size:1.35rem}" +
    ".mg-pzl::after{content:'';position:absolute;right:-15px;top:50%;width:24px;height:24px;margin-top:-15px;border-radius:50%;background:#ffcc80;border:3px solid #ef6c00;border-left-color:transparent;border-bottom-color:transparent;transform:rotate(45deg)}" +
    ".mg-pzslot{min-width:7em;margin-left:8px;border:3px dashed var(--lg-acc);border-radius:4px 14px 14px 4px;display:grid;place-items:center;color:var(--lg-acc);font-weight:800;font-size:1.35rem;background:rgba(255,255,255,.55);animation:mgBlink .9s ease-in-out infinite alternate}" +
    ".mg-pzopts{display:flex;flex-wrap:wrap;justify-content:center;gap:14px}" +
    ".mg-pzr{font:inherit;font-weight:800;font-size:1.25rem;padding:14px 20px 14px 28px;background:#90caf9;border:3px solid #1565c0;color:#0d2a4a;border-radius:4px 14px 14px 4px;cursor:pointer;transition:transform .15s;" +
    "-webkit-mask:radial-gradient(circle 14px at 0 50%,transparent 13px,#000 14px);mask:radial-gradient(circle 14px at 0 50%,transparent 13px,#000 14px)}" +
    ".mg-pzr:hover:not(:disabled){transform:translateY(-4px)}.mg-pzr.wrong{background:var(--lg-badb);border-color:var(--lg-bad);opacity:.55;animation:lgShake .35s}" +
    ".mg-pzr.in{margin-left:0;cursor:default;display:grid;place-items:center;animation:mgSnap .4s ease-out}" +
    ".mg-pzrow.done{animation:mgJoy .6s ease-out .35s}.mg-pzrow.done .mg-pzl,.mg-pzrow.done .mg-pzl::after,.mg-pzrow.done .mg-pzr{background:#a5d6a7;border-color:#2e7d32;color:#0d2b0f}.mg-pzrow.done .mg-pzl::after{border-left-color:transparent;border-bottom-color:transparent}" +
    "@keyframes mgSnap{from{transform:translateX(40px);opacity:0}to{transform:none;opacity:1}}" +
    /* 🕵️ */
    ".mg-case{display:flex;align-items:center;justify-content:center;gap:10px;margin:10px 0}" +
    ".mg-note{background:#fffdf3;border:3px solid #e6d9a8;border-radius:12px;padding:16px 20px;font-size:1.4rem;font-weight:800;text-align:center;box-shadow:0 3px 0 #e6d9a8}" +
    ".mg-note.bad{text-decoration:line-through;text-decoration-color:var(--lg-bad);opacity:.7}.mg-fix{text-align:center;font-size:1.3rem;font-weight:800;color:var(--lg-ok);min-height:1.8rem;margin:6px 0 10px}" +
    /* 📻 */
    ".mg-list{display:flex;flex-direction:column;gap:10px;max-width:520px;margin:0 auto}.mg-list .lg-opt{text-align:left}" +
    /* ✈️ */
    ".mg-sky{position:relative;height:260px;border-radius:18px;overflow:hidden;background:linear-gradient(#7cc4f5,#d6efff);margin:6px 0 4px}" +
    ".mg-plane{position:absolute;left:3%;transform:translateY(-50%);transition:top .35s ease,left .6s ease-in;z-index:2;line-height:0}" +
    ".mg-cloud{position:absolute;right:5%;transform:translateY(-50%);isolation:isolate;background:#fff;border:0;border-radius:999px;padding:12px 22px;font:inherit;font-size:1.2rem;font-weight:800;color:#1d1d1d;cursor:pointer;min-width:120px;box-shadow:0 3px 0 rgba(0,0,0,.08);animation:mgBob 3s ease-in-out infinite alternate}" +
    ".mg-cloud::before{content:'';position:absolute;z-index:-1;width:46%;height:80%;top:-34%;left:16%;background:#fff;border-radius:50%}" +
    ".mg-cloud.wrong{opacity:.45;animation:none;background:#eceff1}.mg-cloud.wrong::before{background:#eceff1}.mg-cloud.pop{animation:mgOut .5s forwards}" +
    "@keyframes mgBob{from{margin-top:-4px}to{margin-top:4px}}@keyframes mgOut{to{transform:translateY(-50%) scale(1.5);opacity:0}}" +
    /* 🔮 */
    ".mg-ballw{display:flex;flex-direction:column;align-items:center;margin:6px 0 14px}" +
    ".mg-ball{animation:mgGlow 2.4s ease-in-out infinite;width:170px;height:170px;border-radius:50%;display:grid;place-items:center;overflow:hidden;background:radial-gradient(circle at 35% 30%,#fff 0 8%,#e1bee7 22%,#9575cd 70%,#5e35b1);box-shadow:inset 0 -10px 30px rgba(0,0,0,.25)}" +
    ".mg-stand{width:120px;height:26px;margin-top:-8px;border-radius:10px 10px 4px 4px;background:#8d6e63;border:3px solid #5d4037}" +
    ".mg-blur{font-size:4.6rem;line-height:1;filter:blur(18px);transition:filter 9s linear}.mg-blur img{height:1em;width:auto}.mg-blur.clear{filter:blur(0)}.mg-blur.now{filter:none;transition:filter .3s}" +
    /* 📮 */
    ".mg-stw{display:flex;align-items:center;justify-content:center;gap:18px;flex-wrap:wrap;margin:8px 0 14px}" +
    ".mg-spell{display:flex;gap:4px;justify-content:center;flex-wrap:wrap}.mg-sp{width:.8em}" +
    /* chữ cái to cho bé nhìn rõ (cô dặn 2026-12-09: "chữ cần chọn tăng 3 size") */
    ".mg-letters .lg-opt{font-size:3rem;line-height:1.1;padding:8px 14px}" +
    ".mg-lt{min-width:1.3em;padding:2px 4px;border-bottom:3px solid var(--lg-line);font-size:2.6rem;font-weight:800;text-align:center}.mg-lt.gap{color:var(--gold,#e0a800)}.mg-lt.on{color:var(--lg-acc);border-color:var(--lg-acc)}" +
    ".mg-stamp{display:inline-grid;place-items:center;width:64px;height:72px;background:#fff;border:4px dotted #c9b98a;font-size:2.2rem;box-shadow:0 2px 4px rgba(0,0,0,.12)}.mg-stamp img{height:1em;width:auto}" +
    ".mg-stamp.big{width:110px;height:124px;font-size:4rem}.mg-stamp.thunk{animation:mgThunk .45s ease-out}" +
    ".mg-album{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:16px;padding:12px;background:#f3ead2;border-radius:14px}" +
    ".mg-slot2{width:60px;height:68px;border:2px dashed #c9b98a;border-radius:6px;display:grid;place-items:center}.mg-slot2 .mg-stamp{width:52px;height:60px;font-size:1.8rem;border-width:3px}" +
    "@keyframes mgThunk{from{transform:scale(1.8) rotate(-12deg);opacity:0}to{transform:none;opacity:1}}" +
    /* 🎈 */
    ".mg-balloons{display:flex;flex-wrap:wrap;justify-content:center;gap:14px 12px;padding:10px 0 26px}" +
    ".mg-bal{position:relative;width:70px;height:84px;border-radius:50% 50% 48% 48%;border:0;background:hsl(var(--h),75%,60%);color:#fff;font:inherit;font-size:2.2rem;font-weight:800;cursor:pointer;text-shadow:0 1px 2px rgba(0,0,0,.35);animation:mgFloat 2.4s ease-in-out var(--d) infinite alternate}" +
    ".mg-bal::after{content:'';position:absolute;left:50%;bottom:-18px;width:2px;height:18px;background:#9e9e9e}" +
    ".mg-bal.wrong{animation:lgShake .35s}.mg-bal.pop{transform:scale(1.5);opacity:0;transition:transform .25s,opacity .25s;pointer-events:none;animation:none}" +
    "@keyframes mgFloat{from{transform:translateY(-5px)}to{transform:translateY(5px)}}" +
    /* nhân vật chuyển động (cô dặn 2026-12-09: "có animation bay bay, cho nhân vật chuyển động") */
    ".mg-rk i{display:inline-block;font-style:normal;animation:mgRk .5s ease-in-out infinite alternate}" +
    ".mg-rk::after{content:'';position:absolute;left:50%;top:92%;width:14px;height:22px;margin-left:-7px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:radial-gradient(circle at 50% 30%,#fffde7,#ffd54f 35%,#ff7043 70%,transparent 72%);transform-origin:50% 0;animation:mgFlick .12s ease-in-out infinite alternate}" +
    ".mg-pad::before{animation:mgStars 5s linear infinite}" +
    ".mg-spark{position:absolute;transform:translate(-50%,-50%);font-size:1.2rem;pointer-events:none;animation:mgSpark 1.2s ease-out forwards}" +
    "@keyframes mgSpark{0%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-20%) scale(.3)}}" +
    ".mg-plane svg{animation:mgPlane 1.8s ease-in-out infinite}" +
    ".mg-sway{display:inline-block;transform-origin:50% 90%;animation:mgSway 1.6s ease-in-out infinite}" +
    ".mg-look{display:inline-block;animation:mgLook 2.2s ease-in-out infinite}" +
    ".mg-radio{position:relative;display:inline-block;animation:mgBeat .5s ease-in-out infinite alternate}" +
    ".mg-radio i{position:absolute;top:-6px;font-style:normal;font-size:1.3rem;opacity:0;animation:mgNote 2s ease-out infinite}.mg-radio i:first-of-type{right:-18px}.mg-radio i:last-of-type{left:-16px;animation-delay:1s}" +
    ".mg-tilt{animation:mgTilt 3s ease-in-out infinite}" +
    "@keyframes mgFloatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}" +
    "@keyframes mgRk{from{transform:rotate(-45deg) translate(0,0)}to{transform:rotate(-45deg) translate(1px,-2px)}}" +
    "@keyframes mgFlick{from{transform:scaleY(.7);opacity:.8}to{transform:scaleY(1.25);opacity:1}}" +
    "@keyframes mgStars{from{background-position:0 0}to{background-position:0 40px}}" +
    "@keyframes mgPlane{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-7px) rotate(3deg)}}" +
    "@keyframes mgSway{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}" +
    "@keyframes mgLook{0%,100%{transform:translate(0,0)}25%{transform:translate(6px,-4px)}50%{transform:translate(0,-8px)}75%{transform:translate(-6px,-4px)}}" +
    "@keyframes mgBeat{from{transform:scale(1)}to{transform:scale(1.07) rotate(2deg)}}" +
    "@keyframes mgNote{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(-34px) rotate(15deg)}}" +
    "@keyframes mgTilt{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}" +
    "@keyframes mgWiggle{0%,100%{transform:translateX(0) scaleX(1)}50%{transform:translateX(-3px) scaleX(1.1)}}" +
    "@keyframes mgWave{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}" +
    "@keyframes mgBreath{0%,100%{transform:scale(1,1)}50%{transform:scale(1.08,.92)}}" +
    "@keyframes mgGlow{0%,100%{box-shadow:inset 0 -10px 30px rgba(0,0,0,.25),0 0 10px rgba(149,117,205,.4)}50%{box-shadow:inset 0 -10px 30px rgba(0,0,0,.25),0 0 30px rgba(186,104,200,.9)}}" +
    "@media (max-width:560px){.mg-launch{flex-direction:row}.mg-pad{flex-basis:64px}.mg-star .w{font-size:.95rem;padding:2px 9px}}" +
    "@media (prefers-reduced-motion:reduce){.mg-rk,.mg-rk.go,.mg-witch,.mg-mw{transition:none}.mg-star .s,.mg-head.fly,.mg-seg,.mg-star.wrong,.mg-mw.wrong{animation:none}.mg-car .chip.gt{transition:none}.lg-say.mg-say,.mg-cloud,.mg-bal,.mg-frog,.mg-frog.hop,.mg-rk i,.mg-rk::after,.mg-pad::before,.mg-plane svg,.mg-sway,.mg-look,.mg-radio,.mg-radio i,.mg-tilt,.mg-witch .wb,.mg-head,.mg-seg,.mg-ball{animation:none}.mg-blur{transition:none}}";
  document.head.appendChild(css);

  /* ---------- trò cũ của Lớp 1 (speaking.js: Listen / Look / Fill / Memory / Say it; word-games.js: Word race, Go fishing, Metro, Royal guard)
     thêm chuyển động và nút loa to (cô dặn 2026-12-09). Chỉ áp cho html[data-grade="lop-1"], không đụng Mầm non và Lớp 4 ---------- */
  var old = document.createElement("style");
  old.textContent =
    "html[data-grade=\"lop-1\"] .sk-gq{animation:mgIn .35s ease-out}" +
    "html[data-grade=\"lop-1\"] .sk-gpic{display:inline-block;animation:mgFloatY 2.4s ease-in-out infinite}" +
    "html[data-grade=\"lop-1\"] .sk-gq [data-g=hear]{font-size:1.35rem;padding:14px 30px;animation:mgCall 1.6s ease-in-out infinite}" +
    "html[data-grade=\"lop-1\"] .sk-ctl [data-g=mic]{animation:mgCall 1.6s ease-in-out infinite}" +
    "html[data-grade=\"lop-1\"] .sk-opt{transition:transform .15s,box-shadow .15s;animation:mgPopIn .35s ease-out backwards}" +
    "html[data-grade=\"lop-1\"] .sk-opt:nth-child(2){animation-delay:.07s}" +
    "html[data-grade=\"lop-1\"] .sk-opt:nth-child(3){animation-delay:.14s}" +
    "html[data-grade=\"lop-1\"] .sk-opt:nth-child(4){animation-delay:.21s}" +
    "html[data-grade=\"lop-1\"] .sk-opt:hover:not(:disabled){transform:translateY(-4px);box-shadow:0 6px 12px rgba(0,0,0,.1)}" +
    "html[data-grade=\"lop-1\"] .sk-opt.ok{animation:mgJoy .55s ease-out;box-shadow:0 0 0 6px rgba(76,175,80,.25)}" +
    "html[data-grade=\"lop-1\"] .sk-opt.bad{animation:skShake .3s}" +
    "html[data-grade=\"lop-1\"] .sk-gap{animation:mgBlink .9s ease-in-out infinite alternate}" +
    "html[data-grade=\"lop-1\"] .sk-gword{animation:mgJoy .55s ease-out}" +
    "html[data-grade=\"lop-1\"] .sk-prog i.c{animation:mgDot 1s ease-in-out infinite}" +
    "html[data-grade=\"lop-1\"] .sk-mc{transition:transform .15s}html[data-grade=\"lop-1\"] .sk-mc:hover:not(.up):not(.ok){transform:translateY(-4px) rotate(-2deg)}" +
    "html[data-grade=\"lop-1\"] .sk-mc.up{animation:mgFlip .3s ease-out}html[data-grade=\"lop-1\"] .sk-mc.ok{animation:mgJoy .55s ease-out}" +
    "html[data-grade=\"lop-1\"] .sk-mc:not(.up):not(.ok) .back{display:inline-block;animation:mgWob 2.6s ease-in-out infinite}" +
    "html[data-grade=\"lop-1\"] .sk-gend>*,html[data-grade=\"lop-1\"] .lg-done>*{animation:mgPopIn .45s ease-out backwards}" +
    "html[data-grade=\"lop-1\"] .sk-gend>*:nth-child(2),html[data-grade=\"lop-1\"] .lg-done>*:nth-child(2){animation-delay:.15s}" +
    "html[data-grade=\"lop-1\"] .sk-gend>*:nth-child(3),html[data-grade=\"lop-1\"] .lg-done>*:nth-child(3){animation-delay:.3s}" +
    "html[data-grade=\"lop-1\"] .sk-gend>*:nth-child(4),html[data-grade=\"lop-1\"] .lg-done>*:nth-child(4){animation-delay:.45s}" +
    "html[data-grade=\"lop-1\"] .lg-say,html[data-grade=\"lop-1\"] .lg-say.sm{width:84px;height:84px;border-width:4px;box-shadow:0 4px 0 var(--lg-line)}html[data-grade=\"lop-1\"] .lg-say svg,html[data-grade=\"lop-1\"] .lg-say.sm svg{width:42px;height:42px}" +
    "html[data-grade=\"lop-1\"] .lg-say:not(.heard){animation:mgCall 1.6s ease-in-out infinite}" +
    "html[data-grade=\"lop-1\"] .lg-head{animation:mgIn .35s ease-out}html[data-grade=\"lop-1\"] .lg-head .lg-pic{display:inline-block;animation:mgFloatY 2.4s ease-in-out infinite}" +
    "html[data-grade=\"lop-1\"] .lg-opt{transition:transform .15s,box-shadow .15s;animation:mgPopIn .35s ease-out backwards}" +
    "html[data-grade=\"lop-1\"] .lg-opt:nth-child(2){animation-delay:.07s}" +
    "html[data-grade=\"lop-1\"] .lg-opt:nth-child(3){animation-delay:.14s}" +
    "html[data-grade=\"lop-1\"] .lg-opt:nth-child(4){animation-delay:.21s}" +
    "html[data-grade=\"lop-1\"] .lg-opt:hover:not(:disabled){transform:translateY(-4px);box-shadow:0 6px 12px rgba(0,0,0,.1)}" +
    "html[data-grade=\"lop-1\"] .lg-opt.right{animation:mgJoy .55s ease-out;box-shadow:0 0 0 6px rgba(76,175,80,.25)}html[data-grade=\"lop-1\"] .lg-opt.shake{animation:lgShake .35s}" +
    "html[data-grade=\"lop-1\"] .lg-car{animation:mgVroom .25s ease-in-out infinite alternate}html[data-grade=\"lop-1\"] .lg-finish{display:inline-block;transform-origin:20% 100%;animation:mgSway 1.2s ease-in-out infinite}" +
    "html[data-grade=\"lop-1\"] .lg-pond::after{content:'';position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(circle,rgba(255,255,255,.55) 0 4px,transparent 5px),radial-gradient(circle,rgba(255,255,255,.4) 0 2px,transparent 3px);background-size:170px 210px,113px 150px;background-position:10px 0,60px 40px;animation:mgBubbles 6s linear infinite}" +
    "html[data-grade=\"lop-1\"] .lg-fish{z-index:1}" +
    "html[data-grade=\"lop-1\"] .lg-train{animation:mgVroomX .3s ease-in-out infinite alternate}html[data-grade=\"lop-1\"] .lg-st.on{animation:mgJoy .4s ease-out}" +
    "html[data-grade=\"lop-1\"] .lg-tile{transition:transform .15s;animation:mgPopIn .3s ease-out backwards}html[data-grade=\"lop-1\"] .lg-tile:hover{transform:translateY(-3px)}html[data-grade=\"lop-1\"] .lg-tile.wrong{animation:lgShake .35s}" +
    "html[data-grade=\"lop-1\"] .lg-slot.on{animation:mgJoy .45s ease-out}" +
    "html[data-grade=\"lop-1\"] .lg-gate>span:nth-child(3){display:inline-block;animation:mgMarch 1s ease-in-out infinite}html[data-grade=\"lop-1\"] .lg-gate .in{animation:mgFloatY 1.2s ease-in-out infinite}html[data-grade=\"lop-1\"] .lg-bub{animation:mgPopIn .4s ease-out}" +
    "@keyframes mgIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes mgPopIn{from{opacity:0;transform:scale(.6)}70%{transform:scale(1.06)}to{opacity:1;transform:none}}@keyframes mgJoy{0%{transform:scale(1)}35%{transform:scale(1.15) rotate(-3deg)}65%{transform:scale(.97) rotate(2deg)}100%{transform:scale(1)}}@keyframes mgBlink{from{opacity:1}to{opacity:.35}}@keyframes mgDot{0%,100%{transform:scale(1.3)}50%{transform:scale(1.6)}}@keyframes mgFlip{from{transform:rotateY(90deg)}to{transform:rotateY(0)}}@keyframes mgWob{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg) scale(1.1)}}@keyframes mgVroom{from{margin-top:0}to{margin-top:-2px}}@keyframes mgVroomX{from{margin-top:0}to{margin-top:-3px}}@keyframes mgBubbles{from{background-position:10px 0,60px 40px}to{background-position:10px -210px,60px -110px}}@keyframes mgMarch{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-4px) rotate(4deg)}}" +
    "@media (prefers-reduced-motion:reduce){html[data-grade=\"lop-1\"] .sk-gq,html[data-grade=\"lop-1\"] .sk-gpic,html[data-grade=\"lop-1\"] .sk-gq [data-g=hear],html[data-grade=\"lop-1\"] .sk-ctl [data-g=mic],html[data-grade=\"lop-1\"] .sk-opt,html[data-grade=\"lop-1\"] .sk-gap,html[data-grade=\"lop-1\"] .sk-gword,html[data-grade=\"lop-1\"] .sk-prog i.c,html[data-grade=\"lop-1\"] .sk-mc,html[data-grade=\"lop-1\"] .sk-mc .back,html[data-grade=\"lop-1\"] .sk-gend>*,html[data-grade=\"lop-1\"] .lg-done>*,html[data-grade=\"lop-1\"] .lg-say,html[data-grade=\"lop-1\"] .lg-head,html[data-grade=\"lop-1\"] .lg-head .lg-pic,html[data-grade=\"lop-1\"] .lg-opt,html[data-grade=\"lop-1\"] .lg-car,html[data-grade=\"lop-1\"] .lg-finish,html[data-grade=\"lop-1\"] .lg-pond::after,html[data-grade=\"lop-1\"] .lg-train,html[data-grade=\"lop-1\"] .lg-st.on,html[data-grade=\"lop-1\"] .lg-tile,html[data-grade=\"lop-1\"] .lg-slot.on,html[data-grade=\"lop-1\"] .lg-gate>span,html[data-grade=\"lop-1\"] .lg-gate .in,html[data-grade=\"lop-1\"] .lg-bub{animation:none!important}}";
  document.head.appendChild(old);

  /* ---------- dùng chung ---------- */
  var vi = function (c, t) { return c.viT ? c.viT(t) : ""; };
  /* ◀ câu trước · Next ▶ câu sau (cô dặn 2026-12-09). Câu bỏ qua không tính sai: điểm tính theo các câu đã trả lời (S.ans). */
  function navAdd() {
    if (!S || S.over || !CTX || !CTX.box || CTX.box.querySelector(".lg-nav")) return;
    CTX.box.insertAdjacentHTML("beforeend", '<div class="lg-nav"><button class="lg-navb" type="button" data-mg="prev"' + (S.i ? "" : " disabled") +
      ' aria-label="Back">◀</button><button class="lg-navb go" type="button" data-mg="next">Next ▶</button></div>');
  }
  function mark() { S.ans[S.i] = S.tries === 0; S.ok = 0; for (var k in S.ans) if (S.ans[k]) S.ok++; }
  function answered() { var r = []; for (var k = 0; k < S.n; k++) if (k in S.ans) r.push(S.ans[k]); return r; }
  /* sang câu khác: S mới (chép S cũ) để các hẹn giờ của câu đang dở tự bỏ */
  function jump(c, d) {
    if (S.i + d < 0) return;
    var o = {}, k; for (k in S) o[k] = S[k]; S = o; S.lock = false; S.i += d;
    if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) {}
    QF[S.kind](c);
  }
  function top() { later(navAdd, 0); return '<div class="lg-top"><span>' + (S.i + 1) + " / " + S.n + "</span><span>" + (S.ok ? "⭐".repeat(S.ok) : "") + "</span></div>"; }
  /* loa TO (cô dặn 2026-12-09: để bé thấy và bấm nghe), nhún nhẹ tới khi bé bấm lần đầu */
  function say(c) { return '<button class="lg-say mg-say" type="button" data-mg="hear" aria-label="Listen">' + c.SPK + "</button>"; }
  function head(c, en, vn) { return '<div class="lg-head">' + say(c) + '<span class="muted">' + c.esc(en) + vi(c, vn) + "</span></div>"; }
  function good(c) { if (c.chime) c.chime(true); }
  function bad(c) { if (c.chime) c.chime(false); }
  function shake(b) { b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong"); }
  function finish(c, extra, extraVi) {
    var res = answered(), sc = c.KID.score({ ok: S.ok, n: res.length || S.n, res: res });
    S.over = true;
    c.box.innerHTML = '<div class="lg-done"><p style="margin:0;font-size:1.3rem;font-weight:800">' + c.esc(extra) + vi(c, extraVi) + "</p>" + sc.html +
      '<button class="btn primary" type="button" data-mg="again">↺ Play again</button></div>';
    c.speak(extra.replace(/^\W+/, "") + " " + sc.say);
    if (c.onEnd) c.onEnd(sc.stars);
  }
  /* câu ngắn 3–5 chữ: tách câu ví dụ theo " – ", " / " rồi theo dấu . ! ? */
  /* Lớp 4, người lớn: câu ví dụ dài, ít câu 3–5 chữ; khi chưa đủ 4 câu thì nhận câu tới 7 chữ (cô dặn 2026-12-15: bài tập về nhà có đủ trò như Swap it!) */
  function short(c) { var a = shortN(c, 5); return a.length >= 4 ? a : shortN(c, 7); }
  function shortN(c, max) {
    var out = [];
    (c.sentences || []).forEach(function (p) {
      String(p).replace(/<[^>]+>/g, "").split(/\s+[–\/]\s+/).forEach(function (part) {
        (part.match(/[^.!?]+[.!?]*/g) || []).forEach(function (s) {
          s = s.trim(); var n = s.split(/\s+/).length;
          if (n >= 3 && n <= max && out.indexOf(s) < 0 && !/_{2,}|…|\{|\(/.test(s)) out.push(s);
        });
      });
    });
    return out;
  }
  function pickQs(c, k) { var a = c.shuffle(short(c)); return a.slice(0, Math.min(k, a.length)); }
  function sentSlots(c) {
    return '<div class="lg-sent" data-no-vi>' + S.words.map(function (w, k) { return '<span class="lg-slot' + (k < S.pos ? " on" : "") + '">' + (k < S.pos ? c.esc(w) : "&nbsp;") + "</span>"; }).join("") + "</div>";
  }
  function fillSlot(c) { var sl = c.box.querySelectorAll(".lg-slot")[S.pos]; if (sl) { sl.textContent = S.words[S.pos]; sl.classList.add("on"); } }
  /* xáo chữ, tránh trùng đúng thứ tự gốc */
  function mixed(c, ws) {
    var t = ws.slice();
    for (var k = 0; k < 6; k++) { t = c.shuffle(ws); if (t.join(" ") !== ws.join(" ")) break; }
    return t;
  }
  /* xong một câu: chấm, đọc cả câu, rồi sang câu sau */
  function roundDone(c, next, wait) {
    mark(); good(c); S.lock = true;
    var mine = S, done = false, go = function () { if (!done && S === mine) { done = true; S.lock = false; S.i++; next(c); } };
    later(function () { if (S === mine) c.speak(S.qs[S.i], { onend: function () { later(go, 600); } }); }, wait || 0);
    later(go, (wait || 0) + 2500 + S.words.length * 500);
  }

  /* ---------- 🚀 Rocket ---------- */
  function rocket(c) { S.qs = pickQs(c, 5); S.n = S.qs.length; rocketQ(c); }
  function rocketQ(c) {
    if (S.i >= S.n) return finish(c, "🚀 Blast off! You reached the moon!", "Phóng! Con đã bay tới Mặt Trăng!");
    S.words = S.qs[S.i].split(/\s+/); S.pos = 0; S.tries = 0;
    c.box.innerHTML = top() + head(c, "Tap the words in order. Fly the rocket to the moon!", "Bấm các chữ theo đúng thứ tự để tên lửa bay lên Mặt Trăng") +
      '<div class="mg-launch"><div class="mg-pad" aria-hidden="true"><span class="mg-moon">🌕</span><span class="mg-rk"><i>🚀</i></span></div><div class="mg-main">' + sentSlots(c) +
      '<div class="lg-tiles" data-no-vi>' + mixed(c, S.words).map(function (t) { return '<button class="lg-tile" type="button" data-mg="rtile" data-w="' + c.esc(t) + '">' + c.esc(t) + "</button>"; }).join("") + "</div></div></div>";
  }
  function rocketPick(c, b) {
    if (S.lock || b.classList.contains("used") || S.pos >= S.words.length) return;
    if (b.getAttribute("data-w") !== S.words[S.pos]) { S.tries++; shake(b); bad(c); return; }
    b.classList.remove("wrong"); b.classList.add("used"); fillSlot(c); S.pos++;
    var rk = c.box.querySelector(".mg-rk");
    if (S.pos < S.words.length) { if (rk) rk.style.bottom = (6 + (S.pos / S.words.length) * 62) + "%"; return; }
    if (rk) { rk.style.bottom = ""; rk.classList.add("go"); }
    roundDone(c, rocketQ, 300);
  }

  /* ---------- 🧹 Magic broom ---------- */
  var CELLS = [[16, 22], [50, 20], [82, 34], [20, 62], [52, 58], [82, 74]];
  function broom(c) { S.qs = pickQs(c, 5); S.n = S.qs.length; broomQ(c); }
  function broomQ(c) {
    if (S.i >= S.n) return finish(c, "🧹 You collected all the stars!", "Con đã nhặt hết các ngôi sao!");
    S.words = S.qs[S.i].split(/\s+/); S.pos = 0; S.tries = 0;
    var cells = c.shuffle(CELLS.slice()), order = mixed(c, S.words);
    c.box.innerHTML = top() + head(c, "Fly to the stars in order and make a sentence!", "Bay tới các ngôi sao theo đúng thứ tự để ghép thành câu") +
      '<div class="mg-night" data-no-vi><span class="mg-witch" style="left:7%;top:86%" aria-hidden="true"><span class="wb">🧙‍♀️<b>🧹</b></span></span>' +
      order.map(function (t, k) {
        var p = cells[k], x = p[0] + (Math.random() * 6 - 3), y = p[1] + (Math.random() * 6 - 3);
        return '<button class="mg-star" type="button" data-mg="star" data-w="' + c.esc(t) + '" style="left:' + x.toFixed(1) + "%;top:" + y.toFixed(1) + '%"><span class="s" aria-hidden="true">⭐</span><span class="w">' + c.esc(t) + "</span></button>";
      }).join("") + "</div>" + sentSlots(c);
  }
  function broomPick(c, b) {
    if (S.lock || b.classList.contains("got") || S.pos >= S.words.length) return;
    if (b.getAttribute("data-w") !== S.words[S.pos]) { S.tries++; shake(b); bad(c); return; }
    b.classList.remove("wrong"); b.classList.add("got"); fillSlot(c); S.pos++;
    var wt = c.box.querySelector(".mg-witch");
    if (wt) {
      /* vệt ✨ dọc đường bay */
      var x0 = parseFloat(wt.style.left), y0 = parseFloat(wt.style.top), x1 = parseFloat(b.style.left), y1 = parseFloat(b.style.top);
      [0, 1, 2, 3].forEach(function (k) {
        later(function () {
          var sp = document.createElement("span"); sp.className = "mg-spark"; sp.textContent = "✨";
          sp.style.left = (x0 + (x1 - x0) * k / 4) + "%"; sp.style.top = (y0 + (y1 - y0) * k / 4) + "%";
          if (wt.parentNode) wt.parentNode.appendChild(sp); later(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 1200);
        }, k * 140);
      });
      wt.style.left = b.style.left; wt.style.top = b.style.top;
    }
    if (S.pos >= S.words.length) roundDone(c, broomQ, 500);
  }

  /* ---------- 🐒 Mix-up: tráo hai chữ, bé đổi lại ---------- */
  function mixup(c) {
    /* câu phải có ít nhất hai chữ khác nhau thì mới tráo được */
    S.qs = c.shuffle(short(c)).filter(function (s) { var w = s.split(/\s+/); return w.some(function (x) { return x !== w[0]; }); }).slice(0, 5);
    S.n = S.qs.length; mixDemo(c);
  }
  /* 👀 câu mẫu (cô dặn 2026-12-11: "làm 1 câu mẫu, không ai hiểu cách chơi"): khỉ đọc câu đúng → tráo hai chữ →
     tay 👆 bấm chữ thứ nhất, rồi chữ thứ hai → đổi lại, câu xanh → "Now you try!". Dùng câu ngoài 5 câu hỏi nếu có. */
  function mixDemo(c) {
    var s = short(c).filter(function (x) { return S.qs.indexOf(x) < 0 && x.split(/\s+/).length >= 4; })[0] || S.qs[0];
    var w = s.split(/\s+/), n = w.length, m = n >= 4 ? n - 1 : n, i = 0, j = -1, k;
    for (k = m - 1; k > 0; k--) if (w[k] !== w[0]) { j = k; break; }
    if (j < 0) return mixQ(c);
    var mix = w.slice(); mix[i] = w[j]; mix[j] = w[i];
    S.demo = true; var mine = S;
    c.box.innerHTML =
      '<div class="mg-tip"><span class="mg-sway" aria-hidden="true">🐒</span><span class="lg-bub mg-dbub"></span></div>' +
      '<div class="mg-mix mg-demo" data-no-vi aria-hidden="true"></div>' +
      '<div class="lg-nav"><button class="lg-navb go" type="button" data-mg="mxgo">Let\'s play! ▶' + vi(c, "Chơi thôi!") + "</button></div>";
    function row(ws, sel, ok, hand) {
      var r = c.box.querySelector(".mg-demo"); if (!r) return;
      r.innerHTML = ws.map(function (t, x) {
        return '<span class="mg-mw' + (ok ? " mg-ok" : x === sel ? " sel" : "") + '">' + c.esc(t) + (x === hand ? '<span class="mg-hand">👆</span>' : "") + "</span>";
      }).join("");
    }
    function bub(en, vn) { var b = c.box.querySelector(".mg-dbub"); if (b) b.innerHTML = c.esc(en) + vi(c, vn); }
    function at(ms, f) { later(function () { if (S === mine && S.demo) f(); }, ms); }
    bub("Watch me first!", "Xem tớ làm mẫu trước nhé!"); row(w, -1, true, -1); c.speak("Watch me first! " + s);
    at(3200, function () { bub("Oops! Two words are in the wrong place.", "Ối! Hai chữ bị đổi chỗ rồi."); row(mix, -1, false, -1); c.speak("Oops!"); });
    at(5200, function () { bub("Tap this word…", "Bấm chữ này…"); row(mix, i, false, i); });
    at(6800, function () { bub("…and this word. Swap!", "…rồi bấm chữ này. Đổi chỗ!"); row(mix, i, false, j); });
    at(8400, function () { bub("Yay! Now it's right. Now you try!", "Đúng rồi! Giờ đến lượt con!"); row(w, -1, true, -1); good(c); c.speak(s + ". Now you try!"); });
  }
  function mixGo(c) {
    var back = S.demoBack, t = S.tries; S.demo = false; S.demoBack = false;
    if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) {}
    mixQ(c); if (back) S.tries = t;
  }
  function mixQ(c) {
    if (S.i >= S.n) return finish(c, "🐒 Thank you! All the sentences are right now.", "Cảm ơn con! Giờ các câu đều đúng rồi.");
    S.words = S.qs[S.i].split(/\s+/); S.tries = 0; S.sel = -1; S.pos = 0; S.hint = -1;
    /* câu từ 4 chữ: không tráo chữ cuối (chữ mang dấu . ! ?), để câu bị tráo vẫn trông như một câu */
    var i, j, n = S.words.length, m = n >= 4 && S.words.slice(0, n - 1).some(function (x) { return x !== S.words[0]; }) ? n - 1 : n;
    do { i = Math.floor(Math.random() * m); j = Math.floor(Math.random() * m); } while (i === j || S.words[i] === S.words[j]);
    S.cur = S.words.slice(); S.cur[i] = S.words[j]; S.cur[j] = S.words[i];
    c.box.innerHTML = top() +
      '<div class="mg-tip" aria-hidden="true"><span class="mg-sway">🐒</span><span class="lg-bub">Oops! Two words are in the wrong place.' + vi(c, "Ối! Hai chữ bị đổi chỗ rồi.") + '</span></div>' +
      head(c, "Tap two words to swap them back.", "Bấm hai chữ để đổi chỗ lại cho đúng") + '<div class="mg-mix" data-no-vi></div>' +
      '<div style="text-align:center"><button class="mg-show" type="button" data-mg="mxdemo">👀 Show me' + vi(c, "Xem mẫu") + "</button></div>";
    mixRow(c);
  }
  function mixRow(c, okAll) {
    var row = c.box.querySelector(".mg-mix"); if (!row) return;
    row.innerHTML = S.cur.map(function (t, k) { return '<button class="mg-mw' + (okAll ? " mg-ok" : k === S.sel ? " sel" : k === S.hint ? " hint" : "") + '" type="button" data-mg="mw" data-k="' + k + '">' + c.esc(t) + "</button>"; }).join("");
  }
  function mixPick(c, b) {
    if (S.lock) return;
    var k = +b.getAttribute("data-k");
    if (S.sel < 0) { S.sel = k; mixRow(c); return; }
    if (S.sel === k) { S.sel = -1; mixRow(c); return; }
    var a = S.sel, t = S.cur[a]; S.cur[a] = S.cur[k]; S.cur[k] = t; S.sel = -1;
    if (S.cur.join(" ") === S.words.join(" ")) { mixRow(c, true); S.pos = S.words.length; return roundDone(c, mixQ, 200); }
    /* đổi chưa đúng: hoàn về ngay, rung hai nút */
    t = S.cur[a]; S.cur[a] = S.cur[k]; S.cur[k] = t;
    /* gợi ý: chữ đầu tiên đang sai chỗ nhấp nháy vàng, để bé không bị kẹt (cô báo 2026-12-11: "lỗi hoài") */
    S.tries++; bad(c);
    for (var h = 0; h < S.cur.length; h++) if (S.cur[h] !== S.words[h]) { S.hint = h; break; }
    mixRow(c);
    var bs = c.box.querySelectorAll(".mg-mw"); [a, k].forEach(function (x) { if (bs[x]) shake(bs[x]); });
    var mine = S;
    /* rung xong thì bỏ màu đỏ, không để hai nút đỏ mãi */
    later(function () { if (S !== mine) return; [].forEach.call(c.box.querySelectorAll(".mg-mw.wrong"), function (x) { x.classList.remove("wrong"); }); }, 700);
  }

  /* ---------- 🐛 Caterpillar: chọn 1 trong 2 chữ đi tiếp theo ---------- */
  function cater(c) { S.qs = pickQs(c, 5); S.n = S.qs.length; S.all = []; short(c).forEach(function (s) { S.all = S.all.concat(s.split(/\s+/)); }); caterQ(c); }
  function caterQ(c) {
    if (S.i >= S.n) return finish(c, "🦋 All the caterpillars turned into butterflies!", "Các bạn sâu đã hóa thành bướm hết rồi!");
    S.words = S.qs[S.i].split(/\s+/); S.pos = 0; S.tries = 0; caterShow(c);
  }
  function caterShow(c, flying) {
    var right = S.words[S.pos], opts = "";
    if (!flying) {
      var low = function (x) { return x.toLowerCase(); };
      var rest = S.words.slice(S.pos + 1).filter(function (x) { return low(x) !== low(right); });
      var pool = rest.length ? rest : S.all.filter(function (x) { return low(x) !== low(right) && S.words.indexOf(x) < 0; });
      var wrong = c.shuffle(pool)[0] || "";
      opts = '<div class="mg-two" data-no-vi>' + c.shuffle(wrong ? [right, wrong] : [right]).map(function (t) { return '<button class="lg-opt" type="button" data-mg="cat" data-w="' + c.esc(t) + '">' + c.esc(t) + "</button>"; }).join("") + "</div>";
    }
    c.box.innerHTML = top() + head(c, "Which word comes next? Help the caterpillar grow!", "Chữ nào đứng tiếp theo? Giúp sâu con lớn lên!") +
      '<div class="mg-cat" data-no-vi><span class="mg-head' + (flying ? " fly" : "") + '" aria-hidden="true">' + (flying ? "🦋" : "🐛") + "</span>" +
      S.words.slice(0, S.pos).map(function (t) { return '<span class="mg-seg">' + c.esc(t) + "</span>"; }).join("") + "</div>" + opts;
  }
  function caterPick(c, b) {
    if (S.lock || S.pos >= S.words.length) return;
    if (b.getAttribute("data-w") !== S.words[S.pos]) { if (!b.classList.contains("wrong")) S.tries++; b.classList.add("wrong"); b.disabled = true; bad(c); return; }
    S.pos++;
    if (S.pos < S.words.length) { caterShow(c); return; }
    caterShow(c, true); roundDone(c, caterQ, 300);
  }

  /* ---------- dùng chung cho các trò sau ---------- */
  function hit(c) { mark(); good(c); }
  function nextQ(c, fn, ms) { S.lock = true; var mine = S; later(function () { if (S === mine) { S.lock = false; S.i++; fn(c); } }, ms); }
  function words(c) {
    var seen = {}, out = [];
    (c.words || []).forEach(function (w) { if (w[1] && !seen[w[0]] && !seen["w:" + w[1]]) { seen[w[0]] = seen["w:" + w[1]] = 1; out.push(w); } });
    return out;
  }
  function distract(c, ans, k) { return c.shuffle(words(c).filter(function (w) { return w[1] !== ans[1] && w[0] !== ans[0]; })).slice(0, k); }
  var LOW = /^[a-z'-]+$/;
  /* chữ thường đứng giữa câu (không viết hoa, không mang dấu câu) + từ đơn của Unit: dùng làm lựa chọn sai */
  function mids(c) {
    var out = [];
    short(c).forEach(function (s) { s.split(/\s+/).slice(1, -1).forEach(function (x) { if (LOW.test(x) && out.indexOf(x) < 0) out.push(x); }); });
    words(c).forEach(function (w) { if (LOW.test(w[1]) && out.indexOf(w[1]) < 0) out.push(w[1]); });
    return out;
  }
  /* câu hỏi có loa đọc câu hỏi (cô dặn 2026-12-09: "nên có phần nghe đọc câu hỏi"); máy cũng tự đọc khi hiện câu */
  function headNo(c, en, vn) {
    later(function () { if (S && !S.over) c.speak(en); }, 250);
    return '<div class="lg-head"><button class="lg-say mg-say" type="button" data-mg="ask" data-t="' + c.esc(en) + '" aria-label="Listen to the question">' + c.SPK + '</button><span class="muted">' + c.esc(en) + vi(c, vn) + "</span></div>";
  }
  function optBtns(c, list, act, cls) {
    return '<div class="' + (cls || "lg-opts") + '" data-no-vi>' + list.map(function (t) { return '<button class="lg-opt" type="button" data-mg="' + act + '" data-w="' + c.esc(t) + '">' + c.esc(t) + "</button>"; }).join("") + "</div>";
  }
  function wrongOpt(c, b) { if (!b.classList.contains("wrong")) S.tries++; b.classList.add("wrong"); b.disabled = true; bad(c); }
  function rightOpt(c, b) { b.classList.add("right"); [].forEach.call(c.box.querySelectorAll(".lg-opt"), function (x) { x.disabled = true; }); }

  /* ---------- 🐸 Frog jump: nghe câu, chọn chữ còn thiếu ---------- */
  function frog(c) {
    S.mids = mids(c);
    S.qs = c.shuffle(short(c).filter(function (s) { return s.split(/\s+/).slice(1, -1).some(function (x) { return LOW.test(x); }); })).slice(0, 6);
    S.n = S.qs.length; frogQ(c);
  }
  function frogQ(c) {
    if (S.i >= S.n) return finish(c, "🐸 The frog crossed the pond!", "Ếch đã nhảy qua ao rồi!");
    S.words = S.qs[S.i].split(/\s+/); S.tries = 0;
    var can = []; S.words.forEach(function (x, k) { if (k > 0 && k < S.words.length - 1 && LOW.test(x)) can.push(k); });
    S.gap = c.shuffle(can)[0];
    var ans = S.words[S.gap], opts = c.shuffle([ans].concat(c.shuffle(S.mids.filter(function (x) { return x !== ans && S.words.indexOf(x) < 0; })).slice(0, 2)));
    c.box.innerHTML = top() + head(c, "Listen. Which word is missing? Help the frog cross the pond!", "Nghe câu. Thiếu chữ nào? Giúp ếch nhảy qua ao!") +
      '<div class="mg-pond" data-no-vi><span class="mg-frog" aria-hidden="true">🐸</span>' +
      S.words.map(function (x, k) { return '<span class="mg-lily' + (k === S.gap ? " gap" : "") + '">' + (k === S.gap ? "?" : c.esc(x)) + "</span>"; }).join("") +
      '<span class="mg-goal" aria-hidden="true">🌸</span></div>' + optBtns(c, opts, "frog");
    later(function () { if (S && S.kind === "frog") c.speak(S.qs[S.i]); }, 300);
  }
  function frogPick(c, b) {
    if (S.lock) return;
    if (b.getAttribute("data-w") !== S.words[S.gap]) return wrongOpt(c, b);
    rightOpt(c, b); hit(c); S.lock = true;
    var pad = c.box.querySelector(".mg-lily.gap"); if (pad) { pad.textContent = S.words[S.gap]; pad.classList.add("on"); }
    var fr = c.box.querySelector(".mg-frog"), mine = S, hop = function () {
      if (S !== mine || !fr || !fr.nextElementSibling || fr.nextElementSibling.classList.contains("mg-goal")) return;
      fr.parentNode.insertBefore(fr, fr.nextElementSibling.nextElementSibling);
      fr.classList.remove("hop"); void fr.offsetWidth; fr.classList.add("hop"); later(hop, 260);
    };
    hop();
    later(function () { if (S === mine) c.speak(S.qs[S.i]); }, 300);
    nextQ(c, frogQ, 1200 + S.words.length * 500);
  }

  /* ---------- 🧩 Puzzle: máy đọc câu, bé chọn mảnh ghép nửa sau cho nửa đầu.
     (Bản cũ ghép 3 cặp cùng lúc, cô thấy khó hiểu và có nhiều cách ghép đúng: 2026-12-09.)
     Mảnh sai lấy nửa sau của câu khác, khác chữ (không chỉ khác dấu câu). ---------- */
  function halves(s) { var w = s.split(/\s+/), k = Math.ceil(w.length / 2); return [w.slice(0, k).join(" "), w.slice(k).join(" ")]; }
  function bareT(t) { return t.toLowerCase().replace(/[^a-z' ]/g, "").trim(); }
  function puzzle(c) { S.all = short(c); S.qs = c.shuffle(S.all).slice(0, 6); S.n = S.qs.length; puzzleQ(c); }
  function puzzleQ(c) {
    if (S.i >= S.n) return finish(c, "🧩 All the puzzles are done!", "Con đã ghép xong hết rồi!");
    var q = S.qs[S.i], h = halves(q), seen = [bareT(h[1])], wrong = [];
    c.shuffle(S.all).forEach(function (o) { var t = halves(o)[1], k = bareT(t); if (wrong.length < 2 && o !== q && seen.indexOf(k) < 0) { seen.push(k); wrong.push(t); } });
    S.h = h; S.tries = 0;
    c.box.innerHTML = top() + head(c, "Listen and finish the sentence!", "Nghe rồi chọn mảnh ghép để hoàn thành câu") +
      '<div class="mg-pzrow" data-no-vi><span class="mg-pzl">' + c.esc(h[0]) + '</span><span class="mg-pzslot">?</span></div>' +
      '<div class="mg-pzopts" data-no-vi>' + c.shuffle([h[1]].concat(wrong)).map(function (t) { return '<button class="mg-pzr" type="button" data-mg="pz" data-w="' + c.esc(t) + '">' + c.esc(t) + "</button>"; }).join("") + "</div>";
    later(function () { if (S && S.kind === "puzzle") c.speak(q); }, 300);
  }
  function pzPick(c, b) {
    if (S.lock) return;
    if (b.getAttribute("data-w") !== S.h[1]) { if (!b.classList.contains("wrong")) S.tries++; b.classList.add("wrong"); b.disabled = true; bad(c); return; }
    hit(c);
    [].forEach.call(c.box.querySelectorAll(".mg-pzr[data-mg]"), function (x) { x.disabled = true; });
    b.style.visibility = "hidden";
    var sl = c.box.querySelector(".mg-pzslot"); if (sl) { sl.className = "mg-pzr in"; sl.textContent = S.h[1]; }
    var row = c.box.querySelector(".mg-pzrow"); if (row) row.classList.add("done");
    var q = S.qs[S.i]; later(function () { if (S && S.qs && S.qs[S.i] === q) c.speak(q); }, 300);
    nextQ(c, puzzleQ, 1900 + q.split(/\s+/).length * 450);
  }

  /* ---------- 🕵️ Detective: câu đúng hay sai? (câu sai: tráo hai chữ cạnh nhau, không đọc to câu sai) ---------- */
  function swapAt(s) {
    var w = s.split(/\s+/), n = w.length, m = n >= 4 ? n - 1 : n, at = [];
    for (var i = 1; i + 1 < m; i++) if (w[i] !== w[i + 1]) at.push(i);
    return at;
  }
  function detect(c) {
    S.qs = c.shuffle(short(c).filter(function (s) { return swapAt(s).length; })).slice(0, 8);
    var yes = c.shuffle(S.qs.map(function (_, k) { return k < Math.ceil(S.qs.length / 2); }));
    S.items = S.qs.map(function (s, k) {
      if (yes[k]) return { s: s, show: s, ok: true };
      var at = swapAt(s), i = at[Math.floor(Math.random() * at.length)], w = s.split(/\s+/), t = w[i];
      w[i] = w[i + 1]; w[i + 1] = t; return { s: s, show: w.join(" "), ok: false };
    });
    S.n = S.qs.length; detQ(c);
  }
  function detQ(c) {
    if (S.i >= S.n) return finish(c, "🕵️ Case closed! Great detective work!", "Xong vụ án! Thám tử giỏi lắm!");
    var it = S.items[S.i]; S.tries = 0;
    c.box.innerHTML = top() + headNo(c, "Is this sentence right or wrong?", "Câu này đúng hay sai?") +
      '<div class="mg-case" data-no-vi><span class="mg-sway" aria-hidden="true" style="font-size:2.6rem">🕵️</span><span class="mg-note">' + c.esc(it.show) + '</span><span class="mg-look" aria-hidden="true" style="font-size:2rem">🔍</span></div>' +
      '<div class="mg-fix" data-no-vi></div>' +
      '<div class="lg-yn"><button class="lg-opt" type="button" data-mg="det" data-v="1" aria-label="Right">👍</button><button class="lg-opt" type="button" data-mg="det" data-v="0" aria-label="Wrong">👎</button></div>';
  }
  function detPick(c, b) {
    if (S.lock) return;
    var it = S.items[S.i];
    if ((b.getAttribute("data-v") === "1") !== it.ok) return wrongOpt(c, b);
    rightOpt(c, b); hit(c);
    if (!it.ok) {
      var n = c.box.querySelector(".mg-note"), f = c.box.querySelector(".mg-fix");
      if (n) n.classList.add("bad"); if (f) f.textContent = "✓ " + it.s;
    }
    c.speak((it.ok ? "Yes, it's right! " : "Yes, it's wrong! ") + it.s);
    nextQ(c, detQ, 2600 + it.s.split(/\s+/).length * 450);
  }

  /* ---------- 📻 Radio: nghe câu, chọn đúng câu vừa nghe. Hai câu kia là câu THẬT khác của Unit (không bịa câu sai),
     ưu tiên câu có nhiều chữ giống câu đúng để bé phải nghe kỹ ---------- */
  function variants(c, s) {
    var w = s.toLowerCase().split(/\s+/);
    return c.shuffle(short(c).filter(function (o) { return o !== s; })).map(function (o) {
      return { o: o, n: o.toLowerCase().split(/\s+/).filter(function (x) { return w.indexOf(x) >= 0; }).length };
    }).sort(function (x, y) { return y.n - x.n; }).slice(0, 2).map(function (x) { return x.o; });
  }
  function radio(c) { S.qs = c.shuffle(short(c)).slice(0, 6); S.n = S.qs.length; radioQ(c); }
  function radioQ(c) {
    if (S.i >= S.n) return finish(c, "📻 You listened really well!", "Con nghe giỏi lắm!");
    var q = S.qs[S.i]; S.tries = 0;
    c.box.innerHTML = top() + '<div class="mg-tip" aria-hidden="true"><span class="mg-radio" style="font-size:3rem">📻<i>🎵</i><i>🎶</i></span></div>' +
      head(c, "Listen. Which sentence did you hear?", "Nghe rồi chọn đúng câu con vừa nghe") + optBtns(c, c.shuffle([q].concat(variants(c, q))), "radio", "mg-list");
    later(function () { if (S && S.kind === "radio") c.speak(q); }, 300);
  }
  function radioPick(c, b) {
    if (S.lock) return;
    if (b.getAttribute("data-w") !== S.qs[S.i]) { wrongOpt(c, b); c.speak(S.qs[S.i]); return; }
    rightOpt(c, b); hit(c); nextQ(c, radioQ, 1300);
  }

  /* ---------- ✈️ Sky pilot: nhìn hình, lái máy bay vào đám mây có từ đúng ---------- */
  var LANES = [18, 50, 82];
  var PLANE = '<svg viewBox="0 0 64 40" width="72" height="45" aria-hidden="true"><path d="M8 16h40c8 0 12 3 12 5s-4 5-12 5H8z" fill="#e53935" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M8 16 4 4h8l8 12z" fill="#ffca28" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/><path d="M26 22h14l-10 14h-8z" fill="#ffca28" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>' +
    '<circle cx="46" cy="20" r="2.5" fill="#bbdefb"/><circle cx="38" cy="20" r="2.5" fill="#bbdefb"/><circle cx="30" cy="20" r="2.5" fill="#bbdefb"/></svg>';
  function plane(c) { S.qs = c.shuffle(words(c)).slice(0, 8); S.n = S.qs.length; planeQ(c); }
  function planeQ(c) {
    if (S.i >= S.n) return finish(c, "✈️ Great flying! We landed safely.", "Con lái giỏi lắm! Máy bay đã hạ cánh an toàn.");
    var q = S.qs[S.i]; S.tries = 0;
    var opts = c.shuffle([q].concat(distract(c, q, 2)));
    c.box.innerHTML = top() + '<div class="lg-head"><span class="lg-pic" aria-hidden="true">' + c.icon(q[0]) + '</span><span class="muted">Fly into the cloud with the right word!' + vi(c, "Lái máy bay vào đám mây có từ đúng!") + "</span></div>" +
      '<div class="mg-sky" data-no-vi><span class="mg-plane" style="top:50%">' + PLANE + "</span>" +
      opts.map(function (w, k) { return '<button class="mg-cloud" type="button" data-mg="cloud" data-w="' + c.esc(w[1]) + '" style="top:' + LANES[k] + '%">' + c.esc(w[1]) + "</button>"; }).join("") + "</div>";
  }
  function cloudPick(c, b) {
    if (S.lock || b.classList.contains("wrong")) return;
    var q = S.qs[S.i], pl = c.box.querySelector(".mg-plane"), ok = b.getAttribute("data-w") === q[1], mine = S;
    S.lock = true;
    if (pl) pl.style.top = b.style.top;
    later(function () { if (S === mine && pl) pl.style.left = Math.max(0, b.offsetLeft - 64) + "px"; }, 350);
    later(function () {
      if (S !== mine) return;
      if (ok) { b.classList.add("pop"); hit(c); c.speak(q[1]); nextQ(c, planeQ, 1200); S.lock = true; return; }
      S.tries++; b.classList.add("wrong"); bad(c); if (pl) pl.style.left = ""; S.lock = false;
    }, 1000);
  }

  /* ---------- 🔮 Crystal ball: hình mờ rõ dần, đoán từ ---------- */
  function ball(c) { S.qs = c.shuffle(words(c)).slice(0, 8); S.n = S.qs.length; ballQ(c); }
  function ballQ(c) {
    if (S.i >= S.n) return finish(c, "🔮 You can see everything!", "Con nhìn ra hết rồi!");
    var q = S.qs[S.i]; S.tries = 0;
    c.box.innerHTML = top() + headNo(c, "What's in the crystal ball? Guess the word!", "Trong quả cầu pha lê có gì? Con đoán xem!") +
      '<div class="mg-ballw" aria-hidden="true"><div class="mg-ball"><span class="mg-blur">' + c.icon(q[0]) + '</span></div><div class="mg-stand"></div></div>' +
      optBtns(c, c.shuffle([q].concat(distract(c, q, 2))).map(function (w) { return w[1]; }), "ball");
    later(function () { var b = c.box.querySelector(".mg-blur"); if (b) b.classList.add("clear"); }, 80);
  }
  function ballPick(c, b) {
    if (S.lock) return;
    var q = S.qs[S.i];
    if (b.getAttribute("data-w") !== q[1]) return wrongOpt(c, b);
    rightOpt(c, b); hit(c); var bl = c.box.querySelector(".mg-blur"); if (bl) bl.classList.add("now");
    c.speak(q[1]); nextQ(c, ballQ, 1500);
  }

  /* ---------- 📮 Stamp album: chọn chữ cái còn thiếu, nhận tem (album lưu trên máy: lophoc.stamps) ---------- */
  var SKEY = "lophoc.stamps";
  function album() { try { return JSON.parse(localStorage.getItem(SKEY) || "{}") || {}; } catch (e) { return {}; } }
  function stamp(c) { S.qs = c.shuffle(words(c).filter(function (w) { return (w[1].match(/[a-z]/g) || []).length >= 3; })).slice(0, 8); S.n = S.qs.length; stampQ(c); }
  function stampQ(c) {
    if (S.i >= S.n) { var n = Object.keys(album()).length; return finish(c, "📮 Your album has " + n + (n === 1 ? " stamp!" : " stamps!"), "Album của con có " + n + " con tem!"); }
    var q = S.qs[S.i], w = q[1], pos = [];
    for (var k = 0; k < w.length; k++) if (/[a-z]/.test(w[k])) pos.push(k);
    S.gap = c.shuffle(pos)[0]; S.tries = 0;
    var L = w[S.gap], pool = /[aeiou]/.test(L) ? "aeiou" : "bcdfghklmnprstw", opts = [L];
    while (opts.length < 3) { var x = pool[Math.floor(Math.random() * pool.length)]; if (opts.indexOf(x) < 0) opts.push(x); }
    c.box.innerHTML = top() + head(c, "Which letter is missing? Get a stamp for your album!", "Thiếu chữ cái nào? Chọn đúng để nhận tem cho album!") +
      '<div class="mg-stw"><span class="mg-stamp big mg-tilt" aria-hidden="true">' + c.icon(q[0]) + '</span><div class="mg-spell" data-no-vi>' +
      w.split("").map(function (ch, k) { return k === S.gap ? '<span class="mg-lt gap">?</span>' : ch === " " ? '<span class="mg-sp"></span>' : '<span class="mg-lt">' + c.esc(ch) + "</span>"; }).join("") + "</div></div>" +
      optBtns(c, c.shuffle(opts), "letter", "lg-opts mg-letters") +
      '<div class="mg-album" aria-hidden="true">' + S.qs.map(function (x, k) { return '<span class="mg-slot2">' + (k in S.ans ? '<span class="mg-stamp">' + c.icon(x[0]) + "</span>" : "") + "</span>"; }).join("") + "</div>";
  }
  function letterPick(c, b) {
    if (S.lock) return;
    var q = S.qs[S.i];
    if (b.getAttribute("data-w") !== q[1][S.gap]) return wrongOpt(c, b);
    rightOpt(c, b); hit(c);
    var g = c.box.querySelector(".mg-lt.gap"); if (g) { g.textContent = q[1][S.gap]; g.className = "mg-lt on"; }
    var sl = c.box.querySelectorAll(".mg-slot2")[S.i]; if (sl) sl.innerHTML = '<span class="mg-stamp thunk">' + c.icon(q[0]) + "</span>";
    var a = album(); a[q[1]] = q[0]; try { localStorage.setItem(SKEY, JSON.stringify(a)); } catch (e) {}
    c.speak(q[1]); nextQ(c, stampQ, 1500);
  }

  /* ---------- 🎈 Balloon pop: bấm vỡ bóng theo thứ tự chữ cái để đánh vần ---------- */
  function balloon(c) {
    S.qs = c.shuffle(words(c).filter(function (w) { var n = (w[1].match(/[a-z]/gi) || []).length; return n >= 3 && n <= 8; })).slice(0, 5);
    S.n = S.qs.length; balloonQ(c);
  }
  function balloonQ(c) {
    if (S.i >= S.n) return finish(c, "🎈 Pop, pop, pop! Great spelling!", "Bụp bụp bụp! Con đánh vần giỏi lắm!");
    var q = S.qs[S.i], w = q[1]; S.tries = 0; S.pos = 0; S.need = [];
    for (var k = 0; k < w.length; k++) if (/[a-z]/i.test(w[k])) S.need.push(k);
    var ls = mixed(c, S.need.map(function (k) { return w[k].toLowerCase(); }));
    c.box.innerHTML = top() + head(c, "Pop the balloons in order to spell the word!", "Bấm vỡ bóng bay theo đúng thứ tự để đánh vần từ") +
      '<div class="mg-stw"><span class="lg-pic" aria-hidden="true">' + c.icon(q[0]) + '</span><div class="mg-spell" data-no-vi>' +
      w.split("").map(function (ch) { return /[a-z]/i.test(ch) ? '<span class="mg-lt">&nbsp;</span>' : ch === " " ? '<span class="mg-sp"></span>' : '<span class="mg-lt on">' + c.esc(ch) + "</span>"; }).join("") + "</div></div>" +
      '<div class="mg-balloons" data-no-vi>' + ls.map(function (L, k) {
        return '<button class="mg-bal" type="button" data-mg="bal" data-w="' + c.esc(L) + '" style="--h:' + ((k * 67 + 10) % 360) + ";--d:" + (-Math.random() * 2).toFixed(1) + 's"><span>' + c.esc(L) + "</span></button>";
      }).join("") + "</div>";
  }
  function balPick(c, b) {
    if (S.lock || b.classList.contains("pop")) return;
    var q = S.qs[S.i], at = S.need[S.pos];
    if (b.getAttribute("data-w") !== q[1][at].toLowerCase()) { S.tries++; shake(b); bad(c); return; }
    b.classList.remove("wrong"); b.classList.add("pop"); b.disabled = true;
    var lt = c.box.querySelectorAll(".mg-spell .mg-lt, .mg-spell .mg-sp")[at]; if (lt) { lt.textContent = q[1][at]; lt.classList.add("on"); }
    S.pos++;
    if (S.pos < S.need.length) return;
    hit(c); c.speak(q[1]); nextQ(c, balloonQ, 1500);
  }

  /* ---------- điều phối ---------- */
  var QF = { rocket: rocketQ, broom: broomQ, mixup: mixQ, cater: caterQ, frog: frogQ, puzzle: puzzleQ, detect: detQ, radio: radioQ, plane: planeQ, ball: ballQ, stamp: stampQ, balloon: balloonQ };
  var RUN = { rocket: rocket, broom: broom, mixup: mixup, cater: cater, frog: frog, puzzle: puzzle, detect: detect, radio: radio, plane: plane, ball: ball, stamp: stamp, balloon: balloon };
  /* Mầm non (young) chưa đọc được chữ: không có trò nào */
  function enough(k, c) { return WORDS.test(k) ? words(c).length >= 3 : short(c).length >= (k === "puzzle" ? 3 : 2); }
  function list(young, c) { return young ? [] : LIST.filter(function (g) { return !c || enough(g[0], c); }); }
  function start(kind, box, c) {
    stop(); if (!box || !RUN[kind]) return;
    c.box = box; CTX = c; S = { kind: kind, i: 0, ok: 0, res: [], ans: {}, n: 0 };
    if (!enough(kind, c)) { box.innerHTML = '<p class="muted sk-gstart">Not enough words in this unit for this game.' + vi(c, "Unit này chưa đủ từ hay câu để chơi trò này") + "</p>"; S = null; return; }
    RUN[kind](c);
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-mg]"); if (!b || !S || !CTX || !CTX.box.contains(b)) return;
    var a = b.getAttribute("data-mg"), c = CTX;
    if (a === "again") return start(S.kind, c.box, c);
    if (S.over) return;
    if (a === "prev" || a === "next") return jump(c, a === "next" ? 1 : -1);
    if (a === "ask") { c.speak(b.getAttribute("data-t")); b.classList.add("heard"); return; }
    if (a === "hear") { var q = S.qs && S.qs[S.i]; if (q) c.speak(Array.isArray(q) ? q[1] : q); b.classList.add("heard"); return; }
    if (a === "rtile") return rocketPick(c, b);
    if (a === "star") return broomPick(c, b);
    if (a === "mw") return mixPick(c, b);
    if (a === "mxgo") return mixGo(c);
    if (a === "mxdemo") { var tr = S.tries; S.demoBack = true; mixDemo(c); S.tries = tr; return; }
    if (a === "cat") return caterPick(c, b);
    if (a === "frog") return frogPick(c, b);
    if (a === "pz") return pzPick(c, b);
    if (a === "det") return detPick(c, b);
    if (a === "radio") return radioPick(c, b);
    if (a === "cloud") return cloudPick(c, b);
    if (a === "ball") return ballPick(c, b);
    if (a === "letter") return letterPick(c, b);
    if (a === "bal") return balPick(c, b);
  });

  /* ---------- carousel chọn trò (thanh .sk-gtabs của bước 🎮 Play, và .gtabs của Mầm non Giai đoạn 1–4 (preschool.js, cô dặn 2026-12-10); thanh của Word bank chỉ đổi ở Mầm non, ví dụ Ôn tập nói Mầm non, cô dặn 2026-12-10) ----------
     Vuốt ngang để xem các trò; ‹ › mở trò trước / sau; trò đang mở phóng to, đưa vào giữa, tên hiện to ở dòng dưới. */
  function chips(car) { return [].slice.call(car.querySelectorAll(".chip.gt")); }
  function decorate() {
    [].forEach.call(document.querySelectorAll(".sk-gtabs:not(.wb-gtabs):not(.mg-car), .gtabs:not(.mg-car)" + (document.documentElement.getAttribute("data-grade") === "mau-giao" ? ", .wb-gtabs:not(.mg-car)" : "")), function (car) {
      var w = document.createElement("div"); w.className = "mg-carw";
      car.parentNode.insertBefore(w, car); w.appendChild(car); car.classList.add("mg-car");
      w.insertAdjacentHTML("afterbegin", '<button class="mg-arr l" type="button" data-mgc="-1" aria-label="Previous game">‹</button>');
      w.insertAdjacentHTML("beforeend", '<button class="mg-arr r" type="button" data-mgc="1" aria-label="Next game">›</button>');
      w.insertAdjacentHTML("afterend", '<div class="mg-title" role="button" tabindex="0" title="New questions" aria-live="polite" hidden></div>');
      sync(car);
    });
  }
  function sync(car) {
    var cs = chips(car), on = car.querySelector('.chip.gt[aria-pressed="true"]'), k = cs.indexOf(on), w = car.parentNode;
    car.classList.toggle("on", !!on);
    var l = w.querySelector(".mg-arr.l"), r = w.querySelector(".mg-arr.r");
    if (l) l.disabled = k <= 0; if (r) r.disabled = k >= cs.length - 1;
    var t = w.nextElementSibling;
    if (t && t.classList.contains("mg-title")) {
      var sm = on && on.querySelector("small"), txt = on ? ((on.querySelector(".e") || {}).textContent || "") + " " + (sm && sm.firstChild ? sm.firstChild.textContent : "") : "";
      if (t.textContent !== txt) t.textContent = txt;
      if (t.hidden === !!on) t.hidden = !on;
    }
    if (on && car._on !== on) {
      car._on = on;
      var x = on.offsetLeft - (car.clientWidth - on.offsetWidth) / 2;
      try { car.scrollTo({ left: x, behavior: "smooth" }); } catch (e) { car.scrollLeft = x; }
    }
  }
  /* trò cũ chỉ có chữ câu hỏi (Look and choose: "What is it?", Word race…): thêm loa đọc câu hỏi, chỉ trang Lớp 1 */
  function askText(el) { var k = el.cloneNode(true); [].forEach.call(k.querySelectorAll(".vi-t"), function (x) { x.remove(); }); return k.textContent.trim(); }
  function addAsk() {
    if (document.documentElement.getAttribute("data-grade") !== "lop-1") return;
    [].forEach.call(document.querySelectorAll(".sk-gq, .lg-head"), function (q) {
      if (q.querySelector("button, .mg-ask")) return;
      var m = q.querySelector(".muted"), t = m && askText(m); if (!t || !/[A-Za-z]/.test(t)) return;
      var b = document.createElement("button"); b.type = "button"; b.className = "lg-say mg-say mg-ask"; b.setAttribute("data-ask", t); b.setAttribute("aria-label", "Listen to the question");
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/></svg>';
      q.insertBefore(b, m);
    });
  }
  function sayAsk(t) {
    if (!("speechSynthesis" in window)) return;
    try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = 0.9; if (window.LopHocVoice) LopHocVoice.apply(u, 0); speechSynthesis.speak(u); } catch (e) {}
  }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-ask]"); if (b) { sayAsk(b.getAttribute("data-ask")); b.classList.add("heard"); } });
  function syncAll() { decorate(); addAsk(); [].forEach.call(document.querySelectorAll(".mg-car"), sync); }
  /* bấm tên trò to ở giữa: chơi lại với bộ câu mới (như bấm thẻ trò trên carousel) */
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest(".mg-title"); if (!t) return;
    var w = t.previousElementSibling, on = w && w.querySelector('.chip.gt[aria-pressed="true"]'); if (on) on.click();
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-mgc]"); if (!b) return;
    var car = b.parentNode.querySelector(".mg-car"); if (!car) return;
    var cs = chips(car), k = cs.indexOf(car.querySelector('.chip.gt[aria-pressed="true"]')), d = +b.getAttribute("data-mgc");
    var to = cs[k < 0 ? (d > 0 ? 0 : cs.length - 1) : k + d]; if (to) to.click();
  });
  if (window.MutationObserver) new MutationObserver(syncAll).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-pressed"] });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", syncAll); else syncAll();

  window.MoreGames = { list: list, has: function (k) { return !!RUN[k]; }, start: start, stop: stop };
})();
/* Gọn màn chơi (cô dặn 2026-12-15, mọi khối): chip chọn trò nhỏ lại; bấm chọn một trò thì trang tự cuộn để
   dãy chọn trò nằm sát mép trên, trò chơi hiện trọn trong màn hình. */
(function () {
  var st = document.createElement("style");
  st.textContent =
    ".mg-car{padding-top:8px!important;padding-bottom:8px!important}" +
    ".mg-car .chip.gt{min-height:64px!important;min-width:84px!important;padding:4px 8px!important}" +
    ".mg-car.on .chip.gt[aria-pressed=\"true\"]{transform:scale(1.08)!important}" +
    ".mg-title{font-size:1.25rem!important;margin:0 0 4px!important}" +
    ".g-guide[hidden]{display:none!important}" +
    ".g-guide{gap:8px!important;padding:6px 10px!important;margin:0 0 8px!important}" +
    ".g-guide .gg-say{min-width:40px!important;min-height:40px!important;font-size:20px!important}" +
    ".g-guide .gg-steps{font-size:22px!important;letter-spacing:2px!important}" +
    ".g-guide .gg-txt{font-size:16px!important}" +
    /* Hình trong ô chọn to hơn (cô dặn 2026-12-15: tăng thêm 3 cỡ) — ô giữ nguyên, hình chiếm gần hết ô */
    ".opt .ic{font-size:min(6.5rem,13vw)!important}.opt .ball{width:min(130px,24vw)!important;height:min(130px,24vw)!important}" +
    ".floor .opt .ic{font-size:min(4.5rem,11vw)!important}" +
    ".lg-tile2{font-size:min(6rem,13vw)!important}" +
    ".sg-opts.pics .sg-o,.lg-opts.pics .lg-opt,.sk-opts.pics .sk-opt{font-size:min(5rem,12vw)!important}" +
    ".sg-pic{font-size:min(6.5rem,16vw)!important}" +
    ".opt .ic:has(svg.pos),.sg-o:has(svg.pos),.lg-opt:has(svg.pos),.sk-opt:has(svg.pos),.kg-opt:has(svg.pos),.lg-tile2:has(svg.pos),.lg-rx:has(svg.pos),.lg-fish .fw:has(svg.pos){font-size:4rem!important}" +
    /* 🌑 Shadows, Foxy, Hop home · 👏 Reactions · 🎣 Go fishing: hình to hơn */
    ".kg-opt{width:min(180px,28vw)!important;height:min(180px,28vw)!important;font-size:min(7rem,17vw)!important}" +
    ".lg-scr{height:240px!important}.lg-scr .me{font-size:7.5rem!important}" +
    ".lg-rx{width:min(96px,17vw)!important;height:min(96px,17vw)!important;font-size:min(3.8rem,10vw)!important}" +
    ".lg-fish{width:200px!important}.lg-fish .fe{font-size:3.8rem!important}.lg-fish .fw{font-size:1.35rem!important}.lg-fish.pic .fw{font-size:3.2rem!important;padding:8px!important}";
  document.head.appendChild(st);
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".mg-car .chip"); if (!b) return;
    var w = b.closest(".mg-carw") || b.closest(".mg-car");
    setTimeout(function () { var off = 8; Array.prototype.forEach.call(document.querySelectorAll("body *"), function (x) { if (x.offsetHeight && x.offsetHeight < 200) { var cs = getComputedStyle(x); if ((cs.position === "sticky" || cs.position === "fixed") && x.getBoundingClientRect().top <= 1 && x.getBoundingClientRect().width > innerWidth / 2) off = Math.max(off, x.getBoundingClientRect().bottom + 8); } }); var r = w.getBoundingClientRect(); if (Math.abs(r.top - off) > 40) window.scrollBy({ top: r.top - off, behavior: "smooth" }); }, 450);
  });
})();
