/* Cover sheet for each masechta – shown as the first printed page (and in the cover preview) */
(function(){
const URL="mishnayos-tawny.vercel.app";
const NAME={berachos:"ברכות",pesachim:"פסחים",shekalim:"שקלים",yoma:"יומא",beitzah:"ביצה",roshhashana:"ראש השנה",taanis:"תענית",megillah:"מגילה",moedkatan:"מועד קטן",chagigah:"חגיגה",kesubos:"כתובות",nedarim:"נדרים",yevamos:"יבמות",shabbos:"שבת",sukkah:"סוכה",eruvin:"עירובין"};
const ENAME={berachos:"Berachos",pesachim:"Pesachim",shekalim:"Shekalim",yoma:"Yoma",beitzah:"Beitzah",roshhashana:"Rosh Hashana",taanis:"Taanis",megillah:"Megillah",moedkatan:"Moed Katan",chagigah:"Chagigah",kesubos:"Kesubos",nedarim:"Nedarim",yevamos:"Yevamos",shabbos:"Shabbos",sukkah:"Sukkah",eruvin:"Eruvin"};
const SEDER={berachos:"סדר זרעים",pesachim:"סדר מועד",shekalim:"סדר מועד",yoma:"סדר מועד",beitzah:"סדר מועד",roshhashana:"סדר מועד",taanis:"סדר מועד",megillah:"סדר מועד",moedkatan:"סדר מועד",chagigah:"סדר מועד",kesubos:"סדר נשים",nedarim:"סדר נשים",yevamos:"סדר נשים",shabbos:"סדר מועד",sukkah:"סדר מועד",eruvin:"סדר מועד"};
const ESEDER={berachos:"Seder Zeraim",pesachim:"Seder Moed",shekalim:"Seder Moed",yoma:"Seder Moed",beitzah:"Seder Moed",roshhashana:"Seder Moed",taanis:"Seder Moed",megillah:"Seder Moed",moedkatan:"Seder Moed",chagigah:"Seder Moed",kesubos:"Seder Nashim",nedarim:"Seder Nashim",yevamos:"Seder Nashim",shabbos:"Seder Moed",sukkah:"Seder Moed",eruvin:"Seder Moed"};
const ALLM={"berachos":["ברכות","Berachos","סדר זרעים","Seder Zeraim"],"peah":["פאה","Peah","סדר זרעים","Seder Zeraim"],"demai":["דמאי","Demai","סדר זרעים","Seder Zeraim"],"kilayim":["כלאים","Kilayim","סדר זרעים","Seder Zeraim"],"sheviis":["שביעית","Sheviis","סדר זרעים","Seder Zeraim"],"terumos":["תרומות","Terumos","סדר זרעים","Seder Zeraim"],"maasros":["מעשרות","Maasros","סדר זרעים","Seder Zeraim"],"maasersheni":["מעשר שני","Maaser Sheni","סדר זרעים","Seder Zeraim"],"challah":["חלה","Challah","סדר זרעים","Seder Zeraim"],"orlah":["ערלה","Orlah","סדר זרעים","Seder Zeraim"],"bikkurim":["ביכורים","Bikkurim","סדר זרעים","Seder Zeraim"],"shabbos":["שבת","Shabbos","סדר מועד","Seder Moed"],"eruvin":["עירובין","Eruvin","סדר מועד","Seder Moed"],"pesachim":["פסחים","Pesachim","סדר מועד","Seder Moed"],"shekalim":["שקלים","Shekalim","סדר מועד","Seder Moed"],"yoma":["יומא","Yoma","סדר מועד","Seder Moed"],"sukkah":["סוכה","Sukkah","סדר מועד","Seder Moed"],"beitzah":["ביצה","Beitzah","סדר מועד","Seder Moed"],"roshhashana":["ראש השנה","Rosh Hashana","סדר מועד","Seder Moed"],"taanis":["תענית","Taanis","סדר מועד","Seder Moed"],"megillah":["מגילה","Megillah","סדר מועד","Seder Moed"],"moedkatan":["מועד קטן","Moed Katan","סדר מועד","Seder Moed"],"chagigah":["חגיגה","Chagigah","סדר מועד","Seder Moed"],"yevamos":["יבמות","Yevamos","סדר נשים","Seder Nashim"],"kesubos":["כתובות","Kesubos","סדר נשים","Seder Nashim"],"nedarim":["נדרים","Nedarim","סדר נשים","Seder Nashim"],"nazir":["נזיר","Nazir","סדר נשים","Seder Nashim"],"sotah":["סוטה","Sotah","סדר נשים","Seder Nashim"],"gittin":["גיטין","Gittin","סדר נשים","Seder Nashim"],"kiddushin":["קידושין","Kiddushin","סדר נשים","Seder Nashim"],"bavakamma":["בבא קמא","Bava Kamma","סדר נזיקין","Seder Nezikin"],"bavametzia":["בבא מציעא","Bava Metzia","סדר נזיקין","Seder Nezikin"],"bavabatra":["בבא בתרא","Bava Basra","סדר נזיקין","Seder Nezikin"],"sanhedrin":["סנהדרין","Sanhedrin","סדר נזיקין","Seder Nezikin"],"makkos":["מכות","Makkos","סדר נזיקין","Seder Nezikin"],"shevuos":["שבועות","Shevuos","סדר נזיקין","Seder Nezikin"],"eduyos":["עדיות","Eduyos","סדר נזיקין","Seder Nezikin"],"avodahzarah":["עבודה זרה","Avodah Zarah","סדר נזיקין","Seder Nezikin"],"avos":["אבות","Avos","סדר נזיקין","Seder Nezikin"],"horayos":["הוריות","Horayos","סדר נזיקין","Seder Nezikin"],"zevachim":["זבחים","Zevachim","סדר קדשים","Seder Kodshim"],"menachos":["מנחות","Menachos","סדר קדשים","Seder Kodshim"],"chullin":["חולין","Chullin","סדר קדשים","Seder Kodshim"],"bechoros":["בכורות","Bechoros","סדר קדשים","Seder Kodshim"],"arachin":["ערכין","Arachin","סדר קדשים","Seder Kodshim"],"temurah":["תמורה","Temurah","סדר קדשים","Seder Kodshim"],"kerisos":["כריתות","Kerisos","סדר קדשים","Seder Kodshim"],"meilah":["מעילה","Meilah","סדר קדשים","Seder Kodshim"],"tamid":["תמיד","Tamid","סדר קדשים","Seder Kodshim"],"middos":["מידות","Middos","סדר קדשים","Seder Kodshim"],"kinnim":["קינים","Kinnim","סדר קדשים","Seder Kodshim"],"keilim":["כלים","Keilim","סדר טהרות","Seder Taharos"],"ohalos":["אהלות","Ohalos","סדר טהרות","Seder Taharos"],"negaim":["נגעים","Negaim","סדר טהרות","Seder Taharos"],"parah":["פרה","Parah","סדר טהרות","Seder Taharos"],"taharos":["טהרות","Taharos","סדר טהרות","Seder Taharos"],"mikvaos":["מקואות","Mikvaos","סדר טהרות","Seder Taharos"],"niddah":["נדה","Niddah","סדר טהרות","Seder Taharos"],"machshirin":["מכשירין","Machshirin","סדר טהרות","Seder Taharos"],"zavim":["זבים","Zavim","סדר טהרות","Seder Taharos"],"tevulyom":["טבול יום","Tevul Yom","סדר טהרות","Seder Taharos"],"yadayim":["ידים","Yadayim","סדר טהרות","Seder Taharos"],"uktzin":["עוקצים","Uktzin","סדר טהרות","Seder Taharos"]};for(const k in ALLM){const v=ALLM[k];NAME[k]=NAME[k]||v[0];ENAME[k]=ENAME[k]||v[1];SEDER[k]=SEDER[k]||v[2];ESEDER[k]=ESEDER[k]||v[3]}window.COVNAME=NAME;
const SUB={
 he:"עם ביאור משולב · תרשימים · ציורים · שאלות לחזרה",
 yi:"מיט ביאור משולב · טשארטס · בילדער · שאלות צו חזר׳ן",
 en:"With integrated explanation · charts · pictures · review questions"};
const FOR={he:"לגדולים ולקטנים",yi:"פאר גרויס און קליין",en:"For young and old"};
const MUGA={he:"בלתי מוגה",yi:"בלתי מוגה",en:"בלתי מוגה · Draft – not yet proofread"};

/* ---------- original drawings, one per masechta (viewBox 0 0 400 300) ---------- */
const gold="#b8892b",ink="#1f2a44";
const sky=`<defs><linearGradient id="cvSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe6f7"/><stop offset="1" stop-color="#f5efe0"/></linearGradient>
<linearGradient id="cvWood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9824a"/><stop offset="1" stop-color="#d9a868"/></linearGradient>
<linearGradient id="cvWoodD" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8c5a2b"/><stop offset="1" stop-color="#a86f3a"/></linearGradient>
<linearGradient id="cvGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d27a"/><stop offset="1" stop-color="#b8892b"/></linearGradient>
<radialGradient id="cvGlow"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs>`;
const frond=(x,y,len,ang,c="#3f8d3a")=>{const r=ang*Math.PI/180,ex=x+Math.cos(r)*len,ey=y+Math.sin(r)*len;let h=`<line x1="${x}" y1="${y}" x2="${ex}" y2="${ey}" stroke="#5b7a2a" stroke-width="1.6"/>`;
 for(let i=1;i<9;i++){const t=i/9,px=x+(ex-x)*t,py=y+(ey-y)*t,l=9*(1-t*.5);h+=`<line x1="${px}" y1="${py}" x2="${px+Math.cos(r-1.1)*l}" y2="${py+Math.sin(r-1.1)*l}" stroke="${c}" stroke-width="1.3"/><line x1="${px}" y1="${py}" x2="${px+Math.cos(r+1.1)*l}" y2="${py+Math.sin(r+1.1)*l}" stroke="${c}" stroke-width="1.3"/>`;}return h;};
const ART={
sukkah:()=>{let h=sky+`<rect width="400" height="300" fill="url(#cvSky)"/><path d="M0 205 Q90 175 180 198 T400 190 V300 H0z" fill="#c9d9a6"/><rect y="236" width="400" height="64" fill="#e6dcc4"/>`;
 h+=`<polygon points="95,110 120,96 120,236 95,250" fill="url(#cvWoodD)"/><rect x="120" y="96" width="170" height="140" fill="url(#cvWood)"/><polygon points="290,96 315,110 315,250 290,236" fill="url(#cvWoodD)"/><polygon points="95,250 120,236 290,236 315,250" fill="#8a7a5a" opacity=".5"/>`;
 for(let x=134;x<290;x+=14)h+=`<line x1="${x}" y1="98" x2="${x}" y2="236" stroke="#a7743e" stroke-width=".8"/>`;
 h+=`<polygon points="95,110 120,96 290,96 315,110" fill="#3f8d3a" opacity=".35"/>`;
 for(let i=0;i<13;i++)h+=frond(92+i*17,104+(i%2)*4,44,-25+(i%3)*22);
 for(let i=0;i<9;i++)h+=frond(105+i*24,96,30,200+(i%2)*15,"#4f9a3f");
 /* lulav & esrog */
 h+=`<g transform="translate(345 150)"><path d="M0 95 L4 -40 L8 95z" fill="#5b8a2e"/><path d="M4 -40 L1 -70 L7 -70z" fill="#6f9e3a"/><path d="M-6 40 q-8 -30 2 -55 M14 40 q8 -30 -2 -55" stroke="#2f6b2a" stroke-width="5" fill="none"/><path d="M-3 55 q-10 -25 0 -45 M11 55 q10 -25 0 -45" stroke="#7aa35a" stroke-width="3" fill="none"/><rect x="-3" y="60" width="14" height="14" rx="3" fill="#6b4c2a"/></g>`;
 h+=`<g transform="translate(40 225)"><ellipse cx="0" cy="0" rx="20" ry="14" fill="#e6c22a" stroke="#b08f12"/><path d="M18 -3 q8 -2 9 2" stroke="#6b4c2a" stroke-width="2" fill="none"/><ellipse cx="-6" cy="-5" rx="6" ry="3" fill="#fff" opacity=".35"/></g>`;
 return h;},
eruvin:()=>{let h=sky+`<rect width="400" height="300" fill="url(#cvSky)"/><rect y="230" width="400" height="70" fill="#ddd0b2"/>`;
 const house=(x,w,hh,roof="#c8553d")=>`<rect x="${x}" y="${230-hh}" width="${w}" height="${hh}" fill="#efe6d2" stroke="#b9ab8c"/><polygon points="${x-6},${230-hh} ${x+w/2},${230-hh-26} ${x+w+6},${230-hh}" fill="${roof}"/><rect x="${x+w/2-9}" y="${206}" width="18" height="24" fill="#7a4a24"/><rect x="${x+8}" y="${230-hh+14}" width="12" height="12" fill="#5b7a9a"/><rect x="${x+w-20}" y="${230-hh+14}" width="12" height="12" fill="#5b7a9a"/>`;
 h+=house(20,80,90)+house(300,80,95,"#b8483a")+house(110,62,70,"#d0643f")+house(228,62,74);
 /* mavoi with lechi and korah */
 h+=`<polygon points="180,230 220,230 250,300 150,300" fill="#cfc2a2"/><rect x="172" y="120" width="10" height="110" fill="#7a4a24"/><rect x="218" y="120" width="10" height="110" fill="#7a4a24"/><rect x="164" y="112" width="72" height="10" rx="2" fill="#8c5a2b"/>`;
 h+=`<line x1="182" y1="123" x2="218" y2="123" stroke="${gold}" stroke-width="1" stroke-dasharray="3 3"/>`;
 /* eruv bread */
 h+=`<g transform="translate(200 268)"><ellipse rx="34" ry="13" fill="#d99a4a" stroke="#9a6326"/><path d="M-22 -4 q11 -8 22 0 q11 -8 22 0" stroke="#9a6326" fill="none"/><ellipse cx="-8" cy="-6" rx="10" ry="3" fill="#fff" opacity=".3"/></g>`;
 h+=`<g opacity=".9">`;for(let i=0;i<7;i++)h+=`<circle cx="${60+i*48}" cy="${40+(i%2)*10}" r="2" fill="#fff"/>`;h+=`</g>`;
 return h;},
shabbos:()=>{let h=sky+`<rect width="400" height="300" fill="#2a3557"/><circle cx="330" cy="60" r="26" fill="#f6efc8"/><circle cx="342" cy="52" r="24" fill="#2a3557"/>`;
 for(let i=0;i<22;i++)h+=`<circle cx="${(i*73)%400}" cy="${(i*41)%150+10}" r="${i%3?1:1.8}" fill="#fff" opacity=".8"/>`;
 h+=`<rect y="205" width="400" height="95" fill="#f4efe2"/><rect y="205" width="400" height="10" fill="#e3d9bf"/>`;
 const candle=x=>`<ellipse cx="${x}" cy="95" rx="34" ry="34" fill="url(#cvGlow)"/><rect x="${x-14}" y="170" width="28" height="36" rx="4" fill="url(#cvGold)"/><rect x="${x-5}" y="110" width="10" height="62" fill="#fbf7ee" stroke="#ddd"/><path d="M${x} 82 q9 14 0 26 q-9 -12 0 -26z" fill="#ffb02e"/><path d="M${x} 92 q4 7 0 13 q-4 -6 0 -13z" fill="#fff3b0"/>`;
 h+=candle(95)+candle(150);
 h+=`<g transform="translate(250 195)"><ellipse cx="0" cy="0" rx="60" ry="22" fill="#d99a4a" stroke="#9a6326"/>`;for(let i=-3;i<=3;i++)h+=`<path d="M${i*15-8} -16 q8 -10 16 0" stroke="#9a6326" fill="none" stroke-width="1.5"/>`;
 h+=`<rect x="-64" y="-6" width="128" height="24" rx="6" fill="#7a2a3a" opacity=".85"/><text x="0" y="12" text-anchor="middle" font-family="'Frank Ruhl Libre',serif" font-size="14" fill="#f3d27a">לכבוד שבת קודש</text></g>`;
 h+=`<g transform="translate(345 150)"><path d="M-16 0 h32 l-5 36 q-11 8 -22 0z" fill="url(#cvGold)"/><rect x="-2" y="36" width="4" height="14" fill="${gold}"/><ellipse cx="0" cy="54" rx="13" ry="4" fill="${gold}"/><path d="M-14 4 h28 l-3 14 h-22z" fill="#8a1f33"/></g>`;
 return h;},
yevamos:()=>{let h=sky+`<rect width="400" height="300" fill="#f5efe0"/>`;
 /* a tree whose branches carry family "nodes" */
 h+=`<path d="M200 290 C196 240 204 210 200 170" stroke="#7a5230" stroke-width="16" fill="none" stroke-linecap="round"/>`;
 const br=[[200,170,110,110],[200,170,290,110],[200,190,70,170],[200,190,330,170],[110,110,70,60],[110,110,150,55],[290,110,250,55],[290,110,330,60]];
 br.forEach(b=>h+=`<path d="M${b[0]} ${b[1]} Q${(b[0]+b[2])/2} ${Math.min(b[1],b[3])-10} ${b[2]} ${b[3]}" stroke="#7a5230" stroke-width="6" fill="none" stroke-linecap="round"/>`);
 for(let i=0;i<26;i++){const x=40+(i*67)%320,y=30+(i*37)%150;h+=`<ellipse cx="${x}" cy="${y}" rx="22" ry="15" fill="${["#7fb26a","#6aa35a","#93c27c"][i%3]}" opacity=".55"/>`;}
 const node=(x,y,c,t)=>`<circle cx="${x}" cy="${y}" r="15" fill="#fff" stroke="${c}" stroke-width="3.5"/><text x="${x}" y="${y+5}" text-anchor="middle" font-family="'Frank Ruhl Libre',serif" font-weight="900" font-size="14" fill="${c}">${t}</text>`;
 h+=node(200,170,"#2f6fd0","א")+node(110,110,"#2e8b57","ב")+node(290,110,"#a3195b","ג")+node(70,170,"#2f6fd0","ד")+node(330,170,"#2e8b57","ה")+node(70,60,"#a3195b","ו")+node(150,55,"#2f6fd0","ז")+node(250,55,"#2e8b57","ח")+node(330,60,"#a3195b","ט");
 h+=`<path d="M60 285 q140 -20 280 0" stroke="#c9b48a" stroke-width="3" fill="none"/>`;
 return h;}
};

const corner=(t)=>`<g transform="${t}"><path d="M0 0 h44 M0 0 v44" stroke="${gold}" stroke-width="3"/><path d="M8 8 q18 2 22 22 M8 8 q2 18 22 22" stroke="${gold}" stroke-width="1.4" fill="none"/><circle cx="8" cy="8" r="3.2" fill="${gold}"/></g>`;

const LOGO=`<svg viewBox="0 0 512 512" aria-hidden="true"><path d="M96 150 L256 190 L256 400 L96 360z" fill="#faf6ee"/><path d="M416 150 L256 190 L256 400 L416 360z" fill="#fff3d8"/><rect x="252" y="188" width="8" height="212" fill="#9a7a2a"/>${[0,1,2,3,4].map(i=>`<line x1="120" y1="${185+i*30}" x2="236" y2="${215+i*30}" stroke="#1d3e7a" stroke-width="7"/><line x1="276" y1="${215+i*30}" x2="392" y2="${185+i*30}" stroke="#e8731f" stroke-width="7"/>`).join("")}<path d="M226 420 h60 l-30 50z" fill="#2e9e57"/></svg>`;
const TX={
 yi:{tag:["די שווערסטע משניות – פשוט געמאכט","The hardest Mishnayos – made simple"],look:"וואס איז אינעווייניג",biur:"ביאור משולב",sum:"סיכום",pic:"בילדער און טשארטס",q:"שאלות צו חזר׳ן",ans:"ענטפער",psk:"פסקי הלכות",sp:"פרקים",sm:"משניות",sc:"טשארטס און בילדער",sq:"שאלות",per:"פרקים",one:"פרק",mis:"משניות",by:"על ידי",hal:"די הלכה – לויט ברטנורא"},
 he:{tag:["המשניות הקשות ביותר – בפשטות","The hardest Mishnayos – made simple"],look:"מה בפנים",biur:"ביאור משולב",sum:"סיכום",pic:"ציורים ותרשימים",q:"שאלות לחזרה",ans:"תשובה",psk:"פסקי הלכות",sp:"פרקים",sm:"משניות",sc:"ציורים ותרשימים",sq:"שאלות",per:"פרקים",one:"פרק",mis:"משניות",by:"על ידי",hal:"ההלכה – לפי הברטנורא"},
 en:{tag:["The hardest Mishnayos – made simple","די שווערסטע משניות – פשוט געמאכט"],look:"What's inside",biur:"Biur Meshulav",sum:"Summary",pic:"Pictures & charts",q:"Review questions",ans:"Answer",psk:"The halacha",sp:"Perakim",sm:"Mishnayos",sc:"Charts & pictures",sq:"Questions",per:"Perakim",one:"Perek",mis:"mishnayos",by:"by",hal:"The halacha – per Bartenura"}};
const HN=n=>({15:"ט״ו",16:"ט״ז"})[n]||((["","י","כ"][Math.floor(n/10)]||"")+["","א","ב","ג","ד","ה","ו","ז","ח","ט"][n%10]);
const BKIC={
   book:'<path d="M12 14 L32 19 L32 52 L12 47Z M52 14 L32 19 L32 52 L52 47Z" fill="none" stroke="#ffd770" stroke-width="3.2" stroke-linejoin="round"/><path d="M17 23 l10 2.5 M17 30 l10 2.5 M17 37 l10 2.5 M47 23 l-10 2.5 M47 30 l-10 2.5 M47 37 l-10 2.5" stroke="#ffd770" stroke-width="2.4" stroke-linecap="round"/>',
   chart:'<rect x="24" y="10" width="16" height="11" rx="2.5" fill="none" stroke="#ffd770" stroke-width="3"/><rect x="8" y="42" width="16" height="11" rx="2.5" fill="none" stroke="#ffd770" stroke-width="3"/><rect x="40" y="42" width="16" height="11" rx="2.5" fill="none" stroke="#ffd770" stroke-width="3"/><path d="M32 21 V32 M16 42 V32 H48 V42" fill="none" stroke="#ffd770" stroke-width="3"/>',
   scale:'<path d="M32 10 V52 M20 52 H44 M14 18 H50" stroke="#ffd770" stroke-width="3.2" stroke-linecap="round"/><path d="M14 18 L6 34 H22Z M50 18 L42 34 H58Z" fill="none" stroke="#ffd770" stroke-width="2.8" stroke-linejoin="round"/>',
   q:'<path d="M10 14 H54 V42 H30 L18 52 V42 H10Z" fill="none" stroke="#ffd770" stroke-width="3.2" stroke-linejoin="round"/><path d="M27 23 q0 -6 5 -6 q6 0 6 5 q0 4 -6 6 v3" fill="none" stroke="#ffd770" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="37" r="2" fill="#ffd770"/>',
   seal:'<circle cx="32" cy="28" r="17" fill="none" stroke="#ffd770" stroke-width="3.2"/><path d="M24 28 l6 6 l11 -12" fill="none" stroke="#ffd770" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 42 L18 56 L26 52 L30 58 L32 45 M42 42 L46 56 L38 52 L34 58 L32 45" fill="none" stroke="#ffd770" stroke-width="2.4" stroke-linejoin="round"/>',
   two:'<path d="M6 12 H30 V30 H18 L11 37 V30 H6Z M58 24 H34 V42 H46 L53 49 V42 H58Z" fill="none" stroke="#ffd770" stroke-width="3" stroke-linejoin="round"/><path d="M12 19 h12 M12 24 h8 M40 31 h12 M44 36 h8" stroke="#ffd770" stroke-width="2.4" stroke-linecap="round"/>',
   list:'<rect x="12" y="10" width="40" height="44" rx="4" fill="none" stroke="#ffd770" stroke-width="3.2"/><path d="M20 22 h24 M20 31 h24 M20 40 h16" stroke="#ffd770" stroke-width="3" stroke-linecap="round"/>',
   globe:'<circle cx="32" cy="32" r="21" fill="none" stroke="#ffd770" stroke-width="3.2"/><path d="M11 32 H53 M32 11 q-12 21 0 42 M32 11 q12 21 0 42" fill="none" stroke="#ffd770" stroke-width="2.6"/>'};
const BN=h=>h?"משנה שלי":"My Mishna",BRAND=h=>`<span class="cv-brand"><span class="cv-logo">${LOGO}</span><span class="cv-word" dir="${h?"rtl":"ltr"}">${BN(h)}</span></span>`;
window.coverHTML=function(mas,lang){
 const L=lang||"he",heb=L!=="en",X=TX[L];
 const title=heb?`<div class="cv-mas">מסכת ${NAME[mas]}</div>`
   :`<div class="cv-mas">Masechta ${ENAME[mas]}</div><div class="cv-heb">מסכת ${NAME[mas]}</div>`;
 return `<section class="cover cv2" dir="${heb?"rtl":"ltr"}" data-mas="${mas}" data-lang="${L}"><div class="cv-frame">
 <div class="cv-band"><div class="cv-top">${BRAND(heb)}</div>${title}
  <div class="cv-seder">${heb?SEDER[mas]:ESEDER[mas]}</div>
  <div class="cv-rng"></div>
  <div class="cv-pill"><div>${X.tag[0]}</div><small dir="${heb?"ltr":"rtl"}">${X.tag[1]}</small></div>
  <div class="cv-stats"></div>
  <div class="cv-for">${FOR[L]}</div>
  <svg class="cv-orn" viewBox="0 0 600 600" preserveAspectRatio="none" aria-hidden="true">${corner("translate(14 14)")}${corner("translate(586 14) scale(-1 1)")}${corner("translate(14 586) scale(1 -1)")}${corner("translate(586 586) scale(-1 -1)")}</svg></div>
 <div class="cv-body"><div class="cv-look"><span>${X.look}</span></div><div class="cv-grid"></div><div class="cv-hal">✓ ${X.hal}</div></div>
 <div class="cv-foot"><div class="cv-by"><span class="cv-logo">${LOGO}</span><span>${X.by} <b dir="${heb?"rtl":"ltr"}">${BN(heb)}</b></span></div><div class="cv-muga">${MUGA[L]}</div></div>
 </div></section>`;
};
/* fill range + real samples from what is actually being printed */
window.coverFill=function(part){
 document.querySelectorAll(".cover.cv2:not(.bkback)").forEach(cv=>{
  const mas=cv.dataset.mas,L=cv.dataset.lang,X=TX[L],heb=L!=="en";
  const secs=[...document.querySelectorAll("#main section.perek")].filter(s=>s.querySelector("article.card"));
  const ps=secs.map(s=>+s.id.replace(/\D/g,"")).filter(n=>n>0);
  const nm=document.querySelectorAll("#main section.perek article.card").length;
  if(ps.length){const a=Math.min(...ps),b=Math.max(...ps),f=n=>heb?HN(n):n;
   const r=a===b?`${X.one} ${f(a)}`:`${X.per} ${f(a)}–${f(b)}`;
   cv.querySelector(".cv-rng").innerHTML=(part?`<b>${part}</b> · `:"")+r;
   const nf=document.querySelectorAll("#main figure.dg,#main figure.pic").length,nq=document.querySelectorAll("#main .sp-quiz .sq-l li").length;
   const st=[[ps.length,X.sp],[nm,X.sm],[nf,X.sc]].concat(nq?[[nq,X.sq]]:[]).filter(x=>x[0]);
   cv.querySelector(".cv-stats").innerHTML=st.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join("");}
  const quiz=!!document.querySelector("#main .sp-quiz");
  const IC={
   book:'<path d="M12 14 L32 19 L32 52 L12 47Z M52 14 L32 19 L32 52 L52 47Z" fill="none" stroke="#ffd770" stroke-width="3.2" stroke-linejoin="round"/><path d="M17 23 l10 2.5 M17 30 l10 2.5 M17 37 l10 2.5 M47 23 l-10 2.5 M47 30 l-10 2.5 M47 37 l-10 2.5" stroke="#ffd770" stroke-width="2.4" stroke-linecap="round"/>',
   chart:'<rect x="24" y="10" width="16" height="11" rx="2.5" fill="none" stroke="#ffd770" stroke-width="3"/><rect x="8" y="42" width="16" height="11" rx="2.5" fill="none" stroke="#ffd770" stroke-width="3"/><rect x="40" y="42" width="16" height="11" rx="2.5" fill="none" stroke="#ffd770" stroke-width="3"/><path d="M32 21 V32 M16 42 V32 H48 V42" fill="none" stroke="#ffd770" stroke-width="3"/>',
   scale:'<path d="M32 10 V52 M20 52 H44 M14 18 H50" stroke="#ffd770" stroke-width="3.2" stroke-linecap="round"/><path d="M14 18 L6 34 H22Z M50 18 L42 34 H58Z" fill="none" stroke="#ffd770" stroke-width="2.8" stroke-linejoin="round"/>',
   q:'<path d="M10 14 H54 V42 H30 L18 52 V42 H10Z" fill="none" stroke="#ffd770" stroke-width="3.2" stroke-linejoin="round"/><path d="M27 23 q0 -6 5 -6 q6 0 6 5 q0 4 -6 6 v3" fill="none" stroke="#ffd770" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="37" r="2" fill="#ffd770"/>',
   seal:'<circle cx="32" cy="28" r="17" fill="none" stroke="#ffd770" stroke-width="3.2"/><path d="M24 28 l6 6 l11 -12" fill="none" stroke="#ffd770" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 42 L18 56 L26 52 L30 58 L32 45 M42 42 L46 56 L38 52 L34 58 L32 45" fill="none" stroke="#ffd770" stroke-width="2.4" stroke-linejoin="round"/>',
   two:'<path d="M6 12 H30 V30 H18 L11 37 V30 H6Z M58 24 H34 V42 H46 L53 49 V42 H58Z" fill="none" stroke="#ffd770" stroke-width="3" stroke-linejoin="round"/><path d="M12 19 h12 M12 24 h8 M40 31 h12 M44 36 h8" stroke="#ffd770" stroke-width="2.4" stroke-linecap="round"/>',
   list:'<rect x="12" y="10" width="40" height="44" rx="4" fill="none" stroke="#ffd770" stroke-width="3.2"/><path d="M20 22 h24 M20 31 h24 M20 40 h16" stroke="#ffd770" stroke-width="3" stroke-linecap="round"/>',
   globe:'<circle cx="32" cy="32" r="21" fill="none" stroke="#ffd770" stroke-width="3.2"/><path d="M11 32 H53 M32 11 q-12 21 0 42 M32 11 q12 21 0 42" fill="none" stroke="#ffd770" stroke-width="2.6"/>'};
  const F={
   yi:[["book","ביאור משולב","שטיקל ביי שטיקל"],["chart","בילדער און טשארטס","פאר יעדע משנה"],["seal","די הלכה","לויט ברטנורא"],quiz?["q","שאלות צו חזר׳ן","מיט ענטפערס"]:["list","סיכומים","א קעפל פאר יעדע משנה"],["list","סיכומים","א קעפל פאר יעדע משנה"],["two","מחלוקות","ווער זאגט וואס – קלאר"],["globe","פשוט און קלאר","פאר גרויס און קליין"]],
   he:[["book","ביאור משולב","ברור, קטע אחר קטע"],["chart","ציורים ותרשימים","לכל משנה"],["seal","ההלכה","לפי הברטנורא"],quiz?["q","שאלות לחזרה","עם תשובות"]:["list","סיכומים","כותרת לכל משנה"],["list","סיכומים","כותרת לכל משנה"],["two","מחלוקות","מי אומר מה – בבירור"],["globe","ברור ופשוט","לגדולים ולקטנים"]],
   en:[["book","Biur Meshulav","Explained phrase by phrase"],["chart","Pictures & charts","For every mishna"],["seal","The halacha","Per Bartenura"],quiz?["q","Review questions","With answers"]:["list","Summaries","A title for every mishna"],["list","Summaries","A title for every mishna"],["two","Machlokes","Who says what – clearly"],["globe","Clear and simple","For young and old"]]}[L];
  const seen=new Set();const feats=F.filter(f=>{if(seen.has(f[1]))return false;seen.add(f[1]);return true}).slice(0,6);
  const grid=cv.querySelector(".cv-grid");if(!grid)return;
  grid.className="cv-grid cv-tiles";
  grid.innerHTML=feats.map(f=>`<div class="cv-tile"><div class="cv-ic"><svg viewBox="0 0 64 64">${IC[f[0]]}</svg></div><div class="cv-tt"><b>${f[1]}</b><span>${f[2]}</span></div></div>`).join("");
 });
};
/* back cover for booklets */
window.backHTML=function(lang){
 const L=lang||"he",heb=L!=="en",X=TX[L];
 const F={yi:["ביאור משולב – די משנה מיט נקודות, שטיקל ביי שטיקל","א סיכום און א טשארט פאר יעדע משנה","בילדער וואס ווייזן די משנה","פסקי הלכות – וואס איז די הלכה","די הלכה – לויט ברטנורא","אידיש · עברית · English"],
  he:["ביאור משולב – המשנה בניקוד, קטע אחר קטע","סיכום ותרשים לכל משנה","ציורים הממחישים את המשנה","פסקי הלכות – מה ההלכה","ההלכה – לפי הברטנורא","אידיש · עברית · English"],
  en:["Biur Meshulav – the mishna with nikud, phrase by phrase","A summary and a chart for every mishna","Pictures that show the mishna","Psak halacha – what the halacha is","The halacha – per Bartenura","Yiddish · Hebrew · English"]}[L];
 return `<section class="cover cv2 bkback" dir="${heb?"rtl":"ltr"}"><div class="cv-frame cv-back">
  <div class="cv-bk-logo">${LOGO}</div><div class="cv-bk-word" dir="${heb?"rtl":"ltr"}">${BN(heb)}</div>
  <div class="cv-pill"><div>${X.tag[0]}</div><small dir="${heb?"ltr":"rtl"}">${X.tag[1]}</small></div>
  <div class="cv-bk-list cv-bk-ic">${F.map((f,i)=>`<div><span class="bi"><svg viewBox="0 0 64 64">${BKIC[["book","chart","list","seal","q","globe"][i]||"list"]}</svg></span><span>${f}</span></div>`).join("")}</div>
  <div class="cv-for">${FOR[L]}</div>
 </div></section>`;
};
})();
