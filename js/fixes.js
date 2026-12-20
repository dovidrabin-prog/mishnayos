// Corrections against Bartenura (Bartenura is the final word).
// Each fix is logged in window.FIXLOG so a review document can list: before / Bartenura / after.
window.FIXLOG = window.FIXLOG || [];
function fixBM(k, i, o, why) {
  const b = (typeof BM !== "undefined" ? BM : window.BM)[k];
  if (!b) { console.warn("fixBM: no", k); return; }
  for (const l in o) {
    if (b[l][i] === undefined) { console.warn("fixBM: bad index", k, l, i); continue; }
    const before = b[l][i];
    b[l][i] = typeof o[l] === "function" ? o[l](before) : o[l];
    window.FIXLOG.push({ k, where: "ביאור משולב", lang: l, i, before, after: b[l][i], why });
  }
}
// replace text inside flowchart (F) or summary (D) steps for one mishna
function fixSteps(list, c, m, lang, find, repl, why, where) {
  const walk = (s) => s.map((x) => {
    if (typeof x === "string") return x.split(find).join(repl);
    if (x && x.b) return Object.assign({}, x, { b: walk(x.b) });
    if (x && x.li) return Object.assign({}, x, { h: (x.h || "").split(find).join(repl), li: walk(x.li) });
    return x;
  });
  let hit = 0;
  (list || []).filter((e) => e.c === c && e.m === m && e[lang]).forEach((e) => {
    const before = JSON.stringify(e[lang]);
    e[lang] = Object.assign({}, e[lang], { t: e[lang].t.split(find).join(repl), s: walk(e[lang].s) });
    if (JSON.stringify(e[lang]) !== before) hit++;
  });
  if (!hit) console.warn("fixSteps: no match", c, m, lang, find);
  else window.FIXLOG.push({ k: "yevamos:" + c + ":" + m, where: where || "flowchart", lang, before: find, after: repl, why });
}
const fixF = (c, m, lang, find, repl, why) => fixSteps(window.F, c, m, lang, find, repl, why, "flowchart");

/* ===================== YEVAMOS PEREK 1 ===================== */
// 1:1 – "בתו" means his daughter from a woman he was not married to (his daughter from his wife is "בת אשתו")
fixBM("yevamos:1:1", 2, {
  he: "– הבת שלו (מאישה שלא הייתה אשתו; בתו מאשתו נכללת ב״בת אשתו״),",
  yi: "– זיין טאכטער (פון א פרוי וואס איז נישט געווען זיין ווייב; זיין טאכטער פון זיין ווייב איז שוין ״בת אשתו״),",
  en: "his daughter (from a woman he wasn't married to; his daughter from his wife is counted as “his wife's daughter”),"
}, "ברטנורא: ״בבתו מאנוסתו... דאילו בתו מאשתו היינו בת אשתו״");
// 1:1 – halacha: a man may marry the woman his father violated, so his mother can also fall to him → 16
fixBM("yevamos:1:1", 19, {
  he: (s) => s + " – וכתב הברטנורא: הלכה שאדם נושא אנוסת אביו, ולכן גם אמו יכולה ליפול לפניו ליבום ופוטרת צרתה – ונמצאו שש עשרה.",
  yi: (s) => s + " – דער ברטנורא שרייבט: די הלכה איז אז מען מעג חתונה האבן מיט דעם טאטנס אנוסה, דעריבער קען אויך זיין מאמע פאלן צו אים ליבום און פּטר׳ן איר צרה – ס׳ווערט זעכצן.",
  en: (s) => s + " – Bartenura adds: the halacha is that a man may marry a woman his father violated, so his own mother can also fall to him for yibum and free her tzara – making sixteen."
}, "ברטנורא סוף א:א: ״ונמצאו שש עשרה נשים פוטרות צרותיהן, ואמו אחת מהן. וכן הלכה״");
// 1:2 – the reason the tzara of a minor who could have done mi'un needs chalitza
fixBM("yevamos:1:2", 8, {
  he: "– וכל קטנה שיכלה למאן ולא מיאנה – צרתה חולצת, כי הקידושין של קטנה הם רק מדרבנן ולכן אינה פוטרת את צרתה מחליצה; אבל לא מתייבמת, כי נראית כצרת ערוה.",
  yi: "– און אויב רחל איז געווען א קליין מיידל וואס האט געקענט מיאנ׳ען, און זי האט נישט געמיאנט – טוט לאה חליצה, ווייל א קטנה׳ס קידושין זענען נאר מדרבנן און זי פּטר׳ט נישט איר צרה פון חליצה; אבער נישט יבום, ווייל ס׳זעט אויס ווי א צרת ערוה.",
  en: "And any young girl who could do mi'un and didn't – her tzara does chalitza, because a minor's kiddushin is only rabbinic, so she doesn't free her tzara from chalitza; but not yibum, because it looks like the tzara of an ervah."
}, "ברטנורא: ״הואיל וקדושיה אינן אלא מדרבנן... אינה פוטרת צרתה מן החליצה. ולהתיבם אסורה, שנראית כצרת ערוה״");
// 1:3 – why their tzaros are permitted (Bartenura; and Rambam's explanation he quotes)
fixBM("yevamos:1:3", 7, {
  he: "– ואשת אחיו מאביו – כל אלו אסורות גם על אחיו מאביו, ולכן אינן יכולות להינשא לו. ואם נישאו לאחרים ומתו בעליהן – צרותיהן מותרות לו, שאין צרת ערוה אסורה אלא כשנופלת לפניו ליבום מאחיו. ואפילו אם נשאה אחיו באיסור ומת – צרותיהן מותרות, כי הקידושין לא תפסו (רמב״ם, מובא בברטנורא).",
  yi: "– און זיין ברודערס ווייב פון טאטן. די אלע זענען אויך אסור פאר זיין ברודער פון טאטן, און קענען נישט חתונה האבן מיט אים. אויב זיי האבן חתונה געהאט מיט אנדערע און די מענער זענען געשטארבן – זענען זייערע צרות מותר פאר אים, ווייל א צרת ערוה איז נאר אסור ווען זי פאלט צו אים ליבום פון זיין ברודער. און אפילו זיין ברודער האט זי חתונה געהאט באיסור – זענען די צרות מותר, ווייל די קידושין האבן נישט געכאפט (רמב״ם, געברענגט אין ברטנורא).",
  en: "and his paternal brother's wife – all of these are forbidden to his paternal brother too, so they can't marry him. If they married others and those husbands died, their tzaros are allowed to him, since a tzara of an ervah is only forbidden when she falls to him for yibum from his brother. Even if his brother married her in sin and died, their tzaros are allowed, because the kiddushin never took effect (Rambam, quoted by Bartenura)."
}, "ברטנורא: ״שאין צרת ערוה אסורה אלא בנופלת לפניו ליבום מאחיו... ורבנו משה בר מימון פירש, אם נשאו בעבירה לאחיו... צרותיהן מותרות״");
fixBM("yevamos:1:3", 2, {
  he: "– אמו (ולפי ההלכה שאדם נושא אנוסת אביו – אמו יכולה להינשא לאחיו מאביו, והיא מן הפוטרות; ראו א:א),",
  yi: "– זיין מאמע (לויט דער הלכה אז מען מעג חתונה האבן מיטן טאטנס אנוסה – קען זיין מאמע חתונה האבן מיט זיין ברודער פון טאטן, און זי פּטר׳ט; זעט א:א),",
  en: "his mother (by the halacha that one may marry his father's violated woman, she can marry his paternal brother and then she does free her tzara – see 1:1),"
}, "ברטנורא: ״ולעיל פירשתי שאין כן הלכה, אלא אמו פוטרת צרתה״");

/* ===================== YEVAMOS PEREK 2 ===================== */
fixBM("yevamos:2:2", 6, {
  he: (s) => s + " (ואין הלכה כרבי שמעון.)",
  yi: (s) => s + " (די הלכה איז נישט ווי רבי שמעון.)",
  en: (s) => s + " (The halacha does not follow Rabbi Shimon.)"
}, "ברטנורא: ״ואין הלכה כרבי שמעון״");
fixBM("yevamos:2:3", 1, {
  he: (s) => s + " (וכן אילונית, אשת סריס חמה ואנדרוגינוס, ואשת גר ועבד משוחרר – לא חולצות ולא מתייבמות.)",
  yi: (s) => s + " (די זעלבע אן אילונית, די ווייב פון א סריס חמה אדער אן אנדרוגינוס, און די ווייב פון א גר אדער א באפרייטן עבד – נישט חליצה און נישט יבום.)",
  en: (s) => s + " (The same for an aylonis, the wife of a saris chama or androginos, and the wife of a convert or freed slave – no chalitza and no yibum.)"
}, "ברטנורא: ״וכן אילונית... וכן אשת סריס חמה ואנדרוגינוס... ואשת גר ואשת עבד משוחרר, לא חולצות ולא מתייבמות״");
fixBM("yevamos:2:3", 3, {
  he: "– ואחותה של ערוה – כששתי אחיות נופלות לפניו מאחים שונים, ואחת מהן ערוה לו (כגון חמותו) – אחותה חולצת או מתייבמת, כי הערוה אינה זקוקה לו כלל, ואין כאן ״אחות זקוקתו״.",
  yi: "– און די שוועסטער פון א ערוה – ווען צוויי שוועסטער פאלן צו אים פון צוויי ברידער, און איינע איז א ערוה פאר אים (למשל זיין שוויגער) – טוט איר שוועסטער חליצה אדער יבום, ווייל די ערוה איז בכלל נישט צוגעבונדן צו אים, און ס׳איז נישט קיין ״אחות זקוקתו״.",
  en: "And the sister of an ervah – when two sisters fall to him from different brothers and one is an ervah to him (e.g. his mother-in-law) – her sister does chalitza or yibum, because the ervah isn't bound to him at all, so this isn't “the sister of the woman bound to him.”"
}, "ברטנורא: ״אחותה. של ערוה... כגון שנפלו לו שתי אחיות משני אחיו, והאחת אסורה עליו משום ערוה... דהשתא לא פגע באחות זקוקתו״");
fixBM("yevamos:2:6", 4, {
  he: "– קדמו ונשאו (בלי לשאול בית דין) – אין מוציאין אותן מידם, כי כל אחד אומר ״אני נשאתי כדין״; ואם הראשון נשא את הלא נכונה – כשהשני ייבם את יבמתו, פקעה הזיקה למפרע.",
  yi: "– האבן זיי זיך געאיילט און חתונה געהאט, אן פרעגן בית דין – נעמט מען זיי נישט אוועק, ווייל יעדער קען זאגן ״איך האב ריכטיג חתונה געהאט״; און אויב דער ערשטער האט גענומען די אומריכטיגע – ווען דער צווייטער איז מייבם זיין יבמה, פאלט אוועק די זיקה למפרע.",
  en: "If they rushed and married them (without asking beis din) – we don't take them away, since each can say “I married properly”; and if the first took the wrong one, once the second does yibum with the real yevama the bond is undone retroactively."
}, "ברטנורא: ״קדמו וכנסו. קודם שנמלכו בבית דין... משום דכל חד וחד אמר, אנא שפיר נסבי... פקעא זיקתה למפרע״");
fixBM("yevamos:2:9", 6, {
  he: (s) => s + " (בגמרא: שאמר ״הייתי עם ההורגים, אבל אני לא הרגתיו״. והלכה אינה כרבי יהודה – אדם אינו משים עצמו רשע, ונאמן שנהרג; לכן אפילו ב״הרגתיו״ – תינשא, אבל לא לו.)",
  yi: (s) => s + " (אין דער גמרא: ער זאגט ״איך בין געווען מיט די הרוצחים, אבער איך האב אים נישט געהרג׳עט״. די הלכה איז נישט ווי רבי יהודה – א מענטש קען זיך אליין נישט מאכן פאר א רשע, און מ׳גלייבט אים אז דער מאן איז געהרג׳עט געווארן; דעריבער אפילו ביי ״איך האב אים געהרג׳עט״ – מעג זי חתונה האבן, נאר נישט מיט אים.)",
  en: (s) => s + " (The Gemara explains: he said “I was with the killers, but I didn't kill him.” The halacha does not follow Rabbi Yehuda – a person can't make himself wicked, and he's believed that the husband was killed; so even with “I killed him” she may remarry – just not him.)"
}, "ברטנורא: ״ואין הלכה כרבי יהודה, דקיימא לן אין אדם משים עצמו רשע... והלכך אפילו כי אמר הרגתיו תנשא אשתו״; ״הרגנוהו... באומר אני הייתי עם הורגיו״");
// replace a whole short summary (D) entry for one language set
function fixD(c, m, o, why) {
  const e = (window.D || []).find((x) => x.c === c && x.m === m);
  if (!e) { console.warn("fixD: none", c, m); return; }
  for (const l in o) { const before = JSON.stringify(e[l]); e[l] = o[l]; window.FIXLOG.push({ k: "yevamos:" + c + ":" + m, where: "קורצע סיכום", lang: l, before, after: JSON.stringify(o[l]), why }); }
}
fixD(2, 2, {
  he: { t: "ייבם – ואחר כך נולד אח", s: ["ראובן מת בלי בנים, ושמעון ייבם את אלמנתו", "רק אחר כך נולד לוי, ואז מת שמעון", "הראשונה יוצאת – אשת אחיו שלא היה בעולמו; והשנייה – משום צרתה", "אם שמעון עשה רק מאמר – השנייה חולצת ולא מתייבמת", { b: ["חכמים: כנ״ל", "ר׳ שמעון: מייבם או חולץ לאיזו שירצה (ואין הלכה כמותו)"] }] },
  yi: { t: "יבום – און ערשט דערנאך א נייער ברודער", s: ["ראובן איז געשטארבן אן קינדער, און שמעון האט מייבם געווען זיין אלמנה", "ערשט דערנאך איז לוי געבוירן געווארן, און דערנאך איז שמעון געשטארבן", "די ערשטע גייט ארויס – אשת אחיו שלא היה בעולמו; די צווייטע – ווייל זי איז איר צרה", "האט שמעון נאר געמאכט א מאמר – טוט די צווייטע חליצה, נישט יבום", { b: ["חכמים: אזוי ווי געזאגט", "ר׳ שמעון: יבום אדער חליצה מיט וועלכע ער וויל (די הלכה איז נישט ווי אים)"] }] },
  en: { t: "Yibum first – then a brother is born", s: ["Reuven dies childless, and Shimon does yibum with his widow", "Only then is Levi born, and then Shimon dies", "The first wife is out – “the wife of a brother who wasn't in his world”; the second – as her tzara", "If Shimon only made a ma'amar – the second does chalitza, not yibum", { b: ["Chachamim: as above", "R' Shimon: yibum or chalitza with whichever he wants (the halacha doesn't follow him)"] }] }
}, "המשנה ב:ב וברטנורא – הסיכום הקודם ערבב את מקרה המאמר עם עיקר הדין");
fixD(2, 10, {
  he: { t: "מי בכל זאת מותר לשאתה?", s: ["חכם שאסר אותה על בעלה בנדר (לא מצא פתח להתיר) – לא יישאנה", "דיין שהיה בחליצה או במיאון – מותר", "כי חליצה ומיאון הם בבית דין של שלושה", "אין חשד"] },
  yi: { t: "ווער מעג זי יא חתונה האבן?", s: ["א חכם וואס האט זי אסור געמאכט אויף איר מאן דורך א נדר (ער האט נישט געפונען קיין פתח מתיר צו זיין) – טאר נישט", "א דיין ביי איר חליצה אדער מיאון – מעג יא", "ווייל חליצה און מיאון זענען ביי א בית דין פון דריי", "מען וועט נישט חושד זיין"] },
  en: { t: "Who may marry her after all?", s: ["A chacham who left her forbidden to her husband through a vow (he found no way to release it) – may not marry her", "A judge at her chalitza or mi'un – may marry her", "Because chalitza and mi'un are done by a beis din of three", "Nobody would suspect him"] }
}, "ברטנורא ב:י: ״שנדרה הנאה מבעלה... ובאת לחכם להתיר לה ולא מצא פתח לחרטה״ – החכם אסר, לא התיר");

/* ===================== YEVAMOS PEREK 3 ===================== */
const NOTE_BS_BH = {
  he: " (בגמרא הופכים: בית שמאי אומרים יוציאו ובית הלל אומרים יקיימו – וזו אחת מקולי בית שמאי וחומרי בית הלל, כמנויה בעדיות בשם רבי אליעזר.)",
  yi: " (אין דער גמרא דרייט מען עס איבער: בית שמאי זאגן יוציאו און בית הלל זאגן יקיימו – און דאס איז איינס פון די קולות פון בית שמאי און חומרות פון בית הלל, ווי עס שטייט אין עדיות בשם רבי אליעזר.)",
  en: " (The Gemara reverses it: Beis Shammai say they must divorce and Beis Hillel say they may stay – one of the known cases where Beis Shammai are lenient and Beis Hillel strict, listed in Eduyos in Rabbi Eliezer's name.)"
};
fixBM("yevamos:3:1", 3, { he: (s) => s + NOTE_BS_BH.he, yi: (s) => s + NOTE_BS_BH.yi, en: (s) => s + NOTE_BS_BH.en },
  "ברטנורא: ״בגמרא מפכינן לה, בית שמאי אומרים יוציאו ובית הלל אומרים יקיימו... ובמסכת עדיות מני לה בשם רבי אליעזר מקולי בית שמאי ומחומרי בית הלל״");
fixF(3, 1, "he", "בית הלל – יוציאו", "בית הלל – יוציאו (ובגמרא הופכים: ב״ש יוציאו, ב״ה יקיימו)", "ברטנורא ג:א – בגמרא מפכינן לה");
fixF(3, 1, "yi", "בית הלל – א גט", "בית הלל – א גט (די גמרא דרייט עס איבער: ב״ש – א גט, ב״ה – בלייבן)", "ברטנורא ג:א – בגמרא מפכינן לה");
fixF(3, 1, "en", "Beis Hillel – divorce", "Beis Hillel – divorce (the Gemara reverses it: BS – divorce, BH – stay)", "ברטנורא ג:א – בגמרא מפכינן לה");
fixBM("yevamos:3:4", 2, {
  he: (s) => s + " (כי ״לצרור״ – כשהן צרות זו לזו בזיקה, אין לקיחה באף אחת. ואין הלכה כרבי שמעון.)",
  yi: (s) => s + " (ווייל ״לצרור״ – ווען זיי זענען צרות איינע צו די אנדערע אין דער זיקה, איז נישטא קיין לקיחה מיט קיינע. די הלכה איז נישט ווי רבי שמעון.)",
  en: (s) => s + " (Because of “litzror” – when they are rivals to each other through the bond, neither may be taken. The halacha does not follow Rabbi Shimon.)"
}, "ברטנורא: ״טעמא דרבי שמעון... לא יהא לך לקוחין לא בזו ולא בזו. ואין הלכה כרבי שמעון״");
fixBM("yevamos:3:5", 4, {
  he: (s) => s + " קודם נותן גט (בגלל המאמר) ואחר כך חולץ (בגלל הזיקה) – וכן הלכה.",
  yi: (s) => s + " קודם גיט ער א גט (צוליב דעם מאמר) און דערנאך טוט ער חליצה (צוליב דער זיקה) – און אזוי איז די הלכה.",
  en: (s) => s + " First he gives the get (because of the ma'amar), then chalitza (because of the bond) – and this is the halacha."
}, "ברטנורא: ״וברישא יהיב לה גטא, והדר חליץ לה. וכן הלכה״");
fixBM("yevamos:3:6", 3, {
  he: (s) => s + " (הברטנורא: הוא הדין אפילו בלי מאמר – דינה חולצת ולא מתייבמת, כי היא צרת אחות אשה בזיקה; והמשנה הזכירה מאמר כדי לומר שלא כבית שמאי, שצריכה חליצה.)",
  yi: (s) => s + " (דער ברטנורא: די זעלבע אפילו אן א מאמר – דינה טוט חליצה און נישט יבום, ווייל זי איז א צרה פון א ווייבס שוועסטער אין דער זיקה; די משנה דערמאנט מאמר כדי צו זאגן אז נישט ווי בית שמאי – זי דארף חליצה.)",
  en: (s) => s + " (Bartenura: the same applies even without a ma'amar – Dina does chalitza, not yibum, as a tzara of his wife's sister through the bond; the mishna mentions the ma'amar to show, against Beis Shammai, that she needs chalitza.)"
}, "ברטנורא: ״הוא הדין אף על גב דלא עשה בה מאמר... נכרית מחלץ חלצה יבומי לא מיבמה... קא משמע לן דצריכה חליצה״");
fixBM("yevamos:3:7", 3, {
  he: (s) => s + " ודינה, צרתה – דינה לא נתפרש, ומסתבר שחולצת ולא מתייבמת (ברטנורא).",
  yi: (s) => s + " און דינה, איר צרה – איר דין שטייט נישט, און ס׳איז מסתבר אז זי טוט חליצה און נישט יבום (ברטנורא).",
  en: (s) => s + " And Dina, her tzara – her law isn't stated; it makes sense that she does chalitza, not yibum (Bartenura)."
}, "ברטנורא: ״וצרתה הנכרית לא אתפרש דינה, ומסתברא דחולצת ולא מתייבמת״");
fixBM("yevamos:3:9", 3, {
  he: (s) => s + " (כי מסתפק אם מאמר קונה לגמרי או לא קונה כלל. ואין הלכה כרבי שמעון. ובגמרא מוכח שזיקת שני יבמין היא מדרבנן.)",
  yi: (s) => s + " (ווייל ער איז מסופק צי א מאמר קויפט אינגאנצן אדער גארנישט. די הלכה איז נישט ווי רבי שמעון. און די גמרא ווייזט אז זיקת שני יבמין איז מדרבנן.)",
  en: (s) => s + " (He is unsure whether a ma'amar acquires fully or not at all. The halacha does not follow Rabbi Shimon. The Gemara shows that the “bond to two yevamin” rule is rabbinic.)"
}, "ברטנורא: ״דקסבר מספקא לן אי מאמר קונה לגמרי או לא קני כלל... ואין הלכה כרבי שמעון... זיקת שני יבמין דרבנן היא״");
fixBM("yevamos:3:10", 7, {
  he: (s) => s + " – ואינן אוכלות בתרומת בית אביהן אפילו אחרי מות בעליהן, אף על פי שנאנסו.",
  yi: (s) => s + " – און זיי טארן נישט עסן תרומה אין זייער טאטנס הויז אפילו נאך זייער מאנס פטירה, כאטש זיי זענען געווען אנוסות.",
  en: (s) => s + " – they may not eat teruma in their father's house even after their husbands die, though it happened against their will."
}, "ברטנורא: ״נפסלו מתרומה. מלאכול בתרומת בית אביה אפילו אחר מיתת בעלה, ואף על פי שנאנסה״");
fixD(3, 5, {
  he: { t: "אוי לו על אשתו ואוי לו על אשת אחיו", s: ["שלושה אחים: שניים נשואים לשתי אחיות, והשלישי פנוי", "מת אחד מבעלי האחיות, והפנוי עשה מאמר באלמנתו", "אחר כך מת השני – וגם אחותה נופלת לפניו", { b: ["בית שמאי: אשתו (במאמר) עמו, והשנייה יוצאת משום אחות אשה", "בית הלל: מוציא את אשתו בגט ובחליצה, ואשת אחיו בחליצה – וכן הלכה"] }, "מפסיד את שתיהן!"] },
  yi: { t: "״וויי איז אים פאר זיין ווייב און וויי איז אים פאר זיין ברודערס ווייב״", s: ["דריי ברידער: צוויי זענען חתונה מיט צוויי שוועסטער, און דער דריטער איז לעדיג", "איינער פון די מענער פון די שוועסטער איז געשטארבן, און דער לעדיגער האט געמאכט א מאמר מיט זיין אלמנה", "דערנאך איז דער צווייטער געשטארבן – און איר שוועסטער פאלט אויך צו אים", { b: ["בית שמאי: זיין ווייב (מיטן מאמר) בלייבט, די צווייטע גייט ארויס צוליב אחות אשה", "בית הלל: זיין ווייב – גט און חליצה; זיין ברודערס ווייב – חליצה. אזוי איז די הלכה"] }, "ער פארלירט ביידע!"] },
  en: { t: "Woe to him for his wife, woe to him for his brother's wife", s: ["Three brothers: two married two sisters, the third is single", "One of the sisters' husbands dies, and the single brother makes a ma'amar with his widow", "Then the second husband dies – and her sister also falls to him", { b: ["Beis Shammai: his (ma'amar) wife stays; the other leaves as his wife's sister", "Beis Hillel: his wife needs a get and chalitza, his brother's wife chalitza – and this is the halacha"] }, "He loses both!"] }
}, "המשנה ג:ה וברטנורא – בסיכום הקודם נכתב בטעות שהאח השני עשה מאמר ומת");
fixD(3, 10, {
  he: { t: "כלות שהתחלפו בחופה", s: ["שני אנשים קידשו שתי נשים, ובשעת החופה התחלפו הכלות", "חייבים משום אשת איש (ועוד: אשת אח, אחות אשה, נדה – לפי המקרה)", "מפרישין אותן שלושה חודשים – שמא מעוברות", "ואז חוזרות לבעליהן; ובנות כהנים – נפסלו מן התרומה"] },
  yi: { t: "כלות וואס זענען פארביטן געווארן ביי דער חופה", s: ["צוויי מענער האבן מקדש געווען צוויי פרויען, און ביי דער חופה זענען די כלות פארביטן געווארן", "מ׳איז חייב פאר אשת איש (און נאך: אשת אח, אחות אשה, נדה – לויט דעם פאל)", "מ׳שיידט זיי אפ דריי חדשים – טאמער טראגן זיי", "דערנאך גייען זיי צוריק צו זייערע מענער; כהנים׳ס טעכטער – טארן מער נישט עסן תרומה"] },
  en: { t: "Brides swapped at the chuppah", s: ["Two men were each engaged to a woman, and at the chuppah the brides were swapped", "Liable for eishes ish (and also brother's wife, wife's sister, niddah – depending on the case)", "They are kept apart three months – in case they are pregnant", "Then they return to their husbands; kohanim's daughters can no longer eat teruma"] }
}, "המשנה ג:י – בסיכום הקודם נכתב ״שני אחים״, אבל המשנה מדברת בשני אנשים כלשהם");

/* ===================== YEVAMOS PEREK 4 ===================== */
fixBM("yevamos:4:3", 6, {
  he: (s) => s + " (הברטנורא: ״נכסים בחזקתן״ – נכסי צאן ברזל, ולא פירשו בית הלל אם בחזקת יורשי האשה או יורשי הבעל; ולענין דינא – יחלקו, אפילו לבית הלל.)",
  yi: (s) => s + " (דער ברטנורא: ״נכסים בחזקתן״ – מיינט נכסי צאן ברזל, און בית הלל האבן נישט מפרש געווען צי ביי די יורשים פון דער פרוי אדער פון דעם מאן; להלכה – טיילט מען זיך, אפילו לויט בית הלל.)",
  en: (s) => s + " (Bartenura: “the property stays where it is” refers to tzon barzel property, and Beis Hillel didn't say whether it goes to her heirs or the husband's; in practice they split it, even according to Beis Hillel.)"
}, "ברטנורא: ״נכסים בחזקתן. נכסי צאן ברזל... ולא פירשו בית הלל... ולענין דינא יחלקו אפילו לדברי בית הלל״");
fixBM("yevamos:4:7", 3, {
  he: (s) => s + " (ואין הלכה כרבי יהודה – הכונס את יבמתו זוכה בנכסי אחיו אפילו במקום אב.)",
  yi: (s) => s + " (די הלכה איז נישט ווי רבי יהודה – דער וואס איז מייבם באקומט זיין ברודערס נכסים אפילו ווען דער טאטע לעבט.)",
  en: (s) => s + " (The halacha does not follow Rabbi Yehuda – one who does yibum inherits his brother even when the father is alive.)"
}, "ברטנורא: ״ואין כן הלכה, אלא הכונס את יבמתו זכה בנכסי אחיו ואפילו במקום אב״");
fixBM("yevamos:4:8", 1, {
  he: (s) => s + " (בגמרא גורסים ״אבל המגרש״: אחות גרושה אסורה מן התורה – ולכן פטורה לגמרי; אחות חלוצה אסורה מדברי סופרים – ולכן חולצת ולא מתייבמת.)",
  yi: (s) => s + " (אין דער גמרא לערנט מען ״אבער דער וואס גט״: א געגטע׳ס שוועסטער איז אסור מן התורה – דעריבער אינגאנצן פטור; א חלוצה׳ס שוועסטער איז אסור מדרבנן – דעריבער חליצה, נישט יבום.)",
  en: (s) => s + " (The Gemara reads “but one who divorces”: a divorcee's sister is forbidden by Torah law – so she is fully exempt; a chalutza's sister only rabbinically – so chalitza, not yibum.)"
}, "ברטנורא: ״אלא אימא אבל המגרש... שאחות גרושה מדברי תורה... ואחות חלוצה מדברי סופרים״");
fixBM("yevamos:4:9", 4, {
  he: (s) => s + " (כשלא נשאר אח אחר; יבום אי אפשר – אחות גרושתו. והלכה כרבי יהודה בן בתירא.)",
  yi: (s) => s + " (ווען ס׳איז נישט געבליבן קיין אנדער ברודער; יבום גייט נישט – זי איז זיין געגטער ווייבס שוועסטער. די הלכה איז ווי רבי יהודה בן בתירא.)",
  en: (s) => s + " (When no other brother is left; yibum is impossible – she is his divorced wife's sister. The halacha follows Rabbi Yehuda ben Beseira.)"
}, "ברטנורא: ״אבל יבומי לא, משום דאחות גרושתו היא. ובגמרא פסיק הלכה כרבי יהודה בן בתירא״");
fixBM("yevamos:4:10", 0, {
  he: "– היבמה לא תחלוץ ולא תתייבם עד שיהיו לה שלושה חדשים (שמא מעוברת; וכל שאינה עולה ליבום – אינה עולה לחליצה).",
  yi: "– א יבמה טאר נישט טון חליצה אדער יבום ביז ס׳וועלן אריבער דריי חדשים (טאמער טראגט זי; און ווער ס׳קען נישט מתייבם ווערן – קען אויך נישט טון חליצה).",
  en: "A yevama may not do chalitza or yibum until three months have passed (in case she is pregnant; and whoever isn't fit for yibum isn't fit for chalitza either)."
}, "ברטנורא: ״כל העולה ליבום עולה לחליצה וכל שאינו עולה ליבום אינו עולה לחליצה״");
fixBM("yevamos:4:12", 2, {
  he: (s) => s + " (רבי עקיבא סובר שחלוצתו כאשתו ויש ממזר מחייבי לאוין – ואין הלכה כמותו.)",
  yi: (s) => s + " (רבי עקיבא האלט אז א חלוצה איז ווי זיין ווייב, און אז ס׳קומט ארויס א ממזר פון חייבי לאוין – די הלכה איז נישט ווי אים.)",
  en: (s) => s + " (Rabbi Akiva holds a chalutza is like his wife and that a mamzer can come from a plain prohibition – the halacha does not follow him.)"
}, "ברטנורא: ״וקסבר נמי רבי עקיבא יש ממזר מחייבי לאוין. ואינה הלכה״");
fixBM("yevamos:4:13", 3, {
  he: "– והלכה כדבריו – כל שאיסורו כרת, הוולד ממזר, חוץ מן הנדה; ומחייבי לאוין אין הוולד ממזר.",
  yi: "– און די הלכה איז ווי אים – וואו ס׳איז כרת איז דאס קינד א ממזר, חוץ פון א נדה; און פון חייבי לאוין איז נישט קיין ממזר.",
  en: "And the halacha follows him – wherever the prohibition is kares the child is a mamzer, except for niddah; from a plain prohibition there is no mamzer."
}, "ברטנורא: ״וכן הלכה, שכל שאיסורו איסור כרת הולד ממזר, חוץ מן הנדה. אבל מחייבי לאוין אין הולד ממזר״");
fixD(4, 13, {
  he: { t: "איזהו ממזר?", s: ["שלוש דעות:", { b: ["ר׳ עקיבא: אפילו מחייבי לאוין", "שמעון התימני: מחייבי כריתות – והלכה כמותו (חוץ מנדה)", "ר׳ יהושע: רק מחייבי מיתת בית דין"] }, "מותר באחות אשתו רק אחרי מיתת אשתו"] },
  yi: { t: "ווער איז א ממזר?", s: ["דריי שיטות:", { b: ["ר׳ עקיבא: אפילו פון חייבי לאוין", "שמעון התימני: פון חייבי כריתות – און אזוי איז די הלכה (חוץ פון נדה)", "ר׳ יהושע: נאר פון חייבי מיתת בית דין"] }, "א מאן מעג חתונה האבן מיט זיין ווייבס שוועסטער נאר נאך זיין ווייבס פטירה"] },
  en: { t: "Who is a mamzer?", s: ["Three opinions:", { b: ["R' Akiva: even from a plain prohibition", "Shimon HaTimni: from kares prohibitions – and the halacha follows him (except niddah)", "R' Yehoshua: only from beis-din death penalties"] }, "A man may marry his wife's sister only after his wife has passed away"] }
}, "הסיכום הקודם צירף את רבי יהושע לרבי עקיבא כ״רחב יותר״ – אבל שיטתו היא הצרה ביותר (רק מיתת בית דין)");

/* ===================== YEVAMOS PEREK 5 ===================== */
const AKIVA_NOTE = {
  he: " (משנה זו כרבי עקיבא, שאין קידושין תופסין בחייבי לאוין; אבל הלכה כחכמים – אם קידשה אחר חליצה, צריכה ממנו גט.)",
  yi: " (די משנה איז לויט רבי עקיבא, אז קידושין כאפן נישט ביי חייבי לאוין; אבער די הלכה איז ווי די חכמים – אויב ער האט זי מקדש געווען נאך דער חליצה, דארף זי פון אים א גט.)",
  en: " (This mishna follows Rabbi Akiva, that kiddushin don't take effect with a plain prohibition; but the halacha follows the Chachamim – if he made kiddushin after chalitza, she needs a get from him.)"
};
fixBM("yevamos:5:1", 8, { he: (s) => s + " (וכן הלכה כחכמים.)", yi: (s) => s + " (און די הלכה איז ווי די חכמים.)", en: (s) => s + " (The halacha follows the Chachamim.)" }, "ברטנורא: ״יש גט אחר גט... וכן הלכה״");
fixBM("yevamos:5:2", 1, {
  he: (s) => s + " (ואם רצה לכנוס – לא יכנוס, כיון שהתחיל בגירושין עומד עליו ״לא יבנה״.)",
  yi: (s) => s + " (און אויב ער וויל זי נעמען – טאר ער נישט, ווייל ער האט אנגעהויבן מיט א גט, און עס שטייט ״לא יבנה״.)",
  en: (s) => s + " (And if he wants to take her – he may not, since he began with divorce, “he shall not build” applies.)"
}, "ברטנורא: ״ואם רצה לכנוס לא יכנוס, דכיון דהתחיל בגירושין קיימא עליה בלא יבנה״");
fixBM("yevamos:5:3", 1, {
  he: (s) => s + " (ואסור לקיימה – משעה שנתן גט עומד עליו ״לא יבנה״.)",
  yi: (s) => s + " (און ער טאר זי נישט האלטן – פון ווען ער האט געגעבן א גט שטייט ״לא יבנה״.)",
  en: (s) => s + " (He may not keep her – once he gave a get, “he shall not build” applies.)"
}, "ברטנורא: ״נתן גט ובעל. אסור לקיימה, שמשעה שנתן גט קיימא עליה בלא יבנה״");
fixBM("yevamos:5:3", 3, { he: (s) => s + AKIVA_NOTE.he, yi: (s) => s + AKIVA_NOTE.yi, en: (s) => s + AKIVA_NOTE.en },
  "ברטנורא: ״הא מתניתין רבי עקיבא היא... ואינה הלכה, אלא הלכה כחכמים, שאומרים יש אחר חליצה כלום״");
fixBM("yevamos:5:4", 8, { he: (s) => s + AKIVA_NOTE.he, yi: (s) => s + AKIVA_NOTE.yi, en: (s) => s + AKIVA_NOTE.en },
  "ברטנורא: ״כרבי עקיבא דאמר אין קדושין תופסין בחייבי לאוין. ואינה הלכה״");
fixBM("yevamos:5:5", 0, {
  he: (s) => s + " (בחלק הראשון – אחרי חליצה; ובחלק השני, שמתחיל בבעילה – צריך לומר ״אין אחר ביאה כלום״: מה שעשה אחר כך אינו כלום, ומותר בקרובות השנייה.)",
  yi: (s) => s + " (דער ערשטער טייל רעדט נאך חליצה; און דער צווייטער טייל, וואס הייבט אן מיט בעילה – דארף מען זאגן ״נאך ביאה איז גארנישט״: וואס ער טוט דערנאך איז גארנישט, און ער מעג די צווייטע׳ס קרובות.)",
  en: (s) => s + " (The first half is after chalitza; the second half, which starts with yibum, really means “nothing counts after yibum”: whatever he does afterwards is nothing, and the second woman's relatives remain permitted to him.)"
}, "ברטנורא: ״אין אחר חליצה כלום. ארישא קאי. ואסיפא צריך למימר אין אחר ביאה כלום״");

/* ===================== YEVAMOS PEREK 6 ===================== */
fixBM("yevamos:6:1", 2, {
  he: (s) => s.replace(/\s*–\s*$/, "") + ", אחד המערה ואחד הגומר –",
  yi: (s) => s.replace(/\s*–\s*$/, "") + ", סיי ״המערה״ סיי ״הגומר״ –",
  en: (s) => s.replace(/\s*–\s*$/, "") + ", whether only begun or completed –"
}, "המשנה: ״אחד המערה ואחד הגומר״ – חסר בביאור");
fixBM("yevamos:6:1", 3, {
  he: (s) => s + " (וזכה בנחלה; ואם רוצה להוציאה – בגט. ואפילו לא נתכוונו שניהם למצוה – ״יבמה יבא עליה״ מכל מקום.)",
  yi: (s) => s + " (און ער ירשנט די נחלה; און אויב ער וויל זיך שיידן – מיט א גט. אפילו ביידע האבן נישט געמיינט די מצוה – ״יבמה יבא עליה״ ווי ס׳איז.)",
  en: (s) => s + " (He inherits; if he wants to part from her – with a get. Even if neither intended the mitzva – “her yavam shall come to her” in any way.)"
}, "ברטנורא: ״קנה. וזכה בנחלה, ויוצאת בגט... אפילו היכא דתרוייהו לא מכווני למצוה... יבמה יבא עליה, מכל מקום״");
fixBM("yevamos:6:2", 2, {
  he: "– פסל אותה לכהונה (משום זונה, אפילו נאנסה). ובממזרת ונתינה לישראל – אין זה לענין כהונה, אלא שחייב מלקות אפילו בהעראה כגמר ביאה,",
  yi: "– האט ער זי פסול געמאכט פאר כהונה (אלס זונה, אפילו זי איז געווען אנוסה). און ביי א ממזרת אדער נתינה מיט א ישראל – איז עס נישט וועגן כהונה, נאר אז ער באקומט מלקות אפילו ביי א התחלה, ווי ביי א גאנצע ביאה,",
  en: "he made her unfit for kehuna (as a “zona”, even if she was forced). For a mamzeres or nesina with a Yisrael it isn't about kehuna – it means he gets lashes even for a mere beginning, as for a complete act,"
}, "ברטנורא: ״פסלה לכהונה משום זונה... ממזרת ונתינה לישראל. לאו אפסולה לכהונה קאי... אלא לענין העראה נקט ליה, למלקי עלה״");
fixBM("yevamos:6:3", 1, { he: (s) => s + " (ואין הלכה כמותם.)", yi: (s) => s + " (די הלכה איז נישט ווי זיי.)", en: (s) => s + " (The halacha does not follow them.)" }, "ברטנורא: ״ולית הלכתא כוותייהו, אלא אף מן הארוסין לא יאכלו בתרומה״");
fixBM("yevamos:6:4", 3, { he: (s) => s + " (ואין הלכה כמותם.)", yi: (s) => s + " (די הלכה איז נישט ווי זיי.)", en: (s) => s + " (The halacha does not follow them.)" }, "ברטנורא: ״רבי אלעזר ורבי שמעון מכשירין. ולית הלכתא כוותייהו״");
fixBM("yevamos:6:5", 0, {
  he: (s) => s + " (והוא הדין לישראל; ״כהן״ נאמר רק בגלל מחלוקת רבי יהודה.)",
  yi: (s) => s + " (די זעלבע א ישראל; ״כהן״ שטייט נאר צוליב רבי יהודה׳ס מחלוקת.)",
  en: (s) => s + " (The same applies to a Yisrael; “kohen” is mentioned only because of Rabbi Yehuda's dispute.)"
}, "ברטנורא: ״והוא הדין לישראל. ולא נקט כהן אלא משום פלוגתא דרבי יהודה״");
fixBM("yevamos:6:5", 2, {
  he: (s) => s + " (בעילת זנות – כגון מחייבי לאוין או עשה, וכל שכן כריתות; אבל פנויה לא נעשתה זונה. והלכה כחכמים, ולא כרבי יהודה.)",
  yi: (s) => s + " (בעילת זנות – למשל פון חייבי לאוין אדער עשה, און כל שכן כריתות; אבער א פנויה ווערט נישט קיין זונה. די הלכה איז ווי די חכמים, נישט ווי רבי יהודה.)",
  en: (s) => s + " (A forbidden union – e.g. a plain or positive prohibition, all the more so kares; an unmarried woman with an unmarried man is not made a zona. The halacha follows the Chachamim, not Rabbi Yehuda.)"
}, "ברטנורא: ״ואין הלכה כרבי יהודה... ושנבעלה בעילת זנות. כגון חייבי לאוין או חייבי עשה... אבל הבא על הפנויה לא עשאה זונה״");
fixBM("yevamos:6:6", 3, {
  he: (s) => s + " (הימים שישבו בחוץ לארץ, או שהיו חולים או חבושים – אינם עולים למניין.)",
  yi: (s) => s + " (די צייט וואס זיי האבן געוואוינט אין חוץ לארץ, אדער זענען געווען קראנק אדער ארעסטירט – ווערט נישט גערעכנט.)",
  en: (s) => s + " (Time spent outside Eretz Yisrael, or while ill or imprisoned, doesn't count toward the ten years.)"
}, "ברטנורא: ״וימים שישב עמה בחוצה לארץ לא עלו מן המנין... חולים או חבושים... אין עולין למנין״");
fixBM("yevamos:6:6", 8, { he: (s) => s + " (ואין הלכה כמותו.)", yi: (s) => s + " (די הלכה איז נישט ווי אים.)", en: (s) => s + " (The halacha does not follow him.)" }, "ברטנורא: ״רבי יוחנן בן ברוקא אומר וכו׳. ולית הלכתא כוותיה״");

/* ===================== YEVAMOS PEREK 7 – summaries ===================== */
fixD(7, 1, {
  he: { t: "עבדי מלוג ועבדי צאן ברזל", s: ["אלמנה לכהן גדול, או גרושה וחלוצה לכהן – היא חללה", { b: ["עבדי מלוג – שלה → לא יאכלו בתרומה", "עבדי צאן ברזל – באחריות הבעל, שלו → יאכלו"] }] },
  yi: { t: "עבדי מלוג און עבדי צאן ברזל", s: ["אן אלמנה ביי א כהן גדול, אדער א געגטע אדער חלוצה ביי א כהן – זי איז א חללה", { b: ["עבדי מלוג – אירע → עסן נישט קיין תרומה", "עבדי צאן ברזל – אויפן מאנס אחריות, זיינע → עסן יא"] }] },
  en: { t: "Melog and tzon barzel slaves", s: ["A widow married to a Kohen Gadol, or a divorcee or chalutza to a kohen – she is a chalala", { b: ["Melog slaves – hers → no teruma", "Tzon barzel slaves – the husband's responsibility, his → they eat"] }] }
}, "המשנה ז:א – הסיכום הקודם לא הזכיר שמדובר בנשואה באיסור (חללה)");
fixD(7, 4, {
  he: { t: "פוסלין ולא מאכילין", s: ["עובר, יבם, אירוסין, חרש ובן תשע שנים ויום אחד", "פוסלים בת כהן מתרומה, ואינם מאכילים בת ישראל", "נפל הבית עליו ועל בת אחיו (אשתו), ואין ידוע מי מת ראשון → צרתה חולצת ולא מתייבמת"] },
  yi: { t: "פוסלין ולא מאכילין", s: ["א עובר, א יבם, ארוסין, א חרש, און ניין יאר און איין טאג", "פסל׳ן א כהן׳ס טאכטער פון תרומה, און מאכיל׳ן נישט א ישראל׳ס טאכטער", "דאס הויז איז געפאלן אויף אים און זיין ברודערס טאכטער (זיין ווייב), מ׳ווייסט נישט ווער ערשט → איר צרה: חליצה, נישט יבום"] },
  en: { t: "They disqualify but don't feed", s: ["An unborn child, a yavam, engagement, a deaf-mute, a boy of nine years and a day", "Disqualify a kohen's daughter from teruma, but don't feed a Yisrael's daughter", "A house fell on him and his brother's daughter (his wife), unknown who died first → her tzara: chalitza, not yibum"] }
}, "המשנה ז:ד – ״בת אחיו״ ולא סתם ״אשתו״; בת אחיו – ערוה ליבם");

/* ===================== YEVAMOS PEREK 5 – Rashi on the Gemara (50a–53b) ===================== */
fixBM("yevamos:5:1", 1, {
  he: "– אין גט אחר גט: שתי יבמות לפני יבם אחד (או שני יבמים ליבמה אחת), נתן גט לחנה ואחר כך גט לפנינה – הגט השני אינו כלום, ומותר בקרובות פנינה; כי אם הראשון הועיל – כבר פקעה הזיקה של שתיהן, ואם לא הועיל – גם השני לא יועיל,",
  yi: "– אין גט אחר גט: צוויי יבמות ביי איין יבם (אדער צוויי יבמין ביי איין יבמה), ער האט געגעבן א גט פאר חנה און דערנאך פאר פנינה – דער צווייטער גט איז גארנישט, און ער מעג פנינה׳ס קרובות; ווייל אויב דער ערשטער האט געהאלפן – איז שוין אוועק די זיקה פון ביידע, און אויב נישט – העלפט דער צווייטער אויך נישט,",
  en: "No get after a get: two yevamos before one yavam (or two yavamin with one yevama), he gave Chana a get and then Pninah – the second get is nothing, and Pninah's relatives stay permitted to him; if the first worked, the bond of both is already gone, and if it didn't, the second won't either,"
}, "רש״י יבמות נ.: ״שתי יבמות לאדם אחד מאח אחד ונתן גט לזו וגט לזו אינו אסור בקרובות שניה... וכן שני יבמין ליבמה אחת״");
fixBM("yevamos:5:1", 6, {
  he: (s) => s + " (כי הגט הראשון לא דחה את הזיקה לגמרי – עדיין צריכה חליצה – ולכן גם השני מועיל ואסור בקרובות השנייה – רש״י)",
  yi: (s) => s + " (ווייל דער ערשטער גט האט נישט אינגאנצן אוועקגעשטופט די זיקה – זי דארף נאך חליצה – דעריבער העלפט אויך דער צווייטער, און ער טאר נישט די צווייטע׳ס קרובות – רש״י)",
  en: (s) => s + " (the first get didn't remove the bond completely – she still needs chalitza – so the second works too, and the second's relatives become forbidden – Rashi)"
}, "רש״י: ״יש גט אחר גט – דקמא לא דחה לגמרי... הלכך אהני בתרא והויא גרושתו ואסור בקרובותיה״");
fixBM("yevamos:5:4", 5, {
  he: "– גט לחנה וגט לפנינה – צריכות חליצה, כל אחת מהן (רש״י: אין אחת פוטרת את חברתה).",
  yi: "– א גט פאר חנה און א גט פאר פנינה – דארפן זיי חליצה, יעדע איינע (רש״י: קיינע פּטר׳ט נישט די אנדערע).",
  en: "A get to Chana and a get to Pninah – they need chalitza, each one of them (Rashi: neither frees the other)."
}, "רש״י יבמות נא: ״צריכות – משמע חליצה לכל אחת, דכיון דחליצת שתיהן רעועה אין אחת מהן פוטרת חברתה״");
