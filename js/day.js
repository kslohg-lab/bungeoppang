/* ===== 하루 장사 — 규칙 (12/25 · 12/27 두 번째 동네 '학교 앞') =====
   화면 없이 계산만 해요 (node로도 돌려요). 게임 코인·순위와는 상관없어요. 화면은 js/dayui.js
   하루 = 아침(메뉴판·개수·힘줄 곳) → 장사(10시~18시) → 저녁 결정 → 마감(21시)
   시간은 분: 0 = 오전 10시, 480 = 저녁 6시, 660 = 밤 9시 */
const DAY=(()=>{
const G=['off','stu','eld','fam','tou'],GN={stu:'학생',off:'직장인',eld:'어르신',fam:'가족',tou:'구경꾼'};
const AN={stu:['🐰','🐿️','🐹','🐱','🐵'],off:['🦊','🐨','🐶','🐸','🐯'],eld:['🦉','🦌','🦝','🦁','🦔'],fam:['🐷','🐻','🐑','🐮','🦆'],tou:['🐧','🐼','🦦','🍁']};
const FACE={stu:'rabbit',off:'fox',eld:'owl',fam:'pig',tou:'penguin'};
const F=[{k:'bean',n:'팥',e:'🫘',p:200},{k:'custard',n:'슈크림',e:'🍮',p:220},{k:'cheese',n:'치즈',e:'🧀',p:220},{k:'potato',n:'고구마',e:'🍠',p:240},{k:'choco',n:'초코',e:'🍫',p:240},{k:'star',n:'황금',e:'🌟',p:360}];
const DOUGH=80;
/* 좋아하는 정도 0~3 (3 = 제일 좋아함) */
const LIKE={stu:[0,1,2,0,3,1],off:[3,1,2,1,0,1],fam:[1,3,2,0,1,0],eld:[1,0,0,3,0,1],tou:[1,1,1,0,1,3]};
const BEST={stu:4,off:0,eld:3,fam:1,tou:5};
/* 한 번에 사는 개수: [1개,2개,3개,4개] 비율 */
const QTY={stu:[.5,.5,0,0],off:[.6,.4,0,0],eld:[.2,.6,.2,0],fam:[0,.2,.5,.3],tou:[.2,.6,.2,0]};
const WX={sun:{n:'맑음',i:'sun',v:1},cloud:{n:'흐림',i:'wind',v:.97},rain:{n:'비',i:'rain',v:.82,like:{2:1},t:'치즈'},snow:{n:'눈',i:'snow',v:.92,like:{3:1},g:{tou:1.5},t:'고구마'},cold:{n:'한파',i:'cold',v:.86,like:{3:1,0:1},g:{eld:.7},t:'고구마·팥'}};
/* 동네 소식: g = 무리별 배수, v = 모두 배수 */
const EV={exam:{n:'시험 끝난 날',s:'학생들이 몰려와요',i:'grad',g:{stu:1.9}},short:{n:'단축 수업',s:'학생이 일찍 끝나요',i:'school',g:{stu:1.25}},late:{n:'야근 주간',s:'직장인이 많아요',i:'city',g:{off:1.6}},party:{n:'동네 잔치',s:'어르신이 많이 오세요',i:'party',g:{eld:1.8}},show:{n:'거리 공연',s:'구경꾼이 모여요',i:'balloon',g:{tou:2.2,stu:1.1}},market:{n:'장날',s:'어르신이 많이 오세요',i:'basket',g:{eld:1.2}},road:{n:'길 공사',s:'손님이 조금 줄어요',i:'barrier',v:.8},rival:{n:'옆집 할인',s:'손님이 조금 줄어요',i:'tag',v:.86},fest:{n:'학교 축제',s:'학생과 구경꾼이 많아요',i:'tent',g:{stu:1.5,tou:1.4}},open:{n:'첫 장사 날',s:'직장인과 학생이 와요',i:'shop'},
 /* 학교 앞 */cram:{n:'시험 전날',s:'공부하느라 학생이 적어요',i:'lu_exam',g:{stu:.45}},sports:{n:'운동회',s:'가족과 학생이 많아요',i:'lu_shoes',g:{fam:1.9,stu:1.15}},trip:{n:'소풍 가는 날',s:'학생이 거의 없어요',i:'lu_picnic',g:{stu:.3}},rest:{n:'학교 쉬는 날',s:'학생 대신 가족이 와요',i:'house',g:{stu:.35,fam:1.8}},club:{n:'학예회',s:'구경꾼과 가족이 와요',i:'balloon',g:{tou:2.2,fam:1.4}},quick:{n:'일찍 끝나는 날',s:'학생이 많이 와요',i:'school',g:{stu:1.3}}};
/* 🍛 학교 앞의 규칙: 그날 급식 (평일에만). g = 학생 수 배수, like = 학생이 좋아하는 맛이 바뀜 */
const LU={curry:{n:'카레',i:'lu_curry',s:'평소만큼 와요',t:'<b>카레</b>가 나온 날은 평소와 같아요'},greens:{n:'나물 비빔밥',i:'lu_greens',s:'배고파서 더 와요',g:1.35,t:'<b>나물 비빔밥</b>이 나온 날은 학생이 배고파서 더 와요'},cutlet:{n:'돈가스',i:'lu_cutlet',s:'배불러서 덜 와요',g:.65,t:'<b>돈가스</b>가 나온 날은 학생이 배불러서 덜 와요'},cake:{n:'초코 케이크',i:'lu_cake',s:'초코 말고 치즈!',like:{4:1,2:3},t:'<b>초코 케이크</b>가 나온 날은 학생이 초코 대신 <b>치즈</b>를 찾아요'}};
const WDN=['월','화','수','목','금','토','일'];
/* 요일마다 주인공이 달라요 */
const WDT=[{off:1.8,stu:.9,fam:.45,eld:.8,tou:.5},{eld:2,off:.9,stu:.75,fam:.6,tou:.5},{stu:2,off:.8,fam:.7,eld:.7,tou:.6},{off:1.7,stu:1,fam:.6,eld:.9,tou:.6},{stu:1.4,off:1,tou:2.4,fam:.8,eld:.6},{fam:2.4,tou:1.8,stu:.7,off:.35,eld:.7},{fam:1.8,tou:1.6,eld:1.5,stu:.6,off:.3}];
const WDW=['직장인','어르신','학생','직장인','학생·구경꾼','가족·구경꾼','가족·어르신'];
const BASE={stu:.24,off:.24,fam:.2,eld:.24,tou:.12};
/* 학교 앞: 학생이 절반, 주말엔 조용 */
const WDT1=[{stu:1.25,off:1.3,fam:.6,eld:.8,tou:.6},{stu:1.2,eld:2,off:.9,fam:.6,tou:.6},{stu:1.8,off:.8,fam:.8,eld:.6,tou:.6},{stu:1.1,fam:1.7,off:1.5,eld:.7,tou:.6},{stu:1.6,tou:2,off:.8,fam:.8,eld:.6},{fam:2.6,tou:1.7,stu:.45,off:.5,eld:.8},{fam:1.8,eld:2,stu:.35,off:.5,tou:1.3}];
const WDW1=['학생·직장인','학생·어르신','학생','가족·직장인','학생·구경꾼','가족·구경꾼','가족·어르신'];
const BASE1={stu:.48,off:.14,fam:.16,eld:.13,tou:.09};
const wdt=D=>D.tw===1?WDT1:WDT,bas=D=>D.tw===1?BASE1:BASE;
/* 2주 대본: 하나씩 열려요 */
const SC=[
 {wx:'sun',ev:'open',g:['off','stu'],f:[0,4,2],sl:2,auto:1},
 {wx:'sun',ev:'market',g:['eld'],f:[3]},
 {wx:'rain',ev:'short',eve:1},
 {wx:'cloud',ev:'late',sl:3,shop:1},
 {wx:'sun',ev:'show',g:['tou'],f:[5]},
 {wx:'sun',ev:null,g:['fam'],f:[1]},
 {wx:'cloud',ev:'party',card:'lend'},
 {wx:'cold',ev:null,plan:1,focus:1,trend:2,ordAt:11},
 {wx:'snow',ev:'market',card:'soup'},
 {wx:'sun',ev:'exam'},
 {wx:'rain',ev:'road',card:'bulk'},
 {wx:'sun',ev:'fest',ord:{f:4,n:25}},
 {wx:'snow',ev:null,card:'tv'},
 {wx:'sun',ev:'party'}];
const LAST=14;
/* 학교 앞 첫 주 (급식을 하나씩 만나요). 그 뒤는 무작위 */
const SC1=[{wx:'sun',ev:null,lu:'greens'},{wx:'cloud',ev:null,lu:'cake'},{wx:'sun',ev:'quick',lu:'curry'},{wx:'cold',ev:'cram',lu:'cutlet'},{wx:'sun',ev:'exam',lu:'greens',card:'pupil'},{wx:'sun',ev:'club'},{wx:'snow',ev:null}];
/* 동네: 골목 별 셋을 모으거나 2주를 채우면 학교 앞이 열려요 */
const TOWN=[{k:'alley',n:'골목',im:'snack',s:'손님이 고르게 와요'},{k:'school',n:'학교 앞',im:'school',s:'학생이 절반 · 급식을 보고 준비해요'}];
/* 장사 도구 (장사로 번 돈으로만 사요. 게임 코인과는 따로) */
const TOOL=[{k:'pot',n:'밀가루 포대',im:'ig/dg2',p:[5000,17000],d:['한 번에 75개까지 구워요','한 번에 120개까지 구워요']},
 {k:'sign',n:'입간판',im:'ui/chalk',p:[7000,21000],d:['손님이 12% 더 와요','손님이 25% 더 와요']},
 {k:'soup',n:'어묵 국물',im:'ui/oden',p:[8000,23000],d:['단골이 25% 더 잘 생겨요','단골이 50% 더 잘 생겨요']},
 {k:'tv',n:'작은 텔레비전',im:'ui/tv',p:[9000,24000],d:['예상 개수가 더 정확해져요','예상 개수가 아주 정확해져요']}];
const POT=[45,75,120],SIGN=[1,1.12,1.25],SOUP=[1,1.25,1.5],RNG=[.2,.14,.09],RV=.2;/* RV = 단골이 하루에 들를 확률 */
/* 이번 주 계획 (2주차 월요일에 하나) */
const PLAN={coupon:{n:'학생 쿠폰',i:'ticket',a:'학생 단골이 2배로 생겨요',b:'붕어빵 값을 10% 깎아 줘요'},bulk:{n:'반죽 대량 계약',i:'box',a:'반죽값이 40% 싸요',b:'매일 50개 이상 구워야 해요'},slow:{n:'느긋한 한 주',i:'coffee',a:'단골이 1.4배로 생겨요',b:"'빠르게'를 고를 수 없어요"}};
const FOCUS=[{k:'fast',n:'빠르게',i:'stopw',s:'줄이 안 밀려요'},{k:'kind',n:'친절하게',i:'pheart',s:'단골이 더 생겨요'},{k:'call',n:'밖에서 부르기',i:'mega',s:'손님이 더 와요'}];
/* 낮에 생기는 일 */
const CARD={
 lend:{an:'🐻',at:250,t:'옆집 호떡 사장님이 왔어요',s:'반죽이 똑 떨어졌대요.\n6개만큼 빌려 달래요.',a:{n:'빌려주기',s:'남은 붕어빵 −6\n내일 손님을 보내 준대요',st:-6,next:4},b:{n:'미안해요',s:'오늘 장사를 지켜요'}},
 soup:{an:'🦉',at:230,t:'눈이 펑펑 내려요',s:'할머니들이 처마 밑에\n서 계세요.',a:{n:'국물 드리기',s:'장사 돈 −800\n어르신 단골 +2',c:-800,reg:['eld',2]},b:{n:'들어오시라 하기',s:'저녁에 손님 3명이\n더 와요',eve:3}},
 bulk:{an:'🐯',at:240,t:'공사장 아저씨가 왔어요',s:'간식으로 12개를\n한 번에 사고 싶대요.',a:{n:'12개 팔기',s:'남은 붕어빵 −12\n조금 싸게 팔아요',st:-12,sell:.85},b:{n:'아껴 두기',s:'저녁 손님을 기다려요'}},
 tv:{an:'🐼',at:240,t:'방송국에서 왔어요',s:'우리 가게를\n찍고 싶대요.',a:{n:'촬영하기',s:'저녁에 손님 6명이\n더 와요',eve:6},b:{n:'손님이 먼저예요',s:'단골 +2',reg:['fam',2]}},
 /* 학교 앞 */
 class:{an:'🦌',at:190,t:'선생님이 오셨어요',s:'우리 반 간식으로\n10개를 사고 싶대요.',a:{n:'10개 팔기',s:'남은 붕어빵 −10\n조금 싸게 팔아요',st:-10,sell:.85},b:{n:'아껴 두기',s:'학교 끝나는 시간을\n기다려요'}},
 pupil:{an:'🐹',at:330,t:'동전이 모자란 아이가 왔어요',s:'친구랑 둘이서\n먹고 싶대요.',a:{n:'친구 것까지 주기',s:'남은 붕어빵 −4\n학생 단골 +2',st:-4,reg:['stu',2]},b:{n:'하나만 주기',s:'남은 붕어빵 −1\n학생 단골 +1',st:-1,reg:['stu',1]}},
 band:{an:'🐿️',at:250,t:'밴드부가 왔어요',s:'가게 앞에서\n연습하고 싶대요.',a:{n:'좋아요',s:'저녁에 손님 5명이\n더 와요',eve:5},b:{n:'오늘은 조용히',s:'어르신 단골 +1',reg:['eld',1]}}};
const STAR=[{t:'reg',n:10,s:'단골 10명'},{t:'st',n:6,s:'완판 도장 6개'},{t:'reg',n:50,s:'단골 50명'}];
/* 동네마다 별 목표 · it = 별을 받으면 내 가게로 오는 기념 가구 (js/iso.js · 지급은 shop.js bzGive) */
const STARS=[STAR,[{t:'reg',n:50,s:'단골 50명'},{t:'st',n:10,s:'완판 도장 10개'},{t:'g',g:'stu',n:60,s:'학생 단골 60명'}]],ITEM=[['bz_board','bz_fish','bz_bell'],['bz_bag','bz_chalk','bz_rocket']],INM={bz_board:'단골 사진판',bz_fish:'황금 붕어 트로피',bz_bell:'골목 황금 종',bz_bag:'책가방 걸이',bz_chalk:'붕어빵 칠판',bz_rocket:'토토의 로켓'};

/* ---------- 도구 ---------- */
const mul=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuf=(a,r)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const even=(n,r)=>shuf([...Array(n)].map((_,i)=>(i+.5)/n),r);/* 고르게 퍼진 무작위: 사람이 적어도 운에 덜 휘둘리게 */
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const newS=(seed,run,tw)=>({v:1,tw:tw|0,seed:seed>>>0,run:run|0,d:0,coin:0,reg:{stu:0,off:0,eld:0,fam:0,tou:0},st:[],star:0,tool:{pot:0,sign:0,soup:0,tv:0},plan:null,know:{},next:0,hist:[],last:null,seen:{}});
const regN=S=>sum(S.reg);
const stN=S=>S.st.filter(x=>x>0).length;
const starsOf=S=>STARS[S.tw|0],starV=(S,q)=>q.t==='reg'?regN(S):q.t==='g'?S.reg[q.g]|0:stN(S);
/* 동네 옮기기: 단골·도장·별·날짜는 동네마다 따로, 장사 돈·도구·날씨 수첩은 같이 써요. 떠난 동네는 S.T[번호]에 그대로 넣어 둬요 */
const TK=['seed','run','d','reg','st','star','plan','next','hist','last'],wdK=k=>k.slice(0,3)==='wd_';
const townS=(S,t)=>(S.tw|0)===t?S:S.T&&S.T[t]||null,daysOf=(S,t)=>{const v=townS(S,t);return v?v.d|0:0},allDays=S=>TOWN.reduce((a,_,t)=>a+daysOf(S,t),0),opened=(S,t)=>{if(!t)return true;const v=townS(S,0);return!!v&&((v.star|0)>=3||(v.d|0)>=LAST)};
function goTown(S,t,seed){const c=S.tw|0;if(c===t||!TOWN[t]||!opened(S,t))return false;const o={k:{}};TK.forEach(k=>o[k]=S[k]);for(const k in S.know)if(wdK(k)){o.k[k]=1;delete S.know[k]}S.T=S.T||{};const n=S.T[t]||newS(seed!=null?seed:(S.seed*7+t*1013)>>>0,t?1:0);S.T[c]=o;delete S.T[t];TK.forEach(k=>S[k]=n[k]);Object.assign(S.know,n.k||{});S.tw=t;return true}
/* 그날의 조건 (1~14일은 대본, 그 뒤는 무작위로 계속) */
function schoolDay(S,d){const wd=d%7,o={d,wd,tw:1,g:G.slice(),f:[0,1,2,3,4,5],sl:3,eve:1,shop:1,focus:1,newG:[],newF:[],trend:Math.floor(mul(S.seed+Math.floor(d/7)*131)()*6),plan:wd===0?1:0},rd=k=>{const r=mul(S.seed*31+k*977),pk=L=>L[Math.floor(r()*L.length)];return{r,pk,wx:pk(['sun','sun','sun','cloud','cloud','rain','snow','cold']),ev:k%7<5?pk([null,null,null,'cram','quick','sports','club','trip','rest','fest','rival','road']):pk([null,null,'show','party','club','road'])}};
 if(d<SC1.length){const q=SC1[d];o.wx=q.wx;o.ev=q.ev;o.lu=q.lu;o.card=q.card}
 else{const q=rd(d);o.wx=q.wx;o.ev=q.ev;if(wd>0&&wd<5&&d>SC1.length&&rd(d-1).ev==='cram')o.ev='exam';o.lu=q.pk(['greens','greens','cutlet','cutlet','cake','cake','curry']);if(q.r()<.45)o.card=q.pk(['class','pupil','band','bulk','tv','lend'])}
 if(wd>4||o.ev==='trip'||o.ev==='rest')o.lu=null;if(o.card==='class'&&!o.lu)o.card='pupil';return o}
function dayOf(S,d){d=d==null?S.d:d;if(S.tw===1)return schoolDay(S,d);const wd=d%7,o={d,wd,g:[],f:[],sl:2,trend:null};
 for(let i=0;i<=Math.min(d,LAST-1);i++){const q=SC[i];if(q.g)o.g.push(...q.g);if(q.f)o.f.push(...q.f);if(q.sl)o.sl=q.sl;if(q.eve)o.eve=1;if(q.shop)o.shop=1;if(q.focus)o.focus=1;if(q.trend!=null)o.trend=q.trend}
 if(d<LAST){const q=SC[d];Object.assign(o,{wx:q.wx,ev:q.ev,card:q.card,plan:q.plan,ord:q.ord,auto:q.auto,newG:q.g||[],newF:q.f||[],newSl:!!(d&&q.sl),newEve:!!q.eve,newShop:!!q.shop,newFocus:!!q.focus,newTrend:q.trend!=null})}
 else{const r=mul(S.seed*31+d*977),pk=L=>L[Math.floor(r()*L.length)];o.wx=pk(['sun','sun','sun','cloud','cloud','rain','snow','cold']);o.ev=wd===1?'market':pk([null,null,'exam','late','party','show','road','rival','fest']);if(wd===0)o.plan=1;o.trend=Math.floor(mul(S.seed+Math.floor(d/7)*131)()*6);if(r()<.4)o.card=pk(['lend','soup','bulk','tv']);if(o.card==='soup'&&o.wx!=='snow')o.card='lend';/* 눈 안 오는 날에 '눈이 펑펑' 카드가 나오던 것 */o.newG=[];o.newF=[]}
 o.f.sort((a,b)=>a-b);o.g=G.filter(g=>o.g.includes(g));return o}
const lu=(D,g)=>g==='stu'&&D.lu&&LU[D.lu].g||1,bestOf=(D,g)=>g==='stu'&&D.lu==='cake'?2:BEST[g];
/* 무리별 손님 수 예상 */
function crowd(S,D,fo){const W=WX[D.wx],E=D.ev?EV[D.ev]:null,m={};let t=0;D.g.forEach(g=>{m[g]=bas(D)[g]*wdt(D)[D.wd][g]*((W.g||{})[g]||1)*((E&&E.g||{})[g]||1)*lu(D,g);t+=m[g]});/* 학교 앞은 학생이 빠지거나 몰리면 전체 손님 수도 같이 움직여요 */const tm=D.tw===1?Math.max(.72,Math.min(1.3,1+(t-1.2)*.55)):1;
 const allv=W.v*(E&&E.v||1)*(D.wd>=5?1.08:1),call=fo==='call'?1.25:fo==='fast'?1.08:1,walk=(14.5+Math.min(3,D.g.length-2)*1.3)*allv*SIGN[S.tool.sign]*call*tm+(S.next||0),o={};
 D.g.forEach(g=>{const mm=Math.max(.45,Math.min(1.7,wdt(D)[D.wd][g]*((E&&E.g||{})[g]||1)*lu(D,g)));o[g]=walk*m[g]/t+S.reg[g]*RV*allv*mm});return o}
/* 이 메뉴판을 보고 얼마나 좋아하나 (known = 수첩에 적힌 것만 아는 상태) */
const lk=(S,D,g,f,known)=>{let v=LIKE[g][f];if(g==='stu'&&D.lu&&LU[D.lu].like&&LU[D.lu].like[f]!=null)v=LU[D.lu].like[f];const w=WX[D.wx];if(v&&w.like&&w.like[f]&&(!known||S.know['wx_'+D.wx]))v+=w.like[f];if(D.trend===f&&(g==='stu'||g==='tou'))v+=1;return Math.min(3,v)};
function face(S,D,g,menu,known){let L=0,b=-1;for(const f of menu){const v=lk(S,D,g,f,known);if(v>L||(v===L&&v&&F[f].p>F[b<0?0:b].p)){L=v;b=f}}return{L,f:b}}
const BUY=[0,.55,.96,1],PLUS=[0,-.35,0,.4];
const qMean=(g,L)=>{const q=QTY[g].reduce((a,p,i)=>a+p*(i+1),0);return L===1?1:q+PLUS[L]};
const CAPN=S=>POT[S.tool.pot],bulkMin=S=>Math.min(50,CAPN(S));
/* 예상 = 비슷한 하루를 미리 여러 번 돌려 본 평균 (줄에서 돌아가는 손님까지 들어가요). 수첩에 없는 날씨 효과는 몰라요 */
let EXC={};const lineRisk=(S,D,menu,fo)=>{expect(S,D,menu,fo);return EXL};let EXL=0;function expect(S,D,menu,fo,known=true){const key=[S.tw|0,D.lu||'',S.seed,S.d,D.d,menu.slice().sort().join(''),fo,known?1:0,regN(S),Object.values(S.tool).join(''),Object.keys(S.know).length,S.next,S.plan].join('|');if(EXC[key]!=null){EXL=EXC[key][1];return EXC[key][0]}if(Object.keys(EXC).length>400)EXC={};
 let n=0,lg=0;const K=14,c={menu,fo};if(menu.length)for(let i=0;i<K;i++){const L=people(S,D,fo,1e6+i*13,0),a=serve(S,D,c,L,1e6,{known});n+=1e6-a.st;lg+=a.L.filter(q=>q.res==='long').length}
 n/=K;EXL=lg/K;if(D.ord&&menu.includes(D.ord.f))n+=D.ord.n;EXC[key]=[n,EXL];return n}
function range(S,D,menu,fo){const e=expect(S,D,menu,fo),r=RNG[S.tool.tv],o=D.ord&&menu.includes(D.ord.f)?D.ord.n:0,b=e-o,f5=x=>Math.max(0,Math.round(x/5)*5);let lo=f5(b*(1-r)+o),hi=f5(b*(1+r)+o);if(hi-lo<5)hi=lo+5;return{e,lo,hi}}
/* 손님이 오는 시각: 점심·하교·퇴근에 몰려요 */
const HRS=[.55,.75,1.7,1.05,.7,1.4,1.4,.85,1.4,1,.65];
/* 학교 앞 학생은 3~5시(학교 끝나는 시간)에 몰려요 */const HRS1=[.15,.2,.5,.5,1.3,2.9,2.5,1.3,1.4,.8,.35];
function atTime(u,h0,h1,H=HRS){let s=0;for(let i=h0;i<h1;i++)s+=H[i];let x=u*s;for(let i=h0;i<h1;i++){if(x<=H[i])return(i+x/H[i])*60;x-=H[i]}return h1*60-1}
const DAYSH=(()=>{let a=0,b=0;HRS.forEach((v,i)=>{b+=v;if(i<8)a+=v});return a/b})();
/* 🚪 오늘 손님이 예상보다 많을지(+)·적을지(−): -1~1. 문 앞에 기다리는 손님 수(0~3명)로 미리 보여 줘요 → 읽는 사람은 개수를 더 잘 맞혀요
   첫날은 딱 맞게, 3·4일째는 배우는 날이라 적은 날·많은 날로 정해 둠 */
const swing=(S,D)=>{if(D.d===0)return 0;if(S.run===0||S.run==null){if(D.d===2)return -.6;if(D.d===3)return .6}const r=mul(S.seed+D.d*7919+17);return r()+r()-1};
const door=(S,D)=>{const s=swing(S,D);return s<-.35?0:s<0?1:s<.35?2:3};
/* 그날 올 손님 명단 (메뉴와 상관없이 정해져 있어요) */
function people(S,D,fo,sd=0,noise=1){const r=mul(S.seed+D.d*7919+17+sd),c=crowd(S,D,fo),R0=RNG[S.tool.tv]*.92,nz=(r(),r(),1+swing(S,D)*R0*noise),L=[];
 const want=D.g.map(g=>({g,x:c[g]*nz}));let tot=Math.max(4,Math.round(want.reduce((a,q)=>a+q.x,0))),n=want.map(q=>Math.floor(q.x)),left=tot-n.reduce((a,b)=>a+b,0);
 want.map((q,i)=>[q.x-Math.floor(q.x),i]).sort((a,b)=>b[0]-a[0]).slice(0,Math.max(0,left)).forEach(q=>n[q[1]]++);
 want.forEach((q,i)=>{const k=n[i];if(!k)return;const u1=even(k,r),u2=even(k,r),u3=even(k,r),rg=Math.min(k,Math.round(S.reg[q.g]*RV)),ri=shuf([...Array(k)].map((_,j)=>j<rg),r);for(let j=0;j<k;j++)L.push({g:q.g,an:AN[q.g][Math.floor(r()*AN[q.g].length)],u1:u1[j],u2:u2[j],u3:u3[j],reg:ri[j],lv:r()})});
 shuf(L,r);const T=even(L.length,r).sort((a,b)=>a-b);L.forEach((p,i)=>{const u=T[i];const Hh=D.tw===1&&p.g==='stu'?HRS1:HRS;p.t=u<DAYSH?atTime(u/DAYSH,0,8,Hh):atTime((u-DAYSH)/(1-DAYSH),8,11,Hh);p.eve=p.t>=480;p.id=i});if(D.tw===1)L.sort((a,b)=>a.t-b.t).forEach((p,i)=>p.id=i);return L}
const qOf=(p,L)=>{if(L===1)return 1;let x=p.u2,i=0;const q=QTY[p.g];while(i<3&&x>q[i]){x-=q[i];i++}return i+1+(L===3&&p.u3<PLUS[3]?1:0)};
/* 줄이 이만큼 길면 그냥 가요 (직장인은 기다리는 걸 싫어해요) · SP = 한 사람에 걸리는 시간(분) */
const WAIT={off:2,tou:3,stu:4,fam:4,eld:5},SP=22,FSP={fast:12,kind:27,call:22};
/* 장사: 손님 목록을 시간 순서로 처리해요. st = 남은 개수 */
function serve(S,D,c,L,st,o={}){const out=[],sp=c.fo?FSP[c.fo]:SP,Q=c.fo==='fast'?2:0;let free=o.t0||0,q=[];
 for(const p of L){q=q.filter(x=>x>p.t);const A=face(S,D,p.g,c.menu,!!o.known),r={p,t:p.t,L:A.L,f:A.f,res:'',n:0};out.push(r);
  if(st<=0){r.res='empty';continue}
  if(A.L===0||(A.L===1&&p.u1>=(o.sale?.85:.55))||(A.L===2&&p.u1>=.96)){r.res='nomenu';r.w=bestOf(D,p.g);continue}
  if(q.length>=WAIT[p.g]+Q){r.res='long';continue}
  const s=Math.max(p.t,free)+sp;free=s;q.push(s);r.s=s;
  if(st<=0){r.res='empty';continue}
  const want=qOf(p,A.L)+(o.sale?1:0);r.n=Math.min(want,st);r.short=want-r.n;st-=r.n;r.res='buy';r.left=st}
 return{L:out,st,free}}
/* 하루의 앞부분(18시까지) */
function morning(S,D,c){const P=people(S,D,c.fo),day=P.filter(p=>!p.eve),n0=c.n;let st=n0,ord=null;
 if(D.ord){const ok=c.menu.includes(D.ord.f)&&st>=D.ord.n;ord={ok,n:D.ord.n,f:D.ord.f};if(ok)st-=D.ord.n}
 const cd=D.card&&CARD[D.card]?{k:D.card,at:CARD[D.card].at}:null;return{P,day,st0:st,ord,cd}}
/* 낮 장사 (카드가 있으면 카드 시각에서 끊어요) */
function noon(S,D,c,M,st,from,to,free){return serve(S,D,c,M.day.filter(p=>p.t>=from&&p.t<to),st,{t0:free})}
/* 저녁에 올 사람 수 예상 (직원이 해 주는 말) */
function eveGuess(S,D,c,M){const e=expect(S,D,c.menu,c.fo)-(D.ord&&c.menu.includes(D.ord.f)?D.ord.n:0),n=e*(1-DAYSH),k=sum(crowd(S,D,c.fo))*(1-DAYSH);return{n,p:k,lo:Math.max(1,Math.floor(k*.75)),hi:Math.ceil(k*1.25)}}
function evening(S,D,c,M,st,opt,ex,free){let L=M.P.filter(p=>p.eve);const r=mul(S.seed+D.d*4513+7),add=(k)=>{for(let i=0;i<k;i++){const w=D.g.map(g=>bas(D)[g]*wdt(D)[D.wd][g]);let x=r()*w.reduce((a,b)=>a+b,0),j=0;while(j<w.length-1&&x>w[j]){x-=w[j];j++}const g=D.g[j];L.push({g,an:AN[g][Math.floor(r()*AN[g].length)],u1:r(),u2:r(),u3:r(),reg:false,lv:r(),t:490+r()*150,eve:true,id:900+i+L.length,x:1})}};
 if(ex)add(ex);if(opt==='sale')add(Math.max(2,Math.round(L.length*.4)));L.sort((a,b)=>a.t-b.t);
 return serve(S,D,c,L,st,{t0:Math.max(480,free||0),sale:opt==='sale'})}
/* 단골이 되나 */
function regStep(S,D,c,r,k){const p=r.p;if(r.res==='buy'){if(p.reg)return r.L<3&&p.lv<.05?-1:0;let q=r.L===3?.165:r.L===2?.04:0;q*=SOUP[S.tool.soup]*(c.fo==='kind'?1.45:c.fo==='call'?.85:1);if(S.plan==='slow'&&D.d>=7)q*=1.4;if(S.plan==='coupon'&&D.d>=7&&p.g==='stu')q*=2;return p.lv<Math.min(.8,q)?1:0}
 return p.reg&&p.lv<(r.res==='nomenu'?.16:.22)?-1:0}
/* 마감 계산: R = 처리된 손님 전부, x = {opt,card,…} */
function close(S,D,c,M,R,st,x){const o={n:c.n,left:st,sold:0,rev:0,reg:{},up:0,down:0,cnt:{buy:0,nomenu:0,long:0,empty:0},byF:{},byG:{},best:{}};
 const pr=f=>F[f].p*(S.plan==='coupon'&&D.d>=7?.9:1);
 for(const r of R){o.cnt[r.res]++;const g=r.p.g,b=o.byG[g]=o.byG[g]||{n:0,buy:0,love:0,no:0,long:0,empty:0,up:0};b.n++;if(r.res==='buy'){b.buy++;if(r.L===3)b.love++;o.sold+=r.n;o.rev+=r.n*pr(r.f)*(r.p.eve&&x.opt==='sale'?.7:1);o.byF[r.f]=(o.byF[r.f]||0)+r.n}else b[r.res==='nomenu'?'no':r.res]++;
  const k=regStep(S,D,c,r);r.k=k;if(k>0){o.up++;b.up++;o.reg[g]=(o.reg[g]||0)+1}else if(k<0&&S.reg[g]+(o.reg[g]||0)>0){o.down++;o.reg[g]=(o.reg[g]||0)-1}}
 if(M.ord){if(M.ord.ok){o.sold+=M.ord.n;o.rev+=M.ord.n*pr(M.ord.f);o.byF[M.ord.f]=(o.byF[M.ord.f]||0)+M.ord.n;o.reg.stu=(o.reg.stu||0)+3;o.up+=3}else{const k=Math.min(3,S.reg.stu+(o.reg.stu||0));o.reg.stu=(o.reg.stu||0)-k;o.down+=k}}
 const cd=x.card;if(cd){if(cd.sell){const n=-cd.st,f=c.menu[0];o.sold+=n;o.rev+=n*pr(f)*cd.sell;o.byF[f]=(o.byF[f]||0)+n}if(cd.c)o.rev+=cd.c;if(cd.reg){o.reg[cd.reg[0]]=(o.reg[cd.reg[0]]||0)+cd.reg[1];o.up+=cd.reg[1]}if(cd.st&&!cd.sell)o.gave=-cd.st;if(cd.next)o.next=cd.next}
 const more=x.opt&&x.opt.more||0,dc=DOUGH*(S.plan==='bulk'&&D.d>=7?.6:1);o.cost=Math.round(c.n*dc+more*dc*2);o.rev=Math.round(o.rev);o.net=o.rev-o.cost;o.more=more;o.sale=x.opt==='sale';
 o.gone=o.cnt.empty;o.out=st<=2;/* 도장: 2 금 · 1 은 · 0 없음 */o.stamp=o.out?(o.gone<=3&&!o.sale?2:1):0;
 const pop=Object.entries(o.byF).sort((a,b)=>b[1]-a[1])[0];o.pop=pop?+pop[0]:c.menu[0];return o}
/* 🙋 12/28 도와주기 한 판으로 셀 때 받는 비율 (100% = 평소 붕어빵 한 판). 손이 덜 가서 붕어빵보다 낮게: 금 80 · 은 최대 55 · 완판 못 하면 최대 35
   s = 온 손님 중 산 손님 비율(조금만 구워 일찍 닫는 꾀 막기), w = 남긴 비율(너무 많이 굽는 꾀 막기) */
function score(o,c,R){const s=o.cnt.buy/Math.max(1,R.length),w=Math.max(0,o.left)/Math.max(1,c.n+(o.more||0)),k=Math.max(0,Math.min(1,(s-.15)/.5));return Math.round((o.stamp===2?.8:o.stamp===1?.55*k:.35*k*(1-Math.min(1,w)))*100)/100}
/* 저장에 반영 */
function apply(S,D,c,o){for(const g in o.reg)S.reg[g]=Math.max(0,S.reg[g]+o.reg[g]);S.coin=Math.max(0,S.coin+o.net);S.st.push(o.stamp);S.next=o.next||0;const W=WX[D.wx];o.learn=null;if(W.like&&!S.know['wx_'+D.wx]){S.know['wx_'+D.wx]=1;o.learn='wx_'+D.wx}else if(!S.know['wd_'+D.wd]&&D.d>=1){S.know['wd_'+D.wd]=1;o.learn='wd_'+D.wd}S.know['wd_'+D.wd]=1;
 S.last={menu:c.menu.slice(),n:c.n,fo:c.fo};S.hist.push({d:D.d,wx:D.wx,ev:D.ev,n:c.n,sold:o.sold,net:o.net,st:o.stamp,up:o.up,dn:o.down,pop:o.pop,g:Object.entries(o.byG).sort((a,b)=>b[1].n-a[1].n)[0]?.[0]||'off',reg:regN(S),gone:o.gone,left:o.left});
 if(S.hist.length>14)S.hist=S.hist.slice(-14);const up=[];while(S.star<3){const q=starsOf(S)[S.star];if(starV(S,q)>=q.n){S.star++;up.push(S.star)}else break}o.stars=up;S.d++;if(S.d%7===0)S.plan=null;return o}
/* 왜 그랬는지 (많아야 2줄) */
function why(S,D,c,o){const L=[],T=t=>L.push(t),B=o.byG,by=k=>Object.entries(B).sort((a,b)=>b[1][k]-a[1][k])[0];
 const lv=by('love'),no=by('no'),nm=f=>F[f].n;
 if(o.sale&&o.stamp)T({i:'tag',t:'값을 내렸더니 저녁 손님이\n하나씩 더 사 갔어요'});else if(o.more&&o.stamp)T({i:'pan',t:'급히 더 구운 '+o.more+'개도\n다 팔렸어요'});
 if(!o.stamp&&o.left>2)T({i:'fish',t:o.left>=12?'예상보다 많이 구웠어요.\n'+o.left+'개가 남았어요':'아깝게 '+o.left+'개가 남았어요'});
 if(o.gone>3)T({i:'f_sad',t:'다 팔린 뒤에 '+o.gone+'명이 왔어요.\n조금 더 구워도 됐어요'});
 if(o.cnt.long>=2)T({i:'stopw',t:'줄이 길어서 '+o.cnt.long+'명이 돌아갔어요'+(D.focus&&c.fo!=='fast'&&S.plan!=='slow'?".\n바쁜 날엔 '빠르게'가 좋아요":'')});
 if(no&&no[1].no>=2){const g=no[0];T({h:FACE[g],t:GN[g]+' '+no[1].no+'명은 '+hl(nm(bestOf(D,g)))+(jong(nm(bestOf(D,g)))?'이':'가')+' 없어서\n그냥 갔어요'})}
 if(lv&&lv[1].love>=2){const g=lv[0],f=face(S,D,g,c.menu,false).f;T({h:FACE[g],t:GN[g]+(jong(GN[g])?'이':'가')+' 좋아하는 '+hl(nm(f))+(jong(nm(f))?'을':'를')+' 올려서\n'+(lv[1].up?'새 단골이 '+lv[1].up+'명 생겼어요':lv[1].love+'명이 웃으면서 갔어요')})}
 if(!L.length)T({i:'smile',t:'조용하지만 따뜻한 하루였어요'});return L.slice(0,2)}
const hl=s=>'<b>'+s+'</b>',jong=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return c>=0&&c%28>0};
const NOTE={wx_rain:{i:'rain',t:'비 오는 날엔 <b>치즈</b>가 더 잘 나가요'},wx_snow:{i:'snow',t:'눈 오는 날엔 <b>고구마</b>가 더 잘 나가요'},wx_cold:{i:'f_cold',t:'한파에는 <b>고구마</b>와 <b>팥</b>이 더 잘 나가요'}};
NOTE.door={i:'people',t:'문 앞에 기다리는 손님이 많으면 <b>더</b>,<br>조용하면 <b>덜</b> 구우면 좋아요'};
WDN.forEach((w,i)=>{const a=WDW[i];NOTE['wd_'+i]={i:'cal',t:w+'요일에는 <b>'+a+'</b>'+(jong(a)?'이':'가')+' 많이 와요'}});
const NOTE1={};WDN.forEach((w,i)=>{const a=WDW1[i];NOTE1['wd_'+i]={i:'cal',t:w+'요일에는 <b>'+a+'</b>'+(jong(a)?'이':'가')+' 많이 와요'}});const note=(S,k)=>S.tw===1&&NOTE1[k]||NOTE[k];
return{LU,TOWN,STARS,ITEM,INM,starsOf,starV,townS,daysOf,allDays,opened,goTown,bestOf,note,G,GN,AN,FACE,F,LIKE,BEST,WX,EV,WDN,SC,LAST,TOOL,PLAN,FOCUS,CARD,STAR,NOTE,DOUGH,DAYSH,newS,regN,stN,dayOf,crowd,face,lk,expect,range,lineRisk,door,swing,CAPN,bulkMin,morning,noon,evening,eveGuess,people,close,score,apply,why,regStep,mul,jong,sum,SP,FSP,RV}})();
if(typeof module!=='undefined')module.exports=DAY;
