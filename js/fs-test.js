/* 🧪 테스트 서버(test.bungeoppang-shop.pages.dev 같은 미리보기 주소)에서만 쓰는 Firestore
   읽기(순위표·동네·가게 찾기)는 진짜 서버 그대로, 쓰기(점수·가게 올리기·클라우드 저장·통계)는 하지 않아요 → 실제 기록이 안 섞여요 */
export * from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
const skip=n=>{try{console.log('[🧪 테스트 서버] 서버 쓰기 건너뜀: '+n)}catch(e){}};
export const setDoc=async()=>{skip('setDoc')};
export const addDoc=async()=>{skip('addDoc');return{id:'test'}};
export const updateDoc=async()=>{skip('updateDoc')};
export const deleteDoc=async()=>{skip('deleteDoc')};
export const writeBatch=()=>{const b={set:()=>b,update:()=>b,delete:()=>b,commit:async()=>{skip('writeBatch')}};return b};
export const runTransaction=async()=>{skip('runTransaction')};
