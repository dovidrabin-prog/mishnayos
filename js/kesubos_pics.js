// Kesubos – pictures for every perek (Bartenura-based, our own wording). Added via ADDFIG (one picture per mishna slot).
(function(){
const R=(en,he,yi)=>[en,he,yi];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||18}" font-weight="${o.fw||700}" fill="${o.c||"#1f2633"}" text-anchor="${o.a||"middle"}" font-family="Heebo,sans-serif">${/[֐-׿]/.test(s)?"⁧"+E(s)+"⁩":E(s)}</text>`;
const L=(t,li)=>Array.isArray(t)?t[li]:t;
const BOX=(x,y,w,h,c,o=.1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="2.5"/>`;
const SV=(h,H)=>`<svg viewBox="0 0 520 ${H}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr;max-width:540px;display:block;margin:0 auto">${h}</svg>`;
const TTL=(t,li)=>T(260,34,L(t,li),{fs:22,c:"#1d3e7a",fw:800});
const G="#2e7d32",RD="#c62828",BL="#1d3e7a",GD="#b8860b",GR="#555";
// mirror x for RTL languages
const X=(x,li,w=0)=>li?520-x-w:x;

// 1:1 – wedding days
function weekSVG(li){let h=TTL(R("Which day is the wedding?","באיזה יום נושאים?","וועלכן טאג איז די חתונה?"),li);
 const dn=li?["א׳","ב׳","ג׳","ד׳","ה׳","ו׳","ש״ק"]:["Sun","Mon","Tue","Wed","Thu","Fri","Shab"];
 for(let i=0;i<7;i++){const x=X(14+i*70,li,66),bd=i===1||i===4,c=i===3?G:i===4?BL:"#999";
  h+=BOX(x,60,66,104,c,(i===3||i===4)?.18:.05)+T(x+33,90,dn[i],{fs:20,c:"#14213a",fw:800});
  if(bd)h+=T(x+33,122,"⚖️",{fs:22});if(i===3||i===4)h+=T(x+33,bd?152:130,"💍",{fs:22});}
 const rows=[[G,R("💍 Wednesday – a besulah","💍 יום ד׳ – בתולה","💍 מיטוואך – א בתולה")],[BL,R("💍 Thursday – an almanah (widow)","💍 יום ה׳ – אלמנה","💍 דאנערשטאג – אן אלמנה")],[GD,R("⚖️ Beis din sits Monday and Thursday","⚖️ בית דין יושב בב׳ ובה׳","⚖️ בית דין זיצט מאנטאג און דאנערשטאג")]];
 rows.forEach((r,i)=>h+=T(260,204+i*36,L(r[1],li),{fs:19,c:r[0],fw:800}));
 h+=T(260,322,L(R("If he has a claim – he goes to beis din the next morning","אם יש לו טענה – למחרת בבוקר הולך לבית דין","האט ער א טענה – גייט ער אינדערפרי צום בית דין"),li),{fs:17,c:GR});
 return SV(h,342)}
// 1:2 – kesubah amounts
function amtSVG(li){let h=TTL(R("How much is the kesubah?","כמה היא הכתובה?","וויפיל איז די כתובה?"),li);
 const bag=(cx,cy,r,c,n)=>`<path d="M${cx-r*.35} ${cy-r} L${cx+r*.35} ${cy-r} L${cx+r*.2} ${cy-r*.75} Q${cx+r} ${cy-r*.5} ${cx+r} ${cy+r*.25} Q${cx+r} ${cy+r} ${cx} ${cy+r} Q${cx-r} ${cy+r} ${cx-r} ${cy+r*.25} Q${cx-r} ${cy-r*.5} ${cx-r*.2} ${cy-r*.75}Z" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="3"/>`+T(cx,cy+r*.35,n,{fs:r*.55,c:"#5d4037",fw:900});
 const a=[[R("Besulah","בתולה","בתולה"),"200",62,G,R("200 zuz","מאתיים זוז","צוויי הונדערט זוז")],[R("Almanah","אלמנה","אלמנה"),"100",46,BL,R("a maneh = 100 zuz","מנה = מאה זוז","א מנה = הונדערט זוז")]];
 a.forEach((b,i)=>{const cx=X(140+i*240,li);h+=T(cx,80,L(b[0],li),{fs:22,c:b[3],fw:800})+bag(cx,170,b[2],b[3],b[1])+T(cx,270,L(b[4],li),{fs:19,c:"#14213a"})});
 h+=BOX(20,296,480,76,GD,.08)+T(260,326,L(R("Widowed or divorced from erusin only –","נתאלמנה או נתגרשה מן האירוסין –","אן אלמנה אדער גרושה נאר פון אירוסין –"),li),{fs:18,c:"#14213a"})+T(260,356,L(R("still 200 (she is still a besulah)","עדיין מאתיים (היא עוד בתולה)","נאך אלץ צוויי הונדערט (זי איז נאך א בתולה)"),li),{fs:18,c:G,fw:800});
 return SV(h,392)}
// 2:2 – hapeh she'asar
function pehSVG(li){let h=TTL(R("“It was your father's – I bought it”","״של אביך היתה ולקחתיה הימנו״","״עס איז געווען דיין טאטנ׳ס – איך האב עס געקויפט״"),li);
 h+=T(260,84,"🌾 🧑‍🌾 💬",{fs:34});
 const bx=[[R("No witnesses","אין עדים","קיין עדים"),R("only he told us","רק הוא סיפר לנו","נאר ער האט אונז דערציילט"),R("believed ✓","נאמן ✓","מ׳גלייבט אים ✓"),G],[R("Witnesses: it was his","עדים: של אביו היתה","עדים: עס איז געווען זיינס"),R("he needs proof he bought it","צריך להביא ראיה שקנה","ער דארף ברענגען א ראיה"),R("not believed ✗","אינו נאמן ✗","מ׳גלייבט אים נישט ✗"),RD]];
 bx.forEach((b,i)=>{const x=X(20+i*250,li,230);h+=BOX(x,116,230,170,b[3])+T(x+115,150,L(b[0],li),{fs:L(b[0],li).length>16?17:20,c:b[3],fw:800})+T(x+115,200,L(b[1],li),{fs:16,c:"#14213a"})+T(x+115,256,L(b[2],li),{fs:21,c:b[3],fw:800})});
 h+=T(260,326,L(R("The mouth that forbade is the mouth that permitted","הפה שאסר הוא הפה שהתיר","דאס מויל וואס האט אסור געמאכט האט מתיר געמאכט"),li),{fs:19,c:BL,fw:800});
 return SV(h,346)}
// 3:8 – sale or kenas by age
function ageSVG(li){let h=TTL(R("Sale or kenas – by her age","מכר או קנס – לפי הגיל","מכר אדער קנס – לויט דעם עלטער"),li);
 const seg=[[R("Ketanah","קטנה","קטנה"),R("until 12","עד י״ב","ביז 12"),R("sale ✓ · kenas ✗","מכר ✓ · קנס ✗","מכר ✓ · קנס ✗"),BL,200],[R("Na'arah","נערה","נערה"),R("6 months","ששה חדשים","זעקס חדשים"),R("kenas ✓ · sale ✗","קנס ✓ · מכר ✗","קנס ✓ · מכר ✗"),G,130],[R("Bogeres","בוגרת","בוגרת"),R("⁦12½⁩ and up","מי״ב וחצי","פון ⁦12½⁩"),R("neither","לא זה ולא זה","קיינס נישט"),"#888",150]];
 let x0=20;seg.forEach(s=>{const x=X(x0,li,s[4]);h+=BOX(x,70,s[4],70,s[3],.2)+T(x+s[4]/2,102,L(s[0],li),{fs:21,c:s[3],fw:800})+T(x+s[4]/2,128,L(s[1],li),{fs:15,c:"#14213a"});x0+=s[4]});
 x0=20;seg.forEach((s,i)=>{const x=X(x0,li,s[4]);h+=T(x+s[4]/2,176+(i%2)*30,L(s[2],li),{fs:16,c:s[3],fw:800});x0+=s[4]});
 h+=BOX(20,236,480,64,GD,.08)+T(260,276,L(R("Where there is sale – no kenas; where kenas – no sale","מקום שיש מכר אין קנס, ומקום שיש קנס אין מכר","וואו ס׳איז דא מכר – נישטא קנס, און פארקערט"),li),{fs:li?16:17,c:"#14213a",fw:800});
 return SV(h,318)}
// 4:10 – kesubas benin dichrin (family tree)
function bdSVG(li){let h=TTL(R("Kesubas benin dichrin","כתובת בנין דכרין","כתובת בנין דכרין"),li);
 const node=(x,y,w,t,c,fs=18)=>BOX(x-w/2,y-22,w,44,c,.14)+T(x,y+7,t,{fs,c:"#14213a",fw:800});
 const ln=(x1,y1,x2,y2,c="#888")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3"/>`;
 const A=X(130,li),B=X(390,li);
 h+=node(260,80,170,L(R("Father (died)","האב (נפטר)","דער טאטע (נפטר)"),li),"#666");
 h+=ln(260,102,A,142)+ln(260,102,B,142);
 h+=node(A,164,200,L(R("1st wife (died) · 1000","אשה א׳ (נפטרה) · 1000","פרוי א׳ (נפטרת) · 1000"),li),G,17)+node(B,164,200,L(R("2nd wife (died) · 100","אשה ב׳ (נפטרה) · 100","פרוי ב׳ (נפטרת) · 100"),li),BL,17);
 h+=ln(A,186,A,226,G)+ln(B,186,B,226,BL);
 h+=node(A,248,200,L(R("her sons","בניה","אירע זין"),li),G)+node(B,248,200,L(R("her sons","בניה","אירע זין"),li),BL);
 h+=T(A,302,L(R("take 1000 first","נוטלים 1000 תחילה","נעמען ערשט 1000"),li),{fs:18,c:G,fw:800})+T(B,302,L(R("take 100 first","נוטלים 100 תחילה","נעמען ערשט 100"),li),{fs:18,c:BL,fw:800});
 h+=BOX(20,326,480,82,GD,.08)+T(260,358,L(R("The rest of the estate –","שאר הנכסים –","דאס איבעריגע געלט –"),li),{fs:18,c:"#14213a"})+T(260,390,L(R("all the brothers split equally","כל האחים חולקים בשוה","אלע ברידער טיילן גלייך"),li),{fs:19,c:GD,fw:800});
 h+=T(260,436,L(R("(each wife died before the father)","(כל אשה מתה בחיי האב)","(יעדע ווייב איז געשטארבן פארן טאטן)"),li),{fs:15,c:GR});
 return SV(h,452)}
// 5:5 – a wife's tasks and maidservants
function maidSVG(li){let h=TTL(R("Her tasks – and the maidservants she brought","מלאכות האשה – ושפחות שהכניסה","אירע ארבעט – און די דינסטן וואס זי האט געברענגט"),li).replace('font-size="22"','font-size="18"');
 const st=[[R("1 maid","שפחה 1","1 דינסט"),R("no grinding, baking, laundry","לא טוחנת, אופה, מכבסת","נישט מאלן, באקן, וואשן")],[R("2 maids","2 שפחות","2 דינסטן"),R("also no cooking, nursing","גם לא מבשלת ומניקה","אויך נישט קאכן, זייגן")],[R("3 maids","3 שפחות","3 דינסטן"),R("also no bed, wool","גם לא מצעת המטה ועושה בצמר","אויך נישט בעט, וואל")],[R("4 maids","4 שפחות","4 דינסטן"),R("sits in an armchair 🪑","יושבת בקתדרא 🪑","זיצט אויף א שטול 🪑")]];
 st.forEach((s,i)=>{const w=120,x=X(10+i*127,li,w),y=250-i*48;h+=BOX(x,y,w,330-y,i==3?G:BL,.08+i*.05)+T(x+w/2,y+28,L(s[0],li),{fs:18,c:"#14213a",fw:800})});
 st.forEach((s,i)=>h+=T(260,368+i*30,(i+1)+" – "+L(s[1],li),{fs:16,c:i==3?G:"#14213a",fw:700}));
 h+=T(260,500,L(R("Rabbi Eliezer: even 100 maids – she works wool","רבי אליעזר: אפילו מאה שפחות – עושה בצמר","רבי אליעזר: אפילו 100 דינסטן – זי ארבעט מיט וואל"),li),{fs:17,c:RD,fw:800});
 return SV(h,520)}
// 6:5 – minimum dowry
function dowSVG(li){let h=TTL(R("The least dowry – 50 zuz","נדוניא – לא פחות מחמשים זוז","נדוניא – נישט ווייניגער פון 50 זוז"),li);
 const a=[[R("A father marrying off his daughter","אב המשיא את בתו","א טאטע וואס חתונה׳ט א טאכטער"),R("at least 50 zuz","לא פחות מ־50 זוז","נישט ווייניגער פון 50 זוז"),"👨‍👧"],[R("An orphan – from the tzedakah fund","יתומה – מקופת הצדקה","א יתומה – פון דער צדקה קאסע"),R("50 zuz; more if the fund has","50 זוז; ואם יש בכיס – לפי כבודה","50 זוז; האט די קאסע – מער"),"🤲"]];
 a.forEach((b,i)=>{const y=60+i*130;h+=BOX(20,y,480,112,G,.08)+T(X(60,li),y+68,b[2],{fs:40})+T(X(300,li),y+44,L(b[0],li),{fs:18,c:"#14213a",fw:800})+T(X(300,li),y+82,L(b[1],li),{fs:19,c:G,fw:800})});
 h+=T(260,342,L(R("“With nothing” – he must clothe her already in her father's house","״ערומה״ – מכסה אותה עוד בבית אביה","״אן גארנישט״ – ער קליידט זי שוין אין איר טאטנ׳ס הויז"),li),{fs:15,c:BL,fw:800});
 return SV(h,360)}
// 7:10 – forced to divorce
function forceSVG(li){let h=TTL(R("When beis din forces him to divorce","אלו שכופין אותו להוציא","ווען בית דין צווינגט אים צו געבן א גט"),li);
 const a=[["🩹",R("boils","מוכה שחין","מוכה שחין")],["👃",R("a bad nose sickness","בעל פוליפוס","בעל פוליפוס")],["🪣",R("dung gatherer","המקמץ","המקמץ (זאמלט מיסט)")],["⛏️",R("copper miner","המצרף נחשת","המצרף נחשת")],["🏺",R("tanner","הבורסי","דער גארבער (בורסי)")]];
 a.forEach((b,i)=>{const col=i%2,row=Math.floor(i/2),x=X(20+col*250,li,230),y=58+row*84;h+=BOX(x,y,230,70,RD,.07)+T(li?x+196:x+34,y+46,b[0],{fs:30})+T(li?x+90:x+140,y+43,L(b[1],li),{fs:li?17:16,c:"#14213a",fw:800})});
 h+=BOX(20,320,480,96,GD,.08)+T(260,352,L(R("Chachamim: if he made a condition – she must accept,","חכמים: אם התנה – מקבלת על כרחה,","חכמים: האט ער געמאכט א תנאי – מוז זי מקבל זיין,"),li),{fs:16,c:"#14213a",fw:700})+T(260,384,L(R("except boils ✗","חוץ ממוכה שחין ✗","אחוץ א מוכה שחין ✗"),li),{fs:18,c:RD,fw:800});
 return SV(h,432)}
// 8:1 – selling property she inherited
function sellSVG(li){let h=TTL(R("She inherited a field – may she sell it?","נפלו לה נכסים – יכולה למכור?","זי האט געירש׳נט א פעלד – מעג זי פארקויפן?"),li);
 const a=[[R("Before erusin","קודם שנתארסה","פאר די אירוסין"),R("sells ✓","מוכרת ✓","פארקויפט ✓"),G],[R("After erusin","משנתארסה","נאך די אירוסין"),R("Beis Shammai: sells · Beis Hillel: not at first|if she did sell – it stands","בית שמאי: מוכרת · בית הלל: לא תמכור|ואם מכרה – קיים","בית שמאי: פארקויפט · בית הלל: נישט לכתחילה|האט זי פארקויפט – איז עס גילטיג"),GD],[R("After nisuin","משנשאת","נאך די נישואין"),R("the husband takes it back from the buyer","הבעל מוציא מיד הלקוחות","דער מאן נעמט עס צוריק פונעם קונה"),RD]];
 h+=`<line x1="40" y1="96" x2="480" y2="96" stroke="#999" stroke-width="4"/>`;
 a.forEach((b,i)=>{const cx=X(90+i*170,li);h+=`<circle cx="${cx}" cy="96" r="12" fill="${b[2]}"/>`+T(cx,74,L(b[0],li),{fs:17,c:b[2],fw:800})});
 a.forEach((b,i)=>{const y=126+i*80,t=L(b[1],li).split("|");h+=BOX(20,y,480,68,b[2],.08)+(t.length>1?T(260,y+29,t[0],{fs:17,c:"#14213a",fw:800})+T(260,y+55,t[1],{fs:17,c:b[2],fw:800}):T(260,y+41,t[0],{fs:18,c:"#14213a",fw:800}))});
 return SV(h,374)}
// 9:7 – collects only with an oath
function oathSVG(li){let h=TTL(R("She collects only with an oath ✋","לא תפרע אלא בשבועה ✋","זי מאנט נאר מיט א שבועה ✋"),li);
 const a=[R("She admits part was paid","פוגמת כתובתה","זי זאגט אז א טייל איז שוין באצאלט"),R("One witness says it was paid","עד אחד מעיד שהיא פרועה","איין עד זאגט אז עס איז באצאלט"),R("From the orphans' property","מנכסי יתומים","פון די יתומים׳ס נכסים"),R("From property he sold","מנכסים משועבדים","פון נכסים וואס ער האט פארקויפט"),R("Not in his presence","שלא בפניו","ווען ער איז נישט דא")];
 a.forEach((b,i)=>{const y=58+i*62;h+=BOX(20,y,480,52,BL,.07)+T(X(52,li),y+35,"✋",{fs:24})+T(X(285,li),y+34,L(b,li),{fs:18,c:"#14213a",fw:800})});
 return SV(h,382)}
// 10:4 – three wives, not enough money
function threeSVG(li){let h=TTL(R("Three wives – how they divide","שלש נשים – איך חולקות","דריי ווייבער – ווי אזוי מ׳טיילט"),li);
 const cs=[G,BL,GD],k=[R("100","מנה","מנה"),R("200","מאתיים","200"),R("300","300","300")];
 const rows=[[100,[33.3,33.3,33.3]],[200,[50,75,75]],[300,[50,100,150]]],sc=1.4;
 k.forEach((t,j)=>{const x=X(40+j*160,li,24);h+=`<rect x="${x}" y="50" width="24" height="18" rx="4" fill="${cs[j]}"/>`+T(li?x-8:x+32,65,L(R("kesubah ","כתובה ","כתובה "),li)+L(t,li),{fs:15,a:li?"end":"start",c:"#14213a"})});
 rows.forEach((r,i)=>{const y=96+i*104;h+=T(X(20,li),y+4,L(R("Estate: ","בעזבון: ","אין ירושה: "),li)+r[0],{fs:17,fw:800,a:li?"end":"start",c:"#14213a"});
  let x0=20;r[1].forEach((v,j)=>{const w=v*sc,x=X(x0,li,w);h+=`<rect x="${x}" y="${y+14}" width="${w}" height="46" rx="6" fill="${cs[j]}" fill-opacity=".85"/>`+T(x+w/2,y+44,v===33.3?"33⅓":String(v),{fs:18,c:"#fff",fw:900});x0+=w+4})});
 h+=T(260,420,L(R("Same for three partners in a fund","וכן שלשה שהטילו לכיס","אזוי אויך דריי שותפים אין א קאסע"),li),{fs:16,c:GR});
 h+=T(260,450,L(R("In halacha (like Rebbi) – they divide equally","להלכה (כרבי) – חולקות בשווה","להלכה (ווי רבי) – טיילן זיי גלייך"),li),{fs:17,c:GD,fw:800});
 return SV(h,468)}
// 12:4 – how long to claim the kesubah
function houseSVG(li){let h=TTL(R("A widow – how long can she claim?","אלמנה – עד מתי גובה כתובתה?","אן אלמנה – ביז ווען קען זי מאנען?"),li);
 const a=[["🏠",R("Father's house","בית אביה","איר טאטנ׳ס הויז"),R("forever","לעולם","אויף שטענדיג"),R("25 years","25 שנה","25 יאר")],["🏡",R("Husband's house","בית בעלה","איר מאנ׳ס הויז"),R("25 years","25 שנה","25 יאר"),R("forever","לעולם","אויף שטענדיג")]];
 h+=T(X(300,li),82,L(R("Rabbi Meir","רבי מאיר","רבי מאיר"),li),{fs:18,c:BL,fw:800})+T(X(430,li),82,L(R("Chachamim","חכמים","חכמים"),li),{fs:18,c:G,fw:800});
 a.forEach((b,i)=>{const y=100+i*100;h+=BOX(20,y,480,86,"#888",.06)+T(X(60,li),y+56,b[0],{fs:38})+T(X(160,li),y+52,L(b[1],li),{fs:18,c:"#14213a",fw:800})+T(X(300,li),y+52,L(b[2],li),{fs:18,c:BL,fw:800})+T(X(430,li),y+52,L(b[3],li),{fs:18,c:G,fw:800})});
 h+=T(260,330,L(R("25 years without claiming = she gave it up","25 שנה בלי לתבוע = מחלה","25 יאר נישט געמאנט = זי האט מוחל געווען"),li),{fs:16,c:GR});
 return SV(h,348)}
// 13:3 – large and small estate
function estSVG(li){let h=TTL(R("Sons and daughters – big or small estate","בנים ובנות – נכסים מרובים או מועטים","זין און טעכטער – א גרויסע אדער קליינע ירושה"),li).replace('font-size="22"','font-size="18"');
 const a=[[R("Large estate 🪙🪙🪙","נכסים מרובים 🪙🪙🪙","א גרויסע ירושה 🪙🪙🪙"),R("sons inherit","הבנים יורשים","די זין ירש׳ענען"),R("daughters are fed","הבנות ניזונות","די טעכטער ווערן געשפייזט"),G],[R("Small estate 🪙","נכסים מועטים 🪙","א קליינע ירושה 🪙"),R("daughters are fed","הבנות ניזונות","די טעכטער ווערן געשפייזט"),R("sons go begging","הבנים ישאלו על הפתחים","די זין גייען בעטלען"),RD]];
 a.forEach((b,i)=>{const x=X(20+i*250,li,230);h+=BOX(x,60,230,190,b[3])+T(x+115,96,L(b[0],li),{fs:18,c:b[3],fw:800})+T(x+115,150,L(b[1],li),{fs:18,c:"#14213a"})+T(x+115,200,L(b[2],li),{fs:18,c:"#14213a"})});
 h+=T(260,290,L(R("Admon: “Because I am a male, I lose?!”","אדמון: ״בשביל שאני זכר הפסדתי?!״","אדמון: ״ווייל איך בין א זכר, פארליר איך?!״"),li),{fs:17,c:BL,fw:800});
 return SV(h,310)}
// 13:10 – three lands
function mapSVG(li){let h=TTL(R("Three lands for marriage","שלש ארצות לנשואין","דריי לענדער פאר נישואין"),li);
 h+=`<path d="M300 60 C290 110 315 150 300 200 C288 250 312 300 300 350" stroke="#4fa3e0" stroke-width="8" fill="none"/>`+T(300,410,L(R("Yarden","ירדן","ירדן"),li),{fs:15,c:"#1f78b4"});
 h+=`<ellipse cx="300" cy="140" rx="12" ry="20" fill="#4fa3e0"/><ellipse cx="300" cy="366" rx="14" ry="26" fill="#4fa3e0"/>`;
 const land=(x,y,w,hh,c,t)=>BOX(x,y,w,hh,c,.18)+T(x+w/2,y+hh/2+8,L(t,li),{fs:22,c,fw:900});
 h+=land(110,64,170,110,G,R("Galil","גליל","גליל"))+land(110,224,170,140,GD,R("Yehudah","יהודה","יהודה"))+land(330,120,170,170,BL,R("Ever HaYarden","עבר הירדן","עבר הירדן"));
 h+=`<path d="M195 180 L195 218" stroke="${RD}" stroke-width="4" marker-end="url(#xk)"/><defs><marker id="xk" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${RD}"/></marker></defs>`+T(225,206,"✗",{fs:24,c:RD,fw:900});
 h+=BOX(20,416,480,70,"#888",.06)+T(260,444,L(R("He can't make her move from one land to another","אין מוציאין מארץ לארץ","מ׳קען זי נישט צווינגען צו אריבערציען פון לאנד צו לאנד"),li),{fs:li?17:16,c:RD,fw:800})+T(260,474,L(R("Within one land – town to town, city to city","באותה ארץ – מעיר לעיר ומכרך לכרך","אין זעלבן לאנד – פון שטעטל צו שטעטל, שטאט צו שטאט"),li),{fs:15,c:G,fw:800});
 return SV(h,500)}
// 11:5 – beis din sold for too little / too much
function bdsSVG(li){let h=TTL(R("Beis din sold her field – mistake of a sixth","שום הדיינין – טעו בשתות","בית דין האט פארקויפט – א טעות פון א זעקסטל"),li).replace('font-size="22"','font-size="18"');
 h+=T(260,80,L(R("Worth 600 zuz","שוה 600 זוז","ווערט 600 זוז"),li),{fs:20,c:"#14213a",fw:800});
 const bars=[[500,R("sold for 500","נמכר ב־500","פארקויפט פאר 500"),RD],[600,R("worth 600","שוה 600","ווערט 600"),G],[700,R("sold for 700","נמכר ב־700","פארקויפט פאר 700"),RD]];
 bars.forEach((b,i)=>{const w=b[0]*.68,y=100+i*56,x=X(20,li,w);h+=`<rect x="${x}" y="${y}" width="${w}" height="40" rx="8" fill="${b[2]}" fill-opacity=".8"/>`+T(x+w/2,y+27,L(b[1],li),{fs:18,c:"#fff",fw:800})});
 const bx=[[R("Tanna Kamma","תנא קמא","תנא קמא"),R("void – and so is the halacha","מכרן בטל – וכן הלכה","בטל – אזוי איז די הלכה"),RD],[R("Rabban Shimon ben Gamliel","רבן שמעון בן גמליאל","רבן שמעון בן גמליאל"),R("stands – power of beis din","מכרן קיים – כח בית דין","גילטיג – דער כח פון בית דין"),G]];
 bx.forEach((b,i)=>{const x=X(20+i*250,li,230);h+=BOX(x,280,230,96,b[2])+T(x+115,314,L(b[0],li),{fs:L(b[0],li).length>14?15:19,c:b[2],fw:800})+T(x+115,352,L(b[1],li),{fs:15,c:"#14213a",fw:800})});
 h+=BOX(20,392,480,60,GD,.08)+T(260,428,L(R("Announced first (igeres bikores) – always stands","עשו אגרת בקורת – תמיד קיים","האבן מכריז געווען (אגרת בקורת) – שטענדיג גילטיג"),li),{fs:16,c:"#14213a",fw:800});
 return SV(h,468)}
// 3:7 – how each payment is measured
function measSVG(li){let h=TTL(R("How each payment is measured","איך משערים כל תשלום","ווי אזוי מ׳רעכנט יעדע צאלונג"),li);
 const a=[["😳",R("Boshes (shame)","בושת","בושת"),R("by who shamed","לפי המבייש","לויט ווער ס׳האט פארשעמט"),R("and who was shamed","והמתבייש","און ווער ס׳איז פארשעמט"),BL],["📉",R("Pegam (loss in value)","פגם","פגם"),R("like a maidservant sold:","כאילו שפחה נמכרת:","ווי א דינסט וואס מ׳פארקויפט:"),R("value before vs. after","כמה היתה יפה וכמה היא יפה","וויפיל זי איז געווען ווערט, און יעצט"),GD],["⚖️",R("Kenas (fine)","קנס","קנס"),R("the same for everyone","שוה בכל אדם","גלייך פאר יעדן"),R("50 sela'im – set by the Torah","50 סלעים – קצבה מן התורה","50 סלעים – פון דער תורה"),G]];
 a.forEach((b,i)=>{const y=58+i*106;h+=BOX(20,y,480,92,b[4],.08)+T(X(56,li),y+58,b[0],{fs:34})+T(X(290,li),y+30,L(b[1],li),{fs:20,c:b[4],fw:800})+T(X(290,li),y+58,L(b[2],li),{fs:16,c:"#14213a"})+T(X(290,li),y+80,L(b[3],li),{fs:16,c:"#14213a"})});
 return SV(h,384)}
// 4:4 – father vs. husband
function fhSVG(li){let h=TTL(R("Her father – and then her husband","האב – ואחר כך הבעל","דער טאטע – און דערנאך דער מאן"),li);
 const rows=[["💍",R("kiddushin money","קידושיה","קידושין געלט"),1,0],["💎",R("what she finds","מציאתה","וואס זי געפינט"),1,1],["🧶",R("her earnings","מעשה ידיה","איר פארדינסט"),1,1],["🗣️",R("annul her vows","הפרת נדריה","מפר זיין נדרים"),1,1],["📜",R("receives her get","מקבל את גטה","נעמט אן איר גט"),1,0],["🌳",R("produce of her property","פירות נכסיה","פירות פון אירע נכסים"),0,1],["🍞",R("must feed, ransom, bury her","חייב במזונות, פרקון, קבורה","מוז שפייזן, אויסלייזן, באגראבן"),0,1]];
 const cF=X(330,li),cH=X(440,li),cT=X(170,li);
 h+=T(cF,74,L(R("Father","אב","טאטע"),li),{fs:19,c:BL,fw:800})+T(cH,74,L(R("Husband","בעל","מאן"),li),{fs:19,c:G,fw:800});
 rows.forEach((r,i)=>{const y=88+i*46;h+=`<rect x="20" y="${y}" width="480" height="40" rx="8" fill="${i%2?"#f6f3ea":"#fff"}"/>`+T(X(40,li),y+28,r[0],{fs:20})+T(cT,y+27,L(r[1],li),{fs:15,c:"#14213a",fw:700})+T(cF,y+28,r[2]?"✓":"—",{fs:20,c:r[2]?BL:"#aaa",fw:900})+T(cH,y+28,r[3]?"✓":"—",{fs:20,c:r[3]?G:"#aaa",fw:900})});
 return SV(h,424)}
// 6:1 – whose is it
function whoseSVG(li){let h=TTL(R("What she gets – whose is it?","מה שבא לה – של מי?","וואס זי באקומט – וועמענס איז עס?"),li);
 const a=[["💎🧶",R("What she finds · her earnings","מציאתה ומעשה ידיה","וואס זי געפינט · איר פארדינסט"),R("the husband's","לבעלה","דעם מאנ׳ס"),BL],["🏡",R("What she inherits","ירושתה","וואס זי ירש׳נט"),R("hers – he eats the produce","שלה – הוא אוכל פירות","אירס – ער עסט די פירות"),GD],["🩹",R("Payment for shame or harm","בושתה ופגמה","באצאלט פאר בושת און פגם"),R("hers","שלה","אירס"),G]];
 a.forEach((b,i)=>{const y=58+i*94;h+=BOX(20,y,480,80,b[3],.08)+T(X(66,li),y+50,b[0],{fs:28})+T(X(300,li),y+34,L(b[1],li),{fs:18,c:"#14213a",fw:800})+T(X(300,li),y+62,L(b[2],li),{fs:18,c:b[3],fw:800})});
 return SV(h,350)}
// 7:1 – a vow that she may not benefit from him
function vowSVG(li){let h=TTL(R("He vowed she may not benefit from him","המדיר את אשתו מליהנות לו","ער האט געמאכט א נדר אז זי זאל נישט הנאה האבן פון אים"),li).replace('font-size="22"','font-size="17"');
 h+=`<line x1="40" y1="110" x2="480" y2="110" stroke="#999" stroke-width="5"/>`;
 const xm=X(250,li);h+=`<line x1="${xm}" y1="92" x2="${xm}" y2="128" stroke="${RD}" stroke-width="4"/>`+T(xm,82,L(R("30 days","30 יום","30 טעג"),li),{fs:18,c:RD,fw:800});
 const a=X(140,li),b=X(370,li);
 h+=BOX(a-105,140,210,110,G,.1)+T(a,176,L(R("Up to 30 days","עד 30 יום","ביז 30 טעג"),li),{fs:18,c:G,fw:800})+T(a,210,L(R("a provider feeds her","יעמיד פרנס","א פרנס שפייזט זי"),li),{fs:16,c:"#14213a"})+T(a,236,"🧺",{fs:22});
 h+=BOX(b-105,140,210,110,RD,.1)+T(b,176,L(R("Longer","יותר מכן","לענגער"),li),{fs:18,c:RD,fw:800})+T(b,210,L(R("divorce + kesubah","יוציא ויתן כתובה","גט + כתובה"),li),{fs:16,c:"#14213a"})+T(b,236,"📜",{fs:22});
 h+=BOX(20,270,480,90,GD,.08)+T(260,300,L(R("Rabbi Yehuda:","רבי יהודה:","רבי יהודה:"),li),{fs:17,c:GD,fw:800})+T(260,326,L(R("Yisraelis – 1 month keeps · 2 months divorces","בישראל – חודש יקיים, שנים יוציא","ישראלית – 1 חודש בלייבט · 2 – גט"),li),{fs:15,c:"#14213a",fw:700})+T(260,350,L(R("Kohenes – 2 months keeps · 3 months divorces","בכהנת – שנים יקיים, שלשה יוציא","כהנת – 2 חדשים בלייבט · 3 – גט"),li),{fs:15,c:"#14213a",fw:700});
 return SV(h,378)}
// 10:1 – two wives, who is paid first
function twoSVG(li){let h=TTL(R("Two wives – who is paid first?","שתי נשים – מי קודמת?","צוויי ווייבער – ווער באקומט ערשט?"),li);
 const c=[[R("Both alive when he dies","שתיהן חיות כשמת","ביידע לעבן ווען ער שטארבט"),R("1st wife first, then 2nd","הראשונה קודמת לשניה","די ערשטע פאר די צווייטע"),R("1st wife's heirs before 2nd's","יורשי הראשונה קודמים","די ערשטנ׳ס יורשים קודם"),G],[R("1st died, then he married a 2nd","מתה הראשונה, נשא שניה ומת","די ערשטע איז געשטארבן, ער האט חתונה געהאט נאכאמאל"),R("2nd wife first","השניה קודמת","די צווייטע קודם"),R("and her heirs before the 1st's heirs","ויורשיה קודמים ליורשי הראשונה","און אירע יורשים פאר די ערשטנ׳ס"),BL]];
 c.forEach((b,i)=>{const y=58+i*140;h+=BOX(20,y,480,124,b[3],.08)+T(260,y+32,L(b[0],li),{fs:L(b[0],li).length>34?15:17,c:b[3],fw:800})+T(260,y+70,"1️⃣ "+L(b[1],li),{fs:17,c:"#14213a",fw:800})+T(260,y+104,"2️⃣ "+L(b[2],li),{fs:16,c:"#14213a"})});
 h+=T(260,356,L(R("Two debts – the earlier is paid first;","שני חובות – הקודם נפרע ראשון;","צוויי חובות – דער פריערדיגער ווערט ערשט באצאלט;"),li),{fs:15,c:GR})+T(260,378,L(R("a debt and an inheritance – the debt comes first","חוב וירושה – החוב קודם","א חוב און א ירושה – דער חוב גייט פאר"),li),{fs:15,c:GR});
 return SV(h,394)}
// 12:1 – feeding her daughter 5 years (family tree)
function dtrSVG(li){let h=TTL(R("He agreed to feed her daughter 5 years","פסקה עמו שיזון את בתה ה׳ שנים","ער האט מסכים געווען צו שפייזן איר טאכטער 5 יאר"),li).replace('font-size="22"','font-size="17"');
 const node=(x,y,w,t,c,fs=17)=>BOX(x-w/2,y-22,w,44,c,.14)+T(x,y+6,t,{fs,c:"#14213a",fw:800});
 const ln=(x1,y1,x2,y2,c="#888")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3"/>`;
 const M=260,H1=X(100,li),H2=X(420,li);
 h+=node(M,96,150,L(R("The mother","האם","די מאמע"),li),"#888")+node(M,236,150,L(R("Her daughter","הבת","איר טאכטער"),li),GD);
 h+=node(H1,96,150,L(R("Husband 1","בעל א׳","מאן 1"),li),BL)+node(H2,96,150,L(R("Husband 2","בעל ב׳","מאן 2"),li),G);
 h+=ln(M,118,M,214,GD)+ln(H1,118,M+(H1<M?-40:40),214,BL)+ln(H2,118,M+(H2<M?-40:40),214,G);
 h+=T(H1,166,L(R("5 years 🍞","5 שנים 🍞","5 יאר 🍞"),li),{fs:16,c:BL,fw:800})+T(H2,166,L(R("5 years 🍞","5 שנים 🍞","5 יאר 🍞"),li),{fs:16,c:G,fw:800});
 h+=BOX(20,280,480,100,"#888",.06)+T(260,310,L(R("Both must keep their promise","שניהם חייבים","ביידע מוזן האלטן זייער ווארט"),li),{fs:17,c:"#14213a",fw:800})+T(260,338,L(R("He brings the food to where her mother lives","מוליך מזונותיה למקום אמה","ער ברענגט דאס עסן וואו די מאמע וואוינט"),li),{fs:15,c:"#14213a"})+T(260,364,L(R("One feeds her · the other pays its value","אחד זנה ואחד נותן דמי מזונות","איינער שפייזט · דער אנדערער גיט געלט"),li),{fs:15,c:G,fw:800});
 return SV(h,396)}
// 13:11 – going up to Eretz Yisrael
function upSVG(li){let h=TTL(R("Going up – yes; leaving – no","הכל מעלין – ואין הכל מוציאין","ארויפגיין – יא; ארויסגיין – ניין"),li);
 const st=[[R("Chutz laAretz","חוץ לארץ","חוץ לארץ"),"#999"],[R("Eretz Yisrael","ארץ ישראל","ארץ ישראל"),G],[R("Yerushalayim","ירושלים","ירושלים"),GD]];
 st.forEach((s,i)=>{const x=X(20+i*170,li,140),y=230-i*70;h+=BOX(x,y,140,296-y,s[1],.15)+T(x+70,y+32,L(s[0],li),{fs:17,c:s[1]==="#999"?"#555":s[1],fw:800})});
 h+=T(260,330,L(R("⬆️ Either one can make the other go up ✓","⬆️ כל אחד יכול לכוף לעלות ✓","⬆️ יעדער קען צווינגען ארויפצוגיין ✓"),li),{fs:17,c:G,fw:800})+T(260,362,L(R("⬇️ No one can force the other to leave ✗","⬇️ אין כופין לצאת ✗","⬇️ מ׳קען נישט צווינגען ארויסצוגיין ✗"),li),{fs:17,c:RD,fw:800})+T(260,394,L(R("Men and women alike","אחד האנשים ואחד הנשים","סיי מענער סיי פרויען"),li),{fs:15,c:GR});
 return SV(h,410)}
// 5:8 – what he must give her each week
const FIGS=(x,y)=>[[-20,1],[0,-3],[20,1]].map(([a,b],i)=>`<g transform="translate(${x+a},${y+b})"><path d="M0 -14 Q3 -8 9 -1 Q14 11 0 13 Q-14 11 -9 -1 Q-3 -8 0 -14Z" fill="${["#8d5a3b","#6d3f5b","#8d5a3b"][i]}" stroke="#4e2c1c" stroke-width="1.6"/><path d="M0 -14 v-4 M-5 1 Q-6 7 -3 11 M0 -5 V12 M5 1 Q6 7 3 11" stroke="#4e2c1c" stroke-width="1.1" fill="none" opacity=".7"/></g>`).join("");
function foodSVG(li){let h=TTL(R("Food through a trustee – each week","המשרה את אשתו – לשבוע","שפייזן דורך א שליש – יעדע וואך"),li);
 const a=[["🌾",R("Wheat – 2 kav","חיטים – 2 קבין","ווייץ – 2 קב"),R("or barley – 4 kav","או שעורים – 4 קבין","אדער גערשטן – 4 קב")],["🫘",R("Legumes – ½ kav","קטנית – חצי קב","קטניות – ½ קב"),""],["🫒",R("Oil – ½ log","שמן – חצי לוג","בוימל – ½ לוג"),""],["FIG",R("Dried figs – 1 kav","גרוגרות – קב","טרוקענע פייגן – 1 קב"),R("or a maneh of fig cake","או מנה דבילה","אדער א מנה דבילה")]];
 a.forEach((b,i)=>{const col=i%2,row=Math.floor(i/2),x=X(20+col*250,li,230),y=58+row*118;h+=BOX(x,y,230,104,G,.07)+(b[0]==="FIG"?FIGS(x+115,y+28):T(x+115,y+40,b[0],{fs:32}))+T(x+115,y+72,L(b[1],li),{fs:17,c:"#14213a",fw:800})+(b[2]?T(x+115,y+94,L(b[2],li),{fs:14,c:GR}):"")});
 h+=BOX(20,302,480,94,BL,.06)+T(260,330,L(R("Also: a bed, mattress and mat 🛏️","ונותן לה מטה, מפץ ומחצלת 🛏️","אויך: א בעט, מאטראץ און מאטע 🛏️"),li),{fs:16,c:"#14213a",fw:700})+T(260,356,L(R("Head covering, belt, shoes every Yom Tov","כפה, חגור, מנעלים ממועד למועד","א קאפ־טוך, גארטל, שיך יעדן יום טוב"),li),{fs:16,c:"#14213a",fw:700})+T(260,382,L(R("Clothes worth 50 zuz each year","כלים של 50 זוז משנה לשנה","קליידער פון 50 זוז יעדעס יאר"),li),{fs:16,c:"#14213a",fw:700});
 return SV(h,412)}
// 11:1 – a widow fed from the orphans
function widSVG(li){let h=TTL(R("A widow fed from the orphans' estate","אלמנה ניזונת מנכסי יתומים","אן אלמנה וואס עסט פון די יתומים"),li).replace('font-size="22"','font-size="19"');
 const a=[["🍞",R("She is fed from the estate","ניזונת מנכסי יתומים","זי ווערט געשפייזט פון דער ירושה"),G],["🧶",R("Her earnings – belong to the orphans","מעשה ידיה – שלהן","איר פארדינסט – געהערט די יתומים"),BL],["⚰️",R("Her burial – by her heirs, not the orphans","קבורתה – על יורשי כתובתה","איר קבורה – אירע יורשים, נישט די יתומים"),GD]];
 a.forEach((b,i)=>{const y=58+i*84;h+=BOX(20,y,480,72,b[2],.08)+T(X(56,li),y+46,b[0],{fs:28})+T(X(290,li),y+44,L(b[1],li),{fs:L(b[1],li).length>36?15:17,c:"#14213a",fw:800})});
 h+=T(260,330,L(R("(her heirs get her kesubah – so they bury her)","(יורשיה יורשים את הכתובה – לכן קוברים אותה)","(אירע יורשים באקומען די כתובה – דעריבער באגראבן זיי זי)"),li),{fs:14,c:GR});
 return SV(h,346)}

// ---- added Dec 20 ----
const fs=(s,base,max)=>s.length>max?Math.max(12,Math.round(base*max/s.length)):base;
const AR=(x1,y1,x2,y2,c="#555")=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5"/><path d="M${x2} ${y2} L${x2-h*Math.cos(a-.45)} ${y2-h*Math.sin(a-.45)} L${x2-h*Math.cos(a+.45)} ${y2-h*Math.sin(a+.45)}Z" fill="${c}"/>`};
const LN=(x1,y1,x2,y2,c="#888",w=2.5,d="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""}/>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}),NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const PER=(x,y,c)=>`<circle cx="${x}" cy="${y-8}" r="11" fill="#ffe0bd" stroke="${c}" stroke-width="2.2"/><path d="M${x-15} ${y+22} Q${x} ${y-2} ${x+15} ${y+22}Z" fill="${c}" fill-opacity=".8"/>`;
const BR="#8d6e63";

// 2:7
function kohenSVG(li){let h=TTL(R("“I am a kohen” – who is believed?","כהן אני – מי נאמן?","״איך בין א כהן״ – ווער איז נאמן?"),li);
 const half=(x,top,about,ok)=>{const a=X(x+12,li),b=X(x+140,li);
  h+=PER(a,top+40,BL)+PER(b,top+40,BL)+T(a,top+86,L(R("A","א","א"),li),{fs:13,c:GR})+T(b,top+86,L(R("B","ב","ב"),li),{fs:13,c:GR});
  if(about==="self"){h+=`<path d="M${a-10} ${top+14} q-26 -22 0 -30 q26 8 10 26" stroke="${RD}" stroke-width="2.2" fill="none"/>`+`<path d="M${b-10} ${top+14} q-26 -22 0 -30 q26 8 10 26" stroke="${RD}" stroke-width="2.2" fill="none"/>`}
  else{h+=AR(a+(li?-20:20),top+20,b+(li?20:-20),top+20,G)+AR(b+(li?20:-20),top+34,a+(li?-20:20),top+34,G)}
  h+=(ok?OK:NO)((a+b)/2,top+80)};
 h+=BOX(X(14,li,240),56,240,200,RD,.06)+BOX(X(266,li,240),56,240,200,G,.06);
 half(54,84,"self",0);half(314,84,"other",1);
 const l1=X(14,li,240),l2=X(266,li,240);
 h+=T(l1+120,214,L(R("each says it about himself","כל אחד על עצמו","יעדער זאגט אויף זיך אליין"),li),{fs:14,c:RD,fw:800})+T(l1+120,238,L(R("not believed","אינן נאמנין","נישט נאמן"),li),{fs:16,c:RD,fw:900});
 h+=T(l2+120,214,L(R("each testifies about the other","זה מעיד על זה","יעדער זאגט עדות אויפן אנדערן"),li),{fs:14,c:G,fw:800})+T(l2+120,238,L(R("believed","נאמנין","נאמן"),li),{fs:16,c:G,fw:900});
 return SV(h,270)}

// 6:3
function dowrySVG(li){let h=TTL(R("What the groom writes for her dowry","מה החתן פוסק כנגד הנדוניא","וואס דער חתן שרייבט פאר איר נדן"),li);
 const row=(y,icon,give,write,why,c)=>{h+=BOX(14,y,492,110,c,.06);
  h+=T(X(70,li),y+50,icon,{fs:32})+T(X(70,li),y+86,L(give[0],li),{fs:fs(L(give[0],li),13,11),c:GR,fw:800});
  h+=T(X(190,li),y+46,L(give[1],li),{fs:22,c:BL,fw:900})+T(X(190,li),y+72,L(R("she brings","היא מכניסה","זי ברענגט"),li),{fs:12,c:GR});
  h+=AR(X(262,li),y+42,X(300,li),y+42,GD);
  h+=T(X(390,li),y+46,L(write,li),{fs:22,c,fw:900})+T(X(390,li),y+72,L(R("he writes","הוא כותב","ער שרייבט"),li),{fs:12,c:GR});
  h+=T(260,y+100,L(why,li),{fs:12.5,c:GR})};
 row(58,"💰",[R("cash","כספים","געלט"),R("1,000","אלף","1,000")],R("1,500","1,500","1,500"),R("a half more – he trades with the money and earns","מוסיף מחצה – משתכר בהן","א האלב מער – ער האנדלט דערמיט און פארדינט"),G);
 row(182,"🧺",[R("goods (assessed)","שום","זאכן (אפגעשאצט)"),R("100","מנה","100")],R("80","פחות חומש","80"),R("a fifth less – goods wear out and are assessed high","פחות חומש – שמין ביוקר ומתבלין","א פינפטל ווייניגער – זאכן ווערן אפגעניצט"),RD);
 return SV(h,306)}

// 7:4
function fatherHouseSVG(li){let h=TTL(R("Her vow not to visit her father – he upheld it","המדיר את אשתו שלא תלך לבית אביה","איר נדר נישט צו גיין צום טאטן – ער איז עס מקיים"),li);
 const row=(y,where,ok,no)=>{h+=T(X(24,li),y+20,L(where,li),{fs:15,c:BL,fw:900,a:li?"end":"start"});
  h+=BOX(X(24,li,230),y+32,230,58,G,.1)+T(X(24,li,230)+115,y+56,L(ok[0],li),{fs:16,c:G,fw:900})+T(X(24,li,230)+115,y+78,L(R("he may keep her","יקיים","ער מעג זי האלטן"),li),{fs:12.5,c:GR});
  h+=BOX(X(266,li,230),y+32,230,58,RD,.1)+T(X(266,li,230)+115,y+56,L(no[0],li),{fs:16,c:RD,fw:900})+T(X(266,li,230)+115,y+78,L(R("divorce and pay the kesubah","יוציא ויתן כתובה","גט און כתובה"),li),{fs:12.5,c:GR})};
 row(56,R("🏘 Her father lives in the same town","אביה עמה בעיר","🏘 דער טאטע וואוינט אין דער זעלבער שטאט"),[R("1 month","חודש אחד","1 חודש")],[R("2 months","שנים","2 חדשים")]);
 row(166,R("🛣 Her father lives in another town","בעיר אחרת","🛣 דער טאטע וואוינט אין אן אנדער שטאט"),[R("1 festival","רגל אחד","1 יום טוב")],[R("3 festivals","שלשה רגלים","3 ימים טובים")]);
 return SV(h,272)}

// 8:3
function produceSVG(li){let h=TTL(R("Produce that came to her with land","פירות שנפלו לה","פירות וואס זי האט ירש׳נט"),li);
 const tree=(x,y)=>`<g transform="translate(${x},${y})"><rect x="-6" y="10" width="12" height="40" fill="${BR}"/><circle cx="0" cy="-6" r="30" fill="${G}" fill-opacity=".55"/>${[[-14,-10],[10,-16],[4,6],[-6,10],[16,0]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#e53935"/>`).join("")}</g>`;
 const basket=(x,y)=>`<g transform="translate(${x},${y})"><path d="M-26 0 L26 0 L20 34 L-20 34Z" fill="#d7a86e" stroke="${BR}" stroke-width="2"/>${[[-12,-4],[0,-8],[12,-4]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#e53935"/>`).join("")}</g>`;
 const a=X(14,li,240),b=X(266,li,240);
 h+=BOX(a,56,240,250,G,.06)+tree(a+120,120)+T(a+120,196,L(R("still attached","מחוברין","נאך צוגעוואקסן"),li),{fs:16,c:G,fw:900});
 h+=T(a+120,228,L(R("Chachamim ✓: his","חכמים ✓: שלו","חכמים ✓: זיינס"),li),{fs:14,c:G,fw:900})+T(a+120,254,L(R("Rabbi Meir: the fruit's value","רבי מאיר: שמין את הפירות","רבי מאיר: מ׳שאצט די פירות"),li),{fs:12.5,c:GR,fw:800})+T(a+120,274,L(R("buys land","ולוקחין קרקע","מ׳קויפט קרקע"),li),{fs:12.5,c:GR,fw:800});
 h+=BOX(b,56,240,250,BL,.06)+basket(b+120,110)+T(b+120,196,L(R("already picked","תלושין","שוין אפגעריסן"),li),{fs:16,c:BL,fw:900});
 h+=T(b+120,228,L(R("hers – land is bought with it","שלה – ילקח בהן קרקע","אירס – מ׳קויפט דערמיט קרקע"),li),{fs:14,c:BL,fw:900})+T(b+120,254,L(R("he eats the land's produce","והוא אוכל פירות","ער עסט די פירות פון קרקע"),li),{fs:12.5,c:GR,fw:800});
 return SV(h,320)}

// 10:5
function fourWivesSVG(li){let h=TTL(R("Four wives – who collects the kesubah first?","ארבע נשים – מי קודמת?","פיר ווייבער – ווער מאנט די כתובה ערשט?"),li);
 for(let i=0;i<4;i++){const x=X(70+i*125,li);h+=PER(x,110,i===3?GD:BL)+T(x,156,L(R(["1st","2nd","3rd","4th"][i],["ראשונה","שניה","שלישית","רביעית"][i],["ערשטע","צווייטע","דריטע","פערטע"][i]),li),{fs:14,c:BL,fw:900});
  if(i<3){const nx=X(70+(i+1)*125,li);h+=AR(x+(li?-24:24),180,nx+(li?24:-24),180,GD)+T((x+nx)/2,202,L(R("swears to her","נשבעת לה","שווערט איר"),li),{fs:11.5,c:GR,fw:800})}}
 h+=T(X(70,li),78,"①",{fs:16,c:GD});
 h+=T(260,240,L(R("The last one – does she also need an oath?","הרביעית – צריכה שבועה?","די לעצטע – דארף זי אויך א שבועה?"),li),{fs:14,c:BL,fw:900});
 h+=BOX(X(24,li,230),254,230,50,G,.08)+T(X(24,li,230)+115,284,L(R("Tanna Kamma ✓: no oath","תנא קמא ✓: שלא בשבועה","תנא קמא ✓: אן א שבועה"),li),{fs:13.5,c:G,fw:900});
 h+=BOX(X(266,li,230),254,230,50,RD,.08)+T(X(266,li,230)+115,284,L(R("Ben Nanas: she too swears","בן ננס: אף היא בשבועה","בן ננס: זי שווערט אויך"),li),{fs:13.5,c:RD,fw:900});
 return SV(h,318)}

// 10:6
function circleSVG(li){let h=TTL(R("Two wives and a sold field – a circle","שתי נשים ולוקח – חוזרות חלילה","צוויי ווייבער און א פארקויפט פעלד – ארום און ארום"),li);
 const P=[[260,96,R("the buyer","הלוקח","דער קונה"),GD],[X(110,li),236,R("1st wife (waived to the buyer)","הראשונה (כתבה ללוקח)","ערשטע (האט מוחל געווען דעם קונה)"),BL],[X(410,li),236,R("2nd wife","השניה","צווייטע"),RD]];
 P.forEach(p=>h+=PER(p[0],p[1],p[3])+T(p[0],p[1]+44,L(p[2],li),{fs:fs(L(p[2],li),13,26),c:p[3],fw:900}));
 const ar=(a,b,n)=>{const A=P[a],B=P[b];h+=AR(B[0]+(A[0]-B[0])*.22,B[1]+(A[1]-B[1])*.22+4,A[0]+(B[0]-A[0])*.22,A[1]+(B[1]-A[1])*.22+4,GR)+T((A[0]+B[0])/2+(b===0?(A[0]<260?-16:16):0),(A[1]+B[1])/2+(b===0?-8:16),n,{fs:16,c:GD,fw:900})};
 ar(2,0,"①");ar(1,2,"②");ar(0,1,"③");
 [R("① The 2nd wife takes the field from the buyer","① השניה מוציאה מהלוקח","① די צווייטע נעמט דאס פעלד פונעם קונה"),R("② The 1st wife takes it from the 2nd","② הראשונה מן השניה","② די ערשטע נעמט עס פון דער צווייטער"),R("③ The buyer takes it from the 1st (she waived to him)","③ הלוקח מן הראשונה","③ דער קונה נעמט עס פון דער ערשטער (זי האט אים מוחל געווען)")].forEach((t,i)=>h+=T(260,300+i*22,L(t,li),{fs:13,c:"#37474f",fw:800}));
 h+=T(260,374,L(R("…round and round – until they make a compromise","וחוזרות חלילה עד שיעשו פשרה","…ארום און ארום – ביז זיי מאכן א פשרה"),li),{fs:14,c:GD,fw:900});
 return SV(h,388)}

// 13:4
function jugsSVG(li){let h=TTL(R("Claimed oil – admitted only jugs","טענו כדי שמן – והודה בקנקנים","געמאנט בוימל – מודה נאר אויף די קריג"),li);
 const jug=(x,y,full)=>`<g transform="translate(${x},${y})"><path d="M-16 -30 L16 -30 L16 -22 Q30 -14 30 10 Q30 34 0 34 Q-30 34 -30 10 Q-30 -14 -16 -22Z" fill="#d7a86e" stroke="${BR}" stroke-width="2"/>${full?`<path d="M-27 4 Q0 -2 27 4 Q28 30 0 31 Q-28 30 -27 4Z" fill="#fbc02d" fill-opacity=".85"/>`:""}</g>`;
 const a=X(14,li,240),b=X(266,li,240);
 h+=BOX(a,56,240,150,BL,.06)+jug(a+80,126,1)+jug(a+160,126,1)+T(a+120,196,L(R("claimed: jugs full of oil","טוען: כדי שמן","געמאנט: קריג פול מיט בוימל"),li),{fs:13,c:BL,fw:900});
 h+=BOX(b,56,240,150,GD,.06)+jug(b+80,126,0)+jug(b+160,126,0)+T(b+120,196,L(R("admitted: only the empty jugs","מודה: בקנקנים","מודה: נאר די ליידיגע קריג"),li),{fs:13,c:"#7a5a00",fw:900});
 h+=T(260,232,L(R("Must he swear (admitting part)?","ישבע – מודה במקצת?","מוז ער שווערן (מודה במקצת)?"),li),{fs:14.5,c:BL,fw:900});
 h+=BOX(X(14,li,240),246,240,56,G,.08)+T(X(14,li,240)+120,270,L(R("Admon ✓ (Rabban Gamliel agrees)","אדמון ✓ (ורבן גמליאל)","אדמון ✓ (רבן גמליאל איז מודה)"),li),{fs:13,c:G,fw:900})+T(X(14,li,240)+120,292,L(R("yes – he swears","ישבע","יא – ער שווערט"),li),{fs:13,c:GR,fw:800});
 h+=BOX(X(266,li,240),246,240,56,RD,.08)+T(X(266,li,240)+120,270,L(R("Chachamim","חכמים","חכמים"),li),{fs:13,c:RD,fw:900})+T(X(266,li,240)+120,292,L(R("no – not the same kind","אין זו הודאה ממין הטענה","ניין – נישט פון דעם זעלבן מין"),li),{fs:13,c:GR,fw:800});
 return SV(h,316)}

// 13:7
function pathSVG(li){let h=TTL(R("The path to his field was lost","אבדה דרך שדהו","דער וועג צו זיין פעלד איז פארלוירן געגאנגען"),li);
 h+=`<rect x="20" y="60" width="480" height="190" rx="10" fill="#e8f5e9" stroke="${G}" stroke-width="2"/>`;
 h+=`<rect x="${X(370,li,120)}" y="100" width="120" height="110" rx="8" fill="#fff59d" stroke="${GD}" stroke-width="2.5"/>`+T(X(430,li),162,L(R("his field","שדהו","זיין פעלד"),li),{fs:15,c:"#7a5a00",fw:900});
 [[140,80],[140,160],[250,80],[250,160]].forEach(p=>h+=`<rect x="${X(p[0]-50,li,100)}" y="${p[1]-6}" width="100" height="52" rx="6" fill="#c8e6c9" stroke="${G}" stroke-width="1.5"/>`);

 h+=`<path d="M${X(30,li)} 155 L${X(370,li)} 155" stroke="${RD}" stroke-width="3" stroke-dasharray="8 6"/>`+T(X(200,li),240,L(R("the shortest way – through other people's fields","בקצרה – דרך שדות אחרים","דער קורצסטער וועג – דורך אנדערע פעלדער"),li),{fs:12.5,c:RD,fw:800});
 h+=BOX(X(14,li,240),262,240,58,RD,.08)+T(X(14,li,240)+120,286,L(R("Admon","אדמון","אדמון"),li),{fs:13.5,c:RD,fw:900})+T(X(14,li,240)+120,308,L(R("he goes the shortest way","ילך בקצרה","ער גייט דעם קורצסטן וועג"),li),{fs:13,c:GR,fw:800});
 h+=BOX(X(266,li,240),262,240,58,G,.08)+T(X(266,li,240)+120,286,L(R("Chachamim ✓","חכמים ✓","חכמים ✓"),li),{fs:13.5,c:G,fw:900})+T(X(266,li,240)+120,308,L(R("buy a path – or fly through the air","יקנה דרך או יפרח באויר","קויף א וועג – אדער פלי אין דער לופט"),li),{fs:13,c:GR,fw:800});
 return SV(h,334)}

const map={"2-7":[R("“I am a kohen”","כהן אני","״איך בין א כהן״"),kohenSVG],"6-3":[R("The dowry","הנדוניא","דער נדן"),dowrySVG],"7-4":[R("Visiting her father","לבית אביה","צו איר טאטן"),fatherHouseSVG],"8-3":[R("Attached or picked","מחוברין ותלושין","צוגעוואקסן אדער אפגעריסן"),produceSVG],"10-5":[R("Four wives","ארבע נשים","פיר ווייבער"),fourWivesSVG],"10-6":[R("Round and round","חוזרות חלילה","ארום און ארום"),circleSVG],"13-4":[R("Jugs of oil","כדי שמן","קריג מיט בוימל"),jugsSVG],"13-7":[R("The lost path","אבדה דרך שדהו","דער פארלוירענער וועג"),pathSVG],"1-1":[R("Wedding days","ימי הנישואין","די חתונה טעג"),weekSVG],"1-2":[R("The kesubah amounts","סכום הכתובה","דער סכום פון די כתובה"),amtSVG],
 "2-2":[R("The mouth that forbade","הפה שאסר","דאס מויל וואס האט אסור געמאכט"),pehSVG],"3-8":[R("Sale or kenas","מכר או קנס","מכר אדער קנס"),ageSVG],
 "4-10":[R("Kesubas benin dichrin – family tree","כתובת בנין דכרין – אילן","כתובת בנין דכרין – משפחה בוים"),bdSVG],"5-5":[R("Maidservants and her tasks","השפחות והמלאכות","די דינסטן און די ארבעט"),maidSVG],
 "6-5":[R("The least dowry","נדוניא מינימלית","די קלענסטע נדוניא"),dowSVG],"7-10":[R("Forced to divorce","כופין להוציא","מ׳צווינגט צו געבן א גט"),forceSVG],
 "8-1":[R("When may she sell?","מתי יכולה למכור?","ווען מעג זי פארקויפן?"),sellSVG],"9-7":[R("Only with an oath","רק בשבועה","נאר מיט א שבועה"),oathSVG],
 "10-4":[R("Dividing between three wives","חלוקה בין שלש נשים","טיילן צווישן דריי ווייבער"),threeSVG],"11-5":[R("A mistake in beis din's price","טעות בשום הדיינין","א טעות אינעם בית דין׳ס פרייז"),bdsSVG],"12-4":[R("Father's house or husband's house","בית אביה או בית בעלה","טאטנ׳ס הויז אדער מאנ׳ס הויז"),houseSVG],
 "13-3":[R("Large or small estate","נכסים מרובים או מועטים","גרויסע אדער קליינע ירושה"),estSVG],"3-7":[R("How each payment is measured","איך משערים","ווי אזוי מ׳רעכנט"),measSVG],"4-4":[R("Father and husband","האב והבעל","דער טאטע און דער מאן"),fhSVG],"5-8":[R("What he gives her","מה נותן לה","וואס ער גיט איר"),foodSVG],"6-1":[R("Whose is it?","של מי?","וועמענס?"),whoseSVG],"7-1":[R("A vow against benefit","המדיר את אשתו","א נדר אויף הנאה"),vowSVG],"10-1":[R("Two wives – who first?","שתי נשים – מי קודמת","צוויי ווייבער – ווער ערשט"),twoSVG],"11-1":[R("A widow and the orphans","אלמנה ויתומים","אן אלמנה און די יתומים"),widSVG],"12-1":[R("Feeding her daughter – family tree","מזונות הבת – אילן","שפייזן די טאכטער – משפחה בוים"),dtrSVG],"13-11":[R("Going up to Eretz Yisrael","עלייה לארץ ישראל","ארויפגיין קיין ארץ ישראל"),upSVG],"13-10":[R("Three lands","שלש ארצות","דריי לענדער"),mapSVG]};
(window.PX.kesubos||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
window.KESPIC=map;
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
const SIGDOC=(x,y,c=GD)=>`<g transform="translate(${x},${y})"><rect x="-60" y="-50" width="120" height="100" rx="6" fill="#fffbe9" stroke="${c}" stroke-width="2.5"/>${[-30,-16,-2].map(v=>`<line x1="-44" y1="${v}" x2="44" y2="${v}" stroke="${c}" stroke-width="1.6"/>`).join("")}<path d="M-46 30 q8 -12 16 0 t16 0" fill="none" stroke="${BL}" stroke-width="2"/><path d="M12 30 q8 -12 16 0 t16 0" fill="none" stroke="${BL}" stroke-width="2"/></g>`;
// 2:3 – witnesses on a document
function sigSVG(li){let h=TTL(R("“This is our signature – but we were forced”","״כתב ידינו הוא – אבל אנוסים היינו״","׳דאס איז אונזער חתימה – אבער מ׳האט אונז געצוואונגען׳"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,56,236,250,G,.06)+SIGDOC(a+118,140)+T(a+118,212,L(R("only they know it is","רק מפיהם ידוע","נאר פון זיי ווייסט מען"),li),{fs:13,c:GR,fw:700})+T(a+118,232,L(R("their signature","שזה כתב ידם","אז דאס איז זייער חתימה"),li),{fs:13,c:GR,fw:700})+T(a+118,268,L(R("believed ✓","נאמנין ✓","מ׳גלייבט ✓"),li),{fs:17,c:G,fw:900})+T(a+118,292,L(R("(the mouth that forbade…)","(הפה שאסר…)","(הפה שאסר…)"),li),{fs:12,c:GR});
 h+=BOX(b,56,236,250,RD,.06)+SIGDOC(b+118,140)+`<circle cx="${b+186}" cy="102" r="18" fill="${G}" fill-opacity=".2" stroke="${G}" stroke-width="2"/>`+T(b+186,108,"✓",{fs:18,c:G,fw:900})+T(b+118,212,L(R("the signature is known","כתב ידם יוצא","די חתימה איז באקאנט"),li),{fs:13,c:GR,fw:700})+T(b+118,232,L(R("from elsewhere","ממקום אחר","פון אן אנדער ארט"),li),{fs:13,c:GR,fw:700})+T(b+118,268,L(R("not believed ✗","אינן נאמנין ✗","מ׳גלייבט נישט ✗"),li),{fs:17,c:RD,fw:900});
 return SV(h,320)}
// 13:9 – two loan documents
function twoLoansSVG(li){let h=TTL(R("Each has a loan document against the other","זה מוציא שטר חוב על זה","יעדער האט א שטר חוב אויפן אנדערן"),li);
 const a=X(110,li),b=X(410,li);
 h+=P(a,150,BL,null,li)+P(b,150,GD,null,li)+T(a,196,L(R("A","א","א"),li),{fs:15,c:BL,fw:900})+T(b,196,L(R("B","ב","ב"),li),{fs:15,c:GD,fw:900});
 h+=DOC((a+b)/2,96,1.2,BL)+AR(a+(li?-30:30),106,b+(li?30:-30),130,BL)+T((a+b)/2,72,L(R("A lent to B","א הלוה לב","א האט געליגן פאר ב"),li),{fs:13,c:BL,fw:800});
 h+=DOC((a+b)/2,208,1.2,GD)+AR(b+(li?30:-30),186,a+(li?-30:30),170,GD)+T((a+b)/2,248,L(R("B lent to A","ב הלוה לא","ב האט געליגן פאר א"),li),{fs:13,c:"#5d4300",fw:800});
 h+=BOX(18,266,484,84,BL,.06,12)+T(260,290,L(R("Chachamim: each collects his own loan ✓","חכמים: זה גובה שטר חובו וזה גובה שטר חובו ✓","חכמים: יעדער מאנט זיין אייגענע הלוואה ✓"),li),{fs:13,c:G,fw:900})+T(260,316,L(R("Admon: “if you owed me – why did you borrow from me?”","אדמון: ״אילו הייתי חייב לך – כיצד אתה לוה ממני?״","אדמון: ׳אויב דו ביסט מיר שולדיג – פארוואס האסטו געבארגט פון מיר?׳"),li),{fs:fs(L(R("Admon: “if you owed me – why did you borrow from me?”","אדמון: ״אילו הייתי חייב לך – כיצד אתה לוה ממני?״","אדמון: ׳אויב דו ביסט מיר שולדיג – פארוואס האסטו געבארגט פון מיר?׳"),li),13,58),c:GR,fw:700})+T(260,338,L(R("(the second document is a proof against the first)","(ראיה שאין לו עליו כלום)","(דער צווייטער שטר איז א ראיה)"),li),{fs:12,c:GR});
 return SV(h,364)}
// 5:2 – time to prepare
function prepSVG(li){let h=TTL(R("After the kiddushin – time to prepare for the wedding","זמן להכין עצמה לחופה","נאך קידושין – צייט זיך צו צוגרייטן צו דער חתונה"),li);
 const rows=[[R("a besulah","בתולה","א בתולה"),12,R("12 months","12 חודש","12 חדשים"),BL],[R("the man too","ואף לאיש","דער מאן אויך"),12,R("the same","כמותה","אויך אזוי"),BL],[R("an almanah","אלמנה","אן אלמנה"),1,R("30 days","שלשים יום","30 טעג"),GD]];
 rows.forEach((r,i)=>{const y=68+i*66;h+=T(X(30,li),y+22,L(r[0],li),{fs:15,c:r[3],fw:900,a:li?"end":"start"});
  for(let k=0;k<12;k++){const x=X(150+k*24,li,20);h+=`<rect x="${x}" y="${y+6}" width="20" height="24" rx="4" fill="${k<r[1]?r[3]:"#eceff1"}" fill-opacity="${k<r[1]?.35:1}" stroke="#b0bec5" stroke-width=".8"/>`}
  h+=T(X(448,li),y+24,L(r[2],li),{fs:14,c:r[3],fw:800,a:li?"end":"start"});});
 h+=T(X(150,li),278-20,L(R("each box = a month","כל משבצת – חודש","יעדע קעסטל = א חודש"),li),{fs:12,c:GR,a:li?"end":"start"});
 return SV(h,276)}
ADD({"2-3":[R("“It is our signature”","כתב ידינו הוא","ס׳איז אונזער חתימה"),sigSVG],"13-9":[R("Two loan documents","שני שטרות","צוויי שטרות"),twoLoansSVG],"5-2":[R("Time to prepare","זמן להכין","צייט צו צוגרייטן"),prepSVG]},"kesubos");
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
// 9:9 – get and kesubah documents
function docsSVG(li){let h=TTL(R("She has the get – the kesubah – or both?","גט בלא כתובה – כתובה בלא גט","זי האט דעם גט – די כתובה – אדער ביידע?"),li);
 const rows=[[[R("get","גט","גט"),1],[R("kesubah","כתובה","כתובה"),0],R("she collects ✓","גובה ✓","זי מאנט ✓"),G],[[R("get","גט","גט"),0],[R("kesubah","כתובה","כתובה"),1],R("not paid ✗","אינה גובה ✗","מ׳צאלט נישט ✗"),RD]];
 rows.forEach((r,i)=>{const y=60+i*96;h+=BOX(18,y,484,84,r[3],.05,12);
  r.slice(0,2).forEach((d,k)=>{const x=X(70+k*110,li);h+=DOC(x,y+36,1.2,d[1]?BL:"#bbb")+(d[1]?"":LN(x-16,y+16,x+16,y+56,RD,2.5))+T(x,y+74,L(d[0],li),{fs:12,c:d[1]?BL:GR,fw:800})});
  h+=T(X(400,li),y+48,L(r[2],li),{fs:16,c:r[3],fw:900});});
 h+=BOX(18,256,484,84,GD,.06,10)+T(260,278,L(R("Get only – the kesubah is owed anyway (tnai beis din)","גט בלא כתובה – גובה, שהכתובה תנאי בית דין","נאר א גט – די כתובה קומט סיי ווי (תנאי בית דין)"),li),{fs:12,c:"#5d4300",fw:800})+T(260,300,L(R("Kesubah only – she might collect again with the get elsewhere","כתובה בלא גט – שמא תגבה פעמיים","נאר א כתובה – זי קען מאנען צוויי מאל"),li),{fs:12,c:"#5d4300",fw:800})+T(260,324,L(R("Two gittin + two kesubos → two kesubos; otherwise only one","שני גיטין ושתי כתובות – גובה שתים","צוויי גיטין און צוויי כתובות – צוויי; אנדערש נאר איינס"),li),{fs:12,c:GR,fw:700});
 return SV(h,354)}
ADD({"9-9":[R("Get and kesubah","גט וכתובה","גט און כתובה"),docsSVG]},"kesubos");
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
// 11:3 – selling more than once
function sellTwiceSVG(li){let h=TTL(R("A widow sold part of the property for her kesubah – may she sell the rest?","מכרה מקצת – מוכרת את השאר?","אן אלמנה האט פארקויפט א טייל – מעג זי פארקויפן דאס איבעריגע?"),li);
 const F=(x,y,c,lab,sold)=>`<rect x="${x-44}" y="${y-24}" width="88" height="48" rx="6" fill="${c}" fill-opacity="${sold?.35:.12}" stroke="${c}" stroke-width="2.2"/>`+T(x,y+6,lab,{fs:12,c,fw:800});
 [0,1,2,3].forEach(k=>{const x=X(80+k*120,li);h+=F(x,90,k==0?GD:BL,k==0?L(R("sold","נמכר","פארקויפט"),li):L(R("field","שדה","פעלד"),li)+" "+(k+1),k==0)});
 h+=BOX(18,132,484,64,G,.07,10)+T(260,156,L(R("Chachamim: she may go on selling – even 4–5 times ✓","חכמים: מוכרת אפילו ארבע וחמש פעמים ✓","חכמים: זי מעג ווייטער פארקויפן – אפילו 4–5 מאל ✓"),li),{fs:13,c:G,fw:900})+T(260,180,L(R("for her food – even without beis din","ומוכרת למזונות שלא בבית דין","פאר שפייז – אפילו אן בית דין"),li),{fs:12,c:G,fw:700});
 h+=BOX(18,206,484,46,GR,.05,10)+T(260,234,L(R("Rabbi Shimon: after one sale – the rest only through beis din","רבי שמעון: מכרה מקצת – את השאר בבית דין","רבי שמעון: נאך איין מאל – דאס איבעריגע נאר דורך בית דין"),li),{fs:fs(L(R("Rabbi Shimon: after one sale – the rest only through beis din","רבי שמעון: מכרה מקצת – את השאר בבית דין","רבי שמעון: נאך איין מאל – דאס איבעריגע נאר דורך בית דין"),li),13,62),c:GR,fw:800});
 h+=T(260,276,L(R("A divorcee – only through beis din","גרושה – לא תמכור אלא בבית דין","א גרושה – נאר דורך בית דין"),li),{fs:13,c:RD,fw:800});
 return SV(h,290)}
// 12:3 – where the widow lives
function widowHomeSVG(li){let h=TTL(R("A widow – where does she live and eat?","אלמנה – היכן דרה וניזונת?","אן אלמנה – וואו וואוינט זי און עסט?"),li);
 const HOUSE=(x,y,c)=>`<g transform="translate(${x},${y})"><path d="M-40 -6 L0 -38 L40 -6Z" fill="#bcaaa4" stroke="#5d4037" stroke-width="2"/><rect x="-34" y="-6" width="68" height="50" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2"/><rect x="-8" y="18" width="16" height="26" fill="#8d6e63"/></g>`;
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,56,236,210,G,.05)+HOUSE(a+118,124,G)+T(a+118,196,L(R("“I'll stay in my husband's house”","״אי אפשי לזוז מבית בעלי״","׳איך בלייב אין מיין מאנס הויז׳"),li),{fs:12,c:G,fw:800})+T(a+118,224,L(R("fed there, with a fitting dwelling ✓","ניזונת ודרה כראוי לה ✓","מ׳שפייזט זי דארט ✓"),li),{fs:13,c:G,fw:900});
 h+=BOX(b,56,236,210,GD,.05)+HOUSE(b+118,124,GD)+T(b+118,196,L(R("“I'll stay in my father's house”","״אי אפשי לזוז מבית אבא״","׳איך וויל זיין אין מיין טאטנס הויז׳"),li),{fs:12,c:"#5d4300",fw:800})+T(b+118,224,L(R("the heirs may refuse to feed her","יכולין היורשין לומר: אין לך מזונות","די יורשים קענען זאגן: נישט קיין שפייז"),li),{fs:fs(L(R("the heirs may refuse to feed her","יכולין היורשין לומר: אין לך מזונות","די יורשים קענען זאגן: נישט קיין שפייז"),li),13,26),c:RD,fw:900});
 h+=T(260,290,L(R("(If she is young and they are young – fed at her father's)","(היתה ילדה והם ילדים – ניזונת בבית אביה)","(אויב זי איז יונג און זיי זענען יונג – ביי איר טאטן)"),li),{fs:12,c:GR,fw:700});
 return SV(h,304)}
ADD({"11-3":[R("Selling more than once","מכרה מקצת","פארקויפן מער ווי איין מאל"),sellTwiceSVG],"12-3":[R("Where she lives","היכן דרה","וואו זי וואוינט"),widowHomeSVG]},"kesubos");
})();

// Dec 21 – swap small emoji icons inside drawings for drawn icons
(function(){
const MAS="kesubos";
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
