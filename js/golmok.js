/* ===== 골목 손수레 — 규칙 (12/27, 같은 날 저녁 출시 6.73.0) =====
   화면 없이도 돌아가요 (시험: node). 저장은 bpGolmok 하나 — 가게·챌린지·하루 장사 기록은 안 건드려요
   재미의 뼈대: ① 오는 길에 보이는 손님을 읽고 ② 언제 구울지 정하고 ③ 식기 전에 팔아 ④ 마지막 한 개까지 완판 → 저녁에 하나 사서 다음 날이 달라짐 */
const GOL=(()=>{
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* 손님 성격 넷: p = 기다려 주는 시간(초) · tip = 다 받고 나서 얹어 주는 돈(따끈한 것만 받았을 때) */
const TY={n:{n:'보통 손님',p:7,tip:0},r:{n:'바쁜 손님',p:4,tip:50},b:{n:'가족 손님',p:8,tip:0},s:{n:'느긋한 손님',p:12,tip:100},/* 마지막 손님: 남은 걸 4개까지 다 사 가요 → 문 닫기 전에 너무 많이만 안 구우면 완판 */z:{n:'마지막 손님',p:6,tip:0}};
const AN={n:['rabbit','dog','cat','koala','squirrel','monkey','hamster','duck','frog','otter'],r:['fox','tiger'],b:['pig','bear','cow'],s:['owl','deer','sheep'],z:['panda']};
const P={n:6,bake:5.5,hot:8,lead:11,give:.2,price:100,cold:50,calm:3,sold:500,cost:180,last:4};
/* 🍓 12/27 맛 6가지 (사용자 '신규를 사로잡을 기능'): 3일째부터 아침에 그날 팔 맛 둘을 골라요.
   v 한 개 값에 더해짐 · b 굽는 시간 · h 따끈한 시간 배수 · w 손님이 기다려 주는 배수 · c 한 판 재료비에 더해짐 · day 열리는 날 · gift 약속한 손님이 주는 맛(진짜 다음 날 들어와야) */
const FLV=[{n:'팥',i:'fl/bean',s:'기본 맛'},{n:'슈크림',i:'fl/custard',s:'기본 맛',day:2},{n:'초코',i:'fl/choco',s:'빨리 식어요',v:20,h:.7,day:3},{n:'고구마',i:'fl/potato',s:'오래 구워요',v:30,b:7.5,day:4},{n:'딸기',i:'fl/berry',s:'손님이 더 기다려요',v:10,w:1.3,gift:1},{n:'말차',i:'fl/matcha',s:'재료가 비싸요',v:40,c:150,gift:2}],TREND=20;
const own=(day,gf)=>FLV.map((x,i)=>i).filter(i=>{const x=FLV[i];return x.gift?gf>=x.gift:!x.day||day>=x.day});
/* 🐼 약속한 손님: 장사를 마치면 '내일 올게요' → 진짜 다음 날부터 와 있어요 (늦게 와도 기다려 줌, 하루에 한 명) */
const PAL=[{a:'panda',n:'판다',say:'내일은 딸기 붕어빵이 먹고 싶어요. 딸기잼 들고 올게요!',got:'약속했던 딸기잼이에요!',f:4},{a:'owl',n:'부엉이',say:'따끈해서 좋았어요. 내일 말차 가루를 가져다줄게요!',got:'귀한 말차 가루예요. 받아요!',f:5},{a:'fox',n:'여우',say:'내일은 이웃들이랑 모은 응원금을 들고 올게요!',got:'골목 이웃들이 모았어요. 힘내요!',c:3000}];
/* 저녁에 살 것 (하루에 하나만) · day = 그날 저녁부터 나오는 것 · 다 못 사면 다음 날에도 또 나와요 */
const ITEM={mold:{n:'붕어빵 틀 하나 더',s:'두 판을 같이 구워요',p:4000,day:1},warm:{n:'따끈 보온통',s:'식는 데 두 배 오래 걸려요',p:3200,day:1},lamp:{n:'골목 등불',s:'손님이 더 많이 와요',p:2800,day:1},
 table:{n:'탁자와 의자',s:'앉은 손님은 하나 더 먹어요',p:6000,day:2},help:{n:'굽기 알바',s:'한 판은 알아서 구워 줘요',p:8000,day:2},sign:{n:'붕어빵 간판',s:'멀리서도 보고 찾아와요',p:5000,day:2}};
/* 🏠 큰 목표: 손수레 → 진짜 가게 (돈만 모으면 언제든) */
const MOVE={n:'진짜 가게로 이사',s:'값이 120원으로 · 손님도 더 와요',p:20000},MP=120;
/* 날마다: 맛 수 · 몰리는 횟수 · 한 번에 더 오는 사람 */
const dayOf=d=>({fl:d>1?2:1,rush:d<2?3:d<7?4:5,more:d<3?0:d<6?1:d<8?2:d<11?3:4});
/* 3일째부터 그날의 소식 하나 — 어제와 똑같이 하면 안 맞게 */
const EV={cold:{n:'오늘은 한파!',s:'붕어빵이 <b>빨리 식어요.</b> 조금 늦게 구워요',i:'ui/snow'},family:{n:'가족 나들이 날',s:'<b>한꺼번에 많이</b> 사는 가족이 자주 와요',i:'ui/h_pig'},hurry:{n:'바쁜 월요일',s:'<b>바쁜 손님</b>이 많아요. 미리 구워 둬요',i:'ui/h_fox'},cus:{n:'슈크림이 유행!',s:'슈크림을 팔면 셋 중 둘이 찾고 <b>20원 더</b> 받아요',i:'fl/custard',f:1},bean:{n:'옛날 팥이 유행!',s:'팥을 팔면 셋 중 둘이 찾고 <b>20원 더</b> 받아요',i:'fl/bean',f:0},slow:{n:'어르신들 모이는 날',s:'<b>느긋한 손님</b>이 많아요. 따끈하면 팁 100',i:'ui/h_owl'}};
const evOf=(seed,d)=>{if(d<3)return null;const K=Object.keys(EV),r=mul(seed*17+d*4099)();return d>4&&r>.86?null:K[(Math.floor(mul(seed+99)()*6)+d*5)%6]};
/* 하루 손님표: 조용함 → 몰림 → 조용함 … 몰리는 때와 순서는 날마다 달라요. */
function plan(seed,day,up,mn){const d=dayOf(day),ev=evOf(seed,day),tf=ev&&EV[ev].f!=null?(mn||[0,1]).indexOf(EV[ev].f):-1,cusP=tf<0?(day<3?.42:.46):tf?.68:.25,r=mul(seed*131+day*977),L=[];let t=8,last='';
 const an=ty=>{let a,k=0;do{a=AN[ty][Math.floor(r()*AN[ty].length)]}while(a===last&&++k<5);last=a;return a};
 const add=(ty,n,gap)=>{let sit=0;if(up.table&&(ty==='n'||ty==='s')&&r()<.45){n++;sit=1}const w=[n,0];if(d.fl>1){if(ty==='b'&&n>=3){w[1]=1+Math.floor(r()*(n-1));w[0]=n-w[1]}else if(r()<cusP){w[0]=0;w[1]=n}}L.push({t,ty,an:an(ty),w,n,sit});t+=gap};
 add('n',1,3.4);add('n',2,5);
 for(let i=0;i<d.rush;i++){const bag=['r','n','b','n',i%2?'s':'n'];if(i===d.rush-1||up.lamp)bag.push('n');if(up.sign)bag.push(i%2?'n':'s');if(up.move)bag.push('n');for(let k=0;k<d.more;k++)bag.push('nbrb'[k]);if(ev==='family')bag[3]='b';else if(ev==='hurry')bag[1]=bag[3]='r';else if(ev==='slow')bag[1]=bag[4]='s';const m=bag.length;for(let j=bag.length-1;j>0;j--){const k=Math.floor(r()*(j+1));[bag[j],bag[k]]=[bag[k],bag[j]]}
  for(let j=0;j<m;j++){const ty=bag[j];add(ty,ty==='b'?5+Math.floor(r()*2):ty==='r'?2:2+Math.floor(r()*2),.7+r()*.5)}
  t+=5+r()*2;if(i<d.rush-1&&r()<.7)add(r()<.5?'s':'n',1+Math.floor(r()*2),4.5+r()*2)}
 L.push({t:t+.5,ty:'z',an:'panda',w:[0,0],n:0,any:P.last});return L}
function create(o){const up=o.up||{},day=o.day,d=dayOf(day),ev=evOf(o.seed,day),mn=d.fl>1?(o.menu&&o.menu.length===2?o.menu:[0,1]):[0],PR=up.move?MP:P.price,tr=ev&&EV[ev].f,F=mn.map(i=>FLV[i]),PF=F.map((x,k)=>PR+(x.v||0)+(tr!=null&&mn[k]===tr?TREND:0));
 const G={day,up,t:0,L:plan(o.seed,day,up,mn),menu:mn,pf:PF,i:0,q:[],ev,price:PR,molds:Array.from({length:(up.mold?2:1)+(up.help?1:0)},()=>null),hi:up.help?(up.mold?2:1):-1,ht:0,boards:0,fl:d.fl,tray:[],coin:0,tips:0,hot:0,cold:0,served:0,lost:0,combo:0,best:0,left:0,giveT:0,over:0,soldOut:false,hotT:P.hot*(up.warm?2:1)*(ev==='cold'?.75:1),ev:[],id:1};
 const bk=F.map(x=>x.b||P.bake),hk=F.map(x=>G.hotT*(x.h||1)),wk=c=>{let w=1;F.forEach((x,k)=>{if(c.w[k]>0&&x.w)w=Math.max(w,x.w)});return w};G.bakeT=f=>bk[f];G.hotOf=f=>hk[f];
 const E=(k,x)=>G.ev.push(Object.assign({k},x||{}));
 G.stock=f=>G.tray.reduce((a,x)=>a+(f==null||x.f===f?1:0),0);
 G.canBake=()=>!G.over&&G.molds.some((m,i)=>!m&&i!==G.hi);
 G.pb=0;/* 내가 직접 구운 판 수 */G.bake=f=>{if(!G.canBake())return false;G.pb++;put(G.molds.findIndex((m,i)=>!m&&i!==G.hi),f|0);return true};
 const put=(i,f)=>{G.molds[i]={f,t:0};G.boards++;G.coin-=P.cost+(F[f].c||0);E('bake',{i,f,by:i===G.hi?1:0})};
 /* 굽기 알바: 자기 틀 하나를 맡아 모자란 맛을 구워요 (사장님보다 한 박자 늦게, 마지막 손님이 보이면 쉬어요) */
 const helper=dt=>{if(G.hi<0||G.molds[G.hi])return;G.ht-=dt;if(G.ht>0)return;G.ht=.6;if(G.i>=G.L.length-1&&G.q.every(c=>c.any||c.ty==='z'))return;let bf=-1,bn=2;for(let f=0;f<G.fl;f++){let n=-G.stock(f)-G.molds.reduce((a,m)=>a+(m&&m.f===f?P.n:0),0);for(const c of G.q)n+=c.w[f];for(let k=G.i;k<G.L.length&&G.L[k].t-G.t<6;k++)n+=G.L[k].w[f];if(n>bn){bn=n;bf=f}}if(bf>=0)put(G.hi,bf)};
 /* 달래기: 표정이 안 좋아진 손님을 톡 → 조금 더 기다려 줘요 (한 사람 한 번) */
 G.sad=c=>c.p<c.p0*.5;G.calm=id=>{const c=G.q.find(x=>x.id===id);if(!c||c.cm||!G.sad(c))return false;c.cm=1;c.p=Math.min(c.p0,c.p+P.calm);E('calm',{id});return true};
 G.coming=()=>G.L.slice(G.i).filter(c=>c.t-G.t<P.lead);
 const pay=(v,x)=>{G.coin+=v;E('pay',Object.assign({v},x))};
 G.step=dt=>{if(G.over)return;G.t+=dt;
  while(G.i<G.L.length&&G.L[G.i].t<=G.t){const c=G.L[G.i++],p=TY[c.ty].p*(o.nov?1.7:1)*wk(c);/* 12/27 처음 온 사람의 첫날(nov)만 1.7배 기다려 줘요 */G.q.push({id:G.id++,src:c,ty:c.ty,an:c.an,w:c.w.slice(),n:c.n,any:c.any||0,got:0,cg:0,p,p0:p,cm:0});E('come',{id:G.id-1})}
  G.molds.forEach((m,i)=>{if(!m)return;m.t+=dt;if(m.t>=bk[m.f]){for(let k=0;k<P.n;k++)G.tray.push({f:m.f,a:0,id:G.id++});G.molds[i]=null;E('done',{i,f:m.f})}});
  helper(dt);
  for(const x of G.tray){const h=x.a<hk[x.f];x.a+=dt;if(h&&x.a>=hk[x.f])E('chill',{f:x.f})}
  G.giveT-=dt;if(G.giveT<=0)for(const c of G.q.slice(0,3)){let b=-1;for(let k=0;k<G.tray.length;k++){const x=G.tray[k];if(c.w[x.f]<=0&&!c.any)continue;if(b<0)b=k;else{const y=G.tray[b],hx=x.a<hk[x.f],hy=y.a<hk[y.f];if(hx!==hy?hx:x.a>y.a)b=k}}if(b<0)continue;
    const x=G.tray.splice(b,1)[0],h=x.a<hk[x.f];if(c.any)c.any--;else c.w[x.f]--;c.got++;G.giveT=P.give;if(h){G.hot++;G.combo++;G.best=Math.max(G.best,G.combo)}else{G.cold++;c.cg++;if(G.combo>=5)E('cut');G.combo=0}
    pay(h?PF[x.f]:Math.round(PF[x.f]/2),{id:c.id,f:x.f,h,combo:G.combo});if(h&&G.combo%10===0){const v=Math.min(500,100+G.combo*10);G.tips+=v;pay(v,{id:c.id,tip:1,c10:G.combo})}
    if(c.any)c.any=G.tray.length?c.any:0;if(c.w[0]+c.w[1]<=0&&!c.any){G.served++;const tp=c.cg?0:TY[c.ty].tip;if(tp){G.tips+=tp;pay(tp,{id:c.id,tip:1})}G.q.splice(G.q.indexOf(c),1);E('bye',{id:c.id,ok:1,hot:!c.cg})}else if(c.p<c.p0*.35)c.p=c.p0*.35;/* 받기 시작하면 조금 참아 줘요 */break}
  for(const c of G.q.slice()){c.p-=dt;if(c.p<=0){G.q.splice(G.q.indexOf(c),1);G.lost++;if(G.combo>=5)E('cut');G.combo=0;E('bye',{id:c.id,ok:0,got:c.got})}}
  /* 마지막 손님이 왔는데 진열대가 비었으면 그것도 완판 */for(const c of G.q.slice())if(c.ty==='z'&&!G.tray.length&&!G.molds.some(m=>m)&&G.q.length===1){G.q=[];if(c.got)G.served++;E('bye',{id:c.id,ok:c.got?1:2,hot:!c.cg})}
  if(G.i>=G.L.length&&!G.q.length){G.over=1;G.left=G.tray.length+G.molds.reduce((a,m)=>a+(m?P.n:0),0);G.soldOut=!G.left&&G.served>0;if(G.soldOut)G.coin+=P.sold;E('close',{sold:G.soldOut})}};
 return G}
/* 🙋 12/27 도와주기 한 판으로 칠 때 받는 비율 0~1 (사용자 승인 표): 손님이 찾은 것 중 따끈하게 판 비율에서, 많이 남기거나 직접 안 구우면 깎임 */
const score=G=>{const w=G.L.reduce((a,c)=>a+c.n,0),v=G.hot+G.cold,q=(G.hot+G.cold*.5)/Math.max(1,w+Math.min(P.last,v)),ws=G.left/Math.max(P.n,G.boards*P.n),me=Math.min(1,G.pb*P.n/Math.max(1,w)/.45);return Math.max(0,Math.min(1,(q-.45)/.5))*Math.max(0,1-ws*4)*me};
/* 저녁 가게: 첫날은 셋, 그다음부터는 새것 먼저 + 못 산 것 (한 번에 셋까지) */
const shop=(day,up)=>{const L=Object.keys(ITEM).filter(k=>ITEM[k].day<=day&&!up[k]);return day<2?L:L.sort((a,b)=>ITEM[b].day-ITEM[a].day||ITEM[a].p-ITEM[b].p).slice(0,3)};
return{TY,AN,P,score,FLV,own,PAL,ITEM,MOVE,EV,evOf,dayOf,plan,create,shop,mul}})();
if(typeof module!=='undefined')module.exports=GOL;
