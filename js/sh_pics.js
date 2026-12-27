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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const REPL=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const f={fig:{t:a[0],svg:a[1]}};const i=s.findIndex(v=>v&&v.fig);if(i>=0)s[i]=f;else s.push(f)})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const CHIPS=(y,arr,li,c)=>{let h="";const n=arr.length,w=(484-(n-1)*6)/n;arr.forEach((t,i)=>{const x=X(18+i*(w+6),li,w);h+=BOX(x,y,w,34,c,.06,8)+TXT(x+w/2,y+22,t,li,c,w/7.6,13)});return h};
const SUNSET=(x,y)=>`<path d="M${x-22} ${y} a22 22 0 0 1 44 0Z" fill="#ffb74d" stroke="#ef6c00"/><line x1="${x-34}" y1="${y}" x2="${x+34}" y2="${y}" stroke="#ef6c00" stroke-width="2"/>`;
const LAMP=(x,y)=>`<path d="M${x-18} ${y} q18 14 36 0 l-6 -8 h-24Z" fill="#bcaaa4" stroke="#6d4c41"/><path d="M${x+14} ${y-10} q4 -14 0 -20 q-6 8 0 20Z" fill="#ffb300"/>`;
// 1:2
function s12(li){let h=TTL(R("Close to Mincha – don't start something that drags on","סמוך למנחה לא יתחיל","נאענט צו מנחה – נישט אנהייבן א זאך וואס נעמט לאנג"),li);
 h+=SUNSET(X(50,li),84)+TXT(X(50,li),104,R("Mincha","מנחה","מנחה"),li,GD,8,11);
 const a=X(100,li,402);h+=BOX(a,52,402,48,RD,.05,8)+TXT(a+201,72,R("Don't start before davening:","לא יתחיל עד שיתפלל:","וואס הייבט מען נישט אן פארן דאווענען?"),li,RD,52,11)+TXT(a+201,90,R("he may miss the time to daven","שמא תעבור זמן תפלה","ער קען פארפאסן מנחה"),li,"#37474f",52,11);
 h+=CHIPS(112,[R("haircut","הספר","שערן זיך"),R("bathhouse","מרחץ","גיין אין באד"),R("tannery","בורסקי (מאכן לעדער)","בורסקי (מאכן לעדער)"),R("a meal","לאכול","א סעודה"),R("court case","לדין","א דין תורה")],li,GD);
 h+=ROW(158,R("Already started? No need to stop","ואם התחילו – אין מפסיקין","שוין אנגעהויבן? מ׳דארף נישט אויפהערן"),li,G);
 h+=PAIR(196,R("Learning Torah – stop for…","עוסקים בתורה – מפסיקין","ווער עס לערנט, שטעלט זיך אפ פאר…"),R("Shema (from the Torah) ✓","לקריאת שמע ✓","קריאת שמע (דאורייתא) ✓"),G,R("…but not for","ואין מפסיקין","…אבער נישט פאר"),R("Shemoneh Esrei","לתפלה","שמונה עשרה"),GR,li);
 return SV(h,258)}
// 1:3
function s13(li){let h=TTL(R("Fences so he won't forget","שמא ישכח – שמא יטה","גדרים, ער זאל נישט פארגעסן אז עס איז שבת"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,52,236,128,GD,.05,12)+SUNSET(a+40,90)+TXT(a+140,80,R("Erev Shabbos near dark","ערב שבת סמוך לחשכה","ערב שבת נאענט צו נאכט"),li,GD,24,11)+TXT(a+118,124,R("tailor – not out with his needle","לא יצא החייט במחטו","א שניידער גייט נישט ארויס מיט א נאדל"),li,"#37474f",32,13)+TXT(a+118,146,R("scribe – not with his quill","ולא הלבלר בקולמוסו","א סופר גייט נישט ארויס מיט א פעדער"),li,"#37474f",32,13)+TXT(a+118,168,R("he may forget and carry","שמא ישכח ויצא","ער קען פארגעסן און טראגן אום שבת"),li,RD,32,11);
 h+=BOX(b,52,236,128,BL,.05,12)+LAMP(b+40,96)+TXT(b+140,80,R("Shabbos night","בשבת","שבת ביינאכט"),li,BL,24,11)+TXT(b+118,124,R("not reading by a lamp","לא יקרא לאור הנר","מ׳ליינט נישט ביי א לאמפ"),li,"#37474f",32,13)+TXT(b+118,146,R("he may tilt it brighter","שמא יטה","ער קען איבערבייגן די לאמפ"),li,RD,32,11)+TXT(b+118,168,R("the teacher may look where they read","החזן רואה היכן התינוקות קורין","דער מלמד מעג קוקן וואו מ׳ליינט"),li,G,32,11);
 return SV(h,192)}
// 1:4
function s14(li){let h=TTL(R("The eighteen decrees","שמונה עשר דבר","די אכצן גזירות"),li);
 const cx=X(110,li);h+=`<path d="M${cx-70} 150 v-60 l70 -36 l70 36 v60Z" fill="#ffe0b2" stroke="#8d6e63" stroke-width="2"/><rect x="${cx-40}" y="88" width="80" height="26" fill="#fff8e1" stroke="#8d6e63"/>`+TXT(cx,106,R("upper room","עלייה","עליה (בוידעם)"),li,"#5d4037",10,11)+TXT(cx,170,R("Chananya ben Chizkiya ben Garon","חנניה בן חזקיה בן גרון","חנניה בן חזקיה בן גרון"),li,"#5d4037",30,11);
 const a=X(230,li,272);h+=BOX(a,56,272,50,BL,.05,8)+TXT(a+136,76,R("They voted that day:","נמנו – ורבו","מ׳האט זיך געציילט:"),li,BL,36,11)+TXT(a+136,96,R("Beis Shammai had the majority","רבו בית שמאי על בית הלל","בית שמאי זענען געווען דער רוב"),li,"#37474f",36,11);
 h+=BOX(a,116,272,62,RD,.05,10)+T(a+50,158,"18",{fs:34,c:RD,fw:900})+TXT(a+170,140,R("decrees made that day","דברים גזרו בו ביום","גזירות יענעם טאג"),li,RD,22,11)+TXT(a+170,162,R("e.g. no reading by a lamp","כגון לא יקרא לאור הנר","למשל: נישט ליינען ביי א לאמפ"),li,"#37474f",22,11);
 return SV(h,190)}
// 1:6
function s16(li){let h=TTL(R("Work that goes on by itself on Shabbos","מלאכה שנגמרת מאליה","אן ארבעט וואס טוט זיך ווייטער אליין אום שבת"),li);
 h+=CHIPS(52,[R("flax in the oven","אונין של פשתן בתנור","פלאקס אין אויוון"),R("wool in the dye-kettle","צמר ליורה","וואל אין א קעסל פארב"),R("traps for birds, fish","מצודות חיה עופות ודגים","נעצן צו כאפן חיות, פייגל, פיש")],li,GD);
 h+=TXT(260,110,R("Put in erev Shabbos – not finished while still day","מערב שבת – ולא נגמר מבעוד יום","אריינגעלייגט ערב שבת, און עס איז נישט פארטיג ביי טאג"),li,"#607d8b",66,11);
 h+=PAIR(124,R("Beis Shammai","בית שמאי","בית שמאי"),R("only if finished by day","אלא כדי שייעשו מבעוד יום","נאר אויב עס ווערט פארטיג ביי טאג"),GR,R("Beis Hillel ✓","בית הלל ✓","בית הלל ✓"),R("permitted – it works by itself","מתירין – נעשה מאליו","מותר – עס טוט זיך אליין"),G,li);
 return SV(h,186)}
// 1:8
function s18(li){let h=TTL(R("The goy tanner and launderer","עבדן וכובס נכרי","געבן פעלן און וועש צו א גוי"),li);
 h+=SUNSET(X(60,li),92)+TXT(X(60,li),114,R("erev Shabbos","ערב שבת","ערב שבת"),li,GD,10,11);
 const a=X(120,li,382);h+=BOX(a,52,382,56,BL,.05,8)+TXT(a+191,74,R("Giving hides to a tanner, clothes to a launderer","עורות לעבדן וכלים לכובס","פעלן צו מאכן לעדער, קליידער צו וואשן"),li,BL,50,11)+TXT(a+191,96,R("until when?","עד מתי?","ביז ווען מעג מען געבן?"),li,"#37474f",50,11);
 h+=PAIR(122,R("Beis Shammai","בית שמאי","בית שמאי"),R("only if done while still day","כדי שייעשו מבעוד יום","נאר אויב עס ווערט פארטיג ביי טאג"),GR,R("Beis Hillel ✓","בית הלל ✓","בית הלל ✓"),R("while the sun is still up","עם השמש","כל זמן די זון שיינט"),G,li);
 return SV(h,184)}
// 1:10
function s110(li){let h=TTL(R("Roasting and baking right before Shabbos","צלייה ואפייה סמוך לחשכה","בראטן און באקן נאענט צו שבת"),li);
 h+=ROW(52,R("Must be ready by day – so he won't stir the coals","צריך מבעוד יום – שמא יחתה","עס מוז זיין גרייט ביי טאג, ער זאל נישט מישן די קוילן"),li,RD);
 h+=PAIR(92,R("meat, onion, egg","בשר, בצל, ביצה","פלייש, ציבעלע, איי"),R("roasted enough to eat (a third)","שיצולו – כמאכל בן דרוסאי","געבראטן א דריטל, מ׳קען עס שוין עסן"),GD,R("bread, a cake on coals","פת בתנור, חררה על גחלים","ברויט, א קוכן אויף קוילן"),R("a crust has formed","שיקרמו פניה","עס האט שוין א קרום"),GD,li);
 h+=TXT(260,164,R("Which side must crust?","איזה צד יקרם?","וועלכע זייט מוז האבן א קרום?"),li,BL,60);
 h+=PAIR(174,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("the face, toward the oven's air","פניה – שכלפי אויר התנור","די אויבערשטע זייט"),G,R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),R("the bottom, on the oven wall, is enough","כדי שיקרם התחתון","גענוג די אונטערשטע זייט"),GR,li);
 return SV(h,236)}
// 1:11
function s111(li){let h=TTL(R("The Pesach and the fire at dark","משלשלין את הפסח","קרבן פסח און פייער, נאענט צו נאכט"),li);
 h+=PAIR(52,R("Korban Pesach – into the oven","משלשלין את הפסח בתנור","דער קרבן פסח"),R("at dark ✓ – the group is careful","עם חשכה – בני חבורה זריזין","נאענט צו נאכט – די חבורה איז זריז"),BL,R("Beis HaMoked – lighting","מדורת בית המוקד","בית המוקד אינעם מקדש"),R("at dark ✓ – kohanim are careful","מאחיזין את האור – כהנים זריזין","נאענט צו נאכט – כהנים זענען זריז"),BL,li);
 h+=ROW(114,R("Elsewhere: the fire must catch most of the wood by day","ובגבולין – כדי שיאחז האור ברובו","אנדערשוואו: דאס פייער מוז אנכאפן רוב האלץ ביי טאג"),li,GD);
 h+=ROW(150,R("Rabbi Yehuda ✓: with charcoal – any amount","רבי יהודה ✓: בפחמין – כל שהוא","רבי יהודה ✓: ביי קוילן איז גענוג א ביסל"),li,G);
 return SV(h,192)}
REPL({"1-2":[R("Close to Mincha","סמוך למנחה","נאענט צו מנחה"),s12],"1-3":[R("So he won't forget","שמא ישכח","כדי ער זאל נישט פארגעסן"),s13],"1-4":[R("Eighteen decrees","י״ח דבר","18 גזירות"),s14],"1-6":[R("Works by itself","נעשה מאליו","עס טוט זיך אליין"),s16],"1-8":[R("Tanner and launderer","עבדן וכובס","לעדער און וועש צו א גוי"),s18],"1-10":[R("Roasting and baking","צלייה ואפייה","בראטן און באקן"),s110],"1-11":[R("The Pesach","הפסח","קרבן פסח און פייער"),s111]},"shabbos");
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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const REPL=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const f={fig:{t:a[0],svg:a[1]}};const i=s.findIndex(v=>v&&v.fig);if(i>=0)s[i]=f;else s.push(f)})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const TRIO=(y,arr,li)=>{let h="";arr.forEach((r,i)=>{const x=X(18+i*164,li,156);h+=BOX(x,y,156,50,r[2],.05,8)+TXT(x+78,y+20,r[0],li,r[2],20,11)+TXT(x+78,y+38,r[1],li,"#37474f",21,11)});return h};
const LAMP=(x,y)=>`<path d="M${x-20} ${y} q20 16 40 0 l-7 -9 h-26Z" fill="#bcaaa4" stroke="#6d4c41"/><path d="M${x+16} ${y-11} q5 -16 0 -22 q-7 9 0 22Z" fill="#ffb300"/>`;
const POT=(x,y)=>`<path d="M${x-22} ${y-14} h44 v18 q0 10 -10 10 h-24 q-10 0 -10 -10Z" fill="#78909c" stroke="#37474f"/><rect x="${x-26}" y="${y-18}" width="52" height="5" fill="#455a64"/>`;
const STOVE=(x,y,c)=>`<rect x="${x-34}" y="${y}" width="68" height="30" fill="#8d6e63" stroke="#4e342e"/>`+(c?`<circle cx="${x-12}" cy="${y+16}" r="5" fill="#ff7043"/><circle cx="${x+10}" cy="${y+18}" r="5" fill="#ff7043"/>`:"");
// 2:1
function s21(li){let h=TTL(R("Wicks and oils for the Shabbos light","במה מדליקין","קנויטן און אוילן פאר די שבת ליכט"),li);
 h+=LAMP(X(54,li),96);const a=X(100,li,402);h+=BOX(a,52,402,52,GD,.05,8)+TXT(a+201,72,R("It must burn well by itself","צריך שתהא דולקת יפה","עס מוז גוט ברענען פון זיך אליין"),li,GD,52,11)+TXT(a+201,92,R("otherwise he may tilt or fix it","שמא יטה","אנדערש קען ער איבערבייגן די לאמפ"),li,RD,52,11);
 h+=PAIR(116,R("Wicks not used","קנויטן שאין מדליקין","קנויטן וואס מ׳טאר נישט ניצן"),R("the flame jumps and flickers","האור מסכסכת","זיי ברענען נישט גוט, עס שפרינגט"),RD,R("Oils not used","שמנים שאין מדליקין","אויל וואס מ׳טאר נישט"),R("the wick doesn't draw them","אין נמשכין אחר הפתילה","דער קנויט ציט עס נישט גוט"),RD,li);
 h+=TXT(260,190,R("Melted tallow?","חלב מבושל?","אויסגעקאכטן חלב – מעג מען?"),li,BL,60);
 h+=PAIR(200,R("Nachum the Mede","נחום המדי","נחום המדי"),R("boiled tallow – yes","מדליקין בחלב מבושל","אויסגעקאכטן – מעג מען"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("boiled or not – no","אחד מבושל ואחד שאינו – אין מדליקין","אויך אויסגעקאכטן – מ׳טאר נישט"),G,li);
 return SV(h,262)}
// 2:2
function s22(li){let h=TTL(R("Which oils for the Shabbos lamp?","באיזה שמן מדליקין","וועלכע אויל מעג מען ניצן פאר די שבת ליכט?"),li);
 h+=ROW(52,R("Burning-oil of tamei terumah – not on Yom Tov (no burning kodashim on Yom Tov)","שמן שריפה – אין מדליקין ביום טוב","טמא׳נע תרומה בוימל – נישט צינדן יום טוב"),li,GR);
 h+=TRIO(96,[[R("Rabbi Yishmael","רבי ישמעאל","רבי ישמעאל"),R("not tar – it smells","לא בעטרן","נישט מיט עטרן – עס שמעקט שלעכט"),GR],[R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("all oils are fine","בכל השמנים","אלע אוילן וואס ברענען גוט"),G],[R("Rabbi Tarfon","רבי טרפון","רבי טרפון"),R("only olive oil","אלא בשמן זית","נאר בוימל"),GR]],li);
 h+=TXT(260,174,R("sesame · nut · radish · fish · gourd · tar · naphtha","שומשמין, אגוזים, צנונות, דגים, פקועות, עטרן ונפט","אויל פון: שומשמין · ניס · רעטעך · פיש · קירבעס (פאמפקין) · עטרן · נאפט"),li,"#607d8b",66,11);
 return SV(h,186)}
// 2:5
function s25(li){let h=TTL(R("Putting out a lamp on Shabbos","המכבה את הנר","אויסלעשן א ליכט אום שבת"),li);
 h+=LAMP(X(54,li),98);const a=X(100,li,402);
 h+=BOX(a,52,402,30,G,.05,8)+TXT(a+201,72,R("afraid of robbers or danger · so a sick person can sleep → exempt","מפני סכנה, או בשביל החולה שיישן – פטור","פון מורא פאר גזלנים, אדער א חולה זאל שלאפן: פטור"),li,G,52,11);
 h+=BOX(a,88,402,30,RD,.05,8)+TXT(a+201,108,R("to save the lamp, the oil or the wick → liable","כחס על הנר, השמן, הפתילה – חייב","צו שפארן די לאמפ, דאס בוימל אדער דער קנויט: חייב"),li,RD,52,11);
 h+=PAIR(132,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("liable in all three","חייב בכולן","חייב ביי אלע דריי"),G,R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("exempt – except the wick","פוטר – חוץ מן הפתילה","פטור – חוץ ביי דעם קנויט"),GR,li);
 return SV(h,194)}
// 2:7
function s27(li){let h=TTL(R("Erev Shabbos at dusk – three things to ask, gently","שלשה דברים צריך אדם לומר","דריי זאכן וואס מ׳זאגט אין שטוב ערב שבת, בנחת"),li);
 [R("Did you tithe?","עשרתם?","האט מען אפגעשיידט מעשר?"),R("Made the eruv?","ערבתם?","האט מען געמאכט אן עירוב?"),R("Light the lamp!","הדליקו את הנר","צינדט די ליכט!")].forEach((t,i)=>{const x=X(18+i*164,li,156);h+=BOX(x,56,156,40,BL,.06,8)+TXT(x+78,81,t,li,BL,20,11)});
 h+=TXT(260,120,R("Bein hashmashos – maybe already Shabbos:","ספק חשכה ספק אינה חשכה:","בין השמשות – אפשר שוין שבת:"),li,"#607d8b",60);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,134,236,94,RD,.05,10)+TXT(a+118,154,R("Not allowed ✗","אין… ✗","אסור ✗"),li,RD,30,11)+TXT(a+118,176,R("tithing certain tevel","מעשרין את הודאי","אפשיידן פון זיכער טבל"),li,"#37474f",30,11)+TXT(a+118,196,R("toveling vessels","מטבילין את הכלים","טובלן כלים"),li,"#37474f",30,11)+TXT(a+118,216,R("lighting the lamps","מדליקין את הנרות","אנצינדן ליכט"),li,"#37474f",30,11);
 h+=BOX(b,134,236,94,G,.05,10)+TXT(b+118,154,R("Allowed ✓","אבל… ✓","מותר ✓"),li,G,30,11)+TXT(b+118,176,R("tithing demai","מעשרין את הדמאי","אפשיידן פון דמאי"),li,"#37474f",30,11)+TXT(b+118,196,R("making an eruv","מערבין","מאכן אן עירוב"),li,"#37474f",30,11)+TXT(b+118,216,R("insulating hot food","טומנין את החמין","איינוויקלען הייס עסן"),li,"#37474f",30,11);
 return SV(h,240)}
// 3:1
function s31(li){let h=TTL(R("Leaving food on a stove into Shabbos","כירה שהסיקוה","איבערלאזן עסן אויף א כירה (אן אויוון) אויף שבת"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,52,236,104,G,.05,12)+STOVE(a+118,84,0)+POT(a+118,80)+TXT(a+118,132,R("straw or stubble","בקש ובגבבא","שטרוי אדער שטעקלעך"),li,"#37474f",30,11)+TXT(a+118,150,R("burns out – may leave ✓","נותנין עליה ✓","דאס פייער גייט באלד אויס – מ׳מעג ✓"),li,G,30,11);
 h+=BOX(b,52,236,104,GD,.05,12)+STOVE(b+118,84,1)+POT(b+118,80)+TXT(b+118,132,R("wood, olive residue","בגפת ובעצים","האלץ, גפת (פסולת פון איילבערטן)"),li,"#37474f",30,11)+TXT(b+118,150,R("only swept or ash-covered","עד שיגרוף או שיתן אפר","נאר אן קוילן, אדער מיט אש דערויף"),li,GD,30,11);
 h+=PAIR(168,R("Beis Shammai","בית שמאי","בית שמאי"),R("hot water only; may not put back","חמין ולא תבשיל; ואין מחזירין","נאר הייס וואסער, נישט צוריקשטעלן"),GR,R("Beis Hillel ✓","בית הלל ✓","בית הלל ✓"),R("food too, and may put it back","חמין ותבשיל, ואף מחזירין","אויך עסן, און מ׳מעג צוריקשטעלן"),G,li);
 return SV(h,230)}
// 3:4
function s34(li){let h=TTL(R("Water heated on Shabbos itself","החמין שהוחמו בשבת","וואסער וואס איז הייס געווארן אום שבת"),li);
 h+=ROW(52,R("Teverya: a cold-water pipe through the hot springs – heated on Shabbos","אנשי טבריא הוליכו סילון של צונן לתוך אמה של חמין","טבריה: א רער מיט קאלט וואסער גייט דורך די הייסע וואסערן"),li,BL);
 h+=PAIR(92,R("Heated on Shabbos","הוחמו בשבת","הייס געווארן אום שבת"),R("bathing ✗ · drinking ✗","אסורין ברחיצה ובשתיה","וואשן ✗ · טרינקען ✗"),RD,R("Heated on Yom Tov","הוחמו ביום טוב","הייס געווארן יום טוב"),R("bathing ✗ · drinking ✓","אסורין ברחיצה ומותרין בשתיה","דעם גאנצן גוף וואשן ✗ · טרינקען ✓"),GD,li);
 h+=TXT(260,166,R("A hot-water urn whose coals were swept out:","מיחם שגרפו:","א קעסל וואס מ׳האט ארויסגענומען די קוילן:"),li,BL,60);
 h+=PAIR(176,R("Muliar – coals in a separate part","מוליאר","מוליאר – קוילן ביי דער זייט"),R("only keeps it warm – drink ✓","שותין ממנו בשבת ✓","עס האלט נאר ווארעם – טרינקען ✓"),G,R("Antichi – fire in a double bottom","אנטיכי","אנטיכי – קוילן פון אונטן"),R("keeps heating – ✗","אין שותין ממנו ✗","עס האלט זייער הייס – מ׳טאר נישט ✗"),RD,li);
 return SV(h,238)}
// 3:6
function s36(li){let h=TTL(R("A vessel under the lamp · moving a lamp","כלי תחת הנר","לייגן א כלי אונטער דער לאמפ · רירן א לאמפ"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,52,236,104,GD,.05,12)+LAMP(a+50,88)+`<path d="M${a+30} 120 h40 l-6 14 h-28Z" fill="#b0bec5" stroke="#546e7a"/>`+TXT(a+158,92,R("to catch oil","לקבל בו את השמן","אויפכאפן בוימל"),li,"#37474f",18,11)+TXT(a+158,114,R("only before Shabbos;","רק מבעוד יום;","מ׳לייגט עס נאר פאר שבת;"),li,GD,18,11)+TXT(a+158,134,R("the oil is muktzeh","ולא יסתפק ממנו","דאס בוימל איז מוקצה"),li,RD,18,11);
 h+=BOX(b,52,236,104,G,.05,12)+LAMP(b+50,88)+`<path d="M${b+30} 120 h40 l-6 14 h-28Z" fill="#b0bec5" stroke="#546e7a"/>`+TXT(b+158,92,R("to catch sparks","לקבל ניצוצות","אויפכאפן פונקען"),li,"#37474f",18,11)+TXT(b+158,114,R("allowed ✓","מותר ✓","מותר ✓"),li,G,18,11)+TXT(b+158,134,R("but no water in it","ולא יתן לתוכו מים","אבער נישט אריינגיסן וואסער"),li,RD,18,11);
 h+=PAIR(168,R("Tanna Kamma","תנא קמא","תנא קמא"),R("a new lamp – yes; an old one – no","נר חדש – מטלטלין; ישן – לא","א נייע מעג מען רירן, אן אלטע נישט"),GR,R("Rabbi Shimon ✓","רבי שמעון ✓","רבי שמעון ✓"),R("all – except one lit this Shabbos","כל הנרות – חוץ מן הדולק בשבת","אלע, אחוץ וואס האט געברענט דעם שבת"),G,li);
 return SV(h,230)}
REPL({"2-1":[R("Wicks and oils","פתילות ושמנים","קנויטן און אוילן"),s21],"2-2":[R("Which oils","באיזה שמן","וועלכע אויל"),s22],"2-5":[R("Putting out a lamp","המכבה","אויסלעשן"),s25],"2-7":[R("Three things","שלשה דברים","דריי זאכן ערב שבת"),s27],"3-1":[R("Food on a stove","כירה","עסן אויף א כירה (אויוון)"),s31],"3-4":[R("Hot water","חמין","עסן אין הייס וואסער"),s34],"3-6":[R("Under the lamp","תחת הנר","א כלי אונטער א לאמפ"),s36]},"shabbos");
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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const REPL=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const f={fig:{t:a[0],svg:a[1]}};const i=s.findIndex(v=>v&&v.fig);if(i>=0)s[i]=f;else s.push(f)})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const TRIO=(y,arr,li)=>{let h="";arr.forEach((r,i)=>{const x=X(18+i*164,li,156);h+=BOX(x,y,156,50,r[2],.05,8)+TXT(x+78,y+20,r[0],li,r[2],20,11)+TXT(x+78,y+38,r[1],li,"#37474f",21,11)});return h};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${c}" fill-opacity=".05" stroke="${c}"/>`+TXT(X(100,li),yy+19,r[0],li,c,20,13)+TXT(X(320,li),yy+19,r[1],li,"#37474f",34,13)});return h};
const ANIMAL=(x,y,c)=>`<ellipse cx="${x}" cy="${y}" rx="30" ry="14" fill="${c||"#bcaaa4"}" stroke="#5d4037"/><circle cx="${x+(32)}" cy="${y-10}" r="9" fill="${c||"#bcaaa4"}" stroke="#5d4037"/><line x1="${x-18}" y1="${y+12}" x2="${x-18}" y2="${y+28}" stroke="#5d4037" stroke-width="4"/><line x1="${x+18}" y1="${y+12}" x2="${x+18}" y2="${y+28}" stroke="#5d4037" stroke-width="4"/>`;
const AN=(x,y,li,c)=>li?`<g transform="translate(${2*x},0) scale(-1,1)">${ANIMAL(x,y,c)}</g>`:ANIMAL(x,y,c);
// 4:2
function s42(li){let h=TTL(R("Food insulated in wool or hides","טומנין בגיזי צמר","א טאפ איינגעוויקלט אין וואל אדער פעלן"),li);
 h+=PAIR(52,R("Hides","שלחין","פעלן"),R("may be moved ✓ – fit to sit on","מטלטלין אותן ✓","מ׳מעג זיי רירן ✓ – מ׳זיצט אויף זיי"),G,R("Shorn wool for spinning","גיזי צמר","וואל צו מאכן פעדעם"),R("muktzeh ✗ – lift the lid, it falls off","אין מטלטלין – נוטל הכיסוי והן נופלות","מוקצה ✗ – הייב דעם דעקל, זי פאלט"),RD,li);
 h+=TXT(260,124,R("Took the pot out of the wool – may it go back?","נוטל קדרה – מחזירה?","מ׳האט ארויסגענומען דעם טאפ – מעג מען צוריקשטעלן?"),li,BL,60);
 h+=PAIR(134,R("Rabbi Elazar ben Azarya","רבי אלעזר בן עזריה","רבי אלעזר בן עזריה"),R("tilt the basket – the hole may cave in","קופה מטה על צדה","מ׳נייגט דעם קארב און מ׳נעמט דעם טאפ"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("take it and put it back","נוטל ומחזיר","יא, אויב דער לאך איז געבליבן"),G,li);
 return SV(h,196)}
// 5:1
function s51(li){let h=TTL(R("An animal rests on Shabbos too – no burden","במה בהמה יוצאה","א בהמה רוט אויך אום שבת – קיין משא"),li);
 h+=AN(X(80,li),92,li);h+=`<path d="M${X(112,li)} 82 q${li?-14:14} 4 ${li?-26:26} 18" fill="none" stroke="${BL}" stroke-width="2"/>`;
 const a=X(160,li,342);h+=BOX(a,56,342,64,BL,.05,10)+TXT(a+171,80,R("What guards the animal – not a burden ✓","דבר שהוא לשמירה – מותר ✓","א זאך וואס היט די בהמה איז נישט קיין משא ✓"),li,G,44,11)+TXT(a+171,104,R("anything else – a burden ✗","שאר – משאוי ✗","יעדע אנדערע זאך איז א משא ✗"),li,RD,44,11);
 h+=LIST(134,[[R("camel","גמל","קעמל"),R("halter","באפסר","א האלטער (א שטריק ארום קאפ וואס מען פירט אים מיט)")],[R("white female camel","נאקה","א ווייסע נקבה קעמל"),R("nose ring","בחטם","א רינג אין נאז")],[R("Libyan donkey","לובדקס","א שטארקער אייזל"),R("bridle","בפרומביא","א געביס (א געביס (אן אייזן אין מויל))")],[R("horse","סוס","פערד"),R("neck chain – may be led by it","בשיר – ונמשכין בשיר","א קייט – מ׳מעג אים ציען דערמיט")]],li,G);
 return SV(h,260)}
// 5:2
function s52(li){let h=TTL(R("Gear that protects the animal","יוצא החמור במרדעת","זאכן וואס היטן די בהמה"),li);
 h+=LIST(52,[[R("donkey","חמור","אייזל"),R("a blanket tied on before Shabbos – for warmth","במרדעת בזמן שהיא קשורה לו","א דעקע וואס איז צוגעבונדן פאר שבת")],[R("rams","זכרים","ווידער"),R("a leather pad","לבובין","א לעדער צו האלטן ווייט פון נקבות")],[R("ewes","רחלות","שעפסן"),R("tails tied up; cloth over the wool","שחוזות כבולות","געבונדענע עקן; א טוך אויף די וואל")],[R("goats","עזים","ציגן"),R("udders tied","צרורות","דער פלאץ פון די מילך צוגעבונדן")]],li,G);
 h+=TRIO(180,[[R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("all of them","בכולן","אלעס מעג מען"),G],[R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("only the ewes' cloth","חוץ מן הכבולות","נאר דער טוך פון די שעפסן"),GR],[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("goats – only to dry up","עזים ליבש","ציגן – נאר צו אויסטריקענען די מילך"),GR]],li);
 return SV(h,242)}
// 5:3
function s53(li){let h=TTL(R("What an animal may not go out with","ולא יצא גמל","מיט וואס טאר א בהמה נישט ארויסגיין אום שבת?"),li);
 h+=LIST(52,[[R("camel","גמל","קעמל"),R("a rag hanging on its tail ✗","במטוטלת ✗","א שמאטע הענגט אויפן עק ✗")],[R("any animal","בהמה","יעדע בהמה"),R("legs tied, or a leg folded up ✗","עקוד ורגול ✗","געבונדענע אדער פארבויגענע פיס ✗")]],li,RD);
 h+=`<line x1="40" y1="170" x2="480" y2="170" stroke="#e0e0e0"/>`;
 [0,1,2].forEach(i=>h+=AN(X(90+i*90,li),140,li,"#d7ccc8"));h+=`<path d="M${X(122,li)} 130 L${X(182,li)} 134 M${X(212,li)} 130 L${X(272,li)} 134" stroke="${RD}" stroke-width="2"/>`;
 h+=TXT(X(400,li),140,R("tied one to another","קשורין זה בזה","קעמלען געבונדן איינער צום אנדערן"),li,RD,18,11);
 h+=PAIR(180,R("Tied one to another and led","לא יקשור גמלים זה בזה","קעמלען געבונדן איינער צום אנדערן"),R("✗ – looks like going to market","✗ – נראה כהולך לשוק","✗ – זעט אויס ווי מ׳גייט צום מארק"),RD,R("Ropes held in his hand","מכניס חבלים לתוך ידו","ער האלט די שטריק אין האנט"),R("not wound together ✓","ובלבד שלא יכרוך ✓","נאר נישט צוזאמגעדרייט ✓"),G,li);
 return SV(h,242)}
// 5:4
function s54(li){let h=TTL(R("Not a guard – a burden, or may fall off","אין חמור יוצא","עס היט נישט די בהמה – עס איז א משא, אדער עס קען אראפפאלן"),li);
 h+=LIST(52,[[R("donkey","חמור","אייזל"),R("untied blanket · bell (even plugged) · leg strap","מרדעת שאינה קשורה · זוג אף פקוק · רצועה","א לויזע דעקע · א גלעקל · א רימען")],[R("roosters","תרנגולים","הינער"),R("strings or leg straps","בחוטין וברצועות","פעדעם אדער רימענס")],[R("rams","זכרים","ווידער"),R("a little cart under the tail","בעגלה שתחת האליה","א קליין וועגעלע אונטערן עק")],[R("calf","עגל","א קעלבל"),R("a small yoke","בגימון","א קליינער עול אויפן האלדז")],[R("cow","פרה","קו"),R("a strap between the horns","ברצועה שבין קרניה","א רימען צווישן די הערנער")]],li,RD);
 h+=ROW(208,R("Rabbi Elazar ben Azarya's cow: a strap – the Chachamim objected","פרתו של רבי אלעזר בן עזריה – שלא ברצון חכמים","רבי אלעזר בן עזריה׳ס קו איז אזוי ארויס, קעגן די חכמים"),li,GR);
 return SV(h,250)}
// 6:1
function s61(li){let h=TTL(R("Ornaments that may not be worn in the street","במה אשה יוצאה","צירונג וואס א פרוי טאר נישט טראגן אין גאס אום שבת"),li);
 h+=ROW(52,R("Why: she may take it off to show a friend and carry 4 amos","שמא תשלוף ותראה לחברתה","פארוואס? זי קען עס אויסטון צו ווייזן, און עס טראגן 4 אמות"),li,BL);
 h+=TRIO(94,[[R("threads in the hair","חוטי צמר ופשתן","פעדעם אין די האר"),R("unless sewn on","",""),RD],[R("forehead band","טוטפת וסנבוטין","א באנד אויפן שטערן"),R("unless sewn on","בזמן שאינן תפורין","אחוץ ווען עס איז צוגענייט"),RD],[R("ring without a seal","טבעת שאין עליה חותם","א רינג אן א חותם"),R("a needle without an eye","מחט שאינה נקובה","א נאדל אן א לעכל"),RD]].map((r,i)=>i==0?[r[0],R("must loosen for tevilah","","זי מאכט זיי אויף פאר טבילה"),r[2]]:r),li);
 h+=ROW(156,R("Went out anyway → no chatas (only a rabbinic decree)","ואם יצתה – אינה חייבת חטאת","איז זי ארויס, איז זי נישט חייב קיין חטאת (נאר א גזירה)"),li,G);
 return SV(h,198)}
// 6:2
function s62(li){let h=TTL(R("What a man may not go out with","במה האיש יוצא","מיט וואס טאר א מאן נישט ארויסגיין אום שבת?"),li);
 h+=LIST(52,[[R("nailed sandal","סנדל המסומר","א סאנדאל מיט טשוועקעס"),R("a decree after a tragedy","גזירה מפני מעשה שהיה","מ׳האט גוזר געווען נאך אן אומגליק")],[R("one sandal","יחיד","נאר איין סאנדאל"),R("only if he has a wound on the foot","אלא אם כן יש ברגלו מכה","מ׳מעג נאר ווען ער האט א וואונד")],[R("tefillin","תפילין","תפילין"),R("not in the street on Shabbos","לא יצא בתפילין","מ׳גייט נישט ארויס דערמיט שבת")],[R("an amulet","קמיע","א קמיע"),R("only from an expert","שאינו מן המומחה – לא","מ׳מעג נאר פון א מומחה")],[R("armor, helmet, leg-guards","שריון, קסדא, מגפיים","א פאנצער, אן אייזערן היטל"),R("not jewelry – a burden","משאוי הם","מ׳טראגט עס נאר אין א מלחמה")]],li,RD);
 h+=ROW(208,R("Went out anyway → no chatas","ואם יצא – אינו חייב חטאת","איז ער ארויס, איז ער נישט חייב קיין חטאת"),li,G);
 return SV(h,250)}
REPL({"4-2":[R("Insulating food","הטמנה","איינוויקלען אין וואל"),s42],"5-1":[R("No burden","משאוי","שמירה אדער משא?"),s51],"5-2":[R("Protective gear","לשמירה","צו היטן די בהמה"),s52],"5-3":[R("May not go out","לא יצא","א בהמה טאר נישט"),s53],"5-4":[R("A burden","משאוי","עס איז א משא"),s54],"6-1":[R("Ornaments","תכשיטין","צירונג פון א פרוי"),s61],"6-2":[R("For a man","האיש","פאר א מאן"),s62]},"shabbos");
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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const REPL=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const f={fig:{t:a[0],svg:a[1]}};const i=s.findIndex(v=>v&&v.fig);if(i>=0)s[i]=f;else s.push(f)})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(130,li),yy+19,r[0],li,cc,28,13)+TXT(X(360,li),yy+19,r[1],li,"#37474f",34,13)});return h};
// 6:3
function s63(li){let h=TTL(R("Not her ornaments – real carrying","אינן תכשיט לה","פאר איר איז עס נישט קיין צירונג – עס איז ממש טראגן"),li);
 h+=LIST(52,[[R("sewing needle with an eye","מחט נקובה","א נאדל מיט א לעכל"),R("chatas ✗","חייבת חטאת ✗","חייב חטאת ✗")],[R("ring with a seal","טבעת שיש עליה חותם","א רינג מיט א חותם"),R("chatas ✗","חייבת חטאת ✗","חייב חטאת ✗")],[R("a kolyar","כוליאר","א כוליאר (א רינג ארום קאפ)"),R("chatas ✗","חייבת חטאת ✗","חייב חטאת ✗")]],li,RD);
 h+=TXT(260,160,R("A perfume box or balsam flask?","כובלת וצלוחית של פלייטון?","א פושקעלע בשמים, אדער א פלעשל שמעקעדיגע אויל?"),li,BL,60);
 h+=PAIR(170,R("Rabbi Meir","רבי מאיר","רבי מאיר"),R("liable for a chatas","חייבת חטאת","חייב חטאת"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("exempt – but still not allowed","פוטרין – ולכתחלה אסור","פטור – אבער מ׳טאר נישט"),G,li);
 return SV(h,232)}
// 6:4
function s64(li){let h=TTL(R("A man may not go out armed","לא יצא האיש בסייף","א מאן טאר נישט ארויסגיין מיט כלי זיין"),li);
 h+=ROW(52,R("Sword, bow, shield, club or spear – if he did: chatas","לא בסייף, קשת, תריס, אלה ורומח – ואם יצא חייב חטאת","שווערד, בויגן, שילד, שטעקן, שפיז – ווער עס גייט ארויס: חטאת"),li,RD);
 h+=PAIR(92,R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),R("they are his ornaments – exempt","תכשיטין הן לו","עס איז אים א צירונג – פטור"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("only a disgrace","אינן אלא לגנאי","עס איז נאר א בזיון"),G,li);
 h+=TXT(260,164,R("“They shall beat their swords into plowshares”","וכתתו חרבותם לאתים","״מ׳וועט מאכן פון די שווערדן אייזנס צום אקערן״"),li,"#607d8b",66,11);
 h+=PAIR(176,R("Leg garter","בירית","בירית (א זאקן־בענדל)"),R("tahor · may go out ✓","טהורה · יוצאין בה ✓","טהור · מ׳מעג ✓"),G,R("Chain between the garters","כבלים","די קייט צווישן די פיס"),R("tamei · not ✗ – she may show it","טמאים · אין יוצאין ✗","טמא · אסור ✗ – זי קען עס ווייזן"),RD,li);
 return SV(h,238)}
// 6:5
function s65(li){let h=TTL(R("What she may go out with","יוצאה אשה","מיט וואס מעג א פרוי ארויסגיין אום שבת?"),li);
 h+=LIST(52,[[R("braids","בחוטי שער","פעדעם פון האר"),R("her own, a friend's or an animal's ✓","בין משלה בין משל חברתה ✓","אירע, פון א צווייטע, פון א בהמה ✓"),G],[R("forehead band, ornaments","בטוטפת ובסנבוטין","באנד אויפן שטערן, צירונג"),R("if sewn on ✓","בזמן שהן תפורין ✓","ווען עס איז צוגענייט ✓"),G],[R("cap and wig","בכבול ובפאה נכרית","א קאפל און א פאה נכרית"),R("only in the courtyard","לחצר","נאר אין הויף"),GD],[R("cotton in ear or sandal","מוך שבאזנה ובסנדלה","וואטע אין אויער אדער שוך"),R("✓","✓","✓"),G],[R("pepper or salt in her mouth","פלפל וגרגר מלח","פעפער אדער זאלץ אין מויל"),R("put in before Shabbos ✓","ובלבד שלא תתן לכתחלה בשבת ✓","אויב אריינגעלייגט פאר שבת ✓"),G]],li,G);
 h+=PAIR(210,R("A false tooth – Rabbi Yehuda HaNasi","שן תותבת – רבי","א געמאכטער צאן – רבי"),R("permitted","מתיר","מותר"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("forbidden","אוסרין","אסור"),G,li);
 return SV(h,272)}
// 6:6
function s66(li){let h=TTL(R("Things worn for a reason – allowed","יוצאין בסלע שעל הצינית","זאכן וואס מ׳טראגט פאר א צורך – מ׳מעג"),li);
 h+=LIST(52,[[R("a coin on a foot sore","סלע שעל הצינית","א מטבע אויף א וואונד"),R("it heals ✓","רפואה ✓","עס היילט ✓")],[R("girls","הבנות","מיידלעך"),R("threads or chips in their ears ✓","בחוטין ובקיסמין שבאזניהן ✓","פעדעם אדער שטעקעלעך אין אויער ✓")],[R("Arabia · Media","ערביות · מדיות","אין ערביא · אין מדי"),R("veiled · cloaks fastened ✓","רעולות · פורפות ✓","פנים פארדעקט · מאנטל פארבונדן ✓")]],li,G);
 h+=ROW(150,R("“And so anyone” – the Chachamim spoke of the usual case","וכל אדם – אלא שדברו חכמים בהווה","״און יעדער מעג״ – מ׳האט נאר גערעדט פון וואס איז געווענליך"),li,BL);
 return SV(h,192)}
// 6:7
function s67(li){let h=TTL(R("Fastening a cloak around a coin","פורפת על האבן","פארבינדן א מאנטל ארום א שטיין אדער א מטבע"),li);
 const cx=X(90,li);h+=`<path d="M${cx-40} 66 q40 -16 80 0 v60 q-40 10 -80 0Z" fill="#c5cae9" stroke="#3949ab" stroke-width="2"/><circle cx="${cx}" cy="80" r="8" fill="#ffd54f" stroke="#f57f17"/>`+TXT(cx,150,R("a pebble, nut or coin","אבן, אגוז, מטבע","א שטיינדל, א נוס, א מטבע"),li,"#5d4037",20,11);
 const a=X(180,li,322);h+=BOX(a,56,322,44,G,.05,8)+TXT(a+161,74,R("Fastened before Shabbos","פרפה מערב שבת","פארבונדן פאר שבת"),li,G,40,11)+TXT(a+161,92,R("may go out ✓","יוצאה ✓","מ׳מעג ✓"),li,"#37474f",40,11);
 h+=BOX(a,108,322,44,RD,.05,8)+TXT(a+161,126,R("First time on Shabbos","לכתחלה בשבת","א מטבע, צום ערשטן מאל אום שבת"),li,RD,40,11)+TXT(a+161,144,R("✗ – the coin is muktzeh","✗ – מטבע מוקצה","✗ – די מטבע איז מוקצה"),li,"#37474f",40,11);
 return SV(h,166)}
// 6:8
function s68(li){let h=TTL(R("An amputee's wooden foot and supports","הקיטע יוצא בקב שלו","א מענטש וואס גייט מיט א הילצערנעם פוס"),li);
 h+=PAIR(52,R("Rabbi Meir","רבי מאיר","רבי מאיר"),R("may go out – it is his shoe","יוצא – מנעל דידיה","מ׳מעג – עס איז ווי זיין שוך"),GR,R("Rabbi Yosi ✓","רבי יוסי ✓","רבי יוסי ✓"),R("forbidden","אוסר","אסור"),G,li);
 h+=TXT(X(260,li),126,"",li,"#000",1);
 const W=[200,142,142],hd=[R("","",""),R("go out on Shabbos","יוצא בשבת","ארויסגיין אום שבת"),R("enter the Azarah","נכנס לעזרה","אריינגיין אין עזרה")];
 const rows=[[R("leather knee-pads","סמוכות של עור","לעדערנע קישעלעך אויף די קני"),"✓","✓"],[R("a low stool he moves on","כסא ומסמכותיו","א בענקל וואס ער שלעפט זיך דערמיט"),"✗","✗"],[R("masks","פרצופות","מאסקעס"),"✗","—"]];
 let y=116;[[...hd],...rows].forEach((r,i)=>{let x=18;r.forEach((c,j)=>{const xx=li?520-x-W[j]:x;const col=c==="✓"?G:c==="✗"?RD:"#37474f";h+=`<rect x="${xx}" y="${y}" width="${W[j]}" height="28" fill="${i==0?"#e8eaf6":"#fff"}" stroke="#90a4ae"/>`+(typeof c==="string"?T(xx+W[j]/2,y+19,c,{fs:13,c:col,fw:800}):TXT(xx+W[j]/2,y+19,c,li,i==0?BL:col,W[j]/6.6,11));x+=W[j]});y+=28});
 return SV(h,238)}
// 6:9
function s69(li){let h=TTL(R("Worn by custom – allowed","הבנים יוצאין בקשרים","ארויסגיין מיט קניפ און גלעקלעך – מ׳מעג"),li);
 h+=PAIR(52,R("Boys","הבנים","יינגלעך"),R("with knots – a remedy ✓","בקשרים ✓","מיט געבונדענע פעדעם פאר א סגולה ✓"),G,R("Princes","בני מלכים","קעניגס קינדער"),R("bells sewn on their clothes ✓","בזגין ✓","מיט גלעקלעך צוגענייט אין בגד ✓"),G,li);
 h+=ROW(116,R("“And so anyone” – the Chachamim spoke of the usual case","וכל אדם – אלא שדברו חכמים בהווה","״און יעדער מעג״ – מ׳האט נאר גערעדט פון וואס איז געווענליך"),li,BL);
 return SV(h,158)}
// 6:10
function s610(li){let h=TTL(R("Going out with a folk remedy","יוצאין בביצת החרגול","ארויסגיין מיט א רפואה"),li);
 h+=LIST(52,[[R("locust egg","ביצת החרגול","אן איי פון א היישעריק"),R("for earache","לצרתה","פאר ווייטאג אין אויער")],[R("fox tooth","שן של שועל","א צאן פון א פוקס"),R("for sleep","לשינה","ער זאל קענען שלאפן")],[R("a nail","מסמר","א טשוועק פון א תליה"),R("for swelling","לנפח","פאר א געשוואלענע וואונד")]],li,BL);
 h+=PAIR(150,R("Rabbi Meir ✓","רבי מאיר ✓","רבי מאיר ✓"),R("may go out – it is a remedy","יוצאין – משום רפואה","מ׳מעג – עס איז א רפואה"),G,R("Chachamim","חכמים","חכמים"),R("forbidden – “ways of the Emori”","אוסרין – משום דרכי האמורי","אסור – ״דרכי האמורי״"),GR,li);
 h+=TXT(260,226,R("Whatever works as a remedy is not “ways of the Emori”","כל שיש בו משום רפואה – אין בו משום דרכי האמורי","וואס היילט באמת איז נישט דרכי האמורי"),li,"#607d8b",66,11);
 return SV(h,238)}
REPL({"6-3":[R("Not an ornament","אינו תכשיט","נישט קיין צירונג"),s63],"6-4":[R("Armed","כלי זיין","מיט כלי זיין"),s64],"6-5":[R("She may go out","יוצאה","וואס א פרוי מעג"),s65],"6-6":[R("For a reason","לרפואה","ארויסגיין מיט א צורך"),s66],"6-7":[R("A coin in a cloak","פורפת","א מטבע אין א מאנטל"),s67],"6-8":[R("A wooden foot","קב","א הילצערנער פוס"),s68],"6-9":[R("By custom","בהווה","יינגלעך און קעניגס קינדער"),s69],"6-10":[R("A remedy","רפואה","א רפואה"),s610]},"shabbos");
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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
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
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(130,li),yy+19,r[0],li,cc,28,13)+TXT(X(360,li),yy+19,r[1],li,"#37474f",34,13)});return h};
const CELLS=(y,items,li,c,per)=>{per=per||4;let h="";const w=(484-(per-1)*6)/per;items.forEach((t,i)=>{const r=Math.floor(i/per),k=i%per;const x=X(18+k*(w+6),li,w),yy=y+r*44;h+=BOX(x,yy,w,38,c,.06,8)+T(li?x+w-12:x+12,yy+24,String(i+1),{fs:11,c:c,fw:900})+TXT(x+w/2+(li?-6:6),yy+24,t,li,"#37474f",w/7.6,11)});return h};
const M=(en,he)=>R(en,he,he);
// 7:1
function s71(li){let h=TTL(R("Did melacha by mistake – how many chatas offerings?","כלל גדול אמרו בשבת","ער האט געטון מלאכות בשוגג – וויפיל חטאות?"),li);
 h+=LIST(52,[[R("forgot Shabbos exists at all","שכח עיקר שבת","ער ווייסט גארנישט פון שבת"),R("one chatas for everything","חטאת אחת","איין חטאת פאר אלעס")],[R("forgot it was Shabbos today","יודע עיקר שבת","ער ווייסט נישט אז היינט איז שבת"),R("one for each Shabbos","על כל שבת ושבת","א חטאת פאר יעדן שבת")],[R("forgot the melacha is forbidden","יודע שהוא שבת","ער ווייסט נישט אז עס איז אסור"),R("one for each av melacha","על כל אב מלאכה","א חטאת פאר יעדע אב מלאכה")]],li,BL);
 h+=ROW(150,R("Many melachos of one av → one chatas","העושה מלאכות הרבה מעין מלאכה אחת – אינו חייב אלא חטאת אחת","אסאך מלאכות פון איין אב מלאכה: נאר איין חטאת"),li,G);
 return SV(h,192)}
const BREAD=[M("sowing","זורע"),M("plowing","חורש"),M("reaping","קוצר"),M("binding sheaves","מעמר"),M("threshing","דש"),M("winnowing","זורה"),M("selecting","בורר"),M("grinding","טוחן"),M("sifting","מרקד"),M("kneading","לש"),M("baking","אופה")];
const CLOTH=[M("shearing","גוזז"),M("whitening","מלבן"),M("combing","מנפץ"),M("dyeing","צובע"),M("spinning","טווה"),M("warping","מיסך"),M("two loops","עושה שתי בתי נירין"),M("weaving 2 threads","אורג שני חוטין"),M("separating 2 threads","פוצע שני חוטין"),M("tying","קושר"),M("untying","מתיר"),M("sewing 2 stitches","תופר שתי תפירות"),M("tearing to sew","קורע על מנת לתפור")];
const HIDE=[M("trapping a deer","צד צבי"),M("slaughtering","שוחטו"),M("skinning","מפשיטו"),M("salting","מולחו"),M("tanning","מעבד את עורו"),M("scraping","ממחקו"),M("cutting to size","מחתכו")];
const REST=[M("writing 2 letters","כותב שתי אותיות"),M("erasing to write","מוחק על מנת לכתוב"),M("building","בונה"),M("demolishing","סותר"),M("extinguishing","מכבה"),M("kindling","מבעיר"),M("final hammer blow","מכה בפטיש"),M("carrying out","מוציא מרשות לרשות")];
const G39=(ttl,items,c,per,off)=>li=>{let h=TTL(ttl,li);h+=CELLS(52,items,li,c,per);const rows=Math.ceil(items.length/per);return SV(h,52+rows*44+6)};
function s71b(li){return ""}
// 7:3
function s73(li){let h=TTL(R("Carrying counts only for something of value","כל הכשר להצניע","מ׳איז חייב נאר אויף א זאך וואס איז עפעס ווערט"),li);
 h+=PAIR(52,R("Something people save","הכשר להצניע ומצניעין כמוהו","א זאך וואס מענטשן לייגן אוועק"),R("anyone who carries it is liable","חייב עליו כל אדם","יעדער וואס טראגט – חייב"),RD,R("Something people don't save","שאינו כשר להצניע","א זאך וואס מ׳לייגט נישט אוועק"),R("only one who saved it himself","אינו חייב אלא המצניעו","נאר דער וואס האט עס אוועקגעלייגט – חייב"),GD,li);
 return SV(h,114)}
// 7:4
function s74(li){let h=TTL(R("How much animal food makes one liable?","המוציא תבן כמלא פי פרה","וויפיל עסן פאר בהמות מאכט חייב?"),li);
 h+=LIST(52,[[R("straw","תבן","שטרוי"),R("a cow's mouthful","כמלא פי פרה","א מויל פול פון א קו")],[R("bean stalks","עצה","שטענגלעך פון בעבלעך"),R("a camel's mouthful","כמלא פי גמל","א מויל פול פון א קעמל")],[R("grain stalks","עמיר","שטענגלעך פון תבואה"),R("a lamb's mouthful","כמלא פי טלה","א מויל פול פון א לעמעלע")],[R("grass","עשבים","גראז"),R("a kid's mouthful","כמלא פי גדי","גענוג פאר א ציגעלע׳ס מויל")]],li,BL);
 h+=PAIR(180,R("Animal foods, different shiurim","אינן מצטרפין","עסן מיט פארשידענע שיעורים"),R("don't add up ✗","✗","ווערט נישט צוזאמגערעכנט ✗"),RD,R("Human foods – all a dried fig","אוכלי אדם – כגרוגרת","עסן פאר מענטשן – א גרוגרת"),R("add up ✓","מצטרפין ✓","ווערט צוזאמגערעכנט ✓"),G,li);
 return SV(h,242)}
REPL({"7-1":[R("How many chatas?","כמה חטאות","וויפיל חטאות"),s71],"7-3":[R("Something of value","הכשר להצניע","א זאך וואס איז עפעס ווערט"),s73],"7-4":[R("Animal food","מאכל בהמה","עסן פאר בהמות"),s74]},"shabbos");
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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const REPL=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const f={fig:{t:a[0],svg:a[1]}};const i=s.findIndex(v=>v&&v.fig);if(i>=0)s[i]=f;else s.push(f)})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(120,li),yy+19,r[0],li,cc,26,13)+TXT(X(350,li),yy+19,r[1],li,"#37474f",34,13)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
// 8:1
function s81(li){let h=TTL(R("Liquids – liable only for a useful amount","המוציא יין כדי מזיגת הכוס","געטראנקען – וויפיל מאכט חייב?"),li);
 h+=LIST(52,[[R("wine","יין","וויין"),R("enough to mix a cup","כדי מזיגת הכוס","גענוג פאר א כוס (געמישט מיט וואסער)")],[R("milk","חלב","מילך"),R("one gulp","כדי גמיעה","אזויפיל ווי איין שלונג")],[R("honey","דבש","האניג"),R("to put on a sore","כדי ליתן על הכתית","גענוג צו שמירן א וואונד")],[R("oil","שמן","בוימל"),R("to rub a small limb","כדי לסוך אבר קטן","גענוג צו שמירן א קליין אבר")],[R("water","מים","וואסער"),R("to soften eye salve","כדי לשוף בו את הקילור","גענוג צו מישן א זאלב פאר די אויגן")],[R("other liquids","שאר כל המשקין","אנדערע געטראנקען"),R("a revi'is","ברביעית","א רביעית")]],li,BL);
 h+=PAIR(238,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("each by its own use","כל אחד לפי שיעורו","יעדע זאך האט איר שיעור"),G,R("Rabbi Shimon","רבי שמעון","רבי שמעון"),R("all a revi'is","כולן ברביעית","אלעס איז א רביעית"),GR,li);
 return SV(h,300)}
// 8:2
function s82(li){let h=TTL(R("Rope and paper – how much?","המוציא חבל","שטריק און פאפיר – וויפיל מאכט חייב?"),li);
 h+=LIST(52,[[R("rope","חבל","א שטריק"),R("a handle for a basket","כדי לעשות אוזן לקופה","גענוג פאר א הענטל פון א קארב")],[R("paper","נייר","פאפיר"),R("to write a tax receipt","כדי לכתוב עליו קשר מוכסין","גענוג צו שרייבן א קבלה פון א מוכס")],[R("a written receipt","קשר מוכסין","א געשריבענע קבלה"),R("any size ✗","בכל שהוא ✗","סיי וויפיל – חייב")],[R("erased paper","נייר מחוק","אן אויסגעמעקטער פאפיר"),R("to wrap a small flask","כדי לכרוך על פי צלוחית","גענוג ארומצוויקלען א פלעשל")]],li,BL);
 h+=Q(182,R("Reed grass – how much?","גמי – כמה?","גמי (א ווייך גראז) – וויפיל?"),li);
 h+=PAIR(192,R("Tanna Kamma","תנא קמא","תנא קמא"),R("a hanger for a sieve","לעשות תלאי לנפה","גענוג אויפצוהענגען א זיפ"),GR,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("to measure a child's shoe","ליטול ממנו מדת מנעל לקטן","גענוג צו מעסטן א קינד׳ס שוך"),GR,li);
 return SV(h,254)}
// 8:3
function s83(li){let h=TTL(R("Leather, parchment, ink, kochal","עור – לעשות קמיע","לעדער, קלף, טינט, כחל – וויפיל מאכט חייב?"),li);
 h+=LIST(52,[[R("leather","עור","לעדער"),R("enough for an amulet","כדי לעשות קמיע","גענוג צו מאכן א קמיע")],[R("parchment","קלף","קלף"),R("to write Shema Yisrael (tefillin)","לכתוב עליו פרשה קטנה – שמע ישראל","גענוג פאר די פרשה שמע ישראל")],[R("ink","דיו","טינט"),R("to write two letters","כדי לכתוב שתי אותיות","גענוג צו שרייבן צוויי אותיות")],[R("kochal","כחל (פארב פאר די אויגן)","כחל (פארב פאר די אויגן)"),R("to paint one eye","כדי לכחול עין אחת","גענוג פאר איין אויג")]],li,BL);
 return SV(h,176)}
// 8:4
function s84(li){let h=TTL(R("Glue, pitch, wax, bran – how much?","זפת וגפרית","קלעב, פעך, וואקס – וויפיל מאכט חייב?"),li);
 h+=LIST(52,[[R("bird-glue","דבק","קלעב צו כאפן פייגל"),R("for the tip of a trapping stick","כדי ליתן בראש השפשף","גענוג פאר דעם שפיץ פון א שטעקן")],[R("pitch or sulfur","זפת וגפרית","פעך (זפת) אדער שוועבל"),R("to make a hole","כדי לעשות נקב","גענוג צו מאכן דערין א לעכל")],[R("wax","שעוה","וואקס"),R("to plug a small hole","כדי ליתן על פי נקב קטן","גענוג צו פארשטאפן א לעכל")],[R("bran","סובין","קלייען"),R("to cover a goldsmith's crucible","ליתן על פי כור של צורפי זהב","גענוג צוצודעקן א גאלדשמיד׳ס טאפ")]],li,BL);
 h+=Q(182,R("Crushed brick – how much?","אדמה – כמה?","צעשטויסענע ציגל – וויפיל?"),li);
 h+=PAIR(192,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("the mouth of a crucible","פי כור של צורפי זהב","גענוג פאר דאס מויל פונעם טאפ"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("a small stand for it","כדי לעשות פטפוט","גענוג פאר א פיסל אונטערן טאפ"),GR,li);
 return SV(h,254)}
// 8:5
function s85(li){let h=TTL(R("Earth, manure, sand, reed – how much?","כמה שיעורן","ערד, מיסט, זאמד, קנה – וויפיל מאכט חייב?"),li);
 h+=PAIR(52,R("Earth – Rabbi Akiva","אדמה – רבי עקיבא","ערד – רבי עקיבא"),R("a seal for big sacks","כחותם המרצופין","ווי א חותם אויף גרויסע זעק"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("a seal for letters – smaller","כחותם האגרות","ווי א חותם אויף בריוו (קלענער)"),G,li);
 h+=PAIR(110,R("Manure – Rabbi Akiva","זבל – רבי עקיבא","מיסט – רבי עקיבא"),R("for one cabbage stalk","לזבל קלח של כרוב","גענוג פאר איין שטענגל קרויט"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("for one leek – smaller","לזבל כרישא","גענוג פאר איין כרישא (קלענער)"),G,li);
 h+=LIST(170,[[R("coarse sand","חול הגס","גראבער זאמד"),R("a spoonful of plaster","למלא כף סיד","גענוג צו מישן מיט א לעפל ווייסע קאלך")],[R("reed","קנה","א קנה"),R("to make a pen","לעשות קולמוס","גענוג צו מאכן א פעדער צום שרייבן")],[R("thick reed","קנה עבה","א דיקער קנה"),R("to cook the lightest egg","לבשל ביצה קלה","גענוג צו קאכן אן איי")]],li,BL);
 return SV(h,270)}
// 8:6
function s86(li){let h=TTL(R("Bone, glass, a stone – how much?","עצם – כדי לעשות תרווד","ביין, גלאז, א שטיין – וויפיל מאכט חייב?"),li);
 h+=PAIR(52,R("Bone – Tanna Kamma ✓","עצם – תנא קמא ✓","ביין – תנא קמא ✓"),R("to make a spoon","כדי לעשות תרווד","גענוג צו מאכן א לעפל"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("to make a key tooth","כדי לעשות ממנו חף","גענוג פאר א צאן פון א שליסל"),GR,li);
 h+=ROW(112,R("Glass: to scrape the tip of a weaver's shuttle","זכוכית – כדי לגרור בה ראש הכרכר","גלאז: גענוג גלאט צו מאכן דערמיט א שטעקעלע פון וועבן"),li,BL);
 h+=PAIR(152,R("A stone – Tanna Kamma","צרור – תנא קמא","א שטיין – תנא קמא"),R("big enough to throw at a bird","כדי לזרוק בעוף","גרויס גענוג צו ווארפן אויף א פויגל"),GR,R("Rabbi Eliezer ben Yaakov","רבי אליעזר בן יעקב","רבי אליעזר בן יעקב"),R("to throw at an animal","כדי לזרוק בבהמה","גרויס גענוג צו ווארפן אויף א בהמה"),GR,li);
 return SV(h,214)}
// 9:1
function s91(li){let h=TTL(R("Tumah of avodah zarah – by carrying?","אמר רבי עקיבא","עבודה זרה – ווערט מען טמא פון טראגן?"),li);
 h+=ROW(52,R("Rabbi Akiva learns from “tizrem kemo davah” (Yeshayahu 30)","תזרם כמו דוה צא תאמר לו","רבי עקיבא לערנט פון ״תזרם כמו דוה״ (ישעיה ל)"),li,BL);
 h+=PAIR(92,R("Rabbi Akiva","רבי עקיבא","רבי עקיבא"),R("by carrying – like a niddah","מטמאה במשא כנדה","אויך פון טראגן, ווי ביי א נדה"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("only by touching – like a sheretz","אינה מטמאה אלא במגע כשרץ","נאר פון אנרירן, ווי ביי א שרץ"),G,li);
 return SV(h,154)}
REPL({"8-1":[R("Liquids","משקין","געטראנקען"),s81],"8-2":[R("Rope and paper","חבל ונייר","שטריק און פאפיר"),s82],"8-3":[R("Leather and ink","עור ודיו","לעדער און טינט"),s83],"8-4":[R("Glue and wax","דבק ושעוה","קלעב און וואקס"),s84],"8-5":[R("Earth and sand","אדמה וחול","ערד און זאמד"),s85],"8-6":[R("Bone and stone","עצם וצרור","ביין און שטיין"),s86],"9-1":[R("By carrying?","במשא?","ווערט מען טמא פון טראגן?"),s91]},"shabbos");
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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const REPL=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const f={fig:{t:a[0],svg:a[1]}};const i=s.findIndex(v=>v&&v.fig);if(i>=0)s[i]=f;else s.push(f)})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(120,li),yy+19,r[0],li,cc,26,13)+TXT(X(350,li),yy+19,r[1],li,"#37474f",34,13)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
const PERS=(x,y)=>`<circle cx="${x}" cy="${y}" r="8" fill="#ffe0b2" stroke="#8d6e63"/><rect x="${x-10}" y="${y+9}" width="20" height="26" rx="5" fill="#bbdefb" stroke="#90a4ae"/>`;
// 9:3
function s93(li){let h=TTL(R("Learned from pesukim","מנין","דריי זאכן וואס מ׳לערנט פון פסוקים"),li);
 h+=LIST(52,[[R("Third day before Matan Torah","לשלשת ימים","דריטער טאג פאר מתן תורה"),R("“heyu nechonim”","היו נכונים","״היו נכונים״")],[R("Washing the milah on the 3rd day","מרחיצין את המילה","וואשן דעם 3טן טאג נאך א מילה"),R("“bihyosam ko'avim” – even Shabbos","ביום השלישי בהיותם כואבים","״בהיותם כואבים״ – אפילו שבת")],[R("Red wool on the Azazel goat","לשון של זהורית","דער רויטער פאדעם אויפן שעיר המשתלח"),R("“kashanim kasheleg yalbinu”","כשנים כשלג ילבינו","״כשנים כשלג ילבינו״")]],li,BL);
 return SV(h,146)}
// 9:4
function s94(li){let h=TTL(R("Anointing on Yom Kippur – like drinking","סיכה כשתיה","זיך שמירן יום כיפור איז ווי טרינקען"),li);
 h+=ROW(52,R("A hint: “like water into his body, like oil into his bones”","ותבא כמים בקרבו וכשמן בעצמותיו","א רמז: ״ותבא כמים בקרבו וכשמן בעצמותיו״"),li,BL);
 h+=PAIR(92,R("Anointing on Yom Kippur","סיכה ביום הכפורים","זיך שמירן יום כיפור"),R("forbidden ✗","אסור ✗","אסור ✗"),RD,R("But","אבל","אבער"),R("no kares","אין בו כרת","נישט קיין כרת"),GD,li);
 return SV(h,154)}
// 9:5
function s95(li){let h=TTL(R("Wood, spices, dyes – how much?","עצים כדי לבשל ביצה קלה","האלץ, געווירץ, פארב – וויפיל מאכט חייב?"),li);
 h+=LIST(52,[[R("wood","עצים","האלץ"),R("to cook the lightest egg","כדי לבשל ביצה קלה","גענוג צו קאכן אן איי")],[R("spices – they add up","תבלין מצטרפין","געווירץ (אלע מינים צוזאמען)"),R("to season the lightest egg","כדי לתבל ביצה קלה","גענוג פאר אן איי")],[R("nut shells, peels, dye plants","קליפי אגוזים, רמונים, סטים ופואה","זאכן וואס מ׳פארבט דערמיט"),R("to dye a small hairnet","לצבוע בגד קטן שבסבכה","גענוג צו פארבן א שטיקל בגד")]],li,BL);
 h+=Q(156,R("Cleansers (natron, soap plants) – how much?","נתר, בורית, קימוניא – כמה?","זייף – וויפיל?"),li);
 h+=PAIR(166,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("to wash a small hairnet","לכבס בגד קטן שבסבכה","גענוג צו וואשן א שטיקל בגד"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("to rub over a stain","להעביר על הכתם","גענוג אראפצונעמען א פלעק"),GR,li);
 return SV(h,228)}
// 9:6
function s96(li){let h=TTL(R("Saved even in tiny amounts → any amount","כל שהוא","אויף וואס איז מען חייב אפילו א ביסל?"),li);
 h+=LIST(52,[[R("pepper, tar","פלפלת, עטרן","פעפער, עטרן"),R("for medicine","לרפואה","מ׳ניצט עס פאר א רפואה")],[R("spices and metals","מיני בשמים ומיני מתכות","בשמים און מעטאל"),R("valuable even a little","חשובין","אפילו א ביסל איז חשוב")],[R("Mizbeach stones, worn sefarim","מאבני המזבח, ומקקי ספרים","שטיינער פון מזבח, צעריסענע ספרים"),R("saved for geniza","גונזין אותן","מ׳לייגט זיי אוועק פאר גניזה")]],li,BL);
 h+=Q(156,R("Items of avodah zarah – any amount?","משמשי עבודה זרה – בכל שהוא?","כלים פון עבודה זרה – אויך סיי וויפיל?"),li);
 h+=PAIR(166,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("no","לא","ניין"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("yes – “let nothing of the cherem stick”","ולא ידבק בידך מאומה מן החרם","יא – ״ולא ידבק בידך מאומה״"),GR,li);
 return SV(h,228)}
// 9:7
function s97(li){let h=TTL(R("A peddler's basket · seeds · locusts","קופת הרוכל","א פעדלער׳ס קארב · זאמען · היישעריקן"),li);
 h+=ROW(52,R("A peddler's basket with many kinds – one act → one chatas","קופת הרוכל – אינו חייב אלא חטאת אחת","אסאך מינים אין איין קארב, איין מאל ארויסגעטראגן: איין חטאת"),li,BL);
 h+=PAIR(92,R("Garden seeds – Tanna Kamma ✓","זרעוני גינה – תנא קמא ✓","זאמען פון א גארטן – תנא קמא ✓"),R("less than a dried fig","פחות מכגרוגרת","אביסל ווייניגער ווי א גרוגרת"),G,R("Rabbi Yehuda ben Beseira","רבי יהודה בן בתירא","רבי יהודה בן בתירא"),R("five seeds","חמשה","פינף קערלעך"),GR,li);
 h+=LIST(152,[[R("cucumber, gourd, bean seeds","זרע קשואין, דלועין, פול המצרי","אוגערקע, קירבעס (פאמפקין), בעבלעך"),R("two seeds","שנים","צוויי קערלעך")],[R("a live kosher locust","חגב חי טהור","א לעבעדיגער כשר׳ער היישעריק"),R("any size","כל שהוא","סיי וויפיל")],[R("a dead locust","מת","א טויטער"),R("a dried fig's size","כגרוגרת","א גרוגרת")]],li,GD);
 return SV(h,246)}
// 10:1
function s101(li){let h=TTL(R("He saved a tiny amount – for seed, sample or medicine","המצניע לזרע ולדוגמא ולרפואה","ער האט אוועקגעלייגט א ביסל, צו זייען, פאר א סעמפל אדער פאר א רפואה"),li);
 h+=LIST(52,[[R("the one who saved it","המצניע","דער וואס האט עס אוועקגעלייגט"),R("liable for any amount","חייב בכל שהוא","חייב סיי וויפיל עס איז"),RD],[R("anyone else","כל אדם","יעדער אנדערער"),R("only the usual shiur","אינו חייב אלא כשיעורו","חייב נאר אויף א פולן שיעור"),GD],[R("the saver, bringing it back in","חזר והכניסו","ער טראגט עס צוריק אריין"),R("only the usual shiur","אינו חייב אלא כשיעורו","חייב נאר אויף א פולן שיעור"),GD]],li,BL);
 return SV(h,146)}
// 10:2
function s102(li){let h=TTL(R("Lifting and putting down – in one go","עקירה והנחה","חייב נאר ווען מ׳טראגט ארויס אויף איין מאל"),li);
 const dx=X(260,li);h+=`<rect x="${dx-6}" y="56" width="12" height="70" fill="#8d6e63"/>`+TXT(X(150,li),74,R("inside","בפנים","אינעווייניג"),li,BL,14,11)+TXT(X(370,li),74,R("outside","בחוץ","אינדרויסן"),li,GD,14,11)+PERS(X(150,li),88)+PERS(X(370,li),88);
 h+=`<rect x="${dx-24}" y="114" width="48" height="10" fill="#bcaaa4"/>`+TXT(dx,144,R("doorstep","האסקופה","שוועל"),li,"#5d4037",10,11);
 h+=ROW(154,R("Food put on the doorstep, then he or another took it out → exempt","הניחו על האסקופה, בא הוא או חברו והוציאו – פטור","ער לייגט עס אויף די שוועל, און דערנאך טראגט ער עס ארויס: פטור"),li,G);
 h+=ROW(190,R("Basket on the outer step, most of the fruit outside → exempt until all is out","קופה – אפילו רוב פירות בחוץ – פטור עד שיוציא את כל הקופה","א קארב פירות, נאר רוב איז אינדרויסן: פטור ביז דער גאנצער קארב איז ארויס"),li,G);
 return SV(h,232)}
// 10:4
function s104(li){let h=TTL(R("He meant one way, it ended up another","נתכוון להוציא לפניו","ער האט געוואלט טראגן פון פארנט, און עס איז אריבער הינטן"),li);
 h+=LIST(52,[[R("meant in front → ended behind","לפניו ובא לו לאחריו","פון פארנט אויף הינטן"),R("exempt – less guarded","פטור","פטור – עס איז ווייניגער געהיט"),G],[R("meant behind → ended in front","לאחריו ובא לו לפניו","פון הינטן אויף פארנט"),R("chayav – better guarded","חייב","חייב – עס איז בעסער געהיט"),RD],[R("a woman's apron belt","אשה החוגרת בסינר","א סינר (א שירצל)"),R("chayav – it usually turns","חייבת – שכן ראוי להיות חוזר","חייב – א שירצל דרייט זיך אלעמאל"),RD]],li,BL);
 h+=Q(156,R("A king's messenger, letter-tube swinging round his neck?","רצי מלכים – חייבין?","דער וואס טראגט בריוו פאר דעם מלך – אויך חייב?"),li);
 h+=PAIR(166,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("not liable","פטור","נישט חייב"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("they too are liable","אף רצי מלכים","אויך חייב"),GR,li);
 return SV(h,228)}
REPL({"9-3":[R("From pesukim","מן הפסוקים","פון פסוקים"),s93],"9-4":[R("Anointing","סיכה","שמירן"),s94],"9-5":[R("Wood and spices","עצים ותבלין","האלץ און געווירץ"),s95],"9-6":[R("Any amount","כל שהוא","סיי וויפיל"),s96],"9-7":[R("Peddler's basket","קופת הרוכל","א פעדלער׳ס קארב"),s97],"10-1":[R("Saved a little","המצניע","א ביסל אוועקגעלייגט"),s101],"10-2":[R("In one go","עקירה והנחה","אויף איין מאל"),s102],"10-4":[R("Front or behind","לפניו ולאחריו","פון פארנט און פון הינטן"),s104]},"shabbos");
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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const REPL=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const f={fig:{t:a[0],svg:a[1]}};const i=s.findIndex(v=>v&&v.fig);if(i>=0)s[i]=f;else s.push(f)})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(130,li),yy+19,r[0],li,cc,28,13)+TXT(X(360,li),yy+19,r[1],li,"#37474f",34,13)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
const WAVE=(x,y,w)=>`<rect x="${x}" y="${y}" width="${w}" height="30" fill="#90caf9" stroke="#1e88e5"/>`;
// 11:1
function s111b(li){let h=TTL(R("Throwing between domains","הזורק מרשות לרשות","ווארפן פון רשות צו רשות"),li);
 const a=X(30,li,120),m=X(200,li,120),b=X(370,li,120);
 h+=`<rect x="${a}" y="56" width="120" height="60" fill="#e3f2fd" stroke="${BL}"/><rect x="${m}" y="56" width="120" height="60" fill="#fff3e0" stroke="${GD}"/><rect x="${b}" y="56" width="120" height="60" fill="#e3f2fd" stroke="${BL}"/>`;
 h+=TXT(a+60,92,R("private","רשות היחיד","רשות היחיד"),li,BL,14,11)+TXT(m+60,92,R("public","רשות הרבים","רשות הרבים"),li,GD,14,11)+TXT(b+60,92,R("private","רשות היחיד","רשות היחיד"),li,BL,14,11);
 h+=`<path d="M${X(90,li)} 70 Q260 20 ${X(430,li)} 70" fill="none" stroke="${RD}" stroke-width="2" stroke-dasharray="5 4"/>`;
 h+=ROW(128,R("Private → public, or public → private → chayav","מרשות היחיד לרשות הרבים – חייב","פון רשות היחיד צו רשות הרבים, אדער פארקערט: חייב"),li,RD);
 h+=TXT(260,180,R("From private to private, over the public domain?","מרשות היחיד לרשות היחיד ורשות הרבים באמצע?","פון רשות היחיד צו רשות היחיד, איבער רשות הרבים?"),li,BL,60);
 h+=PAIR(190,R("Rabbi Akiva","רבי עקיבא","רבי עקיבא"),R("chayav – as if it rested in the air","קלוטה כמי שהונחה – חייב","חייב – ווי עס וואלט געלעגן אין גאס"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("exempt","פוטרין","פטור"),G,li);
 return SV(h,252)}
// 11:4
function s114(li){let h=TTL(R("Throwing 4 amos into water","הזורק בים ארבע אמות","ווארפן 4 אמות אין וואסער"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,52,236,110,G,.05,12)+WAVE(a+30,72,176)+TXT(a+118,128,R("the sea – a karmelis","בים – כרמלית","דער ים – א כרמלית"),li,"#37474f",30,11)+TXT(a+118,148,R("exempt","פטור","פטור"),li,G,30,11);
 h+=BOX(b,52,236,110,RD,.05,12)+`<rect x="${b+30}" y="84" width="176" height="14" fill="#90caf9" stroke="#1e88e5"/>`+TXT(b+118,78,R("people walk through it","רבים מהלכין בו","מענטשן גייען דארט דורך"),li,"#607d8b",30,11)+TXT(b+118,128,R("a puddle under 10 deep","רקק מים פחות מעשרה","וואסער ווייניגער ווי 10 טפחים טיף"),li,"#37474f",30,11)+TXT(b+118,148,R("chayav – public domain","חייב – רשות הרבים","חייב – רשות הרבים"),li,RD,30,11);
 return SV(h,174)}
// 11:5
function s115(li){let h=TTL(R("Sea, land and ships","מן הים ליבשה","ים, יבשה און שיפן"),li);
 h+=ROW(52,R("Throwing sea ↔ land, sea ↔ ship, ship → ship → exempt (karmelis)","מן הים ליבשה ומן היבשה לים... פטור","ווארפן צווישן ים און יבשה, ים און שיף, שיף און שיף: פטור"),li,GR);
 const SHIP=(x,y)=>`<path d="M${x-50} ${y} h100 l-14 20 h-72Z" fill="#a1887f" stroke="#5d4037"/>`;
 h+=WAVE(18,130,484);
 const a=X(30,li,220),b=X(270,li,220);
 h+=SHIP(a+60,118)+SHIP(a+160,118)+`<line x1="${a+100}" y1="124" x2="${a+120}" y2="124" stroke="${G}" stroke-width="4"/>`+TXT(a+110,182,R("tied together – may carry ✓","קשורות זו בזו – מטלטלין ✓","צוזאמגעבונדענע שיפן – מ׳מעג ✓"),li,G,30,11);
 h+=SHIP(b+60,118)+SHIP(b+165,118)+TXT(b+112,182,R("not tied – even touching ✗","אינן קשורות – אין מטלטלין ✗","נישט געבונדן, אפילו נאענט – אסור ✗"),li,RD,30,11);
 h+=ROW(196,R("Then: carry from one to the other","מטלטלין מזו לזו","ווען געבונדן: מ׳מעג טראגן פון איין שיף צו דער צווייטער"),li,BL);
 return SV(h,238)}
// 11:6
function s116(li){let h=TTL(R("A chatas only when it was all a mistake","הזורק ונזכר","חייב א חטאת נאר ווען אלעס איז געווען בשוגג"),li);
 h+=ROW(52,R("The whole act – start to end – must be by mistake","תחילתו וסופו בשגגה","דער אנהייב און דער סוף מוזן ביידע זיין בשוגג"),li,BL);
 h+=LIST(92,[[R("remembered after throwing","נזכר לאחר שיצתה מידו","דערמאנט פאר עס פאלט"),R("caught or burned on the way → exempt","קלטה אחר או נשרפה – פטור","עס איז געכאפט אדער פארברענט: פטור"),G],[R("mistake, then on purpose","שגגה ולבסוף זדון","בשוגג, דערנאך במזיד"),R("exempt","פטור","פטור"),G],[R("on purpose, then mistake","זדון ולבסוף שגגה","במזיד, דערנאך בשוגג"),R("exempt","פטור","פטור"),G]],li,G);
 return SV(h,186)}
// 12:1
function s121(li){let h=TTL(R("Building and finishing – any amount","הבונה כמה יבנה","בויען און פארטיג מאכן – חייב אויף סיי וויפיל"),li);
 h+=LIST(52,[[R("building","הבונה","בויען"),R("any amount","כל שהוא","סיי וויפיל")],[R("chiseling a stone","המסתת","האקן א שטיין"),R("shaping it to fit","כל שהוא","ער זאל פאסן צום בויען")],[R("final hammer blow","המכה בפטיש","דער לעצטער קלאפ מיטן האמער"),R("finishing a vessel","גמר מלאכה","דערמיט ווערט א כלי פארטיג")],[R("drilling","הקודח","מאכן א לאך"),R("any hole","כל שהוא","סיי וועלכער לאך")]],li,BL);
 h+=ROW(176,R("The rule: any melacha whose result lasts → chayav","זה הכלל: כל העושה מלאכה ומלאכתו מתקיימת – חייב","דער כלל: א מלאכה וואס בלייבט באשטיין – חייב"),li,G);
 h+=PAIR(214,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("striking the anvil – not chayav","המכה בקורנס על הסדן – פטור","קלאפן אויפן סדן (אייזן) – פטור"),G,R("Rabban Shimon ben Gamliel","רבן שמעון בן גמליאל","רבן שמעון בן גמליאל"),R("chayav – it prepares the work","חייב – מתקן מלאכה","חייב – עס העלפט צו דער ארבעט"),GR,li);
 return SV(h,276)}
// 12:2
function s122(li){let h=TTL(R("Field work and gathering","החורש כל שהוא","ארבעטן אין פעלד, און זאמלען האלץ און גראז"),li);
 h+=ROW(52,R("Plowing, weeding, cutting dry branches, pruning → any amount","החורש, המנכש, המקרסם, המזרד – כל שהוא","אקערן, אויסרייסן גראז, אפשניידן צווייגן: חייב סיי וויפיל"),li,RD);
 const W=[160,162,162],hd=[R("","",""),R("to improve the field","לתקן הקרקע","צו פאררעכטן דאס פעלד"),R("for use","להנאה","צו ניצן עס")];
 const rows=[[R("wood","עצים","האלץ"),R("any amount","כל שהוא","סיי וויפיל"),R("to cook the lightest egg","כדי לבשל ביצה קלה","גענוג צו קאכן אן איי")],[R("grass","עשבים","גראז"),R("any amount","כל שהוא","סיי וויפיל"),R("a kid's mouthful","כמלא פי גדי","גענוג פאר א ציגעלע׳ס מויל")]];
 let y=94;[hd,...rows].forEach((r,i)=>{let x=18;r.forEach((c,j)=>{const xx=li?520-x-W[j]:x;h+=`<rect x="${xx}" y="${y}" width="${W[j]}" height="30" fill="${i==0?"#e8eaf6":"#fff"}" stroke="#90a4ae"/>`+TXT(xx+W[j]/2,y+20,c,li,i==0?BL:(j==0?GD:"#37474f"),W[j]/6.8,11);x+=W[j]});y+=30});
 return SV(h,196)}
// 12:4
function s124(li){let h=TTL(R("Writing two letters","הכותב שתי אותיות","שרייבן צוויי אותיות"),li);
 h+=ROW(52,R("Two letters in one lapse → chayav","שתי אותיות בהעלם אחד – חייב","צוויי אותיות, און ער האט זיך נישט דערמאנט אינצווישן: חייב"),li,RD);
 h+=LIST(92,[[R("any lasting ink or dye","בכל דבר הרושם","מיט יעדע פארב וואס בלייבט"),R("lasting writing","כתב המתקיים","דאס כתב בלייבט")],[R("two walls of a corner","בשני כתלים בקרן זוית","צוויי ווענט אין א ווינקל"),R("read together","נקראין כאחד","מ׳ליינט עס צוזאמען")],[R("two ledger pages","שני לוחי פנקס","צוויי בלעטער פון א פנקס"),R("read together","נקראין זה עם זה","מ׳ליינט עס צוזאמען")]],li,BL);
 h+=Q(196,R("Scratching letters into one's skin?","המסרט על בשרו?","אריינקריצן אותיות אין זיין הויט?"),li);
 h+=PAIR(206,R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),R("chayav a chatas","מחייב חטאת","חייב א חטאת"),GR,R("Rabbi Yehoshua ✓","רבי יהושע ✓","רבי יהושע ✓"),R("exempt","פוטר","פטור"),G,li);
 return SV(h,268)}
// 12:5
function s125(li){let h=TTL(R("When writing is exempt","פטור","ווען איז מען פטור אויף שרייבן?"),li);
 h+=LIST(52,[[R("liquids, fruit juice, dust","במשקין, במי פירות, באבק","מיט געטראנקען, זאפט, שטויב"),R("doesn't last","אינו מתקיים","עס בלייבט נישט")],[R("back of the hand, foot, mouth","לאחר ידו, ברגלו, בפיו","מיט פארקערטער האנט, פוס, מויל"),R("unusual way","כלאחר יד","נישט ווי מ׳שרייבט געווענליך")],[R("writing over writing","כתב על גבי כתב","שרייבן איבער א כתב"),R("not new letters","אינו כותב","עס זענען נישט קיין נייע אותיות")],[R("meant a chet, wrote two zayins","נתכוון לכתוב חי״ת וכתב שני זייני״ן","געמיינט ח׳, געשריבן צוויי ז׳"),R("not what he meant","פטור","עס איז נישט וואס ער האט געמיינט")],[R("not read together","אינן נקראין זה עם זה","מ׳ליינט עס נישט צוזאמען"),R("exempt","פטור","פטור")]],li,G);
 h+=Q(214,R("One letter as an abbreviation?","אות אחת נוטריקון?","איין אות פאר א ראשי תיבות – חייב?"),li);
 h+=PAIR(224,R("Rabbi Yehoshua ben Beseira","רבי יהושע בן בתירא","רבי יהושע בן בתירא"),R("chayav","מחייב","חייב"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("exempt – not two letters","פוטרין","פטור – נישט צוויי אותיות"),G,li);
 return SV(h,286)}
REPL({"11-1":[R("Between domains","מרשות לרשות","פון רשות צו רשות"),s111b],"11-4":[R("Into water","בים","ווארפן אין וואסער"),s114],"11-5":[R("Ships","ספינות","שיפן"),s115],"11-6":[R("All a mistake","שגגה","געווארפן בשוגג"),s116],"12-1":[R("Building","הבונה","בויען"),s121],"12-2":[R("Field work","החורש","ארבעט אין פעלד"),s122],"12-4":[R("Two letters","שתי אותיות","צוויי אותיות"),s124],"12-5":[R("Exempt writing","פטור","פטור"),s125]},"shabbos");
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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const REPL=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const f={fig:{t:a[0],svg:a[1]}};const i=s.findIndex(v=>v&&v.fig);if(i>=0)s[i]=f;else s.push(f)})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const TRIO=(y,arr,li)=>{let h="";arr.forEach((r,i)=>{const x=X(18+i*164,li,156);h+=BOX(x,y,156,50,r[2],.05,8)+TXT(x+78,y+20,r[0],li,r[2],20,11)+TXT(x+78,y+38,r[1],li,"#37474f",21,11)});return h};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(130,li),yy+19,r[0],li,cc,28,13)+TXT(X(360,li),yy+19,r[1],li,"#37474f",34,13)});return h};
const SUN=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="12" fill="${c||"#ffca28"}" stroke="#f57f17"/>`;
const DEER=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="22" ry="11" fill="#bc8f6a" stroke="#6d4c41"/><circle cx="${x+22}" cy="${y-12}" r="7" fill="#bc8f6a" stroke="#6d4c41"/><path d="M${x+20} ${y-19} l-4 -8 M${x+25} ${y-19} l4 -8" stroke="#6d4c41" stroke-width="2"/><line x1="${x-12}" y1="${y+9}" x2="${x-12}" y2="${y+22}" stroke="#6d4c41" stroke-width="3"/><line x1="${x+12}" y1="${y+9}" x2="${x+12}" y2="${y+22}" stroke="#6d4c41" stroke-width="3"/>`;
// 12:6
function s126(li){let h=TTL(R("One letter in the morning, one later","כתב אות אחת שחרית","איין אות אינדערפרי, און איינס נאכמיטאג"),li);
 h+=SUN(X(70,li),86,"#ffe082")+TXT(X(70,li),116,R("morning","שחרית","אינדערפרי"),li,GD,10,11)+SUN(X(450,li),86,"#ffb74d")+TXT(X(450,li),116,R("afternoon","בין הערבים","נאכמיטאג"),li,GD,12,11);
 h+=TXT(260,82,R("he remembered in between","ונזכר בינתיים","ער האט זיך דערמאנט אינצווישן"),li,RD,30,11)+TXT(260,104,R("– two lapses –","שתי העלמות","און ווידער פארגעסן"),li,"#607d8b",30,11);
 h+=PAIR(128,R("Rabban Gamliel","רבן גמליאל","רבן גמליאל"),R("chayav","מחייב","חייב"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("exempt","פוטרין","פטור"),G,li);
 return SV(h,190)}
// 13:1
function s131(li){let h=TTL(R("Weaving – how many threads?","האורג שלשה חוטין","וועבן – וויפיל פעדעם?"),li);
 for(let i=0;i<9;i++)h+=`<line x1="${170+i*22}" y1="56" x2="${170+i*22}" y2="110" stroke="#90a4ae" stroke-width="2"/>`;
 [0,1].forEach(j=>h+=`<path d="M160 ${74+j*14} ${[...Array(9)].map((_,i)=>`L${170+i*22} ${74+j*14+((i+j)%2?5:-5)}`).join(" ")} L360 ${74+j*14}" fill="none" stroke="${BL}" stroke-width="3"/>`);
 h+=PAIR(124,R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),R("three at the start; one when adding","שלשה בתחלה, ועל האריג אחד","דריי ביים אנהייב; שפעטער איינס"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("two – at the start or the end","בין בתחלה בין בסוף – שני חוטין","אלעמאל צוויי פעדעם"),G,li);
 return SV(h,186)}
// 13:2
function s132(li){let h=TTL(R("Loops, stitches, tearing","העושה שני בתי נירין","מאכן שלייפלעך, נייען, רייסן"),li);
 h+=TRIO(52,[[R("making loops","העושה בתי נירין","מאכן שלייפלעך צום וועבן"),R("two loops","שני בתי נירין","צוויי שלייפלעך"),BL],[R("sewing","התופר","נייען"),R("two stitches","שתי תפירות","צוויי שטעך"),BL],[R("tearing to sew","הקורע על מנת לתפור","רייסן כדי צו נייען"),R("enough for two stitches","שתי תפירות","פאר צוויי שטעך"),BL]],li);
 h+=TXT(260,128,R("loops on a loom, a sieve or a basket","בנירין, בקירוס, בנפה, בכברה ובסל","ביי א מאשין פון וועבן, א געפלאכטענע דעקע פון שטרוי, א זיפ אדער א קארב"),li,"#607d8b",60,11);
 return SV(h,140)}
// 13:3
function s133(li){let h=TTL(R("Only ruining is not a melacha","כל המקלקלין פטורין","ווער עס מאכט נאר קאליע איז פטור"),li);
 h+=LIST(52,[[R("only ruining","מקלקל","נאר קאליע מאכן"),R("exempt","פטור","פטור"),G],[R("ruining in order to fix","מקלקל על מנת לתקן","קאליע מאכן כדי צו פאררעכטן"),R("chayav – shiur like fixing","חייב – שיעורו כמתקן","חייב – דער שיעור ווי ביי פאררעכטן"),RD],[R("tearing as a mitzvah","הקורע בחמתו ועל מתו","רייסן קריעה ווען ער מוז"),R("chayav – it counts as fixing","חייב – מתקן הוא","חייב – עס איז ווי פאררעכטן"),RD]],li,BL);
 h+=ROW(146,R("Bartenura: tearing in anger is chayav – it calms him","הקורע בחמתו חייב – מתקן הוא אצל יצרו","ברטנורא: רייסן פון כעס איז חייב – עס שטילט אים דעם כעס"),li,GD);
 return SV(h,188)}
// 13:4
function s134(li){let h=TTL(R("Shiur – measured by finger-spans","מלא הסיט כפול","דער שיעור – מ׳מעסט מיט די פינגער"),li);
 const HANDX=X(80,li);h+=`<path d="M${HANDX-16} 110 v-40 q0 -6 6 -6 q6 0 6 6 v30 M${HANDX-4} 100 v-44 q0 -6 6 -6 q6 0 6 6 v44" fill="#ffe0b2" stroke="#8d6e63" stroke-width="2"/><path d="M${HANDX-10} 60 Q${HANDX} 40 ${HANDX+8} 52" fill="none" stroke="${RD}" stroke-width="2" stroke-dasharray="3 2"/>`+TXT(HANDX,132,R("one “sit”","סיט","ווי גרויס איז א ״סיט״"),li,RD,12,11);
 const a=X(150,li,352);h+=BOX(a,56,352,40,BL,.05,8)+TXT(a+176,74,R("whitening, combing, dyeing, spinning","המלבן, המנפץ, הצובע, הטווה","אויסוואשן, קעמען, פארבן, מאכן פעדעם"),li,BL,46,11)+TXT(a+176,90,R("a double sit","מלא הסיט כפול","א טאפלטער סיט"),li,"#37474f",46,11);
 h+=BOX(a,104,352,40,BL,.05,8)+TXT(a+176,122,R("weaving two threads","האורג שני חוטין","וועבן מיט צוויי פעדעם"),li,BL,46,11)+TXT(a+176,138,R("one sit","מלא הסיט","איין סיט"),li,"#37474f",46,11);
 h+=TXT(260,170,R("sit = the gap between index and middle finger","סיט – בין אצבע לאמה","א סיט – ווי ווייט מ׳קען אויסשפרייטן צוויי פינגער"),li,"#607d8b",66,11);
 return SV(h,182)}
// 13:5
function s135(li){let h=TTL(R("When is it “trapped”?","הצד צפור למגדל","ווען רופט זיך א חיה ״געכאפט״?"),li);
 h+=DEER(X(60,li),96);h+=`<rect x="${X(120,li)-14}" y="74" width="28" height="40" fill="none" stroke="#6d4c41" stroke-width="2"/>`;
 const a=X(150,li,352);h+=BOX(a,56,352,56,BL,.05,10)+TXT(a+176,78,R("Put where it no longer needs catching","למקום שאינו מחוסר צידה","ווען מ׳דארף זי מער נישט כאפן: חייב"),li,BL,46,11)+TXT(a+176,98,R("→ chayav; still needs catching → exempt","חייב; מחוסר צידה – פטור","דארף מען זי נאך כאפן: פטור"),li,"#37474f",46,11);
 h+=LIST(124,[[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("bird – cage; deer – house","צפור למגדל, צבי לבית","פויגל אין א קאסטן; הירש אין הויז"),GR],[R("Chachamim","חכמים","חכמים"),R("a deer – a yard too","צבי לגינה ולחצר","א הירש אויך אין א הויף"),GR],[R("Rabban Shimon ben Gamliel ✓","רבן שמעון בן גמליאל ✓","רבן שמעון בן גמליאל ✓"),R("only a small enclosure","לא כל הביברין שוין","נאר וואו מ׳קען זי גרינג כאפן"),G]],li,GR);
 return SV(h,218)}
// 13:6
function s136(li){let h=TTL(R("A deer walked in – who locked the door?","צבי שנכנס לבית","א הירש איז אריין אין הויז – ווער האט פארשלאסן די טיר?"),li);
 h+=DEER(X(80,li),94)+`<rect x="${X(130,li)-4}" y="64" width="8" height="54" fill="#6d4c41"/>`;
 const a=X(170,li,332);h+=BOX(a,56,332,30,RD,.05,8)+TXT(a+166,76,R("one person locked it → chayav","נעל אחד בפניו – חייב","איינער האט פארשלאסן: חייב"),li,RD,44,11);
 h+=BOX(a,92,332,30,G,.05,8)+TXT(a+166,112,R("two – though one could have → both exempt","נעלו שנים – פטורין","צוויי, ווען איינער אליין האט געקענט: פטור"),li,G,44,11);
 h+=TXT(260,148,R("One couldn't alone – two locked together:","לא יכול אחד לנעול – ונעלו שנים:","איינער אליין האט נישט געקענט, האבן צוויי פארשלאסן:"),li,BL,62);
 h+=PAIR(158,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("both chayav","חייבין","ביידע חייב"),G,R("Rabbi Shimon","רבי שמעון","רבי שמעון"),R("exempt","פוטר","פטור"),GR,li);
 return SV(h,220)}
// 13:7
function s137(li){let h=TTL(R("Two sat in the doorway","ישב האחד על הפתח","א הירש אין הויז – צוויי זיצן אין דער טיר"),li);
 h+=LIST(52,[[R("1st didn't fill it; 2nd did","לא מילאהו, וישב השני ומילאהו","דער צווייטער פארשטעלט די טיר"),R("the second is chayav","השני חייב","דער צווייטער איז חייב"),RD],[R("1st filled it; 2nd sat beside","ישב הראשון ומילאהו, ובא השני","דער ערשטער פארשטעלט שוין"),R("1st chayav; 2nd exempt","הראשון חייב והשני פטור","ערשטער חייב; צווייטער פטור"),RD]],li,BL);
 h+=ROW(120,R("Like locking your house to guard it – the deer was already guarded","דומה לנועל את ביתו לשמרו, ונמצא צבי שמור בתוכו","ווי איינער פארשליסט זיין הויז, און א הירש איז שוין געהיט"),li,G);
 return SV(h,162)}
REPL({"12-6":[R("Two lapses","שתי העלמות","צוויי מאל פארגעסן"),s126],"13-1":[R("Weaving","האורג","וועבן"),s131],"13-2":[R("Loops and stitches","נירין ותפירות","שלייפלעך און שטעך"),s132],"13-3":[R("Ruining","מקלקל","קאליע מאכן"),s133],"13-4":[R("Finger-spans","הסיט","מעסטן מיט די פינגער"),s134],"13-5":[R("Trapping","הצד","כאפן"),s135],"13-6":[R("Locking the door","נעל","פארמאכן די טיר"),s136],"13-7":[R("In the doorway","על הפתח","זיצן אין דער טיר"),s137]},"shabbos");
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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const REPL=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const f={fig:{t:a[0],svg:a[1]}};const i=s.findIndex(v=>v&&v.fig);if(i>=0)s[i]=f;else s.push(f)})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(130,li),yy+19,r[0],li,cc,28,13)+TXT(X(360,li),yy+19,r[1],li,"#37474f",34,13)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
const GRID=(y,W,rows,li)=>{let h="";rows.forEach((r,i)=>{let x=18;r.forEach((c,j)=>{const xx=li?520-x-W[j]:x;const isS=typeof c==="string";const col=isS?(c.indexOf("✓")>=0?G:c.indexOf("✗")>=0?RD:"#37474f"):(i==0?BL:j==0?GD:"#37474f");h+=`<rect x="${xx}" y="${y+i*30}" width="${W[j]}" height="30" fill="${i==0?"#e8eaf6":"#fff"}" stroke="#90a4ae"/>`+(isS?T(xx+W[j]/2,y+i*30+20,c,{fs:13,c:col,fw:800}):TXT(xx+W[j]/2,y+i*30+20,c,li,col,W[j]/6.8,11));x+=W[j]});});return h};
// 14:1
function s141(li){let h=TTL(R("Trapping and wounding creatures","שמונה שרצים","כאפן אדער מאכן א וואונד ביי שרצים און בהמות"),li);
 h+=GRID(52,[180,152,152],[[R("","",""),R("trapping","צידה","כאפן"),R("wounding","חובל","מאכן א וואונד")],[R("the 8 sheratzim","שמונה שרצים","די 8 שרצים"),R("chayav","חייב","חייב"),R("chayav – they have skin","חייב – יש להן עור","חייב – זיי האבן הויט")],[R("other creeping things","שאר שקצים ורמשים","אנדערע שרצים"),R("only if needed","לצורך – חייב","חייב נאר פאר א צורך"),R("exempt","פטור","פטור")],[R("animal already his","בהמה ועוף ברשותו","א חיה וואס איז שוין זיינע"),R("exempt – caught","פטור","פטור – זי איז שוין געכאפט"),R("chayav","חייב","חייב")]],li);
 return SV(h,180)}
// 14:2
function s142(li){let h=TTL(R("Making salt water on Shabbos","אין עושין הילמי","מאכן זאלץ וואסער אום שבת"),li);
 h+=PAIR(52,R("Strong brine (himli)","הילמי","שטארקע זאלץ וואסער"),R("✗ – like tanning","✗ – כמעבד","✗ – ווי מ׳מאכט לעדער"),RD,R("Ordinary salt water","מי מלח","א ביסל זאלץ וואסער"),R("to dip bread ✓","לטבל בה פיתו ✓","איינצוטונקען ברויט ✓"),G,li);
 h+=Q(124,R("A little salt water – is that himli too?","מעט מי מלח – הילמי?","א ביסל זאלץ וואסער – אויך אסור?"),li);
 h+=PAIR(134,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("a little is allowed","מעט – מותר","א ביסל איז מותר"),G,R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("himli – a lot or a little","בין מרובין בין מועטין","אויך א ביסל איז אסור"),GR,li);
 h+=ROW(196,R("The permitted way: oil into the water or the salt first","נותן שמן לתוך המים או לתוך המלח","דער היתר: מ׳לייגט ערשט אריין בוימל אין וואסער אדער אין זאלץ"),li,BL);
 return SV(h,238)}
// 14:3
function s143(li){let h=TTL(R("Medicine on Shabbos – food is fine","אין אוכלין אזוביון","רפואה אום שבת – וואס געזונטע עסן, מעג מען"),li);
 h+=ROW(52,R("Chazal forbade medicine – lest he grind herbs","גזירה משום שחיקת סממנים","די חכמים האבן געאסר׳ט רפואה, מ׳זאל נישט מאלן קרייטעכצער"),li,RD);
 h+=LIST(92,[[R("Greek hyssop – only the sick eat it","אזוביון – אינו מאכל בריאים","אזוב יון – נאר א רפואה"),R("✗","✗","✗"),RD],[R("foods healthy people eat too","יועזר, אבוב רועה","וואס אויך געזונטע עסן"),R("✓","✓","✓"),G],[R("any food or drink, even to heal","כל האוכלין… לרפואה","יעדער מאכל, פאר א רפואה"),R("✓","✓","✓"),G],[R("palm water for jaundice","מי דקלים לירקון","מי דקלים, נאר א רפואה"),R("✗","✗","✗"),RD]],li,BL);
 return SV(h,216)}
// 14:4
function s144(li){let h=TTL(R("Only the normal way – not obvious medicine","החושש בשיניו","נאר ווי געווענליך – עס זאל נישט אויסזען ווי א רפואה"),li);
 h+=GRID(52,[120,182,182],[[R("","",""),R("✗ forbidden","✗ אסור","✗ אסור"),R("✓ allowed","✓ מותר","✓ מותר")],[R("toothache","החושש בשיניו","ציינווייטיק"),R("sip vinegar, spit it out","לא יגמע בהן את החומץ","נעמען עסיג און אויסשפייען"),R("dip food in vinegar as usual","מטבל כדרכו","איינטונקען עסן אין עסיג")],[R("backache","החושש במתניו","רוקנווייטיק"),R("rub with wine or rose oil","יין, חומץ, שמן ורד","שמירן מיט וויין אדער שמן ורד"),R("rub with plain oil","סך שמן","שמירן מיט פשוט בוימל")]],li);
 h+=Q(160,R("Princes may use rose oil – who is a prince?","בני מלכים סכין שמן ורד","קעניגס קינדער מעגן שמן ורד (אויל פון רויזן) – ווער איז דאס?"),li);
 h+=PAIR(170,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("only real princes","בני מלכים","נאר אמת׳ע קעניגס קינדער"),G,R("Rabbi Shimon","רבי שמעון","רבי שמעון"),R("all Yisrael are princes","כל ישראל בני מלכים הם","אלע אידן זענען בני מלכים"),GR,li);
 return SV(h,232)}
// 15:1
function s151(li){let h=TTL(R("A permanent knot","קשר של קיימא","א שטענדיגער קנופ"),li);
 const KN=(x,y)=>`<path d="M${x-30} ${y} q15 -20 30 0 t30 0" fill="none" stroke="#6d4c41" stroke-width="4"/><circle cx="${x}" cy="${y}" r="7" fill="#8d6e63"/>`;
 h+=KN(X(80,li),90);const a=X(150,li,352);h+=BOX(a,56,352,56,RD,.05,10)+TXT(a+176,78,R("camel-drivers' and sailors' knots","קשר הגמלין וקשר הספנין","די קניפ פון קעמל טרייבער און שיפלייט"),li,RD,46,11)+TXT(a+176,98,R("tying or untying → chayav","הקושר והמתיר – חייב","צובינדן אדער אויפבינדן – חייב"),li,"#37474f",46,11);
 h+=Q(140,R("A knot he can untie with one hand?","קשר שהוא יכול להתירו באחת מידיו?","א קנופ וואס מ׳קען אויפבינדן מיט איין האנט?"),li);
 h+=PAIR(150,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("chayav – if it's permanent","חייב – אם של קיימא","חייב, אויב ער איז שטענדיג"),G,R("Rabbi Meir","רבי מאיר","רבי מאיר"),R("exempt","פטור","פטור"),GR,li);
 return SV(h,212)}
// 15:2
function s152(li){let h=TTL(R("Knots untied every day – permitted","יש קשרים שאין חייבין עליהן","קניפ וואס מ׳בינדט אויף יעדן טאג – מותר"),li);
 h+=LIST(52,[[R("garment opening","חפת חלוק","די עפענונג פון א בגד"),R("✓","✓","✓"),G],[R("hairnet strings, a belt","חוטי סבכה ופסקיא","שנירלעך, א גארטל"),R("✓","✓","✓"),G],[R("shoe and sandal straps","רצועות מנעל וסנדל","רימענס פון שיך"),R("✓","✓","✓"),G],[R("wine and oil skins","נודות יין ושמן","זעק פון וויין און בוימל"),R("✓","✓","✓"),G],[R("a rope in front of an animal","קושרין לפני בהמה","א שטריק פאר א בהמה"),R("✓ (halacha)","✓ וכן הלכה","✓ (הלכה)"),G]],li,G);
 h+=Q(222,R("A bucket over a well – with a rope?","קושרין דלי בחבל?","צובינדן אן עמער איבערן ברונעם מיט א שטריק?"),li);
 h+=PAIR(232,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("not with a rope – he may leave it","לא בחבל","נאר מיט א גארטל"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("permitted","מתיר","מותר"),GR,li);
 return SV(h,294)}
// 15:3
function s153(li){let h=TTL(R("Folding clothes and making beds","מקפלין את הכלים","צוזאמלייגן קליידער און אויסבעטן די בעטן"),li);
 h+=PAIR(52,R("Friday night – for Shabbos","מלילי שבת לשבת","פרייטאג צונאכטס – פאר שבת"),R("✓ – even four or five times","✓ – אפילו ארבעה וחמשה פעמים","✓ – אפילו 4־5 מאל"),G,R("Shabbos – for after Shabbos","משבת למוצאי שבת","אום שבת – פאר מוצאי שבת"),R("✗ – no preparing for weekday","✗ – אין מכינין","✗ – מ׳גרייט נישט צו פאר וואכנטאג"),RD,li);
 h+=Q(124,R("Yom Kippur next to Shabbos – prepare from one to the other?","יום הכפורים ושבת סמוכין","יום כיפור נעבן שבת – מעג מען צוגרייטן פון איינס פארן אנדערן?"),li);
 h+=PAIR(134,R("Rabbi Yishmael","רבי ישמעאל","רבי ישמעאל"),R("from Yom Kippur for Shabbos – yes","מיום הכפורים לשבת – מותר","פון יום כיפור פאר שבת – יא"),GR,R("Rabbi Akiva ✓","רבי עקיבא ✓","רבי עקיבא ✓"),R("not either way","לא מזה לזה ולא מזה לזה","נישט אזוי און נישט אזוי"),G,li);
 return SV(h,196)}
// 16:1
function s161(li){let h=TTL(R("A fire on Shabbos – saving holy writings","כל כתבי הקודש מצילין","א שריפה אום שבת – ראטעווען ספרים"),li);
 const BK=(x,y)=>`<rect x="${x-14}" y="${y-18}" width="28" height="36" rx="3" fill="#5d4037" stroke="#3e2723"/><rect x="${x-10}" y="${y-14}" width="20" height="4" fill="#ffd54f"/>`;
 h+=BK(X(50,li),88)+BK(X(84,li),88)+FIRE(X(70,li),124);
 const a=X(120,li,382);h+=BOX(a,56,382,64,BL,.05,10)+TXT(a+191,78,R("All holy writings – any language, read or not","כל כתבי הקודש – בין שקורין בהן בין שאין","אלע הייליגע ספרים, אין יעדער שפראך"),li,BL,50,11)+TXT(a+191,102,R("with the case and the tefillin bag – even with money in it","עם תיק הספר ותיק התפילין – אף שיש בתוכן מעות","מיטן טאש, אפילו עס ליגט דערין געלט"),li,"#37474f",50,11);
 h+=Q(146,R("Where may they be carried to?","להיכן מצילין?","וואוהין מעג מען זיי טראגן?"),li);
 h+=PAIR(156,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("a mavoi with 3 walls and a lechi","למבוי שאינו מפולש","א געסל מיט 3 ווענט און א לחי"),G,R("Ben Beseira","בן בתירא","בן בתירא"),R("even without a lechi","אף למפולש","אפילו אן א לחי"),GR,li);
 return SV(h,218)}
REPL({"14-1":[R("Trapping and wounding","צידה וחבלה","כאפן און מאכן א וואונד"),s141],"14-2":[R("Salt water","מי מלח","זאלץ וואסער"),s142],"14-3":[R("Medicine","רפואה","רפואה"),s143],"14-4":[R("The normal way","כדרכו","נאר ווי געווענליך"),s144],"15-1":[R("A permanent knot","קשר של קיימא","א שטענדיגער קנופ"),s151],"15-2":[R("Daily knots","קשרים","וועלכע קניפ מעג מען"),s152],"15-3":[R("Folding and beds","מקפלין","צוזאמלייגן"),s153],"16-1":[R("Saving sefarim","מצילין","ראטעווען ספרים"),s161]},"shabbos");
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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const REPL=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const f={fig:{t:a[0],svg:a[1]}};const i=s.findIndex(v=>v&&v.fig);if(i>=0)s[i]=f;else s.push(f)})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const TRIO=(y,arr,li)=>{let h="";arr.forEach((r,i)=>{const x=X(18+i*164,li,156);h+=BOX(x,y,156,50,r[2],.05,8)+TXT(x+78,y+20,r[0],li,r[2],20,11)+TXT(x+78,y+38,r[1],li,"#37474f",21,11)});return h};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(130,li),yy+19,r[0],li,cc,28,13)+TXT(X(360,li),yy+19,r[1],li,"#37474f",34,13)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
const GRID=(y,W,rows,li)=>{let h="";rows.forEach((r,i)=>{let x=18;r.forEach((c,j)=>{const xx=li?520-x-W[j]:x;const isS=typeof c==="string";const col=isS?(c.indexOf("✓")>=0?G:c.indexOf("✗")>=0?RD:"#37474f"):(i==0?BL:j==0?GD:"#37474f");h+=`<rect x="${xx}" y="${y+i*30}" width="${W[j]}" height="30" fill="${i==0?"#e8eaf6":"#fff"}" stroke="#90a4ae"/>`+(isS?T(xx+W[j]/2,y+i*30+20,c,{fs:13,c:col,fw:800}):TXT(xx+W[j]/2,y+i*30+20,c,li,col,W[j]/6.8,11));x+=W[j]});});return h};
// 16:2
function s162(li){let h=TTL(R("A fire – how much food may he save?","מצילין מזון שלש סעודות","א שריפה – וויפיל עסן מעג מען ראטעווען?"),li);
 h+=ROW(52,R("Only what's needed for the rest of Shabbos – so he won't put out the fire","שמא יבוא לכבות","נאר וואס מ׳דארף נאך אום שבת – אנדערש וועט ער קומען לעשן"),li,RD);
 h+=TRIO(92,[[R("fire on Friday night","נפלה דליקה בלילי שבת","א שריפה פרייטאג צונאכטס"),R("3 meals","שלש סעודות","3 סעודות"),BL],[R("in the morning","בשחרית","אינדערפרי"),R("2 meals","שתי סעודות","2 סעודות"),BL],[R("in the afternoon","במנחה","נאכמיטאג"),R("1 meal","סעודה אחת","1 סעודה"),BL]],li);
 h+=PAIR(156,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("by what is left of Shabbos","לפי השעה","לויט ווי פיל סעודות עס בלייבט"),G,R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("always three meals","לעולם מצילין שלש","אלעמאל דריי סעודות"),GR,li);
 return SV(h,218)}
// 16:3
function s163(li){let h=TTL(R("Saving in one trip · others save for themselves","מציל סל מלא ככרות","ראטעווען אויף איין מאל · אנדערע ראטעווען פאר זיך"),li);
 h+=LIST(52,[[R("one full basket of loaves","סל מלא ככרות","א פולער קארב ברויט"),R("even 100 meals ✓","אפילו מאה סעודות ✓","אפילו 100 סעודות ✓"),G],[R("a round of figs, a barrel of wine","עיגול של דבילה, חבית של יין","א קיילעך פייגן, א פאס וויין"),R("✓","✓","✓"),G],[R("“Come and save for yourselves”","בואו והצילו לכם","״קומט, ראטעוועט פאר זיך״"),R("each saves three meals","כל אחד שלש סעודות","יעדער ראטעוועט 3 סעודות"),BL]],li,G);
 h+=Q(156,R("Where may it be carried?","להיכן מצילין?","וואוהין טראגט מען?"),li);
 h+=PAIR(166,R("Tanna Kamma","תנא קמא","תנא קמא"),R("to a courtyard with an eruv","לחצר המעורבת","צו א הויף מיט אן עירוב"),GR,R("Ben Beseira","בן בתירא","בן בתירא"),R("even without an eruv","אף לשאינה מעורבת","אפילו אן אן עירוב"),GR,li);
 return SV(h,228)}
// 16:4
function s164(li){let h=TTL(R("Wearing his clothes out of the fire","לובש כל מה שיכול ללבוש","אנטון זיינע קליידער פון דער שריפה"),li);
 h+=ROW(52,R("He may take out vessels there, and wear and wrap himself in what he can","מוציא כלי תשמישו, לובש ועוטף","ער מעג ארויסטראגן כלים, און אנטון קליידער"),li,BL);
 h+=PAIR(92,R("Tanna Kamma","תנא קמא","תנא קמא"),R("as many as he can wear","כל מה שיכול ללבוש","וויפיל ער קען אנטון"),GR,R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("up to eighteen garments","שמונה עשר כלים","נאר 18 קליידער"),GR,li);
 h+=ROW(154,R("He may go back, put on more, and say to others “come save with me”","וחוזר ולובש ומוציא, ואומר לאחרים בואו והצילו עמי","ער מעג אנטון נאכאמאל, און זאגן ״קומט ראטעוועט מיט מיר״"),li,G);
 return SV(h,196)}
// 16:5
function s165(li){let h=TTL(R("Stopping a fire from spreading – not putting it out","עושין מחיצה","אפשטעלן א שריפה – נישט לעשן"),li);
 const cx=X(70,li);h+=`<rect x="${cx-26}" y="70" width="52" height="40" fill="#a1887f" stroke="#5d4037"/>`+FIRE(cx-6,68)+`<path d="M${cx-30} 70 q30 -10 60 0" fill="#d7ccc8" stroke="#8d6e63" stroke-width="2"/>`;
 const a=X(130,li,372);h+=BOX(a,56,372,30,G,.05,8)+TXT(a+186,76,R("a goatskin over a burning chest – it only singes ✓","פורסין עור של גדי על גבי שידה ✓","א הויט פון א ציגעלע אויף א קאסטן וואס ברענט ✓"),li,G,48,11);
 h+=BOX(a,92,372,30,G,.05,8)+TXT(a+186,112,R("a barrier of vessels, full or empty ✓","עושין מחיצה בכל הכלים ✓","מאכן א מחיצה פון כלים, פולע אדער ליידיגע ✓"),li,G,48,11);
 h+=Q(146,R("New clay jugs full of water in the barrier?","כלי חרס חדשים מלאים מים?","נייע ערדענע כלים פול מיט וואסער – מעג מען?"),li);
 h+=PAIR(156,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("permitted","מותר","מותר"),G,R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("forbidden – they burst","אוסר – מפני שמתבקעין","אסור – זיי פלאצן און לעשן"),GR,li);
 return SV(h,218)}
// 16:6
function s166(li){let h=TTL(R("Someone comes to put out the fire","נכרי שבא לכבות","איינער קומט לעשן די שריפה"),li);
 h+=PAIR(52,R("A goy","נכרי","א גוי"),R("we say neither “do” nor “don't”","אין אומרים לו כבה ואל תכבה","מ׳זאגט נישט ״יא״ און נישט ״ניין״"),GD,R("A Jewish child","קטן","א אידיש קינד"),R("we don't let him","אין שומעין לו","מ׳לאזט אים נישט"),RD,li);
 h+=TXT(X(136,li),126,R("his resting is not on us","שאין שביתתו עלינו","מיר זענען נישט אחראי אויף זיין שבת"),li,"#607d8b",30,11)+TXT(X(384,li),126,R("his resting is on us","ששביתתו עלינו","מיר זענען אחראי אויף זיין שבת"),li,"#607d8b",30,11);
 return SV(h,138)}
// 16:7
function s167(li){let h=TTL(R("Covering with a bowl","כופין קערה","צודעקן מיט א שיסל אום שבת"),li);
 h+=TRIO(52,[[R("over a lamp","על גבי הנר","איבער א לאמפ"),R("so the beam won't catch","שלא תאחוז בקורה","דער באלקן זאל נישט אנכאפן"),G],[R("over droppings","על צואה של קטן","איבער צואה"),R("so a child won't get dirty","בשביל קטן","א קינד זאל זיך נישט איינשמוצן"),G],[R("over a scorpion","על עקרב","איבער אן עקרב"),R("so it won't sting","שלא תשוך","עס זאל נישט שטעכן"),G]],li);
 h+=ROW(116,R("Rabban Yochanan ben Zakai: “I fear he is liable for a chatas” (trapping)","חוששני לו מחטאת","רבן יוחנן בן זכאי: ״איך האב מורא ער איז חייב חטאת״"),li,GR);
 h+=ROW(152,R("Bartenura: deadly creatures may be killed right away","ברטנורא: הממיתין ודאי – מותר להרגן מיד","ברטנורא: מזיקים וואס הרג׳ענען זיכער מעג מען באלד הרג׳ענען"),li,BL);
 return SV(h,194)}
// 16:8
function s168(li){let h=TTL(R("A goy did a melacha – may a Yid benefit?","נכרי שהדליק את הנר","א גוי האט געטון א מלאכה – מעג א איד הנאה האבן?"),li);
 h+=GRID(52,[172,156,156],[[R("","",""),R("for himself","בשביל עצמו","פאר זיך"),R("for a Yid","בשביל ישראל","פאר א איד")],[R("lit a lamp","הדליק את הנר","אנגעצונדן א לאמפ"),"✓","✗"],[R("drew water for his animal","מילא מים להשקות","געשעפט וואסער"),"✓","✗"],[R("made a ramp","עשה כבש","געמאכט א שיפוע (פון א שיף)"),"✓","✗"]],li);
 h+=ROW(178,R("Rabban Gamliel and the elders went down a ramp a goy made for himself","מעשה ברבן גמליאל וזקנים שהיו באין בספינה","רבן גמליאל און די זקנים זענען אראפ פון שיף אויף א גוי׳ס שיפוע"),li,BL);
 return SV(h,220)}
REPL({"16-2":[R("Food from a fire","מזון","עסן פון א שריפה"),s162],"16-3":[R("One trip","מציל","ראטעווען אויף איין מאל"),s163],"16-4":[R("Wearing out","לובש","אנטון קליידער"),s164],"16-5":[R("A barrier","מחיצה","אפהאלטן א פייער"),s165],"16-6":[R("Who puts it out","נכרי וקטן","ווער לעשט"),s166],"16-7":[R("A bowl","קערה","איבערקערן א שיסל"),s167],"16-8":[R("A goy's melacha","נכרי","א גוי׳ס מלאכה"),s168]},"shabbos");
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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const REPL=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const f={fig:{t:a[0],svg:a[1]}};const i=s.findIndex(v=>v&&v.fig);if(i>=0)s[i]=f;else s.push(f)})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(130,li),yy+19,r[0],li,cc,28,13)+TXT(X(360,li),yy+19,r[1],li,"#37474f",34,13)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
// 17:1
function s171(li){let h=TTL(R("Vessels and their doors","כל הכלים ניטלין","רירן כלים מיט זייערע טירלעך"),li);
 h+=ROW(52,R("All vessels may be moved – with their doors, even if they came off on Shabbos","כל הכלים ניטלין בשבת ודלתותיהן עמהן – אף על פי שנתפרקו בשבת","כלים מעג מען רירן מיט די טירלעך, אפילו אראפגעפאלענע"),li,G);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,94,236,84,G,.05,10)+`<rect x="${a+30}" y="108" width="50" height="40" fill="#d7a86e" stroke="#6d4c41"/><rect x="${a+84}" y="110" width="8" height="36" fill="#a1887f" transform="rotate(14 ${a+88} 128)"/>`+TXT(a+165,124,R("door of a chest","דלתות שידה","טיר פון א קאסטן"),li,"#37474f",18,11)+TXT(a+165,146,R("may move ✓","ניטלין ✓","מ׳מעג ✓"),li,G,18,11);
 h+=BOX(b,94,236,84,RD,.05,10)+`<path d="M${b+30} 150 v-30 l26 -16 l26 16 v30Z" fill="#bbdefb" stroke="#1565c0"/><rect x="${b+86}" y="112" width="10" height="38" fill="#a1887f" transform="rotate(14 ${b+90} 130)"/>`+TXT(b+165,124,R("door of a house","דלתות הבית","טיר פון א הויז"),li,"#37474f",18,11)+TXT(b+165,146,R("muktzeh ✗","אינן ניטלין ✗","מוקצה ✗"),li,RD,18,11);
 return SV(h,190)}
// 17:2
function s172(li){let h=TTL(R("A work tool used for a permitted need","נוטל אדם קורנס","ניצן א כלי פון ארבעט פאר א זאך וואס מ׳מעג"),li);
 h+=LIST(52,[[R("hammer","קורנס","האמער"),R("to crack nuts","לפצע בו את האגוזים","צו קנאקן ניס")],[R("axe","קורדום","האק"),R("to cut a fig cake","לחתוך את הדבילה","צו שניידן פייגן")],[R("saw","מגירה","זעג"),R("to cut cheese","לגרור בה את הגבינה","צו שניידן קעז")],[R("shovel","מגריפה","שאוול"),R("to scoop dried figs","לגרוף בה את הגרוגרות","צו שעפן טרוקענע פייגן")],[R("winnowing fork","רחת ומזרה","א גאפל"),R("to put food on for a child","ליתן עליה לקטן","צו געבן א קינד עסן")],[R("hand needle","מחט של יד","א נאדל פון נייען"),R("to remove a thorn","ליטול בו את הקוץ","ארויסצונעמען א דארן")]],li,BL);
 return SV(h,236)}
// 17:3
function s173(li){let h=TTL(R("A reed for checking olives","קנה של זיתים","א רער צו זען צי די איילבערטן זענען גרייט"),li);
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,52,236,96,BL,.05,10)+`<line x1="${a+60}" y1="64" x2="${a+60}" y2="136" stroke="#a1887f" stroke-width="6"/><circle cx="${a+60}" cy="66" r="7" fill="#6d4c41"/>`+TXT(a+150,82,R("knot on top","יש קשר בראשו","עס האט א קנופ אויבן"),li,"#37474f",18,11)+TXT(a+150,104,R("a vessel – can become tamei","מקבל טומאה","עס איז א כלי, און קען ווערן טמא"),li,BL,18,11)+TXT(a+150,126,R("may move ✓","ניטל ✓","מ׳מעג ✓"),li,G,18,11);
 h+=BOX(b,52,236,96,GR,.05,10)+`<line x1="${b+60}" y1="64" x2="${b+60}" y2="136" stroke="#a1887f" stroke-width="6"/>`+TXT(b+150,82,R("no knot","אין קשר","עס האט נישט קיין קנופ"),li,"#37474f",18,11)+TXT(b+150,104,R("not a vessel","אינו מקבל טומאה","עס ווערט נישט טמא"),li,GR,18,11)+TXT(b+150,126,R("may move ✓","ניטל ✓","מ׳מעג ✓"),li,G,18,11);
 return SV(h,160)}
// 17:4
function s174(li){let h=TTL(R("Which vessels may be moved?","כל הכלים ניטלין","וועלכע כלים מעג מען רירן?"),li);
 h+=ROW(52,R("Rabbi Yosi: all – except a large saw and a plowshare","רבי יוסי: חוץ מן המסר הגדול ויתד של מחרישה","רבי יוסי: אלע, אחוץ א גרויסע זעג און דאס אייזן פון אקערן"),li,BL);
 h+=Q(104,R("May they be moved for no need at all?","שלא לצורך?","מעג מען רירן אן א צורך?"),li);
 h+=PAIR(114,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("for a need or not","לצורך ושלא לצורך","סיי מיט א צורך, סיי אן א צורך"),G,R("Rabbi Nechemia","רבי נחמיה","רבי נחמיה"),R("only for a need","אלא לצורך","נאר פאר וואס מ׳ניצט עס געווענליך"),GR,li);
 return SV(h,176)}
// 17:5
function s175(li){let h=TTL(R("Broken pieces of a vessel","שברי כלים","צעבראכענע שטיקער פון א כלי"),li);
 h+=ROW(52,R("Pieces may be moved – if they are still good for something","השברים ניטלין – ובלבד שיהו עושין מעין מלאכה","שטיקער מעג מען רירן, אויב זיי טויגן נאך פאר עפעס"),li,BL);
 h+=PAIR(92,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("any use – glass to cover a flask","כל מלאכה – לכסות פי פך","פאר סיי וואס, ווי צוצודעקן א קריגל (פלעשל) (פלעשל)"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("only like its old use","מעין מלאכתן","נאר פאר אן ענליכע ארבעט ווי פריער"),GR,li);
 return SV(h,154)}
// 17:6
function s176(li){let h=TTL(R("Drawing water with a weighted gourd","אבן שבקירויה","שעפן וואסער מיט א קירבעס (פאמפקין) וואס האט א שטיין דערין"),li);
 const GOURD=(x,y,st)=>`<ellipse cx="${x}" cy="${y}" rx="22" ry="26" fill="#c5e1a5" stroke="#558b2f" stroke-width="2"/>`+(st?`<circle cx="${x}" cy="${y+14}" r="7" fill="#90a4ae" stroke="#455a64"/>`:"");
 const a=X(18,li,156),b=X(182,li,156),c=X(346,li,156);
 h+=BOX(a,52,156,120,G,.05,10)+GOURD(a+78,94,1)+TXT(a+78,140,R("stone doesn't fall out","אין נופלת","דער שטיין פאלט נישט"),li,"#37474f",20,11)+TXT(a+78,160,R("part of it ✓","ממלאין בה ✓","ער איז א טייל פונעם כלי ✓"),li,G,20,11);
 h+=BOX(b,52,156,120,RD,.05,10)+GOURD(b+70,94,0)+`<circle cx="${b+116}" cy="112" r="7" fill="#90a4ae" stroke="#455a64"/>`+TXT(b+78,140,R("stone falls out","נופלת","דער שטיין פאלט"),li,"#37474f",20,11)+TXT(b+78,160,R("just a stone ✗","אין ממלאין ✗","ער איז נאר א שטיין ✗"),li,RD,20,11);
 h+=BOX(c,52,156,120,G,.05,10)+`<path d="M${c+50} 110 h44 v-30 q-22 -14 -44 0Z" fill="#b0bec5" stroke="#546e7a"/><path d="M${c+94} 84 q20 -10 30 10" fill="none" stroke="#6d4c41" stroke-width="3"/>`+TXT(c+78,140,R("vine branch on a pitcher","זמורה קשורה בטפיח","א צווייג צוגעבונדן צו א קריגל"),li,"#37474f",20,11)+TXT(c+78,160,R("✓","✓","✓"),li,G,20,11);
 return SV(h,184)}
// 17:7
function s177(li){let h=TTL(R("Closing a window with a shutter","פקק החלון","פארמאכן א פענסטער מיט א ברעט"),li);
 const cx=X(80,li);h+=`<rect x="${cx-36}" y="60" width="72" height="56" fill="#e3f2fd" stroke="#8d6e63" stroke-width="4"/><rect x="${cx-30}" y="66" width="60" height="44" fill="#d7a86e" stroke="#6d4c41"/>`;
 const a=X(150,li,352);h+=BOX(a,60,352,50,BL,.05,10)+TXT(a+176,82,R("Is it like building?","האם הוא כבונה?","איז עס ווי בויען?"),li,BL,46,11)+TXT(a+176,100,R("adding to a temporary tent","מוסיף על אהל עראי","עס איז ווי צולייגן צו אן אהל"),li,"#37474f",46,11);
 h+=PAIR(128,R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),R("only if tied and hanging there","בזמן שהוא קשור ותלוי","נאר ווען צוגעבונדן, און עס הענגט"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("either way","בין כך ובין כך","מ׳מעג סיי ווי"),G,li);
 return SV(h,190)}
// 17:8
function s178(li){let h=TTL(R("Lids – and a vessel fixed to the ground","כיסוי הכלים","דעקלען פון כלים, און פון א כלי וואס איז צוגעמאכט צו דער ערד"),li);
 h+=PAIR(52,R("Lid of a vessel","כיסוי הכלים","דעקל פון א כלי"),R("✓ always","✓ – אף שאין להן בית אחיזה","✓ מ׳מעג אלעמאל"),G,R("Lid of a pit in the ground","כיסוי קרקעות","דעקל פון א גרוב"),R("✗ – only with a handle","✗ – צריך בית אחיזה","נאר אויב עס האט א הענטל"),RD,li);
 h+=Q(124,R("A vessel fixed to the ground – like the ground?","כלים המחוברים לקרקע?","א כלי צוגעמאכט צו דער ערד – איז עס ווי ערד?"),li);
 h+=PAIR(134,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("yes – needs a handle","כקרקע – צריך בית אחיזה","יא – מ׳דארף א הענטל"),G,R("Rabbi Yosi","רבי יוסי","רבי יוסי"),R("no – like a vessel","ככלים","ניין – ווי א כלי"),GR,li);
 return SV(h,196)}
REPL({"17-1":[R("Doors of vessels","דלתות","טירלעך פון כלים"),s171],"17-2":[R("Work tools","כלי מלאכה","ניצן כלים פון ארבעט"),s172],"17-3":[R("A reed","קנה","א רער פאר איילבערטן"),s173],"17-4":[R("Which vessels","כל הכלים","וועלכע כלים"),s174],"17-5":[R("Broken pieces","שברים","שטיקער פון כלים"),s175],"17-6":[R("A weighted gourd","קירויה","א קירבעס (פאמפקין)"),s176],"17-7":[R("A shutter","פקק החלון","א ברעט פאר א פענסטער"),s177],"17-8":[R("Lids","כיסויים","דעקלען"),s178]},"shabbos");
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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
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
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(150,li),yy+19,r[0],li,cc,30,13)+TXT(X(390,li),yy+19,r[1],li,"#37474f",30,13)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
// 18:1
function s181(li){let h=TTL(R("Clearing space · which food may be moved","מפנין אפילו ארבע וחמש קופות","אוועקראמען פלאץ · וועלכע עסן מעג מען רירן?"),li);
 h+=ROW(52,R("For guests or for learning – even 4 or 5 baskets, but not a whole storeroom","מפני האורחים ומפני ביטול בית המדרש – אבל לא את האוצר","פאר געסט אדער תלמידים – אפילו 4־5 קערב, נישט דעם גאנצן שפייכלער"),li,BL);
 h+=LIST(92,[[R("tahor terumah, demai, maaser rishon (fixed)","תרומה טהורה, דמאי, מעשר ראשון שניטלה תרומתו","טהור׳ע תרומה, דמאי, מעשר ראשון"),R("✓ can be eaten","✓ ראוי לאכילה","✓ מ׳קען עסן"),G],[R("redeemed maaser sheni; dry lupines","מעשר שני שנפדה, תורמוס היבש","אויסגעלייזטע מעשר שני; תורמוס"),R("✓","✓","✓"),G],[R("tevel; unredeemed maaser sheni","טבל, מעשר שני שלא נפדה","טבל; מעשר שני נישט אויסגעלייזט"),R("✗ can't be eaten now","✗ אינו ראוי","✗ מ׳קען יעצט נישט עסן"),RD]],li,BL);
 return SV(h,186)}
// 18:2a
function s182a(li){let h=TTL(R("Bundles and animals","חבילי קש וחבילי עצים","בינטלעך שטרוי, און פירן בהמות"),li);
 h+=PAIR(52,R("Bundles prepared as animal food","חבילין שהתקינן למאכל בהמה","בינטלעך שטרוי צוגעגרייט פאר בהמות"),R("may move ✓","מטלטלין ✓","מ׳מעג רירן ✓"),G,R("Not prepared","לא התקינן","נישט צוגעגרייט"),R("muktzeh ✗","אין מטלטלין ✗","מוקצה ✗"),RD,li);
 h+=LIST(114,[[R("chicks","אפרוחים","הינדעלעך"),R("turn a basket over for them to climb ✓","כופין את הסל לפני האפרוחים ✓","איבערקערן פאר זיי א קארב ✓"),G],[R("a hen that ran away","תרנגולת שברחה","א הון וואס איז אנטלאפן"),R("push it until it goes back in ✓","דוחין אותה עד שתכנס ✓","מ׳שטופט זי ביז זי גייט אריין ✓"),G],[R("calves and foals","עגלים וסייחים","קעלבלעך און פערדלעך"),R("walk them in the street ✓","מדדין ברשות הרבים ✓","מ׳מעג זיי פירן אין גאס ✓"),G]],li,G);
 return SV(h,208)}
// 18:2b
function s182b(li){let h=TTL(R("A mother walking her child","אשה מדדה את בנה","א מאמע פירט איר קינד"),li);
 const STEP=(x,y,ok)=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="12" fill="${ok?"#a5d6a7":"#ef9a9a"}" stroke="${ok?G:RD}"/>`;
 const a=X(18,li,236),b=X(266,li,236);
 h+=BOX(a,52,236,110,G,.05,12)+STEP(a+70,96,1)+STEP(a+100,80,1)+STEP(a+130,96,1)+STEP(a+160,80,1)+TXT(a+118,128,R("lifts one foot, puts down the other","נוטל אחת ומניח אחת","הייבט איין פוס און שטעלט דעם אנדערן"),li,"#37474f",30,11)+TXT(a+118,148,R("allowed ✓","מותר ✓","מותר ✓"),li,G,30,11);
 h+=BOX(b,52,236,110,RD,.05,12)+`<path d="M${b+60} 92 h110" stroke="${RD}" stroke-width="8" stroke-linecap="round" opacity=".5"/>`+TXT(b+118,128,R("drags his feet – she carries him","גורר – אסור","ער שלעפט די פיס – זי טראגט אים"),li,"#37474f",30,11)+TXT(b+118,148,R("forbidden ✗","אסור ✗","אסור ✗"),li,RD,30,11);
 h+=TXT(260,180,R("Rabbi Yehuda explains when it is allowed","אמר רבי יהודה – אימתי","רבי יהודה: נאר ווען דאס קינד גייט אליין"),li,"#607d8b",60,11);
 return SV(h,192)}
// 18:3
function s183(li){let h=TTL(R("Helping a birth on Shabbos","מילדין את האשה בשבת","העלפן א פרוי וואס האט א קינד אום שבת"),li);
 h+=PAIR(52,R("An animal, on Yom Tov","בהמה ביום טוב","א בהמה האלט ביים האבן, יום טוב"),R("only help a little","אין מילדין – אבל מסעדין","נאר אביסל העלפן"),GD,R("A woman giving birth, even Shabbos","אשה – אפילו בשבת","א פרוי וואס האט א קינד, אפילו שבת"),R("everything needed – pikuach nefesh","עושין כל צרכיה – פיקוח נפש","אלעס וואס מ׳דארף – פיקוח נפש"),G,li);
 h+=PAIR(122,R("Tanna Kamma","תנא קמא","תנא קמא"),R("tie the cord only","קושרין הטבור","נאר צובינדן דעם נאפל"),GR,R("Rabbi Yosi ✓","רבי יוסי ✓","רבי יוסי ✓"),R("also cut it","אף חותכין","אויך שניידן דעם נאפל"),G,li);
 h+=ROW(184,R("All the needs of a bris milah are done on Shabbos","וכל צרכי מילה עושין בשבת","אלע צרכי מילה טוט מען אום שבת"),li,BL);
 return SV(h,226)}
// 19:1
function s191(li){let h=TTL(R("Preparing for a bris on Shabbos","מכשירי מילה","צוגרייטן פאר א ברית אום שבת"),li);
 h+=ROW(52,R("A bris on the 8th day is done even on Shabbos – and the preparations?","מילה בזמנה דוחה שבת – ומכשיריה?","א ברית דעם 8טן טאג מאכט מען שבת – און וואס מ׳דארף דערפאר?"),li,BL);
 h+=PAIR(92,R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),R("they override Shabbos too","מכשירי מילה דוחין את השבת","אויך דאס טוט מען אום שבת"),GR,R("Rabbi Akiva ✓","רבי עקיבא ✓","רבי עקיבא ✓"),R("not if they could be done before","כל שאפשר לעשותה מערב שבת – אינה דוחה","נישט וואס מ׳קען פריער טון"),G,li);
 return SV(h,154)}
// 19:2
function s192(li){let h=TTL(R("Not prepared before Shabbos – do it differently","אם לא שחק מערב שבת","נישט צוגעגרייט פאר שבת – טוט מען עס אויף אן אנדער אופן"),li);
 h+=LIST(52,[[R("cumin not crushed","כמון שלא שחק","דער קימל איז נישט צעריבן"),R("chew it with the teeth","לועס בשיניו","ער צעקייט אים מיט די ציין")],[R("wine and oil not mixed","יין ושמן שלא טרף","נישט געמישט וויין און בוימל"),R("put each on by itself","נותן זה בעצמו וזה בעצמו","ער לייגט יעדעס באזונדער")],[R("no sleeve sewn","לא עשה חלוק","ער האט נישט קיין העמדל"),R("wrap a rag around","כורך עליו סמרטוט","מ׳וויקלט ארום א שמאטע")],[R("rag not ready","לא התקין","ער האט נישט קיין שמאטע"),R("bring it on a finger","כורך על אצבעו ומביא","מ׳ברענגט איינע ארום א פינגער")]],li,BL);
 return SV(h,176)}
// 19:3
function s193(li){let h=TTL(R("Washing the baby · a doubtful case","מרחיצין את הקטן","וואשן דאס קינד · א ברית ביי א ספק"),li);
 h+=LIST(52,[[R("before or after – sprinkling by hand","בין לפני המילה בין לאחריה – מזלפין ביד","שפריצן וואסער מיט דער האנט"),R("✓","✓","✓"),G],[R("pouring from a vessel","אבל לא בכלי","גיסן וואסער מיט א כלי"),R("✗","✗","✗"),RD],[R("third day, if Shabbos – full washing","ביום השלישי שחל להיות בשבת","דריטער טאג – וואשן אינגאנצן"),R("✓ (Rabbi Elazar ben Azarya)","✓ רבי אלעזר בן עזריה","✓ (רבי אלעזר בן עזריה)"),G]],li,BL);
 h+=Q(156,R("A doubtful baby – does his bris override Shabbos?","ספק ואנדרוגינוס – דוחין את השבת?","ביי א ספק – מאכט מען דעם ברית אום שבת?"),li);
 h+=PAIR(166,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("no","אין מחללין עליו","ניין"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("for an androginos – yes","מתיר באנדרוגינוס","ביי אן אנדרוגינוס – מ׳מעג"),GR,li);
 return SV(h,228)}
// 19:4
function s194(li){let h=TTL(R("Two babies – he mixed them up on Shabbos","שני תינוקות","צוויי קינדער – אום שבת האט ער מל געווען דאס פאלשע"),li);
 h+=ROW(52,R("The other baby's day was Sunday → chayav a chatas (too early)","אחד למול אחר השבת – חייב","זיין ברית האט געדארפט זיין נאך שבת: חייב א חטאת"),li,RD);
 h+=Q(104,R("The other baby's day was Friday (late)?","אחד למול בערב שבת – ומל בשבת?","זיין ברית האט געדארפט זיין פרייטאג – חייב?"),li);
 h+=PAIR(114,R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),R("chayav a chatas","מחייב חטאת","חייב חטאת"),GR,R("Rabbi Yehoshua ✓","רבי יהושע ✓","רבי יהושע ✓"),R("exempt – busy with a mitzvah","פוטר – טעה בדבר מצוה","פטור – פארנומען מיט א מצוה"),G,li);
 return SV(h,176)}
REPL({"18-1":[R("Clearing space","מפנין","אוועקראמען פלאץ"),s181],"18-3":[R("A birth","לידה","העלפן ביים האבן א קינד"),s183],"19-1":[R("Preparations","מכשירין","צוגרייטן פאר א ברית"),s191],"19-2":[R("Done differently","בשינוי","אויף אן אנדער אופן"),s192],"19-3":[R("Washing","רחיצה","וואשן"),s193],"19-4":[R("Two babies","שני תינוקות","צוויי קינדער"),s194]},"shabbos");
REPLT("18-2","Bundles and animals",R("Bundles and animals","חבילין ובעלי חיים","בינטלעך שטרוי, און פירן בהמות"),s182a,"shabbos");
REPLT("18-2","Walking or dragging",R("Walking or dragging","מדדה או גורר","פירן א קינד"),s182b,"shabbos");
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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const REPL=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const f={fig:{t:a[0],svg:a[1]}};const i=s.findIndex(v=>v&&v.fig);if(i>=0)s[i]=f;else s.push(f)})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(130,li),yy+19,r[0],li,cc,28,13)+TXT(X(360,li),yy+19,r[1],li,"#37474f",34,13)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
// 20:2
function s202(li){let h=TTL(R("Clearing wine · honey-wine","נותנין מים על גבי השמרים","מאכן וויין קלאר · מאכן האניג וויין"),li);
 h+=LIST(52,[[R("water on the dregs","מים על גבי השמרים","וואסער אויף די שמרים"),R("✓ – it's drinkable anyway","✓ – ראוי לשתיה","✓ – מ׳קען עס סיי ווי טרינקען אזוי"),G],[R("strain through a cloth","מסננין את היין בסודרין","דורכלאזן וויין דורך א טוך"),R("✓","✓","✓"),G],[R("an egg in a mustard strainer","ביצה במסננת של חרדל","אן איי אין מאסטערד זיפ"),R("✓","✓","✓"),G]],li,G);
 h+=Q(156,R("Honey-wine – how much may be made?","אינומלין – כמה?","האניג וויין – וויפיל מעג מען מאכן?"),li);
 h+=LIST(166,[[R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("as much as he wants","כפי מה שהן רוצים","וויפיל ער וויל"),G],[R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("Shabbos a cup; Yom Tov a jug","בשבת בכוס, ביום טוב בלגין","שבת א כוס; יום טוב א פלאש"),GR],[R("Rabbi Tzadok","רבי צדוק","רבי צדוק"),R("depends on the guests","הכל לפי האורחין","לויט די געסט"),GR]],li,GR);
 return SV(h,262)}
// 20:3
function s203(li){let h=TTL(R("Preparing food – not the weekday way","אין שורין את החלתית","צוגרייטן עסן אום שבת – נישט ווי מ׳טוט וואכנטאג"),li);
 const W=[242,242];const rows=[[R("✗ the weekday way","✗ כדרכו בחול","✗ ווי וואכנטאג טאר מען נישט"),R("✓ a different way","✓ בשינוי","✓ אויף אן אנדער אופן מעג מען")],[R("soak asafoetida in warm water","שורין חלתית בפושרין","איינווייקן חלתית אין לעבלעך וואסער"),R("put it into vinegar","נותנה לתוך החומץ","לייגן חלתית אין עסיג")],[R("soak or rub vetch","שורין כרשינין ושפין","איינווייקן אדער רייבן כרשינים"),R("put it in a sieve or basket","נותן לתוך הכברה או לתוך הכלכלה","זיי לייגן אין א זיפ אדער קארב")],[R("sift straw","כוברין את התבן","זיפן שטרוי"),R("carry it in a sieve to the trough","נוטל בכברה ונותן לאבוס","עס טראגן אין א זיפ צום אבוס")]];
 rows.forEach((r,i)=>{let x=18;r.forEach((c,j)=>{const xx=li?520-x-W[j]:x;h+=`<rect x="${xx}" y="${52+i*30}" width="${W[j]}" height="30" fill="${i==0?(j?"#e8f5e9":"#ffebee"):"#fff"}" stroke="#90a4ae"/>`+TXT(xx+W[j]/2,52+i*30+20,c,li,i==0?(j?G:RD):"#37474f",W[j]/6.8,11);x+=W[j]})});
 return SV(h,180)}
// 20:4
function s204(li){let h=TTL(R("Cleaning a trough on Shabbos","גורפין מלפני הפטם","אויסקערן דעם אבוס אום שבת"),li);
 h+=PAIR(52,R("Rabbi Dosa","רבי דוסא","רבי דוסא"),R("may sweep the trough","גורפין ומסלקין לצדדין","מ׳מעג אויסקערן"),GR,R("Chachamim ✓","חכמים ✓","חכמים ✓"),R("forbidden – he may level the floor","אוסרין","אסור – ער קען פארגלייכן די ערד"),G,li);
 h+=ROW(114,R("Taking food from one animal and giving it to another ✓","נוטלין מלפני בהמה זו ונותנין לפני בהמה זו ✓","מ׳מעג נעמען עסן פון איין בהמה און געבן א צווייטע ✓"),li,G);
 return SV(h,156)}
// 20:5
function s205(li){let h=TTL(R("Straw on a bed · a clothes press","הקש שעל המטה · המכבש","רירן שטרוי אויפן בעט · א פרעס פאר קליידער"),li);
 h+=PAIR(52,R("Plain straw (muktzeh)","קש שעל גבי המטה","פשוטע שטרוי (מוקצה)"),R("move it only with his body","מנענעו בגופו","מ׳רירט עס נאר מיטן גוף"),GD,R("Animal food / a pillow on it","מאכל בהמה / כר או סדין עליו","עסן פאר בהמות, אדער מיט א קישן"),R("by hand ✓","מנענעו בידו ✓","מ׳מעג רירן מיט דער האנט ✓"),G,li);
 h+=PAIR(114,R("Householder's press","מכבש של בעלי בתים","א בעל הבית׳ס פרעס"),R("may open – not press","מתירין אבל לא כובשין","מ׳מעג עפענען, נישט צודריקן"),GD,R("Launderers' press","של כובסין","א וועשער׳ס פרעס"),R("don't touch it ✗","לא יגע בו ✗","מ׳טאר נישט אנרירן ✗"),RD,li);
 h+=Q(186,R("A launderer's press loosened before Shabbos – open it all?","היה רפוי מערב שבת?","א וועשער׳ס פרעס וואס איז אפגעלאזט פון פאר שבת – מעג מען?"),li);
 h+=PAIR(196,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("no","לא","ניין"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("yes – opens all and takes out","מתיר את כולו ושומטן","מ׳מעג עס אינגאנצן עפענען"),GR,li);
 return SV(h,258)}
// 21:1
function s211(li){let h=TTL(R("Muktzeh moved together with something permitted","נוטל אדם את בנו והאבן בידו","טראגן מוקצה צוזאמען מיט א זאך וואס מ׳מעג"),li);
 h+=LIST(52,[[R("his child","את בנו","זיין קינד"),R("with a stone in the child's hand","והאבן בידו","און ער האלט א שטיין אין האנט")],[R("a basket of fruit","כלכלה","א קארב פירות"),R("with a stone inside it","והאבן בתוכה","מיט א שטיין דערין")],[R("tahor terumah or chullin","תרומה טהורה עם החולין","טהור׳ע תרומה אדער חולין"),R("with tamei terumah","תרומה טמאה","מיט טמא׳נע תרומה")]],li,BL);
 h+=Q(156,R("Fixing a terumah mixture (one in a hundred)?","מעלין את המדומע אחד ומאה?","תרומה איז אריין אין 100 מאל חולין – מעג מען ארויסנעמען?"),li);
 h+=PAIR(166,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("no","לא","ניין"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("yes","מעלין","מ׳מעג"),GR,li);
 return SV(h,228)}
// 21:3
function s213(li){let h=TTL(R("Clearing the table","מגביהין מעל השלחן","אפראמען דעם טיש"),li);
 h+=TXT(260,62,R("Bones and shells – by hand? (the Gemara switches the opinions)","עצמות וקליפין – בידו? (מוחלפת השיטה)","ביינער און שאלעכץ – נעמען מיט דער האנט? (לויט די גמרא)"),li,BL,66,11);
 h+=PAIR(72,R("Beis Shammai","בית שמאי","בית שמאי"),R("no – lift the board and shake it","מגביה את הטבלה ומנערה","ניין – נאר אפשאקלען דאס ברעט"),GR,R("Beis Hillel ✓","בית הלל ✓","בית הלל ✓"),R("yes – they are animal food","מסלק בידו – מאכל בהמה","יא – עס טויג פאר בהמות"),G,li);
 h+=ROW(134,R("Crumbs and pea or lentil pods may be cleared – animal food ✓","מעבירין פירורין, ותרמילי אפונין ועדשים ✓","מ׳מעג אפראמען ברעקלעך און שאלעכץ ✓"),li,G);
 h+=TXT(260,184,R("A sponge for wiping?","ספוג – מקנחין בו?","אפווישן דעם טיש מיט א ספאנדזש?"),li,BL,60);
 h+=PAIR(194,R("Tanna Kamma","תנא קמא","תנא קמא"),R("only with a leather handle","אם יש לו עור בית אחיזה","נאר אויב ער האט א לעדערנעם הענטל"),GR,R("Chachamim","חכמים","חכמים"),R("a dry sponge – either way","בין כך ובין כך ניטל","א טרוקענעם מעג מען אלעמאל"),GR,li);
 return SV(h,256)}
// 22:1
function s221(li){let h=TTL(R("A broken barrel · juice and honey","חבית שנשברה","א צעבראכענער פאס וויין · זאפט און האניג"),li);
 h+=ROW(52,R("Save three meals' worth; others may save too – but no sponge (squeezing)","מצילין ממנה מזון שלש סעודות – ובלבד שלא יספוג","ראטעווען פאר 3 סעודות, נישט מיט א ספאנדזש (ער קען קוועטשן)"),li,BL);
 h+=Q(104,R("Juice that came out of fruit by itself?","משקין שיצאו מאליהן?","זאפט וואס איז אליין ארויס פון די פירות?"),li);
 h+=PAIR(114,R("Tanna Kamma","תנא קמא","תנא קמא"),R("forbidden","אסורין","אסור"),GR,R("Rabbi Yehuda ✓","רבי יהודה ✓","רבי יהודה ✓"),R("food fruit – allowed; juice fruit – not","לאוכלין – מותר; למשקין – אסור","פירות צו עסן: מותר; פאר זאפט: אסור"),G,li);
 h+=Q(186,R("Honey dripping from combs crushed before Shabbos?","חלות דבש שריסקן מערב שבת?","האניג וואס איז ארויס פון חלות דבש?"),li);
 h+=PAIR(196,R("Tanna Kamma","תנא קמא","תנא קמא"),R("forbidden","אסור","אסור"),GR,R("Rabbi Eliezer ✓","רבי אליעזר ✓","רבי אליעזר ✓"),R("permitted","מתיר","מותר"),G,li);
 return SV(h,258)}
REPL({"20-2":[R("Clearing wine","סינון היין","וויין קלאר מאכן"),s202],"20-3":[R("A different way","בשינוי","אויף אן אנדער אופן"),s203],"20-4":[R("A trough","אבוס","דער אבוס (וואו א בהמה עסט)"),s204],"20-5":[R("Straw and a press","קש ומכבש","שטרוי, און א קליידער פרעס"),s205],"21-1":[R("Together with","עם","מוקצה מיט א היתר"),s211],"21-3":[R("Clearing the table","מסלקין","אפראמען"),s213],"22-1":[R("A broken barrel","חבית שנשברה","א צעבראכענער פאס"),s221]},"shabbos");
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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
const DOC=(x,y,s=1,c=GD)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fffbe9" stroke="${c}" stroke-width="2.2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="-1" x2="8" y2="-1" stroke="${c}" stroke-width="1.6"/><line x1="-8" y1="6" x2="4" y2="6" stroke="${c}" stroke-width="1.6"/></g>`;
const OK=(x,y)=>T(x,y,"✓",{fs:24,c:G,fw:900}), NO=(x,y)=>T(x,y,"✗",{fs:24,c:RD,fw:900});
const P=(x,y,c,lab,li,sz=15)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="2.5"/><circle cx="${x}" cy="${y-5}" r="5" fill="${c}"/><path d="M${x-9} ${y+10} Q${x} ${y-2} ${x+9} ${y+10}" fill="${c}"/>`+(lab?T(x,y+34,L(lab,li),{fs:sz,c}):"");
const FIRE=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 18 C-14 14 -14 -2 -4 -10 C-4 -2 2 0 2 -6 C2 -14 8 -18 8 -22 C16 -12 16 12 0 18Z" fill="#ff7043" stroke="#e64a19" stroke-width="2"/><path d="M0 14 C-6 12 -6 4 -1 0 C0 6 6 4 4 12Z" fill="#ffd54f"/></g>`;
const HOOF=(x,y,c=BR)=>`<g transform="translate(${x},${y})"><path d="M-12 -14 Q-16 6 -4 14 L-2 -14Z M12 -14 Q16 6 4 14 L2 -14Z" fill="${c}" fill-opacity=".8"/></g>`;
const PIT=(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="-8" rx="26" ry="8" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><path d="M-26 -8 L-20 16 L20 16 L26 -8" fill="#795548" fill-opacity=".5" stroke="#3e2723" stroke-width="2"/></g>`;
const LEAF=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 14 L0 -4 M0 4 Q-10 -2 -12 -12 M0 4 Q10 -2 12 -12 M0 -4 Q-6 -10 -4 -18 M0 -4 Q6 -10 4 -18" stroke="${G}" stroke-width="2.6" fill="none"/></g>`;

const REPL=(map,mas)=>(window.PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{const s=x[Lg]&&x[Lg].s;if(!s)return;const f={fig:{t:a[0],svg:a[1]}};const i=s.findIndex(v=>v&&v.fig);if(i>=0)s[i]=f;else s.push(f)})});
const TXT=(x,y,r,li,c,mx,b)=>T(x,y,L(r,li),{fs:fs(L(r,li),b||12,mx),c:c,fw:800});
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(140,li),yy+19,r[0],li,cc,30,13)+TXT(X(375,li),yy+19,r[1],li,"#37474f",32,13)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
// 22:2
function s222(li){let h=TTL(R("Food and hot water on Shabbos","כל שבא בחמין מערב שבת","לייגן עסן אין הייס וואסער אום שבת"),li);
 h+=LIST(52,[[R("cooked in hot water before Shabbos","כל שבא בחמין מערב שבת","געקאכט פאר שבת"),R("may soak it in hot water ✓","שורין אותו בחמין בשבת ✓","מ׳מעג איינווייקן אין הייס וואסער ✓"),G],[R("not cooked before Shabbos","וכל שלא בא בחמין","נישט געקאכט פאר שבת"),R("only rinse it ✓","מדיחין אותו בחמין ✓","מ׳מעג נאר אפשווענקען ✓"),GD],[R("old salted fish, Spanish tuna","חוץ מן המליח הישן וקולייס האיספנין","אלטע געזאלצענע פיש"),R("✗ – rinsing finishes them","✗ – זו היא גמר מלאכתן","✗ – ביי זיי איז שווענקען ווי קאכן"),RD]],li,BL);
 return SV(h,146)}
// 22:3
function s223(li){let h=TTL(R("Breaking a barrel · piercing a stopper","שובר אדם את החבית","צעברעכן א פאס · מאכן א לאך אין דעם צומאכער"),li);
 h+=ROW(52,R("He may break a barrel to eat dried figs – not meaning to make a vessel","לאכול ממנה גרוגרות – ובלבד שלא יתכוין לעשות כלי","מ׳מעג צעברעכן א פאס צו עסן דערפון, נאר נישט מאכן א כלי"),li,G);
 h+=Q(104,R("Piercing the barrel's stopper?","נוקבין מגופה של חבית?","מאכן א לאך אין דעם צומאכער פונעם פאס?"),li);
 h+=PAIR(114,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("no – it makes an opening","אין נוקבין","ניין – ער מאכט אן אפענעם לאך"),GR,R("Rabbi Yosi ✓","רבי יוסי ✓","רבי יוסי ✓"),R("permitted – on top","מתיר – מלמעלה","מותר – פון אויבן"),G,li);
 h+=PAIR(176,R("Piercing on its side","לא יקבנה מצדה","מאכן א לאך אין דער זייט"),R("✗ – an opening is made there","✗ – פעמים עושין שם פתח","✗ – דארט מאכט מען א לאך צו גיסן"),RD,R("Smearing wax over a hole","לא יתן עליה שעוה","פארשמירן א לאך מיט וואקס"),R("✗ – smoothing","✗ – ממרח","✗ – עס איז ממרח"),RD,li);
 return SV(h,238)}
// 22:4
function s224(li){let h=TTL(R("Keeping food · cooling · warming","נותנין תבשיל לתוך הבור","האלטן עסן · קילן און ווארעמען וואסער"),li);
 h+=LIST(52,[[R("food into a pit","תבשיל לתוך הבור","לייגן עסן אין א גרוב"),R("to guard it ✓","בשביל שיהא שמור ✓","עס זאל זיך האלטן ✓"),G],[R("good water into bad","מים יפים ברעים","גוט וואסער אין שלעכטס"),R("to cool it ✓","בשביל שיצננו ✓","עס זאל ווערן קאלט ✓"),G],[R("cold water in the sun","צונן בחמה","קאלט וואסער אין דער זון"),R("to warm it ✓","בשביל שיחמו ✓","עס זאל ווערן ווארעם ✓"),G]],li,G);
 h+=ROW(150,R("Clothes fell into water on the way – he may walk in them","מי שנשרו כליו במים – מהלך בהן ואינו חושש","זיינע קליידער זענען נאס געווארן – ער מעג גיין אין זיי"),li,BL);
 h+=ROW(186,R("Bartenura: not to spread them out to dry – even in private","ברטנורא: אסור לשטחן – אפילו בחדרי חדרים","ברטנורא: נישט אויסשפרייטן צו טריקענען, אפילו אינעווייניג"),li,RD);
 return SV(h,228)}
// 22:5
function s225(li){let h=TTL(R("Towels after bathing","הרוחץ במי מערה","האנטוכער נאכן באדן"),li);
 h+=PAIR(52,R("One person, ten towels","אחד בעשר אלונטיות","איין מענטש מיט צען האנטוכער"),R("✗ – very wet, he may squeeze","✗ – שמא יסחוט","✗ – זייער נאס, ער קען קוועטשן"),RD,R("Ten people, one towel","עשרה באלונטית אחת","צען מענטשן מיט איין האנטוך"),R("✓","✓","✓"),G,li);
 h+=ROW(114,R("Bartenura: one may bring home a towel he dried himself with ✓","ברטנורא: אין הלכה כמשנה זו – מביא אלונטית שנסתפג בה","ברטנורא: אפילו איינער מעג טראגן זיין האנטוך אהיים ✓"),li,G);
 return SV(h,156)}
// 22:6
function s226(li){let h=TTL(R("Body care on Shabbos","סכין ומפשפשין","וואס מעג מען טון פארן גוף אום שבת?"),li);
 h+=PAIR(52,R("✓ Allowed","✓ מותר","✓ מותר"),R("rubbing with oil · washing normally","סכין ומפשפשין · רוחצין כדרכן","שמירן מיט בוימל · וואשן ווי אלעמאל"),G,R("✗ Not allowed","✗ אסור","✗ אסור"),R("hard exercise · scraping","מתעמלין · מתגררין","שטארק רייבן · קראצן מיט א כלי"),RD,li);
 h+=ROW(114,R("A dislocated hand – don't shake it in cold water; wash normally","מי שנפרקה ידו – לא יטרפם בצונן, אבל רוחץ כדרכו","א האנט ארויס פון פלאץ – נישט קאלט וואסער; וואשן ווי געווענליך"),li,BL);
 h+=ROW(150,R("Bartenura: a broken bone may be set on Shabbos ✓","ברטנורא: הלכה – מחזירין את השבר בשבת ✓","ברטנורא: א צעבראכענעם ביין מעג מען איינשטעלן ✓"),li,G);
 return SV(h,192)}
// 23:1
function s231(li){let h=TTL(R("Borrowing on Shabbos","שואל אדם מחבירו","בארגן אום שבת"),li);
 h+=PAIR(52,R("“Give me to use” (she'ilah)","השאילני","״גיב מיר צו ניצן״ (שאלה)"),R("✓","✓","✓"),G,R("“Lend me” (a loan)","הלויני","״ליי מיר״ (הלואה)"),R("✗ – sounds like writing it down","✗ – אתי למכתב","✗ – ער קען קומען צו שרייבן"),RD,li);
 h+=ROW(114,R("Doesn't trust him? He leaves his tallis as a pledge until after Shabbos","מניח טליתו אצלו ועושה עמו חשבון לאחר שבת","גלייבט מען אים נישט? לאזט ער דארט זיין טלית ביז נאך שבת"),li,BL);
 h+=ROW(150,R("Erev Pesach on Shabbos: he takes his korban Pesach and pays after Yom Tov","ערב פסח בירושלים שחל להיות בשבת","ערב פסח אום שבת: ער נעמט דעם קרבן פסח, חשבון נאך יום טוב"),li,BL);
 return SV(h,192)}
// 23:2
function s232(li){let h=TTL(R("Counting and drawing lots","מונה אדם את אורחיו","ציילן און גורל ווארפן"),li);
 h+=PAIR(52,R("Counting guests from memory","מונה אורחיו מפיו","ציילן די געסט אויסנווייניג"),R("✓","✓","✓"),G,R("From a written list","מן הכתב","ציילן פון א צעטל"),R("✗ – weekday reading","✗ – שטרי הדיוטות","✗ – ווי מ׳ליינט וואכנטאג"),RD,li);
 h+=LIST(114,[[R("lots with his own household","מטיל חלשים עם בניו","ווארפן גורל מיט די בני בית"),R("✓","✓","✓"),G],[R("with others","עם אחרים","ווארפן גורל מיט אנדערע"),R("✗ – unequal: gambling","✗ – מנה גדולה כנגד קטנה: קוביא","✗ – קוביא (ווי שפילן קארטן)"),RD],[R("lots for korbanos on Yom Tov","מפיסין על הקדשים ביום טוב","גורל אויף קרבנות, יום טוב"),R("✓","✓","✓"),G]],li,BL);
 return SV(h,208)}
REPL({"22-2":[R("Hot water","חמין","עסן אין הייס וואסער"),s222],"22-3":[R("A barrel","חבית","א פאס"),s223],"22-4":[R("Cooling and warming","צונן וחם","קילן און ווארעמען"),s224],"22-5":[R("Towels","אלונטיות","האנטוכער"),s225],"22-6":[R("Body care","סיכה","וואשן און שמירן דעם גוף"),s226],"23-1":[R("Borrowing","שאלה","בארגן ביי א חבר"),s231],"23-2":[R("Counting and lots","מונה ומטיל","ציילן און ווארפן גורל"),s232]},"shabbos");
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
const fs=(s,base,max)=>s.length>max?Math.max(9,Math.round(base*max/s.length)):base;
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
const ROW=(y,txt,li,c)=>BOX(18,y,484,30,c,.05,8)+TXT(260,y+20,txt,li,c,64,13);
const PAIR=(y,t1,s1,c1,t2,s2,c2,li)=>{const a=X(18,li,236),b=X(266,li,236);return BOX(a,y,236,50,c1,.05,8)+TXT(a+118,y+20,t1,li,c1,30,13)+TXT(a+118,y+38,s1,li,"#37474f",32,13)+BOX(b,y,236,50,c2,.05,8)+TXT(b+118,y+20,t2,li,c2,30,13)+TXT(b+118,y+38,s2,li,"#37474f",32,13)};
const LIST=(y,rows,li,c)=>{let h="";rows.forEach((r,i)=>{const yy=y+i*30;const cc=r[2]||c;h+=`<rect x="18" y="${yy}" width="484" height="28" rx="6" fill="${cc}" fill-opacity=".05" stroke="${cc}"/>`+TXT(X(140,li),yy+19,r[0],li,cc,30,13)+TXT(X(375,li),yy+19,r[1],li,"#37474f",32,13)});return h};
const Q=(y,t,li)=>TXT(260,y,t,li,BL,60);
// 23:3
function s233(li){let h=TTL(R("Waiting at the techum for after Shabbos","מחשיכין על התחום","ווארטן ביים תחום ביז נאך שבת"),li);
 h+=ROW(52,R("No hiring workers on Shabbos – not even through a friend","לא ישכור אדם פועלים בשבת","מ׳טאר נישט דינגען ארבעטער אום שבת"),li,RD);
 h+=LIST(92,[[R("to hire workers or bring fruit","להביא פועלים ופירות","דינגען ארבעטער, ברענגען פירות"),R("✗","✗","✗"),RD],[R("to guard a field","לשמור","צו היטן א פעלד"),R("✓ – and bring fruit back","✓ – ומביא פירות בידו","✓ – און ער מעג ברענגען פירות"),G]],li,BL);
 h+=ROW(160,R("Abba Shaul ✓: whatever I may say on Shabbos, I may wait at the techum for","אבא שאול ✓: כל שאני זכאי באמירתו – רשאי אני להחשיך עליו","אבא שאול ✓: וואס מ׳מעג זאגן שבת, מעג מען ווארטן דערויף"),li,G);
 return SV(h,202)}
// 23:4
function s234(li){let h=TTL(R("Waiting at the techum for a mitzvah","לפקח על עסקי כלה ועל עסקי המת","ווארטן ביים תחום פאר א מצוה"),li);
 h+=ROW(52,R("One may wait to arrange a kallah's needs, or the needs of a meis","מחשיכין על התחום לפקח על עסקי כלה ועסקי המת","מ׳מעג ווארטן פאר די צרכים פון א כלה אדער פון א מת"),li,G);
 h+=LIST(92,[[R("flutes brought on Shabbos","חלילין שהביאן נכרי בשבת","פלייטן וואס א גוי ברענגט"),R("✗ – unless from nearby","✗ – אלא אם כן ממקום קרוב","✗ – נאר אויב זיי קומען פון נאענט"),RD],[R("made by a goy for himself","עשה לעצמו","אן ארון געמאכט פאר א גוי"),R("✓ a Yid may use it","✓ יקבר בו ישראל","✓ מ׳מעג ניצן פאר א איד"),G],[R("made for the Yid","לישראל","אן ארון געמאכט פאר א איד"),R("✗ never","✗ לא יקבר בו עולמית","✗ קיינמאל נישט"),RD]],li,BL);
 return SV(h,186)}
// 23:5
function s235(li){let h=TTL(R("Honoring a meis on Shabbos","עושין כל צרכי המת","כבוד המת אום שבת"),li);
 h+=ROW(52,R("All his needs are done – but without moving a limb (muktzeh)","עושין כל צרכי המת – ובלבד שלא יזיזו בו אבר","מ׳טוט אלעס וואס א מת דארף, אבער מ׳רירט נישט קיין אבר"),li,BL);
 h+=LIST(92,[[R("anoint and rinse him","סכין ומדיחין אותו","שמירן און וואשן דעם מת"),R("✓ – honor of the meis","✓","✓ – כבוד המת"),G],[R("tie the jaw","קושרין את הלחי","צובינדן דאס מויל"),R("✓ – only so it won't sink further","✓ – שלא יוסיף","✓ – עס זאל זיך נישט ווייטער עפענען"),G],[R("closing the eyes","מאמצין את העינים","צומאכן די אויגן"),R("✗ on Shabbos","✗ בשבת","✗ אום שבת"),RD]],li,BL);
 return SV(h,186)}
// 24:2
function s242(li){let h=TTL(R("Fodder on Shabbos","מתירין פקיעי עמיר","געבן עסן פאר בהמות אום שבת"),li);
 h+=LIST(52,[[R("untie bundles of hay before the animal","מתירין פקיעי עמיר לפני הבהמה","אויפבינדן בינטלעך שטרוי"),R("✓","✓","✓"),G],[R("spread out fresh branches","ומפספסין את הכיפין","אויסשפרייטן צווייגן"),R("✓","✓","✓"),G],[R("bundles with three ties","זירין","בינטלעך מיט דריי קניפ"),R("✗ – only untie","✗ – אבל מתירין","✗ – מ׳בינדט זיי נאר אויף"),RD]],li,BL);
 h+=Q(156,R("Crushing grass or carobs for animals?","מרסקין שחת וחרובין?","צעשניידן גרינע תבואה אדער באקסער?"),li);
 h+=PAIR(166,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("no – small or big animals","אין מרסקין","ניין – נישט פאר קיין שום בהמה"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("carobs for small animals – yes","מתיר בחרובין לבהמה דקה","באקסער פאר א קליינע בהמה – יא"),GR,li);
 return SV(h,228)}
// 24:3
function s243(li){let h=TTL(R("Feeding animals and putting out water","אין אובסין את הגמל","געבן עסן און וואסער פאר בהמות אום שבת"),li);
 h+=PAIR(52,R("✗ Not allowed","✗ אסור","✗ אסור"),R("stuffing a camel · kneading bran","אובסין את הגמל · גובלין את המורסן","שטאפן א קעמל · קנעטן קלייען"),RD,R("✓ Allowed","✓ מותר","✓ מותר"),R("food into the mouth · water on bran","מלעיטין · נותנין מים למורסן","עסן אין מויל · וואסער אויף קלייען"),G,li);
 h+=PAIR(114,R("Geese, chickens, house doves","אווזין ותרנגולין ויוני הרדסיות","גענדז, הינער, טויבן פון הויז"),R("✓ – they depend on him","✓ – מזונותן עליך","✓ – ער מוז זיי געבן עסן"),G,R("Bees, doves in a dovecote","דבורים ויוני שובך","בינען, טויבן פון פעלד"),R("✗ – they feed themselves","✗ – אין מזונותן עליך","✗ – זיי זוכן זיך אליין עסן"),RD,li);
 return SV(h,176)}
// 24:4
function s244(li){let h=TTL(R("Cutting food for animals","מחתכין את הדלועין","צעשניידן עסן פאר בהמות"),li);
 h+=ROW(52,R("One may cut up gourds for animals, and a carcass for dogs","מחתכין את הדלועין לפני הבהמה, ואת הנבלה לפני הכלבים","מ׳מעג צעשניידן קירבעסן (פאמפקינס) פאר בהמות, און א נבלה פאר הינט"),li,G);
 h+=Q(104,R("An animal that died on Shabbos – for dogs?","בהמה שמתה בשבת – לכלבים?","א בהמה איז געשטארבן אום שבת – מעג מען זי צעשניידן?"),li);
 h+=PAIR(114,R("Tanna Kamma ✓","תנא קמא ✓","תנא קמא ✓"),R("yes","מחתכין","מ׳מעג"),G,R("Rabbi Yehuda","רבי יהודה","רבי יהודה"),R("no – not prepared (muktzeh)","אם לא היתה נבלה מערב שבת – אסורה","ניין – זי איז מוקצה"),GR,li);
 return SV(h,176)}
// 24:5
function s245(li){let h=TTL(R("Vows, a skylight, measuring","מפירין נדרים בשבת","נדרים, פארמאכן א פענסטער, און מעסטן אום שבת"),li);
 h+=LIST(52,[[R("annulling vows","מפירין נדרים","מפר זיין נדרים"),R("✓ – the day he hears","✓","✓ – דעם זעלבן טאג וואס ער הערט"),G],[R("asking to release a vow","נשאלין לנדרים","פרעגן א חכם אויף א נדר"),R("✓ – if needed for Shabbos","✓ – לצורך השבת","✓ – אויב מ׳דארף עס פאר שבת"),G],[R("closing a skylight","פוקקין את המאור","פארשטאפן א פענסטער"),R("✓","✓","✓"),G],[R("measuring cloth or a mikveh","מודדין את הסמרטוט ואת המקוה","מעסטן א שמאטע אדער א מקוה"),R("✓ – for a mitzvah or tumah","✓","✓ – ווען מ׳דארף עס פאר א מצוה"),G]],li,G);
 h+=ROW(180,R("A story in the days of Rabbi Tzadok's father and Abba Shaul ben Botnis","מעשה בימי אביו של רבי צדוק ובימי אבא שאול בן בטנית","אזוי האט מען געטון ביי רבי צדוק׳ס טאטע און אבא שאול בן בטנית"),li,BL);
 return SV(h,222)}
REPL({"23-3":[R("Waiting at the techum","מחשיכין","ווארטן ביים תחום"),s233],"23-4":[R("For a mitzvah","לדבר מצוה","פאר א מצוה"),s234],"23-5":[R("Honoring a meis","כבוד המת","כבוד המת"),s235],"24-2":[R("Fodder","מספוא","עסן פאר בהמות"),s242],"24-3":[R("Feeding","אובסין","געבן עסן פאר בהמות"),s243],"24-4":[R("Cutting food","מחתכין","צעשניידן עסן"),s244],"24-5":[R("Vows and measuring","נדרים ומדידה","נדרים און מעסטן"),s245]},"shabbos");
DELT({"1-6":"Traps set on Friday","1-10":"Roasting into Shabbos","2-1":"Bad wicks and oils","3-1":"Leaving food on a stove","5-1":"Gear that guards","15-1":"Knots"},"shabbos");
})();

/* his new style */
(function(){const P=window.PK;if(!P)return;P.SET({
"1-9":[["Pressing out oil and wine","הוצאת שמן ויין","ארויסדריקן אויל און וויין"],P.TWO([["beam","קורות בית הבד",["heavy beams","קורות כבדות","שווערע באלקנס"]],["gat","עיגולי הגת",["round boards","לוחות עגולים","רונדיגע ברעטער"]]],{bar:["Everyone: allowed before Shabbos ✓","הכל מודים: מותר מבעוד יום ✓","אלע: מ׳מעג פאר שבת ✓"]})],
"5-1":[["An animal also rests on Shabbos, and may not carry a load","גם הבהמה נחה בשבת, ואסור לה לשאת משא","א בהמה רוט אויך אום שבת, און טאר נישט טראגן א משא"],P.WL([{bar:["But what guards it, it may wear ✓","אבל דבר המשמר אותה מותר ✓","אבער א זאך וואס היט זי, מעג זי טראגן ✓"]},["camel","אפסר",["a halter","רסן של חבל","א האלטער"]],["camelw","חטם",["a ring in the nose","טבעת באף","א רינג אין נאז"]],["donkey","פרומביא",["a bit","רסן של ברזל","א געביס"]],["horse","שיר",["a ring around the neck","טבעת סביב הצוואר","א רינג ארום האלדז"]]])],
"6-3":[["What a woman may not carry out to the street","מה אסור לאשה להוציא לרשות הרבים","וואס א פרוי טאר נישט טראגן אין גאס"],P.WL([["needle","מחט נקובה",["a needle with a hole","מחט עם חור","א נאדל מיט א לעכל"]],["ring","טבעת עם חותם",["a ring with a seal","טבעת עם חותם","א רינג מיט א חותם"]],["headring","כוליאר",["a ring around the head","טבעת סביב הראש","א רינג ארום קאפ"]],{bar:["liable to a chatas ✗","חייבת חטאת ✗","חייב חטאת ✗"],c:"r"},["spicebox","כובלת",["a little box of spices","קופסת בשמים","א פושקעלע בשמים"]],["flask","צלוחית של פלייטון",["fragrant oil","שמן ריחני","שמעקעדיגע אויל"]],{bar:["Rabbi Meir: liable · Chachamim ✓: exempt","רבי מאיר: חייבת · חכמים ✓: פטורה","רבי מאיר: חייב · חכמים ✓: פטור"],c:"y"}])]
},"shabbos")})();

/* his new style – all perakim */
(function(){const P=window.PK;if(!P)return;const PRE="sh_",MAS="shabbos";
/* his new style, all perakim – drawing helpers */
const S0="#4e342e",L=P.L,T=P.T,WD=(s,f)=>{let w=0;for(const c of String(s))w+=/[\u0591-\u05c7]/.test(c)?0:/[ .,:·'׳יוןl i]/.test(c)?.31:/[שמאטםס]/.test(c)?.68:.56;return w*f};
const p=(d,f,s,w)=>`<path d="${d}" fill="${f||"none"}" stroke="${s||S0}" stroke-width="${w||2.5}" stroke-linecap="round" stroke-linejoin="round"/>`,l=(d,s,w)=>p(d,"none",s,w),r=(x,y,w,h,f,q,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q||0}" fill="${f||"none"}" stroke="${s||S0}" stroke-width="2.2"/>`,c=(x,y,q,f,s,w)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f||"none"}" stroke="${s||S0}" stroke-width="${w||2}"/>`,e=(x,y,a,b,f,s,w)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f||"none"}" stroke="${s||S0}" stroke-width="${w||2.2}"/>`,g=(x,y,k,b,o)=>`<g transform="translate(${x} ${y})${o?` rotate(${o})`:""} scale(${k})">${b}</g>`,tx=(x,y,s,f,q)=>`<text x="${x}" y="${y}" font-size="${f||24}" font-weight="800" text-anchor="middle" fill="${q||S0}" font-family="Heebo,'Noto Sans Hebrew',sans-serif">${s}</text>`;
const RD="#d32f2f",fire=(x,y,k)=>g(x,y,k||1,p("M0 0C-18 -4 -15 -22 -5 -33C-4 -23 3 -24 1 -40C17 -28 19 -4 0 0Z","#fb8c00","#e65100",1.5)+p("M0 -2C-8 -5 -7 -14 0 -21C7 -14 8 -5 0 -2Z","#ffe082","#ffe082",.5)),lamp=(x,y,k,on)=>g(x,y,k||1,p("M-34 -16Q-30 4 -8 4H12Q30 4 34 -14L46 -20Q48 -26 40 -26H-28Q-36 -26 -34 -16Z","#c58752")+e(-4,-26,18,4,"#e2b23a")+(on===0?"":fire(43,-24,.62))),pot=(x,y,k,q)=>g(x,y,k||1,p("M-28 -40H28L24 0H-24Z",q||"#607d8b","#37474f")+r(-32,-46,64,7,"#455a64",3,"#37474f")+c(0,-50,4,"#455a64","#37474f")),bowl=(x,y,k,q)=>g(x,y,k||1,p("M-34 -20H34Q30 4 12 4H-12Q-30 4 -34 -20Z",q||"#d9c2a0")),steam=(x,y,k)=>g(x,y,k||1,l("M-14 0q-6 -8 0 -16t0 -16M4 0q-6 -8 0 -16t0 -16M22 0q-6 -8 0 -16t0 -16","#90a4ae",3)),sun=(x,y,k)=>g(x,y,k||1,c(0,0,14,"#ffc107","#f9a825")+l("M0 -20v-8M0 20v8M-20 0h-8M20 0h8M-14 -14l-6 -6M14 -14l6 -6M-14 14l-6 6M14 14l6 6","#f9a825",3)),moon=(x,y,k)=>g(x,y,k||1,p("M6 -18A19 19 0 1 0 16 12A15 15 0 1 1 6 -18Z","#ffe082","#f9a825",2)),coal=(x,y,n)=>Array.from({length:n||4},(_,i)=>c(x+i*13,y,6.5,i%2?"#e64a19":"#ff8f00","#6d2c12",1.5)).join(""),barrel=(x,y,k,q)=>g(x,y,k||1,p("M-26 -74Q-38 -37 -26 0H26Q38 -37 26 -74Z",q||"#b07a4a")+e(0,-74,26,6,"#8d5f38")+l("M-31 -54H31M-31 -20H31","#5d4037",4)),jug=(x,y,k,q)=>g(x,y,k||1,p("M-10 -66H10V-52Q28 -42 26 -20Q24 0 0 0Q-24 0 -26 -20Q-28 -42 -10 -52Z",q||"#c98a5b")+l("M12 -60Q34 -58 26 -30")),bask=(x,y,k)=>g(x,y,k||1,p("M-34 -34H34L26 0H-26Z","#d8a95f")+l("M-30 -22H30M-28 -11H28M-18 -34L-14 0M0 -34V0M18 -34L14 0","#8d6230",2)+l("M-30 -34Q0 -78 30 -34","#8d6230",4)),apples=(x,y,n)=>Array.from({length:n||4},(_,i)=>c(x+i*13,y-(i%2)*5,8,i%2?"#c0392b":"#7cb342","#5d2a1a",1.5)).join(""),bread=(x,y,k)=>g(x,y,k||1,p("M-34 0Q-44 -26 0 -28Q44 -26 34 0Z","#d99a4e")+l("M-16 -20l6 10M0 -22l6 10M16 -20l6 10","#8a5a22",2.5)),coin=(x,y,k)=>g(x,y,k||1,c(0,0,12,"#e6b93a","#8a6400")+c(0,0,7,"none","#8a6400",1.5));
/* people: feet at (x,y); a = where the hands reach; no face */
const man=(x,y,k,o)=>{o=o||{};const q=o.c||"#2f3e4e",k2=o.leg||"#1f2933";return g(x,y,k||1,(o.sit?"":l("M-7 -32V-3H-13M7 -32V-3H13",k2,8))+p(o.sit?"M-16 -78Q0 -86 16 -78L20 0H-20Z":"M-15 -78Q0 -86 15 -78L18 -28H-18Z",q,"#1c252e",1.5)+c(0,-95,12.5,"#f1c9a5","#c79a72",1.5)+(o.goy?p("M-13 -96Q-13 -110 0 -110Q13 -110 13 -96Q0 -102 -13 -96Z","#8d5a2b","#8d5a2b",1):p("M-12.5 -97A12.5 12.5 0 0 1 12.5 -97Z","#111","#111",1))+(o.a||[[-22,-40],[22,-40]]).map(h=>l(`M${h[0]<0?-13:13} -72Q${(h[0]+(h[0]<0?-13:13))/2+(h[0]<0?-6:6)} ${(h[1]-72)/2+8} ${h[0]} ${h[1]}`,q,8)+c(h[0],h[1],4.6,"#f1c9a5","#c79a72",1)).join(""))},lady=(x,y,k,o)=>{o=o||{};const q=o.c||"#6d5a8a";return g(x,y,k||1,p("M-15 -78Q0 -86 15 -78L26 0H-26Z",q,"#43375a",1.5)+p("M-14 -78Q-18 -112 0 -112Q18 -112 14 -78Q0 -72 -14 -78Z",o.k||"#a08fc0","#43375a",1.5)+(o.a||[]).map(h=>l(`M${h[0]<0?-13:13} -68L${h[0]} ${h[1]}`,q,8)+c(h[0],h[1],4.4,"#f1c9a5","#c79a72",1)).join(""))};
/* animals look to the right, feet at (x,y) */
const bst=(x,y,k,o)=>{o=o||{};const q=o.q||"#b98a5a",hx=58,hy=-76;return g(x,y,k||1,l("M-34 -36V-2M-22 -34V-2M22 -34V-2M34 -36V-2",o.lg||q,8)+l("M-34 -36V-2M-22 -34V-2M22 -34V-2M34 -36V-2","rgba(0,0,0,.18)",8)+(o.fat?e(-46,-40,12,16,q):l("M-44 -56Q-58 -46 -54 -26",S0,4))+(o.wool?p("M-46 -48q-6 -14 8 -20q4 -14 18 -8q10 -12 22 -2q14 -8 22 4q16 2 16 18q6 16 -10 20q-8 12 -22 4q-12 10 -24 0q-14 6 -20 -4q-12 0 -10 -12Z",o.wool,S0,2):e(0,-50,47,22,q))+p(`M30 -58L${hx-12} ${hy-8}L${hx} ${hy+14}L42 -40Z`,q,q,2)+(o.ram?p(`M${hx-4} ${hy-10}q-20 -6 -18 10q4 12 14 4`,"none","#8d6e4a",6):"")+(o.goat?l(`M${hx-6} ${hy-12}q-8 -16 -18 -16M${hx+1} ${hy-12}q-4 -16 -12 -20`,"#6d5a42",5):"")+(o.cow?l(`M${hx-8} ${hy-10}q-8 -8 -4 -16M${hx+6} ${hy-12}q8 -6 6 -14`,"#8d7a5a",5):"")+(o.deer?l(`M${hx-6} ${hy-10}q-4 -18 -14 -24M${hx-10} ${hy-24}q8 -4 8 -14M${hx+2} ${hy-10}q4 -18 14 -22M${hx+7} ${hy-24}q-4 -6 0 -14`,"#6d4c2f",4):"")+(o.ass?p(`M${hx-6} ${hy-8}q-14 -20 -8 -30q12 8 14 28Z`,q):p(`M${hx-10} ${hy-6}q-14 -2 -14 6q8 6 16 2Z`,q,S0,2))+p(`M${hx-14} ${hy-8}Q${hx} ${hy-20} ${hx+12} ${hy-4}L${hx+26} ${hy+12}Q${hx+22} ${hy+22} ${hx+10} ${hy+18}L${hx-8} ${hy+10}Z`,q)+c(hx+3,hy-2,2.4,"#222","#222",1)+(o.goat?l(`M${hx+12} ${hy+19}v10`,"#6d5a42",4):"")+(o.x||""))},hen=(x,y,k,q)=>g(x,y,k||1,l("M-4 -12V0M6 -12V0","#d98a1f",3)+p("M-32 -44Q-24 -30 -8 -34Q10 -40 14 -54Q24 -60 28 -48Q26 -14 0 -12Q-26 -12 -32 -44Z",q||"#c98a5b")+p("M28 -50l8 3l-8 3Z","#f9a825","#c77800",1)+p("M16 -58q0 -8 5 -4q4 -6 6 2",RD,RD,1.5)+c(22,-51,1.8,"#222")),fish=(x,y,k)=>g(x,y,k||1,p("M-34 0Q-8 -24 24 0Q-8 24 -34 0ZM22 0L42 -14V14Z","#90a4ae")+c(-20,-3,2.4,"#222")+l("M-8 -10Q-2 0 -8 10M4 -9Q9 0 4 9","#546e7a",2));
const house=(x,y,k,q)=>g(x,y,k||1,r(-40,-60,80,60,q||"#f6e7c1")+p("M-50 -58L0 -96L50 -58Z","#c4603c")),grd=(x,y,w,q)=>l(`M${x} ${y}H${x+w}`,q||"#a1887f",4),vine="",bar=(q,en,he,yi)=>({bar:[en,he,yi],c:q}),W=(en,he,yi)=>[en,he,yi],book=(x,y,k,q)=>g(x,y,k||1,r(-18,-46,36,46,q||"#6d3b2a",3)+r(-12,-38,24,8,"#e6b93a",1,"#b88a1a")),tr=g;
const I=o=>{for(const k in o)P.I[PRE+k]=typeof o[k]==="string"?["-4 -4 208 148",o[k]]:o[k]};
/* cells: [drawing, mishna word, meaning, 1 may / 0 may not, verdict] ; rows of 1-4 cells or a bar */
const wrap=(s,f,m)=>{const o=[];let a="";String(s).split(" ").forEach(w=>{const n=a?a+" "+w:w;if(a&&WD(n,f)>m){o.push(a);a=w}else a=n});if(a)o.push(a);return o};
const V=rows=>li=>{let y=4,b="";const R=li>0,GN="#2e7d32",RE="#c62828";rows.forEach(rw=>{if(rw.bar){const m=P.WL([rw])(li).replace(/^<svg[^>]*>|<\/svg>$/g,"");b+=`<g transform="translate(0 ${y-7})">${m}</g>`;y+=48;return}
 const n=rw.length,w=n===1?300:(500-(n-1)*10)/n,ih=[0,126,122,98,78][n],fs=n>3?16.5:18.5;
 const prep=rw.map(q=>{let f=fs,a=q[2]?L(q[2],li):"";if(li==1&&a===L(q[1],1))a="";let ls=a?wrap(a,f,w-14):[];while(ls.length>2&&f>15.5){f-=.5;ls=wrap(a,f,w-14)}const v=q[4]?wrap(L(q[4],li),fs,w-12):[];return{ls,f,v}}),ml=Math.max(...prep.map(q=>q.ls.length)),mv=Math.max(...prep.map(q=>q.v.length)),hw=rw.some(q=>q[1]),mk=rw.some(q=>q[3]===0||q[3]===1)&&n>2?20:0,H=10+mk+ih+(hw?32:6)+ml*22+mv*23+(mv?4:0)+8;
 rw.forEach((q,i)=>{const k=R?n-1-i:i,x=(n===1?110:10)+k*(w+10),A=q[3]===1,B=q[3]===0;let yy=y+10+mk+ih;b+=`<rect x="${x}" y="${y}" width="${w}" height="${H}" rx="12" fill="${A?"#eef7ee":B?"#fdf0f0":"#faf7ef"}"/>`+P.IC(P.I[PRE+q[0]]?PRE+q[0]:q[0],x+(n===2&&(A||B)?30:12),y+8+mk,w-(n===2&&(A||B)?60:24),ih)+(A||B?T(x+(R?w-20:20),y+32,A?"✓":"✗",{fs:28,fw:900,c:A?GN:RE}):"");if(hw){yy+=24;if(q[1])b+=T(x+w/2,yy,L(q[1],li),{fs:n>3?18:22,fw:900,c:"#8a4b00",max:w-12});yy+=2}prep[i].ls.forEach(s=>{yy+=21;b+=T(x+w/2,yy,s,{fs:prep[i].f,max:w-8})});if(prep[i].v.length)yy+=4;prep[i].v.forEach(s=>{yy+=22;b+=T(x+w/2,yy,s,{fs,fw:800,c:A?GN:B?RE:"#1d4f91",max:w-8})})});y+=H+9});
 return `<svg viewBox="0 0 520 ${y}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr;max-width:540px;display:block;margin:0 auto">${b}</svg>`};
/* replace picture number n (0 = first) of a mishna */
const SETN=(k,n,t,f)=>(window.PX&&PX[MAS]||[]).forEach(x=>{if(x.c+"-"+x.m!==k)return;["en","he","yi"].forEach(z=>{const s=x[z]&&x[z].s;if(!s)return;let q=-1;for(let i=0;i<s.length;i++)if(s[i]&&s[i].fig&&++q===n){s[i]={fig:{t,svg:f}};return}})});
const TT=(k,n,t)=>(window.PX&&PX[MAS]||[]).forEach(x=>{if(x.c+"-"+x.m!==k)return;["en","he","yi"].forEach(z=>{const s=x[z]&&x[z].s;if(!s)return;let q=-1;for(let i=0;i<s.length;i++)if(s[i]&&s[i].fig&&++q===n){s[i]={fig:Object.assign({},s[i].fig,{t})};return}})});
const BS=(en,he,yi)=>bar("y","Beis Shammai: "+en,"בית שמאי: "+he,"בית שמאי: "+yi),BH=(en,he,yi)=>bar("g","Beis Hillel ✓: "+en,"בית הלל ✓: "+he,"בית הלל ✓: "+yi),CH=(en,he,yi)=>bar("g","Chachamim ✓: "+en,"חכמים ✓: "+he,"חכמים ✓: "+yi);
I({
barber:man(70,138,1.1)+g(150,60,1,l("M-20 -20L24 24M24 -20L-20 24","#78909c",6)+c(-24,30,9,"none",RD,5)+c(28,30,9,"none",RD,5)),
bath:e(100,50,14,14,"#f1c9a5","#c79a72")+p("M86 48A14 14 0 0 1 114 48Z","#111","#111",1)+p("M30 74H170Q166 128 130 130H70Q34 128 30 74Z","#eceff1","#607d8b",3)+p("M36 78q12 -10 24 0t24 0t24 0t24 0t24 0t12 0L160 92H40Z","#64b5f6","#1e88e5",1.5)+steam(40,60,.8)+steam(152,60,.8),
hide:r(30,10,140,120,"#efe0c4",6,"#8d6e63")+p("M100 26Q112 34 128 28Q132 40 150 44Q140 64 146 84Q134 92 136 112Q116 104 100 116Q84 104 64 112Q66 92 54 84Q60 64 50 44Q68 40 72 28Q88 34 100 26Z","#a9683a")+l("M30 20L72 30M170 20L128 30M30 120L64 110M170 120L136 110",RD,3),
meal:l("M20 90H180M40 90V136M160 90V136","#8d6e63",8)+bread(62,84,.9)+bread(100,84,.7)+jug(142,86,.9,"#8e244d"),
court:l("M100 20V120M70 124H130M40 34H160","#8d6e63",6)+p("M20 72L40 34L60 72Q40 88 20 72Z","#e6b93a")+p("M140 72L160 34L180 72Q160 88 140 72Z","#e6b93a"),
tailor:man(70,138,1.1,{a:[[-22,-40],[34,-66]]})+l("M112 74L170 44","#78909c",5)+c(172,43,4,"#fff","#78909c")+l("M172 43Q190 70 160 84Q140 100 170 120",RD,3),
scribe:man(70,138,1.1,{a:[[-22,-40],[34,-60]],c:"#5d4037"})+p("M108 78Q140 20 178 16Q172 60 112 82Z","#f5f5f5","#78909c")+l("M104 90L170 24",RD,3),
attic:r(40,64,120,72,"#f6e7c1")+p("M26 66L100 6L174 66Z","#c4603c")+r(74,34,52,30,"#fff3cd",3,RD)+l("M58 136V66M74 136V66M58 120H74M58 104H74M58 88H74","#8d6e63",4),
n18:r(46,14,108,116,"#fffdf4",6)+tx(100,92,"18",58,RD)+l("M62 108H138M62 118H138","#bcaaa4",3),
ink:bowl(100,100,1.7,"#a1887f")+e(100,66,56,9,"#212121")+l("M120 60Q150 10 172 6","#78909c",5),
dye:bowl(100,100,1.7,"#a1887f")+e(100,66,56,9,"#c62828")+l("M70 66Q80 40 96 60",RD,7),
vetch:bowl(100,100,1.7,"#a1887f")+e(100,66,56,9,"#90caf9")+[60,76,92,108,124,140,84,116,100].map((x,i)=>c(x,64-(i>5?7:i%2*5),6,"#9ccc65","#558b2f",1.5)).join(""),
flaxoven:p("M40 136L54 24H146L160 136Z","#c98a5b")+e(100,26,46,9,"#3e2415")+l("M78 24Q70 4 60 2M92 22Q90 2 84 -2M108 22Q112 2 118 -2M122 24Q132 6 140 4","#c9b458",7)+p("M76 136V104Q100 84 124 104V136Z","#3e2415")+fire(100,134,.9),
woolpot:pot(100,112,1.7,"#546e7a")+p("M60 38q0 -14 14 -12q6 -14 20 -8q12 -10 22 2q14 -4 16 8q12 2 8 12Z","#ef9a9a",RD,2)+fire(80,140,.6)+fire(120,140,.6),
net:l("M30 20Q100 60 170 20L150 120Q100 140 50 120ZM44 60Q100 92 156 60M50 92Q100 118 150 92M65 36L74 126M100 41V132M135 36L126 126","#8d6e63",3)+fish(104,82,.9),
sell:man(56,138,1.05,{a:[[-20,-40],[26,-56]]})+man(150,138,1.05,{goy:1,c:"#8d6e63",a:[[-26,-56],[20,-40]]})+r(88,56,30,26,"#d8a95f",3)+coin(100,104)+coin(114,112),
assload:bst(88,138,1.12,{q:"#9e9e9e",ass:1,x:p("M-30 -70Q-6 -76 24 -68L22 -40Q-4 -34 -30 -42Z","#efe0c4")+r(-28,-104,28,32,"#cfa368",3)+r(2,-100,24,28,"#e0b97f",3)+l("M-32 -72Q0 -60 28 -70",RD,4)}),
washer:p("M30 70H170L156 130H44Z","#b0835a")+p("M36 74q10 -10 20 0t20 0t20 0t20 0t20 0t20 0L160 92H42Z","#90caf9","#1e88e5",1.5)+p("M76 70V26L88 14H112L124 26V70L112 60V40H88V60Z","#fff","#607d8b")+c(60,58,8,"#fff","#90caf9")+c(142,56,10,"#fff","#90caf9"),
roast:l("M14 84H186",S0,4)+p("M54 84Q50 52 84 56Q124 50 134 72Q138 104 96 106Q58 108 54 84Z","#a9562f")+c(156,84,14,"#e6cfa0")+l("M150 74q6 10 0 20M160 74q4 10 0 20","#b08a50",2)+e(30,84,11,14,"#fff8e1")+fire(66,142,.7)+fire(100,142,.8)+fire(134,142,.7),
ovbread:p("M20 136V60Q24 20 100 18Q176 20 180 60V136Z","#c98a5b")+p("M50 136V86Q56 60 100 60Q144 60 150 86V136Z","#3e2415")+bread(100,120,1.1)+coal(66,130,6),
coalcake:e(100,84,56,16,"#d99a4e")+l("M64 80q36 -16 72 0","#8a5a22",3)+coal(38,112,10)+coal(50,126,8)+steam(92,60,.8),
pesach:p("M40 138L56 26H144L160 138Z","#c98a5b")+e(100,28,44,9,"#3e2415")+l("M100 2V110",S0,5)+p("M84 40Q76 70 84 96H116Q124 70 116 40Z","#a9562f")+l("M84 50L70 40M116 50L130 40M86 92L74 104M114 92L126 104","#a9562f",8)+fire(76,136,.8)+fire(124,136,.8),
pyre:l("M30 126L170 104M30 104L170 126M50 134H150","#6d4c41",12)+fire(70,106,1.2)+fire(132,106,1.2)+fire(100,112,2)
});
P.SET({
"1-2":[W("Close to Mincha one does not start something that takes long","סמוך למנחה אין מתחילין דבר שלוקח זמן","נאענט צו מנחה הייבט מען נישט אן א זאך וואס נעמט לאנג"),V([[["barber","הספר",W("a haircut","תספורת","שערן זיך")],["bath","מרחץ",W("a bath house","בית רחצה","א באד")],["hide","בורסקי",W("where leather is made","עיבוד עורות","וואו מען מאכט לעדער")]],[["meal","לאכול",W("a meal","סעודה","עסן א סעודה")],["court","לדין",W("a court case","דין תורה","א דין תורה")]],bar("g","Already started? No need to stop ✓","התחילו – אין מפסיקין ✓","שוין אנגעהויבן? מ׳דארף נישט אויפהערן ✓")])],
"1-3":[W("Friday close to night one does not go out with his work tool","לא יצא במחטו סמוך לחשכה","ערב שבת נאענט צו נאכט גייט מען נישט ארויס מיט א כלי פון ארבעט"),V([[["tailor","החייט במחטו",W("a tailor with his needle","התופר והמחט שלו","א שניידער מיט זיין נאדל"),0],["scribe","הלבלר בקולמוסו",W("a scribe with his quill","הסופר והקולמוס שלו","א סופר מיט זיין פעדער"),0]],bar("r","He may forget and carry on Shabbos","שמא ישכח ויצא בשבת","ער קען פארגעסן און טראגן אום שבת")])],
"1-4":[W("On one day the Chachamim made eighteen gezeiros","שמנה עשר דבר גזרו בו ביום","אין איין טאג האבן די חכמים גוזר געווען אכצן זאכן"),V([[["attic","עליית חנניה",W("they met in his attic","שם נפגשו","מ׳איז זיך צוזאמגעקומען אויפן בוידעם")],["n18","י״ח דבר",W("eighteen gezeiros","שמונה עשרה גזירות","אכצן גזירות")]],bar("y","Beis Shammai were the majority","רבו בית שמאי על בית הלל","בית שמאי זענען געווען דער רוב")])],
"1-5":[W("Something put to soak on Friday keeps soaking on Shabbos","שורין מבעוד יום, והוא נשרה מעצמו בשבת","מ׳ווייקט איין ערב שבת, און עס ווייקט זיך ווייטער אום שבת"),V([[["ink","דיו",W("ink","לכתיבה","טינט")],["dye","סממנים",W("dyes","צבעים","פארבן")],["vetch","כרשינין",W("animal food","מאכל בהמה","א מאכל פאר בהמות")]],BS("only if it is done by day","רק אם נגמר ביום","נאר אויב עס ווערט פארטיג ביי טאג"),BH("allowed","מותר","מותר, עס טוט זיך אליין")])],
"1-6":[W("Work that goes on by itself on Shabbos","מלאכה שנעשית מעצמה בשבת","אן ארבעט וואס טוט זיך אליין אום שבת"),V([[["flaxoven","אונין של פשתן",W("flax in an oven","פשתן בתנור","פלאקס אין אויוון")],["woolpot","צמר ליורה",W("wool in a dye pot","צמר בסיר צבע","וואל אין א קעסל פארב")],["net","מצודות",W("nets to catch fish","רשתות לדגים","נעצן צו כאפן פיש")]],BS("only if it is done by day","רק אם נגמר ביום","נאר אויב עס ווערט פארטיג ביי טאג"),BH("allowed","מותר","מותר, עס טוט זיך אליין")])],
"1-7":[W("On Friday one may sell to a non-Jew and help him load","מוכרין לנכרי וטוענין עמו בערב שבת","ערב שבת מעג מען פארקויפן פאר א גוי און אים העלפן מיט א משא"),V([[["sell","מוכרין",W("selling","מכירה","פארקויפן")],["assload","טוענין",W("loading","העמסה","ארויפלייגן א משא")]],BS("only if he can arrive before Shabbos","רק אם יגיע מבעוד יום","נאר אויב ער קומט אן פאר שבת"),BH("enough that he leaves by day","די שיצא ביום","גענוג אז ער גייט ארויס ביי טאג")])],
"1-8":[W("On Friday one may give work to a non-Jew","נותנין עורות וכלים לנכרי בערב שבת","ערב שבת מעג מען געבן ארבעט פאר א גוי"),V([[["hide","עורות לעבדן",W("hides to make leather","לעשות עור","פעלן צו מאכן לעדער")],["washer","כלים לכובס",W("clothes to wash","בגדים לכביסה","קליידער צו וואשן")]],BS("only if it is done by day","רק אם נגמר ביום","נאר אויב עס ווערט פארטיג ביי טאג"),BH("as long as the sun shines","עם השמש","כל זמן די זון שיינט")])],
"1-10":[W("Roasting and baking for Shabbos must be ready while it is still day","אין צולין ואין אופין אלא כדי שיהא מוכן מבעוד יום","בראטן און באקן פאר שבת מוז זיין גרייט נאך ביי טאג"),V([[["roast","בשר בצל וביצה",W("roasted by day","צלויים ביום","געבראטן ביי טאג")],["ovbread","פת",W("bread with a crust","לחם שקרם","ברויט מיט א קרום")],["coalcake","חררה",W("a cake on coals","עוגה על גחלים","א קוכן אויף קוילן")]],bar("g","Tanna Kamma ✓: a crust on the top side","תנא קמא ✓: קרמו פניה העליונים","תנא קמא ✓: א קרום אויף דער אויבערשטער זייט"),bar("y","Rabbi Eliezer: on the bottom side is enough","רבי אליעזר: די בתחתון","רבי אליעזר: גענוג אויף דער אונטערשטער זייט")])],
"1-11":[W("Close to night one may light where people are careful","סמוך לחשכה מותר במקום שהם זריזים","נאענט צו נאכט מעג מען וואו מענטשן זענען זריז"),V([[["pesach","הפסח בתנור",W("korban Pesach in the oven","קרבן פסח","דער קרבן פסח אין אויוון"),1],["pyre","בית המוקד",W("the fire in the Mikdash","האש במקדש","דאס פייער אין מקדש"),1]],bar("y","Elsewhere: most of the wood must catch by day","בגבולין: תאחז האור ברובו ביום","אנדערשוואו: רוב האלץ מוז ברענען ביי טאג"),bar("g","Rabbi Yehuda ✓: with coals, a bit is enough","רבי יהודה ✓: בפחמין כל שהוא","רבי יהודה ✓: ביי קוילן איז גענוג א ביסל")])]
},MAS);
const bott=(x,y,k,q)=>g(x,y,k||1,r(-6,-74,12,10,"#8d6e63",2)+p("M-7 -64H7V-50Q26 -44 26 -24V-6Q26 0 20 0H-20Q-26 0 -26 -6V-24Q-26 -44 -7 -50Z","#eef4f6","#607d8b")+p("M-26 -28H26V-6Q26 0 20 0H-20Q-26 0 -26 -6Z",q||"#e2b23a","none",0)),pit=(x,y,b)=>p(`M4 ${y}H${x-44}L${x-34} 136H${x+34}L${x+44} ${y}H196V142H4Z`,"#a98258")+(b||"");
I({
cedar:l("M100 136V10","#6d4c41",12)+l("M100 40L40 60M100 40L160 60M100 70L34 96M100 70L166 96M100 100L50 126M100 100L150 126","#558b2f",9)+l("M84 20q12 14 0 28t0 28t0 28M116 20q-12 14 0 28t0 28t0 28",RD,3),
flaxr:l("M60 136Q70 70 50 10M84 136Q86 70 78 6M110 136Q110 70 116 6M136 136Q130 70 148 12","#c9b458",7)+c(50,10,7,"#64b5f6")+c(78,6,7,"#64b5f6")+c(116,6,7,"#64b5f6")+c(148,12,7,"#64b5f6")+l("M56 92H146",RD,5),
silk:e(74,80,42,25,"#fffde7","#a1887f")+l("M40 72q30 -16 66 0M38 84q34 14 72 0M46 94q28 10 56 0","#d7ccc8",2.5)+l("M112 66Q150 20 182 50T140 110T186 130",RD,3),
willow:l("M100 136Q96 60 110 8","#6d4c41",8)+[20,40,60,80,100].map((y,i)=>p(`M104 ${y}q-40 6 -60 34q40 -2 60 -22Z`,"#8bc34a","#558b2f",2)+p(`M104 ${y+6}q40 6 58 34q-40 -2 -58 -22Z`,"#8bc34a","#558b2f",2)).join("")+l("M92 24q10 14 0 28t0 28t0 28",RD,3),
desert:p("M6 118Q60 90 110 112T196 108V140H6Z","#e8c98a","#b08a50")+l("M80 116Q70 60 40 30M88 116Q90 50 84 14M96 116Q106 60 140 24M104 116Q120 80 160 60","#689f38",6)+sun(170,24,.8),
algae:p("M10 60q12 -12 24 0t24 0t24 0t24 0t24 0t24 0t24 0t12 0V136H10Z","#90caf9","#1e88e5")+p("M40 58q10 -18 26 -10q14 -12 26 0q18 -10 28 4q16 -4 22 10q-50 16 -102 -4Z","#66bb6a","#2e7d32"),
pitch:p("M56 60H144L134 134H66Z","#8d6e63")+e(100,60,44,10,"#111")+p("M70 64Q70 104 78 104Q84 104 84 66Z","#111","#111",1)+l("M112 60V14","#6d4c41",6),
wax:r(66,46,26,88,"#fff3c4",4,"#c9a227")+r(108,70,26,64,"#fff3c4",4,"#c9a227")+l("M79 46V34M121 70V58")+fire(79,36,.7)+fire(121,60,.7),
kik:bott(100,136,1.7,"#a5b86a"),
tail:bst(100,136,1.05,{wool:"#f5f0e4",q:"#8d6e63",fat:1,x:e(-54,-42,16,20,"#ffe9b8",RD,3)}),
fat:p("M34 96Q26 50 76 54Q100 30 134 52Q178 54 168 96Q160 126 100 124Q44 126 34 96Z","#fff3d6","#c9a26a")+l("M60 82q20 -14 38 0M108 72q20 -10 34 6M80 104q22 -10 44 0","#e0b98a",3),
sesame:bowl(100,120,1.6)+Array.from({length:16},(_,i)=>e(56+i%8*12.5,80-(i>7?8:0),5,3,"#fff3c4","#b08a50",1.2)).join(""),
nuts:c(64,92,30,"#b98a5a")+l("M64 62V122M48 72q14 18 0 40M80 72q-14 18 0 40","#7a5230",2.5)+c(130,92,30,"#b98a5a")+l("M130 62V122M114 72q14 18 0 40M146 72q-14 18 0 40","#7a5230",2.5),
radish:p("M100 134Q62 100 74 66Q100 48 126 66Q138 100 100 134Z","#e57373","#b23b3b")+p("M100 60Q60 40 62 6Q92 14 100 58ZM100 60Q140 40 138 6Q108 14 100 58Z","#7cb342","#4f7a1f"),
fisho:g(100,76,2,fish(0,0,1)),
gourd:p("M100 40Q150 40 156 90Q152 134 100 134Q48 134 44 90Q50 40 100 40Z","#8bc34a","#4f7a1f")+l("M100 40V134M74 46Q56 88 76 130M126 46Q144 88 124 130","#4f7a1f",2.5)+l("M100 40Q100 18 118 12","#5d4037",7),
itran:jug(100,136,1.8,"#5d4037")+l("M150 40q10 -10 0 -20M166 46q12 -12 0 -26","#9e9e9e",3),
neft:bott(100,136,1.7,"#424242"),
robber:lamp(56,120,1.1,0)+l("M103 92q8 -10 0 -22","#90a4ae",3)+man(156,138,1.1,{goy:1,c:"#424242",a:[[-26,-58],[20,-40]]})+l("M127 74L104 52","#90a4ae",5),
sick:r(16,86,150,20,"#eceff1",5)+l("M16 60V136M166 86V136","#8d6e63",9)+e(44,74,15,13,"#f1c9a5","#c79a72")+p("M60 86Q100 54 164 80V90H60Z","#90a4ae")+l("M96 40h16l-16 18h16M126 16h20l-20 22h20","#5c6bc0",4),
savlamp:lamp(100,110,1.7,0)+l("M172 66q8 -12 0 -26","#90a4ae",3),
savoil:lamp(100,120,1.3,0)+bott(100,82,.95),
savwick:lamp(84,120,1.3,0)+l("M130 86Q150 60 178 52","#f5f0e4",10)+l("M168 54L184 48","#212121",10),
maas:bask(66,132,1.2)+apples(46,84,4)+bask(156,132,.7)+apples(144,104,2),
eiruv:e(70,80,50,50,"#f3dca8","#a9793a")+[[50,60],[80,54],[96,80],[62,88],[84,106],[44,92],[70,72]].map(a=>c(a[0],a[1],4,"#b98a4a","#8d6230",1)).join("")+house(158,128,.62)+house(158,66,.62),
candles:l("M60 132H82M118 132H140M71 132V84M129 132V84","#e6b93a",9)+r(64,48,14,36,"#fff",2,"#9e9e9e")+r(122,48,14,36,"#fff",2,"#9e9e9e")+fire(71,48,.9)+fire(129,48,.9),
kstraw:r(30,64,140,74,"#a9694a",6)+pot(66,64,1)+pot(134,64,1)+r(54,86,92,46,"#3e2415",8)+l("M66 130L92 100M84 130L78 100M100 130L118 98M124 130L108 104M134 130L130 100","#d9b44a",4),
kwood:r(30,64,140,74,"#a9694a",6)+pot(66,64,1)+pot(134,64,1)+r(54,86,92,46,"#3e2415",8)+p("M58 130Q76 106 100 112Q128 104 142 130Z","#cfd8dc","#90a4ae"),
pipe:p("M4 74q12 -12 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0V138H4Z","#ffab91","#e64a19")+l("M4 34H60Q78 34 78 60V96Q78 112 96 112H150Q170 112 170 92V44H196",S0,18)+l("M4 34H60Q78 34 78 60V96Q78 112 96 112H150Q170 112 170 92V44H196","#64b5f6",12)+steam(110,66,1)+steam(30,68,.8),
muliar:p("M44 40H124V124Q124 134 114 134H54Q44 134 44 124Z","#b0bec5","#455a64",3)+p("M48 62H120V122Q120 130 112 130H56Q48 130 48 122Z","#90caf9","#90caf9",1)+r(124,70,40,64,"#c98a5b",4)+coal(134,122,2)+coal(134,108,2)+steam(80,36,.8),
antichi:p("M44 30H156V80H44Z","#b0bec5","#455a64",3)+r(48,44,104,34,"#90caf9",2,"#90caf9")+r(44,80,112,54,"#c98a5b",4)+coal(60,120,7)+coal(66,106,6)+steam(96,26,.8),
oilcup:lamp(96,70,1.2)+p("M62 74q-5 9 0 13q5 -4 0 -13M62 92q-5 9 0 13q5 -4 0 -13","#e2b23a","#a87f12",1.5)+bowl(64,132,.9,"#b0bec5"),
sparkcup:lamp(76,70,1.2)+[[134,66],[146,78],[136,90],[150,98],[128,102]].map(a=>c(a[0],a[1],3.4,"#ff7043","#e64a19",1)).join("")+bowl(138,132,.9,"#b0bec5"),
peltpot:p("M36 130Q30 60 70 52H130Q170 60 164 130Z","#a9683a")+p("M66 54H134V40H66Z","#455a64")+c(100,34,6,"#455a64")+l("M56 84q8 6 0 16M84 74q8 6 0 16M116 80q8 6 0 16M142 90q8 6 0 16M72 112q8 6 0 12M126 110q8 6 0 12","#6d3b1a",3),
woolpot2:p("M34 126q-14 -12 0 -24q-8 -16 10 -22q0 -20 22 -20h68q22 0 22 20q18 6 10 22q14 12 0 24q-8 10 -24 6H58q-18 4 -24 -6Z","#f7f2e6","#a1887f")+l("M54 90q10 -10 20 0M88 80q10 -10 20 0M124 90q10 -10 20 0M70 112q10 -10 20 0M108 110q10 -10 20 0","#c9b99a",3)+p("M66 60H134V44H66Z","#455a64")+c(100,38,6,"#455a64")
});
P.SET({
"2-1":[W("Shabbos lights: not with wicks and oils that burn badly","במה אין מדליקין – פתילות ושמנים שאינם דולקים יפה","מ׳צינדט נישט שבת ליכט מיט א זאך וואס ברענט נישט גוט"),V([bar("r","Not for a wick ✗","פתילות שאין מדליקין בהן ✗","נישט פאר א קנויט ✗"),[["cedar","לכש",W("cedar threads","סיבי ארז","פעדעם פון א צעדער בוים")],["flaxr","חוסן",W("unfinished flax","פשתן שלא נופץ","נישט אויסגעארבעט פלאקס")],["silk","כלך",W("silk waste","פסולת משי","פסולת פון זייד")]],[["willow","פתילת האידן",W("willow threads","סיבי ערבה","פעדעם פון א ערבה בוים")],["desert","פתילת המדבר",W("desert grass","עשב מדברי","גראז פון מדבר")],["algae","ירוקה",W("green on water","ירק שעל פני המים","גרינס אויפן וואסער")]],bar("r","Not for oil ✗","שמנים שאין מדליקין בהם ✗","נישט פאר אויל ✗"),[["pitch","זפת",W("pitch","","פעך")],["wax","שעוה",W("wax","","וואקס")],["kik","שמן קיק",W("a bad oil","שמן גרוע","א שלעכטע אויל")]],[["tail","אליה",W("a sheep's fat tail","שומן זנב הכבש","דער פעטער עק פון א שעפס")],["fat","חלב",W("fat","שומן","א מין פעטנס")]]])],
"2-2":[W("One may light with every oil that burns well","מדליקין בכל השמנים שנמשכים אחר הפתילה","מ׳מעג צינדן מיט יעדע אויל וואס ברענט גוט"),V([[["sesame","שומשמין",W("sesame","","סעסעמי")],["nuts","אגוזים",W("nuts","","ניס")],["radish","צנונות",W("radishes","","רעטעך")]],[["fisho","דגים",W("fish","","פיש")],["gourd","פקועות",W("wild gourds","דלועין מדבריים","ווילדע קירבעס")],["itran","עטרן",W("tar oil","פסולת הזפת","פסולת פון זפת")],["neft","נפט",W("naphtha","","נאפט")]],CH("all of these are allowed","כולם מותרים","אלע זענען מותר"),bar("y","Rabbi Tarfon: only olive oil","רבי טרפון: רק שמן זית","רבי טרפון: נאר בוימל")])],
"2-5":[W("When is one liable for putting out a lamp on Shabbos?","המכבה את הנר – מתי חייב","ווען איז מען חייב אויף אויסלעשן א לאמפ?"),V([[["robber","מפני לסטים",W("afraid of robbers","פחד מגזלנים","פון מורא פאר גזלנים"),,W("exempt","פטור","פטור")],["sick","בשביל החולה",W("so a sick man can sleep","שיישן החולה","א חולה זאל שלאפן"),,W("exempt","פטור","פטור")]],bar("r","To save something: liable ✗","כחס על… – חייב ✗","כדי עפעס צו שפארן: חייב ✗"),[["savlamp","הנר",W("the lamp","","די לאמפ")],["savoil","השמן",W("the oil","","דאס בוימל")],["savwick","הפתילה",W("the wick","","דער קנויט")]],bar("y","Rabbi Yosi: liable only for the wick","רבי יוסי: חייב רק על הפתילה","רבי יוסי: חייב נאר ביים קנויט")])],
"2-7":[W("Three things one says at home on Friday close to night","שלשה דברים אומרים בביתו ערב שבת עם חשכה","דריי זאכן זאגט מען אין שטוב ערב שבת נאענט צו נאכט"),V([[["maas","עשרתם?",W("Did you separate maaser?","הפרשתם מעשר?","האט מען אפגעשיידט מעשר?")],["eiruv","ערבתם?",W("Did you make an eruv?","עשיתם עירוב?","האט מען געמאכט אן עירוב?")],["candles","הדליקו את הנר",W("Light the candles!","הדליקו!","צינדט די ליכט!")]]])],
"3-1":[W("One may leave a pot on a kirah when he cannot stir the coals","כירה – משהין עליה כשלא יבא לחתות בגחלים","מ׳מעג לאזן א טאפ אויף א כירה, ווען ער קען נישט מישן די קוילן"),V([[["kstraw","קש · גבבא",W("straw or twigs","מותר","שטרוי אדער שטעקלעך"),1],["kwood","גפת · עצים",W("coals out, or ash on them","רק אם גרף או נתן אפר","נאר אן קוילן, אדער מיט אש דערויף"),1]],BS("only hot water, and not put back","רק חמין, ואין מחזירין","נאר הייס וואסער, נישט צוריקשטעלן"),BH("also food, and may put back","גם תבשיל, ומחזירין","אויך עסן, און מ׳מעג צוריקשטעלן")])],
"3-4":[W("Water that became hot on Shabbos","סילון של צונן בחמי טבריא – מים שהוחמו בשבת","וואסער וואס איז הייס געווארן אום שבת"),V([[["pipe","סילון של צונן",W("a pipe of cold water through the hot springs","צינור מים קרים בתוך חמי טבריה","א רער קאלט וואסער אין הייסע וואסערן"),0]],bar("r","On Shabbos: no washing, no drinking","בשבת: אסור ברחיצה ובשתיה","אום שבת: נישט וואשן, נישט טרינקען"),[["muliar","מוליאר הגרוף",W("coals at the side","גחלים מן הצד","קוילן ביי דער זייט"),1,W("may drink","שותין הימנו","מ׳מעג טרינקען")],["antichi","אנטיכי",W("coals below – stays very hot","גחלים מתחת – חם מאד","קוילן פון אונטן – זייער הייס"),0,W("may not","אין שותין","מ׳טאר נישט")]]])],
"3-6":[W("Putting a dish under a lamp on Shabbos","נתינת כלי תחת הנר בשבת","לייגן א כלי אונטער א לאמפ אום שבת"),V([[["oilcup","לקבל שמן",W("to catch oil","שמן הנוטף","צו כאפן בוימל"),0,W("only before Shabbos","רק מבעוד יום","נאר פאר שבת")],["sparkcup","לקבל ניצוצות",W("to catch sparks","ניצוצות אש","צו כאפן פונקען"),1,W("but no water in it","ולא יתן מים","אבער אן וואסער")]]])],
"4-2":[W("A pot wrapped in hides or in wool","טומנין בשלחין ומטלטלין אותן, בגיזי צמר ואין מטלטלין","א טאפ איינגעוויקלט אין פעלן אדער אין וואל"),V([[["peltpot","שלחין",W("hides – may be moved","עורות – מטלטלין","פעלן מעג מען רירן"),1],["woolpot2","גיזי צמר",W("wool – may not be moved","צמר גזוז – אין מטלטלין","וואל טאר מען נישט רירן"),0]],bar("g","He lifts the cover and the wool falls by itself","נוטל את הכסוי והן נופלות","ער הייבט דעם דעקל, און די וואל פאלט אליין"),CH("may put the pot back if the hole stayed","נוטל ומחזיר, אם לא נתקלקלה הגומא","מ׳שטעלט צוריק, אויב דער לאך איז געבליבן")])]
},MAS);
TT("1-3",1,W("One does not read by an oil lamp on Shabbos","לא יקרא לאור הנר","מ׳ליינט נישט ביי א לאמפ פרייטאג צונאכטס"));
TT("2-3",0,W("Is a twisted rag already a wick?","פתילת הבגד שקפלה – האם היא כבר פתילה?","א צוזאמגעדרייטע שמאטע – איז עס שוין א קנויט?"));
TT("2-4",0,W("One does not put a dish of oil above the lamp","לא יתן שפופרת של ביצה מלאה שמן על פי הנר","מ׳לייגט נישט א כלי מיט בוימל איבער די לאמפ"));
TT("2-7",1,W("What may still be done when it is not clear if it is night?","ספק חשכה – מה מותר ומה אסור","וואס מעג מען נאך, ווען עס איז א ספק צי ס׳איז שוין נאכט?"));
TT("3-2",0,W("The smaller the hole, the hotter the oven","כירה כופח ותנור – איזה חם יותר","וואס קלענער דער לאך, אלץ הייסער דער אויוון"));
const pile=(q,x)=>p("M20 136Q50 76 100 66Q150 76 180 136Z",q)+(x||""),leaf=(x,y,k,q,o)=>g(x,y,k||1,p("M0 0Q-14 -16 0 -34Q14 -16 0 0Z",q||"#7cb342","#4f7a1f",2),o);
I({
gefes:pile("#6d5a2e",[[60,110],[84,92],[110,86],[134,104],[96,116],[150,120],[44,124],[120,122]].map(a=>e(a[0],a[1],7,5,"#8a9a4b","#4f5a1f",1.5)).join(""))+steam(96,56,.9),
zevel:pile("#795548",l("M60 116h20M90 96h22M126 112h20M84 124h20","#4e342e",4))+steam(96,56,.9),
sidp:p("M50 60H150L140 134H60Z","#90a4ae")+e(100,60,50,11,"#fff")+p("M66 58Q100 28 134 58Z","#fff","#b0bec5")+steam(96,34,.8),
salts:pile("#f5f5f5",l("M60 116h2M84 96h2M110 88h2M134 108h2M96 120h2M150 124h2","#90a4ae",5))+steam(96,56,.9),
teven:pile("#e8cf7a",l("M50 120l24 -14M70 96l26 8M104 84l22 14M120 116l26 -10M86 124l22 -8M140 126l16 4","#b8922e",4)),
zagin:pile("#fff",[[56,118],[78,100],[100,86],[122,100],[144,118],[78,124],[100,110],[122,124]].map(a=>c(a[0],a[1],12,"#8e4a9e","#5b2a68",2)+l(`M${a[0]-5} ${a[1]-3}q5 6 10 0`,"#e1bee7",2)).join("")).replace(/<path[^>]*>/,""),
mochin:pile("#fafafa",l("M50 118q12 -14 24 0M76 96q12 -14 24 0M104 88q12 -14 24 0M120 116q12 -14 24 0M88 122q12 -14 24 0","#bdbdbd",3)),
grass:[30,54,78,102,126,150].map((x,i)=>l(`M${x+10} 136Q${x} 90 ${x-6+i*2} ${40+i%2*18}M${x+16} 136Q${x+24} 90 ${x+30} ${52-i%2*16}`,"#689f38",6)).join(""),
kesus:p("M66 30L88 20Q100 32 112 20L134 30L164 66L142 80L132 66V136H68V66L58 80L36 66Z","#5c6bc0")+apples(146,130,3),
feather:p("M34 130Q40 40 150 14Q150 90 60 110Z","#eceff1","#78909c")+l("M34 130Q80 70 146 18M70 92l-6 -22M92 72l-4 -22M116 50l-2 -18M78 98l22 0M100 78l26 -2","#78909c",3),
nesores:pile("#e6bd84",[[60,118],[84,98],[108,86],[130,106],[98,118],[148,124]].map(a=>r(a[0],a[1],6,4,"#c18f4e",0,"#c18f4e")).join(""))+l("M30 40H150M34 40l6 8 6 -8 6 8 6 -8 6 8 6 -8 6 8 6 -8 6 8 6 -8 6 8 6 -8 6 8 6 -8 6 8 6 -8","#78909c",4)+r(150,30,30,20,"#8d6e63",5),
neores:pile("#efe6c4",l("M40 128q20 -30 40 -10t40 -20t40 20M56 108q20 -20 40 -6t36 -10M50 134q30 -20 60 -4t54 -8","#b8a565",2.5)),
eggpot:pot(74,124,1.7)+e(154,106,17,22,"#fff8e1","#a1887f")+steam(70,30,.9)+grd(20,130,170),
eggcloth:sun(160,28,1)+p("M20 110Q100 84 180 110L170 132Q100 108 30 132Z","#9fa8da")+e(100,98,38,12,"#fff")+c(100,95,10,"#ffb300","#f57c00"),
eggsand:sun(160,28,1)+pile("#e3c07c",e(100,72,16,20,"#fff8e1","#a1887f")).replace("M20 136","M10 140")+p("M60 98Q100 70 140 98L180 136H20Z","#e3c07c","#e3c07c",1),
spicepot:pot(88,132,1.9)+steam(84,30,.9)+g(158,50,1,r(-12,-28,24,34,"#e0b97f",5)+c(-4,12,2.4,"#5d4037")+c(4,20,2.4,"#5d4037")+c(-6,26,2.4,"#5d4037"),30),
spicebowl:bowl(92,122,2,"#e8e2d0")+e(92,82,62,9,"#c9833e")+g(158,40,1,r(-12,-28,24,34,"#e0b97f",5)+c(-4,12,2.4,"#5d4037")+c(4,20,2.4,"#5d4037")+c(-6,26,2.4,"#5d4037"),50)
});
P.SET({
"3-3":[W("One may not roast an egg even without fire","אין נותנין ביצה בצד המיחם שתתגלגל","מ׳טאר נישט בראטן אן איי, אפילו נישט אויפן פייער"),V([[["eggpot","בצד המיחם",W("beside a hot kettle","ליד קומקום חם","נעבן א הייסן קעסל"),0],["eggcloth","סודרין",W("on a sun-hot cloth","בד שחם מהשמש","אויף א הייסן טוך"),0],["eggsand","חול",W("in hot sand","חול חם","אין הייסן זאמד"),0]],bar("y","Rabbi Yosi: on a cloth it is allowed","רבי יוסי מתיר בסודרין","רבי יוסי: אויף א טוך מעג מען")])],
"3-5":[W("Spices go only into a second dish","לא יתן תבלין לאילפס, אבל נותן לקערה","מ׳לייגט נישט געווירץ אין א הייסן טאפ, נאר אין א שיסל"),V([[["spicepot","אילפס · קדירה",W("the pot from the fire","כלי ראשון","דער טאפ פון פייער"),0,W("it cooks","מבשל","עס קאכט")],["spicebowl","קערה · תמחוי",W("a bowl poured from it","כלי שני","א שיסל – כלי שני"),1,W("it does not cook","אינו מבשל","עס קאכט נישט")]]])],
"4-1":[W("A pot is wrapped only in what keeps its heat, not in what adds heat","במה טומנין ובמה אין טומנין","מ׳וויקלט איין א טאפ נאר אין א זאך וואס מאכט אים נישט הייסער"),V([bar("r","Makes it hotter: never ✗","מוסיף הבל: אסור ✗","מאכט נאך הייסער: מ׳טאר נישט ✗"),[["gefes","גפת",W("olive waste","פסולת זיתים","פסולת פון איילבערטן")],["zevel","זבל",W("manure","","מיסט")],["salts","מלח · חול",W("salt, sand","","זאלץ, זאמד")],["sidp","סיד",W("lime","","ווייסע קאלך")]],bar("y","Only when dry","רק יבשים","נאר ווען עס איז טרוקן"),[["teven","תבן",W("straw","","שטרוי")],["zagin","זגין",W("grape skins","קליפות ענבים","שאלעכץ פון טרויבן")],["mochin","מוכין",W("soft rags","מטליות רכות","שמאטעס")],["grass","עשבים",W("grass","","גראז")]],bar("g","Only keeps the heat ✓","רק שומר החום ✓","האלט נאר די היץ: מ׳מעג ✓"),[["kesus","כסות · פירות",W("clothes, fruit","בגדים","קליידער, פירות")],["feather","כנפי יונה",W("feathers","נוצות","פעדערן")],["nesores","נסורת",W("sawdust","שבבי עץ","שטויב פון געזעגטן האלץ")],["neores","נעורת",W("fine flax waste","פסולת פשתן","פסולת פון פלאקס")]]])]
},MAS);
const CB=P.I.camelok[1].replace(/<path d="M205 28.*$/,""),camel=(x,y,k,b)=>g(x,y,k,CB+(b||"")),face=(b,q)=>p("M20 140Q24 104 76 100V84H124V100Q176 104 180 140Z","#6d5a8a","#43375a")+p("M54 60Q50 4 100 2Q150 4 146 60Q144 96 126 104H74Q56 96 54 60Z",q||"#a08fc0","#43375a")+e(100,60,30,36,"#d6cbe6","#8d7ab0")+(b||""),ear=b=>p("M70 30Q80 4 114 10Q146 20 138 58Q134 84 114 92Q108 122 86 124Q66 122 72 100Q60 60 70 30Z","#f1c9a5","#b57f55")+l("M88 38Q104 22 120 40Q126 62 106 76Q92 86 98 100","#b57f55",4)+(b||""),leg=(x,y,k,b)=>g(x,y,k||1,p("M-16 -96H16V-26Q18 -14 44 -10V4H-16Z","#f1c9a5","#c79a72")+(b||""));
I({
mardaas:bst(100,136,1.15,{q:"#9e9e9e",ass:1,x:p("M-36 -72Q-4 -80 28 -70L26 -34Q-6 -24 -38 -36Z","#ffcc80",RD,3)+l("M0 -30V-24M-10 -28q10 14 20 0",RD,3)}),
lvuvin:bst(100,136,1.15,{q:"#8d6e63",wool:"#efe6d2",ram:1,x:p("M-6 -34H26L20 -8H0Z","#a9562f",RD,3)+l("M-6 -34Q10 -28 26 -34",RD,3)}),
kvunos:bst(100,136,1.15,{q:"#8d6e63",wool:"#fff",x:p("M-46 -74Q0 -92 40 -70L38 -34Q-4 -20 -48 -34Z","#90caf9",RD,3)}),
shchuzos:bst(104,136,1.15,{q:"#8d6e63",wool:"#efe6d2",x:p("M-44 -62Q-66 -74 -58 -88Q-40 -84 -34 -66Z","#f5f0e4",RD,3)+l("M-50 -80L-30 -60",RD,4)}),
tzruros:bst(100,136,1.15,{q:"#a1887f",goat:1,x:p("M-26 -32Q-14 -10 0 -30Z","#ffccbc",RD,3)+l("M-26 -32Q-40 -56 -20 -72M0 -30Q8 -52 -8 -72",RD,3)}),
metut:camel(0,-20,.85,p("M36 122l-10 18h22Z","#ef9a9a",RD,3)+l("M36 108v14",RD,4)),
akud:camel(0,-20,.85,l("M50 138H76M130 138H156M48 144H78M128 144H158",RD,5)),
kesher:camel(-4,50,.45)+camel(96,50,.45)+l("M86 72Q94 92 116 90",RD,4),
yad:camel(-10,40,.5)+camel(-14,-10,.42)+man(152,138,1.05,{a:[[-32,-60],[20,-40]]})+l("M100 58Q106 80 120 74M76 6Q110 30 120 74",RD,3.5),
zug:bst(94,136,1.15,{q:"#9e9e9e",ass:1,x:l("M36 -66Q40 -44 52 -46",RD,3)+p("M44 -46q0 -12 8 -12t8 12l4 8H40Z","#e6b93a",RD,2.5)+c(52,-35,3,RD,RD)}),
sulam:bst(94,136,1.15,{q:"#9e9e9e",ass:1,x:l("M24 -78L52 -46M36 -90L60 -58M28 -74L40 -86M36 -64L48 -76M44 -54L56 -66",RD,4)}),
retzua:bst(100,136,1.15,{q:"#9e9e9e",ass:1,x:l("M16 -14H28M28 -14H40M16 -20H28",RD,6)}),
chickt:hen(100,130,1.9)+l("M88 110h10M106 110h12M98 112l6 14M112 112q8 12 16 6",RD,4),
agala:bst(110,130,1.1,{q:"#8d6e63",wool:"#efe6d2",x:p("M-54 -44Q-74 -30 -72 -12H-52Z","#ffe9b8")+r(-84,-12,40,6,"#b98a52",0,RD)+c(-76,-1,6,"#fff",RD,3)+c(-52,-1,6,"#fff",RD,3)}),
chanun:bst(90,136,1.15,{q:"#8d6e63",wool:"#efe6d2",x:l("M76 -58L92 -46M78 -52L90 -62",RD,4)}),
gimon:bst(96,136,1.05,{q:"#c98a5b",x:l("M24 -78H56M28 -78V-46M52 -78V-46M24 -46H56",RD,5)}),
kupad:bst(100,136,1.15,{q:"#fafafa",cow:1,x:p("M-28 -34Q-14 -6 2 -32Z","#8d6e63",RD,3)+l("M-22 -24l-6 6M-14 -18v8M-6 -22l6 8",RD,3)}),
karneha:bst(100,136,1.15,{q:"#fafafa",cow:1,x:l("M46 -98L68 -100",RD,6)}),
hthread:face(l("M58 40Q46 80 34 120M66 26Q50 70 44 124M142 40Q154 80 166 120M134 26Q150 70 156 124",RD,4)),
totefes:face(l("M60 36Q100 24 140 36",RD,10)),
sanvut:face(l("M60 36Q100 24 140 36","#c9a227",5)+l("M66 40V84M134 40V84",RD,4)+c(66,88,5,"#e6b93a",RD)+c(134,88,5,"#e6b93a",RD)),
kavul:face(p("M56 44Q60 0 100 0Q140 0 144 44Q100 26 56 44Z","#ffcdd2",RD,3.5)),
irzahav:face(p("M54 34H146L142 10L124 22L118 2L100 18L82 2L76 22L58 10Z","#ffd54f",RD,3)),
katla:face(l("M76 100Q100 116 124 100",RD,8)),
nezem:face(c(100,70,9,"none",RD,4)),
ringno:c(100,84,44,"none","#d4a017",14)+c(100,84,51,"none","#8a6400",1.5),
needno:l("M30 126L164 20","#90a4ae",10)+l("M160 24L174 10","#546e7a",10),
nails:p("M20 100Q30 60 70 66Q110 80 176 90V108H20Z","#a9683a")+l("M40 108v14M70 108v14M100 108v14M130 108v14M160 108v14",RD,6)+l("M60 66Q80 34 110 80","#6d3b1a",7),
onesand:leg(66,130,1.05,p("M-20 -2H46V8H-20Z","#8d5a2b",RD,3)+l("M-14 -4Q6 -30 30 -8",RD,4))+leg(136,130,1.05),
tefil:r(66,34,68,60,"#111",3,"#000")+r(50,92,100,14,"#111",2,"#000")+l("M50 98H14Q4 110 20 124H70M150 98H186","#111",8)+tx(100,78,"ש",40,"#eee"),
kameya:l("M60 10Q100 90 140 10","#8d6e63",4)+r(70,60,60,66,"#efe0c4",5,RD)+l("M80 78H120M80 90H120M80 102H110","#6d4c41",3),
shiryon:p("M58 24L84 14Q100 30 116 14L142 24L152 60L132 66V134H68V66L48 60Z","#b0bec5","#455a64",3)+l("M68 74H132M68 88H132M68 102H132M68 116H132M80 66V134M100 40V134M120 66V134","#607d8b",2.5),
kasda:p("M48 100Q44 24 100 20Q156 24 152 100H128V72H72V100Z","#b0bec5","#455a64",3)+l("M100 20V72M100 20Q90 4 110 0",RD,5),
magaf:leg(80,132,1.15,p("M-19 -84H19V-34H-19Z","#b0bec5","#455a64")+l("M-19 -70H19M-19 -56H19M-19 -44H19","#607d8b",3)),
sword:l("M40 126L150 16","#90a4ae",12)+l("M46 88L82 124",S0,8)+l("M34 134L60 106",S0,12),
bow:l("M60 10Q150 70 60 132","#8d5a2b",7)+l("M60 10V132","#90a4ae",3)+l("M30 71H160M146 60L162 71L146 82",RD,4),
shield:p("M100 8Q140 24 160 20Q166 100 100 136Q34 100 40 20Q60 24 100 8Z","#c98a5b","#5d4037",4)+c(100,66,18,"#e6b93a","#8a6400",3),
club:l("M46 130L112 50","#8d5a2b",12)+c(128,34,24,"#a1887f",S0,3)+l("M128 6V-2M156 34H164M148 14L154 8M148 54L154 60M108 14L102 8",S0,5),
spear:l("M30 134L150 26","#8d5a2b",7)+p("M140 20L176 2L164 42Z","#90a4ae","#455a64"),
hairown:face(l("M58 40Q46 80 34 120M66 26Q50 70 44 124M142 40Q154 80 166 120M134 26Q150 70 156 124","#6d4c41",4)),
wigyard:house(48,130,.8)+l("M96 130V86H190V130M96 100H190M116 86V130M140 86V130M164 86V130","#8d6e63",4)+g(142,80,.62,p("M-42 20Q-46 -40 0 -44Q46 -40 42 20Q30 -10 0 -10Q-30 -10 -42 20Z","#6d4c41")),
moch:ear(p("M88 56q-4 -12 10 -12q12 -4 14 8q8 10 -4 14q-14 6 -20 -10Z","#fff",RD,3)),
pilpel:c(66,66,15,"#5d4037")+c(60,62,3,"#8d6e63","#8d6e63")+c(98,84,15,"#5d4037")+c(70,102,15,"#5d4037")+g(150,90,1,p("M-20 -34H20L24 34H-24Z","#fff","#78909c")+tx(0,12,"⁘",26,"#78909c")),
tooth:p("M70 30Q100 14 130 30Q146 60 130 84Q124 130 114 130Q108 130 104 96H96Q92 130 86 130Q76 130 70 84Q54 60 70 30Z","#ffd54f","#b8860b",3),
sela:p("M20 74Q60 40 104 62Q140 84 182 88V112H20Z","#a9683a")+l("M64 62Q84 30 116 72","#6d3b1a",8)+e(100,120,26,7,"#e6b93a",RD,4)+coin(160,40,1.5),
earthr:ear(l("M82 108Q74 124 84 138M88 108Q94 122 86 138",RD,4)),
reul:p("M20 140Q24 104 76 100H124Q176 104 180 140Z","#455a64","#263238")+p("M50 70Q46 2 100 2Q154 2 150 70Q148 112 128 120H72Q52 112 50 70Z","#546e7a","#263238")+r(66,42,68,16,"#37474f",7,"#263238"),
prufa:p("M60 20Q100 40 140 20L172 134H28Z","#7e57c2","#4527a0")+l("M100 34L96 134","#4527a0",3)+c(100,46,10,"#bdbdbd",RD,3)+l("M86 42Q100 62 114 42",RD,4),
pstone:p("M40 10Q100 40 160 10L184 134H16Z","#7e57c2","#4527a0")+l("M100 28V134","#4527a0",3)+c(100,54,22,"#cfd8dc",RD,4)+l("M80 70Q100 86 120 70",RD,5),
pcoin:p("M40 10Q100 40 160 10L184 134H16Z","#7e57c2","#4527a0")+l("M100 28V134","#4527a0",3)+coin(100,54,1.8)+l("M80 74Q100 88 120 74",RD,5),
kitea:g(100,136,1.25,p("M-15 -78Q0 -86 15 -78L18 -40H-18Z","#2f3e4e")+c(0,-95,12.5,"#f1c9a5","#c79a72")+p("M-12.5 -97A12.5 12.5 0 0 1 12.5 -97Z","#111","#111",1)+l("M-8 -40V-3H-14","#1f2933",8)+l("M8 -40V0",RD,7)+l("M-14 -72L-24 -42M14 -72L30 -50","#2f3e4e",8)+l("M30 -56V0","#8d6e63",4)),
smuch:g(90,130,1.2,p("M-20 -70Q-4 -78 12 -70L14 -14H-20Z","#2f3e4e")+c(-4,-88,12.5,"#f1c9a5","#c79a72")+p("M-16.5 -90A12.5 12.5 0 0 1 8.5 -90Z","#111","#111",1)+l("M-8 -14V0H-46M8 -14L20 0H-20","#1f2933",9)+r(-18,-6,22,10,"#c98a5b",4,RD)+r(12,-6,22,10,"#c98a5b",4,RD)),
kise:g(100,130,1.2,p("M-15 -78Q0 -86 15 -78L18 -22H-18Z","#2f3e4e")+c(0,-95,12.5,"#f1c9a5","#c79a72")+p("M-12.5 -97A12.5 12.5 0 0 1 12.5 -97Z","#111","#111",1)+l("M-30 -22H30M-24 -22V4M24 -22V4",RD,6)+l("M-14 -70L-34 -14M14 -70L34 -14","#2f3e4e",8)),
mask:p("M50 30Q100 0 150 30Q160 90 100 134Q40 90 50 30Z","#ffcc80",RD,4)+e(78,60,12,8,"#fff")+e(122,60,12,8,"#fff")+l("M80 98Q100 112 120 98",S0,4)+l("M50 44Q20 50 10 30M150 44Q180 50 190 30","#8d6e63",3),
boykn:man(100,138,1.25,{c:"#1e88e5"})+l("M76 60Q100 80 124 60",RD,4)+c(88,68,4,RD,RD)+c(100,71,4,RD,RD)+c(112,68,4,RD,RD),
bells:p("M66 20L88 10Q100 22 112 10L134 20L160 60L142 70L134 58L142 120H58L66 58L58 70L40 60Z","#8e24aa","#4a148c")+[66,88,112,134].map(x=>p(`M${x-7} 126q0 -12 7 -12t7 12l3 6h-20Z`,"#e6b93a",RD,2)).join(""),
locust:p("M40 92Q60 66 130 74L150 80Q162 86 150 96L60 100Z","#8bc34a","#4f7a1f")+l("M96 92L70 50L52 128M150 78L176 58","#4f7a1f",5)+c(146,84,3,"#111")+e(40,118,15,10,"#fff8e1",RD,3),
foxt:p("M70 30Q120 10 134 34Q126 110 78 134Q96 80 70 30Z","#fffde7",RD,4)+l("M80 40Q104 30 126 40","#bcaaa4",3),
nailh:p("M60 24H140V40H60Z","#90a4ae","#455a64",3)+p("M88 40H112L106 118L100 136L94 118Z","#90a4ae","#455a64",3)
});
const wg=(s,q)=>s;
P.SET({
"5-2":[W("What guards an animal it may wear on Shabbos","חמור יוצא במרדעת – דבר השומר את הבהמה מותר","א זאך וואס היט די בהמה, מעג זי טראגן אום שבת"),P.WL([["sh_mardaas","מרדעת",W("a blanket, tied on","שמיכה קשורה","א דעקע, צוגעבונדן")],["sh_lvuvin","לבובין",W("a leather on the ram","עור לאיל","א לעדער אויפן ווידער")],["sh_shchuzos","שחוזות",W("the tail tied up","הזנב קשור למעלה","דער עק ארויפגעבונדן")],["sh_kvunos","כבונות",W("a cloth over the wool","בד על הצמר","א טוך אויף די וואל")],["sh_tzruros","צרורות",W("the udder tied","הדד קשור","די מילך צוגעבונדן")],bar("g","Tanna Kamma ✓: all allowed","תנא קמא ✓: הכל מותר","תנא קמא ✓: אלעס מעג מען"),bar("y","Rabbi Yosi: only the cloth over the wool","רבי יוסי: רק הכבונות","רבי יוסי: נאר דער טוך אויף די וואל")])],
"5-3":[W("How an animal may not go out on Shabbos","במה אינה יוצאה – לא במטוטלת, לא עקוד ולא רגול","ווי אזוי א בהמה טאר נישט ארויסגיין אום שבת"),V([[["metut","מטוטלת",W("a rag on the tail","מטלית בזנב","א שמאטע אויפן עק"),0],["akud","עקוד · רגול",W("tied legs","רגלים קשורות","געבונדענע פיס"),0]],[["kesher","לא יקשור זה בזה",W("tied one to the other","קשורים זה לזה","איינער צום אנדערן געבונדן"),0],["yad","חבלים לתוך ידו",W("all ropes in his hand","החבלים בידו","אלע שטריק אין זיין האנט"),1]]])],
"5-4":[W("What does not guard the animal is a load, and may not go out","דבר שאינו שומר את הבהמה הוא משוי – אין יוצאין בו","א זאך וואס היט נישט די בהמה איז א משא"),P.WL([["sh_zug","זוג",W("a bell","פעמון","א גלעקל")],["sh_sulam","סולם",W("sticks around the neck","מקלות סביב הצואר","הילצלעך ארום האלדז")],["sh_retzua","רצועה",W("a strap on the leg","על הרגל","א רימען אויפן פוס")],["sh_chickt","חוטין",W("threads on hens","לתרנגולים","פעדעם אויף הינער")],["sh_agala","עגלה",W("a wagon under the tail","תחת הזנב","א וועגעלע אונטערן עק")],["sh_chanun","חנונות",W("a twig in the nose","קיסם באף","א שטעקעלע אין נאז")],["sh_gimon","גימון",W("a small yoke","עול קטן","א קליינער עול")],["sh_kupad","עור הקופד",W("prickly skin","עור קוצים","א שטעכעדיגע הויט")],["sh_karneha","בין קרניה",W("a strap on the horns","רצועה","א רימען אויף די הערנער")]])],
"6-1":[W("Ornaments a woman may not go out with, since she may take them off to show","במה אשה יוצאה ובמה אינה יוצאה","א פרוי גייט נישט ארויס מיט צירונג וואס זי קען אויסטון און ווייזן"),V([[["hthread","חוטי צמר",W("threads in the hair","חוטים בשער","פעדעם אין די האר")],["totefes","טוטפת",W("a forehead band","סרט במצח","א באנד אויפן שטערן")],["sanvut","סנבוטין",W("hanging ornaments","תכשיט תלוי","הענגענדיגע צירונג")]],[["kavul","כבול",W("a cap","כובע קטן","א קאפל")],["irzahav","עיר של זהב",W("a gold crown","עטרת זהב","א גאלדענע קרוין")],["katla","קטלא",W("a tight neckband","ענק צמוד","אן ענגער האלדזבאנד")]],[["nezem","נזמי האף",W("a nose ring","נזם","א נאז־רינג")],["ringno","טבעת בלא חותם",W("a ring without a seal","","א רינג אן א חותם")],["needno","מחט שאינה נקובה",W("a needle without a hole","בלי חור","א נאדל אן א לעכל")]],bar("y","If she went out: no chatas","אם יצאת אינה חייבת חטאת","איז זי ארויס: נישט חייב קיין חטאת")])],
"6-2":[W("What a man may not go out with on Shabbos","לא יצא האיש בסנדל המסומר","מיט וואס א מאן טאר נישט ארויסגיין אום שבת"),V([[["nails","סנדל המסומר",W("a sandal with nails","עם מסמרים","א סאנדאל מיט טשוועקעס")],["onesand","יחיד",W("one sandal, without a wound","סנדל אחד בלי מכה","איין סאנדאל, אן א וואונד")],["tefil","תפילין",W("tefillin","","תפילין")],["kameya","קמיע",W("not from an expert","שלא מן המומחה","נישט פון א מומחה")]],[["shiryon","שריון",W("armor","בגד ברזל","א פאנצער")],["kasda","קסדא",W("an iron helmet","כובע ברזל","אן אייזערן היטל")],["magaf","מגפיים",W("iron leggings","גרבי ברזל","אייזערנע זאקן")]],bar("y","If he went out: no chatas","אם יצא אינו חייב חטאת","איז ער ארויס: נישט חייב קיין חטאת")])],
"6-4":[W("A man may not go out with weapons","לא יצא האיש לא בסייף ולא בקשת","א מאן טאר נישט ארויסגיין מיט כלי זיין"),V([[["sword","סייף",W("a sword","חרב","א שווערד")],["bow","קשת",W("a bow","","א בויגן")],["shield","תריס",W("a shield","מגן","א שילד")]],[["club","אלה",W("a club","מקל קרב","א שטעקן צו שלאגן")],["spear","רומח",W("a spear","חנית","א שפיז")]],bar("y","Rabbi Eliezer: they are his ornament","רבי אליעזר: תכשיטין הן לו","רבי אליעזר: עס איז אים א צירונג"),CH("only a disgrace – liable","אינן אלא לגנאי – חייב","נאר א בזיון – חייב חטאת")])],
"6-5":[W("What a woman may go out with on Shabbos","יוצאה אשה בחוטי שער","מיט וואס א פרוי מעג ארויסגיין אום שבת"),V([[["hairown","חוטי שער",W("hair threads","","פעדעם פון האר"),1],["wigyard","כבול · פאה נכרית",W("only in the yard","רק לחצר","נאר אין הויף"),1]],[["moch","מוך באזנה",W("wool in her ear","צמר רך","וואטע אין אויער"),1],["pilpel","פלפל · מלח",W("in the mouth since Friday","בפה מערב שבת","אין מויל, פון פאר שבת"),1],["tooth","שן תותבת",W("a false gold tooth","שן של זהב","א געמאכטער צאן"),,W("Rebbi: yes · Chachamim ✓: no","רבי מתיר · חכמים ✓ אוסרין","רבי: יא · חכמים ✓: ניין")]]])],
"6-6":[W("What is needed or usual to wear, one may go out with","יוצאין בסלע שעל הצינית","מיט א זאך וואס מ׳טראגט פאר א צורך, מעג מען ארויסגיין"),V([[["sela","סלע שעל הצינית",W("a coin on a foot wound","מטבע על מכה","א מטבע אויף א וואונד"),1],["earthr","חוטין · קיסמין",W("in girls' ears","באזני הבנות","מיידלעך, אין די אויערן"),1]],[["reul","רעולות",W("the face covered","פנים מכוסות","דאס פנים פארדעקט"),1],["prufa","פרופות",W("a cloak fastened with a stone","מעיל סגור באבן","א מאנטל צוגעמאכט מיט א שטיינדל"),1]]])],
"6-7":[W("A woman may fasten her cloak around a stone instead of a button","פורפת על האבן ועל האגוז ועל המטבע","זי מעג צומאכן איר מאנטל ארום א שטיינדל, ווי א קנעפל"),V([[["pstone","אבן · אגוז",W("a stone or a nut","","א שטיינדל אדער א נוס"),1],["pcoin","מטבע",W("a coin: not for the first time on Shabbos","לא לכתחילה בשבת","א מטבע: נישט צום ערשטן מאל אום שבת"),0]]])],
"6-8":[W("What a man without a foot may go out with on Shabbos","הקיטע – במה הוא יוצא בשבת","מיט וואס גייט א מאן וואס אים פעלט א פוס?"),V([[["kitea","קב של קיטע",W("a wooden leg","רגל של עץ","א הילצערנער פוס"),0],["smuch","סמוכות",W("leather knee pads","כריות עור לברכים","לעדערנע קישעלעך אויף די קני"),1]],[["kise","כסא",W("a stool he drags himself on","כסא שנגרר בו","א בענקל וואס ער שלעפט זיך"),0],["mask","אנקטמין",W("masks","מסכות","מאסקעס"),0]],bar("y","Rabbi Meir: the wooden leg is allowed · Rabbi Yosi ✓: not","בקב: רבי מאיר מתיר · רבי יוסי ✓ אוסר","הילצערנער פוס: רבי מאיר מותר · רבי יוסי ✓ אסור")])],
"6-9":[W("Boys may go out with knots and princes with bells","הבנים יוצאין בקשרים ובני מלכים בזוגין","יינגלעך מעגן ארויסגיין מיט קניפ, און קעניגס קינדער מיט גלעקלעך"),V([[["boykn","קשרים",W("tied threads as a remedy","חוטים קשורים לסגולה","געבונדענע פעדעם פאר א סגולה"),1],["bells","זוגין",W("bells sewn on the clothes","פעמונים בבגד","גלעקלעך אויפן בגד"),1]],bar("g","And so may everyone ✓","וכל אדם ✓","און אזוי מעג יעדער ✓")])],
"6-10":[W("May one go out with a remedy?","יוצאין בביצת החרגול – משום רפואה","מעג מען ארויסגיין מיט א רפואה?"),V([[["locust","ביצת החרגול",W("a locust egg – for the ear","ביצת חגב – לאוזן","אן איי פון א היישעריק – פארן אויער")],["foxt","שן שועל",W("a fox's tooth – for sleep","לשינה","א צאן פון א פוקס – צו שלאפן")],["nailh","מסמר הצלוב",W("a gallows nail – for a wound","למכה","א טשוועק פון א תליה – פאר א וואונד")]],bar("g","Rabbi Meir: allowed – what heals is allowed ✓","רבי מאיר מתיר – יש בו רפואה מותר ✓","רבי מאיר: מותר – וואס היילט, מעג מען ✓"),bar("y","Chachamim: darkei ha'Emori","חכמים: דרכי האמורי","חכמים: אסור, דרכי האמורי")])]
},MAS);
TT("6-4",1,W("A garter is allowed, but with a chain it is not","בירית טהורה ויוצאין בה, כבלים אין יוצאין בהם","א זאקן־בענדל מעג מען, אבער נישט מיט א קייטל"));
I({birit:e(60,70,34,16,"none","#c9a227",12)+e(140,70,34,16,"none","#c9a227",12),kvalim:e(48,64,32,15,"none","#c9a227",12)+e(152,64,32,15,"none","#c9a227",12)+[74,86,99,113,126].map((x,i)=>e(x,[84,94,98,94,84][i],8,5,"none",RD,3.5)).join("")});
SETN("6-4",1,W("A garter is allowed, but with a chain it is not","בירית טהורה ויוצאין בה, כבלים אין יוצאין בהם","א זאקן־בענדל מעג מען, אבער נישט מיט א קייטל"),V([[["birit","בירית",W("a garter","רצועה לגרביים","א זאקן־בענדל"),1],["kvalim","כבלים",W("with a chain","עם שרשרת","מיט א קייטל"),0]]]));
const wheat=(x,y,k)=>g(x,y,k||1,l("M0 0V-60","#c9a227",4)+[0,12,24,36].map(d=>e(-6,-58+d,4,8,"#e6b93a","#a87f12",1.5)+e(6,-58+d,4,8,"#e6b93a","#a87f12",1.5)).join("")+e(0,-70,4,8,"#e6b93a","#a87f12",1.5)),hand=(x,y,k,o,s)=>g(x,y,k||1,p("M-44 -10H-8L8 -18Q16 -18 14 -10L10 -6H34Q40 -5 38 1H40Q44 6 38 9Q40 15 33 16Q34 22 26 22H-6L-14 16H-44Z","#f1c9a5","#c79a72")+r(-60,-14,18,34,s||"#2f3e4e",3,"#1c252e"),o),cal=(n,q)=>r(30,14,140,118,"#fff",8)+r(30,14,140,26,q||RD,8)+tx(100,102,n,50),goat=(x,y,k)=>bst(x,y,k,{q:"#efe6d2",goat:1}),q2=(x,y)=>tx(x,y,"?",44,RD),wall=(n,x)=>Array.from({length:n},(_,i)=>r(30+i%3*46+(Math.floor(i/3)%2?-14:0)+14,112-Math.floor(i/3)*24,44,22,"#c98a5b",2,"#7a4a2b")).join("");
I({
g1:goat(96,136,1.15),
g3:goat(48,70,.55)+goat(140,70,.55)+goat(94,136,.55),
gmany:[[36,62],[92,62],[148,62],[36,132],[92,132],[148,132]].map(a=>goat(a[0],a[1],.42)).join(""),
zorea:hand(76,36,1.1,18)+[[118,72],[130,84],[112,92],[138,102],[122,110],[146,120],[104,112]].map(a=>e(a[0],a[1],5,3.4,"#c98a1f","#7a5210",1.2)).join("")+p("M10 138Q20 122 40 126Q70 118 100 126Q140 118 190 128V140H10Z","#8d6e4a"),
choresh:l("M20 60L96 70L176 40","#8d5a2b",9)+l("M96 70L70 20","#8d5a2b",8)+p("M84 72L112 74L76 128Z","#90a4ae","#455a64")+p("M6 120Q40 108 74 122T140 118T196 122V140H6Z","#8d6e4a"),
kotzer:wheat(50,136,1.4)+wheat(80,136,1.5)+wheat(66,132,1.2)+l("M170 136V104","#8d5a2b",11)+l("M170 104Q176 40 104 56Q150 62 150 100","#78909c",7),
meamer:[64,82,100,118,136].map((x,i)=>g(x,134,1.5,wheat(0,0,1),(i-2)*7)).join("")+l("M58 90Q100 104 142 90",RD,8),
dash:bst(76,112,.95,{q:"#a1887f",cow:1})+p("M6 138Q20 114 60 118T140 116T196 138Z","#e8cf7a","#b8922e")+wheat(156,132,.9)+wheat(176,136,.8),
zore:l("M20 136L96 60","#8d5a2b",8)+l("M96 60L120 24M96 60L132 40M96 60L136 60","#8d5a2b",6)+l("M126 14q14 -8 24 2M142 30q14 -8 24 2M144 50q14 -8 26 2","#d9b44a",4)+[[120,84],[128,98],[118,112],[134,118],[124,130]].map(a=>e(a[0],a[1],5,3.4,"#c98a1f","#7a5210",1.2)).join("")+l("M160 80h30M150 96h40","#90caf9",4),
borer:e(76,112,64,20,"#d9c2a0")+[[44,106],[62,100],[80,106],[98,100],[56,116],[76,118],[96,114],[112,108]].map(a=>e(a[0],a[1],6,4,"#c98a1f","#7a5210",1.2)).join("")+c(150,60,11,"#78909c")+c(172,84,9,"#78909c")+g(116,40,.8,hand(0,0,1,40)),
tochen:e(100,112,70,18,"#90a4ae")+r(30,84,140,28,"#b0bec5",0,"#90a4ae")+e(100,84,70,18,"#cfd8dc")+r(46,54,108,28,"#b0bec5",0,"#90a4ae")+e(100,54,54,14,"#cfd8dc")+e(100,54,12,5,"#5d4037")+l("M140 50V18","#8d5a2b",9)+l("M24 124q-10 6 -14 12M176 124q10 6 14 12","#f5f0dc",8),
meraked:p("M40 34H160L150 66H50Z","#d8a95f")+l("M50 66H150",S0,3)+[56,70,84,98,112,126,140].map((x,i)=>l(`M${x} 74v${20+i%3*12}`,"#e8dfc2",4)).join("")+p("M40 136Q70 108 100 108Q130 108 160 136Z","#fff8e1","#c9b48a"),
lash:bowl(100,124,2.2)+p("M42 80Q52 48 100 56Q148 46 158 80Z","#f3e3bd","#c9a76a")+hand(62,34,.8,58)+g(140,34,1,`<g transform="scale(-1 1)">${hand(0,0,.8,58)}</g>`),
gozez:bst(80,134,1,{q:"#8d6e63",wool:"#fff"})+g(156,34,.9,l("M-26 -20L20 22M26 -20L-20 22","#78909c",7)+c(-25,28,9,"none",RD,5)+c(25,28,9,"none",RD,5)),
menapetz:p("M20 96q10 -20 26 -8q12 -18 28 -4q18 -10 26 8q-10 26 -40 22q-34 4 -40 -18Z","#fff","#a1887f")+r(96,34,84,20,"#8d6e63",4)+l("M104 54V96M118 54V96M132 54V96M146 54V96M160 54V96M172 54V96","#8d6e63",5)+l("M96 104q40 -8 84 0M96 114q40 -8 84 0",RD,2.5),
toveh:p("M40 40q10 -26 34 -16q22 -8 26 14q6 24 -24 24q-36 4 -36 -22Z","#fff","#a1887f")+l("M96 50Q130 60 140 84",RD,3)+l("M140 40V134","#8d5a2b",6)+e(140,96,20,14,"#ef9a9a",RD)+e(140,120,16,5,"#8d5a2b"),
meisach:l("M24 20H176M24 128H176","#8d5a2b",10)+[40,58,76,94,112,130,148,164].map(x=>l(`M${x} 24V124`,RD,3)).join(""),
nirin:l("M20 18H180","#8d5a2b",9)+l("M70 22V54M130 22V54M70 86V130M130 86V130","#8d6e63",4)+e(70,70,11,17,"none",RD,5)+e(130,70,11,17,"none",RD,5)+l("M10 84L70 70L190 40M20 116L130 70L190 60","#5c6bc0",3),
oreg:l("M24 14H176M24 132H176","#8d5a2b",9)+[44,66,88,110,132,154].map(x=>l(`M${x} 18V128`,"#90a4ae",3)).join("")+[96,108,120].map((y,j)=>l("M34 "+y+[44,66,88,110,132,154].map((x,i)=>`Q${x} ${y+((i+j)%2?-9:9)} ${x+11} ${y}`).join(""),RD,4)).join(""),
potzea:l("M10 50Q50 40 86 50M10 84Q50 74 86 84M120 44Q160 54 194 44M120 90Q160 80 194 90",RD,5)+g(102,70,.95,l("M-26 40L14 -40M26 40L-14 -40","#78909c",7)+c(-28,48,9,"none",S0,5)+c(28,48,9,"none",S0,5)),
kosher:l("M6 70H60Q90 70 100 48Q112 26 128 44Q140 66 106 76Q80 84 78 98Q80 116 100 104Q116 90 128 72H194","#a9753a",9),
matir:l("M6 86Q50 100 78 72Q96 50 82 30","#a9753a",9)+l("M194 86Q150 100 122 72Q104 50 118 30","#a9753a",9)+l("M40 40l-20 -12M160 40l20 -12",RD,4),
tofer:p("M14 40H100V126H14Z","#90caf9","#1e88e5")+p("M92 40H186V126H92Z","#a5d6a7","#388e3c")+l("M96 54L96 70M96 82V98",RD,6)+l("M96 98Q120 130 150 84",RD,3)+l("M150 84L176 34","#78909c",6),
korea:p("M24 20H90L78 40L94 58L78 78L94 98L80 128H24Z","#90caf9","#1e88e5")+p("M176 20H112L100 40L116 58L100 78L116 98L102 128H176Z","#90caf9","#1e88e5"),
tzod:bst(96,130,1,{q:"#c98a5b",deer:1})+l("M10 20Q100 60 190 6M20 60Q100 96 186 50M30 104Q100 126 180 94M50 28L56 120M96 38V126M146 24L140 118","#6d4c41",2.5),
shochet:bst(76,132,.95,{q:"#c98a5b",deer:1})+g(160,60,1,r(-10,-44,20,62,"#cfd8dc",3,"#607d8b")+r(-7,18,14,30,"#5d4037",4)),
mafshit:bst(70,130,.8,{q:"#e6b8a0",deer:1})+p("M130 40Q152 48 170 36Q190 60 184 110Q160 100 134 116Q122 80 130 40Z","#a9683a"),
moleach:p("M30 94Q60 78 100 88Q150 74 174 96Q170 126 100 124Q36 128 30 94Z","#a9683a")+g(100,36,1,p("M-18 -30H18L22 14H-22Z","#fff","#78909c"),140)+[[70,60],[84,70],[62,76],[92,56],[76,84]].map(a=>c(a[0],a[1],2.8,"#fff","#607d8b",1)).join(""),
memachek:p("M20 110Q90 78 182 104L176 134H26Z","#a9683a")+g(116,64,1,p("M-44 0H44L36 22H-36Z","#b0bec5","#455a64")+r(-60,-4,18,18,"#5d4037",4)+r(42,-4,18,18,"#5d4037",4),14)+l("M40 92q6 -10 14 -8M62 86q6 -10 14 -8","#fff",3),
mechatech:p("M24 36Q100 20 176 36V122Q100 136 24 122Z","#a9683a")+l("M100 28V130M24 78H176","#fff",4)+g(100,78,.8,l("M-26 40L14 -40M26 40L-14 -40","#90a4ae",8)+c(-28,48,9,"none",RD,5)+c(28,48,9,"none",RD,5),24),
kotev:p("M30 26H140V130H30Z","#fffde7")+tx(84,98,"אב",56,"#111")+g(158,66,.9,p("M-14 60L30 -56L40 -50L-4 62Z","#cfd8dc","#607d8b")),
mochek:p("M30 26H150V130H30Z","#fffde7")+tx(112,98,"א",56,"#111")+tx(64,98,"ב",56,"#cfd8dc")+g(58,74,1,r(-20,-14,40,26,"#ef9a9a",5,RD),-24),
boneh:wall(9)+g(164,40,.9,r(-22,-10,44,20,"#c98a5b",2,"#7a4a2b"))+l("M164 56V74M158 68l6 8l6 -8",RD,4),
soter:wall(5)+g(150,60,1,r(-22,-10,44,20,"#c98a5b",2,"#7a4a2b"),40)+g(172,112,1,r(-22,-10,44,20,"#c98a5b",2,"#7a4a2b"),-30)+g(80,44,1,l("M0 0L-40 -30","#8d5a2b",8)+r(-10,-18,20,36,"#78909c",3),20),
mechabe:l("M40 128L160 108M40 108L160 128","#6d4c41",12)+fire(100,112,1.4)+p("M130 6L186 20L176 60L120 44Z","#90a4ae")+l("M122 42Q100 50 104 78M128 46Q112 56 114 84","#42a5f5",6),
mavir:l("M40 128L160 108M40 108L160 128","#6d4c41",12)+fire(100,112,2.2),
patish:p("M54 100H140V126H54Z","#e6b93a","#8a6400")+g(112,64,1,l("M0 0L62 -46","#8d5a2b",9)+r(-26,-18,34,40,"#78909c",4),-10)+l("M60 88l-12 -10M86 84v-14M136 88l12 -10",RD,4),
motzi:house(50,132,1)+man(142,138,1.05,{a:[[-26,-44],[28,-44]]})+r(118,82,30,24,"#d8a95f",3,RD)+grd(96,139,100),
keep:r(40,10,120,126,"#a9683a",4)+r(52,22,96,48,"#f6e7c1",2)+r(52,78,96,48,"#f6e7c1",2)+bread(82,68,.6)+jug(126,68,.6)+coin(76,114,.9)+coin(92,114,.9)+coin(84,104,.9)+apples(118,116,3),
junk:man(66,138,1.1,{a:[[-22,-40],[36,-52]]})+p("M112 80l16 -10l18 8l-6 16l-22 2Z","#a1887f")+q2(168,80),
mcow:bst(66,136,1.05,{q:"#fff",cow:1,x:l("M80 -60l16 4M80 -64l18 -4","#d9b44a",4)})+l("M150 110l20 -14M156 122l26 -8M150 126h30","#d9b44a",5),
mcamel:camel(-20,0,.8)+l("M160 118l20 -14M160 130l26 -8M150 132h30","#9ccc65",5),
mlamb:bst(70,134,.95,{q:"#8d6e63",wool:"#fff"})+wheat(160,134,.9)+wheat(176,136,.8),
mgoat:bst(70,134,.95,{q:"#a1887f",goat:1})+l("M150 136Q146 110 138 96M160 136Q160 104 162 90M170 136Q176 112 186 98","#689f38",5)
});
const M39=(a,cols)=>{const o=[];let i=0;cols.forEach(n=>{o.push(a.slice(i,i+n));i+=n});return V(o)};
P.SET({
"7-1":[W("How many chataos for melachos done by mistake?","כלל גדול בשבת – כמה חטאות חייב","וויפיל חטאות ברענגט ווער עס האט געטון מלאכות בשוגג?"),V([[["g1","שוכח עיקר שבת",W("never knew of Shabbos","לא ידע משבת","ווייסט גארנישט פון שבת"),,W("one chatas","חטאת אחת","איין חטאת")],["g3","יודע עיקר שבת",W("forgot that today is Shabbos","שכח שהיום שבת","ווייסט נישט אז היינט איז שבת"),,W("one per Shabbos","על כל שבת","איינס פאר יעדן שבת")],["gmany","יודע שהוא שבת",W("does not know it is forbidden","לא ידע שאסור","ווייסט נישט אז עס איז אסור"),,W("one per melacha","על כל אב מלאכה","איינס פאר יעדע אב מלאכה")]]])],
"7-3":[W("One is liable only for carrying what is worth keeping","כל הכשר להצניע – חייב עליו","מ׳איז חייב נאר אויף א זאך וואס איז ווערט אוועקצולייגן"),V([[["keep","כשר להצניע",W("people keep it","דרך להצניעו","מענטשן לייגן עס אוועק"),,W("everyone is liable","כל אדם חייב","יעדער איז חייב")],["junk","אינו כשר להצניע",W("people do not keep it","אין דרך להצניעו","מענטשן לייגן עס נישט אוועק"),,W("only he who kept it","רק המצניעו","נאר דער וואס האט עס אוועקגעלייגט")]]])],
"7-4":[W("How much animal food makes one liable?","המוציא תבן כמלא פי פרה, עצה כמלא פי גמל, עשבים כמלא פי גדי","וויפיל בהמה־עסן מאכט חייב?"),V([[["mcow","תבן",W("straw","","שטרוי"),,W("a cow's mouthful","כמלא פי פרה","א קו׳ס מויל פול")],["mcamel","עצה",W("bean stalks","קש של קטנית","שטענגלעך פון בעבלעך"),,W("a camel's mouthful","כמלא פי גמל","א קעמל׳ס מויל פול")]],[["mlamb","עמיר",W("stalks of grain","קש של שבלים","שטענגלעך פון תבואה"),,W("a lamb's mouthful","כמלא פי טלה","א לעמל׳ס מויל פול")],["mgoat","עשבים",W("grass","","גראז"),,W("a kid's mouthful","כמלא פי גדי","א ציגעלע׳ס מויל פול")]],bar("g","People's food: the size of a dried fig","אוכלי אדם: כגרוגרת","מענטשן־עסן: ווי א געטריקנטע פייג")])]
},MAS);
SETN("7-2",1,W("39 melachos: 11 for making bread","ל״ט מלאכות: סדר הפת – 11","39 מלאכות: 11 פאר מאכן ברויט – סדר הפת"),M39([["zorea","זורע",W("sowing","","זייען")],["choresh","חורש",W("plowing","","אקערן")],["kotzer","קוצר",W("reaping","","שניידן תבואה")],["meamer","מעמר",W("bundling","אוסף אלומות","צוזאמנעמען")],["dash","דש",W("threshing","","אויסקלאפן")],["zore","זורה",W("winnowing","מפזר ברוח","ווארפן אין ווינט")],["borer","בורר",W("sorting","","אויסקלייבן")],["tochen","טוחן",W("grinding","","מאלן")],["meraked","מרקד",W("sifting","מנפה","זיפן")],["lash","לש",W("kneading","","קנעטן")],["ovbread","אופה",W("baking","","באקן")]],[4,4,3]));
SETN("7-2",2,W("39 melachos: 13 for making cloth","ל״ט מלאכות: סדר הבגד – 13","39 מלאכות: 13 פאר מאכן שטאף – סדר הבגד"),M39([["gozez","גוזז",W("shearing","","שערן וואל")],["washer","מלבן",W("washing","כיבוס","אויסוואשן")],["menapetz","מנפץ",W("combing","סורק","קעמען")],["woolpot","צובע",W("dyeing","","פארבן")],["toveh","טווה",W("spinning","עושה חוטים","מאכן פעדעם")],["meisach","מיסך",W("stretching threads","מותח חוטים","אנציען פעדעם")],["nirin","עושה בתי נירין",W("loops for the threads","לולאות לחוטים","רינגלעך פאר די פעדעם")],["oreg","אורג",W("weaving","","וועבן")],["potzea","פוצע",W("cutting threads","חותך חוטים","שניידן פעדעם")],["kosher","קושר",W("tying","","מאכן א קנופ")],["matir","מתיר",W("untying","פותח קשר","אויפבינדן")],["tofer","תופר",W("sewing","","נייען")],["korea","קורע",W("tearing","","רייסן")]],[4,3,3,3]));
SETN("7-2",3,W("39 melachos: 7 for making leather","ל״ט מלאכות: סדר העור – 7","39 מלאכות: 7 פאר מאכן לעדער – סדר העור"),M39([["tzod","צד צבי",W("trapping a deer","","כאפן א הירש")],["shochet","שוחטו",W("shechting","","שעכטן")],["mafshit","מפשיטו",W("skinning","מסיר העור","אראפנעמען די הויט")],["moleach","מולחו",W("salting","","זאלצן")],["hide","מעבד",W("tanning","עיבוד העור","מאכן לעדער")],["memachek","ממחק",W("smoothing","מסיר השער","גלאט מאכן")],["mechatech","מחתך",W("cutting to size","חותך למידה","שניידן אויף מאס")]],[4,3]));
SETN("7-2",4,W("39 melachos: writing, building, fire and carrying – 8","ל״ט מלאכות: כתיבה, בנין, אש, הוצאה – 8","39 מלאכות: 8 פון שרייבן, בויען, פייער און טראגן"),M39([["kotev","כותב",W("writing","","שרייבן")],["mochek","מוחק",W("erasing","","אויסמעקן")],["boneh","בונה",W("building","","בויען")],["soter","סותר",W("breaking down","הורס","צעברעכן")],["mechabe","מכבה",W("putting out","","אויסלעשן")],["mavir","מבעיר",W("kindling","מדליק","אנצינדן")],["patish","מכה בפטיש",W("the last blow","גמר מלאכה","דער לעצטער קלאפ")],["motzi","מוציא",W("carrying out","","ארויסטראגן")]],[4,4]));
TT("7-2",0,W("All 39 melachos at one glance","אבות מלאכות ארבעים חסר אחת – במבט אחד","אלע 39 אבות מלאכות מיט איין בליק"));
const kos=(x,y,k,q,h)=>g(x,y,k||1,p("M-24 -70H24Q24 -34 5 -30V-8H20V0H-20V-8H-5V-30Q-24 -34 -24 -70Z","#eceff1","#607d8b")+p(`M-22 ${h||-60}H22Q18 -36 4 -34H-4Q-18 -36 -22 ${h||-60}Z`,q,q,.5)),eye=(x,y,k,q)=>g(x,y,k||1,p("M-46 0Q0 -40 46 0Q0 34 -46 0Z","#fff",S0,3)+c(0,-3,16,"#6d4c41")+c(0,-3,7,"#111")+(q||"")),egg=(x,y,k)=>e(x,y,20*(k||1),25*(k||1),"#fff8e1","#a1887f"),ptr=(x,y)=>"",reviis=(q)=>g(100,136,1.7,r(-22,-72,44,72,"#eef4f6",5,"#607d8b")+r(-20,-50,40,48,q,3,q)+l("M22 -50h10",RD,4));
I({
wine:kos(100,136,1.75,"#8e244d",-56),
milk:kos(76,136,1.6,"#fff",-30)+p("M140 60Q164 44 184 60Q164 74 140 60Z","#e57373","#b23b3b")+l("M112 70q14 -14 24 -10",RD,3),
honey:p("M30 30H110V60Q110 70 100 70H40Q30 70 30 60Z","#ffb300","#c77800")+r(26,18,88,14,"#ffe082",4)+l("M100 70Q110 90 130 98","#ffb300",8)+p("M110 100Q150 84 190 104V136H110Z","#f1c9a5","#c79a72")+e(150,108,18,7,"#ffb300",RD,3),
oilfoot:bott(50,130,1.3)+p("M110 130V60H142V104Q170 108 190 122V136H110Z","#f1c9a5","#c79a72")+c(188,124,7,"#e2b23a",RD,3),
watereye:eye(120,66,1.5)+p("M34 40q-20 34 0 44q20 -10 0 -44Z","#64b5f6","#1e88e5")+l("M50 90Q80 120 116 100","#e2b23a",9),
rviis:reviis("#90caf9"),
ropeh:g(100,136,1.5,bask(0,0,1))+l("M52 80Q100 -10 148 80",RD,6),
gemih:p("M40 52H160L144 104H56Z","#d8a95f")+l("M56 104H144M70 104v18M90 104v18M110 104v18M130 104v18","#e8dfc2",4)+l("M60 52Q100 -14 140 52","#7cb342",7),
kabala:p("M50 10H150V132L136 124L122 132L108 124L94 132L80 124L66 132L50 124Z","#fffde7")+l("M66 34H134M66 50H134M66 66H110","#90a4ae",4)+c(124,94,16,"none",RD,4)+l("M114 94h20",RD,3),
erased:bott(100,138,1.6)+r(84,22,32,24,"#efe6c4",3,RD)+l("M86 30h28M86 38h28","#cfc49a",2.5),
kamleather:l("M56 4Q100 60 144 4","#8d6e63",4)+r(66,44,68,74,"#a9683a",6,RD)+l("M66 60H134","#fff",2),
klaf:p("M40 24H160V120H40Z","#f3e3bd")+e(40,72,8,48,"#e0c78f")+e(160,72,8,48,"#e0c78f")+l("M60 44H140M60 60H140M60 76H140M60 92H120","#5d4037",4),
twoot:p("M30 20H170V126H30Z","#fffde7")+tx(100,100,"אב",76,"#111"),
kchol:eye(100,80,1.8,l("M-46 0Q0 -40 46 0",RD,6))+l("M150 10L116 44","#37474f",8),
glue:l("M20 130L140 40","#8d5a2b",9)+c(142,38,11,"#ffd54f",RD,3)+g(160,40,.6,hen(0,30,1,"#90a4ae")),
pitchb:bott(70,136,1.6)+p("M54 14H86V30H54Z","#111")+c(70,20,3,"#fff",RD,3)+e(154,120,28,14,"#111")+l("M154 106Q150 92 158 84","#111",7),
waxh:p("M20 16H180V130H20Z","#c98a5b")+c(100,72,22,"#fff3c4",RD,4)+l("M20 54H78M122 54H180M20 92H78M122 92H180","#7a4a2b",3),
charsis:p("M50 60H150L138 128H62Z","#90a4ae","#455a64")+e(100,60,50,12,"#c4603c",RD,4)+e(100,60,34,7,"#ffca28")+fire(70,146,.6)+fire(130,146,.6),
bran:p("M50 66H150L138 130H62Z","#90a4ae","#455a64")+p("M44 66Q56 38 100 38Q144 38 156 66Z","#d7a860",RD,3)+l("M70 56l4 -4M90 50l4 -4M112 50l4 -4M132 58l4 -4M100 60l4 -4","#8d6230",3),
lime:p("M40 50H130L120 128H50Z","#90a4ae")+e(85,50,45,11,"#fff")+l("M100 50L170 8","#8d5a2b",7)+p("M84 40L106 34L110 56L88 60Z","#fff","#90a4ae"),
sealb:p("M36 40Q100 20 164 40V130H36Z","#e0c78f")+l("M84 40Q100 10 116 40","#8d6230",6)+c(100,84,24,"#c4603c",RD,3)+tx(100,94,"ח",28,"#fff"),
seall:p("M20 34H180V126H20Z","#fffde7")+l("M20 34L100 92L180 34","#8d6e63",3)+c(100,88,13,"#c4603c",RD,3),
leek:l("M100 132V80","#fff",22)+l("M100 132V80","#c8e6c9",16)+p("M92 84Q60 40 40 10Q80 30 98 80ZM100 80Q94 30 104 4Q118 30 108 80ZM108 84Q140 40 160 10Q124 30 102 80Z","#558b2f","#33691e")+p("M50 138Q100 112 150 138Z","#6d4c41"),
sandl:p("M60 66H140L130 128H70Z","#90a4ae")+e(100,66,40,10,"#fff")+l("M96 64L160 12","#8d5a2b",7)+pile("#e3c07c").replace("M20 136Q50 76 100 66Q150 76 180 136Z","M4 138Q26 104 54 138Z"),
pen:l("M30 126L166 18","#c9a227",12)+p("M30 126L20 140L46 126L38 116Z","#111")+l("M66 98l8 10M104 68l8 10M138 40l8 10","#8a6400",3),
bones:l("M50 106L120 36","#f5f0e4",20)+l("M50 106L120 36","#bcaaa4",2)+c(42,98,11,"#f5f0e4")+c(56,112,11,"#f5f0e4")+c(114,30,11,"#f5f0e4")+c(128,44,11,"#f5f0e4")+g(158,134,1,e(0,-70,13,20,"#e0c78f",RD,3)+l("M0 -50V0",RD,6)),
glass:p("M20 40L70 24L84 74L44 92Z","#b3e5fc","#0288d1")+l("M70 130L184 46","#8d5a2b",9)+p("M170 40L196 34L186 58Z","#8d5a2b",RD,3)+l("M84 60Q120 30 160 40",RD,3),
stonet:hand(60,96,1.1,-24)+c(112,58,12,"#90a4ae",S0,3)+g(166,56,.7,hen(0,20,1,"#7986cb"))+l("M126 50q10 -8 16 -8",RD,3),
shb:r(20,20,160,24,"#c98a5b",3)+r(20,52,160,24,"#c98a5b",3)+r(20,104,160,24,"#c98a5b",3)+p("M70 80L120 76L128 98L78 100Z","#a1887f",RD,3),
shf:p("M40 60L150 50Q160 110 100 116Q50 112 40 60Z","#a1887f",RD,3)+coal(70,60,5)+fire(98,54,.9),
shr:p("M20 50L180 40Q176 130 100 132Q26 126 20 50Z","#a1887f",RD,3)+p("M34 66Q100 58 168 62Q160 120 100 122Q42 116 34 66Z","#90caf9","#1e88e5",1.5),
carryp:man(90,138,1.15,{a:[[-26,-60],[26,-60]]})+r(62,54,56,30,"#d8a95f",4,RD),
touchp:man(56,138,1.15,{a:[[-22,-40],[42,-58]]})+r(118,72,56,64,"#d8a95f",4,RD),
sinai:p("M10 134L80 24L104 60L122 40L190 134Z","#8d9a6a")+[[40,30],[100,16],[164,30]].map((a,i)=>c(a[0],a[1],14,"#ffe082",RD,2.5)+tx(a[0],a[1]+8,"אבג"[i],21)).join(""),
bathb:p("M30 76H170Q164 130 130 130H70Q36 130 30 76Z","#eceff1","#607d8b",3)+p("M38 80q12 -8 24 0t24 0t24 0t24 0t24 0L156 100H44Z","#64b5f6","#1e88e5",1.5)+c(100,54,17,"#f1c9a5","#c79a72")+p("M66 88Q100 60 134 88Z","#f1c9a5","#c79a72")+l("M140 10V40M154 14V42M126 14V38","#42a5f5",4),
sair:bst(90,136,1.15,{q:"#efe6d2",goat:1,x:l("M50 -86q10 8 18 2M56 -88Q44 -112 20 -108M58 -88Q70 -116 86 -112",RD,6)}),
oilb:bott(100,136,1.75),
drink:kos(100,136,1.75,"#64b5f6",-56),
cookegg:p("M40 74H140L128 112H52Z","#607d8b","#37474f")+l("M140 80L190 66","#37474f",8)+egg(90,60,1)+l("M50 134L130 124M50 124L130 134","#8d5a2b",8)+fire(90,128,.5),
spice:egg(110,96,1.4)+g(44,36,1,r(-14,-28,28,38,"#e0b97f",5)+c(-4,16,2.4,"#5d4037")+c(4,24,2.4,"#5d4037"),-40)+[[70,64],[80,76],[66,80],[90,66]].map(a=>c(a[0],a[1],2.6,"#5d4037")).join(""),
dyecl:bowl(70,130,1.5,"#a1887f")+e(70,100,50,8,"#c62828")+r(140,20,44,44,"#ef9a9a",2,RD)+l("M140 64Q120 80 100 98",RD,4),
soap:r(20,70,84,50,"#c8e6c9",12,"#66bb6a")+c(40,54,10,"#fff","#90caf9")+c(66,44,14,"#fff","#90caf9")+c(92,56,9,"#fff","#90caf9")+r(130,30,50,50,"#fff",2,RD),
pepper:[[60,60],[100,50],[140,64],[76,100],[120,104]].map(a=>c(a[0],a[1],18,"#5d4037")+l(`M${a[0]-8} ${a[1]-4}q8 6 16 0`,"#8d6e63",2.5)).join(""),
metals:p("M30 90L50 60H110L130 90V120H30Z","#cfd8dc","#607d8b")+p("M90 60L104 34H156L172 60V88H132Z","#ffd54f","#b8860b"),
mstone:p("M40 124V60H30V44H60V60H140V44H170V60H160V124Z","#cfd8dc","#607d8b")+l("M40 84H160M40 104H160M80 60V84M120 60V84M64 84V104M104 84V104M144 84V104","#90a4ae",2.5)+g(170,128,1,p("M-14 0L-8 -16L10 -14L16 0Z","#cfd8dc",RD,3)),
oldsef:p("M30 24H170L160 60L174 90L160 124H40L52 90L30 60Z","#efdcae")+l("M60 44H140M64 60H134M68 76H140M64 92H130","#8d6e63",3)+[[60,110],[120,40],[144,80]].map(a=>c(a[0],a[1],6,"#fff",RD,2.5)).join(""),
spices:bowl(100,126,1.8)+pile("#8e6a3a").replace("M20 136Q50 76 100 66Q150 76 180 136Z","M44 88Q70 44 100 40Q130 44 156 88Z")+l("M80 34q-8 -10 0 -20M100 28q-8 -10 0 -20M120 34q-8 -10 0 -20","#ba68c8",3),
peddler:bask(100,134,1.6)+g(70,84,.6,bott(0,0,1,"#ba68c8"))+g(100,82,.6,bott(0,0,1,"#66bb6a"))+g(130,84,.6,bott(0,0,1,"#ff8a65")),
seeds:p("M50 60Q50 40 70 40H130Q150 40 150 60L140 130H60Z","#d7c29a")+l("M70 40Q100 56 130 40","#8d6230",4)+[[60,20],[80,10],[100,22],[120,10],[140,20]].map(a=>e(a[0],a[1],6,4,"#7cb342","#33691e",1.5)).join(""),
twos:e(70,72,18,30,"#fff8e1","#a1887f",3)+e(130,72,18,30,"#fff8e1","#a1887f",3)+l("M70 52V90M130 52V90","#d7ccc8",2.5),
locl:P.I.sh_locust[1].replace(/<ellipse.*$/,"")+l("M20 60l-12 -10M20 84H4","#90a4ae",3),
locd:g(180,20,1,`<g transform="scale(-1 -1) translate(0 -140)">${P.I.sh_locust[1].replace(/<ellipse.*$/,"").replace(/#8bc34a/g,"#bcaaa4").replace(/#4f7a1f/g,"#6d4c41")}</g>`),
vbird:g(100,136,1.8,hen(0,0,1,"#ffb74d"))+l("M10 20Q60 4 60 40","#558b2f",4)+c(56,46,6,"#7b1fa2")+c(66,54,6,"#7b1fa2"),
sample:p("M34 120V44H166V120Z","#fffde7")+r(80,60,40,40,"#ef9a9a",2,RD),
heal:bott(70,136,1.5,"#81c784")+g(144,84,1,r(-30,-12,60,24,"#f1c9a5",10)+r(-10,-12,20,24,"#fff",2)+l("M-5 0H5M0 -5V5",RD,4),-24),
threshold:r(120,10,14,116,"#8d6e63")+r(100,122,56,14,"#a1887f",2,RD)+man(60,136,1,{a:[[-20,-40],[34,-20]]})+r(108,98,28,24,"#d8a95f",3,RD),
halfout:r(92,10,14,104,"#8d6e63")+r(70,118,60,16,"#a1887f",2)+g(122,118,1.3,bask(0,0,1))+apples(100,74,5),
front2b:man(100,138,1.15,{a:[[-22,-40],[22,-40]]})+r(120,60,28,26,"none",3,"#90a4ae")+r(50,60,30,28,"#d8a95f",3,RD)+l("M134 50Q100 10 66 48M74 38l-10 12l14 2",RD,4),
back2f:man(100,138,1.15,{a:[[-22,-40],[22,-40]]})+r(50,60,28,26,"none",3,"#90a4ae")+r(120,60,30,28,"#d8a95f",3,RD)+l("M66 50Q100 10 134 48M124 38l12 12l-14 2",RD,4),
sinar:p("M60 20H140L170 132H30Z","#ce93d8","#6a1b9a")+l("M60 20H140","#6a1b9a",9)+l("M60 20L24 30M140 20L176 30","#6a1b9a",5)+p("M84 60H116V90Q100 100 84 90Z","#e1bee7",RD,3)
});
I({bag1:P.I.sh_seeds[1]});
P.SET({
"8-1":[W("How much of each drink makes one liable for carrying?","המוציא יין כדי מזיגת הכוס – שיעור משקין","וויפיל פון יעדן געטראנק מאכט חייב?"),V([[["wine","יין",W("enough for a cup","כדי מזיגת כוס","גענוג פאר א כוס")],["milk","חלב",W("one swallow","כדי גמיעה","איין שלונג")],["honey","דבש",W("to put on a wound","כדי ליתן על המכה","צו שמירן א וואונד")]],[["oilfoot","שמן",W("a baby's small toe","אצבע קטנה של קטן","א קינד׳ס קליין פינגערל פון פוס")],["watereye","מים",W("to mix an eye salve","לשוף בהם קילור","צו מישן א זאלב פאר די אויגן")],["rviis","שאר משקין",W("a revi'is","ברביעית","א רביעית")]],bar("y","Rabbi Shimon: all of them a revi'is","רבי שמעון: כולן ברביעית","רבי שמעון: אלע א רביעית")])],
"8-2":[W("How much rope and paper makes one liable?","המוציא חבל כדי לעשות אזן לקופה, נייר כדי לכתוב קשר מוכסין","וויפיל שטריק און פאפיר מאכט חייב?"),V([[["ropeh","חבל",W("a basket handle","אוזן לקופה","א הענטל פאר א קארב")],["gemih","גמי",W("to hang up a sifter","תלוי לנפה","צו אויפהענגען א זיפ")]],[["kabala","נייר",W("for a tax receipt","קשר מוכסין","א קבלה (רעסיט) פון א מוכס")],["erased","נייר מחוק",W("around a flask's mouth","על פי צלוחית","ארום דאס מויל פון א פלעשל")]]])],
"8-3":[W("How much leather and ink makes one liable?","עור כדי לעשות קמיע, דיו כדי לכתוב שתי אותיות","וויפיל לעדער און טינט מאכט חייב?"),V([[["kamleather","עור",W("to make a kameya","קמיע","צו מאכן א קמיע")],["klaf","קלף",W("the parsha of Shema","פרשת שמע","די פרשה פון שמע")]],[["twoot","דיו",W("two letters","שתי אותיות","צו שרייבן צוויי אותיות")],["kchol","כחול",W("paint for one eye","לעין אחת","פארב פאר איין אויג")]]])],
"8-4":[W("How much glue, wax and lime makes one liable?","דבק כדי ליתן בראש השבשבת, שעוה כדי ליתן על פי נקב קטן","וויפיל קלעב, וואקס און קאלך מאכט חייב?"),V([[["glue","דבק",W("on a stick to catch birds","בראש השבשבת","אויף א שטעקן צו כאפן פייגל")],["pitchb","זפת · גפרית",W("to stop a flask, with a hole","לעשות נקב","פארמאכן א פלעשל מיט א לעכל")],["waxh","שעוה",W("to stop a small hole","נקב קטן","צו פארשטאפן א לעכל")]],[["charsis","חרסית",W("the rim of a gold pot","פי כור של זהב","דאס מויל פון א גאלדשמיד׳ס טאפ")],["bran","סובין",W("bran, to cover that pot","על פי הכור","קלייען, צו צודעקן דעם טאפ")],["lime","סיד",W("to smear on a little girl","לסוד קטנה","צו שמירן א קליין מיידל")]]])],
"8-5":[W("How much earth and sand makes one liable?","אדמה כחותם המרצופים, זבל וחול הדק כדי לזבל","וויפיל ערד, מיסט און זאמד מאכט חייב?"),V([[["seall","אדמה",W("a seal on a letter","חותם האיגרות","א חותם אויף א בריוו")],["leek","זבל · חול הדק",W("for one leek","לזבל כרישא","פאר איין כרישא (ליק)")]],[["sandl","חול הגס",W("on a spoon of plaster","על מלא כף סיד","מיט א לעפל ווייסע קאלך")],["pen","קנה",W("to make a pen","לעשות קולמוס","צו מאכן א פעדער")]],bar("g","Like the Chachamim ✓ for earth and manure","באדמה ובזבל כחכמים ✓","ביי ערד און מיסט ווי די חכמים ✓")])],
"8-6":[W("How much bone, glass and stone makes one liable?","עצם כדי לעשות תרוד, זכוכית כדי לגרור בה, צרור כדי לזרוק בעוף","ווי גרויס מוז זיין א ביין, גלאז אדער שטיין?"),V([[["bones","עצם",W("to make a spoon","לעשות תרווד","צו מאכן א לעפל")],["glass","זכוכית",W("to smooth a weaving stick","לגרור ראש הכרכר","גלאט צו מאכן א שטעקעלע פון וועבן")],["stonet","צרור אבן",W("to throw at a bird","לזרוק בעוף","צו ווארפן אויף א פויגל")]],bar("y","Rabbi Eliezer ben Yaakov: to throw at an animal","רבי אליעזר בן יעקב: לזרוק בבהמה","רבי אליעזר בן יעקב: אויף א בהמה")])],
"8-7":[W("How big must a piece of broken pottery be?","חרס – כמה שיעורו","ווי גרויס מוז זיין א שטיקל צעבראכענע כלי?"),V([[["shb",W("Rabbi Yehuda","רבי יהודה","רבי יהודה"),W("to put between boards","ליתן בין פצים לחברו","צו לייגן צווישן ברעטער")],["shf",W("Rabbi Meir","רבי מאיר","רבי מאיר"),W("to scoop up fire","לחתות בו את האור","צו שעפן פייער")],["shr",W("Rabbi Yosi ✓","רבי יוסי ✓","רבי יוסי ✓"),W("to hold a revi'is","לקבל בו רביעית","צו האלטן א רביעית")]]])],
"9-1":[W("Does carrying an avodah zarah make a person tamei?","עבודה זרה – האם מטמאה במשא כנדה","ווערט מען טמא פון טראגן אן עבודה זרה?"),V([[["carryp",W("Rabbi Akiva","רבי עקיבא","רבי עקיבא"),W("also by carrying","גם במשא","אויך ווען מ׳טראגט זי")],["touchp",W("Chachamim ✓","חכמים ✓","חכמים ✓"),W("only by touching","רק במגע","נאר ווען מ׳רירט זי אן")]]])],
"9-3":[W("Three things learned from pesukim","שלשה דברים שלמדו מן הפסוקים","דריי זאכן לערנט מען פון פסוקים"),V([[["sinai","היו נכונים",W("three days before Matan Torah","לשלשת ימים","דריי טעג פאר מתן תורה")],["bathb","בהיותם כאבים",W("washing a baby on day three after the milah","רחיצת המילה בשלישי","וואשן א קינד דריי טעג נאך דער מילה")],["sair","כשלג ילבינו",W("a red thread on the goat","לשון זהורית","א רויטער פאדעם אויפן שעיר")]]])],
"9-4":[W("On Yom Kippur smearing oil on oneself is like drinking","סיכה כשתיה ביום הכפורים","יום כיפור איז זיך שמירן אזוי ווי טרינקען"),V([[["oilb","סיכה",W("smearing oil","שמן על הגוף","זיך שמירן"),0],["drink","שתיה",W("drinking","","טרינקען"),0]],bar("y","Smearing is forbidden, but has no kares","סיכה אסורה, אבל אין בה כרת","שמירן טאר מען נישט, אבער עס איז נישטא קיין כרת")])],
"9-5":[W("How much wood, spice and dye makes one liable?","המוציא עצים כדי לבשל ביצה קלה, תבלין כדי לתבל ביצה קלה","וויפיל האלץ, געווירץ און פארב מאכט חייב?"),V([[["cookegg","עצים",W("to cook an egg","לבשל ביצה קלה","צו קאכן אן איי")],["spice","תבלין",W("to flavor an egg","לתבל ביצה קלה","צו מאכן געשמאק אן איי")]],[["dyecl","סממנים",W("dyes: for a small cloth","צבעים לבגד קטן","פארבן: פאר א קליין שטיקל בגד")],["soap","בורית",W("soap: for a small cloth","לכבס בגד קטן","זייף: צו וואשן א קליין שטיקל בגד")]]])],
"9-6":[W("For these one is liable even for a tiny bit","פלפלת כל שהוא ועטרן כל שהוא","אויף די זאכן איז מען חייב אפילו פאר א ביסעלע"),V([[["pepper","פלפלת",W("pepper","","פעפער")],["itran","עטרן",W("tar oil","פסולת הזפת","פסולת פון זפת")],["spices","מיני בשמים",W("spices","","בשמים")]],[["metals","מיני מתכות",W("metals","","מעטאלן")],["mstone","אבני המזבח",W("stones of the mizbe'ach","","שטיינער פון מזבח")],["oldsef","מקק ספרים",W("bits of old sefarim","בלאי ספרים","ברעקלעך פון אלטע ספרים")]]])],
"9-7":[W("A peddler's basket, seeds and grasshoppers","המוציא קופת הרוכלין, זרעוני גינה, חגב חי","א פעדלער׳ס קארב, זאמען און היישעריקן"),V([[["peddler","קופת הרוכלין",W("a peddler's basket","סל הרוכל","א פעדלער׳ס קארב"),,W("one chatas","חטאת אחת","איין חטאת")],["seeds","זרעוני גינה",W("garden seeds","","זאמען פון א גארטן"),,W("less than a fig","פחות מכגרוגרת","ווייניגער ווי א פייג")],["twos","זרע קישואין",W("cucumber seeds","","זאמען פון אוגערקעס"),,W("two","שנים","צוויי")]],[["locl","חגב חי",W("a live kosher grasshopper","חי וטהור","א לעבעדיגער היישעריק"),,W("any size","כל שהוא","סיי וויפיל")],["locd","חגב מת",W("a dead one","","א טויטער"),,W("like a dried fig","כגרוגרת","ווי א פייג")],["vbird","צפורת כרמים",W("a vineyard bird","","א פייגעלע פון וויינגארטן"),,W("any size","כל שהוא","סיי וויפיל")]]])],
"10-1":[W("He put away a tiny bit for a purpose, and then carried it out","המצניע לזרע ולדוגמא ולרפואה, והוציאו בשבת","ער האט אוועקגעלייגט א ביסעלע פאר א צוועק, און עס ארויסגעטראגן"),V([[["bag1","לזרע",W("to plant","","צו זייען")],["sample","לדוגמא",W("as a sample","","א סעמפל")],["heal","לרפואה",W("as a remedy","","א רפואה")]],bar("r","He himself: liable for any amount","הוא חייב בכל שהוא","ער אליין: חייב פאר סיי וויפיל"),bar("g","Anyone else: only for the full measure","כל אדם: רק כשיעורו","יעדער אנדערער: נאר פארן פולן שיעור")])],
"10-2":[W("One is liable only when all of it goes out at once","הוציא אוכלין ונתנן על האסקופה – פטור","מ׳איז חייב נאר ווען מ׳טראגט אלעס ארויס אויף איין מאל"),V([[["threshold","אסקופה",W("he stopped on the threshold","נתן על המפתן","ער האט אפגעשטעלט אויף דער שוועל"),,W("exempt","פטור","פטור")],["halfout","קופה",W("part of the basket is still inside","מקצת הסל בפנים","א טייל פון קארב איז נאך אינעווייניג"),,W("exempt","פטור","פטור")]]])],
"10-4":[W("He carried something, and it slipped to the other side","המתכוין להוציא לפניו ובא לו לאחריו פטור","ער האט געטראגן, און עס האט זיך איבערגערוקט אויף דער אנדערער זייט"),V([[["front2b","לפניו לאחריו",W("from front to back","מלפניו לאחריו","פון פארנט אויף הינטן"),,W("exempt","פטור","פטור")],["back2f","לאחריו לפניו",W("from back to front","מאחריו לפניו","פון הינטן אויף פארנט"),,W("liable","חייב","חייב")],["sinar","סינר",W("an apron – it turns anyway","דרכו להיות חוזר","א שירצל דרייט זיך אלעמאל"),,W("liable","חייב","חייב")]]])]
},MAS);
TT("9-2",0,W("In a plot of 6×6 tefachim one plants five kinds","ערוגה שהיא ששה על ששה טפחים – זורעין בתוכה חמשה זרעונין","אין א שטיקל גארטן פון 6×6 טפחים זייעט מען פינף מינים"));
TT("10-3",0,W("One is liable for carrying only in the usual way","המוציא בימינו בשמאלו – חייב, כלאחר ידו – פטור","מ׳איז חייב נאר ווען מ׳טראגט ווי מענטשן טראגן"));
TT("10-5",0,W("Two people carry out one thing together","הוציאוהו שנים פטורין, לא יכול אחד להוציאו – חייבים","צוויי מענטשן טראגן ארויס איין זאך צוזאמען"));
TT("10-6",0,W("Tearing a plant from a pot with a hole or without","התולש מעציץ נקוב חייב, ושאינו נקוב פטור","אפרייסן א געוויקס פון א טאפ מיט א לאך, און אן א לאך"));
const bal=(x,y,k)=>g(x,y,k||1,r(-26,-40,52,8,"#8d6e63")+l("M-22 -40V-62M-8 -40V-62M8 -40V-62M22 -40V-62M-26 -62H26","#6d4c41",4)),ball=(x,y,s)=>c(x,y,7,s||RD,"#7f1010"),dsh=(d,s)=>`<path d="${d}" fill="none" stroke="${s||RD}" stroke-width="4" stroke-dasharray="7 6" stroke-linecap="round"/>`,boat=(x,y,k,q)=>g(x,y,k||1,p("M-46 -18H46L30 8H-30Z",q||"#8d5a2b")+l("M0 -18V-66","#5d4037",5)+p("M4 -64Q36 -48 34 -24H4Z","#fff","#90a4ae")),sea=(y,q)=>p(`M4 ${y}q12 -10 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0V140H4Z`,q||"#64b5f6","#1e88e5"),deer=(x,y,k)=>bst(x,y,k||1,{q:"#c98a5b",deer:1}),room=(b,q)=>r(16,20,168,116,q||"#f6e7c1",2)+p("M6 24L100 -14L194 24Z","#c4603c")+(b||""),paper=(b)=>p("M30 20H170V126H30Z","#fffde7")+b;
I({
h2st:house(50,130,1)+dsh("M66 70Q110 10 150 118")+ball(152,122)+man(184,138,.7,{c:"#8d6e63"})+grd(100,139,96),
h2h:house(44,130,.86)+house(156,130,.86)+dsh("M58 74Q100 -10 142 74","#2e7d32")+ball(144,78)+man(100,138,.7,{c:"#8d6e63"})+grd(4,139,192),
bal2:r(4,10,44,126,"#f6e7c1")+r(152,10,44,126,"#f6e7c1")+g(66,80,.8,bal(0,0,1))+g(134,80,.8,bal(0,0,1))+l("M78 48H122",RD,5)+ball(100,46)+man(100,138,.6,{c:"#8d6e63"})+grd(48,139,104),
bal1:r(4,10,192,60,"#f6e7c1")+bal(50,92,1.1)+bal(150,92,1.1)+l("M74 50H126",RD,5)+ball(100,48)+man(100,138,.45,{c:"#8d6e63"})+grd(4,139,192),
bal1t:r(4,10,192,60,"#f6e7c1")+bal(50,92,1.1)+bal(150,92,1.1)+dsh("M60 40Q100 -6 140 40")+ball(142,44)+man(100,138,.45,{c:"#8d6e63"})+grd(4,139,192),
wagons:[[50,1],[150,1]].map(a=>r(a[0]-38,84,76,22,"#b98a52",3)+c(a[0]-22,120,14,"#efe0c4","#5d4037",4)+c(a[0]+22,120,14,"#efe0c4","#5d4037",4)+man(a[0],84,.66,{a:[[a[0]<99?26:-26,-66],[a[0]<99?-20:20,-40]]})).join("")+r(52,36,96,12,"#e6b93a",2,RD),
deepsea:boat(100,52,.9)+sea(56)+fish(60,112,.8)+fish(140,96,.7)+dsh("M20 20Q90 -10 172 44","#2e7d32")+ball(176,50),
shallow:man(50,132,1)+man(118,132,1,{c:"#6d4c41"})+p("M4 110q12 -8 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0V140H4Z","#90caf9","#1e88e5")+dsh("M60 14Q120 -8 168 96")+ball(170,102),
ships1:boat(50,96,.95)+boat(150,96,.95)+sea(100)+l("M88 82Q100 92 112 82",RD,6)+r(80,68,40,7,"#d8a95f",1,"#8d6230"),
ships0:boat(44,96,.86)+boat(156,96,.86)+sea(100),
catchm:man(44,138,1,{a:[[-20,-40],[24,-84]]})+man(156,138,1,{c:"#6d4c41",a:[[-22,-98],[20,-40]]})+dsh("M72 50Q100 10 130 40","#90a4ae")+ball(134,42),
catchd:man(44,138,1,{a:[[-20,-40],[24,-84]]})+dsh("M72 50Q110 10 146 70","#90a4ae")+g(136,138,.95,l("M-26 -26V0M-16 -26V0M14 -26V0M22 -26V0","#8d6e63",7)+e(-2,-34,32,14,"#a1887f")+l("M-32 -40Q-46 -56 -40 -64","#8d6e63",6)+p("M20 -44Q22 -66 40 -64L56 -56L52 -46L34 -38Z","#a1887f")+p("M26 -62q-8 6 -6 18l8 -4Z","#6d4c41"))+ball(186,74),
burnt:man(44,138,1,{a:[[-20,-40],[24,-84]]})+dsh("M72 50Q110 10 146 50","#90a4ae")+fire(152,100,2)+ball(152,68),
build:wall(6)+man(166,138,1,{a:[[-30,-62],[20,-40]]})+r(98,56,44,22,"#c98a5b",2,RD),
mason:p("M20 60H120L128 134H14Z","#b0bec5","#607d8b")+g(140,60,1,l("M0 0L40 -40","#8d5a2b",9)+r(-26,-14,34,24,"#78909c",3),-20)+l("M108 72l-12 14M126 48l-14 0",RD,4)+l("M34 84H108M34 106H108","#90a4ae",3),
drill:r(14,86,172,40,"#d8a95f",2)+c(100,106,13,"#3e2415",RD,4)+l("M100 104V44M74 34H126","#78909c",8)+l("M76 18q24 -14 48 0M118 12l8 7l-10 5",RD,4),
weeds:p("M4 106Q50 94 100 106T196 106V140H4Z","#8d6e4a")+l("M60 104Q50 70 36 60M60 104V56M60 104Q72 76 84 64","#689f38",6)+hand(156,40,1,140)+l("M118 74Q110 60 96 44M118 74L122 38","#689f38",6)+l("M118 74v18M118 84l-8 8M118 84l8 8","#8d6230",3),
prune:l("M70 136V20M70 90L30 50M70 70L120 30","#6d4c41",11)+leaf(28,52,1,0,-40)+leaf(70,24,1)+leaf(120,32,1,0,50)+g(150,80,.9,l("M-26 40L14 -40M26 40L-14 -40","#78909c",7)+c(-28,48,9,"none",RD,5)+c(28,48,9,"none",RD,5),-60),
gwood:[0,1,2].map(i=>l(`M20 ${128-i*14}H110`,"#8d5a2b",12)).join("")+man(156,138,1,{a:[[-34,-30],[20,-40]]})+egg(66,60,1)+l("M40 78H92","#607d8b",7),
ggrass:l("M20 136Q22 100 10 84M34 136Q34 96 40 78M50 136Q56 104 72 92M66 136Q72 112 88 106","#689f38",6)+goat(136,136,.95),
corner:p("M100 10V100L10 132V34Z","#e6cfa0")+p("M100 10V100L190 132V34Z","#d7b98a")+tx(60,88,"א",50,"#111")+tx(142,88,"ב",50,"#111"),
pinkas:p("M100 20L20 30V124L100 116Z","#8d5a2b")+p("M100 20L180 30V124L100 116Z","#8d5a2b")+p("M92 30L30 38V114L92 107Z","#fff3c4")+p("M108 30L170 38V114L108 107Z","#fff3c4")+tx(61,92,"ב",46,"#111")+tx(139,92,"א",46,"#111"),
onskin:p("M4 52H130Q178 50 188 64L160 74Q190 74 192 84L160 92Q180 98 176 106H120L4 110Z","#f1c9a5","#c79a72",3)+tx(76,98,"אב",46,RD),
juice:paper(tx(100,96,"אב",70,"#ce93d8"))+c(40,20,14,"#8e24aa")+c(58,30,14,"#8e24aa")+c(46,42,14,"#8e24aa"),
dust:pile("#d7c4a0",tx(100,128,"אב",50,"#8d6e4a"))+l("M30 50q14 -8 28 0M80 36q14 -8 28 0M130 46q14 -8 28 0","#bcaaa4",4),
odd:paper(tx(110,96,"אב",60,"#111"))+p("M20 134V96Q20 84 40 82H64V70H92V96Q90 120 70 134Z","#f1c9a5","#c79a72")+l("M92 84L112 96",S0,6),
over:paper(tx(100,98,"אב",70,"#90a4ae")+tx(104,101,"אב",70,"#111")),
amorn:sun(56,36,1.1)+r(20,66,160,66,"#fffde7",2)+tx(100,118,"א",50,"#111"),
aeve:moon(56,36,1.2)+r(20,66,160,66,"#fffde7",2)+tx(100,118,"ב",50,"#111")
});
const PT=W("exempt","פטור","פטור"),CV=W("liable","חייב","חייב");
P.SET({
"11-1":[W("Throwing from one reshus to another","הזורק מרשות היחיד לרשות הרבים, או מרשות היחיד לרשות היחיד","ווארפן פון איין רשות צו אן אנדערן"),V([[["h2st","לרשות הרבים",W("from a house to the street","מבית לרחוב","פון א הויז אין גאס"),,CV],["h2h","לרשות היחיד",W("from house to house, over the street","מבית לבית מעל הרחוב","פון הויז צו הויז, איבער די גאס"),,W("Chachamim ✓: exempt","חכמים ✓: פטור","חכמים ✓: פטור")]]])],
"11-2":[W("Passing and throwing between two balconies","שתי גזוזטראות זו כנגד זו ברשות הרבים – המושיט והזורק","דערלאנגען און ווארפן פון איין באלקאן צום אנדערן"),V([[["bal2","זו כנגד זו",W("on two sides of the street","משני צדי הרחוב","אויף צוויי זייטן גאס"),,PT]],[["bal1","בדיוטא אחת – המושיט",W("same side: passing","באותו צד: מושיט","איין זייט גאס: דערלאנגען"),,CV],["bal1t","בדיוטא אחת – הזורק",W("same side: throwing","באותו צד: זורק","איין זייט גאס: ווארפן"),,PT]],[["wagons","עבודת הלוים",W("the Leviim passed the beams from wagon to wagon","מושיטים קרשים מעגלה לעגלה","די לוים האבן דערלאנגט די קרשים פון וואגן צו וואגן")]]])],
"11-4":[W("Throwing four amos in water","הזורק בים ארבע אמות פטור, ברקק מים חייב","ווארפן פיר אמות אין וואסער"),V([[["deepsea","ים",W("the deep sea","מים עמוקים","דער טיפער ים"),,PT],["shallow","רקק מים",W("shallow water where people walk","פחות מי׳ טפחים, ורבים מהלכים בו","נישט טיף, מענטשן גייען דורך"),,CV]]])],
"11-5":[W("Carrying from one ship to another","ספינות קשורות זו בזו – מטלטלין מזו לזו","טראגן פון איין שיף אויף אן אנדערער"),V([[["ships1","קשורות",W("tied together","","צוזאמגעבונדן"),1],["ships0","אינן קשורות",W("not tied, even if close","אף סמוכות","נישט געבונדן, אפילו נאענט"),0]]])],
"11-6":[W("One brings a chatas only if start and end were by mistake","הזורק ונזכר לאחר שיצתה מידו – עד שתהא תחילתן וסופן שגגה","מ׳ברענגט א חטאת נאר אויב דער אנהייב און דער סוף זענען בשוגג"),V([[["catchm","קלטה אחר",W("someone else caught it","אדם אחר תפס","אן אנדערער האט עס געכאפט"),,PT],["catchd","קלטה כלב",W("a dog caught it","כלב תפס","א הונט האט עס געכאפט"),,PT],["burnt","נשרפה",W("it was burnt","","עס איז פארברענט געווארן"),,PT]],bar("g","He remembered before it fell: also exempt","נזכר קודם שנחה: פטור","ער האט זיך דערמאנט פאר עס איז געפאלן: פטור")])],
"12-1":[W("For building one is liable for any amount","הבונה כמה יבנה ויהא חייב – כל שהוא","פאר בויען איז מען חייב אויף סיי וויפיל"),V([[["build","בונה",W("building","","בויען")],["mason","מסתת",W("smoothing a stone","מחליק אבן","גלאט האקן א שטיין")]],[["patish","מכה בפטיש",W("the last hammer blow","גמר מלאכה","דער לעצטער קלאפ מיטן האמער")],["drill","קודח",W("making a hole","עושה חור","מאכן א לאך")]],bar("g","The rule: work that lasts – liable","זה הכלל: מלאכתו מתקיימת – חייב","דער כלל: ארבעט וואס בלייבט – חייב")])],
"12-2":[W("How much field work makes one liable?","החורש כל שהוא, המלקט עצים ועשבים","וויפיל ארבעט אין פעלד מאכט חייב?"),V([[["choresh","חורש",W("plowing","","אקערן"),,W("any amount","כל שהוא","סיי וויפיל")],["weeds","מנכש",W("pulling weeds","עוקר עשבים רעים","ארויסרייסן שלעכטע גראז"),,W("any amount","כל שהוא","סיי וויפיל")],["prune","מקרסם · מזרד",W("cutting branches","קוצץ ענפים","אפשניידן צווייגן"),,W("any amount","כל שהוא","סיי וויפיל")]],[["gwood","מלקט עצים",W("wood for a fire","להיסק","האלץ צום הייצן"),,W("to cook an egg","לבשל ביצה קלה","צו קאכן אן איי")],["ggrass","מלקט עשבים",W("grass for an animal","לבהמה","גראז פאר א בהמה"),,W("a kid's mouthful","כמלא פי הגדי","א ציגעלע׳ס מויל פול")]]])],
"12-4":[W("Two letters that are read together make one liable","הכותב שתי אותיות על שני כותלי זוית ועל שני לוחי פנקס, והן נהגין זה עם זה","צוויי אותיות וואס מ׳ליינט צוזאמען: חייב"),V([[["corner","שני כותלי זוית",W("on two walls of a corner","בפינה","אויף צוויי ווענט פון א ווינקל"),,CV],["pinkas","לוחי פנקס",W("on two pages of a notebook","","אויף צוויי בלעטער פון א פנקס"),,CV],["onskin","על בשרו",W("on his own skin","","אויף זיין אייגענער הויט"),,CV]],bar("y","Rabbi Eliezer: scratching the skin – liable","רבי אליעזר: המסרט על בשרו – חייב","רבי אליעזר: קריצן אין דער הויט – חייב"),bar("g","Rabbi Yehoshua ✓: exempt","רבי יהושע ✓: פטור","רבי יהושע ✓: פטור")])],
"12-5":[W("Writing that does not count","כתב במשקין ובאבק דרכים, כלאחר יד, כתב על גבי כתב – פטור","שרייבן וואס ווערט נישט גערעכנט"),V([[["juice","משקין · מי פירות",W("with juice – it does not last","אינו מתקיים","מיט זאפט – עס בלייבט נישט"),,PT],["dust","אבק דרכים",W("in dust","","אין שטויב"),,PT]],[["odd","כלאחר ידו",W("not the usual way","לא כדרך הכותבים","נישט ווי מ׳שרייבט געווענליך"),,PT],["over","כתב על גבי כתב",W("over other writing","","איבער אן אנדער כתב"),,PT]],CH("one letter as a hint: exempt","אות אחת נוטריקון: פטור","איין אות אלס ראשי תיבות: פטור")])],
"12-6":[W("One letter in the morning and one toward evening, forgetting twice","הכותב שתי אותיות בשתי העלמות, אחת שחרית ואחת בין הערבים","איין אות אינדערפרי און איין אות פארנאכט, צוויי מאל פארגעסן"),V([[["amorn","שחרית",W("one letter","אות אחת","איין אות")],["aeve","בין הערבים",W("he remembered, and forgot again","נזכר וחזר ושכח","ער האט זיך דערמאנט, און ווידער פארגעסן")]],bar("y","Rabban Gamliel: liable","רבן גמליאל: חייב","רבן גמליאל: חייב"),CH("exempt","פטור","פטור")])]
},MAS);
TT("11-1",1,W("Throwing on Shabbos: when is one liable?","מרשות היחיד לרשות היחיד ורשות הרבים באמצע – רבי עקיבא מחייב וחכמים פוטרין","ווארפן אום שבת: ווען איז מען חייב?"));
TT("11-3",0,W("Throwing at a wall: above or below ten tefachim?","הזורק ארבע אמות בכותל – למעלה מעשרה טפחים או למטה","ווארפן אויף א וואנט: העכער אדער נידעריגער ווי צען טפחים?"));
TT("11-3",1,W("It fell, and then rolled","זרק לתוך ארבע אמות ונתגלגל חוץ לארבע אמות","עס איז געפאלן, און דערנאך האט עס זיך געקייקלט"));
TT("12-3",0,W("He wanted to write a long name, and wrote a short word","מצינו שם קטן משם גדול – שם משמעון","ער האט געוואלט שרייבן א לאנגן נאמען, און געשריבן א קורץ ווארט: חייב"));
TT("12-5",1,W("He meant a ches and wrote two zayins","נתכוין לכתוב חי״ת וכתב שני זייני״ן – פטור","ער האט געמיינט א חי״ת, און געשריבן צוויי זיינ׳ס: פטור"));
const web=(n,x0)=>l("M24 14H176M24 132H176","#8d5a2b",9)+[44,66,88,110,132,154].map(x=>l(`M${x} 18V128`,"#90a4ae",3)).join("")+Array.from({length:n},(_,j)=>l("M34 "+(x0-j*22)+[44,66,88,110,132,154].map((x,i)=>`Q${x} ${x0-j*22+((i+j)%2?-10:10)} ${x+11} ${x0-j*22}`).join(""),RD,6)).join(""),spread=(b)=>p("M70 136V84Q58 60 44 34Q40 22 50 20Q60 20 64 30L84 66L118 26Q126 18 134 24Q140 30 134 40L112 78Q126 84 124 100L118 136Z","#f1c9a5","#c79a72",3)+(b||"");
I({
w3:web(3,96),w2:web(2,96),
sieve1:p("M30 40H170L156 80H44Z","#d8a95f")+l("M44 80H156",S0,3)+[56,68,80,92,104,116,128,140].map(x=>l(`M${x} 84v26`,"#efe6c4",2.5)).join("")+l("M50 72H150M50 62H152","#8d6230",1.6),
sieve2:p("M30 40H170L156 80H44Z","#d8a95f")+l("M52 44V78M76 44V78M100 44V78M124 44V78M148 44V78",S0,4)+[60,86,112,138].map(x=>e(x,102,7,5,"#c98a1f","#7a5210",1.5)).join(""),
basket:bask(100,134,1.7),
loops2:P.I.sh_nirin[1],
angry:man(100,138,1.2,{a:[[-34,-62],[34,-62]]})+p("M88 60L98 74L92 88L100 100L108 88L102 74L112 60Z","#fff",RD,3)+l("M62 20l-10 -10M138 20l10 -10M100 4v-8",RD,4),
kria:man(70,138,1.15)+p("M60 62L68 76L62 90L72 80L78 62Z","#fff",RD,3)+r(116,104,76,26,"#5d4037",3)+l("M116 104L128 90H180L192 104","#5d4037",4),
smash:g(100,130,1.6,p("M-26 0L-30 -30L-14 -22L-4 -40L8 -20L28 -34L24 0Z","#c98a5b",RD,2))+g(40,60,1,p("M-12 0L0 -18L14 -4L6 12Z","#c98a5b"))+g(160,54,1,p("M-12 0L0 -18L14 -4L6 12Z","#c98a5b"),40),
fixit:g(60,130,1.1,p("M-26 0L-30 -30L-14 -22L-4 -40L8 -20L28 -34L24 0Z","#c98a5b"))+jug(150,134,1.4)+l("M88 60Q104 40 122 52M114 42l10 10l-14 4",RD,4),
sit1:spread(l("M50 6H130M50 0V14M130 0V14",RD,4)),
sit2:g(0,20,.62,spread())+g(76,20,.62,spread())+l("M30 12H160M30 4V20M160 4V20",RD,4),
migdal:r(40,16,120,120,"#c98a5b",4)+l("M40 76H160M100 16V136","#7a4a2b",3)+r(56,30,88,40,"#3e2415",2)+g(98,70,.8,hen(0,0,1,"#7986cb"))+l("M64 30V70M80 30V70M96 30V70M112 30V70M128 30V70","#cfd8dc",3),
dhouse:room(deer(92,132,.85)),
biver:deer(92,122,.8)+l("M10 134V74M50 134V74M90 134V74M130 134V74M170 134V74M194 134V74M10 92H194M10 116H194","#8d6e63",5),
lock1:room(deer(66,132,.7)+r(128,56,36,80,"#8d5a2b",1)+c(134,98,3,"#e6b93a"))+man(184,138,.85,{a:[[-24,-52],[14,-40]]}),
lock2:room(deer(62,132,.62)+r(112,56,36,80,"#8d5a2b",1)+c(118,98,3,"#e6b93a"))+man(166,138,.8,{a:[[-24,-52],[14,-40]]})+man(192,138,.8,{c:"#6d4c41",a:[[-24,-66],[14,-40]]}),
sit1a:l("M20 6V136M180 6V136M14 6H186","#8d6e63",10)+g(66,136,1.05,man(0,0,1,{sit:1}))+g(138,136,1.15,man(0,0,1,{sit:1,c:"#c62828"})),
sit2a:l("M20 6V136M144 6V136M14 6H150","#8d6e63",10)+g(82,136,1.15,p("M-16 -78Q0 -86 16 -78L54 0H-54Z","#c62828","#1c252e",1.5)+c(0,-95,12.5,"#f1c9a5","#c79a72",1.5)+p("M-12.5 -97A12.5 12.5 0 0 1 12.5 -97Z","#111","#111",1))+g(174,136,.95,man(0,0,1,{sit:1})),
shratzim:p("M20 108Q40 72 90 78Q124 64 150 82Q176 84 182 96Q160 112 120 108Q60 124 20 108Z","#8d9a4a")+l("M60 108l-12 20M80 110l6 20M120 108l-8 20M138 106l10 18M20 108Q0 112 4 126","#5f6b2a",6)+c(164,90,3,"#111"),
shkatzim:p("M20 110q14 -30 28 0t28 0t28 0t28 0","none","#c2876b",13)+g(150,50,1,e(0,0,20,12,"#424242")+e(-8,-14,14,7,"#cfd8dc","#78909c")+e(10,-14,14,7,"#cfd8dc","#78909c")+l("M-12 12l-6 10M0 12v11M12 12l6 10",S0,3)),
owned:deer(100,122,.85)+l("M6 134V80M46 134V80M150 134V80M194 134V80M6 98H194M6 120H194","#8d6e63",5),
strong:pot(66,134,1.5,"#90caf9")+p("M124 60H176L186 134H114Z","#fff","#78909c")+tx(150,108,"⁘",44,"#78909c")+l("M112 40Q96 30 84 44M94 34l-10 10l14 2",RD,4),
weaksalt:bowl(80,130,1.5,"#eceff1")+e(80,100,51,8,"#90caf9")+bread(100,86,.8)+[[150,60],[158,72],[146,78],[162,54]].map(a=>c(a[0],a[1],3,"#fff","#78909c",1.5)).join(""),
herbx:l("M100 136V30M100 100L60 70M100 90L140 60M100 60L70 36M100 54L130 26","#7cb342",6)+leaf(60,72,1,0,-40)+leaf(140,62,1,0,40)+leaf(70,38,.9,0,-40)+leaf(130,28,.9,0,40)+leaf(100,32,.9),
herby:l("M100 136Q96 80 100 30","#558b2f",7)+[40,64,88,112].map(y=>leaf(98,y+14,1.1,"#aed581",-70)+leaf(102,y+14,1.1,"#aed581",70)).join(""),
aboov:l("M80 136V20M110 136V34M140 136V50","#9ccc65",9)+l("M80 60h10M110 74h10M140 90h10","#558b2f",4)+kos(40,136,.9,"#aed581"),
palmw:l("M130 136Q126 80 134 44","#8d6e63",12)+l("M134 44Q100 20 80 44M134 44Q150 10 184 40M134 44Q120 4 96 10M134 44Q160 0 170 8","#558b2f",7)+kos(50,136,1.1,"#64b5f6"),
rootcup:kos(60,136,1.3,"#8d6e63")+p("M140 40Q160 60 150 96L144 134L136 96Q126 60 140 40Z","#d7a860")+l("M136 80L116 100M150 86L170 104M140 40Q130 20 116 16M140 40Q150 20 164 16","#7cb342",5),
spit:kos(60,136,1.3,"#8e244d",-56)+p("M116 70Q150 50 184 70Q150 96 116 70Z","#e57373","#b23b3b",3)+l("M120 70H180","#fff",5)+l("M134 92q-10 14 -18 18M150 94v22M166 92q8 14 18 18","#8e244d",4),
dip:bowl(80,130,1.5,"#eceff1")+e(80,100,51,8,"#8e244d")+g(110,78,1,p("M-20 26L-14 -30H24L20 28Z","#d99a4e"),14)+hand(164,40,.9,146),
rub:man(84,138,1.2,{a:[[-26,-50],[22,-40]]})+p("M96 48q16 20 2 44","none","#e2b23a",8)+bott(162,130,1),
rose:bott(66,136,1.5,"#f48fb1")+g(150,56,1,c(0,0,22,"#ec407a",RD,2)+c(0,0,13,"#f48fb1",RD,2)+c(0,0,5,"#ec407a",RD,2)+l("M0 22V74M0 50l16 -10","#558b2f",5))
});
P.SET({
"13-1":[W("How many threads must one weave to be liable?","האורג שלשה חוטין בתחילה ואחת על האריג – או שני חוטין","וויפיל פעדעם מוז מען וועבן צו זיין חייב?"),V([[["w3",W("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),W("three at the start, one if added","שלשה בתחילה, אחד על האריג","דריי ביים אנהייב, שפעטער איינס")],["w2",W("Chachamim ✓","חכמים ✓","חכמים ✓"),W("always two","תמיד שנים","אלעמאל צוויי")]]])],
"13-2":[W("Two loops, two stitches: liable","העושה שתי בתי נירין, התופר שתי תפירות, הקורע על מנת לתפור – חייב","צוויי רינגלעך אדער צוויי שטעך: חייב"),V([[["nirin","בתי נירין",W("loops for the threads","לולאות לחוטי האריגה","רינגלעך וואו די פעדעם גייען דורך")],["tofer","תופר",W("two stitches","שתי תפירות","נייען צוויי שטעך")],["korea","קורע",W("tearing to sew","על מנת לתפור","רייסן כדי צו נייען")]],bar("y","Loops also in these:","בתי נירין גם באלו:","רינגלעך אויך אין די זאכן:"),[["sieve1","נפה",W("a fine sifter","נפה דקה","א דינע זיפ")],["sieve2","כברה",W("a coarse sifter","נפה גסה","א גראבע זיפ")],["basket","סל",W("a basket","","א קארב")]]])],
"13-3":[W("One who only ruins is exempt; one who ruins to fix is liable","הקורע בחמתו ועל מתו, וכל המקלקלין פטורין","ווער עס מאכט נאר קאליע איז פטור, כדי צו פאררעכטן איז ער חייב"),V([[["smash","מקלקל",W("only ruins","רק מקלקל","נאר קאליע מאכן"),,PT],["fixit","על מנת לתקן",W("ruins in order to fix","מקלקל כדי לתקן","קאליע מאכן כדי צו פאררעכטן"),,CV]],[["angry","בחמתו",W("tears out of anger – it calms him","מפני כעסו","רייסן פון כעס"),,W("halacha ✓: liable","הלכה ✓: חייב","הלכה ✓: חייב")],["kria","על מתו",W("tears kriah that he must do","קריעה שחייב בה","רייסן קריעה וואס ער מוז"),,CV]]])],
"13-4":[W("The measure for work with wool is taken with the fingers","שיעור המלבן והמנפץ והצובע והטווה כמלא רוחב הסיט כפול","דער שיעור פאר ארבעט מיט וואל מעסט מען מיט די פינגער"),V([[["sit2","סיט כפול",W("washing, combing, dyeing, spinning","מלבן, מנפץ, צובע, טווה","וואשן, קעמען, פארבן, מאכן פעדעם")],["sit1","סיט אחד",W("weaving two threads","האורג שני חוטין","וועבן צוויי פעדעם")]],bar("y","A sit: as far as two fingers can spread","סיט: כפי שיכול להפסיק בין שתי אצבעות","א סיט: ווי ווייט מ׳קען אויסשפרייטן צוויי פינגער")])],
"13-5":[W("When is an animal called caught?","הצד צפור למגדל וצבי לבית חייב","ווען הייסט אז מ׳האט געכאפט א חיה?"),V([[["migdal","צפור למגדל",W("a bird in a chest","בארון עץ","א פויגל אין א קאסטן"),,CV],["dhouse","צבי לבית",W("a deer in a house","","א הירש אין א הויז"),,CV],["biver","ביברין",W("a big fenced place – still hard to catch","מקום מוקף גדול – מחוסר צידה","א גרויסער ארומגעצוימטער פלאץ"),,PT]],bar("g","Rabban Shimon ben Gamliel ✓: must still be caught – exempt","רבן שמעון בן גמליאל ✓: מחוסר צידה – פטור","רבן שמעון בן גמליאל ✓: דארף מען נאך כאפן – פטור")])],
"13-6":[W("A deer went into a house – who shut the door?","צבי שנכנס לבית ונעל אחד בפניו חייב, נעלו שנים פטורין","א הירש איז אריין אין א הויז – ווער האט פארמאכט די טיר?"),V([[["lock1","נעל אחד",W("one shut it","","איינער האט פארמאכט"),,CV],["lock2","נעלו שנים",W("two shut it","","צוויי האבן פארמאכט"),,PT]],bar("r","If one alone cannot: both are liable","לא יכול אחד לנעול: שנים חייבין","קען איינער אליין נישט: ביידע חייב")])],
"13-7":[W("A deer is in the house, and two people sit in the doorway","ישב האחד על הפתח ולא מילאהו, ישב השני ומילאהו","א הירש איז אין הויז, און צוויי מענטשן זיצן אין דער טיר"),V([[["sit1a","השני מילאהו",W("the second closed the gap (red)","השני סתם את הפתח","דער צווייטער (רויט) האט פארשטעלט"),,W("the second is liable","השני חייב","דער צווייטער איז חייב")],["sit2a","הראשון מילאהו",W("the first alone closed it (red)","הראשון לבדו סתם","דער ערשטער אליין (רויט) האט פארשטעלט"),,W("the first is liable","הראשון חייב","דער ערשטער איז חייב")]]])],
"14-1":[W("Catching or wounding creatures on Shabbos","שמנה שרצים האמורים בתורה, הצדן והחובל בהן חייב","כאפן אדער מאכן א וואונד אין א לעבעדיגע זאך"),V([[["shratzim","שמנה שרצים",W("the eight sheratzim","","די אכט שרצים"),,W("catching, wounding: liable","צד וחובל: חייב","כאפן, וואונד: חייב")],["shkatzim","שאר שקצים",W("other crawlers","","אנדערע שרצים"),,W("catching for a need: liable; wounding: exempt","צד לצורך: חייב; חובל: פטור","כאפן פאר א צורך: חייב; א וואונד: פטור")],["owned","שברשותו",W("an animal he owns","חיה שלו","א חיה וואס איז שוין זיינע"),,W("catching: exempt; wounding: liable","צד: פטור; חובל: חייב","כאפן: פטור; א וואונד: חייב")]]])],
"14-2":[W("On Shabbos one may not make strong salt water","אין עושין הילמי בשבת, אבל עושה הוא את מי המלח","אום שבת טאר מען נישט מאכן שטארקע זאלץ וואסער"),V([[["strong","הילמי",W("strong salt water for pickling","מי מלח חזקים","שטארקע זאלץ וואסער"),0],["weaksalt","מי מלח",W("a little, to dip bread","מעט, לטבול פתו","א ביסל, איינצוטונקען ברויט"),1]]])],
"14-3":[W("On Shabbos one may eat what healthy people also eat","אין אוכלין אזוב יון, אבל אוכל הוא יועזר – כל האוכלין לרפואה","אום שבת מעג מען עסן פאר א רפואה, וואס אויך געזונטע עסן"),V([[["herby","יועזר",W("an herb","עשב","א קרייטעכץ"),1],["aboov","אבוב רועה",W("a drink from an herb","משקה עשב","א געטראנק פון קרייטעכץ"),1]],bar("r","Only for healing – not allowed ✗","רק לרפואה – אסור ✗","נאר פאר א רפואה – מ׳טאר נישט ✗"),[["herbx","אזוב יון",W("an herb","עשב","א קרייטעכץ"),0],["palmw","מי דקלים",W("water that cleans the stomach","מים משלשלים","וואסער וואס רייניגט דעם מאגן"),0],["rootcup","כוס עיקרין",W("a drink from roots","משקה שרשים","א געטראנק פון ווארצלען"),0]]])],
"14-4":[W("On Shabbos one heals only in the usual way","החושש בשיניו לא יגמע חומץ, החושש במתניו סך שמן","אום שבת היילט מען נאר ווי מ׳טוט אלעמאל"),V([bar("y","His teeth hurt","החושש בשיניו","די ציין טוען אים וויי"),[["spit","לא יגמע חומץ",W("rinse with vinegar and spit","מגמע ופולט","אויסשווענקען מיט עסיג און אויסשפייען"),0],["dip","מטבל כדרכו",W("dip bread in vinegar","טובל פתו","איינטונקען ברויט אין עסיג"),1]],bar("y","His back hurts","החושש במתניו","דער רוקן טוט אים וויי"),[["rub","סך שמן",W("smear plain oil","שמן זית","שמירן מיט פשוט בוימל"),1],["rose","שמן ורד",W("rose oil – only for princes","רק לבני מלכים","אויל פון רויזן – נאר פאר בני מלכים"),0]]])]
},MAS);
const flame=(x,y,k)=>fire(x,y,k||1),chest=(x,y,k,b)=>g(x,y,k||1,r(-44,-60,88,60,"#c98a5b",4)+l("M-44 -36H44","#7a4a2b",3)+r(-6,-44,12,14,"#e6b93a",2)+(b||"")),torah=(x,y,k)=>g(x,y,k||1,l("M-24 -76V6M24 -76V6","#8d5a2b",7)+r(-34,-66,30,60,"#5c2a7a",8)+r(4,-66,30,60,"#5c2a7a",8)+l("M-34 -34H34","#e6b93a",6)),wine3=(x,y,k)=>g(x,y,k||1,barrel(0,0,1,"#9c5b3a")),shirt=(x,y,k,q)=>g(x,y,k||1,p("M-34 -90L-12 -100Q0 -88 12 -100L34 -90L60 -54L42 -42L32 -56V0H-32V-56L-42 -42L-60 -54Z",q||"#5c6bc0","#283593"));
I({
kgam:[P.I.camel[0].replace("10 0 140 130","10 0 150 134"),P.I.camelw[1].replace(/#efe6d2/g,"#c79a5b")+l("M126 68Q136 84 152 74",RD,4)+c(136,79,6,"none",RD,4)],
shipk:boat(66,120,1.1)+sea(124)+r(150,40,14,90,"#8d5a2b",2)+l("M100 100Q124 70 150 80",RD,5)+c(150,80,9,"none",RD,5),
chaluk:p("M50 40L86 20Q100 36 114 20L150 40L176 76L156 88L142 72V134H58V72L44 88L24 76Z","#b39ddb","#5e35b1")+l("M100 30V60M88 48Q100 40 112 48M92 54l-8 14M108 54l8 14",RD,4.5),
shoe:p("M40 40H90V84Q140 90 164 112V128H40Z","#8d5a2b","#4e342e",3)+l("M64 52H92M64 66H92M66 80H96",RD,4)+l("M92 52q22 -12 14 4M92 66q22 -8 14 6",RD,3.5)+l("M40 128H164","#3e2415",7),
wskin:p("M70 40Q30 70 40 110Q60 140 110 134Q170 130 160 90Q150 60 112 48Z","#a9683a")+p("M74 44L62 14H104L108 48Z","#a9683a")+l("M66 40H112",RD,7)+l("M112 40q16 -6 20 4",RD,4),
bucketb:p("M56 70H144L132 132H68Z","#b0835a")+l("M56 84H144M62 112H138","#6d4c41",3)+l("M56 70Q100 20 144 70","#6d4c41",5)+p("M92 4H110V42H92Z","#5c6bc0")+l("M101 40Q90 48 101 54",RD,5),
bucketr:p("M56 70H144L132 132H68Z","#b0835a")+l("M56 84H144M62 112H138","#6d4c41",3)+l("M56 70Q100 20 144 70","#6d4c41",5)+l("M101 2V44","#a9753a",8)+l("M96 8l10 6M96 18l10 6M96 28l10 6","#6d4c41",2)+l("M101 40Q86 48 101 54",RD,5),
foldn:moon(36,26,1)+r(56,98,90,14,"#90caf9",3)+r(56,82,90,14,"#a5d6a7",3)+r(56,66,90,14,"#ffcc80",3)+l("M170 130V104","#e6b93a",7)+r(163,74,14,30,"#fff",2,"#9e9e9e")+fire(170,74,.8),
foldm:sun(36,28,1)+r(56,98,90,14,"#90caf9",3)+r(56,82,90,14,"#a5d6a7",3)+r(56,66,90,14,"#ffcc80",3)+moon(172,60,1),
sefarim:torah(60,130,1.2)+book(130,130,1.2)+book(166,130,1.1,"#2e5e4e")+fire(186,60,.8)+fire(108,48,.6),
satchel:p("M46 40H154V126H46Z","#5c2a7a","#3a1650",4)+l("M46 40Q100 90 154 40","#3a1650",3)+l("M70 40Q100 0 130 40","#3a1650",6)+coin(84,112,1)+coin(108,112,1)+coin(96,100,1),
mavoi:l("M30 20V120H170V20","#8d6e63",14)+l("M44 20V34",RD,9)+torah(100,104,.7),
sud3:[40,100,160].map(x=>bread(x,120,.72)+bread(x,98,.72)).join("")+moon(100,30,1.1),
sud2:[60,140].map(x=>bread(x,120,.72)+bread(x,98,.72)).join("")+p("M50 50A50 50 0 0 1 150 50Z","#ffc107","#f9a825")+l("M30 50H170","#8d6e63",4),
sud1:bread(100,120,.9)+bread(100,94,.9)+sun(100,34,1.1),
basketb:bask(100,134,1.7)+bread(76,78,.7)+bread(124,78,.7)+bread(100,62,.7),
figs:e(100,86,70,34,"#8e5a3c")+e(100,76,70,34,"#a56a45")+[[60,70],[86,60],[112,60],[138,72],[74,84],[100,80],[126,86]].map(a=>c(a[0],a[1],9,"#7b3f5c","#4a2236",1.5)).join(""),
barrelw:barrel(100,136,1.6,"#9c5b3a")+c(100,90,14,"#8e244d"),
callm:man(56,138,1.1,{a:[[-20,-40],[30,-84]]})+man(140,138,.95,{c:"#6d4c41"})+man(176,138,.95,{c:"#5d6b3a"})+l("M92 34l12 -8M94 44h14M92 54l12 8",RD,4),
takeout:fire(40,80,1.4)+house(48,132,.86)+man(144,138,1.1,{a:[[-28,-50],[28,-50]]})+pot(144,86,.7),
manycl:g(100,138,1.2,p("M-34 -70Q0 -96 34 -70L42 -8H-42Z","#7986cb","#283593")+p("M-26 -74Q0 -94 26 -74L30 -16H-30Z","#a5d6a7","#2e7d32")+p("M-18 -77Q0 -90 18 -77L20 -24H-20Z","#ffcc80","#ef6c00")+c(0,-95,12.5,"#f1c9a5","#c79a72",1.5)+p("M-20 -98H20L14 -114H-14Z","#111","#111",1)+l("M-12 -8V0H-20M12 -8V0H20","#1f2933",8)),
skin5:chest(100,136,1.5)+p("M26 54Q60 30 100 42T176 52L164 74Q130 60 100 68T38 76Z","#d7a77a",RD,3)+fire(150,44,.9)+fire(52,46,.7),
keiwall:[30,62,94].map((x,i)=>jug(x,136,.95,i%2?"#c98a5b":"#90a4ae")).join("")+[46,78].map((x,i)=>jug(x,76,.95,i%2?"#90a4ae":"#c98a5b")).join("")+fire(156,136,2.4),
goyfire:fire(40,136,1.9)+man(136,138,1.2,{goy:1,c:"#8d6e63",a:[[-40,-66],[20,-40]]})+p("M70 48L98 42L102 64L76 68Z","#90a4ae"),
kidfire:fire(40,136,1.9)+man(136,138,.85,{c:"#1e88e5",a:[[-34,-60],[20,-40]]})+p("M78 72L98 68L102 86L82 88Z","#90a4ae"),
bowllamp:lamp(96,126,1.1)+p("M46 60Q50 14 100 12Q150 14 158 60Z","#90a4ae","#455a64",3)+l("M88 12H112","#455a64",6)+r(4,-6,192,10,"#8d5a2b"),
bowlkid:p("M20 128Q24 84 66 82Q108 84 112 128Z","#90a4ae","#455a64",3)+l("M56 82H76","#455a64",6)+man(154,138,.8,{c:"#1e88e5"})+l("M10 132H122","#a1887f",4),
bowlscorp:p("M56 66Q60 14 104 12Q148 14 152 66Z","#90a4ae","#455a64",3)+l("M92 12H116","#455a64",6)+e(96,112,26,11,"#5d4037")+l("M70 112Q44 112 40 90Q38 74 54 76M84 122l-8 12M98 123v12M112 122l8 12M120 106L142 96L152 104M120 116L142 122L154 114","#5d4037",5)+c(56,77,4,RD,RD),
goylamp:man(50,138,1.1,{goy:1,c:"#8d6e63",a:[[-20,-40],[32,-62]]})+l("M84 74L118 84","#d9b44a",4)+lamp(140,116,1),
goywater:man(44,138,1.1,{goy:1,c:"#8d6e63",a:[[-20,-40],[30,-56]]})+p("M66 78H94L90 100H70Z","#64b5f6","#37474f")+bst(142,136,.7,{q:"#a1887f",cow:1}),
goyramp:boat(66,110,1.15)+sea(114)+p("M108 92L192 122V132L104 102Z","#d8a95f",RD,3)+man(150,108,.72,{goy:1,c:"#8d6e63"}),
chestd:chest(80,134,1.5)+g(172,90,1,r(-14,-30,30,64,"#c98a5b",3,RD)+c(-6,2,3,"#e6b93a"),16),
housed:house(74,134,1.25)+r(58,86,30,48,"#3e2415")+g(168,96,1,r(-16,-34,32,66,"#8d5a2b",2,RD)+c(-8,0,3,"#e6b93a"),14),
hamnut:g(120,56,1.1,l("M0 6L40 -44","#8d5a2b",9)+r(-26,-6,34,24,"#78909c",3),-14)+c(76,112,22,"#b98a5a")+l("M76 90V134M62 98q10 14 0 28M90 98q-10 14 0 28","#7a5230",2.5)+l("M60 82l-8 -8M96 84l8 -8",RD,3),
axefig:l("M176 20L110 84","#8d5a2b",9)+p("M126 50L98 66Q84 90 108 104L132 78Z","#90a4ae","#455a64")+e(60,118,50,16,"#8e5a3c")+l("M84 100L70 134",RD,4),
sawch:p("M96 40H188V60L96 52Z","#cfd8dc","#607d8b")+l("M96 53l8 8l6 -7l8 9l6 -8l8 9l6 -8l8 9l6 -8l8 9l6 -8l8 8","#607d8b",2.5)+r(70,34,30,24,"#8d5a2b",6)+p("M20 126V92L140 76V126Z","#ffe082","#c79a00")+c(56,108,6,"#fff3c4","#c79a00")+c(96,100,8,"#fff3c4","#c79a00")+c(120,114,5,"#fff3c4","#c79a00"),
shovfig:l("M176 12L96 74","#8d5a2b",8)+p("M104 62L70 72L48 104L84 112L112 84Z","#90a4ae","#455a64")+[[40,122],[62,126],[84,124],[52,112],[74,114]].map(a=>c(a[0],a[1],9,"#7b3f5c","#4a2236",1.5)).join(""),
forkkid:l("M20 40L100 78","#8d5a2b",8)+l("M100 78L124 80M100 78L122 92M100 78L116 102","#8d5a2b",5)+c(128,88,9,"#c0392b","#5d2a1a")+man(168,138,.8,{c:"#1e88e5"}),
needthorn:hand(60,100,1.2,0)+l("M96 88l16 -10",S0,5)+l("M112 76L176 14","#78909c",6)+l("M106 60l-6 -10M122 60v-10",RD,3),
sakdoor:r(110,10,70,126,"#8d5a2b",2)+c(124,76,7,"#111")+l("M20 96L118 78","#78909c",8)+l("M14 98L34 94","#546e7a",14),
knobtube:l("M100 134V34","#a1887f",18)+c(100,20,17,"#8d5a2b",RD,4)+[40,64,150,170].map((x,i)=>e(x,120-(i%2)*10,12,8,"#7c9a3d","#4f6a1f")).join(""),
plaintube:l("M100 134V10","#a1887f",18)+[40,64,150,170].map((x,i)=>e(x,120-(i%2)*10,12,8,"#7c9a3d","#4f6a1f")).join(""),
bigsaw:p("M36 46H164V72H36Z","#cfd8dc","#607d8b")+l("M36 72l9 12l9 -12l9 12l9 -12l9 12l9 -12l9 12l9 -12l9 12l9 -12l9 12l9 -12l9 12l9 -12l2 3","#607d8b",3)+l("M26 24V100M174 24V100","#8d5a2b",12),
plowi:p("M60 20H130L104 134Z","#90a4ae","#455a64",3)+l("M64 34H126","#455a64",4)+l("M20 10L74 30","#8d5a2b",10),
shardb:barrel(100,140,1.4)+p("M50 34L88 20L152 28L146 44L66 48Z","#d9c2a0",RD,4),
shardj:jug(100,140,1.5)+p("M72 34L108 22L132 34L116 46H82Z","#b3e5fc",RD,4),
zmora:jug(76,136,1.3)+l("M78 52Q110 40 140 10",RD,7)+l("M70 50Q80 60 90 50",RD,6)+leaf(120,30,.9,0,70)+leaf(142,14,.9,0,20)+leaf(106,42,.9,0,-20),
plugt:r(30,20,140,112,"#f6e7c1",2)+r(66,42,68,62,"#90caf9",0,"#5d4037")+g(112,86,1,r(-32,-26,64,56,"#8d5a2b",2,RD),10)+l("M96 20Q100 40 104 60",RD,5),
plugf:r(30,20,140,112,"#f6e7c1",2)+r(56,36,68,62,"#90caf9",0,"#5d4037")+g(152,96,1,r(-32,-26,64,56,"#8d5a2b",2,RD),14),
lidk:pot(100,132,1.6)+l("M84 50Q100 26 116 50",RD,6),
lidpit:pit(100,54)+p("M62 100H138V134H62Z","#64b5f6","#1e88e5",1)+r(46,40,108,14,"#8d5a2b",3)+l("M84 40Q100 14 116 40",RD,6),
lidgr:p("M4 70H56V136H4ZM144 70H196V136H144Z","#a98258")+p("M4 70H196V140H4Z","#a98258")+p("M62 70H138V130H62Z","#c98a5b")+r(54,56,92,14,"#8d5a2b",3)+l("M84 56Q100 28 116 56",RD,6)
});
P.SET({
"15-1":[W("For a lasting knot one is liable","אלו קשרים שחייבין עליהן – קשר הגמלין וקשר הספנין","אויף א שטענדיגן קנופ איז מען חייב"),V([[["kgam","קשר הגמלין",W("camel drivers – the nose ring","בטבעת שבאף","א קנופ פון קעמל טרייבער"),,CV],["shipk","קשר הספנין",W("sailors – the ship","קושרי הספינה","א קנופ פון שיפלייט"),,CV]],bar("y","Rabbi Meir: if one hand can open it – exempt","רבי מאיר: יכול להתירו באחת מידיו – פטור","רבי מאיר: בינדט מען עס אויף מיט איין האנט – פטור")])],
"15-2":[W("A knot that is opened every day is allowed","קושרת מפתחי חלוקה ורצועות מנעל – קשר שמתירים בכל יום","א קנופ וואס מ׳עפנט יעדן טאג, מעג מען מאכן"),V([[["chaluk","מפתחי חלוקה",W("the opening of a shirt","פתח החלוק","די עפענונג פון א העמד"),1],["shoe","רצועות מנעל",W("shoe straps","שרוכי נעל","די רימענס פון א שוך"),1],["wskin","נודות יין",W("wine skins","כלי עור ליין","לעדערנע זעק פאר וויין"),1]],[["bucketb","דלי בפסיקיא",W("a bucket with a belt","בחגורה","אן עמער מיט א גארטל"),1],["bucketr","דלי בחבל",W("a bucket with a rope","","אן עמער מיט א שטריק"),0]]])],
"15-3":[W("One prepares on Shabbos for Shabbos, not for after Shabbos","מקפלין את הכלים מלילי שבת לשבת, אבל לא משבת למוצאי שבת","מ׳גרייט נישט צו פון שבת אויף נאך שבת"),V([[["foldn","מלילי שבת לשבת",W("folding clothes for Shabbos","לצורך השבת","צוזאמלייגן קליידער פאר שבת"),1],["foldm","למוצאי שבת",W("for after Shabbos","לאחר השבת","פאר מוצאי שבת"),0]]])],
"16-1":[W("Holy sefarim are saved from a fire on Shabbos","כל כתבי הקדש מצילין אותן מפני הדליקה","הייליגע ספרים ראטעוועט מען אום שבת פון א פייער"),V([[["sefarim","כתבי הקודש",W("in any language","בכל לשון","אין יעדער שפראך"),1],["satchel","תיק הספר",W("also the bag, even with money in it","אף שיש בתוכו מעות","אויך דער טאש, אפילו מיט געלט"),1]],[["mavoi","מבוי",W("carried to an alley with 3 walls and a lechi","לשלש מחיצות ולחי","מ׳טראגט עס צו א געסל מיט דריי ווענט און א לחי")]]])],
"16-2":[W("How much food may one save from a fire on Shabbos?","מצילין מזון שלש סעודות","וויפיל עסן מעג מען ראטעווען פון א פייער?"),V([[["sud3","בלילי שבת",W("Friday night","ליל שבת","פרייטאג צונאכטס"),,W("three meals","שלש סעודות","דריי סעודות")],["sud2","בשחרית",W("morning","בוקר","אינדערפרי"),,W("two meals","שתי סעודות","צוויי סעודות")],["sud1","במנחה",W("afternoon","אחר הצהריים","ביי מנחה"),,W("one meal","סעודה אחת","איין סעודה")]],bar("y","Rabbi Yosi: always three meals","רבי יוסי: לעולם שלש סעודות","רבי יוסי: אלעמאל דריי סעודות")])],
"16-3":[W("In one vessel one may save even a lot","מצילין סל מלא ככרות אף על פי שיש בו מאה סעודות","אין איין כלי מעג מען ראטעווען אפילו אסאך"),V([[["basketb","סל מלא ככרות",W("a full basket of bread","","א פולער קארב ברויט"),1],["figs","עיגול דבילה",W("a round of figs","תאנים דרוסות","א רונדיגע שטיק געפרעסטע פייגן"),1],["barrelw","חבית יין",W("a barrel of wine","","א פאס וויין"),1]],[["callm","בואו והצילו לכם",W("Come and save for yourselves","אומר לאחרים","״קומט און ראטעוועט פאר זיך״"),1]]])],
"16-4":[W("What may one take out of a fire to the yard?","ולשם מוציא כל כלי תשמישו ולובש כל מה שיכול ללבוש","וואס מעג מען ארויסטראגן פון א פייער?"),V([[["takeout","כלי תשמישו",W("the dishes he needs today","מה שצריך להיום","די כלים וואס ער דארף היינט"),1],["manycl","לובש",W("as much as he can wear","כל מה שיכול ללבוש","אנטון וויפיל ער קען"),1]],bar("y","Rabbi Yosi: only eighteen garments","רבי יוסי: שמנה עשר כלים","רבי יוסי: נאר אכצן קליידער")])],
"16-5":[W("One may stop a fire from spreading, without putting it out","פורסין עור של גדי, ועושין מחיצה בכל הכלים שלא תעבור הדליקה","מ׳מעג אפשטעלן א פייער ער זאל נישט ווייטער גיין, נאר נישט לעשן"),V([[["skin5","עור של גדי",W("a hide over a chest","על תיבה","א הויט איבער א קאסטן"),1],["keiwall","מחיצה בכלים",W("a wall of vessels","כלים מלאים או ריקנים","א וואנט פון כלים"),1]],bar("y","Rabbi Yosi: not new clay vessels with water","רבי יוסי אוסר בכלי חרס חדשים מלאים מים","רבי יוסי: נישט נייע ערדענע כלים מיט וואסער")])],
"16-6":[W("A non-Jew or a child comes to put out a fire","נכרי שבא לכבות, קטן שבא לכבות","א גוי אדער א קינד קומט לעשן א פייער אום שבת"),V([[["goyfire","נכרי",W("one tells him nothing","אין אומרים לו כבה ואל תכבה","מ׳זאגט אים נישט יא און נישט ניין")],["kidfire","קטן",W("one does not let him","אין שומעין לו","א אידיש קינד לאזט מען נישט"),0]]])],
"16-7":[W("On Shabbos one may turn a bowl over these","כופין קערה על גבי הנר ועל צואה של קטן ועל עקרב","אום שבת מעג מען איבערקערן א שיסל אויף די זאכן"),V([[["bowllamp","על גבי הנר",W("so the beam does not burn","שלא תאחז בקורה","דער באלקן זאל נישט אנכאפן"),1],["bowlkid","צואה של קטן",W("so a child does not touch it","שלא יגע הקטן","א קינד זאל זיך נישט איינשמוצן"),1],["bowlscorp","עקרב",W("so the scorpion does not bite","שלא תישך","דער עקרב זאל נישט בייסן"),1]]])],
"16-8":[W("May a Jew use what a non-Jew did on Shabbos?","נכרי שהדליק את הנר משתמש לאורו ישראל, ואם בשביל ישראל אסור","מעג א איד ניצן וואס א גוי האט געטון אום שבת?"),V([[["goylamp","הדליק את הנר",W("lit a lamp","","אנגעצונדן א לאמפ")],["goywater","מילא מים",W("drew water","","געשעפט וואסער")],["goyramp","עשה כבש",W("made a ramp to a ship","שיפוע לירידה","געמאכט א ברעט אראפצוגיין")]],bar("g","The non-Jew did it for himself: allowed ✓","עשה לעצמו: מותר ✓","דער גוי האט עס געטון פאר זיך: מ׳מעג ✓"),bar("r","He did it for a Jew: forbidden ✗","עשה בשביל ישראל: אסור ✗","ער האט עס געטון פאר א איד: מ׳טאר נישט ✗")])],
"17-1":[W("On Shabbos one may move doors of vessels, not doors of a house","כל הכלים נטלין ודלתותיהן עמהן, שאינן דומין לדלתות הבית","אום שבת רירט מען טירלעך פון כלים, אבער נישט טירן פון א הויז"),V([[["chestd","דלתות הכלים",W("a door of a chest, even fallen off","אף שנתפרקו","א טירל פון א קאסטן, אפילו אראפגעפאלן"),1],["housed","דלתות הבית",W("a door of a house","אינן מן המוכן","א טיר פון א הויז"),0]]])],
"17-2":[W("Tools of work may be used for something allowed on Shabbos","נוטל אדם קורנס לפצע בו את האגוזים","א כלי פון ארבעט מעג מען ניצן פאר א מותר׳דיגע זאך"),V([[["hamnut","קורנס",W("a hammer – to crack nuts","פטיש, לאגוזים","א האמער – צו קנאקן ניס"),1],["axefig","קורדום",W("an axe – to cut figs","גרזן, לדבילה","א האק – צו שניידן פייגן"),1]],[["sawch","מגירה",W("a saw – to cut cheese","מסור, לגבינה","א זעג – צו שניידן קעז"),1],["shovfig","מגריפה",W("a shovel – for dried figs","לגרוגרות","א שאוול – צו שעפן פייגן"),1]],[["forkkid","מזלג",W("a fork – to feed a child","לתת לקטן","א גאפל – צו געבן א קינד עסן"),1],["needthorn","מחט של יד",W("a needle – to take out a thorn","ליטול הקוץ","א נאדל – ארויסצונעמען א דארן"),1],["sakdoor","מחט של סקאים",W("a sack needle – to open a door","לפתוח הדלת","א גרויסע נאדל – צו עפענען א טיר"),1]]])],
"17-3":[W("A tube to check if olives are ready","קנה של זיתים – אם יש קשר בראשו מקבל טומאה","א רער צו זען אויב די איילבערטן זענען גרייט"),V([[["knobtube","יש קשר בראשו",W("has a knob: it can become tamei","מקבל טומאה","מיט א קנופ: קען ווערן טמא")],["plaintube","אין קשר בראשו",W("no knob: it cannot","אין מקבל טומאה","אן א קנופ: קען נישט ווערן טמא")]],bar("g","Both may be moved on Shabbos ✓","בין כך ובין כך נטל בשבת ✓","ביידע מעג מען רירן אום שבת ✓")])],
"17-4":[W("All vessels may be moved on Shabbos except these two","כל הכלים נטלין חוץ מן המסר הגדול ויתד של מחרישה","אלע כלים מעג מען רירן אום שבת, אחוץ די צוויי"),V([[["bigsaw","מסר הגדול",W("a big saw","מסור גדול","א גרויסע זעג"),0],["plowi","יתד של מחרישה",W("the iron of a plow","הברזל שחורשים בו","דאס אייזן פון אקערן"),0]],bar("y","Rabbi Nechemya: only for their usual use","רבי נחמיה: אין נטלין אלא לצורך","רבי נחמיה: נאר פאר וואס מ׳ניצט עס געווענליך")])],
"17-5":[W("Broken pieces that are still useful may be moved","כל הכלים הנטלין בשבת שבריהן נטלין עמהן","צעבראכענע שטיקער וואס טויגן נאך פאר עפעס, מעג מען רירן"),V([[["shardb","שברי עריבה",W("to cover a barrel","לכסות את פי החבית","שטיקער פון א שיסל – צוצודעקן א פאס"),1],["shardj","שברי זכוכית",W("glass, to cover a jug","לכסות את פי הפך","שטיקער גלאז – צוצודעקן א קריגל"),1]],bar("y","Rabbi Yehuda: only for work like before","רבי יהודה: רק מעין מלאכתן","רבי יהודה: נאר פאר אן ארבעט ווי פריער")])],
"17-7":[W("A board to close a window","פקק החלון – בזמן שהוא קשור ותלוי","א ברעט צו פארמאכן א פענסטער"),V([[["plugt",W("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),W("only if it is tied and hangs","רק אם קשור ותלוי","נאר ווען עס איז צוגעבונדן און הענגט")],["plugf",W("Chachamim ✓","חכמים ✓","חכמים ✓"),W("either way","בין כך ובין כך","סיי ווי, אויך נישט געבונדן")]]])],
"17-8":[W("Which covers may be moved on Shabbos?","כל כסויי הכלים שיש להם בית אחיזה נטלין","וועלכע דעקלען מעג מען רירן אום שבת?"),V([[["lidk","כסוי כלי",W("of a vessel","","א דעקל פון א כלי"),1],["lidpit","כסוי קרקע",W("of a pit – only with a handle","רק עם בית אחיזה","פון א גרוב – נאר מיט א הענטל"),1],["lidgr","כלי מחובר לקרקע",W("of a vessel fixed in the ground","","פון א כלי צוגעמאכט צו דער ערד"),,W("Chachamim ✓: needs a handle","חכמים ✓: צריך בית אחיזה","חכמים ✓: מוז האבן א הענטל")]]])]
},MAS);
const cal0=(s,x,y)=>r(x-26,y-30,52,54,"#fff",5)+r(x-26,y-30,52,14,RD,4)+tx(x,y+16,s,32);
const cow=(x,y,k,o)=>bst(x,y,k||1,Object.assign({q:"#fafafa",cow:1},o)),calf=(x,y,k)=>bst(x,y,k||.8,{q:"#c98a5b"}),baby=(x,y,k)=>g(x,y,k||1,p("M-46 -4Q-50 -34 -10 -36Q44 -34 48 -10Q44 8 0 8Q-40 8 -46 -4Z","#e3f2fd","#64b5f6")+l("M-14 -36Q-4 -14 -14 8M14 -35Q24 -14 14 6","#64b5f6",3)+c(-34,-18,15,"#f1c9a5","#c79a72")),cradle=(x,y,k)=>g(x,y,k||1,p("M-60 -40H60L48 -4H-48Z","#c98a5b")+l("M-56 2Q0 18 56 2","#7a4a2b",6)+baby(0,-44,.95)),milah=(x,y,k,o)=>g(x,y,k||1,r(-10,0,20,46,"#5d4037",5)+p("M-9 0V-48Q0 -62 9 -48V0Z","#cfd8dc","#607d8b"),o),num=(n,q)=>c(60,45,36,q||"#fff8e1","#b8860b",4)+tx(60,60,n,42),wfil=(b,s)=>l("M30 10H170","#8d5a2b",9)+p("M50 14H150L104 92H96Z","#eceff1","#607d8b",3)+(b?p("M60 28H140L103 88H97Z","#a33c5c","#8e244d",1):"")+(b?l("M100 94V104","#8e244d",5):"")+p("M72 108H128L122 138H78Z",b?"#a33c5c":"#fff","#607d8b"),table=(b)=>l("M10 90H190","#8d5a2b",9)+l("M34 92V138M166 92V138","#8d5a2b",8)+b;
I({
gour1:P.I.sh_gourd[1]+c(100,108,15,"#90a4ae",RD,4),
gour2:P.I.sh_gourd[1]+c(176,120,14,"#90a4ae",RD,4)+l("M150 90q16 4 20 14",RD,3),
baskets4:[[40,72],[104,72],[40,134],[104,134]].map(a=>bask(a[0],a[1],.85)).join("")+man(168,138,1.05,{a:[[-30,-44],[20,-40]]}),
terum:bask(76,134,1.4)+apples(54,84,4)+tx(76,122,"ת",30,RD),
dmai:bask(76,134,1.4)+apples(54,84,4)+tx(76,122,"?",34,RD),
msheni:bask(66,134,1.2)+apples(46,90,4)+coin(146,120,1.3)+coin(168,120,1.3)+coin(157,100,1.3),
turmus:bowl(100,124,2)+[60,82,104,126,146,72,94,116,136].map((x,i)=>e(x,i>4?72:82,12,9,"#f0d070","#a87f12",2)).join(""),
tevel:bask(76,134,1.4)+apples(54,84,4)+l("M130 34L170 74M170 34L130 74",RD,8),
luf:p("M100 136Q60 120 70 96Q100 82 130 96Q140 120 100 136Z","#c9a27a")+p("M96 94Q40 80 30 24Q84 26 100 90ZM104 94Q160 80 170 24Q116 26 102 90ZM100 90Q80 40 100 4Q122 40 102 90Z","#558b2f","#33691e"),
mustard:bott(60,136,1.3,"#d9a400")+[[120,120],[134,110],[148,122],[162,112],[128,130],[156,130],[142,98]].map(a=>c(a[0],a[1],6,"#d9a400","#8a6400",1.5)).join(""),
bundle:[-20,-10,0,10,20].map(d=>l(`M${74+d*2} 24L${74-d} 132`,"#d9b44a",7)).join("")+l("M50 84H98",RD,6)+cow(150,136,.55),
chickb:p("M30 134L44 84H116L130 134Z","#d8a95f")+l("M40 100H120M34 116H126","#8d6230",3)+hen(80,84,.9,"#ffe082")+hen(158,134,.8,"#ffe082"),
henpush:hen(130,134,1.3)+man(54,138,1.1,{a:[[-20,-40],[40,-46]]}),
calfled:calf(120,134,.95)+man(40,138,1.1,{a:[[-20,-40],[34,-56]]})+l("M76 76L100 82",RD,4),
kwalk:lady(70,138,1.15,{a:[[34,-52]]})+man(134,138,.8,{c:"#1e88e5",a:[[-26,-74],[22,-40]]})+l("M112 128q8 10 0 12",RD,3),
kdrag:lady(60,138,1.15,{a:[[34,-44]]})+g(150,120,.85,man(0,0,1,{c:"#1e88e5",a:[[-6,-108],[22,-40]]}),62)+l("M106 134H186",RD,4),
calfborn:cow(90,132,1.05)+calf(166,136,.5),
helpw:cradle(100,120,1.3),
tzfas:P.I.sh_potzea[1],
kohen1:milah(70,70,1.2,18)+coal(110,124,5)+coal(116,112,4)+fire(138,108,1.2),
onlym:milah(100,72,1.35,18),
kamon:bowl(70,132,1.5)+[50,64,78,92,58,72,86].map((x,i)=>e(x,i>3?90:98,6,3,"#8d6230","#5d3a10",1.3)).join("")+p("M124 50Q150 34 178 50Q150 72 124 50Z","#e57373","#b23b3b",3)+l("M130 50H172","#fff",6)+e(150,56,5,3,"#8d6230"),
wineoil:kos(56,136,1.4,"#8e244d",-56)+bott(142,136,1.3),
shmatte:hand(80,90,1.2,0)+p("M122 78Q146 66 160 80V104Q146 112 122 104Z","#fff",RD,3)+l("M132 76V106M146 74V108",RD,2.5),
rag2:p("M20 40H100V110H20Z","#fff","#78909c")+p("M118 92V58Q118 44 130 44Q142 44 142 58V92Z","#f1c9a5","#c79a72")+r(112,60,36,28,"#fff",4,RD)+l("M112 70H148M112 79H148",RD,2.5)+house(178,130,.4),
drip:baby(96,120,1.3)+hand(110,40,1,120)+l("M100 66l-6 10M112 68l0 12M88 62l-10 8","#42a5f5",4),
pourv:baby(80,124,1.2)+jug(150,60,.9,"#90a4ae").replace("scale(","rotate(-70) scale(")+l("M110 40Q92 50 90 78","#42a5f5",9),
babysun:baby(100,124,1.35)+cal0("א",46,46),
babyfri:baby(100,124,1.35)+cal0("ו",46,46),
d8:["0 0 120 90",num("8","#e8f5e9")],d9:["0 0 120 90",num("9")],d10:["0 0 120 90",num("10")],d11:["0 0 120 90",num("11")],d12:["0 0 120 90",num("12")]
});
P.SET({
"17-6":[W("A stone in a pumpkin used to draw water","האבן שבקרויה – אם ממלאין בה ואינה נופלת","א קירבעס (פאמפקין) וואס מ׳שעפט דערמיט וואסער, מיט א שטיין דערין"),V([[["gour1","אינה נופלת",W("the stone stays in","האבן נשארת","דער שטיין פאלט נישט ארויס"),1],["gour2","נופלת",W("the stone falls out","האבן נופלת","דער שטיין פאלט ארויס"),0],["zmora","זמורה קשורה",W("a vine branch tied to a jug","ענף גפן קשור לפך","א צווייג צוגעבונדן צו א קריגל"),1]]])],
"18-1":[W("On Shabbos one may move only food that can be eaten now","מפנין תרומה טהורה ודמאי, אבל לא את הטבל","אום שבת רירט מען נאר עסן וואס מ׳קען עסן"),V([bar("g","May be moved ✓","מפנין ✓","מ׳מעג רירן ✓"),[["terum","תרומה טהורה",W("pure terumah","","טהור׳ע תרומה")],["dmai","דמאי",W("maybe not tithed","ספק מעושר","א ספק צי מ׳האט געגעבן מעשר")],["msheni","מעשר שני שנפדה",W("redeemed with money","נפדה בכסף","אויסגעלייזט מיט געלט")],["turmus","תורמוס",W("bitter beans","קטנית מרה","א ביטערע בעבל")]],bar("r","May not be moved ✗","אין מפנין ✗","מ׳טאר נישט רירן ✗"),[["tevel","טבל",W("not tithed","לא מעושר","נישט געגעבן מעשר")],["luf","לוף",W("not eaten raw","אינו נאכל חי","א גרינס וואס מ׳עסט נישט רוי")],["mustard","חרדל",W("mustard seed","","מאסטערד קערלעך")]]])],
"18-2":[W("What one may move for animals on Shabbos","חבילי קש שהתקינן למאכל בהמה מטלטלין, כופין את הסל לפני האפרוחים","וואס מעג מען רירן אום שבת פאר בהמות און הינער?"),V([[["bundle","חבילי קש",W("bundles set aside as fodder","הוכנו למאכל בהמה","בינטלעך צוגעגרייט פאר בהמה־עסן"),1],["chickb","כופין את הסל",W("a basket for chicks to climb","שיעלו האפרוחים","א קארב, הינדעלעך זאלן ארויפגיין"),1]],[["henpush","דוחין תרנגולת",W("pushing in a hen that ran out","עד שתיכנס","אריינשטופן א הון וואס איז אנטלאפן"),1],["calfled","מדדין עגלין",W("leading calves","מוליכים","פירן קעלבלעך"),1]]])],
"18-3":[W("Helping at a birth","אין מילדין את הבהמה ביום טוב אבל מסעדין, ומילדין את האשה בשבת","העלפן ביי א געבורט אום שבת און יום טוב"),V([[["calfborn","מסעדין את הבהמה",W("an animal on Yom Tov: only help a bit","ביום טוב, סיוע בלבד","א בהמה יום טוב: נאר א ביסל העלפן")],["helpw","מילדין את האשה",W("for a mother one does all that is needed","מחללין עליה את השבת","פאר א מאמע טוט מען אלעס וואס מ׳דארף"),1]],bar("g","Rabbi Yosi ✓: one may also cut the cord","רבי יוסי ✓: אף חותכין את הטבור","רבי יוסי ✓: מ׳מעג אויך אפשניידן דעם נאפל")])],
"19-1":[W("Preparing for a bris on Shabbos","רבי אליעזר אומר אם לא הביא כלי מערב שבת מביאו בשבת","צוגרייטן פאר א ברית מילה אום שבת"),V([[["kohen1",W("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"),W("also making and bringing the knife","גם לעשות הכלי ולהביאו","אויך מאכן און ברענגען דאס מעסער")],["onlym",W("Rabbi Akiva ✓","רבי עקיבא ✓","רבי עקיבא ✓"),W("only the milah itself","רק המילה עצמה","נאר די מילה אליין")]],bar("g","What could be done before does not push off Shabbos","כל שאפשר מערב שבת אינו דוחה את השבת","וואס מ׳האט געקענט פריער, טוט מען נישט אום שבת")])],
"19-2":[W("Not prepared before Shabbos? One does it in another way","אם לא שחק מערב שבת לועס בשיניו","נישט צוגעגרייט פאר שבת? טוט מען עס אויף אן אנדערן אופן"),V([[["kamon","כמון",W("not ground? he chews it","לועס בשיניו","קימל: ער צעקייט עס")],["wineoil","יין ושמן",W("not mixed? each one alone","נותן זה בעצמו וזה בעצמו","יעדעס באזונדער")]],[["shmatte","סמרטוט",W("no shirt? wrap a rag","במקום חלוק","אנשטאט א העמדל: א שמאטע")],["rag2","כורך על אצבעו",W("brings a rag wrapped on his finger","מביא דרך לבישה","ער ברענגט די שמאטע ארום זיין פינגער")]]])],
"19-3":[W("How is the baby washed on Shabbos?","מרחיצין את הקטן, ומזלפין עליו ביד אבל לא בכלי","ווי אזוי וואשט מען דאס קינד אום שבת?"),V([[["drip","ביד",W("sprinkling by hand","מזלף","שפריצן מיט דער האנט"),1],["pourv","בכלי",W("from a vessel","","גיסן פון א כלי"),0]],bar("g","Rabbi Elazar ben Azarya ✓: washing as usual","רבי אלעזר בן עזריה ✓: מרחיצין כדרכו","רבי אלעזר בן עזריה ✓: מ׳וואשט ווי אלעמאל")])],
"19-4":[W("Two babies: on Shabbos he did the wrong one","מי שהיו לו שתי תינוקות, שכח ומל את של אחר השבת בשבת","צוויי קינדער: אום שבת האט ער מל געווען דאס פאלשע"),V([[["babysun","של אחר השבת",W("whose bris was on Sunday","ברית ביום ראשון","זיין ברית איז ערשט זונטאג"),,CV],["babyfri","של ערב שבת",W("whose bris was on Friday","ברית ביום ששי","זיין ברית איז געווען פרייטאג"),,W("Rabbi Yehoshua ✓: exempt","רבי יהושע ✓: פטור","רבי יהושע ✓: פטור")]],bar("y","Rabbi Eliezer: liable in both","רבי אליעזר: חייב גם בשל ערב שבת","רבי אליעזר: אויך ביי פרייטאג חייב")])],
"19-5":[W("A bris is from the eighth to the twelfth day","קטן נימול לשמנה לתשעה ולעשרה ולאחד עשר ולשנים עשר","א ברית איז פון 8טן ביז 12טן טאג"),P.WL([["sh_d8","לשמונה",W("as usual","כדרכו","געווענליך")],["sh_d9","לתשעה",W("born at twilight","נולד בין השמשות","געבוירן בין השמשות")],["sh_d10","לעשרה",W("twilight on Friday","בין השמשות ערב שבת","פרייטאג בין השמשות")],["sh_d11","לאחד עשר",W("Yom Tov after that Shabbos","יום טוב אחר השבת","נאך שבת איז יום טוב")],["sh_d12","לשנים עשר",W("2 days Rosh Hashana","שני ימים של ראש השנה","צוויי טעג ראש השנה")]])]
},MAS);
SETN("18-2",1,W("A mother leads her child in the street","אשה מדדה את בנה","א מאמע פירט איר קינד אין גאס"),V([[["kwalk","נוטל אחת ומניח אחת",W("the child walks himself","הילד הולך","דאס קינד גייט אליין"),1],["kdrag","גורר",W("she drags him","נגרר","זי שלעפט אים"),0]]]));
I({
shmarim:barrel(60,136,1.2)+p("M44 124Q60 104 78 124V132H44Z","#5b2a4a")+g(140,50,1,jug(0,40,.9,"#90a4ae"),-50)+l("M104 34Q80 30 66 50","#42a5f5",7),
sudar:p("M30 30Q100 74 170 30L150 70Q100 100 50 70Z","#fff","#78909c")+p("M54 44Q100 68 146 44Q100 84 54 44Z","#a33c5c","#8e244d",1)+l("M90 86v10M104 88v12","#8e244d",4)+bowl(98,136,1,"#eceff1"),
yinom:kos(56,136,1.3,"#8e244d",-56)+p("M116 70H180V126Q180 134 172 134H124Q116 134 116 126Z","#ffb300","#c77800")+r(112,58,72,14,"#ffe082",4)+l("M150 56L176 16","#8d5a2b",7),
chwarm:bowl(90,130,1.8,"#eceff1")+e(90,94,57,9,"#90caf9")+steam(76,74,.9)+p("M70 92l12 -14l14 12l14 -10l6 14Z","#c9a27a"),
chvin:bowl(90,130,1.8,"#eceff1")+e(90,94,57,9,"#8e244d")+p("M70 92l12 -14l14 12l14 -10l6 14Z","#c9a27a")+bott(170,100,.8,"#8e244d"),
karsoak:bowl(90,130,1.8,"#a1887f")+e(90,94,57,9,"#90caf9")+[56,74,92,110,128].map(x=>c(x,92,7,"#9ccc65","#558b2f",1.5)).join("")+hand(130,46,.9,130),
karsiv:p("M30 60H170L154 104H46Z","#d8a95f")+l("M46 104H154",S0,3)+[56,74,92,110,128,146,66,84,102,120].map((x,i)=>c(x,i>5?46:56,8,"#9ccc65","#558b2f",1.5)).join("")+l("M60 104v14M84 104v14M108 104v14M134 104v14","#c9b48a",4),
strsift:p("M30 34H170L154 76H46Z","#d8a95f")+l("M40 32L70 16M70 32L100 14M104 32L140 16","#d9b44a",5)+[60,80,100,120,140].map((x,i)=>c(x,94+i%2*14,4,"#8d6e4a","#8d6e4a")).join("")+l("M20 56l-12 -8M180 56l12 -8M20 64H6M180 64h14",RD,4),
strcarry:p("M18 76H82L74 104H26Z","#d8a95f")+l("M24 74L44 54M44 74L62 52M60 74L80 56","#d9b44a",5)+cow(142,136,.72)+p("M60 116H104L98 138H66Z","#8d5a2b"),
sweep:cow(140,130,.75)+p("M10 114H90L84 138H16Z","#8d5a2b")+l("M20 24L44 86","#8d5a2b",7)+l("M44 86L30 110M44 86L42 112M44 86L56 110","#d9b44a",5),
twob:cow(46,120,.55)+bst(156,120,.6,{q:"#a1887f",goat:1})+p("M70 126H126L120 142H76Z","#8d5a2b")+l("M80 66Q104 44 124 62M116 52l10 12l-14 4",RD,4)+l("M96 124l10 -14M106 124l12 -12M86 124l8 -12","#d9b44a",4),
bedhand:l("M16 66V138M184 66V138","#8d6e63",9)+r(16,94,168,16,"#a1887f",2)+l("M24 90L50 74M46 92L74 74M70 92L98 74M94 92L122 74M118 92L148 76M144 92L172 76","#d9b44a",6)+hand(120,40,1,110),
bedbody:l("M16 66V138M184 66V138","#8d6e63",9)+r(16,94,168,16,"#a1887f",2)+l("M24 90L50 78M46 92L74 78M70 92L98 78M94 92L122 78M118 92L148 78M144 92L172 78","#d9b44a",6)+p("M52 74Q90 44 168 66V76H52Z","#2f3e4e")+c(40,64,13,"#f1c9a5","#c79a72")+p("M28 62A13 13 0 0 1 44 52L32 74Z","#111","#111",1),
pressb:r(30,18,140,14,"#8d5a2b",2)+r(30,112,140,18,"#8d5a2b",2)+l("M46 32V112M154 32V112","#8d5a2b",9)+l("M100 -6V52","#78909c",10)+r(56,50,88,12,"#a9683a",2)+r(62,86,76,8,"#90caf9",2)+r(62,95,76,8,"#a5d6a7",2)+r(62,104,76,8,"#ffcc80",2)+l("M150 80V58M143 66l7 -9l7 9",RD,4),
pressk:r(30,18,140,14,"#8d5a2b",2)+r(30,112,140,18,"#8d5a2b",2)+l("M46 32V112M154 32V112","#8d5a2b",9)+l("M100 -6V80","#78909c",10)+r(56,76,88,12,"#a9683a",2)+r(62,88,76,8,"#90caf9",2)+r(62,96,76,8,"#a5d6a7",2)+r(62,104,76,8,"#ffcc80",2)+c(100,4,14,"none",RD,5),
kidstone:man(74,138,1.15,{a:[[-20,-40],[34,-50]]})+man(124,120,.66,{c:"#1e88e5",a:[[-20,-60],[26,-56]]})+c(148,84,9,"#90a4ae",RD,3.5),
baskstone:bask(100,134,1.6)+apples(66,78,3)+c(110,72,12,"#90a4ae",RD,4)+apples(126,78,2),
terumix:bask(60,134,1.1)+apples(40,92,4)+bask(144,134,1.1)+apples(124,92,4)+tx(60,124,"✓",26,"#2e7d32")+l("M136 104L154 122M154 104L136 122",RD,5),
bonesh:table(p("M46 78Q60 60 84 70","none","#efe6d2",12)+c(44,74,7,"#efe6d2")+c(44,82,7,"#efe6d2")+p("M110 84Q116 60 140 66Q150 80 130 84Z","#c98a5b")+p("M150 84Q158 66 172 76L168 84Z","#c98a5b")),
crumbs:table([[50,82],[62,78],[76,83],[90,79],[104,83],[118,80],[132,83],[146,79]].map(a=>c(a[0],a[1],4.5,"#d99a4e","#8a5a22",1.5)).join("")+hand(136,50,.8,150)),
spong:table(r(80,56,60,28,"#ffd54f",9)+c(94,66,3,"#c79a00","#c79a00")+c(110,74,3,"#c79a00","#c79a00")+c(126,66,3,"#c79a00","#c79a00")+p("M84 56Q110 20 136 56","none",RD,7)),
brokenb:p("M54 20Q36 80 56 136H92L82 104L98 82L80 56L92 20Z","#b07a4a")+p("M146 20Q164 80 144 136H112L122 104L108 82L124 56L112 20Z","#b07a4a")+p("M92 134Q100 110 108 134Q150 130 160 140H40Q60 130 92 134Z","#8e244d","#8e244d",1)+bowl(178,136,.55,"#eceff1"),
spongew:p("M10 128Q60 116 190 128V140H10Z","#8e244d","#8e244d",1)+r(56,70,74,38,"#ffd54f",10)+c(74,84,3.5,"#c79a00","#c79a00")+c(94,94,3.5,"#c79a00","#c79a00")+c(114,82,3.5,"#c79a00","#c79a00")+l("M70 110v10M92 110v12M112 110v10","#8e244d",5)+hand(100,46,1,64),
squeeze:hand(66,52,1.1,24)+c(112,72,20,"#7b1fa2",RD,3)+l("M108 94v16M118 94v10M100 92v10","#7b1fa2",6)+bowl(112,138,.9,"#eceff1"),
chickc:bowl(100,130,2,"#eceff1")+e(100,90,64,10,"#90caf9")+p("M66 86Q64 58 96 56Q124 54 134 74L156 66L160 76L136 88Z","#c9833e")+steam(90,48,.9),
rinse:bowl(100,136,1.6,"#eceff1")+p("M70 92Q68 66 98 64Q124 62 132 80L150 74L154 84L132 94Z","#c9833e")+jug(40,50,.7,"#90a4ae")+l("M58 22Q90 20 98 58","#42a5f5",6),
saltfish:g(94,50,1.5,fish(0,0,1))+bowl(100,136,1.3,"#eceff1")+l("M84 82q-6 10 0 18M104 82q-6 10 0 18","#42a5f5",4)+[[40,20],[54,10],[130,14],[144,26]].map(a=>r(a[0],a[1],6,6,"#fff",1,"#78909c")).join(""),
brkbar:barrel(74,138,1.5)+p("M60 34L78 58L64 74L90 92","none",RD,5)+[[136,126],[154,118],[172,128],[148,134]].map(a=>c(a[0],a[1],10,"#7b3f5c","#4a2236",1.5)).join("")+g(146,40,.9,l("M0 6L40 -30","#8d5a2b",9)+r(-26,-6,34,24,"#78909c",3),-14),
holetop:barrel(100,140,1.5)+p("M66 28Q100 8 134 28V36H66Z","#e0c78f")+c(100,24,6,"#3e2415",RD,3)+l("M100 -2V16",RD,4),
waxhole:barrel(90,140,1.5)+c(90,84,11,"#fff3c4",RD,4)+hand(156,84,.8,180),
foodpit:pit(100,40)+pot(100,132,1),
goodbad:pit(100,40,p("M62 92H138V134H62Z","#8d9a4a","#6b7a2a",1))+jug(100,128,.95,"#90caf9"),
sunwat:sun(150,30,1.3)+jug(70,136,1.4,"#64b5f6"),
wetcl:shirt(80,132,1.05)+l("M56 136v8M80 136v8M104 136v8","#42a5f5",5)+sun(160,34,1),
tow10:man(50,138,1.15)+Array.from({length:7},(_,i)=>r(96,122-i*16,84,13,["#90caf9","#fff","#a5d6a7"][i%3],3)).join("")+l("M110 138v6M140 138v6","#42a5f5",4),
tow1:[24,54,84,114,144].map((x,i)=>man(x,138,.7,{c:i%2?"#6d4c41":"#2f3e4e"})).join("")+[40,70,100,130].map((x,i)=>man(x,66,.58,{c:i%2?"#2f3e4e":"#5d6b3a"})).join("")+man(166,66,.58)+r(170,86,28,40,"#90caf9",3,RD),
scraper:p("M20 60H120Q160 60 180 78V104Q150 96 120 98H20Z","#f1c9a5","#c79a72")+g(92,44,1,p("M-26 0H26L22 18H-22Z","#b0bec5","#455a64")+l("M0 0L24 -36","#8d5a2b",9))+l("M60 78q20 6 44 0M56 88q20 6 44 0",RD,3),
mudr:p("M4 70q12 -10 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0V140H4Z","#8d6e4a")+man(100,112,1)+p("M4 86q12 -10 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0V140H4Z","#8d6e4a"),
vomit:kos(100,136,1.6,"#7cb342")+l("M130 30L170 70M170 30L130 70",RD,8),
sprain:p("M10 70H110L150 50Q168 44 176 56L156 84Q140 104 110 108H10Z","#f1c9a5","#c79a72")+c(110,86,20,"none",RD,4)+l("M96 14v28M112 10v32M128 14v26","#42a5f5",6)
});
P.SET({
"20-2":[W("Making wine clear and making honey wine on Shabbos","נותנין מים על גבי השמרים, ומסננין את היין בסודרין, ועושין יינומלין","מאכן וויין קלאר, און מאכן האניג וויין אום שבת"),V([[["shmarim","שמרים",W("water on wine dregs","","וואסער אויף די שמרים"),1],["sudar","סודרין",W("wine through a cloth","","וויין דורך א טוך"),1],["yinom","יינומלין",W("honey wine","יין ודבש","האניג וויין"),1]],bar("y","Rabbi Yehuda: on Shabbos only one cup","רבי יהודה: בשבת בכוס","רבי יהודה: אום שבת נאר א כוס"),bar("g","Tanna Kamma ✓: as much as one wants","תנא קמא ✓: כמה שירצה","תנא קמא ✓: וויפיל מ׳וויל")])],
"20-3":[W("On Shabbos one prepares food in another way than on a weekday","אין שורין את החלתית בפושרין, ואין שולין את הכרשינין, אבל נותן לתוך הכברה","אום שבת גרייט מען עסן אנדערש ווי אינדערוואכן"),V([[["chwarm","חלתית בפושרין",W("a spice in warm water","תבלין במים פושרים","א געווירץ אין לעבלעך וואסער"),0],["chvin","חלתית בחומץ",W("a spice in vinegar","","א געווירץ אין עסיג"),1]],[["karsoak","שולין כרשינין",W("soaking animal food","במים","איינווייקן א מאכל פאר בהמות"),0],["karsiv","לתוך הכברה",W("putting it in a sieve","","עס לייגן אין א זיפ"),1]],[["strsift","כוברין את התבן",W("sifting straw","מנפה","זיפן שטרוי"),0],["strcarry","נוטל בכברה",W("carrying it in a sieve to the feeder","ונותן לאבוס","עס טראגן אין א זיפ צום אבוס"),1]]])],
"20-4":[W("Feeding animals on Shabbos","גורפין מלפני הפטם – ונוטלין מלפני בהמה זו ונותנין לפני בהמה זו","געבן עסן פאר בהמות אום שבת"),V([[["sweep","גורפין",W("sweeping the feeder: Chachamim ✓ forbid","חכמים ✓ אוסרין","אויסקערן דעם אבוס: חכמים ✓ אסר׳ן"),0],["twob","נוטלין מלפני בהמה זו",W("from one animal to another","ונותנין לפני זו","נעמען פון איין בהמה פאר א צווייטע"),1]],bar("y","Rabbi Dosa: one may sweep","רבי דוסא: גורפין","רבי דוסא: אויסקערן מעג מען")])],
"20-5":[W("Straw on a bed, and a clothes press","הקש שעל גבי המטה, מכבש של בעלי בתים","שטרוי אויף א בעט, און א קליידער פרעס"),V([[["bedhand","לא ינענענו בידו",W("moving straw by hand","","רירן די שטרוי מיט דער האנט"),0],["bedbody","מנענעו בגופו",W("moving it with the body","","רירן מיטן גוף"),1]],[["pressb","מתירין",W("opening a home press","מכבש של בעלי בתים","עפענען א פרעס פון א בעל הבית"),1],["pressk","של כובסין",W("a launderer's press","","א פרעס פון א וועשער"),0]]])],
"21-1":[W("Moving muktzeh together with something allowed","נוטל אדם את בנו והאבן בידו, וכלכלה והאבן בתוכה","טראגן מוקצה צוזאמען מיט א זאך וואס מ׳מעג"),V([[["kidstone","בנו והאבן בידו",W("his child, who holds a stone","","זיין קינד, וואס האלט א שטיין"),1],["baskstone","כלכלה והאבן",W("a fruit basket with a stone in it","סל פירות","א קארב פירות מיט א שטיין"),1],["terumix","תרומה טמאה",W("with pure terumah","עם הטהורה","צוזאמען מיט טהור׳ע תרומה"),1]]])],
"21-3":[W("Clearing the table on Shabbos","מעבירין מעל השלחן עצמות וקליפין, פירורין פחות מכזית","אפראמען דעם טיש אום שבת"),V([[["bonesh","עצמות וקליפין",W("bones and shells","","ביינער און שאלעכץ"),,W("Beis Hillel ✓: allowed","בית הלל ✓: מותר","בית הלל ✓: מ׳מעג")],["crumbs","פירורין",W("crumbs","פחות מכזית","ברעקלעך"),1],["spong","ספוג",W("a sponge with a handle","יש לו עור בית אחיזה","א ספאנדזש מיט א הענטל"),1]],bar("y","Beis Shammai: only shake off the board","בית שמאי: נוער את הטבלה","בית שמאי: נאר אפטרייסלען דאס ברעט")])],
"22-1":[W("A barrel broke on Shabbos","חבית שנשברה מצילין הימנה מזון שלש סעודות","א פאס וויין איז צעבראכן אום שבת"),V([[["brokenb","מצילין",W("save three meals' worth","מזון שלש סעודות","ראטעווען פאר דריי סעודות"),1],["spongew","לא יספוג",W("not with a sponge","","נישט אויפזאפן מיט א ספאנדזש"),0],["squeeze","אין סוחטין",W("not squeeze fruit","","נישט אויסקוועטשן פירות"),0]]])],
"22-2":[W("Putting food into hot water on Shabbos","כל שבא בחמין מערב שבת שורין אותו, וכל שלא בא מדיחין אותו","לייגן עסן אין הייס וואסער אום שבת"),V([[["chickc","בא בחמין",W("cooked before: one may soak it","שורין","געקאכט פאר שבת: מ׳מעג איינווייקן"),1],["rinse","לא בא בחמין",W("not cooked: only rinse","רק מדיחין","נישט געקאכט: נאר אפשווענקען"),1],["saltfish","מליח הישן",W("old salted fish: not even rinse","אף אין מדיחין","אלטע געזאלצענע פיש: אויך נישט אפשווענקען"),0]]])],
"22-3":[W("Opening a barrel on Shabbos","שובר אדם את החבית לאכול הימנה גרוגרות","עפענען א פאס אום שבת"),V([[["brkbar","שובר את החבית",W("breaking it to eat the figs","לאכול גרוגרות","צעברעכן צו עסן די פייגן"),1],["holetop","נוקבין מגופה",W("a hole in the stopper: Rabbi Yosi ✓","חור בפקק: רבי יוסי ✓ מתיר","א לאך אין צומאכער: רבי יוסי ✓ מותר"),1],["waxhole","לא יתן שעוה",W("no wax on a hole","ממרח","נישט פארשמירן א לאך מיט וואקס"),0]]])],
"22-4":[W("Keeping food cool and warming water on Shabbos","נותנין תבשיל לתוך הבור, ואת המים היפים ברעים, ואת הצונן בחמה","קיל האלטן עסן און ווארעמען וואסער אום שבת"),V([[["foodpit","לתוך הבור",W("food in a pit, to keep","שיהא שמור","עסן אין א גרוב, עס זאל זיך האלטן"),1],["goodbad","יפים ברעים",W("good water in bad, to cool","שיצונו","גוט וואסער אין שלעכט וואסער, צו קילן"),1]],[["sunwat","צונן בחמה",W("cold water in the sun","שיחמו","קאלט וואסער אין דער זון"),1],["wetcl","שנשרו כליו במים",W("wet clothes: not spread before people","לא ישטחם כנגד העם","נאסע קליידער: נישט אויסשפרייטן פאר מענטשן"),0]]])],
"22-5":[W("Carrying home a towel after bathing on Shabbos","הרוחץ ונסתפג אפילו בעשר אלונטיאות לא יביאם בידו","טראגן אהיים א האנטוך נאכן באדן אום שבת"),V([[["tow10","עשר אלונטיאות",W("one person with ten towels","אדם אחד","איין מענטש מיט צען האנטוכער"),0],["tow1","עשרה בני אדם",W("ten people with one towel","אלונטית אחת","צען מענטשן מיט איין האנטוך"),1]],bar("g","The halacha ✓: even one person may","ההלכה ✓: אפילו אחד מביא","די הלכה ✓: אפילו איין מענטש מעג")])],
"22-6":[W("Caring for the body on Shabbos","סכין וממשמשין, אבל לא מתעמלין ולא מתגרדין","וואס מעג מען טון פארן גוף אום שבת?"),V([[["rub","סכין",W("smearing oil","שמן","זיך שמירן מיט בוימל"),1],["scraper","מתגרדין",W("scraping with a tool","בכלי","זיך קראצן מיט א כלי"),0]],[["mudr","קורדימא",W("a river with sticky mud","נהר עם טיט","א וואסער מיט קלעביגער בלאטע"),0],["sprain","נפרקה ידו",W("cold water on a dislocated hand","לא יטרפם בצונן","קאלט וואסער אויף א האנט וואס איז ארויס פון פלאץ"),0]]])]
},MAS);
TT("20-1",0,W("The Chachamim: when may one use a wine strainer?","אין תולין את המשמרת ביום טוב, ואין נותנין לתלויה בשבת","ווען מעג מען ניצן א וויין זיפ? (חכמים)"));
TT("21-2",0,W("Muktzeh is let to fall off, not taken by hand","האבן שעל פי החבית מטה על צדה והיא נופלת","מוקצה לאזט מען אראפפאלן, מ׳נעמט עס נישט מיט דער האנט"));
const bubble=(x,y,w,h,b)=>r(x,y,w,h,"#fff",12)+p(`M${x+14} ${y+h-1}l-6 14l20 -14`,"#fff",S0,2.2)+(b||""),duo=(b,o)=>man(44,138,1.05,{a:[[-20,-40],[28,-58]]})+man(156,138,1.05,Object.assign({c:"#6d4c41",a:[[-28,-58],[20,-40]]},o))+(b||""),post=(x,y)=>l(`M${x} ${y}V${y-86}`,"#8d5a2b",7)+r(x-22,y-94,44,26,"#fff3c4",2)+tx(x,y-75,"תחום",16);
I({
borrow:duo(jug(100,96,.8,"#8e244d")),
ledger:duo(r(72,14,56,44,"#fffde7",2)+l("M80 26H120M80 36H120M80 46H106","#90a4ae",3)+l("M122 48L140 22",RD,5)),
countm:man(36,138,1.05,{a:[[-20,-40],[30,-74]]})+[96,128,160].map(x=>man(x,138,.8,{c:"#6d4c41"})).join("")+[1,2,3].map((n,i)=>tx(96+i*32,36,n,24,RD)).join(""),
countw:man(50,138,1.05,{a:[[-20,-40],[34,-64]]})+r(94,20,84,106,"#fffde7",3)+[38,56,74,92,110].map(y=>l(`M104 ${y}H168`,"#90a4ae",4)).join(""),
lotsh:[[40,96],[82,96],[124,96],[166,96]].map((a,i)=>r(a[0]-18,a[1]-18,36,36,"#fffde7",3)+tx(a[0],a[1]+9,"אבגד"[i],24)).join("")+bask(100,72,.8)+l("M20 130H180","#8d5a2b",8),
cards:g(66,74,1,r(-26,-38,52,76,"#fff",5)+p("M0 14L-14 0Q-14 -16 0 -8Q14 -16 14 0Z",RD,RD,1),-14)+g(104,70,1,r(-26,-38,52,76,"#fff",5)+p("M0 -18L14 0L0 18L-14 0Z",RD,RD,1),8)+coin(150,120,1.3)+coin(168,104,1.3)+coin(172,124,1.3),
twork:post(40,138)+man(92,138,1.05)+moon(160,30,1)+man(150,138,.72,{c:"#8d6e63",goy:1})+man(178,138,.72,{c:"#8d6e63",goy:1}),
tfruit:post(40,138)+man(92,138,1.05)+moon(160,30,1)+bask(158,134,1.1)+apples(138,92,4),
tguard:post(40,138)+man(92,138,1.05)+moon(160,30,1)+wheat(146,136,1)+wheat(164,136,1.1)+wheat(182,136,1),
chupa:l("M40 30V136M160 30V136","#8d5a2b",7)+p("M28 34Q100 6 172 34V54Q160 44 148 54T124 54T100 54T76 54T52 54T28 54Z","#fff","#c9a227",3)+kos(100,136,.9,"#8e244d"),
aron:p("M30 76H170L156 130H44Z","#5d4037","#3e2723",3)+p("M30 76L46 58H154L170 76Z","#795548","#3e2723",3)+l("M10 100H36M164 100H190","#3e2723",7),
flutes:l("M30 116L160 30M44 132L174 46","#c9a227",11)+[[66,92],[84,80],[102,68],[82,107],[100,95],[118,83]].map(a=>c(a[0],a[1],3.2,"#3e2415")).join(""),
metwash:p("M16 96Q60 72 180 90V110H16Z","#eceff1","#90a4ae")+e(34,88,15,13,"#eceff1","#90a4ae")+l("M8 114H192","#8d5a2b",7)+bott(150,70,.8)+l("M110 34v14M96 40v14M124 40v14","#42a5f5",5),
metpil:p("M16 104Q60 80 180 98V118H16Z","#eceff1","#90a4ae")+e(34,96,15,13,"#eceff1","#90a4ae")+p("M4 120Q100 112 196 120V140H4Z","#e8c98a","#b08a50")+r(100,40,60,24,"#90caf9",9)+l("M130 68V92M122 76l8 -9l8 9",RD,4),
metjaw:e(100,72,46,54,"#eceff1","#90a4ae",3)+l("M58 52Q50 110 100 128Q150 110 142 52M58 52Q100 6 142 52",RD,7),
meteye:eye(84,92,1.5)+hand(140,44,1,128),
pkia:[-20,-10,0,10,20].map(d=>l(`M${70+d*2} 24L${70-d} 132`,"#7cb342",7)).join("")+l("M40 84Q30 70 22 66M96 84Q110 74 116 82",RD,6)+cow(150,136,.55),
kifin:l("M20 120L60 40M40 126L90 50M66 130L120 56M96 130L146 70M126 132L176 84","#558b2f",6)+[[60,38],[90,48],[120,54],[146,68],[176,82]].map(a=>leaf(a[0],a[1]+6,.9,0,20)).join(""),
zirin:[-24,-12,0,12,24].map(d=>l(`M${100+d*1.4} 16L${100+d*1.4} 134`,"#d9b44a",8)).join("")+l("M58 44H142M58 76H142M58 108H142",RD,7),
cutgr:wheat(40,136,1.2).replace(/#e6b93a/g,"#9ccc65").replace(/#c9a227/g,"#7cb342")+wheat(62,136,1.3).replace(/#e6b93a/g,"#9ccc65").replace(/#c9a227/g,"#7cb342")+p("M170 40Q190 90 150 130Q140 126 140 118Q166 88 156 42Z","#6d3b1a")+g(104,70,.9,l("M-26 40L14 -40M26 40L-14 -40","#78909c",7)+c(-28,48,9,"none",RD,5)+c(28,48,9,"none",RD,5)),
stuffc:camel(-30,-14,.82)+man(172,138,.95,{a:[[-26,-76],[16,-40]]})+l("M142 58L152 66","#7cb342",9),
handfeed:hen(70,134,1.2)+hand(150,72,.9,180)+[[104,86],[98,94],[92,88]].map(a=>e(a[0],a[1],4,3,"#c98a1f")).join(""),
branw:bowl(90,130,1.8,"#a1887f")+e(90,94,57,9,"#d7a860")+jug(150,56,.8,"#90a4ae")+l("M132 40Q104 44 98 88","#42a5f5",7),
knead2:P.I.sh_lash[1],
beesd:[[50,50],[86,30],[70,80]].map(a=>e(a[0],a[1],13,9,"#ffca28")+l(`M${a[0]-4} ${a[1]-8}V${a[1]+8}M${a[0]+4} ${a[1]-8}V${a[1]+8}`,"#3e2415",3)+e(a[0],a[1]-12,9,6,"#e3f2fd","#90a4ae")).join("")+hen(140,110,1.1,"#b0bec5"),
geese:l("M116 96Q142 80 134 44","#4e342e",19)+e(84,102,50,28,"#fff")+p("M34 96L14 78L44 84Z","#fff")+l("M116 96Q142 80 134 44","#fff",14)+c(138,36,14,"#fff")+l("M116 96Q136 84 132 50","#fff",14)+p("M150 32L172 38L150 44Z","#fb8c00")+c(142,33,2.6,"#111")+l("M72 130V140M94 130V140","#fb8c00",5)+bowl(172,136,.7,"#64b5f6"),
cutdl:P.I.sh_gourd[1]+l("M100 34V138",RD,7),
nevd:p("M20 110Q40 84 90 92Q130 84 140 110Q120 126 80 122Q36 128 20 110Z","#a9562f")+l("M70 100L96 116","#fff",4)+g(150,130,.8,l("M-26 -26V0M-16 -26V0M14 -26V0M22 -26V0","#8d6e63",7)+e(-2,-34,32,14,"#a1887f")+p("M-20 -44Q-22 -66 -40 -64L-56 -56L-52 -46L-34 -38Z","#a1887f")+p("M-26 -62q8 6 6 18l-8 -4Z","#6d4c41")+l("M30 -38q12 -10 10 -20","#8d6e63",6)),
nedarim:duo(bubble(74,8,52,34,tx(100,32,"נדר",22,RD))+l("M78 40L124 10","#90a4ae",4)),
maor:r(24,16,152,120,"#f6e7c1",2)+r(62,34,76,62,"#90caf9",0,"#5d4037")+r(62,34,46,62,"#8d5a2b",2,RD)+l("M126 66H150M140 58l-12 8l12 8",RD,4),
measure:p("M20 40H130V100H20Z","#ef9a9a","#b23b3b")+r(10,108,180,18,"#ffe082",2,"#c79a00")+Array.from({length:12},(_,i)=>l(`M${20+i*15} 108v${i%2?8:12}`,"#8a6400",2.5)).join("")
});
P.SET({
"23-1":[W("On Shabbos one borrows with other words","שואל אדם מחברו כדי יין, ובלבד שלא יאמר לו הלויני","אום שבת בארגט מען, אבער מען זאגט נישט ״הלויני״"),V([[["borrow","השאילני",W("Give me to use","","״גיב מיר צו ניצן״"),1],["ledger","הלויני",W("Lend me – he may write it down","שמא יכתוב","״ליי מיר״ – ער קען קומען צו שרייבן"),0]],bar("y","Not trusted? He leaves his talis, and they settle after Shabbos","אינו מאמינו? מניח טליתו אצלו","גלייבט מען אים נישט? לאזט ער דארט זיין טלית")])],
"23-2":[W("Counting guests and casting lots on Shabbos","מונה אדם את אורחיו מפיו אבל לא מן הכתב, ומפיס עם בניו","ציילן געסט און ווארפן א גורל אום שבת"),V([[["countm","מפיו",W("counting by heart","","ציילן אויסנווייניג"),1],["countw","מן הכתב",W("counting from a paper","","ציילן פון א צעטל"),0]],[["lotsh","עם בני ביתו",W("lots with his family","מפיס","א גורל מיט זיינע בני בית"),1],["cards","קוביא",W("a big part against a small one, like gambling","מנה גדולה כנגד קטנה","ווי שפילן קארטן"),0]]])],
"23-3":[W("Waiting at the techum until Shabbos ends","אין מחשיכין על התחום לשכור לו פועלים ולהביא פירות, אבל מחשיך לשמור","ווארטן ביים תחום ביז נאך שבת"),V([[["twork","לשכור פועלים",W("to hire workers","","צו דינגען ארבעטער"),0],["tfruit","להביא פירות",W("to bring fruit","","צו ברענגען פירות"),0],["tguard","לשמור",W("to guard his field","","צו היטן זיין פעלד"),1]],bar("g","Abba Shaul ✓: what I may say, I may wait for","אבא שאול ✓: כל שאני זכאי באמירתו רשאי להחשיך עליו","אבא שאול ✓: וואס איך מעג זאגן, מעג איך ווארטן דערויף")])],
"23-4":[W("For a mitzvah one may wait at the techum","מחשיכין על התחום לפקח על עסקי כלה ועל עסקי המת","פאר א מצוה מעג מען ווארטן ביים תחום"),V([[["chupa","עסקי כלה",W("needs of a kallah","","וואס א כלה דארף"),1],["aron","עסקי המת",W("needs of a meis","ארון ותכריכים","וואס א מת דארף"),1]],[["flutes","חלילין",W("a non-Jew's flutes for a hesped: only from close by","הביא נכרי: רק ממקום קרוב","פלוטן וואס א גוי האט געברענגט: נאר פון נאענט")]]])],
"23-5":[W("Caring for a meis on Shabbos","עושין כל צרכי המת, סכין ומדיחין אותו, ובלבד שלא יזיז בו אבר","זארגן פאר א מת אום שבת, אבער נישט רירן קיין אבר"),V([[["metwash","סכין ומדיחין",W("smear and wash","","שמירן און וואשן"),1],["metpil","שומטין את הכר",W("pull out the pillow","","ארויסציען דעם קישן"),1]],[["metjaw","קושרין את הלחי",W("tie the jaw, so it opens no more","שלא יוסיף","צובינדן דאס מויל, עס זאל זיך נישט עפענען מער"),1],["meteye","אין מעצמין",W("not close the eyes","","נישט צומאכן די אויגן"),0]]])],
"24-2":[W("Preparing food for animals on Shabbos","מתירין פקיעי עמיר לפני בהמה, ומפספסים את הכיפין","צוגרייטן עסן פאר בהמות אום שבת"),V([[["pkia","פקיעי עמיר",W("untying bundles of straw","","אויפבינדן בינטלעך שטרוי"),1],["kifin","כיפין",W("spreading cedar branches","ענפי ארז","אויסשפרייטן צעדער צווייגן"),1]],[["zirin","זירין",W("bundles with three knots: only untie","רק מתירין","בינטלעך מיט דריי קניפ: נאר אויפבינדן")],["cutgr","שחת · חרובין",W("cutting green grain or carob","מרסקין","צעשניידן גרינע תבואה אדער באקסער"),0]]])],
"24-3":[W("Feeding animals on Shabbos","אין אובסין את הגמל, אבל מלעיטין; נותנין מים למורסן אבל לא גובלין","געבן עסן פאר בהמות און עופות אום שבת"),V([[["stuffc","אובסין",W("stuffing a camel","","שטאפן א קעמל"),0],["handfeed","מלעיטין",W("putting food in the mouth","","אריינלייגן עסן אין מויל"),1]],[["knead2","גובלין",W("kneading bran","מורסן","קנעטן קלייען"),0],["branw","נותנין מים",W("water on bran","למורסן","גיסן וואסער אויף קלייען"),1]],[["beesd","דבורים · יוני שובך",W("find their own water","מוצאים לבד","וואסער: זיי זוכן זיך אליין"),0],["geese","אווזין · תרנגולין",W("water: he must give them","מזונותן עליך","וואסער: ער מוז זיי געבן"),1]]])],
"24-4":[W("One may cut up food for animals on Shabbos","מחתכין את הדלועין לפני הבהמה, ואת הנבלה לפני הכלבים","אום שבת מעג מען צעשניידן עסן פאר בהמות"),V([[["cutdl","דלועין",W("pumpkins for an animal","לפני הבהמה","קירבעס (פאמפקין) פאר א בהמה"),1],["nevd","נבלה",W("a neveila for dogs","לפני הכלבים","א נבלה פאר הינט"),1]],bar("y","Rabbi Yehuda: not if it died on Shabbos","רבי יהודה: לא אם נתנבלה בשבת","רבי יהודה: נישט אויב זי איז געשטארבן אום שבת")])],
"24-5":[W("These too are allowed on Shabbos","מפירין נדרים בשבת, פוקקין את המאור, ומודדין את המטלית","אויך די זאכן מעג מען אום שבת"),V([[["nedarim","מפירין נדרים",W("cancelling vows","","מפר זיין נדרים"),1],["maor","פוקקין את המאור",W("closing a window","","פארשטאפן א פענסטער"),1],["measure","מודדין",W("measuring for a mitzvah","לדבר מצוה","מעסטן פאר א מצוה"),1]]])]
},MAS);
TT("24-1",0,W("Shabbos came while he was on the road with money","מי שהחשיך בדרך נותן כיסו לנכרי, ואם אין נכרי מניחו על החמור","שבת איז אנגעקומען אויפן וועג, און ער האט ביי זיך געלט"));
})();
