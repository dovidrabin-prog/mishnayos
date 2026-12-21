// תשאל רבי משנה – chat panel (answers come from /api/ask)
(function(){
const T={yi:{b:"💬 פרעג רבי משנה",h:"💬 תשאל רבי משנה",ph:"למשל: וועלכע זענען די 15 עריות?",send:"שיק",hi:"שלום עליכם! איך בין רבי משנה. שרייבט א שאלה אדער א ווארט, און איך וועל אייך ווייזן וואו אין די משניות מ׳רעדט דערפון – מיט דעם ביאור.",wait:"…רבי משנה טראכט",found:"דא רעדט מען דערפון (טאפט אויף א משנה צו גיין אהין):",none:"איך האב נישט געטראפן – פרובירט אנדערע ווערטער, למשל א ווארט פון דער משנה.",err:"ס׳איז נישט געלונגען – פרובירט נאכאמאל.",off:"דאס ארבעט נאר אויפ׳ן וועבזייטל אנליין."},
 he:{b:"💬 תשאל רבי משנה",h:"💬 תשאל רבי משנה",ph:"למשל: מהן חמש עשרה העריות?",send:"שלח",hi:"שלום! אני רבי משנה. כתבו שאלה או מילה, ואראה לכם היכן במשניות מדובר על כך – עם הביאור.",wait:"…רבי משנה חושב",found:"כאן מדובר על כך (לחצו על משנה כדי לעבור אליה):",none:"לא מצאתי – נסו מילים אחרות, למשל מילה מן המשנה.",err:"משהו השתבש – נסה שוב.",off:"זה עובד רק באתר המקוון."},
 en:{b:"💬 Ask Reb Mishna",h:"💬 Ask Reb Mishna",ph:"e.g. What are the 15 arayos?",send:"Send",hi:"Shalom! I'm Reb Mishna. Type a question or a word, and I'll show you where the mishnayos talk about it – with the explanation.",wait:"Reb Mishna is thinking…",found:"Here is where the mishnayos discuss it (tap one to go there):",none:"Nothing found – try other words, e.g. a word from the mishna.",err:"Something went wrong – please try again.",off:"This only works on the live website."}};
const CUR=()=>{try{return {lang:lang,mas:mas}}catch(e){return {lang:"yi",mas:"yevamos"}}};const L=()=>T[CUR().lang]||T.yi;
let H=[];
const css=`#askp{position:fixed;inset:auto 16px 16px auto;width:min(420px,calc(100vw - 24px));height:min(600px,calc(100vh - 90px));background:#fffdf7;border:1px solid #d9cba8;border-radius:16px;box-shadow:0 12px 40px #0003;display:none;flex-direction:column;z-index:9998;font-family:Heebo,sans-serif}
#askp.on{display:flex}#askp .ah{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:#1d3e7a;color:#fff;border-radius:16px 16px 0 0;font-weight:800;font-size:16px}
#askp .ah button{background:none;border:0;color:#fff;font-size:20px;cursor:pointer}#askp .am{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
#askp .bub{max-width:88%;padding:9px 12px;border-radius:14px;line-height:1.55;font-size:15px;white-space:pre-wrap}#askp .u{align-self:flex-end;background:#e3ecfb}#askp .b{align-self:flex-start;background:#f3ead4}
#askp[dir=rtl] .u{align-self:flex-start}#askp[dir=rtl] .b{align-self:flex-end}
#askp .ai{display:flex;gap:6px;padding:10px;border-top:1px solid #e6dcc4}#askp textarea{flex:1;resize:none;height:44px;border:1px solid #cfc2a2;border-radius:10px;padding:8px;font:15px Heebo,sans-serif}
#askp .ai button{background:#1d3e7a;color:#fff;border:0;border-radius:10px;padding:0 14px;font-weight:700;cursor:pointer}
#askp .ref{color:#1d3e7a;text-decoration:underline;cursor:pointer}#askp mark{background:#fff1a8;padding:0 1px;border-radius:3px}
#askBtn{display:block;width:100%;margin:6px 0;padding:10px;border-radius:12px;border:2px solid #1d3e7a;background:#eef3fc;color:#1d3e7a;font:800 15px Heebo,sans-serif;cursor:pointer}
@media (max-width:700px){#askp{inset:0!important;width:100vw!important;height:100vh!important;height:100dvh!important;border-radius:0!important;border:0!important}#askp .ah{border-radius:0!important;padding-top:max(10px,env(safe-area-inset-top))}#askp .ai{padding-bottom:max(10px,env(safe-area-inset-bottom))}}
#askp{z-index:100000!important;max-height:100dvh}
@media print{#askp,#askBtn{display:none!important}}`;
function el(h){const d=document.createElement("div");d.innerHTML=h;return d.firstElementChild}
function acss(){if(document.getElementById("askCss"))return;const st=document.createElement("style");st.id="askCss";st.textContent=css;document.head.appendChild(st)}
function ui(){acss();if(document.getElementById("askp"))return;
 const p=el('<div id="askp" role="dialog"><div class="ah"><span class="t"></span><button aria-label="close">✕</button></div><div class="am"></div><div class="ai"><textarea></textarea><button class="s"></button></div></div>');document.body.appendChild(p);
 p.querySelector(".ah button").onclick=()=>p.classList.remove("on");
 const ta=p.querySelector("textarea");p.querySelector(".s").onclick=send;ta.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}});
 p.querySelector(".am").addEventListener("click",e=>{const r=e.target.closest(".ref");if(!r)return;const [m,c,n]=r.dataset.k.split(":");go(m,c,n)});}
function go(m,c,n){try{if(CUR().mas!==m){const b=document.querySelector('[data-mas="'+m+'"]');if(b)b.click()}}catch(e){}setTimeout(()=>{const x=document.getElementById("m"+c+"-"+n);if(x){x.scrollIntoView({behavior:"smooth",block:"start"});if(innerWidth<700)document.getElementById("askp").classList.remove("on")}},350)}
function relabel(){const t=L();const b0=document.getElementById("askBtn");if(b0&&b0.textContent!==t.b)b0.textContent=t.b;const p=document.getElementById("askp");if(!p)return;p.dir=(CUR().lang==="en")?"ltr":"rtl";p.querySelector(".t").textContent=t.h;p.querySelector("textarea").placeholder=t.ph;p.querySelector(".s").textContent=t.send;const b=document.getElementById("askBtn");if(b)b.textContent=t.b}
function add(cls,txt){const m=document.querySelector("#askp .am");const d=document.createElement("div");d.className="bub "+cls;d.dir="auto";
 const esc=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
 const NM={"ברכות":"berachos","Berachos":"berachos","פסחים":"pesachim","Pesachim":"pesachim","שקלים":"shekalim","Shekalim":"shekalim","יומא":"yoma","Yoma":"yoma","ביצה":"beitzah","Beitzah":"beitzah","ראש השנה":"roshhashana","Rosh Hashana":"roshhashana","תענית":"taanis","Taanis":"taanis","מגילה":"megillah","Megillah":"megillah","מועד קטן":"moedkatan","Moed Katan":"moedkatan","חגיגה":"chagigah","Chagigah":"chagigah","כתובות":"kesubos","Kesubos":"kesubos","נדרים":"nedarim","Nedarim":"nedarim","נזיר":"nazir","Nazir":"nazir","סוטה":"sotah","Sotah":"sotah","גיטין":"gittin","Gittin":"gittin","קידושין":"kiddushin","Kiddushin":"kiddushin","בבא קמא":"bavakamma","Bava Kamma":"bavakamma","בבא מציעא":"bavametzia","Bava Metzia":"bavametzia","יבמות":"yevamos","סוכה":"sukkah","עירובין":"eruvin","שבת":"shabbos","Yevamos":"yevamos","Sukkah":"sukkah","Eruvin":"eruvin","Shabbos":"shabbos"};
 const HN={"א":1,"ב":2,"ג":3,"ד":4,"ה":5,"ו":6,"ז":7,"ח":8,"ט":9,"י":10,"יא":11,"יב":12,"יג":13,"יד":14,"טו":15,"טז":16};
 let h=esc(txt).replace(/(ברכות|Berachos|פסחים|Pesachim|שקלים|Shekalim|יומא|Yoma|ביצה|Beitzah|ראש השנה|Rosh Hashana|תענית|Taanis|מגילה|Megillah|מועד קטן|Moed Katan|חגיגה|Chagigah|כתובות|Kesubos|נדרים|Nedarim|יבמות|סוכה|עירובין|שבת|Yevamos|Sukkah|Eruvin|Shabbos)\s+([א-ט]{1,2}|\d+)[׳']?\s*[:,]\s*([א-ט]{1,2}|\d+)[׳']?/g,(a,m,c,n)=>{const cc=HN[c]||+c,nn=HN[n]||+n;return cc&&nn?'<span class="ref" data-k="'+NM[m]+':'+cc+':'+nn+'">'+a+'</span>':a});
 h=h.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");d.innerHTML=h;m.appendChild(d);m.scrollTop=m.scrollHeight;return d}
// ---- local search in the app's own text (no outside service) ----
const NIK=/[֑-ׇ]/g,STOP=new Set(("של את על אם או לא כי מה מי זה זו הוא היא הם יש אין עם גם כל איך איזה איזו איפה למה מתי כמה האם דין הדין משנה המשנה "+
 "וואס ווער ווי וואו פארוואס ווען וויפיל איז די דער דאס און פון ער זי מיט אויף א אן צו מען עס דין משנה זאגט שטייט "+
 "זענען וועלכע וועלכער האט זיין ווערט קען מעג דארף מוז שוין נאך "+
 "the a an of and to in is are what which who where why when how many much does do did say says it that this for on mishna din law").split(" "));
const nz=s=>(s||"").replace(NIK,"").toLowerCase().replace(/[״׳"'.,:;!?()\[\]–\-]/g," ");
const tk=s=>nz(s).split(/\s+/).filter(w=>w&&!STOP.has(w)&&(w.length>1||/\d/.test(w)));
let IDX=null;
function index(){if(IDX)return IDX;IDX=[];const B=window.BM||{},T=window.TXT||{};
 for(const ms of Object.keys(T))for(const c of Object.keys(T[ms]))(T[ms][c]||[]).forEach((mt,i)=>{const k=ms+":"+c+":"+(i+1),b=B[k]||{};
  let ttl="";try{const x=((window.PX||{})[ms]||[]).find(x=>x.c==c&&x.m==i+1);if(x)ttl=[x.en&&x.en.t,x.he&&x.he.t,x.yi&&x.yi.t].join(" ")}catch(e){}
  const he=(b.he||[]).join(" "),yi=(b.yi||[]).join(" "),en=(b.en||[]).join(" ");
  IDX.push({k,mt,he,yi,en,all:nz(mt+" "+he+" "+yi+" "+en+" "+ttl),ttl:nz(ttl),mtn:nz(mt)})});
 return IDX}
const HN={"א":1,"ב":2,"ג":3,"ד":4,"ה":5,"ו":6,"ז":7,"ח":8,"ט":9,"י":10,"יא":11,"יב":12,"יג":13,"יד":14,"טו":15,"טז":16};
const MASRE={yevamos:/יבמות|yevamos/i,sukkah:/סוכה|סכה|sukkah/i,eruvin:/עירובין|ערובין|eruvin/i,shabbos:/שבת|shabbos|shabbat/i};
const NUMW={2:["שתי","שני","צוויי","two"],3:["שלש","שלשה","דריי","three"],4:["ארבע","ארבעה","פיר","four"],5:["חמש","חמשה","פינף","five"],6:["שש","ששה","זעקס","six"],7:["שבע","שבעה","זיבן","seven"],10:["עשר","עשרה","צען","ten"],13:["שלש עשרה","דרייצן","thirteen"],14:["ארבע עשרה","פערצן","fourteen"],15:["חמש עשרה","פופצן","fifteen"],20:["עשרים","צוואנציג","twenty"],24:["עשרים וארבע","24"],30:["שלשים","דרייסיג","thirty"],48:["ארבעים ושמונה","48"]};
const SYN={"עריות":["ערוה","ערוות","arayos","erva"],"ערוה":["עריות","ערוות"],"צרה":["צרות","tzara"],"יבום":["ייבום","מייבם","yibum"],"חליצה":["חולצת","חולץ","chalitza"],"סכך":["מסככין","sechach"],"לולב":["lulav"],"אתרוג":["esrog"],"שופר":["תקיעות","תוקעין","shofar"],"עירוב":["מערבין","eruv"]};
function expand(q){const out=tk(q);const raw=nz(q);for(const [n,ws] of Object.entries(NUMW))if(new RegExp("(^|\\s)"+n+"(\\s|$)").test(raw))ws.forEach(w=>out.push(...w.split(" ")));
 tk(q).forEach(w=>{(SYN[w]||[]).forEach(x=>out.push(x));if(w.length>4&&/(ות|ים|ן)$/.test(w))out.push(w.replace(/(ות|ים|ן)$/,""))});return [...new Set(out)]}
function search(q){const I=index(),qt=expand(q),qn=nz(q);let want=null;for(const [m,re] of Object.entries(MASRE))if(re.test(q))want=m;
 let ref=null;const r1=q.match(/(\d+)\s*[:.]\s*(\d+)/);if(r1)ref=[+r1[1],+r1[2]];
 const r2=q.replace(NIK,"").match(/(?:^|\s|פרק\s*)([א-ט]{1,2})[׳']?\s*(?::|משנה)\s*([א-ט]{1,2})[׳']?(?=\s|$)/);if(!ref&&r2&&HN[r2[1]]&&HN[r2[2]])ref=[HN[r2[1]],HN[r2[2]]];
 const cur=CUR().mas;
 const res=I.map(x=>{const ms=x.k.split(":")[0];let s=0;
  for(const w of qt){if(x.all.includes(" "+w)||x.all.startsWith(w))s+=w.length>3?3:2;else if(w.length>3&&x.all.includes(w))s+=1.5;if(x.ttl.includes(w))s+=2;if(x.mtn.includes(w))s+=1}
  for(let i=0;i<qt.length-1;i++){const ph=qt[i]+" "+qt[i+1];if(x.all.includes(ph))s+=4}
  if(want&&ms===want)s*=1.5;else if(!want&&ms===cur)s*=1.25;
  if(ref&&x.k===(want||cur)+":"+ref[0]+":"+ref[1])s+=500;
  return [s,x]}).filter(a=>a[0]>0).sort((a,b)=>b[0]-a[0]);
 return {res:res.slice(0,6).map(a=>a[1]),qt}}
const NMH={yevamos:"יבמות",sukkah:"סוכה",eruvin:"עירובין",shabbos:"שבת"},NME={yevamos:"Yevamos",sukkah:"Sukkah",eruvin:"Eruvin",shabbos:"Shabbos"};
const HL=n=>({1:"א",2:"ב",3:"ג",4:"ד",5:"ה",6:"ו",7:"ז",8:"ח",9:"ט",10:"י",11:"יא",12:"יב",13:"יג",14:"יד",15:"טו",16:"טז"})[n]||n;
function snip(text,qt,n){const t=(text||"").replace(/\s+/g," ");if(t.length<=n)return t;const tn=t.replace(NIK,"").toLowerCase();let at=-1;for(const w of qt){const i=tn.indexOf(w);if(i>=0){at=i;break}}
 if(at<0)return t.slice(0,n)+"…";const st=Math.max(0,at-Math.floor(n/3));return (st?"…":"")+t.slice(st,st+n)+(st+n<t.length?"…":"")}
function answer(q){const {res,qt}=search(q),lg=CUR().lang,t=L();const box=document.querySelector("#askp .am");
 if(!res.length){add("b",t.none);return}
 const d=document.createElement("div");d.className="bub b";d.dir=lg==="en"?"ltr":"rtl";
 const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
 const mark=s=>{let h=esc(s);for(const w of qt.filter(w=>w.length>1).slice(0,6)){try{h=h.replace(new RegExp("("+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").split("").join("[\\u0591-\\u05C7]*")+")","gi"),"<mark>$1</mark>")}catch(e){}}return h};
 let h='<div style="font-weight:700;margin-bottom:6px">'+esc(t.found)+'</div>';
 res.forEach((x,i)=>{const [ms,c,n]=x.k.split(":");const lab=lg==="en"?NME[ms]+" "+c+":"+n:NMH[ms]+" "+HL(+c)+":"+HL(+n);
  const bi=lg==="en"?x.en:lg==="yi"?x.yi:x.he;
  h+='<div style="margin:6px 0;padding:6px 8px;background:#fffaf0;border:1px solid #e6d6ae;border-radius:10px">'+
   '<span class="ref" data-k="'+x.k+'" style="font-weight:800">'+esc(lab)+'</span>'+
   '<div style="font-size:14px;font-weight:600;margin-top:2px" dir="rtl">'+mark(snip(x.mt.replace(NIK,""),qt,i?90:160))+'</div>'+
   (bi?'<div style="font-size:13.5px;color:#4a4436;margin-top:2px">'+mark(snip(bi.replace(/^–\s*/,""),qt,i?120:260))+'</div>':'')+'</div>'});
 d.innerHTML=h;box.appendChild(d);box.scrollTop=box.scrollHeight}
function send(){const ta=document.querySelector("#askp textarea"),q=ta.value.trim();if(!q)return;ta.value="";add("u",q);answer(q)}
window.openAsk=function(){ui();relabel();const p=document.getElementById("askp");p.classList.add("on");if(!p.querySelector(".bub"))add("b",L().hi);setTimeout(()=>p.querySelector("textarea").focus(),50);document.body.classList.remove("set-open");const sc=document.getElementById("setClose");if(sc&&document.body.classList.contains("set-open"))sc.click();};
function addBtn(){acss();const sp=document.querySelector("#setp");if(!sp||document.getElementById("askBtn"))return;const sec=document.createElement("div");sec.className="sp-sec";sec.innerHTML='<button id="askBtn"></button>';sp.insertBefore(sec,sp.children[1]);document.getElementById("askBtn").onclick=window.openAsk;relabel()}
const tick=()=>{addBtn();relabel()};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",tick);else tick();
setInterval(()=>{const b=document.getElementById("askBtn");if(!b)addBtn();else if(b.textContent!==L().b)relabel()},1500);
})();
