// Fuller short summaries (סיכום) for mishnayos whose short version left out details. Replaces the short flow of these mishnayos.
(function(){
const R=(en,he,yi)=>[en,he,yi];
const B=(...a)=>({b:a});
const SK={
"yevamos:16:7":[
 R("Rabban Gamliel HaZaken: a wife may remarry on one witness (Tel Arza)","רבן גמליאל הזקן: משיאין על פי עד אחד (הרוגי תל ארזא)","רבן גמליאל הזקן: מ׳מעג חתונה האבן לויט איין עד (תל ארזא)"),
 B(R("R' Eliezer & R' Yehoshua: not on one witness","ר״א ור׳ יהושע: לא על פי עד אחד","ר״א און ר׳ יהושע: נישט לויט איין עד"),
   R("R' Akiva: not on a woman, slave or relative","ר״ע: לא על פי אשה, עבד וקרובים","ר״ע: נישט לויט א פרוי, קנעכט אדער קרוב")),
 R("Halacha: one witness – even a woman (Bartenura)","הלכה: עד אחד – אפילו אשה (ברטנורא)","הלכה: איין עד – אפילו א פרוי (ברטנורא)"),
 R("Proof: the innkeeper brought his staff, bag and Sefer Torah – Hadran, end of Yevamos! 🎉","ראיה: הפונדקית הביאה מקלו, תרמילו וספר תורה – הדרן, סוף יבמות! 🎉","ראיה: די קרעטשמערקע האט געברענגט זיין שטעקן, טאש און ספר תורה – הדרן, סוף יבמות! 🎉")],
"yevamos:13:5":[
 R("She did mi'un to one, married another who divorced her, then another – mi'un, then another – a get, then another – mi'un","מיאנה באיש ונשאת לאחר וגירשה, לאחר ומיאנה בו, לאחר וגירשה, לאחר ומיאנה בו","זי האט מיאון געטון קעגן איינעם, חתונה געהאט מיט אן אנדערן וואס האט איר געגט, דערנאך מיאון, דערנאך א גט, דערנאך מיאון"),
 R("The rule: whoever she left with a get – she may not go back to him","כל שיצאת הימנו בגט – אסורה לחזור לו","דער כלל: פון וועמען זי איז אוועק מיט א גט – טאר זי נישט צוריק צו אים"),
 R("Whoever she left with mi'un – she may go back to him (mi'un shows the marriage never took hold – she was a minor)","במיאון – מותרת לחזור לו (המיאון מגלה שהנישואין לא חלו – קטנה היתה)","פון וועמען זי איז אוועק מיט מיאון – מעג זי צוריק צו אים (מיאון מאכט ווי ס׳איז קיינמאל נישט געווען)"),
 R("Why? A get treats the marriage as real – if she went back, people would think a divorcee who remarried may return","למה? גט נותנים כאילו היו נישואין גמורים – אם תחזור יאמרו שגרושה שנישאת חוזרת לראשון","פארוואס? א גט גיט מען ווי ס׳איז געווען א פולע חתונה – אויב זי גייט צוריק וועט מען מיינען אז א געגטע וואס האט חתונה געהאט מעג צוריק"),
 R("It's not who came first or last – only HOW she left each one","לא הסדר קובע – רק איך יצאה מכל אחד","ס׳ווענדט זיך נישט ווער ס׳איז געווען ערשט – נאר ווי זי איז אוועק פון יעדן")],
"yevamos:7:5":[
 R("Rape, seduction or a shoteh – don't take away her teruma and don't feed her (no real kinyan)","אונס, מפתה ושוטה – לא פוסלים ולא מאכילים (קנינו אינו קנין)","אנס, מפתה אדער א שוטה – נעמען נישט צו איר תרומה און געבן נישט צו עסן (קיין קנין)"),
 R("But someone who can't marry into Klal Yisrael (Amoni, mamzer, nasin) – does take it away","אבל מי שאינו ראוי לבוא בישראל (עמוני, ממזר, נתין) – פוסל","אבער איינער וואס טאר נישט חתונה האבן אין כלל ישראל (עמוני, ממזר, נתין) – נעמט צו"),
 B(R("Yisrael with a kohen's daughter: she eats; pregnant – stops; no baby – eats again","ישראל עם בת כהן: אוכלת; עוברה – אינה אוכלת; אין ולד – אוכלת","א ישראל מיט א כהן׳ס טאכטער: זי עסט; טראגט – נישט; קיין קינד – עסט ווידער"),
   R("Kohen with a Yisrael's daughter: she doesn't eat even pregnant; once born – eats through her son","כהן עם בת ישראל: אינה אוכלת אף מעוברת; ילדה – אוכלת בשביל בנה","א כהן מיט א ישראל׳ס טאכטער: עסט נישט אפילו טראגנדיג; געבוירן – עסט דורכן זון")),
 R("'The son is stronger than the father' – the father doesn't feed her, the son does","כח הבן גדול מכח האב","דער זון איז שטארקער פונעם טאטן – דער טאטע גיט נישט, דער זון יא"),
 B(R("A slave: disqualifies by his union, not as offspring (a maidservant's child is a slave)","עבד: פוסל משום ביאה ואינו פוסל משום זרע","א קנעכט: נעמט צו דורך ביאה, אבער נישט אלס קינד (א דינסט׳ס קינד איז א קנעכט)"),
   R("A mamzer: disqualifies and feeds – he counts as real offspring","ממזר: פוסל ומאכיל – זרע לכל דבר","א ממזר: נעמט צו און גיט – ער איז א קינד אין יעדן זין"))],
"yevamos:10:1":[
 R("Told 'your husband died' (one witness, beis din permitted), she remarried – then the first came back","אמרו לה מת בעליך, ניסת, ובא בעלה","מ׳האט איר געזאגט דער מאן איז געשטארבן, זי האט חתונה געהאט – און דער ערשטער איז צוריקגעקומען"),
 R("She leaves both, and needs a get from the second too","תצא מזה ומזה, וצריכה גט מן השני","זי מוז אוועק פון ביידע, און דארף א גט אויך פונעם צווייטן"),
 R("No kesuba, fruits, support or worn-out items from either; what she took she returns","אין לה כתובה, פירות, מזונות ובלאות – על זה ועל זה; נטלה – תחזיר","קיין כתובה, פירות, מזונות און בלאות פון קיינעם; וואס זי האט גענומען גיט זי צוריק"),
 R("A child from either is a mamzer; neither becomes tamei for her, nor gets her findings, earnings or annuls her vows","הולד ממזר מזה ומזה; לא מיטמאין לה, ואין להם מציאתה, מעשה ידיה והפרת נדריה","א קינד פון סיי וועלכן איז א ממזר; קיינער ווערט נישט טמא פאר איר, נעמט נישט איר מציאה, מעשה ידיה, און איז נישט מפר נדרים"),
 R("She becomes pasul: from kehuna, maaser or teruma; heirs lose the 'kesuba of sons'; the brothers do chalitza, not yibum","נפסלה מן הכהונה, מן המעשר ומן התרומה; אין יורשיהם יורשים כתובת בנין; אחיהם חולצים ולא מיבמים","זי ווערט פסול: פאר כהונה, מעשר אדער תרומה; יורשים נעמען נישט כתובת בנין; די ברידער טוען חליצה, נישט יבום"),
 B(R("R' Yosi: her kesuba from the first's property · R' Elazar: the first gets her findings, earnings and annuls vows","ר׳ יוסי: כתובתה על נכסי בעלה הראשון · ר׳ אלעזר: הראשון זוכה במציאתה ובמעשה ידיה ומפר","ר׳ יוסי: די כתובה פונעם ערשטנס נכסים · ר׳ אלעזר: דער ערשטער נעמט מציאה, מעשה ידיה און איז מפר"),
   R("R' Shimon: the first's brother exempts her tzara; a child from the first isn't a mamzer","ר׳ שמעון: ביאת אחיו של ראשון פוטרת צרתה, ואין הולד ממזר","ר׳ שמעון: דעם ערשטנס ברודער פטר׳ט די צרה; א קינד פונעם ערשטן איז נישט קיין ממזר")),
 R("If she married without beis din (on two witnesses) – she may go back to the first","ניסת שלא ברשות (בשני עדים) – מותרת לחזור לו","האט זי חתונה געהאט אן בית דין (מיט צוויי עדים) – מעג זי צוריק צום ערשטן")],
"yevamos:11:7":[
 R("Unknown father – one a Yisrael, one a kohen: he marries only a woman fit for a kohen","אחד ישראל ואחד כהן: לא ישא אלא אשה הראויה לכהן","א ספק – איינער א ישראל, איינער א כהן: ער מעג נאר חתונה האבן ווי א כהן"),
 R("Doesn't become tamei for the dead (no lashes if he did); doesn't eat teruma (no payment if he did)","לא יטמא למתים (ואם נטמא אינו לוקה); לא יאכל בתרומה (ואם אכל אינו משלם)","ווערט נישט טמא פאר א מת (קיין מלקות אויב יא); עסט נישט תרומה (באצאלט נישט אויב יא)"),
 R("No share at the threshing floor; he sells his own teruma and keeps the money – the stringencies of both","אינו חולק על הגורן; מוכר תרומה והדמים שלו – חומרי שניהם","ער באקומט נישט ביי דער טענה; ער פארקויפט זיין תרומה און דאס געלט איז זיינס – די חומרות פון ביידע"),
 R("Both kohanim: he is an onen for them and they for him, but they don't become tamei for each other","שניהם כהנים: הוא אונן עליהם והם אוננים עליו, אבל לא מיטמאין זה לזה","ביידע כהנים: ער איז אן אונן פאר זיי און זיי פאר אים, אבער מ׳ווערט נישט טמא איינער פארן אנדערן"),
 R("He doesn't inherit them, they inherit him; exempt for striking or cursing either","אינו יורשם, אבל הם יורשים אותו; פטור על מכתו ועל קללתו","ער ירש׳ט זיי נישט, זיי ירש׳ן אים; פטור אויף שלאגן אדער שעלטן"),
 R("Serves in either's mishmar without a share; if both in one mishmar – one share","עולה במשמר זה ובמשמר זה ואינו חולק; היו במשמר אחד – נוטל חלק אחד","דינט אין ביידנס משמר אן א חלק; ביידע אין איין משמר – איין חלק")],
"yevamos:12:6":[
 R("They come to beis din, and the judges give him good advice (e.g. she's young, he's old)","באים לבית דין, ונותנים לו עצה ההוגנת לו","זיי קומען צום בית דין, און מ׳גיט אים א פאסיגע עצה (למשל זי איז יונג, ער איז אלט)"),
 R("She says: 'My yavam refuses…'; he says: 'I don't want to take her' – in Lashon HaKodesh","היא אומרת מאן יבמי…; הוא אומר לא חפצתי לקחתה – בלשון הקודש","זי זאגט: מאן יבמי…; ער זאגט: לא חפצתי לקחתה – אין לשון הקודש"),
 R("She removes his shoe and spits before him – spit the judges can see","חולצת נעלו ורוקקת בפניו – רוק הנראה לדיינים","זי נעמט אראפ זיין שוך און שפייט פאר אים – אז די דיינים זאלן זען"),
 R("She says 'So shall be done…' – that's where it ended; since R' Hurkanus in Kfar Eitam, they read to 'the house of the one whose shoe was removed'","ככה יעשה… – עד כאן היו מקרין; משהקרא ר׳ הורקנוס בכפר עיטם – גמרו כל הפרשה","ככה יעשה… – ביז דא; זינט ר׳ הורקנוס אין כפר עיטם – לייענט מען ביז בית חלוץ הנעל"),
 R("Saying 'chalutz hana'al' is on the judges; R' Yehuda: everyone present, three times","מצוה בדיינים ולא בתלמידים; ר׳ יהודה: על כל העומדים שם, שלש פעמים","חלוץ הנעל זאגן די דיינים; ר׳ יהודה: אלע וואס שטייען דארט, דריי מאל")],
"yevamos:15:7":[
 R("'My husband died, then my father-in-law': she may remarry and collect; her mother-in-law may not","מת בעלי ואחר כך חמי – תנשא ותטול כתובתה, וחמותה אסורה","מיין מאן איז געשטארבן און דערנאך מיין שווער: זי מעג חתונה האבן און נעמט כתובה; די שוויגער נישט"),
 B(R("A Yisrael's daughter wed to a kohen (doubt) – R' Tarfon: eats teruma","בת ישראל לכהן – ר׳ טרפון: אוכלת בתרומה","א ישראל׳ס טאכטער מיט א כהן (ספק) – ר׳ טרפון: עסט תרומה"),R("R' Akiva: not","ר׳ עקיבא: אינה אוכלת","ר׳ עקיבא: נישט")),
 B(R("Kiddushin to one of five, unknown – R' Tarfon: a get to each, one kesuba among them","קידש אחת מחמש – ר׳ טרפון: גט לכל אחת וכתובה אחת ביניהן","קידושין צו איינע פון פינף – ר׳ טרפון: א גט צו יעדע, איין כתובה צווישן זיי"),R("R' Akiva: a get and a kesuba to each","ר׳ עקיבא: גט וכתובה לכל אחת","ר׳ עקיבא: א גט און א כתובה פאר יעדע")),
 B(R("Robbed one of five – R' Tarfon: put down one payment and leave","גזל אחד מחמשה – ר׳ טרפון: מניח גזילה ביניהם ומסתלק","גע׳גזל׳ט איינעם פון פינף – ר׳ טרפון: לייגט אוועק איין צאל און גייט אוועק"),R("R' Akiva: no atonement until he pays each one","ר׳ עקיבא: אין לו תקנה עד שישלם לכל אחד","ר׳ עקיבא: ער איז נישט ריין ביז ער באצאלט יעדן"))],
"yevamos:7:3":[
 R("A Yisrael's daughter married to a kohen who died while she was pregnant – her tzon barzel slaves may not eat teruma (the unborn child owns a share)","בת ישראל לכהן ומת והניחה מעוברת – לא יאכלו עבדי צאן ברזל בתרומה (מפני חלקו של עובר)","א ישראל׳ס טאכטער מיט א כהן וואס איז געשטארבן ווען זי טראגט – די צאן ברזל קנעכט עסן נישט תרומה (דער עובר האט א חלק)"),
 R("R' Yosi: an unborn child disqualifies, but doesn't feed","ר׳ יוסי: העובר פוסל ואינו מאכיל","ר׳ יוסי: א עובר פסל׳ט, אבער גיט נישט צו עסן"),
 R("Chachamim: then even a kohen's daughter married to a kohen – her slaves may not eat (halacha: not like R' Yosi)","חכמים: אף בת כהן לכהן – לא יאכלו עבדיה (ואין הלכה כר׳ יוסי)","חכמים: אויב אזוי, אפילו א כהנ׳ס טאכטער מיט א כהן – די קנעכט עסן נישט (די הלכה איז נישט ווי ר׳ יוסי)")],
"yevamos:8:6":[
 R("A saris kohen married to a bas Yisrael – she eats teruma","סריס כהן שנשא בת ישראל – מאכילה בתרומה","א סריס כהן מיט א בת ישראל – זי עסט תרומה"),
 R("R' Yosi & R' Shimon: an androginos kohen also feeds her","ר׳ יוסי ור׳ שמעון: אנדרוגינוס כהן – מאכילה","ר׳ יוסי און ר׳ שמעון: אן אנדרוגינוס כהן – אויך"),
 R("R' Yehuda: a tumtum opened and found male – no chalitza (like a saris)","ר׳ יהודה: טומטום שנקרע ונמצא זכר – לא יחלוץ","ר׳ יהודה: א טומטום וואס מ׳האט געעפנט און ס׳איז א זכר – קיין חליצה"),
 R("An androginos may marry a woman, not a man; R' Eliezer: sekila for him as for a male (halacha)","אנדרוגינוס נושא אבל לא נישא; ר״א: סקילה עליו כזכר (הלכה)","אן אנדרוגינוס מעג חתונה האבן מיט א פרוי, נישט מיט א מאן; ר״א: סקילה ווי א זכר (הלכה)")],
"yevamos:9:4":[
 R("A bas Yisrael engaged to a kohen, pregnant from a kohen, or waiting for yibum from a kohen – no teruma","בת ישראל מאורסת לכהן, מעוברת מכהן, ושומרת יבם לכהן – לא תאכל בתרומה","א בת ישראל פארקנסט צו א כהן, טראגט פון א כהן, אדער ווארט אויף יבום פון א כהן – קיין תרומה"),
 R("Same with a Levi – no maaser (follows R' Meir – not the halacha)","וכן ללוי – לא תאכל במעשר (ר׳ מאיר – ואין הלכה כמותו)","אזוי אויך ביי א לוי – קיין מעשר (ר׳ מאיר – נישט די הלכה)"),
 R("A Levi's daughter with a kohen – neither, so they won't hand it to a bas Yisrael by mistake","בת לוי לכהן – לא בתרומה ולא במעשר","א לוי׳ס טאכטער מיט א כהן – ניט תרומה און ניט מעשר")],
"yevamos:14:7":[
 R("A deaf and a hearing brother married two unrelated hearing women","חרש ופקח נשואים שתי נשים נכריות פקחות","א טויבער און א הערנדיגער ברודער מיט צוויי פרעמדע הערנדיגע פרויען"),
 B(R("The deaf one dies → the hearing brother does chalitza or yibum","מת חרש – פקח חולץ או מייבם","דער טויבער שטארבט ← דער הערנדיגער: חליצה אדער יבום"),
   R("The hearing one dies → the deaf one does yibum and can never divorce","מת פקח – חרש כונס ואינו מוציא לעולם","דער הערנדיגער שטארבט ← דער טויבער נעמט און קען זיך קיינמאל נישט גטן"))],
"yevamos:13:1":[
 R("An orphan girl married off by her mother or brothers may do mi'un (refuse) while she is a minor","יתומה שהשיאוה אמה ואחיה – ממאנת כל זמן שהיא קטנה","א יתומה וואס די מאמע אדער ברידער האבן חתונה געמאכט – מעג מאכן מיאון ווי לאנג זי איז קליין"),
 B(R("Beis Shammai: only against the husband, in his presence, in beis din","ב״ש: רק בבעל, בפניו, ובבית דין","ב״ש: נאר קעגן דעם מאן, אין זיין בייזיין, אין בית דין"),
   R("Beis Hillel: also against the yavam, not in his presence, outside beis din – even several times (halacha)","ב״ה: אף ביבם, שלא בפניו, שלא בבית דין – ואפילו כמה פעמים (הלכה)","ב״ה: אויך קעגן דעם יבם, נישט אין זיין בייזיין, אויסער בית דין – אפילו עטליכע מאל (הלכה)"))],
"yevamos:13:6":[
 R("Divorced his wife, remarried her, and died – she may do yibum; R' Eliezer forbids","המגרש את אשתו והחזירה ומת – מותרת ליבם; ר״א אוסר","האט זיך געגט, צוריק חתונה געהאט, און איז געשטארבן – מעג יבום; ר״א אסר׳ט"),
 R("Same with an orphan minor who was divorced and remarried","וכן יתומה קטנה שנתגרשה והחזירה","אזוי אויך א קליינע יתומה וואס איז געגט געווארן און צוריקגענומען"),
 R("Married off by her father, divorced, and remarried while still a minor – all agree: forbidden to the yavam","השיאה אביה ונתגרשה והחזירה בקטנותה – הכל מודים שאסורה ליבם","דער טאטע האט חתונה געמאכט, געגט, צוריקגענומען ווען זי איז נאך קליין – אלע מודה: אסור צום יבם")],
"yevamos:13:7":[
 R("Two brothers married two orphan minor sisters; one died – his widow is free (her sister's husband)","שני אחים נשואים שתי אחיות יתומות קטנות, ומת אחד – תצא משום אחות אשה","צוויי ברידער מיט צוויי קליינע יתומה־שוועסטער; איינער שטארבט – זי איז פריי (ווייב׳ס שוועסטער)"),
 R("Same with two deaf sisters; an adult and a minor – the minor whose husband died goes free","וכן שתי חרשות; גדולה וקטנה – מתה בעלה של קטנה, תצא","אזוי ביי צוויי טויבע; א גרויסע און א קליינע – די קליינע וועמענס מאן איז געשטארבן גייט פריי"),
 B(R("Adult's husband died: R' Eliezer – teach the minor to do mi'un (halacha)","מת בעלה של גדולה: ר״א – מלמדין את הקטנה שתמאן (הלכה)","דער גרויסענס מאן געשטארבן: ר״א – מ׳לערנט די קליינע מיאון צו מאכן (הלכה)"),
   R("Rabban Gamliel: if she does mi'un – fine; if not – wait. R' Yehoshua: 'woe for his wife'","רבן גמליאל: מיאנה – מיאנה, ואם לאו – תמתין; ר׳ יהושע: אוי לו על אשתו","רבן גמליאל: מיאון – גוט, אויב נישט – ווארטן; ר׳ יהושע: וויי איז אים מיט זיין ווייב"))],
"yevamos:13:8":[
 R("A man with two wives dies – does yibum or chalitza with one free the other?","מי שהיה נשוי שתי נשים ומת – ביאתה או חליצתה של אחת פוטרת צרתה?","א מאן מיט צוויי ווייבער שטארבט – פטר׳ט יבום אדער חליצה פון איינע די אנדערע?"),
 R("Both minors, or both deaf → one frees the other","שתי קטנות, או שתי חרשות → פוטרת","ביידע קליין, אדער ביידע טויב ← איינע פטר׳ט די אנדערע"),
 R("Minor + deaf → doesn't free (unclear which is more his wife)","קטנה וחרשת → אינה פוטרת","קליין + טויב ← פטר׳ט נישט (מ׳ווייסט נישט ווער איז מער זיין ווייב)"),
 R("Competent + deaf, or adult + minor → only the stronger one frees the other","פקחת וחרשת, גדולה וקטנה → רק החזקה פוטרת","קלוג + טויב, גרויס + קליין ← נאר די שטערקערע פטר׳ט")],
"yevamos:13:9":[
 R("Yavam took one wife, then the other – is the first disqualified?","כנס את הראשונה ואחר כך את השניה – נפסלה הראשונה?","דער יבם האט גענומען איינע, דערנאך די צווייטע – ווערט די ערשטע פסול?"),
 R("Two minors, or two deaf → equal: the first isn't disqualified","שתי קטנות / שתי חרשות → שוות: לא פסל את הראשונה","צוויי קליינע / צוויי טויבע ← גלייך: די ערשטע ווערט נישט פסול"),
 B(R("Minor first, then deaf → the minor stays","קטנה ואחר כך חרשת → לא פסל את הקטנה","קליינע, דערנאך טויבע ← די קליינע בלייבט"),
   R("Deaf first, then minor → the deaf one is disqualified","חרשת ואחר כך קטנה → פסל את החרשת","טויבע, דערנאך קליינע ← די טויבע ווערט פסול"))],
"yevamos:13:10":[
 B(R("Competent first, then deaf → the competent one stays","פקחת ואחר כך חרשת → לא פסל את הפקחת","קלוגע, דערנאך טויבע ← די קלוגע בלייבט"),
   R("Deaf first, then competent → the deaf one is disqualified","חרשת ואחר כך פקחת → פסל את החרשת","טויבע, דערנאך קלוגע ← די טויבע ווערט פסול"))],
"yevamos:13:11":[
 B(R("Adult first, then minor → the adult stays","גדולה ואחר כך קטנה → לא פסל את הגדולה","גרויסע, דערנאך קליינע ← די גרויסע בלייבט"),
   R("Minor first, then adult → the minor is disqualified","קטנה ואחר כך גדולה → פסל את הקטנה","קליינע, דערנאך גרויסע ← די קליינע ווערט פסול")),
 R("R' Elazar: teach the minor to do mi'un (halacha)","ר׳ אלעזר: מלמדין את הקטנה שתמאן (הלכה)","ר׳ אלעזר: מ׳לערנט די קליינע מיאון צו מאכן (הלכה)")],
"yevamos:13:12":[
 B(R("Minor yavam + minor yevama → they grow up together","יבם קטן שבא על יבמה קטנה – יגדלו זה עם זה","קליינער יבם + קליינע יבמה ← זיי וואקסן אויף צוזאמען"),
   R("Minor yavam + adult yevama → she raises him","על יבמה גדולה – תגדלנו","קליינער יבם + גרויסע יבמה ← זי ציט אים אויף")),
 B(R("She says within 30 days 'he wasn't with me' → believed; he's forced to do chalitza","תוך שלשים יום אמרה לא נבעלתי – כופין אותו שיחלוץ","זי זאגט אין 30 טעג ״ער איז נישט געווען מיט מיר״ ← מ׳גלייבט; מ׳צווינגט חליצה"),
   R("After 30 days → he's only asked; if he admits – even after 12 months he's forced","לאחר ל׳ יום – מבקשין ממנו; ואם הודה – אפילו לאחר י״ב חודש כופין","נאך 30 טעג ← מ׳בעט נאר; אויב ער איז מודה – אפילו נאך 12 חדשים צווינגט מען"))],
"yevamos:9:1":[
 R("Four kinds: allowed to husband not yavam · allowed to yavam not husband · forbidden to both · allowed to both","ארבעה סוגים: מותרות לבעל ואסורות ליבם · מותרות ליבם ואסורות לבעל · אסורות לשניהם · מותרות לשניהם","פיר סארטן: מותר צום מאן, נישט צום יבם · מותר צום יבם, נישט צום מאן · אסור צו ביידע · מותר צו ביידע"),
 R("Permitted to the husband, forbidden to the yavam:","מותרות לבעליהן ואסורות ליבמיהן:","מותר צום מאן, אסור צום יבם:"),
 B(R("Husband: a regular kohen (married a widow) · Yavam: a Kohen Gadol","בעל: כהן הדיוט שנשא אלמנה · יבם: כהן גדול","מאן: א כהן הדיוט (מיט אן אלמנה) · יבם: א כהן גדול"),
   R("Husband: a chalal (married a kosher woman) · Yavam: a kosher kohen","בעל: חלל שנשא כשרה · יבם: כהן כשר","מאן: א חלל (מיט א כשר׳ע) · יבם: א כשר׳ער כהן"),
   R("Husband: a Yisrael (married a bas Yisrael) · Yavam: a mamzer","בעל: ישראל שנשא בת ישראל · יבם: ממזר","מאן: א ישראל (מיט א בת ישראל) · יבם: א ממזר"),
   R("Husband: a mamzer (married a mamzeres) · Yavam: a Yisrael","בעל: ממזר שנשא ממזרת · יבם: ישראל","מאן: א ממזר (מיט א ממזרת) · יבם: א ישראל"))],
"yevamos:9:2":[
 R("Permitted to the yavam, forbidden to the husband:","מותרות ליבמין ואסורות לבעלים:","מותר פארן יבם, אסור פארן מאן:"),
  B(R("Husband: Kohen Gadol (only kiddushin to a widow) · Yavam: a regular kohen","בעל: כהן גדול שקידש אלמנה · יבם: כהן הדיוט","מאן: א כהן גדול (נאר קידושין צו אן אלמנה) · יבם: א כהן הדיוט"),
   R("Husband: a kosher kohen (married a chalala) · Yavam: a chalal","בעל: כהן כשר שנשא חללה · יבם: חלל","מאן: א כשר׳ער כהן (מיט א חללה) · יבם: א חלל"),
   R("Husband: a Yisrael (married a mamzeres) · Yavam: a mamzer","בעל: ישראל שנשא ממזרת · יבם: ממזר","מאן: א ישראל (מיט א ממזרת) · יבם: א ממזר"),
   R("Husband: a mamzer (married a bas Yisrael) · Yavam: a Yisrael","בעל: ממזר שנשא בת ישראל · יבם: ישראל","מאן: א ממזר (מיט א בת ישראל) · יבם: א ישראל")),
 R("Forbidden to both:","אסורות לבעלים וליבמין:","אסור סיי פארן מאן סיי פארן יבם:"),
 B(R("Husband: Kohen Gadol (married a widow) · Yavam: a Kohen Gadol or regular kohen","בעל: כהן גדול שנשא אלמנה · יבם: כהן גדול או הדיוט","מאן: א כהן גדול (מיט אן אלמנה) · יבם: א כה״ג אדער א כהן הדיוט"),
   R("Husband: a kosher kohen (married a chalala) · Yavam: a kosher kohen","בעל: כהן כשר שנשא חללה · יבם: כהן כשר","מאן: א כשר׳ער כהן (מיט א חללה) · יבם: א כשר׳ער כהן"),
   R("Husband: a Yisrael (married a mamzeres) · Yavam: a Yisrael","בעל: ישראל שנשא ממזרת · יבם: ישראל","מאן: א ישראל (מיט א ממזרת) · יבם: א ישראל"),
   R("Husband: a mamzer (married a bas Yisrael) · Yavam: a mamzer","בעל: ממזר שנשא בת ישראל · יבם: ממזר","מאן: א ממזר (מיט א בת ישראל) · יבם: א ממזר")),
 R("All other women – permitted to both","ושאר כל הנשים – מותרות לבעליהן וליבמיהן","אלע אנדערע – מותר פאר ביידע")],
"yevamos:6:6":[
 R("One may not stop 'peru u'revu' unless he has children","לא יבטל אדם מפריה ורביה אלא אם כן יש לו בנים","מ׳טאר נישט אויפהערן מיט פרו ורבו ביז מ׳האט קינדער"),
 B(R("Beis Shammai: two sons","בית שמאי: שני זכרים","בית שמאי: צוויי זין"),R("Beis Hillel: a son and a daughter – 'male and female He created them'","בית הלל: זכר ונקבה – זכר ונקבה בראם","בית הלל: א זון און א טאכטער – זכר ונקבה בראם")),
 R("Ten years without children – he may not stop; time abroad, ill or in prison doesn't count","נשא ושהה עשר שנים ולא ילדה – אינו רשאי לבטל; חוץ לארץ, חולי ובית האסורים אינם עולים","צען יאר אן קינדער – טאר ער נישט אויפהערן; חוץ לארץ, קראנק אדער אין תפיסה ציילט זיך נישט"),
 R("If divorced – she may remarry, and the second may also wait ten years; after a miscarriage they count from then","גירשה – מותרת לינשא לאחר, והשני רשאי לשהות עמה עשר שנים; הפילה – מונה משעה שהפילה","גע׳גט – מעג זי חתונה האבן, און דער צווייטער מעג אויך ווארטן צען יאר; נאך א מפלה – ציילט מען פון דאן"),
 B(R("The man is commanded, not the woman","האיש מצווה על פריה ורביה אבל לא האשה","דער מאן איז מחויב, נישט די פרוי"),R("R' Yochanan ben Beroka: both – 'Hashem blessed them… be fruitful'","ר׳ יוחנן בן ברוקה: על שניהם הוא אומר ויברך אותם","ר׳ יוחנן בן ברוקה: ביידע – ויברך אותם… פרו ורבו"))],
"yevamos:8:4":[
 R("R' Yehoshua heard: one saris does chalitza, another doesn't – and couldn't explain which","ר׳ יהושע: שמעתי שהסריס חולץ… ואיני יכול לפרש","ר׳ יהושע: איך האב געהערט אז א סריס טוט חליצה, און איינער נישט – און איך קען נישט טייטשן ווער"),
 B(R("R' Akiva: saris adam (became one) – chalitza; he once was fit","ר׳ עקיבא: סריס אדם – חולץ, שהיתה לו שעת הכושר","ר׳ עקיבא: א סריס אדם (געווארן שפעטער) – חליצה; ער איז אמאל געווען כשר"),
   R("Saris chama (born so) – no chalitza, no yibum; never fit","סריס חמה – לא חולץ ולא מיבם; לא היתה לו שעת הכושר","א סריס חמה (אזוי געבוירן) – קיין חליצה, קיין יבום; קיינמאל נישט כשר")),
 R("R' Eliezer: the opposite – a saris chama can be healed, a saris adam can't","ר׳ אליעזר: לא כי – סריס חמה יש לו רפואה, סריס אדם אין לו רפואה","ר׳ אליעזר: פארקערט – א סריס חמה קען ווערן אויסגעהיילט, א סריס אדם נישט"),
 R("R' Yehoshua ben Beseira testified about Ben Megoses (a saris adam): his wife had yibum – like R' Akiva","העיד ר׳ יהושע בן בתירא על בן מגוסת – סריס אדם – ויבמו את אשתו, לקיים דברי ר״ע","ר׳ יהושע בן בתירא האט עדות געזאגט אויף בן מגוסת (א סריס אדם) – מ׳האט מייבם געווען זיין ווייב – ווי ר׳ עקיבא")],
"yevamos:10:3":[
 R("Told 'husband died, then son' → she remarried; then 'the reverse' (she needed yibum) → she leaves; children before and after are mamzerim","אמרו לה מת בעליך ואחר כך בנך ונישאת, ואחר כך הפוך – תצא, והולד ראשון ואחרון ממזר","געזאגט: דער מאן און דערנאך דער זון ← חתונה געהאט; דערנאך פארקערט ← זי גייט אוועק, די קינדער ממזרים"),
 R("Told 'son died, then husband' → she did yibum; then 'the reverse' → she leaves; children are mamzerim","אמרו לה מת בנך ואחר כך בעליך ונתיבמה, ואחר כך הפוך – תצא, והולד ממזר","געזאגט: דער זון און דערנאך דער מאן ← יבום; דערנאך פארקערט ← זי גייט אוועק, די קינדער ממזרים"),
 R("Told 'husband died' → remarried; then 'he was alive and died later' → she leaves; the first child is a mamzer, the later not","אמרו לה מת בעליך ונישאת, ואחר כך היה קיים ומת – תצא; הולד הראשון ממזר והאחרון אינו ממזר","געזאגט: דער מאן איז געשטארבן ← חתונה; דערנאך: ער האט געלעבט און איז שפעטער געשטארבן ← זי גייט; דאס ערשטע קינד א ממזר, דאס שפעטערדיגע נישט"),
 R("Only engaged when her husband came → she may go back to him; the second's get doesn't stop a kohen marrying her ('divorced from her husband')","נתקדשה ובא בעלה – מותרת לחזור לו, ואף שנתן לה גט לא פסלה מן הכהונה","נאר פארקנסט ווען דער מאן איז געקומען ← מעג צוריק; דעם צווייטנס גט פסל׳ט נישט פאר כהונה")],
};
const L=["en","he","yi"];
function toStep(s,li){if(Array.isArray(s))return s[li];if(s&&s.b)return {b:s.b.map(a=>a[li])};return s}
function apply(){
 const D=window.D||[];
 Object.keys(SK).forEach(k=>{const [mas,c,m]=k.split(":");
  const lists=[];if(mas==="yevamos")lists.push(D);if(window.MAS&&MAS[mas])lists.push(MAS[mas].D);
  lists.forEach(arr=>{const x=(arr||[]).find(x=>x.c==+c&&x.m==+m);if(!x)return;L.forEach((Lg,li)=>{if(x[Lg]){const keep=(x[Lg].s||[]).filter(s=>s&&typeof s==="object"&&(s.pics||s.dg||s.fig||s.grid||s.seq));x[Lg].s=SK[k].map(s=>toStep(s,li)).concat(keep)}})})});
}
apply();window.SIKUM=SK;
})();
