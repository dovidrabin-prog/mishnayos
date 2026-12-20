// Children profiles, progress, check-offs and quizzes (saved on this device)
(function(){
const KEY="mish-kids-v1";
const LV={
 easy:{n:[ "Easy","קל","גרינג"],q:3,opts:3,view:"short",
   d:["Short summary of each mishna. Quiz: 3 simple questions, 3 choices. Good for about ages 7–9.",
      "סיכום קצר לכל משנה. בוחן: 3 שאלות פשוטות, 3 תשובות. מתאים בערך לגיל 7–9.",
      "א קורצע סיכום פון יעדע משנה. פארהער: 3 פשוטע שאלות, 3 תשובות. פאסיג בערך פאר 7–9 יאר."]},
 medium:{n:["Medium","בינוני","מיטל"],q:5,opts:3,view:"full",
   d:["Full flowchart with every case. Quiz: up to 5 questions, 3 choices – the din and why. About ages 9–11.",
      "תרשים מלא עם כל המקרים. בוחן: עד 5 שאלות, 3 תשובות – הדין והטעם. בערך גיל 9–11.",
      "פולער טשארט מיט אלע פאלן. פארהער: ביז 5 שאלות, 3 תשובות – דער דין און פארוואס. בערך 9–11 יאר."]},
 hard:{n:["Hard","קשה","שווער"],q:8,opts:4,view:"full",
   d:["Full flowchart plus the mishna text. Quiz: 8 questions, 4 choices – rulings, who says what (Beis Shammai / Beis Hillel / Tannaim) and the lists. Ages 11+.",
      "תרשים מלא וגם לשון המשנה. בוחן: 8 שאלות, 4 תשובות – דינים, מי אומר מה (ב״ש / ב״ה / תנאים) והרשימות. גיל 11 ומעלה, וגם למבוגרים.",
      "פולער טשארט מיט די משנה. פארהער: 8 שאלות, 4 תשובות – דינים, ווער זאגט וואס (ב״ש / ב״ה / תנאים) און די רשימות. 11 יאר און העכער, אויך פאר ערוואקסענע."]}
};
const TX={
 en:{dash:"Parents",learned:"learned",avgQ:"quiz average",tested:"quizzes",review:"to review",perekT:"Perek",recent:"Recent",noAct:"Nothing yet – start learning!",alone:"Learn alone",together:"Together",learningTog:"Learning together",pickHelp:"Tap a name to learn alone. Tick 👥 next to several names and press \"Start together\" to learn as a group.",startTog:"Start together",turn:"{N}'s turn",soonQ:"Questions for this mishna are coming soon. You can still mark it as finished.",who:"Who is learning today?",add:"➕ Add a child",name:"Name",age:"Age",level:"Level",qs:"Quiz questions",save:"Save",cancel:"Cancel",start:"Start learning",edit:"✏️",del:"Remove",guest:"Continue without a name",done:"finished",ofT:"of",understood:"Finished & understood",quiz:"🧠 Quiz",switchK:"Change",q:"Question",next:"Next ➜",finish:"Finish",right:"Right! ✓",wrong:"Not quite – the answer is:",score:"Score",again:"Try again",close:"Close",markIt:"Great job! Marked as finished ✓",ruling:"What is the ruling (the end result)?",belongs:"Which of these is part of THIS mishna?",says:"What does {X} say?",inList:"Which of these is in this mishna's list?",title:"What is this mishna about?",best:"best",saved:"Saved on this device",progress:"Progress",ageHint:"The level is picked from the age – you can change it."},
 he:{dash:"סקירה",learned:"נלמדו",avgQ:"ממוצע בחנים",tested:"בחנים",review:"לחזור",perekT:"פרק",recent:"לאחרונה",noAct:"עדיין כלום – בואו נתחיל!",alone:"ללמוד לבד",together:"ביחד",learningTog:"לומדים ביחד",pickHelp:"הקישו על שם כדי ללמוד לבד. סמנו 👥 ליד כמה שמות ולחצו ״להתחיל ביחד״ כדי ללמוד בקבוצה.",startTog:"להתחיל ביחד",turn:"התור של {N}",soonQ:"שאלות למשנה זו יגיעו בקרוב. אפשר לסמן שסיימת.",who:"מי לומד היום?",add:"➕ הוסף לומד",name:"שם",age:"גיל",level:"רמה",qs:"שאלות בבוחן",save:"שמור",cancel:"ביטול",start:"להתחיל ללמוד",edit:"✏️",del:"הסר",guest:"להמשיך בלי שם",done:"סיים",ofT:"מתוך",understood:"סיימתי והבנתי",quiz:"🧠 בוחן",switchK:"החלף",q:"שאלה",next:"הבא ➜",finish:"סיום",right:"נכון! ✓",wrong:"לא בדיוק – התשובה:",score:"ציון",again:"נסה שוב",close:"סגור",markIt:"כל הכבוד! סומן כנלמד ✓",ruling:"מה הדין (התוצאה)?",belongs:"איזה מאלה שייך למשנה הזאת?",says:"מה אומר {X}?",inList:"מה מאלה נמצא ברשימה של המשנה?",title:"במה עוסקת המשנה?",best:"הכי טוב",saved:"נשמר במכשיר הזה",progress:"התקדמות",ageHint:"הרמה נבחרת לפי הגיל – אפשר לשנות."},
 yi:{dash:"איבערבליק",learned:"געלערנט",avgQ:"דורכשניט פארהערן",tested:"פארהערן",review:"איבערחזרן",perekT:"פרק",recent:"לעצטנס",noAct:"נאך גארנישט – לאמיר אנהייבן!",alone:"לערנען אליין",together:"צוזאמען",learningTog:"מען לערנט צוזאמען",pickHelp:"דריקט אויף א נאמען צו לערנען אליין. צייכנט אן 👥 ביי עטליכע נעמען און דריקט ״אנהייבן צוזאמען״ צו לערנען אין א גרופע.",startTog:"אנהייבן צוזאמען",turn:"{N}׳ס ריי",soonQ:"שאלות פאר די משנה קומען באלד. מען קען שוין אנצייכענען אז מען האט געלערנט.",who:"ווער לערנט היינט?",add:"➕ צולייגן א לערנער",name:"נאמען",age:"עלטער",level:"שטאפל",qs:"שאלות אין פארהער",save:"אפהיטן",cancel:"צוריק",start:"אנהייבן לערנען",edit:"✏️",del:"אראפנעמען",guest:"ווייטער אן א נאמען",done:"פארטיג",ofT:"פון",understood:"געלערנט און פארשטאנען",quiz:"🧠 פארהער",switchK:"טוישן",q:"שאלה",next:"ווייטער ➜",finish:"ענדיגן",right:"ריכטיג! ✓",wrong:"נישט גאנץ – די ריכטיגע תשובה:",score:"מארק",again:"נאכאמאל",close:"צומאכן",markIt:"יישר כח! אנגעצייכנט אלס געלערנט ✓",ruling:"וואס איז דער דין (דער סוף)?",belongs:"וועלכעס פון די געהערט צו דער משנה?",says:"וואס זאגט {X}?",inList:"וועלכעס פון די איז אין דער רשימה פון דער משנה?",title:"וועגן וואס רעדט די משנה?",best:"בעסטע",saved:"אפגעהיטן אויף דעם מכשיר",progress:"פארשריט",ageHint:"דער שטאפל ווערט אויסגעקליבן לויט דעם עלטער – מען קען טוישן."}
};
let ST={kids:[],active:null};
try{ST=JSON.parse(localStorage.getItem(KEY))||ST}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}};
const ADULT_TX={
 en:{markIt:"Marked as learned ✓",noAct:"Nothing learned yet",score:"Result",again:"Try again",right:"Correct ✓",wrong:"Not quite – the correct answer:"},
 he:{markIt:"סומן כנלמד ✓",noAct:"עדיין לא נלמד כלום",score:"תוצאה",again:"שוב",right:"נכון ✓",wrong:"לא מדויק – התשובה הנכונה:",quiz:"🧠 חזרה",tested:"חזרות",avgQ:"ממוצע חזרות"},
 yi:{markIt:"אנגעצייכנט אלס געלערנט ✓",noAct:"נאך גארנישט געלערנט",score:"רעזולטאט",again:"נאכאמאל",right:"ריכטיג ✓",wrong:"נישט גאנץ – די ריכטיגע תשובה:",quiz:"🧠 חזרה",tested:"חזרות",avgQ:"דורכשניט חזרות"}};
const isAdult=()=>{try{const ids=(ST.group&&ST.group.length)?ST.group:(ST.active?[ST.active]:[]);const ks=ids.map(id=>ST.kids.find(k=>k.id===id)).filter(Boolean);return ks.length>0&&ks.every(k=>+k.age>=18)}catch(e){return false}};
const tx=()=>{const l=window.lang||"yi";return isAdult()?Object.assign({},TX[l],ADULT_TX[l]):TX[l]};
const LIx=()=>({en:0,he:1,yi:2})[window.lang||"yi"];
const kid=()=>ST.kids.find(k=>k.id===ST.active)||null;
const keyOf=(c,m)=>window.mas+":"+c+":"+m;
const lvlForAge=a=>a<=8?"easy":a<=10?"medium":"hard";
const E=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const group=()=>{const ids=(ST.group&&ST.group.length?ST.group:(ST.active?[ST.active]:[]));return ids.map(id=>ST.kids.find(k=>k.id===id)).filter(Boolean)};
const doneOf=(k,c,m)=>!!(k&&k.done&&k.done[keyOf(c,m)]);
const cntOf=(k,pre)=>k&&k.done?Object.keys(k.done).filter(x=>x.startsWith(pre)).length:0;
window.KIDS={isAdult:()=>isAdult(),buildQuiz,
 kid,group,
 isDone:(c,m)=>{const g=group();return g.length>0&&g.every(k=>doneOf(k,c,m))},
 score:(c,m)=>{const k=kid();return k&&k.scores?k.scores[keyOf(c,m)]:null},
 viewForKid:()=>{const g=group();if(!g.length)return null;return g.some(k=>k.level!=="easy")?"full":"short"},
 showText:()=>true,
 toggleDone:(c,m,id)=>{const k=ST.kids.find(x=>x.id===(id||ST.active));if(!k)return openPicker();k.done=k.done||{};const kk=keyOf(c,m);if(k.done[kk])delete k.done[kk];else k.done[kk]=Date.now();save()},
 count:()=>cntOf(kid(),window.mas+":"),
 countPerek:c=>{const g=group();if(!g.length)return 0;return Math.min(...g.map(k=>cntOf(k,window.mas+":"+c+":")))},
 chip:()=>{const t=tx(),g=group(),tot=(MAS[window.mas]||{D:[]}).D.length;
   if(!ST.kids.length)return '<button class="kidchip" data-kid-open="1">👤 '+t.who+'</button>';
   const ids=g.map(k=>k.id);
   let h='<div class="kidrow">'+ST.kids.map(k=>'<button class="kpill'+(ids.includes(k.id)?" on":"")+'" data-solo="'+k.id+'" title="'+t.alone+'">'+E(k.name)+' <small>'+cntOf(k,window.mas+":")+'/'+tot+'</small></button>').join("");
   h+='<button class="kpill tog'+(g.length>1?" on":"")+'" data-together="1">👥 '+t.together+'</button><button class="kpill add" data-kid-open="1">⚙️ / ➕</button><button class="kpill dash" data-dash="1">📊 '+t.dash+'</button></div>';
   if(g.length>1)h+='<div class="kmode">👥 '+t.learningTog+': '+g.map(k=>E(k.name)).join(", ")+'</div>';
   return h},
 cardBar:(c,m)=>{const t=tx(),g=group();
   let h='<div class="kbar">';
   if(g.length>1)h+=g.map(k=>{const d=doneOf(k,c,m),sc=k.scores&&k.scores[keyOf(c,m)];return '<label class="kchk'+(d?" on":"")+'"><input type="checkbox" data-done="'+c+'-'+m+'" data-kid="'+k.id+'"'+(d?" checked":"")+'> '+E(k.name)+(sc?' <small>'+sc.best+'%</small>':'')+'</label>'}).join("");
   else{const d=KIDS.isDone(c,m),sc=KIDS.score(c,m);h+='<label class="kchk'+(d?" on":"")+'"><input type="checkbox" data-done="'+c+'-'+m+'"'+(d?" checked":"")+'> '+t.understood+'</label>'+(sc?'<span class="kscore">'+t.best+': '+sc.best+'%</span>':'')}
   return h+'<button class="kquiz" data-quiz="'+c+'-'+m+'">'+t.quiz+'</button></div>'},
 openPicker
};
function modal(html){let m=document.getElementById("kmodal");if(!m){m=document.createElement("div");m.id="kmodal";document.body.appendChild(m)}m.innerHTML='<div class="kbox">'+html+'</div>';m.style.display="flex";return m}
function closeModal(){const m=document.getElementById("kmodal");if(m)m.style.display="none"}
function openPicker(){
 const t=tx(),li=LIx(),tot=(MAS[window.mas]||{D:[]}).D.length,ids=group().map(k=>k.id);
 let h='<h2>'+t.who+'</h2>';
 if(ST.kids.length)h+='<p class="khint" style="font-size:14px">'+t.pickHelp+'</p>';
 h+='<div class="klist">';
 ST.kids.forEach(k=>{const n=cntOf(k,window.mas+":");
   h+='<div class="kcard'+(ids.includes(k.id)?" cur":"")+'"><label class="ktog" title="'+t.together+'"><input type="checkbox" class="kgrp" value="'+k.id+'"'+(ids.includes(k.id)&&ids.length>1?" checked":"")+'><span>👥</span></label><button class="kpick" data-pick="'+k.id+'"><b>'+E(k.name)+'</b><span>'+t.age+' '+E(k.age)+' · '+LV[k.level].n[li]+'</span><span class="kprog"><i style="width:'+Math.round(n/Math.max(1,tot)*100)+'%"></i></span><span>'+n+' '+t.ofT+' '+tot+' ✓</span></button><button class="kedit" data-edit="'+k.id+'">'+t.edit+'</button></div>'});
 h+='</div>';
 if(ST.kids.length>1)h+='<button class="kbtn tg" data-startgroup="1">👥 '+t.startTog+'</button>';
 h+='<button class="kbtn" data-addkid="1">'+t.add+'</button>'+(ST.kids.length?'<button class="kbtn tg" data-dash="1">📊 '+t.dash+'</button>':'');
 if(!ST.kids.length||ST.active)h+='<button class="klink" data-kclose="1">'+(ST.active?t.close:t.guest)+'</button>';
 h+='<p class="khint">🔒 '+t.saved+'</p>';
 modal(h);
}
function openForm(id){
 const t=tx(),li=LIx(),k=ST.kids.find(x=>x.id===id)||{name:"",age:9,level:"medium",qcount:5};
 let h='<h2>'+(id?E(k.name):t.add)+'</h2><form id="kform"><label>'+t.name+'<input name="name" required maxlength="30" value="'+E(k.name)+'"></label>'+
  '<label>'+t.age+'<input name="age" type="number" min="4" max="99" value="'+E(k.age)+'"></label><p class="khint">'+t.ageHint+'</p><fieldset><legend>'+t.level+'</legend>';
 for(const L of ["easy","medium","hard"])h+='<label class="klev"><input type="radio" name="level" value="'+L+'"'+(k.level===L?" checked":"")+'> <b>'+LV[L].n[li]+'</b><small>'+LV[L].d[li]+'</small></label>';
 h+='</fieldset><label>'+t.qs+': <b id="qv">'+k.qcount+'</b><input name="qcount" type="range" min="3" max="12" value="'+k.qcount+'"></label>'+
  '<div class="krow"><button class="kbtn" type="submit">'+t.save+'</button><button class="klink" type="button" data-kback="1">'+t.cancel+'</button>'+(id?'<button class="klink kdel" type="button" data-del="'+id+'">'+t.del+'</button>':'')+'</div></form>';
 const m=modal(h),f=m.querySelector("#kform");
 f.age.addEventListener("input",()=>{const L=lvlForAge(+f.age.value||9);f.querySelector('input[value="'+L+'"]').checked=true;f.qcount.value=LV[L].q;m.querySelector("#qv").textContent=LV[L].q});
 f.level.forEach?0:0;
 m.querySelectorAll('input[name=level]').forEach(r=>r.addEventListener("change",()=>{f.qcount.value=LV[r.value].q;m.querySelector("#qv").textContent=LV[r.value].q}));
 f.qcount.addEventListener("input",()=>m.querySelector("#qv").textContent=f.qcount.value);
 f.addEventListener("submit",e=>{e.preventDefault();const v={name:f.name.value.trim()||"?",age:+f.age.value||9,level:(m.querySelector('input[name=level]:checked')||{}).value||"medium",qcount:+f.qcount.value||5};
   if(id)Object.assign(ST.kids.find(x=>x.id===id),v);else{const nk=Object.assign({id:"k"+Date.now(),done:{},scores:{}},v);ST.kids.push(nk);ST.active=nk.id}
   save();closeModal();window.onKidChange&&window.onKidChange()});
}

function fmtDate(ms){try{return new Date(ms).toLocaleDateString(window.lang==="en"?"en-US":"he-IL",{day:"numeric",month:"short"})}catch(e){return""}}
function openDashboard(){
 const t=tx(),li=LIx();
 if(!ST.kids.length){openPicker();return}
 let h='<h2>📊 '+t.dash+'</h2>';
 ST.kids.forEach(k=>{
   const all=[];Object.keys(MAS).forEach(mk=>{const MM=MAS[mk];MM.D.forEach(x=>all.push({mk,c:x.c,m:x.m,key:mk+":"+x.c+":"+x.m,t:x}))});
   const cur=all.filter(x=>x.mk===window.mas),MM=MAS[window.mas];
   const done=cur.filter(x=>k.done&&k.done[x.key]).length,tot=cur.length;
   const sc=Object.entries(k.scores||{}).filter(([kk])=>kk.startsWith(window.mas+":"));
   const avg=sc.length?Math.round(sc.reduce((a,[,v])=>a+v.best,0)/sc.length):null;
   const weak=sc.filter(([,v])=>v.best<80).sort((a,b)=>a[1].best-b[1].best);
   const acts=[...Object.entries(k.done||{}).map(([kk,d])=>({kk,d,ty:"✓"})),...Object.entries(k.scores||{}).map(([kk,v])=>({kk,d:v.date,ty:"🧠 "+v.last+"%"}))].filter(a=>a.kk.startsWith(window.mas+":")).sort((a,b)=>b.d-a.d).slice(0,6);
   const lab=kk=>{const [,c,m]=kk.split(":");return (window.lang==="en"?c+":"+m:window.HEBN(+c)+":"+window.HEBN(+m))};
   h+='<div class="dk"><div class="dkh"><b>'+E(k.name)+'</b><span>'+t.age+' '+E(k.age)+' · '+LV[k.level].n[li]+'</span></div>';
   h+='<div class="dstats"><div><b>'+done+'</b><span>/'+tot+' '+t.learned+'</span></div><div><b>'+(avg===null?"–":avg+"%")+'</b><span>'+t.avgQ+'</span></div><div><b>'+sc.length+'</b><span>'+t.tested+'</span></div><div><b>'+weak.length+'</b><span>'+t.review+'</span></div></div>';
   h+='<div class="dbar"><i style="width:'+Math.round(done/Math.max(1,tot)*100)+'%"></i></div>';
   h+='<div class="dperek">';for(let c=1;c<MM.PEREK.length;c++){const ms=cur.filter(x=>x.c===c),dn=ms.filter(x=>k.done&&k.done[x.key]).length;
     h+='<div class="dp" title="'+t.perekT+' '+c+'"><span>'+(window.lang==="en"?c:window.HEBN(c))+'</span><i><em style="height:'+Math.round(dn/Math.max(1,ms.length)*100)+'%"></em></i><small>'+dn+'/'+ms.length+'</small></div>'}
   h+='</div>';
   if(weak.length)h+='<div class="dsec"><b>🔁 '+t.review+':</b> '+weak.slice(0,8).map(([kk,v])=>{const [,c,m]=kk.split(":");return '<button class="dgo" data-go="'+c+'-'+m+'">'+lab(kk)+' <small>'+v.best+'%</small></button>'}).join("")+'</div>';
   if(acts.length)h+='<div class="dsec"><b>🕒 '+t.recent+':</b> '+acts.map(a=>'<span class="dact">'+lab(a.kk)+' '+a.ty+' <small>'+fmtDate(a.d)+'</small></span>').join("")+'</div>';
   else h+='<div class="dsec khint">'+t.noAct+'</div>';
   h+='</div>';
 });
 h+='<div class="krow"><button class="klink" data-kclose="1">'+t.close+'</button></div>';
 modal(h);
}
window.KIDS.openDashboard=openDashboard;
// ---------- quiz ----------
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const SPK=/^(Beis |Chachamim|Tanna Kamma|Rabbanan|R' |Rabbi|בית שמאי|בית הלל|חכמים|תנא קמא|רבנן|ר׳ |רבי|רבן)/;
const plain=s=>typeof s==="string"&&!/^(Case|Disagreement|מקרה|מחלוקת|פאל)/.test(s);
const LABEL=/^(Result|Lesson|The rule|Basic rule|Exception|So in short|תוצאה|המסר|הכלל|אבל|רעזולטאט|דער לימוד|דער כלל|אבער|בקיצור)\s*:\s*/i;
const unlab=s=>String(s).replace(LABEL,"").replace(/^./,c=>c.toUpperCase());
function buildQuiz(c,m,level,n,kd){
 const L=window.lang||"yi",O=LV[level].opts,maxL=level==="easy"?1:level==="medium"?2:3,key=keyOf(c,m);
 const bank=((window.QB||{})[key]||[]);
 let pool=bank.map((x,i)=>({x,i})).filter(o=>o.x.l<=maxL);
 if(!pool.length)pool=bank.slice(0,1).map((x,i)=>({x,i}));
 // never repeat: first the questions this child has not seen yet; only when all are used, start a new round
 const seen=new Set((kd&&kd.seen&&kd.seen[key])||[]);
 let fresh=pool.filter(o=>!seen.has(o.i)),newRound=false;
 // used up his level? give the next level's questions before ever repeating
 for(let up=maxL+1;!fresh.length&&up<=3;up++)fresh=bank.map((x,i)=>({x,i})).filter(o=>o.x.l<=up&&!seen.has(o.i));
 if(!fresh.length&&pool.length){fresh=pool;newRound=true}
 const pick=shuffle(fresh.slice()).sort((a,b)=>a.x.l-b.x.l).slice(0,n);
 const out=pick.map(o=>{const d=o.x[L];return{qi:o.i,newRound,q:d.q,ans:d.a,why:d.y,opts:shuffle([d.a,...shuffle(d.w.slice()).slice(0,O-1)])}});
 if(out.length)return out;
 const me=MAS[window.mas].D.find(x=>x.c===c&&x.m===m),d=window.V(me),t=tx();
 // picture questions: "Is this kosher?" from the picture cards
 const LI=({en:0,he:1,yi:2})[L],PAIR={k:"p",p:"k",ok:"no",no:"ok",chiyuv:"patur",patur:"chiyuv",good:"fix",fix:"good"};
 const VN={k:["Kosher","כשר","כשר"],p:["Pasul","פסול","פסול"],ok:["Allowed","מותר","מותר"],no:["Not allowed","אסור","אסור"],chiyuv:["Chayav","חייב","חייב"],patur:["Patur","פטור","פטור"],good:["It's fine","בסדר","ס׳איז גוט"],fix:["Must be fixed","צריך לתקן","מען דארף פאררעכטן"]};
 const QP={en:"Look at the picture: {C}. What is the din?",he:"הסתכלו בתמונה: {C}. מה הדין?",yi:"קוקט אויפ׳ן בילד: {C}. וואס איז דער דין?"};
 const pq=[];d.s.forEach(st=>{if(st&&st.pics)st.pics.forEach(p=>{if(!PAIR[p[2]])return;const cap=(Array.isArray(p[1])?p[1][LI]:p[1]).replace(/\s*(→|–)\s*[^→–]*$/,"").replace(/\s*\([^)]*\)\s*$/,"");
   pq.push({pic:p[0],q:QP[L].replace("{C}",cap),ans:VN[p[2]][LI],opts:shuffle([VN[p[2]][LI],VN[PAIR[p[2]]][LI]])})})});
 const seenP=new Set((kd&&kd.seen&&kd.seen[key+":p"])||[]);
 let pf=pq.filter(q=>!seenP.has(q.pic));if(!pf.length)pf=pq;
 shuffle(pf).forEach(q=>out.push(q));
 d.s.forEach((st,si)=>{if(st&&st.b&&st.b.every(x=>SPK.test(x))){
   let ctx="";for(let k=si-1;k>=0;k--){if(typeof d.s[k]==="string"){ctx=d.s[k].replace(/^(Disagreement \d+|מחלוקת [א-ת]׳|מחלוקת \d+)\s*:\s*/,"").replace(/[:：]\s*$/,"");break}}
   st.b.forEach((x,i)=>{const [who,...rest]=x.split(":");const said=rest.join(":").trim(),other=st.b[1-i].split(":").slice(1).join(":").trim();
   let w=who.trim(),q=t.says.replace("{X}",w);
   if(L==="en"&&/^(Chachamim|Rabbanan|Beis)/.test(w))q="What do "+(/^Beis/.test(w)?"":"the ")+w+" say?";
   if(said&&other&&said!==other)out.push({q:(ctx?ctx+" — ":"")+q,ans:said,opts:shuffle([said,other])})})}});
 return out.slice(0,n);
}
function runQuiz(c,m){
 const t=tx();let g=group();const guest=!g.length;if(guest)g=[{id:null,name:"",level:"medium",qcount:5}];
 // each child gets questions at his own level, asked in turns
 const lists=g.map(k=>buildQuiz(c,m,k.level,k.qcount,ST.kids.find(x=>x.id===k.id)));
 const qs=[];let more=true;for(let r=0;more;r++){more=false;g.forEach((k,i)=>{if(lists[i][r]){qs.push(Object.assign({kid:k},lists[i][r]));more=true}})}
 if(!qs.length){modal('<h2>'+t.quiz+'</h2><p class="khint" style="font-size:16px">'+t.soonQ+'</p><div class="krow"><button class="klink" data-kclose="1">'+t.close+'</button></div>');return}
 const res={};g.forEach(k=>{res[k.id]={r:0,n:0};const kd=ST.kids.find(x=>x.id===k.id);if(kd)delete kd._reset});let i=0;
 const show=()=>{
  if(i>=qs.length){
   let h='<h2>'+t.score+'</h2>';
   g.forEach(k=>{const R=res[k.id],pct=Math.round(R.r/Math.max(1,R.n)*100);
     if(!guest){const kk=keyOf(c,m),kd=ST.kids.find(x=>x.id===k.id);kd.scores=kd.scores||{};const old=kd.scores[kk];kd.scores[kk]={best:Math.max(pct,old?old.best:0),last:pct,date:Date.now()};if(pct>=80){kd.done=kd.done||{};kd.done[kk]=kd.done[kk]||Date.now()}}
     h+='<div class="kres"><b>'+(k.name?E(k.name):"")+'</b> '+R.r+' / '+R.n+' ('+pct+'%) <span>'+"⭐".repeat(Math.max(1,Math.round(pct/20)))+'</span>'+(pct>=80&&!guest?' ✓':'')+'</div>'});
   save();
   modal(h+(g.some(k=>{const R=res[k.id];return R.n&&R.r/R.n>=.8})&&!guest?'<p class="kgood">'+t.markIt+'</p>':'')+'<div class="krow"><button class="kbtn" data-requiz="'+c+'-'+m+'">'+t.again+'</button><button class="klink" data-kclose="1">'+t.close+'</button></div>');
   window.onKidChange&&window.onKidChange();return}
  const Q=qs[i],k=Q.kid;
  const who=g.length>1?'<div class="kturn">👉 '+t.turn.replace("{N}",E(k.name))+'</div>':'';
  const m2=modal(who+'<div class="kqh">'+t.q+' '+(i+1)+' / '+qs.length+'</div>'+(Q.pic&&window.drawPic?'<div class="qpic">'+drawPic(Q.pic,"","",({en:0,he:1,yi:2})[window.lang||"yi"])+'</div>':'')+'<h3>'+E(Q.q)+'</h3><div class="kopts">'+Q.opts.map((o,j)=>'<button class="kopt" data-o="'+j+'">'+E(o)+'</button>').join("")+'</div><div class="kfb"></div>');
  m2.querySelectorAll(".kopt").forEach(b=>b.addEventListener("click",()=>{
   if(m2.querySelector(".kopt.ok,.kopt.no"))return;
   const ok=Q.opts[+b.dataset.o]===Q.ans;res[k.id].n++;if(ok)res[k.id].r++;
   const kd=ST.kids.find(x=>x.id===k.id);if(kd&&Q.pic){const kp=keyOf(c,m)+":p";kd.seen=kd.seen||{};kd.seen[kp]=[...new Set([...(kd.seen[kp]||[]),Q.pic])]}if(kd&&Q.qi!==undefined){const kk=keyOf(c,m);kd.seen=kd.seen||{};if(Q.newRound&&!kd._reset){kd.seen[kk]=[];kd._reset=1}kd.seen[kk]=[...new Set([...(kd.seen[kk]||[]),Q.qi])];save()}
   b.classList.add(ok?"ok":"no");if(!ok)m2.querySelectorAll(".kopt").forEach(x=>{if(Q.opts[+x.dataset.o]===Q.ans)x.classList.add("ok")});
   m2.querySelector(".kfb").innerHTML='<p>'+(ok?t.right:t.wrong+' <b>'+E(Q.ans)+'</b>')+'</p>'+(Q.why?'<p class="kwhy">💡 '+E(Q.why)+'</p>':'')+'<button class="kbtn">'+(i+1<qs.length?t.next:t.finish)+'</button>';
   m2.querySelector(".kfb .kbtn").addEventListener("click",()=>{i++;show()});
  }));
 };
 show();
}
document.addEventListener("click",e=>{
 const g=x=>e.target.closest(x);
 if(g("[data-kid-open]")){e.stopPropagation();openPicker();return}
 const so=g("[data-solo]");if(so){ST.active=so.dataset.solo;ST.group=[];save();window.onKidChange&&window.onKidChange();return}
 if(g("[data-together]")){openPicker();return}
 if(g("[data-dash]")){openDashboard();return}
 const dg=g(".dgo");if(dg){closeModal();return}
 if(g("[data-startgroup]")){const ids=[...document.querySelectorAll("#kmodal .kgrp:checked")].map(x=>x.value);if(ids.length<2){document.querySelectorAll("#kmodal .ktog").forEach(x=>x.classList.add("hint"));return}ST.group=ids;ST.active=ids[0];save();closeModal();window.onKidChange&&window.onKidChange();return}
 const pk=g("[data-pick]");if(pk){ST.active=pk.dataset.pick;ST.group=[];save();closeModal();window.onKidChange&&window.onKidChange();return}
 const ed=g("[data-edit]");if(ed){openForm(ed.dataset.edit);return}
 if(g("[data-addkid]")){openForm(null);return}
 if(g("[data-kback]")){openPicker();return}
 const dl=g("[data-del]");if(dl){ST.kids=ST.kids.filter(k=>k.id!==dl.dataset.del);ST.group=(ST.group||[]).filter(x=>x!==dl.dataset.del);if(ST.active===dl.dataset.del)ST.active=ST.kids[0]?ST.kids[0].id:null;save();openPicker();window.onKidChange&&window.onKidChange();return}
 if(g("[data-kclose]")){closeModal();if(!ST.active)ST.active="";save();return}
 const qz=g("[data-quiz]")||g("[data-requiz]");if(qz){const [c,m]=(qz.dataset.quiz||qz.dataset.requiz).split("-").map(Number);runQuiz(c,m);return}
 if(e.target.id==="kmodal"){closeModal()}
});
document.addEventListener("change",e=>{const d=e.target.closest("[data-done]");if(d){const [c,m]=d.dataset.done.split("-").map(Number);KIDS.toggleDone(c,m,d.dataset.kid);window.onKidChange&&window.onKidChange()}});
// first visit: ask who is learning
window.addEventListener("load",()=>{if(ST.active===null)setTimeout(openPicker,300)});
})();
