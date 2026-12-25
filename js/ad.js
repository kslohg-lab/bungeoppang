/* ===== 🪄 추천 꾸미기 (12/25 사용자 '가게 꾸미기 자동 추천 버튼 누르면 자동으로 일부 세팅되게') =====
   이미 놓은 가구는 하나도 안 건드리고, 빈자리에 '자리'(탁자 + 의자 + 조명·화분 + 벽 장식)를 더해요.
   AD.plan(o) → {add:[{k,x,y,d,pend}], cost, free, st, id} 또는 null
   o = {IS, items(지금 층 가구), n(칸 수), fl(위층이면 1), can(k) → {f:보관 개수, p:살 수 있는 값 또는 null}, money(쓸 수 있는 돈),
        st(분위기 키 · 'own' = 보관함 가구만), many(1 = 넉넉히), seed, skip(이미 보여 준 자리 Set), near({x,y} = 톡 한 곳)} */
const AD=(()=>{
/* 분위기마다 어울리는 가구를 손으로 골라 둔 목록 (앞쪽일수록 먼저). c 의자 · s 소파 · t 탁자 · h 화분 · l 조명 · o 장식 · w 벽 장식 · mix = 자리마다 의자를 바꿔 가며 */
const ST=[
 {k:'wood',n:'원목 카페',c:['wchair','chair'],s:['cf_wbench','bench'],t:['cf_table','table'],h:['cf_fig','plant','cactus'],l:['lamp','candle'],o:['books','frame','basket'],w:['w_clock','w_shelf','w_frame','w_hplant']},
 {k:'cafe',n:'동네 카페',c:['cchair'],s:['cf_wbench'],t:['ctable'],h:['cf_fig','plant'],l:['lamp','candle'],o:['cboard','ccup','coffee','csack'],w:['w_shelf','w_clock','w_frame']},
 {k:'green',n:'초록 온실',c:['rattan','wchair'],s:['cf_wbench'],t:['cf_table','table'],h:['tree','cf_fig','cactus'],l:['lamp','candle'],o:['vase','cf_fig','plant'],w:['w_hplant','w_window','w_mirror']},
 {k:'spring',n:'봄 소풍',c:[],s:['skbench'],t:['ctable','table'],h:['sakura','tulip'],l:['lamp','candle'],o:['dango','tulip'],w:['w_window','w_hplant']},
 {k:'bean',n:'말랑 빈백',mix:1,c:['bean_p','bean_l','bean_m','beanbag'],s:[],t:['mar_p','marble','table'],h:['tree','plant'],l:['lamp','candle'],o:['bear','books'],w:['w_macrame','w_mac','w_frame']},
 {k:'dessert',n:'디저트 가게',mix:1,c:['d_mac_p','d_mac_m','d_donut'],s:['d_sofa'],t:['d_cake','d_cookie','table'],h:['d_candy'],l:['d_lolli'],o:['cake','d_candy'],w:['w_mac','w_mirror']},
 {k:'sea',n:'여름 바다',c:['s_shell','s_ring'],s:['s_boat','s_lounge'],t:['s_umb','s_drift','table'],h:['s_coral'],l:['s_light'],o:['tank','s_coral'],w:['w_wheel','w_frame']},
 {k:'lounge',n:'대리석 라운지',c:['lea_p','lea_n','leather','barstool'],s:['lea_p','lea_n','leather'],t:['mar_p','mar_k','marble','bartable'],h:['tree'],l:['r_candle','lamp'],o:['piano','vase'],w:['w_glass','w_art','w_mirror']},
 {k:'royal',n:'왕궁 응접실',c:['r_chair','r_stool'],s:['r_sofa'],t:['r_table','marble'],h:['r_candle'],l:['r_candle'],o:['r_armor','vase'],w:['w_crown','w_art']},
 {k:'xmas2',n:'따뜻한 겨울',c:['v_knit','v_log'],s:['v_snowsofa','knit'],t:['v_cocoa','table'],h:['xtree','v_pine'],l:['v_cane','fire'],o:['snowman','gifts'],w:['w_wreath','w_stock']},
 {k:'cloud',n:'구름 위 쉼터',mix:1,c:['c_pink','c_sky','c_white'],s:['cloud','cld_p','cld_s'],t:['c_tea','c_table'],h:['sy_tree','d_lolli'],l:['sy_lamp','d_lolli'],o:['sy_mobile','ty_balloon'],w:['w_macrame','w_balloon']},
 {k:'sakura',n:'벚꽃 카페',c:['sk_chair'],s:['sk_swing'],t:['sk_table'],h:['sk_tree'],l:['sk_lamp'],o:['sk_bike','sk_mail','sk_cake'],w:['w_sakura','w_window']},
 {k:'berry',n:'딸기 가게',c:['be_chair'],s:['be_sofa'],t:['be_table'],h:['be_plant'],l:['be_lamp'],o:['be_parfait','be_milk','be_cart'],w:['w_bclock','w_heart']},
 {k:'toy',n:'곰돌이 놀이방',mix:1,c:['ty_bean','ty_chair'],s:['ty_bean'],t:['ty_table'],h:['ty_balloon'],l:['ty_lamp'],o:['ty_big','ty_carousel','ty_train'],w:['w_tshelf','w_balloon']},
 {k:'lodge',n:'겨울 오두막',c:['lg_chair'],s:['lg_bench'],t:['lg_table'],h:['lg_fir'],l:['lg_lantern'],o:['lg_ski','lg_wood','lg_cocoa'],w:['w_ski','w_clock']},
 {k:'starry',n:'별밤 라운지',c:['sy_moon'],s:['sy_cloud'],t:['sy_table'],h:['sy_tree'],l:['sy_lamp','sy_globe'],o:['sy_box','sy_mobile'],w:['w_stars','w_glass']},
 {k:'princess',n:'공주의 티타임',c:['pr_chair'],s:['pr_sofa'],t:['pr_table'],h:['pr_rose'],l:['pr_candle'],o:['pr_dress','pr_slipper','pr_harp'],w:['w_pmirror','w_heart']}];
const SK={};ST.forEach(s=>SK[s.k]=s);
/* 어느 쪽에서 봐도 같은 둥근 의자 → 탁자 앞쪽 자리에도 놓을 수 있어요 */
const ROUND=new Set(['stool','barstool','d_donut','s_ring','r_stool','v_log']);
/* 자리 모양: [역할, x, y, 방향, 없어도 됨]. 방향 0 왼쪽 아래 · 1 오른쪽 아래 · 2 왼쪽 위 · 3 오른쪽 위를 봐요.
   c 의자 · s 소파 · t 탁자 · a 화분이나 조명(번갈아) · o 장식 · w 벽 (왼쪽 벽 x=0 · 오른쪽 벽 y=0) · 키 큰 건 늘 뒤쪽 칸에 놓아서 앞 가구를 안 가려요 */
const TP={
 two:{p:[['t',0,0,0],['c',-1,0,1],['c',0,-1,0],['a',-1,-1,0,1]]},
 faceX:{bk:1,p:[['t',0,0,0],['c',-1,0,1],['c',1,0,2]]},
 faceY:{bk:1,p:[['t',0,0,0],['c',0,-1,0],['c',0,1,3]]},
 four:{bk:1,p:[['t',0,0,0],['c',-1,0,1],['c',0,-1,0],['c',1,0,2],['c',0,1,3],['a',-1,-1,0,1]]},
 /* 소파: 한쪽 옆은 비워 둬야 손님이 앉으러 갈 수 있어요 */
 sofaL:{w:'L',oc:1,p:[['s',0,0,1],['t',1,0,0],['c',1,-1,0,1],['a',0,-1,1,1],['w',-1,0,0,1]]},
 sofaR:{w:'R',oc:1,p:[['s',0,0,0],['t',0,1,0],['c',-1,1,1,1],['a',-1,0,0,1],['w',0,-1,0,1]]},
 dispL:{w:'L',p:[['o',0,0,1],['a',0,1,1,1],['w',-1,0,0,1]]},
 dispR:{w:'R',p:[['o',0,0,0],['a',1,0,0,1],['w',0,-1,0,1]]},
 seatL:{w:'L',p:[['s',0,0,1],['a',0,1,1,1],['w',-1,0,0,1]]},
 seatR:{w:'R',p:[['s',0,0,0],['a',1,0,0,1],['w',0,-1,0,1]]},
 dot:{p:[['x',0,0,0]]}};
const D4=[[1,0],[-1,0],[0,1],[0,-1]];
const rnd=(a,b)=>{let x=(Math.imul(a+1,2654435761)^Math.imul(b+7,1597334677))>>>0;x^=x>>>15;x=Math.imul(x,2246822519)>>>0;return((x^(x>>>13))>>>0)/4294967296};
const rot=(L,i)=>L.length?L.slice(i%L.length).concat(L.slice(0,i%L.length)):L;
/* 보관함 가구를 역할로 나누기 (2개 넘게 있는 의자 먼저, 그다음 비싼 것부터) */
function ownSt(IS,can){const S={k:'own',n:'보관함 가구',own:1,c:[],s:[],t:[],h:[],l:[],o:[],w:[]},P={};
 IS.FUR.concat(IS.WFUR).forEach(f=>{const c=can(f.k);if(!c||!(c.f>0)||f.deck||f.flat||f.pt||f.c==='stair')return;P[f.k]=f.p;
  if(IS.WK[f.k])S.w.push(f.k);else if(f.seat){S.c.push(f.k);S.s.push(f.k)}else if(f.c==='sit')S.t.push(f.k);else if(f.c==='plant')S.h.push(f.k);else if(f.c==='lit')S.l.push(f.k);else S.o.push(f.k)});
 for(const r of ['c','s','t','h','l','o','w'])S[r].sort((a,b)=>(r==='c'?(can(b).f>1)-(can(a).f>1):0)||P[b]-P[a]);
 S.cnt=['c','t','h','l','o','w'].reduce((a,r)=>a+S[r].reduce((z,k)=>z+can(k).f,0),0);return S}
/* 가구 고르기: 가진 것(공짜) 먼저 → 없으면 목록 앞에서부터 cap 안에서 살 수 있는 것 */
function pick(C,L,need,cap,ok,U){U=U||C.used;let b=null;for(const k of L){if(ok&&!ok(k))continue;const c=C.can(k);if(!c)continue;const sh=Math.max(0,need-Math.max(0,c.f-(U[k]|0)));if(!sh)return{k,co:0};if(c.p==null)continue;const co=sh*c.p;if(!b&&co<=cap)b={k,co}}return b}
/* 한 자리에 쓸 가구 정하기. 꼭 필요한 게 하나라도 안 되면 null */
function kinds(C,S,tp,gi,base){const T=TP[tp],need={};T.p.forEach(q=>need[q[0]]=(need[q[0]]|0)+1);let M=C.money;const R={co:0},/* 이 자리에서 이미 고른 것도 쓴 걸로 (같은 소파를 소파·의자로 두 번 세지 않게) */U=Object.assign({},C.used),tm=Math.min(...S.t.map(k=>{const c=C.can(k);return!c?1e15:c.f>(C.used[k]|0)?0:c.p==null?1e15:c.p}),1e15),byP=L=>L.slice().sort((a,b)=>C.IS.FK[a].p-C.IS.FK[b].p),set=(r,q)=>{R[r]=q.k;M-=q.co;R.co+=q.co;if(!(r==='c'&&R.cs))U[q.k]=(U[q.k]|0)+need[r]},side=k=>!T.bk||ROUND.has(k)||C.IS.back(k),setOf=k=>{const f=C.IS.FK[k];return f&&f.set||''};
 const seat=()=>{let q=pick(C,S.mix?rot(S.c,gi):S.c,need.c,M*.62,side,U)||pick(C,byP(S.c),need.c,M-tm,side,U);
  if(!q&&S.own){/* 보관함: 같은 의자가 모자라면 같은 세트끼리(없으면 아무거나) 섞어요 */const A=[];S.c.filter(side).forEach(k=>{let f=C.can(k).f-(U[k]|0);while(f-->0)A.push(k)});if(A.length<need.c)return false;const B=A.filter(k=>setOf(k)===setOf(A[0]));R.cs=(B.length>=need.c?B:A).slice(0,need.c);q={k:R.cs[0],co:0}}
  if(!q)return false;set('c',q);return true};
 if(need.c&&!T.oc&&!seat())return null;
 if(need.s){const q=pick(C,S.s,1,M*.65,null,U)||pick(C,byP(S.s),1,M-tm,null,U);if(!q)return null;set('s',q)}
 if(need.t){const z=setOf(R.c||R.s),L=S.own&&z?S.t.filter(k=>setOf(k)===z).concat(S.t.filter(k=>setOf(k)!==z)):S.t,q=pick(C,L,1,M,null,U);if(!q)return null;set('t',q)}
 if(need.o){const q=pick(C,rot(S.o,gi),1,M*.8,null,U);if(!q)return null;set('o',q)}
 if(need.x){const q=pick(C,rot(S.own?S.h.concat(S.l,S.o):S.h.concat(S.l),gi),1,M*.8,null,U);if(!q)return null;set('x',q)}
 if(base)return R;if(T.oc&&S.c.length)seat();const ab=gi%2?[S.l,S.h]:[S.h,S.l];
 if(need.a){const q=pick(C,ab[0],1,M*.7,null,U)||pick(C,ab[1],1,M*.7,null,U);if(q)set('a',q)}
 if(need.w){const q=pick(C,rot(S.w,gi),1,M*.7,null,U);if(q)set('w',q)}
 return R}
/* ---- 방 지도: occ = 가구가 있는 칸 · blk = 못 지나가는 칸 (러그는 밟고 지나가요) ---- */
const mark=(C,it)=>{const f=C.IS.FK[it.k],n=C.n;if(!f||!C.IS.inRoom(it.x,it.y,n))return;const i=it.x+it.y*n;if(!f.deck)C.occ[i]=1;if(!(f.flat&&f.k!=='pond'&&f.as!=='pond'))C.blk[i]=1;if(f.seat)C.seats.push(i)};
function setMap(C){C.occ=new Uint8Array(C.n*C.n);C.blk=new Uint8Array(C.n*C.n);C.seats=[];C.items.forEach(it=>mark(C,it))}
/* 문(위층은 계단)에서 걸어갈 수 있는 칸 + 더 막은 칸 ex */
function flood(C,ex){const n=C.n,R=new Uint8Array(n*n),s=C.fl?n-2:n-1,q=[s];R[s]=1;for(let h=0;h<q.length;h++){const x=q[h]%n,y=(q[h]/n)|0;for(const d of D4){const a=x+d[0],b=y+d[1];if(a<0||b<0||a>=n||b>=n)continue;const j=a+b*n;if(R[j]||C.blk[j]||(ex&&ex.has(j))||C.IS.isCounter(a,b)||C.IS.isStair(a,b,n))continue;R[j]=1;q.push(j)}}return R}
/* 손님이 못 가는 의자 수 · 카운터까지 길이 막히면 1e9 */
function bad(C,ex,more){const n=C.n,R=flood(C,ex);if(!C.fl&&!R[2+n])return 1e9;let c=0;for(const i of more?C.seats.concat(more):C.seats){const x=i%n,y=(i/n)|0;if(!D4.some(d=>{const a=x+d[0],b=y+d[1];return a>=0&&b>=0&&a<n&&b<n&&R[a+b*n]}))c++}return c}
/* 놓을 곳 점수: 붐비지 않는 곳 · 카운터 앞과 문 앞, 손님 다니는 길은 피하고 · 다른 탁자와 줄이 맞는 곳 */
function spots(C,tp,R){const T=TP[tp],{IS,n,fl}=C,out=[],AX=T.w==='L'?1:n,AY=T.w==='R'?1:n,free=(x,y)=>IS.canPlace(x,y,n)&&!C.occ[x+y*n];
 for(let ax=0;ax<AX;ax++)for(let ay=0;ay<AY;ay++){const P=[],me=[];let ok=true;
  for(const q of T.p){const r=q[0],x=ax+q[1],y=ay+q[2];if(!R[r]){if(q[4])continue;ok=false;break}
   if(r==='w'){if(IS.isWallAt({k:R.w,x,y},n)&&!IS.wallItemAt(C.items,{x,y}))P.push([r,x,y,0]);continue}
   if(!free(x,y)){if(q[4])continue;ok=false;break}
   P.push([r,x,y,q[3]]);me.push(x+y*n)}
  if(!ok)continue;const nb=new Set();let s=0;
  for(const i of me){const x=i%n,y=(i/n)|0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const u=x+a,v=y+b;if(u<0||v<0||u>=n||v>=n)continue;const j=u+v*n;if(C.occ[j]&&!me.includes(j))nb.add(j)}
   if(C.path.has(i))s-=2.4;
   if(!fl){if(y<=2&&x<=3)s-=y<2?6:2.6;if(x>=n-2&&y<=1)s-=4}else if(x>=n-3&&y<=1)s-=4;
   if(x===n-1||y===n-1)s-=.7}
  s-=nb.size*1.5;if(T.w)s+=1.5;s+=P.length*.6;
  const t=P.find(p=>p[0]==='t');if(t){s-=(t[1]+t[2])*.16;if(C.tabs.some(b=>(b.x===t[1]&&Math.abs(b.y-t[2])>=3)||(b.y===t[2]&&Math.abs(b.x-t[1])>=3)))s+=1.6;if(C.tabs.some(b=>Math.abs(b.x-t[1])+Math.abs(b.y-t[2])<3))s-=2}
  if(C.near){const c=t||P[0];s-=Math.hypot(c[1]-C.near.x,c[2]-C.near.y)*3.2}
  out.push({s:s+rnd(C.seed,ax*31+ay*7+tp.length)*.8,P,id:tp+':'+ax+','+ay})}
 return out}
/* 자리 하나 더하기. 손님 길을 막거나 못 앉는 의자가 생기면 다음 후보로 → {add,co,id} */
function step(C,S,tps,gi,min){const IS=C.IS,cand=[];C.path=new Set(C.fl?[]:(IS.mainRoute(C.items,C.n)||[]).map(p=>p.gx+p.gy*C.n));C.tabs=C.items.filter(it=>{const f=IS.FK[it.k];return f&&f.c==='sit'&&!f.seat});
 tps.forEach((tp,i)=>{const R=kinds(C,S,tp,gi);if(R)spots(C,tp,R).forEach(q=>{if(C.skip&&C.skip.has(q.id))return;q.R=R;q.s-=i*(C.near?0:.9);cand.push(q)})});
 cand.sort((a,b)=>b.s-a.s);
 for(const q of cand.slice(0,60)){if(min!=null&&q.s<min)return null;let ci=0;const add=q.P.map(p=>({k:p[0]==='c'&&q.R.cs?q.R.cs[ci++]:q.R[p[0]],x:p[1],y:p[2],d:p[3]})),fl=add.filter(a=>IS.FK[a.k]),ex=new Set(fl.map(a=>a.x+a.y*C.n));
  if(bad(C,ex,fl.filter(a=>IS.FK[a.k].seat).map(a=>a.x+a.y*C.n))>C.bad0)continue;
  let co=0;const us=Object.assign({},C.used);for(const a of add){const c=C.can(a.k),u=us[a.k]|0;if(u>=c.f){a.pend=1;co+=c.p==null?1e15:c.p}us[a.k]=u+1}
  if(co>C.money)continue;return put(C,add,us,co,q.id)}
 return null}
function put(C,add,us,co,id){C.items=C.items.concat(add);add.forEach(a=>mark(C,a));C.used=us;C.money-=co;return{add,co,id}}
/* 빈 벽 칸 · 옆 칸에도 장식이 없는지 */
const freeWall=C=>C.IS.wallSlots(C.n).filter(s=>!C.IS.wallItemAt(C.items,s)),wallGap=(C,s)=>!C.items.some(it=>C.IS.WK[it.k]&&(s.x<0?it.x<0&&Math.abs(it.y-s.y)<2:it.y<0&&Math.abs(it.x-s.x)<2));
/* 하나만 놓기 (벽 장식·모서리 화분) */
function one(C,L,share,x,y,d){const q=pick(C,L,1,C.money*share);if(!q)return null;const w=!!C.IS.WK[q.k];if(!w&&bad(C,new Set([x+y*C.n]))>C.bad0)return null;const c=C.can(q.k),u=C.used[q.k]|0,a={k:q.k,x,y,d:d|0};if(u>=c.f)a.pend=1;return put(C,[a],Object.assign({},C.used,{[q.k]:u+1}),q.co)}
function ctx(o,S){const C={IS:o.IS,items:o.items.slice(),n:o.n,fl:o.fl?1:0,can:o.can,used:{},money:S.own?0:Math.max(0,o.money||0),seed:o.seed|0,skip:o.skip,near:o.near,path:new Set(),tabs:[]};setMap(C);C.bad0=bad(C);if(C.bad0>=1e9)C.bad0=C.seats.length;return C}
const stOf=o=>o.st==='own'?ownSt(o.IS,o.can):SK[o.st];
function plan(o){const S=stOf(o);if(!S)return null;const C=ctx(o,S),seed=C.seed,n=C.n,res={st:S.k,nm:S.n,add:[],cost:0,ids:[]},take=r=>{if(!r)return false;res.add.push(...r.add);res.cost+=r.co;if(r.id)res.ids.push(r.id);return true};
 const main=S.c.length?(n<=5?['two','faceX','faceY']:['two','four','faceX','faceY']):[],sofa=S.s.length?(S.t.length?['sofaL','sofaR']:['seatL','seatR']):[],disp=['dispL','dispR'];
 /* 분위기·🎲마다 자리 모양이 달라지게 */
 const tps=n>=6&&sofa.length&&(seed%3===1||!main.length)?sofa.concat(main):seed%3===2&&main.length>3?['four'].concat(main.filter(t=>t!=='four'),sofa):main.concat(sofa);
 /* 탁자 자리가 안 나오면 벽 쪽 장식이라도, 그것도 안 되면 화분 하나라도 */
 if(!take(step(C,S,tps,seed))&&!take(step(C,S,disp,seed))&&!take(step(C,S,['dot'],seed))&&!(S.own&&freeWall(C).some(w=>take(one(C,S.w,1,w.x,w.y)))))return null;
 C.skip=null;
 if(!o.many){if(!C.near){/* 한 자리: 가까운 벽에 장식 자리 하나 더 */const m=C.money;C.money=Math.min(m,Math.max(res.cost*.6,0));take(step(C,S,disp,seed+1,-3));C.money=m}}
 else{C.near=null;const seq=n>=7?[sofa,main,main.includes('four')?['four','two']:main,disp,main,sofa,main,disp]:[main,disp,sofa,main],lim=n*n*(n<=6?.36:.42);let g=seed+1,miss=0;
  for(let i=0;i<30&&miss<seq.length&&res.add.length<60;i++){let u=0;for(let j=0;j<n*n;j++)u+=C.occ[j];if(u>=lim)break;const L=seq[i%seq.length];if(L.length&&take(step(C,S,L,g,-6))){g++;miss=0}else miss++}
  /* 빈 벽에 한 칸 걸러 하나씩 */let wi=seed,c=0;for(const s of freeWall(C)){if(c>=Math.ceil(n/3)||!S.w.length)break;if(!wallGap(C,s))continue;if(take(one(C,rot(S.w,wi),.4,s.x,s.y))){wi++;c++}else break}
  /* 양 끝 모서리엔 화분 */for(const [x,y,d] of [[0,n-1,1],[n-1,C.fl?2:3,0]])if(C.IS.canPlace(x,y,n)&&![[0,0],...D4].some(q=>{const a=x+q[0],b=y+q[1];return a>=0&&b>=0&&a<n&&b<n&&C.occ[a+b*n]}))take(one(C,S.h.concat(S.l),.4,x,y,d))}
 res.free=res.add.filter(a=>!a.pend).length;return res}
/* 카드에 보여 줄 값(꼭 필요한 것만)과 대표 가구 3개 (자리는 안 찾아요). 앉을 자리 하나도 못 만들면 null — 장식 하나만 달랑 권하지 않게 */
function quote(o){const S=stOf(o);if(!S)return null;const C={IS:o.IS,can:o.can,used:{},money:S.own?0:o.money};for(const tp of S.own?['two','sofaL','seatL','dispL','dot']:['two','sofaL']){const R=kinds(C,S,tp,0,1);if(R)return{cost:R.co,k:pics(S,o.can,R)}}return null}
const pics=(S,can,R)=>[S.h.concat(S.l,S.w).find(k=>can(k))||S.h[0],R.c||R.s||R.o||R.x||S.c[0]||S.s[0],R.t||S.o.find(k=>can(k))].filter((k,i,A)=>k&&A.indexOf(k)===i);
/* 이 분위기를 놓으려면 가장 싸게 얼마가 있어야 하는지 (아직 못 사는 게 있으면 1e15 이상) */
function least(o){const S=stOf(o),mn=(L,n)=>Math.min(...L.map(k=>{const c=o.can(k);if(!c)return 1e15;const q=Math.max(0,n-c.f);return q?c.p==null?1e15:q*c.p:0}),1e15);return Math.min(mn(S.c,2),mn(S.s,1))+mn(S.t,1)}
/* 지금 층에 놓인 가구와 가장 비슷한 분위기 (여러 분위기에 다 들어가는 흔한 가구는 조금만 쳐요) */
const LS=ST.map(s=>[s.k,new Set([...s.c,...s.s,...s.t,...s.h,...s.l,...s.o,...s.w]),new Set([...s.c,...s.s])]);
function mood(items){const n={};items.forEach(it=>{const H=LS.filter(q=>q[1].has(it.k));H.forEach(q=>n[q[0]]=(n[q[0]]||0)+(q[2].has(it.k)?2:1)/H.length)});let b=null;Object.keys(n).forEach(k=>{if(!b||n[k]>n[b])b=k});return b&&n[b]>=1?b:null}
return{ST,SK,plan,quote,least,mood,pics:(st,can)=>pics(SK[st],can,{}),ownN:(IS,can)=>ownSt(IS,can).cnt}})();
