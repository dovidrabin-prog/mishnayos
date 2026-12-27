// Nedarim – pictures (Bartenura-based, our own drawings and wording). Added as the last flow step where a mishna has none.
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
const PER=(x,y,c,o={})=>{let h=`<circle cx="${x}" cy="${y-8}" r="11" fill="#ffe0bd" stroke="${c}" stroke-width="2.2"/><path d="M${x-15} ${y+22} Q${x} ${y-2} ${x+15} ${y+22}Z" fill="${c}" fill-opacity=".8"/>`;
 if(o.hair==="black")h+=`<path d="M${x-11} ${y-10} Q${x} ${y-26} ${x+11} ${y-10} Q${x} ${y-17} ${x-11} ${y-10}Z" fill="#222"/>`;
 if(o.hair==="gray")h+=`<path d="M${x-11} ${y-10} Q${x} ${y-26} ${x+11} ${y-10} Q${x} ${y-17} ${x-11} ${y-10}Z" fill="#bbb"/>`;
 if(o.cover)h+=`<path d="M${x-14} ${y-4} Q${x} ${y-32} ${x+14} ${y-4} L${x+16} ${y+4} Q${x} ${y-6} ${x-16} ${y+4}Z" fill="#7e57c2"/>`;
 if(o.small)h=`<g transform="translate(${x},${y}) scale(.75) translate(${-x},${-y})">${h}</g>`;
 return h};
const SUKKAH=(x,y)=>`<g transform="translate(${x},${y})"><rect x="-26" y="-14" width="52" height="34" fill="#fff8e1" stroke="${BR}" stroke-width="2.2"/><path d="M-30 -16 L30 -16" stroke="${G}" stroke-width="6" stroke-dasharray="5 3"/></g>`;
const LOCK=(x,y)=>`<g transform="translate(${x},${y})"><rect x="-9" y="-2" width="18" height="14" rx="2" fill="${RD}"/><path d="M-6 -2 V-7 A6 6 0 0 1 6 -7 V-2" stroke="${RD}" stroke-width="2.6" fill="none"/></g>`;
const COIN=(x,y,t="")=>`<circle cx="${x}" cy="${y}" r="13" fill="#ffd54f" stroke="#c49000" stroke-width="2"/>`+(t?T(x,y+5,t,{fs:12,c:"#7a5a00"}):"");

// 2:2
function nederShevuaSVG(li){let h=TTL(R("Against a mitzvah: a neder holds, an oath doesn't","נדר ושבועה – נגד מצוה","קעגן א מצוה: א נדר האלט, א שבועה נישט"),li);
 const a=X(14,li,240),b=X(266,li,240);
 h+=BOX(a,56,240,270,G,.07)+T(a+120,84,L(R("Neder","נדר","נדר"),li),{fs:20,c:G,fw:800});
 h+=T(a+120,112,L(R("“Konam – the sukkah I make”","״קונם סוכה שאני עושה״","״קונם די סוכה וואס איך מאך״"),li),{fs:14,c:GR});
 h+=SUKKAH(a+120,160)+LOCK(a+152,178);
 h+=T(a+120,222,L(R("the THING becomes forbidden","החפץ נאסר עליו","די זאך ווערט אסור"),li),{fs:15,c:G,fw:800});
 h+=T(a+120,262,L(R("it holds – forbidden","חל – אסור","עס גילט – אסור"),li),{fs:18,c:RD,fw:900});
 h+=BOX(b,56,240,270,RD,.07)+T(b+120,84,L(R("Oath","שבועה","שבועה"),li),{fs:20,c:RD,fw:800});
 {const q=L(R("“An oath I won't make a sukkah”","״שבועה שאיני עושה סוכה״","״א שבועה אז איך מאך נישט קיין סוכה״"),li);h+=T(b+120,112,q,{fs:fs(q,14,28),c:GR})}
 h+=SUKKAH(b+120,160)+PER(b+175,166,BL)+NO(b+150,140);
 h+=T(b+120,222,L(R("HE binds himself – but he is","הוא אוסר את עצמו – אבל","ער בינדט זיך אליין – אבער"),li),{fs:15,c:BL,fw:800})+T(b+120,242,L(R("already sworn at Sinai","מושבע ועומד מהר סיני","ער איז שוין באשוואוירן פון סיני"),li),{fs:15,c:BL,fw:800});
 h+=T(b+120,282,L(R("doesn't hold – permitted","אינו חל – מותר","גילט נישט – מותר"),li),{fs:18,c:G,fw:900});
 return SV(h,340)}

// 2:4
function galilSVG(li){let h=TTL(R("Plain “terumah” or “cherem” – Rabbi Yehuda: it depends where","סתם תרומה וחרמים – לרבי יהודה תלוי במקום","סתם ״תרומה״ אדער ״חרם״ – רבי יהודה: לויט דעם ארט"),li);
 const reg=(y,name,c,t1,t2,why)=>{h+=`<rect x="40" y="${y}" width="440" height="122" rx="40" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-width="2.5"/>`;
  h+=T(260,y+28,L(name,li),{fs:19,c,fw:900});
  h+=T(X(150,li),y+62,L(t1[0],li),{fs:16,c:GR,fw:800})+T(X(150,li),y+88,L(t1[1],li),{fs:17,c:t1[2],fw:900});
  h+=T(X(370,li),y+62,L(t2[0],li),{fs:16,c:GR,fw:800})+T(X(370,li),y+88,L(t2[1],li),{fs:17,c:t2[2],fw:900});
  h+=T(260,y+112,L(why,li),{fs:fs(L(why,li),12.5,62),c:GR})};
 const TR=R("plain “terumah”","סתם תרומה","סתם ״תרומה״"),CH=R("plain “cherem”","סתם חרם","סתם ״חרם״"),F=R("forbidden","אסור","אסור"),P=R("permitted","מותר","מותר");
 reg(56,R("Galil (north)","גליל","גליל (צפון)"),G,[TR,P,G],[CH,F,RD],R("far from Yerushalayim: terumah = of grain; their cherem = for the Mikdash","רחוקים מירושלים: לא מכירים תרומת הלשכה וחרמי כהנים","ווייט פון ירושלים: תרומה = פון תבואה; זייער חרם = פארן בית המקדש"));
 reg(192,R("Yehuda (south)","יהודה","יהודה (דרום)"),BL,[TR,F,RD],[CH,P,G],R("near the Mikdash: terumah = of the Lishkah; cherem = of the kohanim","קרובים למקדש: תרומה = של הלשכה; חרם = של כהנים","נאענט צום מקדש: תרומה = פון דער לשכה; חרם = פון די כהנים"));
  return SV(h,330)}

// 3:1
function fourVowsSVG(li){let h=TTL(R("Four vows the Chachamim permitted","ארבעה נדרים התירו חכמים","פיר נדרים וואס די חכמים האבן מתיר געווען"),li);
 const a=[[R("Urging","נדרי זירוזין","נדרי זירוזין"),R("seller: “not below a sela!” buyer: “not above a shekel!”","מוכר: לא פחות מסלע; לוקח: לא יותר משקל","מוכר: ״נישט ווייניגער ווי א סלע!״ קונה: ״נישט מער ווי א שקל!״"),R("both really want 3 dinar","שניהם רוצים בשלשה דינרים","ביידע ווילן באמת 3 דינר"),"💰"],
  [R("Exaggeration","נדרי הבאי","גוזמא"),R("“if I didn't see a snake as big as a beam!”","אם לא ראיתי נחש כקורת בית הבד","״אויב איך האב נישט געזען א שלאנג ווי א באלקן!״"),R("everyone knows he exaggerates","כולם יודעים שהוא גוזמא","יעדער ווייסט אז ס׳איז א גוזמא"),"🐍"],
  [R("Mistake","נדרי שגגות","טעות"),R("“konam if I ate” – he forgot he ate","קונם אם אכלתי – ושכח שאכל","״קונם אויב איך האב געגעסן״ – ער האט פארגעסן"),R("the vow was made in error","הנדר בטעות","דער נדר איז געווען א טעות"),"💭"],
  [R("Duress","נדרי אונסין","אונס"),R("“come eat with me!” – he fell ill / a river blocked him","הדירו שיאכל אצלו – וחלה או עיכבו נהר","״קום עסן ביי מיר!״ – ער איז קראנק געווארן / א טייך האט אפגעהאלטן"),R("he never meant it in such a case","לא היה בדעתו לכך","אזוי האט ער קיינמאל נישט געמיינט"),"🌊"]];
 a.forEach((s,i)=>{const x=X(14+(i%2)*250,li,242),y=54+Math.floor(i/2)*150;h+=BOX(x,y,242,138,i%2?GD:BL,.07);
  h+=T(x+121,y+30,s[3]+" "+L(s[0],li),{fs:17,c:i%2?"#7a5a00":BL,fw:900});
  const t1=L(s[1],li);const m=t1.length>36?t1.lastIndexOf(" ",Math.ceil(t1.length/2)+4):-1;
  if(m>0){h+=T(x+121,y+60,t1.slice(0,m),{fs:fs(t1.slice(0,m),13,32),c:"#37474f"})+T(x+121,y+80,t1.slice(m+1),{fs:fs(t1.slice(m+1),13,32),c:"#37474f"})}else h+=T(x+121,y+68,t1,{fs:13,c:"#37474f"});
  h+=T(x+121,y+114,L(s[2],li),{fs:fs(L(s[2],li),14,30),c:G,fw:800})});
 h+=BOX(14,358,492,40,G,.08,10)+T(260,384,L(R("All four – the vow does not hold","בכולם – אין כאן נדר","אין אלע פיר – דער נדר גילט נישט"),li),{fs:16,c:G,fw:900});
 return SV(h,410)}

// 3:6
function seaSVG(li){let h=TTL(R("Seafarers are included in land-dwellers","יורדי הים בכלל יושבי היבשה","ים-פארער זענען אריינגערעכנט אין לאנד-וואוינער"),li);
 h+=`<ellipse cx="260" cy="170" rx="220" ry="110" fill="#8d6e63" fill-opacity=".12" stroke="${BR}" stroke-width="2.5"/>`;
 h+=T(X(150,li),120,L(R("land-dwellers","יושבי היבשה","לאנד-וואוינער"),li),{fs:18,c:"#5d4037",fw:900});
 h+=`<circle cx="${X(330,li)}" cy="180" r="64" fill="${SEA}" fill-opacity=".15" stroke="${SEA}" stroke-width="2.5"/>`+T(X(330,li),170,"⛵",{fs:28})+T(X(330,li),202,L(R("seafarers","יורדי הים","ים-פארער"),li),{fs:16,c:SEA,fw:900});
 h+=T(X(150,li),170,"🏠",{fs:30});
 h+=T(X(150,li),206,L(R("(they come back to land)","(סופם לרדת ליבשה)","(זיי קומען צוריק אויף לאנד)"),li),{fs:12.5,c:GR});
 h+=BOX(20,296,480,46,SEA,.07,10)+T(260,324,L(R("Vowed from seafarers → land-dwellers permitted","נדר מיורדי הים – מותר ביושבי היבשה","א נדר פון ים-פארער → לאנד-וואוינער מותר"),li),{fs:15,c:G,fw:800});
 h+=BOX(20,350,480,46,BR,.07,10)+T(260,378,L(R("Vowed from land-dwellers → seafarers forbidden too","נדר מיושבי היבשה – אסור אף ביורדי הים","א נדר פון לאנד-וואוינער → אויך ים-פארער אסור"),li),{fs:15,c:RD,fw:800});
 return SV(h,410)}

// 3:8
function blackHairSVG(li){let h=TTL(R("Vowed from “the black-haired” – who is included?","הנודר משחורי הראש – מי בכלל?","א נדר פון ״די שווארץ-הארישע״ – ווער איז אריינגערעכנט?"),li);
 const p=[[R("a man","איש","א מאן"),{hair:"black"},1],[R("bald","קרח","אן האר"),{},1],[R("gray-haired","בעל שיבה","גרוי-הארישער"),{hair:"gray"},1],[R("a woman","אשה","א פרוי"),{cover:1},0],[R("a child","קטן","א קינד"),{small:1,hair:"black"},0]];
 p.forEach((q,i)=>{const x=X(58+i*101,li);h+=PER(x,118,q[2]?RD:G,q[1])+T(x,170,L(q[0],li),{fs:14,c:GR,fw:800})+T(x,198,L(q[2]?R("forbidden","אסור","אסור"):R("permitted","מותר","מותר"),li),{fs:16,c:q[2]?RD:G,fw:900})});
 h+=LN(X(310,li),80,X(310,li),206,"#bbb",2,"5 4");
 h+=BOX(20,226,480,76,BL,.06,10)+T(260,254,L(R("Only men are called “black-haired”:","שחורי הראש – רק אנשים:","נאר מענער הייסן ״שווארץ-הארישע״:"),li),{fs:15,c:BL,fw:800})+T(260,276,L(R("men sometimes go bareheaded; women's hair is covered;","אנשים פעמים מגלים ראשם; נשים מכוסות;","מענער גייען אמאל מיט אן אפענעם קאפ; פרויען זענען באדעקט;"),li),{fs:13,c:GR})+T(260,293,L(R("children – one can't tell boy from girl","קטנים – אין ניכר בין זכר לנקבה","קינדער – מ׳קען נישט אונטערשיידן"),li),{fs:13,c:GR});
 return SV(h,316)}

// 4:1
function benefitFoodSVG(li){let h=TTL(R("Forbidden all benefit vs. forbidden only food","מודר הנאה ומודר מאכל","אסור אין יעדע הנאה, אדער נאר אין עסן"),li);
 const c1=X(250,li),c2=X(400,li);
 h+=T(c1,72,L(R("all benefit","מודר הנאה","יעדע הנאה"),li),{fs:15,c:RD,fw:900})+T(c2,72,L(R("only food","מודר מאכל","נאר עסן"),li),{fs:15,c:BL,fw:900});
 const rows=[["🚶",R("walk through his field","דריסת הרגל","גיין דורך זיין פעלד"),0,1],["🧥",R("borrow a coat or ring","להשאיל טלית וטבעת","בארגן א מאנטל אדער רינג"),0,1],["🍞",R("borrow a sifter, mill, oven","נפה, ריחיים, תנור","בארגן א זיפ, מיל, אויוון"),0,0]];
 rows.forEach((r,i)=>{const y=96+i*70;h+=BOX(14,y,492,58,i%2?GD:BL,.05,10)+T(X(40,li),y+38,r[0],{fs:24})+T(X(66,li),y+36,L(r[1],li),{fs:fs(L(r[1],li),14,20),c:"#37474f",fw:800,a:li?"end":"start"});
  h+=(r[2]?OK(c1,y+38):NO(c1,y+38))+(r[3]?OK(c2,y+38):NO(c2,y+38))});
 h+=T(260,326,L(R("The only difference: walking through, and lending things not used for food","אין בין המודר הנאה למודר מאכל אלא דריסת הרגל וכלים שאין עושין בהן אוכל נפש","דער איינציגער חילוק: אריבערגיין, און בארגן זאכן וואס מ׳מאכט נישט מיט זיי עסן"),li),{fs:12.5,c:G,fw:800});
 return SV(h,342)}

// 4:7
function storeSVG(li){let h=TTL(R("He has nothing to eat – how can the other help?","המודר הנאה ואין לו מה יאכל","ער האט נישט וואס צו עסן – ווי קען יענער העלפן?"),li);
 const a=X(70,li),s=X(260,li),b=X(450,li);
 h+=PER(a,110,RD)+T(a,156,L(R("the one forbidden","המודר","דער מודר"),li),{fs:14,c:RD,fw:800});
 h+=PER(s,110,GD)+T(s,156,L(R("storekeeper","החנוני","דער קרעמער"),li),{fs:14,c:"#7a5a00",fw:800});
 h+=PER(b,110,BL)+T(b,156,L(R("the other","המדיר","דער אנדערער"),li),{fs:14,c:BL,fw:800});
 h+=AR(s+(li?20:-20),196,a+(li?-20:20),196,G)+T((a+s)/2,186,L(R("gives him food","נותן לו","גיט אים עסן"),li),{fs:13,c:G,fw:800});
 h+=AR(b+(li?20:-20),226,s+(li?-20:20),226,BL)+T((s+b)/2,216,L(R("pays – if he wants","נותן לו – אם רוצה","באצאלט – אויב ער וויל"),li),{fs:13,c:BL,fw:800});
 h+=`<path d="M${b} 250 Q260 300 ${a} 250" stroke="${RD}" stroke-width="2.2" fill="none" stroke-dasharray="6 4"/>`+NO(260,292);
 h+=T(260,322,L(R("Never directly – and not “give him and I'll pay” (that makes him his agent)","לא ישירות – ולא ״תן לו ואני אפרע״ (שליח שויה)","נישט גלייך – און נישט ״גיב אים און איך וועל באצאלן״ (דאס מאכט אים פאר א שליח)"),li),{fs:12.5,c:RD,fw:800});
 return SV(h,340)}


// 5:1
function courtSVG(li){let h=TTL(R("A small shared courtyard – may they enter?","שותפין שנדרו – חצר שאין בה דין חלוקה","א קליינער שותפות׳דיגער הויף – מעגן זיי אריינגיין?"),li);
 h+=`<rect x="40" y="60" width="440" height="40" rx="6" fill="#d7ccc8" stroke="${BR}" stroke-width="2"/>`;
 h+=`<rect x="60" y="66" width="140" height="30" fill="#fff" stroke="${BR}"/><rect x="320" y="66" width="140" height="30" fill="#fff" stroke="${BR}"/>`;
 h+=T(130,87,"🏠 "+L(R("A","א","א"),li),{fs:15,c:"#5d4037",fw:800})+T(390,87,"🏠 "+L(R("B","ב","ב"),li),{fs:15,c:"#5d4037",fw:800});
 h+=`<rect x="40" y="104" width="440" height="110" rx="8" fill="#f1f8e9" stroke="${G}" stroke-width="2"/>`+LN(260,104,260,214,BL,2.5,"7 5");
 h+=T(150,150,L(R("A's part","חלקו של א","א׳ס טייל"),li),{fs:15,c:BL,fw:800})+T(370,150,L(R("B's part","חלקו של ב","ב׳ס טייל"),li),{fs:15,c:BL,fw:800});
 h+=T(X(200,li),200,L(R("courtyard","חצר","הויף"),li),{fs:13,c:GR});
 const a=X(14,li,240),b=X(266,li,240);
 h+=BOX(a,230,240,84,G,.08,10)+T(a+120,256,L(R("Rabbi Eliezer ben Yaakov ✓","רבי אליעזר בן יעקב ✓","רבי אליעזר בן יעקב ✓"),li),{fs:15,c:G,fw:900})+T(a+120,282,L(R("each walks in his own part","זה נכנס לתוך שלו","יעדער גייט אין זיין טייל"),li),{fs:14,c:"#37474f"})+T(a+120,302,L(R("→ permitted","מותר","מותר"),li),{fs:14,c:G,fw:800});
 h+=BOX(b,230,240,84,RD,.08,10)+T(b+120,256,L(R("Chachamim","חכמים","חכמים"),li),{fs:15,c:RD,fw:900})+T(b+120,282,L(R("each steps on the other's part too","כל אחד נכנס בשל חבירו","יעדער טרעט אויך אויף יענעמס"),li),{fs:14,c:"#37474f"})+T(b+120,302,L(R("→ forbidden","אסור","אסור"),li),{fs:14,c:RD,fw:800});
 h+=T(260,338,L(R("All agree: no oven, mill or chickens there","לכולי עלמא: אסורים להעמיד שם ריחיים ותנור ולגדל תרנגולים","אלע זענען מודה: נישט קיין אויוון, מיל אדער הינער דארט"),li),{fs:13.5,c:GD,fw:800});
 return SV(h,352)}

// 7:5
function citySVG(li){let h=TTL(R("Vowed from the city – where may he go?","הנודר מן העיר","א נדר פון דער שטאט – וואו מעג ער גיין?"),li);
 h+=`<rect x="30" y="56" width="460" height="250" rx="30" fill="${G}" fill-opacity=".12" stroke="${G}" stroke-width="2.5" stroke-dasharray="8 5"/>`;
 h+=`<rect x="120" y="100" width="280" height="160" rx="18" fill="${RD}" fill-opacity=".14" stroke="${RD}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
 h+=`<rect x="170" y="130" width="180" height="100" rx="10" fill="${RD}" fill-opacity=".28" stroke="${RD}" stroke-width="2.5"/>`;
 h+=T(260,170,"🏘️",{fs:30})+T(260,212,L(R("the city","העיר","די שטאט"),li),{fs:16,c:RD,fw:900});
 h+=T(260,122,L(R("its ibbur – outer houses (70⅔ amos)","עיבורה","איר עיבור – די דרויסנדיגע הייזער"),li),{fs:13,c:RD,fw:800});
 h+=T(260,80,L(R("its techum – 2000 amos","תחומה – אלפיים אמה","איר תחום – 2000 אמות"),li),{fs:14,c:G,fw:800});
 h+=T(260,252,L(R("forbidden","אסור","אסור"),li),{fs:15,c:RD,fw:900})+T(260,290,L(R("permitted","מותר","מותר"),li),{fs:15,c:G,fw:900});
 h+=T(260,330,L(R("Vowed from the house – forbidden from the doorway inward","הנודר מן הבית – אסור מן האגף ולפנים","א נדר פון שטוב – אסור פון דער טיר און אינעווייניג"),li),{fs:13.5,c:BL,fw:800});
 return SV(h,344)}

// 7:8
function pesachSVG(li){let h=TTL(R("She made it before Pesach – may he use it after Pesach?","עשתה לפני הפסח – מה לאחר הפסח?","זי האט עס געמאכט פאר פסח – מעג ער נאך פסח?"),li);
 const x0=X(40,li),xP=X(300,li),x1=X(490,li);
 const row=(y,q,after,c,res)=>{h+=T(260,y,L(q,li),{fs:fs(L(q,li),14.5,48),c:BL,fw:800});
  h+=`<rect x="${Math.min(x0,xP)}" y="${y+14}" width="${Math.abs(xP-x0)}" height="20" rx="4" fill="${RD}" fill-opacity=".55"/>`;
  h+=`<rect x="${Math.min(xP,x1)}" y="${y+14}" width="${Math.abs(x1-xP)}" height="20" rx="4" fill="${c}" fill-opacity=".55"/>`;
  h+=T((x0+xP)/2,y+29,L(R("forbidden","אסור","אסור"),li),{fs:12,c:"#fff",fw:900})+T((xP+x1)/2,y+29,L(after,li),{fs:12,c:"#fff",fw:900});
  h+=T(260,y+56,L(res,li),{fs:13.5,c,fw:800})};
 h+=LN(xP,126,xP,154,GD,3)+LN(xP,226,xP,254,GD,3)+T(xP,80,L(R("Pesach","פסח","פסח"),li),{fs:15,c:"#7a5a00",fw:900})+T(xP,96,"⬇",{fs:14,c:GD});
 row(116,R("“What you make – I won't eat until Pesach”","״שאת עושה איני אוכל עד הפסח״","״וואס דו מאכסט – עס איך נישט ביז פסח״"),R("permitted","מותר","מותר"),G,R("he meant: until Pesach only","עד הפסח בלבד","ער האט געמיינט: נאר ביז פסח"));
 row(216,R("“What you make until Pesach – I won't eat”","״שאת עושה עד הפסח איני אוכל״","״וואס דו מאכסט ביז פסח – עס איך נישט״"),R("forbidden","אסור","אסור"),RD,R("whatever she made before Pesach – forbidden forever","מה שעשתה עד הפסח – אסור לעולם","וואס זי האט געמאכט ביז פסח – אסור אויף אייביג"));
 return SV(h,312)}

// 8:1
function thisSVG(li){let h=TTL(R("“Konam wine – this …” – until when?","קונם יין שאני טועם … זה","״קונם וויין – דאס …״ – ביז ווען?"),li);
 const rows=[[R("this day","היום","היינט"),R("until dark","עד שתחשך","ביז נאכט"),null],[R("this week","שבת זו","די וואך"),R("to the end of the week","כל השבוע","ביזן סוף וואך"),[R("Shabbos – forbidden","השבת – אסורה","שבת – אסור"),RD]],[R("this month","חודש זה","דער חודש"),R("to the end of the month","כל החודש","ביזן סוף חודש"),[R("Rosh Chodesh after – permitted","ראש חודש להבא – מותר","ראש חודש דערנאך – מותר"),G]],[R("this year","שנה זו","דאס יאר"),R("to the end of the year","כל השנה","ביזן סוף יאר"),[R("Rosh Hashanah after – permitted","ראש השנה – מותר","ראש השנה דערנאך – מותר"),G]]];
 rows.forEach((r,i)=>{const y=58+i*62;h+=BOX(14,y,492,52,i%2?GD:BL,.06,10);
  h+=T(X(70,li),y+32,L(r[0],li),{fs:15,c:BL,fw:900});
  h+=`<rect x="${X(130,li,150)}" y="${y+18}" width="150" height="18" rx="4" fill="${RD}" fill-opacity=".5"/>`+T(X(205,li),y+31,L(r[1],li),{fs:11.5,c:"#fff",fw:900});
  if(r[2])h+=T(X(400,li),y+32,L(r[2][0],li),{fs:fs(L(r[2][0],li),13,24),c:r[2][1],fw:800})});
 h+=BOX(14,310,492,44,G,.08,10)+T(260,338,L(R("“One day / one month …” – a full span from this moment","יום אחד, חודש אחד – מיום ליום","״איין טאג / איין חודש״ – א פולע צייט פון יעצט"),li),{fs:14,c:G,fw:800});
 return SV(h,366)}

// 9:7
function chainSVG(li){let h=TTL(R("“This one, and this one …” – one was released","לזה ולזה – הותר אחד מהן","״דעם, און דעם …״ – איינער איז מותר געווארן"),li);
 const rows=[[R("the first released","הותר הראשון","דער ערשטער"),0,[1,1,1,1]],[R("the middle released","הותר האמצעי","דער מיטלסטער"),1,[0,1,1,1]],[R("the last released","הותר האחרון","דער לעצטער"),3,[0,0,0,1]]];
 rows.forEach((r,i)=>{const y=74+i*92;h+=T(X(70,li),y+40,L(r[0],li),{fs:13.5,c:BL,fw:900});
  for(let k=0;k<4;k++){const x=X(170+k*90,li);const free=r[2][k];if(k<3)h+=LN(x+(li?-16:16),y+38,X(170+(k+1)*90,li)+(li?16:-16),y+38,"#999",3,"4 3");
   h+=PER(x,y+30,free?G:RD)+(k===r[1]?T(x,y+4,"⬇",{fs:16,c:GD}):"")+T(x,y+70,L(free?R("permitted","מותר","מותר"):R("forbidden","אסור","אסור"),li),{fs:12,c:free?G:RD,fw:800})}
  if(i===1){} });
 h+=T(260,356,L(R("Each depends on the one before it – “this one is like the first”","כל אחד תלוי בקודמו – ״הרי זה כראשון״","יעדער הענגט אין דעם פריערדיגן – ״דער איז ווי דער ערשטער״"),li),{fs:13,c:GR,fw:800});
 return SV(h,370)}

// 10:8
function annulDaySVG(li){let h=TTL(R("A father or husband annuls only on the day he hears","הפרת נדרים – כל היום","א טאטע אדער מאן איז מפר נאר דעם טאג ווען ער הערט"),li);
 const x0=X(40,li),x1=X(480,li),w=Math.abs(x1-x0),xs=Math.min(x0,x1);
 h+=T(X(40,li),66,L(R("Friday night","ליל שבת","פרייטאג צו נאכט"),li),{fs:13,c:GR,fw:800,a:li?"end":"start"})+T(X(480,li),66,L(R("Shabbos – dark","מוצאי שבת","שבת – נאכט"),li),{fs:13,c:GR,fw:800,a:li?"start":"end"});
 const row=(y,from,lab,res,c)=>{h+=`<rect x="${xs}" y="${y}" width="${w}" height="24" rx="5" fill="#eceff1" stroke="#b0bec5"/>`;
  const fx=X(40+from*440,li);h+=`<rect x="${Math.min(fx,x1)}" y="${y}" width="${Math.abs(x1-fx)}" height="24" rx="5" fill="${c}" fill-opacity=".55"/>`;
  h+=T(fx,y-8,(from<.5?"⬇ "+L(lab,li):L(lab,li)+" ⬇"),{fs:13,c:BL,fw:800,a:from<.5?(li?"end":"start"):(li?"start":"end")});h+=T(260,y+48,L(res,li),{fs:14,c,fw:800})};
 row(100,0,R("she vowed at nightfall","נדרה בלילי שבת","זי האט נודר געווען ביי נאכט"),R("he may annul all night and all day","מפר בלילי שבת וביום השבת","ער קען מפר זיין די גאנצע נאכט און טאג"),G);
 row(196,.93,R("she vowed just before dark","נדרה עם חשיכה","פונקט פאר נאכט"),R("he must annul before it gets dark","מפר עד שלא תחשך","ער מוז מפר זיין פאר עס ווערט נאכט"),RD);
 h+=T(260,290,L(R("Once dark falls and he didn't annul – he no longer can","חשכה ולא הפר – אינו יכול להפר","ווען עס ווערט נאכט און ער האט נישט מפר געווען – קען ער שוין נישט"),li),{fs:13,c:GR,fw:800});
 return SV(h,306)}

const map={
 "2-2":[R("Neder vs. oath","נדר ושבועה","נדר און שבועה"),nederShevuaSVG],
 "2-4":[R("Galil and Yehuda","גליל ויהודה","גליל און יהודה"),galilSVG],
 "3-1":[R("Four vows that were permitted","ארבעה נדרים שהתירו","פיר נדרים וואס מ׳האט מתיר געווען"),fourVowsSVG],
 "3-6":[R("Who is included","מי בכלל","ווער איז אריינגערעכנט"),seaSVG],
 "3-8":[R("“The black-haired”","שחורי הראש","״די שווארץ-הארישע״"),blackHairSVG],
 "4-1":[R("Benefit vs. food","הנאה ומאכל","הנאה און עסן"),benefitFoodSVG],
 "4-7":[R("Through a storekeeper","על ידי החנוני","דורך דעם קרעמער"),storeSVG],
 "5-1":[R("A shared courtyard","חצר השותפין","א שותפות׳דיגער הויף"),courtSVG],
 "7-5":[R("City, ibbur, techum","עיר, עיבור, תחום","שטאט, עיבור, תחום"),citySVG],
 "7-8":[R("Before and after Pesach","לפני הפסח ואחריו","פאר און נאך פסח"),pesachSVG],
 "8-1":[R("“This day / week / month / year”","היום, שבת זו, חודש זה, שנה זו","״היינט / די וואך / דער חודש / דאס יאר״"),thisSVG],
 "9-7":[R("A chain of vows","נדרים תלויים זה בזה","א קייט פון נדרים"),chainSVG],
 "10-8":[R("Only on the day he hears","כל היום","נאר דעם טאג"),annulDaySVG]};
(window.PX.nedarim||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach((Lg,li)=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
window.NEDPIC=map;
})();

// added Dec 21 – more pictures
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
// 5:4 – "I am cherem to you"
function cheremSVG(li){let h=TTL(R("“Cherem” – who becomes forbidden?","חרם – מי נאסר?","חרם – ווער ווערט אסור?"),li);
 const rows=[[R("“I am cherem to you”","״הריני עליך חרם״","׳איך בין חרם אויף דיר׳"),[0,1]],[R("“You are cherem to me”","״הרי את עלי חרם״","׳דו ביסט חרם אויף מיר׳"),[1,0]],[R("both said it","שניהם אמרו","ביידע האבן געזאגט"),[1,1]]];
 h+=T(X(130,li),70,L(R("the one who vowed","הנודר","דער נודר"),li),{fs:13,c:BL,fw:800})+T(X(390,li),70,L(R("the other","חבירו","דער אנדערער"),li),{fs:13,c:GD,fw:800});
 rows.forEach((r,i)=>{const y=86+i*92;h+=BOX(18,y,484,80,GR,.04,12)+T(260,y+22,L(r[0],li),{fs:14,c:"#37474f",fw:800});
  const a=X(130,li),b=X(390,li);h+=P(a,y+50,BL,null,li)+P(b,y+50,GD,null,li);
  h+=(r[1][0]?T(a+(li?-62:62),y+58,L(R("forbidden","אסור","אסור"),li),{fs:14,c:RD,fw:900}):T(a+(li?-62:62),y+58,L(R("permitted","מותר","מותר"),li),{fs:14,c:G,fw:900}));
  h+=(r[1][1]?T(b+(li?62:-62),y+58,L(R("forbidden","אסור","אסור"),li),{fs:14,c:RD,fw:900}):T(b+(li?62:-62),y+58,L(R("permitted","מותר","מותר"),li),{fs:14,c:G,fw:900}));});
 h+=T(260,374,L(R("The one the cherem is 'to' – is forbidden to benefit from the other","מי שהחרם עליו – אסור ליהנות מחבירו","אויף וועמען דער חרם איז – דער טאר נישט הנאה האבן פון יענעם"),li),{fs:13,c:BL,fw:800});
 return SV(h,388)}
// 7:4 – house and upper floor
function upperSVG(li){let h=TTL(R("Vowed from “the house” – what about the upper floor?","נדר מן הבית – מה בעלייה?","א נדר פון ׳דאס הויז׳ – וואס מיט דעם אויבערשטן שטאק?"),li);
 const x=X(30,li,200);
 h+=`<path d="M${x-10} 104 L${x+100} 62 L${x+210} 104Z" fill="#bcaaa4" stroke="#5d4037" stroke-width="2.5"/><rect x="${x}" y="104" width="200" height="80" fill="${GD}" fill-opacity=".18" stroke="${GD}" stroke-width="2.5"/><rect x="${x}" y="184" width="200" height="90" fill="${BL}" fill-opacity=".14" stroke="${BL}" stroke-width="2.5"/>`;
 h+=T(x+100,150,L(R("upper floor","עלייה","אויבערשטער שטאק"),li),{fs:15,c:"#5d4300",fw:800})+T(x+100,236,L(R("house","בית","הויז"),li),{fs:15,c:BL,fw:800});
 const bx=X(260,li,240);
 h+=BOX(bx,70,240,120,BL,.06,12)+T(bx+120,96,L(R("Vowed from the house:","נדר מן הבית:","א נדר פון הויז:"),li),{fs:14,c:BL,fw:900})+T(bx+120,128,L(R("Chachamim: the upper floor too ✓","חכמים: אף העלייה ✓","חכמים: אויך דער אויבערשטער שטאק ✓"),li),{fs:13,c:G,fw:800})+T(bx+120,156,L(R("Rabbi Meir: upper floor permitted","רבי מאיר: העלייה מותרת","רבי מאיר: אויבן איז מותר"),li),{fs:13,c:GR,fw:700});
 h+=BOX(bx,206,240,68,GD,.07,12)+T(bx+120,232,L(R("Vowed from the upper floor:","נדר מן העלייה:","א נדר פון אויבערשטן שטאק:"),li),{fs:14,c:"#5d4300",fw:900})+T(bx+120,258,L(R("the house is permitted","הבית מותר","דאס הויז איז מותר"),li),{fs:13,c:G,fw:800});
 return SV(h,290)}
// 8:2 – until Pesach
function pesachUntilSVG(li){let h=TTL(R("“Until Pesach” – until when?","״עד הפסח״ – עד מתי?","׳ביז פסח׳ – ביז ווען?"),li);
 const x0=X(60,li),x1=X(300,li),x2=X(440,li),w=Math.abs(x2-x1);
 h+=`<rect x="${Math.min(x1,x2)}" y="70" width="${w}" height="34" rx="6" fill="${GD}" fill-opacity=".25" stroke="${GD}" stroke-width="2"/>`+T((x1+x2)/2,93,L(R("Pesach","פסח","פסח"),li),{fs:15,c:"#5d4300",fw:900});
 h+=LN(X(30,li),116,X(490,li),116,"#90a4ae",2);
 const bar=(y,end,c,lab)=>{h+=`<rect x="${Math.min(x0,end)}" y="${y}" width="${Math.abs(end-x0)}" height="20" rx="5" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="1.8"/>`+T(X(36,li),y-6,L(lab,li),{fs:13,c,fw:800,a:li?"end":"start"})};
 bar(150,x1,RD,R("“until Pesach” – forbidden until it arrives","״עד הפסח״ – עד שיגיע","׳ביז פסח׳ – אסור ביז עס קומט"));
 bar(208,x2,RD,R("“until it will be Pesach” – until it ends","״עד שיהא הפסח״ – עד שיצא","׳ביז עס וועט זיין פסח׳ – ביז עס גייט אוועק"));
 h+=BOX(18,246,484,64,BL,.06,10)+T(260,268,L(R("“Until before Pesach”:","״עד לפני הפסח״:","׳ביז פאר פסח׳:"),li),{fs:14,c:BL,fw:900})+T(260,294,L(R("Rabbi Yose: until it ends ✓ · Rabbi Meir: until it arrives","רבי יוסי: עד שיצא ✓ · רבי מאיר: עד שיגיע","רבי יוסי: ביז עס גייט אוועק ✓ · רבי מאיר: ביז עס קומט"),li),{fs:13,c:BL,fw:700});
 return SV(h,324)}
// 10:1 – father and husband
function bothSVG(li){let h=TTL(R("A naarah, an arusah – father and arus annul together","נערה המאורסה – אביה ובעלה מפירין","א נערה אן ארוסה – דער טאטע און דער ארוס זענען מפר צוזאמען"),li);
 h+=T(X(150,li),74,L(R("father","אב","טאטע"),li),{fs:15,c:BL,fw:900})+T(X(270,li),74,L(R("husband (arus)","בעל (ארוס)","ארוס"),li),{fs:15,c:GD,fw:900})+T(X(420,li),74,L(R("her vow","הנדר","דער נדר"),li),{fs:15,c:GR,fw:900});
 const rows=[[1,1,1],[1,0,0],[0,1,0]];
 rows.forEach((r,i)=>{const y=86+i*72;h+=BOX(18,y,484,60,r[2]?G:RD,.05,10);
  h+=(r[0]?T(X(150,li),y+38,L(R("annulled","הפר","מפר"),li),{fs:14,c:G,fw:800}):T(X(150,li),y+38,L(R("didn't","לא הפר","נישט"),li),{fs:14,c:GR,fw:800}));
  h+=(r[1]?T(X(270,li),y+38,L(R("annulled","הפר","מפר"),li),{fs:14,c:G,fw:800}):T(X(270,li),y+38,L(R("didn't","לא הפר","נישט"),li),{fs:14,c:GR,fw:800}));
  h+=DOC(X(392,li),y+30,.8,r[2]?G:RD)+T(X(450,li),y+38,L(r[2]?R("annulled","מופר","מופר"):R("stands","קיים","בלייבט"),li),{fs:15,c:r[2]?G:RD,fw:900});});
 h+=T(260,326,L(R("Only when both annul is the vow annulled","רק כשהפירו שניהם – מופר","נאר ווען ביידע זענען מפר – איז עס מופר"),li),{fs:14,c:BL,fw:800});
 return SV(h,342)}
ADD({"5-4":[R("Who is cherem?","הריני עליך חרם","ווער איז חרם?"),cheremSVG],"7-4":[R("House and upper floor","בית ועלייה","הויז און אויבערשטער שטאק"),upperSVG],"8-2":[R("Until Pesach","עד הפסח","ביז פסח"),pesachUntilSVG],"10-1":[R("Both annul","שניהם מפירין","ביידע זענען מפר"),bothSVG]},"nedarim");
})();

// added Dec 21 (2) – more pictures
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
// 4:5 – the field and its overhanging fruit
function shmitaSVG(li){let h=TTL(R("His friend's field – enter? eat the overhanging fruit?","שדה חבירו – יורד? אוכל הנוטות?","זיין חבר׳ס פעלד – אריינגיין? עסן די פירות וואס הענגען ארויס?"),li);
 const cx=[X(250,li,120),X(380,li,120)];
 h+=T(cx[0]+60,72,L(R("before Shemitah","שלא בשביעית","פאר שמיטה"),li),{fs:14,c:BL,fw:900})+T(cx[1]+60,72,L(R("in Shemitah","בשביעית","אין שמיטה"),li),{fs:14,c:G,fw:900});
 const rows=[[R("forbidden from all benefit","מודר הנאה","אסור אין הנאה"),[[0,0],[0,1]]],[R("forbidden from food","מודר מאכל","אסור אין עסן"),[[1,0],[1,1]]]];
 const ic=(x,y,ok,lab)=>(ok?OK(x,y+8):NO(x,y+8))+T(x,y+30,L(lab,li),{fs:12,c:ok?G:RD,fw:800});
 rows.forEach((r,i)=>{const y=86+i*110;h+=BOX(18,y,484,98,i?GD:BL,.05,12);
  h+=T(X(30,li),y+54,L(r[0],li),{fs:14,c:"#37474f",fw:900,a:li?"end":"start"});
  r[1].forEach((c,j)=>{const x=cx[j];h+=`<rect x="${x}" y="${y+10}" width="120" height="78" rx="8" fill="#fff" stroke="#cfd8dc"/>`+ic(x+32,y+34,c[0],R("enter","יורד","אריין"))+ic(x+88,y+34,c[1],R("eat","אוכל","עסן"))});});
 h+=BOX(18,312,484,44,G,.08,10)+T(260,339,L(R("In Shemitah the fruit is hefker – but the land is still his","בשביעית הפירות הפקר – אבל הקרקע לא","אין שמיטה זענען די פירות הפקר – אבער די ערד נישט"),li),{fs:14,c:G,fw:800});
 return SV(h,370)}
// 10:2 – father or husband stronger
function strongSVG(li){let h=TTL(R("Father or husband – who is stronger?","כח האב וכח הבעל","דער טאטע אדער דער ארוס – ווער איז שטארקער?"),li);
 const rows=[[R("The father died","מת האב","דער טאטע איז נפטר געווארן"),[null,0],R("the husband cannot annul alone","אין הבעל מפר לבדו","דער ארוס קען נישט אליין מפר זיין")],
             [R("The husband died","מת הבעל","דער ארוס איז נפטר געווארן"),[1,null],R("the father annuls alone","האב מפר לבדו","דער טאטע איז אליין מפר")],
             [R("She became a bogeres","בגרה","זי איז געווארן א בוגרת"),[0,1],R("the husband annuls, the father does not","הבעל מפר, ולא האב","דער מאן איז מפר, נישט דער טאטע")]];
 h+=T(X(310,li),70,L(R("father","אב","טאטע"),li),{fs:14,c:BL,fw:900})+T(X(420,li),70,L(R("husband","בעל","מאן"),li),{fs:14,c:GD,fw:900});
 rows.forEach((r,i)=>{const y=82+i*92;h+=BOX(18,y,484,80,GR,.04,12)+T(X(30,li),y+30,L(r[0],li),{fs:15,c:"#37474f",fw:900,a:li?"end":"start"})+T(X(30,li),y+58,L(r[2],li),{fs:fs(L(r[2],li),12,30),c:BL,fw:700,a:li?"end":"start"});
  [[X(310,li),BL],[X(420,li),GD]].forEach(([x,c],k)=>{const v=r[1][k];h+=v===null?T(x,y+46,"—",{fs:20,c:"#bbb"}):P(x,y+38,c,null,li)+(v?OK(x+(li?-26:26),y+60):NO(x+(li?-26:26),y+60))});});
 return SV(h,364)}
// 11:9 – by the time of the vow
function timeSVG(li){let h=TTL(R("Widow or divorcee – we go by the time of the vow","אלמנה וגרושה – לפי שעת הנדר","אלמנה און גרושה – לויט ווען זי האט געמאכט דעם נדר"),li);
 const rows=[[R("vowed before marriage → then married","נדרה פנויה → ונישאת","נודר געווען פאר דער חתונה → דערנאך חתונה געהאט"),R("cannot annul","אינו יכול להפר","קען נישט מפר זיין"),RD],
             [R("vowed while married → widowed / divorced","נדרה תחת בעלה → נתאלמנה / נתגרשה","נודר געווען ביים מאן → אלמנה / גרושה"),R("the vow was annulled – it stays annulled","הופר – מופר","מפר געווען – בלייבט מופר"),G],
             [R("divorced and remarried the same day","נתגרשה והחזירה בו ביום","גרושה און צוריק חתונה געהאט דעם זעלבן טאג"),R("cannot annul","אינו יכול להפר","קען נישט מפר זיין"),RD]];
 rows.forEach((r,i)=>{const y=62+i*90;h+=BOX(18,y,484,78,r[2],.06,12)+DOC(X(52,li),y+38,.9,r[2])+T(X(84,li),y+32,L(r[0],li),{fs:fs(L(r[0],li),13,46),c:"#37474f",fw:800,a:li?"end":"start"})+T(X(84,li),y+60,L(r[1],li),{fs:14,c:r[2],fw:900,a:li?"end":"start"})});
 h+=BOX(18,338,484,44,BL,.07,10)+T(260,365,L(R("Once she was on her own for even a moment – no annulment","כיון שיצתה לרשות עצמה שעה אחת – אינו יכול להפר","ווי באלד זי איז געווען אויף איר אייגענע רשות אפילו א רגע – קען מען נישט מפר זיין"),li),{fs:fs(L(R("Once she was on her own for even a moment – no annulment","כיון שיצתה לרשות עצמה שעה אחת – אינו יכול להפר","ווי באלד זי איז געווען אויף איר אייגענע רשות אפילו א רגע – קען מען נישט מפר זיין"),li),13,64),c:BL,fw:800});
 return SV(h,396)}
ADD({"4-5":[R("The field in Shemitah","השדה בשביעית","דאס פעלד אין שמיטה"),shmitaSVG],"10-2":[R("Father or husband","כח האב וכח הבעל","טאטע אדער מאן"),strongSVG],"11-9":[R("By the time of the vow","לפי שעת הנדר","לויט דער צייט פון נדר"),timeSVG]},"nedarim");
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
// 8:4 – until summer / harvest
function summerSVG(li){let h=TTL(R("“Until summer”, “until the harvest” – until when?","עד הקיץ, עד הקציר","׳ביז זומער׳, ׳ביז דער שניט׳ – ביז ווען?"),li);
 const BASKET=(x,y)=>`<path d="M${x-28} ${y-6} L${x+28} ${y-6} L${x+20} ${y+22} L${x-20} ${y+22}Z" fill="#d7a86e" stroke="#8d6e63" stroke-width="2.5"/>${[-14,0,14].map(d=>`<circle cx="${x+d}" cy="${y-12}" r="8" fill="#7b1fa2" fill-opacity=".75"/>`).join("")}`;
 const MATS=(x,y)=>[0,1,2].map(k=>`<rect x="${x-30}" y="${y-14+k*10}" width="60" height="8" rx="3" fill="#bcaaa4" stroke="#5d4037" stroke-width="1.5"/>`).join("")+`<path d="M${x-36} ${y+22} Q${x} ${y+34} ${x+36} ${y+22}" fill="none" stroke="#5d4037" stroke-width="2"/>`;
 const WHEAT=(x,y)=>[-12,0,12].map(d=>`<line x1="${x+d}" y1="${y+24}" x2="${x+d*.6}" y2="${y-14}" stroke="#c9a227" stroke-width="3"/><ellipse cx="${x+d*.6}" cy="${y-20}" rx="5" ry="10" fill="#e6c04a" stroke="#b8860b"/>`).join("");
 const rows=[[R("“until summer”","״עד הקיץ״","׳ביז זומער׳"),R("until people bring figs in baskets","עד שיתחילו להכניס בכלכלות","ביז מ׳הייבט אן אריינברענגען פייגן אין קערב"),BASKET],[R("“until summer passes”","״עד שיעבור הקיץ״","׳ביז דער זומער גייט אוועק׳"),R("until the drying mats are folded","עד שיקפלו המקצועות","ביז מ׳לייגט צוזאמען די מאטעס וואס מ׳טריקנט אויף זיי פייגן"),MATS],[R("“until the harvest”","״עד הקציר״","׳ביז דער שניט׳"),R("until the wheat harvest begins","עד שיתחיל קציר החטים","ביז מ׳הייבט אן שניידן דעם ווייץ"),WHEAT]];
 rows.forEach((r,i)=>{const y=58+i*86;h+=BOX(18,y,484,76,i==2?GD:BL,.05,12)+r[2](X(70,li),y+40)+T(X(124,li),y+32,L(r[0],li),{fs:15,c:BL,fw:900,a:li?"end":"start"})+T(X(124,li),y+58,L(r[1],li),{fs:fs(L(r[1],li),13,46),c:"#37474f",fw:700,a:li?"end":"start"})});
 h+=T(260,334,L(R("It depends on the place he vowed – mountain or valley","הכל לפי מקום שנדר – הר או בקעה","עס גייט לויטן ארט וואו ער האט געמאכט דעם נדר – בארג אדער טאל"),li),{fs:13,c:GR,fw:800});
 return SV(h,348)}
ADD({"8-4":[R("Summer and harvest","הקיץ והקציר","זומער און שניט"),summerSVG]},"nedarim");
})();

// Dec 21 – swap small emoji icons inside drawings for drawn icons
(function(){
const MAS="nedarim";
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
