// Sotah – pictures (Bartenura-based, our own drawings and wording). One picture per mishna slot, added as the last flow step.
(function(){
const R=(en,he,yi)=>[en,he,yi];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||18}" font-weight="${o.fw||700}" fill="${o.c||"#1f2633"}" text-anchor="${o.a||"middle"}" font-family="Heebo,sans-serif">${/[֐-׿]/.test(s)?"⁧"+E(s)+"⁩":E(s)}</text>`;
const L=(t,li)=>Array.isArray(t)?t[li]:t;
const BOX=(x,y,w,h,c,o=.1,rx=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="2.5"/>`;
const SV=(h,H)=>`<svg viewBox="0 0 520 ${H}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr;max-width:540px;display:block;margin:0 auto">${h}</svg>`;
const TTL=(t,li)=>T(260,34,L(t,li),{fs:21,c:"#1d3e7a",fw:800});
const G="#2e7d32",RD="#c62828",BL="#1d3e7a",GD="#b8860b",GR="#555",BR="#8d6e63";
const X=(x,li,w=0)=>li?520-x-w:x;               // mirror for he/yi
const AR=(x1,y1,x2,y2,c="#555")=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5"/><path d="M${x2} ${y2} L${x2-h*Math.cos(a-.45)} ${y2-h*Math.sin(a-.45)} L${x2-h*Math.cos(a+.45)} ${y2-h*Math.sin(a+.45)}Z" fill="${c}"/>`};
const LN=(x1,y1,x2,y2,c="#888",w=2.5,d="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""}/>`;
const fs=(s,base,max)=>s.length>max?Math.max(12,Math.round(base*max/s.length)):base; // shrink long labels to fit

// 1:1 – warning and seclusion: how many witnesses
function warnSVG(li){let h=TTL(R("Warning, seclusion, drinking","קינוי, סתירה, שתיה","ווארענען, אליין-זיין, טרינקען"),li);
 const st=[[R("① The warning","① הקינוי","① די ווארענונג"),R("before 2 witnesses","בפני שנים","פאר 2 עדים"),R("all agree","לדברי הכל","אלע מודה"),BL],
           [R("② Seclusion","② הסתירה","② אליין-זיין"),R("how many witnesses?","כמה עדים?","וויפיל עדים?"),"",GD],
           [R("③ She drinks","③ שותה","③ זי טרינקט"),R("🏺 the bitter water","🏺 המים המרים","🏺 די ביטערע וואסער"),"",G]];
 st.forEach((s,i)=>{const x=X(14+i*170,li,152);h+=BOX(x,62,152,112,s[3],.12)+T(x+76,94,L(s[0],li),{fs:18,c:s[3],fw:800})+T(x+76,126,L(s[1],li),{fs:fs(L(s[1],li),15,15),c:"#14213a"})+(s[2]?T(x+76,156,L(s[2],li),{fs:15,c:GR}):"");
  if(i<2){const a=li?x-4:x+156,b=li?x-14:x+166;h+=AR(a,118,b,118)}});
 const ra=X(24,li,226),rb=X(270,li,226);
 h+=BOX(ra,200,226,92,GR,.06)+BOX(rb,200,226,92,G,.14);
 h+=T(ra+113,232,L(R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),li),{fs:18,c:BL,fw:800})+T(ra+113,266,L(R("one witness, or the husband","עד אחד או על פי עצמו","איין עד, אדער דער מאן"),li),{fs:15,c:"#14213a"});
 h+=T(rb+113,232,L(R("Rabbi Yehoshua ✓","רבי יהושע ✓","רבי יהושע ✓"),li),{fs:18,c:G,fw:800})+T(rb+113,266,L(R("two witnesses","שני עדים","צוויי עדים"),li),{fs:16,c:"#14213a"});
 h+=T(260,322,L(R("About step ② – the seclusion","על שלב ② – הסתירה","וועגן טריט ② – דאס אליין-זיין"),li),{fs:15,c:GR});
 return SV(h,338)}

// 2:2 – preparing the water
function waterSVG(li){let h=TTL(R("Preparing the water","הכנת המים","צוגרייטן די וואסער"),li);
 const cx=X(130,li);
 // clay cup
 h+=`<path d="M${cx-58} 92 L${cx+58} 92 L${cx+44} 176 Q${cx} 190 ${cx-44} 176 Z" fill="${BR}" fill-opacity=".35" stroke="${BR}" stroke-width="3"/>`;
 h+=`<path d="M${cx-52} 108 L${cx+52} 108 L${cx+48} 128 L${cx-48} 128Z" fill="#4fa3e0" fill-opacity=".45"/>`;
 h+=`<circle cx="${cx-14}" cy="113" r="3" fill="#6d4c41"/><circle cx="${cx+6}" cy="116" r="2.5" fill="#6d4c41"/><circle cx="${cx+20}" cy="112" r="3" fill="#6d4c41"/>`;
 h+=T(cx,212,L(R("a new clay cup","כלי חרס חדשה","א נייער ערדענער כוס"),li),{fs:16,c:BR,fw:800});
 const rx=X(250,li,250),tx=li?rx+250-8:rx+8,a=li?"end":"start";
 const rows=[[R("💧 ½ log of water from the kiyor","💧 חצי לוג מים מן הכיור","💧 א האלבער לוג וואסער פון כיור"),BL],
             [R("(Rabbi Yehuda: a revi'is)","(רבי יהודה: רביעית)","(רבי יהודה: א רביעית)"),GR],
             [R("🏛 into the Heichal, to the right","🏛 נכנס להיכל, פונה לימינו","🏛 אריין אין היכל, רעכטס"),BL],
             [R("lift the marble tile by its ring","מגביה טבלא של שיש בטבעת","מ׳הייבט אויף די מירמל-פלאטע"),BL],
             [R("take dust from under it","נוטל עפר מתחתיה","נעמט ערד פון אונטער איר"),BR],
             [R("enough to be seen on the water","כדי שיראה על המים","גענוג אז מ׳זאל עס זען אויף די וואסער"),G]];
 rows.forEach((r,i)=>h+=T(tx,90+i*30,L(r[0],li),{fs:i==1?14:15,c:r[1],a,fw:i==1?600:800}));
 // tile with ring
 const tl=X(300,li,150);
 h+=`<rect x="${tl}" y="262" width="150" height="40" rx="4" fill="#eceff1" stroke="#90a4ae" stroke-width="2.5"/><circle cx="${tl+75}" cy="282" r="9" fill="none" stroke="${GD}" stroke-width="3"/>`;
 h+=T(tl+75,322,L(R("marble tile, 1 amah","טבלא של שיש, אמה","מירמל-פלאטע, 1 אמה"),li),{fs:14,c:GR});
 return SV(h,340)}

// 5:2 – a sheini makes a shlishi?
function chainSVG(li){let h=TTL(R("Does a sheini make a shlishi?","שני עושה שלישי?","מאכט א שני א שלישי?"),li);
 const st=[[R("dead sheretz","שרץ מת","טויטער שרץ"),R("av hatumah","אב הטומאה","אב הטומאה"),"#6a1b9a"],
           [R("clay oven","תנור חרס","ערדענער אויוון"),R("rishon","ראשון","ראשון"),RD],
           [R("loaf inside","ככר בתוכו","לאבן ברויט"),R("sheini","שני","שני"),"#e65100"],
           [R("food it touches","אוכל שנגע","עסן וואס ער רירט"),R("shlishi?","שלישי?","שלישי?"),BL]];
 st.forEach((s,i)=>{const x=X(10+i*128,li,112);h+=BOX(x,64,112,96,s[2],.12)+T(x+56,100,L(s[0],li),{fs:fs(L(s[0],li),15,14),c:"#14213a"})+T(x+56,138,L(s[1],li),{fs:17,c:s[2],fw:800});
  if(i<3){const a=li?x-2:x+114,b=li?x-14:x+126;h+=AR(a,112,b,112)}});
 const ca=X(20,li,230),cb=X(270,li,230);
 h+=BOX(ca,186,230,96,G,.14)+BOX(cb,186,230,96,RD,.1);
 h+=T(ca+115,220,L(R("Chullin","חולין","חולין"),li),{fs:19,c:G,fw:800})+T(ca+115,256,L(R("the shlishi stays tahor ✓","השלישי טהור ✓","דער שלישי בלייבט טהור ✓"),li),{fs:15,c:"#14213a"});
 h+=T(cb+115,220,L(R("Terumah","תרומה","תרומה"),li),{fs:19,c:RD,fw:800})+T(cb+115,256,L(R("the shlishi is tamei","השלישי טמא","דער שלישי איז טמא"),li),{fs:15,c:"#14213a"});
 h+=T(260,312,L(R("The halacha – not like Rabbi Akiva","הלכה – שלא כרבי עקיבא","די הלכה – נישט ווי רבי עקיבא"),li),{fs:15,c:GR});
 return SV(h,328)}

// 5:3 – around a city of the Levi'im
function cityRingSVG(li){let h=TTL(R("Around a city of the Levi'im","סביב עיר הלוים","ארום א שטאט פון די לויים"),li);
 const cx=X(150,li),cy=200;
 h+=`<rect x="${cx-130}" y="${cy-130}" width="260" height="260" rx="10" fill="#a5d6a7" fill-opacity=".35" stroke="${G}" stroke-width="2.5" stroke-dasharray="7 5"/>`;
 h+=`<rect x="${cx-85}" y="${cy-85}" width="170" height="170" rx="8" fill="#fff8e1" stroke="${GD}" stroke-width="2.5"/>`;
 h+=`<rect x="${cx-38}" y="${cy-38}" width="76" height="76" rx="6" fill="#cfd8dc" stroke="#546e7a" stroke-width="3"/>`;
 h+=T(cx,cy+6,L(R("city","עיר","שטאט"),li),{fs:16,c:"#263238",fw:800});
 h+=T(cx,cy-56,L(R("1000","1000","1000"),li),{fs:15,c:GD,fw:800});
 h+=T(cx,cy-100,L(R("up to 2000","עד 2000","ביז 2000"),li),{fs:15,c:G,fw:800});
 const tx=X(300,li,210),a=li?"end":"start",px=li?tx+210:tx;
 h+=BOX(tx,70,210,62,GD,.12)+T(px+(li?-10:10),106,L(R("1000 amos – migrash","1000 אמה – מגרש","1000 אמות – מגרש"),li),{fs:15,c:"#14213a",a});
 h+=T(px+(li?-10:10),160,L(R("open land, no planting","רחבה פנויה, בלי זריעה","אפענער פלאץ, אן זייען"),li),{fs:13,c:GR,a,fw:600});
 h+=BOX(tx,186,210,74,GR,.06)+T(px+(li?-10:10),214,L(R("Rabbi Akiva:","רבי עקיבא:","רבי עקיבא:"),li),{fs:15,c:BL,a})+T(px+(li?-10:10),242,L(R("2000 = techum Shabbos","2000 = תחום שבת","2000 = תחום שבת"),li),{fs:14,c:"#14213a",a,fw:600});
 h+=BOX(tx,270,210,84,G,.14)+T(px+(li?-10:10),298,L(R("Rabbi Eliezer son of","רבי אליעזר בנו של","רבי אליעזר דער זון פון"),li),{fs:14,c:G,a})+T(px+(li?-10:10),318,L(R("Rabbi Yose HaGlili ✓","רבי יוסי הגלילי ✓","רבי יוסי הגלילי ✓"),li),{fs:14,c:G,a})+T(px+(li?-10:10),342,L(R("the rest – fields, vineyards","השאר – שדות וכרמים","די רעשט – פעלדער, וויינגערטנער"),li),{fs:13,c:"#14213a",a,fw:600});
 return SV(h,372)}

// 5:4 – how they sang the Shirah
function shiraSVG(li){let h=TTL(R("How did they answer Moshe?","כיצד ענו אחרי משה?","ווי אזוי האבן זיי נאכגעענטפערט משה׳ן?"),li);
 const col=(x0,title,c,lines)=>{let s=BOX(x0,58,236,260,c,.08)+T(x0+118,88,L(title,li),{fs:fs(L(title,li),17,24),c,fw:800});
  lines.forEach((l,i)=>{const who=l[0],y=124+i*38;s+=`<rect x="${x0+12}" y="${y-22}" width="212" height="30" rx="8" fill="${who?"#e3f2fd":"#fffde7"}" stroke="${who?BL:GD}" stroke-width="1.5"/>`+T(x0+118,y,L(l[1],li),{fs:fs(L(l[1],li),14,24),c:"#14213a",fw:600})});return s};
 const M=R("Moshe: ","משה: ","משה: "),A=R("All: ","כולם: ","אלע: ");
 const j=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
 h+=col(X(14,li,236),R("Rabbi Akiva – like Hallel","רבי עקיבא – כהלל","רבי עקיבא – ווי הלל"),BL,[
   [1,j(M,R("'Ashira laShem'","״אשירה לה׳״","״אשירה לה׳״"))],[0,j(A,R("'Ashira laShem'","״אשירה לה׳״","״אשירה לה׳״"))],
   [1,j(M,R("'Ozi vezimras…'","״עזי וזמרת…״","״עזי וזמרת…״"))],[0,j(A,R("'Ashira laShem'","״אשירה לה׳״","״אשירה לה׳״"))],
   [1,j(M,R("'Hashem ish milchamah…'","״ה׳ איש מלחמה…״","״ה׳ איש מלחמה…״"))],[0,j(A,R("'Ashira laShem'","״אשירה לה׳״","״אשירה לה׳״"))]]);
 h+=col(X(270,li,236),R("Rabbi Nechemyah – like Shema","רבי נחמיה – כשמע","רבי נחמיה – ווי שמע"),"#6a1b9a",[
   [1,j(M,R("'Ashira laShem'","״אשירה לה׳״","״אשירה לה׳״"))],[0,j(A,R("'Ashira laShem'","״אשירה לה׳״","״אשירה לה׳״"))],
   [1,j(M,R("'Ozi vezimras…'","״עזי וזמרת…״","״עזי וזמרת…״"))],[0,j(A,R("'Ozi vezimras…'","״עזי וזמרת…״","״עזי וזמרת…״"))],
   [1,j(M,R("'Hashem ish milchamah…'","״ה׳ איש מלחמה…״","״ה׳ איש מלחמה…״"))],[0,j(A,R("'Hashem ish milchamah…'","״ה׳ איש מלחמה…״","״ה׳ איש מלחמה…״"))]]);
 h+=T(260,344,L(R("Answer only the opening words – or say every word after him","עונים ראשי פרקים – או אומרים הכל אחריו","נאר די ערשטע ווערטער – אדער יעדעס ווארט נאך אים"),li),{fs:14,c:GR});
 return SV(h,360)}

// 6:4 / 9:8 – one side against the other
function scaleSVG(title,sayL,sayR,rows,note){return li=>{let h=TTL(title,li);
 const hd=X(20,li,480);
 h+=`<rect x="20" y="58" width="480" height="40" rx="8" fill="${BL}"/>`;
 const c1=X(20,li,160),c2=X(180,li,160),c3=X(340,li,160);
 h+=T(c1+80,84,L(sayL,li),{fs:15,c:"#fff"})+T(c2+80,84,L(sayR,li),{fs:15,c:"#fff"})+T(c3+80,84,L(R("Result","דין","דין"),li),{fs:15,c:"#fff"});
 rows.forEach((r,i)=>{const y=104+i*54,ok=r[2];
  h+=`<rect x="20" y="${y}" width="480" height="48" rx="6" fill="${ok?"#e8f5e9":"#ffebee"}" stroke="#ddd"/>`;
  const dots=(n,cx,c,w)=>{let s="";for(let k=0;k<n;k++){const px=cx+(k-(n-1)/2)*26;s+=`<circle cx="${px}" cy="${y+18}" r="9" fill="${c}"/><rect x="${px-9}" y="${y+28}" width="18" height="12" rx="5" fill="${c}"/>`}return s};
  h+=dots(r[0],c1+80,r[4]?"#ad1457":RD)+dots(r[1],c2+80,r[4]?"#ad1457":"#546e7a");
  h+=T(c3+80,y+31,L(r[3],li),{fs:fs(L(r[3],li),15,16),c:ok?G:RD,fw:800})});
 h+=T(260,104+rows.length*54+26,L(note,li),{fs:14,c:GR});
 return SV(h,104+rows.length*54+44)}}
const R64=[[1,1,1,R("✓ she drinks","✓ שותה","✓ טרינקט")],[1,1,1,R("✓ she drinks","✓ שותה","✓ טרינקט"),1],[1,2,1,R("✓ she drinks","✓ שותה","✓ טרינקט")],[2,1,0,R("✗ does not drink","✗ לא שותה","✗ טרינקט נישט")]];
const sc64=scaleSVG(R("Witnesses against each other","עד מול עד","עדים קעגן עדים"),R("'she became tamei'","״נטמאת״","״טמא געווארן״"),R("'she did not'","״לא נטמאת״","״נישט״"),R64,R("(pink = women) · if the 'tamei' witness came first, he counts like two","(ורוד = נשים) · בא הראשון תחלה – כבי תרי","(ראזע = פרויען) · ווען דער ״טמא״ עד איז געקומען ערשט – ווי צוויי"));
const R98=[[1,1,1,R("✓ break the neck","✓ עורפין","✓ עגלה ערופה")],[1,1,1,R("✓ break the neck","✓ עורפין","✓ עגלה ערופה"),1],[1,2,1,R("✓ break the neck","✓ עורפין","✓ עגלה ערופה")],[2,1,0,R("✗ no eglah arufah","✗ אין עורפין","✗ נישט")]];
const sc98=scaleSVG(R("'I saw the killer' – 'you did not'","״ראיתי״ – ״לא ראית״","״איך האב געזען״ – ״נישט״"),R("'I saw'","״ראיתי״","״געזען״"),R("'you did not'","״לא ראית״","״נישט״"),R98,R("(pink = women) · if one came first and said 'I saw', he counts like two","(ורוד = נשים) · בא אחד תחלה ואמר ראיתי – כבי תרי","(ראזע = פרויען) · ווען איינער איז געקומען ערשט – ווי צוויי"));

// 7:5 – Har Gerizim and Har Eival
function mountSVG(li){let h=TTL(R("Har Gerizim and Har Eival","הר גריזים והר עיבל","הר גריזים און הר עיבל"),li);
 const gx=X(110,li),ex=X(410,li);
 const mt=(cx,c)=>`<path d="M${cx-100} 250 L${cx} 96 L${cx+100} 250Z" fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="3"/>`;
 h+=mt(gx,G)+mt(ex,RD);
 h+=T(gx,78,L(R("Har Gerizim","הר גריזים","הר גריזים"),li),{fs:17,c:G,fw:800})+T(ex,78,L(R("Har Eival","הר עיבל","הר עיבל"),li),{fs:17,c:RD,fw:800});
 h+=T(gx,170,L(R("6 tribes","6 שבטים","6 שבטים"),li),{fs:16,c:"#14213a"})+T(ex,170,L(R("6 tribes","6 שבטים","6 שבטים"),li),{fs:16,c:"#14213a"});
 // valley: aron, kohanim ring, levi'im ring
 h+=`<ellipse cx="260" cy="226" rx="62" ry="30" fill="#e3f2fd" stroke="${BL}" stroke-width="2"/><ellipse cx="260" cy="226" rx="40" ry="19" fill="#fff3e0" stroke="${GD}" stroke-width="2"/><rect x="246" y="217" width="28" height="18" rx="3" fill="${GD}"/>`;
 h+=T(260,276,L(R("Aron · kohanim · Levi'im","ארון · כהנים · לוים","ארון · כהנים · לויים"),li),{fs:14,c:BL});
 const sg=gx<260?-1:1,se=ex<260?-1:1;
 h+=AR(260+sg*42,208,gx-sg*58,172,G)+AR(260+se*42,208,ex-se*58,172,RD);
 const ba=X(20,li,230),bb=X(270,li,230);
 h+=BOX(ba,298,230,64,G,.12)+BOX(bb,298,230,64,RD,.1);
 h+=T(ba+115,324,L(R("facing it: 'Baruch…'","פונים אליו: ״ברוך…״","זיך געווענדט: ״ברוך…״"),li),{fs:15,c:G})+T(ba+115,350,L(R("all answer Amen","כולם עונים אמן","אלע ענטפערן אמן"),li),{fs:14,c:"#14213a",fw:600});
 h+=T(bb+115,324,L(R("facing it: 'Arur…'","פונים אליו: ״ארור…״","זיך געווענדט: ״ארור…״"),li),{fs:15,c:RD})+T(bb+115,350,L(R("all answer Amen","כולם עונים אמן","אלע ענטפערן אמן"),li),{fs:14,c:"#14213a",fw:600});
 return SV(h,378)}

// 7:6 – how high the kohanim lift their hands
function handsSVG(li){let h=TTL(R("How high are the hands lifted?","עד היכן נושאים כפים?","ווי הויך הייבט מען די הענט?"),li);
 const fig=(cx,hy,c,tz)=>{let s=`<circle cx="${cx}" cy="120" r="20" fill="#ffe0b2" stroke="#6d4c41" stroke-width="2.5"/>`+
  `<path d="M${cx-30} 150 Q${cx} 140 ${cx+30} 150 L${cx+34} 260 L${cx-34} 260Z" fill="#fafafa" stroke="#90a4ae" stroke-width="2.5"/>`+
  `<path d="M${cx-28} 156 L${cx-50} ${hy+14} L${cx-46} ${hy}" fill="none" stroke="#6d4c41" stroke-width="5" stroke-linecap="round"/>`+
  `<path d="M${cx+28} 156 L${cx+50} ${hy+14} L${cx+46} ${hy}" fill="none" stroke="#6d4c41" stroke-width="5" stroke-linecap="round"/>`;
  if(tz)s+=`<rect x="${cx-16}" y="104" width="32" height="8" rx="2" fill="${GD}"/>`;
  s+=`<line x1="${cx-70}" y1="${hy}" x2="${cx+70}" y2="${hy}" stroke="${c}" stroke-width="2" stroke-dasharray="5 4"/>`;return s};
 const P=[[X(90,li),R("Outside the Mikdash","במדינה","אינדרויסן פון מקדש"),R("opposite the shoulders","כנגד כתפיהן","אקעגן די פלייצעס"),152,BL,0],
          [260,R("In the Mikdash","במקדש","אין בית המקדש"),R("above the head","על גבי ראשיהן","העכער דעם קאפ"),80,G,0],
          [X(430,li),R("Kohen Gadol","כהן גדול","כהן גדול"),R("not above the tzitz ✓","לא למעלה מן הציץ ✓","נישט העכער דעם ציץ ✓"),102,GD,1]];
 P.forEach(p=>{h+=fig(p[0],p[3],p[4],p[5])+T(p[0],290,L(p[1],li),{fs:16,c:p[4],fw:800})+T(p[0],316,L(p[2],li),{fs:fs(L(p[2],li),14,18),c:"#14213a",fw:600})});
 h+=T(260,350,L(R("(Rabbi Yehuda: even the Kohen Gadol above the tzitz)","(רבי יהודה: אף כהן גדול למעלה מן הציץ)","(רבי יהודה: אפילו דער כהן גדול העכער דעם ציץ)"),li),{fs:13,c:GR,fw:600});
 return SV(h,366)}

// 7:7 / 7:8 – handing on the Sefer Torah
function passSVG(king){return li=>{let h=TTL(king?R("Hakhel – the Sefer Torah to the king","הקהל – ספר התורה למלך","הקהל – די ספר תורה צום מלך"):R("Yom Kippur – the Sefer Torah to the Kohen Gadol","יום הכפורים – ספר תורה לכהן גדול","יום כיפור – די ספר תורה צום כהן גדול"),li);
 const P=[R("chazan","חזן הכנסת","חזן"),R("rosh hakneses","ראש הכנסת","ראש הכנסת"),R("segan","סגן","סגן"),R("Kohen Gadol","כהן גדול","כהן גדול")];
 if(king)P.push(R("👑 king","👑 מלך","👑 מלך"));
 const n=P.length,w=king?92:116,gap=(480-n*w)/(n-1);
 P.forEach((p,i)=>{const x=X(20+i*(w+gap),li,w),c=i==n-1?G:BL;h+=BOX(x,70,w,64,c,i==n-1?.18:.08)+T(x+w/2,108,L(p,li),{fs:Math.min(15,Math.floor((w-10)/(L(p,li).length*0.6))),c:"#14213a",fw:800});
  if(i<n-1){const a=li?x-2:x+w+2,b=li?x-gap+4:x+w+gap-4;h+=AR(a,102,b,102,GD)}});
 h+=`<g transform="translate(${X(240,li,40)},150)"><rect x="0" y="6" width="40" height="34" rx="4" fill="#fff8e1" stroke="${GD}" stroke-width="2"/><rect x="-4" y="0" width="8" height="46" rx="3" fill="${BR}"/><rect x="36" y="0" width="8" height="46" rx="3" fill="${BR}"/></g>`;
 const lines=king?[[R("The king stands to receive it,","המלך עומד ומקבל,","דער מלך שטייט אויף צו נעמען,"),BL],[R("and reads sitting (Agrippas read standing)","וקורא יושב (אגריפס קרא עומד)","און ליינט זיצנדיג (אגריפס – שטייענדיג)"),"#14213a"],[R("on a wooden platform in the Azarah","על בימה של עץ בעזרה","אויף א הילצערנע בימה אין דער עזרה"),GR]]
                 :[[R("All for the honor of the Kohen Gadol","הכל משום כבוד כהן גדול","אלעס צום כבוד פון כהן גדול"),BL],[R("He stands to receive it and reads standing","עומד ומקבל, וקורא עומד","ער שטייט אויף צו נעמען און ליינט שטייענדיג"),"#14213a"],[R("'Uve'asor' (far away) – he says by heart","״ובעשור״ – על פה","״ובעשור״ (ווייט) – אויסנווייניג"),GR]];
 lines.forEach((l,i)=>h+=T(260,230+i*32,L(l[0],li),{fs:fs(L(l[0],li),16,40),c:l[1],fw:i?600:800}));
 return SV(h,318)}}

// 8:2 / 8:3 – five fruit trees make a vineyard
function treesSVG(li){let h=TTL(R("When is it a 'vineyard'?","מתי נקרא כרם?","ווען הייסט עס א וויינגארטן?"),li);
 const tree=(x,y,c)=>`<rect x="${x-4}" y="${y}" width="8" height="22" fill="#6d4c41"/><circle cx="${x}" cy="${y-6}" r="17" fill="${c}" fill-opacity=".8"/><circle cx="${x-6}" cy="${y-4}" r="3" fill="#c62828"/><circle cx="${x+7}" cy="${y-10}" r="3" fill="#c62828"/>`;
 const A=X(20,li,230),B=X(270,li,230);
 h+=BOX(A,58,230,222,G,.1)+BOX(B,58,230,222,RD,.07);
 [[70,110],[160,110],[70,180],[160,180],[115,240]].forEach(p=>h+=tree(A+p[0]+(li?0:0),p[1],G));
 [[70,120],[160,120],[70,200],[160,200]].forEach(p=>h+=tree(B+p[0],p[1],"#8bc34a"));
 h+=T(A+115,304,L(R("5 fruit trees: 2 opposite 2 + 1 'tail'","5 אילני מאכל: 2 כנגד 2 ואחת זנב","5 פרוכט ביימער: 2 אקעגן 2 + 1 ״עק״"),li),{fs:fs(L(R("5 fruit trees: 2 opposite 2 + 1 'tail'","5 אילני מאכל: 2 כנגד 2 ואחת זנב","5 פרוכט ביימער: 2 אקעגן 2 + 1 ״עק״"),li),14,30),c:G,fw:800});
 h+=T(A+115,330,L(R("a vineyard – he goes back ✓","כרם – חוזר ✓","א וויינגארטן – גייט צוריק ✓"),li),{fs:15,c:G,fw:800});
 h+=T(B+115,304,L(R("only 4 fruit trees","רק 4 אילני מאכל","נאר 4 פרוכט ביימער"),li),{fs:14,c:RD,fw:800});
 h+=T(B+115,330,L(R("not a vineyard – stays ✗","אינו כרם – אינו חוזר ✗","נישט קיין וויינגארטן – בלייבט ✗"),li),{fs:15,c:RD,fw:800});
 h+=T(260,362,L(R("Even 5 different kinds join together","אפילו מחמשה מינין – מצטרפין","אפילו 5 פארשידענע מינים – קומען זיך צוזאמען"),li),{fs:14,c:GR,fw:600});
 return SV(h,378)}

// 8:6 – guarding the battle lines
function linesSVG(li){let h=TTL(R("Guarding the battle lines","שמירת המערכה","היטן די מלחמה רייען"),li);
 const rows=[[R("captains – at the head","שרי צבאות – בראש","שרי צבאות – פארנט"),BL],[R("strong men – lift up whoever falls","זקיפין – מעמידים את הנופל","שטארקע מענער – הייבן אויף ווער עס פאלט"),G],
             [R("the fighters","הלוחמים","די קעמפער"),"#455a64"],[R("guards behind – so no one runs away","שומרים מאחור – שלא ינוסו","שומרים הינטן – אז קיינער זאל נישט אנטלויפן"),GD],[R("captains – at the rear","שרים – בעקבו של עם","שרים – הינטן"),BL]];
 rows.forEach((r,i)=>{const y=58+i*52;h+=`<rect x="40" y="${y}" width="440" height="40" rx="10" fill="${r[1]}" fill-opacity="${i==2?.22:.12}" stroke="${r[1]}" stroke-width="2"/>`+T(260,y+27,L(r[0],li),{fs:fs(L(r[0],li),16,36),c:"#14213a",fw:800});});
 h+=AR(X(18,li),300,X(18,li),78,"#90a4ae");
 h+=T(X(20,li),68,L(R("front","פנים","פארנט"),li),{fs:11,c:GR,fw:600});
 h+=T(260,340,L(R("The start of a defeat is running away","תחלת נפילה ניסה","דער אנהייב פון א מפלה איז אנטלויפן"),li),{fs:15,c:RD,fw:800});
 return SV(h,356)}

// 9:1 / 9:2 – which town brings the calf
function mapSVG(li){let h=TTL(R("Which town brings the calf?","איזו עיר מביאה את העגלה?","וועלכע שטאט ברענגט דאס קעלבל?"),li);
 const S=[X(250,li),200];
 const towns=[[X(110,li),110,R("town A","עיר א׳","שטאט א׳"),R("no beis din","אין בה בית דין","קיין בית דין"),0],[X(430,li),140,R("town B","עיר ב׳","שטאט ב׳"),R("has a beis din","יש בה בית דין","האט א בית דין"),1],[X(150,li),330,R("town C","עיר ג׳","שטאט ג׳"),R("has a beis din, farther","יש בה בית דין, רחוקה","האט א בית דין, ווייטער"),2]];
 towns.forEach(t=>{const c=t[4]==1?G:t[4]==0?"#9e9e9e":BL;h+=LN(S[0],S[1],t[0],t[1],c,2.5,"7 5");
  h+=`<rect x="${t[0]-26}" y="${t[1]-18}" width="52" height="34" rx="5" fill="#fff"/><path d="M${t[0]-26} ${t[1]-18} L${t[0]} ${t[1]-34} L${t[0]+26} ${t[1]-18}Z" fill="#fff"/><rect x="${t[0]-26}" y="${t[1]-18}" width="52" height="34" rx="5" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="2.5"/><path d="M${t[0]-26} ${t[1]-18} L${t[0]} ${t[1]-34} L${t[0]+26} ${t[1]-18}" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="2"/>`;
  h+=T(t[0],t[1]+38,L(t[2],li),{fs:15,c,fw:800})+T(t[0],t[1]+58,L(t[3],li),{fs:13,c:"#14213a",fw:600})});
 h+=`<circle cx="${S[0]}" cy="${S[1]}" r="11" fill="${RD}"/>`+T(S[0],S[1]-20,L(R("found here","נמצא כאן","מ׳האט געפונען דא"),li),{fs:14,c:RD,fw:800});
 h+=BOX(20,404,480,86,G,.1);
 h+=T(260,432,L(R("Town A is nearest – but has no beis din","עיר א׳ הקרובה – אין בה בית דין","שטאט א׳ איז די נאענטסטע – קיין בית דין"),li),{fs:14,c:"#14213a",fw:600});
 h+=T(260,462,L(R("→ town B (nearest with a beis din) brings it ✓","← עיר ב׳ (הקרובה שיש בה בית דין) מביאה ✓","← שטאט ב׳ (די נאענטסטע מיט א בית דין) ברענגט ✓"),li),{fs:14,c:G,fw:800});
 return SV(h,504)}

// 9:4 – measuring from where on the body
function bodySVG(li){let h=TTL(R("From where do they measure?","מאין מודדין?","פון וואו מעסט מען?"),li);
 const cx=X(140,li);
 h+=`<circle cx="${cx}" cy="96" r="30" fill="#ffe0b2" stroke="#6d4c41" stroke-width="2.5"/>`;
 h+=`<path d="M${cx-46} 150 Q${cx} 134 ${cx+46} 150 L${cx+50} 320 L${cx-50} 320Z" fill="#eceff1" stroke="#90a4ae" stroke-width="2.5"/>`;
 h+=`<rect x="${cx-10}" y="126" width="20" height="16" fill="#ffe0b2" stroke="#6d4c41" stroke-width="2"/>`;
 const pts=[[100,88,R("Rabbi Akiva – the nose ✓","רבי עקיבא – החוטם ✓","רבי עקיבא – די נאז ✓"),G,R("'breath of life in his nostrils'","״נשמת רוח חיים באפיו״","״דער אטעם פון לעבן אין די נאזלעכער״")],
            [134,160,R("Rabbi Eliezer ben Yaakov – the neck","רבי אליעזר בן יעקב – הצואר","רבי אליעזר בן יעקב – דער האלדז"),GD,R("where he was made 'slain'","מקום שנעשה חלל","וואו ער איז געהרגעט געווארן")],
            [236,236,R("Rabbi Eliezer – the navel","רבי אליעזר – הטבור","רבי אליעזר – דער פופיק"),BL,R("life is mainly there","עיקר חיותא","דארט איז דאס לעבן")]];
 pts.forEach(p=>{const y=p[0],ly=p[1],tx=X(240,li),a=li?"end":"start";h+=`<circle cx="${cx}" cy="${y}" r="7" fill="${p[3]}"/>`+`<polyline points="${cx+(li?-8:8)},${y} ${X(212,li)},${ly-5} ${tx+(li?6:-6)},${ly-5}" fill="none" stroke="${p[3]}" stroke-width="2" stroke-dasharray="4 4"/>`;
  h+=T(tx,ly,L(p[2],li),{fs:fs(L(p[2],li),15,26),c:p[3],a,fw:800})+T(tx,ly+22,L(p[4],li),{fs:fs(L(p[4],li),13,32),c:"#14213a",a,fw:600})});
 h+=T(260,352,L(R("The halacha follows Rabbi Akiva","הלכה כרבי עקיבא","די הלכה איז ווי רבי עקיבא"),li),{fs:15,c:G,fw:800});
 return SV(h,368)}

// 9:15 – Rabbi Pinchas ben Yair's ladder
function ladderSVG(li){let h=TTL(R("Rabbi Pinchas ben Yair's ladder","סולם רבי פנחס בן יאיר","רבי פנחס בן יאיר׳ס לייטער"),li);
 const st=[R("zeal","זריזות","זריזות"),R("cleanliness","נקיות","נקיות"),R("purity","טהרה","טהרה"),R("separation","פרישות","פרישות"),R("holiness","קדושה","קדושה"),R("humility","ענוה","ענוה"),R("fear of sin","יראת חטא","יראת חטא"),R("chassidus","חסידות","חסידות"),R("Ruach HaKodesh","רוח הקודש","רוח הקודש"),R("techiyas hameisim","תחיית המתים","תחיית המתים")];
 const top=70,step=44,n=st.length,bot=top+(n-1)*step;
 h+=LN(150,top-24,150,bot+26,BR,6)+LN(370,top-24,370,bot+26,BR,6);
 st.forEach((s,i)=>{const y=bot-i*step,t=i/(n-1),c=i==n-1?GD:`rgb(${Math.round(46+t*20)},${Math.round(125-t*40)},${Math.round(50+t*120)})`;
  h+=`<rect x="146" y="${y-16}" width="228" height="32" rx="8" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="2"/>`+T(260,y+6,L(s,li),{fs:16,c:"#14213a",fw:800});
  h+=T(X(116,li),y+6,String(i+1),{fs:15,c:GR,fw:800})});
 h+=AR(X(420,li),bot+10,X(420,li),top-10,GD);
 h+=T(260,bot+58,L(R("…and techiyas hameisim comes through Eliyahu, remembered for good","…ותחיית המתים בא על ידי אליהו זכור לטוב","…און תחיית המתים קומט דורך אליהו זכור לטוב"),li),{fs:13,c:GD,fw:800});
 return SV(h,bot+76)}

// 3:2 – the order: drinking, then her mincha
function orderSVG(li){let h=TTL(R("First she drinks, then her mincha","משקה, ואחר כך מקריב את מנחתה","ערשט טרינקט זי, דערנאך די מנחה"),li);
 const d=li?-1:1,SK="#e8b98a",FL=(x,y,s)=>`<path d="M${x-16*s} ${y} Q${x-11*s} ${y-17*s} ${x} ${y-17*s} Q${x+11*s} ${y-17*s} ${x+16*s} ${y}Z" fill="#fff8e1" stroke="#a1887f" stroke-width="1.6"/>`;
 const VES=(x,y)=>FL(x,y,1)+`<path d="M${x-20} ${y} H${x+20} L${x+13} ${y+18} H${x-13}Z" fill="#cfd8dc" stroke="#546e7a" stroke-width="2"/>`;
 // 1 – drinking
 const dx=X(20,li,480);h+=BOX(dx,52,480,66,G,.12)+T(X(48,li),94,"①",{fs:26,c:G,fw:800});
 const cx=X(110,li);h+=`<path d="M${cx-22} 66 H${cx+22} L${cx+15} 106 H${cx-15}Z" fill="${BR}" fill-opacity=".45" stroke="${BR}" stroke-width="2.4"/><path d="M${cx-19} 74 H${cx+19} L${cx+17} 84 H${cx-17}Z" fill="#4fa3e0"/>`;
 h+=T(X(310,li),92,L(R("She drinks the water","שותה את המים","זי טרינקט די וואסער"),li),{fs:18,c:G,fw:800});
 h+=AR(260,121,260,139,GD);
 // 2 – the mincha in four steps
 h+=BOX(20,144,480,178,BL,.05)+T(260,168,L(R("② Then her mincha","② ואחר כך מנחתה","② דערנאך איר מנחה"),li),{fs:17,c:BL,fw:800});
 const st=[[R("tenufah","תנופה","תנופה"),R("waves it","מניף","אהין און צוריק")],[R("hagashah","הגשה","הגשה"),R("SW corner","דרומית־מערבית","דרום-מערב עק")],[R("kemitzah","קמיצה","קמיצה"),R("takes a handful","מלוא קומצו","נעמט א הויפן")],[R("burning","הקטרה","הקטרה"),R("on the mizbeach","על המזבח","אויפן מזבח")]];
 st.forEach((x,i)=>{const w=104,g=14,bx=X(31+i*(w+g),li,w),c=bx+w/2;h+=BOX(bx,180,w,130,"#ffffff",.9,10).replace(/stroke="#ffffff"/,`stroke="${BL}"`);
  if(i==0)h+=VES(c,228)+AR(c-24,232,c-42,232,GD)+AR(c+24,232,c+42,232,GD)+AR(c,208,c,190,GD)+AR(c,249,c,266,GD);
  if(i==1)h+=`<rect x="${c-27}" y="194" width="54" height="54" fill="#d7ccc8" stroke="${BR}" stroke-width="2.4"/><circle cx="${c-25}" cy="246" r="9" fill="${RD}" fill-opacity=".85"/>`+T(c+2,263,L(R("south","דרום","דרום"),li),{fs:11.5,c:GR})+T(c-39,218,L(R("W","מע׳","מע׳"),li),{fs:11.5,c:GR});
  if(i==2)h+=VES(c,240)+`<path d="M${c-13} 208 q-3 -14 13 -14 q16 0 13 14 q-3 9 -13 9 q-10 0 -13 -9Z" fill="${SK}" stroke="#8d5524" stroke-width="1.8"/><path d="M${c-6} 197 v11 M${c} 196 v12 M${c+6} 197 v11" stroke="#8d5524" stroke-width="1.3"/>`;
  if(i==3)h+=`<rect x="${c-26}" y="230" width="52" height="26" fill="#d7ccc8" stroke="${BR}" stroke-width="2.4"/><path d="M${c} 192 q17 17 11 30 q-3 8 -11 8 q-9 0 -11 -8 q-2 -8 5 -14 q1 6 5 6 q-3 -11 1 -22Z" fill="#ff7043" stroke="#e64a19" stroke-width="1.6"/>`;
  h+=T(c,284,L(x[0],li),{fs:15,c:BL,fw:800})+T(c,302,L(x[1],li),{fs:fs(L(x[1],li),12.5,17),c:"#14213a",fw:600});
  if(i<3){const a=li?bx-1:bx+w+1,b=li?bx-g+1:bx+w+g-1;h+=AR(a,220,b,220,GD)}});
 h+=T(260,344,L(R("The rest is eaten by the kohanim","והשאר נאכל לכהנים","די רעשט עסן די כהנים"),li),{fs:15,c:"#14213a",fw:700});
 const A=X(20,li,234),B=X(266,li,234);
 h+=BOX(A,358,234,58,G,.14)+T(A+117,382,L(R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),li),{fs:16,c:G,fw:800})+T(A+117,404,L(R("drinking, then the mincha","השתיה, ואחר כך המנחה","ערשט טרינקען, דערנאך די מנחה"),li),{fs:13.5,c:"#14213a",fw:600});
 h+=BOX(B,358,234,58,GR,.06)+T(B+117,382,L(R("Rabbi Shimon","רבי שמעון","רבי שמעון"),li),{fs:16,c:BL,fw:800})+T(B+117,404,L(R("the mincha, then drinking","המנחה, ואחר כך השתיה","ערשט די מנחה, דערנאך טרינקען"),li),{fs:13.5,c:"#14213a",fw:600});
 h+=T(260,438,L(R("Rabbi Shimon agrees: if she already drank first, it is kosher","ומודה רבי שמעון: אם השקה ואחר כך הקריב, כשרה","רבי שמעון איז מודה: האט זי שוין ערשט געטרונקען, איז עס כשר"),li),{fs:14,c:GR,fw:600});
 return SV(h,452)}

// 3:4 – a merit holds back
function meritSVG(li){let h=TTL(R("A merit can hold it back","יש זכות תולה","א זכות קען אפהאלטן"),li);
 const yrs=[[1,R("1 year","שנה אחת","1 יאר")],[2,R("2 years","שתי שנים","2 יאר")],[3,R("3 years","שלש שנים","3 יאר")]];
 yrs.forEach((y,i)=>{const yy=78+i*56,w=y[0]*130;const x0=X(130,li,w);
  h+=T(X(70,li),yy+24,L(y[1],li),{fs:15,c:"#14213a",fw:800});
  h+=`<rect x="${x0}" y="${yy}" width="${w}" height="34" rx="8" fill="${GD}" fill-opacity="${.18+i*.12}" stroke="${GD}" stroke-width="2"/>`;
  for(let k=0;k<y[0];k++)h+=T(x0+65+k*130,yy+24,"⏳",{fs:18})});
 h+=BOX(20,256,480,86,BL,.08);
 h+=T(260,284,L(R("A merit of Torah – bringing the children to learn,","זכות תורה – מגדלת בניה לתורה,","א זכות פון תורה – פירן די קינדער לערנען,"),li),{fs:15,c:"#14213a",fw:700});
 h+=T(260,312,L(R("waiting for her husband who went to learn","וממתינה לבעלה שהלך ללמוד","ווארטן אויף איר מאן וואס איז אוועק לערנען"),li),{fs:15,c:"#14213a",fw:700});
 h+=T(260,368,L(R("If guilty and no merit – the signs show at once","אין לה זכות – מיד ניכר","קיין זכות – זעט מען עס תיכף"),li),{fs:14,c:RD,fw:800});
 return SV(h,384)}

// 4:2 – who caused it decides the kesubah
function causeSVG(li){let h=TTL(R("Who caused it? – the kesubah","מי גרם? – הכתובה","ווער איז גורם? – די כתובה"),li);
 const A=X(20,li,230),B=X(270,li,230);
 h+=BOX(A,60,230,236,RD,.08)+BOX(B,60,230,236,G,.12);
 h+=T(A+115,90,L(R("She caused it","היא גרמה","זי איז גורם"),li),{fs:18,c:RD,fw:800})+T(B+115,90,L(R("He caused it","הוא גרם","ער איז גורם"),li),{fs:18,c:G,fw:800});
 const la=[R("she says 'I am tamei'","אומרת ״טמאה אני״","זי זאגט ״איך בין טמא״"),R("witnesses came","באו עדים","עדים זענען געקומען"),R("she says 'I won't drink'","אומרת ״איני שותה״","זי זאגט ״איך טרינק נישט״")];
 const lb=[R("he says 'I won't have her drink'","אמר ״איני משקה״","ער זאגט ״איך לאז נישט טרינקען״"),R("he was with her on the way","בא עליה בדרך","ער איז געווען מיט איר אויפ׳ן וועג")];
 la.forEach((t,i)=>h+=T(A+115,134+i*36,L(t,li),{fs:fs(L(t,li),14,26),c:"#14213a",fw:600}));
 lb.forEach((t,i)=>h+=T(B+115,134+i*36,L(t,li),{fs:fs(L(t,li),14,26),c:"#14213a",fw:600}));
 h+=T(A+115,262,L(R("✗ no kesubah","✗ אין כתובה","✗ קיין כתובה"),li),{fs:18,c:RD,fw:800})+T(B+115,262,L(R("✓ gets the kesubah","✓ נוטלת כתובה","✓ באקומט די כתובה"),li),{fs:18,c:G,fw:800});
 h+=T(260,324,L(R("In both – she does not drink","בשניהם – אינה שותה","אין ביידע – זי טרינקט נישט"),li),{fs:14,c:GR,fw:600});
 return SV(h,340)}

// 1:9
function rewardSVG(li){let h=TTL(R("Reward is measure for measure – and even greater","וכן לענין הטובה – מידה טובה מרובה","שכר מדה כנגד מדה – און נאך מער"),li);
 const rows=[[R("Miriam","מרים","מרים"),R("waited for Moshe – one hour","המתינה למשה – שעה אחת","האט געווארט אויף משה – איין שעה"),R("all Yisroel waited for her – 7 days","נתעכבו לה ישראל – שבעה ימים","גאנץ כלל ישראל האט געווארט – 7 טעג"),"⏳"],
  [R("Yosef","יוסף","יוסף"),R("buried his father","קבר את אביו","האט באגראבן זיין טאטן"),R("Moshe himself took his bones","משה נתעסק בעצמותיו","משה אליין האט גענומען זיינע ביינער"),"⚱️"],
  [R("Moshe","משה","משה"),R("took Yosef's bones","לקח את עצמות יוסף","האט גענומען יוסף׳ס ביינער"),R("Hashem Himself buried him","המקום קברו","השי״ת אליין האט אים באגראבן"),"⛰️"]];
 rows.forEach((r,i)=>{const y=58+i*96;h+=BOX(14,y,492,84,i===1?GD:BL,.06,12);
  h+=T(X(64,li),y+40,r[3],{fs:26})+T(X(64,li),y+70,L(r[0],li),{fs:15,c:BL,fw:900});
  const W2=(t,x,c,b)=>{if(t.length<=20){h+=T(x,y+38,t,{fs:13.5,c,fw:b})}else{const m=t.lastIndexOf(" ",Math.ceil(t.length/2)+3);h+=T(x,y+28,t.slice(0,m),{fs:fs(t.slice(0,m),13.5,20),c,fw:b})+T(x,y+46,t.slice(m+1),{fs:fs(t.slice(m+1),13.5,20),c,fw:b})}};
  W2(L(r[1],li),X(205,li),"#37474f",800);
  h+=AR(X(290,li),y+38,X(314,li),y+38,GD);
  W2(L(r[2],li),X(405,li),G,900);
  h+=T(X(205,li),y+70,L(R("he did","עשה","האט געטון"),li),{fs:11.5,c:GR})+T(X(405,li),y+70,L(R("he received","קיבל","האט באקומען"),li),{fs:11.5,c:GR})});
 h+=T(260,358,L(R("And so for all tzaddikim – “the glory of Hashem shall gather you in”","וכן לכל הצדיקים – כבוד ה׳ יאספך","און אזוי פאר אלע צדיקים – ״כבוד ה׳ יאספך״"),li),{fs:13,c:GD,fw:800});
 return SV(h,372)}

// 2:1
function minchaSVG(li){let h=TTL(R("Every other mincha – and hers","כל המנחות – ומנחת סוטה","יעדע אנדערע מנחה – און אירע"),li);
 const c1=X(250,li),c2=X(410,li);
 h+=T(c1,72,L(R("every mincha","כל המנחות","יעדע מנחה"),li),{fs:15,c:G,fw:900})+T(c2,72,L(R("hers","מנחתה","אירע"),li),{fs:15,c:RD,fw:900});
 const rows=[[R("brought in","בכלי","געברענגט אין"),R("a fine vessel","כלי שרת","א שיינע כלי"),R("a plain palm basket","כפיפה מצרית","א פשוט׳ער קארב"),"🧺"],[R("oil & frankincense","שמן ולבונה","בוימל און לבונה"),R("yes","יש","יא"),R("neither","אין","ניין"),"🫒"],[R("grain","מין","תבואה"),R("wheat","חטים","ווייץ"),R("barley – animal food","שעורים – מאכל בהמה","גערשטן – עסן פאר א בהמה"),"🌾"],[R("flour","קמח","מעל"),R("fine, sifted","סולת","פיין, אויסגעזיפט"),R("plain, unsifted","קמח","פשוט, נישט געזיפט"),"⚪"]];
 rows.forEach((r,i)=>{const y=88+i*62;h+=BOX(14,y,492,52,i%2?GD:BL,.05,10);
  h+=T(X(30,li),y+34,r[3],{fs:20,a:li?"end":"start"})+T(X(62,li),y+32,L(r[0],li),{fs:fs(L(r[0],li),13.5,16),c:"#37474f",fw:900,a:li?"end":"start"});
  h+=T(c1,y+32,L(r[1],li),{fs:13.5,c:G,fw:800})+T(c2,y+32,L(r[2],li),{fs:fs(L(r[2],li),13.5,18),c:RD,fw:800})});
 h+=T(260,352,L(R("Rabban Gamliel: her deeds were like an animal's – so is her korban","רבן גמליאל: כשם שמעשיה מעשה בהמה כך קרבנה מאכל בהמה","רבן גמליאל: אירע מעשים זענען געווען ווי א בהמה – אזוי איז איר קרבן"),li),{fs:13,c:GD,fw:800});
 return SV(h,366)}

// 2:4
function scrollSVG(li){let h=TTL(R("What is the scroll written on – and with what?","על מה כותבין ובמה","אויף וואס שרייבט מען, און מיט וואס?"),li);
 const a=X(14,li,240),b=X(266,li,240);
 h+=BOX(a,56,240,226,G,.07)+T(a+120,84,L(R("Valid","כשר","כשר"),li),{fs:18,c:G,fw:900});
 h+=`<rect x="${a+70}" y="104" width="100" height="70" rx="6" fill="#fffbe9" stroke="${GD}" stroke-width="2.5"/><circle cx="${a+70}" cy="139" r="9" fill="#d7ccc8" stroke="${BR}"/><circle cx="${a+170}" cy="139" r="9" fill="#d7ccc8" stroke="${BR}"/>`+[0,1,2].map(k=>LN(a+84,120+k*16,a+156,120+k*16,"#333",2.5)).join("");
 h+=T(a+120,204,L(R("a parchment scroll – “in a sefer”","מגילה – ״בספר״","א מגילה פון קלף – ״בספר״"),li),{fs:13.5,c:G,fw:800})+T(a+120,230,L(R("in ink – it can be erased","בדיו – ״ומחה״","מיט טינט – מ׳קען עס אפמעקן"),li),{fs:13.5,c:G,fw:800});
 h+=BOX(b,56,240,226,RD,.07)+T(b+120,84,L(R("Not valid","פסול","פסול"),li),{fs:18,c:RD,fw:900});
 h+=T(b+120,130,"🪵  📄",{fs:26})+T(b+120,172,L(R("board · paper · half-made hide","לוח · נייר · דפתרא","ברעט · פאפיר · האלב-געגארבטע הויט"),li),{fs:fs(L(R("board · paper · half-made hide","לוח · נייר · דפתרא","ברעט · פאפיר · האלב-געגארבטע הויט"),li),13.5,28),c:RD,fw:800});
 h+=T(b+120,204,L(R("gum, kankantom –","קומוס, קנקנתום –","קומוס, קנקנתום –"),li),{fs:13.5,c:RD,fw:800})+T(b+120,230,L(R("anything that won't wash off","כל דבר שרושם","יעדע זאך וואס גייט נישט אראפ"),li),{fs:13.5,c:RD,fw:800});
 h+=T(260,306,L(R("The writing must dissolve in the water","הכתב צריך להימחק במים","די שריפט מוז זיך אפמעקן אין וואסער"),li),{fs:14,c:BL,fw:800});
 return SV(h,320)}

const map={
 "1-9":[R("Reward – measure for measure","מידה כנגד מידה לטובה","שכר – מדה כנגד מדה"),rewardSVG],
 "2-1":[R("Her mincha","מנחת סוטה","איר מנחה"),minchaSVG],
 "2-4":[R("The scroll","המגילה","די מגילה"),scrollSVG],
 "1-1":[R("Warning and seclusion","קינוי וסתירה","ווארענען און אליין-זיין"),warnSVG],
 "2-2":[R("The water and the dust","המים והעפר","די וואסער און די ערד"),waterSVG],
 "3-2":[R("The order","סדר העבודה","דער סדר"),orderSVG],
 "3-4":[R("A merit holds back","זכות תולה","א זכות האלט אפ"),meritSVG],
 "4-2":[R("Who caused it","מי גרם","ווער איז גורם"),causeSVG],
 "5-2":[R("A sheini – a shlishi?","שני – שלישי?","א שני – א שלישי?"),chainSVG],
 "5-3":[R("1000 and 2000 amos","אלף ואלפים אמה","1000 און 2000 אמות"),cityRingSVG],
 "5-4":[R("The Shirah – how they answered","השירה – כיצד ענו","די שירה – ווי מ׳האט געענטפערט"),shiraSVG],
 "6-4":[R("Witnesses against each other","עד מול עד","עדים קעגן עדים"),sc64],
 "7-5":[R("Har Gerizim and Har Eival","הר גריזים והר עיבל","הר גריזים און הר עיבל"),mountSVG],
 "7-6":[R("How high the hands","עד היכן הידים","ווי הויך די הענט"),handsSVG],
 "7-7":[R("Handing on the Sefer Torah","מסירת ספר התורה","איבערגעבן די ספר תורה"),passSVG(0)],
 "7-8":[R("Hakhel – to the king","הקהל – למלך","הקהל – צום מלך"),passSVG(1)],
 "8-2":[R("Five trees – a vineyard","חמשה אילנות – כרם","פינף ביימער – א וויינגארטן"),treesSVG],
 "8-6":[R("The battle lines","המערכה","די מלחמה רייען"),linesSVG],
 "9-2":[R("Which town brings the calf","איזו עיר מביאה","וועלכע שטאט ברענגט"),mapSVG],
 "9-4":[R("Measuring from where","מאין מודדין","פון וואו מעסט מען"),bodySVG],
 "9-8":[R("Witnesses about the killer","עדים על ההורג","עדים אויף דעם רוצח"),sc98],
 "9-15":[R("The ladder","הסולם","דער לייטער"),ladderSVG]};
(window.PX.sotah||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach((Lg,li)=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push({fig:{t:a[0],svg:a[1]}})})});
window.SOTPIC=map;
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
const ANIM=(x,y,s=1,c=BR)=>`<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="16" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="2.5"/><line x1="-22" y1="12" x2="-24" y2="38" stroke="${c}" stroke-width="4"/><line x1="-10" y1="14" x2="-10" y2="38" stroke="${c}" stroke-width="4"/><line x1="12" y1="14" x2="12" y2="38" stroke="${c}" stroke-width="4"/><line x1="24" y1="12" x2="26" y2="38" stroke="${c}" stroke-width="4"/><path d="M30 -6 L44 -26 L56 -20 L42 -2Z" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="2.5"/><line x1="46" y1="-26" x2="44" y2="-38" stroke="${c}" stroke-width="3"/></g>`;
const HOUSE=(x,y,c=BL,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-26 -4 L0 -26 L26 -4Z" fill="#bcaaa4" stroke="#5d4037" stroke-width="2"/><rect x="-22" y="-4" width="44" height="34" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2"/><rect x="-6" y="12" width="12" height="18" fill="#8d6e63"/></g>`;
const TREE=(x,y,fruit=1)=>`<g transform="translate(${x},${y})"><rect x="-3" y="2" width="6" height="18" fill="#6d4c41"/><circle cx="0" cy="-8" r="13" fill="#66bb6a" stroke="${G}" stroke-width="1.5"/>${fruit?`<circle cx="-5" cy="-10" r="3" fill="#e53935"/><circle cx="5" cy="-4" r="3" fill="#e53935"/>`:""}</g>`;
// 8:3 – who does not go back
function noBackSVG(li){let h=TTL(R("Going back from the war – who goes, who stays?","החוזרים מעורכי המלחמה","צוריקגיין פון דער מלחמה – ווער גייט, ווער בלייבט?"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,54,236,40,G,.1,10)+T(a+118,80,L(R("goes back ✓","חוזר ✓","גייט צוריק ✓"),li),{fs:15,c:G,fw:900})+BOX(b,54,236,40,RD,.08,10)+T(b+118,80,L(R("does not go back ✗","אינו חוזר ✗","גייט נישט צוריק ✗"),li),{fs:15,c:RD,fw:900});
 const rows=[[x=>HOUSE(x,0),R("built a new house","בנה בית","געבויט א הויז"),x=>`<g transform="translate(${x},0)"><path d="M-24 -6 L24 -6 L24 -2 L-24 -2Z" fill="#bcaaa4" stroke="#5d4037" stroke-width="2"/><rect x="-22" y="-2" width="6" height="32" fill="#8d6e63"/><rect x="16" y="-2" width="6" height="32" fill="#8d6e63"/></g>`,R("a gatehouse, a porch","בית שער, אכסדרה","א טויער-שטוב, א גאניק")],
            [x=>[0,1,2,3,4].map(k=>TREE(x-44+k*22,4,1)).join(""),R("5 fruit trees – a vineyard","חמשה אילני מאכל","5 פרוכט-ביימער – א כרם"),x=>[0,1,2,3].map(k=>TREE(x-33+k*22,4,1)).join(""),R("only 4 fruit trees","ארבעה אילני מאכל","נאר 4 פרוכט-ביימער")],
            [x=>`<g transform="translate(${x},0)">${DOC(0,6,1.1,G)}</g>`,R("betrothed a woman","ארס אשה","מארס געווען א פרוי"),x=>`<g transform="translate(${x},0)">${DOC(0,6,1.1,RD)}</g>`,R("took back his divorced wife","המחזיר גרושתו","צוריקגענומען זיין גרושה")]];
 rows.forEach((r,i)=>{const y=150+i*96;h+=BOX(a,y-46,236,88,G,.04,10)+BOX(b,y-46,236,88,RD,.04,10);
  h+=`<g transform="translate(0,${y-8})">${r[0](a+118)}${r[2](b+118)}</g>`;
  h+=T(a+118,y+34,L(r[1],li),{fs:13,c:G,fw:800})+T(b+118,y+34,L(r[3],li),{fs:13,c:RD,fw:800});});
 return SV(h,394)}
// 8:7 – kinds of war
function warSVG(li){let h=TTL(R("Which war – who goes out?","איזו מלחמה – מי יוצא?","וועלכע מלחמה – ווער גייט ארויס?"),li);
 const rows=[[R("A mitzvah war: conquering Eretz Yisroel, against Amalek","מלחמת מצוה: כיבוש הארץ, עמלק","א מלחמת מצוה: כובש זיין ארץ ישראל, קעגן עמלק"),R("everyone goes out – even a chassan","הכל יוצאין – אפילו חתן","אלע גייען ארויס – אפילו א חתן"),RD],
             [R("A reshus war: Beis Dovid widening the borders","מלחמת רשות: להרחיב גבול","א מלחמת רשות: בית דוד ברייטערן די גרעניצן"),R("those listed go back","החוזרים חוזרים","די אויסגערעכנטע גייען צוריק"),G]];
 rows.forEach((r,i)=>{const y=58+i*92;h+=BOX(18,y,484,80,r[2],.05,12)+T(X(32,li),y+32,L(r[0],li),{fs:fs(L(r[0],li),14,50),c:BL,fw:900,a:li?"end":"start"})+T(X(32,li),y+60,L(r[1],li),{fs:14,c:r[2],fw:800,a:li?"end":"start"})});
 h+=BOX(18,246,484,98,GD,.06,12)+T(260,270,L(R("Against enemies, so they won't grow strong and attack?","להתיש כח האויבים שלא יבואו עליהם?","קעגן שונאים, אז זיי זאלן נישט ווערן שטארק און אנפאלן?"),li),{fs:14,c:"#5d4300",fw:900});
 h+=T(260,298,L(R("Tanna Kamma: reshus – the listed ones go back ✓","תנא קמא: רשות ✓","תנא קמא: רשות – די אויסגערעכנטע גייען צוריק ✓"),li),{fs:13,c:G,fw:800})+T(260,324,L(R("Rabbi Yehuda: a mitzvah – they are free, busy with a mitzvah","רבי יהודה: מצוה – העוסק במצוה פטור","רבי יהודה: א מצוה – ווער עס איז עוסק אין א מצוה איז פטור"),li),{fs:13,c:GR,fw:700});
 return SV(h,358)}
// 9:1 – measuring to the nearest town
function measureSVG(li){let h=TTL(R("Eglah arufah – which town is closest?","עגלה ערופה – איזו עיר קרובה?","עגלה ערופה – וועלכע שטאט איז די נאענטסטע?"),li);
 const c={x:X(250,li),y:200};
 h+=`<rect x="20" y="52" width="480" height="300" rx="14" fill="#f1f8e9" stroke="#c5e1a5" stroke-width="2"/>`;
 h+=T(c.x,c.y+6,"✕",{fs:26,c:RD,fw:900})+T(c.x+(li?-48:48),c.y+26,L(R("found here","מקום המציאה","דא געפונען"),li),{fs:12,c:RD,fw:800});
 const towns=[[X(90,li),110,R("town A","עיר א","שטאט א"),0],[X(420,li),120,R("town B","עיר ב","שטאט ב"),0],[X(150,li),300,R("town C – closest","עיר ג – הקרובה","שטאט ג – די נאענטסטע"),1]];
 towns.forEach(t=>{h+=LN(c.x,c.y,t[0],t[1],t[3]?G:"#90a4ae",t[3]?3.5:2,"7 5")+HOUSE(t[0],t[1]-6,t[3]?G:BL,.8)+T(t[0],t[1]+34,L(t[2],li),{fs:13,c:t[3]?G:BL,fw:900})});
 h+=BOX(18,362,484,66,BL,.06,10)+T(260,386,L(R("Judges of the Great Beis Din go out and measure","זקני בית דין הגדול יוצאין ומודדין","ריכטער פון בית דין הגדול גייען ארויס און מעסטן"),li),{fs:13,c:BL,fw:800})+T(260,412,L(R("how many? Tanna Kamma: three · Rabbi Yehuda: five","כמה? תנא קמא: שלשה · רבי יהודה: חמשה","וויפיל? תנא קמא: דריי · רבי יהודה: פינף"),li),{fs:13,c:GR,fw:700});
 return SV(h,442)}
// 9:7 – the killer is found
function foundSVG(li){let h=TTL(R("The killer was found – what about the calf?","נמצא ההורג – מה דין העגלה?","מ׳האט געפונען דעם רוצח – וואס מיט׳ן קעלבל?"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,56,236,240,G,.06)+T(a+118,84,L(R("before the neck was broken","קודם שתיערף","פאר מ׳ברעכט דעם נאקן"),li),{fs:14,c:G,fw:900})+ANIM(a+108,160,.9,BR)+T(a+118,236,L(R("the calf goes back","תצא","דאס קעלבל גייט צוריק"),li),{fs:14,c:G,fw:800})+T(a+118,260,L(R("to the herd","ותרעה בעדר","צו דער סטאדע"),li),{fs:14,c:G,fw:800});
 h+=BOX(b,56,236,240,GD,.06)+T(b+118,84,L(R("after the neck was broken","משנערפה","נאכדעם"),li),{fs:14,c:"#5d4300",fw:900})+`<path d="M${b+70} 190 Q${b+118} 150 ${b+166} 190Z" fill="#a1887f" stroke="#5d4037" stroke-width="2"/>`+T(b+118,236,L(R("buried in its place","תקבר במקומה","באגראבן אויף זיין ארט"),li),{fs:14,c:"#5d4300",fw:800})+T(b+118,260,L(R("it atoned for the doubt","על ספק באה","עס האט מכפר געווען אויפן ספק"),li),{fs:13,c:GR,fw:700});
 h+=BOX(18,308,484,44,RD,.06,10)+T(260,335,L(R("Either way the killer is judged – 'remove the innocent blood'","וההורג – ״ואתה תבער הדם הנקי״","סיי ווי ווערט דער רוצח גע׳משפט – ׳ואתה תבער הדם הנקי׳"),li),{fs:13,c:RD,fw:800});
 return SV(h,366)}
ADD({"8-3":[R("Who does not go back","אלו שאינן חוזרין","ווער גייט נישט צוריק"),noBackSVG],"8-7":[R("Kinds of war","מלחמת מצוה ורשות","סארטן מלחמות"),warSVG],"9-1":[R("The closest town","העיר הקרובה","די נאענטסטע שטאט"),measureSVG],"9-7":[R("The killer is found","נמצא ההורג","דער רוצח איז געפונען"),foundSVG]},"sotah");
})();

// Dec 21 – swap small emoji icons inside drawings for drawn icons
(function(){
const MAS="sotah";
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
