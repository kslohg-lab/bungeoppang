/* ===== 골목 손수레 — 규칙 (12/27) =====
   화면 없이도 돌아가요 (시험: node). 저장은 bpGolmok 하나 — 가게·챌린지·하루 장사 기록은 안 건드려요
   재미의 뼈대: ① 오는 길에 보이는 손님을 읽고 ② 언제 구울지 정하고 ③ 식기 전에 팔아 ④ 마지막 한 개까지 완판 → 저녁에 하나 사서 다음 날이 달라짐 */
const GOL=(()=>{
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* 손님 성격 넷: p = 기다려 주는 시간(초) · tip = 다 받고 나서 얹어 주는 돈(따끈한 것만 받았을 때) */
const TY={n:{n:'보통 손님',p:7,tip:0},r:{n:'바쁜 손님',p:4,tip:50},b:{n:'가족 손님',p:8,tip:0},s:{n:'느긋한 손님',p:12,tip:100},/* 마지막 손님: 남은 걸 4개까지 다 사 가요 → 문 닫기 전에 너무 많이만 안 구우면 완판 */z:{n:'마지막 손님',p:6,tip:0}};
const AN={n:['rabbit','dog','cat','koala','squirrel','monkey','hamster','duck','frog','otter'],r:['fox','tiger'],b:['pig','bear','cow'],s:['owl','deer','sheep'],z:['panda']};
const P={n:6,bake:5.5,hot:8,lead:11,give:.2,price:100,cold:50,calm:3,sold:500,cost:180,last:4},FL=['팥','슈크림'];
/* 저녁에 살 것 (하나만) · day = 그날 저녁에 나오는 것 */
const ITEM={mold:{n:'붕어빵 틀 하나 더',s:'두 판을 같이 구워요',p:4000,day:1},warm:{n:'따끈 보온통',s:'식는 데 두 배 오래 걸려요',p:3200,day:1},lamp:{n:'골목 등불',s:'손님이 더 많이 와요',p:2800,day:1},
 table:{n:'탁자와 의자',s:'앉은 손님은 하나 더 먹어요',p:6000,day:2},help:{n:'굽기 알바',s:'한 판은 알아서 구워 줘요',p:8000,day:2},sign:{n:'붕어빵 간판',s:'멀리서도 보고 찾아와요',p:5000,day:2}};
const DAY=[null,{fl:1,rush:3},{fl:2,rush:4}];
/* 하루 손님표: 조용함 → 몰림 → 조용함 … 몰리는 때와 순서는 날마다 달라요. */
function plan(seed,day,up){const d=DAY[day],r=mul(seed*131+day*977),L=[];let t=8,last='';
 const an=ty=>{let a,k=0;do{a=AN[ty][Math.floor(r()*AN[ty].length)]}while(a===last&&++k<5);last=a;return a};
 const add=(ty,n,gap)=>{const w=[n,0];if(d.fl>1){if(ty==='b'&&n>=3){w[1]=1+Math.floor(r()*(n-1));w[0]=n-w[1]}else if(r()<.42){w[0]=0;w[1]=n}}L.push({t,ty,an:an(ty),w,n});t+=gap};
 add('n',1,3.4);add('n',2,5);
 for(let i=0;i<d.rush;i++){const bag=['r','n','b','n',i%2?'s':'n'];if(i===d.rush-1||up.lamp)bag.push('n');const m=bag.length;for(let j=bag.length-1;j>0;j--){const k=Math.floor(r()*(j+1));[bag[j],bag[k]]=[bag[k],bag[j]]}
  for(let j=0;j<m;j++){const ty=bag[j];add(ty,ty==='b'?5+Math.floor(r()*2):ty==='r'?2:2+Math.floor(r()*2),.7+r()*.5)}
  t+=5+r()*2;if(i<d.rush-1&&r()<.7)add(r()<.5?'s':'n',1+Math.floor(r()*2),4.5+r()*2)}
 L.push({t:t+.5,ty:'z',an:'panda',w:[0,0],n:0,any:P.last});return L}
function create(o){const up=o.up||{},day=o.day,d=DAY[day];
 const G={day,up,t:0,L:plan(o.seed,day,up),i:0,q:[],molds:Array.from({length:up.mold?2:1},()=>null),boards:0,fl:d.fl,tray:[],coin:0,tips:0,hot:0,cold:0,served:0,lost:0,combo:0,best:0,left:0,giveT:0,over:0,soldOut:false,hotT:P.hot*(up.warm?2:1),ev:[],id:1};
 const E=(k,x)=>G.ev.push(Object.assign({k},x||{}));
 G.stock=f=>G.tray.reduce((a,x)=>a+(f==null||x.f===f?1:0),0);
 G.canBake=()=>!G.over&&G.molds.some(m=>!m);
 G.bake=f=>{if(!G.canBake())return false;const i=G.molds.findIndex(m=>!m);G.molds[i]={f:f|0,t:0};G.boards++;G.coin-=P.cost;E('bake',{i,f:f|0});return true};
 /* 달래기: 표정이 안 좋아진 손님을 톡 → 조금 더 기다려 줘요 (한 사람 한 번) */
 G.sad=c=>c.p<c.p0*.5;G.calm=id=>{const c=G.q.find(x=>x.id===id);if(!c||c.cm||!G.sad(c))return false;c.cm=1;c.p=Math.min(c.p0,c.p+P.calm);E('calm',{id});return true};
 G.coming=()=>G.L.slice(G.i).filter(c=>c.t-G.t<P.lead);
 const pay=(v,x)=>{G.coin+=v;E('pay',Object.assign({v},x))};
 G.step=dt=>{if(G.over)return;G.t+=dt;
  while(G.i<G.L.length&&G.L[G.i].t<=G.t){const c=G.L[G.i++],p=TY[c.ty].p+(G.up.lamp?0:0);G.q.push({id:G.id++,src:c,ty:c.ty,an:c.an,w:c.w.slice(),n:c.n,any:c.any||0,got:0,cg:0,p,p0:p,cm:0});E('come',{id:G.id-1})}
  G.molds.forEach((m,i)=>{if(!m)return;m.t+=dt;if(m.t>=P.bake){for(let k=0;k<P.n;k++)G.tray.push({f:m.f,a:0,id:G.id++});G.molds[i]=null;E('done',{i,f:m.f})}});
  for(const x of G.tray){const h=x.a<G.hotT;x.a+=dt;if(h&&x.a>=G.hotT)E('chill',{f:x.f})}
  G.giveT-=dt;if(G.giveT<=0)for(const c of G.q.slice(0,3)){let b=-1;for(let k=0;k<G.tray.length;k++){const x=G.tray[k];if(c.w[x.f]<=0&&!c.any)continue;if(b<0)b=k;else{const y=G.tray[b],hx=x.a<G.hotT,hy=y.a<G.hotT;if(hx!==hy?hx:x.a>y.a)b=k}}if(b<0)continue;
    const x=G.tray.splice(b,1)[0],h=x.a<G.hotT;if(c.any)c.any--;else c.w[x.f]--;c.got++;G.giveT=P.give;if(h){G.hot++;G.combo++;G.best=Math.max(G.best,G.combo)}else{G.cold++;c.cg++;if(G.combo>=5)E('cut');G.combo=0}
    pay(h?P.price:P.cold,{id:c.id,f:x.f,h,combo:G.combo});if(h&&G.combo%10===0){const v=100+G.combo*10;G.tips+=v;pay(v,{id:c.id,tip:1,c10:G.combo})}
    if(c.any)c.any=G.tray.length?c.any:0;if(c.w[0]+c.w[1]<=0&&!c.any){G.served++;const tp=c.cg?0:TY[c.ty].tip;if(tp){G.tips+=tp;pay(tp,{id:c.id,tip:1})}G.q.splice(G.q.indexOf(c),1);E('bye',{id:c.id,ok:1,hot:!c.cg})}else if(c.p<c.p0*.35)c.p=c.p0*.35;/* 받기 시작하면 조금 참아 줘요 */break}
  for(const c of G.q.slice()){c.p-=dt;if(c.p<=0){G.q.splice(G.q.indexOf(c),1);G.lost++;if(G.combo>=5)E('cut');G.combo=0;E('bye',{id:c.id,ok:0,got:c.got})}}
  /* 마지막 손님이 왔는데 진열대가 비었으면 그것도 완판 */for(const c of G.q.slice())if(c.ty==='z'&&!G.tray.length&&!G.molds.some(m=>m)&&G.q.length===1){G.q=[];if(c.got)G.served++;E('bye',{id:c.id,ok:c.got?1:2,hot:!c.cg})}
  if(G.i>=G.L.length&&!G.q.length){G.over=1;G.left=G.tray.length+G.molds.reduce((a,m)=>a+(m?P.n:0),0);G.soldOut=!G.left&&G.served>0;if(G.soldOut)G.coin+=P.sold;E('close',{sold:G.soldOut})}};
 return G}
const shop=(day,up)=>Object.keys(ITEM).filter(k=>ITEM[k].day===day&&!up[k]);
return{TY,AN,P,FL,ITEM,DAY,plan,create,shop,mul}})();
if(typeof module!=='undefined')module.exports=GOL;
