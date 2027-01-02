/* 💌 붕어빵 편지 서버 쪽 (1/2). 규칙: docs/firestore-letter.rules.txt
   lbox/{b} {o 주인, n 이름, c 사장님 그림, on 받는 중, t} · key/k {k 비밀 열쇠} · own/{uid} {k 열쇠를 아는 다른 폰}
   m/{i} {n 보낸 이름, f 맛, t} · x/{i} {x 편지 글, r 보낸 사람 편지함} ← 설날 아침 7시 전에는 주인도 못 읽어요(서버가 막음)
   i = sha256(보낸 사람 번호 + b + 0·1·2) → 한 사람이 한 편지함에 세 통까지, 누가 보냈는지는 안 보여요
   개수: stats_fun/{오늘+70000}/{v0 친구가 엶 · v1 편지 보냄 · c1 바로 만든 편지함 · c2 편지 쓰고 만든 편지함 · c3 링크 보냄 · s1 설날에 엶} */
import {CFG} from './firebase-config.js';
const base='https://www.gstatic.com/firebasejs/10.8.0/',Z=70000,day=()=>Math.floor((Date.now()+9*3600e3)/864e5);
export const OPEN=Date.UTC(2027,1,6,22,0,0),END=Date.UTC(2027,1,14,0,0,0);/* 2027-02-07 07:00 · 2/14 09:00 한국 시각 */
let R=null,L=null;const con=()=>R||(R=(async()=>{const [{initializeApp,getApps,getApp},A,F]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);const app=getApps().some(a=>a.name==='[DEFAULT]')?getApp():initializeApp(CFG),auth=A.getAuth(app),db=F.getFirestore(app);await new Promise(r=>{const u=A.onAuthStateChanged(auth,()=>{u();r()})});return{A,F,auth,db}})().catch(e=>{R=null;throw e}));
const who=()=>{return L||(L=con().then(async c=>c.auth.currentUser?c.auth.currentUser.uid:(await c.A.signInAnonymously(c.auth)).user.uid).finally(()=>{L=null}))};
const rnd=n=>{const a='abcdefghijkmnpqrstuvwxyz23456789',u=crypto.getRandomValues(new Uint8Array(n));return[...u].map(x=>a[x%32]).join('')};
const hex=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(x=>x.toString(16).padStart(2,'0')).join('');
export async function put(k){try{const {F,db}=await con(),uid=await who();await F.setDoc(F.doc(db,'stats_fun',String(Z+day()),k,uid),{t:F.serverTimestamp()})}catch(e){}}
export async function box(b){const {F,db}=await con();await who();const s=await F.getDoc(F.doc(db,'lbox',b));return s.exists()?s.data():null}
/* 이 계정으로 만든 편지함 찾기 (폰 기록이 지워졌을 때) */
export async function mine(){const {F,db}=await con(),uid=await who();const g=await gid(uid),s=await F.getDocs(F.query(F.collection(db,'lbox'),F.where('o','==',uid),F.limit(5))),a=s.docs.map(d=>d.id);return a.length?{b:a.find(x=>x!==g)||g,g:a.includes(g)?g:null}:null}
/* 🏘️ 게임 이웃용 편지함 번호: 가게 번호로 정해져 있어서, 구경 온 이웃이 링크 없이 찾을 수 있어요 (주인이 '이웃에게도 받기'를 눌러야 생김) */
export const gid=async uid=>(await hex('lt'+uid)).slice(0,14);export const me=()=>who();
export async function make(n,c,b,k){const {F,db}=await con(),uid=await who();b=b||rnd(14);k=k||rnd(24);const w=F.writeBatch(db);w.set(F.doc(db,'lbox',b),{o:uid,n,c,on:true,t:F.serverTimestamp()});w.set(F.doc(db,'lbox',b,'key','k'),{k});await w.commit();return{b,k}}
/* 다른 폰에서: 열쇠를 알면 주인으로 */
export async function claim(b,k){const {F,db}=await con(),uid=await who();const d=await box(b);if(!d)return null;if(d.o!==uid)await F.setDoc(F.doc(db,'lbox',b,'own',uid),{k});return d}
export async function set(b,o){const {F,db}=await con();await who();await F.updateDoc(F.doc(db,'lbox',b),o)}
export async function list(b){const {F,db}=await con();await who();const s=await F.getDocs(F.query(F.collection(db,'lbox',b,'m'),F.orderBy('t','desc'),F.limit(200)));return s.docs.map(d=>{const x=d.data({serverTimestamps:'estimate'});return{i:d.id,n:String(x.n||''),f:x.f|0,t:x.t&&x.t.toMillis?x.t.toMillis():0}})}
export async function count(b){const {F,db}=await con();await who();return(await F.getCountFromServer(F.collection(db,'lbox',b,'m'))).data().count}
export async function read(b,i){const {F,db}=await con();await who();const s=await F.getDoc(F.doc(db,'lbox',b,'x',i));return s.exists()?s.data():null}
/* 보내기: 0·1·2 자리 중 빈 곳. 이미 있는 자리에는 서버가 못 쓰게 해요 */
export async function send(b,o,used){const {F,db}=await con(),uid=await who();let er=null;for(let j=0;j<3;j++){const i=await hex(uid+b+j);if(used&&used.includes(i))continue;const w=F.writeBatch(db),x={x:o.x};if(o.r)x.r=o.r;w.set(F.doc(db,'lbox',b,'m',i),{n:o.n,f:o.f,t:F.serverTimestamp()});w.set(F.doc(db,'lbox',b,'x',i),x);try{await w.commit();return i}catch(e){er=e;if(!e||e.code!=='permission-denied')throw e}}throw er||Object.assign(new Error('full'),{code:'full'})}
/* 편지 쓴 뒤에 내 편지함을 만들면, 보낸 편지에 내 편지함 번호를 붙여요 → 받은 사람이 설날에 답장할 수 있어요 */
export async function link(b,i,r){const {F,db}=await con();await who();await F.updateDoc(F.doc(db,'lbox',b,'x',i),{r})}
export async function del(b,i){const {F,db}=await con();await who();const w=F.writeBatch(db);w.delete(F.doc(db,'lbox',b,'m',i));w.delete(F.doc(db,'lbox',b,'x',i));await w.commit()}
