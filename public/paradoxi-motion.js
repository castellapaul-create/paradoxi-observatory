/* PARADOXI Observatory — animations de la page d'accueil.
   Chargement après le montage de .pdo ; window.ParadoxiMotion() permet le remontage SPA. */
(() => {
'use strict';
const media=new URL("observatoire/",document.currentScript?.src||document.baseURI).href;
const css = `
.pdo.px-on {overflow-x:clip; --ease:cubic-bezier(.2,.8,.2,1); --speed:.85s}
.pdo.px-on :is(.in,.focus){animation:none}
.pdo.px-on .reveal{opacity:1;transform:none;transition:none}
.pdo.px-on section[id]{scroll-margin-top:78px}
.pdo.px-on .nav {backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px); background:rgba(10,10,10,.88)}
.pdo.px-on .nav::after{content:'';position:absolute;inset:auto 0 -1px;height:1px;background:linear-gradient(90deg,#777,#fff);transform:scaleX(var(--read,0));transform-origin:left}
.pdo.px-on .nav-links a,.pdo.px-on .footer-col a{position:relative;width:fit-content}
.pdo.px-on .nav-links a::after,.pdo.px-on .footer-col a::after{content:'';position:absolute;left:0;right:0;bottom:-4px;height:1px;background:#ddd;transform:scaleX(0);transform-origin:right;transition:transform .4s var(--ease)}
.pdo.px-on :is(.nav-links,.footer-col) a:is(:hover,:focus-visible,[aria-current])::after{transform:scaleX(1);transform-origin:left}
.pdo.px-on a[aria-current]{color:white}
.pdo.px-on :focus-visible{outline:2px solid #fff;outline-offset:5px}
.pdo.px-on .hero{isolation:isolate;padding-top:clamp(94px,8.5vw,142px)}
.pdo.px-on .hero-img,.pdo.px-on .px-field{position:absolute;right:0;top:0;width:min(100%,1600px);height:clamp(650px,52vw,820px);pointer-events:none;object-position:100% center;mask-image:linear-gradient(#000 72%,transparent 99%);-webkit-mask-image:linear-gradient(#000 72%,transparent 99%)}
.pdo.px-on .hero-img{object-fit:cover}
.pdo.px-on .px-field{mix-blend-mode:screen}
.pdo.px-on :is(h2,.band-quote){text-wrap:balance}
.pdo.px-on .head-row .head{max-width:720px}
.pdo.px-on .hero-copy{gap:22px}
.pdo.px-on .hero h1{letter-spacing:-.045em;line-height:1.04;font-size:clamp(48px,5.55vw,80px);text-wrap:balance}
.pdo.px-on .hero .lede{max-width:min(500px,46vw);color:#bbb}
.pdo.px-on .badge{background:#101010ba}
.pdo.px-on .hero .board{margin-top:clamp(88px,8.4vw,145px);background:#0d0d0df5;position:relative}
.pdo.px-on .px-pause{display:grid;place-items:center;position:absolute;bottom:-7px;right:26px;width:40px;height:40px;color:#bbb;border:1px solid #ffffff36;border-radius:50%;background:#09090999;cursor:pointer;transition:color .25s,border-color .25s}
.pdo.px-on .px-pause:hover{color:white;border-color:white}
.pdo.px-on .px-pause::after{content:'';width:8px;height:11px;border-inline:2px solid currentColor}
.pdo.px-on .px-pause[aria-pressed=true]::after{height:0;width:0;border:6px solid transparent;border-left:9px solid currentColor;border-right:0;margin-left:2px}
.pdo.px-on :is(.btn-light,.btn-dark,.btn-ghost){position:relative;overflow:hidden;transition:background .3s, box-shadow .4s, border-color .3s, transform .38s var(--ease)}
.pdo.px-on :is(.btn-light,.btn-dark,.btn-ghost)::before{position:absolute;content:'';inset:0;background:linear-gradient(105deg,transparent 30%,#ffffff24 50%,transparent 70%);transform:translateX(-110%);pointer-events:none}
.pdo.px-on .btn-light::before{background:linear-gradient(105deg,transparent 30%,#ffffffde 50%,transparent 70%)}
.pdo.px-on :is(.btn-light,.btn-dark,.btn-ghost):hover::before{transition:transform .8s var(--ease);transform:translateX(110%)}
.pdo.px-on :is(.btn-light,.btn-dark,.btn-ghost):hover{transform:translateY(-2px);box-shadow:0 6px 26px #ffffff10;border-color:#aaa}
.pdo.px-on :is(.btn-light,.btn-dark,.btn-ghost):active{transform:scale(.97)}
.pdo.px-on :is(.card,.board-card){position:relative;transition:border-color .4s,background-color .4s,translate .45s var(--ease)}
.pdo.px-on :is(.card,.board-card)::after{content:'';position:absolute;inset:0;border-radius:inherit;background:radial-gradient(240px circle at var(--x) var(--y),#ffffff12,transparent);opacity:0;pointer-events:none;transition:opacity .4s}
.pdo.px-on :is(.photo img,.card-img,.carnets img,.portrait img){transition:scale 1s var(--ease),filter .65s,opacity .55s}
.pdo.px-on .carnets figure{cursor:zoom-in;transition:translate .5s var(--ease)}
.pdo.px-on .carnets figcaption{transition:color .32s}
@media (hover:hover) {
 .pdo.px-on :is(.card,.board-card):hover{translate:0 -4px;border-color:#fff3}
 .pdo.px-on :is(.card,.board-card):hover::after{opacity:1}
 .pdo.px-on :is(.photo,.card,.portrait):hover img{scale:1.055;filter:brightness(1.15)}
 .pdo.px-on .carnets figure:hover{translate:0 -7px}
 .pdo.px-on .carnets:has(figure:hover) figure:not(:hover) img{filter:brightness(.63)}
 .pdo.px-on .carnets figure:hover figcaption{color:white}
}
.pdo.px-on .list-item{position:relative}
.pdo.px-on .list-item::before{content:'';height:1px;position:absolute;inset:-1px 0 auto;background:linear-gradient(90deg,#ccc,transparent);transform-origin:left;transform:scaleX(0);transition:transform 1.15s var(--ease)}
.pdo.px-on .list-item.px-seen::before{transform:none}
.pdo.px-on .faq-item summary{display:flex;align-items:center;justify-content:space-between;gap:15px;list-style:none}
.pdo.px-on summary::-webkit-details-marker{display:none}
.pdo.px-on .faq-item summary::after{content:'+';font-size:23px;font-weight:400;line-height:1;color:#bbb;transition:rotate .45s var(--ease)}
.pdo.px-on details[open] summary::after{rotate:135deg}
.pdo.px-on .px-gallery{margin:auto;position:fixed;inset:0;border:0;padding:0;background:transparent;color:#fff;max-width:96vw;overflow:visible}
.pdo.px-on .px-gallery::backdrop{background:#050505ee;backdrop-filter:blur(12px)}
.pdo.px-on .px-gallery img{margin:auto;max-height:72vh;max-height:72dvh;max-width:90vw;border-radius:10px;object-fit:contain;touch-action:pan-y}
.pdo.px-on .px-gallery footer{display:flex;justify-content:center;align-items:center;gap:16px;margin-top:16px}
.pdo.px-on .px-gallery button{width:44px;height:44px;border-radius:50%;border:1px solid #ffffff4d;cursor:pointer;background:#141414;font-size:24px;line-height:1}
.pdo.px-on .px-gallery button:hover{background:#303030}
.pdo.px-on .px-gallery .code{font-size:13px;color:white;letter-spacing:.14em;text-align:center;min-width:min(48vw,216px)}
.pdo.px-on .px-gallery .px-close{position:absolute;top:10px;right:10px}
html:has(.px-gallery[open]){overflow:hidden}
@media(min-width:761px) and (max-width:1120px){
 .pdo.px-on .hero-img,.pdo.px-on .px-field{height:600px;object-position:85% center}
 .pdo.px-on .hero .actions a{padding:12px 14px;font-size:14px}
 .pdo.px-on .hero h1{max-width:54vw;font-size:5.7vw}
 .pdo.px-on .board{grid-template-columns:repeat(2,minmax(0,1fr))}
 .pdo.px-on .nav-links{gap:16px}
 .pdo.px-on .pill-closed{display:none}
 .pdo.px-on .carnets{grid-template-columns:repeat(3,1fr)}
}
@media(max-width:760px){
 .pdo.px-on .nav-inner{padding:14px 18px;gap:8px;flex-wrap:nowrap}
 .pdo.px-on .nav .btn-light{font-size:13px;padding:10px 12px;white-space:nowrap}
 .pdo.px-on .logo{height:clamp(22px,6.9vw,34px)}
 .pdo.px-on .wrap{padding-inline:20px}
 .pdo.px-on .hero{padding:clamp(255px,66vw,338px) 0 42px}
 .pdo.px-on .hero-img,.pdo.px-on .px-field{height:clamp(364px,88vw,480px);object-position:100% center;opacity:1;mask-image:linear-gradient(#000 58%,transparent 96%);-webkit-mask-image:linear-gradient(#000 58%,transparent 96%)}
 .pdo.px-on .hero h1{font-size:clamp(30px,9.85vw,58px)}
 .pdo.px-on .hero-copy{gap:16px}
 .pdo.px-on .hero .lede{max-width:540px;font-size:16px}
 .pdo.px-on .hero .board{margin-top:40px;padding:10px;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr))}
 .pdo.px-on .px-pause{top:-3px;right:20px;width:36px;height:36px}
 .pdo.px-on .hero .meta{font-size:12px}
 .pdo.px-on .actions{gap:10px}
 .pdo.px-on .actions a{justify-content:center}
 .pdo.px-on .section{padding:70px 0}
 .pdo.px-on :is(.split,.cards){grid-template-columns:minmax(0,1fr);gap:26px}
 .pdo.px-on .carnets{grid-template-columns:repeat(2,minmax(0,1fr))}
 .pdo.px-on .carnets figcaption{letter-spacing:.09em}
 .pdo.px-on .rejoindre{padding-top:76px;min-height:max(750px,130vw)}
 .pdo.px-on .rejoindre-img{top:auto;bottom:-10%;opacity:.42}
 .pdo.px-on .band{min-height:390px}
 .pdo.px-on .band-img,.pdo.px-on .final-img{opacity:.55}
 .pdo.px-on .card{padding:20px}
 .pdo.px-on .faq-img{max-width:260px;align-self:center}
}
@media(max-width:540px){
 .pdo.px-on .hero .actions,.pdo.px-on .actions a{width:100%}
 .pdo.px-on .nav .btn-light{font-size:12px;padding:9px}
}
.pdo.px-off *,.pdo.px-off ::before,.pdo.px-off ::after{animation:none!important;transition:none!important;translate:none!important;scale:none!important}
.pdo.px-off .px-field{display:none}
@media(prefers-reduced-motion:reduce){.pdo.px-on *,.pdo.px-on ::before,.pdo.px-on ::after{transition:none!important;animation:none!important}}
.pdo.px-on {--bg:#060606;background:#060606;--display:'Inter Tight',sans-serif;--edge:clamp(34px,6.6vw,158px);--nav:84px;--soft:#bebebe}
.pdo.px-on .nav{background:#010101ef;border:0}
.pdo.px-on .nav-inner{max-width:none;padding:0 var(--edge);height:var(--nav);display:grid;grid-template-columns:1fr auto 1fr}
.pdo.px-on .nav .logo{height:31px}
.pdo.px-on .nav-links{gap:clamp(18px,2.7vw,55px);color:#c4c4c4}
.pdo.px-on .nav .pill-closed{display:none}
.pdo.px-on .nav-actions{justify-self:end}
.pdo.px-on .nav-actions a{background:transparent;color:#eee;border:1px solid #ffffff47;border-radius:100px;box-shadow:none;padding:10px 19px;gap:10px}
.pdo.px-on .px-portal h2,.pdo.px-on .section h2,.pdo.px-on .band-quote,.pdo.px-on .xl{font:500 clamp(39px,4.55vw,78px)/1.07 var(--display);letter-spacing:-.045em;text-wrap:balance}
.pdo.px-on .hero .board{margin:0 auto 86px;background:none;border:none;padding:0;gap:20px}
.pdo.px-on .board-card,.pdo.px-on .card{border-radius:8px;background:#0d0d0d}
.pdo.px-on .board-card{min-height:180px}
.pdo.px-on .card-img,.pdo.px-on .carnets img{border-radius:4px}
.pdo.px-on .board-card,.pdo.px-on .board,.pdo.px-on .card{scroll-margin-top:114px}
.pdo.px-on .marquee{color:#999;background:#090909}
.pdo.px-on .band-copy{gap:24px}
.pdo.px-on .section .head{gap:21px}
.pdo.px-on .section .eyebrow{letter-spacing:.14em;text-transform:uppercase;font:400 13px Saira,sans-serif;color:#aaa}
.pdo.px-on .rejoindre-copy{gap:32px}
.pdo.px-on .card{overflow:hidden}
.pdo.px-on .card-img{transition:scale 1.2s var(--ease),filter .65s}
.pdo.px-on .card:hover .card-img{scale:1.06}
.pdo.px-on .band-img{opacity:.9}
.pdo.px-on section[id]{scroll-margin-top:var(--nav)}
@media(max-width:1040px){
 .pdo.px-on{--edge:5%}
 .pdo.px-on .nav .logo{height:26px}
 .pdo.px-on .nav-actions a{font-size:13px;padding:9px 14px}
 .pdo.px-on .nav-links{gap:17px}
}
@media(min-width:761px) and (max-width:880px){
 .pdo.px-on .nav-inner{grid-template-columns:1fr auto}
 .pdo.px-on .nav-links{display:none}
}
@media(max-width:760px){
 .pdo.px-on{--edge:6%;--nav:68px}
 .pdo.px-on .nav-inner{grid-template-columns:1fr auto;gap:8px}
 .pdo.px-on .nav .logo{height:clamp(21px,6.3vw,30px)}
 .pdo.px-on .nav-actions a{padding:9px 12px;font-size:12px;gap:7px}
 .pdo.px-on .hero .board{margin-bottom:42px}
 .pdo.px-on .section h2,.pdo.px-on .band-quote,.pdo.px-on .xl,.pdo.px-on .px-portal h2{font-size:clamp(34px,8.5vw,47px)}
 .pdo.px-on .band-quote{max-width:90%}
}
@media(max-width:360px){
}
.pdo.px-on .band-copy .code:after{display:block;content:'';margin-top:19px;width:62px;height:1px;background:linear-gradient(90deg,#ffffffaf,#ffffff14);transform:scaleX(0);transform-origin:left;transition:transform 1.3s var(--ease)}
.pdo.px-on .band-copy .code.px-seen:after{transform:none}
.pdo.px-on .faq-item{overflow:clip}
.pdo.px-on .faq-item summary{padding:7px 5px}
.pdo.px-on .faq-item summary:focus-visible{outline-offset:-1px}
.pdo.px-on .faq-item p{margin-inline:5px}
.pdo.px-on .px-gallery img{width:auto;max-height:73dvh}
.pdo.px-on .px-gallery:open::backdrop{animation:pxWash .36s ease-out}
@keyframes pxWash{from{background:transparent;backdrop-filter:blur(0)}to{background:#050505ee;backdrop-filter:blur(12px)}}
.pdo.px-on .carnets figure img{transition:filter .6s var(--ease),scale .75s var(--ease)}
.pdo.px-on .carnets figure:is(:focus-visible,:hover) img{scale:1.027}

.pdo.px-on .px-menu{display:none}
@media(max-width:880px){
 .pdo.px-on .nav-inner{grid-template-columns:1fr auto auto}
 .pdo.px-on .px-menu{display:grid;align-content:center;justify-items:center;gap:6px;border:0;background:transparent;height:42px;width:36px;cursor:pointer}
 .pdo.px-on .px-menu:before,.pdo.px-on .px-menu:after{content:'';display:block;width:21px;height:1px;background:white;transition:transform .28s var(--ease)}
 .pdo.px-on .px-menu[aria-expanded=true]:before{transform:translateY(3.5px) rotate(45deg)}
 .pdo.px-on .px-menu[aria-expanded=true]:after{transform:translateY(-3.5px) rotate(-45deg)}
 .pdo.px-on .nav-links.px-expanded{display:flex;flex-direction:column;position:absolute;inset:calc(100% - 1px) 0 auto;gap:0;align-items:stretch;background:#050505f7;backdrop-filter:blur(20px);padding:10px var(--edge) 25px;box-shadow:0 12px 25px #0005}
 .pdo.px-on .nav-links.px-expanded a{color:#f5f5f5;font-size:21px;letter-spacing:-.02em;display:block;width:100%;padding:14px 0;border-top:1px solid #ffffff20}
 .pdo.px-on .nav-links.px-expanded a:after{display:none}
}
@media(max-width:760px){
 .pdo.px-on .nav-actions a{padding:9px 10px}
}
@media(max-width:395px){
 .pdo.px-on .nav-actions svg{display:none}
 .pdo.px-on .nav-inner{gap:4px}
}
@media(max-width:345px){
 .pdo.px-on .nav .logo{height:20px}
 .pdo.px-on .nav-actions a{font-size:12px;padding:8px 7px}
}
.pdo.px-on {--nav:76px;--edge:clamp(34px,6.7vw,184px);--bg:#090909;background:var(--bg)}
.pdo.px-on .nav{background:#090909ed;border-bottom:1px solid #ffffff0f}
.pdo.px-on .nav .logo{height:33px}
.pdo.px-on .nav-inner{height:calc(var(--nav) - 1px)}
.pdo.px-on .nav-links{color:#bababa}
.pdo.px-on .board-card,.pdo.px-on .card{border-radius:14px}
@media(min-width:761px) and (max-width:1020px){
 .pdo.px-on .nav .logo{height:27px}
}
@media(max-width:760px){
 .pdo.px-on{--edge:6%;--nav:68px}
 .pdo.px-on .nav .logo{height:clamp(20px,6.3vw,30px)}
}

@font-face{font-family:"Inter Tight Variable";src:url("${media}inter-tight.woff2") format("woff2");font-weight:100 900;font-style:normal;font-display:swap}
.pdo.px-on{--display:"Inter Tight Variable","Inter Tight",sans-serif;font-family:var(--display);font-synthesis:none}
.pdo.px-on *, .pdo.px-on .hero .badge{font-style:normal!important;font-family:var(--display)!important}
.pdo.px-on .section h2{letter-spacing:-.03em}

@media(max-width:760px){
}
.pdo.px-on .px-story,.pdo.px-on .px-space,.pdo.px-on #faq{background:#050505;isolation:isolate}
.pdo.px-on .px-story{--panel:calc(100svh - var(--nav));position:relative;border-block:1px solid #ffffff17}
.pdo.px-on .px-frame{position:sticky;top:var(--nav);height:var(--panel);overflow:hidden}
.pdo.px-on .px-visual{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.pdo.px-on .px-story .px-sheet{margin:0;border:0;background:transparent;display:flex;align-items:center;min-height:max(var(--panel),560px);padding:76px var(--edge);overflow:visible;pointer-events:none}
.pdo.px-on .px-story .px-sheet .wrap{position:relative;width:min(47%,680px);margin:0;padding:0;display:block;text-align:left;pointer-events:auto}
.pdo.px-on .px-story .px-sheet :is(.head,.rejoindre-copy,.band-copy){display:flex;flex-direction:column;align-items:start;gap:clamp(19px,2.7svh,34px)}
.pdo.px-on :is(.px-story,.px-space) .actions{justify-content:flex-start;gap:10px}
.pdo.px-on :is(.px-story,.px-space) .body{font-size:clamp(16px,1.3vw,20px);line-height:1.55;color:#b9b9ba;max-width:52ch;text-wrap:pretty}
.pdo.px-on :is(.px-story,.px-space) .actions a{padding:14px 19px;border-radius:10px;font-size:15px;line-height:1.35;white-space:nowrap;justify-content:center}
.pdo.px-on :is(.px-story,.px-space) .actions a:not(.btn-light){border:1px solid #ffffff40;background:#0a0a0a8c}
.pdo.px-on :is(.px-story,.px-space) .actions a:is(:hover,:focus-visible):not(.btn-light){border-color:#ffffff92}
.pdo.px-on :is(.px-story,.px-space) :is(.xl,h2,.band-quote){font-weight:490;line-height:1.048;font-size:clamp(43px,min(5.04vw,8.75svh),94px);letter-spacing:-.04em;text-wrap:balance;max-width:11em}
.pdo.px-on :is(.px-story,.px-space) :is(.caps,.code,.eyebrow),.pdo.px-on #faq .eyebrow{font-size:clamp(10px,.87vw,13px);font-weight:460;color:#b1b1b1;letter-spacing:.18em;text-transform:uppercase;display:flex;gap:12px;align-items:center}
.pdo.px-on :is(.px-story,.px-space) :is(.caps,.code,.eyebrow):before,.pdo.px-on #faq .eyebrow:before{content:'';display:block;background:linear-gradient(90deg,#ffffff38,#ededed);height:1px;width:32px;flex-shrink:0}
.pdo.px-on .band-copy .code:after{display:none}
.pdo.px-on .px-story .px-sheet:nth-last-child(2) .wrap{width:min(52%,710px)}
.pdo.px-on .px-space{min-height:clamp(485px,76svh,980px);padding:110px var(--edge);display:flex;align-items:center}
.pdo.px-on .px-space .wrap{position:relative;width:min(54%,715px);margin:0;padding:0;align-items:flex-start;gap:28px;text-align:left}
.pdo.px-on .px-space.final{min-height:clamp(540px,85svh,1100px)}
.pdo.px-on .px-space.final .wrap{width:min(48%,630px)}
.pdo.px-on .px-space.final h2{max-width:9em}
.pdo.px-on .px-space.final .body{max-width:46ch}
.pdo.px-on .px-source{position:absolute!important;width:1px!important;height:1px!important;border:none!important;pointer-events:none;clip-path:inset(100%);overflow:hidden;opacity:0!important;margin:0!important}
.pdo.px-on .px-orbit{position:relative;max-width:530px;width:100%;aspect-ratio:1;margin:-4% 0 -7% -5%;pointer-events:none}
.pdo.px-on #faq{padding:clamp(90px,13svh,170px) var(--edge)}
.pdo.px-on #faq .wrap{padding:0;max-width:1600px;grid-template-columns:1fr 1.1fr;gap:7vw}
.pdo.px-on #faq h2{font-size:clamp(42px,4.6vw,80px);max-width:10em}
.pdo.px-on #faq .list{margin-top:clamp(46px,8svh,130px)}
.pdo.px-on .faq-item{padding:24px 0;position:relative}
.pdo.px-on .faq-item summary{font-size:clamp(17px,1.5vw,25px);font-weight:460;letter-spacing:-.014em;padding-inline:0;color:#d4d4d4;transition:color .4s}
.pdo.px-on .faq-item summary:hover,.pdo.px-on .faq-item[open] summary{color:#fff}
.pdo.px-on .faq-item p{margin-inline:0;line-height:1.6;font-size:clamp(15px,1.17vw,18px);max-width:56ch}
.pdo.px-on .faq-item:before{position:absolute;content:'';inset:0 0 auto;height:1px;background:linear-gradient(90deg,#fff,#fff1);transform-origin:left;transform:scaleX(0);transition:transform .65s var(--ease)}
.pdo.px-on .faq-item[open]:before,.pdo.px-on .faq-item:hover:before{transform:none}
.pdo.px-on .px-rail{position:absolute;top:50%;right:2.1%;transform:translateY(-50%);display:flex;flex-direction:column;gap:7px;align-items:center;z-index:2}
.pdo.px-on .px-rail button{display:grid;place-content:center;cursor:pointer;background:transparent;width:36px;height:53px;color:#8b8b8b;transition:color .45s}
.pdo.px-on .px-rail button:before{content:'';display:block;width:1px;height:36px;background:currentColor;opacity:.38;transition:transform .45s}
.pdo.px-on .px-rail button[aria-current=true]:before,.pdo.px-on .px-rail button:hover:before{opacity:1;transform:scaleY(1.35);color:white;box-shadow:0 0 7px #fff9}
.pdo.px-on .px-sheet>.px-visual{display:none}
@media(min-width:761px) and (max-width:1120px){
 .pdo.px-on .px-story .px-sheet .wrap{width:50%}
 .pdo.px-on :is(.px-story,.px-space) .actions a{font-size:13px;padding:12px}
 .pdo.px-on :is(.px-story,.px-space) :is(.caps,.code,.eyebrow){letter-spacing:.12em}
 .pdo.px-on #faq .wrap{grid-template-columns: .92fr 1.1fr;gap:5%}
}
@media(max-width:760px){
 .pdo.px-on .px-frame{display:none}
 .pdo.px-on .px-story .px-sheet,.pdo.px-on .px-space{min-height:0;padding:0 var(--edge) 72px;display:flex;flex-direction:column;align-items:flex-start;border-top:1px solid #ffffff13;overflow:hidden}
 .pdo.px-on .px-story .px-sheet .wrap,.pdo.px-on .px-story .px-sheet:nth-last-child(2) .wrap,.pdo.px-on .px-space .wrap,.pdo.px-on .px-space.final .wrap{width:100%;max-width:530px;align-self:center;gap:20px}
 .pdo.px-on .px-story .px-sheet>.px-visual,.pdo.px-on .px-space .px-visual{position:relative;display:block;width:100vw;margin:0 -6vw -12px;height:clamp(285px,98vw,490px)}
 .pdo.px-on .px-story .fondateur>.px-visual{height:clamp(380px,114vw,585px);margin-bottom:18px}
 .pdo.px-on .px-space.final{min-height:0;padding-bottom:82px}
 .pdo.px-on .px-space.final .px-visual{height:clamp(240px,72vw,375px);margin-bottom:-26px}
 .pdo.px-on :is(.px-story,.px-space) :is(.xl,h2,.band-quote),.pdo.px-on #faq h2{font-size:clamp(36px,9.8vw,56px);max-width:13em}
 .pdo.px-on :is(.px-story,.px-space) :is(.caps,.code,.eyebrow){font-size:10px;letter-spacing:.125em;gap:10px}
 .pdo.px-on :is(.px-story,.px-space) .actions{gap:9px}
 .pdo.px-on :is(.px-story,.px-space) .actions a{width:auto;padding:12px 14px;font-size:14px}
 .pdo.px-on #faq{padding:68px var(--edge)}
 .pdo.px-on #faq .wrap{display:flex;flex-direction:column;gap:0;max-width:530px}
 .pdo.px-on #faq .head{width:100%}
 .pdo.px-on #faq .list{margin:0;width:100%}
 .pdo.px-on .px-orbit{width:min(82vw,345px);margin:-8% auto -3%}
 .pdo.px-on .faq-item{padding:16px 0}
 .pdo.px-on .faq-item summary{font-size:17px}
}

.pdo.px-on :is(.px-story,.px-space) .body{text-align:left}
@media(min-width:761px){
 .pdo.px-on .px-story .px-sheet.rejoindre{margin-top:calc(-1 * var(--panel))}
 .pdo.px-on .px-sheet{scroll-margin-top:var(--nav)}
}

@media(max-width:760px){
 .pdo.px-on .px-orbit{margin:-3% auto -1%}
 .pdo.px-on .px-story .rejoindre-copy .actions{display:grid;width:100%;grid-template-columns:1fr}
 .pdo.px-on .px-story .rejoindre-copy .actions a{width:100%}
}

.pdo.px-on .hero-copy{padding-inline:var(--edge);max-width:1760px}
.pdo.px-on .hero h1{max-width:9.6em;font-weight:555}
.pdo.px-on .hero .actions a{padding:14px 21px;border-radius:11px;line-height:1.35;font-size:16px;justify-content:center}
.pdo.px-on .hero .actions .btn-ghost{border:1px solid #ffffff38;color:#eee;background:#1118}
.pdo.px-on .hero .actions .btn-ghost:hover{border-color:#ffffff75}
.pdo.px-on .hero .badge{font-size:12px;letter-spacing:.025em}
.pdo.px-on .hero{padding-bottom:0}
.pdo.px-on .px-pause{right:var(--edge)}
@media(max-width:900px){.pdo.px-on .hero .actions a{font-size:14px;padding:13px 15px}}
@media(max-width:760px){
 .pdo.px-on .hero .actions a{width:auto}
 .pdo.px-on .hero .meta{font-size:11px}
}
@media(max-width:360px){.pdo.px-on .hero .actions a{font-size:13px;padding:12px 10px}}
/* Le portrait et les récaps partagent la même scène. */
.pdo.px-on .hero>.px-portal{
 --bust:clamp(490px,40.5vw,660px);
 --room:clamp(70px,6.6vw,114px);
 margin-top:clamp(92px,10.6vw,180px);max-width:none;isolation:isolate;
 padding:var(--room) var(--edge) calc(var(--bust)*.72);position:relative;
 background:linear-gradient(180deg,transparent 0%,var(--bg) 14%,var(--bg) 100%);
}
.pdo.px-on .px-portal+.wrap{isolation:isolate}
.pdo.px-on .px-label{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:0;z-index:2}
.pdo.px-on .px-label .code{font-size:.875rem;letter-spacing:.085em;color:#d0d0d0;font-weight:470;text-transform:uppercase}
.pdo.px-on .px-portal h2{margin:clamp(16px,1.5vw,26px) 0 0;font:580 clamp(39px,3.55vw,65px)/1.07 var(--display);letter-spacing:-.037em;text-transform:none;text-wrap:balance}
.pdo.px-on .px-portal p{color:#acacac;max-width:37em;font-size:clamp(18px,1.66vw,28px);line-height:1.41;letter-spacing:-.018em;font-weight:400;margin:clamp(19px,1.65vw,32px) 0 0;text-wrap:balance}
.pdo.px-on .px-portal p a{color:#d8d8d8;text-decoration:underline;text-decoration-color:#ffffff55;text-underline-offset:.2em;text-decoration-thickness:1px;transition:color .35s,text-decoration-color .35s}
.pdo.px-on .px-portal p a:is(:hover,:focus-visible){color:#fff;text-decoration-color:white}
.pdo.px-on .px-choices{display:flex;justify-content:center;align-items:center;gap:15px;margin-top:clamp(24px,2vw,34px)}
.pdo.px-on .px-choices a{min-height:48px;display:inline-flex;align-items:center;justify-content:center;gap:12px;padding:13px 25px;line-height:1.22;font-size:clamp(1rem,1.34vw,1.32rem);font-weight:510;letter-spacing:-.015em;border-radius:12px;box-shadow:inset 0 1px #ffffff90,0 2px 6px #0006;transition:box-shadow .45s,background .45s,transform .52s var(--ease)}
.pdo.px-on .px-choices .btn-light{background:#e8e8e8;color:#101010;border:1px solid #fff9;box-shadow:inset 0 -2px #0002,0 0 0 2px #ffffff60,0 6px 18px #0006}
.pdo.px-on .px-choices .btn-dark{background:#242424;color:#f8f8f8;border:1px solid #ffffff25}
.pdo.px-on .px-choices .btn-light:is(:hover,:focus-visible){background:white;box-shadow:0 0 0 2px #fff9,0 0 30px #ffffff21}
.pdo.px-on .px-choices .btn-dark:is(:hover,:focus-visible){background:#353535;box-shadow:inset 0 1px #ffffff80}
.pdo.px-on .px-choices svg{transition:transform .65s var(--ease);flex:none}
.pdo.px-on .px-choices a:is(:hover,:focus-visible) svg{transform:translate(2px,-2px) rotate(7deg)}
.pdo.px-on .px-imprint{position:absolute;z-index:0;bottom:0;left:0;display:block;width:100%;height:calc(var(--bust)*1.13);pointer-events:none;mask-image:linear-gradient(to bottom,transparent,#0006 25%,black 43%,black 83%,transparent 100%)}
.pdo.px-on .px-portal:after{content:'';position:absolute;inset:auto 0 -78px;height:80px;z-index:-1;background:linear-gradient(var(--bg),transparent)}
@media(max-width:760px){
 .pdo.px-on .hero>.px-portal{--bust:clamp(340px,97vw,480px);--room:62px;padding-inline:5.5%;margin-top:48px}
 .pdo.px-on .px-label .code{font-size:.8rem}
 .pdo.px-on .px-portal h2{font-size:clamp(34px,8.7vw,44px);max-width:14em}
 .pdo.px-on .px-portal p{font-size:clamp(1rem,4.4vw,1.19rem);max-width:30em;line-height:1.45}
 .pdo.px-on .px-choices{gap:11px;width:100%}
 .pdo.px-on .px-choices a{font-size:clamp(.875rem,3.8vw,1rem);padding:11px clamp(11px,3.3vw,20px);gap:8px;min-height:44px;border-radius:10px}
 .pdo.px-on .px-choices svg{width:15px}
}
@media(max-width:355px){.pdo.px-on .px-choices svg{display:none}.pdo.px-on .px-choices a{padding:10px 8px}}
.pdo.px-on .px-choices .btn-light::before{opacity:.36}
.pdo.px-on .px-choices .btn-dark::before{opacity:.88}

.pdo.px-on .px-original{display:none!important}
/* Le fil de l'Observatoire */
.pdo.px-on .hero .px-news{position:relative;isolation:isolate;width:100%;margin:clamp(94px,10vw,170px) auto 0;padding-top:8px;scroll-margin-top:calc(var(--nav) + 35px);background:linear-gradient(transparent,#09090950 65%,#090909)}
.pdo.px-on .px-news .px-window{width:100%;overflow:hidden;touch-action:pan-y pinch-zoom;user-select:none;-webkit-user-select:none;cursor:grab;outline-offset:-3px;mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}
.pdo.px-on .px-news .px-window.px-grab{cursor:grabbing}
.pdo.px-on .px-track,.pdo.px-on .px-cycle{width:max-content;display:flex;flex-flow:row nowrap;flex:none;align-items:stretch}
.pdo.px-on .px-track{will-change:transform}
.pdo.px-on .px-cycle{gap:var(--space);padding-right:var(--space)}
.pdo.px-on .hero .px-news .board{--space:clamp(14px,1.25vw,24px);display:block;position:relative;margin:0;padding:9px 0 7px;border-radius:0;background:transparent}
.pdo.px-on .px-news .board-card{position:relative;display:flex;flex:none;flex-direction:column;justify-content:space-between;gap:10px;width:clamp(285px,22.2vw,356px);min-height:202px;background:linear-gradient(128deg,#141414,#0d0d0d 80%);padding:21px 23px 20px;overflow:hidden;border:1px solid #ffffff1a;border-radius:15px;color:#f6f6f6;font-size:15px;font-variant-numeric:tabular-nums;line-height:1.28}
.pdo.px-on .px-news .board-card:hover{border-color:#ffffff40}
.pdo.px-on .px-news .board-card .row{display:flex;align-items:baseline;justify-content:space-between}
.pdo.px-on .px-news .board-card .row .faint{color:#aaa}
.pdo.px-on .px-news .board-card .k{display:flex;align-items:center;gap:9px;color:#c5c5c5;font-size:14px;letter-spacing:0;font-weight:470;margin-bottom:5px}
.pdo.px-on .px-news svg{display:block;flex:none;stroke-width:1.45;width:20px;height:20px;color:#ccc;transition:color .4s,transform .52s var(--ease)}
.pdo.px-on .px-news .board-card:hover svg,.pdo.px-on .px-tick:hover svg{transform:translateY(-1px) scale(1.09);color:white}
.pdo.px-on .px-news .board-card .code{font-size:13px;font-weight:450;letter-spacing:.13em;color:#b1b1b1}
.pdo.px-on .px-news .board-card .big{font-size:clamp(40px,3vw,50px);font-weight:550;letter-spacing:-.04em;line-height:1.06}
.pdo.px-on .px-news .board-card.photo{padding:0;justify-content:flex-end}
.pdo.px-on .px-news .board-card.photo img{opacity:.94;object-position:50% 40%;transition:scale 1.4s var(--ease)}
.pdo.px-on .px-news .board-card.photo:hover img{scale:1.05}
.pdo.px-on .px-news .photo .over{inset:auto 0 0;padding:62px 20px 19px;background:linear-gradient(transparent,#030303ed);display:flex;align-items:center;gap:9px;text-transform:none;font-size:15px;letter-spacing:.005em;color:white}
.pdo.px-on .px-news .photo .over svg{color:#eee}
.pdo.px-on .px-news .marquee{display:flex;align-items:center;gap:16px;margin-top:clamp(26px,3.8vw,60px);padding:17px max(3.2vw,20px);background:#090909;border-block:1px solid #ffffff14}
.pdo.px-on .px-news .marquee-row.px-window{--space:clamp(44px,4.6vw,80px);flex:1;min-width:0;display:block;padding:0;mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.pdo.px-on .px-tick{display:inline-flex;align-items:center;gap:11px;font-size:clamp(15px,1.15vw,18px);font-weight:460;letter-spacing:-.01em;line-height:1.55;color:#aaa;white-space:nowrap;transition:color .4s}
.pdo.px-on .px-tick:hover{color:white}
.pdo.px-on .px-news .px-tick svg{width:22px;height:22px}
.pdo.px-on .px-news .px-hold{display:grid;place-items:center;flex:none;height:34px;width:34px;border-radius:50%;border:1px solid #ffffff29;background:#101010;cursor:pointer;transition:border-color .4s}
.pdo.px-on .px-news .px-hold:hover{border-color:#ffffff7d}
.pdo.px-on .px-news .px-hold svg{width:17px;height:17px;stroke-width:1.9}
.pdo.px-on .hero>.px-news+.px-portal{margin-top:0;background:#090909;padding-top:clamp(78px,8.3vw,140px)}
@media(max-width:760px){
 .pdo.px-on .hero .px-news{margin-top:49px}
 .pdo.px-on .px-news .px-window{mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent)}
 .pdo.px-on .px-news .board-card{width:clamp(252px,75vw,304px);padding:19px;min-height:194px;font-size:14px}
 .pdo.px-on .px-news .board-card .k{font-size:14px}
 .pdo.px-on .px-news .marquee{margin-top:22px;padding:12px 14px 12px 0;gap:9px}
 .pdo.px-on .px-news .marquee-row.px-window{--space:32px}
 .pdo.px-on .px-tick{font-size:14px;gap:9px}
 .pdo.px-on .px-news .px-tick svg{height:19px;width:19px}
 .pdo.px-on .px-news .px-hold{width:36px;height:36px}
 .pdo.px-on .hero>.px-news+.px-portal{padding-top:65px}
}

.pdo.px-on .px-news .px-frequency{background:radial-gradient(ellipse at 51% 47%,#191919 0%,#0b0b0b 60%,#0d0d0d);gap:8px;isolation:isolate}
.pdo.px-on .px-frequency .px-air{display:flex;justify-content:space-between;align-items:center;color:#aaa;font-size:.81rem;gap:6px;line-height:20px}
.pdo.px-on .px-frequency .px-name{display:inline-flex;align-items:center;gap:8px;color:#eee;font-size:.82rem;letter-spacing:.13em;font-weight:540}
.pdo.px-on .px-news .px-frequency svg{width:21px;height:21px;color:#fff}
.pdo.px-on .px-frequency canvas{position:absolute;top:21%;height:43%;width:100%;left:0;pointer-events:none;mask-image:linear-gradient(90deg,transparent 0%,black 13%,black 87%,transparent)}
.pdo.px-on .px-frequency .px-episode{display:grid;gap:6px}
.pdo.px-on .px-frequency strong{font-weight:510;letter-spacing:-.025em;font-size:clamp(1.13rem,1.42vw,1.42rem);line-height:1.16}
.pdo.px-on .px-frequency .muted{color:#aaa;font-size:.85rem}
.pdo.px-on .px-freq-faq p a{color:#eee;text-decoration:underline;text-underline-offset:.2em;text-decoration-color:#888}
@media(max-width:760px){.pdo.px-on .px-frequency .px-name{letter-spacing:.1em;font-size:.77rem;gap:6px}.pdo.px-on .px-frequency .px-air{font-size:.77rem}.pdo.px-on .px-frequency .muted{font-size:.8rem}}
/* Même composition éditoriale que les Carnets. */
.pdo.px-on #frequencies .px-track-art{isolation:isolate;overflow:hidden;position:relative;background:#050505;min-height:clamp(310px,29vw,420px);border:1px solid #ffffff20;border-radius:5px;display:grid;align-items:center}
.pdo.px-on .px-track-art .px-sonic{position:absolute;inset:0 0 0 36%;mask-image:linear-gradient(90deg,transparent,#000 29%);z-index:-1}
.pdo.px-on .px-sonic-note{padding:clamp(26px,4vw,70px);max-width:51%;display:grid;gap:19px}
.pdo.px-on .px-sonic-note .code{display:flex;align-items:center;gap:12px;letter-spacing:.16em;font-size:11px;color:#ceced0;text-transform:uppercase}
.pdo.px-on .px-sonic-note h3{font-size:clamp(28px,3vw,48px);font-weight:500;line-height:1.04;letter-spacing:-.036em;text-wrap:balance}
.pdo.px-on .px-sonic-note p{font-size:clamp(16px,1.3vw,19px);color:#b4b4b6;line-height:1.52;max-width:35ch;text-wrap:pretty}
.pdo.px-on .px-sonic-note small{color:#ddd;font-size:13px;letter-spacing:.01em}
.pdo.px-on #frequencies .px-track-art.px-has-jacket{min-height:clamp(380px,36vw,520px)}
.pdo.px-on .px-track-art .frq-stage{position:absolute;left:68%;top:50%;width:clamp(230px,30%,380px);translate:-50% -50%;z-index:1}
.pdo.px-on .px-track-art .frq-float{width:86%}
.pdo.px-on .px-track-art .frq-floor{bottom:2%}
.pdo.px-on .px-sonic-note .px-frq-cta{justify-self:start;position:relative;z-index:2;margin-top:4px}
.pdo.px-on .px-track-art .frq-stage.frq-3d{left:auto;right:4%;top:5%;translate:none;height:90%;width:auto;aspect-ratio:1/1;max-width:62%}
.pdo.px-on .px-sonic-note small:before{display:inline-block;content:'';width:5px;height:5px;border-radius:50%;background:white;box-shadow:0 0 9px #fff9;vertical-align:3px;margin-right:10px}
.pdo.px-on .px-story .px-stage{isolation:isolate;overflow:hidden}
.pdo.px-on .px-story .px-stage>img{position:absolute;top:0;left:0;display:block;width:100%;height:auto;max-width:none;transform-origin:0 0;opacity:0}
.pdo.px-on .px-stage>.px-beam{mask-image:linear-gradient(90deg,transparent,#000 21%,#000 85%,transparent)}
.pdo.px-on .px-stage>.px-photo{mask-image:linear-gradient(0deg,transparent,#000 23%,#000 89%,transparent),linear-gradient(90deg,transparent,#000 11%,#000 89%,transparent);mask-composite:intersect}
.pdo.px-on .px-stage>.px-ink{position:absolute;inset:0;width:100%;height:100%}
.pdo.px-on .px-story .px-sheet .wrap:focus-within{opacity:1!important;transform:none!important}
.pdo.px-on .px-story .px-sheet .wrap.rejoindre-copy,.pdo.px-on .px-story .px-sheet .wrap.band-copy{display:flex}
.pdo.px-on .px-story .px-sheet .wrap .body{padding:0;max-width:48ch;font-size:clamp(16px,1.28vw,20px)}
@media(min-width:761px){
 .pdo.px-on .px-story .px-sheet.band{justify-content:flex-end}
 .pdo.px-on .px-story .px-sheet.band .wrap{width:min(46%,710px);margin-left:auto}
 .pdo.px-on .px-story .px-sheet.band .band-quote{max-width:10.4em}
 .pdo.px-on .px-story .px-sheet .wrap .actions{flex-wrap:wrap}
}
@media(min-width:881px) and (max-width:1110px){
 .pdo.px-on .nav-inner{gap:9px;padding-inline:4%}
 .pdo.px-on .nav-links{gap:clamp(12px,1.55vw,18px);font-size:13px;flex-wrap:nowrap}
 .pdo.px-on .nav .logo{height:26px}
 .pdo.px-on .nav-actions a{font-size:13px;padding:9px 13px}
}
@media(max-width:760px){
 .pdo.px-on #frequencies .px-track-art{display:flex;flex-direction:column}
 .pdo.px-on .px-track-art .px-sonic{position:relative;inset:auto;width:100%;height:clamp(178px,54vw,264px);mask-image:linear-gradient(#000 84%,transparent)}
 .pdo.px-on .px-sonic-note{max-width:100%;padding:0 23px 30px;gap:14px}
 .pdo.px-on .px-track-art.px-has-jacket .px-sonic{height:clamp(300px,86vw,380px)}
 .pdo.px-on .px-track-art .frq-stage{left:50%;top:clamp(150px,43vw,190px);width:clamp(230px,72vw,320px)}
 .pdo.px-on .px-track-art .frq-stage.frq-3d{left:50%;right:auto;top:0;translate:-50% 0;height:clamp(300px,86vw,380px);width:auto;max-width:100%}
 .pdo.px-on .px-story .px-sheet.band .wrap{align-items:flex-end;text-align:right}
 .pdo.px-on .px-story .px-sheet.band .code{flex-direction:row-reverse}
 .pdo.px-on .px-story .px-sheet.band .code:before{transform:rotate(180deg)}
}

.pdo.px-on .px-stage>.px-world{mask-image:linear-gradient(90deg,transparent 25%,#000 61%)}
@media(max-width:760px){
 .pdo.px-on .px-stage>.px-world{mask-image:linear-gradient(0deg,transparent,#000 15%,#000 89%,transparent)}
}

`;
function mount(root=document.querySelector('.pdo')) {
 if(!root || root.classList.contains('px-on') || !root.querySelector('.hero-img')) return;
 const $=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)];
 const required=['.hero','#carnets','.hero-copy','.hero h1','.hero .actions','.hero .badge','.nav','.nav-inner','.nav-links','.nav-actions a','.board','.rejoindre','.rejoindre-img','.fondateur','.portrait img','.fondateur-bg','.final','.final-img','.faq-img'];
 if(required.some(s=>!$(s))||all('.band-img').length!==2)return;
 const controller=new AbortController(), {signal}=controller;
 const on=(el,type,fn,opts={})=>el?.addEventListener(type,fn,{...opts,signal});
 const create=(tag,cls,parent)=>{const el=document.createElement(tag);el.className=cls;parent.append(el);return el};
 const style=create('style','px-style',document.head);style.textContent=css;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const hero=$('.hero'), nav=$('.nav');
 const copy=$('.hero-copy'),heading=$('.hero h1'),actions=$('.hero .actions'),badge=$('.hero .badge'),navAction=$('.nav-actions a');
 const previous=[heading,actions,badge,navAction].map(el=>el.innerHTML);
 const oldHref=navAction.href;
 const navLinks=$('.nav-links'), menu=create('button','px-menu',$('.nav-inner'));
 menu.type='button';menu.setAttribute('aria-label','Menu');menu.setAttribute('aria-expanded','false');
 navLinks.id='px-menu-links';menu.setAttribute('aria-controls',navLinks.id);
 function toggleMenu(open){
  menu.setAttribute('aria-expanded',String(open));navLinks.classList.toggle('px-expanded',open);
  if(open){
   animate(navLinks,[{opacity:0,translate:'0 -8px'},{opacity:1,translate:'none'}],350);
   navLinks.querySelector('a').focus({preventScroll:true});
  }
 }
 on(menu,'click',()=>toggleMenu(!navLinks.classList.contains('px-expanded')));
 on(nav,'click',e=>{if(e.target.closest('a'))toggleMenu(false)});
 on(document,'keydown',e=>{if(e.key==='Escape'&&navLinks.classList.contains('px-expanded')){toggleMenu(false);menu.focus()}});
 on(document,'pointerdown',e=>{if(!nav.contains(e.target))toggleMenu(false)});
 on(document,'focusin',e=>{if(!nav.contains(e.target))toggleMenu(false)});
 on(matchMedia('(max-width:880px)'),'change',()=>toggleMenu(false));
 const face=$('.hero-img');
 const plane='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M22 3 2 11l7 3 3 7 10-18ZM9 14 22 3"/></svg>';
 navAction.href="https://t.me/paradoxiobservatory";navAction.innerHTML=plane+'Canal Telegram';
 badge.textContent='PARADOXI Observatory';
 actions.innerHTML='<a class="btn-light" href="#explorer">Explorer l’Observatoire</a><a class="btn-ghost" href="#carnets">Les Carnets</a>';
 const portal=create('section','px-portal',hero);portal.id='explorer';copy.after(portal);
 portal.setAttribute('aria-labelledby','px-thought');
 portal.innerHTML=`<div class="px-label">
 <span class="code">L’Observatoire</span>
 <h2 id="px-thought">Derrière chaque position.</h2>
 <p>Je publie chaque entrée avec son stop et son objectif, puis le résultat à&nbsp;la&nbsp;clôture. Dans les <a href="#carnets">Carnets</a>, je raconte aussi les jours où je reste à l’écart.</p>
 <div class="px-choices">
  <a class="btn-light" href="https://t.me/paradoxiobservatory" target="_blank" rel="noopener noreferrer">Suivre sur Telegram ${plane}</a>
  <a class="btn-dark" href="#recaps">Voir les récaps</a>
 </div>
</div>
`;

 const field=create('canvas','px-field',hero);face.after(field);field.setAttribute('aria-hidden','true');
 const pause=create('button','px-pause',$('.hero-copy'));pause.type='button';
 const ctx=field.getContext('2d');
 let still=reduced.matches, inView=true, raf=0, scrollFrame=0, last=0, clock=0;
 let width,height,scale,cx,cy,dx=0,dy=0,mx=0,my=0,depth=0;
 const bound=(v,a=0,b=1)=>Math.max(a,Math.min(v,b));
 const pi=Math.PI, turn=pi*2, sin=Math.sin, cos=Math.cos;
 const dots=Array.from({length:600},()=>({
  phase:Math.random(), offset:Math.random()*turn, rate:.084+Math.random()*.23,
  spread:Math.pow(Math.random(),1.7), size:.45+Math.random()**3*1.6
 }));
 const stars=Array.from({length:106},()=>[Math.random(),Math.random(),Math.random()]);
 root.classList.add('px-on');
 const animations=new Set();
 function animate(el,frames,duration=800,delay=0,easing='cubic-bezier(.18,.8,.2,1)'){
  if(still || !el?.animate) return;
  const a=el.animate(frames,{duration,delay,easing,fill:'backwards'});
  animations.add(a);a.onfinish=a.oncancel=()=>animations.delete(a);
 }
 let small=matchMedia('(max-width:760px)').matches,light=false;
 const smooth=x=>{x=bound(x);return x*x*(3-2*x)};
 const rand=i=>{const a=sin(i*342.391+1.23)*13753.343;return a-Math.floor(a)};
 function measure(){
  small=matchMedia('(max-width:760px)').matches;
  light=small||navigator.hardwareConcurrency<=4;
  width=face.clientWidth;height=face.clientHeight;
  const ratio=Math.min(window.devicePixelRatio||1,width>960?1.5:2);
  field.width=Math.round(width*ratio);field.height=Math.round(height*ratio);
  ctx?.setTransform(ratio,0,0,ratio,0,0);
  // Même repère que le portrait en object-fit: cover.
  scale=Math.max(width/800,height/450);
  const alignment=parseFloat(getComputedStyle(face).objectPosition)/100;
  cx=(width-800*scale)*alignment+619*scale;
  cy=(height-450*scale)*.5+202*scale;
 }
 function glow(x,y,r,alpha) {
  const gradient=ctx.createRadialGradient(x,y,0,x,y,r);
  gradient.addColorStop(0,'rgba(255,255,255,'+alpha+')');
  gradient.addColorStop(.24,'rgba(246,249,255,'+alpha*.33+')');
  gradient.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=gradient;ctx.fillRect(x-r,y-r,2*r,2*r);
 }
 function orbit(radius,squash,angle,t,strength){
  ctx.save();ctx.translate(-9,55);ctx.rotate(angle);
  const py=radius*squash;
  const line=ctx.createLinearGradient(-radius,0,radius,0);
  line.addColorStop(0,'rgba(255,255,255,.32)');
  line.addColorStop(.34,'rgba(255,255,255,.025)');
  line.addColorStop(.66,'rgba(255,255,255,.018)');
  line.addColorStop(1,'rgba(255,255,255,.36)');
  ctx.globalAlpha=strength;ctx.strokeStyle=line;ctx.lineWidth=.55;
  ctx.beginPath();ctx.ellipse(0,0,radius,py,0,0,turn);ctx.stroke();
  for(let i=0;i<2;i++){
   const a=t+pi*i,x=radius*cos(a),y=py*sin(a);
   ctx.globalAlpha=strength*bound((Math.abs(cos(a))-.38)*2,0,1);
   glow(x,y,10,.65);ctx.fillStyle='white';ctx.beginPath();ctx.arc(x,y,1.35,0,turn);ctx.fill();
  }
  ctx.restore();
 }
 function draw(now){
  raf=0;
  if(still||!inView||document.hidden||!ctx||!root.isConnected) return;
  raf=requestAnimationFrame(draw);
  if(last && now-last<1000/45-1) return;
  const delta=last?Math.min(60,now-last):16;last=now;
  clock+=delta*.001;
  const t=clock, ease=1-Math.exp(-delta*.006);
  dx+=(mx-dx)*ease;dy+=(my-dy)*ease;
  ctx.clearRect(0,0,width,height);
  ctx.save();ctx.translate(cx,cy);ctx.scale(scale,scale);
  const breathe=.5+.5*sin(t*1.8);
  ctx.fillStyle='white';
  for(const [a,b,c] of stars){
   const x=(a-.57)*390+dx*c*14,y=b*350-194+dy*c*11;
   if(x*x+(y-64)**2<10500)continue;
   ctx.globalAlpha=(.28+.23*sin(t*(1+c)+b*60))*(.4+c*.6);
   ctx.fillRect(x,y,.5+c,.5+c);
  }
  ctx.globalAlpha=1;
  orbit(176,.33,-.54+dy*.08+sin(t*.24)*.04,t*.36-.74+dx*.27,.85);
  orbit(159,.38,-.60+dy*.06+sin(t*.24)*.04,-t*.23+.5+dx*.27,.42);
  ctx.fillStyle='#fff';
  // Poussières en profondeur dans le faisceau, courbées au passage du pointeur.
  for(let i=0;i<(width<760?335:dots.length);i++){
   const p=dots[i], u=(p.phase+t*p.rate)%1, a=p.offset+t*(.45+p.rate);
   const z=.5+.5*cos(a);
   const x=sin(a)*p.spread*(28+u*89)+dx*u*35+sin(t*1.4+u*7)*4*u;
   const y=-u*(cy/scale+18)+p.spread*7+dy*u*14;
   const size=p.size*(.4+z*.65);
   ctx.globalAlpha=bound((.15+z*.8)*(.74+.26*sin(t*3+p.offset))*(1-u**6),0,1);
   ctx.fillRect(x,y,size,size*(1.1+.65*z));
  }
  ctx.globalAlpha=1;
  glow(0,-3,44+breathe*18,.25+.29*breathe);
  ctx.scale(1,.055);glow(0,-46,72+44*breathe,.25+.36*breathe);
  ctx.restore();
 }
 function playback(){
  cancelAnimationFrame(raf);raf=0;last=0;
  if(!still && inView && !document.hidden) raf=requestAnimationFrame(draw);
 }
 function motion(off){
  still=off;root.classList.toggle('px-off',off);
  if(off) for(const a of animations) a.cancel();
  pause.setAttribute('aria-pressed',String(off));
  pause.title=off?'Activer les animations':'Suspendre les animations';
  pause.setAttribute('aria-label',pause.title);
  updateScroll();playback();imprint.wake();bulletin.refresh(true);
 }
 on(pause,'click',()=>motion(!still));on(reduced,'change',e=>motion(e.matches));
 on(document,'visibilitychange',playback);
 on(hero,'pointermove',e=>{
  if(still||e.pointerType==='touch')return;
  mx=bound((e.clientX-hero.offsetWidth*.74)/260,-1,1);
  my=bound((e.clientY-cy)/260,-1,1);
 });
 on(hero,'pointerleave',()=>{mx=0;my=0});
 // L'Observatoire. Chaque grain est prélevé dans la lumière du portrait.
 function mountImprint(){
   const screen=create('canvas','px-imprint',portal);
   screen.setAttribute('aria-hidden','true');
   const g=screen.getContext('2d',{alpha:true});
   const photo=new Image();
   const dots=[],glints=[],levels=[];
   let w=0,h=0,D=0,ratio=1,ready=false,active=false,frame=0,lastTick=0,
       phase=0,openTime=null,mx=0,my=0,ax=0,ay=0,boost=0,focus=0,hover=0;
   const count=5;
   function sample(){
     if(!w||!ready||!g)return;
     const map=document.createElement('canvas'),res=map.width=480;
     map.height=600;
     const sampler=map.getContext('2d',{willReadFrequently:true});
     sampler.drawImage(photo,0,0,res,600);
     let pixels;
     try{pixels=sampler.getImageData(0,0,res,600).data}
     catch{screen.style.background='center top / auto 110% no-repeat url("'+photo.src+'")';screen.style.opacity='.32';return}
     const inc=bound(D/192,1.63,3.8);
     const layers=[];
     levels.length=glints.length=dots.length=0;
     for(let i=0;i<count;i++){
       const plane=document.createElement('canvas');
       plane.width=Math.ceil(D*ratio);plane.height=Math.ceil(h*ratio);
       const ctx=plane.getContext('2d');
       ctx.scale(ratio,ratio);ctx.fillStyle='#fff';
       layers.push(ctx);levels.push(plane);
     }
     let n=0;
     for(let j=0;j*inc<h;j++){
       const y=j*inc,v=y/D;
       for(let i=0;i*inc<D;i++){
         const x=(i+.5*(j%2))*inc,u=x/D;
         const l=pixels[4*(Math.floor(u*res)+Math.floor(v*res)*res)]/255;
         if(l<.017)continue;
         n++;
         const b=rand(n*1.35),q=rand(n*2.35),a=rand(n*.43);
         const dim=.3+.7*smooth((u-.17)*2.1);
         const tone=Math.pow(l,.69)*dim;
         // Les repères en croix suivent la courbe de la pommette ombragée.
         const fx=u+.06*v*v,fy=v+.09*(u-.5)**2-.065*u;
         const sx=Math.abs(fx*10-Math.round(fx*10)),sy=Math.abs(fy*10-Math.round(fy*10));
         let cross=0;
         if(u<.55&&v>.14&&v<.87&&u>.115){
           cross=bound(1-Math.min(sx,sy)*11)*bound(1-Math.max(sx,sy)*4.0)*smooth((.55-u)*4);
         }
         if(q>bound(.21+tone*2.6+cross*2+.27*dim))continue;
         const bulge=bound(.79-((u-.5)*1.78)**2-((v-.41)*1.22)**2+.21*Math.exp(-108*((u-.5)**2+(v-.51)**2)));
         const z=bound(Math.floor(bulge*count+b-.5),0,count-1);
         const r=inc*(.21+.215*tone+.11*b+.19*cross);
         const opacity=bound((.09+.86*tone+1.37*cross)*(.49+.59*a));
         const px=x+(q-.5)*inc*.41,py=y+(a-.5)*inc*.44;
         const ctx=layers[z];
         ctx.globalAlpha=opacity;ctx.beginPath();ctx.arc(px,py,r,0,turn);ctx.fill();
         if(b>.949)glints.push([px,py,r,q,a,opacity,z]);
         if(b<.025||a>.993)dots.push([px,py,r,q,a,opacity,z]);
       }
     }
     wake();
   }
   function resize(){
     if(!g||!screen.clientWidth||!screen.clientHeight)return;
     if(w===screen.clientWidth&&h===screen.clientHeight&&levels.length)return;
     w=screen.clientWidth;h=screen.clientHeight;D=h/1.13;
     ratio=bound(window.devicePixelRatio||1,1.35,2);
     screen.width=Math.round(w*ratio);screen.height=Math.round(h*ratio);
     g.setTransform(ratio,0,0,ratio,0,0);
     sample();
   }
   function path(t){
     g.save();g.translate(w*.5+D*.34,h*1.21);g.rotate(-.255);
     const rx=D*.95,ry=D*.435;
     g.lineWidth=.85;g.strokeStyle='white';g.globalAlpha=.24;
     g.setLineDash([D*.029,D*.026]);g.lineDashOffset=-t*3;
     g.beginPath();g.ellipse(0,0,rx,ry,0,pi,turn);g.stroke();
     const angle=4.81+.225*sin(.26*t)+.06*ax;
     g.translate(rx*cos(angle),ry*sin(angle));
     const glow=g.createRadialGradient(0,0,0,0,0,14);
     glow.addColorStop(0,'#ffffffaa');glow.addColorStop(1,'#ffffff00');
     g.globalAlpha=.56;g.fillStyle=glow;g.fillRect(-14,-14,28,28);
     g.globalAlpha=.9;g.fillStyle='white';g.beginPath();g.arc(0,0,1.6,0,turn);g.fill();
     g.restore();
   }
   function draw(now){
     frame=0;
     if(!active||!levels.length||document.hidden||!root.isConnected)return;
     if(!still&&lastTick&&now-lastTick<(light?32:22)){wake();return}
     if(openTime===null)openTime=now;
     const dt=lastTick?Math.min(.1,(now-lastTick)*.001):.016;
     lastTick=now;
     if(!still)phase+=dt;
     const t=still?0:phase,progress=still?1:smooth((now-openTime+280)/1600);
     const ease=1-Math.exp(-dt*5);
     ax=still?0:ax+(mx-ax)*ease;ay=still?0:ay+(my-ay)*ease;
     boost=still?0:boost+(Number(focus||hover)-boost)*ease;
     g.clearRect(0,0,w,h);
     g.save();g.translate((w-D)*.5,D*(.106+.005*sin(.57*t)+.068*(1-progress)));
     const shiftX=D*(.009*sin(t*.4)+.034*ax),shiftY=D*.021*ay;
     for(let i=0;i<count;i++){
       const z=i*.25-.38;
       g.globalAlpha=bound((.68+.19*boost+.032*sin(t*.79-i*.55))*(.21+.79*progress));
       g.drawImage(levels[i],shiftX*z,shiftY*z+D*(1-progress)*.09*z,D,h);
     }
     g.fillStyle='white';
     const scan=(t*.09+.06)%1.6-.23;
     for(const [x,y,r,p,q,c,z] of glints){
       const wave=bound(1-Math.abs(y/D+x*.15/D-scan)*10);
       g.globalAlpha=bound(c*(.23+.22*sin(t*1.8+p*turn)+wave*.62+boost*.26));
       const d=r*(1.15+.68*q);
       g.fillRect(x+shiftX*(z*.25-.38)-d*.5,y+shiftY*(z*.25-.38)-d*.5,d,d);
     }
     for(const [x,y,r,p,q,c,z] of dots){
       const u=(p+t*(.034+.058*q))%1;
       const s=D*((1-u)**3*(.16+.38*boost)+.42*(1-progress));
       const a=q*turn+u*1.13;
       const px=x+shiftX*(z*.25-.38)+s*cos(a),py=y+shiftY*(z*.25-.38)+s*(sin(a)-.58);
       const d=r*(1.1+.68*q);
       g.globalAlpha=bound((.13+c)*sin(pi*u)*(.58+.35*boost));
       g.fillRect(px,py,d,d);
     }
     g.restore();path(t);
     if(!still)wake();
   }
   function wake(){if(g&&active&&levels.length&&!frame&&!document.hidden)frame=requestAnimationFrame(draw)}
   const observer=new IntersectionObserver(([hit])=>{active=hit.isIntersecting;lastTick=0;wake()});
   observer.observe(screen);
   const fit=new ResizeObserver(resize);fit.observe(screen);
   on(portal,'pointermove',e=>{
     if(e.pointerType==='touch'||still)return;
     const box=screen.getBoundingClientRect();
     mx=bound((e.clientX-box.left-w*.5)/D,-1,1);my=bound((e.clientY-box.top-h*.5)/D,-1,1);
   });
   on(portal,'pointerleave',()=>{mx=my=hover=0});
   for(const link of portal.querySelectorAll('a')){
     on(link,'pointerenter',e=>{if(e.pointerType!=='touch')hover=1});
     on(link,'pointerleave',()=>hover=0);
     on(link,'focus',()=>focus=Number(link.matches(':focus-visible')));
     on(link,'blur',()=>focus=0);
   }
   on(document,'visibilitychange',wake);
   on(photo,'load',()=>{ready=true;resize()});
   photo.src=media+'visage.webp';
   return {wake,remove(){observer.disconnect();fit.disconnect();cancelAnimationFrame(frame)}};
 }
 const imprint=mountImprint();
 // Les données des cartes viennent du tableau de l'accueil.
 function installRibbon(){
   const source=$('.board'),original=source.parentElement,oldStrip=$('.marquee');
   const saved=[original.hidden,oldStrip?.hidden];
   const news=create('section','px-news',hero);
   news.id='recaps';news.setAttribute('aria-label','Positions, Carnets et série audio de l’Observatoire');
   portal.before(news);
   const shapes={
    candles:'M6 3v4m0 9v5M12 2v3m0 7v5m6-11v4m0 7v4M4 7h4v9H4zm6-2h4v7h-4zm6 5h4v7h-4z',
    journal:'M5 4h15v17H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h15v14H5a2 2 0 0 0-2 2M8 3v14m4-9h4m-4 4h3',
    orbit:'M19.5 12a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M5 12c-8 7-2 9 9 2S24 3 19 6',
    target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 1v5m0 12v5M1 12h5m12 0h5M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    wave:'M2 10v4m4-8v12m4-15v18m4-13v8m4-11v14m4-9v4',
    signal:'M2 12h5l3-9 4 18 3-9h5',
    report:'M6 3h8l5 5v13H5V3h1m8 0v6h5M9 17v-2m3 2v-5m3 5v-3',
    stats:'M4 20 20 4M9 6.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M20 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
    shield:'M12 2c3 2 6 3 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5c2 0 5-1 8-3m-4 9 3 3 5-5',
    eye:'M2 12Q12 -3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    pause:'M9 6v12m6-12v12',play:'M7 5l11 7-11 7z'
   };
   const glyph=name=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes[name]+'"/></svg>';
   const panel=create('div','board px-window',news);
   const cards=Array.from(source.children)
     .filter(node=>! /^(Cadre|Gestion du risque)$/i.test(node.querySelector('.k')?.textContent.trim()))
     .map(node=>node.cloneNode(true));
   for(const [i,card] of cards.entries()){
     const k=card.querySelector('.k,.over');
     if(!k)continue;
     let label=k.textContent.trim();
     if(i===0)label=label.replace(/recap/i,'récap');
     if(i===1)label=label.replace('Positions publiées','Positions');
     if(card.matches('.photo'))label=label.replace(/^CARNET/,'Carnet').replace(/L.OBSERVATION/,'L’observation');
     k.textContent=label;k.insertAdjacentHTML('afterbegin',glyph(['candles','report','journal','target'][i]||'orbit'));
     const image=card.querySelector('img');if(image)image.draggable=false;
   }
   // Signal visuel de la série. La transmission n'est pas encore en ligne.
   const episode=document.createElement('article');
   episode.className='board-card px-frequency';
   episode.innerHTML='<div class="px-air"><span class="px-name">'+glyph('wave')+'FREQUENCIES</span><span>Transmission 001</span></div>'+
     '<canvas width="640" height="180" aria-hidden="true"></canvas>'+
     '<div class="px-episode"><strong>L’illusion de la maîtrise</strong><span class="muted">Série audio · Nouvel épisode chaque mercredi</span></div>';
   cards.splice(2,0,episode);
   const answer=document.createElement('details');
   answer.className='faq-item px-freq-faq';
   answer.innerHTML='<summary>Qu’est-ce que FREQUENCIES ?</summary><p>Pourquoi a-t-on envie de reprendre position juste après une perte ? Dans cette série audio, j’explore ce que l’incertitude des marchés change dans nos décisions. La première transmission, « L’illusion de la maîtrise », paraîtra sur <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/paul-c-977b70153/">LinkedIn</a>.</p>';
   const faq=all('details.faq-item');
   if(!faq.some(el=>/frequencies/i.test(el.textContent)))faq.at(-1)?.before(answer);
   const sheet=episode.querySelector('canvas'),ink=sheet.getContext('2d');
   let waveFrame=0,waveTime=0,waveLast=0,waveVisible=false;
   const targets=new Set();
   function renderPulse(t){
     if(!ink)return;
     ink.clearRect(0,0,640,180);
     ink.fillStyle='white';
     const peak=(x,a,b)=>Math.exp(-((x-a)**2)/b);
     for(let i=0;i<161;i++){
       const x=i/160,u=i*4;
       const energy=peak(x,.25+.016*sin(t),.008)*.32+peak(x,.45+.019*cos(t*.7),.0025)*.81+peak(x,.56,.0013)*.51+peak(x,.72,.01)*.33;
       const height=3+energy*(57+25*sin(32*x-t*2)+15*cos(t*2.7+x*50));
       const light=.64+.32*cos(x*18-t*1.6);
       ink.globalAlpha=.38+light*.45;
       ink.fillRect(u,89,2,2);
       for(let j=0;j<16;j++){
         const k=j/15;
         const y=90+height*(sin(30*x-t*1.6+k*2.2)+.55*cos(54*x+t*1.2-k*3.1))*(.48+.38*k);
         ink.globalAlpha=(.28+.5*light)*(.22+.78*sin(pi*k));
         ink.fillRect(u,y,2,2);
       }
       if(i%2===0){
         const level=height*(.45+.53*sin(t*2.1+x*33)**2)*(.48+.55*rand(i));
         for(let j=4;j<level;j+=4){
           ink.globalAlpha=.17+.49*(1-j/level);
           ink.fillRect(u,89-j,2,2);ink.fillRect(u,89+j,2,2);
         }
       }
     }
     for(const target of targets){
       if(target===sheet)continue;
       const ctx=target.getContext('2d');
       if(ctx){ctx.clearRect(0,0,640,180);ctx.drawImage(sheet,0,0)}
     }
   }
   function nextPulse(now){
     waveFrame=0;
     if(!waveVisible||!inside||paused()||document.hidden||!root.isConnected)return;
     if(!waveLast||now-waveLast>=40){
       if(waveLast)waveTime+=Math.min(.1,(now-waveLast)/1000);
       waveLast=now;renderPulse(waveTime);
     }
     waveFrame=requestAnimationFrame(nextPulse);
   }
   function syncPulse(){
     if(waveFrame)cancelAnimationFrame(waveFrame);
     waveFrame=waveLast=0;
     if(waveVisible&&inside&&!paused()&&!document.hidden)waveFrame=requestAnimationFrame(nextPulse);
   }
   const waveEye=new IntersectionObserver(entries=>{
     for(const e of entries)e.isIntersecting?targets.add(e.target):targets.delete(e.target);
     waveVisible=targets.size>0;renderPulse(waveTime);syncPulse();
   },{root:panel});
   function wirePulse(){
     waveEye.disconnect();targets.clear();waveVisible=false;
     for(const c of panel.querySelectorAll('.px-frequency canvas'))waveEye.observe(c);
   }
   const band=create('div','marquee',news);
   const ribbon=create('div','marquee-row px-window',band);
   const captions=[['signal','Positions en direct'],['wave','FREQUENCIES · Marchés et psychologie'],['report','Récaps par trade'],['stats','Résultats en %'],['shield','Risque de 1 % par trade'],['eye','Gains et pertes publiés'],['journal','Carnets de l’Observatoire'],['candles','Swing trading Forex']];
   const labels=captions.map(([symbol,label])=>{
     const tag=document.createElement('span');tag.className='px-tick';
     tag.innerHTML=glyph(symbol);tag.append(label);return tag;
   });
   const hold=create('button','px-hold',band);hold.type='button';
   let manual=null,inside=false;
   const paused=()=>manual===null?still:manual;
   function loop(view,nodes,speed,name){
     view.setAttribute('role','group');view.setAttribute('aria-label',name+' · flèches gauche et droite pour défiler');
     view.tabIndex=0;
     const track=create('div','px-track',view);
     const cycle=create('div','px-cycle',track);cycle.append(...nodes);
     const line={view,track,cycle,speed,width:0,animation:null,hover:false,focus:false,drag:null,release:0,step:0};
     // L'animation couvre exactement une série, espace final compris.
     function update(){
       if(!line.animation)return;
       if(paused()||!inside||document.hidden||line.hover||line.focus||line.drag||line.release){
         line.animation.pause();
       }else if(line.animation.playState!=='running')line.animation.play();
     }
     function current(){return (line.animation?.currentTime||0)*speed/1000}
     function seek(x){
       if(!line.animation)return;
       line.animation.currentTime=(((x%line.width)+line.width)%line.width)*1000/speed;
     }
     function measure(){
       const width=cycle.getBoundingClientRect().width;
       if(!width||!view.clientWidth)return;
       const unit=nodes[1]?nodes[1].offsetLeft-nodes[0].offsetLeft:width;
       const padding=Math.max(16,Math.min(96,view.clientWidth*.065));
       line.step=unit;
       const x=line.width?current()*width/line.width:-padding;
       line.width=width;
       const needed=Math.ceil(view.clientWidth/width)+1;
       while(track.childElementCount>needed)track.lastElementChild.remove();
       while(track.childElementCount<needed){
         const replica=cycle.cloneNode(true);replica.setAttribute('aria-hidden','true');
         replica.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
         track.append(replica);
       }
       line.animation?.cancel();
       line.animation=track.animate([
         {transform:'translate3d(0,0,0)'},
         {transform:'translate3d('+(-width)+'px,0,0)'}
       ],{duration:width*1000/speed,iterations:Infinity,easing:'linear'});
       seek(x);update();if(view===panel)wirePulse();
     }
     line.update=update;line.measure=measure;
     on(view,'pointerenter',e=>{if(e.pointerType==='mouse'){line.hover=true;update()}});
     on(view,'pointerleave',()=>{line.hover=false;update()});
     on(view,'focus',()=>{line.focus=view.matches(':focus-visible');update()});
     on(view,'blur',()=>{line.focus=false;update()});
     on(view,'pointerdown',e=>{
       if(!e.isPrimary||e.button!==0)return;
       line.drag={id:e.pointerId,x:e.clientX,from:current()};line.focus=false;update();
       view.setPointerCapture(e.pointerId);view.classList.add('px-grab');
     });
     on(view,'pointermove',e=>{
       if(line.drag?.id!==e.pointerId)return;
       seek(line.drag.from+line.drag.x-e.clientX);
     });
     const release=e=>{
       if(line.drag?.id!==e.pointerId)return;
       line.drag=null;clearTimeout(line.release);line.release=setTimeout(()=>{line.release=0;update()},1350);
       view.classList.remove('px-grab');update();
     };
     for(const ev of ['pointerup','pointercancel','lostpointercapture'])on(view,ev,release);
     on(view,'keydown',e=>{
       if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
       e.preventDefault();line.focus=true;
       update();seek(current()+line.step*(e.key==='ArrowRight'?1:-1));
     });
     return line;
   }
   const lines=[loop(panel,cards,23,'Positions et récaps'),loop(ribbon,labels,34,'Le suivi des positions')];
   function sync(){lines.forEach(l=>l.update());syncPulse()}
   function refresh(reset=false){
     if(reset)manual=null;
     const off=paused();
     hold.innerHTML=glyph(off?'play':'pause');
     hold.title=off?'Reprendre le défilement':'Suspendre le défilement';
     hold.setAttribute('aria-label',hold.title);
     sync();
   }
   on(hold,'click',()=>{manual=!paused();refresh()});
   on(document,'visibilitychange',sync);
   original.hidden=true;oldStrip?.setAttribute('hidden','');
   original.classList.add('px-original');oldStrip?.classList.add('px-original');
   const size=new ResizeObserver(()=>lines.forEach(l=>l.measure()));
   lines.forEach(l=>{size.observe(l.view);size.observe(l.cycle);l.measure()});
   const eye=new IntersectionObserver(([hit])=>{inside=hit.isIntersecting;sync()});
   eye.observe(news);refresh();
   return {refresh,remove(){
     waveEye.disconnect();cancelAnimationFrame(waveFrame);answer.remove();eye.disconnect();size.disconnect();lines.forEach(l=>{clearTimeout(l.release);l.animation?.cancel()});news.remove();
     original.classList.remove('px-original');original.hidden=saved[0];
     if(oldStrip){oldStrip.classList.remove('px-original');oldStrip.hidden=saved[1]}
   }};
 }
 const bulletin=installRibbon();
 const frequencies=document.createElement('section');
 frequencies.id='frequencies';frequencies.className='section bordered';
 frequencies.setAttribute('aria-labelledby','px-audio-title');
 frequencies.innerHTML=`<div class="wrap stack-40">
  <div class="head-row">
    <div class="head"><span class="eyebrow reveal">FREQUENCIES</span><h2 class="reveal" id="px-audio-title">Ce qui se joue avant le clic.</h2></div>
    <a class="btn-ghost" href="https://www.linkedin.com/in/paul-c-977b70153/" target="_blank" rel="noopener noreferrer">Suivre sur LinkedIn ↗︎</a>
  </div>
  <article class="px-track-art reveal">
   <div class="px-sonic" aria-hidden="true"></div>
   <div class="px-sonic-note">
    <span class="code">Transmission 001</span>
    <h3>L’illusion de la maîtrise</h3>
    <p>Après une perte, pourquoi vouloir reprendre position tout de suite&nbsp;? Dans cette première transmission, je parle du besoin de reprendre le contrôle.</p>
    <small>Série audio · Nouvel épisode chaque mercredi</small>
    <a class="btn-ghost px-frq-cta" href="https://www.linkedin.com/in/paul-c-977b70153/" target="_blank" rel="noopener noreferrer">Écouter sur LinkedIn ↗︎</a>
   </div>
  </article>
 </div>`;
 $('#carnets').after(frequencies);
 // Jacket et archives : données tenues dans la section React #frequences, déplacées ici.
 const freqSrc=$('#frequences'),freqArt=frequencies.querySelector('.px-track-art');
 const freqStage=freqSrc?.querySelector('.frq-stage'),freqPast=freqSrc?.querySelector('.jackets'),freqHome=freqStage?.parentElement;
 if(freqSrc){
   const d=freqSrc.dataset,note=frequencies.querySelector('.px-sonic-note');
   if(d.num)note.querySelector('.code').textContent='Transmission '+d.num;
   if(d.title)note.querySelector('h3').textContent=d.title;
   if(d.desc)note.querySelector('p').textContent=d.desc;
   if(d.link&&/^https:\/\/www\.linkedin\.com\//.test(d.link))note.querySelector('.px-frq-cta').href=d.link;
   if(freqStage){freqArt.append(freqStage);freqArt.classList.add('px-has-jacket')}
   if(freqPast)freqArt.after(freqPast);
   freqSrc.hidden=true;
 }
 const freqLink=document.createElement('a');freqLink.href='#frequencies';freqLink.textContent='Frequencies';
 navLinks.querySelector('a[href="#carnets"]').after(freqLink);
 const freqFoot=freqLink.cloneNode(true);
 $('.footer-col a[href="#carnets"]')?.after(freqFoot);
 // Une onde de points en perspective, sans lecture audio.
 function spectrum(p,t){
   const {w,h,g}=p;
   const cols=Math.floor(w/(light?3.5:2.9)),rows=light?37:56,mid=h*.505;
   const focus=still?.56:.56+.037*sin(.74*t)+.18*p.x;
   const voice=(u,s)=>Math.exp(-u*u/s);
   mist(g,w*focus,mid,w*.46,.14,.53);
   g.fillStyle='#fff';
   for(let i=0;i<cols;i++){
     const x=i/cols,u=x-focus,edge=sin(pi*x);
     const amp=h*(.018+.315*voice(u,.017)+.123*voice(u-.232,.006)+.098*voice(u+.212,.012))*(.96+.06*cos(t*1.6));
     const phi=20*x-t*1.17,theta=38*x+t*.72;
     for(let j=0;j<rows;j++){
       const v=j/(rows-1),a=v-.5;
       const cross=sin(phi+4.8*a)*.69+.34*cos(theta-3.1*a)+.14*sin(47*x-t+5*a);
       const y=mid+amp*(cross+.6*a)+h*.05*edge*sin(11*x+t*.6)+p.y*edge*h*.08;
       const size=.68+.69*v+.45*cos(phi+3*a)**4;
       g.globalAlpha=bound((.15+.66*v*v+.19*cos(theta+7*v)**6)*edge);
       g.fillRect(x*w+amp*a*.21,y,size,size);
     }
   }
   for(const [a,b,c,d] of curves){
     const x=(a+.012*t*b)%1,u=x-focus;
     const amp=.08+.84*voice(u,.07);
     const y=mid+h*amp*(b-.5)*(.5+.5*d)+sin(t+c*9)*7;
     g.globalAlpha=sin(x*pi)*(.12+.46*c)*(.53+.45*sin(t*1.3+d*17));
     g.fillRect(x*w,y,d+.38,d+.38);
   }
   g.globalAlpha=1;
 }


 // Un seul espace de projection pour les trois chapitres sur écran large.
 // Sur téléphone, chaque illustration accompagne son texte dans le flux normal.
 const [away,ethics]=all('.band'),join=$('.rejoindre'),founder=$('.fondateur'),end=$('.final');
 const chapters=[join,ethics,founder];
 const story=document.createElement('div');story.className='px-story';join.before(story);
 const frame=create('div','px-frame',story);
 chapters.forEach(el=>{el.classList.add('px-sheet');story.append(el)});
 away.classList.add('px-space');end.classList.add('px-space');
 const rail=create('div','px-rail',frame);
 const navDots=chapters.map((el,i)=>{
   const button=create('button','',rail);button.type='button';
   button.setAttribute('aria-label',['Conçu pour ceux qui observent','Principe de transparence','Le fondateur'][i]);
   on(button,'click',()=>el.scrollIntoView({block:'start',behavior:still?'instant':'smooth'}));
   return button;
 });
 const [rings,atlas]=all('.band-img'),profile=$('.rejoindre-img'),facePhoto=$('.portrait img'),slit=$('.fondateur-bg'),eclipse=$('.faq-img'),sun=$('.final-img');
 const sources=[rings,profile,atlas,slit,facePhoto,eclipse,sun];
 const originalLoads=sources.map(n=>n.loading);
 const concealed=[rings,profile,atlas,slit,facePhoto.parentElement,eclipse,sun];
 concealed.forEach(el=>el.classList.add('px-source'));
 const faqBox=create('div','px-orbit',eclipse.parentElement);
 const panels=[],visible=new Set();
 let film=0,shot=0,previousFrame=0,question=0,asked=0,level=0;
 let lastPage=-1,progressStory=0,aimStory=0;
 const mixVal=(x,y,k)=>x+(y-x)*k;
 const curves=Array.from({length:1040},(_,i)=>[rand(i+9),rand(i+1111),rand(i+501),rand(i+5812)]);
 function project(parent,paint,role){
   const c=document.createElement('canvas');c.className='px-visual';c.setAttribute('aria-hidden','true');parent.prepend(c);
   const layered=paint===chapter;
   const box=layered?create('div','px-visual px-stage',parent):c;
   const planes={};
   if(layered){
     parent.prepend(box);box.setAttribute('aria-hidden','true');
     c.className='px-ink';
     for(const [name,img,no] of [['sky',slit,2],['world',atlas,1],['beam',profile,0],['photo',facePhoto,2]]){
       if(role!=='story'&&Number(role)!==no)continue;
       const layer=create('img','px-'+name,box);
       layer.alt='';layer.src=img.currentSrc||img.src;planes[name]=layer;
     }
     box.append(c);
   }
   const p={c,box,planes,layered,paint,role,g:c.getContext('2d',{alpha:layered}),w:0,h:0,k:.5,scale:1,x:0,y:0,a:0,b:0};
   panels.push(p);
   if(role!=='story'&&role!=='sound')return;
   const region=role==='story'?story:parent.parentElement;
   on(region,'pointermove',e=>{
    if(still||e.pointerType==='touch'||small)return;
    const rect=box.getBoundingClientRect();
    p.a=bound((e.clientX-rect.left)/rect.width-.5,-.5,.5);
    p.b=bound((e.clientY-rect.top)/rect.height-.5,-.5,.5);
   });
   on(region,'pointerleave',()=>{p.a=0;p.b=0});
 }
 function imageAt(g,img,x,y,w,h,opacity=1){
   if(!img.complete||!img.naturalWidth||opacity<=.001)return;
   g.save();g.globalAlpha*=bound(opacity);g.drawImage(img,x,y,w,h);g.restore();
 }
 function mist(g,x,y,r,o,flat=1){
   if(r<.1||o<.001)return;
   g.save();g.translate(x,y);g.scale(1,flat);
   const grad=g.createRadialGradient(0,0,0,0,0,r);
   grad.addColorStop(0,'rgba(255,255,255,'+o+')');grad.addColorStop(.125,'rgba(247,249,255,'+o*.5+')');
   grad.addColorStop(.44,'rgba(230,237,255,'+o*.12+')');grad.addColorStop(1,'rgba(226,232,255,0)');
   g.fillStyle=grad;g.fillRect(-r,-r,r*2,r*2);g.restore();
 }
 function spark(g,x,y,r,a=1){
   g.save();g.globalAlpha*=a;g.globalCompositeOperation='lighter';
   mist(g,x,y,r,.49);mist(g,x,y,r*.27,1);mist(g,x,y,r*1.72,.87,.024);
   mist(g,x,y,r*.34,.57,.055);g.restore();
 }
 function track(g,x,y,r,start,stop,opacity=.3,lineWidth=.75){
   g.save();g.globalAlpha*=bound(opacity);g.strokeStyle='#e7e8ee';g.lineWidth=lineWidth;
   g.beginPath();g.arc(x,y,r,start,stop);g.stroke();g.restore();
 }
 function fadeEdge(g,w,h,axis,from,to,amount=1){
   const a=axis==='x'?g.createLinearGradient(w*from,0,w*to,0):g.createLinearGradient(0,h*from,0,h*to);
   a.addColorStop(0,'rgba(5,5,5,'+amount+')');a.addColorStop(1,'rgba(5,5,5,0)');
   g.fillStyle=a;g.fillRect(0,0,w,h);
 }
 function specks(g,x,y,r,begin,arc,t,intensity=1){
   g.save();g.fillStyle='white';const alpha=g.globalAlpha*intensity;
   for(let i=0;i<curves.length;i+=light?3:1){
     const [a,b,c,d]=curves[i],life=(t*(.045+.085*d)+b)%1;
     const ang=begin+(a+.019*sin(life*5+c*3))*arc;
     const radial=r*(1+life*life*(.034+.31*c*c));
     const s=.45+.98*d;
     g.globalAlpha=alpha*(.22+.61*d)*sin(pi*life)*(1-life*.78);
     g.fillRect(x+radial*cos(ang),y+radial*sin(ang),s,s);
   }
   g.restore();
 }
 function dust(g,w,h,t,brilliance){
   g.save();g.fillStyle='#fff';const a=g.globalAlpha*brilliance;
   for(let i=0;i<290;i++){
     const [u,v,b,z]=curves[i];
     const x=w*((u+t*.002*z)%1),y=h*(v+.025*sin(t*.17+z*turn));
     g.globalAlpha=a*(.09+.39*z)*(.59+.41*sin(4*b+t*1.3));
     g.fillRect(x,y,b*1.4+.42,b*1.4+.42);
   }g.restore();
 }
 function studio(p,f,drawArt){
   const {w,h,g}=p;
   g.save();g.translate(f.x,f.y);g.scale(f.u,f.u);drawArt(g);g.restore();
   if(small){fadeEdge(g,w,h,'y',1,.79);fadeEdge(g,w,h,'y',0,.12)}
   else fadeEdge(g,w,h,'x',.27,.64);
 }
 // Les anneaux convergent sur le même point de fuite que la photographie.
 function ringsArt(p,t){
   const {w,h}=p,k=still?.5:p.k,u=Math.max(w/550,h/310)*(1.02+.125*k);
   const ox=w-(small?502:544)*u,oy=h*.51-(165+21*(k-.5))*u;
   studio(p,{u,x:ox,y:oy},g=>{
    imageAt(g,rings,0,0,550,310);
    const x=565,y=165,r=167;
    for(let i=0;i<6;i++){
      const radius=[70,111,135,167,210,257][i];
      const spin=pi+(t*.135+k*2.9)*(i%2?1:-1)+i*1.7;
      track(g,x,y,radius,spin,spin+1.6,.19,.3);
      if(i%2)spark(g,x+cos(spin)*radius,y+sin(spin)*radius,6,.88);
    }
    const a=3.35+1.02*k+.16*sin(.54*t);
    spark(g,x+cos(a)*r,y+sin(a)*r,24,.92);
    spark(g,491,165,14,.9);
    specks(g,x,y,r,2.1,2.23,t,.65);
    g.save();g.fillStyle='#fff';
    for(let i=0;i<350;i++){
     const [v,z,b]=curves[i],path=(v+t*.092+k*.25)%1,spread=1-path;
     g.globalAlpha=sin(pi*path)*z*.66;
     g.fillRect(490-272*spread,165+(b-.5)*spread*100,.32+1.02*path,.41);
    }g.restore();
   });
 }
 function sunrise(p,t){
   const {w,h}=p,k=still?.5:p.k,u=Math.max(w/550,h/310)*(1.11-.08*k);
   const ox=w-(small?530:532)*u,oy=h*.5-(small?141:156)*u+(k-.5)*h*.19;
   studio(p,{u,x:ox,y:oy},g=>{
     imageAt(g,sun,0,0,550,310);
     const x=604,y=383,r=312;
     const a=3.61+.82*k+.075*sin(t*.34);
     specks(g,x,y,r,3.38,1.17,t,1.15);
     track(g,x,y,r,a-.27,a+.2,.56,.45);
     spark(g,x+r*cos(a),y+r*sin(a),43,.95);
     for(let i=0;i<3;i++){
       const q=3.1+(t*(.059+i*.018)+k+1.21*i)%1.65;
       const s=r+27+i*24;
       track(g,x,y,s,q-.41,q,.14,.34);
       spark(g,x+s*cos(q),y+s*sin(q),4,.72);
     }
   });
 }
 function lunar(p,t){
   const {w,h,g}=p,k=still?.5:p.k,x=w*.5,y=h*.5;
   const r=w*(.289+.016*sin(t*.57)+.036*(k-.5));
   const a=-1.05+question*turn/5+.58*(k-.5)+.22*sin(t*.39);
   g.save();g.translate(x,y);g.rotate(a+1.05);
   const z=r/98;
   imageAt(g,eclipse,-219*z,-270*z,440*z,550*z);
   g.restore();
   specks(g,x,y,r,a-1.6,3.2,t,1.1);
   track(g,x,y,r*1.004,a-1.31,a+.83,.56,.85);
   track(g,x,y,r*1.36,-1.06,turn-1.15,.18);
   for(let i=0;i<5;i++){
    const q=-1.05+i*turn/5+.58*(k-.5)+.22*sin(t*.39);
    const c=1-Math.abs(i-question),strength=bound(c);
    const sx=x+r*1.36*cos(q),sy=y+r*1.36*sin(q);
    track(g,sx,sy,2+1.6*strength,0,turn,.56+.42*strength,1);
    if(strength>.01)mist(g,sx,sy,r*.17,.65*strength);
   }
   spark(g,x+r*cos(a),y+r*sin(a),r*(.39+level*.55));
   if(level>.02)track(g,x,y,r*(1+.41*(1-level)),0,turn,.51*level);
   fadeEdge(g,w,h,'y',0,.125);fadeEdge(g,w,h,'y',1,.87);
   fadeEdge(g,w,h,'x',0,.084);fadeEdge(g,w,h,'x',1,.916);
 }
 // Les photos restent dans le DOM à la résolution de l’écran. Seuls les tracés passent par le canvas.
 function place(p,name,x,y,width,opacity,mirror=false){
   const el=p.planes[name];if(!el)return;
   const alpha=opacity<.001?0:Math.round(opacity*1000)/1000;
   el.style.opacity=alpha;
   if(!alpha)return;
   if(!el.dataset.base||el.dataset.container!==String(p.w)+'/'+p.h){
     const base=Math.round(width);
     el.style.width=base+'px';el.dataset.base=base;el.dataset.container=String(p.w)+'/'+p.h;
   }
   const scale=width/Number(el.dataset.base);
   el.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+(mirror?-scale:scale)+','+scale+')';
 }
 function chapter(p,t){
   const {w,h,g,x,y}=p,k=still?.5:p.k;
   const page=p.role==='story'?progressStory:Number(p.role);
   const one=1-smooth((page-.18)/.59),three=smooth((page-1.23)/.59),two=bound(1-one-three);
   const drift=p.role==='story'?page:(k-.5)*.8+page;
   const air=Math.min(h,w*(small?1.32:.58));
   const u=air/550*(small?1.12:1.28)*(1+.065*one*(1-one));
   const px=w*(small?.5:.733)-x*19,py=h*(small?.44:.42)-y*12;
   const bx=px-220*u,by=py-266*u-drift*.102*air;
   const az=Math.max(h/310,w/550)*(1.105+.052*(drift-1));
   const ox=small?w-505*az:-.012*w+x*17,oy=h*.5-155*az+(1-drift)*air*.055+y*12;
   const angle=3.63+.55*(drift-.64)+.097*sin(t*.4);
   const ax=ox+(small?1:-1)*az*(598+260*cos(angle)-(small?0:550)),ay=oy+az*(295+260*sin(angle));
   const pcx=w*(small?.5:.73)-x*12;
   const portraitW=Math.min(w*(small?.78:.357),h*.665,695);
   const ph=portraitW*1.25,pl=pcx-portraitW*.5,pt=(h-ph)*.49;
   const bw=Math.max(1.7778*h,w)*1.012;
   place(p,'sky',w-bw+x*14,(h-bw*.5625)/2,bw,three*.92);
   place(p,'world',small?ox:ox+550*az,oy,550*az,two,!small);
   place(p,'beam',bx,by,u*440,one);
   place(p,'photo',pl,pt,portraitW,three);
   if(one>.001){
     g.save();g.globalAlpha=one;
     // Graduation de l’orbite autour du profil.
     g.save();g.translate(px,py);g.rotate(-.43);
     g.strokeStyle='#ffffff63';g.lineWidth=.75;g.beginPath();
     for(let i=0;i<45;i++){
       const q=.25+i*.06,r=i%5?2.4:5;
       g.moveTo(air*.386*cos(q),air*.089*sin(q));
       g.lineTo((air*.386+r)*cos(q),(air*.089+r)*sin(q));
     }
     g.stroke();g.restore();
     const mx=bx+222*u,my=by+264*u;
     g.save();g.translate(mx,my);
     g.rotate(-.43);
     g.beginPath();g.ellipse(0,0,air*.386,air*.089,0,.03,3.126);g.strokeStyle='rgba(236,238,245,.26)';g.lineWidth=.68;g.stroke();
     const q=(t*.226+drift*2)%pi;
     spark(g,air*.386*cos(q),air*.089*sin(q),11,sin(q));
     g.restore();
     g.fillStyle='#fff';
     for(let i=0;i<curves.length;i+=light?3:1){
       const [a,b,c,d]=curves[i],v=(b+t*(.112+.123*c)+drift*.42)%1;
       const s=1.5*d+.4,side=2*a-1;
       const fx=mx+air*(.088*side**3+.035*sin(t*.38+c*8)*v);
       const fy=my-v*air*.68;
       g.globalAlpha=one*(.25+.68*c)*sin(pi*v);
       g.fillRect(fx,fy,s,s*1.24);
     }
     g.globalAlpha=one;
     spark(g,mx,my,air*(.064+.019*sin(t*1.8)));
     g.restore();
   }
   if(two>.001){
     g.save();g.globalAlpha=two;
     g.translate(ox,oy);g.scale(az,az);
     if(!small){g.translate(550,0);g.scale(-1,1)}
     // Traits orbitaux et poussière sur la ligne de lumière.
     track(g,598,295,263,3.3,4.51,.19,.22);
     track(g,598,295,280,3.4,4.51,.24,.21);
     g.save();g.strokeStyle='#ffffff88';g.lineWidth=.25;g.beginPath();
     for(let i=0;i<120;i++){
       const a=3.36+i*.0094,r=i%10===0?4.7:1.35;
       g.moveTo(598+280*cos(a),295+280*sin(a));
       g.lineTo(598+(280+r)*cos(a),295+(280+r)*sin(a));
     }
     g.stroke();g.restore();
     track(g,598,295,260,angle-.41,angle+.33,.52,.33);
     specks(g,598,295,260,3.39,1.22,t,.76);
     spark(g,598+260*cos(angle),295+260*sin(angle),34);
     for(let i=0;i<4;i++){
       const q=(t*.042+.241*i+.16*drift)%1;
       g.save();g.translate(447,183);g.rotate(-.55);
       g.strokeStyle='rgba(236,242,255,.21)';g.lineWidth=.26;
       g.beginPath();g.ellipse(0,0,176+i*27,45+i*16,0,3.25,5.86);g.stroke();
       spark(g,cos(pi*(1+q))*(176+i*27),sin(pi*(1+q))*(45+i*16),6,.95*sin(q*pi));
       g.restore();
     }g.restore();
   }
   if(three>.001){
     g.save();g.globalAlpha=three;
     const reveal=p.role==='story'?smooth((page-1.23)/.622):still?1:smooth((p.k-.04)/.28);
     const scan=pt+ph*reveal;
     g.save();g.beginPath();g.rect(pl,pt,portraitW,ph*reveal);g.clip();
     p.planes.photo.style.clipPath=reveal>=.999?'none':'inset(0 0 '+(100-100*reveal)+'% 0)';
     const sweep=(t*.056+.21*drift)%1;
     const beam=g.createLinearGradient(pl+portraitW*(sweep*2-.95),pt,pl+portraitW*(sweep*2+.05),pt+ph*.19);
     beam.addColorStop(0,'#ffffff00');beam.addColorStop(.52,'#ffffff15');beam.addColorStop(1,'#ffffff00');
     g.fillStyle=beam;g.fillRect(pl,pt,portraitW,ph);
     g.restore();
     // Les quatre repères encadrent la photo sans retoucher le visage.
     g.strokeStyle='#ababab';g.lineWidth=.85;
     const corner=Math.min(24,portraitW*.047);
     for(const i of [0,1])for(const j of [0,1]){
       const a=pl+i*portraitW,b=pt+j*ph;
       g.beginPath();g.moveTo(a+(i?-1:1)*corner,b);g.lineTo(a,b);g.lineTo(a,b+(j?-1:1)*corner);g.stroke();
     }
     if(reveal<1){
       mist(g,pcx,scan,portraitW*.58,.64,.029);
       spark(g,pl+portraitW*reveal,scan,air*.08);
     }
     g.fillStyle='#eee';
     for(let i=0;i<440;i++){
       const [a,b,c,d]=curves[i],v=(a+t*(.024+.06*c))%1;
       const side=i%2===0?1:-1;
       const fx=pcx+side*portraitW*(.426+.31*b*b+.021*sin(t+c*9));
       g.globalAlpha=three*(.07+.46*c)*sin(pi*v);
       g.fillRect(fx,pt+ph*v,.44+d,.44+d);
     }
     g.restore();
   }
   const blend=4*two*(one+three);
   if(blend>.005){
     const x1=one>0?px:ax,y1=one>0?by+u*264:ay;
     const x2=one>0?ax:pcx+portraitW*.44,y2=one>0?ay:pt+ph*.73;
     const s=one>0?two:three;
     g.save();g.fillStyle='white';
     for(let i=0;i<curves.length;i+=light?2:1){
       const [a,b,c,d]=curves[i],q=bound(s+(a-.5)*.86);
       const offset=.143*(c-.5)*air;
       const px=mixVal(x1,x2,q)+air*.16*sin(q*pi)+offset*sin(4*q+t+7*d);
       const py=mixVal(y1,y2,q)-air*.19*sin(q*pi)+offset*cos(5*q+7*d+t);
       g.globalAlpha=blend*(.1+d*.59)*sin(pi*q);
       g.fillRect(px,py,.55+b,.55+b);
     }
     g.restore();
     spark(g,mixVal(x1,x2,s)+air*.16*sin(s*pi),mixVal(y1,y2,s)-air*.19*sin(s*pi),air*.072,blend);
   }
   if(small&&!still){
     const edge=smooth((k-.01)/.36),strength=sin(edge*pi);
     if(strength>.002){
       const sy=h*(.92-.81*edge);
       mist(g,w*.5,sy,w*.54,.36*strength,.035);
       g.save();g.fillStyle='white';
       for(let i=0;i<320;i++){
         const [u,v,b,d]=curves[i],sy0=sy+h*(b-.5)*.24*strength;
         g.globalAlpha=strength*sin(pi*u)*v*.89;
         g.fillRect(w*(.08+.84*u),sy0,.5+d,.5+d);
       }
       g.restore();
     }
   }
   if(small){fadeEdge(g,w,h,'y',1,.84);fadeEdge(g,w,h,'y',0,.106)}
 }
 project($('.px-sonic'),spectrum,'sound');
 project(frame,chapter,'story');chapters.forEach((s,i)=>project(s,chapter,String(i)));
 project(away,ringsArt,'rings');project(faqBox,lunar,'eclipse');project(end,sunrise,'sun');
 function fitPanel(p){
   const w=p.c.clientWidth,h=p.c.clientHeight;
   const dpr=window.devicePixelRatio||1;
   if(!w||!h||p.w===w&&p.h===h&&p.dpr===dpr)return;
   p.dpr=dpr;
   p.w=w;p.h=h;
   p.scale=p.layered||p.role==='sound'?Math.min(dpr,small?2.75:2,Math.max(1,Math.sqrt(4200000/(w*h)))):Math.min(dpr,small?1.7:1.45,1900/w);
   p.c.width=Math.round(w*p.scale);p.c.height=Math.round(h*p.scale);
   p.g.setTransform(p.scale,0,0,p.scale,0,0);
 }
 const linesOfStory=chapters.map(el=>el.querySelector('.wrap'));
 function followPage(){
   const vh=innerHeight;
   const boxes=linesOfStory.map(el=>el.getBoundingClientRect());
   linesOfStory.forEach((el,i)=>{
     const b=boxes[i],dir=i===1?1:-1;
     const enter=still?1:smooth((vh-b.top)/Math.min(vh*.31,b.height*.8+86));
     const leave=still?1:smooth((b.bottom-nav.offsetHeight)/Math.min(vh*.27,b.height*.65+84));
     const strength=Math.min(enter,leave);
     el.style.opacity=strength;
     el.style.transform=strength>.999?'none':'translate3d('+(dir*(1-strength)*(small?23:72))+'px,0,0)';
   });

   if(!small){
     const pos=nav.offsetHeight+frame.offsetHeight*.5;
     const centers=chapters.map(el=>{const b=el.getBoundingClientRect();return b.top+.5*b.height});
     const f=pos<centers[1]?0:1;
     let next=f+bound((pos-centers[f])/Math.max(1,centers[f+1]-centers[f]));
     if(still)next=Math.round(next);
     if(still||Math.abs(aimStory-next)>1.1)progressStory=next;
     aimStory=next;
     const point=Math.round(next);
     if(still)progressStory=point;
     if(lastPage!==point){
       lastPage=point;
       navDots.forEach((btn,i)=>btn.setAttribute('aria-current',String(i===point)));
     }
   }
   visible.forEach(p=>{
     const b=p.c.getBoundingClientRect();
     p.k=bound((innerHeight-b.top)/(innerHeight+b.height));
   });
   kick();
 }
 function tick(now){
   film=0;if(!root.isConnected||document.hidden||!visible.size)return;
   if(!still&&previousFrame&&now-previousFrame<1000/(light?30:48)-1){kick();return}
   const dt=previousFrame?Math.min(.11,(now-previousFrame)/1000):.017;
   previousFrame=now;
   if(!still)shot+=dt;
   const damp=still?1:1-Math.exp(-dt*13);
   progressStory+=(aimStory-progressStory)*damp;
   question+=(asked-question)*(still?1:1-Math.exp(-dt*4.8));
   level=still?0:Math.max(0,level-dt*.77);
   for(const p of visible){
     const {g,w,h}=p;if(!w||!h||p.c.hidden)continue;
     p.x+=(p.a-p.x)*damp;p.y+=(p.b-p.y)*damp;
     if(p.layered)g.clearRect(0,0,w,h);
     else{g.fillStyle='#050505';g.fillRect(0,0,w,h)}
     g.save();p.paint(p,shot);g.restore();
     if(!still&&p.role!=='eclipse')dust(g,w,h,shot,.49);
   }
   if(!still)kick();
 }
 function kick(){
   if(!film&&visible.size&&!document.hidden)film=requestAnimationFrame(tick);
 }
 const watcher=new IntersectionObserver(entries=>{
   for(const e of entries){
     const p=panels.find(p=>p.c===e.target);
     if(e.isIntersecting){
       fitPanel(p);visible.add(p);
       if(p.role==='story')progressStory=aimStory;
     }else visible.delete(p);
   }
   followPage();
 },{rootMargin:'64px'});
 const sizing=new ResizeObserver(entries=>{
   for(const e of entries)fitPanel(panels.find(p=>p.c===e.target));
   followPage();
 });
 for(const p of panels){watcher.observe(p.c);sizing.observe(p.c)}
 for(const img of sources){on(img,'load',kick);img.loading='eager'}
 on(document,'visibilitychange',kick);
 all('.faq-item').forEach((el,i)=>{
   on(el,'toggle',()=>{if(el.open){asked=i;level=1;kick()}});
   on(el.querySelector('summary'),'click',()=>{asked=i;level=1;kick()});
 });
 function releasePanels(){
   cancelAnimationFrame(film);watcher.disconnect();sizing.disconnect();
   panels.forEach(p=>p.box.remove());faqBox.remove();
   for(const el of linesOfStory){el.style.removeProperty('opacity');el.style.removeProperty('transform')}
   if(freqStage&&freqHome)freqHome.prepend(freqStage);if(freqPast&&freqSrc)freqSrc.querySelector('.wrap').append(freqPast);if(freqSrc)freqSrc.hidden=false;
 frequencies.remove();freqFoot.remove();freqLink.remove();
   chapters.forEach(el=>{el.classList.remove('px-sheet');story.before(el)});story.remove();
   away.classList.remove('px-space');end.classList.remove('px-space');
   sources.forEach((el,i)=>el.loading=originalLoads[i]);
   concealed.forEach(el=>el.classList.remove('px-source'));
 }
 const layers=all('.footer-art');

 const links=all('.nav-links a[href^="#"]').map(a=>[a,$(a.hash)]).filter(x=>x[1]);
 function updateScroll(){
  scrollFrame=0;
  const h=innerHeight, range=document.documentElement.scrollHeight-h;
  const active=links.find(([,s])=>{const r=s.getBoundingClientRect();return r.top<=h*.44&&r.bottom>h*.44});
  links.forEach(([a])=>{if(a===active?.[0])a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
  nav?.style.setProperty('--read',bound(scrollY/Math.max(1,range),0,1));
  depth=still?0:bound(-hero.getBoundingClientRect().top*.115,0,86);
  field.style.translate=face.style.translate='0 '+depth+'px';
  followPage();
  for(const el of layers){
   const rect=el.parentElement.getBoundingClientRect();
   if(!still && (rect.top>h||rect.bottom<0))continue;
   const percent=bound((h-rect.bottom-rect.top)/(h+rect.height),-1,1);
   el.style.translate=still?'none':'0 '+(percent*4.5)+'%';
   el.style.scale=still?'none':'1.1';
  }
 }
 on(window,'scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(updateScroll)},{passive:true});
 const sizeObserver=new ResizeObserver(()=>{measure();updateScroll()});sizeObserver.observe(face);
 const visibility=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;playback()});visibility.observe(field);
 measure();motion(still);
 for(const a of all('a[href^="#"]')){
  on(a,'click',e=>{
   const target=$(a.hash);if(!target||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented)return;
   e.preventDefault();
   if(location.hash!==a.hash)history.pushState(history.state,'',a.hash);
   target.scrollIntoView({behavior:still?'instant':'smooth',block:'start'});
   if(!target.hasAttribute('tabindex'))target.tabIndex=-1;
   target.focus({preventScroll:true});
  });
 }
 for(const item of all('.card,.px-news .board-card')){
  on(item,'pointermove',e=>{
   if(still||e.pointerType==='touch')return;
   const r=item.getBoundingClientRect();
   item.style.setProperty('--x',e.clientX-r.left+'px');item.style.setProperty('--y',e.clientY-r.top+'px');
  });
 }
 const rise=[{opacity:0,transform:'translateY(25px)'},{opacity:1,transform:'translateY(0)'}];
 const unveil=[{opacity:.08,clipPath:'inset(0 0 98% 0)',transform:'translateY(18px)'},{opacity:1,clipPath:'inset(0 0 -8% 0)',transform:'none'}];

 animate(face,[{opacity:.12,filter:'brightness(.52)'},{opacity:1,filter:'brightness(1)'}],1450);
 animate(field,[{opacity:0},{opacity:1}],1600,230);
 all('.hero-copy > .in').forEach((el,i)=>animate(el,el.matches('h1')?unveil:rise,900,60+i*94));
 const enter=new IntersectionObserver((entries,observer)=>{
  const groups=new Map();
  entries.forEach(({target:el,isIntersecting})=>{
   if(!isIntersecting)return;observer.unobserve(el);
   const group=el.parentElement,i=groups.get(group)||0;groups.set(group,i+1);
   el.classList.add('px-seen');
   const mask=el.matches('.band-quote,h2,.portrait,figure');
   animate(el,mask?unveil:rise,mask?1000:760,Math.min(5,i)*88);
  });
 },{rootMargin:'0px 0px -3% 0px'});
 all('.reveal,.list-item,.faq-item,.footer-col,.px-label > *').forEach(el=>{if(!el.closest('.px-story'))enter.observe(el)});
 for(const item of all('details.faq-item')){
  const summary=item.querySelector('summary'),answer=item.querySelector('p');
  let current=null,opening=false;
  on(summary,'click',e=>{
   if(still||!item.animate)return;
   e.preventDefault();
   const from=item.offsetHeight;
   const go=current?!opening:!item.open;
   current?.cancel();opening=go;
   item.open=true;
   const cs=getComputedStyle(item);
   const target=go?item.offsetHeight:summary.offsetHeight+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom)+parseFloat(cs.borderTopWidth)+parseFloat(cs.borderBottomWidth);
   const a=item.animate([{height:from+'px'},{height:target+'px'}],{duration:go?420:300,easing:'cubic-bezier(.22,.77,.24,1)'});
   current=a;animations.add(a);
   a.onfinish=a.oncancel=()=>{animations.delete(a);if(current===a){item.open=go;current=null}};
   if(go)animate(answer,[{opacity:0,translate:'0 6px'},{opacity:1,translate:'none'}],390,25);
  });
 }
 const figures=all('.carnets figure');
 const gallery=create('dialog','px-gallery',root);
 gallery.setAttribute('aria-label','Carnets de l’Observatoire');
 gallery.innerHTML='<button class="px-close" aria-label="Fermer">×</button><img alt=""><footer><button aria-label="Carnet précédent">‹</button><span class="code" aria-live="polite"></span><button aria-label="Carnet suivant">›</button></footer>';
 const [close,prev,next]=gallery.querySelectorAll('button'),art=gallery.querySelector('img');
 let current=0,touch;
 function show(index,direction=0){
  current=(index+figures.length)%figures.length;
  const figure=figures[current],img=figure.querySelector('img');
  art.src=img.src;art.alt=img.alt;art.width=img.naturalWidth||800;
  gallery.querySelector('span').textContent=figure.querySelector('figcaption').textContent;
  if(!gallery.open) gallery.showModal();
  animate(art,[{opacity:.15,transform:'translateX('+direction*38+'px) scale(.96)'},{opacity:1,transform:'none'}],470);
 }
 if(gallery.showModal) figures.forEach((f,i)=>{
  f.setAttribute('role','button');f.tabIndex=0;
  f.setAttribute('aria-label','Agrandir le carnet '+f.querySelector('figcaption').textContent);
  on(f,'click',()=>show(i));on(f,'keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();show(i)}});
 });
 on(close,'click',()=>gallery.close());on(prev,'click',()=>show(current-1,-1));on(next,'click',()=>show(current+1,1));
 on(gallery,'click',e=>{if(e.target===gallery)gallery.close()});
 on(gallery,'keydown',e=>{if(e.key==='ArrowRight')show(current+1,1);if(e.key==='ArrowLeft')show(current-1,-1)});
 on(art,'touchstart',e=>{touch=e.touches[0].clientX},{passive:true});
 on(art,'touchend',e=>{const diff=touch-e.changedTouches[0].clientX;if(Math.abs(diff)>44)show(current+Math.sign(diff),Math.sign(diff))},{passive:true});
 function cleanup(){
  controller.abort();imprint.remove();bulletin.remove();releasePanels();enter.disconnect();visibility.disconnect();sizeObserver.disconnect();removed.disconnect();
  cancelAnimationFrame(raf);cancelAnimationFrame(scrollFrame);for(const a of animations)a.cancel();
  [heading,actions,badge,navAction].forEach((el,i)=>el.innerHTML=previous[i]);navAction.href=oldHref;
  toggleMenu(false);navLinks.removeAttribute('id');menu.remove();
  for(const el of [field,pause,portal,style,gallery])el.remove();
  for(const layer of [face,...layers]){layer.style.removeProperty('translate');layer.style.removeProperty('scale')}
  for(const f of figures){for(const k of ['role','aria-label','tabindex']) f.removeAttribute(k)}
  root.classList.remove('px-on','px-off');
 }

 const removed=new MutationObserver(()=>{if(!root.isConnected)cleanup()});
 removed.observe(document.body,{childList:true,subtree:true});
 return cleanup;
}
window.ParadoxiMotion=mount;
if(document.currentScript?.hasAttribute("data-manual"))return;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>mount(),{once:true});
else mount();
})();
