// Picture-first content for Sukkah, Shabbos and Eruvin.
// Text steps are [en,he,yi]; {b:[[en,he,yi],...]} two sides; {pics:[[picId,[en,he,yi],verdict]]}
(function(){
const P=window.PIC;
Object.assign(P,{
 sk_tall:{s:"sk3",h:"tall",house:1}, sk_low:{s:"sk3",h:"low",house:1}, sk_2w:{s:"sk3",walls:2,house:1,guy:140}, sk_3w:{s:"sk3",walls:3,house:1,guy:140},
 sk_sun:{s:"sk3",pc:[7,.3]}, sk_shade:{s:"sk3",pc:[7,.84],dim:1,guy:140}, sk_good:{s:"sk3",dim:1,house:1,guy:140},
 sk_old:{s:"sk3",cal:"30+",house:1}, sk_chag:{s:"sk3",cal:"🌿",house:1},
 sk_tree:{s:"sk3",tree:1,treebg:0,house:1}, sk_upper:{s:"sk3",upper:1,y1:96,house:1},
 sk_sheet_over:{s:"sk3",sheet:"over",house:1}, sk_sheet_under:{s:"sk3",sheet:"under",house:1},
 sk_bed_flat:{s:"sk3",canopy:"flat",house:1}, sk_bed_slope:{s:"sk3",canopy:"slope",house:1},
 sk_vine:{s:"sk3",sech:"vine",house:1}, sk_leaves:{s:"sk3",house:1},
 sk_bundle:{s:"sk3",sech:"bundle",house:1}, sk_loose:{s:"sk3",sech:"loose",house:1},
 sk_boards:{s:"sk3",sech:"boards",house:1}, sk_oneboard:{s:"sk3",sech:"oneboard",house:1},
 sk_ceiling:{s:"sk3",sech:"ceiling",house:1}, sk_loosened:{s:"sk3",sech:"loosened",house:1}, sk_removed:{s:"sk3",sech:"removed",house:1},
 sk_spits:{s:"sk3",sech:"spits",house:1}, sk_hay:{s:"sk3",hay:1,desert:1},
 sk_hang:{s:"sk3",lift:22,house:1}, sk_gaptop:{s:"sk3",gap:.22,house:1},
 sk_house4:{s:"sk3",roof:.3,house:1}, sk_house3:{s:"sk3",roof:.16,roofLbl:["less than 4 amos","פחות מ־4 אמות","ווייניגער ווי 4 אמות"],house:1},
 sk_cone:{s:"sk3",cone:1,house:1}, sk_lean:{s:"sk3",lean:1}, sk_mat:{s:"sk3",sech:"mat",house:1},
 sh_ani_in_give:{s:"hotzaah",arm:"ani",dir:"in"}, sh_ani_in_take:{s:"hotzaah",arm:"ani",dir:"out"},
 sh_bh_out_give:{s:"hotzaah",arm:"bh",dir:"out"}, sh_bh_out_take:{s:"hotzaah",arm:"bh",dir:"in"},
 sh_ani_meet_in:{s:"hotzaah",arm:"ani",meet:1,dir:"in"}, sh_ani_meet_out:{s:"hotzaah",arm:"ani",meet:1,dir:"out"},
 sh_bh_meet_out:{s:"hotzaah",arm:"bh",meet:1,dir:"out"}, sh_bh_meet_in:{s:"hotzaah",arm:"bh",meet:1,dir:"in"},
 ev_high:{s:"mavoi",high:1,kid:1}, ev_ok:{s:"mavoi",kid:1}, ev_wide:{s:"mavoi",wide:1,kid:1}, ev_tp:{s:"mavoi",wide:1,tp:1,korah:0},
 ev_lechi:{s:"mavoi",lechi:1,korah:0}, ev_korah:{s:"mavoi"}, ev_both:{s:"mavoi",lechi:1},
});
const PX=window.PX=window.PX||{};
const add=(mas,c,m,l,t,s)=>{(PX[mas]=PX[mas]||[]).push({c,m,l,en:{t:t[0],s:conv(s,0)},he:{t:t[1],s:conv(s,1)},yi:{t:t[2],s:conv(s,2)}})};
const conv=(s,li)=>s.map(x=>x.pics?x:x.b?{b:x.b.map(a=>a[li])}:x.li?{h:x.h?x.h[li]:"",li:x.li.map(a=>a[li])}:x[li]);

/* ============ SUKKAH PEREK 1 ============ */
add("sukkah",1,1,1,["How a sukkah must look","איך צריכה להיראות סוכה","ווי א סוכה דארף אויסזען"],[
 ["Let's look at sukkos and see which are kosher!","בואו נסתכל על סוכות ונראה אילו כשרות!","לאמיר קוקן אויף סוכות און זען וועלכע זענען כשר!"],
 {pics:[["sk_tall",["Taller than 20 amos (Rabbi Yehuda: kosher)","גבוהה יותר מעשרים אמה (רבי יהודה: כשרה)","העכער פון צוואנציג אמות (רבי יהודה: כשר)"],"p"],
        ["sk_low",["Lower than 10 tefachim","נמוכה מעשרה טפחים","נידעריגער פון צען טפחים"],"p"],
        ["sk_2w",["Only 2 walls","רק שתי דפנות","נאר צוויי ווענט"],"p"],
        ["sk_sun",["More sun than shade","חמתה מרובה מצלתה","מער זון ווי שאטן"],"p"],
        ["sk_shade",["10 tefachim to 20 amos, 3 walls, more shade","בין 10 טפחים ל־20 אמה, 3 דפנות, צל מרובה","פון 10 טפחים ביז 20 אמות, 3 ווענט, מער שאטן"],"k"]]},
 ["Is a sukkah taller than 20 amos kosher?","סוכה גבוהה למעלה מעשרים אמה – כשרה?","א סוכה העכער פון 20 אמות – כשר?"],
 {b:[["Tanna Kamma: pasul ✓","תנא קמא: פסולה ✓","תנא קמא: פסול ✓"],["Rabbi Yehuda: kosher","רבי יהודה: מכשיר","רבי יהודה: כשר"]]},
 ["What about an old sukkah – built more than 30 days before Sukkos?","ומה עם סוכה ישנה – שנבנתה יותר מ־30 יום לפני החג?","און וואס איז מיט אן אלטע סוכה – געבויט מער ווי 30 טעג פאר סוכות?"],
 {b:[["Beis Shammai: pasul","בית שמאי: פסולה","בית שמאי: פסול"],["Beis Hillel: kosher ✓","בית הלל: כשרה ✓","בית הלל: כשר ✓"]]},
 {pics:[["sk_old",["Built 30+ days before, not for Sukkos","נבנתה 30 יום לפני, לא לשם החג","געבויט 30 טעג פריער, נישט פאר סוכות"],"m"],
        ["sk_chag",["Built for Sukkos – even at the start of the year","נבנתה לשם החג – אפילו מתחילת השנה","געבויט פאר סוכות – אפילו פון אנהייב יאר"],"k"]]},
 ["Result: a sukkah made for the chag is always kosher","תוצאה: סוכה שנעשתה לשם החג – תמיד כשרה","קומט אויס: א סוכה וואס מ׳האט געמאכט פאר יום טוב איז אלעמאל כשר"]]);

add("sukkah",1,2,1,["Under a tree, and a sukkah on a sukkah","תחת האילן, וסוכה על גבי סוכה","אונטער א בוים, און א סוכה אויף א סוכה"],[
 ["The sechach must be the only thing above you","הסכך צריך להיות הדבר היחיד מעליך","דער סכך דארף זיין דאס איינציגע איבער דיר"],
 {pics:[["sk_tree",["Sukkah under a tree – like sitting inside a house","סוכה תחת האילן – כאילו עשאה בתוך הבית","סוכה אונטער א בוים – ווי אין שטוב"],"p"],
        ["sk_upper",["Sukkah on top of a sukkah: the top one is kosher, the bottom one is pasul","סוכה על גבי סוכה: העליונה כשרה, התחתונה פסולה","א סוכה אויף א סוכה: די אויבערשטע כשר, די אונטערשטע פסול"],"m"]]},
 ["If nobody can live in the top sukkah – is the bottom one kosher?","אם אין דיורין בעליונה – התחתונה כשרה?","אויב מ׳קען נישט וואוינען אין דער אויבערשטער – איז די אונטערשטע כשר?"],
 {b:[["Tanna Kamma: the bottom one is pasul ✓","תנא קמא: התחתונה פסולה ✓","תנא קמא: די אונטערשטע פסול ✓"],["Rabbi Yehuda: then the bottom one is kosher","רבי יהודה: אם אין דיורין בעליונה – התחתונה כשרה","רבי יהודה: דאן איז די אונטערשטע כשר"]]}]);

add("sukkah",1,3,1,["A sheet over or under the sechach","סדין מעל או מתחת לסכך","א ליילעך איבער אדער אונטער'ן סכך"],[
 ["A sheet is not sechach – it blocks the real sechach","סדין אינו סכך – הוא מפריע לסכך האמיתי","א ליילעך איז נישט קיין סכך – עס שטערט דעם אמת׳ן סכך"],
 {pics:[["sk_sheet_over",["Sheet on top because of the sun","סדין מעליה מפני החמה","א ליילעך אויבן צוליב דער זון"],"p"],
        ["sk_sheet_under",["Sheet underneath so leaves won't fall","סדין תחתיה מפני הנשר","א ליילעך אונטן אז די בלעטער זאלן נישט פאלן"],"p"],
        ["sk_bed_flat",["Sheet on four bed poles – a flat roof (kinof)","על גבי הקינוף – ארבעה עמודים, גג שטוח","אויף פיר שטאנגען איבערן בעט – א גלייכער דאך (קינוף)"],"p"],
        ["sk_bed_slope",["Sheet over two bed poles with a stick – sloping (niklitin)","על גבי נקליטי המטה – שני עמודים, משופע","אויף צוויי שטאנגען מיט א שטעקן – משופע (נקליטין)"],"k"]]},
 ["A sloping sheet has no roof, so it's not a 'tent' inside the sukkah","סדין משופע אין לו גג – ולכן אינו אוהל בתוך הסוכה","א שיפוע׳דיגע ליילעך האט נישט קיין דאך – דעריבער איז עס נישט קיין אוהל"]]);

add("sukkah",1,4,2,["What can be used for sechach?","במה מסככין?","מיט וואס מעג מען סככ'ן?"],[
 {pics:[["sk_vine",["A vine still growing, with sechach on top","גפן מחוברת וסכך על גבה","א וואקסנדיגער וויינשטאק מיט סכך אויף אים"],"p"],
        ["sk_leaves",["More sechach than vine – or the vine was cut","הסכך מרובה מהגפן – או שקצצה","מער סכך ווי וויינשטאק – אדער מ׳האט אים אפגעשניטן"],"k"]]},
 {h:["The rule – good sechach must be:","הכלל – סכך כשר צריך להיות:","דער כלל – כשר'ער סכך דארף זיין:"],li:[["🌱 grown from the ground","🌱 גידולו מן הארץ","🌱 געוואקסן פון דער ערד"],["✂️ no longer attached","✂️ תלוש","✂️ שוין אפגעריסן"],["🚫 not able to become tamei (not a keili or food)","🚫 אינו מקבל טומאה (לא כלי ולא אוכל)","🚫 נישט מקבל טומאה (נישט קיין כלי און נישט קיין עסן)"]]},
 ["Result: branches, reeds and leaves are kosher sechach","תוצאה: ענפים, קנים ועלים – סכך כשר","קומט אויס: צווייגן, קנים און בלעטער זענען כשר׳ער סכך"]]);

add("sukkah",1,5,1,["Bundles of straw or wood","חבילות של קש ועצים","בינטלעך שטרוי אדער האלץ"],[
 {pics:[["sk_bundle",["Sechach of tied bundles","סיכך בחבילות קשורות","סכך פון געבונדענע בינטלעך"],"p"],
        ["sk_loose",["Untie them – now kosher!","התירן – כשרה!","אויפגעבונדן – יעצט כשר!"],"k"]]},
 ["For walls – even tied bundles are fine","לדפנות – גם חבילות כשרות","פאר ווענט – אפילו בינטלעך זענען גוט"]]);

add("sukkah",1,6,2,["Boards for sechach","סיכוך בנסרים","ברעטער פאר סכך"],[
 ["May one make sechach with boards?","האם מסככין בנסרים?","מעג מען סככ׳ן מיט ברעטער?"],
 {b:[["Rabbi Yehuda: you may use boards ✓","רבי יהודה: מסככין בנסרים ✓","רבי יהודה: מ׳מעג סככ׳ן מיט ברעטער ✓"],["Rabbi Meir: no boards","רבי מאיר: אוסר","רבי מאיר: אסור"]]},
 {pics:[["sk_boards",["Sechach of thin boards","סכך של נסרים","סכך פון ברעטער"],"m"],
        ["sk_oneboard",["One board 4 tefachim wide – kosher, but don't sleep under it","נסר רחב 4 טפחים – כשרה, ובלבד שלא יישן תחתיו","איין ברעט 4 טפחים ברייט – כשר, נאר מ׳זאל נישט שלאפן דערונטער"],"k"]]}]);

add("sukkah",1,7,3,["A ceiling of boards with no plaster","תקרה שאין עליה מעזיבה","א דאך פון ברעטער אן ליים דערויף"],[
 ["A ceiling of nailed boards is like a house roof. How do you fix it?","תקרה של נסרים מסומרים היא כמו גג של בית. איך מתקנים?","א סטעליע פון צוגענאגלטע ברעטער איז ווי א דאך פון א הויז. ווי פאררעכט מען עס?"],
 {pics:[["sk_ceiling",["Closed ceiling of boards","תקרה סגורה של נסרים","א פארמאכטע סטעליע פון ברעטער"],"p"],
        ["sk_loosened",["Loosen them (shake them loose)","מפקפק – מזיז אותם","מפקפק – אויפרירן זיי"],"m"],
        ["sk_removed",["Take out every other board","נוטל אחת מבינתיים","ארויסנעמען יעדע צווייטע ברעט"],"m"]]},
 ["How is such a ceiling fixed?","כיצד מתקנים תקרה כזו?","ווי פאררעכט מען אזא סטעליע?"],
 {b:[["Rabbi Yehuda says Beis Shammai: loosen AND remove; Beis Hillel: loosen OR remove ✓","רבי יהודה אומר: בית שמאי – מפקפק ונוטל; בית הלל – מפקפק או נוטל ✓","רבי יהודה זאגט: בית שמאי – אויפרירן און ארויסנעמען; בית הלל – אויפרירן אדער ארויסנעמען ✓"],["Rabbi Meir: only removing helps, not loosening","רבי מאיר: נוטל אחת מבינתיים ואינו מפקפק","רבי מאיר: נאר ארויסנעמען, נישט אויפרירן"]]}]);

add("sukkah",1,8,2,["Metal spits, bed boards, and a haystack","שפודים, ארוכות המטה, וגדיש","שפיזן, בעט־ברעטער, און א הויפן תבואה"],[
 {pics:[["sk_spits",["Spits or bed boards with a bit more space than their width","שפודין עם רווח קצת יותר מהם","שפיזן מיט א ביסל מער פלאץ ווי זיי זענען ברייט"],"k"],
        ["sk_hay",["Digging a hole in a haystack","חוטט בגדיש","א לאך אויסגראבן אין א הויפן תבואה"],"p"]]},
 ["The space is filled with kosher sechach, so it works","את הרווח ממלאים בסכך כשר – וכך היא כשרה","דעם ליידיגן פלאץ פילט מען מיט כשר׳ע סכך – און עס איז כשר"],
 ["A haystack wasn't built to be a sukkah – it's just a hole","גדיש לא נעשה לשם סוכה – זה רק חור","א הויפן תבואה איז נישט געמאכט געווארן פאר א סוכה – ס׳איז נאר א לאך"]]);

add("sukkah",1,9,2,["Hanging walls and a gap in the sechach","דפנות תלויות והרחקת הסכך","הענגענדיגע ווענט און א שפאלט אין סכך"],[
 {pics:[["sk_hang",["Wall hangs down but stops 3 tefachim above the ground","דופן תלויה – גבוהה 3 טפחים מן הארץ","א וואנט הענגט אראפ, 3 טפחים איבער דער ערד"],"p"],
        ["sk_good",["Wall built up from the ground 10 tefachim – kosher","דופן מלמטה למעלה – 10 טפחים – כשרה","א וואנט פון אונטן ארויף 10 טפחים – כשר"],"k"],
        ["sk_gaptop",["Sechach 3 tefachim away from the wall","הרחיק את הסכך 3 טפחים מן הדופן","דער סכך איז 3 טפחים אוועק פון וואנט"],"p"]]},
 ["Why 3? Less than 3 tefachim counts as closed (lavud)","למה 3? פחות מ־3 טפחים – כסתום (לבוד)","פארוואס 3? ווייניגער ווי 3 טפחים ווערט גערעכנט פארמאכט (לבוד)"],
 ["A wall hanging from above that stops 3 tefachim over the ground – kosher?","דופן המשולשלת מלמעלה למטה – כשרה?","א וואנט וואס הענגט אראפ – כשר?"],
 {b:[["Tanna Kamma: pasul ✓","תנא קמא: פסולה ✓","תנא קמא: פסול ✓"],["Rabbi Yosi: kosher if it is 10 tefachim tall – like a wall built from below","רבי יוסי: כשם שמלמטה למעלה עשרה – כך מלמעלה למטה עשרה","רבי יוסי: כשר אויב זי איז 10 טפחים הויך"]]}]);

add("sukkah",1,10,3,["A house with a hole in the roof","בית שנפחת","א הויז מיט א לאך אין דאך"],[
 ["You put sechach in the hole. The roof between the wall and the sechach is like a 'bent wall' (dofen akumah)","שמים סכך בחור. התקרה שבין הכותל לסכך היא כדופן עקומה","מ׳לייגט סכך אין לאך. דער דאך צווישן וואנט און סכך איז ווי א געבויגענע וואנט (דופן עקומה)"],
 {pics:[["sk_house4",["4 amos of roof between the wall and the sechach","4 אמות תקרה בין הכותל לסכך","4 אמות דאך צווישן וואנט און סכך"],"p"],
        ["sk_house3",["Less than 4 amos","פחות מ־4 אמות","ווייניגער ווי 4 אמות"],"k"]]},
 ["The same for a courtyard with a covered porch, and for a big sukkah with pasul sechach all around","וכן חצר המוקפת אכסדרה, וסוכה גדולה שהקיפוה בסכך פסול","די זעלבע איז ביי א הויף מיט א גאניק, און א גרויסע סוכה מיט פסול׳ן סכך ארום"]]);

add("sukkah",1,11,2,["A pointed sukkah, and a reed mat","סוכה כמין צריף, ומחצלת","א שפיציגע סוכה, און א מחצלת"],[
 {pics:[["sk_cone",["Shaped like a tent (no flat roof)","כמין צריף – בלי גג","ווי א געצעלט – אן א דאך"],"m"],
        ["sk_lean",["Sechach leaning against a wall","סמכה לכותל","סכך אנגעלענט אויף א וואנט"],"m"]]},
 ["A sukkah shaped like a tent, or leaning on a wall – kosher?","סוכה כמין צריף או שסמכה לכותל – כשרה?","א סוכה ווי א געצעלט, אדער אנגעלענט אן א וואנט – כשר?"],
 {b:[["Rabbi Eliezer: pasul – it has no roof ✓","רבי אליעזר: פסולה – אין לה גג ✓","רבי אליעזר: פסול – ס׳האט נישט קיין דאך ✓"],["Chachamim: kosher","חכמים: כשרה","חכמים: כשר"]]},
 {pics:[["sk_mat",["A big reed mat – depends what it was made for","מחצלת קנים גדולה – תלוי לשם מה נעשתה","א גרויסע מחצלת פון קנים – ס׳ווענדט זיך פאר וואס מ׳האט זי געמאכט"],""]]},
 ["A reed mat – when may it be used as sechach?","מחצלת קנים – מתי מסככין בה?","א מחצלת פון קנים – ווען מעג מען סככ׳ן דערמיט?"],
 {b:[["Tanna Kamma: a big mat – depends what it was made for (for lying → tamei, not sechach; for sechach → kosher); a small one is for lying ✓","תנא קמא: גדולה – תלוי לשם מה עשאה (לשכיבה – מקבלת טומאה ואין מסככין; לסכוך – מסככין) ✓","תנא קמא: א גרויסע – ווענדט זיך פאר וואס מ׳האט זי געמאכט ✓"],["Rabbi Eliezer: small or big – the same (plain mats are for lying)","רבי אליעזר: אחת קטנה ואחת גדולה","רבי אליעזר: סיי קליין סיי גרויס – די זעלבע"]]}]);

/* ============ SHABBOS 1:1 ============ */
add("shabbos",1,1,3,["Passing things in and out on Shabbos","יציאות השבת – הוצאה מרשות לרשות","טראגן אריין און ארויס שבת"],[
 ["A home owner is inside, a poor man is outside, with a window between them","בעל הבית בפנים, העני בחוץ, וחלון ביניהם","דער בעל הבית איז אינעווייניג, דער ארעמאן איז אינדרויסן, מיט א פענסטער צווישן זיי"],
 ["The rule: one person must BOTH pick up (akirah) AND put down (hanachah) to be chayav","הכלל: חייב רק מי שעשה גם עקירה וגם הנחה","דער כלל: מ׳איז נאר חייב ווען דער זעלבער מענטש טוט סיי עקירה (אויפהייבן) סיי הנחה (אוועקלייגן)"],
 {pics:[["sh_ani_in_give",["Poor man reaches in and puts it in the owner's hand → poor man chayav","העני פשט ידו לפנים ונתן לבעל הבית → העני חייב","דער ארעמאן לייגט עס אריין אין בעל הבית׳ס האנט: ער איז חייב"],"chiyuv"],
        ["sh_ani_in_take",["Poor man reaches in, takes it from the owner's hand, brings it out → poor man chayav","העני נטל מיד בעל הבית והוציא → העני חייב","דער ארעמאן נעמט פון בעל הבית׳ס האנט און טראגט ארויס: ער איז חייב"],"chiyuv"],
        ["sh_bh_out_give",["Owner reaches out and puts it in the poor man's hand → owner chayav","בעל הבית פשט ידו לחוץ ונתן לעני → בעל הבית חייב","דער בעל הבית גיט עס ארויס פאר דעם ארעמאן: ער איז חייב"],"chiyuv"],
        ["sh_bh_out_take",["Owner reaches out, takes from the poor man, brings it in → owner chayav","בעל הבית נטל מיד העני והכניס → בעל הבית חייב","דער בעל הבית נעמט פון ארעמאן און טראגט אריין: ער איז חייב"],"chiyuv"]]},
 ["Now: each one did only half the job","ועכשיו: כל אחד עשה רק חצי מלאכה","יעצט: יעדער האט געטון נאר א האלבע מלאכה"],
 {pics:[["sh_ani_meet_in",["Poor man's hand is inside – the owner takes it from his hand","יד העני בפנים – ובעל הבית נטל מתוכה","דעם ארעמאנ׳ס האנט איז אינעווייניג – דער בעל הבית נעמט עס פון זיין האנט"],"patur"],
        ["sh_ani_meet_out",["Owner puts it into the poor man's hand – the poor man brings it out","בעל הבית נתן לתוכה – והעני הוציא","דער בעל הבית לייגט עס אים אין האנט – דער ארעמאן טראגט עס ארויס"],"patur"],
        ["sh_bh_meet_out",["Owner's hand is outside – the poor man takes it","יד בעל הבית בחוץ – והעני נטל מתוכה","דעם בעל הבית׳ס האנט איז אינדרויסן – דער ארעמאן נעמט עס"],"patur"],
        ["sh_bh_meet_in",["Poor man puts it into the owner's hand – the owner brings it in","העני נתן לתוכה – ובעל הבית הכניס","דער ארעמאן לייגט עס אים אין האנט – דער בעל הבית טראגט עס אריין"],"patur"]]},
 ["Result: 2 inside + 2 outside = chayav; 2 + 2 more = patur, but still not allowed","תוצאה: ב׳ שהן ד׳ בפנים, וב׳ שהן ד׳ בחוץ; ובמקום שפטורים – עדיין אסור","רעזולטאט: 2 וואס זענען 4 אינעווייניג און 2 וואס זענען 4 אינדרויסן; וואו מ׳איז פטור – איז פונדעסטוועגן אסור"]]);

/* ============ ERUVIN 1:1–1:2 ============ */
add("eruvin",1,1,2,["How tall and how wide may an alley be?","מבוי – גובה ורוחב","ווי הויך און ווי ברייט מעג א געסל זיין?"],[
 ["An alley (mavoi) gets a beam (korah) on top so you may carry in it on Shabbos","למבוי שמים קורה כדי שיהיה מותר לטלטל בו בשבת","אויף א געסל (מבוי) לייגט מען א קורה אז מ׳זאל מעגן טראגן שבת"],
 {pics:[["ev_high",["Beam higher than 20 amos → must lower it","קורה גבוהה מעשרים אמה → ימעט","א קורה העכער פון 20 אמות דארף מען מאכן נידעריגער"],"fix"],
        ["ev_ok",["Beam between 10 tefachim and 20 amos","קורה בין 10 טפחים ל־20 אמה","א קורה פון 10 טפחים ביז 20 אמות"],"good"],
        ["ev_wide",["Alley wider than 10 amos → must make it narrower","רחב מעשר אמות → ימעט","א געסל ברייטער ווי 10 אמות דארף מען מאכן שמעלער"],"fix"],
        ["ev_tp",["Wide alley with a door-frame (tzuras hapesach) → fine","רחב, אבל יש לו צורת הפתח → אין צריך למעט","א ברייט געסל מיט א צורת הפתח איז כשר"],"good"]]},
 ["Rabbi Yehuda: a high beam doesn't need lowering","רבי יהודה: גבוה – אינו צריך למעט","רבי יהודה: א הויכע קורה דארף מען נישט אראפלאזן"]]);

add("eruvin",1,2,2,["Lechi or korah?","לחי או קורה?","לחי אדער קורה?"],[
 ["What makes an alley ready for carrying?","מה מכשיר מבוי לטלטל בו?","מיט וואס ווערט א געסל כשר צו טראגן?"],
 {pics:[["ev_lechi",["Only a side post (lechi)","לחי בלבד","נאר א לחי (א שטאנג פון דער זייט)"],"m"],
        ["ev_korah",["Only a beam (korah)","קורה בלבד","נאר א קורה (א באלקן אויבן)"],"m"],
        ["ev_both",["Both lechi and korah","לחי וקורה","מ׳האט ביידע, א לחי און א קורה"],"good"]]},
 {b:[["Beis Shammai: lechi AND korah","בית שמאי: לחי וקורה","בית שמאי: מ׳דארף א לחי און א קורה"],["Beis Hillel: lechi OR korah","בית הלל: לחי או קורה","בית הלל: איינס איז גענוג"]]},
 ["Rabbi Eliezer: two lechis","רבי אליעזר: לחיין","רבי אליעזר: מ׳דארף צוויי לחיים"],
 ["A student said for Rabbi Yishmael: they only argue on an alley 4–10 amos wide. Rabbi Akiva: they argue on both","תלמיד אמר משום רבי ישמעאל: נחלקו רק ברחב מ־4 עד 10 אמות. רבי עקיבא: על זה ועל זה נחלקו","א תלמיד האט געזאגט אין נאמען פון רבי ישמעאל: זיי קריגן זיך נאר ביי 4 ביז 10 אמות. רבי עקיבא: אויף ביידע"]]);
})();
