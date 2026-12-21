// Bava Kamma – pictures (Bartenura-based, our own drawings and wording). One picture per mishna slot, added as the last flow step.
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

// 1:1 – four avos
function avosSVG(li){let h=TTL(R("The four main kinds of damage","ארבעה אבות נזיקין","די פיר אבות נזיקין"),li);
 const a=[[R("Ox – the foot","שור – רגל","אקס – פוס"),R("breaks as it walks","שובר בהליכתו","צוברעכט ביים גיין"),HOOF],[R("Pit","בור","גרוב"),R("one falls into it","נופלים לתוכו","מ׳פאלט אריין"),PIT],[R("Mav'eh – the tooth","מבעה – שן","מבעה – צאן"),R("eats in another's field","אוכל בשדה אחר","עסט אין א צווייטנס פעלד"),LEAF],[R("Fire","הבער","פייער"),R("spreads and burns","יוצא ושורף","גייט ווייטער און ברענט"),FIRE]];
 a.forEach((s,i)=>{const x=X(18+(i%2)*246,li,238),y=58+Math.floor(i/2)*132;h+=BOX(x,y,238,118,i%2?GD:BL,.08);
  h+=s[2](x+48,y+62)+T(x+150,y+46,L(s[0],li),{fs:fs(L(s[0],li),17,17),c:i%2?"#5d4300":BL,fw:800})+T(x+150,y+78,L(s[1],li),{fs:fs(L(s[1],li),14,22),c:GR})});
 h+=BOX(18,330,484,46,G,.08,10)+T(260,359,L(R("All: they tend to damage, and guarding them is on you","הצד השוה: דרכן להזיק ושמירתן עליך","אלע: זיי שעדיגן, און דו מוזט זיי היטן"),li),{fs:15,c:G,fw:800});
 return SV(h,392)}

// 1:4 – tam and mu'ad
function tamSVG(li){let h=TTL(R("Tam or mu'ad – an ox worth 100 did 400 damage","תם או מועד – שור שוה 100 הזיק 400","תם אדער מועד – אן אקס ווערט 100 האט געשעדיגט 400"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,62,236,240,GD,.08)+T(a+118,92,L(R("Tam","תם","תם"),li),{fs:20,c:"#5d4300",fw:800});
 h+=T(a+118,124,L(R("half damage = 200","חצי נזק = 200","האלבער שאדן = 200"),li),{fs:15,c:GR});
 h+=T(a+118,152,L(R("but only from the ox itself","אבל רק מגופו","אבער נאר פונעם אקס אליין"),li),{fs:15,c:GR});
 h+=`<rect x="${a+68}" y="176" width="100" height="56" rx="10" fill="#fff8e1" stroke="${GD}" stroke-width="2"/>`+T(a+118,212,"🐂 100",{fs:20,c:"#5d4300",fw:800});
 h+=T(a+118,272,L(R("pays 100","משלם 100","באצאלט 100"),li),{fs:18,c:RD,fw:800});
 h+=BOX(b,62,236,240,G,.08)+T(b+118,92,L(R("Mu'ad","מועד","מועד"),li),{fs:20,c:G,fw:800});
 h+=T(b+118,124,L(R("full damage = 400","נזק שלם = 400","גאנצער שאדן = 400"),li),{fs:15,c:GR});
 h+=T(b+118,152,L(R("from his best property","מן העלייה","פון זיין בעסטן פארמעגן"),li),{fs:15,c:GR});
 h+=`<rect x="${b+40}" y="176" width="156" height="56" rx="10" fill="#e8f5e9" stroke="${G}" stroke-width="2"/>`+T(b+118,212,"🐂 + 🏠",{fs:20,c:G,fw:800});
 h+=T(b+118,272,L(R("pays 400","משלם 400","באצאלט 400"),li),{fs:18,c:G,fw:800});
 return SV(h,318)}

// 2:2 – where it ate
function squareSVG(li){let h=TTL(R("The animal ate in the market – what does he pay?","אכלה ברחבה – מה משלם?","די בהמה האט געגעסן אין מארק – וואס באצאלט ער?"),li);
 h+=`<rect x="30" y="60" width="460" height="200" rx="12" fill="#eceff1" stroke="#90a4ae" stroke-width="2"/>`;
 h+=`<rect x="30" y="60" width="460" height="34" fill="#ffe0b2" stroke="#ef6c00" stroke-width="2"/>`+`<rect x="30" y="226" width="460" height="34" fill="#ffe0b2" stroke="#ef6c00" stroke-width="2"/>`;
 h+=T(260,83,L(R("sides of the square – pays the damage","צידי הרחבה – מה שהזיקה","זייטן פונעם פלאץ – באצאלט דעם שאדן"),li),{fs:14,c:"#e65100",fw:800});
 h+=T(260,249,L(R("sides of the square – pays the damage","צידי הרחבה – מה שהזיקה","זייטן פונעם פלאץ – באצאלט דעם שאדן"),li),{fs:14,c:"#e65100",fw:800});
 h+=T(260,150,L(R("middle of the square","מתוך הרחבה","מיטן פלאץ"),li),{fs:17,c:BL,fw:800})+T(260,176,L(R("pays only its benefit","משלם מה שנהנית","באצאלט נאר די הנאה"),li),{fs:15,c:BL});
 const s=X(60,li,190),d=X(270,li,190);
 h+=BOX(s,282,190,72,BL,.08,10)+T(s+95,310,L(R("shop doorway","פתח החנות","טיר פון געשעפט"),li),{fs:15,c:BL,fw:800})+T(s+95,334,L(R("its benefit","מה שנהנית","די הנאה"),li),{fs:14,c:BL});
 h+=BOX(d,282,190,72,RD,.08,10)+T(d+95,310,L(R("inside the shop","תוך החנות","אינעווייניג אין געשעפט"),li),{fs:15,c:RD,fw:800})+T(d+95,334,L(R("the damage","מה שהזיקה","דעם שאדן"),li),{fs:14,c:RD});
 return SV(h,370)}

// 3:5 – barrel and beam
function beamSVG(li){let h=TTL(R("The barrel broke on the beam – who pays?","נשברה חבית בקורה – מי משלם?","די פאס איז צובראכן אויפן באלקן – ווער באצאלט?"),li);
 const BEAM=(x,y)=>`<rect x="${x-46}" y="${y-7}" width="92" height="14" rx="3" fill="#8d6e63" stroke="#5d4037" stroke-width="1.5"/>`;
 const BAR=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="17" ry="21" fill="#ffcc80" stroke="#ef6c00" stroke-width="2"/><line x1="${x-16}" y1="${y-7}" x2="${x+16}" y2="${y-7}" stroke="#ef6c00" stroke-width="1.5"/><line x1="${x-16}" y1="${y+7}" x2="${x+16}" y2="${y+7}" stroke="#ef6c00" stroke-width="1.5"/>`;
 const row=(y,beamFirst,head,res,c,n1,n2)=>{h+=BOX(18,y,484,172,c,.06);
  h+=T(260,y+26,L(head,li),{fs:17,c,fw:800});
  const front=X(150,li),back=X(330,li);
  h+=AR(X(236,li),y+44,X(90,li),y+44,GR)+T(X(248,li),y+49,L(R("walking","הולכים","מ׳גייט"),li),{fs:14,c:GR,a:li?"end":"start"});
  h+=(beamFirst?BEAM(front,y+76)+BAR(back,y+76):BAR(front,y+76)+BEAM(back,y+76));
  h+=T(front,y+108,L(R("in front","ראשון","פארנט"),li),{fs:13,c:GR})+T(back,y+108,L(R("behind","אחרון","הינטן"),li),{fs:13,c:GR});
  h+=`<rect x="${X(390,li,96)}" y="${y+56}" width="96" height="40" rx="10" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2"/>`+T(X(438,li),y+83,L(res,li),{fs:19,c,fw:900});
  h+=T(260,y+134,L(n1,li),{fs:14,c:"#37474f"})+T(260,y+158,L(n2,li),{fs:14,c:"#37474f"})};
 row(52,true,R("The beam in front","בעל הקורה ראשון","דער באלקן פארנט"),R("exempt","פטור","פטור"),G,R("but if the beam man stopped – liable","ואם עמד בעל הקורה – חייב","אבער אויב ער איז געבליבן שטיין – חייב"),R("if he told him 'stop!' – exempt","אמר לבעל החבית עמוד – פטור","האט ער אים געזאגט ״שטעל זיך אפ״ – פטור"));
 row(238,false,R("The barrel in front","בעל החבית ראשון","די פאס פארנט"),R("liable","חייב","חייב"),RD,R("but if the barrel man stopped – exempt","ואם עמד בעל החבית – פטור","אבער אויב דער מיט דער פאס איז געבליבן שטיין – פטור"),R("if he told the beam man 'stop!' – liable","אמר לבעל הקורה עמוד – חייב","האט ער געזאגט צום באלקן-טרעגער ״שטעל זיך אפ״ – חייב"));
 h+=T(260,436,L(R("Who pays? – the beam man","מי משלם? – בעל הקורה","ווער באצאלט? – דער מיט דעם באלקן"),li),{fs:14,c:GR});
 return SV(h,450)}

// 3:8 – paying on the difference
function diffSVG(li){let h=TTL(R("Two tam oxen gored each other","שני תמים שחבלו זה בזה","צוויי תם-אקסן האבן געשטויסן איינער דעם אנדערן"),li);
 const bx=X(60,li,0),w=li?-1:1;
 const bar=(y,v,c,lab)=>{h+=`<rect x="${li?520-60-v*3.6:60}" y="${y}" width="${v*3.6}" height="34" rx="6" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="2"/>`+T(li?520-70-v*3.6:70+v*3.6,y+23,L(lab,li),{fs:15,c,fw:800,a:li?"end":"start"})};
 bar(70,100,RD,R("A did 100","א הזיק 100","א האט געשעדיגט 100"));
 bar(120,40,BL,R("B did 40","ב הזיק 40","ב האט געשעדיגט 40"));
 h+=BOX(60,180,400,46,GD,.08,10)+T(260,209,L(R("difference = 60 → tam pays half = 30","המותר 60 – חצי נזק = 30","דער אונטערשייד = 60 – תם באצאלט האלב = 30"),li),{fs:16,c:"#5d4300",fw:800});
 h+=T(260,252,L(R("The owner of A pays the owner of B 30","בעל א משלם לבעל ב 30","דער בעל הבית פון א באצאלט 30 צום בעל הבית פון ב"),li),{fs:15,c:G,fw:800});
 return SV(h,268)}

// 5:5 – pit depth
function depthSVG(li){let h=TTL(R("How deep is a pit that kills?","בור שיש בו כדי להמית","ווי טיף איז א גרוב וואס קען הרג׳ענען?"),li);
 const pit=(x,d,n,res,c)=>{h+=BOX(x,56,220,290,c,.06);const cx=x+110;
  h+=`<rect x="${cx-80}" y="96" width="160" height="12" fill="#a1887f"/><rect x="${cx-35}" y="96" width="70" height="${d}" fill="#4e342e" stroke="#3e2723" stroke-width="2"/>`;
  h+=LN(cx+50,96,cx+50,96+d,BL,2)+LN(cx+44,96,cx+56,96,BL,2)+LN(cx+44,96+d,cx+56,96+d,BL,2);
  h+=T(cx+62,102+d/2,n,{fs:20,c:BL,fw:900,a:"start"});
  h+=T(cx,82,L(R(n+" tefachim",n+" טפחים",n+" טפחים"),li),{fs:17,c:BL,fw:800});
  res.forEach((r,i)=>h+=T(cx,270+i*28,L(r[0],li),{fs:16,c:r[1],fw:800}))};
 pit(X(30,li,220),150,"10",[[R("an animal died – liable","מת – חייב","א בהמה געשטארבן – חייב"),RD]],RD);
 pit(X(270,li,220),110,"9",[[R("an animal died – exempt","מת – פטור","א בהמה געשטארבן – פטור"),G],[R("got hurt – liable","הוזק – חייב","געשעדיגט – חייב"),RD]],G);
 return SV(h,360)}

// 6:4 – fire crossing
function crossSVG(li){let h=TTL(R("The fire crossed – exempt","עברה הדליקה – פטור","דאס פייער איז אריבער – פטור"),li);
 const it=[[R("a fence 4 amos high","גדר ד׳ אמות","א פלויט 4 אמות הויך"),`<rect x="-8" y="-30" width="16" height="60" fill="#8d6e63"/>`],[R("a public road (16 amos)","דרך הרבים (ט״ז אמות)","א עפנטלעכער וועג (16 אמות)"),`<rect x="-30" y="-14" width="60" height="28" fill="#cfd8dc" stroke="#90a4ae" stroke-width="2"/><line x1="-26" y1="0" x2="26" y2="0" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>`],[R("a river","נהר","א טייך"),`<path d="M-30 -10 Q-15 -20 0 -10 T30 -10 M-30 6 Q-15 -4 0 6 T30 6" stroke="${SEA}" stroke-width="5" fill="none"/>`]];
 it.forEach((s,i)=>{const y=86+i*78,fx=X(70,li),ox=X(260,li),gx=X(440,li);
  h+=FIRE(fx,y,1.1)+`<g transform="translate(${ox},${y})">${s[1]}</g>`+T(ox,y+44,L(s[0],li),{fs:14,c:GR})+LEAF(gx,y)+NO(li?gx+40:gx-40,y+8)});
 h+=BOX(40,318,440,44,G,.08,10)+T(260,346,L(R("Otherwise – all according to the size of the fire","ושאר – הכל לפי הדליקה","אנדערש – אלעס לויט ווי גרויס דאס פייער איז"),li),{fs:15,c:G,fw:800});
 return SV(h,376)}

// 7:1 – double, four and five
function payTheftSVG(li){let h=TTL(R("What does a thief pay?","מה משלם הגנב?","וואס באצאלט א גנב?"),li);
 const rows=[[R("any stolen thing","כל גניבה","יעדע גע׳גנב׳עטע זאך"),null,2,BL],[R("a sheep","שה","א שעפס"),R("slaughtered or sold","טבח או מכר","געשאכטן אדער פארקויפט"),4,GD],[R("an ox","שור","אן אקס"),R("slaughtered or sold","טבח או מכר","געשאכטן אדער פארקויפט"),5,RD]];
 rows.forEach((r,i)=>{const y=64+i*84;h+=BOX(18,y,484,70,r[3],.08);
  if(r[1]){h+=T(X(132,li),y+32,L(r[0],li),{fs:18,c:r[3],fw:800})+T(X(132,li),y+56,L(r[1],li),{fs:14,c:r[3]})}
  else h+=T(X(132,li),y+42,L(r[0],li),{fs:fs(L(r[0],li),16,22),c:r[3],fw:800});
  for(let k=0;k<r[2];k++){const cx=X(282+k*34,li);h+=`<circle cx="${cx}" cy="${y+35}" r="15" fill="#ffd54f" stroke="#c49000" stroke-width="2"/>`}
  h+=T(X(492,li),y+42,"×"+r[2],{fs:18,c:r[3],fw:900,a:li?"start":"end"})});
 return SV(h,330)}

// 8:1 – five payments
function fiveSVG(li){let h=TTL(R("One who wounds his friend pays five","החובל בחבירו – חמשה דברים","ווער עס שעדיגט א חבר באצאלט פינף"),li);
 const a=[[R("damage","נזק","שאדן"),"💔"],[R("pain","צער","צער"),"😣"],[R("healing","ריפוי","היילונג"),"🩹"],[R("lost work","שבת","ארבעטס-צייט"),"⏳"],[R("shame","בושת","בושה"),"😳"]];
 a.forEach((s,i)=>{const x=X(14+i*100,li,92);h+=BOX(x,70,92,120,BL,.08,12)+T(x+46,124,s[1],{fs:30})+T(x+46,168,L(s[0],li),{fs:fs(L(s[0],li),15,9),c:BL,fw:800})});
 h+=T(260,226,L(R("An ox pays only damage","שור – נזק בלבד","אן אקס באצאלט נאר שאדן"),li),{fs:16,c:RD,fw:800});
 return SV(h,244)}


// 3:1 – a jug left in the street
function jugSVG(li){let h=TTL(R("A jug left in the street","המניח את הכד ברשות הרבים","א קרוג איבערגעלאזט אין גאס"),li);
 h+=`<rect x="20" y="52" width="480" height="96" rx="12" fill="#9e9e9e" fill-opacity=".12" stroke="#9e9e9e" stroke-width="2"/>`+T(X(40,li,0),74,L(R("public street","רשות הרבים","גאס"),li),{fs:13,c:GR,a:li?"end":"start"});
 h+=T(X(150,li,0),126,"🏺",{fs:34})+T(X(220,li,0),126,"🚶",{fs:34});
 h+=T(X(370,li,0),108,L(R("someone tripped on it","נתקל בה","איינער האט זיך אנגעשטויסן"),li),{fs:14,c:BL});
 const row=(y,a,b,c)=>BOX(20,y,480,52,c,.06)+T(X(40,li,0),y+32,L(a,li),{fs:14,c:BL,a:li?"end":"start"})+T(X(480,li,0),y+32,L(b,li),{fs:14,c:c,a:li?"start":"end"});
 h+=row(160,R("the jug broke","נשברה הכד","דער קרוג איז צובראכן"),R("he is exempt ✓","פטור ✓","ער איז פטור ✓"),G);
 h+=row(222,R("he was hurt by the jug","הוזק בה","ער האט זיך געשעדיגט"),R("the jug's owner pays","בעל החבית חייב","דער בעל-הקרוג צאלט"),RD);
 h+=BOX(20,286,480,88,GD,.06)+T(260,310,L(R("He slipped on the water or the pieces – is the owner liable?","הוחלק במים או לקה בחרסית – חייב?","ער איז אויסגעגליטשט אויף די וואסער אדער שערבלעך – איז דער בעל חייב?"),li),{fs:fs(L(R("He slipped on the water or the pieces – is the owner liable?","הוחלק במים או לקה בחרסית – חייב?","ער איז אויסגעגליטשט אויף די וואסער אדער שערבלעך – איז דער בעל חייב?"),li),14,58),c:GD});
 h+=T(260,336,L(R("Tanna Kamma: liable","תנא קמא: חייב","תנא קמא: חייב"),li),{fs:14,c:GR});
 h+=T(260,360,L(R("Rabbi Yehuda: only if he meant to keep them ✓","רבי יהודה: במתכוון – חייב, שלא במתכוון – פטור ✓","רבי יהודה: נאר אויב ער האט זיי געוואלט האלטן ✓"),li),{fs:14,c:G});
 return SV(h,388)}

// 6:1 – sheep in a pen that got out
function penSVG(li){let h=TTL(R("Sheep got out of the pen","הכניס צאן לדיר","שאף זענען ארויס פון שטאל"),li);
 const rows=[[R("locked properly","נעל כראוי","גוט פארשלאסן"),"🔒",R("exempt","פטור","פטור"),G],
  [R("not locked properly","לא נעל כראוי","נישט גוט פארשלאסן"),"🔓",R("the owner pays","חייב","דער בעל-הבית צאלט"),RD],
  [R("broke open at night / robbers broke it","נפרצה בלילה / פרצוה ליסטים","אויפגעבראכן ביינאכט / גזלנים"),"🌙",R("exempt","פטור","פטור"),G],
  [R("robbers took them out","הוציאוה ליסטים","גזלנים האבן זיי ארויסגענומען"),"🏃",R("the robbers pay","הליסטים חייבים","די גזלנים צאלן"),RD]];
 rows.forEach((r,i)=>{const y=56+i*74;h+=BOX(20,y,480,62,r[3],.06)+T(X(52,li,0),y+42,r[1],{fs:26})+T(X(90,li,0),y+38,L(r[0],li),{fs:14,c:BL,a:li?"end":"start"})+T(X(480,li,0),y+38,L(r[2],li),{fs:15,c:r[3],a:li?"start":"end"})});
 return SV(h,360)}

// 2:3 – the dog, the burning cake and the stack
function dogSVG(li){let h=TTL(R("The dog and the burning cake","הכלב שנטל חררה","דער הונט מיט׳ן ברענענדיגן קוכן"),li);
 const xa=X(70,li,0),xb=X(260,li,0),xc=X(450,li,0);
 h+=T(xa,130,"🐕",{fs:46})+T(xa,166,L(R("takes a burning cake","נוטל חררה","נעמט א ברענענדיגן קוכן"),li),{fs:13,c:BL});
 h+=AR(li?xa-45:xa+45,118,li?xb+45:xb-45,118,GR);
 h+=T(xb,128,"🔥",{fs:34})+T(xb,166,L(R("eats the cake","אוכל החררה","עסט דעם קוכן"),li),{fs:13,c:BL});
 h+=AR(li?xb-45:xb+45,118,li?xc+40:xc-40,118,GR);
 h+=T(xc,130,"🌾",{fs:42})+T(xc,166,L(R("the stack burns","הדליק הגדיש","דער הויפן ברענט"),li),{fs:13,c:BL});
 const xl=X(20,li,230),xr=X(270,li,230);
 h+=BOX(xl,190,230,84,G,.07)+T(xl+115,220,L(R("The cake","על החררה","דער קוכן"),li),{fs:16,c:G})+T(xl+115,252,L(R("full damage (tooth)","נזק שלם – שן","גאנצע שאדן (שן)"),li),{fs:15,c:G});
 h+=BOX(xr,190,230,84,GD,.07)+T(xr+115,220,L(R("The stack","על הגדיש","דער הויפן"),li),{fs:16,c:GD})+T(xr+115,252,L(R("half damage (like pebbles)","חצי נזק – כצרורות","האלבע שאדן (ווי צרורות)"),li),{fs:15,c:GD});
 h+=BOX(20,288,480,56,BL,.05)+T(260,322,L(R("A dog or goat jumped from a roof and broke vessels – full","הכלב והגדי שקפצו מראש הגג – נזק שלם","א הונט אדער ציג געשפרונגען פון דאך – גאנצע שאדן"),li),{fs:14,c:BL});
 return SV(h,358)}

// 5:6 – a pit: covered or not
function pitSVG(li){let h=TTL(R("Who pays for the pit?","בור של שני שותפין","ווער צאלט פאר דער גרוב?"),li);
 const pit=(x,y,cov,ok)=>`<rect x="${x-34}" y="${y}" width="68" height="44" fill="#5d4037" fill-opacity=".75" rx="4"/>`+(cov?`<rect x="${x-40}" y="${y-8}" width="${cov==2?80:56}" height="9" fill="${BR}" rx="2"${cov==1?` transform="rotate(-12 ${x} ${y})"`:""}/>`:"");
 const rows=[[2,R("covered properly","כיסהו כראוי","גוט צוגעדעקט"),R("exempt","פטור","פטור"),G],
  [1,R("not covered properly","לא כיסהו כראוי","נישט גוט צוגעדעקט"),R("liable","חייב","חייב"),RD],
  [0,R("partner #2 found it open, left it","השני מצאו מגולה ולא כיסהו","שותף #2 האט עס געלאזט אפן"),R("the 2nd pays","השני חייב","דער 2טער צאלט"),RD]];
 rows.forEach((r,i)=>{const y=56+i*76;h+=BOX(20,y,480,64,r[3],.06)+pit(X(70,li,0),y+12,r[0])+T(X(124,li,0),y+38,L(r[1],li),{fs:fs(L(r[1],li),14,34),c:BL,a:li?"end":"start"})+T(X(482,li,0),y+38,L(r[2],li),{fs:15,c:r[3],a:li?"start":"end"})});
 h+=BOX(20,288,480,56,GR,.05)+T(260,312,L(R("A pit pays for animals – not for people or vessels","בור – חייב על הבהמה, פטור על האדם ועל הכלים","א גרוב צאלט פאר בהמות – נישט פאר מענטשן אדער כלים"),li),{fs:14,c:GR});
 h+=T(260,334,L(R("Scared by the digging: fell in – liable; fell outside – exempt","מקול הכרייה: נפל לפניו – חייב; לאחריו – פטור","דערשראקן פון גראבן: אריינגעפאלן – חייב; ארויס – פטור"),li),{fs:13,c:GR});
 return SV(h,358)}
const map={
 "1-1":[R("Four main kinds of damage","ארבעה אבות נזיקין","פיר הויפט-שאדנס"),avosSVG],
 "1-4":[R("Tam and mu'ad","תם ומועד","תם און מועד"),tamSVG],
 "2-3":[R("The burning cake","החררה והגדיש","דער קוכן און דער הויפן"),dogSVG],
 "2-2":[R("Where it ate","היכן אכלה","וואו זי האט געגעסן"),squareSVG],
 "3-1":[R("The jug in the street","הכד ברשות הרבים","דער קרוג אין גאס"),jugSVG],
 "3-5":[R("The barrel and the beam","החבית והקורה","די פאס און דער באלקן"),beamSVG],
 "3-8":[R("Paying on the difference","משלמים במותר","באצאלן אויפן אונטערשייד"),diffSVG],
 "5-5":[R("A pit that kills","בור שיש בו כדי להמית","א גרוב וואס הרגעט"),depthSVG],
 "5-6":[R("The pit","הבור","די גרוב"),pitSVG],
 "6-1":[R("The pen","הדיר","די שטאל"),penSVG],
 "6-4":[R("Where the fire stops","עברה הדליקה","וואו דאס פייער שטעלט זיך אפ"),crossSVG],
 "7-1":[R("Double, four and five","כפל, ארבעה וחמשה","טאפל, פיר און פינף"),payTheftSVG],
 "8-1":[R("The five payments","חמשה דברים","די פינף צאלונגען"),fiveSVG]};
(window.PX.bavakamma||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach((Lg,li)=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
window.BKPIC=map;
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
const ANIM=(x,y,s=1,c=BR)=>`<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="16" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="2.5"/><line x1="-22" y1="12" x2="-24" y2="38" stroke="${c}" stroke-width="4"/><line x1="-10" y1="14" x2="-10" y2="38" stroke="${c}" stroke-width="4"/><line x1="12" y1="14" x2="12" y2="38" stroke="${c}" stroke-width="4"/><line x1="24" y1="12" x2="26" y2="38" stroke="${c}" stroke-width="4"/><path d="M30 -6 L44 -26 L56 -20 L42 -2Z" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="2.5"/><line x1="46" y1="-26" x2="44" y2="-38" stroke="${c}" stroke-width="3"/></g>`;
const POT=(x,y,c="#d7a86e",broken=0)=>broken?`<path d="M${x-14} ${y+12} L${x-6} ${y-2} L${x-2} ${y+12}Z M${x+2} ${y+12} L${x+8} ${y-6} L${x+14} ${y+12}Z" fill="${c}" stroke="#8d6e63" stroke-width="1.8"/>`:`<path d="M${x-10} ${y-14} L${x+10} ${y-14} Q${x+18} ${y} ${x+12} ${y+12} L${x-12} ${y+12} Q${x-18} ${y} ${x-10} ${y-14}Z" fill="${c}" stroke="#8d6e63" stroke-width="2"/>`;
// 2:1 – foot damage: full or half
function footSVG(li){let h=TTL(R("Foot damage – full or half?","רגל – נזק שלם או חצי נזק?","פוס-שאדן – גאנץ אדער האלב?"),li);
 const rows=[[R("stepped on a vessel and broke it – its normal way","דרסה על הכלי ושברתו – כדרכה","געטרעטן אויף א כלי און צעבראכן – זיין וועג"),R("full","נזק שלם","גאנץ"),G,0],[R("kicked it – not its normal way","בעטה","געשטויסן מיטן פוס – נישט זיין וועג"),R("half","חצי נזק","האלב"),GD,1],[R("pebbles flew from under its feet","צרורות שנתזו מתחת רגליה","שטיינדלעך זענען ארויסגעשפרונגען פון אונטער די פיס"),R("half","חצי נזק","האלב"),GD,2]];
 rows.forEach((r,i)=>{const y=56+i*90;h+=BOX(18,y,484,80,r[2],.05,12);const x=X(70,li);
  h+=ANIM(x-10,y+30,.6,BR);
  if(r[3]==0)h+=POT(x+26,y+52,"#d7a86e",1);
  if(r[3]==1)h+=AR(x+18,y+46,x+44,y+46,RD)+POT(x+56,y+46,"#d7a86e",1);
  if(r[3]==2)h+=[0,1,2].map(k=>`<circle cx="${x+22+k*10}" cy="${y+58-k*6}" r="3" fill="#795548"/>`).join("")+POT(x+60,y+48,"#d7a86e",1);
  h+=T(X(140,li),y+46,L(r[0],li),{fs:fs(L(r[0],li),13,38),c:"#37474f",fw:800,a:li?"end":"start"})+T(X(486,li),y+46,L(r[1],li),{fs:16,c:r[2],fw:900,a:li?"start":"end"})});
 h+=BOX(18,330,484,44,BL,.06,10)+T(260,357,L(R("All this in the injured man's yard; in the public street – the foot is exempt","ברשות הניזק; ברשות הרבים – רגל פטורה","דאס אלץ אין דעם ניזק׳ס הויף; אין רשות הרבים – רגל פטור"),li),{fs:fs(L(R("All this in the injured man's yard; in the public street – the foot is exempt","ברשות הניזק; ברשות הרבים – רגל פטורה","דאס אלץ אין דעם ניזק׳ס הויף; אין רשות הרבים – רגל פטור"),li),13,62),c:BL,fw:800});
 return SV(h,388)}
// 3:2 – hazards in the street
function streetSVG(li){let h=TTL(R("Things left in the public street","המניח ברשות הרבים","זאכן געלאזט אין רשות הרבים"),li);
 h+=`<rect x="18" y="56" width="484" height="150" rx="10" fill="#cfd8dc" fill-opacity=".5" stroke="#90a4ae" stroke-width="2"/>`+T(X(30,li),76,L(R("the public street","רשות הרבים","רשות הרבים"),li),{fs:13,c:GR,fw:800,a:li?"end":"start"});
 const items=[[X(90,li),`<ellipse cx="0" cy="0" rx="34" ry="10" fill="${SEA}" fill-opacity=".45"/>`,R("poured water","שופך מים","אויסגעגאסן וואסער")],[X(210,li),`<path d="M-24 6 L-12 -10 L0 6 L12 -12 L24 6" fill="none" stroke="#5d4037" stroke-width="3"/>`,R("thorns","קוצים","דערנער")],[X(320,li),`<path d="M-18 8 L-8 -8 L0 6Z M4 8 L14 -10 L20 8Z" fill="#b3e5fc" stroke="#0277bd" stroke-width="1.8"/>`,R("broken glass","זכוכית","צעבראכן גלאז")],[X(430,li),`<rect x="-30" y="-6" width="60" height="14" fill="#bcaaa4" stroke="#5d4037" stroke-width="2"/>`,R("a fallen fence","גדר שנפלה","א געפאלענער פלויט")]];
 items.forEach(it=>h+=`<g transform="translate(${it[0]},140)">${it[1]}</g>`+T(it[0],180,L(it[2],li),{fs:13,c:"#37474f",fw:800}));
 h+=BOX(18,218,236,74,RD,.07,10)+T(136,248,L(R("someone was hurt","והוזק בהן אחר","עמיצער איז געשעדיגט געווארן"),li),{fs:13,c:RD,fw:800})+T(136,274,L(R("liable","חייב","חייב"),li),{fs:15,c:RD,fw:900});
 h+=BOX(266,218,236,74,G,.07,10)+T(384,248,L(R("kept inside his own place","הצניע ברשותו","געהאלטן אין זיין אייגענעם ארט"),li),{fs:13,c:G,fw:800})+T(384,274,L(R("exempt","פטור","פטור"),li),{fs:15,c:G,fw:900});
 return SV(h,306)}
// 9:1 – the robber pays as at the time of the robbery
function robberSVG(li){let h=TTL(R("A robber pays as it was at the time of the robbery","כל הגזלנין משלמין כשעת הגזלה","א גזלן באצאלט ווי עס איז געווען ביים גזל"),li);
 const rows=[[R("stole wood","גזל עצים","גע׳גזל׳ט האלץ"),R("made vessels","ועשאן כלים","געמאכט כלים"),R("pays for the wood","משלם עצים","באצאלט פארן האלץ")],[R("stole wool","גזל צמר","גע׳גזל׳ט וואל"),R("made clothing","ועשאו בגדים","געמאכט קליידער"),R("pays for the wool","משלם צמר","באצאלט פאר דער וואל")],[R("stole a cow","גזל פרה","גע׳גזל׳ט א קו"),R("it gave birth","וילדה","זי האט געבוירן"),R("pays for the cow|the calf is his","משלם פרה|הולד שלו","באצאלט פאר דער קו|דאס קעלבל איז זיינס")]];
 rows.forEach((r,i)=>{const y=56+i*80;h+=BOX(18,y,484,70,BL,.04,10);
  h+=`<rect x="${X(28,li,130)}" y="${y+14}" width="130" height="42" rx="8" fill="#fff" stroke="${GD}" stroke-width="2"/>`+T(X(93,li),y+41,L(r[0],li),{fs:13,c:"#5d4300",fw:800})+AR(X(162,li),y+35,X(190,li),y+35,GR);
  h+=`<rect x="${X(194,li,120)}" y="${y+14}" width="120" height="42" rx="8" fill="#fff" stroke="${BL}" stroke-width="2"/>`+T(X(254,li),y+41,L(r[1],li),{fs:13,c:BL,fw:800})+AR(X(318,li),y+35,X(340,li),y+35,GR);
  const t=L(r[2],li).split("|");t.forEach((u,k)=>h+=T(X(420,li),y+41+(k-(t.length-1)/2)*18,u,{fs:fs(u,13,22),c:G,fw:900}));});
 h+=T(260,312,L(R("The change he made acquired it for him – he pays its value","שינוי קונה – ומשלם דמי הגזלה","די ענדערונג האט עס פאר אים געקויפט – ער באצאלט דעם ווערט"),li),{fs:13,c:BL,fw:800});
 return SV(h,326)}
ADD({"2-1":[R("Foot damage","נזקי רגל","פוס-שאדן"),footSVG],"3-2":[R("In the street","ברשות הרבים","אין גאס"),streetSVG],"9-1":[R("As at the time of the robbery","כשעת הגזלה","ווי ביים גזל"),robberSVG]},"bavakamma");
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
const ANIM=(x,y,s=1,c=BR)=>`<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="16" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="2.5"/><line x1="-22" y1="12" x2="-24" y2="38" stroke="${c}" stroke-width="4"/><line x1="-10" y1="14" x2="-10" y2="38" stroke="${c}" stroke-width="4"/><line x1="12" y1="14" x2="12" y2="38" stroke="${c}" stroke-width="4"/><line x1="24" y1="12" x2="26" y2="38" stroke="${c}" stroke-width="4"/><path d="M30 -6 L44 -26 L56 -20 L42 -2Z" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="2.5"/><line x1="46" y1="-26" x2="44" y2="-38" stroke="${c}" stroke-width="3"/></g>`;
// 5:2 – brought into someone's yard
function yardSVG(li){let h=TTL(R("He brought his pots into another's yard","הכניס קדרותיו לחצר בעל הבית","ער האט אריינגעברענגט זיינע טעפ אין יענעמ׳ס הויף"),li);
 const POT=(x,y)=>`<path d="M${x-10} ${y-14} L${x+10} ${y-14} Q${x+18} ${y} ${x+12} ${y+12} L${x-12} ${y+12} Q${x-18} ${y} ${x-10} ${y-14}Z" fill="#d7a86e" stroke="#8d6e63" stroke-width="2"/>`;
 const a=X(18,li,236),b=X(266,li,236);
 [[a,R("without permission","שלא ברשות","אן רשות"),R("the yard owner's animal broke them → exempt","שברתן בהמתו – פטור","דעם בעל הבית׳ס בהמה האט זיי צעבראכן → פטור"),R("his animal got hurt by them → the pot owner pays","הוזקה בהן – בעל הקדרות חייב","די בהמה האט זיך געשעדיגט → דער בעל הטעפ צאלט"),RD],
  [b,R("with permission","ברשות","מיט רשות"),R("the yard owner's animal broke them → yard owner liable","שברתן בהמתו – בעל החצר חייב","דעם בעל הבית׳ס בהמה האט זיי צעבראכן → בעל החצר חייב"),R("(he took on guarding them)","(קיבל עליו שמירה)","(ער האט אויף זיך גענומען צו היטן)"),G]].forEach(([x,t,l1,l2,c])=>{
  h+=BOX(x,56,236,248,c,.05)+T(x+118,82,L(t,li),{fs:15,c,fw:900})+POT(x+80,132)+POT(x+104,138)+ANIM(x+150,122,.55,BR);
  const w1=L(l1,li).split("→"),w2=L(l2,li);h+=T(x+118,196,w1[0].trim(),{fs:12,c:"#37474f",fw:800})+(w1[1]?T(x+118,216,w1[1].trim(),{fs:13,c:x==a?G:RD,fw:900}):"");
  const v=w2.split("→");h+=T(x+118,252,v[0].trim(),{fs:12,c:"#37474f",fw:800})+(v[1]?T(x+118,272,v[1].trim(),{fs:13,c:RD,fw:900}):"")});
 return SV(h,318)}
ADD({"5-2":[R("Pots in his yard","קדרות בחצר","טעפ אין הויף"),yardSVG]},"bavakamma");
})();
