// Family-tree diagrams. node: [id,labelKey,x,y,role]; edge: [from,to,type] type: c (parent>child), w (married), wx (marriage ended); "!" = red connection line
// from can be "A+B" = child of a couple
window.LB={
yaakov:["Yaakov|the father","יעקב|האב","יעקב|דער טאטע"],
shimon:["Shimon|living brother","שמעון|האח החי","שמעון|דער לעבעדיגער ברודער"],
shimonlater:["Shimon|born after Reuven died","שמעון|נולד אחרי מות ראובן","שמעון|געבוירן נאך ראובנ׳ס טויט"],
levi:["Levi z”l |died, no children","לוי ז״ל |מת בלי בנים","לוי ז״ל |געשטארבן אן קינדער"],
tzara:["Tzara|Levi's other wife","צרה|אשתו השניה של לוי","צרה|לוי׳ס צווייטע ווייב"],
tzaraok:["Tzara ✓|exempt too!","צרה ✓|פטורה גם היא!","צרה ✓|אויך פטור!"],
tzarayibum:["Tzara|→ yibum or chalitza","צרה|→ יבום או חליצה","צרה|→ יבום אדער חליצה"],
tzarachalitza:["Tzara|→ chalitza only","צרה|→ חליצה בלבד","צרה|→ נאר חליצה"],
widow:["The widow|Levi's wife","האלמנה|אשת לוי","די אלמנה|לוי׳ס ווייב"],
bat:["Shimon's daughter","בת שמעון","שמעונ׳ס טאכטער"],
basbat:["Her daughter","בת בתו","איר טאכטער"],
ben:["Shimon's son","בן שמעון","שמעונ׳ס זון"],
basben:["The son's daughter","בת בנו","דעם זונס טאכטער"],
wife:["Shimon's wife","אשת שמעון","שמעונ׳ס ווייב"],
wifedaughter:["His wife's daughter|(from before)","בת אשתו|(מנישואין קודמים)","זיין ווייבס טאכטער|(פון פריער)"],
herson:["Her son","בנה","איר זון"],
herdaughter:["Her daughter","בתה","איר טאכטער"],
hersonsdaughter:["Her son's daughter","בת בנה","איר זונס טאכטער"],
herdaughtersdaughter:["Her daughter's daughter","בת בתה","איר טאכטערס טאכטער"],
mil:["Mother-in-law|(wife's mother)","חמותו|(אם אשתו)","שוויגער|(ווייבס מאמע)"],
milmother:["Mother-in-law's|mother","אם חמותו","שוויגערס מאמע"],
fil:["Father-in-law|(wife's father)","חמיו|(אבי אשתו)","שווער|(ווייבס טאטע)"],
filmother:["Father-in-law's|mother","אם חמיו","שווערס מאמע"],
mother:["Shimon's mother","אם שמעון","שמעונ׳ס מאמע"],
otherman:["Another man|mother's other husband","איש אחר|בעל אחר של האם","אן אנדער מאן|די מאמעס אנדער מאן"],
sistermother:["Sister from|his mother","אחותו מאמו","שוועסטער פון|דער מאמע׳ס זייט"],
grandma:["Grandmother|(mother's mother)","סבתא|(אם אמו)","באבע|(מאמעס מאמע)"],
mothersister:["His mother's sister","אחות אמו","זיין מאמעס שוועסטער"],
wifeparent:["Wife's mother","אם אשתו","ווייבס מאמע"],
wifesister:["His wife's sister","אחות אשתו","זיין ווייבס שוועסטער"],
mbrother:["Reuven|brother from mother","ראובן|אחיו מאמו","ראובן|ברודער פון מאמע׳ס זייט"],
mbrotherwife:["Reuven's wife|(divorced)","אשת ראובן|(גרושה)","ראובנ׳ס ווייב|(געגט)"],
reuvengone:["Reuven z”l |died before Shimon","ראובן ז״ל |מת לפני ששמעון נולד","ראובן ז״ל |געשטארבן פאר שמעון"],
reuvenwife:["Reuven's widow|→ Levi did yibum","אלמנת ראובן|→ לוי ייבם","ראובנ׳ס אלמנה|→ לוי האט מייבם געווען"],
kallah:["Son's wife|(daughter-in-law)","אשת בנו|(כלתו)","זונס ווייב|(שנור)"],
batgone:["Shimon's daughter|z”l / divorced BEFORE Levi","בת שמעון|מתה/נתגרשה לפני לוי","שמעונ׳ס טאכטער|געשטארבן/געגט פאר לוי"],
batmiun:["Shimon's daughter|could do mi'un – didn't","בת שמעון|יכלה למאן – לא מיאנה","שמעונ׳ס טאכטער|האט געקענט מיאון – נישט"],
yehuda:["Yehuda z”l |another brother","יהודה ז״ל |אח נוסף","יהודה ז״ל |נאך א ברודער"],
tzara2:["Yehuda's other wife|✓ exempt too","אשתו השניה של יהודה|✓ פטורה","יהודה׳ס צווייטע ווייב|✓ פטור"],
tzara1:["Tzara ✓|exempt – then married Yehuda","צרה ✓|פטורה – נישאה ליהודה","צרה ✓|פטור – חתונה מיט יהודה"],
fatherwife:["Father's wife|(not his mother)","אשת אביו|(לא אמו)","טאטנס ווייב|(נישט זיין מאמע)"],
grandpa:["Grandfather","סבא","זיידע"],
fathersister:["Father's sister","אחות אביו","טאטנס שוועסטער"],
sisterfather:["Sister from|the father","אחותו מאביו","שוועסטער פון|טאטנס זייט"],
uncle:["Father's brother","אחי אביו","טאטנס ברודער"],
unclewife:["Uncle's wife","אשת אחי אביו","פעטערס ווייב"],
brotherB:["Yehuda|another brother","יהודה|אח אחר","יהודה|אן אנדער ברודער"],
bwife:["Yehuda's wife","אשת יהודה","יהודה׳ס ווייב"],
erva2:["forbidden to Levi too ✗","אסורה גם ללוי ✗","אסור אויך פאר לוי ✗"]
};
const _Y=["Y","yaakov",1.75,0,"other"],_S=["S","shimon",1,1,"yavam"],_L=["L","levi",2.5,1,"met"],_T=["T","tzara",3.5,1,"tzara"];
const _base=[["Y","S","c"],["Y","L","c"],["L","T","w"]];
window.DG={
family:{t:["Meet the family","הכירו את המשפחה","לאמיר קענען די משפחה"],n:[_Y,_S,_L,_T,["W","widow",2.5,2,"widow"]],e:[..._base,["L","W","w"]]},
bat:{t:["1. His daughter","1. בתו","1. זיין טאכטער"],n:[_Y,_S,_L,_T,["W","bat",2.5,2,"widow"]],e:[..._base,["S","W","c!"],["L","W","w"]]},
basbat:{t:["2. His daughter's daughter","2. בת בתו","2. זיין טאכטערס טאכטער"],n:[_Y,_S,_L,_T,["D","bat",1,2,"path"],["W","basbat",2.5,3,"widow"]],e:[..._base,["S","D","c!"],["D","W","c!"],["L","W","w"]]},
basben:{t:["3. His son's daughter","3. בת בנו","3. זיין זונס טאכטער"],n:[_Y,_S,_L,_T,["B","ben",1,2,"path"],["W","basben",2.5,3,"widow"]],e:[..._base,["S","B","c!"],["B","W","c!"],["L","W","w"]]},
basishto:{t:["4. His wife's daughter","4. בת אשתו","4. זיין ווייבס טאכטער"],n:[_Y,_S,_L,_T,["E","wife",0,1,"path"],["W","wifedaughter",2.5,2,"widow"]],e:[..._base,["S","E","w!"],["E","W","c!"],["L","W","w"]]},
basbnah:{t:["5. His wife's son's daughter","5. בת בנה","5. זיין ווייבס זונס טאכטער"],n:[_Y,_S,_L,_T,["E","wife",0,1,"path"],["B","herson",0,2,"path"],["W","hersonsdaughter",2.5,3,"widow"]],e:[..._base,["S","E","w!"],["E","B","c!"],["B","W","c!"],["L","W","w"]]},
basbitah:{t:["6. His wife's daughter's daughter","6. בת בתה","6. זיין ווייבס טאכטערס טאכטער"],n:[_Y,_S,_L,_T,["E","wife",0,1,"path"],["D","herdaughter",0,2,"path"],["W","herdaughtersdaughter",2.5,3,"widow"]],e:[..._base,["S","E","w!"],["E","D","c!"],["D","W","c!"],["L","W","w"]]},
chamoso:{t:["7. His mother-in-law","7. חמותו","7. זיין שוויגער"],n:[_Y,_S,_L,_T,["E","wife",0,1,"path"],["W","mil",0,0,"widow"]],e:[..._base,["S","E","w!"],["W","E","c!"],["L","W","w"]]},
emchamoso:{t:["8. His mother-in-law's mother","8. אם חמותו","8. זיין שוויגערס מאמע"],n:[_Y,_S,_L,_T,["E","wife",0,1,"path"],["M","mil",0,0,"path"],["W","milmother",0,-1,"widow"]],e:[..._base,["S","E","w!"],["M","E","c!"],["W","M","c!"],["L","W","w"]]},
emchamiv:{t:["9. His father-in-law's mother","9. אם חמיו","9. זיין שווערס מאמע"],n:[_Y,_S,_L,_T,["E","wife",0,1,"path"],["F","fil",0,0,"path"],["W","filmother",0,-1,"widow"]],e:[..._base,["S","E","w!"],["F","E","c!"],["W","F","c!"],["L","W","w"]]},
achosomeimo:{t:["10. His sister from his mother","10. אחותו מאמו","10. זיין שוועסטער פון דער מאמע׳ס זייט"],n:[_Y,_S,_L,_T,["M","mother",0.6,0,"path"],["O","otherman",-0.6,0,"other"],["W","sistermother",2.5,2,"widow"]],e:[["M+Y","S","c!"],["Y","L","c"],["L","T","w"],["M","Y","w"],["O","M","wx"],["O+M","W","c!"],["L","W","w"]]},
achosimo:{t:["11. His mother's sister","11. אחות אמו","11. זיין מאמעס שוועסטער"],n:[_Y,_S,_L,_T,["M","mother",0.6,0,"path"],["G","grandma",0,-1,"path"],["W","mothersister",-0.6,0,"widow"]],e:[["M+Y","S","c!"],["Y","L","c"],["L","T","w"],["M","Y","w"],["G","M","c!"],["G","W","c!"],["L","W","w"]]},
achosishto:{t:["12. His wife's sister","12. אחות אשתו","12. זיין ווייבס שוועסטער"],n:[_Y,_S,_L,_T,["E","wife",0,1,"path"],["P","wifeparent",-0.5,0,"path"],["W","wifesister",-1,1,"widow"]],e:[..._base,["S","E","w!"],["P","E","c!"],["P","W","c!"],["L","W","w"]]},
eshesachivmeimo:{t:["13. Wife of his brother from his mother","13. אשת אחיו מאמו","13. די ווייב פון זיין ברודער פון מאמע׳ס זייט"],n:[_Y,_S,_L,_T,["M","mother",0.6,0,"path"],["O","otherman",-0.6,0,"other"],["R","mbrother",-0.25,1,"path"],["W","mbrotherwife",-1.35,1,"widow"]],e:[["M+Y","S","c!"],["Y","L","c"],["L","T","w"],["M","Y","w"],["O","M","wx"],["O+M","R","c!"],["R","W","wx!"],["L","W","w"]]},
shelohaya:{t:["14. Wife of a brother who wasn't alive with him","14. אשת אחיו שלא היה בעולמו","14. די ווייב פון א ברודער וואס האט נישט געלעבט מיט אים"],n:[_Y,["R","reuvengone",0,1,"gone"],["S","shimonlater",1,1,"yavam"],_L,_T,["W","reuvenwife",2.5,2.2,"widow"]],e:[["Y","R","c"],["Y","S","c"],["Y","L","c"],["L","T","w"],["R","W","wx!"],["L","W","w"]]},
kalaso:{t:["15. His daughter-in-law","15. כלתו","15. זיין שנור"],n:[_Y,_S,_L,_T,["B","ben",1,2,"path"],["W","kallah",2.5,2,"widow"]],e:[..._base,["S","B","c!"],["B","W","wx!"],["L","W","w"]]},
tzaraok:{t:["The tzara is free too","גם הצרה פטורה","די צרה איז אויך פטור"],n:[_Y,_S,_L,["T","tzaraok",3.5,1,"tzok"],["W","bat",2.5,2,"widow"]],e:[..._base,["S","W","c!"],["L","W","w"]]},
gone:{t:["The relative was gone BEFORE Levi died","הקרובה כבר לא היתה לפני מות לוי","די קרובה איז שוין נישט געווען פאר לוי איז געשטארבן"],n:[_Y,_S,_L,["T","tzarayibum",3.5,1,"tzyes"],["W","batgone",1,2,"gone"]],e:[..._base,["S","W","c"],["L","W","wx"]]},
miun:{t:["Could have done mi'un – but didn't","יכלה למאן ולא מיאנה","האט געקענט מיאון טון – און נישט"],n:[_Y,_S,_L,["T","tzarachalitza",3.5,1,"tzhalf"],["W","batmiun",2.5,2,"widow"]],e:[..._base,["S","W","c!"],["L","W","w"]]},
chain:{t:["The chain: tzara of a tzara","השרשרת: צרת צרה","די קייט: א צרה׳ס צרה"],n:[["Y","yaakov",2,0,"other"],["S","shimon",0.6,1,"yavam"],["L","levi",2,1,"met"],["J","yehuda",3.5,1,"met"],["W","bat",1,2,"widow"],["T1","tzara1",2.4,2.2,"tzok"],["T2","tzara2",3.9,2.2,"tzok"]],e:[["Y","S","c"],["Y","L","c"],["Y","J","c"],["S","W","c!"],["L","W","w"],["L","T1","w"],["J","T1","w"],["J","T2","w"]]},
// 1:3 – six arayos connected through the FATHER, so they hit Levi too
r_em:{t:["1. His mother","1. אמו","1. זיין מאמע"],n:[_Y,_S,_L,["M","mother",0.6,0,"erva"]],e:[["M+Y","S","c!"],["Y","L","c!"],["M","Y","w!"]]},
r_eshesaviv:{t:["2. His father's wife","2. אשת אביו","2. זיין טאטנס ווייב"],n:[_Y,_S,_L,["M","fatherwife",3,0,"erva"]],e:[["Y","S","c!"],["Y","L","c!"],["Y","M","w!"]]},
r_achosaviv:{t:["3. His father's sister","3. אחות אביו","3. זיין טאטנס שוועסטער"],n:[["G","grandpa",2.25,-1,"path"],_Y,_S,_L,["A","fathersister",3.1,0,"erva"]],e:[["G","Y","c!"],["G","A","c!"],["Y","S","c!"],["Y","L","c!"]]},
r_achosomeaviv:{t:["4. His sister from his father","4. אחותו מאביו","4. זיין שוועסטער פון טאטנס זייט"],n:[_Y,_S,_L,["A","sisterfather",3.6,1,"erva"]],e:[["Y","S","c!"],["Y","L","c!"],["Y","A","c!"]]},
r_eshesachiaviv:{t:["5. His father's brother's wife","5. אשת אחי אביו","5. זיין טאטנס ברודערס ווייב"],n:[["G","grandpa",2.25,-1,"path"],_Y,_S,_L,["U","uncle",3,0,"other"],["A","unclewife",4.1,0,"erva"]],e:[["G","Y","c!"],["G","U","c!"],["U","A","w!"],["Y","S","c!"],["Y","L","c!"]]},
r_eshesachiv:{t:["6. Wife of his brother from his father","6. אשת אחיו מאביו","6. די ווייב פון זיין ברודער פון טאטנס זייט"],n:[_Y,_S,_L,["B","brotherB",3.6,1,"other"],["A","bwife",4.7,1,"erva"]],e:[["Y","S","c!"],["Y","L","c!"],["Y","B","c!"],["B","A","w!"]]}
};

// Names as in the ציורים למסכת יבמות / Rashi: Reuven = the yavam, Shimon = the brother who died, Chana = the ervah, Pninah = her tzara
const NM_={Ch:["Chana","חנה","חנה"],P:["Pninah","פנינה","פנינה"],Cl:["Chala'ah","חלאה","חלאה"],Y:["Yocheved","יוכבד","יוכבד"],Mi:["Miriam","מרים","מרים"],
 A:["Aharon","אהרן","אהרן"],Ru:["Rus","רות","רות"],Sh:["Shmuel","שמואל","שמואל"],Le:["Leah","לאה","לאה"],Cn:["Chanoch","חנוך","חנוך"],Ro:["Rochel","רחל","רחל"]};
const PN_={basbat:{D:"Mi"},basben:{B:"A"},basishto:{E:"Y"},basbnah:{E:"Y",B:"A"},basbitah:{E:"Y",D:"Mi"},chamoso:{E:"Y"},emchamoso:{E:"Mi",M:"Y"},
 emchamiv:{E:"Ru",F:"Sh"},achosomeimo:{M:"Le"},achosimo:{M:"Le"},achosishto:{E:"Ru"},eshesachivmeimo:{M:"Le"},kalaso:{B:"Cn"},r_em:{M:"Le"},r_eshesaviv:{M:"Ru"},chain:{T2:"Cl"}};
function NAMEOF(id,n){if(/^p([3-9]|1[0-6])_/.test(id))return null;const p=(PN_[id]||{})[n[0]];if(p)return NM_[p];if(n[4]==="widow"||n[4]==="gone"&&/^bat/.test(n[1]))return NM_.Ch;if(/^tz/.test(n[4])||n[1]==="tzara")return NM_.P;return null}
window.drawDiagram=function(id,li,o){
 const d=DG[id];if(!d)return"";o=o||{};
 const DGC=!!window.__DGC;const BW=DGC?150:172,BH=DGC?86:74,DX=DGC?156:182,DY=DGC?104:96;let curve=false;
 const xs=d.n.map(n=>n[2]),ys=d.n.map(n=>n[3]);
 const minx=Math.min(...xs),miny=Math.min(...ys),maxx=Math.max(...xs),maxy=Math.max(...ys);
 const P={};d.n.forEach(n=>P[n[0]]={x:(n[2]-minx)*DX+BW/2+32,y:(n[3]-miny)*DY+BH/2+32,n});
 const W=(maxx-minx)*DX+BW+64,H=(maxy-miny)*DY+BH+64;
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 let ed="";
 // Levi's family frame: Levi + the wives still married to him (widow, tzara)
 const Ln=d.n.find(n=>n[0]==="L"&&n[4]==="met");
 if(Ln&&!o.noFrame){
  const mem=new Set(["L"]);
  d.e.forEach(([a,b,t])=>{if(t.replace("!","")!=="w")return;if(a==="L"&&P[b])mem.add(b);if(b==="L"&&P[a])mem.add(a)});
  if(mem.size>1){
   const box=k=>({x0:P[k].x-BW/2,x1:P[k].x+BW/2,y0:P[k].y-BH/2,y1:P[k].y+BH/2});
   const bs=[...mem].map(box);const pad=9;
   const R={x0:Math.min(...bs.map(b=>b.x0))-pad,x1:Math.max(...bs.map(b=>b.x1))+pad,y0:Math.min(...bs.map(b=>b.y0))-pad,y1:Math.max(...bs.map(b=>b.y1))+pad+20};
   const clash=d.n.some(n=>!mem.has(n[0])&&(()=>{const b=box(n[0]);return b.x1>R.x0&&b.x0<R.x1&&b.y1>R.y0&&b.y0<R.y1})());
   const mN=d.n.find(n=>n[4]==="met"),dn=mN?((LB[mN[1].split("+")[0]]||["","",""])[li].split("|")[0].replace(/\s*(ז״ל|z”l)\s*/,"").trim()):"";
   const lab=dn?[dn+"'s family","משפחת "+dn,(dn+"׳ס משפחה").replace(/ן׳ס/,"נ׳ס")][li]:["The family","המשפחה","די משפחה"][li];
   if(!clash){ed+='<rect class="grp" x="'+R.x0+'" y="'+R.y0+'" width="'+(R.x1-R.x0)+'" height="'+(R.y1-R.y0)+'" rx="14"/><text class="grpt" text-anchor="middle" x="'+((R.x0+R.x1)/2)+'" y="'+(R.y1-6)+'">'+lab+'</text>'}
   else bs.forEach(b=>{ed+='<rect class="grp" x="'+(b.x0-6)+'" y="'+(b.y0-6)+'" width="'+(BW+12)+'" height="'+(BH+12)+'" rx="13"/>'});
  }
 }
 d.e.forEach(([a,b,t],ei)=>{
  if(o.hideE&&o.hideE.has(ei))return;
  const red=t.endsWith("!"),ty=t.replace("!","");
  const q=P[b];
  if(ty==="c"){
   let sx,sy;
   if(a.includes("+")){const[p1,p2]=a.split("+").map(k=>P[k]);sx=(p1.x+p2.x)/2;sy=(p1.y+p2.y)/2}else{sx=P[a].x;sy=P[a].y+BH/2}
   const my=q.y-BH/2-14;
   ed+='<path d="M'+sx+' '+sy+' V'+my+' H'+q.x+' V'+(q.y-BH/2)+'" class="'+(red?"er":"ec")+'"/>';
  }else{
   const p=P[a];let path;
   if(Math.abs(p.y-q.y)<5&&Math.abs(p.x-q.x)>DX*1.3){const cy=p.y+DY*0.95;curve=true;path="M"+p.x+" "+p.y+" Q"+((p.x+q.x)/2)+" "+cy+" "+q.x+" "+q.y}
   else path="M"+p.x+" "+p.y+" L"+q.x+" "+q.y;
   if(ty==="wq"){ed+='<path d="'+path+'" class="eq"/><text x="'+((p.x+q.x)/2)+'" y="'+((p.y+q.y)/2+5)+'" class="qm">?</text>';return}
   if(red)ed+='<path d="'+path+'" class="er'+(ty==="wx"?" dash":"")+'"/>';
   else ed+='<path d="'+path+'" class="ew'+(ty==="wx"?" dash":"")+'"/><path d="'+path+'" class="ew2'+(ty==="wx"?" dash":"")+'"/>';
  }
 });
 const fit=(t,f)=>(f=DGC?f*1.33:f,t.length*f*0.56>BW-10)?' textLength="'+(BW-10)+'" lengthAdjust="spacingAndGlyphs"':'';
 let nd="";
 d.n.forEach(n=>{
  if(o.hide&&o.hide.has(n[0]))return;
  const alive=o.alive&&o.alive.has(n[0]);if(alive)n=[n[0],n[1],n[2],n[3],"other"];
  const p=P[n[0]];let lab;
  if(n[1].includes("+")){const[k1,k2]=n[1].split("+");lab=[(LB[k1]||["?","?","?"])[li].split("|")[0],(LB[k2]||["?","?","?"])[li]]}
  else lab=(LB[n[1]]||["?","?","?"])[li].split("|");
  // names as Rashi uses them (Yevamos 9b): the women are Rochel, Leah (and Zilpa when a third is needed)
  {const NM=NAMEOF(id,n);if(NM&&!/^(n_rochel|n_leah|n_dina|reuvengone)/.test(n[1]))lab=[NM[li]+" · "+lab[0],...lab.slice(1)];}
  let l2=lab[1]||"";
  if(alive){lab=[lab[0].replace(/\s*(ז״ל|z”l)\s*/,"").trim()];l2=""}
  if(n[4]==="erva"&&!l2)l2=LB.erva2[li];
  if(n[4]==="widow"&&!l2){const wxE=d.e.find(e=>e[1]===n[0]&&e[2].replace("!","")==="wx"),mN=(wxE&&d.n.find(q=>q[0]===wxE[0]))||d.n.find(q=>q[4]==="met"),dn=mN?((LB[mN[1].split("+")[0]]||["","",""])[li].split("|")[0].replace(/\s*(ז״ל|z”l)\s*/,"").trim()):"";l2=dn?["= "+dn+"'s widow","= אלמנת "+dn,("= "+dn+"׳ס אלמנה").replace(/ן׳ס/,"נ׳ס")][li]:"";}
  const X0=p.x-BW/2+6,X1=p.x+BW/2-6,Y0=p.y-BH/2+5,Y1=p.y+BH/2-5;
  const dx=(n[4]==="met"||n[4]==="gone")?'<path class="dx" d="M'+X0+' '+Y0+' L'+X1+' '+Y1+' M'+X1+' '+Y0+' L'+X0+' '+Y1+'"/>':'';
  nd+='<g class="nd '+n[4]+'"><rect x="'+(p.x-BW/2)+'" y="'+(p.y-BH/2)+'" width="'+BW+'" height="'+BH+'" rx="9"/>'+dx+
   '<text x="'+p.x+'" y="'+(p.y+(l2?(DGC?-8:-6):(DGC?10:8)))+'" class="t1"'+fit(lab[0],21)+'>'+esc(lab[0])+'</text>'+(l2?'<text x="'+p.x+'" y="'+(p.y+(DGC?27:21))+'" class="t2"'+fit(l2,15.5)+'>'+esc(l2)+'</text>':'')+'</g>';
 });
 const HH=H+(curve?DY*0.5:0),wide=(maxx-minx)>4.2;
 return '<figure class="dg'+(wide?' wide':'')+(o.cls?' '+o.cls:'')+'">'+(o.num?'<span class="xnum">'+o.num+'</span>':'')+'<figcaption>'+esc(o.cap||d.t[li])+'</figcaption><svg viewBox="0 0 '+W+' '+H+'" style="max-width:'+Math.round(W*1.05)+'px;--w:'+W+'px" role="img" aria-label="'+esc(d.t[li])+'">'+ed+nd+'</svg></figure>';
};
// generic names and statuses for composite labels "name+status"
Object.assign(LB,{
n_reuven:["Reuven","ראובן","ראובן"],n_shimon:["Shimon","שמעון","שמעון"],n_levi:["Levi","לוי","לוי"],n_yehuda:["Yehuda","יהודה","יהודה"],n_zevulun:["Zevulun","זבולון","זבולון"],
n_rochel:["Rochel","רחל","רחל"],n_leah:["Leah","לאה","לאה"],n_dina:["Dina","דינה","דינה"],n_father:["Yaakov|the father","יעקב|האב","יעקב|דער טאטע"],n_mother:["The mother","האם","די מאמע"],
n_otherwife:["Other wife","אשה אחרת","אנדערע ווייב"],n_widow:["The widow","האלמנה","די אלמנה"],n_kohen:["Kohen","כהן","כהן"],n_wife:["His wife","אשתו","זיין ווייב"],
s_died:["z”l died, no children","ז״ל מת בלי בנים","ז״ל געשטארבן אן קינדער"],s_died2:["z”l died later","ז״ל מת אחר כך","ז״ל שפעטער געשטארבן"],s_alive:["alive – the yavam","חי – היבם","לעבט – דער יבם"],
s_born:["born later","נולד אחר כך","שפעטער געבוירן"],s_yibum:["did yibum, then z”l ","ייבם ואחר כך מת","געטון יבום, דערנאך ז״ל "],s_maamar:["did ma'amar only, z”l ","עשה מאמר בלבד ומת","נאר מאמר, דערנאך ז״ל "],
s_exempt:["✓ exempt","✓ פטורה","✓ פטור"],s_chalitza:["→ chalitza only","→ חליצה בלבד","→ נאר חליצה"],s_either:["→ yibum or chalitza","→ יבום או חליצה","→ יבום אדער חליצה"],
s_sister:["sister","אחות","שוועסטער"],s_sisterA:["sister of Leah","אחות לאה","לאה׳ס שוועסטער"],s_sisterB:["sister of Rochel","אחות רחל","רחלס שוועסטער"],
s_erva:["erva to Levi ✗","ערוה ללוי ✗","ערוה פאר לוי ✗"],s_erva2:["erva to Shimon ✗","ערוה לשמעון ✗","ערוה פאר שמעון ✗"],s_single:["not married","לא נשוי","נישט חתונה"],s_unrel:["unrelated wife","אשה נכריה","נישט-קרובה ווייב"],
s_forever:["✗ forbidden forever","✗ אסורה לעולם","✗ אסור אויף אייביג"],s_divorced:["divorced","גרושה","געגט"],s_kiddushin:["did kiddushin – which one?","קידש – אחת מהן?","מקדש געווען – וועלכע?"],
s_wife1:["married Reuven","נשואה לראובן","חתונה מיט ראובן"],s_wife2:["married Zevulun","נשואה לזבולון","חתונה מיט זבולון"],s_mustgo:["→ get + chalitza","→ גט וחליצה","→ גט און חליצה"],
s_hiswife:["his wife","אשתו","זיין ווייב"],s_permitted:["✓ permitted","✓ מותרת","✓ מותר"],s_pregnant:["expecting","מעוברת","ערווארט"],s_eldest:["eldest – mitzva first","הגדול – מצוה בו","דער עלטסטער – מצוה ביי אים"]
});

// Perek 1 people renamed to follow the ציורים / Rashi convention
Object.assign(LB,{
shimon:["Reuven|living brother (the yavam)","ראובן|האח החי (היבם)","ראובן|דער לעבעדיגער ברודער (דער יבם)"],
levi:["Shimon z”l |died, no children","שמעון ז״ל |מת בלי בנים","שמעון ז״ל |געשטארבן אן קינדער"],
shimonlater:["Levi|born after Reuven died","לוי|נולד אחרי מות ראובן","לוי|געבוירן נאך ראובנ׳ס טויט"],
reuvengone:["Reuven z”l |died before Levi was born","ראובן ז״ל |מת לפני שלוי נולד","ראובן ז״ל |געשטארבן איידער לוי איז געבוירן"],
reuvenwife:["Reuven's widow|→ Shimon did yibum","אלמנת ראובן|→ שמעון ייבם","ראובנ׳ס אלמנה|→ שמעון האט מייבם געווען"],
tzara:["Tzara|Shimon's other wife","צרה|אשתו השניה של שמעון","צרה|שמעונ׳ס צווייטע ווייב"],
widow:["The widow|Shimon's wife","האלמנה|אשת שמעון","די אלמנה|שמעונ׳ס ווייב"],
bat:["Reuven's daughter","בת ראובן","ראובנ׳ס טאכטער"],ben:["Reuven's son","בן ראובן","ראובנ׳ס זון"],
wife:["Reuven's wife","אשת ראובן","ראובנ׳ס ווייב"],mother:["Reuven's mother","אם ראובן","ראובנ׳ס מאמע"],
mbrother:["Mordechai|brother from mother","מרדכי|אחיו מאמו","מרדכי|ברודער פון מאמע׳ס זייט"],
mbrotherwife:["Mordechai's wife|(he died / divorced)","אשת מרדכי|(מת / גירש)","מרדכי׳ס ווייב|(געשטארבן / געגט)"],
batgone:["Reuven's daughter|z”l / divorced BEFORE Shimon","בת ראובן|מתה/נתגרשה לפני שמעון","ראובנ׳ס טאכטער|געשטארבן/געגט פאר שמעון"],
batmiun:["Reuven's daughter|could do mi'un – didn't","בת ראובן|יכלה למאן – לא מיאנה","ראובנ׳ס טאכטער|האט געקענט מיאון – נישט"],
yehuda:["Levi z”l |another brother","לוי ז״ל |אח נוסף","לוי ז״ל |נאך א ברודער"],
tzara2:["Levi's other wife|✓ exempt too","אשתו השניה של לוי|✓ פטורה","לוי׳ס צווייטע ווייב|✓ פטור"],
tzara1:["Tzara ✓|exempt – then married Levi","צרה ✓|פטורה – נישאה ללוי","צרה ✓|פטור – חתונה מיט לוי"],
brotherB:["Yosef|another brother","יוסף|אח אחר","יוסף|אן אנדער ברודער"],bwife:["Yosef's wife","אשת יוסף","יוסף׳ס ווייב"],
erva2:["forbidden to Shimon too ✗","אסורה גם לשמעון ✗","אסור אויך פאר שמעון ✗"],
s_erva:["erva to Shimon ✗","ערוה לשמעון ✗","ערוה פאר שמעון ✗"],s_erva2:["erva to Reuven ✗","ערוה לראובן ✗","ערוה פאר ראובן ✗"]
});

// ---- expanded family tree: the same picture built up step by step (like the ציורים sefer) ----
window.XFT_IDS=new Set(["family","bat","basbat","basben","basishto","basbnah","basbitah","chamoso","emchamoso","emchamiv","achosomeimo","achosimo","achosishto","eshesachivmeimo","shelohaya","kalaso","tzaraok"]);
window.expandedHTML=function(id,li){
 const d=DG[id];if(!d||!XFT_IDS.has(id))return drawDiagram(id,li);
 const first=k=>((LB[k.split("+")[0]]||["","",""])[li].split("|")[0]).replace(/\s*(ז״ל|z”l)\s*/,"").trim();
 const S=d.n.find(n=>n[4]==="yavam"),M=d.n.find(n=>n[4]==="met"),W=d.n.find(n=>n[4]==="widow"),T=d.n.filter(n=>/^tz/.test(n[4])||n[1]==="tzara");
 if(!S||!M||!W)return drawDiagram(id,li);
 const nm=n=>{const N=NAMEOF(id,n);return N?N[li]:first(n[1])};
 const Y=first(S[1]),Mn=first(M[1]),Wn=nm(W),Tn=T.length?nm(T[0]):"";
 const tt=d.t[li].replace(/^\d+\.\s*/,"");
 const role=k=>(d.n.find(n=>n[0]===k)||[])[4];
 const step1=new Set(d.n.filter(n=>!(n[4]==="other"||n[4]==="yavam"||n[4]==="met")||n[1]==="otherman").map(n=>n[0]));
 const step2=new Set(T.map(n=>n[0]));
 const isMarr=(a,b,t)=>/^w/.test(t.replace("!",""))&&((a===M[0]&&(b===W[0]||role(b)&&/^tz/.test(role(b))))||(b===M[0]&&(a===W[0]||role(a)&&/^tz/.test(role(a)))));
 const eHide=(hid,marr)=>new Set(d.e.map((e,i)=>[e,i]).filter(([[a,b,t]])=>hid.has(a.split("+")[0])||hid.has(b)||(a.includes("+")&&a.split("+").some(x=>hid.has(x)))||(marr&&isMarr(a,b,t))).map(([,i])=>i));
 const alive=new Set([M[0]]);
 const C={en:[`Two brothers: ${Y} and ${Mn}`,`${Wn} – ${tt}`,`${Wn} married ${Mn}, who had another wife – ${Tn}`,`${Mn} died with no children → just as ${Wn} is exempt, so is ${Tn}, her tzara`],
  he:[`שני אחים: ${Y} ו${Mn}`,`${Wn} – ${tt}`,`${Wn} נשאת ל${Mn}, ולו אשה אחרת – ${Tn}`,`מת ${Mn} בלא בנים → כשם ש${Wn} פטורה, כך ${Tn} צרתה פטורה`],
  yi:[`צוויי ברידער: ${Y} און ${Mn}`,`${Wn} – ${tt}`,`${Wn} האט חתונה געהאט מיט ${Mn}, און ער האט נאך א ווייב – ${Tn}`,`${Mn} שטארבט אן קינדער → פונקט ווי ${Wn} איז פטור, אזוי איז ${Tn}, איר צרה, אויך פטור`]}[["en","he","yi"][li]];
 const base=(d.t[0].match(/^(\d+)\./)||[])[1]||"";
 const fig=(k,o)=>drawDiagram(id,li,Object.assign({cap:C[k],cls:"xs",num:(base?base+".":"")+(k+1)},o));
 return '<div class="xsteps"><div class="xtt">'+d.t[li]+'</div>'+
  fig(0,{hide:new Set([...step1,...step2]),hideE:eHide(new Set([...step1,...step2])),alive,noFrame:1})+
  fig(1,{hide:step2,hideE:eHide(step2,true),alive,noFrame:1})+
  fig(2,{alive,noFrame:1})+fig(3,{})+'</div>';
};
