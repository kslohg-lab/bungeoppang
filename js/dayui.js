/* ===== 하루 장사 — 화면 (12/25). 규칙·계산은 js/day.js =====
   오늘 장사 카드 → 아침 준비 → 장사(낮 → 저녁 결정 → 밤) → 마감 → 다음 날 … 7일마다 신문, 14일에 돌아보기
   내 가게 모습(벽·바닥·가구·직원)은 가게 첫 화면이 적어 준 dayLook을 읽기만 해요. 하늘은 그날 날씨와 시각을 따라요
   손님 한 명 한 명이 계산에 나온 그대로 움직여요 (보이는 것 = 계산한 것) */
(()=>{
const $=id=>document.getElementById(id),D=DAY,F=D.F,U=k=>'img/ui/'+k+'.webp',AN=k=>'img/an_'+k+'.webp',FL=f=>'img/fl/'+F[f].k+'.webp',fmt=n=>Math.round(n).toLocaleString('ko-KR');
const im=(s,c)=>'<img src="'+s+'"'+(c?' class="'+c+'"':'')+' alt="">',nl=s=>s.replace(/\n/g,'<br>'),lerp=(a,b,u)=>a+(b-a)*u,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a);
const WXI={sun:'sun',cloud:'cloud',rain:'rain',snow:'snow',cold:'f_cold'};
const wxI=w=>w==='cloud'?CLOUD:U(WXI[w]);
/* 구름은 그림이 없어서 여기서 그려요 */
const CLOUD='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 72"><path d="M26 60a18 18 0 0 1-2-35.900A24 24 0 0 1 69 20a20 20 0 0 1 3 40z" fill="#dfe7f2" stroke="#5a4636" stroke-width="4.500" stroke-linejoin="round"/><path d="M24 30a14 14 0 0 1 12-7" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>');
/* 하늘에 뜨는 구름: 테두리 없이 폭신하게 (g = 회색 정도) */
const skyC=g=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+g[0]+'"/><stop offset="1" stop-color="'+g[1]+'"/></linearGradient></defs><g fill="url(#a)"><path d="M48 104a31 31 0 0 1-5-61.600A46 46 0 0 1 128 32a38 38 0 0 1 28 72z"/></g><path d="M52 50a30 30 0 0 1 24-22" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="7" stroke-linecap="round"/></svg>');
const SKC={cloud:skyC(['#f4f7fb','#c3cddb']),snow:skyC(['#f7f9fc','#cdd7e4']),rain:skyC(['#b9c4d4','#8794aa'])};
/* ---------- 저장: bpBizDay(장사 기록 · 구글 백업에 같이 들어가요), dayPhoto(신문 사진 · 이 폰에만) ---------- */
const KEY='bpBizDay',PK='dayPhoto';try{localStorage.removeItem('bpDay1');localStorage.removeItem('bpDay1p')}catch(e){}
const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'null');return v&&v.v===1&&v.reg?v:null}catch(e){return null}};
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const fresh=()=>Object.assign(D.newS(Math.floor(Math.random()*1e9),0),{t0:Date.now(),fast:0});
let S=load()||fresh(),PH=null;try{PH=JSON.parse(localStorage.getItem(PK)||'null')}catch(e){}
/* 내 가게 (없으면 보기용 가게로 열어요) */
const MY=(()=>{try{const v=JSON.parse(localStorage.getItem('dayLook')||'null');return v&&v.v===1&&v.lk&&v.lk.n>=4&&Array.isArray(v.fur)?v:null}catch(e){return null}})();
const NAME=(()=>{try{if(MY&&typeof MY.n==='string'&&MY.n.trim())return MY.n.trim().slice(0,12);const n=(JSON.parse(localStorage.getItem('bpShopPubV1')||'{}')||{}).name;if(typeof n==='string'&&n.trim())return n.trim().slice(0,12)}catch(e){}return'봄날 붕어빵'})(),esc=t=>t.replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const AU=window.AUDIO,snd=(k,o)=>{if(AU)AU.sfx(k,o)},vib=v=>{if(AU)AU.vib(v)};if(AU)AU.music('shop');
/* ---------- 무대 ---------- */
const cv=$('cv'),cx=cv.getContext('2d');let H=800,EXT=0,SC=1;
ART_LOAD({st_bake:'img/st_bake.webp?v=2',st_serve:'img/st_serve.webp?v=2',st_promo:'img/st_promo.webp?v=2',st_barista:'img/st_barista.webp?v=2',st_bake2:'img/st_bake2.webp',st_serve2:'img/st_serve2.webp'});if(MY&&/^mg_[a-z0-9]+$/i.test(MY.lk.mg||''))ART_LOAD({[MY.lk.mg]:'img/'+MY.lk.mg+'.webp'});
const A=ART(cx,{shape:()=>0,snd:k=>snd(k)}),IS=ISO(cx,A);
const FUR=MY?MY.fur.filter(f=>f&&IS.CK(f.k)):'cf_wbench,0,4,1 ctable,1,4,0 cchair,1,3,0 cf_fig,0,3,1 w_clock,-1,4,0 ctable,4,4,0 cchair,3,4,1 cchair,4,3,0 cchair,5,4,2 cchair,4,5,3 lamp,3,3,0 ctable,6,5,0 cchair,5,5,1 cchair,6,4,0 csack,0,6,1 w_hplant,-1,6,0 ctable,5,2,0 cchair,4,2,1 cchair,5,1,0 books,0,2,1 w_clock,3,-1,0 w_shelf,5,-1,0'.split(' ').map(q=>{const a=q.split(',');return{k:a[0],x:+a[1],y:+a[2],d:+a[3]}});
const NO={n:'없음',e:'➖',p:0,g:0},LK=Object.assign({g:1,cafe:false,staff:{bake:1,serve:1,promo:0,barista:0,bake2:0,serve2:0},st:false,n:7,wall:{c:'#fff3dc',id:0},floor:0,mg:null,awn:0,sign:0,top:0,lit:0,sL:NO,sR:NO,mas:NO,bg:null,night:false},MY?MY.lk:{},{f2v:false,fl:1,sky:['#80c4f0','#e4f4ff'],sk0:false,xmas:false,name:NAME});
/* 그림 하늘(벚꽃 언덕·도시 야경…)을 산 가게는 그 그림 그대로 */
LK.bg=LK.bg&&LK.bg.s?(()=>{const i=new Image();i.src=LK.bg.s;return{im:i,gr:LK.bg.gr,hf:LK.bg.hf}})():null;const NT0=!!LK.night;
const SKY={sun:[[122,192,240],[226,243,255]],cloud:[[164,180,200],[230,236,243]],rain:[[104,122,148],[184,199,214]],snow:[[170,193,220],[238,244,251]],cold:[[136,186,232],[232,244,255]]},DUSK=[[238,146,112],[255,220,168]],NIGHT=[[24,32,72],[70,80,136]];
const mixc=(a,b,u)=>a.map((q,i)=>q.map((v,j)=>lerp(v,b[i][j],u))),css=c=>'rgb('+c.map(Math.round).join(',')+')';
let T=0,WX='sun',mode='home',VB=446,vbT=446,seg=null,LN=[],LO=[],OUT=[],FXS=[],stock=0,soldN=0,upN=0,missN=0,hitN=0;
let CU,QL;const reset=()=>{IS.reset();CU=IS.cust;LN=[];LO=[];OUT=[];FXS=[]};
function look(){const a=mixc(mixc(SKY[WX],DUSK,cl((T-330)/130,0,1)*(WX==='sun'?1:WX==='cold'?.8:.45)),NIGHT,cl((T-455)/100,0,1));LK.sky=[css(a[0]),css(a[1])];LK.night=LK.bg?NT0:T>520;LK.xmas=WX==='snow'}
/* 줄 서는 길 위의 자리 (d = 카운터에서 떨어진 칸 수, o = 옆으로 비켜선 정도) */
function at(d,o){if(d>QL.L){const e=QL.P[QL.P.length-1];return{x:e.x+d-QL.L,y:e.y+(o||0)}}/* 문 밖까지 늘어선 줄 */d=Math.max(0,d);let j=0;while(j<QL.P.length-2&&d>QL.C[j+1])j++;const a=QL.P[j],b=QL.P[j+1],L=QL.C[j+1]-QL.C[j]||1,u=cl((d-QL.C[j])/L,0,1);return{x:lerp(a.x,b.x,u),y:lerp(a.y,b.y,u)+(o||0)}}
/* 앉을 자리와 거기까지 가는 길 (가구를 피해서) */
let SEAT=[];const flat=k=>{const f=IS.FK[k];return!!(f&&f.flat&&f.k!=='pond'&&f.as!=='pond')};
function seats(){const BL=new Set();for(const it of FUR)if(IS.FK[it.k]&&!flat(it.k))for(const c of IS.cells(it))BL.add(c.x+','+c.y);if(LK.st)BL.add(LK.n-2+',0');
 const free=(x,y)=>IS.inRoom(x,y,LK.n)&&!IS.isCounter(x,y)&&!BL.has(x+','+y),go=(x1,y1)=>{const k=(x,y)=>x+','+y,pv={[k(2,1)]:null},q=[[2,1]];while(q.length){const [x,y]=q.shift();if(x===x1&&y===y1){const r=[];let c=k(x,y);while(c){const p=c.split(',').map(Number);r.unshift({x:p[0]+.5,y:p[1]+.5});c=pv[c]}return r}for(const [a,b] of [[1,0],[0,1],[-1,0],[0,-1]]){const X=x+a,Y=y+b,c=k(X,Y);if(c in pv||!(free(X,Y)||(X===x1&&Y===y1)))continue;pv[c]=k(x,y);q.push([X,Y])}}return null};
 SEAT=[];for(const it of FUR){const f=IS.FK[it.k];if(!f||!f.seat)continue;const r=go(it.x,it.y);if(!r)continue;let tb=null,bd=9;for(const t of FUR){const g=IS.FK[t.k];if(!g||g.c!=='sit'||g.seat||flat(t.k))continue;const dx=Math.abs(t.x-it.x),dy=Math.abs(t.y-it.y),d=dx+dy===1?1:dx===1&&dy===1?1.5:9;if(d<bd){bd=d;tb={it:t,ox:t.x,oy:t.y,x:t.x+.5+(it.x-t.x)*.24,y:t.y+.5+(it.y-t.y)*.24}}}SEAT.push({it,x:it.x,y:it.y,i:0,r,tb})}
 /* 카운터에서 가까운 자리부터 (큰 가게에서도 손님이 보이게) */SEAT.sort((a,b)=>(a.tb?0:9)+a.r.length-(b.tb?0:9)-b.r.length)}
/* ---------- 손님 ---------- */
const WSP=3.1,GAP=.86,LAT=.4;let cid=1;
const say=(c,t,s=1.5)=>{c.bub=t;c.bt=s};
const mkC=(an,o)=>Object.assign({id:cid++,an,x:0,y:0,t:Math.random()*9,st:'q',mv:1,sh:'#ffd23a',bt:0,qd:Math.max(QL.L,LN.length*GAP)},o);
function spawn(r){const c=mkC(r.p.an,{r});if(r.res==='buy')LN.push(c);else{c.st='look';c.qd=QL.L;c.stop=r.res==='long'?Math.max(2.6,QL.L-3.1):Math.min(2.5,1.7+Math.random());LO.push(c)}const p=at(c.qd,c.st==='look'?LAT:0);c.x=p.x;c.y=p.y;CU.push(c)}
const TANK=['고마워요!','잘 먹을게요','따끈따끈해요','맛있겠다!','또 올게요'],ONO=()=>'아쉽다…';
function leave(c){c.st='out';c.o=c.o||0;c.seat=null;c.tb=null;OUT.push(c)}
function sale(c){const r=c.r;stock-=r.n;soldN+=r.n;hitN++;c.paid=1;const k=D.regStep(S,DY,C,r),p=IS.iso(c.x,c.y),tw=TWI();
 say(c,k>0?'💖 단골 할래요!':r.L===3?'😍 '+TANK[c.id%5]:r.L===2?'🙂 '+TANK[(c.id+2)%5]:'🙂 이것도 괜찮네',k>0?2.1:1.3);
 FXS.push({k:'coin',x:p.x,y:p.y-tw*.8,l:1});if(k>0){c.loy=1;upN++;FXS.push({k:'heart',x:p.x,y:p.y-tw*.9,l:1});snd('hi')}
 const last=stock<=10;if(last&&stock>=0)snd('cnote',{n:11-Math.max(0,stock)});else snd('coin',{combo:hitN%9});
 PL.to(stock);barUp();if(stock<=10&&!$('case').classList.contains('last')){$('case').classList.add('last');PL.set(10,stock)}
 const s=r.L>1&&Math.random()<.55&&SEAT.filter(q=>!CU.some(o=>o.seat===q));if(s&&s.length){const q=s[Math.floor(Math.random()*Math.min(s.length,8))];c.seat=q;c.st='go';c.route=q.r.slice(1).map(v=>({x:v.x,y:v.y}))}else leave(c)}
function stepC(dt){const w=WSP*dt;
 LN.forEach((c,i)=>{const tg=i*GAP;c.t+=dt;c.bt-=dt;const was=c.qd;if(c.qd>tg)c.qd=Math.max(tg,c.qd-w);c.mv=c.qd<was?1:0;const p=at(c.qd);c.x=p.x;c.y=p.y;if(i===0&&c.qd<=.03){c.w=(c.w||0)+dt;if(!c.ask){c.ask=1;say(c,F[c.r.f].e+' '+(c.r.n+(c.r.short||0))+'개',9)}}});
 const f=LN[0];if(f&&f.ask&&f.w>.24&&T>=f.r.s-1){LN.shift();sale(f)}
 for(const c of LO){c.t+=dt;c.bt-=dt;if(c.qd>c.stop){c.qd=Math.max(c.stop,c.qd-w);c.mv=1;const p=at(c.qd,LAT);c.x=p.x;c.y=p.y}else{c.mv=0;c.w=(c.w||0)+dt;if(!c.ask&&c.w>.2){c.ask=1;const r=c.r;say(c,r.res==='nomenu'?F[r.w].e+' 없어요?':r.res==='long'?'줄이 길어요…':'다 팔렸어요?',1.6);missN++;snd('ui')}if(c.w>1.35)c.done=1}}
 LO=LO.filter(c=>{if(c.done){c.o=LAT;leave(c);return false}return true});
 for(const c of CU){if(c.st==='go'){c.t+=dt;c.bt-=dt;const g=c.route[0];if(!g){c.st='sit';c.x=c.seat.x+.5;c.y=c.seat.y+.5;c.w=0;c.sd=rnd(6,11);c.tb=c.seat.tb;c.act=['book','laptop','sip','sip'][c.id%4];say(c,['맛있다!','여기 좋네요','따뜻해~'][c.id%3],1.8);c.mv=0;continue}const dx=g.x-c.x,dy=g.y-c.y,L=Math.hypot(dx,dy);c.mv=1;if(L<=w*.85){c.x=g.x;c.y=g.y;c.route.shift()}else{c.x+=dx/L*w*.85;c.y+=dy/L*w*.85}}
  else if(c.st==='sit'){c.t+=dt;c.bt-=dt;c.w+=dt;if(c.w>c.sd){const r=c.seat.r;c.back=r.slice().reverse().slice(1);c.seat=null;c.tb=null;c.st='bk';say(c,'잘 먹었어요!',1.4)}}
  else if(c.st==='bk'){c.t+=dt;c.bt-=dt;const g=c.back[0];if(!g){c.qd=.4;leave(c);continue}const dx=g.x-c.x,dy=g.y-c.y,L=Math.hypot(dx,dy);c.mv=1;if(L<=w*.85){c.x=g.x;c.y=g.y;c.back.shift()}else{c.x+=dx/L*w*.85;c.y+=dy/L*w*.85}}}
 for(const c of OUT){c.t+=dt;c.bt-=dt;c.mv=1;c.o=Math.min(LAT,c.o+dt*1.6);c.qd+=w*.95;const p=at(c.qd,c.o);c.x=p.x;c.y=p.y;if(c.qd>=QL.L-.05)c.gone=1}
 if(OUT.some(c=>c.gone)){OUT=OUT.filter(c=>!c.gone);for(let i=CU.length-1;i>=0;i--)if(CU[i].gone)CU.splice(i,1)}}
const TWI=()=>{const a=IS.iso(0,0),b=IS.iso(1,0);return(b.x-a.x)*2};
/* ---------- 한 도막 틀기: 손님 목록을 시각에 맞춰 내보내요 ---------- */
function play(L,to,rate){return new Promise(ok=>{seg={L,to,rate,i:0,ok,gap:0}})}
function stepSeg(dt){const g=seg;if(!g)return;const lead=(QL.L-1.2)/WSP*g.rate;g.gap-=dt;
 while(g.i<g.L.length&&T>=g.L[g.i].t-lead&&g.gap<=0){spawn(g.L[g.i++]);g.gap=.16}
 /* 시계는 아직 못 받은 손님보다 앞서가지 않아요 */
 const wait=LN.length?LN[0].r.s:Infinity,left=g.i<g.L.length;let v=g.rate*dt;if(!left&&!LN.length)v*=2.6;T=Math.min(T+v,Math.max(T,wait),LN.length||left?Math.max(g.to,LN.length?wait:g.to):g.to);
 if(!left&&!LN.length&&T>=g.to-.01){const ok=g.ok;seg=null;ok()}}
/* ---------- 그리기 ---------- */
const IMG={};const pic=s=>{let i=IMG[s];if(!i){i=IMG[s]=new Image();i.src=s}return i.complete&&i.naturalWidth?i:null};
function weather(t){const y1=H;if(WX!=='sun'&&WX!=='cold'&&!LK.night&&!LK.bg){const c=pic(SKC[WX]);if(c)for(const [x,y,w,v] of [[292,98,120,7],[118,112,96,6],[386,127,146,3]])cx.drawImage(c,x-w/2+Math.sin(t*.3+x)*v,y-w*.34,w,w*.6)}
 if(WX==='rain'){cx.fillStyle='rgba(50,66,104,.20)';cx.fillRect(0,0,450,H);cx.strokeStyle='rgba(222,236,255,.5)';cx.lineWidth=1.3;cx.beginPath();for(let i=0;i<64;i++){const s=520+(i*37)%180,x=((i*71.3-t*90)%490+490)%490-20,y=((t*s+i*97)%(y1+40))-20;cx.moveTo(x,y);cx.lineTo(x-5,y+19)}cx.stroke()}
 else if(WX==='snow'){SNOW(cx,t,50,y1,26)}
 else if(WX==='cloud'){cx.fillStyle='rgba(80,92,120,.10)';cx.fillRect(0,0,450,H)}
 else if(WX==='cold'){cx.fillStyle='rgba(120,180,255,.13)';cx.fillRect(0,0,450,H)}}
function tint(){const d=cl((T-360)/110,0,1)*(1-cl((T-470)/80,0,1)),n=cl((T-460)/110,0,1);if(d>0){cx.fillStyle='rgba(255,140,60,'+(.15*d)+')';cx.fillRect(0,0,450,H)}
 if(n>0){if(LK.bg&&!NT0){/* 낮 그림 하늘도 밤엔 푸르게 */cx.save();cx.globalCompositeOperation='multiply';cx.fillStyle='rgb('+[108,118,196].map(v=>Math.round(255-(255-v)*n)).join(',')+')';cx.fillRect(0,0,450,H);cx.restore()}cx.fillStyle='rgba(18,22,66,'+((LK.bg&&!NT0?.12:.34)*n)+')';cx.fillRect(0,0,450,H);const p=IS.iso(2.4,1.4),R=TWI()*3.1;cx.save();cx.globalCompositeOperation='lighter';const g=cx.createRadialGradient(p.x,p.y-TWI()*.5,10,p.x,p.y-TWI()*.5,R);g.addColorStop(0,'rgba(255,190,96,'+(.42*n)+')');g.addColorStop(.55,'rgba(255,170,80,'+(.15*n)+')');g.addColorStop(1,'rgba(255,170,80,0)');cx.fillStyle=g;cx.fillRect(0,0,450,H);cx.restore()}}
function hearts(t){const i=pic(U('heart'));if(!i||mode!=='sell')return;const tw=TWI();for(const c of CU){if(!(c.r&&(c.r.p.reg||c.loy))||c.st==='sit'||c.bt>0)continue;const p=IS.iso(c.x,c.y),z=13+Math.sin(t*4+c.id)*1;cx.drawImage(i,p.x-z/2,p.y-tw*.74-z/2,z,z*i.naturalHeight/i.naturalWidth)}}
function fxs(dt){for(const f of FXS){f.l-=dt*(f.k==='heart'?1.05:1.5);const u=1-Math.max(0,f.l);if(f.k==='coin'){const i=pic(U('coin'));if(i){cx.globalAlpha=Math.min(1,f.l*2.4);cx.drawImage(i,f.x-11,f.y-34*u-11,22,22);cx.globalAlpha=1}}
  else if(f.k==='heart'){const i=pic(U('heart')),e=u*u*(3-2*u),x=lerp(f.x,388,e),y=lerp(f.y,26,e)-Math.sin(u*Math.PI)*60,z=30+12*Math.sin(u*Math.PI);if(i)cx.drawImage(i,x-z/2,y-z/2,z,z*i.naturalHeight/i.naturalWidth);if(f.l<=0){barUp(1)}}}FXS=FXS.filter(f=>f.l>0)}
let last=0,spd=1,paused=false,snapAt=0,acc=0,drew=0;
function frame(ts){requestAnimationFrame(frame);let raw=Math.min(.05,(ts-last)/1000||0);last=ts;if(document.hidden)return;
 /* 창이 가게를 덮고 있으면 뒤 그림은 1초 15번만 (가게 첫 화면과 똑같이) */if((mode==='end'||$('mod').classList.contains('on'))&&Math.abs(vbT-VB)<1&&ts-drew<66){acc=Math.min(.1,acc+raw);return}raw=Math.min(.1,raw+acc);acc=0;drew=ts;const dt=raw*spd*(S.fast&&mode==='sell'?2:1);
 VB+=(vbT-VB)*Math.min(1,raw*5);look();
 if(mode==='sell'&&!paused){stepSeg(dt);stepC(dt)}else if(mode==='sell')stepC(dt*.0001);else if(mode==='home'||mode==='prep'){IS.tick(raw,FUR,mode==='home'?.8:.0001);CU=IS.cust}else stepC(dt);
 IS.draw(ts/1000,LK,FUR,{top:64,bottom:VB,vil:S.tw===1?'sch':1,noCust:mode==='prep'});weather(ts/1000);tint();hearts(ts/1000);fxs(dt);
 if(mode==='sell'){clock();const k=CU.length;if(!paused&&T>90&&T<430&&k>=4&&k>=snapAt+2){snapAt=k;SNAP=shoot()}}
 PL.draw(raw);if(window.HD)HD.tick(ts)}
let SNAP=null;function shoot(){try{const R=cv.width/450,c=document.createElement('canvas');c.width=520;c.height=282;{const p=IS.iso(3.4,2.2),y=cl(p.y-128,64,H-300);c.getContext('2d').drawImage(cv,20*R,y*R,410*R,222*R,0,0,520,282)};return c.toDataURL('image/jpeg',.72)}catch(e){return null}}
/* ---------- 진열대: 남은 붕어빵이 하나씩 줄어요 ---------- */
const PL=(()=>{let L=[],n=0,pop=[],cvs=null,x=null;const W=386,Hh=76;
 function lay(k){const rows=k<=11?1:k<=34?2:k<=72?3:4,cols=Math.ceil(k/rows),rh=(Hh-14)/rows,h=Math.min(50,rh*(rows===1?.86:1.62)),w=h*1.39,st=cols>1?Math.min(w*.8,(W-18-w)/(cols-1+.5)):0,wd=w+(cols-1+(rows>1?.5:0))*st,x0=(W-wd)/2+w/2;const P=[];for(let i=0;i<k;i++){const r=Math.floor(i/cols),c=i%cols;P.push({x:x0+c*st+(r%2?st/2:0),y:9+h/2+r*rh*(rows===1?1:.98),h,w})}return P}
 return{set(cap,k){const P=lay(Math.max(cap,k));L=P.slice(0,k).map((p,i)=>{const o=L[i];return{x:o?o.x:p.x,y:o?o.y:p.y-24,h:o?o.h:p.h*.6,tx:p.x,ty:p.y,th:p.h,r:((i*37)%11-5)*.022,a:o?o.a:0,dl:o?0:i*.008}});n=k},
  to(k){k=Math.max(0,k);while(L.length>k){const f=L.pop();pop.push({x:f.x,y:f.y,h:f.h,r:f.r,l:1,vx:rnd(-30,30)})}n=k;if(k&&k<=10){const w=Math.min(52,(W-40)/k);L.forEach((f,i)=>{f.tx=W/2+(i-(k-1)/2)*w;f.ty=Hh/2+1;f.th=Math.min(46,34+(10-k)*2)})}},
  add(cap,k){this.set(cap,k)},
  draw(dt){const c=$('pile');if(!c)return;if(c!==cvs){cvs=c;c.width=W*2;c.height=Hh*2;x=c.getContext('2d')}x.setTransform(2,0,0,2,0,0);x.clearRect(0,0,W,Hh);const i=pic(U('fish'));if(!i)return;const ar=i.naturalWidth/i.naturalHeight,t=performance.now()/1000,lst=n<=10&&n>0;
   const one=(f,h,al,dy)=>{x.save();x.globalAlpha=al;x.translate(f.x,f.y+(dy||0));x.rotate(f.r);x.drawImage(i,-h*ar/2,-h/2,h*ar,h);x.restore()};
   L.forEach((f,j)=>{if(f.dl>0){f.dl-=dt;return}const e=Math.min(1,dt*11);f.x+=(f.tx-f.x)*e;f.y+=(f.ty-f.y)*e;f.h+=(f.th-f.h)*e;f.a=Math.min(1,f.a+dt*7);one(f,f.h,f.a,lst?Math.sin(t*5+j*.8)*1.6:0)});
   for(const f of pop){f.l-=dt*2.6;f.y-=dt*92;f.x+=f.vx*dt;one(f,f.h*(1+.35*(1-f.l)),Math.max(0,f.l))}pop=pop.filter(f=>f.l>0)}}})();
/* ---------- 화면 바꾸기 ---------- */
const OV=['bar','home','prep','sell','dec','end','mod'],on=(id,v)=>$(id).classList.toggle('on',!!v);
function only(...L){OV.forEach(o=>on(o,L.includes(o)));$('hud').style.display=L.includes('bar')?'none':'block'}
let lockT=0;const tap=(e,f)=>{if(e)e.onclick=ev=>{ev.stopPropagation();if(performance.now()<lockT)return;f(ev)}};const lock=(ms=320)=>lockT=performance.now()+ms;
let toH=0;function toast(t,ms){const e=$('toast');e.innerHTML=t;e.style.opacity=1;clearTimeout(toH);toH=setTimeout(()=>e.style.opacity=0,ms||Math.min(3600,1300+t.length*50))}
const later=ms=>new Promise(r=>setTimeout(r,ms/(spd>1?spd:1)));
let DY=null,C=null;const week=d=>Math.floor(d/7)+1;
const starI=n=>[0,1,2].map(i=>im('img/fl/star.webp').replace('<img','<img style="height:18px;'+(i<n?'':'filter:grayscale(1) brightness(.7) opacity(.5)')+'"')).join('');
const TN=()=>D.TOWN[S.tw|0].n,FU=k=>'img/fu/'+k+'.webp',TI=t=>'img/town/'+D.TOWN[t].im+'.webp',starTx=q=>(q.t==='reg'?'단골 ':q.t==='g'?D.GN[q.g]+' 단골 ':'완판 도장 ')+D.starV(S,q)+' / '+q.n+(q.t==='st'?'개':'명');
function goalTx(){return S.star>=3?'단골 '+D.regN(S)+'명':starTx(D.starsOf(S)[S.star])}
function hud(d0){$('cn').textContent=fmt(S.coin);const d=d0==null?S.d:d0;$('h2').innerHTML=(D.opened(S,1)?TN():'하루 장사')+' · '+week(d)+'주차 '+D.WDN[d%7]+'요일'}
const evI=e=>U(D.EV[e].i),dayTx=dy=>{const e=dy.ev&&D.EV[dy.ev];return e?{t:e.n,s:e.s}:{t:D.WDN[dy.wd]+'요일',s:D.note(S,'wd_'+dy.wd).t.replace(/<\/?b>/g,'').replace(/^.요일에는 /,'').replace('와요','와요')}};
/* 1) 오늘 장사 (들어오면 처음 보는 화면) */
const BK='<button class="pill bk" id="bkp">'+im(U('house'))+'가게로</button>';
function home(){mode='home';DY=D.dayOf(S);WX=DY.wx;T=60;reset();IS.setFloor(0,LK.st,0);IS.setPop(1);for(let i=0;i<70;i++)IS.tick(.25,FUR,.8);seg=null;hud();only('home');vbT=HB();const q=dayTx(DY),n=D.regN(S);
 $('home').innerHTML='<div class="top"><button class="pill" id="hg">'+starI(S.star)+' '+goalTx()+'</button></div><div class="pan up" style="bottom:12px"><div id="tdy"><div class="in">'+im(wxI(DY.wx))+'<div>'+D.WX[DY.wx].n+', '+q.t+'<small>'+(DY.lu?'급식 '+D.LU[DY.lu].n+' · '+D.LU[DY.lu].s:q.s)+'</small></div><b>'+im(U('heart'))+'단골 '+n+'명</b></div><button class="btn glow" id="go" style="height:62px;font-size:28px">장사 시작</button></div>'+
 '<div class="m6">'+[['book','수첩',''],['toolbox','장사 도구',DY.shop?'':'no'],['town','동네',D.opened(S,1)?'':'no'],['house','가게로','']].map((m,i)=>'<button class="wd '+m[2]+'" data-m="'+i+'">'+im(U(m[0]))+m[1]+(i===1&&canBuy()||i===2&&D.opened(S,1)&&!S.seen.s1?'<span class="new">NEW</span>':'')+'</button>').join('')+'</div></div>';
 tap($('go'),()=>{snd('pop');prep()});tap($('hg'),goals);
 $('home').querySelectorAll('[data-m]').forEach(b=>tap(b,()=>{const i=+b.dataset.m;snd('tap');if(i===0)notes();else if(i===1){DY.shop?shop(home):toast('장사 도구는 4일째부터 열려요')}else if(i===2)towns();else goShop()}));lock(200);if(S.seen.hi&&newTown())townOpen()}
const HB=()=>H-272;
const canBuy=()=>D.dayOf(S).shop&&D.TOOL.some(t=>S.tool[t.k]<2&&S.coin>=t.p[S.tool[t.k]]);
/* 2) 아침 준비 */
const COACH=['직장인은 <b>팥</b>, 학생은 <b>초코</b>를 제일<br>좋아해요. 메뉴판에 올려 볼까요?','장날이라 <b>어르신</b>이 많이 오세요!<br>메뉴는 두 가지뿐, 누구를 챙길까요?','비 오는 날이라 손님이 적어요.','메뉴판이 <b>세 칸</b>이 됐어요!','<b>구경꾼</b>은 비싼 황금 붕어빵만 찾아요.','<b>가족</b>은 한 번에 여러 개 사 가요.','동네 잔치라 <b>어르신</b>이 많아요.','이제 <b>힘줄 곳</b>도 하나 골라요.','눈 오는 장날이에요.','시험이 끝났대요! <b>학생</b>이 몰려와요.','길 공사라 손님이 조금 줄어요.','축제 날! <b>초코 25개</b> 약속, 잊지 마요.','눈 오는 토요일이에요.','2주의 마지막 날이에요!'];
const DOORT=['문 앞이 조용하네요','문 앞에 <b>한 명</b>이 기다려요','문 앞에 <b>두 명</b>이 기다려요','문 앞에 벌써 <b>세 명</b>이 기다려요!'];
const LTX={greens:'급식이 <b>나물</b>이라 다들 배고플 거예요.',cutlet:'급식이 <b>돈가스</b>라 학생들이 배부르대요.',cake:'급식에 <b>초코 케이크</b>! 초코는 질렸대요.',curry:'급식은 <b>카레</b>. 평소만큼 올 거예요.'};
function coach(dy){if(S.tw===1){const E=dy.ev&&D.EV[dy.ev],w=E?(E.n+(D.jong(E.n)?'이에요. ':'예요. ')+E.s+'.'):D.note(S,'wd_'+dy.wd).t+'.';return(dy.lu?LTX[dy.lu]:w)+'<br>'+(dy.lu&&(dy.ev==='cram'||dy.ev==='exam')?(dy.ev==='cram'?'시험 전날이라 학생이 적어요':'시험이 끝나서 학생이 몰려와요'):DOORT[D.door(S,dy)])}
 if(dy.d<2)return COACH[dy.d];const k=D.door(S,dy),E=dy.ev&&D.EV[dy.ev],w=D.note(S,'wd_'+dy.wd).t.replace(/<br>/g,' '),a=COACH[dy.d]||(E?E.n+(D.jong(E.n)?'이에요. ':'예요. ')+E.s+'.':w+'.');
 return a+'<br>'+(dy.d===2&&!S.run?'문 앞도 조용하니 <b>조금 덜</b> 구워요':dy.d===3&&!S.run?'문 앞에 벌써 세 명! <b>조금 더</b> 구워요':DOORT[k])}
const RX=['f_sad','f_think','smile','love'];
let P=null;
function prep(){DY=D.dayOf(S);mode='prep';WX=DY.wx;T=0;reset();hud();
 if(DY.plan&&!S.plan){planCard();return}
 const la=S.last,cap=D.CAPN(S);P={menu:[],n:null,fo:null,pt:DY.d===0&&!S.tw?1:0};
 only('prep');vbT=250+EXT*.5;const E=DY.ev&&D.EV[DY.ev],W=D.WX[DY.wx],kn=S.know['wx_'+DY.wx];
 const top=D.crowd(S,DY,null),mx=Object.values(top).reduce((a,b)=>a+b,0),lv=g=>{const v=top[g]/mx;return v>=.36?4:v>=.24?3:v>=.13?2:1};
 $('prep').innerHTML=BK+'<div class="pan up'+(DY.focus?' ti':'')+'" style="bottom:10px"><div class="rib">'+D.WDN[DY.wd]+'요일 아침</div><div class="coach">'+im('img/st_bake.webp')+'<p>'+coach(DY)+'</p></div>'+
 '<div class="chips"><span>'+im(wxI(DY.wx))+W.n+(W.t?(kn?' · '+W.t+' 인기':' · 뭐가 잘 나갈까?'):'')+'</span>'+(E?'<span>'+im(evI(DY.ev))+E.n+'</span>':S.know['wd_'+DY.wd]&&!DY.lu?'<span>'+im(U('cal'))+D.note(S,'wd_'+DY.wd).t.replace(/에는 <b>/,' · ').replace(/<\/b>.*/,'')+'</span>':'')+(DY.lu?'<span'+(D.LU[DY.lu].g||D.LU[DY.lu].like?' class="hot"':'')+'>'+im(U(D.LU[DY.lu].i))+'급식 '+D.LU[DY.lu].n+'</span>':'')+(DY.trend!=null?'<span>유행 '+im(FL(DY.trend))+F[DY.trend].n+'</span>':'')+(DY.ord?'<span class="hot">약속 '+im(FL(DY.ord.f))+DY.ord.n+'개</span>':'')+'</div>'+
 '<div class="h">누가 올까요?'+(DY.d<4&&!S.tw?'<small>노란 점이 많을수록 많이 와요</small>':'')+'</div><div class="who">'+DY.g.map(g=>'<div class="gp" data-g="'+g+'">'+((DY.newG||[]).includes(g)&&DY.d?'<span class="new" style="right:auto;left:50%;transform:translateX(-50%);top:-7px">NEW</span>':'')+'<img class="rx" alt="" src="'+U('f_think')+'" style="opacity:0">'+im(AN(D.FACE[g]),'a')+'<div class="nmf">'+im(FL(D.bestOf(DY,g)))+D.GN[g]+'</div><div class="lv">'+[1,2,3,4].map(i=>'<i class="'+(i<=lv(g)?'o':'')+'"></i>').join('')+'</div></div>').join('')+'</div>'+
 '<div class="h">오늘 메뉴판<small>'+DY.sl+'가지를 올려요</small></div><div class="brd" id="brd"></div><div class="trayf">'+DY.f.map(f=>'<button data-f="'+f+'">'+((DY.newF||[]).includes(f)&&DY.d?'<span class="new">NEW</span>':'')+im(FL(f))+F[f].n+'</button>').join('')+'</div>'+
 (DY.auto?'':'<div class="h">몇 개 구울까요?<small id="rg"></small></div><div class="cnt"><button id="cm">−</button><div id="trk"><div class="b"><div class="g"></div></div><div class="k"></div></div><button id="cp">+</button></div>')+
 (DY.focus?'<div class="h">오늘 힘줄 곳<small id="lr"></small></div><div class="fo">'+D.FOCUS.map(o=>'<button data-o="'+o.k+'"'+(S.plan==='slow'&&o.k==='fast'?' class="no"':'')+'>'+im(U(o.i))+'<span>'+o.n+'<small>'+o.s+'</small></span></button>').join('')+'</div>':'')+
 '<div style="display:flex;gap:8px;margin-top:11px">'+(la&&DY.d>=2?'<button class="btn mint sm" id="ly" style="flex:0 0 112px;height:62px;font-size:18px">어제처럼</button>':'')+'<button class="btn off" id="op" style="height:62px">문 열기</button></div></div>'+(P.pt?'<img id="pt" src="'+U('point')+'" alt="">':'');
 tap($('bkp'),()=>{snd('tap');goShop()});$('prep').querySelectorAll('[data-f]').forEach(b=>tap(b,()=>pickF(+b.dataset.f)));$('prep').querySelectorAll('[data-o]').forEach(b=>tap(b,()=>{if(S.plan==='slow'&&b.dataset.o==='fast'){snd('no');toast("'느긋한 한 주'라 빠르게는 쉬어요");return}snd('pop');P.fo=b.dataset.o;P.touchN||(P.n=null);prepUp()}));
 if(DY.focus)P.fo=la&&la.fo&&!(S.plan==='slow'&&la.fo==='fast')?la.fo:'kind';
 tap($('ly'),()=>{snd('pop');P.menu=la.menu.filter(f=>DY.f.includes(f)).slice(0,DY.sl);if(la.fo&&DY.focus)P.fo=S.plan==='slow'&&la.fo==='fast'?'kind':la.fo;P.touchN=false;P.n=null;prepUp(1)});
 tap($('op'),()=>{if(P.menu.length<DY.sl){snd('no');toast('메뉴판에 '+(DY.sl-P.menu.length)+'가지 더 올려 주세요');return}const bm=D.bulkMin(S);if(S.plan==='bulk'&&P.n<bm){snd('no');toast('반죽 대량 계약이라\n'+bm+'개 이상 구워야 해요');return}if(DY.ord&&P.menu.includes(DY.ord.f)&&P.n<DY.ord.n+10){snd('no');toast('약속한 '+DY.ord.n+'개를 빼고도 팔 게 남게\n'+(DY.ord.n+10)+'개 이상 구워 주세요');return}open()});
 if(!DY.auto)track(cap);prepUp();lock(250);if(P.pt)setTimeout(point,420)}
function pickF(f){const i=P.menu.indexOf(f);if(i>=0){P.menu.splice(i,1);snd('tap')}else{if(P.menu.length>=DY.sl){const o=P.menu.shift();toast(F[o].n+(D.jong(F[o].n)?'을':'를')+' 내리고 '+F[f].n+(D.jong(F[f].n)?'을':'를')+' 올렸어요',1500)}P.menu.push(f);snd('place')}prepUp(1,f)}
let rxOld={};
function prepUp(anim,nw){const known=true,fo=P.fo,B=$('brd');
 B.innerHTML=[...Array(DY.sl)].map((_,i)=>{const f=P.menu[i];if(f==null)return'<div class="sl">비어 있어요</div>';const w=DY.g.filter(g=>D.lk(S,DY,g,f,known)===3);return'<button class="sl f'+(f===nw?' in':'')+'" data-s="'+f+'"><span class="w">'+w.slice(0,3).map(g=>im(U('h_'+D.FACE[g]))).join('')+'</span>'+im(FL(f))+F[f].n+'</button>'}).join('');
 B.querySelectorAll('[data-s]').forEach(b=>tap(b,()=>pickF(+b.dataset.s)));$('prep').querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',P.menu.includes(+b.dataset.f)));
 $('prep').querySelectorAll('.gp').forEach(e=>{const g=e.dataset.g,L=P.menu.length?D.face(S,DY,g,P.menu,known).L:-1,r=e.querySelector('.rx');e.classList.toggle('L3',L===3);if(L<0){r.style.opacity=0;rxOld[g]=-1;return}r.src=U(RX[L]);r.style.opacity=1;if(rxOld[g]!==L&&anim){e.classList.remove('pop');void e.offsetWidth;if(L>(rxOld[g]==null?-1:rxOld[g])||L===3)e.classList.add('pop')}rxOld[g]=L});
 $('prep').querySelectorAll('[data-o]').forEach(b=>b.classList.toggle('on',b.dataset.o===fo));
 const ok=P.menu.length>=DY.sl;if(P.menu.length){P.r=D.range(S,DY,P.menu,fo);const cap=D.CAPN(S);if(DY.auto)P.n=Math.max(4,Math.round(P.r.e));else{if(P.n==null||!P.touchN)P.n=ok?cl(Math.round((P.r.lo+P.r.hi)/10)*5,10,cap):Math.min(cap,20);P.tr&&P.tr()}}else{if(P.n==null)P.n=20;P.tr&&P.tr()}
 $('op').classList.toggle('off',!ok);$('op').classList.toggle('glow',ok&&(DY.auto||P.touchN||DY.d>2));if($('rg'))$('rg').innerHTML=!ok?'메뉴를 먼저 골라 주세요':P.r.lo>=D.CAPN(S)?'예상 '+P.r.lo+'개 이상 · 최대 '+D.CAPN(S)+'개':'오늘 예상 <b style="color:#ffd34a">'+P.r.lo+'~'+P.r.hi+'개</b>';if($('lr')){const k=ok?D.lineRisk(S,DY,P.menu,fo):0;$('lr').innerHTML=k>=2.5?'<span style="color:#ffb38a">줄이 길어서 '+Math.round(k)+'명쯤 돌아갈 것 같아요</span>':''}point()}
/* 첫날 손가락 안내 */
function point(){const e=$('pt');if(!e)return;const t=!P.menu.includes(0)?$('prep').querySelector('[data-f="0"]'):!P.menu.includes(4)?$('prep').querySelector('[data-f="4"]'):$('op');if(P.menu.length===2&&!(P.menu.includes(0)&&P.menu.includes(4))){}const a=t.getBoundingClientRect(),b=$('box').getBoundingClientRect();e.style.left=((a.left+a.width/2-b.left)/SC-14)+'px';e.style.top=((a.top+a.height*.55-b.top)/SC)+'px'}
function track(cap){const k=$('trk'),kn=k.querySelector('.k'),g=k.querySelector('.g'),lo=10,x=v=>cl((v-lo)/(cap-lo),0,1),px=u=>'calc(33px + (100% - 66px)*'+u.toFixed(4)+')';P.tr=()=>{kn.style.left=px(x(cl(P.n,lo,cap)));kn.innerHTML=im(U('fish'))+P.n;if(P.menu.length>=DY.sl){const a=x(P.r.lo),b=x(P.r.hi);g.style.left=px(a);g.style.width='calc((100% - 66px)*'+Math.max(.02,b-a).toFixed(4)+')';g.style.opacity=1}else g.style.opacity=0};
 const set=v=>{v=cl(Math.round(v/5)*5,lo,cap);P.touchN=true;if(v!==P.n){P.n=v;snd('ui');P.tr();$('op').classList.toggle('glow',P.menu.length>=DY.sl)}},mv=e=>{const r=k.getBoundingClientRect();set(lo+cl((e.clientX-r.left-33*SC)/(r.width-66*SC),0,1)*(cap-lo))};let dn=false;
 k.onpointerdown=e=>{dn=true;try{k.setPointerCapture(e.pointerId)}catch(_){}mv(e)};k.onpointermove=e=>{if(dn)mv(e)};k.onpointerup=k.onpointercancel=()=>{dn=false};
 tap($('cm'),()=>{if(P.n<=lo)snd('no');set(P.n-5)});tap($('cp'),()=>{if(P.n>=cap){snd('no');toast(S.tool.pot<2?'지금은 '+cap+'개까지예요.\n'+D.TOOL[0].n+'를 사면 더 구울 수 있어요':'하루에 '+cap+'개까지 구워요')}set(P.n+5)})}
/* 이번 주 계획 */
function planCard(){only('dec');vbT=430+EXT;$('dec').innerHTML='<div class="pan up" style="bottom:12px"><div class="rib">이번 주는 어떻게 할까요?</div><div style="color:#fff1d6;text-align:center;font-size:15.5px;margin:0 0 9px">하나만 골라요. 일주일 동안 이어져요</div>'+Object.entries(D.PLAN).map(([k,p])=>'<button class="li" data-k="'+k+'" style="width:100%;text-align:left">'+im(U(p.i))+'<div>'+p.n+'<small><span style="color:#2f8a4a">좋은 점</span> '+p.a+'<br><span class="hot">대신</span> '+(k==='bulk'?p.b.replace('50',D.bulkMin(S)):p.b)+'</small></div></button>').join('')+'</div>';
 $('dec').querySelectorAll('[data-k]').forEach(b=>tap(b,()=>{S.plan=b.dataset.k;store();snd('buy');prep()}));lock(400)}
/* 3) 장사 */
function open(){C={menu:P.menu.slice(),n:P.n,fo:P.fo};day()}
const hr=t=>{const h=10+Math.floor(t/60);return h<12?'오전 '+h+'시':h===12?'낮 12시':h<18?'오후 '+(h-12)+'시':h<21?'저녁 '+(h-12)+'시':'밤 9시'};
let RG0=0,ck='';function clock(){const t=hr(T);if(t!==ck&&$('clk')){ck=t;$('clk').textContent=t}const u=cl(T/660,0,1)*100,b=$('tli');if(b){b.style.width=u+'%';$('tlu').style.left=u+'%';$('tlu').style.background=T>500?'#dfe6ff':T>400?'#ff9a5a':'#ffd34a'}}
function barUp(h){const e=$('rgn');if(e){e.textContent=RG0+upN;if(h){e.parentNode.classList.remove('jnum');void e.offsetWidth;e.parentNode.classList.add('jnum')}}if($('stk'))$('stk').textContent=Math.max(0,stock);if($('sln'))$('sln').textContent=soldN;if($('msn'))$('msn').textContent=missN;if($('upn'))$('upn').textContent=upN}
function sellUI(){mode='sell';ck='';only('bar','sell');vbT=H-176;$('bar').innerHTML='<div class="r1">'+im(wxI(DY.wx))+'<span id="clk"></span><div class="tl"><i id="tli"></i><em></em><u id="tlu"></u></div><div class="rg">'+im(U('heart'))+'<span id="rgn"></span></div></div>';
 $('sell').innerHTML='<div class="pan up" id="case"><div class="t"><span>남은 붕어빵 <b id="stk"></b>개</span><span class="sp"><button id="sp2">빨리 감기</button></span></div><canvas id="pile"></canvas><div class="s"><span>판 붕어빵 <b id="sln">0</b></span><span>'+im(U('heart'))+'새 단골 <b id="upn">0</b></span><span>그냥 간 손님 <b id="msn">0</b></span></div></div>';
 const b=$('sp2');b.classList.toggle('on',!!S.fast);tap(b,()=>{S.fast=S.fast?0:1;b.classList.toggle('on',!!S.fast);snd('ui');store()});barUp()}
const cutAt=L=>L.findIndex(r=>r.res==='buy'&&r.left===0);
async function day(){const dy=DY,c=C,M=D.morning(S,dy,c);let st=M.st0,R=[],free=0,from=0,used=false,ex=0;const x={opt:null,card:null};
 reset();IS.resetPan();RG0=D.regN(S);stock=M.st0;soldN=0;upN=0;missN=0;hitN=0;T=0;snapAt=0;SNAP=null;paused=false;sellUI();PL.set(Math.max(1,stock),stock);snd('fanfare');
 if(M.ord){if(M.ord.ok){soldN=M.ord.n;upN=3;toast('축제에 보낼 '+F[M.ord.f].n+' '+M.ord.n+'개를 먼저 담았어요',2600)}else toast('약속한 '+F[M.ord.f].n+' '+M.ord.n+'개를 준비하지 못했어요…',2600);barUp()}else toast('문을 열었어요!',1200);
 const end=async rest=>{R.push(...rest);const o=D.close(S,dy,c,M,R,st,x);o.sc=D.score(o,c,R);await finish(dy,c,o)};
 const others=()=>{const a=D.noon(S,dy,c,M,0,from,480,0),b=D.evening(S,dy,c,M,0,null,ex,0);return[...(from<480?a.L:[]),...b.L]};
 for(const to of M.cd?[M.cd.at,480]:[480]){
  for(;;){const q=D.noon(S,dy,c,M,st,from,to,free),k=cutAt(q.L),L=k>=0?q.L.slice(0,k+1):q.L;await play(L,k>=0?L[k].s:to,26);R.push(...L);if(k<0){st=q.st;free=q.free;from=to;break}
   /* 낮에 벌써 다 팔렸어요 */st=0;free=L[k].s;from=L[k].p.t+.001;
   if(dy.eve&&!used){used=true;await later(350);const a=await askSold(dy,c,M,from);if(a){x.opt={more:a};st=a;stock=a;$('case').classList.toggle('last',a<=10);PL.set(a,a);barUp();free+=9;snd('sizzle');continue}}
   return end(others())}
  if(M.cd&&to===M.cd.at&&to<480){const cd=await askCard(D.CARD[M.cd.k],st);x.card=cd;if(cd.st){st=Math.max(0,st+cd.st);if(cd.sell)soldN+=-cd.st;stock=st;PL.to(stock);snd(cd.sell?'coins':'pop')}if(cd.reg){upN+=cd.reg[1];barUp(1);snd('hi')}if(cd.eve)ex=cd.eve;barUp();if(st<=0)return end(others())}}
 let opt=null;if(dy.eve&&!used){const a=await askEve(dy,c,M,st,ex);if(a==='sale')opt='sale';else if(a){opt={more:a};st+=a;stock=st;$('case').classList.toggle('last',stock<=10);PL.set(st,st);barUp();snd('sizzle')}x.opt=opt}else if(!dy.eve)toast('해가 졌어요. 문 닫을 때까지 조금 남았어요',1700);
 const q=D.evening(S,dy,c,M,st,opt,ex,free),k=cutAt(q.L),L=k>=0?q.L.slice(0,k+1):q.L;await play(L,k>=0?L[k].s:660,17);st=k>=0?0:q.st;return end(q.L)}
/* 고르는 창 (장사를 잠깐 멈춰요) */
function ask(img,rib,html,A1,B1){return new Promise(ok=>{paused=true;on('dec',1);on('sell',0);$('dec').innerHTML='<div class="pan up" style="bottom:12px"><div class="rib">'+rib+'</div><div class="q">'+im(img)+'<div>'+html+'</div></div><div class="two"><button id="qa">'+A1.n+'<small>'+A1.s+'</small></button><button id="qb" class="g">'+B1.n+'<small>'+B1.s+'</small></button></div></div>';vbT=H-292;snd('ready');
 const go=v=>{on('dec',0);on('sell',1);vbT=H-176;paused=false;ok(v)};tap($('qa'),()=>{snd('pop');go(A1.v)});tap($('qb'),()=>{snd('pop');go(B1.v)});lock(500)})}
function askEve(dy,c,M,st,ex){const g=D.eveGuess(S,dy,c,M),lo=g.lo+(ex||0),hi=g.hi+(ex||0),need=g.n*(1+(ex||0)/Math.max(1,g.p)),hot=st>need;
 const html='붕어빵이 <b>'+st+'개</b> 남았어요.<br>저녁엔 보통 <b>'+lo+'~'+hi+'명</b>이 와요.<br>'+(ex?'오늘은 손님이 더 온댔죠!':'9시까지 다 팔릴까요?'),early=!hot&&(g.p+(ex||0))*(1-st/Math.max(1,need))>3.4,keep={n:'그대로 가기',s:early?'일찍 다 팔려요\n은도장':'제값을 다 받아요\n완판하면 금도장',v:null};
 const more=need-st>13?20:10;return ask('img/st_bake.webp','저녁 6시 · 마지막 결정',html,hot?{n:'떨이 하기',s:'값을 30% 내려요\n완판하면 은도장',v:'sale'}:{n:more+'개 더 굽기',s:'반죽값이 2배예요\n다 팔면 금도장',v:more},keep)}
function askSold(dy,c,M,from){const t=hr(T),P0=M.P.filter(p=>p.t>=from).length,lo=Math.max(1,Math.floor(P0*.8)),hi=Math.ceil(P0*1.2);return ask('img/st_bake.webp','벌써 다 팔렸어요!','아직 <b>'+t+'</b>예요.<br>앞으로 <b>'+lo+'~'+hi+'명</b>쯤<br>더 올 것 같아요',{n:'20개 더 굽기',s:'반죽값이 2배예요\n조금 기다리면 돼요',v:20},{n:'문 닫기',s:'일찍 쉬어요\n은도장',v:0})}
function askCard(q,st){const no=(q.a.st&&st<-q.a.st)||(q.a.c&&S.coin<-q.a.c),im0={'🐻':AN('bear'),'🦉':AN('owl'),'🐯':AN('tiger'),'🐼':AN('panda'),'🦌':AN('deer'),'🐹':AN('hamster'),'🐿️':AN('squirrel')}[q.an];return ask(im0,q.t,nl(q.s),{n:q.a.n,s:no?(q.a.c?'장사 돈이 모자라요':'붕어빵이 모자라요'):q.a.s,v:no?q.b:q.a},{n:q.b.n,s:q.b.s,v:q.b})}
/* 4) 마감 */
/* 🙋 12/28 도와주기 한 판(사용자 '도와주기만으로 넣어줘'): 가게가 적어 준 bpGmP = {t,d,n 오늘 쓴 판,p 100%일 때 코인}로 셈해 S.hq에 적으면, 가게로 갔을 때 shop.js gmPay가 한 번만 넣어요 */
const HX=20,HX2=30,today=()=>Math.floor((Date.now()+324e5)/864e5);
function payHelp(r){let q=null;try{q=JSON.parse(localStorage.getItem('bpGmP')||'null')}catch(e){}S.re=1;if(!q||!(q.p>0))return null;
 const t=Date.now(),d=today(),L=Array.isArray(S.hq)?S.hq:[],n=(q.d===d?q.n|0:0)+L.filter(x=>x.t>q.t&&x.d===d).length,m=n<HX?1:n<HX2?.5:.2,c=Math.round(q.p*r*m);if(c>0){L.push({t,d,c,r});S.hq=L.slice(-60)}return{c,r,m,left:Math.max(0,HX-n-(c>0?1:0))}}
const payRow=p=>!p?'':'<div class="row" style="background:#fff3c9;border-radius:12px;padding:5px 8px;margin-top:3px"><span>내 가게 코인<small style="display:block;font-size:13px;line-height:1.25">'+(p.m<1?'오늘 보너스 판을 다 써서 '+Math.round(p.m*100)+'%만 받아요':'도와주기 보너스 '+p.left+'/'+HX+'판 남음')+'</small></span><b>'+im(U('coin'),'i')+' +'+fmt(p.c)+'</b></div>';
/* 별 선물 가구를 이미 받았나 (가게 기록은 읽기만) */
const hasFu=k=>{try{const v=JSON.parse(localStorage.getItem('bpShopPubV1')||'null');return!!(v&&v.bzg&&v.bzg[k])}catch(e){return false}};
async function finish(dy,c,o){const why=D.why(S,dy,c,o),r0=D.regN(S),c0=S.coin;D.apply(S,dy,c,o);o.pay=payHelp(o.sc);
 {const w=week(dy.d),b=PH&&PH.w===w&&(PH.tw|0)===(S.tw|0)?PH:null,val=o.stamp*1000+o.sold;if(SNAP&&(!b||val>b.v)){PH={w,v:val,d:dy.d,src:SNAP,tw:S.tw|0};try{localStorage.setItem(PK,JSON.stringify(PH))}catch(e){}}}store();
 if(o.stamp){await later(260);const s=$('slam');s.innerHTML='완판<small>'+(o.stamp===2?'금도장':'은도장')+'</small>';s.className='stp'+(o.stamp===1?' s1':'');void s.offsetWidth;s.classList.add('on');snd('place');vib([30,50,60]);setTimeout(()=>{snd(o.stamp===2?'fanfare':'win');if(window.JUICE)JUICE.confetti(o.stamp===2?120:50)},230/(spd>1?spd:1));CU.forEach(q=>{if(q.st!=='out')say(q,['와!','완판이다!','축하해요!'][q.id%3],1.6)});await later(1750);s.classList.remove('on')}
 else{toast('밤 9시, 문을 닫을 시간이에요',1500);snd('ui');await later(1300)}
 closeUI(dy,c,o,why,r0,c0)}
const HERO=o=>o.stamp&&o.left>0?['img/cook1.webp','거의 다 팔았어요!<br>남은 '+o.left+'개는 우리 간식']:o.stamp===2?['img/cook1.webp','마지막 하나까지<br>다 팔았어요!']:o.stamp===1?['img/cook2.webp',o.sale?'값을 내려서<br>다 팔았어요':o.gone>3?'일찍 다 팔려서<br>'+o.gone+'명이 돌아갔어요':'다 팔았어요!']:o.left>=12?['img/st_bake.webp','오늘은 조금<br>많이 구웠어요']:['img/st_bake.webp','아깝다!<br>'+o.left+'개만 더 팔면 완판'];
function closeUI(dy,c,o,why,r0,c0){mode='end';only('end');hud(dy.d);$('cn').textContent=fmt(c0);vbT=300+EXT*.5;const h=HERO(o),w0=dy.d-dy.wd,nx=D.dayOf(S),E=nx.ev&&D.EV[nx.ev],W=D.WX[nx.wx];let run=0;for(let i=S.st.length-1;i>=0&&S.st[i]>0;i--)run++;
 const wk=[0,1,2,3,4,5,6].map(i=>{const k=w0+i,s=S.st[k];return'<div class="'+(k===dy.d&&s?'now':'')+'"><i class="'+(k<S.st.length?'s'+s:'')+'">'+(k<S.st.length?(s?'완판':'·'):'')+'</i>'+D.WDN[i]+'</div>'}).join('');
 const tm=[(E?E.n:nx.wd>=0&&!E?D.WDN[nx.wd]+'요일':''),(nx.newG&&nx.newG[0]?D.GN[nx.newG[0]]+' 손님이 처음 와요':nx.newSl?'메뉴판이 세 칸으로 넓어져요':nx.newFocus?"'힘줄 곳'을 고를 수 있어요":nx.lu&&nx.ev!=='exam'&&nx.ev!=='cram'?'급식은 '+D.LU[nx.lu].n+' · '+D.LU[nx.lu].s:E?E.s:D.note(S,'wd_'+nx.wd).t.replace(/^.요일에는 /,'').replace(/<\/?b>/g,''))];
 $('end').innerHTML='<div class="dim"></div><div class="pan up" style="bottom:12px"><div class="rib">'+D.WDN[dy.wd]+'요일 장사 끝!</div><div class="hero">'+im(h[0])+'<div>'+h[1]+(run>1?'<br><b>'+run+'일째 완판</b>':'')+'</div>'+(o.stamp?'<div class="stp'+(o.stamp===1?' s1':'')+'">완판<small>'+(o.stamp===2?'금도장':'은도장')+'</small></div>':'')+'</div>'+
 '<div class="cr"><div class="row"><span>판 붕어빵</span><span><b>'+o.sold+'개</b>'+(o.left>0?' <small>'+o.left+'개 남음</small>':'')+'</span></div><div class="row"><span>번 돈</span><b>'+im(U('bag'),'i')+' <span id="mny">0</span></b></div><div class="row"><span>단골</span><b>'+im(U('heart'),'i')+' '+r0+' → <span id="rgs">'+r0+'</span>명</b></div>'+payRow(o.pay)+'</div>'+
 '<div class="cr" style="margin-top:8px">'+why.map(q=>'<div class="why">'+im(q.h?U('h_'+q.h):U(q.i))+'<div>'+q.t+'</div></div>').join('')+(o.learn&&D.note(S,o.learn)?'<div class="why" style="background:#fff3c9;border-radius:0 0 14px 14px">'+im(U('book'))+'<div><small style="color:#a8541f">수첩에 새로 적었어요</small>\n'+D.note(S,o.learn).t+'</div></div>':'')+'</div>'+
 '<div class="wk" style="margin-top:10px">'+wk+'</div><div class="tmr">'+im(wxI(nx.wx))+'<div>내일은 '+W.n+', '+tm[0]+'<small>'+tm[1]+'</small></div>'+(canBuy()?'<button class="pill" id="up" style="margin-left:auto;background:#ffe08a">'+im(U('toolbox'))+'장사 도구</button>':'')+'</div><div style="display:flex;gap:8px"><button class="btn mint sm" id="bke" style="flex:0 0 112px;height:60px;font-size:18px">가게로</button><button class="btn" id="nx" style="height:60px">'+(dy.wd===6?'붕어빵 신문 보기':'다음 날')+'</button></div></div>';
 setTimeout(()=>{if(window.JUICE){JUICE.count($('mny'),0,o.net,v=>(v>=0?'+':'−')+fmt(Math.abs(v)),700);JUICE.count($('cn'),c0,S.coin,fmt,900);JUICE.count($('rgs'),r0,D.regN(S),v=>v,700)}else{$('mny').textContent=fmt(o.net)}snd('coins')},350);
 if(o.stamp)setTimeout(()=>snd('place'),620);
 tap($('nx'),()=>{snd('pop');after(dy,o)});tap($('bke'),()=>{snd('tap');after(dy,o,1)});tap($('up'),()=>{snd('tap');shop(()=>{on('mod',0);$('up')&&!canBuy()&&($('up').style.display='none');hud()},1)});lock(600)}
/* 가게로를 눌러도 별 선물·신문은 보고 가요 */
async function after(dy,o,out){for(const s of o.stars||[])await starPop(s);if(dy.wd===6)await news(dy);if(!S.tw&&dy.d===D.LAST-1){result();return}if(newTown()&&!out){if(await townOpen())return}if(out)goShop();else prep()}
/* 별 */
const STX1=['','학생들이 학교가 끝나면\n우리 가게로 뛰어와요','선생님들도\n우리 가게를 칭찬해요','우주 생쥐 토토가\n로켓을 선물하고 갔어요!'],STX=['','골목 사람들이\n우리 가게를 알아보기 시작했어요','이제 단골이\n다른 단골을 데려와요','골목에서 제일\n사랑받는 가게가 됐어요!'];
function starPop(n){return new Promise(ok=>{const g=n*3000;S.coin+=g;store();on('mod',1);$('mod').innerHTML='<div class="dim"></div><div class="pan up" style="top:'+(190+EXT/2)+'px"><div class="rib">'+TN()+' 별 '+['','하나','둘','셋'][n]+'!</div><div class="stars" style="margin:6px 0 10px">'+[1,2,3].map(i=>'<img src="img/fl/star.webp" alt="" class="'+(i<=n?'on':'')+'" style="animation-delay:'+(i===n?.35:0)+'s">').join('')+'</div><div style="color:#fff1d6;text-align:center;font-size:18px;line-height:1.5">'+D.starsOf(S)[n-1].s+' 달성!<br><span style="font-size:16px;color:#cfd4ee">'+nl((S.tw?STX1:STX)[n])+'</span></div><div class="prz">'+im(FU(D.ITEM[S.tw|0][n-1]))+'<div>기념 가구<b>'+D.INM[D.ITEM[S.tw|0][n-1]]+'</b><small>'+(hasFu(D.ITEM[S.tw|0][n-1])?'이미 받은 가구예요':'내 가게로 가면 받아요')+'</small></div></div><div class="chips" style="margin:9px 0 11px"><span>'+im(U('gift'))+'이웃들의 선물 '+im(U('bag'))+fmt(g)+'</span></div><button class="btn" id="sk">좋아요</button></div>';snd('fanfare');if(window.JUICE)JUICE.confetti(110);tap($('sk'),()=>{snd('pop');on('mod',0);hud();ok()});lock(600)})}
/* 5) 신문 */
const QUO={stu:['rabbit','시험 끝나면 무조건 여기예요','토끼 학생'],off:['fox','퇴근길이 기다려져요','여우 대리님'],eld:['owl','옛날 그 맛이 나는구먼','부엉이 할머니'],fam:['pig','아이가 꼬리부터 먹어요','돼지네 가족'],tou:['penguin','이거 먹으러 또 왔어요','펭귄 여행객']};
function news(dy){return new Promise(ok=>{const w=week(dy.d),L=S.hist.slice(-7),b=L.slice().sort((a,z)=>(z.st*1000+z.sold)-(a.st*1000+a.sold))[0],net=L.reduce((a,q)=>a+q.net,0),st=L.filter(q=>q.st).length,up=L.reduce((a,q)=>a+q.up-q.dn,0),pc={};L.forEach(q=>pc[q.pop]=(pc[q.pop]||0)+1);const pop=+Object.entries(pc).sort((a,z)=>z[1]-a[1])[0][0];
 const ad={sun:'햇살 좋은',cloud:'구름 낀',rain:'비 오는',snow:'눈 오는',cold:'꽁꽁 언'}[b.wx],dn=b.ev==='market'?'장날':b.ev==='fest'?'축제 날':D.WDN[b.d%7]+'요일',h1=ad+' '+dn+',\n'+F[b.pop].n+' 붕어빵'+(b.st===2?' 완판!':b.sold>40?'에 줄 섰다':' 솔솔');
 on('mod',1);$('mod').innerHTML='<div class="dim" style="background:rgba(18,16,34,.68)"></div><div class="np" style="top:'+(44+EXT*.35)+'px"><div class="mast">붕어빵 신문<div><span>'+TN()+'판</span><span>'+w+'주차 결산</span><span>한 부 300원</span></div></div><div class="hl">'+h1+'</div><div class="ph" id="nph"></div><div class="cap">'+D.WDN[b.d%7]+'요일 '+esc(NAME)+'. '+D.GN[b.g]+' 손님이 가장 많았다.<br>이날 하루에만 '+b.sold+'개가 팔렸다.</div><div class="c3"><div>번 돈<b>'+fmt(net)+'</b></div><div>완판<b>'+st+'번</b></div><div>새 단골<b>'+(up>0?up:0)+'명</b></div><div>인기 맛<b>'+F[pop].n+'</b></div></div>'+
 (w===1&&!S.tw?'<div class="nx">'+im(U('school'))+'<div><span>다음 주</span> 금요일은 학교 축제예요.<br>'+'초코 25개 주문이 미리 들어왔어요.</div></div>':'<div class="nx">'+im(U('town'))+'<div><span>'+TN()+' 소식</span> '+esc(NAME)+(D.jong(NAME)?'이':'가')+'<br>'+(w===2?'2주를 꽉 채웠다. '+(S.tw?'학교 앞이 시끌시끌해졌다.':'골목이 든든해졌다.'):w+'주째 문을 열었다. 줄이 길어졌다.')+'</div></div>')+'<div class="nx" style="border-top:1px solid #b8a27c;padding-top:7px;margin-top:8px">'+im(U('h_'+QUO[b.g][0])).replace('<img','<img style="height:34px;margin:0 6px"')+'<div>“'+QUO[b.g][1]+'”<br><small style="color:#7a6040;font-size:13.5px">'+QUO[b.g][2]+'</small></div></div></div><div style="position:absolute;left:20px;right:20px;bottom:24px"><button class="btn" id="nk">'+(w===2&&!S.tw?'2주 돌아보기':'좋아요')+'</button></div>';
 if(PH&&PH.src&&PH.w===w&&(PH.tw|0)===(S.tw|0))$('nph').style.backgroundImage='url('+PH.src+')';snd('flip');setTimeout(()=>snd('win'),380);tap($('nk'),()=>{snd('pop');on('mod',0);ok()});lock(700)})}
/* 6) 첫 2주 돌아보기 */
const FUN=['또 하고 싶어요','그냥 그래요','지루해요'];
function result(){mode='end';only('end');hud();vbT=300;const L=S.hist,gd=S.st.filter(x=>x===2).length,sv=S.st.filter(x=>x===1).length;
 $('end').innerHTML='<div class="dim"></div><div class="pan up" style="bottom:12px"><div class="rib">골목 2주 장사 끝!</div><div class="stars" style="margin:2px 0 9px">'+[1,2,3].map(i=>'<img src="img/fl/star.webp" alt="" class="'+(i<=S.star?'on':'')+'" style="animation-delay:'+(i*.25)+'s">').join('')+'</div><div class="cr"><div class="row"><span>단골</span><b>'+im(U('heart'),'i')+' '+D.regN(S)+'명</b></div><div class="row"><span>완판 도장</span><b>금 '+gd+' · 은 '+sv+'</b></div><div class="row"><span>번 돈</span><b>'+im(U('bag'),'i')+' '+fmt(L.reduce((a,q)=>a+q.net,0))+'</b></div></div>'+
 '<div class="h" style="justify-content:center;font-size:18px;margin-top:13px">하루 장사, 어땠어요?</div><div class="fcs">'+[['love',0],['smile',1],['f_sweat',2]].map(q=>'<button data-u="'+q[1]+'">'+im(U(q[0]))+FUN[q[1]]+'</button>').join('')+'</div><div style="color:#cfd4ee;font-size:14.5px;text-align:center;margin:10px 0 9px">이제부터는 날마다 다른 날씨와 소식이 와요</div><div style="display:flex;gap:8px"><button class="btn mint sm" id="bkr" style="flex:0 0 112px;height:62px;font-size:18px">가게로</button><button class="btn" id="ct" style="height:62px">계속 장사하기</button></div></div>';
 const mk=()=>$('end').querySelectorAll('[data-u]').forEach(b=>b.classList.toggle('on',+b.dataset.u===S.fun));$('end').querySelectorAll('[data-u]').forEach(b=>tap(b,()=>{S.fun=+b.dataset.u;store();snd('pop');mk();toast('고마워요!',1100)}));mk();
 tap($('ct'),()=>{snd('pop');newTown()?home():prep()});tap($('bkr'),()=>{snd('tap');goShop()});snd('fanfare');if(window.JUICE)JUICE.confetti(130);lock(700)}
/* 처음 한 번: 무엇을 하는지 */
function intro(){on('mod',1);$('mod').innerHTML='<div class="dim"></div><div class="pan up" style="bottom:12px"><div class="rib">하루 장사</div><div class="q" style="font-size:17px">'+im('img/st_bake.webp')+'<div>오늘 <b>누가 올지</b> 보고<br><b>메뉴</b>와 <b>개수</b>를 골라요.<br>다 팔면 <b>완판 도장</b>!</div></div><div class="cr" style="margin:10px 0 10px">'+[['shop','내 가게에서 그대로 장사해요'],['clock','하루는 1분쯤이면 끝나요'],['bag','번 돈으로 장사 도구를 사요<br><small style="color:#8a5a30">게임 코인과는 따로 모여요</small>']].map(q=>'<div class="nt">'+im(U(q[0]))+'<div>'+q[1]+'</div></div>').join('')+'</div><button class="btn glow" id="ih">해 볼래요</button></div>';tap($('ih'),()=>{S.seen.hi=1;store();snd('pop');on('mod',0);prep()});lock(300)}
/* ---------- 동네 (12/27) ---------- */
const newTown=()=>D.opened(S,1)&&!S.seen.t1;
function move(t){if(!D.goTown(S,t))return;store();on('mod',0);snd('fanfare');home();if(t===1&&!S.seen.s1)schoolIntro()}
function townOpen(){return new Promise(ok=>{S.seen.t1=1;store();on('mod',1);$('mod').innerHTML='<div class="dim"></div><div class="pan up" style="bottom:12px"><div class="rib">새 동네가 열렸어요!</div><div class="q" style="font-size:17px">'+im(TI(1)).replace('<img','<img style="height:128px"')+'<div><b>학교 앞</b>에도<br>가게를 열 수 있어요.<br>골목은 언제든 다시<br>돌아올 수 있어요.</div></div><div style="display:flex;gap:8px;margin-top:10px"><button class="btn mint sm" id="tn" style="flex:0 0 112px;height:60px;font-size:18px">다음에</button><button class="btn glow" id="ty" style="height:60px">가 볼래요</button></div></div>';snd('fanfare');if(window.JUICE)JUICE.confetti(90);tap($('ty'),()=>{ok(true);move(1)});tap($('tn'),()=>{snd('tap');on('mod',0);if(mode==='home')home();ok(false)});lock(500)})}
function schoolIntro(){on('mod',1);$('mod').innerHTML='<div class="dim"></div><div class="pan up" style="bottom:12px"><div class="rib">학교 앞</div><div class="cr" style="margin:4px 0 10px">'+[[U('school'),'손님 <b>절반이 학생</b>이에요'],[U('lu_tray'),'그날 <b>급식</b>을 보면 학생이 배고플지,<br>어떤 맛에 질렸을지 알 수 있어요'],[U('clock'),"학교가 끝나는 3~5시에 몰려요.<br>줄이 길 땐 <b>'빠르게'</b>가 좋아요"],[U('heart'),'단골과 별은 <b>새로</b> 모아요.<br>장사 돈과 도구는 그대로 써요']].map(q=>'<div class="nt">'+im(q[0])+'<div>'+q[1]+'</div></div>').join('')+'</div><button class="btn glow" id="ih">좋아요</button></div>';tap($('ih'),()=>{S.seen.s1=1;store();snd('pop');on('mod',0);home()});lock(300)}
function towns(){win('어느 동네로 갈까요?',D.TOWN.map((t,i)=>{const op=D.opened(S,i),v=D.townS(S,i),cur=(S.tw|0)===i;return'<div class="li tw'+(op?'':' lk')+'"><img src="'+TI(i)+'" alt=""><div>'+t.n+' <span class="ts">'+starI(v?v.star|0:0)+'</span><small>'+(op?t.s+(v?'<br>단골 '+D.regN(v)+'명 · '+(v.d|0)+'일째':''):'골목에서 별 3개를 모으거나<br>2주를 채우면 열려요')+'</small></div>'+(cur?'<span class="hr">여기예요</span>':op?'<button data-t="'+i+'">가기</button>':im(U('lock')).replace('<img','<img style="height:34px;width:60px"'))+'</div>'}).join('')+'<div style="color:#cfd4ee;font-size:14.5px;text-align:center;margin:7px 0 3px">단골과 별은 동네마다 따로 남아 있어요</div>');$('mod').querySelectorAll('[data-t]').forEach(b=>tap(b,()=>move(+b.dataset.t)))}
/* ---------- 가게로 돌아가기 · 폰 뒤로 가기 ---------- */
let gd=0,bye=0;const toGame=()=>location.replace('shop.html');
function goShop(){if(bye)return;bye=1;store();if(gd){try{history.back()}catch(e){}setTimeout(toGame,400)}else toGame()}
const guard=()=>{if(gd||bye)return;try{history.pushState({day:1},'');gd=1}catch(e){}};document.addEventListener('pointerdown',guard,true);
/* 뒤로: 떠 있는 창 닫기 → 장사 중이면 묻기 → 아침이면 앞 화면 → 그 밖에는 가게로 */
addEventListener('popstate',()=>{gd=0;if(bye){toGame();return}if($('mod').classList.contains('on')){guard();const x=$('mx')||$('qn');if(x)x.click();else if($('ih'))goShop();return}if(mode==='sell'){guard();quit();return}if(mode==='prep'){guard();snd('tap');home();return}goShop()});
function quit(){const was=paused;paused=true;on('mod',1);$('mod').innerHTML='<div class="dim"></div><div class="pan up" style="top:'+(250+EXT/2)+'px"><div class="rib">가게로 갈까요?</div><div style="color:#fff1d6;text-align:center;font-size:17px;line-height:1.5;margin:2px 0 12px">장사하던 오늘은 저장되지 않아요.<br>다음에 오늘 아침부터 다시 해요.</div><div style="display:flex;gap:8px"><button class="btn mint sm" id="qy" style="flex:0 0 130px;height:60px">가게로</button><button class="btn" id="qn" style="height:60px;font-size:22px">계속 장사하기</button></div></div>';tap($('qn'),()=>{snd('pop');on('mod',0);paused=was});tap($('qy'),()=>{snd('tap');goShop()});lock(250)}
/* ---------- 작은 창: 별 목표 · 수첩 · 장사 도구 ---------- */
function win(t,html,close){on('mod',1);$('mod').innerHTML='<div class="dim" id="md"></div><div class="pan up" style="bottom:12px"><button class="x" id="mx"></button><div class="rib">'+t+'</div>'+html+'</div>';const f=()=>{snd('tap');on('mod',0);close&&close()};tap($('mx'),f);tap($('md'),f);lock(260)}
function goals(){snd('tap');win(TN()+' 별 목표','<div class="cr">'+D.starsOf(S).map((q,i)=>'<div class="row"><span class="gl"><img src="img/fl/star.webp" alt="" style="height:26px;'+(i<S.star?'':'filter:grayscale(1) opacity(.45)')+'"><img src="'+FU(D.ITEM[S.tw|0][i])+'" alt="" style="height:46px;width:46px;object-fit:contain"><span>'+q.s+'<small>선물: '+D.INM[D.ITEM[S.tw|0][i]]+'</small></span></span><b>'+(i<S.star?'받았어요':D.starV(S,q)+' / '+q.n)+'</b></div>').join('')+'</div><div style="color:#cfd4ee;font-size:14.5px;text-align:center;margin:9px 0 3px;line-height:1.5">완판 도장은 구운 붕어빵을 다 팔면 받아요.<br>별을 받으면 <b style="color:#ffd34a">내 가게에 놓는 기념 가구</b>를 받아요.</div>')}
function notes(){const dy=D.dayOf(S),row=(ok,i,t)=>'<div class="nt'+(ok?'':' q0')+'">'+im(ok?i:U('lock'))+'<div>'+(ok?t:'아직 몰라요')+'</div></div>';win('장사 수첩','<div class="scr" style="max-height:'+(470+EXT)+'px"><div class="h" style="margin-top:2px">손님이 제일 좋아하는 맛</div><div class="cr">'+D.G.map(g=>row(dy.g.includes(g),U('h_'+D.FACE[g]),D.GN[g]+' <b>'+F[D.BEST[g]].n+'</b>')).join('')+'</div><div class="h">날씨</div><div class="cr">'+['wx_rain','wx_snow','wx_cold'].map(k=>row(S.know[k],U(D.NOTE[k].i),D.NOTE[k].t)).join('')+'</div>'+(S.tw===1?'<div class="h">급식</div><div class="cr">'+Object.values(D.LU).map(q=>row(1,U(q.i),q.t)).join('')+'</div>':'')+'<div class="h">요일</div><div class="cr">'+[0,1,2,3,4,5,6].map(i=>row(S.know['wd_'+i],U('cal'),D.note(S,'wd_'+i).t)).join('')+'</div><div class="h">요령</div><div class="cr">'+row(S.d>=3,U('people'),D.NOTE.door.t)+'</div></div>')}
function shop(close,keep){const draw=()=>{const h='<div style="display:flex;justify-content:center;margin:-2px 0 8px"><span class="pill">'+im(U('bag'))+'장사 돈 '+fmt(S.coin)+'</span></div>'+D.TOOL.map(t=>{const l=S.tool[t.k],p=t.p[l],mx=l>=2;return'<div class="li">'+im(t.im?'img/'+t.im+'.webp':U(t.i))+'<div>'+t.n+(l?'<em>'+l+'단계</em>':'')+'<small>'+(mx?t.d[1]:t.d[l])+'</small></div>'+(mx?'<span style="width:104px;text-align:center;color:#2f8a4a;font-size:16px">다 샀어요</span>':'<button data-b="'+t.k+'" class="'+(S.coin<p?'no':'')+'">'+im(U('bag'))+fmt(p)+'</button>')+'</div>'}).join('');win('장사 도구',h,close);$('mod').querySelectorAll('[data-b]').forEach(b=>tap(b,()=>{const t=D.TOOL.find(q=>q.k===b.dataset.b),p=t.p[S.tool[t.k]];if(S.coin<p){snd('no');toast('장사 돈이 '+fmt(p-S.coin)+' 모자라요',1500);return}S.coin-=p;S.tool[t.k]++;store();snd('buy');if(window.JUICE)JUICE.confetti(36);hud();draw();toast(t.n+' '+S.tool[t.k]+'단계! '+t.d[S.tool[t.k]-1],1900)}))};draw()}
/* ---------- 화면 맞추기 ---------- */
function fit(){const b=document.body,w=b.clientWidth,h=window.visualViewport?Math.min(b.clientHeight,Math.round(visualViewport.height)):b.clientHeight,ex=cl(h*450/w-800,0,240);EXT=ex>6?Math.round(ex):0;H=800+EXT;SC=Math.min(w/450,h/H);const x=$('box');x.style.height=H+'px';x.style.transform='translate('+(w-450*SC)/2+'px,'+(h-H*SC)/2+'px) scale('+SC+')';x.style.borderRadius=EXT||w<=450*SC+2?'0':'';if(window.HD)HD.set(H);if(mode==='home')vbT=HB();else if(mode==='sell')vbT=H-176}
addEventListener('resize',fit);if(window.visualViewport)visualViewport.addEventListener('resize',fit);
/* 손가락: 끌면 가게 둘러보기 · 두 손가락이면 크게 작게 (가게 첫 화면과 같아요) · 손님을 톡 하면 인사 (점수와 상관없어요) */
function hi(x,y){const tw=TWI();let b=null,d=tw*.42;for(const c of CU||[]){if(c.x==null)continue;const p=IS.iso(c.x,c.y),q=Math.hypot(p.x-x,p.y-tw*.4-y);if(q<d){d=q;b=c}}if(b&&!(b.ask&&LN[0]===b)){say(b,['안녕하세요!','헤헤','붕어빵 최고!','배고파요~','좋은 냄새!'][Math.floor(Math.random()*5)],1.3);snd('pop')}}
{const pts=new Map();let dr=null,pin=0;const pt=e=>{const q=cv.getBoundingClientRect();return{x:(e.clientX-q.left)/q.width*450,y:(e.clientY-q.top)/q.height*H}},two=()=>{const [a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
cv.addEventListener('pointerdown',e=>{const p=pt(e);pts.set(e.pointerId,p);try{cv.setPointerCapture(e.pointerId)}catch(_){}if(pts.size===2){pin=two();dr=null}else if(pts.size===1)dr={id:e.pointerId,x:p.x,y:p.y,lx:p.x,ly:p.y,mv:0}});
cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const p=pt(e);pts.set(e.pointerId,p);if(pin&&pts.size>=2){const d=two();if(d>10&&pin>10)IS.zoom(d/pin);pin=d;return}if(!dr||dr.id!==e.pointerId)return;if(!dr.mv&&Math.hypot(p.x-dr.x,p.y-dr.y)>9)dr.mv=1;if(dr.mv&&IS.canPan())IS.pan(p.x-dr.lx,p.y-dr.ly);dr.lx=p.x;dr.ly=p.y});
const up=(e,ok)=>{pts.delete(e.pointerId);if(pts.size<2)pin=0;if(!dr||dr.id!==e.pointerId)return;const d=dr;dr=null;if(ok&&!d.mv)hi(d.x,d.y)};cv.addEventListener('pointerup',e=>up(e,1));cv.addEventListener('pointercancel',e=>up(e,0));
cv.addEventListener('wheel',e=>{e.preventDefault();IS.zoom(Math.exp(-e.deltaY*.0015))},{passive:false});try{document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false})}catch(_){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)store()});addEventListener('pagehide',store);
/* ---------- 시작 ---------- */
QL=null;look();IS.setFloor(0,LK.st,0);IS.draw(0,LK,FUR,{top:64,bottom:446,vil:1,noCust:true});QL=IS.qLine(FUR);seats();fit();VB=vbT=HB();IS.draw(0,LK,FUR,{top:64,bottom:VB,vil:1,noCust:true});reset();
[...F.map((_,i)=>FL(i)),...D.G.map(g=>AN(D.FACE[g])),U('fish'),U('coin'),U('heart'),...RX.map(U)].forEach(pic);
$('hn').textContent=NAME;home();if(!S.seen.hi)intro();
requestAnimationFrame(frame);
{const bye=()=>{const b=$('boot');if(b){b.style.opacity=0;setTimeout(()=>b.remove(),380)}};const t0=performance.now(),k=setInterval(()=>{if((pic(FL(0))&&window.ART_IMG['st_bake']&&ART_IMG.st_bake.complete&&performance.now()-t0>500)||performance.now()-t0>4000){clearInterval(k);bye()}},80)}
window.__day={get S(){return S},set S(v){S=v},D,home,prep,get DY(){return DY},get P(){return P},set spd(v){spd=v},get T(){return T},set T(v){T=v},get mode(){return mode},get stock(){return stock},get CU(){return CU},get LN(){return LN},store,result,news,starPop,shop,notes,goals,quit,goShop,LK,FUR,get SEAT(){return SEAT},get QL(){return QL},get C(){return C},IS,get shown(){return[stock,soldN,upN]},set WX(v){WX=v}};
})();
