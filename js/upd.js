/* 🔄 12/22 VOC '반영 안 된 것 같아요': 앱을 뒤에 켜 둔 채 다시 열면 옛 버전 그대로였어요 → 새 버전이 나왔는지 스스로 확인해요.
   ver.json(항상 새로 받음)의 번호가 이 파일의 BPV와 다르면: 첫 화면에서 쉬는 중이면 바로 새로 열고, 아니면 위쪽에 '새 버전' 버튼만 띄워요.
   올릴 때마다 BPV·ver.json·challenge.js VER 세 곳을 같은 번호로 (같은 버전으로는 한 번만 새로 열어서 되풀이 안 됨) */
window.BPV='6.69.10';
(()=>{let nv=null,last=0,bar=null;
const free=()=>{try{const S=window.__shop,B=window.__bp2,sc=S?S.scr:B?B.scr:'';if(sc!=='home'&&sc!=='menu')return false;for(const e of document.querySelectorAll('.ov'))if(!['hm','qm','menu'].includes(e.id)&&getComputedStyle(e).display!=='none')return false;const r=document.getElementById('rcv');return!(r&&r.style.display==='block')}catch(e){return false}};
const go=()=>{try{dispatchEvent(new Event('bp-save'))}catch(e){}try{sessionStorage.setItem('bpUpd',nv)}catch(e){}location.reload()};
const tried=()=>{try{return sessionStorage.getItem('bpUpd')===nv}catch(e){return true}};
function show(){if(bar)return;bar=document.createElement('button');bar.id='updb';bar.textContent='✨ 새 버전이 나왔어요 · 눌러서 바꾸기';bar.style.cssText='position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 6px);transform:translateX(-50%);z-index:99;height:40px;padding:0 16px;border:0;border-radius:20px;background:#ffd23a;color:#4a3010;font:700 15px "Jua","Noto Sans KR",sans-serif;box-shadow:0 3px 0 #c89a10,0 6px 14px rgba(0,0,0,.3);white-space:nowrap';bar.onclick=go;document.body.appendChild(bar)}
const playing=()=>{const S=window.__shop,B=window.__bp2,sc=S?S.scr:B?B.scr:'';return sc==='game'||sc==='cafe'||sc==='tut'};
function act(back){if(!nv||nv===window.BPV)return;if(back&&free()&&!tried()){go();return}if(!playing())show();else setTimeout(()=>act(false),15000)}
function chk(back){if(document.hidden)return;if(nv&&nv!==window.BPV){act(back);return}if(Date.now()-last<60000)return;last=Date.now();
 fetch('ver.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&/^\d+(\.\d+)+$/.test(j.v)){nv=j.v;act(back)}}).catch(()=>{})}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>chk(true),600)});
setTimeout(()=>chk(true),4000);setInterval(()=>chk(false),5*60000);window.__upd={chk:b=>{last=0;chk(b)},free}})();
{const e=document.getElementById('sver');if(e)e.textContent='붕어빵 가게 v'+window.BPV}
