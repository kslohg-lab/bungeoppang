/* 📊🏆 붕어빵 뒤집기 서버 쪽: 몇 명이 했는지 개수 + 이번 주 순위. 가게와 같은 계정, 새 규칙 없음
   개수: stats_fun/{오늘+50000}/{v0 링크로 온 판 · v1 챌린지에서 온 판 · c0 자랑 · s0 가게로}/{번호} = {t} (가게 첫날 통계 20xxx와 안 섞이게 +50000, 12/31 = 70818)
   순위: weeks/{주+50000}/quick/{번호} = {w,n,sc,lv:0,t:60,v,ts} (무한 굽기 순위와 같은 모양·같은 규칙: 이번 주만, 더 높을 때만. 주 번호 +50000이라 안 섞임) */
import {CFG} from './firebase-config.js';
const base='https://www.gstatic.com/firebasejs/10.8.0/',Z=50000,MAX=3000,day=()=>Math.floor((Date.now()+9*3600e3)/864e5);
export const week=()=>Math.floor((day()+3)/7);
let R=null,L=null;const con=()=>R||(R=(async()=>{const [{initializeApp},A,F]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);const app=initializeApp(CFG),auth=A.getAuth(app),db=F.getFirestore(app);await new Promise(r=>{const u=A.onAuthStateChanged(auth,()=>{u();r()})});return{A,F,auth,db}})().catch(e=>{R=null;throw e}));
const who=()=>L||(L=con().then(async c=>c.auth.currentUser?c.auth.currentUser.uid:(await c.A.signInAnonymously(c.auth)).user.uid).catch(e=>{L=null;throw e}));
export async function put(k){try{const {F,db}=await con(),uid=await who();await F.setDoc(F.doc(db,'stats_fun',String(Z+day()),k,uid),{t:F.serverTimestamp()})}catch(e){}}
const col=(F,db,w)=>F.collection(db,'weeks',String(Z+w),'quick');
export async function submit(n,sc){const {F,db}=await con(),uid=await who(),w=week();try{await F.setDoc(F.doc(col(F,db,w),uid),{w,n,sc,lv:0,t:60,v:1,ts:F.serverTimestamp()});return true}catch(e){return e&&e.code==='permission-denied'?'low':false}}
/* 나보다 높은 사람 수 + 1 */
export async function rank(sc){const {F,db}=await con(),w=week(),c=col(F,db,w);const [a,b]=await Promise.all([F.getCountFromServer(F.query(c,F.where('sc','>',sc))),F.getCountFromServer(c)]);return{r:a.data().count+1,n:b.data().count}}
export async function top(){const {F,db,auth}=await con();try{if(window.HIDE)await HIDE.load()}catch(e){}const s=await F.getDocs(F.query(col(F,db,week()),F.orderBy('sc','desc'),F.limit(50))),me=auth.currentUser&&auth.currentUser.uid,seen=new Set(),o=[];
 for(const d of s.docs){const x=d.data(),n=String(x.n||'').trim();if(!n||x.sc>MAX||window.HIDE&&HIDE.has(d.id)||seen.has(n))continue;seen.add(n);o.push({n,sc:x.sc,me:d.id===me});if(o.length>=30)break}return o}
