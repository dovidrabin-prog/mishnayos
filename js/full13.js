// Yevamos Perek 13 – mi'un and minors – step charts (Bartenura-based)
(function(){
const R=(en,he,yi)=>[en,he,yi];
const X=(i,n,w)=>({e:"X",i,n,w});
const K=(en,he,yi)=>({e:"K",w:R(en,he,yi)});
const D=(en,he,yi)=>({e:"D",w:R(en,he,yi)});
const G=(en,he,yi)=>({e:"G",w:R(en,he,yi)});
const B=(en,he,yi)=>({e:"B",w:R(en,he,yi)});
const C=(en,he,yi)=>({e:"C",w:R(en,he,yi)});
const MI=(en,he,yi)=>X("🙅",R("mi'un","מיאון","מיאון"),R(en||"","" +(he||""),yi||""));
const BOTH=(en,he,yi)=>R(en,he,yi);
const SQ={
"13:1":{t:R("Mi'un – Beis Shammai vs. Beis Hillel","בית שמאי אומרים אין ממאנין אלא ארוסות","מיאון – בית שמאי און בית הלל"),note:R("An orphan girl married off by her mother and brothers (a rabbinic marriage) may refuse – “I don't want him” – and leave without a get","יתומה קטנה שהשיאוה אמה ואחיה (נישואין מדרבנן) – ממאנת ויוצאת בלא גט","א יתומה קטנה וואס די מאמע און ברידער האבן חתונה געמאכט – קען זאגן ״איך וויל אים נישט״ און אוועקגיין אן א גט"),rows:[
 {a:[X("💍",R("only betrothed","ארוסה","נאר פארקנסט")),MI()],r:R("Beis Shammai: only then · Beis Hillel: even married","בית שמאי: רק ארוסות · בית הלל: ארוסות ונשואות","בית שמאי: נאר דאן · בית הלל: אפילו חתונה געהאט"),k:"need"},
 {a:[X("👤",R("against the yavam","ביבם","קעגן דעם יבם")),MI()],r:R("Beis Shammai: only the husband · Beis Hillel: the yavam too","בית שמאי: בבעל ולא ביבם · בית הלל: בבעל וביבם","בית שמאי: נאר דער מאן · בית הלל: אויך דער יבם"),k:"need"},
 {a:[X("🚶",R("not in his presence","שלא בפניו","נישט פאר אים")),MI()],r:R("Beis Shammai: only in his presence · Beis Hillel: even not","בית שמאי: בפניו · בית הלל: בפניו ושלא בפניו","בית שמאי: נאר פאר אים · בית הלל: אפילו נישט"),k:"need"},
 {a:[X("🏠",R("outside beis din","שלא בבית דין","נישט אין בית דין")),MI()],r:R("Beis Shammai: only in beis din · Beis Hillel: even outside","בית שמאי: בבית דין · בית הלל: בבית דין ושלא בבית דין","בית שמאי: נאר אין בית דין · בית הלל: אויך אינדרויסן"),k:"need"},
 {a:[MI("4–5 times","ארבעה וחמשה פעמים","4–5 מאל")],r:R("Beis Hillel: as long as she's a minor · Beis Shammai: “Jewish daughters aren't ownerless” – she waits until grown, or marries right away","בית הלל: כל זמן שהיא קטנה · בית שמאי: ״אין בנות ישראל הפקר״ – ממאנת וממתנת עד שתגדיל, או ממאנת ונשאת","בית הלל: אפילו עטליכע מאל, כל זמן זי איז א קטנה · בית שמאי: ״אין בנות ישראל הפקר״"),k:"need"}]},
"13:2":{t:R("Which minor needs mi'un?","איזו היא קטנה שצריכה למאן","וועלכע קטנה דארף מיאון?"),rows:[
 {a:[K("married off with her consent","השיאוה לדעתה","חתונה געמאכט מיט איר וויסן")],r:R("Needs mi'un to leave","צריכה למאן","דארף מיאון"),k:"need"},
 {a:[K("without her consent","שלא לדעתה","אן איר וויסן")],r:R("✓ Needs no mi'un – it's nothing","✓ אינה צריכה למאן","✓ דארף נישט קיין מיאון"),k:"ok"},
 {a:[X("🧒",R("can't guard her kiddushin","אינה יכולה לשמור קידושיה","קען נישט היטן אירע קידושין"))],r:R("Rabbi Chanina ben Antigonos: needs no mi'un","רבי חנינא בן אנטיגנוס: אינה צריכה למאן","רבי חנינא בן אנטיגנוס: דארף נישט קיין מיאון"),k:"ok"},
 {a:[X("📌",R("Rabbi Eliezer","רבי אליעזר","רבי אליעזר"))],r:R("A minor's marriage is nothing – so a Yisrael's daughter married to a kohen doesn't eat teruma","אין מעשה קטנה כלום – בת ישראל לכהן לא תאכל בתרומה","א קטנה׳ס חתונה איז גארנישט – א ישראל׳ס טאכטער ביי א כהן עסט נישט תרומה"),k:"none"}]},
"13:3":{t:R("Whose doing ended the marriage?","כל עכבה שהיא מן האיש","פון וועמען איז געקומען דער סוף?"),rows:[
 {a:[G("from him","עכבה מן האיש","פון אים")],r:R("As if she was his wife – her relatives stay forbidden","כאילו היא אשתו – אסור בקרובותיה","ווי זי וואלט געווען זיין ווייב – אירע קרובות בלייבן אסור"),k:"none"},
 {a:[MI("from her","עכבה שאינה מן האיש","פון איר")],r:R("✓ As if she was never his wife","✓ כאילו אינה אשתו","✓ ווי זי וואלט קיינמאל נישט געווען זיין ווייב"),k:"ok"}]},
"13:4":{t:R("Mi'un vs. a get","הממאנת באיש – הוא מותר בקרובותיה","מיאון קעגן א גט"),rows:[
 {a:[MI()],r:R("✓ Relatives permitted both ways · not disqualified from a kohen","✓ הוא מותר בקרובותיה והיא מותרת בקרוביו · ולא פסלה מן הכהונה","✓ קרובים מותר · נישט פסול פאר א כהן"),k:"ok"},
 {a:[G("a get","נתן לה גט","א גט")],r:R("✗ Relatives forbidden · disqualified from a kohen (a divorcee)","✗ אסור בקרובותיה · ופסלה מן הכהונה","✗ קרובים אסור · פסול פאר א כהן"),k:"none"},
 {a:[G("1st divorces","גירשה","ער גט זי"),K("takes her back","והחזירה","נעמט זי צוריק"),MI(),K("marries another","נישאת לאחר","חתונה מיט אן אנדערן")],r:R("✓ May return to the 1st – the mi'un cancels the get","✓ מותרת לחזור לו – מיאון עוקר את הגט","✓ מעג צוריקקומען – מיאון מעקט אפ דעם גט"),k:"ok"},
 {a:[MI(),K("takes her back","והחזירה","נעמט זי צוריק"),G("divorces","גירשה","גט"),K("marries another","נישאת לאחר","חתונה מיט אן אנדערן")],r:R("✗ May not return","✗ אסורה לחזור לו","✗ טאר נישט צוריקקומען"),k:"none"}],note:R("The rule: get after mi'un – no return · mi'un after a get – may return","זה הכלל: גט אחר מיאון – אסורה לחזור; מיאון אחר גט – מותרת לחזור","דער כלל: גט נאך מיאון – נישט צוריק · מיאון נאך גט – יא צוריק")},
"13:5":{t:R("Five husbands – to whom may she return?","מיאנה בראשון ונשאת לשני","פינף מענער – צו וועמען מעג זי צוריק?"),rows:[
 {a:[MI("1st","ראשון","1")],r:R("✓ May return","✓ מותרת לחזור","✓ מעג צוריק"),k:"ok"},
 {a:[G("2nd","שני","2")],r:R("✗ May not return","✗ אסורה לחזור","✗ טאר נישט צוריק"),k:"none"},
 {a:[MI("3rd","שלישי","3")],r:R("✓ May return","✓ מותרת","✓ מעג צוריק"),k:"ok"},
 {a:[G("4th","רביעי","4")],r:R("✗ May not return","✗ אסורה","✗ טאר נישט צוריק"),k:"none"},
 {a:[MI("5th","חמישי","5")],r:R("✓ May return","✓ מותרת","✓ מעג צוריק"),k:"ok"}],note:R("Whoever she left with a get – no; with mi'un – yes","כל שיצאה ממנו בגט – אסורה לחזור; במיאון – מותרת","פון וועמען זי איז אוועק מיט א גט – ניין; מיט מיאון – יא")},
"13:6":{t:R("Divorced and remarried – then died","המגרש את אשתו והחזירה","גט, צוריקגענומען – און געשטארבן"),rows:[
 {a:[G("divorced","גירשה","גט"),K("took her back","והחזירה","צוריקגענומען"),D("him","ומת","ער")],r:R("✓ Yibum permitted · Rabbi Eliezer forbids","✓ מותרת להתייבם · רבי אליעזר אוסר","✓ יבום מותר · רבי אליעזר: אסור"),k:"ok"},
 {a:[X("👧",R("orphan minor","יתומה קטנה","יתומה קטנה")),G("divorced","גירשה","גט"),K("took her back","והחזירה","צוריקגענומען"),D("him","ומת","ער")],r:R("✓ Permitted · Rabbi Eliezer forbids","✓ מותרת · רבי אליעזר אוסר","✓ מותר · רבי אליעזר: אסור"),k:"ok"},
 {a:[X("👨",R("father married her off","השיאה אביה","דער טאטע האט חתונה געמאכט")),G("divorced","ונתגרשה","גט")],r:R("Like an orphan in her father's life – he can't marry her off again","כיתומה בחיי האב – אין אביה יכול להשיאה","ווי א יתומה ביים טאטנ׳ס לעבן – ער קען נישט מער"),k:"need"},
 {a:[G("divorced","גירשה","גט"),K("took her back – still a minor","והחזירה בקטנותה","צוריקגענומען ווי א קטנה"),D("him","ומת","ער")],r:R("✗ All agree – forbidden for yibum (his brother's divorcee)","✗ דברי הכל אסורה להתייבם – גרושת אחיו","✗ אלע מודה – אסור צו יבום (ברודערס גרושה)"),k:"none"}]},
"13:7":{t:R("Two brothers married two orphan sisters","שני אחים נשואים לשתי אחיות יתומות","צוויי ברידער מיט צוויי יתומות שוועסטער"),rows:[
 {lab:R("1","1","1"),a:[X("👧",R("two minors","שתיהן קטנות","ביידע קטנות")),D("one husband","מת אחד","איין מאן")],r:R("✓ She goes free – his wife's sister","✓ יצאת משום אחות אשה","✓ זי גייט פטור – ווייבס שוועסטער"),k:"ok"},
 {lab:R("1","1","1"),a:[X("🔇",R("two deaf-mute sisters","שתי חרשות","צוויי חרשות")),D("one husband","מת אחד","איין מאן")],r:R("✓ The same – goes free","✓ וכן שתי חרשות","✓ דאס זעלבע – פטור"),k:"ok"},
 {lab:R("2","2","2"),a:[X("👩",R("adult + minor","גדולה וקטנה","א גדולה און א קטנה")),D("the minor's husband","מת בעל קטנה","דער קטנה׳ס מאן")],r:R("✓ The minor goes free – his wife's sister","✓ יצאת קטנה משום אחות אשה","✓ די קטנה גייט פטור"),k:"ok"},
 {lab:R("2","2","2"),a:[X("👩",R("adult + minor","גדולה וקטנה","א גדולה און א קטנה")),D("the adult's husband","מת בעל גדולה","דער גדולה׳ס מאן")],r:R("Rabbi Eliezer: teach the minor mi'un, he does yibum · Rabban Gamliel: if she refused – fine; if not – wait, the adult goes free · Rabbi Yehoshua: woe to him! – a get to his wife, chalitza to the adult","רבי אליעזר: מלמדין את הקטנה שתמאן · רבן גמליאל: אם מיאנה – מיאנה, ואם לאו – תמתין, ותצא הגדולה · רבי יהושע: אוי לו על אשתו ואוי לו על אשת אחיו – מוציא בגט וחולץ","רבי אליעזר: מ׳לערנט די קטנה מיאון · רבן גמליאל: ווארטן · רבי יהושע: וויי איז אים – א גט און חליצה"),k:"need"}]},
"13:8":{t:R("Two minor wives – does one free the other?","מי שהיה נשוי לשתי יתומות קטנות","צוויי קטנות – באפרייט איינע די אנדערע?"),rows:[
 {a:[X("👧",R("two minors","שתי קטנות","צוויי קטנות")),B("one","אחת","איינע")],r:R("✓ Frees the other (or chalitza when grown)","✓ פוטרת צרתה (וכן חליצה כשתגדיל)","✓ פטר׳ט די אנדערע"),k:"ok"},
 {a:[X("🔇",R("two deaf-mute","שתי חרשות","צוויי חרשות")),B("one","אחת","איינע")],r:R("✓ Frees the other (by yibum, not chalitza)","✓ ביאת אחת פוטרת צרתה (ביאה ולא חליצה)","✓ פטר׳ט די אנדערע (יבום, נישט חליצה)"),k:"ok"},
 {a:[X("👧",R("a minor + a deaf-mute one","קטנה וחרשת","א קטנה און א חרשת")),B("either","אחת מהן","איינע")],r:R("✗ Doesn't free the other – unknown which is more his wife","✗ אין ביאת אחת פוטרת צרתה","✗ פטר׳ט נישט – מ׳ווייסט נישט ווער איז מער זיין ווייב"),k:"none"},
 {a:[X("👩",R("competent + deaf-mute","פקחת וחרשת","א פקחת און א חרשת")),B("the competent one","הפקחת","די פקחת")],r:R("✓ Frees the deaf-mute one – not the reverse","✓ פוטרת החרשת – ואין החרשת פוטרת הפקחת","✓ פטר׳ט די חרשת – נישט פארקערט"),k:"ok"},
 {a:[X("👩",R("adult + minor","גדולה וקטנה","גדולה און קטנה")),B("the adult","הגדולה","די גדולה")],r:R("✓ Frees the minor – not the reverse","✓ פוטרת הקטנה – ואין הקטנה פוטרת הגדולה","✓ פטר׳ט די קטנה – נישט פארקערט"),k:"ok"}]},
"13:9":{t:R("Two young wives – yibum one after the other","כנס את הראשונה וחזר וכנס את השניה","צוויי קטנות – יבום איינע נאך דער אנדערער"),rows:[
 {a:[X("👧",R("two minors","שתי קטנות","צוויי קטנות")),B("1st","הראשונה","1"),B("then 2nd","ואחר כך השניה","דערנאך 2")],r:R("✓ The 1st isn't disqualified – they're equal","✓ לא פסל את הראשונה – שוות","✓ די ערשטע איז נישט פסול – גלייך"),k:"ok"},
 {a:[X("🔇",R("two deaf-mute","שתי חרשות","צוויי חרשות")),B("1st","הראשונה","1"),B("then 2nd","השניה","2")],r:R("✓ The same","✓ וכן שתי חרשות","✓ דאס זעלבע"),k:"ok"},
 {a:[B("the minor","הקטנה","די קטנה"),B("then the deaf-mute one","ואחר כך החרשת","דערנאך די חרשת")],r:R("✓ The minor isn't disqualified","✓ לא פסל את הקטנה","✓ די קטנה איז נישט פסול"),k:"ok"},
 {a:[B("the deaf-mute one","החרשת","די חרשת"),B("then the minor","ואחר כך הקטנה","דערנאך די קטנה")],r:R("✗ The deaf-mute one is disqualified – the minor may be more his","✗ פסל את החרשת","✗ די חרשת איז פסול"),k:"none"}]},
"13:10":{t:R("Competent and deaf-mute – the order decides","פקחת וחרשת – כנס את הפקחת","א פקחת און א חרשת – דער סדר"),rows:[
 {a:[B("the competent one","הפקחת","די פקחת"),B("then the deaf-mute one","ואחר כך החרשת","דערנאך די חרשת")],r:R("✓ The competent one isn't disqualified","✓ לא פסל את הפקחת","✓ די פקחת איז נישט פסול"),k:"ok"},
 {a:[B("the deaf-mute one","החרשת","די חרשת"),B("then the competent one","ואחר כך הפקחת","דערנאך די פקחת")],r:R("✗ The deaf-mute one is disqualified","✗ פסל את החרשת","✗ די חרשת איז פסול"),k:"none"}]},
"13:11":{t:R("Adult and minor – the order decides","גדולה וקטנה – כנס את הגדולה","א גדולה און א קטנה – דער סדר"),rows:[
 {a:[B("the adult","הגדולה","די גדולה"),B("then the minor","ואחר כך הקטנה","דערנאך די קטנה")],r:R("✓ The adult isn't disqualified","✓ לא פסל את הגדולה","✓ די גדולה איז נישט פסול"),k:"ok"},
 {a:[B("the minor","הקטנה","די קטנה"),B("then the adult","ואחר כך הגדולה","דערנאך די גדולה")],r:R("✗ The minor is disqualified · Rabbi Elazar: teach the minor mi'un","✗ פסל את הקטנה · רבי אלעזר: מלמדין את הקטנה שתמאן","✗ די קטנה איז פסול · רבי אלעזר: מ׳לערנט די קטנה מיאון"),k:"none"}]},
"13:12":{t:R("A minor yavam – and “he wasn't with me”","יבם קטן שבא על יבמה קטנה","א קליינער יבם – און ״ער איז נישט געווען מיט מיר״"),rows:[
 {a:[X("👦",R("minor yavam","יבם קטן","א קליינער יבם")),X("👧",R("minor yevama","יבמה קטנה","א קליינע יבמה"))],r:R("They grow up together (his get isn't valid)","יגדלו זה עם זה","זיי וואקסן צוזאמען (זיין גט איז נישט קיין גט)"),k:"need"},
 {a:[X("👦",R("minor yavam","יבם קטן","א קליינער יבם")),X("👩",R("adult yevama","יבמה גדולה","א גרויסע יבמה"))],r:R("She raises him – waits until he's grown","תגדלנו","זי ווארט ביז ער וואקסט"),k:"need"},
 {a:[X("🗣️",R("within 30 days","בתוך שלשים יום","אין 30 טעג"),R("“he wasn't with me”","״לא נבעלתי״","״ער איז נישט געווען מיט מיר״"))],r:R("She's believed – he's forced to do chalitza","נאמנת – כופין אותו שיחלוץ","זי איז נאמן – מ׳צווינגט אים חליצה"),k:"need"},
 {a:[X("🗣️",R("after 30 days","לאחר שלשים יום","נאך 30 טעג"))],r:R("He's believed – only asked to do chalitza · if he admits: forced, even after 12 months","הוא נאמן – מבקשין ממנו · ואם הודה – כופין אף לאחר י״ב חודש","ער איז נאמן – מ׳בעט נאר · אויב ער איז מודה – מ׳צווינגט"),k:"need"}]},
"13:13":{t:R("She vowed off benefit from the yavam","הנודרת הנאה מיבמה","זי האט א נדר געטון נישט הנאה צו האבן פונעם יבם"),rows:[
 {a:[X("🗣️",R("vow during her husband's life","בחיי בעלה","א נדר ביים מאנ׳ס לעבן"))],r:R("He's forced to do chalitza – she didn't plan on falling to him","כופין אותו שיחלוץ – לא נתכוונה ליפול לפניו","מ׳צווינגט אים חליצה – זי האט נישט געמיינט צו פאלן צו אים"),k:"need"},
 {a:[X("🗣️",R("vow after his death","לאחר מיתת בעלה","א נדר נאכן טויט"))],r:R("He's only asked to do chalitza","מבקשין ממנו שיחלוץ","מ׳בעט אים נאר"),k:"need"},
 {a:[X("🎯",R("she intended it","נתכוונה לכך","זי האט עס געמיינט"))],r:R("Even during his life – only asked","אפילו בחיי בעלה – מבקשין ממנו","אפילו ביים לעבן – מ׳בעט נאר"),k:"need"}]}
};
const tt={
"13:1":R("Mi'un – a young girl may refuse","מיאון","מיאון – א קטנה קען זאגן ניין"),
"13:2":R("When there's no need to refuse","איזו היא קטנה שצריכה למאן","ווען דארף מען נישט קיין מיאון"),
"13:3":R("Whose doing ended it?","כל עכבה שהיא מן האיש","פון וועמען איז געקומען דער סוף?"),
"13:4":R("Mi'un vs. a get","מיאון וגט","מיאון קעגן א גט"),
"13:5":R("Can she go back to him?","האם מותרת לחזור","מעג זי צוריקגיין?"),
"13:6":R("Divorced and remarried","המגרש והחזיר","גט און צוריקגענומען"),
"13:7":R("Two brothers, two young sisters","שני אחים ושתי אחיות","צוויי ברידער, צוויי שוועסטער"),
"13:8":R("Does one free the other?","פוטרת צרתה?","פטר׳ט איינע די אנדערע?"),
"13:9":R("Two young wives","שתי קטנות","צוויי קטנות"),
"13:10":R("Competent and deaf-mute","פקחת וחרשת","פקחת און חרשת"),
"13:11":R("Adult and minor","גדולה וקטנה","גדולה און קטנה"),
"13:12":R("A minor yavam","יבם קטן","א קליינער יבם"),
"13:13":R("She vowed off the yavam","הנודרת הנאה מיבמה","א נדר פונעם יבם")};
const L=["en","he","yi"];
window.F=(window.F||[]).concat(Object.keys(SQ).map(k=>{const [c,m]=k.split(":").map(Number),o={c,m};L.forEach((l,i)=>{o[l]={t:tt[k][i],s:[{seq:SQ[k]}]}});return o}));
})();
