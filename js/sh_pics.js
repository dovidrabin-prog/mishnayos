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

// Dec 21 (b) – drawn replacements for emoji panels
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
const TRIO=(y,arr,li)=>{let h="";arr.forEach((r,i)=>{const x=X(18+i*164,li,156);h+=BOX(x,y,156,50,r[2],.05,8)+TXT(x+78,y+20,r[0],li,r[2],20,11)+TXT(x+78,y+38,r[1],li,"#37474f",21,11)});return h};
const LAMP=(x,y)=>`<path d="M${x-20} ${y} q20 16 40 0 l-7 -9 h-26Z" fill="#bcaaa4" stroke="#6d4c41"/><path d="M${x+16} ${y-11} q5 -16 0 -22 q-7 9 0 22Z" fill="#ffb300"/>`;
const POT=(x,y)=>`<path d="M${x-22} ${y-14} h44 v18 q0 10 -10 10 h-24 q-10 0 -10 -10Z" fill="#78909c" stroke="#37474f"/><rect x="${x-26}" y="${y-18}" width="52" height="5" fill="#455a64"/>`;
const STOVE=(x,y,c)=>`<rect x="${x-34}" y="${y}" width="68" height="30" fill="#8d6e63" stroke="#4e342e"/>`+(c?`<circle cx="${x-12}" cy="${y+16}" r="5" fill="#ff7043"/><circle cx="${x+10}" cy="${y+18}" r="5" fill="#ff7043"/>`:"");
// 2:1
function s21(li){let h=TTL(R("Wicks and oils for the Shabbos light","במה מדליקין","פעטיל און אויל פאר די שבת ליכט"),li);
 h+=LAMP(X(54,li),96);const a=X(100,li,402);h+=BOX(a,52,402,52,GD,.05,8)+TXT(a+201,72,R("It must burn well by itself","צריך שתהא דולקת יפה","עס מוז גוט ברענען פון זיך אליין"),li,GD,52,11)+TXT(a+201,92,R("otherwise he may tilt or fix it","שמא יטה","אנדערש קען ער עס בייגן"),li,RD,52,11);
 h+=PAIR(116,R("Wicks not used","פתילות שאין מדליקין","פעטיל וואס מ׳נוצט נישט"),R("the flame jumps and flickers","האור מסכסכת","די פלאם שפרינגט"),RD,R("Oils not used","שמנים שאין מדליקין","אויל וואס מ׳נוצט נישט"),R("the wick doesn't draw them","אין נמשכין אחר הפתילה","דער פעטיל ציט עס נישט"),RD,li);
 h+=TXT(260,190,R("Melted tallow?","חלב מבושל?","צעלאזטער חלב?"),li,BL,60);
 h+=PAIR(200,R("Nachum the Mede","נחום המדי","נחום המדי"),R("boiled tallow – yes","מדליקין בחלב מבושל","געקאכטער – יא"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("boiled or not – no","אחד מבושל ואחד שאינו – אין מדליקין","סיי אזוי סיי אזוי – ניין"),G,li);
 return SV(h,262)}
// 2:2
function s22(li){let h=TTL(R("Which oils for the Shabbos lamp?","באיזה שמן מדליקין","וועלכע אויל פאר די שבת ליכט?"),li);
 h+=ROW(52,R("Burning-oil of tamei terumah – not on Yom Tov (no burning kodashim on Yom Tov)","שמן שריפה – אין מדליקין ביום טוב","טמא׳נער תרומה אויל – נישט יום טוב"),li,GR);
 h+=TRIO(96,[[R("Rabbi Yishmael","רבי ישמעאל","רבי ישמעאל"),R("not tar – it smells","לא בעטרן","נישט סמאלע – עס שמעקט"),GR],[R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("all oils are fine","בכל השמנים","אלע אויל"),G],[R("Rabbi Tarfon","רבי טרפון","רבי טרפון"),R("only olive oil","אלא בשמן זית","נאר אויל פון איילבערטן"),GR]],li);
 h+=TXT(260,174,R("sesame · nut · radish · fish · gourd · tar · naphtha","שומשמין, אגוזים, צנונות, דגים, פקועות, עטרן ונפט","סעזאם · ניס · רעטעך · פיש · קירבעס · סמאלע · נאפט"),li,"#607d8b",66,11);
 return SV(h,186)}
// 2:5
function s25(li){let h=TTL(R("Putting out a lamp on Shabbos","המכבה את הנר","אויסלעשן א ליכט אום שבת"),li);
 h+=LAMP(X(54,li),98);const a=X(100,li,402);
 h+=BOX(a,52,402,30,G,.05,8)+TXT(a+201,72,R("afraid of robbers or danger · so a sick person can sleep → exempt","מפני סכנה, או בשביל החולה שיישן – פטור","מורא פון גזלנים, א סכנה · א חולה זאל שלאפן ← פטור"),li,G,52,11);
 h+=BOX(a,88,402,30,RD,.05,8)+TXT(a+201,108,R("to save the lamp, the oil or the wick → liable","כחס על הנר, השמן, הפתילה – חייב","צו שוינען די לאמפ, דאס אויל, דעם פעטיל ← חייב"),li,RD,52,11);
 h+=PAIR(132,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("liable in all three","חייב בכולן","חייב אין אלע דריי"),G,R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("exempt – except the wick","פוטר – חוץ מן הפתילה","פטור – חוץ דער פעטיל"),GR,li);
 return SV(h,194)}
// 2:7
function s27(li){let h=TTL(R("Erev Shabbos at dusk – three things to ask, gently","שלשה דברים צריך אדם לומר","ערב שבת – דריי זאכן צו פרעגן, ווייך"),li);
 [R("Did you tithe?","עשרתם?","האסטו מעשר געווען?"),R("Made the eruv?","ערבתם?","האסטו געמאכט עירוב?"),R("Light the lamp!","הדליקו את הנר","צינד אן די ליכט!")].forEach((t,i)=>{const x=X(18+i*164,li,156);h+=BOX(x,56,156,40,BL,.06,8)+TXT(x+78,81,t,li,BL,20,11)});
 h+=TXT(260,120,R("Bein hashmashos – maybe already Shabbos:","ספק חשכה ספק אינה חשכה:","בין השמשות – אפשר שוין שבת:"),li,"#607d8b",60);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,134,236,94,RD,.05,10)+TXT(a+118,154,R("Not allowed ✗","אין… ✗","נישט ערלויבט ✗"),li,RD,30,11)+TXT(a+118,176,R("tithing certain tevel","מעשרין את הודאי","מעשר זיין זיכערן טבל"),li,"#37474f",30,11)+TXT(a+118,196,R("toveling vessels","מטבילין את הכלים","טובל׳ן כלים"),li,"#37474f",30,11)+TXT(a+118,216,R("lighting the lamps","מדליקין את הנרות","אנצינדן ליכט"),li,"#37474f",30,11);
 h+=BOX(b,134,236,94,G,.05,10)+TXT(b+118,154,R("Allowed ✓","אבל… ✓","ערלויבט ✓"),li,G,30,11)+TXT(b+118,176,R("tithing demai","מעשרין את הדמאי","מעשר זיין דמאי"),li,"#37474f",30,11)+TXT(b+118,196,R("making an eruv","מערבין","מאכן אן עירוב"),li,"#37474f",30,11)+TXT(b+118,216,R("insulating hot food","טומנין את החמין","איינוויקלען הייסע שפייז"),li,"#37474f",30,11);
 return SV(h,240)}
// 3:1
function s31(li){let h=TTL(R("Leaving food on a stove into Shabbos","כירה שהסיקוה","לאזן עסן אויפן אויוון אין שבת אריין"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,52,236,104,G,.05,12)+STOVE(a+118,84,0)+POT(a+118,80)+TXT(a+118,132,R("straw or stubble","בקש ובגבבא","שטרוי אדער שטופלן"),li,"#37474f",30,11)+TXT(a+118,150,R("burns out – may leave ✓","נותנין עליה ✓","ברענט אויס – מ׳מעג ✓"),li,G,30,11);
 h+=BOX(b,52,236,104,GD,.05,12)+STOVE(b+118,84,1)+POT(b+118,80)+TXT(b+118,132,R("wood, olive residue","בגפת ובעצים","האלץ, אויל־רעשטלעך"),li,"#37474f",30,11)+TXT(b+118,150,R("only swept or ash-covered","עד שיגרוף או שיתן אפר","נאר אויסגעקערט אדער מיט אש"),li,GD,30,11);
 h+=PAIR(168,R("Beis Shammai","בית שמאי","בית שמאי"),R("hot water only; may not put back","חמין ולא תבשיל; ואין מחזירין","נאר הייס וואסער; נישט צוריקשטעלן"),GR,R("Beis Hillel ✓","בית הלל ✓","בית הלל ✓"),R("food too, and may put it back","חמין ותבשיל, ואף מחזירין","אויך עסן, און מ׳מעג צוריקשטעלן"),G,li);
 return SV(h,230)}
// 3:4
function s34(li){let h=TTL(R("Water heated on Shabbos itself","החמין שהוחמו בשבת","וואסער וואס איז הייס געווארן אום שבת"),li);
 h+=ROW(52,R("Teverya: a cold-water pipe through the hot springs – heated on Shabbos","אנשי טבריא הוליכו סילון של צונן לתוך אמה של חמין","טבריה: א רער קאלט וואסער דורך די הייסע קוואלן – הייס געווארן אום שבת"),li,BL);
 h+=PAIR(92,R("Heated on Shabbos","הוחמו בשבת","הייס געווארן אום שבת"),R("bathing ✗ · drinking ✗","אסורין ברחיצה ובשתיה","באדן ✗ · טרינקען ✗"),RD,R("Heated on Yom Tov","הוחמו ביום טוב","הייס געווארן יום טוב"),R("bathing ✗ · drinking ✓","אסורין ברחיצה ומותרין בשתיה","באדן ✗ · טרינקען ✓"),GD,li);
 h+=TXT(260,166,R("A hot-water urn whose coals were swept out:","מיחם שגרפו:","אן אורנע וואס די קוילן זענען ארויסגענומען:"),li,BL,60);
 h+=PAIR(176,R("Muliar – coals in a separate part","מוליאר","מוליאר – קוילן באזונדער"),R("only keeps it warm – drink ✓","שותין ממנו בשבת ✓","האלט נאר ווארעם – טרינקען ✓"),G,R("Antichi – fire in a double bottom","אנטיכי","אנטיכי – פייער אין א טאפלטן דנא"),R("keeps heating – ✗","אין שותין ממנו ✗","הייצט ווייטער – ✗"),RD,li);
 return SV(h,238)}
// 3:6
function s36(li){let h=TTL(R("A vessel under the lamp · moving a lamp","כלי תחת הנר","א כלי אונטער דער לאמפ · רירן א לאמפ"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,52,236,104,GD,.05,12)+LAMP(a+50,88)+`<path d="M${a+30} 120 h40 l-6 14 h-28Z" fill="#b0bec5" stroke="#546e7a"/>`+TXT(a+158,92,R("to catch oil","לקבל בו את השמן","אויפכאפן אויל"),li,"#37474f",18,11)+TXT(a+158,114,R("only before Shabbos;","רק מבעוד יום;","נאר פאר שבת;"),li,GD,18,11)+TXT(a+158,134,R("the oil is muktzeh","ולא יסתפק ממנו","דאס אויל איז מוקצה"),li,RD,18,11);
 h+=BOX(b,52,236,104,G,.05,12)+LAMP(b+50,88)+`<path d="M${b+30} 120 h40 l-6 14 h-28Z" fill="#b0bec5" stroke="#546e7a"/>`+TXT(b+158,92,R("to catch sparks","לקבל ניצוצות","אויפכאפן פונקען"),li,"#37474f",18,11)+TXT(b+158,114,R("allowed ✓","מותר ✓","מותר ✓"),li,G,18,11)+TXT(b+158,134,R("but no water in it","ולא יתן לתוכו מים","אבער נישט מיט וואסער"),li,RD,18,11);
 h+=PAIR(168,R("Tanna Kamma","תנא קמא","תנא קמא"),R("a new lamp – yes; an old one – no","נר חדש – מטלטלין; ישן – לא","א נייע – יא; אן אלטע – ניין"),GR,R("Rabbi Shimon ✓","רבי שמעון ✓","רבי שמעון ✓"),R("all – except one lit this Shabbos","כל הנרות – חוץ מן הדולק בשבת","אלע – חוץ די וואס ברענט היינט"),G,li);
 return SV(h,230)}
REPL({"2-1":[R("Wicks and oils","פתילות ושמנים","פעטיל און אויל"),s21],"2-2":[R("Which oils","באיזה שמן","וועלכע אויל"),s22],"2-5":[R("Putting out a lamp","המכבה","אויסלעשן"),s25],"2-7":[R("Three things","שלשה דברים","דריי זאכן"),s27],"3-1":[R("Food on a stove","כירה","עסן אויפן אויוון"),s31],"3-4":[R("Hot water","חמין","הייס וואסער"),s34],"3-6":[R("Under the lamp","תחת הנר","אונטער דער לאמפ"),s36]},"shabbos");
})();

// Dec 21 (c) – drawn replacements for emoji panels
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
const TRIO=(y,arr,li)=>{let h="";arr.forEach((r,i)=>{const x=X(18+i*164,li,156);h+=BOX(x,y,156,50,r[2],.05,8)+TXT(x+78,y+20,r[0],li,r[2],20,11)+TXT(x+78,y+38,r[1],li,"#37474f",21,11)});return h};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${c}" fill-opacity=".05" stroke="${c}"/>`+TXT(X(100,li),yy+19,r[0],li,c,20,11)+TXT(X(320,li),yy+19,r[1],li,"#37474f",44,11)});return h};
const ANIMAL=(x,y,c)=>`<ellipse cx="${x}" cy="${y}" rx="30" ry="14" fill="${c||"#bcaaa4"}" stroke="#5d4037"/><circle cx="${x+(32)}" cy="${y-10}" r="9" fill="${c||"#bcaaa4"}" stroke="#5d4037"/><line x1="${x-18}" y1="${y+12}" x2="${x-18}" y2="${y+28}" stroke="#5d4037" stroke-width="4"/><line x1="${x+18}" y1="${y+12}" x2="${x+18}" y2="${y+28}" stroke="#5d4037" stroke-width="4"/>`;
const AN=(x,y,li,c)=>li?`<g transform="translate(${2*x},0) scale(-1,1)">${ANIMAL(x,y,c)}</g>`:ANIMAL(x,y,c);
// 4:2
function s42(li){let h=TTL(R("Food insulated in wool or hides","טומנין בגיזי צמר","עסן איינגעוויקלט אין וואל אדער הויטן"),li);
 h+=PAIR(52,R("Hides","שלחין","הויטן"),R("may be moved ✓ – fit to sit on","מטלטלין אותן ✓","מ׳מעג רירן ✓ – מ׳קען זיצן"),G,R("Shorn wool for spinning","גיזי צמר","וואל פאר שפינען"),R("muktzeh ✗ – lift the lid, it falls off","אין מטלטלין – נוטל הכיסוי והן נופלות","מוקצה ✗ – הייבט דעם דעקל, עס פאלט"),RD,li);
 h+=TXT(260,124,R("Took the pot out of the wool – may it go back?","נוטל קדרה – מחזירה?","ארויסגענומען דעם טאפ – מעג מען צוריקלייגן?"),li,BL,60);
 h+=PAIR(134,R("Rabbi Elazar ben Azarya","רבי אלעזר בן עזריה","רבי אלעזר בן עזריה"),R("tilt the basket – the hole may cave in","קופה מטה על צדה","בייגן דעם קארב – די לאך קען איינפאלן"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("take it and put it back","נוטל ומחזיר","ארויסנעמען און צוריקלייגן"),G,li);
 return SV(h,196)}
// 5:1
function s51(li){let h=TTL(R("An animal rests on Shabbos too – no burden","במה בהמה יוצאה","א בהמה רוט אויך אום שבת – קיין משא"),li);
 h+=AN(X(80,li),92,li);h+=`<path d="M${X(112,li)} 82 q${li?-14:14} 4 ${li?-26:26} 18" fill="none" stroke="${BL}" stroke-width="2"/>`;
 const a=X(160,li,342);h+=BOX(a,56,342,64,BL,.05,10)+TXT(a+171,80,R("What guards the animal – not a burden ✓","דבר שהוא לשמירה – מותר ✓","וואס היט די בהמה – נישט קיין משא ✓"),li,G,44,11)+TXT(a+171,104,R("anything else – a burden ✗","שאר – משאוי ✗","אלעס אנדערש – א משא ✗"),li,RD,44,11);
 h+=LIST(134,[[R("camel","גמל","קעמל"),R("halter","באפסר","א האלפטער")],[R("white female camel","נאקה","ווייסע קעמל"),R("nose ring","בחטם","א נאז־רינג")],[R("Libyan donkey","לובדקס","לובישער אייזל"),R("bridle","בפרומביא","א צוים")],[R("horse","סוס","פערד"),R("neck chain – may be led by it","בשיר – ונמשכין בשיר","א קייט – מ׳מעג פירן דערמיט")]],li,G);
 return SV(h,260)}
// 5:2
function s52(li){let h=TTL(R("Gear that protects the animal","יוצא החמור במרדעת","זאכן וואס באשיצן די בהמה"),li);
 h+=LIST(52,[[R("donkey","חמור","אייזל"),R("a blanket tied on before Shabbos – for warmth","במרדעת בזמן שהיא קשורה לו","א דעקע צוגעבונדן פאר שבת – פאר ווארעמקייט")],[R("rams","זכרים","בעראן"),R("a leather pad","לבובין","א לעדערנער שוץ")],[R("ewes","רחלות","שעפסן"),R("tails tied up; cloth over the wool","שחוזות כבולות","עקן צוגעבונדן; א שמאטע איבער דער וואל")],[R("goats","עזים","ציגן"),R("udders tied","צרורות","די אייטער צוגעבונדן")]],li,G);
 h+=TRIO(180,[[R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("all of them","בכולן","אלע"),G],[R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("only the ewes' cloth","חוץ מן הכבולות","נאר די שעפסן׳ס שמאטע"),GR],[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("goats – only to dry up","עזים ליבש","ציגן – נאר צו טרוקענען"),GR]],li);
 return SV(h,242)}
// 5:3
function s53(li){let h=TTL(R("What an animal may not go out with","ולא יצא גמל","מיט וואס א בהמה טאר נישט ארויסגיין"),li);
 h+=LIST(52,[[R("camel","גמל","קעמל"),R("a rag hanging on its tail ✗","במטוטלת ✗","א שמאטע הענגט אויפן עק ✗")],[R("any animal","בהמה","יעדע בהמה"),R("legs tied, or a leg folded up ✗","עקוד ורגול ✗","פיס צוגעבונדן אדער איינגעבויגן ✗")]],li,RD);
 h+=`<line x1="40" y1="170" x2="480" y2="170" stroke="#e0e0e0"/>`;
 [0,1,2].forEach(i=>h+=AN(X(90+i*90,li),140,li,"#d7ccc8"));h+=`<path d="M${X(122,li)} 130 L${X(182,li)} 134 M${X(212,li)} 130 L${X(272,li)} 134" stroke="${RD}" stroke-width="2"/>`;
 h+=TXT(X(400,li),140,R("tied one to another","קשורין זה בזה","צוגעבונדן איינס צום אנדערן"),li,RD,18,11);
 h+=PAIR(180,R("Tied one to another and led","לא יקשור גמלים זה בזה","צוגעבונדן איינס צום אנדערן"),R("✗ – looks like going to market","✗ – נראה כהולך לשוק","✗ – זעט אויס ווי צום מארק"),RD,R("Ropes held in his hand","מכניס חבלים לתוך ידו","די שטריק אין זיין האנט"),R("not wound together ✓","ובלבד שלא יכרוך ✓","נישט צוזאמגעוויקלט ✓"),G,li);
 return SV(h,242)}
// 5:4
function s54(li){let h=TTL(R("Not a guard – a burden, or may fall off","אין חמור יוצא","נישט קיין שמירה – א משא, אדער קען אראפפאלן"),li);
 h+=LIST(52,[[R("donkey","חמור","אייזל"),R("untied blanket · bell (even plugged) · leg strap","מרדעת שאינה קשורה · זוג אף פקוק · רצועה","א לויזע דעקע · א גלעקל · א רימען")],[R("roosters","תרנגולים","הענער"),R("strings or leg straps","בחוטין וברצועות","שנירלעך אדער רימענס")],[R("rams","זכרים","בעראן"),R("a little cart under the tail","בעגלה שתחת האליה","א קליין וועגעלע אונטערן עק")],[R("calf","עגל","קאלב"),R("a small yoke","בגימון","א קליין יאך")],[R("cow","פרה","קו"),R("a strap between the horns","ברצועה שבין קרניה","א רימען צווישן די הערנער")]],li,RD);
 h+=ROW(208,R("Rabbi Elazar ben Azarya's cow: a strap – the Chachamim objected","פרתו של רבי אלעזר בן עזריה – שלא ברצון חכמים","רבי אלעזר בן עזריה׳ס קו (פון שכן) – נישט ווי די חכמים"),li,GR);
 return SV(h,250)}
// 6:1
function s61(li){let h=TTL(R("Ornaments that may not be worn in the street","במה אשה יוצאה","צירונג וואס מ׳טאר נישט טראגן אין גאס"),li);
 h+=ROW(52,R("Why: she may take it off to show a friend and carry 4 amos","שמא תשלוף ותראה לחברתה","פארוואס: זי קען עס אראפנעמען צו ווייזן און טראגן 4 אמות"),li,BL);
 h+=TRIO(94,[[R("threads in the hair","חוטי צמר ופשתן","פעדעם אין די האר"),R("unless sewn on","",""),RD],[R("forehead band","טוטפת וסנבוטין","א שטערן־באנד"),R("unless sewn on","בזמן שאינן תפורין","חוץ ווען צוגענייט"),RD],[R("ring without a seal","טבעת שאין עליה חותם","א רינג אן א חותם"),R("a needle without an eye","מחט שאינה נקובה","א נאדל אן אן אויער"),RD]].map((r,i)=>i==0?[r[0],R("must loosen for tevilah","","לויז מאכן פאר טבילה"),r[2]]:r),li);
 h+=ROW(156,R("Went out anyway → no chatas (only a rabbinic decree)","ואם יצתה – אינה חייבת חטאת","ארויסגעגאנגען – נישט חייב חטאת (נאר א גזירה)"),li,G);
 return SV(h,198)}
// 6:2
function s62(li){let h=TTL(R("What a man may not go out with","במה האיש יוצא","מיט וואס א מאן טאר נישט ארויסגיין"),li);
 h+=LIST(52,[[R("nailed sandal","סנדל המסומר","א געניילטער סאנדאל"),R("a decree after a tragedy","גזירה מפני מעשה שהיה","א גזירה נאך אן אומגליק")],[R("one sandal","יחיד","איין סאנדאל"),R("only if he has a wound on the foot","אלא אם כן יש ברגלו מכה","נאר ווען ער האט א וואונד")],[R("tefillin","תפילין","תפילין"),R("not in the street on Shabbos","לא יצא בתפילין","נישט אין גאס אום שבת")],[R("an amulet","קמיע","א קמיע"),R("only from an expert","שאינו מן המומחה – לא","נאר פון אן אנערקענטן")],[R("armor, helmet, leg-guards","שריון, קסדא, מגפיים","פאנצער, העלם, פוס־שוץ"),R("not jewelry – a burden","משאוי הם","נישט קיין צירונג – א משא")]],li,RD);
 h+=ROW(208,R("Went out anyway → no chatas","ואם יצא – אינו חייב חטאת","ארויסגעגאנגען – נישט חייב חטאת"),li,G);
 return SV(h,250)}
REPL({"4-2":[R("Insulating food","הטמנה","איינוויקלען"),s42],"5-1":[R("No burden","משאוי","קיין משא"),s51],"5-2":[R("Protective gear","לשמירה","באשיצונג"),s52],"5-3":[R("May not go out","לא יצא","טאר נישט"),s53],"5-4":[R("A burden","משאוי","א משא"),s54],"6-1":[R("Ornaments","תכשיטין","צירונג"),s61],"6-2":[R("For a man","האיש","פאר א מאן"),s62]},"shabbos");
})();

// Dec 21 (d) – drawn replacements for emoji panels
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
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(130,li),yy+19,r[0],li,cc,28,11)+TXT(X(360,li),yy+19,r[1],li,"#37474f",36,11)});return h};
// 6:3
function s63(li){let h=TTL(R("Not her ornaments – real carrying","אינן תכשיט לה","נישט קיין צירונג פאר איר – ממש טראגן"),li);
 h+=LIST(52,[[R("sewing needle with an eye","מחט נקובה","א נאדל מיט אן אויער"),R("chatas ✗","חייבת חטאת ✗","חייב חטאת ✗")],[R("ring with a seal","טבעת שיש עליה חותם","א רינג מיט א חותם"),R("chatas ✗","חייבת חטאת ✗","חייב חטאת ✗")],[R("a kolyar","כוליאר","א כוליאר"),R("chatas ✗","חייבת חטאת ✗","חייב חטאת ✗")]],li,RD);
 h+=TXT(260,160,R("A perfume box or balsam flask?","כובלת וצלוחית של פלייטון?","א פארפום־שעכטעלע אדער פלעשל?"),li,BL,60);
 h+=PAIR(170,R("Rabbi Meir","רבי מאיר","רבי מאיר"),R("liable for a chatas","חייבת חטאת","חייב חטאת"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("exempt – but still not allowed","פוטרין – ולכתחלה אסור","פטור – אבער אויך נישט ערלויבט"),G,li);
 return SV(h,232)}
// 6:4
function s64(li){let h=TTL(R("A man may not go out armed","לא יצא האיש בסייף","א מאן טאר נישט ארויסגיין מיט כלי זיין"),li);
 h+=ROW(52,R("Sword, bow, shield, club or spear – if he did: chatas","לא בסייף, קשת, תריס, אלה ורומח – ואם יצא חייב חטאת","שווערד, בויגן, שילד, שטעקן, שפיז – אויב יא: חטאת"),li,RD);
 h+=PAIR(92,R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),R("they are his ornaments – exempt","תכשיטין הן לו","זיין צירונג – פטור"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("only a disgrace","אינן אלא לגנאי","נאר א בזיון"),G,li);
 h+=TXT(260,164,R("“They shall beat their swords into plowshares”","וכתתו חרבותם לאתים","״זיי וועלן פארשמידן זייערע שווערדן אויף אקער־אייזנס״"),li,"#607d8b",66,11);
 h+=PAIR(176,R("Leg garter","בירית","א פוס־גומע"),R("tahor · may go out ✓","טהורה · יוצאין בה ✓","טהור · מ׳מעג ✓"),G,R("Chain between the garters","כבלים","די קייט צווישן"),R("tamei · not ✗ – she may show it","טמאים · אין יוצאין ✗","טמא · נישט ✗ – זי קען עס ווייזן"),RD,li);
 return SV(h,238)}
// 6:5
function s65(li){let h=TTL(R("What she may go out with","יוצאה אשה","מיט וואס זי מעג ארויסגיין"),li);
 h+=LIST(52,[[R("braids","בחוטי שער","צעפ"),R("her own, a friend's or an animal's ✓","בין משלה בין משל חברתה ✓","אירע, א פריינדינס אדער פון א בהמה ✓"),G],[R("forehead band, ornaments","בטוטפת ובסנבוטין","שטערן־באנד, צירונג"),R("if sewn on ✓","בזמן שהן תפורין ✓","ווען צוגענייט ✓"),G],[R("cap and wig","בכבול ובפאה נכרית","היטל און שייטל"),R("only in the courtyard","לחצר","נאר אינעם חצר"),GD],[R("cotton in ear or sandal","מוך שבאזנה ובסנדלה","וואטע אין אויער אדער שוך"),R("✓","✓","✓"),G],[R("pepper or salt in her mouth","פלפל וגרגר מלח","פעפער אדער זאלץ אין מויל"),R("put in before Shabbos ✓","ובלבד שלא תתן לכתחלה בשבת ✓","אריינגעלייגט פאר שבת ✓"),G]],li,G);
 h+=PAIR(210,R("A false tooth – Rabbi Yehuda HaNasi","שן תותבת – רבי","א פאלשער צאן – רבי"),R("permitted","מתיר","מותר"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("forbidden","אוסרין","אסור"),G,li);
 return SV(h,272)}
// 6:6
function s66(li){let h=TTL(R("Things worn for a reason – allowed","יוצאין בסלע שעל הצינית","זאכן וואס מ׳טראגט פאר א צוועק – ערלויבט"),li);
 h+=LIST(52,[[R("a coin on a foot sore","סלע שעל הצינית","א מטבע אויף א וואונד"),R("it heals ✓","רפואה ✓","עס היילט ✓")],[R("girls","הבנות","מיידלעך"),R("threads or chips in their ears ✓","בחוטין ובקיסמין שבאזניהן ✓","פעדעם אדער שטעקעלעך אין אויער ✓")],[R("Arabia · Media","ערביות · מדיות","אראביע · מדי"),R("veiled · cloaks fastened ✓","רעולות · פורפות ✓","פארדעקט · מאנטלען צוגעקנעפלט ✓")]],li,G);
 h+=ROW(150,R("“And so anyone” – the Chachamim spoke of the usual case","וכל אדם – אלא שדברו חכמים בהווה","״און יעדער איינער״ – די חכמים האבן גערעדט פון דעם געווענליכן"),li,BL);
 return SV(h,192)}
// 6:7
function s67(li){let h=TTL(R("Fastening a cloak around a coin","פורפת על האבן","צוקנעפלען א מאנטל ארום א מטבע"),li);
 const cx=X(90,li);h+=`<path d="M${cx-40} 66 q40 -16 80 0 v60 q-40 10 -80 0Z" fill="#c5cae9" stroke="#3949ab" stroke-width="2"/><circle cx="${cx}" cy="80" r="8" fill="#ffd54f" stroke="#f57f17"/>`+TXT(cx,150,R("a pebble, nut or coin","אבן, אגוז, מטבע","א שטיינדל, ניס, מטבע"),li,"#5d4037",20,11);
 const a=X(180,li,322);h+=BOX(a,56,322,44,G,.05,8)+TXT(a+161,74,R("Fastened before Shabbos","פרפה מערב שבת","צוגעקנעפלט פאר שבת"),li,G,40,11)+TXT(a+161,92,R("may go out ✓","יוצאה ✓","מ׳מעג ✓"),li,"#37474f",40,11);
 h+=BOX(a,108,322,44,RD,.05,8)+TXT(a+161,126,R("First time on Shabbos","לכתחלה בשבת","דאס ערשטע מאל אום שבת"),li,RD,40,11)+TXT(a+161,144,R("✗ – the coin is muktzeh","✗ – מטבע מוקצה","✗ – די מטבע איז מוקצה"),li,"#37474f",40,11);
 return SV(h,166)}
// 6:8
function s68(li){let h=TTL(R("An amputee's wooden foot and supports","הקיטע יוצא בקב שלו","א קיטע׳ס הילצערנער פוס"),li);
 h+=PAIR(52,R("Rabbi Meir","רבי מאיר","רבי מאיר"),R("may go out – it is his shoe","יוצא – מנעל דידיה","מעג – עס איז זיין שוך"),GR,R("Rabbi Yosi ✓","רבי יוסי ✓","רבי יוסי ✓"),R("forbidden","אוסר","אסור"),G,li);
 h+=TXT(X(260,li),126,"",li,"#000",1);
 const W=[200,142,142],hd=[R("","",""),R("go out on Shabbos","יוצא בשבת","ארויסגיין אום שבת"),R("enter the Azarah","נכנס לעזרה","אריין אין עזרה")];
 const rows=[[R("leather knee-pads","סמוכות של עור","לעדערנע קני־שוץ"),"✓","✓"],[R("a low stool he moves on","כסא ומסמכותיו","א בענקל וואס ער רוקט"),"✗","✗"],[R("masks","פרצופות","מאסקעס"),"✗","—"]];
 let y=116;[[...hd],...rows].forEach((r,i)=>{let x=18;r.forEach((c,j)=>{const xx=li?520-x-W[j]:x;const col=c==="✓"?G:c==="✗"?RD:"#37474f";h+=`<rect x="${xx}" y="${y}" width="${W[j]}" height="28" fill="${i==0?"#e8eaf6":"#fff"}" stroke="#90a4ae"/>`+(typeof c==="string"?T(xx+W[j]/2,y+19,c,{fs:13,c:col,fw:800}):TXT(xx+W[j]/2,y+19,c,li,i==0?BL:col,W[j]/6.6,11));x+=W[j]});y+=28});
 return SV(h,238)}
// 6:9
function s69(li){let h=TTL(R("Worn by custom – allowed","הבנים יוצאין בקשרים","געטראגן לויט מנהג – ערלויבט"),li);
 h+=PAIR(52,R("Boys","הבנים","יינגלעך"),R("with knots – a remedy ✓","בקשרים ✓","מיט קנויפן – א רפואה ✓"),G,R("Princes","בני מלכים","קיניגס קינדער"),R("bells sewn on their clothes ✓","בזגין ✓","גלעקלעך צוגענייט ✓"),G,li);
 h+=ROW(116,R("“And so anyone” – the Chachamim spoke of the usual case","וכל אדם – אלא שדברו חכמים בהווה","״און יעדער איינער״ – גערעדט פון דעם געווענליכן"),li,BL);
 return SV(h,158)}
// 6:10
function s610(li){let h=TTL(R("Going out with a folk remedy","יוצאין בביצת החרגול","ארויסגיין מיט א רפואה"),li);
 h+=LIST(52,[[R("locust egg","ביצת החרגול","א היישעריק־איי"),R("for earache","לצרתה","פאר אויער־ווייטאג")],[R("fox tooth","שן של שועל","א פוקס׳ס צאן"),R("for sleep","לשינה","צום שלאפן")],[R("a nail","מסמר","א נאגל"),R("for swelling","לנפח","פאר א געשוואלעכץ")]],li,BL);
 h+=PAIR(150,R("Rabbi Meir ✓","רבי מאיר ✓","רבי מאיר ✓"),R("may go out – it is a remedy","יוצאין – משום רפואה","מעג – עס איז א רפואה"),G,R("Chachamim","חכמים","חכמים"),R("forbidden – “ways of the Emori”","אוסרין – משום דרכי האמורי","אסור – ״דרכי האמורי״"),GR,li);
 h+=TXT(260,226,R("Whatever works as a remedy is not “ways of the Emori”","כל שיש בו משום רפואה – אין בו משום דרכי האמורי","וואס ארבעט ווי א רפואה – איז נישט דרכי האמורי"),li,"#607d8b",66,11);
 return SV(h,238)}
REPL({"6-3":[R("Not an ornament","אינו תכשיט","נישט קיין צירונג"),s63],"6-4":[R("Armed","כלי זיין","מיט כלי זיין"),s64],"6-5":[R("She may go out","יוצאה","זי מעג"),s65],"6-6":[R("For a reason","לרפואה","פאר א צוועק"),s66],"6-7":[R("A coin in a cloak","פורפת","א מטבע אין א מאנטל"),s67],"6-8":[R("A wooden foot","קב","א הילצערנער פוס"),s68],"6-9":[R("By custom","בהווה","לויט מנהג"),s69],"6-10":[R("A remedy","רפואה","א רפואה"),s610]},"shabbos");
})();

// Dec 21 (e) – drawn replacements for emoji panels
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
const REPLT=(key,title,t,fn,mas)=>(window.PX[mas]||[]).forEach(x=>{if(x.c+"-"+x.m!==key)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const i=s.findIndex(v=>v&&v.fig&&v.fig.t&&(v.fig.t[0]===title||v.fig.t===title));if(i>=0)s[i]={fig:{t:t,svg:fn}}})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,66,11);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,11)+TXT(a+118,y+38,s1,li,"#37474f",32,11)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,11)+TXT(b+118,y+38,s2,li,"#37474f",32,11)};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(130,li),yy+19,r[0],li,cc,28,11)+TXT(X(360,li),yy+19,r[1],li,"#37474f",36,11)});return h};
const CELLS=(y,items,li,c,per)=>{per=per||4;let h="";const w=(484-(per-1)*6)/per;items.forEach((t,i)=>{const r=Math.floor(i/per),k=i%per;const x=X(18+k*(w+6),li,w),yy=y+r*44;h+=BOX(x,yy,w,38,c,.06,8)+T(li?x+w-12:x+12,yy+24,String(i+1),{fs:11,c:c,fw:900})+TXT(x+w/2+(li?-6:6),yy+24,t,li,"#37474f",w/7.6,11)});return h};
const M=(en,he)=>R(en,he,he);
// 7:1
function s71(li){let h=TTL(R("Did melacha by mistake – how many chatas offerings?","כלל גדול אמרו בשבת","געטון א מלאכה בשוגג – וויפיל חטאות?"),li);
 h+=LIST(52,[[R("forgot Shabbos exists at all","שכח עיקר שבת","פארגעסן אז ס׳איז דא שבת"),R("one chatas for everything","חטאת אחת","איין חטאת פאר אלעס")],[R("forgot it was Shabbos today","יודע עיקר שבת","פארגעסן אז היינט איז שבת"),R("one for each Shabbos","על כל שבת ושבת","איינס פאר יעדן שבת")],[R("forgot the melacha is forbidden","יודע שהוא שבת","פארגעסן אז די מלאכה איז אסור"),R("one for each av melacha","על כל אב מלאכה","איינס פאר יעדע אב מלאכה")]],li,BL);
 h+=ROW(150,R("Many melachos of one av → one chatas","העושה מלאכות הרבה מעין מלאכה אחת – אינו חייב אלא חטאת אחת","אסאך מלאכות פון איין אב ← איין חטאת"),li,G);
 return SV(h,192)}
const BREAD=[M("sowing","זורע"),M("plowing","חורש"),M("reaping","קוצר"),M("binding sheaves","מעמר"),M("threshing","דש"),M("winnowing","זורה"),M("selecting","בורר"),M("grinding","טוחן"),M("sifting","מרקד"),M("kneading","לש"),M("baking","אופה")];
const CLOTH=[M("shearing","גוזז"),M("whitening","מלבן"),M("combing","מנפץ"),M("dyeing","צובע"),M("spinning","טווה"),M("warping","מיסך"),M("two loops","עושה שתי בתי נירין"),M("weaving 2 threads","אורג שני חוטין"),M("separating 2 threads","פוצע שני חוטין"),M("tying","קושר"),M("untying","מתיר"),M("sewing 2 stitches","תופר שתי תפירות"),M("tearing to sew","קורע על מנת לתפור")];
const HIDE=[M("trapping a deer","צד צבי"),M("slaughtering","שוחטו"),M("skinning","מפשיטו"),M("salting","מולחו"),M("tanning","מעבד את עורו"),M("scraping","ממחקו"),M("cutting to size","מחתכו")];
const REST=[M("writing 2 letters","כותב שתי אותיות"),M("erasing to write","מוחק על מנת לכתוב"),M("building","בונה"),M("demolishing","סותר"),M("extinguishing","מכבה"),M("kindling","מבעיר"),M("final hammer blow","מכה בפטיש"),M("carrying out","מוציא מרשות לרשות")];
const G39=(ttl,items,c,per,off)=>li=>{let h=TTL(ttl,li);h+=CELLS(52,items,li,c,per);const rows=Math.ceil(items.length/per);return SV(h,52+rows*44+6)};
function s71b(li){return ""}
// 7:3
function s73(li){let h=TTL(R("Carrying counts only for something of value","כל הכשר להצניע","טראגן איז נאר א מלאכה ביי א זאך פון ווערט"),li);
 h+=PAIR(52,R("Something people save","הכשר להצניע ומצניעין כמוהו","א זאך וואס מענטשן האלטן"),R("anyone who carries it is liable","חייב עליו כל אדם","יעדער וואס טראגט – חייב"),RD,R("Something people don't save","שאינו כשר להצניע","א זאך וואס מ׳האלט נישט"),R("only one who saved it himself","אינו חייב אלא המצניעו","נאר דער וואס האט עס אליין געהאלטן"),GD,li);
 return SV(h,114)}
// 7:4
function s74(li){let h=TTL(R("How much animal food makes one liable?","המוציא תבן כמלא פי פרה","וויפל בהמה־עסן מאכט חייב?"),li);
 h+=LIST(52,[[R("straw","תבן","שטרוי"),R("a cow's mouthful","כמלא פי פרה","א מויל פול פון א קו")],[R("bean stalks","עצה","באבעס־שטענגלעך"),R("a camel's mouthful","כמלא פי גמל","א מויל פול פון א קעמל")],[R("grain stalks","עמיר","תבואה־שטענגלעך"),R("a lamb's mouthful","כמלא פי טלה","א מויל פול פון א לעמעלע")],[R("grass","עשבים","גראז"),R("a kid's mouthful","כמלא פי גדי","א מויל פול פון א ציגעלע")]],li,BL);
 h+=PAIR(180,R("Animal foods, different shiurim","אינן מצטרפין","בהמה־עסן מיט אנדערע שיעורים"),R("don't add up ✗","✗","גייען נישט צוזאמען ✗"),RD,R("Human foods – all a dried fig","אוכלי אדם – כגרוגרת","מענטשן־עסן – אלע א גרוגרת"),R("add up ✓","מצטרפין ✓","גייען צוזאמען ✓"),G,li);
 return SV(h,242)}
REPL({"7-1":[R("How many chatas?","כמה חטאות","וויפיל חטאות"),s71],"7-3":[R("Something of value","הכשר להצניע","א זאך פון ווערט"),s73],"7-4":[R("Animal food","מאכל בהמה","בהמה־עסן"),s74]},"shabbos");
REPLT("7-2","39 melachos: making bread – 11",R("39 melachos: making bread – 11","ל״ט מלאכות: סדר הפת – 11","ל״ט מלאכות: סדר הפת – 11"),G39(R("Making bread – 11 melachos","סדר הפת – י״א מלאכות","סדר הפת – 11 מלאכות"),BREAD,GD,4),"shabbos");
REPLT("7-2","39 melachos: making cloth – 13",R("39 melachos: making cloth – 13","ל״ט מלאכות: סדר הבגד – 13","ל״ט מלאכות: סדר הבגד – 13"),G39(R("Making cloth – 13 melachos","סדר הבגד – י״ג מלאכות","סדר הבגד – 13 מלאכות"),CLOTH,BL,3),"shabbos");
REPLT("7-2","39 melachos: making hides – 7",R("39 melachos: making hides – 7","ל״ט מלאכות: סדר העור – 7","ל״ט מלאכות: סדר העור – 7"),G39(R("Making hides – 7 melachos","סדר העור – ז׳ מלאכות","סדר העור – 7 מלאכות"),HIDE,BR,4),"shabbos");
(window.PX.shabbos||[]).forEach(x=>{if(x.c+"-"+x.m!=="7-2")return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const i=s.findIndex(v=>v&&v.fig&&v.fig.t&&String(v.fig.t[0]||v.fig.t).indexOf("39 melachos: writing")===0);if(i>=0)s[i]={fig:{t:R("39 melachos: writing, building, fire, carrying – 8","ל״ט מלאכות: כתיבה, בנין, אש, הוצאה – 8","ל״ט מלאכות: כתיבה, בנין, אש, הוצאה – 8"),svg:G39(R("Writing, building, fire, carrying – 8","כתיבה, בנין, אש והוצאה – ח׳ מלאכות","כתיבה, בנין, אש, הוצאה – 8 מלאכות"),REST,RD,3)}}})});
})();

// Dec 21 (f) – drawn replacements for emoji panels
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
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(120,li),yy+19,r[0],li,cc,26,11)+TXT(X(350,li),yy+19,r[1],li,"#37474f",38,11)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
// 8:1
function s81(li){let h=TTL(R("Liquids – liable only for a useful amount","המוציא יין כדי מזיגת הכוס","געטראנקען – נאר פאר א נוצליכע שיעור"),li);
 h+=LIST(52,[[R("wine","יין","וויין"),R("enough to mix a cup","כדי מזיגת הכוס","גענוג צו מישן א כוס")],[R("milk","חלב","מילך"),R("one gulp","כדי גמיעה","איין שלונג")],[R("honey","דבש","האניג"),R("to put on a sore","כדי ליתן על הכתית","אויף א וואונד")],[R("oil","שמן","אויל"),R("to rub a small limb","כדי לסוך אבר קטן","שמירן א קליין אבר")],[R("water","מים","וואסער"),R("to soften eye salve","כדי לשוף בו את הקילור","ווייך מאכן אויגן־זאלב")],[R("other liquids","שאר כל המשקין","אנדערע געטראנקען"),R("a revi'is","ברביעית","א רביעית")]],li,BL);
 h+=PAIR(238,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("each by its own use","כל אחד לפי שיעורו","יעדעס לויט זיין נוצן"),G,R("Rabbi Shimon","רבי שמעון","רבי שמעון"),R("all a revi'is","כולן ברביעית","אלע א רביעית"),GR,li);
 return SV(h,300)}
// 8:2
function s82(li){let h=TTL(R("Rope and paper – how much?","המוציא חבל","שטריק און פאפיר – וויפל?"),li);
 h+=LIST(52,[[R("rope","חבל","א שטריק"),R("a handle for a basket","כדי לעשות אוזן לקופה","א הענטל פאר א קארב")],[R("paper","נייר","פאפיר"),R("to write a tax receipt","כדי לכתוב עליו קשר מוכסין","צו שרייבן א קוויטל")],[R("a written receipt","קשר מוכסין","א געשריבן קוויטל"),R("any size ✗","בכל שהוא ✗","וויפיל ס׳איז ✗")],[R("erased paper","נייר מחוק","אויסגעמעקט פאפיר"),R("to wrap a small flask","כדי לכרוך על פי צלוחית","ארומוויקלען א פלעשל")]],li,BL);
 h+=Q(182,R("Reed grass – how much?","גמי – כמה?","שטרוי־גראז – וויפל?"),li);
 h+=PAIR(192,R("Tanna Kamma","תנא קמא","תנא קמא"),R("a hanger for a sieve","לעשות תלאי לנפה","א הענגער פאר א זיפ"),GR,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("to measure a child's shoe","ליטול ממנו מדת מנעל לקטן","א מאס פאר א קינדס שוך"),GR,li);
 return SV(h,254)}
// 8:3
function s83(li){let h=TTL(R("Leather, parchment, ink, kochal","עור – לעשות קמיע","לעדער, קלף, טינט, כחל"),li);
 h+=LIST(52,[[R("leather","עור","לעדער"),R("enough for an amulet","כדי לעשות קמיע","גענוג פאר א קמיע")],[R("parchment","קלף","קלף"),R("to write Shema Yisrael (tefillin)","לכתוב עליו פרשה קטנה – שמע ישראל","צו שרייבן שמע ישראל")],[R("ink","דיו","טינט"),R("to write two letters","כדי לכתוב שתי אותיות","צו שרייבן צוויי אותיות")],[R("kochal","כחל","כחל"),R("to paint one eye","כדי לכחול עין אחת","פאר איין אויג")]],li,BL);
 return SV(h,176)}
// 8:4
function s84(li){let h=TTL(R("Glue, pitch, wax, bran – how much?","זפת וגפרית","לײם, סמאלע, וואקס – וויפל?"),li);
 h+=LIST(52,[[R("bird-glue","דבק","פייגל־לײם"),R("for the tip of a trapping stick","כדי ליתן בראש השפשף","אויפן שפיץ פון א שטעקן")],[R("pitch or sulfur","זפת וגפרית","סמאלע אדער שוועבל"),R("to make a hole","כדי לעשות נקב","צו מאכן א לאך")],[R("wax","שעוה","וואקס"),R("to plug a small hole","כדי ליתן על פי נקב קטן","פארשטאפן א קליין לאך")],[R("bran","סובין","קלייען"),R("to cover a goldsmith's crucible","ליתן על פי כור של צורפי זהב","צודעקן א גאלדשמיד׳ס טיגל")]],li,BL);
 h+=Q(182,R("Crushed brick – how much?","אדמה – כמה?","צעריבענע ציגל – וויפל?"),li);
 h+=PAIR(192,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("the mouth of a crucible","פי כור של צורפי זהב","די מויל פון א טיגל"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("a small stand for it","כדי לעשות פטפוט","א קליין שטעלעכל"),GR,li);
 return SV(h,254)}
// 8:5
function s85(li){let h=TTL(R("Earth, manure, sand, reed – how much?","כמה שיעורן","ערד, דינגער, זאמד, ראר – וויפל?"),li);
 h+=PAIR(52,R("Earth – Rabbi Akiva","אדמה – רבי עקיבא","ערד – רבי עקיבא"),R("a seal for big sacks","כחותם המרצופין","א חותם פאר גרויסע זעק"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("a seal for letters – smaller","כחותם האגרות","א חותם פאר בריוו – קלענער"),G,li);
 h+=PAIR(110,R("Manure – Rabbi Akiva","זבל – רבי עקיבא","דינגער – רבי עקיבא"),R("for one cabbage stalk","לזבל קלח של כרוב","פאר איין קרויט־שטענגל"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("for one leek – smaller","לזבל כרישא","פאר איין פארי – קלענער"),G,li);
 h+=LIST(170,[[R("coarse sand","חול הגס","גראבער זאמד"),R("a spoonful of plaster","למלא כף סיד","א לעפל טינק")],[R("reed","קנה","א ראר"),R("to make a pen","לעשות קולמוס","צו מאכן א פעדער")],[R("thick reed","קנה עבה","א דיקער ראר"),R("to cook the lightest egg","לבשל ביצה קלה","קאכן דאס גרינגסטע איי")]],li,BL);
 return SV(h,270)}
// 8:6
function s86(li){let h=TTL(R("Bone, glass, a stone – how much?","עצם – כדי לעשות תרווד","ביין, גלאז, א שטיין – וויפל?"),li);
 h+=PAIR(52,R("Bone – Tanna Kamma ✓","עצם – תנא קמא ✓","ביין – תנא קמא ✓"),R("to make a spoon","כדי לעשות תרווד","צו מאכן א לעפל"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("to make a key tooth","כדי לעשות ממנו חף","א צאן פאר א שליסל"),GR,li);
 h+=ROW(112,R("Glass: to scrape the tip of a weaver's shuttle","זכוכית – כדי לגרור בה ראש הכרכר","גלאז: אפשאבן דעם שפיץ פון א וועבער־שיפל"),li,BL);
 h+=PAIR(152,R("A stone – Tanna Kamma","צרור – תנא קמא","א שטיין – תנא קמא"),R("big enough to throw at a bird","כדי לזרוק בעוף","גענוג צו ווארפן אויף א פויגל"),GR,R("Rabbi Eliezer ben Yaakov","רבי אליעזר בן יעקב","רבי אליעזר בן יעקב"),R("to throw at an animal","כדי לזרוק בבהמה","צו ווארפן אויף א בהמה"),GR,li);
 return SV(h,214)}
// 9:1
function s91(li){let h=TTL(R("Tumah of avodah zarah – by carrying?","אמר רבי עקיבא","טומאה פון עבודה זרה – דורך טראגן?"),li);
 h+=ROW(52,R("Rabbi Akiva learns from “tizrem kemo davah” (Yeshayahu 30)","תזרם כמו דוה צא תאמר לו","רבי עקיבא לערנט פון ״תזרם כמו דוה״ (ישעיה ל)"),li,BL);
 h+=PAIR(92,R("Rabbi Akiva","רבי עקיבא","רבי עקיבא"),R("by carrying – like a niddah","מטמאה במשא כנדה","דורך טראגן – ווי א נדה"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("only by touching – like a sheretz","אינה מטמאה אלא במגע כשרץ","נאר דורך אנרירן – ווי א שרץ"),G,li);
 return SV(h,154)}
REPL({"8-1":[R("Liquids","משקין","געטראנקען"),s81],"8-2":[R("Rope and paper","חבל ונייר","שטריק און פאפיר"),s82],"8-3":[R("Leather and ink","עור ודיו","לעדער און טינט"),s83],"8-4":[R("Glue and wax","דבק ושעוה","לײם און וואקס"),s84],"8-5":[R("Earth and sand","אדמה וחול","ערד און זאמד"),s85],"8-6":[R("Bone and stone","עצם וצרור","ביין און שטיין"),s86],"9-1":[R("By carrying?","במשא?","דורך טראגן?"),s91]},"shabbos");
})();

// Dec 21 (g) – drawn replacements for emoji panels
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
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(120,li),yy+19,r[0],li,cc,26,11)+TXT(X(350,li),yy+19,r[1],li,"#37474f",38,11)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
const PERS=(x,y)=>`<circle cx="${x}" cy="${y}" r="8" fill="#ffe0b2" stroke="#8d6e63"/><rect x="${x-10}" y="${y+9}" width="20" height="26" rx="5" fill="#bbdefb" stroke="#90a4ae"/>`;
// 9:3
function s93(li){let h=TTL(R("Learned from pesukim","מנין","געלערנט פון פסוקים"),li);
 h+=LIST(52,[[R("Third day before Matan Torah","לשלשת ימים","דריטער טאג פאר מתן תורה"),R("“heyu nechonim”","היו נכונים","״היו נכונים״")],[R("Washing the milah on the 3rd day","מרחיצין את המילה","וואשן די מילה אינעם 3טן טאג"),R("“bihyosam ko'avim” – even Shabbos","ביום השלישי בהיותם כואבים","״בהיותם כואבים״ – אפילו שבת")],[R("Red wool on the Azazel goat","לשון של זהורית","רויטע וואל אויפן שעיר המשתלח"),R("“kashanim kasheleg yalbinu”","כשנים כשלג ילבינו","״כשנים כשלג ילבינו״")]],li,BL);
 return SV(h,146)}
// 9:4
function s94(li){let h=TTL(R("Anointing on Yom Kippur – like drinking","סיכה כשתיה","שמירן אום יום כיפור – ווי טרינקען"),li);
 h+=ROW(52,R("A hint: “like water into his body, like oil into his bones”","ותבא כמים בקרבו וכשמן בעצמותיו","א רמז: ״ותבא כמים בקרבו וכשמן בעצמותיו״"),li,BL);
 h+=PAIR(92,R("Anointing on Yom Kippur","סיכה ביום הכפורים","שמירן אום יום כיפור"),R("forbidden ✗","אסור ✗","אסור ✗"),RD,R("But","אבל","אבער"),R("no kares","אין בו כרת","נישט קיין כרת"),GD,li);
 return SV(h,154)}
// 9:5
function s95(li){let h=TTL(R("Wood, spices, dyes – how much?","עצים כדי לבשל ביצה קלה","האלץ, געווירץ, פארבן – וויפל?"),li);
 h+=LIST(52,[[R("wood","עצים","האלץ"),R("to cook the lightest egg","כדי לבשל ביצה קלה","קאכן דאס גרינגסטע איי")],[R("spices – they add up","תבלין מצטרפין","געווירץ – גייען צוזאמען"),R("to season the lightest egg","כדי לתבל ביצה קלה","פארווירצן א גרינג איי")],[R("nut shells, peels, dye plants","קליפי אגוזים, רמונים, סטים ופואה","ניס־שאלעכץ, שאלעכץ, פארב־פלאנצן"),R("to dye a small hairnet","לצבוע בגד קטן שבסבכה","צו פארבן א קליין נעצל")]],li,BL);
 h+=Q(156,R("Cleansers (natron, soap plants) – how much?","נתר, בורית, קימוניא – כמה?","ריין־מיטלען – וויפל?"),li);
 h+=PAIR(166,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("to wash a small hairnet","לכבס בגד קטן שבסבכה","וואשן א קליין נעצל"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("to rub over a stain","להעביר על הכתם","אריבערשמירן א פלעק"),GR,li);
 return SV(h,228)}
// 9:6
function s96(li){let h=TTL(R("Saved even in tiny amounts → any amount","כל שהוא","געהאלטן אפילו א ביסל ← וויפיל ס׳איז"),li);
 h+=LIST(52,[[R("pepper, tar","פלפלת, עטרן","פעפער, סמאלע"),R("for medicine","לרפואה","פאר א רפואה")],[R("spices and metals","מיני בשמים ומיני מתכות","געווירץ און מעטאלן"),R("valuable even a little","חשובין","א ביסל איז אויך חשוב")],[R("stones of the Mizbeach; worn sefarim","מאבני המזבח, ומקקי ספרים","שטיינער פונעם מזבח; צעריסענע ספרים"),R("saved for geniza","גונזין אותן","געהאלטן פאר גניזה")]],li,BL);
 h+=Q(156,R("Items of avodah zarah – any amount?","משמשי עבודה זרה – בכל שהוא?","כלים פון עבודה זרה – וויפיל ס׳איז?"),li);
 h+=PAIR(166,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("no","לא","ניין"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("yes – “let nothing of the cherem stick”","ולא ידבק בידך מאומה מן החרם","יא – ״ולא ידבק בידך מאומה״"),GR,li);
 return SV(h,228)}
// 9:7
function s97(li){let h=TTL(R("A peddler's basket · seeds · locusts","קופת הרוכל","א הויזירער׳ס קארב · זריעה · היישעריקן"),li);
 h+=ROW(52,R("A peddler's basket with many kinds – one act → one chatas","קופת הרוכל – אינו חייב אלא חטאת אחת","א הויזירער׳ס קארב מיט אסאך מינים – איין מאל ← איין חטאת"),li,BL);
 h+=PAIR(92,R("Garden seeds – Tanna Kamma ✓","זרעוני גינה – תנא קמא ✓","גארטן־זריעה – תנא קמא ✓"),R("less than a dried fig","פחות מכגרוגרת","ווייניגער פון א גרוגרת"),G,R("Rabbi Yehuda ben Beseira","רבי יהודה בן בתירא","רבי יהודה בן בתירא"),R("five seeds","חמשה","פינף קערנדלעך"),GR,li);
 h+=LIST(152,[[R("cucumber, gourd, bean seeds","זרע קשואין, דלועין, פול המצרי","אוגערקע, קירבעס, באבעס"),R("two seeds","שנים","צוויי קערנדלעך")],[R("a live kosher locust","חגב חי טהור","א לעבעדיגער כשר׳ער היישעריק"),R("any size","כל שהוא","וויפיל ס׳איז")],[R("a dead locust","מת","א טויטער"),R("a dried fig's size","כגרוגרת","א גרוגרת")]],li,GD);
 return SV(h,246)}
// 10:1
function s101(li){let h=TTL(R("He saved a tiny amount – for seed, sample or medicine","המצניע לזרע ולדוגמא ולרפואה","ער האט געהאלטן א ביסל – פאר זריעה, א מוסטער אדער רפואה"),li);
 h+=LIST(52,[[R("the one who saved it","המצניע","דער וואס האט עס געהאלטן"),R("liable for any amount","חייב בכל שהוא","חייב וויפיל ס׳איז"),RD],[R("anyone else","כל אדם","יעדער אנדערער"),R("only the usual shiur","אינו חייב אלא כשיעורו","נאר דער געווענליכער שיעור"),GD],[R("the saver, bringing it back in","חזר והכניסו","ער ברענגט עס צוריק אריין"),R("only the usual shiur","אינו חייב אלא כשיעורו","נאר דער געווענליכער שיעור"),GD]],li,BL);
 return SV(h,146)}
// 10:2
function s102(li){let h=TTL(R("Lifting and putting down – in one go","עקירה והנחה","אויפהייבן און אוועקלייגן – אין איינעם"),li);
 const dx=X(260,li);h+=`<rect x="${dx-6}" y="56" width="12" height="70" fill="#8d6e63"/>`+TXT(X(150,li),74,R("inside","בפנים","אינעווייניג"),li,BL,14,11)+TXT(X(370,li),74,R("outside","בחוץ","אינדרויסן"),li,GD,14,11)+PERS(X(150,li),88)+PERS(X(370,li),88);
 h+=`<rect x="${dx-24}" y="114" width="48" height="10" fill="#bcaaa4"/>`+TXT(dx,144,R("doorstep","האסקופה","שוועל"),li,"#5d4037",10,11);
 h+=ROW(154,R("Food put on the doorstep, then he or another took it out → exempt","הניחו על האסקופה, בא הוא או חברו והוציאו – פטור","אוועקגעלייגט אויפן שוועל, דערנאך ארויסגענומען ← פטור"),li,G);
 h+=ROW(190,R("Basket on the outer step, most of the fruit outside → exempt until all is out","קופה – אפילו רוב פירות בחוץ – פטור עד שיוציא את כל הקופה","א קארב – רוב פירות אינדרויסן ← פטור ביז אלעס ארויס"),li,G);
 return SV(h,232)}
// 10:4
function s104(li){let h=TTL(R("He meant one way, it ended up another","נתכוון להוציא לפניו","ער האט געמיינט אזוי, ס׳איז געווען אנדערש"),li);
 h+=LIST(52,[[R("meant in front → ended behind","לפניו ובא לו לאחריו","פארנט ← הינטן"),R("exempt – less guarded","פטור","פטור – ווייניגער געהיט"),G],[R("meant behind → ended in front","לאחריו ובא לו לפניו","הינטן ← פארנט"),R("chayav – better guarded","חייב","חייב – בעסער געהיט"),RD],[R("a woman's apron belt","אשה החוגרת בסינר","א פארטעך־גארטל"),R("chayav – it usually turns","חייבת – שכן ראוי להיות חוזר","חייב – עס דרייט זיך געווענליך"),RD]],li,BL);
 h+=Q(156,R("A king's messenger, letter-tube swinging round his neck?","רצי מלכים – חייבין?","דעם קעניג׳ס שליח – אויך חייב?"),li);
 h+=PAIR(166,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("not liable","פטור","נישט חייב"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("they too are liable","אף רצי מלכים","זיי אויך חייב"),GR,li);
 return SV(h,228)}
REPL({"9-3":[R("From pesukim","מן הפסוקים","פון פסוקים"),s93],"9-4":[R("Anointing","סיכה","שמירן"),s94],"9-5":[R("Wood and spices","עצים ותבלין","האלץ און געווירץ"),s95],"9-6":[R("Any amount","כל שהוא","וויפיל ס׳איז"),s96],"9-7":[R("Peddler's basket","קופת הרוכל","א הויזירער׳ס קארב"),s97],"10-1":[R("Saved a little","המצניע","א ביסל געהאלטן"),s101],"10-2":[R("In one go","עקירה והנחה","אין איינעם"),s102],"10-4":[R("Front or behind","לפניו ולאחריו","פארנט אדער הינטן"),s104]},"shabbos");
})();
