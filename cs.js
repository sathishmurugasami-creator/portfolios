(()=>{
const D=window.PDATA||[],C=window.CS||{};
const IC={alert:'<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>','trending-down':'<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>',repeat:'<path d="m17 1 4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>','git-branch':'<path d="M6 3v12"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>','message-circle':'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>',shuffle:'<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4M2 6h1.9c1.5 0 2.9.9 3.6 2.2M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/>',target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>','file-text':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>','help-circle':'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',type:'<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>','log-out':'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',compass:'<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 1v3M12 20v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M1 12h3M20 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',table:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',check:'<path d="M20 6 9 17l-5-5"/>',arrow:'<path d="M5 12h14M13 5l7 7-7 7"/>'};
const ic=(n,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[n]||IC.bulb}</svg>`;
const st=document.createElement('style');st.textContent=`
#cs{position:fixed;inset:0;z-index:9999;background:#fff;overflow-y:auto;overscroll-behavior:contain;transform:translateY(100%);transition:transform .8s cubic-bezier(.7,0,.2,1);font-family:"Google Sans","Space Grotesk",sans-serif;color:#15171c}
#cs.on{transform:none}
#cs .cb{position:fixed;top:18px;left:24px;z-index:5;display:flex;gap:8px;align-items:center;padding:9px 16px;border-radius:99px;background:rgba(255,255,255,.85);backdrop-filter:blur(10px);border:1px solid #e8e8e6;font:500 13px "Space Grotesk";cursor:pointer}
#cs .cw{max-width:1180px;margin:0 auto;padding:110px 48px 100px}
#cs .ey{font:500 12px ui-monospace,Menlo,monospace;letter-spacing:.16em;text-transform:uppercase;color:var(--a)}
#cs h1{font-size:clamp(40px,5.2vw,74px);line-height:1.02;letter-spacing:-.04em;font-weight:500;margin:16px 0 0;max-width:20ch}
#cs .ld{font-size:20px;line-height:1.55;color:#5b5f69;max-width:62ch;margin-top:22px}
#cs .mt{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:44px;padding-top:24px;border-top:1px solid #ececea;font-size:15px;line-height:1.45}
#cs small.k{display:block;font:500 11px ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:#9a9ca4;margin-bottom:8px}
/* video */
#cs .vd{position:relative;margin-top:56px;aspect-ratio:16/9;border-radius:18px;overflow:hidden;background:#0f1013}
#cs .vd .qfr{position:absolute;inset:0;opacity:0;transform:scale(1.04);transition:opacity .9s,transform 4.6s linear}
#cs .vd .qfr.on{opacity:1;transform:scale(1)}
#cs .vd .qfr img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#cs .vd .bgi{position:absolute;inset:0;background-size:cover;background-position:center}
#cs .vd .qstg{position:absolute;left:50%;top:50%;width:760px;height:520px;transform:translate(-50%,-50%) scale(var(--hs,1.2))}
#cs .vd .qph{position:absolute;inset:9% 12%;border-radius:14px;background:linear-gradient(160deg,#1b1d22,#121317);border:1px solid rgba(255,255,255,.08);display:grid;place-items:center;color:#8b8e97;font:500 13px ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase}
#cs .vd .qph:before{content:"";position:absolute;top:0;left:0;right:0;height:34px;border-bottom:1px solid rgba(255,255,255,.06);background:radial-gradient(circle at 18px 17px,#ff5f57 4px,transparent 5px),radial-gradient(circle at 34px 17px,#febc2e 4px,transparent 5px),radial-gradient(circle at 50px 17px,#28c840 4px,transparent 5px)}
#cs .vd .cap{position:absolute;left:24px;bottom:22px;z-index:3;color:#fff;font-size:15px;font-weight:500;text-shadow:0 2px 12px rgba(0,0,0,.4)}
#cs .vd .pg{position:absolute;left:24px;right:24px;bottom:12px;z-index:3;display:flex;gap:6px}
#cs .vd .pg i{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.25);overflow:hidden;cursor:pointer}
#cs .vd .pg i b{display:block;height:100%;width:0;background:#fff}
#cs .vd .pp{position:absolute;right:18px;top:18px;z-index:3;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.9);cursor:pointer;font-size:13px}
/* tldr */
#cs .tl{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#ececea;border:1px solid #ececea;border-radius:16px;overflow:hidden;margin-top:56px}
#cs .tl>div{background:#fff;padding:26px 26px 30px}
#cs .tl p{margin:0;font-size:16.5px;line-height:1.55;color:#2b2e36}
#cs .tl>div:last-child{background:color-mix(in srgb,var(--a) 6%,#fff)}#cs .tl>div:last-child p{color:#15171c;font-weight:500}
/* sections */
#cs .sec{display:grid;grid-template-columns:230px 1fr;gap:48px;margin-top:96px}
#cs .sec>h2{margin:0;font-size:15px;font-weight:600;position:sticky;top:90px;align-self:start}
#cs .sec>h2 em{display:block;font:500 11px ui-monospace,monospace;color:var(--a);font-style:normal;letter-spacing:.14em;margin-bottom:10px}
#cs .body{font-size:19px;line-height:1.65;color:#2f323a}
#cs .lead{font-size:clamp(22px,2.2vw,30px);line-height:1.3;letter-spacing:-.02em;color:#15171c;margin:0 0 28px}
#cs .sig{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
#cs .sig>div{padding:20px;border:1px solid #ececea;border-radius:14px;font-size:15px;line-height:1.5;color:#3a3d45;transition:border-color .3s,transform .3s}
#cs .sig>div:hover{border-color:var(--a);transform:translateY(-3px)}
#cs .sig span{display:grid;place-items:center;width:38px;height:38px;border-radius:10px;background:color-mix(in srgb,var(--a) 10%,#fff);color:var(--a);margin-bottom:14px}
#cs .ins{display:grid;gap:12px}
#cs .ins>div{display:grid;grid-template-columns:44px 1fr;gap:16px;padding:22px 24px;border-radius:14px;background:#f7f7f5}
#cs .ins>div>span{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#fff;color:var(--a);border:1px solid #ececea}
#cs .ins b{display:block;font-size:18px;font-weight:600;letter-spacing:-.01em;margin-bottom:4px}
#cs .ins p{margin:0;font-size:16px;line-height:1.55;color:#5b5f69}
#cs .dec{margin-top:96px}
#cs .dec>h2{font-size:clamp(28px,3vw,40px);letter-spacing:-.03em;font-weight:500;margin:0 0 8px}
#cs .dec>.k2{font:500 11px ui-monospace,monospace;color:var(--a);letter-spacing:.14em}
#cs .dc{display:grid;grid-template-columns:1fr 1.25fr;gap:56px;align-items:center;padding:56px 0;border-bottom:1px solid #ececea}
#cs .dc:nth-child(even) .sh{order:-1}
#cs .dc .n{font:500 12px ui-monospace,monospace;color:var(--a);letter-spacing:.14em}
#cs .dc h3{font-size:28px;line-height:1.15;letter-spacing:-.03em;font-weight:600;margin:10px 0 14px}
#cs .dc p{font-size:17px;line-height:1.6;color:#3a3d45;margin:0}
#cs .dc .tr{margin-top:18px;display:flex;gap:10px;padding:14px 16px;border-radius:12px;background:#fbf7f2;font-size:14.5px;line-height:1.5;color:#6b5a48}
#cs .dc .tr b{font-weight:600;color:#3d2f22;white-space:nowrap}
#cs .sh{position:relative;aspect-ratio:16/10;border-radius:14px;overflow:hidden;background:#f4f4f2;border:1px solid #ececea}
#cs .sh img{width:100%;height:100%;object-fit:cover;display:block}
#cs .sh .qph{position:absolute;inset:0;display:grid;place-items:center;text-align:center;color:#9a9ca4;font:500 12px ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;background:repeating-linear-gradient(135deg,#f6f6f4 0 14px,#f1f1ee 14px 28px)}
/* results */
#cs .res{margin-top:110px;padding:56px;border-radius:24px;background:#0f1013;color:#f3f2ee;position:relative;overflow:hidden}
#cs .res:before{content:"";position:absolute;width:600px;height:600px;right:-200px;top:-260px;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--a) 45%,transparent),transparent)}
#cs .res .k2{font:500 11px ui-monospace,monospace;letter-spacing:.16em;color:var(--a);text-transform:uppercase;position:relative}
#cs .res h2{position:relative;font-size:clamp(26px,2.6vw,36px);letter-spacing:-.03em;font-weight:500;margin:12px 0 30px;max-width:30ch}
#cs .qrs{position:relative;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-top:34px}
#cs .qrs div{padding:22px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08)}
#cs .qrs b{display:block;font-size:40px;font-weight:600;letter-spacing:-.04em;line-height:1}
#cs .qrs span{display:block;margin-top:8px;color:#a6a8b0;font-size:14.5px}
#cs .rv2{position:relative}
#cs .dots{display:grid;grid-template-columns:repeat(25,1fr);gap:8px;max-width:760px}
#cs .dots i{aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.12);transition:background .5s,transform .5s}
#cs .dots i.c{background:var(--a);transform:scale(1.08)}
#cs .tog{display:inline-flex;gap:4px;padding:4px;border-radius:99px;background:rgba(255,255,255,.07);margin-bottom:22px}
#cs .tog button{border:0;border-radius:99px;padding:8px 16px;background:none;color:#a6a8b0;font:500 13px "Space Grotesk";cursor:pointer}
#cs .tog button.on{background:#fff;color:#15171c}
#cs .big2{font-size:clamp(56px,7vw,100px);font-weight:600;letter-spacing:-.05em;line-height:1;color:var(--a)}
#cs .stp{display:flex;align-items:center;gap:0;flex-wrap:wrap}
#cs .stp div{padding:14px 18px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);opacity:.25;transition:opacity .5s,background .5s}
#cs .stp div.on{opacity:1;background:color-mix(in srgb,var(--a) 30%,transparent)}
#cs .stp i{width:34px;height:1px;background:rgba(255,255,255,.2)}
#cs .rng{position:relative;height:56px;max-width:760px;margin-top:10px}
#cs .rng .ax{position:absolute;left:0;right:0;top:26px;height:4px;border-radius:2px;background:rgba(255,255,255,.1)}
#cs .rng .bd{position:absolute;top:22px;height:12px;border-radius:6px;background:var(--a);transition:width 1.4s cubic-bezier(.16,1,.3,1)}
#cs .rng span{position:absolute;top:44px;font:500 12px ui-monospace,monospace;color:#a6a8b0;transform:translateX(-50%)}
#cs .rnote{position:relative;margin-top:20px;font:500 12px ui-monospace,monospace;color:#6e7079;letter-spacing:.06em}
#cs .nx{display:block;margin-top:96px;padding:48px 0 10px;border-top:1px solid #ececea;cursor:pointer}
#cs .nx small{font:500 11px ui-monospace,monospace;letter-spacing:.16em;color:#9a9ca4;text-transform:uppercase}
#cs .nx div{font-size:clamp(30px,4vw,54px);letter-spacing:-.03em;margin-top:10px;transition:color .3s}#cs .nx:hover div{color:var(--a)}
#cs .rf{margin-top:56px;display:flex;gap:16px;padding:24px 26px;border-radius:16px;border:1px dashed #dcdcd8;font-size:17px;line-height:1.55;color:#3a3d45}
#cs .rf span{color:var(--a);flex:none}
#cs .rv{opacity:0;transform:translateY(34px);transition:opacity .9s,transform 1s cubic-bezier(.16,1,.3,1)}#cs .rv.in{opacity:1;transform:none}

#cs .vd .qfr img{object-fit:contain;background:#f4f4f2}
#cs .vd .qfr img.pan{object-fit:cover;object-position:50% 0;animation:csPan 16s ease-in-out infinite alternate}
@keyframes csPan{0%,10%{object-position:50% 0}100%{object-position:50% 100%}}
#cs .sh img{object-fit:contain;background:#f7f7f5}
#cs .sh.tall{aspect-ratio:4/5}
#cs .sh.tall img{object-fit:cover;object-position:50% 0;transition:object-position 6s cubic-bezier(.45,0,.2,1)}
#cs .sh.tall:hover img{object-position:50% 100%}
#cs .sh.tall:after{content:"Hover to scroll";position:absolute;right:12px;bottom:12px;font:500 11px ui-monospace,monospace;letter-spacing:.08em;padding:6px 10px;border-radius:99px;background:rgba(21,23,28,.8);color:#fff;transition:opacity .3s}
#cs .sh.tall:hover:after{opacity:0}
#cs .sh{cursor:zoom-in}
#cs .dc.solo{grid-template-columns:1fr;max-width:760px}
#csLb{position:fixed;inset:0;z-index:10001;background:rgba(10,11,13,.88);display:none;overflow:auto;padding:40px;cursor:zoom-out}
#csLb.on{display:block}#csLb img{display:block;max-width:100%;margin:0 auto;border-radius:10px}
#cs .vd .qfr:has(>img){background:linear-gradient(160deg,#eef0f3,#e3e6eb)}
#cs .vd .qfr>img,#cs .vd .qfr>img.pan{position:absolute;inset:56px 56px 0 56px;width:calc(100% - 112px);height:calc(100% - 56px);object-fit:cover;object-position:50% 0;animation:none;border-radius:12px 12px 0 0;box-shadow:0 30px 60px -30px rgba(20,22,30,.35),0 0 0 1px rgba(20,22,30,.06);background:#fff}
#cs .vd .cap{background:rgba(21,23,28,.75);padding:6px 12px;border-radius:99px;font-size:13px;text-shadow:none;bottom:24px}
#cs .oldb{position:absolute;left:12px;top:12px;z-index:2;padding:5px 11px;border-radius:99px;background:#15171c;color:#fff;font:600 11px ui-monospace,monospace;letter-spacing:.06em}
#cs .wf{position:absolute;inset:0;overflow:hidden;background:#fff}
#cs .vd .qfr .wf{inset:56px 56px 0 56px;border-radius:12px 12px 0 0;box-shadow:0 30px 60px -30px rgba(20,22,30,.35),0 0 0 1px rgba(20,22,30,.06)}
#cs .vd .qfr:has(.wf){background:linear-gradient(160deg,#eef0f3,#e3e6eb)}
#cs .wfi{position:absolute;left:0;top:0;width:1440px;height:9000px;transform-origin:0 0;transform:scale(var(--ws,.5)) translateY(0);animation:wfS 30s cubic-bezier(.45,0,.55,1) infinite}
#cs .wfi iframe{width:1440px;height:9000px;border:0;display:block;pointer-events:none}
@keyframes wfS{0%,6%{transform:scale(var(--ws,.5)) translateY(0)}94%,100%{transform:scale(var(--ws,.5)) translateY(var(--wy,-7000px))}}
#cs .wf .wfimg{position:absolute;left:0;top:0;width:100%;height:auto;animation:wfImg 30s cubic-bezier(.45,0,.55,1) infinite}
@keyframes wfImg{0%,6%{transform:translateY(0)}94%,100%{transform:translateY(calc(-100% + var(--wh,500px)))}}
#cs .wfl{display:grid;place-items:center;text-align:center;background:linear-gradient(160deg,#f6f8fb,#eef1f6)}#cs .wfl small{display:block;font:500 11px ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:#9a9ca4}#cs .wfl b{display:block;font-size:26px;letter-spacing:-.02em;margin:8px 0 18px}#cs .wfl a{display:inline-block;padding:11px 20px;border-radius:99px;background:#1f6fff;color:#fff;text-decoration:none;font-weight:500}
#cs .vd .qfr>img[src*="/rm-"]{inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%;border-radius:0;box-shadow:none}
#cs .sh img[src*="/rm-"]{object-fit:cover}
#cs .prs{position:absolute;inset:0;overflow:hidden;background:#efeff0}
#cs .prc{position:absolute;left:50%;top:50%;width:76%;aspect-ratio:2880/1700;max-height:84%;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 30px 60px -30px rgba(20,22,30,.35),0 0 0 1px rgba(20,22,30,.05);opacity:0;animation:prS 6s cubic-bezier(.4,0,.2,1) infinite}
#cs .prc:nth-child(2){animation-delay:3s}
#cs .prc:only-child{opacity:1;animation:prZ1 6s ease-out forwards}
#cs .prc i{position:absolute;inset:0;background:center top/cover no-repeat}
@keyframes prS{0%{opacity:0;transform:translate(-50%,-48%) scale(.94)}9%{opacity:1;transform:translate(-50%,-50%) scale(.97)}50%{opacity:1;transform:translate(-50%,-50%) scale(1.01)}59%{opacity:0;transform:translate(-50%,-53%) scale(1.04)}100%{opacity:0;transform:translate(-50%,-53%) scale(1.04)}}
@keyframes prZ1{from{transform:translate(-50%,-50%) scale(.97)}to{transform:translate(-50%,-50%) scale(1.02)}}
#cs .vd .qfr:has(.prs){background:linear-gradient(160deg,#eef0f3,#e3e6eb)}
#cs .gg{display:grid;grid-template-columns:repeat(12,1fr);grid-auto-rows:90px;gap:14px;margin-top:56px}
#cs .gb{position:relative;border-radius:14px;border:1.5px dashed #d4d5da;background:repeating-linear-gradient(135deg,#f7f7f5 0 12px,#f1f1ee 12px 24px);display:flex;align-items:flex-end;padding:14px;transition:transform .4s cubic-bezier(.16,1,.3,1)}
#cs .gb:hover{transform:translateY(-4px)}#cs .gb span{font:500 12px ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;color:#8b8e97;background:#fff;padding:5px 9px;border-radius:99px}
#cs .gb.g-web{background:linear-gradient(#fff 0 26px,transparent 26px),repeating-linear-gradient(135deg,#f7f7f5 0 12px,#f1f1ee 12px 24px)}
#cs .gcol{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:18px;margin-top:56px;align-items:start}
#cs .gcol>div{display:flex;flex-direction:column;gap:18px}
#cs .gl{margin:0;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 30px 60px -40px rgba(20,22,30,.35),0 0 0 1px #ececea;position:relative}
#cs .gl img{display:block;width:100%;height:auto}
#cs .gl figcaption{position:absolute;left:12px;top:12px;font:500 11px ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;background:rgba(21,23,28,.85);color:#fff;padding:6px 10px;border-radius:99px}
#cs .gweb{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:56px;align-items:start}#cs .gart{margin-top:60px}#cs .pz .gl{transition:transform .5s cubic-bezier(.16,1,.3,1)}#cs .pz:hover .gl{transform:scale(1.03) rotate(0)}#cs .gfs{margin-top:60px}
@media(max-width:860px){#cs .gweb{grid-template-columns:1fr}#cs .pz{width:100%!important;margin:16px 0!important;transform:none!important}}
#cs .gapp{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;margin-top:18px}#cs .gapp .gl{border-radius:28px}
@media(max-width:760px){#cs .tl,#cs .sig,#cs .dc,#cs .gcol,#cs .gweb{grid-template-columns:1fr!important}#cs .sec{grid-template-columns:1fr!important;gap:16px!important;margin-top:56px!important}#cs .gapp{grid-template-columns:1fr 1fr!important}#cs .dc{gap:24px!important;padding:36px 0!important}#cs .mt{grid-template-columns:1fr 1fr!important}}
#cs .gbn{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:18px}
#cs .gph{border-radius:14px;border:1.5px dashed #d4d5da;background:repeating-linear-gradient(135deg,#f7f7f5 0 12px,#f1f1ee 12px 24px);display:flex;align-items:flex-end;padding:14px}
#cs .gph span{font:500 12px ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;color:#8b8e97;background:#fff;padding:5px 9px;border-radius:99px}
@media(max-width:860px){#cs .gcol,#cs .gbn{grid-template-columns:1fr}}
@media(max-width:860px){#cs .gg{grid-template-columns:repeat(2,1fr)}#cs .gb{grid-column:auto!important;grid-row:auto!important;min-height:140px}}
@media(max-width:860px){#cs .cw{padding:90px 20px}#cs .mt,#cs .tl,#cs .sig{grid-template-columns:1fr 1fr}#cs .sec,#cs .dc{grid-template-columns:1fr;gap:20px}#cs .dc:nth-child(even) .sh{order:0}#cs .res{padding:28px}#cs .dots{grid-template-columns:repeat(10,1fr)}}`;
document.head.appendChild(st);
const cs=document.createElement('div');cs.id='cs';document.body.appendChild(cs);
window.CS_IMG=window.CS_IMG||{};
const T=window.CS_TALL||{};const webF=u=>/\.(jpe?g|png|webp)$/.test(u)?`<div class="wf"><img class="wfimg" src="${u}"></div>`:`<div class="wf wfl"><div><small>Live site</small><b>Evallo website v2</b><a href="${u}" target="_blank" rel="noopener">Open the live site ↗</a></div></div>`;const shot=(k,i,label)=>{const W=(window.CS_WEB||{})[k];if(W&&W[label])return webF(W[label]);const im=(window.CS_IMG[k]||[])[i];return im?(/^Old UI/.test(label)?'<span class="oldb">Old UI · before the revamp</span>':'')+`<img class="${T[im]?'tl2':''}" src="${im}" alt="${label}" loading="lazy">`:`<div class="qph">${label}<br>screen goes here</div>`};
const result=(k,r)=>{let v='';
 if(r.type==='dots')v=`<div class="tog"><button class="on" data-v="${r.from}">${r.labels[0]}</button><button data-v="${r.to}">${r.labels[1]}</button></div><div class="big2"><span class="qn" data-to="${r.to}">${r.from}</span><span style="font-size:.4em;color:#a6a8b0;letter-spacing:-.02em"> / ${r.total} demos closed</span></div><div class="dots" style="margin-top:26px">${'<i></i>'.repeat(r.total)}</div>`;
 else if(r.type==='ratio')v=`<div class="dots" style="grid-template-columns:repeat(5,60px);gap:14px">${'<i></i>'.repeat(r.den)}</div>`;
 else if(r.type==='timer')v=`<div class="big2"><span class="qn" data-to="${r.secs}">0</span><span style="font-size:.4em;color:#a6a8b0"> seconds, submit → report</span></div>`;
 else if(r.type==='range')v=`<div class="tog"><button class="on" data-a="${r.from[1]}">Site v1</button><button data-a="${r.to[1]}">Site v2</button></div><div class="rng"><div class="ax"></div><div class="bd" style="left:${(r.from[0]-20)/50*100}%;width:${(r.from[1]-r.from[0])/50*100}%"></div>${[20,30,40,50,60,70].map(a=>`<span style="left:${(a-20)/50*100}%">${a}${a==70?'':''}</span>`).join('')}</div>`;
 else if(r.type==='steps'||r.type==='pipeline')v=`<div class="stp">${r.steps.map((s,i)=>(i?'<i></i>':'')+`<div>${s}</div>`).join('')}</div>`;
 else if(r.type==='roles')v=`<div class="stp">${r.roles.map((s,i)=>(i?'<i></i>':'')+`<div>${s}</div>`).join('')}</div>`;
 return `<div class="res rv"><div class="k2">The result</div><h2>${r.lead}</h2><div class="rv2" data-t="${r.type}">${v}</div><div class="qrs">${r.stats.map(s=>`<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div>${r.note?`<div class="rnote">${r.note}</div>`:''}</div>`};
let io,vt,vi=0,vp=false;
function animRes(el,r){const box=el.querySelector('.rv2');if(!box)return;
 if(r.type==='dots'){const ds=[...box.querySelectorAll('.dots i')],cnt=box.querySelector('.qn');const set=n=>{ds.forEach((d,i)=>{setTimeout(()=>d.classList.toggle('c',i<n),i*18)});const s=+cnt.textContent,t0=performance.now();(function f(){const k=Math.min(1,(performance.now()-t0)/900);cnt.textContent=Math.round(s+(n-s)*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})()};
  set(r.from);setTimeout(()=>{box.querySelectorAll('.tog button')[1].click()},1400);box.querySelectorAll('.tog button').forEach(b=>b.onclick=()=>{box.querySelectorAll('.tog button').forEach(x=>x.classList.toggle('on',x===b));set(+b.dataset.v)})}
 if(r.type==='ratio'){box.querySelectorAll('i').forEach((d,i)=>setTimeout(()=>d.classList.toggle('c',i<r.num),300+i*250))}
 if(r.type==='timer'){const c=box.querySelector('.qn'),t0=performance.now();(function f(){const k=Math.min(1,(performance.now()-t0)/1800);c.textContent='< '+Math.round(r.secs*k);if(k<1)requestAnimationFrame(f)})()}
 if(r.type==='range'){const bd=box.querySelector('.bd');const set=a=>bd.style.width=(a-r.from[0])/50*100+'%';box.querySelectorAll('.tog button').forEach(b=>b.onclick=()=>{box.querySelectorAll('.tog button').forEach(x=>x.classList.toggle('on',x===b));set(+b.dataset.a)});setTimeout(()=>box.querySelectorAll('.tog button')[1].click(),1200)}
 if(['steps','pipeline','roles'].includes(r.type)){box.querySelectorAll('.stp div').forEach((d,i)=>setTimeout(()=>d.classList.add('on'),250+i*320))}}
function open(i,push){if(D[i]&&D[i].k==='gallery'){return openG(i,push)}const d=D[i],x=C[d.k]||{},cards=[...document.querySelectorAll('#nx .xcard .stg')],thumb=cards[i]?cards[i].innerHTML:'',n=D[(i+1)%D.length];
 cs.style.setProperty('--a',d.a);
 const frames=[{h:`<i class="bgi" style="background-image:url(img/${d.k}.jpg)"></i><div class="qstg"><div style="position:absolute;inset:0">${thumb}</div></div>`,c:d.t}].concat((x.decisions||[]).filter(q=>q[3]).map((q,j)=>{const PR=(window.CS_PAIRS||{})[d.k];if(PR&&PR[j])return{h:`<div class="prs">${PR[j].map((n,z)=>`<div class="prc"><i style="background-image:url(img/cs/${n}.jpg)"></i></div>`).join('')}</div>`,c:q[3],dur:6000};const W=(window.CS_WEB||{})[d.k];if(W&&W[q[3]])return{h:webF(W[q[3]]),c:q[3]+' · live site',dur:30000};const im=(window.CS_IMG[d.k]||[])[j];return{h:im?`<img class="${(window.CS_TALL||{})[im]?'pan':''}" src="${im}">`:`<div class="qph">${q[3]}</div>`,c:q[3]}}));
 cs.innerHTML=`<div class="cb">← All projects</div><div class="cw">
 <div class="ey rv">${d.co}</div><h1 class="rv">${d.t}</h1><div class="ld rv">${d.s}</div>
 <div class="mt rv">${(x.meta||[]).map(m=>`<div><small class="k">${m[0]}</small>${m[1]}</div>`).join('')}</div>
 <div class="vd rv">${frames.map((f,j)=>`<div class="qfr${j?'':' on'}">${f.h}</div>`).join('')}<div class="cap">${frames[0].c}</div><button class="pp">❚❚</button><div class="pg">${frames.map(()=>'<i><b></b></i>').join('')}</div></div>
 <div class="tl rv">${(x.tldr||[]).map(t=>`<div><small class="k">${t[0]}</small><p>${t[1]}</p></div>`).join('')}</div>
 <div class="sec rv"><h2><em>01</em>Context</h2><div class="body">${x.context||''}</div></div>
 <div class="sec rv"><h2><em>02</em>The problem</h2><div><p class="lead">${x.problem?x.problem.lead:''}</p><div class="sig">${(x.problem?x.problem.signals:[]).map(s=>`<div><span>${ic(s[0])}</span>${s[1]}</div>`).join('')}</div></div></div>
 <div class="sec rv"><h2><em>03</em>What I found</h2><div class="ins">${(x.insights||[]).map(s=>`<div><span>${ic('bulb',18)}</span><div><b>${s[0]}</b><p>${s[1]}</p></div></div>`).join('')}</div></div>
 <div class="dec"><div class="k2 rv">04 — KEY DECISIONS</div><h2 class="rv">What I designed, and why</h2>${(x.decisions||[]).map((q,j)=>`<div class="dc rv${q[3]?'':' solo'}"><div><div class="n">DECISION 0${j+1}</div><h3>${q[0]}</h3><p>${q[1]}</p><div class="tr"><b>Trade-off</b>${q[2]}</div></div>${q[3]?`<div class="sh${((window.CS_IMG[d.k]||[])[j]&&(window.CS_TALL||{})[window.CS_IMG[d.k][j]])?' tall':''}">${shot(d.k,j,q[3])}</div>`:''}</div>`).join('')}</div>
 ${x.result?result(d.k,x.result):''}
 ${x.next?`<div class="rf rv"><span>${ic('arrow')}</span><div><small class="k">What I would do next</small>${x.next}</div></div>`:''}
 <div class="nx rv" data-n="${(i+1)%D.length}"><small>Next project →</small><div>${n.t}</div></div></div>`;
 const vd=cs.querySelector('.vd'),FR=[...vd.querySelectorAll(".qfr")],PG=[...vd.querySelectorAll('.pg b')],cap=vd.querySelector('.cap'),stg=vd.querySelector(".qstg");
 const fit=()=>stg&&stg.style.setProperty('--hs',Math.min(vd.clientWidth/760,vd.clientHeight/520)*.92);requestAnimationFrame(fit);
 const DUR0=4200;let DUR=DUR0;vi=0;vp=false;let t0=performance.now();const go=j=>{vi=j;DUR=frames[j].dur||DUR0;t0=performance.now();const wf=FR[j].querySelector('.wfi');if(wf){wf.style.animation='none';void wf.offsetWidth;wf.style.animation=''}FR.forEach((f,k)=>f.classList.toggle('on',k===j));cap.textContent=frames[j].c;PG.forEach((b,k)=>b.style.width=k<j?'100%':'0')};
 cancelAnimationFrame(vt);(function tk(){vt=requestAnimationFrame(tk);if(!cs.classList.contains('on'))return;if(vp){t0=performance.now()-parseFloat(PG[vi].style.width||0)/100*DUR;return}const k=(performance.now()-t0)/DUR;PG[vi].style.width=Math.min(100,k*100)+'%';if(k>=1)go((vi+1)%FR.length)})();
 vd.querySelectorAll('.pg i').forEach((e,j)=>e.onclick=()=>go(j));vd.querySelector('.pp').onclick=e=>{vp=!vp;e.target.textContent=vp?'▶':'❚❚'};
 cs.scrollTop=0;cs.classList.add('on');document.documentElement.style.overflow='hidden';
 io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');if(e.target.classList.contains('res')&&!e.target.dataset.done){e.target.dataset.done=1;animRes(e.target,x.result)}}),{root:cs,threshold:.15});cs.querySelectorAll('.rv').forEach(r=>io.observe(r));
 cs.querySelector('.cb').onclick=close;cs.querySelector('.nx').onclick=e=>{open(+e.currentTarget.dataset.n,1)};
 if(push!==0)history.replaceState(null,'','#case-'+d.k)}
function openG(i,push){const n=D[(i+1)%D.length];cs.style.setProperty('--a','#ff4d2e');
const B=(lab,h)=>`<div class="gph" style="height:${h}px;min-height:${h}px"><span>${lab}</span></div>`,L=(src,lab)=>`<figure class="gl"><img src="${src}" loading="lazy"><figcaption>${lab}</figcaption></figure>`;
cs.innerHTML=`<div class="cb">← All projects</div><div class="cw" style="max-width:1320px"><div class="ey">Visual archive</div><h1>Everything else I make.</h1><div class="ld">Websites, posters, social media and banners — pure craft, no case study.</div>
<div class="gweb">${L('img/cs/ar-ksr1.jpg','KSR Farms · case study')}${L('img/cs/ar-th.jpg','True Harvest · landing page')}${L('img/cs/ar-ksr2.jpg','KSR Farms · research & UI')}${L('img/cs/ar-kb.jpg','Kloudbean · cloud hosting site')}</div>
<div class="gart"><div class="pz" style="width:44%;margin-left:4%;transform:rotate(-2deg)">${L('img/cs/ar0.jpg','Social · Evallo')}</div><div class="pz" style="width:34%;margin-left:56%;margin-top:-30%;transform:rotate(3deg)">${L('img/cs/ar1.jpg','Social · Calendar')}</div><div class="pz" style="width:92%;margin-left:4%;margin-top:6%">${L('img/cs/ar9.jpg','Event · cover')}</div><div class="pz" style="width:30%;margin-left:2%;margin-top:6%;transform:rotate(-3deg)">${L('img/cs/ar3.jpg','Poster · Free year')}</div><div class="pz" style="width:40%;margin-left:36%;margin-top:-34%">${L('img/cs/ar6.jpg','Social · Tags')}</div><div class="pz" style="width:26%;margin-left:72%;margin-top:-20%;transform:rotate(4deg)">${L('img/cs/ar4.jpg','Poster · 0% fees')}</div><div class="pz" style="width:48%;margin-left:6%;margin-top:6%">${L('img/cs/ar2.jpg','Social · Calendar')}</div><div class="pz" style="width:36%;margin-left:60%;margin-top:-36%;transform:rotate(-2deg)">${L('img/cs/ar7.jpg','Social · Booking links')}</div><div class="pz" style="width:32%;margin-left:18%;margin-top:6%;transform:rotate(2deg)">${L('img/cs/ar5.jpg','Poster · ACT & SAT')}</div><div class="pz" style="width:42%;margin-left:54%;margin-top:-30%">${L('img/cs/ar8.jpg','Social · Fees')}</div></div>
<div class="gfs">${L('img/cs/ar-fs.jpg','Fashion store · product carousel')}</div>
<div class="gapp">${L('img/cs/ar11.jpg','App · Home')}${L('img/cs/ar12.jpg','App · Service')}${L('img/cs/ar14.jpg','App · Booking')}${L('img/cs/ar13.jpg','App · Booked')}</div>
<div class="nx" data-n="${(i+1)%D.length}"><small>Next project →</small><div>${n.t}</div></div></div>`;
cs.scrollTop=0;cs.classList.add('on');document.documentElement.style.overflow='hidden';cs.querySelector('.cb').onclick=close;cs.querySelector('.nx').onclick=e=>open(+e.currentTarget.dataset.n,1);if(push!==0)history.replaceState(null,'','#case-gallery')}
function close(){cs.classList.remove('on');document.documentElement.style.overflow='';history.replaceState(null,'',location.pathname+location.search)}
addEventListener('keydown',e=>{if(e.key==='Escape'&&cs.classList.contains('on'))close()});
document.addEventListener('click',e=>{const c=e.target.closest('#nx .xcard');if(!c)return;const i=[...document.querySelectorAll('#nx .xcard')].indexOf(c);if(i>=0&&D[i]){e.preventDefault();e.stopPropagation();open(i)}},true);
cs.addEventListener('wheel',e=>{if(!cs.classList.contains('on'))return;e.stopPropagation();e.preventDefault();cs.scrollTop+=e.deltaY},{passive:false});
let ty=0;cs.addEventListener('touchstart',e=>{ty=e.touches[0].clientY;e.stopPropagation()},{passive:true});cs.addEventListener('touchmove',e=>{const y=e.touches[0].clientY;cs.scrollTop+=ty-y;ty=y;e.stopPropagation();e.preventDefault()},{passive:false});
const m=location.hash.match(/^#case-(.+)$/);if(m){const i=D.findIndex(d=>d.k===m[1]);if(i>=0)setTimeout(()=>open(i,0),800)}
const lb=document.createElement('div');lb.id='csLb';document.body.appendChild(lb);lb.onclick=()=>lb.classList.remove('on');lb.addEventListener('wheel',e=>{e.stopPropagation()},{passive:true});cs.addEventListener('click',e=>{const s=e.target.closest('.sh img');if(s){lb.innerHTML=`<img src="${s.src}">`;lb.classList.add('on');lb.scrollTop=0}});
(function wfit(){requestAnimationFrame(wfit);if(!cs.classList.contains('on'))return;cs.querySelectorAll('.wf').forEach(w=>{w.style.setProperty('--wh',w.clientHeight+'px');const s=w.clientWidth/1440,i=w.firstElementChild;if(!s)return;i.style.setProperty('--ws',s);i.style.setProperty('--wy',(-(9000-w.clientHeight/s))+'px')})})();
window.__openCS=open})();
