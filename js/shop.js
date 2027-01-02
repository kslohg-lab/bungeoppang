/* ===== 붕어빵 가게: 화면·저장·꾸미기 (굽기 규칙은 위의 BP2 그대로) ===== */
(()=>{
if(typeof CanvasRenderingContext2D!=='undefined'&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(r||0,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
let H=800;/* 세로가 긴 폰에선 화면마다 길어져요 (fit) */const B=BP2,R=B.R,W=450,$=id=>document.getElementById(id),cv=$('cv'),cx=cv.getContext('2d'),fmt=B.fmt,KEY='bpShopPubV1';
/* ---------- 꾸미기 목록 (p=가격, g=필요한 가게 등급, st=필요한 ⭐, 가격 0이고 st가 있으면 ⭐ 보상) ---------- */
const SIGN=[{n:'나무 간판',e:'🪵',p:0,g:0},{n:'리본 간판',e:'🎀',p:900,g:0},{n:'칠판 간판',e:'📝',p:2800,g:1},{n:'네온 간판',e:'💜',p:9000,g:2},{n:'금박 간판',e:'🥇',p:32000,g:3},{n:'무지개 간판',e:'🌈',p:95000,g:4},{n:'황금 왕관 간판',e:'👑',p:300000,g:5},{n:'별빛 간판',e:'✨',p:0,g:0,st:60}];
const AWN=[{n:'빨강 줄무늬',e:'🟥',p:0,g:0},{n:'파랑 줄무늬',e:'🟦',p:700,g:0},{n:'초록 줄무늬',e:'🟩',p:700,g:0},{n:'분홍 물방울',e:'💗',p:2200,g:1},{n:'노랑 줄무늬',e:'🟨',p:2200,g:1},{n:'무지개 차양',e:'🌈',p:11000,g:2},{n:'별빛 차양',e:'⭐',p:45000,g:3},{n:'벚꽃 차양',e:'🌸',p:140000,g:4},{n:'황금 장막',e:'🏅',p:380000,g:5},/* ⭐ 11/19 별 150개 */{n:'은하 차양',e:'🌠',p:0,g:0,st:150}];
const WALL=[{n:'크림 벽',e:'⬜',p:0,g:0,c:'#fff3dc'},{n:'하늘색 벽',e:'🟦',p:600,g:0,c:'#d8ecff'},{n:'민트 벽',e:'🟩',p:600,g:0,c:'#d8f5e4'},{n:'분홍 벽',e:'💗',p:1500,g:0,c:'#ffdce8'},{n:'벽돌 벽',e:'🧱',p:3800,g:1,c:'#c8664a'},{n:'나무판자 벽',e:'🪵',p:9500,g:2,c:'#c89a64'},{n:'타일 벽',e:'🔲',p:28000,g:3,c:'#f2f2ee'},{n:'대리석 벽',e:'🏛️',p:90000,g:4,c:'#ece8e4'},{n:'황금빛 벽',e:'🌟',p:260000,g:5,c:'#f6dc7a'},
 /* 🎀 11/8 추가 (번호는 저장값이라 뒤에만 붙여요, 목록은 가격순으로 보여요) */
 {n:'딸기우유 줄무늬',e:'🍓',p:2500,g:0,c:'#ffe6ee'},{n:'물방울 벽지',e:'⚪',p:6000,g:1,c:'#fff4d6'},{n:'벚꽃 벽지',e:'🌸',p:15000,g:2,c:'#fdebf1'},{n:'하트 벽지',e:'💗',p:40000,g:3,c:'#ffe3ea'},{n:'밤하늘 별 벽지',e:'🌙',p:120000,g:4,c:'#2f3a6e'},{n:'붕어빵 무늬 벽지',e:'🐟',p:0,g:0,m:15,c:'#fff0cf'},
 /* 🎨 11/13 추가: 싼 파스텔부터 고급 벽지까지 */
 {n:'레몬 줄무늬',e:'🍋',p:2000,g:0,c:'#fff8d8'},{n:'민트 줄무늬',e:'🌿',p:2000,g:0,c:'#eefaf3'},{n:'라벤더 체크',e:'💜',p:8000,g:1,c:'#f3ecfb'},{n:'구름 하늘 벽지',e:'☁️',p:30000,g:2,c:'#cfe6ff'},
 {n:'원목 웨인스코팅',e:'🪵',p:60000,g:3,c:'#f6eddc'},{n:'무지개 파스텔 벽',e:'🌈',p:180000,g:4,c:'#ffffff'},{n:'디저트 가게 벽지',e:'🧁',p:1200000,g:5,c:'#ffe4ec'},{n:'로열 다마스크',e:'👑',p:3000000,g:6,c:'#3e2a5c'},
 /* 🆕 12/18 그림 벽지 12종 (tx = img/cafe 그림, 새 바닥과 짝) */
 {n:'장미 대리석',e:'👑',p:6000000,g:6,c:'#f6dde2',tx:'wl_rose'},{n:'벚꽃 가지 벽지',e:'🌸',p:500000,g:3,c:'#fbdde3',tx:'wl_sakura'},{n:'별밤 벽지',e:'🌙',p:3000000,g:5,c:'#1e2a5a',tx:'wl_star'},{n:'딸기 벽지',e:'🍓',p:300000,g:3,c:'#fbf1e2',tx:'wl_berry'},
 {n:'곰돌이 벽지',e:'🧸',p:700000,g:4,c:'#cfe0f2',tx:'wl_bear'},{n:'통나무 벽',e:'🪵',p:1500000,g:5,c:'#b07a4c',tx:'wl_log'},{n:'라벤더 꽃 벽지',e:'💜',p:500000,g:3,c:'#c8b6dc',tx:'wl_lav'},{n:'민트 물방울 벽지',e:'🌿',p:300000,g:3,c:'#bfe2d2',tx:'wl_mint'},
 {n:'구름 벽지',e:'☁️',p:700000,g:4,c:'#bcdcf2',tx:'wl_cloud'},{n:'꿀벌집 벽지',e:'🍯',p:1500000,g:5,c:'#f6dc8a',tx:'wl_honey'},{n:'체크 울 벽지',e:'🧣',p:900000,g:4,c:'#e8d6b4',tx:'wl_plaid'},{n:'장미 줄무늬 벽지',e:'🌹',p:1200000,g:5,c:'#f6d2d6',tx:'wl_stripe'}];
const FLOOR=[{n:'시멘트 바닥',e:'⬜',p:0,g:0},{n:'체크무늬 바닥',e:'🏁',p:1400,g:0},{n:'나무 바닥',e:'🪵',p:4800,g:1},{n:'잔디',e:'🌱',p:11000,g:2},{n:'돌길',e:'🪨',p:36000,g:3},{n:'레드카펫',e:'🟥',p:110000,g:4},{n:'별빛 유리 바닥',e:'💎',p:320000,g:5},
 {n:'파스텔 체크 타일',e:'🧁',p:3000,g:0},{n:'쪽모이 원목 마루',e:'🪵',p:15000,g:2},{n:'하늘 타일',e:'💙',p:25000,g:3},{n:'곰돌이 러그',e:'🧸',p:60000,g:3},{n:'무지개 모자이크',e:'🌈',p:150000,g:4},{n:'붕어빵 타일',e:'🐟',p:0,g:0,m:15},
 /* 🎨 11/13 추가 */
 {n:'레몬 체크',e:'🍋',p:2500,g:0},{n:'민트 체크',e:'🌿',p:2500,g:0},{n:'라벤더 체크',e:'💜',p:8000,g:1},{n:'화이트 원목',e:'🤍',p:25000,g:2},
 {n:'구름 카펫',e:'☁️',p:60000,g:3},{n:'딸기우유 대리석',e:'🍓',p:150000,g:4},{n:'초콜릿 타일',e:'🍫',p:400000,g:5},{n:'황금 결 대리석',e:'✨',p:1500000,g:6},/* ⭐ 11/19 별 200개 */{n:'은하수 바닥',e:'🌌',p:0,g:0,st:200},
 /* 🆕 12/18 그림 바닥 12종 (tx = img/cafe 그림) */
 {n:'딸기 체크 타일',e:'🍓',p:300000,g:3,tx:'fl_berry'},{n:'퍼즐 매트',e:'🧩',p:300000,g:3,tx:'fl_puzzle'},{n:'벚꽃잎 마루',e:'🌸',p:500000,g:3,tx:'fl_sakura'},{n:'라벤더 꽃 카펫',e:'💜',p:500000,g:3,tx:'fl_lav'},
 {n:'민트 테라초',e:'🌿',p:700000,g:4,tx:'fl_terra'},{n:'구름 타일',e:'☁️',p:700000,g:4,tx:'fl_cloud'},{n:'파스텔 육각 타일',e:'🔷',p:900000,g:4,tx:'fl_hex'},{n:'체크 울 카펫',e:'🧣',p:900000,g:4,tx:'fl_plaid'},
 {n:'헤링본 원목',e:'🪵',p:1500000,g:5,tx:'fl_herring'},{n:'꿀벌집 타일',e:'🍯',p:1500000,g:5,tx:'fl_honey'},{n:'별밤 카펫',e:'🌙',p:3000000,g:5,tx:'fl_star'},{n:'장미 대리석',e:'👑',p:6000000,g:6,tx:'fl_pmarble'}];
const SIDE=[{n:'없음',e:'➖',p:0,g:0},{n:'화분',e:'🪴',p:700,g:0,sz:56},{n:'벤치',e:'🪑',p:2600,g:1,sz:60},{n:'등불',e:'🏮',p:5200,g:1,sz:66},{n:'나무',e:'🌳',p:9800,g:2,sz:96},{n:'자전거',e:'🚲',p:14000,g:2,sz:64},{n:'분수',e:'⛲',p:42000,g:3,sz:96},{n:'회전목마',e:'🎠',p:150000,g:4,sz:104},{n:'작은 타워',e:'🗼',p:320000,g:5,sz:124},{n:'대관람차',e:'🎡',p:600000,g:6,sz:134}];
const MAS=[{n:'없음',e:'➖',p:0,g:0},{n:'강아지',e:'🐶',p:2400,g:0},{n:'고양이',e:'🐱',p:2400,g:0},{n:'토끼',e:'🐰',p:5200,g:1},{n:'판다',e:'🐼',p:16000,g:2},{n:'여우',e:'🦊',p:26000,g:2},{n:'사자',e:'🦁',p:52000,g:3},{n:'용',e:'🐉',p:210000,g:4},{n:'유니콘',e:'🦄',p:420000,g:5},{n:'황금 붕어',e:'🌟',p:0,g:0,st:100}];
const LIT=[{n:'없음',e:'➖',p:0,g:0},{n:'전구줄',e:'💡',p:3200,g:1},{n:'별 조명',e:'⭐',p:12000,g:2},{n:'네온 불빛',e:'🌃',p:41000,g:3},{n:'샹들리에',e:'🔮',p:150000,g:4},{n:'오로라 조명',e:'🌌',p:520000,g:6}];
const SKY=[{n:'맑은 낮',e:'☀️',p:0,g:0},{n:'노을',e:'🌇',p:3000,g:0},{n:'별밤',e:'🌙',p:10500,g:1},{n:'눈 내리는 거리',e:'❄️',p:36000,g:2},{n:'벚꽃 거리',e:'🌸',p:72000,g:3},{n:'단풍 거리',e:'🍁',p:72000,g:3},{n:'오로라 밤',e:'🌌',p:250000,g:5},{n:'무지개 낮',e:'🌈',p:0,g:0,st:40},
 /* 🏞️ 11/13 그림 배경 (빙 그림 img/bg_*.webp): gr=땅 색, hf=그림에서 땅이 시작하는 높이, nt=밤 */
 {n:'시골 들판',e:'🌻',p:400000,g:4,img:'farm',gr:'#a7cc5a',hf:0.86},{n:'바닷가',e:'🏖️',p:600000,g:4,img:'beach',gr:'#fae9ca',hf:0.86},{n:'벚꽃 언덕',e:'🌸',p:800000,g:5,img:'sakura',gr:'#bed699',hf:0.82},{n:'눈 덮인 산',e:'🏔️',p:800000,g:5,img:'snow',gr:'#ecf3fa',hf:0.79},{n:'과자 나라',e:'🍭',p:1500000,g:5,img:'candy',gr:'#f8b9cd',hf:0.84},{n:'도시 야경',e:'🌃',p:1500000,g:5,img:'city',gr:'#1f3a33',hf:0.85,nt:1},{n:'동화 속 성',e:'🏰',p:3000000,g:6,img:'castle',gr:'#b2cb88',hf:0.84},{n:'우주',e:'🪐',p:5000000,g:6,img:'space',gr:'#ae91d9',hf:0.78,nt:1}];
const TOP=[{n:'없음',e:'➖',p:0,g:0},{n:'잉어 깃발 줄',e:'🎏',p:2000,g:0},{n:'풍선 아치',e:'🎈',p:6500,g:1},{n:'대형 붕어 조형물',e:'🐟',p:24000,g:2},{n:'LED 전광판',e:'🪧',p:60000,g:3},{n:'황금 왕관 장식',e:'👑',p:200000,g:4},{n:'불꽃놀이',e:'🎆',p:450000,g:5}];
const MSH=[{n:'붕어 틀',e:'🐟',p:0,g:0},{n:'동그라미 틀',e:'⚪',p:800,g:0},{n:'네모 틀',e:'🟧',p:1500,g:0},{n:'세모 틀',e:'🔺',p:2600,g:1},{n:'하트 틀',e:'💗',p:6000,g:1},{n:'별 틀',e:'⭐',p:14000,g:2},{n:'곰돌이 틀',e:'🐻',p:38000,g:3},{n:'구름 틀',e:'☁️',p:90000,g:4},{n:'왕관 틀',e:'👑',p:240000,g:5}];
/* 🏠 외관 스킨: 붕어빵 거리에서 보이는 가게 겉모습 (그림은 street.js) */
const MS2=1796050800000,MS3=1798729200000; /* 12/5 사용자: 12월·1월 세트 값은 효과가 아니라 '10~30대 여성 인기' 순서로 → 100·150·200·250·300 (북극곰·코코아 머그 300 … 나무집 계열 100) · 효과(a·h)는 그대로 · 이미 산 것은 그대로 */ /* 2026-12-01 · 2027-01-01 00:00 한국 시간 */
const SKIN=[{n:'기본 가게',e:'🏪',p:0,g:0},{n:'벽돌집',e:'🧱',p:60000,g:1,img:'img/sk/c1.webp'},{n:'통나무 오두막',e:'🪵',p:150000,g:2,img:'img/sk/c2.webp'},{n:'한옥',e:'🏯',p:350000,g:3,img:'img/sk/c3.webp'},{n:'카페 테라스',e:'☕',p:700000,g:4,img:'img/sk/c4.webp'},{n:'과자집',e:'🍭',p:1300000,g:5,img:'img/sk/c5.webp'},{n:'성',e:'🏰',p:2500000,g:6,img:'img/sk/c6.webp'},
 /* 🏅 메달 스킨: 메달로만 사요 (그림 img/sk, 싼 것 → 비싼 것) */
 {n:'분홍 비늘 집',e:'🏅',p:0,g:0,m:30,img:'img/sk/m1.webp',a:2,h:0},{n:'숲속 트리하우스',e:'🏅',p:0,g:0,m:30,img:'img/sk/m2.webp',a:0,h:3},{n:'붕어 기차',e:'🏅',p:0,g:0,m:30,img:'img/sk/m3.webp',a:0,h:3},{n:'눈 오는 오두막',e:'🏅',p:0,g:0,m:30,img:'img/sk/m4.webp',a:2,h:0},{n:'진저브레드 하우스',e:'🏅',p:0,g:0,m:30,img:'img/sk/m5.webp',a:0,h:3},{n:'붕어 목조 주막',e:'🏅',p:0,g:0,m:50,img:'img/sk/m6.webp',a:0,h:4},{n:'벚꽃 한옥',e:'🏅',p:0,g:0,m:50,img:'img/sk/m7.webp',a:3,h:0},{n:'붕어 버섯 집',e:'🏅',p:0,g:0,m:50,img:'img/sk/m8.webp',a:0,h:4},{n:'우주 돔 가게',e:'🏅',p:0,g:0,m:50,img:'img/sk/m9.webp',a:3,h:0},{n:'붕어 지붕 집',e:'🏅',p:0,g:0,m:80,img:'img/sk/m10.webp',a:0,h:6},{n:'하얀 붕어 집',e:'🏅',p:0,g:0,m:80,img:'img/sk/m11.webp',a:4,h:0},{n:'눈 덮인 붕어 오두막',e:'🏅',p:0,g:0,m:80,img:'img/sk/m12.webp',a:4,h:0},{n:'붕어 등대',e:'🏅',p:0,g:0,m:80,img:'img/sk/m13.webp',a:0,h:6},{n:'붕어 잠수함',e:'🏅',p:0,g:0,m:120,img:'img/sk/m14.webp',a:0,h:8},{n:'벚꽃 붕어 가게',e:'🏅',p:0,g:0,m:120,img:'img/sk/m15.webp',a:5,h:0},{n:'왕관 붕어 집',e:'🏅',p:0,g:0,m:120,img:'img/sk/m16.webp',a:0,h:8},{n:'분홍 고양이 집',e:'🏅',p:0,g:0,m:120,img:'img/sk/m17.webp',a:5,h:0},{n:'황금 붕어 궁전',e:'🏅',p:0,g:0,m:150,img:'img/sk/m18.webp',a:6,h:5},{n:'고양이 얼굴 집',e:'🏅',p:0,g:0,m:150,img:'img/sk/m19.webp',a:6,h:5},{n:'꼬리 붕어빵 집',e:'🏅',p:0,g:0,m:150,img:'img/sk/m20.webp',a:6,h:5},
 /* 🏅 2차 (12월 1일 0시 공개 · from = 그 시각 ms, 그 전엔 미리보기만) */
 {n:'분홍 지붕 작은 집',e:'🏅',p:0,g:0,m:200,img:'img/sk/m21.webp',a:2,h:0,from:MS2},{n:'빨간 기와 가게',e:'🏅',p:0,g:0,m:100,img:'img/sk/m22.webp',a:0,h:3,from:MS2},
 {n:'아이싱 쿠키 집',e:'🏅',p:0,g:0,m:250,img:'img/sk/m23.webp',a:3,h:0,from:MS2},{n:'비늘 지붕 통나무집',e:'🏅',p:0,g:0,m:100,img:'img/sk/m24.webp',a:0,h:4,from:MS2},
 {n:'아치 지붕 카라반',e:'🏅',p:0,g:0,m:150,img:'img/sk/m25.webp',a:4,h:0,from:MS2},{n:'분홍 마차 가게',e:'🏅',p:0,g:0,m:200,img:'img/sk/m26.webp',a:0,h:6,from:MS2},
 {n:'이층 붕어 간판 집',e:'🏅',p:0,g:0,m:100,img:'img/sk/m27.webp',a:0,h:8,from:MS2},{n:'눈 내린 크리스마스 집',e:'🏅',p:0,g:0,m:150,img:'img/sk/m28.webp',a:6,h:5,from:MS2},
 /* 🏅 3차 (1월) */
 {n:'귤 가게',e:'🏅',p:0,g:0,m:250,img:'img/sk/m31.webp',a:2,h:0,from:MS3},{n:'북극곰 가게',e:'🏅',p:0,g:0,m:300,img:'img/sk/m32.webp',a:0,h:3,from:MS3},
 {n:'코코아 머그 가게',e:'🏅',p:0,g:0,m:300,img:'img/sk/m34.webp',a:3,h:0,from:MS3},{n:'이글루 가게',e:'🏅',p:0,g:0,m:200,img:'img/sk/m30.webp',a:0,h:4,from:MS3},
 {n:'복주머니 가게',e:'🏅',p:0,g:0,m:150,img:'img/sk/m36.webp',a:4,h:0,from:MS3},{n:'군고구마 가게',e:'🏅',p:0,g:0,m:100,img:'img/sk/m35.webp',a:0,h:6,from:MS3},
 {n:'얼음 성',e:'🏅',p:0,g:0,m:250,img:'img/sk/m33.webp',a:0,h:8,from:MS3},{n:'설날 한옥 떡집',e:'🏅',p:0,g:0,m:150,img:'img/sk/m29.webp',a:6,h:5,from:MS3},
 /* ⭐ 11/19 별 300개 */{n:'별 왕관 가게',e:'👑',p:0,g:0,st:300,img:'img/sk/s1.webp'},
 /* 🏬 12/27 사용자 '중간·큰 가게는 스킨으로 새로 팔자': 마을에서 크게 보이는 외관 (sz 1 중간 약 4.1칸 · 2 큰 약 4.9칸, street.js SK와 순서 같게). 수입 보너스 없음, 대신 쓰는 동안 가진 외관 중 제일 좋은 보너스를 100%로 쳐서 손해가 없어요 */
 {n:'2층 고양이 카페',e:'🏬',p:0,g:0,m:300,img:'img/sk/a1.webp',sz:1},{n:'붕어빵 빵집',e:'🏬',p:0,g:0,m:300,img:'img/sk/a2.webp',sz:1},{n:'눈꽃 온실',e:'🏬',p:0,g:0,m:300,img:'img/sk/a3.webp',sz:1},{n:'왕고양이 가게',e:'🏬',p:0,g:0,m:600,img:'img/sk/b1.webp',sz:2},{n:'황금 붕어 호텔',e:'🏬',p:0,g:0,m:600,img:'img/sk/b2.webp',sz:2},{n:'붕어빵 백화점',e:'🏬',p:0,g:0,m:600,img:'img/sk/b3.webp',sz:2},{n:'북극곰 산장',e:'🏬',p:0,g:0,m:600,img:'img/sk/b4.webp',sz:2}];
const SZN=['','중간 가게','큰 가게'];
/* ✨ 12/5 가게 주변 효과 (메달 · 보이기만) — fx = js/fx.js 종류 번호 · win = 겨울(12~2월)에만 팔아요 · from = 그날부터 */
const FXL=[{n:'효과 없음',e:'🚫',p:0,g:0,off:1},{n:'붕어 비눗방울',e:'🫧',p:0,g:0,m:300,img:'img/fx/t_1.webp',fx:1},{n:'하트 퐁퐁',e:'💗',p:0,g:0,m:250,img:'img/fx/t_2.webp',fx:2},{n:'반짝이 가루',e:'✨',p:0,g:0,m:200,img:'img/fx/t_3.webp',fx:3},{n:'함박눈',e:'❄️',p:0,g:0,m:200,img:'img/fx/t_4.webp',fx:4,win:1},{n:'팔랑 나비',e:'🦋',p:0,g:0,m:150,img:'img/fx/t_5.webp',fx:5},{n:'벚꽃잎',e:'🌸',p:0,g:0,m:250,img:'img/fx/t_6.webp',fx:6,from:1803826800000}];
const SLOTS=[{k:'skin',n:'외관',L:SKIN},{k:'sign',n:'간판',L:SIGN},{k:'shape',n:'틀 모양',L:MSH},{k:'top',n:'지붕 장식',L:TOP},{k:'awn',n:'차양',L:AWN},{k:'wall',n:'벽',L:WALL},{k:'floor',n:'바닥',L:FLOOR},{k:'sL',n:'왼쪽 장식',L:SIDE},{k:'sR',n:'오른쪽 장식',L:SIDE},{k:'mas',n:'마스코트',L:MAS},{k:'lit',n:'조명',L:LIT},{k:'sky',n:'하늘',L:SKY},{k:'fx',n:'주변 효과',L:FXL}];
const GR=[{n:'노점',e:'🛒',at:0},{n:'골목 가게',e:'🏠',at:60},{n:'동네 맛집',e:'🍴',at:250},{n:'줄 서는 가게',e:'🚶',at:700},{n:'소문난 명가',e:'🏮',at:1500},{n:'전국구 맛집',e:'🌏',at:3000},{n:'전설의 가게',e:'👑',at:6000},
 /* 👑 12/12 사용자 '전설의 가게에서 멈췄는데 더 등급화' (표 승인): 실측 사장님 16,248점 · 1위 51,453점 → 1위도 맨 위까지 약 5~6달. 오를 때마다 🏅 메달 30 (grPay) */
 {n:'보석 가게',e:'💎',at:12000},{n:'붕어빵 성',e:'🏰',at:20000},{n:'무지개 명가',e:'🌈',at:35000},{n:'달빛 명가',e:'🌙',at:60000},{n:'별빛 명가',e:'⭐',at:100000},{n:'우주 맛집',e:'🪐',at:160000},{n:'은하수 명가',e:'🌌',at:250000},{n:'붕어빵의 신',e:'🐟',at:400000}];
const GRM=30,GR_OLD=6; /* 전설의 가게(6) 위 등급마다 메달 30 · save.grM = 메달을 받은 가장 높은 등급 */
const charmOf=it=>{const v=it.p>0?it.p:(it.st?it.st*1500:0);return v>0?Math.floor(Math.log2(v/200+1)):0};
/* ---------- 저장 ---------- */
const DEF=()=>({v:1,name:'',seed:(Math.random()*4294967296)>>>0,coins:0,day:1,up:{mold:0,speed:0,auto:1,pat:0,deco:0,loc:0},autoG:1,nf:1,nfUse:1,fu:[0,0,0,0,0,0],served:0,days:0,stars:0,dex:{},dexS:{},dexAll:0,own:{skin:[0],shape:[0],top:[0],sign:[0],awn:[0],wall:[0],floor:[0],sL:[0],sR:[0],mas:[0],lit:[0],sky:[0],fx:[0]},eq:{skin:0,shape:0,top:0,sign:0,awn:0,wall:0,floor:0,sL:0,sR:0,mas:0,lit:0,sky:0,fx:0},avg:0,bestNet:0,bestCombo:0,snd:true,fur:null,inv:{},room:5,r5:1,st:{bake:1,serve:1,promo:0},bought:[]});
let save=DEF();try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&typeof o==='object'){if(Array.isArray(o.fur))o.fur=o.fur.filter(f=>!f.pend);save=Object.assign(DEF(),o);save.up=Object.assign(DEF().up,o.up);save.own=Object.assign(DEF().own,o.own);if(!save.st||typeof save.st!=='object')save.st=DEF().st;if(!Array.isArray(save.bought))save.bought=[];save.eq=Object.assign(DEF().eq,o.eq);if(!save.dex)save.dex={};if(!Array.isArray(save.fu))save.fu=[0,0,0,0,0,0];if(!save.inv||typeof save.inv!=='object')save.inv={};if(!(save.room>=4))save.room=4;if(!o.r5){/* 📐 11/8 모든 가게 +1칸 */save.room=Math.min(11,save.room+1);save.bought=save.bought.map(x=>(x|0)+1);save.r5=1}if(!save.dexS)save.dexS={}
 /* 🤖 12/2 사용자: 자동 반죽기는 처음부터. 이미 산 가게는 5,000코인을 한 번 돌려줘요 (autoG 표시로 두 번 안 받아요) */
 if(!o.autoG){const paid=((o.up&&o.up.auto)|0)>0;save.up.auto=1;save.autoG=1;if(paid)save.coins=(+save.coins||0)+5000;setTimeout(()=>{try{store();if(paid)toast('🤖 자동 반죽기가 이제 기본이에요! 산 값 🪙5,000을 돌려드렸어요')}catch(e){}},1800)}
 /* 🧪 12/3 레시피: 옛 가게는 '우리 가게 붕어빵 ⭐3'이 대표 메뉴로 (수입 그대로) + 시식권 3장 */
 if(window.RCP&&!o.rcp&&save.name){RCP.ensure(save);setTimeout(()=>{try{store()}catch(e){}},1900)}}}catch(e){}
/* 🎁 11/22 친구 초대: 처음 온 사람이 초대 링크(?visit= 가게 자랑 · ?i= 챌린지 자랑)로 오면 초대한 사람을 기억 */
{try{const q=new URLSearchParams(location.search),iu=(q.get('i')||q.get('visit')||'').slice(0,128);let ch=null;try{ch=JSON.parse(localStorage.getItem('bungeoppang2Pub1')||'null')}catch(e){}
 if(/^[A-Za-z0-9]{10,128}$/.test(iu)&&!save.name&&!(save.days|0)&&!(ch&&(ch.runs|0))&&!localStorage.getItem('bpInv'))localStorage.setItem('bpInv',JSON.stringify({u:iu,t:Date.now()}))}catch(e){}}
const store=()=>{if(window.__noStore)return;/* 기록 옮겨 받는 중엔 덮어쓰지 않기 */SAFESET(KEY,JSON.stringify(save))};
/* 처음 가구: 새 가게(또는 업데이트 전 가게)에 탁자·의자 2개·화분을 놓아 드려요 */
/* 🔥 12/22 가게 틀 4칸부터(전 2칸): 첫 장사는 8칸인데 가게에 오면 2칸이라 답답 · 봇: 신규 한 판 손님 7.7→13.2명, 놓침 1.3→0.1. 이미 4칸 이상인 가게는 그대로 */
if(((save.up&&save.up.mold)|0)<2)save.up.mold=2;
const starter=()=>{if(Array.isArray(save.fur))return;save.inv=Object.assign({chair:2,table:1,plant:1},save.inv);save.fur=[{k:'table',x:0,y:2,d:0},{k:'chair',x:0,y:3,d:1},{k:'chair',x:1,y:2,d:1},{k:'plant',x:0,y:1,d:0}];store()};starter();
const gradeOf=n=>{let g=0;for(let i=0;i<GR.length;i++)if(n>=GR[i].at)g=i;return g};
/* 🏪 11/14 VOC: 등급 점수 = 도와주기로 직접 대접한 손님 + 자동 영업 손님 4명당 1점 (6.13.10: 절반은 꾸밈 많은 가게가 3단계씩 뛰어서 낮춤) */
const grPts=()=>(save.served|0)+Math.floor((save.bizCust|0)/4);
const grade=()=>gradeOf(grPts());
/* 새 등급(7~) 메달: 등급마다 한 번만 · 여러 단계를 한꺼번에 넘으면 넘은 만큼 */
const grDue=()=>{const g=grade(),m=Math.max(GR_OLD,save.grM|0);return g>m?{g,m,n:(g-m)*GRM}:null};
function grPay(){const d=grDue();if(!d)return 0;if(window.MEDAL&&MEDAL.add)MEDAL.add(d.n);save.grM=d.g;store();return d.n}
const eqIt=(k,pv)=>{const sl=SLOTS.find(x=>x.k===k);const id=pv&&pv.k===k?pv.id:eqG(k);return sl.L[id]||sl.L[0]};
/* 11/8 다양하게 놓기 보너스: 가구 종류 하나마다 꾸미기 점수 +150 · 매력 +1 (같은 걸 여러 개 놓아도 깎이진 않아요) */
/* ✨ 11/9 가구 반짝 강화 ★1~3: 놓인 가구를 골라 코인으로 강화(값의 3배·8배·20배, 합 31배) → 반짝이 + 꾸미기 점수(들인 돈/200)
   보관함에 넣어도 ★은 남아요(save.stS {키:[★…]}) → 다시 놓을 때 높은 ★부터 돌아와요. 서버엔 'k,x,y,d,s' */
const STC=[3,8,20],STS=[0,3,11,31];
const stCost=it=>{const f=IS.CK(it.k);return f&&(it.s|0)<3?f.p*STC[it.s|0]:0};
/* 🏢 2층: 가구는 save.fur(1층) + save.fur2(2층) + save.fur3(3층). F2V = 지금 위층을 보는 중 */
let F2V=false;
/* 🏢🏢 12/5 3층: F2V=위층을 보는 중, F3=그 위층이 3층 (가구 save.fur3 · 벽/바닥 save.eq3) */
let F3=0;/* 🌙 12/29 네 번째 공간: F3 = 0 · 3 · 4 (위층 번호, 0이면 2층). 가구 save.fur4 · 벽/바닥 save.eq4 · 크기 save.f4 · save.r4 1이면 옥상 정원 */
const FSZ=k=>k===1?save.room:BIZ['f'+k+'Of'](save),FNM=k=>k===4&&save.r4?'옥상':k+'층',onRf=()=>F2V&&F3===4&&!!save.r4;const UPN=()=>FSZ(F3||2),UPK=()=>'fur'+(F3||2),UEK=()=>'eq'+(F3||2),FLN=()=>FNM(F2V?F3||2:1);
/* 🧱 11/11 2층 벽지·바닥은 따로 (save.eq2 {wall,floor}, 없으면 1층 것). 산 무늬(save.own)는 두 층 같이 써요 */
const F2K=k=>F2V&&(k==='wall'||k==='floor'),eqG=k=>F2K(k)&&save[UEK()]&&save[UEK()][k]!=null?save[UEK()][k]:save.eq[k],eqS=(k,id)=>{if(F2K(k)){const e=UEK();save[e]=save[e]||{};save[e][k]=id}else save.eq[k]=id};const inFur=()=>(save.fur||[]).concat(save.fur2||[],save.fur3||[]),allFur=()=>inFur().concat(save.fur4||[]),FUR=()=>F2V?save[UPK()]:save.fur,RMN=()=>F2V?UPN():save.room,setFUR=a=>{if(F2V)save[UPK()]=a;else save.fur=a};
/* 💎 1,000만 넘는 가구는 점수가 1/10씩만 (순위 점수 폭주 막기) */
const ptV=p=>p<=1e7?p:1e7+(p-1e7)/10;
const stScore=()=>{let v=0;allFur().forEach(it=>{const f=IS.CK(it.k);if(f&&it.s&&!it.pend)v+=ptV(f.p)*STS[Math.min(3,it.s|0)]});return Math.floor(v/200)};
function grabS(k){const L=save.stS&&save.stS[k];if(!L||!L.length)return 0;L.sort((a,b)=>a-b);const v=L.pop();if(!L.length)delete save.stS[k];return v|0}
function keepS(it){if(it&&it.s&&!it.pend){save.stS=save.stS||{};(save.stS[it.k]=save.stS[it.k]||[]).push(it.s|0)}}
const fmtS=n=>n>=1e4?(Math.round(n/1e3)/10).toLocaleString('ko-KR')+'만':fmt(n);
const KIND_PT=150,kindsN=()=>{const k=new Set();allFur().forEach(it=>{if(IS.CK(it.k))k.add(it.k)});return k.size};
/* 🌙 네 번째 공간 가구는 매력(수입)에 안 넣어요 */const charm=()=>SLOTS.reduce((a,s)=>a+charmOf(s.L[save.eq[s.k]]||s.L[0]),0)+inFur().reduce((a,it)=>{const f=IS.CK(it.k);return a+(f?charmOf(f):0)},0)+new Set(inFur().filter(it=>IS.CK(it.k)).map(it=>it.k)).size;
const charmBonus=()=>Math.min(BIZ.charmCap(save),charm()*.0023); /* 11/10 매력 상한은 가게 크기에 따라 15%~40% */
/* 11/10 알바 값 내림 → 예전 값으로 산 차액 계산(한 번만) */try{BIZ.ec2(save)}catch(e){}
if(!Array.isArray(save.fur2))save.fur2=[];else save.fur2=save.fur2.filter(f=>f&&!f.pend);save.f2=BIZ.f2Of(save);if(!Array.isArray(save.fur3))save.fur3=[];else save.fur3=save.fur3.filter(f=>f&&!f.pend);save.f3=BIZ.f3Of(save);save.fur4=Array.isArray(save.fur4)?save.fur4.filter(f=>f&&!f.pend):[];save.f4=BIZ.f4Of(save);
/* 🏅 메달 스킨 효과 (쓰고 있는 스킨만): a = 손님 +%, h = 도와주기 수익 +% · 가게에만, 챌린지엔 없음 */
/* 11/27 사용자 '스킨 효과는 누적으로, 비싼 만큼': 쓰는 스킨 100% + 가진 다른 스킨 30%씩, 합은 👥15% · 🙋20%까지 */
const SKCAP={a:15,h:20},SKO=.3;
const skSum=()=>{const own=(save.own&&save.own.skin)||[];let eq=save.eq.skin|0;if(SKIN[eq]&&SKIN[eq].sz){const v=i=>SKIN[i]?(SKIN[i].a|0)+(SKIN[i].h|0):0;eq=own.reduce((b,i)=>v(i)>v(b)?i:b,eq)}let a=0,h=0;SKIN.forEach((it,i)=>{if(!(it.a||it.h))return;const w=i===eq?1:own.includes(i)?SKO:0;a+=(it.a|0)*w;h+=(it.h|0)*w});return{a:Math.min(SKCAP.a,Math.round(a*10)/10),h:Math.min(SKCAP.h,Math.round(h*10)/10),ra:a,rh:h}};
const skBuf=()=>{const t=skSum();return{a:t.a/100,h:t.h/100}};
const skTxt=it=>(it.a?'👥+'+it.a+'%':'')+(it.a&&it.h?' ':'')+(it.h?'🙋+'+it.h+'%':'');
const nm=()=>save.name||'붕어빵';
/* 사장님 그림: 0=기본(코드 그림), 1=곰, 2=얼룩곰 */
const COOKS=[{n:'기본 요리사'},{n:'곰 사장님',f:'img/cook1.webp?v=2'},{n:'얼룩곰 사장님',f:'img/cook2.webp?v=2'},{n:'고양이 사장님',f:'img/cook3.webp?v=2'},{n:'너구리 사장님',f:'img/cook4.webp?v=2'}];
/* 직원 전용 그림 */if(typeof ART_LOAD==='function')ART_LOAD({st_bake:'img/st_bake.webp?v=2',st_serve:'img/st_serve.webp?v=2',st_promo:'img/st_promo.webp?v=2',st_barista:'img/st_barista.webp?v=2',st_bake2:'img/st_bake2.webp',st_serve2:'img/st_serve2.webp'});
function applyCook(){const c=COOKS[save.cook|0]||COOKS[0];if(c.f){const im=new Image();im.src=c.f;window.ART_IMG.cook=im}else delete window.ART_IMG.cook}
applyCook();
/* 꾸미기 점수: 꾸밈 칸 가치 + 놓은 가구 가치(가격/100) + 가구 종류 보너스 + 넓이 → 가게 레벨(손님 수·주문 크기) */
function decoScore(){let sc=0;SLOTS.forEach(sl=>{const it=sl.L[save.eq[sl.k]]||sl.L[0];const v=it.p>0?it.p:(it.st?it.st*1500:0);sc+=Math.floor(v/100)});
 const kinds=new Set();allFur().forEach(it=>{const f=IS.CK(it.k);if(f){sc+=Math.floor(ptV(f.p)/100);kinds.add(it.k)}});sc+=kinds.size*KIND_PT+((save.room-1)*(save.room-1)-16)*15+BIZ.f2Of(save)*BIZ.f2Of(save)*15; /* 11/8 +1칸 뒤에도 점수는 그대로 */
 /* 테마 세트를 다 놓으면 보너스 */IS.SETS.forEach(st=>{if(setDone(st.k,kinds))sc+=(st.b||IS.SET_BONUS)});return sc+stScore()}
function setDone(k,kinds){kinds=kinds||new Set(allFur().map(it=>it.k));return IS.FUR.filter(f=>f.set===k).every(f=>kinds.has(f.k))}
const shopLv=()=>Math.min(40,1+Math.floor(Math.sqrt(decoScore()/20)));
/* ---------- 상태 ---------- */
let scr='home',paused=false,acc=0,last=0,run=null,s=null,ui={ft:[],pa:[],rb:0,ma:[],tp:[],fly:[],coin:[],shake:0,hud:0},prev=null,dtab=0,goals=[],bg=null;
const walk=[0,1,2,3].map(i=>({off:i*131,sp:22+i*7,an:R.an[(i*3+1)%12]}));
const show=n=>{['hm','dc','up','res','pause','set','col','sp','nm','rk','vs','led','stv','gbv','fdv'].forEach(i=>$(i).style.display=i===n?'block':'none');$('home2').style.display=scr==='game'||scr==='cafe'?'block':'none';$('toast').classList.toggle('top',scr==='game'||scr==='cafe')};
function toast(t){const e=$('toast');/* 12/23 첫 화면에선 안내가 도와주기 버튼을 덮었어요 → 아래 창 바로 위에 */{const p=scr==='home'&&document.querySelector('#hm .pn');e.style.bottom=p&&p.offsetParent?($('box').clientHeight-p.offsetTop+30)+'px':''}e.textContent=t;e.style.opacity=1;clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.opacity=0,Math.min(4800,1500+String(t).length*55))/* 긴 안내는 읽을 시간만큼 */}
const esc=t=>String(t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
function ask(btn,label,fn){if(btn.dataset.a!=='1'){btn.dataset.a='1';btn.dataset.o=btn.textContent;btn.textContent=label;setTimeout(()=>{if(btn.dataset.a==='1'){btn.dataset.a='0';btn.textContent=btn.dataset.o}},3000)}else{btn.dataset.a='0';btn.textContent=btn.dataset.o;fn()}}
/* ---------- 소리 ---------- */
/* js/audio.js 공용 소리 (음악·효과음). 옛 '소리 꺼짐'은 효과음 꺼짐으로 한 번 옮겨요 */
const AU=window.AUDIO;const au=()=>{if(AU)AU.unlock()};
const snd=(k,o)=>{if(AU)AU.sfx(k,o||{combo:s?s.combo:0})};
if(save.snd===false&&AU){try{if(!localStorage.getItem('bpAudio'))AU.set('fx',0)}catch(e){}}
if(AU)AU.music('shop');
/* ---------- 그리기 도구 ---------- */
const A=ART(cx,{shape:()=>save.eq.shape|0,toast:t=>toast(t),snd:k=>snd(k)});
const IS=ISO(cx,A);
const {E,em,tx,rr,m2,fish,rgbOf,mix,lite,dark,animal,fish2,shapePath,bread,bakeCol,steam,mold,custDraw,mpos,hit,at}=A;
/* ---------- 경영: 직원이 알아서 장사 (js/biz.js) ---------- */
const seatsN=()=>IS.seatCount((save.fur||[]).filter(it=>IS.inRoom(it.x,it.y,save.room)))+IS.seatCount((save.fur2||[]).filter(it=>IS.inRoom(it.x,it.y,BIZ.f2Of(save))))+IS.seatCount((save.fur3||[]).filter(it=>IS.inRoom(it.x,it.y,BIZ.f3Of(save))));
const bctx=()=>({lv:shopLv(),charm:charmBonus()+skBuf().a+lkBuf(),seats:seatsN()});
let bizPop=0,bizFl=[],bizT=0,bizN=0;
/* ⭐📅 하루가 바뀌면 평점 정리 · 단체 주문 시간 넘으면 실패 */
function dayTick(){const ms=Date.now(),R0=BIZ.rtDaily(save,ms,bctx());if(R0&&R0.dv&&save.name)setTimeout(()=>toast('⭐ 가게 평점 '+R0.v.toFixed(1)+' ('+(R0.dv>0?'+':'')+R0.dv.toFixed(2)+')'+(R0.rv[0]?' · '+R0.rv[0]:'')),900);
 const f=BIZ.evCheck(save,ms);if(f&&f.fail){toast('🚌 단체 주문 시간이 지났어요… 평점 −0.3');store()}}
function bizTick(away){dayTick();const gb=save.name?grade():0;const g=BIZ.settle(save,Date.now(),bctx());if(!g)return null;if(save.name&&grade()>gb){const ng=grade();setTimeout(()=>{snd('fanfare');if(window.JUICE)JUICE.confetti(80);{const md=grPay();toast('🎉 놔둔 사이 손님이 많이 와서 '+GR[ng].e+' '+GR[ng].n+'(으)로 올랐어요!'+(md?' 🏅 메달 +'+md:''))}},away?2500:300)}if(g.whole>0)bizPop+=g.whole;if(away&&g.h>=3/60&&save.name)awayCard(g);return g}
const hm=h=>{const m=Math.max(1,Math.round(h*60));return m>=60?Math.floor(m/60)+'시간'+(m%60?' '+m%60+'분':''):m+'분'};
const n1=x=>String(Math.round(x*10)/10);
const lgRow=(lab,v,minus)=>'<div class="lg'+(minus?' m':'')+'"><span>'+lab+'</span><span>'+(minus?'−':'+')+fmt(Math.round(v))+'</span></div>';
/* 📒 장부 한 칸: 남은 돈을 크게 + 매출을 막대 하나로 쪼개서(순이익·재료·월세·월급·세금) */
function lgBlock(x,title,extra){const zr=x.zr||0,net=x.rev-x.mat-x.rent-x.wage-x.tax-zr,rev=Math.max(1,x.rev);
 const seg=[['순이익',Math.max(0,net),'#6cc87a'],['🧂 재료',x.mat,'#ffb04a'],['🏠 월세',x.rent,'#7ab8ff'],['📍 자리값',zr,'#ff8ab0'],['👥 월급',x.wage,'#c08aff'],['🏛️ 세금',x.tax,'#b0a8a0']];
 return'<div class="lgb">'+(title?'<b style="font-size:14px">'+title+'</b>':'')+'<div class="tt"><span>🐾 '+fmt(Math.round(x.cust))+'명'+(x.drk>0?' · ☕ '+fmt(Math.round(x.drk))+'잔':'')+' · 💰 '+fmt(Math.round(x.rev))+'</span><b class="'+(net<0?'neg':'')+'">'+(net<0?'−':'+')+fmt(Math.abs(Math.round(net)))+'🪙</b></div>'+
  '<div class="lbar">'+seg.map(q=>q[1]>0?'<i style="width:'+(q[1]/Math.max(rev,x.mat+x.rent+x.wage+x.tax+zr)*100).toFixed(1)+'%;background:'+q[2]+'"></i>':'').join('')+'</div>'+
  '<div class="lgl">'+seg.slice(1).filter(q=>q[1]>0).map(q=>'<span style="--c:'+q[2]+'">'+q[0]+' −'+fmt(Math.round(q[1]))+'</span>').join('')+'</div>'+(extra||'')+'</div>'}
function nkBox(r){const c=k=>r.neck===k||(r.neck==='both'&&k!=='arrive')?' class="on"':'';return'<div class="nk"><div'+c('arrive')+'>🐾 오는 손님<b>'+n1(r.arrive)+'</b>명/시간</div><div'+c('bake')+'>🍞 굽기<b>'+n1(r.bake)+'</b>명/시간</div><div'+c('serve')+'>🧾 계산<b>'+n1(r.serve)+'</b>명/시간</div></div>'}
const NKT={arrive:'🐾 손님이 더 와야 해요 → 📣 홍보 알바 · 🎨 꾸미기(가게 Lv)',bake:'🍞 굽기가 밀려요 → 굽기 알바를 키워요',serve:'🧾 계산이 밀려요 → 계산 알바를 키워요',both:'🍞 굽기 · 🧾 계산이 같이 밀려요 → 두 알바를 함께 키워요'};
const debtTxt=()=>save.debt>0?'<p class="ht" style="color:#c03030">💸 밀린 돈 '+fmt(Math.ceil(save.debt))+'원 · 다 갚을 때까지 알바가 절반만 일해요 (월급도 절반). 들어오는 돈으로 먼저 갚아요</p>':'';
function bzShow(e,t,h,b1,f1,b2,f2){bzShow.t=Date.now();$('bzb').scrollTop=0;$('bze').textContent=e;$('bzt').textContent=t;$('bzb').innerHTML=h;$('bz1').textContent=b1;$('bz1').onclick=()=>{bzHide();f1&&f1()};$('bz2').style.display=b2?'block':'none';if(b2){$('bz2').textContent=b2;$('bz2').onclick=()=>{bzHide();f2&&f2()}}$('bz').style.display='block'}
function bzHide(){$('bz').style.display='none'}
$('bzx').onclick=()=>{snd('tap');bzHide()};/* 11/14 VOC '눌러도 안 열려요': 폰은 손을 뗀 뒤 click이 한 번 더 와서, 방금 연 창의 바깥을 누른 걸로 쳐서 바로 닫혔어요 → 연 직후 0.5초는 무시 */$('bz').addEventListener('click',e=>{if(e.target===$('bz')&&Date.now()-(bzShow.t||0)>500)bzHide()});
/* 🩹 12/26 옛 주소가 멈춰 기록이 비는 분께 한 번(cloud.js fill이 save.gift26을 적어 둠): 빈 시간을 한 시간씩, 본인 가게로 벌었을 돈(2호점까지) × x */
function giftBk(){const q=save.gift26;if(!q)return null;delete save.gift26;const cx_=bctx();let c=0;for(let t=q.a;t<q.b;t+=36e5)c+=Math.max(0,BIZ.rates(save,Object.assign({},cx_,{noEv:1,ms:t})).net)*Math.min(1,(q.b-t)/36e5);
 if(save.b2)c+=Math.max(0,attHr0())*b2P()*b2Zm()*(q.b-q.a)/36e5;if(!(c>0))c=Math.max(0,save.rHi|0)*(q.b-q.a)/36e5;c=Math.round(c*q.x);save.coins+=c;store();return{c,m:q.m}}
function giftBkCard(g){bzShow('🩹','기록을 옮겨 왔어요','<p class="ht" style="text-align:center;margin-top:0">가게는 12월 25일 모습 그대로예요.<br>옛 주소가 멈춰서 비어 버린 동안의 수입을<br><b>1.5배</b>로 넣었어요.</p><div class="sum" style="text-align:center"><b style="font-size:22px;color:#e8642a">🪙 +'+fmt(g.c)+'</b><br><b>🏅 메달 +'+g.m+'</b></div><p class="ht" style="text-align:center">불편하게 해서 정말 죄송해요. 다시 와 주셔서 고마워요!</p>','🪙 좋아요!',vgAuto)}
function awayCard(g){bzShow('🌙','자리 비운 동안 '+hm(g.h),'<p class="ht" style="text-align:center;margin-top:0">직원들이 가게를 지켰어요!</p>'+lgBlock(g,'')+(g.capped?'<p class="ht" style="text-align:center">⏰ 8시간까지만 쌓여요. 자주 들러 주세요!</p>':'')+(g.paid?'<p class="ht">💸 밀린 돈 '+fmt(g.paid)+'원을 갚았어요</p>':'')+debtTxt(),'🪙 좋아요!',vgAuto,'📒 장부 보기',()=>openLed())}
/* 돌아왔을 때: 다른 창이 없으면 다녀간 손님 사진부터 */
function vgAuto(){setTimeout(()=>{if(scr==='home'&&$('hm').style.display==='block'&&![...document.querySelectorAll('.ov')].some(o=>o.id!=='hm'&&getComputedStyle(o).display!=='none'))vgCard()},500)}
function bizIntro(){save.biz=1;store();bzShow('💼','이제 가게가 혼자서도 장사해요!','• 개업 선물: 🍞 굽기 알바 · 🧾 계산 알바 Lv1<br>• 자리를 비워도 <b>최대 8시간</b>까지 장사해요<br>• 매출에서 재료비 · 월세 · 월급 · 세금(10%)을 빼고 남은 돈이 들어와요<br>• 넓은 가게는 월세가 있어요. <b>가게를 사면 월세 0원!</b><br>• 심심할 때 <b>🙋 도와주기</b>로 직접 구워 더 벌어요','👥 직원 보러 가기',()=>openUp('home',0),'좋아요',null)}
/* ⭐ 받을 수 있는 별 보상 (같은 이름은 한 번만) */
/* ⭐ 별 상점 품목 (11/19 사용자 승인) */
function starShop(){const coin=Math.max(10000,Math.round(Math.max(0,BIZ.rates(save,bctx()).net)*2/1000)*1000),fu=k=>{const f=IS.CK(k);return{e:f.e,n:f.n,c:f.stp,d:'꾸미기 › 내 가구로',buy:()=>{save.inv[k]=(save.inv[k]|0)+1;toast(f.e+' '+f.n+' 보관함에 넣었어요 · 꾸미기 › 📦 내 가구');if(window.JUICE)JUICE.confetti(40)}}};
 return[{e:'🪙',n:'코인 주머니',c:5,d:'🪙 '+fmt(coin)+' (자동 영업 2시간치)',buy:()=>{save.coins+=coin;toast('🪙 +'+fmt(coin)+' 받았어요!');bizBtn()}},
  {e:'🎫',n:'강화권 1장',c:15,d:'가구 ★ 강화에 써요',buy:()=>{save.tix=(save.tix|0)+1;toast('🎫 강화권 +1 (지금 '+save.tix+'장)')}},fu('st_rug'),fu('st_lamp'),fu('st_sofa')]}
function starRw(){const rw=[];SLOTS.forEach(sl=>sl.L.forEach((it,i)=>{if(!it.p&&it.st&&!rw.some(x=>x.n===it.n))rw.push({n:it.n,e:it.e,st:it.st,sl:sl.n,k:sl.k,i,own:save.own[sl.k].includes(i)})}));return rw.sort((a,b)=>a.st-b.st)}
function starDot(){const b=$('h4');if(!b)return;const n=starRw().filter(x=>!x.own&&save.stars>=x.st).length;b.style.position='relative';const h='📖 도감'+(n?'<i style="position:absolute;top:-6px;right:-4px;min-width:22px;height:22px;border-radius:11px;background:#ff4a3a;color:#fff;font-size:14px;line-height:22px;font-style:normal;box-shadow:0 2px 0 #c02a1a">'+n+'</i>':'');if(b._h===h)return;b._h=h;b.innerHTML=h}
/* 12/5 VOC '영업 중·도감 버튼이 떨려요' → 1초마다 글자를 새로 쓰면 이모지 → 그림(ICON) 바꿔치기가 매번 다시 일어나 흔들렸어요. 내용이 바뀔 때만 써요 */
function setT(b,c,t){if(b._t===t&&b.className===c)return;b._t=t;b.className=c;b.textContent=t}
/* 🔔 12/25 하루 장사(day.html): 첫 화면 왼쪽 위에 버튼 하나만. 아래 판은 그대로예요.
   새로 온 사람은 첫날엔 안 보이고(첫날 흐름 그대로) 둘째 날부터. 들어갈 때 1층 모습(벽·바닥·가구·직원)을 dayLook에 적어 줘서 내 가게에서 장사해요 (읽기만, 게임 기록은 안 바뀜) */
const DAYK='bpBizDay',dayV=()=>{try{return JSON.parse(localStorage.getItem(DAYK)||'null')}catch(e){return null}},dayN=()=>{const v=dayV();return v?(v.d|0)+Object.values(v.T||{}).reduce((a,q)=>a+(q&&q.d|0),0):-1};/* v.T = 잠깐 떠나 있는 동네 (12/27) *//* 순위 기록(eq)에 같이 적는 숫자: hd 도와주기 판 수 · dy 하루 장사 일수 · df 2주 뒤 소감(1 또 하고 싶어요 2 그냥 3 지루) */
const dayEq=()=>{const v=dayV()||{};return{hd:Math.max(0,Math.min(9999999,save.days|0)),tw:Math.min(4000,twC().n),dy:Math.max(0,Math.min(99999,dayN())),rv:Math.min(99,Object.keys((save.rcp&&save.rcp.dex)||{}).length)*100+Math.min(99,Object.keys((save.vg&&save.vg.m)||{}).length),gm:gmN()}};/* 12/27 rv = 찾은 명작·히든 수×100 + 만난 특별 손님 수 · gm 골목 손수레 일수(이사했으면 +10000). eq는 이제 최대 24칸(규칙 한도 24) → 더 못 늘려요 */
/* 🛒 12/27 골목 손수레(golmok.html · 사용자 '출시해'): 하루 장사 아래에 버튼 하나만 더함. 저장 bpGolmok은 거기서만 써요, 여기선 읽기만 */
const gmV=()=>{try{const v=JSON.parse(localStorage.getItem('bpGolmok')||'null');return v&&v.up&&Number.isInteger(v.day)?v:null}catch(e){return null}},gmN=()=>{const v=gmV();return v?Math.max(0,Math.min(9999,v.day-1))+(v.up.move?10000:0):0};
/* 🌱 손수레로 시작한 분: gmF = 첫 장사를 마침 · gfOn = 이사(up.move)할 때까지 첫 화면의 큰 버튼이 손수레 */
function gmF(){const v=gmV();return!!v&&v.f===2?v:null}
const gmDue=v=>!!(v&&v.pr&&dayKey()>v.pr.d&&(v.pi|0)<3),PALN=['판다','부엉이','여우'],PALG=['딸기잼','말차 가루','응원금'];/* 약속한 손님이 와 있는지 (golmok.js PAL과 같은 순서) */
const gfOn=()=>{if(!save.gf)return false;const v=gmV();return!(v&&v.up.move)};
function gfHome(){const p=document.querySelector('#hm .pn'),b=$('hgb'),on=gfOn();if(!p||!b)return;p.classList.toggle('gf',on);if(!on)return;const v=gmV()||{day:1,coin:0,up:{}},h='<span class="bl">🛒 손수레 장사하기</span><small>'+(gmDue(v)?'🎁 '+PALN[v.pi|0]+'가 선물을 들고 왔어요!':v.buy?v.day+'일째에 번 돈으로 장보기':v.day+'일째 · 가게로 이사까지 '+fmt(Math.min(20000,v.coin|0))+' / '+fmt(20000))+'</small>';if(b._h!==h){b._h=h;b.innerHTML=h}}
/* 🏗️ 12/27 함께 키우는 마을 (사용자 '2번 3번을 하자'): 모두가 도와준 판(붕어빵·카페·손수레) 합계가 차면 마을에 건물이 하나씩 생겨요.
   내 몫 save.twc = {n 지금까지, d·k 오늘 판 수(하루 40판까지만 셈)} → eq.tw로 올라가고, 합계는 서버에서 30분에 한 번. 한 번 본 합계는 줄지 않게 기억(bpTownW)
   건물마다 미니어처 가구: 지은 건물 n번째 = 내가 5×n판 넘게 도왔으면 한 번(save.bzg). 코인·메달은 없음 */
const TWG=[40,120,250,450,700,1000],TWK=['tree','ice','horse','fish','wheel','castle'],TWN_=['마을 큰 트리','얼음 분수','회전목마','황금 붕어빵 동상','대관람차','겨울 성'];
const twC=()=>{let c=save.twc;if(!c||typeof c!=='object'||Array.isArray(c))c=save.twc={n:0,d:0,k:0};c.n=Math.max(0,c.n|0);return c};
let twW=null;function twSum(){if(!twW){try{twW=JSON.parse(localStorage.getItem('bpTownW')||'null')}catch(e){}if(!twW||typeof twW!=='object')twW={s:0,t:0,l:0}}return twW}
const twKeep=()=>{try{localStorage.setItem('bpTownW',JSON.stringify(twW))}catch(e){}};
const twLv=s=>TWG.filter(g=>s>=g).length;
function twAt(){const s=Math.max(twSum().s|0,twC().n),lv=twLv(s),a=lv?TWG[lv-1]:0,b=TWG[lv]||a;return{s,lv,a,b,p:lv>=TWG.length?1:(s-a)/(b-a)}}
/* 도와주기 한 판 끝 (손님 3명 이상) */
function twAdd(n){const c=twC(),d=dayKey();if(d>(c.d|0)){c.d=d;c.k=0}n=Math.min(n,40-c.k);if(!(n>0))return 0;c.k+=n;c.n+=n;const w=twSum();w.s=(w.s|0)+n;twKeep();return n}
const twChip=n=>{if(!n)return'';const a=twAt();return'<div class="chips"><span class="chip ok">🏗️ 우리 마을 +'+n+(a.lv<TWG.length?' · '+TWN_[a.lv]+'까지 '+fmt(a.b-a.s)+'판':'')+'</span></div>'};
let twBusy=0;async function twLoad(){const w=twSum();if(twBusy||!window.NET||!NET.townSum||Date.now()-(+w.t||0)<18e5&&Date.now()>=(+w.t||0))return false;twBusy=1;try{const s=await NET.townSum();w.s=Math.max(w.s|0,s|0);w.t=Date.now();twKeep();return true}catch(e){return false}finally{twBusy=0}}
/* 🎁 지은 건물의 미니어처 (도운 분만) */
function twGive(o){const lv=twAt().lv,n=twC().n;for(let i=0;i<lv;i++){const k='tw_'+TWK[i];if(n>=5*(i+1)&&!save.bzg[k]){save.bzg[k]=1;save.inv[k]=(save.inv[k]|0)+1;o.push(k)}}}
function twBar(){const e=$('twb');if(!e)return;const a=twAt(),full=a.lv>=TWG.length;e.innerHTML='<span>🏘️ <b>우리 마을 '+(a.lv+1)+'단계</b></span><i><u style="width:'+Math.max(3,Math.round(a.p*100))+'%"></u></i><span>'+(full?'완성!':fmt(a.s)+' / '+fmt(a.b)+'판')+' ›</span>'}
function twCard(sel){snd('tap');const a=twAt(),c=twC(),k=c.d===dayKey()?c.k:0,i=sel!=null?sel:-1;
 const L=TWK.map((q,n)=>{const on=n<a.lv,nx=n===a.lv,got=save.bzg&&save.bzg['tw_'+q];return'<div style="width:31%;box-sizing:border-box;padding:7px 3px;border-radius:14px;text-align:center;background:'+(on?'#fff3cf':nx?'#e7f3ff':'#f1ece6')+(n===i?';outline:3px solid #ffb03a':'')+'"><img src="img/fu/tw_'+q+'.webp" alt="" style="height:64px;max-width:92%;object-fit:contain'+(on?'':nx?';opacity:.75':';filter:grayscale(1);opacity:.35')+'"><div style="font-size:14px;line-height:1.2"><b>'+TWN_[n]+'</b></div><div style="font-size:13px;line-height:1.3;color:'+(on?'#b0641a':'#6b5a4c')+'">'+(on?got?'🎁 가구 받음':'가구까지 '+Math.max(0,5*(n+1)-c.n)+'판':nx?'🏗️ '+Math.floor(a.p*100)+'%':fmt(TWG[n])+'판')+'</div></div>'}).join('');
 bzShow('🏘️','우리 마을 '+(a.lv+1)+'단계','<p class="ht" style="text-align:center;margin:0 0 8px">사장님들이 <b>도와주기</b>를 한 판 할 때마다<br>마을이 조금씩 자라요.</p><div class="chips"><span class="chip">모두 '+fmt(a.s)+'판</span><span class="chip ok">내가 '+fmt(c.n)+'판</span><span class="chip">오늘 +'+k+'</span></div><div style="display:flex;flex-wrap:wrap;gap:8px 3%;margin:6px 0">'+L+'</div><p class="ht" style="text-align:center;margin:4px 0 0;font-size:14px">건물이 생기면 도와준 분께 <b>미니어처 가구</b>를 드려요.</p>',a.lv<TWG.length?'👀 짓는 곳 보러 가기':'👀 구경하러 가기',()=>{if(scr==='street'){stCen=false;SV.centerTown(Math.min(a.lv,TWG.length-1))}},'닫기',()=>{})}
/* 새 건물이 생긴 뒤 처음 마을에 왔을 때 한 번 */
function twNew(){const w=twSum(),lv=twAt().lv;if(lv<=(w.l|0))return;w.l=lv;twKeep();const q=lv-1;stCen=false;SV.centerTown(q);snd('fanfare');if(window.JUICE)JUICE.confetti(120);const o=[];if(!save.bzg||typeof save.bzg!=='object'||Array.isArray(save.bzg))save.bzg={};twGive(o);if(o.length){save.bzn=(Array.isArray(save.bzn)?save.bzn:[]).concat(o);store()}
 bzShow('🎉',TWN_[q]+' 완성!','<div style="text-align:center"><img src="img/town/w_'+TWK[q]+'.webp" alt="" style="height:190px;max-width:100%;object-fit:contain"></div><p class="ht" style="text-align:center;margin:6px 0 0">모두 함께 도와주기 <b>'+fmt(TWG[q])+'판</b>을 채웠어요!'+(o.length?'<br>🎁 미니어처 가구는 집에 가면 받아요.':'')+'</p>','👀 구경하기',()=>{})}
/* 🙋 12/27 사용자 '도와주기에 타이쿤·카페·수레 셋': 손수레 하루 = 도와주기 한 판 (20판 같이 씀)
   100%일 때 코인 = 이 가게 평소 붕어빵 한 판(save.avg, 안 해 봤거나 너무 적으면 메뉴 평균 값 ×17)에서 세금·★·수습생·자리까지 붕어빵과 같게. 손수레는 save.avg를 안 바꿔요 */
function gmBase(){const r=run0(),pm=(R.loc[r.up.loc|0]||R.loc[0]).pm;let a=0;for(let i=0;i<r.nf;i++)a+=B.price(r,i);return Math.round(Math.max(save.avg|0,a/Math.max(1,r.nf)*pm*17))}
function gmFull(t){const n=gmBase();return Math.round((n-Math.round(n*BIZ.TAX))*(1+skBuf().h)*(1+mgB('shop'))*BIZ.zHelp(save,t).m)}
function gmGo(){bizTick(false);const h=hbNow(),t=Date.now();store();try{localStorage.setItem('bpGmP',JSON.stringify({t,d:dayKey(),n:h.n,p:gmFull(t)}))}catch(e){}location.href='golmok.html'}
/* 🔔 12/28 사용자 '하루 장사도 도와주기만으로 넣어줘': 내 가게 1층 모습을 적어 주고 장사하러 가요. 코인은 손수레와 같은 길(bpGmP → hq → gmPay), 받는 비율은 day.js score */
function dayGo(){setFL(1);const l=look(null),o=Object.assign({},l,{bg:l.bg?{s:l.bg.im&&l.bg.im.src||'',gr:l.bg.gr,hf:l.bg.hf}:null});
 try{localStorage.setItem('dayLook',JSON.stringify({v:1,n:nm(),lk:o,fur:(save.fur||[]).filter(f=>!f.pend).map(f=>({k:f.k,x:f.x,y:f.y,d:f.d|0,s:f.s|0}))}))}catch(e){}
 bizTick(false);const h=hbNow(),t=Date.now();store();try{localStorage.setItem('bpGmP',JSON.stringify({t,d:dayKey(),n:h.n,p:gmFull(t)}))}catch(e){}location.href='day.html'}
/* 손수레에서 적어 둔 코인 넣기: 적은 시각이 마지막으로 받은 것(save.gmT)보다 뒤인 것만, 한 판에 한 번 */
function gmPay(){if(!save.name)return 0;const v=gmV(),dv=dayV(),hq=q=>q&&Array.isArray(q.hq)?q.hq:[],L=hq(v).concat(hq(dv));const T=save.gmT||0,N=L.filter(x=>x&&x.t>T&&x.c>0&&x.t<Date.now()+6e4);if(!N.length)return 0;const cap=gmFull(Date.now())*2.5,h=hbNow();let c=0;for(const x of N){c+=Math.min(Math.round(x.c),Math.round(cap));if(x.d===h.d)h.n++}twAdd(N.filter(x=>!(x.r<.2)).length);save.gmT=Math.max(...N.map(x=>x.t));gmPay.d=hq(dv).some(x=>N.includes(x));save.coins+=c;BIZ.ledger(save,Date.now()).help+=c;store();return c}
/* 골목 손수레는 도와주기를 안 해 본 가게에도 보여요 (첫날만 빼고) */const gmOK=()=>!!save.name&&!f1Busy()&&!(save.d0>0&&dayKey()-save.d0<1);
function dayBtn(){const g=$('hgm'),go=false;/* 12/27 도와주기 안으로 옮김 */if(g){g.style.display=go?'block':'none';if(go){const v=gmV();g.classList.toggle('nw0',!v||gmDue(v))}}}
/* 🔔 12/27 하루 장사 별 → 기념 가구 (장사 화면은 가게 기록을 못 건드려서, 가게로 돌아왔을 때 별 수를 보고 넣어요. 하나에 한 번만 — save.bzg)
   이미 별을 딴 분도 다음에 켤 때 받아요. save.bzn = 아직 안 보여 준 선물 */
const BZK=[['bz_board','bz_fish','bz_bell'],['bz_bag','bz_chalk','bz_rocket']];
/* 🔔→🛒 12/27 사용자 '하루 장사 했던 사람들에게 보상 주고 손수레로 옮기자': 버튼과 day.html은 닫고(장사 기록 bpBizDay는 안 지움), 하루라도 한 분께 한 번(save.dyg)
   기념 가구 = 골목 3개, 14일 넘게 하면(학교 앞이 열린 분) 6개 모두 — 이미 받은 건 빼고 · 메달 = 10 + 한 날 수, 최대 60 */
const dayBye=n=>({m:Math.min(60,10+n),L:n>=14?BZK[0].concat(BZK[1]):BZK[0]});
function byeGive(){const n=dayN();/* 12/28 다시 연 뒤에 한 분(re)은 문 닫은 보상 대상이 아니에요 */if((dayV()||{}).re)return;if(save.dyg||n<1||!window.MEDAL)return;const r=dayBye(n),o=r.L.filter(k=>!save.bzg[k]);save.dyg=1;o.forEach(k=>{save.bzg[k]=1;save.inv[k]=(save.inv[k]|0)+1});MEDAL.add(r.m);save.dyp={n,m:r.m,L:o};store()}
function byeCard(n){if(n>60)return;setTimeout(()=>{const busy=[...document.querySelectorAll('.ov')].some(o=>o.id!=='hm'&&getComputedStyle(o).display!=='none');if(scr!=='home'||busy||paused){byeCard(n+1);return}const q=save.dyp;if(!q)return;delete save.dyp;store();const L=(q.L||[]).filter(k=>IS.CK(k)),c=L.length>4?70:88;
 snd('fanfare');if(window.JUICE)JUICE.confetti(100);bzShow('🎁','하루 장사 '+fmt(q.n)+'일, 고마워요!','<p class="ht" style="text-align:center;margin:0 0 8px">하루 장사는 이제 <b>도와주기</b> 안에 있어요.<br>하던 날부터 이어서 할 수 있어요.</p>'+(L.length?'<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px 10px;margin:2px 0 8px">'+L.map(k=>'<div style="text-align:center;width:'+(c+14)+'px"><img src="img/fu/'+k+'.webp" alt="" style="height:'+c+'px;max-width:100%;object-fit:contain"><div style="font-size:14px;line-height:1.2">'+esc(IS.CK(k).n)+'</div></div>').join('')+'</div>':'')+'<div class="sum" style="text-align:center"><b style="font-size:21px;color:#e8642a">🏅 메달 +'+q.m+'</b></div><p class="ht" style="text-align:center;margin:6px 0 0">'+(L.length?'가구는 보관함에 넣어 두었어요.':'기념 가구는 이미 모두 받으셨어요.')+'</p>','🔔 하루 장사 가기',dayGo,'나중에',()=>{})},n?1200:900)}
function bzGive(){if(!save.name||f1Busy())return;const v=dayV()||{},gv=gmV();if(!save.bzg||typeof save.bzg!=='object'||Array.isArray(save.bzg))save.bzg={};const o=[];BZK.forEach((L,t)=>{const w=(v.tw|0)===t?v:(v.T||{})[t],n=Math.max(0,Math.min(3,w&&w.star|0));for(let i=0;i<n;i++)if(!save.bzg[L[i]]){save.bzg[L[i]]=1;save.inv[L[i]]=(save.inv[L[i]]|0)+1;o.push(L[i])}});byeGive();if(save.dyp){byeCard(0);if(o.length){save.dyp.L=o.concat(save.dyp.L);o.length=0;store()}}if(gv&&gv.up.move&&!save.bzg.gm_cart){save.bzg.gm_cart=1;save.inv.gm_cart=(save.inv.gm_cart|0)+1;o.push('gm_cart')}twGive(o);if(o.length){save.bzn=(Array.isArray(save.bzn)?save.bzn:[]).concat(o);store()}if(save.bzn&&save.bzn.length)bzCard(0)}
function bzCard(n){if(n>60)return;setTimeout(()=>{const busy=[...document.querySelectorAll('.ov')].some(o=>o.id!=='hm'&&getComputedStyle(o).display!=='none');if(scr!=='home'||busy||paused){bzCard(n+1);return}const L=(save.bzn||[]).filter(k=>IS.CK(k));delete save.bzn;store();if(!L.length)return;const c=L.length>4?74:L.length>2?92:120;
 snd('fanfare');if(window.JUICE)JUICE.confetti(100);bzShow('🎁',L.every(k=>k.startsWith('tw_'))?'마을에서 기념 가구가 왔어요!':L.length===1&&L[0]==='gm_cart'?'골목에서 기념 가구가 왔어요!':'기념 가구가 왔어요!','<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px 10px;margin:2px 0 8px">'+L.map(k=>'<div style="text-align:center;width:'+(c+14)+'px"><img src="img/fu/'+k+'.webp" alt="" style="height:'+c+'px;max-width:100%;object-fit:contain"><div style="font-size:14.5px;line-height:1.25">'+esc(IS.CK(k).n)+'</div></div>').join('')+'</div><p class="ht" style="text-align:center;margin:0">'+(L.some(k=>k.startsWith('tw_'))?'마을을 함께 키운 분만 가질 수 있어요.':L.includes('gm_cart')?L.length>1?'장사로만 받을 수 있는 가구예요.':'골목에서 가게를 연 분만 가질 수 있어요.':'별을 받은 분만 가질 수 있어요.')+'<br>보관함에 넣어 두었어요.</p>','🎨 지금 놓아 볼래요',()=>{openDeco('home');fcat=0;dpick=L[0];dsel=null;renderDeco()},'나중에',()=>{})},n?1200:900)}
function bizBtn(){starDot();const b=$('biz');if(!b)return;if(save.debt>0)setT(b,'debt','💸 밀린 돈 '+fmt(Math.ceil(save.debt)));else{const r=BIZ.rates(save,bctx());setT(b,'','💼 영업 중 '+(r.net>=0?'+':'−')+fmt(Math.abs(Math.round(r.net)))+'/시간')}}
/* 계절: 14일마다 바뀌어요 (봄→여름→가을→겨울) */
const seasonOf=d=>Math.floor((d-1)/14)%4,SEAS=['🌸 봄','☀️ 여름','🍂 가을','❄️ 겨울'];
/* ---------- 실제 날짜 (한국 시간, 모두 같은 날씨·이벤트·목표) ---------- */
const kdate=()=>new Date(Date.now()+9*3600e3),dayKey=()=>Math.floor((Date.now()+9*3600e3)/864e5);
const seasonNow=()=>{const m=kdate().getUTCMonth()+1;return m>=3&&m<=5?0:m>=6&&m<=8?1:m>=9&&m<=11?2:3};
const dateStr=()=>{const d=kdate();return(d.getUTCMonth()+1)+'월 '+d.getUTCDate()+'일 ('+'일월화수목금토'[d.getUTCDay()]+')'};
function todayWx(){const dk=dayKey(),ev=B.evOf(dk);let wi=0;const r=B.mul(B.hs(777,dk))()*100;let a=0;for(let i=0;i<R.wea.length;i++){a+=R.wea[i].w;if(r<a){wi=i;break}}if(ev==='fest')wi=0;else if(ev==='bomb')wi=1;return{wea:R.wea[wi],ev}}
function seasonFx(t,W_,H_,dens=1){const se=seasonNow();
 if(se===0){cx.fillStyle='rgba(255,160,190,.9)';for(let i=0;i<Math.round(22*dens);i++){const x=m2(i*61+Math.sin(t*1.2+i)*24+t*12,W_+20)-10,y=m2(i*89+t*34,H_);cx.beginPath();cx.ellipse(x,y,4.4,2.6,t*1.5+i,0,7);cx.fill()}}
 else if(se===2){for(let i=0;i<Math.round(14*dens);i++){const x=m2(i*79+Math.sin(t*1.1+i)*30+t*8,W_+20)-10,y=m2(i*111+t*38,H_);cx.save();cx.translate(x,y);cx.rotate(t*1.4+i);em(i%2?'🍁':'🍂',0,0,18);cx.restore()}}
 else if(se===3){cx.fillStyle='rgba(255,255,255,.92)';for(let i=0;i<Math.round(34*dens);i++){const x=m2(i*53+Math.sin(t*1.5+i)*16,W_+10),y=m2(i*97+t*(34+(i%5)*8),H_);cx.beginPath();cx.arc(x,y,i%3?2.2:3.2,0,7);cx.fill()}}}
/* ---------- 가게 그림 (논리 크기 450×420) ---------- */
const SKYC=[['#9fd8ff','#e8f7ff'],['#ff9a6a','#ffe0a8'],['#141c4a','#3d4c8c'],['#b5c4d8','#f0f4fa'],['#ffcfe0','#fff2f7'],['#ff6a3d','#ffc58a'],['#0c1440','#1d3a6a'],['#9fd8ff','#e8f7ff'],['#7acefa','#c5f2f9'],['#62c2f9','#d7f4f9'],['#b5dff8','#faebec'],['#b5defa','#dfeef8'],['#d3c0ee','#fadde4'],['#101d47','#54558f'],['#8ecdf5','#f1f4f0'],['#201b64','#665abe']];
const id_=(k,pv)=>pv&&pv.k===k?pv.id:eqG(k);
/* 🏮 겨울밤 테마: 기본 하늘은 '해 질 녘'(남색 → 따뜻한 노을 · 별 몇 개). 꾸미기 '밤하늘'(달·별 가득)과는 달라요 */
const DUSK=()=>typeof THEME!=='undefined'&&THEME.get()==='night';
function drawSky(k,t){let c=SKYC[k]||SKYC[0];const dk=k===0&&DUSK();if(k===0){const se=seasonNow();if(se===2)c=['#8fcdff','#e6f4ff'];else if(se===3)c=['#b8cde4','#eef4fb'];else if(se===0)c=['#b6e0ff','#f4f9ff']}if(dk)c=['#232c55','#f2b98c'];const g=cx.createLinearGradient(0,0,0,420);g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);cx.fillStyle=g;cx.fillRect(0,0,450,420);{const b=skyBg(k);if(b&&b.im&&b.im.complete&&b.im.naturalWidth){const ih=Math.max(420,450*b.im.naturalHeight/b.im.naturalWidth),iw=ih*b.im.naturalWidth/b.im.naturalHeight;cx.drawImage(b.im,(450-iw)/2,420-ih,iw,ih)}}if(dk){const g3=cx.createLinearGradient(0,0,0,420);g3.addColorStop(0,'rgba(35,44,85,0)');g3.addColorStop(.55,'rgba(120,90,140,.25)');g3.addColorStop(1,'rgba(255,190,120,.25)');cx.fillStyle=g3;cx.fillRect(0,0,450,420);for(let i=0;i<16;i++){cx.globalAlpha=.25+.55*Math.abs(Math.sin(t*1.3+i*1.9));cx.fillStyle='#fff6e4';cx.fillRect((i*97+13)%450,(i*37)%110+6,2,2)}cx.globalAlpha=1}
 if(k===0)seasonFx(t,450,420,1);
 if((k===0&&!dk)||k===7){em('☀️',385,42,54);cx.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<3;i++){const x=m2(t*7+i*170,560)-70,y=30+i*24;cx.beginPath();cx.ellipse(x,y,38,13,0,0,7);cx.ellipse(x+22,y-8,24,12,0,0,7);cx.fill()}}
 if(k===7){const cl=['#ff5a5a','#ff9a3a','#ffd93a','#6ccf5a','#4aa8ff','#4a5aff','#a85aff'];cx.lineWidth=9;for(let i=0;i<7;i++){cx.strokeStyle=cl[i];cx.globalAlpha=.8;cx.beginPath();cx.arc(225,215,200-i*9,Math.PI,Math.PI*2);cx.stroke()}cx.globalAlpha=1}
 if(k===1){cx.fillStyle='#ff7a3a';cx.beginPath();cx.arc(370,60,34,0,7);cx.fill();cx.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<2;i++){const x=m2(t*5+i*220,560)-70;cx.beginPath();cx.ellipse(x,36+i*26,36,10,0,0,7);cx.fill()}}
 if(k===2||k===6){for(let i=0;i<30;i++){cx.globalAlpha=.35+.65*Math.abs(Math.sin(t*1.7+i*2.3));cx.fillStyle='#fff';cx.fillRect((i*83)%450,(i*47)%150,2.4,2.4)}cx.globalAlpha=1;if(k===2)em('🌙',62,46,46)}
 if(k===6){for(let b=0;b<3;b++){const g2=cx.createLinearGradient(0,0,0,200);g2.addColorStop(0,b%2?'rgba(120,255,200,.0)':'rgba(180,120,255,.0)');g2.addColorStop(.5,b%2?'rgba(120,255,200,.5)':'rgba(180,120,255,.45)');g2.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g2;cx.beginPath();cx.moveTo(0,40+b*20);for(let x=0;x<=450;x+=30)cx.lineTo(x,50+b*22+Math.sin(x/70+t*.9+b)*22);cx.lineTo(450,200);cx.lineTo(0,200);cx.closePath();cx.fill()}}
 if(k===3){cx.fillStyle='rgba(255,255,255,.95)';for(let i=0;i<40;i++){const x=m2(i*53+Math.sin(t*1.5+i)*16,450),y=m2(i*97+t*38,420);cx.beginPath();cx.arc(x,y,2.4,0,7);cx.fill()}}
 if(k===4){cx.fillStyle='rgba(255,150,185,.9)';for(let i=0;i<30;i++){const x=m2(i*61+Math.sin(t*1.2+i)*22+t*10,450),y=m2(i*89+t*30,420);cx.beginPath();cx.ellipse(x,y,4,2.4,t+i,0,7);cx.fill()}}
 if(k===5){cx.fillStyle='rgba(255,230,180,.35)';cx.beginPath();cx.arc(360,70,46,0,7);cx.fill();for(let i=0;i<22;i++){const x=m2(i*79+Math.sin(t+i)*26+t*8,450),y=m2(i*111+t*(30+i%4*6),420);cx.save();cx.translate(x,y);cx.rotate(Math.sin(t*1.6+i)*.8);em(i%3?'🍁':'🍂',0,0,14+i%3*5);cx.restore()}}}
function wallPat(id,c,t){const x=30,y=72,w=390,h=270;
 rr(x,y,w,h,8,id===8?(()=>{const g=cx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#fbe58a');g.addColorStop(.5,'#f0c850');g.addColorStop(1,'#e8b832');return g})():c);
 cx.save();cx.beginPath();cx.roundRect(x,y,w,h,8);cx.clip();
 if(id===4){cx.strokeStyle='rgba(60,20,10,.4)';cx.lineWidth=2;for(let r=0;r<16;r++){const yy=y+r*18;cx.beginPath();cx.moveTo(x,yy);cx.lineTo(x+w,yy);cx.stroke();const o=r%2?0:36;for(let xx=x+o;xx<x+w;xx+=72){cx.beginPath();cx.moveTo(xx,yy);cx.lineTo(xx,yy+18);cx.stroke()}}}
 else if(id===5){cx.strokeStyle='rgba(80,50,20,.35)';cx.lineWidth=2;for(let xx=x;xx<x+w;xx+=26){cx.beginPath();cx.moveTo(xx,y);cx.lineTo(xx,y+h);cx.stroke()}}
 else if(id===6){for(let r=0;r<9;r++)for(let q=0;q<13;q++){if((r+q)%2){cx.fillStyle='rgba(120,160,200,.16)';cx.fillRect(x+q*30,y+r*30,30,30)}}cx.strokeStyle='rgba(150,150,140,.5)';cx.lineWidth=1.5;for(let r=0;r<=9;r++){cx.beginPath();cx.moveTo(x,y+r*30);cx.lineTo(x+w,y+r*30);cx.stroke()}for(let q=0;q<=13;q++){cx.beginPath();cx.moveTo(x+q*30,y);cx.lineTo(x+q*30,y+h);cx.stroke()}}
 else if(id===7){cx.strokeStyle='rgba(140,130,130,.28)';cx.lineWidth=2;for(let i=0;i<9;i++){cx.beginPath();cx.moveTo(x+i*50,y);cx.bezierCurveTo(x+i*50+40,y+90,x+i*50-30,y+170,x+i*50+20,y+h);cx.stroke()}}
 else if(id===8){for(let i=0;i<5;i++){cx.globalAlpha=.4+.6*Math.abs(Math.sin(t*1.5+i*1.7));em('✨',x+50+i*80,y+30+(i%3)*80,18)}cx.globalAlpha=1}
 else if(id>=9)IS.wallMotif(id,(u,v)=>({x:x+u*w,y:y+h-v*h}),w,h,t);
 cx.restore()}
function signDraw(id,t){const x=115,y=92,w=220,h=50,name=nm();rr(x+4,y+7,w,h,12,'rgba(0,0,0,.22)');cx.strokeStyle='#6a4a2a';cx.lineWidth=3;cx.beginPath();cx.moveTo(150,80);cx.lineTo(150,y+4);cx.moveTo(300,80);cx.lineTo(300,y+4);cx.stroke();
 const fs=name.length>6?24:28,cy=y+h/2;
 if(id===0){rr(x,y,w,h,10,'#b9824f');cx.lineWidth=4;cx.strokeStyle='#7a4a22';cx.beginPath();cx.roundRect(x,y,w,h,10);cx.stroke();tx(name,225,cy,fs,'#fff8e0','center','#6a3a14')}
 else if(id===1){cx.fillStyle='#e0607f';cx.beginPath();cx.moveTo(x-16,y+8);cx.lineTo(x+6,y+8);cx.lineTo(x+6,y+h-8);cx.lineTo(x-16,y+h-8);cx.lineTo(x-6,y+h/2);cx.closePath();cx.fill();cx.beginPath();cx.moveTo(x+w+16,y+8);cx.lineTo(x+w-6,y+8);cx.lineTo(x+w-6,y+h-8);cx.lineTo(x+w+16,y+h-8);cx.lineTo(x+w+6,y+h/2);cx.closePath();cx.fill();rr(x,y,w,h,12,'#ffb3c6');tx(name,225,cy,fs,'#fff','center','#d0486a')}
 else if(id===2){rr(x,y,w,h,8,'#2f3a33');cx.lineWidth=5;cx.strokeStyle='#caa66a';cx.beginPath();cx.roundRect(x,y,w,h,8);cx.stroke();tx(name,225,cy,fs,'#f6f6e8','center','#2f3a33');cx.fillStyle='rgba(255,255,255,.25)';cx.fillRect(x+12,y+h-9,w-24,2)}
 else if(id===3){rr(x,y,w,h,12,'#1a1030');cx.save();cx.shadowColor='#ff4fd8';cx.shadowBlur=10+6*Math.sin(t*3);cx.lineWidth=4;cx.strokeStyle='#ff4fd8';cx.beginPath();cx.roundRect(x+2,y+2,w-4,h-4,12);cx.stroke();cx.restore();cx.save();cx.shadowColor='#ff8ae8';cx.shadowBlur=14;tx(name,225,cy,fs,'#ffc0f4','center','rgba(0,0,0,0)');cx.restore()}
 else if(id===4){const g=cx.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#fff0a0');g.addColorStop(.5,'#f0c030');g.addColorStop(1,'#c89010');rr(x,y,w,h,10,g);cx.lineWidth=4;cx.strokeStyle='#8a6a10';cx.beginPath();cx.roundRect(x,y,w,h,10);cx.stroke();tx(name,225,cy,fs,'#5a3a00','center','#ffe99a')}
 else if(id===5){rr(x,y,w,h,12,'#fff');const g=cx.createLinearGradient(x,0,x+w,0);['#ff5a5a','#ff9a3a','#ffd93a','#6ccf5a','#4aa8ff','#a85aff'].forEach((c,i)=>g.addColorStop(i/5,c));cx.lineWidth=6;cx.strokeStyle=g;cx.beginPath();cx.roundRect(x+3,y+3,w-6,h-6,10);cx.stroke();tx(name,225,cy,fs,'#5a3a22','center','#fff')}
 else if(id===6){cx.save();cx.shadowColor='#ffd23a';cx.shadowBlur=14+6*Math.sin(t*2);const g=cx.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#fff0a0');g.addColorStop(.5,'#f0c030');g.addColorStop(1,'#b88008');rr(x,y,w,h,12,g);cx.restore();cx.lineWidth=4;cx.strokeStyle='#8a6a10';cx.beginPath();cx.roundRect(x,y,w,h,12);cx.stroke();tx(name,225,cy,fs,'#5a3a00','center','#ffe99a');em('👑',225,y-4,34)}
 else{rr(x,y,w,h,12,'#1c2a6a');cx.lineWidth=3;cx.strokeStyle='#ffe066';cx.beginPath();cx.roundRect(x+2,y+2,w-4,h-4,12);cx.stroke();tx(name,225,cy,fs,'#fff6c0','center','#1c2a6a');for(let i=0;i<4;i++){cx.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i*1.4));em('✨',x+8+i*66,i%2?y+h+2:y-2,16)}cx.globalAlpha=1}}
const RB=['#ff5a5a','#ff9a3a','#ffd93a','#6ccf5a','#4aa8ff','#4a5aff','#a85aff'];
function awnDraw(id,t){const x0=66,n=14,w=318/n,y=150,h=26;
 {const g=cx.createLinearGradient(0,y+h,0,y+h+34);g.addColorStop(0,'rgba(0,0,0,.28)');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fillRect(x0,y+h+4,n*w,34)}
 for(let i=0;i<n;i++){let c;if(id===0)c=i%2?'#fff':'#e8584a';else if(id===1)c=i%2?'#fff':'#4a8ae8';else if(id===2)c=i%2?'#fff':'#4ab870';else if(id===3)c=i%2?'#ffd0e0':'#ffb3c9';else if(id===4)c=i%2?'#fff':'#ffc93a';else if(id===5)c=RB[i%7];else if(id===6)c=i%2?'#34459a':'#2a3a7a';else if(id===7)c=i%2?'#ffd6e6':'#ffc0d8';else c=i%2?'#f5c542':'#dba420';
  cx.fillStyle=c;cx.fillRect(x0+i*w,y,w+.6,h);cx.beginPath();cx.arc(x0+i*w+w/2,y+h,w/2,0,Math.PI);cx.fill()}
 {const g=cx.createLinearGradient(0,y,0,y+h+w/2);g.addColorStop(0,'rgba(0,0,0,.16)');g.addColorStop(.35,'rgba(255,255,255,.1)');g.addColorStop(1,'rgba(0,0,0,.14)');cx.fillStyle=g;cx.fillRect(x0,y,n*w,h);cx.beginPath();for(let i=0;i<n;i++){cx.moveTo(x0+i*w,y+h);cx.arc(x0+i*w+w/2,y+h,w/2,Math.PI,0,true)}cx.fill();cx.strokeStyle='rgba(0,0,0,.12)';cx.lineWidth=1;cx.beginPath();for(let i=1;i<n;i++){cx.moveTo(x0+i*w,y);cx.lineTo(x0+i*w,y+h)}cx.stroke()}
 cx.fillStyle='rgba(0,0,0,.14)';cx.fillRect(x0,y,n*w,4);rr(x0-4,y-6,n*w+8,10,4,'#6a4a2a');
 if(id===3){cx.fillStyle='#fff';for(let i=0;i<n;i++){cx.beginPath();cx.arc(x0+i*w+w/2,y+12,3,0,7);cx.fill()}}
 if(id===6){for(let i=0;i<n;i++){cx.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i));cx.fillStyle='#ffe066';cx.font='13px sans-serif';cx.textAlign='center';cx.fillText('✦',x0+i*w+w/2,y+14)}cx.globalAlpha=1}
 if(id===7){cx.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<n;i+=2){cx.beginPath();cx.ellipse(x0+i*w+w/2,y+12,4,2.4,i,0,7);cx.fill()}}
 if(id===8){for(let i=0;i<4;i++){cx.globalAlpha=.4+.6*Math.abs(Math.sin(t*1.8+i*1.6));em('✨',x0+30+i*85,y+10,14)}cx.globalAlpha=1}}
function floorDraw(id,t){const y=342,h=78;
 if(id===0){cx.fillStyle='#b8b4ac';cx.fillRect(0,y,450,h);cx.fillStyle='rgba(0,0,0,.06)';for(let i=0;i<8;i++)cx.fillRect(i*64,y,2,h)}
 else if(id===1){for(let r=0;r<3;r++)for(let q=0;q<16;q++){cx.fillStyle=(r+q)%2?'#f6f0e4':'#d2a46a';cx.fillRect(q*30,y+r*26,30,26)}}
 else if(id===2){cx.fillStyle='#c89a64';cx.fillRect(0,y,450,h);cx.strokeStyle='rgba(80,50,20,.35)';cx.lineWidth=2;for(let r=0;r<6;r++){cx.beginPath();cx.moveTo(0,y+r*14);cx.lineTo(450,y+r*14);cx.stroke();for(let q=r%2*40;q<450;q+=80){cx.beginPath();cx.moveTo(q,y+r*14);cx.lineTo(q,y+r*14+14);cx.stroke()}}}
 else if(id===3){cx.fillStyle='#6fbf5a';cx.fillRect(0,y,450,h);cx.strokeStyle='#4f9a3e';cx.lineWidth=2;for(let i=0;i<46;i++){const gx=(i*53)%450,gy=y+8+(i*29)%66;cx.beginPath();cx.moveTo(gx,gy);cx.lineTo(gx-3,gy-8);cx.moveTo(gx,gy);cx.lineTo(gx+3,gy-7);cx.stroke()}for(let i=0;i<6;i++)em(['🌼','🌷'][i%2],(i*79+30)%450,y+22+(i*17)%44,14)}
 else if(id===4){cx.fillStyle='#8a867c';cx.fillRect(0,y,450,h);for(let r=0;r<3;r++)for(let q=-1;q<8;q++){rr(q*64+(r%2?32:0)+2,y+r*26+2,60,22,8,'#cfc9bd')}}
 else if(id===5){cx.fillStyle='#9a968e';cx.fillRect(0,y,450,h);rr(110,y,230,h,0,'#c8283c');cx.fillStyle='#f0c040';cx.fillRect(110,y,6,h);cx.fillRect(334,y,6,h);cx.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<4;i++)cx.fillRect(130+i*50,y,12,h)}
 else{const g=cx.createLinearGradient(0,y,450,y+h);g.addColorStop(0,'#7ad8ff');g.addColorStop(.5,'#c8a8ff');g.addColorStop(1,'#7ad8ff');cx.fillStyle=g;cx.fillRect(0,y,450,h);for(let i=0;i<9;i++){cx.globalAlpha=.3+.7*Math.abs(Math.sin(t*1.6+i*1.3));em('✨',(i*57+20)%450,y+14+(i*23)%54,14)}cx.globalAlpha=1}
 cx.fillStyle='rgba(0,0,0,.18)';cx.fillRect(0,y,450,4)}
function litDraw(id,t,front){
 if(id===1&&!front){for(let i=0;i<14;i++){const x=66+i*22.7+11,on=(i+Math.floor(t*2))%4,c=['#ff6a5a','#ffd23a','#7ed88a','#7ec8ff'][on];cx.fillStyle=c;cx.shadowColor=c;cx.shadowBlur=8;cx.beginPath();cx.arc(x,194,4,0,7);cx.fill();cx.shadowBlur=0}}
 if(id===2&&!front){[[84,132,22],[366,128,26],[66,236,20],[388,240,22],[226,152,18]].forEach((p,i)=>em('⭐',p[0],p[1]+Math.sin(t*2+i)*4,p[2]))}
 if(id===3&&!front){cx.save();cx.shadowBlur=14;const c='hsl('+((t*60)%360)+',100%,65%)';cx.shadowColor=c;cx.strokeStyle=c;cx.lineWidth=4;cx.beginPath();cx.roundRect(98,166,254,136,10);cx.stroke();cx.restore()}
 if(id===4&&!front){const g=cx.createRadialGradient(225,215,5,225,215,90);g.addColorStop(0,'rgba(255,240,170,.55)');g.addColorStop(1,'rgba(255,240,170,0)');cx.fillStyle=g;cx.fillRect(120,180,210,120);cx.strokeStyle='#c89010';cx.lineWidth=2;cx.beginPath();cx.moveTo(225,170);cx.lineTo(225,192);cx.stroke();em('🔮',225,208,34)}
 if(id===5&&front){for(let b=0;b<4;b++){const g=cx.createLinearGradient(0,0,0,420);const c=['120,255,200','180,120,255','120,200,255','255,150,220'][b];g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(.4,'rgba('+c+','+(.16+.08*Math.sin(t*1.3+b))+')');g.addColorStop(1,'rgba('+c+',0)');cx.fillStyle=g;const x=40+b*100+Math.sin(t*.8+b*1.7)*30;cx.beginPath();cx.moveTo(x,0);cx.lineTo(x+60,0);cx.lineTo(x+110,420);cx.lineTo(x+20,420);cx.closePath();cx.fill()}for(let i=0;i<8;i++){cx.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i*1.9));em('✨',(i*61+25)%450,(i*53+40)%330,13)}cx.globalAlpha=1}}
function scene(t,pv,pop){
 drawSky(id_('sky',pv),t);
 topDraw(id_('top',pv),t,false);
 const wi=id_('wall',pv),wl=WALL[wi]||WALL[0];wallPat(wi,wl.c,t);rr(22,60,406,18,6,wi===8?'#b8860b':'#8a5a3a');rr(22,76,406,8,0,'rgba(0,0,0,.14)');topDraw(id_('top',pv),t,true);
 /* 창문 + 가게 안 */
 const g=cx.createLinearGradient(0,168,0,300);g.addColorStop(0,'#fff6dc');g.addColorStop(1,'#ffd9a0');rr(100,168,250,130,10,g);
 animal('cook',190,240,54,{t,ph:0,mood:'h',shirt:'#ffffff'});{const sw=Math.sin(t*2.4);cx.strokeStyle='#d0a070';cx.lineWidth=6;cx.lineCap='round';cx.beginPath();cx.moveTo(214,286);cx.lineTo(246,270+sw*6);cx.stroke();cx.fillStyle='#c8c8c8';cx.beginPath();cx.roundRect(240,262+sw*6,22,12,3);cx.fill()}
 for(let i=0;i<3;i++){const px=262+i*22,py=287;bread(px,py,.2,'#e8a840',{plain:true,shp:id_('shape',pv)})}
 {const hop=m2(t*.7,1);if(hop<.5){const u=hop/.5;bread(282,282-Math.sin(u*Math.PI)*34,.2,'#f0b850',{rot:u*Math.PI*2,plain:true,shp:id_('shape',pv)})}}
 for(let i=0;i<3;i++){const ph=m2(t*14+i*17,50);cx.globalAlpha=Math.max(0,1-ph/50)*.8;em('💨',262+i*14,272-ph,16);cx.globalAlpha=1}
 const mi=id_('mas',pv),mas=MAS[mi]||MAS[0];
 rr(90,292,270,24,8,'#b97d4a');rr(90,292,270,6,3,'#d9a06a');
 litDraw(id_('lit',pv),t,false);
 if(mi>0){const by=Math.sin(t*3)*2;if(mas.e==='🌟'){fish2(318,274+by,.52,'#ffcf3a',{glow:'#ffe066'});cx.globalAlpha=.5+.5*Math.sin(t*3);em('✨',344,246,16);cx.globalAlpha=1}else animal(mas.e,324,262+by,38,{t,ph:2,mood:'h',shirt:null,bust:true})}
 rr(100,166,250,4,2,'rgba(0,0,0,.18)');cx.lineWidth=6;cx.strokeStyle=wi===8?'#b8860b':'#8a5a3a';cx.beginPath();cx.roundRect(100,168,250,130,10);cx.stroke();
 signDraw(id_('sign',pv),t);awnDraw(id_('awn',pv),t);
 floorDraw(id_('floor',pv),t);
 /* 지나가는 손님 */
 const dk=Object.keys(save.dex);walk.forEach((w,i)=>{const dir=i%2?-1:1,x=dir>0?m2(t*w.sp+w.off,520)-35:485-m2(t*w.sp+w.off,520),an=dk.length?dk[i%dk.length]:w.an;em(an,x,386+Math.abs(Math.sin(t*5+i))*-5,36)});
 [['sL',54],['sR',398]].forEach(([k,x])=>{const it=SIDE[id_(k,pv)]||SIDE[0];if(it.sz)em(it.e,x,344-it.sz*.42,it.sz)});
 litDraw(id_('lit',pv),t,true)}
const gradeCol=()=>['#aaa','#c8a070','#7ec8ff','#7ed88a','#ffd23a','#ff9a3a','#ff6aa8','#7ee0ff','#c8a0ff','#ff8ad0','#b8c8ff','#ffe066','#9ab0ff','#a0f0e0','#ffb04a'][grade()]||'#ffd23a';
/* 🎉 가게 레벨·등급이 오르면 꽃가루 */
function lvWatch(){if(vd)return;const lv=shopLv(),g=grade();if(lvWatch.l==null){lvWatch.l=lv;lvWatch.g=g;return}
 if(g>lvWatch.g){const md=grPay();if(window.JUICE)JUICE.confetti(140);snd('fanfare');toast('🎉 '+GR[g].e+' '+GR[g].n+' 등급이 됐어요!'+(md?' 🏅 메달 +'+md:''))}else if(lv>lvWatch.l){if(window.JUICE)JUICE.confetti(70);snd('win');toast('🎉 가게 Lv'+lv+'!')}lvWatch.l=lv;lvWatch.g=g}
/* 🏮 등급 · 🏪 레벨 안내 (위쪽 줄을 누르면): 무엇으로 오르는지, 다음까지 얼마나 */
function gradeCard(){const g=grade(),nx=GR[g+1],sv=grPts(),lv=shopLv(),sc=decoScore(),need=20*lv*lv,prev=20*(lv-1)*(lv-1);
 const bar=(a,b,col)=>'<div style="height:14px;border-radius:7px;background:rgba(0,0,0,.12);overflow:hidden;margin:4px 0 2px"><div style="height:100%;width:'+Math.max(3,Math.min(100,a/b*100))+'%;background:'+col+';border-radius:7px"></div></div>';
 let h='<div class="sum"><b>'+GR[g].e+' 가게 등급: '+GR[g].n+'</b>';
 if(nx)h+=bar(sv-GR[g].at,nx.at-GR[g].at,'#ffc94a')+'<small>다음 '+nx.e+' <b>'+nx.n+'</b>까지 <b>'+fmt(nx.at-sv)+'점</b> ('+fmt(sv)+' / '+fmt(nx.at)+')</small>';else h+='<br><small>최고 등급이에요! 🐟 ('+fmt(sv)+'점)</small>';
 h+='<br><small>🙋 <b>도와주기</b>로 직접 대접한 손님 1명 = <b>1점</b> ('+fmt(save.served|0)+'명)<br>💼 가게를 놔둬도 오는 손님 4명 = <b>1점</b> ('+fmt(save.bizCust|0)+'명) · 가게 레벨·꾸밈·직원이 좋을수록 많이 와요<br>오르면 새 가구·꾸밈이 열리고 카운터에 메뉴판·조명이 생겨요<br>👑 전설의 가게 위로는 등급이 오를 때마다 <b>🏅 메달 '+GRM+'개</b></small></div>';
 h+='<div class="sum"><b>🏪 가게 레벨: Lv'+lv+'</b>';
 if(lv<40)h+=bar(sc-prev,need-prev,'#7ed88a')+'<small>다음 Lv'+(lv+1)+'까지 꾸미기 점수 <b>'+fmt(need-sc)+'</b> ('+fmt(sc)+' / '+fmt(need)+')</small>';else h+='<br><small>최고 레벨이에요! 🎉</small>';
 h+='<br><small>🪑 가구 놓기 · 📐 넓히기 · 🎨 꾸밈 바꾸기 · 🎁 세트 완성으로 올라요 · 오르면 손님이 더 많이 와요</small><br><small>✨ 놓은 가구를 골라 <b>반짝 강화</b>(★1~3)하면 꾸미기 점수가 더 올라요</small><br><small>🌈 <b>여러 가지 가구</b>를 놓으면 종류마다 +'+KIND_PT+'점 · 매력 +1 (지금 '+kindsN()+'가지 → +'+fmt(kindsN()*KIND_PT)+'점)</small></div>';
 {const R0=BIZ.rt(save),W={wait:'⏱️ 기다림',price:'💰 붕어빵 값',deco:'🎨 꾸미기',menu:'🍡 메뉴 수',help:'✨ 도와주기 솜씨'},m=BIZ.rtMul(save);
  h+='<div class="sum"><b>⭐ 가게 평점: '+R0.v.toFixed(1)+'</b> <small>(손님 '+(m>=1?'+':'−')+Math.round(Math.abs(m-1)*100)+'%)</small>'+bar(R0.v-1,4,'#ffb04a');
  if(R0.rv&&R0.rv.length)h+='<small>💬 '+R0.rv.map(x=>'"'+x+'"').join(' · ')+'</small><br>';
  h+='<small>'+(R0.why&&R0.why.length?R0.why.map(([k,v])=>W[k]+' '+(v>0?'▲':'▼')).join(' · ')+'<br>':'')+'하루에 한 번 바뀌어요 · 줄이 밀리지 않게, 값은 알맞게, 예쁘게 꾸미고, 도와주기에서 ✨완벽하게 구우면 올라요</small></div>'}
{const cb=Math.round(charmBonus()*100),cap=Math.round(BIZ.charmCap(save)*100);
  h+='<div class="sum"><b>✨ 매력: +'+cb+'%</b> <small>(지금 가게 크기에서 최대 +'+cap+'%)</small>'+bar(cb,Math.max(1,cap),'#ff9ac0')+'<small>손님이 내는 돈이 +'+cb+'% 늘어요 · 가구·꾸밈을 놓을수록 오르고, 가게를 넓히면 최대치가 올라가요'+(cb>=cap?'<br>👉 <b>최대치예요!</b> 가게를 넓히면 더 오를 수 있어요':'')+'</small></div>'}
 {const nx2=IS.ROOM.find(r=>r.n===save.room+1),fr=(()=>{const v=F2V;F2V=false;const c=freeN();F2V=v;return c})();
  h+='<div class="sum"><b>🪑 가구를 더 놓고 싶다면?</b><br><small>지금 1층 <b>'+save.room+'×'+save.room+'</b> · 빈 칸 '+fr+'개<br>'+(nx2?'🎨 꾸미기 › <b>📐 넓히기</b>에서 '+nx2.n+'×'+nx2.n+'로 넓혀요 (🪙'+fmt(nx2.p)+(nx2.g>g?' · '+GR[nx2.g].e+' '+GR[nx2.g].n+' 등급부터':'')+')':BIZ.f2Next(save)?'1층은 가장 넓어요 · 📐 넓히기에서 <b>🏢 2층</b>을 올려요':'1층·2층 모두 가장 넓어요 🎉')+'</small>'+(nx2||BIZ.f2Next(save)?'<button id="gcR" style="display:block;width:100%;margin-top:8px;height:44px;font-size:16px">📐 넓히기 보러 가기</button>':'')+'</div>'}
 h+='<div class="sum"><small>🪙 <b>코인</b>: 장사로 벌어요 · 가구·넓히기·직원에 써요<br>🏅 <b>메달</b>: 🔥 챌린지에서 모아요 · 메달 상점의 특별 외관에 써요</small></div>';
 save.hudT=1;store();
 bzShow(GR[g].e,'등급 · 레벨 안내',h,'🙋 도와주러 가기',()=>$('h1').click(),'🎨 꾸미러 가기',()=>openDeco('home'));{const b=$('gcR');if(b)b.onclick=()=>{bzHide();openDeco('home',true);if(save.room>=11&&BIZ.f2Of(save)>0)setF2V(true)}}}
/* 🪵 12/4 위쪽 숫자 받침: 빙 그림 나무 명판(3조각) */
const PLQ=new Image();PLQ.src='img/frame/plaque.webp?v=1';
function plaque(x,y,w,h){if(!(PLQ.complete&&PLQ.naturalWidth)){rr(x,y,w,h,h/2,'rgba(40,24,14,.55)');return}const sw=PLQ.naturalWidth,sh=PLQ.naturalHeight,c=60,cw=c*h/sh;cx.drawImage(PLQ,0,0,c,sh,x,y,cw,h);cx.drawImage(PLQ,c,0,sw-2*c,sh,x+cw,y,Math.max(0,w-2*cw),h);cx.drawImage(PLQ,sw-c,0,c,sh,x+w-cw,y,cw,h)}
function hud(){rr(0,0,W,64,0,typeof THEME!=='undefined'?THEME.hud():'#8a5a3a');tx(nm(),12,22,24,'#fff','left');tx(GR[grade()].e+' '+GR[grade()].n+' · 🏪Lv'+shopLv()+' · ⭐'+BIZ.rt(save).v.toFixed(1)+' · ✨+'+Math.round(charmBonus()*100)+'%'+(save.hudT?' ⓘ':''),12,48,15,'#ffe9a0','left');if(!save.hudT){const a=.65+.35*Math.sin(Date.now()/240);cx.save();cx.globalAlpha=a;rr(318,43,122,19,9,'#ffd54a');tx('👈 누르면 설명',379,53,13,'#5a3a22','center');cx.restore()}{const tv=save.coins;if(hud.cv==null||Math.abs(tv-hud.cv)>1e9)hud.cv=tv;const up=tv>hud.cv+.5;hud.cv+=(tv-hud.cv)*.14;if(Math.abs(tv-hud.cv)<1)hud.cv=tv;{cx.font='bold 22px "Jua",sans-serif';const tw=cx.measureText(fmt(Math.round(hud.cv))).width+58;plaque(446-tw,3,tw,38)}tx('🪙 '+fmt(Math.round(hud.cv)),432,22,up?25:22,up?'#a8341f':'#5a3418','right','#fff3d6')}lvWatch();if(save.hudT)tx(dateStr()+' '+SEAS[seasonNow()].split(' ')[0],438,48,15,'#fff','right')}
/* 가게 모습 (아이소메트릭): 꾸밈 칸 + 놓은 가구. pv=꾸미기 미리보기 */
/* 밤 하늘인지 · 그림 배경 (처음 쓸 때 받아요) */
const skyNt=k=>k===2||k===6||!!(SKY[k]&&SKY[k].nt);
function skyBg(k){const s=SKY[k];if(!s||!s.img)return null;let im=window.ART_IMG&&ART_IMG['bg_'+s.img];if(!im&&typeof ART_LOAD==='function'){ART_LOAD({['bg_'+s.img]:'img/bg_'+s.img+'.webp'});im=ART_IMG['bg_'+s.img]}return{im,gr:s.gr,hf:s.hf}}
function skyCols(k){let c=SKYC[k]||SKYC[0];if(k===0){const se=seasonNow();if(se===2)c=['#8fcdff','#e6f4ff'];else if(se===3)c=['#b8cde4','#eef4fb'];else if(se===0)c=['#b6e0ff','#f4f9ff']}return c}
function look(pv){const sk=id_('sky',pv),wi=id_('wall',pv);return{g:grade(),cafe:BIZ.cafeOn(save),xmas:window.XMAS&&XMAS(),staff:BIZ.useSt(save),f2v:F2V,rf:onRf(),fl:F2V?F3||2:1,st:BIZ.f2Of(save)>0,n:F2V?(pv&&pv.k==='room2'?pv.id:UPN()):pv&&pv.k==='room'?pv.id:save.room,wall:{c:(WALL[wi]||WALL[0]).c,id:wi},floor:id_('floor',pv),sky:skyCols(sk),sk0:!sk,bg:skyBg(sk),night:skyNt(sk),mg:mgKey(),awn:id_('awn',pv),sign:id_('sign',pv),name:nm(),top:id_('top',pv),lit:id_('lit',pv),sL:SIDE[id_('sL',pv)]||SIDE[0],sR:SIDE[id_('sR',pv)]||SIDE[0],mas:MAS[id_('mas',pv)]||MAS[0]}}
/* ✨ 주변 효과: 집·구경 화면은 가게가 화면보다 크게 보일 때가 많아서 '보이는 화면' 기준 (뒤쪽은 지붕 뒤 하늘, 앞쪽은 양옆) */
const HB={x:225,base:470,h:380,w:380},VB={x:225,base:580,h:440,w:400};
function drawHome(t,deco){
 cx.fillStyle='#4a3426';cx.fillRect(0,0,W,H);
 if(deco&&(dtabK()==='skin'||dtabK()==='fx')){SV.preview(t,myD(prev),0,H-DPH+30);return}
 if(deco){const mp=prev&&prev.k==='my'&&prev.r,lk=mp?myLook(prev):look(prev),rp=rec&&rec.A&&!rec.done?rec.A:null;lk.staff={};IS.draw(t,lk,mp?(F2V?prev.r[UPK()]:prev.r.fur):rp||FUR(),{top:56,bottom:H-DPH-Math.round(EXT*.3),edit:dtabK()==='fur'&&!rec,nsel:rec&&rec.N,na:rec&&rec.N?rec.done?Math.max(0,1-(performance.now()-rec.t)/2600):1:0,sel:dsel,msel:dmul,ghost:dghost,noCust:true,wedit:!rec&&dtabK()==='fur'&&(FCAT[fcat].k==='wall'||!!(dpick&&IS.WK[dpick])||!!(dsel&&IS.WK[dsel.k]))});
  if(F2V){const ly=adTop()?122:62;rr(W/2-46,ly,92,30,15,'rgba(255,241,196,.95)');tx((onRf()?'🌙 ':'🏢 ')+FLN(),W/2,ly+15,16,'#5a3a22','center','#fff1c4')}
  if(dtabK()==='shape'){const sid=id_('shape',prev);rr(W-150,64,138,108,18,'rgba(255,248,236,.95)');bread(W-81,110,.9,'#e8a840',{shp:sid});tx(MSH[sid].n,W-81,154,14,'#5a3a22','center','#fff')}}
 else{const fk=eqG('fx')|0;IS.draw(t,look(null),FUR(),{top:64,bottom:518+EXT,regs:true,junk:!F2V,stTag:true,vil:1,fxB:fk?()=>SFX.draw(cx,t,fk,HB,{n:lowFps?5:9,sc:.6,edge:1}):null});if(fk)SFX.draw(cx,t,fk,HB,{front:true,n:lowFps?5:9,sc:.6,edge:1});if(F2V){rr(W/2-46,176,92,30,15,'rgba(255,241,196,.95)');tx((onRf()?'🌙 ':'🏢 ')+FLN(),W/2,191,16,'#5a3a22','center','#fff1c4')}const g=cx.createLinearGradient(0,470+EXT,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(30,18,10,.55)');cx.fillStyle=g;cx.fillRect(0,470+EXT,W,330);hud();
  if(scr==='home'){if(bizPop>0&&t-bizT>2.5){bizFl.push({v:bizPop,t});bizPop=0;bizT=t}bizFl=bizFl.filter(f=>t-f.t<1.8);bizFl.forEach(f=>{const u=(t-f.t)/1.8;cx.globalAlpha=1-u*u;tx('+'+fmt(f.v)+' 🪙',16,(false?184:INSTALL.standalone()?132:180)-u*12,18,'#fff6c0','left','#5a3a22');cx.globalAlpha=1})}else bizPop=0}}
function gradeFloorBase(){return['#b8b4ac','#d2a46a','#c89a64','#6fbf5a','#8a867c','#9a968e','#9a80d8','#e8b8c8','#b88350','#9cc8e8','#c89a64','#b898d8','#d8b058','#f2dc8a','#a8dcc0','#c8b4e8','#d8c6a8','#9cc8f0','#e8b4c4','#5a3420','#d8c8a8'][save.eq.floor]||'#b8b4ac'}

/* 지붕 장식: front=false 는 하늘 쪽(불꽃놀이), true 는 건물 앞 */
function topDraw(id,t,front){
 if(id===6&&!front){const cl=['255,90,120','255,200,60','120,220,255','160,255,140','220,140,255'];for(let b=0;b<4;b++){const ph=m2(t*.6+b*.27,1),bx=60+b*110+Math.sin(b*7)*20,by=36+(b%2)*22,cc=cl[b%5];if(ph<.8){const u=ph/.8,rad=14+u*46;cx.fillStyle='rgba('+cc+','+(1-u)+')';for(let i=0;i<16;i++){const a=i/16*Math.PI*2,px=bx+Math.cos(a)*rad,py=by+Math.sin(a)*rad+u*u*14;cx.beginPath();cx.arc(px,py,2.6*(1-u*.5),0,7);cx.fill()}}}}
 if(!front)return;
 if(id===1){cx.strokeStyle='#6a4a2a';cx.lineWidth=2.5;cx.beginPath();cx.moveTo(24,46);cx.quadraticCurveTo(225,74,426,46);cx.stroke();const cl=['#ff6a6a','#ffb04a','#6cc8ff','#7ed88a','#c08aff','#ff8ac0'];for(let i=0;i<6;i++){const u=(i+.5)/6,x=24+u*402,y=46+Math.sin(u*Math.PI)*14*1.2+2;fish2(x,y+10,.2,cl[i],{rot:Math.PI/2+Math.sin(t*2+i)*.25,plain:true})}}
 if(id===2){const cl=['#ff6a8a','#ffd23a','#6cc8ff','#7ed88a','#c08aff','#ff9a4a'];const ball=(x,y,r,c,ph)=>{const by=Math.sin(t*1.6+ph)*3;cx.strokeStyle='rgba(60,40,30,.5)';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(x,y+r+by);cx.lineTo(x+Math.sin(ph)*4,y+r+22+by);cx.stroke();const g=cx.createRadialGradient(x-r*.35,y-r*.35+by,r*.1,x,y+by,r);g.addColorStop(0,lite(c,.55));g.addColorStop(1,c);cx.fillStyle=g;cx.beginPath();cx.ellipse(x,y+by,r*.9,r,0,0,7);cx.fill()};
  for(let i=0;i<7;i++){const a=Math.PI+i/6*Math.PI;ball(225+Math.cos(a)*190,56+Math.sin(a)*26,13,cl[i%6],i)}for(let i=0;i<4;i++){ball(34+i*8,40+i*5,12,cl[(i+2)%6],i+9);ball(416-i*8,40+i*5,12,cl[(i+4)%6],i+3)}}
 if(id===3){const bob=Math.sin(t*1.8)*2;fish2(225,30+bob,.95,'#ffcf3a',{glow:'rgba(255,220,80,.9)'});rr(205,52,40,12,4,'#8a6a10')}
 if(id===4){rr(70,10,310,46,8,'#1a1a22');cx.strokeStyle='#555';cx.lineWidth=3;cx.beginPath();cx.roundRect(70,10,310,46,8);cx.stroke();cx.save();cx.beginPath();cx.rect(76,14,298,38);cx.clip();const msg='🐟 붕어빵 팔아요! 갓 구운 따끈따끈 '+nm()+' 🐟   ';cx.font='bold 26px "Jua","Noto Sans KR",sans-serif';cx.textBaseline='middle';cx.shadowColor='#ffb030';cx.shadowBlur=10;cx.fillStyle='#ffc850';const w=cx.measureText(msg).width,x=-m2(t*60,w);for(let k=0;k<3;k++)cx.fillText(msg,x+k*w+80,33);cx.restore();rr(200,56,50,8,2,'#444')}
 if(id===5){cx.save();cx.shadowColor='#ffd23a';cx.shadowBlur=18+8*Math.sin(t*2);em('👑',225,30,70);cx.restore();for(let i=0;i<5;i++){cx.globalAlpha=.3+.7*Math.abs(Math.sin(t*2.2+i*1.5));em('✨',165+i*30,12+(i%2)*40,14)}cx.globalAlpha=1}}
/* ---------- 하루 목표 · 도감 ---------- */
const GP=[
 {k:'perf',f:d=>Math.min(15,3+Math.floor(d/6)),t:n=>'✨ PERFECT 붕어빵 '+n+'개 굽기',sh:(r,n)=>'✨'+r.perf+'/'+n,ok:(r,n)=>r.perf>=n},
 {k:'serve',f:d=>Math.min(26,6+Math.floor(d/4)),t:n=>'🐾 손님 '+n+'명에게 붕어빵 주기',sh:(r,n)=>'🐾'+r.served+'/'+n,ok:(r,n)=>r.served>=n},
 {k:'combo',f:d=>Math.min(10,3+Math.floor(d/8)),t:n=>'🔥 콤보 '+n+' 만들기',sh:(r,n)=>'🔥'+r.bc+'/'+n,ok:(r,n)=>r.bc>=n},
 {k:'noburn',f:()=>0,t:()=>'😵 하나도 태우지 않기',sh:r=>'😵'+(r.burnt?'✗':'○'),ok:r=>r.burnt===0},
 {k:'nolose',f:()=>1,t:n=>'😊 놓친 손님 '+n+'명 이하',sh:(r,n)=>'😡'+r.lost+'/≤'+n,ok:(r,n)=>r.lost<=n},
 {k:'net',f:()=>Math.max(2000,Math.round(save.avg*.95/100)*100),t:n=>'💰 하루 수익 '+fmt(n)+'원 넘기기',sh:(r,n)=>'💰'+Math.min(100,Math.max(0,Math.round(r.net/n*100)))+'%',ok:(r,n)=>r.net>=n}];
function goalsFor(day,lv){const rng=B.mul(B.hs(2026,day*131+7)),idx=GP.map((_,i)=>i);for(let i=idx.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]]}
 return idx.slice(0,3).map(i=>{const p=GP[i];return{p,n:p.f(lv)}})}
const live=()=>({perf:s.perf,served:s.served,bc:s.bc,burnt:s.burnt,lost:s.lost,net:Math.round(s.net)});
const DXT=[10,30];
/* ---------- 집 화면 ---------- */
const gdone=()=>{const dk=dayKey();if(!save.gd||save.gd.k!==dk)save.gd={k:dk,done:[0,0,0],all:0};return save.gd};
/* 🔥 챌린지를 아직 안 해 본 사람: 도와주기 결과에 챌린지 안내 (메달 → 특별 외관) */
const chLink=()=>{let ch=null;try{ch=JSON.parse(localStorage.getItem('bungeoppang2Pub1'))}catch(e){}if(ch&&(ch.runs>0||ch.qruns>0)||(save.days|0)%3!==1)return'';return'<a href="./" class="sum" style="display:block;text-decoration:none;color:inherit;background:#ffe9d6;margin-top:6px"><b>⚡ 무한 굽기 한 판 어때요?</b><br><small>1~3분이면 한 판 · 친구랑 점수 대결 · 매주 순위 🏅 메달 ›</small></a>'};
/* 📺 앱에서만: 광고 보고 도와주기 번 돈 한 번 더 (하루 ADS.MAX번) */
let adGain=0;
const adBtn=g=>{adGain=0;if(!window.ADS||!ADS.on||g<=0)return'';const n=ADS.left();if(!n)return'<div class="tip">📺 오늘 광고 보너스를 다 받았어요 · 내일 또 '+ADS.MAX+'번!</div>';adGain=g;
 return'<button id="adx" class="big" style="background:#7ec8ff;box-shadow:0 4px 0 #3f8fd1;margin-top:8px;height:auto;min-height:0;font-size:18px;line-height:1.3;padding:9px 10px">📺 광고 보고 🪙+'+fmt(g)+' 더 받기<br><small style="font-size:13px">오늘 '+n+'/'+ADS.MAX+'번 남음</small></button>'};
function adBind(){const b=$('adx');if(!b)return;b.onclick=async()=>{if(b.disabled||!adGain)return;const g=adGain;b.disabled=true;b.style.opacity=.6;b.innerHTML='📺 광고 여는 중…';
 const ok=await ADS.show();if(ok){adGain=0;save.coins+=g;BIZ.ledger(save,Date.now()).help+=g;store();syncShop();snd('coins');b.innerHTML='✅ 🪙+'+fmt(g)+' 받았어요!';toast('📺 고마워요! 🪙+'+fmt(g))}
 else{b.disabled=false;b.style.opacity=1;b.innerHTML='📺 못 받았어요 · 다시 누르기<br><small>광고를 끝까지 보면 받아요</small>'}}}
/* ---------- ✨ 버튼은 하나씩 열려요 (처음엔 꼭 필요한 것만) ----------
   새로 가게를 연 사람만(save.d0). 예전부터 하던 사람은 다 열려 있어요. 열리면 'NEW' 표시 + 알림 */
const UNL=[{id:'nst',e:'🏙️',n:'붕어빵 동네',ok:a=>a.days>=1||a.age>=1},{id:'nb',e:'🏘️',n:'가게 순위',ok:a=>a.days>=1||a.age>=1},{id:'h4',e:'📖',n:'도감',ok:a=>a.days>=1},{id:'nbs',e:'📤',n:'내 가게 자랑',ok:a=>a.days>=2||a.age>=1},{id:'nnt',e:'📮',n:'방명록',ok:a=>a.age>=1},{id:'h7',e:'🛍️',n:'상점',ok:a=>a.days>=1||(window.MEDAL&&MEDAL.get().n>0)}];
function unlockUI(){const fresh=save.d0>0,a={days:save.days|0,age:fresh?dayKey()-save.d0:99};if(!Array.isArray(save.unl))save.unl=[];const nw=[];
 for(const u of UNL){const el=$(u.id);if(!el)continue;const on=!fresh||u.ok(a);el.classList.toggle('lk0',!on);
  if(on&&fresh&&!save.unl.includes(u.id)){save.unl.push(u.id);nw.push(u);el.classList.add('nw0');el.addEventListener('click',()=>el.classList.remove('nw0'),{once:true})}}
 if(nw.length){store();if(!f1Busy())setTimeout(()=>toast('✨ 새로 열렸어요: '+nw.map(u=>u.e+' '+u.n).join(' · ')),700)}
 /* 챌린지를 아직 안 해 봤으면 챌린지 버튼에 한 줄 */let ch=null;try{ch=JSON.parse(localStorage.getItem('bungeoppang2Pub1'))}catch(e){}$('hcs').style.display=ch&&ch.runs>0?'none':'block'}
/* ---------- 📅 연속 출석 도장 (11/10 VOC '출석이 짜다') ----------
   하루 한 번(날짜가 바뀔 때). 매일 = 내 가게 1시간 수입(최소 3,000) · 연속 3·7·14·30일째(그 뒤로도 반복) 큰 선물.
   하루 빠지면 연속이 끊겨요. 단, 🛡️ 한 주(월~일)에 한 번은 하루 빠져도 이어져요.
   폰 시계를 되돌려도 마지막으로 받은 날보다 앞 날짜엔 못 받아요. 한 번에 받는 코인은 최대 100만(클라우드 백업 규칙 안쪽, 차액 150만과 겹쳐도) */
const att=()=>{if(!save.att||typeof save.att!=='object')save.att={last:0,n:0};const A=save.att;if(A.s==null){A.s=A.last>=dayKey()-2?((Math.max(1,A.n|0)-1)%7)+1:0}return A};
const attCan=()=>!!save.name&&dayKey()>att().last;
const wkOf=d=>Math.floor((d+3)/7);
const ATTM=[[30,{h:24,m:20,x:3,t:'🏆 한 달 보너스'}],[14,{h:12,m:15,x:2,t:'🌟 2주 보너스'}],[7,{h:6,m:10,x:1,t:'🎉 일주일 보너스'}],[3,{h:3,t:'✨ 보너스'}]];
const attMs=s=>{for(const [d,r] of ATTM)if(s>=d&&(d===3?s%7===3:s%d===0))return r;return null};
const attHr=()=>{let h=0;try{h=Math.max(0,BIZ.rates(save,bctx()).net)}catch(e){}return h};
/* 🏪 2호점 수입·투자 비용의 기준 = 2호점 효과(본점 +%)를 뺀 본점 순이익 (서로 곱해져 불어나지 않게) */
const attHr0=()=>{let h=0;try{h=Math.max(0,BIZ.rates(save,Object.assign(bctx(),{noB2:1})).net)}catch(e){}return h};
const r1k=v=>Math.round(v/1000)*1000;
/* 오늘 받을 선물 (아직 안 받았을 때 기준) */
function attNext(){const A=att(),d=dayKey(),gap=d-A.last,wk=wkOf(d),prot=gap===2&&A.pw!==wk&&A.s>0,s=gap===1||prot?A.s+1:1,hr=attHr(),day=Math.max(3000,Math.min(5e5,r1k(hr))),ms=attMs(s),bonus=ms?Math.min(1e6-day,Math.max(5000*ms.h,r1k(hr*ms.h))):0;
 return{s,prot,broke:gap>1&&!prot&&A.s>0,old:A.s,c:day+bonus,day,bonus,ms}}
const attTxt=g=>'🪙 '+fmt(g.c)+(g.ms&&g.ms.m?' · 🏅 '+g.ms.m:'')+(g.ms&&g.ms.x?' · 🎫 강화권 '+g.ms.x:'');
const nextMs=s=>{for(let k=s+1;k<=s+30;k++){const m=attMs(k);if(m)return{k,m}}return null};
function attClaim(){if(!attCan())return null;const A=att(),g=attNext(),d=dayKey();if(g.prot)A.pw=wkOf(d);A.s=g.s;A.best=Math.max(A.best|0,g.s);A.last=d;A.n=(A.n|0)+1;
 save.coins+=g.c;if(g.ms&&g.ms.m&&window.MEDAL&&MEDAL.add)MEDAL.add(g.ms.m);if(g.ms&&g.ms.x)save.tix=(save.tix|0)+g.ms.x;store();return g}
function attCard(){if(!attCan())return false;const g=attNext(),A=att(),nm2=nextMs(g.s),base=Math.floor((g.s-1)/7)*7;
 const dots=Array.from({length:7},(_,j)=>{const k=base+j+1,m=attMs(k),done=k<g.s,cur=k===g.s;return'<span style="display:inline-block;width:36px;height:40px;line-height:1.1;padding-top:4px;border-radius:10px;margin:2px;font-size:12px;vertical-align:top;background:'+(done?'#d8f5dc':cur?'#ffd76a':'#f1e6d4')+'">'+(done?'✅':cur?'🐟':k)+'<br><small style="font-size:11px">'+(m?m.t.split(' ')[0]:k+'일')+'</small></span>'}).join('');
 bzShow('📅','🔥 연속 출석 '+g.s+'일째!','<div style="text-align:center">'+(g.broke?'<p class="ht" style="margin:0 0 6px;color:#c03030">연속이 끊겨서 1일부터 다시 시작해요 (전에 '+g.old+'일)</p>':g.prot?'<p class="ht" style="margin:0 0 6px;color:#2a7ac0">🛡️ 어제 빠졌지만 이번 주 보호로 이어졌어요!</p>':'')+dots+
  '<p style="margin:8px 0 0;font-size:19px">오늘 선물: <b style="color:#e8642a">'+attTxt(g)+'</b></p>'+(g.ms?'<p class="ht" style="margin:4px 0 0">'+g.ms.t+' 포함!</p>':'')+
  (nm2?'<p class="ht" style="margin:6px 0 0">🎁 '+nm2.k+'일째: '+nm2.m.t+(nm2.m.m?' · 🏅'+nm2.m.m:'')+(nm2.m.x?' · 🎫'+nm2.m.x:'')+'</p>':'')+'<p class="ht" style="margin:4px 0 0">🛡️ 한 주에 한 번은 하루 빠져도 이어져요'+(A.pw===wkOf(dayKey())&&!g.prot?' (이번 주 사용함)':'')+'</p></div>',
  '🎁 받기',()=>{const r=attClaim();if(!r)return;snd('fanfare');if(window.JUICE)JUICE.confetti(r.ms?140:90);toast('🎁 '+attTxt(r)+' 받았어요! · 🔥 연속 '+r.s+'일');renderHome();bizBtn();popNext()});return true}
const attLine=()=>{if(!save.name)return'';const A=att(),done=A.last>=dayKey(),s=done?A.s:attNext().s,nm2=nextMs(done?A.s:s-1);return'<div class="evl" id="atl" style="background:#e8f4ff">📅 🔥 연속 '+(done?A.s:Math.max(0,s-1))+'일'+(done?(nm2?' · 🎁 '+nm2.k+'일째 '+nm2.m.t:''):' · <b>오늘 도장 찍기 ›</b>')+'</div>'};
let attShown=false;function attAuto(n){if(!n)try{cbInit()}catch(e){}if(attShown||!save.name||n>40||f1Busy())return;setTimeout(()=>{if(attShown)return;const busy=[...document.querySelectorAll('.ov')].some(o=>o.id!=='hm'&&getComputedStyle(o).display!=='none');
 if(scr!=='home'||busy){attAuto(n+1);return}attShown=true;popAny()},n?1500:900)}
/* ---------- 🎄 크리스마스 달력 (12/1~12/25, 11/27 사용자 '다 해') ----------
   12월 1~25일, 그날 들어오면 그날 칸 하나를 열어요(지난 칸은 못 열어요 → 매일 올 이유).
   코인은 '내 가게 n시간 수입'(출석과 같은 방식, 최소·최대 있음) · 5일마다 12월 한정 가구 · 25일 큰 선물.
   폰 시계를 되돌려도 이미 연 칸은 다시 못 열어요(칸마다 한 번). 한 번에 받는 코인 최대 100만(클라우드 백업 규칙 안쪽) */
const ADV=d=>d===25?{c:3,cap:1e6,m:20,x:3,f:'v_snowsofa',t:'🎅 크리스마스 큰 선물'}:d===24?{c:2,cap:6e5,t:'🌟 이브 선물'}:d%5===0?{f:{5:'v_knit',10:'v_cane',15:'v_cocoa',20:'x_giftmt'}[d]}:[3,8,13,18,23].includes(d)?{m:3}:[7,14,21].includes(d)?{x:1}:{c:1,cap:3e5};
const advDay=()=>{const k=kdate();return k.getUTCMonth()===11&&k.getUTCDate()<=25?k.getUTCDate():0};
const adv=()=>{const y=kdate().getUTCFullYear();if(!save.adv||save.adv.y!==y)save.adv={y,o:0};return save.adv};
const advGot=d=>((adv().o|0)>>(d-1))&1;
const advCan=()=>!!save.name&&advDay()>0&&!advGot(advDay());
const advCoin=r=>r.c?Math.max(3000*r.c,Math.min(r.cap,r1k(attHr()*r.c))):0;
const advTxt=r=>{const a=[];if(r.c)a.push('🪙 '+fmt(advCoin(r)));if(r.m)a.push('🏅 '+r.m);if(r.x)a.push('🎫 강화권 '+r.x);if(r.f){const f=IS.CK(r.f);if(f)a.push(f.e+' '+f.n)}return a.join(' · ')};
const advIco=r=>r.f?(IS.CK(r.f)||{e:'🎁'}).e:r.m?'🏅':r.x?'🎫':'🪙';
function advClaim(){if(!advCan())return null;const d=advDay(),r=ADV(d),A=adv();A.o=(A.o|0)|(1<<(d-1));const c=advCoin(r);save.coins+=c;
 if(r.m&&window.MEDAL&&MEDAL.add)MEDAL.add(r.m);if(r.x)save.tix=(save.tix|0)+r.x;if(r.f&&IS.CK(r.f))save.inv[r.f]=(save.inv[r.f]|0)+1;store();return{d,r,c}}
const advN=()=>{let n=0;for(let i=1;i<=25;i++)if(advGot(i))n++;return n};
function advCard(){const d=advDay();if(!save.name||!d)return false;const can=advCan(),r=ADV(d);
 const cells=Array.from({length:25},(_,j)=>{const k=j+1,got=advGot(k),cur=k===d,miss=k<d&&!got,R=ADV(k);return'<span style="display:inline-block;width:44px;height:46px;line-height:1.15;padding-top:4px;border-radius:10px;margin:2px;font-size:17px;vertical-align:top;'+(cur&&can?'background:#ffd76a;box-shadow:0 0 0 3px #e8642a':got?'background:#d8f5dc':miss?'background:#e8e2da;opacity:.72':k===25?'background:#ffe0e0':'background:#f1e6d4')+'">'+(got?'✅':cur&&can?'🎁':miss?'·':advIco(R))+'<br><small style="font-size:11px">'+k+'일</small></span>'}).join('');
 bzShow('🎄','크리스마스 달력 '+advN()+'/25',(can?'':'<p class="ht" style="text-align:center;margin:0 0 6px">오늘 칸은 열었어요 · 내일 또 와요!</p>')+'<div style="text-align:center">'+cells+
  (can?'<p style="margin:8px 0 0;font-size:18px">'+d+'일 선물: <b style="color:#e8642a">'+advTxt(r)+'</b></p>':'')+(d<25?'<p class="ht" style="margin:6px 0 0">🎅 25일: '+advTxt(ADV(25))+'</p>':'')+'<p class="ht" style="margin:4px 0 0">하루에 그날 칸 하나만 열려요 · 가구는 꾸미기 › 📦 내 가구에 들어가요</p></div>',
  can?'🎁 '+d+'일 칸 열기':'닫기',()=>{if(!can)return;const g=advClaim();if(!g)return;snd('fanfare');if(window.JUICE)JUICE.confetti(g.d===25?180:90);toast('🎄 '+g.d+'일 선물: '+advTxt(g.r)+' 받았어요!');renderHome();bizBtn();popNext()});return can}
const advLine=()=>{const d=advDay();if(!save.name||!d)return'';return'<div class="evl" id="avl" style="background:#ffe8e8">🎄 크리스마스 달력 '+advN()+'/25'+(advCan()?' · <b>오늘 칸 열기 ›</b>':' · 내일 또 열려요')+'</div>'};
/* ---------- 🎁 돌아온 선물: 3일 넘게 못 왔다가 오면 (14일에 한 번) ----------
   마지막으로 온 날(save.seen, 없으면 마지막 출석일)과 오늘 차이. 폰 시계를 되돌려도 seen은 줄지 않아요 */
const CBR=g=>g>=7?{h:5,mn:2e4,x:2,m:5}:{h:3,mn:1e4,x:1,m:0};
const cbCoin=g=>{const r=CBR(g);return Math.max(r.mn,Math.min(1e6,r1k(attHr()*r.h)))};
function cbInit(){if(!save.name)return;const d=dayKey(),prev=save.seen!=null?save.seen|0:(att().last|0);if(prev>0&&d-prev>=3&&d>=(save.cbD|0)+14&&!save.cbP)save.cbP={g:d-prev,d};if((save.seen|0)<d){save.seen=d;store()}}
const cbCan=()=>!!(save.cbP&&save.cbP.d===dayKey());
function cbCard(){if(!cbCan())return false;const g=save.cbP.g,r=CBR(g),c=cbCoin(g),txt='🪙 '+fmt(c)+' · 🎫 강화권 '+r.x+(r.m?' · 🏅 '+r.m:'');
 bzShow('🎁','다시 와 줘서 고마워요!','<div style="text-align:center"><p style="margin:0 0 6px;font-size:17px">'+g+'일 만이에요! 직원들이 기다렸어요 🐟</p><p style="margin:6px 0 0;font-size:19px">돌아온 선물: <b style="color:#e8642a">'+txt+'</b></p><p class="ht" style="margin:6px 0 0">'+(g>=7?'일주일 넘게 쉬었으니 더 크게 준비했어요':'7일 넘게 쉬다 오면 더 큰 선물이에요')+'</p></div>',
  '🎁 받기',()=>{if(!cbCan())return;save.coins+=c;save.tix=(save.tix|0)+r.x;if(r.m&&window.MEDAL&&MEDAL.add)MEDAL.add(r.m);save.cbD=dayKey();delete save.cbP;store();snd('fanfare');if(window.JUICE)JUICE.confetti(120);toast('🎁 '+txt+' 받았어요!');renderHome();bizBtn();popNext()});return true}
/* 👑 12/12 새 등급이 생긴 날: 이미 점수가 쌓인 가게는 첫 화면에서 한꺼번에 (오른 등급 목록 + 메달) */
function grCard(){const d=grDue();if(!d||!save.name)return false;const L=[];for(let i=d.m+1;i<=d.g;i++)L.push(GR[i].e+' <b>'+GR[i].n+'</b> <small>('+fmt(GR[i].at)+'점)</small>');const nx=GR[d.g+1];
 bzShow(GR[d.g].e,'가게 등급이 올랐어요!','<div style="text-align:center"><p style="margin:0 0 6px;font-size:16px">👑 전설의 가게 위에 새 등급이 생겼어요<br>지금 등급 점수 <b>'+fmt(grPts())+'점</b></p><p style="margin:4px 0;font-size:17px;line-height:1.6">'+L.join('<br>')+'</p><p style="margin:6px 0 0;font-size:19px">🏅 메달 <b style="color:#e8642a">'+d.n+'개</b></p>'+(nx?'<p class="ht" style="margin:6px 0 0">다음 '+nx.e+' '+nx.n+'까지 '+fmt(nx.at-grPts())+'점 · 오를 때마다 메달 '+GRM+'개</p>':'')+'</div>',
  '🏅 받기',()=>{const md=grPay();snd('fanfare');if(window.JUICE)JUICE.confetti(120);if(md)toast('🏅 메달 +'+md+' 받았어요!');lvWatch.g=grade();renderHome();popNext()});return true}
/* 홈에 들어올 때 선물 창 차례: 돌아온 선물 → 크리스마스 달력 → 출석 */
/* ---------- 🎁 12/6 새 가게 7일 선물 (B안 '둘째 날 다시 올 이유', 사용자 '7일차까지 한꺼번에') ----------
   새로 연 가게만(첫날 흐름을 마친 가게 · 이미 연 지 2일 안 된 가게도). 날짜가 바뀌면 다음 칸 하나 — 하루 빠져도 끊기지 않고 이어져요.
   1 첫 가구(첫날) · 2 🗺️ 동네 자리 고르기 · 3 가구 상자 · 4 🎫 강화권 2 · 5 🏅 메달 20 · 6 큰 가구 상자 · 7 🦋 팔랑 나비(주변 효과, 영구)
   기존 가게는 받지 않아요. 7일째 나비는 보이기만 하는 효과라 수입·순위와 상관없어요. */
const N7=[{e:'🪑',n:'첫 가구'},{e:'🗺️',n:'동네 자리'},{e:'🎁',n:'가구 상자'},{e:'🎫',n:'강화권 2장'},{e:'🏅',n:'메달 20개'},{e:'🎀',n:'큰 상자'},{e:'🦋',n:'팔랑 나비'}];
const N7T=['','🗺️ 동네에 우리 가게 자리 고르기','🎁 귀여운 가구 3종 중 하나','🎫 가구 ★을 올리는 강화권 2장','🏅 메달 20개 (상점에서 외관·효과)','🎀 멋진 가구 3종 중 하나','🦋 가게 둘레에 나비가 날아요 (영구)'];
const N7B1=['bean_p','d_lolli','tank'],N7B2=['st_sofa','carousel','fountain'];
/* 🗓️ 12/8 첫날 점검: 새로 연 가게(n7.o=2)는 2일째 = 🎁 가구 상자, 3일째 = 🗺️ 동네 자리 ('내일' 선물이 눈에 보이게). 이미 받는 중인 가게는 예전 순서 그대로 */
const n7O2=N=>!!N&&N.o===2,n7Kd=(N,d)=>n7O2(N)?(d===2?3:d===3?2:d):d;
const N7x=N=>n7O2(N)?[N7[0],N7[2],N7[1],...N7.slice(3)]:N7,N7Tx=N=>n7O2(N)?[N7T[0],N7T[2],N7T[1],...N7T.slice(3)]:N7T;
const n7PkOpen=N=>!!N&&N.g>=(n7O2(N)?3:2)&&!N.pk;
const n7=()=>{if(!save.n7&&save.name&&save.f1done&&save.d0&&dayKey()-save.d0<=2)save.n7={g:1,last:save.d0,t:Date.now()};return save.n7||null};
const n7Can=()=>{const N=n7();return!!N&&N.g<7&&dayKey()>N.last};
function n7Board(hl){const N=n7()||{g:1};return'<div class="n7b">'+N7x(N).map((x,i)=>{const d=i+1,done=d<=N.g&&!(hl&&d===hl),cur=hl===d,nx=!hl&&d===N.g+1;return'<div class="n7t'+(done?' n7k':cur?' n7c':nx?' n7n':'')+'"><b>'+(done?'✅':x.e)+'</b><span>'+d+'일</span><small>'+x.n+'</small>'+(nx?'<i>내일</i>':'')+'</div>'}).join('')+'</div>'}
function n7Line(){const N=n7();if(!N)return'';if(n7Can())return'<div class="evl" id="n7l" style="background:#fff0d8">🎁 <b>7일 선물 '+(N.g+1)+'일째</b> · 오늘 선물 받기 ›</div>';
 if(n7PkOpen(N))return'<div class="evl" id="n7l" style="background:#e9f6e2">🗺️ <b>동네에 우리 가게 자리 고르기</b> ›</div>';
 if(N.g<7)return'<div class="evl" id="n7l" style="background:#f3ecff">🎁 7일 선물 '+N.g+'/7 · 내일: '+N7Tx(N)[N.g]+'</div>';return''}
function n7Card(){if(!n7Can())return false;const N=n7(),d=N.g+1;
 bzShow('🎁','새 가게 7일 선물 · '+d+'일째!','<div style="text-align:center">'+n7Board(d)+'<p style="margin:10px 0 0;font-size:18px">오늘 선물: <b style="color:#e8642a">'+N7Tx(N)[d-1]+'</b></p>'+(d<7?'<p class="ht" style="margin:6px 0 0">내일은 '+N7Tx(N)[d]+'</p>':'<p class="ht" style="margin:6px 0 0">마지막 선물이에요! 7일 동안 고마워요 💛</p>')+'</div>','🎁 받기',()=>n7Claim(d));return true}
function n7Claim(d0){const N=n7();if(!N||N.g+1!==d0||!n7Can())return;N.g=d0;N.last=dayKey();store();snd('fanfare');if(window.JUICE)JUICE.confetti(d0===7?150:90);renderHome();const d=n7Kd(N,d0);
 if(d===2){bzShow('🗺️','동네에 우리 가게 자리를 골라요','<p style="text-align:center;margin:0">동네 지도에서 <b style="color:#e8a020">반짝이는 빈 칸</b>을 누르면<br>그 자리에 우리 가게가 생겨요<br><small style="opacity:.8">골목은 무료 · 옆집 이웃도 구경해 봐요</small></p>','🗺️ 지도 열기',n7Pick,'나중에',popNext);return}
 if(d===3||d===6){n7Box(d===3?N7B1:N7B2,d===3?'🎁 가구 상자!':'🎀 큰 가구 상자!');return}
 if(d===4){save.tix=(save.tix|0)+2;store();bzShow('🎫','강화권 2장!','<p style="text-align:center;margin:0">꾸미기에서 가구를 고르고 <b>★ 올리기</b>를 누르면<br>코인 없이 한 단계 올라가요 (가게 매력 ↑)</p>','🎨 꾸미기',()=>openDeco('home'),'좋아요',popNext);return}
 if(d===5){if(window.MEDAL&&MEDAL.add)MEDAL.add(20);bzShow('🏅','메달 20개!','<p style="text-align:center;margin:0">메달은 <b>🛍️ 상점</b>에서<br>예쁜 외관·벽지·<b>✨ 주변 효과</b>를 사는 데 써요<br><small style="opacity:.8">🔥 챌린지와 꾸미기 순위로도 모여요</small></p>','🛍️ 상점 보기',()=>openShop(1),'좋아요',popNext);return}
 if(d===7){save.own.fx=save.own.fx||[0];if(!save.own.fx.includes(5))save.own.fx.push(5);if(!(save.eq.fx|0))save.eq.fx=5;store();try{syncShop()}catch(e){}if(window.SFX)SFX.pre(5);
  bzShow('🦋','팔랑 나비가 날아왔어요!','<p style="text-align:center;margin:0">이제 우리 가게 둘레에 <b>나비</b>가 날아요<br>동네 지도에서 이웃들도 볼 수 있어요<br><small style="opacity:.8">🛍️ 상점 › 메달 상점에서 다른 효과로 바꿀 수 있어요</small></p>','🗺️ 동네에서 보기',()=>{stFocus=myLot()?{tw:myTown(),l:myLot()}:null;openStreet()},'좋아요',popNext);return}
 popNext()}
function n7Box(L,title){const it=L.map(k=>IS.CK(k));f1Pick(title,'우리 가게에 둘 가구를 <b>하나</b> 골라요',it.map(f=>({img:'img/fu/'+f.k+'.webp?v=1',n:f.n})),i=>{const k=L[i];save.inv[k]=(save.inv[k]|0)+1;store();toast('📦 '+it[i].n+' — 보관함에 넣었어요');
  bzShow('📦',it[i].n+'!','<p style="text-align:center;margin:0">지금 가게에 놓아 볼까요?<br><small style="opacity:.8">꾸미기 › 📦 내 가구에도 있어요</small></p>','🎨 바로 놓기',()=>{openDeco('home');dpick=k;dsel=null;renderDeco()},'나중에',popNext)})}
/* 🗺️ 2일째: 동네 지도 고르기 모드 — 골목 빈 칸이 반짝, 누르면 무료로 옮겨요(stMove) */
let stPk7=false;
function n7Pick(){if(!window.NET||NET.off||!NET.lotMove){toast('📶 인터넷이 연결되면 동네 자리를 고를 수 있어요 · 첫 화면에서 다시 할 수 있어요');return}stPk7=true;const ml=myLot();stFocus=ml?{tw:myTown(),l:ml}:null;openStreet('alley');toast('✨ 반짝이는 빈 칸을 눌러 자리를 골라요')}
function n7Picked(){const N=save.n7;if(!stPk7&&!(N&&n7PkOpen(N)))return;stPk7=false;if(N&&!N.pk){N.pk=1;store();setTimeout(()=>{snd('fanfare');if(window.JUICE)JUICE.confetti(120);bzShow('🏡','여기가 우리 가게 자리예요!','<p style="text-align:center;margin:0">이웃 가게를 눌러 <b>구경</b>하고 💖 좋아요를 남겨 봐요<br><small style="opacity:.8">이웃도 우리 가게를 구경하러 와요</small></p>','좋아요!')},600)}}
/* 💡 12/6 가게 코치 (사용자 '초보가 틀 2개만 열어 놓고 몇 주를 했대 · 막히는 게 뭔지 알려 주는 안내 · 필요 없음 하면 안 나오게'):
   막힌 곳을 계산해서(장부와 같은 BIZ.rates) 할 수 있는 것부터 알려 줘요. 첫 화면 카드는 하루 2번까지 · '나중에' = 내일 · '필요 없어요' = 그 안내는 다시 안 띄움 · 설정에서 끄기.
   save.coach = {off, no:{k:1}, lt:{k:날}, d:오늘, n:오늘 띄운 수} */
const CO=()=>{let c=save.coach;if(!c||typeof c!=='object')c=save.coach={};if(!c.no)c.no={};if(!c.lt)c.lt={};return c};
function coGain(mut){try{const ctx=bctx(),r0=BIZ.rates(save,ctx).net,c=JSON.parse(JSON.stringify(Object.assign({},save,{fur:[],fur2:[],fur3:[],fur4:[]})));mut(c);return Math.round(BIZ.rates(c,ctx).net-r0)}catch(e){return 0}}
function coachTips(){if(!save.name)return[];const T=[],co=+save.coins||0,r=BIZ.rates(save,bctx()),mold=2+((save.up&&save.up.mold)|0);
 const stTip=(k,why)=>{const S=BIZ.STAFF.find(x=>x.k===k),c=BIZ.hireCost(save,k),lv=BIZ.lvOf(save,k);if(c==null||!BIZ.canHire(save,k)||lv>=BIZ.capOf(save,k))return;
  const g=coGain(x=>{BIZ.st(x)[k]=lv+1;if(x.su)delete x.su[k]});if(g<=0)return;
  T.push({k:'st_'+k,pri:1,can:co>=c,c,e:S.e,t:S.n+' 레벨을 올릴 때예요',b:why+'<br>'+S.e+' <b>'+S.n+' Lv '+lv+' → '+(lv+1)+'</b> (🪙 '+fmt(c)+')<br>가게 시간 수입 <b style="color:#2f9a3a">+'+fmt(g)+'원/시간</b>',w:'💼 경영 › 👥 직원',go:f=>{openUp(f||'home',0);toast('👉 '+S.e+' '+S.n+' 카드를 눌러 올려요')}})};
 if(r.neck==='bake'||r.neck==='both')stTip('bake','손님은 시간당 <b style="white-space:nowrap">'+n1(r.arrive)+'명</b> 오는데 굽기가 <b style="white-space:nowrap">'+n1(r.bake)+'명분</b>이라 밀려요.');
 else if(r.neck==='serve')stTip('serve','손님은 시간당 <b style="white-space:nowrap">'+n1(r.arrive)+'명</b> 오는데 계산이 <b style="white-space:nowrap">'+n1(r.serve)+'명분</b>이라 밀려요.');
 else stTip('promo','굽기·계산은 넉넉한데 손님이 시간당 <b style="white-space:nowrap">'+n1(r.arrive)+'명</b>밖에 안 와요.');
 const mc=B.upCost(save,'mold');if(mc!=null)T.push({k:'mold',pri:mold<=3?0:2,can:co>=mc,c:mc,e:'🔥',t:'틀을 늘릴 때예요',b:'지금 붕어빵 틀이 <b>'+mold+'개</b>뿐이에요.<br>틀 늘리기(🪙 '+fmt(mc)+')를 하면 🙋 도와주기에서<br>한 번에 <b>'+(mold+1)+'개</b>씩 구울 수 있어요.',w:'💼 경영 › 🔥 굽기',go:f=>{openUp(f||'home',2);toast('👉 🔥 틀 늘리기 카드를 눌러요')}});
 const fc=B.upCost(save,'fl');if(fc!=null){const m=R.menu[save.nf],g=coGain(x=>{x.nf=(x.nf|0)+1;x.nfUse=x.nf});T.push({k:'fl',pri:save.nf<=2?1:3,can:co>=fc,c:fc,e:m.e,t:'새 맛을 배울 때예요',b:'지금 팔 수 있는 맛이 <b>'+save.nf+'가지</b>예요.<br>'+m.e+' <b>'+m.n+'</b>(한 개 '+fmt(m.p)+'원)을 배우면(🪙 '+fmt(fc)+')<br>손님 한 명이 더 많이 사 가요'+(g>0?' · 가게 시간 수입 <b style="color:#2f9a3a">+'+fmt(g)+'원/시간</b>':''),w:'💼 경영 › 🔥 굽기',go:f=>{openUp(f||'home',2);toast('👉 🆕 새 메뉴 카드를 눌러요')}})}
 if(!BIZ.cafeOn(save)&&(save.days|0)>=2)T.push({k:'cafe',pri:4,can:co>=BIZ.MACHINE*1.5,c:BIZ.MACHINE,e:'☕',t:'카페를 열 때예요',b:'커피 머신(🪙 '+fmt(BIZ.MACHINE)+')을 들이면<br>손님이 <b>10%</b> 더 오고 음료도 같이 팔려요.',w:'💼 경영 › ☕ 카페',go:f=>{openUp(f||'home',3);toast('👉 ☕ 카페 열기를 눌러요')}});
 return T.sort((a,b)=>(b.can-a.can)||a.pri-b.pri)}
function coBubble(x){const m=save.mgr,img=m&&m.k?'<img src="img/mg_'+m.k+Math.min(3,m.lv|0)+'.webp" alt="" style="height:86px;flex:none">':'<div style="font-size:54px;flex:none">🐣</div>';
 return'<div style="display:flex;gap:8px;align-items:flex-end">'+img+'<div style="flex:1;background:#fff;border:3px solid #e7c89a;border-radius:16px;padding:9px 11px;font-size:16px;line-height:1.5;text-align:left">'+x.b+'</div></div><p class="ht" style="margin:8px 0 2px;text-align:center">'+x.w+'</p><p style="text-align:center;margin:4px 0 0"><button id="cono" style="background:none;border:0;box-shadow:none;color:inherit;opacity:.8;font-size:14px;text-decoration:underline;height:auto;padding:4px;width:auto">필요 없어요 (이 안내 다시 안 보기)</button></p>'}
function coachCard(){const C=CO();if(C.off||!save.name||!(save.f1done||!save.d0))return false;const d=dayKey();if(C.d!==d){C.d=d;C.n=0;C.sh={}}if((C.n|0)>=2)return false;
 const x=coachTips().find(t=>t.can&&!C.no[t.k]&&!((C.lt[t.k]|0)>d)&&!(C.sh&&C.sh[t.k]));if(!x)return false;
 C.n=(C.n|0)+1;(C.sh=C.sh||{})[x.k]=1;store();
 bzShow('💡',x.t,coBubble(x),'바로 가기',()=>x.go(),'나중에',()=>{CO().lt[x.k]=dayKey()+1;store();popNext()});
 const b=$('cono');if(b)b.onclick=e=>{e.stopPropagation();CO().no[x.k]=1;store();bzHide();toast('💡 이 안내는 다시 안 띄울게요 · 장부(📒)에서는 계속 볼 수 있어요');popNext()};return true}
/* 📒 장부: 지금 할 일 TOP 3 (끄거나 '필요 없어요' 한 것도 여기선 보여요) */
function coachLed(){const T=coachTips().slice(0,3);if(!T.length)return'<div class="tip" style="margin-top:4px">💡 지금은 막힌 곳이 없어요 · 잘하고 있어요!</div>';
 return'<div class="sum" style="text-align:left;margin-top:6px"><b>💡 지금 할 일</b>'+T.map((x,i)=>'<div class="coL" data-co="'+i+'" style="display:flex;align-items:center;gap:6px;margin-top:6px;cursor:pointer"><span style="font-size:22px">'+x.e+'</span><span style="flex:1;font-size:15px">'+x.t+'<br><small style="opacity:.75">'+(x.can?'🪙 '+fmt(x.c)+' · 지금 살 수 있어요':'🪙 '+fmt(x.c)+' 모으면 돼요 (지금 '+fmt(+save.coins||0)+')')+'</small></span><b style="color:#e8642a">›</b></div>').join('')+'</div>'}
/* 12/6 새 가게는 7일 선물을 맨 먼저 (가장 중요한 '다시 올 이유') · 💡 코치는 맨 마지막 */
/* 12/24 처음 온 사람으로 4일을 해 보니 4일째에 창이 7번 연달아 떴어요 (7일 선물 '4일째' 바로 뒤에 출석 '1일째'까지) → 7일 선물을 받는 첫 주에는
   출석은 창 없이 같이 받고(금액·연속 규칙은 그대로, 3일·7일 보너스 날만 창), 오늘의 사건은 알림 줄에만 보여요 */
const n7On=()=>{const N=save.n7;return!!N&&(N.g<7||N.last===dayKey())};
function attQuiet(){if(!attCan())return false;if(attNext().ms)return attCard();const r=attClaim();if(r){toast('📅 오늘 출석 '+attTxt(r)+'도 같이 받았어요');renderHome();bizBtn()}return false}
/* 📲 12/24 웹으로 온 사람은 창을 닫으면 돌아올 길(아이콘)이 없었어요 (설치 안내는 3일째부터만) → 첫날을 마칠 때 한 번만 물어봐요. 지금 기록이 그대로 이어지는 방법만 (INSTALL.back) */
function backCard(){let k='';try{k=localStorage.getItem('bpBack')||''}catch(e){}if(k||!save.f1done||!f1Day()||!INSTALL.back())return false;try{localStorage.setItem('bpBack','1')}catch(e){}
 bzShow('📲','홈 화면에 둘까요?','<div style="text-align:center"><img src="img/icon-192.png" alt="" style="width:78px;height:78px;border-radius:20px;display:block;margin:2px auto 6px;box-shadow:0 4px 12px rgba(0,0,0,.25)"><small style="display:block;font-size:14px;margin-bottom:10px">붕어빵 가게</small><p style="margin:0;font-size:17px;line-height:1.55">손님이 다녀갔을 때<br><b>한 번에</b> 열 수 있어요</p><p class="ht" style="margin:8px 0 0;text-align:center">지금 가게가 그대로 이어져요</p></div>','📲 홈 화면에 두기',()=>{fun('v0');try{localStorage.setItem('bpAppAsk','1')}catch(e){}INSTALL.openBack();attAuto(0)},'괜찮아요',()=>attAuto(0));return true}
/* 💡 코치 창은 이번에 켠 뒤 선물·손님·출석 창이 하나도 안 떴을 때만 (장부 📒에서는 늘 보여요) */let popN=0;const pop1=v=>{if(v)popN++;return v};
/* 🎆 12/30 새해 선물: 떡국 상 하나 (1/1 ~ 1/10, 새 가게도 첫날이 지나면 받아요 · 코인·수입 없음) */
const nyDue=()=>!!save.name&&!save.ny27&&!f1Day()&&!!window.NY&&NY.gift();
function nyCard(){if(!nyDue())return false;save.ny27=1;save.inv.ny_table=(save.inv.ny_table|0)+1;store();snd('fanfare');if(window.JUICE)JUICE.confetti(140);
 bzShow('🎆','새해 복 많이 받으세요!','<div style="text-align:center"><img src="img/fu/ny_table.webp" alt="" style="width:180px;max-width:60%"><p style="margin:6px 0 0"><b>새해 떡국 상</b>을 선물로 드려요<br>올해도 우리 가게 잘 부탁해요!</p></div>','🎨 바로 놓기',()=>{openDeco('home');dpick='ny_table';dsel=null;renderDeco()},'보관함에 두기',popNext);return true}
/* 켜 둔 채로 새해가 되면 */let nyT=Date.now();function nyTick(){const n=Date.now(),z=window.NY&&NY.Z;if(z&&nyT<z&&n>=z&&n<z+6e4){snd('fanfare');if(window.JUICE)JUICE.confetti(200);setTimeout(()=>{if(scr==='home'&&!f1Busy()&&![...document.querySelectorAll('.ov')].some(o=>o.id!=='hm'&&getComputedStyle(o).display!=='none')&&pop1(nyCard()))return;toast('🎆 2027년이에요! 새해 복 많이 받으세요!')},3500)}nyT=n}
const popAny=()=>pop1(nyCard()||vgCard()||n7Card()||cbCard()||grCard()||c50Card()||(!f1Day()&&((advCan()&&advCard())||(n7On()?attQuiet():attCard())||(popN<1&&coachCard())))||backCard());
const popNext=()=>setTimeout(()=>{if(scr==='home'&&$('bz').style.display!=='block'&&!f1Busy()&&![...document.querySelectorAll('.ov')].some(o=>o.id!=='hm'&&o.style.display==='block'))popAny()},700);
/* ---------- 📅 오늘의 사건 ---------- */
const grpTxt=g=>!g?'':g.ok?'<div class="sum" style="background:#d8f5dc"><b>🚌 단체 주문 완료!</b> +'+fmt(g.rw)+'🪙 · ⭐ 평점 +0.2</div>':'<div class="sum">🚌 단체 주문 '+g.got+' / '+g.need+'명 · '+hm(Math.max(0,(save.ev.until-Date.now())/3600e3))+' 남았어요</div>';
const EVT={group:['🚌','단체 주문이 들어왔어요!',c=>'근처 회사에서 붕어빵 단체 주문! <b>3시간 안에</b> 🙋 도와주기(붕어빵·음료)로 <b>손님 '+BIZ.GRP_NEED+'명</b>을 대접하면 <b>+'+fmt(c.grp)+'🪙</b> · ⭐ +0.2<br><small>못 하면 평점 −0.3</small>','🚌 받을게요!','다음에요'],
 rival:['🏪','옆에 경쟁 가게가 생겼어요',c=>'오늘 하루 어떻게 할까요?<br>🏷️ <b>할인 행사</b>: 손님 +25% · 값 −15% <small>(알바가 밀리면 손해일 수도)</small><br>💪 <b>버티기</b>: 손님 −15%','🏷️ 할인 행사','💪 버티기'],
 influ:['📸','유명 먹방 유튜버가 왔어요!',c=>'🎁 <b>공짜로 드리기</b>: −'+fmt(c.free)+'🪙 · ⭐ 평점 +0.25 · <b>내일 손님 +15%</b><br>🪙 <b>정가 받기</b>: +'+fmt(c.paid)+'🪙','🎁 공짜로 드리기','🪙 정가 받기'],
 rain:['🌧️','오늘은 비가 와요',c=>'비 오는 날은 손님이 <b>−20%</b>예요.<br>☂️ <b>우산 빌려주기</b>(−'+fmt(c.umb)+'🪙)를 하면 손님이 그대로 와요','☂️ 우산 빌려주기','그냥 둘게요'],
 fest:['🎉','동네 축제가 열려요!',c=>'🎪 <b>축제에 노점 내기</b>: −'+fmt(c.fest)+'🪙 · 오늘 손님 <b>+35%</b> <small>(알바가 밀리면 손님이 늘어도 못 받아요)</small>','🎪 노점 내기','오늘은 쉬기']};
let evShown=false;
function evCard(){const e=save.ev;if(!e||e.dk!==BIZ.dayKey(Date.now())||e.ch!==-1||!EVT[e.k])return false;const T=EVT[e.k],c=BIZ.evCost(save,bctx());
 const go=i=>{const r=BIZ.evChoose(save,i,Date.now(),bctx());if(!r)return;if(r.err){toast(r.err);snd('no');setTimeout(evCard,300);return}store();snd(i===0?'win':'tap');toast(r.msg);renderHome()};
 bzShow(T[0],T[1],'<p style="margin:0;line-height:1.6">'+T[2](c)+'</p><p class="ht" style="margin:6px 0 0">📅 오늘의 사건 · 하루에 하나</p>',T[3],()=>go(0),T[4],()=>go(1));return true}
function evLine(){const e=save.ev,dk=BIZ.dayKey(Date.now());if(!e||e.dk!==dk||!EVT[e.k])return'';const T=EVT[e.k];
 if(e.ch===-1)return'<div class="evl" id="evl">'+T[0]+' 오늘: '+T[1]+' <b>› 고르기</b></div>';
 if(e.k==='group'&&e.ch===0){if(e.res==='ok')return'<div class="evl ok">🚌 단체 주문 완료! ✅</div>';if(e.res==='fail')return'<div class="evl">🚌 단체 주문 실패 😢</div>';return'<div class="evl">🚌 단체 주문 '+(e.got|0)+'/'+e.need+'명 · '+hm(Math.max(0,(e.until-Date.now())/3600e3))+' 남음 · 🙋 도와주기!</div>'}
 return e.msg?'<div class="evl">'+T[0]+' '+e.msg+'</div>':''}
/* 🎁 11/22 친구 초대 보상 (사용자 결정 '보통'): 초대받은 친구가 3일(서로 다른 날) 가게를 열면
   친구 🪙2만 + 🎫1 · 초대한 사람 친구마다 순이익 3시간치(1만~30만) + 🏅5, 평생 최대 10명 */
const IVMAX=10,invGift=()=>Math.max(10000,Math.min(300000,r1k(attHr()*3)));
function invStart(){let o=null;try{o=JSON.parse(localStorage.getItem('bpInv')||'null')}catch(e){}if(!o||!o.u||save.iv)return;try{localStorage.removeItem('bpInv')}catch(e){}if(Date.now()-(Number(o.t)||0)>14*864e5)return;save.iv={u:String(o.u).slice(0,128),n:1,l:dayKey()}}
let ivBusy=false,ivAt=0;
function invTick(){const v=save.iv;if(v&&!v.ok){const d=dayKey();if(d>v.l){v.n=(v.n|0)+1;v.l=d;store()}
  if(v.n>=3&&!ivBusy){ivBusy=true;whenNet(N=>{if(N.uid===v.u){v.ok=-1;store();ivBusy=false;return}
   N.invDone(v.u).then(()=>{ivBusy=false;if(save.iv!==v||v.ok)return;v.ok=1;save.coins+=20000;save.tix=(save.tix|0)+1;store();bizBtn();snd('fanfare');if(window.JUICE)JUICE.confetti(90);toast('🎁 친구 초대 선물! 🪙20,000 · 🎫 강화권 1장 · 초대해 준 친구에게도 선물이 가요')}).catch(()=>{ivBusy=false})},()=>{ivBusy=false})}}
 invCheck(false)}
function invCheck(force,then){const R=save.ivR||[];if(!save.name||R.length>=IVMAX){then&&then();return}const d=dayKey();if(force?Date.now()-ivAt<600000:(save.ivc===d||Date.now()-ivAt<60000)){then&&then();return}ivAt=Date.now();
 whenNet(N=>N.invList().then(ids=>{save.ivc=d;const R2=save.ivR||(save.ivR=[]);let got=0,c=0;for(const id of ids){if(R2.length>=IVMAX)break;if(R2.includes(id))continue;R2.push(id);c+=invGift();got++}
  if(got){save.coins+=c;if(window.MEDAL&&MEDAL.add)MEDAL.add(5*got);store();bizBtn();snd('fanfare');if(window.JUICE)JUICE.confetti(120);toast('💌 초대한 친구 '+got+'명이 가게를 열었어요! 🪙'+fmt(c)+' · 🏅'+(5*got)+' ('+R2.length+'/'+IVMAX+')')}store();then&&then()}).catch(()=>{then&&then()}),()=>{ivAt=0;then&&then()})}
window.addEventListener('net-ready',()=>{if(save.name){ivAt=0;invTick()}});
function renderHome(){setTimeout(hmLay,0);rcpBtn();unlockUI();starDot();noteBadge();noteCheck();if(save.name){dayTick();invTick();const ne=BIZ.evNew(save,Date.now());if(ne){/* 🌧️ 사건은 오늘 날씨가 비·눈일 때만 (맑은 날엔 다른 사건) */if(ne.k==='rain'&&!/🌧/.test(todayWx().wea.e||''))ne.k=['influ','fest','rival'][ne.dk%3];store()}}const lv=shopLv();goals=goalsFor(dayKey(),lv);const w=todayWx(),gd=gdone();
 $('hg').innerHTML='<div class="ghd"><b>📋 오늘 목표 <small style="font-weight:400;opacity:.7">⭐</small></b><span>'+w.wea.e+(w.ev?' '+R.ev[w.ev].e+' '+R.ev[w.ev].n:' '+w.wea.n)+'</span></div><div class="gl3">'+goals.map((g,i)=>{const q=gShort(g);return'<div class="'+(gd.done[i]?'ok':'')+'"><b>'+(gd.done[i]?'✅':q.e)+'</b>'+q.t+'</div>'}).join('')+'</div>'+hnWrap([safeLine(),ltLine(),n7Can()?n7Line():'',vgLine(),n7Can()?'':n7Line(),evLine(),mgLine(),advLine(),(save.name&&att().n?attLine():'')]);{const sf=$('sfl');if(sf)sf.onclick=()=>{snd('tap');safeTap()}}{const ll=$('ltl');if(ll)ll.onclick=ltGo}{const vl=$('vgl');if(vl)vl.onclick=()=>{snd('tap');vgTap()}}{const nl=$('n7l');if(nl)nl.onclick=()=>{snd('tap');if(n7Card())return;const N=n7();if(N&&n7PkOpen(N)){n7Pick();return}toast('🎁 내일 또 와요! '+(N?N7Tx(N)[N.g]||'':''))}}{const x=$('hnx');if(x)x.onclick=e=>{e.stopPropagation();snd('tap');hnI++;hnShow()}}{const ml=$('mgl');if(ml)ml.onclick=()=>{snd('tap');mgCard()}}mgBtn();{const el=$('evl');if(el)el.onclick=()=>{snd('tap');evCard()}}{const vl=$('avl');if(vl)vl.onclick=()=>{snd('tap');advCard()}}{const al=$('atl');if(al)al.onclick=()=>{snd('tap');if(!attCard())toast('📅 오늘 선물은 받았어요 · 내일 또 와요!')}}
 {const h=hbNow(),left=Math.max(0,HB1-h.n);$('h1').innerHTML='<span class="bl">🙋 도와주기</span><small style="display:block;font-size:12px;opacity:.75;margin-top:-2px">'+(gmOK()&&gmDue(gmV())?'🎁 손수레에 '+PALN[gmV().pi|0]+'가 왔어요':left?'🎁 보너스 '+left+'/'+HB1+'판':h.n<HB2?'오늘은 50% (내일 100%)':'오늘은 20% (내일 100%)')+'</small>'}bizBtn();dayBtn();gfHome()}
/* 🔐 12/26 기록 지키기 알림 줄: 폰 저장 실패 > 서버 저장 실패 > 로그인 안 함 (둘째 날 뒤부터, 앱 옛 버전엔 없음) */
function safeLine(){if(!save.name)return'';const n=window.SAFESET&&SAFESET.bad?'full':window.CLOUD&&CLOUD.notice?CLOUD.notice():'';if(!n)return'';
 return'<div class="evl" id="sfl" style="background:'+(n==='login'?'#d9f0ff':'#ffd2c8')+'">'+(n==='full'?'⚠️ <b>폰 저장 공간이 꽉 차서 저장이 안 돼요</b> ›':n==='fail'?'⚠️ <b>서버에 저장이 안 되고 있어요</b> · 다시 저장 ›':'🔐 기록이 <b>이 폰에만</b> 있어요 · 지키기 ›')+'</div>'}
function safeTap(){const n=window.SAFESET&&SAFESET.bad?'full':window.CLOUD&&CLOUD.notice?CLOUD.notice():'';
 if(n==='full')bzShow('⚠️','저장이 안 되고 있어요','<p style="margin:0">폰 저장 공간이 꽉 차서 지금 하는 기록이 남지 않아요. <b>게임을 끄지 말고</b> 사진·앱을 조금 지운 뒤 아래 단추를 눌러 주세요.</p>','💾 다시 저장',()=>{store();toast(SAFESET.bad?'아직 저장이 안 돼요. 공간을 조금 더 비워 주세요':'💾 저장했어요!');renderHome()});
 else if(n==='fail'){toast('☁️ 저장하는 중…');CLOUD.save().then(ok=>{toast(ok?'☁️ 서버에 저장했어요!':'아직 저장이 안 돼요. 기록은 이 폰에 그대로 있어요');renderHome()})}
 else if(n==='login')CLOUD.ask()}
const safeRe=()=>{if(scr==='home'&&!paused)renderHome()};let safeB=0;addEventListener('save-bad',()=>{if(safeB)return;safeB=1;setTimeout(()=>{safeRe();if(scr==='home')safeTap()},600)});addEventListener('cloud-notice',safeRe);
/* 💌 1/2 붕어빵 편지 (letter.html): 이웃 메뉴의 단추 + 알림 줄. 편지함이 없으면 한 번 들어가 볼 때까지만 알려 주고, 있으면 새 붕어빵이 왔을 때만 (10분에 한 번 세기). 2/14에 저절로 사라져요 */
const ltV=()=>{try{const v=JSON.parse(localStorage.getItem('bpLetter')||'null');return v&&typeof v==='object'?v:null}catch(e){return null}};let ltN=0,ltT=0;
const LTO=Date.UTC(2027,1,6,22),LTE=Date.UTC(2027,1,14),ltOK=()=>Date.now()<LTE||!!(ltV()||{}).b;
function ltLine(){if(!save.name||!ltOK()||(save.days|0)<1)return'';const v=ltV();if(!v||!v.b){return save.ltS?'':'<div class="evl" id="ltl" style="background:#ffe3ea">💌 친구가 쓴 <b>새해 편지</b>, 설날에 열어 봐요 ›</div>'}
 if(Date.now()-ltT>6e5&&!window.BPTEST){ltT=Date.now();import('./ltnet.js?v=2').then(async M=>{let n=0;for(const b of [v.b,...(Array.isArray(v.gs)?v.gs:[])])n+=await M.count(b);return n}).then(n=>{const a=Math.max(0,n-(v.ct|0));if(a!==ltN){ltN=a;if(scr==='home'&&!paused)renderHome()}}).catch(()=>{})}
 if(Date.now()>=LTO&&!(v.op&&v.op.length)&&(ltN||v.ct))return'<div class="evl" id="ltl" style="background:#ffe3ea">💌 설날이에요! <b>붕어빵 편지</b>가 열렸어요 ›</div>';
 return ltN?'<div class="evl" id="ltl" style="background:#ffe3ea">💌 새 <b>붕어빵 편지 '+ltN+'통</b>이 왔어요 ›</div>':''}
const ltGo=()=>{snd('tap');save.ltS=1;store();location.href='letter.html'};$('nhl').onclick=e=>{e.stopPropagation();$('nhm').classList.remove('on');ltGo()};$('nhl').style.display=ltOK()?'':'none';
/* 🧹 12/3 알림 줄은 하나씩 (› 로 넘겨 보기) */
let hnI=0;function hnWrap(a){a=a.filter(Boolean);if(a.length<2)return a.join('');hnI%=a.length;return'<div class="hnw">'+a.map((h,i)=>'<div class="hnl" style="display:'+(i===hnI?'block':'none')+'">'+h+'</div>').join('')+'<button id="hnx">'+(hnI+1)+'/'+a.length+' ›</button></div>'}
function hnShow(){const L=[...document.querySelectorAll('#hg .hnl')];if(!L.length)return;hnI%=L.length;L.forEach((d,i)=>d.style.display=i===hnI?'block':'none');const x=$('hnx');if(x)x.textContent=(hnI+1)+'/'+L.length+' ›';setTimeout(hmLay,0)}
/* 🏘️ 동네 메뉴: 붕어빵 동네 · 가게 순위 · 내 가게 자랑 · 방명록 (원래 버튼은 숨겨 두고 그대로 눌러요) */
$('hgm').onclick=$('hgb').onclick=()=>{au();snd('tap');gmGo()};
$('nhd').onclick=e=>{e.stopPropagation();au();snd('tap');$('nhm').classList.toggle('on')};
$('nhm').querySelectorAll('[data-go]').forEach(b=>b.onclick=e=>{e.stopPropagation();$('nhm').classList.remove('on');const t=$(b.dataset.go);if(t)t.click()});
document.addEventListener('click',e=>{const m=$('nhm');if(m&&m.classList.contains('on')&&!m.contains(e.target)&&!$('nhd').contains(e.target))m.classList.remove('on')},true);
const nhdBadge=()=>{const b=$('nhd');if(!b)return;b.style.display=save.name&&scr==='home'?'block':'none';const h='📮 이웃'+(nNew?'<i>'+(nNew>=9?'9+':nNew)+'</i>':'');if(b.innerHTML!==h)b.innerHTML=h;const n=$('nhn');if(n){const h2='📮 방명록'+(nNew?'<i>새 글 '+(nNew>=9?'9+':nNew)+'</i>':'');if(n.innerHTML!==h2)n.innerHTML=h2}};
/* 🔥 12/19 무한 굽기 레벨 보상 코인: 챌린지에서 쌓아 둔 걸(bpQCoin) 가게에 들어오면 넣어요 (첫날 흐름 중엔 기다림) */
function qCoinTake(){if(!save.name||f1Busy())return;let c=0;try{c=parseInt(localStorage.getItem('bpQCoin'),10)||0;if(c>0)localStorage.removeItem('bpQCoin')}catch(e){}c=Math.max(0,Math.min(200000,c));if(!c)return;save.coins+=c;store();setTimeout(()=>toast('🔥 굽기 레벨 보상 🪙 '+fmt(c)+'이 가게에 들어왔어요!'),700)}
function toHome(){try{qCoinTake()}catch(e){}/* 선물 창 뒤에 꾸미기·상점·동네에 다녀오면 남은 선물 창(출석 등)을 이어서 */if(attShown)setTimeout(popNext,400);scr='home';$('nhm').classList.remove('on');s=null;paused=false;prev=null;tipMake();if(f1Busy()){renderHome();show('hm');if(!f1Res&&!f1Fx){f1Res=true;setTimeout(()=>{f1Res=false;if(scr!=='home'||!f1Busy()||f1Fx)return;if(!save.f1b&&!(save.days|0))f1Boss();else if(!save.f1s&&!(save.days|0))f1Skin();else if(!save.f1k&&!(save.days|0))f1Intro();else if(save.f1nm&&!save.f1k)f1Name();else if(!save.f1)f1Gift();else if(!save.f1g)f1Place();else if(save.f1nm)f1Name();else if(save.f1k&&!save.f1ph)f1Photo();else f1Next()},700)}return}if(tipLeft()&&!save.tipH){save.tipH=1;store();setTimeout(()=>{if(scr==='home')toast('🧹 손님들이 팁·접시를 남겼어요! 가게 바닥에서 톡톡 눌러 모아요')},900)}renderHome();show('hm');attAuto(0);evAuto(0);setTimeout(()=>{if(scr!=='home'||$('bz').style.display==='block')return;if(save.name&&(save.days|0)>=1&&!mgr().k&&!save.mgAsk&&!f1Busy()&&!f1Day()){save.mgAsk=1;store();mgPick();return}if(![...document.querySelectorAll('.ov')].some(o=>o.id!=='hm'&&getComputedStyle(o).display!=='none')&&nmNudge())return;decoWkReward()},2500)}
/* 오늘의 사건 카드: 다른 창(자리 비운 동안·새 소식·선물 등)이 다 닫힌 뒤 한 번 자동으로 */
function evAuto(n){if(evShown||!save.name||n>40||f1Busy()||f1Day()||n7On())return;setTimeout(()=>{if(evShown)return;if(attCan()||nyDue()){evAuto(n+1);return}const busy=[...document.querySelectorAll('.ov')].some(o=>o.id!=='hm'&&getComputedStyle(o).display!=='none');
 if(scr!=='home'||busy){evAuto(n+1);return}evShown=true;evCard()},n?1500:1200)}
/* ---------- 하루 ---------- */
/* 🧪 레시피 연구소 (js/recipe.js) */
const rcpBtn=()=>{const b=$('h6');if(!b)return;const r=save.name&&window.RCP?RCP.ensure(save):null;if(r&&RCP.daily&&!f1Busy()){const g=RCP.daily(save,dayKey(),save.d0);if(g){store();if(g>0)setTimeout(()=>toast('🎫 오늘의 무료 시식권 '+g+'장 → 3장이 됐어요! 🧪 레시피에서 써요'),1800)}}const h='🧪 레시피'+(r&&r.tk>0?'<i>🎫'+r.tk+'</i>':'');if(b.innerHTML!==h)b.innerHTML=h;nhdBadge()};
if(window.RCP)RCP.init({save:()=>save,store:()=>store(),toast:t=>toast(t),snd:k=>snd(k),confetti:n=>{if(window.JUICE)JUICE.confetti(n)},hide:()=>show('none'),home:()=>toHome()});
/* 🎫 12/9 사용자 VOC '도와주기 도중에 멈춰도 시식권이 생겨서 쌓을 수 있어요' → 그만두기로 끝낸 판은 손님 10명 이상 대접했을 때만 1장 */
let quitEarly=false;const TKQ=10;
const rcpTk=(served)=>{const q=quitEarly;quitEarly=false;if(q&&(served|0)<TKQ)return window.RCP&&save.name?'<div class="chips"><span class="chip">🎫 시식권은 손님 '+TKQ+'명 이상 대접하면 생겨요 (이번 판 '+(served|0)+'명)</span></div>':'';const t=window.RCP&&save.name?RCP.tick(save):null;if(!t)return'';return'<div class="chips"><span class="chip ok">'+(t.full?'🎫 시식권이 가득 찼어요 ('+t.tk+'/'+RCP.TK_MAX+') · 🧪 레시피에서 써요':'🎫 시식권 +1 ('+t.tk+'/'+RCP.TK_MAX+') · 🧪 레시피 연구소에서 써요')+'</span></div>'};
const run0=()=>({seed:(save.seed^Math.imul(save.days+1,2654435761))>>>0,day:shopLv(),up:Object.assign({},save.up,{deco:Math.min(.25,charmBonus())/.06}),fu:save.fu.slice(),nf:Math.min(save.nfUse,save.nf),coins:save.coins,lg:null,mode:'shop',rx:window.RCP?RCP.rx(save,Math.min(save.nfUse,save.nf)):null});
/* 📍 11/17 가게 자리(상권): 일주일 평균 순이익을 미리 계산해서 보여 줘요 */
function zWeek(k){const o=save.zn,cx_=bctx(),t0=Date.now();save.zn={k};let a=0;for(let h=0;h<168;h++)a+=BIZ.rates(save,Object.assign({},cx_,{noEv:1,ms:t0+h*3600e3})).net;save.zn=o;return a/168}
function zoneUI(r,card,act,inf){const z=BIZ.zoneOf(save),now=Date.now(),pk=BIZ.zPeak(z,now)&&z.A!==1&&z.k!=='mall'&&z.k!=='prime',base=zWeek('alley');
 let h='<div class="tip" style="margin-top:16px;font-size:16px">'+inf('📍','가게 자리 (상권)','동네 어디에 가게를 두느냐에 따라 손님 수와 <b>한 명이 쓰는 돈</b>이 달라져요.<br>• 🏫·🚉·🌳 은 <b>붐비는 시간</b>에 크게 벌어요 (자리 비운 동안 장사도 시간대별로 계산)<br>• 🛍️·👑 은 늘 조금씩 더 벌어요<br>• 📍 자리값 = 순이익의 몇 %. 손해 보는 시간엔 안 떼요<br>• 이사할 때 <b>권리금</b>을 내고, 옛 자리 권리금은 절반 돌려받아요<br>• 🙋 도와주기 수입에도 적용돼요 (판 시작 시각 기준)<br>가게가 클수록(알바가 바쁠수록) 손님 수보다 <b>값</b>이 중요해요.')+'<span style="margin-left:22px">📍 <b>가게 자리</b> · 🗺️ 동네 지도에서 빈 땅을 눌러도 돼요 · 지금 '+z.e+' '+z.n+(pk?' <span class="chip ok" style="font-size:13px">🔥 붐비는 시간!</span>':'')+'</span></div><div class="gr2">';
 BIZ.ZONES.forEach(q=>{const cur=q===z,w=zWeek(q.k),d=Math.round(w-base),pct=base>0?Math.round((w/base-1)*100):0;
  const st='<small style="display:block;line-height:1.35">'+q.d+'</small>'+(q.r?'📍 자리값 '+Math.round(q.r*100)+'%<br>':'')+'<b>'+(q.k==='alley'?'기준':(d>=0?'▲':'▼')+fmt(Math.abs(d))+'/시간'+(base>0?' ('+(pct>=0?'+':'')+pct+'%)':''))+'</b><small style="display:block">일주일 평균</small>';
  h+=card({e:q.e,n:q.n,st:st+(q.key&&!cur?'<small style="display:block">🔑 권리금 '+fmt(BIZ.zKey(save,q.k))+'</small>':''),hot:cur,btn:cur?'✅ 여기예요':'🗺️ 지도에서 고르기',can:1,done:cur,
   info:[q.e,q.n,q.d+'<br>평소: 값 ×'+q.bp+'<br>📍 자리값: 순이익의 '+Math.round(q.r*100)+'%<br>🔑 권리금: '+fmt(BIZ.zKey(save,q.k))+(q.kd?' (기본 '+fmt(q.key)+' 또는 하루 수입의 '+q.kd+'일치 중 큰 쪽)':'')+'<br><br>지금 가게로 일주일 평균 <b>'+fmt(Math.round(w))+'/시간</b> (골목 '+fmt(Math.round(base))+')<br>🗺️ 동네 지도에서 이 구역의 빈 땅을 눌러 이사해요'],
   fn:()=>{if(cur)return;snd('tap');openStreet(q.k)}})});
 return h+'</div>'}
let helpT=0;
function startDay(){quitEarly=false;au();fun('s3');helpT=Date.now();try{if(window.ADS&&ADS.warm)ADS.warm()}catch(e){}if(!goals.length)goals=goalsFor(dayKey(),shopLv());run=run0();s=B.newDay(run);{const w=todayWx();s.wea=w.wea;s.ev=w.ev}ui=A.newUi();A.use(s,run,ui);scr='game';paused=false;acc=0;last=0;show('none')}
/* 결과 맨 위: 받은 코인을 크게 + 세금·보너스 칩 */
function resTop(gain,net,tax,hm){return'<div class="rbig">'+(net>=0?'🪙 +'+fmt(gain):'📉 0')+'<small>'+(net<0?'재료비가 더 들었지만 손해는 없던 걸로!':'벌이 '+fmt(net)+(tax?' · 🏛️ 세금 −'+fmt(tax):''))+'</small></div><div class="chips"><span class="chip'+(hm<1?' red':' ok')+'">'+(hm<1?'🎁 오늘 보너스 끝 · '+Math.round(hm*100)+'%만 받아요 (내일 100%)':'🎁 보너스 '+Math.max(0,HB1-hbNow().n)+'/'+HB1+'판 남음')+'</span></div>'}
/* 목표 짧게: 아이콘 + 두세 단어 */
function gShort(g){const n=g.n,k=g.p.k;return{perf:{e:'✨',t:'PERFECT '+n},serve:{e:'🐾',t:'손님 '+n+'명'},combo:{e:'🔥',t:'콤보 '+n},noburn:{e:'😵',t:'안 태우기'},nolose:{e:'😊',t:'놓침 '+n+'명 이하'},net:{e:'💰',t:'수익 '+(n>=10000?Math.round(n/1000)/10+'만':fmt(n))}}[k]||{e:'📋',t:g.p.t(n)}}
/* 🎁 도와주기 하루 보너스: 처음 20판 100% · 21~30판 50% · 31판부터 20% (매일 초기화. 폰 시계를 뒤로 돌려도 다시 채워지지 않아요) */
const HB1=20,HB2=30;
function hbNow(){const d=BIZ.dayKey(Date.now());if(!save.hb||typeof save.hb!=='object')save.hb={d,n:0};if(d>save.hb.d)save.hb={d,n:0};return save.hb}
const hbMul=n=>n<HB1?1:n<HB2?.5:.2;
function hbUse(){const h=hbNow(),m=hbMul(h.n);h.n++;return m}
function hbTxt(m){const h=hbNow(),left=Math.max(0,HB1-h.n);return m<1?'🎁 오늘 보너스 판을 다 써서 <b>'+Math.round(m*100)+'%</b>만 받아요 · 내일 다시 100%!':'🎁 오늘 보너스 판 <b>'+left+'/'+HB1+'</b> 남았어요'+(left?'':' · 다음 판부터 50%')}
const zhChip=zh=>zh.m===1?'':'<div class="chips"><span class="chip'+(zh.pk?' ok':'')+'">'+zh.z.e+' '+zh.z.n+(zh.pk?' 붐비는 시간':'')+' ×'+zh.m.toFixed(2)+' (자리값 '+Math.round(zh.z.r*100)+'% 뺌)</span></div>';
function finishDay(){const res=B.dayResult(s,run),gd=gdone(),lv=run.day;const gl=goals.map((g,i)=>({g,ok:g.p.ok(res,g.n),was:gd.done[i]}));let star=0,bonus=0;const g0=grade();
 gl.forEach((x,i)=>{if(x.ok&&!x.was){gd.done[i]=1;star++}});const got=gd.done.filter(Boolean).length;if(got===3&&!gd.all){gd.all=1;bonus=500+lv*250}
 const hm=res.net>0?hbUse():hbMul(hbNow().n),tax=Math.round(Math.max(0,res.net)*BIZ.TAX),zh=BIZ.zHelp(save,helpT||Date.now()),gain=Math.round((Math.max(0,res.net)-tax)*hm*(1+skBuf().h)*(1+mgB('shop'))*zh.m)+bonus;save.coins+=gain;BIZ.ledger(save,Date.now()).help+=gain;save.stars+=star;save.served+=res.served;mgCount(res.served,res.perf|0,0);save.days++;save.avg=save.avg?Math.round(save.avg*.7+res.net*.3):Math.max(0,res.net);
 save.bestNet=Math.max(save.bestNet,res.net);save.bestCombo=Math.max(save.bestCombo,res.bc);
 const dn=[];for(const an of Object.keys(save.dex)){const lv=save.dexS[an]||0;if(lv<DXT.length&&save.dex[an]>=DXT[lv]){save.dexS[an]=lv+1;save.stars++;dn.push(an+' 단골 달성! ⭐+1')}}
 if(!save.dexAll&&Object.keys(save.dex).length>=R.an.length){save.dexAll=1;save.stars+=5;dn.push('📖 도감 완성! ⭐+5')}
 BIZ.rtHelp(save,Date.now(),res.perf,res.served);const grp=BIZ.evHelp(save,res.served,Date.now());lastHelp='bread';const twn=twAdd(res.served>=3?1:0);save.lr={full:res.full|0,lost:res.lost,idle:res.idle,net:res.net};const nd=s.dxNew||[];store();
 const g1=grade();let h=exCheck(res)+resTop(gain-bonus,res.net,tax,hm)+'<div class="chips"><span class="chip">🐾 '+res.served+'명</span><span class="chip'+(res.lost?' red':'')+'">😡 '+res.lost+'</span><span class="chip">✨ '+res.perf+'</span><span class="chip">👍 '+(res.good|0)+'</span><span class="chip'+(res.burnt?' red':'')+'">😵 '+res.burnt+'</span><span class="chip">🔥 '+res.bc+'</span></div>'+zhChip(zh)+twChip(twn);
 h+='<div class="gl3">'+gl.map((x,i)=>'<div class="'+(gd.done[i]?'ok':'')+(x.ok&&!x.was?' new':'')+'"><b>'+(gd.done[i]?'✅':gShort(x.g).e)+'</b>'+gShort(x.g).t+(x.ok&&!x.was?'<br>⭐+1':'')+'</div>').join('')+'</div>'+(bonus?'<div class="chips"><span class="chip ok">🎁 오늘 목표 3개 달성! +'+fmt(bonus)+'🪙</span></div>':'');
 h+=grpTxt(grp);
 if(nd.length)h+='<div class="sum">📖 새 손님 도감 등록! '+nd.join(' ')+'</div>';if(dn.length)h+='<div class="sum">'+dn.join('<br>')+'</div>';
 if(g1>g0){const md=g1>GR_OLD?grPay():0;h+='<div class="sum" style="background:#ffeaa8"><b>🎉 가게 등급이 올랐어요!</b><br>'+GR[g1].e+' <b>'+GR[g1].n+'</b> · '+(g1>GR_OLD?(md?'🏅 메달 +'+md+' 받았어요':'🏅 메달을 받았어요'):'새 꾸미기 상품이 열렸어요')+'</div>'}
 h+=adBtn(gain-bonus)+chLink();
 h+='<div class="chips"><span class="chip">🪙 '+fmt(save.coins)+'</span><span class="chip">⭐ '+save.stars+'</span><span class="chip">'+GR[g1].e+' '+GR[g1].n+'</span></div>';
 {const tk=rcpTk(res.served);if(tk){h=tk+h;store()}}$('rt').textContent='🌙 도와주기 끝! (가게 Lv'+lv+')';syncShop();$('rb').innerHTML=h;adBind();{const fn=f1Need();$('r1').textContent=fn?(save.f1nm?'🪧 가게 이름 짓고 선물 받기':'🎁 사장님 선물 받기'):'▶ 또 도와주기';['r4','r2','r3'].forEach(i=>$(i).style.display=fn?'none':'');if(fn)$('rt').textContent='🎉 첫 장사 성공!'}scr='res';s=null;snd('win');setTimeout(()=>snd('coins'),380);show('res');fun('s4')}
/* ---------- ☕ 음료 도와주기 (js/cafe.js) ---------- */
let lastHelp='bread';
const CF=CAFE(cx,A,{back:(t,g)=>{const k=mgKey(),im=k&&window.ART_IMG&&ART_IMG[k];if(!im||!im.complete||!im.naturalWidth)return;const x=152,h=74*im.naturalHeight/230,w=h*im.naturalWidth/im.naturalHeight,b=Math.abs(Math.sin(t*2.2))*3;cx.drawImage(im,x-w/2,318-h-b,w,h);
  const L=mgr().lv|0,ph=t%9;if(ph<1.4){const msg=L===0?(ph<.7?'앗, 우유!':'에헤헤'):L===1?'어서 오세요!':L===2?'라떼 나갑니다~':'오늘도 화이팅!';rr(x-50,318-h-32,100,24,12,'rgba(255,255,255,.92)');tx(msg,x,318-h-20,13,'#7a4a2a','center')}},snd:k=>snd(k),toast:t=>toast(t),coins:()=>save.coins,onServe:an=>{if(an&&an!=='🧐')save.dex[an]=(save.dex[an]|0)+1}});
function startCafe(){quitEarly=false;au();if(!BIZ.cafeOn(save)){startDay();return}fun('s3');helpT=Date.now();try{if(window.ADS&&ADS.warm)ADS.warm()}catch(e){}/* 11/16 꾸민 가게라 음료값을 더 받아요: ✨ 꾸미기 보너스만큼(최대 +25%, 붕어빵과 같은 상한) */CF.start({save,mul:BIZ.beanMul(save)*(1+Math.min(.25,charmBonus())),dp:d=>BIZ.dPrice(save,d),pm:(R.loc[save.up.loc|0]||R.loc[0]).pm});scr='cafe';paused=false;acc=0;last=0;lastHelp='cafe';show('none')}
function finishCafe(){if(scr!=='cafe')return;const r=CF.res(),hm=r.net>0?hbUse():hbMul(hbNow().n),tax=Math.round(Math.max(0,r.net)*BIZ.TAX),zh=BIZ.zHelp(save,helpT||Date.now()),gain=Math.round((Math.max(0,r.net)-tax)*hm*(1+skBuf().h)*(1+mgB('cafe'))*zh.m);
 save.coins+=gain;save.served+=r.served;mgCount(r.served,0,r.served);save.cafeN=(save.cafeN|0)+1;const twn=twAdd(r.served>=3?1:0);BIZ.rtHelp(save,Date.now(),r.perf,r.served);const grp=BIZ.evHelp(save,r.served,Date.now());save.cafeBest=Math.max(save.cafeBest|0,r.net);BIZ.ledger(save,Date.now()).help+=gain;store();syncShop();
 let h=resTop(gain,r.net,tax,hm)+'<div class="chips"><span class="chip">☕ '+r.served+'잔</span><span class="chip">✨ '+r.perf+'</span><span class="chip">👍 '+r.great+'</span><span class="chip">🙂 '+r.good+'</span><span class="chip'+(r.lost?' red':'')+'">😡 '+r.lost+'</span><span class="chip'+(r.wrong?' red':'')+'">😣 '+r.wrong+'</span><span class="chip'+(r.spill?' red':'')+'">💦 '+r.spill+'</span><span class="chip">🔥 '+r.bc+'</span></div>'+zhChip(zh)+twChip(twn);
 h+=grpTxt(grp)+adBtn(gain)+chLink();h+='<div class="tip">💡 샷이 내려가는 동안 다른 컵을 만들고, 우유는 초록 온도에서 멈추면 ✨ PERFECT (값 1.5배)</div><div class="chips"><span class="chip">🪙 '+fmt(save.coins)+'</span><span class="chip">🏆 최고 '+fmt(save.cafeBest|0)+'</span></div>';
 {const tk=rcpTk(r.served);if(tk){h=tk+h;store()}}$('rt').textContent='☕ 음료 도와주기 끝!';$('rb').innerHTML=h;adBind();{const fn=f1Need();$('r1').textContent=fn?(save.f1nm?'🪧 가게 이름 짓고 선물 받기':'🎁 사장님 선물 받기'):'▶ 또 도와주기';['r4','r2','r3'].forEach(i=>$(i).style.display=fn?'none':'');if(fn)$('rt').textContent='🎉 첫 장사 성공!'}scr='res';snd('win');setTimeout(()=>snd('coins'),380);show('res');fun('s4')}
const cafeXY=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
const cafeDown=e=>{if(scr!=='cafe'||paused)return;e.preventDefault();au();if(typeof dupTap==='function'&&dupTap(e))return;const [x,y]=cafeXY(e);CF.down(x,y)};cv.addEventListener('pointerdown',cafeDown);setTimeout(()=>touchAlso(cv,cafeDown),0);
['pointerup','pointercancel','pointerleave'].forEach(ev=>cv.addEventListener(ev,()=>{if(scr==='cafe')CF.up()}));
$('r1').onclick=()=>{if(f1Need()){toHome();return}if(lastHelp==='cafe')startCafe();else startDay()};$('r4').onclick=()=>{toHome()};
$('r2').onclick=()=>openDeco('res');$('r3').onclick=()=>openUp('res');
const quitHelp=()=>{quitEarly=true;paused=false;$('pause').style.display='none';if(scr==='cafe'){CF.finish();finishCafe()}else finishDay()};
$('p2').onclick=()=>JUICE.ask('🏁 그만 도와줄까요?','지금까지 번 만큼 정산해요','🏁 네, 그만할래요',quitHelp,'▶ 계속하기',resumeGame);
/* 📱 뒤로 가기: 게임 중이면 멈추고 물어봐요 */
/* ← 12/22 폰 뒤로가기: 예전엔 게임 중이 아니면 페이지가 뒤로 가서 늘 내 가게로 돌아왔어요 → 열린 화면의 닫기 버튼을 누른 것처럼 한 단계만 */
const BKB=[['vgo','vgk'],['bz','bzx'],['vs','vx'],['fdv','fdx'],['gbv','gbx'],['rk','rkx'],['stv','stx'],['up','ux'],['sp','spx'],['col','cx'],['set','sc'],['dc','dx']],bkOpen=()=>BKB.find(q=>{const e=$(q[0]);const c=$(q[1]);return e&&c&&e.style.display==='block'&&getComputedStyle(c).display!=='none'});
JUICE.backGuard(()=>scr==='game'||scr==='cafe'||!!bkOpen(),()=>{if(scr!=='game'&&scr!=='cafe'){if(scr==='deco'&&rec){rcOff();return}const q=bkOpen();if(q)$(q[1]).click();return}pauseGame();JUICE.ask('🏁 그만 도와줄까요?','지금까지 번 만큼 정산해요','🏁 네, 그만할래요',quitHelp,'▶ 계속하기',resumeGame)});
/* ---------- 가게 키우기 (굽기 업그레이드) ---------- */
let backTo='home',utab=0;
function openUp(from,tab){backTo=from;if(tab!=null)utab=tab;scr='up';renderUp(true);show('up')}
/* 💼 경영 화면: 글 대신 숫자·아이콘·카드. 설명은 ⓘ를 누르면 나와요 */
let upAll=false,wkT=0;
const dots=(l,m)=>'<span class="dots">'+Array.from({length:m},(_,i)=>'<i'+(i<l?' class="f"':'')+'></i>').join('')+'</span>';
const stars=(l,m)=>'<span class="stars">'+'★'.repeat(l)+'<s>'+'★'.repeat(Math.max(0,m-l))+'</s></span>';
const sgn=v=>(v>=0?'+':'−')+fmt(Math.abs(Math.round(v)));
const infoShow=(e,t,h)=>bzShow(e,t,'<div style="text-align:left;font-size:16px;line-height:1.55">'+h+'</div>','알겠어요');
/* 💡 12/24 VOC '알바 레벨 밸런스가 안 맞아요': 손님이 넘쳐 홍보가 놀 때는 값을 같이 올려야 이득인데, 값 버튼은 값만 바꾼 결과라 ▼로 보였어요.
   → 붕어빵 값 × 홍보 레벨을 같이 계산해서 가장 많이 버는 조합을 알려 줘요 (오늘의 사건은 빼고, 붐비는 시간이 있는 자리는 하루 평균). 수입 계산은 그대로 */
let prmC=null;function prmBest(){const lv=BIZ.lvOf(save,'promo'),cap=Math.max(lv,BIZ.capOf(save,'promo')),pr=Object.assign({b:1,d:1},save.pr||{}),R0=BIZ.rt(save).v,key=JSON.stringify([save.st,save.su,pr,save.room,save.f2,save.f3,save.nfUse,save.nf,save.fu,save.debt>0,save.zn&&save.zn.k,shopLv(),dayKey(),R0]);if(prmC&&prmC.key===key&&Date.now()-prmC.t<60000)return prmC.v;
 const cx_=bctx(),z=BIZ.zoneOf(save),H=z.pk&&z.k!=='mall'&&z.k!=='prime'?[1,5,9,13,17,21].map(h=>(dayKey()*24+h-9)*3600e3):[Date.now()];
 /* ⭐ 12/24 고침: 값이 비싸거나 손님이 밀리면 평점이 며칠에 걸쳐 내려가요 → 내려간 평점으로도 계산해서 더 적은 쪽(n)만 약속하고, 평점 변화(T)도 같이 알려 줘요 */
 const at=(b,p)=>{const t=Object.assign({},save,{st:Object.assign({},save.st,{promo:Math.max(lv,p)}),su:Object.assign({},save.su,{promo:p}),pr:Object.assign({},pr,{b})});let n=0,m=0,T=0;for(const ms of H){const c=Object.assign({},cx_,{noEv:1,ms}),r=BIZ.rates(t,c),g=BIZ.rtGoal(t,dayKey()+1,r,cx_).T;n+=r.net/H.length;T+=g/H.length;m+=(g<R0?BIZ.rates(Object.assign({},t,{rt:{v:g}}),c).net:r.net)/H.length}return{n:Math.min(n,m),T}};
 const q0=at(pr.b,BIZ.useOf(save,'promo')),n0=Math.max(q0.n,BIZ.rates(save,Object.assign({},cx_,{noEv:1,ms:Date.now()})).net*(H.length>1?0:1)),co=+save.coins||0;let c=0;const cost=[];for(let p=lv;p<cap;p++){c+=BIZ.costAt(p);cost[p+1]=c}
 /* [평점 그대로, 평점이 내려감] 두 묶음에서 가장 버는 것 → 평점이 안 내려가는 쪽을 먼저 권해요 */
 const F=[null,null],P=[null,null],W=[null,null];for(let b=0;b<4;b++)for(let p=0;p<=cap;p++){const q=at(b,p),g=q.n-n0,dn=Math.max(0,q0.T-q.T),k=dn>=.1?1:0,o={b,p,g,dn};if(p<=lv){if(!F[k]||g>F[k].g)F[k]=o}else{o.c=cost[p];o.h=g>0?o.c/g:1e9;if(o.h<=72){if(!P[k]||g>P[k].g)P[k]=o;if(o.c<=co&&(!W[k]||g>W[k].g))W[k]=o}}}
 const big=Math.max(1000,Math.abs(n0)*.03),ok=x=>x&&x.g>=big,free=ok(F[0])?F[0]:ok(F[1])?F[1]:null,ov=x=>ok(x)&&(!free||x.g>free.g+big),paid=[W[0],P[0],W[1],P[1]].find(ov)||null,v={n0,free,paid};prmC={key,t:Date.now(),v};return v}
function renderUp(top){[0,1,2,3].forEach(i=>$('ut'+i).className=i===utab?'on':'');
 const L=$('shl'),sy=L.scrollTop;$('um').style.display=utab===2?'block':'none';L.style.height=utab===2?'470px':'560px';
 const r=BIZ.rates(save,bctx()),acts={},infos={};let aid=0,h='';
 const act=fn=>{const k='a'+(aid++);acts[k]=fn;return k},inf=(e,t,x)=>{const k='i'+(aid++);infos[k]=[e,t,x];return'<i class="inf" data-inf="'+k+'">i</i>'};
 /* 카드: o = {e, n, top(점·별), st, btn, can, done, hot, lk, warn, info:[e,t,html], fn} */
 const card=o=>'<div class="uc'+(o.hot?' hot':'')+(o.lk?' lk':'')+'">'+(o.info?inf(...o.info):'')+(o.warn?'<span class="warn">'+o.warn+'</span>':'')+'<div class="av">'+o.e+'</div><div class="nm">'+o.n+'</div>'+(o.top||'')+(o.ex||'')+'<div class="st">'+(o.st||'')+'</div>'+'<button class="ub'+(o.done?' done':o.can?'':' no')+'" data-act="'+act(o.fn||(()=>{}))+'">'+o.btn+'</button></div>';
 const buyFx=(ok,msg)=>{if(!ok){toast('코인이 부족해요!');snd('no');return}store();snd('buy');if(window.JUICE)JUICE.confetti(45);if(msg)toast(msg);renderUp();bizBtn()};
 /* 💰 가격 스위치 */
 const price=(k,lab)=>{const pr=Object.assign({b:1,d:1},save.pr||{}),cur=pr[k],cx_=bctx(),net=i=>{const t=JSON.parse(JSON.stringify(save));t.pr=Object.assign({},pr);t.pr[k]=i;return BIZ.rates(t,cx_).net},n0=net(cur);
  let x='<div class="prc">'+inf('💰','가격 정하기','값을 올리면 한 명이 더 많이 내지만, 오는 손님이 줄어요.<br>• <b>손님이 넘칠 때</b>(굽기·계산이 막힘) → 올려도 받을 만큼은 와요 → 이득<br>• <b>손님이 모자랄 때</b> → 내리면 더 와요<br>• ⭐ <b>싸게 팔면 평점이 올라가고, 비싸게 팔면 내려가요</b> (하루에 조금씩)<br>버튼 아래 숫자는 지금보다 시간당 얼마 더(▲)·덜(▼) 버는지예요.')+'<div class="pt"><span style="margin-left:22px">'+lab+'</span><b class="'+(n0<0?'neg':'')+'">'+sgn(n0)+'/시간</b></div><div class="seg">';
  BIZ.PRICE.forEach((q,i)=>{const d=Math.round(net(i)-n0);x+='<button data-act="'+act(()=>{BIZ.setPrice(save,k,i);store();snd('tap');renderUp();bizBtn()})+'"'+(i===cur?' class="on"':'')+'>'+q.e+'<small>'+q.n.replace('아주 비싸게','아주')+'</small><i class="'+(i===cur?'':d>0?'up':d<0?'dn':'')+'">'+(i===cur?'지금':d>0?'▲'+fmt(d):d<0?'▼'+fmt(-d):'±0')+'</i></button>'});
  return x+'</div></div>'};
 $('uw').innerHTML='<span class="pill">🪙 '+fmt(save.coins)+'</span><span class="pill">💼 '+sgn(r.net)+'/시간</span>';
 if(utab===0){
  const red=k=>r.neck===k||(r.neck==='both'&&(k==='bake'||k==='serve'));
  h+='<div class="flow">'+[['arrive','🐾','오는 손님'],['bake','🍞','굽기'],['serve','🧾','계산']].map(([k,e,n],i)=>(i?'<span class="ar">▶</span>':'')+'<div class="nd'+(red(k)?' red':'')+'">'+e+'<b>'+n1(r[k])+'</b><small>'+n+'/시간</small></div>').join('')+'</div>';
  h+='<div class="chips" style="margin-top:12px">'+(r.dNeck?'<span class="chip red">☕ 음료 밀림 '+n1(r.dCap)+'/'+n1(r.dWant)+'잔</span>':'')+(r.seatB?'<span class="chip">🪑 자리 +'+Math.round(r.seatB*100)+'%</span>':'')+(r.b2b?'<span class="chip ok">🏪 2호점 효과 +'+(Math.round(r.b2b*1000)/10)+'%</span>':'')+(save.debt>0?'<span class="chip red">💸 밀린 돈 '+fmt(Math.ceil(save.debt))+' · 알바 절반</span>':'')+'</div>';
  h+=price('b','🐟 붕어빵 값');
  if(BIZ.lvOf(save,'promo')>=5)try{const m=prmBest(),pn=i=>BIZ.PRICE[i].e+' '+BIZ.PRICE[i].n,wn=x=>x.dn>=.1?'<br><small style="color:#c0392b">⚠️ 대신 가게 평점 ⭐이 며칠에 걸쳐 약 '+x.dn.toFixed(1)+' 내려가요</small>':'';
   if(m.free)h+='<div class="sum prm" style="margin-top:8px"><b>💡 지금 더 벌 수 있어요 · 시간당 +'+fmt(Math.round(m.free.g))+'</b><br><small>붕어빵 값 <b>'+pn(m.free.b)+'</b> + 홍보 <b>일 Lv'+m.free.p+'</b> (돈 안 들어요)</small>'+wn(m.free)+'<button class="ub" data-act="'+act(()=>{BIZ.setPrice(save,'b',m.free.b);BIZ.setUse(save,'promo',m.free.p);store();snd('buy');toast('💡 값과 홍보를 맞췄어요!');renderUp();bizBtn()})+'">이렇게 바꾸기</button></div>';
   else if(m.paid)h+='<div class="sum prm" style="margin-top:8px"><b>💡 홍보와 값을 같이 올릴 때예요</b><br><small>홍보 <b>Lv'+m.paid.p+'</b>까지 키우고(🪙 '+fmt(m.paid.c)+') 붕어빵 값을 <b>'+pn(m.paid.b)+'</b>'+jo(BIZ.PRICE[m.paid.b].n,'으로','로')+' 하면<br>시간당 <b>+'+fmt(Math.round(m.paid.g))+'</b> · 약 '+(m.paid.h<1?'1시간':m.paid.h<36?Math.ceil(m.paid.h)+'시간':Math.round(m.paid.h/24)+'일')+'이면 본전</small>'+wn(m.paid)+'</div>'}catch(e){}
  const rk=r.neck==='arrive'?['promo']:r.neck==='both'?['bake','serve']:[r.neck];if(r.dNeck)rk.push('barista');
  h+='<div class="gr2">';
  BIZ.STAFF.forEach(x=>{if(x.f2&&(save.room|0)<11)return;const lv=BIZ.lvOf(save,x.k),c=BIZ.hireCost(save,x.k),nm={bake:'굽기',serve:'계산',promo:'홍보',barista:'바리스타',bake2:'굽기 2호',serve2:'계산 2호'}[x.k];
   const cap=BIZ.capOf(save,x.k),lvN=(l,u)=>'<div class="lvn">Lv <b>'+l+'</b><small>/'+Math.max(l,cap)+'</small></div>',full=c!=null&&lv>=cap,nr=x.f2?BIZ.F2ROOM.find(q=>BIZ.STCAP[q.n]>lv):IS.ROOM.find(q=>BIZ.STCAP[q.n]>lv);
   if(!BIZ.canHire(save,x.k)){h+=x.f2?card({e:x.an,n:nm,lk:1,top:lvN(0),st:'🏢 2층을 올리면',btn:'🏢 가게로',can:1,fn:()=>{utab=1;renderUp(true)}}):card({e:x.an,n:nm,lk:1,top:lvN(0),st:'☕ 카페를 열면',btn:'☕ 카페로',can:1,fn:()=>{utab=3;renderUp(true)}});return}
   const u=BIZ.useOf(save,x.k),low=u<lv,E=BIZ.EF,v={bake:['🍞',4+2.5*E(u),4+2.5*E(lv+1),''],serve:['🧾',4+2.5*E(u),4+2.5*E(lv+1),''],promo:['🐾',15*u,15*(lv+1),'%'],barista:['☕',2+BIZ.BRS*E(u),2+BIZ.BRS*E(lv+1),''],bake2:['🍞',2.5*E(u),2.5*E(lv+1),''],serve2:['🧾',2.5*E(u),2.5*E(lv+1),'']}[x.k],MX=BIZ.maxOf(x.k);
   const setU=d=>act(()=>{wkT=Date.now();const n=BIZ.setUse(save,x.k,BIZ.useOf(save,x.k)+d);store();snd('tap');renderUp();bizBtn();if(d<0&&n===BIZ.useOf(save,x.k)&&n===0)toast(x.an+' '+nm+' 알바가 쉬어요 · 월급 0')}),
    ex=lv>0?'<div class="wk'+(low?' low':'')+'"><button data-act="'+setU(-1)+'"'+(u<=0?' disabled':'')+'>−</button><span>'+(low?'💤 ':'')+'일 Lv'+u+'<small>💵 '+fmt(BIZ.wageOf(u))+'/시간</small></span><button data-act="'+setU(1)+'"'+(u>=lv?' disabled':'')+'>+</button></div>':'';
   const capped=x.k==='promo'&&r.neck!=='arrive'&&lv<BIZ.FAME0,fm=l=>(Math.round(BIZ.fameOf(l)*1000)/10)+'%',fameT=x.k==='promo'&&(lv>=BIZ.FAME0||u>BIZ.FAME0)?'<br>💗 입소문 +'+fm(u)+(c==null?' 최고!':' → <b>+'+fm(lv+1)+'</b>'):'';
   h+=card({e:x.an,n:nm,top:lvN(lv),ex,st:c==null?v[0]+' '+n1(v[1])+v[3]+' 최고!'+fameT:v[0]+' '+(x.k==='promo'?'+':'')+n1(v[1])+v[3]+' → <b>'+(x.k==='promo'?'+':'')+n1(v[2])+v[3]+'</b>'+fameT,btn:c==null?'✅ 최고':full?(nr?(x.f2?'🏢 2층 넓히면 Lv':'🏠 넓히면 Lv')+BIZ.STCAP[nr.n]:'👑 1·2층 11×11이면 Lv'+MX):fmt(c)+'🪙',can:full||c!=null&&save.coins>=c,done:c==null,hot:(rk.includes(x.k)||x.f2&&rk.includes(x.k.slice(0,-1)))&&c!=null&&!full,warn:capped?'⚠️':'',
    info:[x.an,x.e+' '+x.n+' · Lv '+lv+'/'+MX,x.d+'<br>'+(x.f2?'🏢 지금 2층('+BIZ.f2Of(save)+'×'+BIZ.f2Of(save)+')에서는 <b>Lv'+cap+'</b>까지 · 2층을 넓히면 더 키울 수 있어요<br>':'🏠 지금 가게('+save.room+'×'+save.room+')에서는 <b>Lv'+cap+'</b>까지 · 넓히면 더 키울 수 있어요<br>')+'👑 1층·2층 모두 11×11이면 <b>Lv'+MX+'</b>까지 (Lv51부터 값이 크게 올라요)'+(MX>80?' · <b>Lv81부터는 한 레벨 효과가 2배</b>':'')+'<br>'+({bake:'시간당 구울 수 있는 손님 수',serve:'시간당 계산할 수 있는 손님 수',promo:'오는 손님이 늘어요<br>💗 <b>Lv31부터는 입소문</b>이 나서, 한 레벨마다 손님 한 명이 붕어빵 값을 <b>0.4%씩 더</b> 써요 (Lv80 = +20%). 굽기·계산이 꽉 차 있어도 이득이에요',barista:'시간당 만들 수 있는 음료 수',bake2:'1호와 같이 구워서 더 많은 손님을 받아요',serve2:'1호와 같이 계산해서 더 많은 손님을 받아요'}[x.k])+'<br>💵 월급 '+fmt(BIZ.wageOf(u))+'원/시간'+(c==null?'':' → 올리면 '+fmt(BIZ.wageOf(lv+1)))+'<br><br>➖➕ <b>일 Lv</b>을 낮추면 그만큼만 일하고 월급도 줄어요. 올리면 다시 고용한 레벨까지 일해요(돈 안 들어요)'+(capped?'<br><br>⚠️ 지금은 굽기·계산이 막혀서 <b>홍보해도 손님이 안 늘어요</b>. 💰 값을 올려 보세요!':'')+'<br><br>💡 빨간 칸(👆)부터 키우면 손해가 없어요'],
    fn:()=>{if(c==null)return;/* 11/27 일 Lv −/+ 누르다 바로 올리기가 눌리는 일 막기 */if(Date.now()-wkT<700)return;if(full){toast((x.f2?'🏢 2층을 ':'🏠 ')+(nr?nr.n+'×'+nr.n+'로 넓히면 Lv'+BIZ.STCAP[nr.n]+'까지 키울 수 있어요':'넓히면 더 키울 수 있어요'));snd('no');utab=1;renderUp(true);return}buyFx(BIZ.hire(save,x.k),x.an+' '+nm+' Lv'+(lv+1)+'!')}})});
  h+='</div>'}
 else if(utab===1){const p=BIZ.place(save),own=BIZ.owned(save),n=save.room;
  h+='<div class="srow"><span>🏠 크기<b>'+n+'×'+n+'</b></span><span>💸 월세<b>'+fmt(BIZ.rentOf(save))+'</b></span><span>🐾 손님<b>+'+Math.round((p.mul-1)*100)+'%</b></span><span>👥 알바<b>Lv'+BIZ.capOf(save)+'</b></span><span>✨ 매력<b>'+Math.round(BIZ.charmCap(save)*100)+'%</b></span></div>';
  h+='<div class="cur"><div class="av">'+p.e+'</div><div class="tx"><b>'+p.n+'</b><div>'+(!p.rent?'월세 없음 ✅':own?'내 가게 ✅ 월세 0':'월세 '+fmt(p.rent)+'/시간 · '+Math.round(p.buy/p.rent)+'시간이면 본전')+'</div></div>'+(p.rent&&!own?'<button class="ub'+(save.coins>=p.buy?'':' no')+'" data-act="'+act(()=>{buyFx(BIZ.buyPlace(save),'🎉 '+p.n+'이 내 가게가 됐어요! 월세 0원')})+'">🏠 '+fmt(p.buy)+'</button>':'')+'</div>';
  const nx=IS.ROOM.find(q=>q.n===n+1);
  if(nx){const q=BIZ.PLACE[nx.n],lk=nx.g>grade();h+='<div class="dn2">▼</div><div class="nx"><div class="av">'+q.e+'</div><div class="tx"><b>'+q.n+' '+nx.n+'×'+nx.n+'</b><div class="chips" style="justify-content:flex-start;margin:3px 0 0"><span class="chip">🐾 +'+Math.round((q.mul-1)*100)+'%</span><span class="chip">💸 '+fmt(q.rent)+'</span><span class="chip">🪑 칸 +'+(nx.n*nx.n-n*n)+'</span><span class="chip">👥 알바 Lv'+BIZ.STCAP[nx.n]+'</span><span class="chip">✨ 매력 '+Math.round(BIZ.CHCAP[nx.n]*100)+'%</span></div></div><button class="ub'+(lk?' no':save.coins>=nx.p?'':' no')+'" data-act="'+act(()=>{if(lk){toast(GR[nx.g].e+' '+GR[nx.g].n+' 등급이 되면 넓힐 수 있어요');snd('no');return}openDeco('up',true)})+'">'+(lk?'🔒 '+GR[nx.g].e:'📐 '+fmt(nx.p))+'</button></div>'}
  else{h+='<div class="tip">🎉 가장 넓은 1층이에요!</div>';const f2=BIZ.f2Of(save),q=BIZ.f2Next(save),en=q?q.n:f2;
   h+='<div class="dn2">▼</div><div class="nx"><div class="av">🏢</div><div class="tx"><b>'+(f2?'2층 '+f2+'×'+f2+(q?' → '+q.n+'×'+q.n:' (최대)'):'2층 올리기 5×5')+'</b><div class="chips" style="justify-content:flex-start;margin:3px 0 0"><span class="chip">✨ 매력 +'+Math.round(BIZ.F2CH[en]*100)+'%p</span><span class="chip">🐾 +'+Math.round(BIZ.F2MUL[en]*100)+'%</span><span class="chip">🪑 꾸밀 곳 +'+en*en+'칸</span></div></div>'+(q?'<button class="ub'+(save.coins>=q.p?'':' no')+'" data-act="'+act(buildF2)+'">🏢 '+fmtS(q.p)+'</button>':'')+'</div>';
   /* 🏢🏢 12/5 3층: 2층이 11×11이면 */if(f2>=11){const f3=BIZ.f3Of(save),q3=BIZ.f3Next(save),e3=q3?q3.n:f3;h+='<div class="dn2">▼</div><div class="nx"><div class="av">🏢</div><div class="tx"><b>'+(f3?'3층 '+f3+'×'+f3+(q3?' → '+q3.n+'×'+q3.n:' (최대)'):'3층 올리기 5×5')+'</b><div class="chips" style="justify-content:flex-start;margin:3px 0 0"><span class="chip">✨ 매력 +'+Math.round(BIZ.F3CH[e3]*100)+'%p</span><span class="chip">🐾 +'+Math.round(BIZ.F3MUL[e3]*100)+'%</span><span class="chip">🪑 꾸밀 곳 +'+e3*e3+'칸</span></div></div>'+(q3?'<button class="ub'+(save.coins>=q3.p?'':' no')+'" data-act="'+act(buildF3)+'">🏢 '+fmtS(q3.p)+'</button>':'')+'</div>';if(f3>=11){const f4=BIZ.f4Of(save),q4=BIZ.f4Next(save),e4=q4?q4.n:f4;h+='<div class="dn2">▼</div><div class="nx"><div class="av">'+(f4&&!save.r4?'🏢':'🌙')+'</div><div class="tx"><b>'+(f4?FNM(4)+' '+f4+'×'+f4+(q4?' → '+q4.n+'×'+q4.n:' (최대)'):'옥상 정원 / 4층 5×5')+'</b><div class="chips" style="justify-content:flex-start;margin:3px 0 0"><span class="chip">🪑 꾸밀 곳 +'+e4*e4+'칸</span><span class="chip">손님·수입은 그대로</span></div></div>'+(q4?'<button class="ub'+(save.coins>=q4.p?'':' no')+'" data-act="'+act(()=>buildF4())+'">'+(f4&&!save.r4?'🏢 ':'🌙 ')+fmtS(q4.p)+'</button>':'')+'</div>'}}}
  h+='<button class="more" data-act="'+act(()=>{upAll=!upAll;renderUp()})+'">📐 모든 크기 '+(upAll?'접기 ▴':'보기 ▾')+'</button>';
  if(upAll){h+='<div class="gr3">';[5,6,7,8,9,10,11].forEach(k=>{const q=BIZ.PLACE[k];h+='<div class="uc'+(k===n?' hot':'')+'" style="padding-bottom:6px"><div class="av">'+q.e+'</div><div class="nm">'+k+'×'+k+'</div><div class="st">🐾 +'+Math.round((q.mul-1)*100)+'%<br>👥 Lv'+BIZ.STCAP[k]+' · ✨ '+Math.round(BIZ.CHCAP[k]*100)+'%<br>💸 '+fmt(q.rent)+(save.bought.includes(k)?' ✅':'')+'</div></div>'});h+='</div>'}
  h+=zoneUI(r,card,act,inf)}
 else if(utab===3){const cf=BIZ.cafe(save);
  if(!cf.on){h+='<div class="hero"><div class="av">☕</div><h3>카페 열기</h3><div class="chips"><span class="chip">🐾 손님 +10%</span><span class="chip">🥤 음료도 팔아요</span><span class="chip">🙋 직접 만들기</span></div><button class="ub'+(save.coins>=BIZ.MACHINE?'':' no')+'" data-act="'+act(()=>{if(!BIZ.buyMachine(save)){toast('코인이 부족해요!');snd('no');return}store();snd('win');renderUp(true);bizBtn();bzShow('☕','카페를 열었어요!','• 🧊 아이스 아메리카노 · ☕ 카페라떼를 팔아요<br>• <b>🙋 도와주기 → ☕ 음료 만들기</b>로 직접 만들 수 있어요<br>• 👥 직원에서 🐼 바리스타를 뽑아요','좋아요!')})+'">'+fmt(BIZ.MACHINE)+'🪙</button></div><div class="gr3">';
   BIZ.DRINKS.forEach(d=>{h+='<div class="uc'+(d.un?' lk':'')+'"><div class="av">'+d.e+'</div><div class="nm">'+d.s+'</div><div class="st">'+fmt(d.p)+'원</div></div>'});h+='</div>'}
  else{h+='<div class="srow"><span>🥤 잔/시간<b>'+n1(r.drk)+'</b></span><span>💵 한 잔<b>'+fmt(Math.round(r.dPer))+'</b></span><span>🫘 원두<b>'+stars(cf.bean|0,BIZ.BEAN.length)+'</b></span></div>';
   if(r.dNeck)h+='<div class="chips"><span class="chip red" data-act="'+act(()=>{utab=0;renderUp(true)})+'">☕ 음료가 밀려요 → 🐼 바리스타 키우기 ›</span></div>';
   h+=price('d','☕ 음료 값')+'<div class="gr3">';
   BIZ.DRINKS.forEach(d=>{const own=cf.dr.includes(d.k),ig=BIZ.ING[d.k],lv=BIZ.ingLv(save,d.k),c=BIZ.ingCost(save,d.k),pr=Math.round(BIZ.dPrice(save,d)*BIZ.beanMul(save));
    if(!own){h+=card({e:d.e,n:d.s,lk:1,st:'🔒 배우기',btn:fmt(d.un)+'🪙',can:save.coins>=d.un,info:[d.e,d.n,'판매가 '+fmt(d.p)+'원 · '+(d.cup==='ice'?'🧊 아이스':'🔥 따뜻하게')+'<br>'+d.st.map(q=>CAFE_ING[q[0]].e+CAFE_ING[q[0]].n).join(' → ')],fn:()=>buyFx(BIZ.buyDrink(save,d.k),d.e+' '+d.n+' 메뉴 추가!')});return}
    h+=card({e:d.e,n:d.s,top:stars(lv,3),st:fmt(pr)+'원',btn:c==null?'✅':ig.e+' '+fmt(c),can:c!=null&&save.coins>=c,done:c==null,info:[d.e,d.n,'판매가 '+fmt(pr)+'원<br>'+d.st.map(q=>CAFE_ING[q[0]].e+CAFE_ING[q[0]].n).join(' → ')+'<br><br>🧪 재료 '+ig.e+' '+ig.n+' '+'★'.repeat(lv)+'☆'.repeat(3-lv)+'<br>단계마다 이 음료 값 +8% · +16% · +25%'],fn:()=>{if(c==null)return;buyFx(BIZ.buyIng(save,d.k),ig.e+' '+ig.n+' '+'★'.repeat(lv+1)+'!')}})});
   const bc=BIZ.beanCost(save),bl=cf.bean|0;
   h+=card({e:'🫘',n:'원두',top:stars(bl,BIZ.BEAN.length),st:'모든 음료 ×'+BIZ.beanMul(save).toFixed(2),btn:bc==null?'✅':fmt(bc),can:bc!=null&&save.coins>=bc,done:bc==null,info:['🫘','원두 등급','모든 음료 값이 한 단계마다 ×0.15씩 올라요'],fn:()=>{if(bc==null)return;buyFx(BIZ.buyBean(save),'🫘 원두 등급 업!')}});
   h+=card({e:'🎁',n:'세트',st:cf.set?'팔고 있어요':'🐟+☕',btn:cf.set?'✅':fmt(BIZ.SET_COST),can:!cf.set&&save.coins>=BIZ.SET_COST,done:!!cf.set,info:['🎁','붕어빵 + 음료 세트','음료를 같이 사는 손님이 늘어요 (+10%p)'],fn:()=>{if(cf.set)return;buyFx(BIZ.buySet(save),'🎁 세트 메뉴 시작!')}});
   h+='</div><div class="tip">🐼 바리스타는 👥 직원 · 직접 만들기는 🙋 도와주기</div>'}}
 else{
  const nu=Math.min(save.nfUse,save.nf);$('um').innerHTML='<div style="display:flex;align-items:center;justify-content:center;gap:8px"><b>팔 메뉴</b> <span style="font-size:20px">'+R.menu.slice(0,nu).map(m=>m.e).join('')+'</span> <button id="nfm" style="width:40px;height:34px;padding:0;font-size:18px">➖</button><button id="nfp" style="width:40px;height:34px;padding:0;font-size:18px">➕</button></div>';
  $('nfm').onclick=()=>{if(save.nfUse>1){save.nfUse--;store();renderUp();bizBtn()}};$('nfp').onclick=()=>{if(save.nfUse<save.nf){save.nfUse++;store();renderUp();bizBtn()}};
  const FU=[0,1,2,3,4,5].filter(f=>f<save.nf).map(f=>'fu'+f),ALL=['fl','mold','rack','speed','pat','loc',...FU],rc=B.recUp(save,ALL,save.lr);
  const short=t=>{t=String(t);const w=t.match(/([+\-−]?\d[\d,]*%?)(개)?[^()]*\(지금\s*([^)]+)\)/);if(w)return w[3].replace('개','')+' → <b>'+w[1]+'</b>'+(w[2]||'');if(/반죽+/.test(t))return'🤖 톡 한 번에';t=t.replace(/\(.*?\)/g,'').trim();const m=t.match(/(\d[\d,]*)\s*(개|원)?\s*→\s*(\d[\d,]*)\s*(개|원)?/);if(m)return m[1]+' → <b>'+m[3]+'</b>'+(m[4]||m[2]||'');const p=t.split('·')[0].trim();return p.length>12?p.slice(0,11)+'…':p};
  h+='<div class="gr2">';
  ALL.forEach(k=>{const c=B.upCost(save,k),d=B.upInfo(save,k),lv=(d[3].match(/(\d+)\s*\/\s*(\d+)/)||[0,0,1]),isR=rc&&rc.k===k;
   h+=card({e:d[0],n:d[1],top:dots(+lv[1],+lv[2]),st:c==null?'최고!':short(d[2]),btn:c==null?'✅':fmt(c)+'🪙',can:c!=null&&save.coins>=c,done:c==null,hot:isR,info:[d[0],d[1]+' · '+d[3],d[2]+(isR?'<br><br>👍 추천: '+rc.why:'')],fn:()=>{if(c==null)return;const ok=B.buy(save,k);if(ok&&k==='fl')save.nfUse=save.nf;buyFx(ok,d[0]+' '+d[1]+'!')}})});
  h+='</div><div class="tip">🙋 도와주기가 쉬워져요 · 🆕 메뉴 · 🫘 맛 · 🗺️ 장사 터는 직원 장사 매출도 올려요</div>'}
 L.innerHTML=h;
 L.querySelectorAll('[data-act]').forEach(b=>b.onclick=e=>{e.stopPropagation();const f=acts[b.dataset.act];if(f)f()});
 L.querySelectorAll('[data-inf]').forEach(b=>b.onclick=e=>{e.stopPropagation();snd('tap');infoShow(...infos[b.dataset.inf])});
 L.scrollTop=top?0:sy}
[0,1,2,3].forEach(i=>$('ut'+i).onclick=()=>{utab=i;renderUp(true)});
$('ux').onclick=()=>{if(backTo==='res'){scr='res';show('res')}else if(backTo==='led')openLed();else toHome()};
/* ---------- 장부 ---------- */
function openLed(){bzHide();scr='led';renderLed();show('led')}
function renderLed(){const r=BIZ.rates(save,bctx()),L=BIZ.ledger(save,Date.now()),Y=save.ledY,hp=x=>x&&x.help?'<div class="chips" style="justify-content:flex-start"><span class="chip ok">🙋 도와주기 +'+fmt(Math.round(x.help))+'</span></div>':'';
 const red=k=>r.neck===k||(r.neck==='both'&&(k==='bake'||k==='serve'));
 let h='<div class="flow">'+[['arrive','🐾','오는 손님'],['bake','🍞','굽기'],['serve','🧾','계산']].map(([k,e,n],i)=>(i?'<span class="ar">▶</span>':'')+'<div class="nd'+(red(k)?' red':'')+'">'+e+'<b>'+n1(r[k])+'</b><small>'+n+'/시간</small></div>').join('')+'</div><div style="height:12px"></div>';
 {const R0=BIZ.rt(save),m=BIZ.rtMul(save),em=BIZ.evMul(save,Date.now()),e=save.ev,T=e&&EVT[e.k];h+='<div class="chips" style="justify-content:flex-start"><span class="chip">⭐ 평점 '+R0.v.toFixed(1)+' · 손님 '+(m>=1?'+':'−')+Math.round(Math.abs(m-1)*100)+'%</span>'+(em.a!==1||em.p!==1?'<span class="chip'+(em.a<1?' red':' ok')+'">📅 오늘 사건: 손님 '+(em.a>=1?'+':'−')+Math.round(Math.abs(em.a-1)*100)+'%'+(em.p!==1?' · 값 −'+Math.round((1-em.p)*100)+'%':'')+'</span>':'')+'</div>'}
 h+=coachLed();
 h+=lgBlock(r,'⏱️ 지금 1시간에')+(save.debt>0?'<div class="chips"><span class="chip red">💸 밀린 돈 '+fmt(Math.ceil(save.debt))+' · 다 갚을 때까지 알바 절반</span></div>':'');
 h+=lgBlock(L,'📅 오늘 '+(L.h?'('+hm(L.h)+')':''),hp(L));
 if(Y)h+=lgBlock(Y,'📅 어제 ('+hm(Y.h)+')',hp(Y));
 h+='<div class="tip">🧂 재료 · 🏠 월세(가게를 사면 0) · 👥 월급 · 🏛️ 세금(남은 돈의 10%) · 자리 비워도 8시간까지 장사</div>';
 $('lb').innerHTML=h;{const T=coachTips().slice(0,3);$('lb').querySelectorAll('[data-co]').forEach(el=>el.onclick=()=>{const x=T[+el.dataset.co];if(x){snd('tap');x.go('led')}})}}
$('l1').onclick=()=>openUp('led',0);$('lx').onclick=()=>toHome();$('biz').onclick=()=>{au();openLed()};
/* ---------- 꾸미기 (가구 놓기 + 꾸밈 칸 + 넓히기) ---------- */
let dback='home',dsel=null,dpick=null,dghost=null,dmul=null;/* 📦 12/18 VOC '가구 한 번에 골라 보관': dmul = 여러 개 고르기 중이면 고른 가구 Set */
/* 꾸미기 탭 4개: 가구 / 벽·바닥 / 간판·장식 / 넓히기 (벽·바닥·장식은 아래 작은 칸으로 고르기) */
const DPH=324; /* 꾸미기 아래 판 높이 */
const DG=[{k:'fur',n:'가구'},{k:'wf',n:'벽·바닥',sl:['wall','floor','sky']},{k:'dec',n:'장식',sl:['sign','awn','top','lit','sL','sR','mas','shape']},{k:'skin',n:'외관',sl:['skin']},{k:'my',n:'내 테마'},{k:'room',n:'넓히기'}];
/* 💾 12/22 VOC(최지우) '테마를 본인이 저장해뒀다가 3개까지! 바로 한번에 싹 변경': 지금 꾸민 모습(가구 1~3층·벽·바닥·장식·외관)을 3칸에 저장 → 눌러서 미리 보고 한 번에 바꾸기.
   save.myD[0~2] = {t,a,b,c(층마다 'k,x,y,d,s;…'),e,e2,e3} · save.myU = 바꾸기 바로 전 모습(되돌리기). 가진 가구만 놓여요(판 건 빠짐) · ★은 가구 종류별로 높은 것부터 다시 붙어요(없어지지 않음) */
const myEnc=a=>(a||[]).filter(f=>f&&!f.pend&&IS.CK(f.k)).map(f=>[f.k,f.x,f.y,f.d|0,f.s|0].join(',')).join(';'),
 myDec=s=>s?String(s).split(';').map(q=>{const a=q.split(','),o={k:a[0],x:+a[1],y:+a[2],d:a[3]|0};if(+a[4])o.s=+a[4];return o}).filter(o=>IS.CK(o.k)&&isFinite(o.x)&&isFinite(o.y)):[],
 myNow=()=>({t:Date.now(),f:FLNOW(),a:myEnc(save.fur),b:myEnc(save.fur2),c:myEnc(save.fur3),d:myEnc(save.fur4),e:Object.assign({},save.eq),e2:save.eq2?Object.assign({},save.eq2):null,e3:save.eq3?Object.assign({},save.eq3):null,e4:save.eq4?Object.assign({},save.eq4):null}),
 myCnt=D=>['a','b','c','d'].reduce((n,k)=>n+(D[k]?D[k].split(';').length:0),0),
 myGet=i=>i===3?save.myU:(save.myD||[])[i],
 myDay=D=>{const d=new Date((D.t||0)+9*3600e3);return(d.getUTCMonth()+1)+'/'+d.getUTCDate()};
function myRes(D,ord,cut){const have={},st={},add=(k,v)=>(st[k]=st[k]||[]).push(v|0);Object.keys(save.inv||{}).forEach(k=>have[k]=save.inv[k]|0);
 const pl={};allFur().forEach(it=>{if(it.pend)return;pl[it.k]=(pl[it.k]|0)+1;if(it.s)add(it.k,it.s)});Object.keys(pl).forEach(k=>{if((have[k]|0)<pl[k])have[k]=pl[k]});Object.keys(save.stS||{}).forEach(k=>save.stS[k].forEach(v=>add(k,v)));
 const miss=[0,0,0,0,0];const all=[],go=(str,n,fl)=>myDec(str).filter(it=>{if(!(n>0)||fl===4&&save.r4&&IS.WK[it.k]||cut===fl&&myBlk(it,n,fl)||!(IS.WK[it.k]?IS.isWallAt(it,n):IS.inRoom(it.x,it.y,n))||!((have[it.k]|0)>0)){miss[fl]++;return false}have[it.k]--;all.push(it);return true});
 const r={};/* 4번째 공간이 생기기 전에 저장한 테마(d 없음)는 그 공간을 지금 그대로 둬요 */const d4=D.d==null?myEnc(save.fur4):D.d;(ord||[1,2,3,4]).forEach(q=>{r[q===1?'fur':'fur'+q]=go(q===4?d4:D[' abc'[q]],FSZ(q),q)});
 all.slice().sort((p,q)=>(q.s|0)-(p.s|0)).forEach(it=>{const L=st[it.k];delete it.s;if(L&&L.length){L.sort((a,b)=>b-a);it.s=L.shift();if(!L.length)delete st[it.k]}});r.ms=miss;r.miss=miss[1]+miss[2]+miss[3]+miss[4];r.st=st;return r}
/* 🏢 12/22 VOC(최지우) '2층거를 1층에 적용은 못하는건가요? 다른 층에선 미리보기도 안되는 것 같아요': 저장한 테마의 한 층 모습(src)을 지금 보는 층(dst)에만 입혀요 — 가구·벽·바닥만, 다른 층은 그대로.
   가구가 다른 층에서 쓰이는 중이면 가져올지(bor) 물어봐요. 카운터·문·계단 칸은 비워요 */
const myBlk=(it,n,fl)=>!IS.WK[it.k]&&(fl===1?it.y<=1&&(it.x===1||it.x===2)||it.x===n-1&&it.y===0||BIZ.f2Of(save)>0&&it.x===n-2&&it.y===0:it.x===n-2&&it.y===0),
 myOne=(D,src,dst,bor)=>{const N=myNow(),o=[1,2,3,4].filter(q=>q!==dst);N[' abcd'[dst]]=D[' abcd'[src]];const r=myRes(N,bor?[dst,...o]:[...o,dst],dst);r.bor=o.reduce((a,q)=>a+r.ms[q],0);r.miss=r.ms[dst];return r},
 myWF=(D,src)=>{const e=myEq(D),x=src>1?D['e'+src]||{}:{},g=k=>{const v=x[k];return v!=null&&(!v||(save.own[k]||[]).includes(v))?v:e[k]};return{wall:g('wall'),floor:g('floor')}},
 myPv=(id,src)=>{const D=myGet(id);return{k:'my',id,src:src|0,r:!D?null:src?myOne(D,src,FLNOW(),true):myRes(D)}},
 /* 처음 고르면: 2층이 있는 가게는 저장할 때 보던 층 모습부터 · '바꾸기 전'은 늘 가게 전체 *//* 12/23 VOC '테마 선택하고 적용 눌러도 변하는 게 없어요': 층 표시가 없는 예전 저장은 지금 층 모습이 먼저 골라져서 똑같은 걸 다시 입혔어요
    → 칸 번호와 같은 층(층별로 저장한 분이 많음)부터, 지금과 다른 모습을 먼저 골라요. 똑같으면 버튼이 그렇다고 말해요 */
 mySrt=a=>myEnc(a).split(';').map(q=>q.split(',').slice(0,4).join()).sort().join(';'),
 mySame=pv=>{const D=myGet(pv.id),r=pv.r;if(!D||!r)return false;const n=FLNOW(),K=['','fur','fur2','fur3','fur4'];
  if(pv.src){const w=myWF(D,pv.src);return mySrt(r[K[n]])===mySrt(save[K[n]])&&w.wall===eqG('wall')&&w.floor===eqG('floor')}
  const e=myEq(D);return[1,2,3,4].every(q=>mySrt(r[K[q]])===mySrt(save[K[q]]))&&SLOTS.every(q=>(e[q.k]|0)===(save.eq[q.k]|0))&&['eq2','eq3','eq4'].every((k,i)=>{if(i===2&&D.d==null)return true;const a=D['e'+(i+2)]||{},b=save[k]||{};return['wall','floor'].every(z=>(a[z]!=null?a[z]:e[z])===(b[z]!=null?b[z]:save.eq[z]))})},
 mySrc=id=>{const D=myGet(id);if(!D||id===3||!(BIZ.f2Of(save)>0))return 0;if(D.f)return D.f|0;const L=[id+1,1,2,3,4].filter(q=>q===1||D[' abcd'[q]]||D['e'+q]);return L.find(q=>!mySame(myPv(id,q)))||L[0]};
const myEq=(D,k)=>{const o=D.e||{};const q={};SLOTS.forEach(s=>{const v=o[s.k];q[s.k]=v!=null&&(!v||(save.own[s.k]||[]).includes(v))?v:save.eq[s.k]});return q};
/* 미리보기: 그리는 동안만 벽·바닥·장식을 바꿔치기 */
function myLook(pv){const D=myGet(pv.id),o=[save.eq,save.eq2,save.eq3,save.eq4];try{if(pv.src){const w=myWF(D,pv.src);save.eq=Object.assign({},save.eq);if(F2V)save[UEK()]=w;else Object.assign(save.eq,w);return look(null)}save.eq=Object.assign({},save.eq,myEq(D));save.eq2=D.e2||{};save.eq3=D.e3||{};if(D.d!=null)save.eq4=D.e4||{};return look(null)}finally{save.eq=o[0];save.eq2=o[1];save.eq3=o[2];save.eq4=o[3]}}
function myApply(i,src,bor){const D=myGet(i);if(!D)return;const dst=FLNOW(),r=src?myOne(D,src,dst,bor):myRes(D),f1=allFur().find(q=>q.f1),U=myNow();save.fur=r.fur;save.fur2=r.fur2;save.fur3=r.fur3;save.fur4=r.fur4;save.stS=r.st;if(src){const w=myWF(D,src);/* 2층부터 벽지를 안 고른 층은 1층 것을 따라가요 → 1층만 바꿀 땐 그 층들 벽지를 먼저 붙잡아 둬요 */if(dst===1){[2,3,4].forEach(q=>{if(FSZ(q)>0){const k='eq'+q;save[k]=Object.assign({wall:save.eq.wall,floor:save.eq.floor},save[k]||{})}});Object.assign(save.eq,w)}else save['eq'+dst]=w}
 else{Object.assign(save.eq,myEq(D));if(D.e2)save.eq2=Object.assign({},D.e2);else delete save.eq2;if(D.e3)save.eq3=Object.assign({},D.e3);else delete save.eq3;if(D.d!=null){if(D.e4)save.eq4=Object.assign({},D.e4);else delete save.eq4}}
 if(f1){const q=allFur().find(z=>z.k===f1.k);if(q)q.f1=f1.f1}
 save.myU=U;/* 저장한 뒤 가게를 넓혔으면 문·계단 자리가 바뀌어 있어요 */try{stClr();IS.setFloor(0,BIZ.f2Of(save)>0,0);IS.fixDoor(save.fur,save.room).forEach(it=>keepS(it))}catch(e){}
 prev=null;dsel=null;dpick=null;dmul=null;hPre2=0;IS.reset();store();snd('fanfare');if(window.JUICE)JUICE.confetti(110);toast((src?'🪄 '+FNM(dst)+'이 바뀌었어요!':'🪄 싹 바뀌었어요!')+(r.miss?src?' (없거나 자리가 안 맞는 가구 '+r.miss+'개는 빠졌어요)':' (지금 없는 가구 '+r.miss+'개는 빠졌어요)':'')+' · ↩ 바꾸기 전으로도 돌아갈 수 있어요');renderDeco();bizBtn()}
function mySave(i){const go=()=>{const pend=pendList().n;save.myD=save.myD||[null,null,null];const D=save.myD[i]=myNow();prev=null;dsel=null;store();/* 다음 화면(미리보기 끝난 지금 모습)을 작은 사진으로 */setTimeout(()=>{try{const c=document.createElement('canvas');c.width=168;c.height=120;const k=cv.width/W;c.getContext('2d').drawImage(cv,20*k,175*k,410*k,293*k,0,0,168,120);const u=c.toDataURL('image/jpeg',.7);if(u.length<30000&&myGet(i)===D){D.p=u;store();if(scr==='deco'&&dtabK()==='my')renderDeco()}}catch(e){}},220);snd('coins');toast('💾 '+(i+1)+'번에 지금 모습을 저장했어요'+(pend?' (아직 안 산 가구는 빼고요)':''));renderDeco()};
 if(!myGet(i)){go();return}JUICE.ask('💾 '+(i+1)+'번에 덮어쓸까요?','전에 저장한 모습('+myDay(myGet(i))+' · 가구 '+myCnt(myGet(i))+'개)은 없어지고 지금 모습이 들어가요','💾 덮어쓰기',go,'그만두기',()=>{})}
let dsub=0,fcat=2;
/* 🆕 11/14 새로 나온 가구: 나온 날부터 2주 동안 'NEW' + 🆕 칸 (키 앞부분 → 나온 날) */
const NEWP=[['rf_',Date.UTC(2026,11,29)],['sk_',Date.UTC(2026,11,18)],['pr_',Date.UTC(2026,11,18)],['sy_',Date.UTC(2026,11,18)],['be_',Date.UTC(2026,11,18)],['ty_',Date.UTC(2026,11,18)],['lg_',Date.UTC(2026,11,18)],['pt_',Date.UTC(2026,11,18)],['pm_',Date.UTC(2026,11,18)],['w_sakura',Date.UTC(2026,11,18)],['w_bclock',Date.UTC(2026,11,18)],['w_tshelf',Date.UTC(2026,11,18)],['w_ski',Date.UTC(2026,11,18)],['w_butter',Date.UTC(2026,11,18)],['w_macrame',Date.UTC(2026,11,18)],['w_window',Date.UTC(2026,11,18)],['w_balloon',Date.UTC(2026,11,18)],['w_stars',Date.UTC(2026,11,18)],['w_heart',Date.UTC(2026,11,18)],['w_pmirror',Date.UTC(2026,11,18)],['w_medal',Date.UTC(2026,11,18)],['cf_',Date.UTC(2026,11,6)],['r_',Date.UTC(2026,10,16)],['w_crown',Date.UTC(2026,10,16)],['c_',Date.UTC(2026,10,12)],['d_',Date.UTC(2026,10,13)],['w_mac',Date.UTC(2026,10,13)],['s_',Date.UTC(2026,10,14)],['v_',Date.UTC(2026,10,14)],['w_wheel',Date.UTC(2026,10,14)],['w_stock',Date.UTC(2026,10,14)],['bean_',Date.UTC(2026,10,14)],['mar_',Date.UTC(2026,10,14)],['lea_',Date.UTC(2026,10,14)],['cld_',Date.UTC(2026,10,14)]];
/* 12/1 VOC: 12월 한정(xm) 가구는 12/1 0시(KST)에 사기가 열리니 그날부터 2주 동안 🆕 새로 나온 칸에 */const XMN=Date.UTC(2026,10,30,15);
const isNewF=k=>{const it=IS.FK[k]||IS.WK[k],n=Date.now();if(it&&it.xm&&n>=XMN&&n<XMN+15*864e5)return true;const p=NEWP.find(([q])=>k.indexOf(q)===0);return!!p&&n<p[1]+15*864e5};
/* 11/19 VOC '가구엔 가구만': 🪑 가구(앉는 것·탁자·수납/진열) / 🎀 소품(식물·조명·장식·특별·프리미엄) 두 묶음, 그 안에 작은 칸 */
const FX=new Set(['shelf','books','cake','coffee','bcart','bbag','cboard','piano']);
const FSUB={fur:[{k:'seat',n:'의자·소파',f:f=>!!f.seat},{k:'tbl',n:'탁자',f:f=>f.c==='sit'&&!f.seat},{k:'disp',n:'수납·진열',f:f=>FX.has(f.k)},{k:'pt',n:'칸막이',f:f=>!!f.pt}],
 prop:[{k:'plant',n:'🪴 식물',f:f=>f.c==='plant'&&!f.pt},{k:'star',n:'⭐ 별',f:f=>f.c==='star'},{k:'lit',n:'💡 조명',f:f=>f.c==='lit'},{k:'deco',n:'🧸 장식',f:f=>f.c==='deco'&&!FX.has(f.k)&&!f.pt},{k:'sp',n:'✨ 특별',f:f=>f.c==='sp'&&!FX.has(f.k)},{k:'prem',n:'💎 프리미엄',f:f=>f.c==='prem'&&!f.seat}]};
let fsub={fur:0,prop:0};
const FCAT=[{k:'own',n:'📦 내 가구'},{k:'new',n:'🆕 새로 나온'},{k:'fur',n:'🪑 가구'},{k:'prop',n:'🎀 소품'},{k:'set',n:'🎁 세트'},{k:'wall',n:'🖼️ 벽 장식'},{k:'roof',n:'🌙 옥상 가구'}];/* 옥상 가구 칸은 3층 위를 지은 사람에게만 보여요 */
if(IS.FUR.some(f=>isNewF(f.k)))fcat=1;
/* 12/22 점검: 새 가게가 꾸미기를 열면 '새로 나온'이 전부 🔒이었어요 → 놓은 게 적고 보관함에 가구가 있으면 📦 내 가구, 새 가구를 거의 못 사면 🪑 가구(싼 것부터)로 열어요 (이번에 켠 뒤 처음 한 번만) */
let fcSet=false;function fcStart(){if(fcSet)return;fcSet=true;const all=IS.FUR.concat(IS.WFUR);if(allFur().length<6&&all.some(f=>spare(f.k)>0)){fcat=0;return}if(fcat===1&&all.filter(f=>isNewF(f.k)&&!lockOf(f)&&f.p<=(+save.coins||0)*2).length<3)fcat=2}
/* 가구 카드 그림: 작은 캔버스에 실제 가구를 그려서 */
const TCV=document.createElement('canvas');TCV.width=TCV.height=240;const TCX=TCV.getContext('2d'),TI=ISO(TCX,ART(TCX,{shape:()=>save.eq.shape|0})),THC={};
const thumbOf=k=>{if(THC[k])return THC[k];const v=TI.thumb(k);if(TI.imgReady(k))THC[k]=v;return v};
/* 11/13 그림이 아직 안 받아졌으면 카드가 비어 보여서: 받아지는 대로 카드 그림을 다시 그려요 */
let thW=null;function thFix(){if(thW)return;let n=0;thW=setInterval(()=>{const ims=document.querySelectorAll('#dl img[data-k]');let left=0;ims.forEach(im=>{const k=im.dataset.k;if(TI.imgReady(k)){im.src=thumbOf(k);im.removeAttribute('data-k')}else left++});if(!left||++n>60){clearInterval(thW);thW=null}},250)}
/* 🏅 메달 상점: 꾸미기 화면을 '메달 전용 탭'으로 열어요. 나중에 품목이 늘면 MG에 탭을 더해요 */
const MG=[{k:'mskin',n:'🏠 메달 스킨',sl:['skin']},{k:'mwall',n:'🧱 벽지',sl:['wall']},{k:'mfloor',n:'🟫 바닥',sl:['floor']},{k:'mfx',n:'✨ 효과',sl:['fx']}];
/* 벽·바닥은 가격순으로 보여 줘요 (번호는 저장값이라 그대로) */
const slOrd=sl=>{const o=sl.L.map((it,id)=>[it,id]);if(sl.k==='wall'||sl.k==='floor')o.sort((a,b)=>(a[0].m?1e12:a[0].p)-(b[0].m?1e12:b[0].p));if(sl.k==='skin')o.sort((a,b)=>(b[0].sz?1:0)-(a[0].sz?1:0));return o};let dMed=false;
const DT=()=>dMed?MG:DG;
const dtabK=()=>{const g=DT()[dtab]||DT()[0];return g.sl?g.sl[Math.min(dsub,g.sl.length-1)]:g.k};
/* 꾸미기는 처음부터 방 전체가 아래 판 위에 보이게 (나갈 때 원래 보기로) */
let dFit0=null;
function openMedal(from,tab,k,id){dMed=true;openDeco(from||'home');dtab=tab|0;dsub=0;if(k!=null)prev={k,id};else{const L=slOrd(SLOTS[0]).map(x=>x[1]).filter(i=>SKIN[i].m);prev={k:'skin',id:L.find(i=>!save.own.skin.includes(i))??L[0]}}renderDeco()}
/* 12/5 퀄리티: 벽·바닥은 실제 모습 미리보기(img/dw), 하늘·차양은 색 견본 — 글만 있던 카드에 그림 */
const AWC2=[['#e8584a','#fff6ec'],['#4a8ae8','#fff6ec'],['#4ab86a','#fff6ec'],['#ff8ab0','#fff0f6'],['#ffcf3a','#fff6ec'],['rb'],['#2a3a7a','#ffd23a'],['#ffb0c8','#fff0f6'],['#d4a020','#fff3c0'],['#6a4ac8','#e8dcff']];
function slotPic(k,id){const box='display:block;margin:0 auto 2px;width:56px;height:40px;border-radius:9px;border:2px solid #7a5232;box-shadow:inset 0 0 0 1px rgba(255,255,255,.5);';
 if(k==='skin'&&id===0)return '<img src="img/sk/'+(save.room<=4?'d0':'d1')+'.webp" alt="" style="height:52px;display:block;margin:0 auto">';
 if(k==='wall'&&WALL[id]&&WALL[id].tx)return '<img src="img/cafe/'+WALL[id].tx+'.webp?v=1" alt="" loading="lazy" style="'+box+'object-fit:cover">';
 if(k==='wall'&&id<23)return '<img src="img/dw/w'+id+'.webp?v=1" alt="" style="'+box+'object-fit:cover">';
 if(k==='floor'&&FLOOR[id]&&FLOOR[id].tx)return '<img src="img/cafe/'+FLOOR[id].tx+'.webp?v=1" alt="" loading="lazy" style="'+box+'object-fit:cover">';
 if(k==='floor'&&id<22)return '<img src="img/dw/f'+id+'.webp?v=1" alt="" style="'+box+'object-fit:cover">';
 if(k==='sky'&&SKYC[id]){const c=skyCols(id),st=SKY[id]&&/🌙|🌌|🌃/.test(SKY[id].e)?',radial-gradient(circle at 30% 30%,#fff 0 1.2px,transparent 1.6px),radial-gradient(circle at 70% 55%,#fff 0 1px,transparent 1.4px)':'',rb=SKY[id]&&SKY[id].e==='🌈'?'linear-gradient(180deg,#ff9a9a,#ffd27a,#fff59a,#9ae6a8,#9ad0ff,#c6a8ff)':'linear-gradient(180deg,'+c[0]+','+c[1]+')';return '<span style="'+box+'background:'+(st?st.slice(1)+',':'')+rb+'"></span>'}
 if(k==='awn'&&AWC2[id]){const a=AWC2[id],bg=a[0]==='rb'?'repeating-linear-gradient(90deg,#ff6a6a 0 8px,#ffb04a 8px 16px,#ffe45a 16px 24px,#6ad08a 24px 32px,#5ab0ff 32px 40px,#a07aff 40px 48px)':'repeating-linear-gradient(90deg,'+a[0]+' 0 9px,'+a[1]+' 9px 18px)';
  return '<span style="'+box+'background:'+bg+';-webkit-mask:radial-gradient(circle at 50% 100%,transparent 4.5px,#000 5px) 0 0/9px 100% repeat-x;mask:radial-gradient(circle at 50% 100%,transparent 4.5px,#000 5px) 0 0/9px 100% repeat-x"></span>'}
 return ''}
let dSc0=0;function openDeco(from,room){fun('s5');fcStart();dSc0=decoScore();if(!dMed)dMed=false;if(dFit0==null){dFit0=IS.fit;IS.fit=true;IS.resetPan();zfK=''}save.dHint=(save.dHint|0)+1;dback=from;dtab=room?DG.length-1:0;dsub=0;prev=null;dsel=null;dmul=null;dpick=null;dghost=null;rec=null;scr='deco';renderDeco();show('dc')}
function lockOf(it){if(it.r4&&!BIZ.f4Of(save))return'🔒 🌙 3층 위 공간을 지으면';if(it.stp)return'🔒 ⭐ 별 상점에서 '+it.stp+'⭐';if(it.xm&&!(window.XMAS&&XMAS()))return'🔒 12월 한정';if(it.f2&&!BIZ.f2Of(save))return'🔒 🏢 2층을 올리면';if(it.win&&seasonNow()!==3)return'🔒 겨울(12~2월) 한정';if(it.from&&Date.now()<it.from){const d=new Date(it.from+9*3600e3);return'🔒 '+(d.getUTCMonth()+1)+'월 '+d.getUTCDate()+'일 공개'}if(it.g>grade())return'🔒 '+GR[it.g].e+' '+GR[it.g].n+' 등급';if(it.st&&save.stars<it.st)return'🔒 ⭐ '+it.st;return null}
const f0=k=>IS.CK(k)||{n:'',p:0};const placed=k=>allFur().filter(it=>it.k===k).length,spare=k=>(save.inv[k]||0)-placed(k);
const pendList=()=>{const L=allFur().filter(f=>f.pend);return{L,n:L.length,sum:L.reduce((a,f)=>a+((IS.CK(f.k)||{}).p||0),0)}};
/* 🏢 2층 올리기·넓히기 (계단 자리 = 입구 옆 칸의 가구는 1·2층 모두 보관함으로) */
/* 🪜 계단 칸(입구 옆 (n-2,0))에 있는 가구 → 보관함 (1층·2층) */
function stClr(){if(!(BIZ.f2Of(save)>0))return 0;let c=0;const go=(key,n)=>{let it;while((it=IS.occAt(save[key]||[],n-2,0))){keepS(it);save[key]=save[key].filter(x=>x!==it);c++}};go('fur',save.room);if(save.fur2)go('fur2',BIZ.f2Of(save));if(save.fur3&&BIZ.f3Of(save))go('fur3',BIZ.f3Of(save));if(save.fur4&&BIZ.f4Of(save))go('fur4',BIZ.f4Of(save));return c}
function buildF2(){const first=!BIZ.f2Of(save),nx=BIZ.f2Next(save);if(!nx)return;if(save.coins<nx.p){toast('코인이 부족해요! 🪙'+fmtS(nx.p-save.coins)+' 모자라요');snd('no');return}
 if(!BIZ.buyF2(save))return;const mv=stClr();
 store();snd('fanfare');if(window.JUICE)JUICE.confetti(140);prev=null;
 if(first){F2V=true;IS.resetPan();dsel=null;toast('🏢 2층이 생겼어요! 왼쪽 버튼으로 1층·2층을 오가요'+(mv?' · 계단 자리 가구는 📦 보관함에':''))}
 else toast('🏢 2층이 '+save.f2+'×'+save.f2+'로 넓어졌어요! ✨ 매력 상한 +'+Math.round(BIZ.F2CH[save.f2]*100)+'%p'+(mv?' · 계단 자리 가구는 📦 보관함에':''));
 if(scr==='deco')renderDeco();else if(scr==='up')renderUp(true);bizBtn()}
function setF2V(v){setFL(v?(v>=3?v:2):1)}
function setFL(k){const up=k>=2&&BIZ.f2Of(save)>0,f3=up&&k>=3&&FSZ(k)>0?k:0;if(F2V===up&&F3===f3)return;F2V=up;F3=f3;if(f3===4)fcat=FCAT.length-1;IS.resetPan();dsel=null;dghost=null;IS.reset();hPre=0;hPre2=0;if(scr==='deco'){prev=prev&&prev.k==='my'&&dtabK()==='my'?myPv(prev.id,prev.src):null;if(rec)rcFloor();renderDeco()}snd('tap')}
const FLNOW=()=>F2V?F3||2:1,FLNEXT=()=>{const top=BIZ.f4Of(save)?4:BIZ.f3Of(save)?3:BIZ.f2Of(save)?2:1,c=FLNOW();return c>=top?1:c+1};
function buildF3(){const first=!BIZ.f3Of(save),nx=BIZ.f3Next(save);if(!nx)return;if(save.coins<nx.p){toast('코인이 부족해요! 🪙'+fmtS(nx.p-save.coins)+' 모자라요');snd('no');return}
 if(!BIZ.buyF3(save))return;const mv=stClr();store();snd('fanfare');if(window.JUICE)JUICE.confetti(160);prev=null;
 if(first){F2V=true;F3=3;IS.resetPan();IS.reset();hPre2=0;dsel=null;toast('🏢 3층이 생겼어요! 왼쪽 버튼으로 1층·2층·3층을 오가요'+(mv?' · 계단 자리 가구는 📦 보관함에':''))}
 else toast('🏢 3층이 '+save.f3+'×'+save.f3+'로 넓어졌어요! ✨ 매력 상한 +'+Math.round(BIZ.F3CH[save.f3]*100)+'%p'+(mv?' · 계단 자리 가구는 📦 보관함에':''));
 if(scr==='deco')renderDeco();else if(scr==='up')renderUp(true);bizBtn()}
/* 🌙 12/29 네 번째 공간: 처음엔 옥상 정원 / 4층 중에 골라요 (모양은 나중에 공짜로 바꿔요) */
function openF4(){const q=BIZ.f4Next(save);if(!q||BIZ.f4Of(save))return;const no=save.coins<q.p,cd=(r,t,d)=>'<button class="r4b" data-r4="'+r+'"><canvas width="360" height="330"></canvas><b>'+t+'</b><small>'+d+'</small></button>';
 bzShow('🌙','3층 위에 무엇을 만들까요?','<p class="ht" style="text-align:center;margin:0 0 8px">🪙 <b>'+fmtS(q.p)+'</b> · 5×5부터 11×11까지 넓혀요<br>'+(no?'코인이 '+fmtS(q.p-save.coins)+' 모자라요':'고르면 바로 지어요 · 나중에 공짜로 바꿀 수 있어요')+'</p><div class="r4r">'+cd(1,'옥상 정원','하늘과 마을이 보여요<br>벽 장식은 못 걸어요')+cd(0,'4층','벽지·바닥을 고르고<br>벽 장식도 걸어요')+'</div><p class="ht" style="text-align:center;margin:8px 0 0">꾸미기 점수만 올라요. 손님·수입은 그대로예요.</p>','다음에',()=>{});
 /* 고르기 전에 실제 모습을 작게 그려 보여줘요 (그림이 받아질 때까지 몇 번) */const PV=[...$('bzb').querySelectorAll('.r4b canvas')].map((c,i)=>{const x=c.getContext('2d');return{x,I:ISO(x,ART(x,{shape:()=>save.eq.shape|0})),lk:Object.assign(look(null),{f2v:true,rf:!i,fl:4,n:5,st:true})}}),FT=[{k:'rf_tent',x:1,y:1,d:0},{k:'rf_fire',x:3,y:2,d:0},{k:'rf_scope',x:1,y:3,d:0}],FT2=[{k:'plant',x:0,y:0,d:0},{k:'table',x:2,y:2,d:0}];let pn=0;const pd_=()=>{if(!PV[0].x.canvas.isConnected||$('bz').style.display==='none'||pn++>14)return;PV.forEach((q,i)=>{q.x.setTransform(1,0,0,1,0,0);q.x.scale(.8,.8);try{q.I.draw(1,q.lk,i?FT2:FT,{top:0,bottom:380,fit:true,noCust:true})}catch(e){}});setTimeout(pd_,250)};pd_();
 $('bzb').querySelectorAll('[data-r4]').forEach(b=>b.onclick=()=>{if(Date.now()-(bzShow.t||0)<400)return;const p=BIZ.f4Next(save);if(p&&save.coins<p.p){toast('코인이 부족해요! 🪙'+fmtS(p.p-save.coins)+' 모자라요');snd('no');return}bzHide();buildF4(+b.dataset.r4)})}
function buildF4(rf){const first=!BIZ.f4Of(save),nx=BIZ.f4Next(save);if(!nx)return;if(first&&rf==null){openF4();return}if(save.coins<nx.p){toast('코인이 부족해요! 🪙'+fmtS(nx.p-save.coins)+' 모자라요');snd('no');return}
 if(!BIZ.buyF4(save,rf))return;const mv=stClr(),nm4=FNM(4),mt=mv?' · 계단 자리 가구는 📦 보관함에':'';store();snd('fanfare');if(window.JUICE)JUICE.confetti(180);prev=null;
 if(first){F2V=true;F3=4;fcat=FCAT.length-1;IS.resetPan();IS.reset();hPre2=0;dsel=null;toast((rf?'🌙 옥상 정원이':'🏢 4층이')+' 생겼어요! 왼쪽 버튼으로 오가요'+mt);if(scr==='up'){openDeco('home',true);bizBtn();return}}
 else toast((save.r4?'🌙 ':'🏢 ')+nm4+'이 '+save.f4+'×'+save.f4+'로 넓어졌어요! 🎉'+mt);
 if(scr==='deco')renderDeco();else if(scr==='up')renderUp(true);bizBtn()}
/* 층 ↔ 옥상 바꾸기: 가구는 그대로, 옥상엔 벽이 없으니 벽 장식만 보관함으로 */
function swapF4(){if(!BIZ.f4Of(save))return;save.r4=save.r4?0:1;let c=0;if(save.r4){const L=(save.fur4||[]).filter(it=>IS.WK[it.k]);L.forEach(it=>{keepS(it);c++});save.fur4=(save.fur4||[]).filter(it=>!L.includes(it))}prev=null;dsel=null;dpick=null;IS.reset();hPre2=0;store();snd('fanfare');if(window.JUICE)JUICE.confetti(90);toast(save.r4?'🌙 옥상 정원으로 바꿨어요'+(c?' · 벽 장식 '+c+'개는 📦 보관함에':''):'🏢 4층으로 바꿨어요');renderDeco()}
let flbK='';function flbSync(){const b=$('flb');if(!b)return;const hm=scr==='home'&&$('hm').style.display==='block',vis=scr==='visit'&&vd&&((vd.eq&&vd.eq.f2)|0)>=5,on=vis||BIZ.f2Of(save)>0&&(hm||(scr==='deco'&&!dMed&&dtabK()!=='skin')),up=vis?vFL:FLNOW(),k=on+'|'+up+'|'+scr+(save.r4|0);if(k===flbK)return;flbK=k;b.style.display=on?'block':'none';if(!on)return;if(vis){const c=vFL||1,nx=c>=vTop()?1:c+1;b.textContent=(nx===1?'⬇️ ':'⬆️ ')+(nx===4&&vf4&&vf4.r?'옥상':nx+'층')}else{const nx=FLNEXT();b.textContent=(nx===1?'⬇️ ':'⬆️ ')+FNM(nx)}b.style.top=(scr==='deco'?H-DPH-50:scr==='visit'?560+EXT:hmFlbY)+'px'}
/* 🧱 11/14 VOC '가구 더 놓고 싶은데 어떻게 넓혀요?': 빈 칸이 적으면 넓히기로 안내 */
function freeN(){const n=RMN(),L=FUR();let c=0;for(let x=0;x<n;x++)for(let y=0;y<n;y++){if(!IS.inRoom(x,y,n)||IS.isCounter(x,y)||IS.isPath(x,y,n)||(o=>o&&!IS.isDeck(o))(IS.occAt(L,x,y)))continue;c++}return c}
const canGrow=()=>F2V?!!BIZ['f'+(F3||2)+'Next'](save):save.room<11;
function dbtn(id,label,cls,fn){const b=$(id);b.textContent=label;b.className=cls||'';b.onclick=fn||null}
function renderDeco(){$('da3').style.display='none';thFix();const tabs=DT(),tk=dtabK();
 {const pd=pendList();/* 12/25 담아 둔 게 있으면 글이 두 줄로 꺾였어요 → 글씨를 조금 줄이고 큰 수는 만 단위로 */['dcw','dci'].forEach(q=>$(q).style.fontSize=pd.n?'15px':'');$('dcw').textContent='🪙 '+(pd.n&&save.coins>=1e6?fmtS(save.coins):fmt(save.coins))+(pd.n?' · 🛒'+pd.n+' −'+(pd.sum>=1e5?fmtS(pd.sum):fmt(pd.sum)):'')+(window.MEDAL&&!pd.n&&MEDAL.get().n?' · 🏅'+MEDAL.get().n:'')}$('dci').textContent=dMed?'🔥 챌린지에서 모아요':'✨ 매력 +'+Math.round(charmBonus()*100)+'%';if(dMed&&window.MEDAL)$('dcw').textContent='🏅 메달 '+MEDAL.get().n+'개';
 const T=$('dtabs');T.innerHTML='';const tight=!dMed&&tk==='fur'&&canGrow()&&freeN()<=4;tabs.forEach((x,i)=>{const b=document.createElement('button');b.textContent=x.n+(tight&&x.k==='room'?' ❗':'');if(i===dtab)b.className='on';b.onclick=()=>{dtab=i;dsub=0;prev=null;dsel=null;dpick=null;dghost=null;dmul=null;rec=null;$('dl').scrollLeft=0;renderDeco()};T.appendChild(b)});
 if(rec&&(tk!=='fur'||dMed||dsel||dpick||dmul))rec=null;adShow();if(rec){rcRender();return}
 {const S=$('dsub'),g=DT()[dtab];S.innerHTML='';S.style.display=!dMed&&(g.sl||g.k==='fur')?'flex':'none';if(g.k==='fur')FCAT.forEach((c,j)=>{if(c.k==='roof'&&!BIZ.f4Of(save))return;const b=document.createElement('button');b.textContent=c.n;if(j===fcat)b.className='on';b.onclick=()=>{fcat=j;dpick=null;$('dl').scrollLeft=0;renderDeco()};S.appendChild(b);
   /* 고른 묶음 바로 뒤에 작은 칸 */if(j===fcat&&FSUB[c.k])FSUB[c.k].forEach((q,m)=>{const e=document.createElement('button');e.textContent=q.n;e.className='sub'+(m===fsub[c.k]?' on':'');e.onclick=()=>{fsub[c.k]=m;dpick=null;$('dl').scrollLeft=0;renderDeco()};S.appendChild(e)})});
   /* 고른 묶음과 작은 칸이 보이게 줄을 밀어 둬요 */if(g.k==='fur'&&(FSUB[FCAT[fcat].k]||FCAT[fcat].k==='roof')){const on=S.children[fcat];if(on)S.scrollLeft=Math.max(0,on.offsetLeft-8)}if(g.sl)g.sl.forEach((k,j)=>{const sl=SLOTS.find(x=>x.k===k),b=document.createElement('button');b.textContent=sl.n;if(j===dsub)b.className='on';b.onclick=()=>{dsub=j;prev=null;$('dl').scrollLeft=0;renderDeco()};S.appendChild(b)})}
 const L=$('dl'),sl0=L.scrollLeft;L.innerHTML='';
 const card=(e,n,sub,cls,fn)=>{const b=document.createElement('button');b.className='cd '+(cls||'');b.innerHTML='<b>'+e+'</b>'+n+'<small>'+sub+'</small>';b.onclick=fn;L.appendChild(b)};
 let msg='';
 if(tk==='fur'){
  const fc=FCAT[fcat].k,fcard=f=>{if(f.gift&&!(save.inv[f.k]|0))return;const sp=spare(f.k),lk=sp>0?null:lockOf(f),pl=placed(f.k),b=document.createElement('button');b.className='cd fu'+(dpick===f.k?' on':'')+(lk?' lk':'');
   b.innerHTML='<img src="'+thumbOf(f.k)+'" alt=""'+(TI.imgReady(f.k)?'':' data-k="'+f.k+'"')+'><span class="fn"></span><small class="fp">'+(lk?lk.replace(' 등급','부터'):sp>0?'📦 보관 '+sp+'개':'🪙 '+fmt(f.p))+'</small><i class="fs">✨+'+(Math.floor(ptV(f.p)/100)+(pl?0:KIND_PT))+'</i>'+(pl?'<i class="fpl">놓음 '+pl+'</i>':isNewF(f.k)&&!(save.inv[f.k]|0)?'<i class="fnw">NEW</i>':'');b.querySelector('.fn').textContent=f.n;{/* 🐾 이 가구를 좋아하는 특별 손님 */const g=vgOk()?VG.fan(save,f.k):null;if(g){const v=document.createElement('span');v.className='fvg'+((VG.st(save).m[g.k]|0)?'':' no');v.innerHTML='<img src="'+VG.img(g.k)+'" alt="">';b.appendChild(v)}}
   b.onclick=()=>{if(lk){toast(f.xm?'🎄 12월 한정 가구는 12월에만 살 수 있어요 (산 건 언제든 놓아요)':lk.replace('🔒 ','')+'이 되면 살 수 있어요');snd('no');return}dpick=dpick===f.k?null:f.k;dsel=null;dmul=null;renderDeco()};L.appendChild(b)};
  if(fc==='set')IS.SETS.forEach(st=>{const its=IS.FUR.filter(f=>f.set===st.k),hv=its.filter(f=>placed(f.k)>0).length,h=document.createElement('div');h.className='cdh'+(hv===its.length?' done':'');h.innerHTML='<b></b><small>'+hv+'/'+its.length+(hv===its.length?' 완성! ✨+'+(st.b||IS.SET_BONUS):' · 다 놓으면 ✨+'+(st.b||IS.SET_BONUS))+'</small>';h.querySelector('b').textContent=st.n;L.appendChild(h);its.forEach(fcard)});
  else if(fc==='own'){/* 11/19 VOC: 보관함에 남은 게 없는(다 놓았거나 팔아서 0개) 가구는 안 보여요 — 놓은 가구는 가게에서 눌러 골라요 */const my=IS.FUR.concat(IS.WFUR).filter(f=>spare(f.k)>0).sort((a,b)=>b.p-a.p);if(my.length)my.forEach(fcard);else{const h=document.createElement('div');h.className='cdh';h.innerHTML='<b>보관함이 비었어요</b><small>산 가구를 📦 보관하면 여기 모여요 · 놓은 가구는 가게에서 눌러 골라요</small>';L.appendChild(h)}}
  else if(fc==='new'){/* 12/18 가장 최근에 나온 가구부터 (같은 날이면 싼 것부터) */const nD=k=>{const p=NEWP.find(([q])=>k.indexOf(q)===0);return p?p[1]:XMN},nl=IS.FUR.concat(IS.WFUR).filter(f=>isNewF(f.k)).sort((a,b)=>(lockOf(a)?1:0)-(lockOf(b)?1:0)||nD(b.k)-nD(a.k)||a.p-b.p);if(nl.length)nl.forEach(fcard);else{const h=document.createElement('div');h.className='cdh';h.innerHTML='<b>지금은 새 가구가 없어요</b><small>새 가구가 나오면 2주 동안 여기 모여요</small>';L.appendChild(h)}}
  else if(fc==='wall')IS.WFUR.forEach(fcard);
  else if(fc==='roof')IS.FUR.filter(f=>f.r4).sort((a,b)=>a.p-b.p).forEach(fcard);
  else if(FSUB[fc]){const q=FSUB[fc][fsub[fc]]||FSUB[fc][0];IS.FUR.filter(f=>f.c!=='stair'&&q.f(f)).sort((a,b)=>a.p-b.p).forEach(fcard)}
  else IS.FUR.filter(f=>f.c===fc).sort((a,b)=>a.p-b.p).forEach(fcard);
  const f=dsel&&IS.CK(dsel.k),wsel=dsel&&IS.WK[dsel.k],wpk=dpick&&IS.WK[dpick];
  $('da3').style.display='';const sellK=!dsel&&dpick&&spare(dpick)>0&&f0(dpick).p>0&&!f0(dpick).stp&&!f0(dpick).gift?dpick:null;
  if(sellK){const F=f0(sellK),v=Math.floor(F.p/2);dbtn('da3','💰 팔기 🪙'+fmtS(v),'go',()=>{if(spare(sellK)<=0)return;/* 🔢 11/14 VOC: 수량 골라 팔기 (★ 강화한 건 맨 나중에 팔려요) */const mx=spare(sellK),nst=(save.stS&&save.stS[sellK]||[]).length;JUICE.ask('💰 '+F.n+' 팔기','보관함에 있는 걸 1개당 산 값의 절반 🪙'+fmt(v)+'에 팔아요 (보관 '+mx+'개)'+(nst?' · ★ 강화한 '+nst+'개는 맨 나중에 팔려요':''),'💰 1개 팔기 🪙'+fmt(v),n=>{n=Math.max(1,Math.min(n|0||1,spare(sellK)));if(spare(sellK)<=0)return;save.inv[sellK]=(save.inv[sellK]|0)-n;if(save.inv[sellK]<=0)delete save.inv[sellK];save.coins+=v*n;
   const Ls=save.stS&&save.stS[sellK];if(Ls&&Ls.length>Math.max(0,spare(sellK))){Ls.sort((a,b)=>a-b);while(Ls.length>Math.max(0,spare(sellK)))Ls.shift();if(!Ls.length)delete save.stS[sellK]}
   if(spare(sellK)<=0)dpick=null;store();snd('coins');toast('💰 '+F.n+' '+n+'개 팔았어요 +🪙'+fmt(v*n));renderDeco();bizBtn()},'그만두기',()=>{},null,null,{max:mx,lab:n=>'💰 '+n+'개 팔기 🪙'+fmt(v*n)})})}
  else{/* ✨ 11/14 VOC: 강화권이 있어도 코인/강화권 중 고르기 (싼 가구에 강화권이 자동으로 써지지 않게) */const it=dsel,sv=it?it.s|0:0,tk=(save.tix|0)>0,c=it?stCost(it):0;dbtn('da3',!it?'✨ 강화'+(tk?' 🎫'+save.tix:''):sv>=3?'✨ ★3 최고':'✨ ★'+(sv+1)+' 🪙'+fmtS(c),it&&sv<3?'go':'dis',()=>{if(!it||sv>=3)return;if(it.pend){toast('🛒 먼저 사야 강화할 수 있어요 (✔ 완료)');snd('no');return}
   const okC=save.coins>=c;if(!tk&&!okC){toast('코인이 부족해요! 🪙'+fmt(c));snd('no');return}const F=IS.CK(it.k),gain=Math.floor(ptV(F.p)*(STS[sv+1]-STS[sv])/200);
   const up=byTk=>{if((it.s|0)!==sv)return;if(byTk){if((save.tix|0)<=0)return;save.tix--}else{if(save.coins<c){toast('코인이 부족해요! 🪙'+fmt(c));snd('no');return}save.coins-=c}it.s=sv+1;store();snd('win');JUICE.confetti(50);IS.bounce(it);toast('✨ '+F.n+' ★'+it.s+'! 꾸미기 +'+fmt(gain)+(byTk?' · 🎫 남은 '+save.tix+'장':''));renderDeco()};
   const msg='반짝이가 붙고 꾸미기 ✨+'+fmt(gain)+(tk?' · 🎫 강화권은 비싼 가구의 높은 별에 쓰면 이득이에요':'');
   if(tk)JUICE.ask('✨ '+F.n+' ★'+(sv+1)+' 강화',msg,'🎫 강화권 1장 쓰기 (남은 '+save.tix+'장)',()=>up(1),'그만두기',()=>{},okC?'🪙 코인 '+fmt(c)+' 쓰기':null,()=>up(0));
   else JUICE.ask('✨ '+F.n+' ★'+(sv+1)+' 강화','🪙'+fmt(c)+' · '+msg,'✨ 강화하기',()=>up(0),'그만두기',()=>{})})}
  if(dmul){const fl=FUR(),L=[...dmul].filter(q=>fl.includes(q));dmul=new Set(L);const nn=L.length;
   dbtn('da1','✖ 그만두기','',()=>{dmul=null;snd('tap');renderDeco()});
   dbtn('da3','☑️ 이 층 다 고르기','go',()=>{FUR().forEach(q=>{if(IS.FK[q.k]||IS.WK[q.k])dmul.add(q)});snd('tap');renderDeco()});
   dbtn('da2','📦 '+nn+'개 보관',nn?'go':'dis',()=>{const fl2=FUR(),G=[...dmul].filter(q=>fl2.includes(q));if(!G.length)return;const nst=G.filter(q=>q.s&&!q.pend).length;
    JUICE.ask('📦 '+G.length+'개 보관','고른 가구 '+G.length+'개를 보관함에 넣어요 · 언제든 다시 놓을 수 있어요'+(nst?' · ★ 강화도 그대로 남아요':''),'📦 '+G.length+'개 보관하기',()=>{const S=new Set(G.filter(q=>FUR().includes(q)));S.forEach(q=>keepS(q));setFUR(FUR().filter(q=>!S.has(q)));dmul=null;dsel=null;store();snd('place');toast('📦 '+S.size+'개를 보관함에 넣었어요');renderDeco()},'그만두기',()=>{})});
   msg=nn?'📦 '+nn+'개 골랐어요 · 더 톡 = 고르기 · 다시 톡 = 빼기':'📦 보관할 가구를 톡톡 골라요 (벽 장식도 돼요)'}
  else{
  dbtn('da1','↻ 돌리기',f&&f.rot?'go':'dis',()=>{if(dsel&&IS.FK[dsel.k].rot){const nd=IS.nextRot(FUR(),dsel,RMN());if(nd==null){toast('🚧 돌릴 자리가 없어요 (2칸 가구)');snd('no');return}dsel.d=nd;store();snd('tap')}});
  dbtn('da2',dsel?'📦 보관':'📦 여러 개 보관',dsel||!dpick?'':'dis',()=>{if(!dsel){if(dpick)return;dmul=new Set();snd('tap');renderDeco();return}const it=dsel,F0=f0(it.k),keep=()=>{if(!FUR().includes(it))return;keepS(it);setFUR(FUR().filter(q=>q!==it));if(dsel===it)dsel=null;store();snd('tap');renderDeco()};
   /* 💰 11/14 VOC: 되팔기를 찾기 쉽게 — 📦을 누르면 보관/팔기 고르기 (값은 산 값의 절반, ★ 강화는 못 돌려받아요) */const v=F0&&F0.p>0&&!it.pend&&!F0.stp?Math.floor(F0.p/2):0;if(!v){keep();return}
   JUICE.ask('📦 '+F0.n+(it.s?' ★'+it.s:''),'보관하면 언제든 다시 놓을 수 있어요 · 팔면 산 값의 절반 🪙'+fmt(v)+(it.s?' · ⚠️ ★ 강화는 돌려받지 못해요':''),'📦 보관하기',keep,'그만두기',()=>{},'💰 팔기 🪙'+fmt(v),()=>{if(!FUR().includes(it))return;const I=save.inv[it.k]|0,P=placed(it.k);setFUR(FUR().filter(q=>q!==it));if(dsel===it)dsel=null;/* 보관함 개수는 그대로 (산 개수에서 1개 빼기) */if(I>=P){save.inv[it.k]=I-1;if(save.inv[it.k]<=0)delete save.inv[it.k]}save.coins+=v;store();snd('coins');toast('💰 '+F0.n+' 팔았어요 +🪙'+fmt(v));renderDeco()})});
  }
  if(!dmul)msg=wsel?f.n+' 골랐어요 · 다른 빈 벽 칸 톡 = 옮기기 · 📦 = 떼기':wpk?(spare(dpick)>0?f0(dpick).n+' 걸 벽 칸(초록)을 톡! (보관함 '+spare(dpick)+'개)':f0(dpick).n+' 걸 벽 칸(초록)을 톡! 걸면 🪙'+fmt(f0(dpick).p)):fc==='wall'&&!dsel?'벽 장식을 고르고 초록 벽 칸을 톡! · 가게를 넓히면 벽 칸도 늘어요':dsel?f.n+(dsel.s?' ★'+dsel.s:'')+' 골랐어요 · 한 번 더 톡 = 돌리기 · 끌거나 빈 칸 톡 = 옮기기':dpick?(spare(dpick)>0?IS.FK[dpick].n+' 놓을 칸을 톡! (보관함 '+spare(dpick)+'개)':IS.FK[dpick].n+' 놓을 칸을 톡! 놓으면 🪙'+fmt(IS.FK[dpick].p)):((save.dHint|0)<3?'가구를 고르고 바닥을 톡! · 놓인 가구 톡 = 고르기 · 🚪🧾 칸만 비워요':'');
  if(dpick&&!dmul&&!wpk&&vgOk()){const g=VG.fan(save,dpick);if(g){const n=VG.st(save).m[g.k]|0;msg='🐾 '+(n?g.n+jo(g.n,'이','가'):'아직 못 만난 손님이')+' 좋아하는 가구예요 · 놓을 칸을 톡!'+(spare(dpick)>0?'':' 🪙'+fmt(IS.FK[dpick].p))}}
  if(tight&&!dsel&&!wsel&&!dmul&&fc!=='wall'){const fn_=freeN();msg=(fn_?'🧱 빈 칸 '+fn_+'개 남았어요':'🧱 빈 칸이 없어요')+' → 📐 넓히기로 가게를 넓혀요'}}
 else if(tk==='room'&&F2V){const f2=UPN(),TBL=BIZ['F'+(F3||2)+'ROOM'],CH=F3?BIZ.F3CH:BIZ.F2CH,MU=F3?BIZ.F3MUL:BIZ.F2MUL,FL=FLN(),nxF=()=>BIZ['f'+(F3||2)+'Next'](save),bld=()=>F3===4?buildF4():F3?buildF3():buildF2();if(F3===4){$('da3').style.display='';dbtn('da3',save.r4?'🏢 4층으로 바꾸기':'🌙 옥상으로 바꾸기','',swapF4)}
  TBL.forEach(r=>{const own=f2>=r.n;card('🏢',r.n+'×'+r.n,own?(f2===r.n?'지금 크기':'✅'):'🪙'+fmtS(r.p),(prev&&prev.k==='room2'&&prev.id===r.n?'on':f2===r.n?'eq':''),()=>{prev=own?null:{k:'room2',id:r.n};renderDeco()})});
  if(prev&&prev.k==='room2'){const r=TBL.find(q=>q.n===prev.id),seq=r.n===f2+1;dbtn('da1',!seq?'먼저 '+(f2+1)+'×'+(f2+1):'🏢 넓히기 🪙'+fmtS(r.p),seq?'go':'dis',()=>{if(seq)bld()});msg=F3===4?(save.r4?'🌙 ':'🏢 ')+FL+' '+r.n+'×'+r.n+' · 꾸밀 곳 '+r.n*r.n+'칸 (손님·수입은 그대로)':'🏢 '+FL+' '+r.n+'×'+r.n+' · ✨ 매력 상한 +'+Math.round(CH[r.n]*100)+'%p · 🐾 손님 +'+Math.round(MU[r.n]*100)+'%'}
  else if(!F3&&!BIZ.f2Next(save)&&BIZ.f3Next(save)&&!BIZ.f3Of(save)){const q=BIZ.f3Next(save);dbtn('da1','🏢 3층 올리기 🪙'+fmtS(q.p),save.coins>=q.p?'go':'',buildF3);msg='2층이 가장 넓어요! 🏢 3층을 올리면 꾸밀 곳이 생기고 매력 +'+Math.round(BIZ.F3CH[5]*100)+'%p · 손님 +'+Math.round(BIZ.F3MUL[5]*100)+'%'}
  else if(!F3&&!BIZ.f2Next(save)&&BIZ.f3Of(save)){dbtn('da1','⬆️ 3층 꾸미러 가기','go',()=>setFL(3));msg='가장 넓은 2층이에요 🎉 3층은 3층에서 넓혀요'}
  else if(F3===3&&!BIZ.f3Next(save)&&!BIZ.f4Of(save)){const q=BIZ.f4Next(save);dbtn('da1','🌙 위에 더 짓기 🪙'+fmtS(q.p),save.coins>=q.p?'go':'',openF4);msg='3층이 가장 넓어요! 그 위에 옥상 정원이나 4층을 지을 수 있어요'}
  else if(F3===3&&!BIZ.f3Next(save)){dbtn('da1','⬆️ '+FNM(4)+' 꾸미러 가기','go',()=>setFL(4));msg='가장 넓은 3층이에요 🎉 '+FNM(4)+'은 '+FNM(4)+'에서 넓혀요'}
  else{const nx=nxF();dbtn('da1',nx?'다음: '+nx.n+'×'+nx.n:'최대 크기예요!','dis');msg=nx?'카드를 눌러 넓어진 '+FL+'을 미리 봐요':'가장 넓은 '+FL+'이에요 🎉'}
  dbtn('da2','✔ 완료','',()=>$('dx').click())}
 else if(tk==='room'){
  IS.ROOM.forEach(r=>{const own=save.room>=r.n,lk=!own&&r.g>grade()?'🔒 '+GR[r.g].n:null;card('📐',r.n+'×'+r.n,own?(save.room===r.n?'지금 크기':'✅'):lk?lk.replace('🔒 ',''):'🪙'+fmt(r.p),(prev&&prev.k==='room'&&prev.id===r.n?'on':save.room===r.n?'eq':'')+(lk?' lk':''),()=>{prev=own?null:{k:'room',id:r.n};renderDeco()})});
  const nx=IS.ROOM.find(r=>r.n===save.room+1);
  if(prev&&prev.k==='room'){const r=IS.ROOM.find(q=>q.n===prev.id),lk=r.g>grade(),seq=r.n===save.room+1;
   dbtn('da1',lk?'🔒 '+GR[r.g].n+' 등급':!seq?'먼저 '+(save.room+1)+'×'+(save.room+1):'📐 넓히기 🪙'+fmt(r.p),lk||!seq?'dis':'go',()=>{if(lk||!seq)return;if(save.coins<r.p){toast('코인이 부족해요!');snd('no');return}save.coins-=r.p;save.room=r.n;prev=null;IS.reset();store();snd('fanfare');if(window.JUICE)JUICE.confetti(120);toast('가게가 '+r.n+'×'+r.n+'로 넓어졌어요! 🎉 알바 Lv'+BIZ.STCAP[r.n]+'·매력 '+Math.round(BIZ.CHCAP[r.n]*100)+'%까지');renderDeco();bizBtn()});{const q=BIZ.PLACE[r.n];msg=q.e+' '+q.n+' · 보증금 🪙'+fmt(r.p)+' · 월세 '+fmt(q.rent)+'/시간 (사면 0원) · 손님 +'+Math.round((q.mul-1)*100)+'% · 👥 알바 Lv'+BIZ.STCAP[r.n]+'까지 · ✨ 매력 '+Math.round(BIZ.CHCAP[r.n]*100)+'%까지'}}
  else if(!nx&&BIZ.f2Next(save)&&!BIZ.f2Of(save)){const q=BIZ.f2Next(save);dbtn('da1','🏢 2층 올리기 🪙'+fmtS(q.p),save.coins>=q.p?'go':'',buildF2);msg='1층이 가장 넓어요! 🏢 2층을 올리면 꾸밀 곳이 생기고 매력·손님이 더 올라요'}
  else if(!nx&&BIZ.f2Of(save)){dbtn('da1','⬆️ 2층 꾸미러 가기','go',()=>setF2V(true));msg='가장 넓은 1층이에요 🎉 2층은 2층에서 넓혀요'}
  else{dbtn('da1',nx?'다음: '+nx.n+'×'+nx.n:'최대 크기예요!','dis');msg=nx?'카드를 눌러 넓어진 모습을 미리 봐요':'가장 넓은 가게예요 🎉'}
  dbtn('da2','✔ 완료','',()=>$('dx').click())}
 else if(tk==='my'){const sel=prev&&prev.k==='my'?prev.id:-1;
  for(let i=0;i<4;i++){const D=myGet(i);if(i===3&&!D)continue;card(D&&D.p&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(D.p)?'<img src="'+D.p+'" alt="" style="width:84px;height:60px;object-fit:cover;border-radius:9px;display:block;margin:0 auto 2px">':'<span style="display:flex;align-items:center;justify-content:center;width:84px;height:60px;margin:0 auto 2px;border-radius:9px;border:2px dashed #c9a06a;font-size:26px;color:#b07a40">'+(i===3?'↶':D?'▦':'＋')+'</span>',i===3?'바꾸기 전':(i+1)+'번',D?(D.f&&BIZ.f2Of(save)>0?FNM(D.f)+'에서 · ':myDay(D)+' · ')+myCnt(D)+'개':'비어 있어요',sel===i?'on':'',()=>{prev=sel===i?null:myPv(i,mySrc(i));snd('tap');renderDeco()})}
  const D=sel>=0?myGet(sel):null,src=prev&&prev.src|0,here=FLNOW();
  if(D&&sel<3&&BIZ.f2Of(save)>0){const S=$('dsub');S.style.display='flex';[1,2,3,4,0].forEach(q=>{if(q>1&&!D[' abcd'[q]]&&!D['e'+q])return;const b=document.createElement('button');b.textContent=q?FNM(q)+' 모습':'🏢 가게 전체';if(q===src)b.className='on';b.onclick=()=>{prev=myPv(sel,q);snd('tap');renderDeco()};S.appendChild(b)})}
  if(sel<0){dbtn('da1','🪄 바꾸기','dis');dbtn('da2','✔ 완료','',()=>$('dx').click());msg='칸을 골라 지금 모습을 저장하거나, 저장한 모습으로 한 번에 바꿔요'}
  else{if(D&&mySame(prev))dbtn('da1','지금과 같아요','dis',()=>{toast(sel<3&&BIZ.f2Of(save)>0?'지금 '+FNM(here)+'이 이미 이 모습이에요 · 위에서 다른 층 모습을 골라 보세요':'지금 가게가 이미 이 모습이에요')});else if(D)dbtn('da1',src?'🪄 '+FNM(here)+'에 적용':'🪄 싹 바꾸기','go',()=>{if(pendList().n){toast('🛒 담아 둔 가구를 먼저 ✔ 완료로 계산해 주세요');snd('no');return}const n=src?prev.r.bor:0;if(!n){myApply(sel,src,true);return}
    JUICE.ask('🪄 '+here+'층에 적용할까요?','이 모습에 쓰는 가구 '+n+'개를 다른 층에서 쓰고 있어요. 가져오면 그 층에서는 빠져요 (되돌리기 돼요)','남는 가구로만 꾸미기',()=>myApply(sel,src,false),'📦 가져와서 똑같이',()=>myApply(sel,src,true),'그만두기',()=>{})});else dbtn('da1','💾 여기에 저장','go',()=>mySave(sel));
   if(D&&sel<3){$('da3').style.display='';dbtn('da3','💾 덮어쓰기','',()=>mySave(sel))}
   dbtn('da2','↩ 닫기','',()=>{prev=null;renderDeco()});msg=D&&mySame(prev)?(sel<3&&BIZ.f2Of(save)>0?'지금 '+FNM(here)+'과 같은 모습이에요 · 위에서 다른 층 모습을 골라 보세요':'지금 가게와 같은 모습이에요'):D&&src?FNM(here)+'에 미리 보는 중'+(prev.r.bor?' · 다른 층 가구 '+prev.r.bor+'개를 써요':'')+(prev.r.miss?' · 없거나 안 맞는 가구 '+prev.r.miss+'개는 빠져요':'')+(prev.r.bor||prev.r.miss?'':' · 왼쪽 버튼으로 다른 층에도 볼 수 있어요'):D?'미리 보는 중'+(prev.r&&prev.r.miss?' · 지금 없는 가구 '+prev.r.miss+'개는 빠져요':' · 마음에 들면 🪄 싹 바꾸기'):'지금 꾸민 모습을 '+(sel+1)+'번에 저장해요 (가구·벽·바닥·외관까지)'}}
 else{const sl=SLOTS.find(x=>x.k===tk);
  slOrd(sl).forEach(([it,id])=>{if(dMed?!(it.m||it.off):it.m&&!save.own[sl.k].includes(id))return;const own=save.own[sl.k].includes(id),eqd=eqG(sl.k)===id,lk=own?null:lockOf(it),free=!it.p&&it.st&&!lk;
   card(it.img?'<img src="'+(it.img.indexOf('/')>=0?it.img:'img/bg_'+it.img+'.webp')+'" alt="" style="height:'+(sl.k==='skin'||sl.k==='fx'?52:38)+'px;display:block;margin:0 auto">':slotPic(sl.k,id)||it.e,it.n,eqd?'사용 중':own?'가지고 있어요':lk?lk.replace('🔒 ',''):free?'⭐ 보상':it.m?'🏅'+it.m+(sl.k==='skin'?' · '+(it.sz?SZN[it.sz].split(' ')[0]:skTxt(it)):''):'🪙'+fmt(it.p),(prev&&prev.k===sl.k&&prev.id===id?'on':eqd?'eq':'')+(lk?' lk':''),()=>{prev={k:sl.k,id};renderDeco()})});
  const id=prev&&prev.k===sl.k?prev.id:eqG(sl.k),it=sl.L[id],own=save.own[sl.k].includes(id),eqd=eqG(sl.k)===id,lk=own?null:lockOf(it),free=!it.p&&it.st&&!lk;
  if(eqd)dbtn('da1','✅ 사용 중','dis');
  else if(own)dbtn('da1','바꾸기','go',()=>{eqS(sl.k,id);prev=null;store();snd('tap');renderDeco()});
  else if(lk)dbtn('da1',lk,'dis');
  else if(it.m)dbtn('da1','🏅 메달 '+it.m+'개로 사기',window.MEDAL&&MEDAL.get().n>=it.m?'go':'dis',()=>{if(!window.MEDAL||!MEDAL.spend(it.m)){toast('🏅 메달이 부족해요! 챌린지에서 모아요 (가진 메달 '+(window.MEDAL?MEDAL.get().n:0)+')');snd('no');return}save.own[sl.k].push(id);eqS(sl.k,id);prev=null;store();snd('fanfare');if(window.JUICE)JUICE.confetti(120);toast('🏅 '+it.n+' 설치 완료!');renderDeco();syncShop()});
  else if(free)dbtn('da1','받기 🎁','go',()=>{save.own[sl.k].push(id);eqS(sl.k,id);prev=null;store();snd('win');renderDeco()});
  else dbtn('da1','사기 🪙'+fmt(it.p),save.coins>=it.p?'go':'dis',()=>{if(save.coins<it.p){toast('코인이 부족해요!');snd('no');return}save.coins-=it.p;save.own[sl.k].push(id);eqS(sl.k,id);prev=null;store();snd('buy');if(window.JUICE)JUICE.confetti(60);toast(it.n+' 설치 완료!');renderDeco()});
  dbtn('da2',prev?'↩ 되돌리기':'✔ 완료','',()=>{if(prev){prev=null;renderDeco()}else $('dx').click()});
  msg=it.sz?(prev&&!eqd?'미리 보는 중 · ':'')+'마을에서 '+(it.sz>1?'제일 크게':'더 크게')+' 보이는 '+SZN[it.sz]+'예요 · 외관 보너스는 그대로':it.m&&(it.a||it.h)?(prev&&!eqd?'미리 보는 중 · ':'')+'효과: '+(it.a?'손님 +'+it.a+'%':'')+(it.a&&it.h?' · ':'')+(it.h?'도와주기 수익 +'+it.h+'%':'')+' (쓰면 100% · 갖고만 있어도 30%) · 지금 합계 '+(t=>'👥+'+t.a+'% 🙋+'+t.h+'%')(skSum())+' / 최대 👥'+SKCAP.a+'% 🙋'+SKCAP.h+'%':prev&&!eqd?'미리 보는 중 · '+(it.m?'🏅 메달 전용':'매력 +'+charmOf(it)):tk==='wall'&&onRf()?'🌙 옥상엔 벽이 없어요 · 바닥을 골라 보세요':sl.n+' 고르기'}
 $('dmsg').textContent=msg;L.scrollLeft=sl0;/* 넓히기: 지금 크기 근처부터 보여요 */if(tk==='room'&&!prev&&!sl0){const e=L.querySelector('.eq');if(e)L.scrollLeft=Math.max(0,e.offsetLeft-90)}}
/* ---------- 🪄 자동 추천 (12/25 사용자 '가게 꾸미기 자동 추천 버튼 누르면 자동으로 일부 세팅 되게') ----------
   누르면 어울리는 자리 하나를 가게에 바로 미리 보여 주고, ✔ 놓기를 눌러야 진짜로 놓여요. 자리 고르기는 js/ad.js
   · 놓여 있던 가구·벽·바닥은 하나도 안 건드려요 (더하기만) · 보관함 가구를 먼저 써요
   · 새로 사는 가구는 담아 뒀다가 ✔ 완료 때 계산 (손으로 놓을 때와 똑같이) · 저절로 권하는 건 가진 코인의 30%까지만
   rec = {st 분위기, many 넉넉히, seed, skip 이미 보여 준 자리, near 톡 한 칸, L 분위기 목록, P 지금 추천, A 미리보기에 그릴 가구 전체, N 새 가구 Set, ch 매력[전,후], why, done 놓은 가구, t} */
let rec=null;
const adTop=()=>scr==='deco'&&!dMed&&dtabK()==='fur',adOn=()=>adTop()&&!rec&&!!save.name&&!f1Busy();
function adShow(){const b=$('adb'),c=$('adt'),on=adOn();b.style.display=on?'':'none';if(on)b.classList.toggle('pu',!(save.rcN|0));c.style.display=rec?'inline-block':'none';if(rec){const fl2=rec.many===2;c.innerHTML='<b></b><br><span></span>';c.firstChild.textContent=rec.done?'🎉 가구 '+rec.done.length+'개를 놓았어요':rec.P?'🪄 '+rec.why:'🧱 이 분위기로 놓을 자리가 없어요';c.lastChild.textContent=rec.done?'가구를 톡 하면 옮기거나 돌릴 수 있어요':rec.P?fl2?'손님 다니는 통로만 남기고 채웠어요':'빈 바닥을 톡 하면 그 자리로 옮겨 봐요':'아래에서 다른 분위기를 골라 보세요'}}
/* 가구마다 보관함 개수 f · 살 수 있으면 값 p (잠긴 것·선물·별 상점 것은 못 사요). 한 번 계산한 건 기억해요 */
function rcCan(){const pl={},M={};allFur().forEach(f=>pl[f.k]=(pl[f.k]|0)+1);return k=>{if(k in M)return M[k];if(IS.WK[k]&&onRf())return M[k]=null;const f=IS.CK(k);if(!f||save.f1&&!save.f1g&&save.f1.k===k)return M[k]=null;const n=Math.max(0,(save.inv[k]|0)-(pl[k]|0)),p=f.stp||f.gift||!(f.p>0)||lockOf(f)?null:f.p;return M[k]=n||p!=null?{f:n,p}:null}}
const rcAll=()=>Math.max(0,Math.floor(save.coins)-pendList().sum),rcBud=many=>{const m=rcAll();return Math.min(m,many?Math.max(8000,m*.5):Math.max(4000,m*.3))};
/* 분위기 목록: 📦 보관함 → 지금 가게와 어울리는 것 → 철에 맞는 것 → 가진 코인 안에서 좋은 것부터 → 코인을 더 쓰면 되는 것(r3) → 아직 모자란 것(r4) → 🔒(r5) */
function rcList(many){const can=rcCan(),bud=rcBud(many),all=rcAll(),L=[],here=FUR().filter(f=>!f.pend),md=AD.mood(here)||AD.mood(allFur().filter(f=>!f.pend)),se=['spring','sea','','xmas2'][seasonNow()],own=AD.ownN(IS,can);
 AD.ST.forEach(s=>{const c=AD.least({IS,can,st:s.k});let q=AD.quote({IS,can,st:s.k,money:bud}),r=2,m=bud,lk='',g=0;if(!q&&c<=all){m=Math.min(all,Math.max(bud,c*1.35));q=AD.quote({IS,can,st:s.k,money:m});r=3}
  if(!q){if(c<1e14)r=4;else{r=5;const mn=G=>G.map(IS.CK).filter(Boolean).sort((a,b)=>(lockOf(a)?1:0)-(lockOf(b)?1:0)||(a.g|0)-(b.g|0))[0],Z=[mn(s.c.concat(s.s)),mn(s.t)].filter(f=>f&&lockOf(f)).sort((a,b)=>(b.g|0)-(a.g|0));lk=(Z[0]&&lockOf(Z[0])||'🔒').replace(' 등급','부터');g=Z[0]?Z[0].g|0:9}}
  if(r===2)r=s.k===md?1:s.k===se?1.5:2;/* 꽉 채우기: 방을 그 분위기로 다 채울 코인이 되는 것부터 */if(many===2&&r<3&&AD.fillCost({IS,can,st:s.k},Math.sqrt(Math.max(4,RMN()*RMN()-here.length)))>bud)r=2.5;L.push({k:s.k,n:s.n,r,m,lk,g,c:r===4?c:q?q.cost:0,pc:q?q.k:AD.pics(s.k,()=>1)})});
 L.sort((a,b)=>a.r-b.r||(a.r===2?b.c-a.c:a.r===5?a.g-b.g:a.c-b.c));
 if(own>=3){const q=AD.quote({IS,can,st:'own',money:0});if(q)L.unshift({k:'own',n:'보관함 가구',r:0,m:0,lk:'',c:0,pc:q.k})}
 L.forEach(x=>x.why=x.r===0?'보관함에 있던 가구로 골랐어요':x.r===1?'지금 가게와 어울리는 걸로 골랐어요':x.r===1.5?(seasonNow()===3?'겨울에':seasonNow()===1?'여름에':'봄에')+' 어울리는 걸로 골랐어요':'가진 코인에 맞춰 골랐어요');return L}
const rcCur=()=>rec.L.find(x=>x.k===rec.st),
 rcPlan=(x,seed,skip,near)=>{IS.setFloor(F2V?1:0,BIZ.f2Of(save)>0,0);return AD.plan({IS,items:FUR(),n:RMN(),fl:F2V,can:rcCan(),st:x.k,many:rec.many,seed,skip,near,money:x.m})};
/* 추천 하나 만들기 → 됐는지. 카드에 값을 적으려고 미리 짜 둔 것(P0)이 있으면 그것부터 보여 줘요 */
function rcGo(){const R=rec,c=rcCur();if(!c)return false;let P=null;if(c.P0&&!R.near){P=c.P0;c.P0=null}else{P=rcPlan(c,R.seed,R.skip,R.near);if(!P&&R.skip.size){R.skip=new Set();P=rcPlan(c,R.seed,R.skip,R.near)}}if(!P)return false;
 R.done=null;R.P=P;R.t=performance.now();if(P.ids[0])R.skip.add(P.ids[0]);R.A=FUR().concat(P.add);R.N=new Set(P.add);c.c=P.cost;c.ex=1;const F=FUR(),n0=F.length,b=charmBonus();F.push(...P.add);R.ch=[b,charmBonus()];F.length=n0;P.add.forEach(q=>IS.bounce(q));return true}
/* 다른 카드의 값도 진짜로 놓아 본 값으로 (한꺼번에 하면 느린 폰이 멈칫해서 조금씩) */
let rcW=0;function rcFill(){clearTimeout(rcW);const R=rec;if(!R||R.done)return;rcW=setTimeout(()=>{if(rec!==R||R.done||scr!=='deco')return;const t0=performance.now(),d=$('dl').children;let left=false;
 R.L.forEach((x,i)=>{if(x.r>3||x.ex)return;if(performance.now()-t0>9){left=true;return}const P=rcPlan(x,R.seed,null,null);x.ex=1;if(P){x.P0=P;x.c=P.cost}else x.no=1;const e=d[i]&&d[i].querySelector('.fp');if(e){rcTxt(e,rcLab(x));d[i].classList.toggle('lk',!!x.no)}});if(left)rcFill()},40)}
/* 카드는 한 번 만든 걸 다시 쓰고, 가구 그림은 보이는 카드부터 조금씩 채워요 (17장을 매번 새로 만들면 느린 폰이 멈칫해요) */
const RCE={};let rcPW=0;
function rcTxt(e,t){if(e.rcT!==t){e.rcT=t;e.textContent=t}}
function rcCard(x){const key=x.k+'|'+x.pc.join();let b=RCE[key];if(!b){b=RCE[key]=document.createElement('button');b.innerHTML='<span class="rct">'+x.pc.map((k,j)=>'<img class="r'+j+'" alt="" data-rk="'+k+'">').join('')+'</span><span class="fn"></span><small class="fp"></small><i class="fnw">추천</i>'}return b}
function rcPics(){clearTimeout(rcPW);if(!rec||scr!=='deco')return;const t0=performance.now();let left=0;for(const im of $('dl').querySelectorAll('img[data-rk]')){const k=im.dataset.rk;if(!TI.imgReady(k)){left=left||1;continue}if(performance.now()-t0>12){left=2;break}im.src=thumbOf(k);im.removeAttribute('data-rk')}if(left)rcPW=setTimeout(rcPics,left===2?16:180)}
const rcLab=x=>x.r===5?x.lk:x.no?'자리가 없어요':x.c?'🪙 '+fmt(x.c)+(x.ex?'':'쯤'):'📦 공짜';
function rcOpen(){dsel=null;dpick=null;dmul=null;dghost=null;prev=null;const L=rcList(0),OK=L.filter(x=>x.r<4);
 if(!OK.length){const c=L.filter(x=>x.r===4)[0];toast(c?'코인이 부족해요! 🪙'+fmt(c.c-rcAll())+' 더 모으면 추천해 드릴게요':'아직 놓을 수 있는 가구가 없어요');snd('no');return}
 rec={many:0,seed:(Math.random()*997)|0,skip:new Set(),near:null,L,P:null,A:null,N:null,done:null,why:'',mis:null};let ok=false;
 /* 12/25 사용자 '빈 공간을 빽빽히': 채울 만한 코인이나 보관함 가구가 있으면 처음부터 꽉 채운 모습을 보여 줘요 */
 for(const m of rcAll()>=30000||AD.ownN(IS,rcCan())>=12?[2,0]:[0]){rec.many=m;rec.L=m?rcList(m):L;for(const x of rec.L.filter(x=>x.r<4).slice(0,6)){rec.st=x.k;rec.why=x.why;if(rcGo()){ok=true;break}}if(ok)break}
 if(!ok&&rcMis().length){ok=true;rec.P=rec.A=rec.N=null}
 if(!ok){rec=null;toast(canGrow()?'🧱 빈자리가 거의 없어요 · 가게를 넓히거나 가구를 📦 보관해 보세요':'🧱 이 층은 빈자리가 거의 없어요');snd('no');renderDeco();return}
 save.rcN=(save.rcN|0)+1;store();snd('place');$('dl').scrollLeft=0;renderDeco()}
/* 🪑 이미 놓인 의자 중 옆에 탁자가 있는데 딴 데를 보는 것 → 버튼을 누르면 자리는 그대로 두고 방향만 돌려요 (다시 누르면 되돌리기) */
const rcMis=()=>AD.misface(IS,FUR(),RMN());
function rcTurn(){const R=rec;if(R.mis){R.mis.forEach(q=>{if(FUR().includes(q.it)&&(q.it.d|0)===q.d)q.it.d=q.o});R.mis=null;store();snd('tap');toast('↩ 의자를 원래 방향으로 돌려놨어요')}
 else{const L=rcMis();if(!L.length)return;L.forEach(q=>{q.o=q.it.d|0;q.it.d=q.d;IS.bounce(q.it)});R.mis=L;store();snd('place');toast('🪑 의자 '+L.length+'개가 이제 탁자를 봐요')}renderDeco()}
function rcOff(){rec=null;snd('tap');$('dl').scrollLeft=0;renderDeco()}
/* 분위기 바꾸기 */
function rcSty(x){const R=rec;if(x.r===5){toast(x.lk.replace('🔒 ','')+' 살 수 있어요');snd('no');return}if(x.r===4){toast('코인이 부족해요! 🪙'+fmt(x.c-rcAll())+' 더 모으면 놓을 수 있어요');snd('no');return}
 if(R.done){R.done=null;R.L=rcList(R.many);const y=R.L.find(q=>q.k===x.k);if(!y||y.r>3){R.P=R.A=R.N=null;renderDeco();return}x=y;R.near=null}
 R.st=x.k;R.why=x.why;R.seed++;R.skip=new Set();if(rcGo())snd('place');else{R.P=R.A=R.N=null;snd('no')}renderDeco()}
/* 🎲 다음 분위기로 · 하나뿐이면 다른 자리로 */
function rcDice(){const R=rec,OK=R.L.filter(x=>x.r<4);if(!OK.length)return;R.near=null;R.seed++;const i=Math.max(0,OK.findIndex(x=>x.k===R.st));for(let j=1;j<=OK.length;j++){const x=OK[(i+j)%OK.length];if(x.k!==R.st)R.skip=new Set();R.st=x.k;R.why=x.why;if(rcGo()){snd('place');renderDeco();return}}R.P=R.A=R.N=null;snd('no');renderDeco()}
/* 빈 바닥을 톡 = 그 근처로 */
function rcTap(x,y){const R=rec;if(R.many===2)return;const q=IS.toTile(x,y);if(!R.st||!IS.inRoom(q.gx,q.gy,RMN()))return;const o=R.near,k=R.skip;R.near={x:q.gx,y:q.gy};R.skip=new Set();if(rcGo())snd('place');else{R.near=o;R.skip=k;snd('no')}renderDeco()}
function rcFloor(){const R=rec;R.mis=null;R.done=null;R.near=null;R.skip=new Set();R.L=rcList(R.many);const c=rcCur();if(!c||c.r>3||!rcGo()){R.P=R.A=R.N=null}}
/* ✔ 놓기: 보관함에 있으면 꺼내고(★ 그대로), 없으면 담아 두기 */
function rcPut(){const R=rec,P=R&&R.P;if(!P||R.done)return;const F=FUR(),had=IS.SETS.filter(q=>setDone(q.k)).map(q=>q.k);
 P.add.forEach(it=>{if(spare(it.k)>0){delete it.pend;const s0=grabS(it.k);if(s0)it.s=s0}else it.pend=1;F.push(it);IS.bounce(it)});
 R.done=P.add;R.A=null;R.t=performance.now();store();snd('place');if(window.JUICE)JUICE.confetti(36);const st=IS.SETS.find(q=>!had.includes(q.k)&&setDone(q.k));if(st)setTimeout(()=>{toast('🎉 '+st.n+' 완성! 꾸미기 ✨+'+(st.b||IS.SET_BONUS));snd('win')},300);renderDeco()}
/* ↩ 방금 놓은 것 빼기 → 미리보기로 */
function rcUndo(){const R=rec,D=R&&R.done;if(!D)return;const G=new Set(D.filter(it=>FUR().includes(it)));G.forEach(it=>{keepS(it);delete it.s});setFUR(FUR().filter(f=>!G.has(f)));R.done=null;R.t=performance.now();R.A=FUR().concat(R.P.add);store();snd('tap');renderDeco()}
function rcMore(){const R=rec,D=R.done,P=R.P;R.near=null;R.seed++;R.skip=new Set();R.L=rcList(R.many);const c=rcCur(),go=x=>{R.st=x.k;R.why=x.why;return rcGo()};if(c&&c.r<4&&go(c)||R.L.filter(x=>x.r<4).slice(0,5).some(go)){snd('place');renderDeco();return}R.done=D;R.P=P;toast(R.L.some(x=>x.r<4)?'🧱 더 놓을 자리가 없어요 · 다른 층이나 넓히기를 해 보세요':'🪙 코인을 조금 더 모으면 또 추천해 드릴게요');snd('no')}
/* 미리 보는 중에 ✔ 완료를 누르면: 보이는 가구를 놓을지 먼저 물어봐요 */
function rcAsk(){const P=rec.P;JUICE.ask('🪄 추천 가구를 놓을까요?','지금 보이는 가구 '+P.add.length+'개는 아직 안 놓였어요'+(P.cost?' · 놓으면 🪙'+fmt(P.cost):' · 보관함에 있던 거라 공짜예요'),'놓지 않고 나가기',()=>{rec=null;$('dx').click()},'✔ 놓고 완료하기',()=>{rcPut();$('dx').click()})}
function rcRender(){const R=rec,P=R.P,S=$('dsub'),L=$('dl'),sl=L.scrollLeft;S.innerHTML='';S.style.display='flex';S.scrollLeft=0;L.innerHTML='';
 [['꽉 채우기',2],['넉넉히',1],['한 자리만',0]].forEach(([n,v])=>{const b=document.createElement('button');b.textContent=n;if((R.many|0)===v)b.className='on';b.onclick=()=>{if((R.many|0)===v)return;R.many=v;R.near=null;R.skip=new Set();R.done=null;R.L=rcList(v);const c=rcCur();if(!c||c.r>3||!rcGo())R.P=R.A=R.N=null;snd('tap');renderDeco()};S.appendChild(b)});
 {const m=R.mis?R.mis.length:rcMis().length;if(m){const b=document.createElement('button');b.id='rct';b.textContent=R.mis?'↩ 의자 되돌리기':'🪑 의자 '+m+'개 탁자 보게';b.onclick=rcTurn;S.appendChild(b)}}
 {const e=document.createElement('span');e.className='rcs';e.textContent='분위기를 골라요 ›';S.appendChild(e)}
 R.L.forEach((x,i)=>{const b=rcCard(x),no=x.r>3;b.className='cd fu rc'+(x.k===R.st?' on':'')+(no||x.no?' lk':'');b.querySelector('.fnw').style.display=i===0&&!no?'':'none';
  rcTxt(b.querySelector('.fn'),x.n);rcTxt(b.querySelector('.fp'),rcLab(x));b.onclick=()=>rcSty(x);L.appendChild(b)});rcPics();
 L.scrollLeft=sl;{const e=L.querySelector('.on');if(e&&(e.offsetLeft<L.scrollLeft||e.offsetLeft+e.offsetWidth>L.scrollLeft+L.clientWidth))L.scrollLeft=Math.max(0,e.offsetLeft-60)}
 $('da3').style.display='';
 if(R.done){dbtn('da1','🪄 하나 더','go',rcMore);dbtn('da3','↩ 방금 것 빼기','',rcUndo);dbtn('da2','✔ 완료','',()=>$('dx').click());const n=R.done.filter(q=>q.pend).length;$('dmsg').textContent=n?'🛒 새 가구 '+n+'개 🪙'+fmt(P.cost)+' · ✔ 완료를 누르면 계산해요':'📦 보관함 가구라 돈이 안 들었어요'}
 else{dbtn('da1','✔ 놓기'+(P?P.cost?' 🪙'+(P.cost<1e5?fmt(P.cost):fmtS(P.cost)):' (공짜)':''),P?'go':'dis',P?rcPut:null);dbtn('da3','🎲 다른 추천','',rcDice);dbtn('da2','↩ 그만두기','',rcOff);
  if(P){const [a,b]=R.ch,p=v=>(Math.round(v*1000)/10).toFixed(1),n=P.add.length;$('dmsg').textContent='가구 '+n+'개'+(P.cost&&P.free?' (📦 '+P.free+'개는 공짜)':'')+(b-a>=.0005?' · ✨ 매력 '+p(a)+' → '+p(b)+'%':' · ✨ 매력은 이미 최고예요')+(P.cost?' · 완료할 때 계산':'')}else $('dmsg').textContent='다른 분위기나 다른 층을 골라 보세요';rcFill()}}
$('adb').onclick=()=>{au();rcOpen()};
/* 가게 바닥을 톡: 가구 고르기 / 놓기 */
/* 🏠 마루 윗면은 한 단 위에 그려져요 → 손가락 아래 칸이 마루면 그 칸으로 */
const deckTile=(x,y)=>{const t=IS.toTile(x,y+IS.deckH());return FUR().some(o=>IS.isDeck(o)&&o.x===t.gx&&o.y===t.gy)?t:IS.toTile(x,y)};
function decoTap(x,y){if(dtabK()!=='fur'||y>H-DPH||y<56)return;if(rec){if(!rec.done){rcTap(x,y);return}rec=null}const n=RMN(),{gx,gy}=deckTile(x,y);
 /* 📦 여러 개 고르기: 톡 = 고르기/빼기만 (옮기기·돌리기 없음) */
 if(dmul){const ws=IS.wallAt(x,y,n);let it=ws?IS.wallItemAt(FUR(),ws):null;if(!it&&IS.inRoom(gx,gy,n))it=IS.itemAtPx(FUR(),x,y)||IS.occAt(FUR(),gx,gy);if(!it){snd('no');return}if(dmul.has(it))dmul.delete(it);else dmul.add(it);snd('tap');renderDeco();return}
 /* 🖼️ 벽 장식: 벽 칸을 톡 = 고르기 / 걸기 / 옮기기 */
 {const ws=IS.wallAt(x,y,n),wpk=dpick&&IS.WK[dpick],wsl=dsel&&IS.WK[dsel.k];
  if(ws){const it=IS.wallItemAt(FUR(),ws);
   if(it){dsel=dsel===it?null:it;dpick=null;snd('tap');renderDeco();return}
   if(wpk){const f=IS.WK[dpick];let pend=0;if(spare(dpick)<=0){pend=1;toast('🛒 '+f.n+' 담았어요 · 완료할 때 계산해요')}const nw={k:dpick,x:ws.x,y:ws.y,d:0};if(pend)nw.pend=1;else{const s0=grabS(dpick);if(s0)nw.s=s0}FUR().push(nw);dsel=nw;store();snd('place');IS.bounce(nw);renderDeco();return}
   if(wsl&&!dpick){dsel.x=ws.x;dsel.y=ws.y;store();snd('place');IS.bounce(dsel);renderDeco();return}}
  if(wpk){toast(onRf()?'🌙 옥상엔 벽이 없어서 벽 장식은 못 걸어요':'🖼️ 초록 테두리 벽 칸을 톡 하세요');snd('no');return}
  if(wsl&&!ws){dsel=null;renderDeco();return}}
 if(!IS.inRoom(gx,gy,n)){dsel=null;renderDeco();return}
 let it=IS.occAt(FUR(),gx,gy);
 /* 🖐️ 12/7: 아무것도 안 고른 채(또는 다른 가구를 고른 채) 누르면 그림 자리로 먼저 찾기 */
 if(!dpick){const ip=IS.itemAtPx(FUR(),x,y);if(ip&&(!it||IS.isDeck(it)||ip!==it)&&!(dsel&&!IS.isDeck(dsel)&&!it))it=ip}
 /* 🏠 12/6 VOC '마루 위에 가구가 안 놔져요': 마루는 바닥 층 — 가구를 사거나 옮기는 중이면 마루 칸도 빈 칸처럼, 마루를 놓는 중이면 마루 없는 가구 칸에도 깔 수 있게 */
 {const dk=k=>!!(IS.FK[k]&&IS.FK[k].deck),onDeck=FUR().some(o=>IS.isDeck(o)&&o.x===gx&&o.y===gy);
  if(it&&IS.isDeck(it)&&((dpick&&!dk(dpick))||(!dpick&&dsel&&!IS.isDeck(dsel)&&dsel!==it)))it=null;
  else if(it&&!IS.isDeck(it)&&dpick&&dk(dpick)&&!onDeck)it=null}
 /* 고른 가구를 한 번 더 톡 = 돌리기 */
 if(it){if(dsel===it){if(IS.FK[it.k].rot){const nd=IS.nextRot(FUR(),it,n);if(nd==null){toast('🚧 돌릴 자리가 없어요 (2칸 가구)');snd('no')}else{it.d=nd;store();snd('tap')}}else toast('러그는 어느 쪽에서 봐도 같은 모양이에요')}else{dsel=it;dpick=null;snd('tap');if(it.f1)toast('💛 우리 가게 첫 가구 · '+f1Date(it.f1))}renderDeco();return}
 if(IS.isCounter(gx,gy)){toast('여기는 카운터예요');snd('no');return}
 if(IS.isPath(gx,gy,n)){toast(F2V||IS.isStair(gx,gy,n)?'🪜 계단 자리는 비워 둬요':gy===1?'카운터 앞은 손님이 계산하는 자리예요':'문 앞은 비워 둬야 손님이 들어와요');snd('no');return}
 const bs0=IS.blockedSeats(FUR(),n),seatWarn=()=>{if(IS.blockedSeats(FUR(),n)>bs0)setTimeout(()=>toast('⚠️ 손님이 갈 수 없는 의자가 생겼어요'),350)};
 /* 가구를 고른 채 빈 칸 톡 = 옮기기 */
 if(dsel&&!dpick){if(!IS.okPlace(FUR(),gx,gy,dsel.k,dsel,n)){toast(IS.fitAt(FUR(),dsel.k,gx,gy,dsel.d,dsel,n)?'🚧 여기 놓으면 손님 길이 막혀요':'🚧 2칸이 비어야 놓을 수 있어요');snd('no');return}dsel.x=gx;dsel.y=gy;store();snd('place');IS.bounce(dsel);seatWarn();dghost={x:gx,y:gy,ok:true};setTimeout(()=>dghost=null,250);renderDeco();return}
 if(!dpick){dsel=null;renderDeco();return}
 if(!IS.okPlace(FUR(),gx,gy,dpick,null,n)){toast(IS.fitAt(FUR(),dpick,gx,gy,0,null,n)?'🚧 여기 놓으면 손님 길이 막혀요':'🚧 '+(IS.isWide(dpick)?'2칸이 비어야':'여기엔')+' 놓을 수 없어요');snd('no');return}
 const f=IS.FK[dpick];
 /* 🛒 보관함에 없으면 바로 사지 않고 담아 둬요 → ✔ 완료 때 한꺼번에 계산 */
 let pend=0;if(spare(dpick)<=0){pend=1;toast('🛒 '+f.n+' 담았어요 · 완료할 때 계산해요')}
 const was=f.set&&setDone(f.set),nw={k:dpick,x:gx,y:gy,d:0};if(pend)nw.pend=1;else{const s0=grabS(dpick);if(s0)nw.s=s0}FUR().push(nw);dsel=nw;store();snd('place');IS.bounce(nw);if(save.f1&&!save.f1g&&nw.k===save.f1.k&&!nw.pend){f1Placed(nw);renderDeco();return}if(f.set&&!was&&setDone(f.set)){const st=IS.SETS.find(x=>x.k===f.set);setTimeout(()=>{toast('🎉 '+st.n+' 완성! 꾸미기 ✨+'+(st.b||IS.SET_BONUS));snd('win')},300)}seatWarn();dghost={x:gx,y:gy,ok:true};setTimeout(()=>dghost=null,250);renderDeco()}
/* 가게 화면 손가락: 움직이면 끌어서 둘러보기, 제자리에서 떼면 톡(꾸미기에서 놓기·고르기), 두 손가락 = 확대·축소(핀치)
   가게에서 다 줄인 상태에서 더 줄이면 🏙️ 거리로, 거리에서는 크게만 (12/22 VOC: 확대하다 내 가게로 튕김) */
let drg=null,pin=null;const pts=new Map();const cvPt=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}};
const panScr=()=>scr==='home'||scr==='deco'||scr==='visit'||scr==='street';
function zoomBy(f){if(scr==='street'){stCen=false;SV.zoom(f);pinAcc=1;return}
 const z=IS.zoom(f);if(scr==='home'&&f<1&&z.atMin){pinAcc*=f;if(pinAcc<.72){pinAcc=1;openStreet()}}else pinAcc=1}
let pinAcc=1;
cv.addEventListener('pointerdown',e=>{if(!panScr())return;e.preventDefault();const p=cvPt(e);if(scr==='deco'&&(p.y>H-DPH||p.y<56))return;pts.set(e.pointerId,p);try{cv.setPointerCapture(e.pointerId)}catch(_){}
 if(pts.size===2){const [a,b]=[...pts.values()];pin={d:Math.hypot(a.x-b.x,a.y-b.y)};drg=null;pinAcc=1;return}
 if(pts.size===1){drg={id:e.pointerId,x:p.x,y:p.y,lx:p.x,ly:p.y,mv:false};
  /* 🖐️ 꾸미기: 놓인 가구를 누른 채 끌면 옮겨요 */
  if(scr==='deco'&&dtabK()==='fur'&&!dpick&&!dmul&&!(rec&&!rec.done)){const t=deckTile(p.x,p.y),it=IS.itemAtPx(FUR(),p.x,p.y)||IS.occAt(FUR(),t.gx,t.gy);if(it){drg.fur=it;drg.ox=t.gx-it.x;drg.oy=t.gy-it.y}}}});
cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const p=cvPt(e);pts.set(e.pointerId,p);
 if(pin&&pts.size>=2){const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(d>10&&pin.d>10)zoomBy(d/pin.d);pin.d=d;return}
 if(!drg||e.pointerId!==drg.id)return;if(!drg.mv&&Math.hypot(p.x-drg.x,p.y-drg.y)>9)drg.mv=true;if(drg.mv){if(drg.fur){const t=deckTile(p.x,p.y),f=drg.fur,gx=t.gx-drg.ox,gy=t.gy-drg.oy;dsel=f;dghost={x:gx,y:gy,k:f.k,d:f.d,ok:IS.okPlace(FUR(),gx,gy,f.k,f,RMN())}}else if(scr==='street'){stCen=false;SV.drag(p.x-drg.lx,p.y-drg.ly)}else if(IS.canPan())IS.pan(p.x-drg.lx,p.y-drg.ly)}drg.lx=p.x;drg.ly=p.y});
const endDrg=(e,ok)=>{pts.delete(e.pointerId);if(pts.size<2)pin=null;if(!drg||e.pointerId!==drg.id)return;const d=drg;drg=null;if(d.fur&&d.mv){const g=dghost;dghost=null;if(ok&&g&&(g.x!==d.fur.x||g.y!==d.fur.y)){if(g.ok){const bs0=IS.blockedSeats(FUR(),RMN());d.fur.x=g.x;d.fur.y=g.y;store();snd('place');IS.bounce(d.fur);if(IS.blockedSeats(FUR(),RMN())>bs0)setTimeout(()=>toast('⚠️ 손님이 갈 수 없는 의자가 생겼어요'),350)}else{toast(IS.fitAt(FUR(),d.fur.k,g.x,g.y,d.fur.d,d.fur,RMN())?'🚧 여기 놓으면 손님 길이 막혀요':'🚧 여기엔 놓을 수 없어요');snd('no')}}renderDeco();return}if(ok&&!d.mv&&scr==='home'&&$('hm').style.display==='block'&&d.y<64&&(d.x<300||!save.hudT)){snd('tap');gradeCard();return}if(ok&&!d.mv&&scr==='home'&&$('hm').style.display==='block'&&tipHit(d.x,d.y))return;/* 🐾 돌아다니는 단골을 누르면 손님 카드 */if(ok&&!d.mv&&scr==='home'&&$('hm').style.display==='block'&&!f1Busy()){const g=IS.regAt(d.x,d.y);if(g){snd('tap');vgOne(g.k);return}}/* 🪜 11/19 VOC: 계단(1층)·구멍(2층)을 누르면 층 바꾸기 */if(ok&&!d.mv&&scr==='home'&&$('hm').style.display==='block'&&BIZ.f2Of(save)&&IS.stairHit(d.x,d.y)){$('flb').onclick();return}
  if(ok&&!d.mv&&scr==='home'&&$('hm').style.display==='block'&&!F2V&&IS.junkHit(d.x,d.y)){snd('tap');return}if(ok&&!d.mv&&scr==='deco')decoTap(d.x,d.y);if(ok&&!d.mv&&scr==='street')stTap(d.x,d.y)};
cv.addEventListener('pointerup',e=>endDrg(e,true));cv.addEventListener('pointercancel',e=>endDrg(e,false));
/* 아이폰 사파리: 화면 전체가 확대되지 않게 */try{document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false})}catch(_){}
/* 컴퓨터: 마우스 휠로 확대·축소 */
cv.addEventListener('wheel',e=>{if(!panScr())return;e.preventDefault();zoomBy(Math.exp(-e.deltaY*.0015))},{passive:false});
/* 🔍 전체 보기 ↔ 크게 보기 (큰 가게이거나 확대했을 때) · 🏙️ 거리 버튼(홈) */
$('zf').onclick=()=>{IS.fit=!IS.fit;snd('tap');zfK='';zfSync()};
$('flb').onclick=()=>{au();if(scr==='visit'){const c=vFL||1;vFL=c>=vTop()?1:c+1;vF2=vFL>1;vPre=null;IS.reset();IS.resetPan();snd('tap')}else setFL(FLNEXT());flbK='';flbSync()};
let zfK='';function zfSync(){const b=$('zf'),hm=scr==='home'&&$('hm').style.display==='block',on=panScr()&&scr!=='street'&&!(scr==='deco'&&(dtabK()==='skin'||dtabK()==='fx'))&&!(scr==='home'&&!hm)&&(IS.canPan()||IS.fit),k=(on?scr+IS.fit+dtabK():'')+hm;if(k===zfK)return;zfK=k;
 $('nst').style.display=hm?'block':'none';/* 12/5 메달 상점은 🛍️ 상점으로 옮겨서 떠 있는 버튼은 안 보여요 */$('nms').style.display='none';$('nmg').style.display=hm&&save.name&&(save.days|0)>=1?'block':'none';b.style.display=on?'block':'none';if(!on)return;b.textContent=IS.fit?'🔎':'🔍';b.title=IS.fit?'크게 보기':'전체 보기';b.style.top=(scr==='deco'?H-DPH-50:scr==='visit'?560+EXT:hmZfY)+'px'}
$('dx').onclick=()=>{if(rec&&rec.P&&!rec.done){rcAsk();return}rec=null;if(dMed){dMed=false;prev=null;dtab=0;dsub=0;if(dFit0!=null){IS.fit=dFit0;dFit0=null;IS.resetPan();zfK=''}scr='home';toHome();if(dback==='sp')openShop(1);return}const pd=pendList();if(pd.n){const buy=()=>{if(save.coins<pd.sum){toast('코인이 부족해요! 🪙'+fmt(pd.sum-save.coins)+' 모자라요');snd('no');renderDeco();return}save.coins-=pd.sum;pd.L.forEach(f=>{delete f.pend;save.inv[f.k]=(save.inv[f.k]||0)+1});store();snd('buy');if(window.JUICE)JUICE.confetti(50);fun('s6');toast('🛒 '+pd.n+'개 구입! −🪙'+fmt(pd.sum));$('dx').onclick()},drop=()=>{save.fur=save.fur.filter(f=>!f.pend);save.fur2=(save.fur2||[]).filter(f=>!f.pend);save.fur3=(save.fur3||[]).filter(f=>!f.pend);save.fur4=(save.fur4||[]).filter(f=>!f.pend);dsel=null;store();renderDeco();toast('담아 둔 가구를 뺐어요')};
  JUICE.ask('🛒 '+pd.n+'개를 살까요?','합계 🪙'+fmt(pd.sum)+' · 가진 돈 🪙'+fmt(save.coins),'↩️ 사지 않고 빼기',drop,'🪙 '+fmt(pd.sum)+' 사기',buy);return}
 if(dFit0!=null){IS.fit=dFit0;dFit0=null;IS.resetPan();zfK=''}prev=null;dsel=null;dpick=null;syncShop(true);bizBtn();if(dback==='res'){scr='res';show('res')}else if(dback==='up'){scr='up';renderUp(true);show('up')}else toHome();
 /* 📸 11/14 꾸미기 점수가 꽤 오르면 하루 한 번 '자랑할까요?' (공짜 홍보) */
 {const sc=decoScore(),up=sc-dSc0,nb=$('nbs');if(up>=Math.max(500,dSc0*.03)&&save.brg!==dayKey()&&nb&&!nb.classList.contains('lk0')&&window.JUICE){save.brg=dayKey();store();setTimeout(()=>JUICE.ask('📸 가게가 더 예뻐졌어요!','꾸미기 ✨+'+fmt(up)+' · 친구에게 가게 사진을 보내 자랑해 볼까요?','다음에',()=>{},'📤 자랑하기',()=>nb.click()),900)}}};
/* ===== 🦙 11/14 점장 키우기 1단계: 수습생 4명 중 1명을 골라 함께 장사하며 키워요 =====
   save.mgr={k:고른 수습생,lv:단계,p:{play,srv,pf,cup,dn,dk}=이 단계 들어와서 함께 한 기록,w:선배 선물 받음}
   미션은 '고른 뒤 함께 한 장사'만 세요 (예전 기록은 안 쳐요 → 모두 수습생부터) · 승급하면 기록을 새로 세요
   다 크면 특기 보너스(작게) · 2단계(점장 시험 · 2호점 독립)는 출시 뒤에 */
const MGK=[{k:'al',n:'몽실이',a:'알파카',e:'🦙',sp:'친절',d:'손님에게 상냥해요',m:'shop'},{k:'bv',n:'뚝딱이',a:'비버',e:'🦫',sp:'손재주',d:'붕어빵을 야무지게 구워요',m:'shop'},
 {k:'cp',n:'느긋이',a:'카피바라',e:'🍊',sp:'느긋함',d:'카페에서 차분하게 음료를 만들어요',m:'cafe'},{k:'mk',n:'망보리',a:'미어캣',e:'👀',sp:'눈치',d:'지나가는 손님을 잘 불러와요',m:'all'}];
const MGRB=[0,.01,.03,.05],MGRB2=[0,.01,.02,.03];
function mgr(){let M=save.mgr;if(!M||typeof M!=='object'||!('p' in M)){M=save.mgr={k:null,lv:0,p:{},w:0}}if(!M.p||typeof M.p!=='object')M.p={};return M}
const mgOf=()=>MGK.find(x=>x.k===mgr().k)||null;
function mgKey(){const M=mgr();if(!save.name||!M.k)return null;const k='mg_'+M.k+Math.min(3,M.lv|0);if(!(window.ART_IMG&&ART_IMG[k])&&typeof ART_LOAD==='function')ART_LOAD({[k]:'img/'+k+'.webp'});return k}
const mgB=mode=>{const o=mgOf();if(!o)return 0;const L=Math.min(3,mgr().lv|0);return o.m==='all'?MGRB2[L]:o.m===mode?MGRB[L]:0};
function mgCount(srv,pf,cup){const M=mgr();if(!M.k)return;const p=M.p,dk=dayKey();p.play=(p.play|0)+1;p.srv=(p.srv|0)+(srv|0);p.pf=(p.pf|0)+(pf|0);p.cup=(p.cup|0)+(cup|0);if(p.dk!==dk){p.dk=dk;p.dn=(p.dn|0)+1}}
const MGRN={play:'🤝 함께 장사',srv:'🙋 함께 손님 대접',pf:'✨ 함께 완벽하게 굽기',cup:'☕ 함께 카페 음료',dn:'📅 함께 일한 날'};
const MGR_=[{n:'수습생',e:'🐣'},{n:'정식 직원',e:'🧑‍🍳'},{n:'매니저',e:'📋'},{n:'점장 후보',e:'🎓'},{n:'2호점 점장',e:'🏪'}];
const mgMis=lv=>lv===0?[['play',3],['srv',80],['pf',30]]:lv===1?[['play',8],['srv',250],BIZ.cafeOn(save)?['cup',40]:['pf',80],['dn',3]]:lv===2?[['play',15],['srv',500],['dn',7]]:null;
const mgRw=lv=>lv===0?{t:'🪙 '+fmt(Math.max(10000,r1k((save.avg|0)*1.5))),f:()=>{save.coins+=Math.max(10000,r1k((save.avg|0)*1.5))}}:lv===1?{t:'🎫 강화권 3장',f:()=>{save.tix=(save.tix|0)+3}}:{t:'🏅 메달 10개',f:()=>{if(window.MEDAL)MEDAL.add(10)}};
const mgDone=()=>{const m=mgMis(mgr().lv);return m?m.filter(([k,n])=>(mgr().p[k]|0)>=n).length:0};
const mbar=(a,b,col)=>'<div style="height:12px;border-radius:6px;background:rgba(0,0,0,.12);overflow:hidden;margin:3px 0 2px"><div style="height:100%;width:'+Math.max(3,Math.min(100,a/b*100))+'%;background:'+col+';border-radius:6px"></div></div>';
function mgLine(){if(!save.name)return'';const M=mgr(),o=mgOf();if(!o)return'<div class="evl" id="mgl" style="background:#ffe08a">🐣 <b>수습생이 왔어요! 함께 일할 친구를 골라요 ›</b></div>';
 const st=MGR_[M.lv],m=mgMis(M.lv);if(!m){if(M.lv>=4){const b=b2Tick();return'<div class="evl" id="mgl" style="background:'+(b.acc>=b.rate?'#ffe08a':'#efe6ff')+'">🏪 2호점 '+o.e+' '+o.n+' 점장 · 🪙 <b>'+fmt(Math.floor(b.acc))+'</b> 모였어요 ›</div>'}return'<div class="evl" id="mgl" style="background:#ffe08a">'+o.e+' 🎓 '+o.n+' · <b>점장 시험</b>을 볼 수 있어요 ›</div>'}
 const d=mgDone(),all=d>=m.length;return'<div class="evl" id="mgl" style="background:'+(all?'#ffe08a':'#fff0e0')+'">'+o.e+' '+st.e+' '+st.n+' '+o.n+' · '+(all?'<b>🎉 승급할 수 있어요! ›</b>':'승급 미션 '+d+'/'+m.length+' ›')+'</div>'}
/* 🐣 가게 화면 왼쪽 '수습생' 버튼: 안 골랐거나 승급할 수 있으면 노랗게 통통 */
/* 👥 11/14 가게 인기 배수: 등급(노점 0.8 → 전설 2.0) × 꾸미기 점수(최대 +20%) */
const popOf=(g,sc)=>[.8,.9,1,1.2,1.45,1.7,2][Math.max(0,Math.min(6,g|0))]*(1+Math.min(.2,Math.log10(1+Math.max(0,sc|0)/1e5)*.12));
let popC={t:0,v:1};const myPop=()=>{if(Date.now()-popC.t>3000)popC={t:Date.now(),v:popOf(grade(),decoScore())};return popC.v};
/* 🧹 11/14 다시 들어오면 '가게 정리': 손님들이 남긴 팁·빈 접시가 의자·탁자 위에 놓여 있어요 → 톡 눌러 모아요
   20분마다 1개(최대 10개) · 값은 평균 장사 수익 × 시간 × 0.2 (최대 8시간) · 가끔 🎁 강화권 */
const TIPI=['💰','🍽️','💰','🧺','💰'];
function tipMake(){if(save.tipL){save.tipM=(1<<Math.min(10,save.tipL|0))-1;delete save.tipL}if(!save.name||(save.days|0)<1)return;const now=Date.now();if(!save.tipT){save.tipT=now;store();return}if((save.tipN|0)>0)return;
 const hr=Math.min(8,(now-save.tipT)/36e5),n=Math.min(10,Math.floor(hr*3));if(n<1)return;save.tipN=n;save.tipM=0;save.tipH=0;save.tipV=Math.max(n*300,r1k(Math.max(1000,save.avg|0)*hr*.2));save.tipG=Math.random()<.15?1:0;save.tipT=now;store();tipSpots=null}
let tipSpots=null;
/* 11/14 VOC: 줄 글씨 말고 가게 바닥에 흩어져 있게 — 빈 바닥 칸 중 화면에 보이는 곳에 골고루 */
function tipPos(){if(tipSpots&&tipSpots.n===save.tipN)return tipSpots.a;const N=IS.N,fur=save.fur||[],c=[],c2=[];let sd=(save.tipT|0)%9973+7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(!IS.inRoom(x,y,N)||IS.isCounter(x,y)||IS.isStair(x,y,N)||IS.occAt(fur,x,y))continue;const p=IS.iso(x+.5,y+.5),q={x:x+.5,y:y+.5,r:rn()};if(p.x<30||p.x>W-30||p.y<150||p.y>520)continue;(IS.isPath(x,y,N)?c2:c).push(q)}
 c.sort((p,q)=>p.r-q.r);c2.sort((p,q)=>p.r-q.r);const pool=c.concat(c2),a=[];
 for(const md of[2.2,1.5,0])for(const q of pool){if(a.length>=save.tipN)break;if(a.includes(q))continue;if(a.every(o=>Math.hypot(o.x-q.x,o.y-q.y)>=md))a.push(q)}
 for(let k=0;a.length<save.tipN&&k<60;k++){const it=fur[k%Math.max(1,fur.length)];a.push(it?{x:it.x+.5,y:it.y+.5}:{x:2.5,y:2.5})}
 tipSpots={n:save.tipN,a};return a}
const tipGot=i=>((save.tipM|0)>>i)&1,tipLeft=()=>{let n=0;for(let i=0;i<(save.tipN|0);i++)if(!tipGot(i))n++;return n};
function tipDraw(t){if(scr!=='home'||F2V||!tipLeft()||$('hm').style.display!=='block')return;const a=tipPos();for(let i=0;i<save.tipN;i++){const q=a[i];if(!q||tipGot(i))continue;const p=IS.iso(q.x,q.y),b=Math.abs(Math.sin(t*3+i))*6,gl=.5+.5*Math.sin(t*4+i*1.7);
  cx.save();const g=cx.createRadialGradient(p.x,p.y-4,2,p.x,p.y-4,30);g.addColorStop(0,'rgba(255,236,120,'+(.55+.35*gl)+')');g.addColorStop(1,'rgba(255,220,90,0)');cx.fillStyle=g;cx.beginPath();cx.ellipse(p.x,p.y-4,30,15,0,0,7);cx.fill();
  cx.fillStyle='rgba(80,50,20,.18)';cx.beginPath();cx.ellipse(p.x,p.y-2,13-b,5,0,0,7);cx.fill();cx.restore();
  em(i===save.tipN-1&&save.tipG?'🎁':TIPI[i%TIPI.length],p.x,p.y-20-b,32);if(gl>.75)em('✨',p.x+15,p.y-38-b,14)}}
function tipTake(i,all){const n=save.tipN|0;if(!n)return;const per=Math.floor(save.tipV/n);let got=0;
 for(let k=0;k<n;k++){if(tipGot(k)||(!all&&k!==i))continue;save.tipM=(save.tipM|0)|(1<<k);got+=per;const q=tipPos()[k];if(q&&window.JUICE){const p=IS.iso(q.x,q.y);JUICE.burst(p.x,p.y-20,k===n-1&&save.tipG?'🎁':'🪙',6)}}
 if(!got)return;save.coins+=got;let msg='🪙 +'+fmt(got);if(!tipLeft()){if(save.tipG){save.tix=(save.tix|0)+1;msg+=' · 🎁 강화권 1장'}msg='🧹 가게 정리 끝! '+msg;save.tipN=0;save.tipM=0;save.tipV=0;save.tipG=0;save.tipT=Date.now();tipSpots=null}else msg+=' · 남은 '+tipLeft()+'개';
 store();snd('coins');toast(msg);renderHome()}
function tipHit(x,y){if(F2V||!tipLeft())return false;for(let k=0;k<save.tipN;k++){const r=tipPos()[k];if(!r||tipGot(k))continue;const p=IS.iso(r.x,r.y);if(Math.hypot(x-p.x,y-(p.y-20))<36){tipTake(k,false);return true}}return false}
function mgBtn(){const b=$('nmg');if(!b)return;if(!save.name||(save.days|0)<1){b.style.display='none';return}const M=mgr(),o=mgOf(),m=o&&mgMis(M.lv),all=m&&mgDone()>=m.length;
 const L=M.lv|0,b2=L>=4?b2Tick():null;b.textContent=!o?'🐣 수습생 고르기':all?o.e+' 🎉 승급!':L>=4?'🏪 2호점 🪙'+fmtK(b2.acc):L===3?o.e+' 🎓 점장 시험':o.e+' '+o.n+(m?' '+mgDone()+'/'+m.length:'');b.className=!o||all||(L===3&&exFree())||(b2&&b2.acc>=b2.rate)?'go':'';b.onclick=()=>{snd('tap');mgCard()}}
function mgPick(){let h='<div class="sum" style="text-align:center"><small>함께 장사하며 키울 수습생을 1명 골라요<br>잘 키우면 언젠가 🏪 <b>2호점 점장</b>이 돼요 · 다음 수습생은 그때 골라요</small></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">';
 MGK.forEach(o=>{h+='<button class="mgp" data-k="'+o.k+'" style="height:auto;padding:8px 4px;border-radius:16px;background:#fff8ec;display:block;width:100%"><img src="img/mg_'+o.k+'0.webp" alt="" style="height:96px;display:block;margin:0 auto 2px"><b style="font-size:16px">'+o.e+' '+o.n+'</b><br><small style="font-weight:400">'+o.a+' · 특기 '+o.sp+'<br>'+o.d+'</small></button>'});
 h+='</div><div class="sum"><small>💡 특기 보너스는 작아요 (다 커도 3~5%) · 마음에 드는 친구를 골라요</small></div>';
 bzShow('🐣','수습생 고르기',h,'다음에 고를게요',()=>bzHide());
 document.querySelectorAll('.mgp').forEach(b=>b.onclick=()=>{const o=MGK.find(x=>x.k===b.dataset.k),M=mgr();M.k=o.k;M.lv=0;M.p={};let g='';if(!M.w&&(save.served|0)>0){M.w=1;save.tix=(save.tix|0)+3;g=' · 🎁 선배 사장님 선물 🎫 강화권 3장!'}store();snd('win');if(window.JUICE)JUICE.confetti(50);toast(o.e+' '+o.n+'와(과) 함께 일해요!'+g);bzHide();renderHome();setTimeout(mgCard,500)})}
function mgCard(){const M=mgr(),o=mgOf();if(!o){mgPick();return}if((M.lv|0)>=4){b2Card();return}const L=M.lv,st=MGR_[L],nx=MGR_[L+1],m=mgMis(L);
 let h='<div style="text-align:center"><img src="img/mg_'+o.k+Math.min(3,L)+'.webp" alt="" style="height:130px"></div><div class="sum" style="text-align:center"><b>'+st.e+' '+st.n+' '+o.n+'</b> <small>('+o.a+' · 특기 '+o.sp+')</small><br><small>장사할 때마다 '+o.n+'이(가) 함께 일해요 · 함께 한 장사만 미션에 쳐요</small></div>';
 if(m){h+='<div class="sum"><b>'+nx.e+' '+nx.n+'(으)로 승급하려면</b>';m.forEach(([k,n])=>{const v=Math.min(n,M.p[k]|0);h+='<div style="margin-top:6px"><small>'+(v>=n?'✅ ':'')+MGRN[k]+' <b>'+fmt(v)+'</b> / '+fmt(n)+'</small>'+mbar(v,n,v>=n?'#7cc86a':'#ffb35a')+'</div>'});h+='<small>🎁 승급 선물: '+mgRw(L).t+'</small></div>'}
 else h+=exHtml();
 {const b0=Math.round(mgB(o.m==='cafe'?'cafe':'shop')*100),bx=Math.round((o.m==='all'?MGRB2[3]:MGRB[3])*100),md=o.m==='cafe'?'☕ 카페 수익':o.m==='all'?'🏪 가게·☕ 카페 수익':'🏪 가게 수익';h+='<div class="sum"><small>⭐ 특기 보너스: '+md+' <b>+'+b0+'%</b> (다 크면 +'+bx+'%)</small></div>'}
 h+='<div class="sum"><small>'+MGR_.map((x,i)=>(i<=L?'<b>':'<span style="opacity:.45">')+x.e+' '+x.n+(i<=L?'</b>':'</span>')).join(' → ')+'</small></div>';
 const all=m&&mgDone()>=m.length;
 if(L===3){const fr=exFree();bzShow(o.e,'점장 키우기',h,fr?'🎓 시험 보기 (오늘 무료)':'🎓 🏅3개로 다시 보기',exStart,'닫기',()=>bzHide());return}
 bzShow(o.e,'점장 키우기',h,all?'🎉 승급하기':'🙋 함께 장사하러 가기',all?mgUp:()=>{bzHide();$('h1').click()},'닫기',()=>bzHide())}
function mgUp(){const M=mgr(),L=M.lv,m=mgMis(L);if(!m||mgDone()<m.length)return;const rw=mgRw(L);rw.f();M.lv=L+1;M.p={dk:M.p.dk};store();snd('win');if(window.JUICE)JUICE.confetti(80);toast('🎉 '+mgOf().n+'이(가) '+MGR_[L+1].e+' '+MGR_[L+1].n+'(으)로 승급! 선물 '+rw.t);bzHide();renderHome();setTimeout(mgCard,600)}
/* 🎓🏪 11/24 점장 시험 + 2호점 (사용자 승인 표): 시험 = 도와주기 한 판에서 손님 20명·놓침 2명 이하·PERFECT 12개
   2호점 수입/시간 = 본점 자동 순이익 × (15% + 투자 1레벨마다 2%, 3칸×10 = 최대 75%) · 최대 12시간 쌓임
   투자 비용 = 지금까지 가장 높았던 본점 순이익/시간 × [2,3,4,5,7,9,12,15,19,24]시간 (알바를 잠깐 내보내 싸게 사기 막기)
   12/9 사용자 '2호점이 본점 수익을 따라가면 투자할 이유가 없잖아' → 승인 표: 비용 [2,2.5,3,3.5,4,5,6,7,8,10]시간(30칸 300→153시간치) + 1레벨마다 본점 순이익 +0.5%(최대 +15%, BIZ.b2Bonus) */
const EXQ={sv:20,lo:2,pf:12},B2H=[2,2.5,3,3.5,4,5,6,7,8,10],B2K=[{k:'in',e:'🛋️',n:'인테리어',d:'2호점을 예쁘게 꾸며요'},{k:'st',e:'👩‍🍳',n:'직원',d:'일손을 늘려요'},{k:'pr',e:'📣',n:'홍보',d:'손님을 불러요'}];
let exOn=false;
const fmtK=v=>v>=1e8?(Math.floor(v/1e7)/10)+'억':v>=1e4?Math.floor(v/1e3)/10+'만':fmt(Math.floor(v));
function exFree(){const e=save.mgEx||{};return e.d!==dayKey()}
function exHtml(){const e=save.mgEx||{},last=e.r;return'<div class="sum"><b>🎓 점장 시험</b><br><small>도와주기 한 판에서 아래 3개를 모두 넘기면 합격! 합격하면 '+(mgOf()?mgOf().n:'')+'가 <b>🏪 2호점 점장</b>이 되어 알아서 돈을 벌어 와요</small>'+
 '<div class="chips"><span class="chip">🐾 손님 '+EXQ.sv+'명 이상</span><span class="chip">😡 놓침 '+EXQ.lo+'명 이하</span><span class="chip">✨ PERFECT '+EXQ.pf+'개 이상</span></div>'+
 (last?'<small>지난 시험: 🐾'+last.sv+' · 😡'+last.lo+' · ✨'+last.pf+' — 아쉬워요!</small><br>':'')+'<small>'+(exFree()?'오늘은 <b>무료</b>로 볼 수 있어요':'오늘 무료 시험은 봤어요 · 🏅 메달 3개로 다시 볼 수 있어요 (내일 다시 무료)')+'</small></div>'}
function exStart(){if(!exFree()){if(!(window.MEDAL&&MEDAL.spend(3))){toast('🏅 메달이 3개 필요해요 · 내일 다시 무료로 볼 수 있어요');return}}const e=save.mgEx||(save.mgEx={});e.d=dayKey();e.n=(e.n|0)+1;store();bzHide();exOn=true;toast('🎓 점장 시험 시작! 🐾'+EXQ.sv+' · 😡≤'+EXQ.lo+' · ✨'+EXQ.pf);startDay()}
function exCheck(res){if(!exOn)return'';exOn=false;const M=mgr();if((M.lv|0)!==3)return'';const r={sv:res.served|0,lo:res.lost|0,pf:res.perf|0},ok=r.sv>=EXQ.sv&&r.lo<=EXQ.lo&&r.pf>=EXQ.pf;
 const row=(t,v,n,good)=>'<span class="chip'+(good?' ok':' red')+'">'+t+' '+v+' / '+n+'</span>';const chips='<div class="chips">'+row('🐾',r.sv,EXQ.sv,r.sv>=EXQ.sv)+row('😡',r.lo,'≤'+EXQ.lo,r.lo<=EXQ.lo)+row('✨',r.pf,EXQ.pf,r.pf>=EXQ.pf)+'</div>';
 if(!ok){(save.mgEx||(save.mgEx={})).r=r;store();return'<div class="sum" style="background:#ffe9e0"><b>🎓 점장 시험 — 아쉽게 불합격</b>'+chips+'<small>내일 다시 무료로 볼 수 있어요 (🏅3개면 지금 다시)</small></div>'}
 M.lv=4;save.b2={t:Date.now(),acc:0,iv:[0,0,0]};save.rHi=Math.max(save.rHi|0,attHr0());delete save.mgEx;store();setTimeout(()=>{if(window.JUICE)JUICE.confetti(120);snd('fanfare')},500);
 return'<div class="sum" style="background:#ffe08a"><b>🎉 점장 시험 합격! '+(mgOf()?mgOf().e+' '+mgOf().n:'')+'가 🏪 2호점 점장이 됐어요</b>'+chips+'<small>이제 2호점이 알아서 돈을 벌어요 · 가게 화면 왼쪽 🏪 2호점에서 받아요</small></div>'}
/* 2호점: 쌓기 (본점 시간당 순이익 × 비율, 12시간까지) */
const b2Lv=()=>(save.b2&&save.b2.iv||[]).reduce((a,b)=>a+(b|0),0),b2P=()=>.15+.02*b2Lv();
/* 🏪📍 11/26 2호점 자리 (사용자 '추천안'): 권리금은 낼 때 한 번(옮기면 옛 권리금 절반 돌려받기), 효과는 2호점 수입에 곱해요 */
const B2Z={alley:{k:0,m:0},school:{k:3e6,m:.05},station:{k:3e6,m:.05},night:{k:3e6,m:.05},park:{k:1e7,m:.08},mall:{k:5e7,m:.12},prime:{k:2e8,m:.2}};
const b2Zm=()=>save.b2&&save.b2.l&&B2Z[save.b2.z]?1+B2Z[save.b2.z].m:1;
const B2TH=[{n:'카페',e:'☕',s:['cafe'],w:19,f:8},{n:'봄 소풍',e:'🌸',s:['spring'],w:11,f:7},{n:'구름',e:'☁️',s:['cloud'],w:18,f:17},{n:'디저트',e:'🍰',s:['dessert'],w:21,f:18},{n:'바다',e:'🏖️',s:['sea'],w:1,f:9},{n:'왕궁',e:'👑',s:['royal'],w:22,f:20},{n:'겨울',e:'❄️',s:['winter','xmas2'],w:13,f:16},{n:'크리스마스',e:'🎄',s:['xmas'],w:13,f:5},{n:'붕어빵',e:'🐟',s:['bungeo'],w:14,f:12}];
/* 12/13 VOC '업글해도 안 넓어져요' (사용자 승인): 5레벨마다 → 3레벨마다 1칸 (18레벨에 11칸) · 보이기만 */
const b2RoomOf=L=>Math.min(11,5+Math.floor((L|0)/3)),b2Room=()=>b2RoomOf(b2Lv());
const b2Name=()=>{const n=String((myD(null).n)||'붕어빵');return (n.length>8?n.slice(0,8):n)+' 2호점'};
/* 🏠 11/27 2호점 외관: 기본은 본점과 같게, 고르면 2호점만 따로 (가진 것 중에서) */
/* 🏬 12/27 사용자 '본점 외관 따라가기는 소형만, 큰 걸로 바꾸려면 메달 쓰는 걸로': 중간·큰 외관은 2호점용을 따로 사야 해요 (save.b2.big = 산 번호, 값은 본점과 같음).
   본점이 큰 외관이면 '본점과 같게'인 2호점은 마지막으로 쓰던 작은 외관(b2.sm) → 없으면 가진 작은 외관 중 맨 나중 것 */
const b2Big=i=>!!(save.b2&&Array.isArray(save.b2.big)&&save.b2.big.includes(i)),b2Sm=i=>!!SKIN[i]&&!SKIN[i].sz;
function b2Base(i){const b=save.b2,own=(save.own.skin||[0]);if(b2Sm(i)){if(b)b.sm=i;return i}if(b2Big(i))return i;if(b&&b.sm!=null&&b2Sm(b.sm|0)&&own.includes(b.sm|0))return b.sm|0;const L=own.filter(b2Sm);return L.length?L[L.length-1]:0}
/* 중간·큰 외관 고르는 줄: 산 것은 바로, 안 산 것은 두 번 눌러 메달로 */
let b2Ask=-1;const b2BigRow=(x,cur)=>'<div style="margin-top:10px"><small>🏬 중간·큰 가게 <b>(2호점용은 메달로 따로 사요 · 가진 메달 '+(window.MEDAL?MEDAL.get().n:0)+')</b></small><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">'+SKIN.map((o,i)=>{if(!o.sz)return'';const has=b2Big(i),on=has&&x&&cur===i,ask=b2Ask===i;return'<div class="b2big" data-i="'+i+'" style="width:calc(33.3% - 4px);box-sizing:border-box;padding:6px 2px;border-radius:12px;text-align:center;cursor:pointer;color:#5a3a22;background:'+(on?'#d6f2c8':ask?'#ffd98a':'#fff6e2')+(on||ask?';outline:2px solid '+(on?'#6cbf4a':'#f08a2a'):'')+'"><img src="'+o.img+'" alt="" style="height:58px;display:block;margin:0 auto 2px"><div style="font-size:13.5px;line-height:1.2">'+o.n+'</div><div style="font-size:13px;line-height:1.3">'+(on?'✅ 사용 중':has?'가지고 있어요':ask?'<b>한 번 더 누르면 사요</b>':'🏅'+o.m+' · '+SZN[o.sz].split(' ')[0])+'</div></div>'}).join('')+'</div></div>';
function b2BigTap(redo){document.querySelectorAll('.b2big').forEach(el=>el.onclick=()=>{const i=+el.dataset.i,o=SKIN[i],b=save.b2;if(!b||!o)return;
 if(!b2Big(i)){if(!window.MEDAL||MEDAL.get().n<o.m){b2Ask=-1;toast('🏅 메달이 부족해요 ('+(window.MEDAL?MEDAL.get().n:0)+' / '+o.m+')');snd('no');return}if(b2Ask!==i){b2Ask=i;snd('tap');redo(false);return}if(!MEDAL.spend(o.m))return;b.big=(Array.isArray(b.big)?b.big:[]).concat(i);snd('fanfare');if(window.JUICE)JUICE.confetti(100)}else if(b.ex&&(b.ex.sk|0)===i)return;
 b2Ask=-1;b.ex=Object.assign(b2Ex(),{sk:i});store();toast('🏠 2호점을 '+o.n+'(으)로 바꿨어요');redo(true)})}
const b2Ex=()=>{const d=myD(null),x=save.b2&&save.b2.ex,own=(k,i)=>Array.isArray(save.own[k])&&save.own[k].includes(i)&&(k!=='skin'||b2Sm(i))||k==='skin'&&b2Big(i);d.skin=b2Base(d.skin|0);return x?{sk:own('skin',x.sk|0)?x.sk|0:d.skin|0,aw:own('awn',x.aw|0)?x.aw|0:d.awn|0,sg:own('sign',x.sg|0)?x.sg|0:d.sign|0}:{sk:d.skin|0,aw:d.awn|0,sg:d.sign|0}};
const b2Mk=()=>{const k=mgr().k;return MGK.some(x=>x.k===k)?k:''};
const b2Look=f=>{const d=myD(null),e=b2Ex(),mk=b2Mk();return{n:b2Name(),nk:String(d.nk||'').slice(0,12),g:d.g|0,room:b2Room(),sk:e.sk,aw:e.aw,sg:e.sg,r5:1,rt:Math.max(0,Math.min(50,Math.round(BIZ.rt(save).v*10))),tw:Math.floor(f/1000),z:SV.LID.get(f%1000).z,b:2,th:(save.b2.th|0)%B2TH.length,lv:b2Lv(),...(mk?{mk}:{})}};
/* 점장이 꾸민 2호점 안: 테마 세트 가구를 투자 레벨만큼 (서버엔 숫자만)
   12/13 VOC '별로 예쁘지 않아요' (사용자 승인): 무작위로 흩어 놓던 것 → 정해진 배치.
   탁자 세트(탁자 + 뒤쪽 의자 2개가 탁자를 봄)를 3칸 간격 격자에, 왼쪽·오른쪽 벽을 따라 장식·화분, 앞 모서리에 화분.
   레벨이 오르면 카운터 가까운 데부터 세트·장식이 하나씩 늘어요. 주마다 바뀌는 건 벽 장식 순서만(자리는 그대로) */
function b2Fur(row){const th=B2TH[(row.th|0)%B2TH.length]||B2TH[0],L=row.lv|0,N=Math.max(5,Math.min(11,row.room|0)),wk=Math.floor(dayKey()/7);
 const pool=IS.FUR.filter(f=>th.s.includes(f.set)&&!IS.isWide(f.k)).sort((a,b)=>a.p-b.p),cut=Math.max(3,Math.ceil(pool.length*(.35+.65*L/30))),open=pool.slice(0,cut);
 const tabs=open.filter(f=>(f.as==='table'||/table/.test(f.k))&&!f.seat),seats=open.filter(f=>f.seat),walls=open.filter(f=>!f.seat&&!f.flat&&!tabs.includes(f)&&f.c!=='sit'),plants=open.filter(f=>f.c==='plant'&&!f.flat);
 const pick=(a,i,dflt)=>a.length?a[((i%a.length)+a.length)%a.length].k:dflt;
 const sets=[],wallS=[],edge=[];for(let ty=3;ty<N;ty+=3)for(let tx=2;tx<N;tx+=3)sets.push([tx,ty]);sets.sort((a,b)=>a[0]+a[1]-b[0]-b[1]||a[1]-b[1]);
 for(let i=0;;i++){const a=i+2,b=i+3;let any=false;if(a<N){wallS.push([0,a,0]);any=true}if(b<N-1){wallS.push([b,0,2]);any=true}if(!any)break}
 edge.push([N-1,N-1]);for(let t=3;t<N-1;t+=3){if(N-1>t+1)edge.push([N-1,t]);edge.push([t-1>0?t:t,N-1])}
 const used=new Set(),out=[],add=(k,x,y,d)=>{const key=x+','+y;if(used.has(key)||x<0||y<0||x>=N||y>=N||!IS.CK(k))return false;if((y===1&&(x===1||x===2))||(x===N-1&&y===0)||y===1)return false;used.add(key);out.push(k+','+x+','+y+','+d);return true};
 const n=Math.min(60,6+(L*1.4|0));let si=0,wi=0,ei=0,wn=0;
 while(out.length<n&&(si<sets.length||wi<wallS.length||ei<edge.length)){
  if(si<sets.length){const [tx,ty]=sets[si];const tk=pick(tabs,si,'table'),ck=pick(seats,si,'chair');if(!used.has(tx+','+ty)){add(tk,tx,ty,0);/* 12/24 VOC '의자가 이상한 곳을 봐요': 왼쪽 위 의자는 오른쪽 아래(1), 오른쪽 위 의자는 왼쪽 아래(0)를 봐야 탁자를 봐요 */add(ck,tx-1,ty,IS.faceD(ck,1));if(out.length<n)add(ck,tx,ty-1,IS.faceD(ck,0))}si++}
  for(let j=0;j<2&&out.length<n&&wi<wallS.length;j++){const [x,y,d]=wallS[wi++];add(pick(walls,wn+wk,'plant'),x,y,d)&&wn++}
  if(out.length<n&&ei<edge.length&&si>=2){const [x,y]=edge[ei++];add(pick(plants,ei+wk,'plant'),x,y,0)}}
 return out.slice(0,n)}
/* 🎨 12/13 VOC '2호점에서 바로 꾸미기 설정' (사용자 승인): 내 2호점 구경 중 테마·외관을 바꾸면 그 자리에서 다시 그려요 (서버 저장은 뒤에서) */
function b2Deco(){const b=save.b2;if(!b||!b.l)return;const x=b.ex,e=b2Ex(),cur=(b.th|0)%B2TH.length;
 const row=(t,k,L,c)=>'<div style="margin-top:8px"><small>'+t+'</small><div class="chips">'+L.map((o,i)=>(save.own[k]||[]).includes(i)&&!o.sz?'<span class="chip b2x2'+(x&&c===i?' ok':'')+'" data-k="'+k+'" data-i="'+i+'" style="cursor:pointer">'+o.e+' '+o.n+'</span>':'').join('')+'</div></div>';
 let h='<div class="sum"><b>🎨 꾸밈 테마</b> <small>점장이 이 테마 가구로 꾸며요 · 누르면 바로 보여 줘요</small><div class="chips">'+B2TH.map((t,i)=>'<span class="chip b2t2'+(i===cur?' ok':'')+'" data-i="'+i+'" style="cursor:pointer">'+t.e+' '+t.n+'</span>').join('')+'</div></div>';
 h+='<div class="sum"><b>🏠 2호점 외관</b> <small>동네 지도에 보이는 건물 모습이에요</small><div class="chips"><span class="chip b2x2'+(x?'':' ok')+'" data-k="same" style="cursor:pointer">🔗 본점과 같게'+(SKIN[save.eq.skin|0]&&SKIN[save.eq.skin|0].sz&&!b2Big(save.eq.skin|0)?' (작은 가게만)':'')+'</span></div>'+row('작은 가게','skin',SKIN,e.sk)+b2BigRow(x,e.sk)+row('차양','awn',AWN,e.aw)+row('간판','sign',SIGN,e.sg)+'</div>';
 bzShow('🎨','2호점 꾸밈 바꾸기',h,'다 했어요',()=>bzHide());
 const redo=keep=>{store();snd('tap');lotPutB(b.l);b2LotFix();const sc=$('bzb').scrollTop;visitB({row:Object.assign({u:meUid()},b2Look(b.l))});if(keep){b2Deco();$('bzb').scrollTop=sc}else bzHide()};
 document.querySelectorAll('.b2t2').forEach(bt=>bt.onclick=()=>{const i=+bt.dataset.i;if(i===cur)return;b.th=i;toast(B2TH[i].e+' '+B2TH[i].n+' 테마로 바꿨어요 · 다시 바꾸려면 🎨');redo(false)});
 b2BigTap(ch=>{if(ch)redo(true);else{const sc=$('bzb').scrollTop;b2Deco();$('bzb').scrollTop=sc}});
 document.querySelectorAll('.b2x2').forEach(bt=>bt.onclick=()=>{const k=bt.dataset.k;if(k==='same'){if(!b.ex)return;delete b.ex;toast(b2Sm(save.eq.skin|0)||b2Big(save.eq.skin|0)?'🔗 2호점 외관을 본점과 같게 해요':'🔗 본점은 큰 외관이라, 2호점은 쓰던 작은 외관으로 보여요')}else{const i=+bt.dataset.i;b.ex=Object.assign(b2Ex(),{[{skin:'sk',awn:'aw',sign:'sg'}[k]]:i});toast('🏠 2호점 외관을 바꿨어요 · 동네 지도에서 보여요')}redo(true)})}
function visitB(it){let r=it.row;if(save.b2&&save.b2.l&&r&&r.u===meUid())try{r=Object.assign({},r,b2Look(save.b2.l),{u:r.u})}catch(e){}r=Object.assign({},r,{room:Math.max(r.room|0,b2RoomOf(r.lv))});visit(r.u,'street',{n:r.n,nk:r.nk,g:r.g,room:r.room,rt:r.rt,sc:0,lk:0,br:1,mk:r.mk||'',th:r.th|0,lv:r.lv|0,z:r.z,eq:{wall:(B2TH[(r.th|0)%B2TH.length]||B2TH[0]).w,floor:(B2TH[(r.th|0)%B2TH.length]||B2TH[0]).f,skin:r.sk,awn:r.aw,sign:r.sg,r5:1},fur:b2Fur(r)})}
/* 2호점 자리 고르기: 동네 지도에서 빈 땅 톡 */
let stPickB=false;
function b2Move(h){if(!window.NET||NET.off||!NET.lotMoveB){toast('📶 인터넷이 연결되면 2호점을 낼 수 있어요');return}const b=save.b2;if(!b)return;const zk=h.zone||SV.LID.get(h.lot).z,Z=B2Z[zk]||B2Z.alley,zi=BIZ.ZK[zk],same=b.l&&b.z===zk,back=same?0:Math.floor((b.paid|0)/2),cost=same?0:Math.max(0,Z.k-back),f=stTown*1000+h.lot;
 const go=()=>{if(save.coins<cost){toast('코인이 부족해요! (🪙 '+fmt(cost)+')');snd('no');return}toast('🏪 2호점 자리 잡는 중…');
  NET.lotMoveB(f,b.l||null,b2Look(f)).then(()=>{b2Tick();save.coins-=cost;if(!same)b.paid=Z.k;b.l=f;b.z=zk;b.st=Date.now();b.h=JSON.stringify(b2Look(f));stPickB=false;lotPutB(f);store();bizBtn();snd('fanfare');if(window.JUICE)JUICE.confetti(80);toast('🏪 '+zi.e+' '+zi.n+'에 2호점을 열었어요!'+(Z.m?' 2호점 수입 +'+Math.round(Z.m*100)+'%':''));stBuild()})
   .catch(e=>{console.warn('lotMoveB',e&&e.code||e);snd('no');toast('앗, 방금 다른 가게가 들어왔어요 · 지도를 새로 불러요');lotsLoad(stTown,true).then(()=>{if(scr==='street')stBuild()})})};
 JUICE.ask('🏪 '+zi.e+' '+zi.n+'에 2호점을 낼까요?',(Z.m?'2호점 수입 +'+Math.round(Z.m*100)+'% · ':'수입 효과 없음 · ')+(same?'같은 상권이라 무료로 옮겨요':'🔑 권리금 '+fmt(Z.k)+(back?' − 옛 권리금 절반 '+fmt(back):'')+' → 🪙 '+fmt(cost)),'🏪 2호점 열기',go,'그만두기',()=>{})}
const lotPutB=f=>{const me=meUid(),t=Math.floor(f/1000),K=LOT_K+'_'+t,c=lsJ(K),rows=((c&&c.rows)||[]).filter(x=>!(x.u===me&&x.b)&&x.l!==f);rows.push(Object.assign({l:f,u:me,t:Date.now()},b2Look(f)));lsJ(K,{d:dayKey(),rows});if(t===stTown)stLots=rows};
/* 2호점 칸 지키기: 하루 한 번 모습 맞추기, 14일 비운 사이 뺏겼으면 자리 없음으로 (권리금은 돌려주지 않아요 — 본점과 같은 규칙) */
let b2Busy=false;
let b2Again=false;
async function b2LotFix(){const b=save.b2;if(b2Busy){b2Again=true;return}if(!b||!b.l||!window.NET||NET.off||!NET.lotMoveB)return;const me=meUid();if(!me)return;b2Busy=true;
 try{const rows=await lotsLoad(Math.floor(b.l/1000),false),o=rows.find(x=>x.l===b.l);if(o&&o.u!==me&&wasMe(o,b.u,b2Name())){if(Date.now()-o.t>LOT_TTL)try{await NET.lotMoveB(b.l,null,b2Look(b.l));b.u=me;lotPutB(b.l);store()}catch(e){}return}if(o&&o.u!==me){b.l=null;b.z=null;store();toast('🏪 오래 비운 사이 2호점 자리를 다른 가게가 가져갔어요 · 2호점 카드에서 다시 골라 주세요');return}
  const lk=JSON.stringify(b2Look(b.l));if(!o||Date.now()-(b.st||0)>20*3600e3||b.h!==lk){await NET.lotSync(b.l,b2Look(b.l));b.st=Date.now();b.h=lk;lotPutB(b.l);store()}if(b.u!==me){b.u=me;store()}}catch(e){console.warn('b2LotFix',e&&e.code||e)}finally{b2Busy=false;if(b2Again){b2Again=false;setTimeout(b2LotFix,300)}}}
function b2Tick(){const b=save.b2;if(!b)return{acc:0,rate:0};const hr=attHr0();if(hr>(save.rHi|0))save.rHi=Math.round(hr);const rate=hr*b2P()*b2Zm(),now=Date.now(),dt=Math.max(0,Math.min(12,(now-(b.t||now))/36e5));const a0=Math.max(0,+b.acc||0);b.acc=Math.min(a0+rate*dt,Math.max(a0,rate*12)); /* 수입이 잠깐 0이어도 모아 둔 돈은 안 줄어요 */b.t=now;return{acc:b.acc,rate}}
const b2Cost=L=>Math.max(10000,r1k(Math.max(save.rHi|0,attHr0())*B2H[L]));
function b2Card(){const b=b2Tick(),o=mgOf(),iv=save.b2.iv,cap=b.rate*12;store();
 let h='<div style="text-align:center"><img src="img/mg_'+(o?o.k:'al')+'3.webp" alt="" style="height:110px"></div><div class="sum" style="text-align:center"><b>🏪 2호점 · '+(o?o.e+' '+o.n:'')+' 점장</b><br><small>본점 시간당 순이익의 <b>'+Math.round(b2P()*100)+'%</b>를 벌어요 (지금 🪙'+fmt(Math.round(b.rate))+'/시간) · 최대 12시간 쌓여요</small>'+mbar(b.acc,cap||1,'#ffb35a')+'<b style="font-size:20px;color:#e8642a">🪙 '+fmt(Math.floor(b.acc))+'</b> <small>/ '+fmt(Math.round(cap))+'</small></div>';
 {const zi=save.b2.l?BIZ.ZK[save.b2.z]:null,Z=zi?B2Z[save.b2.z]:null,th=B2TH[(save.b2.th|0)%B2TH.length];
  h+='<div class="sum"><b>📍 2호점 자리</b> '+(zi?'<span class="chip ok">'+zi.e+' '+zi.n+' · 마을 '+Math.floor(save.b2.l/1000)+(Z.m?' · 수입 +'+Math.round(Z.m*100)+'%':'')+'</span>':'<span class="chip red">아직 동네에 자리가 없어요</span>')+'<br><small>동네 지도의 빈 땅에 2호점을 내요. 골목은 무료, 학교·역·야시장 300만(+5%) · 공원 1,000만(+8%) · 상가 5,000만(+12%) · 1등지 2억(+20%)</small><br><button id="b2map" style="height:40px;margin-top:6px;font-size:15px;padding:0 14px">🗺️ '+(zi?'자리 옮기기':'동네에 2호점 내기')+'</button></div>';
  h+='<div class="sum"><b>🎨 2호점 꾸밈 테마</b> <small>점장이 이 테마 가구로 알아서 꾸며요 (투자할수록 더 많이·더 좋게)</small><div class="chips">'+B2TH.map((t,i)=>'<span class="chip b2t'+(i===(save.b2.th|0)%B2TH.length?' ok':'')+'" data-i="'+i+'" style="cursor:pointer">'+t.e+' '+t.n+'</span>').join('')+'</div></div>';
  const x=save.b2.ex,e=b2Ex(),row=(t,k,L,cur)=>'<div style="margin-top:6px"><small>'+t+'</small><div class="chips">'+L.map((o,i)=>(save.own[k]||[]).includes(i)&&!o.sz?'<span class="chip b2x'+(x&&cur===i?' ok':'')+'" data-k="'+k+'" data-i="'+i+'" style="cursor:pointer">'+o.e+' '+o.n+'</span>':'').join('')+'</div></div>';
  h+='<div class="sum"><b>🏠 2호점 외관</b> <small>가진 외관 중에서 2호점만 따로 골라요</small><div class="chips"><span class="chip b2x'+(x?'':' ok')+'" data-k="same" style="cursor:pointer">🔗 본점과 같게'+(SKIN[save.eq.skin|0]&&SKIN[save.eq.skin|0].sz&&!b2Big(save.eq.skin|0)?' (작은 가게만)':'')+'</span></div>'+row('작은 가게','skin',SKIN,e.sk)+b2BigRow(x,e.sk)+row('차양','awn',AWN,e.aw)+row('간판','sign',SIGN,e.sg)+'</div>'}
 h+='<div class="sum"><b>💼 2호점 투자</b> <small>1레벨마다 2호점 +2% · <b>본점 순이익 +0.5%</b> (최대 75% · 본점 +15%)</small><div class="chips" style="margin-top:6px"><span class="chip ok">🏪 2호점 비율 '+Math.round(b2P()*100)+'%</span><span class="chip ok">🏠 본점 +'+(Math.round(BIZ.b2Bonus(save)*1000)/10)+'%</span>'+(()=>{const L=b2Lv(),R=b2Room();return'<span class="chip">📐 넓이 '+R+'칸'+(R<11?' · Lv'+(3*(Math.floor(L/3)+1))+'에 넓어져요':' · 최대')+'</span>'})()+'</div>';B2K.forEach((k,i)=>{const L=iv[i]|0,mx=L>=10;h+='<div style="display:flex;align-items:center;gap:8px;margin-top:8px"><div style="flex:1"><b>'+k.e+' '+k.n+' Lv'+L+'</b><br><small>'+k.d+'</small>'+mbar(L,10,'#7cc86a')+'</div><button class="b2i" data-i="'+i+'" style="height:44px;padding:0 10px;font-size:15px;'+(mx?'background:#e8e8e8':'')+'"'+(mx?' disabled':'')+'>'+(mx?'최고!':'🪙 '+fmtK(b2Cost(L)))+'</button></div>'});h+='</div>';
 bzShow('🏪','2호점',h,b.acc>=1?'🪙 '+fmt(Math.floor(b.acc))+' 받기':'아직 모인 돈이 없어요',()=>{const t=b2Tick();const g=Math.floor(t.acc);if(g<1){toast('조금 뒤에 다시 와 주세요');return}save.b2.acc-=g;save.coins+=g;store();bizBtn();snd('coins');if(window.JUICE)JUICE.confetti(60);toast('🏪 2호점에서 🪙'+fmt(g)+' 받았어요');b2Card()},'닫기',()=>{bzHide();renderHome()});
 {const m=$('b2map');if(m)m.onclick=()=>{bzHide();stPickB=true;openStreet();setTimeout(()=>toast('🏪 2호점을 낼 빈 땅(점선 칸)을 눌러 주세요'),400)}}
 document.querySelectorAll('.b2t').forEach(bt=>bt.onclick=()=>{save.b2.th=+bt.dataset.i;store();snd('tap');toast(B2TH[save.b2.th].e+' '+B2TH[save.b2.th].n+' 테마로 꾸밀게요');if(save.b2.l)b2LotFix();b2Card()});
 b2BigTap(ch=>{if(ch&&save.b2.l)b2LotFix();const sc=$('bzb').scrollTop;b2Card();$('bzb').scrollTop=sc});
 document.querySelectorAll('.b2x').forEach(bt=>bt.onclick=()=>{const k=bt.dataset.k;if(k==='same'){if(!save.b2.ex)return;delete save.b2.ex;toast(b2Sm(save.eq.skin|0)||b2Big(save.eq.skin|0)?'🔗 2호점 외관을 본점과 같게 해요':'🔗 본점은 큰 외관이라, 2호점은 쓰던 작은 외관으로 보여요')}else{const e=b2Ex(),i=+bt.dataset.i;save.b2.ex=Object.assign(e,{[{skin:'sk',awn:'aw',sign:'sg'}[k]]:i});toast('🏠 2호점 외관을 바꿨어요')}store();snd('tap');if(save.b2.l)b2LotFix();const sc=$('bzb').scrollTop;b2Card();$('bzb').scrollTop=sc});
 document.querySelectorAll('.b2i').forEach(bt=>bt.onclick=()=>{const i=+bt.dataset.i,L=iv[i]|0;if(L>=10)return;const c=b2Cost(L);if(save.coins<c){snd('no');toast('🪙 '+fmt(c)+'이 필요해요');return}b2Tick();save.coins-=c;iv[i]=L+1;store();bizBtn();snd('buy');if(window.JUICE)JUICE.confetti(40);toast(B2K[i].e+' '+B2K[i].n+' Lv'+(L+1)+' · 2호점 비율 '+Math.round(b2P()*100)+'%');b2Card()})}
/* 🏆 11/14 지난 주 꾸미기 성장 상위 30 보상: 월요일 뒤 처음 들어올 때 한 번 (2968주=11/16부터) */
const DWR=r=>r===1?30:r<=3?20:r<=10?10:r<=30?5:0;
function decoWkReward(){const W=Math.floor((Math.floor((Date.now()+32400000)/86400000)+3)/7)-1;if(W<2967||(save.dwR|0)>=W||!save.name)return;
 whenNet(N=>{if(!N.lastWk)return;N.lastWk().then(({W:w,rows})=>{if(w!==W||(save.dwR|0)>=W)return;save.dwR=W;const i=rows.findIndex(r=>r.u===N.uid),rk=i+1,n=rk?DWR(rk):0;store();if(!n)return;
  if(window.MEDAL)MEDAL.add(n);snd('fanfare');if(window.JUICE)JUICE.confetti(90);
  bzShow('🏆','지난 주 꾸미기 성장 '+rk+'위!','<div class="sum" style="text-align:center"><b style="font-size:20px">'+(rk<=3?['🥇','🥈','🥉'][rk-1]:'🏆')+' '+rk+'위 · 📈 +'+fmt(rows[i].v)+'</b><br><small>지난 주에 가게를 정말 많이 꾸몄어요!</small></div><div class="sum" style="text-align:center"><b>🏅 메달 +'+n+'</b><br><small>메달 상점에서 특별한 외관을 살 수 있어요</small></div>','🎉 좋아요',()=>bzHide())}).catch(()=>{})})}
/* ---------- 도감 · 별 ---------- */
function renderCol(){const g=grade(),nx=GR[g+1],nd=Object.keys(save.dex).length;
 let h='<div class="srow"><span>⭐ 별<b>'+save.stars+'</b></span><span>🏅 등급<b>'+GR[g].e+'</b></span><span>📖 도감<b>'+nd+'/'+R.an.length+'</b></span></div>';
 h+='<div class="cur" style="flex-direction:column;align-items:stretch;gap:4px"><div style="display:flex;justify-content:space-between;font-size:15px"><b style="font-weight:400">'+GR[g].e+' '+GR[g].n+'</b><span>'+(nx?nx.e+' '+nx.n+'까지 '+fmt(nx.at-grPts())+'점':'🎉 최고 등급!')+'</span></div>'+(nx?'<div class="bar" style="margin:2px 0"><i style="width:'+Math.round(100*(grPts()-GR[g].at)/(nx.at-GR[g].at))+'%"></i></div>':'')+'<div class="chips" style="justify-content:flex-start;margin:0"><span class="chip">🏅 '+fmt(grPts())+'점</span><span class="chip">🙋 '+fmt(save.served|0)+'명</span><span class="chip">💼 '+fmt(save.bizCust|0)+'명</span><span class="chip">📅 '+save.days+'일</span><span class="chip">💰 최고 '+fmt(save.bestNet)+'</span><span class="chip">🔥 '+save.bestCombo+'</span></div></div>';
 const rw=starRw();
 h+='<p class="ht" style="margin-top:12px"><b>⭐ 별 보상</b> <small style="opacity:.7">목표·단골로 별을 모아요</small></p><div class="gr3">'+rw.map((x,j)=>{const ok=save.stars>=x.st;return'<div class="uc'+(x.own||ok?'':' lk')+'"><div class="av">'+x.e+'</div><div class="nm">'+x.n+'</div><div class="st">'+x.sl+'</div>'+(x.own?'<button class="ub done">✅ 받음</button>':ok?'<button class="ub srw" data-j="'+j+'">🎁 받기</button>':'<button class="ub no">⭐ '+x.st+'</button>')+'</div>'}).join('')+'</div>';
 /* 🛍️ 12/5 별 상점은 상점 창으로 옮겼어요 → 바로가기 */
 h+='<button class="more" id="c2sp" style="display:block;margin:10px auto 0;font-size:15px">⭐ 별 상점은 🛍️ 상점으로 옮겼어요 ›</button>';
 h+='<p class="ht" style="margin-top:12px"><b>📖 손님 도감</b> <small style="opacity:.7">10번·30번 오면 단골 ⭐</small></p><div class="dx">'+R.an.map(a=>{const n=save.dex[a];const lv=save.dexS[a]||0;const im=window.ART_IMG&&window.ART_IMG[a];return'<div><b>'+(n!==undefined?(im&&im.src?'<img src="'+im.src+'" alt="" style="height:30px;vertical-align:middle">':a):'❓')+'</b>'+(n!==undefined?(lv?'⭐'.repeat(lv)+' ':'')+n+'번':'?')+'</div>'}).join('')+'</div>';
 h=h.replace('</div>','</div>'+(vgOk()?'<div class="sum"><b>📒 손님 수첩 '+VG.met(save)+'/12</b><br><small style="opacity:.75">자리 비운 사이 다녀간 손님들</small>'+vgGrid()+'</div>':'')+albumH());$('cb').innerHTML=h;vgBind($('cb'));
 {const g=$('c2sp');if(g)g.onclick=()=>{snd('tap');openShop(0)}}
 $('cb').querySelectorAll('.srw').forEach(bt=>bt.onclick=()=>{const x=rw[+bt.dataset.j];if(!x||x.own||save.stars<x.st)return;if(!save.own[x.k].includes(x.i))save.own[x.k].push(x.i);save.eq[x.k]=x.i;store();snd('win');syncShop();toast(x.e+' '+x.n+' 받았어요! 가게에 바로 달았어요 ✨');const sc=$('cb').scrollTop;renderCol();$('cb').scrollTop=sc;starDot()})}
$('cx').onclick=()=>show('hm');
/* ---------- 🛍️ 12/5 상점 (사용자 'A안'): 별 상점 · 메달 상점을 한곳에 · 코인 가구는 꾸미기에서 ---------- */
let spTab=0;
function openShop(tab){if(tab!=null)spTab=tab;renderShop(true);show('sp')}
function renderShop(top){[0,1].forEach(i=>$('sp'+i).className=i===spTab?'on':'');const L=$('spl'),sy=top?0:L.scrollTop;
 const sav=Math.max(0,(save.stars|0)-(save.starU|0)),md=window.MEDAL?MEDAL.get().n|0:0;
 $('spw').innerHTML='<span class="pill">⭐ '+sav+'</span> <span class="pill">🏅 '+md+'</span> <span class="pill">🪙 '+fmt(save.coins)+'</span>';
 let h='',acts=[];const act=fn=>{acts.push(fn);return acts.length-1};
 if(spTab===0){const SSH=starShop();
  h+='<div class="tip" style="text-align:center;font-size:14px;margin:2px 0 8px">⭐ 별은 목표 달성·단골 손님으로 모여요 <small style="opacity:.75">(모은 별 '+(save.stars|0)+' · 쓴 별 '+(save.starU|0)+')</small></div><div class="gr3">';
  SSH.forEach(x=>{const ok=sav>=x.c;h+='<div class="uc'+(ok?'':' lk')+'"><div class="av">'+x.e+'</div><div class="nm">'+x.n+'</div><div class="st">'+x.d+'</div><button class="ub'+(ok?'':' no')+'" data-sa="'+act(()=>{const a=Math.max(0,(save.stars|0)-(save.starU|0));if(a<x.c){snd('no');toast('⭐ 별이 '+(x.c-a)+'개 모자라요');return}
   JUICE.ask('⭐ '+x.n,x.d+' · 별 '+x.c+'개를 써요 (남는 별 '+(a-x.c)+')','⭐ 사기',()=>{const a2=Math.max(0,(save.stars|0)-(save.starU|0));if(a2<x.c)return;save.starU=(save.starU|0)+x.c;x.buy();store();snd('buy');renderShop();starDot()},'그만두기',()=>{})})+'">⭐ '+x.c+'</button></div>'});
  h+='</div>'}
 else{h+='<div class="tip" style="text-align:center;font-size:14px;margin:2px 0 8px">🏅 메달은 🔥 챌린지·꾸미기 순위로 모여요 · 누르면 내 가게에 입혀 봐요</div>';
  MG.forEach((g,ti)=>{const sl=SLOTS.find(x=>x.k===g.sl[0]);if(!sl)return;const its=sl.L.map((it,id)=>[it,id]).filter(([it])=>it.m);if(!its.length)return;
   h+='<p class="ht" style="margin:10px 0 4px"><b>'+g.n+'</b></p><div class="gr3">';
   its.forEach(([it,id])=>{const own=save.own[sl.k].includes(id),eqd=eqG(sl.k)===id,lk=own?null:lockOf(it),pic=it.img?'<img src="'+(it.img.indexOf('/')>=0?it.img:'img/bg_'+it.img+'.webp')+'" alt="" style="height:'+(sl.k==='skin'||sl.k==='fx'?52:38)+'px;display:block;margin:0 auto">':slotPic(sl.k,id)||it.e;
    const go=act(()=>{snd('tap');openMedal('sp',ti,sl.k,id)});
    h+='<div class="uc'+(eqd?' hot':'')+(lk?' lk':'')+'" data-sa="'+go+'" style="cursor:pointer"><div class="av" style="min-height:52px;display:flex;align-items:center;justify-content:center">'+pic+'</div><div class="nm">'+it.n+'</div><button class="ub'+(eqd?' done':lk?' no':own||md>=it.m?'':' no')+'" data-sa="'+go+'">'+(eqd?'✅ 사용 중':own?'👕 입히기':lk?lk:'🏅 '+it.m)+'</button></div>'});
   h+='</div>'})}
 h+='<button class="more" data-sa="'+act(()=>{snd('tap');openDeco('home')})+'" style="display:block;margin:14px auto 4px;font-size:15px">🪙 코인으로 사는 가구는 🎨 꾸미기에서 ›</button>';
 L.innerHTML=h;L.querySelectorAll('[data-sa]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();const f=acts[+e.dataset.sa];if(f)f()});L.scrollTop=sy}
$('sp0').onclick=()=>{spTab=0;snd('tap');renderShop(true)};$('sp1').onclick=()=>{spTab=1;snd('tap');renderShop(true)};
$('spx').onclick=()=>{show('hm');if(attShown)popNext()};
$('h7').onclick=()=>{au();if(!save.name){openName(true);return}openShop()};
/* ---------- 이름 · 설정 ---------- */
let nmFirst=false;
/* 🪧 12/22 VOC(최지우) '다 행복 붕어빵이라 누가 누군지 구분이 안 가요 · 중복 안 되게 · 완전한 글자로': 기본 이름을 가게마다 다르게 · 같은 이름이 있으면 못 씀 · ㅛ·ㅋ처럼 덜 쓴 글자 안 됨 */
const NA='포근|달콤|몽글|말랑|보들|따끈|노릇|바삭|겨울|별빛|달빛|햇살|구름|눈꽃|벚꽃|솜털|방울|조약|무지개|꼬마|졸린|배고픈|수줍은|용감한|느긋한|반짝|새벽|노을|바람|첫눈'.split('|'),NB_='붕어빵|토끼네|곰네|여우네|다람쥐네|고양이네|강아지네|펭귄네|수달네|판다네|오리네|양네|너구리네|부엉이네'.split('|');
const nmGen=()=>{for(let i=0;i<30;i++){const n=NA[Math.floor(Math.random()*NA.length)]+' '+NB_[Math.floor(Math.random()*NB_.length)];if(n.length<=8)return n}return'포근 토끼네'};
const nmSq=n=>String(n||'').replace(/\s+/g,''),nmDef=n=>/^(행복)?붕어빵(가게)?$/.test(nmSq(n)),nmJamo=n=>/[\u1100-\u11ff\u3130-\u318f]/.test(String(n||'')),nmPoor=n=>nmDef(n)||nmJamo(n)||(nmSq(n).match(/[가-힣A-Za-z0-9]/g)||[]).length<2;
const nmBad=n=>!n?'한 글자 이상 써 주세요':BADW.bad(n)?'다른 이름을 써 주세요 🙏':nmJamo(n)?'ㅋ·ㅛ처럼 덜 쓴 글자는 간판에 못 걸어요 · 완성된 글자로 써 주세요':nmDef(n)?'이 이름은 쓰는 가게가 아주 많아요 · 우리 가게만의 이름을 지어요':nmPoor(n)?'두 글자 이상 써 주세요':'';
/* 서버에 같은 이름이 있나 (띄어쓰기만 다른 것도) · 인터넷이 없거나 4초 넘으면 그냥 통과 */
const nmTaken=n=>new Promise(r=>{let d=false;const f=v=>{if(!d){d=true;r(v)}};setTimeout(()=>f(false),4000);if(!window.NET||NET.off||!NET.nameTaken){f(false);return}NET.nameTaken(n).then(f).catch(()=>f(false))});
/* 남의 가게 이름표: 기본 이름·덜 쓴 이름이면 사장님 닉네임이나 짧은 번호를 붙여 구분 */
const dNm=(n,nk,u)=>{n=String(n||'').trim()||'붕어빵';if(!nmPoor(n))return n;const b=nmJamo(n)&&!nmDef(n)?n:'행복 붕어빵';return nk&&!BADW.bad(nk)&&!nmPoor(nk)?b+' · '+nk:b+' #'+(uh(u||n)%1296).toString(36).padStart(2,'0')};
function cleanName(t){return String(t).replace(/[\u0000-\u001f\u007f<>&"\\]/g,'').replace(/\s+/g,' ').trim().slice(0,8)}
/* 🎁 챌린지 따라 하기를 끝낸 사람: 가게 오픈 자금 한 번 */
/* ⚡ 12/13 처음 온 사람이 가게 주소로 바로 왔으면(이번에 챌린지 화면을 안 거침): 단판 따라 하기부터 · 친구 가게 초대·구경 링크는 그대로 */
function f1Bounce(){try{if(gmF())return false;if(sessionStorage.getItem('bpCh')||localStorage.getItem('bpInv')||localStorage.getItem('bpQGift'))return false;const c=JSON.parse(localStorage.getItem('bungeoppang2Pub1')||'null');return !(c&&((c.runs|0)>0||(c.qruns|0)>0||c.tut))}catch(e){return false}}
/* 🏔️ 12/13 50단계는 가게 3일째에 한 번만 소개 */
const CHN=()=>B.maxSt({mode:'week',wid:B.weekId(Date.now())});
function c50Card(){if((save.days|0)<3||save.c50||!save.name)return false;let c=null;try{c=JSON.parse(localStorage.getItem('bungeoppang2Pub1')||'null')}catch(e){}save.c50=1;store();if(c&&(c.runs|0)>0)return false;
 bzShow('🏔️','더 긴 도전: '+CHN()+'단계 챌린지','<p style="text-align:center;margin:0;line-height:1.6">⚡ 무한 굽기가 짧은 한 판이라면<br><b>🏔️ '+CHN()+'단계</b>는 한 주 동안 단계를 오르는 긴 도전이에요<br><small>단계 사이 상점에서 키우기 · 주간 순위 · 🏅 메달</small></p>','🏔️ 해 볼래요',()=>{location.href='./?go=50'});return true}
function giftCheck(then){let g=0;try{g=localStorage.getItem('bpGift1')==='1'}catch(e){}if(!g||save.g1||!save.name){then&&then();return false}
 save.g1=1;save.coins+=3000;store();if(window.JUICE)JUICE.confetti(130);snd('fanfare');
 bzShow('🎁','첫 선물 도착!','<p style="text-align:center;margin:0">붕어빵 첫 성공 축하해요!<br>가게 오픈 자금 <b style="font-size:24px;color:#e8642a">🪙3,000</b>을 받았어요</p>','🪙 고마워요!',then);return true}
function openName(first){nmFirst=first;nmF1=false;$('nm1').textContent='✅ 이걸로 열어요';$('nmh').textContent=first?'내 붕어빵 가게 이름을 지어요!':'가게 이름 바꾸기';nmHm=false;$('nmx').textContent='취소';$('nmx').style.display=first?'none':'block';$('nmi').value=save.name||nmGen();$('nme').textContent='';show('nm');setTimeout(()=>{try{$('nmi').focus();$('nmi').select()}catch(e){}},50)}
let nmBusy=false,nmHm=false;function nmDice(){let e=$('nmdc');if(!e){e=document.createElement('button');e.id='nmdc';e.className='big sm';e.style.cssText='height:44px;font-size:16px;margin-top:8px';e.textContent='🎲 다른 이름 추천';$('nmi').after(e);e.onclick=()=>{snd('tap');$('nmi').value=nmGen();$('nme').textContent=''}}}nmDice();
$('nm1').onclick=()=>{if(nmBusy)return;const n=cleanName($('nmi').value),w=n===save.name&&!nmF1&&!nmFirst&&!nmPoor(n)?'':nmBad(n);if(w){$('nme').textContent=w;snd('no');return}if(n===save.name&&!nmF1&&!nmFirst){nmHm=false;nmSet(n);return}
 nmBusy=true;const b=$('nm1'),t0=b.textContent;b.textContent='이름 확인 중…';nmTaken(n).then(tk=>{nmBusy=false;b.textContent=t0;if($('nm').style.display!=='block')return;if(tk){$('nme').textContent='「'+n+'」 이름은 다른 가게가 쓰고 있어요 · 다른 이름을 지어 주세요';snd('no');return}nmHm=false;nmSet(n)})};
function nmSet(n){save.name=n;if(nmF1){nmF1=false;save.f1nm=0;fun('s8');store();snd('coins');toast('🪧 간판에 「'+n+'」 이름을 걸었어요!');toHome();return}if(nmFirst){fun('s2');save.biz=1;if(!save.d0&&!(save.days|0))save.d0=dayKey();invStart()}store();toHome();if(nmFirst&&!(save.days|0)){/* 💛 12/5 새 첫날 흐름 */save.f1n=1;save.tour=1;/* 처음 받은 의자·탁자·화분은 보관함으로 → 내가 고른 선물이 진짜 '첫 가구' */if((save.fur||[]).length<=4)save.fur=[];store();attShown=true;evShown=true;setTimeout(f1Boss,300)}else if(nmFirst){const go=()=>giftCheck(()=>{attShown=true;if(!attCard()){if(!save.tour)startTour();return}const o=$('bz1').onclick;$('bz1').onclick=()=>{o();if(!save.tour)setTimeout(startTour,400)}});
 /* 🧪 12/3 이름 다음 바로 '우리 가게 첫 메뉴' 만들기 (재료 4개 중 2개, 최소 ⭐3) → 이 메뉴로 장사 시작 */
 attShown=true;setTimeout(()=>{if(window.RCP)RCP.first(()=>{renderHome();go()});else go()},300)}if(!nmFirst)toast('간판이 바뀌었어요')};
$('nmi').addEventListener('keydown',e=>{if(e.key==='Enter')$('nm1').click()});$('nmx').onclick=()=>{if(nmHm){nmHm=false;toHome();return}show('set')};
/* 🪧 이미 있던 가게에 이름을 다시 지을지 물어봐요 (12/22 VOC). 떠나지 않게: 강제 아님('나중에 할게요') · 공짜 · 다른 창이 없을 때만 · 기본/덜 쓴 이름 = 3일에 한 번 최대 3번, 겹치는 이름 = 딱 한 번 */
const nmFree=()=>scr==='home'&&!f1Busy()&&!f1Day()&&![...document.querySelectorAll('.ov')].some(o=>o.id!=='hm'&&getComputedStyle(o).display!=='none');
function nmAsk(w){openName(false);nmHm=true;$('nmh').textContent='🪧 우리 가게만의 이름을 지어요!';$('nmi').value=nmGen();$('nmx').textContent='나중에 할게요';$('nm1').textContent='✅ 이 이름으로 바꿀게요';$('nme').textContent=w}
function nmNudge(){if(!save.name||!nmFree())return false;const n=save.name;
 if(nmPoor(n)){if((save.nmN|0)>=3||dayKey()-(save.nmA|0)<3)return false;save.nmA=dayKey();save.nmN=(save.nmN|0)+1;store();nmAsk(nmDef(n)?'「'+n+'」 가게가 많아서 이웃이 우리 가게를 못 찾아요':'지금 이름 「'+n+'」에 덜 쓴 글자가 있어서 알아보기 어려워요');return true}
 if(!save.nmC&&window.NET&&!NET.off&&NET.nameTaken){save.nmC=1;store();NET.nameTaken(n).then(tk=>{if(tk&&save.name===n&&nmFree())nmAsk('「'+n+'」 이름을 쓰는 가게가 또 있어요 · 그대로 써도 괜찮아요')}).catch(()=>{})}return false}
const sndLbl=()=>{const c=AU?AU.get():{mu:0,fx:0};$('smu').textContent=c.mu?'🎵 음악 켜짐':'🎵 음악 꺼짐';$('sfx').textContent=c.fx?'🔊 효과음 켜짐':'🔇 효과음 꺼짐';$('smu').classList.toggle('on',!!c.mu);$('sfx').classList.toggle('on',!!c.fx)};
$('smu').onclick=()=>{if(AU){AU.set('mu',!AU.get().mu);sndLbl()}};$('sfx').onclick=()=>{if(AU){AU.set('fx',!AU.get().fx);sndLbl();snd('ui')}};
$('sr').onclick=()=>openName(false);$('snw').onclick=()=>{show('hm');NEWS.open()};INSTALL.bind($('sin'));INSTALL.bind($('happ'));$('sxf').onclick=()=>{show('hm');INSTALL.xfer()};$('sc').onclick=()=>show('hm');
$('rst').onclick=()=>ask($('rst'),'⚠️ 가게가 모두 사라져요! 한 번 더',()=>{const sn=save.snd;save=DEF();save.snd=sn;store();f1Begin();toast('모두 지웠어요')});
/* 12/4 아래 창 접기·펴기 (기억해요 · 처음 둘러보기 중엔 항상 펼쳐요) */{const pn=document.querySelector('#hm .pn'),bt=$('hpt'),set=m=>{pn.classList.toggle('mini',m);bt.textContent=m?'▲':'▼';bt.setAttribute('aria-label',m?'창 펴기':'창 접기')};let m=false;try{m=localStorage.getItem('bpHmMini')==='1'}catch(e){}set(m&&!!save.tour);bt.onclick=e=>{e.stopPropagation();const nm=!pn.classList.contains('mini');set(nm);try{localStorage.setItem('bpHmMini',nm?'1':'0')}catch(e){}snd('tap')}}
/* 도와주기 셋 (손수레가 맨 위 · 사용자) */
function helpPick(){const v=gmV(),dn=dayN(),dy=gmOK(),cf=BIZ.cafeOn(save),left=Math.max(0,HB1-hbNow().n),b=(k,im,n,s)=>'<button class="hpk" data-h="'+k+'"><img src="'+im+'" alt=""><span><b>'+n+'</b><small>'+s+'</small></span></button>';
 bzShow('🙋','어디를 도와줄까요?',b('gm','img/vil/cart.webp','골목 손수레',gmDue(v)?'🎁 '+PALN[v.pi|0]+'가 선물을 들고 왔어요!':v?v.day+'일째 · 손님을 보고 미리 구워요':'손님을 보고 미리 구워요')+b('br','img/ui/fish.webp','붕어빵 타이쿤','틀에 넣고 뒤집어 구워요')+(cf?b('cf','img/ui/coffee.webp','카페','음료를 여러 잔 만들어요'):'')+(dy?b('dy','img/ui/bell.webp','하루 장사',dn>0?(dn+1)+'일째 · 딱 맞게 준비해서 완판하기':'딱 맞게 준비해서 완판하기'):'')+'<p class="ht" style="text-align:center;margin:8px 0 0;font-size:15px">'+(left?'오늘 보너스 '+left+'/'+HB1+'판 · '+['','','둘이','셋이','넷이'][2+(cf?1:0)+(dy?1:0)]+' 같이 써요':'오늘 보너스 판을 다 썼어요')+'</p>','닫기',()=>{});
 $('bzb').querySelectorAll('.hpk').forEach(e=>e.onclick=()=>{snd('tap');bzHide();const k=e.dataset.h;if(k==='gm')gmGo();else if(k==='dy')dayGo();else if(k==='cf')startCafe();else startDay()})}
$('h1').onclick=()=>{au();if(gmOK()||gfOn()&&!f1Busy())helpPick();else if(BIZ.cafeOn(save))helpPick();else startDay()};$('h2').onclick=()=>{au();openDeco('home')};$('h3').onclick=()=>{au();openUp('home',0)};$('h4').onclick=()=>{au();renderCol();show('col')};$('h6').onclick=()=>{au();if(!save.name){openName(true);return}if(window.RCP)RCP.open()};
const coLabel=()=>{const b=$('sco');if(b)b.textContent='💡 가게 코치 안내: '+(CO().off?'꺼짐':'켜짐')+' (눌러서 바꾸기)'};
const ckLabel=()=>{coLabel();$('sck').textContent='🧑‍🍳 사장님: '+COOKS[save.cook|0].n+' (눌러서 바꾸기)'};
$('h5').onclick=()=>{au();sndLbl();ckLabel();show('set')};
$('sco').onclick=()=>{const C=CO();C.off=C.off?0:1;if(!C.off){C.no={};C.lt={}}store();coLabel();snd('tap');toast(C.off?'💡 코치 안내를 껐어요 · 장부(📒)에서는 계속 볼 수 있어요':'💡 코치 안내를 켰어요')};
$('sck').onclick=()=>{save.cook=((save.cook|0)+1)%COOKS.length;applyCook();store();ckLabel();syncShop();snd('tap')};
/* ---------- 일시정지 ---------- */
function pauseGame(){if(scr==='cafe'){if(paused||CF.done)return;CF.up();paused=true;$('pause').style.display='block';return}if(scr!=='game'||!s||paused||s.ph!=='play')return;paused=true;$('pause').style.display='block'}
function resumeGame(){if(!paused)return;paused=false;$('pause').style.display='none';last=0}
$('home2').onclick=pauseGame;$('p1').onclick=resumeGame;
/* ---------- 조작 ---------- */
function tap(x,y){const h=A.tapPlay(x,y);if(h&&h.k==='c')count();drain()}
function count(){for(const c of s.cust){if(c&&c.happy&&!c.cnt){c.cnt=1;if(c.an==='🧐')continue;if(save.dex[c.an]===undefined){save.dex[c.an]=0;(s.dxNew=s.dxNew||[]).push(c.an);ui.ft.push({t:'도감 등록! '+c.an,x:225,y:150,c:'#fff',l:1.6})}save.dex[c.an]++}}}
function drain(){A.drainFx()}
/* 📱 11/11 아이폰 VOC '아래쪽 틀이 잘 안 눌려요': 아이폰은 터치 신호(touchstart)도 같이 받아서, 한쪽이 씹혀도 들어가게 (같은 자리 120ms 안 두 번은 한 번으로) */
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1);/* 11/12 VOC(아이폰) '반죽만 놨는데 아직!' = 터치 하나에 pointerdown·touchstart 둘 다 들어옴 (폰이 바쁘면 120ms 넘게 벌어짐) → 시간 대신 '다른 종류 신호끼리 짝'으로 한 번만 */
const PQ=[];const dupTap=e=>{const n=performance.now(),tp=e.__t?'t':'p';for(let i=PQ.length-1;i>=0;i--)if(n-PQ[i].n>700)PQ.splice(i,1);
 const j=PQ.findIndex(q=>q.tp!==tp&&Math.hypot(e.clientX-q.x,e.clientY-q.y)<40);if(j>=0){PQ.splice(j,1);return true}PQ.push({tp,n,x:e.clientX,y:e.clientY});return false};
const touchAlso=(el,fn)=>{if(!IOS)return;el.addEventListener('touchstart',e=>{for(const t of e.changedTouches)fn({clientX:t.clientX,clientY:t.clientY,pointerType:'touch',__t:1,preventDefault(){}})},{passive:true})};
const gameDown=e=>{e.preventDefault();au();if(scr!=='game'||paused||!s||s.ph!=='play')return;if(dupTap(e))return;const r=cv.getBoundingClientRect();tap((e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H)};
cv.addEventListener('pointerdown',gameDown);touchAlso(cv,gameDown);
/* ---------- 하루 그리기 (공용 화면 + 내 가게 꾸밈 색) ---------- */
const FLC=['#c9935f','#d2a46a','#c89a64','#7fbf6a','#a8a498','#b8384a','#8ac8e8','#f4c6d4','#c98d55','#a9d6f5','#d6a66e','#c8a6e8','#e8c069'];
/* 장사 화면: 챌린지처럼 가게 앞 거리 + 걸어오는 손님, 차양·마스코트는 내 가게 꾸밈 */
const AWX=[['#e8584a','#fff6ec'],['#4a8ae8','#fff6ec'],['#4ab86a','#fff6ec'],['#ff8ab0','#fff0f6'],['#ffcf3a','#fff6ec'],['rb'],['#2a3a7a','#ffd23a'],['#ffb0c8','#fff0f6'],['#d4a020','#fff3c0']];
function shopAwning(){const ac=AWX[save.eq.awn|0]||AWX[0],n=15,w=W/n;for(let i=0;i<n;i++){const c=ac[0]==='rb'?RB[i%RB.length]:i%2?ac[1]:ac[0];cx.fillStyle=c;cx.fillRect(i*w,60,w,16);cx.beginPath();cx.arc(i*w+w/2,76,w/2,0,Math.PI);cx.fill()}cx.fillStyle='rgba(0,0,0,.12)';cx.fillRect(0,60,W,3)}
function drawGame(){A.use(s,run,ui);A.drawPlay({street:true,title:'🙋 도와주기 시작!',sub:nm()+' · '+s.wea.n+' · 가게 Lv'+run.day,
 bg:t=>{cx.fillStyle='#ffe0b5';cx.fillRect(0,0,W,H);cx.fillStyle=FLC[save.eq.floor]||FLC[0];cx.fillRect(0,322,W,78);cx.fillStyle='rgba(255,255,255,.18)';cx.fillRect(0,322,W,6);cx.fillStyle='rgba(0,0,0,.14)';cx.fillRect(0,328,W,4);cx.fillStyle='#6b5344';cx.fillRect(0,394,W,310)},
 front:t=>{shopAwning();const g=cx.createLinearGradient(0,318,0,330);g.addColorStop(0,'#b97d4a');g.addColorStop(1,'#a06a3a');cx.fillStyle=g;cx.fillRect(0,318,W,8)},
 head:t=>{rr(0,0,W,58,0,typeof THEME!=='undefined'?THEME.hud():'#8a5a3a');tx(s.wea.e+' 🏪Lv'+run.day,12,18,20,'#fff','left');tx('🪙 '+fmt(save.coins+s.net),388,18,ui.hud>0?27:22,ui.hud>0?'#fff6c0':'#ffe9a0','right');
  const r=live(),gd=gdone();goals.forEach((g,i)=>{const ok=gd.done[i]||g.p.ok(r,g.n),x=8+i*146;rr(x,34,138,20,10,ok?'#4fa860':'rgba(0,0,0,.3)');tx((ok?'✅':'')+g.p.sh(r,g.n),x+69,44,13,'#fff','center','rgba(0,0,0,.4)')})},
 mid:t=>{{const k=mgKey(),im=k&&window.ART_IMG&&ART_IMG[k];if(im&&im.complete&&im.naturalWidth){const h=66*im.naturalHeight/230,w=h*im.naturalWidth/im.naturalHeight,b=Math.abs(Math.sin(t*2))*3;cx.drawImage(im,404-w/2,326-h-b,w,h);const L=mgr().lv|0,ph=(t%8);if(ph<1.3){const msg=L===0?(ph<.65?'앗!':'에헤헤'):L===1?'어서 오세요!':L===2?'잘하고 있어요!':'오늘도 화이팅!';rr(404-46,326-h-30,92,24,12,'rgba(255,255,255,.92)');tx(msg,404,326-h-18,13,'#7a4a2a','center')}}}if(save.eq.mas>0){const M=MAS[save.eq.mas];if(M.e==='🌟')fish(30,300+Math.sin(t*3)*3,.3,'#ffcf3a','#a87010');else em(M.e,26,298+Math.sin(t*3)*3,30)}},
 fx:()=>{if(s.wea.e==='☀️')seasonFx(s.t,W,700,.6)}})}
/* ---------- 가게 순위 · 친구 가게 구경 (js/net.js) ---------- */
/* 💌 12/2 VOC '자랑 링크가 새 게임처럼 열려요': 가게 파일이 서버 연결(net.js, 늦게 실행되는 모듈)보다 먼저 돌아서 NET이 아직 없으면 바로 '연결 안 됨'으로 끝났음 → 없을 때도 기다려요(최대 12초) */
/* 🧭 12/2 첫날 길(퍼널) 재기: 처음 온 기기가 어느 단계까지 갔는지 단계마다 한 번만 (stat.js가 서버에 보냄, 12/2 이후 처음 온 기기만) */const fun=k=>{try{(window.FUNQ=window.FUNQ||[]).push(k);if(window.FUNGO)window.FUNGO()}catch(e){}};fun('s1');/* 12/19: 무한 굽기 끝의 '가게 열기'(선물)로 왔는지 따로 */try{if(localStorage.getItem('bpQGift'))fun('s9')}catch(e){}
function whenNet(fn,fail,n=0){const N=window.NET;if(N&&N.get)return fn(N);if((!N||N.pending)&&n<40)return setTimeout(()=>whenNet(fn,fail,n+1),300);if(fail)fail()}
const chNick=()=>{try{return String((JSON.parse(localStorage.getItem('bungeoppang2Pub1'))||{}).nick||'').slice(0,12)}catch(e){return''}};
function shopPayload(){return{rt:Math.max(0,Math.min(50,Math.round(BIZ.rt(save).v*10))),n:nm().slice(0,12),nk:chNick(),g:grade(),gp:Math.min(1e8,grPts()),sc:Math.min(30000000,decoScore()),rs:Math.max(0,Math.floor(decoScore())),room:save.room,eq:Object.assign({},save.eq,{cook:save.cook|0,r5:1},dayEq(),BIZ.f2Of(save)?Object.assign({f2:BIZ.f2Of(save)},save.eq2?{f2w:((save.eq2.wall!=null?save.eq2.wall:save.eq.wall)|0)*100+((save.eq2.floor!=null?save.eq2.floor:save.eq.floor)|0)}:{}):{},BIZ.f3Of(save)?Object.assign({f3:BIZ.f3Of(save)},save.eq3?{f3w:((save.eq3.wall!=null?save.eq3.wall:save.eq.wall)|0)*100+((save.eq3.floor!=null?save.eq3.floor:save.eq.floor)|0)}:{}):{}),fur:(()=>{const h4=BIZ.f4Of(save)?['4|@,'+[BIZ.f4Of(save),save.r4?1:0,...['wall','floor'].map(k=>((save.eq4&&save.eq4[k]!=null?save.eq4[k]:save.eq[k])|0))].join(',')]:[];const enc=(f,p)=>p+f.k+','+f.x+','+f.y+','+(f.d|0)+(f.s?','+Math.min(3,f.s|0):'');return h4.concat((save.fur||[]).filter(f=>!f.pend).map(f=>enc(f,'')),(save.fur2||[]).filter(f=>!f.pend).map(f=>enc(f,'2|')),(save.fur3||[]).filter(f=>!f.pend).map(f=>enc(f,'3|')),BIZ.f4Of(save)?(save.fur4||[]).filter(f=>!f.pend).map(f=>enc(f,'4|')):[]).slice(0,600)})()}} /* 12/4 사용자 '아린 붕어빵 2층 트리가 안 보여' → 1·2층 합쳐 120개에서 2층이 잘렸어요 → 400개 (규칙도 400) */ /* 🏢 2층 가구는 '2|' 붙여서 (옛 앱은 모르는 가구라 그냥 건너뛰어요) */
/* ⏳ 무료 한도에 걸렸을 때 안내 (1시간 안에 resource-exhausted가 났으면) */
const busyMsg=()=>window.NET&&NET.full&&Date.now()-NET.full<3600e3?'⏳ 지금 사람이 많아서 잠깐 못 불러와요 · 가게는 그대로 할 수 있어요':'';
/* 11/8 5.6.6: 꾸미기 완료(force)는 늘 올리고 결과를 보여 줘요 · 실패하면 이유(에러 이름)를 화면에 */
function syncShop(force){if(!save.name)return;whenNet(N=>{const d=shopPayload(),h=JSON.stringify(d);if(!force&&h===save.upH)return;N.save(d).then(sc=>{/* 점수가 천천히 올라가는 중이면 다음에 또 보내요 (11/18: 앱이 켜져 있으면 30분마다 자동으로) */const part=typeof sc==='number'&&sc<d.sc||!!N.gpPart;save.upP=part?Date.now():0;if(!part)save.upH=h;save.upE=0;store();if(force)toast('🏪 가게 순위에 올렸어요')}).catch(e=>{const c=String(e&&(e.code||e.message)||e).slice(0,60);console.warn('shop sync',c);save.upH='';save.upE={t:Date.now(),c};store();if(force||!save.upEs){save.upEs=1;toast('⚠️ 가게를 순위에 못 올렸어요 · '+c+' · '+String(N.uid||'?').slice(0,6))}})},()=>{if(force)toast('⚠️ 가게 순위 서버에 연결이 안 돼요')})}
const lvOf=sc=>Math.min(40,1+Math.floor(Math.sqrt((sc|0)/20)));
let rkBy='sc',rkFrom='home';
function openRank(by){rkBy=by||rkBy;scr='rk';show('rk');renderRank()}
function renderRank(){$('rk0').className=rkBy==='sc'?'on':'';$('rk1').className=rkBy==='lk'?'on':'';$('rk2').className=rkBy==='wk'?'on':'';$('rk3').className=rkBy==='gp'?'on':'';$('rkh').textContent=rkBy==='gp'?'👑 가게 등급 점수 순 · 도와주기 손님 1명 = 1점 · 놔둬도 오는 손님 4명 = 1점':rkBy==='wk'?'이번 주에 꾸미기 점수가 오른 만큼 · 🏆 다음 월요일 🏅 메달 (1위 30 · 2~3위 20 · ~10위 10 · ~30위 5)':rkBy==='sc'?'꾸미기 점수가 높은 가게 · 이름을 누르면 구경해요':'좋아요를 많이 받은 가게 · 이름을 누르면 구경해요';
 const L=$('rkl');L.innerHTML='<p class="ht">불러오는 중…</p>';
 whenNet(N=>{N.top(rkBy).then(rows=>{if(scr!=='rk')return;if(!rows.length){L.innerHTML='<p class="ht">'+(rkBy==='wk'?'이번 주엔 아직 점수가 오른 가게가 없어요. 가구를 놓으면 1등이 될 수 있어요! 📈':rkBy==='gp'?'아직 등급 점수가 올라온 가게가 없어요. 새 버전으로 들어오면 올라가요! 👑':'아직 올라온 가게가 없어요. 꾸미기를 마치면 내 가게가 올라가요! 🏪')+'</p>';return}L.innerHTML='';
  rows.forEach((r,i)=>{const d=document.createElement('div');d.className='rr'+(r.u===N.uid?' me':'');d.innerHTML='<b>'+(i<3?['🥇','🥈','🥉'][i]:(i+1))+'</b><span class="nm"><span></span><small></small></span><span class="vl">'+(rkBy==='gp'?(GR[gradeOf(r.gp)]||GR[0]).e+' '+fmt(r.gp):rkBy==='wk'?'📈 +'+fmt(r.gw):rkBy==='sc'?'✨ '+fmt(r.sc):'❤️ '+fmt(r.lk))+'</span>';
   d.querySelector('.nm span').textContent='🏪 '+r.n;const rg=r.gp>0?gradeOf(r.gp):r.g;d.querySelector('.nm small').textContent=(GR[rg]?GR[rg].e+' '+GR[rg].n:'')+' · Lv'+lvOf(r.sc)+((r.rt|0)>=10?' · ⭐'+((r.rt|0)/10).toFixed(1):'')+(r.nk?' · 🙂 '+r.nk:'');d.onclick=()=>visit(r.u,'rk');L.appendChild(d)});
  const f=document.createElement('p');f.className='ht';f.style.textAlign='center';f.textContent=rows.length>=30?'위쪽 30곳만 보여요':rows.length+'곳';L.appendChild(f)}).catch(()=>{L.innerHTML='<p class="ht">'+(busyMsg()||'불러오지 못했어요. 잠시 뒤에 다시 눌러 주세요.')+'</p>'})},()=>{L.innerHTML='<p class="ht">지금은 연결할 수 없어요.</p>'})}
$('nb').onclick=()=>{au();syncShop();openRank('wk')};$('rk0').onclick=()=>openRank('sc');$('rk1').onclick=()=>openRank('lk');$('rk2').onclick=()=>openRank('wk');$('rk3').onclick=()=>openRank('gp');$('rkr').onclick=()=>{whenNet(N=>N.bust());renderRank()};$('rkx').onclick=()=>toHome();
/* 구경 */
let vd=null,vuid=null,vfur=[],vfur2=[],vfur3=[],vfur4=[],vf4=null,vFL=1,vF2=false,vFrom='home',vBr=false;
function lookFrom(d){const eq=d.eq||{},g=k=>{const sl=SLOTS.find(x=>x.k===k),v=eq[k]|0;return sl&&sl.L[v]?v:0};const sk=g('sky'),wi=g('wall');
 return{xmas:window.XMAS&&XMAS(),g:d.g|0,n:Math.max(4,Math.min(11,d.room|0)),wall:{c:(WALL[wi]||WALL[0]).c,id:wi},floor:g('floor'),sky:skyCols(sk),sk0:!sk,bg:skyBg(sk),night:skyNt(sk),awn:g('awn'),sign:g('sign'),name:String(d.n||'').slice(0,12),top:g('top'),lit:g('lit'),sL:SIDE[g('sL')]||SIDE[0],sR:SIDE[g('sR')]||SIDE[0],mas:MAS[g('mas')]||MAS[0]}}
/* 구경·처음 화면은 손님이 이미 와 있는 모습으로 (20초쯤 미리 돌려요) */
const vTop=()=>{const e=vd&&vd.eq||{};return vf4?4:(e.f3|0)>=5?3:2};
let vPre=null,hPre=0,hPre2=0;
function visit(uid,from,pre){vFrom=from||'home';vBr=!!pre;/* 11/24: 돌아갈 곳 이름을 버튼에 */$('vx').textContent={street:'← 동네로',rk:'← 순위로',gb:'← 방명록',fd:'← 찾기로'}[vFrom]||'← 내 가게';vd=null;vuid=uid;vfur=[];IS.reset();IS.resetPan();scr='visit';show('vs');$('vloc').style.display='none';$('vnm').textContent='불러오는 중…';$('vinfo').textContent='';$('vlk').className='';$('vlk').textContent='❤️ 좋아요';$('vnt').className='';$('vnt').textContent='💌';
 whenNet(N=>{(pre?Promise.resolve(pre):N.get(uid)).then(d=>{if(scr!=='visit'||vuid!==uid)return;if(!d){toast('아직 가게를 꾸미지 않은 사람이에요');leaveVisit();return}
  vd=d;if(uid!==N.uid)twVisit(uid);if(vFrom==='url')fun('v1');/* 🏪 11/27 2호점은 점장이 카운터를 지켜요 */if(d.br&&MGK.some(x=>x.k===d.mk)){const im=new Image();im.src='img/mg_'+d.mk+'3.webp';window.ART_IMG.cook=im}else{const c=COOKS[(d.eq&&d.eq.cook)|0]||COOKS[0];if(c.f){const im=new Image();im.src=c.f;window.ART_IMG.cook=im}else delete window.ART_IMG.cook}{const pf=x=>{const a=String(x).replace(/^[234]\|/,'').split(',');const v={k:a[0],x:+a[1],y:+a[2],d:(+a[3])|0},st=Math.max(0,Math.min(3,(+a[4])|0));if(st)v.s=st;return v},L=d.fur||[];vfur=L.filter(x=>!/^[234]\|/.test(String(x))).map(pf).filter(it=>IS.CK(it.k));vfur2=L.filter(x=>/^2\|/.test(String(x))).map(pf).filter(it=>IS.CK(it.k));vfur3=L.filter(x=>/^3\|/.test(String(x))).map(pf).filter(it=>IS.CK(it.k))}vF2=false;vFL=1;IS.fixWide(vfur,Math.max(4,Math.min(11,d.room|0)));IS.fixDoor(vfur,Math.max(4,Math.min(11,d.room|0)));{const f2=Math.min(11,(d.eq&&d.eq.f2)|0),rn=Math.max(4,Math.min(11,d.room|0)),cut=(L,n)=>L.filter(it=>!IS.cells(it).some(c=>c.x===n-2&&c.y===0));if(f2>=5){vfur=cut(vfur,rn);vfur2=cut(vfur2,f2)}{const f3=Math.min(11,(d.eq&&d.eq.f3)|0);if(f3>=5)vfur3=cut(vfur3,f3);else vfur3=[];/* 🌙 네 번째 공간: 목록 맨 앞 '4|@,크기,옥상,벽,바닥' (eq는 24칸이 꽉 차서 가구 목록에 실어요 — 옛 앱은 모르는 가구라 건너뛰어요) */const h4=(d.fur||[]).map(String).find(x=>x.indexOf('4|@,')===0),a4=h4?h4.split(',').map(Number):null,n4=a4?a4[1]|0:0;vf4=f3>=11&&n4>=5&&n4<=11?{n:n4,r:a4[2]?1:0,w:a4[3]|0,f:a4[4]|0}:null;vfur4=vf4?cut((d.fur||[]).filter(x=>/^4\|[^@]/.test(String(x))).map(x=>{const a=String(x).slice(2).split(','),v={k:a[0],x:+a[1],y:+a[2],d:(+a[3])|0};if(+a[4])v.s=Math.min(3,a[4]|0);return v}).filter(it=>IS.CK(it.k)),n4):[]}}
  if(vFrom==='url'&&uid!==N.uid)toast('💌 '+((d.nk&&!BADW.bad(d.nk))?d.nk+'님이':'친구가')+' 가게 구경에 초대했어요!');
  $('vnm').innerHTML='';const a=document.createElement('span');a.textContent='🏪 '+(uid===N.uid?d.n||'':dNm(d.n,'',uid));const b=document.createElement('small');b.textContent=(d.nk?'🙂 '+d.nk+' 님의 가게':'')+'';$('vnm').append(a,b);renderVisit();
  $('vmk').style.display=save.name?'none':'block';
  /* 🏪 2호점 구경: 좋아요·스티커·신고는 본점에서만 */['vlk','vnt'].forEach(k=>$(k).style.display=vBr?'none':'');$('vb2').style.display=vBr&&uid===N.uid&&save.b2&&save.b2.l?'':'none';
  $('vrp').style.display=uid===N.uid||vBr?'none':'block';$('vloc').style.display=vBr||vFrom==='street'?'none':'block';if(uid===N.uid){$('vlk').className='done';$('vlk').textContent='🏠 내 가게';$('vnt').className='done'}else{N.liked(uid).then(l=>{if(l&&vuid===uid){$('vlk').className='done';$('vlk').textContent='❤️ 오늘 눌렀어요'}}).catch(()=>{});if(N.noteMine)N.noteMine(uid).then(k=>{if(k>=0&&vuid===uid){$('vnt').className='done';$('vnt').textContent=STK[k][0]}}).catch(()=>{})}}).catch(()=>{toast(busyMsg()||'불러오지 못했어요');leaveVisit()})},()=>{toast('지금은 연결할 수 없어요');leaveVisit()})}
function renderVisit(){if(!vd)return;if(vd.br){const zi=BIZ.ZK[vd.z]||{e:'🏘️',n:'골목'},th=B2TH[(vd.th|0)%B2TH.length]||B2TH[0];const mo=MGK.find(x=>x.k===vd.mk);$('vinfo').innerHTML='🏪 2호점 · '+zi.e+' '+zi.n+(mo?' · '+mo.e+' '+mo.n+' 점장':'')+'<br>'+th.e+' '+th.n+' 테마 · 💼 투자 Lv'+(vd.lv|0);return}$('vinfo').innerHTML=(GR[vd.g]?GR[vd.g].e+' '+GR[vd.g].n:'')+' · 🏪Lv'+lvOf(vd.sc)+((vd.rt|0)>=10?' · ⭐'+((vd.rt|0)/10).toFixed(1):'')+'<br>✨ 꾸미기 '+fmt(Number.isInteger(vd.rs)?vd.rs:vd.sc|0)+' · ❤️ '+fmt(vd.lk|0)}
function leaveVisit(){try{sessionStorage.removeItem('bpVisitQ')}catch(e){}vd=null;hPre=0;IS.reset();IS.resetPan();applyCook();$('vmk').style.display='none';if(vFrom==='street'){openStreet(null,true)}else if(vFrom==='rk'){openRank()}else if(vFrom==='gb'){openNotes()}else if(vFrom==='fd'){openFind()}else if(!save.name){scr='home';renderHome();openName(true)}else toHome()}
$('vx').onclick=leaveVisit;
$('vmk1').onclick=()=>{vFrom='home';leaveVisit()};
/* 📤 내 가게 자랑: 가게 모습을 크게 다시 그려 카드로 */
function shopSnap(){const off=document.createElement('canvas');off.width=900;off.height=960;const c2=off.getContext('2d');c2.scale(2,2);
 const A2=ART(c2,{shape:()=>save.eq.shape|0}),I2=ISO(c2,A2);I2.draw(performance.now()/1000,Object.assign(look(null),{f2v:false,n:save.room}),save.fur||[],{top:10,bottom:470,noCust:true,fit:true});return off}
$('nbs').onclick=()=>{au();syncShop();const n0=(save.ivR||[]).length,share=()=>whenNet(N=>go(N.uid),()=>go(null));
 bzShow('📤','자랑하고 친구 초대하기','<div style="text-align:center"><p style="margin:0 0 6px">이 링크로 친구가 <b>가게를 만들고 3일 동안</b> 들어오면</p><div class="chips"><span class="chip ok">친구 🪙20,000 · 🎫1</span><span class="chip ok">나 🪙'+fmt(invGift())+' · 🏅5</span></div><p class="ht" style="margin:6px 0 0">친구마다 받아요 · 지금 '+n0+'/'+IVMAX+'명'+(n0>=IVMAX?' (다 모았어요!)':'')+'</p></div>','📤 자랑하고 초대하기',share,'닫기',()=>{});invCheck(true);
 function go(uid){const url=location.origin+'/shop.html'+(uid?'?visit='+uid:'');const txt='🏪 내 붕어빵 가게 「'+nm()+'」 구경 와! ❤️ 눌러주고, 너도 가게 만들어 봐 🐟 (가게 만들고 3일 들어오면 선물 🎁)';
  SHARE.send(SHARE.shop({name:nm(),lv:shopLv(),sc:decoScore(),lk:0,snap:shopSnap(),url}),txt,url,'붕어빵 가게')}};
/* ❤️ 좋아요: 보냈을 때 · 이미 눌렀을 때 · 못 보냈을 때를 다르게 보여 줘요 (못 보냈으면 이유 코드도) */
$('vb2').onclick=()=>b2Deco();$('vlk').onclick=()=>{if(!vd||$('vlk').className==='done')return;whenNet(N=>{if(vuid===N.uid)return;const uid=vuid;$('vlk').className='done';$('vlk').textContent='❤️ 보내는 중…';
 N.like(uid).then(()=>{if(vuid!==uid)return;vd.lk=(vd.lk|0)+1;renderVisit();$('vlk').textContent='💖 보냈어요';snd('win');if(window.JUICE)JUICE.burst(330,700,'💖',8);{const tw=twNow();if(tw.lg<10){tw.lg++;const c=Math.max(500,Math.min(30000,r1k(attHr()*.05)));save.coins+=c;store();toast('💖 좋아요 +1! 고마움 +🪙'+fmt(c)+' ('+tw.lg+'/10) · 내일 또 누를 수 있어요')}else toast('💖 좋아요 +1! 내일 또 누를 수 있어요')}})
 .catch(e=>{const code=(e&&e.code||'').replace('firestore/','');N.liked(uid).then(l=>{if(vuid!==uid)return;if(l){$('vlk').textContent='❤️ 오늘 눌렀어요';toast('❤️ 이 가게엔 오늘 이미 눌렀어요 · 내일 또 눌러요')}else{$('vlk').className='';$('vlk').textContent='❤️ 좋아요';toast((busyMsg()||'좋아요를 못 보냈어요 · 잠시 뒤에 다시 눌러 주세요')+(code?' ('+code+')':''))}}).catch(()=>{$('vlk').className='';$('vlk').textContent='❤️ 좋아요';toast('좋아요를 못 보냈어요'+(code?' ('+code+')':''))})})})};
/* ---------- 💌 구경 반응: 스티커 방명록 (정해진 스티커만, 가게마다 하루 한 번) ---------- */
const STK=[['😍','예뻐요'],['🐟','맛있어 보여요'],['🛋️','인테리어 최고'],['🎉','축하해요'],['👍','또 올게요'],['🌸','따뜻해요'],['🔥','대박'],['🙌','배워 갈게요']];
/* 💌 1/2 사용자 '게임 중인 사람에게 편지 보내려면?' → 구경 간 가게의 💌를 누르면 맨 위에 붕어빵 편지 쓰기 (주인이 이웃에게도 받기를 켠 가게만) */
async function ltAsk(uid){const e=$('ltw');e.style.display=Date.now()<LTE?'':'none';e.className='no';e.textContent='편지함을 찾는 중…';e.onclick=null;try{const M=await(window.__ltFake||import('./ltnet.js?v=2')),g=await M.gid(uid),d=await M.box(g);if(vuid!==uid)return;if(d&&d.on&&d.o===uid){e.className='';e.innerHTML='🐟 붕어빵 편지 쓰기<small>설날 아침에 열려요</small>';e.onclick=()=>{snd('tap');location.href='letter.html?b='+g}}else e.textContent='아직 편지함을 안 만든 가게예요'}catch(x){e.textContent='지금은 편지를 쓸 수 없어요'}}
$('vnt').onclick=()=>{if(!vd)return;if(vuid===(window.NET&&NET.uid))return;$('ltw').style.display='none';ltAsk(vuid);if($('vnt').className==='done'){$('stph').textContent='💌 편지 남기기';$('stps').textContent='스티커는 오늘 남겼어요 · 내일 또 남길 수 있어요';$('stg').innerHTML='';$('stp').style.display='block';snd('tap');return}
 if(!save.name){toast('🏪 내 가게를 만들면 스티커를 남길 수 있어요');snd('no');return}
 $('stph').textContent='💌 스티커 남기기';$('stps').textContent='하루 한 번 · 가게 주인 방명록에 내 가게 이름과 함께 남아요';
 const g=$('stg');g.innerHTML='';STK.forEach((x,i)=>{const b=document.createElement('button');b.innerHTML='<b>'+x[0]+'</b>';b.append(x[1]);b.onclick=()=>sendNote(i);g.appendChild(b)});$('stp').style.display='block';snd('tap')};
/* 🚩 가게 신고: 이유 3가지 → 운영자가 확인하고 숨겨요 (자동으로 숨기지 않아요) */
const RPR=[['🤬','이상한 이름'],['📈','이상한 점수'],['❓','다른 문제']];
$('vrp').onclick=()=>{if(!vd)return;whenNet(N=>{if(vuid===N.uid){toast('내 가게예요');return}
 $('ltw').style.display='none';$('stph').textContent='🚩 신고하기';$('stps').textContent='운영자가 확인해서 문제가 있으면 숨겨요 · 장난 신고는 하지 말아 주세요';
 const g=$('stg');g.innerHTML='';RPR.forEach((x,i)=>{const b=document.createElement('button');b.innerHTML='<b>'+x[0]+'</b>';b.append(x[1]);b.onclick=()=>{$('stp').style.display='none';const u=vuid;N.report&&N.report(u,i).then(()=>toast('🚩 신고했어요. 고마워요!')).catch(()=>toast('이미 신고했거나 잠시 뒤에 다시 해 주세요'))};g.appendChild(b)});$('stp').style.display='block';snd('tap')},()=>toast('지금은 연결할 수 없어요'))};
$('stpx').onclick=()=>{$('stp').style.display='none'};
function sendNote(i){$('stp').style.display='none';const uid=vuid;whenNet(N=>{if(!N.note||uid===N.uid)return;$('vnt').className='done';
 N.note(uid,i).then(()=>{if(vuid===uid)$('vnt').textContent=STK[i][0];snd('win');if(window.JUICE)JUICE.burst(225,620,STK[i][0],8);toast('💌 '+STK[i][1]+'! 스티커를 남겼어요')})
 .catch(e=>{$('vnt').className='';if(e&&e.message==='noshop'){syncShop();toast('🏪 내 가게를 올리는 중이에요. 잠시 뒤에 다시 해 주세요')}else toast('오늘은 이미 남겼거나 잠시 뒤에 다시 해 주세요')})},()=>toast('지금은 연결할 수 없어요'))}
/* 📮 내 가게 방명록: 새로 온 스티커 수(10분마다 한 번 확인, 새 것만 읽어요) */
const NS_KEY='bpNoteSeen';const nSeen=()=>{try{return+localStorage.getItem(NS_KEY)||0}catch(e){return 0}};let nChkT=0,nNew=0;
function noteBadge(){const b=$('nnt');if(!b)return;b.style.display=save.name?'block':'none';/* 11/19 VOC '방명록이 가끔 안 눌려요': 누르는 사이 내용을 갈아 끼우면 아이폰에서 눌림이 사라져요 → 바뀔 때만 · '게시판 모양으로': 나무 테 + 코르크판 + 쪽지 */const h='<span class="gbt">방명록</span><span class="gbp"><b style="background:#fff6b0;transform:rotate(-8deg)"></b><b style="background:#ffd0dc;transform:rotate(6deg)"></b><b style="background:#c8ecff;transform:rotate(-3deg)"></b></span>'+(nNew?'<i>'+(nNew>=9?'9+':nNew)+'</i>':'');if(b.innerHTML!==h)b.innerHTML=h;nhdBadge()}
let nGen=0;function noteCheck(force){if(!save.name||(!force&&Date.now()-nChkT<600000))return;nChkT=Date.now();const gen=nGen;whenNet(N=>{if(!N.newNotes){nChkT=0;return}N.newNotes(nSeen()).then(n=>{if(gen!==nGen)return; /* 그 사이 방명록을 열어 읽었으면 옛 결과는 버려요 */nNew=n;noteBadge()}).catch(()=>{nChkT=0})},()=>{nChkT=0})}
addEventListener('net-ready',()=>noteCheck(true));
const ago=ms=>{const m=Math.max(0,Math.floor((Date.now()-ms)/60000));return m<1?'방금':m<60?m+'분 전':m<1440?Math.floor(m/60)+'시간 전':Math.floor(m/1440)+'일 전'};
function openNotes(){au();const L=$('gbl');L.innerHTML='<div style="text-align:center;padding:30px;opacity:.6">불러오는 중…</div>';show('gbv');scr='gb';
 /* 11/19: 인터넷이 안 되거나 불러오기 실패면 '불러오는 중…'에 멈추지 않고 다시 누르기 */
 const bad=()=>{if(scr!=='gb')return;L.innerHTML='<div style="text-align:center;padding:30px;line-height:1.7">📶 방명록을 못 불러왔어요<br><button id="gbr" style="margin-top:10px;height:40px;padding:0 16px">🔄 다시 불러오기</button></div>';const r=$('gbr');if(r)r.onclick=openNotes};
 whenNet(N=>{if(!N.notes){bad();return}N.notes().catch(e=>{console.warn('notes',e&&e.code||e);bad();return null}).then(rows=>{if(!rows)return;const seen=nSeen();L.innerHTML='';if(!rows.length){L.innerHTML='<div style="text-align:center;padding:30px;line-height:1.6;opacity:.7">아직 방명록이 없어요<br>📤 내 가게 자랑으로 친구를 불러 보세요!</div>'}
  rows.forEach(r=>{const x=STK[r.s]||STK[0],d=document.createElement('div');d.className='gb'+(Math.floor(r.t)>seen?' new':'');d.innerHTML='<b>'+x[0]+'</b><div></div>';const t=d.querySelector('div');const a=document.createElement('span');a.textContent=(BADW.bad(r.n)?'붕어빵 가게':r.n)+' 사장님 · '+x[1]+'!';const sm=document.createElement('small');sm.textContent=(r.nk&&!BADW.bad(r.nk)?'🙂 '+r.nk+' · ':'')+ago(r.t)+' · 놀러 가기 ›';t.append(a,sm);d.onclick=()=>{$('gbv').style.display='none';visit(r.u,'gb')};L.appendChild(d)});
  /* +1ms: 서버 시간은 1ms보다 잘게 저장돼서, 읽은 것과 같은 ms면 '새 것'으로 또 세어지던 문제 */const mx=rows.reduce((m,r)=>Math.max(m,Math.floor(r.t)),seen);try{localStorage.setItem(NS_KEY,String(mx))}catch(e){}nGen++;nNew=0;noteBadge()}).catch(()=>{L.innerHTML='<div style="text-align:center;padding:30px;opacity:.7">'+(busyMsg()||'불러오지 못했어요. 잠시 뒤에 다시 열어 주세요')+'</div>'})},()=>{L.innerHTML='<div style="text-align:center;padding:30px;opacity:.7">지금은 연결할 수 없어요</div>'})}
$('nnt').onclick=openNotes;$('gbx').onclick=()=>{$('gbv').style.display='none';toHome()};
/* ---------- 가게 첫 방문 안내 (건너뛰기 가능) ---------- */
/* ---------- 💛 12/5 첫날 (A안, 사용자 '첫 가구 놨을 때 정말 애정이 생겨야 돼') ----------
   새로 연 가게(save.f1n): 이름 → 첫 장사(손님 3명이면 끝) → 사장님 선물 가구 3개 중 하나 고르기 → 내 손으로 놓기
   → 손님이 와서 반응 → 폴라로이드 기념 사진(도감 앨범에 남아요) → 다음 할 일. 그동안 다른 창(사건·출석·수습생)은 쉬어요 */
var F1K=['f1_chair','f1_lamp','f1_flower'],f1Fx=null,f1Res=false,nmF1=false;
/* 🗓️ 12/8 첫날 점검(신규 30~50%가 이름 짓기 전에 나감): 처음 온 사람은 입력창 대신 귀여운 사장님 고르기(톡)부터 → 외관 → 첫 장사 → 그다음 이름 짓기.
   그동안 이름은 '행복 붕어빵'(임시, save.f1nm=1). 퍼널: s2 = 첫 화면 통과(사장님 고름), s8 = 이름 지음 */
/* ⚡ 12/13 단판 첫 판 선물(점수의 10%, 600~3,000): 가게를 열면 바로 넣어요 · 한 번만 (옛 따라 하기 선물 3,000과 겹치지 않게 g1도 표시) */
function qGiftTake(){let g=0;try{g=parseInt(localStorage.getItem('bpQGift'),10)||0;localStorage.removeItem('bpQGift')}catch(e){}g=Math.max(0,Math.min(3000,g));if(!g||save.qg)return 0;save.qg=g;save.g1=1;save.coins+=g;return g}
function f1Begin(){const gm=gmF();if(gm){save.gf=1;save.f1k=1;save.f1s=1;if(!save.qg&&!save.g1){const c=Math.max(2000,Math.min(3000,gm.g|0));save.qg=c;save.g1=1;save.coins+=c;setTimeout(()=>toast('🛒 첫 장사 선물 🪙 '+fmt(c)+'이 가게에 들어왔어요!'),900)}fun('s9')}const qg=qGiftTake();if(qg)setTimeout(()=>toast('⚡ 무한 굽기 선물 🪙 '+fmt(qg)+'이 가게에 들어왔어요!'),900);save.name=save.name||nmGen();save.f1nm=1;save.biz=1;if(!save.d0&&!(save.days|0))save.d0=dayKey();invStart();save.f1n=1;save.tour=1;/* 🌱 12/22 방금 첫 장사를 마치고 온 사람: 가게에서 또 굽지 않고 사장님 → 첫 가구 → 이름 → 사진 */try{if(localStorage.getItem('bpQF')){save.f1k=1;save.f1s=1;localStorage.removeItem('bpQF')}}catch(e){}if((save.fur||[]).length<=4)save.fur=[];store();attShown=true;evShown=true;toHome()}
function f1Name(){nmFirst=false;nmF1=true;$('nmh').textContent='🪧 우리 가게 이름을 지어요!';$('nm1').textContent='✅ 이 이름으로 정해요';$('nmx').style.display='none';$('nmi').value=nmPoor(save.name)?nmGen():save.name;$('nme').textContent='';show('nm')}
/* 첫날(새로 연 가게의 첫 날짜)엔 달력·출석·사건·수습생 창을 쉬어요 → 첫날 끝 카드의 '내일 약속'이 묻히지 않게 */
function f1Day(){return!!save.f1n&&!!save.d0&&dayKey()===save.d0}
function f1Busy(){return!!save.f1n&&!save.f1done}function f1Need(){return!!save.f1n&&!save.f1g&&(save.days|0)>=1}
function f1Date(d){const k=new Date(d*864e5);return(k.getUTCMonth()+1)+'월 '+k.getUTCDate()+'일'}
function f1El(id,html){let e=$(id);if(!e){e=document.createElement('div');e.id=id;$('box').appendChild(e)}e.innerHTML=html;return e}
/* 🧑‍🍳 12/5 사장님 고르기 · 🏠 가게 겉모습 고르기 (이름 다음, 첫 장사 전에 · 둘 다 선물이라 무료) */
function f1Pick(title,sub,items,cb,extra){const e=f1El('f1o','<div class="card f1c"><h2>'+title+'</h2><p class="f1s">'+sub+'</p><div class="f1r">'+items.map((it,i)=>'<button class="f1b" data-i="'+i+'"><img src="'+it.img+'" alt=""><span>'+it.n+'</span></button>').join('')+'</div><p class="f1s" style="opacity:.8;font-size:13px">나중에 언제든 바꿀 수 있어요</p>'+(extra||'')+'</div>');
 e.className='ov sh';e.style.display='block';e.style.zIndex='';snd('ui');e.querySelectorAll('.f1b').forEach(b=>b.onclick=()=>{e.style.display='none';snd('tap');cb(+b.dataset.i)})}
function f1Boss(){f1Pick('🧑‍🍳 우리 가게 사장님은?','함께 붕어빵을 구울 <b>사장님</b>을 골라요',[1,2,3,4].map(i=>({img:COOKS[i].f,n:COOKS[i].n.replace(' 사장님','')})),i=>{save.cook=i+1;save.f1b=1;fun('s2');store();try{const im=new Image();im.src=COOKS[save.cook].f;window.ART_IMG.cook=im}catch(e){}toast('🧑‍🍳 '+COOKS[save.cook].n+'과 함께해요!');if(save.f1k){setTimeout(()=>giftCheck(f1Gift)||0,350);return}setTimeout(f1Skin,350)},!(save.days|0)&&typeof INSTALL!=='undefined'&&INSTALL.xrecv?'<button id="f1xr" class="f1x">예전에 하던 기록이 있어요 ›</button>':'');const xr=$('f1xr');if(xr)xr.onclick=()=>{snd('tap');$('f1o').style.zIndex='40';INSTALL.xrecv()}}
function f1Skin(){const L=[0,1,2];f1Pick('🏠 가게 겉모습 고르기','동네에 보일 <b>우리 가게</b> 모습을 골라요',L.map(i=>({img:i?SKIN[i].img:'img/sk/'+(save.room<=4?'d0':'d1')+'.webp',n:SKIN[i].n})),k=>{const id=L[k];save.own.skin=save.own.skin||[0];if(!save.own.skin.includes(id))save.own.skin.push(id);save.eq.skin=id;save.f1s=1;store();toast('🏠 '+SKIN[id].n+(((SKIN[id].n.charCodeAt(SKIN[id].n.length-1)-44032)%28)?'으로':'로')+' 정했어요!');setTimeout(()=>giftCheck(f1Intro)||0,350)})}
function f1Intro(){bzShow('🐟','첫 장사를 시작해요!','<p style="text-align:center;margin:0">손님 <b>3명</b>에게 붕어빵을 팔아 봐요<br>첫 장사가 끝나면 <b style="color:#e8642a">🎁 사장님 선물</b>이 있어요</p>','🙋 장사 시작!',()=>startDay())}
function f1Gift(){scr='home';const it=F1K.map(k=>IS.CK(k));
 const e=f1El('f1o','<div class="card f1c"><h2>🎁 사장님 첫 선물!</h2><p class="f1s">첫 장사 축하해요! 우리 가게의 <b>첫 가구</b>를 하나 골라요</p><div class="f1r">'+it.map((f,i)=>'<button class="f1b" data-i="'+i+'"><img src="img/fu/'+f.k+'.webp?v=1" alt=""><span>'+f.n+'</span></button>').join('')+'</div><p class="f1s" style="opacity:.8;font-size:13px">고른 가구는 언제든 옮길 수 있어요</p></div>');
 e.className='ov sh';e.style.display='block';snd('fanfare');if(window.JUICE)JUICE.confetti(90);
 e.querySelectorAll('.f1b').forEach(b=>b.onclick=()=>{const k=F1K[+b.dataset.i];save.inv[k]=(save.inv[k]|0)+1;save.f1={k,d:dayKey()};store();snd('tap');e.style.display='none';f1Place()})}
function f1Place(){if(!save.f1)return;openDeco('home');dpick=save.f1.k;dsel=null;renderDeco();
 const f=IS.CK(save.f1.k),b=f1El('f1h','<b>💛 '+f.n+'</b><br>마음에 드는 자리를 <b>톡!</b> 해서 놓아요');b.style.display='block'}
function f1Placed(it){it.f1=save.f1.d;save.f1g=1;store();const b=$('f1h');if(b)b.style.display='none';
 snd('fanfare');if(window.JUICE)JUICE.confetti(140);
 setTimeout(()=>{dpick=null;dsel=null;scr='home';if(dFit0!=null){IS.fit=dFit0;dFit0=null}IS.resetPan();toHome();f1Fx={it,t0:performance.now()/1000,an:'🐰',pt:Math.floor(ptV(IS.CK(it.k).p)/100)+KIND_PT}},900)}
/* 손님 반응: 문에서 걸어와 가구 옆에서 '여기 너무 좋아요!' · 하트 · 매력 +N → 4.6초 뒤 기념 사진 */
function f1Draw(t){const F=f1Fx;if(!F||scr!=='home'||F2V)return;const u=performance.now()/1000-F.t0,n=save.room,it=F.it;
 const d=IS.iso(n-1,0),g=IS.iso(it.x,it.y),tx2=g.x+(it.x>=n-2?-34:34),ty2=g.y+6,w=Math.min(1,Math.max(0,(u-.3)/1.6)),e=1-Math.pow(1-w,2);
 const x=d.x+(tx2-d.x)*e,y=d.y+(ty2-d.y)*e-(w<1?Math.abs(Math.sin(u*11))*5:0);
 if(u<1.2){const k=1-u/1.2;cx.save();cx.globalAlpha=k*.8;cx.strokeStyle='#ffe27a';cx.lineWidth=4;cx.beginPath();cx.arc(g.x,g.y-20,26+u*40,0,7);cx.stroke();cx.restore()}
 animal(F.an,x,y-30,58,{walk:w<1?u*11:null,t:u,ph:1,mood:w>=1?'h':'n',shirt:'#ffd2e0'});
 if(w>=1){const v=Math.min(1,(u-1.9)*4);if(v>0){cx.save();cx.globalAlpha=v;const bw=150,bx=Math.max(6,Math.min(444-bw,x-bw/2)),by=y-112;rr(bx,by,bw,34,17,'#fff');cx.beginPath();cx.moveTo(x-8,by+34);cx.lineTo(x,by+44);cx.lineTo(x+8,by+34);cx.fillStyle='#fff';cx.fill();tx('여기 너무 좋아요! 💖',bx+bw/2,by+17,15,'#c03a6a','center');cx.restore()}
  for(let q=0;q<4;q++){const ph=((u-1.9)*.8+q/4)%1;if(u>1.9)em('💖',g.x-24+q*16,g.y-40-ph*50,14+q%2*4,1-ph)}
  if(u>2.3){const k=Math.min(1,(u-2.3)*3),yy=g.y-70-Math.min(30,(u-2.3)*30);cx.save();cx.globalAlpha=Math.min(1,k,(4.4-u)*2);tx('✨ 매력 +'+F.pt,g.x,yy,22,'#fff3a0','center','#7a4a1a');cx.restore()}}
 if(u>4.6){f1Fx=null;if(save.f1k&&save.f1nm)f1Name();else f1Photo()}}
/* 📸 폴라로이드: 가게 사진(손님 없이) + '○○의 첫 가구 · 날짜' → 도감 '추억 앨범'에 남아요 */
function f1Snap(){const s0=shopSnap(),c=document.createElement('canvas');c.width=600;c.height=520;const x=c.getContext('2d');x.fillStyle='#a8dc8a';x.fillRect(0,0,600,520);const k=Math.max(600/s0.width,520/s0.height),w=s0.width*k,h=s0.height*k;x.drawImage(s0,(600-w)/2,(520-h)/2+30,w,h);return c}
function f1Photo(){save.f1ph=1;store();let url='';try{url=f1Snap().toDataURL('image/jpeg',.82);localStorage.setItem('bpPh1',JSON.stringify({u:url,k:save.f1.k,d:save.f1.d,n:nm()}))}catch(e){}
 const f=IS.CK(save.f1.k)||{n:''},cap=esc(nm())+'의 첫 가구 · '+f1Date(save.f1.d);
 const e=f1El('f1p','<div class="f1pol"><div class="f1tape"></div>'+(url?'<img src="'+url+'" alt="">':'')+'<div class="f1cap">'+cap+'<small>💛 '+esc(f.n)+'</small></div></div><div class="f1pb"><button id="f1k" class="big">💛 간직할게요</button><button id="f1s" class="big sm">📤 자랑하기</button></div>');
 e.className='ov sh';e.style.display='block';snd('coins');
 $('f1k').onclick=()=>{e.style.display='none';f1Next()};
 $('f1s').onclick=()=>{try{const pv=f1Snap();whenNet(N=>go(N.uid),()=>go(null));function go(uid){const u2=location.origin+'/shop.html'+(uid?'?visit='+uid:'');SHARE.send(SHARE.shop({name:nm(),lv:shopLv(),sc:decoScore(),lk:0,snap:pv,url:u2}),'🏪 내 붕어빵 가게 「'+nm()+'」에 첫 가구를 놓았어요! 💛 구경 와 🐟',u2,'붕어빵 가게')}}catch(er){}}}
/* 🌙 첫날 끝 카드 (12/8 점검: '내일 올 이유'가 한 줄뿐이었음) → 내일 선물을 그림으로 + 자리 비운 동안 쌓일 코인 + 그 돈으로 살 수 있는 가구 그림 */
function f1Tmr(){let r=null;try{r=BIZ.rates(save,bctx())}catch(e){}const add=Math.max(0,Math.round(((r&&r.net)||0)*8/100)*100),tot=(+save.coins||0)+add;
 const L=IS.FUR.filter(f=>!f.gift&&!f.set&&f.p>=1000&&f.p<=tot&&!lockOf(f)&&!(save.inv[f.k]|0)&&!placed(f.k)).sort((a,b)=>b.p-a.p);return{add,tot,f:L[0]||null}}
function f1Next(){if(!save.n7){save.n7={g:1,last:dayKey(),t:Date.now(),o:2};store()}const N=save.n7,T=f1Tmr(),bx=n7O2(N)?N7B1:null;const vp=window.VG?(()=>{const v=VG.st(save);v.s=1;const p=v.p&&vgOn().has(v.p.f)?v.p:VG.pick(save,vgOn(),Date.now(),{f:save.f1&&save.f1.k});store();return p})():null,vf=vp&&IS.CK(vp.f);
 bzShow('🌙','우리 가게가 생겼어요!',(vp?'<div class="vgh">'+vgDuo(vp)+'<b>자리를 비우면 누가 다녀갈까요?</b><small>'+esc(vf.n)+jo(vf.n,'을','를')+' 좋아하는 손님이 <b>4시간쯤 뒤</b><br>사진과 선물을 두고 가요</small></div>':'')+'<div style="text-align:center;margin:0 0 6px"><b style="font-size:17px">🎁 7일 동안 매일 선물이 와요!</b>'+n7Board()+
  '<p style="margin:8px 0 2px;font-size:17px">내일: <b style="color:#e8642a">'+N7Tx(N)[1]+'</b></p>'+
  (gfOn()&&gmV()&&gmV().pr?'<p style="margin:0 0 2px;font-size:16px">🐼 내일 <b style="color:#e8642a">판다가 딸기잼</b>을 들고 손수레로 와요</p>':'')+
  (bx&&!vp?'<div class="f1tm">'+bx.map(k=>{const f=IS.CK(k);return f?'<span><img src="'+thumbOf(k)+'" data-tk="'+k+'" alt=""><small>'+esc(f.n)+'</small></span>':''}).join('')+'</div>':'')+'</div>'+
  (T.add>0?'<div class="f1tw">'+(vp?'💼 ':'💼 <b>영업 중</b>이라 자리를 비워도 돈이 쌓여요<br>')+'내일 이맘때면 <b style="color:#e8642a">🪙 약 '+fmt(T.tot)+'</b>'+(T.f&&!vp?'<div class="f1tf"><img src="'+thumbOf(T.f.k)+'" data-tk="'+T.f.k+'" alt=""><span>그 돈이면<br><b>'+esc(T.f.n)+'</b>도 살 수 있어요</span></div>':'')+'</div>':'')+
  (vp?'':'<p class="ht" style="margin:6px 0 0;text-align:center">🪑 가구를 더 놓을수록 손님이 많이 와요</p>'),
  gfOn()?'🛒 손수레 장보러 가기':'🎨 더 꾸미러 가기',()=>{save.f1done=1;store();if(gfOn()){gmGo();return}attShown=false;hnI=0;openDeco('home')},gfOn()?'🏠 가게 둘러보기':'좋아요! 다음에 올게요',()=>{save.f1done=1;store();attShown=false;hnI=0;renderHome();if(!backCard())attAuto(0)});
 /* 가구 그림이 아직 안 받아졌으면 받아지는 대로 다시 */let n=0;const iv=setInterval(()=>{let left=0;document.querySelectorAll('#bz img[data-tk]').forEach(im=>{const k=im.dataset.tk;if(TI.imgReady(k)){im.src=thumbOf(k);im.removeAttribute('data-tk')}else left++});if(!left||++n>40)clearInterval(iv)},250)}
/* 🐾 12/24 자리 비운 사이 다녀간 손님 (규칙·손님 표는 js/vg.js) — 다시 켜 볼 궁금함 만들기.
   첫 화면 줄(다음 손님 실루엣) → 4시간쯤 뒤 '똑똑' 창 → 우리 가게에서 찍은 사진 + 쪽지 + 작은 선물 → 손님 수첩(도감). 하루 2명까지 */
const vgOn=()=>new Set(allFur().map(it=>it.k)),vgOk=()=>!!window.VG&&!!save.name&&!f1Busy()&&(!!save.f1done||!save.f1n);
function vgInit(){if(!vgOk())return null;const v=VG.st(save),on=vgOn();if(!v.s){v.s=1;if(!v.p)VG.pick(save,on,Date.now(),{wait:0});store()}return VG.fix(save,on,Date.now())}
const vgDue=()=>{const p=vgInit();return!!p&&Date.now()>=p.at};
const vgWhen=p=>{const m=(p.at-Date.now())/6e4;return m<=0?'지금':m<25?'곧':m<60?Math.ceil(m/10)*10+'분쯤 뒤':Math.round(m/60)+'시간쯤 뒤'};
const vgCoin=()=>Math.max(500,Math.min(30000,Math.round(attHr()*.25/100)*100));
const vgSil='filter:brightness(0) opacity(.72)';
function vgLine(){const p=vgInit();if(!p)return vgOk()?'<div class="evl vgl" id="vgl" style="background:#fdeef4">🐾 가구를 놓으면 <b>특별한 손님</b>이 찾아와요 ›</div>':'';const im='<img src="'+VG.img(p.g)+'" alt="" style="height:24px;vertical-align:middle;'+vgSil+'"> ';
 return'<div class="evl vgl" id="vgl" style="background:#fdeef4">'+(Date.now()>=p.at?im+'<b>누가 다녀갔어요!</b> 사진 보기 ›':im+'<b>다음 손님</b> · '+vgWhen(p)+' 와요 ›')+'</div>'}
function vgTap(){if(vgCard())return;vgNextCard()}
function vgNextCard(){const p=vgInit();if(!p){vgBook();return}const g=VG.K[p.g],n=VG.st(save).m[p.g]|0,f=IS.CK(p.f);
 bzShow('🐾','다음 손님은 누구일까요?','<div style="text-align:center">'+vgDuo(p)+'<p style="margin:6px 0 0;font-size:17px">'+(n?'<b>'+g.n+'</b>':'<b>???</b>')+(n?jo(g.n,'이','가'):'가')+' <b style="color:#e8642a">'+esc(f.n)+'</b>'+jo(f.n,'을','를')+' 보고 있어요</p><p class="ht" style="margin:6px 0 0;text-align:center">💬 '+g.s+'<br>🕓 '+vgWhen(p)+' 다녀가요 · 자리를 비워도 괜찮아요</p></div>','좋아요!',null,'📒 손님 수첩',()=>vgBook());vgThumbs()}
const jo=(w,a,b)=>{const c=String(w).charCodeAt(String(w).length-1);return c>=44032&&c<=55203&&(c-44032)%28?a:b};
const vgDuo=p=>'<div class="vgd"><img src="'+VG.img(p.g)+'" alt="" class="vgs"><i>…</i><img src="'+thumbOf(p.f)+'" data-tk="'+p.f+'" alt="" class="vgf"></div>';
function vgThumbs(){let n=0;const iv=setInterval(()=>{let left=0;document.querySelectorAll('#bz img[data-tk]').forEach(im=>{const k=im.dataset.tk;if(TI.imgReady(k)){im.src=thumbOf(k);im.removeAttribute('data-tk')}else left++});if(!left||++n>40)clearInterval(iv)},250)}
/* 📸 우리 가게에서 찍은 사진: 그 가구가 있는 층을 그리고, 옆 빈 칸에 손님을 세워서 가까이 */
let vgS=null;/* 그 층의 가구 그림이 다 받아졌는지: 처음 한 번 그려서 받기 시작 → 준비되면 찍기 */const vgReady=()=>!vgS||(vgS.L.every(z=>vgS.I.imgReady(z.k))&&(!vgS.im||vgS.im.complete));
function vgSnap(gk,fk){const F=[save.fur,save.fur2,save.fur3,save.fur4];let fl=0,it=null;for(let i=0;i<4&&!it;i++){it=(F[i]||[]).find(q=>q.k===fk);fl=i}if(!it)return null;
 if(!vgS||vgS.key!==gk+fk){const c=document.createElement('canvas');c.width=600;c.height=520;const x=c.getContext('2d');vgS={key:gk+fk,c,x,I:ISO(x,ART(x,{shape:()=>save.eq.shape|0}))}}const c=vgS.c,x=vgS.x,I2=vgS.I;x.setTransform(1,0,0,1,0,0);const v2=F2V,v3=F3;let lk;try{F2V=fl>0;F3=fl>=2?fl+1:0;lk=look(null)}finally{F2V=v2;F3=v3}
 const o={top:10,bottom:470,noCust:true,fit:true},t=performance.now()/1000,L=F[fl]||[],N=lk.n;vgS.L=L;vgS.im=vgIm(gk);I2.draw(t,lk,L,o);
 const a=I2.iso(0,0),b=I2.iso(1,0),tw=Math.abs(b.x-a.x)*2,q=I2.iso(it.x+.5,it.y+.5),w=Math.max(150,Math.min(440,tw*3.1)),k=600/w;
 const occ=(X,Y)=>L.some(z=>Math.abs(z.x-X)<1&&Math.abs(z.y-Y)<1);const C=[[1,0],[0,1],[1,1],[1,-1],[-1,1]].map(d=>[it.x+d[0],it.y+d[1]]).filter(z=>z[0]>=0&&z[1]>=0&&z[0]<N&&z[1]<N&&!occ(z[0],z[1])).map(z=>({z,n:[[1,0],[0,1],[1,1]].filter(d=>occ(z[0]+d[0],z[1]+d[1])).length})).sort((a,b)=>a.n-b.n).map(q=>q.z),cell=C[0]||[it.x+.7,it.y+.35],g=I2.iso(cell[0]+.5,cell[1]+.5);
 const mx=(q.x+g.x)/2,my=Math.max(q.y,g.y)-tw*.5,h=w*520/600;x.setTransform(1,0,0,1,0,0);x.fillStyle='#a8dc8a';x.fillRect(0,0,600,520);x.setTransform(k,0,0,k,-(mx-w/2)*k,-(my-h*.56)*k);I2.draw(t,lk,L,o);
 const im=vgIm(gk);if(im&&im.naturalWidth){const gh=tw*1.16,gw=gh*im.naturalWidth/im.naturalHeight,gy=g.y+tw*.16;x.fillStyle='rgba(60,30,20,.2)';x.beginPath();x.ellipse(g.x,gy-2,gw*.36,tw*.09,0,0,7);x.fill();x.drawImage(im,g.x-gw/2,gy-gh,gw,gh)}
 x.setTransform(1,0,0,1,0,0);const gr=x.createRadialGradient(300,250,160,300,260,420);gr.addColorStop(0,'rgba(255,220,150,0)');gr.addColorStop(1,'rgba(120,60,20,.28)');x.fillStyle=gr;x.fillRect(0,0,600,520);return c}
const VIM={};function vgIm(k){let i=VIM[k];if(!i){i=new Image();i.src=VG.img(k);VIM[k]=i}return i}
const vgPhs=()=>{try{return JSON.parse(localStorage.getItem('bpVgPh')||'{}')||{}}catch(e){return{}}};
function vgCard(){if(!vgDue())return false;const p=VG.st(save).p,g=VG.K[p.g],f=IS.CK(p.f),n=VG.st(save).m[p.g]|0;vgS=null;try{vgSnap(p.g,p.f)}catch(er){}
 const e=f1El('vgo','<div class="vg1"><div class="vgt">똑똑!</div><img src="'+VG.img(p.g)+'" alt="" class="vgb"><div class="vgp">자리 비운 사이 <b>'+(n?g.n+jo(g.n,'이','가')+' 또':'누가')+'</b> 다녀갔어요<br><small>'+esc(f.n)+' 옆에 사진을 두고 갔어요</small></div><button id="vg1b" class="big">📸 사진 보기</button></div>');
 e.className='ov sh vgo';e.style.display='block';snd('ui');$('vg1b').onclick=()=>{const b=$('vg1b');b.onclick=null;let k=0;const go=()=>{if(!vgReady()&&++k<30){if(k===4)b.textContent='📸 찰칵…';setTimeout(go,100);return}vgOpen(e)};go()};return true}
function vgOpen(e){let url='';const p=VG.st(save).p;if(!p){e.style.display='none';return}try{const c=vgSnap(p.g,p.f);if(c)url=c.toDataURL('image/jpeg',.82)}catch(er){}
 const R=VG.meet(save,vgOn(),Date.now());vgS=null;if(!R){e.style.display='none';return}const co=vgCoin(),got=['🪙 '+fmt(co)];save.coins+=co;if(R.first){save.tix=(save.tix|0)+1;got.push('🎫 강화권 1')}let md=R.reg?5:0;if(R.set)md+=R.set===4?10:R.set===8?20:30;if(md&&window.MEDAL&&MEDAL.add){MEDAL.add(md);got.push('🏅 '+md)}store();bizBtn();
 if(url)try{const H=vgPhs(),im=new Image();im.onload=()=>{try{const s=document.createElement('canvas');s.width=300;s.height=260;s.getContext('2d').drawImage(im,0,0,300,260);H[R.g.k]=s.toDataURL('image/jpeg',.78);localStorage.setItem('bpVgPh',JSON.stringify(H))}catch(er){}};im.src=url}catch(er){}
 {let tot=0;for(const k in VG.st(save).m)tot+=VG.st(save).m[k]|0;if(tot===1)fun('v8');if(tot===3)fun('v9')}
 const hearts=[1,2,3].map(i=>'<span style="'+(i<=R.n?'':'opacity:.25;filter:grayscale(1)')+'">❤️</span>').join('');
 e.innerHTML='<div class="f1pol'+(R.n>=3?' vgg':'')+'"><div class="f1tape"></div>'+(url?'<img src="'+url+'" alt="">':'<img src="'+VG.img(R.g.k)+'" alt="" style="height:240px;object-fit:contain">')+'<div class="f1cap">'+R.g.n+'<small>'+hearts+(R.reg?' 단골이 됐어요!':R.n>3?' 단골 · '+R.n+'번째':' '+R.n+'번째 만남')+'</small></div></div><div class="vgn">“'+R.txt+'”</div><div class="vgr">'+got.map(x=>'<span>'+x+'</span>').join('')+'</div>'+(R.set?'<div class="vgq">🎉 특별 손님 '+R.set+'명을 만났어요!</div>':R.first?'<div class="vgq">📒 손님 수첩 '+VG.met(save)+'/12</div>':'')+'<div class="f1pb"><button id="vgk" class="big">💛 간직할게요</button><button id="vgm" class="big sm">📤 자랑</button></div>';
 e.className='ov sh vgo vg2';snd('fanfare');if(window.JUICE)JUICE.confetti(R.first||R.reg?120:60);
 const end=()=>{e.style.display='none';renderHome();const q=VG.st(save).p;if(q)vgIm(q.g)};
 $('vgk').onclick=()=>{end();const q=VG.st(save).p;if(q){const f=IS.CK(q.f);toast('🐾 다음 손님이 '+f.n+jo(f.n,'을','를')+' 보고 있어요 · '+vgWhen(q))}popNext()};$('vgm').onclick=()=>vgShare(R.g,url)}
/* 📤 사진 자랑: 폴라로이드 카드 + 우리 가게 링크 */
function vgShare(g,url){snd('tap');const im=new Image();im.onload=()=>{const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),F='"Jua","Noto Sans KR",sans-serif',T=(t,y,z,col,w=W-130)=>{let q=z;x.textAlign='center';x.textBaseline='middle';do{x.font='bold '+q+'px '+F;q-=2}while(x.measureText(t).width>w&&q>22);x.fillStyle=col;x.fillText(t,0,y)};
  const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2a2f5c');gr.addColorStop(1,'#c9784e');x.fillStyle=gr;x.fillRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<34;i++){x.beginPath();x.arc((i*173)%W,(i*311)%H,3+(i*7)%6,0,7);x.fill()}
  x.translate(W/2,0);T('자리 비운 사이 누가 다녀갔어요!',100,58,'#ffe27a');x.save();x.translate(0,590);x.rotate(-.035);x.fillStyle='#fffdf7';x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=40;x.shadowOffsetY=16;x.fillRect(-430,-410,860,900);x.shadowColor='transparent';
  {const k=Math.min(790/im.naturalWidth,690/im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k;x.fillStyle='#fff3dc';x.fillRect(-395,-375,790,690);x.drawImage(im,-w/2,-375+(690-h)/2,w,h)}
  x.fillStyle='rgba(255,226,150,.9)';x.fillRect(-110,-440,220,56);T(g.n,372,56,'#5a3a22',780);T('「'+nm()+'」에서',436,32,'#b07a3a',780);x.restore();
  T('“'+g.t[Math.max(0,Math.min(2,(VG.st(save).m[g.k]|0)-1))]+'”',1145,38,'#fff');T('🐟 우리 가게에는 누가 올까?',1225,46,'#fff6d0');T('붕어빵 가게 · '+location.host,1295,28,'rgba(255,255,255,.9)');
  const u=location.origin+'/shop.html'+(window.NET&&NET.uid?'?visit='+NET.uid:'');SHARE.send(c,'🐾 자리 비운 사이 '+g.n+jo(g.n,'이','가')+' 우리 가게에 다녀갔어요! 구경 와 🐟',u,'붕어빵 가게')};im.src=url||VG.img(g.k)}
/* 세 번 만난 단골이 가게 안을 돌아다녀요 (보이기만): 하루 최대 3명씩 바꿔 가며 */
function vgRegs(){let L=[];if(vgOk()){const R=VG.regs(save),n=Math.min(3,R.length);for(let i=0;i<n;i++)L.push(R[(dayKey()*n+i)%R.length])}const key=L.map(g=>g.k).join();if(vgRegs.k===key)return;vgRegs.k=key;IS.setRegs(L.map(g=>({k:g.k,im:vgIm(g.k),like:g.like,say:VG.SAY[g.k]})))}
/* 힌트 가구를 누르면 꾸미기에서 바로 그 가구 카드로 */
function vgGo(k){const f=IS.CK(k),sp=spare(k)>0;openDeco('home');dtab=0;let i=FCAT.findIndex(c=>c.k===(sp?'own':f.set?'set':''));if(i<0)for(const c of ['fur','prop']){const m=(FSUB[c]||[]).findIndex(z=>z.f(f));if(m>=0){fsub[c]=m;i=FCAT.findIndex(z=>z.k===c);break}}if(i>=0)fcat=i;if(sp||!lockOf(f))dpick=k;renderDeco();setTimeout(()=>{const L=$('dl'),e=[...L.querySelectorAll('.cd.fu')].find(b=>b.querySelector('.fn').textContent===f.n);if(e)L.scrollLeft=Math.max(0,e.offsetLeft-150)},60)}
/* 📒 손님 수첩 */
function vgGrid(){const v=VG.st(save);return'<div class="vgx">'+VG.G.map(g=>{const n=v.m[g.k]|0;return'<div data-vg="'+g.k+'"><img src="'+VG.img(g.k)+'" alt="" style="'+(n?'':vgSil)+'"><small>'+(n?g.n.split(' ').pop():'???')+'</small><i>'+(n?'❤️'.repeat(Math.min(3,n)):'·')+'</i></div>'}).join('')+'</div>'}
function vgBind(root,back){root.querySelectorAll('[data-vg]').forEach(d=>d.onclick=()=>{snd('tap');vgOne(d.dataset.vg)})}
function vgBook(){bzShow('📒','손님 수첩 '+VG.met(save)+'/12','<p class="ht" style="text-align:center;margin:0 0 6px">좋아하는 가구를 놓으면 자리 비운 사이 찾아와요<br>눌러서 힌트를 봐요</p>'+vgGrid(),'좋아요!');vgBind($('bzb'))}
function vgOne(k){const g=VG.K[k],n=VG.st(save).m[k]|0,on=vgOn(),has=g.like.filter(x=>on.has(x)),L=g.like.map(x=>IS.CK(x)).filter(f=>f&&!has.includes(f.k)&&!f.gift&&!f.stp).sort((a,b)=>(!!lockOf(a)-!!lockOf(b))||a.p-b.p).slice(0,3),H=vgPhs(),ph=H[k]&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(H[k])?H[k]:'';
 bzShow('🐾',n?g.n:'아직 못 만난 손님','<div style="text-align:center">'+(n&&ph?'<div class="f1pol sm"><div class="f1tape"></div><img src="'+ph+'" alt=""></div>':'<span class="vgh1"><img src="'+VG.img(k)+'" alt="" style="height:120px;'+(n?'':vgSil)+'"></span>')+'<p style="margin:6px 0">💬 '+g.s+'</p>'+(n?g.t.slice(0,Math.min(3,n)).map(t=>'<div class="vgn sm">“'+t+'”</div>').join('')+(n<3?'<p class="ht" style="margin:4px 0;text-align:center">'+(3-n)+'번 더 만나면 단골이 돼요</p>':''):'')+(has.length?'<p class="ht" style="margin:6px 0 0;text-align:center">✅ 좋아하는 가구가 있어요: '+has.slice(0,2).map(x=>esc(IS.CK(x).n)).join(', ')+'</p>':L.length?'<p class="ht" style="margin:6px 0 2px;text-align:center"><b>이런 가구를 놓아 보세요</b></p><div class="f1tm">'+L.map(f=>'<span data-gof="'+f.k+'" style="cursor:pointer"><img src="'+thumbOf(f.k)+'" data-tk="'+f.k+'" alt=""><small>'+esc(f.n)+'<br>'+((save.inv[f.k]|0)>0?'갖고 있어요':(lockOf(f)?'🔒 ':'🪙')+(f.p>=1e4?fmt(Math.round(f.p/1e4))+'만':fmt(f.p)))+'</small></span>').join('')+'</div>':'')+'</div>',has.length||!L.length?'좋아요!':'🎨 꾸미러 가기',has.length||!L.length?null:()=>openDeco('home'),'📒 수첩으로',()=>vgBook());vgThumbs();$('bzb').querySelectorAll('[data-gof]').forEach(b=>b.onclick=()=>{snd('tap');bzHide();vgGo(b.dataset.gof)})}
/* 도감: 📸 추억 앨범 */
function albumH(){let p=null;try{p=JSON.parse(localStorage.getItem('bpPh1')||'null')}catch(e){}if(!p||!p.u)return'';const f=IS.CK(p.k)||{n:''};
 return'<div class="sum" style="text-align:center"><b>📸 추억 앨범</b><div class="f1pol sm"><div class="f1tape"></div><img src="'+p.u+'" alt=""><div class="f1cap">'+esc(p.n||nm())+'의 첫 가구 · '+f1Date(p.d)+'<small>💛 '+esc(f.n)+'</small></div></div></div>'}
(()=>{const st=document.createElement('style');st.textContent=
 '.vgd{background:#fff3dc;border-radius:16px;padding:6px 0;color:#5a3a22;display:flex;align-items:flex-end;justify-content:center;gap:10px;height:104px}.vgd i{font-style:normal;font-size:26px;align-self:center;opacity:.6}.vgs{height:100px;filter:brightness(0) opacity(.8)}.vgf{width:76px;height:76px;object-fit:contain}'+
 '.vgh .vgd{height:86px;padding:0}.vgh .vgs{height:84px}.vgh .vgf{width:66px;height:66px}.vgh{text-align:center;background:#fff3dc;color:#5a3a22;border-radius:16px;padding:8px 8px 10px;margin:0 0 8px}.vgh>b{display:block;font-size:18px;margin-top:4px;color:#b8451a}.vgh small{font-size:14px;line-height:1.35;display:block}'+
 '.cd.fu .fvg{position:absolute;right:3px;top:22px;width:28px;height:30px;background:#fdeef4;border-radius:9px;padding:2px;box-sizing:border-box}.cd.fu .fvg img{width:24px;height:26px;margin:0;display:block;object-fit:contain}.cd.fu .fvg.no img{filter:brightness(0) opacity(.6)}.vgh1{display:inline-block;background:#fff3dc;border-radius:18px;padding:8px 26px 4px}.vgx{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px}.vgx div{background:#fff8ea;color:#5a3a22;border-radius:12px;padding:6px 2px 4px;text-align:center;cursor:pointer}.vgx img{height:58px;max-width:94%;object-fit:contain;display:block;margin:0 auto}.vgx small{display:block;font-size:13px;line-height:1.2;margin-top:2px}.vgx i{font-style:normal;font-size:11px;display:block;height:16px;line-height:16px}.vgx i img{height:13px;display:inline-block;margin:0;vertical-align:middle}'+
 '.vgn{width:320px;box-sizing:border-box;margin:16px auto 0;background:#fffdf7;color:#5a3a22;border-radius:14px;padding:12px 14px;font-size:17px;line-height:1.45;text-align:center}.vgn.sm{width:auto;margin:6px 0 0;padding:8px 10px;font-size:15px;background:#fff8ea}.vgr{display:flex;gap:8px;justify-content:center;margin:12px auto 0}.vgr span{background:#ffe9a8;color:#6a4210;border-radius:14px;padding:5px 12px;font-size:16px}.vgq{text-align:center;color:#fff;font-size:15px;margin-top:8px}'+
 '.ov.vgo{z-index:80;background:rgba(20,16,30,.88)}.vgo .f1pol{margin-top:calc(70px + var(--ex,0px)/2)}.vgg{background:#ffe9a8!important}.vg1{text-align:center;color:#fff;padding-top:calc(150px + var(--ex,0px)/2)}.vgt{font-family:Jua,"Noto Sans KR",sans-serif;font-size:44px;color:#ffe27a;animation:vgk .5s 2}.vgb{height:210px;margin:14px auto;display:block;filter:brightness(0) drop-shadow(0 0 14px #ffe9a8) drop-shadow(0 0 3px #fff6d8)}.vgp{font-size:21px;line-height:1.5}.vgp small{font-size:16px;opacity:.85}.vg1 .big{width:260px;margin:20px auto 0;display:block}@keyframes vgk{25%{transform:rotate(-5deg)}75%{transform:rotate(5deg)}}'+
 '.f1tm{display:flex;gap:6px;justify-content:center;margin:6px 0 2px}.f1tm span{flex:1;max-width:96px;display:flex;flex-direction:column;align-items:center;background:#fff8ea;border-radius:12px;padding:4px 2px;color:#5a3a22}.f1tm img{width:60px;height:60px;object-fit:contain}.f1tm small{font-size:11px;line-height:1.1}'+
 '.f1tw{margin:8px 0 0;padding:8px 10px;border-radius:14px;background:rgba(255,232,160,.16);text-align:center;font-size:15px;line-height:1.45}.f1tf{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:6px}.f1tf img{width:64px;height:64px;object-fit:contain;background:#fff8ea;border-radius:12px}.f1tf span{text-align:left;font-size:14px}'+
 '#f1o .f1x{display:block;margin:8px auto 0;height:auto!important;padding:6px 10px!important;background:none!important;box-shadow:none!important;border:0!important;color:inherit!important;opacity:.75;font-size:13px!important;text-decoration:underline;width:auto!important}#f1o,#f1p{z-index:80}#f1o .f1c{top:120px;padding:18px 14px;text-align:center}#f1o h2{margin:0 0 6px}.f1s{margin:4px 0;font-size:15px}.f1r{display:flex;gap:8px;margin:12px 0 6px}'+
 '.f1b{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 4px 8px!important;height:auto!important;border-radius:16px!important;background:linear-gradient(#fff8ea,#f6e3c4)!important;color:#5a3a22!important;font-size:14px!important;line-height:1.2;box-shadow:0 4px 0 #c9a06a,0 6px 12px rgba(0,0,0,.25)!important;animation:f1pop .5s both}'+
 '.f1b:nth-child(2){animation-delay:.12s}.f1b:nth-child(3){animation-delay:.24s}.f1b img{height:92px;width:auto;filter:drop-shadow(0 4px 4px rgba(0,0,0,.25))}.f1b:active{transform:translateY(3px)}'+
 '@keyframes f1pop{0%{transform:scale(.6) translateY(20px);opacity:0}70%{transform:scale(1.06)}100%{transform:none;opacity:1}}'+
 '#f1h{position:absolute;left:50%;top:70px;transform:translateX(-50%);z-index:30;background:rgba(255,248,232,.97);color:#5a3a22;border:3px solid #e8a94a;border-radius:18px;padding:8px 18px;text-align:center;font-size:16px;line-height:1.4;box-shadow:0 6px 14px rgba(0,0,0,.3);pointer-events:none;animation:f1bob 1.6s ease-in-out infinite}'+
 '@keyframes f1bob{50%{transform:translateX(-50%) translateY(-5px)}}'+
 '#f1p{background:rgba(20,16,30,.72)}.f1pol{position:relative;width:320px;margin:90px auto 0;background:#fffdf7;padding:12px 12px 14px;border-radius:4px;box-shadow:0 14px 30px rgba(0,0,0,.45);transform:rotate(-3deg);animation:f1in .7s both}'+
 '.f1pol img{display:block;width:100%;border-radius:2px;background:#e8dcc8}.f1cap{margin-top:10px;font-family:Jua,"Noto Sans KR",sans-serif;font-size:19px;color:#5a3a22;text-align:center;line-height:1.3}.f1cap small{display:block;font-size:14px;color:#b07a3a}'+
 '.f1tape{position:absolute;left:50%;top:-12px;width:96px;height:26px;margin-left:-48px;background:rgba(255,226,140,.85);transform:rotate(2deg);box-shadow:0 2px 4px rgba(0,0,0,.15)}'+
 '.f1pol.sm{width:220px;margin:10px auto 4px;transform:rotate(-2deg);animation:none}.f1pol.sm .f1cap{font-size:15px}'+
 '@keyframes f1in{0%{transform:rotate(-14deg) scale(.4);opacity:0}60%{transform:rotate(2deg) scale(1.04);opacity:1}100%{transform:rotate(-3deg)}}'+
 '.f1pb{display:flex;gap:8px;width:320px;margin:18px auto 0}.f1pb .big{flex:1.4}.f1pb .sm{flex:1;margin-top:0}';document.head.appendChild(st)})();
const TOUR=[['biz','💼 <b>영업 중</b> — 알바들이 알아서 장사해요. <b>자리를 비워도 8시간까지</b> 돈이 쌓여요!'],['h1','🙋 <b>도와주기</b> — 직접 90초 구워서 더 벌어요 (하루 첫 20판은 보너스)'],['h2','🎨 <b>꾸미기</b> — 가구를 놓아 가게를 예쁘게! 예쁠수록 손님이 많이 와요']];
let ti=0;
function tourShow(){document.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'));
 if(ti>=TOUR.length){$('ttx').innerHTML='준비 끝! 🎉<br>첫 가구를 하나 놓아 볼까요? (선물로 준 의자·탁자도 있어요)';$('tnx').textContent='🎨 꾸미러 가기';$('tsk').textContent='나중에';$('tdot').textContent='';$('tcap').style.top='auto';$('tcap').style.bottom='24px';return}
 const [id,txt]=TOUR[ti],el=$(id);el.classList.add('hl');$('ttx').innerHTML=txt;$('tnx').textContent='다음 ▶';$('tsk').textContent='건너뛰기';$('tdot').textContent=(ti+1)+' / '+TOUR.length;
 const br=$('box').getBoundingClientRect(),sc=br.width/W,y=(el.getBoundingClientRect().top-br.top)/sc;if(y>420){$('tcap').style.top='70px';$('tcap').style.bottom='auto'}else{$('tcap').style.top='auto';$('tcap').style.bottom='24px'}}
function startTour(){if(save.tour)return;ti=0;$('tour').style.display='block';tourShow()}
function endTour(){document.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'));$('tour').style.display='none';save.tour=1;store()}
$('tnx').onclick=()=>{if(ti>=TOUR.length){endTour();openDeco('home');toast('🪑 아래에서 가구를 고르고 바닥을 톡!');return}ti++;tourShow()};
$('tsk').onclick=()=>endTour();
/* ---------- 반복 ---------- */
/* ---------- 🐟 붕어빵 동네 ----------
   하루 한 번 가게 40곳쯤(비슷한 가게·큰 가게·상위권)을 불러와 저장(bpTown) → '🔄 다른 동네'는 그 안에서 새로 섞어요(서버 안 읽음, 제한 없음).
   한 동네 = 내 가게 + 11곳: 가까운 자리엔 비슷한 가게 6, 그다음 큰 가게 3, 끝에 상위권 2 */
const SV=STREET(cx,A);
const myD=pv=>({r5:1,room:save.room,skin:id_('skin',pv)|0,fx:id_('fx',pv)|0,awn:id_('awn',pv)|0,sign:id_('sign',pv)|0,n:nm(),nk:chNick(),g:grade(),rt:Math.round(BIZ.rt(save).v*10)});
const dD=r=>{const e=r.eq||{};return{r5:e.r5|0,room:r.room|0,skin:e.skin|0,fx:e.fx|0,awn:e.awn|0,sign:e.sign|0,n:dNm(r.n,r.nk,r.u),nk:r.nk,g:r.g|0,rt:r.rt|0}};
let stRows=null,stHits=[],stList=[],stLoad=false,stMsg='';const ST_KEY='bpTown2';
/* 🏙️ 동네에 올 이유 (11/10): 🐟 숨은 황금 붕어빵(하루 한 번) · 🐾 이웃 3곳 구경 도장 · ❤️ 좋아요 누르면 작은 코인(하루 10번) · 💌 방명록 남긴 이웃 답방 표시 */
const twNow=()=>{const d=dayKey();if(!save.tw||save.tw.d!==d)save.tw={d,g:0,v:[],st:0,lg:0};return save.tw};
const twPay=f=>Math.max(3000,Math.min(300000,r1k(attHr()*f)));
function goldIdx(){const tw=twNow();if(tw.g||stList.length<2)return -1;let x=(Math.imul(dayKey(),2654435761)^(save.seed|0))>>>0;x^=x>>>15;x=Math.imul(x,2246822519)>>>0;return 1+(x%(stList.length-1))}
function goldGet(){const tw=twNow();if(tw.g)return;tw.g=1;const c=twPay(.5),tk=Math.random()<.25;save.coins+=c;if(tk)save.tix=(save.tix|0)+1;store();snd('fanfare');if(window.JUICE)JUICE.confetti(110);toast('🐟 황금 붕어빵 찾았다! +🪙'+fmt(c)+(tk?' · 🎫 강화권 +1':'')+' · 내일 또 숨어요');stUI();bizBtn()}
function twVisit(uid){if(!uid||uid==='me'||(window.NET&&uid===NET.uid))return;save.vst=save.vst||{};save.vst[uid]=Date.now();const ks=Object.keys(save.vst);if(ks.length>80)ks.sort((a,b)=>save.vst[a]-save.vst[b]).slice(0,ks.length-80).forEach(k=>delete save.vst[k]);
 const tw=twNow();if(!tw.v.includes(uid)){tw.v.push(uid);if(tw.v.length>=3&&!tw.st){tw.st=1;const c=twPay(.5);save.coins+=c;snd('win');if(window.JUICE)JUICE.confetti(70);setTimeout(()=>toast('🐾 이웃 도장 완성! 오늘 3곳 구경 +🪙'+fmt(c)),600)}else if(!tw.st)setTimeout(()=>toast('🐾 이웃 구경 '+tw.v.length+'/3'),600)}store()}
/* ❤️ 받은 좋아요(오늘) → 손님 +0.5%씩, 최대 +5% */
function lkTick(){const v=window.NET&&NET.myLk;if(v==null)return;const d=dayKey(),L=save.lkD;if(!L||L.d!==d)save.lkD={d,b:L&&L.c!=null?Math.min(L.c,v):v,c:v};else L.c=v}
function lkRecv(){const L=save.lkD;return L&&L.d===dayKey()?Math.max(0,(L.c|0)-(L.b|0)):0}function lkBuf(){return Math.min(.05,lkRecv()*.005)}
const lsJ=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 🗺️ 11/17 동네 지도는 모두에게 같아요: 서버 lots에 잡힌 칸은 그 주인 가게가 그 칸에, 칸을 안 잡은 이웃은 🏘️ 골목 빈 칸에 모여요 */
/* 🗺️ 11/17~18 동네 지도는 모두에게 같아요 (서버 lots). 🏘️ 마을: 칸 번호 = 마을×1000 + 칸(블록 i·100 + j·10 + 0~2).
   처음 들어오면 골목(바깥 한 줄) 빈 칸을 무료로 잡아요. 그 마을 골목이 다 차면(ALLEY_CAP) 다음 마을로. 다른 마을 빈 땅도 눌러서 이사할 수 있어요 */
let stLots=null,stTown=0;const LOT_K='bpLots2',LOT_TTL=14*864e5;
const lotLook=()=>{const d=myD(null);return Object.assign({n:String(d.n||'붕어빵').slice(0,12),nk:String(d.nk||'').slice(0,12),g:d.g|0,room:Math.max(4,Math.min(11,d.room|0)),sk:d.skin|0,aw:d.awn|0,sg:d.sign|0,r5:1,rt:Math.max(0,Math.min(50,Math.round(BIZ.rt(save).v*10)))},(d.fx|0)>0?{fx:d.fx|0}:{})};
const lotDoc=f=>Object.assign(lotLook(),{tw:Math.floor(f/1000),z:SV.LID.get(f%1000).z});
const lotLive=()=>(stLots||[]).filter(x=>x.t>Date.now()-LOT_TTL&&x.tw===stTown&&SV.LID.has(x.l%1000)&&!(window.HIDE&&HIDE.has(x.u))&&!(x.u!==meUid()&&(x.l===myLot()||save.b2&&x.l===save.b2.l)));
const meUid=()=>window.NET&&NET.uid;
const myLot=()=>save.zn&&save.zn.c&&save.zn.l>=1000?save.zn.l:null;
const myTown=()=>{const l=myLot();return l?Math.floor(l/1000):(save.zn&&save.zn.tw)||1};
const ALLEY_CAP=()=>SV.LOTS.filter(l=>l.z==='alley').length;
const uh=u=>{let h=2166136261;for(const c of String(u))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
function stBuild(){if(!stTown)stTown=myTown();const live=lotLive(),me=meUid(),others=live.filter(x=>x.u!==me||x.b),taken=new Set(others.map(x=>x.l%1000)),cu=new Set(others.filter(x=>!x.b).map(x=>x.u)),home=stTown===myTown();
 let meL=null;if(home){const ml=myLot();meL=ml!=null&&!taken.has(ml%1000)?ml%1000:SV.ALLEY.find(l=>!taken.has(l))}
 const free=SV.ALLEY.filter(l=>SV.LID.get(l).z==='alley'&&!taken.has(l)&&l!==meL);
 const rows=home?(stRows||[]).filter(r=>!(window.HIDE&&HIDE.has(r.u))&&!cu.has(r.u)):[],used=new Set(),take=arr=>{const o=[];for(const r of arr){if(used.has(r.u))continue;used.add(r.u);o.push(r)}return o};
 /* 아직 칸이 없는 이웃(옛 앱)은 내 마을 골목 빈 칸에, 가게 번호로 정한 자리부터 */
 /* 11/18 칸 없는 이웃은 가게 번호(uid)로 정한 골목 칸에 (아래쪽 골목 48칸 안). 다른 사람이 칸을 잡거나 비워도 안 밀려요 */
 const pick=take(rows.slice().sort((a,b)=>uh(a.u)-uh(b.u))).slice(0,free.length),fs=new Set(free),AL=SV.ALLEY.filter(l=>SV.LID.get(l).z==='alley'),SL=AL.slice(0,48),used2=new Set();
 const place=r=>{for(const L of [SL,AL]){const n=L.length;let k=uh(r.u)%n;for(let j=0;j<n;j++){const l=L[(k+j)%n];if(fs.has(l)&&!used2.has(l)){used2.add(l);return l}}}return null};
 stList=[...(meL!=null?[{d:myD(null),me:true,u:'me',lid:meL}]:[]),...others.map(x=>({d:{r5:x.r5,room:x.room,skin:x.sk,fx:x.fx|0,awn:x.aw,sign:x.sg,n:dNm(x.n,x.nk,x.u),nk:x.nk,g:x.g,rt:x.rt|0},u:x.u,lid:x.l%1000,br:x.b?1:0,row:x})),...pick.map(r=>({d:dD(r),u:r.u,lid:place(r)})).filter(x=>x.lid!=null)];
 /* 11/22: 경영 카드 '지도에서 고르기'로 열면 늦게 오는 불러오기 뒤에도 그 상권을 보여 줘요 *//* 12/22 VOC '뒤로가기 누르면 보던 위치에 그대로': 손으로 움직였거나 구경 갔다 온 뒤엔 지도를 다시 가운데로 옮기지 않아요 */if(!stCen){}else if(stFocus&&stFocus.tw===stTown)SV.center(stFocus.l%1000);else if(stZ)SV.centerZone(stZ);else if(meL!=null)SV.center(meL);else SV.centerZone('prime');stTitle()}
function stTitle(){const e=$('stnm');if(!e)return;const h=stTown===myTown();e.innerHTML='<button id="twPv" style="border:0;background:none;font:inherit;font-size:20px;padding:6px 12px;pointer-events:auto">◀</button>🐟 마을 '+stTown+(h?' 🏠':'')+'<button id="twNx" style="border:0;background:none;font:inherit;font-size:20px;padding:6px 12px;pointer-events:auto">▶</button>';
 /* 11/22 VOC '폰에서 💌가 안 눌려요': 이 버튼 이름이 스티커 창(#stp)과 같아서, 동네를 연 뒤엔 💌·🚩가 스티커 창 대신 이 버튼을 열었어요 → 이름 바꿈 */$('twPv').onclick=e=>{e.stopPropagation();if(stTown<=1){snd('no');return}snd('tap');stGo(stTown-1)};
 $('twNx').onclick=e=>{e.stopPropagation();snd('tap');const t=stTown+1;if(t<=myTown()){stGo(t);return}whenNet(N=>{(N.lotCount?N.lotCount(t):Promise.resolve(0)).then(c=>{if(c>0)stGo(t);else toast('🏗️ 마을 '+t+'은 아직 없어요 · 마을 '+(t-1)+' 골목이 다 차면 생겨요')}).catch(()=>toast('📶 지금은 다른 마을을 볼 수 없어요'))},()=>toast('📶 인터넷이 연결되면 볼 수 있어요'))}}
function stGo(t){stCen=true;stTown=t;stLots=null;lotsLoad(t,false).then(()=>{if(scr==='street')stBuild()});stBuild()}
/* 서버 칸 목록 읽기: 마을마다 하루 한 번(폰에 저장), force면 바로 다시 */
function lotsLoad(t,force){const K=LOT_K+'_'+t,c=lsJ(K);if(!force&&c&&c.d===dayKey()&&Array.isArray(c.rows)){if(t===stTown||!stTown)stLots=c.rows;return Promise.resolve(c.rows)}
 return new Promise(res=>whenNet(N=>{if(!N.lots){res([]);return}N.lots(t).then(rows=>{lsJ(K,{d:dayKey(),rows});if(t===stTown)stLots=rows;res(rows)}).catch(e=>{console.warn('lots',e&&e.code||e);const r=(c&&c.rows)||[];if(t===stTown)stLots=r;res(r)})},()=>{const r=(c&&c.rows)||[];if(t===stTown)stLots=r;res(r)}))}
const lotPut=f=>{const me=meUid(),t=Math.floor(f/1000),K=LOT_K+'_'+t,c=lsJ(K),rows=((c&&c.rows)||[]).filter(x=>!(x.u===me&&!x.b)&&x.l!==f);rows.push(Object.assign({l:f,u:me,t:Date.now()},lotDoc(f)));lsJ(K,{d:dayKey(),rows});if(t===stTown)stLots=rows;else if(stLots)stLots=stLots.filter(x=>x.u!==me)};
/* 골목이 안 찬 마을 찾기: 1번부터 골목 칸 수를 세요(마을마다 읽기 1) */
async function findTown(N){for(let t=1;t<200;t++){let c=0;try{c=await N.lotCount(t)}catch(e){const r=await lotsLoad(t,true);c=r.filter(x=>x.z==='alley').length}if(c<ALLEY_CAP())return t}return 1}
/* 칸 지키기 (앱 켤 때·동네 열 때):
   · 내 칸을 다른 사람이 가져갔으면(14일 안 와서) 칸 없는 상태로 → 다시 골목 빈 칸을 잡아요
   · 6.16.3~4(7×7)에 잡은 옛 칸(번호 1000 미만)은 9×9 마을 1의 같은 상권 칸으로 옮겨요(옛 골목은 새 골목으로)
   · 6.16.0~2에 폰에서만 이사한 상권은 그 상권 빈 칸을 잡아 주고, 자리가 없으면 권리금을 다 돌려줘요
   · 하루 한 번 내 칸 모습·시간 새로 */
/* 🚨 12/26: 번호로 기록을 옮기면 계정이 바뀌어서 내 칸을 '남의 칸'으로 보고 골목으로 내보냈어요(권리금도 사라짐, 맷돌붕어) → 예전 계정(zn.u·b2.u)이나 같은 가게 이름+닉네임이면 내 칸 */
const wasMe=(o,u,n)=>!!o&&(u?o.u===u:String(o.n||'')===String(n)&&String(o.nk||'')===String(myD(null).nk||'').slice(0,12));
/* 🩹 맷돌붕어: 12/26 22:18에 풀린 공원 옆 자리(마을 1, 1251 · 25일 지도로 확인)를 한 번 공짜로 돌려줘요. 그 칸이 찼으면 공원 옆 다른 빈 칸 */
const LOT_BACK={x78pjQDpoxeW3L9gRHpgPu1nL322:{z:'park',l:1251,paid:10000000}};
async function lotBack(N,me){const q=LOT_BACK[me];if(!q||save.lotBk)return false;if(BIZ.zoneOf(save).k!=='alley'){save.lotBk=1;store();return false}
 const t=Math.floor(q.l/1000),rows=await N.lots(t),tk=new Set(rows.filter(x=>x.u!==me&&x.t>Date.now()-LOT_TTL).map(x=>x.l%1000)),w=[q.l%1000,...SV.ORD[q.z]].find(l=>SV.LID.has(l)&&SV.LID.get(l).z===q.z&&!tk.has(l));if(w==null)return false;
 const f=t*1000+w;await N.lotMove(f,myLot(),lotDoc(f));save.zn={k:q.z,paid:q.paid,l:f,c:1,tw:t,t:Date.now(),st:Date.now(),h:JSON.stringify(lotLook()),u:me};save.lotBk=1;store();lotPut(f);bizBtn();toast('🌳 가게 자리를 원래 있던 공원 옆으로 돌려놨어요. 죄송해요!');if(scr==='street'){stTown=t;stBuild()}return true}
let lotBusy=false;const OLDZ=(i,j)=>i===3&&j===3?'prime':i===3||j===3?'mall':i<3&&j<3?'school':i>3&&j<3?'station':i<3?'park':'alley';
async function lotFix(){if(lotBusy||!window.NET||NET.off||!NET.lotMove||!save.name)return;const N=NET,me=meUid();if(!me)return;lotBusy=true;
 try{if(await lotBack(N,me))return;let zn=save.zn||{k:'alley'},z=BIZ.zoneOf(save);const ml=myLot();
  if(ml!=null){const t=Math.floor(ml/1000),rows=await lotsLoad(t,false),o=rows.find(x=>x.l===ml);
   if(o&&o.u!==me&&wasMe(o,zn.u,lotLook().n)){/* 옮겨 온 내 가게의 예전 계정이 잡아 둔 칸 → 자리·권리금 그대로. 예전 계정이 14일 안 오면 이 계정 이름으로 다시 잡아요 */if(Date.now()-o.t>LOT_TTL)try{await N.lotMove(ml,null,lotDoc(ml));zn.u=me;lotPut(ml);store()}catch(e){}return}
   if(o&&o.u!==me){toast('🏘️ 오래 비운 사이 '+z.e+' '+z.n+' 자리를 다른 가게가 가져갔어요 · 골목으로 돌아왔어요');save.zn={k:'alley'};store();bizBtn();zn=save.zn;z=BIZ.zoneOf(save)}
   else{if(!o||Date.now()-(zn.st||0)>20*3600e3||zn.h!==JSON.stringify(lotLook())){await N.lotSync(ml,lotDoc(ml));zn.st=Date.now();zn.h=JSON.stringify(lotLook());lotPut(ml);store()}if(zn.u!==me){zn.u=me;store()}return}}
  /* 옛 7×7 칸 → 상권 그대로 9×9로 (골목이었으면 새 골목) */
  let want=null,t=null;const old=zn.c&&zn.l!=null&&zn.l<1000?zn.l:null;
  if(old!=null){const i=Math.floor(old/100),j=Math.floor(old/10)%10,k=old%10;if(OLDZ(i,j)!=='alley'&&z.k!=='alley'){t=1;const nl=(i+1)*100+(j+1)*10+k;const rows=await lotsLoad(1,true),tk=new Set(rows.filter(x=>x.u!==me&&x.t>Date.now()-LOT_TTL).map(x=>x.l%1000));want=!tk.has(nl)&&SV.LID.has(nl)&&SV.LID.get(nl).z===z.k?nl:SV.ORD[z.k].find(l=>SV.LID.get(l).z===z.k&&!tk.has(l))}}
  else if(z.k!=='alley'&&zn.paid){t=myTown();const rows=await lotsLoad(t,true),tk=new Set(rows.filter(x=>x.u!==me&&x.t>Date.now()-LOT_TTL).map(x=>x.l%1000));want=SV.ORD[z.k].find(l=>SV.LID.get(l).z===z.k&&!tk.has(l))}
  if(want==null&&z.k!=='alley'&&(old!=null||zn.paid)){const back=zn.paid|0;save.coins+=back;save.zn={k:'alley'};store();bizBtn();toast('🏘️ '+z.e+' '+z.n+'에 빈 자리가 없어서 골목으로 · 권리금 🪙'+fmt(back)+' 돌려받았어요');z=BIZ.zoneOf(save)}
  if(want==null){/* 골목: 골목이 안 찬 마을의 빈 골목 칸 (가게 번호로 정한 자리부터) */t=await findTown(N);const rows=await lotsLoad(t,true),tk=new Set(rows.filter(x=>x.u!==me&&x.t>Date.now()-LOT_TTL).map(x=>x.l%1000)),fr=SV.ALLEY.filter(l=>SV.LID.get(l).z==='alley'&&!tk.has(l));if(!fr.length)return;want=fr[0];
   /* 골목은 아래 가운데부터 차례로 채워요(이웃끼리 모이게). 동시에 같은 칸을 잡으면 다음 칸으로 (3번까지) */
   for(let k=0;k<3&&k<fr.length;k++){const f=t*1000+fr[k];try{await N.lotMove(f,zn.c&&zn.l!=null?zn.l:null,lotDoc(f));want=fr[k];break}catch(e){if(k===2||k===fr.length-1)throw e}}
   const f=t*1000+want;save.zn=Object.assign({},save.zn,{k:'alley',l:f,c:1,tw:t,st:Date.now(),h:JSON.stringify(lotLook())});lotPut(f);store();if(scr==='street'){stTown=t;stBuild()}return}
  const f=t*1000+want;await N.lotMove(f,zn.c&&zn.l!=null?zn.l:null,lotDoc(f));
  save.zn=Object.assign({},save.zn,{k:SV.LID.get(want).z==='alley'&&z.k==='alley'?'alley':z.k,l:f,c:1,tw:t,st:Date.now(),h:JSON.stringify(lotLook())});lotPut(f);store();if(scr==='street'){stTown=t;stBuild()}}
 catch(e){console.warn('lotFix',e&&e.code||e)}finally{lotBusy=false}}
addEventListener('net-ready',()=>{lotFix();setTimeout(b2LotFix,4000)});
function stUI(){const tw=twNow(),lr=lkRecv();if(stFocus&&stFocus.tw===stTown&&!stLoad){const zi=BIZ.ZK[stFocus.z]||null;$('stinfo').innerHTML='📍 <b>'+esc(stFocus.n||'가게')+'</b>'+(stFocus.b?' · 🏪 2호점':'')+(stFocus.nk?' <small>('+esc(stFocus.nk)+')</small>':'')+'<br><small>마을 '+stFocus.tw+(zi?' · '+zi.e+' '+zi.n:'')+' · 📍 표시가 있는 건물이에요 · 누르면 구경</small>';const b=$('str');b.textContent='🔄 새로고침';b.className='';return}$('stinfo').innerHTML=stLoad?'이웃 가게를 불러오는 중…':stMsg||('🐾 이웃 구경 <b>'+Math.min(3,tw.v.length)+'/3</b>'+(tw.st?' ✅':'')+' · 🐟 황금 붕어빵 '+(tw.g?'찾음 ✅':'<b>어딘가 숨어 있어요!</b>')+'<br><small>💌 = 방명록 남긴 이웃 · ❤️ 오늘 받은 좋아요 '+lr+(lr?' (손님 +'+(Math.round(lkBuf()*1000)/10)+'%)':'')+'</small>');const b=$('str');b.textContent='🔄 새로고침';b.className=stLoad?'dis':''}
function loadStreet(){const c=lsJ(ST_KEY);if(c&&c.d===dayKey()&&Array.isArray(c.rows)&&c.rows.length){stRows=c.rows;stMsg='';stBuild();stUI();return}
 const tries=lsJ(ST_KEY+'T')||{};if(tries.d===dayKey()&&(tries.n|0)>=3){stRows=stRows||(c&&c.rows)||[];stMsg=stRows.length?'':'아직 이웃 가게가 없어요';stBuild();stUI();return}
 stLoad=true;stUI();lsJ(ST_KEY+'T',{d:dayKey(),n:(tries.d===dayKey()?tries.n|0:0)+1});const sc=Math.min(30000000,decoScore());
 whenNet(N=>{if(!N.pool){stLoad=false;stMsg='지금은 이웃을 불러올 수 없어요';stUI();return}N.pool(sc,nm().trim()+'|'+chNick().trim()).then(rows=>{stLoad=false;stRows=rows;stMsg=rows.length?'':'아직 이웃 가게가 없어요';lsJ(ST_KEY,{d:dayKey(),rows});if(scr==='street'){stBuild();stUI()}})
  .catch(e=>{console.warn('town',e&&e.code||e);stLoad=false;stMsg=busyMsg()||'이웃을 불러오지 못했어요';stRows=stRows||(c&&c.rows)||[];stBuild();stUI()})},()=>{stLoad=false;stRows=stRows||(c&&c.rows)||[];stMsg='인터넷에 연결되면 이웃이 보여요';stBuild();stUI()})}
let stZ=null,stFocus=null,stCen=true;function openStreet(zk,keep){scr='street';if(!stTown||!stList.length)keep=false;stCen=!keep;stZ=zk||null;show('stv');if(!stRows)stRows=[];if(!keep){stTown=stFocus?stFocus.tw:myTown();stLots=null}stBuild();loadStreet();lotsLoad(stTown,false).then(()=>{if(scr==='street'){stBuild();if(zk)SV.centerZone(zk)}lotFix()});if(zk)SV.centerZone(zk);stUI();twBar();const ok0=!keep&&!stPickB&&!stFocus&&!zk&&!stPk7;if(ok0)setTimeout(()=>{if(scr==='street')twNew()},700);twLoad().then(ok=>{if(ok&&scr==='street'){twBar();if(ok0&&getComputedStyle($('bz')).display==='none')twNew()}})}
function drawStreet(t,dt){const m=stList.find(x=>x.me);if(m)m.d=myD(null);const nf=(window.NET&&NET.noteFrom)||[],vs=save.vst||{};stList.forEach(it=>{if(it.me)return;const n=nf.find(q=>q.u===it.u);it.mk=stFocus&&stFocus.tw===stTown&&it.lid===stFocus.l%1000?'📍':n&&n.t>(vs[it.u]||0)?'💌':null});const r=SV.scene(t,stList,{dt,an:R.an,town:(a=>({lv:a.lv,p:a.p}))(twAt()),gold:goldIdx(),pick:stPick,glow:stPk7});stHits=r.hits}
/* 🗺️ 11/17 지도에서 빈 땅을 눌러 이사: 다른 구역이면 이사비+권리금, 같은 구역 안에서는 무료로 자리만 옮겨요 */
let stPick=null;
function stMove(h){snd('tap');if(!window.NET||NET.off||!NET.lotMove){toast('📶 인터넷이 연결되면 이사할 수 있어요');return}if(!save.name){toast('🏪 가게 이름부터 정해 주세요');return}
 const z=BIZ.ZK[h.zone],c=BIZ.zMoveCost(save,z.k,bctx());if(!c)return;if(stTown!==myTown()&&c.same)c.tw=1;stPick=h.lot;const done=()=>{stPick=null};
 const go=()=>{done();if(save.coins<c.total){toast('코인이 부족해요! (🪙 '+fmt(c.total)+')');snd('no');return}toast('🚚 자리 잡는 중…');
  const f=stTown*1000+h.lot;NET.lotMove(f,myLot(),lotDoc(f)).then(()=>{const ok=BIZ.zMove(save,z.k,bctx(),Date.now(),f,c);if(!ok){toast('코인이 부족해요!');return}save.zn.tw=stTown;save.zn.st=Date.now();save.zn.h=JSON.stringify(lotLook());lotPut(f);store();syncShop();snd(c.same?'buy':'fanfare');if(!c.same&&window.JUICE)JUICE.confetti(70);toast(c.same?'🚚 가게를 옮겼어요!':z.e+' '+z.n+'(으)로 이사했어요!');stBuild();bizBtn();n7Picked()})
   .catch(e=>{console.warn('lotMove',e&&e.code||e);snd('no');toast('앗, 방금 다른 가게가 들어왔어요 · 지도를 새로 불러요');lotsLoad(stTown,true).then(()=>{if(scr==='street')stBuild()})})};
 if(c.same){JUICE.ask(z.e+(stTown!==myTown()?' 마을 '+stTown+'(으)로 옮길까요?':' 여기로 옮길까요?'),'같은 '+z.n+'이라 무료예요','🚚 옮기기',go,'그만두기',done);return}
 JUICE.ask((stTown!==myTown()?'마을 '+stTown+' ':'')+z.e+' '+z.n+'(으)로 이사할까요?',z.d+' · 📍 자리값 '+Math.round(z.r*100)+'% — 🚚 이사비 '+fmt(c.fee)+' · 🔑 권리금 '+fmt(c.key)+(c.back?' · ↩️ 옛 권리금 절반 −'+fmt(c.back):'')+' → 합계 🪙 '+fmt(c.total),'🚚 이사하기',go,'그만두기',done)}
function stTap(x,y){const h=SV.hit(stHits,x,y);if(!h)return;if(h.gold){goldGet();return}if(h.town){twCard(h.town-1);return}
 if(h.lot!=null){if(stPickB){b2Move(h);return}stMove(h);return}
 if(h.zone){snd('tap');const z=BIZ.ZK[h.zone],mz=BIZ.zoneOf(save);bzShow(z.e,z.n,'<p class="ht" style="text-align:center;margin-top:0">'+z.d+'</p><div class="chips"><span class="chip">📍 자리값 '+Math.round(z.r*100)+'%</span><span class="chip">🔑 권리금 '+fmt(z.key)+'</span></div>'+((mz===z?'<p class="ht" style="text-align:center">✅ 내 가게가 여기 있어요</p>':'')+'<p class="ht" style="text-align:center">🟫 이 구역의 빈 땅(점선 칸)을 누르면 이사할 수 있어요</p>'),mz===z?'좋아요':'📍 가게 자리 보기',mz===z?null:()=>{openUp('home',1);const L=$('shl');L.scrollTop=L.scrollHeight},mz===z?null:'닫기',null);return}const it=stList[h.i];snd('tap');if(it.br){visitB(it);return}if(it.me){toHome();return}stCen=false;visit(it.u,'street')}
$('nst').onclick=()=>{au();stFocus=null;openStreet()};$('stx').onclick=()=>{snd('tap');stPickB=false;stFocus=null;toHome()};
/* 🔍 12/1 가게 찾기 (사용자: 지인 가게가 동네 어디 있는지 찾고 싶어요) — 닉네임·가게 이름 앞글자, 하루 20번 · 결과마다 🏠 구경 / 📍 위치 */
const FD_K='bpFind';let fdRows=null,fdBusy=false;
function openFind(){scr='fd';show('fdv');fdList();const q=$('fdq');if(q&&!fdRows)setTimeout(()=>{try{q.focus()}catch(e){}},80)}
function fdMsg(h){$('fdl').innerHTML='<div style="text-align:center;padding:30px;line-height:1.7;opacity:.75">'+h+'</div>'}
function fdList(){const L=$('fdl');if(fdRows==null){fdMsg('예) <b>뿡뿡</b> → 뿡뿡이붕어빵 · <b>붕어빵8</b> → 붕어빵84<br><small>\'행복 붕어빵\'처럼 같은 이름이 많으면 닉네임으로 찾아요</small>');return}
 if(!fdRows.length){fdMsg('찾는 가게가 없어요<br><small>앞글자부터 정확히 넣어 주세요 (띄어쓰기도 같게)</small>');return}L.innerHTML='';
 fdRows.forEach(r=>{const d=document.createElement('div');d.className='gb';const ic=document.createElement('b');ic.textContent=GR[r.g]?GR[r.g].e:'🏪';const t=document.createElement('div'),a=document.createElement('span');a.textContent=BADW.bad(r.n)?'붕어빵 가게':r.n||'붕어빵 가게';const sm=document.createElement('small');sm.textContent=(r.nk&&!BADW.bad(r.nk)?'🙂 '+r.nk+' · ':'')+Math.max(4,Math.min(11,r.room|0))+'×'+Math.max(4,Math.min(11,r.room|0))+((r.rt|0)>=10?' · ⭐'+((r.rt|0)/10).toFixed(1):'')+(r.u===meUid()?' · 🏠 내 가게':'');t.append(a,sm);
  const v=document.createElement('button');v.className='fb';v.textContent='🏠 구경';v.onclick=e=>{e.stopPropagation();snd('tap');visit(r.u,'fd')};const p=document.createElement('button');p.className='fb';p.textContent='📍 위치';p.style.background='#d8f0ff';p.onclick=e=>{e.stopPropagation();snd('tap');locateGo(r)};d.append(ic,t,v,p);L.appendChild(d)});
 if(fdRows.length>=10){const h=document.createElement('div');h.className='ht';h.style.cssText='text-align:center;font-size:13px;opacity:.6;padding:6px';h.textContent='10개까지 보여 줘요 · 더 길게 넣으면 좁혀져요';L.appendChild(h)}}
function fdGo(){if(fdBusy)return;const q=String($('fdq').value||'').trim();if(!q){toast('🔍 찾을 이름을 넣어 주세요');return}
 const c=lsJ(FD_K)||{},n=c.d===dayKey()?c.n|0:0;if(n>=20){toast('🔍 오늘은 찾기를 다 썼어요 · 내일 다시 (하루 20번)');snd('no');return}
 whenNet(N=>{if(!N.find){toast('📶 지금은 찾을 수 없어요');return}fdBusy=true;fdMsg('찾는 중…');try{$('fdq').blur()}catch(e){}lsJ(FD_K,{d:dayKey(),n:n+1});
  N.find(q).then(rows=>{fdBusy=false;fdRows=rows;if(scr==='fd')fdList()}).catch(e=>{console.warn('find',e&&e.code||e);fdBusy=false;fdRows=null;fdMsg(busyMsg()||'📶 못 찾았어요 · 잠시 뒤에 다시 해 주세요')})},()=>toast('📶 인터넷이 연결되면 찾을 수 있어요'))}
$('twb').onclick=e=>{e.stopPropagation();twCard()};setTimeout(()=>{if(save.name)twLoad()},9000);$('stfd').onclick=e=>{e.stopPropagation();snd('tap');openFind()};$('fdgo').onclick=()=>{snd('tap');fdGo()};$('fdq').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();fdGo()}};
$('fdx').onclick=()=>{snd('tap');scr='street';show('stv');stBuild();stUI()};
/* 📍 위치 보기: 그 가게 칸이 있는 마을로 가서 지도를 그 건물로 옮기고 📍 표시 (본점·2호점 둘 다 있으면 고르기) */
function locateGo(r){whenNet(N=>{if(!N.locate){toast('📶 지금은 위치를 볼 수 없어요');return}toast('📍 위치 찾는 중…');
 N.locate(r.u).then(L=>{if(!L.length){toast('🗺️ 아직 동네에 자리가 없는 가게예요 (오래 안 들어오면 자리가 비어요)');snd('no');return}
  const go=x=>focusLot(x,r),m=L.find(x=>!x.b),b=L.find(x=>x.b);if(m&&b){JUICE.ask('📍 어느 가게를 볼까요?',(r.nk||r.n||'이')+' 사장님은 2호점도 있어요','🏪 2호점',()=>go(b),'🏠 본점',()=>go(m));return}go(m||b)})
 .catch(e=>{console.warn('locate',e&&e.code||e);toast(busyMsg()||'📶 위치를 못 불러왔어요')})},()=>toast('📶 인터넷이 연결되면 볼 수 있어요'))}
function focusLot(x,r){if(scr==='visit'){vd=null;hPre=0;IS.reset();IS.resetPan();applyCook();$('vmk').style.display='none'}stPickB=false;
 stFocus={u:r.u,l:x.l,b:x.b,tw:Math.floor(x.l/1000),z:x.z,n:r.n,nk:r.nk};openStreet();
 /* 오늘 받아 둔 지도에 아직 없으면(오늘 새로 들어온 가게) 그 마을만 한 번 새로 받아요 */lotsLoad(stFocus.tw,false).then(rows=>{if(stFocus&&!rows.some(q=>q.l===x.l&&q.u===r.u))return lotsLoad(stFocus.tw,true)}).then(()=>{if(scr==='street'){stBuild();stUI()}})}
$('vloc').onclick=e=>{e.stopPropagation();if(!vd)return;snd('tap');locateGo({u:vuid,n:vd.n,nk:vd.nk})};$('str').onclick=()=>{if(stLoad)return;snd('tap');const t=lsJ(LOT_K+'R')||{};if(t.d===dayKey()&&(t.n|0)>=5){toast('🔄 오늘은 새로고침을 다 썼어요 · 내일 다시');return}lsJ(LOT_K+'R',{d:dayKey(),n:(t.d===dayKey()?t.n|0:0)+1});toast('🔄 동네를 새로 불러요');lotsLoad(stTown,true).then(()=>{if(scr==='street')stBuild()});if(!stRows||!stRows.length)loadStreet()};
/* ⚡ 12/5 VOC '탭에서 끊겨요': ① 레시피 연구소처럼 화면을 다 가리는 창이 열리면 뒤의 가게 그림은 쉬어요 ② 다른 창이 떠 있으면 1초 15번만
   (③ 1초 30번 제한은 손님이 버벅여 보여서 뺐어요 — 대신 그리는 일을 줄여요) */
let hAcc=0,hLast=0,dtE=.016,slowT=0,lowFps=false,ovT=0,ovC=0;
const ovOn=()=>{const r=document.getElementById('rcv');if(r&&r.style.display==='block')return 2;for(const e of document.querySelectorAll('.ov'))if(e.id!=='hm'&&e.id!=='dc'&&e.style.display==='block'&&e.offsetParent!==null)return 1;return 0};
function loop(ts){if(scr!==fitScr){fit();hLast=0}let dt=Math.min(.05,(ts-last)/1000||0);last=ts;const t=ts/1000;
 if(scr==='home'||scr==='deco'){dtE+=(dt-dtE)*.05;if(dtE>.022){slowT+=dt;if(slowT>2&&!lowFps)lowFps=true}else slowT=Math.max(0,slowT-dt);
  if(t-ovT>.25){ovT=t;ovC=ovOn()}const ov=ovC,gap=ov===2?1e9:ov===1?1/15:0;if(gap&&t-hLast<gap){hAcc=Math.min(.2,hAcc+dt);requestAnimationFrame(loop);return}hLast=t;dt=Math.min(.1,dt+hAcc);hAcc=0}
 if(window.__gal){window.__gal(t);requestAnimationFrame(loop);return}
 if(scr==='game'&&s){if(!paused){acc+=dt*(A.tScale?A.tScale():1);let n=0;while(acc>=B.DT&&n++<4){B.step(s,run,B.DT);acc-=B.DT;drain();if(s.done)break}
  /* 💛 첫 장사는 손님 3명이면 끝 */if(save.f1n&&!(save.days|0)&&!s.f1e&&s.ph==='play'&&(s.served|0)>=3){s.f1e=1;s.t=Math.max(s.t,R.len-.05);toast('🎉 첫 손님 3명 성공! 오늘 장사는 여기까지')}
  A.tickFx(dt);
  if(s.done){drawGame();finishDay();requestAnimationFrame(loop);return}}drawGame()}
 else if(scr==='cafe'){if(!paused)CF.step(dt);CF.draw(t);if(CF.done){finishCafe()}}
 else if(scr==='street'){drawStreet(t,dt)}
 else if(scr==='visit'){cx.fillStyle='#4a3426';cx.fillRect(0,0,W,H);if(vd){const lk=lookFrom(vd),vf2=Math.max(0,Math.min(11,(vd.eq&&vd.eq.f2)|0)),vf3=vf2>=11?Math.max(0,Math.min(11,(vd.eq&&vd.eq.f3)|0)):0,on4=vFL===4&&!!vf4,on3=vFL===3&&vf3>=5,VF=on4?vfur4:on3?vfur3:vF2&&vf2?vfur2:vfur;lk.st=vf2>=5;if(vF2&&vf2){lk.f2v=true;lk.fl=on4?4:on3?3:2;lk.rf=on4&&!!vf4.r;lk.n=on4?vf4.n:on3?vf3:vf2;const fw=on4?vf4.w*100+vf4.f:on3?vd.eq.f3w:vd.eq.f2w;if(fw!=null){const w=Math.floor(fw/100)|0,f=(fw%100)|0;if(WALL[w])lk.wall={c:WALL[w].c,id:w};const fs=SLOTS.find(x=>x.k==='floor');if(fs&&fs.L[f])lk.floor=f}}IS.setFloor(vF2&&vf2?1:0,vf2>=5,vf2>=5&&IS.seatCount(vfur2)>0?.35:0);if(vPre!==vd){vPre=vd;IS.draw(t,lk,VF,{top:60,bottom:600+EXT});for(let i=0;i<90;i++)(IS.setPop(popOf(vd.g|0,vd.sc|0)),IS.tick(.25,VF,1))}(IS.setPop(popOf(vd.g|0,vd.sc|0)),IS.tick(dt,VF,1));{const fk=(vd.eq&&vd.eq.fx)|0;IS.draw(t,lk,VF,{top:60,bottom:600+EXT,fxB:fk?()=>SFX.draw(cx,t,fk,VB,{n:lowFps?5:9,sc:.6,edge:1}):null});if(fk)SFX.draw(cx,t,fk,VB,{front:true,n:lowFps?5:9,sc:.6,edge:1})}if(vF2&&vf2){rr(W/2-46,66,92,30,15,'rgba(255,241,196,.95)');tx(on4&&vf4.r?'🌙 옥상':'🏢 '+(on4?4:on3?3:2)+'층',W/2,81,16,'#5a3a22','center','#fff1c4')}}}
 else{vgRegs();const f2=BIZ.f2Of(save)>0,up=f2&&IS.seatCount(save.fur2||[])>0?.35:0;IS.setFloor(F2V?1:0,f2,up);/* 11/24 VOC '2층은 내가 올라가야 손님이 올라와요': 2층을 볼 때마다 30초어치 손님을 미리 채워요 */if(F2V&&!hPre2){hPre2=1;drawHome(t,scr==='deco');IS.setPop(myPop());for(let i=0;i<120;i++)IS.tick(.25,FUR(),1)}if(!F2V)hPre2=0;if(!hPre&&!F2V){hPre=1;drawHome(t,scr==='deco');IS.setFloor(0,f2,up);IS.setPop(myPop());for(let i=0;i<90;i++)IS.tick(.25,save.fur,1)}(IS.setPop(myPop()),IS.tick(dt,FUR(),1));drawHome(t,scr==='deco');tipDraw(t);f1Draw(t)}
 zfSync();flbSync();if(window.HD)HD.tick(ts);requestAnimationFrame(loop)}
/* 📐 세로가 긴 폰: 판과 그림을 아래로 늘려 화면을 꽉 채워요 (12/23부터 꾸미기·동네·구경·창들도, 최대 +240). 굽기·카페는 그대로 450×800이고 남는 곳은 비슷한 색으로 */
let EXT=0,fitScr='';
function hmLay(){const p=document.querySelector('#hm .pn');if(!p||scr!=='home'||!p.offsetParent)return;const t=p.offsetTop,y=Math.min(470+EXT,t-56);for(const id of ['nms']){const e=$(id);if(e)e.style.top=y+'px'}const z=$('zf');hmZfY=y-46;if(z)z.style.top=hmZfY+'px';const g=$('nmg');if(g)g.style.top=(y-50)+'px';
 /* 11/19 VOC(아이폰) '2층·수습생 버튼 겹침': 2층 버튼은 고정 424였는데 수습생 버튼은 아래 판 높이에 따라 올라와서 겹쳤어요 → 왼쪽 줄 맨 위(수습생 버튼 바로 위)에 */
 const ms=$('nms'),gv=g&&g.style.display!=='none'&&getComputedStyle(g).display!=='none',mv=ms&&getComputedStyle(ms).display!=='none';hmFlbY=(gv?y-50:mv?y:y+50)-48;const f=$('flb');if(f)f.style.top=hmFlbY+'px'}
let hmFlbY=424,hmZfY=424;
function fit(){const b=document.body,w=b.clientWidth,h=window.visualViewport?Math.min(b.clientHeight,Math.round(visualViewport.height)):b.clientHeight,ex=scr==='game'||scr==='cafe'?0:Math.min(240,h*W/w-800);EXT=ex>6?Math.round(ex):0;const BH=H=800+EXT,sc=Math.min(w/W,h/BH),bx=$('box');
 bx.style.height=BH+'px';bx.style.transform='translate('+(w-W*sc)/2+'px,'+(h-BH*sc)/2+'px) scale('+sc+')';bx.style.setProperty('--ex',EXT+'px');bx.style.borderRadius=EXT?'0':'';document.body.style.background=scr==='game'?'linear-gradient('+(typeof THEME!=='undefined'?THEME.hud():'#8a5a3a')+' 50%,#583f2e 50%)':'';fitScr=scr;if(window.HD)HD.set(H);hmLay()}
/* 11/26 아이폰 홈 화면 앱: 켜자마자는 화면 크기를 잘못 알려 줄 때가 있어서 조금씩 뒤에 다시 맞춰요 */[150,600,1500,3000].forEach(t=>setTimeout(fit,t));addEventListener('pageshow',()=>{fit();setTimeout(fit,400)});
addEventListener('resize',fit);try{new ResizeObserver(()=>fit()).observe(document.body)}catch(e){}try{visualViewport.addEventListener('resize',()=>fit())}catch(e){}addEventListener('orientationchange',()=>setTimeout(fit,200));
/* 🔄 새 버전으로 다시 열기 전에 저장 (js/upd.js) */addEventListener('bp-save',()=>{try{store()}catch(e){}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){bizTick(false);store()}else{bizTick(true);if(scr==='home'){try{renderHome()}catch(e){}vgAuto()}}if(document.hidden)pauseGame();if(0){if(document.hidden)AC.suspend();else AC.resume()}});
addEventListener('pagehide',()=>{bizTick(false);store();pauseGame()});
/* 1초마다 직원 장사 정산 */
/* 💸 11/10 알바 값 내림 차액: 게임을 켜 둔 동안 5분마다 최대 150만씩 (클라우드 백업 규칙 '한 번에 +300만' 안쪽) */
let rfdT=Date.now()-300e3; /* 11/11 남은 차액은 한 번에 (클라우드 규칙 +1억 허용 · 1억 넘게 남으면 5분 뒤 나머지) */
function rfdTick(){const r=save.rfd;if(!r||!(r.l>0)||!save.name)return;if(Date.now()-rfdT<300e3)return;rfdT=Date.now();const a=Math.min(95e6,r.l);save.coins+=a;r.l-=a;if(r.l<=0){delete save.rfd;toast('💸 알바 값 차액을 모두 돌려받았어요! 총 '+fmt(r.t)+'🪙')}else toast('💸 알바 값 차액 +'+fmt(a)+'🪙 · 남은 '+fmt(r.l)+' (5분 뒤)');if(window.JUICE)JUICE.confetti(40);store();if(scr==='home')bizBtn()}
setInterval(()=>{if(document.hidden)return;nyTick();if(save.upP&&Date.now()-save.upP>30*60e3){save.upP=Date.now();syncShop()}bizTick(false);rfdTick();lkTick();if(scr==='home'){bizBtn();hmLay()}if(++bizN%5===0)store()},1000);
window.__shop={IS,rcOpen:()=>rcOpen(),get rec(){return rec},coachTips:()=>coachTips(),coachCard:()=>coachCard(),popNext:()=>popNext(),thumbOf:k=>thumbOf(k),openDeco:()=>openDeco(),decoTap:(x,y)=>decoTap(x,y),setPick:k=>{dpick=k;dsel=null},setSel:it=>{dsel=it;dpick=null},getSel:()=>dsel,openStreet:zk=>openStreet(zk),pk7:()=>{stPk7=true;openStreet('alley')},tipPts:()=>{const r=$('cv').getBoundingClientRect(),k=r.width/W;return tipPos().slice(0,save.tipN).map((q,i)=>tipGot(i)?null:IS.iso(q.x,q.y)).filter(Boolean).map(p=>[r.left+p.x*k,r.top+(p.y-20)*k])},tipMake:()=>tipMake(),tipTake:(i,a)=>tipTake(i,a),decoWkReward:()=>decoWkReward(),gradeCard:()=>gradeCard(),mgCard:()=>mgCard(),mgr:()=>mgr(),mgCount:(a,b,c)=>mgCount(a,b,c),freeN:()=>freeN(),openDeco:a=>openDeco(a),lockOf:i=>lockOf(i),decoScore:()=>decoScore(),setF2V:v=>setF2V(v),setFL:k=>setFL(k),buildF3:()=>buildF3(),buildF4:r=>buildF4(r),openF4:()=>openF4(),swapF4:()=>swapF4(),charmB:()=>charmBonus(),FLNOW:()=>FLNOW(),get vFL(){return vFL},get vF2(){return vF2},payload:()=>shopPayload(),look:()=>look(null),eqS:(k,i)=>eqS(k,i),eqG:k=>eqG(k),visit:(u,f,p)=>visit(u,f,p),goldIdx:()=>goldIdx(),SV:()=>SV,stTap:(x,y)=>stTap(x,y),get stHits(){return stHits},get stList(){return stList},CF,startCafe,finishCafe,BIZ,bctx,bizTick,openLed,openUp,awayCard,IS,animal,fish2,bakeCol,em,tx,rr,cx,B,get save(){return save},set save(v){save=v},get run(){return run},get s(){return s},get scr(){return scr},startDay,tap,drain,finishDay,toHome,goalsFor,grade,charmBonus,SLOTS,GR};
$('nms').onclick=()=>{au();snd('tap');openMedal('home')};
/* 🚪 11/10 입구를 3시로 옮긴 뒤 처음: 문·길을 막는 가구는 보관함으로 (★은 그대로 보관) */
if(!save.d4){save.d4=1;const n=stClr();store();if(n&&save.name)setTimeout(()=>bzShow('🪜','계단이 입구 옆으로 옮겨졌어요!','<p style="text-align:center;margin:0">이제 계단이 <b>입구 바로 옆</b>에 있어서<br>가구 때문에 2층 길이 막히지 않아요.<br><br>새 계단 자리에 있던 가구 <b>'+n+'개</b>는 📦 보관함에 넣어 뒀어요.</p>','🎨 꾸미러 가기',()=>openDeco('home')),2200)}
if(!save.d3){save.d3=1;let mv=[];if(save.fur&&save.fur.length){mv=IS.fixDoor(save.fur,save.room);mv.forEach(it=>keepS(it))}store();
 if(mv.length&&save.name)setTimeout(()=>bzShow('🚪','입구가 옮겨졌어요!','<p style="text-align:center;margin:0">이제 손님이 <b>오른쪽 벽을 따라 일자로</b> 카운터까지 와요.<br>방 가운데가 넓어져서 꾸밀 자리가 늘었어요!<br><br>새 길을 막던 가구 <b>'+mv.length+'개</b>는 📦 보관함에 넣어 뒀어요.</p>','🎨 꾸미러 가기',()=>openDeco('home')),1600)}
/* 🛋️ 2칸 가구로 바뀐 뒤 처음: 겹치는 소파·벤치는 돌려 보고, 안 되면 보관함으로 */
if(!save.w4&&save.fur){const moved=IS.fixWide(save.fur,save.room);save.w2=save.w3=save.w4=1;store();if(0&&moved.length)setTimeout(()=>bzShow('🛋️','2칸 가구가 됐어요!','<p style="text-align:center;margin:0">소파 · 벤치 · 빵 진열대 · 피아노가 이제 2칸을 차지하고 두 명이 앉아요.<br>자리가 모자란 <b>'+moved.length+'개</b>는 📦 보관함에 넣어 뒀어요. 🎨 꾸미기에서 다시 놓아 주세요!</p>','🎨 꾸미러 가기',()=>openDeco('home'),'좋아요',null),900)}
fit();{const qm=new URLSearchParams(location.search).get('medal');if(qm!=null&&save.name){try{history.replaceState(null,'',location.pathname)}catch(e){}setTimeout(()=>openMedal('home'),400)}}/* 💌 12/2 VOC '자랑 링크를 받았는데 내 가게가 떠요': 주소에서 ?visit을 지운 뒤 구글 로그인 기록 맞추기(cloud)가 새로고침하면 친구 가게를 잊었음
   → 이 탭(sessionStorage)에 10분 동안 기억해 새로고침 뒤에도 친구 가게로. 내 가게로 돌아가면 지워요 */
{let qv=new URLSearchParams(location.search).get('visit');const qs=()=>{try{const q=JSON.parse(sessionStorage.getItem('bpVisitQ')||'null');return q&&q.u&&Date.now()-q.t<6e5?q.u:null}catch(e){return null}};
 if(qv){try{sessionStorage.setItem('bpVisitQ',JSON.stringify({u:qv,t:Date.now(),h:location.href}))}catch(e){}try{history.replaceState(null,'',location.pathname)}catch(e){}}else qv=qs();
 if(qv){renderHome();visit(qv,'url')}else if(save.name){const gp=gmPay();if(gp)setTimeout(()=>{toast((gmPay.d?'🔔 하루 장사로':'🛒 손수레로')+' 번 코인 🪙 '+fmt(gp)+'이 들어왔어요!');snd('coins')},900);const gk=giftBk(),g=bizTick(false);toHome();if(gk)setTimeout(()=>giftBkCard(gk),350);else if(!save.biz)setTimeout(bizIntro,350);else if(giftCheck()){}else if(g&&g.h>=3/60)setTimeout(()=>awayCard(g),350);setTimeout(()=>NEWS.check(false),400);INSTALL.nudge(true);bzGive()}else if(/[?&]add=/.test(location.search)||f1Bounce()){try{location.replace(/[?&]add=/.test(location.search)?'my.html?add=1':'./')}catch(e){}}else{NEWS.check(true);renderHome();f1Begin();INSTALL.nudge(false)}}requestAnimationFrame(loop);try{const bt=$('boot');if(bt){bt.style.opacity='0';setTimeout(()=>bt.remove(),400)}}catch(e){}
setTimeout(syncShop,1500); /* 11/12 VOC(앱만 버벅): 광고는 앱 켜자마자 받지 않고 도와주기를 시작할 때 받아 둠 */
})();
