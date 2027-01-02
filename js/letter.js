/* 💌 붕어빵 편지 화면 (1/2). 서버는 js/ltnet.js. 저장 bpLetter {b 내 편지함, k 열쇠, n 이름, s [[보낸 편지함, 편지]…], op [연 편지], se 마지막으로 본 시각} — 가게 저장은 읽기만 */
const T=new URLSearchParams(location.search),NET=window.__ltFake||await import('./ltnet.js?v=2').catch(()=>null);
const $=k=>document.getElementById(k),KEY='bpLetter',esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IMG=i=>'img/gm/f'+i+'.webp?v=1',FL=[0,1,2,3,4,5],OPEN=Date.UTC(2027,1,6,22),END=Date.UTC(2027,1,14);
const now=()=>window.__ltNow||Date.now(),isOpen=()=>now()>=OPEN,left=()=>Math.round((Math.floor((OPEN+324e5)/864e5))-Math.floor((now()+324e5)/864e5));
let sv={};const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&typeof v==='object')sv=v}catch(e){}if(!Array.isArray(sv.s))sv.s=[];if(!Array.isArray(sv.op))sv.op=[];if(!Array.isArray(sv.gs))sv.gs=[]};load();
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(sv))}catch(e){}};
let SH=null;try{SH=JSON.parse(localStorage.getItem('bpShopPubV1')||'null')}catch(e){}if(!SH||!SH.name)SH=null;
const myCook=()=>{const c=SH?SH.cook|0:0;return c>=1&&c<=4?c:1},myName=()=>{for(const t of [sv.n,SH&&SH.nick,SH&&SH.name])if(typeof t==='string'&&t.trim())return t.trim().slice(0,8);return''};
/* 받침에 맞는 말: 봄 → 봄이네·봄이에게, 지우 → 지우네·지우에게 */
const bat=n=>{const c=String(n).charCodeAt(String(n).length-1);return c>=0xac00&&c<=0xd7a3&&(c-0xac00)%28>0},nm=n=>n+(bat(n)?'이':''),ne=n=>'<b>'+esc(nm(n))+'네</b>';
const snd=(k,o)=>{try{AUDIO.sfx(k,o)}catch(e){}},vib=n=>{try{AUDIO.vib(n)}catch(e){}};
/* 크기: 가로 450에 맞추고 세로는 880~980. 글을 쓰는 동안(자판이 올라온 동안)은 그대로 둬요 */
const typing=()=>/^(INPUT|TEXTAREA)$/.test((document.activeElement||{}).tagName||'');
function fit(){if(typing())return;const w=innerWidth,h=innerHeight,s=Math.min(w/450,h/880),H=Math.min(980,Math.max(880,h/s));const b=$('box');b.style.height=H+'px';b.style.transform='translate('+(w-450*s)/2+'px,'+Math.max(0,(h-H*s)/2)+'px) scale('+s+')'}
fit();addEventListener('resize',fit);document.addEventListener('focusout',()=>setTimeout(()=>{if(!typing()){scrollTo(0,0);document.body.scrollTop=0;fit()}},120));
let tt=0;const toast=(t,ms)=>{const e=$('toast');e.innerHTML=t;e.style.opacity=1;clearTimeout(tt);tt=setTimeout(()=>e.style.opacity=0,ms||2400)};
let cur='vL';const show=v=>{for(const e of document.querySelectorAll('.v'))e.classList.toggle('on',e.id===v);cur=v;$('bk').style.display=SH&&(v==='vN'||v==='vF'||v==='vD')?'block':'none';$('box').classList.toggle('am',isOpen()&&(v==='vB'||v==='vR'))};
const cook=c=>{$('ck').src='img/cook'+(c>=1&&c<=4?c:1)+'.webp?v=2'};cook(myCook());
const pop=h=>{$('pb').innerHTML=h;$('pn').classList.add('on')},shut=()=>$('pn').classList.remove('on');$('pn').onclick=e=>{if(e.target===$('pn'))shut()};
const fail=(t,f)=>{$('lt').innerHTML=t;$('lr').style.display=f?'block':'none';$('lr').onclick=()=>{$('lr').style.display='none';$('lt').textContent='편지함을 여는 중이에요';f()};show('vL')};
const NO='지금은 연결이 안 돼요<br>잠시 뒤에 다시 해 주세요';
const why=e=>{const c=String(e&&e.code||'').replace('firestore/','');return c==='resource-exhausted'?'오늘은 편지가 너무 많이 모였어요<br>내일 다시 보내 주세요':NO};
/* ───── 내 편지함 ───── */
let BX=null,LS=[],closed=false,GON=false;/* GON = 게임 이웃에게도 받는 중 */
$('bk').onclick=()=>{location.href='shop.html'};
const ids=()=>[...new Set([sv.b,...sv.gs])].filter(Boolean);
/* 이 가게 번호의 이웃용 편지함 켜기 (없으면 만들기) */
async function gOn(){const g=await NET.gid(await NET.me()),d=await NET.box(g);if(d)await NET.set(g,{on:true,n:BX.n,c:BX.c});else await NET.make(BX.n,BX.c,g,sv.k||undefined);if(!sv.gs.includes(g))sv.gs.push(g);sv.ga=1;keep();GON=true}
async function gOff(){for(const g of sv.gs)await NET.set(g,{on:false}).catch(()=>{});sv.ga=2;keep();GON=false}
const ASK=()=>{pop('<h2>게임 이웃에게도 받을까요?</h2><p>마을에서 내 가게를 구경하던 이웃이 링크 없이도 편지를 쓸 수 있어요. 나중에 [관리]에서 바꿀 수 있어요</p><button class="btn" id="p1">네, 이웃에게도 받을래요</button><button class="btn w" id="p2">아니요, 링크를 준 친구만</button>');
 $('p1').onclick=async()=>{$('p1').disabled=true;try{await gOn();shut();toast('이제 이웃도 편지를 쓸 수 있어요')}catch(e){console.warn('gon',e&&e.code||e);$('p1').disabled=false;toast(NO)}};$('p2').onclick=()=>{sv.ga=2;keep();shut()}};
async function lists(){const a=[];for(const b of ids()){try{a.push(...(await NET.list(b)).map(x=>(x.b=b,x)))}catch(e){if(/permission/.test(e&&e.code||'')&&sv.k){await NET.claim(b,sv.k);a.push(...(await NET.list(b)).map(x=>(x.b=b,x)))}else throw e}}return a.sort((x,y)=>y.t-x.t)}
async function openBox(){fail('편지함을 여는 중이에요');if(!NET){fail(NO,openBox);return}
 try{const d=await NET.box(sv.b);if(!d){delete sv.b;delete sv.k;keep();openNew();return}
  LS=await lists();BX=d;closed=!d.on;GON=false;for(const g of sv.gs){const q=await NET.box(g);if(q&&q.on)GON=true}
  /* 기록을 옮겨 가게 번호가 바뀌었으면 새 번호로도 켜 둬요 */if(SH&&sv.ga===1&&!closed){const g=await NET.gid(await NET.me());if(!sv.gs.includes(g))await gOn().catch(()=>{})}
  drawBox();if(SH&&!sv.ga&&!closed&&!isOpen())setTimeout(ASK,500)}catch(e){console.warn('letter',e&&e.code||e);fail(why(e),openBox)}}
function drawBox(){cook(BX.c);$('bt').innerHTML=ne(BX.n)+' 붕어빵 편지함';const o=isOpen(),un=LS.filter(x=>!sv.op.includes(x.i)),d=left();
 $('pi').innerHTML=o?(LS.length?(un.length?'설날이에요! 편지 <i>'+un.length+'통</i>이 왔어요':'편지를 다 읽었어요'):'설날이에요! 새해 복 많이 받아요'):closed?'지금은 그만 받는 중이에요':'설날 아침에 열려요 · <i>'+(d>0?d+'일 남음':'곧 열려요')+'</i>';
 const se=sv.se|0;$('gr').innerHTML=LS.map((x,i)=>'<button class="f'+(o&&!un.includes(x)?' rd':'')+(Math.floor(x.t/1000)>se&&se?' nw':'')+'" data-i="'+i+'"><img src="'+IMG(FL.includes(x.f)?x.f:0)+'" alt=""><span>'+esc(x.n)+'</span></button>').join('')+(o||closed?'':'<button class="f g'+(LS.length?'':' e')+'" data-g="1"><img src="'+IMG(0)+'" alt=""><span>'+(LS.length?'다음은 누구?':'첫 친구는?')+'</span></button>'+(LS.length?'':'<p class="nt">친구가 구워 준 붕어빵이<br>여기에 쌓여요</p>'));
 const t=LS.reduce((a,x)=>Math.max(a,Math.floor(x.t/1000)),0);if(t>se||!sv.se||sv.ct!==LS.length){sv.se=Math.max(t,1);sv.ct=LS.length;keep()}
 $('sh').textContent=o&&LS.length?(un.length?'편지 열어 보기':'편지 다시 보기'):closed?'다시 받기':'친구에게 링크 보내기';$('hm').textContent=SH?'내 가게로':'내 붕어빵 가게 차리기';show('vB')}
$('gr').onclick=e=>{const b=e.target.closest('.f');if(!b)return;snd('tap');if(b.dataset.g){share();return}const x=LS[b.dataset.i|0];if(!x)return;if(isOpen()){read(x);return}
 const D=new Date(x.t+324e5);pop('<img src="'+IMG(x.f)+'" alt="" style="width:190px;display:block;margin:0 auto 6px"><h2>'+esc(x.n)+'</h2><p>'+(x.t?(D.getUTCMonth()+1)+'월 '+D.getUTCDate()+'일에 구워 줬어요<br>':'')+'편지는 설날 아침 7시에 열려요</p><button class="btn" id="p1">닫기</button><button class="lk" id="p2">이 붕어빵 지우기</button>');$('p1').onclick=shut;armDel($('p2'),x)};
function armDel(b,x,after){let n=0;b.onclick=async()=>{if(!n++){b.textContent='지우면 편지도 사라져요 · 한 번 더 누르면 지워요';return}b.disabled=true;try{await NET.del(x.b||sv.b,x.i);LS=LS.filter(y=>y!==x);shut();drawBox();toast('지웠어요')}catch(e){b.disabled=false;toast(NO)}}}
const url=b=>location.origin+'/letter?b='+b;
async function give(text,u,ok){if(navigator.share){try{await navigator.share({text,url:u});return true}catch(e){if(e&&e.name==='AbortError')return false}}
 const t=text+'\n'+u;let y=false;try{await navigator.clipboard.writeText(t);y=true}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;left:0;top:0;opacity:0;height:10px';document.body.appendChild(a);a.select();try{y=document.execCommand('copy')}catch(e2){}a.remove()}
 if(y)toast(ok||'링크를 복사했어요!<br>카톡에 붙여 넣어 주세요',3200);else pop('<h2>링크를 길게 눌러 복사해 주세요</h2><p style="user-select:text;-webkit-user-select:text;word-break:break-all;font-size:17px">'+esc(u)+'</p>');return y}
async function share(){if(NET)NET.put('c3');await give(nm(BX.n)+'에게 붕어빵 하나 구워 줘! 편지는 설날 아침에 열어 볼게',url(sv.b))}
$('sh').onclick=async()=>{snd('tap');if(isOpen()&&LS.length){read(LS.find(x=>!sv.op.includes(x.i))||LS[0]);return}if(closed){await flip(true);return}share()};
$('hm').onclick=()=>{location.href=SH?'shop.html':'./'};
async function flip(on){try{await NET.set(sv.b,{on});if(!on)await gOff();BX.on=on;closed=!on;shut();drawBox();toast(on?'다시 편지를 받아요':'이제 새 편지를 안 받아요<br>받은 편지는 그대로 있어요',3000)}catch(e){toast(NO)}}
$('mg').onclick=()=>{snd('tap');pop('<h2>편지함 관리</h2><p>폰을 바꾸거나 다른 곳에서 열 때는<br><b style="font-weight:400;color:#e8642a">나만 쓰는 링크</b>를 저장해 두세요</p><button class="btn" id="p1">나만 쓰는 링크 저장</button>'+(isOpen()?'':(SH&&!closed?'<button class="btn w" id="p4">게임 이웃에게도 받기: '+(GON?'켜짐':'꺼짐')+'</button>':'')+'<button class="btn w" id="p2">'+(closed?'편지 다시 받기':'편지 그만 받기')+'</button>')+'<button class="btn w" id="p3">닫기</button>');
 $('p3').onclick=shut;{const g=$('p4');if(g)g.onclick=async()=>{g.disabled=true;try{GON?await gOff():await gOn();g.textContent='게임 이웃에게도 받기: '+(GON?'켜짐':'꺼짐')}catch(e){toast(NO)}g.disabled=false}}const q=$('p2');if(q)q.onclick=()=>flip(closed);$('p1').onclick=()=>{if(!sv.k){toast('이 편지함은 로그인한 계정으로 열 수 있어요');return}give('[나만 쓰는 링크] 내 붕어빵 편지함 (친구에게 보내지 마세요)',url(sv.b)+'#k='+sv.k,'복사했어요!<br>나에게 보내기나 메모에 붙여 넣어 주세요')}};
/* ───── 편지 읽기 ───── */
let RD=null;async function read(x){if(!NET)return;RD=x;let d;try{d=await NET.read(x.b||sv.b,x.i)}catch(e){toast(NO);return}if(RD!==x)return;if(!d){toast('이 편지는 열 수 없어요');return}
 $('rt').innerHTML=(sv.op.length?'':'<b>설날이에요!</b><br>')+'<b>'+esc(x.n)+'</b>의 편지가 나왔어요';if(sv.op.length)$('rt').innerHTML='<b>'+esc(x.n)+'</b>의<br>편지가 나왔어요';
 $('hl').src=$('hr').src=IMG(x.f);$('rs').classList.remove('sp');$('rx').innerHTML=esc(d.x)+'<p>'+esc(x.n)+'</p>';$('rx').style.opacity=0;$('rx').scrollTop=0;
 if(!sv.op.includes(x.i)){if(!sv.op.length)NET.put('s1');sv.op.push(x.i);keep()}const nx=LS.find(y=>!sv.op.includes(y.i)),i=LS.length-LS.filter(y=>!sv.op.includes(y.i)).length;
 $('ra').textContent=d.r?'나도 답장 구워 주기':'친구에게도 편지함 알려 주기';$('ra').onclick=()=>{if(d.r)location.href='letter?b='+d.r;else give('나는 붕어빵 편지함으로 편지 받았어! 너도 만들어 봐',location.origin+'/letter?new=1')};
 $('rn').textContent=nx?'다음 편지 열기 ('+i+'/'+LS.length+')':'편지함으로';$('rn').onclick=()=>{snd('tap');nx?read(nx):drawBox()};$('rb').style.visibility=nx?'visible':'hidden';show('vR');
 setTimeout(()=>{$('rs').classList.add('sp');snd('win');vib(30);$('rx').style.opacity=1;$('rx').classList.remove('pop');void $('rx').offsetWidth;$('rx').classList.add('pop')},420)}
$('rb').onclick=()=>{snd('tap');drawBox()};
/* ───── 새 편지함 ───── */
function openNew(){cook(myCook());$('mn').value=myName();show('vN')}
const badN=n=>!n?'이름을 적어 주세요':typeof BADW!=='undefined'&&BADW.bad(n)?'이 이름은 쓸 수 없어요':'';
$('mk').onclick=async()=>{const n=$('mn').value.trim().slice(0,8),w=badN(n);if(w){toast(w);$('mn').focus();return}if(!NET){toast(NO);return}if(now()>=END){toast('올해 편지함은 끝났어요');return}document.activeElement&&document.activeElement.blur();$('mk').disabled=true;
 try{const r=await NET.make(n,myCook());sv.b=r.b;sv.k=r.k;sv.n=n;keep();NET.put(sv.s.length?'c2':'c1');for(const a of sv.s)NET.link(a[0],a[1],r.b).catch(()=>{});snd('fanfare');await openBox();toast('편지함이 생겼어요!<br>이제 친구에게 링크를 보내 보세요',3600)}catch(e){console.warn('make',e&&e.code||e);toast(why(e))}$('mk').disabled=false};
/* ───── 친구에게 구워 주기 ───── */
let FB=null,FD=null,ff=0;
async function openFriend(b){FB=b;fail('붕어빵 틀을 데우는 중이에요');if(!NET){fail(NO,()=>openFriend(b));return}
 try{FD=await NET.box(b)}catch(e){fail(why(e),()=>openFriend(b));return}
 if(!FD){fail('없어진 편지함이에요');$('lr').style.display='block';$('lr').textContent='내 편지함 만들기';$('lr').onclick=openNew;return}
 nb=false;try{nb=FB===await NET.gid(FD.o)}catch(e){}NET.put('v0');cook(FD.c);if(!FD.on||now()>=END){done(1);return}
 $('ft').innerHTML='<b>'+esc(nm(FD.n))+'</b>에게 줄<br>붕어빵을 구워 주세요';$('fs').textContent=isOpen()?'가입 없이 바로 보내요':'설날 아침까지 아무도 못 읽어요 · 가입 없어요';$('fn').value=myName();draw6();show('vF')}
function draw6(){$('ff').src=IMG(ff);$('fl').innerHTML=FL.map(i=>'<button data-f="'+i+'"'+(i===ff?' class="on"':'')+' aria-label="맛 '+(i+1)+'"><img src="'+IMG(i)+'" alt=""></button>').join('')}
$('fl').onclick=e=>{const b=e.target.closest('button');if(!b)return;ff=b.dataset.f|0;snd('tap');draw6();$('ff').classList.remove('pop');void $('ff').offsetWidth;$('ff').classList.add('pop')};
/* 편지 거르기: 서버 규칙 ltText와 같은 목록 (붙여 쓴 말만 봐요 → '보지만'·'자지 마' 같은 보통 말은 괜찮아요) */
const BAD=/시발|씨발|씨빨|시빨|쌍년|ㅅㅂ|ㅆㅂ|ㅄ|병신|븅신|ㅂㅅ|좆|존나|개새|새끼|섹스|쎅스|니애미|느금|엠창|지랄|ㅈㄹ|미친놈|미친년|찐따|한남|김치녀|틀딱|뒈져|꺼져|죽어버려|나가죽|fuck|shit|bitch|porn|nigg/i;
/* 게임 이웃끼리는 모르는 사이라 연락처·아이디도 막아요 */let nb=false;const ID=/카톡|카카오|오픈\s*채팅|오픈톡|인스타|디엠|텔레그램|아이디|\bdm\b|insta|kakao|@[a-z0-9_.]{3}/i;const badT=t=>nb&&ID.test(t)?'모르는 이웃에게는<br>연락처나 아이디를 보낼 수 없어요':!t?'편지를 한 줄 적어 주세요':BAD.test(t)?'마음이 다칠 수 있는 말이 있어요<br>고쳐서 보내 주세요':/01[016789][^0-9가-힣]{0,3}[0-9]{3,4}[^0-9가-힣]{0,3}[0-9]{4}/.test(t)?'전화번호는 보낼 수 없어요':/http|www\./i.test(t)?'링크는 보낼 수 없어요':'';
$('gb').onclick=async()=>{const x=$('tx').value.trim().slice(0,150),n=$('fn').value.trim().slice(0,8);let w=badT(x);if(w){toast(w);if(!x)$('tx').focus();return}w=badN(n);if(w){toast(w);$('fn').focus();return}
 document.activeElement&&document.activeElement.blur();$('gb').disabled=true;$('gb').textContent='굽는 중…';
 try{const used=sv.s.filter(a=>a[0]===FB).map(a=>a[1]),i=await NET.send(FB,{x,n,f:ff,r:sv.b&&sv.b!==FB?sv.b:''},used);sv.s.push([FB,i]);sv.s=sv.s.slice(-60);if(!sv.n)sv.n=n;keep();NET.put('v1');await bake();$('tx').value='';done(0)}
 catch(e){console.warn('send',e&&e.code||e);toast(e&&(e.code==='full'||e.code==='permission-denied')?'더는 보낼 수 없어요<br>한 친구에게 세 통까지예요':why(e),3200)}$('gb').disabled=false;$('gb').textContent='편지 넣고 굽기'};
/* 굽는 모습: 반죽 → 뒤집기 → 다 구워짐 (1.6초) */
function bake(){return new Promise(r=>{const o=$('o1');$('ff').style.opacity=0;$('ov').classList.add('on');o.src=IMG(ff);snd('flip');const A=o.animate?o.animate([{top:'390px',transform:'scale(1)',filter:'grayscale(.7) brightness(1.6)'},{top:'300px',transform:'scale(1.15) rotateX(180deg)',filter:'grayscale(.5) brightness(1.4)',offset:.35},{top:'390px',transform:'scale(1) rotateX(360deg)',filter:'grayscale(.2) brightness(1.15)',offset:.6},{top:'380px',transform:'scale(1.25) rotateX(360deg)',filter:'none',offset:.8},{top:'390px',transform:'scale(1.2) rotateX(360deg)',filter:'none'}],{duration:1600,easing:'ease-in-out',fill:'forwards'}):null;setTimeout(()=>{snd('fanfare');vib(40)},1150);setTimeout(()=>{$('ov').classList.remove('on');if(A)A.cancel();$('ff').style.opacity=1;r()},1750)})}
function done(off){$('df').src=off?'img/flip/bag.webp?v=1':IMG(ff);$('df').style.width=off?'150px':'240px';$('df').style.left=off?'150px':'105px';const n=sv.s.filter(a=>a[0]===FB).length;
 $('dt').innerHTML=off?ne(FD.n)+' 편지함은<br>지금 쉬고 있어요':ne(FD.n)+' 편지함에<br>놓았어요!';$('ds').innerHTML=off?'':isOpen()?'지금 바로 읽을 수 있어요':'설날 아침에 '+esc(nm(FD.n))+(bat(nm(FD.n))?'이':'가')+' 열어 볼 거예요';
 $('dm').textContent=sv.b?'내 편지함 보기':'나도 편지 받아 보기';$('da').style.display=off||n>=3?'none':'block';show('vD')}
$('dm').onclick=()=>{snd('tap');history.replaceState(null,'','letter');sv.b?openBox():openNew()};$('da').onclick=()=>{snd('tap');$('gb').disabled=false;openWrite()};const openWrite=()=>{draw6();show('vF')};
/* ───── 시작 ───── */
(async()=>{const b=T.get('b')||'',k=(location.hash.match(/^#k=([a-z0-9]{24})$/)||[])[1],ok=/^[a-z0-9]{14}$/.test(b);
 if(ok&&k){fail('편지함을 여는 중이에요');const go=async()=>{try{const d=NET&&await NET.claim(b,k);if(d){sv.b=b;sv.k=k;sv.n=d.n;try{const g=await NET.gid(d.o);if(g!==b&&await NET.claim(g,k)){if(!sv.gs.includes(g))sv.gs.push(g);sv.ga=sv.ga||1}}catch(e){}keep();history.replaceState(null,'','letter');openBox()}else fail('없어진 편지함이에요')}catch(e){fail(/permission/.test(e&&e.code||'')?'링크가 맞지 않아요<br>다시 확인해 주세요':NO,go)}};go();return}
 if(ok&&b!==sv.b){openFriend(b);return}
 if(sv.b){openBox();return}
 if(NET&&!T.get('new'))try{const m=await Promise.race([NET.mine(),new Promise(r=>setTimeout(()=>r(null),4000))]);if(m){sv.b=m.b;if(m.g&&m.g!==m.b){sv.gs=[m.g];sv.ga=1}keep();openBox();return}}catch(e){}openNew()})();
window.__lt={sv,show};
