/* 가게 순위·구경 연결 (Firebase 익명 로그인 + Firestore). 챌린지와 같은 익명 사용자예요.
   shops/{uid}: 가게 모습 요약 + 꾸미기 점수(sc) + 좋아요 수(lk). 좋아요는 shops/{uid}/likes/{방문자} = {t, d 날짜}, 날짜가 바뀌면 덮어써서 하루 한 번.
   💌 방명록 스티커: shops/{uid}/notes/{방문자} = {s 스티커 번호, n·nk 남긴 사람 가게 이름·닉네임, d 날짜, t} (하루 한 번 덮어쓰기, 주인만 목록 보기) */
import {CFG} from './firebase-config.js';
import {presence} from './stat.js?v=4';
window.NET={off:true};
if(CFG&&CFG.apiKey&&CFG.projectId){window.NET={off:true,pending:true};
 (async()=>{
  const V='10.8.0',base='https://www.gstatic.com/firebasejs/'+V+'/';
  try{
   const [{initializeApp},{getAuth,signInAnonymously,onAuthStateChanged},F]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(window.BPTEST?'./fs-test.js':base+'firebase-firestore.js')]);
   const {getFirestore,doc,getDoc,setDoc,collection,query,orderBy,limit,getDocs,writeBatch,serverTimestamp,increment,where,Timestamp,getCountFromServer,getAggregateFromServer,sum}=F;
   /* 한국 시간 날짜 번호 (규칙과 같은 계산) */const day=()=>Math.floor((Date.now()+32400000)/86400000);
   const app=initializeApp(CFG),auth=getAuth(app),db=getFirestore(app);
   let authP=null;/* 구글로 로그인해 둔 사람이면 그 계정 그대로 (익명으로 새로 들어가면 안 돼요) */
   const ready=new Promise(r=>{const u=onAuthStateChanged(auth,x=>{u();r(x)})});
   const login=()=>authP||(authP=ready.then(u=>auth.currentUser?auth.currentUser.uid:signInAnonymously(auth).then(c=>c.user.uid)).catch(e=>{authP=null;throw e}));
   const cache=new Map();
   /* 🙈 숨김 목록 · ⏳ 무료 한도(resource-exhausted)에 걸렸는지 기억 */
   const hid=async()=>{try{if(window.HIDE)await window.HIDE.load()}catch(e){}return u=>!!(window.HIDE&&window.HIDE.has(u))};
   const RG=d=>Number.isInteger(d.rg)?d.rg:(Number.isInteger(d.rs)&&Number.isInteger(d.rs0)?Math.max(0,d.rs-d.rs0):null); /* 실제 성장: rg 없던 옛 저장도 rs·rs0로 계산 */
   /* 🚨 12/26 새 아이콘·새 기기에서 빈 가게로 시작한 직후 옛 기록이 들어오면 0 → 1,500만처럼 '이번 주에 오른 것'으로 잡혔어요(삼성붕어장인·맷돌붕어)
      → ① 같은 이름·닉네임이 둘이면 주 시작 점수(rs0)가 큰 쪽이 진짜 ② 주 시작 0점대인데 20만 넘게 올랐으면 옮겨 온 기록으로 보고 주간 순위에서 뺌 */
   const moved=d=>Number.isInteger(d.rs0)&&d.rs0<2000&&(RG(d)|0)>200000,nkOf=d=>String(d.n||'').trim()+'|'+String(d.nk||'').trim();
   const realOnly=(ds,bad)=>{const best=new Map();for(const x of ds){const d=x.data();if(bad(x.id)||!Number.isInteger(d.rs0))continue;const k=nkOf(d),b=best.get(k);if(!b||d.rs0>b.v)best.set(k,{id:x.id,v:d.rs0})}return x=>{const d=x.data();if(moved(d))return false;const b=best.get(nkOf(d));return!b||b.id===x.id||!Number.isInteger(d.rs0)}};
   const RS_WK=2969; /* 🏆 11/24: 사용자 '지금 바로 반영' → 이번 주(11/23~)부터 실제 점수 순위 */
   const full=e=>{if(e&&e.code==='resource-exhausted')N.full=Date.now();throw e};
   const N={off:false,uid:null,
    /* 저장 (11/8): 🛡️ 점수는 지난 저장 뒤 지난 시간만큼만 올려 보내요(규칙과 같은 계산, 조금 덜) · 📈 이번 주 성장 칸(gw<주>) 같이
       → 저장할 때마다 내 가게 문서를 한 번 읽어요. 돌려주는 값 = 실제로 올린 점수 */
    async save(d){const uid=await login();N.uid=uid;const r=doc(db,'shops',uid),o=await getDoc(r),wk=Math.floor((day()+3)/7);
     const body=Object.assign({},d,{ts:serverTimestamp(),w:wk});if(!Number.isInteger(body.rs))delete body.rs;
     /* 👑 12/12 등급 점수(gp): 규칙과 같은 한도 — 새 가게 6만 · 처음 보낼 때 20만 · 그 뒤엔 지난 저장 뒤 1초에 1점 + 2천(조금 덜) */N.gpPart=false;const gp0=Number.isInteger(body.gp)?body.gp:null;if(gp0==null)delete body.gp;
     if(!o.exists()){body.sc=Math.min(body.sc,60000);if(gp0!=null)body.gp=Math.min(gp0,60000);body.lk=0;body.s0=body.sc;body.wp=0;body.gwp=0;body.hi=body.sc;if(Number.isInteger(body.rs))body.rs0=body.rs}
     else{const x=o.data(),t0=x.ts&&x.ts.toMillis?x.ts.toMillis():Date.now(),el=Math.max(0,(Date.now()-t0)/1000-120);
      /* 🏔️ 11/14 주 시작 점수 = 지금까지 최고 점수 (떼었다 다시 놓기로 성장 부풀리기 막기) */const hi0=Number.isInteger(x.hi)?x.hi:(x.sc|0),s0=x.w===wk&&Number.isInteger(x.s0)?x.s0:hi0;
      /* 🛡️ 11/18 한도 = 옛 한도(지난 저장 뒤 시간) 또는 이번 주 한도(주 시작 점수 + 월요일 0시부터 1초에 2.2점 + 15만) 중 큰 쪽 (규칙은 2.4점) */
      const ws=((wk*7-3)*86400000-32400000),wel=Math.max(0,(Date.now()-ws)/1000-120);
      body.sc=Math.min(body.sc,Math.max((x.sc|0)+Math.min(150000,Math.floor(el*2.2)),s0+Math.floor(wel*2.2)+148000));body.lk=x.lk|0;N.myLk=x.lk|0;body.hi=Math.max(hi0,body.sc);body.s0=s0;if(gp0!=null)body.gp=Number.isInteger(x.gp)?Math.max(0,Math.min(gp0,x.gp+Math.floor(el)+1800)):Math.min(gp0,200000);
      /* 🏆 11/14 지난 주 성장 옮기기 (규칙이 그대로 옮기는지 확인해요) */if(x.w===wk){body.wp=x.wp|0;body.gwp=x.gwp|0}else{body.wp=x.w|0;body.gwp=x.gw|0}}
     /* 📊 11/22 실제 꾸미기 점수(rs, 한도·300만 자르기 전)와 그 주 시작 때 값(rs0) — 순위엔 아직 안 써요, 숫자 보기용 */if(o.exists()){if(Number.isInteger(body.rs)){const x=o.data();body.rs0=x.w===wk&&Number.isInteger(x.rs0)?x.rs0:Number.isInteger(x.rs)?x.rs:body.rs;const gp=x.w===wk?x.rgp:RG(x);if(Number.isInteger(gp))body.rgp=gp;else delete body.rgp}else delete body.rs0}
     /* 🏆 11/24 실제 이번 주 성장 rg = 실제 점수 − 주 시작 때 실제 점수 (줄었으면 0) · rgp = 지난 주 rg (2970주부터 순위에 써요) */if(Number.isInteger(body.rs)&&Number.isInteger(body.rs0))body.rg=Math.max(0,body.rs-body.rs0);else{delete body.rg;delete body.rgp}if(Number.isInteger(body.rs)&&body.rs>2000000000){body.rs=2000000000;if(body.rg!=null)body.rg=Math.max(0,body.rs-body.rs0)}
     /* 11/8 5.6.7: 주마다 칸 이름을 바꾸던 gw<주> → gw 한 칸 + w(주 번호) (규칙의 string()이 거절을 일으켜서) */body.gw=body.sc-body.s0;if(gp0!=null)N.gpPart=body.gp<gp0;await setDoc(r,body);cache.clear();return body.sc},
    async top(by){const k='top:'+by,c=cache.get(k);if(c&&Date.now()-c.t<600000)return c.v; /* 10분 */
     const wk=Math.floor((day()+3)/7),f=by==='lk'?'lk':by==='wk'?'gw':by==='gp'?'gp':'sc',REAL=wk>=RS_WK&&by!=='lk'&&by!=='gp',col=collection(db,'shops');
     /* 🏆 11/24 (2970주부터) 실제 점수로 순위: 이번 주 = rg(실제 성장), 전체 = rs(실제 점수). 실제 점수를 안 보내는 옛 앱은 gw·sc 그대로 */
     const H=await hid();const qs=[getDocs(query(col,orderBy(f,'desc'),limit(by==='wk'?80:40)))];if(REAL)qs.push(getDocs(query(col,orderBy(by==='wk'?'rg':'rs','desc'),limit(by==='wk'?80:40))));
     const sn=await Promise.all(qs).catch(full);const val=d=>by==='gp'?d.gp|0:by==='lk'?d.lk|0:by==='wk'?(REAL&&RG(d)!=null?RG(d):d.gw|0):(REAL&&Number.isInteger(d.rs)?d.rs:d.sc|0);
     const um=new Map();for(const s of sn)for(const x of s.docs)if(!um.has(x.id))um.set(x.id,x);const snap={docs:[...um.values()].sort((a,b)=>val(b.data())-val(a.data()))};
     /* 같은 가게 이름 + 같은 사장님 닉네임(같은 사람이 여러 기기에서 만든 가게)은 위쪽 하나만 */
     const okW=by==='wk'?realOnly(snap.docs,H):()=>true;const seen=new Set(),v=[];for(const x of snap.docs){const d=x.data(),k=String(d.n||'').trim()+'|'+String(d.nk||'').trim();if(H(x.id)||seen.has(k)||!okW(x))continue;seen.add(k);if(by==='wk'&&!(d.w===wk&&val(d)>0))continue;if(by==='gp'&&!(val(d)>0))continue;v.push({u:x.id,n:d.n,nk:d.nk,g:d.g,sc:by==='sc'?val(d):(REAL&&Number.isInteger(d.rs)?d.rs:d.sc),lk:d.lk|0,room:d.room,rt:d.rt|0,gp:d.gp|0,gw:by==='wk'?val(d):d[f]|0});if(v.length>=30)break}cache.set(k,{t:Date.now(),v});return v},
    /* 🏆 11/14 지난 주 꾸미기 성장 상위 30: 아직 이번 주에 저장 안 한 가게(w·gw) + 저장한 가게(wp·gwp) → 읽기 최대 160, 한 주에 한 번 */
    async lastWk(){const wk=Math.floor((day()+3)/7),W=wk-1,H=await hid(),col=collection(db,'shops');
     const REAL=W>=RS_WK,qs=[getDocs(query(col,orderBy('gw','desc'),limit(80))),getDocs(query(col,orderBy('gwp','desc'),limit(80)))];if(REAL)qs.push(getDocs(query(col,orderBy('rg','desc'),limit(80))),getDocs(query(col,orderBy('rgp','desc'),limit(80))));
     const sn=await Promise.all(qs).catch(full);const m=new Map();
     /* 🏆 11/24 2970주부터 지난 주 성장도 실제 성장(rg·rgp), 실제 점수 없는 옛 앱은 gw·gwp */
     const all=[].concat(...sn.map(s=>s.docs));/* 지난 주 값: 옮겨 온 기록이면 rgp가 거의 전체 점수 */for(const x of all){if(H(x.id)||m.has(x.id))continue;const d=x.data();if(d.w===W&&moved(d)||d.wp===W&&(d.rgp|0)>200000&&(d.rs0|0)-(d.rgp|0)<2000)continue;const cur=d.w===W,pre=d.wp===W;let v=0;if(REAL&&cur&&RG(d)!=null)v=RG(d);else if(REAL&&pre&&Number.isInteger(d.rgp)&&Number.isInteger(d.rs))v=d.rgp;else v=cur?d.gw|0:pre?d.gwp|0:0;if(v>0)m.set(x.id,{u:x.id,n:d.n,nk:d.nk,v})}
     const seen=new Set(),rows=[];for(const r of [...m.values()].sort((p,q)=>q.v-p.v)){const k=String(r.n||'').trim()+'|'+String(r.nk||'').trim();if(seen.has(k))continue;seen.add(k);rows.push(r);if(rows.length>=30)break}
     return{W,rows}},
    /* 🐟 붕어빵 동네 후보: 비슷한 가게(위·아래 12씩) + 큰 가게(내 점수 3배 이상 8) + 상위권 8 → 최대 읽기 40, 하루 한 번 */
    async pool(sc,me){const uid=await login().catch(()=>null),col=collection(db,'shops'),big=Math.max(sc*3,sc+5000),H=await hid();
     const [a,b,c,d]=await Promise.all([getDocs(query(col,where('sc','>',sc),orderBy('sc','asc'),limit(20))),getDocs(query(col,where('sc','<=',sc),orderBy('sc','desc'),limit(20))),
      getDocs(query(col,where('sc','>=',big),orderBy('sc','asc'),limit(10))),getDocs(query(col,orderBy('sc','desc'),limit(10)))]).catch(full);
     const seen=new Set(me?[me]:[]),o=[],add=(ds,top)=>{for(const x of ds){const v=x.data(),k=String(v.n||'').trim()+'|'+String(v.nk||'').trim();if(H(x.id))continue;if(x.id===uid||seen.has(k)){if(top){const f=o.find(r=>r.u===x.id);if(f)f.top=1}continue}seen.add(k);o.push({u:x.id,n:v.n,nk:v.nk,g:v.g|0,sc:v.sc|0,room:v.room|0,eq:v.eq||{},rt:v.rt|0,top:top?1:0})}};
     add(d.docs,1);add(a.docs);add(b.docs);add(c.docs);return o},
    /* 🎁 11/22 친구 초대: 초대받은 쪽이 3일째에 한 번 남김 · 초대한 쪽은 나를 고른 문서 목록 */
    async invDone(by){const me=await login();N.uid=me;if(!by||by===me)return false;const r=doc(db,'invites',me),o=await getDoc(r);if(o.exists())return true;await setDoc(r,{by,t:serverTimestamp(),d:day()});return true},
    async invList(){const me=await login();N.uid=me;const q=await getDocs(query(collection(db,'invites'),where('by','==',me),limit(20))).catch(full);return q.docs.map(x=>x.id)},
    /* 🔍 12/1 가게 찾기: 사장님 닉네임·가게 이름 앞글자로 (각 최대 10개 → 읽기 최대 20). 같은 글자로 딱 맞는 가게 먼저, 그다음 최근에 들어온 가게 */
    async find(q){q=String(q||'').trim().slice(0,12);if(!q)return[];const col=collection(db,'shops'),H=await hid(),hi=q+'\uf8ff';
     const sn=await Promise.all([getDocs(query(col,where('nk','>=',q),where('nk','<=',hi),orderBy('nk'),limit(10))),getDocs(query(col,where('n','>=',q),where('n','<=',hi),orderBy('n'),limit(10)))]).catch(full);
     const m=new Map();for(const x of [...sn[0].docs,...sn[1].docs]){if(H(x.id)||m.has(x.id))continue;const d=x.data();m.set(x.id,{u:x.id,n:String(d.n||''),nk:String(d.nk||''),g:d.g|0,room:d.room|0,rt:d.rt|0,sc:Number.isInteger(d.rs)?d.rs:d.sc|0,ts:d.ts&&d.ts.toMillis?d.ts.toMillis():0})}
     const ex=r=>r.nk===q||r.n===q?0:1,seen=new Set();/* 같은 사람이 여러 기기에서 만든 가게(같은 이름+닉네임)는 최근 것 하나만 */return[...m.values()].sort((a,b)=>ex(a)-ex(b)||b.ts-a.ts).filter(r=>{const k=r.n.trim()+'|'+r.nk.trim();if(seen.has(k))return false;seen.add(k);return true}).slice(0,10)},
    /* 🪧 12/22 같은 가게 이름이 있는지 (띄어쓰기 뺀 것도, 읽기 최대 6) */
    async nameTaken(n){const me=await login().catch(()=>null);N.uid=me||N.uid;const col=collection(db,'shops'),L=[...new Set([n,n.replace(/\s+/g,'')])],sn=await Promise.all(L.map(q=>getDocs(query(col,where('n','==',q),limit(3)))));return sn.some(s=>s.docs.some(x=>x.id!==me))},
    /* 📍 12/1 가게 위치: 본점(lotOf)·2호점(lotB)이 가리키는 칸에 지금도 그 사람이 있는지 확인 (읽기 최대 4) */
    async locate(u){const ps=await Promise.all([getDoc(doc(db,'lotOf',u)),getDoc(doc(db,'lotB',u))]).catch(full),out=[];
     for(const b of [0,1]){const s=ps[b];if(!s.exists())continue;const l=String(s.data().l||'');if(!/^[0-9]{4,6}$/.test(l))continue;const o=await getDoc(doc(db,'lots',l)).catch(()=>null);if(!o||!o.exists())continue;const v=o.data();if(v.u!==u||!!v.b!==!!b)continue;out.push({l:+l,tw:(v.tw|0)||Math.floor(+l/1000),z:String(v.z||''),b,t:v.t&&v.t.toMillis?v.t.toMillis():0})}return out},
    async get(uid){const s=await getDoc(doc(db,'shops',uid)).catch(full);return s.exists()?s.data():null},
    async liked(uid){const me=await login();N.uid=me;const s=await getDoc(doc(db,'shops',uid,'likes',me));return s.exists()&&s.data().d===day()},
    async like(uid){const me=await login();N.uid=me;if(me===uid)return false;const b=writeBatch(db);
     b.set(doc(db,'shops',uid,'likes',me),{t:serverTimestamp(),d:day()});b.update(doc(db,'shops',uid),{lk:increment(1)});await b.commit();cache.clear();return true},
    /* 💌 오늘 이 가게에 남긴 스티커 (없으면 -1) */
    async noteMine(uid){const me=await login();N.uid=me;const s=await getDoc(doc(db,'shops',uid,'notes',me));if(!s.exists())return -1;const v=s.data();return v.d===day()?v.s|0:-1},
    async note(uid,st){const me=await login();N.uid=me;if(me===uid)return false;const my=await getDoc(doc(db,'shops',me));if(!my.exists())throw new Error('noshop');const m=my.data();
     await setDoc(doc(db,'shops',uid,'notes',me),{s:st|0,n:m.n,nk:m.nk||'',d:day(),t:serverTimestamp()});return true},
    /* 내 가게 방명록: 최근 20개 · 새 것 개수(since 이후, 최대 9) */
    async notes(){const me=await login();N.uid=me;const q=await getDocs(query(collection(db,'shops',me,'notes'),orderBy('t','desc'),limit(20))).catch(full);return q.docs.map(x=>{const v=x.data();return{u:x.id,s:v.s|0,n:v.n||'',nk:v.nk||'',t:v.t&&v.t.toMillis?v.t.toMillis():0}})},
    /* 새 것 세기: 최근 20개를 받아 폰에서 비교 (서버 시간 비교는 1ms보다 잘게 저장돼 어긋날 수 있어서) */
    async newNotes(since){const me=await login();N.uid=me;const q=await getDocs(query(collection(db,'shops',me,'notes'),orderBy('t','desc'),limit(20)));N.noteFrom=q.docs.map(x=>{const t=x.data().t;return{u:x.id,t:t&&t.toMillis?Math.floor(t.toMillis()):0}});return q.docs.filter(x=>{const t=x.data().t;return t&&t.toMillis&&Math.floor(t.toMillis())>since}).length},
    /* 🚩 신고 (가게 구경): r 0 이름 · 1 점수 · 2 기타. 한 사람이 한 대상에 한 번 */
    async report(u,r){const me=await login();N.uid=me;if(me===u)return false;await setDoc(doc(db,'reports',me+'_'+u),{u,r:r|0,k:'s',t:serverTimestamp()});return true},
    /* 🗺️ 11/17 동네 지도 칸 (규칙 lots·lotOf): 전체 칸 읽기(최대 약 140) · 칸 잡기(예전 칸 지우기 + 새 칸 + 내 칸 표시를 한 묶음) · 내 칸 모습·시간 새로 */
    /* 🏘️ 11/18 마을: 칸 번호 = 마을×1000 + 칸, tw = 마을 번호, z = 상권. lots(t) = 그 마을 칸만(최대 약 234) · lotCount(t) = 그 마을 골목에 잡힌 칸 수(읽기 1) */
    /* 🏗️ 12/27 함께 키우는 마을: 모든 가게가 도와준 판 수(eq.tw) 합계. 한 가게가 이상한 큰 값을 보내면 셈에서 뺌(4천 판 초과) */
    async townSum(){const s=await getAggregateFromServer(query(collection(db,'shops'),where('eq.tw','>',0),where('eq.tw','<=',4000)),{s:sum('eq.tw')}).catch(full);return Math.max(0,Math.floor(s.data().s||0))},
    async lotCount(t){const s=await getCountFromServer(query(collection(db,'lots'),where('tw','==',t|0),where('z','==','alley'))).catch(full);return s.data().count|0},
    async lots(t){const s=await getDocs(query(collection(db,'lots'),where('tw','==',t|0))).catch(full);return s.docs.map(x=>{const v=x.data();return{l:+x.id,tw:v.tw|0,z:v.z,u:v.u,n:v.n,nk:v.nk,g:v.g|0,room:v.room|0,sk:v.sk|0,aw:v.aw|0,sg:v.sg|0,fx:v.fx|0,r5:v.r5|0,rt:v.rt|0,b:v.b|0,th:v.th|0,lv:v.lv|0,mk:typeof v.mk==='string'?v.mk:'',t:v.t&&v.t.toMillis?v.t.toMillis():0}})},
    async lotMove(nl,ol,look){const me=await login();N.uid=me;const b=writeBatch(db);/* 폰 기록과 상관없이 서버에 적힌 내 예전 칸(lotOf)도 확인해서 지워요 (한 사람 한 칸 규칙) */const p=await getDoc(doc(db,'lotOf',me)),olds=new Set([ol,p.exists()?p.data().l:null].filter(x=>x!=null).map(String));olds.delete(String(nl));for(const k of olds){const o=await getDoc(doc(db,'lots',k));if(o.exists()&&o.data().u===me)b.delete(doc(db,'lots',k))}
     b.set(doc(db,'lots',String(nl)),Object.assign({},look,{u:me,t:serverTimestamp()}));b.set(doc(db,'lotOf',me),{l:String(nl),t:serverTimestamp()});await b.commit();return true},
    /* 🏪 11/26 2호점 칸: lotB/{uid} 가 2호점 칸을 가리켜요 (본점 칸 lotOf와 따로, 한 사람 2호점 한 칸) */
    async lotMoveB(nl,ol,look){const me=await login();N.uid=me;const b=writeBatch(db);const p=await getDoc(doc(db,'lotB',me)),olds=new Set([ol,p.exists()?p.data().l:null].filter(x=>x!=null).map(String));olds.delete(String(nl));for(const k of olds){const o=await getDoc(doc(db,'lots',k));if(o.exists()&&o.data().u===me&&o.data().b)b.delete(doc(db,'lots',k))}
     b.set(doc(db,'lots',String(nl)),Object.assign({},look,{u:me,b:2,t:serverTimestamp()}));b.set(doc(db,'lotB',me),{l:String(nl),t:serverTimestamp()});await b.commit();return true},
    async lotSync(l,look){const me=await login();N.uid=me;await setDoc(doc(db,'lots',String(l)),Object.assign({},look,{u:me,t:serverTimestamp()}));return true},
    bust(){cache.clear()}};
   presence(db,login,F,'s');
   window.NET=N;login().then(u=>{N.uid=u;window.dispatchEvent(new Event('net-ready'))}).catch(e=>console.warn('NET login',e&&e.code||e));
  }catch(e){console.warn('NET init',e);window.NET={off:true}}
 })();
}
