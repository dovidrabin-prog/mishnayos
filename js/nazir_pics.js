// Nazir – pictures (Bartenura-based, our own drawings and wording).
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
const PER=(x,y,c)=>`<circle cx="${x}" cy="${y-8}" r="11" fill="#ffe0bd" stroke="${c}" stroke-width="2.2"/><path d="M${x-15} ${y+22} Q${x} ${y-2} ${x+15} ${y+22}Z" fill="${c}" fill-opacity=".8"/>`;
// horizontal timeline: segs=[[days,color,label],...], total = sum days; drawn from left (en) or right (he/yi)
const TLB=(li,y,segs,x0=40,W=440,h=26)=>{const tot=segs.reduce((a,s)=>a+s[0],0);let p=0,out="";
 segs.forEach(s=>{const w=W*s[0]/tot,x=X(x0+p,li,w);out+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${s[1]}" fill-opacity=".6" stroke="#fff" stroke-width="1.5"/>`;
  if(s[2])out+=T(x+w/2,y+h/2+5,s[2],{fs:12,c:"#fff",fw:900});p+=w});return out};
const MARK=(li,x0,W,frac,y1,y2,lab,c=GD)=>{const x=X(x0+W*frac,li);return LN(x,y1,x,y2,c,2.5)+T(x,y1-6,lab,{fs:12,c,fw:900})};
const GRAPE=(x,y)=>`<g transform="translate(${x},${y})">${[[0,0],[-8,-12],[8,-12],[-16,-24],[0,-24],[16,-24]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#7b1fa2" fill-opacity=".85"/>`).join("")}<path d="M0 -30 L2 -40" stroke="${G}" stroke-width="3"/></g>`;
const RAZOR=(x,y)=>`<g transform="translate(${x},${y}) rotate(-25)"><rect x="-22" y="-6" width="30" height="12" rx="2" fill="#cfd8dc" stroke="#607d8b" stroke-width="2"/><rect x="8" y="-4" width="20" height="8" rx="3" fill="#8d6e63"/></g>`;
const GRAVE=(x,y)=>`<g transform="translate(${x},${y})"><path d="M-18 16 L-18 -8 Q0 -26 18 -8 L18 16Z" fill="#b0bec5" stroke="#607d8b" stroke-width="2"/><rect x="-26" y="16" width="52" height="6" fill="#8d6e63"/></g>`;

// 1:2
function shimshonSVG(li){let h=TTL(R("Nazir forever vs. a nazir like Shimshon","נזיר עולם ונזיר שמשון","א נזיר עולם און א נזיר שמשון"),li);
 const a=X(14,li,240),b=X(266,li,240);
 const col=(x,name,c,r1,r2)=>{h+=BOX(x,56,240,240,c,.07)+T(x+120,86,L(name,li),{fs:18,c,fw:900});
  const ix=li?x+200:x+40,tx=li?x+95:x+145;
  h+=RAZOR(ix,130)+T(tx,124,L(r1[0],li),{fs:13,c:GR,fw:800})+T(tx,146,L(r1[1],li),{fs:fs(L(r1[1],li),15,17),c:r1[2],fw:900});
  h+=GRAVE(ix,206)+T(tx,200,L(r2[0],li),{fs:13,c:GR,fw:800})+T(tx,222,L(r2[1],li),{fs:fs(L(r2[1],li),15,17),c:r2[2],fw:900});
  h+=T(x+120,276,L(r2[3],li),{fs:12.5,c:GR})};
 col(a,R("Nazir forever","נזיר עולם","נזיר עולם"),BL,[R("hair too heavy","הכביד שערו","די האר צו שווער"),R("trims every 12 months","מיקל בתער","שערט יעדע 12 חדשים"),G],[R("became tamei","נטמא","געווארן טמא"),R("brings a korban","מביא קרבן טומאה","ברענגט א קרבן"),RD,R("(like Avshalom)","(כאבשלום)","(ווי אבשלום)")]);
 col(b,R("Nazir Shimshon","נזיר שמשון","נזיר שמשון"),GD,[R("hair too heavy","הכביד שערו","די האר צו שווער"),R("may never cut","אינו מיקל","טאר קיינמאל נישט שערן"),RD],[R("tumah of the dead","טומאת מת","טומאת מת"),R("no korban – even allowed","אין קרבן – ומותר","קיין קרבן (ער מעג)"),G,R("(Shimshon became tamei to the dead)","(שמשון היה מטמא למתים)","(שמשון האט זיך מטמא געווען)")]);
 return SV(h,310)}

// 1:3
function thirtySVG(li){let h=TTL(R("How long is the nezirus?","כמה ימים נזיר?","וויפיל טעג איז ער א נזיר?"),li);
 const rows=[[R("“I am a nazir”","הריני נזיר","״איך בין א נזיר״"),[[30,BL,"30"]],R("30 days","שלשים יום","30 טעג")],
  [R("“one big nezirus” / “to the end of the world”","אחת גדולה / עד סוף העולם","״איין גרויסע״ / ״ביז סוף וועלט״"),[[30,BL,"30"]],R("still 30 days","שלשים יום","אויך 30 טעג")],
  [R("“and one day” / “and an hour” / “one and a half”","ויום אחד / ושעה אחת / אחת ומחצה","״און איין טאג״ / ״און א שעה״ / ״אנדערהאלב״"),[[30,BL,"30"],[30,G,"30"]],R("two neziruyos – there is no nezirus under 30","נזיר שתים – אין נזירות פחות משלשים","צוויי נזירות – ס׳איז נישטא א נזירות קירצער ווי 30")],
  [R("“30 days and one hour”","שלשים יום ושעה אחת","״30 טעג און א שעה״"),[[31,GD,"31"]],R("31 days – one doesn't count hours","ל״א יום – אין נוזרין לשעות","31 טעג – מ׳ציילט נישט קיין שעות")]];
 rows.forEach((r,i)=>{const y=60+i*80;h+=T(260,y+12,L(r[0],li),{fs:fs(L(r[0],li),14,50),c:BL,fw:800});
  const tot=r[1].reduce((a,s)=>a+s[0],0);h+=TLB(li,y+22,r[1],40,440*tot/60);
  h+=T(260,y+68,L(r[2],li),{fs:13,c:GR,fw:800})});
 return SV(h,384)}

// 2:9
function sonOrderSVG(li){let h=TTL(R("His own nezirus and his son's – which first?","נזירות שלו ושל בנו – מה קודם?","זיין אייגענע נזירות און דעם זונס – וואס ערשט?"),li);
 const row=(y,q,segs,res)=>{h+=T(260,y,L(q,li),{fs:fs(L(q,li),14,52),c:BL,fw:800});h+=TLB(li,y+12,segs,40,440,28);h+=T(260,y+62,L(res,li),{fs:13,c:GR,fw:800})};
 const MINE=L(R("his","שלו","זיינס"),li),SON=L(R("son's","של בנו","דעם זונס"),li),MINE2=L(R("rest of his","השלמת שלו","די רעשט"),li);
 row(70,R("“A nazir, and a nazir when I have a son”","הריני נזיר ונזיר כשיהיה לי בן","״א נזיר, און א נזיר ווען איך וועל האבן א זון״"),[[30,BL,MINE],[30,GD,SON]],R("the son is born mid-way: finish his own, then the son's","משלים את שלו, ואחר כך של בנו","דער זון ווערט געבוירן אינמיטן: ער ענדיגט זיינס, דערנאך דעם זונס"));
 row(180,R("“A nazir when I have a son, and a nazir”","הריני נזיר כשיהיה לי בן ונזיר","״א נזיר ווען איך וועל האבן א זון, און א נזיר״"),[[12,BL,MINE],[30,GD,SON],[18,BL,MINE2]],R("the son's comes first: he pauses his own, counts the son's, then finishes","מניח את שלו, מונה של בנו, ומשלים","דעם זונס קומט פריער: ער הערט אויף, ציילט דעם זונס, און ענדיגט"));
 return SV(h,272)}

// 2:10
function hundredSVG(li){let h=TTL(R("“A nazir when I have a son – and a nazir 100 days”","הריני נזיר לכשיהיה לי בן, ונזיר מאה יום","״א נזיר ווען איך וועל האבן א זון, און א נזיר 100 טעג״"),li);
 const row=(y,before,lab,res,c)=>{h+=TLB(li,y,[[before,BL,""+before],[30,GD,L(R("son's","בנו","זונס"),li)],[100-before,BL,""+(100-before)]],40,440,28);
  h+=T(260,y+52,L(lab,li),{fs:13.5,c:BL,fw:800})+T(260,y+74,L(res,li),{fs:13.5,c,fw:900})};
 row(66,70,R("son born after 70 days → 30 left after the son's shaving","נולד בן ביום שבעים – נשארו שלשים","דער זון געבוירן נאך 70 טעג → 30 בלייבן"),R("loses nothing","לא הפסיד כלום","ער פארלירט גארנישט"),G);
 row(176,80,R("son born after 80 days → only 20 left","נולד ביום שמונים – נשארו עשרים","דער זון געבוירן נאך 80 טעג → נאר 20 בלייבן"),R("he loses the days beyond 70 – shavings must be 30 days apart","מפסיד מה שמנה יותר משבעים – אין תגלחת פחות משלשים","ער פארלירט די טעג איבער 70 – צווישן שערן מוזן זיין 30 טעג"),RD);
 return SV(h,272)}

// 3:2
function twoNezSVG(li){let h=TTL(R("Two neziruyos – when does he shave?","שתי נזירויות – מתי מגלח?","צוויי נזירות – ווען שערט ער זיך?"),li);
 h+=TLB(li,90,[[30,BL,"1"],[30,GD,"2"]],40,440,30);
 const m=(d,lab,c,y)=>{const x=X(40+440*d/60,li);h+=LN(x,y,x,124,c,2.5)+T(x,y-6,lab,{fs:13,c,fw:900})};
 m(30,L(R("day 30 – shaved","יום ל׳ – גילח","טאג 30 – געשוירן"),li),G,80);
 h+=T(X(40+440*59/60,li),150,L(R("day 59 – done","יום נ״ט – יצא","טאג 59 – יוצא"),li),{fs:13,c:G,fw:900});
 h+=LN(X(40+440*59/60,li),124,X(40+440*59/60,li),136,G,2.5);
 h+=BOX(20,176,480,74,GD,.07,10)+T(260,204,L(R("Rabbi Papayas' testimony: day 30 counts for both","עדות רבי פפייס: יום שלשים עולה לכאן ולכאן","רבי פפייס׳ס עדות: טאג 30 ציילט פאר ביידע"),li),{fs:14.5,c:"#7a5a00",fw:900})+T(260,230,L(R("(part of a day counts as a whole day)","(מקצת היום ככולו)","(א טייל פונעם טאג איז ווי דער גאנצער טאג)"),li),{fs:13,c:GR});
 return SV(h,262)}

// 3:6
function heleniSVG(li){let h=TTL(R("Queen Heleni – 21 years of nezirus","הילני המלכה – עשרים ואחת שנה","די מלכה הילני – 21 יאר נזירות"),li);
 h+=TLB(li,92,[[7,"#9e9e9e",L(R("7 – abroad","7 – בחו״ל","7 – אין חוץ לארץ"),li)],[7,BL,L(R("7 – in Eretz Yisroel","7 – בארץ","7 – אין ארץ ישראל"),li)],[7,GD,L(R("7 more","עוד 7","נאך 7"),li)]],30,460,34);
 h+=T(X(30+460*14/21,li),80,"⚠️",{fs:16})+T(X(30+460*14/21,li),66,L(R("became tamei","נטמאת","געווארן טמא"),li),{fs:12.5,c:RD,fw:900});
 h+=T(260,160,L(R("Beis Hillel: nezirus abroad doesn't count – start again in the Land","בית הלל: נזירות בחוץ לארץ אינה עולה – נזיר בתחילה","בית הלל: נזירות אין חוץ לארץ ציילט נישט – פון אנפאנג אין ארץ ישראל"),li),{fs:13,c:BL,fw:800});
 h+=T(260,186,L(R("Tamei on the last day – everything is cancelled, 7 more","נטמאה בסוף – סותר הכל","טמא אויפן לעצטן טאג – אלעס בטל, נאך 7"),li),{fs:13,c:RD,fw:800});
 h+=T(260,212,L(R("Rabbi Yehuda: only 14 years – tumah on the last day cancels just 30 days","רבי יהודה: ארבע עשרה שנה – אינו סותר אלא שלשים","רבי יהודה: נאר 14 יאר – טומאה אויפן לעצטן טאג מאכט בטל נאר 30 טעג"),li),{fs:12.5,c:GR});
 return SV(h,228)}

// 6:1
function threeSVG(li){let h=TTL(R("Three things forbidden to a nazir","שלשה מינין אסורין בנזיר","דריי זאכן אסור פאר א נזיר"),li);
 const a=[[R("tumah of the dead","הטומאה","טומאת מת"),GRAVE,R("cancels all + a korban","סותר הכל + קרבן","מאכט בטל אלע טעג + קרבן")],[R("shaving","התגלחת","שערן"),RAZOR,R("cancels 30 days","סותר שלשים","מאכט בטל 30 טעג")],[R("anything from the vine","היוצא מן הגפן","יעדע זאך פון וויינשטאק"),GRAPE,R("cancels nothing – but no exception ever","אינו סותר – ולא הותר מכללו","מאכט נישט בטל – אבער קיינמאל נישט מותר")]];
 a.forEach((s,i)=>{const x=X(14+i*168,li,156);h+=BOX(x,56,156,190,[RD,BL,"#7b1fa2"][i],.07);
  h+=s[1](x+78,i===2?136:116)+T(x+78,176,L(s[0],li),{fs:fs(L(s[0],li),15,18),c:[RD,BL,"#7b1fa2"][i],fw:900});
  const t=L(s[2],li),k=t.indexOf(" – ");if(k>0){h+=T(x+78,204,t.slice(0,k),{fs:12,c:GR,fw:800})+T(x+78,222,t.slice(k+3),{fs:12,c:GR,fw:800})}else h+=T(x+78,212,t,{fs:fs(t,12,24),c:GR,fw:800})});
 h+=T(260,272,L(R("All vine products combine to a kezayis","כל היוצא מן הגפן מצטרפין לכזית","אלע זאכן פון וויינשטאק ווערן צוזאמגערעכנט צו א כזית"),li),{fs:13.5,c:"#7b1fa2",fw:800});
 return SV(h,286)}

// 6:7
function korbanosSVG(li){let h=TTL(R("A nazir's three korbanos at the end","קרבנות נזיר בתגלחת טהרה","די דריי קרבנות פון א נזיר ביים ענדיגן"),li);
 const a=[[R("chatas","חטאת","חטאת"),R("a ewe-lamb","כבשה","א שעפסל – נקבה"),RD],[R("olah","עולה","עולה"),R("a male lamb","כבש","א שעפסל – זכר"),BL],[R("shelamim","שלמים","שלמים"),R("a ram + loaves","איל + סל מצות","א ווידער + לחם"),G]];
 a.forEach((s,i)=>{const x=X(24+i*164,li,148);h+=BOX(x,58,148,128,s[2],.08)+T(x+74,96,"🐑",{fs:30})+T(x+74,138,L(s[0],li),{fs:17,c:s[2],fw:900})+T(x+74,164,L(s[1],li),{fs:13,c:GR,fw:800})});
 h+=T(260,214,L(R("Over which does he shave?","על איזה מגלח?","איבער וועלכן שערט ער זיך?"),li),{fs:15,c:BL,fw:900});
 const b=X(24,li,230),c=X(266,li,230);
 h+=BOX(b,228,230,60,G,.08,10)+T(b+115,252,L(R("Rabbi Yehuda ✓","רבי יהודה ✓","רבי יהודה ✓"),li),{fs:14,c:G,fw:900})+T(b+115,274,L(R("over the shelamim","על השלמים","איבער די שלמים"),li),{fs:13.5,c:GR,fw:800});
 h+=BOX(c,228,230,60,RD,.08,10)+T(c+115,252,L(R("Rabbi Elazar","רבי אלעזר","רבי אלעזר"),li),{fs:14,c:RD,fw:900})+T(c+115,274,L(R("over the chatas – it comes first","על החטאת – שהיא קודמת","איבער דער חטאת – זי קומט ערשט"),li),{fs:13.5,c:GR,fw:800});
 h+=T(260,312,L(R("Shaved over any one of the three – fulfilled","גילח על אחת משלשתן – יצא","געשוירן איבער איינעם פון די דריי – יוצא"),li),{fs:13,c:GD,fw:800});
 return SV(h,326)}

// 9:2
function caveSVG(li){let h=TTL(R("He immersed in a cave – and a body was found there","ירד לטבול במערה ונמצא מת","ער האט זיך געטובלט אין א הייל – און מ׳האט געפונען א מת"),li);
 const cave=(x,top,lab,res,c,sub)=>{h+=BOX(x,58,236,262,c,.05);
  h+=T(x+118,84,L(lab,li),{fs:14,c:"#37474f",fw:900});
  h+=`<path d="M${x+28} 100 L${x+28} 210 Q${x+118} 238 ${x+208} 210 L${x+208} 100Z" fill="#d7ccc8" stroke="${BR}" stroke-width="2.5"/>`;
  h+=`<path d="M${x+32} 126 L${x+32} 208 Q${x+118} 233 ${x+204} 208 L${x+204} 126Z" fill="${SEA}" fill-opacity=".35"/>`;
  h+=`<rect x="${x+88}" y="${top?119:206}" width="60" height="12" rx="6" fill="#37474f"/>`;
  h+=T(x+118,262,L(res,li),{fs:18,c,fw:900});L(sub,li).split(" | ").forEach((t,k)=>h+=T(x+118,288+k*20,t,{fs:fs(t,13,30),c:GR,fw:800}))};
 cave(X(14,li,236),1,R("floating on the water","צף על פי המערה","שווימט אויפן וואסער"),R("tamei","טמא","טמא"),RD,R("a known tumah | (people could have seen it)","טומאה ידועה | (אפשר שיראוה בני אדם)","א באקאנטע טומאה | (מ׳האט עס געקענט זען)"));
 cave(X(270,li,236),0,R("sunk in the floor – hidden","משוקע בקרקע המערה","איינגעזונקען אין דער ערד – באהאלטן"),R("tahor","טהור","טהור"),G,R("if he went in to cool off | to purify from tumas meis – tamei","ירד להקר – טהור | לטהר מטומאת מת – טמא","ער איז אריין זיך אפקילן | צו ווערן טהור פון טומאת מת – טמא"));
 h+=T(260,346,L(R("A presumption stays: tamei stays tamei, tahor stays tahor","חזקת טמא טמא, וחזקת טהור טהור","א חזקה בלייבט: א טמא בלייבט טמא, א טהור בלייבט טהור"),li),{fs:13.5,c:BL,fw:800});
 return SV(h,360)}

// 9:3
function gravesSVG(li){let h=TTL(R("He found bodies in a field – is it a cemetery?","המוצא מת – שכונת קברות?","ער האט געפונען מתים אין א פעלד – איז דאס א בית הקברות?"),li);
 const g=(x,y)=>`<rect x="${x-14}" y="${y-7}" width="28" height="14" rx="7" fill="#8d6e63"/>`;
 const a=X(14,li,236),b=X(270,li,236);
 h+=BOX(a,58,236,190,G,.06)+g(a+80,130)+g(a+156,130)+T(a+118,96,L(R("one or two","אחד או שנים","איינס אדער צוויי"),li),{fs:15,c:G,fw:900});
 h+=T(a+118,186,L(R("take them out with their soil","נוטלן ואת תבוסתן","מ׳נעמט זיי ארויס מיט דער ערד"),li),{fs:13,c:GR,fw:800})+T(a+118,210,L(R("the field stays tahor","השדה טהורה","דער פעלד בלייבט טהור"),li),{fs:13,c:G,fw:800});
 h+=BOX(b,58,236,190,RD,.06)+g(b+60,130)+g(b+118,130)+g(b+176,130)+T(b+118,96,L(R("three, 4–8 amos apart","שלשה, בין ד׳ לח׳ אמות","דריי, 4–8 אמות פונאנדער"),li),{fs:15,c:RD,fw:900});
 h+=LN(b+74,150,b+104,150,GR,1.5)+T(b+89,166,"4–8",{fs:11,c:GR});
 h+=T(b+118,192,L(R("a burial area","שכונת קברות","א בית הקברות"),li),{fs:13,c:RD,fw:900})+T(b+118,214,L(R("check 20 amos further","בודק הימנו ולהלן עשרים אמה","מ׳זוכט נאך 20 אמות ווייטער"),li),{fs:13,c:GR,fw:800});
 h+=T(260,276,L(R("Found one more at the end of 20 – check another 20","מצא אחד בסוף עשרים – בודק עוד עשרים","נאך איינס ביים סוף פון 20 – נאך 20 ווייטער"),li),{fs:13,c:BL,fw:800});
 return SV(h,290)}

const map={
 "1-2":[R("Nazir forever and nazir Shimshon","נזיר עולם ונזיר שמשון","נזיר עולם און נזיר שמשון"),shimshonSVG],
 "1-3":[R("How many days","כמה ימים","וויפיל טעג"),thirtySVG],
 "2-9":[R("Which comes first","מה קודם","וואס קומט ערשט"),sonOrderSVG],
 "2-10":[R("70 or more","שבעים או יותר","70 אדער מער"),hundredSVG],
 "3-2":[R("Two neziruyos","שתי נזירויות","צוויי נזירות"),twoNezSVG],
 "3-6":[R("Queen Heleni","הילני המלכה","די מלכה הילני"),heleniSVG],
 "6-1":[R("Three things","שלשה מינין","דריי זאכן"),threeSVG],
 "6-7":[R("The three korbanos","שלשה קרבנות","די דריי קרבנות"),korbanosSVG],
 "9-2":[R("The cave","המערה","די הייל"),caveSVG],
 "9-3":[R("Bodies found in a field","המוצא מת","מתים אין א פעלד"),gravesSVG]};
(window.PX.nazir||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach((Lg,li)=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
window.NAZPIC=map;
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
const DAYS=(y,n,mark,li)=>{let h="";const w=Math.min(15,460/n);for(let d=1;d<=n;d++){const x=X(30+(d-1)*w,li,w-2),m=mark[d];h+=`<rect x="${x}" y="${y}" width="${w-2}" height="22" rx="3" fill="${m?m:"#eceff1"}" fill-opacity="${m?.55:1}" stroke="#b0bec5" stroke-width=".8"/>`;if(d===1||d===30||d===31||d===n)h+=T(x+(w-2)/2,y+36,String(d),{fs:10,c:GR,fw:700})}return h};
// 3:1 – shaving day
function shaveDaySVG(li){let h=TTL(R("When does the nazir shave?","מתי מגלח?","ווען שערט זיך דער נזיר?"),li);
 const rows=[[R("“I am a nazir” (plain)","״הריני נזיר״ (סתם)","׳איך בין א נזיר׳ (סתם)"),R("shaved on day 30 – fulfilled","גילח ביום שלשים – יצא","געשוירן אויפן טאג 30 – יוצא"),G],
             [R("“a nazir thirty days”","״נזיר שלשים יום״","׳א נזיר דרייסיג טעג׳"),R("shaved on day 30 – not fulfilled","גילח ביום שלשים – לא יצא","געשוירן אויפן טאג 30 – נישט יוצא"),RD]];
 rows.forEach((r,i)=>{const y=60+i*126;h+=BOX(18,y,484,112,r[2],.05,12)+T(X(30,li),y+24,L(r[0],li),{fs:15,c:BL,fw:900,a:li?"end":"start"});
  h+=DAYS(y+38,31,{30:r[2],31:G},li)+T(X(30,li),y+98,L(r[1],li),{fs:14,c:r[2],fw:800,a:li?"end":"start"})+T(X(490,li),y+98,L(R("proper day: 31","מצותו: ביום ל״א","דער ריכטיגער טאג: 31"),li),{fs:13,c:G,fw:800,a:li?"start":"end"});});
 return SV(h,316)}
// 4:1 – "and I"
function andISVG(li){let h=TTL(R("“And I” – a chain of nezirim","״ואני״ – שרשרת נזירים","׳און איך׳ – א קייט פון נזירים"),li);
 const xs=[0,1,2,3].map(k=>X(80+k*120,li));
 const row=(y,rel)=>{xs.forEach((x,k)=>{h+=P(x,y,rel.includes(k)?G:BL,null,li)+T(x,y+36,k==0?L(R("“I am a nazir”","״הריני נזיר״","׳איך בין א נזיר׳"),li):L(R("“and I”","״ואני״","׳און איך׳"),li),{fs:12,c:GR,fw:700});if(k)h+=AR(xs[k-1]+(li?-24:24),y,x+(li?24:-24),y,"#90a4ae")})};
 h+=BOX(18,56,484,118,G,.05,12)+T(260,78,L(R("The first was released → all are released","הותר הראשון – הותרו כולן","דער ערשטער איז מותר געווארן → אלע זענען מותר"),li),{fs:14,c:G,fw:900});row(116,[0,1,2,3]);
 h+=BOX(18,186,484,118,BL,.05,12)+T(260,208,L(R("The last was released → only he; the others stay","הותר האחרון – הוא מותר, וכולן אסורין","דער לעצטער איז מותר געווארן → נאר ער; די אנדערע בלייבן"),li),{fs:14,c:BL,fw:900});row(246,[3]);
 h+=`<circle cx="${X(40,li)}" cy="326" r="7" fill="${G}" fill-opacity=".4" stroke="${G}"/>`+T(X(54,li),331,L(R("released","מותר","מותר"),li),{fs:12,c:G,fw:800,a:li?"end":"start"})+`<circle cx="${X(130,li)}" cy="326" r="7" fill="${BL}" fill-opacity=".3" stroke="${BL}"/>`+T(X(144,li),331,L(R("still a nazir","נשאר נזיר","בלייבט א נזיר"),li),{fs:12,c:BL,fw:800,a:li?"end":"start"});
 h+=T(X(350,li),331,L(R("Each 'and I' hangs on the one before him","כל אחד תלוי בזה שלפניו","יעדער ׳און איך׳ הענגט אויף דעם פאר אים"),li),{fs:12,c:GR,fw:800});
 return SV(h,342)}
// 6:6 – the shaving of tumah
function tumahDaysSVG(li){let h=TTL(R("A nazir who became tamei – the order of days","גילוח הטומאה – סדר הימים","א נזיר וואס איז טמא געווארן – דער סדר פון די טעג"),li);
 const w=56,ev={3:[R("sprinkling","הזאה","שפריצן"),SEA],7:[R("sprinkling + shaving","הזאה + גילוח","שפריצן + שערן"),SEA],8:[R("korbanos","קרבנות","קרבנות"),GD]};
 for(let d=1;d<=8;d++){const x=X(24+(d-1)*w+(d-1)*2,li,w),e=ev[d];h+=`<rect x="${x}" y="96" width="${w}" height="56" rx="8" fill="${e?e[1]:"#eceff1"}" fill-opacity="${e?.22:1}" stroke="${e?e[1]:"#b0bec5"}" stroke-width="${e?2.5:1}"/>`+T(x+w/2,130,String(d),{fs:20,c:e?e[1]:GR,fw:900});
  if(e){const lab=L(e[0],li);h+=LN(x+w/2,152,x+w/2,d==7?186:170,e[1],2)+T(x+w/2,d==7?202:186,lab,{fs:12,c:e[1],fw:800})}}
 h+=T(X(24,li),84,L(R("day","יום","טאג"),li),{fs:12,c:GR,a:li?"end":"start"});
 h+=BOX(18,222,484,88,BL,.06,12)+T(260,246,L(R("Shaved on day 8 – korbanos the same day?","גילח בשמיני – מביא קרבנותיו בו ביום?","געשוירן אויפן 8טן – ברענגט ער די קרבנות דעם זעלבן טאג?"),li),{fs:14,c:BL,fw:900});
 h+=T(260,272,L(R("Rabbi Akiva: yes ✓","רבי עקיבא: כן ✓","רבי עקיבא: יא ✓"),li),{fs:14,c:G,fw:800})+T(260,296,L(R("Rabbi Tarfon: no – the next day, like a metzora","רבי טרפון: למחר, כמצורע","רבי טרפון: ניין – דעם צווייטן טאג, ווי א מצורע"),li),{fs:13,c:GR,fw:700});
 return SV(h,324)}
// 1:6 – "from here to such-and-such place"
function roadSVG(li){let h=TTL(R("“A nazir from here to that place”","״מכאן ועד מקום פלוני״","׳א נזיר פון דא ביז יענעם ארט׳"),li);
 const a=X(50,li),b=X(470,li);
 h+=`<path d="M${a} 120 Q${(a+b)/2} 70 ${b} 120" fill="none" stroke="#a1887f" stroke-width="10" stroke-linecap="round"/><path d="M${a} 120 Q${(a+b)/2} 70 ${b} 120" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/>`;
 h+=P(a,150,BL,null,li)+T(a,192,L(R("here","מכאן","דא"),li),{fs:13,c:BL,fw:800})+`<rect x="${b-16}" y="128" width="32" height="26" fill="${GD}" fill-opacity=".3" stroke="${GD}" stroke-width="2"/>`+T(b,176,L(R("that place","מקום פלוני","יענער ארט"),li),{fs:13,c:"#5d4300",fw:800});
 h+=T(260,72,L(R("count the days of walking","אומדין כמה ימים","מ׳רעכנט וויפיל טעג צו גיין"),li),{fs:13,c:GR,fw:800});
 const rows=[[R("less than 30 days' walk","פחות משלשים יום","ווייניגער ווי 30 טעג"),R("nazir 30 days","נזיר שלשים יום","נזיר 30 טעג")],[R("30 days' walk or more","שלשים יום או יותר","30 טעג אדער מער"),R("nazir as many days as the walk","נזיר כמנין הימים","נזיר אזויפיל טעג ווי דער וועג")]];
 rows.forEach((r,i)=>{const y=212+i*58;h+=BOX(18,y,484,48,i?GD:BL,.06,10)+T(X(34,li),y+30,L(r[0],li),{fs:14,c:"#37474f",fw:800,a:li?"end":"start"})+T(X(486,li),y+30,L(r[1],li),{fs:14,c:i?"#5d4300":BL,fw:900,a:li?"start":"end"})});
 return SV(h,334)}
ADD({"3-1":[R("The shaving day","יום הגילוח","דער טאג פון שערן"),shaveDaySVG],"4-1":[R("“And I”","ואני","און איך"),andISVG],"6-6":[R("The days of tumah","ימי הטומאה","די טעג פון טומאה"),tumahDaysSVG],"1-6":[R("From here to there","מכאן ועד מקום פלוני","פון דא ביז דארט"),roadSVG]},"nazir");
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
const STRIP=(y,n,mark,lbl,li)=>{let h="";const w=Math.min(13,440/n);for(let d=1;d<=n;d++){const x=X(40+(d-1)*w,li,w-1.5),m=mark(d);h+=`<rect x="${x}" y="${y}" width="${w-1.5}" height="22" rx="2" fill="${m||"#eceff1"}" fill-opacity="${m?.6:1}" stroke="#b0bec5" stroke-width=".6"/>`;if(lbl.includes(d))h+=T(x+(w-1.5)/2,y+36,String(d),{fs:10,c:GR,fw:700})}return h};
// 3:3 – tamei on day 30
function day30SVG(li){let h=TTL(R("“I am a nazir” – became tamei on day 30","הריני נזיר – נטמא ביום שלשים","׳איך בין א נזיר׳ – טמא געווארן דעם 30סטן טאג"),li);
 h+=STRIP(62,31,d=>d==30?RD:(d<30?BL:null),[1,30,31],li)+T(X(40+29*13+5,li),56,"✕",{fs:14,c:RD,fw:900});
 h+=T(260,124,L(R("How much is lost?","כמה סותר?","וויפיל פארלירט ער?"),li),{fs:15,c:BL,fw:900});
 h+=BOX(18,136,484,56,G,.07,10)+T(260,170,L(R("Chachamim: everything – start 30 again ✓","חכמים: סותר את הכל ✓","חכמים: אלעס – אנהייבן 30 פון פריש ✓"),li),{fs:14,c:G,fw:900});
 h+=BOX(18,202,484,56,GR,.05,10)+T(260,236,L(R("Rabbi Eliezer: only seven days","רבי אליעזר: אינו סותר אלא שבעה","רבי אליעזר: נאר זיבן טעג"),li),{fs:14,c:GR,fw:800});
 h+=T(260,282,L(R("“A nazir thirty days” – tamei on day 30: all agree, everything","״נזיר שלשים יום״ – נטמא ביום שלשים: סותר את הכל","׳א נזיר דרייסיג טעג׳ – טמא דעם 30סטן: אלע מודה – אלעס"),li),{fs:fs(L(R("“A nazir thirty days” – tamei on day 30: all agree, everything","״נזיר שלשים יום״ – נטמא ביום שלשים: סותר את הכל","׳א נזיר דרייסיג טעג׳ – טמא דעם 30סטן: אלע מודה – אלעס"),li),13,60),c:BL,fw:800});
 return SV(h,298)}
// 3:4 – 100 days: tamei on day 100 or 101
function day100SVG(li){let h=TTL(R("A nazir of 100 days became tamei – on day 100 or 101","נזיר מאה יום – נטמא ביום מאה או מאה ואחד","א נזיר 100 טעג – טמא געווארן דעם 100סטן אדער 101סטן טאג"),li);
 h+=STRIP(62,101,d=>d==100?RD:d==101?GD:BL,[1,50,100],li);
 h+=T(X(40+99*4.36+2,li),56,"100",{fs:10,c:RD,fw:900});
 const rows=[[R("tamei on day 100","נטמא ביום מאה","טמא דעם 100סטן"),R("everything ✓","סותר את הכל ✓","אלעס ✓"),R("only 30 days","שלשים יום","נאר 30 טעג")],[R("tamei on day 101","נטמא ביום מאה ואחד","טמא דעם 101סטן"),R("30 days ✓","סותר שלשים יום ✓","30 טעג ✓"),R("only 7 days","שבעה ימים","נאר 7 טעג")]];
 h+=T(X(290,li),124,L(R("Chachamim","חכמים","חכמים"),li),{fs:14,c:G,fw:900})+T(X(420,li),124,L(R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),li),{fs:14,c:GR,fw:900});
 rows.forEach((r,i)=>{const y=136+i*62;h+=BOX(18,y,484,52,i?GD:RD,.05,10)+T(X(30,li),y+32,L(r[0],li),{fs:14,c:"#37474f",fw:900,a:li?"end":"start"})+T(X(290,li),y+32,L(r[1],li),{fs:14,c:G,fw:900})+T(X(420,li),y+32,L(r[2],li),{fs:13,c:GR,fw:700})});
 return SV(h,272)}
ADD({"3-3":[R("Tamei on day 30","נטמא ביום שלשים","טמא דעם 30סטן"),day30SVG],"3-4":[R("Tamei on day 100 or 101","נטמא ביום מאה","טמא דעם 100סטן"),day100SVG]},"nazir");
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
// 6:3 – what a nazir may do with his hair
function hairSVG(li){let h=TTL(R("A nazir and his hair – what may he do?","נזיר – מה מותר בשערו?","א נזיר מיט זיינע האר – וואס מעג ער?"),li);
 const COMB=(x,y)=>`<rect x="${x-26}" y="${y-8}" width="52" height="10" rx="3" fill="#8d6e63"/>${[...Array(9)].map((_,i)=>`<line x1="${x-22+i*5.5}" y1="${y+2}" x2="${x-22+i*5.5}" y2="${y+16}" stroke="#8d6e63" stroke-width="2"/>`).join("")}`;
 const RAZOR=(x,y)=>`<rect x="${x-28}" y="${y-6}" width="34" height="12" rx="2" fill="#b0bec5" stroke="#546e7a" stroke-width="1.5"/><rect x="${x+6}" y="${y-4}" width="24" height="8" rx="3" fill="#5d4037"/>`;
 const HAND=(x,y)=>`<path d="M${x-14} ${y+14} L${x-14} ${y-6} M${x-7} ${y+14} L${x-7} ${y-12} M${x} ${y+14} L${x} ${y-14} M${x+7} ${y+14} L${x+7} ${y-10}" stroke="#d7a86e" stroke-width="6" stroke-linecap="round"/>`;
 const items=[[HAND,R("scratch, separate","חופף ומפספס","קראצן, צעטיילן"),R("permitted ✓","מותר ✓","מותר ✓"),G],[COMB,R("comb it","סורק","קעמען"),R("forbidden – it pulls hair","אסור – מפני שמשיר","אסור – עס רייסט ארויס האר"),RD],[RAZOR,R("shaved (even by robbers)","גילחוהו לסטים","געשוירן (אפילו פון גזלנים)"),R("loses 30 days","סותר שלשים","פארלירט 30 טעג"),RD]];
 items.forEach((it,i)=>{const x=X(18+i*164,li,152);h+=BOX(x,56,152,200,it[3],.05,12)+it[0](x+76,112)+L(it[1],li).replace(/ \(/," |(").split("|").map((u,k)=>T(x+76,166+k*18,u,{fs:fs(u,13,22),c:"#37474f",fw:800})).join("")+L(it[2],li).split(" – ").map((u,k)=>T(x+76,212+k*18,u,{fs:fs(u,13,22),c:it[3],fw:900})).join("")});
 h+=T(260,282,L(R("Removing even one hair – he is liable","תלש אפילו שערה אחת – חייב","ארויסגעריסן אפילו איין הער – חייב"),li),{fs:13,c:BL,fw:800});
 return SV(h,296)}
ADD({"6-3":[R("His hair","שערו","זיינע האר"),hairSVG]},"nazir");
})();

// Dec 21 – swap small emoji icons inside drawings for drawn icons
(function(){
const MAS="nazir";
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
