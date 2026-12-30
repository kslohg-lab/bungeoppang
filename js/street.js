/* ===== 🐟 붕어빵 동네 (3D 아이소메트릭 블록): 바둑판 길 + 블록 9개(3×3) × 가게 3곳 = 27곳 (11/10 VOC: 12 → 27) =====
   STREET(cx,A) → {SK, size, LOTS, scene(t,list,o), preview(t,d,top,bottom), center(), drag(dx,dy), zoom(f), hit(hits,x,y), T}
   list[i]가 LOTS[i] 자리에 들어가요. LOTS는 동네 가운데(사거리)에서 가까운 순서 → list[0] = 내 가게.
   가게는 비스듬히 보이는 두 방향으로만 향해요: 'F' = 아래쪽 길(앞면이 왼쪽 아래), 'R' = 오른쪽 길(앞면이 오른쪽 아래) → 모든 간판·문이 보여요.
   건물: 바닥 크기 = 가게 크기(4×4 노점은 수레), 7×7부터 2층, 9×9부터 3층. 외관 스킨 SK 7종 */
const STREET=(cx,A)=>{
const {em,tx,rr,lite,dark,animal,m2}=A;const W=450,VH=()=>window.HD?HD.H:800,OL='#5a3a22';
const SK=[
 {w:'#fff1d6',l:'rgba(150,110,70,.16)',r:'#b98a5e',roof:'flat'},
 {w:'#c8583a',l:'rgba(90,30,15,.32)',r:'#5a3a32',roof:'flat',pat:'brick'},
 {w:'#b47c44',l:'rgba(80,45,15,.38)',r:'#5a7a3a',roof:'gable',pat:'log'},
 {w:'#f6f0e2',l:'#7a4a2a',r:'#4a4a56',roof:'hanok',pat:'hanok'},
 {w:'#cfeee0',l:'rgba(60,120,100,.22)',r:'#e8f6ee',roof:'flat',terrace:1},
 {w:'#c8864a',l:'',r:'#ffb0cc',roof:'candy',pat:'candy'},
 {w:'#b8b4ac',l:'rgba(70,70,70,.28)',r:'#a8a49c',roof:'castle',pat:'stone'},
 /* 🏅 메달 스킨 (AI 그림, img/sk/m1~36.webp) — 7번부터 (21~28 = 2차 12월, 그다음 8개 = 3차 1월 · shop.js SKIN 순서와 같게) */
 ...[...Array.from({length:28},(_,i)=>i+1),31,32,34,30,36,35,33,29].map(i=>({img:'img/sk/m'+i+'.webp'+(i===27?'?v=2':''),w:'#fff1d6',l:'',r:'#b98a5e',roof:'flat'})),/* ⭐ 11/19 별 300개 */{img:'img/sk/s1.webp',w:'#fff1d6',l:'',r:'#b98a5e',roof:'flat'},
 /* 🏬 중간·큰 가게 (sz = 바닥 칸 수) */...[['a1',4.42],['a2',4.42],['a3',4.42],['b1',5.3],['b2',5.3],['b3',5.3],['b4',5.3]].map(q=>({img:'img/sk/'+q[0]+'.webp',sz:q[1],w:'#fff1d6',l:'',r:'#b98a5e',roof:'flat'}))];
const AWC=[['#e8584a','#fff6ec'],['#4a8ae8','#fff6ec'],['#4ab86a','#fff6ec'],['#ff8ab0','#fff0f6'],['#ffcf3a','#fff6ec'],['rb'],['#2a3a7a','#ffd23a'],['#ffb0c8','#fff0f6'],['#d4a020','#fff3c0'],['#6a4ac8','#e8dcff']];
const RB=['#ff5a5a','#ff9a3a','#ffd93a','#6ccf5a','#4aa8ff','#a85aff'];
const SB=[['#8a5a3a','#fff3c0'],['#ff8ab0','#fff'],['#2a3a32','#f0f0e0'],['#2a1a3a','#e8b0ff'],['#d4a020','#fff6d0'],['#a85aff','#fff'],['#d4a020','#fff6d0'],['#1a2a5a','#fff6c0']];
/* 11/8: 가게가 +1칸 커져도 동네 건물은 예전 모습 그대로 (r5 표시가 있으면 한 단계 아래 건물) */
const RM=d=>Math.max(4,(d.room|0)-(d.r5?1:0));
const SZ=d=>(SK[d.skin|0]||SK[0]).sz||0,SR=d=>RM(d)<=4&&!(d.skin|0)?4:10;/* 마을에서 보이는 크기는 넓힌 칸이 아니라 외관이 정해요 (포장마차만 작게) */
function size(room){const r=Math.max(4,Math.min(10,room|0));return{w:[1.9,2.6,3.0,3.4,3.8,4.2,4.6][r-4],d:[1.1,2.2,2.4,2.6,2.8,3.0,3.2][r-4],fl:r>=9?3:r>=7?2:1}}
/* ---------- 동네 배치 (칸 단위) ---------- */
/* 12/27 사용자 '블록을 좀 더 키워서 3×3씩 땅을 주고': 한 단위 1.77 → 작은 가게 2×2(3.54) · 중간 2.5(4.42) · 큰 3×3(5.3) · 땅은 모두 3×3 */const LU=5.3,BX=12.6,BY=12.4,RB_=3.4,SW=.9; /* 블록 크기, 길 폭(인도 포함), 인도 폭 */
/* 🏙️ 11/17 동네 7×7 + 상권 구역: 위 = 🏫 학교 앞 · 오른쪽 = 🚉 역 앞 · 왼쪽 = 🌳 공원 옆 · 아래 = 🏘️ 골목 · 가운데 십자 = 🛍️ 상가 거리 · 한가운데 = 👑 사거리 1등지
   랜드마크 블록(학교·역·공원)은 가게 대신 큰 건물, 1등지 블록 뒤에는 시계탑. 진짜 가게가 없는 자리는 동네 가게(편의점·꽃집…)나 빈 점포로 채워요 */
/* 11/18 9×9: 바깥 한 줄 = 🏘️ 골목(처음 자리, 96칸), 안쪽 7×7 = 위 학교 · 오른쪽 역 · 왼쪽 공원 · 아래 🌙 야시장 · 십자 상가 · 한가운데 1등지 */
const NB=9,TX=NB*BX+NB*RB_,TY=NB*BY+NB*RB_;
const ZG=(i,j)=>{if(i===0||j===0||i===NB-1||j===NB-1)return'alley';const a=i-1,b=j-1;return a===3&&b===3?'prime':a===3||b===3?'mall':a<3&&b<3?'school':a>3&&b<3?'station':a<3?'park':'night'};
const LMK={'2,2':'school','6,2':'station','2,6':'park','6,6':'night'},ZAN={school:[2,2],station:[6,2],park:[2,6],night:[6,6],alley:[4,8],mall:[5,4],prime:[4,4]};
const ZN={school:'🏫 학교 앞',station:'🚉 역 앞',park:'🌳 공원 옆',night:'🌙 야시장',alley:'🏘️ 골목',mall:'🛍️ 상가 거리',prime:'👑 사거리 1등지'};
const blocks=[];for(let j=0;j<NB;j++)for(let i=0;i<NB;i++)blocks.push({x:i*(BX+RB_),y:j*(BY+RB_),i,j,z:ZG(i,j),lm:LMK[i+','+j]||null});
/* 자리: F = 블록 아래쪽(앞선 gy=블록 아래), R = 블록 오른쪽 위(앞선 gx=블록 오른쪽). a0 = 자리 시작, L = 자리 길이 */
const LOTS=[];blocks.forEach(b=>{if(b.lm)return;const id=k=>b.i*100+b.j*10+k;LOTS.push({o:'F',fx:b.y+BY,a0:b.x+.5,L:LU,bx:b,z:b.z,id:id(0)});LOTS.push({o:'F',fx:b.y+BY,a0:b.x+6.8,L:LU,bx:b,z:b.z,id:id(1)});LOTS.push({o:'R',fx:b.x+BX,a0:b.y+5.8,L:LU,bx:b,z:b.z,id:id(2)})});
/* 내 가게 = 맨 앞줄(앞에 가리는 건물이 없는) 가운데 아래 블록의 왼쪽 자리. 나머지는 내 가게에서 가까운 순서 */
LOTS.forEach(l=>{const c=l.o==='F'?{x:l.a0+l.L/2,y:l.fx}:{x:l.fx,y:l.a0-l.L/2};l.cx=c.x;l.cy=c.y;/* 자리 순서는 옛 블록 크기(12×10)로 계산: 블록을 키워도 이웃 자리가 안 바뀌게 */const k=l.id%10,X=l.bx.i*15.4,Y=l.bx.j*13.4;l.ox=k<2?X+(k?6.2:.7)+2.5:X+12;l.oy=k<2?Y+10:Y+5.6-2.5});
/* 내 가게 자리 = 내 상권 안에서 그 구역 중심(ZAN)에 가장 가까운 자리. 나머지는 내 가게에서 가까운 순서 */
/* 🗺️ 11/17 칸 번호(l.id)로 가게를 놓아요 (서버 lots에서 정한 칸은 모두에게 같아요). LID = 칸 번호 → 칸, ORD[zone] = 그 구역 중심에서 가까운 순서 */
const LID=new Map(LOTS.map(l=>[l.id,l])),ORD={};for(const zk of Object.keys(ZAN)){const a=ZAN[zk],ax=a[0]*15.4+6,ay=a[1]*13.4+5;ORD[zk]=LOTS.slice().sort((p,q)=>Math.hypot(p.ox-ax,p.oy-ay)-Math.hypot(q.ox-ax,q.oy-ay)).map(l=>l.id)}
/* 골목에 모아 둘 칸 순서(골목 칸 먼저, 넘치면 골목 중심에서 가까운 칸) */const ALLEY=ORD.alley;
/* ---------- 카메라 ---------- */
let T=40,OX=0,OY=0,CGX=LID.get(ALLEY[0]).cx,CGY=LID.get(ALLEY[0]).cy-2;
const P=(gx,gy,z=0)=>({x:OX+(gx-gy)*T/2,y:OY+(gx+gy)*T/4-z});
function cam(){OX=225-(CGX-CGY)*T/2;OY=VH()/2-(CGX+CGY)*T/4}
function drag(dx,dy){CGX-=(dx+2*dy)/T;CGY-=(-dx+2*dy)/T;CGX=Math.max(3,Math.min(TX-3,CGX));CGY=Math.max(3,Math.min(TY-3,CGY))}
/* 12/22 VOC '이름이 안 보여서 확대하다가 내 가게로 이동돼요' → 더 크게(110) · 확대로는 내 가게에 안 가요 */const TMAX=110;function zoom(f){T=Math.max(15,Math.min(TMAX,T*f))}
function center(lid){const l=LID.get(lid)||LID.get(ALLEY[0]);CGX=l.cx-2.5;CGY=l.cy-4}
function centerTown(n){const q=TWN[n]||TWN[0];if(T<34)T=34;CGX=q[0]*(BX+RB_)+3.7;CGY=q[1]*(BY+RB_)+1}
function centerZone(zk){const a=ZAN[zk]||ZAN.alley;CGX=a[0]*(BX+RB_)+BX/2;CGY=a[1]*(BY+RB_)+BY/2}
/* ---------- 그리기 도구 ---------- */
const poly=(pts,f,s,lw=2)=>{cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.closePath();if(f){cx.fillStyle=f;cx.fill()}if(s){cx.strokeStyle=s;cx.lineWidth=lw;cx.stroke()}};
function face(o,len,sl,fn){cx.save();cx.translate(o.x,o.y);cx.transform(1,sl,0,1,0,0);fn(len);cx.restore()}
const box=(x,y,w,h,f,r=3,lw=1.8)=>{rr(x,y,w,h,r,f);cx.strokeStyle=OL;cx.lineWidth=lw;cx.beginPath();cx.roundRect(x,y,w,h,r);cx.stroke()};
function awning(x,y,w,h,ai){const ac=AWC[ai|0]||AWC[0],n=Math.max(4,Math.round(w/12));for(let i=0;i<n;i++){const c=ac[0]==='rb'?RB[i%6]:i%2?ac[1]:ac[0];const x0=x+w*i/n,x1=x+w*(i+1)/n;cx.fillStyle=c;cx.beginPath();cx.moveTo(x0,y);cx.lineTo(x1,y);cx.lineTo(x1,y+h);cx.arc((x0+x1)/2,y+h,(x1-x0)/2,0,Math.PI);cx.closePath();cx.fill()}
 cx.strokeStyle=OL;cx.lineWidth=1.6;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+w,y);cx.stroke()}
function sign(x,y,w,h,name,si,t){const sb=SB[si|0]||SB[0];box(x,y,w,h,sb[0],4,1.6);let fs=Math.min(h*.66,16);cx.font='bold '+fs+'px "Jua","Noto Sans KR",sans-serif';while(cx.measureText(name).width>w-6&&fs>7){fs-=.5;cx.font='bold '+fs+'px "Jua","Noto Sans KR",sans-serif'}tx(name,x+w/2,y+h/2+1,fs,sb[1],'center',sb[0]);
 if((si|0)===7)for(let i=0;i<3;i++){cx.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i));em('✨',x+w*(.15+i*.35),y-5,9);cx.globalAlpha=1}}
function wallPat(st,len,h){if(!st.pat&&!st.l)return;cx.save();cx.beginPath();cx.rect(0,-h,len,h);cx.clip();cx.strokeStyle=st.l;cx.lineWidth=1;const s=T/40;
 if(st.pat==='brick'||st.pat==='stone'){const bh=(st.pat==='brick'?6:9)*s,bw=(st.pat==='brick'?13:18)*s;for(let y=-bh,r=0;y>-h;y-=bh,r++){cx.beginPath();cx.moveTo(0,y);cx.lineTo(len,y);cx.stroke();for(let x=(r%2?bw/2:0);x<len;x+=bw){cx.beginPath();cx.moveTo(x,y);cx.lineTo(x,y+bh);cx.stroke()}}}
 else if(st.pat==='log'){cx.lineWidth=1.6;for(let y=-8*s;y>-h;y-=8*s){cx.beginPath();cx.moveTo(0,y);cx.lineTo(len,y);cx.stroke()}}
 else if(st.pat==='hanok'){cx.lineWidth=3*s;cx.strokeStyle=st.l;for(const u of[0,.5,1]){cx.beginPath();cx.moveTo(len*u,0);cx.lineTo(len*u,-h);cx.stroke()}cx.beginPath();cx.moveTo(0,-h+2);cx.lineTo(len,-h+2);cx.stroke()}
 else if(st.pat==='candy'){for(let i=0;i<10;i++){cx.fillStyle=['#ff6a8a','#7ed8ff','#ffe066','#9ad870'][i%4];cx.beginPath();cx.arc(((i*37)%100)/100*len,-((i*61)%100)/100*h*.85-4,2*s,0,7);cx.fill()}}
 else{for(let x=10*s;x<len;x+=10*s){cx.beginPath();cx.moveTo(x,0);cx.lineTo(x,-h);cx.stroke()}}
 cx.restore()}
function steam(x,y,t,s){for(let i=0;i<2;i++){const ph=(t*.8+i*.5)%1;cx.fillStyle='rgba(255,255,255,'+(.6*(1-ph))+')';cx.beginPath();cx.ellipse(x+i*8*s,y-ph*14*s,(2+ph*3)*s,(1.5+ph*2)*s,0,0,7);cx.fill()}}
function win(x,y,w,h,hanok){box(x,y,w,h,'#ffeeaa',2,1.4);cx.fillStyle='rgba(255,255,255,.55)';cx.fillRect(x+2,y+2,w*.3,h*.3);cx.strokeStyle=OL;cx.lineWidth=1.1;cx.beginPath();cx.moveTo(x+w/2,y);cx.lineTo(x+w/2,y+h);if(hanok){cx.moveTo(x,y+h/2);cx.lineTo(x+w,y+h/2)}cx.stroke()}
/* ---------- 방향 있는 건물 ----------
   로컬 좌표 (a = 앞면을 따라, b = 안쪽 깊이, z = 높이). Q(a,b,z) → 화면.
   F: gx = ox+a, gy = oy-b   (앞면 = 왼쪽 아래 면, 옆면 = a=W 쪽 오른쪽 아래 면)
   R: gx = ox-b, gy = oy-a   (앞면 = 오른쪽 아래 면, 옆면 = a=0 쪽 왼쪽 아래 면) */
function mk(ori,ox,oy){return ori==='F'?(a,b,z=0)=>P(ox+a,oy-b,z):(a,b,z=0)=>P(ox-b,oy-a,z)}
function cart(Q,ori,d,t,st){const S=size(4),Wd=S.w,D=S.d,h=T*.62,s=T/40,fsl=ori==='F'?.5:-.5;
 poly([Q(-.1,-.15),Q(Wd+.1,-.15),Q(Wd+.1,D+.1),Q(-.1,D+.1)],'rgba(0,0,0,.14)');
 const wood=st.pat==='stone'?'#a8a49c':st.w==='#fff1d6'?'#c88a4e':st.w;
 const fr=[Q(0,0),Q(Wd,0),Q(Wd,0,h),Q(0,0,h)],sd=ori==='F'?[Q(Wd,0),Q(Wd,D),Q(Wd,D,h),Q(Wd,0,h)]:[Q(0,0),Q(0,D),Q(0,D,h),Q(0,0,h)];
 poly(sd,dark(wood,ori==='F'?.22:.05),OL);poly(fr,dark(wood,ori==='F'?.05:.22),OL);poly([Q(0,0,h),Q(Wd,0,h),Q(Wd,D,h),Q(0,D,h)],lite(wood,.12),OL);
 for(const u of[.25,.8]){const q=Q(Wd*u,-.05);cx.fillStyle='#4a3a30';cx.beginPath();cx.ellipse(q.x,q.y-5*s,7*s,8*s,0,0,7);cx.fill();cx.strokeStyle=OL;cx.lineWidth=1.6;cx.stroke()}
 for(let i=0;i<3;i++){const q=Q(.4+i*.5,.45,h);A.bread(q.x,q.y-3*s,.16*s,'#e8a840',{plain:true})}{const q=Q(.8,.5,h);steam(q.x,q.y-8*s,t,s)}
 const ph=T*1.3;cx.strokeStyle=OL;cx.lineWidth=2.2*s;for(const u of[.08,.92]){const a=Q(Wd*u,.05,h),b=Q(Wd*u,.05,ph);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
 face(Q(-.1,-.15,ph),(Wd+.2)*T/2,fsl,len=>{awning(0,-6*s,len,9*s,d.awn);sign(len*.08,-24*s,len*.84,15*s,d.n||'붕어빵',d.sign,t)});
 return{Wd,D,h:ph+24*s}}
/* 그림 스킨: 바닥 크기에 맞춰 그림을 놓고, 오른쪽을 보는 자리는 좌우로 뒤집어요 (간판 글자가 없어서 괜찮아요). 이름은 동네 이름표로 */
const IMC={};function skImg(src){let im=IMC[src];if(!im){im=new Image();im.src=src;IMC[src]=im}return im.complete&&im.naturalWidth?im:null}
let LIT=1,NOSNOW=0;function imgBld(Q,ori,d,t,st){const im=skImg(st.img);if(!im)return cart(Q,ori,d,t,SK[0]);
 if(st.sz){const n=st.sz,tr=trim(im),c=Q(n/2,n/2),w=T*n,h=w*tr.h/tr.w,yb=c.y+w*.29;cx.save();cx.translate(c.x,0);if(ori==='R')cx.scale(-1,1);cx.drawImage(art2(im,NT===2,LIT?2:0,0),tr.x,tr.y,tr.w,tr.h,-w/2,yb-h,w,h);cx.restore();if(NT===2&&LIT)glow(c.x,yb-h*.3,w*.62,.4);return{Wd:n,D:n,h:h-w*.5}}
 const big=SR(d)>4,S=size(SR(d)),Wd=big?S.w:1.9,D=big?S.d:1.6;
 /* 11/18 '삐뚤삐뚤' VOC: 그림마다 투명 여백이 달라서 → 그림의 실제 모양(trim)만 잘라, 칸 가운데 같은 기준선(바닥 마름모 아래 꼭짓점)에 맞춰 놓아요. 크기는 가게 크기만큼만 살짝 */
 const tr=trim(im),c=Q(Wd/2,1.45),sf=[.8,.86,.92,.98,1.04,1.1,1.16,1.2][Math.max(0,Math.min(7,SR(d)>4?7:0))],w=T*2.95*sf,h=w*tr.h/tr.w,yb=c.y+w*.26;
 cx.save();cx.translate(c.x,0);if(ori==='R')cx.scale(-1,1);cx.drawImage(art2(im,NT===2,LIT,!!(window.XMAS&&XMAS())&&!NOSNOW),tr.x,tr.y,tr.w,tr.h,-w/2,yb-h,w,h);cx.restore();if(NT===2&&LIT){glow(c.x-w*.12,yb-h*.22,w*.5,.42)}signName(im,tr,c.x,yb,w,h,ori,d);return{Wd,D,h:h*.8}}
/* 🪧 12/5 간판에 가게 이름: 빈 간판이 있는 외관 그림만 [가운데 x·y, 간판 길이(그림 가로 비율), 높이(세로 비율), 기울기] · 간판이 작게 보이면(멀리서) 안 써요 */
const SIGNP={'img/sk/d0.webp':[.77,.13,.4,.1,.42],'img/sk/c1.webp':[.304,.423,.17,.06,.38],'img/sk/c2.webp':[.29,.459,.17,.06,.4],'img/sk/c3.webp':[.254,.497,.14,.05,.38],'img/sk/c4.webp':[.265,.434,.17,.06,.42],'img/sk/c5.webp':[.262,.522,.2,.07,.4],'img/sk/c6.webp':[.609,.575,.17,.05,-.36]};
function signName(im,tr,X,yb,w,h,ori,d){const key=Object.keys(SIGNP).find(k=>im.src.indexOf(k)>=0),q=key&&SIGNP[key],nm=d&&d.n;if(!q||!nm)return;const iw=im.naturalWidth,ih=im.naturalHeight,fl=ori==='R'?-1:1;
 const px=X+fl*(-w/2+((q[0]*iw-tr.x)/tr.w)*w),py=yb-h+((q[1]*ih-tr.y)/tr.h)*h,sw=q[2]*iw/tr.w*w,sh=q[3]*ih/tr.h*h;if(sw<26)return;
 cx.save();cx.translate(px,py);cx.rotate(q[4]*fl);cx.font='bold 10px "Jua","Noto Sans KR",sans-serif';const mw=cx.measureText(nm).width||1,fs=Math.max(6,Math.min(sh*.82,10*sw*.86/mw));
 cx.font='bold '+fs+'px "Jua","Noto Sans KR",sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillStyle='#5a3a22';cx.fillText(nm,0,fs*.06);cx.restore()}
/* 그림의 보이는 부분(알파) 범위 — 한 번만 재서 기억 */
const TRIM=new Map();function trim(im){let r=TRIM.get(im.src);if(r)return r;const w=im.naturalWidth,h=im.naturalHeight;r={x:0,y:0,w,h};
 try{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1>=x0)r={x:x0,y:y0,w:x1-x0+1,h:y1-y0+1}}catch(e){}
 TRIM.set(im.src,r);return r}
/* 🌙 12/27 살아 있는 마을 (사용자 '2번 3번을 하자'): 실제 시각으로 낮·노을·밤, 밤엔 요즘 장사하는 가게만 창문에 불이 켜져요. 겨울엔 지붕에 눈.
   그림 하나를 한 번만 고쳐 기억(NS) → 매 화면은 그리기만 해서 가벼워요 */
let NT=0;const TOD=()=>{if(window.__tod!=null)return window.__tod;const h=((Date.now()/36e5+9)%24);return h>=17.8||h<6.6?2:h>=16.6||h<7.6?1:0};
const NS=new Map();function art2(im,nt,lit,snow){if(!nt&&!snow)return im;const k=im.src+'|'+(nt?lit?lit+1:1:0)+(snow?'s':'');let c=NS.get(k);if(c)return c;const w=im.naturalWidth,h=im.naturalHeight;if(!w)return im;c=document.createElement('canvas');c.width=w;c.height=h;
 try{const g=c.getContext('2d');g.drawImage(im,0,0);const D=g.getImageData(0,0,w,h),d=D.data;let M=null;/* 창문 찾기: 푸른 유리색이 한 덩어리로 모인 곳만 (점점이 흩어진 것·지붕처럼 너무 큰 것은 빼요) */
  if(nt&&lit===1){const N=w*h;let op=0,raw=0;const g0=new Uint8Array(N);for(let p=0,i=0;p<N;p++,i+=4)if(d[i+3]>120){op++;const r=d[i],G=d[i+1],b=d[i+2];if(b>105&&b-r>42&&G-r>14&&b>=G-26&&p>N*.36&&p<N*.88){g0[p]=1;raw++}}
   M=new Uint8Array(N);const q=new Int32Array(N);let tot=0;const L=[];for(let p=0;p<N;p++)if(g0[p]===1){let a=0,z=0;q[z++]=p;g0[p]=2;while(a<z){const c=q[a++],x=c%w;if(x>0&&g0[c-1]===1){g0[c-1]=2;q[z++]=c-1}if(x<w-1&&g0[c+1]===1){g0[c+1]=2;q[z++]=c+1}if(c>=w&&g0[c-w]===1){g0[c-w]=2;q[z++]=c-w}if(c<N-w&&g0[c+w]===1){g0[c+w]=2;q[z++]=c+w}}if(z>op*.0011&&z<op*.045){tot+=z;L.push(q.slice(0,z))}}
   if(tot<op*.16&&raw<op*.2)L.forEach(a=>a.forEach(p=>M[p]=1))}
  if(nt)for(let i=0;i<d.length;i+=4){if(d[i+3]<8)continue;if(M&&M[i>>2]){const l=(d[i]+d[i+1]+d[i+2])/765;d[i]=255;d[i+1]=178+60*l;d[i+2]=70+90*l;continue}const m=lit?[.66,.66,.9]:[.46,.5,.76],r0=d[i],q=lit?Math.max(0,Math.min(1,(r0-d[i+2]-70)/70))*Math.max(0,Math.min(1,(r0-195)/45))*Math.max(0,Math.min(1,(d[i+1]-140)/45)):0;/* 노란 불빛·금색은 덜 어둡게(부드럽게) */d[i]=r0*(m[0]+(1-m[0])*q);d[i+1]*=m[1]+(1-m[1])*q;d[i+2]*=m[2]+(1-m[2])*q}
  if(snow){const T0=[];for(let x=0;x<w;x++){let y=0;while(y<h&&d[(y*w+x)*4+3]<150)y++;T0.push(y)}const sc=w/220,wc=nt?[176,190,232]:[250,253,255];for(let x=0;x<w;x++){const y0=T0[x];if(y0>h*.6)continue;const n=Math.round((5+2.2*Math.sin(x*.19/sc)+1.6*Math.sin(x*.47/sc+1))*sc);for(let y=y0;y<y0+n&&y<h;y++){const i=(y*w+x)*4;if(d[i+3]<150)break;const e=y===y0||y>=y0+n-1;d[i]=e?wc[0]*.8:wc[0];d[i+1]=e?wc[1]*.85:wc[1];d[i+2]=e?wc[2]*.94:wc[2]}}}
  g.putImageData(D,0,0)}catch(e){c=im}NS.set(k,c);return c}
/* 불빛 동그라미 (한 번 만들어 놓고 크기만 바꿔 써요) */
let GLOW=null;function glow(x,y,r,a){if(!GLOW){GLOW=document.createElement('canvas');GLOW.width=GLOW.height=96;const g=GLOW.getContext('2d'),q=g.createRadialGradient(48,48,2,48,48,48);q.addColorStop(0,'rgba(255,222,140,.95)');q.addColorStop(.35,'rgba(255,196,96,.42)');q.addColorStop(1,'rgba(255,180,80,0)');g.fillStyle=q;g.fillRect(0,0,96,96)}cx.globalAlpha=a==null?.6:a;cx.drawImage(GLOW,x-r,y-r,r*2,r*2);cx.globalAlpha=1}
const emN=(e,x,y,z)=>{const s=NT===2&&window.ICON&&ICON.src(e),im=s?skImg(s):null;if(!im){em(e,x,y,z);return}const c=art2(im,1,0,0),k=z*1.12/Math.max(im.naturalWidth,im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k;cx.drawImage(c,x-w/2,y-h/2,w,h)};
const smoke=(x,y,t,k,s)=>{for(let i=0;i<4;i++){const p=(t*.22+i*.25+k*.13)%1;cx.fillStyle=(NT===2?'rgba(200,208,240,':'rgba(255,255,255,')+(.5*(1-p)*Math.min(1,p*6)).toFixed(2)+')';cx.beginPath();cx.arc(x+Math.sin(p*5+k)*7*s+p*10*s,y-p*46*s,(4+p*10)*s,0,7);cx.fill()}};
/* 🏗️ 모두 함께 짓는 건물 자리 (야시장 쪽 빈 블록, 골목에서 가까운 순) */
const TWN=[[5,7,'tree','마을 큰 트리',5.4],[6,7,'ice','얼음 분수',5.2],[5,6,'horse','회전목마',5.4],[7,7,'fish','황금 붕어빵 동상',5],[7,6,'wheel','대관람차',5.8],[6,5,'castle','겨울 성',6]],twB=(i,j)=>TWN.findIndex(q=>q[0]===i&&q[1]===j);
/* 기본 외관(0번)도 그림으로: 노점은 수레(d0), 가게는 아담한 가게(d1). 그림을 못 불러오면 예전 코드 그림 */
const DEF0={img:'img/sk/d0.webp?v=2'},DEF1={img:'img/sk/d1.webp'};
/* 코인 외관 1~6도 그림으로 (img/sk/c1~c6), 못 불러오면 예전 코드 그림 */
const CPIC=[null,'c1','c2','c3','c4','c5','c6'];
function bldg(Q,ori,d,t){const st=SK[d.skin|0]||SK[0];{const cp=CPIC[d.skin|0];if(cp){const o={img:'img/sk/'+cp+'.webp'};if(skImg(o.img))return imgBld(Q,ori,d,t,o)}}if(!(d.skin|0)){const df=RM(d)<=4?DEF0:DEF1;if(skImg(df.img))return imgBld(Q,ori,d,t,df)}if(st.img)return imgBld(Q,ori,d,t,st);if(RM(d)<=4)return cart(Q,ori,d,t,st);
 const S=size(RM(d)),Wd=S.w,D=S.d,s=T/40,gh=T*1.32,fh=T*.92,h=gh+fh*(S.fl-1),F=ori==='F',fsl=F?.5:-.5,ssl=F?-.5:.5,aS=F?Wd:0,lite_=c=>c,drk=c=>dark(c,.16);
 const fcol=F?st.w:drk(st.w),scol=F?drk(st.w):st.w;
 poly([Q(-.15,-.2),Q(Wd+.2,-.2),Q(Wd+.2,D+.15),Q(-.15,D+.15)],'rgba(0,0,0,.13)');
 const tower=(q)=>{const tw=.62*T/2,th=h*1.32,base=q;poly([{x:base.x-tw,y:base.y},{x:base.x,y:base.y+tw/2},{x:base.x,y:base.y+tw/2-th},{x:base.x-tw,y:base.y-th}],st.w,OL);poly([{x:base.x,y:base.y+tw/2},{x:base.x+tw,y:base.y},{x:base.x+tw,y:base.y-th},{x:base.x,y:base.y+tw/2-th}],dark(st.w,.18),OL);
  const top={x:base.x,y:base.y-th},r=tw*1.25;cx.fillStyle='#5a6ab8';cx.beginPath();cx.moveTo(top.x-r,top.y+2);cx.lineTo(top.x,top.y-r*1.5);cx.lineTo(top.x+r,top.y+2);cx.closePath();cx.fill();cx.strokeStyle=OL;cx.lineWidth=1.8;cx.stroke();
  const fy=top.y-r*1.5;cx.beginPath();cx.moveTo(top.x,fy);cx.lineTo(top.x,fy-12*s);cx.stroke();cx.fillStyle=base.x>OX?'#ffd23a':'#ff6a6a';cx.beginPath();cx.moveTo(top.x,fy-12*s);cx.lineTo(top.x+(9+Math.sin(t*4+base.x)*1.5)*s,fy-9*s);cx.lineTo(top.x,fy-6*s);cx.closePath();cx.fill()};
 if(st.roof==='castle'){tower(Q(0,D));tower(Q(Wd,D))}
 /* 옆면 (창문) */
 const so=F?Q(Wd,0):Q(0,D);poly(F?[Q(Wd,0),Q(Wd,D),Q(Wd,D,h),Q(Wd,0,h)]:[Q(0,D),Q(0,0),Q(0,0,h),Q(0,D,h)],scol,OL);
 face(so,D*T/2,ssl,len=>{wallPat(st,len,h);for(let f=0;f<S.fl;f++){const wy=-(f===0?gh*.62:gh+fh*(f-1)+fh*.72),ww=len*.36,wh=(f===0?gh*.3:fh*.42);win(len*.32,wy,ww,wh,st.pat==='hanok')}});
 /* 앞면 (길 쪽) */
 poly([Q(0,0),Q(Wd,0),Q(Wd,0,h),Q(0,0,h)],fcol,OL);
 face(Q(0,0),Wd*T/2,fsl,len=>{wallPat(st,len,h);
  for(let f=1;f<S.fl;f++){const n=Wd>=4?3:2,y=-(gh+fh*(f-1))-fh*.78;for(let i=0;i<n;i++){const ww=len*.18;win(len*(i+.5)/n-ww/2,y,ww,fh*.5,st.pat==='hanok')}if(st.roof!=='castle')rr(0,-(gh+fh*(f-1))-2,len,3,1,dark(st.w,.3))}
  const dw=len*.24,wx=len*.07,ww=len*.52;box(wx,-gh*.58,ww,gh*.5,'#bfe6ff',3,1.6);for(let i=0;i<3;i++)A.bread(wx+ww*(.2+i*.3),-gh*.18,.0034*ww,'#e8a840',{plain:true});
  cx.strokeStyle='rgba(255,255,255,.7)';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(wx+4,-gh*.53);cx.lineTo(wx+ww*.3,-gh*.53);cx.stroke();
  const dx=len-dw-len*.07;box(dx,-gh*.62,dw,gh*.62,'#8a5a3a',3,1.6);rr(dx+dw*.18,-gh*.54,dw*.64,gh*.2,2,'#bfe6ff');cx.fillStyle='#ffd23a';cx.beginPath();cx.arc(dx+dw*.8,-gh*.3,1.8*s,0,7);cx.fill();
  awning(len*.03,-gh*.76,len*.94,gh*.13,d.awn);sign(len*.08,-gh*.98,len*.84,gh*.19,d.n||'붕어빵',d.sign,t);steam(wx+ww*.3,-gh*.6,t,s)});
 /* 지붕 */
 const top=[Q(0,0,h),Q(Wd,0,h),Q(Wd,D,h),Q(0,D,h)];
 if(st.roof==='flat'){poly(top,st.r,OL);const e=.12;poly([Q(-e,-e,h),Q(Wd+e,-e,h),Q(Wd+e,-e,h+4*s),Q(-e,-e,h+4*s)],dark(st.r,.25),OL,1.4);
  if(st.terrace){for(let i=0;i<3;i++){const q=Q(.5+i*(Wd-1)/2,D*.5,h);em('🌿',q.x,q.y-6*s,16*s)}}}
 else if(st.roof==='gable'||st.roof==='candy'||st.roof==='hanok'){const rh=(st.roof==='hanok'?.9:1.15)*T,o=st.roof==='hanok'?.45:.25,og=st.roof==='hanok'?.2:.12;
  const HK=st.roof==='hanok',ri=HK?Math.min(Wd*.28,D*.45):0,rL=Q(-o+ri,D/2,h+rh),rR=Q(Wd+o-ri,D/2,h+rh),eL=Q(-o,-og,h-2*s),eR=Q(Wd+o,-og,h-2*s);
  /* 한옥: 네 면이 모두 덮이는 기와지붕 (뒤 → 안 보이는 옆 → 보이는 옆 → 앞 순서) */
  if(HK){const lf=10*s,up=p=>({x:p.x,y:p.y-lf}),bL=up(Q(-o,D+og,h-2*s)),bR=up(Q(Wd+o,D+og,h-2*s)),fL=up(eL),fR=up(eR),far=aS?0:Wd;
   poly([rL,rR,bR,bL],dark(st.r,.2),OL);
   const side=(x,c)=>x?poly([rR,fR,bR],c,OL):poly([rL,bL,fL],c,OL);side(far,dark(st.r,.25));side(aS,dark(st.r,.12))}
  else poly([Q(aS,0,h),Q(aS,D,h),Q(aS,D/2,h+rh)],dark(st.w,.24),OL);
  if(st.roof==='hanok'){const lift=10*s,mid={x:(eL.x+eR.x)/2,y:(eL.y+eR.y)/2+3*s},sx=F?6:-6;cx.beginPath();cx.moveTo(rL.x,rL.y);cx.lineTo(rR.x,rR.y);cx.lineTo(eR.x+sx*s,eR.y-lift);cx.quadraticCurveTo(mid.x,mid.y,eL.x-sx*s,eL.y-lift);cx.closePath();cx.fillStyle=st.r;cx.fill();cx.strokeStyle=OL;cx.lineWidth=2;cx.stroke();
   cx.strokeStyle='rgba(255,255,255,.16)';cx.lineWidth=1.2;for(let i=1;i<12;i++){const u=i/12,a={x:rL.x+(rR.x-rL.x)*u,y:rL.y+(rR.y-rL.y)*u},b={x:eL.x+(eR.x-eL.x)*u,y:eL.y+(eR.y-eL.y)*u+Math.sin(u*Math.PI)*3*s-lift*(1-Math.sin(u*Math.PI))};cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
   cx.strokeStyle='#2a2a32';cx.lineWidth=4*s;cx.beginPath();cx.moveTo(rL.x,rL.y);cx.lineTo(rR.x,rR.y);cx.stroke()}
  else{poly([rL,rR,eR,eL],st.r,OL);if(st.roof==='gable'){cx.fillStyle=dark(st.r,.22);for(let i=0;i<6;i++){const q=Q(.3+i*(Wd-.6)/5,D*.15+(i%2)*.2,h+rh*.55);cx.beginPath();cx.arc(q.x,q.y,3.2*s,0,7);cx.fill()}const c=Q(F?Wd-.5:.5,D*.3,h+rh*.7);box(c.x-4*s,c.y-16*s,8*s,16*s,'#7a5a4a',1,1.4)}
   else{cx.fillStyle='#fff';cx.beginPath();cx.moveTo(eL.x,eL.y);const n=10;for(let i=0;i<=n;i++){const u=i/n,x=eL.x+(eR.x-eL.x)*u,y=eL.y+(eR.y-eL.y)*u;cx.lineTo(x,y+(i%2?7:2)*s)}cx.lineTo(eR.x,eR.y);cx.lineTo(eR.x+(rR.x-eR.x)*.18,eR.y+(rR.y-eR.y)*.18);cx.lineTo(eL.x+(rL.x-eL.x)*.18,eL.y+(rL.y-eL.y)*.18);cx.closePath();cx.fill();
    const q1=Q(.6,D*.3,h+rh*.6),q2=Q(Wd-.6,D*.3,h+rh*.6),q3=Q(Wd/2,D*.45,h+rh*.85);em('🍭',q1.x,q1.y,16*s);em('🍬',q2.x,q2.y,14*s);em('🍩',q3.x,q3.y,16*s)}}}
 else if(st.roof==='castle'){poly(top,lite(st.w,.08),OL);for(let i=0;i<Math.round(Wd*2);i+=2){const a=i*.5;poly([Q(a,0,h),Q(a+.5,0,h),Q(a+.5,0,h+7*s),Q(a,0,h+7*s)],fcol,OL,1.2)}
  for(let i=0;i<Math.round(D*2);i+=2){const b=i*.5;poly([Q(aS,b,h),Q(aS,b+.5,h),Q(aS,b+.5,h+7*s),Q(aS,b,h+7*s)],scol,OL,1.2)}}
 if(st.terrace){const q=Q(.55,-.55);cx.fillStyle='rgba(0,0,0,.15)';cx.beginPath();cx.ellipse(q.x,q.y,12*s,5*s,0,0,7);cx.fill();cx.strokeStyle=OL;cx.lineWidth=1.8*s;cx.beginPath();cx.moveTo(q.x,q.y);cx.lineTo(q.x,q.y-42*s);cx.stroke();
  cx.fillStyle='#ff8ab0';cx.beginPath();cx.moveTo(q.x-22*s,q.y-34*s);cx.quadraticCurveTo(q.x,q.y-56*s,q.x+22*s,q.y-34*s);cx.closePath();cx.fill();cx.stroke();rr(q.x-10*s,q.y-16*s,20*s,4*s,2,'#fff')}
 const roofTop=st.roof==='castle'?h*1.32+T*.7:st.roof==='flat'?h+6*s:h+T*1.15;
 if((d.g|0)>=6){const q=Q(Wd/2,D/2,roofTop);em('👑',q.x,q.y-8*s,18*s)}
 return{Wd,D,h:roofTop}}
/* ---------- 땅·길·공원 ---------- */
const ZC={school:'#cfe8a8',station:'#ddd6ca',park:'#a4dc8a',night:'#e2d6f2',alley:'#bfe3a4',mall:'#f4dce6',prime:'#f6e4b0'};
const vis=(x,y,m=80)=>{const q=P(x,y);return q.x>-m&&q.x<W+m&&q.y>-m&&q.y<VH()+m};
function ground(night){const G=(x0,y0,x1,y1,c)=>poly([P(x0,y0),P(x1,y0),P(x1,y1),P(x0,y1)],c);
 const xm=window.XMAS&&XMAS();G(-30,-30,TX+30,TY+30,xm?(night?'#b8c6d6':'#e8eff6'):night?'#5f8a56':'#a8d890');
 blocks.forEach(b=>{if(!vis(b.x+BX/2,b.y+BY/2,T*9))return;const c=xm?(night?'#c8d4e2':'#f4f8fc'):night?dark(ZC[b.z],.32):ZC[b.z];G(b.x-.2,b.y-.2,b.x+BX,b.y+BY,c);
  /* 상가·1등지·역 앞은 보도블록 무늬 */if(!xm&&(b.z==='mall'||b.z==='prime'||b.z==='station')&&!b.lm){cx.strokeStyle='rgba(255,255,255,.35)';cx.lineWidth=1;cx.beginPath();for(let k=1;k<BX;k+=2){const a=P(b.x+k,b.y),c2=P(b.x+k,b.y+BY);cx.moveTo(a.x,a.y);cx.lineTo(c2.x,c2.y)}for(let k=1;k<BY;k+=2){const a=P(b.x,b.y+k),c2=P(b.x+BX,b.y+k);cx.moveTo(a.x,a.y);cx.lineTo(c2.x,c2.y)}cx.stroke()}});
 /* 길 (가로: 블록 아래, 세로: 블록 오른쪽) */
 const lane=Math.max(1.5,T*.05);
 for(let j=0;j<NB;j++){const y=j*(BY+RB_)+BY;G(-4,y,TX+4,y+SW,'#e4d8c2');G(-4,y+SW,TX+4,y+RB_-SW,'#8f8a85');G(-4,y+RB_-SW,TX+4,y+RB_,'#e4d8c2')}
 for(let i=0;i<NB;i++){const x=i*(BX+RB_)+BX;G(x,-4,x+SW,TY+4,'#e4d8c2');G(x+SW,-4,x+RB_-SW,TY+4,'#8f8a85');G(x+RB_-SW,-4,x+RB_,TY+4,'#e4d8c2')}
 /* 사거리: 아스팔트 + 횡단보도 */
 for(let j=0;j<NB;j++)for(let i=0;i<NB;i++){const x=i*(BX+RB_)+BX,y=j*(BY+RB_)+BY;if(!vis(x+1.7,y+1.7))continue;G(x+SW,y+SW,x+RB_-SW,y+RB_-SW,'#8f8a85');
  cx.fillStyle='rgba(255,255,255,.85)';for(let k=0;k<4;k++){const u=x+SW+.15+k*.42;poly([P(u,y-.05+SW*.1),P(u+.22,y-.05+SW*.1),P(u+.22,y+SW*.9),P(u,y+SW*.9)],'rgba(255,255,255,.85)');const v=y+SW+.15+k*.42;poly([P(x+SW*.1,v),P(x+SW*.9,v),P(x+SW*.9,v+.22),P(x+SW*.1,v+.22)],'rgba(255,255,255,.85)')}}
 /* 가운데 점선 */cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=lane;
 const crX=x=>{const m=((x+.5)%(BX+RB_)+(BX+RB_))%(BX+RB_);return x>-.5&&m>BX-.5+.5},crY=y=>{const m=((y+.5)%(BY+RB_)+(BY+RB_))%(BY+RB_);return y>-.5&&m>BY-.5+.5};
 cx.beginPath();for(let j=0;j<NB;j++){const y=j*(BY+RB_)+BY+RB_/2;for(let x=-4;x<TX+4;x+=1.4){if(crX(x)||!vis(x,y,20))continue;const p=P(x,y),q=P(x+.7,y);cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y)}}
 for(let i=0;i<NB;i++){const x=i*(BX+RB_)+BX+RB_/2;for(let y=-4;y<TY+4;y+=1.4){if(crY(y)||!vis(x,y,20))continue;const p=P(x,y),q=P(x,y+.7);cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y)}}cx.stroke()}
/* 블록 안 공원 (가게 뒤쪽 빈 곳) */
const PARK=[];blocks.forEach((b,k)=>{if(b.lm==='park'){[[1.2,1.2,1.2,'🌳'],[10.6,1.4,1.1,'🌳'],[10.8,8.6,1.15,'🌲'],[6.5,8.8,.7,'🌷'],[2,8.9,.6,'🌼'],[8.6,5.2,.7,'🌸']].forEach(q=>PARK.push({e:q[3],x:b.x+q[0],y:b.y+q[1],s:q[2]}));return}if(b.lm||b.z==='prime')return;if(b.z==='night'){[[2,2,.7,'🏮'],[5,1.4,.7,'🏮'],[8,2.2,.7,'🏮'],[3.4,4.6,.8,'🎪'],[7.2,5,.6,'🍢'],[1.6,6.4,.6,'🏮']].forEach(q=>PARK.push({e:q[3],x:b.x+q[0],y:b.y+q[1],s:q[2],bk:twB(b.i,b.j)+1}));return}const it=[['🌳',2,2,1.2],['🌳',4.6,1.3,1.1],['🌸',3.2,3.6,.7],['🌳',1.3,5.2,1.15],['⛲',5.4,3.8,1],['🌷',6.8,1.6,.6],['🪑',2.6,6.4,.6],['🌼',4.2,5.6,.55]];it.forEach((p,i)=>{if((i+k)%3===2&&p[0]!=='⛲'&&p[0]!=='🌳')return;PARK.push({e:k===1&&p[0]==='⛲'?'🎠':p[0],x:b.x+p[1],y:b.y+p[2],s:p[3]})})});
/* 동네 바깥 (위·왼쪽 빈 들판): 나무·꽃 */
for(let k=0;k<80;k++){const side=k%2,u=((k*37)%100)/100;const x=side?-3-((k*7)%5):u*TX,y=side?u*TY:-3-((k*11)%5);PARK.push({e:['🌳','🌲','🌳','🌸','🌼'][k%5],x,y,s:k%5>2?.6:1.1})}
/* 걷는 손님: 인도를 따라 */
const walkers=[];for(let i=0;i<40;i++){const hz=i%2===0,k=(i>>1)%NB;walkers.push({hz,line:hz?k*(BY+RB_)+BY+.45:k*(BX+RB_)+BX+.45,p:Math.random()*(hz?TX:TY),v:(Math.random()<.5?-1:1)*(.4+Math.random()*.3),an:null,ph:i*1.7})}
/* 🚗 찻길 따라 달리는 차 */
const cars=[];for(let i=0;i<16;i++){const hz=i%2===0,k=(i>>1)%NB,dir=Math.random()<.5?-1:1;cars.push({hz,dir,line:(hz?k*(BY+RB_)+BY:k*(BX+RB_)+BX)+RB_/2+(dir>0?.6:-.6),p:Math.random()*(hz?TX:TY),v:dir*(1.6+Math.random()*1.2),e:['🚗','🚕','🚙','🚌','🚚','🛵','🚗'][i%7]})}
const LMI={school:'school',station:'station',park:'park'};
/* ---------- 장면 ---------- */
function scene(t,list,o={}){NT=TOD();o=Object.assign({},o,{night:NT===2});cam();const g=cx.createLinearGradient(0,0,0,VH());g.addColorStop(0,NT===2?'#1a2450':NT?'#ffb98a':'#9fd8ff');g.addColorStop(1,NT===2?'#4a4a7a':'#fff1d6');cx.fillStyle=g;cx.fillRect(0,0,W,VH());
 ground(false);if(NT){cx.save();cx.globalCompositeOperation='multiply';cx.fillStyle=NT===2?'#5f6cae':'#ffd9bd';cx.fillRect(0,0,W,VH());cx.restore()}const NOW=Date.now(),tw=o.town||null;
 const D=[],hits=[],lab=[],LMR=[];
 /* 가게: 자리·크기로 미리 칸을 재서, 내 가게를 가리는 앞 건물은 반투명(엑스레이) */
 const est=(Q,d)=>{if(SZ(d)){const n=SZ(d),c=Q(n/2,n/2),im=skImg(SK[d.skin].img),tr=im?trim(im):{w:1,h:1.25},w=T*n,h=w*tr.h/tr.w;return{x0:c.x-w/2,x1:c.x+w/2,y0:c.y+w*.29-h,y1:c.y+w*.29}}const S=size(SR(d)),st=d.fimg?{img:1}:SK[d.skin|0]||SK[0],s=T/40,h=RM(d)<=4?T*1.3+24*s:T*1.32+T*.92*(S.fl-1),top=st.img?T*2.6:RM(d)<=4?h:st.roof==='castle'?h*1.32+T*.7:st.roof==='flat'?h+6*s:h+T*1.15,Wd=RM(d)<=4?1.9:S.w,Dd=S.d;
  const pts=[Q(-.3,-.4),Q(Wd+.3,-.4),Q(Wd,Dd,top),Q(0,Dd,top),Q(0,0,top),Q(Wd,0,top)];return{x0:Math.min(...pts.map(p=>p.x)),x1:Math.max(...pts.map(p=>p.x)),y0:Math.min(...pts.map(p=>p.y)),y1:Math.max(...pts.map(p=>p.y))}};
 const byL=new Map();list.forEach((it,k)=>{if(it&&it.lid!=null&&!byL.has(it.lid))byL.set(it.lid,k)});const IX=LOTS.map(l=>byL.has(l.id)?byL.get(l.id):-1),all=IX.map(k=>k>=0?list[k]:null);
 /* 🟫 빈 땅: 살짝만 보이는 점선 칸 · 누르면 여기로 이사 (o.pick = 고른 칸 id는 노랗게) */
 if(T>=22)LOTS.forEach((l,i)=>{if(all[i])return;const gx=l.o==='F'?l.a0+l.L/2:l.fx-2.6,gy=l.o==='F'?l.fx-2.6:l.a0-l.L/2;if(!vis(gx,gy))return;
  const pts=l.o==='F'?[P(l.a0,l.fx-l.L),P(l.a0+l.L,l.fx-l.L),P(l.a0+l.L,l.fx-.05),P(l.a0,l.fx-.05)]:[P(l.fx-l.L,l.a0-l.L),P(l.fx-.05,l.a0-l.L),P(l.fx-.05,l.a0),P(l.fx-l.L,l.a0)],pk=o.pick===l.id,gl=!pk&&o.glow&&l.z==='alley',ga=gl?(.3+.22*Math.sin(t*4+i*.7)).toFixed(2):0;
  /* 🎁 7일 선물 2일째: 고를 수 있는 골목 빈 칸이 반짝반짝 */cx.save();cx.setLineDash(gl?[]:[5,4]);poly(pts,pk?'rgba(255,214,90,.55)':gl?'rgba(255,214,90,'+ga+')':'rgba(255,255,255,.16)',pk?'#e8a020':gl?'#ffcf40':'rgba(255,255,255,.6)',pk?2.5:gl?2.2:1.4);cx.restore();
  hits.push({lot:l.id,zone:l.z,empty:1,z:l.cx+l.cy,poly:pts,x0:Math.min(...pts.map(p=>p.x)),x1:Math.max(...pts.map(p=>p.x)),y0:Math.min(...pts.map(p=>p.y)),y1:Math.max(...pts.map(p=>p.y))})});
 const PL=all.map((it,i)=>{const l=LOTS[i];if(!l||!it)return null;{const c=P(l.cx,l.cy);if(c.x<-300||c.x>W+300||c.y<-260||c.y>1060)return{l,Q:null,bb:{x0:-9e9,x1:-9e9,y0:-9e9,y1:-9e9}}}const big=SZ(it.d),S=size(SR(it.d)),w=big||(SR(it.d)<=4?1.9:S.w),pad=(l.L-w)/2,bk=big?(LU-big)/2:.95/* 작은 가게는 마당 가운데로 */,ox=l.o==='F'?l.a0+pad:l.fx,oy=l.o==='F'?l.fx-bk:l.a0-pad,Q=l.o==='F'?mk('F',ox,oy):mk('R',ox-bk,oy);return{l,Q,bb:est(Q,it.d)}});
 const mi=all.findIndex(it=>it&&it.me),mb=mi>=0&&PL[mi]?PL[mi].bb:null,mz=mb?PL[mi].l.cx+PL[mi].l.cy:0;
 all.forEach((it,i)=>{const pl=PL[i];if(!pl)return;const {l,Q}=pl;
  const ctr=P(l.cx,l.cy);if(ctr.x<-260||ctr.x>W+260||ctr.y<-200||ctr.y>1000)return;
  const xr=mb&&!it.me&&l.cx+l.cy>mz&&pl.bb.x0<mb.x1&&pl.bb.x1>mb.x0&&pl.bb.y0<mb.y1&&pl.bb.y1>mb.y0;
  D.push({z:l.cx+l.cy-1,f:()=>{/* ✨ 주변 효과 (뒤 → 건물 → 앞) · 멀리서 아주 작으면 생략 */const fk=!xr&&T>=20&&window.SFX?it.d.fx|0:0,bb=pl.bb,fb=fk?{x:(bb.x0+bb.x1)/2,base:bb.y1-(bb.y1-bb.y0)*.1,h:(bb.y1-bb.y0)*.85,w:bb.x1-bb.x0}:null,fn=T>=40?8:5;if(fk)SFX.draw(cx,t,fk,fb,{n:fn});if(xr)cx.globalAlpha=.38;const act=it.me||!it.row||NOW-(it.row.t||0)<2592e5;LIT=act?1:0;const r=bldg(Q,l.o,it.d,t);LIT=1;cx.globalAlpha=1;if(act&&!xr&&T>=26&&RM(it.d)>4)smoke((bb.x0+bb.x1)/2-(bb.x1-bb.x0)*.14,bb.y0+(bb.y1-bb.y0)*.1,t,i,T/40);if(fk)SFX.draw(cx,t,fk,fb,{front:true,n:fn});const pts=[Q(-.3,-.4),Q(r.Wd+.3,-.4),Q(r.Wd,r.D,r.h),Q(0,r.D,r.h),Q(0,0,r.h),Q(r.Wd,0,r.h)];hits.push({i:IX[i],xr,z:l.cx+l.cy,poly:hull([Q(-.2,-.3),Q(r.Wd+.2,-.3),Q(r.Wd+.2,r.D),Q(-.2,r.D),Q(0,0,r.h),Q(r.Wd,0,r.h),Q(r.Wd,r.D,r.h),Q(0,r.D,r.h)]),x0:Math.min(...pts.map(p=>p.x)),x1:Math.max(...pts.map(p=>p.x)),y0:Math.min(...pts.map(p=>p.y))-10,y1:Math.max(...pts.map(p=>p.y))+22});
   {const k=T/40,top={x:(Math.min(...pts.map(p=>p.x))+Math.max(...pts.map(p=>p.x)))/2,y:Math.min(...pts.map(p=>p.y))+4*k};if(it.mk&&!it.me){const yb=top.y-14*k-Math.abs(Math.sin(t*2.4+i))*4*k;rr(top.x-15*k,yb-15*k,30*k,30*k,15*k,'rgba(255,255,255,.95)');em(it.mk,top.x,yb,20*k)}
    if(o.gold===IX[i]){const yb=top.y-(it.mk?52:26)*k-Math.sin(t*2)*5*k;cx.save();cx.shadowColor='#ffd23a';cx.shadowBlur=18;A.fish2(top.x,yb,.02*T,'#ffcf3a',{glow:'rgba(255,220,80,.9)'});cx.restore();if(m2(t*.7,1)<.5){cx.globalAlpha=.8;em('✨',top.x+16*k,yb-14*k,12*k);cx.globalAlpha=1}hits.push({i:IX[i],gold:1,x0:top.x-30*k,x1:top.x+30*k,y0:yb-26*k,y1:yb+20*k})}}
   /* 이름표: 가게 이름 한 줄만 작게. 앞 건물에 걸리는 뒤 가게 이름표는 숨겨요(건물을 누르면 이름이 나와요). 내 가게 이름표는 항상 보여요 */
   if(T>=24||it.me)lab.push(()=>{const q=l.o==='F'?P(l.cx,l.fx+.55):P(l.fx+.55,l.cy);/* ⭐ 11/19 평점도 이름표에 (내 가게 표시는 🏠) */const nm=(it.me?'🏠 ':'')+(it.d.n||'붕어빵')+(it.d.rt>=10?' ⭐'+(it.d.rt/10).toFixed(1):''),k=Math.max(.75,Math.min(1.1,T/40)),f1=12*k,bh=22*k;
    cx.font='bold '+f1+'px "Jua","Noto Sans KR",sans-serif';const bw=cx.measureText(nm).width+14*k,bx=q.x-bw/2;
    if(!it.me&&T<54){const z0=l.cx+l.cy;for(const m of LMR)if(z0<m.z&&bx<m.x1-m.mx&&bx+bw>m.x0+m.mx&&q.y<m.y1&&q.y+bh>m.y0)return;for(let j=0;j<PL.length;j++){const o2=PL[j];if(!o2||j===i||o2.l.cx+o2.l.cy<=z0)continue;const b=o2.bb,mx=(b.x1-b.x0)*.2,my=(b.y1-b.y0)*.15;if(bx<b.x1-mx&&bx+bw>b.x0+mx&&q.y<b.y1-my*1.6&&q.y+bh>b.y0+my)return}}
    rr(bx,q.y,bw,bh,8*k,it.me?'#ffc94a':'rgba(255,255,255,.9)');tx(nm,q.x,q.y+bh/2,f1,'#5a3a22','center',it.me?'#ffc94a':'#fff');
    if(it.me){const p=Q(r.Wd/2,r.D/2,r.h);em('📍',p.x,p.y-20-Math.abs(Math.sin(t*3))*5,24)}})}})});
/* 🐾 가게 앞 줄: 등급이 높을수록 길게 (요즘 장사하는 가게만) */
 if(T>=30)all.forEach((it,i)=>{const pl=PL[i];if(!pl||!pl.Q||!(it.me||!it.row||NOW-(it.row.t||0)<2592e5))return;const l=pl.l,g=it.d.g|0,n=g>=6?3:g>=4?2:g>=2?1:0,A3=o.an||['🐱','🐰','🐻','🐶'];if(!vis(l.cx,l.cy,60))return;
  for(let k=0;k<n;k++){const gx=l.o==='F'?l.a0+l.L*.42+k*.78:l.fx+.42,gy=l.o==='F'?l.fx+.42:l.a0-l.L*.42-k*.78;D.push({z:gx+gy+.25,f:()=>{const q=P(gx,gy),sz=T*.58;cx.fillStyle='rgba(0,0,0,.14)';cx.beginPath();cx.ellipse(q.x,q.y,sz*.3,sz*.12,0,0,7);cx.fill();animal(A3[(i*7+k*5)%A3.length],q.x,q.y-sz*.9-Math.abs(Math.sin(t*2.2+k*1.3+i))*sz*.06,sz,{t,ph:i+k*2.1,mood:'h'})}})}});
 const xm2=window.XMAS&&XMAS();/* 공원 (멀리서 볼 땐 작은 꽃은 생략) */PARK.forEach(p=>(T<30&&p.s<.8)||!vis(p.x,p.y,T*1.5)||(tw&&p.bk&&p.bk<=tw.lv+1)||D.push({z:p.x+p.y,f:()=>{const q=P(p.x,p.y);if(q.x<-60||q.x>W+60||q.y<-60||q.y>860)return;cx.fillStyle='rgba(0,0,0,.12)';cx.beginPath();cx.ellipse(q.x,q.y,T*.45*p.s,T*.18*p.s,0,0,7);cx.fill(); if(NT===2&&(p.e==='🏮'||p.e==='🎪'))glow(q.x,q.y-T*.5*p.s,T*1.1*p.s,.55);(NT===2&&p.e!=='🏮'?emN:em)(xm2&&p.e==='🌳'?'🎄':xm2&&p.e==='🌷'?'⛄':p.e,q.x,q.y-T*.5*p.s,T*1.05*p.s)}}));
 /* 가로등 (사거리 모퉁이) */for(let j=0;j<NB;j++)for(let i=0;i<NB;i++){const x=i*(BX+RB_)+BX-.35,y=j*(BY+RB_)+BY-.35;if(!vis(x,y))continue;D.push({z:x+y,f:()=>{const q=P(x,y),LI=skImg('img/vil/lamp.webp?v=1');if(LI){const h=T*1.75,w=h*LI.naturalWidth/LI.naturalHeight;if(NT){glow(q.x,q.y,T*1.5,NT===2?.42:.18);glow(q.x,q.y-h*.82,T*.9,NT===2?.85:.4)}cx.drawImage(LI,q.x-w/2,q.y-h*.97,w,h);return}cx.strokeStyle='#4a4a52';cx.lineWidth=Math.max(2,T*.07);cx.beginPath();cx.moveTo(q.x,q.y);cx.lineTo(q.x,q.y-T*1.4);cx.stroke();cx.fillStyle=o.night?'#ffe680':'#fff6c0';cx.beginPath();cx.arc(q.x,q.y-T*1.45,T*.14,0,7);cx.fill();cx.strokeStyle=OL;cx.lineWidth=1;cx.stroke()}})}
 /* 🏫🚉🌳🌙 랜드마크 · 👑 시계탑 */
 blocks.forEach(b=>{const k=b.lm||(b.z==='prime'?'tower':null);if(!k)return;const gx=k==='tower'?b.x+4.6:b.x+BX/2,gy=k==='tower'?b.y+3.6:b.y+BY/2;
  if(!vis(gx,gy,T*9))return;const wd=T*({tower:5.6,park:9.4,school:8.4,station:9.2,night:9}[k]);
  D.push({z:k==='tower'?gx+gy-1:b.x+b.y+BX+BY-2,f:()=>{const im=skImg('img/town/'+k+'.webp'),q=P(gx,gy);if(!im)return;const tr=trim(im),h=wd*tr.h/tr.w,top=q.y+wd*.26-h;cx.drawImage(art2(im,NT===2,2,0),tr.x,tr.y,tr.w,tr.h,q.x-wd/2,top,wd,h);if(NT===2)glow(q.x,q.y-h*.25,wd*.42,.35);LMR.push({z:k==='tower'?gx+gy-1:b.x+b.y+BX+BY-2,x0:q.x-wd/2,x1:q.x+wd/2,mx:wd*.12,y0:top+h*.08,y1:top+h*.85});
   lab.push(()=>{const nm=ZN[b.z],k2=Math.max(.8,Math.min(1.15,T/40)),f1=14*k2,bh=26*k2;cx.font='bold '+f1+'px "Jua","Noto Sans KR",sans-serif';const bw=cx.measureText(nm).width+20*k2,y=top-bh*.2;rr(q.x-bw/2,y,bw,bh,bh/2,'rgba(255,248,230,.95)');cx.strokeStyle='#c8a070';cx.lineWidth=2;cx.beginPath();cx.roundRect(q.x-bw/2,y,bw,bh,bh/2);cx.stroke();tx(nm,q.x,y+bh/2,f1,'#5a3a22','center','#fff8e6');hits.push({zone:b.z,x0:q.x-bw/2,x1:q.x+bw/2,y0:y,y1:y+bh})});
   hits.push({zone:b.z,z:b.x+b.y+BX+BY-2,x0:q.x-wd*.4,x1:q.x+wd*.4,y0:top+h*.1,y1:q.y+h*.2})}})});
/* 🏗️ 함께 짓는 건물: 다 지은 것은 그대로, 짓는 중인 것은 아래에서부터 진한 만큼이 지금까지 모은 만큼 */
 if(tw)TWN.forEach((q,n)=>{if(n>tw.lv)return;const b=blocks[q[1]*NB+q[0]],gx=b.x+3.7,gy=b.y+3.3,wd=T*q[4],nx=n===tw.lv;if(!vis(gx,gy,T*7))return;D.push({z:gx+gy+1.6,f:()=>{const im=skImg('img/town/w_'+q[2]+'.webp'),c=P(gx,gy);if(!im)return;const tr=trim(im),h=wd*tr.h/tr.w,top=c.y+wd*.24-h,a=art2(im,NT===2,2,0);
   if(!nx){if(NT)glow(c.x,c.y-h*.2,wd*.75,NT===2?.55:.2);cx.drawImage(a,tr.x,tr.y,tr.w,tr.h,c.x-wd/2,top,wd,h);if(NT===2)for(let i=0;i<7;i++){const u=m2(t*.5+i*.37,1),x=c.x+wd*(((i*37)%80)/100-.4),y=top+h*(.12+((i*53)%60)/100);cx.globalAlpha=Math.max(0,Math.sin(u*Math.PI))*.9;em('✨',x,y,Math.max(8,T*.24));cx.globalAlpha=1}}
   else{const p=Math.max(.06,Math.min(1,tw.p)),cut=tr.h*(1-p);cx.globalAlpha=.24;cx.drawImage(a,tr.x,tr.y,tr.w,tr.h,c.x-wd/2,top,wd,h);cx.globalAlpha=1;cx.drawImage(a,tr.x,tr.y+cut,tr.w,tr.h-cut,c.x-wd/2,top+h*(1-p),wd,h*p);cx.setLineDash([6,5]);cx.strokeStyle='#ffcf5a';cx.lineWidth=2;cx.beginPath();cx.moveTo(c.x-wd*.42,top+h*(1-p));cx.lineTo(c.x+wd*.42,top+h*(1-p));cx.stroke();cx.setLineDash([])}
   lab.push(()=>{const nm=nx?'🏗️ '+q[3]+' '+Math.floor(tw.p*100)+'%':q[3],k2=Math.max(.8,Math.min(1.15,T/40)),f1=14*k2,bh=26*k2;cx.font='bold '+f1+'px "Jua","Noto Sans KR",sans-serif';const bw=cx.measureText(nm).width+20*k2,y=top-bh*.6;rr(c.x-bw/2,y,bw,bh,bh/2,nx?'#ffe9a8':'rgba(255,248,230,.95)');tx(nm,c.x,y+bh/2,f1,'#5a3a22','center',nx?'#ffe9a8':'#fff8e6');hits.push({town:n+1,x0:c.x-bw/2,x1:c.x+bw/2,y0:y,y1:y+bh})});
   hits.push({town:n+1,z:gx+gy+1.6,x0:c.x-wd*.38,x1:c.x+wd*.38,y0:top,y1:c.y+wd*.2})}})});
 /* 멀리서 볼 때 구역 이름 (상가 거리·골목) */if(T<34)for(const zk of['mall','alley','night']){const a=ZAN[zk],gx=a[0]*(BX+RB_)+BX/2,gy=a[1]*(BY+RB_)+BY/2;if(!vis(gx,gy))continue;lab.push(()=>{const q=P(gx,gy),nm=ZN[zk],f1=15,bh=28;cx.font='bold '+f1+'px "Jua","Noto Sans KR",sans-serif';const bw=cx.measureText(nm).width+22;rr(q.x-bw/2,q.y-bh,bw,bh,bh/2,'rgba(255,248,230,.92)');tx(nm,q.x,q.y-bh/2,f1,'#5a3a22','center','#fff8e6');hits.push({zone:zk,x0:q.x-bw/2,x1:q.x+bw/2,y0:q.y-bh,y1:q.y})})}
 /* 🚗 차 */for(const c of cars){c.p+=c.v*(o.dt||0);const mx=c.hz?TX:TY;if(c.p<-4)c.p=mx+3;if(c.p>mx+4)c.p=-3;const gx=c.hz?c.p:c.line,gy=c.hz?c.line:c.p;if(!vis(gx,gy,40))continue;
  D.push({z:gx+gy+.2,f:()=>{const q=P(gx,gy),sz=T*.85;cx.fillStyle='rgba(0,0,0,.15)';cx.beginPath();cx.ellipse(q.x,q.y+sz*.05,sz*.42,sz*.14,0,0,7);cx.fill();const right=c.hz?c.v>0:c.v<0;cx.save();if(right){cx.translate(q.x*2,0);cx.scale(-1,1)}if(NT===2)glow(q.x-sz*.55,q.y-sz*.1,sz*.5,.6);emN(c.e,q.x,q.y-sz*.32,sz);cx.restore()}})}
 /* 걷는 손님 */const AN=o.an||['🐱','🐰','🐻','🐶'],dt=o.dt||0;for(const wk of T<28?[]:walkers){wk.p+=wk.v*dt;const mx=wk.hz?TX:TY;if(wk.p<-3)wk.p=mx+2;if(wk.p>mx+3)wk.p=-2;if(!wk.an)wk.an=AN[Math.floor(Math.random()*AN.length)];
  const gx=wk.hz?wk.p:wk.line,gy=wk.hz?wk.line:wk.p;D.push({z:gx+gy+.3,f:()=>{const q=P(gx,gy),sz=T*.6;if(q.x<-40||q.x>W+40||q.y<-40||q.y>860)return;cx.fillStyle='rgba(0,0,0,.14)';cx.beginPath();cx.ellipse(q.x,q.y,sz*.3,sz*.12,0,0,7);cx.fill();
   const left=wk.hz?wk.v<0:wk.v>0;cx.save();if(left){cx.translate(q.x*2,0);cx.scale(-1,1)}animal(wk.an,q.x,q.y-sz*.9,sz,{walk:t*10+wk.ph,t,ph:wk.ph});cx.restore()}})}
 D.sort((a,b)=>a.z-b.z).forEach(q=>q.f());if(NT===1){cx.fillStyle='rgba(255,140,80,.12)';cx.fillRect(0,0,W,VH())}lab.forEach(f=>f());
 if(xm2&&window.SNOW)SNOW(cx,t,0,VH(),70);if(NT===2&&window.NY&&NY())FIREWORK(cx,t,130,340);
 return{hits}}
/* 꾸미기 미리보기: 내 건물 하나를 크게 */
function preview(t,d,top,bottom){NT=0;/* 크기는 외관이 정해요 */if(SR(d)>4)d=Object.assign({},d,{room:11,r5:1});NOSNOW=1;try{preview0(t,d,top,bottom)}finally{NOSNOW=0}}
function preview0(t,d,top,bottom){const g=cx.createLinearGradient(0,top,0,bottom);g.addColorStop(0,'#9fd8ff');g.addColorStop(1,'#fff1d6');cx.fillStyle=g;cx.fillRect(0,top,W,bottom-top);
 const sv={T,OX,OY},zz=SZ(d),S=zz?{w:zz,d:zz,fl:1}:size(RM(d));T=zz?Math.min(70,(bottom-top-70)/(zz*1.34),330/(zz+.3)):Math.min(70,(bottom-top-60)/((RM(d)<=4?1.9:1.45+1.1*(S.fl-1))+1.2+S.d*.25+.9),300/((S.w+S.d)/2+.6));
 OX=225-((S.w/2)+(S.d/2))*T/2;OY=bottom-70-(S.w/2)*T/4;
 const G=(y0,y1,c)=>poly([P(-3,y0),P(S.w+3,y0),P(S.w+3,y1),P(-3,y1)],c);G(-S.d-2,0,'#cfe6b4');G(0,1.1,'#e4d8c2');G(1.1,4,'#8f8a85');
 /* ✨ 주변 효과 미리보기 (건물 상자는 지난 그림에서) */const fk=window.SFX?d.fx|0:0;if(fk&&pvB)SFX.draw(cx,t,fk,pvB,{n:11});const Q=mk('F',0,0),r=bldg(Q,'F',d,t);{const pts=[Q(-.3,-.4),Q(r.Wd+.3,-.4),Q(r.Wd,r.D,r.h),Q(0,r.D,r.h),Q(0,0,r.h),Q(r.Wd,0,r.h)],x0=Math.min(...pts.map(p=>p.x)),x1=Math.max(...pts.map(p=>p.x)),y0=Math.min(...pts.map(p=>p.y)),y1=Math.max(...pts.map(p=>p.y));pvB={x:(x0+x1)/2,base:y1-(y1-y0)*.1,h:(y1-y0)*.85,w:x1-x0}}if(fk)SFX.draw(cx,t,fk,pvB,{front:true,n:11});T=sv.T;OX=sv.OX;OY=sv.OY}
let pvB=null;
/* 누른 곳: 황금 붕어빵 먼저 → 그다음 그 점을 덮는 것 중 가장 앞(z 큰 것, 이름표는 맨 앞). 빈 땅은 칸 모양 안쪽만 */
const hull=P0=>{const p=P0.slice().sort((a,b)=>a.x-b.x||a.y-b.y),cr=(o,a,b)=>(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x),L=[],U=[];for(const q of p){while(L.length>1&&cr(L[L.length-2],L[L.length-1],q)<=0)L.pop();L.push(q)}for(const q of p.reverse()){while(U.length>1&&cr(U[U.length-2],U[U.length-1],q)<=0)U.pop();U.push(q)}return L.slice(0,-1).concat(U.slice(0,-1))};
const inPoly=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){if((p[i].y>y)!==(p[j].y>y)&&x<(p[j].x-p[i].x)*(y-p[i].y)/(p[j].y-p[i].y)+p[i].x)c=!c}return c};
function hit(hits,x,y){for(const q of hits)if(q.gold&&x>=q.x0&&x<=q.x1&&y>=q.y0&&y<=q.y1)return q;let best=null,bz=-1e9,xr=null;
 for(const q of hits){if(!(x>=q.x0&&x<=q.x1&&y>=q.y0&&y<=q.y1))continue;if(q.poly&&!inPoly(q.poly,x,y))continue;if(q.xr){xr=xr||q;continue}const z=q.z==null?1e9:q.z;if(z>=bz){bz=z;best=q}}return best||xr}
return{TWN,SK,size,LOTS,LID,ORD,ALLEY,ZN,centerTown,centerZone,scene,preview,center,drag,zoom,hit,get T(){return T}}};
if(typeof module!=='undefined')module.exports=STREET;
