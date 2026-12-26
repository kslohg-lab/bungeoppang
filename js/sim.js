/* ===== 붕어빵2 규칙 + 시뮬레이터 (화면·DOM 없음) ===== */
const BP2=(()=>{
/* ---- 규칙 표: 숫자는 여기서만 고친다 ---- */
const R={
 len:90,rush:30,
 menu:[
  {n:'팥',e:'🫘',p:300,c:90,t:5.0,w:.06,bad:1.30,burn:1.50,col:'#8a3b3b',unlock:0},
  {n:'슈크림',e:'🍮',p:460,c:140,t:5.2,w:.055,bad:1.26,burn:1.45,col:'#ffd45a',unlock:4000},
  {n:'치즈',e:'🧀',p:720,c:215,t:5.4,w:.05,bad:1.22,burn:1.40,col:'#ffb830',unlock:9000},
  {n:'고구마',e:'🍠',p:1100,c:330,t:5.6,w:.045,bad:1.18,burn:1.35,col:'#b05ac0',unlock:18000},
  {n:'초코',e:'🍫',p:1700,c:510,t:5.8,w:.04,bad:1.14,burn:1.30,col:'#6a3a1f',unlock:36000},
  {n:'황금',e:'🌟',p:2600,c:780,t:6.0,w:.03,bad:1.10,burn:1.25,col:'#ffcf3a',unlock:72000}],
 cut:[[1,1500],[2,1900],[3,2400],[4,3100],[5,4100],[8,6700],[10,10800],[12,14300],[14,21500],[16,33000],[18,50000],[20,65000],[25,103000],[30,149000],[35,195000],[40,245000],[45,272000],[50,300000],[55,330000],[60,360000]],
 evCut:{fest:1.25,bomb:1.15,critic:1.2},
 up:{
  mold:{n:'틀 늘리기',e:'🔥',max:6,cost:[3000,7000,14000,26000,60000,110000]},
  speed:{n:'불 조절',e:'⏱️',max:5,cost:[2000,3200,5100,8200,13100]},
  auto:{n:'자동 반죽기',e:'🤖',max:1,cost:[5000]},
  pat:{n:'친절 교육',e:'💬',max:3,cost:[3000,6500,13000]},
  deco:{n:'가게 간판',e:'🏮',max:3,cost:[4000,10000,22000]},
  loc:{n:'장사 터',e:'🗺️',max:3,cost:[6000,16000,40000]},
  rack:{n:'접시 넓히기',e:'🍽️',max:2,cost:[3500,9000]}},
 loc:[{n:'골목 가게',e:'🏠',pm:1,sp:1,wall:'#fff3dc'},{n:'공원',e:'🌳',pm:1.15,sp:1.08,wall:'#eaf6dc'},{n:'학교 앞',e:'🏫',pm:1.3,sp:1.18,wall:'#e6eeff'},{n:'놀이공원',e:'🎡',pm:1.5,sp:1.28,wall:'#ffe6f4'}],
 wea:[{e:'☀️',n:'맑은 날',sp:1,pat:1,tp:0,w:50},{e:'🌧️',n:'비 오는 날',sp:.78,pat:1.1,tp:.2,w:25},{e:'❄️',n:'추운 날',sp:1.3,pat:.85,tp:0,w:25}],
 ev:{fest:{e:'🎪',n:'축제의 날',d:'손님이 몰려와요! 팁 ×1.5'},bomb:{e:'💣',n:'폭탄 주문의 날',d:'주문이 커요! 가격 ×1.25'},critic:{e:'🧐',n:'평론가의 날',d:'평론가 출몰! 완벽한 ✨ 준비'}},
 qm:{p:1.4,o:1.15,g:1},
 /* 맛 강화(5단계): 싼 맛일수록 많이 올라요. 값 = 기본값×(1+(fuX-1)×단계/5), 비용 = 기본값 × fuC */
 fuX:[2.4,2.0,1.7,1.5,1.35,1.2],fuC:[8,20,45,90,160],fuN:['','좋은','특제','명품','장인','전설의'],
 /* 2966주(11/2)부터 챌린지 새 규칙(V5): 주문 비율 완만 + 강화한 맛 주문↑, 새 컷트라인(51~60 마지막 구간 가파름) */
 ordG5:1.25,fuOrd:.12,fuX5:[2.05,1.8,1.6,1.45,1.35,1.2],
 cut5:[[1,1500],[2,1900],[3,2400],[4,3100],[5,4100],[8,6700],[10,10800],[12,14300],[14,21500],[16,33000],[18,52000],[20,70000],[25,115000],[30,160000],[35,200000],[40,255000],[45,335000],[50,440000],[55,530000],[60,650000]],
 asT:3.5,
 /* 2967주(11/9)부터 V6 (11/8 사용자: 일주일 당김): 50단계(처음 40 → 같은 날 50으로) · 식는 붕어빵(접시에 둔 시간 cool초마다 한 단계 아래, 마지막은 🥶 식음 값×coldM) · 주문 비율 더 완만 · 새 컷트라인 */
 maxStage6:50,cool:[12,24,40],coldM:.6,ordG6:1.12,fuOrd6:.06,
 cut6:[[1,1500],[2,1900],[3,2400],[4,3100],[5,4100],[8,6700],[10,10800],[12,14300],[14,24000],[16,38000],[18,62000],[20,88000],[25,165000],[30,245000],[35,310000],[40,390000],[45,450000],[50,520000]] /* 11/8 사용자: 40→50단계 (31~50을 완만하게 늘림 · 봇 expert 중앙 38→44, 완주 4/16 그대로) */,
 /* 🏔️ 2974주(12/28 월)부터 V7 (12/26 사용자 '50단계는 재미없다, 30단계로 줄이고 난이도 조절'): 30단계 · 처음은 조금 쉽게, 18단계부터 가파르게.
    근거 = 최근 5주 실제 기록 재생: 21단계 넘은 판의 중앙 순이익이 8~12단계에서 컷의 20배 넘음. 새 컷이면 30단계까지 간 22판 중 한 번도 안 막힌 판 14 (옛 컷 22) */
 maxStage7:30,
 cut7:[[1,1500],[2,1900],[3,2400],[4,3000],[5,3900],[8,5000],[10,8500],[12,12500],[14,22000],[16,52000],[18,105000],[20,160000],[25,270000],[30,390000]],
 ordG:1.9,ivBase:5.2,ivDay:.06,ivMin:2.9,emptyMax:4,maxStage:60,ticketMul:1.0,
 an:['🐶','🐱','🐰','🐻','🐼','🦊','🐯','🐸','🐵','🐧','🐹','🦁','🐿️','🍁','🦔','🦆','🐑','🦝','🦌','🦦','🦉','🐮','🐷','🐨'] /* 🍁 = 레서판다. 손님 동물은 그림만 달라요 (rng 한 번 그대로 → 기록 재생 같음) */
};
const DT=1/30;
function mul(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hs=(s,d)=>{let h=Math.imul(2166136261^s,16777619);h=Math.imul(h^d,2246822507);h^=h>>>15;h=Math.imul(h,3266489917);h^=h>>>13;return h>>>0};
const evOf=d=>d%5?null:d%25===0?'critic':(d/5)%2?'fest':'bomb';
function cutOf(d,A){A=A||R.cut;if(d<=A[0][0])return A[0][1];for(let i=1;i<A.length;i++){if(d<=A[i][0]){const a=A[i-1],b=A[i];return a[1]+(b[1]-a[1])*(d-a[0])/(b[0]-a[0])}}const z=A[A.length-1];return z[1]*Math.pow(1.05,d-z[0])}
const cutline=(d,v5,v6,v7)=>{const ev=evOf(d);return Math.round(cutOf(d,v7?R.cut7:v6?R.cut6:v5?R.cut5:null)*(ev?R.evCut[ev]:1)/50)*50};
/* 카드(사장님 인맥)까지 반영한 컷트라인 */
const cutRun=(run,d)=>{const v=V5(run),k=run&&run.cards?cn(run,'cut'):0,db=run&&run.cards?cn(run,'debt'):0,pt=v&&run.pity&&run.pity.d===d?run.pity.p/100:0;let m=Math.max(.7,1-.05*k)*(1+.03*db)*(1-pt),v6=V6(run),v7=V7(run);return m!==1?Math.round(cutline(d,v,v6,v7)*m/50)*50:cutline(d,v,v6,v7)};
/* 💪 응원 보너스: 같은 날(20일차까지)에서 3번 이상 떨어지면 그날 컷트라인 −5% / −10% (기록 ['P',d,p]) */
function setPity(run,d,p){if(run.lg)run.lg.push(['P',d,p]);if(!V5(run)||d>(V6(run)?15:20)||(p!==5&&p!==10))return false;run.pity={d,p};return true}
/* 🧰 보조 칸: 10단계부터 하나 장착, 5단계마다 바꿀 수 있어요 (기록 ['A',k]) */
/* 2967주(11/9)부터 🔮 눈치 반죽 → 🧊 여유 굽기 (내가 고른 맛과 다른 맛이 들어가서 괴리가 컸어요). 옛 주 기록 재생엔 눈치 반죽 그대로 */
const AS_WK=2967,WIDE=1.3,asNew=run=>!!run&&(run.mode==='free'||(run.wid|0)>=AS_WK);
const ASSIST_ALL=[{k:'nun',e:'🔮',n:'눈치 반죽',d:'속을 넣을 때 손님이 원하는데 접시에 없는 맛이 저절로 들어가요'},{k:'wide',e:'🧊',n:'여유 굽기',d:'✨ 완벽(초록) 구간이 '+Math.round((WIDE-1)*100)+'% 넓어져요 · 내가 고른 맛은 그대로'},{k:'srv',e:'🙋',n:'자동 서빙',d:'만들어 둔 붕어빵이 '+R.asT+'초마다 손님에게 저절로 나가요 (콤보는 안 쌓여요)'}];
const asList=run=>ASSIST_ALL.filter(a=>a.k==='srv'||(asNew(run)?a.k==='wide':a.k==='nun'));
const ASSIST=ASSIST_ALL;
const asBlock=run=>Math.floor((run.stage|0)/5);
const canAssist=run=>V5(run)&&run.mode==='week'&&(run.stage|0)>=10&&!run.over&&(run.asB|0)<asBlock(run);
function setAssist(run,k){if(run.lg)run.lg.push(['A',k]);if(!canAssist(run)||!asList(run).some(a=>a.k===k))return false;run.as=k;run.asB=asBlock(run);return true}
const fmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');

/* ---- 판(run) ---- */
function newRun(seed,mode){const r={lg:[],v:1,seed:seed>>>0,mode:mode||'week',day:1,coins:0,up:{mold:0,speed:0,auto:0,pat:0,deco:0,loc:0,rack:0},fu:[0,0,0,0,0,0],nf:1,ticket:0,tused:0,tot:0,bestNet:0,over:false,clear:false,stage:0};if(r.mode==='quick'){r.up.mold=6;r.up.auto=1;r.up.rack=1;r.qmf=6}return r}
const nMold=run=>Math.min(8,2+run.up.mold+cn(run,'mold')),MOLDS=8;
/* ⚡ 단판 챌린지 (12/11 사용자 '단판 챌린지 모드 하자 · 8개 틀 다 열고 팥맛만 하다가 점수가 올라가면서 자동으로 불 조절도 올라가고 맛도 늘어가는 방식'):
   상점 없이 한 판. 틀 8·자동 반죽기·접시 넓히기로 시작, 번 돈(점수)이 QK를 넘을 때마다 단계↑ → 홀수 단계 🔥불(빨리 굽고 빨리 탐), 짝수 단계 새 맛, 손님은 단계마다 많아지고 급해져요(d).
   하트 3개: 화나서 간 손님 · 까맣게 탄 붕어빵마다 하나. 다 잃으면 끝 */
const QPAT=1; /* 단판: 12/11 1.25 → 12/12 사용자 '손님 기다리는 시간을 늘리지 말고' → 1 */
const QK=[0,1200,3000,5500,9000,13500,19000,26000,35000,46000,60000,78000,100000,130000,170000,220000,285000,370000,480000,620000];
const qAt=l=>l<QK.length?QK[l]:Math.round(QK[QK.length-1]*Math.pow(1.3,l-QK.length+1)/1000)*1000;
const qLv=net=>{let l=0;while(net>=qAt(l+1)&&l<99)l++;return l};
const qD=l=>Math.min(24,1+Math.round(l*1.8));
/* 12/13 사용자 '난이도 앞당기기 (추천=빠르게)': 불은 단계마다 한 단씩 끝없이(5단계 = 5단), 손님 급해지는 속도 1.2 → 1.8 */
const qInfo=l=>{const sp=l,nf=1+Math.min(5,Math.floor(l/2));return{sp,nf,d:qD(l)}};
/* ⚡ 12/13 사용자 승인: 단판 새 맛은 짝수 단계에서 고르기(qPick) · 단판 맛 값은 팥 300부터 ×1.25씩(qP) · 🥶 식으면 버림 · 5단계부터 2단계마다 💖 하트 손님 / ⏳ 여유 손님 */
/* 12/13 사용자 '판 중간에 창이 떠서 흐름이 끊겨요 → 처음에 몇 가지 맛으로 할지 정해서': 시작 전 맛 가짓수(run.qmf 1~6), 짝수 단계마다 그 수까지 자동으로 하나씩 */
const qWhat=(l,nf,mf)=>'🔥 불 '+(l+1)+'단'+(l%2===0&&(nf|0)<(mf==null?6:mf)?' · 🆕 새 맛':'');
const qP=f=>Math.round(R.menu[0].p*Math.pow(1.25,f)),QSL=8;
function qApply(s,run,l){const q=qInfo(l);run.up.speed=q.sp;s.d=q.d;s.qL=l}
function qPick(s,run,yes){if(s.ph!=='pick')return false;if(run.lg)run.lg.push([s.tk,3,yes?1:0]);if(yes&&run.nf<6){run.nf++;fx(s,{k:'qnew',f:run.nf-1})}s.ph='play';return true}
/* 🌱 12/22 첫 장사(run.nov, 처음 온 사람 첫 판만 · 기록·순위 없음): 하트 없음 · 손님 NOV명 받으면 성공으로 끝 · 불 그대로 · 손님은 천천히(1명→2명, 1개→2개) · 2.2배 기다림 · 다 익은 뒤엔 천천히 탐 */
const NOV=8;
function qHit(s,run,why){if(s.ph!=='play'||run.nov)return;s.hp=Math.max(0,(s.hp|0)-1);fx(s,{k:'heart',hp:s.hp,why});fx(s,{k:'snd',n:'angry'});if(s.hp<=0){s.ph='end';s.endT=2.6;s.qEnd=why;fx(s,{k:'snd',n:'burn'})}}
const fuLv=(run,f)=>(run.fu&&run.fu[f])|0;
const fuXf=(run,f)=>(V5(run)?R.fuX5:R.fuX)[f];
/* 11/12 VOC: 강화 미리보기 '→ 다음 값'에 카드(⭐ 오늘의 추천·🎲 큰손)·팥 주간이 빠져서 값이 떨어져 보였음 → 같은 계산(priceL)으로 */
/* 🧪 12/3 레시피: 가게 도와주기에서 맛 칸에 내 메뉴를 넣으면 run.rx[f]가 그 칸의 값·굽기를 바꿔요 (챌린지 run엔 rx가 없어서 그대로) */
const MN=(run,f)=>(run&&run.rx&&run.rx[f])||R.menu[f];
const price=(run,f)=>priceL(run,f,fuLv(run,f));
const priceL=(run,f,lv)=>{let v=(run&&run.mode==='quick'?qP(f):MN(run,f).p)*(1+(fuXf(run,f)-1)*lv/R.fuC.length);if(f===0&&wkr(run)==='pat')v*=2;if(run.cards){for(const c of run.cards)if(c==='flav:'+f)v*=1.25;if(cn(run,'big'))v*=1.12}return Math.round(v)};
/* ⚡ 단판(12/12 사용자 '손님 기다리는 시간 늘리지 말고 불 속도를 더 올릴 수 있게 · 뒤로 가니 지루해 안 끝나'): 불 6단계부터는 한 단계마다 0.9배씩 끝없이 빨라져요 (빨리 굽고 빨리 탐) */
const speedF=run=>run.mode==='quick'&&run.up.speed>5?.7*Math.pow(.9,run.up.speed-5):Math.max(.6,(1-.06*run.up.speed)*(1-.08*cn(run,'fast')));
const tSide=(run,f)=>MN(run,f).t*speedF(run);
const L=run=>R.loc[run.up.loc];
/* ---- 🃏 카드: 5단계를 넘길 때마다 3장 중 1장 (주 시드로 모두 같은 3장). 같은 카드는 겹쳐요. 2966주(11/2)부터 ---- */
const CARD_WK=2966;
/* V5 = 새 규칙이 켜진 판: 챌린지 이번 주 판(2966주부터)·연습 판. 가게(shop)는 그대로 */
const NEW_WK=2966,V5=run=>!!run&&(run.mode==='free'||run.mode==='quick'||(run.mode==='week'&&(run.wid|0)>=NEW_WK));
const V6_WK=2967,V6=run=>!!run&&(run.mode==='week'||run.mode==='free'||run.mode==='quick')&&(run.wid|0)>=V6_WK;
const V7_WK=2974,V7=run=>!!run&&(run.mode==='week'||run.mode==='free')&&(run.wid|0)>=V7_WK;
const maxSt=run=>V7(run)?R.maxStage7:V6(run)?R.maxStage6:R.maxStage;
/* 📅 주간 규칙: 2968주(11/16)부터 (11/8 사용자: 일주일 당김) 매주 하나 (주 번호로 정해져서 모두 같아요) */
const WKR_WK=2968,WKR=[{k:'pat',e:'🫘',n:'팥의 주간',d:'팥 붕어빵 값이 2배!'},{k:'gold',e:'🌟',n:'황금 러시',d:'황금 주문이 2배 · 대신 완벽 구간이 좁아요'},{k:'rain',e:'🌧️',n:'장마 주간',d:'비 오는 날이 많아요 (손님↓ 팁↑)'},{k:'fest',e:'🎪',n:'축제 주간',d:'축제 날이 더 자주 와요 (손님 몰림 · 팁 ×1.5)'},{k:'vip',e:'👑',n:'큰손 주간',d:'VIP 손님이 2배 더 와요'},{k:'critic',e:'🎩',n:'평론가 주간',d:'평론가가 자주 와요 (✨ 완벽만 받지만 극찬 보너스)'},{k:'cold',e:'❄️',n:'한파 주간',d:'추운 날이 많아요 (손님↑ 참을성↓)'},{k:'card4',e:'🃏',n:'카드 부자',d:'카드를 4장 중에서 골라요'}];
/* 8주마다 한 바퀴: 축제 → 팥 → 장마 → 큰손 → 황금 → 한파 → 평론가 → 카드 부자 */
const WKO=['fest','pat','rain','vip','gold','cold','critic','card4'],wkIdx=w=>w<WKR_WK?-1:WKR.findIndex(x=>x.k===WKO[(w-WKR_WK)%WKO.length]);
const wkRule=w=>{const i=wkIdx(w|0);return i<0?null:WKR[i]};
const wkr=run=>run&&run.mode==='week'&&(run.wid|0)>=WKR_WK?(wkRule(run.wid)||{}).k:null;
const evRun=(run,d)=>{const e=evOf(d);if(!e&&wkr(run)==='fest'&&d%5===3)return'fest';return e};
/* 🔥 식는 붕어빵: 접시에 놓인 지 오래될수록 품질이 내려가요 (p→o→g→c) */
const QL=['p','o','g','c'];function rq(s,run,r){if(!V6(run)||r.t==null)return r.q;const a=s.t-r.t,C=R.cool;let i=QL.indexOf(r.q);if(i<0)return r.q;if(a>=C[2])return'c';if(a>=C[1])i+=2;else if(a>=C[0])i+=1;return QL[Math.min(2,i)]}
const CARDS=[
 {k:'pat',e:'🤗',n:'따뜻한 미소',d:'손님 참을성 +15%'},
 {k:'tip',e:'💝',n:'단골 서비스',d:'팁 +50%'},
 {k:'fast',e:'⏱️',n:'센 불',d:'굽는 시간 −8%'},
 {k:'cheap',e:'🫘',n:'재료 도매',d:'재료비 −25%'},
 {k:'cash',e:'💰',n:'깜짝 보너스',d:'지금 바로 코인 +단계×400'},
 {k:'combo',e:'🔥',n:'콤보 장인',d:'콤보 보너스가 더 빨리 쌓이고 최대 +80%까지'},
 {k:'perf',e:'✨',n:'장인의 손',d:'PERFECT 값 ×1.4 → ×1.6'},
 {k:'rush',e:'🏃',n:'손님 몰이',d:'손님 +18% 더 자주, 대신 참을성 −8%'},
 {k:'vip',e:'👑',n:'VIP 초대장',d:'VIP 손님이 2배 더 와요'},
 {k:'cut',e:'📉',n:'사장님 인맥',d:'컷트라인 −5%'},
 {k:'flav',e:'⭐',n:'오늘의 추천',d:'지금 가장 비싼 맛 값 +25%'},
 {k:'critic',e:'🎩',n:'평론가 환영',d:'평론가가 3배 더 오고 극찬 보너스 +60%'},
 {k:'mold',e:'🍳',n:'임시 틀',d:'틀 +1 (최대 8개)'},
 {k:'calm',e:'🌙',n:'느긋한 마감',d:'마지막 30초에 손님이 덜 몰려요'},
 {k:'slow',e:'🧊',n:'약불 조절',d:'다 익은 뒤 타는 속도 −20%'},
 /* ⚖️ 양날 카드: 보너스가 크지만 손해도 있어요. 한 장씩만 */
 {k:'big',e:'🎲',n:'큰손 장사',d:'모든 판매가 +12%, 대신 손님 참을성 −25%',r:1},
 {k:'hot',e:'🌋',n:'강불 승부',d:'PERFECT 값 +0.5, 대신 초록 구간이 25% 좁아져요',r:1},
 {k:'picky',e:'🕶️',n:'깐깐한 동네',d:'PERFECT·GREAT 값 +30%, 대신 GOOD 빵은 반값',r:1},
 {k:'debt',e:'💸',n:'외상 장부',d:'지금 바로 코인 +단계×3,000, 대신 남은 판 컷트라인 +3%',r:1}];
const CK={};CARDS.forEach(c=>CK[c.k]=c);
const cn=(run,k)=>{let n=0;if(run.cards)for(const c of run.cards)if(c===k||c.startsWith(k+':'))n++;return n};
const canCard=run=>run.mode==='week'&&(run.wid|0)>=CARD_WK;
/* 이번에 고를 단계 (넘긴 단계가 5의 배수이고 아직 안 골랐으면) */
const cardStage=run=>{const st=run.stage|0;return canCard(run)&&st>0&&st%5===0&&st<maxSt(run)&&!(run.ck||[]).includes(st)?st:0};
function cardOffer(run){const st=cardStage(run);if(!st)return[];const rng=mul(hs(run.seed,st*977+31)),idx=CARDS.map((_,i)=>i).filter(i=>!(CARDS[i].r&&cn(run,CARDS[i].k))&&!(CARDS[i].k==='cut'&&V5(run)&&cn(run,'cut')>=2));
 for(let i=idx.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]]}return idx.slice(0,wkr(run)==='card4'?4:3).map(i=>CARDS[i].k)}
function pickCard(run,k){const st=cardStage(run);if(!st||!cardOffer(run).includes(k))return false;if(run.lg)run.lg.push(['C',k]);
 if(!run.cards)run.cards=[];if(!run.ck)run.ck=[];run.ck.push(st);
 if(k==='flav')run.cards.push('flav:'+(run.nf-1));else run.cards.push(k);
 if(k==='cash')run.coins+=st*400;if(k==='debt')run.coins+=st*3000;return true}
/* 접시: 0단계 전체 10개, 1단계 전체 16개, 2단계 맛마다 10개 */
const rackLv=run=>run.up.rack|0;
const rackCap=run=>[10,16,10][rackLv(run)];
/* ⚡ 단판(12/11 사용자 '접시 제한 없애죠'): 접시는 끝없이 */
const rackFull=(s,run,f)=>run.mode==='quick'?false:rackLv(run)>=2?s.rack.filter(r=>r.f===f).length>=10:s.rack.length>=rackCap(run);
function upCost(run,k){if(k==='fl')return run.nf>=R.menu.length?null:R.menu[run.nf].unlock;
 if(k[0]==='f'&&k[1]==='u'){const f=+k[2];if(!(f<run.nf))return null;const lv=fuLv(run,f);return lv>=R.fuC.length?null:Math.round(R.menu[f].p*R.fuC[lv]/100)*100}const u=R.up[k],lv=run.up[k]|0;return lv>=u.max?null:u.cost[lv]}
function buy(run,k){if(run.lg)run.lg.push(['B',k]);const c=upCost(run,k);if(c==null||run.coins<c)return false;run.coins-=c;if(k==='fl')run.nf++;else if(k[0]==='f'&&k[1]==='u'){if(!run.fu)run.fu=[0,0,0,0,0,0];run.fu[+k[2]]++}else run.up[k]=(run.up[k]|0)+1;return true}
const ticketCost=run=>Math.round(cutline(run.day,V5(run),V6(run),V7(run))*R.ticketMul/100)*100;
/* 탈락 직후 부활권을 사서 같은 날을 다시 (기록 ['V']). 옛 기록에는 없어서 재생 결과가 그대로예요 */
const canLateRevive=run=>!!run.over&&!!run.failed&&!run.clear&&!run.giveUp&&run.coins>=ticketCost(run);
/* 🤖 12/2 사용자: 자동 반죽기는 처음부터 (기록 ['G']). 옛 기록엔 없어서 재생 결과가 그대로예요 */
function giftAuto(run){if(run.lg)run.lg.push(['G']);run.up.auto=1}
function lateRevive(run){if(run.lg)run.lg.push(['V']);if(!canLateRevive(run))return false;run.coins-=ticketCost(run);run.over=false;run.failed=0;run.tused++;return true}
function buyTicket(run){if(run.lg)run.lg.push(['T']);const c=ticketCost(run);if(run.ticket||run.coins<c)return false;run.coins-=c;run.ticket=1;return true}

/* ---- 하루 ---- */
function newDay(run){
 if(run.lg)run.lg.push(['D']);
 const d=run.day,rng=mul(hs(run.seed,d*7919+13)),wk=wkr(run),WW=wk==='rain'?[30,55,15]:wk==='cold'?[30,15,55]:R.wea.map(x=>x.w);let r=rng()*100,wi=0,acc=0;for(let i=0;i<R.wea.length;i++){acc+=WW[i];if(r<acc){wi=i;break}}
 const QM=run.mode==='quick',ev=QM?null:evRun(run,d);if(QM)wi=0;else if(ev==='fest')wi=0;else if(ev==='bomb')wi=1;
 return{d,ev,wea:R.wea[wi],loc:run.up.loc,rng,t:0,net:0,cut:QM?0:cutRun(run,d),cust:[null,null,null],mold:Array.from({length:MOLDS},()=>({s:0,f:0,p:0,qa:'g',sh:0})),rack:[],sel:0,combo:0,bc:0,spawnT:1.0,emp:0,served:0,lost:0,burnt:0,perf:0,good:0,made:0,
  tk:0,ph:'play',endT:0,done:false,rushed:false,idleT:0,busyT:0,fx:[],ban:2.6,hp:QM?3:0,qL:0,qSN:5,qSK:0,slowT:0}}
const wideOn=run=>!!run&&run.as==='wide'&&asNew(run)&&V5(run);
const wOf=(run,f)=>MN(run,f).w*(run&&run.cards&&cn(run,'hot')?.75:1)*(wideOn(run)?WIDE:1)*(f===5&&wkr(run)==='gold'?.8:1);
const qOf=(f,p,run)=>{const m=MN(run,f),w=wOf(run,f);return p>1+w+1e-9?(p>m.bad?'b':'g'):p>=1-w-1e-9?'p':'g'};
const perfMark=(f,run)=>{const w=wOf(run,f);return[1-w,1+w]};
const fx=(s,o)=>s.fx.push(o);
function takeCost(s,run,f){s.net-=(run.mode==='quick'?qP(f)*.3:MN(run,f).c)*Math.max(.25,1-.25*cn(run,'cheap'))}
/* 탄 붕어빵 톡 = 바로 버리고 빈 틀 (가게·연습은 바로, 챌린지는 2966주(11/2 월)부터: 이번 주 기록 다시 재생이 그대로 맞도록) */
const BURN_WK=2966,canToss=run=>run.mode!=='week'||(run.wid|0)>=BURN_WK;
const tossable=(run,m)=>canToss(run)&&((m.s===3&&m.p>MN(run,m.f).bad)||(m.s===4&&(m.qa==='b'||m.p>MN(run,m.f).bad)));
/* 🔮 눈치 반죽: 기다리는 손님 주문 − 접시 − 굽는 중 이 가장 많이 모자란 맛 (없으면 고른 맛) */
function nunF(s,run){if(run.as!=='nun'||!V5(run))return s.sel;const dem=[0,0,0,0,0,0];for(const c of s.cust)if(c&&c.leave<=0)c.ord.forEach((o,f)=>dem[f]+=o-c.got[f]);for(const r of s.rack)dem[r.f]--;
 for(let i=0;i<nMold(run);i++){const m=s.mold[i];if(m.s>=2&&m.s<=4)dem[m.f]--}let b=-1,bv=0;for(let f=0;f<run.nf;f++)if(dem[f]>bv||(dem[f]===bv&&bv>0&&f>b)){b=f;bv=dem[f]}return b>=0?b:s.sel}
function moldTap(s,run,i){if(run.lg)run.lg.push([s.tk,0,i]);if(s.ph!=='play'||i>=nMold(run))return;const m=s.mold[i];
 if(m.s===0){if(run.up.auto){m.f=nunF(s,run);takeCost(s,run,m.f);m.s=3;m.p=0;m.qa='g';fx(s,{k:'snd',n:'pour'});fx(s,{k:'pf',e:'💨',a:'m',i,n:2})}else{m.s=1;fx(s,{k:'snd',n:'pour'})}}
 else if(m.s===1){m.f=nunF(s,run);takeCost(s,run,m.f);m.s=2;fx(s,{k:'snd',n:'pour'})}
 else if(m.s===2){m.s=3;m.p=0;m.qa='g';fx(s,{k:'snd',n:'tap'})}
 else if(tossable(run,m)){m.s=0;m.p=0;s.burnt++;s.combo=0;fx(s,{k:'ft',t:'🗑️ 버렸어요',a:'m',i,c:'#ffb0a0'});fx(s,{k:'snd',n:'burn'})}
 else if(m.s===3){if(m.p<.85){m.sh=.25;fx(s,{k:'ft',t:'아직!',a:'m',i,c:'#fff'});fx(s,{k:'snd',n:'no'});return}m.qa=qOf(m.f,m.p,run);m.s=4;m.p=0;fx(s,{k:'snd',n:'flip'});fx(s,{k:'pf',e:'✨',a:'m',i,n:2})}
 else if(m.s===4){if(m.p<.85){m.sh=.25;fx(s,{k:'ft',t:'아직!',a:'m',i,c:'#fff'});fx(s,{k:'snd',n:'no'});return}
  if(rackFull(s,run,m.f)){s.full=(s.full|0)+1;fx(s,{k:'toast',t:rackLv(run)>=2?MN(run,m.f).e+' '+MN(run,m.f).n+' 접시가 꽉 찼어요! 먼저 손님에게 주세요':'접시가 꽉 찼어요! 먼저 손님에게 주세요'});fx(s,{k:'snd',n:'no'});return}
  const q=qOf(m.f,m.p,run),fq=(m.qa==='b'||q==='b')?'b':(m.qa==='p'&&q==='p')?'p':(m.qa==='p'||q==='p')?'o':'g';m.s=0;
  if(fq==='b'){s.burnt++;s.combo=0;fx(s,{k:'ft',t:'BURNT 😵',a:'m',i,c:'#ffb0a0'});fx(s,{k:'snd',n:'burn'})}
  else{s.rack.push(V6(run)?{f:m.f,q:fq,t:s.t}:{f:m.f,q:fq});s.made++;if(fq==='p'){s.perf++;fx(s,{k:'ft',t:'PERFECT! ✨',a:'m',i,c:'#ffe066'});fx(s,{k:'snd',n:'perf'});fx(s,{k:'pf',e:'✨',a:'m',i,n:4})}else if(fq==='o'){s.good++;fx(s,{k:'ft',t:'GREAT! 👍',a:'m',i,c:'#bff0b0'});fx(s,{k:'snd',n:'ready'})}else{fx(s,{k:'ft',t:'GOOD',a:'m',i,c:'#fff'});fx(s,{k:'snd',n:'ready'})}}}
 else if(m.s===5){m.s=0;fx(s,{k:'snd',n:'tap'})}}
function selFl(s,run,f){if(run.lg)run.lg.push([s.tk,2,f]);if(f<run.nf&&f>=0){s.sel=f;fx(s,{k:'snd',n:'tap'})}}
const pickR=(s,c,f,run)=>{const Rk=s.rack,Q=r=>rq(s,run,r);let k=Rk.findIndex(r=>r.f===f&&Q(r)==='p');if(k<0&&c.ty!=='critic'){k=Rk.findIndex(r=>r.f===f&&Q(r)==='o');if(k<0)k=Rk.findIndex(r=>r.f===f&&Q(r)==='g');if(k<0)k=Rk.findIndex(r=>r.f===f)}return k};
function canServe(s,c,run){return !!c&&c.leave<=0&&c.ord.some((o,f)=>o-c.got[f]>0&&pickR(s,c,f,run)>=0)}
function serve(s,run,ci,auto){if(run.lg&&!auto)run.lg.push([s.tk,1,ci]);if(s.ph!=='play')return;const c=s.cust[ci];if(!c||c.leave>0)return;let gave=0;const lc=L(run),nf=R.menu.length;
 for(let f=0;f<nf;f++)while(c.ord[f]-c.got[f]>0){const k=pickR(s,c,f,run);if(k<0)break;const r0=s.rack.splice(k,1)[0],r={f:r0.f,q:rq(s,run,r0)};c.got[f]++;gave++;
  const kc=cn(run,'combo'),cm=1+Math.min(.5+.3*kc,s.combo*(.05+.03*kc)),pk=cn(run,'picky'),qmv=(r.q==='p'?R.qm.p+.2*cn(run,'perf')+.5*cn(run,'hot'):(r.q==='c'?R.coldM:(R.qm[r.q]||1)))*(pk?(r.q==='g'||r.q==='c'?.5:1.3):1),val=Math.round(price(run,f)*qmv*cm*({vip:1.5,reg:1.2,group:1.1,critic:3}[c.ty]||1)*lc.pm*(s.ev==='bomb'?1.25:1));
  s.net+=val;fx(s,{k:'rx',i:ci,q:r.q});fx(s,{k:'ft',t:'+'+fmt(val),a:'c',i:ci,dy:gave*10,c:'#fff0a0'});fx(s,{k:'snd',n:'coin'});if(r.q==='p'&&!auto){s.combo++;s.bc=Math.max(s.bc,s.combo)}}
 if(!gave){if(auto)return;c.sh=.25;fx(s,{k:'nob',i:ci,t:c.ty==='critic'&&s.rack.length?'✨ PERFECT만 받아요!':'아직 없어요? 🥺'});fx(s,{k:'snd',n:'no'});return}
 if(c.ord.every((n,f)=>c.got[f]>=n)){let sum=0;c.ord.forEach((n,f)=>sum+=n*price(run,f));sum*=lc.pm;
  const tp=Math.round(sum*((c.pat/c.max>.5?.15:.05)+s.wea.tp+(s.ev==='fest'?.5:0))*(1+.5*cn(run,'tip')));
  let ex=0;if(c.ty==='critic'){ex=Math.round((1500+s.d*150)*(1+.6*cn(run,'critic')));fx(s,{k:'ft',t:'평론가 극찬! 🎩 +'+fmt(ex),a:'c',i:ci,dy:-40,c:'#ffe066'})}else if(c.ty==='group')ex=1000+s.d*100;
  s.net+=tp+ex;fx(s,{k:'ft',t:'팁 +'+fmt(tp)+' 💝',a:'c',i:ci,dy:-20,c:'#ffd0e0'});c.leave=.8;c.happy=1;s.served++;if(run.nov&&s.served>=NOV){s.ph='end';s.endT=2;fx(s,{k:'snd',n:'fanfare'})}fx(s,{k:'rx',i:ci,done:1});fx(s,{k:'pf',e:'💖',a:'c',i:ci,n:3});
  if(c.sp==='hp'){if((s.hp|0)<3){s.hp++;fx(s,{k:'hpup',hp:s.hp});fx(s,{k:'snd',n:'perf'})}else{const b=Math.round(sum*2);s.net+=b;fx(s,{k:'ft',t:'💖 하트 가득! +'+fmt(b),a:'c',i:ci,dy:-40,c:'#ffd0e0'})}}else if(c.sp==='slow'){s.slowT=QSL;fx(s,{k:'slow'});fx(s,{k:'snd',n:'perf'})}}}
function spawnC(s,run){const free=[0,1,2].filter(i=>!s.cust[i]);if(!free.length)return false;const rng=s.rng,sl=free[Math.floor(rng()*free.length)],d=s.d,r=rng()*100,lc=run.up.loc,ev=s.ev;
 const wk=wkr(run),crit=(d>=(wk==='critic'?6:10)?(ev==='critic'?12:3)*(wk==='critic'?2.5:1):0)*(1+2*cn(run,'critic')),grp=d>=8?(ev==='bomb'?14:5)+(lc===3?4:0):0,vp=(d>=6?5+(lc===3?5:0):0)*(1+cn(run,'vip'))*(wk==='vip'?2:1),rg=d>=2?9+(lc===1?8:0):0,hu=d>=3?18+(lc===2?14:0):0;
 let ty='n',c=crit;if(r<c)ty='critic';else if(r<(c+=grp))ty='group';else if(r<(c+=vp))ty='vip';else if(r<(c+=rg))ty='reg';else if(r<(c+=hu))ty='hurry';
 const sp=run.mode==='quick'&&s.qSN&&s.qL>=s.qSN?(s.qSK?'slow':'hp'):null;if(sp){ty='n';s.qSN+=2;s.qSK^=1}
 let n=ty==='vip'?3+Math.floor(rng()*3):ty==='group'?6+Math.floor(rng()*3):ty==='critic'?2:1+Math.floor(rng()*(d<5?2:d<12?3:4));
 if(run.nov){ty='n';n=Math.min(n,s.served<3?1:2)}
 if(ev==='bomb'&&!['vip','group','critic'].includes(ty))n+=1;
 const ord=[0,0,0,0,0,0],nf=run.nf,wt=[],v5=V5(run),v6=V6(run);let tot=0,wv=1;const gk=wkr(run)==='gold';for(let f=0;f<nf;f++){const w=(v5?wv*(1+(v6?R.fuOrd6:R.fuOrd)*fuLv(run,f)):wv)*(gk&&f===5?2:1);wt.push(w);tot+=w;wv*=v6?R.ordG6:v5?R.ordG5:R.ordG}
 for(let i=0;i<n;i++){let x=rng()*tot,f=0;while(f<nf-1&&x>=wt[f]){x-=wt[f];f++}ord[f]++}
 const an=ty==='critic'?'🧐':R.an[Math.floor(rng()*R.an.length)];
 /* 12/14 사용자 '도와주기: 메뉴 보고 만들었는데 다 굽기도 전에 나가요 · 콤보 안 끊기게 넉넉히' (승인): 가게 도와주기(shop)만 레벨 감소 최대 30% → 15%, 최소 = 주문한 맛 한 판(두 면) 굽는 시간×2 + 4초 */
 const SH=run.mode==='shop';let base=({n:34,reg:38,hurry:19,vip:52,group:80,critic:42})[ty]*(SH?Math.max(.85,1-d*.01):Math.max(.7,1-d*.02))*(1+.08*run.up.pat)*s.wea.pat*(1+.15*cn(run,'pat'))*Math.max(.6,1-.08*cn(run,'rush'))*(cn(run,'big')?.75:1)*(run.mode==='quick'?QPAT:1)*(run.nov?2.2:1);
 if(SH){let mx=0;ord.forEach((n,f)=>{if(n>0)mx=Math.max(mx,2*tSide(run,f))});base=Math.max(base,mx*2+4)}
 const pb=sp?base*.75:base;s.cust[sl]={an,ty,ord,got:[0,0,0,0,0,0],pat:pb,max:pb,in:0,leave:0,sh:0};if(sp){s.cust[sl].sp=sp;fx(s,{k:'qsp',sp,i:sl})}return true}
function step(s,run,dt){
 if(s.ph==='pick')return;
 s.tk++;
 if(s.ph==='end'){s.endT-=dt;if(s.endT<=0)s.done=true;return}
 s.t+=dt;if(s.ban>0)s.ban-=dt;const QM=run.mode==='quick',remain=QM?1e9:R.len-s.t;
 if(QM){if(s.slowT>0)s.slowT=Math.max(0,s.slowT-dt);const l=run.nov?0:qLv(s.net);if(l>s.qL){qApply(s,run,l);fx(s,{k:'qlv',l,w:qWhat(l,run.nf,run.qmf)});fx(s,{k:'snd',n:'win'});if(l%2===0&&run.nf<Math.max(1,Math.min(6,run.qmf|0))){run.nf++;fx(s,{k:'qnew',f:run.nf-1})}}
  if(V6(run)){let n=0;for(let k=s.rack.length-1;k>=0;k--){const r=s.rack[k];if(r.t!=null&&s.t-r.t>=R.cool[2]){s.rack.splice(k,1);n++}}if(n)fx(s,{k:'cold',n})}}
 if(!QM&&!s.rushed&&remain<R.rush){s.rushed=true;fx(s,{k:'rush'});fx(s,{k:'snd',n:'win'})}
 const present=s.cust.some(c=>c&&c.leave<=0);s.emp=present?0:s.emp+dt;
 const baking=s.mold.some((m,i)=>i<nMold(run)&&(m.s===3||m.s===4||m.s===1||m.s===2));
 if(!present&&!baking)s.idleT+=dt;else s.busyT+=dt;
 s.spawnT-=dt;if(s.emp>R.emptyMax&&s.spawnT>0)s.spawnT=0;
 /* ⚡ 단판(12/11 사용자 '손님들 끊없이 오게'): 자리가 비면 0.6~1.2초 뒤 바로 다음 손님 */
 if(run.nov&&s.spawnT<=0){const p=s.cust.filter(c=>c&&c.leave<=0).length;if(s.served+p>=NOV||p>=(s.served<2?1:2))s.spawnT=.25}
 if(QM&&s.spawnT<=0){if(spawnC(s,run))s.spawnT=.6+.6*s.rng();else s.spawnT=.25}
 else if(s.spawnT<=0){if(spawnC(s,run)){const iv=Math.max(R.ivMin,R.ivBase-R.ivDay*s.d)/(s.wea.sp*(1+.06*run.up.deco)*L(run).sp*(s.ev==='fest'?1.6:s.ev==='bomb'?.8:1)*(1+.18*cn(run,'rush')))*(s.rushed?Math.min(1,.65+.15*cn(run,'calm')):1);s.spawnT=iv*(.8+.4*s.rng())}else s.spawnT=1}
 s.cust.forEach((c,i)=>{if(!c)return;c.in=Math.min(1,c.in+dt*3);if(c.sh>0)c.sh-=dt;
  if(c.leave>0){c.leave-=dt;if(c.leave<=0)s.cust[i]=null;return}
  if(!(QM&&s.slowT>0))c.pat-=dt;if(c.pat<=0){c.leave=.8;c.angry=1;s.lost++;s.combo=0;fx(s,{k:'rx',i,ang:1});fx(s,{k:'ft',t:c.sp?'💨 놓쳤어요':'😡',a:'c',i,c:'#ff8080'});fx(s,{k:'snd',n:'angry'});if(QM&&!c.sp)qHit(s,run,'angry')}});
 if(run.as==='srv'&&V5(run)){s.asT=(s.asT==null?R.asT:s.asT)-dt;if(s.asT<=0){let bi=-1,bp=1e9;s.cust.forEach((c,i)=>{if(canServe(s,c,run)&&c.pat<bp){bp=c.pat;bi=i}});if(bi>=0){serve(s,run,bi,true);fx(s,{k:'asrv',i:bi});s.asT=R.asT}else s.asT=.2}}
 for(let i=0;i<nMold(run);i++){const m=s.mold[i];if(m.sh>0)m.sh-=dt;if(m.s===3||m.s===4){const b=m.p,ks=m.p>1?cn(run,'slow'):0;m.p+=dt/tSide(run,m.f)/(ks?1+.25*ks:1)*(run.nov&&m.p>1?.3:1);if(b<.85&&m.p>=.85)fx(s,{k:'snd',n:'ready'});
  if(m.p>=MN(run,m.f).burn){m.s=5;s.combo=0;s.burnt++;fx(s,{k:'snd',n:'burn'});fx(s,{k:'pf',e:'💨',a:'m',i,n:3});if(QM)qHit(s,run,'burn')}}}
 if(remain<=0){s.ph='end';s.endT=2.2;fx(s,{k:'snd',n:'win'})}}
function dayResult(s,run){const net=Math.round(s.net);return{net,cut:s.cut,pass:net>=s.cut,full:s.full|0,served:s.served,lost:s.lost,perf:s.perf,good:s.good,burnt:s.burnt,bc:s.bc,made:s.made,idle:s.idleT/Math.max(1,s.idleT+s.busyT)}}
/* 하루가 끝났을 때 판 상태를 갱신하고 결과 종류를 돌려 준다: 'pass' | 'revive' | 'over' | 'clear' */
function endDay(run,res){
 if(run.lg)run.lg.push(['E']);
 if(res.pass){run.coins=Math.max(0,run.coins+res.net);run.tot+=res.net;run.stage=run.day;run.bestNet=Math.max(run.bestNet,res.net);
  if(run.day>=maxSt(run)){run.clear=true;run.over=true;return'clear'}run.day++;return'pass'}
 if(run.ticket){run.ticket=0;run.tused++;return'revive'}
 run.over=true;run.failed=1;return'over'}
/* 기록(lg)을 처음부터 다시 돌려 결과를 확인 (같은 시드·같은 입력이면 항상 같음) */
function replay(seed,lg,wid){const run=newRun(seed,'week');run.lg=null;run.wid=wid|0;let s=null;
 const fin=()=>{while(!s.done)step(s,run,DT);endDay(run,dayResult(s,run));s=null};
 for(const e of lg){if(e[0]==='V'){lateRevive(run);continue}if(e[0]==='G'){giftAuto(run);continue}if(run.over)break;
  if(e[0]==='C')pickCard(run,e[1]);else if(e[0]==='A')setAssist(run,e[1]);else if(e[0]==='P')setPity(run,e[1],e[2]);else if(e[0]==='B')buy(run,e[1]);else if(e[0]==='T')buyTicket(run);else if(e[0]==='D')s=newDay(run);else if(e[0]==='E'){if(s)fin()}
  else if(s){while(s.tk<e[0])step(s,run,DT);if(e[1]===0)moldTap(s,run,e[2]);else if(e[1]===1)serve(s,run,e[2]);else if(e[1]===2)selFl(s,run,e[2])}}
 return run}
/* 키우기 목록 글자: [그림, 이름, 설명, 'Lv a/b'] (가게·챌린지 공용) */
function upInfo(run,k){const lvT=(a,b)=>'Lv '+a+'/'+b;
 if(k==='fl'){const m=R.menu[run.nf];return m?['🆕','새 메뉴',m.e+' '+m.n+' · 판매가 '+fmt(m.p)+'원 (더 비싸고 더 어려워요)',lvT(run.nf-1,R.menu.length-1)]:['🆕','새 메뉴','모든 맛을 열었어요!',lvT(run.nf-1,R.menu.length-1)]}
 if(k[0]==='f'&&k[1]==='u'){const f=+k[2],m=R.menu[f],lv=fuLv(run,f),n=R.fuC.length,nx=priceL(run,f,Math.min(n,lv+1));
  return[m.e,m.n+' 강화',lv>=n?'최고 단계! 판매가 '+fmt(price(run,f))+'원':(R.fuN[lv+1]+' '+m.n+' · 판매가 '+fmt(price(run,f))+' → '+fmt(nx)+'원'),lvT(lv,n)]}
 const u=R.up[k],lv=run.up[k]|0,L=R.loc;
 const d={mold:nMold(run)>=8?'틀 8개 · 최대예요!':'틀 '+nMold(run)+'개 → '+(nMold(run)+1)+'개 (최대 8개)',speed:'굽는 시간 -6% (지금 -'+6*lv+'%)',auto:'빈 틀을 한 번 톡! 하면 반죽+속+덮기',pat:'손님 참을성 +8% (지금 +'+8*lv+'%)',
  deco:'손님이 +6% 더 와요 (지금 +'+6*lv+'%)',loc:L[lv+1]?L[lv+1].e+' '+L[lv+1].n+' · 가격 ×'+L[lv+1].pm+' · 손님 +'+Math.round((L[lv+1].sp-1)*100)+'%':'최고의 장사 터예요',
  rack:lv>=2?'맛마다 10개씩 쌓아 둬요':lv?'맛마다 10개씩 쌓아 둬요 (지금 전체 16개)':'접시에 16개까지 쌓아 둬요 (지금 10개)'}[k];
 return[u.e,u.n,d,lvT(lv,u.max)]}
/* 키우기 추천: keys=보여 줄 항목, r=지난 하루 결과(없어도 됨). {k,why} 또는 null */
function recUp(run,keys,r){const can=k=>keys.includes(k)&&upCost(run,k)!=null,pick=(k,why)=>can(k)?{k,why}:null;let x=null;
 if(r){x=(r.full>=2&&pick('rack','접시가 '+r.full+'번 꽉 찼어요'))||(r.lost>=3&&(pick('pat','손님을 '+r.lost+'명 놓쳤어요 → 더 기다려 줘요')||pick('mold','손님을 '+r.lost+'명 놓쳤어요 → 한 번에 더 많이 구워요')))||
  (r.cut&&r.net<r.cut*1.25&&pick('fl','컷트라인이 빠듯해요 → 비싼 메뉴로 더 벌어요'))||(r.idle>.3&&(pick('deco','손님이 없는 시간이 길어요 → 손님을 더 불러요')||pick('loc','손님이 없는 시간이 길어요 → 손님이 많은 곳으로')));if(x)return x}
 const fuR=[0,1,2,3,4,5].filter(f=>f<run.nf).sort((a,b)=>fuLv(run,a)-fuLv(run,b)||b-a).map(f=>['fu'+f,R.menu[f].e+' '+R.menu[f].n+' 값을 올려요 ('+fmt(price(run,f))+'원 → 더 비싸게)']);
 const ord=[['mold','틀이 많을수록 한 번에 많이 구워요'],['fl','비싼 메뉴가 돈을 많이 벌어요'],['auto','손이 바쁠 때 큰 도움이 돼요'],...fuR.slice(0,1),['rack','미리 많이 구워 둘 수 있어요'],['speed','빨리 구워서 손님을 덜 기다리게 해요'],['pat','손님이 더 오래 기다려 줘요'],['loc','값을 더 받고 손님도 많아요'],['deco','손님이 더 자주 와요']];
 for(const [k,why] of ord)if(can(k)&&upCost(run,k)<=run.coins)return{k,why};
 for(const [k,why] of ord)if(can(k))return{k,why:why+' (돈을 모아 봐요)'};return null}
const weekId=(ms)=>Math.floor((Math.floor((ms+9*3600e3)/864e5)+3)/7);
const weekSeed=(w)=>hs(20260601,w),SIMV=4; /* SIMV: 규칙 숫자를 바꾸면 올린다 (옛 기록 검증 구분용) */
return{NOV,QK,qAt,qLv,qInfo,qWhat,qPick,qP,QSL,MN,giftAuto,WKR,WKR_WK,wkRule,wkr,evRun,NEW_WK,V5,V6,V6_WK,V7,V7_WK,maxSt,rq,ASSIST,ASSIST_ALL,asList,AS_WK,WIDE,wideOn,canAssist,setAssist,setPity,nunF,wOf,CARD_WK,CARDS,CK,cn,canCard,cardStage,cardOffer,pickCard,cutRun,BURN_WK,canToss,tossable,SIMV,weekSeed,R,DT,MOLDS,canLateRevive,lateRevive,upInfo,fuLv,price,rackLv,rackCap,rackFull,recUp,mul,hs,evOf,cutline,cutOf,fmt,newRun,nMold,speedF,tSide,upCost,buy,ticketCost,buyTicket,newDay,replay,qOf,perfMark,moldTap,selFl,serve,canServe,pickR,step,dayResult,endDay,weekId,L}})();
if(typeof module!=='undefined')module.exports=BP2;
