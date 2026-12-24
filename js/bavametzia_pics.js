// Bava Metzia – pictures (Bartenura-based, our own drawings and wording). One picture per mishna slot, added as the last flow step.
(function(){
const R=(en,he,yi)=>[en,he,yi];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||18}" font-weight="${o.fw||700}" fill="${o.c||"#1f2633"}" text-anchor="${o.a||"middle"}" font-family="Heebo,sans-serif">${/[֐-׿]/.test(s)?"⁧"+E(s)+"⁩":E(s)}</text>`;
const L=(t,li)=>Array.isArray(t)?t[li]:t;
const BOX=(x,y,w,h,c,o=.1,rx=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="2.5"/>`;
const SV=(h,H)=>`<svg viewBox="0 0 520 ${H}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr;max-width:540px;display:block;margin:0 auto">${h}</svg>`;
const TTL=(t,li)=>T(260,34,L(t,li),{fs:fs(L(t,li),21,36),c:"#1d3e7a",fw:800});
const G="#2e7d32",RD="#c62828",BL="#1d3e7a",GD="#b8860b",GR="#555",BR="#8d6e63",SEA="#1e88e5";
const X=(x,li,w=0)=>li?520-x-w:x;               // mirror for he/yi
const AR=(x1,y1,x2,y2,c="#555")=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5"/><path d="M${x2} ${y2} L${x2-h*Math.cos(a-.45)} ${y2-h*Math.sin(a-.45)} L${x2-h*Math.cos(a+.45)} ${y2-h*Math.sin(a+.45)}Z" fill="${c}"/>`};
const LN=(x1,y1,x2,y2,c="#888",w=2.5,d="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""}/>`;
const fs=(s,base,max)=>s.length>max?Math.max(12,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const ANIM=(x,y,s=1,c=BR)=>`<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="16" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="2.5"/><line x1="-22" y1="12" x2="-24" y2="38" stroke="${c}" stroke-width="4"/><line x1="-10" y1="14" x2="-10" y2="38" stroke="${c}" stroke-width="4"/><line x1="12" y1="14" x2="12" y2="38" stroke="${c}" stroke-width="4"/><line x1="24" y1="12" x2="26" y2="38" stroke="${c}" stroke-width="4"/><path d="M30 -6 L44 -26 L56 -20 L42 -2Z" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="2.5"/><line x1="46" y1="-26" x2="44" y2="-38" stroke="${c}" stroke-width="3"/></g>`;
const SACK=(x,y,c="#a1887f")=>`<g transform="translate(${x},${y})"><path d="M-18 14 L-20 -6 Q-20 -14 -10 -14 L10 -14 Q20 -14 20 -6 L18 14Z" fill="${c}" stroke="#5d4037" stroke-width="2"/><line x1="-8" y1="-14" x2="-4" y2="-20" stroke="#5d4037" stroke-width="2"/><line x1="8" y1="-14" x2="4" y2="-20" stroke="#5d4037" stroke-width="2"/></g>`;
const COIN=(x,y,c,lab,r=30)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r-6}" fill="none" stroke="${c}" stroke-width="1.5"/>`+T(x,y+5,lab,{fs:lab.length>6?Math.max(11,Math.round(14*6/lab.length)):14,c:"#1f2633",fw:800});

// 1:1 – two people pull one tallis: who gets how much
const PULL=(x,y,d,hs)=>{ // a man leaning back; x,y = his shoes, d=1 looks right; hs = where his hands hold
 const c="#26324a",sk="#f3cfa8",sx=x-10*d,sy=y-86;
 let h=`<g transform="rotate(${-9*d} ${x} ${y})"><path d="M${x-13} ${y-44} L${x-15} ${y-3} M${x+13} ${y-44} L${x+15} ${y-3}" stroke="#1b2436" stroke-width="10" stroke-linecap="round"/><ellipse cx="${x-15+4*d}" cy="${y-1}" rx="10" ry="4.500" fill="#111827"/><ellipse cx="${x+15+4*d}" cy="${y-1}" rx="10" ry="4.500" fill="#111827"/>`
 +`<path d="M${x-17} ${y-90} Q${x} ${y-100} ${x+17} ${y-90} L${x+22} ${y-28} Q${x} ${y-22} ${x-22} ${y-28}Z" fill="${c}"/><path d="M${x+3*d} ${y-93} L${x+5*d} ${y-27}" stroke="#4a5875" stroke-width="2"/>`
 +`<circle cx="${x}" cy="${y-110}" r="15" fill="${sk}"/><path d="M${x-13} ${y-108} Q${x-11} ${y-84} ${x+3*d} ${y-85} Q${x+12} ${y-86} ${x+13} ${y-108} Q${x} ${y-99} ${x-13} ${y-108}Z" fill="#6b4a2f"/><circle cx="${x+6*d}" cy="${y-113}" r="1.900" fill="#1f2633"/><path d="M${x+2*d} ${y-119} L${x+10*d} ${y-116}" stroke="#4e342e" stroke-width="2.200"/>`
 +`<rect x="${x-23}" y="${y-125}" width="46" height="5" rx="2.500" fill="#111827"/><path d="M${x-15} ${y-124} L${x-13} ${y-141} Q${x} ${y-145} ${x+13} ${y-141} L${x+15} ${y-124}Z" fill="#111827"/></g>`;
 return{b:h,a:hs.map(([hx,hy],i)=>`<path d="M${sx+6*d} ${sy+i*8} L${hx} ${hy}" stroke="${i?"#34425f":c}" stroke-width="11" stroke-linecap="round"/><circle cx="${hx+3*d}" cy="${hy}" r="7.500" fill="${sk}" stroke="#a9764a" stroke-width="1.500"/>`).join("")}};
const SAY=(x,y,w,t,c,d)=>`<path d="M${x+(d>0?16:w-16)} ${y+25} l${-12*d} 13 l${24*d} -13Z" fill="#fff" stroke="${c}" stroke-width="2"/><rect x="${x}" y="${y}" width="${w}" height="27" rx="13" fill="#fff" stroke="${c}" stroke-width="2"/><rect x="${x+(d>0?5:w-29)}" y="${y+22}" width="24" height="4" fill="#fff"/>`+T(x+w/2,y+19,t,{fs:14,c,fw:800});
function tallisSVG(li){let h=TTL(R("Who gets how much?","מי נוטל כמה?","ווער באקומט וויפיל?"),li);
 const ALL=R("It's all mine!","כולה שלי!","אלעס איז מיינס!"),HALF=R("Half is mine!","חציה שלי!","א העלפט איז מיינס!"),DK="#7a5600";
 const C=[{t:R("Both say: it is all mine","שניהם אומרים: כולה שלי","ביידע זאגן: אלעס איז מיינס"),a:ALL,b:ALL,f:[[0,.5,"½",0],[.5,1,"½",1]],i:0},
  {t:R("One says all, and one says half","זה אומר כולה, וזה אומר חציה","איינער זאגט אלעס, און איינער זאגט א העלפט"),a:ALL,b:HALF,f:[[0,.75,"¾",0],[.75,1,"¼",1]],i:0},
  {t:R("When they hold the cloth itself","כשאוחזים בבגד עצמו","ווען זיי האלטן דעם בגד אליין"),t2:R("Each gets up to where his hand reaches, and they divide the rest","כל אחד נוטל עד מקום שידו מגעת, וחולקים את השאר","יעדער נעמט ביז וואו זיין האנט גרייכט, און דאס איבעריגע טיילן זיי"),a:ALL,b:ALL,f:[[0,.25,R("his","שלו","זיינס"),0],[.25,.5,"½",0],[.5,.75,"½",1],[.75,1,R("his","שלו","זיינס"),1]],i:1}];
 C.forEach((c,n)=>{const e2=c.t2?24:0,Y=52+n*214,y=Y+e2,W=250,x0=135,ty=y+98,H=58;
  h+=`<rect x="10" y="${Y}" width="500" height="${204+e2}" rx="14" fill="#f7f9fc" stroke="#c9d3e3" stroke-width="2"/>`+T(260,Y+24,L(c.t,li),{fs:18,c:BL,fw:800})+(c.t2?T(260,Y+47,L(c.t2,li),{fs:fs(L(c.t2,li),16,58),c:"#3d4657",fw:700}):"");
  const m=k=>X(k,li),D=li===0?1:-1,xa=m(66),xb=m(454),hA=c.i?m(x0+W*.25-4):m(x0+2),hB=c.i?m(x0+W*.75+4):m(x0+W-2);
  const A=PULL(xa,y+192,D,[[hA,ty+13],[hA,ty+40]]),B=PULL(xb,y+192,-D,[[hB,ty+13],[hB,ty+40]]);
  h+=A.b+B.b;
  h+=`<path d="M${x0} ${ty} Q${x0+W/2} ${ty+7} ${x0+W} ${ty} L${x0+W} ${ty+H} Q${x0+W/2} ${ty+H-7} ${x0} ${ty+H}Z" fill="#fffef8" stroke="#8a93a3" stroke-width="2"/>`;
  c.f.forEach(([p,q,t,w])=>{const u=X(x0+W*p,li,W*(q-p)),k=W*(q-p),col=w?GD:BL,st=typeof t!=="string";h+=`<rect x="${u+1}" y="${ty+5}" width="${k-2}" height="${H-10}" fill="${col}" fill-opacity="${st?.42:.2}"/>`});
  [10,17,24,W-24,W-17,W-10].forEach(k=>h+=LN(x0+k,ty+4,x0+k,ty+H-4,"#26324a",3));
  [0,1].forEach(e=>[0,1,2].forEach(k=>h+=LN(x0+e*(W-8)+k*4,ty+H,x0+e*(W-8)+k*4,ty+H+15,"#8a93a3",1.8)));
  const cut=c.i?.5:c.f[0][1];h+=LN(m(x0+W*cut),ty-9,m(x0+W*cut),ty+H+9,RD,3,"6 4");
  c.f.forEach(([p,q,t,w])=>{const st=typeof t!=="string",cx=m(x0+W*(p+q)/2+(q-p<.3&&!st&&!c.i?(p>.5?-15:15):0)),col=w?DK:BL;h+=st?T(cx,ty+H+30,L(t,li),{fs:16,c:col,fw:900}):T(cx,ty+38,t,{fs:26,c:col,fw:900})});
  h+=A.a+B.a;const wA=li===0?112:li===1?92:122,wB=c.b===HALF?(li===0?112:li===1?92:140):wA;
  h+=SAY(X(100,li,wA),y+38,wA,L(c.a,li),BL,D)+SAY(X(420-wB,li,wB),y+38,wB,L(c.b,li),DK,-D);
 });
 const y=52+3*214+24;h+=BOX(10,y,500,58,G,.08,10)+T(260,y+24,L(R("First each swears that he has no less than what he takes","כל אחד נשבע תחילה שאין לו בה פחות ממה שנוטל","יעדער שווערט פריער אז ער האט נישט ווייניגער ווי וואס ער נעמט"),li),{fs:15,c:G,fw:800})+T(260,y+45,L(R("so that nobody grabs another's tallis and says: it is mine","כדי שלא יתקוף אדם טלית חברו ויאמר: שלי היא","כדי קיינער זאל נישט כאפן יענעמס טלית און זאגן אז עס איז זיינס"),li),{fs:14,c:"#3d4657",fw:600});
 return SV(h,y+68)}

// 2:10 – unloading and loading
function loadSVG(li){let h=TTL(R("Helping a friend's donkey with its load","פריקה וטעינה","העלפן מיט א חבר׳ס אייזל"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,56,236,250,G,.07)+T(a+118,84,L(R("Unloading","פריקה","אראפנעמען"),li),{fs:19,c:G,fw:800})+T(a+118,106,L(R("the animal is crushed under it","רובץ תחת משאו","די בהמה ליגט אונטער דער לאסט"),li),{fs:13,c:GR,fw:500});
 h+=ANIM(a+92,170,.95)+SACK(a+92,146)+AR(a+122,150,a+176,208,G)+SACK(a+190,220);
 h+=T(a+118,268,L(R("for free – a mitzva ✓","בחנם – מצוה ✓","אומזיסט – א מצוה ✓"),li),{fs:16,c:G,fw:800});
 h+=T(a+118,292,L(R("even 4 or 5 times","אפילו ארבעה וחמשה פעמים","אפילו 4 אדער 5 מאל"),li),{fs:13,c:GR,fw:500});
 h+=BOX(b,56,236,250,BL,.07)+T(b+118,84,L(R("Loading back up","טעינה","ארויפלייגן צוריק"),li),{fs:19,c:BL,fw:800})+T(b+118,106,L(R("the load is on the ground","המשא על הארץ","די לאסט ליגט אויף דער ערד"),li),{fs:13,c:GR,fw:500});
 h+=ANIM(b+92,170,.95)+SACK(b+190,220)+AR(b+176,206,b+124,152,BL)+SACK(b+92,146,"#d7ccc8");
 h+=T(b+118,268,L(R("only for pay ✓","בשכר ✓","נאר פאר באצאלט ✓"),li),{fs:16,c:BL,fw:800});
 h+=T(b+118,292,L(R("(Rabbi Shimon: for free too)","(רבי שמעון: אף בחנם)","(רבי שמעון: אויך אומזיסט)"),li),{fs:13,c:GR,fw:500});
 h+=BOX(18,318,484,50,RD,.06,10)+T(260,340,L(R("The owner sat aside and said 'you do it' → exempt","הלך הבעלים וישב לו → פטור","דער בעל הבית האט זיך אוועקגעזעצט: ׳טו דו׳ → פטור"),li),{fs:14,c:RD,fw:800})+T(260,360,L(R("('with him' – unless the owner is old or sick)","(״עמו״ – אלא אם כן זקן או חולה)","(׳עמו׳ – סיידן דער בעל הבית איז אלט אדער קראנק)"),li),{fs:12,c:GR,fw:500});
 return SV(h,382)}

// 4:1 – what acquires what
function coinsSVG(li){let h=TTL(R("Pulling the 'goods' side closes the deal","המטבע – הגרוע קונה את היפה","ציען די ׳סחורה׳ שליסט אפ דעם האנדל"),li);
 h+=T(260,64,L(R("The more 'money' side is the price; whoever pulls the other side acquires it","היפה הוא המעות; משך את הגרוע – קנה את היפה","די מער ׳געלט׳ זייט איז דער פרייז; ווער עס ציט די אנדערע זייט – קויפט עס"),li),{fs:fs(L(R("The more 'money' side is the price; whoever pulls the other side acquires it","היפה הוא המעות; משך את הגרוע – קנה את היפה","די מער ׳געלט׳ זייט איז דער פרייז; ווער עס ציט די אנדערע זייט – קויפט עס"),li),13,64),c:GR,fw:600});
 const rows=[[["#c9a227",R("gold","זהב","גאלד")],["#9e9e9e",R("silver","כסף","זילבער")]],
             [["#b87333",R("copper","נחושת","קופער")],["#9e9e9e",R("silver","כסף","זילבער")]],
             [["#757575",R("bad coin","רעה","שלעכטע")],["#43a047",R("good coin","יפה","גוטע")]],
             [[BR,R("goods","פירות","סחורה")],["#9e9e9e",R("coin","מטבע","מטבע")]]];
 rows.forEach((r,i)=>{const y=110+i*62,xa=X(110,li),xb=X(410,li);
  h+=`<rect x="20" y="${y-27}" width="480" height="54" rx="10" fill="${i%2?"#f7f7f7":"#fff"}" stroke="#e0e0e0"/>`;
  h+=(i==3?`<rect x="${xa-26}" y="${y-18}" width="52" height="36" rx="5" fill="${BR}" fill-opacity=".25" stroke="${BR}" stroke-width="2.5"/>`+T(xa,y+6,L(r[0][1],li),{fs:14,fw:800}):COIN(xa,y,r[0][0],L(r[0][1],li)));
  h+=COIN(xb,y,r[1][0],L(r[1][1],li));
  h+=AR(X(150,li),y,X(370,li),y,BL)+T(260,y-8,L(R("pull this → acquires that","משך זה – קנה זה","ציען דאס → קויפט יענץ"),li),{fs:13,c:BL,fw:700});});
 h+=BOX(18,352,484,44,G,.08,10)+T(260,380,L(R("Goods for goods – pulling either side acquires the other","כל המטלטלין קונין זה את זה","סחורה פאר סחורה – ציען יעדע זייט קויפט די אנדערע"),li),{fs:14,c:G,fw:800});
 return SV(h,410)}

// 6:3 – mountain and valley
function routeSVG(li){let h=TTL(R("Rented for the mountain, took it to the valley","שכרה להר והוליכה לבקעה","געדינגען פארן בארג, אוועקגעפירט אין טאל"),li);
 const MT=(x,y)=>`<path d="M${x-50} ${y+30} L${x} ${y-30} L${x+50} ${y+30}Z" fill="#8d6e63" fill-opacity=".3" stroke="#5d4037" stroke-width="2.5"/><path d="M${x-12} ${y-16} L${x} ${y-30} L${x+12} ${y-16}" fill="#fff" stroke="#5d4037" stroke-width="1.5"/>`;
 const VL=(x,y)=>`<path d="M${x-55} ${y-10} Q${x} ${y+40} ${x+55} ${y-10}" fill="#aed581" fill-opacity=".4" stroke="#558b2f" stroke-width="2.5"/><circle cx="${x+34}" cy="${y-26}" r="11" fill="#ffca28" stroke="#f57f17" stroke-width="2"/>`;
 const rows=[[MT,VL,R("from the mountain to the valley","מן ההר לבקעה","פון בארג אין טאל")],[VL,MT,R("from the valley to the mountain","מן הבקעה להר","פון טאל אויפן בארג")]];
 h+=T(X(330,li),74,L(R("Slipped","החליקה","אויסגעגליטשט"),li),{fs:15,c:BL,fw:800})+T(X(440,li),74,L(R("Overheated","הוחמה","איבערהיצט"),li),{fs:15,c:"#e65100",fw:800});
 const res=[[NO,OK],[OK,NO]];
 rows.forEach((r,i)=>{const y=134+i*110;h+=BOX(18,y-44,484,96,i?BL:GD,.05,12);
  h+=r[0](X(82,li),y)+AR(X(140,li),y,X(166,li),y,GR)+r[1](X(226,li),y);
  h+=T(X(154,li),y+46,L(r[2],li),{fs:13,c:GR,fw:700});
  const ok=(f,x)=>f===OK?T(x,y+8,L(R("liable","חייב","חייב"),li),{fs:17,c:RD,fw:900}):T(x,y+8,L(R("exempt","פטור","פטור"),li),{fs:17,c:G,fw:900});
  h+=ok(res[i][0],X(330,li))+ok(res[i][1],X(440,li));});
 h+=T(260,330,L(R("Mountains are slippery; valleys are hot – he pays only if it came from his change","הרים מחליקים, בקעות מחממות – חייב רק כשבא מחמת השינוי","בערג זענען גליטשיג, טאלן זענען הייס – ער באצאלט נאר ווען עס איז געקומען פון זיין טויש"),li),{fs:fs(L(R("Mountains are slippery; valleys are hot – he pays only if it came from his change","הרים מחליקים, בקעות מחממות – חייב רק כשבא מחמת השינוי","בערג זענען גליטשיג, טאלן זענען הייס – ער באצאלט נאר ווען עס איז געקומען פון זיין טויש"),li),13,62),c:GR,fw:600});
 return SV(h,346)}

// 8:1 – borrowed with its owner
function ownerSVG(li){let h=TTL(R("Borrowed the cow 'with its owner' – it died","שאל את הפרה ״בעליו עמו״ – מתה","געבארגט די קו ׳בעליו עמו׳ – זי איז געשטארבן"),li);
 const COW=(x,y)=>ANIM(x,y,.62,BR);
 const rows=[[R("first the owner (he works for him), then the cow","שאל את הבעלים תחילה, ואחר כך את הפרה","פריער דעם בעל הבית (ער ארבעט פאר אים), דערנאך די קו"),"o",R("exempt","פטור","פטור"),G],
             [R("first the cow, then the owner","שאל את הפרה תחילה, ואחר כך את הבעלים","פריער די קו, דערנאך דעם בעל הבית"),"c",R("liable","חייב","חייב"),RD]];
 rows.forEach((r,i)=>{const y=70+i*128;h+=BOX(18,y,484,112,r[3],.06,12);
  h+=T(260,y+24,L(r[0],li),{fs:fs(L(r[0],li),14,58),c:GR,fw:700});
  const x1=X(80,li),x2=X(200,li);
  const first=r[1]=="o"?P(x1,y+66,BL,null,li):COW(x1-6,y+64), second=r[1]=="o"?COW(x2-6,y+64):P(x2,y+66,BL,null,li);
  h+=T(x1,y+104,"1",{fs:14,c:GR})+T(x2,y+104,"2",{fs:14,c:GR})+first+second+AR(X(118,li),y+66,X(156,li),y+66,GR);
  h+=T(X(390,li),y+76,L(r[2],li),{fs:24,c:r[3],fw:900});});
 h+=T(260,340,L(R("What counts is the time of borrowing, not the time it died","הולכים אחר שעת השאלה","מ׳גייט נאך דער צייט פון בארגן, נישט ווען זי איז געשטארבן"),li),{fs:14,c:BL,fw:800});
 return SV(h,356)}

// 10:1 – house and upper story fell
const BLD=(x,y,brk)=>{let h=`<rect x="${x}" y="${y}" width="110" height="52" fill="${GD}" fill-opacity=".18" stroke="${GD}" stroke-width="2.5"/><rect x="${x}" y="${y+52}" width="110" height="60" fill="${BL}" fill-opacity=".14" stroke="${BL}" stroke-width="2.5"/>`;return h};
const ST=(x,y,c,br)=>`<rect x="${x}" y="${y}" width="22" height="13" rx="2" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="1.8"/>`+(br?`<path d="M${x+5} ${y} L${x+11} ${y+7} L${x+8} ${y+13}" stroke="#1f2633" stroke-width="1.6" fill="none"/>`:"");
function houseSVG(li){let h=TTL(R("House and upper story fell – whose stones broke?","הבית והעלייה שנפלו – אלו נשברו?","הויז און אויבערשטער שטאק איינגעפאלן – וועלכע זענען צעבראכן?"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=`<rect x="${a+40}" y="60" width="30" height="14" fill="${GD}" fill-opacity=".3" stroke="${GD}"/>`+T(a+80,72,L(R("upper story","עלייה","אויבערשטער שטאק"),li),{fs:12,c:"#5d4300",a:"start"});
 h+=`<rect x="${b+40}" y="60" width="30" height="14" fill="${BL}" fill-opacity=".3" stroke="${BL}"/>`+T(b+80,72,L(R("house below","בית","הויז אונטן"),li),{fs:12,c:BL,a:"start"});
 [[a,R("Fell straight down","נחבט ממקומו","גלייך אראפגעפאלן"),0],[b,R("Fell far out","נפל להלן ממנו","ווייט אוועקגעפאלן"),1]].forEach(([x,t,far])=>{
  h+=BOX(x,88,236,206,far?GD:BL,.05,12)+T(x+118,114,L(t,li),{fs:16,c:BL,fw:800});
  h+=LN(x+14,250,x+222,250,"#8d6e63",3);
  if(!far){for(let k=0;k<6;k++)h+=ST(x+50+k*24,234,BL,1);for(let k=0;k<5;k++)h+=ST(x+60+k*24,220,GD,0);
   h+=AR(x+118,138,x+118,210,GR);}
  else{for(let k=0;k<5;k++)h+=ST(x+20+k*24,234,BL,0);for(let k=0;k<4;k++)h+=ST(x+136+k*22,234-(k%2)*14,GD,1);
   h+=`<path d="M${x+40} 150 Q${x+120} 120 ${x+190} 210" fill="none" stroke="${GR}" stroke-width="2.5" stroke-dasharray="6 4"/>`;}
  h+=T(x+118,280,L(far?R("the top ones broke (fell from high)","העליונות נשברו","די אויבערשטע צעבראכן (פון הויך)"):R("the bottom ones broke","התחתונות נשברו","די אונטערשטע צעבראכן"),li),{fs:14,c:RD,fw:800});});
 h+=BOX(18,306,484,58,G,.08,10)+T(260,330,L(R("Otherwise they divide; one who recognizes whole stones of his","ושניהם חולקים; המכיר מקצת אבניו","אנדערש טיילן זיי; דער וואס דערקענט גאנצע שטיינער פון זיינע"),li),{fs:14,c:G,fw:800})+T(260,352,L(R("takes them, and they count toward his share","נוטלן, ועולות לו מן החשבון","נעמט זיי, און זיי ווערן גערעכנט אין זיין חלק"),li),{fs:14,c:G,fw:800});
 return SV(h,378)}

// 10:2 – the upper story broke through
function holeSVG(li){let h=TTL(R("The rented upper story broke through","נפחתה העלייה","דער געדינגענער אויבערשטער שטאק איז דורכגעבראכן"),li);
 const x=X(40,li,220);
 h+=`<path d="M${x-10} 96 L${x+110} 56 L${x+230} 96Z" fill="#bcaaa4" stroke="#5d4037" stroke-width="2.5"/>`;
 h+=`<rect x="${x}" y="96" width="220" height="90" fill="${GD}" fill-opacity=".15" stroke="${GD}" stroke-width="2.5"/><rect x="${x}" y="186" width="220" height="96" fill="${BL}" fill-opacity=".12" stroke="${BL}" stroke-width="2.5"/>`;
 h+=`<rect x="${x+120}" y="181" width="54" height="10" fill="#fff" stroke="${RD}" stroke-width="2.5" stroke-dasharray="4 3"/>`;
 h+=T(x+110,120,L(R("rented upper story","העלייה המושכרת","דער געדינגענער שטאק"),li),{fs:13,c:"#5d4300",fw:700})+T(x+110,274,L(R("the owner's house","בית של בעל הבית","דעם בעל הבית׳ס הויז"),li),{fs:13,c:BL,fw:700});
 h+=P(x+60,150,GD,null,li)+AR(x+60,172,x+60,222,GD)+P(x+60,240,GD,null,li);
 h+=T(x+147,207,L(R("hole","פחת","לאך"),li),{fs:12,c:RD,fw:800});
 const bx=X(286,li,214);
 h+=BOX(bx,70,214,104,GD,.07,12)+T(bx+107,96,L(R("The owner won't fix it","אין בעל הבית רוצה לתקן","דער בעל הבית וויל נישט פאררעכטן"),li),{fs:13,c:"#5d4300",fw:800})+T(bx+107,126,L(R("→ the tenant lives below","יורד ודר למטה","דער דינגער וואוינט אונטן"),li),{fs:14,c:G,fw:800})+T(bx+107,152,L(R("until it is fixed","עד שיתקן לו","ביז מ׳פאררעכט"),li),{fs:13,c:GR});
 h+=BOX(bx,186,214,96,BL,.07,12)+T(bx+107,210,L(R("Who gives the plaster?","מי נותן את המעזיבה?","ווער גיט דעם לעם-שמיר?"),li),{fs:13,c:BL,fw:800})+T(bx+107,238,L(R("Chachamim: the lower one ✓","חכמים: התחתון ✓","חכמים: דער אונטערשטער ✓"),li),{fs:13,c:G,fw:800})+T(bx+107,264,L(R("Rabbi Yosi: the upper one","רבי יוסי: העליון","רבי יוסי: דער אויבערשטער"),li),{fs:13,c:GR});
 return SV(h,298)}

// 10:6 – vegetables between two gardens
function gardenSVG(li){let h=TTL(R("Vegetables on the step between two gardens","הירק שבין שתי הגינות","גרינסן אויף דער טרעפ צווישן צוויי גערטנער"),li);
 const wx=X(230,li),s=li?-1:1,U=130,D=290,B=334;
 const up=`M${X(0,li)} ${U} L${wx} ${U} L${wx} ${B} L${X(0,li)} ${B}Z`, lo=`M${wx} ${D} L${X(520,li)} ${D} L${X(520,li)} ${B} L${wx} ${B}Z`;
 h+=`<path d="${up}" fill="#8d6e63" fill-opacity=".35" stroke="#5d4037" stroke-width="2"/><path d="${lo}" fill="#8d6e63" fill-opacity=".35" stroke="#5d4037" stroke-width="2"/>`;
 for(let k=0;k<5;k++)h+=`<g transform="translate(${wx+s*6},${150+k*30}) rotate(${s*90})">`+LEAF(0,0)+`</g>`;
 h+=P(X(115,li),104,GD,null,li)+T(X(115,li),200,L(R("upper garden","גינה עליונה","אויבערשטער גארטן"),li),{fs:15,c:"#3e2723",fw:800});
 h+=P(X(460,li),264,BL,null,li)+T(X(420,li),318,L(R("lower garden","גינה תחתונה","אונטערשטער גארטן"),li),{fs:15,c:"#3e2723",fw:800});
 const bx=wx+s*38;
 h+=LN(bx,U,bx,205,GD,3.5)+LN(bx-8,205,bx+8,205,GD,3)+LN(bx-8,U,bx+8,U,GD,3)+LN(bx,207,bx,D,BL,3.5)+LN(bx-8,D,bx+8,D,BL,3);
 h+=T(bx+s*12,166,L(R("he can reach –","יכול לפשוט ידו –","ער קען דערלאנגען –"),li),{fs:14,c:"#5d4300",fw:800,a:li?"end":"start"})+T(bx+s*12,186,L(R("the upper one's","של עליון","דעם אויבערשטנס"),li),{fs:14,c:"#5d4300",fw:800,a:li?"end":"start"});
 h+=T(bx+s*12,240,L(R("the rest –","השאר –","דאס איבעריגע –"),li),{fs:14,c:BL,fw:800,a:li?"end":"start"})+T(bx+s*12,260,L(R("the lower one's","של תחתון","דעם אונטערשטנס"),li),{fs:14,c:BL,fw:800,a:li?"end":"start"});
 h+=BOX(18,346,484,44,G,.08,10)+T(260,373,L(R("The halacha is like Rabbi Shimon","הלכה כרבי שמעון","די הלכה איז ווי רבי שמעון"),li),{fs:15,c:G,fw:800});
 return SV(h,402)}

const map={
 "1-1":[R("Two holding a tallis","שנים אוחזין בטלית","צוויי האלטן א טלית"),tallisSVG],
 "2-10":[R("Unloading and loading","פריקה וטעינה","אראפנעמען און ארויפלייגן"),loadSVG],
 "4-1":[R("What acquires what","מה קונה מה","וואס קויפט וואס"),coinsSVG],
 "6-3":[R("Mountain or valley","הר או בקעה","בארג אדער טאל"),routeSVG],
 "8-1":[R("With its owner","בעליו עמו","בעליו עמו"),ownerSVG],
 "10-1":[R("Whose stones broke","אלו אבנים נשברו","וועמענס שטיינער זענען צעבראכן"),houseSVG],
 "10-2":[R("The upper story broke","נפחתה העלייה","דער אויבערשטער שטאק איז צעבראכן"),holeSVG],
 "10-6":[R("The two gardens","שתי הגינות","די צוויי גערטנער"),gardenSVG]};
(window.PX.bavametzia||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach((Lg,li)=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
window.BMPIC=map;
})();

// added Dec 21 (2)
(function(){
const R=(en,he,yi)=>[en,he,yi];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||18}" font-weight="${o.fw||700}" fill="${o.c||"#1f2633"}" text-anchor="${o.a||"middle"}" font-family="Heebo,sans-serif">${/[֐-׿]/.test(s)?"⁧"+E(s)+"⁩":E(s)}</text>`;
const L=(t,li)=>Array.isArray(t)?t[li]:t;
const BOX=(x,y,w,h,c,o=.1,rx=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="2.5"/>`;
const SV=(h,H)=>`<svg viewBox="0 0 520 ${H}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr;max-width:540px;display:block;margin:0 auto">${h}</svg>`;
const TTL=(t,li)=>T(260,34,L(t,li),{fs:fs(L(t,li),21,36),c:"#1d3e7a",fw:800});
const G="#2e7d32",RD="#c62828",BL="#1d3e7a",GD="#b8860b",GR="#555",BR="#8d6e63",SEA="#1e88e5";
const X=(x,li,w=0)=>li?520-x-w:x;               // mirror for he/yi
const AR=(x1,y1,x2,y2,c="#555")=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5"/><path d="M${x2} ${y2} L${x2-h*Math.cos(a-.45)} ${y2-h*Math.sin(a-.45)} L${x2-h*Math.cos(a+.45)} ${y2-h*Math.sin(a+.45)}Z" fill="${c}"/>`};
const LN=(x1,y1,x2,y2,c="#888",w=2.5,d="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""}/>`;
const fs=(s,base,max)=>s.length>max?Math.max(12,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const ADD=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach((Lg,li)=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
const COIN=(x,y,c,lab,r=30)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r-6}" fill="none" stroke="${c}" stroke-width="1.5"/>`+T(x,y+5,lab,{fs:lab.length>6?Math.max(11,Math.round(14*6/lab.length)):14,c:"#1f2633",fw:800});
// 2:11 – whose lost object first
function firstSVG(li){let h=TTL(R("Two lost objects – whose comes first?","אבדתו ואבדת אביו – של מי קודמת?","צוויי אבידות – וועמענס קומט ערשט?"),li);
 const rows=[[R("his own","שלו","זיינס"),R("his father's","אביו","זיין טאטנס"),0],[R("his own","שלו","זיינס"),R("his rebbi's","רבו","זיין רבינס"),0],[R("his rebbi's","רבו","זיין רבינס"),R("his father's","אביו","זיין טאטנס"),0],[R("his father's – a talmid chacham","אביו – חכם","זיין טאטנס – א תלמיד חכם"),R("his rebbi's","רבו","זיין רבינס"),0]];
 rows.forEach((r,i)=>{const y=58+i*66;h+=BOX(18,y,484,56,i==3?GD:BL,.05,10);
  const a=X(30,li,200),b=X(290,li,200);h+=`<rect x="${a}" y="${y+10}" width="200" height="36" rx="8" fill="${G}" fill-opacity=".18" stroke="${G}" stroke-width="2"/>`+T(a+100,y+33,"① "+L(r[0],li),{fs:fs(L(r[0],li),14,22),c:G,fw:900});
  h+=`<rect x="${b}" y="${y+10}" width="200" height="36" rx="8" fill="#eceff1" stroke="#b0bec5"/>`+T(b+100,y+33,"② "+L(r[1],li),{fs:14,c:GR,fw:800})+T(260,y+33,L(R("before","קודם ל","פאר"),li),{fs:11,c:GR})});
 h+=BOX(18,328,484,64,G,.06,10)+T(260,352,L(R("His rebbi brings him to Olam Haba; his father only to this world","רבו מביאו לחיי העולם הבא","זיין רבי ברענגט אים צו עולם הבא, זיין טאטע נאר צו דער וועלט"),li),{fs:fs(L(R("His rebbi brings him to Olam Haba; his father only to this world","רבו מביאו לחיי העולם הבא","זיין רבי ברענגט אים צו עולם הבא, זיין טאטע נאר צו דער וועלט"),li),13,62),c:G,fw:800})+T(260,378,L(R("'his rebbi' = the one he learned most of his wisdom from","רבו שלמדו חכמה – רוב חכמתו","׳זיין רבי׳ = פון וועמען ער האט געלערנט רוב חכמה"),li),{fs:12,c:GR,fw:700});
 return SV(h,406)}
// 5:1 – neshech: interest
function interestSVG(li){let h=TTL(R("Neshech – interest from the Torah","נשך – ריבית דאורייתא","נשך – ריבית פון דער תורה"),li);
 const a=X(90,li),b=X(430,li);
 const row=(y,give,back,lab)=>{h+=BOX(18,y,484,110,RD,.04,12)+T(260,y+22,L(lab,li),{fs:14,c:BL,fw:900})+P(a,y+66,BL,null,li)+P(b,y+66,GD,null,li);
  h+=AR(a+(li?-28:28),y+50,b+(li?28:-28),y+50,BL)+T(260,y+44,give,{fs:15,c:BL,fw:900})+AR(b+(li?28:-28),y+84,a+(li?-28:28),y+84,RD)+T(260,y+104,back,{fs:15,c:RD,fw:900})};
 row(56,L(R("lends 1 sela (4 dinarim)","מלוה סלע (ד׳ דינרים)","לייגט 1 סלע (4 דינרים)"),li),L(R("gets back 5 dinarim ✗","מחזיר ה׳ דינרים ✗","באקומט צוריק 5 דינרים ✗"),li),R("Money","בכסף","געלט"));
 row(178,L(R("lends 2 se'ah of wheat","מלוה סאתיים חטים","לייגט 2 סאה ווייץ"),li),L(R("gets back 3 se'ah ✗","מחזיר שלש ✗","באקומט צוריק 3 סאה ✗"),li),R("Produce","בפירות","פירות"));
 h+=T(260,316,L(R("He 'bites' (noshech) the borrower – he gets back more than he gave","נושך – שמקבל יותר ממה שנתן","ער ׳בייסט׳ דעם לוה – ער באקומט צוריק מער ווי ער האט געגעבן"),li),{fs:fs(L(R("He 'bites' (noshech) the borrower – he gets back more than he gave","נושך – שמקבל יותר ממה שנתן","ער ׳בייסט׳ דעם לוה – ער באקומט צוריק מער ווי ער האט געגעבן"),li),13,62),c:RD,fw:800});
 return SV(h,332)}
ADD({"2-11":[R("Whose comes first","של מי קודמת","וועמענס ערשט"),firstSVG],"5-1":[R("Neshech","נשך","נשך"),interestSVG]},"bavametzia");
})();

// added Dec 21 (3)
(function(){
const R=(en,he,yi)=>[en,he,yi];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||18}" font-weight="${o.fw||700}" fill="${o.c||"#1f2633"}" text-anchor="${o.a||"middle"}" font-family="Heebo,sans-serif">${/[֐-׿]/.test(s)?"⁧"+E(s)+"⁩":E(s)}</text>`;
const L=(t,li)=>Array.isArray(t)?t[li]:t;
const BOX=(x,y,w,h,c,o=.1,rx=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="2.5"/>`;
const SV=(h,H)=>`<svg viewBox="0 0 520 ${H}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr;max-width:540px;display:block;margin:0 auto">${h}</svg>`;
const TTL=(t,li)=>T(260,34,L(t,li),{fs:fs(L(t,li),21,36),c:"#1d3e7a",fw:800});
const G="#2e7d32",RD="#c62828",BL="#1d3e7a",GD="#b8860b",GR="#555",BR="#8d6e63",SEA="#1e88e5";
const X=(x,li,w=0)=>li?520-x-w:x;               // mirror for he/yi
const AR=(x1,y1,x2,y2,c="#555")=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5"/><path d="M${x2} ${y2} L${x2-h*Math.cos(a-.45)} ${y2-h*Math.sin(a-.45)} L${x2-h*Math.cos(a+.45)} ${y2-h*Math.sin(a+.45)}Z" fill="${c}"/>`};
const LN=(x1,y1,x2,y2,c="#888",w=2.5,d="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""}/>`;
const fs=(s,base,max)=>s.length>max?Math.max(12,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const ADD=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach((Lg,li)=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
// 9:11 – until when to pay a worker
function payTimeSVG(li){let h=TTL(R("Paying a worker – until when?","זמן תשלום השכר","באצאלן א ארבעטער – ביז ווען?"),li);
 const segs=[[R("day","יום","טאג"),"#fff8e1",GD],[R("night","לילה","נאכט"),"#e8eaf6",BL],[R("day","יום","טאג"),"#fff8e1",GD]];
 segs.forEach((s,i)=>{const x=X(40+i*150,li,150);h+=`<rect x="${x}" y="62" width="150" height="40" fill="${s[1]}" stroke="${s[2]}" stroke-width="1.5"/>`+T(x+75,88,L(s[0],li),{fs:14,c:s[2],fw:900})});
 h+=`<circle cx="${X(68,li)}" cy="54" r="9" fill="#ffca28" stroke="#f57f17"/><path d="M${X(258,li)} 46 a9 9 0 1 0 8 14 a7 7 0 1 1 -8 -14Z" fill="#5c6bc0"/>`;
 const rows=[[R("day worker – finished at sunset","שכיר יום","טאג-ארבעטער – פארטיג ביי שקיעה"),1,2,R("all that night ('do not keep overnight')","כל הלילה – ״לא תלין״","די גאנצע נאכט (׳לא תלין׳)")],[R("night worker – finished at dawn","שכיר לילה","נאכט-ארבעטער – פארטיג אינדערפרי"),2,3,R("all that day ('on his day')","כל היום – ״ביומו תתן״","דעם גאנצן טאג (׳ביומו תתן׳)")]];
 rows.forEach((r,i)=>{const y=124+i*82;h+=BOX(18,y,484,72,i?BL:GD,.04,10)+T(X(30,li),y+22,L(r[0],li),{fs:13,c:"#37474f",fw:900,a:li?"end":"start"});
  const bx=X(40+(r[2]-1)*150,li,150);h+=`<rect x="${bx}" y="${y+32}" width="150" height="16" rx="5" fill="${G}" fill-opacity=".35" stroke="${G}" stroke-width="2"/>`+T(bx+75,y+64,L(r[3],li),{fs:12,c:G,fw:800});});
 h+=BOX(18,294,484,44,RD,.06,10)+T(260,321,L(R("Only if he asked for it; sent to a storekeeper to pay him – no transgression","אימתי? בזמן שתבעו; המחהו אצל חנוני – אינו עובר","נאר אויב ער האט געמאנט; געשיקט צו א קרעמער – נישט עובר"),li),{fs:fs(L(R("Only if he asked for it; sent to a storekeeper to pay him – no transgression","אימתי? בזמן שתבעו; המחהו אצל חנוני – אינו עובר","נאר אויב ער האט געמאנט; געשיקט צו א קרעמער – נישט עובר"),li),12,64),c:RD,fw:800});
 return SV(h,352)}
ADD({"9-11":[R("Until when to pay","עד מתי משלם","ביז ווען צו באצאלן"),payTimeSVG]},"bavametzia");
})();

// Dec 21 – new pictures 1:2 1:7 2:2 2:5
(function(){
const R=(en,he,yi)=>[en,he,yi];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||18}" font-weight="${o.fw||700}" fill="${o.c||"#1f2633"}" text-anchor="${o.a||"middle"}" font-family="Heebo,sans-serif">${/[֐-׿]/.test(s)?"⁧"+E(s)+"⁩":E(s)}</text>`;
const L=(t,li)=>Array.isArray(t)?t[li]:t;
const BOX=(x,y,w,h,c,o=.1,rx=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="2.5"/>`;
const SV=(h,H)=>`<svg viewBox="0 0 520 ${H}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr;max-width:540px;display:block;margin:0 auto">${h}</svg>`;
const TTL=(t,li)=>T(260,34,L(t,li),{fs:fs(L(t,li),21,36),c:"#1d3e7a",fw:800});
const G="#2e7d32",RD="#c62828",BL="#1d3e7a",GD="#b8860b",GR="#555",BR="#8d6e63",SEA="#1e88e5";
const X=(x,li,w=0)=>li?520-x-w:x;               // mirror for he/yi
const AR=(x1,y1,x2,y2,c="#555")=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5"/><path d="M${x2} ${y2} L${x2-h*Math.cos(a-.45)} ${y2-h*Math.sin(a-.45)} L${x2-h*Math.cos(a+.45)} ${y2-h*Math.sin(a+.45)}Z" fill="${c}"/>`};
const LN=(x1,y1,x2,y2,c="#888",w=2.5,d="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""}/>`;
const fs=(s,base,max)=>s.length>max?Math.max(12,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const ADDB=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
const DONK=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="46" ry="18" fill="#9e9e9e" stroke="#616161" stroke-width="2.5"/><path d="M40 -6 L62 -26 L74 -20 L56 4Z" fill="#9e9e9e" stroke="#616161" stroke-width="2.5"/><path d="M62 -26 L60 -40 L66 -27 M68 -24 L70 -38 L72 -23" stroke="#616161" stroke-width="2.5" fill="#bdbdbd"/>${[-32,-16,18,34].map(a=>`<line x1="${a}" y1="14" x2="${a}" y2="40" stroke="#616161" stroke-width="5" stroke-linecap="round"/>`).join("")}<path d="M-46 -4 Q-58 6 -54 20" stroke="#616161" stroke-width="3" fill="none"/></g>`;
const MAN=(x,y,c,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-22" r="8" fill="#ffe0b2" stroke="${c}" stroke-width="2.2"/><path d="M-11 -12 h22 v20 h-22Z" fill="${c}"/><line x1="-6" y1="8" x2="-7" y2="28" stroke="${c}" stroke-width="5" stroke-linecap="round"/><line x1="6" y1="8" x2="7" y2="28" stroke="${c}" stroke-width="5" stroke-linecap="round"/></g>`;
// 1:2
function rideSVG(li){let h=TTL(R("Two hold one animal – each says 'all mine'","שנים אוחזין בבהמה – כולה שלי","צוויי האלטן איין בהמה – יעדער זאגט: אלעס מיינס"),li);
 const cards=[[18,R("both riding","שניהם רוכבים","ביידע רייטן")],[268,R("one rides, one leads","אחד רוכב ואחד מנהיג","איינער רייט, איינער פירט")]];
 cards.forEach((c,i)=>{const x=X(c[0],li,234);h+=BOX(x,50,234,150,BL,.04,12)+T(x+117,74,L(c[1],li),{fs:14,c:BL,fw:900});
  h+=DONK(x+110,150,.85);
  if(i==0){h+=MAN(x+92,118,"#6d4c41",.8)+MAN(x+122,118,"#1565c0",.8)}
  else{h+=MAN(x+112,118,"#6d4c41",.8)+`<line x1="${x+190}" y1="126" x2="${x+170}" y2="128" stroke="#5d4037" stroke-width="2"/>`+MAN(x+206,150,"#1565c0",.8)}});
 h+=BOX(18,212,484,46,G,.07,10)+T(260,241,L(R("Each swears: 'I have no less than half' – and they divide","כל אחד נשבע: אין לי בה פחות מחציה – ויחלקו","יעדער שווערט: מיר געהערט נישט ווייניגער ווי האלב – און מ׳טיילט"),li),{fs:14,c:G,fw:800});
 h+=BOX(18,266,484,40,GR,.05,10)+T(260,291,L(R("They admit to each other or have witnesses → divide with no oath","מודים זה לזה או יש עדים – חולקים בלא שבועה","זיי מודה זיך צווישן זיך אדער ס׳זענען דא עדים – טיילן אן א שבועה"),li),{fs:13,c:GR,fw:800});
 return SV(h,316)}
// 1:7
function docsSVG(li){let h=TTL(R("Found documents – not returned","מצא שטרות – לא יחזיר","געפונען שטרות – מ׳גיט נישט צוריק"),li);
 const ds=[R("a get","גט אשה","א גט"),R("slave's release","שחרור עבד","שחרור עבד"),R("a will","דייתיקי","א צוואה"),R("gift deed","שטר מתנה","א שטר מתנה"),R("a receipt","שובר","א קבלה")];
 ds.forEach((d,i)=>{const x=X(18+i*98,li,90);h+=BOX(x,52,90,110,GD,.05,10)+DOC(x+45,82,1.0)+T(x+45,122,L(d,li),{fs:fs(L(d,li),13,12),c:"#37474f",fw:800})+NO(x+45,152)});
 h+=BOX(18,174,484,70,RD,.05,12)+T(260,200,L(R("Why? Maybe it was written,","למה? שאני אומר: כתובים היו,","פארוואס? אפשר איז עס געשריבן געווארן,"),li),{fs:15,c:RD,fw:800})+T(260,226,L(R("and then he changed his mind not to give it","ונמלך עליהם שלא לתנם","און דערנאך האט ער זיך איבערגעטראכט עס נישט צו געבן"),li),{fs:14,c:RD,fw:800});
 return SV(h,256)}
// 2:2
function annSVG(li){let h=TTL(R("These must be announced","ואלו חייב להכריז","די דארף מען מכריז זיין"),li);
 const it=[R("fruit in a vessel","פירות בכלי","פירות אין א כלי"),R("coins in a purse","מעות בכיס","געלט אין א בייטל"),R("piles of fruit or coins","צבורי פירות, צבורי מעות","הויפנס פירות אדער געלט"),R("three coins one on another","שלשה מטבעות זה על גב זה","דריי מטבעות איינס אויפן אנדערן"),R("sheaves in a private place","כריכות ברשות היחיד","געבונדענע תבואה אין א רשות היחיד"),R("a householder's loaves","ככרות של בעל הבית","א בעל הבית׳ס ברויטן"),R("wool from the craftsman","גיזי צמר מבית האומן","וואל פון בײַם בעל מלאכה"),R("jugs of wine or oil","כדי יין וכדי שמן","קריגן וויין אדער בוימל")];
 it.forEach((t,i)=>{const c=i%2,r=Math.floor(i/2),x=X(18+c*246,li,238),y=50+r*50;h+=BOX(x,y,238,42,BL,.04,10)+T(x+119,y+26,L(t,li),{fs:fs(L(t,li),13,30),c:"#263238",fw:800})});
 h+=BOX(18,256,484,42,G,.07,10)+T(260,283,L(R("Each has a siman (the vessel, the number, the place) → announce","יש בהם סימן – הכלי, המנין, המקום – חייב להכריז","ס׳איז דא א סימן (די כלי, די צאל, דער ארט) – מ׳דארף מכריז זיין"),li),{fs:13,c:G,fw:800});
 return SV(h,308)}
// 2:5
function simlaSVG(li){let h=TTL(R("Learn from the garment","מה שמלה מיוחדת","לערנען פון דעם בגד"),li);
 h+=`<g transform="translate(${X(80,li)},120)"><path d="M-34 -40 L-12 -48 Q0 -38 12 -48 L34 -40 L46 -10 L30 -4 L28 44 L-28 44 L-30 -4 L-46 -10Z" fill="#90caf9" stroke="${BL}" stroke-width="2.5"/></g>`;
 const rows=[R("it has simanim","יש בה סימנים","ס׳איז דא סימנים"),R("it has owners who claim it","יש לה תובעים","ס׳איז דא בעלים וואס מאנען עס")];
 rows.forEach((r,i)=>{const x=X(150,li,350),y=64+i*58;h+=BOX(x,y,350,46,BL,.05,10)+T(X(176,li),y+29,"✓",{fs:22,c:G,fw:900})+T(X(200,li),y+29,L(r,li),{fs:15,c:"#263238",fw:800,a:li?"end":"start"})});
 h+=BOX(18,190,484,50,G,.08,10)+T(260,221,L(R("Anything like it – must be announced","אף כל דבר שיש בו סימנים ויש לו תובעים – חייב להכריז","יעדע זאך אזוי ווי עס – דארף מען מכריז זיין"),li),{fs:15,c:G,fw:800});
 return SV(h,252)}
ADDB({"1-2":[R("Two hold one animal","שנים אוחזין בבהמה","צוויי האלטן א בהמה"),rideSVG],"1-7":[R("Found documents","מצא שטרות","געפונען שטרות"),docsSVG],"2-2":[R("Must be announced","חייב להכריז","מ׳דארף מכריז זיין"),annSVG],"2-5":[R("Like the garment","מה שמלה","אזוי ווי דער בגד"),simlaSVG]},"bavametzia");
})();

// Dec 21 – new pictures 5:3 5:6 5:8 7:4
(function(){
const R=(en,he,yi)=>[en,he,yi];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||18}" font-weight="${o.fw||700}" fill="${o.c||"#1f2633"}" text-anchor="${o.a||"middle"}" font-family="Heebo,sans-serif">${/[֐-׿]/.test(s)?"⁧"+E(s)+"⁩":E(s)}</text>`;
const L=(t,li)=>Array.isArray(t)?t[li]:t;
const BOX=(x,y,w,h,c,o=.1,rx=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="2.5"/>`;
const SV=(h,H)=>`<svg viewBox="0 0 520 ${H}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr;max-width:540px;display:block;margin:0 auto">${h}</svg>`;
const TTL=(t,li)=>T(260,34,L(t,li),{fs:fs(L(t,li),21,36),c:"#1d3e7a",fw:800});
const G="#2e7d32",RD="#c62828",BL="#1d3e7a",GD="#b8860b",GR="#555",BR="#8d6e63",SEA="#1e88e5";
const X=(x,li,w=0)=>li?520-x-w:x;               // mirror for he/yi
const AR=(x1,y1,x2,y2,c="#555")=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5"/><path d="M${x2} ${y2} L${x2-h*Math.cos(a-.45)} ${y2-h*Math.sin(a-.45)} L${x2-h*Math.cos(a+.45)} ${y2-h*Math.sin(a+.45)}Z" fill="${c}"/>`};
const LN=(x1,y1,x2,y2,c="#888",w=2.5,d="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""}/>`;
const fs=(s,base,max)=>s.length>max?Math.max(12,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const ADDB=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
// rows: [label, ok(bool), note]
const ROWS=(h,li,y0,rows,rh=50)=>{rows.forEach((r,i)=>{const y=y0+i*(rh+8),c=r[1]?G:RD;h+=BOX(18,y,484,rh,c,.05,10)+T(X(42,li),y+rh/2+8,r[1]?"✓":"✗",{fs:24,c,fw:900});
 const t=L(r[0],li);h+=T(X(66,li),y+(r[2]?20:rh/2+6),t,{fs:fs(t,14,46),c:"#263238",fw:800,a:li?"end":"start"});
 if(r[2]){const n=L(r[2],li);h+=T(X(66,li),y+40,n,{fs:fs(n,12,56),c:c,fw:700,a:li?"end":"start"})}});return h};
function s53(li){let h=TTL(R("A field with a 'take it back' condition","מכר שדה – אימתי שתרצה","א פעלד מיט א תנאי צוריקצונעמען"),li);
 h=ROWS(h,li,52,[[R("Sold, paid part: 'bring the rest whenever you want, take your field'","מכר ונתן מקצת דמים: ״אימתי שתרצה הבא מעות וטול את שלך״","פארקויפט, באצאלט א טייל: ׳ברענג דאס איבריגע ווען דו ווילסט׳"),0,R("Forbidden – one of them eats the produce for waiting","אסור – אחד מהם אוכל פירות בשכר המתנת מעות","אסור – איינער עסט די פירות פארן ווארטן אויפן געלט")],[R("A loan on a field: 'not paid in 3 years – it is mine'","הלוהו על שדהו: ״אם לא תתן עד שלש שנים – הרי היא שלי״","א הלוואה אויף א פעלד: ׳נישט באצאלט אין דריי יאר – איז עס מיינס׳"),1,R("It is his – the field is sold from now","הרי היא שלו – מכירה גמורה מעכשיו","עס איז זיינס – פארקויפט פון יעצט אן")]],62);
 h+=T(260,206,L(R("So did Baisos ben Zonin, on the advice of the Chachamim","וכך היה ביתוס בן זונין עושה על פי חכמים","אזוי האט ביתוס בן זונין געטון, לויט די חכמים"),li),{fs:13,c:GD,fw:800});
 return SV(h,220)}
function s56(li){let h=TTL(R("Tzon barzel – and a non-Jew's money","צאן ברזל – ומעות של נכרי","צאן ברזל – און א גוי׳ס געלט"),li);
 h=ROWS(h,li,50,[[R("Tzon barzel from a Jew","צאן ברזל מישראל","צאן ברזל פון א איד"),0,R("Interest – he carries all the risk and still shares the profit","רבית – כל האחריות עליו והריוח לשניהם","רבית – ער טראגט די גאנצע אחריות און טיילט דאך דעם פארדינסט")],[R("Tzon barzel from a non-Jew or a ger toshav","מן הנכרים ומגר תושב","פון א גוי אדער א גר תושב"),1,R("Also borrowing from them and lending them with interest","ולווין מהן ומלוין אותן ברבית","אויך לייען פון זיי און זיי לייען מיט רבית")],[R("Lending a non-Jew's money – the non-Jew is the lender","מלוה מעות נכרי מדעת הנכרי","לייען א גוי׳ס געלט – דער גוי איז דער מלוה"),1],[R("…but the Jew is the lender","…אבל לא מדעת ישראל","…אבער נישט אז דער איד איז דער מלוה"),0]],50);
 return SV(h,282)}
function s58(li){let h=TTL(R("Wheat for wheat to his sharecroppers","מלוה לאריסיו חטים בחטים","ווייץ פאר ווייץ צו זיינע אריסים"),li);
 h=ROWS(h,li,52,[[R("To sow","לזרע","צום זייען"),1,R("Part of their deal – not a real loan","מעין שותפות – אינו כהלוואה","א טייל פון זייער שותפות – נישט קיין הלוואה")],[R("To eat","לאכול","צום עסן"),0,R("A loan – he may get back more than he gave","הלוואה – שמא יוקירו","א הלוואה – מעגליך באקומט ער צוריק מער")]],56);
 h+=BOX(18,186,484,50,GD,.06,10)+T(260,207,L(R("Rabban Gamliel took back at the cheaper price,","רבן גמליאל נטל כשער הזול,","רבן גמליאל האט צוריקגענומען לויטן ביליגערן פרייז,"),li),{fs:13,c:GD,fw:800})+T(260,226,L(R("not the law – he was strict with himself","ולא מפני שהלכה כן, אלא החמיר על עצמו","נישט ווייל אזוי איז די הלכה, נאר ער האט זיך מחמיר געווען"),li),{fs:13,c:GD,fw:800});
 return SV(h,246)}
function s74(li){let h=TTL(R("What and when a worker eats","הפועל – ממה ומתי אוכל","א ארבעטער – וואס און ווען ער עסט"),li);
 h=ROWS(h,li,50,[[R("From the fruit he is working on","ממה שהוא עושה בו","פון די פירות וואס ער ארבעט מיט זיי"),1],[R("Working with figs – eating grapes","עושה בתאנים – אוכל בענבים","ארבעט מיט פייגן – עסט ווינטרויבן"),0],[R("Waiting until he reaches the good ones","מונע עצמו עד מקום היפות","ווארטן ביז ער קומט צו די שענערע"),1],[R("Walking between rows, coming back from the winepress","בהליכתן מאומן לאומן ובחזירתן מן הגת","גייענדיג צווישן די רייען, צוריק פון דער וויינפרעס"),1]],40);
 h+=T(260,252,L(R("(so the owner loses no work time)","(משום השב אבדה לבעלים)","(כדי דער בעל הבית זאל נישט פארלירן ארבעט-צייט)"),li),{fs:13,c:G,fw:800});
 return SV(h,264)}
ADDB({"5-3":[R("A field with a condition","מכר שדה בתנאי","א פעלד מיט א תנאי"),s53],"5-6":[R("Tzon barzel","צאן ברזל","צאן ברזל"),s56],"5-8":[R("Wheat for wheat","חטים בחטים","ווייץ פאר ווייץ"),s58],"7-4":[R("What a worker eats","מה הפועל אוכל","וואס א ארבעטער עסט"),s74]},"bavametzia");
})();

// Dec 21 – new pictures 2:6 2:7 3:2 3:4
(function(){
const R=(en,he,yi)=>[en,he,yi];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||18}" font-weight="${o.fw||700}" fill="${o.c||"#1f2633"}" text-anchor="${o.a||"middle"}" font-family="Heebo,sans-serif">${/[֐-׿]/.test(s)?"⁧"+E(s)+"⁩":E(s)}</text>`;
const L=(t,li)=>Array.isArray(t)?t[li]:t;
const BOX=(x,y,w,h,c,o=.1,rx=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="2.5"/>`;
const SV=(h,H)=>`<svg viewBox="0 0 520 ${H}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr;max-width:540px;display:block;margin:0 auto">${h}</svg>`;
const TTL=(t,li)=>T(260,34,L(t,li),{fs:fs(L(t,li),21,36),c:"#1d3e7a",fw:800});
const G="#2e7d32",RD="#c62828",BL="#1d3e7a",GD="#b8860b",GR="#555",BR="#8d6e63",SEA="#1e88e5";
const X=(x,li,w=0)=>li?520-x-w:x;               // mirror for he/yi
const AR=(x1,y1,x2,y2,c="#555")=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5"/><path d="M${x2} ${y2} L${x2-h*Math.cos(a-.45)} ${y2-h*Math.sin(a-.45)} L${x2-h*Math.cos(a+.45)} ${y2-h*Math.sin(a+.45)}Z" fill="${c}"/>`};
const LN=(x1,y1,x2,y2,c="#888",w=2.5,d="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""}/>`;
const fs=(s,base,max)=>s.length>max?Math.max(12,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const ROWS=(h,li,y0,rows,rh=50)=>{rows.forEach((r,i)=>{const y=y0+i*(rh+8),c=r[1]?G:RD;h+=BOX(18,y,484,rh,c,.05,10)+T(X(42,li),y+rh/2+8,r[1]?"✓":"✗",{fs:24,c,fw:900});
 const t=L(r[0],li);h+=T(X(66,li),y+(r[2]?20:rh/2+6),t,{fs:fs(t,14,46),c:"#263238",fw:800,a:li?"end":"start"});
 if(r[2]){const n=L(r[2],li);h+=T(X(66,li),y+40,n,{fs:fs(n,12,56),c:c,fw:700,a:li?"end":"start"})}});return h};
const ADDB=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
// machlokes: two boxes, ok marks Bartenura's side
const MACH=(h,li,y,a,b,okA,hh=62)=>{[[a,okA],[b,!okA]].forEach((p,i)=>{const x=X(18+i*246,li,238),c=p[1]?G:GR;h+=BOX(x,y,238,hh,c,p[1]?.08:.04,10);
 const nm=L(p[0][0],li)+(p[1]?" ✓":"");h+=T(x+119,y+22,nm,{fs:fs(nm,14,28),c,fw:900});const v=L(p[0][1],li);h+=T(x+119,y+46,v,{fs:fs(v,13,34),c:"#37474f",fw:700})});return h};
const COW=(x,y,s=1,c="#8d6e63")=>`<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="30" ry="15" fill="#fff" stroke="${c}" stroke-width="2.5"/><circle cx="-8" cy="-3" r="5" fill="${c}"/><circle cx="12" cy="4" r="4" fill="${c}"/><path d="M28 -6 L44 -14 L48 -2 L32 6Z" fill="#fff" stroke="${c}" stroke-width="2.5"/>${[-20,-8,10,22].map(a=>`<line x1="${a}" y1="12" x2="${a}" y2="30" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`).join("")}</g>`;
function s26(li){let h=TTL(R("Until when must he announce?","עד מתי חייב להכריז","ביז ווען דארף מען מכריז זיין?"),li);
 h=MACH(h,li,50,[R("Rabbi Meir","רבי מאיר","רבי מאיר"),R("until his neighbors know","עד שידעו בו שכניו","ביז די שכנים ווייסן")],[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("three festivals + 7 days","שלש רגלים ושבעה ימים אחריהם","דריי רגלים און 7 טעג")],false);
 const seg=[[3,R("go home, check","לילך לביתו","אהיים גיין, נאכקוקן"),BL],[3,R("come back","לחזור","צוריקקומען"),GD],[1,R("announce","להכריז","מכריז זיין"),G]];let x0=40;
 h+=T(260,140,L(R("Why seven days?","למה שבעה ימים?","פארוואס זיבן טעג?"),li),{fs:14,c:BL,fw:900});
 seg.forEach(s=>{const w=s[0]*62,x=X(x0,li,w);h+=`<rect x="${x}" y="152" width="${w}" height="40" rx="6" fill="${s[2]}" fill-opacity=".15" stroke="${s[2]}" stroke-width="2"/>`+T(x+w/2,170,"\u2066"+s[0]+"\u2069",{fs:15,c:s[2],fw:900})+T(x+w/2,186,L(s[1],li),{fs:11,c:s[2],fw:800});x0+=w+4});
 h+=BOX(18,206,484,46,GR,.05,10)+T(260,234,L(R("After the churban – in the shuls; later – he tells neighbors and friends","משחרב בית המקדש – בבתי כנסיות; אחר כך – מודיע לשכניו ומיודעיו","נאכן חורבן – אין די שולן; שפעטער – זאגט ער די שכנים און באקאנטע"),li),{fs:12,c:GR,fw:800});
 return SV(h,262)}
function s27(li){let h=TTL(R("Giving back, and keeping it in the meantime","השבה ושמירה בינתיים","צוריקגעבן, און היטן דערווייל"),li);
 h=ROWS(h,li,48,[[R("He named it with no simanim, or is a known cheat","אמר את האבדה ולא אמר סימניה, או רמאי","ער האט עס דערמאנט אן סימנים, אדער א באוואוסטער רמאי"),0],[R("An animal that works and eats → it works and eats","דבר שעושה ואוכל – יעשה ויאכל","א בהמה וואס ארבעט און עסט – זי ארבעט און עסט"),1],[R("One that doesn't → sold after a time","דבר שאינו עושה ואוכל – ימכר","וואס ארבעט נישט – פארקויפט נאך א צייט"),1]],40);
 h+=T(260,210,L(R("The money from the sale – may he use it?","הדמים – מה יעשה בהם?","דאס געלט פונעם פארקויף – מעג ער עס ניצן?"),li),{fs:14,c:BL,fw:900});
 h=MACH(h,li,220,[R("Rabbi Tarfon","רבי טרפון","רבי טרפון"),R("yes – so he is responsible","ישתמש בהן – לפיכך חייב באחריותן","יא – דערפאר איז ער אחראי")],[R("Rabbi Akiva","רבי עקיבא","רבי עקיבא"),R("no – so he is not responsible","לא ישתמש – לפיכך אין חייב","ניין – דערפאר איז ער נישט אחראי")],true);
 return SV(h,292)}
function s32(li){let h=TTL(R("Rented a cow, then lent it – it died","השוכר פרה והשאילה – ומתה","געדינגען א קו, ווייטער געבארגט – זי איז געשטארבן"),li);
 const ppl=[[60,R("owner","בעלים","בעל הבית"),BL],[260,R("renter","שוכר","שוכר"),GD],[460,R("borrower","שואל","שואל"),RD]];
 ppl.forEach(p=>{const x=X(p[0],li);h+=P(x,80,p[2],"",li)+T(x,116,L(p[1],li),{fs:14,c:p[2],fw:900})});
 h+=AR(X(84,li),80,X(236,li),80)+AR(X(284,li),80,X(436,li),80)+COW(X(360,li),142,.8)+`<path d="M${X(340,li)} 128 l12 12 m0 -12 l-12 12" stroke="${RD}" stroke-width="3"/>`;
 h+=T(X(160,li),146,L(R("renter swears – exempt","השוכר נשבע – פטור","דער שוכר שווערט – פטור"),li),{fs:13,c:GD,fw:800});
 h+=T(260,186,L(R("The borrower must pay – to whom?","השואל משלם – למי?","דער שואל באצאלט – צו וועמען?"),li),{fs:14,c:BL,fw:900});
 h=MACH(h,li,196,[R("Tanna Kamma","תנא קמא","תנא קמא"),R("to the renter","לשוכר","צום שוכר")],[R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("to the owner","לבעל הפרה","צום בעל הבית")],false);
 return SV(h,268)}
function s34(li){let h=TTL(R("A maneh and two hundred – each says 'the 200 is mine'","אחד מנה ואחד מאתים – זה אומר שלי מאתים","איינס א מנה, איינס צוויי הונדערט – יעדער זאגט: די 200 זענען מיינע"),li);
 const bl=[[R("to one","מנה לזה","צו איינעם"),G],[R("to the other","מנה לזה","צום צווייטן"),G],[R("waits for Eliyahu","השאר מונח עד שיבא אליהו","ווארט ביז אליהו קומט"),GD]];
 bl.forEach((b,i)=>{const x=X(18+i*164,li,156);h+=BOX(x,52,156,62,b[1],.08,10)+T(x+78,78,"\u2066100\u2069",{fs:18,c:b[1],fw:900})+T(x+78,100,L(b[0],li),{fs:fs(L(b[0],li),11,22),c:b[1],fw:800})});
 h=MACH(h,li,128,[R("Tanna Kamma","תנא קמא","תנא קמא"),R("a maneh each, the rest waits","לזה מנה ולזה מנה","יעדער א מנה, דאס איבריגע ווארט")],[R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("what did the cheat lose? – all waits","מה הפסיד הרמאי? הכל מונח","וואס פארלירט דער רמאי? אלעס ווארט")],true);
 h+=T(260,214,L(R("Why didn't the guard check? They didn't watch each other either","למה לא בדק? הם לא נזהרו זה בזה","פארוואס נישט נאכגעקוקט? זיי האבן נישט אכטונג געגעבן"),li),{fs:12,c:GR,fw:800});
 return SV(h,226)}
ADDB({"2-6":[R("Until when to announce","עד מתי מכריז","ביז ווען מכריז זיין"),s26],"2-7":[R("Keeping it meanwhile","שמירה בינתיים","היטן דערווייל"),s27],"3-2":[R("Rented and lent","שוכר והשאיל","געדינגען און געבארגט"),s32],"3-4":[R("100 and 200","מנה ומאתים","100 און 200"),s34]},"bavametzia");
})();

// Dec 21 – new pictures 3:5 4:3 4:5 5:9
(function(){
const R=(en,he,yi)=>[en,he,yi];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||18}" font-weight="${o.fw||700}" fill="${o.c||"#1f2633"}" text-anchor="${o.a||"middle"}" font-family="Heebo,sans-serif">${/[֐-׿]/.test(s)?"⁧"+E(s)+"⁩":E(s)}</text>`;
const L=(t,li)=>Array.isArray(t)?t[li]:t;
const BOX=(x,y,w,h,c,o=.1,rx=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="2.5"/>`;
const SV=(h,H)=>`<svg viewBox="0 0 520 ${H}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr;max-width:540px;display:block;margin:0 auto">${h}</svg>`;
const TTL=(t,li)=>T(260,34,L(t,li),{fs:fs(L(t,li),21,36),c:"#1d3e7a",fw:800});
const G="#2e7d32",RD="#c62828",BL="#1d3e7a",GD="#b8860b",GR="#555",BR="#8d6e63",SEA="#1e88e5";
const X=(x,li,w=0)=>li?520-x-w:x;               // mirror for he/yi
const AR=(x1,y1,x2,y2,c="#555")=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5"/><path d="M${x2} ${y2} L${x2-h*Math.cos(a-.45)} ${y2-h*Math.sin(a-.45)} L${x2-h*Math.cos(a+.45)} ${y2-h*Math.sin(a+.45)}Z" fill="${c}"/>`};
const LN=(x1,y1,x2,y2,c="#888",w=2.5,d="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""}/>`;
const fs=(s,base,max)=>s.length>max?Math.max(12,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const ROWS=(h,li,y0,rows,rh=50)=>{rows.forEach((r,i)=>{const y=y0+i*(rh+8),c=r[1]?G:RD;h+=BOX(18,y,484,rh,c,.05,10)+T(X(42,li),y+rh/2+8,r[1]?"✓":"✗",{fs:24,c,fw:900});
 const t=L(r[0],li);h+=T(X(66,li),y+(r[2]?20:rh/2+6),t,{fs:fs(t,14,46),c:"#263238",fw:800,a:li?"end":"start"});
 if(r[2]){const n=L(r[2],li);h+=T(X(66,li),y+40,n,{fs:fs(n,12,56),c:c,fw:700,a:li?"end":"start"})}});return h};
const ADDB=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
const MACH=(h,li,y,a,b,okA,hh=62)=>{[[a,okA],[b,!okA]].forEach((p,i)=>{const x=X(18+i*246,li,238),c=p[1]?G:GR;h+=BOX(x,y,238,hh,c,p[1]?.08:.04,10);
 const nm=L(p[0][0],li)+(p[1]?" ✓":"");h+=T(x+119,y+22,nm,{fs:fs(nm,14,28),c,fw:900});const v=L(p[0][1],li);h+=T(x+119,y+46,v,{fs:fs(v,13,34),c:"#37474f",fw:700})});return h};
const VES=(x,y,s,c)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-14 -24 h28 v6 q14 8 14 26 q0 18 -16 24 h-24 q-16 -6 -16 -24 q0 -18 14 -26Z" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="2.5"/></g>`;
function s35(li){let h=TTL(R("Two vessels – each says 'the good one is mine'","שני כלים – זה אומר יפה שלי","צוויי כלים – יעדער זאגט: די שיינע איז מיינע"),li);
 h+=VES(X(90,li),88,1,BR)+T(X(90,li),150,"\u2066100\u2069",{fs:14,c:BR,fw:900})+VES(X(210,li),80,1.4,GD)+T(X(210,li),150,"\u20661000\u2069",{fs:14,c:GD,fw:900});
 const st=[R("small one → to one","הקטן – לאחד","די קליינע – צו איינעם"),R("its value (from the big one) → other","דמי קטן מן הגדול – לשני","איר ווערט, פון דער גרויסער – צום צווייטן"),R("the rest waits until Eliyahu comes","השאר מונח עד שיבא אליהו","דאס איבריגע ווארט ביז אליהו קומט")];
 st.forEach((t,i)=>{h+=T(X(290,li),66+i*28,L(t,li),{fs:fs(L(t,li),13,34),c:i==2?GD:G,fw:800,a:li?"end":"start"})});
 h=MACH(h,li,164,[R("Tanna Kamma","תנא קמא","תנא קמא"),R("as above","כמו למעלה","ווי אויבן")],[R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("what did the cheat lose? – all waits","מה הפסיד הרמאי? הכל מונח","וואס פארלירט דער רמאי? אלעס ווארט")],true);
 return SV(h,238)}
function s43(li){let h=TTL(R("Ona'ah – how much, and until when?","אונאה – כמה, ועד מתי","אונאה – וויפל, און ביז ווען?"),li);
 h+=BOX(18,48,484,54,BL,.05,10)+T(260,70,L(R("Overcharged by a sixth → he returns the overcharge","אונאה שתות – מחזיר האונאה","מער געצאלט מיט א זעקסטל – גיט מען צוריק די אונאה"),li),{fs:14,c:BL,fw:800})+T(260,92,L(R("The buyer may complain until he can show it to a merchant or relative","עד כדי שיראה לתגר או לקרובו","ביז ער קען עס ווייזן א סוחר אדער א קרוב"),li),{fs:12,c:GR,fw:700});
 h=MACH(h,li,114,[R("Chachamim","חכמים","חכמים"),R("a sixth; until he can show it","שתות; כדי שיראה","א זעקסטל; ביז ער קען ווייזן")],[R("Rabbi Tarfon","רבי טרפון","רבי טרפון"),R("a third; all day long","שליש; כל היום","א דריטל; דעם גאנצן טאג")],true);
 h+=T(260,204,L(R("The merchants of Lud chose to go back to the Chachamim","חזרו תגרי לוד לדברי חכמים","די סוחרים פון לוד האבן זיך אומגעקערט צו די חכמים"),li),{fs:12,c:GD,fw:800});
 return SV(h,216)}
function s45(li){let h=TTL(R("A worn sela – how much may it lack?","סלע שחסרה – כמה תחסר","א אפגעריבענער סלע – וויפל מעג פעלן?"),li);
 const op=[[R("Rabbi Meir","רבי מאיר","רבי מאיר"),"1/24",1/24,0],[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),"1/12",1/12,0],[R("Rabbi Shimon","רבי שמעון","רבי שמעון"),"1/6",1/6,1]];
 op.forEach((o,i)=>{const x=X(18+i*164,li,156),c=o[3]?G:GR;h+=BOX(x,50,156,150,c,o[3]?.08:.04,10)+T(x+78,72,L(o[0],li)+(o[3]?" ✓":""),{fs:14,c,fw:900});
  const cx=x+78,cy=126,r=36,a=2*Math.PI*o[2];h+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe082" stroke="${GD}" stroke-width="2.5"/><path d="M${cx} ${cy} L${cx} ${cy-r} A${r} ${r} 0 0 1 ${cx+r*Math.sin(a)} ${cy-r*Math.cos(a)}Z" fill="#fff" stroke="${RD}" stroke-width="2" stroke-dasharray="3 2"/>`;
  h+=T(x+78,186,"\u2066"+o[1]+"\u2069",{fs:16,c,fw:900})});
 h+=T(260,222,L(R("Rabbi Shimon: a sixth – like all ona'ah","רבי שמעון: שתות – כשיעור אונאה","רבי שמעון: א זעקסטל – ווי יעדע אונאה"),li),{fs:13,c:G,fw:800});
 return SV(h,234)}
function s59(li){let h=TTL(R("Lending wheat to be returned as wheat","הלוני כור חטים","לייען ווייץ אויף צוריקגעבן ווייץ"),li);
 h=ROWS(h,li,48,[[R("'Lend me a kor – I'll return it at harvest'","הלוני כור חטים ואני אתן לך לגורן","לייען מיר א כור – איך גיב צוריק ביי דער שניט"),0,R("the price may go up – interest","שמא יוקירו – רבית","דער פרייז קען ארויפגיין – רבית")],[R("'…until my son comes / I find the key'","עד שיבא בני / עד שאמצא מפתח","…ביז מיין זון קומט / ביז איך געפין דעם שליסל"),1,R("he already has wheat","יש לו חטים","ער האט שוין ווייץ")]],50);
 h+=T(260,174,L(R("A woman lends her friend a loaf – without setting a price?","השאלת אשה ככר לחברתה","א פרוי לייט א ברויט צו איר שכנה – אן א פרייז?"),li),{fs:14,c:BL,fw:900});
 h=MACH(h,li,184,[R("Hillel","הלל","הלל"),R("no – the wheat may go up","אסור – שמא יוקירו","ניין – די ווייץ קען טייערער ווערן")],[R("Chachamim","חכמים","חכמים"),R("yes – plain loan, plain return","לוין סתם ופורעין סתם","יא – לייען סתם, צוריקגעבן סתם")],false);
 return SV(h,256)}
ADDB({"3-5":[R("Two vessels","שני כלים","צוויי כלים"),s35],"4-3":[R("Ona'ah","אונאה","אונאה"),s43],"4-5":[R("A worn sela","סלע שחסרה","א אפגעריבענער סלע"),s45],"5-9":[R("Wheat for wheat","סאה בסאה","ווייץ פאר ווייץ"),s59]},"bavametzia");
})();

// Dec 21 – new pictures 4:9 4:12 5:5 5:7
(function(){
const R=(en,he,yi)=>[en,he,yi];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||18}" font-weight="${o.fw||700}" fill="${o.c||"#1f2633"}" text-anchor="${o.a||"middle"}" font-family="Heebo,sans-serif">${/[֐-׿]/.test(s)?"⁧"+E(s)+"⁩":E(s)}</text>`;
const L=(t,li)=>Array.isArray(t)?t[li]:t;
const BOX=(x,y,w,h,c,o=.1,rx=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="2.5"/>`;
const SV=(h,H)=>`<svg viewBox="0 0 520 ${H}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr;max-width:540px;display:block;margin:0 auto">${h}</svg>`;
const TTL=(t,li)=>T(260,34,L(t,li),{fs:fs(L(t,li),21,36),c:"#1d3e7a",fw:800});
const G="#2e7d32",RD="#c62828",BL="#1d3e7a",GD="#b8860b",GR="#555",BR="#8d6e63",SEA="#1e88e5";
const X=(x,li,w=0)=>li?520-x-w:x;               // mirror for he/yi
const AR=(x1,y1,x2,y2,c="#555")=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5"/><path d="M${x2} ${y2} L${x2-h*Math.cos(a-.45)} ${y2-h*Math.sin(a-.45)} L${x2-h*Math.cos(a+.45)} ${y2-h*Math.sin(a+.45)}Z" fill="${c}"/>`};
const LN=(x1,y1,x2,y2,c="#888",w=2.5,d="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""}/>`;
const fs=(s,base,max)=>s.length>max?Math.max(12,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const ROWS=(h,li,y0,rows,rh=50)=>{rows.forEach((r,i)=>{const y=y0+i*(rh+8),c=r[1]?G:RD;h+=BOX(18,y,484,rh,c,.05,10)+T(X(42,li),y+rh/2+8,r[1]?"✓":"✗",{fs:24,c,fw:900});
 const t=L(r[0],li);h+=T(X(66,li),y+(r[2]?20:rh/2+6),t,{fs:fs(t,14,46),c:"#263238",fw:800,a:li?"end":"start"});
 if(r[2]){const n=L(r[2],li);h+=T(X(66,li),y+40,n,{fs:fs(n,12,56),c:c,fw:700,a:li?"end":"start"})}});return h};
const ADDB=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
const MACH=(h,li,y,a,b,okA,hh=62)=>{[[a,okA],[b,!okA]].forEach((p,i)=>{const x=X(18+i*246,li,238),c=p[1]?G:GR;h+=BOX(x,y,238,hh,c,p[1]?.08:.04,10);
 const nm=L(p[0][0],li)+(p[1]?" ✓":"");h+=T(x+119,y+22,nm,{fs:fs(nm,14,28),c,fw:900});const v=L(p[0][1],li);h+=T(x+119,y+46,v,{fs:fs(v,13,34),c:"#37474f",fw:700})});return h};
// N-way machlokes: opts=[[name,view]], ok=index or -1
const MN=(h,li,y,opts,ok,hh=52)=>{const n=opts.length,w=(484-(n-1)*8)/n;opts.forEach((p,i)=>{const x=X(18+i*(w+8),li,w),g=i===ok,c=g?G:GR;h+=BOX(x,y,w,hh,c,g?.08:.04,10);
 const nm=L(p[0],li)+(g?" ✓":"");h+=T(x+w/2,y+19,nm,{fs:fs(nm,13,Math.round(w/8.5)),c,fw:900});const v=L(p[1],li);h+=T(x+w/2,y+40,v,{fs:fs(v,12,Math.round(w/7)),c:"#37474f",fw:700})});return h};
const Q=(h,li,y,t)=>h+T(260,y,L(t,li),{fs:fs(L(t,li),14,60),c:BL,fw:900});
function s49(li){let h=TTL(R("Things with no ona'ah","דברים שאין להם אונאה","זאכן אן אונאה"),li);
 const it=[[R("slaves","עבדים","עבדים"),"👤"],[R("documents","שטרות","שטרות"),"d"],[R("land","קרקעות","קרקעות"),"l"],[R("hekdesh","הקדשות","הקדש"),"🏛"]];
 it.forEach((t,i)=>{const x=X(18+i*124,li,116);h+=BOX(x,48,116,88,GD,.05,10);
  h+=t[1]=="d"?DOC(x+58,78,1):t[1]=="l"?`<path d="M${x+28} 92 q15 -22 30 -6 q15 -18 30 6Z" fill="#a5d6a7" stroke="${G}" stroke-width="2"/>`:t[1]=="🏛"?T(x+58,88,"🏛",{fs:26}):P(x+58,80,BR,"",li);
  h+=T(x+58,124,L(t[0],li),{fs:14,c:"#37474f",fw:900})});
 h+=T(260,158,L(R("Also no double payment, no 4–5, no guard's oath or payment","אין להם תשלומי כפל, ולא ד׳ וה׳, שומר חנם אינו נשבע ונושא שכר אינו משלם","אויך נישט כפל, נישט ד׳ און ה׳, נישט קיין שומר׳ס שבועה אדער באצאלן"),li),{fs:12,c:GR,fw:800});
 h=Q(h,li,186,R("Anything else without ona'ah?","עוד דברים שאין להם אונאה?","נאך זאכן אן אונאה?"));
 h=MN(h,li,196,[[R("Tanna Kamma","תנא קמא","תנא קמא"),R("only these","רק אלו","נאר די")],[R("Rabbi Shimon","רבי שמעון","רבי שמעון"),R("guaranteed hekdesh – has it","שחייב באחריותן – יש","מיט אחריות – יא")],[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("+ Torah, animal, pearl","אף ספר תורה, בהמה, מרגלית","+ ספר תורה, בהמה, פערל")]],0,56);
 return SV(h,262)}
function s412(li){let h=TTL(R("Honest business","משא ומתן באמונה","ערליך האנדלען"),li);
 h+=BOX(18,46,484,34,G,.06,10)+T(260,68,L(R("Mixing grain from five floors in one bin – only if not to fool","נוטל מחמש גרנות – ובלבד שלא יתכוון לערב","מישן תבואה פון פינף גרנות – נאר נישט כדי צו נארן"),li),{fs:12,c:G,fw:800});
 const qs=[[R("Nuts to children (to draw them to his store)?","לחלק קליות ואגוזים לתינוקות?","ניס פאר קינדער (צוצוציען צו זיין קראם)?"),[[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("no","לא יחלק","ניין")],[R("Chachamim","חכמים","חכמים"),R("allowed","מתירין","ערלויבט")]],-1],
  [R("Lowering his price?","לפחות את השער?","אראפלאזן דעם פרייז?"),[[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("no – takes others' living","לא יפחות","ניין – נעמט אוועק פרנסה")],[R("Chachamim","חכמים","חכמים"),R("remembered for good","זכור לטוב","מ׳געדענקט אים צום גוטן")]],1],
  [R("Sifting waste from beans (and charging more)?","לבור את הגריסין?","אויסקלייבן אפפאל פון באבעס?"),[[R("Abba Shaul","אבא שאול","אבא שאול"),R("no","לא יבור","ניין")],[R("Chachamim","חכמים","חכמים"),R("allowed – the buyer sees","מתירין – רואה הוא","ערלויבט – דער קונה זעט")]],1]];
 let y=92;qs.forEach(q=>{h=Q(h,li,y+10,q[0]);h=MN(h,li,y+18,q[1],q[2],50);y+=80});
 h+=T(260,y+10,L(R("All agree: no dressing up a slave, animal or vessel to fool a buyer","מודים: אין מפרכסין לא אדם ולא בהמה ולא כלים","אלע מודים: מ׳פוצט נישט אויס א קנעכט, בהמה אדער כלי צו נארן"),li),{fs:12,c:RD,fw:800});
 return SV(h,y+22)}
function s55(li){let h=TTL(R("Raising an animal for half","שמין פרה וחמור למחצה","א בהמה אויפציען אויף האלב"),li);
 h=ROWS(h,li,48,[[R("A cow or donkey that works and eats – assessed for half","שמין פרה וחמור וכל דבר שעושה ואוכל למחצה","א קו אדער אייזל וואס ארבעט און עסט – אפגעשאצט אויף האלב"),1,R("its work pays the one raising it","עבודתה שכר המגדל","איר ארבעט באצאלט דעם וואס ציט עס אויף")],[R("A tenant pays more rent for a loan to improve the field","מוסיפין על השדה ואין חוששין משום רבית","א אריס צאלט מער פאר א הלוואה צו פארבעסערן דאס פעלד"),1,R("a better field – not interest","שבח השדה – אין כאן רבית","א בעסער פעלד – נישט קיין רבית")]],50);
 h=Q(h,li,176,R("A calf with its mother – pay only for the mother?","שמין עגל עם אמו?","א קעלבל מיט דער מוטער – באצאלן נאר פאר דער מוטער?"));
 h=MN(h,li,186,[[R("Tanna Kamma","תנא קמא","תנא קמא"),R("no","אין שמין","ניין")],[R("Rabban Shimon ben Gamliel","רבן שמעון בן גמליאל","רבן שמעון בן גמליאל"),R("yes","שמין","יא")]],0,52);
 return SV(h,246)}
function s57(li){let h=TTL(R("Paying now for produce later","פסיקה על הפירות","באצאלן יעצט פאר פירות שפעטער"),li);
 h=ROWS(h,li,48,[[R("Market price is set – others have it","יצא השער – אף שאין לזה יש לזה","דער פרייז איז באשטימט – אנדערע האבן"),1],[R("Before the price – only if he has it already","קודם השער – רק כשיש לו","פארן פרייז – נאר ווען ער האט שוין"),1,R("a stack, grapes, olives, potter's clay, lime","גדיש, עביט, מעטן, ביצים של יוצר, סיד","א גדיש, ווינטרויבן, איילבירטן, ליים, קאלך")]],46);
 h=Q(h,li,168,R("Manure – may one set a price when he has none?","זבל – פוסקין אף שאין לו?","מיסט – מעג מען אפמאכן א פרייז ווען ער האט נישט?"));
 h=MN(h,li,178,[[R("Tanna Kamma","תנא קמא","תנא קמא"),R("all year","כל ימות השנה","דעם גאנצן יאר")],[R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("only if in his heap","אם יש לו באשפה","נאר אויב ער האט")],[R("Chachamim","חכמים","חכמים"),R("allow in summer","מתירין בימות החמה","ערלויבן זומער")]],2,48);
 h=Q(h,li,250,R("The price dropped – no 'cheapest price' agreed?","הוזל השער ולא פסק כשער הזול?","דער פרייז איז געפאלן – נישט אפגעמאכט דעם ביליגסטן?"));
 h=MN(h,li,260,[[R("Tanna Kamma","תנא קמא","תנא קמא"),R("as agreed","כפי שפסק","ווי אפגעמאכט")],[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("'give me like now, or my money'","תן לי כזה או תן לי מעותי","גיב ווי יעצט, אדער מיין געלט")]],0,48);
 return SV(h,318)}
ADDB({"4-9":[R("No ona'ah","אין להם אונאה","אן אונאה"),s49],"4-12":[R("Honest business","משא ומתן באמונה","ערליך האנדלען"),s412],"5-5":[R("Raising for half","שמין למחצה","אויפציען אויף האלב"),s55],"5-7":[R("Paying ahead","פסיקה","פריער באצאלן"),s57]},"bavametzia");
})();

// Dec 21 – new pictures 6:7 7:1 7:3 7:5 8:9
(function(){
const R=(en,he,yi)=>[en,he,yi];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||18}" font-weight="${o.fw||700}" fill="${o.c||"#1f2633"}" text-anchor="${o.a||"middle"}" font-family="Heebo,sans-serif">${/[֐-׿]/.test(s)?"⁧"+E(s)+"⁩":E(s)}</text>`;
const L=(t,li)=>Array.isArray(t)?t[li]:t;
const BOX=(x,y,w,h,c,o=.1,rx=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="2.5"/>`;
const SV=(h,H)=>`<svg viewBox="0 0 520 ${H}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr;max-width:540px;display:block;margin:0 auto">${h}</svg>`;
const TTL=(t,li)=>T(260,34,L(t,li),{fs:fs(L(t,li),21,36),c:"#1d3e7a",fw:800});
const G="#2e7d32",RD="#c62828",BL="#1d3e7a",GD="#b8860b",GR="#555",BR="#8d6e63",SEA="#1e88e5";
const X=(x,li,w=0)=>li?520-x-w:x;               // mirror for he/yi
const AR=(x1,y1,x2,y2,c="#555")=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5"/><path d="M${x2} ${y2} L${x2-h*Math.cos(a-.45)} ${y2-h*Math.sin(a-.45)} L${x2-h*Math.cos(a+.45)} ${y2-h*Math.sin(a+.45)}Z" fill="${c}"/>`};
const LN=(x1,y1,x2,y2,c="#888",w=2.5,d="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""}/>`;
const fs=(s,base,max)=>s.length>max?Math.max(12,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const ROWS=(h,li,y0,rows,rh=50)=>{rows.forEach((r,i)=>{const y=y0+i*(rh+8),c=r[1]?G:RD;h+=BOX(18,y,484,rh,c,.05,10)+T(X(42,li),y+rh/2+8,r[1]?"✓":"✗",{fs:24,c,fw:900});
 const t=L(r[0],li);h+=T(X(66,li),y+(r[2]?20:rh/2+6),t,{fs:fs(t,14,46),c:"#263238",fw:800,a:li?"end":"start"});
 if(r[2]){const n=L(r[2],li);h+=T(X(66,li),y+40,n,{fs:fs(n,12,56),c:c,fw:700,a:li?"end":"start"})}});return h};
const ADDB=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
const MACH=(h,li,y,a,b,okA,hh=62)=>{[[a,okA],[b,!okA]].forEach((p,i)=>{const x=X(18+i*246,li,238),c=p[1]?G:GR;h+=BOX(x,y,238,hh,c,p[1]?.08:.04,10);
 const nm=L(p[0][0],li)+(p[1]?" ✓":"");h+=T(x+119,y+22,nm,{fs:fs(nm,14,28),c,fw:900});const v=L(p[0][1],li);h+=T(x+119,y+46,v,{fs:fs(v,13,34),c:"#37474f",fw:700})});return h};
// N-way machlokes: opts=[[name,view]], ok=index or -1
const MN=(h,li,y,opts,ok,hh=52)=>{const n=opts.length,w=(484-(n-1)*8)/n;opts.forEach((p,i)=>{const x=X(18+i*(w+8),li,w),g=i===ok,c=g?G:GR;h+=BOX(x,y,w,hh,c,g?.08:.04,10);
 const nm=L(p[0],li)+(g?" ✓":"");h+=T(x+w/2,y+19,nm,{fs:fs(nm,13,Math.round(w/8.5)),c,fw:900});const v=L(p[1],li);h+=T(x+w/2,y+40,v,{fs:fs(v,12,Math.round(w/7)),c:"#37474f",fw:700})});return h};
const Q=(h,li,y,t)=>h+T(260,y,L(t,li),{fs:fs(L(t,li),14,60),c:BL,fw:900});
const HOUSE=(x,y,s=1,c=BR)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-24 0 L0 -22 L24 0Z" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="2.5"/><rect x="-18" y="0" width="36" height="26" fill="#fff" stroke="${c}" stroke-width="2.5"/><rect x="-5" y="10" width="10" height="16" fill="${c}" fill-opacity=".5"/></g>`;
const FELL=(x,y,s=1,c=BR)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-26 26 L-14 6 L-4 16 L6 0 L18 14 L26 26Z" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="2.5"/><path d="M-10 -6 l6 -8 M8 -10 l4 -6" stroke="${c}" stroke-width="2.5"/></g>`;
function s67(li){let h=TTL(R("A lender holding a pledge","המלוה על המשכון","א מלוה וואס האלט א משכון"),li);
 h=Q(h,li,62,R("What kind of guard is he?","איזה שומר הוא?","וואספארא שומר איז ער?"));
 h=MN(h,li,72,[[R("Tanna Kamma","תנא קמא","תנא קמא"),R("a paid guard – the mitzva is his pay","שומר שכר – בשכר המצוה","א שומר שכר – די מצוה איז זיין שכר")],[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("money – unpaid; produce – paid","מעות – חנם; פירות – שכר","געלט – חנם; פירות – שכר")]],0,56);
 h+=BOX(18,142,484,62,GD,.06,10)+T(260,166,L(R("Abba Shaul: a poor man's pledge (a hoe, an axe) may be rented out,","אבא שאול: מותר אדם להשכיר משכונו של עני","אבא שאול: מ׳מעג פארדינגען דעם ארעמאנ׳ס משכון (זיין ארבעט-געצייג),"),li),{fs:13,c:GD,fw:800})+T(260,190,L(R("and the rent taken off the debt","לפסוק עליו והולך ופוחת","און דאס דינג-געלט גייט אראפ פון דעם חוב"),li),{fs:13,c:GD,fw:800});
 return SV(h,214)}
function s71(li){let h=TTL(R("Hiring workers – the local custom","השוכר את הפועלים – מנהג המדינה","דינגען ארבעטער – דער מנהג פונעם ארט"),li);
 const c=[R("start early","להשכים","פרי אנהייבן"),R("stay late","להעריב","שפעט בלייבן"),R("food","לזון","עסן")];
 c.forEach((t,i)=>{const x=X(18+i*164,li,156);h+=BOX(x,48,156,40,BL,.05,10)+T(x+78,74,L(t,li),{fs:14,c:BL,fw:900})});
 h+=T(260,108,L(R("all by the custom of the place","הכל כמנהג המדינה","אלעס לויטן מנהג פונעם ארט"),li),{fs:14,c:G,fw:900});
 h+=BOX(18,120,484,56,GR,.05,10)+T(260,142,L(R("His son promised them food – Rabbi Yochanan ben Masya: even Shlomo's feast","בנו פסק להם מזונות – אפילו כסעודת שלמה","זיין זון האט צוגעזאגט עסן – אפילו א סעודה ווי שלמה׳ס"),li),{fs:12,c:GR,fw:800})+T(260,162,L(R("is not enough for children of the Avos – say 'bread and legumes'","לא יצאת ידי חובתך – ״על מנת שאין לכם עלי אלא פת וקטנית״","איז נישט גענוג פאר די קינדער פון די אבות – זאג ׳ברויט און קטניות׳"),li),{fs:12,c:GR,fw:800});
 h=Q(h,li,196,R("Did he need to say it?","היה צריך לומר?","האט ער געדארפט זאגן?"));
 h=MN(h,li,206,[[R("Rabbi Yochanan ben Masya","רבי יוחנן בן מתיא","רבי יוחנן בן מתיא"),R("yes – before they start","כן – קודם שיתחילו","יא – פאר זיי הייבן אן")],[R("Rabban Shimon ben Gamliel","רבן שמעון בן גמליאל","רבן שמעון בן גמליאל"),R("no – all by the custom","לא – הכל כמנהג המדינה","ניין – אלעס לויטן מנהג")]],1,52);
 return SV(h,268)}
function s73(li){let h=TTL(R("Working with only one part of the body","עושה בידיו ולא ברגליו","ארבעטן נאר מיט איין טייל פונעם גוף"),li);
 const p=[R("only hands","בידיו","נאר הענט"),R("only feet","ברגליו","נאר פיס"),R("only shoulder","בכתפו","נאר אקסל")];
 const FIG=(cx,cy,part)=>{const k="#90a4ae",hl=RD,c=n=>n==part?hl:k,w=n=>n==part?5:3.5;return `<g transform="translate(${cx},${cy}) scale(.78)"><circle cx="0" cy="-24" r="7" fill="#fff" stroke="${k}" stroke-width="3"/><line x1="0" y1="-17" x2="0" y2="8" stroke="${k}" stroke-width="3.5"/><path d="M-12 -12 Q0 -16 12 -12" stroke="${c(2)}" stroke-width="${part==2?7:3.5}" fill="none" stroke-linecap="round"/><line x1="-12" y1="-12" x2="-20" y2="4" stroke="${c(0)}" stroke-width="${w(0)}" stroke-linecap="round"/><line x1="12" y1="-12" x2="20" y2="4" stroke="${c(0)}" stroke-width="${w(0)}" stroke-linecap="round"/><line x1="0" y1="8" x2="-9" y2="28" stroke="${c(1)}" stroke-width="${w(1)}" stroke-linecap="round"/><line x1="0" y1="8" x2="9" y2="28" stroke="${c(1)}" stroke-width="${w(1)}" stroke-linecap="round"/></g>`};
 p.forEach((t,i)=>{const x=X(18+i*164,li,156);h+=BOX(x,44,156,78,BR,.05,10)+FIG(x+78,74,i)+T(x+78,116,L(t,li),{fs:13,c:"#37474f",fw:900})});
 h=Q(h,li,140,R("May he eat?","האם אוכל?","מעג ער עסן?"));
 h=MN(h,li,150,[[R("Tanna Kamma","תנא קמא","תנא קמא"),R("yes, he eats","הרי זה אוכל","יא, ער עסט")],[R("Rabbi Yosi bar Yehuda","רבי יוסי בר יהודה","רבי יוסי בר יהודה"),R("only hands and feet – like the ox","עד שיעשה בידיו וברגליו – כשור","נאר הענט און פיס – ווי דער אקס")]],0,54);
 return SV(h,214)}
function s75(li){let h=TTL(R("How much may a worker eat?","כמה הפועל אוכל","וויפל מעג א ארבעטער עסן?"),li);
 h=MN(h,li,52,[[R("Tanna Kamma","תנא קמא","תנא קמא"),R("even a dinar's worth","אפילו בדינר","אפילו פאר א דינר")],[R("Rabbi Elazar Chisma","רבי אלעזר חסמא","רבי אלעזר חסמא"),R("not more than his wage","לא יותר על שכרו","נישט מער ווי זיין שכר")],[R("Chachamim","חכמים","חכמים"),R("allowed – but teach him","מתירין – אבל מלמדין","יא – נאר מ׳לערנט אים")]],2,60);
 h+=BOX(18,126,484,48,G,.06,10)+T(260,155,L(R("…not to be a glutton and close the door on himself","שלא יהא רעבתן ויהא סותם את הפתח בפניו","…נישט צו זיין א פרעסער און זיך פארמאכן די טיר"),li),{fs:13,c:G,fw:800});
 return SV(h,184)}
function s89(li){let h=TTL(R("The rented house fell","השוכר בית – ונפל","דאס געדינגענע הויז איז איינגעפאלן"),li);
 const c=[[R("'a house'","״בית״","׳א הויז׳"),1,R("he must give another","חייב להעמיד לו בית","ער מוז געבן אן אנדערע")],[R("'this house'","״בית זה״","׳דאס הויז׳"),0,R("he need not rebuild","אינו חייב","ער דארף נישט בויען")]];
 c.forEach((p,i)=>{const x=X(18+i*246,li,238),col=p[1]?G:RD;h+=BOX(x,50,238,130,col,.05,10)+T(x+119,74,L(p[0],li),{fs:16,c:col,fw:900})+FELL(x+70,110,1)+T(x+119,116,"→",{fs:20,c:GR})+(p[1]?HOUSE(x+168,108,1,G):T(x+168,120,"✗",{fs:28,c:RD,fw:900}))+T(x+119,166,L(p[2],li),{fs:13,c:col,fw:800})});
 h+=T(260,204,L(R("Same size, same rooms, same windows – changes only if both agree","לא יעשנו גדול ולא קטן – אלא מדעת שניהם","די זעלבע גרייס, צימערן, פענצטער – טוישן נאר ווען ביידע זענען מסכים"),li),{fs:12,c:GR,fw:800});
 return SV(h,216)}
ADDB({"6-7":[R("A pledge","משכון","א משכון"),s67],"7-1":[R("Local custom","מנהג המדינה","מנהג פונעם ארט"),s71],"7-3":[R("Hands and feet","ידיו ורגליו","הענט און פיס"),s73],"7-5":[R("How much he eats","כמה אוכל","וויפל ער עסט"),s75],"8-9":[R("The house fell","בית שנפל","דאס הויז איז געפאלן"),s89]},"bavametzia");
})();

// Dec 21 – corrections after Bartenura re-read: 1:2 2:7 3:2 4:9 5:3 5:6 5:9 6:7 7:4 8:9
(function(){
const R=(en,he,yi)=>[en,he,yi];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||18}" font-weight="${o.fw||700}" fill="${o.c||"#1f2633"}" text-anchor="${o.a||"middle"}" font-family="Heebo,sans-serif">${/[֐-׿]/.test(s)?"⁧"+E(s)+"⁩":E(s)}</text>`;
const L=(t,li)=>Array.isArray(t)?t[li]:t;
const BOX=(x,y,w,h,c,o=.1,rx=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="2.5"/>`;
const SV=(h,H)=>`<svg viewBox="0 0 520 ${H}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr;max-width:540px;display:block;margin:0 auto">${h}</svg>`;
const TTL=(t,li)=>T(260,34,L(t,li),{fs:fs(L(t,li),21,36),c:"#1d3e7a",fw:800});
const G="#2e7d32",RD="#c62828",BL="#1d3e7a",GD="#b8860b",GR="#555",BR="#8d6e63",SEA="#1e88e5";
const X=(x,li,w=0)=>li?520-x-w:x;               // mirror for he/yi
const AR=(x1,y1,x2,y2,c="#555")=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5"/><path d="M${x2} ${y2} L${x2-h*Math.cos(a-.45)} ${y2-h*Math.sin(a-.45)} L${x2-h*Math.cos(a+.45)} ${y2-h*Math.sin(a+.45)}Z" fill="${c}"/>`};
const LN=(x1,y1,x2,y2,c="#888",w=2.5,d="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""}/>`;
const fs=(s,base,max)=>s.length>max?Math.max(12,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const REPLF=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const f=map[x.c+"-"+x.m];if(!f)return;["en","he","yi"].forEach(g=>{const v=((x[g]||{}).s||[]).find(s=>s&&s.fig);if(v)v.fig.svg=f})});
// text split on "|" into lines, shrunk to width w
const TX=(cx,y,s,w,o={})=>{const ls=String(s).split("|"),b=o.fs||13,m=Math.max(...ls.map(l=>l.length)),z=Math.max(11,Math.min(b,Math.floor(w/(m*.56))));return ls.map((l,i)=>T(cx,y+i*(z+4),l,Object.assign({},o,{fs:z}))).join("")};
const MB=(h,li,y,opts,ok,hh=62)=>{const n=opts.length,w=(484-(n-1)*8)/n;opts.forEach((p,i)=>{const x=X(18+i*(w+8),li,w),g=i===ok,c=g?G:GR;h+=BOX(x,y,w,hh,c,g?.08:.04,10)+TX(x+w/2,y+20,L(p[0],li)+(g?" ✓":""),w-12,{fs:14,c,fw:900})+TX(x+w/2,y+40,L(p[1],li),w-12,{fs:13,c:"#37474f"})});return h};
const QQ=(y,t,li)=>TX(260,y,L(t,li),484,{fs:14,c:BL,fw:900});
const RW=(h,li,y,rows)=>{rows.forEach(r=>{const hh=r[2]?46:32,c=r[1]?G:RD;h+=BOX(18,y,484,hh,c,.05,10)+T(X(38,li),y+hh/2+8,r[1]?"✓":"✗",{fs:21,c,fw:900});const a=li?"end":"start";h+=TX(X(58,li),y+20,L(r[0],li),430,{fs:14,c:"#263238",fw:800,a});if(r[2])h+=TX(X(58,li),y+38,L(r[2],li),430,{fs:12,c,a});y+=hh+6});return [h,y]};
const DK=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="46" ry="18" fill="#9e9e9e" stroke="#616161" stroke-width="2.5"/><path d="M40 -6 L62 -26 L74 -20 L56 4Z" fill="#9e9e9e" stroke="#616161" stroke-width="2.5"/><path d="M62 -26 L60 -40 L66 -27 M68 -24 L70 -38 L72 -23" stroke="#616161" stroke-width="2.5" fill="#bdbdbd"/>${[-32,-16,18,34].map(a=>`<line x1="${a}" y1="14" x2="${a}" y2="40" stroke="#616161" stroke-width="5" stroke-linecap="round"/>`).join("")}</g>`;
const RID=(x,y,c)=>`<g transform="translate(${x},${y})"><circle cy="-20" r="7" fill="#ffe0b2" stroke="${c}" stroke-width="2"/><path d="M-8 -12h16v20h-16Z" fill="${c}"/><path d="M4 8 l9 16" stroke="${c}" stroke-width="5" stroke-linecap="round"/></g>`;
const STD=(x,y,c)=>`<g transform="translate(${x},${y})"><circle cy="-20" r="7" fill="#ffe0b2" stroke="${c}" stroke-width="2"/><path d="M-8 -12h16v20h-16Z" fill="${c}"/><path d="M-4 8v18M4 8v18" stroke="${c}" stroke-width="5" stroke-linecap="round"/></g>`;
const HS=(x,y,s,c)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-24 0 L0 -22 L24 0Z" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="2.5"/><rect x="-18" width="36" height="26" fill="#fff" stroke="${c}" stroke-width="2.5"/><rect x="-5" y="10" width="10" height="16" fill="${c}" fill-opacity=".5"/></g>`;
const RU=(x,y)=>`<path transform="translate(${x},${y})" d="M-24 26 L-14 8 L-5 17 L5 2 L16 15 L24 26Z" fill="${BR}" fill-opacity=".35" stroke="${BR}" stroke-width="2.5"/>`;
function f12(li){let h=TTL(R("Two claim one animal: 'it is all mine'","שנים רוכבין – ״כולה שלי״","צוויי זאגן אויף איין בהמה: ׳אינגאנצן מיינס׳"),li);
 [R("both riding","שניהם רוכבין","ביידע רייטן"),R("one rides, one leads","אחד רוכב ואחד מנהיג","איינער רייט, איינער פירט")].forEach((t,i)=>{const x=X(18+i*246,li,238);h+=BOX(x,48,238,i?146:146,BL,.04,12)+TX(x+119,70,L(t,li),220,{fs:14,c:BL,fw:900})+DK(x+100,132,.8);
  if(!i)h+=RID(x+86,112,"#6d4c41")+RID(x+112,112,"#1565c0")+TX(x+119,186,L(R("riding alone acquires","רוכב קונה","רייטן אליין איז קונה"),li),224,{fs:12,c:GR});
  else h+=RID(x+100,112,"#6d4c41")+LN(x+158,118,x+194,130,"#5d4037",2)+STD(x+204,138,"#1565c0")+TX(x+119,186,L(R("if the rider's legs make it go","רק כשהרוכב מנענע ברגליו שתלך","נאר אויב דער רייטער טרייבט זי מיט די פיס"),li),224,{fs:12,c:GR})});
 h+=BOX(18,202,484,36,G,.07,10)+TX(260,225,L(R("Each swears 'no less than half of it is mine' – and they divide","כל אחד נשבע שאין לו בה פחות מחציה – ויחלקו","יעדער שווערט אז נישט ווייניגער ווי א האלב איז זיינס – און מ׳טיילט"),li),470,{fs:14,c:G,fw:800});
 h+=BOX(18,244,484,32,GR,.05,10)+TX(260,265,L(R("They admit, or there are witnesses → divide without an oath","מודים או שיש להן עדים – חולקים בלא שבועה","זיי זענען מודה, אדער ס׳זענען דא עדים – מ׳טיילט אן א שבועה"),li),470,{fs:13,c:GR,fw:800});return SV(h,284)}
function f27(li){let h=TTL(R("Returning a lost thing – and caring for it","״והשבותו לו״ – ראה היאך תשיבנו לו","צוריקגעבן אן אבידה – און היטן דערויף"),li),y;
 [h,y]=RW(h,li,48,[[R("He gave no simanim, or he is a known cheat → don't give it","לא אמר סימניה, או רמאי – לא יתן לו","ער זאגט נישט קיין סימנים, אדער ער איז א רמאי – גיט מען אים נישט"),0],[R("An animal that works for its food → keep it, it works and eats","עושה ואוכל – יעשה ויאכל","א בהמה וואס פארדינט איר עסן – זי ארבעט און עסט"),1],[R("One that does not → sell it and keep the money for him","אינו עושה ואוכל – ימכר","איינע וואס פארדינט נישט – פארקויפט מען, און מ׳האלט אים דאס געלט"),1]]);
 h+=QQ(y+16,R("May the finder use the money from the sale?","מה יהא בדמים?","מעג דער געפינער ניצן דאס געלט?"),li);
 h=MB(h,li,y+24,[[R("Rabbi Tarfon","רבי טרפון","רבי טרפון"),R("yes – so if it is lost, he must pay","ישתמש – אם אבדו חייב","יא – ווערט עס פארלוירן, מוז ער באצאלן")],[R("Rabbi Akiva","רבי עקיבא","רבי עקיבא"),R("no – so if it is lost, he is exempt","לא ישתמש – אם אבדו פטור","ניין – ווערט עס פארלוירן, איז ער פטור")]],0,50);
 h+=TX(260,y+92,L(R("Coins that were themselves the lost thing – he may not use at all","מעות של אבידה עצמן – לא ישתמש בהן כלל","געלט וואס איז אליין די אבידה – טאר ער אינגאנצן נישט ניצן"),li),484,{fs:12,c:RD,fw:800});return SV(h,y+102)}
function f49(li){let h=TTL(R("Four things without ona'ah","דברים שאין להם אונאה","פיר זאכן אן אונאה"),li);
 [R("slaves","עבדים","עבדים"),R("documents","שטרות","שטרות"),R("land","קרקעות","קרקעות"),R("hekdesh","הקדשות","הקדש")].forEach((t,i)=>{const x=X(18+i*123,li,115);h+=BOX(x,48,115,76,GD,.05,10)+[P(x+57,76,BR,"",li),DOC(x+57,76,.9),`<path d="M${x+22} 92 q17 -24 34 -6 q17 -20 36 6Z" fill="#a5d6a7" stroke="${G}" stroke-width="2"/>`,T(x+57,88,"🏛",{fs:26})][i]+TX(x+57,114,L(t,li),105,{fs:14,c:"#37474f",fw:900})});
 h+=TX(260,142,L(R("Also: no double payment, no four-five payment, no guard's oath, no paid guard's payment","אין להן כפל ולא ארבעה וחמשה; שומר חנם אינו נשבע, נושא שכר אינו משלם","אויך נישט קיין כפל, נישט קיין ארבעה וחמשה, און א שומר שווערט נישט און צאלט נישט"),li),484,{fs:13,c:GR,fw:800});
 h+=QQ(166,R("Is that the whole list?","האם רק אלו?","איז דאס די גאנצע ליסטע?"),li);
 h=MB(h,li,176,[[R("Tanna Kamma","תנא קמא","תנא קמא"),R("yes – only|these four","לא אמרו|אלא את אלו","יא – נאר|די פיר")],[R("Rabbi Shimon","רבי שמעון","רבי שמעון"),R("hekdesh he must replace|does have ona'ah","קדשים שחייב באחריותן|יש להן אונאה","הקדש וואס ער איז אחראי|האט יא אונאה")],[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("also a Sefer Torah,|an animal, a pearl","אף ספר תורה,|בהמה ומרגלית","אויך א ספר תורה,|א בהמה, א פערל")]],0,66);return SV(h,252)}
function f56(li){let h=TTL(R("Interest – from a Jew and from a non-Jew","צאן ברזל ורבית","רבית – ביי א איד און ביי א גוי"),li),y;
 h+=TX(260,56,L(R("Tzon barzel: he takes animals, carries every loss, and shares the profit","צאן ברזל: כל האחריות על המקבל, וחולקים השכר","צאן ברזל: ער נעמט בהמות, טראגט יעדן היזק, און טיילט דעם ריוח"),li),484,{fs:13,c:GR,fw:800});
 [h,y]=RW(h,li,68,[[R("Tzon barzel from a Jew","אין מקבלין מישראל","צאן ברזל פון א איד"),0,R("it is interest","מפני שהוא רבית","ס׳איז רבית")],[R("Tzon barzel from a non-Jew or a ger toshav","מקבלין מן הנכרים ומגר תושב","צאן ברזל פון א גוי אדער א גר תושב"),1,R("also borrowing from them and lending to them with interest","ולווין מהן ומלוין אותן ברבית","אויך בארגן פון זיי און לייען צו זיי מיט רבית")]]);
 h+=QQ(y+16,R("A Jew owes a non-Jew with interest; another Jew takes over the loan","ישראל שלוה מן הנכרי, וישראל אחר נוטל ממנו","א איד איז שולדיג א גוי מיט רבית; אן אנדער איד נעמט איבער די הלוואה"),li);
 [h,y]=RW(h,li,y+26,[[R("He brought him before the non-Jew – the non-Jew is the lender","העמידו אצל הנכרי – מדעת הנכרי","ער האט אים געשטעלט פארן גוי – דער גוי איז דער מלוה"),1],[R("He did not – then the Jew himself lends with interest","לא העמידו – מדעת ישראל","ער האט נישט – דעמאלט לייעט דער איד אליין מיט רבית"),0]]);return SV(h,y+4)}
function f59(li){let h=TTL(R("Borrowing wheat, returning wheat","הלויני כור חטים","בארגן ווייץ, צוריקגעבן ווייץ"),li),y;
 [h,y]=RW(h,li,48,[[R("'Lend me a kor – I will return it at harvest time'","״הלויני כור חטים ואני אתן לך לגורן״","׳בארג מיר א כור – איך גיב צוריק אין שניט-צייט׳"),0,R("the price may go up, and he returns more than he took","שמא יוקירו חטים","דער פרייז קען ארויפגיין, און ער גיט צוריק מער")],[R("'…until my son comes' / 'until I find the key'","״עד שיבא בני״, ״עד שאמצא מפתח״","׳…ביז מיין זון קומט׳ / ׳ביז איך טרעף דעם שליסל׳"),1,R("he has wheat of his own now – but Hillel forbids this too","דכיון שיש לו – מותר; והלל אוסר","ער האט יעצט אייגענע ווייץ – אבער הלל אסר׳ט דאס אויך")]]);
 h+=QQ(y+16,R("May a woman lend a loaf without setting its value in money?","ככר לחברתה – בלי לעשותו דמים?","מעג א פרוי בארגן א ברויט פאר א צווייטער אן מאכן א פרייז?"),li);
 h=MB(h,li,y+26,[[R("Hillel","הלל","הלל"),R("no – wheat may go up","לא – שמא יוקירו חטים","ניין – ווייץ קען ווערן טייערער")],[R("Chachamim","חכמים","חכמים"),R("yes – borrow plainly, repay plainly","לווין סתם ופורעין סתם","יא – מ׳בארגט סתם און מ׳צאלט סתם")]],1,50);return SV(h,y+84)}
function f74(li){let h=TTL(R("What and when does a worker eat?","ממה ומתי הפועל אוכל","וואס און ווען עסט א ארבעטער?"),li),y;
 [h,y]=RW(h,li,48,[[R("Working with figs – he eats figs","עושה בתאנים – אוכל תאנים","ער ארבעט מיט פייגן – ער עסט פייגן"),1],[R("Working with figs – he eats grapes","עושה בתאנים – אוכל ענבים","ער ארבעט מיט פייגן – ער עסט ווינטרויבן"),0],[R("He holds back until he reaches the best ones, then eats","מונע עצמו עד מקום היפות ואוכל","ער ווארט ביז ער קומט צו די שענסטע, און עסט"),1]]);
 h+=TX(260,y+16,L(R("By law only while working. To save the owner's time, they also eat:","מן הדין רק בשעת מלאכה. משום השב אבידה לבעלים:","על פי דין נאר ביי דער ארבעט. כדי צו שפארן צייט פארן בעל הבית, אויך:"),li),484,{fs:13,c:BL,fw:900});
 [h,y]=RW(h,li,y+26,[[R("walking from one row to the next","בהליכתן מאומן לאומן","ווען מ׳גייט פון איין שורה צו דער צווייטער"),1],[R("coming back from the winepress","בחזירתן מן הגת","ווען מ׳קומט צוריק פון דער וויינפרעס"),1],[R("a donkey – from its load, until it is unloaded","ובחמור – כשהיא פורקת","אן אייזל – פון זיין משא, ביז מ׳לאדט אפ"),1]]);return SV(h,y+2)}
function f89(li){let h=TTL(R("The rented house fell – what did he say?","המשכיר בית ונפל – מה אמר לו?","דאס פארדינגענע הויז איז איינגעפאלן – וואס האט ער געזאגט?"),li);
 [[R("'a house like this'","״בית כזה״","׳א הויז ווי דאס׳"),1,R("gives another:|same size, same rooms,|same windows","מעמיד לו בית:|אותו גודל, אותם חדרים,|אותם חלונות","ער גיט אן אנדערס:|די זעלבע גרייס, צימערן|און פענצטער")],[R("'a house'","״בית״ סתם","׳א הויז׳ סתם"),1,R("gives any place|called a house,|big or small","כל שנקרא בית,|בין גדול|בין קטן","ער גיט סיי וואס|הייסט א הויז,|גרויס אדער קליין")],[R("'this house'","״בית זה״","׳דאס הויז׳"),0,R("he need not|build it again","אינו חייב|לבנותו","ער דארף עס נישט|בויען נאכאמאל")]].forEach((p,i)=>{const x=X(18+i*164,li,156),c=p[1]?G:RD,a=x+(li?112:44),b=x+(li?44:112);
  h+=BOX(x,48,156,166,c,.05,10)+TX(x+78,72,L(p[0],li),146,{fs:15,c,fw:900})+RU(a,98)+AR(x+(li?88:70),114,x+(li?68:88),114)+(p[1]?(i?HS(b-10,104,.7,G)+HS(b+19,113,.4,G):HS(b,102,1,G)):T(b,124,"✗",{fs:28,c:RD,fw:900}))+TX(x+78,156,L(p[2],li),146,{fs:13,c})});
 h+=TX(260,234,L(R("Changing the size, rooms or windows – only if both agree","אלא מדעת שניהם","טוישן די גרייס, צימערן אדער פענצטער – נאר ווען ביידע זענען מסכים"),li),484,{fs:13,c:GR,fw:800});return SV(h,244)}
function f32(li){let h=TTL(R("He rented a cow and lent it – it died naturally","השוכר פרה והשאילה – ומתה כדרכה","געדינגען א קו און ווייטער געבארגט – זי איז געשטארבן"),li);
 [[60,R("owner","בעלים","בעל הבית"),BL],[260,R("renter","שוכר","שוכר"),GD],[460,R("borrower","שואל","שואל"),RD]].forEach(p=>{const x=X(p[0],li);h+=P(x,84,p[2],"",li)+T(x,120,L(p[1],li),{fs:14,c:p[2],fw:900})});
 const d=li?-1:1;h+=AR(X(84,li),84,X(234,li),84)+AR(X(284,li),84,X(434,li),84)+TX(X(160,li),74,L(R("rented","השכיר","פארדינגען"),li),130,{fs:12,c:GR})+TX(X(360,li),74,L(R("lent, with permission","השאיל ברשות","געבארגט, מיט רשות"),li),140,{fs:12,c:GR});
 h+=BOX(18,130,484,34,GD,.06,10)+TX(260,152,L(R("The renter swears it died naturally – a renter is exempt from accidents","השוכר נשבע שמתה כדרכה – פטור מן האונסין","דער שוכר שווערט אז זי איז אליין געשטארבן – א שוכר איז פטור פון אונסין"),li),472,{fs:13,c:GD,fw:800});
 h+=QQ(184,R("A borrower is liable even for accidents – whom does he pay?","השואל חייב באונסין – למי משלם?","א שואל איז חייב אפילו ביי אן אונס – וועמען צאלט ער?"),li);
 h=MB(h,li,194,[[R("Tanna Kamma","תנא קמא","תנא קמא"),R("the renter","לשוכר","דעם שוכר")],[R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("the owner – how can he do|business with his friend's cow?","לבעלים – כיצד עושה סחורה|בפרתו של חברו?","דעם בעל הבית – ווי מאכט ער|געשעפט מיט א צווייטנ׳ס קו?")]],1,66);return SV(h,266)}
function f53(li){let h=TTL(R("Buying a field, or a loan on a field","מכר שדה והלוה על שדה","קויפן א פעלד, אדער לייען אויף א פעלד"),li),y;
 h+=QQ(60,R("He paid only part. Seller: 'Bring the rest when you want, and take it'","נתן מקצת דמים: ״אימתי שתרצה הבא מעות וטול את שלך״","ער האט געצאלט א טייל: ׳ברענג דעם רעשט ווען דו ווילסט, און נעם דיין פעלד׳"),li);
 [h,y]=RW(h,li,70,[[R("Forbidden – like interest","אסור – רבית","אסור – ס׳איז רבית"),0,R("whichever one eats the produce, eats it as pay for waiting","מי שיאכל הפירות, אוכל בשכר המתנת המעות","ווער עס עסט די פירות, עסט עס אלס שכר פארן ווארטן")]]);
 h+=QQ(y+18,R("A loan: 'If I don't pay in three years, it is yours from now'","הלוהו: ״אם לא אתן עד שלש שנים – קנה מעכשיו״","א הלוואה: ׳אויב איך צאל נישט אין דריי יאר, איז עס דיינס פון יעצט׳"),li);
 [h,y]=RW(h,li,y+28,[[R("It is the lender's – a real sale","הרי היא שלו – קנין גמור","ס׳איז דעם מלוה׳ס – אן אמת׳ער פארקויף"),1,R("until then a third person holds the produce","והפירות מונחים ביד שליש","ביז דעמאלט האלט א דריטער די פירות")]]);
 h+=TX(260,y+14,L(R("So did Baisos ben Zonin, by the word of the Chachamim","וכך היה ביתוס בן זונין עושה על פי חכמים","אזוי האט ביתוס בן זונין געטון, על פי די חכמים"),li),484,{fs:12,c:GD,fw:800});return SV(h,y+24)}
function f67(li){let h=TTL(R("A lender holding a pledge","הלוהו על המשכון","א מלוה וואס האלט א משכון"),li);
 h+=QQ(60,R("What kind of guard is he on the pledge?","איזה שומר הוא על המשכון?","וואס פאר א שומר איז ער אויפן משכון?"),li);
 h=MB(h,li,70,[[R("Tanna Kamma","תנא קמא","תנא קמא"),R("a paid guard|(the mitzva is his pay)","שומר שכר|(שכר מצוה)","א שומר שכר|(די מצוה איז זיין שכר)")],[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("lent money – unpaid guard|lent produce – paid guard","הלוהו מעות – שומר חנם|הלוהו פירות – שומר שכר","געליגן געלט – שומר חנם|געליגן פירות – שומר שכר")]],0,66);
 h+=BOX(18,148,484,64,G,.06,10)+TX(260,170,L(R("Abba Shaul ✓: he may rent out a poor man's pledge|(a hoe, an axe) and take the rent off the debt","אבא שאול ✓: מותר להשכיר משכונו של עני|(מרא וקרדום) ולפחות מן החוב","אבא שאול ✓: מ׳מעג פארדינגען אן ארעמאנ׳ס משכון|(ארבעט-געצייג) און אראפרעכענען פונעם חוב"),li),470,{fs:14,c:G,fw:800});return SV(h,220)}
REPLF({"1-2":f12,"2-7":f27,"3-2":f32,"4-9":f49,"5-3":f53,"5-6":f56,"5-9":f59,"6-7":f67,"7-4":f74,"8-9":f89},"bavametzia");
})();
