// סדר הלימוד – a daily learning plan per profile, with Jewish date, morning greeting and a to-do list
(function(){
const PK="mish-plan-v1";
const T={
 yi:{btn:"📅 טאג־טעגליכער לימוד",set:"📅 שטעל איין דיין לימוד",mas:"מסכתא",pace:"וויפיל יעדן טאג",pm:"איין משנה א טאג",p2:"צוויי משניות א טאג",pp:"איין פרק א טאג",from:"אנהייבן פון",perek:"פרק",mishna:"משנה",shab:"נישט לערנען קיין נייעס אום שבת",save:"היטן",cancel:"צוריק",remove:"אויסמעקן דעם פלאן",
  gm:"גוט מארגן",ga:"גוט נאכמיטאג",ge:"גוט אוונט",today:"היינט",learn:"לערן היינט",rev:"חזר׳ן נעכטיגס",go:"גיי",done:"✓ געלערנט",fin:"🎉 דו האסט פארענדיגט די מסכתא! מזל טוב!",shabbos:"שבת קודש – קיין נייעס היינט. חזר׳ט די וואך!",nodo:"נאכנישט קיין לימוד – שטעל איין א פלאן",start:"לאמיר לערנען!",later:"שפעטער",of:"פון",edit:"ענדערן",prog:"געלערנט",week:"חזרה פון דער וואך",wk:"📆 די וואך",par:"פרשת",cl:"ליכט־צינדן"},
 he:{btn:"📅 לימוד יומי",set:"📅 קבע את הלימוד שלך",mas:"מסכת",pace:"כמה בכל יום",pm:"משנה אחת ליום",p2:"שתי משניות ליום",pp:"פרק אחד ליום",from:"להתחיל מ",perek:"פרק",mishna:"משנה",shab:"לא ללמוד חדש בשבת",save:"שמור",cancel:"חזור",remove:"מחק את התוכנית",
  gm:"בוקר טוב",ga:"צהריים טובים",ge:"ערב טוב",today:"היום",learn:"ללמוד היום",rev:"לחזור על אתמול",go:"לך",done:"✓ נלמד",fin:"🎉 סיימת את המסכת! מזל טוב!",shabbos:"שבת קודש – אין לימוד חדש היום. חזרו על השבוע!",nodo:"עדיין אין תוכנית – קבע לימוד",start:"בואו נלמד!",later:"אחר כך",of:"מתוך",edit:"שנה",prog:"נלמדו",week:"חזרה על השבוע",wk:"📆 השבוע",par:"פרשת",cl:"הדלקת נרות"},
 en:{btn:"📅 Daily learning",set:"📅 Set your learning plan",mas:"Masechta",pace:"How much each day",pm:"One mishna a day",p2:"Two mishnayos a day",pp:"One perek a day",from:"Start from",perek:"Perek",mishna:"Mishna",shab:"No new learning on Shabbos",save:"Save",cancel:"Back",remove:"Delete this plan",
  gm:"Good morning",ga:"Good afternoon",ge:"Good evening",today:"Today",learn:"Learn today",rev:"Review yesterday",go:"Go",done:"✓ Learned",fin:"🎉 You finished the masechta! Mazel tov!",shabbos:"Shabbos Kodesh – nothing new today. Review the week!",nodo:"No plan yet – set your learning",start:"Let's learn!",later:"Later",of:"of",edit:"Change",prog:"learned",week:"Review of the week",wk:"📆 This week",par:"Parshas",cl:"Candles"}};
const NM={berachos:["Berachos","ברכות","ברכות"],pesachim:["Pesachim","פסחים","פסחים"],shekalim:["Shekalim","שקלים","שקלים"],yoma:["Yoma","יומא","יומא"],beitzah:["Beitzah","ביצה","ביצה"],roshhashana:["Rosh Hashana","ראש השנה","ראש השנה"],taanis:["Taanis","תענית","תענית"],megillah:["Megillah","מגילה","מגילה"],moedkatan:["Moed Katan","מועד קטן","מועד קטן"],chagigah:["Chagigah","חגיגה","חגיגה"],kesubos:["Kesubos","כתובות","כתובות"],nedarim:["Nedarim","נדרים","נדרים"],yevamos:["Yevamos","יבמות","יבמות"],sukkah:["Sukkah","סוכה","סוכה"],eruvin:["Eruvin","עירובין","עירובין"],shabbos:["Shabbos","שבת","שבת"]};
const HL=n=>({1:"א",2:"ב",3:"ג",4:"ד",5:"ה",6:"ו",7:"ז",8:"ח",9:"ט",10:"י",11:"יא",12:"יב",13:"יג",14:"יד",15:"טו",16:"טז",17:"יז",18:"יח",19:"יט",20:"כ",21:"כא",22:"כב",23:"כג",24:"כד"})[n]||n;
const CUR=()=>{try{return {lang:lang,mas:mas}}catch(e){return {lang:"yi",mas:"yevamos"}}};
const L=()=>T[CUR().lang]||T.yi, LI=()=>({en:0,he:1,yi:2})[CUR().lang];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const prof=()=>{try{const s=JSON.parse(localStorage.getItem("mish-kids-v1")||"{}");const k=(s.kids||[]).find(k=>k.id===s.active);return k?{id:k.id,name:k.name}:{id:"_",name:""}}catch(e){return {id:"_",name:""}}};
const all=()=>{try{return JSON.parse(localStorage.getItem(PK))||{}}catch(e){return {}}};
const getP=()=>all()[prof().id]||null;
const setP=p=>{const a=all();if(p)a[prof().id]=p;else delete a[prof().id];try{localStorage.setItem(PK,JSON.stringify(a))}catch(e){}};
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const parse=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const seq=m=>{const out=[],T0=(window.TXT||{})[m]||{};Object.keys(T0).map(Number).sort((a,b)=>a-b).forEach(c=>(T0[c]||[]).forEach((_,i)=>out.push([c,i+1])));return out};
const perakim=m=>Object.keys((window.TXT||{})[m]||{}).map(Number).sort((a,b)=>a-b);
function jdate(d){try{return new Intl.DateTimeFormat(CUR().lang==="en"?"en-u-ca-hebrew":"he-u-ca-hebrew",{day:"numeric",month:"long",year:"numeric"}).format(d)}catch(e){return ""}}
function wkday(d){try{return new Intl.DateTimeFormat(CUR().lang==="en"?"en":"he",{weekday:"long"}).format(d)}catch(e){return ""}}
// number of learning days from start up to (not including) day d
function nDays(p,d){let n=0;const s=parse(p.start);for(let x=new Date(s);x<d;x.setDate(x.getDate()+1)){if(p.shab&&x.getDay()===6)continue;n++}return n}
function itemFor(p,idx){ // idx-th learning day → list of [c,m] (or perek)
 if(idx<0)return null;
 if(p.pace==="p"){const P=perakim(p.mas),i=P.indexOf(p.from[0])+idx;if(i>=P.length)return null;return {perek:P[i],list:seq(p.mas).filter(x=>x[0]===P[i])}}
 const S=seq(p.mas),b=Math.max(0,S.findIndex(x=>x[0]===p.from[0]&&x[1]===p.from[1])),k=p.pace==="2"?2:1,st=b+idx*k;if(st>=S.length)return null;return {list:S.slice(st,st+k)}}
function label(p,it){if(!it)return "";const li=LI(),mn=NM[p.mas][li];
 if(it.perek)return mn+" – "+L().perek+" "+(li?HL(it.perek):it.perek);
 return mn+" "+it.list.map(([c,m])=>li?HL(c)+":"+HL(m):c+":"+m).join(", ")}
function today(){const p=getP();if(!p)return null;const d=new Date();d.setHours(0,0,0,0);const isShab=p.shab&&d.getDay()===6;const n=nDays(p,d);
 const it=isShab?null:itemFor(p,n),prev=itemFor(p,n-1);return {p,d,isShab,n,it,prev,fin:!isShab&&!it&&n>0,key:ymd(d)}}
function go(mm,c,m){const cur=CUR().mas;const doIt=()=>{const el=document.getElementById(m?"m"+c+"-"+m:"p"+c)||document.getElementById("m"+c+"-1");if(el)el.scrollIntoView({behavior:"smooth",block:"start"})};
 if(cur!==mm){const b=document.querySelector('[data-mas="'+mm+'"]');if(b)b.click();setTimeout(doIt,500)}else doIt()}
// ---- this week's parsha & candle lighting (Hebcal), cached per day ----
let PAR=null;
function loadParsha(){try{const c=JSON.parse(localStorage.getItem("mish-parsha")||"null");if(c&&c.day===ymd(new Date())){PAR=c;return}}catch(e){}
 if(!/^https?:/.test(location.protocol))return;
 fetch("https://www.hebcal.com/shabbat?cfg=json&geonameid=5128581&M=on&lg=he").then(r=>r.json()).then(j=>{const it=j.items||[];const pa=it.find(x=>x.category==="parashat");const cl=it.find(x=>x.category==="candles");
  PAR={day:ymd(new Date()),he:pa?(pa.hebrew||pa.title):"",en:pa?pa.title:"",cl:cl?cl.date:""};try{localStorage.setItem("mish-parsha",JSON.stringify(PAR))}catch(e){}render()}).catch(()=>{})}
function parLine(){if(!PAR||!PAR.he)return "";const t=L(),en=CUR().lang==="en";let s=en?PAR.en:PAR.he;let cl="";if(PAR.cl){try{const d=new Date(PAR.cl);cl=" · 🕯️ "+t.cl+" "+new Intl.DateTimeFormat(en?"en":"he",{weekday:"short"}).format(d)+" "+d.toLocaleTimeString(en?"en-US":"he-IL",{hour:"numeric",minute:"2-digit"})}catch(e){}}return s+cl}
// ---- week screen ----
function weekDlg(){css();const x=today();if(!x)return;const t=L(),li=LI(),p=x.p;const d0=new Date(x.d);d0.setDate(d0.getDate()-d0.getDay());
 const dlg=document.createElement("div");dlg.id="planDlg";dlg.dir=CUR().lang==="en"?"ltr":"rtl";let rows="";
 for(let i=0;i<7;i++){const d=new Date(d0);d.setDate(d0.getDate()+i);const k=ymd(d),isT=k===x.key,before=d<parse(p.start);const sh=p.shab&&d.getDay()===6;const n=nDays(p,d);
  const it=(before||sh)?null:itemFor(p,n),st=(p.done||{})[k]||{};
  const txt=before?"–":sh?t.shabbos:it?label(p,it):t.fin;
  rows+='<div style="display:flex;gap:10px;align-items:center;padding:8px 10px;margin:6px 0;border-radius:12px;border:'+(isT?"2px solid #1d3e7a":"1px solid #eadfc4")+';background:'+(isT?"#eef3fc":"#fff")+'"><div style="min-width:86px"><b>'+E(wkday(d))+'</b><div style="font-size:12px;color:#7a6a45">'+E(jdate(d).replace(/\s*\d{4}$/,"").replace(/\s*[א-ת״׳"']+$/,m=>/תש/.test(m)?"":m))+'</div></div><div style="flex:1;font-weight:600">'+E(txt)+'</div><div style="font-size:18px">'+(st.learn?"✅":(d<x.d&&it?"⬜":""))+'</div></div>'}
 dlg.innerHTML='<div class="pd"><h3>'+E(t.wk)+'</h3>'+(parLine()?'<div style="color:#7a5a1e;font-weight:700;margin-bottom:6px">📜 '+E(parLine())+'</div>':'')+rows+'<div class="bt"><button class="pri" id="wClose">'+E(t.cancel)+'</button></div></div>';
 document.body.appendChild(dlg);dlg.querySelector("#wClose").onclick=()=>dlg.remove();dlg.onclick=e=>{if(e.target===dlg)dlg.remove()}}
function css(){if(document.getElementById("planCss"))return;const s=document.createElement("style");s.id="planCss";s.textContent=`
#todayCard{margin:10px auto 14px;max-width:760px;background:linear-gradient(180deg,#fffaf0,#fff);border:2px solid #e2cf9e;border-radius:16px;padding:12px 16px;font-family:Heebo,sans-serif;box-shadow:0 3px 14px #0001}
#todayCard .tc-h{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}#todayCard .tc-g{font-weight:800;font-size:18px;color:#1d3e7a}#todayCard .tc-d{font-size:13.5px;color:#7a6a45}
#todayCard .tc-row{display:flex;align-items:center;gap:10px;margin-top:8px;padding:8px 10px;border-radius:12px;background:#fff;border:1px solid #eadfc4}
#todayCard .tc-row.dn{opacity:.6;text-decoration:line-through}#todayCard input{width:22px;height:22px;accent-color:#2e7d32}
#todayCard .tc-t{flex:1;font-weight:700;font-size:15.5px}#todayCard .tc-k{font-size:12px;color:#8a7a55;display:block;font-weight:600}
#todayCard button{border:0;border-radius:10px;padding:6px 12px;font-weight:700;cursor:pointer}#todayCard .go{background:#1d3e7a;color:#fff}#todayCard .ed{background:none;color:#1d3e7a;text-decoration:underline;font-size:13px}
#todayCard .bar{height:6px;background:#eee3c8;border-radius:4px;margin-top:10px;overflow:hidden}#todayCard .bar i{display:block;height:100%;background:#43a047}
#planDlg,#morningDlg{position:fixed;inset:0;background:#0006;z-index:100001;display:flex;align-items:center;justify-content:center;padding:12px}
#planDlg .pd,#morningDlg .pd{background:#fffdf7;border-radius:16px;padding:16px 18px;width:min(440px,100%);max-height:92vh;overflow:auto;font-family:Heebo,sans-serif;box-shadow:0 12px 40px #0004}
.pd h3{margin:0 0 10px;color:#1d3e7a}.pd label{display:block;font-weight:700;margin:10px 0 4px}.pd select{width:100%;padding:8px;border-radius:10px;border:1px solid #cfc2a2;font:15px Heebo,sans-serif}
.pd .r{display:flex;gap:8px}.pd .chk{display:flex;gap:8px;align-items:center;font-weight:600;margin-top:12px}.pd .bt{display:flex;gap:8px;margin-top:16px;flex-wrap:wrap}
.pd .bt button{flex:1;padding:10px;border-radius:12px;border:2px solid #1d3e7a;background:#fff;color:#1d3e7a;font-weight:800;cursor:pointer}.pd .bt .pri{background:#1d3e7a;color:#fff}
.pd .rm{flex-basis:100%;border-color:#c62828!important;color:#c62828!important;font-size:13px;padding:6px!important}
#planBtn{display:block;width:100%;margin:6px 0;padding:10px;border-radius:12px;border:2px solid #2e7d32;background:#eef7ee;color:#2e7d32;font:800 15px Heebo,sans-serif;cursor:pointer}
@media print{#todayCard,#planBtn,#planDlg,#morningDlg{display:none!important}}`;document.head.appendChild(s)}
function setupDlg(){css();const t=L(),li=LI(),p=getP()||{mas:CUR().mas,pace:"m",from:[1,1],shab:true,start:ymd(new Date())};
 const d=document.createElement("div");d.id="planDlg";d.dir=CUR().lang==="en"?"ltr":"rtl";
 const masOpts=Object.keys(NM).filter(m=>seq(m).length).map(m=>'<option value="'+m+'"'+(m===p.mas?" selected":"")+'>'+NM[m][li]+'</option>').join("");
 d.innerHTML='<div class="pd"><h3>'+E(t.set)+(prof().name?" – "+E(prof().name):"")+'</h3><label>'+E(t.mas)+'</label><select id="pMas">'+masOpts+'</select><label>'+E(t.pace)+'</label><select id="pPace"><option value="m">'+E(t.pm)+'</option><option value="2">'+E(t.p2)+'</option><option value="p">'+E(t.pp)+'</option></select><label>'+E(t.from)+'</label><div class="r"><select id="pC"></select><select id="pM"></select></div><div class="chk"><input type="checkbox" id="pShab"'+(p.shab?" checked":"")+'><span>'+E(t.shab)+'</span></div><div class="bt"><button class="pri" id="pSave">'+E(t.save)+'</button><button id="pCan">'+E(t.cancel)+'</button>'+(getP()?'<button class="rm" id="pDel">'+E(t.remove)+'</button>':'')+'</div></div>';
 document.body.appendChild(d);const $=s=>d.querySelector(s);$("#pPace").value=p.pace;
 const fill=()=>{const m=$("#pMas").value,P=perakim(m);$("#pC").innerHTML=P.map(c=>'<option value="'+c+'">'+E(t.perek)+" "+(li?HL(c):c)+'</option>').join("");if(m===p.mas)$("#pC").value=p.from[0];fillM()};
 const fillM=()=>{const m=$("#pMas").value,c=+$("#pC").value,n=seq(m).filter(x=>x[0]===c).length;$("#pM").innerHTML=Array.from({length:n},(_,i)=>'<option value="'+(i+1)+'">'+E(t.mishna)+" "+(li?HL(i+1):i+1)+'</option>').join("");if(m===p.mas&&c===p.from[0])$("#pM").value=p.from[1];$("#pM").disabled=$("#pPace").value==="p"};
 $("#pMas").onchange=fill;$("#pC").onchange=fillM;$("#pPace").onchange=fillM;fill();
 $("#pCan").onclick=()=>d.remove();d.onclick=e=>{if(e.target===d)d.remove()};
 if($("#pDel"))$("#pDel").onclick=()=>{setP(null);d.remove();render()};
 $("#pSave").onclick=()=>{const np={mas:$("#pMas").value,pace:$("#pPace").value,from:[+$("#pC").value,$("#pPace").value==="p"?1:+$("#pM").value],shab:$("#pShab").checked,start:ymd(new Date()),done:{}};setP(np);d.remove();render();try{localStorage.setItem("mish-morning-"+prof().id,ymd(new Date()))}catch(e){}}}
function greet(){const h=new Date().getHours(),t=L();return h<12?t.gm:h<17?t.ga:t.ge}
function progress(p,n){const tot=p.pace==="p"?perakim(p.mas).length-perakim(p.mas).indexOf(p.from[0]):Math.ceil((seq(p.mas).length-Math.max(0,seq(p.mas).findIndex(x=>x[0]===p.from[0]&&x[1]===p.from[1])))/(p.pace==="2"?2:1));return [Math.min(n,tot),tot]}
function rowHTML(kind,txt,it,p,done){if(!it)return "";const f=it.perek?[it.perek,0]:it.list[0];
 return '<div class="tc-row'+(done?" dn":"")+'"><input type="checkbox" data-k="'+kind+'"'+(done?" checked":"")+'><span class="tc-t"><span class="tc-k">'+E(txt)+'</span>'+E(label(p,it))+'</span><button class="go" data-go="'+p.mas+":"+f[0]+":"+f[1]+'">'+E(L().go)+'</button></div>'}
function render(){css();const main=document.getElementById("main");if(!main)return;let c=document.getElementById("todayCard");
 const x=today(),t=L(),nm=prof().name;
 if(!x){if(c)c.remove();return}
 if(!c){c=document.createElement("div");c.id="todayCard";main.parentNode.insertBefore(c,main)}
 c.dir=CUR().lang==="en"?"ltr":"rtl";const st=(x.p.done||{})[x.key]||{};const [dn,tot]=progress(x.p,x.n);
 let h='<div class="tc-h"><span class="tc-g">'+E(greet())+(nm?", "+E(nm):"")+'!</span><span class="tc-d">'+E(wkday(x.d))+" · "+E(jdate(x.d))+(parLine()?" · 📜 "+E(parLine()):"")+'</span></div>';
 if(x.isShab)h+='<div class="tc-row"><span class="tc-t">'+E(t.shabbos)+'</span></div>'+rowHTML("rev",t.rev,x.prev,x.p,st.rev);
 else if(x.fin)h+='<div class="tc-row"><span class="tc-t">'+E(t.fin)+'</span></div>';
 else h+=rowHTML("learn",t.learn,x.it,x.p,st.learn)+rowHTML("rev",t.rev,x.prev,x.p,st.rev);
 h+='<div class="bar"><i style="width:'+(tot?Math.round(100*dn/tot):0)+'%"></i></div><div style="display:flex;justify-content:space-between;font-size:12.5px;color:#7a6a45;margin-top:4px"><span>'+dn+" "+E(t.of)+" "+tot+" "+E(t.prog)+'</span><span><button class="ed wk">'+E(t.wk)+'</button> <button class="ed">'+E(t.edit)+'</button></span></div>';
 c.innerHTML=h;
 c.querySelectorAll("input[data-k]").forEach(i=>i.onchange=()=>{const p=getP();p.done=p.done||{};p.done[x.key]=Object.assign({},p.done[x.key],{[i.dataset.k]:i.checked});setP(p);
  if(i.checked&&window.KIDS&&KIDS.toggleDone&&i.dataset.k==="learn"&&x.it&&x.p.mas===CUR().mas){try{x.it.list.forEach(([cc,mm])=>{if(!KIDS.isDone(cc,mm))KIDS.toggleDone(cc,mm)})}catch(e){}}render()});
 c.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{const [m,cc,mm]=b.dataset.go.split(":");go(m,+cc,+mm)});
 c.querySelector(".ed:not(.wk)").onclick=setupDlg;c.querySelector(".ed.wk").onclick=weekDlg}
function morning(){const x=today();if(!x)return;const k="mish-morning-"+prof().id;let last="";try{last=localStorage.getItem(k)||""}catch(e){}if(last===x.key)return;try{localStorage.setItem(k,x.key)}catch(e){}
 css();const t=L(),d=document.createElement("div");d.id="morningDlg";d.dir=CUR().lang==="en"?"ltr":"rtl";const nm=prof().name;
 let body=x.isShab?'<p style="font-size:16px">'+E(t.shabbos)+'</p>':x.fin?'<p style="font-size:16px">'+E(t.fin)+'</p>':'<p style="font-size:16px;line-height:1.7">📖 <b>'+E(t.learn)+':</b> '+E(label(x.p,x.it))+(x.prev?'<br>🔁 <b>'+E(t.rev)+':</b> '+E(label(x.p,x.prev)):'')+'</p>';
 d.innerHTML='<div class="pd"><h3>☀️ '+E(greet())+(nm?", "+E(nm):"")+'!</h3><div style="color:#7a6a45;font-size:14px">'+E(wkday(x.d))+" · "+E(jdate(x.d))+(parLine()?' · 📜 '+E(parLine()):'')+'</div>'+body+'<div class="bt"><button class="pri" id="mGo">'+E(t.start)+'</button><button id="mLater">'+E(t.later)+'</button></div></div>';
 document.body.appendChild(d);d.querySelector("#mLater").onclick=()=>d.remove();
 d.querySelector("#mGo").onclick=()=>{d.remove();if(x.it){const f=x.it.perek?[x.it.perek,0]:x.it.list[0];go(x.p.mas,f[0],f[1])}}}
function addBtn(){const sp=document.getElementById("setp");if(!sp)return;let b=document.getElementById("planBtn");if(!b){const sec=document.createElement("div");sec.className="sp-sec";sec.innerHTML='<button id="planBtn"></button>';sp.insertBefore(sec,sp.children[1]);b=document.getElementById("planBtn");b.onclick=()=>{document.body.classList.remove("set-open");setupDlg()}}if(b.textContent!==L().btn)b.textContent=L().btn;let db=document.getElementById("dafBtn");const dl={yi:"📜 Daf Bites · דף היומי",he:"📜 Daf Bites · דף היומי",en:"📜 Daf Bites · Daf Yomi"}[CUR().lang]||"📜 Daf Bites";if(!db){db=document.createElement("a");db.id="dafBtn";db.href="daf/";db.style.cssText="display:block;margin-top:8px;text-align:center;padding:10px 8px;border:2px solid #1d3e7a;border-radius:12px;color:#1d3e7a;font-weight:800;text-decoration:none";b.parentNode.appendChild(db)}if(db.textContent!==dl)db.textContent=dl}
window.PLAN={open:setupDlg,render,week:weekDlg};
let lastSig="";
function tick(){addBtn();const sig=CUR().lang+"|"+CUR().mas+"|"+prof().id+"|"+JSON.stringify(getP());if(!document.getElementById("todayCard")&&getP()||sig!==lastSig){lastSig=sig;render()}}
function boot(){loadParsha();tick();setTimeout(morning,1500);setInterval(tick,1200);document.addEventListener("visibilitychange",()=>{if(!document.hidden)setTimeout(()=>{render();morning()},300)})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
