/* MyMishna – loaded first, in the head of every page: the page is shown once, when it stands. Until then the page before it stays on the screen,
   so nothing jumps, slides in, or changes places in front of the reader. After 2.6 seconds at most it is shown in any case. */
(function(){
if(window.top!==window||/[?&](embed|notour)=/.test(location.search))return;
const d=document.documentElement,P=location.pathname,MAIN=/\/(index\.html)?$/.test(P)&&!/\/daf\//.test(P),DAF=/\/daf\/(gemara-)?(?:[a-z]+-)?\d+[ab]?(\.he|\.en)?(\.html)?$/.test(P);
const st=document.createElement("style");st.textContent='html.hold{background:#fbf9f3}html.hold body{visibility:hidden!important}html.hold *,html.hold *::before,html.hold *::after{transition:none!important;animation:none!important}'+
 '#mm0{position:fixed;inset:auto 0 0 0;height:45px;background:#fff;border-top:1.5px solid #d9cba5;z-index:100009}'+
 '.pd:has(>.pm):not(:has([role=alert])){min-height:min(142vw,1380px)}'+
 '@media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto}::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation-duration:.14s}}@media print{html.hold body{visibility:visible!important}#mm0{display:none}}';
d.appendChild(st);d.classList.add("hold");
// our own letters are fetched at once: the page waits for them (js/menu.js, MMFW)
try{const b=document.currentScript.src.replace(/js\/early\.js.*$/,"");["heebo","frank"].forEach((x,i)=>{const f=localStorage.getItem("mm-font"+(i+1))||x;if(!/^[a-z]+$/.test(f))return;const l=document.createElement("link");l.rel="preload";l.as="script";l.href=b+"js/font-"+f+".js?v=1";d.appendChild(l)})}catch(e){}
let bar=null,done=false,same=0,was="",loaded=0;
const show=()=>{if(done)return;done=true;d.classList.remove("hold");if(bar)bar.remove();window.MMSHOWN=Math.round(performance.now());dispatchEvent(new Event("mm-shown"))};
// a slow line: the place of the bottom bar is there already
setTimeout(()=>{if(!done){bar=document.createElement("div");bar.id="mm0";d.appendChild(bar)}},500);
setTimeout(show,2600);addEventListener("load",()=>{loaded=performance.now()});addEventListener("beforeprint",show);
const look=()=>{if(done)return;setTimeout(look,50);const b=document.body;if(!b||document.readyState==="loading"||!document.getElementById("mmb"))return;
 if(DAF&&!b.classList.contains("mmt"))return;if(MAIN&&(!loaded||performance.now()-loaded<420))return;if(document.querySelector("main .ld")||window.MMPLACE||window.MMFW)return;
 if(document.fonts&&document.fonts.status!=="loaded"){same=0;return}
 const k=[b.scrollHeight,Math.round(scrollY),...[...b.children].slice(0,14).map(e=>{const r=e.getBoundingClientRect();return Math.round(r.top)+"/"+Math.round(r.height)})].join();same=k===was?same+1:0;was=k;if(same>=4)show()};
look();
})();
