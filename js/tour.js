/* First-time tour + share/install as app */
(function(){
let FIRST=0;/* first-time tour shows in English (user, Dec 17) */
const LG=()=>{if(FIRST)return "en";try{return lang}catch(e){return "yi"}};
const tx=o=>o[LG()]||o.en;
const APPURL=location.origin+location.pathname.replace(/[^/]*$/,"");
const S=[
 {t:{en:"👋 Welcome!",he:"👋 ברוכים הבאים!",yi:"👋 ברוך הבא!"},
  d:{en:"A quick tour – one minute – so you know where everything is.",he:"סיור קצר – דקה אחת – כדי שתדעו איפה כל דבר.",yi:"א קורצע רונדע – איין מינוט – כדי איר זאלט וויסן וואו יעדע זאך איז."}},
 {s:"[data-lang]",t:{en:"🌐 Language",he:"🌐 שפה",yi:"🌐 שפראך"},
  d:{en:"Choose אידיש, עברית or English. Everything switches – the explanation, flowcharts and quizzes. (On a phone: under ⚙️.)",he:"בחרו אידיש, עברית או English. הכול מתחלף – ההסבר, התרשימים והבחנים. (בטלפון: תחת ⚙️.)",yi:"קלייבט אידיש, עברית אדער English. אלעס טוישט זיך – דער הסבר, די טשארטס און די פארהערן. (אויפ׳ן טעלעפאן: אונטער ⚙️.)"}},
 {s:"#tmas",top:1,t:{en:"📚 Choose a masechta",he:"📚 בחירת מסכת",yi:"📚 קלייבט א מסכתא"},
  d:{en:"Tap the masechta name on top to switch. The full list of all masechtos is also under ⚙️.",he:"לחצו על שם המסכת למעלה כדי להחליף. רשימת כל המסכתות נמצאת גם תחת ⚙️.",yi:"דריקט אויפ׳ן נאמען פון דער מסכתא אויבן צו טוישן. די ליסטע פון אלע מסכתות איז אויך אונטער ⚙️."}},
 {s:"#tlnav",t:{en:"🔢 Go to a perek / mishna",he:"🔢 מעבר לפרק / משנה",yi:"🔢 גייט צו א פרק / משנה"},
  d:{en:"Pick a perek, then a mishna – you jump right there. The ‹ › arrows go to the next or previous mishna.",he:"בחרו פרק ואחר כך משנה – ותגיעו ישר לשם. החצים ‹ › עוברים למשנה הבאה או הקודמת.",yi:"קלייבט א פרק און דערנאך א משנה – און איר שפרינגט גלייך אהין. די פיילן ‹ › גייען צו דער קומענדיגער אדער פריערדיגער משנה."}},
 {s:"#vbtn",t:{en:"👁 What to show",he:"👁 מה להציג",yi:"👁 וואס צו ווייזן"},
  d:{en:"Tick what you want: the mishna, Biur Meshulav, flowchart, pictures, summary. Here too: my daily learning, a daily reminder, Daf Bites, and this tour.",he:"סמנו מה תרצו: המשנה, ביאור משולב, תרשים זרימה, תמונות, סיכום. כאן גם: הלימוד היומי, תזכורת יומית, Daf Bites והסיור הזה.",yi:"צייכנט אן וואס איר ווילט: די משנה, ביאור משולב, טשארט, בילדער, סיכום. דא אויך: מיין טעגליכער לימוד, א דערמאנונג, Daf Bites, און די רונדע."}},
 {s:".vpre",t:{en:"⚡ Quick views",he:"⚡ תצוגות מהירות",yi:"⚡ שנעלע אויסוואלן"},
  d:{en:"📖 Everything · ⚡ Review (short summary) · 🖼️ Pictures only · 📜 Tzuras HaDaf – the mishna with Bartenura, like a real page. In Hebrew and Yiddish you can add the Biur Meshulav and Piskei Halachos there with a tick.",he:"📖 הכול · ⚡ חזרה (סיכום קצר) · 🖼️ רק תמונות · 📜 צורת הדף – המשנה עם ברטנורא, כמו דף אמיתי. שם אפשר להוסיף בסימון ✓ את הביאור המשולב ופסקי ההלכות.",yi:"📖 אלעס · ⚡ חזרה (קורצער סיכום) · 🖼️ נאר בילדער · 📜 צורת הדף – די משנה מיט ברטנורא, ווי א ריכטיגער בלאט. דארט קען מען צולייגן מיט א ✓ דעם ביאור משולב און פסקי הלכות."}},
 {s:".card .ctitle",t:{en:"📖 Each mishna",he:"📖 כל משנה",yi:"📖 יעדע משנה"},
  d:{en:"The mishna words in bold with the explanation right after. At the bottom, a gold ✓ box shows the halacha. Tap a picture to enlarge it.",he:"מילות המשנה בהדגשה וההסבר מיד אחריהן. למטה, בתיבה זהובה ✓ – ההלכה. לחצו על תמונה כדי להגדיל.",yi:"די ווערטער פון דער משנה דיק, און דער הסבר גלייך דערנאך. אונטן, אין א גאלדענער ✓ קעסטל – די הלכה. דריקט אויף א בילד צו פארגרעסערן."}},
 {s:".card .speak",t:{en:"🔊 Listen",he:"🔊 האזנה",yi:"🔊 הערן"},
  d:{en:"Hear the mishna read aloud. A bar opens below: pause, skip 10 seconds, speed.",he:"שמעו את המשנה בקול. נפתח סרגל למטה: עצירה, דילוג 10 שניות, מהירות.",yi:"הערט די משנה פארלייענט. אונטן עפנט זיך א באר: אפשטעלן, שפרינגען 10 סעקונדעס, גיכקייט."}},
 {s:".card .kbar",t:{en:"✓ Done & 🧠 quiz",he:"✓ סיימתי ו🧠 בוחן",yi:"✓ געלערנט און 🧠 פארהער"},
  d:{en:"Check it off when you learned it, and test yourself with a short quiz. Your progress shows in the list.",he:"סמנו כשלמדתם, ובחנו את עצמכם בבוחן קצר. ההתקדמות מופיעה ברשימה.",yi:"צייכנט אן ווען איר האט געלערנט, און פרובירט זיך מיט א קורצן פארהער. דער פראגרעס ווייזט זיך אין דער ליסטע."}},
 {s:"#printBtn",top:1,t:{en:"🖨️ Print / PDF",he:"🖨️ הדפסה / PDF",yi:"🖨️ דרוקן / PDF"},
  d:{en:"Choose the whole masechta or some perakim, with or without pictures, big letters, a cover. Or take a ready booklet: 📕 folded booklet or 📄 page by page.",he:"בחרו את כל המסכת או חלק מהפרקים, עם תמונות או בלי, אותיות גדולות, שער. או קחו חוברת מוכנה: 📕 חוברת לקיפול או 📄 דף אחרי דף.",yi:"קלייבט די גאנצע מסכתא אדער געוויסע פרקים, מיט אדער אן בילדער, גרויסע אותיות, א שער. אדער נעמט א גרייטע ביכל: 📕 צום אייננבייגן אדער 📄 בלאט נאך בלאט."}},
 {t:{en:"📅 Daf Bites",he:"📅 Daf Bites",yi:"📅 Daf Bites"},
  d:{en:"Under 👁: today's daf in pictures and charts. Each 📖 button opens the exact place in the Gemara with Rashi, right inside the app.",he:"תחת 👁: הדף היומי בתמונות ובתרשימים. כל כפתור 📖 פותח את המקום המדויק בגמרא עם רש״י, בתוך האפליקציה.",yi:"אונטער 👁: דער דף היומי אין בילדער און טשארטס. יעדער 📖 קנעפל עפנט דעם פונקטליכן ארט אין דער גמרא מיט רש״י, גלייך אין דער אפּ."}},
 {share:1,t:{en:"📲 Keep it as an app",he:"📲 שמרו כאפליקציה",yi:"📲 האלט עס ווי אן אפּ"},
  d:{en:"Put it on your home screen like an app, or send it to a friend. You can always find this tour again under 👁.",he:"שימו על מסך הבית כמו אפליקציה, או שלחו לחבר. את הסיור הזה תמיד אפשר למצוא שוב תחת 👁.",yi:"לייגט עס אויפ׳ן היים-עקראן ווי אן אפּ, אדער שיקט עס פאר א חבר. די רונדע געפינט איר אלעמאל ווידער אונטער 👁."}}
];
const B={next:{en:"Next ›",he:"הבא ›",yi:"ווייטער ›"},prev:{en:"‹ Back",he:"‹ חזרה",yi:"‹ צוריק"},skip:{en:"Skip",he:"דלג",yi:"איבערשפרינגען"},done:{en:"Done ✓",he:"סיום ✓",yi:"פארטיק ✓"}};
let i=0,box,hole;
function css(){if(document.getElementById("tourCss"))return;const c=document.createElement("style");c.id="tourCss";c.textContent=
'#tHole{position:fixed;z-index:9000;border-radius:12px;box-shadow:0 0 0 9999px rgba(10,20,40,.62);border:3px solid #ffd54f;pointer-events:none;transition:all .2s}'+
'#tHole.none{width:0;height:0;left:50%;top:40%;border:0}'+
'#tBox{position:fixed;z-index:9001;width:min(340px,calc(100vw - 24px));background:#fff;border-radius:16px;padding:16px 16px 12px;box-shadow:0 10px 40px rgba(0,0,0,.35);font-size:16px;line-height:1.5;color:#14213a}'+
'#tBox .tx{position:absolute;top:8px;inset-inline-end:8px;width:34px;height:34px;padding:0!important;border-radius:50%!important;background:#eef2f8!important;color:#1d3e7a!important;font-size:17px!important;font-weight:800;line-height:34px}#tBox h3{margin:0 0 6px;font-size:19px;color:#1d3e7a}#tBox p{margin:0 0 12px}'+
'#tBox .tr{display:flex;gap:8px;align-items:center}#tBox .tr .sp{flex:1}'+
'#tBox button{font:inherit;border-radius:10px;padding:9px 14px;border:0;cursor:pointer}'+
'#tBox .tn{background:#1d3e7a;color:#fff;font-weight:800}#tBox .tp{background:#eef2f8;color:#1d3e7a}#tBox .ts{background:none;color:#777;text-decoration:underline;padding:9px 4px}'+
'#tBox .dots{font-size:12px;color:#888;margin-bottom:8px}'+
'#tBox .tsh{display:flex;flex-direction:column;gap:8px;margin:0 0 12px}#tBox .tsh button,#shM .tsh button{background:#e8f5e9;color:#1b5e20;font-weight:800;text-align:start;border:1.5px solid #a5d6a7}'+
'#shM{position:fixed;inset:0;z-index:9002;background:rgba(10,20,40,.55);display:flex;align-items:center;justify-content:center;padding:14px}'+
'#shM .in{background:#fff;border-radius:16px;padding:18px;width:min(380px,100%);font-size:16px;line-height:1.5;color:#14213a}'+
'#shM h3{margin:0 0 10px;color:#1d3e7a}#shM .tsh{display:flex;flex-direction:column;gap:9px}#shM .tsh button{font:inherit;border-radius:10px;padding:11px 14px;cursor:pointer}'+
'#shM .how{background:#fff8e1;border:1.5px solid #ffe082;border-radius:10px;padding:10px 12px;margin-top:10px;font-size:15px}#shM .cl{margin-top:12px;background:#eef2f8;color:#1d3e7a;border:0;border-radius:10px;padding:9px 16px;font:inherit}'+
'@media print{#tHole,#tBox,#shM{display:none!important}}';document.head.appendChild(c)}
function vis(el){if(!el)return false;const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(el).visibility!=="hidden"}
function shareBtns(){return '<div class="tsh"><button type="button" data-sh="app">📲 '+tx({en:"Install on my phone / computer",he:"התקנה בטלפון / במחשב",yi:"אינסטאלירן אויף מיין טעלעפאן / קאמפיוטער"})+'</button><button type="button" data-sh="sendapp">📤 '+tx({en:"Send to a friend as an app",he:"שליחה לחבר כאפליקציה",yi:"שיקן פאר א חבר ווי אן אפּ"})+'</button><button type="button" data-sh="link">🔗 '+tx({en:"Send the website link",he:"שליחת קישור לאתר",yi:"שיקן דעם וועבזייטל לינק"})+'</button></div>'}
function show(){css();const st=S[i];let el=st.s?document.querySelector(st.s):null;if(el&&!vis(el))el=null;
 if(st.top)window.scrollTo({top:0,behavior:"instant"});
 if(el&&!st.top){const r=el.getBoundingClientRect();if(el.closest(".card")||r.top<70||r.bottom>innerHeight-10){const y=r.top+scrollY-window.innerHeight*0.33;window.scrollTo({top:Math.max(0,y),behavior:"instant"})}}
 if(el&&!vis(el))el=null;
 if(!hole){hole=document.createElement("div");hole.id="tHole";document.body.appendChild(hole)}
 if(!box){box=document.createElement("div");box.id="tBox";document.body.appendChild(box)}
 box.dir=LG()==="en"?"ltr":"rtl";
 const last=i===S.length-1;
 box.innerHTML='<button class="tx" data-t="x" aria-label="Close">✕</button><div class="dots">'+(i+1)+' / '+S.length+'</div><h3>'+tx(st.t)+'</h3><p>'+tx(st.d)+'</p>'+(st.share?shareBtns():'')+
  '<div class="tr">'+(i>0?'<button class="tp" data-t="p">'+tx(B.prev)+'</button>':'')+'<span class="sp"></span>'+(last?'':'<button class="ts" data-t="x">'+tx(B.skip)+'</button>')+'<button class="tn" data-t="n">'+tx(last?B.done:B.next)+'</button></div>';
 place(el)}
function place(el){const W=innerWidth,H=innerHeight,bw=box.offsetWidth,bh=box.offsetHeight;
 if(!el){hole.className="none";hole.removeAttribute("style");box.style.left=Math.round((W-bw)/2)+"px";box.style.top=Math.round((H-bh)/2)+"px";return}
 hole.className="";const r=el.getBoundingClientRect(),p=6;
 Object.assign(hole.style,{left:(r.left-p)+"px",top:(r.top-p)+"px",width:(r.width+2*p)+"px",height:(r.height+2*p)+"px"});
 let top=r.bottom+14;if(top+bh>H-8)top=r.top-bh-14;if(top<8)top=Math.max(8,H-bh-8);
 let left=r.left+r.width/2-bw/2;left=Math.max(12,Math.min(W-bw-12,left));
 box.style.left=Math.round(left)+"px";box.style.top=Math.round(top)+"px"}
function end(){FIRST=0;try{localStorage.setItem("mish-tour","1")}catch(e){}if(box)box.remove();if(hole)hole.remove();box=hole=null}
function start(){try{const p=document.getElementById("vpop");if(p)p.hidden=true}catch(e){}i=0;show()}
window.startTour=start;
addEventListener("resize",()=>{if(box)show()});
document.addEventListener("click",e=>{
 const t=e.target.closest("#tBox [data-t]");if(t){const a=t.dataset.t;if(a==="x"){end();return}if(a==="p"){i=Math.max(0,i-1);show();return}if(i>=S.length-1){end();return}i++;show();return}
 const s=e.target.closest("[data-sh]");if(s){doShare(s.dataset.sh,s);return}
 if(e.target.closest("[data-vtour]")){start();return}
 if(e.target.closest("[data-vshare]")){const p=document.getElementById("vpop");if(p)p.hidden=true;openShare();return}
 if(e.target.closest("#shM .cl")||e.target.id==="shM"){const m=document.getElementById("shM");if(m)m.remove()}
});
/* ---------- share / install ---------- */
let BIP=null;addEventListener("beforeinstallprompt",e=>{e.preventDefault();BIP=e});
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const standalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone;
function howTo(){
 if(standalone())return tx({en:"✓ You already have it as an app.",he:"✓ זה כבר מותקן אצלכם כאפליקציה.",yi:"✓ איר האט עס שוין ווי אן אפּ."});
 if(isIOS)return tx({en:"On iPhone/iPad (in Safari): tap the Share button ⬆️ at the bottom, then “Add to Home Screen”.",he:"באייפון/אייפד (בספארי): לחצו על כפתור השיתוף ⬆️ למטה, ואז ״הוסף למסך הבית״.",yi:"אויף אן אייפאון/אייפעד (אין Safari): דריקט דעם טיילן־קנעפל ⬆️ אונטן, און דערנאך ״Add to Home Screen״."});
 return tx({en:"On Android / computer (Chrome): open the menu ⋮ at the top, then “Install app” or “Add to Home screen”.",he:"באנדרואיד / מחשב (כרום): פתחו את התפריט ⋮ למעלה, ואז ״התקן אפליקציה״ או ״הוסף למסך הבית״.",yi:"אויף אן אנדרויד / קאמפיוטער (Chrome): עפנט דעם מעניו ⋮ אויבן, און דערנאך ״Install app״ אדער ״Add to Home screen״."})}
function openShare(extra){css();let m=document.getElementById("shM");if(m)m.remove();m=document.createElement("div");m.id="shM";
 m.innerHTML='<div class="in" dir="'+(LG()==="en"?"ltr":"rtl")+'"><h3>📲 '+tx({en:"Share / install as an app",he:"שיתוף / התקנה כאפליקציה",yi:"שיקן / אינסטאלירן ווי אן אפּ"})+'</h3>'+(extra?'<p>'+extra+'</p>':'')+
 '<p style="margin:0 0 10px;font-size:14.5px;color:#555">'+tx({en:"App = an icon on the home screen, opens full screen, works even without internet after the first time. Website = just a link.",he:"אפליקציה = סמל במסך הבית, נפתח במסך מלא, עובד גם בלי אינטרנט אחרי הפעם הראשונה. אתר = רק קישור.",yi:"אפּ = אן אייקאן אויפ׳ן היים-עקראן, עפנט זיך אויפ׳ן גאנצן עקראן, ארבעט אפילו אן אינטערנעט נאך דער ערשטער מאל. וועבזייטל = נאר א לינק."})+'</p>'+shareBtns()+
 '<div class="how" id="shHow" hidden></div><button class="cl" type="button">'+tx({en:"Close",he:"סגירה",yi:"צומאכן"})+'</button></div>';
 document.body.appendChild(m)}
window.openShare=openShare;
function note(btn,msg){let h=document.getElementById("shHow");if(!h){openShare();h=document.getElementById("shHow")}h.hidden=false;h.textContent=msg}
async function sendLink(url,text){
 try{if(navigator.share){await navigator.share({title:document.title,text,url});return true}}catch(e){if(e&&e.name==="AbortError")return true}
 try{await navigator.clipboard.writeText(text+"\n"+url);note(null,"✓ "+tx({en:"Copied – paste it in a message.",he:"הועתק – הדביקו בהודעה.",yi:"קאפירט – לייגט עס אריין אין א מעסעדזש."}));return true}catch(e){}
 note(null,url);return false}
async function doShare(k,btn){
 if(k==="app"){if(BIP){BIP.prompt();try{await BIP.userChoice}catch(e){}BIP=null;return}if(!document.getElementById("shM"))openShare();note(btn,howTo());return}
 if(k==="sendapp"){sendLink(APPURL+"#install",tx({en:"Mishnayos – clear for kids and adults. Open the link and add it to your home screen as an app:",he:"משניות – ברור לילדים ולמבוגרים. פתחו את הקישור והוסיפו למסך הבית כאפליקציה:",yi:"משניות – קלאר פאר יונג און אלט. עפנט דעם לינק און לייגט עס צו צום היים-עקראן ווי אן אפּ:"}));return}
 if(k==="link"){sendLink(APPURL,tx({en:"Mishnayos – clear for kids and adults:",he:"משניות – ברור לילדים ולמבוגרים:",yi:"משניות – קלאר פאר יונג און אלט:"}))}}
/* ---------- auto start ---------- */
function ready(){const km=document.getElementById("kmodal");return document.querySelector(".card")&&!(km&&getComputedStyle(km).display!=="none")}
function boot(){
 if(location.hash==="#install"){history.replaceState(null,"",location.pathname+location.search);setTimeout(()=>{openShare(tx({en:"Someone sent you this as an app. Add it to your home screen:",he:"מישהו שלח לכם את זה כאפליקציה. הוסיפו למסך הבית:",yi:"עמעצער האט אייך דאס געשיקט ווי אן אפּ. לייגט עס צו צום היים-עקראן:"}));note(null,howTo())},900)}
 let seen=null;try{seen=localStorage.getItem("mish-tour")}catch(e){}
 if(seen||/[?&](notour|print)=/.test(location.search))return;
 let n=0;const iv=setInterval(()=>{n++;if(document.getElementById("shM"))return;if(ready()){clearInterval(iv);setTimeout(()=>{FIRST=1;start()},600)}else if(n>600)clearInterval(iv)},700)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();

