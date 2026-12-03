/* 🧪 나만의 메뉴(레시피) — 12/3 사용자 결정. 가게 전용(챌린지에는 안 들어가요)
   재료 20가지 중 최대 4가지 × 5~50g(5g 단위) ≈ 4,960만 가지 → ⭐1~5 · 🌟 히든
   맛 규칙 버전 V: 만든 레시피의 별은 저장된 값 그대로예요(규칙을 늘려도 다시 계산하지 않아요 → 별이 내려가지 않음)
   🎫 시식권: 처음 3장 + 도와주기 한 판마다 1장(최대 10장) · 첫 메뉴는 공짜
   👑 대표 메뉴 효과(붕어빵 값)는 biz.js rcpMul에서 계산해요 */
(function(){
const V=1,TK_MAX=10,MAXL=30;
/* [이름, 그림, [단맛,고소함,짠맛,촉촉함,향], 색] */
const I=[['팥앙금','🫘',[7,3,0,6,2],'#8a3b3b'],['슈크림','🍮',[7,1,0,9,3],'#ffd45a'],['고구마','🍠',[6,4,0,6,2],'#b05ac0'],['모짜렐라','🧀',[1,5,5,4,1],'#ffb830'],
 ['초코','🍫',[8,2,0,5,6],'#6a3a1f'],['녹차','🍵',[2,2,0,3,8],'#6aa84f'],['딸기잼','🍓',[8,0,0,7,6],'#e8455a'],['땅콩버터','🥜',[4,9,3,4,3],'#c98a3a'],
 ['꿀','🍯',[9,1,0,6,4],'#f0a020'],['옥수수','🌽',[4,3,2,5,2],'#f5c842'],['버터','🧈',[1,6,3,6,3],'#f3dc7a'],['크림치즈','🥛',[3,3,3,8,2],'#f4efe4'],
 ['소금','🧂',[0,0,10,0,0],'#cfd8dc'],['시나몬','🟤',[1,1,0,0,10],'#8b5a2b'],['흑임자','⚫',[2,9,1,2,4],'#333333'],['바나나','🍌',[6,2,0,8,4],'#f7d83c'],
 ['연유','🥫',[9,2,0,8,1],'#f6ead0'],['호두','🌰',[1,8,1,1,2],'#9a6a3a'],['마시멜로','☁️',[8,0,0,6,2],'#fbe7f0'],['카라멜','🍬',[9,3,1,5,4],'#c47a2c']];
const N=I.length,G=[5,10,15,20,25,30,35,40,45,50];
const AX=['단맛','고소함','짠맛','촉촉함','향'],AXA=['달콤한','고소한','짭짤한','촉촉한','향긋한'];
const K=Object.fromEntries(I.map((x,i)=>[x[0],i]));
const P2=(a,b,s)=>[K[a],K[b],s];
const PAIR=[P2('팥앙금','버터',8),P2('고구마','모짜렐라',8),P2('초코','바나나',8),P2('땅콩버터','꿀',8),P2('크림치즈','딸기잼',8),P2('녹차','팥앙금',7),
 P2('흑임자','꿀',7),P2('옥수수','모짜렐라',8),P2('카라멜','소금',7),P2('시나몬','고구마',6),P2('호두','꿀',6),P2('마시멜로','초코',6),P2('연유','딸기잼',5),P2('바나나','땅콩버터',6),P2('슈크림','딸기잼',5),P2('녹차','크림치즈',5)];
const BAD=[P2('녹차','모짜렐라',-8),P2('소금','딸기잼',-6),P2('시나몬','모짜렐라',-6),P2('녹차','초코',-3)];
const mk=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[K[k],v]));
/* ⭐5 명작: 재료가 같고 그램이 정답 ±5g 안 */
const MP=[['앙버터','🧈',{'팥앙금':40,'버터':10,'소금':5}],['고구마치즈','🍠',{'고구마':40,'모짜렐라':20}],['초코바나나','🍌',{'초코':25,'바나나':30}],
 ['허니땅콩','🥜',{'땅콩버터':30,'꿀':15}],['딸기크림치즈','🍓',{'크림치즈':30,'딸기잼':20}],['녹차팥','🍵',{'녹차':15,'팥앙금':40}],['흑임자꿀','⚫',{'흑임자':25,'꿀':15,'호두':10}],
 ['콘치즈','🌽',{'옥수수':35,'모짜렐라':25,'버터':5}],['솔티카라멜','🍬',{'카라멜':35,'소금':5,'버터':10}],['시나몬고구마','🟤',{'고구마':45,'시나몬':5,'꿀':10}]].map(([n,e,o])=>({n,e,g:mk(o)}));
/* 🌟 히든: 재료·그램이 정확히 (정답이 그대로 보이지 않게 살짝 감춰 둠) */
const HID=(()=>{try{return JSON.parse(decodeURIComponent(escape(atob('d1Xf1IjOigTMiwSN6IiMxICL1ojIwEjIsAjM6ICNisnOicmIsISpU+J8iojIlJCLiUburTrlsXptrDCtWyOqquOpKyuI6IibisHL91XNxojI3EjIsUjOiITMiwCMxojIwEjIsUzM6ICMisnOicmIsISmM+J8iojIlJCLiUburTrlsXptrDCpwuOuayOqyquI6Iibis3W'.split('').reverse().join('')))))}catch(e){return[]}})();
const RG=[[4.5,6.5],[3.5,6],[.8,1.8],[5.5,7.5],[2.5,4.5]],WT=[9,7,12,7,7];
const stars=sc=>sc>=88?4:sc>=78?3:sc>=55?2:1;
const keys=g=>Object.keys(g).map(Number).filter(k=>g[k]>0);
function profile(g){const ks=keys(g);let T=0;const P=[0,0,0,0,0];for(const k of ks){T+=g[k];for(let a=0;a<5;a++)P[a]+=g[k]*I[k][2][a]}if(T)for(let a=0;a<5;a++)P[a]/=T;return{P,T,ks}}
const domAx=g=>{const {P}=profile(g);let b=0;for(let a=1;a<5;a++)if(P[a]-RG[a][0]>P[b]-RG[b][0])b=a;return b};
/* 맛 평가: {st(1~5, 6=🌟), sc, mp, hid, worst, hint} */
function rate(g){const {P,T,ks}=profile(g);if(!ks.length)return{st:0,sc:0};
 let sc=100,worst=null,wd=0;for(let a=0;a<5;a++){const [lo,hi]=RG[a];const d=P[a]<lo?lo-P[a]:P[a]>hi?P[a]-hi:0;const pen=d*WT[a];sc-=pen;if(pen>wd){wd=pen;worst=[a,P[a]<lo?-1:1]}}
 if(T<25){sc-=(25-T)*1.2;if(!worst||wd<(25-T)*1.2)worst=['few']}if(T>120){sc-=(T-120)*.6;worst=['many']}
 let syn=0,np=0;const pr=(a,b)=>g[a]&&g[b]&&g[a]/g[b]<=4&&g[b]/g[a]<=4;for(const [a,b,s] of PAIR)if(pr(a,b)){syn+=s;np++}for(const [a,b,s] of BAD)if(g[a]&&g[b])syn+=s*2;
 if(ks.length===4&&np<2)sc-=10;if(ks.length===1)sc-=8;sc=np?sc+Math.min(16,syn):Math.min(84,sc+Math.min(0,syn));
 const near=t=>{const tk=keys(t);if(tk.length!==ks.length||!tk.every(k=>g[k]))return 99;return Math.max(...tk.map(k=>Math.abs(g[k]-t[k])))};
 const dirH=t=>{const tk=keys(t).sort((a,b)=>Math.abs(g[b]-t[b])-Math.abs(g[a]-t[a]));const k=tk[0];return{k,dir:g[k]>t[k]?-1:1}};
 const subOf=t=>{const tk=keys(t);return ks.length<tk.length&&ks.length>=2&&ks.every(k=>t[k]&&Math.abs(g[k]-t[k])<=15)?tk.find(k=>!g[k]):-1};
 let hint=null;
 for(const h of HID){const d=near(h.g);if(d===0)return{st:6,sc,hid:h.n,e:h.e};if(d<=20){hint=Object.assign({h:'hnear'},dirH(h.g));break}const m=subOf(h.g);if(m>=0&&ks.length>=3&&!hint){const v=I[m][2];hint={h:'hmiss',ax:v.indexOf(Math.max(...v))}}}
 for(const t of MP){const d=near(t.g);if(d<=5)return{st:5,sc,mp:t.n,e:t.e};if(hint&&hint.h[0]==='h')continue;
  if(d<=20){hint=Object.assign({h:'near'},dirH(t.g));continue}
  const m=subOf(t.g);if(m>=0&&!(hint&&hint.h==='near')){const v=I[m][2];hint={h:'miss',ax:v.indexOf(Math.max(...v))}}
  const tk=keys(t.g);if(!hint&&ks.length===tk.length+1&&tk.every(k=>g[k]&&Math.abs(g[k]-t.g[k])<=15))hint={h:'extra'}}
 return{st:stars(sc),sc,P,worst,hint}}
const jo=(w,a,b)=>{const c=w.charCodeAt(w.length-1)-44032;return w+(c>=0&&c<11172&&c%28?a:b)};
function say(r){if(r.st===6)return'…!! 이건 전설의 맛이에요 🌟';if(r.st===5)return'이건 명작이에요!! 😍';const h=r.hint;
 if(h&&(h.h==='hnear'))return'🌟 전설의 냄새가… '+jo(I[h.k][0],'을','를')+' 아주 조금만 '+(h.dir<0?'줄여 봐요':'늘려 봐요');
 if(h&&h.h==='hmiss')return'🌟 뭔가 특별한 게 될 것 같아요… '+AXA[h.ax]+' 게 하나 더 있으면!';
 if(h&&h.h==='near'&&r.sc>=55)return'거의 다 왔어요! '+jo(I[h.k][0],'을','를')+' 조금만 '+(h.dir<0?'줄여 봐요':'늘려 봐요');
 if(h&&h.h==='miss'&&r.sc>=55)return'맛있는데… 뭔가 '+AXA[h.ax]+' 게 하나 빠진 느낌이에요';
 if(h&&h.h==='extra'&&r.sc>=55)return'좋은데 뭔가 하나가 방해해요 🤔';
 const w=r.worst;if(w&&w[0]==='few')return'속이 너무 적어요 🥲';if(w&&w[0]==='many')return'속이 터졌어요! 💥 너무 많아요';
 if(r.st>=4)return'오, 이거 괜찮은데요? 👍 '+(w?['단맛','고소함','짠맛','촉촉함','향'][w[0]]+(w[1]<0?'만 조금 더 있으면…':'만 조금 덜하면…'):'');
 if(w)return w[1]<0?['조금 더 달면 좋겠어요','조금 더 고소하면 좋겠어요','살짝 짭짤하면 더 맛있겠어요','좀 퍽퍽해요. 촉촉했으면…','향이 심심해요'][w[0]]:['너무 달아요!','고소한 맛이 너무 세요','짜요! 🥵','너무 질척해요','향이 너무 세요'][w[0]];
 return r.st>=3?'맛있어요! 😋 잘 어울리는 재료 짝을 찾으면 더 좋아져요':'음… 😐'}
const SL=['','⭐','⭐⭐','⭐⭐⭐','⭐⭐⭐⭐','⭐⭐⭐⭐⭐','🌟'];
const sTxt=st=>st===6?'🌟 히든':SL[st]||'';
const PM=[0,-.05,-.05,0,.07,.15,.25],SLM=[1,.7,.85,1,1.1,1.2,1.3];
const dayK=()=>Math.floor((Date.now()+9*3600e3)/864e5),trend=()=>Math.floor((dayK()+3)/7)%5;
const gTxt=g=>keys(g).map(k=>I[k][1]+I[k][0]+' '+g[k]+'g').join(' · ');
const mainK=g=>keys(g).sort((a,b)=>g[b]-g[a])[0];
const autoName=(g,r)=>r.mp||r.hid||(keys(g).sort((a,b)=>g[b]-g[a]).slice(0,2).map(k=>I[k][0]).join('')+' 붕어빵').slice(0,12);
/* ---------- 저장 ---------- */
function ensure(save){if(!save||!save.name)return null;let r=save.rcp;
 if(!r||typeof r!=='object'){const old=(save.days|0)>0;r=save.rcp={v:V,tk:3,L:[],sig:null,sl:{},n:0,dex:{},fr:old?1:0,old:old?1:0};
  if(old){const h={id:++r.n,n:'우리 가게 붕어빵',g:{0:40},st:3,ax:-1,h:1,t:Date.now()};r.L.push(h);r.sig=h.id;r.sg={st:3,ax:-1}}}
 if(!Array.isArray(r.L))r.L=[];if(!r.sl||typeof r.sl!=='object')r.sl={};if(!r.dex||typeof r.dex!=='object')r.dex={};r.tk=Math.max(0,Math.min(TK_MAX,r.tk|0));return r}
const byId=(r,id)=>r.L.find(x=>x.id===id);
function setSig(save,id){const r=save.rcp,x=byId(r,id);if(!x)return;r.sig=id;r.sg={st:x.st,ax:x.ax}}
function tick(save){const r=ensure(save);if(!r)return null;if(r.tk>=TK_MAX)return{full:1,tk:r.tk};r.tk++;return{tk:r.tk}}
/* 도와주기 칸: 기본 맛 대신 내 레시피 (가게 도와주기 run에만 넣어요) */
function rx(save,nf){const r=save&&save.rcp;if(!r||!r.sl)return null;const R=BP2.R;let o=null;
 for(const f of Object.keys(r.sl)){const fi=+f;if(!(fi<nf))continue;const x=byId(r,r.sl[f]);if(!x)continue;const b=R.menu[fi],n=keys(x.g).length,p=Math.round(b.p*SLM[x.st]);
  (o=o||{})[fi]=Object.assign({},b,{n:x.n,e:x.e||I[mainK(x.g)][1],col:I[mainK(x.g)][3],p,c:Math.round(p*.3),t:b.t*(1+.04*(n-2)),w:Math.max(.025,b.w*(1-.08*(n-2))),rcp:x.id})}
 return o}
const sigInfo=save=>{const r=save&&save.rcp;if(!r||!r.sig)return null;const x=byId(r,r.sig);if(!x)return null;const tr=trend();let m=PM[x.st]||0;const hot=x.st>=3&&x.ax===tr;if(hot)m+=.05;return{x,m:Math.min(.3,m),hot,tr}};
/* ---------- 화면 ---------- */
let api=null,el=null,tab='make',sel={},res=null,firstCb=null,firstMode=false,askDel=0;
const css=`#rcv{z-index:8}#rcv .rg{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin:4px 0 6px}#rcv .rg button{height:52px;padding:0;font-size:12px;line-height:1.1;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 3px 0 #e0c4a0;border-radius:12px}#rcv .rg button b{font-size:21px;font-weight:400}#rcv .rg button.on{background:#ffd76a;box-shadow:0 3px 0 #d9a020}#rcv .rg button:disabled{opacity:.35}
#rcv .sr{display:flex;align-items:center;gap:6px;background:#fff6e6;border-radius:12px;padding:4px 8px;margin:4px 0;font-size:17px}#rcv .sr span{flex:1;text-align:left}#rcv .sr button{width:42px;height:38px;padding:0;font-size:20px;box-shadow:0 3px 0 #e0c4a0}#rcv .sr i{font-style:normal;min-width:48px;font-weight:700}
#rcv .rres{background:#fff3d6;border-radius:16px;padding:10px;margin:6px 0;font-size:16px;line-height:1.5}#rcv .rres .st{font-size:30px;letter-spacing:1px}#rcv .rres .say{background:#fff;border-radius:14px;padding:8px 10px;margin-top:6px;text-align:left}
#rcv .ml{background:#fff6e6;border-radius:14px;padding:8px 10px;margin:6px 0;text-align:left;font-size:15px;line-height:1.45}#rcv .ml.sig{background:#ffe9a8;border:2px solid #f0b030}#rcv .ml .bt{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}#rcv .ml .bt button{height:36px;padding:0 10px;font-size:14px;box-shadow:0 3px 0 #e0c4a0}
#rcv .dx{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}#rcv .dx div{background:#fff6e6;border-radius:12px;padding:8px;font-size:15px}#rcv .dx div.got{background:#ffe9a8}
#rcv input{height:46px;font-size:20px;margin:6px 0}#rcv .tk{display:inline-block;background:#fff0c0;border-radius:14px;padding:3px 10px;font-size:15px}`;
function mount(){if(el)return el;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 el=document.createElement('div');el.id='rcv';el.className='ov sh';el.innerHTML='<div class="card" style="top:14px;height:772px;padding:12px;display:flex;flex-direction:column"><h2 id="rch" style="margin:0 0 4px;font-size:25px"></h2><div id="rct" class="rtabs" style="margin-bottom:6px"><button data-t="make">🍳 만들기</button><button data-t="list">📋 내 메뉴</button><button data-t="dex">📖 도감</button></div><div id="rcb" style="flex:1;overflow:auto;-webkit-overflow-scrolling:touch"></div><button id="rcx" class="big sm" style="height:48px;margin-top:6px">닫기</button></div>';
 (document.getElementById('box')||document.body).appendChild(el);
 el.querySelectorAll('#rct button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;res=null;askDel=0;draw();api.snd('tap')});
 el.querySelector('#rcx').onclick=()=>close();return el}
const $$=id=>el.querySelector('#'+id);
const S=()=>api.save();
const locked=()=>{const s=S(),r=s.rcp;return !r.old&&(s.days|0)<3};
function open(t){const s=S();if(!ensure(s))return;mount();firstMode=false;tab=t||'make';res=null;sel={};askDel=0;api.hide();el.style.display='block';draw()}
function first(cb){const s=S();if(!ensure(s)){cb&&cb();return}mount();firstMode=true;firstCb=cb;res=null;sel={};el.style.display='block';draw()}
function close(){el.style.display='none';if(firstMode){firstMode=false;const c=firstCb;firstCb=null;c&&c();return}api.home()}
function draw(){const s=S(),r=s.rcp;$$('rct').style.display=firstMode?'none':'flex';el.querySelectorAll('#rct button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
 $$('rcx').style.display=firstMode&&!res?'none':'block';$$('rcx').textContent=firstMode?'나중에 할게요':'닫기';
 $$('rch').innerHTML=firstMode?'🍳 우리 가게 첫 메뉴!':'🧪 레시피 연구소 <span class="tk">🎫 '+r.tk+'/'+TK_MAX+'</span>';
 const B=$$('rcb');if(firstMode||tab==='make')B.innerHTML=makeH();else if(tab==='list')B.innerHTML=listH();else B.innerHTML=dexH();bind()}
function poolIdx(){return firstMode||(!S().rcp.fr)?[K['팥앙금'],K['버터'],K['고구마'],K['모짜렐라']]:I.map((x,i)=>i)}
function makeH(){const s=S(),r=s.rcp,fm=firstMode||!r.fr;
 if(!fm&&locked())return'<div class="sum" style="text-align:center;font-size:17px;margin-top:20px">🔒 레시피 연구소는<br><b>도와주기를 3번</b> 하면 열려요<br><small>(지금 '+Math.min(3,s.days|0)+'/3) · 그동안 시식권 🎫이 모여요</small></div>';
 const pool=poolIdx(),nSel=keys(sel).length,max=fm?2:4;let h='';
 if(res)return resH();
 h+='<div class="ht" style="text-align:center;margin:2px 0;font-size:15px">'+(fm?'재료 <b>2가지</b>를 고르고 양을 정해요. 우리 가게만의 메뉴가 돼요!':'재료를 <b>최대 4가지</b> 고르고 양(5~50g)을 정해요 · 손님 힌트를 잘 들어 보세요')+'</div>';
 h+='<div class="rg" style="grid-template-columns:repeat('+(fm?4:5)+',1fr)">'+pool.map(k=>'<button data-k="'+k+'" class="'+(sel[k]?'on':'')+'"'+(!sel[k]&&nSel>=max?' disabled':'')+'><b>'+I[k][1]+'</b>'+I[k][0]+'</button>').join('')+'</div>';
 const ks=keys(sel);let T=0;ks.forEach(k=>T+=sel[k]);
 h+=ks.map(k=>'<div class="sr"><span>'+I[k][1]+' '+I[k][0]+'</span><button data-m="'+k+'">−</button><i>'+sel[k]+'g</i><button data-p="'+k+'">+</button></div>').join('');
 if(ks.length)h+='<div style="font-size:14px;opacity:.75;margin:2px 0">속 전체 '+T+'g</div>';
 const can=fm?ks.length===2:(ks.length>=1&&r.tk>0);
 h+='<button id="rgo" class="big" style="height:54px"'+(can?'':' disabled')+'>'+(fm?'🍳 구워 보기':'🍳 시식하기 (🎫 1장)')+'</button>';
 if(!fm&&r.tk<=0)h+='<div class="ht" style="text-align:center;font-size:14px">🎫 시식권이 없어요 · <b>도와주기 한 판마다 1장</b> 생겨요</div>';
 if(!fm){const si=sigInfo(s);h+='<div class="ht" style="font-size:13px;opacity:.75;text-align:center">이번 주 유행: <b>'+AXA[trend()]+' 맛</b> 🔥 · 대표 메뉴가 유행 맛이면 붕어빵 값 +5%</div>'}
 return h}
function resH(){const x=res,r=x.r,best=x.saved;let h='<div class="rres"><div class="st">'+(r.st===6?'🌟':SL[r.st])+'</div>';
 if(r.st>=5)h+='<div style="font-size:20px;font-weight:700">'+(r.e||'')+' '+(r.mp||r.hid)+'</div>';
 h+='<div style="font-size:14px;opacity:.75">'+gTxt(x.g)+'</div><div class="say">'+x.c+' '+say(r)+'</div></div>';
 if(best)return h+'<div class="sum" style="text-align:center">📋 <b>'+best+'</b> 내 메뉴에 올렸어요!</div><button id="rag" class="big">'+(firstMode?'🏪 이 메뉴로 장사 시작!':'🍳 또 만들기')+'</button>'+(firstMode?'':'<button id="rli" class="big sm">📋 내 메뉴 보기</button>');
 const fm=firstMode;h+='<input id="rnm" maxlength="12" value="'+autoName(x.g,r).replace(/"/g,'')+'" placeholder="메뉴 이름">';
 h+='<button id="rsv" class="big">'+(fm?'📋 이 이름으로 메뉴 만들기':'📋 내 메뉴에 올리기')+'</button>'+(fm?'':'<button id="ragn" class="big sm">↩️ 양 다시 조절하기</button>');
 return h}
function listH(){const s=S(),r=s.rcp,si=sigInfo(s);let h='';
 h+='<div class="sum" style="font-size:15px">'+(si?'👑 대표 메뉴 <b>'+si.x.n+'</b> '+sTxt(si.x.st)+'<br>→ 붕어빵 값 <b>'+(si.m>=0?'+':'')+Math.round(si.m*100)+'%</b>'+(si.hot?' (🔥 이번 주 유행 '+AXA[si.tr]+' 맛 포함)':' · 이번 주 유행: '+AXA[si.tr]+' 맛'):'👑 대표 메뉴를 정하면 붕어빵 값이 달라져요 (⭐3 그대로 · ⭐4 +7% · ⭐5 +15% · 🌟 +25%)')+'</div>';
 const nf=Math.max(1,Math.min(s.nfUse||1,s.nf||1));
 if(!r.L.length)h+='<div class="ht" style="text-align:center">아직 메뉴가 없어요. 🍳 만들기에서 만들어 봐요!</div>';
 r.L.slice().sort((a,b)=>b.st-a.st||b.t-a.t).forEach(x=>{const sl=Object.keys(r.sl).filter(f=>r.sl[f]===x.id).map(f=>+f);
  h+='<div class="ml'+(r.sig===x.id?' sig':'')+'"><b>'+(x.e||I[mainK(x.g)][1])+' '+x.n+'</b> '+sTxt(x.st)+(r.sig===x.id?' 👑':'')+(sl.length?' · 🙋 '+sl.map(f=>(f+1)+'번 칸').join(','):'')+'<br><small>'+gTxt(x.g)+' · '+(AXA[x.ax]?AXA[x.ax]+' 맛':'기본 맛')+'</small>'+
   '<div class="bt">'+(r.sig!==x.id?'<button data-sig="'+x.id+'">👑 대표로</button>':'')+Array.from({length:nf},(_,f)=>'<button data-sl="'+x.id+'" data-f="'+f+'">'+(sl.includes(f)?'✔ ':'')+'🙋 '+(f+1)+'번 칸</button>').join('')+(r.sig!==x.id?'<button data-del="'+x.id+'">'+(askDel===x.id?'정말 지울까요?':'🗑️')+'</button>':'')+'</div></div>'});
 h+='<div class="ht" style="font-size:13px;opacity:.7;text-align:center">🙋 칸: 도와주기 아래 맛 버튼 자리에 내 메뉴가 나와요 (그 칸 원래 맛 값 기준 ⭐3 ×1.0 · ⭐4 ×1.1 · ⭐5 ×1.2 · 🌟 ×1.3) · 다시 누르면 원래 맛으로</div>';
 return h}
function dexH(){const r=S().rcp;const got=MP.filter(t=>r.dex[t.n]).length,hg=HID.filter(t=>r.dex[t.n]).length;
 let h='<div class="sum" style="text-align:center">📖 명작 레시피 <b>'+got+'/'+MP.length+'</b> · 🌟 히든 <b>'+hg+'/'+HID.length+'</b></div><div class="dx">';
 MP.forEach(t=>{const ok=r.dex[t.n];h+='<div class="'+(ok?'got':'')+'">'+(ok?t.e+' <b>'+t.n+'</b><br>⭐⭐⭐⭐⭐':'❓ ???<br><small>'+AXA[domAx(t.g)]+' 맛 쪽 명작</small>')+'</div>'});
 HID.forEach(t=>{const ok=r.dex[t.n];h+='<div class="'+(ok?'got':'')+'">'+(ok?t.e+' <b>'+t.n+'</b><br>🌟 히든':'🌟 ???<br><small>전설의 레시피</small>')+'</div>'});
 return h+'</div><div class="ht" style="font-size:13px;opacity:.7;text-align:center">명작은 재료가 맞고 양이 정답에 가까우면 돼요 · 히든은 딱 맞아야 해요</div>'}
const CU=['🐻','🐰','🦊','🐱','🐼','🐶','🐹'];
function bind(){const s=S(),r=s.rcp,B=$$('rcb'),fm=firstMode||!r.fr,max=fm?2:4;
 B.querySelectorAll('.rg button').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(sel[k])delete sel[k];else if(keys(sel).length<max)sel[k]=fm?20:15;api.snd('tap');draw()});
 B.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const k=+b.dataset.m;sel[k]=Math.max(5,sel[k]-5);api.snd('tap');draw()});
 B.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const k=+b.dataset.p;sel[k]=Math.min(50,sel[k]+5);api.snd('tap');draw()});
 const go=$$('rgo');if(go)go.onclick=()=>{const g=Object.assign({},sel);if(!keys(g).length)return;if(!fm){if(r.tk<=0)return;r.tk--}
  let rr=rate(g);if(fm&&rr.st<3)rr=Object.assign({},rr,{st:3,fl:1});res={g,r:rr,c:CU[Math.floor(Math.random()*CU.length)],saved:null};
  if(rr.st>=5){const nm=rr.mp||rr.hid;const nw=!r.dex[nm];r.dex[nm]=1;api.confetti(rr.st===6?200:140);api.snd('fanfare');if(nw)api.toast((rr.st===6?'🌟 히든 레시피 발견! ':'📖 명작 발견! ')+nm)}else if(rr.st>=4){api.confetti(60);api.snd('win')}else api.snd(rr.st>=3?'coins':'no');
  r.tries=(r.tries|0)+1;api.store();draw()};
 const sv=$$('rsv');if(sv)sv.onclick=()=>{let n=($$('rnm').value||'').trim().slice(0,12);if(!n)n=autoName(res.g,res.r);if(window.BADW&&BADW.bad(n)){api.toast('다른 이름을 써 주세요 🙏');return}
  if(r.L.length>=MAXL){api.toast('메뉴는 '+MAXL+'개까지예요 · 📋 내 메뉴에서 하나 지워 주세요');return}
  const x={id:++r.n,n,g:res.g,st:res.r.st,ax:domAx(res.g),v:V,t:Date.now()};if(res.r.e)x.e=res.r.e;r.L.push(x);
  if(firstMode||!r.fr){r.fr=1;r.sl[0]=x.id;setSig(s,x.id);if(window.FUNQ)try{(window.FUNQ).push('s7');window.FUNGO&&FUNGO()}catch(e){}}
  else{const si=sigInfo(s);if(!si||x.st>si.x.st){setSig(s,x.id);api.toast('👑 대표 메뉴가 '+n+'(으)로 바뀌었어요!')}}
  res.saved=n;api.store();api.snd('coins');draw()};
 const ag=$$('ragn');if(ag)ag.onclick=()=>{res=null;draw()};
 const ra=$$('rag');if(ra)ra.onclick=()=>{if(firstMode){firstMode=false;el.style.display='none';const c=firstCb;firstCb=null;api.toast('🏪 '+(byId(r,r.sig)||{n:''}).n+' · 도와주기에서 손님이 주문해요!');c&&c();return}res=null;sel={};draw()};
 const rl=$$('rli');if(rl)rl.onclick=()=>{tab='list';res=null;draw()};
 B.querySelectorAll('[data-sig]').forEach(b=>b.onclick=()=>{setSig(s,+b.dataset.sig);api.store();api.snd('win');api.toast('👑 대표 메뉴를 바꿨어요');draw()});
 B.querySelectorAll('[data-sl]').forEach(b=>b.onclick=()=>{const id=+b.dataset.sl,f=b.dataset.f;if(r.sl[f]===id)delete r.sl[f];else r.sl[f]=id;api.store();api.snd('tap');draw()});
 B.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const id=+b.dataset.del;if(askDel!==id){askDel=id;draw();return}r.L=r.L.filter(x=>x.id!==id);for(const f of Object.keys(r.sl))if(r.sl[f]===id)delete r.sl[f];askDel=0;api.store();draw()})}
window.RCP={V,I,MP,HID,rate,say,ensure,tick,rx,setSig,sigInfo,trend,open,first,stars,keys,TK_MAX,PM,SLM,AXA,init(a){api=a},isOpen:()=>!!el&&el.style.display==='block'};
})();
