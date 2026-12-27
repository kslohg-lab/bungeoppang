/* ===== 골목 손수레 — 화면 (12/27 출시 6.73.0). 규칙은 js/golmok.js · 들어오는 길은 가게 첫 화면 [골목 손수레](shop.js gmGo) =====
   아침 안내 → 장사(내가 굽는 때를 정해요) → 마감 → 저녁 장보기 → 다음 날. 저장은 bpGolmok 하나 */
(()=>{
const $=id=>document.getElementById(id),P=GOL.P,U=k=>'img/ui/'+k+'.webp',fmt=n=>Math.round(n).toLocaleString('ko-KR'),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const im=(s,c)=>'<img src="'+s+'"'+(c?' class="'+c+'"':'')+' alt="">',snd=(k,o)=>{if(window.AUDIO)AUDIO.sfx(k,o)},vib=v=>{if(window.AUDIO)AUDIO.vib(v)};
/* ---------- 저장 ---------- */
const KEY='bpGolmok',DEF=()=>({v:1,day:1,coin:500,up:{},seed:Math.floor(Math.random()*1e9),best:{},snap:null,seen:{},buy:0,so:0,v2:1});
let S=(()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.v===1&&v.up&&Number.isInteger(v.day)&&v.day>=1&&Number.isFinite(v.coin)){/* 출시 전에 이틀을 끝까지 해 본 기록은 3일째부터 이어서 */if(!v.v2&&v.day===2&&v.best&&v.best[2]&&!v.buy){v.day=3;v.snap=null}v.v2=1;return Object.assign(DEF(),v)}}catch(e){}return DEF()})();
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
/* 🌱 12/27 사용자 '초반 메인 게임으로': 가게가 아직 없는 사람(처음 온 분)은 여기서 첫 장사 → 가게 열기(shop.js f1Begin).
   S.f 1 = 첫날 하는 중 · 2 = 끝남(가게를 열 수 있음), S.g = 가게에 넣어 줄 선물 코인 (예전 첫 판과 같은 2,000~3,000) */
const FST=(()=>{try{const o=JSON.parse(localStorage.getItem('bpShopPubV1')||'null');return !(o&&o.name)}catch(e){return false}})();if(FST&&!S.f)S.f=1;
/* 바로 폰에 적어 둬요(bpFunQ): 서버 연결 전에 나가거나 가게로 넘어가도 다음 화면에서 보내게 */const fun=k=>{try{const a=JSON.parse(localStorage.getItem('bpFunQ')||'[]'),q=Array.isArray(a)?a:[];if(!q.includes(k))q.push(k);localStorage.setItem('bpFunQ',JSON.stringify(q.slice(-30)));if(window.FUNGO)window.FUNGO()}catch(e){}};
if(FST){fun('c1');try{const C=window.Capacitor;if(C&&typeof C.isNativePlatform==='function'&&C.isNativePlatform())fun('c0');else if(/iPhone|iPad|iPod/i.test(navigator.userAgent))fun('s0')}catch(e){}}
if(S.f)import('./gmstat.js?v=1').catch(()=>{});
/* 내 가게 이름과 사장님 모습은 읽기만 */
const MY=(()=>{try{const o=JSON.parse(localStorage.getItem('bpShopPubV1')||'null')||{};return{n:typeof o.name==='string'&&o.name.trim()?o.name.trim().slice(0,12):'골목 붕어빵',c:'cook'+(1+cl(o.cook|0,0,3))}}catch(e){return{n:'골목 붕어빵',c:'cook1'}}})();
/* ---------- 화면 크기 ---------- */
/* 12/27 사용자 '굽는 버튼이 너무 밑이라 화면 전환과 겹쳐 잘 안 눌려요': 폰 맨 아래 쓸기 자리(약 40px)만큼 B를 비우고 판을 올려요 */
let H=800,SH=500,B=0;const box=$('box');
function fit(){const w=document.body.clientWidth,h=window.visualViewport?Math.min(document.body.clientHeight,Math.round(visualViewport.height)):document.body.clientHeight,ex=Math.max(0,Math.min(240,h*450/w-800)),BH=800+Math.round(ex),sc=Math.min(w/450,h/BH);H=BH;const ib=parseFloat(getComputedStyle(document.documentElement).paddingBottom)||0;B=Math.round(Math.max(10,24+Math.min(26,ex*.18)-ib/sc));SH=H-296-B;box.style.setProperty('--b',B+'px');box.style.height=H+'px';box.style.transform='translate('+(w-450*sc)/2+'px,'+(h-H*sc)/2+'px) scale('+sc+')';box.style.borderRadius=ex?0:'';$('sc').style.height=SH+'px'}
addEventListener('resize',()=>{fit();scene()});if(window.visualViewport)visualViewport.addEventListener('resize',()=>{fit()});
/* ---------- 골목 그림 (바닥에서부터 높이 y) ---------- */
const CX=322,CY=146,Q0={x:212,y:128},SL=i=>({x:Q0.x-(S.up.move?34:0)-i*(S.up.move?34:38),y:Q0.y-(S.up.move?16:0)-i*(S.up.move?16:18)}); /* 줄 서는 자리: 손수레 앞에서 왼쪽 아래로 */
const PI=(src,x,y,h,z,o='')=>'<img src="'+src+'" alt="" style="left:'+x+'px;bottom:'+y+'px;height:'+h+'px;z-index:'+(z!=null?z:500-y)+';transform:translateX(-50%)'+o+'">',SHD=(x,y,w)=>'<i class="sh" style="left:'+(x-w/2)+'px;bottom:'+(y-w*.13)+'px;width:'+w+'px;height:'+w*.3+'px"></i>';
const SIT=(k,x,y,h,i,fl)=>'<div data-sit="'+k+'" style="left:'+x+'px;bottom:'+y+'px;height:'+h+'px;z-index:'+(501-y)+';transform:translateX(-50%)'+(fl?' scaleX(-1)':'')+'"></div>';
const NB={2:['img/vil/bakery.webp','옆집 빵집이 문을 열었어요!'],3:['img/vil/flower.webp','골목에 꽃집이 생겼어요!'],4:['img/fu/fountain.webp','골목에 분수가 생겼어요!'],5:['img/ui/party.webp','골목에 축제 등이 걸렸어요!']};
/* 골목 위를 가로지르는 전구 줄 (직접 그림) */
const FEST=()=>{const C=['#ffd34a','#ff8a7a','#8ee0a0','#8ac8ff','#ffb0d8'],L=(x0,y0,x1,y1,d,n)=>{let s='<path d="M'+x0+' '+y0+' Q'+(x0+x1)/2+' '+((y0+y1)/2+d*2)+' '+x1+' '+y1+'" fill="none" stroke="#6a4020" stroke-width="2.5"/>';for(let i=1;i<n;i++){const t=i/n,x=(1-t)*(1-t)*x0+2*t*(1-t)*(x0+x1)/2+t*t*x1,y=(1-t)*(1-t)*y0+2*t*(1-t)*((y0+y1)/2+d*2)+t*t*y1;s+='<circle cx="'+x+'" cy="'+(y+8)+'" r="6.5" fill="'+C[i%5]+'" stroke="#7a4a22" stroke-width="1.6"/><circle cx="'+(x-2)+'" cy="'+(y+6)+'" r="1.8" fill="#fff"/>'}return s};
 return'<svg viewBox="0 0 450 130" width="450" height="130" style="left:0;bottom:'+(CY+148)+'px;z-index:497;pointer-events:none">'+L(66,18,226,30,15,8)+L(226,30,396,14,17,9)+'</svg>'};
function scene(){const u=S.up,far=SH>560?1:0;let h='<div class="pl" style="top:'+(SH-760)+'px"><i></i></div>';
 /* 🏘️ 12/27 날마다 골목이 자라요: 2일 빵집이 문을 열고 · 3일 꽃집 · 4일 분수 · 5일 축제 등 */const dy=S.day,shut=';filter:brightness(.82) saturate(.55)';
 h+=(dy>2?PI('img/vil/flower.webp',58,CY+124,148,2):PI('img/vil/tree.webp',46,CY+128,150,2))+PI('img/vil/house.webp',414,CY+150,158,2)+PI('img/vil/bakery.webp',196,CY+232,150,1,dy>1?'':shut)+PI('img/vil/bush.webp',dy>2?140:112,CY+(dy>2?112:136),48,3)+(dy>3?SHD(72,72,92)+PI('img/fu/fountain.webp',72,62,92,436):'')+(dy>4?FEST():'')+PI('img/vil/lamp.webp',392,CY+92,112,4);
 if(far)h+=PI('img/vil/sakura.webp',330,CY+330,140,0)+PI('img/vil/cafe.webp',60,CY+320,150,0);
 h+=PI('img/vil/bush.webp',428,14,58,480)+PI('img/vil/crates.webp',30,CY+34,62,3);
 h+=(u.move?'':SHD(CX+4,CY+22,150))+(u.move?PI('img/vil/cafe.webp',CX-14,CY-22,246,498-CY)+'<div class="sgn" style="left:'+(CX-20)+'px;bottom:'+(CY+186)+'px">'+MY.n.replace(/[<>&]/g,'')+'</div>':PI('img/vil/cart.webp',CX,CY,192))+SHD(412,CY-14,62)+PI('img/'+MY.c+'.webp',411,CY-22,92,null);
 if(u.warm)h+=SHD(352,CY-20,56)+PI('img/gm/warm.webp',352,CY-24,48);
 if(u.lamp)h+=PI('img/fu/lamp.webp',262,CY+176,46,498)+PI('img/fu/lamp.webp',302,CY+196,46,498)+PI('img/fu/lamp.webp',122,CY+62,52,350)+PI('img/fu/lamp.webp',160,CY+84,46,340);
 if(u.mold)h+=SHD(306,CY-44,84)+PI('img/fu/bench.webp',306,CY-52,64,412)+'<img src="img/gm/grill.webp" alt="" style="left:308px;bottom:'+(CY-10)+'px;width:62px;z-index:413;transform:translateX(-50%) rotate(16deg) skewX(-26deg) scaleY(.62)">';
 if(u.table)h+=SHD(78,214,120)+PI('img/fu/chair.webp',34,216,56,280)+PI('img/fu/table.webp',80,206,50,294)+PI('img/fu/chair.webp',126,216,56,280,' scaleX(-1)')+SIT('owl',38,230,62,2)+SIT('sheep',122,230,62,3,1);
 if(u.sign)h+=SHD(176,54,46)+PI('img/fu/stand.webp',176,50,92,452);
 if(u.help)h+=SHD(368,58,54)+PI('img/st_bake.webp',368,52,84,449);
 h+='<div id="ton"></div>'+[[392,CY+180],[318,CY+90]].concat(u.lamp?[[262,CY+196],[302,CY+216],[122,CY+86],[160,CY+104]]:[]).map(q=>'<i class="gw" style="left:'+q[0]+'px;top:'+(SH-q[1])+'px"></i>').join('')+'<div id="cs" style="left:0;bottom:0;width:0;height:0"></div><div id="bl" style="left:0;bottom:0;width:0;height:0;z-index:650"></div><div id="fx" style="left:0;bottom:0;width:0;height:0;z-index:700"></div>';
 $('sc').innerHTML=h;document.querySelectorAll('[data-sit]').forEach(e=>{const k=e.dataset.sit,i=new Image();i.onload=()=>{const hh=parseFloat(e.style.height),w=i.naturalWidth/4*hh/i.naturalHeight;e.style.width=w+'px';e.style.background='url('+i.src+') '+(k==='owl'?-2*w:-3*w)+'px 0/'+w*4+'px '+hh+'px no-repeat'};i.src='img/as_'+k+'.webp'});
 {const g=document.querySelector('#lane .go'),w=u.move?'img/vil/cafe.webp':'img/vil/cart.webp';if(g&&!g.src.endsWith(w))g.src=w}CS=$('cs');for(const c of V.values()){CS.appendChild(c.el);$('bl').appendChild(c.be)}tone(tn,true)}
let CS=null,tn=0;const V=new Map(); /* 손님 그림들 (열쇠 = 손님표 순서) */
/* 낮 → 노을 → 밤 */
function tone(u){tn=u;const t=$('ton');if(!t)return;const a=u<.55?0:u<.82?1:2;t.style.background=a===2?'linear-gradient(#3a4890,#7a6aa8)':'linear-gradient(#ffb27a,#ffdcae)';t.style.opacity=a?(a===2?.72:.62):0;document.querySelectorAll('.gw').forEach(g=>g.style.opacity=a===2?.95:a?.4:0);$('tl').classList.toggle('n',a===2)}
/* ---------- 손님 ---------- */
const SZ={};function sheet(src,n,cb){if(SZ[src])return cb(SZ[src]);const i=new Image();i.onload=()=>{SZ[src]={r:i.naturalWidth/n/i.naturalHeight,n,src};cb(SZ[src])};i.src=src}
const HT=an=>({panda:88,bear:90,pig:84,cow:86,owl:78,hamster:76,duck:78}[an]||84);
function face(c,back){const m=back?'ab_':'aw_',src='img/'+m+c.an+'.webp',n=back?2:4;if(c.fc===m)return;c.fc=m;sheet(src,n,z=>{if(c.fc!==m)return;const h=HT(c.an)*(back?.98:1),w=z.r*h;c.w=w;c.sp.style.cssText='width:'+w+'px;height:'+h+'px;left:'+(-w/2)+'px;background:url('+src+') 0 0/'+w*n+'px '+h+'px no-repeat';c.n=n;pose(c,back?1:0)})}
const pose=(c,i)=>{if(c.ps===i&&c.pw===c.w)return;c.ps=i;c.pw=c.w;c.sp.style.backgroundPositionX=(-i*c.w)+'px'};
function spawn(i,src){const el=document.createElement('div');el.className='cu';el.innerHTML='<i class="sh"></i><div class="s"></div>';const be=document.createElement('div');be.className='cu';be.innerHTML='<div class="bb"></div><img class="fc" src="'+U('f_sweat')+'" alt=""><button class="hit" aria-label="손님"></button>';const c={i,el,be,an:src.an,src,sp:el.querySelector('.s'),bb:be.querySelector('.bb'),x:-46,y:8,tx:0,ty:0,id:0,st:'in',t:0,fc:'',z:0};V.set(i,c);CS.appendChild(el);$('bl').appendChild(be);face(c,true);c.bb.style.opacity=0;
 be.querySelector('.fc').style.bottom=(HT(c.an)-14)+'px';be.querySelector('.hit').addEventListener('pointerdown',e=>{e.preventDefault();if(G&&c.id&&G.calm(c.id))evs()});return c}
/* 칸 번호(0·1) → 그날 고른 맛의 붕어빵 그림 */const FI=f=>'img/gm/f'+(G&&G.menu?G.menu[f]|0:0)+'.webp';
function want(c,q){const L=[];if(c.src.any)L.push([0,'남은 거 다!']);else[0,1].forEach(f=>{if(q.w[f]>0)L.push([f,q.w[f]])});const k=L.map(x=>x.join()).join('|');if(k!==c.wk){c.wk=k;c.bb.innerHTML=L.map(x=>'<div class="w">'+im(FI(x[0]))+x[1]+'</div>').join('')+'<div class="bar"><i></i></div>';c.br=c.bb.querySelector('.bar i')}
 const u=cl(q.p/q.p0,0,1);if(c.br){c.br.style.width=u*100+'%';c.br.style.background=u<.3?'#e4482e':u<.55?'#f0a020':'#5cc46a'}c.be.classList.toggle('sad',!q.cm&&G.sad(q));c.bb.style.bottom=(HT(c.an)+4)+'px'}
function leave(c,ok){c.st=ok?'ok':'no';c.id=0;c.t=0;c.bb.style.opacity=0;c.be.classList.remove('sad');c.be.querySelector('.hit').style.display='none';face(c,false);if(ok===1){c.tx=490;c.ty=Math.max(12,c.y-78)}else{c.tx=-70;c.ty=c.y-46}}
function people(dt){const n=G?G.q.length:0;if(G&&!G.over)G.L.forEach((s,i)=>{if(!V.has(i)&&i>=G.i&&s.t-G.t<1.9)spawn(i,s)});
 let k=n;for(const c of [...V.values()]){c.t+=dt;let sp=170;if(c.st==='in'){const qi=c.id?G.q.findIndex(q=>q.id===c.id):-1,s=SL(Math.min(6.4,qi>=0?qi:k++));c.tx=s.x;c.ty=s.y;sp=c.id?120:230}else sp=c.st==='ok'?185:215;
  const dx=c.tx-c.x,dy=c.ty-c.y,d=Math.hypot(dx,dy),mv=d>1.5;if(mv){const m=Math.min(d,sp*dt);c.x+=dx/d*m;c.y+=dy/d*m}else if(c.st!=='in'){c.el.remove();c.be.remove();V.delete(c.i);continue}
  const b=mv?Math.abs(Math.sin(c.t*11))*6:0,r=mv?Math.sin(c.t*11)*3:0;c.el.style.transform=c.be.style.transform='translate('+c.x.toFixed(1)+'px,'+(-c.y).toFixed(1)+'px)';const z=Math.round(500-c.y);if(z!==c.z){c.z=z;c.el.style.zIndex=c.be.style.zIndex=z}c.sp.style.transform='translateY('+(-b).toFixed(1)+'px) rotate('+r.toFixed(1)+'deg)';if(c.st!=='in')pose(c,Math.floor(c.t*7)%4);else if(!mv)pose(c,Math.floor(c.t*.9+c.i)%3===0?0:1);
  if(c.st==='in'&&c.id){c.bb.style.opacity=1;const q=G.q.find(q=>q.id===c.id);if(q)want(c,q)}}}
/* ---------- 오는 길 ---------- */
const FA=new Map();
function lane(){const W=302,on=new Set();G.L.forEach((s,i)=>{const d=s.t-G.t;if(d>P.lead||d<=0)return;on.add(i);let e=FA.get(i);if(!e){e=document.createElement('div');e.className='fa '+s.ty;e.innerHTML=im(U('h_'+s.an))+(s.any?'<b class="c1">★</b>':/* 12/27 사용자 '고구마인지 초코인지 모르겠어' → 색 동그라미 대신 그 맛 붕어빵 그림 위에 개수 */'<span class="wf">'+s.w.map((n,f)=>n?'<i style="background-image:url('+FI(f)+')">'+n+'</i>':'').join('')+'</span>');$('fs').appendChild(e);FA.set(i,e)}e.style.transform='translateX('+(48+(1-d/P.lead)*W).toFixed(1)+'px)'});for(const [i,e] of FA)if(!on.has(i)){e.remove();FA.delete(i)}}
/* ---------- 진열대 · 틀 ---------- */
const TF=new Map();
function trays(){for(let f=0;f<G.fl;f++){const L=G.tray.filter(x=>x.f===f),one=G.fl===1,cw=one?434:213,per=one?9:4,sx=one?44:47;L.forEach((x,i)=>{let e=TF.get(x.id);if(!e){e=document.createElement('img');e.className='f';e.src=FI(f);e.alt='';$('ty'+f).appendChild(e);TF.set(x.id,e);e.style.transform='translate('+(cw/2-26)+'px,60px) scale(.4)';void e.offsetWidth}
   const row=Math.floor(i/per),y=L.length>per?14+row%2*30:28,o=row>1?(row>>1)*7:0;e.style.transform='translate('+(12+(i%per)*sx+(row%2)*9+o)+'px,'+(y-o)+'px)';e.style.zIndex=row;const lf=G.hotOf(f)-x.a;e.classList.toggle('old',lf>0&&lf<2.2);e.classList.toggle('cold',lf<=0)});const t=L.length+'개';const c=$('ct'+f);if(c.textContent!==t)c.textContent=t}
 const ids=new Set(G.tray.map(x=>x.id));for(const [i,e] of TF)if(!ids.has(i)){e.remove();TF.delete(i)}}
const CE=[[20.6,30.8],[50.3,30.8],[80,30.8],[20.6,68.5],[50.3,68.5],[80,68.5]];
function grills(){G.molds.forEach((m,i)=>{const g=$('g'+i);g.classList.toggle('on',!!m);if(!m)return;const u=m.t/G.bakeT(m.f);g.querySelector('.pg i').style.width=u*100+'%';g.querySelectorAll('img:not(.hpi)').forEach((e,k)=>{const q=cl((m.t-k*.05)/.3,0,1);e.style.opacity=q;e.style.transform='translate(-50%,-50%) scale('+(.3+.7*q)+') rotate('+(u>.88?Math.sin(m.t*40+k)*2.5:0)+'deg)';e.style.filter='saturate('+(.35+u*.65).toFixed(2)+') brightness('+(1.28-u*.28).toFixed(2)+')'})})
 const free=G.canBake();document.querySelectorAll('#bt .btn').forEach(b=>b.classList.toggle('off',!free));if(G.fl===1){const t=$('bk1'),w=free?'굽기':'굽는 중';if(t&&t.textContent!==w)t.textContent=w}}
function panel(){$('tr').innerHTML=Array.from({length:G.fl},(_,f)=>'<div class="ty" id="ty'+f+'"><span class="nm">'+(G.fl>1?GOL.FLV[G.menu[f]].n:'진열대')+'</span><span class="ct" id="ct'+f+'"></span></div>').join('');TF.clear();
 $('gr').className=G.molds.length>2?'n3':'';$('gr').innerHTML=G.molds.map((_,i)=>'<div class="gr'+(i===G.hi?' hp':'')+'" id="g'+i+'">'+(i===G.hi?im('img/st_bake.webp','hpi'):'')+CE.map(c=>'<img src="img/gm/f0.webp" alt="" style="left:'+c[0]+'%;top:'+c[1]+'%">').join('')+'<div class="em">'+(i===G.hi?'알바 자리':G.fl>1?'비었어요':'눌러서 구워요')+'</div><div class="pg"><i></i></div></div>').join('');
 $('bt').innerHTML=G.fl>1?G.menu.map((k,f)=>'<button class="btn" data-f="'+f+'">'+im('img/gm/f'+k+'.webp')+GOL.FLV[k].n+'<small>'+G.pf[f]+'원</small></button>').join(''):'<button class="btn" data-f="0">'+im('img/gm/f0.webp')+'<span id="bk1">굽기</span><small>한 번에 6개</small></button>';
 $('bt').querySelectorAll('.btn').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();bake(+b.dataset.f)}));if(G.fl===1)$('gr').querySelectorAll('.gr:not(.hp)').forEach(g=>g.addEventListener('pointerdown',e=>{e.preventDefault();bake(0)}))}
function bake(f){if(!G||G.over||!run)return;if(hk===2)return;if(G.bake(f)){hint(0);frz=false;evs()}else{snd('no');toast(G.molds.length-(G.hi<0?0:1)>1?'틀 두 개가 다 구워지는 중이에요':'다 구워지면 또 누를 수 있어요')}}
/* ---------- 떠오르는 글씨 ---------- */
function floatT(t,x,y,c){const e=document.createElement('div');e.className='fl '+(c||'');e.textContent=t;e.style.cssText='position:absolute;left:'+x+'px;bottom:'+y+'px';$('fx').appendChild(e);e.animate([{transform:'translate(-50%,0) scale(.7)',opacity:0},{transform:'translate(-50%,-14px) scale(1.12)',opacity:1,offset:.25},{transform:'translate(-50%,-46px)',opacity:0}],{duration:850,easing:'ease-out'}).onfinish=()=>e.remove()}
function fly(f,c,h){const e=document.createElement('img');e.src=FI(f);e.style.cssText='position:absolute;width:44px;left:0;top:0;z-index:8;pointer-events:none'+(h?'':';filter:grayscale(.75) brightness(.82)');box.appendChild(e);const x0=G.fl>1?(f?300:80):190,y0=H-268-B,x1=c.x-22,y1=SH-c.y-64;e.animate([{transform:'translate('+x0+'px,'+y0+'px)'},{transform:'translate('+(x0+x1)/2+'px,'+(Math.min(y0,y1)-50)+'px) rotate(-22deg)',offset:.55},{transform:'translate('+x1+'px,'+y1+'px) scale(.6)'}],{duration:300,easing:'ease-in-out'}).onfinish=()=>e.remove()}
function big(t){const b=$('big');b.innerHTML=t;b.classList.remove('on');void b.offsetWidth;b.classList.add('on')}
let tT=0;function toast(m){const e=$('toast');e.textContent=m;e.style.top='154px';e.style.opacity=1;clearTimeout(tT);tT=setTimeout(()=>e.style.opacity=0,1700)}
let cn=0,cs=0;function coin(v,q){cn=v;if(q){cs=v;$('cn').textContent=fmt(v)}}
function coinStep(dt){if(cs===cn)return;const d=cn-cs,m=Math.max(1,Math.abs(d)*Math.min(1,dt*9));cs=Math.abs(d)<=m?cn:cs+Math.sign(d)*m;$('cn').textContent=fmt(cs)}
const byId=id=>[...V.values()].find(c=>c.id===id);
/* 규칙에서 일어난 일 → 그림과 소리 */
function evs(){for(const e of G.ev.splice(0)){const c=e.id?byId(e.id):null;
 if(e.k==='come'){const i=G.i-1,q=G.q.find(q=>q.id===e.id);let j=G.L.indexOf(q?q.src:G.L[i]);const v=V.get(j)||spawn(j,G.L[j]);v.id=e.id;if(G.L[j].ty==='b')toastBig(v)}
 else if(e.k==='bake'){if(!e.by){snd('pour');setTimeout(()=>snd('sizzle'),200);vib(12)}const g=$('g'+e.i);g.querySelectorAll('img:not(.hpi)').forEach(x=>x.src=FI(e.f));coin(S.coin+G.coin)}
 else if(e.k==='done'){snd('ready');const g=$('g'+e.i);g.querySelectorAll('img:not(.hpi)').forEach(x=>x.style.opacity=0);g.animate([{transform:'scale(1.05)'},{transform:'none'}],{duration:220})}
 else if(e.k==='pay'){coin(S.coin+G.coin);if(c){if(e.tip){floatT('+'+e.v,c.x+14,c.y+HT(c.an)+24,'t')}else{fly(e.f,c,e.h);floatT('+'+e.v,c.x,c.y+HT(c.an)+34,e.h?'':'c')}}
  if(!e.tip){if(e.h)snd('cnote',{n:1+(e.combo-1)%15});else snd('coin');cmb(e.combo)}else if(e.c10){big('따끈따끈 '+e.c10+'연속!<br><span style="font-size:27px">+'+e.v+'</span>');snd('combo',{n:e.c10});if(window.JUICE)JUICE.confetti(26);vib(24)}}
 else if(e.k==='cut'){cmb(0);snd('cbk')}
 else if(e.k==='calm'){snd('hi');vib(10);if(c){floatT('조금만요!',c.x,c.y+HT(c.an)+30,'t');c.el.animate([{filter:'brightness(1.35)'},{filter:'none'}],{duration:350})}hint(0);frz=false}
 else if(e.k==='chill'){if(!S.seen.cold&&S.day===1){S.seen.cold=1;tipAt('8초가 지나면 <b>식어서 반값</b>이에요',H-344-B,2600)}}
 else if(e.k==='bye'&&c){if(e.ok===1){leave(c,1);floatT(e.hot?'맛있다!':'잘 먹을게요',c.x+8,c.y+HT(c.an)+10,'')}else if(e.ok===2){leave(c,1);floatT('벌써 다 팔렸네!',c.x+20,c.y+HT(c.an)+10,'t')}else{leave(c,0);snd('angry');vib([18,40,18]);floatT('에이, 갈래…',c.x+16,c.y+HT(c.an)+12,'c')}}
 else if(e.k==='close')setTimeout(()=>finish(e.sold),1100)}}
function toastBig(){}
function cmb(n){const e=$('cmb');e.classList.toggle('on',n>=3);if(n>=3){e.innerHTML='따끈 <b>'+n+'</b>연속';e.classList.remove('p');void e.offsetWidth;e.classList.add('p')}}
/* ---------- 손가락 안내 ---------- */
let hk=0;function hint(k,x,y,t,ty){hk=k;const p=$('pt'),e=$('tip');if(!k){p.style.display='none';e.style.display='none';return}p.style.display='block';p.style.left=x+'px';p.style.top=y+'px';e.style.display='block';e.innerHTML=t;e.style.top=ty+'px'}
let tpT=0;function tipAt(t,y,ms){if(hk)return;const e=$('tip');e.innerHTML=t;e.style.top=y+'px';e.style.display='block';clearTimeout(tpT);tpT=setTimeout(()=>{if(!hk)e.style.display='none'},ms)}
/* ---------- 하루 돌리기 ---------- */
let G=null,run=false,frz=false,pz=false,last=0;
function loop(t){requestAnimationFrame(loop);let dt=(t-last)/1000;last=t;if(!(dt>0))return;if(dt>.25)dt=0;if(pz)return;dt=Math.min(dt,.05);if(!G)return;
 if(frz&&!hk)frz=false;/* 안내가 없는데 멈춰 있는 일은 없게 */if(run&&!frz&&!pz){G.step(dt);evs();const end=G.L[G.L.length-1].t,u=cl(G.t/end,0,1);$('tl').firstChild.style.width=u*100+'%';$('tl').lastChild.style.left=u*100+'%';tone(u);lane();trays();grills();guide()}
 people(dt);coinStep(dt)}
function guide(){if(S.day!==1)return;if(!S.seen.bake&&G.t>1.3&&!G.boards){S.seen.bake=1;frz=true;hint(1,238,H-146-B,'손님이 오고 있어요!<br><b>굽는 데 5초쯤</b> 걸리니까 미리 구워요',H-392-B);return}
 if(!S.seen.rush&&!hk&&G.coming().some(c=>c.ty==='r'&&c.t-G.t<P.lead-2.5)){S.seen.rush=1;tipAt('<b>주황 동그라미</b>는 바쁜 손님이에요.<br>오래 안 기다려 줘요',146,3200)}
 if(!S.seen.calm&&!hk){const q=G.q.find(q=>!q.cm&&G.sad(q)),c=q&&byId(q.id);if(c&&c.x>10){S.seen.calm=1;frz=true;hint(2,c.x-6,SH-c.y-52,'기다리기 힘든가 봐요<br><b>톡 눌러서 달래요</b>',Math.max(150,SH-c.y-230))}}
}
function hud(){$('hn').innerHTML=MY.n.replace(/[<>&]/g,'')+'<small>골목 '+S.day+'일째</small>';coin(S.coin,true)}
/* 오늘 팔 맛 둘: 새로 열린 맛은 바로 올려 두고, 바꾸는 건 아침 창에서 */
const own=()=>GOL.own(S.day,S.pi|0);
function menuFix(){const O=own();if(O.length<2){return}let m=(Array.isArray(S.mn)?S.mn:[0,1]).filter((k,i,a)=>O.includes(k)&&a.indexOf(k)===i).slice(0,2);S.ko=Array.isArray(S.ko)?S.ko:[0,1];for(const k of O)if(!S.ko.includes(k)){S.ko.push(k);m=[m[m.length>1?1:0],k].filter((x,i,a)=>x!=null&&a.indexOf(x)===i)}for(const k of O)if(m.length<2&&!m.includes(k))m.push(k);S.mn=m}
function idle(){run=false;menuFix();G=GOL.create({seed:S.seed,day:S.day,up:S.up,menu:S.day>1?S.mn:null,nov:FST&&S.day===1});for(const c of V.values()){c.el.remove();c.be.remove()}V.clear();for(const e of FA.values())e.remove();FA.clear();$('tl').firstChild.style.width=0;$('tl').lastChild.style.left=0;cmb(0);hint(0);tn=0;scene();panel();trays();grills();hud()}
/* 🐼 약속한 손님 (규칙 표는 GOL.PAL): S.pr = {d 약속한 날} · S.pi = 받은 수 */
const today=()=>Math.floor((Date.now()+324e5)/864e5),due=()=>!!(S.pr&&today()>S.pr.d&&(S.pi|0)<GOL.PAL.length);
function promise(){if((S.pi|0)>=GOL.PAL.length)return'';if(!S.pr){S.pr={d:today()};store()}const p=GOL.PAL[S.pi|0];return'<div class="pal">'+im(U('h_'+p.a))+'<div><i>'+p.say+'</i><small>내일 오면 만나요</small></div></div>'}
function visit(next){const p=GOL.PAL[S.pi|0],f=p.f!=null?GOL.FLV[p.f]:null,m=$('mod');m.className='ov on';snd('hi');
 m.innerHTML='<div class="dim"></div><div class="pan up"><div class="rib">'+p.n+'가 약속을 지켰어요!</div><div style="text-align:center;margin:-2px 0 6px">'+im(U('h_'+p.a)).replace('alt','style="height:112px" alt')+'</div><div class="why" style="margin:0 0 9px;text-align:center;font-size:18px">“'+p.got+'”</div><div class="cr gft">'+(f?im('img/'+f.i+'.webp')+'<div><b>새 맛: '+f.n+'</b><small>한 개에 '+f.v+'원 더 · '+f.s+'</small></div>'+im('img/gm/f'+p.f+'.webp'):im(U('bag'))+'<div><b>응원금 '+fmt(p.c)+'</b><small>이웃들이 응원하고 있어요</small></div>')+'</div><button class="btn glow" id="pg" style="margin-top:10px">고마워요!</button></div>';
 $('pg').onclick=()=>{$('pg').onclick=null;S.pi=(S.pi|0)+1;S.pr=null;if(p.c){S.coin+=p.c;coin(S.coin)}store();fun('c5');snd('fanfare');vib(20);if(window.JUICE)JUICE.confetti(140);setTimeout(next,700)}}
/* 아침 */
const NT=(i,t)=>'<div class="nt">'+im(i)+'<div>'+t+'</div></div>',TOP=()=>Math.max(0,...Object.values(S.best).map(x=>x|0));
/* 큰 목표: 가게로 이사 (이사한 뒤엔 최고 기록) */
const goal=()=>S.up.move?NT('img/vil/cafe.webp','내 가게에서 '+S.day+'일째 장사! 완판한 날 <b>'+(S.so|0)+'번</b>'):'<div class="nt">'+im('img/vil/cafe.webp')+'<div style="flex:1">가게로 이사하는 돈<div class="mvb"><i style="width:'+cl(S.coin/GOL.MOVE.p*100,2,100)+'%"></i><span>'+fmt(S.coin)+' / '+fmt(GOL.MOVE.p)+'</span></div></div></div>';
const NEWT={mold:['img/gm/grill.webp','<b>틀이 두 개!</b> 두 판을 같이 구울 수 있어요'],warm:['img/gm/warm.webp','<b>보온통</b> 덕분에 두 배 오래 따끈해요'],lamp:['img/fu/lamp.webp','<b>등불</b>을 보고 몰릴 때마다 한 명씩 더 와요'],table:['img/fu/table.webp','<b>탁자</b>에 앉은 손님은 하나 더 먹어요'],help:['img/st_bake.webp','<b>알바</b>가 자기 틀에서 모자란 맛을 구워 줘요'],sign:['img/fu/stand.webp','<b>간판</b>을 보고 손님이 더 와요'],move:['img/vil/cafe.webp','<b>내 가게 첫날!</b> 이제 하나에 120원이에요']};
function morning(){if(due()){idle();visit(morning);return}idle();S.snap={coin:S.coin,up:Object.assign({},S.up)};store();const m=$('mod'),E=GOL.EV[GOL.evOf(S.seed,S.day)],nw=S.nw&&NEWT[S.nw];m.className='ov on';
 const L=S.day===1?[NT(U('paw'),'위쪽 <b>오는 길</b>에 손님과 개수가 미리 보여요'),NT('img/gm/f0.webp','보고 <b>미리 구워요.</b> 너무 일찍 구우면 식어서 반값'),NT(U('h_panda'),'<b>마지막 손님</b>은 남은 걸 4개까지 다 사 가요.<br>하나도 안 남으면 <b>완판!</b>')]
  :[S.day===2?NT('img/fl/custard.webp','<b>슈크림</b>도 팔아요. 손님마다 찾는 맛이 달라요'):E?NT('img/'+E.i+'.webp','<b>'+E.n+'</b> '+E.s):NT(U('sun'),'오늘은 평소 같은 날이에요. 한번 만점에 도전해 봐요'),nw?NT(nw[0],nw[1]):S.day===2?NT(U('people'),'어제 소문이 나서 <b>손님이 더 와요</b>'):'',goal()];
 const O=own(),pk=O.length>2;
 m.innerHTML='<div class="dim"></div><div class="pan up"><div class="rib">'+S.day+'일째 아침</div><div class="cr" style="margin:2px 0 '+(pk?8:11)+'px">'+L.join('')+'</div>'+(pk?'<div class="mnh">오늘 팔 맛 <b>두 가지</b>를 골라요</div><div class="mns" id="mns"></div>':'')+(TOP()?'<div style="text-align:center;color:#ffe9b8;font-size:15px;margin:-3px 0 8px">제일 많이 번 날 '+fmt(TOP())+'</div>':'')+'<div class="lk" style="margin:0">'+(FST?'':'<button class="btn sm mint" id="gs" style="flex:0 0 112px;height:64px;font-size:18px">가게로</button>')+'<button class="btn glow" id="go">'+(FST?'첫 장사 시작!':'장사 시작')+'</button></div>'+(FST?'<div style="text-align:center;margin-top:5px"><button id="old" style="color:#cfd4ee;font-size:15px;padding:7px 18px 4px">예전에 하던 기록이 있어요</button></div>':'')+'</div>';
 if(pk)picks(O);if(FST){m.querySelector('.rib').textContent='붕어빵 손수레를 열었어요!';$('old').onclick=()=>{bye=1;location.href='my.html'}}else $('gs').onclick=goShop;$('go').onclick=()=>{if(FST)fun('c2');snd('win');m.className='ov';m.innerHTML='';if(window.AUDIO)AUDIO.music('chal');big('장사 시작!');run=true;frz=false}}
/* 맛 고르기: 안 고른 맛을 누르면 먼저 고른 것과 바뀌어요 (언제나 둘) */
function picks(O){const w=$('mns'),E=GOL.EV[GOL.evOf(S.seed,S.day)],PR=S.up.move?120:P.price;w.innerHTML=O.map(k=>{const x=GOL.FLV[k],t=E&&E.f===k,on=S.mn.includes(k);return'<button data-m="'+k+'" class="'+(on?'on':'')+'">'+(t?'<em>유행</em>':'')+im('img/gm/f'+k+'.webp')+x.n+'<small>'+(PR+(x.v||0)+(t?20:0))+'원</small><u>'+x.s+'</u></button>'}).join('');
 w.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const k=+b.dataset.m;if(S.mn.includes(k)){snd('no');toast('다른 맛을 누르면 바뀌어요');return}S.mn=[S.mn[1],k];store();snd('tap');G=GOL.create({seed:S.seed,day:S.day,up:S.up,menu:S.mn});panel();trays();grills();picks(O)})}
/* 🙋 가게 코인: 가게가 들어올 때 적어 준 한 판 값(bpGmP = {t,d,n 오늘 쓴 판, p 100%일 때 코인})으로 셈해서 S.hq에 적어 두면, 가게로 돌아갈 때 shop.js gmPay가 넣어요.
   같은 날(S.day)을 다시 하면 또 주지 않아요(S.hd) · 20판까지 100%, 30판까지 50%, 그 뒤 20% (도와주기와 같이 씀) */
const HB=20,HB2=30;
function pay(g){let q=null;try{q=JSON.parse(localStorage.getItem('bpGmP')||'null')}catch(e){}if(FST||!q||!(q.p>0))return null;if((S.hd|0)>=S.day)return{old:1};
 const t=Date.now(),d=today(),L=Array.isArray(S.hq)?S.hq:[],n=(q.d===d?q.n|0:0)+L.filter(x=>x.t>q.t&&x.d===d).length,r=GOL.score(g),c=Math.round(q.p*r*(n<HB?1:n<HB2?.5:.2));S.hd=S.day;if(c>0){L.push({t,d,c,r:Math.round(r*100)/100});S.hq=L.slice(-60)}return{c,r,left:Math.max(0,HB-n-(c>0?1:0)),m:n<HB?1:n<HB2?.5:.2}}
const payRow=y=>!y?'':y.old?'<div class="shp"><span>이날 가게 코인은 이미 받았어요</span></div>':'<div class="shp">'+im(U('coin'))+'<div>가게 코인 <b>+'+fmt(y.c)+'</b><small>'+(y.r<.35?'손님이 찾는 만큼 굽고, 덜 남기면 더 받아요':y.m<1?'오늘 보너스 끝 · '+y.m*100+'%만 받아요':'도와주기 보너스 '+y.left+'/20판 남음')+'</small></div></div>';
/* 마감 */
function why(g){if(g.lost>=3)return'손님 <b>'+g.lost+'명</b>을 놓쳤어요. 오는 길에 <b>여럿이 몰려 보이면</b> 도착하기 전에 두 판을 구워 둬요.';if(g.left>0)return'붕어빵 <b>'+g.left+'개</b>가 남았어요. 오는 길에 <b>판다</b>가 보이면 문 닫을 때예요. 마지막 판을 참아 봐요.';if(g.cold>=4)return'<b>'+g.cold+'개</b>가 식어서 반값에 팔렸어요. 손님이 오는 길의 <b>반쯤</b> 왔을 때 구우면 딱 맞아요.';if(g.lost)return'거의 완벽했어요! 놓친 손님 <b>'+g.lost+'명</b>만 잡으면 돼요.';return'한 명도 안 놓치고 다 팔았어요. <b>오늘 장사는 만점!</b>'}
function finish(sold){run=false;cmb(0);hint(0);$('lane').style.opacity=.0;const g=G,s=$('slam');s.className='stp'+(sold?'':' s1');s.innerHTML=sold?'완판<small>한 개도 안 남았어요</small>':'마감<small>오늘 장사 끝</small>';void s.offsetWidth;s.classList.add('on');snd(sold?'fanfare':'win');vib(sold?[30,50,60]:20);if(sold&&window.JUICE)JUICE.confetti(130);if(window.AUDIO)AUDIO.music('shop');
 const old=TOP(),rec=g.coin>old;if(rec)S.best[S.day]=Math.max(S.best[S.day]|0,g.coin);S.coin=Math.max(0,S.coin+g.coin);S.buy=1;S.sd=sold?1:0;if(sold)S.so=(S.so|0)+1;if(FST){S.f=2;S.g=2000+Math.min(1000,g.hot*20);fun('c6')}else if(S.f&&S.day===2)fun('c8');const py=pay(g);store();
 setTimeout(()=>{s.className='stp';$('lane').style.opacity=1;coin(S.coin);if(FST){first(g);return}const m=$('mod');m.className='ov on';const R=(a,b,c)=>'<div class="row"><span>'+a+'</span><b'+(c?' style="color:'+c+'"':'')+'>'+b+'</b></div>';
  m.innerHTML='<div class="dim"></div><div class="pan up"><div class="rib">'+S.day+'일째 마감</div><div class="res"><div>오늘 번 돈'+(rec&&old?' <span style="color:#ffb08a">최고 기록!</span>':'')+'<br><b id="rc">0</b></div>'+(sold?'<div class="stp">완판<small style="font-size:13px">+'+P.sold+'</small></div>':'')+'</div><div class="cr">'+R('받은 손님',g.served+'명','#2f8a4a')+R('놓친 손님',g.lost+'명',g.lost?'':'#2f8a4a')+R('따끈하게 판 붕어빵',g.hot+'개 <small>'+(g.cold?'식은 것 '+g.cold:'')+'</small>','#4a3010')+R('제일 길게 이어 판 것',g.best+'연속','#4a3010')+R('남은 붕어빵',g.left+'개',g.left?'':'#2f8a4a')+'</div><div class="why">'+why(g)+'</div>'+payRow(py)+promise()+'<div class="lk"><button class="btn sm mint" id="re" style="flex:0 0 138px">다시 하기</button><button class="btn sm glow" id="nx" style="height:60px;font-size:22px">저녁 장보기</button></div></div>';
  if(window.JUICE)JUICE.count($('rc'),0,g.coin,fmt,900);else $('rc').textContent=fmt(g.coin);snd('coins');$('re').onclick=again;$('nx').onclick=()=>{snd('pop');market()}},sold?1700:1200)}
/* 🌱 첫 장사 끝: 버튼은 하나 (장보기는 가게를 연 뒤 다시 왔을 때 이어져요 = S.buy) */
function first(g){const m=$('mod');m.className='ov on';m.innerHTML='<div class="dim"></div><div class="pan up"><div class="rib">첫 장사 성공!</div>'+(g?'<div class="res"><div>오늘 번 돈<br><b id="rc">0</b></div><div style="text-align:right">받은 손님<br><b style="font-size:30px;color:#a8f0b0">'+g.served+'명</b></div></div>':'')+'<div class="cr" style="display:flex;align-items:center;gap:12px;padding:10px 14px"><img src="img/vil/cafe.webp" alt="" style="height:104px"><div style="font-size:18px;line-height:1.42">장사 솜씨를 보고 이웃이<br><b style="color:#a8341f;font-size:20px">작은 가게</b>를 내줬어요!<br>내 마음대로 꾸며 봐요</div></div>'+promise()+'<button class="btn glow" id="nx" style="margin-top:10px;height:74px">내 가게 열기<small>'+fmt(S.g||2000)+' 코인 + 첫 가구 선물</small></button></div>';
 if(g){if(window.JUICE){JUICE.count($('rc'),0,g.coin,fmt,900);JUICE.confetti(120)}else $('rc').textContent=fmt(g.coin);snd('coins')}
 $('nx').onclick=()=>{fun('c7');snd('win');$('nx').onclick=null;setTimeout(goShop,300)}}
function again(){const q=S.snap||{coin:500,up:{}};S.coin=q.coin;S.up=Object.assign({},q.up);S.seed=(S.seed*16807+11)%2147483647;S.buy=0;if(S.sd)S.so=Math.max(0,(S.so|0)-1);S.sd=0;store();morning()}
/* 저녁: 하나 골라 사기 */
const IG={mold:'img/gm/grill.webp',warm:'img/gm/warm.webp',lamp:'img/fu/lamp.webp',table:'img/fu/table.webp',help:'img/st_bake.webp',sign:'img/fu/stand.webp'};
function market(){const m=$('mod'),L=GOL.shop(S.day,S.up),V2=GOL.MOVE,mv=!S.up.move&&S.day>=2,ok2=S.coin>=V2.p;if(!L.length&&!mv){nextDay('');return}
 m.className='ov on';m.innerHTML='<div class="dim" style="background:rgba(18,16,34,.28)"></div><div class="pan up"><div class="rib">하나만 골라 사요</div>'+(L.length?'<div class="by">'+L.map(k=>{const t=GOL.ITEM[k],ok=S.coin>=t.p;return'<button data-k="'+k+'" class="'+(ok?'':'no')+'">'+im(IG[k])+t.n+'<small>'+t.s+'</small><em>'+im(U('bag'))+fmt(t.p)+'</em></button>'}).join('')+'</div>':'')
  +(mv?'<button class="mvc'+(ok2?' ok':'')+'" data-k="move">'+im('img/vil/cafe.webp')+'<div><b>'+V2.n+'</b><small>'+V2.s+'</small><div class="mvb"><i style="width:'+cl(S.coin/V2.p*100,2,100)+'%"></i><span>'+(ok2?fmt(V2.p)+' 내고 이사하기':fmt(S.coin)+' / '+fmt(V2.p))+'</span></div></div></button>':'')
  +'<div style="text-align:center;margin-top:8px"><button id="sk" style="color:#cfd4ee;font-size:16px;padding:8px 20px">안 사고 모아 두기</button></div></div>';snd('ui');
 m.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,t=k==='move'?V2:GOL.ITEM[k];if(S.coin<t.p){snd('no');toast(fmt(t.p-S.coin)+' 모자라요');return}S.coin-=t.p;S.up[k]=1;nextDay(k)});$('sk').onclick=()=>nextDay('')}
function nextDay(k){S.buy=0;S.nw=k;S.day++;S.seed=(S.seed*48271+7)%2147483647;S.snap=null;store();got(k)}
const TM={mold:'내일은 두 판을 같이 구울 수 있어요!',warm:'내일은 미리 구워 둬도 오래 따끈해요!',lamp:'벌써 골목이 환해졌어요. 내일 손님이 더 올 거예요!',table:'앉아서 먹고 갈 자리가 생겼어요!',help:'든든한 알바가 왔어요. 틀 하나를 맡겨요!',sign:'멀리서도 보이는 간판이 섰어요!',move:'손수레에서 시작해서 진짜 가게를 열었어요!<br><b>기념 가구</b>는 가게로 가면 받아요.','':'돈을 모아 두었어요.'};
/* 하루는 물건을 사는 순간 넘어가요(S.day+1). 여기는 밤 풍경만 */
function got(k){const m=$('mod');m.className='ov';m.innerHTML='';coin(S.coin);tn=1;for(const c of V.values()){c.el.remove();c.be.remove()}V.clear();scene();tone(1);
 if(k){snd('buy');setTimeout(()=>{snd(k==='move'?'fanfare':'place');vib(20);if(window.JUICE)JUICE.confetti(k==='move'?200:60)},260);if(k==='move')big('가게를 열었어요!');const o={mold:[306,CY],warm:[352,CY],lamp:[210,CY+140],table:[80,240],help:[368,96],sign:[176,96],move:[CX-20,CY+190]}[k];setTimeout(()=>floatT(k==='move'?'이사 왔어요!':'새로 왔어요!',cl(o[0],70,380),o[1]+44,'t'),260);if(k==='mold'||k==='help'){G=GOL.create({seed:1,day:S.day,up:S.up});panel();trays();grills()}}
 const nE=GOL.EV[GOL.evOf(S.seed,S.day)];
 setTimeout(()=>{m.className='ov on';m.innerHTML='<div class="pan up"><div class="rib">골목의 밤</div><div class="q" style="padding-bottom:9px">'+im('img/'+MY.c+'.webp').replace('alt','style="height:82px" alt')+'<div>'+TM[k]+'<br><b>'+(S.day===2?'내일은 슈크림을 찾는 손님도 온대요.':nE?'내일 소식: '+nE.n:'내일은 평소 같은 날이래요.')+'</b></div></div>'+(NB[S.day]?'<div class="cr gft" style="margin-bottom:9px">'+im(NB[S.day][0])+'<div><b>'+NB[S.day][1]+'</b>'+(S.day===3||S.day===4?'<small>내일부터 '+GOL.FLV[S.day-1].n+' 붕어빵도 팔 수 있어요</small>':'')+'</div></div>':'')+'<div class="lk"><button class="btn sm mint" id="gs" style="flex:0 0 112px;height:64px;font-size:18px">가게로</button><button class="btn glow" id="nd">다음 날</button></div></div>';snd('pop');$('gs').onclick=goShop;$('nd').onclick=()=>{snd('pop');morning()}},k?(k==='move'?2300:1500):300)}
/* ---------- 가게로 · 폰 뒤로 가기 ---------- */
let gd=0,bye=0;const toGame=()=>location.replace('shop.html');
function goShop(){if(bye)return;bye=1;store();if(gd){try{history.back()}catch(e){}setTimeout(toGame,400)}else toGame()}
const guard=()=>{if(gd||bye)return;try{history.pushState({gm:1},'');gd=1}catch(e){}};document.addEventListener('pointerdown',guard,true);
function quit(){if(pz)return;if(FST){pz=true;const m=$('mod');m.className='ov on';m.innerHTML='<div class="dim"></div><div class="pan up"><div class="rib">조금만 더 하면 끝나요!</div><div class="q"><div style="text-align:center;flex:1">첫 장사를 마치면<br><b>내 가게</b>를 열 수 있어요</div></div><div class="lk"><button class="btn sm mint" id="qy" style="flex:0 0 130px">건너뛰기</button><button class="btn sm" id="qn" style="height:60px;font-size:21px">계속하기</button></div></div>';$('qy').onclick=()=>{pz=false;run=false;S.f=2;S.g=2000;store();goShop()};$('qn').onclick=()=>{m.className='ov';m.innerHTML='';pz=false;snd('pop')};return}pz=true;const m=$('mod');m.className='ov on';m.innerHTML='<div class="dim"></div><div class="pan up"><div class="rib">가게로 갈까요?</div><div class="q"><div style="text-align:center;flex:1">지금 가면 오늘 장사는<br><b>아침부터 다시</b> 해요</div></div><div class="lk"><button class="btn sm mint" id="qy" style="flex:0 0 120px">가게로</button><button class="btn sm" id="qn" style="height:60px;font-size:21px">계속하기</button></div></div>';$('qy').onclick=()=>{pz=false;run=false;goShop()};$('qn').onclick=()=>{m.className='ov';m.innerHTML='';pz=false;snd('pop')}}
/* 뒤로: 장사 중이면 묻기 → 묻는 창이면 계속하기 → 그 밖에는 가게로 */
addEventListener('popstate',()=>{gd=0;if(bye){if(FST&&S.f!==2)return;toGame();return}if(pz){guard();$('qn').click();return}if(run&&G&&!G.over){guard();quit();return}if(FST&&S.f!==2){bye=1;history.back();setTimeout(()=>{bye=0},800);return}goShop()});
/* ---------- 시작 ---------- */
fit();document.addEventListener('visibilitychange',()=>{last=performance.now()});
['img/gm/f0.webp','img/gm/f1.webp','img/gm/grill.webp','img/vil/cart.webp','img/gm/warm.webp'].forEach(s=>{const i=new Image();i.src=s});
idle();if(FST&&S.f===2)first(null);else if(S.buy)due()?visit(market):market();else morning();if(window.AUDIO)AUDIO.music('shop');requestAnimationFrame(t=>{last=t;loop(t)});
const bt=$('boot');const off=()=>{bt.style.opacity=0;setTimeout(()=>bt.remove(),380)};if(document.readyState==='complete')setTimeout(off,250);else addEventListener('load',()=>setTimeout(off,250));setTimeout(off,4000);
window.__gol={get G(){return G},get S(){return S},get run(){return run},get frz(){return frz},V};
})();
