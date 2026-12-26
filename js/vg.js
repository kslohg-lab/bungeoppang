/* ===== 🐾 특별 손님 (12/24 사용자 '왜 다시 안 오지' → '자리 비운 사이 다녀간 손님') =====
   가구마다 좋아하는 손님이 있고, 자리를 비운 사이 다녀가며 사진·쪽지·작은 선물을 두고 가요.
   여기엔 손님 표와 고르기 규칙만 (화면은 shop.js). save.vg = {m:{손님:만난 수}, p:{g 손님, f 가구, at 도착 시각}, l 마지막 손님, d 날짜, c 오늘 만난 수, r 모으기 보상 받은 수} */
window.VG=(()=>{
const G=[
{k:'turtle',n:'느루 할아버지',s:'푹신한 의자에 앉아 책 읽기를 좋아해요',like:['f1_chair','chair','wchair','rattan','bench','books','cf_books','cchair','bcushion','leather','lea_n','lg_chair','st_sofa'],
 t:['허허, 의자가 참 편하구나. 책을 세 쪽이나 읽고 간다.','오늘은 다섯 쪽을 읽었단다. 붕어빵 냄새가 나서 자꾸 졸았지 뭐냐.','드디어 책을 다 읽었단다. 마지막 장은 꼭 네 가게에서 읽고 싶었어.']},
{k:'ghost',n:'꼬마 유령 보보',s:'어두운 게 무서워서 등불 곁에 있어요',like:['f1_lamp','lamp','candle','r_candle','x_candle','st_lamp','lg_lantern','sy_lamp','be_lamp','pr_candle','v_cane','p_chand','ty_lamp'],
 t:['사실 나 어두운 거 무서워해. 네 등불 옆은 따뜻했어. 고마워!','오늘은 손님들한테 "왁!" 해 봤는데 다들 귀엽대. 이상하다…','이제 어두워도 안 무서워! 네 가게 불빛이 어디 있는지 아니까.']},
{k:'bee',n:'꿀벌 붕붕이',s:'꽃과 화분을 찾아 날아다녀요',like:['f1_flower','plant','tulip','tree','cf_fig','sakura','sk_tree','pr_rose','be_plant','pm_green','pm_sakura','cactus','vase','xtree'],
 t:['여기 꽃 냄새 최고예요! 꿀 한 방울 두고 가요, 붕붕!','친구들한테 이 가게를 춤으로 알려 줬어요. 왼쪽으로 두 번 붕붕!','올해 제일 맛있는 꿀은 이 가게 꽃에서 땄어요. 비밀이에요!']},
{k:'dragon',n:'아기 용 딸기',s:'딸기 모양이라면 뭐든 좋아해요',like:['bean_p','d_mac_p','cld_p','be_chair','be_table','be_milk','be_parfait','be_sofa','be_cart','d_cake','mar_p','pt_berry'],
 t:['딸기인 줄 알고 살짝 깨물었어요. 자국은 안 남았어요!','불 뿜는 연습을 했는데 붕어빵이 딱 알맞게 구워졌어요. 헤헤.','커서 큰 용이 되면 여기 지붕에서 살래요. 약속!']},
{k:'alpaca',n:'솜사탕 알파카 라라',s:'달콤하고 폭신한 것에 끌려요',like:['d_lolli','d_donut','d_candy','d_cookie','d_mac_m','d_sofa','cloud','c_white','c_pink','c_pouf','c_table','c_tea','cake','dango','d_choco'],
 t:['여기 가구, 진짜 사탕은 아니죠? 핥아 보진 않았어요… 조금만요.','바람 부는 날이라 머리가 두 배가 됐어요. 문에 끼일 뻔했어요!','제 털로 작은 방석을 만들었어요. 단골 자리에 놓아 주세요.']},
{k:'octo',n:'문어 요리사 뽀글',s:'물소리가 나는 곳에서 쉬어요',like:['tank','pond','s_ring','s_coral','s_shell','s_boat','s_whale','fountain','pm_fish','pt_aqua','p_aqua','koi','pm_fountain','s_umb','s_drift'],
 t:['다리가 여덟 개라 붕어빵도 여덟 개 먹었습니다. 훌륭합니다!','주방을 몰래 봤습니다. 반죽 젓는 솜씨, 합격입니다.','바닷속 식당을 접고 여기 옆에 가게를 낼까 진지하게 고민 중입니다.']},
{k:'dino',n:'아기 공룡 콩콩',s:'장난감이 있으면 하루 종일 놀아요',like:['bear','slide','carousel','train','claw','pinata','wheel','ty_big','ty_chair','ty_bean','ty_balloon','ty_table','ty_train','ty_carousel','pm_slide','pm_unicorn'],
 t:['콩! 콩! 바닥 울렸죠? 미안해요, 너무 신났어요!','풍선 놓칠 뻔했는데 손님이 잡아 줬어요. 여기 사람들 착해요!','제일 아끼는 풍선 줄게요. 다음에 올 때까지 잘 부탁해요!']},
{k:'sloth',n:'나무늘보 바리스타 느릿',s:'카페 자리에 천천히 앉아요',like:['ctable','ccup','csack','cboard','coffee','sofa','beanbag','bartable','barstool','ptable','cf_table','cf_wbench','cf_planter','bean_l','bean_m','table'],
 t:['안… 녕… 커피가… 식기 전에… 다 마신 건… 처음이에요…','어제 온 건데… 이제야… 일어나요…','저도… 이 가게에서… 일하고… 싶어요… 내년쯤…?']},
{k:'seal',n:'바다표범 포포',s:'눈과 겨울 물건을 보면 신나요',like:['snowman','gifts','fire','knit','v_log','v_pine','v_knit','v_cocoa','v_snowsofa','v_globe','lg_fir','lg_cocoa','lg_ski','x_tree','x_giftmt','x_rudolph'],
 t:['따뜻한 건 처음이에요. 배로 미끄러지면서 구경했어요!','목도리를 두고 갈 뻔했어요. 사실 또 오고 싶어서 그랬어요.','남쪽 바다 친구들한테 엽서 썼어요. "붕어빵은 물고기가 아님!"']},
{k:'chame',n:'카멜레온 화가 알록',s:'그림과 색깔이 많은 곳을 찾아다녀요',like:['frame','rug','moai','picnic','st_rug','bflag','stand','pt_stain','pt_rose','pm_mirror','trophy','mar_k','bstatue','pt_sakura','sk_swing'],
 t:['벽 앞에 서 있었는데 아무도 저를 못 봤어요. 완벽해!','오늘은 붕어빵 색이 돼 봤어요. 하마터면 팔릴 뻔했어요.','이 가게를 그렸어요. 제목은 "제일 따뜻한 색"이에요.']},
{k:'swan',n:'백조 발레리나 아라',s:'우아한 음악과 반짝이는 가구를 좋아해요',like:['piano','r_chair','r_stool','r_table','r_sofa','r_coach','throne','marble','pr_chair','pr_table','pr_sofa','pr_harp','pm_swan','p_swan','pm_music','pm_piano','lea_p','gtable'],
 t:['잠시 무대인 줄 알고 한 바퀴 돌았어요. 박수, 감사했어요.','발끝으로 걸었더니 아무도 안 깼어요. 알바생이 졸고 있던데요?','다음 공연 첫 줄 자리를 비워 둘게요. 꼭 보러 와 주세요.']},
{k:'astro',n:'우주 생쥐 토토',s:'별과 달이 보이는 자리를 찾아요',like:['c_sky','c_night','sy_moon','sy_table','sy_box','sy_tree','sy_cloud','sy_mobile','sy_globe','galaxy','p_scope','pm_star','pm_aurora','pt_star','bz_rocket'],
 t:['지구 착륙 성공! 치즈 맛 붕어빵 발견. 임무 계속함.','달에는 붕어빵 가게가 없음. 달 지점을 정식으로 건의함.','우주에서도 이 가게 불빛이 보임. 집에 갈 때 길잡이로 쓰는 중.']}
];
const K={};G.forEach(g=>K[g.k]=g);
/* 단골이 가게에서 하는 말 */const SAY={turtle:['한 장만 더 읽고…','허허, 좋구나'],ghost:['왁! …안 놀랐어?','불빛이 따뜻해'],bee:['붕붕!','꽃 향기 최고!'],dragon:['딸기 냄새!','불 안 뿜을게요'],alpaca:['폭신폭신~','달콤해요'],octo:['반죽 합격!','여덟 개 더!'],dino:['콩! 콩!','같이 놀아요!'],sloth:['안… 녕…','천천히…'],seal:['미끄덩~','시원해요!'],chame:['나 찾았어요?','색이 예뻐요'],swan:['한 바퀴~','브라보!'],astro:['임무 완료!','착륙 성공!']};
const EX=['오늘도 좋은 자리였어요. 또 올게요!','지나가다 냄새에 이끌려 들렀어요.','단골 자리, 비워 둬서 고마워요.','붕어빵 꼬리부터 먹었어요. 머리는 아껴 뒀고요.','오늘은 친구 몫까지 포장했어요!'];
const H=3600e3,DAYMAX=2,WAIT=4*H,day=ms=>Math.floor((ms+9*H)/864e5);
const st=s=>{let v=s.vg;if(!v||typeof v!=='object'||Array.isArray(v))v=s.vg={};if(!v.m||typeof v.m!=='object')v.m={};return v};
/* 이 가구를 좋아하는 손님 (못 만난 손님 먼저) */const fan=(s,k)=>{const L=G.filter(g=>g.like.includes(k));return L.find(g=>!(st(s).m[g.k]|0))||L[0]||null};
const regs=s=>G.filter(g=>(st(s).m[g.k]|0)>=3);
const met=s=>G.filter(g=>(st(s).m[g.k]|0)>0).length;
/* 지금 가게에 놓인 가구로 올 수 있는 손님 [{g,f}] */
const can=on=>G.map(g=>({g,f:g.like.filter(k=>on.has(k))})).filter(x=>x.f.length);
/* 다음 손님 정하기: 아직 못 만난 손님 먼저 → 아직 단골(3번)이 아닌 손님 → 나머지. 바로 앞 손님은 되도록 빼요 */
function pick(s,on,now,o={}){const v=st(s);let L=can(on);if(o.f){const x=L.filter(q=>q.f.includes(o.f));if(x.length)L=x.map(q=>({g:q.g,f:[o.f]}))}if(!L.length){v.p=null;return null}
 if(L.length>1)L=L.filter(x=>x.g.k!==v.l);
 const n=x=>v.m[x.g.k]|0,lv=x=>n(x)===0?0:n(x)<3?1:2,b=Math.min(...L.map(lv));L=L.filter(x=>lv(x)===b);
 const x=L[Math.floor(Math.random()*L.length)],f=x.f[Math.floor(Math.random()*x.f.length)];
 let at=now+(o.wait!=null?o.wait:WAIT);if(o.wait==null&&v.d===day(now)&&(v.c|0)>=DAYMAX)at=Math.max(at,(day(now)+1)*864e5-9*H+7*H);
 v.p={g:x.g.k,f,at};return v.p}
/* 약속이 멀쩡한지 (가구를 치웠거나 시계가 이상하면 다시 정해요 · 남은 시간은 그대로) */
function fix(s,on,now){const v=st(s),p=v.p;if(p&&K[p.g]&&on.has(p.f)&&isFinite(p.at)&&p.at-now<30*H)return p;const left=p&&isFinite(p.at)&&p.at?Math.max(0,Math.min(WAIT,p.at-now)):null;return pick(s,on,now,left!=null?{wait:left}:{})}
/* 만났을 때: 만난 수를 올리고 다음 손님을 정해요 */
function meet(s,on,now){const v=st(s),p=v.p;if(!p||now<p.at)return null;const g=K[p.g],n=(v.m[g.k]|0)+1,d=day(now);v.m[g.k]=n;v.l=g.k;if(v.d!==d){v.d=d;v.c=0}v.c=(v.c|0)+1;
 const r={g,f:p.f,n,first:n===1,reg:n===3,txt:n<=3?g.t[n-1]:EX[(n+g.k.length)%EX.length],set:0};
 if(r.first){const m=met(s);if(m===4||m===8||m===12)r.set=m}pick(s,on,now);return r}
return{G,K,st,met,fan,regs,can,pick,fix,meet,WAIT,SAY,img:k=>'img/vg/'+k+'.webp?v=1'}})();
if(typeof module!=='undefined')module.exports=window.VG;
