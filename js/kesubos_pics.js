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
function amtSVG(li){let h=TTL(R("How much is the kesubah?","כמה היא הכתובה?","וויפל איז די כתובה?"),li);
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
 h+=T(260,326,L(R("The mouth that forbade is the mouth that permitted","הפה שאסר הוא הפה שהתיר","דאס מויל וואס האט פארבאטן, האט אויך דערלויבט"),li),{fs:19,c:BL,fw:800});
 return SV(h,346)}
// 3:8 – sale or kenas by age
function ageSVG(li){let h=TTL(R("Sale or kenas – by her age","מכר או קנס – לפי הגיל","מכר אדער קנס – לויט די עלטער"),li);
 const seg=[[R("Ketanah","קטנה","קטנה"),R("until 12","עד י״ב","ביז 12"),R("sale ✓ · kenas ✗","מכר ✓ · קנס ✗","מכר ✓ · קנס ✗"),BL,200],[R("Na'arah","נערה","נערה"),R("6 months","ששה חדשים","זעקס חדשים"),R("kenas ✓ · sale ✗","קנס ✓ · מכר ✗","קנס ✓ · מכר ✗"),G,130],[R("Bogeres","בוגרת","בוגרת"),R("12½ and up","מי״ב וחצי","פון 12½"),R("neither","לא זה ולא זה","קיינס נישט"),"#888",150]];
 let x0=20;seg.forEach(s=>{const x=X(x0,li,s[4]);h+=BOX(x,70,s[4],70,s[3],.2)+T(x+s[4]/2,102,L(s[0],li),{fs:21,c:s[3],fw:800})+T(x+s[4]/2,128,L(s[1],li),{fs:15,c:"#14213a"});x0+=s[4]});
 x0=20;seg.forEach((s,i)=>{const x=X(x0,li,s[4]);h+=T(x+s[4]/2,176+(i%2)*30,L(s[2],li),{fs:16,c:s[3],fw:800});x0+=s[4]});
 h+=BOX(20,236,480,64,GD,.08)+T(260,276,L(R("Where there is sale – no kenas; where kenas – no sale","מקום שיש מכר אין קנס, ומקום שיש קנס אין מכר","וואו ס׳איז דא מכר – נישטא קנס, און פארקערט"),li),{fs:li?16:17,c:"#14213a",fw:800});
 return SV(h,318)}
// 4:10 – kesubas benin dichrin (family tree)
function bdSVG(li){let h=TTL(R("Kesubas benin dichrin","כתובת בנין דכרין","כתובת בנין דכרין"),li);
 const node=(x,y,w,t,c,fs=18)=>BOX(x-w/2,y-22,w,44,c,.14)+T(x,y+7,t,{fs,c:"#14213a",fw:800});
 const ln=(x1,y1,x2,y2,c="#888")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3"/>`;
 const A=X(130,li),B=X(390,li);
 h+=node(260,80,170,L(R("Father ✝","האב ✝","דער טאטע ✝"),li),"#666");
 h+=ln(260,102,A,142)+ln(260,102,B,142);
 h+=node(A,164,200,L(R("1st wife ✝ · 1000","אשה א׳ ✝ · 1000","ערשטע ווייב ✝ · 1000"),li),G,17)+node(B,164,200,L(R("2nd wife ✝ · 100","אשה ב׳ ✝ · 100","צווייטע ווייב ✝ · 100"),li),BL,17);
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
 h+=T(260,500,L(R("R' Eliezer: even 100 maids – she works wool","ר׳ אליעזר: אפילו מאה שפחות – עושה בצמר","ר׳ אליעזר: אפילו 100 דינסטן – זי ארבעט מיט וואל"),li),{fs:17,c:RD,fw:800});
 return SV(h,520)}
// 6:5 – minimum dowry
function dowSVG(li){let h=TTL(R("The least dowry – 50 zuz","נדוניא – לא פחות מחמשים זוז","נדוניא – נישט ווייניגער פון 50 זוז"),li);
 const a=[[R("A father marrying off his daughter","אב המשיא את בתו","א טאטע וואס חתונה׳ט א טאכטער"),R("at least 50 zuz","לא פחות מ־50 זוז","נישט ווייניגער פון 50 זוז"),"👨‍👧"],[R("An orphan – from the tzedakah fund","יתומה – מקופת הצדקה","א יתומה – פון דער צדקה קאסע"),R("50 zuz; more if the fund has","50 זוז; ואם יש בכיס – לפי כבודה","50 זוז; האט די קאסע – מער"),"🤲"]];
 a.forEach((b,i)=>{const y=60+i*130;h+=BOX(20,y,480,112,G,.08)+T(X(60,li),y+68,b[2],{fs:40})+T(X(300,li),y+44,L(b[0],li),{fs:18,c:"#14213a",fw:800})+T(X(300,li),y+82,L(b[1],li),{fs:19,c:G,fw:800})});
 h+=T(260,342,L(R("“With nothing” – he must clothe her already in her father's house","״ערומה״ – מכסה אותה עוד בבית אביה","״אן גארנישט״ – ער קליידט זי שוין אין איר טאטנ׳ס הויז"),li),{fs:15,c:BL,fw:800});
 return SV(h,360)}
// 7:10 – forced to divorce
function forceSVG(li){let h=TTL(R("When beis din forces him to divorce","אלו שכופין אותו להוציא","ווען בית דין צווינגט אים צו געבן א גט"),li);
 const a=[["🩹",R("boils","מוכה שחין","מוכה שחין")],["👃",R("a bad nose sickness","בעל פוליפוס","בעל פוליפוס")],["🪣",R("dung gatherer","המקמץ","המקמץ (זאמלט מיסט)")],["🔥",R("copper smelter","המצרף נחשת","המצרף נחשת")],["🧴",R("tanner","הבורסי","דער גארבער (בורסי)")]];
 a.forEach((b,i)=>{const col=i%2,row=Math.floor(i/2),x=X(20+col*250,li,230),y=58+row*84;h+=BOX(x,y,230,70,RD,.07)+T(li?x+196:x+34,y+46,b[0],{fs:30})+T(li?x+90:x+140,y+43,L(b[1],li),{fs:li?17:16,c:"#14213a",fw:800})});
 h+=BOX(20,320,480,96,GD,.08)+T(260,352,L(R("Chachamim: if he made a condition – she must accept,","חכמים: אם התנה – מקבלת על כרחה,","חכמים: האט ער געמאכט א תנאי – מוז זי מקבל זיין,"),li),{fs:16,c:"#14213a",fw:700})+T(260,384,L(R("except boils ✗","חוץ ממוכה שחין ✗","אחוץ א מוכה שחין ✗"),li),{fs:18,c:RD,fw:800});
 return SV(h,432)}
// 8:1 – selling property she inherited
function sellSVG(li){let h=TTL(R("She inherited a field – may she sell it?","נפלו לה נכסים – יכולה למכור?","זי האט גע׳ירשנט א פעלד – מעג זי פארקויפן?"),li);
 const a=[[R("Before erusin","קודם שנתארסה","פאר די אירוסין"),R("sells ✓","מוכרת ✓","פארקויפט ✓"),G],[R("After erusin","משנתארסה","נאך די אירוסין"),R("Beis Shammai: sells · Beis Hillel: not at first|if she did sell – it stands","ב״ש: מוכרת · ב״ה: לא תמכור|ואם מכרה – קיים","ב״ש: פארקויפט · ב״ה: נישט לכתחילה|האט זי פארקויפט – איז עס גילטיג"),GD],[R("After nisuin","משנשאת","נאך די נישואין"),R("the husband takes it back from the buyer","הבעל מוציא מיד הלקוחות","דער מאן נעמט עס צוריק פונעם קונה"),RD]];
 h+=`<line x1="40" y1="96" x2="480" y2="96" stroke="#999" stroke-width="4"/>`;
 a.forEach((b,i)=>{const cx=X(90+i*170,li);h+=`<circle cx="${cx}" cy="96" r="12" fill="${b[2]}"/>`+T(cx,74,L(b[0],li),{fs:17,c:b[2],fw:800})});
 a.forEach((b,i)=>{const y=126+i*80,t=L(b[1],li).split("|");h+=BOX(20,y,480,68,b[2],.08)+(t.length>1?T(260,y+29,t[0],{fs:17,c:"#14213a",fw:800})+T(260,y+55,t[1],{fs:17,c:b[2],fw:800}):T(260,y+41,t[0],{fs:18,c:"#14213a",fw:800}))});
 return SV(h,374)}
// 9:7 – collects only with an oath
function oathSVG(li){let h=TTL(R("She collects only with an oath ✋","לא תפרע אלא בשבועה ✋","זי מאנט נאר מיט א שבועה ✋"),li);
 const a=[R("She admits part was paid","פוגמת כתובתה","זי זאגט אז א טייל איז שוין באצאלט"),R("One witness says it was paid","עד אחד מעיד שהיא פרועה","איין עד זאגט אז עס איז באצאלט"),R("From the orphans' property","מנכסי יתומים","פון די יתומים׳ס נכסים"),R("From property he sold","מנכסים משועבדים","פון נכסים וואס ער האט פארקויפט"),R("Not in his presence","שלא בפניו","נישט אין זיין אנוועזנהייט")];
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
 return SV(h,438)}
// 12:4 – how long to claim the kesubah
function houseSVG(li){let h=TTL(R("A widow – how long can she claim?","אלמנה – עד מתי גובה כתובתה?","אן אלמנה – ביז ווען קען זי מאנען?"),li);
 const a=[["🏠",R("Father's house","בית אביה","איר טאטנ׳ס הויז"),R("forever","לעולם","אויף שטענדיג"),R("25 years","25 שנה","25 יאר")],["🏡",R("Husband's house","בית בעלה","איר מאנ׳ס הויז"),R("25 years","25 שנה","25 יאר"),R("forever","לעולם","אויף שטענדיג")]];
 h+=T(X(300,li),82,L(R("R' Meir","ר׳ מאיר","ר׳ מאיר"),li),{fs:18,c:BL,fw:800})+T(X(430,li),82,L(R("Chachamim","חכמים","חכמים"),li),{fs:18,c:G,fw:800});
 a.forEach((b,i)=>{const y=100+i*100;h+=BOX(20,y,480,86,"#888",.06)+T(X(60,li),y+56,b[0],{fs:38})+T(X(160,li),y+52,L(b[1],li),{fs:18,c:"#14213a",fw:800})+T(X(300,li),y+52,L(b[2],li),{fs:18,c:BL,fw:800})+T(X(430,li),y+52,L(b[3],li),{fs:18,c:G,fw:800})});
 h+=T(260,330,L(R("25 years without claiming = she gave it up","25 שנה בלי לתבוע = מחלה","25 יאר נישט געמאנט = זי האט מוחל געווען"),li),{fs:16,c:GR});
 return SV(h,348)}
// 13:3 – large and small estate
function estSVG(li){let h=TTL(R("Sons and daughters – big or small estate","בנים ובנות – נכסים מרובים או מועטים","זין און טעכטער – א גרויסע אדער קליינע ירושה"),li).replace('font-size="22"','font-size="18"');
 const a=[[R("Large estate 💰💰💰","נכסים מרובים 💰💰💰","א גרויסע ירושה 💰💰💰"),R("sons inherit","הבנים יורשים","די זין ירשנען"),R("daughters are fed","הבנות ניזונות","די טעכטער ווערן געשפייזט"),G],[R("Small estate 💰","נכסים מועטים 💰","א קליינע ירושה 💰"),R("daughters are fed","הבנות ניזונות","די טעכטער ווערן געשפייזט"),R("sons go begging","הבנים ישאלו על הפתחים","די זין גייען בעטלען"),RD]];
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
 const bx=[[R("Tanna Kamma","תנא קמא","תנא קמא"),R("sale is void ✗","מכרן בטל ✗","דער פארקויף איז בטל ✗"),RD],[R("Rabban Shimon ben Gamliel","רשב״ג","רשב״ג"),R("stands – power of beis din ✓","קיים – כח בית דין ✓","גילטיג – כח פון בית דין ✓"),G]];
 bx.forEach((b,i)=>{const x=X(20+i*250,li,230);h+=BOX(x,280,230,96,b[2])+T(x+115,314,L(b[0],li),{fs:L(b[0],li).length>14?15:19,c:b[2],fw:800})+T(x+115,352,L(b[1],li),{fs:15,c:"#14213a",fw:800})});
 h+=BOX(20,392,480,60,GD,.08)+T(260,428,L(R("Announced first (igeres bikores) – always stands","עשו אגרת בקורת – תמיד קיים","האבן מכריז געווען (אגרת בקורת) – שטענדיג גילטיג"),li),{fs:16,c:"#14213a",fw:800});
 return SV(h,468)}

const map={"1-1":[R("Wedding days","ימי הנישואין","די חתונה טעג"),weekSVG],"1-2":[R("The kesubah amounts","סכום הכתובה","די כתובה סכום"),amtSVG],
 "2-2":[R("The mouth that forbade","הפה שאסר","דאס מויל וואס האט פארבאטן"),pehSVG],"3-8":[R("Sale or kenas","מכר או קנס","מכר אדער קנס"),ageSVG],
 "4-10":[R("Kesubas benin dichrin – family tree","כתובת בנין דכרין – אילן","כתובת בנין דכרין – משפחה בוים"),bdSVG],"5-5":[R("Maidservants and her tasks","השפחות והמלאכות","די דינסטן און די ארבעט"),maidSVG],
 "6-5":[R("The least dowry","נדוניא מינימלית","די קלענסטע נדוניא"),dowSVG],"7-10":[R("Forced to divorce","כופין להוציא","מ׳צווינגט צו געבן א גט"),forceSVG],
 "8-1":[R("When may she sell?","מתי יכולה למכור?","ווען מעג זי פארקויפן?"),sellSVG],"9-7":[R("Only with an oath","רק בשבועה","נאר מיט א שבועה"),oathSVG],
 "10-4":[R("Dividing between three wives","חלוקה בין שלש נשים","טיילן צווישן דריי ווייבער"),threeSVG],"11-5":[R("A mistake in beis din's price","טעות בשום הדיינין","א טעות אינעם בית דין׳ס פרייז"),bdsSVG],"12-4":[R("Father's house or husband's house","בית אביה או בית בעלה","טאטנ׳ס הויז אדער מאנ׳ס הויז"),houseSVG],
 "13-3":[R("Large or small estate","נכסים מרובים או מועטים","גרויסע אדער קליינע ירושה"),estSVG],"13-10":[R("Three lands","שלש ארצות","דריי לענדער"),mapSVG]};
(window.PX.kesubos||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
window.KESPIC=map;
})();
