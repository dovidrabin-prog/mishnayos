// Gittin – pictures (Bartenura-based, our own drawings and wording). One picture per mishna slot, added as the last flow step.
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

// 1:2 – where the border is (a map; north up, sea on the west – not mirrored)
function borderSVG(li){let h=TTL(R("Border towns – inside or outside?","עיירות הספר – בפנים או בחוץ?","גרעניץ-שטעט – אינעווייניג אדער אינדרויסן?"),li);
 h+=`<rect x="20" y="60" width="70" height="250" rx="10" fill="${SEA}" fill-opacity=".14" stroke="${SEA}" stroke-width="2"/>`+T(55,190,L(R("Sea","ים","ים"),li),{fs:16,c:SEA});
 h+=`<path d="M120 72 L330 66 L400 120 L410 260 L300 300 L140 300 L112 200 Z" fill="${G}" fill-opacity=".10" stroke="${G}" stroke-width="2.5"/>`;
 h+=T(255,185,L(R("Eretz Yisroel","ארץ ישראל","ארץ ישראל"),li),{fs:19,c:G,fw:800});
 const pts=[[150,78,R("Akko","עכו","עכו"),R("north","צפון","צפון")],[138,290,R("Ashkelon","אשקלון","אשקלון"),R("south","דרום","דרום")],[402,236,R("Rekem","רקם","רקם"),R("east","מזרח","מזרח")]];
 pts.forEach(p=>{h+=`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#fff" stroke="${RD}" stroke-width="3"/>`;
  const tx=p[0]>300?p[0]+16:p[0]+18,an=p[0]>300?"start":"start";h+=T(tx>460?458:tx,p[1]+6,L(p[2],li),{fs:16,c:RD,a:"start"})});
 h+=T(460,96,"N ↑",{fs:15,c:GR});
 h+=BOX(20,326,480,92,GR,.05);
 h+=T(260,356,L(R("Rabbi Yehuda: the red towns count as outside","רבי יהודה: הערים האדומות – כחוץ לארץ","רבי יהודה: די רויטע שטעט – ווי חוץ לארץ"),li),{fs:16,c:BL});
 h+=T(260,392,L(R("Rabbi Meir: Akko – like Eretz Yisroel, for gittin","רבי מאיר: עכו – כארץ ישראל לגיטין","רבי מאיר: עכו – ווי ארץ ישראל, פאר גיטין"),li),{fs:16,c:BL});
 return SV(h,432)}

// 2:2 – a date begins at night
function dateSVG(li){let h=TTL(R("A date begins at night","הלילה הולך אחר היום שאחריו","א דאטום הייבט זיך אן ביי נאכט"),li);
 const cells=[[R("night","לילה","נאכט"),"#37474f",.85],[R("day","יום","טאג"),GD,.25],[R("night","לילה","נאכט"),"#37474f",.85],[R("day","יום","טאג"),GD,.25]];
 cells.forEach((c,i)=>{const x=X(30+i*115,li,110);h+=`<rect x="${x}" y="70" width="110" height="56" rx="8" fill="${c[1]}" fill-opacity="${c[2]}" stroke="${c[1]}" stroke-width="2"/>`+T(x+55,105,(i%2?"☀ ":"☾ ")+L(c[0],li),{fs:17,c:i%2?"#5d4300":"#fff"})});
 [[0,R("1st of the month","א׳ בחודש","ערשטער אין חודש")],[2,R("2nd of the month","ב׳ בחודש","צווייטער אין חודש")]].forEach(([i,t])=>{const x=X(30+i*115,li,225);
  h+=`<path d="M${x+4} 138 L${x+4} 148 L${x+221} 148 L${x+221} 138" fill="none" stroke="${BL}" stroke-width="2.5"/>`+T(x+112,172,L(t,li),{fs:16,c:BL})});
 const cx=i=>X(30+i*115,li,110)+55;
 h+=`<path d="M${cx(0)} 196 Q ${(cx(0)+cx(1))/2} 176 ${cx(1)} 196" fill="none" stroke="${G}" stroke-width="3"/>`+OK((cx(0)+cx(1))/2,214);
 h+=`<path d="M${cx(1)} 196 Q ${(cx(1)+cx(2))/2} 176 ${cx(2)} 196" fill="none" stroke="${RD}" stroke-width="3"/>`+NO((cx(1)+cx(2))/2,214);
 h+=BOX(30,232,460,44,G,.07,10)+T(260,260,L(R("✓ Written ☾ at night, signed ☀ the next day – one date – kosher","✓ נכתב ☾ בלילה ונחתם ☀ ביום – יום אחד – כשר","✓ געשריבן ☾ ביי נאכט, געחתמ׳עט ☀ דעם טאג – איין דאטום – כשר"),li),{fs:fs(L(R("✓ Written ☾ at night, signed ☀ the next day – one date – kosher","✓ נכתב ☾ בלילה ונחתם ☀ ביום – יום אחד – כשר","✓ געשריבן ☾ ביי נאכט, געחתמ׳עט ☀ דעם טאג – איין דאטום – כשר"),li),15,60),c:G});
 h+=BOX(30,286,460,44,RD,.07,10)+T(260,314,L(R("✗ Written ☀ by day, signed ☾ that night – date too early – invalid","✗ נכתב ☀ ביום ונחתם ☾ בלילה – מוקדם – פסול","✗ געשריבן ☀ ביי טאג, געחתמ׳עט ☾ די נאכט – צו פרי – פסול"),li),{fs:fs(L(R("✗ Written ☀ by day, signed ☾ that night – date too early – invalid","✗ נכתב ☀ ביום ונחתם ☾ בלילה – מוקדם – פסול","✗ געשריבן ☀ ביי טאג, געחתמ׳עט ☾ די נאכט – צו פרי – פסול"),li),15,60),c:RD});
 return SV(h,344)}

// 4:1 – until it reaches her hand
function cancelSVG(li){let h=TTL(R("Until when can he cancel?","עד מתי יכול לבטל?","ביז ווען קען ער בטל מאכן?"),li);
 const st=[[R("Husband","הבעל","דער מאן"),BL],[R("Shliach on the way","השליח בדרך","דער שליח אויפן וועג"),GD],[R("In her hand","בידה","אין איר האנט"),G]];
 st.forEach((s,i)=>{const x=X(16+i*170,li,150);h+=BOX(x,64,150,86,s[1],.12)+T(x+75,100,L(s[0],li),{fs:fs(L(s[0],li),17,15),c:s[1],fw:800})+(i?DOC(x+75,128,.8):"");
  if(i<2){const a=li?x-4:x+154,b=li?x-16:x+166;h+=AR(a,107,b,107)}});
 const a=X(16,li,320);h+=`<rect x="${a}" y="170" width="320" height="64" rx="12" fill="${G}" fill-opacity=".08" stroke="${G}" stroke-width="2" stroke-dasharray="6 4"/>`;
 h+=T(a+160,198,L(R("'The get is cancelled' – it is cancelled","״הגט בטל״ – בטל","״דער גט איז בטל״ – בטל"),li),{fs:15,c:G})+T(a+160,222,L(R("(to the shliach or to her)","(לשליח או לה)","(צום שליח אדער צו איר)"),li),{fs:14,c:GR});
 const b=X(356,li,150);h+=`<rect x="${b}" y="170" width="150" height="64" rx="12" fill="${RD}" fill-opacity=".08" stroke="${RD}" stroke-width="2" stroke-dasharray="6 4"/>`;
 h+=T(b+75,198,L(R("too late","מאוחר מדי","צו שפעט"),li),{fs:16,c:RD,fw:800})+T(b+75,222,L(R("she is divorced","מגורשת","זי איז געגט"),li),{fs:14,c:RD});
 return SV(h,252)}

// 5:1 – three kinds of land
function landSVG(li){let h=TTL(R("Which field pays?","מאיזו שדה גובים?","פון וועלכן פעלד צאלט מען?"),li);
 const f=[[R("Best","עידית","בעסטע"),9,R("damages","ניזקין","שאדנס"),G],[R("Middle","בינונית","מיטלמעסיג"),5,R("a creditor","בעל חוב","א בעל חוב"),GD],[R("Poorest","זיבורית","ערגסטע"),2,R("a kesubah","כתובת אשה","א כתובה"),BR]];
 f.forEach((s,i)=>{const x=X(18+i*166,li,152);h+=BOX(x,62,152,150,s[3],.10)+T(x+76,92,L(s[0],li),{fs:19,c:s[3],fw:800});
  for(let k=0;k<s[1];k++){const cx=x+22+(k%5)*27,cy=130+Math.floor(k/5)*34;h+=`<path d="M${cx} ${cy+14} L${cx} ${cy-2} M${cx} ${cy+4} Q${cx-9} ${cy-2} ${cx-10} ${cy-10} M${cx} ${cy+4} Q${cx+9} ${cy-2} ${cx+10} ${cy-10}" stroke="${G}" stroke-width="2.4" fill="none"/>`}
  h+=AR(x+76,218,x+76,246,s[3])+BOX(x,250,152,52,s[3],.06)+T(x+76,283,L(s[2],li),{fs:17,c:s[3]})});
 h+=T(260,330,L(R("A creditor: middle – so people keep lending","בעל חוב בבינונית – שלא תנעול דלת","א בעל חוב: מיטלמעסיג – כדי מ׳זאל ווייטער לייען"),li),{fs:14,c:GR});
 return SV(h,346)}

// 6:1 – whose shliach
function shliachSVG(li){let h=TTL(R("Whose shliach is he?","שליח של מי?","וועמענ׳ס שליח איז ער?"),li);
 const row=(y,a,b,c,col,note,ok)=>{const xa=X(16,li,120),xb=X(200,li,120),xc=X(384,li,120);
  h+=BOX(xa,y,120,58,BL,.10)+T(xa+60,y+35,L(a,li),{fs:16,c:BL});
  h+=BOX(xb,y,120,58,col,.14)+T(xb+60,y+35,L(b,li),{fs:fs(L(b,li),15,14),c:col,fw:800});
  h+=BOX(xc,y,120,58,G,.10)+T(xc+60,y+35,L(c,li),{fs:16,c:G});
  h+=AR(li?xa-4:xa+124,y+29,li?xb+128:xb-6,y+29)+AR(li?xb-4:xb+124,y+29,li?xc+128:xc-6,y+29);
  h+=T(260,y+86,L(note,li),{fs:15,c:ok?G:RD})};
 row(62,R("Husband","הבעל","דער מאן"),R("his shliach","שלוחו","זיין שליח"),R("Wife","האשה","די פרוי"),GD,R("until it reaches her – he can take it back","עד שיגיע לידה – יכול לחזור","ביז עס קומט אן צו איר – קען ער צוריקנעמען"),0);
 row(180,R("Husband","הבעל","דער מאן"),R("her shliach","שלוחה","איר שליח"),R("Wife","האשה","די פרוי"),G,R("once her shliach receives it – she is divorced","כשקיבל שלוחה – מגורשת","ווען איר שליח נעמט אן – איז זי געגט"),1);
 return SV(h,296)}

// 7:7 – going and coming back (a map – not mirrored)
function tripSVG(li){let h=TTL(R("'If I do not come back in 30 days'","״אם לא באתי עד ל׳ יום״","״אויב איך קום נישט צוריק אין 30 טעג״"),li);
 h+=`<rect x="20" y="58" width="60" height="292" rx="10" fill="${SEA}" fill-opacity=".14" stroke="${SEA}" stroke-width="2"/>`+T(50,210,L(R("Sea","ים","ים"),li),{fs:15,c:SEA});
 h+=BOX(110,62,300,110,G,.10)+T(260,92,L(R("Galil","גליל","גליל"),li),{fs:19,c:G,fw:800});
 h+=BOX(110,240,300,110,GD,.10)+T(260,338,L(R("Yehuda","יהודה","יהודה"),li),{fs:19,c:GD,fw:800});
 h+=`<circle cx="230" cy="240" r="8" fill="#fff" stroke="${RD}" stroke-width="3"/>`+T(244,234,L(R("Antipatris","אנטיפטרס","אנטיפטרס"),li),{fs:15,c:RD,a:"start"});
 h+=`<circle cx="320" cy="172" r="8" fill="#fff" stroke="${RD}" stroke-width="3"/>`+T(334,192,L(R("Kfar Osnai","כפר עותנאי","כפר עותנאי"),li),{fs:15,c:RD,a:"start"});
 h+=`<circle cx="118" cy="110" r="8" fill="#fff" stroke="${RD}" stroke-width="3"/>`+T(132,128,L(R("Akko","עכו","עכו"),li),{fs:15,c:RD,a:"start"});
 h+=`<path d="M200 312 L200 252" stroke="${BL}" stroke-width="3" fill="none"/>`+AR(200,262,200,250,BL)+`<path d="M212 250 L212 312" stroke="${BL}" stroke-width="3" stroke-dasharray="5 4" fill="none"/>`+AR(212,300,212,314,BL);
 h+=BOX(20,370,480,70,RD,.06)+T(260,398,L(R("Reached the edge and came back before 30 days –","הגיע לקצה הגבול וחזר בתוך ל׳ יום –","אנגעקומען צום ראנד און צוריק פאר 30 טעג –"),li),{fs:15,c:RD})+T(260,424,L(R("the condition is cancelled","בטל תנאו","דער תנאי איז בטל"),li),{fs:16,c:RD,fw:800});
 return SV(h,452)}

// 8:1 – where the get landed
function throwSVG(li){let h=TTL(R("He threw the get – where did it land?","זרק את הגט – היכן נפל?","ער האט געווארפן דעם גט – וואו איז עס געפאלן?"),li);
 const hs=[[R("her house","ביתה","איר הויז"),G,1,R("divorced","מגורשת","געגט"),0],[R("his house","ביתו","זיין הויז"),BL,0,R("not divorced","אינה מגורשת","נישט געגט"),0],[R("his house – her basket","ביתו – לתוך קלתה","זיין הויז – איר קערבל"),BL,1,R("divorced","מגורשת","געגט"),1]];
 hs.forEach((s,i)=>{const x=X(18+i*166,li,152);
  h+=`<path d="M${x+10} 130 L${x+76} 72 L${x+142} 130 Z" fill="${s[1]}" fill-opacity=".14" stroke="${s[1]}" stroke-width="2.5"/>`+BOX(x+14,130,124,96,s[1],.08,6);
  h+=T(x+76,252,L(s[0],li),{fs:fs(L(s[0],li),16,13),c:s[1],fw:800});
  if(s[4])h+=`<path d="M${x+52} 196 L${x+100} 196 L${x+94} 222 L${x+58} 222 Z" fill="${GD}" fill-opacity=".25" stroke="${GD}" stroke-width="2"/>`+DOC(x+76,184,.7);
  else h+=DOC(x+76,190,.8);
  h+=(s[2]?OK(x+76,288):NO(x+76,288))+T(x+76,314,L(s[3],li),{fs:15,c:s[2]?G:RD})});
 return SV(h,332)}

// 8:2 – thrown in the public area
function nearSVG(li){let h=TTL(R("Thrown in a public place","זרקו ברשות הרבים","געווארפן אין רשות הרבים"),li);
 const xw=X(40,li,80),xh=X(400,li,80);
 h+=BOX(xw,70,80,60,G,.14)+T(xw+40,106,L(R("Wife","האשה","די פרוי"),li),{fs:16,c:G,fw:800});
 h+=BOX(xh,70,80,60,BL,.14)+T(xh+40,106,L(R("Husband","הבעל","דער מאן"),li),{fs:16,c:BL,fw:800});
 h+=LN(130,100,390,100,"#bbb",2,"4 4");
 const spots=[[X(150,li,0)+(li?-0:0),R("close to her","קרוב לה","נאענט צו איר"),R("divorced","מגורשת","געגט"),G],[260,R("half and half","מחצה על מחצה","האלב אויף האלב"),R("a doubt","ספק","א ספק"),GD],[X(370,li,0),R("close to him","קרוב לו","נאענט צו אים"),R("not divorced","אינה מגורשת","נישט געגט"),RD]];
 spots.forEach(s=>{h+=DOC(s[0],160,.8,s[3])+T(s[0],206,L(s[1],li),{fs:fs(L(s[1],li),15,12),c:s[3],fw:800})+T(s[0],230,L(s[2],li),{fs:15,c:s[3]})});
 h+=T(260,268,L(R("'Close' = who can guard it","״קרוב״ = מי יכול לשמרו","״נאענט״ = ווער קען עס היטן"),li),{fs:15,c:GR});
 return SV(h,286)}

// 8:3 – the roof
function roofSVG(li){let h=TTL(R("Thrown up to the roof, or down from it","זריקה לגג או מן הגג","ארויף צום דאך, אדער אראפ פון דאך"),li);
 const PERS=(x,y,c)=>`<circle cx="${x}" cy="${y-30}" r="8" fill="#ffe0bd" stroke="${c}" stroke-width="2"/><path d="M${x-10} ${y} L${x-7} ${y-20} H${x+7} L${x+10} ${y}Z" fill="${c}"/>`;
 const cap=(x,y,t,b,m,c)=>T(x,y,L(t,li),{fs:fs(L(t,li),b,m),c,fw:800});
 const W=R("Wife","האשה","די פרוי"),H=R("Husband","הבעל","דער מאן"),YES=[R("within 3 tefachim of the roof","בתוך ג׳ טפחים לגג","אינערהאלב 3 טפחים פון דאך"),R("it left the roof and entered her area","יצא מרשות הגג ונכנס לרשותה","ארויס פון דאך און אריין אין איר ארט")],DV=R("divorced","מגורשת","געגט");
 const pan=(x0,up)=>{const hx=up?x0+84:x0+10,w=152;
  h+=`<rect x="${hx}" y="138" width="${w}" height="160" fill="${BR}" fill-opacity=".13" stroke="${BR}" stroke-width="2.5"/>`+LN(hx-8,138,hx+w+8,138,BR,5)+LN(x0,298,x0+246,298,"#9e9e9e",3);
  if(up){h+=`<rect x="${hx}" y="114" width="${w}" height="22" fill="${G}" fill-opacity=".16" stroke="${G}" stroke-width="1.6" stroke-dasharray="4 3"/>`+PERS(hx+126,135,G)+T(hx+126,86,L(W,li),{fs:15,c:G,fw:800})+PERS(x0+28,296,BL)+T(x0+34,316,L(H,li),{fs:15,c:BL,fw:800})+AR(x0+36,262,hx+36,138,BL)+DOC(hx+44,124,.6)}
  else{h+=PERS(hx+40,135,BL)+T(hx+40,86,L(H,li),{fs:15,c:BL,fw:800})+AR(hx+58,116,hx+w+26,212,BL)+DOC(hx+w+34,226,.6)+PERS(hx+w+62,296,G)+T(hx+w+56,316,L(W,li),{fs:15,c:G,fw:800})}
  h+=cap(x0+123,342,YES[up?0:1],14,30,"#14213a")+T(x0+123,364,"✓ "+L(DV,li),{fs:17,c:G,fw:800})};
 pan(X(10,li,250),1);pan(X(270,li,250),0);
 h+=T(260,392,L(R("Even if it was then erased or burned","אפילו נמחק או נשרף אחר כך","אפילו עס האט זיך דערנאך אויסגעמעקט אדער פארברענט"),li),{fs:14,c:GR});
 return SV(h,404)}

// 9:6 – two gittin side by side; Hebrew right→left, Greek left→right (physical layout – not mirrored)
function sideSVG(li){let h=TTL(R("Two gittin side by side","שני גיטין זה בצד זה","צוויי גיטין נעבן אנאנדער"),li);
 h+=BOX(270,58,220,120,GD,.08,6)+T(380,96,L(R("Get A (right)","גט א׳ (ימין)","גט א׳ (רעכטס)"),li),{fs:16,c:GD,fw:800})+DOC(380,140,.9);
 h+=BOX(30,58,220,120,GD,.08,6)+T(140,96,L(R("Get B (left)","גט ב׳ (שמאל)","גט ב׳ (לינקס)"),li),{fs:16,c:GD,fw:800})+DOC(140,140,.9);
 const line=(y,heb,c)=>{h+=LN(40,y,480,y,c,2,"3 3");
  const a=heb?[380,140]:[140,380];
  h+=T(a[0],y-6,L(R("name","שם העד","נאמען"),li),{fs:14,c})+T(a[1],y-6,L(R("son of …","בן פלוני","בן פלוני"),li),{fs:14,c});
  h+=AR(heb?470:50,y+10,heb?420:100,y+10,c)};
 line(208,1,BL);line(250,1,BL);line(292,0,RD);line(334,0,RD);
 h+=BOX(30,354,460,78,G,.06);
 h+=T(260,382,L(R("Blue = Hebrew (right→left): names under Get A","כחול = עברית (מימין): השמות תחת גט א׳","בלוי = לשון הקודש (פון רעכטס): נעמען אונטער גט א׳"),li),{fs:fs(L(R("Blue = Hebrew (right→left): names under Get A","כחול = עברית (מימין): השמות תחת גט א׳","בלוי = לשון הקודש (פון רעכטס): נעמען אונטער גט א׳"),li),14,44),c:BL});
 h+=T(260,412,L(R("The first witnesses decide: here Get A is kosher","הראשונים קובעים: כאן גט א׳ כשר","די ערשטע עדים באשטימען: דא איז גט א׳ כשר"),li),{fs:15,c:G,fw:800});
 return SV(h,446)}

// 9:7 – two gittin with witnesses between them
function joinSVG(li){let h=TTL(R("Witnesses between two gittin","העדים באמצע","די עדים צווישן צוויי גיטין"),li);
 const P=[[R("top to top","ראש לראש","אנהייב צו אנהייב"),[0,0],R("both invalid","שניהם פסולין","ביידע פסול"),RD],[R("end to end","סוף לסוף","סוף צו סוף"),[1,1],R("the one read with them","את שנקרין עמו","דער וואס מ׳ליינט מיט זיי"),G],[R("top to end","ראש לסוף","אנהייב צו סוף"),[0,1],R("the one ending at them","את שנקרין בסופו","דער וואס ענדיגט זיך ביי זיי"),G]];
 P.forEach((p,i)=>{const x=X(18+i*166,li,152);h+=BOX(x,56,152,250,p[3],.05);
  h+=T(x+76,82,L(p[0],li),{fs:16,c:p[3],fw:800});
  const doc=(y,endAtW)=>{h+=`<rect x="${x+26}" y="${y}" width="100" height="70" rx="4" fill="#fffbe9" stroke="${GD}" stroke-width="2"/>`;
   for(let k=0;k<4;k++)h+=LN(x+36,y+14+k*13,x+116,y+14+k*13,GD,1.5);
  };
  doc(96,p[1][0]);doc(210,!p[1][1]);
  h+=`<rect x="${x+30}" y="172" width="92" height="32" rx="6" fill="${BL}" fill-opacity=".12" stroke="${BL}" stroke-width="1.5"/>`+T(x+76,194,L(R("witnesses","עדים","עדים"),li),{fs:14,c:BL});
  h+=T(x+132,p[1][0]?162:108,p[1][0]?"▼":"▲",{fs:12,c:GR})+T(x+132,p[1][1]?226:276,p[1][1]?"▲":"▼",{fs:12,c:GR});
  h+=T(x+76,330,L(p[2],li),{fs:fs(L(p[2],li),14,18),c:p[3],fw:800})});
 h+=T(260,358,L(R("▲▼ = the end of each get's text","▲▼ = סוף כתב הגט","▲▼ = דער סוף פונעם גט׳ס טעקסט"),li),{fs:13,c:GR});
 return SV(h,372)}


// 1:1 – a get from overseas: the shliach says "written and signed before me"
function overseasSVG(li){let h=TTL(R("A get brought from overseas","המביא גט ממדינת הים","א גט פון מדינת הים"),li);
 const xa=X(30,li,150),xb=X(340,li,150);
 h+=BOX(xa,62,150,120,GR,.05)+T(xa+75,90,L(R("Overseas","מדינת הים","מדינת הים"),li),{fs:17,c:GR});
 h+=DOC(xa+75,135,1.4)+T(xa+75,172,L(R("get written","נכתב הגט","דער גט געשריבן"),li),{fs:14,c:GD});
 h+=BOX(xb,62,150,120,G,.07)+T(xb+75,90,L(R("Eretz Yisroel","ארץ ישראל","ארץ ישראל"),li),{fs:17,c:G});
 h+=T(xb+75,145,"🏠",{fs:34})+T(xb+75,174,L(R("to the wife","לאשה","צו דער ווייב"),li),{fs:14,c:G});
 h+=`<path d="M190 205 Q 260 175 330 205" fill="none" stroke="${SEA}" stroke-width="3" stroke-dasharray="6 5"/>`+(li?AR(200,203,186,210,SEA):AR(320,203,334,210,SEA))+T(260,150,"🚢",{fs:30});
 h+=T(260,232,L(R("the shliach brings it","השליח מביאו","דער שליח ברענגט אים"),li),{fs:15,c:SEA});
 h+=BOX(40,252,440,70,BL,.07)+T(260,282,L(R("He must say:","צריך שיאמר:","ער מוז זאגן:"),li),{fs:16,c:BL});
 h+=T(260,308,L(R("“It was written before me and signed before me”","״בפני נכתב ובפני נחתם״","״פאר מיר איז געשריבן און פאר מיר איז געחתמ׳ט״"),li),{fs:fs(L(R("“It was written before me and signed before me”","״בפני נכתב ובפני נחתם״","״פאר מיר איז געשריבן און פאר מיר איז געחתמ׳ט״"),li),16,46),c:BL,fw:800});
 h+=T(260,352,L(R("Within Eretz Yisroel – he need not say it","בארץ ישראל – אינו צריך לומר","אין ארץ ישראל – דארף ער נישט זאגן"),li),{fs:15,c:GR});
 return SV(h,372)}

// 2:3 – what to write with, and on what
function writeSVG(li){let h=TTL(R("With what, and on what?","במה כותבין ועל מה","מיט וואס, און אויף וואס?"),li);
 const xa=X(20,li,235),xb=X(265,li,235);
 h+=BOX(xa,58,235,120,G,.07)+OK(xa+30,88)+T(xa+125,88,L(R("Lasts – kosher","מתקיים – כשר","בלייבט – כשר"),li),{fs:16,c:G});
 h+=T(xa+118,140,"🖋️",{fs:34})+T(xa+118,168,L(R("ink, paint, dye…","דיו, סם, סקרא…","טינט, פארב…"),li),{fs:14,c:G});
 h+=BOX(xb,58,235,120,RD,.06)+NO(xb+30,88)+T(xb+125,88,L(R("Doesn't last – no","אינו מתקיים – לא","בלייבט נישט – ניין"),li),{fs:16,c:RD});
 h+=T(xb+118,140,"🧃",{fs:34})+T(xb+118,168,L(R("drinks, fruit juice","משקים, מי פירות","משקין, פרוכט-זאפט"),li),{fs:14,c:RD});
 h+=BOX(20,192,480,104,BL,.05)+T(260,218,L(R("On anything – even a cow's horn","על הכל – אפילו על קרן של פרה","אויף אלעס – אפילו אויף א קו׳ס הארן"),li),{fs:16,c:BL});
 const xc=X(110,li,0);h+=T(xc,268,"🐄",{fs:38});h+=AR(li?xc-35:xc+35,262,li?xc-95:xc+95,262,BL);
 h+=T(X(345,li,0),270,L(R("he gives her the whole cow","נותן לה את הפרה","ער גיט איר די גאנצע קו"),li),{fs:15,c:BL,a:"middle"});
 h+=BOX(20,308,480,58,GR,.05)+T(260,333,L(R("Rabbi Yosi HaGlili: not on something alive, nor on food","רבי יוסי הגלילי: לא על בעל חי ולא על האוכלין","רבי יוסי הגלילי: נישט אויף א לעבעדיגס, נישט אויף עסן"),li),{fs:14,c:GR});
 h+=T(260,355,L(R("Chachamim: on anything ✓","חכמים: על הכל ✓","חכמים: אויף אלעס ✓"),li),{fs:14,c:G});
 return SV(h,380)}

// 7:5 – "on condition that you give me…"
function condSVG(li){let h=TTL(R("“On condition that you give me…”","״על מנת שתתני לי…״","״אויף א תנאי אז דו גיסט מיר…״"),li);
 const row=(y,ic,lab,res,c)=>{let s=BOX(20,y,480,72,c,.06);const xi=X(56,li,0);s+=T(xi,y+48,ic,{fs:30});
  s+=T(X(100,li,0),y+30,L(lab,li),{fs:15,c:BL,a:li?"end":"start"});s+=T(X(100,li,0),y+56,L(res,li),{fs:14,c:c,a:li?"end":"start"});return s};
 h+=row(56,"🪙",R("“…200 zuz”","״…מאתים זוז״","״…צווייהונדערט זוז״"),R("She is divorced now – and must pay","מגורשת מיד – ותיתן","זי איז גלייך געגט – און מוז באצאלן"),G);
 h+=row(138,"⏳",R("“…within 30 days”","״…מכאן ועד שלשים יום״","״…ביז דרייסיג טעג״"),R("Paid in time – divorced; if not – not","נתנה בתוך הזמן – מגורשת; ואם לאו – לא","באצאלט אין צייט – געגט; אויב נישט – נישט"),BL);
 h+=row(220,"🧥",R("“…my cloak” – and the cloak got lost","״…איצטליתי״ – ואבדה","״…מיין מאנטל״ – און ער איז פארלוירן"),R("Is she divorced if she pays its value?","האם מגורשת בנותנת דמיה?","איז זי געגט ווען זי באצאלט דעם ווערט?"),GD);
 h+=BOX(20,302,480,62,GR,.05);
 h+=T(260,327,L(R("Tanna Kamma: he meant that very cloak – no get ✓","תנא קמא: דווקא איצטלית זו – אינו גט ✓","תנא קמא: ער האט געמיינט דעם מאנטל – נישט קיין גט ✓"),li),{fs:14,c:G});
 h+=T(260,352,L(R("Rabban Shimon ben Gamliel: she gives its value","רבן שמעון בן גמליאל: תתן לו את דמיה","רבן שמעון בן גמליאל: זי גיט דעם ווערט"),li),{fs:14,c:GR});
 return SV(h,378)}
const map={
 "1-2":[R("Border towns","עיירות הספר","גרעניץ-שטעט"),borderSVG],
 "2-2":[R("A date begins at night","תאריך מתחיל בלילה","א דאטום הייבט זיך אן ביי נאכט"),dateSVG],
 "1-1":[R("From overseas","ממדינת הים","פון מדינת הים"),overseasSVG],
 "2-3":[R("Ink and a cow's horn","דיו וקרן של פרה","טינט און א קו׳ס הארן"),writeSVG],
 "4-1":[R("Until it reaches her hand","עד שיגיע לידה","ביז עס קומט אן אין איר האנט"),cancelSVG],
 "5-1":[R("Best, middle, poorest","עידית, בינונית, זיבורית","בעסטע, מיטלמעסיג, ערגסטע"),landSVG],
 "6-1":[R("Whose shliach","שליח של מי","וועמענ׳ס שליח"),shliachSVG],
 "7-7":[R("Came back early","חזר בתוך הזמן","צוריקגעקומען פריער"),tripSVG],
 "7-5":[R("The cloak","האיצטלית","דער מאנטל"),condSVG],
 "8-1":[R("Where the get landed","היכן נפל הגט","וואו דער גט איז געפאלן"),throwSVG],
 "8-2":[R("Close to her, close to him","קרוב לה, קרוב לו","נאענט צו איר, נאענט צו אים"),nearSVG],
 "8-3":[R("The roof","הגג","דער דאך"),roofSVG],
 "9-6":[R("Hebrew and Greek signatures","חתימה עברית ויוונית","עבריי׳שע און יווני׳שע חתימות"),sideSVG],
 "9-7":[R("Witnesses in the middle","העדים באמצע","די עדים אין מיטן"),joinSVG]};
(window.PX.gittin||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach((Lg,li)=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
window.GITPIC=map;
})();

// added Dec 21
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
// 1:6 – take back the get / the shichrur
function backSVG(li){let h=TTL(R("“Give this get to my wife, this shichrur to my slave” – can he take them back?","חוזר בגט ובשחרור?","קען ער צוריקנעמען דעם גט / דעם שטר שחרור?"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,56,236,210,G,.05)+DOC(a+118,110,1.4,G)+T(a+118,160,L(R("the get","הגט","דער גט"),li),{fs:15,c:G,fw:900})+T(a+118,190,L(R("she loses her support – a loss","חוב לה – מפסדת מזונות","זי פארלירט איר שפייז – א חוב"),li),{fs:12,c:GR,fw:700})+T(a+118,232,L(R("can take it back ✓","חוזר ✓","קען צוריקנעמען ✓"),li),{fs:15,c:G,fw:900});
 h+=BOX(b,56,236,210,BL,.05)+DOC(b+118,110,1.4,BL)+T(b+118,160,L(R("the shichrur","השחרור","דער שטר שחרור"),li),{fs:15,c:BL,fw:900})+T(b+118,190,L(R("freedom is a benefit to him","זכות לו – זכין לאדם שלא בפניו","פרייהייט איז א זכות פאר אים"),li),{fs:12,c:GR,fw:700})+T(b+118,226,L(R("cannot take it back","אינו חוזר","קען נישט צוריקנעמען"),li),{fs:15,c:BL,fw:900})+T(b+118,250,L(R("(Chachamim ✓)","(חכמים ✓)","(חכמים ✓)"),li),{fs:13,c:BL,fw:800});
 h+=T(260,292,L(R("Rabbi Meir: he can take back both","רבי מאיר: חוזר בשניהם","רבי מאיר: ער קען צוריקנעמען ביידע"),li),{fs:13,c:GR,fw:700});
 return SV(h,306)}
// 5:2 – free property first
function freeSVG(li){let h=TTL(R("Collecting a debt – from which land?","מאיזה קרקע גובין?","פון וועלכע ערד מאנט מען?"),li);
 const F=(x,y,c,lab)=>`<rect x="${x-50}" y="${y-26}" width="100" height="52" rx="6" fill="${c}" fill-opacity=".2" stroke="${c}" stroke-width="2.5"/>`+T(x,y+6,lab,{fs:13,c,fw:800});
 h+=T(X(130,li),76,L(R("still his (free)","בני חורין","נאך זיינס (פריי)"),li),{fs:14,c:G,fw:900})+T(X(390,li),76,L(R("already sold","משועבדים","שוין פארקויפט"),li),{fs:14,c:RD,fw:900});
 h+=F(X(130,li),120,G,L(R("poor land","זיבורית","שלעכטע ערד"),li))+F(X(390,li),120,RD,L(R("good land","עידית","גוטע ערד"),li));
 h+=T(X(130,li),172,"① "+L(R("taken first ✓","גובה קודם ✓","ערשט ✓"),li),{fs:14,c:G,fw:900})+T(X(390,li),172,"② "+L(R("only if nothing free","רק אם אין בני חורין","נאר אויב נישטא פריי"),li),{fs:13,c:RD,fw:800});
 h+=BOX(18,194,484,54,GD,.07,10)+T(260,226,L(R("Free property first – even poor land – before sold property","בני חורין – אפילו זיבורית – קודם למשועבדים","פרייע ערד ערשט – אפילו שלעכטע – פאר פארקויפטע ערד"),li),{fs:fs(L(R("Free property first – even poor land – before sold property","בני חורין – אפילו זיבורית – קודם למשועבדים","פרייע ערד ערשט – אפילו שלעכטע – פאר פארקויפטע ערד"),li),13,62),c:"#5d4300",fw:800});
 h+=T(260,272,L(R("From orphans – only the poorest land","מנכסי יתומים – אין נפרעין אלא מן הזיבורית","פון יתומים – נאר פון די ערגסטע ערד"),li),{fs:13,c:BL,fw:800});
 return SV(h,286)}
ADD({"1-6":[R("Taking it back","חוזר","צוריקנעמען"),backSVG],"5-2":[R("Free property first","בני חורין תחילה","פרייע ערד ערשט"),freeSVG]},"gittin");
})();

// Dec 21 – swap small emoji icons inside drawings for drawn icons
(function(){
const MAS="gittin";
const S=(d)=>d;
const ICON=(ch,x,y,s)=>{const k=s/24;const g=b=>`<g transform="translate(${x},${y}) scale(${k.toFixed(3)})">${b}</g>`;
 const P="#8d6e63",HOUSE=`<path d="M-10 10 v-10 l10 -9 l10 9 v10Z" fill="#ffe0b2" stroke="${P}" stroke-width="2"/><rect x="-3" y="3" width="6" height="7" fill="${P}"/>`;
 const PERSON=(c)=>`<circle cy="-6" r="4.5" fill="#ffe0b2" stroke="${P}" stroke-width="1.5"/><rect x="-6" y="0" width="12" height="11" rx="3" fill="${c||"#90a4ae"}"/>`;
 const FACE=(m)=>`<circle r="10" fill="#ffe082" stroke="#f9a825" stroke-width="1.5"/><circle cx="-3.5" cy="-2" r="1.4" fill="#5d4037"/><circle cx="3.5" cy="-2" r="1.4" fill="#5d4037"/><path d="${m}" fill="none" stroke="#5d4037" stroke-width="1.6"/>`;
 const ANIMAL=(c)=>`<ellipse cy="1" rx="10" ry="5.5" fill="${c}" stroke="#5d4037" stroke-width="1.2"/><circle cx="10" cy="-4" r="3.5" fill="${c}" stroke="#5d4037" stroke-width="1.2"/><path d="M-6 6 v5 M6 6 v5" stroke="#5d4037" stroke-width="2"/>`;
 const M={
 "🏠":HOUSE,"🏡":HOUSE,"🏘":`<g transform="translate(-6,2) scale(.7)">${HOUSE}</g><g transform="translate(6,-1) scale(.8)">${HOUSE}</g>`,
 "🌾":`<path d="M0 11 V-8 M0 -2 l-5 -5 M0 -2 l5 -5 M0 4 l-5 -5 M0 4 l5 -5" stroke="#c49a3a" stroke-width="2" fill="none"/>`,
 "🫒":`<ellipse cx="-3" cy="2" rx="4" ry="5.5" fill="#7cb342" stroke="#33691e"/><ellipse cx="4" cy="0" rx="4" ry="5.5" fill="#558b2f" stroke="#33691e"/><path d="M0 -6 q3 -4 8 -4" stroke="#33691e" fill="none"/>`,
 "🍇":[[-4,-4],[4,-4],[0,0],[-4,4],[4,4],[0,8]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3.6" fill="#7e57c2" stroke="#4527a0"/>`).join("")+`<path d="M0 -8 v-3" stroke="#5d4037" stroke-width="2"/>`,
 "🫘":`<ellipse cx="-4" cy="0" rx="4" ry="6" fill="#a1887f" stroke="#5d4037"/><ellipse cx="4" cy="1" rx="4" ry="6" fill="#bcaaa4" stroke="#5d4037"/>`,
 "🌳":`<rect x="-2" y="2" width="4" height="9" fill="#6d4c41"/><circle cy="-3" r="8" fill="#81c784" stroke="#2e7d32"/>`,
 "🍞":`<path d="M-11 6 q0 -13 11 -13 q11 0 11 13Z" fill="#d7a86e" stroke="${P}" stroke-width="1.5"/>`,
 "🧺":`<path d="M-11 -2 h22 l-3 12 h-16Z" fill="#d7a86e" stroke="${P}" stroke-width="1.5"/><path d="M-7 -2 q7 -12 14 0" fill="none" stroke="${P}" stroke-width="2"/>`,
 "🧶":`<circle r="9" fill="#ef9a9a" stroke="#c62828" stroke-width="1.2"/><path d="M-7 -4 q7 6 14 0 M-8 2 q8 6 16 0" fill="none" stroke="#c62828"/>`,
 "🩹":`<rect x="-11" y="-4" width="22" height="8" rx="4" fill="#ffccbc" stroke="#bf8f7a" transform="rotate(-30)"/>`,
 "🪙":`<circle r="9" fill="#ffd54f" stroke="#f57f17" stroke-width="1.5"/><circle r="5" fill="none" stroke="#f57f17"/>`,
 "💰":`<path d="M-9 10 q-3 -12 5 -15 h8 q8 3 5 15Z" fill="#c8a165" stroke="${P}" stroke-width="1.5"/><path d="M-4 -6 l4 -4 l4 4" fill="none" stroke="${P}" stroke-width="1.5"/>`,
 "💍":`<circle cy="3" r="7" fill="none" stroke="#f9a825" stroke-width="2.5"/><path d="M-3 -7 l3 -4 l3 4 l-3 3Z" fill="#81d4fa" stroke="#0277bd"/>`,
 "💎":`<path d="M-9 -3 l4 -5 h10 l4 5 l-9 12Z" fill="#81d4fa" stroke="#0277bd" stroke-width="1.3"/>`,
 "📜":`<rect x="-8" y="-10" width="16" height="20" rx="2" fill="#fff8e1" stroke="${P}" stroke-width="1.5"/><path d="M-4 -4 h8 M-4 0 h8 M-4 4 h6" stroke="${P}"/>`,
 "📄":`<rect x="-7" y="-10" width="14" height="20" fill="#fff" stroke="#90a4ae" stroke-width="1.5"/><path d="M-4 -4 h8 M-4 0 h8 M-4 4 h6" stroke="#90a4ae"/>`,
 "🧑":PERSON(),"👨":PERSON("#78909c"),"👧":`<g transform="scale(.8)">${PERSON("#f48fb1")}</g>`,"🚶":PERSON("#90a4ae"),"🏃":PERSON("#90a4ae"),
 "🤲":`<path d="M-10 0 q0 8 10 8 q10 0 10 -8Z" fill="#ffe0b2" stroke="${P}" stroke-width="1.5"/>`,
 "✋":`<path d="M-6 10 v-12 m3 12 v-16 m3 16 v-17 m3 17 v-15 m3 15 v-8" stroke="#ffcc80" stroke-width="3.5" stroke-linecap="round"/>`,
 "🗣":`<circle cx="-4" cy="-2" r="6" fill="#ffe0b2" stroke="${P}"/><path d="M4 -4 l6 -3 M4 -1 h7 M4 2 l6 3" stroke="#607d8b" stroke-width="1.5"/>`,
 "💬":`<path d="M-10 -8 h20 v12 h-12 l-5 5 v-5 h-3Z" fill="#fff" stroke="#607d8b" stroke-width="1.5"/>`,
 "💭":`<ellipse cy="-2" rx="10" ry="7" fill="#fff" stroke="#607d8b" stroke-width="1.5"/><circle cx="-6" cy="9" r="2" fill="#fff" stroke="#607d8b"/>`,
 "😳":FACE("M-3 5 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0"),"😣":FACE("M-4 6 q4 -4 8 0"),
 "👃":`<path d="M0 -9 q-2 10 -6 12 q3 4 8 1" fill="none" stroke="#bf8f7a" stroke-width="2"/>`,
 "🐂":ANIMAL("#a1887f"),"🐄":ANIMAL("#eceff1"),"🐑":ANIMAL("#f5f5f5"),"🐕":ANIMAL("#d7a86e"),
 "🐍":`<path d="M-11 6 q5 -10 10 0 t10 -6" fill="none" stroke="#689f38" stroke-width="3.5" stroke-linecap="round"/>`,
 "⛵":`<path d="M-11 5 h22 l-4 6 h-14Z" fill="#a1887f" stroke="${P}"/><path d="M0 4 v-15 l9 13Z" fill="#fff" stroke="#607d8b"/>`,"🚢":`<path d="M-12 3 h24 l-4 8 h-16Z" fill="#78909c" stroke="#37474f"/><rect x="-6" y="-5" width="12" height="8" fill="#eceff1" stroke="#37474f"/>`,
 "💧":`<path d="M0 -10 q-8 10 -6 14 q6 8 12 0 q2 -4 -6 -14Z" fill="#64b5f6" stroke="#1565c0"/>`,"🌊":`<path d="M-11 2 q3 -5 6 0 t6 0 t6 0 t5 0 M-11 8 q3 -5 6 0 t6 0 t6 0 t5 0" fill="none" stroke="#1e88e5" stroke-width="2"/>`,
 "🔥":`<path d="M0 -11 q8 8 6 15 q-2 6 -6 6 q-4 0 -6 -6 q-2 -6 6 -15Z" fill="#ff7043" stroke="#e64a19"/>`,
 "🔒":`<rect x="-7" y="-2" width="14" height="11" rx="2" fill="#ffca28" stroke="#f57f17"/><path d="M-4 -2 v-4 a4 4 0 0 1 8 0 v4" fill="none" stroke="#f57f17" stroke-width="2"/>`,
 "🔓":`<rect x="-7" y="-2" width="14" height="11" rx="2" fill="#ffca28" stroke="#f57f17"/><path d="M-4 -2 v-4 a4 4 0 0 1 8 0" fill="none" stroke="#f57f17" stroke-width="2"/>`,
 "🌙":`<circle r="9" fill="#fff59d"/><circle cx="-4" cy="-2" r="8" fill="#fff"/>`,
 "⚖":`<path d="M0 -10 v18 M-9 -6 h18 M-9 -6 l-4 8 h8Z M9 -6 l-4 8 h8Z M-5 9 h10" stroke="${P}" stroke-width="1.5" fill="#ffe0b2"/>`,
 "⛰":`<path d="M-12 9 l8 -14 l4 6 l4 -8 l8 16Z" fill="#a5d6a7" stroke="#2e7d32"/>`,
 "⚱":`<path d="M-5 -10 h10 l-2 4 q8 4 4 14 h-14 q-4 -10 4 -14Z" fill="#bcaaa4" stroke="${P}"/>`,
 "⚰":`<rect x="-9" y="-6" width="18" height="12" rx="2" fill="#bcaaa4" stroke="${P}"/>`,
 "👑":`<path d="M-10 6 v-10 l5 5 l5 -8 l5 8 l5 -5 v10Z" fill="#ffd54f" stroke="#f57f17"/>`,
 "🪑":`<path d="M-6 -10 v20 M-6 2 h12 v8 M-6 2 h12" stroke="${P}" stroke-width="2.5" fill="none"/>`,
 "🛏":`<rect x="-12" y="0" width="24" height="6" fill="#bbdefb" stroke="#1565c0"/><rect x="-12" y="-4" width="7" height="4" fill="#fff" stroke="#1565c0"/><path d="M-12 6 v4 M12 6 v4" stroke="#1565c0" stroke-width="2"/>`,
 "🛣":`<path d="M-4 -10 l-6 20 h20 l-6 -20Z" fill="#b0bec5"/><path d="M0 -8 v4 M0 0 v4 M0 7 v3" stroke="#fff" stroke-width="2"/>`,
 "🪣":`<path d="M-8 -4 h16 l-3 14 h-10Z" fill="#90a4ae" stroke="#455a64"/><path d="M-8 -4 q8 -10 16 0" fill="none" stroke="#455a64"/>`,
 "⛏":`<path d="M-9 -6 q9 -6 18 0" fill="none" stroke="#78909c" stroke-width="3"/><path d="M0 -8 v18" stroke="${P}" stroke-width="3"/>`,
 "🪵":`<rect x="-11" y="-5" width="22" height="10" rx="5" fill="#a1887f" stroke="#5d4037"/><ellipse cx="9" cy="0" rx="3" ry="5" fill="#d7ccc8" stroke="#5d4037"/>`,
 "🖋":`<path d="M-8 9 l14 -16 l3 3 l-14 16Z" fill="#37474f"/>`,
 "🧃":`<rect x="-6" y="-9" width="12" height="18" rx="2" fill="#ffcc80" stroke="#ef6c00"/>`,
 "🧥":`<path d="M-10 -8 l6 -2 l4 4 l4 -4 l6 2 l2 18 h-24Z" fill="#7986cb" stroke="#303f9f"/>`,
 "📉":`<path d="M-10 -8 v18 h20" fill="none" stroke="#607d8b" stroke-width="1.5"/><path d="M-8 -5 l6 6 l4 -3 l7 8" fill="none" stroke="#c62828" stroke-width="2"/>`,
 "⚠":`<path d="M0 -10 l11 19 h-22Z" fill="#ffca28" stroke="#f57f17" stroke-width="1.5"/><path d="M0 -4 v7" stroke="#5d4037" stroke-width="2.2"/><circle cy="6" r="1.3" fill="#5d4037"/>`,
 "⏳":`<path d="M-7 -10 H7 M-7 10 H7" stroke="#8d6e63" stroke-width="2.5"/><path d="M-5.5 -9 Q-5.5 -3 0 0 Q-5.5 3 -5.5 9 H5.5 Q5.5 3 0 0 Q5.5 -3 5.5 -9Z" fill="#fff8e1" stroke="#8d6e63" stroke-width="1.6"/><path d="M-4 9 Q0 3 4 9Z M-3 -5 H3 L0 -1Z" fill="#ffb300"/>`,
 "⚪":`<path d="M-9 8 Q-6 -8 0 -8 Q6 -8 9 8Z" fill="#fffdf5" stroke="#bcaaa4" stroke-width="1.8"/>`,
 "💔":`<path d="M0 9 l-9 -9 a5 5 0 0 1 9 -6 a5 5 0 0 1 9 6Z" fill="#ef5350"/><path d="M0 -6 l-2 5 l3 3 l-2 6" stroke="#fff" stroke-width="1.5" fill="none"/>`,
 };
 const b=M[ch];return b?g(b):null};
const EMO=/(\p{Extended_Pictographic}\uFE0F?)/gu;
const KEEP=new Set(["🏛","🏺","✕","☾","☀","✓","✗","↔","→","←"]);
const fix=svg=>svg.replace(/<text([^>]*)>([^<]*)<\/text>/g,(m,at,inner)=>{
 const list=(inner.match(EMO)||[]).map(c=>c.replace("\uFE0F","")).filter(c=>!KEEP.has(c));if(!list.length)return m;
 const gx=n=>{const r=new RegExp(n+'="([^"]*)"').exec(at);return r?r[1]:null};
 const x=parseFloat(gx("x")),y=parseFloat(gx("y")),fsz=parseFloat(gx("font-size")||18),an=gx("text-anchor")||"start";
 const icons=list.map(c=>ICON(c,0,0,fsz*1.15));if(icons.some(v=>!v))return m;
 let rest=inner.replace(EMO,c=>KEEP.has(c.replace("\uFE0F",""))?c:"").replace(/\s+/g," ").trim();
 const isRTL=/[\u0590-\u05FF]/.test(rest);const iw=fsz*1.25,n=icons.length,restW=rest?rest.replace(/[\u2066-\u2069]/g,"").length*fsz*.52:0,gap=rest?fsz*.35:0,tot=n*iw+gap+restW;
 let left=an==="middle"?x-tot/2:an==="end"?x-tot:x;const cy=y-fsz*.35;let out="";
 const iconsX=isRTL?left+restW+gap:left, textX=isRTL?left:left+n*iw+gap;
 icons.forEach((v,i)=>{const cx=iconsX+iw*(i+.5);out+=`<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">${v}</g>`});
 if(rest){const at2=at.replace(/ x="[^"]*"/,` x="${(textX+(isRTL?restW:0)).toFixed(1)}"`).replace(/text-anchor="[^"]*"/,`text-anchor="${isRTL?"end":"start"}"`);out+=`<text${/text-anchor=/.test(at2)?at2:at2+' text-anchor="'+(isRTL?"end":"start")+'"'}>${rest}</text>`}
 return out});
(window.PX[MAS]||[]).forEach(x=>["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;s.forEach(v=>{if(v&&v.fig&&typeof v.fig.svg==="function"&&!v.fig.svg.__ic){const f=v.fig.svg;const w=li=>fix(String(f(li)));w.__ic=1;v.fig.svg=w}})}));
})();
