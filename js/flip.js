/* 🐟 붕어빵 뒤집기 (12/31): 60초, 틀 9개. 고리가 초록일 때 톡 = 1마리. 10번(그다음 20·30·40번) 잇달아 성공하면 4초 동안 황금 타임(다 익어 있음) */
(()=>{
const $=k=>document.getElementById(k),cv=$('c'),cx=cv.getContext('2d'),W=450;let H=800;
const TIME=60,FEVT=4;/* 12/31 사용자 '나중에 빨라지니까 10마리를 너무 금방 채워' → 황금 타임까지 10 · 20 · 30 · 40콤보로 점점 늘어요 */const need=()=>Math.min(40,10+fvN*10);
const KEY='bpFlip';/* b2 = 12/31 새 점수 방식 뒤 최고 · w,ws = 이번 주 번호와 그 주 최고 · nk = 순위 이름 */let sv={b2:0,n:0,w:0,ws:0,sent:0,nk:''};try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&typeof v==='object')sv={b2:v.b2|0,n:v.b2?v.n|0:0,w:v.w|0,ws:v.ws|0,sent:v.sent|0,nk:typeof v.nk==='string'?v.nk.slice(0,10):''}}catch(e){}
if(!sv.nk)for(const k of ['bungeoppang2Pub1','bpShopPubV1']){try{const q=JSON.parse(localStorage.getItem(k)||'null'),t=q&&typeof q.nick==='string'?q.nick.trim().slice(0,10):'';if(t){sv.nk=t;break}}catch(e){}}
const WK=()=>Math.floor((Math.floor((Date.now()+324e5)/864e5)+3)/7);if(sv.w!==WK()){sv.w=WK();sv.ws=0;sv.sent=0}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(sv))}catch(e){}};
/* 🏪 가게가 있거나 게임 안(챌린지 화면)에서 왔으면: ← 버튼 + '가게로 돌아가기' */let IN=false,OWN=false;try{IN=/[?&]in=1/.test(location.search);const q=JSON.parse(localStorage.getItem('bpShopPubV1')||'null');OWN=!!(q&&q.name)}catch(e){}
const HOME=OWN?'shop.html':IN?'./?stay=1':'./';
/* 친구가 보낸 점수 (숫자만) */
let fr=0;try{fr=Math.max(0,Math.min(3000,parseInt(new URLSearchParams(location.search).get('s'),10)||0))}catch(e){}
const IM={};let left=0;for(const k of ['bg','fish','fish_raw','fish_burn','fish_gold','bag','cat','cat_yay','cat_cry']){const i=new Image();left++;i.onload=i.onerror=()=>{left--;base=null};i.src='img/flip/'+k+'.webp?v=1';IM[k]=i}
const ok=i=>i&&i.complete&&i.naturalWidth;
/* ---------- 화면 맞추기 ---------- */
let S=1,base=null;
function fit(){const vv=window.visualViewport,w=document.body.clientWidth,h=vv?Math.min(document.body.clientHeight,Math.round(vv.height)):document.body.clientHeight;H=Math.round(Math.max(800,Math.min(1010,h*W/w)));S=Math.min(w/W,h/H);const b=$('box');b.style.height=H+'px';b.style.transform='translate('+(w-W*S)/2+'px,'+(h-H*S)/2+'px) scale('+S+')';
 const d=Math.min(2.5,Math.max(1,(window.devicePixelRatio||1)*S));cv.width=Math.round(W*d);cv.height=Math.round(H*d);cv._d=d;base=null}
addEventListener('resize',fit);try{visualViewport.addEventListener('resize',fit)}catch(e){}[200,900].forEach(t=>setTimeout(fit,t));
/* ---------- 판 배치 ---------- */
const GY=()=>300+(H-800)*.42,CW=136,CH=124,PX=(W-CW*3)/2;const cell=i=>({x:PX+CW*(i%3)+CW/2,y:GY()+CH*Math.floor(i/3)+CH/2});
const BAG=()=>({x:W/2,y:H-52});
function mkBase(){const d=cv._d||1,c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const g=c.getContext('2d');g.scale(d,d);
 if(ok(IM.bg)){const s=W/900;/* 위 장면은 그대로, 나무 판만 화면 길이에 맞춰 늘려요 */g.drawImage(IM.bg,0,0,900,600,0,0,W,600*s);g.drawImage(IM.bg,0,600,900,1300,0,600*s,W,H-600*s)}else{g.fillStyle='#8a5a34';g.fillRect(0,0,W,H)}
 const y0=GY()-14,h=CH*3+28,x0=PX-14,w=CW*3+28,rr=(x,y,w,h,r,f)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=f;g.fill()};
 rr(x0+2,y0+12,w-4,h,28,'rgba(30,14,4,.45)');rr(x0,y0,w,h,26,'#23212b');const lg=g.createLinearGradient(0,y0,0,y0+h);lg.addColorStop(0,'#5a5666');lg.addColorStop(1,'#35323e');rr(x0+4,y0+3,w-8,h-10,23,lg);
 let sh=null;if(ok(IM.fish)){sh=document.createElement('canvas');sh.width=300;sh.height=176;const q=sh.getContext('2d');q.drawImage(IM.fish,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#1d1b24';q.fillRect(0,0,300,176)}
 for(let i=0;i<9;i++){const p=cell(i);const r=g.createLinearGradient(0,p.y-56,0,p.y+56);r.addColorStop(0,'#2c2a35');r.addColorStop(1,'#46424f');rr(p.x-62,p.y-56,124,112,22,r);if(sh)g.drawImage(sh,p.x-58,p.y-34,116,68)}
 return c}
/* ---------- 놀이 ---------- */
let mode='st',T=0,C=[],n=0,cb=0,mx=0,miss=0,fv=0,fvN=0,fx=[],fly=[],sk=0,cat='cat',catT=0,cd=0,bagP=0,tm=0,lastS=99,now=0,seed=0;
let lastC=-1;let CK=[3.6,2,.1,1.2];const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>v<a?a:v>b?b:v;
const cook=()=>lerp(CK[0],CK[1],cl((lv-2)/7,0,1)),G0=.64,G1=1,P0=.78,P1=.9;/* 고리 64%부터 초록, 다 차면 타요. 금색(78~90%)에서 누르면 '딱!' 2배 */
/* 12/31 사용자 '잘하는 사람이랑 못하는 사람이랑 격차가 생기기 어려운 구조' → ① 금색 칸 = 2배 ② 안 틀리고 이어가면(st) 한 번에 2 → 3 → 4 → 5배, 한 번이라도 틀리면 1배부터 */
let st=0,pf=0;const MU=[15,30,50,75],mul=()=>1+MU.filter(x=>st>=x).length;
/* 한 번에 굽는 수: 3칸에서 시작해 잘하면 늘고(최대 9) 태우면 줄어요 → 누구나 바쁘지만 정신없진 않게 */let lv=3,sp=0;const act=()=>Math.floor(lv);
function put(c,d){c.st='wait';c.w=d;c.T=cook(tm)*(.88+Math.random()*.28);c.t=0}
function start(){mode='cd';cd=3.2;n=cb=mx=miss=fvN=st=pf=0;fv=0;lv=3;tm=0;fx=[];fly=[];sk=0;lastS=99;cat='cat';C=[];for(let i=0;i<9;i++)C.push({i,st:'off',t:0,T:2,w:0});$('st').classList.remove('on');$('en').classList.remove('on');$('mu').classList.add('on');$('bk').classList.remove('on');AUDIO.music('bake');AUDIO.sfx('ui')}
const say=(x,y,t,c,s,d)=>fx.push({k:'t',x,y,t,c,s:s||26,l:0,d:d||.75});
function spark(x,y,m,cols,v){for(let i=0;i<m;i++){const a=Math.random()*6.28,q=(v||150)*(.4+Math.random()*.8);fx.push({k:'p',x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q-60,c:cols[i%cols.length],r:2.5+Math.random()*3.5,l:0,d:.45+Math.random()*.3})}}
function good(c){const p=cell(c.i),f=fv>0,q0=c.t/c.T,PF=!f&&q0>=P0&&q0<=P1,m0=mul();if(!f){st++;if(PF)pf++}const m=mul(),add=m*(PF?2:1);n+=add;if(m>m0){say(W/2,GY()+CH*1.5,'이제부터 '+m+'배!','#ffd24a',46,1.3);AUDIO.sfx('win');sk=.2}fly.push({x:p.x,y:p.y,t:0,g:f});if(f)put(c,.1);else{c.st='off';lv=Math.min(9,lv+CK[2]*(PF?1.3:.8));sp=Math.max(sp,.12)}
 if(f){AUDIO.sfx('coin',{combo:n%14});spark(p.x,p.y,7,['#ffe36a','#fff','#ffb340'],170)}
 else{cb++;mx=Math.max(mx,st);AUDIO.sfx('flip');AUDIO.sfx('cnote',{n:cb});spark(p.x,p.y,8,['#8df08a','#fff','#ffe36a']);say(p.x,p.y-46,(PF?'딱! ':'')+'+'+add,PF?'#ffd24a':'#fff',PF?34:26);if(PF)spark(p.x,p.y,8,['#ffd24a','#fff2a8','#fff'],210);
  if(cb>=need()){cb=0;fv=FEVT;fvN++;AUDIO.sfx('fanfare');AUDIO.vib(60);sk=.35;cat='cat_yay';catT=FEVT;for(const q of C){q.st='cook';q.t=0;q.w=0}}}
 AUDIO.vib(12);if(catT<=0){cat='cat_yay';catT=.45}}
function bad(c,early){const p=cell(c.i);miss++;if(st>=MU[0])say(W/2,GY()+CH*1.5,'다시 1배…','#ffb0a0',38,1.1);st=0;cb=early?0:Math.max(0,cb-3);/* 태우면 콤보 3만 깎여요 */AUDIO.sfx(early?'no':'burn');AUDIO.vib(35);sk=.22;cat='cat_cry';catT=.8;say(p.x,p.y-46,early?'아직!':'탔다!',early?'#ffe9b8':'#ff8a70');
 if(early){c.st='pale';c.w=.45}else{c.st='burn';c.w=.75;lv=Math.max(2,lv-CK[3])}}
function hit(x,y){if(mode!=='play')return;let b=null,bd=1e9;for(const c of C){const p=cell(c.i),dx=Math.abs(x-p.x),dy=Math.abs(y-p.y);if(dx>CW/2+8||dy>CH/2+8)continue;const d=dx+dy;if(d<bd){bd=d;b=c}}
 if(!b||b.st!=='cook')return;if(fv>0){good(b);return}const q=b.t/b.T;if(q>=G0-.025)good(b);else if(q>.12)bad(b,true)}
function step(dt){now+=dt;if(catT>0&&(catT-=dt)<=0)cat='cat';sk=Math.max(0,sk-dt);bagP=Math.max(0,bagP-dt*5);
 for(const f of fx){f.l+=dt;if(f.k==='p'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=420*dt}}fx=fx.filter(f=>f.l<f.d);for(const f of fly){f.t+=dt/.5;if(f.t>=1)bagP=1}fly=fly.filter(f=>f.t<1);
 if(mode==='cd'){const a=Math.ceil(cd);cd-=dt;if(Math.ceil(cd)!==a&&cd>0)AUDIO.sfx('ready');if(cd<=0){mode='play';AUDIO.sfx('win');sp=0}return}
 if(mode!=='play')return;
 tm+=dt;const L=Math.ceil(TIME-tm);if(L<=5&&L<lastS&&L>0)AUDIO.sfx('ready');lastS=L;if(tm>=TIME){over();return}
 if(fv>0&&(fv-=dt)<=0){fv=0;for(const c of C)c.st='off';sp=.2}
 sp-=dt;if(!(fv>0)&&sp<=0){const E=C.filter(c=>c.st==='off'&&c.i!==lastC);if(E.length&&C.filter(c=>c.st==='cook'||c.st==='wait').length<act()){const c=E[Math.floor(Math.random()*E.length)];lastC=c.i;put(c,0);sp=.2}}
 for(const c of C){if(c.st==='wait'){c.w-=dt;if(c.w<=0){c.st='cook';c.t=0;c.gz=0}}else if(c.st==='pale'||c.st==='burn'){c.w-=dt;if(c.w<=0)c.st='off'}
  else if(c.st==='cook'&&!(fv>0)){c.t+=dt;if(c.t>=c.T)bad(c,false)}}}
/* ---------- 그리기 ---------- */
const tx=(t,x,y,s,c,o,al)=>{cx.font='400 '+s+'px Jua,"Noto Sans KR",sans-serif';cx.textAlign=al||'center';cx.textBaseline='middle';cx.lineJoin='round';if(o){cx.strokeStyle=o;cx.lineWidth=s*.24;cx.strokeText(t,x,y)}cx.fillStyle=c;cx.fillText(t,x,y)};
const pic=(k,x,y,w,a)=>{const i=IM[k];if(!ok(i))return;const h=w*i.naturalHeight/i.naturalWidth;if(a!=null)cx.globalAlpha=a;cx.drawImage(i,x-w/2,y-h/2,w,h);cx.globalAlpha=1};
function ring(p,q,g){const r=57;cx.lineCap='round';const arc=(a,b,c,w)=>{cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.arc(p.x,p.y,r,-Math.PI/2+a*6.283,-Math.PI/2+b*6.283);cx.stroke()};
 arc(0,1,'rgba(12,10,18,.72)',11);arc(G0+.015,.995,'rgba(110,230,120,.38)',8);cx.lineCap='butt';arc(P0,P1,'rgba(255,210,74,.95)',9);cx.lineCap='round';if(q>.01)arc(0,Math.min(q,.999),g?(q>=P0&&q<=P1?'#ffd24a':'#6af07a'):'#ffb060',8)}
function draw(){if(!base)base=mkBase();const d=cv._d;cx.setTransform(1,0,0,1,0,0);cx.drawImage(base,0,0);const sx=sk>0?Math.sin(now*70)*7*sk*3:0;cx.setTransform(d,0,0,d,sx*d,0);
 /* 눈 */cx.fillStyle='#fff';for(let i=0;i<16;i++){const x=70+((i*61+Math.sin(now+i)*9)%312),y=100+((now*(16+i%5*5)+i*37)%180);cx.globalAlpha=.55;cx.beginPath();cx.arc(x,y,1.5+(i%3)*.5,0,7);cx.fill()}cx.globalAlpha=1;
 const G=GY(),F=fv>0;
 /* 고양이 */const cw=cat==='cat'?172:cat==='cat_yay'?160:136,bob=cat==='cat_yay'?-Math.abs(Math.sin(now*11))*12:Math.sin(now*2.4)*2.5,im=IM[cat];if(mode!=='st'&&ok(im)){const h=cw*im.naturalHeight/im.naturalWidth;cx.save();cx.beginPath();cx.rect(0,0,W,G-13);cx.clip();cx.drawImage(im,W/2-cw/2-(cat==='cat'?14:0),G-10-h+bob+16,cw,h);cx.restore()}
 if(F){const a=.32+.12*Math.sin(now*14),g=cx.createRadialGradient(W/2,G+CH*1.5,60,W/2,G+CH*1.5,330);g.addColorStop(0,'rgba(255,214,80,'+a+')');g.addColorStop(1,'rgba(255,190,40,0)');cx.fillStyle=g;cx.fillRect(0,G-160,W,H)}
 for(const c of C){if(c.st==='off')continue;const p=cell(c.i);
  if(c.st==='cook'){const q=F?.8:c.t/c.T,g=q>=G0,j=g?1+.05*Math.sin(now*16+c.i):1;if(!F)ring(p,q,g);
   if(g&&!F){cx.globalAlpha=.32+.16*Math.sin(now*16);cx.fillStyle=q>=P0&&q<=P1?'#ffd84a':'#8dff9a';cx.beginPath();cx.arc(p.x,p.y,52,0,7);cx.fill();cx.globalAlpha=1}
   if(F){pic('fish_gold',p.x,p.y+Math.sin(now*12+c.i)*3,112)}else{const u=cl(c.t/.16,0,1);cx.save();cx.translate(p.x,p.y);cx.scale(j*(.6+.4*u),j*(.6+.4*u));cx.translate(-p.x,-p.y);pic('fish_raw',p.x,p.y,102);if(q>.1)pic('fish',p.x,p.y,102,cl((q-.1)/(G0-.12),0,1));if(q>.86)pic('fish_burn',p.x,p.y,102,cl((q-.86)/.3,0,.5));cx.restore()}
   if(!F&&q>.15&&q<1){cx.fillStyle='#fff';for(let k=0;k<2;k++){const e=(now*.8+k*.5+c.i*.3)%1;cx.globalAlpha=.3*(1-e);cx.beginPath();cx.arc(p.x-14+k*28+Math.sin(now*3+k)*4,p.y-26-e*26,4+e*6,0,7);cx.fill()}cx.globalAlpha=1}}
  else if(c.st==='pale'){pic('fish_raw',p.x,p.y+(.45-c.w)*20,102,cl(c.w/.45,0,1))}
  else if(c.st==='burn'){pic('fish_burn',p.x,p.y,102,cl(c.w/.3,0,1));cx.fillStyle='#4a4450';for(let k=0;k<4;k++){const e=(1-c.w/.75+k*.18)%1;cx.globalAlpha=.5*(1-e);cx.beginPath();cx.arc(p.x-24+k*16,p.y-18-e*46,9+e*10,0,7);cx.fill()}cx.globalAlpha=1}}
 /* 봉투와 날아가는 붕어빵 */const B=BAG();if(mode!=='st'){const k=1+.1*bagP;if(n>0){pic('fish',B.x-14,B.y-50,58);if(n>1)pic('fish',B.x+16,B.y-46,54)}pic('bag',B.x,B.y+14,92*k)}
 for(const f of fly){const u=f.t,x=lerp(f.x,B.x,u*u),y=lerp(f.y,B.y-30,u*u)-Math.sin(Math.min(1,u*1.25)*Math.PI)*78,s=lerp(112,56,u*u),i=IM[f.g?'fish_gold':'fish'];if(!ok(i))continue;const h=s*i.naturalHeight/i.naturalWidth;cx.save();cx.translate(x,y);cx.rotate(u*u*1.2);cx.scale(1,Math.cos(Math.min(1,u*1.5)*Math.PI*2));cx.drawImage(i,-s/2,-h/2,s,h);cx.restore()}
 /* 콤보 게이지 */if(mode==='play'||mode==='cd'){const y=H-46,w=128;for(const [x,t] of [[14,'콤보'],[W-14-w,'']]){if(!t)continue;cx.fillStyle='rgba(40,26,14,.72)';cx.beginPath();cx.roundRect(x,y-26,w,52,18);cx.fill();const q=F?fv/FEVT:cb/need();tx(F?'황금 타임':'콤보 '+cb+' / '+need(),x+w/2,y-10,17,F?'#ffe36a':'#fff6e2');cx.fillStyle='rgba(255,255,255,.2)';cx.beginPath();cx.roundRect(x+11,y+4,w-22,13,6.5);cx.fill();if(q>.02){cx.fillStyle=F?'#ffe36a':'#8df08a';cx.beginPath();cx.roundRect(x+11,y+4,Math.max(13,(w-22)*Math.min(1,q)),13,6.5);cx.fill()}}
  cx.fillStyle='rgba(40,26,14,.72)';cx.beginPath();cx.roundRect(W-14-w,y-26,w,52,18);cx.fill();tx(F?'황금 타임!':need()-cb+'번 더 하면',W-14-w/2,y-9,17,F?'#ffe36a':'#fff6e2');tx(F?'막 눌러요!':'황금 타임',W-14-w/2,y+12,17,F?'#fff6e2':'#ffd24a')}
 for(const f of fx){const u=f.l/f.d;cx.globalAlpha=1-u*u;if(f.k==='p'){cx.fillStyle=f.c;cx.beginPath();cx.arc(f.x,f.y,f.r*(1-u*.6),0,7);cx.fill()}else tx(f.t,f.x,f.y-u*30,f.s*(u<.15?.7+u*2:1),f.c,'#4a2410')}cx.globalAlpha=1;
 /* 위쪽 점수·시간 */if(mode!=='st'){const L=Math.max(0,TIME-tm),lo=L<=10&&mode==='play';cx.fillStyle='rgba(40,26,14,.78)';cx.beginPath();cx.roundRect(12,12,122,60,20);cx.fill();tx(String(Math.ceil(L)),62,43,40,lo?(Math.sin(now*12)>0?'#ff7a5a':'#ffd24a'):'#fff6e2');tx('초',104,47,20,'#e8d2a8');
  tx(n+'마리',W/2+14,44,(n>999?40:46)+(bagP*8),F?'#ffe36a':'#fff','#5a2f12');/* 지금 몇 배인지 + 다음 배까지 */if(mode==='play'){const m=mul(),nx=MU[m-1];cx.fillStyle=m>1?['','','#3f9a5a','#d9822a','#d1453a','#8a3fc0'][m]:'rgba(40,26,14,.78)';cx.beginPath();cx.roundRect(12,80,122,52,18);cx.fill();tx(m+'배',42,106,26,'#fff');tx(nx?nx-st+'번 뒤':'최고!',94,97,16,'#fff6e2');tx(nx?(m+1)+'배':'5배',94,117,17,'#ffe36a')}
  if(fr&&mode!=='en'){tx(n>fr?'친구를 이겼어요!':'친구 '+fr+'마리',W/2+14,80,18,n>fr?'#8df08a':'#fff6e2','#3a2410')}
  if(mode==='cd'&&cd>0){const a=Math.ceil(cd-.2),u=(cd-.2)-Math.floor(cd-.2);cx.fillStyle='rgba(24,22,48,.35)';cx.fillRect(0,0,W,H);tx(a>=1?String(Math.min(3,a)):'시작!',W/2,G+CH*1.5,110+u*26,'#ffd24a','#5a2f12');tx('초록일 때 톡! 금색이면 2배!',W/2,G+CH*1.5+104,27,'#ffe36a','#3a2410')}}
}
let last=0,ac=0;function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!document.hidden){step(dt);draw()}requestAnimationFrame(loop)}
/* ---------- 끝 ---------- */
const NAME=[[320,'전설의 붕어손'],[230,'붕어빵 장인'],[150,'붕어빵 고수'],[90,'동네 맛집 사장님'],[50,'붕어빵 알바생'],[0,'붕어빵 새싹']],nameOf=v=>NAME.find(q=>v>=q[0])[1];
function over(){mode='en';fv=0;for(const c of C)c.st='off';const nb=n>sv.b2;sv.b2=Math.max(sv.b2,n);sv.n++;if(sv.w!==WK()){sv.w=WK();sv.ws=0;sv.sent=0}sv.ws=Math.max(sv.ws,n);keep();AUDIO.music('menu');AUDIO.sfx(n>=40?'fanfare':'win');cat=n>=40?'cat_yay':'cat';catT=0;stat(IN?'v1':'v0');
 setTimeout(()=>{$('rc').src='img/flip/'+(n<15?'cat_cry':n<40?'cat':'cat_yay')+'.webp?v=1';$('rt').textContent=nameOf(n);const R=[nb&&sv.n>1?'최고 기록이에요!':'내 최고 기록 '+sv.b2+'마리','안 틀리고 '+mx+'번 · 딱! '+pf+'번'];if(fr)R.unshift(n>fr?'친구(' +fr+'마리)를 이겼어요!':n===fr?'친구와 똑같아요!':'친구보다 '+(fr-n)+'마리 모자라요');const RK=document.createElement('div');RK.id='rk';$('rb').innerHTML='';$('rb').appendChild(RK);doRank();R.forEach(t=>{const e=document.createElement('div');e.textContent=t;$('rb').appendChild(e)});
  $('en').classList.add('on');if(IN)$('bk').classList.add('on');setTimeout(pre,900);let k=0;const N=n;(function up(){k=Math.min(N,k+Math.max(1,Math.ceil(N/28)));$('rn').innerHTML=k+'<small>마리</small>';if(k<N)setTimeout(up,28)})()},700)}
/* ---------- 자랑하기: 그림 한 장 + 링크 ---------- */
let toT=0;function toast(t){const e=$('toast');e.textContent=t;e.style.opacity=1;clearTimeout(toT);toT=setTimeout(()=>{e.style.opacity=0},2200)}
function card(v){const c=document.createElement('canvas');c.width=c.height=1080;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,1080);gr.addColorStop(0,'#26335f');gr.addColorStop(1,'#6a4a7a');g.fillStyle=gr;g.fillRect(0,0,1080,1080);g.fillStyle='#fff';let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<70;i++){g.globalAlpha=.25+rnd()*.5;g.beginPath();g.arc(rnd()*1080,rnd()*1080,3+rnd()*6,0,7);g.fill()}g.globalAlpha=1;
 /* 구운 만큼 쌓인 붕어빵 */if(ok(IM.fish)){const m=Math.min(v,210),per=m>130?15:m>60?11:m>24?8:5,w=1180/per,rows=Math.ceil(m/per);for(let i=m-1;i>=0;i--){const q=Math.floor(i/per),k=i%per,x=(k+.5+(q%2?.35:-.1))*1080/per,y=1040-q*w*.3+rnd()*12;g.save();g.translate(x,y);g.rotate((rnd()-.5)*.5);if(rnd()<.5)g.scale(-1,1);g.drawImage(IM.fish,-w/2,-w*.29,w,w*.587);g.restore()}}
 const t=(s,x,y,z,f,o)=>{g.font='400 '+z+'px Jua,"Noto Sans KR",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=o;g.lineWidth=z*.24;g.strokeText(s,x,y);g.fillStyle=f;g.fillText(s,x,y)};
 const im=IM.cat_yay;if(ok(im))g.drawImage(im,390,300,300,300*im.naturalHeight/im.naturalWidth);
 t('나는 1분에',540,84,64,'#fff6e2','#2a1c3a');t(v+'마리!',540,208,170,'#ffd24a','#5a2f12');g.fillStyle='rgba(42,28,58,.86)';g.beginPath();g.roundRect(230,644,620,128,40);g.fill();t(nameOf(v),540,684,50,'#8df08a','#2a1c3a');t('너는 몇 마리? 붕어빵 뒤집기',540,738,36,'#fff6e2','#2a1c3a');return c}
async function copy(t){try{await navigator.clipboard.writeText(t);return true}catch(e){}try{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();const r=document.execCommand('copy');a.remove();return r}catch(e){return false}}
/* 그림은 결과가 뜨자마자 미리 만들어 둬요 (누르면 바로 공유 창) */let shF=null;function pre(){const v=n;try{card(v).toBlob(b=>{if(b)shF={v,f:new File([b],'flip.jpg',{type:'image/jpeg'})}},'image/jpeg',.9)}catch(e){}}
let shB=0;async function share(){if(shB)return;shB=1;try{const v=n,u=location.origin+'/flip?s='+v,txt='나는 1분에 붕어빵 '+v+'마리! 너는 몇 마리?';stat('c0');let f=shF&&shF.v===v?shF.f:null;if(!f)try{const b=await new Promise(r=>card(v).toBlob(r,'image/jpeg',.9));f=new File([b],'flip.jpg',{type:'image/jpeg'})}catch(e){}
  if(navigator.share){try{if(f&&navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'붕어빵 뒤집기',text:txt+'\n'+u});else await navigator.share({title:'붕어빵 뒤집기',text:txt,url:u});return}catch(e){if(e&&e.name==='AbortError')return}}
  toast(await copy(txt+'\n'+u)?'복사했어요! 붙여넣기로 보내세요':'주소창의 주소를 보내 주세요')}finally{shB=0}}
/* ---------- 하루에 몇 명이 했는지 개수만 (v0·v1 한 판 끝 · c0 자랑 · s0 가게로). 로봇·시험은 빼요 ---------- */
let SP=null;const LIVE=location.hostname==='bungeoppang-shop.pages.dev'&&!navigator.webdriver,SRV=()=>window.__flr?Promise.resolve(window.__flr):LIVE?(SP=SP||import('./flstat.js?v=3').catch(e=>{SP=null;throw e})):Promise.reject(0);
const done={};function stat(k){if(done[k]||!LIVE)return Promise.resolve();done[k]=1;return SRV().then(m=>m.put(k)).catch(()=>{})}
/* ---------- 🏆 이번 주 순위 (12/31 사용자 '등수 나오게 하고'): 월요일 0시에 새로. 이름을 적은 사람만 올라가요 ---------- */
let rkT=0;async function doRank(){const my=++rkT,e=$('rk'),set=(t,c)=>{if(my===rkT&&e){e.textContent=t;e.className=c||''}};$('rkb').textContent=sv.nk?'순위 보기':'순위 올리기';if(!sv.ws){set('');return}if(!sv.nk){set('이름을 적으면 순위에 올라가요');return}
 set('순위 확인 중…');try{const m=await SRV();if(sv.ws>sv.sent){const ok=await m.submit(sv.nk,sv.ws);if(ok){sv.sent=sv.ws;keep()}}const r=await m.rank(sv.ws);set('이번 주 '+r.r+'등'+(r.n>1?' · '+Math.max(r.n,r.r)+'명 중':''),'big')}catch(x){set('인터넷이 안 돼서 순위를 못 봤어요')}}
async function board(){AUDIO.sfx('ui');$('bd').classList.add('on');const L=$('bl');L.innerHTML='<p>불러오는 중…</p>';$('bm').textContent=sv.nk?'내 이름: '+sv.nk:'이름 적기';try{const m=await SRV();if(sv.nk&&sv.ws>sv.sent){const ok=await m.submit(sv.nk,sv.ws);if(ok){sv.sent=sv.ws;keep()}}const R=await m.top();L.innerHTML='';if(!R.length){L.innerHTML='<p>아직 아무도 없어요.<br>첫 1등이 되어 보세요!</p>';return}
  R.forEach((r,i)=>{const d=document.createElement('div');d.className='lr'+(r.me?' me':'')+(i<3?' t'+i:'');const a=document.createElement('b'),n=document.createElement('span'),s=document.createElement('i');a.textContent=i+1;n.textContent=r.n;s.textContent=r.sc+'마리';d.append(a,n,s);L.appendChild(d)});const me=L.querySelector('.me');if(me)me.scrollIntoView({block:'center'})}catch(x){L.innerHTML='<p>지금은 순위를 못 불러와요.<br>잠시 뒤에 다시 눌러 주세요.</p>'}}
let nmGo=null;function askName(f){nmGo=f;$('nm').classList.add('on');$('ni').value=sv.nk;$('nh').textContent='순위표에 보일 이름 (10자까지)';setTimeout(()=>$('ni').focus(),60)}
function nameOk(){const t=$('ni').value.replace(/\s+/g,' ').trim().slice(0,10);if(!t){$('nh').textContent='이름을 적어 주세요';return}if(typeof BADW!=='undefined'&&BADW.bad(t)){$('nh').textContent='다른 이름으로 적어 주세요';return}
 if(t!==sv.nk){sv.nk=t;sv.sent=0}keep();$('ni').blur();$('nm').classList.remove('on');const f=nmGo;nmGo=null;if($('en').classList.contains('on'))doRank();if(f)f()}
$('no').onclick=nameOk;$('nx').onclick=()=>{$('ni').blur();$('nm').classList.remove('on')};$('ni').addEventListener('keydown',e=>{if(e.key==='Enter')nameOk()});
$('rkb').onclick=()=>sv.nk?board():askName(board);$('rs').onclick=board;$('bc').onclick=()=>$('bd').classList.remove('on');$('bm').onclick=()=>askName(board);
/* ---------- 버튼 ---------- */
$('go').onclick=start;$('ag').onclick=start;$('sh').onclick=share;if(OWN)$('sp').textContent='가게로 돌아가기';if(IN){$('bk').classList.add('on');$('bk').onclick=()=>{location.href='./?stay=1'}}
$('sp').onclick=()=>{let g=0;const go=()=>{if(g)return;g=1;location.href=HOME};if(OWN||IN){go();return}stat('s0').then(go);setTimeout(go,700)};
const ic=()=>{const a=AUDIO.get(),on=a.mu||a.fx;$('mu').innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#fff6e2" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#fff6e2"/>'+(on?'<path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>':'<path d="M17 9.5l5 5M22 9.5l-5 5"/>')+'</svg>'};
$('mu').onclick=()=>{const a=AUDIO.get(),on=a.mu||a.fx;AUDIO.set('mu',!on);AUDIO.set('fx',!on);ic()};ic();
cv.addEventListener('pointerdown',e=>{e.preventDefault();const r=cv.getBoundingClientRect();hit((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height)});
document.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('gesturestart',e=>e.preventDefault());
/* 다른 앱을 보고 오면 그 판은 처음부터 (시간만 흐르지 않게) */document.addEventListener('visibilitychange',()=>{if(document.hidden&&(mode==='play'||mode==='cd')){mode='st';C=[];fx=[];fly=[];AUDIO.music(null);$('st').classList.add('on');$('mu').classList.remove('on');if(IN)$('bk').classList.add('on')}});
if(fr){$('ch').style.display='block';$('ch').innerHTML='친구 기록 <b>'+fr+'마리</b> · 이겨 볼래?'}if(sv.b2)$('bs').textContent='내 최고 기록 '+sv.b2+'마리';
fit();try{document.fonts.load('40px Jua','붕어빵 뒤집기 마리')}catch(e){}requestAnimationFrame(loop);
window.__flip={get s(){return{mode,n,cb,mx,miss,fv,fvN,tm,C,st,pf,m:mul()}},cell,hit,start,card,step,GY,set:o=>{if(o.tm!=null)tm=o.tm;if(o.n!=null)n=o.n;if(o.mode)mode=o.mode},cook,G0,draw,ck:v=>{CK=v}}
})();
