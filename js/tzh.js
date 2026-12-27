/* MyMishna – on the Gemara + Rashi pages: a button that changes between the text and the printed page (tzuras hadaf). */
(function(){
const m=location.pathname.match(/gemara-(?:([a-z]+)-)?(\d+)([ab])?\.html/);if(!m)return;const mas=m[1]||"arachin",d=+m[2],am=m[3],main=document.querySelector("main"),head=document.querySelector("header");if(!main||!head)return;
const ME=document.currentScript.src,ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
const LAST={sukkah:"56b",megillah:"32a",bechoros:"61a",arachin:"34a",temurah:"34a",taanis:"31a",roshhashana:"35a",makkos:"24b",moedkatan:"29a",beitzah:"40b",berachos:"64a"};
const l=ls("yev-lang")||"yi",X={yi:["📜 צורת הדף","📖 טעקסט"],he:["📜 צורת הדף","📖 טקסט"],en:["📜 Tzuras hadaf","📖 Text"]}[l]||["📜 צורת הדף","📖 טעקסט"];
const st=document.createElement("style");st.textContent="#tzBtn,.tzz{font:700 14px Heebo,sans-serif;color:#1d3e7a;background:#fff6dc;border:1.5px solid #b8860b;border-radius:999px;padding:4px 12px;cursor:pointer;min-height:34px}#tz{display:none;padding-top:10px}main.tz>*:not(#tz){display:none!important}main.tz>#tz{display:block}#tz .zb{display:flex;gap:8px;justify-content:center;margin:0 0 8px}#tz .zb button{font-size:18px;min-width:52px;min-height:40px}@media print{#tzBtn,#tz .zb{display:none}}";document.head.appendChild(st);
const b=document.createElement("button");b.id="tzBtn";b.type="button";const sp=document.getElementById("splitBtn");sp?sp.insertAdjacentElement("beforebegin",b):head.appendChild(b);
const box=document.createElement("div");box.id="tz";box.innerHTML='<div class="zb"><button type="button" class="tzz" data-q="-1" aria-label="−">−</button><button type="button" class="tzz" data-q="1" aria-label="+">+</button></div><div class="tb"></div>';main.insertBefore(box,main.firstChild);const tb=box.querySelector(".tb");let z=1,drawn=false;
const lib=()=>new Promise((ok,no)=>{if(window.MMDAF)return ok();const s=document.createElement("script");s.src=new URL("pdfdaf.js?v=97294570",ME).href;s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.appendChild(s)});
function set(on,save){main.classList.toggle("tz",on);b.textContent=on?X[1]:X[0];b.setAttribute("aria-pressed",on);if(save)ls("mm-tzh",on?"1":"0");if(on&&!drawn){drawn=true;lib().then(()=>MMDAF.show(tb,mas,d,am?[am]:LAST[mas]===d+"a"?["a"]:["a","b"],z)).catch(()=>{drawn=false})}if(on)main.scrollTop=0}
b.onclick=()=>set(!main.classList.contains("tz"),1);
box.addEventListener("click",e=>{const q=e.target.closest("[data-q]");if(q&&window.MMDAF){z=Math.max(1,Math.min(4,z+q.dataset.q*.5));MMDAF.zoom(tb,z)}});
// "see it in the Gemara" marks a line in the text → go back to the text
new MutationObserver(r=>{if(main.classList.contains("tz")&&r.some(x=>x.target.classList&&x.target.classList.contains("hl")))set(false)}).observe(main,{attributes:true,attributeFilter:["class"],subtree:true});
set(ls("mm-tzh")==="1"&&!/^#g\d/.test(location.hash));
})();
