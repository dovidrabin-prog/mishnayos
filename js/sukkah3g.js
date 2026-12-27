// Sukkah perek 3 – extra pictures from the Gemara (29b–36b), original drawings
(function(){
const R=(en,he,yi)=>[en,he,yi];
Object.assign(window.PIC=window.PIC||{},{
 gl_dry:{s:"lulavx",dry:1},gl_drytop:{s:"lulavx",dryTop:1},gl_cut:{s:"lulavx",cut:1},gl_cutmid:{s:"lulavx",cut:"mid"},
 gl_splitd:{s:"lulavx",split:"deep"},gl_split:{s:"lulavx",split:1},gl_spread:{s:"lulavx",spread:1},gl_sep:{s:"lulavx",sep:1},
 gl_fwd:{s:"lulavx",bend:"fwd"},gl_back:{s:"lulavx",bend:"back"},gl_side:{s:"lulavx",bend:"side"},gl_kavush:{s:"lulavx",bend:"kavush"},
 gl_hard:{s:"lulavx",hard:1},gl_thorn:{s:"lulavx",thorn:1},gl_fork:{s:"lulavx",fork:1},
 gt_sickle:{s:"tool",k:"sickle"},gt_saw:{s:"tool",k:"saw"},gt_compass:{s:"tool",k:"compass"},
 gl_meas:{s:"lulavMeasure"},g_amah5:{s:"amah",from:5},g_amah6:{s:"amah",from:6},
 gh_ok:{s:"hadasx"},gh_shote:{s:"hadasx",shote:1},gh_dry:{s:"hadasx",dry:1},gh_cut:{s:"hadasx",cut:1},gh_tmara:{s:"hadasx",cut:1,tmara:1},
 gh_bare:{s:"hadasx",bare:1},gh_bk:{s:"hadasx",berries:{n:14,c:"k"}},gh_bfew:{s:"hadasx",berries:{n:3,c:"k"}},gh_bg:{s:"hadasx",berries:{n:12,c:"g"}},gh_br:{s:"hadasx",berries:{n:12,c:"r"}},
 ga_ok:{s:"aravahx"},ga_tz:{s:"aravahx",tz:1},ga_chilfa:{s:"aravahx",saw:1},ga_leaves:{s:"leaves2"},ga_cut:{s:"aravahx",cut:1},
 ga_bare:{s:"aravahx",bare:1},ga_wilt:{s:"aravahx",wilt:1},ga_dry:{s:"aravahx",dry:1},
 ge_ok:{s:"etrog"},ge_dry:{s:"etrog",col:"d"},ge_kushi:{s:"etrog",col:"k"},ge_karsi:{s:"etrog",col:"g"},ge_ripe:{s:"etrog",col:"gy"},ge_white:{s:"etrog",col:"w"},
 ge_peel:{s:"etrog",peel:1},ge_chot1:{s:"etrog",chotem:1,spots:{n:1,where:"chotem",big:1}},ge_body1:{s:"etrog",spots:{n:1,where:"body",big:1}},
 ge_body3:{s:"etrog",spots:{n:3,where:"body",big:1}},ge_rov:{s:"etrog",spots:{n:40,where:"rov"}},
 ge_hole:{s:"etrog",hole:"chaser"},ge_holek:{s:"etrog",hole:"small"},ge_cutk:{s:"etrogCut",hole:"shallow"},ge_cutp:{s:"etrogCut",hole:"deep"},ge_cut:{s:"etrogCut"},
 ge_crack:{s:"etrog",crack:1},ge_nopit:{s:"etrog",pitom:"off"},ge_nooketz:{s:"etrog",oketz:"off"},ge_nodad:{s:"etrog",pitom:"shoshanta"},ge_never:{s:"etrog",pitom:"none"},
 ge_round:{s:"etrog",shape:"round"},ge_mold:{s:"etrog",shape:"mold"},ge_twin:{s:"etrog",shape:"tiyom"},
 ge_nut:{s:"etrog",cmp:"nut"},ge_egg:{s:"etrog",cmp:"egg"},ge_two1:{s:"etrog",hands:"one2",col:"g"},ge_big2:{s:"etrog",hands:"two",h:150,col:"g"}
});
const P="p",K="k",M="m";
const G={
 1:[R("📖 From the Gemara (29b–32a): the lulav","📖 מן הגמרא (כט: – לב.): הלולב","📖 פון דער גמרא (כט: – לב.): דער לולב"),[
  ["gl_dry",R("Dry – leaf crumbles under a fingernail","יבש – נפרך בציפורן","טרוקן – צעברעקלט זיך מיטן נאגל"),P],
  ["gl_drytop",R("Only the top dried (Raavad: pasul, like an esrog's tip)","יבש ראשו (ראב״ד: פסול כחוטם האתרוג)","נאר די שפיץ טרוקן (ראב״ד: פסול)"),M],
  ["gl_cut",R("Top cut off","נקטם ראשו","די שפיץ אפגעשניטן"),P],
  ["gl_cutmid",R("Middle leaf (tiyomes) cut","נקטם העלה האמצעי","דער מיטלסטער בלאט אפגעשניטן"),P],
  ["gl_splitd",R("Tiyomes split down to the spine","נחלקה התיומת עד השדרה","די תיומת צעשפאלטן ביז דער שדרה"),P],
  ["gl_split",R("Tiyomes split a little – many say kosher; best to avoid","נחלקה מעט – רבים מכשירים, ומהדרין נזהרים","א ביסל צעשפאלטן – כשר, מהדרין נעמען נישט"),M],
  ["gl_spread",R("Nifretzu – spread like a broom","נפרצו עליו – כמו מכבדת","נפרצו – אויסגעשפרייט ווי א בעזעם"),P],
  ["gl_sep",R("Nifredu – apart on top, attached below","נפרדו – למטה מחוברין, למעלה נפרדין","נפרדו – אויבן צעשיידט, אונטן צוזאמען"),K],
  ["gl_fwd",R("Bent forward (front side)","עקום לפניו","געבויגן פאראויס"),P],
  ["gl_back",R("Bent backward – that's how it grows","עקום לאחריו – כך בריתו","געבויגן צוריק – אזוי וואקסט ער"),K],
  ["gl_side",R("Bent to the side – disputed","עקום לצדדין – מחלוקת","געבויגן אויף דער זייט – מחלוקת"),M],
  ["gl_kavush",R("Kavush – top bowed down","כפוף ראשו","די שפיץ אראפגעבויגן"),P],
  ["gt_sickle",R("‘Like a sickle’ (magal) – bent like this","עקום כמגל","קרום ווי א סערפ"),""],
  ["gl_thorn",R("Kotz – rough like thorns","קווץ – כעין צמיתה","קווץ – ווי דערנער"),P],
  ["gt_saw",R("Saw (masor) – teeth bent both ways","מסר – פגימותיו הולכות לכאן ולכאן","א זעג – די ציין אהין און אהער"),""],
  ["gl_hard",R("Charos – hardened like wood","חרות – נעשה עץ","חרות – הארט ווי האלץ"),P],
  ["gl_fork",R("Like a compass – top split in two","דעביד כהימנק – כמחוגה","ווי א צירקל – אויבן צעטיילט אויף צוויי"),P],
  ["gt_compass",R("Himnak – a compass","הימנק – מחוגה","הימנק – א צירקל"),""]]],
 2:[R("📖 From the Gemara (32b–33b): the hadas","📖 מן הגמרא (לב: – לג:): ההדס","📖 פון דער גמרא (לב: – לג:): דער הדס"),[
  ["gh_ok",R("Meshulash – 3 leaves at every level, covering the stem","משולש – ג׳ עלים בכן אחד","משולש – 3 בלעטער אויף יעדן ארט"),K],
  ["gh_shote",R("Hadas shoteh – 2 opposite, the 3rd above","הדס שוטה – תרי וחד","הדס שוטה – 2 קעגנאיבער, דער 3טער העכער"),P],
  ["gh_dry",R("Dry – leaves white, crumbling","יבש – שלבינו פניו","טרוקן – ווייסע בלעטער"),P],
  ["gh_cut",R("Top cut off – halacha: kosher","נקטם ראשו – הלכה: כשר","די שפיץ איז אפגעשניטן. די הלכה: כשר"),M],
  ["gh_tmara",R("Cut, but a new bud grew – kosher","נקטם ועלתה בו תמרה – כשר","אפגעשניטן, נאר ס׳וואקסט ארויס א ניי צווייגעלע – כשר"),K],
  ["gh_bare",R("Most leaves fell off","נשרו רוב עליו","רוב בלעטער אראפגעפאלן"),P],
  ["gh_bk",R("More black berries than leaves","ענביו מרובין מעליו – שחורות","מער שווארצע טרויבן ווי בלעטער"),P],
  ["gh_br",R("Red berries – like black","אדומות כשחורות דמיין","רויטע טרויבן – ווי שווארצע"),P],
  ["gh_bg",R("Green berries – part of the hadas","ענבים ירוקות – מין הדס הוא","גרינע טרויבן – טייל פונעם הדס"),K],
  ["gh_bfew",R("Only a few berries","ואם מיעטן – כשר","נאר א פאר טרויבן"),K]]],
 3:[R("📖 From the Gemara (33b–34a): the aravah","📖 מן הגמרא (לג: – לד.): הערבה","📖 פון דער גמרא (לג: – לד.): די ערבה"),[
  ["ga_ok",R("Real aravah – red stem, long smooth leaf","ערבה – קנה אדום, עלה משוך, פיה חלק","אן ערבה – רויטער שטיל, לאנגער גלאטער בלאט"),K],
  ["ga_tz",R("Tzaftzafa – white stem, round saw-edged leaf","צפצפה – קנה לבן, עלה עגול, פיה כמסר","צפצפה – ווייסער שטיל, קיילעכדיגער בלאט"),P],
  ["ga_leaves",R("Compare the two leaves","השוואת העלים","פארגלייך די צוויי בלעטער"),""],
  ["ga_chilfa",R("Chilfa gila – tiny teeth but long leaf: kosher","חילפא גילא – פגימות דקות, כשרה","חילפא גילא – קליינע ציינדלעך, כשר"),K],
  ["ga_cut",R("Top cut off – halacha: kosher","נקטם ראשה – הלכה: כשרה","די שפיץ איז אפגעשניטן. די הלכה: כשר"),M],
  ["ga_bare",R("Most leaves fell off","נפרצו / נשרו רוב עליה","רוב בלעטער אראפגעפאלן"),P],
  ["ga_wilt",R("Wilted (kemusha) – still kosher","כמושה – כשרה","פארוועלקט – נאך אלץ כשר"),K],
  ["ga_dry",R("Dried out","יבשה","אויסגעטריקנט"),P]]],
 4:[R("📖 From the Gemara (32b): measuring","📖 מן הגמרא (לב:): השיעורים","📖 פון דער גמרא (לב:): די מאסן"),[
  ["gl_meas",R("Lulav spine sticks out a tefach above the hadas","שדרו של לולב יוצא מן ההדס טפח","דער לולב שטייט ארויס א טפח איבערן הדס"),""],
  ["g_amah5",R("Amah of 5 tefachim made into 6","אמה בת חמשה טפחים עשה אותה ששה","א 5־טפחים אמה צעטיילט אויף 6"),""],
  ["g_amah6",R("Amah of 6 tefachim made into 5","אמה בת ששה טפחים עשה אותה חמשה","א 6־טפחים אמה צעטיילט אויף 5"),""]]],
 5:[R("📖 From the Gemara: esrog","📖 מן הגמרא: אתרוג","📖 פון דער גמרא: אתרוג"),[
  ["ge_dry",R("Dried-out esrog","אתרוג יבש","אויסגעטריקנטער אתרוג"),P]]],
 6:[R("📖 From the Gemara (34b–36b): how the esrog looks","📖 מן הגמרא (לד: – לו:): מראה האתרוג","📖 פון דער גמרא (לד: – לו:): ווי דער אתרוג קוקט אויס"),[
  ["ge_ok",R("Kosher esrog – pitom on top, stem (oketz) below","אתרוג כשר – פטמא למעלה ועוקץ למטה","א כשר׳ער אתרוג – פיטום אויבן, עוקץ אונטן"),K],
  ["ge_kushi",R("Kushi – black","כושי – שחור","כושי – שווארץ"),P],
  ["ge_karsi",R("Dark green like a leek","ירוק ככרתי","טונקל גרין ווי כרתי"),P],
  ["ge_ripe",R("Turning yellow – kosher","מתחיל להצהיב – כשר","הייבט אן ווערן געל – כשר"),K],
  ["ge_white",R("White","לבן","ווייס"),P],
  ["ge_peel",R("Peeled (nikluf) – Raavad: pasul","נקלף – לראב״ד פסול","אפגעשיילט – לויטן ראב״ד פסול"),M],
  ["ge_chot1",R("Spot on the chotem – even tiny","חזזית על חוטמו – אפילו במשהו","א בלאטערל אויפן חוטם – אפילו קליין"),P],
  ["ge_body1",R("One spot on the body","חזזית במקום אחד – כשר","בלאטערלעך אויף איין ארט אינעם גוף"),K],
  ["ge_body3",R("Spots in 2–3 places","בשנים ושלשה מקומות – פסול","בלאטערלעך אויף 2–3 ערטער"),P],
  ["ge_rov",R("Spots covering most of it","עלתה חזזית על רובו","קליינע בלאטערלעך אויף רוב אתרוג"),P],
  ["ge_hole",R("Hole with something missing","ניקב וחסר כל שהוא","א לאך מיט א שטיקל וואס פעלט"),P],
  ["ge_holek",R("Pricked, nothing missing (e.g. thorn on the tree)","ניקב ולא חסר – כשר","א שטעכל, גארנישט פעלט – כשר"),K],
  ["ge_cut",R("Inside an esrog","מבנה האתרוג","אינעווייניג אין אתרוג"),""],
  ["ge_cutp",R("Hole reaching the seed chambers","ניקב עד חדרי הזרע","א לאך ביז די קערנדלעך"),P],
  ["ge_crack",R("Split open (nisdak)","נסדק","אויפגעפלאצט"),P],
  ["ge_nopit",R("Pitom removed","ניטלה פטמתו","דער פיטום איז אראפגעפאלן"),P],
  ["ge_nodad",R("Only the little ‘rose’ on the pitom fell off – some are strict","ניטל הדד (השושנתא) – יש מחמירין","נאר דאס רויזל אראפ – טייל זענען מחמיר"),M],
  ["ge_never",R("Grew without a pitom at all","לא היה לו פיטום מעולם – כשר","געוואקסן אן א פיטום – כשר"),K],
  ["ge_nooketz",R("Stem (oketz) removed","ניטל עוקצו","דער עוקץ אראפגענומען"),K],
  ["ge_round",R("Round like a ball","עגול ככדור","קיילעכדיג ווי א באל"),P],
  ["ge_mold",R("Grown in a mold – not its natural shape","גדל בדפוס – שלא כבריתו","געוואקסן אין א פארעם"),P],
  ["ge_twin",R("Twin (tiyom) – two joined","תיום – שנים מחוברים","א צווילינג – צוויי צוזאמגעוואקסן"),P]]],
 7:[R("📖 From the Gemara (31b, 34b): esrog sizes","📖 מן הגמרא (לא:, לד:): שיעור האתרוג","📖 פון דער גמרא: די גרויס פונעם אתרוג"),[
  ["ge_nut",R("Rabbi Meir: smallest – like a walnut","רבי מאיר: כאגוז","רבי מאיר: ווי א נוס"),M],
  ["ge_egg",R("Rabbi Yehuda: smallest – like an egg (halacha)","רבי יהודה: כביצה (וכן הלכה)","רבי יהודה: ווי אן איי (אזוי איז די הלכה)"),K],
  ["ge_two1",R("Rabbi Yehuda: biggest – two fit in one hand","רבי יהודה: כדי שיאחז שנים בידו אחת","רבי יהודה: צוויי אין איין האנט"),M],
  ["ge_big2",R("Rabbi Yosi: even one held in both hands","רבי יוסי: אפילו אחד בשתי ידיו","רבי יוסי: אפילו איינס אין ביידע הענט"),K]]]
};
const LI={en:0,he:1,yi:2};
(window.PX.sukkah||[]).forEach(x=>{if(x.c!==3||!G[x.m])return;const[h,pics]=G[x.m];
 ["en","he","yi"].forEach(L=>{if(x[L]&&x[L].s&&!x[L].s.some(s=>s&&s.gm))x[L].s.push({gm:1,h:h[LI[L]],pics});});});
})();
