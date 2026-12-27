// Eruvin perek 4 – explanatory charts (overlapping 4 amos, 4,000 amos via a tree, round vs square techum)
(function(){
const R=(en,he,yi)=>[en,he,yi];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||15}" font-weight="${o.fw||700}" fill="${o.c||"#1f2633"}" text-anchor="${o.a||"middle"}" font-family="Heebo,sans-serif">${/[֐-׿]/.test(s)?"⁧"+E(s)+"⁩":E(s)}</text>`;
const L=(t,li)=>Array.isArray(t)?t[li]:t;
const man=(x,y,c)=>`<circle cx="${x}" cy="${y-16}" r="7" fill="${c}"/><rect x="${x-6}" y="${y-9}" width="12" height="18" rx="5" fill="${c}"/>`;
// 4:6 – three people's 4 amos in a row
function overlapSVG(li){const W=760;let h="";const cols=["#1e88e5","#43a047","#e53935"],xs=[230,380,530],S=200;
 h+=T(W/2,24,L(R("Each person's 4 amos – the middle one overlaps both","ארבע אמות של כל אחד – האמצעי נוגע בשניהם","דריי מענטשן – דער מיטלסטער האט א טייל מיט ביידע"),li),{fs:16,c:"#1d3e7a",fw:800});
 xs.forEach((x,i)=>{h+=`<rect x="${x-S/2}" y="45" width="${S}" height="${S}" rx="6" fill="${cols[i]}" fill-opacity=".13" stroke="${cols[i]}" stroke-width="2.5"/>`+man(x,155,cols[i])});
 h+=`<rect x="280" y="45" width="50" height="${S}" fill="#7e57c2" fill-opacity=".25"/><rect x="430" y="45" width="50" height="${S}" fill="#7e57c2" fill-opacity=".25"/>`;
 h+=T(305,262,L(R("shared","משותף","פון ביידע"),li),{fs:13,c:"#5e35b1"})+T(455,262,L(R("shared","משותף","פון ביידע"),li),{fs:13,c:"#5e35b1"});
 h+=T(230,290,L(R("A","א","א"),li),{fs:16,c:cols[0]})+T(380,290,L(R("B (middle)","ב (אמצעי)","ב (מיטלסטער)"),li),{fs:16,c:cols[1]})+T(530,290,L(R("C","ג","ג"),li),{fs:16,c:cols[2]});
 h+=T(W/2,320,L(R("A with B ✓ · B with C ✓ · A with C ✗ (their amos don't touch)","א עם ב ✓ · ב עם ג ✓ · א עם ג ✗ (אין אמותיהם נוגעות)","א מיט ב ✓ · ב מיט ג ✓ · א מיט ג ✗ (זייערע אמות רירן זיך נישט)"),li),{fs:15,fw:800});
 return `<svg viewBox="0 0 ${W} 336" xmlns="http://www.w3.org/2000/svg" style="direction:ltr">${h}</svg>`}
// 4:7 – he stands, the tree, his home: 2,000 + 2,000
function treeSVG(li){const W=760;let h="";const rtl=li>0,X=v=>rtl?W-v:v,y=120;
 h+=T(W/2,24,L(R("'My residence at the base of the tree'","״שביתתי בעיקרו״","״מיין שביתה איז ביים בוים׳ס שטאם״"),li),{fs:16,c:"#1d3e7a",fw:800});
 h+=`<line x1="${X(80)}" y1="${y}" x2="${X(680)}" y2="${y}" stroke="#90a4ae" stroke-width="4" stroke-dasharray="2 8" stroke-linecap="round"/>`;
 h+=man(X(80),y,"#1e88e5")+T(X(80),y+36,L(R("Where he stands","מקום רגליו","וואו ער שטייט"),li),{fs:13});
 const tx=X(380);h+=`<rect x="${tx-5}" y="${y-30}" width="10" height="30" fill="#795548"/><circle cx="${tx}" cy="${y-48}" r="26" fill="#43a047"/>`+T(tx,y+36,L(R("The tree","האילן","דער בוים"),li),{fs:13});
 const hx=X(680);h+=`<path d="M${hx-26} ${y} v-30 l26 -22 l26 22 v30 z" fill="#ffb74d" stroke="#e65100" stroke-width="2"/>`+T(hx,y+36,L(R("His home","ביתו","זיין הויז"),li),{fs:13});
 [[80,380],[380,680]].forEach(([a,b])=>{const x1=X(a)+(rtl?-10:10),x2=X(b)+(rtl?10:-10);h+=`<line x1="${x1}" y1="${y+60}" x2="${x2}" y2="${y+60}" stroke="#1d3e7a" stroke-width="2.5" marker-start="url(#ar)" marker-end="url(#ar)"/>`+T((X(a)+X(b))/2,y+54,L(R("2,000 amos","אלפיים אמה","אלפיים אמה"),li),{fs:14,c:"#1d3e7a"})});
 h+=`<rect x="${W/2-150}" y="${y+80}" width="300" height="36" rx="18" fill="#1d3e7a"/>`+T(W/2,y+104,L(R("= 4,000 amos after dark","= ארבעת אלפים אמה משחשכה","צוזאמען 4,000 אמה אום שבת"),li),{fs:16,c:"#fff",fw:800});
 return `<svg viewBox="0 0 ${W} 250" xmlns="http://www.w3.org/2000/svg" style="direction:ltr"><defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1d3e7a"/></marker></defs>${h}</svg>`}
// 4:8 – round vs square
function sqSVG(li){const W=760;let h="";const cx1=220,cx2=540,cy=170,r=110;
 h+=T(W/2,24,L(R("2,000 amos around him – round or square?","אלפיים אמה סביבו – עגולות או מרובעות?","אלפיים אמה ארום אים – רונד אדער פירעקיג?"),li),{fs:16,c:"#1d3e7a",fw:800});
 h+=`<circle cx="${cx1}" cy="${cy}" r="${r}" fill="#1e88e5" fill-opacity=".15" stroke="#1e88e5" stroke-width="2.5"/>`+man(cx1,cy+8,"#1d3e7a");
 h+=`<rect x="${cx2-r}" y="${cy-r}" width="${2*r}" height="${2*r}" fill="#43a047" fill-opacity=".15" stroke="#43a047" stroke-width="2.5"/>`+man(cx2,cy+8,"#1d3e7a");
 h+=`<path d="M${cx2+r} ${cy-r} L${cx2+r*0.71} ${cy-r} A${r} ${r} 0 0 1 ${cx2+r} ${cy-r*0.71} Z" fill="#fbc02d" fill-opacity=".9"/>`;
 h+=`<circle cx="${cx2}" cy="${cy}" r="${r}" fill="none" stroke="#1e88e5" stroke-width="1.5" stroke-dasharray="5 5"/>`;
 h+=`<line x1="${cx2}" y1="${cy}" x2="${cx2+r}" y2="${cy-r}" stroke="#e65100" stroke-width="2"/>`+T(cx2+r+8,cy-r-8,L(R("corner: more than 2,000","בזווית: יותר מאלפיים","אין די עקן: מער ווי אלפיים"),li),{fs:13,c:"#e65100",a:"start"});
 h+=T(cx1,cy+r+28,L(R("Rabbi Chanina ben Antignos: round","רבי חנינא בן אנטיגנוס: עגולות","רבי חנינא בן אנטיגנוס: רונד"),li),{fs:14});
 h+=T(cx2,cy+r+28,L(R("Chachamim: square ✓ – he gains the corners","חכמים: מרובעות ✓ – נשכר לזוויות","חכמים: פירעקיג ✓ – ער געווינט די עקן"),li),{fs:14,c:"#2e7d32"});
 return `<svg viewBox="0 0 ${W} 330" xmlns="http://www.w3.org/2000/svg" style="direction:ltr">${h}</svg>`}
const ADD={"4-6":[{fig:{t:R("Who may share with whom","מי מותר עם מי","דריי מענטשן, ד׳ אמות"),svg:overlapSVG}}],
 "4-7":[{fig:{t:R("4,000 amos by way of the tree","ארבעת אלפים אמה דרך האילן","4,000 אמה דורך דעם בוים"),svg:treeSVG}}],
 "4-8":[{fig:{t:R("Round or square","עגולות או מרובעות","דער תחום: רונד אדער פירעקיג"),svg:sqSVG}}]};
(window.PX.eruvin||[]).forEach(x=>{const a=ADD[x.c+"-"+x.m];if(!a)return;["en","he","yi"].forEach(Lg=>{if(x[Lg]&&x[Lg].s&&!x[Lg].s.some(s=>s&&s.fig))x[Lg].s.push(...a);});});
// flows written after masechtos.js ran: put them into the masechta now
try{const MM=window.MAS&&MAS.eruvin;if(MM)(window.PX.eruvin||[]).forEach(e=>{const i=MM.D.findIndex(x=>x.c===e.c&&x.m===e.m);if(i>=0&&MM.D[i]!==e)MM.D[i]=e});}catch(e){}
})();
