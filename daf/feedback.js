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
 shot:{yi:"📷 צולייגן א בילד (סקרינשאט) – נישט נויטיג",he:"📷 לצרף תמונה (צילום מסך) – לא חובה",en:"📷 Attach a screenshot – optional"},
 name:{yi:"נאמען – נישט נויטיג",he:"שם – לא חובה",en:"Name – optional"},
 contact:{yi:"אימעיל אדער טעלעפאן – נישט נויטיג",he:"אימייל או טלפון – לא חובה",en:"Email or phone – optional"},
 send:{yi:"שיקן",he:"שליחה",en:"Send"},cancel:{yi:"צומאכן",he:"סגירה",en:"Close"},
 sending:{yi:"שיקט…",he:"שולח…",en:"Sending…"},
 ok:{yi:"✅ א דאנק! מיר האבן באקומען אייער הערה.",he:"✅ תודה! ההערה התקבלה.",en:"✅ Thank you! We got your message."},
 err:{yi:"⚠️ עס איז נישט געגאנגען. פרובירט נאכאמאל.",he:"⚠️ השליחה נכשלה. נסו שוב.",en:"⚠️ Could not send. Please try again."},
 empty:{yi:"ביטע שרייבט א הערה",he:"נא לכתוב הערה",en:"Please write a message"},
 about:{yi:"וועגן",he:"לגבי",en:"About"}
};
const t=k=>{const L=lg();return T[k][L]||T[k].en};
const st=document.createElement("style");st.textContent=
"#fbDlg{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.45);display:none;align-items:center;justify-content:center;padding:12px}#fbDlg.on{display:flex}"+
"#fbBox{background:#fffaf0;border:2px solid #d9c9a0;border-radius:16px;max-width:460px;width:100%;max-height:92vh;overflow:auto;padding:16px;font:600 15px Heebo,sans-serif;color:#222;box-shadow:0 10px 40px rgba(0,0,0,.3)}"+
"#fbBox h3{margin:0 0 10px;font:800 19px Heebo,sans-serif;color:#1d3e7a}#fbBox label{display:block;margin:10px 0 4px}#fbBox select,#fbBox input[type=text],#fbBox textarea{width:100%;box-sizing:border-box;font:500 15px Heebo,sans-serif;padding:8px;border:1.5px solid #cbb98d;border-radius:10px;background:#fff}"+
"#fbBox textarea{min-height:110px;resize:vertical}#fbBox .fbAb{font-size:13px;color:#666;margin-bottom:4px}#fbBox .fbRow{display:flex;gap:8px;margin-top:14px}#fbBox .fbRow button{flex:1;padding:10px;border-radius:10px;border:0;font:800 15px Heebo,sans-serif;cursor:pointer}"+
"#fbSend{background:#1d3e7a;color:#fff}#fbCan{background:#e8e1cf;color:#333}#fbMsg{margin-top:10px;font-weight:700}#fbPrev{max-width:100%;max-height:160px;margin-top:6px;border-radius:8px;display:none}"+
"#fbOpen{display:block;width:100%;margin:8px 0;padding:10px;border-radius:12px;border:2px solid #d9c9a0;background:#fff;font:800 15px Heebo,sans-serif;color:#1d3e7a;cursor:pointer}"+
".fbk{border:0;background:none;cursor:pointer;font-size:16px;padding:0 4px;opacity:.65;margin-inline-start:auto}.fbk:hover{opacity:1}@media print{.fbk,#fbOpen,#fbDlg{display:none!important}}";
document.head.appendChild(st);
let shot=null,about="";
function shrink(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{let w=im.width,h=im.height,m=1280;if(w>m||h>m){const s=m/Math.max(w,h);w=Math.round(w*s);h=Math.round(h*s)}
 const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(im,0,0,w,h);let q=.75,d=c.toDataURL("image/jpeg",q);while(d.length>650000&&q>.3){q-=.15;d=c.toDataURL("image/jpeg",q)}res(d)};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(file)})}
function dlg(){let d=document.getElementById("fbDlg");if(d)return d;d=document.createElement("div");d.id="fbDlg";d.innerHTML='<div id="fbBox" role="dialog" aria-modal="true"></div>';document.body.appendChild(d);
 d.addEventListener("click",e=>{if(e.target===d)close()});return d}
function close(){const d=document.getElementById("fbDlg");if(d)d.classList.remove("on")}
function open(ab){about=ab||"";shot=null;const d=dlg(),L=lg(),b=d.firstChild;b.dir=L==="en"?"ltr":"rtl";
 b.innerHTML='<h3>'+t("title")+'</h3>'+(about?'<div class="fbAb">'+t("about")+': '+about.replace(/</g,"&lt;")+'</div>':'')+
 '<label>'+t("kind")+'</label><select id="fbKind">'+["bug","content","idea","question","other"].map(k=>'<option value="'+k+'">'+(T.kinds[k][L]||T.kinds[k].en)+'</option>').join("")+'</select>'+
 '<label>'+t("msg")+'</label><textarea id="fbText" maxlength="4000"></textarea>'+
 '<label>'+t("shot")+'</label><input type="file" id="fbFile" accept="image/*"><img id="fbPrev" alt="">'+
 '<label>'+t("name")+'</label><input type="text" id="fbName" maxlength="100">'+
 '<label>'+t("contact")+'</label><input type="text" id="fbCon" maxlength="150">'+
 '<div class="fbRow"><button id="fbSend">'+t("send")+'</button><button id="fbCan">'+t("cancel")+'</button></div><div id="fbMsg"></div>';
 try{const p=JSON.parse(localStorage.getItem("mish-fb")||"{}");b.querySelector("#fbName").value=p.n||"";b.querySelector("#fbCon").value=p.c||""}catch(e){}
 b.querySelector("#fbCan").onclick=close;
 b.querySelector("#fbFile").onchange=async e=>{const f=e.target.files[0];const pv=b.querySelector("#fbPrev");if(!f){shot=null;pv.style.display="none";return}try{shot=await shrink(f);pv.src=shot;pv.style.display="block"}catch(x){shot=null}};
 b.querySelector("#fbSend").onclick=send;d.classList.add("on");setTimeout(()=>b.querySelector("#fbText").focus(),50)}
async function send(){const b=document.getElementById("fbBox"),m=b.querySelector("#fbMsg"),btn=b.querySelector("#fbSend");const msg=b.querySelector("#fbText").value.trim();
 if(!msg){m.textContent=t("empty");return}
 const n=b.querySelector("#fbName").value.trim(),c=b.querySelector("#fbCon").value.trim();try{localStorage.setItem("mish-fb",JSON.stringify({n,c}))}catch(e){}
 const body={kind:b.querySelector("#fbKind").value,message:msg,name:n||null,contact:c||null,page:(location.pathname+location.search+location.hash+(about?" | "+about:"")).slice(0,300),lang:lg().slice(0,5),ua:navigator.userAgent.slice(0,300),shot:shot};
 btn.disabled=true;m.textContent=t("sending");
 try{const r=await fetch(URL,{method:"POST",headers:{"apikey":KEY,"Authorization":"Bearer "+KEY,"Content-Type":"application/json","Prefer":"return=minimal"},body:JSON.stringify(body)});
  if(!r.ok)throw new Error(r.status);m.textContent=t("ok");setTimeout(close,1800)}catch(e){m.textContent=t("err");btn.disabled=false}}
window.openFeedback=open;
// ⚙️ panel button
function panel(){const sp=document.getElementById("setp")||document.getElementById("dsetp");if(!sp)return;let o=document.getElementById("fbOpen");if(!o){o=document.createElement("button");o.id="fbOpen";o.onclick=()=>{document.body.classList.remove("set-open","dset-open");open(document.title)};sp.appendChild(o)}
 if(o.textContent!==t("btn"))o.textContent=t("btn")}
// 💬 on every mishna card / daf page
function cards(){document.querySelectorAll("article.card .ctop:not([data-fb])").forEach(h=>{h.dataset.fb=1;const bt=document.createElement("button");bt.className="fbk";bt.type="button";bt.title=t("title");bt.textContent="💬";
 bt.onclick=e=>{e.stopPropagation();const a=h.closest("article");const nm=(h.querySelector(".num")||{}).textContent||"",ti=(h.querySelector(".ctitle")||{}).textContent||"";open(((a&&a.id)||"")+" "+nm+" "+ti)};h.appendChild(bt)})}
function run(){panel();cards()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
let q=0;new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;run()})}).observe(document.documentElement,{childList:true,subtree:true});
})();
