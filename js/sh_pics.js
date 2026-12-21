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

// Dec 21 (h) – drawn replacements for emoji panels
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
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
const WAVE=(x,y,w)=>`<rect x="${x}" y="${y}" width="${w}" height="30" fill="#90caf9" stroke="#1e88e5"/>`;
// 11:1
function s111b(li){let h=TTL(R("Throwing between domains","הזורק מרשות לרשות","ווארפן פון רשות צו רשות"),li);
 const a=X(30,li,120),m=X(200,li,120),b=X(370,li,120);
 h+=`<rect x="${a}" y="56" width="120" height="60" fill="#e3f2fd" stroke="${BL}"/><rect x="${m}" y="56" width="120" height="60" fill="#fff3e0" stroke="${GD}"/><rect x="${b}" y="56" width="120" height="60" fill="#e3f2fd" stroke="${BL}"/>`;
 h+=TXT(a+60,92,R("private","רשות היחיד","רשות היחיד"),li,BL,14,11)+TXT(m+60,92,R("public","רשות הרבים","רשות הרבים"),li,GD,14,11)+TXT(b+60,92,R("private","רשות היחיד","רשות היחיד"),li,BL,14,11);
 h+=`<path d="M${X(90,li)} 70 Q260 20 ${X(430,li)} 70" fill="none" stroke="${RD}" stroke-width="2" stroke-dasharray="5 4"/>`;
 h+=ROW(128,R("Private → public, or public → private → chayav","מרשות היחיד לרשות הרבים – חייב","פון רשות היחיד צו רשות הרבים, אדער פארקערט ← חייב"),li,RD);
 h+=TXT(260,180,R("From private to private, over the public domain?","מרשות היחיד לרשות היחיד ורשות הרבים באמצע?","פון רשות היחיד צו רשות היחיד, איבער רשות הרבים?"),li,BL,60);
 h+=PAIR(190,R("Rabbi Akiva","רבי עקיבא","רבי עקיבא"),R("chayav – as if it rested in the air","קלוטה כמי שהונחה – חייב","חייב – ווי ס׳האט גערוט אין לופט"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("exempt","פוטרין","פטור"),G,li);
 return SV(h,252)}
// 11:4
function s114(li){let h=TTL(R("Throwing 4 amos into water","הזורק בים ארבע אמות","ווארפן 4 אמות אין וואסער"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,52,236,110,G,.05,12)+WAVE(a+30,72,176)+TXT(a+118,128,R("the sea – a karmelis","בים – כרמלית","דער ים – א כרמלית"),li,"#37474f",30,11)+TXT(a+118,148,R("exempt","פטור","פטור"),li,G,30,11);
 h+=BOX(b,52,236,110,RD,.05,12)+`<rect x="${b+30}" y="84" width="176" height="14" fill="#90caf9" stroke="#1e88e5"/>`+TXT(b+118,78,R("people walk through it","רבים מהלכין בו","מענטשן גייען דורך"),li,"#607d8b",30,11)+TXT(b+118,128,R("a puddle under 10 deep","רקק מים פחות מעשרה","א קאלוזשע אונטער 10 טיף"),li,"#37474f",30,11)+TXT(b+118,148,R("chayav – public domain","חייב – רשות הרבים","חייב – רשות הרבים"),li,RD,30,11);
 return SV(h,174)}
// 11:5
function s115(li){let h=TTL(R("Sea, land and ships","מן הים ליבשה","ים, יבשה און שיפן"),li);
 h+=ROW(52,R("Throwing sea ↔ land, sea ↔ ship, ship → ship → exempt (karmelis)","מן הים ליבשה ומן היבשה לים... פטור","ווארפן ים ↔ יבשה, ים ↔ שיף, שיף ← שיף ← פטור (כרמלית)"),li,GR);
 const SHIP=(x,y)=>`<path d="M${x-50} ${y} h100 l-14 20 h-72Z" fill="#a1887f" stroke="#5d4037"/>`;
 h+=WAVE(18,130,484);
 const a=X(30,li,220),b=X(270,li,220);
 h+=SHIP(a+60,118)+SHIP(a+160,118)+`<line x1="${a+100}" y1="124" x2="${a+120}" y2="124" stroke="${G}" stroke-width="4"/>`+TXT(a+110,182,R("tied together – may carry ✓","קשורות זו בזו – מטלטלין ✓","צוזאמגעבונדן – מ׳מעג ✓"),li,G,30,11);
 h+=SHIP(b+60,118)+SHIP(b+165,118)+TXT(b+112,182,R("not tied – even touching ✗","אינן קשורות – אין מטלטלין ✗","נישט געבונדן – אפילו נאענט ✗"),li,RD,30,11);
 h+=ROW(196,R("Then: carry from one to the other","מטלטלין מזו לזו","דאן: מ׳מעג טראגן פון איינס צום אנדערן"),li,BL);
 return SV(h,238)}
// 11:6
function s116(li){let h=TTL(R("A chatas only when it was all a mistake","הזורק ונזכר","א חטאת נאר ווען אלעס איז געווען בשוגג"),li);
 h+=ROW(52,R("The whole act – start to end – must be by mistake","תחילתו וסופו בשגגה","די גאנצע מעשה – אנהייב ביז סוף – בשוגג"),li,BL);
 h+=LIST(92,[[R("remembered after throwing","נזכר לאחר שיצתה מידו","געדענקט נאכן ווארפן"),R("caught or burned on the way → exempt","קלטה אחר או נשרפה – פטור","געכאפט אדער פארברענט ← פטור"),G],[R("mistake, then on purpose","שגגה ולבסוף זדון","בשוגג, דערנאך במזיד"),R("exempt","פטור","פטור"),G],[R("on purpose, then mistake","זדון ולבסוף שגגה","במזיד, דערנאך בשוגג"),R("exempt","פטור","פטור"),G]],li,G);
 return SV(h,186)}
// 12:1
function s121(li){let h=TTL(R("Building and finishing – any amount","הבונה כמה יבנה","בויען און פארטיג מאכן – וויפיל ס׳איז"),li);
 h+=LIST(52,[[R("building","הבונה","בויען"),R("any amount","כל שהוא","וויפיל ס׳איז")],[R("chiseling a stone","המסתת","אויסהאקן א שטיין"),R("shaping it to fit","כל שהוא","פאסיג מאכן")],[R("final hammer blow","המכה בפטיש","דער לעצטער קלאפ"),R("finishing a vessel","גמר מלאכה","פארטיג מאכן א כלי")],[R("drilling","הקודח","בויערן"),R("any hole","כל שהוא","יעדע לאך")]],li,BL);
 h+=ROW(176,R("The rule: any melacha whose result lasts → chayav","זה הכלל: כל העושה מלאכה ומלאכתו מתקיימת – חייב","דער כלל: א מלאכה וואס בלייבט ← חייב"),li,G);
 h+=PAIR(214,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("striking the anvil – not chayav","המכה בקורנס על הסדן – פטור","קלאפן אויפן קאוואדלע – פטור"),G,R("Rabban Shimon ben Gamliel","רבן שמעון בן גמליאל","רבן שמעון בן גמליאל"),R("chayav – it prepares the work","חייב – מתקן מלאכה","חייב – עס גרייט צו"),GR,li);
 return SV(h,276)}
// 12:2
function s122(li){let h=TTL(R("Field work and gathering","החורש כל שהוא","פעלד־ארבעט און זאמלען"),li);
 h+=ROW(52,R("Plowing, weeding, cutting dry branches, pruning → any amount","החורש, המנכש, המקרסם, המזרד – כל שהוא","אקערן, אויסרייסן, שניידן טרוקענע צווייגן ← וויפיל ס׳איז"),li,RD);
 const W=[160,162,162],hd=[R("","",""),R("to improve the field","לתקן הקרקע","צו פארבעסערן דאס פעלד"),R("for use","להנאה","צו נוצן")];
 const rows=[[R("wood","עצים","האלץ"),R("any amount","כל שהוא","וויפיל ס׳איז"),R("to cook the lightest egg","כדי לבשל ביצה קלה","קאכן א גרינג איי")],[R("grass","עשבים","גראז"),R("any amount","כל שהוא","וויפיל ס׳איז"),R("a kid's mouthful","כמלא פי גדי","א מויל פול פון א ציגעלע")]];
 let y=94;[hd,...rows].forEach((r,i)=>{let x=18;r.forEach((c,j)=>{const xx=li?520-x-W[j]:x;h+=`<rect x="${xx}" y="${y}" width="${W[j]}" height="30" fill="${i==0?"#e8eaf6":"#fff"}" stroke="#90a4ae"/>`+TXT(xx+W[j]/2,y+20,c,li,i==0?BL:(j==0?GD:"#37474f"),W[j]/6.8,11);x+=W[j]});y+=30});
 return SV(h,196)}
// 12:4
function s124(li){let h=TTL(R("Writing two letters","הכותב שתי אותיות","שרייבן צוויי אותיות"),li);
 h+=ROW(52,R("Two letters in one lapse → chayav","שתי אותיות בהעלם אחד – חייב","צוויי אותיות אין איין פארגעסן ← חייב"),li,RD);
 h+=LIST(92,[[R("any lasting ink or dye","בכל דבר הרושם","מיט יעדער בלייבנדער טינט"),R("lasting writing","כתב המתקיים","שרייבן וואס בלייבט")],[R("two walls of a corner","בשני כתלים בקרן זוית","צוויי ווענט אין א ווינקל"),R("read together","נקראין כאחד","מ׳לייענט עס צוזאמען")],[R("two ledger pages","שני לוחי פנקס","צוויי בלעטער פון א פנקס"),R("read together","נקראין זה עם זה","מ׳לייענט עס צוזאמען")]],li,BL);
 h+=Q(196,R("Scratching letters into one's skin?","המסרט על בשרו?","אריינקראצן אותיות אין הויט?"),li);
 h+=PAIR(206,R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),R("chayav a chatas","מחייב חטאת","חייב א חטאת"),GR,R("Rabbi Yehoshua ✓","רבי יהושע ✓","רבי יהושע ✓"),R("exempt","פוטר","פטור"),G,li);
 return SV(h,268)}
// 12:5
function s125(li){let h=TTL(R("When writing is exempt","פטור","ווען שרייבן איז פטור"),li);
 h+=LIST(52,[[R("liquids, fruit juice, dust","במשקין, במי פירות, באבק","מיט געטראנקען, זאפט, שטויב"),R("doesn't last","אינו מתקיים","בלייבט נישט")],[R("back of the hand, foot, mouth","לאחר ידו, ברגלו, בפיו","מיטן רוקן פון האנט, פוס, מויל"),R("unusual way","כלאחר יד","נישט ווי געווענליך")],[R("writing over writing","כתב על גבי כתב","שרייבן אויף געשריבענעם"),R("not new letters","אינו כותב","נישט קיין נייע אותיות")],[R("meant a chet, wrote two zayins","נתכוון לכתוב חי״ת וכתב שני זייני״ן","געמיינט א ח, געשריבן צוויי ז"),R("not what he meant","פטור","נישט וואס ער האט געמיינט")],[R("not read together","אינן נקראין זה עם זה","מ׳לייענט עס נישט צוזאמען"),R("exempt","פטור","פטור")]],li,G);
 h+=Q(214,R("One letter as an abbreviation?","אות אחת נוטריקון?","איין אות ווי א ראשי תיבות?"),li);
 h+=PAIR(224,R("Rabbi Yehoshua ben Beseira","רבי יהושע בן בתירא","רבי יהושע בן בתירא"),R("chayav","מחייב","חייב"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("exempt – not two letters","פוטרין","פטור – נישט צוויי אותיות"),G,li);
 return SV(h,286)}
REPL({"11-1":[R("Between domains","מרשות לרשות","פון רשות צו רשות"),s111b],"11-4":[R("Into water","בים","אין וואסער"),s114],"11-5":[R("Ships","ספינות","שיפן"),s115],"11-6":[R("All a mistake","שגגה","בשוגג"),s116],"12-1":[R("Building","הבונה","בויען"),s121],"12-2":[R("Field work","החורש","פעלד־ארבעט"),s122],"12-4":[R("Two letters","שתי אותיות","צוויי אותיות"),s124],"12-5":[R("Exempt writing","פטור","פטור"),s125]},"shabbos");
})();

// Dec 21 (i) – drawn replacements for emoji panels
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
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(130,li),yy+19,r[0],li,cc,28,11)+TXT(X(360,li),yy+19,r[1],li,"#37474f",36,11)});return h};
const SUN=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="12" fill="${c||"#ffca28"}" stroke="#f57f17"/>`;
const DEER=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="22" ry="11" fill="#bc8f6a" stroke="#6d4c41"/><circle cx="${x+22}" cy="${y-12}" r="7" fill="#bc8f6a" stroke="#6d4c41"/><path d="M${x+20} ${y-19} l-4 -8 M${x+25} ${y-19} l4 -8" stroke="#6d4c41" stroke-width="2"/><line x1="${x-12}" y1="${y+9}" x2="${x-12}" y2="${y+22}" stroke="#6d4c41" stroke-width="3"/><line x1="${x+12}" y1="${y+9}" x2="${x+12}" y2="${y+22}" stroke="#6d4c41" stroke-width="3"/>`;
// 12:6
function s126(li){let h=TTL(R("One letter in the morning, one later","כתב אות אחת שחרית","איין אות אין דער פרי, איינס שפעטער"),li);
 h+=SUN(X(70,li),86,"#ffe082")+TXT(X(70,li),116,R("morning","שחרית","פרי"),li,GD,10,11)+SUN(X(450,li),86,"#ffb74d")+TXT(X(450,li),116,R("afternoon","בין הערבים","נאכמיטאג"),li,GD,12,11);
 h+=TXT(260,82,R("he remembered in between","ונזכר בינתיים","ער האט זיך דערמאנט אינצווישן"),li,RD,30,11)+TXT(260,104,R("– two lapses –","שתי העלמות","– צוויי מאל פארגעסן –"),li,"#607d8b",30,11);
 h+=PAIR(128,R("Rabban Gamliel","רבן גמליאל","רבן גמליאל"),R("chayav","מחייב","חייב"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("exempt","פוטרין","פטור"),G,li);
 return SV(h,190)}
// 13:1
function s131(li){let h=TTL(R("Weaving – how many threads?","האורג שלשה חוטין","וועבן – וויפיל פעדעם?"),li);
 for(let i=0;i<9;i++)h+=`<line x1="${170+i*22}" y1="56" x2="${170+i*22}" y2="110" stroke="#90a4ae" stroke-width="2"/>`;
 [0,1].forEach(j=>h+=`<path d="M160 ${74+j*14} ${[...Array(9)].map((_,i)=>`L${170+i*22} ${74+j*14+((i+j)%2?5:-5)}`).join(" ")} L360 ${74+j*14}" fill="none" stroke="${BL}" stroke-width="3"/>`);
 h+=PAIR(124,R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),R("three at the start; one when adding","שלשה בתחלה, ועל האריג אחד","דריי בתחלה; איינס צוגעלייגט"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("two – at the start or the end","בין בתחלה בין בסוף – שני חוטין","צוויי – אנהייב אדער סוף"),G,li);
 return SV(h,186)}
// 13:2
function s132(li){let h=TTL(R("Loops, stitches, tearing","העושה שני בתי נירין","שלינגען, שטעך, רייסן"),li);
 h+=TRIO(52,[[R("making loops","העושה בתי נירין","מאכן שלינגען"),R("two loops","שני בתי נירין","צוויי שלינגען"),BL],[R("sewing","התופר","נייען"),R("two stitches","שתי תפירות","צוויי שטעך"),BL],[R("tearing to sew","הקורע על מנת לתפור","רייסן כדי צו נייען"),R("enough for two stitches","שתי תפירות","פאר צוויי שטעך"),BL]],li);
 h+=TXT(260,128,R("loops on a loom, a sieve or a basket","בנירין, בקירוס, בנפה, בכברה ובסל","אויף א וועב־שטול, א זיפ, א קארב"),li,"#607d8b",60,11);
 return SV(h,140)}
// 13:3
function s133(li){let h=TTL(R("Only ruining is not a melacha","כל המקלקלין פטורין","נאר קאליע מאכן איז נישט קיין מלאכה"),li);
 h+=LIST(52,[[R("only ruining","מקלקל","נאר קאליע מאכן"),R("exempt","פטור","פטור"),G],[R("ruining in order to fix","מקלקל על מנת לתקן","קאליע מאכן כדי צו פאררעכטן"),R("chayav – shiur like fixing","חייב – שיעורו כמתקן","חייב – דער שיעור ווי פאררעכטן"),RD],[R("tearing as a mitzvah","הקורע בחמתו ועל מתו","רייסן פאר א מצוה"),R("chayav – it counts as fixing","חייב – מתקן הוא","חייב – ס׳איז ווי פאררעכטן"),RD]],li,BL);
 h+=ROW(146,R("Bartenura: tearing in anger is chayav – it calms him","הקורע בחמתו חייב – מתקן הוא אצל יצרו","ברטנורא: רייסן אין כעס איז חייב – עס באפרייגט אים"),li,GD);
 return SV(h,188)}
// 13:4
function s134(li){let h=TTL(R("Shiur – measured by finger-spans","מלא הסיט כפול","שיעור – געמאסטן מיט פינגער"),li);
 const HANDX=X(80,li);h+=`<path d="M${HANDX-16} 110 v-40 q0 -6 6 -6 q6 0 6 6 v30 M${HANDX-4} 100 v-44 q0 -6 6 -6 q6 0 6 6 v44" fill="#ffe0b2" stroke="#8d6e63" stroke-width="2"/><path d="M${HANDX-10} 60 Q${HANDX} 40 ${HANDX+8} 52" fill="none" stroke="${RD}" stroke-width="2" stroke-dasharray="3 2"/>`+TXT(HANDX,132,R("one “sit”","סיט","איין ״סיט״"),li,RD,12,11);
 const a=X(150,li,352);h+=BOX(a,56,352,40,BL,.05,8)+TXT(a+176,74,R("whitening, combing, dyeing, spinning","המלבן, המנפץ, הצובע, הטווה","מלבן, מנפץ, צובע, טווה"),li,BL,46,11)+TXT(a+176,90,R("a double sit","מלא הסיט כפול","א טאפלטער סיט"),li,"#37474f",46,11);
 h+=BOX(a,104,352,40,BL,.05,8)+TXT(a+176,122,R("weaving two threads","האורג שני חוטין","וועבן צוויי פעדעם"),li,BL,46,11)+TXT(a+176,138,R("one sit","מלא הסיט","איין סיט"),li,"#37474f",46,11);
 h+=TXT(260,170,R("sit = the gap between index and middle finger","סיט – בין אצבע לאמה","סיט – דער אפשטאנד צווישן די צוויי פינגער"),li,"#607d8b",66,11);
 return SV(h,182)}
// 13:5
function s135(li){let h=TTL(R("When is it “trapped”?","הצד צפור למגדל","ווען איז עס ״געכאפט״?"),li);
 h+=DEER(X(60,li),96);h+=`<rect x="${X(120,li)-14}" y="74" width="28" height="40" fill="none" stroke="#6d4c41" stroke-width="2"/>`;
 const a=X(150,li,352);h+=BOX(a,56,352,56,BL,.05,10)+TXT(a+176,78,R("Put where it no longer needs catching","למקום שאינו מחוסר צידה","וואו מ׳דארף עס שוין נישט כאפן"),li,BL,46,11)+TXT(a+176,98,R("→ chayav; still needs catching → exempt","חייב; מחוסר צידה – פטור","← חייב; דארף נאך כאפן ← פטור"),li,"#37474f",46,11);
 h+=LIST(124,[[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("bird – cage; deer – house","צפור למגדל, צבי לבית","פויגל – שטייג; הירש – הויז"),GR],[R("Chachamim","חכמים","חכמים"),R("a deer – a yard too","צבי לגינה ולחצר","א הירש – אויך א הויף"),GR],[R("Rabban Shimon ben Gamliel ✓","רבן שמעון בן גמליאל ✓","רבן שמעון בן גמליאל ✓"),R("only a small enclosure","לא כל הביברין שוין","נאר א קליינער פלויט"),G]],li,GR);
 return SV(h,218)}
// 13:6
function s136(li){let h=TTL(R("A deer walked in – who locked the door?","צבי שנכנס לבית","א הירש איז אריין – ווער האט פארמאכט?"),li);
 h+=DEER(X(80,li),94)+`<rect x="${X(130,li)-4}" y="64" width="8" height="54" fill="#6d4c41"/>`;
 const a=X(170,li,332);h+=BOX(a,56,332,30,RD,.05,8)+TXT(a+166,76,R("one person locked it → chayav","נעל אחד בפניו – חייב","איינער פארמאכט ← חייב"),li,RD,44,11);
 h+=BOX(a,92,332,30,G,.05,8)+TXT(a+166,112,R("two – though one could have → both exempt","נעלו שנים – פטורין","צוויי – כאטש איינער האט געקענט ← פטור"),li,G,44,11);
 h+=TXT(260,148,R("One couldn't alone – two locked together:","לא יכול אחד לנעול – ונעלו שנים:","איינער אליין האט נישט געקענט – צוויי צוזאמען:"),li,BL,62);
 h+=PAIR(158,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("both chayav","חייבין","ביידע חייב"),G,R("Rabbi Shimon","רבי שמעון","רבי שמעון"),R("exempt","פוטר","פטור"),GR,li);
 return SV(h,220)}
// 13:7
function s137(li){let h=TTL(R("Two sat in the doorway","ישב האחד על הפתח","צוויי זענען געזעסן אין טיר"),li);
 h+=LIST(52,[[R("1st didn't fill it; 2nd did","לא מילאהו, וישב השני ומילאהו","ערשטער נישט; צווייטער יא"),R("the second is chayav","השני חייב","דער צווייטער חייב"),RD],[R("1st filled it; 2nd sat beside","ישב הראשון ומילאהו, ובא השני","ערשטער יא; צווייטער דערנעבן"),R("1st chayav; 2nd exempt","הראשון חייב והשני פטור","ערשטער חייב; צווייטער פטור"),RD]],li,BL);
 h+=ROW(120,R("Like locking your house to guard it – the deer was already guarded","דומה לנועל את ביתו לשמרו, ונמצא צבי שמור בתוכו","ווי מ׳פארמאכט די הויז – דער הירש איז שוין געהיט"),li,G);
 return SV(h,162)}
REPL({"12-6":[R("Two lapses","שתי העלמות","צוויי מאל פארגעסן"),s126],"13-1":[R("Weaving","האורג","וועבן"),s131],"13-2":[R("Loops and stitches","נירין ותפירות","שלינגען און שטעך"),s132],"13-3":[R("Ruining","מקלקל","קאליע מאכן"),s133],"13-4":[R("Finger-spans","הסיט","פינגער־מאס"),s134],"13-5":[R("Trapping","הצד","כאפן"),s135],"13-6":[R("Locking the door","נעל","פארמאכן די טיר"),s136],"13-7":[R("In the doorway","על הפתח","אין טיר"),s137]},"shabbos");
})();

// Dec 21 (j) – drawn replacements for emoji panels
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
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
const GRID=(y,W,rows,li)=>{let h="";rows.forEach((r,i)=>{let x=18;r.forEach((c,j)=>{const xx=li?520-x-W[j]:x;const isS=typeof c==="string";const col=isS?(c.indexOf("✓")>=0?G:c.indexOf("✗")>=0?RD:"#37474f"):(i==0?BL:j==0?GD:"#37474f");h+=`<rect x="${xx}" y="${y+i*30}" width="${W[j]}" height="30" fill="${i==0?"#e8eaf6":"#fff"}" stroke="#90a4ae"/>`+(isS?T(xx+W[j]/2,y+i*30+20,c,{fs:13,c:col,fw:800}):TXT(xx+W[j]/2,y+i*30+20,c,li,col,W[j]/6.8,11));x+=W[j]});});return h};
// 14:1
function s141(li){let h=TTL(R("Trapping and wounding creatures","שמונה שרצים","כאפן און וואונדן באשעפענישן"),li);
 h+=GRID(52,[180,152,152],[[R("","",""),R("trapping","צידה","כאפן"),R("wounding","חובל","וואונדן")],[R("the 8 sheratzim","שמונה שרצים","די 8 שרצים"),R("chayav","חייב","חייב"),R("chayav – they have skin","חייב – יש להן עור","חייב – זיי האבן הויט")],[R("other creeping things","שאר שקצים ורמשים","אנדערע שרצים"),R("only if needed","לצורך – חייב","נאר ווען נויטיג"),R("exempt","פטור","פטור")],[R("animal already his","בהמה ועוף ברשותו","א בהמה וואס איז שוין זיינס"),R("exempt – caught","פטור","פטור – שוין געכאפט"),R("chayav","חייב","חייב")]],li);
 return SV(h,180)}
// 14:2
function s142(li){let h=TTL(R("Making salt water on Shabbos","אין עושין הילמי","מאכן זאלץ־וואסער אום שבת"),li);
 h+=PAIR(52,R("Strong brine (himli)","הילמי","שטארקע זאלץ־לייק"),R("✗ – like tanning","✗ – כמעבד","✗ – ווי גארבן"),RD,R("Ordinary salt water","מי מלח","געווענליך זאלץ־וואסער"),R("to dip bread ✓","לטבל בה פיתו ✓","איינטונקען ברויט ✓"),G,li);
 h+=Q(124,R("A little salt water – is that himli too?","מעט מי מלח – הילמי?","א ביסל – אויך הילמי?"),li);
 h+=PAIR(134,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("a little is allowed","מעט – מותר","א ביסל איז ערלויבט"),G,R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("himli – a lot or a little","בין מרובין בין מועטין","הילמי – סיי אסאך סיי א ביסל"),GR,li);
 h+=ROW(196,R("The permitted way: oil into the water or the salt first","נותן שמן לתוך המים או לתוך המלח","דער היתר: אויל אין וואסער אדער אין זאלץ ערשט"),li,BL);
 return SV(h,238)}
// 14:3
function s143(li){let h=TTL(R("Medicine on Shabbos – food is fine","אין אוכלין אזוביון","רפואה אום שבת – עסן איז גוט"),li);
 h+=ROW(52,R("Chazal forbade medicine – lest he grind herbs","גזירה משום שחיקת סממנים","חז״ל האבן אסור געמאכט רפואה – ער זאל נישט מאלן"),li,RD);
 h+=LIST(92,[[R("Greek hyssop – only the sick eat it","אזוביון – אינו מאכל בריאים","גריכישער איזוב – נאר פאר חולים"),R("✗","✗","✗"),RD],[R("foods healthy people eat too","יועזר, אבוב רועה","עסן וואס געזונטע עסן אויך"),R("✓","✓","✓"),G],[R("any food or drink, even to heal","כל האוכלין… לרפואה","יעדע עסן, אפילו צו היילן"),R("✓","✓","✓"),G],[R("palm water for jaundice","מי דקלים לירקון","דקל־וואסער פאר געלזוכט"),R("✗","✗","✗"),RD]],li,BL);
 return SV(h,216)}
// 14:4
function s144(li){let h=TTL(R("Only the normal way – not obvious medicine","החושש בשיניו","נאר ווי געווענליך – נישט קלאר א רפואה"),li);
 h+=GRID(52,[120,182,182],[[R("","",""),R("✗ forbidden","✗ אסור","✗ אסור"),R("✓ allowed","✓ מותר","✓ מותר")],[R("toothache","החושש בשיניו","צאן־ווייטאג"),R("sip vinegar, spit it out","לא יגמע בהן את החומץ","זופן עסיג און אויסשפייען"),R("dip food in vinegar as usual","מטבל כדרכו","טונקען עסן אין עסיג")],[R("backache","החושש במתניו","רוקן־ווייטאג"),R("rub with wine or rose oil","יין, חומץ, שמן ורד","שמירן מיט וויין אדער רויזן־אויל"),R("rub with plain oil","סך שמן","שמירן מיט פשוט אויל")]],li);
 h+=Q(160,R("Princes may use rose oil – who is a prince?","בני מלכים סכין שמן ורד","קיניגס קינדער מעגן – ווער איז א בן מלך?"),li);
 h+=PAIR(170,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("only real princes","בני מלכים","נאר אמת׳ע קיניגס קינדער"),G,R("Rabbi Shimon","רבי שמעון","רבי שמעון"),R("all Yisrael are princes","כל ישראל בני מלכים הם","אלע אידן זענען בני מלכים"),GR,li);
 return SV(h,232)}
// 15:1
function s151(li){let h=TTL(R("A permanent knot","קשר של קיימא","א שטענדיגער קנופ"),li);
 const KN=(x,y)=>`<path d="M${x-30} ${y} q15 -20 30 0 t30 0" fill="none" stroke="#6d4c41" stroke-width="4"/><circle cx="${x}" cy="${y}" r="7" fill="#8d6e63"/>`;
 h+=KN(X(80,li),90);const a=X(150,li,352);h+=BOX(a,56,352,56,RD,.05,10)+TXT(a+176,78,R("camel-drivers' and sailors' knots","קשר הגמלין וקשר הספנין","קנופן פון קעמל־טרייבער און שיפסלייט"),li,RD,46,11)+TXT(a+176,98,R("tying or untying → chayav","הקושר והמתיר – חייב","צובינדן אדער אויפבינדן ← חייב"),li,"#37474f",46,11);
 h+=Q(140,R("A knot he can untie with one hand?","קשר שהוא יכול להתירו באחת מידיו?","א קנופ וואס מ׳קען אויפבינדן מיט איין האנט?"),li);
 h+=PAIR(150,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("chayav – if it's permanent","חייב – אם של קיימא","חייב – אויב שטענדיג"),G,R("Rabbi Meir","רבי מאיר","רבי מאיר"),R("exempt","פטור","פטור"),GR,li);
 return SV(h,212)}
// 15:2
function s152(li){let h=TTL(R("Knots untied every day – permitted","יש קשרים שאין חייבין עליהן","קנופן וואס מ׳בינדט אויף יעדן טאג – ערלויבט"),li);
 h+=LIST(52,[[R("garment opening","חפת חלוק","די עפענונג פון א בגד"),R("✓","✓","✓"),G],[R("hairnet strings, a belt","חוטי סבכה ופסקיא","שנירלעך, א גארטל"),R("✓","✓","✓"),G],[R("shoe and sandal straps","רצועות מנעל וסנדל","שוך־רימענס"),R("✓","✓","✓"),G],[R("wine and oil skins","נודות יין ושמן","וויין און אויל לעדער־זעק"),R("✓","✓","✓"),G],[R("a rope in front of an animal","קושרין לפני בהמה","א שטריק פאר א בהמה"),R("✓ (halacha)","✓ וכן הלכה","✓ (הלכה)"),G]],li,G);
 h+=Q(222,R("A bucket over a well – with a rope?","קושרין דלי בחבל?","א עמער איבערן ברונעם – מיט א שטריק?"),li);
 h+=PAIR(232,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("not with a rope – he may leave it","לא בחבל","נישט מיט א שטריק"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("permitted","מתיר","מותר"),GR,li);
 return SV(h,294)}
// 15:3
function s153(li){let h=TTL(R("Folding clothes and making beds","מקפלין את הכלים","צוזאמלייגן קליידער און בעטן"),li);
 h+=PAIR(52,R("Friday night – for Shabbos","מלילי שבת לשבת","פרייטאג צו נאכטס – פאר שבת"),R("✓ – even four or five times","✓ – אפילו ארבעה וחמשה פעמים","✓ – אפילו 4־5 מאל"),G,R("Shabbos – for after Shabbos","משבת למוצאי שבת","שבת – פאר נאך שבת"),R("✗ – no preparing for weekday","✗ – אין מכינין","✗ – נישט צוגרייטן פאר וואך"),RD,li);
 h+=Q(124,R("Yom Kippur next to Shabbos – prepare from one to the other?","יום הכפורים ושבת סמוכין","יום כיפור נעבן שבת – צוגרייטן פון איינס צום אנדערן?"),li);
 h+=PAIR(134,R("Rabbi Yishmael","רבי ישמעאל","רבי ישמעאל"),R("from Yom Kippur for Shabbos – yes","מיום הכפורים לשבת – מותר","פון יום כיפור פאר שבת – יא"),GR,R("Rabbi Akiva ✓","רבי עקיבא ✓","רבי עקיבא ✓"),R("not either way","לא מזה לזה ולא מזה לזה","קיין זייט נישט"),G,li);
 return SV(h,196)}
// 16:1
function s161(li){let h=TTL(R("A fire on Shabbos – saving holy writings","כל כתבי הקודש מצילין","א שריפה אום שבת – ראטעווען ספרים"),li);
 const BK=(x,y)=>`<rect x="${x-14}" y="${y-18}" width="28" height="36" rx="3" fill="#5d4037" stroke="#3e2723"/><rect x="${x-10}" y="${y-14}" width="20" height="4" fill="#ffd54f"/>`;
 h+=BK(X(50,li),88)+BK(X(84,li),88)+FIRE(X(70,li),124);
 const a=X(120,li,382);h+=BOX(a,56,382,64,BL,.05,10)+TXT(a+191,78,R("All holy writings – any language, read or not","כל כתבי הקודש – בין שקורין בהן בין שאין","אלע ספרים – יעדע שפראך"),li,BL,50,11)+TXT(a+191,102,R("with the case and the tefillin bag – even with money in it","עם תיק הספר ותיק התפילין – אף שיש בתוכן מעות","מיטן טאש – אפילו מיט געלט אינעווייניג"),li,"#37474f",50,11);
 h+=Q(146,R("Where may they be carried to?","להיכן מצילין?","וואוהין מעג מען זיי טראגן?"),li);
 h+=PAIR(156,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("a mavoi with 3 walls and a lechi","למבוי שאינו מפולש","א מבוי מיט 3 ווענט און א לחי"),G,R("Ben Beseira","בן בתירא","בן בתירא"),R("even without a lechi","אף למפולש","אפילו אן א לחי"),GR,li);
 return SV(h,218)}
REPL({"14-1":[R("Trapping and wounding","צידה וחבלה","כאפן און וואונדן"),s141],"14-2":[R("Salt water","מי מלח","זאלץ־וואסער"),s142],"14-3":[R("Medicine","רפואה","רפואה"),s143],"14-4":[R("The normal way","כדרכו","ווי געווענליך"),s144],"15-1":[R("A permanent knot","קשר של קיימא","א שטענדיגער קנופ"),s151],"15-2":[R("Daily knots","קשרים","קנופן"),s152],"15-3":[R("Folding and beds","מקפלין","צוזאמלייגן"),s153],"16-1":[R("Saving sefarim","מצילין","ראטעווען ספרים"),s161]},"shabbos");
})();

// Dec 21 (k) – drawn replacements for emoji panels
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
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(130,li),yy+19,r[0],li,cc,28,11)+TXT(X(360,li),yy+19,r[1],li,"#37474f",36,11)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
const GRID=(y,W,rows,li)=>{let h="";rows.forEach((r,i)=>{let x=18;r.forEach((c,j)=>{const xx=li?520-x-W[j]:x;const isS=typeof c==="string";const col=isS?(c.indexOf("✓")>=0?G:c.indexOf("✗")>=0?RD:"#37474f"):(i==0?BL:j==0?GD:"#37474f");h+=`<rect x="${xx}" y="${y+i*30}" width="${W[j]}" height="30" fill="${i==0?"#e8eaf6":"#fff"}" stroke="#90a4ae"/>`+(isS?T(xx+W[j]/2,y+i*30+20,c,{fs:13,c:col,fw:800}):TXT(xx+W[j]/2,y+i*30+20,c,li,col,W[j]/6.8,11));x+=W[j]});});return h};
// 16:2
function s162(li){let h=TTL(R("A fire – how much food may he save?","מצילין מזון שלש סעודות","א שריפה – וויפל עסן מעג מען ראטעווען?"),li);
 h+=ROW(52,R("Only what's needed for the rest of Shabbos – so he won't put out the fire","שמא יבוא לכבות","נאר וואס מ׳דארף פאר די רעשט פון שבת – ער זאל נישט לעשן"),li,RD);
 h+=TRIO(92,[[R("fire on Friday night","נפלה דליקה בלילי שבת","שריפה פרייטאג צו נאכטס"),R("3 meals","שלש סעודות","3 סעודות"),BL],[R("in the morning","בשחרית","אינדערפרי"),R("2 meals","שתי סעודות","2 סעודות"),BL],[R("in the afternoon","במנחה","נאכמיטאג"),R("1 meal","סעודה אחת","1 סעודה"),BL]],li);
 h+=PAIR(156,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("by what is left of Shabbos","לפי השעה","לויט וויפל ס׳בלייבט"),G,R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("always three meals","לעולם מצילין שלש","שטענדיג דריי סעודות"),GR,li);
 return SV(h,218)}
// 16:3
function s163(li){let h=TTL(R("Saving in one trip · others save for themselves","מציל סל מלא ככרות","ראטעווען אין איין מאל · אנדערע פאר זיך"),li);
 h+=LIST(52,[[R("one full basket of loaves","סל מלא ככרות","א פולער קארב ברויט"),R("even 100 meals ✓","אפילו מאה סעודות ✓","אפילו 100 סעודות ✓"),G],[R("a round of figs, a barrel of wine","עיגול של דבילה, חבית של יין","א קיילעך פייגן, א פאס וויין"),R("✓","✓","✓"),G],[R("“Come and save for yourselves”","בואו והצילו לכם","״קומט, ראטעוועט פאר זיך״"),R("each saves three meals","כל אחד שלש סעודות","יעדער 3 סעודות"),BL]],li,G);
 h+=Q(156,R("Where may it be carried?","להיכן מצילין?","וואוהין טראגט מען?"),li);
 h+=PAIR(166,R("Tanna Kamma","תנא קמא","תנא קמא"),R("to a courtyard with an eruv","לחצר המעורבת","צו א חצר מיט אן עירוב"),GR,R("Ben Beseira","בן בתירא","בן בתירא"),R("even without an eruv","אף לשאינה מעורבת","אפילו אן אן עירוב"),GR,li);
 return SV(h,228)}
// 16:4
function s164(li){let h=TTL(R("Wearing his clothes out of the fire","לובש כל מה שיכול ללבוש","אנטאן זיינע קליידער פון דער שריפה"),li);
 h+=ROW(52,R("He may take out vessels there, and wear and wrap himself in what he can","מוציא כלי תשמישו, לובש ועוטף","ער מעג ארויסנעמען כלים, אנטאן און ארומוויקלען"),li,BL);
 h+=PAIR(92,R("Tanna Kamma","תנא קמא","תנא קמא"),R("as many as he can wear","כל מה שיכול ללבוש","וויפיל ער קען אנטאן"),GR,R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("up to eighteen garments","שמונה עשר כלים","ביז 18 קליידער"),GR,li);
 h+=ROW(154,R("He may go back, put on more, and say to others “come save with me”","וחוזר ולובש ומוציא, ואומר לאחרים בואו והצילו עמי","ער מעג צוריקגיין, אנטאן נאך, און זאגן ״קומט ראטעווען מיט מיר״"),li,G);
 return SV(h,196)}
// 16:5
function s165(li){let h=TTL(R("Stopping a fire from spreading – not putting it out","עושין מחיצה","אפשטעלן א שריפה – נישט לעשן"),li);
 const cx=X(70,li);h+=`<rect x="${cx-26}" y="70" width="52" height="40" fill="#a1887f" stroke="#5d4037"/>`+FIRE(cx-6,68)+`<path d="M${cx-30} 70 q30 -10 60 0" fill="#d7ccc8" stroke="#8d6e63" stroke-width="2"/>`;
 const a=X(130,li,372);h+=BOX(a,56,372,30,G,.05,8)+TXT(a+186,76,R("a goatskin over a burning chest – it only singes ✓","פורסין עור של גדי על גבי שידה ✓","א ציגן־הויט איבער א ברענענדיגן קאסטן ✓"),li,G,48,11);
 h+=BOX(a,92,372,30,G,.05,8)+TXT(a+186,112,R("a barrier of vessels, full or empty ✓","עושין מחיצה בכל הכלים ✓","א מחיצה פון כלים, פול אדער ליידיג ✓"),li,G,48,11);
 h+=Q(146,R("New clay jugs full of water in the barrier?","כלי חרס חדשים מלאים מים?","נייע ליים־קריגלעך פול מיט וואסער?"),li);
 h+=PAIR(156,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("permitted","מותר","מותר"),G,R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("forbidden – they burst","אוסר – מפני שמתבקעין","אסור – זיי פלאצן"),GR,li);
 return SV(h,218)}
// 16:6
function s166(li){let h=TTL(R("Someone comes to put out the fire","נכרי שבא לכבות","איינער קומט לעשן די שריפה"),li);
 h+=PAIR(52,R("A non-Jew","נכרי","א גוי"),R("we say neither “do” nor “don't”","אין אומרים לו כבה ואל תכבה","מ׳זאגט נישט ״יא״ און נישט ״ניין״"),GD,R("A Jewish child","קטן","א אידיש קינד"),R("we don't let him","אין שומעין לו","מ׳לאזט אים נישט"),RD,li);
 h+=TXT(X(136,li),126,R("his resting is not on us","שאין שביתתו עלינו","זיין שביתה איז נישט אויף אונז"),li,"#607d8b",30,11)+TXT(X(384,li),126,R("his resting is on us","ששביתתו עלינו","זיין שביתה איז אויף אונז"),li,"#607d8b",30,11);
 return SV(h,138)}
// 16:7
function s167(li){let h=TTL(R("Covering with a bowl","כופין קערה","צודעקן מיט א שיסל"),li);
 h+=TRIO(52,[[R("over a lamp","על גבי הנר","איבער א לאמפ"),R("so the beam won't catch","שלא תאחוז בקורה","דער באלקן – נישט ברענען"),G],[R("over droppings","על צואה של קטן","איבער שמוץ"),R("so a child won't get dirty","בשביל קטן","א קינד – נישט שמוציג"),G],[R("over a scorpion","על עקרב","איבער א סקארפיאן"),R("so it won't sting","שלא תשוך","עס זאל נישט שטעכן"),G]],li);
 h+=ROW(116,R("Rabban Yochanan ben Zakai: “I fear he is liable for a chatas” (trapping)","חוששני לו מחטאת","רבן יוחנן בן זכאי: ״איך האב מורא ער איז חייב חטאת״"),li,GR);
 h+=ROW(152,R("Bartenura: deadly creatures may be killed right away","ברטנורא: הממיתין ודאי – מותר להרגן מיד","ברטנורא: געפערליכע באשעפענישן מעג מען תיכף הרגענען"),li,BL);
 return SV(h,194)}
// 16:8
function s168(li){let h=TTL(R("A non-Jew did a melacha – may a Jew benefit?","נכרי שהדליק את הנר","א גוי האט געטון א מלאכה – מעג א איד הנאה האבן?"),li);
 h+=GRID(52,[172,156,156],[[R("","",""),R("for himself","בשביל עצמו","פאר זיך"),R("for a Jew","בשביל ישראל","פאר א איד")],[R("lit a lamp","הדליק את הנר","אנגעצונדן א לאמפ"),"✓","✗"],[R("drew water for his animal","מילא מים להשקות","געשעפט וואסער"),"✓","✗"],[R("made a ramp","עשה כבש","געמאכט א טרעפ"),"✓","✗"]],li);
 h+=ROW(178,R("Rabban Gamliel and the elders went down a ramp a non-Jew made for himself","מעשה ברבן גמליאל וזקנים שהיו באין בספינה","רבן גמליאל מיט די זקנים זענען אראפ אויף א גוי׳ס טרעפ"),li,BL);
 return SV(h,220)}
REPL({"16-2":[R("Food from a fire","מזון","עסן פון א שריפה"),s162],"16-3":[R("One trip","מציל","איין מאל"),s163],"16-4":[R("Wearing out","לובש","אנטאן"),s164],"16-5":[R("A barrier","מחיצה","א מחיצה"),s165],"16-6":[R("Who puts it out","נכרי וקטן","ווער לעשט"),s166],"16-7":[R("A bowl","קערה","א שיסל"),s167],"16-8":[R("A non-Jew's melacha","נכרי","א גוי׳ס מלאכה"),s168]},"shabbos");
})();

// Dec 21 (l) – drawn replacements for emoji panels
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
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
// 17:1
function s171(li){let h=TTL(R("Vessels and their doors","כל הכלים ניטלין","כלים מיט זייערע טירן"),li);
 h+=ROW(52,R("All vessels may be moved – with their doors, even if they came off on Shabbos","כל הכלים ניטלין בשבת ודלתותיהן עמהן – אף על פי שנתפרקו בשבת","אלע כלים מעג מען רירן – מיט די טירן, אפילו אראפגעפאלן אום שבת"),li,G);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,94,236,84,G,.05,10)+`<rect x="${a+30}" y="108" width="50" height="40" fill="#d7a86e" stroke="#6d4c41"/><rect x="${a+84}" y="110" width="8" height="36" fill="#a1887f" transform="rotate(14 ${a+88} 128)"/>`+TXT(a+165,124,R("door of a chest","דלתות שידה","טיר פון א קאסטן"),li,"#37474f",18,11)+TXT(a+165,146,R("may move ✓","ניטלין ✓","מ׳מעג ✓"),li,G,18,11);
 h+=BOX(b,94,236,84,RD,.05,10)+`<path d="M${b+30} 150 v-30 l26 -16 l26 16 v30Z" fill="#bbdefb" stroke="#1565c0"/><rect x="${b+86}" y="112" width="10" height="38" fill="#a1887f" transform="rotate(14 ${b+90} 130)"/>`+TXT(b+165,124,R("door of a house","דלתות הבית","טיר פון א הויז"),li,"#37474f",18,11)+TXT(b+165,146,R("muktzeh ✗","אינן ניטלין ✗","מוקצה ✗"),li,RD,18,11);
 return SV(h,190)}
// 17:2
function s172(li){let h=TTL(R("A work tool used for a permitted need","נוטל אדם קורנס","א ארבעט־כלי פאר א היתר צוועק"),li);
 h+=LIST(52,[[R("hammer","קורנס","האמער"),R("to crack nuts","לפצע בו את האגוזים","צו קנאקן ניס")],[R("axe","קורדום","האק"),R("to cut a fig cake","לחתוך את הדבילה","צו שניידן א פייגן־קוכן")],[R("saw","מגירה","זעג"),R("to cut cheese","לגרור בה את הגבינה","צו שניידן קעז")],[R("shovel","מגריפה","שאפל"),R("to scoop dried figs","לגרוף בה את הגרוגרות","צו נעמען פייגן")],[R("winnowing fork","רחת ומזרה","א ווארפל"),R("to put food on for a child","ליתן עליה לקטן","אויפלייגן עסן פאר א קינד")],[R("hand needle","מחט של יד","א האנט־נאדל"),R("to remove a thorn","ליטול בו את הקוץ","ארויסנעמען א דארן")]],li,BL);
 return SV(h,236)}
// 17:3
function s173(li){let h=TTL(R("A reed for checking olives","קנה של זיתים","א ראר צו פרובירן איילבערטן"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,52,236,96,BL,.05,10)+`<line x1="${a+60}" y1="64" x2="${a+60}" y2="136" stroke="#a1887f" stroke-width="6"/><circle cx="${a+60}" cy="66" r="7" fill="#6d4c41"/>`+TXT(a+150,82,R("knot on top","יש קשר בראשו","א קנופ אויבן"),li,"#37474f",18,11)+TXT(a+150,104,R("a vessel – can become tamei","מקבל טומאה","א כלי – מקבל טומאה"),li,BL,18,11)+TXT(a+150,126,R("may move ✓","ניטל ✓","מ׳מעג ✓"),li,G,18,11);
 h+=BOX(b,52,236,96,GR,.05,10)+`<line x1="${b+60}" y1="64" x2="${b+60}" y2="136" stroke="#a1887f" stroke-width="6"/>`+TXT(b+150,82,R("no knot","אין קשר","קיין קנופ"),li,"#37474f",18,11)+TXT(b+150,104,R("not a vessel","אינו מקבל טומאה","נישט קיין כלי"),li,GR,18,11)+TXT(b+150,126,R("may move ✓","ניטל ✓","מ׳מעג ✓"),li,G,18,11);
 return SV(h,160)}
// 17:4
function s174(li){let h=TTL(R("Which vessels may be moved?","כל הכלים ניטלין","וועלכע כלים מעג מען רירן?"),li);
 h+=ROW(52,R("Rabbi Yosi: all – except a large saw and a plowshare","רבי יוסי: חוץ מן המסר הגדול ויתד של מחרישה","רבי יוסי: אלע – חוץ א גרויסע זעג און אן אקער־אייזן"),li,BL);
 h+=Q(104,R("May they be moved for no need at all?","שלא לצורך?","מעג מען רירן אן א צוועק?"),li);
 h+=PAIR(114,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("for a need or not","לצורך ושלא לצורך","מיט א צוועק אדער אן"),G,R("Rabbi Nechemia","רבי נחמיה","רבי נחמיה"),R("only for a need","אלא לצורך","נאר פאר א צוועק"),GR,li);
 return SV(h,176)}
// 17:5
function s175(li){let h=TTL(R("Broken pieces of a vessel","שברי כלים","צעבראכענע שטיקלעך פון א כלי"),li);
 h+=ROW(52,R("Pieces may be moved – if they are still good for something","השברים ניטלין – ובלבד שיהו עושין מעין מלאכה","שטיקלעך מעג מען רירן – אויב זיי טויגן נאך פאר עפעס"),li,BL);
 h+=PAIR(92,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("any use – glass to cover a flask","כל מלאכה – לכסות פי פך","יעדע נוצן – גלאז צודעקן א פלעשל"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("only like its old use","מעין מלאכתן","נאר ווי פריער"),GR,li);
 return SV(h,154)}
// 17:6
function s176(li){let h=TTL(R("Drawing water with a weighted gourd","אבן שבקירויה","שעפן וואסער מיט א קירבעס מיט א שטיין"),li);
 const GOURD=(x,y,st)=>`<ellipse cx="${x}" cy="${y}" rx="22" ry="26" fill="#c5e1a5" stroke="#558b2f" stroke-width="2"/>`+(st?`<circle cx="${x}" cy="${y+14}" r="7" fill="#90a4ae" stroke="#455a64"/>`:"");
 const a=X(18,li,156),b=X(182,li,156),c=X(346,li,156);
 h+=BOX(a,52,156,120,G,.05,10)+GOURD(a+78,94,1)+TXT(a+78,140,R("stone doesn't fall out","אין נופלת","דער שטיין פאלט נישט"),li,"#37474f",20,11)+TXT(a+78,160,R("part of it ✓","ממלאין בה ✓","א טייל דערפון ✓"),li,G,20,11);
 h+=BOX(b,52,156,120,RD,.05,10)+GOURD(b+70,94,0)+`<circle cx="${b+116}" cy="112" r="7" fill="#90a4ae" stroke="#455a64"/>`+TXT(b+78,140,R("stone falls out","נופלת","דער שטיין פאלט"),li,"#37474f",20,11)+TXT(b+78,160,R("just a stone ✗","אין ממלאין ✗","נאר א שטיין ✗"),li,RD,20,11);
 h+=BOX(c,52,156,120,G,.05,10)+`<path d="M${c+50} 110 h44 v-30 q-22 -14 -44 0Z" fill="#b0bec5" stroke="#546e7a"/><path d="M${c+94} 84 q20 -10 30 10" fill="none" stroke="#6d4c41" stroke-width="3"/>`+TXT(c+78,140,R("vine branch on a pitcher","זמורה קשורה בטפיח","א רעבע־צווייג אויף א קרוג"),li,"#37474f",20,11)+TXT(c+78,160,R("✓","✓","✓"),li,G,20,11);
 return SV(h,184)}
// 17:7
function s177(li){let h=TTL(R("Closing a window with a shutter","פקק החלון","פארמאכן א פענצטער מיט א לאדן"),li);
 const cx=X(80,li);h+=`<rect x="${cx-36}" y="60" width="72" height="56" fill="#e3f2fd" stroke="#8d6e63" stroke-width="4"/><rect x="${cx-30}" y="66" width="60" height="44" fill="#d7a86e" stroke="#6d4c41"/>`;
 const a=X(150,li,352);h+=BOX(a,60,352,50,BL,.05,10)+TXT(a+176,82,R("Is it like building?","האם הוא כבונה?","איז עס ווי בויען?"),li,BL,46,11)+TXT(a+176,100,R("adding to a temporary tent","מוסיף על אהל עראי","צולייגן צו א צייטווייליגן אהל"),li,"#37474f",46,11);
 h+=PAIR(128,R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),R("only if tied and hanging there","בזמן שהוא קשור ותלוי","נאר ווען צוגעבונדן און הענגט"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("either way","בין כך ובין כך","סיי אזוי סיי אזוי"),G,li);
 return SV(h,190)}
// 17:8
function s178(li){let h=TTL(R("Lids – and a vessel fixed to the ground","כיסוי הכלים","דעקלעך – און א כלי צוגעפעסטיגט צו דער ערד"),li);
 h+=PAIR(52,R("Lid of a vessel","כיסוי הכלים","דעקל פון א כלי"),R("✓ always","✓ – אף שאין להן בית אחיזה","✓ שטענדיג"),G,R("Lid of a pit in the ground","כיסוי קרקעות","דעקל פון א גרוב אין ערד"),R("✗ – only with a handle","✗ – צריך בית אחיזה","✗ – נאר מיט א הענטל"),RD,li);
 h+=Q(124,R("A vessel fixed to the ground – like the ground?","כלים המחוברים לקרקע?","א כלי צוגעפעסטיגט – ווי ערד?"),li);
 h+=PAIR(134,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("yes – needs a handle","כקרקע – צריך בית אחיזה","יא – מ׳דארף א הענטל"),G,R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("no – like a vessel","ככלים","ניין – ווי א כלי"),GR,li);
 return SV(h,196)}
REPL({"17-1":[R("Doors of vessels","דלתות","טירן"),s171],"17-2":[R("Work tools","כלי מלאכה","ארבעט־כלים"),s172],"17-3":[R("A reed","קנה","א ראר"),s173],"17-4":[R("Which vessels","כל הכלים","וועלכע כלים"),s174],"17-5":[R("Broken pieces","שברים","שטיקלעך"),s175],"17-6":[R("A weighted gourd","קירויה","א קירבעס"),s176],"17-7":[R("A shutter","פקק החלון","א לאדן"),s177],"17-8":[R("Lids","כיסויים","דעקלעך"),s178]},"shabbos");
})();

// Dec 21 (m) – drawn replacements for emoji panels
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
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(150,li),yy+19,r[0],li,cc,32,11)+TXT(X(390,li),yy+19,r[1],li,"#37474f",30,11)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
// 18:1
function s181(li){let h=TTL(R("Clearing space · which food may be moved","מפנין אפילו ארבע וחמש קופות","אויסראמען פלאץ · וועלכע עסן מעג מען רירן"),li);
 h+=ROW(52,R("For guests or for learning – even 4 or 5 baskets, but not a whole storeroom","מפני האורחים ומפני ביטול בית המדרש – אבל לא את האוצר","פאר געסט אדער פאר לערנען – אפילו 4־5 קערב, נישט א גאנצן שפייכלער"),li,BL);
 h+=LIST(92,[[R("tahor terumah, demai, maaser rishon (fixed)","תרומה טהורה, דמאי, מעשר ראשון שניטלה תרומתו","טהורה תרומה, דמאי, מעשר ראשון"),R("✓ can be eaten","✓ ראוי לאכילה","✓ מ׳קען עסן"),G],[R("redeemed maaser sheni; dry lupines","מעשר שני שנפדה, תורמוס היבש","אויסגעלייזטער מעשר שני; לופינען"),R("✓","✓","✓"),G],[R("tevel; unredeemed maaser sheni","טבל, מעשר שני שלא נפדה","טבל; נישט אויסגעלייזט מעשר שני"),R("✗ can't be eaten now","✗ אינו ראוי","✗ מ׳קען יעצט נישט עסן"),RD]],li,BL);
 return SV(h,186)}
// 18:2a
function s182a(li){let h=TTL(R("Bundles and animals","חבילי קש וחבילי עצים","בינטלעך און בהמות"),li);
 h+=PAIR(52,R("Bundles prepared as animal food","חבילין שהתקינן למאכל בהמה","בינטלעך גרייט פאר בהמות"),R("may move ✓","מטלטלין ✓","מ׳מעג רירן ✓"),G,R("Not prepared","לא התקינן","נישט גרייט"),R("muktzeh ✗","אין מטלטלין ✗","מוקצה ✗"),RD,li);
 h+=LIST(114,[[R("chicks","אפרוחים","הינדעלעך"),R("turn a basket over for them to climb ✓","כופין את הסל לפני האפרוחים ✓","איבערקערן א קארב פאר זיי ✓"),G],[R("a hen that ran away","תרנגולת שברחה","א הון וואס איז אנטלאפן"),R("push it until it goes back in ✓","דוחין אותה עד שתכנס ✓","שטופן ביז זי גייט אריין ✓"),G],[R("calves and foals","עגלים וסייחים","קעלבער און פערדלעך"),R("walk them in the street ✓","מדדין ברשות הרבים ✓","פירן זיי אין גאס ✓"),G]],li,G);
 return SV(h,208)}
// 18:2b
function s182b(li){let h=TTL(R("A mother walking her child","אשה מדדה את בנה","א מאמע פירט איר קינד"),li);
 const STEP=(x,y,ok)=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="12" fill="${ok?"#a5d6a7":"#ef9a9a"}" stroke="${ok?G:RD}"/>`;
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,52,236,110,G,.05,12)+STEP(a+70,96,1)+STEP(a+100,80,1)+STEP(a+130,96,1)+STEP(a+160,80,1)+TXT(a+118,128,R("lifts one foot, puts down the other","נוטל אחת ומניח אחת","הייבט איין פוס, שטעלט די אנדערע"),li,"#37474f",30,11)+TXT(a+118,148,R("allowed ✓","מותר ✓","ערלויבט ✓"),li,G,30,11);
 h+=BOX(b,52,236,110,RD,.05,12)+`<path d="M${b+60} 92 h110" stroke="${RD}" stroke-width="8" stroke-linecap="round" opacity=".5"/>`+TXT(b+118,128,R("drags his feet – she carries him","גורר – אסור","שלעפט די פיס – זי טראגט אים"),li,"#37474f",30,11)+TXT(b+118,148,R("forbidden ✗","אסור ✗","אסור ✗"),li,RD,30,11);
 h+=TXT(260,180,R("Rabbi Yehuda explains when it is allowed","אמר רבי יהודה – אימתי","רבי יהודה ערקלערט ווען ס׳איז ערלויבט"),li,"#607d8b",60,11);
 return SV(h,192)}
// 18:3
function s183(li){let h=TTL(R("Helping a birth on Shabbos","מילדין את האשה בשבת","העלפן ביי א געבורט אום שבת"),li);
 h+=PAIR(52,R("An animal, on Yom Tov","בהמה ביום טוב","א בהמה, יום טוב"),R("only help a little","אין מילדין – אבל מסעדין","נאר אביסל מסייע זיין"),GD,R("A woman giving birth, even Shabbos","אשה – אפילו בשבת","א יולדת – אפילו שבת"),R("everything needed – pikuach nefesh","עושין כל צרכיה – פיקוח נפש","אלעס וואס מ׳דארף – פיקוח נפש"),G,li);
 h+=PAIR(122,R("Tanna Kamma","תנא קמא","תנא קמא"),R("tie the cord only","קושרין הטבור","נאר צובינדן"),GR,R("Rabbi Yosi ✓","רבי יוסי ✓","רבי יוסי ✓"),R("also cut it","אף חותכין","אויך שניידן"),G,li);
 h+=ROW(184,R("All the needs of a bris milah are done on Shabbos","וכל צרכי מילה עושין בשבת","אלע צרכי מילה טוט מען אום שבת"),li,BL);
 return SV(h,226)}
// 19:1
function s191(li){let h=TTL(R("Preparing for a bris on Shabbos","מכשירי מילה","צוגרייטן פאר א ברית אום שבת"),li);
 h+=ROW(52,R("A bris on the 8th day is done even on Shabbos – and the preparations?","מילה בזמנה דוחה שבת – ומכשיריה?","א ברית אינעם 8טן טאג טוט מען אום שבת – און די הכנות?"),li,BL);
 h+=PAIR(92,R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),R("they override Shabbos too","מכשירי מילה דוחין את השבת","זיי זענען אויך דוחה שבת"),GR,R("Rabbi Akiva ✓","רבי עקיבא ✓","רבי עקיבא ✓"),R("not if they could be done before","כל שאפשר לעשותה מערב שבת – אינה דוחה","נישט וואס מ׳קען פריער טון"),G,li);
 return SV(h,154)}
// 19:2
function s192(li){let h=TTL(R("Not prepared before Shabbos – do it differently","אם לא שחק מערב שבת","נישט צוגעגרייט פאר שבת – טון אנדערש"),li);
 h+=LIST(52,[[R("cumin not crushed","כמון שלא שחק","קימל נישט צעריבן"),R("chew it with the teeth","לועס בשיניו","קייען מיט די ציין")],[R("wine and oil not mixed","יין ושמן שלא טרף","וויין און אויל נישט געמישט"),R("put each on by itself","נותן זה בעצמו וזה בעצמו","יעדעס באזונדער")],[R("no sleeve sewn","לא עשה חלוק","קיין העמדל נישט גענייט"),R("wrap a rag around","כורך עליו סמרטוט","ארומוויקלען א שמאטע")],[R("rag not ready","לא התקין","די שמאטע נישט גרייט"),R("bring it on a finger","כורך על אצבעו ומביא","ברענגען אויף א פינגער")]],li,BL);
 return SV(h,176)}
// 19:3
function s193(li){let h=TTL(R("Washing the baby · a doubtful case","מרחיצין את הקטן","וואשן דאס קינד · א ספק"),li);
 h+=LIST(52,[[R("before or after – sprinkling by hand","בין לפני המילה בין לאחריה – מזלפין ביד","פאר אדער נאך – שפריצן מיט די האנט"),R("✓","✓","✓"),G],[R("pouring from a vessel","אבל לא בכלי","גיסן פון א כלי"),R("✗","✗","✗"),RD],[R("third day, if Shabbos – full washing","ביום השלישי שחל להיות בשבת","דריטער טאג, שבת – אינגאנצן וואשן"),R("✓ (Rabbi Elazar ben Azarya)","✓ רבי אלעזר בן עזריה","✓ (רבי אלעזר בן עזריה)"),G]],li,BL);
 h+=Q(156,R("A doubtful baby – does his bris override Shabbos?","ספק ואנדרוגינוס – דוחין את השבת?","א ספק – איז זיין ברית דוחה שבת?"),li);
 h+=PAIR(166,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("no","אין מחללין עליו","ניין"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("for an androginos – yes","מתיר באנדרוגינוס","ביי אן אנדרוגינוס – יא"),GR,li);
 return SV(h,228)}
// 19:4
function s194(li){let h=TTL(R("Two babies – he mixed them up on Shabbos","שני תינוקות","צוויי קינדער – פארביטן אום שבת"),li);
 h+=ROW(52,R("The other baby's day was Sunday → chayav a chatas (too early)","אחד למול אחר השבת – חייב","דעם אנדערנס טאג איז זונטאג ← חייב חטאת"),li,RD);
 h+=Q(104,R("The other baby's day was Friday (late)?","אחד למול בערב שבת – ומל בשבת?","דעם אנדערנס טאג איז פרייטאג געווען?"),li);
 h+=PAIR(114,R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),R("chayav a chatas","מחייב חטאת","חייב חטאת"),GR,R("Rabbi Yehoshua ✓","רבי יהושע ✓","רבי יהושע ✓"),R("exempt – busy with a mitzvah","פוטר – טעה בדבר מצוה","פטור – פארנומען מיט א מצוה"),G,li);
 return SV(h,176)}
REPL({"18-1":[R("Clearing space","מפנין","אויסראמען"),s181],"18-3":[R("A birth","לידה","א געבורט"),s183],"19-1":[R("Preparations","מכשירין","הכנות"),s191],"19-2":[R("Done differently","בשינוי","אנדערש"),s192],"19-3":[R("Washing","רחיצה","וואשן"),s193],"19-4":[R("Two babies","שני תינוקות","צוויי קינדער"),s194]},"shabbos");
REPLT("18-2","Bundles and animals",R("Bundles and animals","חבילין ובעלי חיים","בינטלעך און בהמות"),s182a,"shabbos");
REPLT("18-2","Walking or dragging",R("Walking or dragging","מדדה או גורר","גיין אדער שלעפן"),s182b,"shabbos");
})();

// Dec 21 (n) – drawn replacements for emoji panels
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
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
// 20:2
function s202(li){let h=TTL(R("Clearing wine · honey-wine","נותנין מים על גבי השמרים","קלאר מאכן וויין · האניג־וויין"),li);
 h+=LIST(52,[[R("water on the dregs","מים על גבי השמרים","וואסער אויף די הייוון"),R("✓ – it's drinkable anyway","✓ – ראוי לשתיה","✓ – מ׳קען עס סיי ווי טרינקען"),G],[R("strain through a cloth","מסננין את היין בסודרין","דורכזייען מיט א טוך"),R("✓","✓","✓"),G],[R("an egg in a mustard strainer","ביצה במסננת של חרדל","אן איי אין א זענעפט־זיפ"),R("✓","✓","✓"),G]],li,G);
 h+=Q(156,R("Honey-wine – how much may be made?","אינומלין – כמה?","האניג־וויין – וויפל?"),li);
 h+=LIST(166,[[R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("as much as he wants","כפי מה שהן רוצים","וויפיל ער וויל"),G],[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("Shabbos a cup; Yom Tov a jug","בשבת בכוס, ביום טוב בלגין","שבת א כוס; יום טוב א קרוג"),GR],[R("Rabbi Tzadok","רבי צדוק","רבי צדוק"),R("depends on the guests","הכל לפי האורחין","לויט די געסט"),GR]],li,GR);
 return SV(h,262)}
// 20:3
function s203(li){let h=TTL(R("Preparing food – not the weekday way","אין שורין את החלתית","צוגרייטן עסן – נישט ווי וואכנטאג"),li);
 const W=[242,242];const rows=[[R("✗ the weekday way","✗ כדרכו בחול","✗ ווי וואכנטאג"),R("✓ a different way","✓ בשינוי","✓ אויף אן אנדער אופן")],[R("soak asafoetida in warm water","שורין חלתית בפושרין","איינווייקן חלתית אין לעבלעך וואסער"),R("put it into vinegar","נותנה לתוך החומץ","אריינלייגן אין עסיג")],[R("soak or rub vetch","שורין כרשינין ושפין","ווייקן אדער רייבן וויקע"),R("put it in a sieve or basket","נותן לתוך הכברה או לתוך הכלכלה","אריינלייגן אין א זיפ אדער קארב")],[R("sift straw","כוברין את התבן","זיפן שטרוי"),R("carry it in a sieve to the trough","נוטל בכברה ונותן לאבוס","טראגן אין א זיפ צום קאריטע")]];
 rows.forEach((r,i)=>{let x=18;r.forEach((c,j)=>{const xx=li?520-x-W[j]:x;h+=`<rect x="${xx}" y="${52+i*30}" width="${W[j]}" height="30" fill="${i==0?(j?"#e8f5e9":"#ffebee"):"#fff"}" stroke="#90a4ae"/>`+TXT(xx+W[j]/2,52+i*30+20,c,li,i==0?(j?G:RD):"#37474f",W[j]/6.8,11);x+=W[j]})});
 return SV(h,180)}
// 20:4
function s204(li){let h=TTL(R("Cleaning a trough on Shabbos","גורפין מלפני הפטם","אויסקערן א קאריטע אום שבת"),li);
 h+=PAIR(52,R("Rabbi Dosa","רבי דוסא","רבי דוסא"),R("may sweep the trough","גורפין ומסלקין לצדדין","מ׳מעג אויסקערן"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("forbidden – he may level the floor","אוסרין","אסור – ער קען גלייך מאכן"),G,li);
 h+=ROW(114,R("Taking food from one animal and giving it to another ✓","נוטלין מלפני בהמה זו ונותנין לפני בהמה זו ✓","נעמען עסן פון איין בהמה און געבן צו א צווייטער ✓"),li,G);
 return SV(h,156)}
// 20:5
function s205(li){let h=TTL(R("Straw on a bed · a clothes press","הקש שעל המטה · המכבש","שטרוי אויפן בעט · א קליידער־פרעס"),li);
 h+=PAIR(52,R("Plain straw (muktzeh)","קש שעל גבי המטה","פשוט שטרוי (מוקצה)"),R("move it only with his body","מנענעו בגופו","נאר מיטן גוף"),GD,R("Animal food / a pillow on it","מאכל בהמה / כר או סדין עליו","בהמה־עסן / א קישן דערויף"),R("by hand ✓","מנענעו בידו ✓","מיט די האנט ✓"),G,li);
 h+=PAIR(114,R("Householder's press","מכבש של בעלי בתים","א בעל הבית׳ס פרעס"),R("may open – not press","מתירין אבל לא כובשין","מ׳מעג עפענען – נישט דריקן"),GD,R("Launderers' press","של כובסין","פון די וועשער"),R("don't touch it ✗","לא יגע בו ✗","נישט אנרירן ✗"),RD,li);
 h+=Q(186,R("A launderer's press loosened before Shabbos – open it all?","היה רפוי מערב שבת?","א וועשער׳ס פרעס וואס איז שוין לויז?"),li);
 h+=PAIR(196,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("no","לא","ניין"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("yes – opens all and takes out","מתיר את כולו ושומטן","יא – עפנט אלעס און נעמט ארויס"),GR,li);
 return SV(h,258)}
// 21:1
function s211(li){let h=TTL(R("Muktzeh moved together with something permitted","נוטל אדם את בנו והאבן בידו","מוקצה געטראגן מיט עפעס וואס איז מותר"),li);
 h+=LIST(52,[[R("his child","את בנו","זיין קינד"),R("with a stone in the child's hand","והאבן בידו","מיט א שטיין אין זיין האנט")],[R("a basket of fruit","כלכלה","א קארב פירות"),R("with a stone inside it","והאבן בתוכה","מיט א שטיין אינעווייניג")],[R("tahor terumah or chullin","תרומה טהורה עם החולין","טהורה תרומה אדער חולין"),R("with tamei terumah","תרומה טמאה","מיט טמא׳נער תרומה")]],li,BL);
 h+=Q(156,R("Fixing a terumah mixture (one in a hundred)?","מעלין את המדומע אחד ומאה?","פאררעכטן א געמיש פון תרומה?"),li);
 h+=PAIR(166,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("no","לא","ניין"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("yes","מעלין","יא"),GR,li);
 return SV(h,228)}
// 21:3
function s213(li){let h=TTL(R("Clearing the table","מגביהין מעל השלחן","אפראמען דעם טיש"),li);
 h+=TXT(260,62,R("Bones and shells – by hand? (the Gemara switches the opinions)","עצמות וקליפין – בידו? (מוחלפת השיטה)","ביינער און שאלעכץ – מיט די האנט? (די גמרא דרייט איבער)"),li,BL,66,11);
 h+=PAIR(72,R("Beis Shammai","בית שמאי","בית שמאי"),R("no – lift the board and shake it","מגביה את הטבלה ומנערה","ניין – הייבט דאס ברעט און שאקלט"),GR,R("Beis Hillel ✓","בית הלל ✓","בית הלל ✓"),R("yes – they are animal food","מסלק בידו – מאכל בהמה","יא – ס׳איז בהמה־עסן"),G,li);
 h+=ROW(134,R("Crumbs and pea or lentil pods may be cleared – animal food ✓","מעבירין פירורין, ותרמילי אפונין ועדשים ✓","מ׳מעג אפראמען ברעקלעך און שאלעכץ ✓"),li,G);
 h+=TXT(260,184,R("A sponge for wiping?","ספוג – מקנחין בו?","א שוואם צו אפווישן?"),li,BL,60);
 h+=PAIR(194,R("Tanna Kamma","תנא קמא","תנא קמא"),R("only with a leather handle","אם יש לו עור בית אחיזה","נאר מיט א לעדערנעם הענטל"),GR,R("Chachamim","חכמים","חכמים"),R("a dry sponge – either way","בין כך ובין כך ניטל","א טרוקענער – סיי ווי"),GR,li);
 return SV(h,256)}
// 22:1
function s221(li){let h=TTL(R("A broken barrel · juice and honey","חבית שנשברה","א צעבראכענער פאס · זאפט און האניג"),li);
 h+=ROW(52,R("Save three meals' worth; others may save too – but no sponge (squeezing)","מצילין ממנה מזון שלש סעודות – ובלבד שלא יספוג","ראטעווען 3 סעודות – אבער נישט מיט א שוואם (קוועטשן)"),li,BL);
 h+=Q(104,R("Juice that came out of fruit by itself?","משקין שיצאו מאליהן?","זאפט וואס איז ארויס פון זיך אליין?"),li);
 h+=PAIR(114,R("Tanna Kamma","תנא קמא","תנא קמא"),R("forbidden","אסורין","אסור"),GR,R("Rabbi Yehuda ✓","רבי יהודה ✓","רבי יהודה ✓"),R("food fruit – allowed; juice fruit – not","לאוכלין – מותר; למשקין – אסור","פאר עסן – מותר; פאר זאפט – אסור"),G,li);
 h+=Q(186,R("Honey dripping from combs crushed before Shabbos?","חלות דבש שריסקן מערב שבת?","האניג וואס טריפט פון חלות דבש?"),li);
 h+=PAIR(196,R("Tanna Kamma","תנא קמא","תנא קמא"),R("forbidden","אסור","אסור"),GR,R("Rabbi Eliezer ✓","רבי אליעזר ✓","רבי אליעזר ✓"),R("permitted","מתיר","מותר"),G,li);
 return SV(h,258)}
REPL({"20-2":[R("Clearing wine","סינון היין","וויין קלאר מאכן"),s202],"20-3":[R("A different way","בשינוי","אויף אן אנדער אופן"),s203],"20-4":[R("A trough","אבוס","א קאריטע"),s204],"20-5":[R("Straw and a press","קש ומכבש","שטרוי און א פרעס"),s205],"21-1":[R("Together with","עם","צוזאמען מיט"),s211],"21-3":[R("Clearing the table","מסלקין","אפראמען"),s213],"22-1":[R("A broken barrel","חבית שנשברה","א צעבראכענער פאס"),s221]},"shabbos");
})();

// Dec 21 (o) – drawn replacements for emoji panels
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
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(140,li),yy+19,r[0],li,cc,30,11)+TXT(X(375,li),yy+19,r[1],li,"#37474f",32,11)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
// 22:2
function s222(li){let h=TTL(R("Food and hot water on Shabbos","כל שבא בחמין מערב שבת","עסן און הייס וואסער אום שבת"),li);
 h+=LIST(52,[[R("cooked in hot water before Shabbos","כל שבא בחמין מערב שבת","געקאכט פאר שבת"),R("may soak it in hot water ✓","שורין אותו בחמין בשבת ✓","מ׳מעג איינווייקן אין הייס ✓"),G],[R("not cooked before Shabbos","וכל שלא בא בחמין","נישט געקאכט פאר שבת"),R("only rinse it ✓","מדיחין אותו בחמין ✓","נאר אפשווענקען ✓"),GD],[R("old salted fish, Spanish tuna","חוץ מן המליח הישן וקולייס האיספנין","אלטע געזאלצענע פיש"),R("✗ – rinsing finishes them","✗ – זו היא גמר מלאכתן","✗ – דאס שווענקען ענדיגט"),RD]],li,BL);
 return SV(h,146)}
// 22:3
function s223(li){let h=TTL(R("Breaking a barrel · piercing a stopper","שובר אדם את החבית","צעברעכן א פאס · דורכשטעכן א פראפן"),li);
 h+=ROW(52,R("He may break a barrel to eat dried figs – not meaning to make a vessel","לאכול ממנה גרוגרות – ובלבד שלא יתכוין לעשות כלי","ער מעג צעברעכן א פאס צו עסן – נישט צו מאכן א כלי"),li,G);
 h+=Q(104,R("Piercing the barrel's stopper?","נוקבין מגופה של חבית?","דורכשטעכן דעם פראפן?"),li);
 h+=PAIR(114,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("no – it makes an opening","אין נוקבין","ניין – ס׳מאכט אן עפענונג"),GR,R("Rabbi Yosi ✓","רבי יוסי ✓","רבי יוסי ✓"),R("permitted – on top","מתיר – מלמעלה","מותר – פון אויבן"),G,li);
 h+=PAIR(176,R("Piercing on its side","לא יקבנה מצדה","דורכשטעכן פון דער זייט"),R("✗ – an opening is made there","✗ – פעמים עושין שם פתח","✗ – דארט מאכט מען אן עפענונג"),RD,R("Smearing wax over a hole","לא יתן עליה שעוה","שמירן וואקס"),R("✗ – smoothing","✗ – ממרח","✗ – גלייך שמירן"),RD,li);
 return SV(h,238)}
// 22:4
function s224(li){let h=TTL(R("Keeping food · cooling · warming","נותנין תבשיל לתוך הבור","האלטן עסן · קילן · ווארעמען"),li);
 h+=LIST(52,[[R("food into a pit","תבשיל לתוך הבור","עסן אין א גרוב"),R("to guard it ✓","בשביל שיהא שמור ✓","כדי עס זאל זיין געהיט ✓"),G],[R("good water into bad","מים יפים ברעים","גוט וואסער אין שלעכט"),R("to cool it ✓","בשביל שיצננו ✓","כדי עס זאל אפקילן ✓"),G],[R("cold water in the sun","צונן בחמה","קאלט וואסער אין דער זון"),R("to warm it ✓","בשביל שיחמו ✓","כדי עס זאל ווארעם ווערן ✓"),G]],li,G);
 h+=ROW(150,R("Clothes fell into water on the way – he may walk in them","מי שנשרו כליו במים – מהלך בהן ואינו חושש","קליידער אריינגעפאלן אין וואסער – ער מעג גיין אין זיי"),li,BL);
 h+=ROW(186,R("Bartenura: not to spread them out to dry – even in private","ברטנורא: אסור לשטחן – אפילו בחדרי חדרים","ברטנורא: נישט אויסשפרייטן צו טרוקענען – אפילו אינעווייניג"),li,RD);
 return SV(h,228)}
// 22:5
function s225(li){let h=TTL(R("Towels after bathing","הרוחץ במי מערה","האנטעכער נאכן באדן"),li);
 h+=PAIR(52,R("One person, ten towels","אחד בעשר אלונטיות","איינער, צען האנטעכער"),R("✗ – very wet, he may squeeze","✗ – שמא יסחוט","✗ – זייער נאס, ער וועט קוועטשן"),RD,R("Ten people, one towel","עשרה באלונטית אחת","צען מענטשן, איין האנטעך"),R("✓","✓","✓"),G,li);
 h+=ROW(114,R("Bartenura: one may bring home a towel he dried himself with ✓","ברטנורא: אין הלכה כמשנה זו – מביא אלונטית שנסתפג בה","ברטנורא: מ׳מעג אהיימברענגען דעם האנטעך ✓"),li,G);
 return SV(h,156)}
// 22:6
function s226(li){let h=TTL(R("Body care on Shabbos","סכין ומפשפשין","היטן דעם גוף אום שבת"),li);
 h+=PAIR(52,R("✓ Allowed","✓ מותר","✓ ערלויבט"),R("rubbing with oil · washing normally","סכין ומפשפשין · רוחצין כדרכן","שמירן מיט אויל · וואשן געווענליך"),G,R("✗ Not allowed","✗ אסור","✗ נישט ערלויבט"),R("hard exercise · scraping","מתעמלין · מתגררין","שווערע איבונג · שאבן"),RD,li);
 h+=ROW(114,R("A dislocated hand – don't shake it in cold water; wash normally","מי שנפרקה ידו – לא יטרפם בצונן, אבל רוחץ כדרכו","אן אויסגעדרייטע האנט – נישט שאקלען אין קאלט; וואשן געווענליך"),li,BL);
 h+=ROW(150,R("Bartenura: a broken bone may be set on Shabbos ✓","ברטנורא: הלכה – מחזירין את השבר בשבת ✓","ברטנורא: א צעבראכענעם ביין מעג מען איינשטעלן ✓"),li,G);
 return SV(h,192)}
// 23:1
function s231(li){let h=TTL(R("Borrowing on Shabbos","שואל אדם מחבירו","בארגן אום שבת"),li);
 h+=PAIR(52,R("“Give me to use” (she'ilah)","השאילני","״לייך מיר״ (שאלה)"),R("✓","✓","✓"),G,R("“Lend me” (a loan)","הלויני","״באָרג מיר״ (הלואה)"),R("✗ – sounds like writing it down","✗ – אתי למכתב","✗ – ס׳הערט זיך ווי שרייבן"),RD,li);
 h+=ROW(114,R("Doesn't trust him? He leaves his tallis as a pledge until after Shabbos","מניח טליתו אצלו ועושה עמו חשבון לאחר שבת","גלייבט אים נישט? ער לאזט זיין טלית ביז נאך שבת"),li,BL);
 h+=ROW(150,R("Erev Pesach on Shabbos: he takes his korban Pesach and pays after Yom Tov","ערב פסח בירושלים שחל להיות בשבת","ערב פסח אום שבת: ער נעמט דעם קרבן פסח, באצאלט נאך יום טוב"),li,BL);
 return SV(h,192)}
// 23:2
function s232(li){let h=TTL(R("Counting and drawing lots","מונה אדם את אורחיו","ציילן און גורל ווארפן"),li);
 h+=PAIR(52,R("Counting guests from memory","מונה אורחיו מפיו","ציילן געסט פון קאפ"),R("✓","✓","✓"),G,R("From a written list","מן הכתב","פון א געשריבענער רשימה"),R("✗ – weekday reading","✗ – שטרי הדיוטות","✗ – וואכנטאג־לייענען"),RD,li);
 h+=LIST(114,[[R("lots with family, equal portions","מטיל חלשים עם בניו","גורל מיט דער פאמיליע, גלייך"),R("✓","✓","✓"),G],[R("a big portion against a small one","מנה גדולה כנגד קטנה","א גרויסע מנה קעגן א קליינע"),R("✗ – like gambling","✗ – משום קוביא","✗ – ווי שפילן"),RD],[R("lots for korbanos on Yom Tov","מפיסין על הקדשים ביום טוב","גורל אויף קרבנות יום טוב"),R("✓","✓","✓"),G]],li,BL);
 return SV(h,208)}
REPL({"22-2":[R("Hot water","חמין","הייס וואסער"),s222],"22-3":[R("A barrel","חבית","א פאס"),s223],"22-4":[R("Cooling and warming","צונן וחם","קילן און ווארעמען"),s224],"22-5":[R("Towels","אלונטיות","האנטעכער"),s225],"22-6":[R("Body care","סיכה","דעם גוף"),s226],"23-1":[R("Borrowing","שאלה","בארגן"),s231],"23-2":[R("Counting and lots","מונה ומטיל","ציילן און גורל"),s232]},"shabbos");
})();

// Dec 21 (p) – drawn replacements for emoji panels; drop duplicate emoji figs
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
const DELT=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const t=map[x.c+"-"+x.m];if(!t)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;for(let i=s.length-1;i>=0;i--){const v=s[i];if(v&&v.fig&&v.fig.t&&(v.fig.t[0]===t||v.fig.t===t))s.splice(i,1)}})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,66,11);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,11)+TXT(a+118,y+38,s1,li,"#37474f",32,11)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,11)+TXT(b+118,y+38,s2,li,"#37474f",32,11)};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(140,li),yy+19,r[0],li,cc,30,11)+TXT(X(375,li),yy+19,r[1],li,"#37474f",32,11)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
// 23:3
function s233(li){let h=TTL(R("Waiting at the techum for after Shabbos","מחשיכין על התחום","ווארטן ביים תחום אויף נאך שבת"),li);
 h+=ROW(52,R("No hiring workers on Shabbos – not even through a friend","לא ישכור אדם פועלים בשבת","מ׳טאר נישט דינגען ארבעטער אום שבת"),li,RD);
 h+=LIST(92,[[R("to hire workers or bring fruit","להביא פועלים ופירות","דינגען ארבעטער, ברענגען פירות"),R("✗","✗","✗"),RD],[R("to guard a field","לשמור","צו היטן א פעלד"),R("✓ – and bring fruit back","✓ – ומביא פירות בידו","✓ – און ברענגט פירות צוריק"),G]],li,BL);
 h+=ROW(160,R("Abba Shaul ✓: whatever I may say on Shabbos, I may wait at the techum for","אבא שאול ✓: כל שאני זכאי באמירתו – רשאי אני להחשיך עליו","אבא שאול ✓: וואס מ׳מעג זאגן אום שבת – מעג מען ווארטן דערויף"),li,G);
 return SV(h,202)}
// 23:4
function s234(li){let h=TTL(R("Waiting at the techum for a mitzvah","לפקח על עסקי כלה ועל עסקי המת","ווארטן ביים תחום פאר א מצוה"),li);
 h+=ROW(52,R("One may wait to arrange a kallah's needs, or the needs of a meis","מחשיכין על התחום לפקח על עסקי כלה ועסקי המת","מ׳מעג ווארטן צו באזארגן א כלה, אדער צרכי המת"),li,G);
 h+=LIST(92,[[R("flutes brought on Shabbos","חלילין שהביאן נכרי בשבת","פייפן געבראכט אום שבת"),R("✗ – unless from nearby","✗ – אלא אם כן ממקום קרוב","✗ – חוץ פון נאענט"),RD],[R("made by a non-Jew for himself","עשה לעצמו","געמאכט פאר זיך אליין"),R("✓ a Jew may use it","✓ יקבר בו ישראל","✓ א איד מעג נוצן"),G],[R("made for the Jew","לישראל","געמאכט פאר דעם איד"),R("✗ never","✗ לא יקבר בו עולמית","✗ קיינמאל"),RD]],li,BL);
 return SV(h,186)}
// 23:5
function s235(li){let h=TTL(R("Honoring a meis on Shabbos","עושין כל צרכי המת","כבוד המת אום שבת"),li);
 h+=ROW(52,R("All his needs are done – but without moving a limb (muktzeh)","עושין כל צרכי המת – ובלבד שלא יזיזו בו אבר","מ׳טוט אלע זיינע צרכים – אבער נישט רירן קיין אבר"),li,BL);
 h+=LIST(92,[[R("anoint and rinse him","סכין ומדיחין אותו","שמירן און אפשווענקען"),R("✓ – honor of the meis","✓","✓ – כבוד המת"),G],[R("tie the jaw","קושרין את הלחי","צובינדן דעם קין"),R("✓ – only so it won't sink further","✓ – שלא יוסיף","✓ – נאר עס זאל נישט ווייטער זינקען"),G],[R("closing the eyes","מאמצין את העינים","צומאכן די אויגן"),R("✗ on Shabbos","✗ בשבת","✗ אום שבת"),RD]],li,BL);
 return SV(h,186)}
// 24:2
function s242(li){let h=TTL(R("Fodder on Shabbos","מתירין פקיעי עמיר","בהמה־עסן אום שבת"),li);
 h+=LIST(52,[[R("untie bundles of hay before the animal","מתירין פקיעי עמיר לפני הבהמה","אויפבינדן היי־בינטלעך"),R("✓","✓","✓"),G],[R("spread out fresh branches","ומפספסין את הכיפין","צעשפרייטן פרישע צווייגן"),R("✓","✓","✓"),G],[R("bundles with three ties","זירין","בינטלעך מיט דריי קנופן"),R("✗ – only untie","✗ – אבל מתירין","✗ – נאר אויפבינדן"),RD]],li,BL);
 h+=Q(156,R("Crushing grass or carobs for animals?","מרסקין שחת וחרובין?","צעדריקן גראז אדער באקסער?"),li);
 h+=PAIR(166,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("no – small or big animals","אין מרסקין","ניין – פאר קליינע אדער גרויסע"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("carobs for small animals – yes","מתיר בחרובין לבהמה דקה","באקסער פאר קליינע – יא"),GR,li);
 return SV(h,228)}
// 24:3
function s243(li){let h=TTL(R("Feeding animals and putting out water","אין אובסין את הגמל","פיטערן בהמות און אוועקשטעלן וואסער"),li);
 h+=PAIR(52,R("✗ Not allowed","✗ אסור","✗ נישט ערלויבט"),R("stuffing a camel · kneading bran","אובסין את הגמל · גובלין את המורסן","שטאפן א קעמל · קנעטן קלייען"),RD,R("✓ Allowed","✓ מותר","✓ ערלויבט"),R("food into the mouth · water on bran","מלעיטין · נותנין מים למורסן","עסן אין מויל · וואסער אויף קלייען"),G,li);
 h+=PAIR(114,R("Geese, chickens, house doves","אווזין ותרנגולין ויוני הרדסיות","גענז, הינער, הויז־טויבן"),R("✓ – they depend on him","✓ – מזונותן עליך","✓ – זיי ווארטן אויף אים"),G,R("Bees, doves in a dovecote","דבורים ויוני שובך","בינען, טויבן אין שלאג"),R("✗ – they feed themselves","✗ – אין מזונותן עליך","✗ – זיי שפייזן זיך אליין"),RD,li);
 return SV(h,176)}
// 24:4
function s244(li){let h=TTL(R("Cutting food for animals","מחתכין את הדלועין","שניידן עסן פאר בהמות"),li);
 h+=ROW(52,R("One may cut up gourds for animals, and a carcass for dogs","מחתכין את הדלועין לפני הבהמה, ואת הנבלה לפני הכלבים","מ׳מעג שניידן קירבעס פאר בהמות, און א נבלה פאר הינט"),li,G);
 h+=Q(104,R("An animal that died on Shabbos – for dogs?","בהמה שמתה בשבת – לכלבים?","א בהמה וואס איז געשטארבן אום שבת?"),li);
 h+=PAIR(114,R("Tanna Kamma","תנא קמא","תנא קמא"),R("yes","מחתכין","יא"),GR,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("no – not prepared (muktzeh)","אם לא היתה נבלה מערב שבת – אסורה","ניין – נישט גרייט (מוקצה)"),GR,li);
 return SV(h,176)}
// 24:5
function s245(li){let h=TTL(R("Vows, a skylight, measuring","מפירין נדרים בשבת","נדרים, א פענצטער אין דאך, מעסטן"),li);
 h+=LIST(52,[[R("annulling vows","מפירין נדרים","מפר זיין נדרים"),R("✓ – the day he hears","✓","✓ – אינעם טאג ער הערט"),G],[R("asking to release a vow","נשאלין לנדרים","פרעגן אויף א נדר"),R("✓ – if needed for Shabbos","✓ – לצורך השבת","✓ – אויב נויטיג פאר שבת"),G],[R("closing a skylight","פוקקין את המאור","פארמאכן א דאך־פענצטער"),R("✓","✓","✓"),G],[R("measuring cloth or a mikveh","מודדין את הסמרטוט ואת המקוה","מעסטן א שמאטע אדער א מקוה"),R("✓ – for a mitzvah or tumah","✓","✓ – פאר א מצוה אדער טומאה"),G]],li,G);
 h+=ROW(180,R("A story in the days of Rabbi Tzadok's father and Abba Shaul ben Botnis","מעשה בימי אביו של רבי צדוק ובימי אבא שאול בן בטנית","א מעשה אין די טעג פון רבי צדוק׳ס טאטן און אבא שאול בן בטנית"),li,BL);
 return SV(h,222)}
REPL({"23-3":[R("Waiting at the techum","מחשיכין","ווארטן ביים תחום"),s233],"23-4":[R("For a mitzvah","לדבר מצוה","פאר א מצוה"),s234],"23-5":[R("Honoring a meis","כבוד המת","כבוד המת"),s235],"24-2":[R("Fodder","מספוא","בהמה־עסן"),s242],"24-3":[R("Feeding","אובסין","פיטערן"),s243],"24-4":[R("Cutting food","מחתכין","שניידן"),s244],"24-5":[R("Vows and measuring","נדרים ומדידה","נדרים און מעסטן"),s245]},"shabbos");
DELT({"1-6":"Traps set on Friday","1-10":"Roasting into Shabbos","2-1":"Bad wicks and oils","3-1":"Leaving food on a stove","5-1":"Gear that guards","15-1":"Knots"},"shabbos");
})();
