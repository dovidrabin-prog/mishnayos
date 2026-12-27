// Sequence charts: each row = a case, a chain of acts (💍 מאמר, 📜 גט, 🩴 חליצה, 🏠 ביאה) → result
(function(){
const ACT={
 M:{i:"💍",n:["Ma'amar","מאמר","מאמר"],c:"m"},
 G:{i:"📜",n:["Get","גט","גט"],c:"g"},
 C:{i:"🩴",n:["Chalitza","חליצה","חליצה"],c:"c"},
 B:{i:"🏠",n:["Yibum","ביאה","ביאה"],c:"b"},
 D:{i:"👤",n:["died","מת","ז״ל"],c:"d"},
 N:{i:"👶",n:["born","נולד","געבוירן"],c:"n"},
 V:{i:"👶",n:["a live baby","ולד של קיימא","א לעבעדיג קינד"],c:"n"},
 P:{i:"🍼",n:["pregnant","מעוברת","טראגט"],c:"n"},
 L:{i:"💧",n:["pregnancy ended","נחתך העובר","פארלוירן"],c:"n"},
 T:{i:"⏳",n:["time","זמן","צייט"],c:"n"},
 E:{i:"💍",n:["kiddushin","אירוסין","קידושין"],c:"m"},
 K:{i:"🏠",n:["married","נישואין","חתונה"],c:"b"},
 U:{i:"🤝",n:["together","ביאה","ביאה"],c:"b"},
 X:{i:"👤",n:["","",""],c:"n"}};
const TB={k:["Kohen","כהן","כהן","כ"],l:["Levi","לוי","לוי","ל"],y:["Yisrael","ישראל","ישראל","י"]};
function tribe(en){const m=/\b(kohen|levi|yisrael|mamzer|mamzeres|chalal|nasin)\b/i.exec(en||"");if(!m)return null;const w=m[1].toLowerCase();return w==="kohen"?"k":w==="levi"?"l":w==="yisrael"?"y":null}
const WHO={"1":["Chana","חנה","חנה"],"2":["Pninah","פנינה","פנינה"]};
const e=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"})[c]);
window.seqHTML=function(q,li){
 const arr=li===0?"→":"←";
 let h='<figure class="dg seqfig"><figcaption>'+e(q.t[li])+'</figcaption>';
 if(q.note)h+='<div class="sqnote">'+e(q.note[li])+'</div>';
 const used={};let b='';const h0=h;h='';
 q.rows.forEach(r=>{
  h+='<div class="sqr">';
  if(r.lab)h+='<span class="sqlab">'+e(r.lab[li])+'</span>';
  r.a.forEach((code,j)=>{const obj=typeof code==="object",A=ACT[obj?code.e:code[0]],w=obj?null:code.slice(1);
   const nm=obj&&code.n?code.n[li]:A.n[li],sub=obj?(code.w?code.w[li]:""):(w&&WHO[w]?WHO[w][li]:"");
   if(j)h+='<span class="sqa">'+(r.and?'+':arr)+'</span>';
   const tr=obj?(code.tr||tribe((code.n?code.n[0]:"")+" "+(code.w?code.w[0]:""))):null;if(tr)used[tr]=1;
   const dead=(obj?code.e:code[0])==="D";
   h+='<span class="sqc sq-'+(tr?'t'+tr:A.c)+(dead?' sqdead':'')+'">'+(tr?'<span class="sqtb">'+TB[tr][3]+'</span>':'')+'<span class="sqi">'+(obj&&code.i?code.i:A.i)+'</span>'+(nm?'<b>'+e(nm)+'</b>':'')+(sub?'<i>'+e(sub)+'</i>':'')+'</span>';});
  h+='<span class="sqa sqeq">=</span><span class="sqres k-'+(r.k||"need")+'">'+e(r.r[li])+'</span></div>';});
 b=h;h=h0;const ks=Object.keys(used);
 if(ks.length)h+='<div class="sqleg">'+["k","l","y"].filter(k=>used[k]).map(k=>'<span class="sqc sq-t'+k+'"><span class="sqtb">'+TB[k][3]+'</span>'+e(TB[k][li])+'</span>').join('')+'</div>';
 return h+'<div class="sq">'+b+'</div></figure>';
};
const R=(en,he,yi)=>[en,he,yi];
const S={
"5:1":{t:R("A second act after the first?","מעשה שני אחר הראשון?","א צווייטע זאך נאך דער ערשטער?"),
 note:R("Two yevamos and one yavam (or two yavamin and one yevama – Rashi) – does a second act count?","שתי יבמות ויבם אחד (או שני יבמין ויבמה אחת – רש״י) – האם מעשה שני מועיל?","צוויי יבמות און איין יבם (אדער צוויי יבמין און איין יבמה – רש״י) – העלפט א צווייטע זאך?"),
 rows:[
 {a:["G1","G2"],r:R("Rabban Gamliel: the 2nd is nothing · Chachamim: it counts (halacha)","רבן גמליאל: אין · חכמים: יש – וכן הלכה","רבן גמליאל: גארנישט · חכמים: יא – אזוי איז די הלכה"),k:"need"},
 {a:["M1","M2"],r:R("Rabban Gamliel: the 2nd is nothing · Chachamim: it counts","רבן גמליאל: אין · חכמים: יש","רבן גמליאל: גארנישט · חכמים: יא"),k:"need"},
 {a:["B1","B2"],r:R("Nothing after yibum – all agree","אין אחר בעילה כלום – לכולי עלמא","נאך יבום איז גארנישט – אלע זענען מודה"),k:"none"},
 {a:["C1","C2"],r:R("Nothing after chalitza – all agree","אין אחר חליצה כלום – לכולי עלמא","נאך חליצה איז גארנישט – אלע זענען מודה"),k:"none"}]},
"5:2":{t:R("A ma'amar – and then?","עשה מאמר – ואחר כך?","א מאמר – און דערנאך?"),
 rows:[
 {a:["M1","G1"],r:R("Still needs chalitza (and he may not take her)","צריכה חליצה (ולא יכנוס)","דארף נאך חליצה (און ער טאר זי נישט נעמען)"),k:"need"},
 {a:["M1","C1"],r:R("Still needs a get – for the ma'amar","צריכה גט – בגלל המאמר","דארף נאך א גט – צוליב דעם מאמר"),k:"need"},
 {a:["M1","B1"],r:R("✓ This is the mitzva!","✓ הרי זו כמצותה!","✓ אזוי איז די מצוה!"),k:"ok"}]},
"5:3":{t:R("A get – and then?","נתן גט – ואחר כך?","א גט – און דערנאך?"),
 rows:[
 {a:["G1","M1"],r:R("Needs a get and chalitza","צריכה גט וחליצה","דארף א גט און חליצה"),k:"need"},
 {a:["G1","B1"],r:R("Needs a get and chalitza – may not keep her","צריכה גט וחליצה – ואסור לקיימה","דארף א גט און חליצה – ער טאר זי נישט האלטן"),k:"need"},
 {a:["G1","C1"],r:R("Done – nothing after chalitza","אין אחר חליצה כלום","פארטיג – נאך חליצה איז גארנישט"),k:"none"},
 {a:["C1","M1"],r:R("Nothing after chalitza (Rabbi Akiva) · halacha: she needs a get","אין אחר חליצה כלום (רבי עקיבא) · להלכה: צריכה גט","גארנישט נאך חליצה (רבי עקיבא) · להלכה: זי דארף א גט"),k:"none"}]},
"5:4":{t:R("Two yevamos: Chana and Pninah","שתי יבמות: חנה ופנינה","צוויי יבמות: חנה און פנינה"),
 rows:[
 {a:["M1","M2"],r:R("Two gittin and chalitza","שני גיטין וחליצה","צוויי גיטין און חליצה"),k:"need"},
 {a:["M1","G2"],r:R("A get and chalitza","גט וחליצה","א גט און חליצה"),k:"need"},
 {a:["M1","B2"],r:R("Two gittin and chalitza","שני גיטין וחליצה","צוויי גיטין און חליצה"),k:"need"},
 {a:["M1","C2"],r:R("Chana needs a get","הראשונה צריכה גט","חנה דארף א גט"),k:"need"},
 {a:["G1","G2"],r:R("Chalitza – for each of them (Rashi)","חליצה – לכל אחת (רש״י)","חליצה – פאר יעדע איינע (רש״י)"),k:"need"},
 {a:["G1","B2"],r:R("A get and chalitza","גט וחליצה","א גט און חליצה"),k:"need"},
 {a:["G1","M2"],r:R("A get and chalitza","גט וחליצה","א גט און חליצה"),k:"need"},
 {a:["G1","C2"],r:R("Nothing after chalitza","אין אחר חליצה כלום","נאך חליצה איז גארנישט"),k:"none"}]},
"5:5":{t:R("Chalitza or yibum first – what comes after doesn't count","חליצה או ביאה תחילה – מה שאחריה אינו כלום","חליצה אדער יבום ערשט – וואס קומט דערנאך איז גארנישט"),
 rows:[
 {a:["C1","C2"],r:R("Nothing","אין כלום","גארנישט"),k:"none"},
 {a:["C1","M2"],r:R("Nothing","אין כלום","גארנישט"),k:"none"},
 {a:["C1","B2"],r:R("Nothing","אין כלום","גארנישט"),k:"none"},
 {a:["B1","B2"],r:R("Nothing after yibum","אין אחר ביאה כלום","נאך יבום איז גארנישט"),k:"none"},
 {a:["B1","M2"],r:R("Nothing after yibum","אין אחר ביאה כלום","נאך יבום איז גארנישט"),k:"none"},
 {a:["B1","C2"],r:R("Nothing after yibum","אין אחר ביאה כלום","נאך יבום איז גארנישט"),k:"none"}]},
"5:6":{t:R("Where in the chain?","בתחילה, באמצע, בסוף","אין אנהייב, אין מיטן, צום סוף"),
 rows:[
 {lab:R("Start","בתחילה","אנהייב"),a:["C1","M2"],r:R("Nothing after it","אין אחריה כלום","גארנישט נאכדעם"),k:"none"},
 {lab:R("Middle","באמצע","מיטן"),a:["M1","C1","G2"],r:R("Nothing after it","אין אחריה כלום","גארנישט נאכדעם"),k:"none"},
 {lab:R("Start","בתחילה","אנהייב"),a:["B1","M2"],r:R("Nothing after it","אין אחריה כלום","גארנישט נאכדעם"),k:"none"},
 {lab:R("Middle","באמצע","מיטן"),a:["M1","B1","G2"],r:R("Something after it counts · Rabbi Nechemia: nothing","יש אחריה כלום · רבי נחמיה: אין","יא עפעס נאכדעם · רבי נחמיה: גארנישט"),k:"need"}]}
};

const W=(en,he,yi)=>({en,he,yi});
const ev=(e,w,n,i)=>({e,w:w?R(...w):null,n:n?R(...n):null,i});
const NM={reuven:["Reuven","ראובן","ראובן"],shimon:["Shimon","שמעון","שמעון"],levi:["Levi","לוי","לוי"],chana:["Chana","חנה","חנה"],rochel:["Rochel","רחל","רחל"],leah:["Leah","לאה","לאה"],dina:["Dina","דינה","דינה"]};
const MORE={
"2:2":{t:R("Order of events","סדר המאורעות","דער סדר פון די געשעענישן"),rows:[
 {a:[ev("D",NM.reuven),ev("B",NM.shimon,R("yibum","ייבם","יבום")),ev("N",NM.levi),ev("D",NM.shimon)],r:R("The first leaves (brother not in his world); the second – as her tzara","הראשונה יוצאת (אשת אחיו שלא היה בעולמו), והשנייה משום צרתה","די ערשטע גייט ארויס, די צווייטע – אלס צרה"),k:"none"},
 {a:[ev("D",NM.reuven),ev("M",NM.shimon),ev("N",NM.levi),ev("D",NM.shimon)],r:R("Only a ma'amar → the second does chalitza, not yibum","מאמר בלבד → השנייה חולצת ולא מתייבמת","נאר א מאמר → די צווייטע: חליצה, נישט יבום"),k:"need"}]},
"3:5":{t:R("Order of events","סדר המאורעות","דער סדר פון די געשעענישן"),rows:[
 {a:[ev("D",NM.reuven),ev("M",NM.levi,R("with Rochel","ברחל","מיט רחל")),ev("D",NM.shimon),ev("X",NM.leah,R("falls too","נופלת גם היא","פאלט אויך"))],r:R("Beis Hillel: Rochel – get and chalitza; Leah – chalitza (the halacha)","בית הלל: רחל – גט וחליצה; לאה – חליצה (וכן הלכה)","בית הלל: רחל – גט און חליצה; לאה – חליצה (אזוי איז די הלכה)"),k:"need"}]},
"3:7":{t:R("Forbidden for a moment – forbidden forever","נאסרה שעה אחת – נאסרה עולמית","אסור פאר א רגע – אסור אויף אייביג"),rows:[
 {a:[ev("D",NM.reuven),ev("B",NM.levi,R("with Rochel","ברחל","מיט רחל")),ev("D",NM.leah),ev("D",NM.levi)],r:R("Rochel is forbidden to Shimon forever","רחל אסורה לשמעון עולמית","רחל איז אסור פאר שמעון אויף אייביג"),k:"none"},
 {a:[ev("G",NM.reuven,R("divorces Rochel","גירש את רחל","גט פאר רחל")),ev("D",NM.levi),ev("B",NM.reuven,R("with Dina","בדינה","מיט דינה")),ev("D",NM.reuven)],r:R("✓ Dina may do yibum with Shimon","✓ דינה מתייבמת לשמעון","✓ דינה מעג יבום מיט שמעון"),k:"ok"}]},
"4:1":{t:R("Chalitza – then a baby","חלץ – ונמצאת מעוברת","חליצה – און דערנאך א קינד"),rows:[
 {a:[ev("D",NM.shimon),ev("C",NM.reuven),ev("P",NM.chana),ev("V")],r:R("No yibum was needed – relatives permitted; she may marry a kohen","לא היה כאן יבום – מותר בקרובות, וכשרה לכהונה","ס׳איז נישט געווען קיין יבום – קרובות מותר, כשר פאר א כהן"),k:"ok"},
 {a:[ev("D",NM.shimon),ev("C",NM.reuven),ev("P",NM.chana),ev("L",null,R("not viable","אינו של קיימא","נישט לעבעדיג"))],r:R("The chalitza counted – relatives forbidden; unfit for a kohen","החליצה חלה – אסור בקרובות, ופסולה לכהונה","די חליצה איז חל – קרובות אסור, פסול פאר א כהן"),k:"none"}]},
"4:2":{t:R("Yibum – then a baby","כנס – ונמצאת מעוברת","יבום – און דערנאך א קינד"),rows:[
 {a:[ev("D",NM.shimon),ev("B",NM.reuven),ev("P",NM.chana),ev("V")],r:R("She was his brother's wife – he must leave her + korban","אשת אחיו – יוציא וחייבין בקרבן","זיין ברודערס ווייב – ער מוז זיך שיידן + א קרבן"),k:"none"},
 {a:[ev("D",NM.shimon),ev("B",NM.reuven),ev("P",NM.chana),ev("L",null,R("not viable","אינו של קיימא","נישט לעבעדיג"))],r:R("✓ They may stay married","✓ יקיים","✓ זיי מעגן בלייבן"),k:"ok"},
 {a:[ev("D",NM.shimon),ev("B",NM.reuven),ev("N",null,R("9 or 7 months?","בן תשעה או בן שבעה?","9 אדער 7 חדשים?"))],r:R("Doubt – he leaves her; the child is kosher; asham taluy","ספק – יוציא, הולד כשר, ואשם תלוי","ספק – ער שיידט זיך, דאס קינד איז כשר, אשם תלוי"),k:"need"}]},
"6:3":{t:R("Engaged or married – teruma?","אירוסין או נישואין – תרומה?","אירוסין אדער חתונה – תרומה?"),rows:[
 {a:[ev("E",null,R("widow → Kohen Gadol","אלמנה לכהן גדול","אלמנה → כהן גדול"))],r:R("May not eat (Rabbi Eliezer and Rabbi Shimon allow – not the halacha)","לא תאכל (רבי אליעזר ורבי שמעון מכשירין – ואין הלכה כמותם)","זי עסט נישט (רבי אליעזר און רבי שמעון מכשיר – נישט די הלכה)"),k:"none"},
 {a:[ev("E"),ev("D",null,R("or divorced","או גירש","אדער גט"))],r:R("Widowed or divorced from engagement → still fit","מן האירוסין → כשרות","פון אירוסין → כשר"),k:"ok"},
 {a:[ev("K"),ev("D",null,R("or divorced","או גירש","אדער גט"))],r:R("From marriage → unfit","מן הנישואין → פסולות","פון נשואין → פסול"),k:"none"}]},
"6:6":{t:R("Ten years without children","עשר שנים ולא ילדה","צען יאר אן קינדער"),rows:[
 {a:[ev("K"),ev("T",null,R("10 years, no children","עשר שנים בלי ילדים","10 יאר, קיין קינדער")),ev("G")],r:R("She may remarry; the second husband may wait ten years","מותרת לינשא לאחר, והשני ישהה עשר שנים","זי מעג חתונה האבן, דער צווייטער מעג ווארטן 10 יאר"),k:"need"}]},
"7:5":{t:R("Step by step – does she eat teruma?","שלב אחר שלב – האם אוכלת בתרומה?","שריט נאך שריט – עסט זי תרומה?"),rows:[
 {lab:R("Kohen's daughter","בת כהן","כהן׳ס טאכטער"),a:[ev("U",null,R("with a Yisrael","עם ישראל","מיט א ישראל"))],r:R("✓ still eats","✓ תאכל","✓ עסט נאך"),k:"ok"},
 {lab:R("Kohen's daughter","בת כהן","כהן׳ס טאכטער"),a:[ev("U",null,R("with a Yisrael","עם ישראל","מיט א ישראל")),ev("P")],r:R("✗ doesn't eat","✗ לא תאכל","✗ עסט נישט"),k:"none"},
 {lab:R("Kohen's daughter","בת כהן","כהן׳ס טאכטער"),a:[ev("U",null,R("with a Yisrael","עם ישראל","מיט א ישראל")),ev("P"),ev("L")],r:R("✓ eats again","✓ תאכל","✓ עסט ווידער"),k:"ok"},
 {lab:R("Yisrael's daughter","בת ישראל","ישראל׳ס טאכטער"),a:[ev("U",null,R("with a kohen","עם כהן","מיט א כהן"))],r:R("✗ doesn't eat","✗ לא תאכל","✗ עסט נישט"),k:"none"},
 {lab:R("Yisrael's daughter","בת ישראל","ישראל׳ס טאכטער"),a:[ev("U",null,R("with a kohen","עם כהן","מיט א כהן")),ev("P")],r:R("✗ not yet","✗ לא תאכל","✗ נאך נישט"),k:"none"},
 {lab:R("Yisrael's daughter","בת ישראל","ישראל׳ס טאכטער"),a:[ev("U",null,R("with a kohen","עם כהן","מיט א כהן")),ev("P"),ev("N")],r:R("✓ eats – the son is stronger than the father!","✓ תאכל – כחו של בן גדול משל אב!","✓ עסט – דער זון איז שטארקער ווי דער טאטע!"),k:"ok"}]}
};
(window.F||[]).forEach(f=>{const q=MORE[f.c+":"+f.m];if(!q)return;
 ["en","he","yi"].forEach(l=>{if(!f[l]||!f[l].s)return;if(f[l].s.some(x=>x&&x.seq===q))return;
  const at=Math.min(f[l].s.length,(f[l].s.findIndex(x=>x&&x.dg)+1)||1);f[l].s.splice(at,0,{seq:q})})});

// attach to Perek 5 flowcharts, right after the opening line
(window.F||[]).forEach(f=>{if(f.c!==5)return;const q=S[f.c+":"+f.m];if(!q)return;
 ["en","he","yi"].forEach(l=>{if(!f[l]||!f[l].s)return;if(f[l].s.some(x=>x&&x.seq))return;f[l].s.splice(1,0,{seq:q})})});
// Perek 5:4 also gets a family tree of the two yevamos
if(window.DG&&window.LB){
 Object.assign(LB,{s5_two:["left two wives","הניח שתי נשים","האט איבערגעלאזט צוויי ווייבער"]});
 DG.p5_4={t:["Shimon left two wives – both fall to Reuven","מת שמעון והניח שתי נשים – שתיהן לפני ראובן","שמעון האט איבערגעלאזט צוויי ווייבער – ביידע פאלן צו ראובן"],
  n:[["F","n_father",0.5,0,"other"],["R","n_shimon+s_died",0,1,"met"],["S","n_reuven",1,1,"yavam"],["W","n_chana",-0.5,2.2,"widow"],["P","n_pnina",0.5,2.2,"widow"]],
  e:[["F","R","c"],["F","S","c"],["R","W","wx"],["R","P","wx"],["S","W","wq"],["S","P","wq"]]};
 (window.F||[]).forEach(f=>{if(f.c===5&&f.m===4)["en","he","yi"].forEach(l=>{if(f[l]&&f[l].s&&!f[l].s.some(x=>x&&x.dg==="p5_4"))f[l].s.splice(1,0,{dg:"p5_4"})})});
}
})();
