// Daf Bites as a PDF: one daf (share) or a whole masechta (print / save). print.html?m=beitzah&d=5&l=yi&v=f   d=all → whole masechta. Source: dafpdf/print.js
(function(){
const LOGO='<svg viewBox="0 0 512 512" aria-hidden="true"><path d="M96 150 L256 190 L256 400 L96 360z" fill="#faf6ee"/><path d="M416 150 L256 190 L256 400 L416 360z" fill="#fff3d8"/><rect x="252" y="188" width="8" height="212" fill="#9a7a2a"/><line x1="120" y1="185" x2="236" y2="215" stroke="#1d3e7a" stroke-width="7"/><line x1="276" y1="215" x2="392" y2="185" stroke="#e8731f" stroke-width="7"/><line x1="120" y1="215" x2="236" y2="245" stroke="#1d3e7a" stroke-width="7"/><line x1="276" y1="245" x2="392" y2="215" stroke="#e8731f" stroke-width="7"/><line x1="120" y1="245" x2="236" y2="275" stroke="#1d3e7a" stroke-width="7"/><line x1="276" y1="275" x2="392" y2="245" stroke="#e8731f" stroke-width="7"/><line x1="120" y1="275" x2="236" y2="305" stroke="#1d3e7a" stroke-width="7"/><line x1="276" y1="305" x2="392" y2="275" stroke="#e8731f" stroke-width="7"/><line x1="120" y1="305" x2="236" y2="335" stroke="#1d3e7a" stroke-width="7"/><line x1="276" y1="335" x2="392" y2="305" stroke="#e8731f" stroke-width="7"/><path d="M226 420 h60 l-30 50z" fill="#2e9e57"/></svg>';
const P=new URLSearchParams(location.search),A=window.DAFALL||{},$=s=>document.querySelector(s);
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const S={m:A[P.get("m")]?P.get("m"):Object.keys(A)[0],d:P.get("d")||"all",l:/^(yi|he|en)$/.test(P.get("l"))?P.get("l"):"yi",v:P.get("v")==="s"?"s":"f",q:P.get("q")!=="0",a:P.get("a")||"",b:P.get("b")||"",g:/^(r|v|ro|vo)$/.test(P.get("g"))?P.get("g"):""};
const T={yi:{all:"גאנצע מסכת",sh:"⬇️ שיקן אלס PDF",pr:"🖨️ דרוקן",q:"מיט די פראגעס",s:"קורץ",f:"פול",back:"צוריק",ld:"מ׳לייגט צוזאם די דפים…",mk:"מ׳מאכט דעם PDF, בלאט",ok:"דער PDF איז גרייט.",dl:"דער PDF איז אראפגעלאדנט.",er:"עס האט זיך נישט געלאדנט. קוקט איבער דעם אינטערנעט און פרובירט נאכאמאל.",mis:"די דפים האבן זיך נישט געלאדנט און פעלן דא",gm:"גמרא",g0:"נאר Daf Bites",gr:"+ גמרא, ביאור און רש״י",gv:"+ ווילנער צורת הדף",gro:"נאר גמרא, ביאור און רש״י",gvo:"נאר ווילנער צורת הדף",gl:"וואס צו דרוקן",am:"עמוד",vl:"די צורת הדף לאדט",ve:"די צורת הדף איז נישט אראפגעקומען. קוקט איבער דעם אינטערנעט און פרובירט נאכאמאל.",rs:"רש״י",ep:"דער PDF האט זיך נישט געמאכט. פרובירט נאכאמאל, אדער קלויבט „דרוקן” און דארט „Save as PDF”.",ms:"מסכת",by:"נערך על ידי משנה שלי",qh:"🧠 פרוביר זיך",an:"ענטפערס",pg:"בלעטער",pg1:"בלאט",toc:"אינהאלט",fr:"פון",to:"ביז",nt:"צו דרוקן אדער אפהיטן א גאנצע מסכת, קלויבט „דרוקן” און דארט „Save as PDF”.",sub:"דער דף קלאר געמאכט",cc:[["סיכומים","קורץ און לאנג"],["ביאור משולב","צוזאמען מיטן דף"],["טשארטס","צו זען קלאר"],["צורת הדף","דער גאנצער דף"]],go:"📤 שיקן דעם PDF",df:"דף"},
he:{all:"כל המסכת",sh:"⬇️ שליחה כ־PDF",pr:"🖨️ הדפסה",q:"עם השאלות",s:"קצר",f:"מלא",back:"חזרה",ld:"אוספים את הדפים…",mk:"מכינים את ה־PDF, עמוד",ok:"ה־PDF מוכן.",dl:"ה־PDF ירד למכשיר.",er:"הדפים לא נטענו. בדקו את האינטרנט ונסו שוב.",mis:"הדפים האלה לא נטענו וחסרים כאן",gm:"גמרא",g0:"רק Daf Bites",gr:"+ גמרא, ביאור ורש״י",gv:"+ צורת הדף וילנא",gro:"רק גמרא, ביאור ורש״י",gvo:"רק צורת הדף וילנא",gl:"מה להדפיס",am:"עמוד",vl:"צורת הדף נטענת",ve:"צורת הדף לא ירדה. בדקו את האינטרנט ונסו שוב.",rs:"רש״י",ep:"ה־PDF לא נוצר. נסו שוב, או בחרו „הדפסה” ושם „שמירה כ־PDF”.",ms:"מסכת",by:"נערך על ידי משנה שלי",qh:"🧠 בחן את עצמך",an:"תשובות",pg:"עמודים",pg1:"עמוד",toc:"תוכן",fr:"מ־",to:"עד",nt:"להדפסה או לשמירה של מסכת שלמה בחרו „הדפסה” ושם „שמירה כ־PDF”.",sub:"הדף בבהירות",cc:[["סיכומים","קצר וארוך"],["ביאור משולב","יחד עם הדף"],["טבלאות","לראות בבירור"],["צורת הדף","הדף כולו"]],go:"📤 שליחת ה־PDF",df:"דף"},
en:{all:"Whole masechta",sh:"⬇️ Share as PDF",pr:"🖨️ Print",q:"With the questions",s:"Short",f:"Full",back:"Back",ld:"Putting the dafim together…",mk:"Making the PDF, page",ok:"The PDF is ready.",dl:"The PDF was downloaded.",er:"The dafim did not load. Check the internet and try again.",mis:"These dafim did not load and are missing here",gm:"Gemara",g0:"Daf Bites only",gr:"+ Gemara, biur and Rashi",gv:"+ Vilna tzuras hadaf",gro:"Only Gemara, biur and Rashi",gvo:"Only Vilna tzuras hadaf",gl:"What to print",am:"Amud",vl:"The tzuras hadaf is loading",ve:"The tzuras hadaf did not load. Check the internet and try again.",rs:"Rashi",ep:"The PDF was not made. Try again, or choose “Print” and there “Save as PDF”.",ms:"Maseches",by:"Prepared by My Mishna",qh:"🧠 Test yourself",an:"Answers",pg:"pages",pg1:"page",toc:"Contents",fr:"From",to:"to",nt:"To print or keep a whole masechta, choose “Print” and there “Save as PDF”.",sub:"The daf made clear",cc:[["Summaries","Short and long"],["Biur Meshulav","Together with the daf"],["Charts","See it clearly"],["Tzuras hadaf","The whole daf"]],go:"📤 Share the PDF",df:"Daf"}};
const LN={yi:"אידיש",he:"עברית",en:"English"};
let t,PDF=null,run=0;
function H(x){let o="";const a=[[400,"ת"],[300,"ש"],[200,"ר"],[100,"ק"],[90,"צ"],[80,"פ"],[70,"ע"],[60,"ס"],[50,"נ"],[40,"מ"],[30,"ל"],[20,"כ"],[10,"י"],[9,"ט"],[8,"ח"],[7,"ז"],[6,"ו"],[5,"ה"],[4,"ד"],[3,"ג"],[2,"ב"],[1,"א"]];while(x>=100){const p=a.find(p=>p[0]<=x);o+=p[1];x-=p[0]}if(x==15||x==16){o+=x==15?"טו":"טז";x=0}a.forEach(p=>{while(x>=p[0]){o+=p[1];x-=p[0]}});return o.length>1?o.slice(0,-1)+"״"+o.slice(-1):o+"׳"}
const lab=d=>{const v=parseInt(d),s=/[ab]$/.test(d)?d.slice(-1):"";return S.l==="en"?String(d):H(v)+(s?" ע״"+(s==="a"?"א":"ב"):"")};
const name=()=>S.l==="en"?A[S.m].en:A[S.m].he;
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const PN=n=>S.l==="en"?n:H(n);
function bar(){t=T[S.l];document.documentElement.lang=S.l;document.documentElement.dir=S.l==="en"?"ltr":"rtl";
 const o=(v,x,c)=>'<option value="'+v+'"'+(c?" selected":"")+'>'+x+'</option>',D=A[S.m].d;
 $("#bar").innerHTML='<a id="bk" href="'+(S.d==="all"?A[S.m].list:S.m+"-"+S.d)+({yi:"",he:".he",en:".en"})[S.l]+'.html">'+t.back+'</a>'+
 '<select id="sm">'+Object.keys(A).map(k=>o(k,S.l==="en"?A[k].en:A[k].he,k===S.m)).join("")+'</select>'+
 '<select id="sd">'+o("all",t.all,S.d==="all")+D.map(d=>o(d,t.df+" "+lab(d),d===S.d)).join("")+'</select>'+
 (S.d==="all"?'<label>'+t.fr+' <select id="sa">'+D.map(d=>o(d,lab(d),d===(S.a||D[0]))).join("")+'</select></label><label>'+t.to+' <select id="sb">'+D.map(d=>o(d,lab(d),d===(S.b||D[D.length-1]))).join("")+'</select></label>':'')+
 '<select id="sl">'+["yi","he","en"].map(k=>o(k,LN[k],k===S.l)).join("")+'</select><select id="sv">'+o("s",t.s,S.v==="s")+o("f",t.f,S.v==="f")+'</select><label><input type="checkbox" id="sq"'+(S.q?" checked":"")+'>'+t.q+'</label>'+
 '<select id="sg" aria-label="'+t.gl+'">'+[["",t.g0],["r",t.gr],["v",t.gv],["ro",t.gro],["vo",t.gvo]].map(k=>o(k[0],k[1],k[0]===S.g)).join("")+'</select>'+
 '<button class="p" id="sh" disabled>'+t.sh+'</button><button class="p" id="pr" disabled>'+t.pr+'</button><div id="msg" role="status"></div>';
 const ch=(id,f)=>{const e=$(id);if(e)e.onchange=()=>{f(e);start()}};
 ch("#sm",e=>{S.m=e.value;S.d=S.d==="all"?"all":A[S.m].d[0];S.a=S.b=""});ch("#sd",e=>{S.d=e.value;S.a=S.b=""});ch("#sa",e=>S.a=e.value);ch("#sb",e=>S.b=e.value);ch("#sl",e=>S.l=e.value);ch("#sv",e=>S.v=e.value);ch("#sq",e=>S.q=e.checked);ch("#sg",e=>S.g=e.value);
 $("#pr").onclick=()=>window.print();$("#sh").onclick=share}
const msg=x=>{const m=$("#msg");if(m)m.textContent=x};
async function get(d,gm){const u=gm?"gemara-"+(S.m==="arachin"?"":S.m+"-")+d+".html":S.m+"-"+d+({yi:"",he:".he",en:".en"})[S.l]+".html";for(let k=0;k<4;k++){try{const r=await fetch(u,k?{cache:"reload"}:{});if(r.ok){const x=new DOMParser().parseFromString(await r.text(),"text/html");if(x.querySelector(gm?"main .sg":"main h2"))return x}}catch(e){}await new Promise(z=>setTimeout(z,500*(k+1)))}throw new Error(u)}
// a wrapper that holds several blocks (.uf and the like) is opened, so every block can go in its own place
const BL=/(^| )(box|tw|mk|pic)( |$)/,open1=L=>L.flatMap(x=>!BL.test(x.getAttribute("class")||"")&&[...x.children].filter(c=>BL.test(c.getAttribute("class")||"")).length>1?open1([...x.children]):[x]);
function read(doc,d,di){
 const sec=[],m=doc.querySelector("main");let cur=null;
 for(const e of [...m.children]){if(e.tagName==="H2"){cur={h:e.textContent.trim(),b:[]};sec.push(cur)}
  else if(e.classList.contains("v-"+S.v)||(!e.classList.contains("v-s")&&!e.classList.contains("v-f")&&/\b(box|tw|mk|pic)\b/.test(e.className))){if(!cur){cur={h:"",b:[]};sec.push(cur)}
   const L=open1(/\bv-/.test(e.className)?[...e.children]:[e]);for(const x of L){if(x.tagName==="STYLE"||x.classList.contains("arr")||!(x.textContent.trim()||x.querySelector("svg")))continue;x.removeAttribute("style");x.querySelectorAll("[id]").forEach(y=>{if(!y.closest("svg"))y.removeAttribute("id")});x.querySelectorAll("a.dl,button,script").forEach(y=>y.remove());x.querySelectorAll("style").forEach(y=>{if(!y.closest("svg"))y.remove()});cur.b.push(x)}}}
 let Q=[];const sc=[...doc.scripts].map(x=>x.textContent).find(x=>/const Q=\[/.test(x));if(sc){const g=sc.match(/const Q=(\[[\s\S]*?\]);(?:window\.QK|const qz|let )/);try{Q=JSON.parse(g[1])}catch(e){}}
 return {d,sec:sec.filter(s=>s.b.length),Q,p:((doc.querySelector("header p")||{}).textContent||"").trim(),di}}
// ---- the daf itself: our Gemara with biur and Rashi, or the printed (Vilna) page
const ENDA=["berachos64","roshhashana35","taanis31","megillah32","moedkatan29","bechoros61","arachin34","temurah34"];
const sides=d=>/[ab]$/.test(d)?[d.slice(-1)]:ENDA.includes(S.m+d)?["a"]:["a","b"];
const amn=(d,s)=>t.df+" "+(S.l==="en"?parseInt(d)+s:H(parseInt(d))+" ע״"+(s==="a"?"א":"ב"));
let vlib=null;const vload=()=>vlib||(vlib=new Promise((ok,no)=>{if(window.MMDAF)return ok();const s=document.createElement("script");s.src="../js/pdfdaf.js?v=97294570";s.onload=()=>window.MMDAF?ok():no();s.onerror=()=>{vlib=null;s.remove();no()};document.head.appendChild(s)}));
async function vilna(d){await vload();const box=document.createElement("div"),o=[];box.style.cssText="position:absolute;left:-9999px;top:0;width:800px;visibility:hidden";document.body.appendChild(box);
 try{for(const s of sides(d)){await MMDAF.show(box,S.m,parseInt(d),[s],1);const c=box.querySelector("canvas");if(!c)throw new Error("vilna "+d+s);const u=await new Promise(z=>c.toBlob(z,"image/jpeg",.88)),im=new Image();im.src=URL.createObjectURL(u);urls.push(im.src);await im.decode();im.alt=amn(d,s);o.push([s,im]);c.width=c.height=0}}finally{box.remove()}return o}
let urls=[];
function vpages(D){for(const [s,im] of D.v){cur=amn(D.d,s);newPage();pg.classList.add("vp");inn.appendChild(im);pg.querySelector(".ft").innerHTML+=' · <span dir="ltr">shas.org · HebrewBooks.org · Moznaim</span>';y=HT}}
// one piece of Gemara with its biur, and the Rashi beside it. What does not fit goes on, on the next page
function gpages(D){const fresh=()=>{const g=document.createElement("div");g.className="gs";g.innerHTML='<div class="gg" lang="he" dir="rtl"></div><div class="gr" lang="he" dir="rtl"></div>';return g};
 const put=g=>{for(;;){const h=hOf(g,W);if(y+h<=HT){inn.appendChild(g);y+=h;return}
  if(HT-y<150&&y>0){newPage();continue}
  const c=fresh(),room=HT-y;let cut=0;mz().style.width=W+"px";mz().replaceChildren(g);const top=g.getBoundingClientRect().top;
  [0,1].forEach(i=>{const a=g.children[i],z=[...a.children];let k=z.length;while(k>0&&z[k-1].getBoundingClientRect().bottom-top>room-10)k--;while(k>0&&k<z.length&&z[k].className==="rb"&&z[k-1].className!=="rb")k--;if(k<z.length){cut=1;z.slice(k).forEach(e=>c.children[i].appendChild(e))}});
  if(!g.children[0].children.length&&!g.children[1].children.length){if([...inn.children].some(e=>!isH(e)&&e.className!=="band")){newPage();g=c;continue}
   // one single piece longer than a page: cut it between words
   [0,1].forEach(i=>{const e=c.children[i].firstChild;if(!e)return;const q=e.cloneNode(false),w=[...e.childNodes].flatMap(n=>n.nodeType===3?n.textContent.split(/(?<= )/).map(x=>document.createTextNode(x)):[n]);e.replaceChildren();g.children[i].appendChild(q);mz().replaceChildren(g);let j=0;while(j<w.length){q.appendChild(w[j]);if(g.getBoundingClientRect().height>room-10&&j){e.prepend(w[j]);j++;break}j++}w.slice(j).forEach(x=>e.appendChild(x));if(!e.childNodes.length)e.remove()});
   if(!g.textContent)throw new Error("gemara cut")}
  if(!cut){newPage();inn.appendChild(g);y+=h;return}
  inn.appendChild(g);y=HT;newPage();if(!c.textContent)return;g=c}};
 let n=0;for(const e of D.g.querySelector("main").children){if(e.tagName==="H2"){const h=document.createElement("div");h.className=n++?"h ab":"h";h.textContent=e.textContent.trim();cur=h.textContent.split(" · ")[0];const nx=e.nextElementSibling;head(h,nx?120:0);pg.querySelector(".hr").textContent=t.df+" "+lab(D.d);cur=t.df+" "+lab(D.d);continue}
  if(!e.classList.contains("sg"))continue;const g=fresh(),bm=e.querySelector(".bm"),G=g.children[0],R=g.children[1];const no=(e.querySelector(".n")||{}).textContent;
  if(bm&&bm.querySelector(".ln"))bm.querySelectorAll(".ln").forEach(l=>{const d=document.createElement("div");d.className="gl";const b=l.querySelector("b");if(b)d.appendChild(b.cloneNode(true));const x=[...l.children].find(c=>c.lang===S.l);if(x){const y=x.cloneNode(true);y.dir=S.l==="en"?"ltr":"rtl";d.appendChild(y)}G.appendChild(d)});
  else{const d=document.createElement("div");d.className="gl";const b=document.createElement("b");b.innerHTML=(e.querySelector(".g")||{innerHTML:""}).innerHTML;b.querySelectorAll(".n").forEach(x=>x.remove());d.appendChild(b);G.appendChild(d)}
  if(no&&G.firstChild){const s=document.createElement("span");s.className="no";s.textContent=no;G.firstChild.prepend(s)}
  const rr=e.querySelector(".r");if(rr)[...rr.children].forEach(c=>{if(c.lang&&c.lang!==S.l)return;const q=c.cloneNode(true);if(q.lang)q.dir=S.l==="en"?"ltr":"rtl";if(q.textContent.trim())R.appendChild(q)});
  if(!R.children.length)g.classList.add("nr");put(g)}}
// ---- pages
let B,pg,inn,y,pageNo,HT,cur;const W=744,GAP=12;
function newPage(){const carry=[];if(inn)while(inn.lastChild&&/^(h|band|qh)( |$)/.test(inn.lastChild.className)){carry.unshift(inn.lastChild);inn.lastChild.remove()}pageNo++;pg=document.createElement("div");pg.className="pg";pg.innerHTML='<div class="hd"><span>'+t.ms+" "+name()+'</span><span class="hr"></span></div><div class="in"></div><div class="ft"><b>'+PN(pageNo)+'</b><br>'+t.by+'</div>';pg.querySelector(".hr").textContent=cur||"";B.appendChild(pg);inn=pg.querySelector(".in");y=0;HT=954;carry.forEach(e=>{const h=hOf(e,W);inn.appendChild(e);y+=h})}
const SITE="https://mymishna.com",LK='<a class="site" dir="ltr" href="'+SITE+'">Mymishna.com</a>';
// ---- the cover
const ic=x=>'<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="#1d3e7a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+x+'</svg>';
const IC=[ic('<rect x="6" y="20" width="22" height="24" rx="3" fill="#fff"/><path d="M12 28h10M12 35h7"/><rect x="34" y="8" width="24" height="48" rx="3" fill="#fff"/><path d="M40 17h12M40 25h12M40 33h12M40 41h12M40 49h7" stroke="#c9971c"/>'),
 ic('<rect x="9" y="6" width="46" height="52" rx="4" fill="#fff"/><path d="M17 16h30M17 32h30M17 48h30" stroke-width="4.500"/><path d="M23 24h24M23 40h24" stroke="#c9971c"/>'),
 ic('<rect x="20" y="5" width="24" height="14" rx="4" fill="#fff"/><path d="M32 19v9M15 38v-10h34v10" stroke="#c9971c"/><rect x="4" y="38" width="22" height="18" rx="4" fill="#fff"/><rect x="38" y="38" width="22" height="18" rx="4" fill="#fff"/><path d="M10 47h10M44 47h10"/>'),
 ic('<rect x="8" y="4" width="48" height="56" rx="3" fill="#fff"/><path d="M15 12h34" stroke-width="4"/><rect x="24" y="20" width="16" height="25" fill="#1d3e7a" stroke="none"/><path d="M15 21h4M15 28h4M15 35h4M15 42h4M45 21h4M45 28h4M45 35h4M45 42h4M15 52h34" stroke="#c9971c"/>')];
const cover=L=>{const n=name(),z=n.length<6?168:n.length<9?136:n.length<11?112:96;return '<div class="cv"><i class="fr"></i><div class="ct"><div class="mh"><i></i><span>'+t.ms+'</span><i></i></div><div class="ms" style="font-size:'+z+'px">'+esc(n)+'</div><div class="dr">'+t.df+" "+lab(L[0])+(L.length>1?" – "+lab(L[L.length-1]):"")+'</div></div><div class="cm"><div class="sb">'+t.sub+'</div><div class="cg">'+t.cc.map((x,i)=>'<div class="cd">'+IC[i]+'<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div></div>').join("")+'</div></div><div class="cb"><div class="lg">'+LOGO+'</div><div class="bn"><div class="br">'+(S.l==="en"?"My Mishna":"משנה שלי")+'</div>'+LK+'</div></div></div>'};
const mz=()=>$("#mz");
// where the page really is now, so small differences never add up and run into the bottom line
const sync=()=>{const e=inn.lastElementChild;if(e)y=Math.max(y,e.getBoundingClientRect().bottom-inn.getBoundingClientRect().top+(parseFloat(getComputedStyle(e).marginBottom)||0))};
function hOf(el,w){const z=mz();z.style.width=w+"px";z.replaceChildren(el);const r=el.getBoundingClientRect().height,mb=parseFloat(getComputedStyle(el).marginBottom)||0,mt=parseFloat(getComputedStyle(el).marginTop)||0;return r+mb+mt}
function full(el){let h=hOf(el,W);if(y+h>HT&&HT-y>190){const z=split(el,HT-y,W);if(z){full(z[0]);newPage();return full(z[1])}h=hOf(el,W)}if(y+h>HT)newPage();inn.appendChild(el);y+=h;sync();return h}
function wrap(x,n){const w=document.createElement("div");w.className="b";w.appendChild(x);if(n){const s=document.createElement("span");s.className="no";s.textContent=n;const tg=x.classList.contains("box")?x:x.querySelector(".tt,.mkh")||null;if(tg)tg.prepend(s);else{const c=document.createElement("div");c.style.cssText="margin-bottom:3px";c.appendChild(s);w.prepend(c)}}return w}
const wide=x=>{const tb=x.querySelector&&x.querySelector("table");if(tb){const r=tb.rows[0];if(r&&r.cells.length>=5)return true;if(r&&r.cells.length===4&&tb.textContent.length>420)return true}if(x.classList.contains("mk")&&x.querySelectorAll(".mko").length>=4)return true;const s=x.querySelector&&x.querySelector("svg");if(s&&/\bpic\b/.test(x.className)){const v=(s.getAttribute("viewBox")||"").split(/[ ,]+/).map(Number);if(v[2]&&v[2]/v[3]>1.9)return true}return false};
// a long table may go on in the next column / page: the first part keeps what fits, the second has the top row again
function split(w,room,wd){const tb=w.querySelector("table");if(!tb||tb.rows.length<4)return null;const rows=[...tb.rows],c=w.cloneNode(true),ct=c.querySelector("table"),cr=[...ct.rows];let k=rows.length-1;const back=[];
 while(k>2){back.unshift(rows[k]);const par=rows[k].parentNode;rows[k].remove();back[0].__p=par;k--;if(hOf(w,wd)<=room)break}
 if(hOf(w,wd)>room||k<2){back.forEach(r=>r.__p.appendChild(r));return null}
 for(let i=1;i<=k;i++)cr[i].remove();const tt=c.querySelector(".tt");if(tt)tt.append(S.l==="en"?" (continued)":S.l==="he"?" (המשך)":" (המשך)");return [w,c]}
// a run of blocks in two columns, first column down and then the second; as even as can be
// more(): the next section, asked for when one column would stay much shorter than the other
const isH=e=>/^(h|qh)( |$)/.test(e.className),AMUD=/^(עמוד|Amud)\s/,AB=/^(עמוד ב|Amud Beis)/;
function flow(items,more){while(items.length){const hs=items.map(e=>hOf(e,366)),first=isH(items[0])&&hs[1]?hs[0]+hs[1]:hs[0];let room=HT-y;if(hs[0]>room&&room>190){const z=split(items[0],room,366);if(z){items=[...z,...items.slice(1)];continue}}if(first>room||(room<110&&hs.reduce((a,b)=>a+b,0)/2>room)){if(y>0){newPage();room=HT-y}}
  const fit=n=>{let best=null,tot=0,a=0;for(let i=0;i<n;i++)tot+=hs[i];for(let k=0;k<=n;k++){if(k)a+=hs[k-1];if(k&&k<n&&isH(items[k-1]))continue;const m=Math.max(a,tot-a);if(!best||m<best[0]-.5)best=[m,k,Math.abs(tot-2*a)]}return best};
  let n=items.length,f;while(n>1&&((f=fit(n))[0]>room||isH(items[n-1])))n--;if(n===1&&isH(items[0])&&items.length>1)n=2;f=fit(n);if(n===1)f=[hs[0],1,hs[0]];
  if(n===items.length&&more&&f[2]>150){const z=more();if(z){items=items.concat(z);continue}}
  let ord=null;if(n===items.length&&n>2&&f[2]>150&&!items.some(isH)){const tot=hs.reduce((a,b)=>a+b,0);let a=0,b=[f[0]-60];for(let k=0;k<=n;k++){if(k)a+=hs[k-1];for(let j=0;j<n;j++){if(!items[j].querySelector("svg,table"))continue;const x=j<k?a-hs[j]:a+hs[j],m=Math.max(x,tot-x);if(m<b[0])b=[m,k,j]}}
   if(b.length>1){const k=b[1],j=b[2],A1=[],A2=[];items.forEach((e,i)=>((i<k)!==(i===j)?A1:A2).push(e));ord=[...A1,...A2];f=[b[0],A1.length]}}
  if(ord)items=ord;
  const r=document.createElement("div");r.className="row";const c1=document.createElement("div"),c2=document.createElement("div");c1.className=c2.className="col";items.slice(0,f[1]).forEach(e=>c1.appendChild(e));items.slice(f[1],n).forEach(e=>c2.appendChild(e));r.append(c1,c2);inn.appendChild(r);y+=Math.min(f[0],HT-y)+0;sync();items=items.slice(n);
  if(items.length){const left=room-Math.max(...[c1,c2].map(c=>c.getBoundingClientRect().height));const a=c1.getBoundingClientRect().height,b=c2.getBoundingClientRect().height;const rm=(b<a?room-b:0);if(rm>210&&left>=0){const z=split(items[0],rm,366);if(z){c2.appendChild(z[0]);items=[z[1],...items.slice(1)]}}newPage()}}}
function head(el,next){next=Math.min(next,HT*.6);const h=hOf(el,W);if(y+h+next>HT&&y>0)newPage();const e=el;inn.appendChild(e);y+=h;sync()}
function daf(D,one){const fresh=()=>{if(y>0)newPage()};let at=0;cur=t.df+" "+lab(D.d);
 if(/v/.test(S.g)){if(inn&&!inn.children.length){pg.remove();pageNo--}inn=null;vpages(D);at=pageNo-D.v.length+1;if(S.g==="vo")return at;cur=t.df+" "+lab(D.d);inn=null;newPage()}
 if(/r/.test(S.g)){fresh();at=pageNo;const b=document.createElement("div");b.className="band";b.dataset.d=D.d;b.dataset.g=b.dataset.ab=1;b.innerHTML='<b>'+(one||S.g==="ro"?t.ms+" "+esc(name())+" · ":"")+t.df+" "+lab(D.d)+'</b><p>'+t.gro.replace(/^\S+ /,"")+'</p>';head(b,120);pg.querySelector(".hr").textContent=cur;gpages(D);if(S.g==="ro")return at;newPage()}
const bd=document.createElement("div");bd.className="band";bd.dataset.d=D.d;if(D.sec.some(x=>AB.test(x.h)))bd.dataset.ab=1;bd.innerHTML='<b>'+(one?t.ms+" "+esc(name())+" · ":"")+t.df+" "+lab(D.d)+'</b>'+(D.p?'<p>'+esc(D.p)+'</p>':'');
 const need=x=>{const w=wrap(x.cloneNode(true),1),h=hOf(w,wide(x)?W:366),tb=x.querySelector&&x.querySelector('table');return tb&&tb.rows.length>4?Math.min(h,200):h};head(bd,40+(D.sec[0]?need(D.sec[0].b[0]):0));const start=pageNo;pg.querySelector(".hr").textContent=cur;let n=0;
 const U=[],mkh=(c,x)=>{const h=document.createElement("div");h.className=c;h.textContent=x;U.push({k:"h",e:h})};
 D.sec.forEach((s,k)=>{if(s.h)mkh(k&&AB.test(s.h)?"h ab":"h",s.h);s.b.forEach(x=>{n++;const w=wide(x);U.push({k:w?"w":"n",e:wrap(x,n)})})});
 let ans=null;if(S.q&&D.Q.length){const ABC=S.l==="en"?["a","b","c","d","e"]:["א","ב","ג","ד","ה"],key=[];mkh("qh",t.qh);
  D.Q.forEach((q,i)=>{const o=q[1].slice(1),k=(i*3+D.di*5+1)%q[1].length;o.splice(k,0,q[1][0]);key.push((i+1)+"–"+ABC[k]);const e=document.createElement("div");e.className="b qq";e.innerHTML='<b>'+(i+1)+". "+q[0]+'</b>'+o.map((z,j)=>'<span>☐ '+ABC[j]+") "+z+'</span>').join("");U.push({k:"n",e})});
  ans=document.createElement("div");ans.className="an";ans.textContent=t.an+": "+key.join(" · ")}
 let i=0;const take=()=>{const r=[];while(i<U.length&&U[i].k==="n")r.push(U[i++].e);return r},more=()=>U[i]&&U[i].k==="h"&&!AMUD.test(U[i].e.textContent)&&U[i+1]&&U[i+1].k==="n"?[U[i++].e,...take()]:null;
 while(i<U.length){const u=U[i];if(u.k==="n")flow(take(),more);else{i++;if(u.k==="w")full(u.e);else{const x=U[i];let h=0;if(x){h=hOf(x.e,x.k==="w"?W:366);const tb=x.e.querySelector("table");if(tb&&tb.rows.length>4)h=Math.min(h,200)}head(u.e,h+4)}}}
 if(ans){if(y+30<=HT+6){inn.appendChild(ans);y+=30}else full(ans)}
 return at||[...B.children].indexOf(bd.closest(".pg"))+1}
async function start(){const me=++run;PDF=null;bar();msg(t.ld);B=$("#book");B.replaceChildren();document.title=t.ms+" "+name()+(S.d==="all"?"":" "+t.df+" "+lab(S.d))+" · משנה שלי";
 try{history.replaceState(null,"","?m="+S.m+"&d="+S.d+"&l="+S.l+"&v="+S.v+(S.q?"":"&q=0")+(S.g?"&g="+S.g:"")+(S.a?"&a="+S.a:"")+(S.b?"&b="+S.b:""))}catch(e){}
 try{let L=A[S.m].d;const all=S.d==="all";if(all){let a=Math.max(0,L.indexOf(S.a)),b=L.indexOf(S.b);if(b<0)b=L.length-1;if(b<a)b=a;L=L.slice(a,b+1)}else L=[S.d];
  const R=[],bad=[];for(let i=0;i<L.length;i+=6){const z=await Promise.all(L.slice(i,i+6).map((d,j)=>Promise.all([get(d),/r/.test(S.g)?get(d,1):0]).then(([x,g])=>{const o=read(x,d,i+j);o.g=g;return o}).catch(e=>{console.error(e);bad.push(d);return null})));if(me!==run)return;R.push(...z.filter(Boolean));if(all)msg(t.ld+" "+R.length+" / "+L.length)}
  if(!R.length)throw new Error("no daf "+bad);
  await Promise.race([document.fonts.ready.then(()=>Promise.all(["800 14px Heebo","400 14px Heebo",'400 14px "Noto Rashi Hebrew"','900 20px "Frank Ruhl Libre"'].map(f=>document.fonts.load(f,"אבג abc")))),new Promise(z=>setTimeout(z,4000))]).catch(()=>{});
  if(me!==run)return;
  urls.forEach(u=>URL.revokeObjectURL(u));urls=[];if(/v/.test(S.g))for(let i=0;i<R.length;i++){msg(t.vl+"… "+(i+1)+" / "+R.length);try{R[i].v=await vilna(R[i].d)}catch(e){console.error(e);if(me===run){msg(t.ve);window.READY=-1}return}if(me!==run)return}
  pageNo=0;cur="";inn=null;
  if(all){const c=document.createElement("div");c.className="pg";c.innerHTML=cover(L);B.appendChild(c);pageNo=1;
   newPage();const ip=document.createElement("div");ip.className="ip";ip.innerHTML='<span class="lg">'+LOGO+'</span><span class="t">'+(S.l==="en"?"My Mishna":"משנה שלי")+'</span><div class="u">'+LK+'</div><div class="qh">'+t.toc+'</div><div class="toc"></div>';inn.appendChild(ip);const toc=ip.querySelector(".toc");if(L.length>80)toc.classList.add("k");cur="";newPage();
   for(const D of R){const s=daf(D,false);const e=document.createElement("div");e.innerHTML='<b>'+t.df+" "+lab(D.d)+'</b><span>'+PN(s)+'</span>';toc.appendChild(e);if(R.indexOf(D)%8===7)await new Promise(z=>setTimeout(z))}}
  else{newPage();daf(R[0],true);const f=B.lastChild.querySelector(".ft");f.innerHTML+=' · '+LK}
  mz().replaceChildren();fitAll();tabs();scale();$("#sh").disabled=$("#pr").disabled=false;msg(B.children.length+" "+(B.children.length===1?t.pg1:t.pg)+(bad.length?". ⚠️ "+t.mis+": "+bad.map(lab).join(", "):"")+(all&&B.children.length>12?". "+t.nt:""));window.READY=B.children.length
 }catch(e){if(me===run){msg(t.er);window.READY=-1;console.error(e)}}}
// the corner of every page: "דף ו׳ עמוד א׳ – 1", – 2 … A page with two amudim on it goes by the later one
function tabs(){let d="",am="",gm=0,key="",n=0;document.querySelectorAll(".pg:not(.vp)").forEach(g=>{const c=g.querySelector(".hr");if(!c)return;
 g.querySelectorAll(".in .band,.in .h").forEach(e=>{if(e.classList.contains("band")){d=e.dataset.d;gm=+e.dataset.g||0;am=/[ab]$/.test(d)?d.slice(-1):e.dataset.ab?"a":""}else if(!/[ab]$/.test(d)){const m=e.textContent.match(/(?:^|· )(?:עמוד ([אב])|Amud (Aleph|Beis))/);if(m)am=m[1]==="ב"||m[2]==="Beis"?"b":"a"}});
 if(!d){c.textContent="";return}const k=d+am+gm;n=k===key?n+1:1;key=k;const v=parseInt(d);
 c.textContent=(gm?t.gm+" · ":"")+t.df+" "+(S.l==="en"?v:H(v))+(am?S.l==="en"?" Amud "+(am==="a"?"Aleph":"Beis"):" עמוד "+(am==="a"?"א׳":"ב׳"):"")+" – "+n})}
// last check: a page that is still too long (another phone, another font) is made a little smaller, so nothing runs into the page number
function fitAll(){const b=$("#book"),k=b.style.transform;b.style.transform="none";document.querySelectorAll(".pg:not(.vp) .in").forEach(n=>{const o=n.getBoundingClientRect();let m=0;[...n.children].forEach(e=>{m=Math.max(m,e.getBoundingClientRect().bottom)});const h=m-o.top;if(h>o.height){n.style.transformOrigin="top center";n.style.transform="scale("+(o.height/h).toFixed(4)+")"}});b.style.transform=k}
function scale(){const v=$("#view"),b=$("#book"),k=Math.min(1,(v.clientWidth-24)/816);b.style.width="816px";b.style.transform=k<1?"scale("+k+")":"";b.style.transformOrigin=document.documentElement.dir==="rtl"?"top right":"top left";b.style.height=k<1?(b.children.length*1070*k)+"px":"";b.style.marginInline=k<1?"0":"auto"}
addEventListener("resize",scale);
// ---- PDF file: every page as a sharp picture
function h2c(){return window.html2canvas?Promise.resolve(window.html2canvas):new Promise((ok,no)=>{const s=document.createElement("script");s.src="../js/html2canvas.min.js?v=1";s.onload=()=>ok(window.html2canvas);s.onerror=no;document.head.appendChild(s)})}
async function makePDF(){const f=await h2c(),pgs=[...document.querySelectorAll(".pg")],b=$("#book"),keep=b.style.transform;const im=[];b.style.transform="none";
 try{for(let i=0;i<pgs.length;i++){msg(t.mk+" "+(i+1)+" / "+pgs.length);const c=await f(pgs[i],{scale:2,backgroundColor:"#ffffff",logging:false,width:816,height:1056,windowWidth:900,scrollX:0,scrollY:0});const u=c.toDataURL("image/jpeg",.86);const o=pgs[i].getBoundingClientRect(),an=[...pgs[i].querySelectorAll("a.site")].map(a=>{const q=a.getBoundingClientRect(),X=v=>((v-o.left)*.75).toFixed(1),Y=v=>(792-(v-o.top)*.75).toFixed(1);return "<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect["+[X(q.left),Y(q.bottom),X(q.right),Y(q.top)].join(" ")+"]/A<</S/URI/URI("+SITE+")>>>>"}).join("");im.push({an,w:c.width,h:c.height,s:atob(u.slice(u.indexOf(",")+1))});c.width=c.height=0;await new Promise(z=>setTimeout(z))}}finally{b.style.transform=keep}
 const parts=[],off=[];let len=0;const add=s=>{const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i)&255;parts.push(u);len+=u.length},obj=(n,s)=>{off[n]=len;add(n+" 0 obj\n"+s+"\nendobj\n")};
 add("%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n");obj(1,"<</Type/Catalog/Pages 2 0 R>>");obj(2,"<</Type/Pages/Count "+im.length+"/Kids["+im.map((_,i)=>(3+i*3)+" 0 R").join(" ")+"]>>");
 im.forEach((x,i)=>{const n=3+i*3,c="q 612 0 0 792 0 0 cm /I Do Q";obj(n,"<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]"+(x.an?"/Annots["+x.an+"]":"")+"/Resources<</XObject<</I "+(n+1)+" 0 R>>>>/Contents "+(n+2)+" 0 R>>");obj(n+1,"<</Type/XObject/Subtype/Image/Width "+x.w+"/Height "+x.h+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+x.s.length+">>\nstream\n"+x.s+"\nendstream");obj(n+2,"<</Length "+c.length+">>\nstream\n"+c+"\nendstream")});
 const N=3+im.length*3,xr=len;add("xref\n0 "+N+"\n0000000000 65535 f \n"+Array.from({length:N-1},(_,i)=>String(off[i+1]).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<</Size "+N+"/Root 1 0 R>>\nstartxref\n"+xr+"\n%%EOF");
 return new Blob(parts,{type:"application/pdf"})}
const fn=()=>(A[S.m].en+(S.d==="all"?"":"-"+S.d)+({r:"-Gemara-Rashi",v:"-Vilna",ro:"-only-Gemara-Rashi",vo:"-only-Vilna"}[S.g]||"")+"-"+S.l+".pdf").replace(/ /g,"-");
async function share(){const b=$("#sh"),me=run;
 if(!PDF){b.disabled=true;try{const p=await makePDF();if(me!==run)return;PDF=new File([p],fn(),{type:"application/pdf"});window.PDFOUT=PDF}catch(e){console.error(e);msg(t.ep);b.disabled=false;return}b.disabled=false}
 const can=navigator.canShare&&navigator.canShare({files:[PDF]});
 if(can){try{await navigator.share({files:[PDF],title:document.title,text:document.title+"\n"+SITE});msg(t.ok);return}catch(e){if(e&&e.name==="AbortError"){msg(t.ok);return}if(e&&e.name==="NotAllowedError"){b.textContent=t.go;msg(t.ok);return}}}
 const a=document.createElement("a");a.href=URL.createObjectURL(PDF);a.download=PDF.name;document.body.appendChild(a);a.click();a.remove();msg(t.dl)}
start()})();
