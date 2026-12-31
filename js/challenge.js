/* ===== 화면·저장·조작 (규칙은 위의 BP2에서만 계산) ===== */
(()=>{
const B=BP2,R=B.R,W=450,H=800,$=id=>document.getElementById(id),cv=$('cv'),cx=cv.getContext('2d'),fmt=B.fmt,KEY='bungeoppang2Pub1',VER='6.87.0';
let save={};try{save=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
save=Object.assign({nick:'',sub:{id:0,stage:0,net:0},snd:true,runs:0,clears:0,best:{stage:0,net:0},week:{id:0,stage:0,net:0},free:{stage:0,net:0},run:null},save);
/* 규칙이 바뀌기 전에 하던 판은 이어서 할 수 없어요 (순위표 검증이 맞지 않아서) */
let oldRun=false;if(save.run&&save.run.run&&save.run.run.sv!==B.SIMV){save.run=null;oldRun=true}
const store=()=>{if(window.__noStore)return;/* 기록 옮겨 받는 중엔 덮어쓰지 않기 */SAFESET(KEY,JSON.stringify(save))};
const wid=()=>B.weekId(Date.now()),weekSeed=()=>B.weekSeed(wid());
let run=null,s=null,scr='menu',paused=false,acc=0,last=0,ui=null;let lastQ=null;
const MODE=m=>m==='week'?'이번 주 판':'연습 판';
let A=null;

/* ---------- 소리 ---------- */
/* js/audio.js 공용 소리 (음악·효과음). 옛 설정 '소리 꺼짐'은 효과음 꺼짐으로 한 번 옮겨요 */
const AU=window.AUDIO;const au=()=>{if(AU)AU.unlock()};
const snd=(k,o)=>{if(AU)AU.sfx(k,o||{combo:s?s.combo:0})};
const mus=n=>{if(AU)AU.music(n)};
if(save.snd===false&&AU){try{if(!localStorage.getItem('bpAudio'))AU.set('fx',0)}catch(e){}}

/* ---------- 화면 전환 ---------- */
const show=n=>{$('over').classList.toggle('nov',!!(run&&run.nov));['qm','menu','shop','over','pause','set','how','nick','lb','rv','wel','goal','nwk','qdx'].forEach(i=>$(i).style.display=i===n?'block':'none');$('home').style.display=scr==='game'?'block':'none';$('toast').classList.toggle('top',scr==='game'||scr==='tut'||scr==='demo')};
function toast(t){const e=$('toast');e.textContent=t;e.style.opacity=1;clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.opacity=0,Math.min(4800,1500+String(t).length*55))}
function ask(btn,label,fn){if(btn.dataset.a!=='1'){btn.dataset.a='1';btn.dataset.o=btn.textContent;btn.textContent=label;setTimeout(()=>{if(btn.dataset.a==='1'){btn.dataset.a='0';btn.textContent=btn.dataset.o}},3000)}else{btn.dataset.a='0';btn.textContent=btn.dataset.o;fn()}}
const esc=t=>String(t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
/* 체크포인트: 10단계마다 그 순간의 판을 저장해 두고, 죽으면 거기서 다시 */
const cpOK=()=>save.cp&&save.cp.wid===wid()&&save.cp.run&&save.cp.run.sv===B.SIMV;
const clone=o=>JSON.parse(JSON.stringify(o));
function startFromCp(){if(!cpOK())return;au();run=clone(save.cp.run);pityApply();save.runs++;save.run={run};store();startDay();toast('🔁 '+(save.cp.stage+1)+'단계부터 다시! 화이팅 🔥')}
function renderMenu(){stnFill();
 if(save.run&&save.run.run&&save.run.run.over){run=save.run.run;record();save.run=null;store();run=null}
 const sr=save.run,wk=save.week.id===wid()?save.week:{stage:0,net:0};
 $('mw').innerHTML=(save.nick?'<span class="pill">🙂 '+esc(save.nick)+'</span>':'')+'<span class="pill">🏅 이번 주 '+wk.stage+'단계</span>';mus('menu');bkGift();if(window.MEDAL&&wk.stage)medalGet(wk.stage);if(window.MEDAL&&wid()>=MEDAL.WK)$('mw').innerHTML+='<a class="pill" href="shop.html?medal=1" style="background:#fff0c0;text-decoration:none;color:inherit">🏅 '+MEDAL.get().n+' 상점 ›</a>';{let sh=null;try{sh=JSON.parse(localStorage.getItem('bpShopPubV1'))}catch(e){}const dk=Math.floor((Date.now()+9*3600e3)/864e5);if(sh&&sh.name&&(!sh.att||(sh.att.last|0)<dk))$('mw').innerHTML+='<a class="pill" href="shop.html" style="background:#e8f4ff;text-decoration:none;color:inherit">📅 출석 선물 받기 ›</a>'}$('ver').textContent='v'+VER+' · 이번 주 판 #'+wid();
 {const wr=B.wkRule(wid());$('mi').innerHTML=wr?'<span style="display:inline-block;background:#fff0c8;border-radius:14px;padding:4px 12px;margin-bottom:4px">📅 이번 주 규칙: '+wr.e+' <b>'+wr.n+'</b></span><br><small>'+wr.d+'</small><br><small style="opacity:.7">모두 같은 규칙 · 순위표에서 겨뤄요</small>':'컷트라인을 넘기며 몇 단계까지 갈까요? 🔥<br><small style="opacity:.7">이번 주엔 모두 같은 손님 · 순위표에서 겨뤄요</small>'}
 if(sr&&sr.run&&!sr.run.over&&sr.run.mode==='week'&&sr.run.wid===wid()){$('m1').textContent='▶ 이어서 하기 · '+sr.run.day+'일차';$('m5').style.display='block';$('m5').textContent='🆕 처음부터 다시 시작'}
 else if(cpOK()){$('m1').textContent='▶ 이번 주 판 1단계부터';$('m5').style.display='block';$('m5').textContent='🔁 '+(save.cp.stage+1)+'단계부터 다시 (체크포인트)'}
 else{$('m1').textContent='▶ 이번 주 판 시작';$('m5').style.display='none'}}
/* 🧭 12/2 첫날 길(퍼널) 재기: 처음 온 기기가 어느 단계까지 갔는지 단계마다 한 번만 (stat.js가 서버에 보냄, 12/2 이후 처음 온 기기만) */const fun=k=>{try{(window.FUNQ=window.FUNQ||[]).push(k);if(window.FUNGO)window.FUNGO()}catch(e){}};fun('c1');
/* ⚡ 12/11 사용자 '처음 챌린지 화면이 단판으로 · 50단계 챌린지와 화면 구분 · 단판 순위 나오게': 첫 화면 #qm(단판), 50단계는 #menu */
let homeScr='qm';
function toQm(){scr='menu';s=null;paused=false;homeScr='qm';lastMode='quick';renderQm();show('qm')}
function to50(){scr='menu';s=null;paused=false;homeScr='menu';lastMode='week';renderMenu();show('menu')}
function toMenu(){if(lastMode==='quick'){toQm();return}to50()}
async function renderQm(){const q=qWk();renderQmf();{const p=qpS(),met=QALL.filter(a=>p.an[a]).length;$('qlv').innerHTML='<span>🔥 Lv <b>'+p.lv+'</b></span>'+qBar(p,74)+'<span class="qnx">다음 '+qRwH(p.lv+1).split(' · ')[0].replace('가게 코인','코인')+'</span><button id="qdxb">🐾 '+met+'/'+QALL.length+'</button>';$('qdxb').onclick=()=>{snd('pop');openQdx()}}$('qmb').innerHTML=q.sc?'이번 주 내 최고 <b style="font-size:20px;color:#c0397a">'+fmt(q.sc)+'</b> · ⚡ '+(q.lv+1)+'단계':'아직 기록이 없어요 · 첫 판을 해 봐요!';$('qver').textContent='v'+VER;
 const L=$('qml');let lb=LB();if(!lb&&!window.LB){L.innerHTML='<p class="ht">불러오는 중…</p>';lb=await waitLB(()=>scr==='menu'&&homeScr==='qm');if(scr!=='menu'||homeScr!=='qm')return}if(!lb||!lb.qtop){L.innerHTML='<p class="ht">순위표를 불러올 수 없어요</p>';return}L.innerHTML='<p class="ht">불러오는 중…</p>';let rows=null;try{rows=await lb.qtop(wid())}catch(e){}
 if(scr!=='menu'||homeScr!=='qm')return;if(!rows){L.innerHTML='<p class="ht">불러오지 못했어요</p>';return}if(!rows.length){L.innerHTML='<p class="ht">아직 아무도 없어요. 첫 번째 주인공이 되어 보세요! ⚡</p>';return}
 const me=lb.uid;L.innerHTML='';rows.slice(0,5).forEach((r,i)=>{const d=document.createElement('div');d.className='qr'+(r.u===me?' me':'');d.innerHTML='<i>'+(i<3?['🥇','🥈','🥉'][i]:(i+1))+'</i><span></span><em>'+fmt(r.sc)+'</em>';d.querySelector('span').textContent=r.n;L.appendChild(d)});
 const mi=rows.findIndex(r=>r.u===me);if(mi>=5){const d=document.createElement('div');d.className='qr me';d.innerHTML='<i>'+(mi+1)+'</i><span>나</span><em>'+fmt(rows[mi].sc)+'</em>';L.appendChild(d)}}
function openQlb(){lbWk=2;$('lbtabs').style.display='none';$('lbtt').textContent='⚡ 무한 굽기 순위표';show('lb');renderLb()}
/* 🔥 12/19 무한 굽기 성장 (통계: 신규 23명 다음 날 0명 · 사용자 '게임 자체에 다시 올 이유가 없다 · 니 맘대로 다 해봐'):
   판마다 굽기 경험치 → 레벨마다 새 손님(동물)·새 틀 모양·새 거리·가게 코인이 하나씩 열려요. 손님 도감 · ✨ 반짝 손님(3%) · 오늘 첫 판 경험치 2배.
   점수·순위·기록 재생은 그대로(보이는 것만 바뀌어요). 저장 save.qp {xp,lv,an:{동물:대접 수},rr:{동물:반짝},d:오늘 첫 판 날짜} */
const QAN0=['🐶','🐱','🐰','🐻','🐹','🐧'];
const ANM={'🐶':['강아지','dog'],'🐱':['고양이','cat'],'🐰':['토끼','rabbit'],'🐻':['곰','bear'],'🐹':['햄스터','hamster'],'🐧':['펭귄','penguin'],'🦊':['여우','fox'],'🐼':['판다','panda'],'🐸':['개구리','frog'],'🐯':['호랑이','tiger'],'🐵':['원숭이','monkey'],'🦁':['사자','lion'],'🐿️':['다람쥐','squirrel'],'🍁':['레서판다','redpanda'],'🦔':['고슴도치','hedgehog'],'🦆':['오리','duck'],'🐑':['양','sheep'],'🦝':['너구리','raccoon'],'🦌':['사슴','deer'],'🦦':['수달','otter'],'🦉':['부엉이','owl'],'🐮':['소','cow'],'🐷':['돼지','pig'],'🐨':['코알라','koala']};
const QALL=Object.keys(ANM),MSN=['붕어 틀','동그라미 틀','네모 틀','세모 틀','하트 틀','별 틀','곰돌이 틀','구름 틀','왕관 틀'],LCN=['골목','공원','학교 앞','놀이공원'];
const QLV=[null,null,{an:'🦊'},{ms:4},{an:'🐼'},{loc:1},{an:'🐸'},{coin:3000},{an:'🐯'},{ms:1},{loc:2},{an:'🐵'},{ms:5},{an:'🦁'},{coin:5000},{loc:3},{an:'🐿️'},{ms:6},{an:'🍁'},{an:'🦔'},{ms:2,coin:8000},{an:'🦆'},{an:'🐑'},{ms:7},{an:'🦝'},{an:'🦌'},{ms:3},{an:'🦦'},{an:'🦉'},{ms:8},{an3:['🐮','🐷','🐨'],coin:20000}];
const QMAX=30,qNeed=L=>Math.round((60+40*Math.pow(L-1,1.5))/10)*10;
const qpS=()=>{if(!save.qp||typeof save.qp!=='object')save.qp={xp:0,lv:1,an:{},rr:{},d:''};return save.qp};
const qRw=l=>l<=QMAX?QLV[l]:{coin:3000};
function qUnl(L){const an=QAN0.slice(),ms=[0],loc=[0];for(let l=2;l<=Math.min(L,QMAX);l++){const r=QLV[l];if(!r)continue;if(r.an)an.push(r.an);if(r.an3)an.push(...r.an3);if(r.ms!=null)ms.push(r.ms);if(r.loc!=null)loc.push(r.loc)}return{an,ms,loc}}
const anImg=(a,z,f)=>'<img src="img/an_'+ANM[a][1]+'.webp?v='+(a==='🦉'||a==='🍁'?4:3)+'" alt="" style="width:'+z+'px;height:'+z+'px;object-fit:contain;vertical-align:middle'+(f||'')+'">';
function qRwH(l,big){const r=qRw(l),z=big?40:26,L=[];if(r.an)L.push(anImg(r.an,z)+' '+ANM[r.an][0]+' 손님');if(r.an3)L.push(r.an3.map(a=>anImg(a,z)).join('')+' '+r.an3.map(a=>ANM[a][0]).join('·')+' 손님');
 if(r.ms!=null)L.push('<img src="img/play/ms'+r.ms+'.webp?v=1" alt="" style="height:'+(z-4)+'px;vertical-align:middle"> '+MSN[r.ms]);if(r.loc!=null)L.push('<img src="img/play/st'+r.loc+'.webp?v=1" alt="" style="height:'+(z-2)+'px;border-radius:5px;vertical-align:middle"> '+LCN[r.loc]+' 거리');if(r.coin)L.push('🪙 가게 코인 '+fmt(r.coin));return L.join(' · ')}
function qPrep(){const p=qpS(),u=qUnl(p.lv);run.vAn=u.an;run.vMs=u.ms[u.ms.length-1];run.vLoc=u.loc[Math.floor(Math.random()*u.loc.length)];run.vRare=.03;run.vSeen=Object.assign({},p.an);run.vNew=u.an.slice().reverse().find(a=>!p.an[a])||null}
function qBar(p,w){const need=p.lv>=QMAX?qNeed(QMAX):qNeed(p.lv),pc=Math.min(100,Math.round(p.xp/need*100));return'<span class="qbar" style="width:'+(w||110)+'px"><i style="width:'+pc+'%"></i></span>'}
/* 판 끝: 경험치 계산 → 레벨 업 · 보상 */
function qGain(sc){const p=qpS(),td=new Date(Date.now()+324e5).toISOString().slice(0,10),first=p.d!==td,met=(ui&&ui.met)||{},rn=(ui&&ui.rareN)|0;
 let xp=Math.round(sc/200)+(s.perf|0)*2+rn*30;if(first)xp*=2;p.d=td;const lv0=p.lv,xp0=p.xp,news=[];let coin=0;
 for(const a in met)p.an[a]=(p.an[a]|0)+met[a];if(ui&&ui.rareA)for(const a of ui.rareA)p.rr[a]=(p.rr[a]|0)+1;
 p.xp+=xp;while(p.xp>=qNeed(p.lv)){p.xp-=qNeed(p.lv);p.lv++;news.push(p.lv);const r=qRw(p.lv);if(r.coin)coin+=r.coin}
 if(coin){try{localStorage.setItem('bpQCoin',String((parseInt(localStorage.getItem('bpQCoin'),10)||0)+coin))}catch(e){}}
 save.qfin=(save.qfin|0)+1;if(save.qfin===2)fun('v4');if(save.qfin===3)fun('v5');if(save.qfin===5)fun('v6');if(p.lv>=5)fun('v7');store();return{xp,first,lv0,xp0,news,rn}}
function qGainH(g){const p=qpS(),up=g.news.length,nl=p.lv+1;
 let h='<div class="sum qxp"><div style="display:flex;align-items:center;justify-content:center;gap:8px;font-weight:900;font-size:19px">🔥 굽기 Lv <span id="qlvn">'+(up?g.lv0:p.lv)+'</span>'+qBar(up?{lv:g.lv0,xp:g.xp0}:{lv:p.lv,xp:p.xp-g.xp},120)+'<span style="font-size:15px;color:#c0397a">+'+fmt(g.xp)+' XP</span></div>'+
  '<div style="font-size:12px;opacity:.75;margin-top:1px">'+(g.first?'☀️ 오늘 첫 판 경험치 2배 · ':'')+(g.rn?'✨ 반짝 손님 '+g.rn+' · ':'')+'잘 구울수록 많이 받아요</div>';
 if(up)h+='<div class="qup">🎉 레벨 업! Lv '+p.lv+'<div style="font-size:14px;font-weight:700;margin-top:2px;line-height:1.6">'+g.news.slice(-2).map(l=>qRwH(l)).join('<br>')+(g.news.length>2?' · 외 '+(g.news.length-2)+'개':'')+'</div></div>';
 h+='<div style="font-size:13px;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">다음 Lv '+nl+': '+qRwH(nl)+' <span style="opacity:.7">('+fmt(qNeed(p.lv)-p.xp)+' XP)</span></div></div>';return h}
function qAnimBar(g){const p=qpS();const b=document.querySelector('.qxp .qbar i');if(!b)return;const steps=[];if(g.news.length){steps.push(100);for(let i=1;i<g.news.length;i++)steps.push(100);steps.push(Math.round(p.xp/qNeed(p.lv)*100))}else steps.push(Math.round(p.xp/qNeed(p.lv)*100));
 let k=0;const go=()=>{if(k>=steps.length)return;const v=steps[k];b.style.transition='width .55s ease-out';b.style.width=v+'%';setTimeout(()=>{if(v===100&&k<steps.length-1){const n=$('qlvn');if(n)n.textContent=String(g.lv0+k+1);snd('combo');b.style.transition='none';b.style.width='0%';void b.offsetWidth}k++;go()},620)};setTimeout(go,350);if(g.news.length&&AU)setTimeout(()=>AU.sfx('cw',{n:30}),350+620*g.news.length)}
/* 🐾 손님 도감 (무한 굽기) */
$('qdxc').onclick=()=>{snd('tap');toQm()};
function openQdx(){const p=qpS(),u=qUnl(p.lv);let lvOf={};for(let l=2;l<=QMAX;l++){const r=QLV[l];if(r&&r.an)lvOf[r.an]=l;if(r&&r.an3)r.an3.forEach(a=>lvOf[a]=l)}
 const met=QALL.filter(a=>p.an[a]).length;
 $('qdxh').innerHTML='🔥 굽기 Lv <b>'+p.lv+'</b> '+qBar(p,120)+' <small>'+fmt(p.xp)+' / '+fmt(qNeed(p.lv))+' XP</small><br>🐾 만난 손님 <b>'+met+'</b> / '+QALL.length;
 $('qdxg').innerHTML=QALL.map(a=>{const op=u.an.includes(a),n=p.an[a]|0;return'<div class="qdc'+(op?'':' lk')+'">'+anImg(a,46,op?(n?'':';opacity:.45'):';filter:brightness(0);opacity:.22')+'<b>'+(op?ANM[a][0]:'Lv '+lvOf[a])+'</b><small>'+(op?(n?'🍞 '+n+(p.rr&&p.rr[a]?' ✨':''):'아직 못 만남'):'🔒')+'</small></div>'}).join('');
 let nx='';for(let l=p.lv+1;l<=Math.min(QMAX,p.lv+4);l++)nx+='<div>Lv '+l+' · '+qRwH(l)+'</div>';$('qdxn').innerHTML=nx||'🎉 모든 손님을 열었어요! 이제 레벨마다 🪙 3,000';
 scr='qdx';show('qdx')}
/* ⚡ 단판 챌린지 (12/11): 상점 없이 한 판. 끝나면 이번 주 단판 순위표(weeks/{w}/quick)에 점수 */
const qWk=()=>save.q&&save.q.w===wid()?save.q:{w:wid(),sc:0,lv:0};
let lastMode='week';
function startQuick(nov){au();lastMode='quick';run=B.newRun((Math.random()*4294967296)>>>0,'quick');if(nov===true)run.nov=1;run.qmf=qmfOf();if(run.lg)run.lg.push([0,4,run.qmf]);run.wid=wid();run.sv=B.SIMV;save.qruns=(save.qruns|0)+1;qPrep();if(run.nov){run.vRare=0;run.vSeen=null}store();
 s=B.newDay(run);ui=A.newUi();A.use(s,run,ui);scr='game';paused=false;acc=0;last=0;show('none');mus('chal')}
/* 🌱 12/22 처음 온 사람 첫 장사 끝: '실패' 대신 성공 + 버튼 하나(가게 꾸미러 가기). 순위·굽기 레벨은 두 번째 판부터 */
function finishNov(){const pf=s.perf|0,sv=s.served|0;save.nv=Math.min(3000,2000+pf*100);save.q1=1;save.qfin=(save.qfin|0)+1;store();fun('c6');try{localStorage.setItem('bpQGift',String(save.nv));localStorage.setItem('bpQF','1')}catch(e){}
 scr='over';$('ot').textContent=sv>=B.NOV?'🎉 첫 장사 성공!':'🎉 첫 장사 끝!';
 $('obd').innerHTML='<div class="sum nvs"><b>🙋 '+sv+'명</b> 대접<i></i><b>✨ PERFECT '+pf+'</b></div><div class="nvp"><img src="img/play/shop1.webp?v=1" alt=""><span>이제 나만의 가게를 꾸며요</span></div>';$('ork').textContent='';
 $('o7').style.display='';$('o7').innerHTML='<span>🏪 내 가게 꾸미러 가기</span><small>🪙 '+fmt(save.nv)+' + 🎁 첫 가구 선물</small>';show('over');mus('menu');if(window.JUICE)JUICE.confetti(140);snd('fanfare')}
function finishQuick(){if(run.nov){finishNov();return}const sc=Math.max(0,Math.round(s.net)),lv=s.qL|0,t=Math.round(s.t),q=qWk(),nb=sc>q.sc,rec=nb&&q.sc>0,first=!save.q1;
 if(save.q&&save.q.w<wid())save.qPrev=save.q;if(nb){save.q={w:wid(),sc,lv,t}}save.qbest=Math.max(save.qbest|0,sc);save.q1=1;store();if(first)fun('c6');lastQ={w:wid(),sc,lv,t,seed:run.seed,lg:run.lg,nb};
 let pr=null;const lb=LB();if(lb&&lb.qsubmit&&save.nick&&sc>0&&nb)pr=lb.qsubmit({w:wid(),n:save.nick,sc,lv,t,seed:run.seed,lg:run.lg});
 scr='over';$('ot').textContent=run.giveUp?'🏳️ 그만했어요':rec?'🎉 이번 주 새 기록!':'🌙 오늘은 여기까지!';
 const mm=Math.floor(t/60),ss=t%60,qg=qGain(sc);
 $('obd').innerHTML=qGainH(qg)+'<div class="sum" style="text-align:center;margin-top:6px;padding:6px 10px"><div style="font-size:34px;font-weight:900;color:#c0397a;line-height:1.15">⚡ '+fmt(sc)+'</div>'+(nb?'<div style="color:#e8455a;font-weight:700;font-size:15px">🎉 이번 주 내 최고 기록!</div>':'<div style="opacity:.8;font-size:15px">이번 주 내 최고 '+fmt(q.sc)+'</div>')+'</div>'+
  '<div style="font-size:15px;line-height:1.45">⚡ <b>'+(lv+1)+'단계</b> · ⏱️ '+mm+'분 '+ss+'초 · 🙋 '+s.served+'명 · ✨ PERFECT '+s.perf+'</div>';setTimeout(()=>qAnimBar(qg),30);
 /* ⚡ 12/13 아직 가게가 없으면: 점수(이번 기기 최고)의 10%를 가게 코인으로 (600~3,000) → 가게 열기 */
 const gift=shopNew()?qGift():0,rv=save.qriv;
 /* 12/15: 카톡·스레드·인스타 안 브라우저는 닫으면 다시 찾기 어려워요 → 앱·브라우저로 계속하기 */
 if(inApp()&&!INSTALL.standalone()){$('obd').innerHTML+='<div class="sum" style="text-align:center;background:#e6f2ff;margin-top:8px;font-size:15px;line-height:1.5">📲 <b>'+inApp()+' 안 화면</b>이라 닫으면 다시 찾기 어려워요<br><button id="oapp" style="margin-top:4px;height:44px;padding:0 16px;font-size:16px;background:#bfe0ff;box-shadow:0 3px 0 #7fb0e0;color:#1f3a5a">📲 앱·브라우저로 계속하기</button></div>';setTimeout(()=>{const b=$('oapp');if(b)b.onclick=()=>{fun('v3');INSTALL.open()}},0)}
 if(rv&&rv.sc>0){const win=sc>rv.sc;$('obd').innerHTML+='<div class="sum" style="text-align:center;margin-top:8px">⚔️ '+esc(rv.n)+'님 <b>'+fmt(rv.sc)+'</b> vs 나 <b>'+fmt(sc)+'</b><br>'+(win?'🎉 이겼어요! 자랑해서 다시 도전받아요':'😤 '+fmt(rv.sc-sc+1)+'점만 더! 다시 해 봐요')+'</div>'}
 $('o5').style.display='none';$('o7').style.display=gift?'':'none';if(gift)$('o7').innerHTML='<span>🏪 내 가게 열기 +🪙'+fmt(gift)+'</span><small>점수만큼 코인 · 레벨 보상 코인도 가게로</small>';$('o6').style.display='';$('o6').textContent='📨 친구에게 이 점수 자랑';$('o1').textContent=gift?'⚡ 한 판 더':'🔁 한 판 더';$('o1').className=gift?'big sm':'big';$('o4').textContent='🏆 순위표';$('ork').textContent='';show('over');mus('menu');
 if(nb&&window.JUICE&&sc>0){JUICE.confetti(90);snd('fanfare')}
 if(lb&&lb.qrank&&save.nick&&sc>0){$('ork').textContent='🏆 순위 확인 중…';Promise.resolve(pr).then(()=>lb.qrank(wid(),Math.max(sc,q.sc))).then(n=>{if(scr==='over'&&lastMode==='quick')$('ork').textContent='🏆 이번 주 무한 굽기 '+n+'위'}).catch(()=>{$('ork').textContent=''})}
 /* 12/15 통계: 처음 온 사람(가게 선물이 보이는 끝 화면)은 이름 창이 가게 열기를 가려서 아무도 못 넘어감 → 자동으로 안 띄우고 작은 버튼으로 */if(!save.nick){if(gift){$('o7').after($('ork'));$('ork').innerHTML='<button id="onk" style="height:38px;padding:0 14px;font-size:15px">🏆 순위에 내 이름 올리기 ›</button>';$('onk').onclick=()=>openNick('after')}else setTimeout(()=>{if(scr==='over')openNick('after')},700)}}

/* ---------- 판 · 하루 흐름 ---------- */
function startRun(mode){lastMode='week';homeScr='menu';au();run=B.newRun(mode==='week'?weekSeed():(Math.random()*4294967296)>>>0,mode);B.giftAuto(run);run.wid=wid();run.sv=B.SIMV;pityApply();save.runs++;save.run={run};store();if(!save.goal){openGoal();return}startDay()}
/* 🎯 첫 판 전에 한 번: 오늘의 목표(컷트라인)를 크게 */
function openGoal(){scr='goal';$('glc').textContent=fmt(B.cutRun(run,run.day))+'원';show('goal')}
$('gl1').onclick=()=>{save.goal=1;store();snd('pop');startDay()};
/* 🏪 가게를 아직 안 열어 봤으면 첫 선물 표시 */
const inApp=()=>{const u=navigator.userAgent||'';return/KAKAOTALK/i.test(u)?'카톡':/Barcelona|Threads/i.test(u)?'스레드':/Instagram/i.test(u)?'인스타':/FBAN|FBAV/i.test(u)?'페이스북':/NAVER\(inapp|NAVER/i.test(u)?'네이버':/Line\//i.test(u)?'라인':/DaumApps/i.test(u)?'다음':''};
const shopNew=()=>{try{return !localStorage.getItem('bpShopPubV1')}catch(e){return false}};
function bkGift(){const n=shopNew()&&save.tut;$('bk').querySelector('small').textContent=n?'🎁 첫 선물이 기다려요!':'꾸미고 키우는 나만의 가게';$('bk').classList.toggle('gift',!!n)}
/* 🃏 5단계마다 카드 고르기 (고르기 전엔 다음 날로 못 가요) */
let cdo=null;
function openCards(then){const offer=B.cardOffer(run);if(!offer.length){then&&then();return}const st=B.cardStage(run);scr='cards';
 if(!cdo){cdo=document.createElement('div');cdo.style.cssText='position:absolute;inset:0;background:rgba(40,24,14,.72);z-index:30;display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box';$('box').appendChild(cdo)}
 cdo.style.display='flex';cdo.innerHTML='';const c=document.createElement('div');c.className='thc';c.style.cssText='background:#fff8ec;border-radius:28px;width:100%;box-sizing:border-box;padding:16px;text-align:center;color:#5a3a22';
 c.innerHTML='<div style="font-size:15px;opacity:.75">'+st+'단계 통과 보상</div><div style="font-size:27px;margin:2px 0 4px">🃏 카드 한 장 고르기</div><div style="font-size:14px;opacity:.7;margin-bottom:10px">이번 주엔 모두 같은 카드가 나와요 · 같은 카드는 겹쳐요</div>';
 offer.forEach((k,i)=>{const d=B.CK[k],have=B.cn(run,k),b=document.createElement('button');b.className='thb';b.style.cssText='display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;text-align:left;margin:0 0 10px;padding:12px 14px;border-radius:20px;background:#fff;box-shadow:0 4px 0 #e0c4a0;font-family:inherit;color:#5a3a22;border:3px solid '+(d.r?'#ff7a5a':'#ffe2a8');
  b.innerHTML='<span style="font-size:42px;line-height:1">'+d.e+'</span><span style="flex:1">'+(d.r?'<small style="display:inline-block;background:#ff7a5a;color:#fff;border-radius:8px;padding:0 6px;font-size:12px;margin-bottom:2px">⚖️ 양날 카드</small><br>':'')+'<b style="font-weight:400;font-size:21px">'+d.n+(have?' <small style="font-size:13px;color:#2a8a3a">보유 '+have+' → '+(have+1)+'</small>':'')+'</b><br><span style="font-size:15px;opacity:.85">'+d.d+(k==='flav'?' ('+R.menu[run.nf-1].e+' '+R.menu[run.nf-1].n+')':'')+'</span></span>';
  b.onclick=()=>{if(!B.pickCard(run,k))return;save.run={run};store();snd('win');cdo.style.display='none';toast(d.e+' '+d.n+' 카드를 얻었어요!');if(B.canAssist&&B.canAssist(run))openAssist(then);else if(then)then()};c.appendChild(b)});
 cdo.appendChild(c)}
/* 🧰 보조 칸: 10단계부터 하나, 5단계마다 바꾸기 */
function openAssist(then){if(!B.canAssist(run)){then&&then();return}scr='cards';
 if(!cdo){cdo=document.createElement('div');cdo.style.cssText='position:absolute;inset:0;background:rgba(40,24,14,.72);z-index:30;display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box';$('box').appendChild(cdo)}
 cdo.style.display='flex';cdo.innerHTML='';const c=document.createElement('div');c.className='thc';c.style.cssText='background:#eef7ff;border-radius:28px;width:100%;box-sizing:border-box;padding:16px;text-align:center;color:#2a4a5a';
 const first=!run.as;c.innerHTML='<div style="font-size:15px;opacity:.75">'+(first?'🎉 10단계 돌파 보상':run.stage+'단계 · 바꿀 수 있어요')+'</div><div style="font-size:27px;margin:2px 0 4px">🧰 보조 칸'+(first?' 열림!':'')+'</div><div style="font-size:14px;opacity:.7;margin-bottom:10px">하나만 쓸 수 있어요 · 5단계마다 바꿀 수 있어요</div>';
 const done=()=>{save.run={run};store();cdo.style.display='none';if(then)then()};
 (B.asList?B.asList(run):B.ASSIST).forEach(a=>{const on=run.as===a.k,b=document.createElement('button');b.className='thb';b.style.cssText='display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;text-align:left;margin:0 0 10px;padding:12px 14px;border-radius:20px;background:#fff;box-shadow:0 4px 0 #a8c8e0;font-family:inherit;color:#2a4a5a;border:3px solid '+(on?'#4aa8ff':'#cfe6f8');
  b.innerHTML='<span style="font-size:42px;line-height:1">'+a.e+'</span><span style="flex:1"><b style="font-weight:400;font-size:21px">'+a.n+(on?' <small style="font-size:13px;color:#2a7ad0">쓰는 중</small>':'')+'</b><br><span style="font-size:15px;opacity:.85">'+a.d+'</span></span>';
  b.onclick=()=>{if(!B.setAssist(run,a.k))return;snd('pop');toast(a.e+' '+a.n+(on?' 그대로 써요':' 장착!'));done()};c.appendChild(b)});
 cdo.appendChild(c)}
const asPill=()=>run&&run.as?'<span class="pill" style="background:#d8ecff">'+B.ASSIST.find(a=>a.k===run.as).e+' '+B.ASSIST.find(a=>a.k===run.as).n+'</span>':'';
const cardPill=()=>run&&run.cards&&run.cards.length?'<span class="pill" style="background:#efe2ff">🃏 '+run.cards.map(c=>B.CK[c.split(':')[0]].e).join('')+'</span>':'';
function startDay(){if(run&&B.cardStage(run)&&scr!=='cards'){openCards(()=>startDay());return}if(run&&B.canAssist&&B.canAssist(run)&&!run.as&&scr!=='cards'){openAssist(()=>startDay());return}fun('c4');s=B.newDay(run);ui=A.newUi();A.use(s,run,ui);prevBest=run.mode==='week'?ghostGet(run.day):null;ui.gh=prevBest;scr='game';paused=false;acc=0;last=0;show('none');mus('chal')}
/* ---------- 순위표 보내기 ---------- */
const LB=()=>window.LB&&!window.LB.off?window.LB:null;
/* 12/12 VOC '처음엔 순위를 불러올 수 없어요, 들어가야 나와요': 순위 서버(lb.js)는 늦게 연결돼요 → 첫 화면이 먼저 뜨면 최대 15초 기다려요 */
const waitLB=async ok=>{for(let i=0;i<50&&!window.LB;i++){await new Promise(r=>setTimeout(r,300));if(ok&&!ok())return null}return LB()};
/* 매 단계 통과 때 진행 중(live)으로 올리고, 판이 끝나면(fin) 무조건 한 번 더 보내 확정해요. 더 나쁜 기록으로는 덮지 않아요 */
function submit(withProof,fin){if(!run||run.mode!=='week'||run.wid!==wid()||!save.nick||run.stage<1)return;const lb=LB();if(!lb)return;
 const st=run.stage,net=run.tot,sb=save.sub,same=sb.id===run.wid&&st===sb.stage&&net===sb.net;
 if(sb.id===run.wid&&(st<sb.stage||(st===sb.stage&&net<sb.net))){
  /* 이번 판이 최고 기록보다 낮게 끝났는데 순위표엔 아직 '진행 중'이면 → 최고 기록을 '끝남'으로 다시 보내요 */
  if(fin&&sb.live)lb.submit({w:sb.id,n:save.nick,st:sb.stage,net:sb.net,live:false,lg:null}).then(ok=>{if(ok){save.sub.live=false;store()}});return}
 if(same&&!fin&&sb.live)return;if(same&&fin&&!sb.live)return;
 return lb.submit({w:run.wid,n:save.nick,st,net,live:!fin,lg:withProof?run.lg:null}).then(ok=>{if(ok){if(save.sub&&save.sub.id&&save.sub.id!==run.wid)save.subPrev=save.sub;save.sub={id:run.wid,stage:st,net,live:!fin};store()}return ok})}
function record(){const st=run.stage,net=run.tot,m=run.mode,gt=(a,b)=>st>a.stage||(st===a.stage&&net>a.net);
 if(gt(save.best,0)){save.best={stage:st,net}}
 if(m==='week'){if(save.week.id!==run.wid)save.week={id:run.wid,stage:0,net:0};if(gt(save.week,0))save.week={id:run.wid,stage:st,net}}
 else if(gt(save.free,0))save.free={stage:st,net};
 if(run.clear)save.clears++;return submit(true,true)}
function finishDay(){const res=B.dayResult(s,run),dd=run.day,kind=B.endDay(run,res);if((kind==='pass'||kind==='clear')&&run.mode==='week'&&run.wid===wid())medalGet(run.stage);ghostSet(dd,res.net);if(kind==='pass'&&save.pf&&save.pf.wid===run.wid&&dd>=save.pf.d){save.pf=null}
 if(kind==='pass'||kind==='revive'){
  if(kind==='pass'&&run.mode==='week'&&run.stage%10===0&&run.stage<B.maxSt(run)&&(!cpOK()||run.stage>=save.cp.stage))save.cp={wid:run.wid,stage:run.stage,run:clone(run)};
  save.run={run};store();let pr=null;if(kind==='pass')pr=submit(run.stage%5===0,false);goShop(res,kind);rankInto('srk',pr,'shop');if(kind==='pass'&&B.cardStage(run))setTimeout(()=>openCards(()=>{scr='shop';renderShop();$('s1').textContent='▶ '+run.day+'일차 시작 (컷트라인 '+fmt(B.cutRun(run,run.day))+')'}),350)}
 else if(kind==='over'&&run.mode==='week'&&B.canLateRevive(run)){save.run={run};store();openRevive(res)}
 else endRun(res,kind)}
/* 🏅 메달: 이번 주 판 단계 도달 보상 (medal.js msOf: 50단계 규칙은 10·20·30·40·50) */
function medalGet(st){if(!window.MEDAL)return;const g=MEDAL.claim(wid(),st);if(!g.length)return;const n=g.reduce((a,x)=>a+x.n,0);setTimeout(()=>{toast('🏅 '+g[g.length-1].st+'단계 달성! 메달 +'+n);snd('fanfare');if(window.JUICE)JUICE.confetti(70)},600)}
const medalLine=()=>{if(!window.MEDAL||wid()<MEDAL.WK)return'';const st=save.week.id===wid()?save.week.stage:0,nx=MEDAL.next(wid(),st);return'🏅 메달 <b>'+MEDAL.get().n+'</b>개'+(nx?' · 다음: '+nx.st+'단계 +'+nx.n:' · 이번 주 다 받았어요!')};
/* 🏆 지난 주 등수 보상 (11/9부터): 내 지난 주 점수로 순위를 세고(읽기 1번), 숨김 목록(hidden.json)에 없으면 메달 */
let rkBusy=false;
function rankReward(tries){const W=wid()-1;if(!window.MEDAL||W<(MEDAL.RWK||MEDAL.WK)||MEDAL.rankPaid(W)||rkBusy)return;let sc=0;for(const x of[save.sub,save.subPrev])if(x&&x.id===W&&x.stage>0)sc=x.stage*1000000000+x.net;
 if(!sc){MEDAL.payRank(W,0);return}const lb=LB();if(!lb||!lb.rank||!lb.uid){if((tries|0)<8)setTimeout(()=>rankReward((tries|0)+1),1500);return}rkBusy=true;
 Promise.all([fetch('hidden.json?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():{uids:[]}).catch(()=>null),lb.rank(W,sc)]).then(([hd,n])=>{rkBusy=false;if(!hd||!n)return;
  if((hd.uids||[]).includes(lb.uid)){MEDAL.payRank(W,-1);return}const m=MEDAL.payRank(W,n);if(!m)return;
  const show=()=>{if(scr==='game'||scr==='tut'||scr==='demo'||scr==='cards'){setTimeout(show,3000);return}snd('fanfare');if(window.JUICE){JUICE.confetti(140);JUICE.ask('🏆 지난 주 '+rkTxt(n)+'!','등수 보상으로 🏅 메달 '+m+'개를 받았어요 · 가게 외관에서 메달 스킨을 살 수 있어요','',null,'🏅 좋아요!',null)}else toast('🏆 지난 주 '+n+'위! 메달 +'+m)};show()}).catch(()=>{rkBusy=false})}
function endRun(res,kind){if(res&&!res.pass&&run.mode==='week'&&!run.giveUp&&!run.clear){const d=run.day;if(save.pf&&save.pf.wid===run.wid&&save.pf.d===d)save.pf.n++;else save.pf={wid:run.wid,d,n:1}}const pr=record();save.run=null;store();goOver(res,kind);rankInto('ork',pr,'over')}
/* 👻 이번 주 같은 날 내 최고 수익 (다시 할 때 막대에 표시) */
function ghostGet(d){const g=save.gh;return g&&g.w===wid()&&g.d?g.d[d]:undefined}
function ghostSet(d,net){if(!run||run.mode!=='week')return;if(!save.gh||save.gh.w!==run.wid)save.gh={w:run.wid,d:{}};if(save.gh.d[d]==null||net>save.gh.d[d])save.gh.d[d]=net}
/* 💪 응원 보너스: 같은 날 3번 떨어지면 −5%, 4번부터 −10% (20일차까지 · 40단계 규칙은 15일차까지) */
const NEWR=()=>wid()>=B.V6_WK,STN=w=>B.maxSt({mode:'week',wid:w==null?wid():w}),stnFill=()=>document.querySelectorAll('.stn').forEach(e=>{e.textContent=STN()}),pityP=()=>{const f=save.pf;return f&&f.wid===wid()&&f.d<=(NEWR()?15:20)&&f.n>=3?(f.n>=4?10:5):0};
function pityApply(){const p=pityP();if(p&&run&&run.mode==='week'&&B.setPity)B.setPity(run,save.pf.d,p)}
/* 떨어진 이유 한 줄 + 아깝다 */
function failTip(res){if(!res)return'';const gap=res.cut-res.net;let h='<div class="sum" style="margin-top:6px;text-align:center">';
 h+=gap>0?'😣 컷트라인까지 <b>'+fmt(gap)+'원</b> 모자랐어요':'';if(run.mode==='week'&&prevBest!=null&&res.net>prevBest)h+='<br>📈 지난 시도보다 <b>+'+fmt(res.net-prevBest)+'원</b>! 거의 다 왔어요';
 const t=res.lost>=3?'😡 놓친 손님 '+res.lost+'명 → 🍳 틀 늘리기 · 💬 친절 교육이 도움돼요':res.burnt>=3?'😵 탄 빵 '+res.burnt+'개 → 초록 구간에서 톡!':res.full>=2?'🍽️ 접시가 '+res.full+'번 꽉 찼어요 → 🍽️ 접시 넓히기':res.idle>.3?'😴 손님 없는 시간이 길었어요 → 🏮 간판 · 🗺️ 장사 터':res.made&&res.perf/res.made<.5?'✨ PERFECT가 적어요 → 양면 모두 초록 구간에서':'🫘 비싼 새 메뉴나 맛 강화로 값을 올려 봐요';
 h+='<br><span style="font-size:15px">'+t+'</span>';const p=pityP();if(p&&run.mode==='week')h+='<br>💪 다음 도전엔 <b>응원 보너스</b>! '+save.pf.d+'일차 컷트라인 −'+p+'%';return h+'</div>'}
let prevBest=null;
/* 탈락 직후: 부활권을 사서 같은 날 한 번 더 */
let rvRes=null;
function openRevive(res){rvRes=res;scr='rv';const c=B.ticketCost(run);$('rvb').innerHTML='💰 오늘 순수익 <b>'+fmt(res.net)+'원</b> / 컷트라인 '+fmt(res.cut)+'<br>🪙 가진 코인 '+fmt(run.coins)+'<br>부활권을 사면 <b>'+run.day+'일차를 한 번 더</b> 할 수 있어요'+failTip(res);
 $('rv1').textContent='🎫 부활권 사고 다시 (🪙 '+fmt(c)+')';show('rv')}
$('rv1').onclick=()=>{if(!B.lateRevive(run)){toast('코인이 부족해요!');snd('no');return}save.run={run};store();snd('win');goShop(rvRes,'revive')};
$('rv2').onclick=()=>ask($('rv2'),'⚠️ 정말 끝낼까요? 한 번 더!',()=>endRun(rvRes,'over'));
/* 지금 내 순위 (순위표 위쪽 30명 안) */
let lastRank='';
const rkTxt=n=>n+'위'+(n<=3?' '+['🥇','🥈','🥉'][n-1]:'');
const mySc=()=>save.sub&&save.sub.id===wid()?save.sub.stage*1000000000+save.sub.net:0;
/* 내 순위: 순위표 전체 대신 '나보다 높은 사람 수'만 세요 (읽기 1번) */
function rankInto(id,pr,where){const lb=LB(),el=()=>$(id);if(!lb||!lb.rank){if(el())el().textContent='';return}if(el())el().textContent=where==='over'?'🏆 순위 확인 중…':'🏆 …';
 Promise.resolve(pr).then(()=>{const sc=mySc();if(!sc)throw 0;return lb.rank(wid(),sc)}).then(n=>{lastRank=rkTxt(n);if(scr!==where)return;if(el())el().textContent='🏆 이번 주 '+lastRank}).catch(()=>{if(el())el().textContent=''})}
function sumHtml(res,kind){let h=(kind==='revive'?'🎫 <b>부활권을 썼어요!</b> 같은 날을 한 번 더 해요<br>':'')+'💰 순수익 <b>'+fmt(res.net)+'원</b> / 컷트라인 '+fmt(res.cut)+(res.pass?' ✅':' ❌')+'<br>🐾 손님 '+res.served+'명 · 😡 놓침 '+res.lost+' · ✨ PERFECT '+res.perf+' · 👍 GREAT '+(res.good|0)+' · 😵 BURNT '+res.burnt+' · 🔥 콤보 '+res.bc;return h}
let lastR=null;
function goShop(res,kind){lastR=res;scr='shop';if(kind==='pass'){snd('win');if((run.day-1)%5===0&&window.JUICE)JUICE.confetti(50)}$('st').textContent=kind==='revive'?'🎫 한 번 더!':'🌙 '+(run.day-1)+'단계 통과!';$('ss').innerHTML=sumHtml(res,kind);renderShop();
 const ev=B.evRun(run,run.day),c=B.cutRun(run,run.day);$('s1').textContent=(kind==='revive'?'▶ '+run.day+'일차 다시 시작':'▶ '+run.day+'일차 시작')+' (컷트라인 '+fmt(c)+')';show('shop')}
function renderShop(){
 $('sw').innerHTML='<span class="pill">🪙 '+fmt(run.coins)+'</span><span class="pill">'+(B.evRun(run,run.day)?R.ev[B.evRun(run,run.day)].e+' '+run.day+'일차 '+R.ev[B.evRun(run,run.day)].n:'📅 '+run.day+'일차')+'</span>'+(rivalOK()?'<span class="pill" style="background:#ffd8c8">🎯 '+esc(save.rival.n)+' '+save.rival.s+'단계'+(run.stage>=save.rival.s?' ✅ 넘었다!':'')+'</span>':'')+cardPill()+asPill()+(run.mode==='week'&&LB()?'<span class="pill" id="srk" style="background:#ffe9a0">🏆 '+(lastRank?'이번 주 '+lastRank:'…')+'</span>':'');
 const L=$('shl');L.innerHTML='';
 const row=(e,n,d,label,can,fn,rec)=>{const r=document.createElement('div');r.className='it'+(rec?' rec':'');r.innerHTML='<b>'+e+'</b><div>'+(String(n).startsWith('<span')?n:'<span>'+n+'</span>')+'<br>'+d+'</div>';const b=document.createElement('button');b.textContent=label;if(!can)b.className='no';b.onclick=fn;r.appendChild(b);L.appendChild(r)};
 const buyK=k=>{if(!B.buy(run,k)){toast('코인이 부족해요!');snd('no');return}save.run={run};store();snd('win');renderShop()};
 const sec=h=>{const p=document.createElement('p');p.className='ht';p.innerHTML='<b>'+h+'</b>';L.appendChild(p)};
 const FU=[0,1,2,3,4,5].filter(f=>f<run.nf).map(f=>'fu'+f),ALL=['fl','mold','rack','speed','auto','pat','deco','loc',...FU];
 const rc=B.recUp(run,ALL,lastR&&Object.assign({},lastR,{cut:B.cutRun(run,run.day)}));
 const one=k=>{const c=B.upCost(run,k),d=B.upInfo(run,k),isR=rc&&rc.k===k,nm='<span>'+d[1]+'</span> <small>'+d[3]+'</small>';
  if(c==null){row(d[0],nm,d[2],'완료 ✅',false,()=>{});return}
  row(d[0],nm,d[2]+(isR?'<br><b class="why">👍 추천 · '+rc.why+'</b>':''),fmt(c)+'🪙',run.coins>=c,()=>buyK(k),isR)};
 if(rc){sec('👍 지금 추천');one(rc.k)}
 sec('🔥 굽기');['fl','mold','rack','speed','auto'].filter(k=>(!rc||rc.k!==k)&&(k!=='auto'||!run.up.auto)).forEach(one);
 sec('🫘 맛 강화 (값이 올라요 · 싼 맛일수록 많이)');FU.filter(k=>!rc||rc.k!==k).forEach(one);
 sec('🏪 손님');['pat','deco','loc'].filter(k=>!rc||rc.k!==k).forEach(one);
 sec('🎫 부활권');
 const tc=B.ticketCost(run);
 if(run.ticket)row('🎫','부활권','탈락할 때 같은 날을 한 번 더 해요','보유 ✅',false,()=>{});
 else row('🎫','부활권','컷트라인에 못 미쳐도 같은 날을 한 번 더 해요 (탈락한 순간에도 살 수 있어요)',fmt(tc)+'🪙',run.coins>=tc,()=>{if(!B.buyTicket(run)){toast('코인이 부족해요!');snd('no');return}save.run={run};store();snd('win');renderShop()})}
function goOver(res,kind){scr='over';lastMode='week';$('o4').textContent='🏆 순위표 보기';$('o6').style.display='';const st=run.stage;$('ot').textContent=run.clear?'🎉 '+B.maxSt(run)+'단계 완주!':(run.giveUp?'🏳️ 포기했어요':'💥 '+(st+1)+'일차에서 탈락');
 let h=run.clear?'모든 단계를 통과했어요!':(run.giveUp?'':sumHtml(res,kind).replace('💰 순수익','💰 오늘 수익')+failTip(res));
 h+='<br>🏅 도달 단계 <b>'+st+'</b> · 누적 순수익 '+fmt(run.tot)+'원';
 const w=save.week.id===run.wid?save.week:null;if(run.mode==='week'&&w)h+='<br>이번 주 내 최고 <b>'+w.stage+'단계</b>';{const ml=medalLine();if(ml)h+='<br>'+ml}
 $('obd').innerHTML=h;const cp=cpOK()&&!run.clear;$('o5').style.display=cp?'block':'none';if(cp)$('o5').textContent='🔁 '+(save.cp.stage+1)+'단계부터 다시 (체크포인트)';
 $('o1').textContent=cp?'🆕 1단계부터 새로':'🔁 이번 주 판 다시 도전';$('o1').className=cp?'big sm':'big';$('ork').textContent='';$('o7').style.display=shopNew()?'flex':'none';show('over');mus('menu');
 if(run.clear&&window.JUICE){JUICE.confetti(150);snd('fanfare')}
 /* 닉네임은 첫 판이 끝난 뒤에 물어봐요 */
 if(!save.nick)setTimeout(()=>{if(scr==='over')openNick('after')},700)}
$('o5').onclick=startFromCp;
function giveUp(){if(run&&run.mode==='quick'){run.giveUp=true;paused=false;$('pause').style.display='none';finishQuick();return}if(!run||run.over)return;run.over=true;run.giveUp=true;paused=false;$('pause').style.display='none';endRun(null,'over')}

/* ---------- 연결: 버튼 ---------- */
$('m1').onclick=()=>{au();const sr=save.run;if(sr&&sr.run&&!sr.run.over&&sr.run.mode==='week'&&sr.run.wid===wid()){run=sr.run;startDay()}else startRun('week')};
$('m5').onclick=()=>{const sr=save.run;if(sr&&sr.run&&!sr.run.over&&sr.run.mode==='week'&&sr.run.wid===wid())ask($('m5'),'⚠️ 지금 판이 사라져요. 한 번 더!',()=>startRun('week'));else startFromCp()};
function renderHow(){const wk=save.week.id===wid()?save.week:{stage:0,net:0};
 $('hw').innerHTML='<p class="ht"><b>🏅 내 기록</b></p><div class="sum">이번 주 판: <b>'+wk.stage+'단계</b> ('+fmt(wk.net)+'원)<br>전체 최고: <b>'+save.best.stage+'단계</b> · 도전 '+save.runs+'번 · 완주 '+save.clears+'번</div>'+
 '<p class="ht"><b>📖 이렇게 해요</b></p><div class="sum">• 하루는 90초! 번 돈이 <b>컷트라인</b>을 넘어야 다음 단계로 가요. 못 넘으면 끝!<br>• 아래에서 맛 고르기 → 빈 틀을 톡(반죽·속·덮개가 한 번에) → 앞면 굽기 → 뒤집기 → 꺼내기. <b style="color:#2a9a4a">초록 구간</b>에 누르면 좋은 빵이 돼요.<br>• <b>빵 등급</b>: 양면 모두 초록 구간 ✨<b>PERFECT</b>(값 ×1.4) · 한 면만 👍<b>GREAT</b>(×1.15) · 둘 다 노랑 🙂<b>GOOD</b> · 빨강은 😵<b>BURNT</b>(버려요)<br>• 손님을 톡 하면 좋은 빵부터 줘요. 평론가🎩는 PERFECT만 받아요. PERFECT를 이어서 주면 🔥콤보!<br>• 번 돈으로 업그레이드를 사요. <b>새 메뉴</b>는 비싸지만 굽기가 어렵고, <b>🫘 맛 강화</b>로 쉬운 맛의 값을 올릴 수도 있어요. 새 맛을 열면 손님 주문이 여러 맛으로 나뉘어요. 강화한 맛은 주문이 조금 더 들어와요.<br>• 틀은 최대 8개, 🍽️ 접시를 넓히면 미리 많이 구워 둘 수 있어요.<br>• 🃏 5단계마다 카드 3장 중 1장! ⚖️ <b>양날 카드</b>는 보너스가 크지만 손해도 있어요.<br>• 🧰 <b>10단계</b>부터 보조 칸: '+(wid()>=B.AS_WK?'🧊 여유 굽기(완벽 구간 +30%)':'🔮 눈치 반죽(손님이 원하는 맛 자동)')+' 또는 🙋 자동 서빙 중 하나, 5단계마다 바꿀 수 있어요.<br>'+(B.wkRule(wid())?'• 📅 <b>주간 규칙</b>: 매주 하나씩 바뀌어요 (축제 · 팥 · 장마 · 큰손 · 황금 · 한파 · 평론가 · 카드 부자). 이번 주: '+B.wkRule(wid()).e+' '+B.wkRule(wid()).n+'<br>':'')+''+(NEWR()?'• 🔥 접시에 둔 붕어빵은 식어요! 12초마다 한 등급씩 내려가고 40초가 지나면 🥶 식어서 값이 깎여요. 주문을 보고 제때 구워요.<br>':'')+'• 💪 같은 날('+(NEWR()?15:20)+'일차까지)에서 3번 떨어지면 다음 도전에 응원 보너스(컷트라인 −5~10%).<br>'+(NEWR()?'• 판은 <b>'+STN()+'단계</b>까지! '+(STN()===30?18:20)+'단계부터 컷트라인이 가파르게 올라요. '+STN()+'단계를 깬 사람끼리는':'• 51~60단계는 마지막 구간! 컷트라인이 가파르게 올라요. 60단계를 깬 사람끼리는')+' 누적 수익으로 겨뤄요.<br>• 🏅 <b>메달</b>: 이번 주 판에서 '+(NEWR()?MEDAL.msOf(wid()).map(([a,n])=>a+'단계 '+(a===STN()?'완주 ':'')+'+'+n).join(' · '):'10·20·30·40단계마다 +5, 50단계 +10, 60단계 완주 +20')+' (한 주 최대 '+(NEWR()?60:50)+'개). 🏆 지난 주 순위 보상: 1위 50 · 2~3위 30 · 4~10위 20 · 11~30위 10 · 그 밖 참가상 5 (월요일부터 들어오면 받아요). 메달로는 🏪 가게의 특별 스킨을 살 수 있어요 (곧 공개).<br>• 🎫 부활권: 탈락한 날을 한 번 더 해요. 미리 사 두거나, 탈락한 순간에 사도 돼요.<br>• 🔁 <b>체크포인트</b>: '+(STN()===30?'10·20':'10·20·30…')+'단계를 통과하면 저장돼요. 예를 들어 27단계에서 탈락하면 21단계부터 다시 할 수 있어요 (그 주 판 안에서).<br>• 이번 주 판은 모두 같은 손님·날씨·이벤트로 겨뤄요. 🏆 순위표에서 친구들과 비교해요 (월요일 0시에 새로 시작).</div>'}
$('m4').onclick=()=>{au();renderHow();show('how')};$('hx').onclick=()=>show(homeScr);
$('m6').onclick=()=>{au();openLb(0)};
$('qm1').onclick=()=>{fun('c8');startQuick()};$('qm6').onclick=()=>{au();openQlb()};$('ct5').onclick=()=>{au();to50()};/* 🐟 12/31 사용자 '챌린지 안에 넣어줘': 1분 뒤집기(flip.html) */document.querySelectorAll('.ctf').forEach(b=>b.onclick=()=>{au();location.href='flip.html?in=1'});$('ctq').onclick=()=>{};$('m0').onclick=()=>{au();toQm()};$('qm7').onclick=()=>$('m7').onclick();$('qm4').onclick=()=>$('m4').onclick();$('qm3').onclick=()=>$('m3').onclick();$('m7').onclick=()=>share();
$('o6').onclick=()=>{if(lastMode==='quick'){qShare();return}share({stage:run?run.stage:0,net:run?run.tot:0})};/* 12/19 통계 '가게 열기 누름 0' 확인: 누르자마자 페이지가 넘어가 기록이 끊길 수 있어 → 기록을 먼저 넣고 0.35초 뒤 이동 */$('o7').addEventListener('click',e=>{const g=qGift();if(g&&shopNew()){try{localStorage.setItem('bpQGift',String(g))}catch(er){}e.preventDefault();fun('c7');setTimeout(()=>{location.href='shop.html'},350)}});
const sndLbl=()=>{const c=AU?AU.get():{mu:0,fx:0};$('smu').textContent=c.mu?'🎵 음악 켜짐':'🎵 음악 꺼짐';$('sfx').textContent=c.fx?'🔊 효과음 켜짐':'🔇 효과음 꺼짐';$('smu').classList.toggle('on',!!c.mu);$('sfx').classList.toggle('on',!!c.fx)};
$('m3').onclick=()=>{au();sndLbl();$('sk').textContent='✏️ 닉네임 바꾸기 ('+save.nick+')';$('rs').textContent='🗑️ 기록·저장 지우기';show('set')};
$('sk').onclick=()=>openNick(false);
$('smu').onclick=()=>{if(AU){AU.set('mu',!AU.get().mu);sndLbl()}};$('sfx').onclick=()=>{if(AU){AU.set('fx',!AU.get().fx);sndLbl();snd('ui')}};
$('sc').onclick=()=>show(homeScr);
$('rs').onclick=()=>ask($('rs'),'⚠️ 정말 지울까요? 한 번 더!',()=>{save={snd:save.snd,runs:0,clears:0,best:{stage:0,net:0},week:{id:0,stage:0,net:0},free:{stage:0,net:0},run:null};store();renderMenu();toast('모두 지웠어요')});
$('s1').onclick=()=>{au();startDay()};
$('sm1').onclick=()=>openLb(0);$('sm2').onclick=()=>{toMenu();toast('판은 저장됐어요. ▶ 이어서 하기로 돌아와요')};
$('o4').onclick=()=>{if(lastMode==='quick')openQlb();else openLb(0)};$('o1').onclick=()=>{if(lastMode==='quick')startQuick();else startRun('week')};$('o3').onclick=toMenu;
/* ---------- 닉네임 ---------- */
let nickFrom=null;
/* 🏆 12/26 VOC 최지우 '처음 온 사람은 챌린지 설정에서 닉네임을 정해야만 순위에 올라가요': 첫날엔 가게 이름만 짓고 닉네임은 안 물어봐서 점수가 안 올라갔음
   → 닉네임이 없으면 가게 이름을 그대로 쓰고, 이번 주에 이미 낸 최고 점수도 바로 올려요. 직접 정하기 전까지는(nickA) 가게 이름을 따라가요 */
const shopNick=()=>{try{const n=cleanNick((JSON.parse(localStorage.getItem('bpShopPubV1')||'null')||{}).name||'');return n&&!BADW.bad(n)?n:''}catch(e){return''}};
async function sendMine(){const lb=await waitLB();if(!lb||!save.nick)return false;const w=wid(),n=save.nick,q=save.q,k=save.week,u=save.sub;let ok=false;
 if(q&&q.w===w&&q.sc>0&&lb.qsubmit)ok=await lb.qsubmit({w,n,sc:q.sc,lv:q.lv,t:q.t});
 const o=u&&u.id===w?{st:u.stage,net:u.net,live:!!u.live}:k&&k.id===w&&k.stage>0?{st:k.stage,net:k.net,live:false}:null;
 if(o){const r=await lb.submit({w,n,st:o.st,net:o.net,live:o.live,lg:null});if(r){ok=true;if(!(save.sub&&save.sub.id===w)){if(save.sub&&save.sub.id)save.subPrev=save.sub;save.sub={id:w,stage:o.st,net:o.net,live:false};store()}}}
 return ok}
function autoNick(){if(save.nick&&!save.nickA||!save.tut&&!(save.qruns>0)&&!(save.runs>0))return;const n=shopNick();if(!n||n===save.nick)return;save.nick=n;save.nickA=1;store();if(scr==='menu')renderMenu();
 sendMine().then(ok=>{if(ok&&scr==='menu')toast('🏆 순위에 '+n+' 이름으로 올렸어요')})}
stnFill();document.addEventListener('visibilitychange',()=>{if(!document.hidden)stnFill()});addEventListener('pageshow',e=>{if(e.persisted)autoNick()});
function cleanNick(t){return String(t).replace(/[\u0000-\u001f\u007f<>&"\\]/g,'').replace(/\s+/g,' ').trim().slice(0,10)}
function openNick(first){nickFrom=first==='after'?'after':first?'first':scr==='over'?'over':'menu';$('nkx').style.display=first===true?'none':'block';$('nkx').textContent=nickFrom==='after'?'나중에 할게요':'취소';$('nkh').textContent=nickFrom==='after'?(run&&run.stage>0&&run.mode==='week'?'🏆 '+run.stage+'단계! 순위표에 올릴 이름을 정해요':'🏆 순위표에 보일 이름을 정해요'):first?'처음이네요! 순위표에 보일 이름을 정해요':'닉네임 바꾸기';
 $('nki').value=save.nick||'붕어빵'+(10+Math.floor(Math.random()*90));$('nke').textContent='';show('nick');setTimeout(()=>{try{$('nki').focus();$('nki').select()}catch(e){}},50)}
$('nk1').onclick=()=>{const n=cleanNick($('nki').value);if(n.length<1){$('nke').textContent='한 글자 이상 써 주세요';return}if(BADW.bad(n)){$('nke').textContent='다른 닉네임을 써 주세요 🙏';return}
 const ch=n!==save.nick;save.nick=n;delete save.nickA;store();
 if(ch&&nickFrom!=='after')sendMine();
 if(nickFrom==='after'){scr='over';show('over');if(lastMode==='quick'&&lastQ&&lastQ.w===wid()&&lastQ.sc>0&&LB()&&LB().qsubmit){const q0=qWk(),Q=lastQ.sc>=q0.sc?lastQ:null;const lb2=LB();Promise.resolve(Q?lb2.qsubmit({w:Q.w,n,sc:Q.sc,lv:Q.lv,t:Q.t,seed:Q.seed,lg:Q.lg}):q0.sc?lb2.qsubmit({w:q0.w,n,sc:q0.sc,lv:q0.lv,t:q0.t}):null).then(()=>lb2.qrank(wid(),Math.max(lastQ.sc,q0.sc))).then(k=>{if(scr==='over')$('ork').textContent='🏆 이번 주 무한 굽기 '+k+'위'}).catch(()=>{});toast('🏆 무한 굽기 순위에 올렸어요!');return}if(run&&run.over&&run.mode==='week'&&run.stage>0&&LB()){rankInto('ork',submit(true,true),'over');toast('🏆 순위표에 올렸어요!')}else toast('🙂 반가워요, '+n+'님!');return}
 toMenu();if(nickFrom==='first'){if(!showInvite())setTimeout(()=>{if(!save.tut)startTut(false)},300)}else if(ch)toast('닉네임: '+n)};
$('nki').addEventListener('keydown',e=>{if(e.key==='Enter')$('nk1').click()});
$('nkx').onclick=()=>{if(nickFrom==='after'){scr='over';show('over');return}toMenu()};
/* ---------- 순위표 ---------- */
let lbWk=0,lbBusy=false;
/* 📮 못 보냈던 점수를 나중에 보냈으면 내 기록(등수 보상용)도 맞춰요 */
addEventListener('lb-sent',e=>{const o=e.detail;if(!o||!o.w)return;const sc=o.st*1000000000+o.net,cur=save.sub&&save.sub.id===o.w?save.sub.stage*1000000000+save.sub.net:-1;if(sc>cur){if(save.sub&&save.sub.id&&save.sub.id!==o.w)save.subPrev=save.sub;save.sub={id:o.w,stage:o.st,net:o.net,live:false};store()}});
function openLb(wk){lbWk=wk;$('lbtabs').style.display='';$('lbtt').textContent='🏔️ '+STN(wid()-(wk|0))+'단계 순위표';show('lb');renderLb()}
async function renderQlb(L){const w=wid();$('lbh').textContent='⚡ 이번 주 무한 굽기 순위 · 한 판 최고 점수 · 월요일 0시에 새로 시작';
 let lb=LB();if(!lb&&!window.LB){L.innerHTML='<p class="ht">불러오는 중…</p>';lb=await waitLB(()=>scr!=='game'&&lbWk===2);if(scr==='game'||lbWk!==2)return}if(!lb||!lb.qtop){L.innerHTML='<p class="ht">순위표를 아직 연결하지 않았어요.</p>';return}
 L.innerHTML='<p class="ht">불러오는 중…</p>';let rows=null;try{rows=await lb.qtop(w)}catch(e){rows=null}if(scr==='game'||lbWk!==2)return;
 if(!rows){L.innerHTML='<p class="ht">불러오지 못했어요. 잠시 뒤에 다시 눌러 주세요.</p>';return}
 if(!rows.length){L.innerHTML='<p class="ht">아직 아무도 없어요. 첫 번째 주인공이 되어 보세요! ⚡</p>';return}
 const me=lb.uid;L.innerHTML='';rows.forEach((r,i)=>{const d=document.createElement('div');d.className='lr'+(r.u===me?' me':'');d.innerHTML='<b>'+(i<3?['🥇','🥈','🥉'][i]:(i+1))+'</b><span class="ln"></span><span class="ls"><i>'+fmt(r.sc)+'</i><small>⚡ '+((r.lv|0)+1)+'단계</small></span>';d.querySelector('.ln').textContent=r.n;L.appendChild(d)});
 const q=qWk();if(q.sc&&!rows.some(r=>r.u===me)){const d=document.createElement('p');d.className='ht';d.style.textAlign='center';d.textContent='내 이번 주 최고 '+fmt(q.sc)+(save.nick?'':' · 닉네임을 정하면 순위에 올라가요');L.appendChild(d)}}
async function renderLb(){const L=$('lbl');if(lbWk===2)return renderQlb(L);const w=wid()-lbWk;$('lbt0').className='tab'+(lbWk===0?' on':'');$('lbt1').className='tab'+(lbWk===1?' on':'');
 $('lbh').textContent=lbWk===0?'이번 주 판 #'+w+' · 월요일 0시에 새로 시작':'지난 주 판 #'+w+' 최종 순위';
 let lb=LB();if(!lb&&!window.LB){const k=lbWk;L.innerHTML='<p class="ht">불러오는 중…</p>';lb=await waitLB(()=>scr!=='game'&&lbWk===k);if(scr==='game'||lbWk!==k)return}if(!lb){L.innerHTML='<p class="ht">순위표를 아직 연결하지 않았어요.<br>(firebase-config.js 설정 후 열려요)</p>';return}
 L.innerHTML='<p class="ht">불러오는 중…</p>';if(lbBusy)return;lbBusy=true;
 let rows=null;try{rows=await lb.top(w)}catch(e){rows=null}lbBusy=false;if(scr==='game')return;
 if(w!==wid()-lbWk)return;
 if(!rows){L.innerHTML='<p class="ht">'+(lb.full&&Date.now()-lb.full<3600e3?'⏳ 지금 사람이 많아서 순위를 잠깐 못 불러와요.<br>게임은 그대로 할 수 있고, 기록도 나중에 자동으로 올라가요.':'불러오지 못했어요. 잠시 뒤에 다시 눌러 주세요.')+'</p>';return}
 if(!rows.length){L.innerHTML='<p class="ht">'+(lbWk===0?'아직 아무도 없어요. 첫 번째 주인공이 되어 보세요! 🏆':'지난 주 기록이 없어요.')+'</p>';return}
 const me=lb.uid;L.innerHTML='';
 rows.forEach((r,i)=>{const d=document.createElement('div');d.className='lr'+(r.u===me?' me':'');
  const lv=r.live&&Date.now()-r.ts<20*60e3; /* 20분 넘게 소식이 없으면 '진행 중' 아님 (앱을 그냥 닫은 경우) */d.innerHTML='<b>'+(i<3?['🥇','🥈','🥉'][i]:(i+1))+'</b><span class="ln"></span>'+(lv?'<span class="lv">🔥 진행 중</span>':'')+'<span class="ls"><i>'+r.st+'단계</i><small>'+fmt(r.net)+'원</small></span>';
  d.querySelector('.ln').textContent=r.n;d.style.cursor='pointer';d.onclick=()=>{location.href='shop.html?visit='+encodeURIComponent(r.u)};
  if(r.u!==me&&lb.report){const f=document.createElement('button');f.className='lrp';f.textContent='🚩';f.setAttribute('aria-label','신고');f.onclick=ev=>{ev.stopPropagation();reportLb(r)};d.appendChild(f)}L.appendChild(d)});
 const f=document.createElement('p');f.className='ht';f.style.textAlign='center';f.textContent=(rows.length>=30?'위쪽 30명이에요 · ':rows.length+'명 · ')+'이름을 누르면 그 사람 가게를 구경해요 🏪';L.appendChild(f);
 /* 30위 밖이면 내 순위 주변 (위·아래 3명) */
 const sc=lbWk===0?mySc():0;if(rows.length>=30&&sc&&!rows.some(r=>r.u===me)&&lb.around){const h=document.createElement('p');h.className='ht';h.style.textAlign='center';h.textContent='⋯ 내 순위 주변 불러오는 중 ⋯';L.appendChild(h);
  Promise.all([lb.rank(w,sc),lb.around(w,sc)]).then(([n,a])=>{if(scr==='game')return;h.innerHTML='<b>⋯ 내 순위 주변 ⋯</b>';lastRank=rkTxt(n);
   const mk=(r,k,isMe)=>{const d=document.createElement('div');d.className='lr'+(isMe?' me':'');d.innerHTML='<b>'+k+'</b><span class="ln"></span><span class="ls"><i>'+r.st+'단계</i><small>'+fmt(r.net)+'원</small></span>';d.querySelector('.ln').textContent=r.n;if(!isMe){d.style.cursor='pointer';d.onclick=()=>{location.href='shop.html?visit='+encodeURIComponent(r.u)}}return d};
   a.above.forEach((r,i)=>L.appendChild(mk(r,n-a.above.length+i,false)));L.appendChild(mk({n:save.nick,st:save.sub.stage,net:save.sub.net},n,true));a.below.forEach((r,i)=>L.appendChild(mk(r,n+1+i,false)))}).catch(()=>{h.textContent=''})}}
/* 🚩 순위표 신고: 이상한 이름·점수 → 운영자가 확인하고 숨겨요 (자동으로 숨기지 않아요) */
function reportLb(r){if(!window.JUICE)return;JUICE.ask('🚩 신고할까요?','「'+String(r.n||'').slice(0,12)+'」 · 이름이나 점수가 이상하면 알려 주세요. 운영자가 확인해서 숨겨요.','🚩 신고하기',()=>{const lb=LB();if(!lb||!lb.report)return;lb.report(r.u,1).then(()=>toast('🚩 신고했어요. 고마워요!')).catch(()=>toast('이미 신고했거나 잠시 뒤에 다시 해 주세요'))},'취소',null)}
$('lbt0').onclick=()=>openLb(0);$('lbt1').onclick=()=>openLb(1);$('lbr').onclick=()=>{const lb=LB();if(lb&&lb.bust)lb.bust();renderLb()};$('lbx').onclick=()=>{if(scr==='over')show('over');else if(scr==='shop')show('shop');else{if(homeScr==='qm')renderQm();show(homeScr)}};
/* ---------- 공유 ---------- */
/* 자랑하기: 그림 카드 + 링크 (js/share.js) */
if(!window.ART_IMG.cook){const im=new Image();im.src='img/cook1.webp?v=2';window.ART_IMG.cook=im}
const qGift=()=>Math.min(3000,Math.max(600,save.nv|0,Math.round((save.qbest|0)*.1/10)*10));
function qShare(){au();const q=lastQ||{sc:qWk().sc},sc=q.sc|0,url=location.origin+'/',u=url+'?q='+sc+'&n='+encodeURIComponent(save.nick||'친구')+'&w='+wid(),txt='⚡ 붕어빵 무한 굽기 '+fmt(sc)+'점! 이길 수 있어? 😎 (1~3분이면 끝나요)';
 if(navigator.share){navigator.share({title:'붕어빵 무한 굽기',text:txt,url:u}).catch(()=>{});return}SHARE.copy(txt+'\n'+u).then(()=>toast('복사했어요! 카톡에 붙여넣기 하세요'))}
/* ⚡ 단판 등수 보상 (2972주=12/14~ 판부터): 지난 주 내 단판 최고로 순위 → 메달 (숨김 목록 제외) */
let qrkBusy=false;
function qRankReward(tries){const W=wid()-1;if(!window.MEDAL||!MEDAL.payRankQ||W<MEDAL.QRWK||MEDAL.rankPaidQ(W)||qrkBusy)return;let sc=0;for(const x of[save.q,save.qPrev])if(x&&x.w===W&&x.sc>0)sc=x.sc;
 if(!sc||!save.nick){MEDAL.payRankQ(W,0);return}const lb=LB();if(!lb||!lb.qrank||!lb.uid){if((tries|0)<8)setTimeout(()=>qRankReward((tries|0)+1),1500);return}qrkBusy=true;
 Promise.all([fetch('hidden.json?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():{uids:[]}).catch(()=>null),lb.qrank(W,sc)]).then(([hd,n])=>{qrkBusy=false;if(!hd||!n)return;if((hd.uids||[]).includes(lb.uid)){MEDAL.payRankQ(W,-1);return}const m=MEDAL.payRankQ(W,n);if(!m)return;
  const show=()=>{if(scr==='game'||scr==='tut'||scr==='demo'){setTimeout(show,3000);return}snd('fanfare');if(window.JUICE){JUICE.confetti(140);JUICE.ask('⚡ 지난 주 무한 굽기 '+rkTxt(n)+'!','등수 보상으로 🏅 메달 '+m+'개를 받았어요 · 가게 외관에서 메달 스킨을 살 수 있어요','',null,'🏅 좋아요!',null)}else toast('⚡ 지난 주 무한 굽기 '+n+'위! 메달 +'+m)};show()}).catch(()=>{qrkBusy=false})}
function share(o){au();const wk=save.week.id===wid()?save.week:{stage:0,net:0},url=location.origin+'/';
 const st=o&&o.stage!=null?o.stage:wk.stage,net=o&&o.net!=null?o.net:wk.net;
 const curl=()=>url+'?c='+encodeURIComponent(save.nick||'')+'&s='+st+'&w='+wid()+(lastRank?'&r='+encodeURIComponent(lastRank):'')+(window.LB&&LB.uid?'&i='+encodeURIComponent(LB.uid):'');
 const txt=st?'🔥 붕어빵 챌린지 이번 주 '+st+'단계'+(lastRank?' ('+lastRank+')':'')+'까지 갔어요! 내 기록 넘어 봐 😎':'🔥 붕어빵 챌린지 같이 해요! 이번 주 누가 제일 멀리 가는지 겨뤄요 🏆';
 if(!st){if(navigator.share){navigator.share({title:'붕어빵 챌린지',text:txt,url}).catch(()=>{});return}SHARE.copy(txt+'\n'+url).then(()=>toast('복사했어요! 카톡에 붙여넣기 하세요'));return}
 const go=()=>{const u=curl(),cv=SHARE.challenge({nick:save.nick||'붕어빵',stage:st,net,rank:lastRank,wk:wid(),url});SHARE.send(cv,txt.replace('단계(','단계 ('),u,'붕어빵 챌린지')};
 const lb=LB();if(lastRank||!lb){go();return}toast('카드 만드는 중…');const sc=mySc();if(!sc||!lb.rank){go();return}Promise.race([lb.rank(wid(),sc),new Promise(r=>setTimeout(()=>r(null),2500))]).then(n=>{if(n)lastRank=rkTxt(n);go()}).catch(go)}
/* ⚡ 12/13 단판 맛 가짓수: 시작 전에 고르고 기억해요(save.qmf, 처음은 6) · 판 중간엔 창이 안 떠요 */
const qmfOf=()=>Math.max(1,Math.min(6,save.qmf|0||6));
function renderQmf(){const c=qmfOf();$('qmfc').innerHTML=B.R.menu.map((m,i)=>'<button data-n="'+(i+1)+'" class="'+(i+1===c?'on':'')+'">'+m.e+'<small>'+(i?(i+1)+'가지':'팥만')+'</small></button>').join('');
 $('qmft').innerHTML=c>1?'<b>'+B.R.menu.slice(0,c).map(m=>m.e).join('')+'</b> 하나씩 늘어요 · 많을수록 돈↑ 주문 복잡':'🫘 팥으로만! 주문이 단순해요 · 버는 돈은 적어요';
 document.querySelectorAll('#qmfc button').forEach(b=>b.onclick=()=>{save.qmf=+b.dataset.n;store();snd('tap');renderQmf()})}
function pauseGame(){if(scr!=='game'||!s||paused||s.ph!=='play')return;paused=true;$('pause').style.display='block'}
function resumeGame(){if(!paused)return;paused=false;$('pause').style.display='none';last=0}
$('home').onclick=pauseGame;$('p1').onclick=resumeGame;
const askQuit=()=>JUICE.ask('🏳️ 게임을 그만둘까요?','이번 판은 여기서 끝나요','🏳️ 네, 그만둘래요',giveUp,'▶ 계속하기',resumeGame);
$('p2').onclick=askQuit;
/* 📱 뒤로 가기: 게임 중이면 멈추고 물어봐요 */
JUICE.backGuard(()=>scr==='game'&&s&&s.ph==='play',()=>{pauseGame();askQuit()});

/* ---------- 조작 ---------- */
A=ART(cx,{shape:()=>run&&run.mode==='quick'&&run.vMs?run.vMs:0,toast:t=>toast(t),snd:k=>snd(k)});const {em,tx,rr,m2,lite,dark}=A;
/* 📱 11/11 아이폰 VOC '아래쪽 틀이 잘 안 눌려요': 아이폰은 터치 신호(touchstart)도 같이 받아서, 한쪽이 씹혀도 들어가게 (같은 자리 120ms 안 두 번은 한 번으로) */
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1);/* 11/12 VOC(아이폰) '반죽만 놨는데 아직!' = 터치 하나에 pointerdown·touchstart 둘 다 들어옴 (폰이 바쁘면 120ms 넘게 벌어짐) → 시간 대신 '다른 종류 신호끼리 짝'으로 한 번만 */
const PQ=[];const dupTap=e=>{const n=performance.now(),tp=e.__t?'t':'p';for(let i=PQ.length-1;i>=0;i--)if(n-PQ[i].n>700)PQ.splice(i,1);
 const j=PQ.findIndex(q=>q.tp!==tp&&Math.hypot(e.clientX-q.x,e.clientY-q.y)<40);if(j>=0){PQ.splice(j,1);return true}PQ.push({tp,n,x:e.clientX,y:e.clientY});return false};
const touchAlso=(el,fn)=>{if(!IOS)return;el.addEventListener('touchstart',e=>{for(const t of e.changedTouches)fn({clientX:t.clientX,clientY:t.clientY,pointerType:'touch',__t:1,preventDefault(){}})},{passive:true})};
const cvDown=e=>{e.preventDefault();au();if(dupTap(e))return;if(scr==='tut'&&tut){const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;if(tut.done){if(tut.done>.4&&y>420&&y<490)endTut(true);return}const st=TS[tut.i];if(st.hold&&!tut.ready)return;tap(x,y);return}if(scr!=='game'||paused||!s||s.ph!=='play')return;const r=cv.getBoundingClientRect();tap((e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H)};cv.addEventListener('pointerdown',cvDown);touchAlso(cv,cvDown);
cv.addEventListener('contextmenu',e=>e.preventDefault());
function tap(x,y){if(y<34&&ui.pill&&x>=ui.pill[0]&&x<=ui.pill[1]&&run){const lc=B.L(run),dl=run.up.deco|0,as=run.as?B.ASSIST.find(a=>a.k===run.as):null;toast(lc.e+' '+lc.n+(dl?' · 🏮 장식 '+dl+'단계(손님↑)':'')+(as?' · '+as.e+' '+as.n:''));return}A.tapPlay(x,y);drain()}
function drain(){A.drainFx()}

/* ---------- 그리기 (가게와 같은 그림 도구, 배경만 챌린지 노점) ---------- */
function awning(t){const n=15,w=W/n;for(let i=0;i<n;i++){const c=i%2?'#fff6ec':'#e8584a';cx.fillStyle=c;cx.fillRect(i*w,60,w,16);cx.beginPath();cx.arc(i*w+w/2,76,w/2,0,Math.PI);cx.fill()}
 cx.fillStyle='rgba(0,0,0,.12)';cx.fillRect(0,60,W,3)}
function draw(){A.use(s,run,ui);const lc=B.L(run);A.drawPlay({street:true,title:run.nov?'🔥 첫 장사 시작!':run.mode==='quick'?'⚡ 무한 굽기 시작!':undefined,sub:run.nov?'손님 '+B.NOV+'명을 맞아요':run.mode==='quick'?'틀 8개 · 팥부터 · 하트 3개':s.wea.n+' · 컷트라인 '+fmt(s.cut)+'원'+(run.pity&&run.pity.d===s.d?' · 💪 응원 −'+run.pity.p+'%':''),
 bg:t=>{cx.fillStyle='#ffe0b5';cx.fillRect(0,0,W,H);cx.fillStyle='#c9935f';cx.fillRect(0,322,W,78);cx.fillStyle='#d9a873';cx.fillRect(0,322,W,6);cx.fillStyle='rgba(0,0,0,.14)';cx.fillRect(0,328,W,4);cx.fillStyle='#6b5344';cx.fillRect(0,394,W,310)},
 front:t=>{awning(t);/* 카운터 앞판 */const g=cx.createLinearGradient(0,318,0,330);g.addColorStop(0,'#b97d4a');g.addColorStop(1,'#a06a3a');cx.fillStyle=g;cx.fillRect(0,318,W,8)},
 head:t=>{rr(0,0,W,58,0,typeof THEME!=='undefined'?THEME.hud():'#8a5a3a');
  if(run.nov){tx('🔥 첫 장사',16,29,24,'#fff','left');if(scr!=='tut'){const tv=Math.max(0,s.net);if(ui.cv==null)ui.cv=tv;ui.cv+=(tv-ui.cv)*.16;tx('🪙 '+fmt(Math.round(ui.cv)),388,29,22,'#ffe9a0','right')}return}
  if(run.mode==='quick'){tx('⚡ '+((s.qL|0)+1)+'단계',16,22,22,'#fff','left');for(let k=0;k<3;k++){const on=k<(s.hp|0),hb=ui.hb>0&&k===(s.hp|0);A.em(on?'❤️':'🤍',140+k*30+(hb?Math.sin(ui.hb*40)*3:0),22,hb?30:24,on?1:.5)}
   {const tv=Math.max(0,s.net);if(ui.cv==null)ui.cv=tv;ui.cv+=(tv-ui.cv)*.16;if(Math.abs(tv-ui.cv)<1)ui.cv=tv;tx('🏅 '+fmt(Math.round(ui.cv)),388,22,22,'#ffe9a0','right')}
   const q=qWk();if(q.sc){tx('이번 주 최고 '+fmt(q.sc)+(s.net>q.sc?' 🎉 넘었어요!':''),388,46,12,s.net>q.sc?'#ffd23a':'rgba(255,255,255,.8)','right')}tx('❤️ 화난 손님·탄 붕어빵마다 하나씩',16,46,12,'rgba(255,255,255,.8)','left');return}
  tx(s.d+'일차 '+s.wea.e,50,20,22,'#fff','left');
  /* 장소·장식·보조칸을 알약 하나로 (톡 하면 설명) */{const dl=run.up.deco|0,as=run.as?B.ASSIST.find(a=>a.k===run.as):null,pt=lc.e+(dl?' 🏮'+dl:'')+(as?' '+as.e:'');cx.font='bold 15px "Jua","Noto Sans KR",sans-serif';const pw=cx.measureText(pt).width+20;rr(150,8,pw,24,12,'rgba(255,255,255,.22)');tx(pt,160,20,15,'#fff','left');ui.pill=[150,150+pw]}
  {const tv=run.coins+s.net;if(ui.cv==null)ui.cv=tv;ui.cv+=(tv-ui.cv)*.16;if(Math.abs(tv-ui.cv)<1)ui.cv=tv;tx('🪙 '+fmt(Math.round(ui.cv)),385,20,ui.hud>0?26:22,ui.hud>0?'#fff6c0':'#ffe9a0','right')}
  const gr=Math.max(0,Math.min(1.25,s.net/s.cut));rr(128,38,258,12,6,'rgba(0,0,0,.35)');rr(128,38,258*gr/1.25,12,6,gr>=1?'#ffd23a':'#7ed88a');rr(128+258/1.25-1.5,36,3,16,1,'#fff');if(ui.gh!=null&&ui.gh>0){const gx=128+258*Math.min(1.25,ui.gh/s.cut)/1.25;rr(gx-1,35,2,18,1,'rgba(200,230,255,.95)');A.em('👻',gx,30,13,.9)}tx('컷트라인',122,45,13,'#fff','right');/* 막대 위 숫자: 오늘 번 돈 / 컷트라인 */tx(fmt(Math.max(0,Math.round(s.net)))+' / '+fmt(s.cut),128+129,44,11,gr>=1?'#5a3a00':'#fff','center',gr>=1?'#ffd23a':'rgba(0,0,0,.5)')}})}

/* ---------- 도전장 (자랑 링크로 들어온 사람) ---------- */
const rivalOK=()=>save.rival&&save.rival.w===wid()&&save.rival.n;
/* 🎁 11/22 친구 초대: 처음 온 사람(챌린지·가게 기록 없음)만 초대한 사람을 기억 → 가게를 만들면 이어져요 */{try{const iu=(new URLSearchParams(location.search).get('i')||'').slice(0,128);let shop=null;try{shop=JSON.parse(localStorage.getItem('bpShopPubV1')||'null')}catch(e){}if(/^[A-Za-z0-9]{10,128}$/.test(iu)&&!(save.runs|0)&&!save.nick&&!(shop&&shop.name)&&!localStorage.getItem('bpInv'))localStorage.setItem('bpInv',JSON.stringify({u:iu,t:Date.now()}))}catch(e){}}
/* ⚡ 12/13 친구 대결 링크(단판): ?q=점수&n=닉&w=주 */
let qinv=null;{const q=new URLSearchParams(location.search),sc=parseInt(q.get('q'),10),n=(q.get('n')||'').slice(0,12),w=parseInt(q.get('w'),10);if(sc>0&&sc<5e7&&n){qinv={sc,n,w}}if(q.has('q')){try{history.replaceState(null,'',location.pathname)}catch(e){}}}
function showQinv(){if(!qinv)return false;const same=qinv.w===wid(),nm=BADW.bad(qinv.n)?'친구':qinv.n;save.qriv={n:nm,sc:qinv.sc,w:qinv.w};store();
 $('chlt').textContent=nm+'님이 무한 굽기 대결을 보냈어요!';$('chlb').innerHTML=(same?'이번 주 ':'')+'⚡ 무한 굽기 점수 <b style="font-size:26px;color:#c0397a">'+fmt(qinv.sc)+'</b><br>이 점수를 넘을 수 있을까요? 🔥<br><small>1~3분이면 끝나요</small>';$('chl1').textContent='⚡ 대결하기';$('chl').dataset.q='1';$('chl').style.display='block';qinv=null;fun('c9');return true}
let inv=null;{const q=new URLSearchParams(location.search),c=(q.get('c')||'').slice(0,12),sN=parseInt(q.get('s'),10),w=parseInt(q.get('w'),10);
 if(c&&sN>0&&sN<=R.maxStage){inv={n:c,s:sN,r:(q.get('r')||'').slice(0,12),w}}if(q.has('c')){try{history.replaceState(null,'',location.pathname)}catch(e){}}}
function showInvite(){if(!inv)return false;const same=inv.w===wid();if(same&&!BADW.bad(inv.n)&&inv.n!==save.nick){save.rival={n:inv.n,s:inv.s,w:inv.w};store()}
 $('chlt').textContent=(BADW.bad(inv.n)?'친구':inv.n)+'님이 도전장을 보냈어요!';
 $('chlb').innerHTML=same?'이번 주 기록 <b style="font-size:26px;color:#e8642a">'+inv.s+'단계</b>'+(inv.r?'<br>🏆 '+esc(inv.r):'')+'<br>이 기록을 넘을 수 있을까요? 🔥':'지난 주 '+inv.s+'단계까지 갔대요!<br>이번 주엔 내가 이겨 볼까요? 🔥';
 $('chl').style.display='block';inv=null;return true}
/* 🗓️ 월요일: 새 주 판 알림 (한 주에 한 번) */
function newWeek(){if(!(save.runs>0)||!save.week.id||save.week.id>=wid()||save.nwk===wid())return false;save.nwk=wid();store();
 $('nwb').innerHTML=(save.week.id===wid()-1?'지난 주':'지난번')+' 내 기록 <b style="font-size:24px;color:#e8642a">'+save.week.stage+'단계</b><br>'+(wid()===B.V6_WK?'🎢 이번 주부터 <b>50단계 새 규칙</b>! 붕어빵이 식어요 🥶<br>':wid()>=B.V7_WK&&wid()<B.V7_WK+2?'🏔️ 이제 <b>30단계</b>가 끝이에요! 더 짧고, 뒤로 갈수록 짜릿해요<br>':'')+'새 손님 · 새 날씨 · 새 카드!'+(B.wkRule(wid())?'<br>📅 이번 주 규칙: '+B.wkRule(wid()).e+' <b>'+B.wkRule(wid()).n+'</b><br><small>'+B.wkRule(wid()).d+'</small>':'')+'<br>순위표도 0부터 다시 시작해요 🏁';scr='nwk';show('nwk');snd('pop');return true}
$('nw1').onclick=()=>{toMenu();$('m1').click()};$('nw2').onclick=()=>toMenu();
$('chl1').onclick=()=>{$('chl').style.display='none';au();if($('chl').dataset.q){delete $('chl').dataset.q;$('chl1').textContent='⚔️ 도전하기';if(!save.tut){startTut(true,true);return}startQuick();return}if(!save.tut){startTut(true);return}$('m1').click()};
$('chl2').onclick=()=>{$('chl').style.display='none'};
/* ---------- 첫 판 '직접 해보기': 손님 1명·틀 1개, 화살표를 따라 누르면 진행해요 ---------- */
let tut=null;
const TS=[
 {c:'① 빈 틀을 톡! 반죽·속·덮개가 한 번에 🤖',p:()=>MP(),ok:()=>s.mold[0].s>=3},
 {c:'② 막대가 초록 구간에 오면… 지금 톡! 뒤집어요',p:()=>MP(),ok:()=>s.mold[0].s>=4,hold:3},
 {c:'③ 또 초록 구간! 톡 해서 꺼내요',p:()=>MP(),ok:()=>s.rack.length>0||s.served>0,hold:4},
 {c:'④ 손님을 톡! 붕어빵을 건네요',p:()=>CP(),ok:()=>s.served>0}];
/* ⚡ 12/13 처음 온 사람은 단판 따라 하기(q): 8칸 다 열린 단판 화면에서 배우고 바로 진짜 한 판 */
function startTut(fromInv,q){au();fun('c2');run=B.newRun(777,q?'quick':'free');const nov=!!q&&!fromInv&&!save.q1&&!save.qriv&&shopNew();if(nov)run.nov=1;if(q)run.qmf=qmfOf();run.lg=null;run.up.auto=1;s=B.newDay(run);s.ban=0;s.spawnT=999;s.noHint=1;ui=A.newUi();A.use(s,run,ui);
 s.cust=[null,{an:'🐰',ty:'n',ord:[1,0,0,0,0,0],got:[0,0,0,0,0,0],pat:999,max:999,in:1,leave:0,sh:0,ag:9},null];
 tut={i:0,done:0,inv:!!fromInv,t:0,q:!!q,nov};lastMode=q?'quick':lastMode;scr='tut';paused=false;show('none');$('dm').style.display='block';$('dmx').textContent='건너뛰기 ▶';$('home').style.display='none'}
function tutTick(dt){if(!tut)return;s.spawnT=999;tut.t+=dt;s.t=Math.min(s.t,20);const m=s.mold[0];
 if(tut.done){if(tut.done>0)tut.done+=dt;return}
 const st=TS[tut.i];if(st.hold&&m.s===st.hold){const M=R.menu[m.f];if(m.p>1)m.p=1;tut.ready=m.p>=1-M.w*.5}else tut.ready=!st.hold;
 if(st.ok()){tut.i++;tut.t=0;if(tut.i>=TS.length){tut.done=.01;fun('c3');snd('fanfare');if(AU)AU.vib([30,40,60]);if(window.JUICE)JUICE.confetti(120);save.tut=1;store();if(!tut.q)try{localStorage.setItem('bpGift1','1')}catch(e){}}}}
function tutDraw(){if(!tut)return;
 if(tut.done){const u=Math.min(1,tut.done/.35),k=1+.12*Math.sin(Math.min(1,tut.done/.5)*Math.PI);cx.save();cx.globalAlpha=u;cx.translate(225,370);cx.scale(k*(.85+.15*u),k*(.85+.15*u));cx.translate(-225,-370);
  A.rr(30,215,390,300,26,'rgba(255,248,236,.97)');A.em('🎉',225,262,56);A.tx('첫 붕어빵 성공!',225,318,30,'#2a9a4a','center','#fff');
  if(tut.nov){A.rr(60,342,330,54,18,'#fff1c8');A.em('🙋',96,369,28);A.tx('이제 손님 '+B.NOV+'명을 맞아 봐요',242,369,18,'#8a4a10','center','#fff1c8');A.rr(90,425,270,58,22,'#ff8a4a');A.tx('🔥 첫 장사 시작!',225,454,24,'#fff','center','#b04a10');A.tx('끝나면 🎁 가게와 첫 가구를 드려요',225,496,14,'#8a6a4a','center','#fff');cx.restore();return}
  if(tut.q){const gb=Math.abs(Math.sin(performance.now()/260))*4;A.rr(60,342,330,54,18,'#ffe0ee');A.em('❤️',92,369-gb,28);A.tx('이제 진짜 한 판! 하트 3개',238,369,18,'#a0285a','center','#ffe0ee');A.rr(90,425,270,58,22,'#ff8ac0');A.tx('⚡ 무한 굽기 시작!',225,454,24,'#fff','center','#c0397a');A.tx('점수만큼 🎁 가게 코인을 드려요',225,496,14,'#8a6a4a','center','#fff');cx.restore();return}
  const gb=Math.abs(Math.sin(performance.now()/260))*4;A.rr(60,342,330,54,18,'#fff1c8');A.em('🎁',92,369-gb,30);A.tx('첫 선물: 가게 오픈 자금 🪙3,000',238,369,17,'#8a4a10','center','#fff1c8');
  A.rr(90,425,270,58,22,'#ffc94a');A.tx('⚔️ 진짜 도전 시작',225,454,23,'#5a3a22','center','#ffc94a');A.tx('선물은 🏪 내 가게에서 받아요',225,496,14,'#8a6a4a','center','#fff');cx.restore();return}
 const st=TS[tut.i],tg=st.p(),wait=st.hold&&!tut.ready;
 A.rr(16,80,418,50,18,'rgba(90,58,34,.94)');A.tx(wait?'초록 구간이 올 때까지 잠깐만…':st.c,225,105,st.c.length>22?15:17,'#fff','center','#5a3a22');
 if(!wait){const b=Math.abs(Math.sin(performance.now()/180))*10;cx.strokeStyle='rgba(255,220,80,.9)';cx.lineWidth=4;cx.beginPath();cx.arc(tg.x,tg.y,34+b*.6,0,7);cx.stroke();A.em('👆',tg.x+14,tg.y+34+b,46)}}
function endTut(go){const inv2=tut&&tut.inv,tq=tut&&tut.q,nv=!!(tut&&tut.nov);tut=null;s=null;run=null;$('dm').style.display='none';$('dmx').textContent='✕ 그만 보기';save.tut=1;store();
 if(tq){au();fun('c4');startQuick(nv);return}if(go){au();startRun('week');return}toMenu()}
$('ht').onclick=()=>startTut(false);
/* 👋 처음 온 사람: 닉네임 없이 바로 한 판 구워 보기 */
function openWel(){scr='wel';show('wel')}
$('wl1').onclick=()=>{au();snd('pop');startTut(false)};$('wl2').onclick=()=>{toMenu()};
/* ---------- 따라하기 영상: 진짜 게임 화면에서 손가락이 직접 시연해요 ---------- */
let demo=null,demoFrom='how';
function playDemo(from){au();demoFrom=from||'how';run=B.newRun(12345,'free');run.lg=null;run.up.auto=1;s=B.newDay(run);s.ban=0;s.spawnT=999;s.noHint=1;ui=A.newUi();A.use(s,run,ui);
 s.cust=[null,{an:'🐰',ty:'n',ord:[1,0,0,0,0,0],got:[0,0,0,0,0,0],pat:999,max:999,in:1,leave:0,sh:0,ag:9},null];
 demo={i:0,w:0,fx:225,fy:620,tap:0,done:0};scr='demo';paused=false;show('none');$('dm').style.display='block';$('home').style.display='none'}
const MP=()=>({x:A.mpos(0).x+64,y:A.mpos(0).y+29}),FP=()=>({x:225,y:744}),CP=()=>({x:225,y:236});
const inYel=()=>{const m=s.mold[0],M=R.menu[m.f];return m.p>=1-M.w*.3};
const DS=[
 {c:'① 아래에서 맛(팥)을 골라요',p:FP,w:1.1},
 {c:'② 빈 틀을 톡! 반죽·속·덮개가 한 번에 🤖',p:MP,w:1},
 {c:'③ 막대가 초록 구간에 오면 톡! 뒤집어요',p:MP,u:()=>s.mold[0].s===3&&inYel()},
 {c:'④ 또 초록 구간에서 톡! 꺼내면 ✨PERFECT',p:MP,u:()=>s.mold[0].s===4&&inYel()},
 {c:'⑤ 손님을 톡! 붕어빵을 건네요',p:CP,w:1.2},
 {c:'🔥 PERFECT를 이어서 주면 콤보! 이제 직접 해 봐요',p:()=>({x:225,y:560}),w:2.8,end:1}];
function demoTick(dt){if(!demo||demo.done)return;s.spawnT=999;const st=DS[demo.i],tg=st.p(),k=Math.min(1,dt*6);demo.fx+=(tg.x-demo.fx)*k;demo.fy+=(tg.y-demo.fy)*k;if(demo.tap>0)demo.tap-=dt;
 const near=Math.hypot(tg.x-demo.fx,tg.y-demo.fy)<6;demo.w+=dt;
 if(near&&(st.u?st.u():demo.w>=st.w)){if(st.end){endDemo();return}A.tapPlay(tg.x,tg.y);drain();demo.tap=.35;demo.i++;demo.w=0}}
function demoDraw(){if(!demo)return;const st=DS[Math.min(demo.i,DS.length-1)];
 A.rr(16,80,418,50,18,'rgba(90,58,34,.94)');A.tx(st.c,225,105,st.c.length>22?16:18,'#fff','center','#5a3a22');
 if(demo.tap>0){cx.strokeStyle='rgba(255,230,90,'+demo.tap*2.5+')';cx.lineWidth=4;cx.beginPath();cx.arc(demo.fx,demo.fy,30*(1.2-demo.tap*2),0,7);cx.stroke()}
 A.em('👆',demo.fx+12,demo.fy+26-(demo.tap>0?6:0),48)}
function endDemo(){demo=null;s=null;run=null;$('dm').style.display='none';if(demoFrom==='how'){scr='menu';renderHow();show('how')}else toMenu()}
$('hd').onclick=()=>playDemo('how');$('dmx').onclick=()=>{if(scr==='tut')endTut(false);else endDemo()};
/* ---------- 처음 온 사람: 메뉴 안내 (건너뛰기 가능) ---------- */
const TOUR=[['m1','▶ <b>시작</b> — 이번 주 판을 시작해요.<br>이번 주엔 모두 같은 손님이 와요!'],['bk','🏪 <b>내 가게</b> — 꾸미고 키우는 나만의 붕어빵 가게'],['m6','🏆 <b>순위표</b> — 이번 주 친구들과 단계를 겨뤄요'],['m7','📤 <b>친구에게 자랑하기</b> — 내 기록 카드를 카톡으로 보내요'],['m4','📖 <b>규칙</b> — 움직이는 따라하기 영상도 있어요'],['m3','⚙️ <b>설정</b> — 소리 끄기, 닉네임 바꾸기']];
let ti=0;
function tourShow(){document.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'));
 if(ti>=TOUR.length){$('ttx').innerHTML='준비 끝! 🎉<br>게임 방법을 움직이는 영상으로 볼까요?';$('tnx').textContent='▶ 따라하기 보기';$('tsk').textContent='바로 시작';$('tdot').textContent='';$('tcap').style.top='auto';$('tcap').style.bottom='24px';return}
 const [id,txt]=TOUR[ti],el=$(id);el.classList.add('hl');$('ttx').innerHTML=txt;$('tnx').textContent=ti===TOUR.length-1?'다음 ▶':'다음 ▶';$('tsk').textContent='건너뛰기';$('tdot').textContent=(ti+1)+' / '+TOUR.length;
 const br=$('box').getBoundingClientRect(),sc=br.height/H,y=(el.getBoundingClientRect().top-br.top)/sc;if(y>420){$('tcap').style.top='24px';$('tcap').style.bottom='auto'}else{$('tcap').style.top='auto';$('tcap').style.bottom='24px'}}
function startTour(){if(save.tour)return;ti=0;$('tour').style.display='block';tourShow()}
function endTour(){document.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'));$('tour').style.display='none';save.tour=1;store()}
$('tnx').onclick=()=>{if(ti>=TOUR.length){endTour();playDemo('menu');return}ti++;tourShow()};
$('tsk').onclick=()=>endTour();

/* ---------- 반복 ---------- */
let fitS='';function loop(ts){if(scr!==fitS){fitS=scr;fit()}const dt=Math.min(.05,(ts-last)/1000||0);last=ts;
 if(s&&scr==='tut'){const m0=s.mold[0],fast=tut&&!tut.done&&(m0.s===3||m0.s===4)&&!tut.ready;acc+=dt*(fast?2.6:1)*A.tScale();let n=0;while(acc>=B.DT&&n++<10){B.step(s,run,B.DT);acc-=B.DT;drain();tutTick(B.DT)}A.tickFx(dt);if(scr==='tut'){draw();tutDraw()}}
 else if(s&&scr==='demo'){acc+=dt;let n=0;while(acc>=B.DT&&n++<4){B.step(s,run,B.DT);acc-=B.DT;drain()}A.tickFx(dt);demoTick(dt);if(scr==='demo'){draw();demoDraw()}}
 else if(s&&scr==='game'){if(!paused){acc+=dt*A.tScale();let n=0;while(acc>=B.DT&&n++<4){B.step(s,run,B.DT);acc-=B.DT;drain();if(s.done)break}
  A.tickFx(dt);
  if(s.done){draw();if(run.mode==='quick')finishQuick();else finishDay();requestAnimationFrame(loop);return}}draw()}
 if(window.HD&&(scr==='game'||scr==='tut'))HD.tick(ts);requestAnimationFrame(loop)}
function fit(){const b=document.body,bh=window.visualViewport?Math.min(b.clientHeight,Math.round(visualViewport.height)):b.clientHeight,sc=Math.min(b.clientWidth/W,bh/H);$('box').style.transform='translate('+(b.clientWidth-W*sc)/2+'px,'+(bh-H*sc)/2+'px) scale('+sc+')';b.style.background=bh-H*sc>8?'linear-gradient('+(typeof THEME!=='undefined'?THEME.hud():'#8a5a3a')+' 50%,'+(scr==='game'||scr==='tut'||scr==='demo'||scr==='over'?'#583f2e':(typeof THEME!=='undefined'?THEME.hud():'#8a5a3a'))+' 50%)':'';$('box').style.borderRadius=bh-H*sc>8?'0':'';if(window.HD)HD.set(800)}
try{visualViewport.addEventListener('resize',()=>fit())}catch(e){}
/* 11/26 아이폰 홈 화면 앱: 켜자마자는 화면 크기를 잘못 알려 줄 때가 있어서 조금씩 뒤에 다시 맞춰요 */[150,600,1500,3000].forEach(t=>setTimeout(fit,t));addEventListener('pageshow',()=>{fit();setTimeout(fit,400)});addEventListener('resize',fit);addEventListener('orientationchange',()=>setTimeout(fit,200));
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseGame()});
addEventListener('pagehide',pauseGame);
window.__bp2={save,B,get run(){return run},get s(){return s},get tut(){return tut},tgt:()=>tut&&!tut.done?TS[tut.i].p():null,startRun,startDay,tap,drain,finishDay,get scr(){return scr}};
$('snw').onclick=()=>{show(homeScr);NEWS.open()};INSTALL.bind($('sin'));INSTALL.bind($('mapp'));INSTALL.bind($('qmapp'));$('sxf').onclick=()=>{show(homeScr);INSTALL.xfer()};
if(save.q&&save.q.w<wid()&&!(save.qPrev&&save.qPrev.w>=save.q.w)){save.qPrev=save.q;store()}
fit();renderMenu();toQm();{const go=new URLSearchParams(location.search).get('go');if(go==='50'){try{history.replaceState(null,'',location.pathname)}catch(e){}to50()}}
/* ⚡ 12/13 처음 온 사람(가게도 챌린지도 처음): 단판 따라 하기부터 */
if(inApp()&&!save.tut&&!(save.qruns>0)&&!INSTALL.standalone())fun('v2');
/* 12/24: 처음 온 사람이 앱(c0)인지 아이폰 웹(s0)인지 — 나머지는 안드로이드·PC 웹 */if(window.BPFIRST)try{if(window.Capacitor&&typeof Capacitor.isNativePlatform==='function'&&Capacitor.isNativePlatform())fun('c0');else if(INSTALL.ios)fun('s0')}catch(e){}
if(showQinv()){}else if(window.BPFIRST&&!save.tut&&!(save.qruns>0)&&!inv){NEWS.check(true);setTimeout(()=>{if(scr==='menu')startTut(false,true)},150)}
else if(!save.nick&&!save.tut){NEWS.check(true);if(!showInvite())openWel();INSTALL.nudge(false)}else if(showInvite()){}else if(oldRun){store();toast('규칙이 새로 바뀌어서 이번 판은 처음부터 해요')}else if(!NEWS.check(false))newWeek();INSTALL.nudge(!!save.nick||!!save.tut);setTimeout(autoNick,600);setTimeout(()=>rankReward(0),2500);setTimeout(()=>qRankReward(0),4000);requestAnimationFrame(loop);
})();
