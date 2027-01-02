/* ☁️ 기록 지키기 — 구글 로그인(선택) + 서버 저장
   - 지금 익명 계정을 구글 계정에 "연결"해요 (uid 그대로 → 좋아요·방명록·순위 유지)
   - 로그인하면 이 기기의 기록(localStorage bp*·bungeoppang*)을 saves/{uid} 에 저장: {v,t,r(바뀜 번호),c(코인),m(메달),g(선물 받음),d(기록 JSON)}
   - 다른 기기에서 바뀐 걸 알아보는 건 시계가 아니라 r(무작위 번호)로: 내가 마지막으로 맞춘 r과 다르면 서버가 바뀐 것
   - 서버 기록을 불러올 땐 코인·메달을 규칙을 통과한 c·m 보다 크게 못 가져와요 (조작 방지)
   - 계정 지우기: 서버 기록·가게·이번 주 순위를 지우고 구글 계정 연결도 지워요 (이 기기 기록은 남아요)
   - 앱(안드로이드) 안에서는 구글이 웹 로그인 창을 막아서, 앱 부품(FirebaseAuthentication)으로 계정을 고르고 그 토큰으로 연결해요 (부품 없는 옛 앱은 안내만)
   window.CLOUD = {ready, isG(), email(), link(), save(), render()} */
import {CFG} from './firebase-config.js';
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}};
const EXC=/^(bpNewsMute|bpCloud|bpAds|bpShopMade:|bpXferOut|bpMoveBak|bpMoved|bpAudio|bpLoginAsk|T_FUT)/;
const GIFT=5;
const snap=()=>{const k={};try{for(let i=0;i<localStorage.length;i++){const n=localStorage.key(i);if(/^(bp|bungeoppang)/.test(n)&&!EXC.test(n))k[n]=localStorage.getItem(n)}}catch(e){}return k};
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)+':'+s.length};
const J=s=>{try{return JSON.parse(s)}catch(e){return null}};
const coinsOf=k=>{const s=J(k.bpShopPubV1);return s?Math.max(0,Math.floor(Number(s.coins)||0)):0};
const medalsOf=k=>{const m=J(k.bpMedal);return m?Math.max(0,m.n|0):0};
const sum=k=>{const s=J(k.bpShopPubV1)||{},c=J(k.bungeoppang2Pub1)||{},m=J(k.bpMedal)||{};return{name:s.name||'(가게 없음)',coins:coinsOf(k),days:s.days|0,served:s.served|0,room:s.room|0,medal:medalsOf(k),mt:m.t|0,runs:c.runs|0,lv:lvSum(s)}};
/* 12/26 알바·2호점·굽기 강화 레벨 합 (줄지 않는 값): 두 기기 중 어느 쪽이 더 한 기록인지 볼 때 같이 봐요 — 예전엔 안 봐서 알바만 올린 쪽이 말없이 덮일 수 있었어요 */
const add=o=>Object.values(o&&typeof o==='object'?o:{}).reduce((a,x)=>a+(typeof x==='number'&&x>0?x|0:0),0);function lvSum(s){return add(s.st)+add(s.up)+add(s.fu)+add(s.b2&&s.b2.iv)+(s.nf|0)+(s.f2|0)+(s.f3|0)+(s.f4|0)+add(s.cafe&&s.cafe.ing)}
const st=()=>J(ls('bpCloud'))||{};
const setSt=o=>ls('bpCloud',JSON.stringify(Object.assign(st(),o)));
const fmt=n=>Math.round(n).toLocaleString('ko-KR');
const native=()=>!!(window.Capacitor&&typeof Capacitor.isNativePlatform==='function'&&Capacitor.isNativePlatform());
/* 📱 앱: 안드로이드 구글 로그인 부품 (@capacitor-firebase/authentication, skipNativeAuth) — 없으면 안내만 */
const NFA=()=>native()&&window.Capacitor.Plugins&&Capacitor.Plugins.FirebaseAuthentication||null;
const canLogin=()=>!native()||!!NFA();
const toast=t=>{if(window.JUICE&&JUICE.toast)JUICE.toast(t);else{const b=document.createElement('div');b.textContent=t;b.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:rgba(60,40,25,.92);color:#fff;padding:10px 16px;border-radius:14px;z-index:99999;font:15px system-ui;max-width:86%;text-align:center';document.body.appendChild(b);setTimeout(()=>b.remove(),2600)}};

window.CLOUD={off:true,isG:()=>false,render(){}};

/* 서버 연결 (진짜 Firebase, 시험 때는 window.__cloudFake) */
async function backend(){
 if(window.__cloudFake)return window.__cloudFake;
 const V='10.8.0',base='https://www.gstatic.com/firebasejs/'+V+'/';
 const [{initializeApp,getApps,getApp},A,F]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(window.BPTEST?'./fs-test.js':base+'firebase-firestore.js')]);
 const {getAuth,onAuthStateChanged,GoogleAuthProvider,linkWithPopup,linkWithCredential,signInWithCredential,signInAnonymously,reauthenticateWithPopup,reauthenticateWithCredential,deleteUser}=A;
 const {getFirestore,doc,getDoc,setDoc,deleteDoc,collection,getDocs,query,where,serverTimestamp}=F;
 /* 🚨 12/26: 기록 옮기기(xfer)용 앱이 먼저 만들어지면 기본 앱이 없는데 getApp()을 불러 실패 → 그 판 내내 로그인·서버 저장이 꺼졌어요. 기본 앱이 있는지로 봐요 */const app=getApps().some(a=>a.name==='[DEFAULT]')?getApp():initializeApp(CFG),auth=getAuth(app),db=getFirestore(app);
 await new Promise(r=>{const u=onAuthStateChanged(auth,()=>{u();r()})});
 const prov=()=>{const p=new GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return p};
 /* 앱: 안드로이드 계정 고르기 창 → 구글 토큰 → 웹 Firebase 자격 */
 const ncred=async()=>{const r=await NFA().signInWithGoogle({skipNativeAuth:true});const t=r&&r.credential&&r.credential.idToken;if(!t){const e=new Error('no token');e.code='auth/popup-closed-by-user';throw e}return GoogleAuthProvider.credential(t)};
 const wk=()=>Math.floor((Math.floor((Date.now()+9*3600e3)/864e5)+3)/7);
 return{
  user(){const u=auth.currentUser;return u?{uid:u.uid,g:u.providerData.some(p=>p.providerId==='google.com'),email:(u.providerData.find(p=>p.providerId==='google.com')||{}).email||u.email||''}:null},
  async anon(){if(!auth.currentUser)await signInAnonymously(auth)},
  /* 연결: 성공 'linked' · 이미 다른 기기에서 쓰던 구글 계정이면 그 계정으로 들어가고 'switched' */
  async link(){if(!auth.currentUser)await signInAnonymously(auth);
   const nc=NFA()?await ncred():null;
   try{if(nc)await linkWithCredential(auth.currentUser,nc);else await linkWithPopup(auth.currentUser,prov());await auth.currentUser.getIdToken(true);return'linked'}
   catch(e){if(e&&e.code==='auth/credential-already-in-use'){const c=GoogleAuthProvider.credentialFromError(e)||nc;if(!c)throw e;await signInWithCredential(auth,c);await auth.currentUser.getIdToken(true);return'switched'}throw e}},
  async get(){const s=await getDoc(doc(db,'saves',auth.currentUser.uid));return s.exists()?s.data():null},
  async put(o){await setDoc(doc(db,'saves',auth.currentUser.uid),Object.assign({},o,{t:serverTimestamp()}))},
  async wipe(){const u=auth.currentUser,uid=u.uid;if(NFA())await reauthenticateWithCredential(u,await ncred());else await reauthenticateWithPopup(u,prov());
   const del=async p=>{try{await deleteDoc(p)}catch(e){}};
   for(const sub of ['notes','likes']){try{const q=await getDocs(collection(db,'shops',uid,sub));for(const d of q.docs)await del(d.ref)}catch(e){}}
   /* 💌 붕어빵 편지함 (받은 편지까지) */try{const q=await getDocs(query(collection(db,'lbox'),where('o','==',uid)));for(const b of q.docs){const m=await getDocs(collection(db,'lbox',b.id,'m'));for(const d of m.docs){await del(doc(db,'lbox',b.id,'x',d.id));await del(d.ref)}await del(doc(db,'lbox',b.id,'key','k'));await del(b.ref)}}catch(e){}
   await del(doc(db,'shops',uid));await del(doc(db,'saves',uid));await del(doc(db,'invites',uid));
   for(const w of [wk(),wk()-1]){await del(doc(db,'weeks',String(w),'scores',uid));await del(doc(db,'weeks',String(w),'proofs',uid));await del(doc(db,'weeks',String(w),'quick',uid));await del(doc(db,'weeks',String(50000+w),'quick',uid));/* 1분 뒤집기 */await del(doc(db,'weeks',String(w),'qproofs',uid))}
   await deleteUser(u);try{await signInAnonymously(auth)}catch(e){}}
 }}

/* 11/12 VOC '설정에 구글 로그인이 없어요': 서버 부품을 받는 동안·받기 실패하면 칸이 비어 있었음 → '준비 중' 표시 + 실패하면 다시 시도 버튼 */
const cbox=h=>{const b=document.getElementById('cloudBox');if(b)b.innerHTML=h};
const WAIT='<div style="font-size:13px;color:#8a6a50;margin:4px 0 8px">🔐 구글 로그인 준비 중…</div>';
cbox(WAIT);
(async function start(){
 if(!(CFG&&CFG.apiKey&&CFG.projectId)&&!window.__cloudFake){cbox('');return}
 if(start.on)return;start.on=1;clearTimeout(start.t);
 let B;try{B=await backend()}catch(e){start.on=0;/* 저절로 다시: 5·15·45초, 그 뒤 2분마다 */{const n=start.n=(start.n|0)+1;clearTimeout(start.t);start.t=setTimeout(()=>{if(window.CLOUD.off)start()},n===1?5000:n===2?15000:n===3?45000:120000)}cbox('<button class="big sm" data-c="retry" style="background:#ffe3d6">🔐 로그인 연결이 안 됐어요 · 다시 시도</button>');const b=document.getElementById('cloudBox');if(b)b.onclick=ev=>{const c=ev.target&&ev.target.closest&&ev.target.closest('[data-c=retry]');if(c){cbox(WAIT);start()}};return}
 let busy=false,lastUp=0;
 /* 🚨 12/26: 서버 기록을 확인하고 고르기 전에는 절대 올리지 않아요. 예전엔 '어떤 기록으로 할까요?' 창이 떠 있는 1분 뒤나 화면을 잠깐 내린 순간에
    새 기기의 빈 기록이 서버의 진짜 기록을 덮어쓸 수 있었어요 → 확인이 끝나야(synced) 자동 저장이 켜져요 */
 let synced=false,syncing=null;
 const isG=()=>{const u=B.user();return!!(u&&u.g)};
 const payload=()=>{const k=snap(),s=JSON.stringify(k);return{k,s,h:hash(s)}};
 const dirty=()=>payload().h!==st().h;
 async function upload(force,inSync){if(!isG()||busy||(!synced&&!inSync))return false;const p=payload();if(!force&&p.h===st().h)return true;busy=true;
  try{const r=Math.random().toString(36).slice(2,12);
   /* 12/2 VOC '내 폰 하나로만 하는데 매번 다른 기기 기록을 불러왔어요': 앱을 내릴 때 올리면, 서버엔 새 번호가 들어갔는데 폰이 먼저 잠들어 r을 못 적었음
      → 올리기 전에 '올리는 중인 번호(pr)'를 먼저 적어 두고, 다음에 열 때 서버 번호가 pr이면 내가 올린 걸로 봐요 */
   setSt({pr:r,ph:p.h});
   /* 🚨 12/26 확인: 하루 1억 넘게 버는 가게는 규칙의 코인 증가 한도(한 번에 +1억)에 걸려 저장이 통째로 거절되고, 그 뒤로 영영 못 올렸어요 (12/12·12/16에 멈춘 분들)
      → 거절되면 c·m만 한도 안으로 낮춰서 다시 올려요. 가구·레벨은 다 저장되고, 코인도 다음 저장 때마다 1억씩 따라잡아요 */
   const o={v:1,r,c:coinsOf(p.k),m:medalsOf(p.k),g:st().g?1:0,d:p.s};
   /* 너무 크면(90만 자 제한) 손님 사진부터 빼요 */if(o.d.length>700000){const k2=Object.assign({},p.k);delete k2.bpVgPh;delete k2.bpStreet;o.d=JSON.stringify(k2)}
   try{await B.put(o)}catch(e){if(!/permission-denied/.test(e&&e.code||''))throw e;const old=await B.get();if(!old||!(o.c>old.c+99e6||o.m>old.m+60))throw e;
    o.c=Math.min(o.c,Math.floor(old.c+99e6));o.m=Math.min(o.m,old.m+60);await B.put(o)}
   setSt({r,h:p.h,at:Date.now(),pr:null,ph:null,err:0});lastUp=Date.now();render();noti();return true}
  catch(e){setSt({err:Date.now()});noti();if(force)toast('☁️ 서버에 저장하지 못했어요. 잠시 뒤 다시 해 볼게요');return false}finally{busy=false}}
 function apply(doc){window.__noStore=true;/* 게임이 닫히면서 옛 기록으로 덮어쓰지 않게 */const k=J(doc.d)||{};for(const n in k)ls(n,k[n]);
  /* 규칙을 통과한 코인·메달보다 많이는 못 가져와요 */
  const s=J(ls('bpShopPubV1'));if(s&&(Number(s.coins)||0)>doc.c){s.coins=Math.max(0,Math.floor(+doc.c||0));ls('bpShopPubV1',JSON.stringify(s))}
  const m=J(ls('bpMedal'));if(m&&(m.n|0)>doc.m){m.n=doc.m|0;ls('bpMedal',JSON.stringify(m))}
  setSt({r:doc.r,h:payload().h,g:doc.g?1:0,at:Date.now()});location.reload()}
 /* 이 기기 기록 vs 서버 기록 고르기 */
 function choose(doc,why){return new Promise(res=>{const a=sum(snap()),b=sum(J(doc.d)||{});
  const card=(t,x)=>'<div style="flex:1;background:#fff8ee;border:2px solid #f0d6b0;border-radius:14px;padding:10px 8px;text-align:left;font-size:14px;line-height:1.55"><b style="font-size:15px">'+t+'</b><br>🏪 '+x.name+'<br>🪙 '+fmt(x.coins)+'<br>📅 '+x.days+'일 · 🐾 '+fmt(x.served)+'명<br>🏅 '+x.medal+' · 🔥 '+x.runs+'판</div>';
  const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:rgba(40,25,15,.55);z-index:99998;display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,sans-serif';
  o.innerHTML='<div style="background:#fff;border-radius:22px;max-width:420px;width:100%;padding:18px 14px;color:#4a3020;text-align:center;word-break:keep-all"><div style="font-size:20px;font-weight:700;margin-bottom:4px">☁️ 어떤 기록으로 할까요?</div><div style="font-size:14px;color:#8a6a50;margin-bottom:12px">'+why+'</div><div style="display:flex;gap:8px">'+card('📱 이 기기',a)+card('☁️ 서버',b)+'</div>'
   +'<button data-k="l" style="margin-top:12px;width:100%;padding:12px;border:0;border-radius:14px;background:#ffd36b;font-size:16px;font-weight:700;color:#4a3020">📱 이 기기 기록 쓰기</button><button data-k="c" style="margin-top:8px;width:100%;padding:12px;border:0;border-radius:14px;background:#cfe8ff;font-size:16px;font-weight:700;color:#24405a">☁️ 서버 기록 불러오기</button><div style="font-size:12px;color:#a08670;margin-top:8px">고르지 않은 쪽 기록은 사라져요</div></div>';
  /* 서버 기록이 더 많이 한 쪽인데 '이 기기'를 누르면 한 번 더 물어봐요 */let sure=!(b.days>a.days||b.served>a.served);
  o.onclick=e=>{const k=e.target&&e.target.dataset&&e.target.dataset.k;if(!k)return;if(k==='l'&&!sure){sure=true;e.target.textContent='⚠️ 서버 기록이 더 많아요 · 그래도 이 기기로 (한 번 더)';e.target.style.background='#ffb0a0';return}o.remove();res(k)};document.body.appendChild(o)})}
 /* 🩹 12/26 옛 주소가 멈춰 최근 기록을 못 옮긴 분: 본인이 보내 준 옛 게임 화면대로 한 번만 채워요 (구글 로그인한 본인 uid에만, 더 높은 쪽을 남김 = 줄이지 않음) */
 const FILL={sIT4juL2byeenF9RpjH69PKs8kx2:{m:987,c:330000000,st:{bake:100,serve:100,promo:80,barista:100,bake2:100,serve2:100},up:{mold:6,speed:5,pat:3,loc:3,rack:2},fu:5,nf:6,ing:3,bean:5,pr:{b:3,d:0},rt:4.7,iv:10,ex:{sk:25,aw:8,sg:7},th:8,qlv:16},
  /* 맷돌붕어: 서버 저장은 12/22 밤 것 → 가게 모습은 12/25 것으로, 그 사이 벌었을 코인은 1.5배(shop.js giftBk)로 */
  x78pjQDpoxeW3L9gRHpgPu1nL322:{min:5e6,look:{room:9,gp:4521,fur:'w_cert,3,-1,0;w_scroll,4,-1,0;w_hplant,-1,4,0;w_mirror,-1,3,0;x_giftmt,4,2,0;cake,3,0,0;coffee,0,0,0;c_tea,1,8,0;c_tea,3,8,0;c_table,8,3,0;c_table,8,5,0;c_tea,5,8,3;cld_p,7,5,0;cld_p,7,3,0;c_white,5,7,1;c_white,1,7,1;c_white,3,7,1;x_cookie,2,6,1;d_sofa,7,7,1;d_cake,8,7,0;v_snowsofa,2,5,0;v_cocoa,4,6,0;v_cane,1,5,0;v_knit,4,5,1;csack,0,1,0;x_giftmt,5,2,0;x_giftmt,6,2,0;x_giftmt,8,2,0;x_giftmt,7,2,0;x_rudolph,5,3,0;xtree,4,3,0',eq:{sL:7,lit:1,sky:13,fx:0,awn:6,skin:5,sign:6,top:6,sR:8,mas:6,shape:6,floor:19,wall:28}},gift:{a:1797948660000,b:1798168560000,x:1.5,m:90}}};
 function fillLook(s,L){s.fur=L.fur.split(';').map(t=>{const a=t.split(',');return{k:a[0],x:+a[1],y:+a[2],d:a[3]|0}});const nd={};for(const o of s.fur.concat(s.fur2||[],s.fur3||[],s.fur4||[]))nd[o.k]=(nd[o.k]|0)+1;s.inv=s.inv||{};for(const n in nd)s.inv[n]=Math.max(s.inv[n]|0,nd[n]);
  s.room=Math.max(s.room|0,L.room);s.eq=s.eq||{};s.own=s.own||{};for(const q in L.eq){s.eq[q]=L.eq[q];const o=s.own[q]=s.own[q]||[0];if(!o.includes(L.eq[q]))o.push(L.eq[q])}
  const gp=(s.served|0)+Math.floor((s.bizCust|0)/4);if(L.gp>gp)s.bizCust=(s.bizCust|0)+(L.gp-gp)*4;delete s.upH}
 function fill(){const u=B.user(),F=u&&u.g&&FILL[u.uid];if(!F||!window.RCP)return false;/* 가게 화면에서만 */const s=J(ls('bpShopPubV1'));if(!s||!s.name||s.fix26)return false;const mx=(o,q)=>{for(const k in q)o[k]=Math.max(o[k]|0,q[k]);return o};
  if(F.min&&!((+s.coins||0)>=F.min))return false;/* 새로 시작한 다른 가게엔 안 넣기 */
  if(F.look){s.fix26=1;fillLook(s,F.look);s.gift26=F.gift;const m=J(ls('bpMedal'))||{};m.n=(m.n|0)+F.gift.m;m.t=(m.t|0)+F.gift.m;window.__noStore=true;ls('bpShopPubV1',JSON.stringify(s));ls('bpMedal',JSON.stringify(m));location.reload();return true}
  s.fix26=1;s.coins=Math.max(+s.coins||0,F.c);s.st=mx(s.st||{},F.st);delete s.su;s.up=mx(s.up||{},F.up);s.fu=[0,1,2,3,4,5].map(i=>Math.max((s.fu||[])[i]|0,F.fu));s.nf=Math.max(s.nf|0,F.nf);s.nfUse=s.nf;
  const c=s.cafe=s.cafe&&typeof s.cafe==='object'?s.cafe:{};c.on=1;c.dr=['ame','latte','van','choco','straw','matcha'];c.ing=mx(c.ing||{},Object.fromEntries(c.dr.map(k=>[k,F.ing])));c.bean=Math.max(c.bean|0,F.bean);c.set=1;s.pr=Object.assign({},F.pr);if(s.rt&&s.rt.v<F.rt)s.rt.v=F.rt;
  if(s.b2){s.b2.iv=[0,1,2].map(i=>Math.max((s.b2.iv||[])[i]|0,F.iv));s.b2.ex=Object.assign({},F.ex);s.b2.th=F.th;if(!s.b2.l){s.b2.z='mall';s.b2.l=1341}}
  /* 📖 명작·히든 전부 찾은 상태로. 모으기 보상은 이미 받은 메달에 들어 있으니 다시 주지 않게 */{const q=RCP.ensure(s);if(q){for(const t of RCP.MP.concat(RCP.HID))q.dex[t.n]=1;q.cm=Math.max(q.cm|0,9);q.ch=RCP.HID.map(t=>t.n)}}
  const m=J(ls('bpMedal'))||{};if((m.n|0)<F.m){m.t=(m.t|0)+F.m-(m.n|0);m.n=F.m}const q=J(ls('bungeoppang2Pub1'));if(q&&q.qp&&(q.qp.lv|0)<F.qlv){q.qp.lv=F.qlv;q.qp.xp=0}
  window.__noStore=true;ls('bpShopPubV1',JSON.stringify(s));ls('bpMedal',JSON.stringify(m));if(q)ls('bungeoppang2Pub1',JSON.stringify(q));setSt({note:'🩹 알바·카페·2호점·메달을 옛 기록대로 채웠어요. 불편하게 해서 죄송해요!'});location.reload();return true}
 /* 서버와 맞추기 (페이지 열 때 · 로그인한 뒤) */
 function sync(first){if(syncing)return first?syncing.then(()=>sync(true)):syncing;synced=false;const t0=Date.now();syncing=sync0(first).then(ok=>{synced=ok!==false;const e=st().err;if(synced&&e&&e<t0)setSt({err:0});noti()}).catch(()=>{synced=false}).finally(()=>{syncing=null});return syncing}
 async function sync0(first){if(!isG())return false;let doc=null;try{doc=await B.get()}catch(e){if(navigator.onLine!==false)setSt({err:Date.now()});return false}
  if(!doc){await upload(true,true);return}
  {const p0=st();if(p0.pr&&doc.r===p0.pr)setSt({r:p0.pr,h:p0.ph||p0.h,at:Date.now(),pr:null,ph:null})}
  const s=st();
  if(doc.r===s.r){if(dirty())await upload(false,true);return}
  /* 서버가 다른 기기에서 바뀜 */
  const local=sum(snap());
  if(!dirty()&&s.r){apply(doc);return false}
  if(!local.days&&!local.coins&&!local.runs){apply(doc);return false}
  /* 11/8 VOC: 앱·웹을 오가면 켤 때마다 물어봐서 불편 → 한쪽이 모든 면에서 같거나 앞서면 알아서 골라요.
     (켜자마자 쌓이는 자리 비움 수입 때문에 '이 기기도 바뀜'이 거의 항상 생겨요) 서로 다른 데서 따로 진행했을 때만 물어봐요 */
  if(!first){const R=sum(J(doc.d)||{}),F=['days','served','runs','mt','lv'],le=F.every(f=>(local[f]|0)<=(R[f]|0)),ge=F.every(f=>(local[f]|0)>=(R[f]|0));
   if(le){setSt({note:'☁️ 다른 기기에서 한 기록을 불러왔어요'});apply(doc);return false}
   if(ge){setSt({g:doc.g?1:0});await upload(true,true);return}}
  const k=await choose(doc,first?'이 구글 계정에 이미 저장된 기록이 있어요':'다른 기기에서 기록이 바뀌었어요');
  if(k==='c'){apply(doc);return false}else{/* 안 고른 서버 기록은 이 기기에 하나 남겨 둬요 */ls('bpMoveBak',JSON.stringify({t:Date.now(),cloud:1,k:J(doc.d)||{}}));setSt({g:doc.g?1:0});const ok=await upload(true,true);if(!ok)toast('☁️ 서버 기록과 차이가 너무 커서 이 기기 기록을 올리지 못했어요')}}
 async function link(){if(!canLogin()){toast('📱 앱을 새 버전으로 업데이트하면 로그인할 수 있어요 · 지금은 📦 기록 옮기기를 써 주세요');return}
  if(busy)return;busy=true;let how;try{how=await B.link()}catch(e){busy=false;const c=e&&e.code||'';
   if(c==='auth/popup-closed-by-user'||c==='auth/cancelled-popup-request')return;
   toast(c==='auth/popup-blocked'?'🔐 팝업이 막혔어요 · 브라우저에서 팝업을 허용해 주세요':'🔐 로그인하지 못했어요 ('+(c||'오류')+')');return}
  synced=false;busy=false;
  if(how==='linked'){let had=null;try{had=await B.get()}catch(e){}
   if(!had&&!st().g){/* 🎁 첫 로그인 선물 */if(window.MEDAL&&MEDAL.add)MEDAL.add(GIFT);else{const m=J(ls('bpMedal'))||{};m.n=(m.n|0)+GIFT;m.t=(m.t|0)+GIFT;ls('bpMedal',JSON.stringify(m))}setSt({g:1});if(window.JUICE&&JUICE.confetti)JUICE.confetti(80);toast('🔐 기록을 지켰어요! 🏅 메달 '+GIFT+'개 선물')}
   else toast('🔐 구글 계정에 연결했어요');
   setSt({r:null,h:null});await sync(true);render();noti();if(window.CLOUD.onChange)window.CLOUD.onChange();return}
  toast('🔐 이미 쓰던 구글 계정이에요 · 기록을 확인할게요');setSt({r:null,h:null});await sync(true);render();noti();if(window.CLOUD.onChange)window.CLOUD.onChange()}
 async function wipe(){const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:rgba(40,25,15,.55);z-index:99998;display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,sans-serif';
  o.innerHTML='<div style="background:#fff;border-radius:22px;max-width:400px;width:100%;padding:18px 16px;color:#4a3020;text-align:center;word-break:keep-all"><div style="font-size:20px;font-weight:700">🗑️ 계정을 지울까요?</div><p style="font-size:14px;line-height:1.6;color:#6a4a30">서버에 저장된 기록, 동네에 보이는 가게, 받은 좋아요·방명록, 이번 주 순위 기록을 지우고 구글 계정 연결을 끊어요. <b>되돌릴 수 없어요.</b><br>이 기기의 게임 기록은 남아요.</p><button data-k="y" style="width:100%;padding:12px;border:0;border-radius:14px;background:#ff8a7a;color:#fff;font-size:16px;font-weight:700">지울게요</button><button data-k="n" style="margin-top:8px;width:100%;padding:12px;border:0;border-radius:14px;background:#eee;font-size:16px">그만둘래요</button></div>';
  const k=await new Promise(r=>{o.onclick=e=>{const v=e.target&&e.target.dataset&&e.target.dataset.k;if(v){o.remove();r(v)}};document.body.appendChild(o)});
  if(k!=='y')return;try{await B.wipe();ls('bpCloud',null);ls('bpLoginAsk',String(Date.now()));toast('🗑️ 계정을 지웠어요 · 이 기기 기록은 그대로예요');render();noti();if(window.CLOUD.onChange)window.CLOUD.onChange()}
  catch(e){const c=e&&e.code||'';if(c==='auth/popup-closed-by-user'||c==='auth/cancelled-popup-request')return;toast('🗑️ 지우지 못했어요 ('+(c||'오류')+') · 문의 메일로 알려 주세요')}}
 /* 설정 칸 (#cloudBox) */
 function render(){const box=document.getElementById('cloudBox');if(!box)return;const u=B.user(),s=st();
  if(!canLogin()&&!isG()){box.innerHTML='<div style="font-size:13px;color:#8a6a50;margin:4px 0 8px">🔐 앱을 새 버전으로 업데이트하면 구글 로그인을 할 수 있어요 · 지금은 📦 기록 옮기기를 써 주세요</div>';return}
  if(!isG()){box.innerHTML='<button class="big sm" data-c="link" style="background:#d9f0ff">🔐 기록 지키기 (구글 로그인) · 🏅'+GIFT+'</button><div style="font-size:12.5px;color:#8a6a50;margin:-2px 0 8px">폰을 바꾸거나 앱을 지워도 기록이 돌아와요</div>'}
  else{const em=(u.email||'').replace(/^(.{2}).*(@.*)$/,'$1***$2'),at=s.at?new Date(s.at):null;
   box.innerHTML='<div style="font-size:13.5px;color:#4a6a30;margin:2px 0 6px">🔐 '+em+' 에 저장 중'+(at?' · ☁️ '+(Date.now()-at>864e5?(at.getMonth()+1)+'/'+at.getDate()+' ':'')+at.getHours()+':'+String(at.getMinutes()).padStart(2,'0'):'')+'</div><div class="throw" style="margin-bottom:8px"><button data-c="save">☁️ 지금 저장</button><button data-c="wipe">🗑️ 계정 지우기</button></div>'}
  box.onclick=async e=>{const c=e.target&&e.target.closest&&e.target.closest('[data-c]');if(!c)return;const k=c.dataset.c;
   if(k==='link')link();if(k==='save'){if(!synced)await sync(false);const ok=await upload(true);if(ok)toast('☁️ 저장했어요')}if(k==='wipe')wipe()}}
 /* 🔔 첫 화면 알림 줄: 'fail' 서버 저장이 1시간 넘게 안 됨 · 'login' 로그인 안 함(둘째 날 뒤) */
 const old=()=>{const s=J(ls('bpShopPubV1'))||{},dk=Math.floor((Date.now()+9*3600e3)/864e5);return!!s.name&&(s.d0?dk-s.d0>=2:(s.days|0)>=3)};
 const notice=()=>{if(isG()){const s=st();return s.err>0&&s.err>(s.at||0)&&Date.now()-(s.at||0)>36e5?'fail':''}return canLogin()&&old()?'login':''};
 let nLast=null;const noti=()=>{const n=notice();if(n!==nLast){nLast=n;try{window.dispatchEvent(new Event('cloud-notice'))}catch(e){}}};
 const ask=()=>{if(window.JUICE&&JUICE.ask)JUICE.ask('🔐 기록을 지켜 두세요','지금 가게는 이 폰에만 있어요. 구글 로그인을 해 두면 폰을 바꾸거나 지워져도 가게가 그대로 돌아와요. 처음 한 번 🏅 메달 '+GIFT+'개 선물!','나중에',()=>{},'🔐 지금 지키기 (🏅'+GIFT+')',()=>link())};
 window.CLOUD={off:false,isG,notice,ask,email:()=>(B.user()||{}).email||'',link,save:async()=>{if(!synced)await sync(false);return upload(true)},render,sync,onChange:null,GIFT};
 render();noti();
 {const n=st().note;if(n){setSt({note:null});setTimeout(()=>toast(n),1200)}}
 await sync(false);if(synced&&fill())return;
 /* 자동 저장: 1분마다 바뀐 게 있고 2분 지났으면 · 화면을 떠날 때 */
 setInterval(()=>{if(isG()&&!synced&&!syncing){sync(false);return}if(isG()&&Date.now()-lastUp>120000&&dirty())upload(false)},60000);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&isG()&&dirty())upload(false)});
 /* 💡 3일째부터 2주에 한 번: 기록 지키기 권유 (가게 화면). 예전엔 평생 한 번이라 매일 오는 분도 모르고 지나갔어요(12/26 행복 붕어빵) */
 if(canLogin()&&!isG()&&!(+ls('bpLoginAsk')>Date.now()-14*864e5)&&/shop/.test(location.pathname)){
  const s=J(ls('bpShopPubV1'))||{},dk=Math.floor((Date.now()+9*3600e3)/864e5),age=s.d0?dk-s.d0:99;
  if((s.d0&&age>=2)||(!s.d0&&(s.days|0)>=3)){let n=0;const iv=setInterval(()=>{if(++n>40){clearInterval(iv);return}
    const busyOv=[...document.querySelectorAll('.ov')].some(x=>x.offsetParent!==null&&x.id!=='hm');if(busyOv||document.hidden)return;clearInterval(iv);ls('bpLoginAsk',String(Date.now()));ask();
   },2000)}}
})();
