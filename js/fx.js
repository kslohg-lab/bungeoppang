/* ===== ✨ 12/5 가게 주변 효과 (메달 상점, 보이기만 하는 효과) =====
   SFX.draw(cx, t, 종류, 상자, {front, n})
   상자 = {x: 가게 가운데 x, base: 가게 바닥 y, h: 가게 높이, w: 가게 너비}
   - 같은 시간이면 늘 같은 자리에 그려요(입자 상태를 저장하지 않음 → 가볍고 끊김 없음)
   - front=false: 건물 뒤 / true: 건물 앞 → 건물을 감싸는 느낌
   - 그림은 빙으로 그린 img/fx/*.webp (처음 쓸 때 받아요) */
const SFX=(()=>{
const V=1,IM={};
const img=k=>{let i=IM[k];if(!i){i=new Image();i.src='img/fx/'+k+'.webp?v='+V;IM[k]=i}return i.complete&&i.naturalWidth?i:null};
const R=x=>{const v=Math.sin(x*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const TAU=Math.PI*2;
/* 종류: 1 붕어 비눗방울 · 2 하트 퐁퐁 · 3 반짝이 가루 · 4 함박눈 · 5 나비 · 6 벚꽃잎 */
const K={
 1:{s:['fish1','fish2','fish1','fish2','bub','bub_s'],m:'rise',per:3,pop:1,sz:[.15,.24]},
 2:{s:['heart_p','heart_r','heart_l','heart_p','heart_r'],m:'rise',per:3,puff:1,sz:[.12,.19]},
 3:{s:['spark4','twinkle','orb','spark4','twinkle'],m:'tw',per:1.6,sz:[.09,.16]},
 4:{s:['flake1','flake2','snowb','flake2','flake1'],m:'fall',per:3.4,spin:1,sz:[.09,.16]},
 5:{s:[['bf_p1','bf_p2'],['bf_b1','bf_b2'],['bf_y1','bf_y2']],m:'fly',sz:[.15,.18]},
 6:{s:['petal1','petal2','blossom','petal1','petal2'],m:'fall',per:3.6,drift:1,sz:[.09,.15]}
};
function spr(cx,im,x,y,s,rot,a,flip){if(!im||a<=.01||s<2)return;const w=s*im.naturalWidth/im.naturalHeight;cx.save();cx.globalAlpha=Math.min(1,a);cx.translate(x,y);if(rot)cx.rotate(rot);if(flip)cx.scale(-1,1);cx.drawImage(im,-w/2,-s/2,w,s);cx.restore()}
function draw(cx,t,kind,b,o){const k=K[kind|0];if(!k||!b||!(b.h>8))return;o=o||{};const front=!!o.front,n=o.n||10,s=b.h,wr=Math.max(.8,Math.min(1.6,(b.w||s)/s));
 for(let i=0;i<n;i++){const ph=R(i+1.3),back=R(i+7.9)<.4;if(back===front)continue;const sz=s*(k.sz[0]+(k.sz[1]-k.sz[0])*R(i+3.1))*(o.sc||1);let x0=R(i+5.7)*2-1;/* edge: 앞쪽 입자는 가운데(가게 안·손님)를 가리지 않게 양옆으로 */if(o.edge&&front)x0=(x0<0?-1:1)*(.72+.28*Math.abs(x0));
  if(k.m==='rise'){/* 아래에서 살랑살랑 올라가요 (처음 예시와 같은 빠르기: 3초 · 가끔 2배) */const sp=R(i+9.2)<.34?2:1,u=(t*sp/k.per+ph)%1,sw=.6+R(i+2.2)*.8;
   const y=b.base-s*.15-u*s*1.05,x=b.x+x0*s*.58*wr+Math.sin((u*2+ph)*TAU*sw)*s*.06,a=Math.min(1,u/.12)*(u<.82?1:Math.max(0,(.9-u)/.08));
   let z=sz*(.85+.15*Math.sin(u*9));if(k.puff&&u<.14)z*=.55+.45*(u/.14)*1.15;
   const nm=k.s[i%k.s.length];spr(cx,img(nm),x,y,z,Math.sin(u*6+ph*6)*.2,a*.9,R(i+4.4)<.5);
   if(k.pop&&u>=.82&&u<.92){const q=(u-.82)/.1;spr(cx,img('spark'),x,y,s*.09*(.4+q)*(o.sc||1),q*.8,1-q)}}
  else if(k.m==='tw'){/* 가게 둘레 여기저기서 반짝 켜졌다 꺼져요 */const v=(t/k.per+ph)%1,c=Math.floor(t/k.per+ph);let xr=R(i*7.1+c*3.3)*2-1;if(o.edge&&front)xr=(xr<0?-1:1)*(.72+.28*Math.abs(xr));const x=b.x+xr*s*.62*wr,y=b.base-s*.05-R(i*3.7+c*1.9)*s*1.1-v*s*.05,e=Math.sin(v*Math.PI);
   spr(cx,img(k.s[(i+c)%k.s.length]),x,y,sz*(.3+.7*e),v*1.4,e)}
  else if(k.m==='fall'){/* 위에서 사르르 내려와요 (벚꽃은 비스듬히 날려요) */const sp=R(i+9.2)<.3?1.5:1,u=(t*sp/k.per+ph)%1,sw=.7+R(i+2.2)*.8;
   const y=b.base-s*1.25+u*s*1.2,x=b.x+x0*s*.6*wr+Math.sin((u*1.6+ph)*TAU*sw)*s*(k.drift?.1:.05)+(k.drift?(u-.5)*s*.3:0),a=Math.min(1,u/.1)*(u<.85?1:Math.max(0,(1-u)/.15));
   spr(cx,img(k.s[i%k.s.length]),x,y,sz,k.spin?u*TAU*(R(i+6.6)<.5?-.5:.5):Math.sin(u*5+ph*6)*.8,a*.95,R(i+4.4)<.5)}
  else if(k.m==='fly'){/* 나비가 가게 둘레를 팔랑팔랑 맴돌아요 (앞쪽일 때만 앞에) */if(i>=3)continue;const w=(.8+R(i+8.8)*.5)*(R(i+1.1)<.5?1:-1),an=t*w+ph*TAU,inF=Math.sin(an)>0;if(inF!==front)continue;
   const x=b.x+Math.cos(an)*s*.62*wr,y=b.base-s*(.45+.25*R(i+2.9))+Math.sin(an)*s*.16+Math.sin(t*3.1+i*2)*s*.05,fr=k.s[i%3][Math.floor(t*9+i*3)%2],dir=-Math.sin(an)*w;
   spr(cx,img(fr),x,y,s*k.sz[0]*(inF?1.08:.92)*(o.sc||1),Math.sin(t*2+i)*.15,inF?1:.85,dir<0)}}}
/* 가게 상자를 모르고 앞·뒤를 따로 못 그릴 때: 한 번에 */
function both(cx,t,kind,b,o){draw(cx,t,kind,b,Object.assign({},o,{front:false}));draw(cx,t,kind,b,Object.assign({},o,{front:true}))}
/* 미리 받아 두기 */
function pre(kind){const k=K[kind|0];if(!k)return;[].concat(...k.s.map(x=>[].concat(x))).forEach(img);if(k.pop)img('spark')}
return{draw,both,pre,K}})();
window.SFX=SFX;
