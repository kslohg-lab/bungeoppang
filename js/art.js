/* ===== 그림 도구 (가게·챌린지 공용) — 코드로 그려서 외부 그림 파일이 없어요 =====
   ART(cx,{shape:()=>틀모양번호,toast,snd}) 로 만들고, 그리기 전에 A.use(s,run,ui) 로 지금 하루를 알려 줘요 */
window.ART_IMG=window.ART_IMG||{};
/* 🎄 크리스마스 시즌 (12/1~12/31, 한국 시간). ?xmas=1 로 열면 미리 보기(이 탭에서만) */
window.XMAS=(()=>{try{if(/[?&]xmas=1/.test(location.search))sessionStorage.setItem('bpXmas','1')}catch(e){}let f=false;try{f=sessionStorage.getItem('bpXmas')==='1'}catch(e){}
 return()=>{if(f)return true;const d=new Date(Date.now()+9*3600e3);return d.getUTCMonth()===11}})();
/* 🎆 새해 (2026-12-31 18시 ~ 2027-01-03 밤, 한국 시간): 밤하늘 불꽃놀이 · 손님 새해 인사. ?ny=1 로 열면 미리 보기 */
window.NY=(()=>{let f=false;try{f=/[?&]ny=1/.test(location.search)}catch(e){}const Z=Date.UTC(2026,11,31,15),fn=()=>{const n=Date.now();return f||n>=Z-6*36e5&&n<Z+72*36e5};fn.Z=Z;/* 떡국 상 선물은 1/1 0시 ~ 1/10 */fn.gift=()=>{const n=Date.now();return n>=Z&&n<Z+240*36e5};fn.msg=()=>f||Date.now()>=Z?'새해 복 많이 받으세요!':'올 한 해 고마웠어요!';fn.big=()=>{const d=Date.now()-Z;return d>=0&&d<6e5};return fn})();
/* 불꽃: y0~y1 사이에서 번갈아 터져요. 시간 하나로만 계산해서 가볍고, 기억하는 것이 없어요 */
window.FIREWORK=(cx,t,y0,y1,low)=>{const C=[[255,120,140],[255,214,90],[130,220,255],[170,255,150],[220,160,255],[255,170,90]],n=(NY.big()?8:5)-(low?2:0),h=a=>{const v=Math.sin(a*127.1)*43758.5453;return v-Math.floor(v)};cx.save();cx.globalCompositeOperation='lighter';cx.lineCap='round';
 for(let b=0;b<n;b++){const P=2.2+b*.31,q=t/P+b*.31,k=Math.floor(q),u=q-k,s=k*7+b*31,x=40+h(s)*370,y=y0+h(s+1)*(y1-y0),c=C[Math.floor(h(s+2)*6)],rg='rgba('+c+',';
  if(u<.25){const v=u/.25,yy=y+(1-v)*(1-v)*190;cx.strokeStyle=rg+(.75*v)+')';cx.lineWidth=2;cx.beginPath();cx.moveTo(x,yy+16*(1-v)+3);cx.lineTo(x,yy);cx.stroke();continue}
  const v=(u-.25)/.75,R=(44+h(s+3)*40)*(1-Math.pow(1-v,3)),al=Math.min(1,1.5*Math.pow(1-v,1.1)),m=low?14:24,g=v*v*24;if(v<.12){const r=26*(1-v/.12)+4,gr=cx.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,240,.9)');gr.addColorStop(1,rg+'0)');cx.fillStyle=gr;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
  for(let j=0;j<2;j++){const rr=R*(j?.55:1),mm=j?Math.round(m*.6):m;cx.strokeStyle=j?'rgba(255,250,220,'+al*.8+')':rg+al+')';cx.lineWidth=j?2.4:3.4;cx.beginPath();for(let i=0;i<mm;i++){const a=i/mm*Math.PI*2+h(s+4)*3,ca=Math.cos(a),sa=Math.sin(a),r0=rr*(.5+.38*v);cx.moveTo(x+ca*r0,y+sa*r0+g*.85);cx.lineTo(x+ca*rr,y+sa*rr+g)}cx.stroke()}}
 cx.restore()};
/* ❄️ 눈 내리기 (화면 전체, 위쪽 y0~아래 y1) */
window.SNOW=(cx,t,y0,y1,n)=>{cx.save();cx.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<(n||46);i++){const sp=18+(i*37)%23,x=((i*97.3+Math.sin(t*.8+i)*14+t*6)%470+470)%470-10,y=y0+(((t*sp+i*53.7)%(y1-y0))+(y1-y0))%(y1-y0),r=1.2+(i%4)*.55;cx.globalAlpha=.55+.4*((i*13)%7)/7;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}cx.restore()};
const ART_LOAD=(map)=>{for(const k in map){const im=new Image();im.decoding='async';im.src=map[k];window.ART_IMG[k]=im}};
const ART=(cx,OPT)=>{
if(typeof CanvasRenderingContext2D!=='undefined'&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(r||0,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
OPT=Object.assign({shape:()=>0,toast:()=>{},snd:()=>{}},OPT||{});
let s=null,run=null,ui=null;const use=(S,RUN,UI)=>{s=S;run=RUN;ui=UI};
const E='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
/* 🎨 12/3 사용자 '이모지 떡칠 → 퀄리티': 그림이 있는 이모지는 그림으로 (붕어빵 맛 6가지부터, img/fl/) · 그림을 아직 못 받았으면 이모지 */
/* 그림 목록은 js/icons.js(ICON) 한 곳에 — 붕어빵 맛·레시피 재료·화면 아이콘 */
const EMI={img:e=>window.ICON?ICON.img(e):null};
const EC={};function spr(e,z){const k=e+z;let c=EC[k];if(!c){const im=EMI.img(e),ok=im&&im.complete&&im.naturalWidth;c=document.createElement('canvas');c.width=c.height=Math.ceil(z*1.4)*2;c.S=c.width/2;const x=c.getContext('2d');x.scale(2,2);
 if(ok){const S=z*1.25,r=im.naturalWidth/im.naturalHeight,w=r>=1?S:S*r,h=r>=1?S/r:S;x.imageSmoothingQuality='high';x.drawImage(im,(c.S-w)/2,(c.S-h)/2,w,h)}
 else{x.font=z+'px '+E;x.textAlign='center';x.textBaseline='middle';x.fillText(e,c.S/2,c.S/2)}
 if(!im||ok)EC[k]=c}return c}
function em(e,x,y,z,a=1){z=Math.round(z);const c=spr(e,z);cx.globalAlpha=a;cx.drawImage(c,x-c.S/2,y-c.S/2,c.S,c.S);cx.globalAlpha=1}
function tx(t,x,y,z,c='#fff',al='center',o='#7a4a22'){cx.font='bold '+z+'px "Jua","Noto Sans KR","Malgun Gothic",sans-serif';cx.textBaseline='middle';cx.lineWidth=z/5;cx.strokeStyle=o;cx.lineJoin='round';
 /* 글 속 이모지 중 그림이 있는 건 그림으로 (icons.js) */
 const P=window.ICON&&ICON.split(t);
 if(P){const S=z*1.25,W=P.map(p=>p.t!=null?cx.measureText(p.t).width:S*(p.i.naturalWidth/p.i.naturalHeight)),T=W.reduce((a,b)=>a+b,0);let px=al==='center'?x-T/2:al==='right'?x-T:x;cx.textAlign='left';
  P.forEach((p,i)=>{if(p.t!=null){cx.strokeText(p.t,px,y);cx.fillStyle=c;cx.fillText(p.t,px,y)}else{const h=S,w=W[i];cx.drawImage(p.i,px,y-h/2,w,h)}px+=W[i]});return}
 cx.textAlign=al;cx.strokeText(t,x,y);cx.fillStyle=c;cx.fillText(t,x,y)}
function rr(x,y,w,h,r,f){cx.beginPath();cx.roundRect(x,y,Math.max(0,w),h,r);cx.fillStyle=f;cx.fill()}
const m2=(a,n)=>((a%n)+n)%n;
function fish(x,y,z,col,rim='#7a4a22'){cx.save();cx.translate(x,y);cx.scale(z,z);cx.lineWidth=3;cx.strokeStyle=rim;cx.fillStyle=col;
 cx.beginPath();cx.moveTo(34,0);cx.lineTo(56,-17);cx.lineTo(56,17);cx.closePath();cx.fill();cx.stroke();
 cx.beginPath();cx.ellipse(0,0,40,21,0,0,7);cx.fill();cx.stroke();
 cx.lineWidth=1.6;cx.strokeStyle='rgba(0,0,0,.22)';cx.beginPath();for(let i=0;i<3;i++){cx.moveTo(2+i*11+5,-8);cx.arc(2+i*11,0,8,-1.1,1.1)}cx.stroke();
 cx.fillStyle='#3a2a1a';cx.beginPath();cx.arc(-24,-6,3.4,0,7);cx.fill();cx.restore()}
/* ---------- 그림 도구 모음 (캐릭터·붕어빵·계절) — 코드로 그려서 외부 그림 파일이 없어요 ---------- */
function rgbOf(c){if(c[0]==='#'){const h=c.length===4?c.replace(/#(.)(.)(.)/,'#$1$1$2$2$3$3'):c;return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}const m=c.match(/\d+/g);return m?[+m[0],+m[1],+m[2]]:[200,200,200]}
function mix(c,t,k){const a=rgbOf(c),b=rgbOf(t);return'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join(',')+')'}
const lite=(c,k=.35)=>mix(c,'#ffffff',k),dark=(c,k=.3)=>mix(c,'#000000',k);
/* 동물 모양표: c=몸색, ear=귀 종류, mz=주둥이색, nose=코색 */
const SP={
 '🐶':{c:'#e2aa6a',ear:'drop',ec:'#a8703a',mz:'#f7e4c8',nose:'#3a2a1a',patch:1},
 '🐱':{c:'#f2bb7c',ear:'tri',ec:'#f2bb7c',ei:'#ffb6c0',mz:'#fff1dc',nose:'#e8808a',stripe:1,wh:1},
 '🐰':{c:'#f6f2f0',ear:'long',ec:'#f6f2f0',ei:'#ffb6c8',mz:'#fff',nose:'#f08a9a',wh:1},
 '🐻':{c:'#a8754a',ear:'round',ec:'#a8754a',ei:'#d6a878',mz:'#e8c8a0',nose:'#2a1a12'},
 '🐼':{c:'#fbfbf8',ear:'round',ec:'#2a2a2a',mz:'#fff',nose:'#2a2a2a',panda:1},
 '🦊':{c:'#f08a3a',ear:'tri',ec:'#f08a3a',ei:'#3a2a20',mz:'#fff4e6',nose:'#2a1a12',fox:1},
 '🐯':{c:'#f4ab3c',ear:'round',ec:'#f4ab3c',ei:'#fff1d8',mz:'#fff1d8',nose:'#e8808a',stripe:1},
 '🐸':{c:'#6cc86a',ear:'none',mz:null,nose:null,frog:1},
 '🐵':{c:'#a8754a',ear:'bigRound',ec:'#a8754a',ei:'#f0cfa0',mz:'#f0cfa0',nose:'#3a2a1a',monkey:1},
 '🐧':{c:'#2a3a5a',ear:'none',mz:null,nose:null,peng:1},
 '🐹':{c:'#f2c892',ear:'round',ec:'#f2c892',ei:'#ffd0c0',mz:'#fff2e0',nose:'#e8808a',patch:0},
 '🦁':{c:'#e8b458',ear:'round',ec:'#e8b458',ei:'#c88a38',mz:'#fff0cc',nose:'#3a2a1a',mane:'#a65a20'},
 '🐉':{c:'#62d17a',ear:'horn',ec:'#ffe066',mz:'#c8f5c0',nose:'#2a6a3a',wing:1},
 '🦄':{c:'#fff',ear:'uni',ec:'#ffd23a',mz:'#ffe8f4',nose:'#f08ac0',unic:1},
 '🧐':{c:'#ffd9b0',ear:'none',mz:null,nose:null,critic:1},
 'cook':{c:'#ffd9b0',ear:'none',mz:null,nose:null,cook:1}};
function eyes(r,mood,blink,sp){const ex=r*.36,ey=-r*.05;
 for(const sx of[-1,1]){cx.save();cx.translate(sx*ex,ey);
  if(mood==='h'||blink){cx.strokeStyle='#2a1a12';cx.lineWidth=r*.07;cx.lineCap='round';cx.beginPath();if(mood==='h')cx.arc(0,r*.04,r*.1,Math.PI*1.1,Math.PI*1.9);else{cx.moveTo(-r*.1,0);cx.lineTo(r*.1,0)}cx.stroke()}
  else{cx.fillStyle='#2a1a12';cx.beginPath();cx.ellipse(0,0,r*.09,mood==='a'?r*.09:r*.12,0,0,7);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(-r*.03,-r*.04,r*.035,0,7);cx.fill()}
  cx.restore()}
 if(mood==='a'){cx.strokeStyle='#4a2a14';cx.lineWidth=r*.07;cx.lineCap='round';cx.beginPath();cx.moveTo(-ex-r*.16,ey-r*.22);cx.lineTo(-ex+r*.14,ey-r*.1);cx.moveTo(ex+r*.16,ey-r*.22);cx.lineTo(ex-r*.14,ey-r*.1);cx.stroke()}
 else if(mood==='w'){cx.strokeStyle='#4a2a14';cx.lineWidth=r*.06;cx.lineCap='round';cx.beginPath();cx.moveTo(-ex-r*.14,ey-r*.1);cx.lineTo(-ex+r*.14,ey-r*.2);cx.moveTo(ex+r*.14,ey-r*.1);cx.lineTo(ex-r*.14,ey-r*.2);cx.stroke()}}
function mouth(r,mood,y){cx.strokeStyle='#4a2a14';cx.lineWidth=r*.06;cx.lineCap='round';cx.lineJoin='round';
 if(mood==='h'){cx.fillStyle='#c0405a';cx.beginPath();cx.moveTo(-r*.2,y);cx.quadraticCurveTo(0,y+r*.38,r*.2,y);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#ff8a9a';cx.beginPath();cx.ellipse(0,y+r*.17,r*.09,r*.06,0,0,7);cx.fill()}
 else if(mood==='a'){cx.beginPath();cx.moveTo(-r*.14,y+r*.1);cx.quadraticCurveTo(0,y-r*.06,r*.14,y+r*.1);cx.stroke()}
 else if(mood==='w'){cx.beginPath();cx.moveTo(-r*.14,y+r*.05);cx.quadraticCurveTo(-r*.07,y-r*.03,0,y+r*.05);cx.quadraticCurveTo(r*.07,y+r*.13,r*.14,y+r*.05);cx.stroke()}
 else{cx.beginPath();cx.moveTo(-r*.14,y);cx.quadraticCurveTo(-r*.07,y+r*.1,0,y);cx.quadraticCurveTo(r*.07,y+r*.1,r*.14,y);cx.stroke()}}
/* 동물/사람 반신 그리기: kind(이모지 키), 중심(x,y)=얼굴 중심, 얼굴 지름 s */
/* 그림 파일이 있으면 코드 그림 대신 사용 (ART_IMG[kind]=Image) */
let WALK_OFF=false;try{WALK_OFF=localStorage.getItem('bpWalkOld')==='1'}catch(e){}
function animal(kind,x,y,s,o={}){const im=window.ART_IMG&&window.ART_IMG[kind];if(im&&im.complete&&im.naturalWidth){const h=s*1.62,w=h*im.naturalWidth/im.naturalHeight,bob=Math.sin((o.t||0)*2.2+(o.ph||0))*s*.03;
  cx.save();cx.translate(x,y+s*.9+bob);if(o.tilt)cx.rotate(o.tilt);
  /* 🚶 11/13 걷기: 빙으로 그린 걷는 그림 4장을 차례로 보여줘요 (그림이 아직 없으면 예전 뒤뚱 걸음) */
  let ws=null;if(o.walk!=null&&!WALK_OFF&&!o.oldWalk&&WSRC[kind]){ws=window.ART_IMG['W'+kind];if(!ws){ws=new Image();ws.decoding='async';ws.src=WSRC[kind];window.ART_IMG['W'+kind]=ws}}
  if(ws&&ws.complete&&ws.naturalWidth){const fw=ws.naturalWidth/4,k=Math.floor((((o.walk/6.2832)%1)+1)%1*4)%4,up=(k%2===0?h*.012:0);
   if(o.mood==='a'){cx.filter='saturate(1.3) hue-rotate(-12deg)'}
   cx.drawImage(ws,k*fw,0,fw,ws.naturalHeight,-w/2,-h-up,w,h);
   if(o.hat!==false&&window.XMAS()&&String(kind).length<=3&&(Math.floor(Math.abs(o.ph||0)*13)+kind.codePointAt(0))%3)santaHat(w*.06,-h*.9-up,s*.36);cx.restore();return}
  if(o.walk!=null){cx.rotate(Math.sin(o.walk)*.13);const k=1-.06*Math.abs(Math.cos(o.walk));cx.scale(1+(1-k)*.6,k)}if(o.mood==='a'){cx.filter='saturate(1.3) hue-rotate(-12deg)'}const sq=o.mood==='h'?1+.03*Math.sin((o.t||0)*9):1;cx.scale(1/sq,sq);cx.drawImage(im,-w/2,-h,w,h);if(o.hat!==false&&window.XMAS()&&String(kind).length<=3&&(Math.floor(Math.abs(o.ph||0)*13)+kind.codePointAt(0))%3)santaHat(w*.06,-h*.9,s*.36);cx.restore();return}
 return animalCode(kind,x,y,s,o)}
/* 🎅 산타 모자 (머리 위, 살짝 기울게) */
function santaHat(x,y,z){cx.save();cx.translate(x,y);cx.rotate(.22);cx.fillStyle='#e0302e';cx.strokeStyle='#7a1a18';cx.lineWidth=Math.max(1,z*.05);cx.beginPath();cx.moveTo(-z*.55,z*.12);cx.quadraticCurveTo(-z*.1,-z*.9,z*.55,-z*.55);cx.lineTo(z*.5,z*.12);cx.closePath();cx.fill();cx.stroke();
 rr(-z*.62,z*.02,z*1.2,z*.26,z*.13,'#fff');cx.fillStyle='#fff';cx.beginPath();cx.arc(z*.58,-z*.55,z*.15,0,7);cx.fill();cx.restore()}
function animalCode(kind,x,y,s,o={}){const sp=SP[kind]||SP['🐶'],r=s/2,t=o.t||0,ph=o.ph||0,mood=o.mood||'n',bob=Math.sin(t*2.2+ph)*r*.04,blink=((t*1.0+ph)%3.7)<.12;
 cx.save();cx.translate(x,y+bob);if(o.tilt)cx.rotate(o.tilt);
 if(sp.wing){cx.fillStyle='#46b062';for(const sx of[-1,1]){cx.beginPath();cx.moveTo(sx*r*.7,r*.4);cx.quadraticCurveTo(sx*r*1.5,-r*.2+Math.sin(t*4)*r*.1,sx*r*1.2,r*.9);cx.quadraticCurveTo(sx*r*1.0,r*.7,sx*r*.7,r*.8);cx.fill()}}
 if(o.shirt!==null&&!o.bust){const sc=o.shirt||'#7ec8ff';const g=cx.createLinearGradient(0,r*.7,0,r*1.7);g.addColorStop(0,lite(sc,.2));g.addColorStop(1,sc);cx.fillStyle=g;cx.beginPath();cx.roundRect(-r*.86,r*.66,r*1.72,r*1.1,r*.5);cx.fill();cx.strokeStyle=dark(sc,.35);cx.lineWidth=r*.05;cx.stroke();
  if(sp.peng){cx.fillStyle='#fff'}
  cx.fillStyle=dark(sc,.18);cx.beginPath();cx.moveTo(-r*.2,r*.66);cx.lineTo(0,r*.92);cx.lineTo(r*.2,r*.66);cx.closePath();cx.fill()}
 if(sp.mane){const g=cx.createRadialGradient(0,0,r*.5,0,0,r*1.35);g.addColorStop(0,sp.mane);g.addColorStop(1,dark(sp.mane,.25));cx.fillStyle=g;cx.beginPath();for(let i=0;i<14;i++){const a=i/14*Math.PI*2;cx.lineTo(Math.cos(a)*r*1.3,Math.sin(a)*r*1.3);const b=a+Math.PI/14;cx.lineTo(Math.cos(b)*r*1.12,Math.sin(b)*r*1.12)}cx.closePath();cx.fill()}
 if(sp.unic){const cl=['#ff7a9a','#ffb04a','#ffe066','#7ed88a','#7ec8ff','#a88aff'];cl.forEach((c,i)=>{cx.fillStyle=c;cx.beginPath();cx.ellipse(-r*.92+i*.02*r,-r*.1+i*r*.2,r*.28,r*.2,0.5,0,7);cx.fill()})}
 /* 귀 */
 const ec=sp.ec||sp.c,ei=sp.ei;
 const ear=(sx)=>{cx.save();cx.scale(sx,1);
  if(sp.ear==='drop'){cx.fillStyle=ec;cx.beginPath();cx.ellipse(r*.86,-r*.1,r*.3,r*.55,.35,0,7);cx.fill();cx.strokeStyle=dark(ec,.3);cx.lineWidth=r*.04;cx.stroke()}
  else if(sp.ear==='tri'){cx.fillStyle=ec;cx.beginPath();cx.moveTo(r*.28,-r*.8);cx.lineTo(r*.62,-r*1.28);cx.lineTo(r*.95,-r*.4);cx.closePath();cx.fill();cx.strokeStyle=dark(ec,.3);cx.lineWidth=r*.05;cx.lineJoin='round';cx.stroke();cx.fillStyle=ei||ec;cx.beginPath();cx.moveTo(r*.42,-r*.78);cx.lineTo(r*.62,-r*1.06);cx.lineTo(r*.8,-r*.52);cx.closePath();cx.fill()}
  else if(sp.ear==='round'||sp.ear==='bigRound'){const rr_=sp.ear==='bigRound'?r*.34:r*.28,px=sp.ear==='bigRound'?r*.95:r*.7,py=sp.ear==='bigRound'?-r*.1:-r*.78;cx.fillStyle=ec;cx.beginPath();cx.arc(px,py,rr_,0,7);cx.fill();cx.strokeStyle=dark(ec,.3);cx.lineWidth=r*.04;cx.stroke();if(ei&&!sp.panda){cx.fillStyle=ei;cx.beginPath();cx.arc(px,py,rr_*.55,0,7);cx.fill()}}
  else if(sp.ear==='long'){cx.save();cx.translate(r*.4,-r*.9);cx.rotate(.18+Math.sin(t*2+ph)*.04);cx.fillStyle=ec;cx.beginPath();cx.ellipse(0,-r*.5,r*.2,r*.62,0,0,7);cx.fill();cx.strokeStyle=dark(ec,.25);cx.lineWidth=r*.04;cx.stroke();cx.fillStyle=ei;cx.beginPath();cx.ellipse(0,-r*.48,r*.1,r*.46,0,0,7);cx.fill();cx.restore()}
  else if(sp.ear==='horn'){cx.fillStyle=ec;cx.beginPath();cx.moveTo(r*.3,-r*.85);cx.lineTo(r*.5,-r*1.4);cx.lineTo(r*.7,-r*.7);cx.closePath();cx.fill()}
  cx.restore()};
 if(sp.ear!=='none'&&sp.ear!=='uni'){ear(-1);ear(1)}
 if(sp.ear==='uni'){cx.fillStyle='#fff';for(const sx of[-1,1]){cx.beginPath();cx.moveTo(sx*r*.34,-r*.8);cx.lineTo(sx*r*.55,-r*1.2);cx.lineTo(sx*r*.7,-r*.62);cx.closePath();cx.fill();cx.strokeStyle='#d8d0e0';cx.lineWidth=r*.04;cx.stroke()}
  const g=cx.createLinearGradient(0,-r*1.7,0,-r*.8);g.addColorStop(0,'#fff6a0');g.addColorStop(1,'#ffb830');cx.fillStyle=g;cx.beginPath();cx.moveTo(-r*.12,-r*.88);cx.lineTo(0,-r*1.7);cx.lineTo(r*.12,-r*.88);cx.closePath();cx.fill();cx.strokeStyle='#c88010';cx.lineWidth=r*.03;cx.stroke()}
 /* 얼굴 바탕 */
 const hg=cx.createRadialGradient(-r*.3,-r*.4,r*.1,0,0,r*1.1);hg.addColorStop(0,lite(sp.c,.3));hg.addColorStop(1,sp.c);
 cx.fillStyle=hg;cx.strokeStyle=dark(sp.c,.38);cx.lineWidth=r*.06;cx.beginPath();cx.ellipse(0,0,r,r*.94,0,0,7);cx.fill();cx.stroke();
 if(sp.peng){cx.fillStyle='#fff';cx.beginPath();cx.ellipse(0,r*.16,r*.74,r*.66,0,0,7);cx.fill()}
 if(sp.panda){cx.fillStyle='#2a2a2a';for(const sx of[-1,1]){cx.save();cx.translate(sx*r*.36,-r*.04);cx.rotate(sx*.45);cx.beginPath();cx.ellipse(0,0,r*.22,r*.3,0,0,7);cx.fill();cx.restore()}}
 if(sp.fox){cx.fillStyle='#fff4e6';cx.beginPath();cx.moveTo(-r*.95,r*.1);cx.quadraticCurveTo(-r*.5,r*.3,0,r*.95);cx.quadraticCurveTo(r*.5,r*.3,r*.95,r*.1);cx.quadraticCurveTo(r*.5,r*.62,0,r*.86);cx.quadraticCurveTo(-r*.5,r*.62,-r*.95,r*.1);cx.fill()}
 if(sp.monkey){cx.fillStyle='#f0cfa0';cx.beginPath();cx.ellipse(-r*.3,r*.0,r*.42,r*.42,0,0,7);cx.ellipse(r*.3,r*.0,r*.42,r*.42,0,0,7);cx.ellipse(0,r*.36,r*.52,r*.46,0,0,7);cx.fill()}
 if(sp.stripe){cx.strokeStyle=dark(sp.c,.5);cx.lineWidth=r*.07;cx.lineCap='round';for(const sx of[-1,1]){for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(sx*(r*.12+i*r*.14),-r*.92+i*r*.04);cx.lineTo(sx*(r*.14+i*r*.14),-r*.62+i*r*.04);cx.stroke()}}}
 if(sp.patch===1){cx.fillStyle=dark(sp.c,.28);cx.beginPath();cx.ellipse(r*.4,-r*.15,r*.26,r*.3,.2,0,7);cx.fill()}
 if(sp.critic){cx.fillStyle='#f4c8a0';cx.beginPath();cx.ellipse(0,r*.12,r*.86,r*.72,0,0,7);cx.fill()}
 if(sp.cook){cx.fillStyle='#ffc8a0';cx.beginPath();cx.ellipse(0,r*.12,r*.9,r*.76,0,0,7);cx.fill()}
 /* 이목구비 */
 if(sp.frog){for(const sx of[-1,1]){cx.fillStyle='#6cc86a';cx.strokeStyle=dark('#6cc86a',.35);cx.lineWidth=r*.05;cx.beginPath();cx.arc(sx*r*.42,-r*.7,r*.3,0,7);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.arc(sx*r*.42,-r*.7,r*.2,0,7);cx.fill();cx.fillStyle='#2a1a12';cx.beginPath();cx.arc(sx*r*.42,-r*.68,mood==='h'||blink?r*.04:r*.1,0,7);cx.fill()}
  cx.strokeStyle='#2a6a2a';cx.lineWidth=r*.07;cx.lineCap='round';cx.beginPath();if(mood==='a'){cx.moveTo(-r*.5,r*.42);cx.quadraticCurveTo(0,r*.28,r*.5,r*.42)}else{cx.moveTo(-r*.55,r*.3);cx.quadraticCurveTo(0,r*(mood==='h'?.85:.62),r*.55,r*.3)}cx.stroke();
  cx.fillStyle='rgba(255,130,130,.45)';for(const sx of[-1,1]){cx.beginPath();cx.ellipse(sx*r*.62,r*.22,r*.16,r*.1,0,0,7);cx.fill()}}
 else{
  if(sp.mz){cx.fillStyle=sp.mz;cx.beginPath();cx.ellipse(0,r*.3,r*.42,r*.3,0,0,7);cx.fill()}
  eyes(r,mood,blink,sp);
  if(sp.peng){cx.fillStyle='#ffb83a';cx.beginPath();cx.moveTo(-r*.14,r*.12);cx.lineTo(r*.14,r*.12);cx.lineTo(0,r*.3);cx.closePath();cx.fill();cx.strokeStyle='#b87010';cx.lineWidth=r*.03;cx.stroke();if(mood==='h'){cx.fillStyle='#c0405a';cx.beginPath();cx.moveTo(-r*.1,r*.3);cx.lineTo(r*.1,r*.3);cx.lineTo(0,r*.4);cx.fill()}}
  else if(sp.critic||sp.cook){cx.fillStyle='#3a2a20';if(sp.critic){cx.beginPath();cx.moveTo(-r*.34,r*.28);cx.quadraticCurveTo(-r*.18,r*.18,0,r*.28);cx.quadraticCurveTo(r*.18,r*.18,r*.34,r*.28);cx.quadraticCurveTo(r*.18,r*.4,0,r*.34);cx.quadraticCurveTo(-r*.18,r*.4,-r*.34,r*.28);cx.fill()}
   mouth(r,mood,r*.5)}
  else{if(sp.nose){cx.fillStyle=sp.nose;cx.beginPath();cx.ellipse(0,r*.2,r*.1,r*.07,0,0,7);cx.fill()}mouth(r,mood,r*.36)}
  if(sp.wh){cx.strokeStyle='rgba(60,40,30,.55)';cx.lineWidth=r*.025;cx.lineCap='round';for(const sx of[-1,1])for(let i=0;i<2;i++){cx.beginPath();cx.moveTo(sx*r*.3,r*.3+i*r*.07);cx.lineTo(sx*r*.8,r*.22+i*r*.16);cx.stroke()}}
  cx.fillStyle='rgba(255,120,130,'+(mood==='h'?.5:.28)+')';for(const sx of[-1,1]){cx.beginPath();cx.ellipse(sx*r*.62,r*.2,r*.15,r*.09,0,0,7);cx.fill()}}
 if(sp.critic){cx.strokeStyle='#c89a30';cx.lineWidth=r*.06;cx.beginPath();cx.arc(r*.36,-r*.05,r*.2,0,7);cx.stroke();cx.beginPath();cx.moveTo(r*.5,r*.1);cx.quadraticCurveTo(r*.7,r*.5,r*.6,r*.9);cx.stroke();
  cx.fillStyle='#2a2a2a';cx.fillRect(-r*.7,-r*.95,r*1.4,r*.14);cx.beginPath();cx.roundRect(-r*.46,-r*1.55,r*.92,r*.66,r*.1);cx.fill();cx.fillStyle='#c0394a';cx.fillRect(-r*.46,-r*1.0,r*.92,r*.1)}
 if(sp.cook){cx.fillStyle='#fff';cx.strokeStyle='#d8d0c8';cx.lineWidth=r*.04;cx.beginPath();cx.roundRect(-r*.62,-r*1.0,r*1.24,r*.3,r*.1);cx.fill();cx.stroke();cx.beginPath();cx.arc(-r*.36,-r*1.22,r*.34,0,7);cx.arc(0,-r*1.42,r*.4,0,7);cx.arc(r*.36,-r*1.22,r*.34,0,7);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.roundRect(-r*.62,-r*1.0,r*1.24,r*.3,r*.1);cx.fill()}
 cx.restore()}
/* ---------- 붕어빵 ---------- */
function fish2(x,y,z,col,o={}){cx.save();cx.translate(x,y+(o.dy||0));cx.scale(z*(o.sx||1),z*(o.sy===undefined?1:o.sy));if(o.rot)cx.rotate(o.rot);
 const rim=o.rim||dark(col,.5);
 if(o.glow){cx.shadowColor=o.glow;cx.shadowBlur=16}
 const body=()=>{cx.beginPath();cx.moveTo(34,0);cx.lineTo(58,-18);cx.quadraticCurveTo(54,0,58,18);cx.closePath();cx.moveTo(40,0);cx.ellipse(0,0,40,21,0,0,7)};
 const g=cx.createLinearGradient(0,-21,0,21);g.addColorStop(0,lite(col,.32));g.addColorStop(.5,col);g.addColorStop(1,dark(col,.18));
 cx.fillStyle=g;cx.strokeStyle=rim;cx.lineWidth=3;cx.lineJoin='round';
 cx.beginPath();cx.moveTo(34,0);cx.lineTo(58,-18);cx.quadraticCurveTo(54,0,58,18);cx.closePath();cx.fill();cx.stroke();cx.shadowBlur=0;
 cx.beginPath();cx.ellipse(0,0,40,21,0,0,7);cx.fill();cx.stroke();
 if(!o.plain){cx.strokeStyle='rgba(0,0,0,.2)';cx.lineWidth=1.6;cx.beginPath();for(let i=0;i<3;i++){for(let j=-1;j<=1;j++){cx.moveTo(-4+i*13,j*10-7);cx.arc(-8+i*13,j*10,8,-1.1,1.1)}}cx.stroke();
  cx.beginPath();cx.moveTo(44,-6);cx.lineTo(54,-12);cx.moveTo(45,0);cx.lineTo(56,0);cx.moveTo(44,6);cx.lineTo(54,12);cx.stroke();
  cx.strokeStyle='rgba(0,0,0,.28)';cx.lineWidth=2;cx.beginPath();cx.arc(-12,0,18,-1.2,1.2);cx.stroke();
  cx.fillStyle='rgba(255,255,255,.3)';cx.beginPath();cx.ellipse(-4,-12,22,5,-.05,0,7);cx.fill()}
 cx.fillStyle='#fff';cx.beginPath();cx.arc(-24,-6,5.2,0,7);cx.fill();cx.fillStyle='#2a1a12';cx.beginPath();cx.arc(-23.4,-5.6,3.2,0,7);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(-24.4,-6.8,1.1,0,7);cx.fill();
 cx.restore()}
/* 붕어빵 틀 모양 (꾸미기 '틀 모양'): 0은 원래 붕어, 나머지는 같은 크기로 그려요 */
function shapePath(k){cx.beginPath();
 if(k===1)cx.ellipse(0,0,31,26,0,0,7);
 else if(k===2)cx.roundRect(-30,-24,60,48,10);
 else if(k===3){cx.moveTo(0,-29);cx.lineTo(34,25);cx.lineTo(-34,25);cx.closePath()}
 else if(k===4){cx.moveTo(0,26);cx.bezierCurveTo(-46,-2,-28,-38,0,-16);cx.bezierCurveTo(28,-38,46,-2,0,26);cx.closePath()}
 else if(k===5){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?14:32;i?cx.lineTo(Math.cos(a)*r,Math.sin(a)*r+3):cx.moveTo(Math.cos(a)*r,Math.sin(a)*r+3)}cx.closePath()}
 else if(k===6){cx.arc(-19,-17,10,0,7);cx.moveTo(29,-17);cx.arc(19,-17,10,0,7);cx.moveTo(26,2);cx.arc(0,2,26,0,7)}
 else if(k===7){cx.moveTo(-20,10);cx.arc(-18,2,15,0,7);cx.moveTo(22,-6);cx.arc(0,-6,21,0,7);cx.moveTo(35,4);cx.arc(19,4,16,0,7);cx.moveTo(-34,8);cx.roundRect(-34,4,68,18,9)}
 else{cx.moveTo(-32,22);cx.lineTo(-32,-12);cx.lineTo(-16,4);cx.lineTo(0,-26);cx.lineTo(16,4);cx.lineTo(32,-12);cx.lineTo(32,22);cx.closePath()}}
function bread(x,y,z,col,o={}){const k=o.shp!==undefined?o.shp:OPT.shape();if(!k||k>8)return fish2(x,y,z,col,o);
 cx.save();cx.translate(x,y+(o.dy||0));cx.scale(z*(o.sx||1),z*(o.sy===undefined?1:o.sy));if(o.rot)cx.rotate(o.rot);
 const rim=o.rim||dark(col,.5);if(o.glow){cx.shadowColor=o.glow;cx.shadowBlur=16}
 const g=cx.createLinearGradient(0,-26,0,26);g.addColorStop(0,lite(col,.32));g.addColorStop(.5,col);g.addColorStop(1,dark(col,.18));
 cx.fillStyle=g;cx.strokeStyle=rim;cx.lineWidth=3;cx.lineJoin='round';shapePath(k);cx.fill();cx.shadowBlur=0;cx.stroke();
 if(!o.plain){cx.fillStyle='rgba(255,255,255,.3)';cx.beginPath();cx.ellipse(-6,-10,14,4,-.1,0,7);cx.fill();
  cx.strokeStyle='rgba(0,0,0,.18)';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(-12,8);cx.lineTo(-4,8);cx.moveTo(4,8);cx.lineTo(12,8);cx.stroke()}
 cx.restore()}

/* ---------- 굽는 화면 (가게·챌린지 공용) ---------- */
const BST=[[0,[247,232,196]],[.5,[240,205,130]],[.85,[232,170,70]],[1,[222,140,40]],[1.15,[190,100,30]],[1.3,[130,66,24]],[1.5,[40,26,20]]];
function bakeCol(p){p=Math.max(0,Math.min(1.5,p));for(let i=1;i<BST.length;i++)if(p<=BST[i][0]){const a=BST[i-1],b=BST[i],t=(p-a[0])/(b[0]-a[0]);return'rgb('+a[1].map((v,k)=>Math.round(v+(b[1][k]-v)*t)).join(',')+')'}return'rgb(40,26,20)'}
function steam(x,y,k,p){for(let j=0;j<3;j++){const ph=(s.t*.8+j/3+k*.17)%1;cx.fillStyle='rgba(255,255,255,'+((1-ph)*.42*Math.min(1,p*3))+')';cx.beginPath();cx.ellipse(x-16+j*16+Math.sin(ph*6+j)*4,y-20-ph*26,4+ph*4,3+ph*3,0,0,7);cx.fill()}}
/* 틀 8칸: 2칸씩 4줄 (가로 205, 세로 66) */
const MW=205,MH=66,mpos=i=>({x:15+(i%2)*215,y:400+(i>>1)*72});
const QC={p:'#f0b850',o:'#ecae4a',g:'#e8aa46'};
/* 🎨 12/4 굽기 화면 퀄리티 (사용자 1순위): 빙 그림 무쇠 틀·나무 진열대·접시·카드·평론가 (img/play) — 그림이 없으면 예전 그림 */
const PIM={};const pim=k=>{let i=PIM[k];if(!i){i=new Image();i.decoding='async';i.src='img/play/'+k+'.webp?v=1';PIM[k]=i}return i.complete&&i.naturalWidth?i:null};
const FIM={};const fimg=k=>{let i=FIM[k];if(!i){i=new Image();i.src='img/frame/'+k+'.webp?v=1';FIM[k]=i}return i.complete&&i.naturalWidth?i:null};
const CRIT=new Image();CRIT.src='img/an_critic.webp?v=1';
/* 9조각: 모서리 c(원본 px)는 d(화면 px) 크기로, 가운데는 늘려요 */
function nine(im,x,y,w,h,c,d){const W0=im.naturalWidth,H0=im.naturalHeight,sx=[0,c,W0-c,W0],sy=[0,c,H0-c,H0],dx=[x,x+d,x+w-d,x+w],dy=[y,y+d,y+h-d,y+h];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){const sw=sx[i+1]-sx[i],sh=sy[j+1]-sy[j],dw=dx[i+1]-dx[i],dh=dy[j+1]-dy[j];if(sw>0&&sh>0&&dw>0&&dh>0)cx.drawImage(im,sx[i],sy[j],sw,sh,dx[i],dy[j],dw,dh)}}
function counterBg(){const ct=pim('counter');if(!ct)return false;for(let x=0;x<450;x+=450)for(let y=330;y<800;y+=153)cx.drawImage(ct,0,0,450,153,x,y,450,153);
 const g=cx.createLinearGradient(0,330,0,346);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fillRect(0,330,450,16);
 const pk=pim('plank');if(pk)nine(pk,2,334,446,60,30,14);return true}
function critic(x,y,z){if(CRIT.complete&&CRIT.naturalWidth){const h=z*1.5,w=h*CRIT.naturalWidth/CRIT.naturalHeight;cx.drawImage(CRIT,x-w/2,y-h*.66,w,h)}else em('🧐',x,y,z)}
function hit(x,y){if(y>=64&&y<330)return{k:'c',i:Math.max(0,Math.min(2,Math.floor(x/150)))};
 /* 11/11 줄 사이 빈틈도 가까운 틀로 · 11/12 VOC '딴 틀에 반죽이 올라감' = 맛 버튼(y 700~) 윗부분을 누르면 맨 아래 틀로 잡히던 것 → 틀은 688까지만, 그 아래는 맛 버튼 */
 if(y>=396&&y<688){const rw=Math.max(0,Math.min(3,Math.floor((y-396)/72))),i=rw*2+(x<225?0:1);return{k:'m',i}}
 if(y>=688){const n=run.nf;return{k:'f',i:Math.max(0,Math.min(n-1,Math.floor(x/(450/n))))}}return null}
function at(f){return f.a==='m'?{x:mpos(f.i).x+64,y:mpos(f.i).y+4}:{x:f.i*150+75,y:(STM?286:156)-(f.dy||0)}}
/* 12/4 VOC '틀이 붕어빵보다 너무 커요 · 다른 틀 사도 그대로' → 꾸미기 '틀 모양'마다 빙 무쇠 틀 9종(img/play/ms0~8), 홈 크기를 빵에 맞춰요 */
const MSI=[[1.644,0.789,0.756,0.468,0.498],[1.061,0.639,0.785,0.42,0.498],[1.097,0.687,0.763,0.45,0.498],[1.11,0.666,0.763,0.438,0.498],[1.09,0.696,0.763,0.456,0.498],[1.0,0.72,0.772,0.473,0.498],[1.111,0.758,0.762,0.485,0.498],[1.538,0.683,0.762,0.417,0.498],[1.151,0.738,0.755,0.472,0.5]];/* 그림 [가로/세로, 홈 가로·세로 비율, 홈 가운데 x·y] */
const MBB=[[98,42,9,0],[62,52,0,0],[60,48,0,0],[68,54,0,-2],[66,55,0,-1.5],[61,58,0,0],[58,55,0,.5],[69,49,0,-2.5],[64,48,0,-2]];/* 빵 크기 [가로,세로,가운데 x,y] */
function moldImg(fx,fy,z){let k=OPT.shape();if(!(k>=1&&k<=8))k=0;const im=pim('ms'+k);if(!im)return null;const I=MSI[k],B=MBB[k];
 const h=Math.min(64,.94*Math.max((B[0]*z+4)/(I[0]*I[1]),(B[1]*z+4)/I[2])),w=h*I[0];cx.drawImage(im,fx+B[2]*z-I[3]*w,fy+B[3]*z-I[4]*h,w,h);return im}
function mold(i){const X=mpos(i).x,Y=mpos(i).y;
 const TR=pim('tray');if(i>=BP2.nMold(run)){if(TR){cx.globalAlpha=.45;nine(TR,X,Y,MW,MH,46,16);cx.globalAlpha=1}else rr(X,Y,MW,MH,16,'rgba(60,40,30,.35)');em('🔒',X+MW/2,Y+MH/2,28,.8);return}
 const m=s.mold[i];let A=ui.ma[i];if(!A||A.s!==m.s){A=ui.ma[i]={s:m.s,t0:s.t}}const a=s.t-A.t0,tp=Math.max(0,1-(s.t-(ui.tp[i]===undefined?-9:ui.tp[i]))/.18);
 const ox=m.sh>0?Math.sin(s.t*70)*3:0,fx=X+64+ox,fy=Y+29,z0=.74,sc=z0*(1+.08*tp);
 if(TR)nine(TR,X,Y,MW,MH,46,16);else{rr(X,Y,MW,MH,16,'#5a4638');rr(X+4,Y+4,MW-8,MH-8,13,'#3f3029')}let lab='',lc='#fff';
 const FM=moldImg(fx,fy,z0);
 const cav=()=>FM?0:bread(fx,fy,z0,'#2c211c',{rim:'#6a5547',plain:true});
 if(m.s===0){cx.globalAlpha=.6;cav();cx.globalAlpha=1;lab='';if(s.d<=2)tx('톡!',fx,fy,20)}
 else if(m.s===1){cav();const f=Math.min(1,a/.35);cx.save();cx.beginPath();cx.rect(fx-40,fy+20-f*40,96,f*40+3);cx.clip();bread(fx,fy,sc,'#f6dfa0',{rim:'#b8905a',plain:true});cx.restore();
   if(a<.35){cx.fillStyle='#f6dfa0';cx.fillRect(fx-8,fy-30,5,30*Math.min(1,a/.12)+2)}else{cx.strokeStyle='rgba(255,255,255,.5)';cx.lineWidth=1.5;cx.beginPath();cx.ellipse(fx-3,fy-2,8+Math.sin(a*6)*1,4,0,0,7);cx.stroke()}lab='속 넣기'}
 else if(m.s===2){bread(fx,fy,sc,'#f6dfa0',{rim:'#b8905a',plain:true});const u=Math.min(1,a/.3),bz=1+.25*Math.sin(u*Math.PI);cx.fillStyle=BP2.MN(run,m.f).col;cx.strokeStyle='rgba(0,0,0,.25)';cx.lineWidth=1.5;cx.beginPath();cx.ellipse(fx-5,fy,13*u*bz,7*u*bz,0,0,7);cx.fill();cx.stroke();lab='덮개 톡!'}
 else if(m.s===5){bread(fx,fy,z0,'#2a1a12',{rim:'#000'});for(let j=0;j<3;j++){const ph=(s.t*.7+j/3)%1;cx.fillStyle='rgba(90,90,90,'+(.55*(1-ph))+')';cx.beginPath();cx.arc(fx-10+j*12+Math.sin(ph*5+j)*4,fy-14-ph*26,6+ph*6,0,7);cx.fill()}lab='치우기'}
 else{const M=BP2.MN(run,m.f),rd=m.p>=.85;let col=bakeCol(m.p),sy=1,dy=0;
  if(m.s===4&&a<.4){const ang=a/.4*Math.PI;sy=Math.cos(ang);dy=-Math.sin(ang)*18;if(ang<Math.PI/2)col='#e8aa46'}
  const Mw=BP2.wOf?BP2.wOf(run,m.f):M.w,inP=m.p>=1-Mw&&m.p<=1+Mw,glow=inP&&Math.floor(s.t*6)%2?'rgba(110,240,130,.95)':null;
  bread(fx,fy,sc,col,{sy:sy===0?.02:sy,dy,glow});
  if(!(m.s===4&&a<.4)){cx.fillStyle=M.col;cx.globalAlpha=.9;cx.beginPath();cx.arc(fx-11,fy+2,3,0,7);cx.fill();cx.globalAlpha=1}
  em(M.e,X+18,Y+17,18);lab=BP2.tossable(run,m)?'탔어요! 버리기':m.s===3?(rd?'뒤집어!':'앞면 굽는 중'):(rd?'꺼내!':'뒷면 굽는 중');steam(fx,fy,i,Math.min(1,m.p/.5));
  if(m.s===4&&m.qa==='p')em('✨',X+MW-16,Y+14,14);
  if(inP&&Math.floor(s.t*6)%2)lc='#8dffa0';if(m.p>=M.bad)lc='#ff8a80';
  const gx=X+12,gw=MW-24,gy=Y+MH-14,mx=M.burn,Z=[[0,.85,'#8a7a6a'],[.85,1-Mw,'#ffd23a'],[1-Mw,1+Mw,'#3fd46a'],[1+Mw,M.bad,'#ffd23a'],[M.bad,mx,'#e0503a']];
  for(const z of Z){cx.fillStyle=z[2];cx.fillRect(gx+gw*z[0]/mx,gy,gw*(z[1]-z[0])/mx,8)}rr(gx+gw*Math.min(m.p,mx)/mx-2,gy-3,4,14,2,'#fff')}
 tx(lab,X+146,Y+24,m.s>=3?16:18,lc,'center','#2a1a12');if(m.s===1||m.s===2)em(BP2.MN(run,s.sel).e,X+MW-24,Y+MH-22,20,m.s===1?.6:0)}
/* 손님 말풍선 (리액션) */
const RXP={c:['🥶 식었네요…','😕 좀 차가워요','🥶 미지근해요'],p:['😍 최고예요!','🤩 PERFECT!','😍 이 맛이야!','💗 또 올게요!','🥰 반했어요!','✨ 인생 붕어빵!'],o:['😋 맛있어요!','😊 GREAT!','😋 좋아요!'],g:['🙂 고마워요','🙂 잘 먹을게요','🙂 GOOD']};
const HELLO={n:'안녕하세요!',reg:'또 왔어요 😊',hurry:'빨리 주세요! ⏱️',vip:'특별 주문이에요 👑',group:'단체 주문이요! 🚌',critic:'평가하러 왔소 🎩'};
function bub(x,y,t,bg='#fff',fg='#5a3a22'){cx.font='bold 13px "Jua","Noto Sans KR",sans-serif';const w=cx.measureText(t).width+16;rr(x-w/2,y-12,w,24,12,bg);cx.beginPath();cx.moveTo(x-5,y+11);cx.lineTo(x,y+18);cx.lineTo(x+5,y+11);cx.closePath();cx.fillStyle=bg;cx.fill();tx(t,x,y,13,fg,'center',bg)}
/* 🔥 12/19 무한 굽기 성장: 굽기 레벨로 연 동물만 손님으로 보여요(그림만, 기록 재생 그대로) · 새로 연 동물은 다음 판 첫 손님 · ✨ 반짝 손님(3%) */
function vAn(c){if(c.an==='🧐'||!run||!run.vAn)return c.an;if(c.van)return c.van;const P=run.vAn;let a=c.an;
 if(run.vNew&&!ui.nwG){a=run.vNew;ui.nwG=1}else if(!P.includes(a))a=P[(a.codePointAt(0)*7+(ui.vSeq=(ui.vSeq|0)+1)*3)%P.length];
 c.van=a;c.rare=Math.random()<(run.vRare||0);if(c.rare&&OPT.snd)OPT.snd('pop');return a}
function rareFx(x,y,k){const t=performance.now()/1000;cx.save();const g=cx.createRadialGradient(x,y,4*k,x,y,52*k);g.addColorStop(0,'rgba(255,240,150,.55)');g.addColorStop(1,'rgba(255,220,80,0)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,52*k,0,7);cx.fill();cx.restore();
 for(let j=0;j<4;j++){const a=t*2.2+j*1.57;em('✨',x+Math.cos(a)*40*k,y+Math.sin(a)*22*k-6*k,(13+3*Math.sin(t*6+j))*k)}}
function custDraw(c,i){const x0=i*150;rr(x0+8,76,134,244,18,'rgba(255,255,255,.35)');if(!c)return;
 const lv=c.leave>0?1-c.leave/.8:0,a=Math.min(1,c.in)*(c.leave>0?Math.max(0,1-lv*lv):1);
 let ox=c.sh>0?Math.sin(s.t*70)*3:0,oy=0;const r=c.pat/c.max,ag=c.ag||0;
 if(c.leave>0&&c.angry)ox+=(i===2?1:-1)*lv*70;else if(c.leave>0&&c.happy)oy-=Math.sin(lv*Math.PI)*28+lv*20;
 else if(c.rxT>0){const u=1.4-c.rxT;oy-=Math.abs(Math.sin(u*(c.rxQ==='p'?9:12)))*(c.rxQ==='p'?20:8)*Math.max(0,1-u)}
 else if(r<.3)ox+=Math.sin(s.t*30)*1.6;
 cx.globalAlpha=a;
 const L=[];for(let f=0;f<6;f++)if(c.ord[f]>0)L.push(f);const hb=14+24*L.length;
 if(c.leave<=0){rr(x0+14,82,122,hb,14,'#fff');cx.beginPath();cx.moveTo(x0+62,82+hb);cx.lineTo(x0+75,82+hb+12);cx.lineTo(x0+88,82+hb);cx.closePath();cx.fillStyle='#fff';cx.fill();
  if(c.ty==='critic')tx('✨만!',x0+112,82+hb-9,13,'#c0392b','center','#fff');
  L.slice(0,6).forEach((f,k)=>{const rm=c.ord[f]-c.got[f],y=82+19+k*24;if(rm>0){em(BP2.MN(run,f).e,x0+44,y,22);tx('×'+rm,x0+90,y,22,'#6a3a1a','center','#fff')}else{em('✅',x0+44,y,20,.7)}})}
 const ay=262,ez=1-Math.pow(1-Math.min(1,c.in),3),mood=c.angry?'a':c.happy||c.rxT>0?'h':r<.3?'w':'n',X=x0+75+ox,Y=ay-22+(1-ez)*30+oy;
 if(c.an==='🧐')critic(X,Y+12,64);else
 animal(vAn(c),X,Y,62,{t:s.t,ph:i*1.9+(c.an.codePointAt(0)%7),mood,shirt:{vip:'#b48aff',reg:'#7ed88a',hurry:'#ff9a6a',group:'#ffd23a',critic:'#3a3a4a'}[c.ty]||['#7ec8ff','#ff9ab0','#9ad870'][i%3],tilt:mood==='w'?Math.sin(s.t*9)*.04:c.rxT>0?Math.sin(s.t*14)*.06:0});
 if(c.rare)rareFx(X,Y-6,1);const bd={vip:'👑',reg:'⭐',hurry:'⏱️',group:'🚌',critic:'🎩'}[c.ty];if(bd)em(bd,X-45,Y-36,26);if(c.sp)em(c.sp==='hp'?'💖':'⏳',X+44,Y-38,30+Math.sin(s.t*6)*3);
 /* 리액션 */
 const by=Y-52;
 if(c.leave>0&&c.angry){bub(X,by,'흥! 안 살래요 😤','#ffdcd6','#a0281a');em('💢',X+40,Y-8,22)}
 else if(c.leave>0&&c.happy){bub(X,by,c.ty==='critic'?'🎩 별 다섯 개!':'또 올게요! 💖','#ffe9f2','#a03060');for(let k=0;k<3;k++){const ph=(s.t*1.5+k/3)%1;em('💖',X-24+k*24,Y-20-ph*40,14,1-ph)}}
 else if(c.nb>0)bub(X,by,c.nbt||'아직 없어요? 🥺','#ffefd6','#8a4a10');
 else if(c.rxT>0){const q=c.rxQ||'g',L2=RXP[q]||RXP.g;let w=L2[(c.an.codePointAt(0)+(c.rxN|0))%L2.length];if(c.ty==='critic'&&q==='p')w='🎩 브라보!';bub(X,by,w,q==='p'?'#fff3b0':'#fff',q==='p'?'#a06000':'#5a3a22');if(q==='p'&&c.rxT>1)em('✨',X+36,Y-24,18)}
 else if(ag<1.8&&ez>=1)bub(X,by,HELLO[c.ty]||HELLO.n);
 else if(r<.3){bub(X,by,c.ty==='hurry'?'빨리요!! 😫':'아직이에요? 😥','#ffefd6');em('💦',X+30,Y-20+Math.sin(s.t*8)*3,18)}
 else if(r<.5&&c.ty==='hurry')em('💦',X+30,Y-20+Math.sin(s.t*8)*3,16);
 if(c.leave<=0){rr(x0+20,303,110,9,4,'rgba(0,0,0,.25)');rr(x0+20,303,110*Math.max(0,r),9,4,r>.5?'#7ed88a':r>.25?'#ffd23a':'#ff6a5a')}cx.globalAlpha=1}
/* ---------- 가게 앞 거리 (원근감): 손님이 멀리서 걸어와 카운터 앞에 서요 ---------- */
const HZ=112,NEAR=240,SLX=[75,225,375],WALK=1.1;
const dep=d=>({y:HZ+18+(NEAR-HZ-18)*d,k:.34+.66*d});
const SHIRT=c=>({vip:'#b48aff',reg:'#7ed88a',hurry:'#ff9a6a',group:'#ffd23a',critic:'#3a3a4a'}[c.ty]||['#7ec8ff','#ff9ab0','#9ad870'][(c.an.codePointAt(0))%3]);
/* 🎄 거리 크리스마스: 지붕 위 눈 · 건물 사이 줄전구 · 인도 트리 2그루 · 가로등 리스 · 눈송이 */
function xmasStreet(t,img){if(!img)for(let i=0;i<9;i++){const w=46+(i*37)%30,h=26+(i*53)%34,x=-10+i*54;cx.fillStyle='#fff';cx.beginPath();cx.moveTo(x-2,HZ+20-h);cx.lineTo(x+w+2,HZ+20-h);cx.lineTo(x+w+2,HZ+23-h);for(let k=0;k<4;k++)cx.quadraticCurveTo(x+w-k*w/4-w/8,HZ+28-h,x+w-(k+1)*w/4,HZ+23-h);cx.closePath();cx.fill()}
 const L=['#ff5a5a','#ffd23a','#6cd88a','#6cc8ff'];for(let i=0;i<22;i++){const u=i/21,x=u*450,y=HZ-6+Math.sin(u*Math.PI*3)*5;cx.fillStyle='rgba(60,50,40,.35)';if(i)cx.fillRect(x-20,y-1,20,1);const c=L[(i+Math.floor(t*2))%4];cx.save();cx.shadowColor=c;cx.shadowBlur=6;cx.fillStyle=c;cx.beginPath();cx.arc(x,y+2,2.6,0,7);cx.fill();cx.restore()}
 for(const [x,k] of [[38,1],[412,.85]]){const b=HZ+66;cx.fillStyle='#7a4a2a';cx.fillRect(x-3*k,b-10*k,6*k,10*k);for(let j=0;j<3;j++){const w=(26-j*7)*k,y=b-10*k-j*12*k;cx.fillStyle=['#2f8a4a','#36a055','#42b462'][j];cx.beginPath();cx.moveTo(x-w,y);cx.lineTo(x+w,y);cx.lineTo(x,y-18*k);cx.closePath();cx.fill()}
  for(let j=0;j<6;j++){const c=L[(j+Math.floor(t*1.5))%4];cx.fillStyle=c;cx.beginPath();cx.arc(x+Math.sin(j*2.1)*12*k,b-14*k-j*5*k,2*k,0,7);cx.fill()}em('⭐',x,b-50*k,12*k)}
 SNOW(cx,t,64,HZ+64,28)}
function streetBg(o){const t=s.t,lc=BP2.L(run),wea=s.wea.e;
 /* 12/4 사용자 1순위 퀄리티: 장사 터마다 빙 거리 그림(img/play/st0~3: 골목·공원·학교 앞·놀이공원). 그림이 없으면 예전 그림 */
 const BI=pim('st'+Math.max(0,Math.min(3,(run.vLoc!=null?run.vLoc:run.up.loc)|0)));if(BI){cx.drawImage(BI,0,64,450,266);
  if(wea==='🌧️'){cx.fillStyle='rgba(60,80,120,.26)';cx.fillRect(0,64,450,266)}else if(wea==='❄️'){const g=cx.createLinearGradient(0,64,0,330);g.addColorStop(0,'rgba(225,235,255,.34)');g.addColorStop(1,'rgba(240,246,255,.12)');cx.fillStyle=g;cx.fillRect(0,64,450,266)}
  if(window.XMAS())xmasStreet(t,1);
  const PY=[198,160,212,190][Math.max(0,Math.min(3,(run.vLoc!=null?run.vLoc:run.up.loc)|0))];for(let i=0;i<3;i++){const sp=18+i*7,dir=i%2?-1:1,u=m2(t*sp+i*190,560)-55,x=dir>0?u:450-u,y=PY+i*5;const an=BP2.R.an[(i*5+3)%12];
   cx.globalAlpha=.85;animal(an,x,y-Math.abs(Math.sin(t*8+i))*2,18+i*3,{t,ph:i,mood:'n',shirt:['#c8b0e0','#b0d8c0','#f0c0a0'][i]});cx.globalAlpha=1}
  queueLine(t);return}
 const sky=cx.createLinearGradient(0,64,0,HZ+20);const sc=wea==='🌧️'?['#9fb0c8','#d6dde8']:wea==='❄️'?['#c8d6e8','#f2f6fb']:['#8fd0ff','#e6f6ff'];sky.addColorStop(0,sc[0]);sky.addColorStop(1,sc[1]);cx.fillStyle=sky;cx.fillRect(0,64,450,HZ-44);
 if(wea==='☀️'){cx.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<3;i++){const x=m2(t*6+i*170,560)-60,y=82+i*9;cx.beginPath();cx.ellipse(x,y,26,8,0,0,7);cx.ellipse(x+16,y-5,16,7,0,0,7);cx.fill()}}
 /* 건물 줄 (지평선) */
 const BC=[lite(lc.wall,.1),dark(lc.wall,.12),'#e9d7c0','#d9c7e8','#cfe3d2','#f2d0c0'];
 for(let i=0;i<9;i++){const w=46+(i*37)%30,h=26+(i*53)%34,x=-10+i*54;cx.fillStyle=BC[i%BC.length];cx.fillRect(x,HZ+20-h,w,h);cx.fillStyle='rgba(255,255,255,.55)';for(let r=0;r<2;r++)for(let q=0;q<3;q++)if((i+r+q)%3)cx.fillRect(x+6+q*13,HZ+24-h+r*12,7,7);cx.fillStyle='rgba(0,0,0,.08)';cx.fillRect(x,HZ+20-h,w,3)}
 /* 인도 + 길 */
 const g=cx.createLinearGradient(0,HZ+18,0,330);g.addColorStop(0,'#cbbfae');g.addColorStop(1,'#e8dccb');cx.fillStyle=g;cx.fillRect(0,HZ+18,450,330-HZ-18);
 cx.fillStyle='#9a9590';cx.beginPath();cx.moveTo(196,HZ+18);cx.lineTo(254,HZ+18);cx.lineTo(450,HZ+64);cx.lineTo(0,HZ+64);cx.closePath();cx.fill();
 cx.strokeStyle='rgba(255,255,255,.7)';cx.lineWidth=2;cx.setLineDash([10,9]);cx.lineDashOffset=0;cx.beginPath();cx.moveTo(225,HZ+20);cx.lineTo(225,HZ+62);cx.stroke();cx.setLineDash([]);
 cx.strokeStyle='rgba(120,100,80,.18)';cx.lineWidth=1.5;for(let i=-6;i<=6;i++){cx.beginPath();cx.moveTo(225+i*16,HZ+64);cx.lineTo(225+i*80,330);cx.stroke()}
 for(let r=0;r<5;r++){const y=HZ+64+(r*r+r)*6;cx.beginPath();cx.moveTo(0,y);cx.lineTo(450,y);cx.stroke()}
 if(window.XMAS())xmasStreet(t);
 /* 가로등 */
 for(const sx of[-1,1]){const x=225+sx*150;cx.fillStyle='#5a5048';cx.fillRect(x-2,HZ-18,4,58);cx.fillStyle=wea==='❄️'||wea==='🌧️'?'#ffe9a0':'#fff6d0';cx.beginPath();cx.arc(x,HZ-20,6,0,7);cx.fill();if(window.XMAS()){cx.strokeStyle='#2f8a4a';cx.lineWidth=4;cx.beginPath();cx.arc(x,HZ+4,7,0,7);cx.stroke();cx.fillStyle='#e0302e';cx.beginPath();cx.arc(x,HZ+11,2.6,0,7);cx.fill()}}
 /* 지나가는 사람들 (꾸밈) */
 for(let i=0;i<3;i++){const sp=18+i*7,dir=i%2?-1:1,u=m2(t*sp+i*190,560)-55,x=dir>0?u:450-u,y=HZ+40+i*7;const an=BP2.R.an[(i*5+3)%12];
  cx.globalAlpha=.8;animal(an,x,y-Math.abs(Math.sin(t*8+i))*2,20+i*3,{t,ph:i,mood:'n',shirt:['#c8b0e0','#b0d8c0','#f0c0a0'][i]});cx.globalAlpha=1}
 queueLine(t)}
/* 줄 서서 기다리는 손님: 세 자리가 다 찼을 때 */
function queueLine(t){
 const full=s.cust.every(c=>c&&c.leave<=0);if(full){const n=1+Math.floor(m2(s.t*.15,1)*2);for(let k=0;k<n;k++){const d=.22-k*.08,p=dep(d),x=225+(k?-22:18);animal(BP2.R.an[(s.d*3+k*7)%12],x,p.y+Math.sin(t*3+k)*1.5,62*p.k,{t,ph:k*2,mood:'n',shirt:['#e8c0a0','#b8d0f0'][k]})}
  bub(225,dep(.22).y-34,'줄 서는 중…','rgba(255,255,255,.9)','#7a5a3a')}
}
/* 거리 버전 손님: 걸어와서(ag) 카운터 앞에 서고, 떠날 때 걸어가요 */
const TYI={vip:'👑 VIP 손님! 한 번에 많이 사 가요',group:'🚌 단체 손님! 많이 주문하고 보너스를 줘요',critic:'🎩 평론가! ✨완벽하게 구운 것만 받아요 · 극찬 보너스',reg:'⭐ 단골 손님이 왔어요!',hurry:'⏱️ 급한 손님! 빨리 줘야 해요'};
const TYS=(()=>{try{return new Set(JSON.parse(localStorage.getItem('bpTyS')||'[]'))}catch(e){return new Set()}})();
function tySeen(k){if(TYS.has(k))return true;TYS.add(k);try{localStorage.setItem('bpTyS',JSON.stringify([...TYS]))}catch(e){}return false}
function custStreet(c,i){if(!c)return;const ag=c.ag||0,R=BP2.R;
 let d=Math.min(1,ag/WALK);d=1-Math.pow(1-d,2);
 const lv=c.leave>0?1-c.leave/.8:0,r=c.pat/c.max;let x,y,k,a=1;
 const sx=SLX[i],fx=225+(sx-225)*.25;
 if(c.leave>0&&c.happy){const e=lv;const p=dep(1-e*.7);k=p.k;y=p.y-Math.abs(Math.sin(e*14))*6*(1-e);x=sx+(sx===225?70:(sx-225)*.55)*e;a=1-e*e}
 else if(c.leave>0&&c.angry){const p=dep(1-lv*.6);k=p.k;y=p.y-Math.abs(Math.sin(lv*20))*4;x=sx+(sx===225?-70:(sx-225)*.55)*lv+Math.sin(s.t*40)*2;a=1-lv*lv}
 else{const p=dep(d);k=p.k;y=p.y-(d<1?Math.abs(Math.sin(ag*11))*5:0);x=fx+(sx-fx)*d;
  if(c.rxT>0){const u=1.4-c.rxT;y-=Math.abs(Math.sin(u*(c.rxQ==='p'?9:12)))*(c.rxQ==='p'?20:8)*Math.max(0,1-u)}else if(r<.3)x+=Math.sin(s.t*30)*1.6;if(c.sh>0)x+=Math.sin(s.t*70)*3}
 const sz=62*k,arrived=d>=1&&c.leave<=0;
 cx.globalAlpha=a*.25;cx.fillStyle='#000';cx.beginPath();cx.ellipse(x,y+sz*.86,sz*.42,sz*.1,0,0,7);cx.fill();cx.globalAlpha=a;
 const mood=c.angry?'a':c.happy||c.rxT>0?'h':r<.3?'w':'n';
 if(c.an==='🧐')critic(x,y+sz*.2,sz*1.05);else animal(vAn(c),x,y,sz,{walk:(c.leave>0||!arrived)?s.t*11+i:null,t:s.t,ph:i*1.9+(c.an.codePointAt(0)%7),mood,shirt:SHIRT(c),tilt:mood==='w'?Math.sin(s.t*9)*.04:c.rxT>0?Math.sin(s.t*14)*.06:0});
 if(c.rare)rareFx(x,y-sz*.1,k);const bd={vip:'👑',reg:'⭐',hurry:'⏱️',group:'🚌',critic:'🎩'}[c.ty];if(bd)em(bd,x-sz*.72,y-sz*.58,26*k);if(c.sp&&c.leave<=0){const g=1+Math.sin(s.t*6)*.1;cx.save();cx.globalAlpha=a*.35;cx.fillStyle=c.sp==='hp'?'#ff6aa8':'#6ac8ff';cx.beginPath();cx.arc(x,y+sz*.1,sz*.62*g,0,7);cx.fill();cx.restore();em(c.sp==='hp'?'💖':'⏳',x+sz*.7,y-sz*.6,30*k*g)}
 /* 주문 말풍선: 도착하면 */
 /* 맛이 3개 이상이면 2칸씩 가로로 (말풍선이 길어져 얼굴·옆 손님을 가리지 않게) */
 let obB=0;if(c.leave<=0&&d>.75){const L=[];for(let f=0;f<6;f++)if(c.ord[f]>0)L.push(f);const co=L.length>2?2:1,rows=Math.ceil(L.length/co),bw=co===2?136:104,hb=10+26*rows,bx=Math.max(4,Math.min(446-bw,sx-bw/2)),top=Math.max(84,y-sz*.62-hb-34);obB=top+hb;cx.globalAlpha=Math.min(1,(d-.75)*4);
  rr(bx,top,bw,hb,14,'#fff');cx.beginPath();cx.moveTo(sx-10,top+hb);cx.lineTo(sx,top+hb+10);cx.lineTo(sx+10,top+hb);cx.closePath();cx.fillStyle='#fff';cx.fill();
  if(c.ty==='critic')tx('✨만!',bx+bw-16,top-6,12,'#c0392b','center','#fff');
  const cw=bw/co;L.slice(0,6).forEach((f,q)=>{const rm=c.ord[f]-c.got[f],cx0=bx+cw*(q%co)+cw/2,yy=top+18+Math.floor(q/co)*26;if(rm>0){em(BP2.MN(run,f).e,cx0-15,yy,co===2?20:22);tx('×'+rm,cx0+17,yy,co===2?18:20,'#6a3a1a','center','#fff')}else em('✅',cx0,yy,18,.7)});cx.globalAlpha=a}
 /* 처음 보는 특별 손님은 한 번만 무슨 손님인지 알려 줘요 */
 if(c.leave<=0&&d>=1&&TYI[c.ty]&&!tySeen(c.ty))OPT.toast(TYI[c.ty]);
 /* 리액션 말풍선 (주문 말풍선과 겹치지 않게 그 아래로) */
 const by=Math.max(y-sz*.62-16,obB?obB+22:0);
 if(c.leave>0&&c.angry){bub(x,by,'흥! 안 살래요 😤','#ffdcd6','#a0281a');em('💢',x+sz*.6,y-sz*.2,22)}
 else if(c.leave>0&&c.happy){bub(x,by,c.ty==='critic'?'🎩 별 다섯 개!':'또 올게요! 💖','#ffe9f2','#a03060');for(let q=0;q<3;q++){const ph=(s.t*1.5+q/3)%1;em('💖',x-20+q*20,y-sz*.3-ph*36,13,1-ph)}}
 else if(arrived&&c.nb>0)bub(x,by,c.nbt||'아직 없어요? 🥺','#ffefd6','#8a4a10');
 else if(arrived&&c.rxT>0){const q=c.rxQ||'g',L2=RXP[q]||RXP.g;let w=L2[(c.an.codePointAt(0)+(c.rxN|0))%L2.length];if(c.ty==='critic'&&q==='p')w='🎩 브라보!';bub(x,by,w,q==='p'?'#fff3b0':'#fff',q==='p'?'#a06000':'#5a3a22');if(q==='p'&&c.rxT>1)em('✨',x+sz*.6,y-sz*.3,18)}
 else if(!arrived&&c.leave<=0&&d>.3){if(d<1)bub(x,by,HELLO[c.ty]||HELLO.n,'rgba(255,255,255,.92)')}
 else if(arrived&&ag<WALK+1.2)bub(x,by,HELLO[c.ty]||HELLO.n);
 else if(arrived&&r<.3){bub(x,by,c.ty==='hurry'?'빨리요!! 😫':'아직이에요? 😥','#ffefd6');em('💦',x+sz*.5,y-sz*.25+Math.sin(s.t*8)*3,18)}
 else if(arrived&&r<.5&&c.ty==='hurry')em('💦',x+sz*.5,y-sz*.25+Math.sin(s.t*8)*3,16);
 if(arrived){rr(sx-55,312,110,8,4,'rgba(0,0,0,.25)');rr(sx-55,312,110*Math.max(0,r),8,4,r>.5?'#7ed88a':r>.25?'#ffd23a':'#ff6a5a')}
 cx.globalAlpha=1}
/* 접시 줄: 맛마다 개수, ✨완벽·👍좋음 */
function rackRow(CB){const B=BP2,R=B.R,nf=run.nf,rw=(450-50)/nf,lv=B.rackLv(run),cap=B.rackCap(run);
 tx('접시',24,338,14,'#fff','center','#7a4a22');if(run.mode==='quick')tx(s.rack.length+'개',24,358,13,'#ffe9a0','center','#7a4a22');else if(lv>=2){tx('맛마다',24,355,10,'#ffe9a0','center','#7a4a22');tx('10개',24,368,10,'#ffe9a0','center','#7a4a22')}else tx(s.rack.length+'/'+cap,24,358,13,s.rack.length>=cap?'#ff9a8a':'#ffe9a0','center','#7a4a22');
 for(let f=0;f<nf;f++){let ps=0,os=0,n=0,cs=0;for(const r of s.rack)if(r.f===f){n++;const q=B.rq?B.rq(s,run,r):r.q;if(q==='p')ps++;else if(q==='o')os++;else if(q==='c')cs++}const rx=48+f*rw+rw/2,sm=nf>4;
  /* 0개인 맛은 흐리게 → 구워 둔 맛만 눈에 띄어요 */cx.globalAlpha=n?1:.38;
  {const pl=CB&&pim('plate');if(pl){const pw=Math.min(rw-4,58),ph=pw*pl.naturalHeight/pl.naturalWidth*.55;cx.drawImage(pl,rx-rw/2+(sm?2:4),366-ph/2,pw,ph);if(lv>=2&&n>=10){cx.fillStyle='rgba(255,120,100,.3)';cx.beginPath();cx.ellipse(rx-rw/2+(sm?2:4)+pw/2,366,pw/2,ph/2,0,0,7);cx.fill()}}else rr(rx-rw/2+3,346,rw-6,42,12,lv>=2&&n>=10?'rgba(255,120,100,.35)':n?'rgba(255,255,255,.45)':'rgba(255,255,255,.2)')}
  bread(rx-rw/2+(sm?18:22),362,sm?.24:.3,n?(ps?QC.p:QC.g):'rgba(60,40,30,.5)',{plain:true,rim:n?undefined:'rgba(0,0,0,.2)'});em(BP2.MN(run,f).e,rx-rw/2+(sm?34:46),354,sm?12:16);
  tx('×'+n,rx+rw/2-(sm?14:20),362,sm?15:20,'#fff');cx.globalAlpha=1;let q='';if(ps)q+='✨'+ps;if(os)q+=(q?' ':'')+'👍'+os;if(cs)q+=(q?' ':'')+'🥶'+cs;if(q)tx(q,rx,381,sm?10:12,cs?'#bfe6ff':'#ffe066','center','#7a4a22')}}
/* 아래 맛 고르기 */
function menuBar(){const B=BP2,R=B.R,n=run.nf,bw=(450-20-(n-1)*6)/n;for(let i=0;i<n;i++){const x=10+i*(bw+6),sel=s.sel===i,M=BP2.MN(run,i),lv=B.fuLv(run,i);{const cd=pim(sel?'cardG':'card');if(cd){nine(cd,x,700,bw,88,40,12);if(sel){cx.save();cx.shadowColor='rgba(255,210,90,.9)';cx.shadowBlur=14;nine(cd,x,700,bw,88,40,12);cx.restore()}}else{rr(x,700,bw,88,16,sel?'#ffd76a':'#fff');if(sel){cx.lineWidth=4;cx.strokeStyle='#e8584a';cx.beginPath();cx.roundRect(x,700,bw,88,16);cx.stroke()}}}
  em(M.e,x+bw/2,722,n>4?26:30);if(lv)tx('★'+lv,x+bw-10,712,11,'#ff8a2a','right','#fff');tx(M.n,x+bw/2,747,n>4?12:14,'#5a3a22','center','#fff');tx(B.fmt(B.price(run,i)),x+bw/2,sel?765:771,n>4?15:17,'#3a2a1a','center',sel?'#ffd76a':'#fff');if(sel)tx('재료 '+B.fmt(run.mode==='quick'?Math.round(B.qP(i)*.3):M.c),x+bw/2,782,10,'#a4701f','center','#ffd76a')}}
function hints(){if(s.d>2||s.ph!=='play'||s.noHint)return;let h='';const B=BP2,act=s.mold.slice(0,B.nMold(run));
 if(act.some(m=>(m.s===3||m.s===4)&&m.p>=1-B.MN(run,m.f).w&&m.p<=1+B.MN(run,m.f).w))h='✨ 초록 구간에 누르면 PERFECT! (한 면만 맞으면 GREAT)';
 else if(s.rack.length&&s.cust.some(c=>c))h='완성된 붕어빵은 손님을 톡! 해서 줘요';
 else if(act.some(m=>m.s===2))h='③ 덮개를 톡! 굽기 시작';else if(act.some(m=>m.s===1))h='② 아래에서 맛을 고르고 틀을 톡';
 else if(act.some(m=>m.s===0))h=run.up.auto?(run.nf>1?'아래에서 맛을 고르고 빈 틀을 톡!':'빈 틀을 톡!'):'① 빈 틀을 톡! 반죽을 부어요';if(h)tx(h,225,692,14,'#fff0c8','center','#4a3020')}
function weather(){if(s.wea.e==='🌧️'){cx.strokeStyle='rgba(120,160,220,.55)';cx.lineWidth=2;cx.beginPath();for(let i=0;i<24;i++){const x=m2(i*47-s.t*60,470)-10,y=m2(i*131+s.t*500,700)+64;cx.moveTo(x,y);cx.lineTo(x-4,y+14)}cx.stroke()}
 else if(s.wea.e==='❄️'){cx.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<22;i++){const x=m2(i*53+Math.sin(s.t*2+i)*14,460),y=m2(i*97+s.t*70,700)+64;cx.beginPath();cx.arc(x,y,2.6,0,7);cx.fill()}}}
function fxDraw(){for(const q of ui.rg){const u=1-q.l/.5;cx.strokeStyle='rgba(90,230,120,'+(1-u)+')';cx.lineWidth=5*(1-u)+1;cx.beginPath();cx.arc(q.x,q.y,18+u*46,0,7);cx.stroke();for(let k=0;k<6;k++){const a=k/6*6.28+u;em('✦',q.x+Math.cos(a)*(20+u*50),q.y+Math.sin(a)*(20+u*50),14,1-u)}}
 for(const f of ui.fly){const u=Math.min(1,f.t),e=1-Math.pow(1-u,3),x=f.x0+(f.x1-f.x0)*e,y=f.y0+(f.y1-f.y0)*e-Math.sin(u*Math.PI)*60;bread(x,y,.42-.14*u,QC[f.q]||QC.g,{rot:u*6.28,plain:true,glow:f.q==='p'?'#ffe066':null})}
 for(const c of ui.coin){if(c.t<0)continue;const u=Math.min(1,c.t),e=u*u*(3-2*u),x=c.x+(c.x1-c.x)*e+(c.bx||0)*Math.sin(u*Math.PI),y=c.y+(c.y1-c.y)*e-Math.sin(u*Math.PI)*60;cx.save();cx.translate(x,y);cx.scale(Math.max(.25,Math.abs(Math.cos(u*9+(c.sp||0)))),1);em('🪙',0,0,22-6*u,1);cx.restore()}
 for(const q of ui.tw){const u=1-q.l/.35;em('✨',q.x,q.y,10+u*16,1-u)}
 for(const q of ui.pa)em(q.e,q.x,q.y,q.s,Math.min(1,q.l*2));
 for(const q of ui.ft){cx.globalAlpha=Math.min(1,q.l*2);tx(q.t,q.x,q.y,22,q.c);cx.globalAlpha=1}}
/* 마감 시간 바: 남은 초를 크게 보여 주고 10초 전에 알려요 */
/* ⚡ 단판: 시간 대신 '다음 단계까지' 막대 + 하트 */
function quickBar(){const B=BP2,l=s.qL|0,a=B.qAt(l),b=B.qAt(l+1),tr=run.nov?Math.min(1,(s.served|0)/B.NOV):Math.max(0,Math.min(1,(s.net-a)/Math.max(1,b-a))),X=40,Y=56,W=404,H=24,ix=X+5,iy=Y+5,iw=W-10,ih=H-10;const PQ=fimg('plaque');
 if(PQ)nine(PQ,X,Y,W,H,60,9);else rr(X,Y,W,H,12,'#7a4a22');
 cx.save();cx.beginPath();cx.roundRect(ix,iy,iw,ih,ih/2);cx.clip();cx.fillStyle='#3b2a20';cx.fillRect(ix,iy,iw,ih);const g=cx.createLinearGradient(0,iy,0,iy+ih);g.addColorStop(0,'#ffb0e0');g.addColorStop(1,'#e0559a');cx.fillStyle=g;cx.beginPath();cx.roundRect(ix,iy,Math.max(ih,iw*tr),ih,ih/2);cx.fill();cx.fillStyle='rgba(255,255,255,.35)';cx.fillRect(ix,iy+1.5,iw*tr,ih*.32);cx.restore();
 if(run.nov){em('🙋',24,67,24);tx(s.ph==='end'?'🎉 첫 장사 성공!':s.noHint?'따라 해 봐요':'손님 '+B.NOV+'명 중 '+(s.served|0)+'명 대접했어요',X+W/2,Y+H/2+1,14,'#fff','center','#5a1a3a');return}
 em('⚡',24,67,26);tx(s.ph==='end'?'💔 가게 문 닫아요':'다음 '+B.qWhat(l+1,run.nf,run.qmf)+' · '+B.fmt(Math.max(0,b-Math.round(s.net)))+' 남음',X+W/2,Y+H/2+1,13,'#fff','center','#5a1a3a')}
function timeBar(){if(run&&run.mode==='quick'){quickBar();return}const R=BP2.R,rem=Math.max(0,R.len-s.t),tr=rem/R.len,sec=Math.ceil(rem),hot=rem<=10&&s.ph==='play',bl=hot&&Math.floor(s.t*4)%2;
 /* 12/1 VOC: 10초 알림 글이 손님 주문 말풍선을 가려서 → 글은 빼고 소리만 (시간 줄이 빨갛게 깜빡이며 '마감까지 N초'를 크게 보여 줌) */
 /* 12/3 사용자 '10초는 다시 넣되 주문은 보이게' → 맨 위 줄(돈·컷트라인 자리)에만 1.8초 띄워요. 손님·주문 말풍선(76px 아래)은 안 가려요 */
 if(hot&&!ui.w10){ui.w10=1;ui.w10t=s.t;OPT.snd('ready')}
 if(ui.w10t!=null){const k=s.t-ui.w10t;if(k>=0&&k<1.8){const a=Math.min(1,k/.15,(1.8-k)/.3),sc=k<.2?.85+.15*(k/.2):1;cx.save();cx.globalAlpha=a;cx.translate(225,29);cx.scale(sc,sc);rr(-170,-25,340,50,25,'#c2452f');cx.lineWidth=3;cx.strokeStyle='#ffd98a';cx.stroke();tx('⏰ 10초 남았어요!',0,1,26,'#fff6e4','center','#7a1a10');cx.restore()}}
 /* 12/4 퀄리티: 원목 액자 시간 막대 + 반짝이는 채움 + 자명종 그림 (그림이 없으면 예전 막대) */
 const PQ=fimg('plaque');
 if(PQ){const X=40,Y=56,W=404,H=24,ix=X+5,iy=Y+5,iw=W-10,ih=H-10;nine(PQ,X,Y,W,H,60,9);
  cx.save();cx.beginPath();cx.roundRect(ix,iy,iw,ih,ih/2);cx.clip();cx.fillStyle='#3b2a20';cx.fillRect(ix,iy,iw,ih);
  const C=hot?(bl?['#ff7a5a','#e0301e']:['#ffb08a','#f0603a']):s.rushed?['#ffc27a','#f08a2a']:tr>.3?['#9be7ff','#3aa8e8']:['#ffe58a','#f0b030'];
  const g=cx.createLinearGradient(0,iy,0,iy+ih);g.addColorStop(0,C[0]);g.addColorStop(1,C[1]);cx.fillStyle=g;cx.beginPath();cx.roundRect(ix,iy,Math.max(ih,iw*tr),ih,ih/2);cx.fill();
  cx.fillStyle='rgba(255,255,255,.38)';cx.fillRect(ix,iy+1.5,iw*tr,ih*.32);
  for(let k=1;k<6;k++){cx.fillStyle='rgba(0,0,0,.18)';cx.fillRect(ix+iw*k/6,iy+2,1.2,ih-4)}cx.restore();
  const wb=hot?Math.sin(s.t*30)*.18:Math.sin(s.t*3)*.04;cx.save();cx.translate(24,67);cx.rotate(wb);em('⏰',0,0,hot?32:28);cx.restore();
  tx(s.ph==='end'?'🌙 영업 종료':'마감까지 '+sec+'초',X+W/2,Y+H/2+1,hot?16:14,'#fff','center',hot?'#a01a10':'#3a2a1a')}
 else{rr(0,58,450,16,0,'rgba(40,24,14,.55)');rr(0,58,450*tr,16,0,hot?(bl?'#ff3a2a':'#ff8a5a'):s.rushed?'#ff9a4a':'#7ec8ff');
 tx(s.ph==='end'?'🌙 영업 종료':'⏰ 마감까지 '+sec+'초',225,66,hot?16:14,'#fff','center',hot?'#a01a10':'#3a2a1a')}
 /* 콤보: 손님 주문을 가리지 않게 시간 줄 오른쪽 끝에 */
 if(STM&&s.combo>=2){rr(330,59,112,18,9,'#d0501f');tx('🔥 콤보 ×'+s.combo+' +'+Math.round(Math.min(.5,s.combo*.05)*100)+'%',390,66,13,'#fff0a0','center','#7a2a0f')}}
/* 화면 전체: o.bg() 배경, o.head() 위쪽 줄, o.mid() 손님 아래 장식, o.sub 시작 배너 둘째 줄 */
let STM=false;
function drawPlay(o){STM=!!o.street;const B=BP2,R=B.R,t=performance.now()/1000;cx.save();if(ui.shake>0){const k=ui.shake/.3*4;cx.translate((Math.random()-.5)*k,(Math.random()-.5)*k)}
 o.bg(t);o.head(t);
 if(o.street){streetBg(o);if(o.front)o.front(t);const ord=[0,1,2].sort((p,q)=>((s.cust[p]&&s.cust[p].ag)||9)-((s.cust[q]&&s.cust[q].ag)||9));for(const i of ord)custStreet(s.cust[i],i)}else s.cust.forEach((c,i)=>custDraw(c,i));if(o.mid)o.mid(t);
 if(s.combo>=2&&!o.street)tx('🔥 콤보 ×'+s.combo+' (+'+Math.round(Math.min(.5,s.combo*.05)*100)+'%)',225,316,18,'#fff0a0','center','#a4401f');
 const CB=counterBg();rackRow(CB);for(let i=0;i<B.MOLDS;i++)mold(i);
 {const pg=run.mode==='quick'?0:Math.max(0,Math.min(1,(s.t/R.len-.55)/.45));if(pg>0){cx.fillStyle='rgba(255,140,50,'+(.2*pg)+')';cx.fillRect(0,64,450,640)}const vg=cx.createRadialGradient(225,380,260,225,380,520);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(40,20,10,.28)');cx.fillStyle=vg;cx.fillRect(0,64,450,640)}
 hints();menuBar();weather();if(o.fx)o.fx(t);fxDraw();
 if(s.ban>0){cx.globalAlpha=Math.min(1,s.ban);rr(40,330,370,120,24,'rgba(90,58,34,.85)');tx((o.title||s.d+'일차 시작!')+' '+s.wea.e,225,362,30);tx(o.sub,225,400,19,'#ffe9a0');if(run.nov)tx('천천히 해도 괜찮아요 · 끝나면 🎁 선물이 있어요',225,428,16,'#ffe066');else if(run.mode==='quick')tx(run.qmf>1?'점수가 오르면 불이 세져요 · 새 맛은 '+run.qmf+'가지까지 · 💖⏳ 손님':'점수가 오르면 불이 세져요 · 🫘 팥으로만 · 💖⏳ 손님도 와요',225,428,15,'#ffe066');else if(s.ev)tx(R.ev[s.ev].e+' '+R.ev[s.ev].n+' · '+R.ev[s.ev].d,225,428,15,'#ffe066');else tx(s.wea.sp>1?'손님이 많아요!':s.wea.sp<1?'손님이 적어요, 팁은 두둑해요':'평범한 하루',225,428,16,'#fff');cx.globalAlpha=1}
 if(ui.rb>0)tx('🔥 퇴근 시간 피크! 손님이 몰려와요',225,120,22,'#fff0a0','center','#c0392b');
 timeBar();comboFx(t);
 if(run.mode==='quick'){
  if(ui.qb>0){const k=2.4-ui.qb,a=Math.min(1,k/.2,ui.qb/.4),sc=k<.25?.6+.4*(k/.25):1;cx.save();cx.globalAlpha=a;cx.translate(225,250);cx.scale(sc,sc);rr(-190,-46,380,92,26,'rgba(122,30,80,.9)');cx.lineWidth=4;cx.strokeStyle='#ffd0ea';cx.stroke();tx('⚡ '+(ui.qbl+1)+'단계!',0,-14,30,'#fff','center','#5a1030');tx(ui.qbw||'',0,22,21,'#ffe9f5','center','#5a1030');cx.restore()}
  if(s.slowT>0){cx.save();cx.globalAlpha=.1+.04*Math.sin(s.t*5);cx.fillStyle='#6ac8ff';cx.fillRect(0,0,450,800);cx.restore();/* 12/15 VOC '손님 주문을 가려요' → 안내 띠를 손님 줄 위가 아니라 위쪽 '다음 단계' 막대 자리에 */rr(40,52,404,32,16,'rgba(30,90,150,.95)');tx('⏳ 손님들이 기다려 줘요 '+Math.ceil(s.slowT)+'초',242,68,17,'#fff','center','#103050')}
  if(ui.spb>0&&!(s.slowT>0)){const a=Math.min(1,ui.spb/.4,(2-ui.spb)/.2);cx.save();cx.globalAlpha=a;rr(40,52,404,32,16,ui.spk==='hp'?'rgba(160,30,90,.95)':'rgba(30,90,150,.95)');tx(ui.spk==='hp'?'💖 하트 손님! 빨리 챙기면 하트 +1':'⏳ 여유 손님! 챙기면 '+BP2.QSL+'초 동안 다들 기다려요',242,68,15,'#fff','center','#301020');cx.restore()}
  if(ui.hu>0){const a=Math.min(1,ui.hu/.4);cx.save();cx.globalAlpha=a*.3;cx.fillStyle='#ff8ac0';cx.fillRect(0,0,450,800);cx.restore();cx.save();cx.globalAlpha=a;rr(40,52,404,32,16,'rgba(190,40,110,.95)');tx('💖 하트 +1!',242,68,20,'#fff','center','#a01a60');cx.restore()}
  if(ui.hb>0){const a=Math.min(1,ui.hb/.4);cx.save();cx.globalAlpha=a*.35;cx.fillStyle='#e0302a';cx.fillRect(0,0,450,800);cx.restore();cx.save();cx.globalAlpha=a;tx('💔 '+(ui.hbw==='burn'?'붕어빵이 까맣게 탔어요!':'손님이 화나서 갔어요!'),225,180,24,'#fff','center','#a01a10');cx.restore()}}
 if(s.ph==='end'&&run.nov)tx('🎉 첫 장사 성공!',225,370,44,'#fff6c0','center','#c0642a');else if(s.ph==='end')tx(run.mode==='quick'?'💔 하트를 다 잃었어요':'🌙 영업 종료!',225,380,run.mode==='quick'?36:52,'#fff','center','#8a5a3a');cx.restore()}
/* 🔥 12/18 사용자 '콤보가 더 도파민 터지게 · 목소리도 · 우린 너무 심심해': 콤보마다 숫자 팡 · 단계마다 큰 외침(+목소리) · 10콤보부터 피버(금빛) · 끊기면 💔 (보이기만, 점수 그대로) */
/* 말 = 목소리 파일(snd/v_*.mp3, Pixabay floraphonic 'Positive Tone Man Says', 무료·상업 사용 가능)과 같게 */
/* 12/18 사용자 '단계가 너무 빨리·너무 많아, 못 알아듣는 말 · 4개로 줄이고 간격 벌려' → 10·20·30·50 (그 뒤 25마다 Amazing!) */
const CBW=[[10,'Great!'],[20,'Awesome!'],[30,'Excellent!'],[50,'Amazing!']];
const cbWord=n=>{for(const [k,w] of CBW)if(n===k)return w;return n>50&&n%25===0?'Amazing!':null};
const cbCol=n=>n>=30?null:n>=20?['#f0c8ff','#7a2aa8']:n>=15?['#ffc0d8','#b0204a']:n>=10?['#ffb0a0','#b02a1a']:n>=5?['#ffd27a','#b0501a']:['#fff0a0','#a4601f'];
function cbTx(t,x,y,z,n,tm){const C=cbCol(n);if(C){tx(t,x,y,z,C[0],'center',C[1]);return}const g=cx.createLinearGradient(x-z*2.5,0,x+z*2.5,0),h=(tm*120)%360;for(let k=0;k<5;k++)g.addColorStop(k/4,'hsl('+((h+k*70)%360)+',95%,72%)');tx(t,x,y,z,g,'center','#5a2a8a')}
function comboFx(t){const c=s.combo|0,play=s.ph==='play';
 /* 🌟 피버(10콤보부터): 금빛 가장자리 + 반짝이 */
 if(play&&c>=10){const pu=.6+.4*Math.sin(t*7),hot=c>=20;  const g=cx.createRadialGradient(225,432,230,225,432,470);g.addColorStop(0,'rgba(255,200,60,0)');g.addColorStop(1,hot?'rgba(255,120,200,'+(.42*pu)+')':'rgba(255,190,40,'+(.42*pu)+')');cx.fillStyle=g;cx.fillRect(0,64,450,736);
  cx.lineWidth=5;cx.strokeStyle=hot?'hsla('+((t*200)%360)+',95%,65%,'+(.5+.4*pu)+')':'rgba(255,215,80,'+(.5+.4*pu)+')';cx.strokeRect(3,67,444,730);
  for(const p of ui.sp){cx.globalAlpha=Math.min(1,p.l*2);em(p.e,p.x,p.y,p.z);cx.globalAlpha=1}
  tx('🌟 FEVER',395,96,15,'#fff3a0','center','#a46010')}
 else if(play&&c>=5){const pu=.55+.45*Math.sin(t*6);for(let k=0;k<2;k++){cx.strokeStyle='rgba(255,150,40,'+(pu*(.45-k*.15))+')';cx.lineWidth=8-k*3;cx.strokeRect(4+k*2,68+k*2,442-k*4,728-k*4)}}
 /* 콤보마다 손님 위로 숫자 팡 */
 for(const p of ui.cp){const u=1-p.l/.9,k=u<.12?.4+u/.12*.9:1.3-.3*Math.min(1,(u-.12)/.15);cx.save();cx.globalAlpha=Math.min(1,p.l*2.5);cx.translate(p.x,p.y-u*34);cx.scale(k,k);cbTx(p.n+' COMBO',0,0,p.n>=10?26:22,p.n,t);cx.restore()}
 /* 12/22 VOC '콤보 그레이트·어썸 문구가 붕어 굽는 거 가려요' → 외침·끊김·PERFECT 도장을 틀 위가 아니라 맨 위 막대 자리(40,52~84) 띠로. 손님 안내(여유·하트)가 떠 있으면 그쪽이 먼저 */
 const busy=s.slowT>0||ui.spb>0||ui.hu>0||ui.hb>0,W=ui.cw,P1=ui.stp,K=ui.brk;
 const band=(l,T,bg,draw)=>{const u=1-l/T,k=u<.08?1.25-u/.08*.25:1;cx.save();cx.globalAlpha=Math.min(1,l*3);cx.translate(242,68);cx.scale(k,k);rr(-202,-16,404,32,16,bg);draw();cx.restore()};
 /* ✨ 태어나서 첫 PERFECT만 가운데 큰 도장 (화면이 느려지는 동안, 한 번뿐) */
 if(P1&&P1.l>0&&P1.big){const u=1-P1.l/2,k=u<.12?3-u/.12*2:u<.2?1-.08*Math.sin((u-.12)/.08*Math.PI):1;if(ui.slo>0){cx.fillStyle='rgba(255,240,200,'+Math.min(.35,ui.slo*.5)+')';cx.fillRect(0,64,450,736)}cx.save();cx.globalAlpha=Math.min(1,P1.l*2.5);cx.translate(225,430-Math.max(0,u-.75)*100);cx.rotate(-.12);cx.scale(k,k);
  cx.lineWidth=7;cx.strokeStyle='#e8402a';cx.beginPath();cx.ellipse(0,0,150,58,0,0,7);cx.stroke();cx.lineWidth=2.5;cx.beginPath();cx.ellipse(0,0,138,48,0,0,7);cx.stroke();tx('PERFECT!',0,-4,48,'#ff5a3a','center','#fff');tx('첫 완벽한 붕어빵!',0,34,15,'#fff','center','#c0301a');cx.restore()}
 if(busy)return;
 if(W&&W.l>0)band(W.l,1.5,'rgba(110,50,20,.92)',()=>{cbTx(W.w,-62,0,25,W.n,t);tx(Math.max(W.n,s.combo|0)+' COMBO',92,0,18,'#fff','center','#6a3a1a')});
 else if(K&&K.l>0)band(K.l,1.2,'rgba(60,60,90,.92)',()=>tx('💔 '+K.n+' 콤보에서 끊겼어요',0,0,17,'#e8e8f4','center','#2a2a45'));
 else if(P1&&P1.l>0&&!P1.big)band(P1.l,1.3,'rgba(200,50,30,.92)',()=>tx('✨ 첫 PERFECT!',0,0,20,'#fff','center','#8a1a0a'))}
/* 탭 처리 공용: 손님/틀/맛. 꺼낸 빵은 접시로 날아가요 */
function tapPlay(x,y){const B=BP2,h=hit(x,y);if(!h)return null;
 if(h.k==='c')B.serve(s,run,h.i);
 else if(h.k==='m'){const i=h.i;if(i<B.nMold(run)){const m=s.mold[i],pre=m.s,pr=s.rack.length,f=m.f,now=performance.now();
  /* 11/12 VOC '꺼내기만 했는데 반죽까지 들어감' = 손가락이 두 번 닿음 → 방금(0.25초 안) 비운 틀을 또 누르면 무시 (기록엔 안 남아서 리플레이 그대로) */
  ui.emp=ui.emp||[];if(pre===0&&ui.emp[i]&&now-ui.emp[i]<250)return null;
  ui.lt=ui.lt||[];if(ui.lt[i]&&now-ui.lt[i]<90)return null;ui.lt[i]=now; /* 같은 틀 0.09초 안 두 번째 톡 = 손가락 튐 */
  ui.tp[i]=s.t;B.moldTap(s,run,i);if(pre!==0&&m.s===0)ui.emp[i]=now;if(m.s===3&&pre!==3&&pre!==4)OPT.snd('sizzle');if(pre===4&&m.s===0&&s.rack.length>pr){const it=s.rack[s.rack.length-1],rw=(450-50)/run.nf;ui.fly.push({x0:mpos(i).x+64,y0:mpos(i).y+29,x1:48+f*rw+30,y1:362,t:0,q:it.q})}}}
 else B.selFl(s,run,h.i);return h}
/* 효과 큐 처리 공용 */
function drainFx(){const q=s.fx;s.fx=[];for(const f of q){
 if(f.k==='snd'){OPT.snd(f.n);if(f.n==='burn')ui.shake=.3}else if(f.k==='toast')OPT.toast(f.t);else if(f.k==='rx'){ui.lci=f.i;const c=s.cust[f.i];if(c&&run&&run.vAn&&c.van){const m=ui.met||(ui.met={});m[c.van]=(m[c.van]|0)+1;if(run.vSeen&&!run.vSeen[c.van]&&m[c.van]===1){const p=at({a:'c',i:f.i});ui.ft.push({t:'🆕 새 손님 등록!',x:Math.max(105,Math.min(345,p.x)),y:p.y-40,c:'#9ff0ff',l:1.6})}if(c.rare&&f.q==='p'&&!c.rareOk){c.rareOk=1;ui.rareN=(ui.rareN|0)+1;(ui.rareA=ui.rareA||[]).push(c.van);const p=at({a:'c',i:f.i});ui.ft.push({t:'✨ 반짝 손님 +30 XP',x:Math.max(115,Math.min(335,p.x)),y:p.y-72,c:'#fff3a0',l:1.8});if(window.AUDIO)AUDIO.sfx('cw',{n:20})}}if(c&&f.q==='p'&&ui.pa.length<40){const p=at({a:'c',i:f.i});for(let k=0;k<6;k++)ui.pa.push({e:k%3?'💗':'💖',x:p.x+(Math.random()*50-25),y:p.y+10,vx:Math.random()*90-45,vy:-90-Math.random()*80,l:.7+Math.random()*.4,s:16+Math.random()*10,g:-60})}if(c){if(f.q){c.rxT=1.4;c.rxQ=f.q;c.rxN=(c.rxN|0)+1}}}else if(f.k==='rush')ui.rb=2.2;else if(f.k==='heart'){ui.hb=1.2;ui.hbw=f.why;ui.shake=Math.max(ui.shake,.35);if(window.AUDIO)AUDIO.vib(60)}else if(f.k==='qlv'){ui.qb=2.4;ui.qbw=f.w;ui.qbl=f.l;if(window.AUDIO)AUDIO.vib(25)}else if(f.k==='cold'){ui.ft.push({t:'🥶 💨 식은 붕어빵 '+f.n+'개를 버렸어요',x:225,y:668,c:'#cfe8ff',l:1.5})}else if(f.k==='hpup'){ui.hu=1.4;if(window.AUDIO)AUDIO.vib(40)}else if(f.k==='slow'){ui.sl=1}else if(f.k==='qsp'){ui.spb=2;ui.spk=f.sp}else if(f.k==='qnew'){const M=BP2.MN(run,f.f);ui.ft.push({t:'🆕 '+M.e+' '+M.n+' 주문이 들어와요!',x:225,y:600,c:'#ffe066',l:1.8})}else if(f.k==='nob'){const c=s.cust[f.i];if(c){c.nb=1.3;c.nbt=f.t}}else if(f.k==='asrv'){const p=at({a:'c',i:f.i});ui.ft.push({t:'🙋 척척!',x:p.x,y:p.y-10,c:'#bfe8ff',l:.9})}
 else if(f.k==='ft'){const p=at(f);ui.ft.push({t:f.t,x:p.x,y:p.y,c:f.c,l:1.1});if(f.t.indexOf('PERFECT')===0){if(!ui.pf1){ui.pf1=true;let ever=false;try{ever=!localStorage.getItem('bpPF1');if(ever)localStorage.setItem('bpPF1','1')}catch(e){}ui.stp={l:ever?2:1.3,x:p.x,y:p.y,big:ever};if(ever)ui.slo=.9;if(window.AUDIO){AUDIO.sfx('cw',{n:ever?10:5});AUDIO.vib(ever?[30,40,80]:40)}if(ever&&ui.pa.length<40)for(let k=0;k<16;k++){const a=k/16*6.28,v=140+Math.random()*80;ui.pa.push({e:k%2?'✨':'⭐',x:225,y:430,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,l:.8+Math.random()*.4,s:16+Math.random()*12})}}ui.rg.push({x:p.x,y:p.y+24,l:.5});ui.shake=Math.max(ui.shake,.14);if(window.AUDIO)AUDIO.vib(18)}if(/^\+\d/.test(f.t)&&f.a==='c'){/* 🪙 12/18 동전이 촤르르: 콤보가 높을수록 많이 */const nC=Math.min(9,3+Math.floor((s.combo|0)/3));for(let k=0;k<nC&&ui.coin.length<32;k++)ui.coin.push({x:p.x+(Math.random()*40-20),y:p.y+(Math.random()*20-10),x1:366,y1:18,t:-k*.06,sp:Math.random()*6.28,bx:Math.random()*80-40})}}
 else if(f.k==='pf'){if(ui.pa.length>40)continue;const p=at(f);for(let i=0;i<f.n;i++)ui.pa.push({e:f.e,x:p.x+(Math.random()*24-12),y:p.y+24,vx:Math.random()*80-40,vy:-40-Math.random()*70,l:.5+Math.random()*.4,s:18+Math.random()*10})}}}
/* 매 프레임 효과 움직이기 */
function tickFx(dt){for(const q of ui.rg)q.l-=dt;ui.rg=ui.rg.filter(q=>q.l>0);if(ui.cb)ui.cb.l-=dt;
 if(s){const cb=s.combo|0,lc=ui.lc|0,AU=window.AUDIO;
  if(cb>lc&&AU)AU.sfx('cnote',{n:cb});if(cb>lc&&cb>=2){const p=at({a:'c',i:ui.lci|0});ui.cp=[{n:cb,x:Math.max(96,Math.min(354,p.x)),y:p.y-34,l:.9}];const w=cbWord(cb);
   if(!w&&cb>=3&&AU&&AU.cheer)AU.cheer(cb);if(w){ui.cw={w,n:cb,l:1.5};ui.shake=Math.max(ui.shake,cb>=10?.3:.2);if(AU){AU.sfx('cw',{n:cb});AU.voice&&AU.voice(w);AU.vib(cb>=10?[40,40,60]:35)}
    if(ui.pa.length<40)for(let k=0;k<14;k++){const a=k/14*Math.PI*2,v=120+Math.random()*90;ui.pa.push({e:k%3?'✨':cb>=10?'🌟':'⭐',x:70+k*25,y:74,vx:Math.cos(a)*40,vy:-20-Math.random()*30,g:60,l:.7+Math.random()*.3,s:12+Math.random()*6})}}}
  if(cb===0&&lc>=3&&s.ph==='play'){ui.brk={n:lc,l:1.2};ui.cw=null;if(AU){AU.sfx('cbk');AU.vib(60)}}
  const fv=s.ph==='play'&&cb>=10;if(fv!==!!ui.fv){ui.fv=fv;if(AU&&AU.fever)AU.fever(fv)}
  if(fv&&ui.sp.length<26&&Math.random()<dt*14)ui.sp.push({e:Math.random()<.7?'✨':'🌟',x:Math.random()<.5?8+Math.random()*50:392+Math.random()*50,y:70+Math.random()*700,z:10+Math.random()*10,vy:-20-Math.random()*30,l:.8+Math.random()*.6});
  ui.lc=cb}
 if(ui.slo>0)ui.slo-=dt;if(ui.stp)ui.stp.l-=dt;for(const p of ui.sp){p.y+=p.vy*dt;p.l-=dt}ui.sp=ui.sp.filter(p=>p.l>0);for(const p of ui.cp)p.l-=dt;ui.cp=ui.cp.filter(p=>p.l>0);if(ui.cw)ui.cw.l-=dt;if(ui.brk)ui.brk.l-=dt;
 if(s)for(const c of s.cust)if(c){if(c.ag==null&&!s.noHint)OPT.snd('hi');c.ag=(c.ag||0)+dt;if(c.nb>0)c.nb-=dt;if(c.rxT>0)c.rxT-=dt}for(const q of ui.ft){q.y-=40*dt;q.l-=dt}ui.ft=ui.ft.filter(q=>q.l>0);for(const q of ui.pa){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=(q.g!=null?q.g:200)*dt;q.l-=dt}ui.pa=ui.pa.filter(q=>q.l>0);if(ui.rb>0)ui.rb-=dt;if(ui.hb>0)ui.hb-=dt;if(ui.qb>0)ui.qb-=dt;if(ui.hu>0)ui.hu-=dt;if(ui.spb>0)ui.spb-=dt;if(ui.shake>0)ui.shake-=dt;if(ui.hud>0)ui.hud-=dt;for(const f of ui.fly)f.t+=dt/.4;ui.fly=ui.fly.filter(f=>f.t<1);for(const c of ui.coin){c.t+=dt/.6;if(c.t>=1){ui.hud=.2;if(ui.tw.length<8)ui.tw.push({x:c.x1+(Math.random()*16-8),y:c.y1+(Math.random()*10-5),l:.35})}}ui.coin=ui.coin.filter(c=>c.t<1);for(const q of ui.tw)q.l-=dt;ui.tw=ui.tw.filter(q=>q.l>0)}
const newUi=()=>{try{if(window.AUDIO){AUDIO.fever&&AUDIO.fever(false);AUDIO.voicePre&&AUDIO.voicePre()}}catch(e){}return newUi0()},newUi0=()=>({ft:[],pa:[],rb:0,ma:[],tp:[],fly:[],coin:[],shake:0,hud:0,rg:[],cb:null,lc:0,cp:[],cw:null,brk:null,sp:[],fv:false,lci:0,tw:[],slo:0,stp:null,pf1:false});

const tScale=()=>ui&&ui.slo>0?.25:1;
return{tScale,use,E,em,tx,rr,m2,fish,rgbOf,mix,lite,dark,animal,fish2,shapePath,bread,bakeCol,steam,mold,custDraw,mpos,hit,at,rackRow,menuBar,hints,weather,fxDraw,timeBar,drawPlay,tapPlay,drainFx,tickFx,newUi,QC}};
/* 손님 동물 그림 (img/an_*.webp, AI 일러스트) */
ART_LOAD({'🐿️':'img/an_squirrel.webp?v=3','🍁':'img/an_redpanda.webp?v=4','🦔':'img/an_hedgehog.webp?v=3','🦆':'img/an_duck.webp?v=3','🐑':'img/an_sheep.webp?v=3','🦝':'img/an_raccoon.webp?v=3','🦌':'img/an_deer.webp?v=3','🦦':'img/an_otter.webp?v=3','🦉':'img/an_owl.webp?v=4','🐮':'img/an_cow.webp?v=3','🐷':'img/an_pig.webp?v=3','🐨':'img/an_koala.webp?v=3','🐶':'img/an_dog.webp?v=3','🐱':'img/an_cat.webp?v=3','🐰':'img/an_rabbit.webp?v=3','🐻':'img/an_bear.webp?v=3','🐼':'img/an_panda.webp?v=3','🦊':'img/an_fox.webp?v=3','🐯':'img/an_tiger.webp?v=3','🐸':'img/an_frog.webp?v=3','🐵':'img/an_monkey.webp?v=3','🐧':'img/an_penguin.webp?v=3','🐹':'img/an_hamster.webp?v=3','🦁':'img/an_lion.webp?v=3'});
/* 🚶 11/13 걷는 그림 4장(왼발·서기·오른발·서기)을 가로로 붙인 그림 — 처음 걸을 때 받아요 */
const WSRC=({'🐿️':'img/aw_squirrel.webp','🍁':'img/aw_redpanda.webp?v=4','🦔':'img/aw_hedgehog.webp','🦆':'img/aw_duck.webp','🐑':'img/aw_sheep.webp','🦝':'img/aw_raccoon.webp','🦌':'img/aw_deer.webp','🦦':'img/aw_otter.webp','🦉':'img/aw_owl.webp?v=4','🐮':'img/aw_cow.webp','🐷':'img/aw_pig.webp','🐨':'img/aw_koala.webp','🐶':'img/aw_dog.webp','🐱':'img/aw_cat.webp','🐰':'img/aw_rabbit.webp','🐻':'img/aw_bear.webp','🐼':'img/aw_panda.webp','🦊':'img/aw_fox.webp','🐯':'img/aw_tiger.webp','🐸':'img/aw_frog.webp','🐵':'img/aw_monkey.webp','🐧':'img/aw_penguin.webp','🐹':'img/aw_hamster.webp','🦁':'img/aw_lion.webp'})
