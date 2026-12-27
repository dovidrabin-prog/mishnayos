// Yevamos Perek 15 – “my husband died” – step charts (Bartenura-based)
(function(){
const R=(en,he,yi)=>[en,he,yi];
const X=(i,n,w)=>({e:"X",i,n,w});
const K=(en,he,yi)=>({e:"K",w:R(en,he,yi)});
const SAY=(en,he,yi)=>X("🗣️",R("she says","אומרת","זי זאגט"),R(en,he,yi));
const W1=(en,he,yi)=>X("👤",R("one witness","עד אחד","איין עד"),R(en,he,yi));
const W2=(en,he,yi)=>X("👥",R("two witnesses","שני עדים","צוויי עדים"),R(en,he,yi));
const SQ={
"15:1":{t:R("She came back alone: “my husband died”","האשה שהלכה היא ובעלה למדינת הים","זי איז צוריקגעקומען אליין: ״מיין מאן איז געשטארבן״"),rows:[
 {a:[X("🕊️",R("peace at home, peace in the world","שלום ביניהם ושלום בעולם","שלום אין שטוב, שלום אין דער וועלט")),SAY("“my husband died”","״מת בעלי״","״מיין מאן איז געשטארבן״")],r:R("✓ Believed – she may remarry (or do yibum); she checks carefully first","✓ נאמנת – תינשא, תתייבם; דייקא ומינסבא","✓ נאמן – מעג חתונה האבן (אדער יבום)"),k:"ok"},
 {a:[X("⚔️",R("war in the world","מלחמה בעולם","מלחמה אין דער וועלט")),SAY("“my husband died”","״מת בעלי״","״מיין מאן איז געשטארבן״")],r:R("✗ Not believed – she may assume he died","✗ אינה נאמנת – אומרת בדדמי","✗ נישט נאמן – זי רעכנט נאר"),k:"none"},
 {a:[X("😠",R("quarrel between them","קטטה ביניהם","קריג צווישן זיי")),SAY("“my husband died”","״מת בעלי״","״מיין מאן איז געשטארבן״")],r:R("✗ Not believed – out of hatred she may lie, to be forbidden to him","✗ אינה נאמנת – משנאה תשקר, לאסור עצמה עליו","✗ נישט נאמן – פון שנאה קען זי זאגן ליגן, צו ווערן אסור צו אים"),k:"none"},
 {a:[X("😢",R("weeping, torn clothes","בוכה ובגדיה קרועים","וויינענדיג, צעריסענע בגדים"))],r:R("Rabbi Yehuda: believed only like this · Sages: either way she remarries","רבי יהודה: רק כך נאמנת · חכמים: אחת זו ואחת זו תינשא","רבי יהודה: נאר אזוי · חכמים: סיי ווי"),k:"need"}]},
"15:2":{t:R("Only from the harvest? – Beis Shammai vs. Beis Hillel","לא שמענו אלא בבאה מן הקציר","נאר פון שניט? – בית שמאי און בית הלל"),rows:[
 {a:[X("🌾",R("from the wheat harvest, same country","מן הקציר ובאותה מדינה","פון שניט, די זעלבע מדינה"))],r:R("Beis Hillel: only as in the actual case (a snake bit him)","בית הלל: לא שמענו אלא כמעשה שהיה","בית הלל: נאר ווי די מעשה"),k:"need"},
 {a:[X("🫒",R("olives / grapes / another country","זיתים, בציר, ממדינה למדינה","איילבירטן / וויינטרויבן / אן אנדער מדינה"))],r:R("✓ Beis Shammai: believed – “harvest” was just what happened · Beis Hillel came round","✓ בית שמאי: נאמנת – דברו בהוה · וחזרו בית הלל","✓ בית שמאי: נאמן · בית הלל האבן זיך מודה געווען"),k:"ok"}]},
"15:3":{t:R("Does she collect her kesuba?","תנשא ותטול כתובתה","באקומט זי די כתובה?"),rows:[
 {a:[SAY("“my husband died”","״מת בעלי״","״מיין מאן איז געשטארבן״"),K("remarries","תינשא","חתונה")],r:R("Beis Hillel: remarries, no kesuba · Beis Shammai: collects too (the kesuba says “when you marry another”) – Beis Hillel came round","בית הלל: לא תטול כתובתה · בית שמאי: תטול – ״לכשתנשאי לאחר תטלי מה שכתוב ליכי״ – וחזרו בית הלל","בית הלל: נישט · בית שמאי: יא – און בית הלל האבן זיך מודה געווען"),k:"ok"}]},
"15:4":{t:R("Who may testify that he died?","הכל נאמנים להעידה","ווער מעג עדות זאגן?"),rows:[
 {a:[W1("anyone – even a woman or slave","הכל","יעדער")],r:R("✓ Believed","✓ נאמנים","✓ נאמן"),k:"ok"},
 {a:[X("🚫",R("five who hate her","חמש השונאות","פינף וואס האבן זי פיינט"),R("mother-in-law, her daughter, co-wife, yevama, husband's daughter","חמותה, בת חמותה, צרתה, יבמתה ובת בעלה","שוויגער, איר טאכטער, צרה, יבמה, מאנ׳ס טאכטער"))],r:R("✗ Not believed – but may bring her get (the writing proves it)","✗ אינן נאמנות – אבל מביאות גיטה (הכתב מוכיח)","✗ נישט נאמן – אבער מעגן ברענגען א גט"),k:"none"},
 {a:[W1("“he died”","״מת״","״געשטארבן״"),K("she remarried","נישאת","חתונה"),W1("“he didn't”","״לא מת״","״נישט״")],r:R("✓ She need not leave","✓ לא תצא","✓ זי דארף נישט אוועקגיין"),k:"ok"},
 {a:[W1("“he died”","״מת״","״געשטארבן״"),W2("“he didn't”","״לא מת״","״נישט״")],r:R("✗ She leaves – even if she remarried","✗ אף על פי שנישאת – תצא","✗ זי גייט אוועק"),k:"none"},
 {a:[W2("“he died”","״מת״","״געשטארבן״"),W1("“he didn't”","״לא מת״","״נישט״")],r:R("✓ She may remarry","✓ אף על פי שלא נישאת – תינשא","✓ זי מעג חתונה האבן"),k:"ok"}]},
"15:5":{t:R("Two co-wives disagree","אחת אומרת מת ואחת אומרת לא מת","צוויי צרות זענען נישט מסכים"),rows:[
 {a:[SAY("“he died”","״מת״","״געשטארבן״")],r:R("✓ She remarries and collects","✓ תינשא ותטול כתובתה","✓ חתונה, באקומט כתובה"),k:"ok"},
 {a:[SAY("“he didn't die”","״לא מת״","״נישט געשטארבן״")],r:R("✗ She doesn't (her own word)","✗ לא תינשא ולא תטול","✗ נישט (איר אייגן ווארט)"),k:"none"},
 {a:[SAY("“he died”","״מת״","״געשטארבן״"),SAY("“he was killed”","״נהרג״","״געהרגעט״")],r:R("Rabbi Meir: they contradict – neither remarries · Rabbi Yehuda, Rabbi Shimon: both agree he's not alive – both may","רבי מאיר: מכחישות – לא ינשאו · רבי יהודה ורבי שמעון: מודות שאינו קיים – ינשאו","רבי מאיר: ניין · רבי יהודה, רבי שמעון: יא"),k:"need"},
 {a:[W1("“he died”","״מת״","״געשטארבן״"),W1("“he didn't”","״לא מת״","״נישט״")],r:R("✗ She may not remarry – they cancel out","✗ לא תינשא – עד כנגד עד","✗ נישט – זיי מעקן זיך אפ"),k:"none"}]},
"15:6":{t:R("Believed about herself – not about her co-wife","ותטול כתובתה – וצרתה אסורה","נאמן אויף זיך – נישט אויף איר צרה"),rows:[
 {a:[SAY("“my husband died”","״מת בעלי״","״מיין מאן איז געשטארבן״")],r:R("✓ She remarries and collects – ✗ her co-wife may not","✓ תינשא ותטול – ✗ וצרתה אסורה","✓ זי – יא · ✗ איר צרה – ניין"),k:"need"},
 {a:[X("👤",R("a Yisrael's daughter married to a kohen","בת ישראל לכהן","א ישראל׳ס טאכטער ביי א כהן"))],r:R("Rabbi Tarfon: eats teruma · Rabbi Akiva: forbidden both to remarry and to eat teruma","רבי טרפון: תאכל בתרומה · רבי עקיבא: אסורה לינשא ואסורה בתרומה","רבי טרפון: עסט תרומה · רבי עקיבא: ביידע אסור"),k:"need"}]},
"15:7":{t:R("Doubts: whom did he betroth, whom did he rob?","קידש אחת מחמש נשים","ספיקות: וועמען מקדש געווען, פון וועמען גע׳גזל׳ט?"),rows:[
 {a:[SAY("“husband, then father-in-law died”","״מת בעלי ואחר כך חמי״","״דער מאן, דערנאך דער שווער״")],r:R("✓ She remarries and collects – ✗ her mother-in-law may not","✓ תינשא ותטול – ✗ וחמותה אסורה","✓ זי – יא · ✗ שוויגער – ניין"),k:"need"},
 {a:[X("💍",R("betrothed one of five","קידש אחת מחמש","מקדש געווען איינע פון פינף"),R("doesn't know which","ואינו יודע איזו","ווייסט נישט וועלכע"))],r:R("Rabbi Tarfon: a get to each, one kesuba left among them · Rabbi Akiva: a get and a kesuba to each","רבי טרפון: גט לכל אחת ומניח כתובה ביניהן · רבי עקיבא: גט וכתובה לכל אחת","רבי טרפון: א גט יעדער, איין כתובה צווישן זיי · רבי עקיבא: גט און כתובה יעדער"),k:"need"},
 {a:[X("🪙",R("robbed one of five","גזל אחד מחמשה","גע׳גזל׳ט פון איינעם פון פינף"),R("doesn't know whom","ואינו יודע מאיזה","ווייסט נישט פון וועמען"))],r:R("Rabbi Tarfon: leaves the amount among them · Rabbi Akiva: pays each one in full","רבי טרפון: מניח גזילה ביניהם · רבי עקיבא: משלם לכל אחד ואחד","רבי טרפון: לייגט אוועק צווישן זיי · רבי עקיבא: באצאלט יעדן"),k:"need"}]},
"15:8":{t:R("Husband and son went with her abroad","הלכה היא ובעלה ובנה","זי, איר מאן און זון זענען אוועק"),rows:[
 {a:[SAY("“husband, then son died”","״מת בעלי ואחר כך בני״","״דער מאן, דערנאך דער זון״")],r:R("✓ Believed – exempt from yibum (she had a son when he died)","✓ נאמנת – פטורה מיבום","✓ נאמן – פטור פון יבום"),k:"ok"},
 {a:[SAY("“son, then husband died”","״מת בני ואחר כך בעלי״","״דער זון, דערנאך דער מאן״")],r:R("Not believed – but taken into account: chalitza, not yibum","אינה נאמנת, וחוששין לדבריה – חולצת ולא מתייבמת","נישט נאמן, אבער מ׳רעכנט: חליצה, נישט יבום"),k:"need"}]},
"15:9":{t:R("“A son was born to me abroad”","ניתן לי בן במדינת הים","״מיר איז געבוירן געווארן א זון איבערן ים״"),rows:[
 {a:[SAY("“son, then husband died”","״מת בני ואחר כך בעלי״","״דער זון, דערנאך דער מאן״")],r:R("Believed – it obligates her in yibum","נאמנת – שמחייבת עצמה ביבום","נאמן – זי מאכט זיך מחויב אין יבום"),k:"need"},
 {a:[SAY("“husband, then son died”","״מת בעלי ואחר כך בני״","״דער מאן, דערנאך דער זון״")],r:R("Not believed – taken into account: chalitza, not yibum","אינה נאמנת, וחוששין לדבריה – חולצת ולא מתייבמת","נישט נאמן – חליצה, נישט יבום"),k:"need"}]},
"15:10":{t:R("A yavam abroad – and what no one is believed about","ניתן לי יבם במדינת הים","א יבם איבערן ים"),rows:[
 {a:[SAY("“a yavam was born to me abroad” – any order","״ניתן לי יבם במדינת הים״ – בכל סדר","״א יבם איז געבוירן״ – סיי ווי")],r:R("✓ Believed","✓ נאמנת","✓ נאמן"),k:"ok"},
 {a:[X("🌊",R("she went with husband and yavam","הלכה היא ובעלה ויבמה","זי מיטן מאן און יבם")),SAY("either order","בין כך ובין כך","סיי ווי")],r:R("✗ Not believed","✗ אינה נאמנת","✗ נישט נאמן"),k:"none"},
 {a:[SAY("“my yavam died” / “my sister died”","״מת יבמי״ / ״מתה אחותי״","״מיין יבם״ / ״מיין שוועסטער״")],r:R("✗ Not believed – to remarry / to marry her brother-in-law","✗ אינה נאמנת – שתינשא / שתיכנס לביתו","✗ נישט נאמן"),k:"none"},
 {a:[X("🗣️",R("he says “my brother died” / “my wife died”","״מת אחי״ / ״מתה אשתי״","״מיין ברודער״ / ״מיין ווייב״"))],r:R("✗ Not believed – to do yibum / to marry her sister","✗ אינו נאמן – שייבם / שישא אחותה","✗ נישט נאמן"),k:"none"}]}
};
const tt={
"15:1":R("“My husband died”","מת בעלי","״מיין מאן איז געשטארבן״"),
"15:2":R("Only from the harvest?","מן הקציר","נאר פון שניט?"),
"15:3":R("Does she collect her kesuba?","ותטול כתובתה","באקומט זי די כתובה?"),
"15:4":R("Who may testify?","הכל נאמנים להעידה","ווער מעג עדות זאגן?"),
"15:5":R("Two co-wives disagree","שתי צרות","צוויי צרות"),
"15:6":R("Not about her co-wife","וצרתה אסורה","נישט אויף איר צרה"),
"15:7":R("Doubts of Rabbi Tarfon and Rabbi Akiva","רבי טרפון ורבי עקיבא","רבי טרפון און רבי עקיבא"),
"15:8":R("Husband and son abroad","בעלה ובנה","מאן און זון"),
"15:9":R("A son born abroad","ניתן לי בן","א זון געבוירן"),
"15:10":R("A yavam born abroad","ניתן לי יבם","א יבם געבוירן")};
const L=["en","he","yi"];
window.F=(window.F||[]).concat(Object.keys(SQ).map(k=>{const [c,m]=k.split(":").map(Number),o={c,m};L.forEach((l,i)=>{o[l]={t:tt[k][i],s:[{seq:SQ[k]}]}});return o}));
})();
