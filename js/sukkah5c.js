// Sukkah perek 5 – counting charts (shofar blasts, korbanos of Sukkos, Lechem HaPanim)
(function(){
const R=(en,he,yi)=>[en,he,yi];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||15}" font-weight="${o.fw||700}" fill="${o.c||"#1f2633"}" text-anchor="${o.a||"middle"}" font-family="Heebo,sans-serif">${/[\u0590-\u05FF]/.test(s)?"\u2067"+E(s)+"\u2069":E(s)}</text>`;
const L=(t,li)=>Array.isArray(t)?t[li]:t;
// ---- shofar blasts: one dot per blast, coloured by reason
const COL={g:"#8d6e63",t:"#1e88e5",m:"#43a047",s:"#fb8c00",w:"#8e24aa"};
const KEY=[["g",R("Opening the gates (+ upper & lower gate)","פתיחת שערים (ושער עליון ותחתון)","עפענען די טויערן")],["t",R("Tamid – morning & afternoon","תמיד של שחר ובין הערבים","תמיד – פרי און נאכמיטאג")],["m",R("Musaf","מוספין","מוסף")],["w",R("Water drawing & on the mizbeach","מילוי המים ועל המזבח","וואסער שעפן און אויפ׳ן מזבח")],["s",R("Erev Shabbos – stop work, separate","ערב שבת – להבטיל ולהבדיל","ערב שבת – אויפהערן ארבעטן, הבדלה")]];
const ROWS=[[R("Every day","בכל יום","יעדן טאג"),[["g",3],["t",18]]],
 [R("Day with Musaf","יום שיש בו מוסף","א טאג מיט מוסף"),[["g",3],["t",18],["m",9]]],
 [R("Erev Shabbos","ערב שבת","ערב שבת"),[["g",3],["t",18],["s",6]]],
 [R("Erev Shabbos in the chag – the most","ערב שבת שבתוך החג – המרבה","ערב שבת אין חול המועד – די מערסטע"),[["g",9],["w",6],["t",18],["m",9],["s",6]]]];
function shofarSVG(li){const W=760,rh=58,top=34;let h="",y=top;const rtl=li>0;
 ROWS.forEach(([lab,segs])=>{const n=segs.reduce((a,b)=>a+b[1],0);h+=T(rtl?W-10:10,y+4,L(lab,li),{a:rtl?"end":"start",fs:15});
  let k=0;segs.forEach(([c,cnt])=>{for(let i=0;i<cnt;i++,k++){const col=k%24,row=Math.floor(k/24),x=rtl?W-30-col*18-Math.floor(col/3)*4:30+col*18+Math.floor(col/3)*4;h+=`<circle cx="${x}" cy="${y+22+row*17}" r="7" fill="${COL[c]}"/>`;}});
  h+=`<rect x="${rtl?14:W-70}" y="${y+12}" width="56" height="28" rx="14" fill="#1d3e7a"/>`+T(rtl?42:W-42,y+31,String(n),{c:"#fff",fs:17,fw:800});
  y+=rh+(n>24?17:0)+(n>48?17:0);});
 let kx=rtl?W-14:14;h+=`<g>`;KEY.forEach(([c,t],i)=>{const yy=y+8+Math.floor(i/2)*24,xx=rtl?W-14-(i%2)*370:14+(i%2)*370;h+=`<circle cx="${rtl?xx-8:xx+8}" cy="${yy}" r="7" fill="${COL[c]}"/>`+T(rtl?xx-22:xx+22,yy+5,L(t,li),{a:rtl?"end":"start",fs:13,fw:600,c:"#333"});});h+="</g>";
 const H=y+8+3*24;return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr">${T(W/2,20,L(R("Shofar/trumpet blasts in the Mikdash – one dot = one blast","תקיעות במקדש – כל נקודה תקיעה אחת","תקיעות אין בית המקדש – יעדער פינטל איז איין תקיעה"),li),{fs:16,c:"#1d3e7a",fw:800})}${h}</svg>`;}
// ---- korbanos of Sukkos day by day
const DAYS=[13,12,11,10,9,8,7];
function korbanSVG(li){const W=760,rh=44,top=56,rtl=li>0;let h="";const ix=i=>rtl?W-150-i*24:150+i*24;
 h+=T(W/2,22,L(R("Bulls go down by one each day – 70 in all, for the 70 nations","פרי החג פוחתין והולכין – שבעים כנגד שבעים אומות","די פרים ווערן יעדן טאג איינער ווייניגער – 70 צוזאמען"),li),{fs:16,c:"#1d3e7a",fw:800});
 h+=T(rtl?W-12:12,46,L(R("Day","יום","טאג"),li),{a:rtl?"end":"start",fs:13,c:"#555"})+T(rtl?W-150:150,46,L(R("Bulls","פרים","פרים"),li),{a:rtl?"end":"start",fs:13,c:"#555"})+T(rtl?150:W-150,46,L(R("Mishmaros bringing 2 lambs","משמרות מקריבין שנים שנים","משמרות וואס ברענגען 2 שעפסן"),li),{a:"middle",fs:13,c:"#555"});
 DAYS.forEach((n,d)=>{const y=top+d*rh;h+=`<rect x="6" y="${y}" width="${W-12}" height="${rh-6}" rx="8" fill="${d%2?"#f7f4ec":"#fffdf7"}"/>`;
  h+=T(rtl?W-20:20,y+25,String(d+1),{a:rtl?"end":"start",fs:16,fw:800,c:"#1d3e7a"});
  for(let i=0;i<n;i++)h+=`<text x="${ix(i)}" y="${y+28}" font-size="19" text-anchor="middle">🐂</text>`;
  h+=T(rtl?ix(n)-6:ix(n)+6,y+25,String(n),{a:rtl?"end":"start",fs:15,fw:800,c:"#8a5a10"});
  const two=6-d;const bx=rtl?40:W-40;h+=T(bx,y+25,two>0?String(two):L(R("all equal","כולן שוין","אלע גלייך"),li),{fs:15,fw:800,c:two>0?"#2e7d32":"#c62828"});});
 const y=top+7*rh+6;h+=T(W/2,y+16,L(R("Every day also: 2 rams, 14 lambs, 1 goat · Day 8 (Shemini Atzeres): 1 bull, 1 ram – back to the lottery","ובכל יום: אילים שנים, כבשים ארבעה עשר, שעיר אחד · שמיני: פר אחד ואיל אחד – חזרו לפיס","יעדן טאג אויך: 2 ווידערס, 14 שעפסן, 1 ציג · שמיני עצרת: 1 פר, 1 ווידער – צוריק צום גורל"),li),{fs:13,fw:600,c:"#333"});
 return `<svg viewBox="0 0 ${W} ${y+28}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr">${h}</svg>`;}
// ---- first day: who brings what (24 mishmaros)
function mishSVG(li){const W=760,rtl=li>0;let h=T(W/2,22,L(R("Day 1: 24 mishmaros – each one brings something","יום ראשון: כ״ד משמרות – כל אחת מקריבה","טאג 1: 24 משמרות – יעדע ברענגט עפעס"),li),{fs:16,c:"#1d3e7a",fw:800});
 const it=[];for(let i=0;i<13;i++)it.push(["🐂","#fde9c8"]);for(let i=0;i<2;i++)it.push(["🐏","#e8eaf6"]);it.push(["🐐","#efebe9"]);for(let i=0;i<6;i++)it.push(["🐑🐑","#e8f5e9"]);for(let i=0;i<2;i++)it.push(["🐑","#e8f5e9"]);
 it.forEach(([e,bg],i)=>{const c=i%12,r=Math.floor(i/12),x=rtl?W-40-c*60:40+c*60,y=48+r*70;h+=`<rect x="${x-27}" y="${y}" width="54" height="58" rx="9" fill="${bg}" stroke="#c9bfa8"/>`+`<text x="${x}" y="${y+34}" font-size="${e.length>2?17:24}" text-anchor="middle">${e}</text>`+T(x,y+52,String(i+1),{fs:11,c:"#777",fw:600});});
 h+=T(W/2,206,L(R("13 bulls + 2 rams + 1 goat = 16 · 14 lambs: 6 bring two, 2 bring one = 8 → 24","13 פרים + 2 אילים + 1 שעיר = 16 · 14 כבשים: ששה שנים שנים ושנים אחד אחד = 8 ← 24","13 פרים + 2 ווידערס + 1 ציג = 16 · 14 שעפסן: 6 ברענגען צוויי, 2 איינס = 8 ← 24"),li),{fs:14,fw:700,c:"#333"});
 return `<svg viewBox="0 0 ${W} 222" xmlns="http://www.w3.org/2000/svg" style="direction:ltr">${h}</svg>`;}
// ---- Lechem HaPanim split
function breadSVG(li){const W=760,rtl=li>0;let h=T(W/2,22,L(R("The 12 loaves of Lechem HaPanim – who takes how many","שתים עשרה חלות לחם הפנים – מי נוטל כמה","די 12 חלות פון לחם הפנים – ווער נעמט וויפיל"),li),{fs:16,c:"#1d3e7a",fw:800});
 const rows=[[R("Regular week","בשאר ימות השנה","א געווענליכע וואך"),6,R("incoming 6 · outgoing 6","הנכנס שש · היוצא שש","די נייע 6 · די אלטע 6")],[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),7,R("incoming 7 · outgoing 5","הנכנס שבע · היוצא חמש","די נייע 7 · די אלטע 5")],[R("Yom Tov next to Shabbos","יו״ט סמוך לשבת","יו״ט נעבן שבת"),10,R("fixed mishmar 10 · the one delayed 2","משמר שזמנו קבוע עשר · המתעכב שתים","די קבוע׳דיגע 10 · די פארהאלטענע 2")]];
 rows.forEach(([lab,a,note],r)=>{const y=50+r*64;h+=T(rtl?W-10:10,y+24,L(lab,li),{a:rtl?"end":"start",fs:14});for(let i=0;i<12;i++){const x=rtl?W-250-i*30:250+i*30;h+=`<ellipse cx="${x}" cy="${y+18}" rx="12" ry="9" fill="${i<a?"#e0a050":"#9fc5e8"}" stroke="${i<a?"#8a5a10":"#3d6e99"}"/>`;}
  h+=T(rtl?W-250-165:250+165,y+46,L(note,li),{fs:13,fw:600,c:"#333"});});
 return `<svg viewBox="0 0 ${W} 250" xmlns="http://www.w3.org/2000/svg" style="direction:ltr">${h}</svg>`;}
const ADD={5:[{fig:{t:R("Counting the blasts","חשבון התקיעות","די תקיעות געציילט"),svg:shofarSVG}}],
 6:[{fig:{t:R("Day 1 – 24 mishmaros","יום ראשון – כ״ד משמרות","טאג 1 – 24 משמרות"),svg:mishSVG}},{fig:{t:R("The bulls of Sukkos, day by day","פרי החג יום אחר יום","די פרים פון סוכות, טאג נאך טאג"),svg:korbanSVG}}],
 8:[{fig:{t:R("Dividing the Lechem HaPanim","חלוקת לחם הפנים","טיילן דאס לחם הפנים"),svg:breadSVG}}]};
(window.PX.sukkah||[]).forEach(x=>{if(x.c!==5||!ADD[x.m])return;["en","he","yi"].forEach(Lg=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push(...ADD[x.m]);});});
// ---- 4:1 how many days for each mitzva (calendar grid)
function daysSVG(li){const W=760,rtl=li>0;const rows=[[R("Lulav","לולב","לולב"),[6,7],R("7 when day 1 is not Shabbos, else 6","שבעה – ואם חל ראשון בשבת ששה","7 – אויב דער ערשטער טאג איז שבת 6")],[R("Aravah","ערבה","ערבה"),[6,7],R("7 when day 7 is not Shabbos, else 6","שבעה – ואם חל שביעי בשבת ששה","7 – אויב הושענא רבה איז שבת 6")],[R("Hallel & simcha","הלל ושמחה","הלל און שמחה"),[8],R("all 8 days","כל שמונה","אלע 8 טעג")],[R("Sukkah","סוכה","סוכה"),[7],R("7 days","שבעה","7 טעג")],[R("Water libation","ניסוך המים","ניסוך המים"),[7],R("7 days","שבעה","7 טעג")],[R("Flute","חליל","חליל"),[5,6],R("5 or 6 – not on Shabbos / Yom Tov","חמשה או ששה – לא בשבת ויו״ט","5 אדער 6 – נישט שבת/יו״ט")]];
 let h=T(W/2,22,L(R("How many days for each mitzva of Sukkos","כמה ימים לכל מצוה","וויפיל טעג פאר יעדע מצוה"),li),{fs:16,c:"#1d3e7a",fw:800});
 const cx=d=>rtl?W-200-d*46:200+d*46;for(let d=0;d<8;d++)h+=T(cx(d),48,String(d+1),{fs:13,c:"#555"});
 rows.forEach(([lab,n,note],r)=>{const y=58+r*40;h+=T(rtl?W-12:12,y+22,L(lab,li),{a:rtl?"end":"start",fs:15});const lo=Math.min(...n),hi=Math.max(...n);
  for(let d=0;d<8;d++){const f=d<lo?"#43a047":d<hi?"#fbc02d":"#eceff1";h+=`<rect x="${cx(d)-19}" y="${y+4}" width="38" height="26" rx="6" fill="${f}"/>`;}
  h+=T(rtl?cx(8)+4:cx(8)-4,y+22,L(note,li),{a:rtl?"end":"start",fs:12,fw:600,c:"#333"});});
 const y=58+rows.length*40+10;h+=`<rect x="${W/2-180}" y="${y}" width="16" height="14" fill="#43a047"/>`+T(W/2-158,y+12,L(R("always","תמיד","שטענדיג"),li),{a:"start",fs:12})+`<rect x="${W/2-40}" y="${y}" width="16" height="14" fill="#fbc02d"/>`+T(W/2-18,y+12,L(R("depends on Shabbos","תלוי בשבת","הענגט אפ אין שבת"),li),{a:"start",fs:12});
 return `<svg viewBox="0 0 ${W} ${y+24}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr">${h}</svg>`;}
// ---- 3:4 how many of each min
function minimSVG(li){const W=760,rtl=li>0;let h=T(W/2,22,L(R("How many of each min?","כמה מכל מין?","וויפיל פון יעדן מין?"),li),{fs:16,c:"#1d3e7a",fw:800});
 const cols=[[R("Rabbi Yishmael","רבי ישמעאל","רבי ישמעאל"),[1,1,3,2],R("2 hadassim may be cut","אפילו שנים קטומים","אפילו 2 אפגעשניטן")],[R("Rabbi Tarfon","רבי טרפון","רבי טרפון"),[1,1,3,2],R("even all 3 cut","אפילו שלשתן קטומים","אפילו אלע 3")],[R("Rabbi Akiva (halacha: 3 & 2)","רבי עקיבא","רבי עקיבא"),[1,1,1,1],R("one of each","אחד מכל מין","איינס פון יעדן")]];
 const ic=["🌴","🍋","🌿","🍃"],nm=[R("lulav","לולב","לולב"),R("esrog","אתרוג","אתרוג"),R("hadas","הדס","הדס"),R("aravah","ערבה","ערבה")];
 nm.forEach((n,i)=>h+=T(rtl?W-14:14,82+i*34,L(n,li),{a:rtl?"end":"start",fs:14}));
 cols.forEach(([t,c,note],k)=>{const x0=rtl?W-180-k*200:180+k*200;h+=T(x0,50,L(t,li),{fs:14,c:"#1d3e7a"});c.forEach((cnt,i)=>{for(let j=0;j<cnt;j++)h+=`<text x="${x0-30+j*28}" y="${88+i*34}" font-size="22" text-anchor="middle">${ic[i]}</text>`;h+=T(x0+62,86+i*34,String(cnt),{fs:15,fw:800,c:"#8a5a10"})});h+=T(x0,214,L(note,li),{fs:12,fw:600,c:"#555"});});
 return `<svg viewBox="0 0 ${W} 224" xmlns="http://www.w3.org/2000/svg" style="direction:ltr">${h}</svg>`;}
// ---- 5:2 oil: 4 youths × 30 = 120 log
function oilSVG(li){const W=760,rtl=li>0;let h=T(W/2,22,L(R("Each menora: 4 bowls, 4 ladders, 4 young kohanim – 120 log of oil","כל מנורה: ד׳ ספלים, ד׳ סולמות, ד׳ ילדים – ק״כ לוג","יעדע מנורה: 4 שיסלען, 4 לייטערס, 4 יונגע כהנים – 120 לוג"),li),{fs:15,c:"#1d3e7a",fw:800});
 for(let i=0;i<4;i++){const x=rtl?W-110-i*180:110+i*180;h+=`<text x="${x}" y="110" font-size="44" text-anchor="middle">🧒</text><text x="${x+36}" y="112" font-size="32" text-anchor="middle">🏺</text>`+T(x+10,150,"30 "+L(R("log","לוג","לוג"),li),{fs:16,c:"#8a5a10"});if(i<3)h+=T(rtl?x-90:x+90,112,"+",{fs:26,c:"#555"});}
 h+=T(W/2,196,"4 × 30 = 120 "+L(R("log","לוג","לוג"),li),{fs:20,fw:800,c:"#1d3e7a"});return `<svg viewBox="0 0 ${W} 214" xmlns="http://www.w3.org/2000/svg" style="direction:ltr">${h}</svg>`;}
// ---- 2:6 14 meals
function mealsSVG(li){const W=760,rtl=li>0;let h=T(W/2,22,L(R("Rabbi Eliezer: 14 meals – one each day and night. Chachamim: only the first night is a must","רבי אליעזר: י״ד סעודות. חכמים: רק ליל יו״ט ראשון חובה","רבי אליעזר: 14 סעודות. חכמים: נאר די ערשטע נאכט איז א חוב"),li),{fs:14,c:"#1d3e7a",fw:800});
 for(let d=0;d<7;d++){const x=rtl?W-60-d*104:60+d*104;h+=T(x,52,L(R("Day ","יום ","טאג "),li)+(d+1),{fs:13,c:"#555"});h+=`<rect x="${x-40}" y="62" width="80" height="54" rx="10" fill="${d==0?"#1a237e":"#37474f"}"/><text x="${x}" y="98" font-size="24" text-anchor="middle">🌙</text><rect x="${x-40}" y="122" width="80" height="54" rx="10" fill="#fff8e1" stroke="#f0c36d"/><text x="${x}" y="158" font-size="24" text-anchor="middle">☀️</text>`;if(d==0)h+=`<rect x="${x-44}" y="58" width="88" height="62" rx="12" fill="none" stroke="#e53935" stroke-width="3"/>`;}
 h+=T(W/2,204,L(R("Red frame = the meal everyone agrees is required","מסגרת אדומה – חובה לכולי עלמא","רויטע ראם – א חוב לויט אלע"),li),{fs:13,fw:600,c:"#c62828"});return `<svg viewBox="0 0 ${W} 216" xmlns="http://www.w3.org/2000/svg" style="direction:ltr">${h}</svg>`;}
const ADD2={"4-1":[{fig:{t:R("Days for each mitzva","מספר הימים לכל מצוה","טעג פאר יעדע מצוה"),svg:daysSVG}}],"3-4":[{fig:{t:R("How many of each min","כמה מכל מין","וויפיל פון יעדן מין"),svg:minimSVG}}],"5-2":[{fig:{t:R("Oil for the menoros","שמן למנורות","בוימל פאר די מנורות"),svg:oilSVG}}],"2-6":[{fig:{t:R("14 meals","ארבע עשרה סעודות","14 סעודות"),svg:mealsSVG}}]};

// ---- 4:5 circling the mizbeach
function hakSVG(li){const W=760,rtl=li>0;let h=T(W/2,22,L(R("Circling the mizbeach with the aravos","הקפת המזבח בערבות","ארומגיין דעם מזבח מיט די ערבות"),li),{fs:16,c:"#1d3e7a",fw:800});
 for(let d=0;d<7;d++){const x=rtl?W-58-d*107:58+d*107,n=d==6?7:1;h+=T(x,50,L(R("Day ","יום ","טאג "),li)+(d+1),{fs:13,c:"#555"});h+=`<rect x="${x-14}" y="${92}" width="28" height="28" rx="4" fill="#b0855a"/>`;
  for(let k=0;k<n;k++)h+=`<circle cx="${x}" cy="106" r="${24+k*4}" fill="none" stroke="${d==6?"#e53935":"#43a047"}" stroke-width="2.2"/>`;
  h+=T(x,172,"×"+n,{fs:18,fw:800,c:d==6?"#c62828":"#2e7d32"});}
 h+=T(W/2,200,L(R("Every day once · Day 7 (Hoshana Rabba) seven times","בכל יום פעם אחת · וביום השביעי שבע פעמים","יעדן טאג איינמאל · הושענא רבה זיבן מאל"),li),{fs:14,fw:700,c:"#333"});
 return `<svg viewBox="0 0 ${W} 214" xmlns="http://www.w3.org/2000/svg" style="direction:ltr">${h}</svg>`;}
ADD2["4-5"]=[{fig:{t:R("Hakafos – how many times","מספר ההקפות","וויפיל מאל הקפות"),svg:hakSVG}}];
(window.PX.sukkah||[]).forEach(x=>{const a=ADD2[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push(...a);});});

})();
