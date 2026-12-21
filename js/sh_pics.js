// Shabbos – drawn pictures replacing emoji panels (Dec 21)
window.PX=window.PX||{};

// Dec 21 (a) – drawn replacements for emoji panels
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

const REPL=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const f={fig:{t:a[0],svg:a[1]}};const i=s.findIndex(v=>v&&v.fig);if(i>=0)s[i]=f;else s.push(f)})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,66,11);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,11)+TXT(a+118,y+38,s1,li,"#37474f",32,11)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,11)+TXT(b+118,y+38,s2,li,"#37474f",32,11)};
const CHIPS=(y,arr,li,c)=>{let h="";const n=arr.length,w=(484-(n-1)*6)/n;arr.forEach((t,i)=>{const x=X(18+i*(w+6),li,w);h+=BOX(x,y,w,34,c,.06,8)+TXT(x+w/2,y+22,t,li,c,w/7,11)});return h};
const SUNSET=(x,y)=>`<path d="M${x-22} ${y} a22 22 0 0 1 44 0Z" fill="#ffb74d" stroke="#ef6c00"/><line x1="${x-34}" y1="${y}" x2="${x+34}" y2="${y}" stroke="#ef6c00" stroke-width="2"/>`;
const LAMP=(x,y)=>`<path d="M${x-18} ${y} q18 14 36 0 l-6 -8 h-24Z" fill="#bcaaa4" stroke="#6d4c41"/><path d="M${x+14} ${y-10} q4 -14 0 -20 q-6 8 0 20Z" fill="#ffb300"/>`;
// 1:2
function s12(li){let h=TTL(R("Close to Mincha – don't start something that drags on","סמוך למנחה לא יתחיל","נאענט צו מנחה – נישט אנהייבן וואס ציט זיך"),li);
 h+=SUNSET(X(50,li),84)+TXT(X(50,li),104,R("Mincha","מנחה","מנחה"),li,GD,8,11);
 const a=X(100,li,402);h+=BOX(a,52,402,48,RD,.05,8)+TXT(a+201,72,R("Don't start before davening:","לא יתחיל עד שיתפלל:","נישט אנהייבן פארן דאווענען:"),li,RD,52,11)+TXT(a+201,90,R("he may miss the time to daven","שמא תעבור זמן תפלה","ער קען פארפאסן די צייט"),li,"#37474f",52,11);
 h+=CHIPS(112,[R("haircut","הספר","שערן"),R("bathhouse","מרחץ","באד"),R("tannery","בורסקי","בורסקי"),R("a meal","לאכול","א סעודה"),R("court case","לדין","דין תורה")],li,GD);
 h+=ROW(158,R("Already started? No need to stop","ואם התחילו – אין מפסיקין","שוין אנגעהויבן? מ׳דארף נישט אפשטעלן"),li,G);
 h+=PAIR(196,R("Learning Torah – stop for…","עוסקים בתורה – מפסיקין","לערנט מען – מ׳שטעלט אפ פאר…"),R("Shema (from the Torah) ✓","לקריאת שמע ✓","קריאת שמע (דאורייתא) ✓"),G,R("…but not for","ואין מפסיקין","…אבער נישט פאר"),R("Shemoneh Esrei","לתפלה","שמונה עשרה"),GR,li);
 return SV(h,258)}
// 1:3
function s13(li){let h=TTL(R("Fences so he won't forget","שמא ישכח – שמא יטה","גדרים כדי ער זאל נישט פארגעסן"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,52,236,128,GD,.05,12)+SUNSET(a+40,90)+TXT(a+140,80,R("Erev Shabbos near dark","ערב שבת סמוך לחשכה","ערב שבת נאענט צו נאכט"),li,GD,24,11)+TXT(a+118,124,R("tailor – not out with his needle","לא יצא החייט במחטו","א שניידער – נישט ארויס מיט זיין נאדל"),li,"#37474f",32,11)+TXT(a+118,146,R("scribe – not with his quill","ולא הלבלר בקולמוסו","א סופר – נישט מיט זיין פעדער"),li,"#37474f",32,11)+TXT(a+118,168,R("he may forget and carry","שמא ישכח ויצא","ער קען פארגעסן און טראגן"),li,RD,32,11);
 h+=BOX(b,52,236,128,BL,.05,12)+LAMP(b+40,96)+TXT(b+140,80,R("Shabbos night","בשבת","שבת ביינאכט"),li,BL,24,11)+TXT(b+118,124,R("not reading by a lamp","לא יקרא לאור הנר","נישט לייענען ביי א לאמפ"),li,"#37474f",32,11)+TXT(b+118,146,R("he may tilt it brighter","שמא יטה","ער קען עס בייגן"),li,RD,32,11)+TXT(b+118,168,R("the teacher may look where they read","החזן רואה היכן התינוקות קורין","דער מלמד מעג זען וואו מ׳לייענט"),li,G,32,11);
 return SV(h,192)}
// 1:4
function s14(li){let h=TTL(R("The eighteen decrees","שמונה עשר דבר","די אכצן גזירות"),li);
 const cx=X(110,li);h+=`<path d="M${cx-70} 150 v-60 l70 -36 l70 36 v60Z" fill="#ffe0b2" stroke="#8d6e63" stroke-width="2"/><rect x="${cx-40}" y="88" width="80" height="26" fill="#fff8e1" stroke="#8d6e63"/>`+TXT(cx,106,R("upper room","עלייה","בוידעם"),li,"#5d4037",10,11)+TXT(cx,170,R("Chananya ben Chizkiya ben Garon","חנניה בן חזקיה בן גרון","חנניה בן חזקיה בן גרון"),li,"#5d4037",30,11);
 const a=X(230,li,272);h+=BOX(a,56,272,50,BL,.05,8)+TXT(a+136,76,R("They voted that day:","נמנו – ורבו","מ׳האט געשטימט:"),li,BL,36,11)+TXT(a+136,96,R("Beis Shammai had the majority","רבו בית שמאי על בית הלל","בית שמאי זענען געווען מער"),li,"#37474f",36,11);
 h+=BOX(a,116,272,62,RD,.05,10)+T(a+50,158,"18",{fs:34,c:RD,fw:900})+TXT(a+170,140,R("decrees made that day","דברים גזרו בו ביום","גזירות יענעם טאג"),li,RD,22,11)+TXT(a+170,162,R("e.g. no reading by a lamp","כגון לא יקרא לאור הנר","למשל: נישט לייענען ביי א לאמפ"),li,"#37474f",22,11);
 return SV(h,190)}
// 1:6
function s16(li){let h=TTL(R("Work that goes on by itself on Shabbos","מלאכה שנגמרת מאליה","ארבעט וואס גייט ווייטער פון זיך אליין"),li);
 h+=CHIPS(52,[R("flax in the oven","אונין של פשתן בתנור","פלאקס אין אויוון"),R("wool in the dye-kettle","צמר ליורה","וואל אין פארב־קעסל"),R("traps for birds, fish","מצודות חיה עופות ודגים","נעצן פאר חיות, פייגל, פיש")],li,GD);
 h+=TXT(260,110,R("Put in erev Shabbos – not finished while still day","מערב שבת – ולא נגמר מבעוד יום","אריינגעלייגט ערב שבת – נישט פארטיג ביי טאג"),li,"#607d8b",66,11);
 h+=PAIR(124,R("Beis Shammai","בית שמאי","בית שמאי"),R("only if finished by day","אלא כדי שייעשו מבעוד יום","נאר ווען פארטיג ביי טאג"),GR,R("Beis Hillel ✓","בית הלל ✓","בית הלל ✓"),R("permitted – it works by itself","מתירין – נעשה מאליו","מותר – עס טוט זיך אליין"),G,li);
 return SV(h,186)}
// 1:8
function s18(li){let h=TTL(R("The non-Jewish tanner and launderer","עבדן וכובס נכרי","דער גוי׳אישער גארבער און וועשער"),li);
 h+=SUNSET(X(60,li),92)+TXT(X(60,li),114,R("erev Shabbos","ערב שבת","ערב שבת"),li,GD,10,11);
 const a=X(120,li,382);h+=BOX(a,52,382,56,BL,.05,8)+TXT(a+191,74,R("Giving hides to a tanner, clothes to a launderer","עורות לעבדן וכלים לכובס","הויטן צום גארבער, קליידער צום וועשער"),li,BL,50,11)+TXT(a+191,96,R("until when?","עד מתי?","ביז ווען?"),li,"#37474f",50,11);
 h+=PAIR(122,R("Beis Shammai","בית שמאי","בית שמאי"),R("only if done while still day","כדי שייעשו מבעוד יום","נאר ווען פארטיג ביי טאג"),GR,R("Beis Hillel ✓","בית הלל ✓","בית הלל ✓"),R("while the sun is still up","עם השמש","ווי לאנג די זון שיינט"),G,li);
 return SV(h,184)}
// 1:10
function s110(li){let h=TTL(R("Roasting and baking right before Shabbos","צלייה ואפייה סמוך לחשכה","בראטן און באקן פונקט פאר שבת"),li);
 h+=ROW(52,R("Must be ready by day – so he won't stir the coals","צריך מבעוד יום – שמא יחתה","מוז זיין גרייט ביי טאג – ער זאל נישט שירן די קוילן"),li,RD);
 h+=PAIR(92,R("meat, onion, egg","בשר, בצל, ביצה","פלייש, ציבעלע, איי"),R("roasted enough to eat (a third)","שיצולו – כמאכל בן דרוסאי","גענוג געבראטן צו עסן (א דריטל)"),GD,R("bread, a cake on coals","פת בתנור, חררה על גחלים","ברויט, א קוכן אויף קוילן"),R("a crust has formed","שיקרמו פניה","ס׳האט באקומען א קרום"),GD,li);
 h+=TXT(260,164,R("Which side must crust?","איזה צד יקרם?","וועלכע זייט מוז האבן א קרום?"),li,BL,60);
 h+=PAIR(174,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("the face, toward the oven's air","פניה – שכלפי אויר התנור","די פנים – צום לופט פונעם אויוון"),G,R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),R("the bottom, on the oven wall, is enough","כדי שיקרם התחתון","גענוג דער אונטערשטער"),GR,li);
 return SV(h,236)}
// 1:11
function s111(li){let h=TTL(R("The Pesach and the fire at dark","משלשלין את הפסח","דער פסח און דאס פייער ביי פינצטער"),li);
 h+=PAIR(52,R("Korban Pesach – into the oven","משלשלין את הפסח בתנור","דער קרבן פסח"),R("at dark ✓ – the group is careful","עם חשכה – בני חבורה זריזין","אין אויוון ביי פינצטער – די חבורה געדענקט"),BL,R("Beis HaMoked – lighting","מדורת בית המוקד","בית המוקד אינעם מקדש"),R("at dark ✓ – kohanim are careful","מאחיזין את האור – כהנים זריזין","אנצינדן ביי פינצטער – כהנים זענען זריז"),BL,li);
 h+=ROW(114,R("Elsewhere: the fire must catch most of the wood by day","ובגבולין – כדי שיאחז האור ברובו","אנדערש: דאס פייער מוז כאפן רוב האלץ ביי טאג"),li,GD);
 h+=ROW(150,R("Rabbi Yehuda ✓: with charcoal – any amount","רבי יהודה ✓: בפחמין – כל שהוא","רבי יהודה ✓: מיט קוילן – וויפיל ס׳איז"),li,G);
 return SV(h,192)}
REPL({"1-2":[R("Close to Mincha","סמוך למנחה","נאענט צו מנחה"),s12],"1-3":[R("So he won't forget","שמא ישכח","כדי ער זאל נישט פארגעסן"),s13],"1-4":[R("Eighteen decrees","י״ח דבר","18 גזירות"),s14],"1-6":[R("Works by itself","נעשה מאליו","טוט זיך אליין"),s16],"1-8":[R("Tanner and launderer","עבדן וכובס","גארבער און וועשער"),s18],"1-10":[R("Roasting and baking","צלייה ואפייה","בראטן און באקן"),s110],"1-11":[R("The Pesach","הפסח","דער פסח"),s111]},"shabbos");
})();
