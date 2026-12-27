/* 📊 골목 손수레에서 시작한 분의 접속·첫날 길 기록 (12/27). 순위표(lb.js)와 같은 익명 계정, 적는 것도 같은 칸뿐이에요 */
import {CFG} from './firebase-config.js';
import {presence} from './stat.js?v=4';
if(CFG&&CFG.apiKey&&CFG.projectId)(async()=>{try{const base='https://www.gstatic.com/firebasejs/10.8.0/';
 const [{initializeApp},{getAuth,signInAnonymously,onAuthStateChanged},{getFirestore,doc,setDoc,serverTimestamp}]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(window.BPTEST?'./fs-test.js':base+'firebase-firestore.js')]);
 const app=initializeApp(CFG),auth=getAuth(app),db=getFirestore(app);let P=null;
 const ready=new Promise(r=>{const u=onAuthStateChanged(auth,x=>{u();r(x)})});
 const login=()=>P||(P=ready.then(()=>auth.currentUser?auth.currentUser.uid:signInAnonymously(auth).then(c=>c.user.uid)).catch(e=>{P=null;throw e}));
 presence(db,login,{doc,setDoc,serverTimestamp},'c')}catch(e){console.warn('gmstat',e&&e.code||e)}})();
