/* 🧪 나만의 메뉴(레시피) — 12/3 사용자 결정. 가게 전용(챌린지에는 안 들어가요)
   재료 20가지 중 최대 4가지 × 1~60g (12/3 사용자: 꾹 눌러 붓기 + 두근두근 공개) → ⭐1~5 · 🌟 히든(정답 ±2g)
   맛 규칙 버전 V: 만든 레시피의 별은 저장된 값 그대로예요(규칙을 늘려도 다시 계산하지 않아요 → 별이 내려가지 않음)
   🎫 시식권: 처음 3장 + 도와주기 한 판마다 1장(최대 20장) · 첫 메뉴는 공짜
   👑 대표 메뉴 효과(붕어빵 값)는 biz.js rcpMul에서 계산해요 */
(function(){
const V=2,TK_MAX=20,MAXL=30; /* 12/15 VOC '시식권 20장까지 모아 놓게' → 10 → 20 (매일 3장 채우기는 그대로) */
/* [이름, 그림, [단맛,고소함,짠맛,촉촉함,향], 색] */
const I=[['팥앙금','🫘',[7,3,0,6,2],'#8a3b3b'],['슈크림','🍮',[7,1,0,9,3],'#ffd45a'],['고구마','🍠',[6,4,0,6,2],'#b05ac0'],['모짜렐라','🧀',[1,5,5,4,1],'#ffb830'],
 ['초코','🍫',[8,2,0,5,6],'#6a3a1f'],['녹차','🍵',[2,2,0,3,8],'#6aa84f'],['딸기잼','🍓',[8,0,0,7,6],'#e8455a'],['땅콩버터','🥜',[4,9,3,4,3],'#c98a3a'],
 ['꿀','🍯',[9,1,0,6,4],'#f0a020'],['옥수수','🌽',[4,3,2,5,2],'#f5c842'],['버터','🧈',[1,6,3,6,3],'#f3dc7a'],['크림치즈','🥛',[3,3,3,8,2],'#f4efe4'],
 ['소금','🧂',[0,0,10,0,0],'#cfd8dc'],['시나몬','🟤',[1,1,0,0,10],'#8b5a2b'],['흑임자','⚫',[2,9,1,2,4],'#333333'],['바나나','🍌',[6,2,0,8,4],'#f7d83c'],
 ['연유','🥫',[9,2,0,8,1],'#f6ead0'],['호두','🌰',[1,8,1,1,2],'#9a6a3a'],['마시멜로','☁️',[8,0,0,6,2],'#fbe7f0'],['카라멜','🍬',[9,3,1,5,4],'#c47a2c']];
/* 🎨 12/3 그림: 재료·반죽 그림은 icons.js의 '이모지+ZWJ' 열쇠 (화면 글은 저절로 그림으로 바뀌어요) */
const ZJ='\u200d';for(const x of I)x[1]+=ZJ;
const NE=e=>e&&window.ICON&&!/\u200d$/.test(e)&&ICON.has(e+ZJ)?e+ZJ:e;
const N=I.length,G=[5,10,15,20,25,30,35,40,45,50],GMAX=60;
const AX=['단맛','고소함','짠맛','촉촉함','향'],AXA=['달콤한','고소한','짭짤한','촉촉한','향긋한'];
const K=Object.fromEntries(I.map((x,i)=>[x[0],i]));
/* 🍞 12/3 사용자 '반죽·굽기 정도까지': 반죽 5종(시식 5번 뒤 열림) · 굽기 = 내가 꺼내는 타이밍
   반죽은 맛을 살짝 옮기고(재료 맛의 절반만큼) 재료와 궁합이 있어요 · 굽기는 이 맛에 어울리는 정도가 있어요 */
const DO=[['기본 반죽','🍞',[0,0,0,0,0],''],['찹쌀 반죽','🍡',[0,1,0,2,0],'쫀득한'],['쌀가루 반죽','🍙',[-1,1,0,-1,0],'바삭하고 담백한'],['초코 반죽','🟫',[1,0,0,0,2],'초코 향'],['녹차 반죽','🟩',[-1,0,0,0,2],'녹차 향']];
/* 굽기 5단계 (12/3 사용자: 설익음·탔어요는 빼고 전부 '레시피로 고르는' 굽기) */
for(const d of DO)d[1]+=ZJ;
const BK=['촉촉하게','연하게','알맞게','바삭하게','바짝'],BKE=['🤍','🌕','🟡','🟠','🟤'];
/* 재료마다 좋아하는 굽기(0 촉촉하게 ~ 4 바짝) → 넣은 그램만큼 섞고, 반죽이 살짝 끌어당겨요 (쌀가루는 바삭 쪽, 초코는 촉촉 쪽, 찹쌀은 알맞게 쪽) */
const BP=[2,0,2,4,1,2,1,3,2,3,3,0,3,3,3,1,1,4,0,4];
const idealB=(g,d)=>{let t=0,w=0;for(const k of Object.keys(g)){const v=g[k];if(!(v>0))continue;t+=BP[k]*v;w+=v}let x=w?t/w:2;d=d|0;if(d===1)x+=(2-x)*.35;else if(d===2)x+=.8;else if(d===3)x-=.6;return Math.max(0,Math.min(4,Math.round(x)))};
const DPAIR=[[1,'팥앙금',5],[1,'고구마',4],[2,'옥수수',4],[2,'모짜렐라',4],[3,'바나나',5],[3,'마시멜로',4],[4,'팥앙금',5],[4,'크림치즈',4]].map(([d,k,s])=>[d,K[k],s]);
const DBAD=[[4,'모짜렐라',-5],[3,'옥수수',-4]].map(([d,k,s])=>[d,K[k],s]);

const P2=(a,b,s)=>[K[a],K[b],s];
const PAIR=[P2('팥앙금','버터',8),P2('고구마','모짜렐라',8),P2('초코','바나나',8),P2('땅콩버터','꿀',8),P2('크림치즈','딸기잼',8),P2('녹차','팥앙금',7),
 P2('흑임자','꿀',7),P2('옥수수','모짜렐라',8),P2('카라멜','소금',7),P2('시나몬','고구마',6),P2('호두','꿀',6),P2('마시멜로','초코',6),P2('연유','딸기잼',5),P2('바나나','땅콩버터',6),P2('슈크림','딸기잼',5),P2('녹차','크림치즈',5)];
const BAD=[P2('녹차','모짜렐라',-8),P2('소금','딸기잼',-6),P2('시나몬','모짜렐라',-6),P2('녹차','초코',-3)];
const mk=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[K[k],v]));
/* ⭐5 명작: 재료가 같고 그램이 정답 ±2g 안 (12/3 사용자 '너무 쉬워요' → ±5g에서 줄이고 정답 양도 딱 떨어지지 않게) */
const MP=[['앙버터','🧈',{'팥앙금':38,'버터':12,'소금':3}],['고구마치즈','🍠',{'고구마':37,'모짜렐라':18}],['초코바나나','🍌',{'초코':22,'바나나':31}],
 ['허니땅콩','🥜',{'땅콩버터':27,'꿀':14}],['딸기크림치즈','🍓',{'크림치즈':33,'딸기잼':17}],['녹차팥','🍵',{'녹차':13,'팥앙금':36}],['흑임자꿀','⚫',{'흑임자':23,'꿀':13,'호두':9}],
 ['콘치즈','🌽',{'옥수수':32,'모짜렐라':24,'버터':6}],['솔티카라멜','🍬',{'카라멜':34,'소금':4,'버터':11}],['시나몬고구마','🟤',{'고구마':43,'시나몬':4,'꿀':11}]].map(([n,e,o])=>({n,e,g:mk(o)}));
/* 🍞 반죽·굽기가 맞아야 하는 명작 (먼저 확인) */
MP.unshift(...[['찹쌀 팥붕','🍡',{'팥앙금':41,'연유':7},1,2],['바짝 콘치즈','🍙',{'옥수수':29,'모짜렐라':26},2,3],['초코 바나나크림','🟫',{'바나나':28,'크림치즈':16},3,1],['녹차 팥크림','🟩',{'팥앙금':33,'크림치즈':14},4,2]].map(([n,e,o,d,b])=>({n,e,g:mk(o),d,b})));
/* 🌟 히든: 재료·그램이 정확히 (정답이 그대로 보이지 않게 살짝 감춰 둠) */
const HID=(()=>{try{return JSON.parse(decodeURIComponent(escape(atob('d1Xf2IjOigTMiwiM6IiMxICL2ojIwEjIsEjM6ICNisnOicmIsISpU+J8iojIlJCLiUburTrlsXptrDCtWyOqquOpKyuI6IibisHL91nNxojI3EjIsMjOiITMiwSMxojIwEjIsQzM6ICMisnOicmIsISmM+J8iojIlJCLiUburTrlsXptrDCpwuOuayOqyquI6Iibis3W'.split('').reverse().join('')))))}catch(e){return[]}})();
/* 📗 12/27 명작 노트 2권 — 매일 오는 네 분이 16개를 다 찾은 걸 서버 숫자로 확인하고 더함.
   1권 14개를 다 모은 사람에게만 열려요(새로 온 분에겐 14개 그대로). 특별 손님이 남긴 쪽지가 재료·반죽 힌트. 값 효과는 명작·히든과 같아서 수입은 안 바뀜 */
const MP2=[['흑임자 찰붕','⚫',{'흑임자':21,'연유':17},1,'turtle','느루 할아버지','천천히 씹으면 더 고소하지. 까만 깨에 하얗고 달콤한 걸 졸졸, 반죽은 쫀득하게.'],['폭신 유령붕','☁️',{'마시멜로':23,'크림치즈':32},3,'ghost','꼬마 유령 보보','깜깜한 반죽 속에 하얗고 폭신한 나! 하얀 치즈 친구도 같이 있어.'],
 ['꿀호두 향붕','🌰',{'꿀':19,'호두':22,'시나몬':6},2,'bee','꿀벌 붕붕이','내가 모은 달콤한 것에 딱딱한 열매를 콩콩. 향긋한 갈색 가루는 아주 조금, 반죽은 바삭하게!'],['불꽃 딸기초코','🍓',{'딸기잼':18,'초코':24,'버터':13},3,'dragon','아기 용 딸기','빨간 잼이랑 까만 초코, 노란 버터 한 조각! 반죽까지 까매야 해.'],
 ['포근 고구마라떼','🍠',{'고구마':34,'연유':12,'크림치즈':17},1,'alpaca','솜사탕 알파카 라라','포근한 보라색 뿌리에 우유 맛 두 가지. 솜사탕처럼 쫀득하게 부탁해.'],['바다 땅콩카라멜','🥜',{'땅콩버터':21,'카라멜':23,'소금':3},2,'octo','문어 요리사 뽀글','땅콩 바다에 갈색 사탕 퐁당, 바닷물은 딱 한 꼬집. 바삭한 배를 띄워 줘.'],
 ['공룡 콘버터','🌽',{'옥수수':37,'버터':14,'꿀':8},1,'dino','아기 공룡 콩콩','노랑, 노랑, 노랑! 알갱이랑 버터랑 꿀. 쫀득해야 이빨 자국이 남아.'],['말차 연유붕','🍵',{'녹차':12,'연유':23,'크림치즈':18},4,'sloth','나무늘보 바리스타 느릿','풀잎 향 반죽에… 풀잎 가루… 달콤하고 하얀 것 둘… 쿨쿨.']].map(([n,e,o,d,k,w,q])=>({n,e,g:mk(o),d,b:2,k,w,q}));
const HID2=[{n:'은하수 치즈붕',e:'🌟',g:mk({'모짜렐라':27,'꿀':16,'호두':12,'바나나':19}),k:'astro',w:'우주 생쥐 토토',q:'치즈별에 꿀 강이 흐르고, 고소한 운석이 콩. 노란 초승달도 하나 떠 있었지.'}];
const dexNow=()=>{try{return(S()&&S().rcp&&S().rcp.dex)||{}}catch(e){return{}}},on2=()=>{const d=dexNow();return MP.every(t=>d[t.n])};
const MPA=()=>on2()?MP.concat(MP2):MP,HDA=()=>on2()?HID.concat(HID2):HID,ALLM=MP.concat(MP2),ALLH=HID.concat(HID2);
/* 반죽 명작의 굽기 = 그 맛에 어울리는 굽기 (힌트 '이 맛엔 ○○가 어울려요'와 어긋나지 않게) */
setTimeout(()=>{for(const t of ALLM)if(t.d!=null)t.b=idealB(t.g,t.d)},0);
const RG=[[4.5,6.5],[3.5,6],[.8,1.8],[5.5,7.5],[2.5,4.5]],WT=[9,7,12,7,7];
/* 별 기준 (12/3 사용자: 처음엔 ⭐2~3이 기본 · ⭐4는 '오!' · ⭐5는 '와!') — 실제처럼 해 보면 ⭐1 약 12% · ⭐2 약 43% · ⭐3 약 37% · ⭐4 약 8% (⭐4는 잘 어울리는 재료 짝이 있어야) */
const stars=sc=>sc>=83?4:sc>=68?3:sc>=15?2:1;
const keys=g=>Object.keys(g).map(Number).filter(k=>g[k]>0);
function profile(g){const ks=keys(g);let T=0;const P=[0,0,0,0,0];for(const k of ks){T+=g[k];for(let a=0;a<5;a++)P[a]+=g[k]*I[k][2][a]}if(T)for(let a=0;a<5;a++)P[a]/=T;return{P,T,ks}}
const domAx=g=>{const {P}=profile(g);let b=0;for(let a=1;a<5;a++)if(P[a]-RG[a][0]>P[b]-RG[b][0])b=a;return b};
/* 맛 평가: {st(1~5, 6=🌟), sc, mp, hid, worst, hint} */
function rate(g,o){const {P,T,ks}=profile(g);if(!ks.length)return{st:0,sc:0};const dd=o&&o.d|0,bb=o&&o.b!=null?o.b:null;
 if(dd)for(let a=0;a<5;a++)P[a]+=DO[dd][2][a]*.5;
 let sc=100,worst=null,wd=0;for(let a=0;a<5;a++){const [lo,hi]=RG[a];const d=P[a]<lo?lo-P[a]:P[a]>hi?P[a]-hi:0;const pen=d*WT[a];sc-=pen;if(pen>wd){wd=pen;worst=[a,P[a]<lo?-1:1]}}
 if(T<25){sc-=(25-T)*1.2;if(!worst||wd<(25-T)*1.2)worst=['few']}if(T>120){sc-=(T-120)*.6;worst=['many']}
 let syn=0,np=0;const pr=(a,b)=>g[a]&&g[b]&&g[a]/g[b]<=4&&g[b]/g[a]<=4;for(const [a,b,s] of PAIR)if(pr(a,b)){syn+=s;np++}for(const [a,b,s] of BAD)if(g[a]&&g[b])syn+=s*2;
 for(const [d,k,s] of DPAIR)if(dd===d&&g[k])syn+=s;for(const [d,k,s] of DBAD)if(dd===d&&g[k])syn+=s*2;
 if(ks.length===4&&np<2)sc-=10;if(ks.length===1)sc-=8;sc=np?sc+Math.min(16,syn):Math.min(82,sc+Math.min(0,syn));
 const ib=idealB(g,dd);let bk=null;if(bb!=null){const df=Math.abs(bb-ib);sc+=df===0?4:df===1?0:df===2?-7:-14;bk={want:ib,ok:!df,df}}
 if(!np&&sc>82)sc=82;
 const ruin=false;
 const near=t=>{const tk=keys(t);if(tk.length!==ks.length||!tk.every(k=>g[k]))return 99;return Math.max(...tk.map(k=>Math.abs(g[k]-t[k])))};
 const dirH=t=>{const tk=keys(t).sort((a,b)=>Math.abs(g[b]-t[b])-Math.abs(g[a]-t[a]));const k=tk[0];return{k,dir:g[k]>t[k]?-1:1}};
 const subOf=t=>{const tk=keys(t);return ks.length<tk.length&&ks.length>=2&&ks.every(k=>t[k]&&Math.abs(g[k]-t[k])<=15)?tk.find(k=>!g[k]):-1};
 let hint=null;
 const dxH=(()=>{try{return(S()&&S().rcp&&S().rcp.dex)||{}}catch(e){return{}}})();
 for(const h of HDA()){if(ruin)break;const d=near(h.g);if(d<=2){if(bb==null||Math.abs(bb-ib)<=1)return{st:6,sc,hid:h.n,e:h.e,bk};if(dxH[h.n])continue;hint={h:'bake',want:ib};break}if(dxH[h.n])continue;if(d<=20){hint=Object.assign({h:'hnear',d},dirH(h.g));break}const m=subOf(h.g);if(m>=0&&ks.length>=3&&!hint){const v=I[m][2];hint={h:'hmiss',ax:v.indexOf(Math.max(...v))}}}
 for(const t of MPA()){const d=near(t.g);const dOK=t.d==null||t.d===dd,bOK=bb==null||(t.b==null?Math.abs(bb-ib)<=1:bb===t.b);
  if(d<=2&&!ruin){if(dOK&&bOK)return{st:5,sc,mp:t.n,e:t.e,bk};if(dxH[t.n])continue;hint=!dOK?{h:'dough',want:t.d}:{h:'bake',want:t.b==null?ib:t.b};break}
  if(dxH[t.n])continue;if(hint&&(hint.h==='dough'||hint.h==='bake'))continue;if(hint&&hint.h[0]==='h')continue;
  if(d<=20){hint=Object.assign({h:'near',d},dirH(t.g));continue}
  const m=subOf(t.g);if(m>=0&&!(hint&&hint.h==='near')){const v=I[m][2];hint={h:'miss',ax:v.indexOf(Math.max(...v))}}
  const tk=keys(t.g);if(!hint&&ks.length===tk.length+1&&tk.every(k=>g[k]&&Math.abs(g[k]-t.g[k])<=15))hint={h:'extra'}}
 let st=stars(sc);if(ruin)st=Math.min(st,2);return{st,sc,P,worst,hint,bk,d:dd}}
const jo=(w,a,b)=>{const c=w.charCodeAt(w.length-1)-44032;return w+(c>=0&&c<11172&&c%28?a:b)};
/* 12/3 사용자 '가장 촉촉하게 구워도 촉촉했으면이 떠요' → 촉촉함은 속 재료 맛이라 굽기와 상관없어요. 말을 '속 재료'로 바꾸고, 넣을 재료·줄일 재료를 콕 집어 알려 줘요 */
function tipOf(w,g,d){if(!w||!g||typeof w[0]!=='number')return'';const a=w[0],ks=keys(g),P0=profile(g).P[a],max=firstMode?3:4;
 /* 실제로 해 보고 고르기: 재료 하나 더 넣기(15g) · 넣은 재료 ±10g 중 점수는 안 떨어지면서 이 맛이 가장 많이 맞춰지는 것 */
 const base=rate(g,{d}).sc,dist=P=>P<RG[a][0]?RG[a][0]-P:P>RG[a][1]?P-RG[a][1]:0,D0=dist(P0);let best=null;
 const dx=(S()&&S().rcp&&S().rcp.dex)||{};
 const tryG=(g2,txt)=>{const D=dist(profile(g2).P[a]);if(D>D0-.15)return;const x2=rate(g2,{d});if(x2.st>=5&&dx[x2.mp||x2.hid])return; /* 12/10 맛 힌트도 이미 찾은 명작이 되는 걸음은 빼요 */const sc=x2.sc;if(sc<base)return;const v=(D0-D)*10+(sc-base)*.2;if(!best||v>best.v)best={v,txt,g2}};
 if(ks.length<max)for(const k of poolIdx())if(!g[k])tryG(Object.assign({},g,{[k]:15}),' → '+jo(I[k][0],'을','를')+' 조금 넣어 봐요');
 for(const k of ks){tryG(Object.assign({},g,{[k]:Math.min(GMAX,g[k]+10)}),' → '+jo(I[k][0],'을','를')+' 더 넣어 봐요');if(g[k]>10)tryG(Object.assign({},g,{[k]:g[k]-10}),' → '+jo(I[k][0],'을','를')+' 조금 줄여 봐요')}
 tipG=best?best.g2:null;return best?best.txt:''}
let tipG=null,tipD=null; /* 시험용: 마지막 힌트대로 바꾼 재료·반죽 */
/* 🔍 12/5 VOC '별 4개인데 아무 피드백이 없으면 어떻게 할지 모르겠어요' → 가장 가까운 명작(아직 못 찾은 것 먼저)을 찾아 한 걸음만 알려 줘요 · 정답 그램은 말하지 않아요 */
/* 12/10 VOC '명작 못 깬 거 나오는 줄 알고 신나게 했는데 결국 나한테 있는 게 또 나왔어요' → 이미 찾은 명작은 힌트·'명작까지 ●●●' 후보에서 아예 빼요(예전엔 조금 멀게만 셈) */
function mpNear(g,d,pref){const ks=keys(g).map(Number),dex=(S().rcp&&S().rcp.dex)||{};let best=null,pb=null;
 for(const t of MPA()){if(dex[t.n])continue;const tk=keys(t.g).map(Number),ex=ks.filter(k=>!t.g[k]),mi=tk.filter(k=>!g[k]);let D=ex.length*28+mi.length*28;for(const k of tk)if(g[k])D+=Math.min(30,Math.abs(g[k]-t.g[k]))*.9;if(t.d!=null&&t.d!==(d|0))D+=14;
  const x={t,D,Dr:D,ex,mi};if(!best||x.D<best.D)best=x;if(pref&&t.n===pref)pb=x}
 /* 12/5 한 번 가리킨 명작은 너무 멀어지지 않으면 계속 그쪽으로 — 힌트가 이리저리 바뀌며 맴돌지 않게 */
 if(pb&&!dex[pb.t.n]&&pb.Dr<100)best=pb;
 if(!best)return null;const D=best.Dr;best.lv=D<12?5:D<28?4:D<48?3:D<75?2:1;best.found=!!dex[best.t.n];return best}
const mpPref=()=>S().rcp&&S().rcp.mt;
function mpStep(g,d){return mpTip(g,d)}
function mpTip(g,d){const m=mpNear(g,d,mpPref());if(!m)return'';const t=m.t,nm=k=>I[k][0],dax=k=>{const v=I[k][2];return v.indexOf(Math.max(...v))};if(!m.found&&S().rcp)S().rcp.mt=t.n;
 /* 12/10 VOC '고친 뒤에도 깬 걸로 유도돼요' → 못 찾은 명작으로 가는 길 중간에 이미 찾은 명작이 끼어 있으면(재료가 비슷한 명작), 그 걸음을 따르는 순간 찾은 명작이 나왔어요.
    → 할 수 있는 걸음을 차례로 만들어 보고, 따라 했을 때 이미 찾은 명작·히든이 되는 걸음은 건너뛰어요(다 그렇다면 맨 앞 걸음) */
 const dex=(S().rcp&&S().rcp.dex)||{},C=[],add=(txt,g2,d2)=>C.push({txt,g2,d2:d2==null?d:d2}),wo=k=>{const o=Object.assign({},g);delete o[k];return o},w=(k,v)=>Object.assign({},g,{[k]:v});
 if(m.ex.length===1&&m.mi.length===1){const e=m.ex[0],a=dax(m.mi[0]);add(dax(e)===a?'🔍 아까워요! '+nm(e)+' 말고 다른 '+AXA[a]+' 재료를 넣어 봐요':'🔍 명작 냄새가 나요… '+jo(nm(e),'을','를')+' 빼고 '+AXA[a]+' 걸 넣어 봐요',Object.assign(wo(e),{[m.mi[0]]:t.g[m.mi[0]]}))}
 if(m.ex.length){const e=m.ex.slice().sort((a,b)=>(g[a]|0)-(g[b]|0));if(e.length>=2)add('🔍 명작 냄새가 나요… 재료가 조금 많아요. '+jo(nm(e[0]),'이나','나')+' '+nm(e[1])+' 중 하나를 빼 봐요',wo(e[0]));for(const k of e)add('🔍 명작 냄새가 나요… 재료가 조금 많아요. '+jo(nm(k),'을','를')+' 빼 봐요',wo(k))}
 if(m.mi.length)add('🔍 명작까지 한 가지가 모자라요… '+AXA[dax(m.mi[0])]+' 게 하나 더 있으면!',w(m.mi[0],t.g[m.mi[0]]));
 if(t.d!=null&&t.d!==(d|0))add('🔍 재료는 딱 좋아요! 반죽을 바꿔 보면… '+DO[t.d][3]+' 반죽?',g,t.d);
 const df=keys(t.g).map(Number).filter(k=>g[k]&&g[k]!==t.g[k]).sort((a,b)=>Math.abs(g[b]-t.g[b])-Math.abs(g[a]-t.g[a]));
 for(const k of df){const wd=g[k]-t.g[k];add('🔍 재료 짝은 맞았어요! '+jo(nm(k),'을','를')+' '+(Math.abs(wd)<=8?'아주 살짝 ':'조금 ')+(wd>0?'줄여 봐요':'늘려 봐요'),w(k,g[k]-Math.sign(wd)*Math.min(8,Math.abs(wd))))}
 if(!C.length){tipG=null;return''}
 const bad=c=>{try{const x=rate(c.g2,{d:c.d2});const n=x.st>=5&&(x.mp||x.hid);return!!(n&&dex[n])}catch(e){return false}};
 const pick=C.find(c=>!bad(c))||C[0];tipG=pick.g2;tipD=pick.d2;return pick.txt}
/* 12/5 '🌟 고소한 게 하나 더!'를 따라 넣었는데 다른 재료였을 때: 빼라고만 하면 맴돌아요 → 'X 말고 다른 ○○ 걸' */
function hidSwap(g,r){const ks=keys(g).map(Number);if(ks.length<2||ks.length>4)return'';for(const k of ks){const g2=Object.assign({},g);delete g2[k];const r2=rate(g2,{d:r.d});if(r2.hint&&r2.hint.h==='hmiss'){const v=I[k][2],same=v.indexOf(Math.max(...v))===r2.hint.ax;return'🌟 아까워요! '+(same?I[k][0]+' 말고 다른 '+AXA[r2.hint.ax]+' 걸 넣어 봐요':jo(I[k][0],'을','를')+' 빼고 '+AXA[r2.hint.ax]+' 걸 넣어 봐요')}}return''}
function say(r,g){ if(r.hint&&r.hint.h==='dough')return'거의 명작인데… 반죽이 아쉬워요. '+DO[r.hint.want][3]+' 반죽이면 딱일 텐데!';if(r.hint&&r.hint.h==='bake')return'거의 명작인데… 굽기가 아쉬워요. '+BKE[r.hint.want]+' '+BK[r.hint.want]+' 구워 보세요!';
 if(r.cap)return'오… 이거 뭔가 될 것 같아요! ✨ 연구소가 열리면 양을 더 맞춰 봐요';if(r.st===6)return'…!! 이건 전설의 맛이에요 🌟';if(r.st===5)return'이건 명작이에요!! 😍';const h=r.hint;
 if(h&&(h.h==='hnear'))return'🌟 전설의 냄새가… '+jo(I[h.k][0],'을','를')+' 아주 조금만 '+(h.dir<0?'줄여 봐요':'늘려 봐요');
 if(h&&h.h==='hmiss')return'🌟 뭔가 특별한 게 될 것 같아요… '+AXA[h.ax]+' 게 하나 더 있으면!';
 if(h&&h.h==='near'&&r.sc>=55)return(h.d<=5?'정말 거의 다 왔어요!! '+jo(I[h.k][0],'을','를')+' 아주 살짝만 ':'거의 다 왔어요! '+jo(I[h.k][0],'을','를')+' 조금만 ')+(h.dir<0?'줄여 봐요':'늘려 봐요');
 if(h&&h.h==='miss'&&r.sc>=55)return'맛있는데… 뭔가 '+AXA[h.ax]+' 게 하나 빠진 느낌이에요';
 if(r.sc>=55){const hs=hidSwap(g,r);if(hs)return hs}
 if(h&&h.h==='extra'&&r.sc>=55)return'좋은데 뭔가 하나가 방해해요 🤔 '+mpStep(g,r.d);
 const w=r.worst;if(w&&w[0]==='few')return'속이 너무 적어요 🥲';if(w&&w[0]==='many')return'속이 터졌어요! 💥 너무 많아요';
 /* 12/5 VOC '89점에서 힌트가 더 안 나와요' → 테스트해 보니 명작 힌트('버터를 빼 봐요')를 따르면 맛이 ★3으로 내려가고, 그때 맛 힌트가 '버터를 넣어 봐요'라고 해서 제자리를 맴돌았어요.
    명작이 꽤 가까우면(●●● 이상) 맛 힌트 대신 명작 쪽 한 걸음을 계속 알려 줘요 */
 {const pf=mpPref(),mp=mpNear(g,r.d,pf);if(mp&&!mp.found&&(r.st>=3&&mp.lv>=3||pf===mp.t.n&&mp.Dr<100)){const tp=mpTip(g,r.d);if(tp)return(r.st>=4?(PT(r)>=89?'보통 맛으로는 최고예요! 🎉 ':'맛은 다 잡혔어요! 👍 '):'맛이 잠깐 내려가도 괜찮아요! 명작 쪽으로 가고 있어요. ')+tp}}
 if(r.st>=4){if(w&&typeof w[0]==='number'){const tt=tipOf(w,g,r.d);return'오, 이거 괜찮은데요? 👍 '+['단맛','고소함','짠맛','속 촉촉함','향'][w[0]]+(w[1]<0?'만 조금 더 있으면…':'만 조금 덜하면…')+(tt||' '+mpStep(g,r.d))}return(PT(r)>=89?'보통 맛으로는 최고예요! 🎉 이제 숨은 명작을 찾아봐요. ':'맛은 다 잡혔어요! 👍 ')+mpStep(g,r.d)}
 if(w)return(w[1]<0?['조금 더 달면 좋겠어요','조금 더 고소하면 좋겠어요','살짝 짭짤하면 더 맛있겠어요','속 재료가 좀 퍽퍽해요','향이 심심해요'][w[0]]:['너무 달아요!','고소한 맛이 너무 세요','짜요! 🥵','속 재료가 너무 질척해요','향이 너무 세요'][w[0]])+tipOf(w,g,r.d);
 return r.st>=3?'맛있어요! 😋 '+mpTip(g,r.d):'음… 😐'}
const SL=['','⭐','⭐⭐','⭐⭐⭐','⭐⭐⭐⭐','⭐⭐⭐⭐⭐','🌟'];
/* 💯 맛 점수(0~100): 별 아래에 보여 주고 최고 기록을 남겨요 (명작·히든은 '명작'으로) */
/* 보통 맛은 89점까지 · ⭐4이면서 명작(히든)에 가까워질수록 90~99점 (정답과 그램 차이가 줄수록) · 명작·히든 = 100점 */
const PT=r=>{if(r.st>=5&&!r.cap)return 100;let p=Math.max(0,Math.min(89,Math.round((r.sc||0)*.89)));const h=r.hint;if(h&&(h.h==='near'||h.h==='hnear')&&h.d!=null&&r.st>=4)p=Math.max(p,Math.min(99,90+Math.round((20-h.d)/2)));if(r.cap)p=Math.max(p,97);if(r.hint&&(r.hint.h==='dough'||r.hint.h==='bake'))p=Math.max(p,97);return p};
const sTxt=st=>st===6?'🌟 히든':SL[st]||'';
const PM=[0,-.05,-.05,0,.07,.15,.25],SLM=[1,.7,.85,1,1.1,1.2,1.3];
const dayK=()=>Math.floor((Date.now()+9*3600e3)/864e5),trend=()=>Math.floor((dayK()+3)/7)%5;
const gTxt=g=>keys(g).map(k=>I[k][1]+I[k][0]+' '+g[k]+'g').join(' · ');
const mainK=g=>keys(g).sort((a,b)=>g[b]-g[a])[0];
const autoName=(g,r,d)=>r.mp||r.hid||((d?DO[d][0].replace(' 반죽','').replace('쌀가루','쌀')+' ':'')+keys(g).sort((a,b)=>g[b]-g[a]).slice(0,2).map(k=>I[k][0]).join('')+' 붕어빵').slice(0,12);
/* ---------- 저장 ---------- */
function ensure(save){if(!save||!save.name)return null;let r=save.rcp;
 if(!r||typeof r!=='object'){const old=(save.days|0)>0;r=save.rcp={v:V,tk:3,L:[],sig:null,sl:{},n:0,dex:{},fr:old?1:0,old:old?1:0};
  if(old){const h={id:++r.n,n:'우리 가게 붕어빵',g:{0:40},st:3,ax:-1,h:1,t:Date.now()};r.L.push(h);r.sig=h.id;r.sg={st:3,ax:-1}}}
 if(!Array.isArray(r.L))r.L=[];if(!r.sl||typeof r.sl!=='object')r.sl={};if(!r.dex||typeof r.dex!=='object')r.dex={};
 if(!Array.isArray(r.N)){r.N=[];for(const x of r.L)if(x.st<5&&!x.h&&x.g)r.N.push({k:rk(x.g,x.d,x.b),g:x.g,d:x.d|0,b:x.b,st:x.st,pt:x.pt|0,t:x.t||0,n:x.n})}r.tk=Math.max(0,Math.min(TK_MAX,r.tk|0));return r}
const byId=(r,id)=>r.L.find(x=>x.id===id);
/* 📖 12/7 사용자 '노트에 ⭐1·2·3·4·명작·히든 버튼, 그 안에 레시피 담기 · 내 메뉴는 레시피 기준이 아니라 칸 기준(1번 칸 옆에 내가 만든 것 중 고르기)':
   칸에 넣거나 '그냥 노트에 담기'를 누른 레시피가 노트(r.N)에 담겨요(⭐1~4, 별마다 좋은 점수 순 14개까지) · 명작·히든은 도감(r.dex)의 정답 레시피 · 칸에 넣을 때 r.L 메뉴로 만들어 r.sl[칸]=id */
function rk(g,d,b){return keys(g||{}).sort((a,b2)=>a-b2).map(k=>k+':'+g[k]).join(',')+'|'+(d|0)+'|'+(b==null?'':b)}
const NMAX=14;
function addNote(r,g,d,b,rr,pt){if(rr.st>=5)return;if(!Array.isArray(r.N))r.N=[];const k=rk(g,d,b),ex=r.N.find(x=>x.k===k);
 if(ex){ex.t=Date.now();ex.st=rr.st;ex.pt=pt;return}r.N.push({k,g,d:d|0,b,st:rr.st,pt,t:Date.now(),n:autoName(g,rr,d)});
 const L=r.N.filter(x=>x.st===rr.st).sort((a,c)=>(c.pt-a.pt)||(c.t-a.t));if(L.length>NMAX){const drop=new Set(L.slice(NMAX));r.N=r.N.filter(x=>!drop.has(x))}}
function cands(r,st){if(st===5||st===6){const T=st===6?ALLH:ALLM;return T.filter(t=>r.dex[t.n]).map(t=>{const g={};for(const q of Object.keys(t.g))if(t.g[q]>0)g[+q]=t.g[q];return{k:rk(g,t.d,t.b),g,d:t.d|0,b:t.b,st,pt:100,n:t.n,e:t.e,mp:t.n}})}
 const out=[],seen=new Set();for(const x of (r.N||[]).filter(x=>x.st===st).sort((a,c)=>(c.pt-a.pt)||(c.t-a.t))){const k=rk(x.g,x.d,x.b);x.k=k;if(seen.has(k))continue;seen.add(k);out.push(x)}
 for(const x of r.L)if(x.st===st&&x.g&&!x.h){const k=rk(x.g,x.d,x.b);if(seen.has(k))continue;seen.add(k);out.push({k,g:x.g,d:x.d|0,b:x.b,st:x.st,pt:x.pt|0,n:x.n,e:x.e})}return out}
const cnt=(r,st)=>cands(r,st).length;
function inSlot(r,c){const out=[];for(const f of Object.keys(r.sl)){const x=byId(r,r.sl[f]);if(x&&(c.mp&&x.mp===c.mp||rk(x.g,x.d,x.b)===c.k))out.push(+f)}return out}
function putSlot(s,c,f){const r=s.rcp;{const o=inSlot(r,c).filter(q=>q!==f&&q<nfOf(s));if(o.length){api.toast('이미 '+(o[0]+1)+'번 칸에 있어요 · 한 레시피는 한 칸에만 넣어요');api.snd('no');return false}}const x=ensureL(s,c);if(!x)return false;
 r.sl[f]=x.id;r.fr=1;const si=sigInfo(s);if(!si||x.st>si.x.st){setSig(s,x.id);api.toast('🙋 '+(f+1)+'번 칸에 넣었어요 · 👑 대표 메뉴도 '+x.n+'(으)로!')}else api.toast('🙋 '+(f+1)+'번 칸에 '+x.n+' 넣었어요');return true}
/* 노트 레시피 → 내 메뉴(r.L) 항목. 없으면 만들고, 꽉 차면 칸·대표에 안 쓰는 옛 것부터 정리 */
function ensureL(s,c){const r=s.rcp;let x=r.L.find(y=>c.mp&&y.mp===c.mp||rk(y.g,y.d,y.b)===c.k);
 if(!x){const used=new Set(Object.values(r.sl));if(r.L.length>=MAXL){const old=r.L.filter(y=>!used.has(y.id)&&y.id!==r.sig).sort((a,b)=>(a.t||0)-(b.t||0));while(r.L.length>=MAXL&&old.length){const o=old.shift();r.L=r.L.filter(y=>y!==o)}}
  if(r.L.length>=MAXL){api.toast('메뉴가 너무 많아요');return false}
  x={id:++r.n,n:(c.n||autoName(c.g,{},c.d)).slice(0,12),g:Object.assign({},c.g),st:c.st,pt:c.pt|0,ax:domAx(c.g),v:V,t:Date.now()};if(c.d)x.d=c.d;if(c.b!=null)x.b=c.b;if(c.e)x.e=c.e;if(c.mp)x.mp=c.mp;r.L.push(x)}return x}
const nfOf=s=>Math.max(1,Math.min(s.nfUse||1,s.nf||1));
const FL6=[[1,'⭐1'],[2,'⭐2'],[3,'⭐3'],[4,'⭐4'],[5,'명작'],[6,'히든']];
function fRow(r,cur,attr){return'<div class="nfr">'+FL6.map(([st,lb])=>'<button '+attr+'="'+st+'" class="'+(cur===st?'on':'')+'">'+lb+'<i>'+cnt(r,st)+'</i></button>').join('')+'</div>'}
function axOf(c){return c.ax!=null?c.ax:domAx(c.g)}
function cRow(c,extra){const ax=axOf(c),hot=c.st>=3&&AXA[ax]&&ax===trend();return NE(c.e||I[mainK(c.g)][1])+' <b>'+c.n+'</b> '+sTxt(c.st)+(c.st<5&&c.pt?' <small>'+c.pt+'점</small>':'')+'<br><small>'+gTxt(c.g)+(c.d?' · '+DO[c.d][1]+DO[c.d][0]:'')+(c.b!=null?' · '+BK[c.b]:'')+' · '+(hot?'<b class="hot">🔥 '+AXA[ax]+' 맛</b>':AXA[ax]?AXA[ax]+' 맛':'기본 맛')+'</small>'+(extra||'')}
function setSig(save,id){const r=save.rcp,x=byId(r,id);if(!x)return;r.sig=id;r.sg={st:x.st,ax:x.ax}}
/* 🎫 12/9 사용자 '레시피 하루에 무료로 3개' → 12/10 '추가 3개가 아니라 3개까지는 주고, 그 외는 게임해서': 매일 처음 들어오면 시식권을 3장까지 채워요(3장 이상이면 그대로). 더 모으려면 도와주기. 가게를 연 첫날은 처음 받은 3장이 있어서 다음 날부터.
   r.dd = 마지막으로 받은 날 */
function daily(save,dk,d0){const r=ensure(save);if(!r)return 0;if(r.dd===dk)return 0;const first=r.dd==null&&d0===dk;r.dd=dk;if(first)return 0;const g=Math.max(0,3-r.tk);r.tk+=g;return g||-1}
function tick(save){const r=ensure(save);if(!r)return null;if(r.tk>=TK_MAX)return{full:1,tk:r.tk};r.tk++;return{tk:r.tk}}
/* 도와주기 칸: 기본 맛 대신 내 레시피 (가게 도와주기 run에만 넣어요) */
/* 12/3 사용자 '모양이 같으면 주문을 알아볼 수 없잖아' → 내 메뉴 그림이 다른 칸(기본 맛·다른 내 메뉴)과 겹치지 않게:
   명작 그림 → 넣은 재료 그림(많이 넣은 순) → 남는 그림 순으로, 아직 안 쓴 것을 골라요 */
const SPARE=['🍡','🧁','🍩','🥐','🍪','🎂','🍰','🥮'];
function rx(save,nf){const r=save&&save.rcp;if(!r||!r.sl)return null;const R=BP2.R;let o=null;
 const used=new Set(),pic=e=>(window.ICON&&ICON.src(e))||String(e).replace(/\u200d$/,'');for(let i=0;i<nf;i++){const id=r.sl[i];if(!(id&&byId(r,id)))used.add(pic(R.menu[i].e))}
 const pick=x=>{const c=[NE(x.e),...keys(x.g).sort((a,b)=>x.g[b]-x.g[a]).map(k=>I[k][1]),...SPARE].filter(Boolean);const e=c.find(v=>!used.has(pic(v)))||c[0];used.add(pic(e));return e};
 for(const f of Object.keys(r.sl).sort((a,b)=>a-b)){const fi=+f;if(!(fi<nf))continue;const x=byId(r,r.sl[f]);if(!x)continue;const b=R.menu[fi],n=keys(x.g).length,p=Math.round(b.p*SLM[x.st]);
  (o=o||{})[fi]=Object.assign({},b,{n:x.n,e:pick(x),col:I[mainK(x.g)][3],p,c:Math.round(p*.3),t:b.t*(1+.04*(n-2)),w:Math.max(.025,b.w*(1-.08*(n-2))),rcp:x.id})}
 return o}
const sigInfo=save=>{const r=save&&save.rcp;if(!r||!r.sig)return null;const x=byId(r,r.sig);if(!x)return null;const tr=trend();let m=PM[x.st]||0;const hot=x.st>=3&&x.ax===tr;if(hot)m+=.05;return{x,m:Math.min(.3,m),hot,tr}};
/* ---------- 화면 ---------- */
/* 📜 12/15 주간 손님 의뢰 + 📖 명작 수집 보상 (사용자 승인 '같이 진행해')
   의뢰: 매주 월요일 0시 3장(모두 같은 의뢰 · 주 번호로 뽑음). 실제로 깰 수 있는 레시피를 먼저 찾고 거꾸로 조건을 만들어요(못 깨는 의뢰 없음).
   새로 구운 레시피만 인정 · 한 번 구운 게 여러 의뢰에 맞으면 한꺼번에. 보상: 쉬움 🏅5·🎫1 / 보통 🏅10·강화권1 / 어려움 🏅20·강화권2 / 3장 다 🏅10
   수집: 명작 3·6·10·14개(🏅10 / 🏅20·강화권2 / 🏅30·강화권3 / 🏅50·👨‍🍳 명작 장인), 히든 하나마다 🏅15 · 단계마다 한 번(r.cm·r.ch) */
const QWK=()=>Math.floor((Math.floor((Date.now()+9*3600e3)/864e5)+3)/7);
const QAN=[['🐰','rabbit','토끼'],['🐻','bear','곰'],['🦊','fox','여우'],['🐱','cat','고양이'],['🐶','dog','강아지'],['🐼','panda','판다'],['🐹','hamster','햄스터'],['🐧','penguin','펭귄'],['🦝','raccoon','너구리'],['🐨','koala','코알라'],['🦉','owl','부엉이'],['🐷','pig','돼지'],['🦦','otter','수달'],['🐑','sheep','양']];
const QRW=[{m:5,tk:1},{m:10,x:1},{m:20,x:2}],QALL=10,QLV=['쉬움','보통','어려움'];
const CMS2=[[2,{m:10}],[4,{m:15,x:1}],[6,{m:20,x:2}],[8,{m:30,f:'rc_book'}]];
const CMS=[[3,{m:10}],[6,{m:20,x:2}],[10,{m:30,x:3}],[14,{m:50}]],HIDM=15;
function qRng(w){let a=((w|0)*2654435761)>>>0||1;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function qGen(w){const R=qRng(w),L=[],axU=new Set(),anU=new Set(),need=[2,3,4];
 for(let lv=0;lv<3;lv++){let sol=null;for(let k=0;k<20000&&!sol;k++){const n=2+Math.floor(R()*2),g={};let tries=0;while(Object.keys(g).length<n&&tries++<20){g[Math.floor(R()*N)]=G[2+Math.floor(R()*(G.length-2))]}
   const b=idealB(g,0),rr=rate(g,{d:0,b}),ax=domAx(g);if(rr.st>=need[lv]&&rr.st<5&&(k>12000||!axU.has(ax)))sol={g,b,ax}}
  if(!sol)sol={g:{0:40},b:2,ax:0};axU.add(sol.ax);const ks=keys(sol.g).sort((a,b)=>sol.g[a]-sol.g[b]);let ai;do{ai=Math.floor(R()*QAN.length)}while(anU.has(ai));anU.add(ai);
  L.push({an:ai,ax:sol.ax,inc:lv>=1?ks[0]:null,b:lv>=2?sol.b:null,need:need[lv]})}
 return L}
function qGet(r){const w=QWK();if(!r.q||r.q.w!==w||!Array.isArray(r.q.L)){r.q={w,L:qGen(w),d:[0,0,0],all:0}}return r.q}
const qOk=(c,g,b,st)=>Math.min(5,st)>=c.need&&domAx(g)===c.ax&&(c.inc==null||g[c.inc]>0)&&(c.b==null||b===c.b);
const qLine=c=>c.inc==null?AXA[c.ax]+' 붕어빵이 먹고 싶어요!':c.b==null?AXA[c.ax]+' 맛에 '+I[c.inc][0]+' 꼭 넣어 주세요!':AXA[c.ax]+' 맛 · '+I[c.inc][0]+' 꼭 · '+BK[c.b]+' 구워 주세요!';
const qCond=c=>'<b>'+AXA[c.ax]+' 맛</b>'+(c.inc!=null?' · '+NE(I[c.inc][1])+' '+I[c.inc][0]+' 꼭':'')+(c.b!=null?' · '+BKE[c.b]+' '+BK[c.b]:'')+' · ⭐'+c.need+' 이상';
const rwT=o=>[o.m?'🏅 '+o.m:'',o.tk?'🎫 시식권 '+o.tk:'',o.x?'강화권 '+o.x:''].filter(Boolean).join(' · ');
function pay(o){const s=S(),r=s.rcp;if(o.m&&window.MEDAL&&window.MEDAL.add)window.MEDAL.add(o.m);if(o.tk)r.tk=Math.min(TK_MAX,(r.tk|0)+o.tk);if(o.x)s.tix=(s.tix|0)+o.x;if(o.f){if(!s.inv)s.inv={};s.inv[o.f]=(s.inv[o.f]|0)+1}}
/* 구운 직후: 맞는 의뢰를 끝내고 보상 → 결과 화면에 보여 줄 줄 */
function qCheck(g,b,st){const r=S().rcp,q=qGet(r),out=[];q.L.forEach((c,i)=>{if(q.d[i]||!qOk(c,g,b,st))return;q.d[i]=1;pay(QRW[i]);out.push(QAN[c.an][0]+' '+QAN[c.an][2]+' 손님 의뢰 완료! '+rwT(QRW[i]))});
 if(out.length&&!q.all&&q.d.every(Boolean)){q.all=1;pay({m:QALL});out.push('🎉 이번 주 의뢰 3장 다 완료! 🏅 '+QALL+' 더')}if(out.length)api.store();return out}
/* 명작·히든 모으기 보상 (구운 뒤 · 연구소 열 때 지난 것까지 한 번에) */
function cmCheck(){const r=S().rcp;if(!r)return[];const got=MP.filter(t=>r.dex[t.n]).length,out=[];r.cm=r.cm|0;if(!Array.isArray(r.ch))r.ch=[];
 while(r.cm<CMS.length&&got>=CMS[r.cm][0]){const [n,o]=CMS[r.cm];pay(o);out.push('📖 명작 '+n+'개 달성! '+rwT(o)+(n>=14?' · 👨‍🍳 명작 장인':''));if(n>=14)out.push('📗 명작 노트 2권이 열렸어요! 노트에 단골 손님 쪽지가 있어요');r.cm++}
 {const g2=MP2.filter(t=>r.dex[t.n]).length;r.cm2=r.cm2|0;while(r.cm2<CMS2.length&&g2>=CMS2[r.cm2][0]){const [n,o]=CMS2[r.cm2];pay(o);out.push('📗 2권 '+n+'개 달성! '+rwT(o)+(o.f?' · 🎁 황금 요리책':''));r.cm2++}}
 for(const h of ALLH)if(r.dex[h.n]&&!r.ch.includes(h.n)){r.ch.push(h.n);pay({m:HIDM});out.push('🌟 히든 '+h.n+' 발견 보상! 🏅 '+HIDM)}
 if(out.length)api.store();return out}
const isMaster=r=>(r.cm|0)>=CMS.length;
function reqH(){const s=S(),r=s.rcp,q=qGet(r),dn=q.d.filter(Boolean).length,got=MP.filter(t=>r.dex[t.n]).length,T6=HDA(),hg=T6.filter(t=>r.dex[t.n]).length,o2=on2(),g2=MP2.filter(t=>r.dex[t.n]).length;
 let h='<div class="sum" style="text-align:center">📜 이번 주 손님 의뢰 <b>'+dn+'/3</b><br><small>월요일 0시에 새 의뢰 · 조건에 맞게 <b>새로 구우면</b> 완료돼요</small></div>';
 q.L.forEach((c,i)=>{const A=QAN[c.an],ok=q.d[i];h+='<div class="ml rq'+(ok?' ok':'')+'"><img src="img/an_'+A[1]+'.webp?v=3" alt=""><div><span class="rql l'+i+'">'+QLV[i]+'</span> <b>'+A[2]+' 손님</b>'+(ok?' <b class="rqd">✅ 완료</b>':'')+'<br>“'+qLine(c)+'”<br><small>'+qCond(c)+'</small><br><small class="rqr">🎁 '+rwT(QRW[i])+'</small></div></div>'});
 h+='<div class="ht" style="text-align:center;font-size:14px;margin:2px 0 8px">3장 다 하면 <b>🏅 '+QALL+'</b> 더'+(q.all?' ✅':'')+'</div>';
 h+='<div class="sum" style="text-align:center">📖 명작 모으기 <b>'+got+'/'+MP.length+'</b>'+(isMaster(r)?' · <b>👨‍🍳 명작 장인</b>':'')+'<div class="cms">'+CMS.map(([n,o],i)=>'<span class="'+((r.cm|0)>i?'on':'')+'"><b>'+n+'개</b><small>'+rwT(o)+(n>=14?'<br>👨‍🍳 칭호':'')+'</small>'+((r.cm|0)>i?'✅':'')+'</span>').join('')+'</div>'+(o2?'📗 명작 노트 2권 <b>'+g2+'/'+MP2.length+'</b><div class="cms">'+CMS2.map(([n,o],i)=>'<span class="'+((r.cm2|0)>i?'on':'')+'"><b>'+n+'개</b><small>'+rwT(o)+(o.f?'<br>🎁 황금 요리책':'')+'</small>'+((r.cm2|0)>i?'✅':'')+'</span>').join('')+'</div>':got>=8?'<small>📗 다 모으면 <b>명작 노트 2권</b>이 열려요</small><br>':'')+'<small>🌟 히든 '+hg+'/'+T6.length+' · 하나 찾을 때마다 🏅 '+HIDM+'</small></div>';
 h+='<button class="big" id="rqgo">🍳 만들러 가기</button>';return h}
let api=null,el=null,tab='make',sel={},res=null,firstCb=null,firstMode=false,askDel=0,dsel=0,dPut=false,spo=[],noteF=null,pick=-1,pickF=null,sp=false,spF=null;
const dOpen=r=>(r.tries|0)>=5||r.du||r.tst;
const css=`#rcv{z-index:8}#rcv #rct button{font-size:16px;padding:0 2px}#rcv #rct button i{font-style:normal;font-size:12px;background:#e8455a;color:#fff;border-radius:9px;padding:0 5px;margin-left:2px}#rcv #rct button i.ok{background:#2a9a4a}#rcv .rq{display:flex;gap:10px;align-items:center;text-align:left;line-height:1.45}#rcv .rq img{width:58px;height:58px;object-fit:contain;flex:0 0 58px}#rcv .rq.ok{opacity:.72}#rcv .rql{display:inline-block;font-size:12px;padding:0 7px;border-radius:9px;color:#fff;background:#6ab04a}#rcv .rql.l1{background:#e8a020}#rcv .rql.l2{background:#e8455a}#rcv .rqd{color:#2a9a4a}#rcv .rqr{color:#a0522d}#rcv .cms{display:flex;gap:4px;margin:6px 0 4px}#rcv .cms span{flex:1;background:#fff6e4;border-radius:12px;padding:4px 2px;font-size:13px;line-height:1.3;color:#5a3a22}#rcv .cms span b{color:#5a3a22}#rcv .cms span.on{background:#d8f5d8;opacity:1}#rcv .cms small{display:block;font-size:11px}#rcv .rqbn{background:#fff1c8;border-radius:12px;padding:6px 10px;margin:0 0 6px;font-size:14px;line-height:1.35;text-align:left;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#5a3a22}#rcv .rqbn i{font-style:normal;float:right;font-weight:800}#rcv .rqtw{display:flex;gap:6px;margin:0 0 5px}#rcv .rqtw button{flex:1;height:32px;font-size:15px;padding:0;border-radius:12px;background:#fff1c8;box-shadow:0 2px 0 #e0c088;color:#5a3a22}#rcv .rqtw #n2b2{background:#dff2cd;box-shadow:0 2px 0 #a9cf8a}#rcv .rqbn.n2{display:flex;align-items:center;gap:8px;white-space:normal;background:#e6f6d8;padding:4px 10px;font-size:13.5px;line-height:1.28;min-height:44px}#rcv .rqbn.n2 img{height:38px;width:40px;object-fit:contain;flex:0 0 40px}#rcv .nt2h{text-align:center;font-size:16px;margin:9px 0 5px}#rcv .nt2{display:flex;align-items:center;gap:10px;text-align:left;background:#eef8e2;border-radius:14px;padding:7px 11px;margin:0 0 6px;font-size:14.5px;line-height:1.35;color:#5a3a22}#rcv .nt2.ok{background:#fff1c8}#rcv .nt2 img{height:58px;width:58px;object-fit:contain;flex:0 0 58px}#rcv .nt2 b{color:#a0421d}#rcv .rqok{background:#d8f5d8;border:2px solid #6ab04a;border-radius:14px;padding:6px 10px;margin:4px 0;font-size:15px;line-height:1.45;color:#1f5a2a;font-weight:700;text-align:center}#rcv .mbd{position:relative;width:100%;max-width:334px;margin:2px auto 0;aspect-ratio:900/480}#rcv .mbd img,#rcv .mbd canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}#rcv .sum2 .x{height:18px;padding:0 6px;margin-left:5px;border-radius:9px;font-size:11px;line-height:18px;box-shadow:none;background:rgba(255,255,255,.2);color:#ffe9c2}#rcv .rg2 button.hold{transform:translateY(3px) scale(.96);background:#ffc94a}#rcv .mbd .bt.pour{animation:rcpour .55s ease-out}#rcv .mbd .mh{position:absolute;left:0;right:0;top:44%;text-align:center;color:#ffe9c2;font-size:15px;opacity:.85}
#rcv .mbd .pc{position:absolute;width:14.5%;aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:30px;cursor:pointer;filter:drop-shadow(0 3px 2px rgba(60,30,10,.45))}#rcv .mbd .pc .ei{width:100%!important;height:100%!important}#rcv .mbd .pc.drop{animation:rcdrop .35s ease-out}
@keyframes rcpour{0%{clip-path:circle(0% at 40% 45%);opacity:.6}100%{clip-path:circle(80% at 40% 45%);opacity:1}}@keyframes rcdrop{0%{margin-top:-40px;opacity:0}70%{margin-top:4px;opacity:1}100%{margin-top:0}}
#rcv .mbd.sm{max-width:300px;margin:0 auto}#rcv .rv .pan.bdp{display:block;font-size:inherit;position:relative}#rcv .rv .lid{position:absolute;left:50%;top:0;width:300px;max-width:100%;transform:translateX(-50%);aspect-ratio:900/480;background:radial-gradient(ellipse at 38% 30%,rgba(255,255,255,.28) 0,rgba(255,255,255,0) 45%),linear-gradient(rgba(70,70,80,.5),rgba(35,35,42,.55)),url(img/rc/mold.webp?v=1) center/100% 100% no-repeat;-webkit-mask:url(img/rc/mold.webp?v=1) center/100% 100% no-repeat;mask:url(img/rc/mold.webp?v=1) center/100% 100% no-repeat;transform-origin:50% 0;animation:rclid .6s ease-in forwards;filter:drop-shadow(0 4px 6px rgba(0,0,0,.5))}@keyframes rclid{0%{transform:translateX(-50%) scaleY(-1) translateY(100%);opacity:0}100%{transform:translateX(-50%) scaleY(1);opacity:1}}
#rcv .dr2{display:flex;gap:5px;margin:2px 0}#rcv .dr2 button{flex:1;height:46px;padding:0;font-size:12px;line-height:1.1;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:12px}#rcv .dr2 button b{font-size:19px;font-weight:400}#rcv .dr2 button.on{background:#ffd76a;box-shadow:0 3px 0 #d9a020}#rcv .dr2 button.lk{opacity:.45}
#rcv .sum2{display:flex;flex-wrap:wrap;gap:4px 6px;justify-content:center;align-items:center;font-size:14px;line-height:1.25;min-height:26px;margin:0 0 4px;color:#ffe9c2}#rcv .rtt{margin-right:8px}#rcv .rtt b{color:#ffd98a}#rcv #rclr{height:26px;padding:0 10px;font-size:13px;border-radius:12px;box-shadow:none;vertical-align:1px}#rcv .sum2 .cs{display:inline-block;width:12px;height:12px;border-radius:50%;border:2px solid;margin-right:4px;vertical-align:-1px}#rcv .sum2 span b{color:#ffd98a}#rcv .sum2 span.go{background:rgba(255,217,138,.32);box-shadow:0 0 0 2px #ffd98a}#rcv .sum2 span{background:rgba(255,246,228,.14);border-radius:12px;padding:2px 7px}#rcv .sum2 .tt{opacity:.75}#rcv .sum2 button{height:24px;padding:0 9px;font-size:12px;border-radius:10px;box-shadow:none}
#rcv .rg2{gap:4px!important;margin:2px 0 6px!important}#rcv .rg2 button{position:relative;height:46px!important}#rcv .rg2 button.off{opacity:.74}#rcv .rg2 button i{position:absolute;top:-4px;right:-3px;min-width:18px;height:18px;border-radius:9px;background:#e2543a;color:#fff;font-style:normal;font-size:11px;line-height:18px}
#rcv .mpm{font-size:14px;margin:4px 0 2px;color:#7a4a1a}#rcv .mpm b{color:#e8642a;letter-spacing:2px;font-size:16px}#rcv .mpm i{font-style:normal;color:#d8c0a0}#rcv .mpm span{color:#e8455a;font-weight:700}
#rcv .rg{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin:4px 0 6px}#rcv .rg button{height:52px;padding:0;font-size:12px;line-height:1.1;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 3px 0 #e0c4a0;border-radius:12px}#rcv .rg button b{font-size:21px;font-weight:400}#rcv .rg button.on{background:#ffd76a;box-shadow:0 3px 0 #d9a020}#rcv .rg button:disabled{opacity:.35}
#rcv .sr{display:flex;align-items:center;gap:8px;background:#fff6e6;border-radius:14px;padding:6px 8px;margin:5px 0;font-size:16px}#rcv .sr .nm{width:74px;text-align:left;line-height:1.1}#rcv .sr .nm b{font-size:22px;font-weight:400;display:block}#rcv .bar{flex:1;height:26px;background:#fff;border-radius:13px;position:relative;overflow:hidden;box-shadow:inset 0 0 0 2px #ecd6b4}#rcv .bar u{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#ffd76a,#ffb347);border-radius:13px}#rcv .bar s{position:absolute;top:0;bottom:0;width:1px;background:rgba(120,80,40,.18)}#rcv .bar em{position:absolute;right:8px;top:2px;font-style:normal;font-weight:800;font-size:16px;color:#5a3a22}#rcv .sr .pour{width:64px;height:48px;padding:0;font-size:15px;line-height:1.05;border-radius:14px;background:#7ec8ff;color:#fff;box-shadow:0 4px 0 #3f8fd0;touch-action:none;user-select:none;-webkit-user-select:none}#rcv .sr .pour.on{transform:translateY(3px);box-shadow:0 1px 0 #3f8fd0;background:#4fb0ff}#rcv .sr .rs{width:34px;height:34px;padding:0;font-size:15px;box-shadow:0 2px 0 #e0c4a0}
#rcv .lb{font-size:13px;font-weight:700;text-align:left;margin:4px 2px 2px;opacity:.75}#rcv .dr{display:flex;gap:4px;margin:0 0 4px}#rcv .dr button{flex:1;height:44px;padding:0;font-size:12px;line-height:1.1;border-radius:12px;background:#eaf4ff;box-shadow:0 3px 0 #a9cbe8}#rcv .dr button b{display:block;font-size:17px;font-weight:400}#rcv .dr button.on{background:#7ec8ff;color:#fff;box-shadow:0 3px 0 #3f8fd0}
#rcv .gz{position:relative;height:30px;border-radius:15px;overflow:hidden;display:flex;margin:12px 6px 4px;box-shadow:inset 0 0 0 2px rgba(0,0,0,.08)}#rcv .gz span{height:100%;font-size:11px;line-height:30px;color:#5a3a22;text-align:center;white-space:nowrap;overflow:hidden}#rcv .gz i{position:absolute;top:-4px;bottom:-4px;width:5px;margin-left:-2px;background:#e8455a;border-radius:3px;box-shadow:0 0 0 2px #fff}#rcv .gzb{height:64px;font-size:22px;margin-top:10px}
#rcv .rv{text-align:center;padding:10px 0;cursor:pointer}#rcv .rv .pan{font-size:64px;display:inline-block;animation:rcvsh .35s infinite alternate}#rcv .rv .stm{font-size:26px;opacity:.7;animation:rcvst 1s infinite}#rcv .rv .cu{font-size:70px;margin:6px 0;transition:transform .2s}#rcv .rv .bub{display:inline-block;background:#fff;border-radius:16px;padding:6px 14px;font-size:18px;min-height:28px}#rcv .rv .sts{font-size:40px;letter-spacing:4px;margin:10px 0;min-height:52px}#rcv .rv .sts i{font-style:normal;display:inline-block;filter:grayscale(1);opacity:.25;transition:all .25s}#rcv .rv .sts i.on{filter:none;opacity:1;transform:scale(1.25)}#rcv .rv small{opacity:.5}
@keyframes rcvsh{from{transform:rotate(-6deg)}to{transform:rotate(6deg) translateY(-3px)}}@keyframes rcvst{0%{transform:translateY(6px);opacity:0}50%{opacity:.8}100%{transform:translateY(-14px);opacity:0}}
#rcv .rres{background:#fff3d6;border-radius:16px;padding:10px;margin:6px 0;font-size:16px;line-height:1.5}#rcv .rres .st{font-size:30px;letter-spacing:1px}#rcv .pt{font-size:17px;margin:2px 0 4px}#rcv .pt b{font-size:24px;color:#e07a1f}#rcv .rv .pt{min-height:30px;font-size:20px}
#rcv .rres.s4{background:linear-gradient(135deg,#fff6d0,#ffd76a);box-shadow:inset 0 0 0 3px #f0b030}
#rcv .rres.s5{background:linear-gradient(135deg,#ffd1dc,#fff3b0,#c9f7d4,#cfe8ff,#e6d1ff);background-size:300% 300%;animation:rcvrb 3s ease infinite;box-shadow:inset 0 0 0 3px #ff8fb1,0 0 20px rgba(255,170,0,.55)}
#rcv .rres.s6{background:linear-gradient(135deg,#3b1f6e,#7b3fe4,#f5c542);background-size:300% 300%;animation:rcvrb 2.5s ease infinite;color:#fff;box-shadow:inset 0 0 0 3px #f5c542,0 0 24px rgba(123,63,228,.6)}#rcv .rres.s6 .pt b{color:#ffe27a}#rcv .rres.s6 .say{color:#3b2a20!important;text-shadow:none}/* 12/7 VOC '글씨가 안 보여요': 히든 결과는 글씨가 흰색인데 말풍선 바탕도 흰색이었음 */
#rcv .wow{font-size:25px;font-weight:800;animation:rcvpop .5s ease-out;margin-bottom:2px}#rcv .rres.s4 .wow{color:#c86a00}#rcv .rres.s5 .wow{color:#e8455a}#rcv .rres.s6 .wow{color:#ffe27a}
#rcv .rv.f4{background:radial-gradient(circle at 50% 60%,#fff1a8 0,rgba(255,241,168,0) 70%)}#rcv .rv.f5{background:radial-gradient(circle at 50% 60%,#ffd1dc 0,#fff3b0 35%,rgba(207,232,255,0) 75%);animation:rcvglow 1s ease-in-out infinite alternate}#rcv .rv.f6{background:radial-gradient(circle at 50% 60%,#e6d1ff 0,#f5c542 40%,rgba(123,63,228,0) 78%);animation:rcvglow .8s ease-in-out infinite alternate}
#rcv .ml.g4{box-shadow:inset 0 0 0 2px #f0b030;background:#fff3c4}#rcv .ml.g5{background:linear-gradient(135deg,#ffe0ea,#fff6c8,#dff7e6,#e3efff);box-shadow:inset 0 0 0 2px #ff8fb1}
@keyframes rcvrb{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}@keyframes rcvpop{0%{transform:scale(.5);opacity:0}70%{transform:scale(1.15);opacity:1}100%{transform:scale(1)}}@keyframes rcvglow{from{filter:brightness(1)}to{filter:brightness(1.08) saturate(1.2)}}
#rcv .rres .say{background:#fff;border-radius:14px;padding:8px 10px;margin-top:6px;text-align:left}
#rcv .nfr{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin:4px 0 6px}#rcv .nfr button{height:44px;padding:0 2px;font-size:14px;line-height:1.1;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 3px 0 #e0c4a0;background:#fff6e6;color:#5a3a22;white-space:nowrap}#rcv .nfr button.on{background:#ffcf5a;color:#5a2a00;box-shadow:0 3px 0 #c88a20}#rcv .nfr button i{font-style:normal;font-size:11px;opacity:.7}#rcv .dx .bt{flex-direction:column;gap:4px}#rcv .dx .bt button{height:30px;font-size:13px;padding:0 6px}#rcv .slh{font-size:16px;margin-bottom:3px}#rcv .slh small{opacity:.65;font-size:12px}#rcv .crown{font-size:13px;color:#c86a00}#rcv .pkb{margin-top:6px;border-top:2px dashed #e0c49a;padding-top:6px}#rcv .hot{color:#d2462a}#rcv .pki{background:#fffdf6;border-radius:12px;padding:7px 9px;margin:5px 0;display:flex;flex-direction:column;gap:5px}#rcv .pki.on{background:#eaf7dd}#rcv .pki button{height:34px;font-size:14px;align-self:flex-end;padding:0 12px;background:#d8602a;color:#fff;box-shadow:0 2px 0 #9a3e14}#rcv .pki button[disabled]{background:#9ac37a;box-shadow:none}#rcv .ml .bt button.on{background:#ffcf5a}#rcv .rsl{display:flex;flex-direction:column;gap:6px;margin:6px 0}#rcv .slt{display:inline-block;font-size:12px;font-weight:700;padding:1px 7px;border-radius:9px;background:#ffcf5a;color:#5a3a22;vertical-align:1px;white-space:nowrap}#rcv .rsl small{font-size:12px;opacity:.85}#rcv .ml{background:#fff6e6;border-radius:14px;padding:8px 10px;margin:6px 0;text-align:left;font-size:15px;line-height:1.45}#rcv .ml.sig{background:#ffe9a8;border:2px solid #f0b030}#rcv .ml .bt{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}#rcv .ml .bt button{height:36px;padding:0 10px;font-size:14px;box-shadow:0 3px 0 #e0c4a0}
#rcv .dx{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}#rcv .dx div{background:#fff6e6;border-radius:12px;padding:8px;font-size:15px}#rcv .dx div.got{background:#ffe9a8}#rcv .dx .dmb{margin-top:5px;height:auto;padding:5px 8px;font-size:14px;width:100%;border-radius:10px;background:#d8602a;color:#fff;border:0;box-shadow:0 2px 0 #9a3e14;font-weight:700}#rcv .dx div.got b{font-size:17px}#rcv .dx div.got small{font-size:12px}#rcv .dx .dmk{display:inline-block;margin-top:5px;color:#5a8a3a;font-weight:700}
#rcv input{height:46px;font-size:20px;margin:6px 0}#rcv .tk{display:inline-block;background:#fff0c0;border-radius:14px;padding:3px 10px;font-size:15px}
/* 🏮 12/3 사용자 '시안 D(겨울밤 포장마차)로' — 밤하늘 남색 바탕 · 크림색 판 · 등불처럼 빛나는 선택 */
#rcv{background:rgba(10,12,28,.55)}
#rcv .card{background:radial-gradient(ellipse at 50% 0%,#3b4a7a 0%,#222b4d 45%,#171d35 100%);color:#ffe9c2;box-shadow:0 0 0 3px #2c3560,0 10px 30px rgba(0,0,0,.45);overflow:hidden}
#rcv .lamp{display:flex;justify-content:space-around;height:14px;margin:-4px 6px 2px;background:radial-gradient(ellipse 60% 120% at 50% -40%,transparent 58%,#6b5a4a 60%,transparent 63%)}
#rcv .lamp i{width:9px;height:9px;border-radius:50%;margin-top:3px;background:#ffcf6b;box-shadow:0 0 8px #ffcf6b,0 0 16px rgba(255,190,90,.55);animation:rcvlp 2.4s ease-in-out infinite}#rcv .lamp i:nth-child(2n){background:#ff9f6b;box-shadow:0 0 8px #ff9f6b,0 0 16px rgba(255,140,90,.5);animation-delay:1.2s}
@keyframes rcvlp{50%{opacity:.6}}
#rcv h2{color:#fff6e4;display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap}
#rcv .sign{display:inline-block;background:#c2452f;color:#fff6e4;border-radius:12px 12px 5px 5px;padding:3px 16px;letter-spacing:1px;box-shadow:0 4px 0 #8a2a1c,0 0 22px rgba(255,140,90,.35)}
#rcv .tk{background:rgba(255,246,228,.1);border:1px solid rgba(255,217,138,.55);color:#ffe3a8;font-size:14px}
#rcv .rtabs button{background:transparent;color:#ffe3a8;box-shadow:inset 0 0 0 1.5px rgba(255,217,138,.45);height:40px;font-size:17px}#rcv .rtabs button.on{background:#ffd98a;color:#3b2a20;box-shadow:0 3px 0 #b77a1f}
#rcv .ht{color:#d9dcf0}#rcv .ht b{color:#ffd98a}
#rcv .pnl{background:#fbecd0;border-radius:20px;padding:8px 10px 6px;margin:4px 0 8px;color:#3b2a20;box-shadow:0 5px 0 #a8773a,0 0 34px rgba(255,190,90,.16)}
#rcv .pnl .lb{opacity:1;color:#6b4a30;margin-top:2px}#rcv .pnl .ht{color:#6b4a30}#rcv .pnl .ht b{color:#a8341f}
#rcv .rg button{background:#fff6e4;color:#3b2a20;box-shadow:0 3px 0 #c99a52}#rcv .rg button.on{background:#ffd98a;box-shadow:0 3px 0 #b77a1f,0 0 14px rgba(255,190,90,.75)}
#rcv .dr button{background:#fff6e4;color:#3b2a20;box-shadow:0 3px 0 #c99a52}#rcv .dr button.on{background:#3b2a20;color:#ffd98a;box-shadow:0 3px 0 #1e140e}
#rcv .sr{background:rgba(255,246,228,.08);border:1px solid rgba(255,217,138,.35);color:#ffe9c2}
#rcv .bar{background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1.5px rgba(255,217,138,.3)}#rcv .bar u{background:linear-gradient(90deg,#ffd98a,#ff9f6b);box-shadow:0 0 10px rgba(255,190,90,.7)}#rcv .bar s{background:rgba(255,255,255,.14)}#rcv .bar em{color:#fff6e4;text-shadow:0 1px 2px rgba(0,0,0,.6)}
#rcv .sr .pour{background:#ffd98a;color:#3b2a20;box-shadow:0 4px 0 #b77a1f}#rcv .sr .pour.on{background:#ffbf5a;box-shadow:0 1px 0 #b77a1f,0 0 16px rgba(255,190,90,.8)}
#rcv .sr .rs{background:rgba(255,246,228,.14);color:#ffe3a8;box-shadow:none}
#rcv #rtot{color:#c9cbe0}
#rcv #rgo,#rcv .gzb,#rcv #rsv,#rcv #rag{background:linear-gradient(180deg,#ff8a5c,#e2543a);color:#fff6e4;box-shadow:0 5px 0 #a8341f,0 0 26px rgba(255,120,80,.4)}#rcv #rgo:disabled{background:#4a4f6e;color:#9aa0c0;box-shadow:0 4px 0 #2c3050}
#rcv #rcx,#rcv #ragn,#rcv #rli{background:transparent;color:#ffe3a8;box-shadow:inset 0 0 0 1.5px rgba(255,217,138,.45)}
#rcv .sum{background:rgba(255,246,228,.1);color:#ffe9c2;border:1px solid rgba(255,217,138,.3)}#rcv .sum b{color:#ffd98a}
#rcv .rv .bub{background:#fbecd0;color:#3b2a20}#rcv .rv small{color:#c9cbe0}#rcv .rv .pt{color:#ffe9c2}#rcv .rv .pt b{color:#ffd98a}
#rcv .rres{background:#fbecd0;color:#3b2a20;box-shadow:0 5px 0 #a8773a}#rcv .rres .say{background:#fff8ea}
#rcv .rv.f4{background:radial-gradient(circle at 50% 60%,rgba(255,217,138,.55) 0,rgba(255,217,138,0) 70%)}
#rcv .ml{background:#fbecd0;color:#3b2a20}#rcv .pki{background:#fff8ea;color:#3b2a20}#rcv .pki.on{background:#e4f3d2}#rcv .nfr button{background:#fbecd0;box-shadow:0 3px 0 #a8773a}#rcv .nfr button.on{background:#ffcf5a}#rcv .ml.sig{background:#ffe3a0;border-color:#ffbf5a;box-shadow:0 0 16px rgba(255,190,90,.5)}#rcv .ml .bt button{background:#fff6e4;box-shadow:0 3px 0 #c99a52}
#rcv .dx div{background:rgba(255,246,228,.1);color:#d9dcf0;border:1px dashed rgba(255,217,138,.35)}#rcv .dx div.got{background:#fbecd0;color:#3b2a20;border:0;box-shadow:0 0 14px rgba(255,190,90,.45)}
#rcv input{background:#fff6e4;color:#3b2a20;border:0;border-radius:14px}
#rcv #rcb::-webkit-scrollbar{width:0}
#rcv .rg button b img.ei{height:30px!important}#rcv .sr .nm b img.ei{height:28px!important}#rcv .dr button b img.ei{height:24px!important}#rcv .rv .pan img.ei{height:80px!important}`;
function mount(){if(el)return el;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 el=document.createElement('div');el.id='rcv';el.className='ov sh';el.innerHTML='<div class="card" style="top:14px;height:772px;padding:12px;display:flex;flex-direction:column"><div class="lamp"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><h2 id="rch" style="margin:0 0 4px;font-size:25px"></h2><div id="rct" class="rtabs" style="margin-bottom:6px"><button data-t="make">🍳 만들기</button><button data-t="list">📋 내 메뉴</button><button data-t="dex">📖 노트</button><button data-t="req">📜 의뢰</button></div><div id="rcb" style="flex:1;overflow:auto;-webkit-overflow-scrolling:touch"></div><div id="rcf" style="display:flex;gap:8px;margin-top:6px"><button id="rcx" class="big sm" style="height:52px;margin:0;flex:1">닫기</button></div></div>';
 (document.getElementById('box')||document.body).appendChild(el);
 el.querySelectorAll('#rct button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;res=null;askDel=0;draw();api.snd('tap')});
 el.querySelector('#rcx').onclick=()=>close();return el}
const $$=id=>el.querySelector('#'+id);
const S=()=>api.save();
/* 12/3 사용자: 처음 온 사람도 다양하게 → 연구소 잠금(도와주기 3번) 없앰. 속도는 시식권(처음 3장 + 도와주기 1판에 1장)이 조절해요 */
const locked=()=>false;
function open(t){const s=S();if(!ensure(s))return;mount();firstMode=false;tab=t||'make';res=null;sp=false;pick=-1;sel={};dPut=false;spo=[];askDel=0;api.hide();el.style.display='block';draw();
 {const c=cmCheck();if(c.length){api.confetti(120);api.snd('fanfare');api.toast(c.join(' · '))}}}
function first(cb){const s=S();if(!ensure(s)){cb&&cb();return}mount();firstMode=true;firstCb=cb;res=null;sel={};dPut=false;spo=[];el.style.display='block';draw()}
function close(){el.style.display='none';if(firstMode){firstMode=false;const c=firstCb;firstCb=null;c&&c();return}api.home()}
function draw(){const s=S(),r=s.rcp;$$('rct').style.display=firstMode?'none':'flex';el.querySelectorAll('#rct button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
 rmGo();$$('rcx').style.display=firstMode&&!res?'none':'block';$$('rcx').textContent=firstMode?'나중에 할게요':'닫기';
 $$('rch').innerHTML=firstMode?'<span class="sign">우리 가게 첫 메뉴!</span>':'<span class="sign">레시피 연구소</span> <span class="tk">🎫 '+r.tk+'/'+TK_MAX+'</span>'+(isMaster(r)?' <span class="tk">👨‍🍳 명작 장인</span>':'')+(window.BPTEST?' <button id="rtk" style="height:28px;padding:0 8px;font-size:12px;background:#7b3fe4;color:#fff;box-shadow:none">🧪 🎫·반죽</button>':'');{const b=$$('rtk');if(b)b.onclick=()=>{r.tk=TK_MAX;r.tst=1;api.store();api.toast('🧪 테스트: 시식권 10장 · 반죽 열기');draw()}}
 {const q=firstMode?null:qGet(r),bt=el.querySelector('#rct button[data-t="req"]');if(bt&&q)bt.innerHTML='📜 의뢰 <i class="rqn'+(q.d.every(Boolean)?' ok':'')+'">'+q.d.filter(Boolean).length+'/3</i>'}
 const B=$$('rcb');if(firstMode||tab==='make')B.innerHTML=makeH();else if(tab==='list')B.innerHTML=listH();else if(tab==='req')B.innerHTML=reqH();else B.innerHTML=dexH();{const go=B.querySelector('#rgo');if(go){$$('rcf').appendChild(go);$$('rcx').style.flex='0 0 92px'}}bind()}
/* 🔥 12/27 굽기 버튼이 스크롤 아래에 반쯤 가려져 있었어요 → 닫기 옆, 늘 보이는 자리로 */
function rmGo(){const g=$$('rgo');if(g)g.remove();$$('rcx').style.flex='1'}
/* 첫 메뉴: 익숙한 재료 8가지 중 2~3가지 */
function poolIdx(){return firstMode||(!S().rcp.fr)?['팥앙금','슈크림','고구마','모짜렐라','초코','버터','꿀','딸기잼'].map(n=>K[n]):I.map((x,i)=>i)}
function makeH(){const s=S(),r=s.rcp,fm=firstMode||!r.fr;
 if(!fm&&locked())return'<div class="sum" style="text-align:center;font-size:17px;margin-top:20px">🔒 레시피 연구소는<br><b>도와주기를 3번</b> 하면 열려요<br><small>(지금 '+Math.min(3,s.days|0)+'/3) · 그동안 시식권 🎫이 모여요</small></div>'+(window.BPTEST?'<button id="rtst" class="big sm" style="background:#7b3fe4;color:#fff">🧪 테스트 서버: 바로 열기 (반죽까지)</button>':'');
 const pool=poolIdx(),nSel=Object.keys(sel).length,max=fm?3:4;let h='';
 if(res)return resH();
 if(!fm){const q=qGet(r),dn=q.d.filter(Boolean).length;if(on2()){/* 2권이 열린 분: 한 줄에 단추 둘 (재료 칸이 밀려나지 않게) */const n9=MP2.concat(HID2),k9=n9.filter(t=>r.dex[t.n]).length;h+='<div class="rqtw"><button id="rqbn">📜 의뢰 <b>'+dn+'/3</b></button><button id="n2b2">📗 쪽지 <b>'+k9+'/'+n9.length+'</b></button></div>'}else if(dn<3){const c=q.L[q.d.findIndex(v=>!v)];h+='<div class="rqbn" id="rqbn">📜 이번 주 의뢰 <b>'+dn+'/3</b> · '+QAN[c.an][0]+' “'+qLine(c)+'” <i>›</i></div>'}}
 if(!fm&&on2()&&(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ex'))||parseFloat(getComputedStyle(el).getPropertyValue('--ex'))||0)>90){const L=MP2.concat(HID2).filter(t=>!r.dex[t.n]);if(L.length){const t=L[(r.tries|0)%Math.min(L.length,3)];h+='<div class="rqbn n2" id="n2bn"><img src="img/vg/'+t.k+'.webp" alt=""><span>📗 “'+t.q+'”</span></div>'}}
 /* 🐟 12/5 사용자: 가운데 큰 틀 → 반죽을 누르면 틀에 깔리고 → 속재료를 누를 때마다 한 숟갈(10g)씩 올라가요 → 올라간 재료를 누르면 걷어내요 → 굽기 */
 const dOk=!fm&&dOpen(r);
 const ks0=Object.keys(sel);let T0=0;ks0.forEach(k=>T0+=sel[k]);
 /* 12/5 재료 칸을 키운 만큼: 재료가 들어가면 안내 줄 자리에 '속 몇 g · 비우기' (굽기 버튼이 밀려나지 않게) */
 h+='<div class="ht" style="text-align:center;margin:2px 0;font-size:15px;min-height:26px">'+(!dPut?'① <b>반죽</b>을 골라 틀에 부어요':ks0.length?'<span class="rtt">속 <b>'+Math.round(T0)+'g</b></span><button id="rclr">↺ 비우기</button>':'② 속재료를 <b>꾹</b> 누르는 동안 짜 넣어요')+'</div>';
 h+='<div class="dr2">'+DO.map((d,i)=>{const lk=i>0&&!dOk;return'<button data-dg="'+i+'" class="'+(dPut&&dsel===i?'on':'')+(lk?' lk':'')+'"'+(lk?' disabled':'')+'><b>'+(lk?'🔒':d[1])+'</b>'+d[0].replace(' 반죽','')+'</button>'}).join('')+'</div>';
 if(!fm&&!dOk)h+='<div class="ht" style="font-size:12px;opacity:.7;text-align:center;margin:0 0 2px">🔒 다른 반죽은 시식 5번 뒤에 열려요 ('+Math.min(5,r.tries|0)+'/5)</div>';
 h+=boardH(true);
 const ks=Object.keys(sel).map(Number);let T=0;ks.forEach(k=>T+=sel[k]);
 h+='<div class="sum2">'+(ks.length?ks.map(k=>'<span data-ck="'+k+'"><i class="cs" style="background:'+FT[k][1]+';border-color:'+FT[k][3]+'"></i>'+I[k][1]+' '+I[k][0]+' <b id="rgk'+k+'">'+sel[k]+'g</b><button class="x" data-rx="'+k+'">빼기</button></span>').join(''):(dPut?'아래 속재료를 꾹 눌러 짜 넣어요':'반죽을 먼저 골라요'))+'</div>';
 h+='<div class="rg rg2" style="grid-template-columns:repeat('+(fm?4:5)+',1fr)">'+pool.map(k=>{const n=0,off=!dPut||(!(k in sel)&&nSel>=max)||(sel[k]|0)>=GMAX;return'<button data-k="'+k+'" class="'+((k in sel)?'on':'')+(off?' off':'')+'"><b>'+I[k][1]+'</b>'+I[k][0]+(n?'<i>'+n+'</i>':'')+'</button>'}).join('')+'</div>';
 const can=dPut&&(fm?ks.length>=2&&ks.length<=3:(ks.length>=1&&r.tk>0))&&ks.every(k=>sel[k]>0);
 h+='<button id="rgo" class="big" style="height:52px;margin:0;flex:1;font-size:19px;padding:0 6px;white-space:nowrap"'+(can?'':' disabled')+'>'+(fm?'🍳 뚜껑 닫고 굽기':'🔥 뚜껑 닫고 굽기 (🎫 1장)')+'</button>';
 if(!fm&&r.tk<=0)h+='<div class="ht" style="text-align:center;font-size:14px">🎫 시식권이 없어요 · <b>매일 3장까지 채워 줘요</b> · 더 모으려면 <b>도와주기 한 판마다 1장</b></div>';
 if(!fm){const si=sigInfo(s);h+='<div class="ht" style="font-size:13px;opacity:.75;text-align:center">'+(r.best?'🏅 최고 맛 점수 <b>'+r.best+'</b>점 · ':'')+'이번 주 유행: <b>'+AXA[trend()]+' 맛</b> 🔥 · 대표 메뉴가 유행 맛이면 붕어빵 값 +5%</div>'}
 return h}
/* 🐟 12/5 사용자 '팥앙금을 쭉 누르면 실제 소스 짜듯이 · 퀄리티 1원칙': 재료를 꾹 누르는 동안 짤주머니로 짜듯 틀에 들어가요
   반죽 위에만 그려요(source-atop). 넣은 양(g)만으로 모양이 정해져서, 같은 레시피는 늘 같은 모양 */
const RCW=900,RCH=480,RCIMG={};
const rcImg=src=>{let i=RCIMG[src];if(!i){i=new Image();i.src=src;i.onload=()=>{const c=el&&el.querySelectorAll('canvas.rcc');c&&c.forEach(x=>paint(x))};RCIMG[src]=i}return i.complete&&i.naturalWidth?i:null};
/* 재료 종류: p=짜는 앙금(굵게) · s=소스(가늘게 지그재그) · c=조각 · d=가루 */
const FT={0:['p','#7a332e','#a85a4f','#4f1e1a'],1:['p','#ffd65c','#fff0a8','#d9a420'],2:['p','#f2b84a','#ffd98a','#c47f1e'],3:['c','#fff1b8','#fffbe0','#d9b450'],4:['s','#5a2e18','#9a5a34','#2e150a'],5:['d','#6aa84f'],6:['s','#d8303f','#ff7a86','#8e1422'],
 7:['p','#c88a3e','#e8b46a','#8a5520'],8:['s','#f0a020','#ffd27a','#b46a00'],9:['c','#f7c93c','#fff0a0','#c99212'],10:['c','#f6e28a','#fff8cc','#c9ab3e'],11:['p','#f8f4ea','#ffffff','#cfc4ae'],12:['d','#ffffff'],13:['d','#8b5a2b'],
 14:['d','#2a2a2a'],15:['c','#f6e7a6','#fffbe0','#c9a94a'],16:['s','#f8eed8','#ffffff','#cdbb94'],17:['c','#9a6a3a','#c9935a','#5e3a1a'],18:['c','#fdf0f4','#ffffff','#e0b8c8'],19:['s','#c47a2c','#f0b060','#7a4410']};
const CEN=[[.40,.50],[.27,.44],[.56,.56],[.33,.63]];
const rcRnd=s=>{let x=Math.sin(s*12.9898)*43758.5453;return x-Math.floor(x)};
function fPath(t,k,g,ci){const c=CEN[ci%4],cx=c[0]*RCW,cy=c[1]*RCH,P=[];
 if(t==='p'){const L=g*26,b=7.4;let th=.6,len=0,px=null,py=null;while(len<L&&th<40){const r=6+b*th,x=cx+Math.cos(th)*r,y=cy+Math.sin(th)*r*.72;if(px!=null)len+=Math.hypot(x-px,y-py);P.push([x,y]);px=x;py=y;th+=Math.min(.35,9/r)}}
 else if(t==='s'){const L=g*55;let len=0,i=0,px=null,py=null;while(len<L&&i<4000){const row=Math.floor(i/36),u=(i%36)/35,dir=row%2?-1:1,off=row%2?-(row+1)/2:row/2,w=Math.max(50,150-Math.abs(off)*26)*(1+ci*.04),uu=dir>0?u:1-u,x=cx-w+2*w*uu+Math.sin(row*2.1)*16,y=cy+off*24+Math.sin(uu*7+row)*8;if(px!=null)len+=Math.hypot(x-px,y-py);P.push([x,y]);px=x;py=y;i++}}
 else{const n=t==='c'?Math.max(1,Math.round(g/1.5)):Math.round(g*8),sp=t==='c'?15:6;for(let i=0;i<n;i++){const r=sp*Math.sqrt(i+.5),a=i*2.39996+k;P.push([cx+Math.cos(a)*r*1.15,cy+Math.sin(a)*r*.78,rcRnd(i*7+k)])}}
 return P}
function rope(x,P,w,F){if(P.length<2)return;const ln=(c,lw,dx,dy,a)=>{x.globalAlpha=a;x.strokeStyle=c;x.lineWidth=lw;x.beginPath();x.moveTo(P[0][0]+dx,P[0][1]+dy);for(const q of P)x.lineTo(q[0]+dx,q[1]+dy);x.stroke()};
 x.lineCap='round';x.lineJoin='round';ln('rgba(40,20,10,.3)',w+6,0,6,1);ln(F[3],w+3,0,0,1);ln(F[1],w,0,0,1);ln(F[2],w*.42,-w*.16,-w*.2,.85);ln('#ffffff',w*.14,-w*.22,-w*.26,.55);x.globalAlpha=1}
function piece(x,k,q,F){const [px,py,r]=q,a=r*6.28;x.save();x.translate(px,py);x.rotate(a);x.fillStyle=F[1];x.strokeStyle=F[3];x.lineWidth=2.4;
 if(k===9){x.beginPath();x.ellipse(0,0,12,10,0,0,7);x.fill();x.stroke();x.fillStyle=F[2];x.beginPath();x.ellipse(-3,-3,4.5,3,0,0,7);x.fill()}
 else if(k===15){x.beginPath();x.arc(0,0,13,0,7);x.fill();x.stroke();x.fillStyle='#e9cf78';x.beginPath();x.arc(0,0,8,0,7);x.fill();x.fillStyle='#6a4a20';for(let i=0;i<5;i++){x.beginPath();x.arc(Math.cos(i*1.26)*4,Math.sin(i*1.26)*4,1.4,0,7);x.fill()}}
 else if(k===3){x.lineWidth=7;x.lineCap='round';x.strokeStyle=F[3];x.beginPath();x.moveTo(-14,2);x.quadraticCurveTo(0,-10,14,0);x.stroke();x.lineWidth=4.5;x.strokeStyle=F[1];x.stroke()}
 else if(k===10){x.beginPath();x.roundRect(-10,-8,20,16,4);x.fill();x.stroke();x.fillStyle=F[2];x.fillRect(-7,-6,8,3)}
 else if(k===18){x.beginPath();x.roundRect(-11,-9,22,18,8);x.fill();x.stroke();x.fillStyle='#ffd8e6';x.fillRect(-7,-3,14,3)}
 else if(k===17){x.beginPath();x.ellipse(0,0,13,10,0,0,7);x.fill();x.stroke();x.strokeStyle=F[3];x.lineWidth=1.8;x.beginPath();x.moveTo(0,-9);x.quadraticCurveTo(-4,0,0,9);x.moveTo(-8,-4);x.quadraticCurveTo(-3,0,-8,5);x.moveTo(8,-4);x.quadraticCurveTo(3,0,8,5);x.stroke()}
 x.restore()}
function paint(cv,flow){const x=cv.getContext('2d');x.clearRect(0,0,RCW,RCH);if(!dPut)return;const B=rcImg('img/rc/d'+(dsel|0)+'.webp?v=1');if(!B)return;
 const pt=cv._pour0?Math.min(1,(performance.now()-cv._pour0)/600):1;x.save();if(pt<1){x.beginPath();x.arc(RCW*.4,RCH*.48,RCW*.75*pt,0,7);x.clip()}x.drawImage(B,0,0,RCW,RCH);x.restore();
 x.save();x.globalCompositeOperation='source-atop';const ks=Object.keys(sel).map(Number);let head=null;
 ks.forEach((k,ci)=>{const g=sel[k]||0;if(g<=0&&!(flow&&flow.k===k))return;const F=FT[k],P=fPath(F[0],k,Math.max(g,.5),ci);
  if(F[0]==='p')rope(x,P,k===11||k===1?40:44,F);else if(F[0]==='s'){x.globalAlpha=.3;x.fillStyle=F[1];const c=CEN[ci%4];x.beginPath();x.ellipse(c[0]*RCW,c[1]*RCH+10,40+g*2.4,22+g*1.2,0,0,7);x.fill();x.globalAlpha=1;rope(x,P,15,F)}
  else if(F[0]==='c')P.forEach(q=>piece(x,k,q,F));else{x.fillStyle=F[1];P.forEach(q=>{x.globalAlpha=.75;x.beginPath();x.arc(q[0],q[1],2.2+q[2]*1.6,0,7);x.fill()});x.globalAlpha=1}
  if(flow&&flow.k===k)head={k,x:P.length?P[P.length-1][0]:CEN[ci%4][0]*RCW,y:P.length?P[P.length-1][1]:CEN[ci%4][1]*RCH,F}});
 x.restore();
 if(head){const t=performance.now()/1000,F=head.F,hx=head.x,hy=head.y;x.save();
  if(F[0]==='p'||F[0]==='s'){const w=F[0]==='p'?18:8,tipY=hy-70;x.lineCap='round';x.strokeStyle=F[3];x.lineWidth=w+3;x.beginPath();x.moveTo(hx,tipY);x.quadraticCurveTo(hx+Math.sin(t*9)*4,hy-30,hx,hy);x.stroke();x.strokeStyle=F[1];x.lineWidth=w;x.stroke();x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=w*.25;x.beginPath();x.moveTo(hx-w*.2,tipY+4);x.lineTo(hx-w*.2,hy-10);x.stroke();
   /* 짤주머니 */x.translate(hx,tipY);x.rotate(Math.sin(t*3)*.06);x.fillStyle='#fff6e6';x.strokeStyle='#8a6a4a';x.lineWidth=4;x.beginPath();x.moveTo(-9,0);x.lineTo(9,0);x.lineTo(46,-120);x.quadraticCurveTo(0,-150,-46,-120);x.closePath();x.fill();x.stroke();x.fillStyle=F[1];x.globalAlpha=.55;x.beginPath();x.moveTo(-6,-6);x.lineTo(6,-6);x.lineTo(30,-80);x.lineTo(-30,-80);x.closePath();x.fill();x.globalAlpha=1;x.fillStyle='#d8d8de';x.strokeStyle='#6a6a72';x.beginPath();x.moveTo(-9,0);x.lineTo(9,0);x.lineTo(5,14);x.lineTo(-5,14);x.closePath();x.fill();x.stroke()}
  else{for(let i=0;i<7;i++){const ph=(t*1.6+i/7)%1,fx=hx+(rcRnd(i)-.5)*60,fy=hy-120+ph*120;x.globalAlpha=1-ph*.6;if(F[0]==='c')piece(x,head.k,[fx,fy,rcRnd(i+3)],F);else{x.fillStyle=F[1];x.beginPath();x.arc(fx,fy,3,0,7);x.fill()}}
   x.globalAlpha=1;x.translate(hx,hy-140);x.fillStyle='#d9b07a';x.strokeStyle='#7a5232';x.lineWidth=4;x.beginPath();x.ellipse(0,0,42,18,-.25,0,7);x.fill();x.stroke();x.fillStyle=F[1];x.beginPath();x.ellipse(0,-3,32,10,-.25,0,7);x.fill()}
  x.restore();
  /* 지금 짜는 양 (12/5 사용자 '채울 때 그램 수가 안 보여')
     12/5 VOC '모기향처럼 짤 때 글씨도 같이 돌아서 헷갈려요' → 짤주머니를 따라다니지 않고 틀 위쪽 가운데에 고정 · 재료 색 동그라미로 어느 재료인지 */
  {const g=Math.floor(sel[head.k]||0),txt=I[head.k][0]+' '+g+'g',full=g>=GMAX;x.save();x.font='bold 40px Jua,"Noto Sans KR",sans-serif';const tw=x.measureText(txt).width+92,bx=Math.round((RCW-tw)/2),by=10;
   x.fillStyle='rgba(40,24,14,.86)';x.beginPath();x.roundRect(bx,by,tw,62,31);x.fill();
   x.fillStyle=F[1];x.strokeStyle=F[3];x.lineWidth=4;x.beginPath();x.arc(bx+36,by+28,15,0,7);x.fill();x.stroke();
   x.fillStyle=full?'#ff9a7a':'#ffe08a';x.textBaseline='middle';x.fillText(txt,bx+64,by+29);
   x.fillStyle='rgba(255,255,255,.25)';x.fillRect(bx+24,by+52,tw-48,5);x.fillStyle=full?'#ff7a5a':'#ffd23a';x.fillRect(bx+24,by+52,(tw-48)*Math.min(1,g/GMAX),5);x.restore()}}}
function boardH(tap,cls){return'<div class="mbd'+(cls?' '+cls:'')+'"><img class="mo" src="img/rc/mold.webp?v=1" alt=""><canvas class="rcc" id="'+(tap?'rmb':'rmb2')+'" width="'+RCW+'" height="'+RCH+'"></canvas>'+(dPut?'':'<div class="mh">'+(tap?'👆 반죽을 골라요':'')+'</div>')+'</div>'}
const SP=10;
function resH(){const x=res,r=x.r,best=x.saved;if(x.anim)return'';const qb=x.qd&&x.qd.length?'<div class="rqok">'+x.qd.map(t=>'<div>'+t+'</div>').join('')+'</div>':'';const sayT=say(r,x.g);/* 힌트가 가리킬 명작을 먼저 정한 뒤 '명작까지 ●' 표시 */let h=qb+'<div class="rres'+(r.st>=4?' s'+r.st:'')+'">'+(r.st>=4?'<div class="wow">'+['','','','','오! 좋은데요? 👍','와!! 명작이에요 😍','🌟 전설의 히든 레시피!!'][r.st]+'</div>':'')+'<div class="st">'+(r.st===6?'🌟':SL[r.st])+'</div>';
 if(r.st>=5)h+='<div style="font-size:20px;font-weight:700">'+(r.e||'')+' '+(r.mp||r.hid)+'</div>';
 h+='<div class="pt">'+(r.st>=5?'✨ 명작 레시피!':'맛 점수 <b>'+x.pt+'</b>점'+(x.nb?' <span style="color:#e8455a;font-weight:700">🎉 최고 기록!</span>':' · 최고 '+(S().rcp.best|0)+'점'))+'</div><div style="font-size:14px;opacity:.75">'+gTxt(x.g)+'</div>'+(x.b!=null?'<div style="font-size:14px">'+DO[x.d|0][1]+' '+DO[x.d|0][0]+' · '+BKE[x.b]+' '+BK[x.b]+(r.st<5&&r.bk&&r.bk.want!=null&&!r.bk.ok?' <span style="opacity:.7">(이 맛엔 <b>'+BK[r.bk.want]+'</b>가 어울려요)</span>':r.bk&&r.bk.ok?' 👍':'')+'</div>':'')+(r.st>=3&&r.st<5?(()=>{const m=mpNear(x.g,x.d,mpPref());if(!m)return'';return'<div class="mpm">명작까지 <b>'+'●'.repeat(m.lv)+'<i>'+'○'.repeat(5-m.lv)+'</i></b>'+(m.lv>=4?' <span>거의 다 왔어요!</span>':'')+'</div>'})():'')+'<div class="say">'+x.c+' '+sayT+'</div></div>';
 if(x.msg)return h+'<div class="sum" style="text-align:center">'+x.msg+'</div><button id="rag" class="big">🍳 또 만들기</button>'+(x.nv?'<button id="rnv" class="big sm">📖 노트 보기</button>':'<button id="rli" class="big sm">📋 내 메뉴 보기</button>');
 if(best)return h+'<div class="sum" style="text-align:center">📋 <b>'+best+'</b> 내 메뉴에 올렸어요!</div><button id="rag" class="big">'+(firstMode?'🏪 이 메뉴로 장사 시작!':'🍳 또 만들기')+'</button>'+(firstMode?'':'<button id="rli" class="big sm">📋 내 메뉴 보기</button>');
 /* 12/7 사용자: 굽고 난 뒤 = n번 칸에 넣기 · 그냥 노트에 담기 · 양 다시 조절하기(이건 노트에 안 남음) */
 if(!firstMode){const s=S(),nf=nfOf(s),R=BP2.R,hi=r.st>=5,c0=hi?cands(s.rcp,r.st).find(q=>q.mp===(r.mp||r.hid)):{k:rk(x.g,x.d,x.b)},ins=c0?inSlot(s.rcp,c0).filter(q=>q<nf):[],ag='<button id="ragn" class="big sm">↩️ 양 다시 조절하기</button>';/* 12/7 VOC: 실패하면(명작·히든이 아니면) 양 다시 조절하기를 맨 위로 */return h+'<div class="rsl">'+(hi?'':ag)+(ins.length?'<div class="sum" style="text-align:center">🙋 이 레시피는 이미 <b>'+(ins[0]+1)+'번 칸</b>에 있어요</div>':Array.from({length:nf},(_,f)=>'<button data-rk="'+f+'" class="big sm">🙋 '+(f+1)+'번 칸에 넣기 <small>('+R.menu[f].e+' '+R.menu[f].n+' 자리)</small></button>').join(''))+(hi?'<div class="ht" style="text-align:center;opacity:.8">📖 '+(r.st===6?'히든':'명작')+'은 노트에 저절로 담겼어요</div>':'<button id="rnt" class="big sm">📖 그냥 노트에 담기</button>')+(hi?ag:'')+'</div>'}
 const fm=firstMode;h+='<input id="rnm" maxlength="12" value="'+autoName(x.g,r,x.d).replace(/"/g,'')+'" placeholder="메뉴 이름">';
 h+='<button id="rsv" class="big">'+(fm?'📋 이 이름으로 메뉴 만들기':'📋 내 메뉴에 올리기')+'</button>'+(fm?'':'<button id="ragn" class="big sm">↩️ 양 다시 조절하기</button>');
 return h}
function listH(){const s=S(),r=s.rcp,si=sigInfo(s),nf=nfOf(s),R=BP2.R;let h='';
 h+='<div class="sum" style="font-size:15px">'+(si?'👑 대표 메뉴 <b>'+si.x.n+'</b> '+sTxt(si.x.st)+'<br>→ 붕어빵 값 <b>'+(si.m>=0?'+':'')+Math.round(si.m*100)+'%</b>'+(si.hot?' (🔥 이번 주 유행 '+AXA[si.tr]+' 맛 포함)':' · 이번 주 유행: '+AXA[si.tr]+' 맛'):'👑 대표 메뉴를 정하면 붕어빵 값이 달라져요 (⭐3 그대로 · ⭐4 +7% · ⭐5 +15% · 🌟 +25%) · 이번 주 유행: '+AXA[trend()]+' 맛')+
  '<div class="bt"><button data-sp class="'+(sp?'on':'')+'">'+(sp?'▲ 닫기':'👑 대표 바꾸기')+'</button></div></div>';
 if(sp){const st=spF||[6,5,4,3,2,1].find(q=>cnt(r,q))||3,L=cands(r,st);
  h+='<div class="ml spk"><div class="pkb" style="margin:0;border:0;padding:0">'+fRow(r,st,'data-sst')+(L.length?L.map((c,ci)=>{const x=r.L.find(y=>c.mp&&y.mp===c.mp||rk(y.g,y.d,y.b)===c.k),on=!!(x&&r.sig===x.id);return'<div class="pki'+(on?' on':'')+'"><div>'+cRow(c)+'</div><button data-sk="'+ci+'"'+(on?' disabled':'')+'>'+(on?'✔ 지금 대표':'👑 대표로')+'</button></div>'}).join(''):'<div class="ht" style="text-align:center;padding:10px">아직 '+FL6.find(q=>q[0]===st)[1]+' 레시피가 없어요 · 🍳 만들기에서 구워 봐요</div>')+'</div></div>'}
 for(let f=0;f<nf;f++){const base=R.menu[f],x=byId(r,r.sl[f]);
  h+='<div class="ml slr'+(x&&r.sig===x.id?' sig':'')+(x&&x.st>=5?' g5':x&&x.st===4?' g4':'')+'"><div class="slh">🙋 <b>'+(f+1)+'번 칸</b> <small>원래 '+base.e+' '+base.n+'</small>'+(x&&r.sig===x.id?' <span class="crown">👑 대표</span>':'')+'</div>'+
   (x?cRow(x):'<span style="opacity:.75">기본 맛 '+base.e+' '+base.n+' 그대로</span>')+
   '<div class="bt"><button data-pf="'+f+'" class="'+(pick===f?'on':'')+'">'+(pick===f?'▲ 닫기':'⭐ 레시피 고르기')+'</button>'+(x&&r.sig!==x.id?'<button data-sig="'+x.id+'">👑 대표로</button>':'')+(x?'<button data-clr="'+f+'">↩️ 기본 맛으로</button>':'')+'</div>';
  if(pick===f){const st=pickF||[6,5,4,3,2,1].find(q=>cnt(r,q))||3,L=cands(r,st);
   h+='<div class="pkb">'+fRow(r,st,'data-pst')+(L.length?L.map((c,ci)=>{const ins=inSlot(r,c).filter(q=>q<nfOf(s)),on=ins.includes(f),ot=!on&&ins.length;return'<div class="pki'+(on?' on':'')+'"><div>'+cRow(c)+'</div><button data-pk="'+ci+'" data-f="'+f+'"'+(on||ot?' disabled':'')+'>'+(on?'✔ 들어 있어요':ot?'🙋 '+(ins[0]+1)+'번 칸에 있어요':'🙋 '+(f+1)+'번 칸에 넣기')+'</button></div>'}).join(''):'<div class="ht" style="text-align:center;padding:10px">아직 '+FL6.find(q=>q[0]===st)[1]+' 레시피가 없어요 · 🍳 만들기에서 구워 봐요</div>')+'</div>'}
  h+='</div>'}
 h+='<div class="ht" style="font-size:13px;opacity:.7;text-align:center">🙋 칸: 도와주기 아래 맛 버튼 자리에 넣은 레시피가 나와요 (그 칸 원래 맛 값 기준 ⭐3 ×1.0 · ⭐4 ×1.1 · ⭐5 ×1.2 · 🌟 ×1.3) · 맛을 더 배우면 칸이 늘어요</div>';
 return h}
/* 📗 2권 한 줄: 손님 얼굴 + 쪽지 (찾으면 이름과 레시피) */
function nt2(t,r){const ok=r.dex[t.n];return'<div class="nt2'+(ok?' ok':'')+'"><img src="img/vg/'+t.k+'.webp" alt=""><div>'+(ok?NE(t.e)+' <b>'+t.n+'</b> ✅<br><small>'+gTxt(t.g)+(t.d?' · '+DO[t.d][1]+DO[t.d][0]+' · '+BK[t.b]:'')+'</small>':'<b>'+t.w+'의 쪽지</b><br>“'+t.q+'”')+'</div></div>'}
function dexH(){const s=S(),r=s.rcp,nf=nfOf(s),got=MP.filter(t=>r.dex[t.n]).length,T6=HDA(),hg=T6.filter(t=>r.dex[t.n]).length,o2=on2(),g2=MP2.filter(t=>r.dex[t.n]).length,st=noteF||[6,5,4,3,2,1].find(q=>cnt(r,q))||5;
 let h='<div class="sum" style="text-align:center">📖 레시피 노트 · 칸에 넣거나 노트에 담은 레시피가 여기 모여요<br><small>명작 <b>'+got+'/'+MP.length+'</b>'+(o2?' · 📗 2권 <b>'+g2+'/'+MP2.length+'</b>':'')+' · 🌟 히든 <b>'+hg+'/'+T6.length+'</b></small></div>'+fRow(r,st,'data-nf');
 /* 12/7 사용자: 노트엔 칸 버튼 없이(세로 자리만 차지) → 들어 있는 칸만 이름 옆에 작게 */
 const tg=c=>{const on=inSlot(r,c).filter(f=>f<nf);return on.length?' <span class="slt">🙋 '+(on[0]+1)+'번 칸</span>':''};
 if(st<5){const L=cands(r,st);h+=L.length?L.map(c=>'<div class="ml'+(st===4?' g4':'')+'">'+cRow(c).replace('<br>',tg(c)+'<br>')+'</div>').join(''):'<div class="ht" style="text-align:center;padding:16px">아직 '+FL6.find(q=>q[0]===st)[1]+' 레시피가 없어요 · 🍳 만들기에서 구워 봐요</div>';
  h+='<div class="ht" style="font-size:13px;opacity:.7;text-align:center">별마다 점수 좋은 레시피 '+NMAX+'개까지 남아요 · 칸에 넣기는 📋 내 메뉴에서</div>';return h}
 if(o2)h+=(st===5?'<div class="ht nt2h">📗 2권 · 단골 손님이 남긴 쪽지</div>':'')+(st===5?MP2:HID2).map(t=>nt2(t,r)).join('')+(st===5?'<div class="ht nt2h">📖 1권</div>':'');
 const T=st===6?HID:MP;h+='<div class="dx">';
 T.forEach(t=>{const ok=r.dex[t.n];if(!ok){h+='<div>'+(st===6?'🌟 ???<br><small>전설의 레시피</small>':'❓ ???<br><small>'+AXA[domAx(t.g)]+' 맛 쪽 명작'+(t.d!=null?' · 🍞 반죽·굽기가 중요':'')+'</small>')+'</div>';return}
  const c=cands(r,st).find(q=>q.mp===t.n);h+='<div class="got">'+t.e+' <b>'+t.n+'</b><br>'+(st===6?'🌟 히든':'⭐⭐⭐⭐⭐')+(st===5?'<br><small>'+gTxt(c.g)+(t.d?' · '+DO[t.d][1]+DO[t.d][0]:'')+'</small>':'')+(tg(c)?'<br>'+tg(c):'')+'</div>'});
 return h+'</div><div class="ht" style="font-size:13px;opacity:.7;text-align:center">명작은 재료가 맞고 양이 정답에 가까우면 돼요 · 히든은 딱 맞아야 해요</div>'}
const CU=['🐻','🐰','🦊','🐱','🐼','🐶','🐹'];
/* 🫗 꾹 눌러 붓기: 누르는 동안 천천히 → 1초 넘게 누르면 빨라져요(처음 메뉴는 느리게). 손을 떼면 멈춤 */
let pourT=null;
let rcP0=0;function rcAnim(c){const f=()=>{paint(c);if(performance.now()-c._pour0<650)requestAnimationFrame(f);else c._pour0=0};requestAnimationFrame(f)}
function squeeze(b,k,fm,max){let raf=0,on=false;const st=e=>{e.preventDefault();if(on)return;if(!dPut){api.toast('🍞 먼저 반죽을 골라 틀에 부어요');api.snd('no');return}
  if(!(k in sel)&&Object.keys(sel).length>=max){api.toast('속재료는 '+max+'가지까지 넣을 수 있어요');api.snd('no');return}if((sel[k]||0)>=GMAX){api.toast('그만! '+I[k][0]+'은(는) '+GMAX+'g까지예요');api.snd('no');return}
  on=true;if(!(k in sel))sel[k]=0;b.classList.add('on','hold');{const ch=document.querySelector('#rcv [data-ck="'+k+'"]');if(ch)ch.classList.add('go')}const cv=$$('rmb');let t0=performance.now(),last=t0,sn=0;
  const loop=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;const held=(now-t0)/1000,rate=fm?(6+6*Math.min(1,held/1.2)):(7+11*Math.min(1,held/1));sel[k]=Math.min(GMAX,(sel[k]||0)+rate*dt);
   const m=$$('rgk'+k);if(m)m.textContent=Math.floor(sel[k])+'g';{const tt=document.querySelector('#rcv .rtt b');if(tt){let T=0;for(const q in sel)T+=sel[q];tt.textContent=Math.round(T)+'g'}}if(cv)paint(cv,{k});if((sn+=dt)>.14){sn=0;api.snd('tap')}if(sel[k]>=GMAX){end();api.toast('가득! '+I[k][0]+' '+GMAX+'g');return}raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)};
 const end=()=>{if(!on)return;on=false;cancelAnimationFrame(raf);b.classList.remove('hold');sel[k]=Math.round(sel[k]||0);if(sel[k]<2)delete sel[k];draw()};
 b.addEventListener('pointerdown',st);['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,end));b.oncontextmenu=e=>e.preventDefault()}
function pourBind(b,k,fm){const st=e=>{e.preventDefault();if(pourT)return;b.classList.add('on');let t0=performance.now(),last=t0,snd=0;
  const loop=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;const held=(now-t0)/1000,rate=fm?(5+5*Math.min(1,held/1.2)):(7+11*Math.min(1,held/1));
   sel[k]=Math.min(GMAX,sel[k]+rate*dt);const g=Math.floor(sel[k]),u=$$('rb'+k),m=$$('rg'+k);if(u)u.style.width=(sel[k]/GMAX*100)+'%';if(m)m.textContent=g+'g';
   if((snd+=dt)>.18){snd=0;api.snd('tap')}if(sel[k]>=GMAX){end();api.toast('그릇이 꽉 찼어요! ↺로 비울 수 있어요');return}pourT=requestAnimationFrame(loop)};pourT=requestAnimationFrame(loop)};
 const end=()=>{if(pourT)cancelAnimationFrame(pourT);pourT=null;b.classList.remove('on');sel[k]=Math.floor(sel[k]);draw()};
 b.addEventListener('pointerdown',st);['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,()=>{if(pourT||b.classList.contains('on'))end()}));b.oncontextmenu=e=>e.preventDefault()}
/* 🥁 두근두근 공개: 굽기 → 손님이 한 입 → 표정 → 별이 하나씩 (⭐4 이상은 마지막 별 앞에서 잠깐 멈춤) · 화면을 누르면 바로 결과 */
/* 🔥 굽기 타이밍 (12/3 사용자: 기다린다고 타지 않게 → 막대가 왔다갔다, 내가 원하는 때 '꺼내기!') · 5단계 모두 레시피로 고르는 굽기 · 연하게/알맞게/바삭하게 중 이 맛에 어울리는 굽기가 있어요 */
const GZ=[[.2,0,'#fff8e6'],[.4,1,'#fff0b0'],[.6,2,'#ffd25a'],[.8,3,'#ffa94d'],[1,4,'#c8782e']];
function gauge(cb){const B=$$('rcb');rmGo();$$('rcx').style.display='none';el.querySelectorAll('#rct button').forEach(b=>b.disabled=true);let p0=0;
 B.innerHTML='<div class="rv"><div class="pan bdp" id="gzp">'+boardH(false,'sm')+'<div class="lid"></div></div><div class="stm">♨️ ♨️ ♨️</div><div class="bub" id="gzt">🔥 막대가 왔다갔다! 원하는 굽기에서 꺼내요</div><div class="gz">'+GZ.map((z,i)=>'<span style="width:'+((z[0]-(i?GZ[i-1][0]:0))*100)+'%;background:'+z[2]+(i===4?';color:#fff':'')+'">'+BK[z[1]]+'</span>').join('')+'<i id="gzn" style="left:0%"></i></div><button class="big gzb" id="gzb">🍳 꺼내기!</button></div>';
 {const c=$$('rmb2');if(c)paint(c)}const t0=performance.now(),DUR=1500;let done=false;const fin=()=>{if(done)return;done=true;cancelAnimationFrame(raf);const z=GZ.find(z=>p0<=z[0])||GZ[4],b=z[1];$$('gzt').textContent=BKE[b]+' '+BK[b]+'!';api.snd('buy');const P=$$('gzp');if(P)P.style.animation='none';setTimeout(()=>cb(b),650)};
 let raf=0;const loop=now=>{const f=((now-t0)/DUR)%2;p0=f<1?f:2-f;const n=$$('gzn');if(n)n.style.left=(p0*100)+'%';const P=$$('gzp');if(P){const L=P.querySelector('.lid');if(L)L.style.filter='brightness('+(1.15-p0*.4)+') drop-shadow(0 0 '+(4+p0*14)+'px rgba(255,'+Math.round(170-p0*80)+',60,.7))'}raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
 $$('gzb').onclick=e=>{e.stopPropagation();fin()}}
let rvTok=0;
function reveal(skipBake){const B=$$('rcb'),x=res,r=x.r,tok=++rvTok,fin=r.st===6?5:r.st,o=skipBake?-1100:0;$$('rcx').style.display='none';rmGo();el.querySelectorAll('#rct button').forEach(b=>b.disabled=true);
 B.innerHTML='<div class="rv" id="rvw"><div class="pan">🐟</div><div class="stm">♨️ ♨️ ♨️</div><div class="bub" id="rvb">🔥 굽는 중…</div><div class="cu" id="rvc" style="opacity:0">'+x.c+'</div><div class="sts" id="rvs">'+'<i>⭐</i>'.repeat(5)+'</div><div class="pt" id="rvp"></div><small>화면을 누르면 바로 볼 수 있어요</small></div>';
 const T=[],at=(ms,f)=>T.push(setTimeout(()=>{if(tok===rvTok)f()},ms));const face=['','😖','😐','🙂','😋','😍','🤩'][r.st];
 const done=()=>{if(tok!==rvTok)return;rvTok++;T.forEach(clearTimeout);x.anim=0;el.querySelectorAll('#rct button').forEach(b=>b.disabled=false);
  if(r.st>=5){const nm=r.mp||r.hid,nw=S().rcp.dex[nm]===2;S().rcp.dex[nm]=1;api.store();api.confetti(r.st===6?220:150);api.snd('fanfare');if(nw)api.toast((r.st===6?'🌟 히든 레시피 발견! ':'📖 명작 발견! ')+nm);{const c=cmCheck();if(c.length&&x)x.qd=(x.qd||[]).concat(c)}}else if(r.st>=4){api.confetti(60);api.snd('win')}else api.snd(r.st>=3?'coins':'no');draw()};
 $$('rvw').onclick=done;
 at(1100+o,()=>{const p=B.querySelector('.pan'),s2=B.querySelector('.stm');if(p){p.style.animation='none';p.style.transform='scale(1.15)'}if(s2)s2.style.visibility='hidden';$$('rvb').textContent='반으로 쩍…';api.snd('tap')});
 at(1700+o,()=>{const c=$$('rvc');c.style.opacity=1;$$('rvb').textContent='냠… 😶'});
 at(2400+o,()=>{$$('rvc').textContent=x.c+(r.st>=4?'🤔':'😐');$$('rvb').textContent='음…'});
 let t=3100+o;for(let i=0;i<fin;i++){if(i===fin-1&&fin>=4)t+=900;const j=i;at(t,()=>{const s3=B.querySelectorAll('#rvs i');if(s3[j])s3[j].classList.add('on');api.snd(j===fin-1&&fin>=4?'buy':'tap');if(j===fin-1){$$('rvc').textContent=x.c+face;if(r.st>=4){const w=$$('rvw');if(w)w.classList.add('f'+r.st);if(r.st>=5)api.confetti(r.st===6?120:80)}}});t+=450}
 at(t+100,()=>{const P=$$('rvp');if(!P)return;if(r.st>=5){P.innerHTML='✨ <b>명작!</b>';return}const t0=performance.now(),go=now=>{if(tok!==rvTok)return;const k=Math.min(1,(now-t0)/700);P.innerHTML='맛 점수 <b>'+Math.round(x.pt*k)+'</b>점'+(k>=1&&x.nb?' 🎉':'');if(k<1)requestAnimationFrame(go)};requestAnimationFrame(go)});
 at(t+1300,done)}
function bind(){const s=S(),r=s.rcp,B=$$('rcb'),fm=firstMode||!r.fr,max=fm?3:4;
 {const g=$$('rqgo');if(g)g.onclick=()=>{tab='make';res=null;api.snd('tap');draw()}}{const q=$$('rqbn');if(q)q.onclick=()=>{tab='req';api.snd('tap');draw()}}
 B.querySelectorAll('.rg2 button').forEach(b=>squeeze(b,+b.dataset.k,fm,max));
 B.querySelectorAll('[data-rx]').forEach(b=>b.onclick=()=>{delete sel[+b.dataset.rx];api.snd('ui');draw()});
 {const c=$$('rclr');if(c)c.onclick=()=>{sel={};api.snd('ui');draw()}}
 {const c=$$('rmb');if(c){if(rcP0&&performance.now()-rcP0<650)c._pour0=rcP0;paint(c);if(c._pour0)rcAnim(c)}}
 B.querySelectorAll('[data-dg]').forEach(b=>b.onclick=()=>{const was=dPut;dsel=+b.dataset.dg;dPut=true;api.snd(was?'tap':'buy');rcP0=performance.now();draw()});
 B.querySelectorAll('[data-rs]').forEach(b=>b.onclick=()=>{sel[+b.dataset.rs]=0;api.snd('tap');draw()});
 B.querySelectorAll('[data-pour]').forEach(b=>pourBind(b,+b.dataset.pour,fm));
 const go=$$('rgo');if(go)go.onclick=()=>{const g={};for(const k of Object.keys(sel))if(sel[k]>0)g[k]=Math.round(sel[k]);if(!keys(g).length)return;if(!fm){if(r.tk<=0)return;r.tk--}
  if(!fm){const d=dOpen(r)?dsel:0;r.tries=(r.tries|0)+1;if(r.tries===5&&!r.du){r.du=1;setTimeout(()=>api.toast('🆕 🍞 반죽 고르기가 열렸어요! 찹쌀·쌀가루·초코·녹차'),9000)}api.store();gauge(b=>{const rr=rate(g,{d,b});const pt=PT(rr),nb=rr.st<5&&pt>(r.best|0);if(nb)r.best=pt;if(rr.st>=5)r.dex[rr.mp||rr.hid]=r.dex[rr.mp||rr.hid]||2;res={g,d,b,r:rr,c:CU[Math.floor(Math.random()*CU.length)],saved:null,anim:1,pt,nb,qd:qCheck(g,b,rr.st)};api.store();reveal(1)});return}
  /* 12/3 사용자: 첫 메뉴에도 굽기 꺼내기(긴장감) — 대신 첫 메뉴는 최소 ⭐3 · 최대 ⭐4 */
  gauge(b=>{let rr=rate(g,{d:0,b});if(rr.st<3)rr=Object.assign({},rr,{st:3,fl:1});if(rr.st>=5)rr=Object.assign({},rr,{st:4,mp:null,hid:null,e:null,cap:1});
  const pt=PT(rr),nb=rr.st<5&&pt>(r.best|0);if(nb)r.best=pt;res={g,d:0,b,r:rr,c:CU[Math.floor(Math.random()*CU.length)],saved:null,anim:1,pt,nb};r.tries=(r.tries|0)+1;api.store();reveal(1)})};
 const sv=$$('rsv');if(sv)sv.onclick=()=>{let n=($$('rnm').value||'').trim().slice(0,12);if(!n)n=autoName(res.g,res.r);if(window.BADW&&BADW.bad(n)){api.toast('다른 이름을 써 주세요 🙏');return}
  if(r.L.length>=MAXL){api.toast('메뉴는 '+MAXL+'개까지예요 · 📋 내 메뉴에서 하나 지워 주세요');return}
  const x={id:++r.n,n,g:res.g,st:res.r.st,pt:res.pt,ax:domAx(res.g),v:V,t:Date.now()};if(res.d)x.d=res.d;if(res.b!=null)x.b=res.b;if(res.r.e)x.e=res.r.e;if(res.r.st>=5)x.mp=res.r.mp||res.r.hid;r.L.push(x);
  if(firstMode||!r.fr){r.fr=1;r.sl[0]=x.id;setSig(s,x.id);if(window.FUNQ)try{(window.FUNQ).push('s7');window.FUNGO&&FUNGO()}catch(e){}}
  else{const si=sigInfo(s);if(!si||x.st>si.x.st){setSig(s,x.id);api.toast('👑 대표 메뉴가 '+n+'(으)로 바뀌었어요!')}}
  res.saved=n;api.store();api.snd('coins');draw()};
 const candByK=k=>{for(const q of [1,2,3,4,5,6]){const c=cands(r,q).find(x=>x.k===k);if(c)return c}return null};
 {const q=B.querySelector('#n2bn');if(q)q.onclick=()=>{tab='dex';noteF=5;api.snd('tap');draw()};const q2=B.querySelector('#n2b2');if(q2)q2.onclick=()=>{tab='dex';noteF=5;api.snd('tap');draw()}}
 B.querySelectorAll('[data-nf]').forEach(b=>b.onclick=()=>{noteF=+b.dataset.nf;api.snd('tap');draw()});
 B.querySelectorAll('[data-pst]').forEach(b=>b.onclick=()=>{pickF=+b.dataset.pst;api.snd('tap');draw()});
 B.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>{sp=!sp;spF=null;pick=-1;api.snd('tap');draw()});
 B.querySelectorAll('[data-sst]').forEach(b=>b.onclick=()=>{spF=+b.dataset.sst;api.snd('tap');draw()});
 B.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{const st=spF||[6,5,4,3,2,1].find(q=>cnt(r,q))||3,c=cands(r,st)[+b.dataset.sk];if(!c)return;const x=ensureL(s,c);if(!x)return;setSig(s,x.id);api.store();api.snd('coins');api.toast('👑 대표 메뉴가 '+x.n+'(으)로 바뀌었어요!');sp=false;draw()});
 B.querySelectorAll('[data-pf]').forEach(b=>b.onclick=()=>{const f=+b.dataset.pf;pick=pick===f?-1:f;pickF=null;api.snd('tap');draw()});
 B.querySelectorAll('[data-clr]').forEach(b=>b.onclick=()=>{delete r.sl[b.dataset.clr];api.store();api.snd('ui');api.toast('↩️ '+(+b.dataset.clr+1)+'번 칸은 원래 맛으로');draw()});
 B.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{const f=+b.dataset.f,st=pickF||[6,5,4,3,2,1].find(q=>cnt(r,q))||3,c=cands(r,st)[+b.dataset.pk];if(c&&putSlot(s,c,f)){api.store();api.snd('coins');pick=-1;draw()}});
 const tb=$$('rtst');if(tb)tb.onclick=()=>{r.tst=1;r.tk=TK_MAX;api.store();api.toast('🧪 테스트: 연구소·반죽을 바로 열었어요');draw()};
 B.querySelectorAll('[data-rk]').forEach(b=>b.onclick=()=>{const f=+b.dataset.rk,x=res;if(!x)return;const rr=x.r;let c;if(rr.st>=5)c=cands(r,rr.st).find(q=>q.mp===(rr.mp||rr.hid));else{addNote(r,x.g,x.d,x.b,rr,x.pt);c={k:rk(x.g,x.d,x.b),g:x.g,d:x.d|0,b:x.b,st:rr.st,pt:x.pt,n:autoName(x.g,rr,x.d)}}
  if(c&&putSlot(s,c,f)){x.msg='🙋 '+(f+1)+'번 칸에 <b>'+c.n+'</b> 넣었어요!';api.store();api.snd('coins');draw()}});
 const nt=$$('rnt');if(nt)nt.onclick=()=>{const x=res;if(!x)return;addNote(r,x.g,x.d,x.b,x.r,x.pt);const k=rk(x.g,x.d,x.b),ok=(r.N||[]).some(q=>q.k===k);x.msg=ok?'📖 노트 ⭐'+x.r.st+'에 담았어요':'📖 노트 ⭐'+x.r.st+'엔 더 좋은 레시피가 '+NMAX+'개 있어서 안 담았어요';x.nv=1;api.store();api.snd(ok?'coins':'no');draw()};
 const nv=$$('rnv');if(nv)nv.onclick=()=>{noteF=res?res.r.st:null;tab='dex';res=null;draw()};
 const ag=$$('ragn');if(ag)ag.onclick=()=>{res=null;draw()};
 const ra=$$('rag');if(ra)ra.onclick=()=>{if(firstMode){firstMode=false;el.style.display='none';const c=firstCb;firstCb=null;api.toast('🏪 '+(byId(r,r.sig)||{n:''}).n+' · 도와주기에서 손님이 주문해요!');c&&c();return}res=null;sel={};dPut=false;spo=[];draw()};
 const rl=$$('rli');if(rl)rl.onclick=()=>{tab='list';res=null;draw()};
 B.querySelectorAll('[data-sig]').forEach(b=>b.onclick=()=>{setSig(s,+b.dataset.sig);api.store();api.snd('win');api.toast('👑 대표 메뉴를 바꿨어요');draw()});
 B.querySelectorAll('[data-sl]').forEach(b=>b.onclick=()=>{const id=+b.dataset.sl,f=b.dataset.f;if(r.sl[f]===id)delete r.sl[f];else r.sl[f]=id;api.store();api.snd('tap');draw()});
 B.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const id=+b.dataset.del;if(askDel!==id){askDel=id;draw();return}r.L=r.L.filter(x=>x.id!==id);for(const f of Object.keys(r.sl))if(r.sl[f]===id)delete r.sl[f];askDel=0;api.store();draw()})}
window.RCP={V,I,MP,HID,MP2,HID2,on2,rate,say,ensure,tick,daily,rx,mpNear,_tipG:()=>tipG,_tipD:()=>tipD,setSig,sigInfo,trend,open,first,stars,keys,TK_MAX,PM,SLM,AXA,init(a){api=a},isOpen:()=>!!el&&el.style.display==='block'};
})();
