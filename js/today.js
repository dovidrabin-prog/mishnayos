/* Today – the daily learning page: week strip, checklist, settings. Everything is kept on the device (and synced when account.js is there). */
(function(){
const MAS={"berachos":{"n":["Berachos","ברכות","ברכות"],"p":[5,8,6,7,5,8,5,8,5]},"shabbos":{"n":["Shabbos","שבת","שבת"],"p":[11,7,6,2,4,10,4,7,7,6,6,6,7,4,3,8,8,3,6,5,3,6,5,5]},"eruvin":{"n":["Eruvin","עירובין","עירובין"],"p":[10,6,9,11,9,10,11,11,4,15]},"pesachim":{"n":["Pesachim","פסחים","פסחים"],"p":[7,8,8,9,10,6,13,8,11,9]},"shekalim":{"n":["Shekalim","שקלים","שקלים"],"p":[7,5,4,9,6,6,7,8]},"yoma":{"n":["Yoma","יומא","יומא"],"p":[8,7,11,6,7,8,5,9]},"sukkah":{"n":["Sukkah","סוכה","סוכה"],"p":[11,9,15,10,8]},"beitzah":{"n":["Beitzah","ביצה","ביצה"],"p":[10,10,8,7,7]},"roshhashana":{"n":["Rosh Hashana","ראש השנה","ראש השנה"],"p":[9,9,8,9]},"taanis":{"n":["Taanis","תענית","תענית"],"p":[7,10,9,8]},"megillah":{"n":["Megillah","מגילה","מגילה"],"p":[11,6,6,10]},"moedkatan":{"n":["Moed Katan","מועד קטן","מועד קטן"],"p":[10,5,9]},"chagigah":{"n":["Chagigah","חגיגה","חגיגה"],"p":[8,7,8]},"yevamos":{"n":["Yevamos","יבמות","יבמות"],"p":[4,10,10,13,6,6,6,6,6,9,7,6,13,9,10,7]},"kesubos":{"n":["Kesubos","כתובות","כתובות"],"p":[10,10,9,12,9,7,10,8,9,6,6,4,11]},"nedarim":{"n":["Nedarim","נדרים","נדרים"],"p":[4,5,11,8,6,10,9,7,10,8,12]},"nazir":{"n":["Nazir","נזיר","נזיר"],"p":[7,10,7,7,7,11,4,2,5]},"sotah":{"n":["Sotah","סוטה","סוטה"],"p":[9,6,8,5,5,4,8,7,15]},"gittin":{"n":["Gittin","גיטין","גיטין"],"p":[6,7,8,9,9,7,9,10,10]},"kiddushin":{"n":["Kiddushin","קידושין","קידושין"],"p":[10,10,13,14]},"bavakamma":{"n":["Bava Kamma","בבא קמא","בבא קמא"],"p":[4,6,11,9,7,6,7,7,12,10]},"bavametzia":{"n":["Bava Metzia","בבא מציעא","בבא מציעא"],"p":[8,11,12,12,11,8,11,9,13,6]},"bavabatra":{"n":["Bava Basra","בבא בתרא","בבא בתרא"],"p":[6,14,8,9,11,8,4,8,10,8]}};
const T={
yi:{ttl:"היינט",home:"משניות",gm:"גוט מארגן",ga:"א גוטן טאג",ge:"גוטן אוונט",par:"פרשת",lt:"היינט געלערנט",ltd:"געלערנט אין דעם טאג",of:"פון",left:n=>n==1?"נאך איינס":"נאך "+n,all:"אלעס געלערנט! יישר כח!",wk:"די וואך",back:"צוריק צו היינט",learn:"לערנען",soon:"קומט נאך",mis:"משניות",rev:"חזרה פון נעכטן",am:"עמוד היומי",daf:"דף היומי",own:"אייגנס",set:"וואס לערנסטו?",sets:"קלייב אויס וואס דו לערנסט יעדן טאג. מען קען עס טוישן ווען מען וויל.",none:"גארנישט",m1:"1 משנה",m2:"2 משניות",mp:"א פרק",mas:"מסכתא",from:"אנהייבן פון",pk:"פרק",mi:"משנה",shab:"שבת לערנען נאר חזרה",revd:"יעדן טאג איבערחזרן די משנה פון נעכטן",amd:"סוכה – יעדן טאג איין עמוד",dfd:"דער דף פון היינט",ownt:"אייגענע זאכן",ownd:"למשל: תהלים, חומש מיט רש״י",add:"צולייגן",save:"פארטיג",miss:"פון די לעצטע טעג",nothing:"פאר דעם טאג איז גארנישט אויסגעקליבן.",pick:"אויסקלייבן וואס צו לערנען",shb:"שבת קודש – נאר חזרה אויף משניות",who:"ווער לערנט?",del:"אוועקנעמען",dn:"געלערנט",fin:"די מסכתא איז געענדיגט – מזל טוב! קלייב אויס א נייע.",days:"וועלכע טעג?",tick:"אנצייכענען אז מ׳האט געלערנט",prev:"פריערדיגע וואך",next:"קומענדיגע וואך",off:"לערנען אן אינטערנעט",offd:"לאדט אראפ די בלעטער אויף דעם מכשיר. נאכדעם עפנט זיך אלעס גיך, אויך אן אינטערנעט.",ofm:"משניות",ofg:"גמרא – דף און עמוד",dl:"אראפלאדן",upd:"דערהיינטיגן",okk:"געהיט אויפן מכשיר ✓",cn:"אפשטעלן",bad:n=>n+" בלעטער זענען נישט אראפגעקומען. פרובירט נאכאמאל מיט א גוטן אינטערנעט."},
he:{ttl:"היום",home:"משניות",gm:"בוקר טוב",ga:"צהריים טובים",ge:"ערב טוב",par:"פרשת",lt:"נלמד היום",ltd:"נלמד ביום זה",of:"מתוך",left:n=>n==1?"נשאר אחד":"נשארו "+n,all:"הכל נלמד! יישר כוח!",wk:"השבוע",back:"חזרה להיום",learn:"ללמוד",soon:"בקרוב",mis:"משניות",rev:"חזרה על אתמול",am:"עמוד היומי",daf:"דף היומי",own:"אישי",set:"מה לומדים?",sets:"בחר מה לומדים בכל יום. אפשר לשנות בכל עת.",none:"ללא",m1:"משנה 1",m2:"2 משניות",mp:"פרק",mas:"מסכת",from:"להתחיל מ",pk:"פרק",mi:"משנה",shab:"בשבת רק חזרה",revd:"לחזור בכל יום על המשנה של אתמול",amd:"סוכה – עמוד אחד בכל יום",dfd:"הדף של היום",ownt:"דברים אישיים",ownd:"למשל: תהילים, חומש עם רש״י",add:"להוסיף",save:"סיום",miss:"מן הימים האחרונים",nothing:"לא נבחר כלום ליום זה.",pick:"לבחור מה ללמוד",shb:"שבת קודש – רק חזרה במשניות",who:"מי לומד?",del:"הסרה",dn:"נלמד",fin:"המסכת הסתיימה – מזל טוב! בחר חדשה.",days:"באילו ימים?",tick:"לסמן שנלמד",prev:"השבוע הקודם",next:"השבוע הבא",off:"ללמוד בלי אינטרנט",offd:"מוריד את הדפים למכשיר. אחר כך הכל נפתח מהר, גם בלי אינטרנט.",ofm:"משניות",ofg:"גמרא – דף ועמוד",dl:"להוריד",upd:"לעדכן",okk:"שמור במכשיר ✓",cn:"לעצור",bad:n=>n+" דפים לא ירדו. נסו שוב עם אינטרנט טוב."},
en:{ttl:"Today",home:"Mishnayos",gm:"Good morning",ga:"Good afternoon",ge:"Good evening",par:"Parshas",lt:"Learned today",ltd:"Learned on this day",of:"of",left:n=>n+" to go",all:"All learned! Yasher koach!",wk:"This week",back:"Back to today",learn:"Learn",soon:"Coming",mis:"Mishnayos",rev:"Review of yesterday",am:"Amud Yomi",daf:"Daf Yomi",own:"My own",set:"What do you learn?",sets:"Pick what you learn each day. You can change it any time.",none:"None",m1:"1 mishna",m2:"2 mishnayos",mp:"A perek",mas:"Masechta",from:"Start from",pk:"Perek",mi:"Mishna",shab:"On Shabbos only review",revd:"Review yesterday's mishna every day",amd:"Sukkah – one amud a day",dfd:"Today's daf",ownt:"My own items",ownd:"For example: Tehillim, Chumash with Rashi",add:"Add",save:"Done",miss:"From the last few days",nothing:"Nothing is picked for this day.",pick:"Pick what to learn",shb:"Shabbos Kodesh – only review in Mishnayos",who:"Who is learning?",del:"Remove",dn:"Learned",fin:"You finished the masechta – mazel tov! Pick a new one.",days:"Which days?",tick:"Mark as learned",prev:"Previous week",next:"Next week",off:"Learn without internet",offd:"Downloads the pages to this device. After that everything opens fast, even with no internet.",ofm:"Mishnayos",ofg:"Gemara – daf and amud",dl:"Download",upd:"Update",okk:"Saved on this device ✓",cn:"Stop",bad:n=>n+" pages did not download. Try again with a good connection."}};
const LS={g:(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},s:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}window.dispatchEvent(new CustomEvent("mm-saved"))},r:k=>{try{return localStorage.getItem(k)}catch(e){return null}}};
let L=new URLSearchParams(location.search).get("lang")||LS.r("yev-lang")||"yi";if(!T[L])L="yi";
const t=()=>T[L],LI=()=>({en:0,he:1,yi:2})[L];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const H=n=>{let s="",o=[[100,"ק"],[90,"צ"],[80,"פ"],[70,"ע"],[60,"ס"],[50,"נ"],[40,"מ"],[30,"ל"],[20,"כ"],[10,"י"],[9,"ט"],[8,"ח"],[7,"ז"],[6,"ו"],[5,"ה"],[4,"ד"],[3,"ג"],[2,"ב"],[1,"א"]];if(n==15)return "ט״ו";if(n==16)return "ט״ז";for(const [v,l] of o)while(n>=v){s+=l;n-=v}return s.length>1?s.slice(0,-1)+"״"+s.slice(-1):s+"׳"};
const N=n=>LI()?H(n):n;
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const pd=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const plus=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const dd=(a,b)=>Math.round((Date.UTC(b.getFullYear(),b.getMonth(),b.getDate())-Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()))/864e5);
const now=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
// ---- who is learning ----
const kids=()=>LS.g("mish-kids-v1",{kids:[]});
const who=()=>{const s=kids(),k=(s.kids||[]).find(k=>k.id===s.active);return k||{id:"_",name:""}};
const cfgAll=()=>LS.g("mish-today-v1",{});
const cfg=()=>cfgAll()[who().id]||null;
const setCfg=c=>{const a=cfgAll();a[who().id]=c;LS.s("mish-today-v1",a)};
const plan=()=>LS.g("mish-plan-v1",{})[who().id]||null;
const setPlan=p=>{const a=LS.g("mish-plan-v1",{});if(p)a[who().id]=p;else delete a[who().id];LS.s("mish-plan-v1",a)};
const marks=()=>LS.g("mish-day-v1",{})[who().id]||{};
// ---- mishnayos plan (same store as the main page) ----
const seq=m=>{const o=[];(MAS[m]?MAS[m].p:[]).forEach((n,i)=>{for(let k=1;k<=n;k++)o.push([i+1,k])});return o};
const nDays=(p,d)=>{let n=0;for(let x=pd(p.start);x<d;x=plus(x,1))if(!(p.shab&&x.getDay()===6))n++;return n};
function mishna(p,i){if(!p||!MAS[p.mas]||i<0)return null;
 if(p.pace==="p"){const c=p.from[0]+i;return c>MAS[p.mas].p.length?null:{pk:c,l:seq(p.mas).filter(x=>x[0]===c)}}
 const S=seq(p.mas),b=Math.max(0,S.findIndex(x=>x[0]===p.from[0]&&x[1]===p.from[1])),k=p.pace==="2"?2:1,a=S.slice(b+i*k,b+i*k+k);return a.length?{l:a}:null}
const mName=(p,it)=>MAS[p.mas].n[LI()]+" · "+(it.pk?t().pk+" "+N(it.pk):it.l.map(([c,m])=>LI()?H(c).replace(/[׳״]/g,"")+":"+H(m).replace(/[׳״]/g,""):c+":"+m).join(", "));
const mHref=(p,it)=>"./?m="+p.mas+"#m"+it.l[0][0]+"-"+it.l[0][1];
// ---- the daf and amud of a day ----
const DAF=[["bechoros","2026-09-20",2,61,"בכורות","Bechoros",37],["arachin","2026-11-19",2,34,"ערכין","Arachin",34],["temurah","2026-12-22",2,34,"תמורה","Temurah",18]];
const AMUD=["sukkah","2026-10-19",110,"סוכה","Sukkah"],HAVE={"sukkah": "32a 32b 33a 33b 34a 34b 35a 35b 36a 36b 37a 37b 38a 38b 39a 39b 40a 40b 41a 41b 42a 42b 43a 43b 44a 44b", "bechoros": "2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37", "arachin": "2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34", "temurah": "2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18"};
const pg=(m,x)=>(HAVE[m]||"").split(" ").includes(String(x))?"daf/"+m+"-"+x+(L==="yi"?"":"."+L)+".html":null;
function dafOf(d){for(const [m,s,a,z,he,en] of DAF){const n=dd(pd(s),d);if(n>=0&&n<=z-a){const q=a+n;return {t:(LI()?he:en)+" "+N(q),h:pg(m,q)}}}return null}
function amudOf(d){const n=dd(pd(AMUD[1]),d);if(n<0||n>=AMUD[2])return null;const q=2+(n>>1),b=n%2;return {t:LI()?AMUD[3]+" "+H(q)+" ע״"+(b?"ב":"א"):AMUD[4]+" "+q+(b?"b":"a"),h:pg(AMUD[0],q+(b?"b":"a"))}}
// ---- everything for one day ----
function items(d){const c=cfg(),p=plan(),o=[];if(!c)return o;
 if(p&&d>=pd(p.start)){const sh=p.shab&&d.getDay()===6,n=nDays(p,d);
  if(!sh){const it=mishna(p,n);if(it)o.push({k:"m",kind:t().mis,title:mName(p,it),href:mHref(p,it),it,p});else if(n>0)o.push({k:"fin",kind:t().mis,title:t().fin,note:1})}
  if(c.rev){const it=mishna(p,n-1);if(it)o.push({k:"r",kind:t().rev,title:mName(p,it),href:mHref(p,it)})}}
 if(c.amud){const a=amudOf(d);if(a)o.push({k:"amud",kind:t().am,title:a.t,href:a.h})}
 if(c.daf){const a=dafOf(d);if(a)o.push({k:"daf",kind:t().daf,title:a.t,href:a.h})}
 (c.own||[]).forEach(x=>{if(!x.d||!x.d.length||x.d.includes(d.getDay()))o.push({k:"o:"+x.id,kind:t().own,title:x.t,own:1})});
 return o}
const isD=(d,k)=>!!(marks()[ymd(d)]||{})[k];
function toggle(d,it){const a=LS.g("mish-day-v1",{}),w=who().id,y=ymd(d),on=!isD(d,it.k);a[w]=a[w]||{};a[w][y]=a[w][y]||{};if(on)a[w][y][it.k]=Date.now();else delete a[w][y][it.k];if(!Object.keys(a[w][y]).length)delete a[w][y];LS.s("mish-day-v1",a);
 if(it.k==="m"||it.k==="r"){const p=plan();if(p){p.done=p.done||{};p.done[y]=Object.assign({},p.done[y],{[it.k==="m"?"learn":"rev"]:on});setPlan(p)}}
 if(it.k==="m"&&on){const s=kids(),k=(s.kids||[]).find(k=>k.id===s.active);if(k){k.done=k.done||{};it.it.l.forEach(([c,m])=>{const q=it.p.mas+":"+c+":"+m;if(!k.done[q])k.done[q]=Date.now()});LS.s("mish-kids-v1",s)}}
 draw()}
// ---- dates ----
const jd=(d,yr)=>{try{if(L==="en")return new Intl.DateTimeFormat("en-u-ca-hebrew",Object.assign({day:"numeric",month:"long"},yr?{year:"numeric"}:{})).format(d).replace("Tevet","Teves").replace("Heshvan","Cheshvan").replace("Tamuz","Tammuz").replace(/ AM$/,"");
 const q=new Intl.DateTimeFormat("he-u-ca-hebrew",{day:"numeric",month:"long",year:"numeric"}).formatToParts(d),g=x=>(q.find(z=>z.type===x)||{}).value||"";const y=+String(g("year")).replace(/\D/g,"")%1000;const HY=n=>{let s="";[[400,"ת"],[300,"ש"],[200,"ר"],[100,"ק"]].forEach(([v,l])=>{while(n>=v){s+=l;n-=v}});return s+(n?H(n).replace(/[׳״]/g,""):"")};const yy=HY(y);
 return H(+g("day"))+" "+g("month")+(yr?" "+yy.slice(0,-1)+"״"+yy.slice(-1):"")}catch(e){return ""}};
const gd=(d,o)=>{try{return new Intl.DateTimeFormat(L==="en"?"en-US":"he",o).format(d)}catch(e){return ""}};
const DN={yi:["זונטאג","מאנטאג","דינסטאג","מיטוואך","דאנערשטאג","פרייטאג","שבת"],he:["יום א׳","יום ב׳","יום ג׳","יום ד׳","יום ה׳","יום ו׳","שבת"],en:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Shabbos"]};
const DS={yi:["א׳","ב׳","ג׳","ד׳","ה׳","ו׳","שבת"],he:["א׳","ב׳","ג׳","ד׳","ה׳","ו׳","שבת"],en:["Sun","Mon","Tue","Wed","Thu","Fri","Shab"]};
let sel=now(),week=plus(now(),-now().getDay()),PAR=null;
function parsha(){const c=LS.g("mish-parsha",null);if(c&&c.he&&dd(pd(c.day),now())<7&&pd(c.day)>=plus(now(),-now().getDay())){PAR=c;return}
 if(!/^https?:/.test(location.protocol))return;fetch("https://www.hebcal.com/shabbat?cfg=json&geonameid=5128581&M=on&lg=he").then(r=>r.json()).then(j=>{const i=j.items||[],a=i.find(x=>x.category==="parashat"),c=i.find(x=>x.category==="candles");if(!a)return;PAR={day:ymd(new Date()),he:a.hebrew||a.title,en:a.title,cl:c?c.date:""};try{localStorage.setItem("mish-parsha",JSON.stringify(PAR))}catch(e){}draw()}).catch(()=>{})}
const tick='<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M4 12.5l5.2 5L20 6.5" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function row(d,it,sm){const on=isD(d,it.k);if(it.note)return '<div class="it nt">'+E(it.title)+'</div>';
 return '<div class="it'+(on?" on":"")+'"><button class="ck" data-d="'+ymd(d)+'" data-k="'+E(it.k)+'" role="checkbox" aria-checked="'+on+'" aria-label="'+E(t().tick+": "+it.title)+'">'+(on?tick:"")+'</button><div class="tx"><small>'+E(it.kind)+(sm?" · "+E(DN[L][d.getDay()]):"")+'</small><b>'+E(it.title)+'</b></div>'+(it.own?"":it.href?'<a class="go" href="'+E(it.href)+'">'+E(t().learn)+'</a>':'<span class="sn">'+E(t().soon)+'</span>')+'</div>'}
function draw(){const x=t(),c=cfg(),n=now(),isT=ymd(sel)===ymd(n),I=items(sel),R=I.filter(i=>!i.note),D=R.filter(i=>isD(sel,i.k)).length,h=new Date().getHours(),w=who();
 document.documentElement.lang=L;document.documentElement.dir=L==="en"?"ltr":"rtl";document.title=x.ttl+" · MyMishna";
 document.querySelectorAll("[data-l]").forEach(b=>b.classList.toggle("on",b.dataset.l===L));document.getElementById("home").textContent=x.home;document.getElementById("setb").setAttribute("aria-label",x.set);
 let o='<div class="hi"><span>'+E(h<12?x.gm:h<17?x.ga:x.ge)+(w.name?", "+E(w.name):"")+'</span>'+((kids().kids||[]).length>1?'<select id="who" aria-label="'+E(x.who)+'">'+kids().kids.map(k=>'<option value="'+E(k.id)+'"'+(k.id===w.id?" selected":"")+'>'+E(k.name)+'</option>').join("")+'</select>':"")+'</div>';
 o+='<h1>'+E(PAR&&PAR.he?(L==="en"?PAR.en.replace(/^Parashat /,x.par+" "):PAR.he):x.ttl)+'</h1><p class="dt">'+E(DN[L][n.getDay()])+' · '+E(jd(n,1))+' · '+E(gd(n,{day:"numeric",month:"long"}))+'</p>';
 if(!c){o+='<div class="cd ct"><p>'+E(x.sets)+'</p><button class="pri" id="first">'+E(x.pick)+'</button></div>'}
 else{
 o+='<div class="cd"><small>'+E(isT?x.lt:x.ltd+": "+DN[L][sel.getDay()])+'</small><div class="big">'+D+' <i>'+E(x.of)+' '+R.length+'</i></div><div class="bar"><b style="width:'+(R.length?100*D/R.length:0)+'%"></b></div><p>'+E(!R.length?x.nothing:D===R.length?x.all:x.left(R.length-D))+'</p></div>';
 o+='<div class="wh"><span>'+(ymd(week)===ymd(plus(n,-n.getDay()))?E(x.wk)+" · ":"")+E(jd(week))+' – '+E(jd(plus(week,6)))+'</span>'+(isT?"":'<button class="lk" id="bk">'+E(x.back)+'</button>')+'<span class="ar"><button data-w="-7" aria-label="'+E(x.prev)+'">‹</button><button data-w="7" aria-label="'+E(x.next)+'">›</button></span></div><div class="wk">';
 for(let i=0;i<7;i++){const d=plus(week,i),q=items(d).filter(z=>!z.note),k=q.filter(z=>isD(d,z.k)).length,m=L==="en"?d.getDate():jd(d).split(" ")[0];
  o+='<button data-day="'+ymd(d)+'" class="'+(ymd(d)===ymd(sel)?"sel ":"")+(ymd(d)===ymd(n)?"tod ":"")+(q.length&&k===q.length?"full":k?"part":"")+'" aria-label="'+E(DN[L][i]+" "+jd(d)+", "+k+" "+x.of+" "+q.length)+'"><small>'+E(DS[L][i])+'</small><b>'+E(m)+'</b><i></i></button>'}
 o+='</div><div class="ls">'+(I.length?I.map(i=>row(sel,i)).join(""):'<div class="it nt">'+E(x.nothing)+'</div>')+'</div>';
 if(sel.getDay()===6&&plan()&&plan().shab)o+='<p class="nn">'+E(x.shb)+'</p>';
 if(isT){const M=[];for(let i=1;i<=6;i++){const d=plus(n,-i);if(d<pd(c.since))break;items(d).forEach(z=>{if(!z.note&&z.k!=="r"&&!isD(d,z.k))M.push([d,z])})}
  if(M.length)o+='<details class="ms"><summary>'+E(x.miss)+' ('+M.length+')</summary><div class="ls">'+M.map(([d,z])=>row(d,z,1)).join("")+'</div></details>'}}
 const a=document.querySelector("details.ms"),op=a&&a.open;const m=document.getElementById("main");m.innerHTML=o;const b=m.querySelector("details.ms");if(op&&b)b.open=true}
document.addEventListener("click",e=>{const q=s=>e.target.closest(s);let b;
 if(b=q("[data-l]")){L=b.dataset.l;try{localStorage.setItem("yev-lang",L);localStorage.setItem("dafLang",L)}catch(x){}draw();window.dispatchEvent(new CustomEvent("mm-saved"));return}
 if(b=q(".ck")){const d=pd(b.dataset.d),it=items(d).find(i=>i.k===b.dataset.k);if(it)toggle(d,it);const f=document.querySelector('.ck[data-d="'+b.dataset.d+'"][data-k="'+CSS.escape(b.dataset.k)+'"]');if(f)f.focus();return}
 if(b=q("[data-day]")){sel=pd(b.dataset.day);draw();return}
 if(b=q("[data-w]")){week=plus(week,+b.dataset.w);sel=plus(sel,+b.dataset.w);draw();return}
 if(q("#bk")){sel=now();week=plus(sel,-sel.getDay());draw();return}
 if(q("#setb")||q("#first"))settings()});
document.addEventListener("change",e=>{if(e.target.id==="who"){const s=kids();s.active=e.target.value;s.group=[];LS.s("mish-kids-v1",s);draw()}});
// ---- download for offline: the files listed in offline.json, kept in the same store the site already uses ----
let OFF=null,run=null;const CN="mishnayos-v3",OURS=/MyMishna|feedback\.js|splitjs|window\.BUILD/;
async function offBox(el){if(!el||!("caches" in window)||!/^https?:/.test(location.protocol))return;const x=t();if(!OFF){try{OFF=await fetch("offline.json",{cache:"no-cache"}).then(r=>r.json())}catch(e){return}}
 const st=LS.g("mm-offline",{}),one=(k,n)=>{const f=OFF[k].f,h=f.filter(([u,v])=>st[u]===v).length,all=h===f.length,R=run&&run.k===k;return '<div class="of"><span><b>'+E(n)+'</b><small>'+(R?Math.round(100*run.n/run.t)+"%":all?E(x.okk):'<bdi dir="ltr">'+OFF[k].mb+' MB</bdi>'+(h?" · "+Math.floor(100*h/f.length)+"%":""))+'</small></span>'+(R?'<button data-off="stop">'+E(x.cn)+'</button>':all?"":'<button data-off="'+k+'"'+(run?" disabled":"")+'>'+E(h?x.upd:x.dl)+'</button>')+(R?'<div class="bar"><b style="width:'+100*run.n/run.t+'%"></b></div>':"")+'</div>'};
 el.innerHTML='<div class="gp"><b>📥 '+E(x.off)+'</b><small class="os">'+E(x.offd)+'</small>'+one("mish",x.ofm)+one("gem",x.ofg)+'<p class="ob" role="status">'+(OFF.msg?E(x.bad(OFF.msg)):"")+'</p></div>';
 el.onclick=e=>{const b=e.target.closest("[data-off]");if(!b)return;if(b.dataset.off==="stop"){if(run)run.stop=1}else offGet(b.dataset.off)}}
async function offGet(k){if(run)return;const st=LS.g("mm-offline",{}),q=OFF[k].f.filter(([u,v])=>st[u]!==v),R=run={k,n:OFF[k].f.length-q.length,t:OFF[k].f.length};OFF.msg=0;const show=()=>offBox(document.getElementById("offbox"));show();
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
 const c=await caches.open(CN);let bad=0,last=0;const save=()=>{try{localStorage.setItem("mm-offline",JSON.stringify(st))}catch(e){}};
 const work=async()=>{while(q.length&&!R.stop){const [u,v]=q.shift();let ok=false;for(let i=0;i<2&&!ok;i++){try{const r=await fetch(u,{cache:"no-cache"});if(r.ok&&!r.redirected){const y=r.headers.get("content-type")||"";if(!/html/.test(y)?!/\.html$/.test(u):OURS.test(await r.clone().text())){await c.put(new URL(u,location.href).href,r);ok=true}}}catch(e){}}
  if(ok){st[u]=v;R.n++}else bad++;if(Date.now()-last>400){last=Date.now();save();show()}}};
 await Promise.all([1,2,3,4,5,6].map(work));save();run=null;OFF.msg=bad;show()}
// ---- settings: what do you learn? ----
function settings(){const x=t(),p0=plan(),c=JSON.parse(JSON.stringify(cfg()||{rev:1,amud:1,daf:0,own:[],since:ymd(now())})),S={pace:p0?p0.pace:cfg()?"":"m",mas:p0?p0.mas:(LS.r("yev-mas")||"berachos"),c:p0?p0.from[0]:1,m:p0?p0.from[1]:1,shab:p0?p0.shab:true};if(!MAS[S.mas])S.mas="berachos";
 const g=document.createElement("div");g.id="dlg";g.setAttribute("role","dialog");g.setAttribute("aria-modal","true");g.setAttribute("aria-label",x.set);document.body.appendChild(g);const last=document.activeElement;
 const sw=(k,on,a,b)=>'<label class="sw"><span><b>'+E(a)+'</b><small>'+E(b)+'</small></span><input type="checkbox" role="switch" data-s="'+k+'"'+(on?" checked":"")+'><i></i></label>';
 const D=()=>{const P=MAS[S.mas].p;if(S.c>P.length)S.c=1;if(S.m>P[S.c-1])S.m=1;
  g.innerHTML='<div class="bx"><h2>'+E(x.set)+(who().name?" – "+E(who().name):"")+'</h2><p>'+E(x.sets)+'</p><div class="gp"><b>'+E(x.mis)+'</b><div class="sg">'+[["",x.none],["m",x.m1],["2",x.m2],["p",x.mp]].map(([v,l])=>'<button data-p="'+v+'" class="'+(S.pace===v?"on":"")+'" aria-pressed="'+(S.pace===v)+'">'+E(l)+'</button>').join("")+'</div>'+
  (S.pace?'<div class="g3"><label>'+E(x.mas)+'<select data-f="mas">'+Object.keys(MAS).map(m=>'<option value="'+m+'"'+(m===S.mas?" selected":"")+'>'+E(MAS[m].n[LI()])+'</option>').join("")+'</select></label><label>'+E(x.pk)+'<select data-f="c">'+P.map((_,i)=>'<option value="'+(i+1)+'"'+(i+1===S.c?" selected":"")+'>'+N(i+1)+'</option>').join("")+'</select></label>'+(S.pace==="p"?"":'<label>'+E(x.mi)+'<select data-f="m">'+Array.from({length:P[S.c-1]},(_,i)=>'<option value="'+(i+1)+'"'+(i+1===S.m?" selected":"")+'>'+N(i+1)+'</option>').join("")+'</select></label>')+'</div>':"")+'</div>'+
  (S.pace?sw("shab",S.shab,x.shab,"")+sw("rev",c.rev,x.rev,x.revd):"")+sw("amud",c.amud,x.am,x.amd)+sw("daf",c.daf,x.daf,x.dfd+(dafOf(now())?": "+dafOf(now()).t:""))+
  '<div class="gp"><b>'+E(x.ownt)+'</b>'+(c.own||[]).map((z,i)=>'<div class="ow"><span>'+E(z.t)+'</span><button data-del="'+i+'" aria-label="'+E(x.del+": "+z.t)+'">✕</button><div class="dy" role="group" aria-label="'+E(x.days)+'">'+DS[L].map((q,j)=>'<button data-o="'+i+'" data-j="'+j+'" aria-pressed="'+(!z.d.length||z.d.includes(j))+'" class="'+(!z.d.length||z.d.includes(j)?"on":"")+'">'+E(q)+'</button>').join("")+'</div></div>').join("")+'<form class="ad"><input id="nw" maxlength="60" placeholder="'+E(x.ownd)+'" aria-label="'+E(x.ownt)+'"><button>'+E(x.add)+'</button></form></div><div id="acctbox"></div><div id="offbox"></div><button class="pri" id="ok">'+E(x.save)+'</button></div>';offBox(g.querySelector("#offbox"));if(window.ACCT)ACCT.box(g.querySelector("#acctbox"),L)};
 const put=()=>{const i=g.querySelector("#nw"),v=i&&i.value.trim();if(v){c.own=c.own||[];c.own.push({id:Date.now().toString(36),t:v.slice(0,60),d:[]});return 1}};
 const done=()=>{put();if(!S.pace)setPlan(null);else{const ch=!p0||p0.pace!==S.pace||p0.mas!==S.mas||p0.from[0]!==S.c||p0.from[1]!==S.m;const st=now();setPlan(ch?{mas:S.mas,pace:S.pace,from:[S.c,S.pace==="p"?1:S.m],shab:S.shab,start:ymd(st),done:{}}:Object.assign({},plan(),{shab:S.shab}))}setCfg(c);g.remove();draw();if(last&&last.isConnected)last.focus()};
 D();const f=g.querySelector("button");if(f)f.focus();
 g.addEventListener("click",e=>{let b;if(e.target===g||e.target.closest("#ok"))return done();if(b=e.target.closest("[data-p]")){S.pace=b.dataset.p;D();const z=g.querySelector('[data-p="'+S.pace+'"]');z.focus();return}if(b=e.target.closest("[data-del]")){c.own.splice(+b.dataset.del,1);D();return}
  if(b=e.target.closest("[data-o]")){const z=c.own[+b.dataset.o],j=+b.dataset.j;let a=z.d.length?z.d.slice():[0,1,2,3,4,5,6];a=a.includes(j)?a.filter(q=>q!==j):a.concat(j).sort();z.d=a.length===7||!a.length?[]:a;D()}});
 g.addEventListener("change",e=>{const k=e.target.dataset.s,v=e.target.dataset.f;if(k){if(k==="shab")S.shab=e.target.checked;else c[k]=e.target.checked?1:0}else if(v){S[v]=v==="mas"?e.target.value:+e.target.value;if(v==="mas"){S.c=1;S.m=1}if(v==="c")S.m=1;D();g.querySelector('[data-f="'+v+'"]').focus()}});
 g.addEventListener("submit",e=>{e.preventDefault();if(put()){D();g.querySelector("#nw").focus()}});
 g.addEventListener("keydown",e=>{if(e.key==="Escape")done();if(e.key==="Tab"){const a=[...g.querySelectorAll("button,select,input")],i=a.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();a[a.length-1].focus()}else if(!e.shiftKey&&i===a.length-1){e.preventDefault();a[0].focus()}}})}
window.TODAY={draw,settings};let DAY=ymd(now());
document.addEventListener("visibilitychange",()=>{if(!document.hidden){if(ymd(now())!==DAY){DAY=ymd(now());sel=now();week=plus(sel,-sel.getDay())}if(!document.getElementById("dlg"))draw()}});
parsha();draw();
try{if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="127.0.0.1"))navigator.serviceWorker.register("sw.js")}catch(e){}
})();
