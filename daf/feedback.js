/*ttpad*/(function(){var y=document.createElement("style");y.textContent="@media screen{.tw[data-g]>.tt,.mk[data-g]>.mkh{padding-inline:36px}}";document.head.appendChild(y)})();
// Feedback: ⚙️ panel button + a small 💬 on every mishna card. Sends to Supabase (rabinogames, table mm_feedback, insert-only).
(function(){
const URL="https://seqohlwitbiiiowpjfyp.supabase.co/rest/v1/mm_feedback",KEY="sb_publishable_hXKXd6bx1PA6JqhQCxT5_g_WWvCUEic";
const lg=()=>{try{return lang}catch(e){return document.documentElement.lang||"yi"}};
const T={
 btn:{yi:"💬 שיקט אונז א הערה / פראבלעם",he:"💬 שלחו לנו הערה / בעיה",en:"💬 Send us feedback / report a problem"},
 title:{yi:"💬 הערות און פארבעסערונגען",he:"💬 הערות והצעות",en:"💬 Feedback"},
 kind:{yi:"וואס פאר א זאך?",he:"מה סוג הפנייה?",en:"What kind?"},
 kinds:{bug:{yi:"🐞 עפעס ארבעט נישט",he:"🐞 משהו לא עובד",en:"🐞 Something is broken"},content:{yi:"📖 א טעות אין תוכן",he:"📖 טעות בתוכן",en:"📖 Mistake in the content"},idea:{yi:"💡 א פארשלאג",he:"💡 הצעה",en:"💡 Idea / suggestion"},question:{yi:"❓ א שאלה",he:"❓ שאלה",en:"❓ Question"},other:{yi:"✉️ אנדערע",he:"✉️ אחר",en:"✉️ Other"}},
 msg:{yi:"שרייבט אייער הערה",he:"כתבו את ההערה",en:"Your message"},
 shot:{yi:"📷 צולייגן א בילד (סקרינשאט)",he:"📷 לצרף תמונה (צילום מסך)",en:"📷 Attach a screenshot"},
 name:{yi:"נאמען",he:"שם",en:"Name"},
 contact:{yi:"אימעיל אדער טעלעפאן",he:"אימייל או טלפון",en:"Email or phone"},
 send:{yi:"שיקן",he:"שליחה",en:"Send"},cancel:{yi:"צומאכן",he:"סגירה",en:"Close"},
 sending:{yi:"שיקט…",he:"שולח…",en:"Sending…"},
 ok:{yi:"✅ א דאנק! מיר האבן באקומען אייער הערה.",he:"✅ תודה! ההערה התקבלה.",en:"✅ Thank you! We got your message."},
 err:{yi:"⚠️ עס איז נישט געגאנגען. פרובירט נאכאמאל.",he:"⚠️ השליחה נכשלה. נסו שוב.",en:"⚠️ Could not send. Please try again."},
 ansT:{yi:"אן ענטפער אויף אייער הערה",he:"תשובה להערה שלכם",en:"An answer to your comment"},ansQ:{yi:"איר האט געשריבן:",he:"כתבתם:",en:"You wrote:"},ansN:{yi:"דער ענטפער וועט קומען דא, אין די אפליקאציע, אויף דעם זעלבן טעלעפאן אדער קאמפיוטער.",he:"התשובה תופיע כאן באפליקציה, באותו טלפון או מחשב.",en:"The answer will show here in the app, on this same phone or computer."},
 empty:{yi:"ביטע שרייבט א הערה",he:"נא לכתוב הערה",en:"Please write a message"},
 about:{yi:"וועגן",he:"לגבי",en:"About"},
 mic:{yi:"🎤 רעדן אנשטאט שרייבן",he:"🎤 הקלדה בקול",en:"🎤 Speak instead of typing"},micOn:{yi:"⏹️ שטעלן – איך הער…",he:"⏹️ עצור – מקשיב…",en:"⏹️ Stop – listening…"},
 rec:{yi:"🎙️ רעקארדירן א קורצע מעסעדזש",he:"🎙️ הקלטת הודעה קצרה",en:"🎙️ Record a short message"},recOn:{yi:"⏹️ ענדיגן",he:"⏹️ סיום",en:"⏹️ Stop"},recDel:{yi:"🗑️ אויסמעקן",he:"🗑️ מחיקה",en:"🗑️ Delete"},
 orrec:{yi:"(אדער רעקארדירט א מעסעדזש)",he:"(או הקליטו הודעה)",en:"(or record a message)"},
 pick:{yi:"🖼️ אדער אויסקלייבן אן אנדער בילד",he:"🖼️ או לבחור תמונה אחרת",en:"🖼️ Or choose another picture"},
 auto:{yi:"א בילד פון דעם בלאט ווערט אליין צוגעלייגט",he:"צילום של הדף מצורף אוטומטית",en:"A picture of this page is attached automatically"},
 taking:{yi:"מ׳נעמט א בילד פון דעם בלאט…",he:"מצלם את הדף…",en:"Taking a picture of the page…"},
 noshot:{yi:"ס׳האט נישט געקענט נעמען א בילד – מען קען אויסקלייבן איינס",he:"לא הצלחנו לצלם – אפשר לבחור תמונה",en:"Couldn't take a picture – you can choose one"},
 rmshot:{yi:"✕ אראפנעמען דאס בילד",he:"✕ להסיר את התמונה",en:"✕ Remove picture"},
 gen:{yi:"— אלגעמיין —",he:"— כללי —",en:"— General —"},wp:{yi:"כל הפרק",he:"כל הפרק",en:"All"},pk:{yi:"פרק",he:"פרק",en:"Perek"},mi:{yi:"משנה",he:"משנה",en:"Mishna"}
};
const t=k=>{const L=lg();return T[k][L]||T[k].en};
const st=document.createElement("style");st.textContent=
"#fbDlg{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.45);display:none;align-items:center;justify-content:center;padding:12px}#fbDlg.on{display:flex}"+
"#fbBox{background:#fffaf0;border:2px solid #d9c9a0;border-radius:16px;max-width:460px;width:100%;max-height:92vh;overflow:auto;padding:16px;font:600 15px Heebo,sans-serif;color:#222;box-shadow:0 10px 40px rgba(0,0,0,.3)}"+
"#fbBox h3{margin:0 0 10px;font:800 19px Heebo,sans-serif;color:#1d3e7a}#fbBox label{display:block;margin:10px 0 4px}#fbBox select,#fbBox input[type=text],#fbBox textarea{width:100%;box-sizing:border-box;font:500 15px Heebo,sans-serif;padding:8px;border:1.5px solid #cbb98d;border-radius:10px;background:#fff}"+
"#fbBox .fbV{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center}#fbBox .fbV button{padding:8px 12px;border-radius:10px;border:1.5px solid #cbb98d;background:#fff;font:700 14px Heebo,sans-serif;cursor:pointer}#fbBox .fbV button.on{background:#c62828;color:#fff;border-color:#c62828}#fbAud{width:100%;margin-top:8px;display:none}#fbBox .req{color:#d32f2f;font-weight:900;margin-inline-start:3px}#fbDir{display:flex;gap:6px;flex-wrap:wrap}#fbDir select{flex:1;min-width:28%;font-size:14px!important;padding:7px 4px!important}#fbFile{display:none}#fbPick{display:inline-block;padding:8px 14px;border:1.5px solid #cbb98d;border-radius:10px;background:#fff;cursor:pointer;font:700 15px Heebo,sans-serif;margin:0}#fbBox textarea{min-height:110px;resize:vertical}#fbBox .fbAb{font-size:13px;color:#666;margin-bottom:4px}#fbBox .fbRow{display:flex;gap:8px;margin-top:14px}#fbBox .fbRow button{flex:1;padding:10px;border-radius:10px;border:0;font:800 15px Heebo,sans-serif;cursor:pointer}"+
"#fbSend{background:#1d3e7a;color:#fff}#fbCan{background:#e8e1cf;color:#333}#fbMsg{margin-top:10px;font-weight:700}#fbPrev{max-width:100%;max-height:160px;margin-top:6px;border-radius:8px;display:none}"+
"#fbOpen{display:block;width:100%;margin:8px 0;padding:10px;border-radius:12px;border:2px solid #d9c9a0;background:#fff;font:800 15px Heebo,sans-serif;color:#1d3e7a;cursor:pointer}"+
".fbk{border:0;background:none;cursor:pointer;font-size:16px;padding:0 4px;opacity:.65;margin-inline-start:auto}.fbk:hover{opacity:1}@media print{.fbk,#fbOpen,#fbDlg{display:none!important}}";
document.head.appendChild(st);
let shot=null,about="",aud=null,mr=null,srI=null,tmr=0;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function stopAll(){try{srI&&srI.stop()}catch(e){}try{mr&&mr.state!=="inactive"&&mr.stop()}catch(e){}}
function voice(b){aud=null;const mic=b.querySelector("#fbMic"),rec=b.querySelector("#fbRec"),del=b.querySelector("#fbRecDel"),pl=b.querySelector("#fbAud"),ta=b.querySelector("#fbText");
 if(mic)mic.onclick=()=>{if(srI){srI.stop();return}const r=new SR();const L=lg();r.lang=L==="en"?"en-US":"he-IL";r.continuous=true;r.interimResults=false;const base=ta.value;let got="";
  r.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)got+=(got?" ":"")+e.results[i][0].transcript;ta.value=(base?base+" ":"")+got};
  r.onend=()=>{srI=null;mic.classList.remove("on");mic.textContent=t("mic")};r.onerror=r.onend;srI=r;mic.classList.add("on");mic.textContent=t("micOn");try{r.start()}catch(e){r.onend()}};
 if(rec)rec.onclick=async()=>{if(mr&&mr.state==="recording"){mr.stop();return}
  let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){return}
  const ty=["audio/webm;codecs=opus","audio/mp4","audio/ogg;codecs=opus"].find(x=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(x))||"";
  const ch=[];mr=new MediaRecorder(st,ty?{mimeType:ty,audioBitsPerSecond:32000}:{audioBitsPerSecond:32000});
  mr.ondataavailable=e=>e.data.size&&ch.push(e.data);
  mr.onstop=()=>{clearInterval(tmr);st.getTracks().forEach(x=>x.stop());rec.classList.remove("on");rec.textContent=t("rec");
   const bl=new Blob(ch,{type:mr.mimeType||ty||"audio/webm"});const fr=new FileReader();fr.onload=()=>{if(fr.result.length<=1400000){aud=fr.result;pl.src=aud;pl.style.display="block";del.style.display=""}};fr.readAsDataURL(bl)};
  mr.start();rec.classList.add("on");let sec=0;rec.textContent=t("recOn")+" 0:00";
  tmr=setInterval(()=>{sec++;rec.textContent=t("recOn")+" "+Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");if(sec>=120)mr.stop()},1000)};
 if(del)del.onclick=()=>{aud=null;pl.removeAttribute("src");pl.style.display="none";del.style.display="none"};}
function shrink(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{let w=im.width,h=im.height,m=1280;if(w>m||h>m){const s=m/Math.max(w,h);w=Math.round(w*s);h=Math.round(h*s)}
 const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(im,0,0,w,h);let q=.75,d=c.toDataURL("image/jpeg",q);while(d.length>650000&&q>.3){q-=.15;d=c.toDataURL("image/jpeg",q)}res(d)};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(file)})}
function dlg(){let d=document.getElementById("fbDlg");if(d)return d;d=document.createElement("div");d.id="fbDlg";d.innerHTML='<div id="fbBox" role="dialog" aria-modal="true"></div>';document.body.appendChild(d);
 d.addEventListener("click",e=>{if(e.target===d)close()});return d}
function close(){stopAll();const d=document.getElementById("fbDlg");if(d)d.classList.remove("on")}
function curCard(){const cs=document.querySelectorAll("#main article.card");for(const a of cs){const r=a.getBoundingClientRect();if(r.bottom>90&&r.top<innerHeight)return a}return null}
function hasDir(){try{return typeof MNM!=="undefined"&&window.TXT&&typeof mas!=="undefined"}catch(e){return false}}
let D=null;
function dirHTML(){const L=lg(),li=L==="en"?0:L==="he"?1:2;const T0=window.TXT||{},O=(typeof ORDER!=="undefined"?ORDER:[]).filter(k=>T0[k]),ks=O.concat(Object.keys(T0).filter(k=>!O.includes(k)));
 const nm=k=>{try{return (MNM[k]&&MNM[k][li])||k}catch(e){return k}};
 return '<div id="fbDir"><select id="fbMas"><option value="">'+t("gen")+'</option>'+ks.map(k=>'<option value="'+k+'"'+(k===D.mas?" selected":"")+'>'+nm(k)+'</option>').join("")+'</select><select id="fbPk"></select><select id="fbMi"></select></div>'}
function fillDir(b){const ms=b.querySelector("#fbMas"),pk=b.querySelector("#fbPk"),mi=b.querySelector("#fbMi");const k=ms.value,TK=(window.TXT||{})[k]||{},a=[];Object.keys(TK).forEach(c=>(TK[c]||[]).forEach((x,i)=>a.push({c:+c,m:i+1})));
 const ps=[...new Set(a.map(x=>x.c))].sort((x,y)=>x-y);pk.style.display=mi.style.display=k?"":"none";
 if(!ps.includes(+D.c))D.c=ps[0]||1;pk.innerHTML=ps.map(c=>'<option value="'+c+'"'+(c==D.c?" selected":"")+'>'+t("pk")+' '+c+'</option>').join("");
 const mm=a.filter(x=>x.c==D.c).map(x=>x.m).sort((x,y)=>x-y);mi.innerHTML='<option value="0">'+t("wp")+'</option>'+mm.map(m=>'<option value="'+m+'"'+(m==D.m?" selected":"")+'>'+t("mi")+' '+m+'</option>').join("")}
function aboutText(b){if(!b.querySelector("#fbMas"))return about;const k=b.querySelector("#fbMas").value;if(!k)return "general";const c=b.querySelector("#fbPk").value,m=b.querySelector("#fbMi").value;return k+" "+c+(m!=="0"?":"+m:"")}
// automatic picture of what is on the screen behind the feedback window
let shotTok=0,h2cP=null;
function h2c(){if(window.html2canvas)return Promise.resolve(window.html2canvas);if(h2cP)return h2cP;
 const ld=src=>new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=()=>window.html2canvas?res(window.html2canvas):rej();s.onerror=rej;document.head.appendChild(s)});
 h2cP=ld(location.origin+"/js/html2canvas.min.js?v=1").catch(()=>ld("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js")).catch(()=>{h2cP=null;return null});return h2cP}
async function autoShot(){try{if(window.parent!==window){try{if(window.parent.fbAutoShot)return await window.parent.fbAutoShot()}catch(e){}}const f=await h2c();if(!f)return null;
 const c=await Promise.race([f(document.body,{x:window.scrollX,y:window.scrollY,width:window.innerWidth,height:window.innerHeight,windowWidth:document.documentElement.clientWidth,scale:Math.min(window.devicePixelRatio||1,1.5),useCORS:true,logging:false,backgroundColor:"#ffffff",ignoreElements:e=>e.id==="fbDlg"}),new Promise(r=>setTimeout(()=>r(null),15000))]);
 if(!c)return null;
 // split screen (Gemara + Daf Bites): html2canvas leaves iframes blank – draw each visible same-site iframe into the picture at its place
 try{const sc=c.width/window.innerWidth,cx=c.getContext("2d");for(const fr of document.querySelectorAll("iframe")){try{const r=fr.getBoundingClientRect();if(r.width<40||r.height<40||r.bottom<=0||r.top>=window.innerHeight||getComputedStyle(fr).display==="none")continue;const dd=fr.contentDocument,fw=fr.contentWindow;if(!dd||!dd.body)continue;
  const ic=await Promise.race([f(dd.body,{x:fw.scrollX,y:fw.scrollY,width:fw.innerWidth,height:fw.innerHeight,windowWidth:dd.documentElement.clientWidth,scale:Math.min(window.devicePixelRatio||1,1.5),useCORS:true,logging:false,backgroundColor:"#ffffff",ignoreElements:e=>e.id==="fbDlg"}),new Promise(z=>setTimeout(()=>z(null),12000))]);
  if(ic)cx.drawImage(ic,r.left*sc,r.top*sc,r.width*sc,r.height*sc)}catch(e){}}}catch(e){}
 let w=c.width,h=c.height,m=1280;if(w>m||h>m){const s=m/Math.max(w,h);w=Math.round(w*s);h=Math.round(h*s)}
 const o=document.createElement("canvas");o.width=w;o.height=h;o.getContext("2d").drawImage(c,0,0,w,h);let q=.75,d=o.toDataURL("image/jpeg",q);while(d.length>650000&&q>.3){q-=.15;d=o.toDataURL("image/jpeg",q)}return d}catch(e){return null}}
function open(ab,card){about=typeof ab==="string"?ab:"";shot=null;const d=dlg(),L=lg(),b=d.firstChild;b.dir=L==="en"?"ltr":"rtl";const dir=hasDir();
 if(dir){const a=card||curCard(),id=a&&a.id.match(/^m(\d+)-(\d+)$/);D={mas:mas,c:id?+id[1]:1,m:id?+id[2]:0}}
 const req='<span class="req">*</span>';
 b.innerHTML='<h3>'+t("title")+'</h3>'+(dir?'<label>'+t("about")+'</label>'+dirHTML():(about?'<div class="fbAb">'+t("about")+': '+about.replace(/</g,"&lt;")+'</div>':''))+
 '<label>'+t("kind")+req+'</label><select id="fbKind">'+["bug","content","idea","question","other"].map(k=>'<option value="'+k+'">'+(T.kinds[k][L]||T.kinds[k].en)+'</option>').join("")+'</select>'+
 '<label>'+t("msg")+req+' <small style="font-weight:500;color:#777">'+t("orrec")+'</small></label><textarea id="fbText" maxlength="4000"></textarea>'+
 '<div class="fbV">'+(SR?'<button type="button" id="fbMic">'+t("mic")+'</button>':'')+(window.MediaRecorder?'<button type="button" id="fbRec">'+t("rec")+'</button><button type="button" id="fbRecDel" style="display:none">'+t("recDel")+'</button>':'')+'</div><audio id="fbAud" controls></audio>'+
 '<label>'+t("shot")+'</label><div class="fbAb" id="fbShotSt">'+t("taking")+'</div><img id="fbPrev" alt=""><div class="fbV"><button type="button" id="fbShotDel" style="display:none">'+t("rmshot")+'</button><label id="fbPick" for="fbFile">'+t("pick")+'</label></div><input type="file" id="fbFile" accept="image/*">'+
 '<label>'+t("name")+'</label><input type="text" id="fbName" maxlength="100">'+
 '<label>'+t("contact")+'</label><input type="text" id="fbCon" maxlength="150">'+
 '<div class="fbRow"><button id="fbSend">'+t("send")+'</button><button id="fbCan">'+t("cancel")+'</button></div><div id="fbMsg"></div>';
 if(dir){fillDir(b);b.querySelector("#fbMas").onchange=e=>{D.mas=e.target.value;D.c=0;D.m=0;fillDir(b)};b.querySelector("#fbPk").onchange=e=>{D.c=+e.target.value;D.m=0;fillDir(b)}}
 try{const p=JSON.parse(localStorage.getItem("mish-fb")||"{}");b.querySelector("#fbName").value=p.n||"";b.querySelector("#fbCon").value=p.c||""}catch(e){}
 b.querySelector("#fbCan").onclick=close;voice(b);
 const pv=b.querySelector("#fbPrev"),st=b.querySelector("#fbShotSt"),rm=b.querySelector("#fbShotDel");const tok=++shotTok;const showShot=s=>{shot=s;if(s){pv.src=s;pv.style.display="block";rm.style.display="";st.textContent=t("auto")}else{pv.style.display="none";rm.style.display="none"}};rm.onclick=()=>{shotTok++;showShot(null);st.textContent=""};autoShot().then(s=>{if(tok!==shotTok)return;if(s)showShot(s);else st.textContent=t("noshot")});b.querySelector("#fbFile").onchange=async e=>{shotTok++;const f=e.target.files[0];if(!f)return;try{showShot(await shrink(f));st.textContent=""}catch(x){}};
 b.querySelector("#fbSend").onclick=send;d.classList.add("on");setTimeout(()=>b.querySelector("#fbText").focus(),50)}
async function send(){const b=document.getElementById("fbBox"),m=b.querySelector("#fbMsg"),btn=b.querySelector("#fbSend");const msg=b.querySelector("#fbText").value.trim();
 if(!msg&&!aud){m.textContent=t("empty");return}stopAll();
 const n=b.querySelector("#fbName").value.trim(),c=b.querySelector("#fbCon").value.trim();try{localStorage.setItem("mish-fb",JSON.stringify({n,c}))}catch(e){}
 const body={kind:b.querySelector("#fbKind").value,message:msg,name:n||null,contact:c||null,page:(location.pathname+location.search+" | "+aboutText(b)).slice(0,300),lang:lg().slice(0,5),ua:navigator.userAgent.slice(0,300),shot:shot,audio:aud,ticket:newTicket()};
 btn.disabled=true;m.textContent=t("sending");
 try{const r=await fetch(URL,{method:"POST",headers:{"apikey":KEY,"Authorization":"Bearer "+KEY,"Content-Type":"application/json","Prefer":"return=minimal"},body:JSON.stringify(body)});
  if(!r.ok)throw new Error(r.status);keepTicket(body.ticket);m.textContent=t("ok")+" "+t("ansN");setTimeout(close,3200)}catch(e){m.textContent=t("err");btn.disabled=false}}
window.openFeedback=open;window.fbAutoShot=autoShot;
// answers inside the app: every comment gets a secret ticket that stays on this device; only an answer that the owner approved comes back for it
const TK="mm-tix",tix=()=>{try{const a=JSON.parse(localStorage.getItem(TK)||"[]");return Array.isArray(a)?a:[]}catch(e){return []}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
function newTicket(){try{const a=new Uint8Array(16);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,"0")).join("")}catch(e){return null}}
function keepTicket(k){if(k)put(TK,[k,...tix()].slice(0,50))}
let ANS=[];const seen=()=>{try{return JSON.parse(localStorage.getItem("mm-tix-seen")||"[]")}catch(e){return []}};
async function answers(){const k=tix();if(!k.length||window.top!==window)return;let c={};try{c=JSON.parse(localStorage.getItem("mm-tix-a")||"{}")}catch(e){}
 if(!c.at||Date.now()-c.at>3600e3){try{const r=await fetch(URL.replace("mm_feedback","rpc/mm_replies_get"),{method:"POST",headers:{apikey:KEY,Authorization:"Bearer "+KEY,"Content-Type":"application/json"},body:JSON.stringify({p_tickets:k})});if(r.ok){c={at:Date.now(),a:await r.json()};put("mm-tix-a",c)}}catch(e){}}
 ANS=c.a||[];const n=ANS.filter(x=>!seen().includes(x.id));if(n.length)pill(n.length)}
function pill(n){if(document.getElementById("fbAns"))return;const b=document.createElement("button");b.id="fbAns";b.type="button";b.dir=lg()==="en"?"ltr":"rtl";b.textContent="💬 "+t("ansT")+(n>1?" ("+n+")":"");b.style.cssText="position:fixed;z-index:99998;left:50%;transform:translateX(-50%);bottom:calc(66px + env(safe-area-inset-bottom));background:#1d3e7a;color:#ffd770;border:2px solid #c9971c;border-radius:24px;padding:12px 20px;font:800 17px Heebo,Arial,sans-serif;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.3);max-width:92vw";b.onclick=()=>{b.remove();showAns()};document.body.appendChild(b)}
function showAns(){let d=document.getElementById("fbDlg");if(!d){d=document.createElement("div");d.id="fbDlg";document.body.appendChild(d)}d.innerHTML="";d.dir=lg()==="en"?"ltr":"rtl";const b=document.createElement("div");b.id="fbBox";b.setAttribute("role","dialog");const h=document.createElement("h3");h.textContent="💬 "+t("ansT");b.appendChild(h);
 ANS.forEach(x=>{const c=document.createElement("div");c.style.cssText="border:1.5px solid #cbb98d;border-radius:12px;background:#fff;padding:12px;margin:0 0 10px;font-weight:500;font-size:16px;line-height:1.5;white-space:pre-wrap";const q=document.createElement("div");q.style.cssText="color:#6a6250;font-size:15px;margin:0 0 8px";q.textContent=t("ansQ")+" "+(x.q||"🎙️");const a=document.createElement("div");a.dir="auto";a.textContent=x.a;c.append(q,a);b.appendChild(c)});
 const r=document.createElement("div");r.className="fbRow";const z=document.createElement("button");z.id="fbCan";z.textContent=t("cancel");z.onclick=()=>{d.classList.remove("on");d.remove()};r.appendChild(z);b.appendChild(r);d.appendChild(b);d.classList.add("on");put("mm-tix-seen",ANS.map(x=>x.id))}
window.fbAnswers=showAns;setTimeout(answers,4000);
// ⚙️ panel button
function panel(){const sp=document.getElementById("setp")||document.getElementById("dsetp");if(!sp){const hd=document.querySelector("header");if(hd&&!document.getElementById("fbHd")){const o=document.createElement("a");o.id="fbHd";o.href="#";o.textContent="💬";o.title=t("title");o.onclick=e=>{e.preventDefault();open(document.title)};hd.appendChild(o)}return}let o=document.getElementById("fbOpen");if(!o){o=document.createElement("button");o.id="fbOpen";o.onclick=()=>{document.body.classList.remove("set-open","dset-open");open(hasDir()?"":document.title)};sp.appendChild(o)}
 if(o.textContent!==t("btn"))o.textContent=t("btn")}
// 💬 on every mishna card / daf page
function cards(){document.querySelectorAll("article.card .ctop:not([data-fb])").forEach(h=>{h.dataset.fb=1;const bt=document.createElement("button");bt.className="fbk";bt.type="button";bt.title=t("title");bt.textContent="💬";
 bt.onclick=e=>{e.stopPropagation();const a=h.closest("article");const nm=(h.querySelector(".num")||{}).textContent||"",ti=(h.querySelector(".ctitle")||{}).textContent||"";open("",a)};h.appendChild(bt)})}
function run(){panel();cards()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
let q=0;new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;run()})}).observe(document.documentElement,{childList:true,subtree:true});
})();

/* quiz "why" – after answering, show the reason from this daf's own text */
(function(){
var QMAP={"arachin-2":[4,10,13],"arachin-3":[0,7,1],"arachin-4":[9,7,1],"arachin-5":[6,3,11],"arachin-6":[1,5,9],"arachin-7":[8,11,7],"arachin-8":[0,3,9],"arachin-9":[2,6,9],"arachin-10":[9,11,4],"arachin-11":[5,7,12],"arachin-12":[4,2,5],"arachin-13":[5,0,10],"arachin-14":[2,12,10],"arachin-15":[5,17,18],"arachin-16":[2,16,11],"arachin-17":[5,12,4],"arachin-18":[10,5,0],"arachin-19":[1,8,13],"arachin-20":[12,2,6],"arachin-21":[5,8,5],"arachin-22":[4,12,6],"arachin-23":[11,1,12],"arachin-24":[7,6,1],"arachin-25":[0,8,2],"arachin-26":[2,3,6],"arachin-27":[0,7,9],"arachin-28":[4,1,9],"arachin-29":[2,10,13,19,20],"arachin-30":[6,12,17,19],"arachin-31":[0,14,24,19,21],"arachin-32":[5,14,15,22],"arachin-33":[4,12,13,6],"arachin-34":[1,5,9],"bechoros-2":[2,9,26],"bechoros-3":[10,4,29],"bechoros-4":[2,16,19],"bechoros-5":[4,6,19],"bechoros-6":[16,11,25],"bechoros-7":[13,20,26],"bechoros-8":[20,23,34],"bechoros-9":[0,10,20],"bechoros-10":[3,12,18],"bechoros-11":[7,9,12],"bechoros-12":[2,16,12],"bechoros-13":[5,11,15],"bechoros-14":[4,9,16],"bechoros-15":[2,8,16],"bechoros-16":[3,7,14],"bechoros-17":[14,18,9],"bechoros-18":[4,9,23],"bechoros-19":[3,13,19],"bechoros-20":[0,9,17],"bechoros-21":[8,25,27],"bechoros-22":[0,2,15],"bechoros-23":[0,8,16],"bechoros-24":[2,16,18],"bechoros-25":[0,10,12],"bechoros-26":[1,19,25],"bechoros-27":[0,9,19],"bechoros-28":[3,13,25],"bechoros-29":[3,7,16],"bechoros-30":[2,5,27],"bechoros-31":[2,9,16],"bechoros-32":[0,7,15],"bechoros-33":[6,4,19],"bechoros-34":[0,7,9],"bechoros-35":[3,12,30],"bechoros-36":[2,17,18],"bechoros-37":[4,17,23],"temurah-2":[1,3,12],"temurah-3":[10,14,23],"temurah-4":[5,6,10],"temurah-5":[0,3,11],"temurah-6":[2,5,13],"temurah-7":[8,12,26],"temurah-8":[0,7,13],"temurah-9":[1,12,20],"temurah-10":[5,7,16],"temurah-11":[10,11,20],"temurah-12":[1,12,19],"temurah-13":[0,8,13],"temurah-14":[6,15,24],"temurah-15":[1,15,19],"temurah-16":[2,6,17],"temurah-17":[2,13,19],"temurah-18":[12,5,25],"sukkah-32a":[4,9,null],"sukkah-32b":[2,6,7],"sukkah-33a":[4,12,13],"sukkah-33b":[1,8,11],"sukkah-34a":[2,null,3],"sukkah-34b":[5,6,null],"sukkah-35a":[2,null,7],"sukkah-35b":[6,9,10]};
function txt(e){return (e.innerText||e.textContent||"").replace(/\s+/g," ").trim()}
function toks(s){return (s.toLowerCase().replace(/[\u0591-\u05C7]/g,"").match(/[\p{L}\p{N}'׳״"]+/gu)||[]).map(function(w){return w.replace(/^[ו]|['׳״"]/g,"")}).filter(function(w){return w.length>1})}
var STOP=/^(the|and|of|to|in|is|a|on|for|what|who|why|how|does|did|was|were|are|by|with|according|this|that|it|be|vas|וואס|ווער|פארוואס|וויאזוי|וויפיל|איז|און|דער|די|דאס|פון|אויף|מיט|נישט|לויט|מה|מי|למה|כמה|של|על|את|לא|הוא|היא|זה|אין|אם)$/;
function score(box,q,a){var bt=" "+toks(txt(box)).join(" ")+" ",s=0;toks(a).forEach(function(w){if(!STOP.test(w)&&bt.indexOf(" "+w+" ")>=0)s+=3});toks(q).forEach(function(w){if(!STOP.test(w)&&bt.indexOf(" "+w+" ")>=0)s+=1});return s}
var L=document.documentElement.lang||"yi";
var W={yi:{why:"💡 פארוואס:",right:"✓ ריכטיג!",wrong:"✗ נישט ריכטיג – דער ריכטיגער ענטפער:",see:"↑ זע אויפן דף"},he:{why:"💡 למה:",right:"✓ נכון!",wrong:"✗ לא נכון – התשובה הנכונה:",see:"↑ ראה בדף"},en:{why:"💡 Why:",right:"✓ Correct!",wrong:"✗ Not correct – the right answer:",see:"↑ See it on the page"}}[L]||null;
if(!W)return;
var st=document.createElement("style");st.textContent=".qwhy{margin:8px 0 0;padding:10px 12px;border-radius:12px;background:#fff8e1;border:1.5px solid #e0c46a;font-size:15px;line-height:1.55}.qwhy b{color:var(--blue)}.qwhy a{display:inline-block;margin-top:4px;font-weight:700;color:var(--blue)}";document.head.appendChild(st);
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".qq button");if(!b)return;var d=b.closest(".qq");setTimeout(function(){if(d.querySelector(".qwhy"))return;var ok=b.dataset.o==="0",cb=d.querySelector('[data-o="0"]');if(!cb)return;var q=txt(d.querySelector("p")).replace(/^\d+\.\s*/,""),a=txt(cb);
var pool=[].slice.call(document.querySelectorAll("main .v-f .box, main .v-f .mko, main .v-f table tr"));if(!pool.length)pool=[].slice.call(document.querySelectorAll("main .box, main .mko"));
var best=null,bs=0,bl=1e9;pool.forEach(function(x){if(x.closest(".quiz"))return;var s=score(x,q,a);if(x.classList.contains("mko")){var hh=x.closest(".mk")&&x.closest(".mk").querySelector(".mkh");if(hh)s+=score(hh,q,"")}var l=(x.textContent||"").length;if(s>bs||(s==bs&&s>0&&l<bl)){bs=s;best=x;bl=l}});
function show(x){if(x.classList.contains("mk"))return x.querySelector(".mkh").textContent.replace(/^⚖️\s*/,"").trim()+" – "+[].map.call(x.querySelectorAll(".mko"),function(o){return o.querySelector(".w").textContent.trim()+": "+o.querySelector(".w+div").textContent.trim()}).join(" · ");if(x.classList.contains("tw"))return x.querySelector(".tt").textContent.trim()+": "+[].slice.call(x.querySelectorAll("tr"),1).map(function(r){return [].map.call(r.children,function(c){return c.textContent.trim()}).join(" – ")}).join(" · ");if(x.classList.contains("mko")){var mk=x.closest(".mk"),hd=mk&&mk.querySelector(".mkh"),w=x.querySelector(".w");var body=[].slice.call(x.childNodes).filter(function(n){return n!==w}).map(function(n){return (n.textContent||"").trim()}).join(" ");return (hd?hd.textContent.replace(/^⚖️\s*/,"").trim()+" – ":"")+(w?w.textContent.trim()+": ":"")+body}if(x.tagName=="TR"){var tb=x.closest("table"),hr=tb&&tb.querySelector("tr"),cs=[].slice.call(x.children).map(function(c){return c.textContent.trim()});var ttl=tb&&tb.previousElementSibling&&/tt|tbt|ttl/.test(tb.previousElementSibling.className||"")?tb.previousElementSibling.textContent.trim()+" – ":"";if(hr&&hr!==x){var hs=[].slice.call(hr.children).map(function(c){return c.textContent.trim()});return ttl+cs[0]+": "+cs.slice(1).map(function(c,i){return (hs[i+1]?hs[i+1]+" – ":"")+c}).join(" · ")}return ttl+cs.join(" – ")}return txt(x)}
var HW=window.QWHY&&window.QWHY[+d.dataset.i];var pg=(location.pathname.split("/").pop()||"").replace(/\.(he|en)\.html$|\.html$/,""),MX=window.QMI||QMAP[pg];if(MX&&MX[+d.dataset.i]!=null&&pool[MX[+d.dataset.i]]){best=pool[MX[+d.dataset.i]];bs=99}var QK=window.QK&&window.QK[+d.dataset.i],QE=QK&&document.querySelector('[data-k="'+QK+'"]');if(QE){best=QE;bs=99}
var box=document.createElement("div");box.className="qwhy";var h=(ok?"<b>"+W.right+"</b>":"<b>"+W.wrong+"</b> "+a.replace(/</g,"&lt;"));
if(HW||(best&&bs>=3)){var t=HW||show(best);if(t.length>420)t=t.slice(0,400).replace(/\s\S*$/,"")+"…";h+="<br><b>"+W.why+"</b> "+t.replace(/</g,"&lt;");box.innerHTML=h;var a2=document.createElement("a");a2.href="#";a2.textContent=W.see;a2.onclick=function(ev){ev.preventDefault();var vf=best.closest(".v-f");if(vf&&getComputedStyle(vf).display=="none"){var fb=document.querySelector('.vtog [data-v="full"]');if(fb)fb.click()}best.scrollIntoView({behavior:"smooth",block:"center"});best.classList.add("tgt");setTimeout(function(){best.classList.remove("tgt")},2500)};if(best&&!HW||best&&HW){box.appendChild(document.createElement("br"));box.appendChild(a2)}}else box.innerHTML=h;
d.appendChild(box)},0)},true);
})();

/* If a phone filter stops the lower half (Daf Bites), show a clear note instead of the filter's page. Nothing is bypassed. */
(function(){var f=document.getElementById("splitFrame");if(!f)return;
var T={yi:["דער פילטער אויפן טעלעפאן האט אפגעשטעלט די זייט","אויפן בלאט איז דא נאר תורה. בעט די פילטער-פירמע זיי זאלן ערלויבן די אדרעס:","פארמאך"],he:["הסינון בטלפון עצר את הדף הזה","בדף יש רק דברי תורה. בקשו מחברת הסינון לאשר את הכתובת:","סגור"],en:["The filter on this phone stopped this page","The page has only Torah. Ask the filter company to allow this address:","Close"]};
var n;function off(){if(n){n.remove();n=null}f.style.visibility=""}
f.addEventListener("load",function(){off();var s=f.getAttribute("src");if(!s||s=="about:blank")return;var ok=false;try{ok=!!f.contentDocument.querySelector('meta[content^="MyMishna"],script[src*="feedback.js"]')}catch(e){}
if(ok)return;var L=T.yi,r=f.getBoundingClientRect();f.style.visibility="hidden";
n=document.createElement("div");n.dir="rtl";n.style.cssText="position:fixed;left:0;right:0;bottom:0;top:"+Math.max(0,r.top)+"px;background:#fffdf6;color:#1d3e7a;padding:22px 18px;text-align:center;font:600 17px/1.6 Heebo,sans-serif;overflow:auto;z-index:50";
[L[0],L[1],location.host].forEach(function(t,i){var p=document.createElement(i==0?"h3":"p");p.textContent=t;p.style.margin="0 0 10px";if(i==2){p.dir="ltr";p.style.userSelect="all";p.style.fontWeight=900}n.appendChild(p)});
document.body.appendChild(n);
var x=new MutationObserver(function(){if(!document.body.classList.contains("split")){off();x.disconnect()}});x.observe(document.body,{attributes:true,attributeFilter:["class"]})})})();

/* "see it in the Gemara" links open the split screen: daf on top, charts below */
document.addEventListener("click",function(ev){if(window.top!==window||ev.defaultPrevented||ev.ctrlKey||ev.metaKey)return;var a=ev.target.closest&&ev.target.closest("a.dl");if(!a)return;var h=a.getAttribute("href")||"",m=h.match(/^(gemara-[\w-]+\.html)(#.*)?$/);if(!m)return;ev.preventDefault();location.href=m[1]+"?split=1"+(m[2]||"")});
document.addEventListener("click",function(ev){if(window.top!==window||!ev.target.closest||ev.target.closest("a,button,select,summary,input,textarea"))return;var b=ev.target.closest("main [data-g]"),g=document.querySelector("a.gml");if(!b||!g)return;ev.stopPropagation();location.href=g.getAttribute("href").split("#")[0]+"?split=1#"+b.getAttribute("data-g")},true);

/* the bottom menu, on every daf page */
(function(){if(window.top!==window)return;var s=document.createElement("script");s.src="../js/menu.js?v=6da8007d";document.head.appendChild(s)})();
/* PDF of this daf, and print the whole masechta */(function(){if(window.top!==window)return;var f=location.pathname.split("/").pop(),m=f.match(/^(list-)?([a-z]+)(?:-(\d+[ab]?))?(?:\.(he|en))?(?:\.html)?$/);if(!m||(!m[1]&&!m[3])||f.indexOf("gemara")===0)return;var L=m[4]||"yi",T={yi:["📤 דער דף אלס PDF","🖨️ דרוקן די גאנצע מסכת"],he:["📤 הדף כ־PDF","🖨️ הדפסת כל המסכת"],en:["📤 This daf as a PDF","🖨️ Print the whole masechta"]}[L];function go(){if(document.querySelector(".pdfrow"))return;var r=document.createElement("div");r.className="pdfrow";r.style.cssText="display:flex;gap:6px;max-width:760px;margin:8px auto;padding:0 16px;box-sizing:border-box";function b(t,d){var x=document.createElement("button");x.type="button";x.textContent=t;x.style.cssText="flex:1;border:1.5px solid #b8860b;background:#fffaf0;color:#5b4300;border-radius:12px;padding:8px 6px;font:700 14px Heebo,Arial,sans-serif;cursor:pointer;min-height:40px";x.onclick=function(){location.href="print.html?r=2&m="+m[2]+"&d="+d+"&l="+L};r.appendChild(x)}if(!m[1])b(T[0],m[3]);b(T[1],"all");var a=document.querySelector(m[1]?".ls":"details.toc");if(!a)a=document.querySelector("main");if(!a)return;if(m[1])a.parentNode.insertBefore(r,a);else a.parentNode.insertBefore(r,a.nextSibling);if(a.closest("main"))r.style.padding="0"}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(go,60)});else setTimeout(go,60)})();
/* the bar of the daf pages */(function(){var s=document.createElement("script");s.src="../js/more.js?v=69d35cb7";document.head.appendChild(s)})();
