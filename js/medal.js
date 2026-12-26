/* 💾 12/26 기록 적기: 폰 저장 칸이 꽉 차면 예전엔 아무 말 없이 저장이 안 됐어요 → 다시 받을 수 있는 것(동네 지도·손님 사진)부터 비우고 다시 적고, 그래도 안 되면 SAFESET.bad로 화면에 알려요 */
window.SAFESET=(k,v)=>{const put=()=>{localStorage.setItem(k,v);window.SAFESET.bad=0;return true};
 try{return put()}catch(e){}
 try{const L=[];for(let i=0;i<localStorage.length;i++){const n=localStorage.key(i);if(/^(bpLots|bpTown|bpStreet|dayPhoto)/.test(n))L.push(n)}for(const n of L.concat('bpVgPh')){localStorage.removeItem(n);try{return put()}catch(e){}}}catch(e){}
 if(!window.SAFESET.bad)window.SAFESET.bad=Date.now();try{window.dispatchEvent(new Event('save-bad'))}catch(e){}return false};
/* ===== 🏅 메달: 챌린지에서 모으고, 가게 '메달 스킨'에만 써요 — 챌린지·가게 공용 =====
   저장: localStorage bpMedal = {n:가진 메달, w:{주번호:[받은 단계…]}, t:모은 합계}
   참여 보상(이번 주 판, 2966주=11/2부터): 10·20·30·40단계 +5 · 50단계 +10 · 60단계(완주) +20 → 한 주 최대 50
   (등수 보상은 11/9부터, 숨김 목록과 함께) */
const MEDAL=(()=>{
const KEY='bpMedal',WK=2966,MS=[[10,5],[20,5],[30,5],[40,5],[50,10],[60,20]],MS6=[[10,5],[20,10],[30,15],[40,20],[50,10]],WK6=2967,MS7=[[6,5],[12,10],[18,15],[24,20],[30,10]],WK7=2974/* 12/28부터 30단계: 한 주 최대 60 그대로 */,msOf=w=>(w|0)>=WK7?MS7:(w|0)>=WK6?MS6:MS; /* 2967주(11/9)부터 50단계(11/8 사용자 A안: 50단계 완주 +10 더 → 한 주 최대 60): 10 +5 · 20 +10 · 30 +15 · 40 완주 +20 (한 주 최대 50 그대로) */
const load=()=>{let v=null;try{v=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!v||typeof v!=='object')v={};v.n=v.n|0;v.t=v.t|0;if(!v.w||typeof v.w!=='object')v.w={};return v};
const save=v=>{SAFESET(KEY,JSON.stringify(v))};
/* 지난 주 기록은 4주만 남겨요 */
function trim(v,wid){for(const k in v.w)if(+k<wid-4)delete v.w[k]}
/* 이번 주 도달 단계로 받을 수 있는 메달을 받아요 → [{st,n}] */
function claim(wid,stage){wid=wid|0;stage=stage|0;if(wid<WK||stage<10)return[];const v=load(),got=v.w[wid]||[],out=[];
 for(const [st,n] of msOf(wid))if(stage>=st&&!got.includes(st)){got.push(st);v.n+=n;v.t+=n;out.push({st,n})}
 if(out.length){v.w[wid]=got;trim(v,wid);save(v)}return out}
/* 다음 목표: {st,n} 또는 null */
function next(wid,stage){const got=(load().w[wid|0])||[];for(const [st,n] of msOf(wid))if(stage<st&&!got.includes(st))return{st,n};return null}
/* 🏆 지난 주 등수 보상: 1위 50 · 2~3위 30 · 4~10위 20 · 11~30위 10 · 31위부터 참가상 5 (주마다 한 번, 2965주부터) */
const RK=r=>!(r>=1)?0:r===1?50:r<=3?30:r<=10?20:r<=30?10:5;
/* ⚡ 12/13 단판 등수 보상(사용자 '보상은 다음 주부터' → 2972주=12/14~ 판부터, 표는 50단계와 같아요): v.qr */
const QRWK=2972,rankPaidQ=w=>{const v=load();return!!(v.qr&&v.qr[w])};
function payRankQ(w,rank){const v=load();if(!v.qr||typeof v.qr!=='object')v.qr={};if(v.qr[w])return 0;const n=RK(rank);v.qr[w]=rank||-1;for(const k in v.qr)if(+k<w-8)delete v.qr[k];if(n){v.n+=n;v.t+=n}save(v);return n}
const rankPaid=w=>{const v=load();return!!(v.r&&v.r[w])};
function payRank(w,rank){const v=load();if(!v.r||typeof v.r!=='object')v.r={};if(v.r[w])return 0;const n=RK(rank);v.r[w]=rank||-1;for(const k in v.r)if(+k<w-8)delete v.r[k];if(n){v.n+=n;v.t+=n}save(v);return n}
/* 출석 선물 등으로 메달 받기 (합계 t에도 더해요) */
function add(n){n|=0;if(n<=0)return;const v=load();v.n+=n;v.t+=n;save(v)}
function spend(n){const v=load();if(v.n<n)return false;v.n-=n;save(v);return true}
return{get:()=>load(),claim,next,spend,add,MS,msOf,WK,RWK:2965,RK,rankPaid,payRank,QRWK,rankPaidQ,payRankQ}})();
window.MEDAL=MEDAL;
