// Picture diagrams for Sukkah, Shabbos and Eruvin.
// A step {pics:[[id, captionIndex-or-text, verdict]]} draws a row of picture cards.
// verdict: "k" kosher/allowed, "p" pasul/forbidden, "m" machlokes, "" none.
(function(){
const W=["en","he","yi"];
const LW={
 tf:["tefachim","טפחים","טפחים"],am:["amos","אמות","אמות"],
 k:["Kosher ✓","כשר ✓","כשר ✓"],p:["Pasul ✗","פסול ✗","פסול ✗"],m:["Machlokes ⚖","מחלוקת ⚖","מחלוקת ⚖"],
 ok:["Allowed ✓","מותר ✓","מותר ✓"],no:["Not allowed ✗","אסור ✗","אסור ✗"],chiyuv:["Chayav ✗","חייב ✗","חייב ✗"],patur:["Patur","פטור","פטור"],
 sun:["sun","חמה","זון"],shade:["shade","צל","שאטן"],sechach:["sechach","סכך","סכך"],
 inside:["inside (reshus hayachid)","בפנים (רשות היחיד)","אינעווייניג (רשות היחיד)"],outside:["street (reshus harabim)","בחוץ (רשות הרבים)","גאס (רשות הרבים)"],
 ani:["poor man","עני","ארעמאן"],bh:["home owner","בעל הבית","בעל הבית"],
 korah:["beam (korah)","קורה","קורה"],lechi:["side post (lechi)","לחי","לחי"],mavoi:["alley (mavoi)","מבוי","מבוי"],
 house:["house","בית","הויז"],chatzer:["courtyard","הויף","הויף"],street:["street","רשות הרבים","גאס"],
 days30:["made 30+ days before","נעשתה 30 יום לפני החג","געמאכט 30 טעג פאר'ן יום טוב"],forChag:["made for the chag","נעשתה לשם החג","געמאכט לשם יום טוב"],
 tree:["tree","אילן","בוים"],sheet:["sheet","סדין","ליילעך"],vine:["vine","גפן","ווינשטאק"],
 bundle:["tied bundles","חבילות קשורות","געבונדענע בינטלעך"],loose:["untied","מותרות","אויפגעבונדן"],
 board4:["board 4 tefachim wide","נסר רחב 4 טפחים","ברעט 4 טפחים ברייט"],board:["thin boards","נסרים דקים","דינע ברעטער"],
 empty:["empty space","אויר","ליידיגער פלאץ"],equal:["space = sticks","הפרוץ כעומד","אזוי פיל ליידיג ווי פול"],
 tp:["tzuras hapesach (door-frame)","צורת הפתח","צורת הפתח"],fix:["Must fix ✗","צריך לתקן ✗","מען דארף פאררעכטן ✗"],good:["OK ✓","כשר ✓","גוט ✓"],
 lt10:["less than 10 tefachim","פחות מ־10 טפחים","ווייניגער ווי 10 טפחים"],gt20:["more than 20 amos","יותר מ־20 אמה","מער ווי 20 אמות"],
 gt10am:["wider than 10 amos","יותר מ־10 אמות","ברייטער ווי 10 אמות"],upto10am:["up to 10 amos","עד 10 אמות","ביז 10 אמות"],
 lt4:["less than 4 amos","פחות מ־4 אמות","ווייניגער ווי 4 אמות"],
 roof:["house roof","תקרת הבית","דאך פון הויז"],
};
const lw=(k,li)=>LW[k]?LW[k][li]:k;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const G=200; // ground line
const txt=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||11}" font-weight="${o.fw||700}" fill="${o.c||"#334"}" text-anchor="${o.a||"middle"}" ${o.rot?`transform="rotate(${o.rot} ${x} ${y})"`:""}>${esc(s)}</text>`;
// vertical measure arrow
const vdim=(x,y1,y2,s,c="#c62828")=>`<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${c}" stroke-width="1.6" marker-start="url(#ah)" marker-end="url(#ah)"/>`+txt(Math.min(x+8+String(s).length*2.9,276-String(s).length*2.9),(y1+y2)/2+4,s,{c,fs:10.5});
const hdim=(x1,x2,y,s,c="#c62828")=>`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${c}" stroke-width="1.6" marker-start="url(#ah)" marker-end="url(#ah)"/>`+txt((x1+x2)/2,y-4,s,{c,fs:10.5});
const kid=(x,h=52)=>{const y=G;return `<g><circle cx="${x}" cy="${y-h+8}" r="8" fill="#f3c9a0" stroke="#8a5a3b"/><rect x="${x-8}" y="${y-h+16}" width="16" height="${h*0.45}" rx="5" fill="#3d6fb6"/><rect x="${x-7}" y="${y-h+16+h*0.45}" width="5" height="${h*0.4-4}" fill="#333"/><rect x="${x+2}" y="${y-h+16+h*0.45}" width="5" height="${h*0.4-4}" fill="#333"/><path d="M${x-9} ${y-h+3} q9 -8 18 0" fill="#222"/></g>`;};
const man=(x,col="#5b4a3a",flip=0)=>{const y=G;return `<g><circle cx="${x}" cy="${y-62}" r="9" fill="#f3c9a0" stroke="#8a5a3b"/><path d="M${x-9} ${y-68} h18 v-5 h-18z" fill="#111"/><rect x="${x-10}" y="${y-52}" width="20" height="34" rx="6" fill="${col}"/><rect x="${x-8}" y="${y-18}" width="6" height="18" fill="#222"/><rect x="${x+2}" y="${y-18}" width="6" height="18" fill="#222"/></g>`;};
const sun=(x,y)=>`<g><circle cx="${x}" cy="${y}" r="13" fill="#ffcf33" stroke="#e6a800"/>`+[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<line x1="${x+17*Math.cos(r)}" y1="${y+17*Math.sin(r)}" x2="${x+23*Math.cos(r)}" y2="${y+23*Math.sin(r)}" stroke="#e6a800" stroke-width="2"/>`}).join("")+`</g>`;
// sechach row between x1..x2 at height y; style: leaves|sparse|bundle|boards|wide|spits|none
function sech(x1,x2,y,st="leaves"){let h="";
 if(st==="leaves"||st==="sparse"){for(let x=x1;x<x2;x+=10){if(st==="sparse"&&((x-x1)/10)%3!==0)continue;h+=`<path d="M${x} ${y} q5 -11 10 0 q-5 5 -10 0z" fill="#3e9b4f" stroke="#2d6e39" stroke-width=".8"/>`;}
  h+=`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#8a6a3b" stroke-width="2"/>`;}
 if(st==="bundle"){for(let x=x1;x<x2-14;x+=30){h+=`<rect x="${x}" y="${y-10}" width="28" height="10" rx="4" fill="#c9a24a" stroke="#8a6a3b"/><line x1="${x+9}" y1="${y-11}" x2="${x+9}" y2="${y+1}" stroke="#b33" stroke-width="2.4"/><line x1="${x+19}" y1="${y-11}" x2="${x+19}" y2="${y+1}" stroke="#b33" stroke-width="2.4"/>`;}}
 if(st==="loose"){for(let x=x1;x<x2;x+=5)h+=`<line x1="${x}" y1="${y-1-(x%3)}" x2="${x+9}" y2="${y-5+(x%4)}" stroke="#b8923f" stroke-width="2"/>`;}
 if(st==="boards"){for(let x=x1;x<x2;x+=14)h+=`<rect x="${x}" y="${y-6}" width="10" height="6" fill="#b07a45" stroke="#6b4423" stroke-width=".8"/>`;}
 if(st==="wide"){for(let x=x1;x<x2;x+=42)h+=`<rect x="${x}" y="${y-7}" width="40" height="7" fill="#9b6436" stroke="#5c3b1e"/>`;}
 if(st==="mat"){h+=`<rect x="${x1}" y="${y-8}" width="${x2-x1}" height="8" fill="#d8b56a" stroke="#8a6a3b"/>`;for(let x=x1+4;x<x2;x+=8)h+=`<line x1="${x}" y1="${y-8}" x2="${x}" y2="${y}" stroke="#a7863f"/>`;}
 if(st==="oneboard"){h+=sech(x1,x2,y,"leaves")+`<rect x="${(x1+x2)/2-30}" y="${y-9}" width="60" height="9" fill="#9b6436" stroke="#5c3b1e"/>`;}
 if(st==="ceiling"){for(let x=x1;x<x2;x+=16)h+=`<rect x="${x}" y="${y-7}" width="16" height="7" fill="#9b6436" stroke="#5c3b1e"/>`;}
 if(st==="loosened"){for(let x=x1,i=0;x<x2;x+=16,i++)h+=`<rect x="${x}" y="${y-7-(i%2?3:0)}" width="16" height="7" fill="#9b6436" stroke="#5c3b1e" transform="rotate(${i%2?8:-6} ${x+8} ${y-4})"/>`;}
 if(st==="removed"){for(let x=x1,i=0;x<x2;x+=16,i++)if(i%2===0)h+=`<rect x="${x}" y="${y-7}" width="16" height="7" fill="#9b6436" stroke="#5c3b1e"/>`;}
 if(st==="dublel"){for(let x=x1,i=0;x<x2;x+=12,i++)h+=`<line x1="${x}" y1="${y-(i%2?12:0)}" x2="${x+12}" y2="${y-(i%2?0:12)}" stroke="#3e9b4f" stroke-width="3"/>`;}
 if(st==="thick"){for(let r=0;r<3;r++)for(let x=x1;x<x2;x+=8)h+=`<path d="M${x} ${y-r*7} q5 -11 10 0 q-5 5 -10 0z" fill="${r%2?"#2d6e39":"#3e9b4f"}"/>`;}
 if(st==="spits"){for(let x=x1;x<x2;x+=16)h+=`<rect x="${x}" y="${y-5}" width="8" height="5" fill="#777" stroke="#444" stroke-width=".8"/>`;}
 return h;}
// back wall + side walls; walls = 2|3 ; top = y of roof
function walls(x1,x2,top,o={}){const bot=G-(o.hang||0);let h="";
 h+=`<rect x="${x1}" y="${top}" width="${x2-x1}" height="${bot-top}" fill="#f6ead2" stroke="#d6c29a"/>`;// back wall
 h+=`<rect x="${x1-8}" y="${top}" width="8" height="${bot-top}" fill="#c89f68" stroke="#8a6a3b"/>`;
 if(o.walls!==2)h+=`<rect x="${x2}" y="${top}" width="8" height="${bot-top}" fill="#c89f68" stroke="#8a6a3b"/>`;
 else h+=`<rect x="${x2}" y="${top}" width="8" height="${bot-top}" fill="none" stroke="#c62828" stroke-dasharray="4 3"/>`;
 return h;}
// little top-down plan showing number of walls
const plan=(n,x=125,y=6)=>{let h=`<rect x="${x}" y="${y}" width="30" height="30" fill="#fff" stroke="#ccc"/>`;
 const s=[[x,y,x+30,y],[x,y,x,y+30],[x+30,y,x+30,y+30],[x,y+30,x+30,y+30]];
 for(let i=0;i<3;i++){const l=s[i];h+=`<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="${i<n?"#8a6a3b":"#c62828"}" stroke-width="${i<n?4:1.5}" ${i<n?"":'stroke-dasharray="3 2"'}/>`;}
 return h;};

// ---------- the scenes ----------
const S={};
// generic sukkah: o = {h:"low"|"ok"|"tall", st:sechach style, walls, sun, tree, upper, sheet:"over"|"under", vine, hang, gapTop, house, cone, lean, bed, label}
S.sukkah=(o,li)=>{let h="",x1=60,x2=210;
 const top=o.h==="low"?G-34:o.h==="tall"?28:G-118;
 if(o.sun)h+=sun(36,30)+`<line x1="48" y1="40" x2="${o.sunHit||120}" y2="${G}" stroke="#ffcf33" stroke-width="5" opacity=".55"/>`;
 if(o.tree)h+=`<rect x="226" y="60" width="12" height="${G-60}" fill="#7a4f2a"/><path d="M232 70 Q150 40 40 ${top-6}" stroke="#7a4f2a" stroke-width="6" fill="none"/><ellipse cx="150" cy="${top-20}" rx="110" ry="24" fill="#4caf50" opacity=".8"/>`+txt(240,54,lw("tree",li));
 if(o.house){// dofen akumah: house walls with roof edges and sechach in middle
  h+=`<rect x="20" y="${top}" width="10" height="${G-top}" fill="#9aa1ad"/><rect x="240" y="${top}" width="10" height="${G-top}" fill="#9aa1ad"/>`;
  h+=`<rect x="20" y="${top-8}" width="${o.house}" height="8" fill="#6c7380"/><rect x="${250-o.house}" y="${top-8}" width="${o.house}" height="8" fill="#6c7380"/>`;
  h+=sech(20+o.house,250-o.house,top,"leaves")+hdim(30,20+o.house,top+22,o.lt?lw("lt4",li):"4 "+lw("am",li),"#c62828")+txt(135,top+48,lw("roof",li)+" ↔ "+lw("sechach",li),{fs:10,c:"#555"});
  h+=`<rect x="25" y="${top+60}" width="220" height="${G-top-60}" fill="#f6ead2" opacity=".5"/>`;
  return h+kid(135);}
 if(o.cone){h+=`<path d="M60 ${G} L135 40 L210 ${G}z" fill="#f0e2c0" stroke="#8a6a3b" stroke-width="3"/>`;for(let i=0;i<9;i++)h+=`<path d="M${66+i*8} ${G-12-i*17} q6 -6 9 2" fill="#3e9b4f"/>`;return h+kid(135,48);}
 if(o.lean){h+=`<rect x="40" y="40" width="18" height="${G-40}" fill="#9aa1ad"/><path d="M58 40 L215 ${G}" stroke="#8a6a3b" stroke-width="4"/>`;for(let i=0;i<10;i++)h+=`<path d="M${64+i*15} ${46+i*15.5} q6 -8 10 0" fill="#3e9b4f"/>`;return h+kid(95,48);}
 if(o.hay){h+=`<path d="M40 ${G} Q60 60 135 52 Q210 60 230 ${G}z" fill="#e3c35a" stroke="#a78a2b"/><path d="M85 ${G} V120 Q135 95 185 120 V${G}z" fill="#fff6d8" stroke="#a78a2b"/>`;return h+kid(135,48);}
 h+=walls(x1,x2,top,o);
 if(o.gapTop){h+=sech(x1+o.gapTop,x2,top,o.st||"leaves")+hdim(x1,x1+o.gapTop,top+16,"3 "+lw("tf",li));}
 else h+=sech(x1-8,x2+8,top,o.st||"leaves");
 if(o.sheet==="over")h+=`<path d="M${x1-10} ${top-14} Q135 ${top-28} ${x2+10} ${top-14}" fill="#b388ff" opacity=".75" stroke="#6a3fb5"/>`+txt(135,top-26,lw("sheet",li),{c:"#6a3fb5"});
 if(o.sheet==="under")h+=`<path d="M${x1} ${top+6} Q135 ${top+22} ${x2} ${top+6}" fill="#b388ff" opacity=".75" stroke="#6a3fb5"/>`+txt(135,top+34,lw("sheet",li),{c:"#6a3fb5"});
 if(o.vine)h+=`<path d="M230 ${G} C240 120 230 ${top-30} 135 ${top-8} S40 ${top-10} 50 ${top+30}" stroke="#2d6e39" stroke-width="3" fill="none"/>`+[80,110,140,170,200].map(x=>`<circle cx="${x}" cy="${top-9}" r="5" fill="#7b3fa0"/>`).join("")+txt(242,G-60,lw("vine",li),{c:"#2d6e39"});
 if(o.upper){const t2=top-62;h+=walls(x1,x2,t2,{})+sech(x1-8,x2+8,t2,"leaves")+`<line x1="${x1-8}" y1="${top}" x2="${x2+8}" y2="${top}" stroke="#8a6a3b" stroke-width="4"/>`+txt(135,t2+40,o.upLbl||"",{c:"#2d6e39",fs:11})+txt(135,top+40,o.lowLbl||"",{c:"#c62828",fs:11});}
 if(o.bed)h+=`<rect x="100" y="${G-26}" width="72" height="14" fill="#8d6e63"/><rect x="100" y="${G-12}" width="6" height="12" fill="#5d4037"/><rect x="166" y="${G-12}" width="6" height="12" fill="#5d4037"/>`+(o.bed==="canopy"?`<line x1="103" y1="${G-26}" x2="103" y2="${G-70}" stroke="#5d4037" stroke-width="3"/><line x1="169" y1="${G-26}" x2="169" y2="${G-70}" stroke="#5d4037" stroke-width="3"/><path d="M98 ${G-70} h76 v26 h-76z" fill="#b388ff" opacity=".7"/>`:`<path d="M96 ${G-26} Q136 ${G-58} 176 ${G-26}" fill="#b388ff" opacity=".7" stroke="#6a3fb5"/>`);
 if(o.hang)h+=vdim(x2+22,G-o.hang,G,"3 "+lw("tf",li));
 if(o.h==="low")h+=kid(240,62)+vdim(40,top,G,lw("lt10",li));
 else if(o.h==="tall")h+=kid(135,30)+vdim(40,top,G,lw("gt20",li));
 else if(!o.bed&&!o.upper)h+=kid(135);
 if(o.dim)h+=vdim(40,top,G,"10 "+lw("tf",li)+" – 20 "+lw("am",li),"#2d6e39");
 if(o.walls)h+=plan(o.walls);
 if(o.cal)h+=`<rect x="226" y="${G-58}" width="44" height="40" rx="4" fill="#fff" stroke="#888"/><rect x="226" y="${G-58}" width="44" height="11" rx="3" fill="#c62828"/>`+txt(248,G-28,o.cal,{fs:12,c:"#333"});
 return h;};
// Shabbos: two reshuyos with a hand passing an object. o={from:"ani"|"bh", act:"out"|"in", who:"ani"|"bh"|"both", put:..}
S.hotzaah=(o,li)=>{let h="";
 h+=`<rect x="0" y="30" width="140" height="${G-30}" fill="#fff6d8" stroke="#c9a24a" stroke-width="2"/><path d="M0 30 L70 4 L140 30z" fill="#c96b4b"/>`+txt(70,G+16,lw("inside",li),{fs:9.5});
 h+=`<rect x="146" y="30" width="134" height="${G-30}" fill="#e3f1fb"/>`+txt(212,G+16,lw("outside",li),{fs:9.5});
 h+=`<rect x="134" y="30" width="12" height="${G-30}" fill="#8a6a3b"/><rect x="132" y="92" width="16" height="36" fill="#fff" stroke="#8a6a3b"/>`;
 h+=man(60,"#5b4a3a")+txt(60,G-80,lw("bh",li),{fs:10})+man(222,"#7c8b5a")+txt(222,G-80,lw("ani",li),{fs:10});
 const hx=o.arm==="ani"?100:178,hy=112;
 const arm=(fx,tx)=>`<path d="M${fx} ${G-46} Q${(fx+tx)/2} ${hy-24} ${tx} ${hy}" stroke="#f3c9a0" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="${tx}" cy="${hy}" r="5" fill="#f3c9a0"/>`;
 h+=o.arm==="ani"?arm(212,hx):arm(70,hx);
 if(o.meet)h+=o.arm==="ani"?arm(70,hx-4):arm(212,hx+4);
 h+=`<rect x="${hx-9}" y="${hy-22}" width="18" height="15" rx="2" fill="#e57373" stroke="#9a2f2f"/><line x1="${hx}" y1="${hy-22}" x2="${hx}" y2="${hy-7}" stroke="#fff" stroke-width="2"/>`;
 h+=o.dir==="out"?`<path d="M112 76 L172 76" stroke="#2d6e39" stroke-width="3" marker-end="url(#ahg)"/>`:`<path d="M172 76 L112 76" stroke="#2d6e39" stroke-width="3" marker-end="url(#ahg)"/>`;
 return h;};
// Eruvin: alley seen from above/front. o={korahH:"ok"|"high", wide:bool, lechi:bool}
S.mavoi=(o,li)=>{let h="";const a1=o.wide?62:98,a2=o.wide?218:182;
 h+=`<rect x="0" y="40" width="${a1}" height="${G-40}" fill="#c9b7a0" stroke="#8a7"/><rect x="${a2}" y="40" width="${280-a2}" height="${G-40}" fill="#c9b7a0" stroke="#8a7"/>`;
 h+=`<rect x="${a1}" y="${G-6}" width="${a2-a1}" height="6" fill="#bbb"/>`+txt(140,G+16,lw("mavoi",li),{fs:10});
 for(const y of [70,120]){for(let x=10;x<a1-16;x+=26)h+=`<rect x="${x}" y="${y}" width="14" height="20" fill="#9ad0f5" stroke="#678"/>`;for(let x=a2+10;x<266;x+=26)h+=`<rect x="${x}" y="${y}" width="14" height="20" fill="#9ad0f5" stroke="#678"/>`;}
 const ky=o.high?34:74;
 if(o.korah!==0){h+=`<rect x="${a1-6}" y="${ky}" width="${a2-a1+12}" height="9" fill="#8a5a2b" stroke="#4d2f12"/>`+txt(140,ky+21,lw("korah",li),{fs:10,c:"#4d2f12"});
  h+=`<line x1="${a2-8}" y1="${ky+11}" x2="${a2-8}" y2="${G}" stroke="${o.high?"#c62828":"#2d6e39"}" stroke-width="1.6" marker-start="url(#ah)" marker-end="url(#ah)"/>`;
  if(o.high)h+=txt(a2-12,110,lw("gt20",li),{c:"#c62828",a:"end",fs:10});}
 h+=hdim(a1,a2,G-62,lw(o.wide?"gt10am":"upto10am",li),o.wide?"#c62828":"#2d6e39");
 if(o.lechi)h+=`<rect x="${a1}" y="60" width="7" height="${G-60}" fill="#6b4423"/>`+txt(a1+30,56,lw("lechi",li),{fs:10});
 if(o.tp)h+=`<rect x="${a1}" y="60" width="6" height="${G-60}" fill="#6b4423"/><rect x="${a2-6}" y="60" width="6" height="${G-60}" fill="#6b4423"/><path d="M${a1+3} 60 H${a2-3}" stroke="#333" stroke-width="2"/>`+txt(140,54,lw("tp",li),{fs:10});
 if(o.kid)h+=kid(140,46);
 return h;};

// Emoji scene: o={sk:1 (sukkah frame), rain:1, it:[[emoji,x,y,size]], lb:[[x,y,[en,he,yi],color]]}
S.emo=(o,li)=>{let h="";
 if(o.sk){h+=walls(70,200,G-118,{})+sech(62,208,G-118,o.st||"leaves");}
 if(o.house)h+=`<rect x="${o.house[0]}" y="${G-110}" width="${o.house[1]}" height="110" fill="#e8e1d6" stroke="#9aa1ad" stroke-width="2"/><path d="M${o.house[0]-6} ${G-110} L${o.house[0]+o.house[1]/2} ${G-150} L${o.house[0]+o.house[1]+6} ${G-110}z" fill="#c96b4b"/>`;
 if(o.cart)h+=`<rect x="70" y="138" width="140" height="28" rx="4" fill="#a0703c" stroke="#5c3b1e" stroke-width="2"/>`;
 if(o.rain){h+=`<ellipse cx="140" cy="22" rx="90" ry="16" fill="#9aa7b5"/>`;for(let x=60;x<230;x+=14)h+=`<line x1="${x}" y1="${44+(x%3)*6}" x2="${x-6}" y2="${64+(x%3)*6}" stroke="#4a90d9" stroke-width="2"/>`;}
 (o.it||[]).forEach(e=>{h+=`<text x="${e[1]}" y="${e[2]}" font-size="${e[3]||48}" text-anchor="middle">${e[0]}</text>`;});
 (o.lb||[]).forEach(l=>{h+=txt(l[0],l[1],Array.isArray(l[2])?l[2][li]:l[2],{c:l[3]||"#334",fs:l[4]||13});});
 if(o.x)h+=`<path d="M${o.x[0]-22} ${o.x[1]-22} l44 44 M${o.x[0]+22} ${o.x[1]-22} l-44 44" stroke="#c62828" stroke-width="5" opacity=".55" stroke-linecap="round"/>`;
 return h;};
// Four minim: o={k:"lulav"|"esrog"|"hadas"|"aravah", dry, cut, split, sep, short, spots:"most"|"few", nopitom, peeled, hole:"through"|"small", kushi, green, size:"egg"|"nut", berries, round}
S.minim=(o,li)=>{let h="";const dry=o.dry,col=dry?"#b08a4a":"#3e7d3a";
 if(o.k==="lulav"){const top=o.short?128:o.cut?62:36;
  h+=`<line x1="140" y1="${G-4}" x2="140" y2="${top}" stroke="${dry?"#8a6a3b":"#2f6b2c"}" stroke-width="7" stroke-linecap="round"/>`;
  for(let y=top+8;y<G-30;y+=12){const sp=o.split?(y<110?26:8):o.sep&&y<90?18:4;
   h+=`<path d="M138 ${y} Q${138-sp-10} ${y-26} ${138-sp-6} ${y-40}" stroke="${col}" stroke-width="3" fill="none"/><path d="M142 ${y} Q${142+sp+10} ${y-26} ${142+sp+6} ${y-40}" stroke="${col}" stroke-width="3" fill="none"/>`;}
  if(o.cut)h+=`<path d="M128 ${top} l6 -6 l6 6 l6 -6 l6 6" stroke="#c62828" stroke-width="2.5" fill="none"/>`;
  if(o.short)h+=vdim(196,top,G-4,"3+1 "+lw("tf",li),"#2d6e39");
 }
 if(o.k==="esrog"){const rx=o.size==="nut"?22:o.size==="egg"?30:48,ry=o.size==="nut"?26:o.size==="egg"?40:66,cy=G-ry-8;
  const fill=o.kushi?"#3b3b3b":o.green?"#9ccc65":dry?"#c8a85a":"#f2d23c";
  h+=`<ellipse cx="140" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="#b39500" stroke-width="2"/>`;
  if(!o.nopitom)h+=`<rect x="137" y="${cy-ry-10}" width="6" height="12" rx="2" fill="#7a5a2b"/>`;else h+=`<circle cx="140" cy="${cy-ry+2}" r="6" fill="#fff" stroke="#c62828" stroke-width="2"/>`;
  h+=`<rect x="136" y="${cy+ry-2}" width="8" height="8" fill="#6b4423"/>`;
  if(o.spots){const n=o.spots==="most"?60:8;for(let i=0;i<n;i++){const a=i*2.4,r=(i%7)/7;const x=140+Math.cos(a)*rx*r*(o.spots==="most"?.95:.4),y=cy+Math.sin(a)*ry*r*(o.spots==="most"?.9:.3)+(o.spots==="most"?0:-ry*.4);h+=`<circle cx="${x}" cy="${y}" r="2.6" fill="#5d4037"/>`;}}
  if(o.peeled)h+=`<ellipse cx="128" cy="${cy-8}" rx="${rx*.55}" ry="${ry*.45}" fill="#fff59d" stroke="#e0c341" stroke-dasharray="3 2"/>`;
  if(o.hole)h+=`<circle cx="152" cy="${cy}" r="${o.hole==="through"?7:3}" fill="#333"/>`+(o.hole==="through"?`<line x1="100" y1="${cy}" x2="182" y2="${cy}" stroke="#333" stroke-width="1.5" stroke-dasharray="4 3"/>`:"");
  if(o.size)h+=`<text x="215" y="${G-20}" font-size="34" text-anchor="middle">${o.size==="nut"?"🌰":"🥚"}</text>`;
 }
 if(o.k==="hadas"){const top=o.cut?70:40;h+=`<line x1="140" y1="${G-4}" x2="140" y2="${top}" stroke="#5d4037" stroke-width="4"/>`;
  for(let y=top+6;y<G-20;y+=18)for(const a of [-1,0,1])h+=`<ellipse cx="${140+a*14}" cy="${y+ (a?4:-2)}" rx="${a?9:5}" ry="${a?5:9}" fill="${dry?"#a1887f":"#2e7d32"}" transform="rotate(${a*35} ${140+a*14} ${y})"/>`;
  if(o.berries)for(let i=0;i<14;i++)h+=`<circle cx="${118+(i*13)%46}" cy="${top+14+i*9}" r="5" fill="${i%2?"#222":"#b71c1c"}"/>`;
  if(o.cut)h+=`<path d="M130 ${top} l5 -5 l5 5 l5 -5 l5 5" stroke="#c62828" stroke-width="2.5" fill="none"/>`;}
 if(o.k==="aravah"){const top=o.cut?70:36;h+=`<line x1="140" y1="${G-4}" x2="140" y2="${top}" stroke="#a0522d" stroke-width="4"/>`;
  for(let y=top+6;y<G-20;y+=14)for(const d of [-1,1])h+=o.round?`<circle cx="${140+d*12}" cy="${y}" r="7" fill="#7cb342"/>`:`<path d="M140 ${y} q${d*18} -6 ${d*34} -26" stroke="${dry?"#b08a4a":"#7cb342"}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if(o.cut)h+=`<path d="M130 ${top} l5 -5 l5 5 l5 -5 l5 5" stroke="#c62828" stroke-width="2.5" fill="none"/>`;}
 if(o.tag)h+=`<text x="232" y="64" font-size="40" text-anchor="middle">${o.tag}</text>`;
 return h;};
// ---------- 3-D style sukkah scenes ----------
const SKY=`<defs><linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fc8ef"/><stop offset="1" stop-color="#e3f0fb"/></linearGradient><linearGradient id="wood3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c8955a"/><stop offset=".5" stop-color="#d9a96b"/><stop offset="1" stop-color="#b98348"/></linearGradient><linearGradient id="woodD" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c6a35"/><stop offset="1" stop-color="#b47c43"/></linearGradient><linearGradient id="sea3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b8fc7"/><stop offset="1" stop-color="#2d5e94"/></linearGradient></defs>`;
// the land goes on past both sides (-110 to 390): the book shows a wider piece of it when two pictures stand in a line
const bg3=(o)=>{let h=SKY+`<rect x="-110" y="0" width="500" height="222" fill="url(#sky3)"/>`;
 h+=`<ellipse cx="60" cy="28" rx="26" ry="8" fill="#fff" opacity=".85"/><ellipse cx="80" cy="24" rx="18" ry="7" fill="#fff" opacity=".85"/><ellipse cx="210" cy="36" rx="22" ry="7" fill="#fff" opacity=".7"/>`;
 h+=`<path d="M-110 114 L-60 100 L0 118 L40 104 L80 114 L130 100 L180 112 L230 98 L280 110 L335 97 L390 112 V130 H-110z" fill="#a9b7c9" opacity=".7"/>`;
 if(o.sea)return h+`<rect x="-110" y="122" width="500" height="100" fill="url(#sea3)"/>`+[140,160,180,200].map((y,i)=>`<path d="M${10+i*20} ${y} q10 -4 20 0 t20 0 M${-90+i*12} ${y+4} q10 -4 20 0 t20 0 M${310+i*10} ${y+3} q10 -4 20 0 t20 0 M${150-i*15} ${y+6} q10 -4 20 0 t20 0" stroke="#cfe3f7" stroke-width="1.4" fill="none" opacity=".7"/>`).join("");
 if(o.desert)return h+`<rect x="-110" y="122" width="500" height="100" fill="#c9a26b"/>`+[150,175,200].map(y=>`<path d="M-110 ${y} q62 -8 125 0 t125 0 t125 0 t125 0" stroke="#b08a55" fill="none"/>`).join("");
 h+=`<rect x="-110" y="122" width="500" height="100" fill="#7fb35a"/><ellipse cx="140" cy="206" rx="118" ry="13" fill="#6fa34c" opacity=".55"/>`;
 return h;};
const tree3=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0 Q-3 -40 -10 -70 L4 -70 Q2 -40 6 0z" fill="#6d4a2b"/><circle cx="-18" cy="-78" r="20" fill="#5f9e3f"/><circle cx="8" cy="-90" r="24" fill="#6db04a"/><circle cx="20" cy="-70" r="18" fill="#57943a"/><circle cx="-4" cy="-62" r="14" fill="#4f8a35"/></g>`;
const house3=(x,w=60)=>{let h=`<rect x="${x}" y="54" width="${w}" height="${172-54}" fill="#d8cdb8" stroke="#a89a82"/>`;
 for(let y=60;y<172;y+=10)for(let i=0;i<w;i+=16)h+=`<rect x="${x+i+((y/10)%2?8:0)}" y="${y}" width="14" height="8" fill="none" stroke="#b9ab92" stroke-width=".6"/>`;
 h+=`<rect x="${x+10}" y="70" width="14" height="18" fill="#3e4a57" stroke="#7a6a52" stroke-width="2"/><rect x="${x+34}" y="70" width="14" height="18" fill="#3e4a57" stroke="#7a6a52" stroke-width="2"/><path d="M${x-4} 56 L${x+w/2} 34 L${x+w+4} 56z" fill="#c4583b"/>`;return h;};
// only a stone wall (a sukkah that leans on a wall)
const wall3=(x,w)=>{let h=`<rect x="${x}" y="46" width="${w}" height="160" fill="#d8cdb8" stroke="#a89a82"/>`;for(let y=46,i=0;y<206;y+=10,i++)for(let a=x+(i%2?-8:0);a<x+w;a+=16){const l=Math.max(x,a),q=Math.min(x+w,a+16);h+=`<rect x="${l}" y="${y}" width="${q-l}" height="10" fill="none" stroke="#b9ab92" stroke-width=".7"/>`;}return h;};
const frond=(x,y,len,ang,c="#3f8d3a")=>{const r=ang*Math.PI/180,ex=x+Math.cos(r)*len,ey=y+Math.sin(r)*len;let h=`<line x1="${x}" y1="${y}" x2="${ex}" y2="${ey}" stroke="#6b8f2a" stroke-width="1.6"/>`;
 for(let t=.12;t<1;t+=.09){const px=x+(ex-x)*t,py=y+(ey-y)*t;h+=`<line x1="${px}" y1="${py}" x2="${px+Math.cos(r-1.1)*9}" y2="${py+Math.sin(r-1.1)*9}" stroke="${c}" stroke-width="1.8"/><line x1="${px}" y1="${py}" x2="${px+Math.cos(r+1.1)*9}" y2="${py+Math.sin(r+1.1)*9}" stroke="${c}" stroke-width="1.8"/>`;}return h;};
// box sukkah: front opening x1..x2, top y1, floor y2; back is shrunk. o.sech: palm|dublel|thick|slats|none ; o.walls 2|3 ; o.poles (iron spits frame)
const box3=(x1,x2,y1,y2,o={})=>{const cx=(x1+x2)/2,k=.66,bx1=cx-(cx-x1)*k,bx2=cx+(x2-cx)*k,by1=y1+16,by2=y2-18;let h="";const L=o.lift||0;
 const wall=(pts,fill)=>`<polygon points="${pts}" fill="${fill}" stroke="#8a5f30" stroke-width="1"/>`;
 h+=`<polygon points="${x1},${y2} ${x2},${y2} ${bx2},${by2} ${bx1},${by2}" fill="${o.floor||"#8d8a85"}"/>`;
 h+=wall(`${bx1},${by1} ${bx2},${by1} ${bx2},${by2-L*.6} ${bx1},${by2-L*.6}`,"url(#wood3)");for(let x=bx1+10;x<bx2;x+=10)h+=`<line x1="${x}" y1="${by1}" x2="${x}" y2="${by2-L*.6}" stroke="#a87a45" stroke-width=".7"/>`;
 h+=wall(`${x1},${y1} ${bx1},${by1} ${bx1},${by2-L*.6} ${x1},${y2-L}`,"url(#woodD)");
 if(o.walls!==2)h+=wall(`${x2},${y1} ${bx2},${by1} ${bx2},${by2-L*.6} ${x2},${y2-L}`,"url(#woodD)");
 if(L)h+=[x1,x2].map(x=>`<rect x="${x-2}" y="${y2-L}" width="4" height="${L}" fill="#6b4423"/>`).join("");
 else if(o.walls===2)h+=`<polygon points="${x2},${y1} ${bx2},${by1} ${bx2},${by2} ${x2},${y2}" fill="none" stroke="#c62828" stroke-dasharray="4 3" stroke-width="1.5"/>`;
 if(o.poles)h+=[x1,x2,bx1,bx2].map((x,i)=>`<line x1="${x}" y1="${i<2?y1-4:by1-4}" x2="${x}" y2="${i<2?y2:by2}" stroke="#444" stroke-width="3"/>`).join("");
 const st=o.sech||"palm";const T=(u,v)=>[x1+(x2-x1)*u+((bx1+(bx2-bx1)*u)-(x1+(x2-x1)*u))*v,y1+(by1-y1)*v];
 const plank=(v0,v1,c="#9b6436",u0=0,u1=1)=>{const a=T(u0,v0),b=T(u1,v0),c2=T(u1,v1),d=T(u0,v1);return `<polygon points="${a} ${b} ${c2} ${d}" fill="${c}" stroke="#5c3b1e" stroke-width=".8"/>`;};
 if(st==="boards"){for(let i=0;i<4;i++)h+=plank(i*.25+.02,i*.25+.22,i%2?"#a06a38":"#8f5c2e");}
 if(st==="ceiling"){for(let i=0;i<8;i++)h+=plank(i/8,(i+1)/8,i%2?"#a06a38":"#8f5c2e");}
 if(st==="removed"){for(let i=0;i<8;i+=2)h+=plank(i/8,(i+1)/8,"#8f5c2e");}
 if(st==="loosened"){for(let i=0;i<8;i++){const a=T(0,i/8),b=T(1,(i+1)/8);h+=`<line x1="${a[0]}" y1="${a[1]-(i%2?6:0)}" x2="${b[0]}" y2="${b[1]-(i%2?0:6)}" stroke="#8f5c2e" stroke-width="7"/>`;}}
 if(st==="spits"){for(let i=0;i<=10;i++){const a=T(i/10,0),b=T(i/10,1);h+=`<line x1="${a[0]}" y1="${a[1]-2}" x2="${b[0]}" y2="${b[1]-2}" stroke="#6d6d6d" stroke-width="2.4"/>`;}}
 if(st==="mat"){h+=plank(0,1,"#d8b56a");for(let i=1;i<14;i++){const a=T(i/14,0),b=T(i/14,1);h+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#a7863f" stroke-width=".8"/>`;}}
 if(st==="bundle"){for(let i=0;i<5;i++){const a=T(.1+i*.18,.5);h+=`<rect x="${a[0]-14}" y="${a[1]-10}" width="28" height="12" rx="5" fill="#c9a24a" stroke="#8a6a3b"/><line x1="${a[0]-5}" y1="${a[1]-11}" x2="${a[0]-5}" y2="${a[1]+2}" stroke="#b33" stroke-width="2.4"/><line x1="${a[0]+5}" y1="${a[1]-11}" x2="${a[0]+5}" y2="${a[1]+2}" stroke="#b33" stroke-width="2.4"/>`;}}
 if(st==="loose"){for(let i=0;i<60;i++){const a=T((i*37%100)/100,(i*53%100)/100);h+=`<line x1="${a[0]-7}" y1="${a[1]}" x2="${a[0]+7}" y2="${a[1]-3+(i%5)}" stroke="#c9a24a" stroke-width="2"/>`;}}
 if(st==="sparse"){for(let i=0;i<5;i++){const a=T(.08+i*.22,.3);h+=frond(a[0],a[1],34,-150+(i%2)*20);}}
 if(st==="oneboard"){/* palm below + board */}
 if(st==="vine"){h+=`<path d="M${x2+30} ${y2} C${x2+40} ${y1+40} ${x2+20} ${y1-20} ${cx} ${y1-6} S${x1} ${y1-10} ${x1-10} ${y1+20}" stroke="#4e6b2b" stroke-width="4" fill="none"/>`;for(let i=0;i<7;i++){const a=T(.08+i*.14,.3);h+=`<path d="M${a[0]} ${a[1]-2} q8 -10 16 0 q-8 6 -16 0z" fill="#5b9a3a"/><circle cx="${a[0]+6}" cy="${a[1]+6}" r="4" fill="#6a2c91"/><circle cx="${a[0]+10}" cy="${a[1]+9}" r="4" fill="#6a2c91"/>`;}}
 if(st==="slats"||st==="dublel"){for(let i=0;i<=12;i++){const t=i/12,fx=x1+(x2-x1)*t,bx=bx1+(bx2-bx1)*t,up=st==="dublel"&&i%2?-9:0;h+=`<line x1="${fx}" y1="${y1-2+up}" x2="${bx}" y2="${by1-2+up}" stroke="#d8c08a" stroke-width="4"/>`;}}
 if(st==="palm"||st==="thick"||st==="oneboard"){const n=st==="thick"?26:14;for(let i=0;i<n;i++){const t=i/(n-1),x=x1-10+(x2-x1+20)*t;h+=frond(x,y1-2+((i*7)%5),46+(i%3)*8,-160+(i%2?14:-6)+(i%4)*4);h+=frond(x,y1+2,34,-20-(i%3)*8,"#4f9b44");}
  if(st==="thick")h+=`<rect x="${x1-6}" y="${y1-14}" width="${x2-x1+12}" height="16" fill="#3f8d3a" opacity=".55"/>`;}
 if(st==="oneboard")h+=plank(.35,.62,"#8f5c2e");
 return {h,bx1,bx2,by1,by2,T};};
// a height beside the sukkah, its words on a light plate next to the arrow
const vlab=(x,y1,y2,L,c="#c62828")=>{const w=Math.max(...L.map(t=>t.length))*7+6,cx=Math.max(w/2+2,x-6-w/2),y=Math.max(y1+14,(y1+y2)/2);return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${c}" stroke-width="1.8" marker-start="url(#${c==="#c62828"?"ah":"ahg"})" marker-end="url(#${c==="#c62828"?"ah":"ahg"})"/><rect x="${cx-w/2}" y="${y-17}" width="${w}" height="36" rx="5" fill="#fff" opacity=".92"/>`+L.map((t,i)=>txt(cx,y-3+i*15.5,t,{c,fs:13.5})).join("");};
const half=t=>{const a=t.split(" ");return [a.slice(0,-2).join(" "),a.slice(-2).join(" ")]};
// sun and shade: the sukkah seen straight from the front, the sun above it. Every piece of sechach throws its own shade, exactly as wide as itself
const sun3=(o,li)=>{const a=96,b=256,y1=72,y2=194,n=o.pc[0],k=o.pc[1],W=b-a,P=[];for(let i=0;i<n;i++){const c=a+W*(i+.5)/n,w=W/n*k;P.push([c-w/2,c+w/2]);}
 let h=`<rect x="${a}" y="${y1}" width="${W}" height="${y2-y1}" fill="url(#wood3)"/>`;for(let x=a+12;x<b;x+=12)h+=`<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#a87a45" stroke-width=".6"/>`;
 h+=`<rect x="${a}" y="${y1}" width="${W}" height="${y2-y1}" fill="#fff176" opacity=".72"/><rect x="${a}" y="${y2}" width="${W}" height="15" fill="#ffe14a"/>`;
 P.forEach(p=>{h+=`<rect x="${p[0]}" y="${y1}" width="${p[1]-p[0]}" height="${y2-y1}" fill="#4a4250" opacity=".62"/><rect x="${p[0]}" y="${y2}" width="${p[1]-p[0]}" height="15" fill="#3d3a3c"/>`;});
 h+=`<rect x="${a-8}" y="${y1-6}" width="8" height="${y2-y1+21}" fill="#9c6a35" stroke="#6b4423"/><rect x="${b}" y="${y1-6}" width="8" height="${y2-y1+21}" fill="#9c6a35" stroke="#6b4423"/>`;
 const m=Math.round(W/8);for(let i=0;i<m;i++){const x=a+W*(i+.5)/m,hit=P.some(p=>x>p[0]-1&&x<p[1]+1);h+=`<line x1="${x}" y1="42" x2="${x}" y2="${hit?y1-13:y2-2}" stroke="#f09a00" stroke-width="1.5"/>`+(hit?"":`<path d="M${x-3} ${y2-7} L${x} ${y2-1} L${x+3} ${y2-7}z" fill="#f09a00"/>`);}
 P.forEach(p=>{const w=p[1]-p[0];h+=`<rect x="${p[0]}" y="${y1-12}" width="${w}" height="12" rx="3" fill="#3f8d3a" stroke="#24601f"/>`;for(let x=p[0]+3;x<p[1]-2;x+=4)h+=`<path d="M${x} ${y1-2} L${x+2} ${y1-10}" stroke="#9ed17f" stroke-width="1.2"/>`;});
 const sx=(a+b)/2;h+=`<circle cx="${sx}" cy="22" r="13" fill="#ffcf33" stroke="#e6a800" stroke-width="1.5"/>`;for(let i=0;i<12;i++){const t=i*Math.PI/6;h+=`<line x1="${sx+Math.cos(t)*16}" y1="${22+Math.sin(t)*16}" x2="${sx+Math.cos(t)*20}" y2="${22+Math.sin(t)*20}" stroke="#e6a800" stroke-width="2"/>`;}
 if(o.guy)h+=guy3(sx,208,1);if(o.dim)h+=vlab(80,y1,209,["10 "+lw("tf",li)+" –","20 "+lw("am",li)],"#2d6e39");return h;};
const x1w=o=>(o.x1||70)+2;
const guy3=(x,y,s=1,sleep)=>sleep?`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-22" y="-8" width="40" height="10" rx="5" fill="#2b3a4a"/><circle cx="22" cy="-4" r="6" fill="#f3c9a0"/><path d="M17 -8 h10 v-3 h-10z" fill="#111"/></g>`:`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-46" r="7" fill="#f3c9a0"/><path d="M-8 -52 h16 v-5 h-16z" fill="#111"/><rect x="-9" y="-39" width="18" height="26" rx="5" fill="#222"/><rect x="-7" y="-13" width="5" height="13" fill="#111"/><rect x="2" y="-13" width="5" height="13" fill="#111"/></g>`;
S.sk3=(o,li)=>{let h=bg3(o);
 if(o.pc)return h+sun3(o,li);
 if(o.on==="ship"){h+=`<path d="M40 150 L240 150 L222 182 L58 182z" fill="#f4f4f2" stroke="#666"/><path d="M58 182 L222 182 L214 192 L66 192z" fill="#5b2e1e"/><rect x="80" y="126" width="80" height="24" fill="#e9e9e6" stroke="#888"/><rect x="92" y="112" width="40" height="14" fill="#e9e9e6" stroke="#888"/><line x1="200" y1="150" x2="200" y2="96" stroke="#777" stroke-width="2"/>`;h+=box3(168,214,112,150,{sech:"palm",floor:"#d9d4c9"}).h;return h;}
 if(o.on==="tree"){h+=`<path d="M128 214 Q132 150 118 110 L150 110 Q138 150 150 214z" fill="#6d4a2b"/><path d="M122 118 Q92 96 70 70 M146 116 Q178 92 210 82 M140 112 Q150 80 170 60" stroke="#6d4a2b" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  h+=box3(104,168,66,112,{sech:"palm",floor:"#b98348"}).h;for(let y=120;y<212;y+=12)h+=`<line x1="${158}" y1="${y}" x2="${176}" y2="${y}" stroke="#4a3220" stroke-width="2"/>`;h+=`<line x1="158" y1="114" x2="158" y2="214" stroke="#4a3220" stroke-width="2.5"/><line x1="176" y1="114" x2="176" y2="214" stroke="#4a3220" stroke-width="2.5"/>`;return h;}
 if(o.on==="camel"){h+=`<g fill="#c99a5a" stroke="#8a6534"><ellipse cx="140" cy="150" rx="52" ry="26"/><path d="M186 140 Q206 120 204 96 L216 92 Q222 120 200 152z"/><ellipse cx="218" cy="94" rx="12" ry="7"/><rect x="104" y="168" width="9" height="44"/><rect x="122" y="170" width="9" height="42"/><rect x="152" y="170" width="9" height="42"/><rect x="170" y="168" width="9" height="44"/></g>`;h+=box3(106,172,70,132,{sech:"palm",floor:"#b98348"}).h;return h;}
 if(o.on==="wagon"){h+=box3(120,206,80,160,{sech:"palm",floor:"#b98348"}).h;h+=`<rect x="110" y="158" width="104" height="12" fill="#8a5a2b"/><circle cx="130" cy="180" r="16" fill="none" stroke="#5c3b1e" stroke-width="4"/><circle cx="196" cy="180" r="16" fill="none" stroke="#5c3b1e" stroke-width="4"/><line x1="110" y1="166" x2="80" y2="166" stroke="#5c3b1e" stroke-width="3"/>`;
  h+=`<g fill="#7a3f22"><ellipse cx="58" cy="160" rx="30" ry="14"/><path d="M30 150 Q20 130 28 118 L38 120 Q36 136 44 150z"/><rect x="38" y="168" width="6" height="34"/><rect x="72" y="168" width="6" height="34"/></g>`;return h;}
 if(o.hay){h+=`<path d="M50 206 Q46 120 100 92 Q140 74 180 92 Q234 120 230 206z" fill="#d9b860" stroke="#a78a2b"/>`;for(let i=0;i<120;i++){const x=56+(i*37%170),y=100+(i*53%104);h+=`<line x1="${x}" y1="${y}" x2="${x+8}" y2="${y-4+(i%5)}" stroke="#b8963d" stroke-width="1.4"/>`;}h+=`<path d="M96 206 V146 Q140 118 184 146 V206z" fill="#3b3020"/>`+vdim(140,140,204,"10 "+lw("tf",li),"#fff");return h;}
 if(o.cone){h+=`<polygon points="70,206 140,46 210,206" fill="#3f8d3a" opacity=".35"/>`;for(let i=0;i<9;i++){h+=frond(78+i*8,198-i*17,40,-118);h+=frond(202-i*8,198-i*17,40,-62);}h+=`<line x1="70" y1="206" x2="140" y2="46" stroke="#8a6a3b" stroke-width="4"/><line x1="210" y1="206" x2="140" y2="46" stroke="#8a6a3b" stroke-width="4"/>`;return h+guy3(140,204,.9);}
 if(o.lean){h+=wall3(20,74);h+=`<polygon points="94,60 94,206 220,206" fill="#3f8d3a" opacity=".3"/>`;for(let i=0;i<10;i++)h+=frond(98+i*12,66+i*14,40,-150+i*2);h+=`<line x1="94" y1="60" x2="220" y2="206" stroke="#8a6a3b" stroke-width="4"/>`;return h+guy3(124,204,.9);}
 const tall=o.h==="tall",low=o.h==="low";
 const r=box3(o.x1||(tall?96:low?106:o.dim?92:70),o.x2||(tall?184:low?230:o.dim?226:210),o.y1||(tall?14:low?156:70),o.y2||206,{sech:o.sech,walls:o.walls,poles:o.poles,lift:o.lift});h+=r.h;
 if(o.ruler){const n=o.ruler,top=o.y1||(tall?14:70),X=(o.x2||(tall?184:210))+6,st=(206-top)/n;for(let i=0;i<n;i++){const y=206-st*(i+1);h+=`<rect x="${X}" y="${y}" width="11" height="${st}" fill="${i>=(o.rulerHi||99)?"#fde9a8":"#fff"}" stroke="#2c3e7a" stroke-width=".6"/>`;if(st>7||i%2)h+=`<text x="${X+5.5}" y="${y+st/2+2.5}" font-size="${Math.min(7,st-1)}" text-anchor="middle" fill="#2c3e7a">${i+1}</text>`;}if(o.rulerLbl)h+=txt(X+6,top-6,o.rulerLbl[li],{c:"#2c3e7a",fs:9});}
 if(o.fill==="straw"){h+=`<path d="M${(o.x1||96)+4} 206 L${(o.x1||96)+4} ${206-o.fillH} Q140 ${200-o.fillH} ${(o.x2||184)-4} ${206-o.fillH} L${(o.x2||184)-4} 206z" fill="#d9b860" stroke="#a78a2b"/>`;for(let i=0;i<40;i++){const x=(o.x1||96)+8+(i*37%((o.x2||184)-(o.x1||96)-16)),y=206-(i*23%o.fillH);h+=`<line x1="${x}" y1="${y}" x2="${x+7}" y2="${y-3}" stroke="#b8963d"/>`;}}
 if(o.fill==="pillows"){for(let i=0;i<6;i++){h+=`<ellipse cx="${(o.x1||96)+16+(i%3)*28}" cy="${200-Math.floor(i/3)*14}" rx="15" ry="8" fill="${["#e8d27a","#d9c06a","#f0dc90"][i%3]}" stroke="#a78a2b"/>`;}}
 if(o.bench){const bw=o.bench;h+=`<rect x="${140-bw/2}" y="${206-o.benchH}" width="${bw}" height="${o.benchH}" fill="#c9bfa8" stroke="#8a7f68"/>`;for(let y=206-o.benchH+6;y<206;y+=7)h+=`<line x1="${140-bw/2}" y1="${y}" x2="${140+bw/2}" y2="${y}" stroke="#8a7f68" stroke-width=".6"/>`;if(o.benchLbl)h+=hdim((o.x1||96)+2,140-bw/2,198,o.benchLbl[li])+hdim(140+bw/2,(o.x2||184)-2,198,o.benchLbl[li]);}
 if(o.pit){h+=`<polygon points="118,206 162,206 168,218 112,218" fill="#7a5a3a"/>`+hdim(x1w(o),118,214,o.pit[li]);}
 if(o.goat)h+=`<g transform="translate(232 206)"><ellipse cx="0" cy="-10" rx="12" ry="7" fill="#eee" stroke="#777"/><circle cx="12" cy="-16" r="5" fill="#eee" stroke="#777"/><line x1="-7" y1="-4" x2="-7" y2="0" stroke="#555" stroke-width="2"/><line x1="6" y1="-4" x2="6" y2="0" stroke="#555" stroke-width="2"/><path d="M13 -21 l3 -5 M10 -21 l-1 -5" stroke="#555"/></g>`;
 if(o.tefach){h+=`<rect x="${(o.x2||210)-2}" y="${o.y1||70}" width="9" height="${206-(o.y1||70)}" fill="#c58a4a" stroke="#6b4423"/>`+hdim((o.x2||210)+7,(o.x2||210)+30,140,o.tefach[li]);}
 if(o.tzp){const X1=o.x1||70,X2=o.x2||210,Y=o.y1||70;h+=`<line x1="${X1}" y1="206" x2="${X1}" y2="${Y}" stroke="#d4a64a" stroke-width="4"/><line x1="${X2}" y1="206" x2="${X2}" y2="${Y}" stroke="#d4a64a" stroke-width="4"/><line x1="${X1}" y1="${Y}" x2="${X2}" y2="${Y}" stroke="#d4a64a" stroke-width="4"/>`+txt((X1+X2)/2,Y+16,o.tzp[li],{c:"#8a5a00",fs:11});}
 if(o.diners)for(let i=0;i<(o.diners);i++)h+=guy3(112+i*14,204,.55);
 if(o.tbl)h+=`<rect x="${o.tbl-20}" y="176" width="40" height="5" fill="#8a5a2b"/><rect x="${o.tbl-18}" y="181" width="3" height="24" fill="#6b4423"/><rect x="${o.tbl+15}" y="181" width="3" height="24" fill="#6b4423"/>`;
 if(o.note)h+=`<rect x="6" y="4" width="${o.note[li].length*6.2+14}" height="18" rx="5" fill="#fff" opacity=".9"/>`+txt(13+o.note[li].length*3.1,17,o.note[li],{c:"#334",fs:11});
 if(tall)h+=vlab(84,14,206,half(lw("gt20",li)));if(low)h+=vlab(98,156,206,half(lw("lt10",li)))+guy3(254,206,.9);
 if(o.dim)h+=vlab(82,70,206,["10 "+lw("tf",li)+" –","20 "+lw("am",li)],"#2d6e39");
 if(o.lift)h+=vdim(226,206-o.lift,206,"3 "+lw("tf",li));
 if(o.gap){const a=r.T(0,0),b=r.T(o.gap,0),c=r.T(o.gap,1),d=r.T(0,1);h+=`<polygon points="${a} ${b} ${c} ${d}" fill="url(#sky3)" stroke="#c62828" stroke-dasharray="4 3"/>`+hdim(a[0],b[0],a[1]-8,"3 "+lw("tf",li));}
 if(o.roof){const a=r.T(0,0),b=r.T(o.roof,0),c=r.T(o.roof,1),d=r.T(0,1),e=r.T(1-o.roof,0),f=r.T(1,0),g=r.T(1,1),k2=r.T(1-o.roof,1);h+=`<polygon points="${a} ${b} ${c} ${d}" fill="#6c7380" stroke="#444"/><polygon points="${e} ${f} ${g} ${k2}" fill="#6c7380" stroke="#444"/>`+hdim(a[0],b[0],a[1]-8,o.roofLbl?o.roofLbl[li]:"4 "+lw("am",li));}
 if(o.cal)h+=`<rect x="226" y="140" width="44" height="40" rx="4" fill="#fff" stroke="#888"/><rect x="226" y="140" width="44" height="11" rx="3" fill="#c62828"/>`+txt(248,170,o.cal,{fs:12,c:"#333"});
 if(o.tree)h+=`<path d="M250 206 Q246 130 236 80" stroke="#6d4a2b" stroke-width="12" fill="none"/><ellipse cx="150" cy="46" rx="120" ry="30" fill="#4f8a35" opacity=".92"/><ellipse cx="200" cy="34" rx="60" ry="20" fill="#5f9e3f"/>`;
 if(o.upper){const r2=box3(84,196,10,66,{sech:"palm",floor:"#b98348"});h+=r2.h;if(o.upLbl)h+=txt(140,46,o.upLbl[li],{c:"#2d6e39",fs:11});if(o.lowLbl)h+=txt(140,132,o.lowLbl[li],{c:"#c62828",fs:11});}
 if(o.sheet==="over")h+=`<path d="M56 62 Q140 40 224 62 L210 74 Q140 60 70 74z" fill="#9c6ad6" opacity=".85" stroke="#6a3fb5"/>`;
 if(o.sheet==="under")h+=`<path d="M78 90 Q140 112 202 90 L196 98 Q140 120 84 98z" fill="#9c6ad6" opacity=".85" stroke="#6a3fb5"/>`;
 if(o.canopy==="flat")h+=`<rect x="96" y="166" width="88" height="8" fill="#8a5a2b"/>`+[100,180].map(x=>`<line x1="${x}" y1="174" x2="${x}" y2="122" stroke="#5d4037" stroke-width="3"/>`).join("")+`<rect x="94" y="116" width="92" height="8" fill="#9c6ad6" stroke="#6a3fb5"/><rect x="98" y="174" width="5" height="26" fill="#6b4423"/><rect x="177" y="174" width="5" height="26" fill="#6b4423"/>`+guy3(140,166,.8,1);
 if(o.canopy==="slope")h+=`<rect x="96" y="166" width="88" height="8" fill="#8a5a2b"/><line x1="140" y1="174" x2="140" y2="118" stroke="#5d4037" stroke-width="3"/><path d="M94 170 L140 116 L186 170" fill="#9c6ad6" opacity=".7" stroke="#6a3fb5"/><rect x="98" y="174" width="5" height="26" fill="#6b4423"/><rect x="177" y="174" width="5" height="26" fill="#6b4423"/>`;
 if(o.bed){const bt=o.bed==="tall"?150:166;h+=`<polygon points="96,${bt} 184,${bt} 172,${bt-10} 108,${bt-10}" fill="#b07a45"/><rect x="96" y="${bt}" width="88" height="8" fill="#8a5a2b"/><rect x="98" y="${bt+8}" width="6" height="${200-bt-8}" fill="#6b4423"/><rect x="176" y="${bt+8}" width="6" height="${200-bt-8}" fill="#6b4423"/><rect x="116" y="${bt-18}" width="26" height="9" rx="3" fill="#7a3b5c"/>`;
  if(o.under)h+=guy3(140,196,1,1);if(o.bed==="tall")h+=vdim(194,bt,200,"10 "+lw("tf",li));}
 if(o.guy)h+=guy3(o.guy,204,1);
 if(o.table)h+=`<rect x="226" y="176" width="34" height="5" fill="#8a5a2b"/><rect x="228" y="181" width="3" height="20" fill="#6b4423"/><rect x="255" y="181" width="3" height="20" fill="#6b4423"/>`+txt(243,168,"🍽️",{fs:14});
 if(o.rain){h+=`<rect x="-110" y="0" width="500" height="222" fill="#4a5a6a" opacity=".25"/>`;for(let x=-102;x<390;x+=12)h+=`<line x1="${x}" y1="${((x+120)*7)%60}" x2="${x-8}" y2="${((x+120)*7)%60+22}" stroke="#2f6db0" stroke-width="1.6" opacity=".8"/>`;}
 if(o.lb)(o.lb||[]).forEach(l=>{h+=`<rect x="${l[0]-l[2][li].length*3.4-6}" y="${l[1]-13}" width="${l[2][li].length*6.8+12}" height="18" rx="5" fill="#fff" opacity=".85"/>`+txt(l[0],l[1],l[2][li],{c:l[3]||"#334",fs:12});});
 return h;};
// Sukkah 2:7 – he sits INSIDE the sukkah (head and most of the body); only the table is inside the house next to it
S.skt=(o,li)=>{let h=bg3({});const B=172;
 // the house, cut open so one sees inside
 h+=`<rect x="${B}" y="62" width="100" height="144" fill="#efe3c8" stroke="#8d7a58" stroke-width="2"/><rect x="${B}" y="188" width="100" height="18" fill="#c9a878"/><path d="M${B-6} 64 L${B+50} 26 L${B+106} 64z" fill="#c4583b" stroke="#8a3a24"/><rect x="${B+66}" y="82" width="22" height="26" fill="#bfe0f2" stroke="#7a6a52" stroke-width="2"/><line x1="${B+77}" y1="82" x2="${B+77}" y2="108" stroke="#7a6a52" stroke-width="1.5"/>`;
 // the sukkah, its open side towards the door of the house
 h+=box3(12,B,66,206,{sech:"palm",walls:3}).h;
 h+=`<polygon points="${B-26},84 ${B+1},68 ${B+1},206 ${B-26},186" fill="#efe3c8"/><polygon points="${B-26},186 ${B+1},206 ${B+34},206 ${B+16},186" fill="#c9a878"/><path d="M${B-1} 206 V68" stroke="#c62828" stroke-width="2.4" stroke-dasharray="6 4"/>`;
 // chair and man, facing the house
 h+=`<path d="M104 128 V200 M104 170 H140 M138 170 V200" stroke="#6b4423" stroke-width="5" fill="none" stroke-linecap="round"/>`
  +`<path d="M112 168 Q108 134 120 124 Q134 120 138 136 L140 168z" fill="#22262e"/><path d="M116 166 H162 V200 H172" stroke="#14171c" stroke-width="12" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`
  +`<circle cx="130" cy="108" r="13" fill="#f3c9a0"/><path d="M121 114 Q126 136 140 132 Q146 122 143 111 Q136 119 121 114z" fill="#5a3b22"/><path d="M112 100 H150 V96 H143 L141 82 H120 L118 96 H112z" fill="#111"/><circle cx="137" cy="105" r="1.6" fill="#222"/>`
  +`<path d="M128 140 L158 150 L196 146" stroke="#2c323d" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="199" cy="145" r="5" fill="#f3c9a0"/>`;
 // the table – all of it in the house
 h+=`<rect x="${B+22}" y="156" width="68" height="7" rx="2" fill="#8a5a2b"/><rect x="${B+27}" y="163" width="5" height="38" fill="#6b4423"/><rect x="${B+80}" y="163" width="5" height="38" fill="#6b4423"/><ellipse cx="${B+44}" cy="152" rx="13" ry="7" fill="#c98a3c" stroke="#8a5a20"/><path d="M${B+37} 149 l4 5 M${B+44} 147 l3 6 M${B+51} 149 l2 4" stroke="#8a5a20"/><path d="M${B+66} 140 h12 l-2 9 h-3 v5 h4 v2 h-10 v-2 h4 v-5 h-3z" fill="#c9ced6" stroke="#6c7380"/>`;
 const lab=(x,y,t,c)=>`<rect x="${x-t.length*4.2-7}" y="${y-14}" width="${t.length*8.4+14}" height="20" rx="6" fill="#fff" stroke="${c}"/>`+txt(x,y+1,t,{c,fs:14});
 return h+lab(80,34,[" sukkah "," סוכה "," סוכה "][li].trim(),"#2d6e39")+lab(B+50,57,["house","בית","שטוב"][li],"#8a3a24");};
const DEF=`<defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#c62828"/></marker><marker id="ahg" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#2d6e39"/></marker></defs>`;
const VC={good:"#2e7d32",fix:"#c62828",k:"#2e7d32",ok:"#2e7d32",patur:"#2e7d32",p:"#c62828",no:"#c62828",chiyuv:"#c62828",m:"#e08a00"};
window.PIC=window.PIC||{};
// ===== Realistic arba minim (original drawings) =====
let _cid=0;const NX=s=>{let x=Math.sin(s*12.9898)*43758.5453;return x-Math.floor(x)};
const LB=(t,li)=>Array.isArray(t)?t[li]:t;
const tagT=(x,y,t,c,sz)=>`<text x="${x}" y="${y}" font-size="${sz||12}" font-weight="700" fill="${c||"#333"}" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="3">${esc(t)}</text>`;
const arr=(a,c)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}" stroke="${c||"#c62828"}" stroke-width="2.5" marker-end="url(#ah)"/>`;
const labels=(o,li)=>(o.lbl||[]).map(l=>tagT(l[0],l[1],LB(l[2],li),l[3],l[4])).join("")+(o.arr||[]).map(a=>arr(a)).join("")+(o.tag?`<text x="236" y="${G-14}" font-size="30" text-anchor="middle">${o.tag}</text>`:"");
const ECOL={y:["#fff3a0","#f2c81e","#b98a00"],g:["#d8ef9a","#86b83c","#4b7420"],k:["#7a7a66","#3d3d33","#18180f"],w:["#fffff6","#efeccf","#bdb68f"],r:["#ffb98e","#e0683c","#93351a"],o:["#ffd77a","#f0a020","#a8620a"],d:["#e0b070","#b47a3a","#6e4318"],gy:["#e8f2a0","#c8cc3a","#7d8a1e"]};
function eShape(cx,cy,w,h,sh){const t=cy-h/2,b=cy+h/2,W=w/2;
 if(sh==="round")return `M${cx} ${t} C${cx+W*1.1} ${t} ${cx+W*1.1} ${b} ${cx} ${b} C${cx-W*1.1} ${b} ${cx-W*1.1} ${t} ${cx} ${t}Z`;
 if(sh==="mold")return `M${cx} ${t} L${cx+W*.55} ${t+h*.18} L${cx+W} ${t+h*.4} L${cx+W} ${t+h*.82} L${cx+W*.5} ${b} L${cx-W*.5} ${b} L${cx-W} ${t+h*.82} L${cx-W} ${t+h*.4} L${cx-W*.55} ${t+h*.18}Z`;
 const p=sh==="long"?.62:.58;
 return `M${cx} ${t} C${cx+W*.3} ${t+h*.1} ${cx+W} ${t+h*.3} ${cx+W} ${t+h*p} C${cx+W} ${t+h*.88} ${cx+W*.5} ${b} ${cx} ${b} C${cx-W*.5} ${b} ${cx-W} ${t+h*.88} ${cx-W} ${t+h*p} C${cx-W} ${t+h*.3} ${cx-W*.3} ${t+h*.1} ${cx} ${t}Z`;}
function oneEsrog(o,cx,cy,w,h){const id="eg"+(++_cid),c=ECOL[o.col||"y"],sh=o.shape||"norm";const t=cy-h/2,b=cy+h/2;
 const d=eShape(cx,cy,w,h,sh);let s=`<defs><radialGradient id="${id}g" cx="38%" cy="35%" r="75%"><stop offset="0" stop-color="${c[0]}"/><stop offset=".55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient><clipPath id="${id}c"><path d="${d}"/></clipPath></defs>`;
 // oketz (stem) at bottom
 if(o.oketz==="off")s+=`<circle cx="${cx}" cy="${b-1}" r="3" fill="#5a4010"/><path d="M${cx+16} ${b+10} l-10 -8" stroke="#c62828" stroke-width="2" marker-end="url(#ah)"/>`;
 else s+=`<path d="M${cx-3} ${b-2} L${cx-4} ${b+9} L${cx+4} ${b+9} L${cx+3} ${b-2}Z" fill="#6f8a2c" stroke="#45591a" stroke-width="1"/>`;
 s+=`<path d="${d}" fill="url(#${id}g)" stroke="${c[2]}" stroke-width="1.6"/>`;
 // bumpy texture + ribs, clipped
 let tx="";for(let i=0;i<70;i++){const x=cx+(NX(i+1)-.5)*w,y=t+NX(i+50)*h,r=1.2+NX(i+90)*2.4;tx+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${i%3?c[0]:c[2]}" opacity="${i%3?.45:.3}"/>`;}
 for(let k=-2;k<=2;k++){if(!k)continue;tx+=`<path d="M${cx+k*w*.12} ${t+h*.15} Q${cx+k*w*.24} ${cy+h*.08} ${cx+k*w*.1} ${b-3}" stroke="${c[2]}" stroke-width="1.1" fill="none" opacity=".35"/>`;}
 if(o.col==="d")for(let k=0;k<9;k++)tx+=`<path d="M${cx-w*.4+NX(k+3)*w*.8} ${t+h*.2+NX(k+7)*h*.6} q6 -4 12 0 q6 4 12 0" stroke="${c[2]}" stroke-width="1.2" fill="none" opacity=".6"/>`;
 if(o.peel)for(let k=-1;k<=1;k++)tx+=`<path d="M${cx+k*w*.22} ${t+h*.2} Q${cx+k*w*.3} ${cy} ${cx+k*w*.18} ${b-6}" stroke="#4f7d1f" stroke-width="7" fill="none" opacity=".75" stroke-linecap="round"/>`;
 if(o.spots){const sp=o.spots,n=sp.n||6,zt=sp.where==="chotem"?t+3:t+h*.38,zh=sp.where==="chotem"?h*.32:sp.where==="rov"?h*.95:h*.45;
  for(let i=0;i<n;i++){const x=cx+(NX(i+200)-.5)*w*(sp.where==="chotem"?.4:.8),y=(sp.where==="rov"?t+h*.04:zt)+NX(i+300)*zh;tx+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="${sp.big?4:2.6}" fill="${sp.c||"#6b4a2a"}"/><circle r="${sp.big?6:4}" fill="none" stroke="${sp.c||"#6b4a2a"}" stroke-width=".8" opacity=".5"/></g>`;}}
 s+=`<g clip-path="url(#${id}c)">${tx}<ellipse cx="${cx-w*.18}" cy="${t+h*.4}" rx="${w*.1}" ry="${h*.16}" fill="#fff" opacity=".35"/></g>`;
 // pitom at top
 if(o.pitom==="off")s+=`<ellipse cx="${cx}" cy="${t+3}" rx="4" ry="2.2" fill="${c[2]}"/><path d="M${cx+14} ${t-12} l-8 8" stroke="#c62828" stroke-width="2" marker-end="url(#ah)"/>`;
 else if(o.pitom==="shoshanta")s+=`<rect x="${cx-1.6}" y="${t-9}" width="3.2" height="10" fill="#8a7a3a"/><path d="M${cx+16} ${t-16} l-10 6" stroke="#c62828" stroke-width="2" marker-end="url(#ah)"/>`;
 else if(o.pitom!=="none")s+=`<rect x="${cx-1.6}" y="${t-9}" width="3.2" height="10" fill="#8a7a3a"/><circle cx="${cx}" cy="${t-11}" r="3.6" fill="#a08850" stroke="#6b5a2a"/>`;
 if(o.pitom==="loose")s+=`<g transform="translate(${cx+w*.55} ${t+10})"><rect x="-1.5" y="-4" width="3" height="9" fill="#8a7a3a" transform="rotate(70)"/><circle cx="6" cy="-2" r="3.4" fill="#a08850" stroke="#6b5a2a"/></g>`;
 if(o.hole==="small")s+=`<circle cx="${cx+w*.15}" cy="${cy}" r="2.5" fill="#3a2a10"/>`;
 if(o.hole==="chaser")s+=`<ellipse cx="${cx+w*.12}" cy="${cy+4}" rx="${w*.14}" ry="${w*.12}" fill="#6b5a2a" stroke="#3a2a10"/>`;
 if(o.hole==="thru")s+=`<rect x="${cx-2}" y="${t-28}" width="4" height="${h*.55+28}" fill="#8d8d8d" stroke="#555"/>`;
 if(o.crack)s+=`<path d="M${cx+2} ${t+h*.12} Q${cx+6} ${cy} ${cx+1} ${b-h*.12}" stroke="#7a4a12" stroke-width="3" fill="none"/><path d="M${cx+2} ${t+h*.12} Q${cx+6} ${cy} ${cx+1} ${b-h*.12}" stroke="#ffe27a" stroke-width="1" fill="none"/>`;
 if(o.chotem){const y=t+h*.34;s+=`<line x1="${cx-w*.42}" y1="${y}" x2="${cx+w*.6}" y2="${y}" stroke="#222" stroke-width="1.5" stroke-dasharray="4 3"/>`;}
 return s;}
S.etrog=(o,li)=>{let s="",h=o.h||120,w=o.w||(o.shape==="round"?h*.92:h*.64);let cx=o.cmp||o.hands==="one2"?112:140,cy=G-h/2-14;
 if(o.cmp){h=o.cmp==="nut"?46:62;w=h*.64;cy=G-h/2-14;}
 if(o.shape==="tiyom"){s+=oneEsrog(Object.assign({},o,{shape:"norm",pitom:"none"}),cx+20,cy+4,w*.85,h*.9)+oneEsrog(Object.assign({},o,{shape:"norm",oketz:"off"}),cx-18,cy,w*.85,h);}
 else if(o.hands==="one2"){s+=`<path d="M70 ${G-8} Q140 ${G+4} 200 ${G-30} L205 ${G-60} Q150 ${G-30} 80 ${G-40}Z" fill="#f2c9a0" stroke="#b07c50"/>`;s+=oneEsrog(o,118,G-70,40,64)+oneEsrog(o,160,G-78,40,64);}
 else s+=oneEsrog(o,cx,cy,w,h);
 if(o.hands==="two")s+=`<text x="${cx-w/2-6}" y="${cy+20}" font-size="30" text-anchor="middle">🫲</text><text x="${cx+w/2+6}" y="${cy+20}" font-size="30" text-anchor="middle">🫱</text>`;
 if(o.cmp==="nut")s+=`<g><ellipse cx="196" cy="${G-34}" rx="18" ry="22" fill="#9b6a3c" stroke="#5e3b1c" stroke-width="1.5"/><path d="M196 ${G-56} Q190 ${G-34} 196 ${G-12}" stroke="#5e3b1c" stroke-width="1.4" fill="none"/>${[0,1,2,3].map(k=>`<path d="M${182+k*4} ${G-46+k*6} q6 3 10 0" stroke="#5e3b1c" fill="none" opacity=".7"/>`).join("")}</g>`;
 if(o.cmp==="egg")s+=`<ellipse cx="196" cy="${G-46}" rx="24" ry="32" fill="#fbf8ef" stroke="#b8b0a0" stroke-width="1.5"/>`;
 if(o.chotem){const t=cy-h/2;s+=tagT(cx+w*.62+18,t+h*.34+4,LB(["chotem ↑","חוטמו ↑","חוטם ↑"],li),"#222",11);}
 return s+labels(o,li);};
S.etrogCut=(o,li)=>{const cx=140,cy=104,R=78;let s=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#7fae3a"/><circle cx="${cx}" cy="${cy}" r="${R-4}" fill="#f4eebd"/><circle cx="${cx}" cy="${cy}" r="${R-22}" fill="#fffdf2" stroke="#e8dfa8"/>`;
 for(let k=0;k<10;k++){const a=k*Math.PI/5,x=cx+Math.cos(a)*30,y=cy+Math.sin(a)*30;s+=`<line x1="${cx}" y1="${cy}" x2="${cx+Math.cos(a)*46}" y2="${cy+Math.sin(a)*46}" stroke="#e6d9a0" stroke-width="1.5"/><ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="4" transform="rotate(${k*36} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#efe3b8" stroke="#c8b070"/>`;}
 if(o.hole)s+=`<path d="M${cx+R+8} ${cy-6} L${o.hole==="deep"?cx+18:cx+R-16} ${cy-6}" stroke="#3a2a10" stroke-width="4"/>`+tagT(cx,cy+R+15,LB(o.hole==="deep"?["Hole reaches the seed chambers – pasul","ניקב עד חדרי הזרע – פסול","א לאך ביז די קערנדלעך – פסול"]:["Hole only in the peel","ניקב רק בקליפה","א לאך נאר אין דער שאלעכץ"],li),o.hole==="deep"?"#c62828":"#2e7d32",11);
 const L=[[["green outer peel","קליפה ירוקה","גרינע שאלעכץ"],cx,cy-R-6],[["thick white peel","הקליפה העבה","דיקע ווייסע שאלעכץ"],cx,cy-R+16],[["seed chambers","חדרי הזרע","קערנדל־קעמערלעך"],cx,cy+R+15]];
 if(!o.hole)L.forEach(l=>s+=tagT(l[1],l[2],LB(l[0],li),"#333",10.5));return s;};
// ---- lulav ----
S.lulavx=(o,li)=>{const top=o.top||34,base=G-4,cx=140;let s="",col=o.dry?["#e3d39a","#c7b066","#8a7840"]:["#b8dc7c","#6fae3c","#3c6e1e"];const id="lv"+(++_cid);
 s+=`<defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${col[2]}"/><stop offset=".45" stop-color="${col[0]}"/><stop offset="1" stop-color="${col[1]}"/></linearGradient></defs>`;
 let body=`<path d="M${cx-17} ${base} L${cx-9} ${top+40} L${cx-2} ${top+8} L${cx+2} ${top+8} L${cx+9} ${top+40} L${cx+17} ${base}Z" fill="url(#${id})" stroke="${col[2]}" stroke-width="1"/>`;
 for(let k=-6;k<=6;k++)body+=`<line x1="${cx+k*2.6}" y1="${base}" x2="${cx+k*.35}" y2="${top+14+Math.abs(k)*7}" stroke="${col[2]}" stroke-width=".7" opacity=".55"/>`;
 // leaf tips (staggered); center = tiyomes
 let tips="";const T=(x,y,ang,len)=>`<path d="M${x} ${y} l${(Math.sin(ang)*len).toFixed(1)} ${(-Math.cos(ang)*len).toFixed(1)}" stroke="${col[1]}" stroke-width="3" stroke-linecap="round"/>`;
 if(o.spread)for(let k=-5;k<=5;k++)tips+=T(cx+k*.6,top+60,k*.16,46+(5-Math.abs(k))*3);
 else if(o.sep)for(let k=-3;k<=3;k++)tips+=T(cx+k*.6,top+30,k*.06,26+(3-Math.abs(k))*3);
 else if(o.split){const dpt=o.split==="deep"?70:22;tips+=`<path d="M${cx-1} ${top+dpt} Q${cx-10} ${top+10} ${cx-16} ${top-6}" stroke="${col[1]}" stroke-width="3.2" fill="none"/><path d="M${cx+1} ${top+dpt} Q${cx+10} ${top+10} ${cx+16} ${top-6}" stroke="${col[1]}" stroke-width="3.2" fill="none"/>`;}
 else if(o.fork)tips+=`<path d="M${cx} ${top+40} Q${cx-26} ${top} ${cx-32} ${top-14}" stroke="${col[1]}" stroke-width="6" fill="none"/><path d="M${cx} ${top+40} Q${cx+26} ${top} ${cx+32} ${top-14}" stroke="${col[1]}" stroke-width="6" fill="none"/>`;
 else if(!o.cut)tips+=`<path d="M${cx-1} ${top+10} L${cx} ${top-6} L${cx+1} ${top+10}" fill="${col[1]}" stroke="${col[2]}" stroke-width="1"/>`;
 if(o.cut)tips+=`<path d="M${cx-6} ${top+12} l3 -3 l3 3 l3 -3 l3 3" stroke="#c62828" stroke-width="2" fill="none"/>`+(o.cut==="mid"?tagT(cx+40,top+12,LB(["middle leaf cut","העלה האמצעי נקטם","דער מיטלסטער בלאט אפגעשניטן"],li),"#c62828",10.5):"");
 if(o.dryTop)tips+=`<path d="M${cx-3} ${top+30} L${cx} ${top-4} L${cx+3} ${top+30}Z" fill="#d8c37a"/>`;
 let g=body+tips;
 if(o.thorn)for(let y=top+30;y<base-10;y+=9)g+=`<path d="M${cx-9+((y-top)/(base-top))*-2} ${y} l-5 -3 l5 3" stroke="${col[2]}" stroke-width="1.4" fill="none"/><path d="M${cx+9} ${y} l5 -3 l-5 3" stroke="${col[2]}" stroke-width="1.4" fill="none"/>`;
 if(o.hard)g+=`<path d="M${cx-8} ${base} L${cx-3} ${top+30} M${cx+8} ${base} L${cx+3} ${top+30}" stroke="#7a5a2a" stroke-width="2.4"/>`;
 if(o.bend==="kavush")s+=`<g transform="rotate(0)">${body}</g><path d="M${cx} ${top+40} Q${cx+4} ${top+4} ${cx+38} ${top+26}" stroke="${col[1]}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 else if(o.bend)s+=`<g transform="${o.bend==="side"?`rotate(-14 ${cx} ${base}) translate(0 0)`:o.bend==="back"?`rotate(10 ${cx} ${base})`:`rotate(-22 ${cx} ${base})`}"><path d="M${cx} ${base} Q${cx+(o.bend==="back"?-30:42)} ${(base+top)/2} ${cx} ${top}" stroke="${col[1]}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M${cx} ${base} Q${cx+(o.bend==="back"?-30:42)} ${(base+top)/2} ${cx} ${top}" stroke="${col[2]}" stroke-width="1" fill="none"/></g>`;
 else s+=g;
 return s+labels(o,li);};
S.lulavMeasure=(o,li)=>{const cx=150,base=G-6;let s="";const tf=28;
 s+=`<rect x="${cx-7}" y="${base-tf*4-30}" width="14" height="${tf*4+30}" rx="4" fill="#79b041" stroke="#3c6e1e"/><path d="M${cx-1} ${base-tf*4-30} L${cx} ${base-tf*4-48} L${cx+1} ${base-tf*4-30}" fill="#79b041" stroke="#3c6e1e"/>`;
 for(let i=0;i<5;i++)s+=`<ellipse cx="${cx-18}" cy="${base-14-i*18}" rx="8" ry="5" fill="#2f7d3a"/><ellipse cx="${cx+20}" cy="${base-18-i*19}" rx="7" ry="9" fill="#4a8e3c" opacity=".9"/>`;
 s+=vd(206,base,base-tf*3,["3 tefachim (hadas)","3 טפחים (הדס)","3 טפחים (הדס)"],"#2d6e39",li)+vd(240,base,base-tf*4,["+1 tefach (lulav)","+טפח (לולב)","+1 טפח (לולב)"],"#8a5a10",li);
 return s+labels(o,li);};
function vd(x,y1,y2,t,c,li){return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${c}" stroke-width="2" marker-start="url(#ahg)" marker-end="url(#ahg)"/>`+`<text x="${x+4}" y="${(y1+y2)/2}" font-size="10" fill="${c}" font-weight="700" transform="rotate(-90 ${x+4} ${(y1+y2)/2})" text-anchor="middle">${esc(LB(t,li))}</text>`}
// ---- hadas ----
S.hadasx=(o,li)=>{const cx=140,base=G-4,top=o.cut?58:36;const lc=o.dry?["#e2cf6e","#a8902e"]:["#3f8a3c","#245a22"];let s=`<line x1="${cx}" y1="${base}" x2="${cx}" y2="${top}" stroke="#7a4e2a" stroke-width="4"/>`;
 const leaf=(x,y,a,sc)=>`<ellipse cx="0" cy="-9" rx="${4.6*(sc||1)}" ry="${10*(sc||1)}" fill="${lc[0]}" stroke="${lc[1]}" stroke-width="1" transform="translate(${x} ${y}) rotate(${a})"/>`;
 const nodes=o.bare?[base-40,base-100]:[];if(!o.bare)for(let y=base-12;y>top+8;y-=17)nodes.push(y);
 nodes.forEach((y,i)=>{if(o.shote){const off=i%2?0:8;s+=leaf(cx,y,-48)+leaf(cx,y,48)+leaf(cx+(i%2?5:-5),y-off-6,i%2?20:-20);}
  else s+=leaf(cx,y,-52)+leaf(cx,y,52)+leaf(cx,y+1,0,.9);});
 if(!o.cut&&!o.bare)s+=leaf(cx,top+4,-12,.8)+leaf(cx,top+4,12,.8);
 if(o.cut)s+=`<path d="M${cx-6} ${top} l3 -3 l3 3 l3 -3 l3 3" stroke="#c62828" stroke-width="2" fill="none"/>`+(o.tmara?`<circle cx="${cx}" cy="${top-6}" r="4" fill="#9ccc65" stroke="#4b7420"/>`:"");
 if(o.berries){const n=o.berries.n||6,bc={k:"#1d1d2a",r:"#b0302a",g:"#7cb342"}[o.berries.c||"k"];for(let i=0;i<n;i++){const y=base-16-NX(i+11)*(base-top-30),x=cx+(i%2?14:-14)+(NX(i+31)-.5)*6;s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="${bc}"/><path d="M${x.toFixed(1)} ${(y-3.5).toFixed(1)} l0 -3" stroke="${bc}" stroke-width="1"/>`;}}
 return s+labels(o,li);};
// ---- aravah ----
S.aravahx=(o,li)=>{const cx=140,base=G-4,top=o.cut?62:34;const tz=o.tz;const stem=tz?"#e8e4d0":"#a23a24";const lc=o.dry?["#c9a65a","#8a6a2a"]:o.wilt?["#8aa860","#5a7040"]:["#5c9a4a","#2f5e26"];
 let s=`<path d="M${cx} ${base} Q${cx+4} ${(base+top)/2} ${cx} ${top}" stroke="${stem}" stroke-width="3.5" fill="none"${tz?' stroke-opacity="1"':''}/>${tz?`<path d="M${cx} ${base} Q${cx+4} ${(base+top)/2} ${cx} ${top}" stroke="#a09a80" stroke-width="1" fill="none"/>`:""}`;
 const n=o.bare?3:8;for(let i=0;i<n;i++){const y=base-14-i*((base-top-20)/n),side=i%2?1:-1,a=side*(o.wilt?70:32);
  if(tz)s+=`<path d="M0 0 L-12 -14 Q0 -28 12 -14Z" transform="translate(${cx} ${y}) rotate(${side*40}) translate(0 -2)" fill="${lc[0]}" stroke="${lc[1]}" stroke-width="1" stroke-dasharray="${o.tz?"2 1":""}"/>`;
  else{const L=o.wilt?18:30;s+=`<path d="M0 0 Q${4.5} ${-L/2} 0 ${-L} Q${-4.5} ${-L/2} 0 0Z" transform="translate(${cx} ${y}) rotate(${a})" fill="${lc[0]}" stroke="${lc[1]}" stroke-width="${o.saw?1.6:1}" ${o.saw?'stroke-dasharray="1.5 1.2"':''}/>`;}}
 if(o.cut)s+=`<path d="M${cx-6} ${top} l3 -3 l3 3 l3 -3 l3 3" stroke="#c62828" stroke-width="2" fill="none"/>`;
 else if(!o.bare)s+=`<path d="M0 0 Q4 -10 0 -22 Q-4 -10 0 0Z" transform="translate(${cx} ${top})" fill="${lc[0]}" stroke="${lc[1]}"/>`;
 return s+labels(o,li);};
S.leaves2=(o,li)=>{let s=`<path d="M40 70 Q130 46 236 70 Q130 92 40 70Z" fill="#5c9a4a" stroke="#2f5e26"/><line x1="40" y1="70" x2="236" y2="70" stroke="#2f5e26"/>`+`<path d="M60 150 Q120 112 196 140 Q214 150 196 158 Q120 186 60 150Z" fill="#4f8a3e" stroke="#2f5e26" stroke-dasharray="2 1.3"/><line x1="60" y1="150" x2="206" y2="150" stroke="#2f5e26"/>`;
 s+=tagT(140,40,LB(["aravah: long, smooth edge","ערבה: עלה משוך, פיה חלק","ערבה: לאנג, גלאטער ראנד"],li),"#2e7d32",11)+tagT(140,192,LB(["tzaftzafa: round, saw-edged","צפצפה: עלה עגול, פיה כמסר","צפצפה: קיילעכדיג, ווי א זעג"],li),"#c62828",11);return s;};
// ---- tools ----
S.tool=(o,li)=>{let s="";if(o.k==="sickle")s=`<rect x="52" y="62" width="70" height="16" rx="7" fill="#c89a5a" transform="rotate(35 87 70)"/><path d="M110 96 Q200 60 212 140 Q200 110 120 110Z" fill="#9aa0a6" stroke="#555"/>${[0,1,2,3,4,5,6,7,8].map(k=>`<path d="M${128+k*9} ${108-k*1.5} l3 -4 l3 4" stroke="#555" fill="none"/>`).join("")}`;
 if(o.k==="saw")s=`<path d="M70 90 L236 104 L236 122 L70 128Z" fill="#c9ccd0" stroke="#666"/>${Array.from({length:22},(_,k)=>`<path d="M${74+k*7.5} ${128-k*.3} l3.7 6 l3.7 -6" stroke="#666" fill="none"/>`).join("")}<rect x="30" y="82" width="44" height="52" rx="10" fill="#8a3a22"/><rect x="42" y="96" width="20" height="24" rx="6" fill="#fff"/>`;
 if(o.k==="compass")s=`<circle cx="140" cy="44" r="12" fill="none" stroke="#666" stroke-width="4"/><line x1="140" y1="56" x2="96" y2="186" stroke="#888" stroke-width="7"/><line x1="140" y1="56" x2="186" y2="186" stroke="#888" stroke-width="7"/><line x1="112" y1="140" x2="170" y2="140" stroke="#888" stroke-width="3"/>`;
 return s+labels(o,li);};
S.amah=(o,li)=>{let s="";const bar=(y,n,w,c)=>{let r=`<rect x="40" y="${y}" width="${w}" height="20" fill="${c}" stroke="#4a2a6a"/>`;for(let i=0;i<=n;i++)r+=`<line x1="${40+i*w/n}" y1="${y-4}" x2="${40+i*w/n}" y2="${y+24}" stroke="#4a2a6a"/><text x="${40+i*w/n}" y="${y-6}" font-size="9" text-anchor="middle">${i}</text>`;return r;};
 const a=o.from||5,b=a===5?6:5;s+=bar(40,a,200,"#9b7ad0")+bar(100,b,200,"#b79ae0")+bar(160,3,200*3/b+(a===6?200*(3/5-3/6)*0:0),"#7e5cb8");
 s+=tagT(140,30,LB(a===5?["amah of 5 tefachim","אמה בת חמשה טפחים","אמה פון 5 טפחים"]:["amah of 6 tefachim","אמה בת ששה טפחים","אמה פון 6 טפחים"],li),"#4a2a6a",11)+tagT(140,92,LB(a===5?["divided into 6","עשה אותה ששה","צעטיילט אויף 6"]:["divided into 5","עשה אותה חמשה","צעטיילט אויף 5"],li),"#4a2a6a",11)+tagT(140,196,LB(a===5?["3 for hadas → ⁦2½⁩ real tefachim","3 להדס → תרי ופלגא","3 פארן הדס → ⁦2½⁩ טפחים"]:["3 for hadas → 3⅗ real tefachim","3 להדס → תלתא ותלתא חומשי","3 פארן הדס → 3⅗ טפחים"],li),"#4a2a6a",11);
 return s;};
// make the plain S.minim use the realistic drawings
const _oldMinim=S.minim;S.minim=(o,li)=>{
 if(o.k==="esrog")return S.etrog({col:o.kushi?"k":o.green?"g":o.dry?"d":"y",pitom:o.nopitom?"off":1,spots:o.spots?{n:o.spots==="most"?40:7,where:o.spots==="most"?"rov":"body"}:0,peel:o.peeled,hole:o.hole==="through"?"chaser":o.hole?"small":0,cmp:o.size,tag:o.tag},li);
 if(o.k==="lulav"&&!o.short)return S.lulavx({dry:o.dry,cut:o.cut,spread:o.split,sep:o.sep,tag:o.tag},li);
 if(o.k==="lulav"&&o.short)return S.lulavMeasure({},li);
 if(o.k==="hadas")return S.hadasx({dry:o.dry,cut:o.cut,berries:o.berries?{n:8,c:"k"}:0,tag:o.tag},li);
 if(o.k==="aravah")return S.aravahx({dry:o.dry,cut:o.cut,tz:o.round,tag:o.tag},li);
 return _oldMinim(o,li);};

window.PICS_S=S;window.PICS_txt=txt;
window.drawPic=function(id,cap,v,li){const p=PIC[id];if(!p)return"";
 const body=S[p.s](p,li).replace(/font-size="(\d+(?:\.\d+)?)"/g,(m,n)=>+n<13.5?'font-size="13.5" font-weight="700"':m);
 const vb=v?`<div class="pv" style="background:${VC[v.c||v]||"#555"}">${esc(v.t?v.t[li]:lw(v,li))}</div>`:"";
 return `<figure class="pic">${vb}<svg viewBox="0 0 280 222" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(cap||"")}">${DEF}<rect x="0" y="${G}" width="280" height="22" fill="#d9c7a3"/>${body}</svg>${cap?`<figcaption>${esc(cap)}</figcaption>`:""}</figure>`;};
window.picsHTML=function(st,li){return '<div class="pics">'+st.pics.map(p=>drawPic(p[0],Array.isArray(p[1])?p[1][li]:p[1],p[2],li)).join("")+'</div>'};
})();

/* PICTURE KIT (his style, Dec 27): PK.WL = one line per hard word · PK.YN = may / may not · PK.TWO = two big drawings with their word */
(function(){const PK=window.PK=window.PK||{};PK.I={"camel": ["10 0 140 130", "<path d=\"M22 128 C20 92 34 78 46 60 C50 40 64 30 80 32 C98 34 120 44 126 54 C130 62 122 70 112 69 C98 70 88 70 82 74 C74 92 70 108 72 128Z\" fill=\"#c79a5b\" stroke=\"#4e342e\" stroke-width=\"2.4\"/><path d=\"M58 38 q-8 -14 2 -16 q8 4 6 14Z\" fill=\"#c79a5b\" stroke=\"#4e342e\" stroke-width=\"2\"/><circle cx=\"84\" cy=\"46\" r=\"3.4\" fill=\"#222\"/><path d=\"M112 62 q8 0 13 -3\" stroke=\"#4e342e\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"118\" cy=\"52\" r=\"1.8\" fill=\"#222\"/><path d=\"M96 36 L94 70 M60 34 Q78 52 95 54 M70 72 L62 34\" stroke=\"#d32f2f\" stroke-width=\"5\" fill=\"none\"/><path d=\"M94 70 Q104 104 146 100\" stroke=\"#d32f2f\" stroke-width=\"4\" fill=\"none\"/>"], "camelw": ["10 0 140 130", "<path d=\"M22 128 C20 92 34 78 46 60 C50 40 64 30 80 32 C98 34 120 44 126 54 C130 62 122 70 112 69 C98 70 88 70 82 74 C74 92 70 108 72 128Z\" fill=\"#efe6d2\" stroke=\"#4e342e\" stroke-width=\"2.4\"/><path d=\"M58 38 q-8 -14 2 -16 q8 4 6 14Z\" fill=\"#efe6d2\" stroke=\"#4e342e\" stroke-width=\"2\"/><circle cx=\"84\" cy=\"46\" r=\"3.4\" fill=\"#222\"/><path d=\"M112 62 q8 0 13 -3\" stroke=\"#4e342e\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"118\" cy=\"52\" r=\"1.8\" fill=\"#222\"/><circle cx=\"122\" cy=\"62\" r=\"8\" fill=\"none\" stroke=\"#d32f2f\" stroke-width=\"4.5\"/>"], "donkey": ["10 0 140 130", "<path d=\"M52 36 q-14 -28 -4 -34 q14 8 16 30Z M68 32 q-2 -28 8 -30 q8 12 0 30Z\" fill=\"#8d8d92\" stroke=\"#4e342e\" stroke-width=\"2\"/><path d=\"M26 128 C28 92 38 66 50 44 C56 32 72 26 84 34 C98 46 116 66 126 80 C130 90 120 98 110 94 C98 88 90 84 82 84 C78 98 78 112 82 128Z\" fill=\"#8d8d92\" stroke=\"#4e342e\" stroke-width=\"2.4\"/><circle cx=\"80\" cy=\"48\" r=\"3.6\" fill=\"#222\"/><circle cx=\"118\" cy=\"82\" r=\"2\" fill=\"#222\"/><path d=\"M106 90 q8 0 12 -3\" stroke=\"#4e342e\" stroke-width=\"2\" fill=\"none\"/><path d=\"M104 86 L122 92\" stroke=\"#d32f2f\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle cx=\"103\" cy=\"86\" r=\"7\" fill=\"none\" stroke=\"#d32f2f\" stroke-width=\"4.5\"/>"], "horse": ["10 0 140 130", "<path d=\"M56 24 C34 40 26 76 20 122 L36 128 C40 90 50 60 64 40Z\" fill=\"#3e2415\"/><path d=\"M56 34 q-4 -18 4 -22 q10 8 10 18Z\" fill=\"#7a4a2b\" stroke=\"#4e342e\" stroke-width=\"2\"/><path d=\"M26 128 C28 92 38 66 50 44 C56 32 72 26 84 34 C98 46 116 66 126 80 C130 90 120 98 110 94 C98 88 90 84 82 84 C78 98 78 112 82 128Z\" fill=\"#7a4a2b\" stroke=\"#4e342e\" stroke-width=\"2.4\"/><circle cx=\"80\" cy=\"48\" r=\"3.6\" fill=\"#222\"/><circle cx=\"118\" cy=\"82\" r=\"2\" fill=\"#222\"/><path d=\"M106 90 q8 0 12 -3\" stroke=\"#4e342e\" stroke-width=\"2\" fill=\"none\"/><path d=\"M34 96 Q56 112 80 98\" stroke=\"#d32f2f\" stroke-width=\"8\" fill=\"none\"/><circle cx=\"82\" cy=\"100\" r=\"7\" fill=\"none\" stroke=\"#d32f2f\" stroke-width=\"4\"/><path d=\"M88 104 Q112 124 146 112\" stroke=\"#d32f2f\" stroke-width=\"3.5\" fill=\"none\"/>"], "needle": ["0 0 120 90", "<path d=\"M14 78 L92 14\" stroke=\"#90a4ae\" stroke-width=\"6\" stroke-linecap=\"round\"/><ellipse cx=\"96\" cy=\"11\" rx=\"12\" ry=\"6.5\" transform=\"rotate(-39 96 11)\" fill=\"#fff\" stroke=\"#90a4ae\" stroke-width=\"4\"/><path d=\"M96 11 Q120 34 92 52 Q70 66 104 82\" stroke=\"#d32f2f\" stroke-width=\"2.6\" fill=\"none\"/>"], "ring": ["0 0 120 90", "<circle cx=\"60\" cy=\"58\" r=\"25\" fill=\"none\" stroke=\"#d4a017\" stroke-width=\"8\"/><rect x=\"40\" y=\"10\" width=\"40\" height=\"25\" rx=\"5\" fill=\"#e6b93a\" stroke=\"#8a6400\" stroke-width=\"2.5\"/><path d=\"M52 29 V17 L60 25 L68 17 V29\" stroke=\"#6b4a00\" stroke-width=\"3\" fill=\"none\"/>"], "headring": ["0 0 120 90", "<path d=\"M18 90 Q22 66 46 64 V54 H74 V64 Q98 66 102 90Z\" fill=\"#6d5a8a\"/><ellipse cx=\"60\" cy=\"36\" rx=\"25\" ry=\"30\" fill=\"#8d7ab0\"/><path d=\"M34 27 a26 8 0 0 0 52 0\" fill=\"none\" stroke=\"#d4a017\" stroke-width=\"9\"/>"], "spicebox": ["0 0 120 90", "<path d=\"M38 12 Q60 -4 82 12\" stroke=\"#9e9e9e\" stroke-width=\"3\" fill=\"none\"/><rect x=\"30\" y=\"22\" width=\"60\" height=\"50\" rx=\"16\" fill=\"#e3e8eb\" stroke=\"#78909c\" stroke-width=\"3\"/><path d=\"M30 40 H90\" stroke=\"#78909c\" stroke-width=\"3\"/><g fill=\"#78909c\"><circle cx=\"46\" cy=\"54\" r=\"3\"/><circle cx=\"60\" cy=\"54\" r=\"3\"/><circle cx=\"74\" cy=\"54\" r=\"3\"/><circle cx=\"53\" cy=\"63\" r=\"3\"/><circle cx=\"67\" cy=\"63\" r=\"3\"/></g>"], "flask": ["0 0 120 90", "<rect x=\"53\" y=\"6\" width=\"14\" height=\"10\" rx=\"2\" fill=\"#8d6e63\"/><path d=\"M54 16 H66 V32 Q88 40 86 62 Q84 82 60 82 Q36 82 34 62 Q32 40 54 32Z\" fill=\"#f3e7b0\" stroke=\"#8a6400\" stroke-width=\"3\"/><path d=\"M36 58 Q60 50 85 58 Q84 80 60 80 Q36 80 36 58Z\" fill=\"#d9b23a\"/>"], "beam": ["0 0 150 130", "<rect x=\"8\" y=\"8\" width=\"13\" height=\"112\" fill=\"#6d4c41\"/><g fill=\"#7c9a3d\" stroke=\"#4f6a1f\" stroke-width=\"1.3\"><ellipse cx=\"58\" cy=\"98\" rx=\"7\" ry=\"5.5\"/><ellipse cx=\"71\" cy=\"98\" rx=\"7\" ry=\"5.5\"/><ellipse cx=\"84\" cy=\"98\" rx=\"7\" ry=\"5.5\"/><ellipse cx=\"97\" cy=\"98\" rx=\"7\" ry=\"5.5\"/><ellipse cx=\"64\" cy=\"87\" rx=\"7\" ry=\"5.5\"/><ellipse cx=\"77\" cy=\"87\" rx=\"7\" ry=\"5.5\"/><ellipse cx=\"90\" cy=\"87\" rx=\"7\" ry=\"5.5\"/><ellipse cx=\"58\" cy=\"76\" rx=\"7\" ry=\"5.5\"/><ellipse cx=\"71\" cy=\"76\" rx=\"7\" ry=\"5.5\"/></g><rect x=\"46\" y=\"104\" width=\"66\" height=\"9\" rx=\"3\" fill=\"#bcaaa4\" stroke=\"#6d4c41\"/><rect x=\"14\" y=\"52\" width=\"130\" height=\"15\" rx=\"4\" fill=\"#8d6e63\" stroke=\"#5d4037\" stroke-width=\"1.5\" transform=\"rotate(4 14 58)\"/><path d=\"M80 114 q-5 8 0 11 q5 -3 0 -11\" fill=\"#c9a227\"/><path d=\"M95 114 q-5 8 0 11 q5 -3 0 -11\" fill=\"#c9a227\"/><path d=\"M128 14 v26 M122 33 l6 8 l6 -8\" stroke=\"#c62828\" stroke-width=\"3\" fill=\"none\"/>"], "gat": ["0 0 150 130", "<g fill=\"#7b1fa2\" stroke=\"#4a148c\" stroke-width=\"1\"><circle cx=\"48\" cy=\"92\" r=\"6.6\"/><circle cx=\"61\" cy=\"92\" r=\"6.6\"/><circle cx=\"74\" cy=\"92\" r=\"6.6\"/><circle cx=\"87\" cy=\"92\" r=\"6.6\"/><circle cx=\"100\" cy=\"92\" r=\"6.6\"/><circle cx=\"54\" cy=\"82\" r=\"6.6\"/><circle cx=\"67\" cy=\"82\" r=\"6.6\"/><circle cx=\"80\" cy=\"82\" r=\"6.6\"/><circle cx=\"93\" cy=\"82\" r=\"6.6\"/><circle cx=\"48\" cy=\"72\" r=\"6.6\"/><circle cx=\"61\" cy=\"72\" r=\"6.6\"/><circle cx=\"74\" cy=\"72\" r=\"6.6\"/><circle cx=\"87\" cy=\"72\" r=\"6.6\"/><circle cx=\"100\" cy=\"72\" r=\"6.6\"/></g><path d=\"M18 84 L26 112 L124 112 L132 84\" fill=\"#d7ccc8\" fill-opacity=\".55\" stroke=\"#6d4c41\" stroke-width=\"2.5\"/><path d=\"M27 48 v12 a48 11 0 0 0 96 0 v-12\" fill=\"#a1887f\" stroke=\"#5d4037\" stroke-width=\"1.5\"/><ellipse cx=\"75\" cy=\"48\" rx=\"48\" ry=\"11\" fill=\"#bc9a85\" stroke=\"#5d4037\" stroke-width=\"1.5\"/><path d=\"M75 4 v26 M69 23 l6 8 l6 -8\" stroke=\"#c62828\" stroke-width=\"3\" fill=\"none\"/><path d=\"M68 114 q-5 8 0 11 q5 -3 0 -11 M84 114 q-5 8 0 11 q5 -3 0 -11\" fill=\"#7b1fa2\"/>"], "camelok": ["0 0 230 170", "<g fill=\"#c79a5b\" stroke=\"#4e342e\" stroke-width=\"2.6\"><path d=\"M54 98 V160 M72 104 V160 M136 104 V160 M152 98 V160\" stroke-width=\"9\" stroke=\"#c79a5b\"/><path d=\"M44 96 Q46 70 74 66 Q92 26 116 64 Q150 66 158 82 Q172 80 176 48 Q178 30 194 28 Q214 28 220 40 Q222 50 204 50 Q194 52 192 66 Q188 106 156 110 Q100 120 60 110 Q44 108 44 96Z\"/><path d=\"M46 88 Q32 100 36 122\" fill=\"none\"/></g><circle cx=\"200\" cy=\"37\" r=\"2.8\" fill=\"#222\"/><path d=\"M205 28 L206 50 M186 30 L205 41\" stroke=\"#d32f2f\" stroke-width=\"4.5\"/><path d=\"M206 50 Q212 84 228 84\" stroke=\"#d32f2f\" stroke-width=\"3.5\" fill=\"none\"/>"], "camelload": ["0 0 230 170", "<g fill=\"#c79a5b\" stroke=\"#4e342e\" stroke-width=\"2.6\"><path d=\"M54 98 V160 M72 104 V160 M136 104 V160 M152 98 V160\" stroke-width=\"9\" stroke=\"#c79a5b\"/><path d=\"M44 96 Q46 70 74 66 Q92 26 116 64 Q150 66 158 82 Q172 80 176 48 Q178 30 194 28 Q214 28 220 40 Q222 50 204 50 Q194 52 192 66 Q188 106 156 110 Q100 120 60 110 Q44 108 44 96Z\"/><path d=\"M46 88 Q32 100 36 122\" fill=\"none\"/></g><circle cx=\"200\" cy=\"37\" r=\"2.8\" fill=\"#222\"/><g stroke=\"#5d4037\" stroke-width=\"2.4\"><rect x=\"70\" y=\"26\" width=\"34\" height=\"34\" fill=\"#b98a52\"/><rect x=\"106\" y=\"22\" width=\"38\" height=\"40\" fill=\"#cfa368\"/><rect x=\"86\" y=\"2\" width=\"36\" height=\"24\" fill=\"#e0b97f\"/></g><path d=\"M66 60 Q104 74 148 62\" stroke=\"#5d4037\" stroke-width=\"4\" fill=\"none\"/>"]};
PK.F="Assistant,Heebo,'Noto Sans Hebrew',sans-serif";PK.FW="'Suez One',Heebo,'Noto Sans Hebrew',sans-serif";
const E=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const L=PK.L=(t,li)=>Array.isArray(t)?t[li]:t;
const wd=(s,f)=>{let w=0;for(const c of String(s))w+=/[\u0591-\u05c7]/.test(c)?0:/[ .,:·'׳יוןl i]/.test(c)?.31:/[שמאטםס]/.test(c)?.68:.56;return w*f*(PK.K||1)};
const T=PK.T=(x,y,s,o)=>{o=o||{};const mw=o.c==="#8a4b00"&&/[֐-׿]/.test(s);let f=(o.fs||17)*(mw?1.02:1.07);const m=o.max||0;while(m&&f>10&&wd(s,f)>m)f-=.5;return `<text x="${x}" y="${y}" font-size="${f}" font-weight="${mw?400:o.fw||500}" fill="${o.c||"#14213a"}" text-anchor="${o.a||"middle"}" font-family="${mw?PK.FW:PK.F}">${/[֐-׿]/.test(s)?"\u2067"+E(s)+"\u2069":E(s)}</text>`};
const IC=PK.IC=(k,x,y,w,h)=>{const a=Array.isArray(k)?k:PK.I[k];if(!a)return "";return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${a[0]}">${a[1]}</svg>`};
const SV=(W,H,b)=>`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="direction:ltr;max-width:540px;display:block;margin:0 auto">${b}</svg>`;
const bar=(y,txt,c,li)=>{const k={g:["#2e7d32","#eef7ee"],r:["#c62828","#fdf0f0"],y:["#8a5a00","#fff8e6"]}[c||"g"];return `<rect x="12" y="${y}" width="496" height="40" rx="10" fill="${k[1]}" stroke="${k[0]}" stroke-width="1.2"/>`+T(260,y+26.5,L(txt,li),{fs:18.5,fw:700,c:k[0],max:476})};
/* rows: [icon, mishna word (Hebrew), [en,he,yi]] or {bar:[en,he,yi],c:"g|r|y"} */
PK.WL=(rows,foot)=>li=>{let y=2,b="";const R=li>0;rows.concat(foot?[foot]:[]).forEach((r,i)=>{if(r.bar){b+=bar(y+7,r.bar,r.c,li);y+=57;return}
 b+=IC(r[0],R?430:12,y+9,78,68)+T(R?412:108,y+52,r[1],{fs:22,fw:700,c:"#8a4b00",a:R?"end":"start",max:166}).replace('text-anchor="end"','text-anchor="end"')+(li==1&&L(r[2],1)===r[1]?"":T(R?222:300,y+51,L(r[2],li),{fs:19.5,a:R?"end":"start",max:212}));
 y+=88;const n=rows[i+1];if(n&&!n.bar)b+=`<line x1="14" x2="506" y1="${y}" y2="${y}" stroke="#ece5d2" stroke-width="1.5"/>`});return SV(520,y+4,b)};
/* PK.YN({i:icon,t:[..],w:"mishna word"}, {…}, foot) – green may, red may not */
PK.YN=(yes,no,foot)=>li=>{let b="";const R=li>0,cell=(q,ok,x)=>{const c=ok?"#2e7d32":"#c62828";return `<rect x="${x}" y="4" width="242" height="${q.w?262:234}" rx="12" fill="${ok?"#eef7ee":"#fdf0f0"}"/>`+T(x+(R?218:24),42,ok?"✓":"✗",{fs:32,fw:900,c})+IC(q.i,x+16,40,210,142)+(q.w?T(x+121,212,q.w,{fs:22,fw:700,c:"#8a4b00",max:222}):"")+T(x+121,q.w?245:216,L(q.t,li),{fs:19.5,fw:600,c,max:224})};
 const h=(yes.w||no.w)?276:248;b=cell(yes,1,R?268:10)+cell(no,0,R?10:268)+(foot?bar(h,foot.bar,foot.c,li):"");return SV(520,h+(foot?50:0),b)};
/* PK.TWO([[icon,"mishna word",[en,he,yi]],…2-3], foot) */
PK.TWO=(c,foot)=>li=>{const n=c.length,w=(500-(n-1)*14)/n;let b="";c.forEach((q,i)=>{const k=li>0?n-1-i:i,x=10+k*(w+14);b+=`<rect x="${x}" y="4" width="${w}" height="240" rx="12" fill="#faf7ef"/>`+IC(q[0],x+12,12,w-24,140)+T(x+w/2,188,q[1],{fs:22,fw:700,c:"#8a4b00",max:w-12})+(li==1&&L(q[2],1)===q[1]?"":T(x+w/2,220,L(q[2],li),{fs:19.5,max:w-12}))});if(foot)b+=bar(256,foot.bar,foot.c,li);return SV(520,foot?304:248,b)};
PK.SET=(map,mas)=>(window.PX&&PX[mas]||[]).forEach(x=>{const a=map[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(g=>{const s=x[g]&&x[g].s;if(!s)return;const f=(Array.isArray(a[0][0])?a:[a]).map(q=>({fig:{t:q[0],svg:q[1],h:q[2]}})),i=s.findIndex(v=>v&&v.fig);if(i>=0)s.splice(i,1,...f);else s.push(...f)})});
})();
