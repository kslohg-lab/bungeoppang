/* 📊 붕어빵 뒤집기: 그날 몇 명이 했는지 개수만 (stats_fun/{오늘+50000}/{v0 링크로 온 판 · v1 챌린지에서 온 판 · c0 자랑 · s0 가게로}/{익명 번호} = {t}). 가게와 같은 익명 계정이라 새 규칙은 없어요 */
import {CFG} from './firebase-config.js';
const base='https://www.gstatic.com/firebasejs/10.8.0/';
const R=(async()=>{const [{initializeApp},{getAuth,signInAnonymously,onAuthStateChanged},F]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
 const app=initializeApp(CFG),auth=getAuth(app),db=F.getFirestore(app);await new Promise(r=>{const u=onAuthStateChanged(auth,()=>{u();r()})});const uid=auth.currentUser?auth.currentUser.uid:(await signInAnonymously(auth)).user.uid;return{F,db,uid}})();
export async function put(k){const {F,db,uid}=await R,d=String(50000+Math.floor((Date.now()+9*3600e3)/864e5));/* 가게 첫날 통계(20xxx)와 안 섞이게 날짜 번호 + 50000 (12/31 = 70818) */try{await F.setDoc(F.doc(db,'stats_fun',d,k,uid),{t:F.serverTimestamp()})}catch(e){}}
