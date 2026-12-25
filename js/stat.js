/* 📊 운영자 통계용 접속 기록 (lb.js·net.js가 불러요, 혼자서는 아무것도 안 해요) */
/* 접속 기록: stats_days/{한국 날짜}/u/{uid}(하루 한 번), stats_new/{날짜}/u/{uid}(이 기기 첫 방문), stats_live/{uid}(5분마다) */
/* 🤖 12/25: 검색 로봇(구글 검사·네이버 등)은 세지 않아요. 12/24 밤 서치 콘솔 검사 때 로봇 4대가 '처음 온 사람'으로 잡혔어요 */
const BOT=/bot\/|bot;|adsbot|crawler|spider|slurp|inspectiontool|lighthouse|headlesschrome|yeti\/|daumoa|mediapartners|googleother/i.test(navigator.userAgent||'')||navigator.webdriver===true;
export function presence(db,login,F,page){if(BOT)return;const {doc,setDoc,serverTimestamp}=F,ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
 const day=()=>String(Math.floor((Date.now()+9*3600e3)/864e5));
 const beat=async()=>{if(document.hidden)return;try{const uid=await login(),d=day();
  /* f = 처음 온 날 → 운영자 통계에서 '다시 온 비율(리텐션)'을 개수 세기만으로 계산해요 */
  if(ls('bpSeen')!==d){let f=ls('bpFirst'),nw=false;if(!f){f=d;nw=true;ls('bpFirst',d)}
   await setDoc(doc(db,'stats_days',d,'u',uid),{p:page,t:serverTimestamp(),f:Number(f)|0});ls('bpSeen',d);if(nw)await setDoc(doc(db,'stats_new',d,'u',uid),{p:page,t:serverTimestamp()})}
  fgo();
  await setDoc(doc(db,'stats_live',uid),{p:page,t:serverTimestamp()})}catch(e){}};
 /* 🧭 12/2 첫날 길(퍼널): 게임이 FUNQ에 단계(c1~c5 챌린지 · s1~s6 가게 · v1 자랑 링크)를 넣으면, 12/2 이후 처음 온 기기만 단계마다 한 번
    stats_fun/{처음 온 날}/{단계}/{uid} = {t}. 처음 온 날(bpFirst)은 위 접속 기록이 정해요 → 그 전엔 기다렸다가 보냄 */
 /* 12/3 고침: 12/2 저녁에 온 기기 대부분의 단계가 안 남았어요 → 더 튼튼하게
    ① 보낼 단계를 폰에 적어 둠(bpFunQ) → 창을 일찍 닫아도 다음에 들어오면 보냄
    ② 한 번 막히면(응답 없음) 영원히 멈추던 잠금 → 20초 뒤 풀림
    ③ 단계를 한꺼번에 보내고, 이미 있는 단계(수정 금지 규칙)는 보낸 걸로 침
    ④ 첫 기록을 4초 → 1.5초 뒤에 (금방 나가는 사람도 남게) */
 const FD=20789,QK='bpFunQ';let fb=0;
 const pend=()=>{try{const a=JSON.parse(ls(QK)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
 async function fgo(){const q=window.FUNQ||[];
  if(q.length){const p=pend();while(q.length){const k=q.shift();if(/^[a-z][0-9]$/.test(k)&&!p.includes(k))p.push(k)}ls(QK,JSON.stringify(p.slice(-30)))}
  if(fb&&Date.now()-fb<20000)return;
  const f=ls('bpFirst');if(!f)return;if(Number(f)<FD){ls(QK,'[]');return}
  let done={};try{done=JSON.parse(ls('bpFun')||'{}')||{}}catch(e){}
  const todo=pend().filter(k=>!done[k]);if(!todo.length){ls(QK,'[]');return}
  fb=Date.now();
  try{const uid=await login();
   const r=await Promise.allSettled(todo.map(k=>setDoc(doc(db,'stats_fun',String(f),k,uid),{t:serverTimestamp()})));
   r.forEach((x,i)=>{if(x.status==='fulfilled'||(x.reason&&x.reason.code==='permission-denied'))done[todo[i]]=1});
   ls('bpFun',JSON.stringify(done));ls(QK,JSON.stringify(pend().filter(k=>!done[k])))}catch(e){}finally{fb=0}}
 window.FUNGO=fgo;
 setTimeout(beat,1500);setInterval(beat,5*60*1000)}
