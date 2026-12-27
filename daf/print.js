// Daf Bites as a PDF: one daf (share) or a whole masechta (print / save). print.html?m=beitzah&d=5&l=yi&v=f   d=all → whole masechta. Source: dafpdf/print.js
(function(){
const LOGO='<svg viewBox="0 0 512 512" aria-hidden="true"><path d="M96 150 L256 190 L256 400 L96 360z" fill="#faf6ee"/><path d="M416 150 L256 190 L256 400 L416 360z" fill="#fff3d8"/><rect x="252" y="188" width="8" height="212" fill="#9a7a2a"/><line x1="120" y1="185" x2="236" y2="215" stroke="#1d3e7a" stroke-width="7"/><line x1="276" y1="215" x2="392" y2="185" stroke="#e8731f" stroke-width="7"/><line x1="120" y1="215" x2="236" y2="245" stroke="#1d3e7a" stroke-width="7"/><line x1="276" y1="245" x2="392" y2="215" stroke="#e8731f" stroke-width="7"/><line x1="120" y1="245" x2="236" y2="275" stroke="#1d3e7a" stroke-width="7"/><line x1="276" y1="275" x2="392" y2="245" stroke="#e8731f" stroke-width="7"/><line x1="120" y1="275" x2="236" y2="305" stroke="#1d3e7a" stroke-width="7"/><line x1="276" y1="305" x2="392" y2="275" stroke="#e8731f" stroke-width="7"/><line x1="120" y1="305" x2="236" y2="335" stroke="#1d3e7a" stroke-width="7"/><line x1="276" y1="335" x2="392" y2="305" stroke="#e8731f" stroke-width="7"/><path d="M226 420 h60 l-30 50z" fill="#2e9e57"/></svg>';
const P=new URLSearchParams(location.search),A=window.DAFALL||{},$=s=>document.querySelector(s);
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const S={m:A[P.get("m")]?P.get("m"):Object.keys(A)[0],d:P.get("d")||"all",l:/^(yi|he|en)$/.test(P.get("l"))?P.get("l"):"yi",v:P.get("v")==="s"?"s":"f",q:P.get("q")!=="0",a:P.get("a")||"",b:P.get("b")||""};
const T={yi:{all:"גאנצע מסכת",sh:"⬇️ שיקן אלס PDF",pr:"🖨️ דרוקן",q:"מיט די פראגעס",s:"קורץ",f:"פול",back:"צוריק",ld:"מ׳לייגט צוזאם די דפים…",mk:"מ׳מאכט דעם PDF, בלאט",ok:"דער PDF איז גרייט.",dl:"דער PDF איז אראפגעלאדנט.",er:"עס האט זיך נישט געלאדנט. קוקט איבער דעם אינטערנעט און פרובירט נאכאמאל.",ms:"מסכת",by:"נערך על ידי משנה שלי",qh:"🧠 פרוביר זיך",an:"ענטפערס",pg:"בלעטער",pg1:"בלאט",toc:"אינהאלט",fr:"פון",to:"ביז",nt:"צו דרוקן אדער אפהיטן א גאנצע מסכת, קלויבט „דרוקן” און דארט „Save as PDF”.",sub:"דער דף קלאר געמאכט",tip:"פאר גרויס און קליין",go:"📤 שיקן דעם PDF",df:"דף"},
he:{all:"כל המסכת",sh:"⬇️ שליחה כ־PDF",pr:"🖨️ הדפסה",q:"עם השאלות",s:"קצר",f:"מלא",back:"חזרה",ld:"אוספים את הדפים…",mk:"מכינים את ה־PDF, עמוד",ok:"ה־PDF מוכן.",dl:"ה־PDF ירד למכשיר.",er:"הדפים לא נטענו. בדקו את האינטרנט ונסו שוב.",ms:"מסכת",by:"נערך על ידי משנה שלי",qh:"🧠 בחן את עצמך",an:"תשובות",pg:"עמודים",pg1:"עמוד",toc:"תוכן",fr:"מ־",to:"עד",nt:"להדפסה או לשמירה של מסכת שלמה בחרו „הדפסה” ושם „שמירה כ־PDF”.",sub:"הדף בבהירות",tip:"לגדולים ולקטנים",go:"📤 שליחת ה־PDF",df:"דף"},
en:{all:"Whole masechta",sh:"⬇️ Share as PDF",pr:"🖨️ Print",q:"With the questions",s:"Short",f:"Full",back:"Back",ld:"Putting the dafim together…",mk:"Making the PDF, page",ok:"The PDF is ready.",dl:"The PDF was downloaded.",er:"The dafim did not load. Check the internet and try again.",ms:"Maseches",by:"Prepared by My Mishna",qh:"🧠 Test yourself",an:"Answers",pg:"pages",pg1:"page",toc:"Contents",fr:"From",to:"to",nt:"To print or keep a whole masechta, choose “Print” and there “Save as PDF”.",sub:"The daf made clear",tip:"For adults and children",go:"📤 Share the PDF",df:"Daf"}};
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
 '<button class="p" id="sh" disabled>'+t.sh+'</button><button class="p" id="pr" disabled>'+t.pr+'</button><div id="msg" role="status"></div>';
 const ch=(id,f)=>{const e=$(id);if(e)e.onchange=()=>{f(e);start()}};
 ch("#sm",e=>{S.m=e.value;S.d=S.d==="all"?"all":A[S.m].d[0];S.a=S.b=""});ch("#sd",e=>{S.d=e.value;S.a=S.b=""});ch("#sa",e=>S.a=e.value);ch("#sb",e=>S.b=e.value);ch("#sl",e=>S.l=e.value);ch("#sv",e=>S.v=e.value);ch("#sq",e=>S.q=e.checked);
 $("#pr").onclick=()=>window.print();$("#sh").onclick=share}
const msg=x=>{const m=$("#msg");if(m)m.textContent=x};
async function get(d){const u=S.m+"-"+d+({yi:"",he:".he",en:".en"})[S.l]+".html";for(let k=0;k<3;k++){try{const r=await fetch(u);if(r.ok)return new DOMParser().parseFromString(await r.text(),"text/html")}catch(e){}await new Promise(z=>setTimeout(z,500*(k+1)))}throw new Error(u)}
function read(doc,d,di){
 const sec=[],m=doc.querySelector("main");let cur=null;
 for(const e of [...m.children]){if(e.tagName==="H2"){cur={h:e.textContent.trim(),b:[]};sec.push(cur)}
  else if(e.classList.contains("v-"+S.v)||(!e.classList.contains("v-s")&&!e.classList.contains("v-f")&&/\b(box|tw|mk|pic)\b/.test(e.className))){if(!cur){cur={h:"",b:[]};sec.push(cur)}
   const L=/\bv-/.test(e.className)?[...e.children]:[e];for(const x of L){if(x.classList.contains("arr")||!(x.textContent.trim()||x.querySelector("svg")))continue;x.removeAttribute("style");x.querySelectorAll("[id]").forEach(y=>{if(!y.closest("svg"))y.removeAttribute("id")});x.querySelectorAll("a.dl,button,script").forEach(y=>y.remove());cur.b.push(x)}}}
 let Q=[];const sc=[...doc.scripts].map(x=>x.textContent).find(x=>/const Q=\[/.test(x));if(sc){const g=sc.match(/const Q=(\[[\s\S]*?\]);(?:window\.QK|const qz|let )/);try{Q=JSON.parse(g[1])}catch(e){}}
 return {d,sec:sec.filter(s=>s.b.length),Q,p:((doc.querySelector("header p")||{}).textContent||"").trim(),di}}
// ---- pages
let B,pg,inn,y,pageNo,HT,cur;const W=744,GAP=12;
function newPage(){const carry=[];if(inn)while(inn.lastChild&&/^(h|band|qh)$/.test(inn.lastChild.className)){carry.unshift(inn.lastChild);inn.lastChild.remove()}pageNo++;pg=document.createElement("div");pg.className="pg";pg.innerHTML='<div class="hd"><span>'+t.ms+" "+name()+'</span><span class="hr"></span></div><div class="in"></div><div class="ft"><b>'+PN(pageNo)+'</b><br>'+t.by+'</div>';pg.querySelector(".hr").textContent=cur||"";B.appendChild(pg);inn=pg.querySelector(".in");y=0;HT=954;carry.forEach(e=>{const h=hOf(e,W);inn.appendChild(e);y+=h})}
const mz=()=>$("#mz");
function hOf(el,w){const z=mz();z.style.width=w+"px";z.replaceChildren(el);const r=el.getBoundingClientRect().height,mb=parseFloat(getComputedStyle(el).marginBottom)||0,mt=parseFloat(getComputedStyle(el).marginTop)||0;return r+mb+mt}
function full(el){let h=hOf(el,W);if(y+h>HT&&HT-y>190){const z=split(el,HT-y,W);if(z){full(z[0]);newPage();return full(z[1])}h=hOf(el,W)}if(y+h>HT)newPage();inn.appendChild(el);y+=h;return h}
function wrap(x,n){const w=document.createElement("div");w.className="b";w.appendChild(x);if(n){const s=document.createElement("span");s.className="no";s.textContent=n;const tg=x.classList.contains("box")?x:x.querySelector(".tt,.mkh")||null;if(tg)tg.prepend(s);else{const c=document.createElement("div");c.style.cssText="margin-bottom:3px";c.appendChild(s);w.prepend(c)}}return w}
const wide=x=>{const tb=x.querySelector&&x.querySelector("table");if(tb){const r=tb.rows[0];if(r&&r.cells.length>=5)return true;if(r&&r.cells.length===4&&tb.textContent.length>420)return true}if(x.classList.contains("mk")&&x.querySelectorAll(".mko").length>=4)return true;const s=x.querySelector&&x.querySelector("svg");if(s&&/\bpic\b/.test(x.className)){const v=(s.getAttribute("viewBox")||"").split(/[ ,]+/).map(Number);if(v[2]&&v[2]/v[3]>1.9)return true}return false};
// a long table may go on in the next column / page: the first part keeps what fits, the second has the top row again
function split(w,room,wd){const tb=w.querySelector("table");if(!tb||tb.rows.length<4)return null;const rows=[...tb.rows],c=w.cloneNode(true),ct=c.querySelector("table"),cr=[...ct.rows];let k=rows.length-1;const back=[];
 while(k>2){back.unshift(rows[k]);const par=rows[k].parentNode;rows[k].remove();back[0].__p=par;k--;if(hOf(w,wd)<=room)break}
 if(hOf(w,wd)>room||k<2){back.forEach(r=>r.__p.appendChild(r));return null}
 for(let i=1;i<=k;i++)cr[i].remove();const tt=c.querySelector(".tt");if(tt)tt.append(S.l==="en"?" (continued)":S.l==="he"?" (המשך)":" (המשך)");return [w,c]}
// a run of blocks in two columns, first column down and then the second; as even as can be
function flow(items){while(items.length){const hs=items.map(e=>hOf(e,366));let room=HT-y;if(hs[0]>room&&room>190){const z=split(items[0],room,366);if(z){items=[...z,...items.slice(1)];continue}}if(hs[0]>room||(room<110&&hs.reduce((a,b)=>a+b,0)/2>room)){if(y>0){newPage();room=HT-y}}
  const fit=n=>{let best=null,tot=0,a=0;for(let i=0;i<n;i++)tot+=hs[i];for(let k=0;k<=n;k++){if(k)a+=hs[k-1];const m=Math.max(a,tot-a);if(!best||m<best[0]-.5)best=[m,k]}return best};
  let n=items.length,f;while(n>1&&(f=fit(n))[0]>room)n--;f=fit(n);if(n===1)f=[hs[0],1];
  const r=document.createElement("div");r.className="row";const c1=document.createElement("div"),c2=document.createElement("div");c1.className=c2.className="col";items.slice(0,f[1]).forEach(e=>c1.appendChild(e));items.slice(f[1],n).forEach(e=>c2.appendChild(e));r.append(c1,c2);inn.appendChild(r);y+=Math.min(f[0],HT-y)+0;items=items.slice(n);
  if(items.length){const left=room-Math.max(...[c1,c2].map(c=>c.getBoundingClientRect().height));const a=c1.getBoundingClientRect().height,b=c2.getBoundingClientRect().height;const rm=(b<a?room-b:0);if(rm>210&&left>=0){const z=split(items[0],rm,366);if(z){c2.appendChild(z[0]);items=[z[1],...items.slice(1)]}}newPage()}}}
function head(el,next){next=Math.min(next,HT*.6);const h=hOf(el,W);if(y+h+next>HT&&y>0)newPage();const e=el;inn.appendChild(e);y+=h}
function daf(D,one){cur=t.df+" "+lab(D.d);const bd=document.createElement("div");bd.className="band";bd.innerHTML='<b>'+(one?t.ms+" "+esc(name())+" · ":"")+t.df+" "+lab(D.d)+'</b>'+(D.p?'<p>'+esc(D.p)+'</p>':'');
 const need=x=>{const w=wrap(x.cloneNode(true),1),h=hOf(w,wide(x)?W:366),tb=x.querySelector&&x.querySelector('table');return tb&&tb.rows.length>4?Math.min(h,200):h};head(bd,40+(D.sec[0]?need(D.sec[0].b[0]):0));const start=pageNo;pg.querySelector(".hr").textContent=cur;let n=0;
 D.sec.forEach(s=>{if(s.h){const h=document.createElement("div");h.className="h";h.textContent=s.h;head(h,need(s.b[0])+4)}
  let run=[];const fl=()=>{if(run.length){flow(run);run=[]}};s.b.forEach(x=>{n++;const w=wrap(x,n);if(wide(x)){fl();full(w)}else run.push(w)});fl()});
 if(S.q&&D.Q.length){const AB=S.l==="en"?["a","b","c","d","e"]:["א","ב","ג","ד","ה"],key=[];const h=document.createElement("div");h.className="qh";h.textContent=t.qh;head(h,90);
  flow(D.Q.map((q,i)=>{const o=q[1].slice(1),k=(i*3+D.di*5+1)%q[1].length;o.splice(k,0,q[1][0]);key.push((i+1)+"–"+AB[k]);const e=document.createElement("div");e.className="b qq";e.innerHTML='<b>'+(i+1)+". "+q[0]+'</b>'+o.map((z,j)=>'<span>☐ '+AB[j]+") "+z+'</span>').join("");return e}));
  const a=document.createElement("div");a.className="an";a.textContent=t.an+": "+key.join(" · ");if(y+22<=HT+16){inn.appendChild(a);y+=30}else full(a)}
 return [...B.children].indexOf(bd.closest(".pg"))+1}
async function start(){const me=++run;PDF=null;bar();msg(t.ld);B=$("#book");B.replaceChildren();document.title=t.ms+" "+name()+(S.d==="all"?"":" "+t.df+" "+lab(S.d))+" · משנה שלי";
 try{history.replaceState(null,"","?m="+S.m+"&d="+S.d+"&l="+S.l+"&v="+S.v+(S.q?"":"&q=0")+(S.a?"&a="+S.a:"")+(S.b?"&b="+S.b:""))}catch(e){}
 try{let L=A[S.m].d;const all=S.d==="all";if(all){let a=Math.max(0,L.indexOf(S.a)),b=L.indexOf(S.b);if(b<0)b=L.length-1;if(b<a)b=a;L=L.slice(a,b+1)}else L=[S.d];
  const R=[];for(let i=0;i<L.length;i+=6){const z=await Promise.all(L.slice(i,i+6).map((d,j)=>get(d).then(x=>read(x,d,i+j))));if(me!==run)return;R.push(...z);if(all)msg(t.ld+" "+R.length+" / "+L.length)}
  await Promise.race([document.fonts.ready.then(()=>Promise.all(["800 14px Heebo","400 14px Heebo",'900 20px "Frank Ruhl Libre"'].map(f=>document.fonts.load(f,"אבג abc")))),new Promise(z=>setTimeout(z,4000))]).catch(()=>{});
  if(me!==run)return;pageNo=0;cur="";inn=null;
  if(all){const c=document.createElement("div");c.className="pg";c.innerHTML='<div class="cv"><div class="lg">'+LOGO+'</div><div class="br">'+(S.l==="en"?"My Mishna":"משנה שלי")+'</div><div class="ln">'+t.ms+'</div><div class="ms">'+esc(name())+'</div><div class="sb">'+t.sub+'</div><div class="ln">'+t.df+" "+lab(L[0])+(L.length>1?" – "+lab(L[L.length-1]):"")+'</div><div class="ln" style="margin-top:50px;font-size:17px">'+t.tip+'</div></div>';B.appendChild(c);pageNo=1;
   newPage();const ip=document.createElement("div");ip.className="ip";ip.innerHTML='<span class="lg">'+LOGO+'</span><span class="t">'+(S.l==="en"?"My Mishna":"משנה שלי")+'</span><div class="u" dir="ltr">Mymishna.com</div><div class="qh">'+t.toc+'</div><div class="toc"></div>';inn.appendChild(ip);const toc=ip.querySelector(".toc");if(L.length>80)toc.classList.add("k");cur="";newPage();
   for(const D of R){const s=daf(D,false);const e=document.createElement("div");e.innerHTML='<b>'+t.df+" "+lab(D.d)+'</b><span>'+PN(s)+'</span>';toc.appendChild(e);if(R.indexOf(D)%8===7)await new Promise(z=>setTimeout(z))}}
  else{newPage();daf(R[0],true);const f=B.lastChild.querySelector(".ft");f.innerHTML+=' · <span dir="ltr">Mymishna.com</span>'}
  mz().replaceChildren();scale();$("#sh").disabled=$("#pr").disabled=false;msg(B.children.length+" "+(B.children.length===1?t.pg1:t.pg)+(all&&B.children.length>12?". "+t.nt:""));window.READY=B.children.length
 }catch(e){if(me===run){msg(t.er);window.READY=-1;console.error(e)}}}
function scale(){const v=$("#view"),b=$("#book"),k=Math.min(1,(v.clientWidth-24)/816);b.style.width="816px";b.style.transform=k<1?"scale("+k+")":"";b.style.transformOrigin=document.documentElement.dir==="rtl"?"top right":"top left";b.style.height=k<1?(b.children.length*1070*k)+"px":"";b.style.marginInline=k<1?"0":"auto"}
addEventListener("resize",scale);
// ---- PDF file: every page as a sharp picture
function h2c(){return window.html2canvas?Promise.resolve(window.html2canvas):new Promise((ok,no)=>{const s=document.createElement("script");s.src="../js/html2canvas.min.js";s.onload=()=>ok(window.html2canvas);s.onerror=no;document.head.appendChild(s)})}
async function makePDF(){const f=await h2c(),pgs=[...document.querySelectorAll(".pg")],b=$("#book"),keep=b.style.transform;const im=[];b.style.transform="none";
 try{for(let i=0;i<pgs.length;i++){msg(t.mk+" "+(i+1)+" / "+pgs.length);const c=await f(pgs[i],{scale:2,backgroundColor:"#ffffff",logging:false,width:816,height:1056,windowWidth:900,scrollX:0,scrollY:0});const u=c.toDataURL("image/jpeg",.86);im.push({w:c.width,h:c.height,s:atob(u.slice(u.indexOf(",")+1))});c.width=c.height=0;await new Promise(z=>setTimeout(z))}}finally{b.style.transform=keep}
 const parts=[],off=[];let len=0;const add=s=>{const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i)&255;parts.push(u);len+=u.length},obj=(n,s)=>{off[n]=len;add(n+" 0 obj\n"+s+"\nendobj\n")};
 add("%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n");obj(1,"<</Type/Catalog/Pages 2 0 R>>");obj(2,"<</Type/Pages/Count "+im.length+"/Kids["+im.map((_,i)=>(3+i*3)+" 0 R").join(" ")+"]>>");
 im.forEach((x,i)=>{const n=3+i*3,c="q 612 0 0 792 0 0 cm /I Do Q";obj(n,"<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Resources<</XObject<</I "+(n+1)+" 0 R>>>>/Contents "+(n+2)+" 0 R>>");obj(n+1,"<</Type/XObject/Subtype/Image/Width "+x.w+"/Height "+x.h+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+x.s.length+">>\nstream\n"+x.s+"\nendstream");obj(n+2,"<</Length "+c.length+">>\nstream\n"+c+"\nendstream")});
 const N=3+im.length*3,xr=len;add("xref\n0 "+N+"\n0000000000 65535 f \n"+Array.from({length:N-1},(_,i)=>String(off[i+1]).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<</Size "+N+"/Root 1 0 R>>\nstartxref\n"+xr+"\n%%EOF");
 return new Blob(parts,{type:"application/pdf"})}
const fn=()=>(A[S.m].en+(S.d==="all"?"":"-"+S.d)+"-"+S.l+".pdf").replace(/ /g,"-");
async function share(){const b=$("#sh"),me=run;
 if(!PDF){b.disabled=true;try{const p=await makePDF();if(me!==run)return;PDF=new File([p],fn(),{type:"application/pdf"});window.PDFOUT=PDF}catch(e){console.error(e);msg(t.er);b.disabled=false;return}b.disabled=false}
 const can=navigator.canShare&&navigator.canShare({files:[PDF]});
 if(can){try{await navigator.share({files:[PDF],title:document.title});msg(t.ok);return}catch(e){if(e&&e.name==="AbortError"){msg(t.ok);return}if(e&&e.name==="NotAllowedError"){b.textContent=t.go;msg(t.ok);return}}}
 const a=document.createElement("a");a.href=URL.createObjectURL(PDF);a.download=PDF.name;document.body.appendChild(a);a.click();a.remove();msg(t.dl)}
start()})();
