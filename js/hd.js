/* 🔍 12/23 그림판을 폰 화면에 맞춰 선명하게: 예전엔 늘 450×800으로 그려서 폰에서 2배 넘게 늘어나 흐렸어요.
   좌표는 예전 그대로(450×800…) 쓰고 실제 픽셀만 R배. 느리면 2 → 1.5 → 1로 알아서 내려가고(기억했다가 7일 뒤 다시 시도), R=1이면 예전과 똑같아요.
   세로로 긴 폰은 set(높이)로 그림판도 길게 (shop.js fit) */
window.HD=(()=>{const cv=document.getElementById('cv'),cx=cv.getContext('2d'),K='bpHd',ST=[2,1.5,1];let R=0,H=800,cap=2,e=0,n=0,slow=0,last=0;
try{const o=JSON.parse(localStorage.getItem(K)||'null');if(o&&ST.includes(o.r)&&Date.now()-o.t<7*864e5)cap=o.r}catch(_){}
if((navigator.deviceMemory||4)<=2)cap=Math.min(cap,1.5);
const css=()=>{const w=cv.getBoundingClientRect().width||document.documentElement.clientWidth||450;return w/450*(window.devicePixelRatio||1)};
function set(h){if(h)H=h;const w=css(),r=Math.max(1,Math.min(cap,w>1.6?2:w>1.15?1.5:1)),pw=Math.round(450*r),ph=Math.round(H*r);
 if(cv.width===pw&&cv.height===ph&&R===r)return;R=r;cv.width=pw;cv.height=ph;cv.style.height=H+'px';cx.setTransform(R,0,0,R,0,0)}
/* 그린 장마다 부르기: 1초에 38장 아래가 3초쯤 이어지면 한 단계 낮춰요 (다른 창이 떠 쉬는 중·탭을 떠난 뒤는 안 세요) */
function tick(ts){const d=ts-last;last=ts;if(d>200||d<=0){n=0;slow=0;return}n++;e+=(d-e)*(n<20?.2:.05);if(n<60||R<=1)return;
 if(e>26)slow+=d;else slow=Math.max(0,slow-d);
 if(slow>3000){cap=ST[Math.min(2,ST.indexOf(cap)+1)];while(cap>=R&&cap>1)cap=ST[ST.indexOf(cap)+1];slow=0;n=0;try{localStorage.setItem(K,JSON.stringify({r:cap,t:Date.now()}))}catch(_){}set()}}
set(800);return{set,tick,get R(){return R},get H(){return H}}})();
