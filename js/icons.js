/* ===== 🎨 그림 아이콘 (12/3 사용자: '이모지 떡칠 → 퀄리티가 1순위') — 챌린지·가게 공용 =====
   빙에서 만든 그림(img/fl·ig·ui)으로 이모지를 바꿔요.
   · 화면 글(버튼·제목·목록)에 들어간 이모지 → 저절로 <img class="ei">로 바뀜 (MutationObserver)
   · 게임 그림(캔버스) → art.js의 spr()가 ICON.img(e)를 써요
   · 레시피 재료는 다른 곳과 안 겹치게 '이모지+ZWJ(‍)' 열쇠를 써요 (예: 🥛 우유 ≠ 🥛‍ 크림치즈)
   그림이 없는 이모지는 그대로 둬요. */
window.ICON=(()=>{
const V='?v=10',Z='‍';
const M={'🫘':'fl/bean','🍮':'fl/custard','🧀':'fl/cheese','🍠':'fl/potato','🍫':'fl/choco','🌟':'fl/star','⭐':'fl/star',
 '🪙':'ui/coin','🏅':'ui/medal','🎫':'ui/ticket','🏆':'ui/trophy',
 '🎨':'ui/palette','💼':'ui/case','🧪':'ui/flask','📖':'ui/book','⚙️':'ui/gear','⚙':'ui/gear','🔥':'ui/fire',
 '🎁':'ui/gift','🏪':'ui/shop','🏠':'ui/house','🏘️':'ui/town','🏘':'ui/town','✨':'ui/sparkle','📅':'ui/cal',
 '🐟':'ui/fish','☕':'ui/coffee','💰':'ui/bag','🔒':'ui/lock','👑':'ui/crown','💌':'ui/letter',
 '🎉':'ui/party','🪄':'ui/wand','🎲':'ui/dice','✅':'ui/check','🐾':'ui/paw','📍':'ui/pin','📦':'ui/box','🧾':'ui/receipt',
 /* 12/4 2차 */
 '🙋':'ui/hand','👥':'ui/people','🏢':'ui/bldg','🏮':'ui/lantern','🌳':'ui/tree','🎄':'ui/xtree','🧑‍🍳':'ui/staff','👩‍🍳':'ui/staff','🧑‍💼':'ui/apron',
 '❤️':'ui/heart','❤':'ui/heart','💖':'ui/pheart','💗':'ui/pheart','💕':'ui/pheart','🌸':'ui/sakura','🚩':'ui/flag','🚌':'ui/bus','👍':'ui/good',
 '🔄':'ui/refresh','🔁':'ui/refresh','🌙':'ui/moon','📐':'ui/ruler','💸':'ui/fly','🔐':'ui/lockkey','🔑':'ui/lockkey','🪑':'ui/chair',
 '📤':'ui/plane','🗺️':'ui/map','🗺':'ui/map','⚠️':'ui/warn','⚠':'ui/warn','❄️':'ui/snow','⏰':'ui/clock','☀️':'ui/sun','☀':'ui/sun','🌧️':'ui/rain','🌧':'ui/rain','⏱️':'ui/stopw','⏱':'ui/stopw','⌛':'ui/hglass','⏳':'ui/hglass','⛲':'ui/fountain','⛄':'ui/snowman','☃️':'ui/snowman','☃':'ui/snowman','🌲':'ui/pine','🌷':'ui/tulip','🌼':'ui/daisy','🎠':'ui/carousel','🚗':'ui/car','🚕':'ui/taxi','🚙':'ui/suv','🚚':'ui/truck','🛵':'ui/scooter','🎪':'ui/tent','🍢':'ui/oden','🍭':'ui/lolli','🍩':'ui/donut','🌿':'ui/herb','🛋️':'ui/sofa','🛋':'ui/sofa','🍽️':'ui/dish','🍽':'ui/dish','🧊':'ui/ice','🪵':'ui/log','🧹':'ui/broom','🔮':'ui/crystal','🌈':'ui/rainbow','🍁':'ui/maple','🍂':'ui/maple','🛡️':'ui/shield','🛡':'ui/shield','🚧':'ui/barrier','🃏':'ui/card','🎵':'ui/note','🎶':'ui/note','🥇':'ui/gold','🥈':'ui/silver','🥉':'ui/bronze','💎':'ui/gem','🏰':'ui/castle','📺':'ui/tv','🎀':'ui/ribbon','📝':'ui/chalk','💜':'ui/neon','🎏':'ui/koi','🎈':'ui/balloon','🎆':'ui/firework','🎇':'ui/firework','🚲':'ui/bike','🗼':'ui/tower','🎡':'ui/fwheel','🏛️':'ui/column','🏛':'ui/column','🪨':'ui/rock','🌱':'ui/sprout','🪴':'fu/plant','💪':'ui/arm','🏳️':'ui/wflag','🏳':'ui/wflag','⚖️':'ui/scale','⚖':'ui/scale','🧰':'ui/toolbox','🎯':'ui/target','💥':'ui/boom','🤖':'ui/robot','👆':'ui/point','☝️':'ui/point','☝':'ui/point','➡️':'ui/arrow','➡':'ui/arrow','📢':'ui/mega','📣':'ui/mega','💬':'ui/talk','📈':'ui/chart','🐣':'ui/chick','🐥':'ui/chick','🧸':'ui/teddy','🧺':'ui/basket','🍰':'ui/cake','🧁':'ui/cupcake','🥐':'ui/croissant','📸':'ui/camera','📷':'ui/camera','🏷️':'ui/tag','🏷':'ui/tag','🛍️':'ui/bags','🛍':'ui/bags','🔗':'ui/link','🖼️':'ui/pframe','🖼':'ui/pframe','🏖️':'ui/beach','🏖':'ui/beach','⛱️':'ui/beach','⛱':'ui/beach','🌌':'ui/galaxy','🤍':'ui/wheart','🏫':'ui/school','🐉':'ui/dragon','🐲':'ui/dragon','🦄':'ui/unicorn','📥':'ui/inbox','😋':'ui/f_yum','🤤':'ui/f_yum','🥶':'ui/f_cold','😥':'ui/f_sad','😢':'ui/f_sad','🥺':'ui/f_sad','😣':'ui/f_sad','😫':'ui/f_sad','😖':'ui/f_sad','🥲':'ui/f_sad','😕':'ui/f_sad','🤔':'ui/f_think','😐':'ui/f_think','😶':'ui/f_think','💦':'ui/f_sweat','😅':'ui/f_sweat','😰':'ui/f_sweat','🥵':'ui/f_sweat','🤩':'ui/f_star','🤗':'ui/f_star','🧐':'an_critic','🐿️':'ui/h_squirrel','🐿':'ui/h_squirrel','🦔':'ui/h_hedgehog','🦆':'ui/h_duck','🐑':'ui/h_sheep','🦝':'ui/h_raccoon','🦌':'ui/h_deer','🦦':'ui/h_otter','🦉':'ui/h_owl','🐮':'ui/h_cow','🐷':'ui/h_pig','🐨':'ui/h_koala','🐶':'ui/h_dog','🐱':'ui/h_cat','🐰':'ui/h_rabbit','🐻':'ui/h_bear','🐼':'ui/h_panda','🦊':'ui/h_fox','🐯':'ui/h_tiger','🐸':'ui/h_frog','🐵':'ui/h_monkey','🐧':'ui/h_penguin','🐹':'ui/h_hamster','🦁':'ui/h_lion','❄':'ui/snow','🛒':'ui/cart','📋':'ui/clip',
 '🍳':'ui/pan','🎓':'ui/grad','🎩':'ui/tophat','🗑️':'ui/trash','🗑':'ui/trash','🧱':'ui/brick','🔍':'ui/search',
 '🏁':'ui/finish','🏙️':'ui/city','🏙':'ui/city','📮':'ui/mailbox','🔔':'ui/bell','💡':'ui/bulb','📱':'ui/phone','📲':'ui/phone',
 '🙂':'ui/smile','😊':'ui/smile','😡':'ui/angry','😠':'ui/angry','😵':'ui/dizzy','😵‍💫':'ui/dizzy','😍':'ui/love','🥰':'ui/love'};
/* 레시피 재료·반죽 (ZWJ 열쇠) */
const ING={'🫘':'fl/bean','🍮':'fl/custard','🍠':'fl/potato','🧀':'fl/cheese','🍫':'fl/choco','🍵':'ig/matcha','🍓':'ig/jam','🥜':'ig/pnut','🍯':'ig/honey','🌽':'ig/corn',
 '🧈':'ig/butter','🥛':'ig/ccheese','🧂':'ig/salt','🟤':'ig/cinna','⚫':'ig/sesame','🍌':'ig/banana','🥫':'ig/milk','🌰':'ig/walnut','☁️':'ig/mallow','🍬':'ig/caramel',
 '🍞':'ig/dg0','🍡':'ig/dg1','🍙':'ig/dg2','🟫':'ig/dg3','🟩':'ig/dg4'};
for(const e in ING)M[e+Z]=ING[e];
const src=e=>M[e]?'img/'+M[e]+'.webp'+V:null;
const IM={};const img=e=>{if(!M[e])return null;let i=IM[e];if(!i){i=new Image();i.decoding='async';i.src=src(e);IM[e]=i}return i};
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const KEYS=Object.keys(M).sort((a,b)=>b.length-a.length);
const RE=new RegExp('(?:'+KEYS.map(esc).join('|')+')️?','gu');
const h=(e,cls)=>{const k=e.replace(/️$/,''),s=src(k)||src(e);return s?'<img class="ei'+(cls?' '+cls:'')+'" src="'+s+'" alt="" draggable="false">':e};
/* 화면 글 바꾸기 */
const SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,CANVAS:1,OPTION:1,TITLE:1};
/* 12/5 화살표·체크·더하기 같은 기호는 색 이모지 대신 글자 모양으로 (글 색을 따라가서 깔끔해요) */
const SYM=/([▶◀⬆⬇✔➖➕↩⏸❓❗⬅↪])\uFE0F?(?!\uFE0E)/g;
function fixText(t){if(t.nodeValue&&t.parentNode&&!SKIP[t.parentNode.nodeName]&&SYM.test(t.nodeValue)){SYM.lastIndex=0;t.nodeValue=t.nodeValue.replace(SYM,'$1\uFE0E')}SYM.lastIndex=0;const v=t.nodeValue;if(!v||!RE.test(v))return;RE.lastIndex=0;const p=t.parentNode;if(!p||SKIP[p.nodeName])return;
 const f=document.createDocumentFragment();let last=0;v.replace(RE,(m,off)=>{if(off>last)f.appendChild(document.createTextNode(v.slice(last,off)));const k=m.replace(/️$/,''),i=document.createElement('img');i.className='ei';i.alt=k;i.draggable=false;i.src=src(k)||src(m);f.appendChild(i);last=off+m.length;return m});
 if(last<v.length)f.appendChild(document.createTextNode(v.slice(last)));p.replaceChild(f,t)}
/* 버튼·제목 속 꾸밈 이모지(그림이 없는 것)는 빼서 깔끔하게 — 이모지뿐인 버튼(✕·🗑️ 등)은 그대로 */
const PIC=/\p{Extended_Pictographic}\uFE0F?(?:\u200d\p{Extended_Pictographic}\uFE0F?)*\s?/gu,TRIM='button,h2,h3,.tab,.lb';
function clean(el){try{const box=el.closest&&el.closest(TRIM);if(!box)return;const tw=document.createTreeWalker(box,NodeFilter.SHOW_TEXT),L=[];while(tw.nextNode())L.push(tw.currentNode);
 /* 12/8 점검: ⏸︎처럼 글자 모양 표시(FE0E)만 남아도 '글이 있다'로 봐서 기호를 지웠음 → 표시 문자는 빼고 판단 */const rest=L.map(t=>t.nodeValue.replace(PIC,'')).join('').replace(/[\uFE0E\uFE0F\u200d]/g,'').trim();if(!rest&&!box.querySelector('img.ei'))return;
 for(const t of L){const v=t.nodeValue,w=v.replace(PIC,'');if(w!==v)t.nodeValue=w}}catch(e){}}
const XS=/^\s*[✕×✖]\s*$/;function markX(root){try{(root.querySelectorAll?root:document).querySelectorAll('button').forEach(b=>{if(XS.test(b.textContent))b.classList.add('xb')});if(root.nodeName==='BUTTON'&&XS.test(root.textContent))root.classList.add('xb')}catch(e){}}
function walk(n){if(n.nodeType===1)markX(n);else if(n.parentNode&&n.parentNode.nodeName==='BUTTON')markX(n.parentNode);if(n.nodeType===3){const p=n.parentNode;fixText(n);if(p)clean(p);return}if(n.nodeType!==1||SKIP[n.nodeName])return;const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);const L=[];while(w.nextNode())L.push(w.currentNode);const ps=new Set();L.forEach(t=>{if(t.parentNode)ps.add(t.parentNode);fixText(t)});ps.forEach(clean)}
function start(){try{const st=document.createElement('style');st.textContent='img.ei{height:1.15em!important;width:auto!important;max-width:1.7em!important;min-width:0!important;position:static!important;margin:0 .04em!important;padding:0!important;border:0!important;box-shadow:none!important;vertical-align:-.22em;display:inline-block;pointer-events:none;-webkit-user-drag:none;object-fit:contain}';document.head.appendChild(st);
 walk(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData'){const p=m.target.parentNode;fixText(m.target);if(p)clean(p)}else m.addedNodes.forEach(walk)}}).observe(document.body,{childList:true,subtree:true,characterData:true})}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
/* 캔버스 글: 그림이 준비된 이모지만 잘라 줘요 → [{t:'글'},{i:Image}] (없으면 null) */
function split(s){if(!s||typeof s!=='string')return null;RE.lastIndex=0;if(!RE.test(s))return null;RE.lastIndex=0;const out=[];let last=0,any=false;
 s.replace(RE,(m,off)=>{const k=m.replace(/\uFE0F$/,''),i=img(k)||img(m);if(!(i&&i.complete&&i.naturalWidth))return m;any=true;if(off>last)out.push({t:s.slice(last,off)});out.push({i});last=off+m.length;return m});
 if(!any)return null;if(last<s.length)out.push({t:s.slice(last)});return out}
return{src,img,h,Z,split,has:e=>!!M[e]}})();
