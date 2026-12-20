// Kiddushin – pictures (Bartenura-based, our own drawings and wording). One picture per mishna slot, added as the last flow step.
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
const P=(x,y,c,lab,li,sz=17)=>`<circle cx="${x}" cy="${y}" r="17" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+38,L(lab,li),{fs:sz,c}):"");
const TL=(t,li,base,max)=>({fs:fs(L(t,li),base,max)});

// 1:1 – a dinar or a peruta
function coinSVG(li){let h=TTL(R("How much money for kiddushin?","בכמה כסף מקדשין?","מיט וויפיל געלט מקדש זיין?"),li);
 const a=X(20,li,230),b=X(270,li,230);
 h+=BOX(a,58,230,200,GR,.06)+T(a+115,88,L(R("Beis Shammai","בית שמאי","בית שמאי"),li),{fs:18,c:BL,fw:800});
 h+=`<circle cx="${a+115}" cy="158" r="48" fill="#cfd8dc" stroke="#78909c" stroke-width="3"/>`+T(a+115,165,L(R("dinar","דינר","דינר"),li),{fs:19,c:"#37474f",fw:800});
 h+=T(a+115,236,L(R("a dinar or its worth","דינר ושוה דינר","א דינר אדער זיין ווערט"),li),{fs:15,c:GR});
 h+=BOX(b,58,230,200,G,.08)+T(b+115,88,L(R("Beis Hillel ✓","בית הלל ✓","בית הלל ✓"),li),{fs:18,c:G,fw:800});
 h+=`<circle cx="${b+115}" cy="158" r="11" fill="#d7a86e" stroke="#8d6e63" stroke-width="2.5"/>`+T(b+115,196,L(R("peruta","פרוטה","פרוטה"),li),{fs:19,c:BR,fw:800});
 h+=T(b+115,236,L(R("a peruta or its worth","פרוטה ושוה פרוטה","א פרוטה אדער איר ווערט"),li),{fs:15,c:GR});
 h+=BOX(20,274,480,74,GD,.07,10);
 h+=T(260,302,L(R("1 dinar = 24 issar;  1 issar = 8 perutos","דינר = 24 איסר;  איסר = 8 פרוטות","1 דינר = 24 איסר;  1 איסר = 8 פרוטות"),li),{fs:16,c:"#5d4300"});
 h+=T(260,330,L(R("so a dinar = 192 perutos","נמצא דינר = 192 פרוטות","דאס הייסט א דינר = 192 פרוטות"),li),{fs:16,c:"#5d4300",fw:800});
 return SV(h,362)}

// 1:2 – an eved ivri goes free
function evedSVG(li){let h=TTL(R("When does an eved ivri go free?","מתי יוצא עבד עברי?","ווען גייט אן עבד עברי ארויס פריי?"),li);
 const x0=40,step=66;
 for(let i=0;i<=6;i++){const x=X(x0+i*step,li);h+=`<line x1="${x}" y1="96" x2="${x}" y2="112" stroke="${BL}" stroke-width="2.5"/>`+T(x,136,i==0?L(R("sold","נמכר","פארקויפט"),li):String(i),{fs:i==0?14:16,c:BL})}
 h+=LN(X(x0,li),104,X(x0+6*step,li),104,BL,3);
 const end=X(x0+6*step,li);h+=`<rect x="${end-22}" y="60" width="44" height="40" rx="6" fill="${G}" fill-opacity=".15" stroke="${G}" stroke-width="2.5"/>`+T(end,87,"✓",{fs:20,c:G,fw:900});
 h+=T(260,166,L(R("1. After six years of work – he goes free","1. אחרי שש שנים – יוצא","1. נאך זעקס יאר ארבעט – גייט ער ארויס"),li),{fs:16,c:G});
 const yv=X(x0+3*step,li);h+=`<path d="M${yv} 186 L${yv} 214" stroke="${GD}" stroke-width="3"/>`+BOX(yv-70,214,140,38,GD,.12,10)+T(yv,239,L(R("Yovel came","הגיע היובל","יובל איז געקומען"),li),{fs:15,c:"#5d4300",fw:800});
 h+=T(260,282,L(R("2. If yovel comes first – he goes free then","2. אם היובל קודם – יוצא ביובל","2. אויב יובל קומט פריער – גייט ער דעמאלט ארויס"),li),{fs:16,c:"#5d4300"});
 h+=T(260,312,L(R("3. Or he pays for the years still left","3. או בגרעון כסף – משלם על השנים שנשארו","3. אדער ער באצאלט פאר די יארן וואס בלייבן"),li),{fs:16,c:BL});
 return SV(h,330)}

// 1:5 – land and movables
function landSVG(li){let h=TTL(R("How is property acquired?","במה נקנים נכסים?","מיט וואס קויפט מען פארמעגן?"),li);
 const a=X(20,li,230),b=X(270,li,230);
 h+=BOX(a,58,230,214,G,.08)+T(a+115,88,L(R("Land (a field, a house)","קרקע (שדה, בית)","קרקע (א פעלד, א הויז)"),li),{fs:fs(L(R("Land (a field, a house)","קרקע (שדה, בית)","קרקע (א פעלד, א הויז)"),li),17,22),c:G,fw:800});
 h+=`<path d="M${a+85} 140 L${a+115} 112 L${a+145} 140 Z" fill="${BR}" fill-opacity=".3" stroke="${BR}" stroke-width="2.5"/><rect x="${a+92}" y="140" width="46" height="30" fill="#fff" stroke="${BR}" stroke-width="2.5"/>`;
 [R("money ✓","כסף ✓","געלט ✓"),R("a document ✓","שטר ✓","א שטר ✓"),R("chazaka (using it) ✓","חזקה ✓","חזקה (באנוצן) ✓")].forEach((t,i)=>h+=T(a+115,200+i*26,L(t,li),{fs:15,c:G}));
 h+=BOX(b,58,230,214,BL,.08)+T(b+115,88,L(R("Movables","מטלטלין","באוועגלעכע זאכן"),li),{fs:17,c:BL,fw:800});
 h+=`<rect x="${b+92}" y="116" width="46" height="40" rx="4" fill="#ffe0b2" stroke="${BR}" stroke-width="2.5"/>`+AR(li?b+86:b+144,136,li?b+50:b+180,136,BL);
 h+=T(b+115,200,L(R("pulling it to himself ✓","משיכה ✓","משיכה – צוציען ✓"),li),{fs:15,c:BL});
 h+=T(b+115,226,L(R("money alone – ✗","כסף לבד – ✗","נאר געלט – ✗"),li),{fs:15,c:RD});
 h+=BOX(20,288,480,52,GD,.07,10)+T(260,320,L(R("Movables together with land – acquired with the land","מטלטלין אגב קרקע – נקנים עמה","באוועגלעכע זאכן צוזאמען מיט קרקע – ווערן געקויפט מיט איר"),li),{fs:fs(L(R("Movables together with land – acquired with the land","מטלטלין אגב קרקע – נקנים עמה","באוועגלעכע זאכן צוזאמען מיט קרקע – ווערן געקויפט מיט איר"),li),15,52),c:"#5d4300"});
 return SV(h,354)}

// 3:1 – 'after thirty days'
function thirtySVG(li){let h=TTL(R("'Mekudeshes to me after 30 days'","״הרי את מקודשת לי לאחר ל׳ יום״","״מקודשת צו מיר נאך 30 טעג״"),li);
 const x0=40,x1=480;h+=LN(X(x0,li),120,X(x1,li),120,BL,3);
 [[0,R("day 1","יום 1","טאג 1")],[150,R("day 10","יום 10","טאג 10")],[440,R("day 30","יום 30","טאג 30")]].forEach(([d,t])=>{const x=X(x0+d,li);h+=`<line x1="${x}" y1="112" x2="${x}" y2="128" stroke="${BL}" stroke-width="2.5"/>`+T(x,150,L(t,li),{fs:14,c:BL})});
 const r=X(x0,li),s=X(x0+150,li),e=X(x0+440,li);
 h+=P(r,74,GR,null,li)+T(r,52,L(R("Reuven","ראובן","ראובן"),li),{fs:14,c:GR,fw:800});
 h+=P(s,74,G,null,li)+T(s,52,L(R("Shimon","שמעון","שמעון"),li),{fs:14,c:G,fw:800});
 h+=`<rect x="${e-24}" y="58" width="48" height="36" rx="6" fill="${RD}" fill-opacity=".1" stroke="${RD}" stroke-width="2" stroke-dasharray="5 3"/>`+T(e,82,"✗",{fs:20,c:RD,fw:900});
 h+=BOX(20,172,480,44,GR,.06,10)+T(260,200,L(R("Reuven: 'after 30 days' – it only starts later","ראובן: ״לאחר ל׳ יום״ – מתחיל רק אחר כך","ראובן: ״נאך 30 טעג״ – הייבט זיך אן ערשט שפעטער"),li),{fs:15,c:GR});
 h+=BOX(20,226,480,44,G,.08,10)+T(260,254,L(R("✓ Shimon on day 10 – she is mekudeshes to Shimon","✓ שמעון ביום 10 – מקודשת לשמעון","✓ שמעון אויף טאג 10 – זי איז מקודשת צו שמעון"),li),{fs:15,c:G,fw:800});
 h+=BOX(20,280,480,44,RD,.07,10)+T(260,308,L(R("✗ Reuven's kiddushin cannot take hold","✗ של ראובן אינם חלים","✗ ראובנ׳ס קידושין קענען נישט חל זיין"),li),{fs:15,c:RD});
 return SV(h,338)}

// 4:1 – three groups that may marry among themselves
function yuchsinSVG(li){let h=TTL(R("Three groups – who may marry whom","שלש קבוצות – מי בא במי","דריי גרופעס – ווער מעג מיט וועמען"),li);
 const rows=[[BL,R("kohanim · leviim · Yisroelim","כהנים · לוים · ישראלים","כהנים · לוים · ישראלים")],
  [GD,R("leviim · Yisroelim · chalalim · converts · freed slaves","לוים · ישראלים · חללים · גרים · משוחררים","לוים · ישראלים · חללים · גרים · באפרייטע")],
  [BR,R("converts · freed slaves · mamzerim · nesinim · shtuki · asufi","גרים · משוחררים · ממזרים · נתינים · שתוקים · אסופים","גרים · באפרייטע · ממזרים · נתינים · שתוקים · אסופים")]];
 rows.forEach((r,i)=>{const y=60+i*82;h+=BOX(20,y,480,66,r[0],.10)+T(X(46,li),y+40,String(i+1),{fs:22,c:r[0],fw:900});
  const t=L(r[1],li),pp=t.split(" · ");if(pp.length>4){const k=Math.ceil(pp.length/2);h+=T(X(278,li),y+29,pp.slice(0,k).join(" · "),{fs:17,c:r[0],fw:800})+T(X(278,li),y+53,pp.slice(k).join(" · "),{fs:17,c:r[0],fw:800})}else h+=T(X(278,li),y+40,t,{fs:17,c:r[0],fw:800})});
 h+=T(260,326,L(R("Within each row – ✓ may marry one another","בתוך כל שורה – ✓ מותרים זה בזה","אין יעדע רייע – ✓ מעגן זיי חתונה האבן צווישן זיך"),li),{fs:15,c:G,fw:800});
 return SV(h,344)}

// 4:4 – four mothers, which are eight
function mothersSVG(li){let h=TTL(R("Four mothers, which are eight","ארבע אמהות שהן שמונה","פיר מאמעס, וואס זענען אכט"),li);
 const col=[[R("her","","איר"),R("mother","אמה","מאמע")],[R("mother's father's","אם","מאמעס טאטנ׳ס"),R("mother","אבי אמה","מאמע")],[R("her father's","","טאטנ׳ס"),R("mother","אם אביה","מאמע")],[R("father's father's","אם","טאטנ׳ס טאטנ׳ס"),R("mother","אבי אביה","מאמע")]];
 col.forEach((t,i)=>{const cx=X(78+i*121,li);const c=i<2?"#ad1457":BL;
  h+=`<circle cx="${cx}" cy="96" r="15" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2.2"/>`+T(cx,102,"2",{fs:14,c,fw:800});
  h+=`<line x1="${cx}" y1="111" x2="${cx}" y2="135" stroke="${c}" stroke-width="2.2"/>`;
  h+=`<circle cx="${cx}" cy="152" r="17" fill="${c}" fill-opacity=".2" stroke="${c}" stroke-width="2.5"/>`+T(cx,158,"1",{fs:15,c,fw:800});
  const s1=L(t[0],li),s2=L(t[1],li);if(s1)h+=T(cx,190,s1,{fs:fs(s1,14,16),c});h+=T(cx,s1?208:198,s2,{fs:14,c})});
 h+=T(260,234,L(R("each one – and her mother","כל אחת – ואמה","יעדע איינע – און איר מאמע"),li),{fs:15,c:GR});
 const bx=X(130,li),fx=X(390,li);
 h+=T(bx,256,L(R("mother's side","מצד האם","מאמעס זייט"),li),{fs:14,c:"#ad1457",fw:800})+T(fx,256,L(R("father's side","מצד האב","טאטנ׳ס זייט"),li),{fs:14,c:BL,fw:800});
 h+=BOX(140,272,240,44,G,.08,10)+T(260,300,L(R("4 × 2 = 8 women checked","4 × 2 = 8 נבדקות","4 × 2 = 8 פרויען אויסגעפארשט"),li),{fs:16,c:G,fw:800});
 h+=T(260,340,L(R("for a kohen's daughter; a levi's or Yisroel's – one more in each line","בכהנת; בלויה וישראלית – עוד אחת","ביי א כהנ׳ס טאכטער; ביי א לוי׳ס אדער ישראל׳ס – נאך איינע"),li),{fs:fs(L(R("for a kohen's daughter; a levi's or Yisroel's – one more in each line","בכהנת; בלויה וישראלית – עוד אחת","ביי א כהנ׳ס טאכטער; ביי א לוי׳ס אדער ישראל׳ס – נאך איינע"),li),14,62),c:GR});
 return SV(h,358)}

// 4:6 – the daughter follows the father
function chalalSVG(li){let h=TTL(R("Is the daughter fit to marry a kohen?","הבת – כשרה לכהונה?","די טאכטער – כשר פאר א כהן?"),li);
 const fam=(x,fa,fc,mo,mc,ok)=>{h+=BOX(x,58,230,230,ok?G:RD,.06);
  h+=P(x+62,104,fc,fa,li,15)+P(x+168,104,mc,mo,li,15);
  h+=AR(x+115,150,x+115,190,GR);
  h+=P(x+115,218,ok?G:RD,R("daughter","הבת","טאכטער"),li,15);
  h+=T(x+115,278,ok?L(R("✓ fit for kehuna","✓ כשרה לכהונה","✓ כשר פאר כהונה"),li):L(R("✗ unfit for kehuna","✗ פסולה לכהונה","✗ פסול פאר כהונה"),li),{fs:16,c:ok?G:RD,fw:800})};
 fam(X(20,li,230),R("chalal","חלל","חלל"),RD,R("Yisroel","ישראלית","ישראל"),BL,0);
 fam(X(270,li,230),R("Yisroel","ישראל","ישראל"),BL,R("chalala","חללה","חללה"),RD,1);
 h+=T(260,318,L(R("It goes after the father","הולך אחר האב","עס גייט נאכ׳ן טאטן"),li),{fs:17,c:BL,fw:800});
 return SV(h,336)}

// 4:9 – whose kiddushin came first
function firstSVG(li){let h=TTL(R("The father and his shliach – who was first?","האב ושלוחו – מי קדם?","דער טאטע און זיין שליח – ווער איז געווען פריער?"),li);
 const row=(y,first,col,res,res2)=>{const a=X(30,li,130),b=X(190,li,130);
  h+=BOX(a,y,130,44,col,.14,10)+T(a+65,y+28,L(first,li),{fs:15,c:col,fw:800});
  h+=AR(li?a-4:a+134,y+22,li?b+136:b-6,y+22,GR);
  const tx=X(b+0,li,0)+(li?-10:10),o={fs:15,c:col,a:li?"end":"start"};if(res2){h+=T(tx,y+18,L(res,li),o)+T(tx,y+38,L(res2,li),o)}else h+=T(tx,y+28,L(res,li),{fs:fs(L(res,li),15,34),c:col,a:li?"end":"start"})};
 h+=T(X(95,li),70,L(R("came first","קדם","פריער"),li),{fs:14,c:GR});
 row(84,R("the father","האב","דער טאטע"),BL,R("the father's kiddushin stands","קידושי האב קידושין","דעם טאטנ׳ס קידושין גילטן"));
 row(144,R("the shliach","השליח","דער שליח"),GD,R("the shliach's kiddushin stands","קידושי השליח קידושין","דעם שליח׳ס קידושין גילטן"));
 row(204,R("not known","אינו ידוע","מ׳ווייסט נישט"),RD,R("both give a get –","שניהם נותנים גט,","ביידע געבן א גט –"),R("or one gives a get, one marries","או אחד נותן גט ואחד כונס","אדער איינער גיט, איינער האט חתונה"));
 h+=T(260,282,L(R("The same when a woman and her shliach both made kiddushin","וכן באשה ושלוחה","דאס זעלבע ביי א פרוי און איר שליח"),li),{fs:15,c:GR});
 return SV(h,300)}


// 2:1 – kiddushin with dates: when is there a peruta?
function datesSVG(li){let h=TTL(R("Kiddushin with dates","התקדשי לי בתמרה זו","קידושין מיט טייטלען"),li);
 const P=L(R("peruta","פרוטה","פרוטה"),li);
 const date=(x,y,o)=>`<ellipse cx="${x}" cy="${y}" rx="14" ry="17" fill="${BR}" fill-opacity="${o}"/>`;
 const ring=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="19" ry="23" fill="none" stroke="${GD}" stroke-width="3"/>`;
 const row=(y,label,ok,sub,kind)=>{let s=BOX(20,y,480,94,ok?G:RD,.06);
  s+=T(X(40,li,0),y+28,L(label,li),{fs:15,c:BL,a:li?"end":"start"});
  const xs=[0,1,2].map(i=>X(70+i*55,li,0)),cy=y+54;
  xs.forEach((x,i)=>{const eaten=kind==3&&i<2;s+=date(x,cy,eaten?.25:.85);if(eaten)s+=LN(x-12,cy-12,x+12,cy+12,RD,2.5)+LN(x-12,cy+12,x+12,cy-12,RD,2.5)});
  if(kind==1){s+=ring(xs[0],cy)+T(xs[0],cy+36,P,{fs:12,c:GD})}
  if(kind==2){const a=Math.min(...xs)-18,b=Math.max(...xs)+18;s+=`<path d="M${a} ${cy+22} L${a} ${cy+28} L${b} ${cy+28} L${b} ${cy+22}" fill="none" stroke="${GD}" stroke-width="3"/>`+T((a+b)/2,cy+38,P,{fs:12,c:GD})}
  if(kind==3){s+=ring(xs[2],cy)+T(xs[2],cy+36,P+"?",{fs:12,c:GD})}
  s+=T(X(370,li,0),y+66,L(sub,li),{fs:14,c:ok?G:RD});return s};
 h+=row(58,R("“with this”, “with this” – each one alone","״בזו״, ״בזו״ – כל אחת לבד","״מיט דעם״, ״מיט דעם״ – יעדע באזונדער"),1,R("one is worth a peruta ✓","אחת שווה פרוטה ✓","איינע איז ווערט א פרוטה ✓"),1);
 h+=row(162,R("“with this, this and this” – together","״בזו ובזו ובזו״ – ביחד","״מיט דעם, דעם און דעם״ – צוזאמען"),1,R("all together a peruta ✓","כולן יחד פרוטה ✓","אלע צוזאמען א פרוטה ✓"),2);
 h+=row(266,R("she ate them one by one","היתה אוכלת ראשונה ראשונה","זי האט זיי געגעסן איינס נאכן אנדערן"),0,R("only if the last is a peruta","רק אם האחרונה שווה פרוטה","נאר אויב די לעצטע איז א פרוטה"),3);
 h+=T(260,392,L(R("Kiddushin needs something worth at least a peruta","קידושין צריך שווה פרוטה","קידושין דארף זיין ווערט כאטש א פרוטה"),li),{fs:15,c:BL,fw:800});
 return SV(h,408)}


// 1:3 – how a Canaanite slave goes free: money or a document – by himself or through others
function freeSVG(li){let h=TTL(R("How does the slave go free?","עבד כנעני – במה קונה את עצמו","ווי ווערט דער קנעכט באפרייט?"),li);
 const c1=X(170,li,150),c2=X(340,li,150),r1=110,r2=200;
 h+=BOX(c1,56,150,36,BL,.08)+T(c1+75,80,L(R("Rabbi Meir","רבי מאיר","רבי מאיר"),li),{fs:15,c:BL});
 h+=BOX(c2,56,150,36,G,.1)+T(c2+75,80,L(R("Chachamim ✓","חכמים ✓","חכמים ✓"),li),{fs:15,c:G});
 const xl=X(20,li,140);
 h+=T(xl+50,r1+44,"🪙",{fs:30})+T(xl+105,r1+44,L(R("money","כסף","געלט"),li),{fs:15});
 h+=DOC(xl+50,r2+38,1.2)+T(xl+105,r2+44,L(R("document","שטר","שטר"),li),{fs:15});
 const cell=(x,y,t,c,sub)=>BOX(x,y,150,74,c,.05)+T(x+75,y+(sub?36:44),L(t,li),{fs:14,c:c})+(sub?T(x+75,y+58,L(sub,li),{fs:12,c:c,fw:600}):"");
 const OTH=R("through others","על ידי אחרים","דורך אנדערע"),SELF=R("by himself","על ידי עצמו","אליין");
 h+=cell(c1,r1,OTH,BL)+cell(c2,r1,SELF,G,R("(others' money)","(כסף משל אחרים)","(פרעמד געלט)"));
 h+=cell(c1,r2,SELF,BL)+cell(c2,r2,OTH,G);
 h+=T(260,312,L(R("A slave owns nothing – so the money must be given to him by others","מה שקנה עבד קנה רבו – לכך צריך שיהא הכסף משל אחרים","א קנעכט פארמאגט גארנישט – דערפאר מוז דאס געלט זיין פון אנדערע"),li),{fs:13,c:GR});
 return SV(h,330)}
const map={
 "1-1":[R("A dinar or a peruta","דינר או פרוטה","א דינר אדער א פרוטה"),coinSVG],
 "1-2":[R("When he goes free","מתי יוצא","ווען ער גייט ארויס"),evedSVG],
 "1-3":[R("Money or a document","כסף או שטר","געלט אדער א שטר"),freeSVG],
 "1-5":[R("Land and movables","קרקע ומטלטלין","קרקע און באוועגלעכע זאכן"),landSVG],
 "2-1":[R("Dates – a peruta","תמרים – שווה פרוטה","טייטלען – א פרוטה"),datesSVG],
 "3-1":[R("After thirty days","לאחר שלשים יום","נאך דרייסיג טעג"),thirtySVG],
 "4-1":[R("Three groups","שלש קבוצות","דריי גרופעס"),yuchsinSVG],
 "4-4":[R("Four mothers – eight","ארבע אמהות – שמונה","פיר מאמעס – אכט"),mothersSVG],
 "4-6":[R("Goes after the father","הולך אחר האב","גייט נאכ׳ן טאטן"),chalalSVG],
 "4-9":[R("Who was first","מי קדם","ווער איז געווען פריער"),firstSVG]};
(window.PX.kiddushin||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach((Lg,li)=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
window.KIDPIC=map;
})();
