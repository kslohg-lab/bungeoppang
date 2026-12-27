/* ===== 🎨 테마: 🏮 겨울밤(기본, 12/3 사용자 '전체 다 시안 D로') · 크림 · 화이트 · 블랙 — 챌린지·가게 공용 =====
   <head>에서 먼저 불러서 깜빡임 없이 <html data-th="..."> 를 달아요. 저장: localStorage bpTheme.
   게임 그림(캔버스)은 그대로, 화면 위 메뉴·창·버튼 색만 바뀌어요.
   글자 속(인라인 스타일)로 색을 준 창은 class 로 맞춰요: thc = 창 바탕, ths = 옅은 칸, thh = 강조 칸, thb = 흰 버튼.
   설정 화면의 [data-thb="cream|white|black"] 버튼을 누르면 바뀌어요. window.THEME = {get, set, list} */
const THEME=(()=>{
const KEY='bpTheme',DEF='night',L=[{k:'night',n:'🏮 겨울밤'},{k:'cream',n:'🍞 크림'},{k:'white',n:'🤍 화이트'},{k:'black',n:'🖤 블랙'}];
/* 12/3 사용자 '겨울밤을 기본으로, 다른 테마도 남겨 줘' → 새 저장 칸(bpTheme2). 예전에 화이트·블랙을 고른 사람은 그대로, 나머지는 겨울밤 */
const KEY2='bpTheme2';
const get=()=>{try{const v=localStorage.getItem(KEY2);if(L.some(x=>x.k===v))return v;const o=localStorage.getItem(KEY);return o==='white'||o==='black'?o:DEF}catch(e){return DEF}};
const V={
 /* 🏮 겨울밤 포장마차: 남색 밤 바탕 · 크림색 창(글자는 진한 갈색 그대로라 읽기 쉬워요) · 등불 주황 주 버튼 · 금색 강조 */
 night:{pg:'#141a33',bx:'#1b2240',cd:'#fbecd0',so:'#f3dfb8',so2:'#e2c697',tx:'#3b2a20',sh:'#b98a4a',pill:'#f3dfb8',hi:'#ffd98a',eq:'#dcebc0',pn:'rgba(251,236,208,.96)',menu:'radial-gradient(ellipse at 50% 0%,#3b4a7a 0%,#222b4d 45%,#171d35 100%)',tbg:'#222b4d',ttx:'#ffe9c2',ov:'rgba(12,16,38,.66)',on:'#3b2a20',ontx:'#ffd98a'},
 white:{pg:'#e9eaee',bx:'#f3f4f6',cd:'#ffffff',so:'#f1f2f5',so2:'#e3e5ea',tx:'#33343a',sh:'#d3d6dd',pill:'#eceef2',hi:'#fff6cc',eq:'#dff5e3',pn:'rgba(255,255,255,.95)',menu:'linear-gradient(#ffe7c2,#f3f4f6)',tbg:'#33343a',ttx:'#fff',ov:'rgba(30,32,40,.5)',on:'#33343a',ontx:'#fff'},
 black:{pg:'#121010',bx:'#1e1a17',cd:'#2b2420',so:'#3a302a',so2:'#4a3e36',tx:'#f2e2cf',sh:'#120e0b',pill:'#3a302a',hi:'#4a3d1e',eq:'#24452e',pn:'rgba(43,36,32,.95)',menu:'linear-gradient(#3a2a1e,#1e1a17)',tbg:'#f2e2cf',ttx:'#2b2420',ov:'rgba(0,0,0,.62)',on:'#f2e2cf',ontx:'#2b2420'}};
function css(k,v){const h='html[data-th="'+k+'"] ';return[
 h+'body{background:'+v.pg+';color:'+v.tx+'}',
 h+'#box{background:'+v.bx+'}',
 h+'button{background:'+v.cd+';color:'+v.tx+';box-shadow:0 4px 0 '+v.sh+'}',h+'button:active{box-shadow:0 1px 0 '+v.sh+'}',
 h+'.card{background:'+v.cd+';color:'+v.tx+'}',h+'.sh{background:'+v.ov+'}',
 h+'.big.sm,'+h+'.tab,'+h+'.rtabs button,'+h+'#dtabs button{background:'+v.cd+';box-shadow:0 4px 0 '+v.sh+'}',
 /* 노란 주 버튼은 그대로 (글자는 진하게) */
 h+'.big:not(.sm):not(.alt):not(.no),'+h+'.tab.on,'+h+'.rtabs button.on,'+h+'#dtabs button.on,'+h+'#dact button.go{background:#ffc94a;color:#4a3010;box-shadow:0 4px 0 #d9a020}',
 h+'.big.alt{color:#1f3a4a}',h+'.big.no,'+h+'.it button.no{background:'+v.so2+';color:#6a6a6a;box-shadow:0 4px 0 '+v.sh+'}',
 h+'.pill{background:'+v.pill+'}',
 h+'.sum,'+h+'.it,'+h+'.lr,'+h+'.rr,'+h+'.dx div{background:'+v.so+'}',
 h+'.it.rec,'+h+'.lr.me,'+h+'.rr.me{background:'+v.hi+'}',
 h+'.card input{background:'+v.so+';color:'+v.tx+';border-color:'+v.so2+'}',
 h+'#hm .pn,'+h+'#stbot,'+h+'#stnm,'+h+'#vbot,'+h+'#vnm,'+h+'#zf{background:'+v.pn+';color:'+v.tx+'}',
 h+'#dc .pn{background:'+v.cd+'}',h+'#dsub button{background:'+v.so+';box-shadow:0 2px 0 '+v.sh+'}',h+'#dsub button.on{background:'+v.on+';color:'+v.ontx+'}',
 h+'.cd.eq{background:'+v.eq+'}',h+'.cd.on{background:'+v.hi+'}',h+'.bar{background:'+v.so2+'}',
 h+'#menu{background:'+v.menu+'}',h+'#toast{background:'+v.tbg+';color:'+v.ttx+'}',
 h+'.thc{background:'+v.cd+'!important;color:'+v.tx+'!important}',h+'.ths{background:'+v.so+'!important;color:'+v.tx+'!important}',h+'.thh{background:'+v.hi+'!important;color:'+v.tx+'!important}',
 h+'.thb{background:'+v.cd+'!important;color:'+v.tx+'!important;box-shadow:0 4px 0 '+v.sh+'!important}',
 h+'.nk div{background:'+v.so+'}',
 /* 새 UI 칸들 */
 h+'.flow,'+h+'.prc,'+h+'.uc,'+h+'.srow,'+h+'.cur,'+h+'.lgb,'+h+'.gl3 div,'+h+'.chip{background:'+v.so+'}',h+'.flow .nd,'+h+'.inf{background:'+v.cd+';color:'+v.tx+'}',h+'.seg{background:'+v.so2+'}',h+'.uc.hot,'+h+'.flow .nd.red{background:'+v.hi+'}',h+'.gl3 div.ok,'+h+'.chip.ok{background:'+v.eq+';color:'+v.tx+'}',h+'.nx{border-color:'+v.so2+'}',h+'.dots i{background:'+v.so2+'}',h+'.lbar{background:'+v.so2+'}',h+'.hero{background:'+v.so+'}',h+'.more{background:transparent;box-shadow:none}',h+'.seg button{background:transparent;box-shadow:none}',h+'.seg button.on{background:#ffc94a;color:#4a3010}',h+'.ub{background:#ffc94a;box-shadow:0 3px 0 #d9a020;color:#4a3010}',h+'.ub.no{background:'+v.so2+';box-shadow:0 3px 0 '+v.sh+';color:'+(v.tx<'#8'?'#6a6a6a':'#a8a8a8')+'}',h+'.ub.done{background:'+v.eq+';box-shadow:0 3px 0 '+v.sh+';color:'+v.tx+'}',h+'.nk div.on{background:'+v.hi+'}',
 /* 연한 색 버튼(초록·분홍·노랑)은 바탕을 그대로 두고 글자만 진하게 */
 h+'.bkg,'+h+'#biz,'+h+'#happ,'+h+'#hdj,'+h+'#hgm,'+h+'#nbs,'+h+'#nst,'+h+'#nms,'+h+'#str,'+h+'#vlk,'+h+'.big.alt,'+h+'#bk,'+h+'#qbk,'+h+'.debt{color:#4a3010}',
 h+'[data-thb]{box-shadow:0 3px 0 '+v.sh+'}'].join('\n')+(k==='black'?'\n'+blackFix(h):'')}
/* 12/8 점검(사용자 '배경과 글자·버튼 색이 같은 게 있는지'): 블랙은 글자가 밝은색이라, 화면 코드가 밝은 바탕을 직접 준 칸(달력·수습생 카드·코치 말풍선·로그인 버튼 등)에서 글자가 안 보였음 → 그런 칸은 진한 글자.
   경영 카드 글자(Lv·알바 줄·+수입 초록)도 밝은 바탕용 색이라 어두운 카드에선 안 보였음 → 밝게 */
function blackFix(h){const D='#2b2420',L=['[style*="background:#f"]','[style*="background: #f"]','[style*="background:#e"]','[style*="background:#d"]','[style*="background:linear-gradient(#f"]','[style*="background:linear-gradient(180deg,#f"]'];return[
 L.map(x=>h+x).join(',')+'{color:'+D+'!important}',
 h+'.lvn{color:#c9a982}',h+'.lvn b{color:#ffb44a}',h+'.lvn small{color:#a8927a}',
 h+'.wk{border-top-color:#5a4a3e}',h+'.wk button{background:#4a3e36;color:#f2e2cf}',h+'.wk span{color:#ead6ba}',h+'.wk span small{color:#bfa888}',
 h+'.seg button i{color:#cdb69a}',h+'.seg button.on i{color:#5a3a22}',h+'.seg button i.up,'+h+'.prc .pt b,'+h+'.uc .st b,'+h+'.lgb .tt b{color:#6fd38f}',h+'.seg button i.dn{color:#ff8a78}',
 h+'#rcv .ml button,'+h+'#rcv .nfr button,'+h+'#rcv .pki button,'+h+'#rcv .rg button{color:#3b2a20}'].join('\n')}
/* 🏮 12/3 사용자 '레시피 연구소처럼 다 바꿔줘 · 테마를 원한 게 아니야' → 모든 창을 같은 모양으로:
   남색 밤 창 + 크림색 칸(진한 갈색 글자) + 빨간 등불 간판 제목 + 금색 탭 + 주황 등불 주 버튼 */
const FV='?v=1',NB='radial-gradient(ellipse at 50% 0%,#3b4a7a 0%,#222b4d 45%,#171d35 100%)',CR='#fbecd0',CR2='#f3dfb8',DK='#3b2a20',LT='#ffe9c2',GD='#ffd98a';
function nightCss(){const h='html[data-th="night"] ';const P=(sel)=>sel.split(',').map(x=>h+x.trim()).join(',');return[
 P('body')+'{background:#141a33;color:'+DK+'}',P('#box')+'{background:'+NB+'}',
 P('button')+'{background:#fff6e4;color:'+DK+';box-shadow:0 4px 0 #c99a52}',P('button:active')+'{box-shadow:0 1px 0 #c99a52}',
 P('.sh')+'{background:rgba(12,16,38,.66)}',
 /* 창: 남색 + 크림 글자 */
 P('.card')+'{background:'+NB+';color:'+LT+';box-shadow:0 0 0 3px #2c3560,0 12px 34px rgba(0,0,0,.5)}',
 P('.ov:not(#rcv) .card h2')+'{display:table;margin:0 auto 10px;background:#c2452f;color:#fff6e4;border-radius:14px 14px 6px 6px;padding:4px 20px;box-shadow:0 4px 0 #8a2a1c,0 0 22px rgba(255,140,90,.35)}',
 P('.card .ht,.card small')+'{color:inherit}',P('.card .ht')+'{opacity:.9}',
 /* 화면 코드가 밝은 바탕을 직접 준 칸(#f…·#e…)은 글자를 진하게 */
 P('.card [style*="background:#f"],.card [style*="background:#e"],.card [style*="background: #f"],#hm [style*="background:#f"],#hm [style*="background:#e"],.card [style*="gradient"][style*="#f"],.evl,.pill')+'{color:'+DK+'!important}',
 P('.card a:not(.pill):not(.bkg):not(#bk):not(#qbk):not([style*="background"])')+'{color:#c9cbe0!important}',P('.card .more')+'{color:#ffe3a8}',
 /* 크림 칸 (글자는 진한 갈색) */
 P('.sum,.it,.lr,.rr,.dx div,.nk div,.flow,.prc,.uc,.srow,.cur,.lgb,.gl3 div,.chip,.hero,.pill,.cd')+'{background:'+CR+';color:'+DK+'}',
 P('.sum b')+'{color:#a8341f}',
 /* 12/5 VOC '선택하는 배경색 좀 낮춰' → 고른 칸·버튼 노란색을 차분하게 (색 A) */
 P('.it.rec,.lr.me,.rr.me,.uc.hot,.flow .nd.red,.nk div.on,.cd.on')+'{background:#f6e6c4;color:'+DK+'}',
 P('.cd.eq,.gl3 div.ok,.chip.ok')+'{background:#dcebc0;color:'+DK+'}',
 P('.flow .nd,.inf')+'{background:#fff8ea;color:'+DK+'}',P('.seg')+'{background:'+CR2+'}',P('.bar,.lbar,.dots i')+'{background:#e2c697}',
 P('.card input')+'{background:#fff6e4;color:'+DK+';border-color:#e2c697}',
 /* 버튼: 주 버튼 = 주황 등불 · 보조(.sm)·탭 = 금색 테두리 · 고른 탭 = 금색 */
 P('.big:not(.sm):not(.alt):not(.no),#dact button.go')+'{background:linear-gradient(180deg,#ff8a5c,#e2543a);color:#fff6e4;box-shadow:0 4px 0 #a8341f,0 0 22px rgba(255,120,80,.32)}',
 P('.big:not(.sm):not(.alt):not(.no):active')+'{box-shadow:0 1px 0 #a8341f}',
 P('.card .big.sm,.card .tab,.card .rtabs button,#dtabs button')+'{background:transparent;color:#ffe3a8;box-shadow:inset 0 0 0 1.5px rgba(255,217,138,.5)}',
 P('.tab.on,.rtabs button.on,#dtabs button.on,.seg button.on,.ub')+'{background:#f1dcb0;color:'+DK+';box-shadow:0 3px 0 #c4a072}',P('.uc.hot')+'{box-shadow:0 0 0 3px #d98e70}',
 P('.seg button')+'{background:transparent;box-shadow:none;color:'+DK+'}',P('.more')+'{background:transparent;box-shadow:none}',
 P('.big.no,.it button.no,.ub.no')+'{background:#4a4f6e;color:#d2d7ee;box-shadow:0 4px 0 #2c3050}',P('.ub.done')+'{background:#dcebc0;color:'+DK+'}',
 P('.big.alt')+'{color:#1f3a4a}',P('.bkg,#biz,#happ,#hdj,#hgm,#nbs,#nst,#nms,#str,#vlk,#bk,#qbk,.debt')+'{color:#4a3010}',
 /* 집 화면 아래 판 · 꾸미기 판 · 길거리 판 = 남색 */
 P('#hm .pn,#dc .pn,#stbot,#stnm,#vbot,#vnm,#zf')+'{background:'+NB+';color:'+LT+';box-shadow:0 0 0 2px #2c3560,0 -6px 24px rgba(0,0,0,.25)}',
 P('#dsub button')+'{background:'+CR+';box-shadow:0 2px 0 #c99a52}',P('#dsub button.on')+'{background:'+DK+';color:'+GD+'}',
 P('#menu')+'{background:'+NB+'}',P('#toast')+'{background:#222b4d;color:'+LT+';border:1.5px solid rgba(255,217,138,.6);box-shadow:0 0 24px rgba(255,190,90,.3)}',
 /* 화면 코드가 직접 색을 준 창: thc = 창 · ths = 칸 · thh = 강조 · thb = 버튼 */
 P('.thc')+'{background:'+NB+'!important;color:'+LT+'!important}',P('.ths')+'{background:'+CR+'!important;color:'+DK+'!important}',P('.thh')+'{background:#ffe3a0!important;color:'+DK+'!important}',
 P('.thb')+'{background:#fff6e4!important;color:'+DK+'!important;box-shadow:0 4px 0 #c99a52!important}',
 /* 🪵 12/4 사용자 '이 게임 정도 느낌(레퍼런스: 판타지 마을 게임)' → 빙으로 그린 틀 그림을 9조각으로 씌워요 (img/frame) */
 P('.card')+'{border:16px solid transparent!important;border-image:url(img/frame/panNavy.webp'+FV+') 58 fill / 16px stretch!important;background:none!important;box-shadow:0 14px 34px rgba(0,0,0,.45)!important;border-radius:0!important;padding:4px 6px!important}',
 P('#hm .pn')+'{border:16px solid transparent!important;border-image:url(img/frame/panNavy.webp'+FV+') 58 fill / 16px stretch!important;background:none!important;box-shadow:0 -4px 20px rgba(0,0,0,.3)!important;border-radius:0!important}',
 /* 12/11 사용자 '맨 위 순위표는 왜 중앙에 안 있지?' → 화면 코드가 margin:0 0 6px처럼 왼쪽 여백을 직접 준 제목도 가운데로 (좌우 auto !important) */
 P('.ov:not(#rcv) .card h2,#rcv h2 .sign')+'{display:table;margin:-8px auto 4px;margin-left:auto!important;margin-right:auto!important;padding:3px 42px 13px;line-height:1.25;white-space:nowrap;max-width:100%;box-sizing:border-box;font-size:22px;background:url(img/frame/ribbon.webp'+FV+') center/100% 100% no-repeat!important;box-shadow:none!important;border-radius:0!important;color:#fff6e4;text-shadow:0 2px 0 #8a2a1c,0 0 6px rgba(120,20,10,.5)}',
 P('.big:not(.sm):not(.alt):not(.no),#dact button.go,#rcv #rgo,#rcv .gzb,#rcv #rsv,#rcv #rag')+'{border:0 solid transparent!important;border-width:14px 16px 20px!important;border-image:url(img/frame/btnOrange.webp'+FV+') 50 56 66 56 fill / 14px 16px 20px stretch!important;background:none!important;box-shadow:none!important;color:#fff8ec!important;text-shadow:0 2px 0 #a8341f;padding-top:0;padding-bottom:0}',
 P('.big:not(.sm):not(.alt):not(.no):active,#rcv #rgo:active')+'{transform:translateY(3px);filter:brightness(.95)}',
 P('.big.alt')+'{border:0 solid transparent!important;border-width:14px 16px 20px!important;border-image:url(img/frame/btnMint.webp'+FV+') 50 56 66 56 fill / 14px 16px 20px stretch!important;background:none!important;box-shadow:none!important}',
 P('.card .big.sm,#rcv #rcx,#rcv #ragn,#rcv #rli,.card .tab,.card .rtabs button,#dtabs button,#rcv .rtabs button')+'{border:0 solid transparent!important;border-width:8px 13px!important;padding:0 2px!important;min-width:0;border-image:url(img/frame/tabWood.webp'+FV+') 66 72 fill / 8px 13px stretch!important;background:none!important;box-shadow:none!important;color:#fff3dc!important;text-shadow:0 1px 0 #5a3418}',
 P('.tab.on,.rtabs button.on,#dtabs button.on,#rcv .rtabs button.on')+'{filter:saturate(.7) brightness(.97);border-image:url(img/frame/tabGold.webp'+FV+') 66 72 fill / 8px 13px stretch!important;color:#5a3418!important;text-shadow:0 1px 0 #fff2b8}',
 /* 집 화면 아래 네모 버튼 = 나무 틀 */
 P('#hm .pn .hmb button,#hm .pn>div>button:not(.big)')+'{border:8px solid transparent!important;padding:0 2px!important;min-width:0;border-image:url(img/frame/frWood.webp'+FV+') 56 fill / 8px stretch!important;background:none!important;box-shadow:none!important;border-radius:0!important}',
 /* ✕ 닫기 = 빨간 금테 단추 */
 P('#hm .hmb button')+'{display:flex!important;flex-direction:column;align-items:center;justify-content:center;height:64px!important;border-width:7px!important;font-size:13px!important;letter-spacing:-.4px;line-height:1.15;gap:1px;overflow:visible}',P('#hm .hmb button img.ei')+'{height:27px!important;max-width:34px!important;margin:0!important}',
 /* 12/5 VOC '플립에서 글씨 겹쳐요' → 주황·민트 큰 버튼 글씨가 아래로 내려가 잘리던 것(위아래 틀 두께 줄임) · 경영 탭 글씨가 나무 기둥에 겹치던 것 */
 P('.big:not(.sm):not(.alt):not(.no),.big.alt,#dact button.go,#rcv #rgo,#rcv .gzb,#rcv #rsv,#rcv #rag')+'{border-width:11px 16px 15px!important;line-height:1.1}',
 P('#utabs')+'{gap:4px!important}',P('#utabs button')+'{font-size:16px!important;letter-spacing:-.3px;border-width:8px 11px!important}',P('#utabs img.ei,#dtabs img.ei')+'{max-width:1.5em!important;margin:0!important}',
 P('#dtabs')+'{gap:4px!important}',P('#rcv .rtabs')+'{gap:3px!important}',P('#rcv .rtabs button')+'{font-size:14.5px!important;letter-spacing:-.6px;border-width:8px 8px!important;white-space:nowrap}',P('#dtabs button')+'{flex:1 1 auto!important;min-width:max-content!important;font-size:15px!important;letter-spacing:-.4px;border-width:8px 10px!important}',
 P('#set .card')+'{top:40px!important}',P('#up .card')+'{display:flex;flex-direction:column}',P('#up #shl')+'{flex:1 1 0;height:auto!important;min-height:0}',P('#up #ux')+'{flex:0 0 54px}',
 /* 12/4 사용자 '도와주기·챌린지 모양 왜 저래' → 두 버튼 같은 높이, 글이 틀 안에, 챌린지는 빨간 불꽃색으로 구분 */
 P('#hm #h1,#hm #hc')+'{height:62px!important;box-sizing:border-box;display:flex!important;flex-direction:column;align-items:center;justify-content:center;line-height:1.1!important;font-size:21px!important;padding:0 4px!important;gap:1px}',
 P('#hm #h1 small,#hm #hc small')+'{display:block!important;margin-top:2px!important;font-size:11px!important;opacity:.95!important;white-space:nowrap}',
 P('#hm #hc')+'{flex:0 0 136px!important;filter:hue-rotate(-18deg) saturate(1.25)}',P('#hm #hc img.ei')+'{height:1em!important}',P('#hm .bl')+'{display:flex;align-items:center;gap:4px;white-space:nowrap}',P('#hm .bl img.ei')+'{height:1.05em!important}',
 /* 12/4 방명록 글자 안 보임 → 밝은 칸 안 글자는 진하게 (방명록·구경 화면 칸들) */
 P('.gb,.gb.new,.gb span,.stg button,#vmk button,#vnt,#vrp,#stfd,#vloc,#nhm button,#hnx')+'{color:'+DK+'!important}',P('.gb small')+'{color:#7a5a3a!important;opacity:1!important}',
 P('#hpt')+'{border:0 solid transparent!important;border-width:8px 13px!important;border-image:url(img/frame/tabGold.webp'+FV+') 66 72 fill / 8px 13px stretch!important;background:none!important;box-shadow:none!important;color:#5a3418!important;line-height:14px!important;height:32px!important;width:70px!important;top:-26px!important}',
 P('#h6 i')+'{top:-10px!important;right:-8px!important;z-index:2}',
 P('button.xb')+'{width:44px!important;height:44px!important;padding:0!important;background:url(img/frame/close.webp'+FV+') center/contain no-repeat!important;box-shadow:none!important;border:0!important;color:transparent!important;font-size:0!important}'].join('\n')}
/* 테마 고르기 줄 (설정 화면) */
const base='.throw{display:flex;gap:6px;margin-top:10px;align-items:center}.throw span{font-size:17px;white-space:nowrap}.throw button{flex:1;height:44px;font-size:16px;padding:0;border-radius:14px}.throw button.on{outline:3px solid #ffc94a}';
function apply(k){document.documentElement.setAttribute('data-th',k);document.querySelectorAll('[data-thb]').forEach(b=>b.classList.toggle('on',b.getAttribute('data-thb')===k));
 const mt=document.querySelector('meta[name="theme-color"]');if(mt)mt.setAttribute('content',k==='night'?'#1b2240':k==='black'?'#1e1a17':k==='white'?'#f3f4f6':'#ffd9a0')}
function set(k){if(!L.some(x=>x.k===k))return;try{localStorage.setItem(KEY2,k)}catch(e){}apply(k)}
(function init(){const st=document.createElement('style');st.textContent=base+'\n'+nightCss()+'\n'+css('white',V.white)+'\n'+css('black',V.black);(document.head||document.documentElement).appendChild(st);apply(get());
 const bind=()=>{document.querySelectorAll('[data-thb]').forEach(b=>{b.onclick=()=>{set(b.getAttribute('data-thb'))}});apply(get())};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind);else bind()})();
/* 게임 화면 위쪽 정보 바 색 (캔버스) */
const hud=()=>({night:'#222b4d',white:'#4b5160',black:'#231d1a'})[get()]||'#8a5a3a';
return{get,set,list:L,hud}})();
