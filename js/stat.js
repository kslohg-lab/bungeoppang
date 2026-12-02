/* 📊 운영자 통계용 접속 기록 (lb.js·net.js가 불러요, 혼자서는 아무것도 안 해요) */
/* 접속 기록: stats_days/{한국 날짜}/u/{uid}(하루 한 번), stats_new/{날짜}/u/{uid}(이 기기 첫 방문), stats_live/{uid}(5분마다) */
export function presence(db,login,F,page){const {doc,setDoc,serverTimestamp}=F,ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
 const day=()=>String(Math.floor((Date.now()+9*3600e3)/864e5));
 const beat=async()=>{if(document.hidden)return;try{const uid=await login(),d=day();
  /* f = 처음 온 날 → 운영자 통계에서 '다시 온 비율(리텐션)'을 개수 세기만으로 계산해요 */
  if(ls('bpSeen')!==d){let f=ls('bpFirst'),nw=false;if(!f){f=d;nw=true;ls('bpFirst',d)}
   await setDoc(doc(db,'stats_days',d,'u',uid),{p:page,t:serverTimestamp(),f:Number(f)|0});ls('bpSeen',d);if(nw)await setDoc(doc(db,'stats_new',d,'u',uid),{p:page,t:serverTimestamp()})}
  fgo();
  await setDoc(doc(db,'stats_live',uid),{p:page,t:serverTimestamp()})}catch(e){}};
 /* 🧭 12/2 첫날 길(퍼널): 게임이 FUNQ에 단계(c1~c5 챌린지 · s1~s6 가게 · v1 자랑 링크)를 넣으면, 12/2 이후 처음 온 기기만 단계마다 한 번
    stats_fun/{처음 온 날}/{단계}/{uid} = {t}. 처음 온 날(bpFirst)은 위 접속 기록이 정해요 → 그 전엔 기다렸다가 보냄 */
 const FD=20789;let fb=false;
 async function fgo(){if(fb)return;const q=window.FUNQ||[];if(!q.length)return;const f=ls('bpFirst');if(!f)return;if(Number(f)<FD){q.length=0;return}fb=true;
  try{const uid=await login();let done={};try{done=JSON.parse(ls('bpFun')||'{}')}catch(e){}
   while(q.length){const k=q.shift();if(!/^[a-z][0-9]$/.test(k)||done[k])continue;await setDoc(doc(db,'stats_fun',String(f),k,uid),{t:serverTimestamp()});done[k]=1;ls('bpFun',JSON.stringify(done))}}catch(e){}finally{fb=false}}
 window.FUNGO=fgo;
 setTimeout(beat,4000);setInterval(beat,5*60*1000)}
