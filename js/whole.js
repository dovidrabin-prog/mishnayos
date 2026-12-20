/* Whole perek / whole masechta: play straight through, chazara quiz, one page */
(function(){
const G=n=>{try{return eval(n)}catch(e){return undefined}};
const LG=()=>G("lang")||"yi",MS=()=>G("mas");
const TT={
 yi:{b:"📚 גאנצן פרק / גאנצע מסכתא",h:"📚 גאנצן פרק / גאנצע מסכתא",which:"וואס?",perek:"פרק",all:"די גאנצע מסכתא",play:"▶ הערן נאכאנאנד",quiz:"❓ חזרה שאלות",page:"📄 אלעס אויף איין בלאט",close:"פארמאכן",now:"הערט",stop:"⏹ אפשטעלן",next:"⏭ ווייטער",done:"✓ פארטיג!",q:"שאלה",of:"פון",right:"✓ ריכטיג!",wrong:"✗ נישט ריכטיג – דער תירוץ:",nx:"ווייטער ←",score:"רעזולטאט",review:"איבערחזר׳ן:",print:"🖨️ דרוקן",bi:"ביאור",mo:"נאר משנה",nq:"קיין שאלות נאך נישט",cnt:"וויפיל שאלות"},
 he:{b:"📚 פרק שלם / מסכת שלמה",h:"📚 פרק שלם / מסכת שלמה",which:"מה?",perek:"פרק",all:"כל המסכת",play:"▶ שמיעה ברצף",quiz:"❓ שאלות חזרה",page:"📄 הכל בדף אחד",close:"סגור",now:"שומעים",stop:"⏹ עצור",next:"⏭ הבא",done:"✓ סיימתם!",q:"שאלה",of:"מתוך",right:"✓ נכון!",wrong:"✗ לא נכון – התשובה:",nx:"הבא ←",score:"תוצאה",review:"לחזור על:",print:"🖨️ הדפס",bi:"ביאור",mo:"משנה בלבד",nq:"אין עדיין שאלות",cnt:"כמה שאלות"},
 en:{b:"📚 Whole perek / masechta",h:"📚 Whole perek / whole masechta",which:"Which?",perek:"Perek",all:"The whole masechta",play:"▶ Listen straight through",quiz:"❓ Chazara quiz",page:"📄 All on one page",close:"Close",now:"Playing",stop:"⏹ Stop",next:"⏭ Next",done:"✓ Finished!",q:"Question",of:"of",right:"✓ Correct!",wrong:"✗ Not quite – the answer:",nx:"Next →",score:"Result",review:"Review:",print:"🖨️ Print",bi:"Biur",mo:"Mishna only",nq:"No questions yet",cnt:"Questions"}};
const L=()=>TT[LG()]||TT.yi;
const HB=n=>{try{return window.HEBN?HEBN(n):G("HEB")(n)}catch(e){return String(n)}};
const NUM=(c,m)=>LG()==="en"?c+":"+m:HB(c)+":"+HB(m);
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const MM=()=>G("M")();
const list=sc=>MM().D.filter(x=>!sc||x.c===sc);
const pname=c=>{const P=MM().PEREK[c]||[];return LG()==="en"?P[0]:P[1]};
const css=`#whBtn{display:block;width:100%;margin:6px 0;padding:10px;border-radius:12px;border:2px solid #6a3fa0;background:#f4eefb;color:#6a3fa0;font:800 15px Heebo,sans-serif;cursor:pointer}
.whp-b{margin-inline-start:6px;padding:4px 10px;border-radius:999px;border:1.5px solid #6a3fa0;background:#f4eefb;color:#6a3fa0;font:700 13px Heebo,sans-serif;cursor:pointer;white-space:nowrap}
#whd,#whq,#whpg{position:fixed;inset:0;z-index:100001;background:rgba(20,20,40,.45);display:flex;align-items:center;justify-content:center;padding:12px}
#whd .bx,#whq .bx{background:#fff;border-radius:18px;max-width:520px;width:100%;max-height:92dvh;overflow:auto;padding:18px;box-shadow:0 10px 40px rgba(0,0,0,.3);font-family:Heebo,sans-serif}
#whd h2,#whq h2{margin:0 0 10px;font-size:20px;color:#3b2366}
#whd select{width:100%;font:600 16px Heebo,sans-serif;padding:9px;border-radius:10px;border:2px solid #cbb9e6;margin-bottom:12px}
#whd .go{display:block;width:100%;margin:8px 0;padding:13px;border-radius:12px;border:0;background:#6a3fa0;color:#fff;font:800 17px Heebo,sans-serif;cursor:pointer}
#whd .go.b{background:#1d6fb8}#whd .go.c{background:#2e7d32}
.whx{margin-top:8px;padding:8px 14px;border-radius:10px;border:1.5px solid #999;background:#fff;font:700 14px Heebo,sans-serif;cursor:pointer}
#whq .ref{display:inline-block;background:#f4eefb;color:#6a3fa0;border-radius:8px;padding:2px 8px;font-weight:800;font-size:13px}
#whq h3{font-size:19px;line-height:1.5;margin:10px 0}
#whq .op{display:block;width:100%;text-align:start;margin:7px 0;padding:11px 13px;border-radius:12px;border:2px solid #d9d0ea;background:#fff;font:600 16px Heebo,sans-serif;cursor:pointer}
#whq .op.ok{border-color:#2e7d32;background:#e8f5e9}#whq .op.no{border-color:#c62828;background:#fdecea}
#whq .fb{margin-top:8px;font-size:15px;line-height:1.5}#whq .rv a{display:block;margin:4px 0;color:#1d4e89;font-weight:700;cursor:pointer}
#whpg{display:block;background:#fff;overflow:auto;padding:0}
#whpg .top{position:sticky;top:0;background:#3b2366;color:#fff;display:flex;gap:8px;align-items:center;padding:10px 12px;flex-wrap:wrap;z-index:2}
#whpg .top b{flex:1;font:800 17px Heebo,sans-serif}#whpg .top button{border:0;border-radius:10px;padding:7px 12px;font:700 14px Heebo,sans-serif;cursor:pointer;background:#fff;color:#3b2366}
#whpg .top button.on{background:#ffd54f}
#whpg .pg{max-width:900px;margin:0 auto;padding:12px 16px 60px}
#whpg .pg h2{font:800 20px Heebo,sans-serif;color:#3b2366;border-bottom:3px solid #6a3fa0;margin:22px 0 6px;padding-bottom:4px}
#whpg .pg h4{font:800 16px Heebo,sans-serif;margin:16px 0 4px;color:#1d4e89}
#whpg .mo{font-family:"Frank Ruhl Libre",serif;font-size:21px;line-height:1.8}
#whbar{position:fixed;left:50%;transform:translateX(-50%);bottom:12px;z-index:100000;background:#3b2366;color:#fff;border-radius:999px;padding:8px 10px 8px 16px;display:flex;gap:8px;align-items:center;font:700 14px Heebo,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35);max-width:94vw}
#whbar button{border:0;border-radius:999px;padding:6px 12px;font:800 14px Heebo,sans-serif;cursor:pointer;background:#fff;color:#3b2366}
@media print{body.whprint>*:not(#whpg){display:none!important}body.whprint #whpg{position:static;background:#fff}body.whprint #whpg .top{display:none}#whBtn,.whp-b,#whbar,#whd,#whq{display:none!important}}`;
function acss(){if(document.getElementById("whcss"))return;const s=document.createElement("style");s.id="whcss";s.textContent=css;document.head.appendChild(s)}
function dirOf(el){el.dir=LG()==="en"?"ltr":"rtl"}
function kill(id){const e=document.getElementById(id);if(e)e.remove()}

/* ---- chooser ---- */
function openDlg(pc){acss();kill("whd");const t=L(),M0=MM(),d=document.createElement("div");d.id="whd";dirOf(d);
 let opts='<option value="0">'+t.all+'</option>';for(let c=1;c<M0.PEREK.length;c++)opts+='<option value="'+c+'"'+(c===pc?" selected":"")+'>'+t.perek+" "+(LG()==="en"?c:HB(c))+" – "+E(pname(c))+'</option>';
 d.innerHTML='<div class="bx"><h2>'+t.h+'</h2><div style="font-weight:700;margin-bottom:4px">'+t.which+'</div><select>'+opts+'</select><button class="go" data-a="play">'+t.play+'</button><button class="go b" data-a="quiz">'+t.quiz+'</button><button class="go c" data-a="page">'+t.page+'</button><button class="whx">'+t.close+'</button></div>';
 document.body.appendChild(d);
 d.addEventListener("click",e=>{if(e.target===d||e.target.closest(".whx")){d.remove();return}const b=e.target.closest("[data-a]");if(!b)return;const sc=+d.querySelector("select").value;d.remove();try{document.body.classList.remove("set-open","side-open")}catch(_){}
  if(b.dataset.a==="play")startPlay(sc);else if(b.dataset.a==="quiz")startQuiz(sc);else openPage(sc)});
}
window.WHOLE={open:openDlg};

/* ---- play straight through ---- */
const WH={on:false,auto:false,keys:[],i:0,cur:null};
const oStop=window.stopSpeak,oReset=window.resetBtns;
window.stopSpeak=function(){if(WH.on&&!WH.auto)endPlay(false);return oStop.apply(this,arguments)};
window.resetBtns=function(){const was=G("speaking");const r=oReset.apply(this,arguments);
 if(WH.on&&!WH.auto&&was&&was.dataset&&was.dataset.k===WH.cur){const txt=was.textContent||"";if(/🔇/.test(txt)){endPlay(false);return r}
  setTimeout(()=>{if(WH.on&&!G("speaking")&&WH.cur===was.dataset.k)nextKey()},900)}
 return r};
function bar(){acss();let b=document.getElementById("whbar");if(!b){b=document.createElement("div");b.id="whbar";document.body.appendChild(b);
  b.addEventListener("click",e=>{if(e.target.closest("[data-st]")){endPlay(true)}else if(e.target.closest("[data-nx]")){WH.auto=true;try{oStop()}finally{WH.auto=false}nextKey()}})}
 dirOf(b);const t=L(),[c,m]=(WH.cur||"1-1").split("-").map(Number);
 b.innerHTML='<span>🔊 '+t.now+' '+NUM(c,m)+' · '+(WH.i+1)+'/'+WH.keys.length+'</span><button data-nx="1">'+t.next+'</button><button data-st="1">'+t.stop+'</button>'}
function endPlay(stopAudio){WH.on=false;WH.cur=null;kill("whbar");if(stopAudio){try{oStop()}catch(e){}}}
function startPlay(sc){WH.keys=list(sc).map(x=>x.c+"-"+x.m);WH.i=-1;WH.on=true;
 try{const q=document.getElementById("q");if(q&&q.value){q.value="";G("renderMain")()}}catch(e){}
 nextKey()}
function nextKey(){if(!WH.on)return;WH.i++;if(WH.i>=WH.keys.length){const t=L();endPlay(false);toast(t.done);return}
 const k=WH.keys[WH.i];WH.cur=k;bar();
 let btn=document.querySelector('.speak[data-k="'+k+'"]');
 if(!btn){try{eval("levelOn=[0,1,1,1,1]")}catch(e){}try{G("render")()}catch(e){}btn=document.querySelector('.speak[data-k="'+k+'"]')}
 if(!btn){nextKey();return}
 WH.auto=true;try{btn.click()}finally{WH.auto=false}
 setTimeout(()=>{const card=document.getElementById("m"+k);if(card)card.scrollIntoView({block:"start",behavior:"smooth"});bar()},120)}
function toast(msg){acss();const d=document.createElement("div");d.id="whbar";d.textContent=msg;document.body.appendChild(d);setTimeout(()=>d.remove(),3500)}

/* ---- chazara quiz ---- */
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function lvl(){try{const g=KIDS.group();if(g&&g.length)return g[0].level||"medium"}catch(e){}return "medium"}
function startQuiz(sc){acss();const t=L(),ms=list(sc),N=sc?Math.min(12,Math.max(6,ms.length*2)):20;
 const per=sc?2:1;let all=[];
 shuffle(ms.slice()).forEach(x=>{let qs=[];try{qs=KIDS.buildQuiz(x.c,x.m,lvl(),per,null)||[]}catch(e){}qs.filter(q=>q&&q.q&&q.opts&&q.opts.length>1).slice(0,per).forEach(q=>all.push(Object.assign({ref:[x.c,x.m]},q)))});
 // spread over the perakim and keep the order of the masechta loosely mixed
 all=shuffle(all).slice(0,N);
 kill("whq");const d=document.createElement("div");d.id="whq";dirOf(d);document.body.appendChild(d);
 if(!all.length){d.innerHTML='<div class="bx"><h2>'+t.quiz+'</h2><p>'+t.nq+'</p><button class="whx">'+t.close+'</button></div>';d.onclick=e=>{if(e.target===d||e.target.closest(".whx"))d.remove()};return}
 let i=0,r=0;const miss=[];
 const show=()=>{
  if(i>=all.length){const pct=Math.round(r/all.length*100);
   const uniq=[];miss.forEach(k=>{if(!uniq.some(u=>u[0]===k[0]&&u[1]===k[1]))uniq.push(k)});
   d.innerHTML='<div class="bx"><h2>'+t.score+'</h2><div style="font-size:24px;font-weight:800">'+r+' / '+all.length+' ('+pct+'%) '+"⭐".repeat(Math.max(1,Math.round(pct/20)))+'</div>'+(uniq.length?'<div class="rv" style="margin-top:10px"><b>'+t.review+'</b>'+uniq.map(k=>'<a data-go="'+k[0]+'-'+k[1]+'">'+NUM(k[0],k[1])+' – '+E((G("V")(MM().D.find(x=>x.c===k[0]&&x.m===k[1]))||{}).t||"")+'</a>').join("")+'</div>':'')+'<button class="go" style="display:block;width:100%;margin-top:12px;padding:12px;border:0;border-radius:12px;background:#6a3fa0;color:#fff;font:800 16px Heebo,sans-serif;cursor:pointer" data-again="1">↻ '+t.quiz+'</button><button class="whx">'+t.close+'</button></div>';return}
  const Q=all[i];
  d.innerHTML='<div class="bx"><div><span class="ref">'+NUM(Q.ref[0],Q.ref[1])+'</span> <small>'+t.q+' '+(i+1)+' '+t.of+' '+all.length+'</small></div>'+(Q.pic&&window.drawPic?'<div class="qpic">'+drawPic(Q.pic,"","",({en:0,he:1,yi:2})[LG()])+'</div>':'')+'<h3>'+E(Q.q)+'</h3>'+Q.opts.map((o,j)=>'<button class="op" data-o="'+j+'">'+E(o)+'</button>').join("")+'<div class="fb"></div><button class="whx">'+t.close+'</button></div>'};
 d.onclick=e=>{
  if(e.target===d||e.target.closest(".whx")){d.remove();return}
  if(e.target.closest("[data-again]")){d.remove();startQuiz(sc);return}
  if(e.target.closest("[data-go]")){d.remove();return}
  if(e.target.closest("[data-n]")){i++;show();return}
  const b=e.target.closest(".op");if(!b||d.querySelector(".op.ok,.op.no"))return;
  const Q=all[i],ok=Q.opts[+b.dataset.o]===Q.ans;if(ok)r++;else miss.push(Q.ref);
  d.querySelectorAll(".op").forEach(x=>{if(Q.opts[+x.dataset.o]===Q.ans)x.classList.add("ok")});if(!ok)b.classList.add("no");
  d.querySelector(".fb").innerHTML='<b style="color:'+(ok?"#2e7d32":"#c62828")+'">'+(ok?t.right:t.wrong+" "+E(Q.ans))+'</b>'+(Q.why?'<div>'+E(Q.why)+'</div>':'')+'<button class="go" style="display:block;width:100%;margin-top:10px;padding:11px;border:0;border-radius:12px;background:#6a3fa0;color:#fff;font:800 16px Heebo,sans-serif;cursor:pointer" data-n="1">'+t.nx+'</button>'};
 show()}

/* ---- one page ---- */
let pgMode="bi";
function openPage(sc){acss();kill("whpg");const t=L(),d=document.createElement("div");d.id="whpg";dirOf(d);document.body.appendChild(d);document.body.style.overflow="hidden";
 const T0=Object.assign({},G("T")[LG()],MM().meta[LG()]);
 const title=(LG()==="en"?"Mishnayos ":"משניות ")+(MM().name?MM().name[({en:0,he:1,yi:2})[LG()]]||"":"")+(sc?" · "+t.perek+" "+(LG()==="en"?sc:HB(sc)):"");
 const body=()=>{let h="",cur=0;list(sc).forEach(x=>{if(x.c!==cur){cur=x.c;h+='<h2>'+t.perek+" "+(LG()==="en"?cur:HB(cur))+" – "+E(pname(cur))+'</h2>'}
   const v=G("V")(x)||{};h+='<h4>'+NUM(x.c,x.m)+(v.t?' · '+E(v.t):'')+'</h4>';
   if(pgMode==="mo"){let tx="";try{tx=G("mtext")(x.c,x.m)||""}catch(e){}h+='<div class="mo" dir="rtl">'+E(tx)+'</div>'}
   else{try{h+=G("biurHTML")(x,T0)}catch(e){}}});return h};
 const draw=()=>{d.innerHTML='<div class="top"><b>'+E(title)+'</b><button data-m="bi" class="'+(pgMode==="bi"?"on":"")+'">'+t.bi+'</button><button data-m="mo" class="'+(pgMode==="mo"?"on":"")+'">'+t.mo+'</button><button data-pr="1">'+t.print+'</button><button data-x="1">✕</button></div><div class="pg">'+body()+'</div>'};
 draw();
 d.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.x){d.remove();document.body.style.overflow="";return}
  if(b.dataset.m){pgMode=b.dataset.m;draw();return}
  if(b.dataset.pr){document.body.classList.add("whprint");setTimeout(()=>{window.print();setTimeout(()=>document.body.classList.remove("whprint"),500)},100)}})}

/* ---- buttons ---- */
function addBtn(){acss();const sp=document.getElementById("setp");if(!sp)return;let b=document.getElementById("whBtn");
 if(!b){const sec=document.createElement("div");sec.className="sp-sec";sec.innerHTML='<button id="whBtn"></button>';sp.insertBefore(sec,sp.children[1]);b=document.getElementById("whBtn");b.addEventListener("click",()=>openDlg(G("curPerek")||1))}
 if(b.textContent!==L().b)b.textContent=L().b}
function perekBtns(){document.querySelectorAll("#main section.perek").forEach(s=>{const h=s.querySelector(".perek-h");if(!h||h.querySelector(".whp-b"))return;const c=+String(s.id).replace(/\D/g,"");if(!c)return;
  const b=document.createElement("button");b.className="whp-b noprint";b.dataset.whc=c;b.textContent="📚 "+(LG()==="en"?"Whole perek":LG()==="he"?"כל הפרק":"גאנצן פרק");h.appendChild(b)})}
document.addEventListener("click",e=>{const b=e.target.closest(".whp-b");if(b){e.stopPropagation();openDlg(+b.dataset.whc)}},true);
function tick(){addBtn();perekBtns()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",tick);else tick();
setInterval(tick,1500);
new MutationObserver(()=>perekBtns()).observe(document.getElementById("main")||document.body,{childList:true});
})();
