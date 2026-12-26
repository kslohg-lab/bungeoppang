/* ===== 📲 앱으로 설치 (홈 화면에 추가) — 챌린지·가게 공용 =====
   안드로이드 크롬: 바로 설치 창 / 아이폰 사파리: '(iOS 26: ⋯ →) 공유 → 홈 화면에 추가' 안내 / 카톡 안: 다른 브라우저로 열기 */
const INSTALL=(()=>{
 /* 💌 12/2: 친구 가게 구경 중인지 (shop.js가 ?visit을 이 탭에 10분 기억) */const vq=()=>{try{const q=JSON.parse(sessionStorage.getItem('bpVisitQ')||'null');return q&&Date.now()-q.t<6e5?q:null}catch(e){return null}},visiting=()=>!!vq(),visitHref=()=>{const q=vq();return q&&q.h||''};
const ua=navigator.userAgent||'',kakao=/KAKAOTALK/i.test(ua),ios=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),
 iosOther=ios&&/CriOS|FxiOS|EdgiOS|NAVER|Whale|DaumApps/i.test(ua),android=/Android/i.test(ua);
const standalone=()=>{try{if(window.Capacitor&&typeof Capacitor.isNativePlatform==='function'&&Capacitor.isNativePlatform())return true;return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
let deferred=null;const btns=[];
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;sync()});
addEventListener('appinstalled',()=>{deferred=null;sync()});
if('serviceWorker' in navigator){addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})})}
function sync(){btns.forEach(b=>{b.style.display=standalone()?'none':''})}
function bind(el){if(!el)return;btns.push(el);el.onclick=open;sync()}
let ov=null;
function close(){if(ov){ov.remove();ov=null}}
function card(title,html,btn){close();ov=document.createElement('div');ov.style.cssText='position:absolute;inset:0;background:rgba(40,24,14,.6);z-index:45;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box';
 const c=document.createElement('div');c.className='thc';c.style.cssText='background:#fff;border-radius:26px;width:100%;box-sizing:border-box;padding:18px;text-align:left;color:#5a3a22;font-size:17px;line-height:1.55';
 c.innerHTML='<div style="text-align:center"><img src="img/icon-192.png" alt="" style="width:72px;height:72px;border-radius:18px;box-shadow:0 3px 10px rgba(0,0,0,.2)"></div><div style="font-size:24px;text-align:center;margin:8px 0 10px">'+title+'</div>'+html;
 const bs=document.createElement('div');bs.className='icb';bs.style.cssText='display:flex;flex-direction:column;gap:8px;margin-top:12px';
 const mk=(t,fn,main)=>{const b=document.createElement('button');b.textContent=t;if(!main)b.className='ths';b.style.cssText='height:52px;font-size:19px;border:0;border-radius:18px;font-family:inherit;color:#5a3a22;'+(main?'background:#ffc94a;box-shadow:0 4px 0 #d9a020':'background:#fff6e6;box-shadow:0 4px 0 #e0c4a0');b.onclick=fn;bs.appendChild(b)};
 if(btn)mk(btn[0],btn[1],true);mk('닫기',close);c.appendChild(bs);ov.appendChild(c);(document.getElementById('box')||document.body).appendChild(ov)}
const step=(n,t)=>'<div style="display:flex;gap:10px;align-items:flex-start;margin:6px 0"><b style="flex:0 0 28px;height:28px;border-radius:14px;background:#ffc94a;text-align:center;font-weight:400">'+n+'</b><span>'+t+'</span></div>';
const NOTE=t=>'<div class="ths" style="background:#fff1e0;border-radius:14px;padding:8px 12px;margin-top:10px;font-size:14px;line-height:1.45">'+t+'</div>';
const IOSNOTE=NOTE('📦 아이폰은 앱의 기록이 사파리와 <b>따로</b>예요. 설치 전에 ⚙️ 설정 → <b>📦 기록 옮기기</b>에서 번호를 받아 두고, 앱을 처음 열 때 넣으면 그대로 이어져요.');
const SAFE='<div style="background:#e6f6ee;border-radius:14px;padding:8px 12px;margin-top:10px;font-size:14px;line-height:1.45;color:#1f5a4a">🛡️ 권한을 <b>하나도</b> 받지 않아요 (연락처·사진·위치·알림 X). 홈 화면에 바로가기를 만드는 거예요.</div>';
/* 아이폰 사파리 버전: 26부터 공유 버튼이 ⋯ 메뉴 안으로 들어갔어요 */
const sv=(()=>{const m=ua.match(/Version\/(\d+)/);return m?+m[1]:0})();
const ANDNOTE=NOTE('📦 크롬에서 하던 기록은 그대로 이어져요. <b>카톡·삼성 인터넷</b>에서 하던 기록은 ⚙️ 설정 → <b>📦 기록 옮기기</b>로 번호를 받아 앱에서 넣어 주세요.');
function open(){
 if(standalone()){card('이미 앱으로 쓰고 있어요! 🎉','<p style="margin:0;text-align:center">홈 화면의 🐟 붕어빵 가게 아이콘으로 열면 돼요.</p>');return}
 if(deferred){const d=deferred;deferred=null;d.prompt();(d.userChoice||Promise.resolve()).then(()=>sync()).catch(()=>{});return}
 if(kakao){card('카톡 안에서는 설치가 안 돼요','<p style="margin:0 0 6px">크롬이나 사파리로 열면 홈 화면에 앱으로 설치할 수 있어요.</p>'+step(1,'아래 버튼을 눌러 다른 브라우저로 열어요')+step(2,'열린 화면에서 ⚙️ 설정 → 📲 앱으로 설치')+NOTE('📦 지금 카톡에서 하던 기록은 먼저 ⚙️ 설정 → <b>📦 기록 옮기기</b>에서 번호를 받아 두세요. 앱에서 넣으면 그대로 이어져요.')+SAFE,['🌐 크롬/사파리로 열기',()=>{location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(visitHref()||location.href)}]);return}
 if(ios&&iosOther){card('홈 화면에 추가해요','<p style="margin:0 0 6px">아이폰 크롬이면 이렇게 해요.</p>'+step(1,'주소창 오른쪽 <b>공유 버튼</b> ⬆️')+step(2,'<b>홈 화면에 추가</b> → <b>추가</b>')+'<p style="margin:6px 0 0;font-size:15px">메뉴가 안 보이면 주소를 복사해서 <b>사파리</b>에서 열어 주세요.</p>'+IOSNOTE+SAFE,['🔗 주소 복사',()=>{try{navigator.clipboard.writeText(location.origin+'/')}catch(e){}close()}]);return}
 if(ios&&sv>=26)return openBack();/* 12/26: 켜면 빈 가게로 시작해서 헷갈려요 → 늘 '끄고' 안내 */
 if(ios){const nw=false,old=sv&&sv<26;card('홈 화면에 추가해요','<p style="margin:0 0 6px">사파리에서 몇 번만 누르면 앱처럼 쓸 수 있어요.</p>'+
   (old?step(1,'화면 아래 가운데 <b>공유 버튼</b> (네모에 위 화살표 ⬆️)')+step(2,'목록을 내려서 <b>홈 화면에 추가</b>')+step(3,'오른쪽 위 <b>추가</b>')
   :step(1,'화면 아래 오른쪽 <b>⋯</b> (점 세 개)')+step(2,'<b>공유</b> ⬆️')+step(3,'<b>홈 화면에 추가</b> (안 보이면 아래로 내리거나 <b>더 보기</b>)')+step(4,'<b>웹 앱으로 열기</b> 켜고 <b>추가</b>')+(nw?'':'<p style="margin:4px 0 0;font-size:14px;color:#8a6a4a">⋯ 버튼이 없으면: 아래 가운데 <b>공유 버튼</b> ⬆️ → 홈 화면에 추가</p>'))+IOSNOTE+SAFE);return}
 if(android){card('앱으로 설치해요','<p style="margin:0 0 6px">크롬에서 이렇게 하면 돼요.</p>'+step(1,'오른쪽 위 <b>⋮</b> 메뉴')+step(2,'<b>앱 설치</b> 또는 <b>홈 화면에 추가</b>')+ANDNOTE+SAFE);return}
 card('앱으로 설치해요','<p style="margin:0">컴퓨터 크롬이면 주소창 오른쪽의 <b>설치</b> 아이콘을 눌러요. 폰에서는 크롬(안드로이드)이나 사파리(아이폰)로 열어 주세요.</p>')}
/* 📲 12/24 첫날 끝 '홈 화면에 두기': 지금 기록이 그대로 이어지는 경우에만 권해요
   안드로이드 브라우저 = 그 브라우저의 기록을 같이 써요 · 아이폰 사파리 26부터 = '웹 앱으로 열기'를 끄면 사파리로 열려서 이어져요 (켜면 기록이 따로) · 카톡 같은 앱 안 화면은 기록이 따로라 안 권해요 */
const iab=/KAKAOTALK|Instagram|FBAN|FBAV|FB_IAB|NAVER|DaumApps|Line\/|Barcelona|Threads|; wv\)/i.test(ua);
function back(){if(standalone()||visiting()||iab)return'';if(android)return'and';return ios&&!iosOther&&sv>=26?'ios':''}
function openBack(){if(!(ios&&!iosOther&&!iab&&sv>=26))return open();
 card('홈 화면에 붕어빵 가게 두기',step(1,'화면 아래 오른쪽 <b>⋯</b> (점 세 개)')+step(2,'<b>공유</b> ⬆️')+step(3,'<b>홈 화면에 추가</b> (안 보이면 아래로 내려요)')+step(4,'<b>웹 앱으로 열기</b>를 <b>끄고</b> 추가')+NOTE('끄면 지금 하던 가게가 그대로 열려요. 켜면 기록이 따로 시작돼요.'))}
/* 📲 12/26 링크 하나로 아이콘 만들기: shop?add=1 → 내 가게가 있으면 그 폰에 맞는 안내(안드로이드는 단추 하나), 없으면 기록 찾기(/my)부터.
   기록 맞추기(cloud)가 새로고침해도 이어지게 sessionStorage에 적어 두고, 아이콘 주소가 깨끗하게 주소의 ?add는 바로 지워요 */
const ADD='/shop?add=1';
function addGo(has){let on=false;try{on=new URLSearchParams(location.search).has('add');if(on){sessionStorage.setItem('bpAdd','1');history.replaceState(null,'',location.pathname)}else on=sessionStorage.getItem('bpAdd')==='1'}catch(e){}
 if(!on||standalone())return false;const end=()=>{try{sessionStorage.removeItem('bpAdd')}catch(e){}};
 const top=()=>{if(!ov)return;ov.style.zIndex=140;const x=ov;x.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button'))end()},true)};
 const url=location.origin+(has?ADD:'/my');
 if(iab){card(kakao?'한 번만 눌러 주세요':'다른 브라우저로 열어 주세요',kakao?'<p style="margin:0;text-align:center">카톡 안에서는 아이콘을 만들 수 없어요.<br>아래 단추를 누르면 이어서 안내할게요.</p>':'<p style="margin:0;text-align:center">주소를 복사해서 <b>'+(ios?'사파리':'크롬')+'</b>에 붙여 넣어 주세요.</p>',kakao?['🌐 '+(ios?'사파리로':'크롬으로')+' 열기',()=>{location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.origin+ADD)}]:['🔗 주소 복사',()=>{try{navigator.clipboard.writeText(location.origin+ADD)}catch(e){}}]);top();return true}
 if(!has){end();location.replace('my.html?add=1');return true}
 if(ios&&iosOther){card('사파리에서 열어 주세요','<p style="margin:0;text-align:center">아이폰은 사파리에서 만들어야 해요.<br>주소를 복사해서 <b>사파리</b>에 붙여 넣고, 거기서 구글로 로그인해 주세요.</p>',['🔗 주소 복사',()=>{try{navigator.clipboard.writeText(location.origin+'/my?add=1')}catch(e){}}]);top();return true}
 if(ios&&sv&&sv<26){card('사파리에서 하는 게 안전해요','<p style="margin:0">이 아이폰은 홈 화면 아이콘의 기록이 <b>따로</b>라서, 아이콘을 만들면 빈 가게로 시작해요. 지금은 <b>사파리 즐겨찾기</b>에 넣어 두고 열어 주세요.</p>'+step(1,'화면 아래 가운데 <b>공유 버튼</b> ⬆️')+step(2,'<b>즐겨찾기에 추가</b>'));top();return true}
 if(ios){openBack();top();return true}
 if(android){card('홈 화면에 아이콘 만들기','<p style="margin:0;text-align:center">지금 가게가 그대로 열려요.</p>',['📲 아이콘 만들기',()=>{const d=deferred;if(d){close();open()}else{card('홈 화면에 아이콘 만들기',step(1,'오른쪽 위 <b>⋮</b> 메뉴')+step(2,'<b>홈 화면에 추가</b> 또는 <b>앱 설치</b>'));top()}}]);top();return true}
 open();top();return true}
/* ---------- 📦 기록 옮기기 ---------- */
const X=()=>window.XFER&&!window.XFER.off?window.XFER:null;
function whenX(fn,n=0){const x=X();if(x)return fn(x);if(window.XFER&&window.XFER.pending&&n<40)return setTimeout(()=>whenX(fn,n+1),300);card('지금은 연결할 수 없어요','<p style="margin:0;text-align:center">인터넷 연결을 확인하고 잠시 뒤에 다시 해 주세요.</p>')}
function xfer(){card('📦 기록 옮기기','<p style="margin:0 0 6px">카톡·사파리에서 하던 기록을 <b>설치한 앱</b>이나 <b>다른 폰</b>으로 옮겨요.</p>'+step(1,'기록이 있는 곳에서 <b>📤 번호 받기</b>')+step(2,'옮길 곳(앱)에서 <b>📥 번호 넣기</b>')+NOTE('🚚 기록은 <b>이사</b>해요: 옮긴 뒤엔 보낸 쪽 기록이 잠기고 받은 곳에서만 이어져요. 번호는 15분 동안, 한 번만, 한 번에 하나만 쓸 수 있어요.'),['📤 이 기기 기록 보내기 (번호 받기)',xsend]);
 const bs=ov.querySelector('.icb'),b=document.createElement('button');b.textContent='📥 번호 넣어서 받아오기';b.style.cssText='height:52px;font-size:19px;border:0;border-radius:18px;font-family:inherit;color:#1f5a4a;background:#bfeedd;box-shadow:0 4px 0 #8fcdb5';b.onclick=xrecv;bs.insertBefore(b,bs.children[1])}
function xsend(){card('번호 만드는 중…','<p style="margin:0;text-align:center">잠깐만요 ⏳</p>');whenX(x=>{x.send().then(code=>{
  card('옮기기 번호','<div style="font-size:52px;letter-spacing:8px;text-align:center;font-weight:400;margin:4px 0;color:#c0601a">'+code.slice(0,3)+' '+code.slice(3)+'</div><p style="margin:0;text-align:center">옮길 곳(앱)에서 ⚙️ 설정 → 📦 기록 옮기기 →<br><b>📥 번호 넣어서 받아오기</b>에 넣어 주세요.</p>'+NOTE('⏰ 15분 안에, 한 번만 쓸 수 있어요.<br>🚚 옮기면 <b>이 기기의 기록은 잠기고</b> 새로 시작해요. 번호를 받은 뒤엔 여기서 더 하지 마세요 (번호 받은 때까지의 기록이 넘어가요).'),['🔢 번호 복사',()=>{try{navigator.clipboard.writeText(code)}catch(e){}}])})
 .catch(e=>{if(e&&e.message==='moved')return;card('번호를 만들지 못했어요','<p style="margin:0;text-align:center">'+(e&&e.message==='empty'?'이 기기에는 옮길 기록이 없어요.':'잠시 뒤에 다시 해 주세요.')+'</p>')})})}
function xrecv(){card('📥 번호 넣기','<input id="xin" class="ths" inputmode="numeric" maxlength="7" placeholder="6자리 번호" style="width:100%;box-sizing:border-box;height:62px;border:3px solid #f0c890;border-radius:16px;font:inherit;font-size:32px;letter-spacing:6px;text-align:center;color:#5a3a22;background:#fffaf0;user-select:text;-webkit-user-select:text;outline:none"><div id="xer" style="color:#d03030;min-height:22px;font-size:15px;text-align:center;margin-top:4px"></div>'+NOTE('⚠️ 이 기기의 지금 기록은 받아 온 기록으로 <b>바뀌어요</b>.'),['📥 받아오기',()=>{}]);
 const inp=ov.querySelector('#xin'),er=ov.querySelector('#xer'),go=ov.querySelector('.icb button');let armed=false;
 setTimeout(()=>{try{inp.focus()}catch(e){}},50);
 go.onclick=()=>{const v=inp.value.replace(/\D/g,'');if(v.length!==6){er.textContent='6자리 숫자를 넣어 주세요';return}
  if(!armed&&X()&&X().has()){armed=true;go.textContent='⚠️ 지금 기록이 바뀌어요. 한 번 더!';return}
  go.textContent='받아오는 중… ⏳';whenX(x=>x.recv(v).then(()=>{go.textContent='✅ 받았어요! 다시 여는 중…';try{localStorage.setItem('bpXferAsk','1')}catch(e){}setTimeout(()=>location.reload(),600)})
   .catch(e=>{armed=false;go.textContent='📥 받아오기';er.textContent={none:'번호를 찾을 수 없어요. 다시 확인해 주세요',old:'15분이 지난 번호예요. 다시 받아 주세요',code:'6자리 숫자를 넣어 주세요'}[e&&e.message]||'받아오지 못했어요. 잠시 뒤에 다시 해 주세요'}))}}
/* ---------- 안내 (페이지마다 한 번 불러요) hasSave: 이 기기에 기록이 있나 ---------- */
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
function nudge(hasSave){
 if(addGo(hasSave))return;
 if(ls('bpMovedNote')){ls('bpMovedNote','');try{localStorage.removeItem('bpMovedNote')}catch(e){}setTimeout(()=>card('🚚 기록이 이사 갔어요','<p style="margin:0;text-align:center">이 기기의 기록은 <b>다른 기기(앱)로 옮겨졌어요</b>.<br>거기서 이어서 해 주세요. 여기서는 새로 시작해요.</p>'),600);return}
 /* 방문한 날 수 */const dk=String(Math.floor((Date.now()+9*3600e3)/864e5));let vd=[];try{vd=JSON.parse(ls('bpVisitDays')||'[]')}catch(e){}if(!vd.includes(dk)){vd.push(dk);vd=vd.slice(-30);ls('bpVisitDays',JSON.stringify(vd))}
 let tries=0;const go=()=>{if(document.querySelector('#box > div[style*="z-index: 4"]'))return;/* 다른 안내(새 소식 등)가 떠 있으면 다음에 */
  /* 12/8: 다른 창(자리 비운 동안·7일 선물 등)이 떠 있으면 겹치지 않게 닫힐 때까지 기다렸다가 */if(document.getElementById('hm')&&[...document.querySelectorAll('.ov')].some(o=>o.id!=='hm'&&getComputedStyle(o).display!=='none')){if(++tries<40)setTimeout(go,3000);return}
  /* 12/24: 동네 지도·꾸미기를 보는 중이면 기다려요 (첫 화면에서만) */{const h=document.getElementById('hm');if(h&&getComputedStyle(h).display==='none'){if(++tries<40)setTimeout(go,3000);return}}
  /* 12/8 첫날 점검: 앱을 처음 연 사람에게 '기록 옮기기 번호' 창을 먼저 띄우면 모르는 사람은 '번호가 있어야 하나?' 하고 나갈 수 있어요 → 안 띄우고, 첫 화면(사장님 고르기) 아래 '예전에 하던 기록이 있어요'로 */
  if(standalone())return;
  /* 💌 12/2: 친구 자랑 링크로 와서 친구 가게를 보는 중이면 '앱으로 열어요'·'설치해 보세요' 안내를 띄우지 않아요 (그 말대로 앱을 열면 내 가게만 보였음) */
  if(visiting())return;
  if(kakao&&hasSave&&!sessionStorage.getItem('bpKakaoNote')){try{sessionStorage.setItem('bpKakaoNote','1')}catch(e){}
   if(ls('bpAppAsk')){card('카톡 안에서 열렸어요','<p style="margin:0">앱을 설치하셨다면 <b>홈 화면의 🐟 붕어빵 가게</b>로 열어 주세요. 카톡 안의 기록은 앱과 따로예요.</p>');return}}
  /* 12/8: 다음 날 첫 창이 겹치지 않게 앱 설치 안내는 3일째부터 */if(hasSave&&vd.length>=3&&!ls('bpAppAsk')){ls('bpAppAsk','1');if(ios&&sv>=26)openBack();else card('📲 앱으로 설치해 보세요!','<p style="margin:0">홈 화면에서 바로 열고, 전체 화면으로 즐길 수 있어요. 지금 기록도 <b>📦 기록 옮기기</b>로 그대로 가져갈 수 있어요.</p>',['📲 설치 방법 보기',open])}};setTimeout(go,1600)}
return{bind,open,back,openBack,close,standalone,kakao,ios,android,xfer,xsend,xrecv,nudge}})();
