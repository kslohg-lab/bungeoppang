# 주아체(OFL 1.1)를 게임용으로 줄이고 다듬기: 쉼표를 또렷하게, 빠진 기호(· × … → › 등) 보태기, 글자 높이 맞추기
import glob,math,os,sys,subprocess
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib.removeOverlaps import removeOverlaps
import re
def used_now():
    S=set();G='/home/claude/bungeoppang/'
    for p in [G+'index.html',G+'shop.html',G+'game.html']+glob.glob(G+'js/*.js'):
        S|=set(re.findall('[가-힣]',re.sub(r'/\*.*?\*/','',open(p,encoding='utf8').read(),flags=re.S)))
    return ''.join(sorted(S))
SRC=glob.glob('/tmp/cf/jua/**/*.ttf',recursive=True)[0];USED=used_now();OUT='/home/claude/bungeoppang/font/'
F=TTFont(SRC);cm=F.getBestCmap();gl=F['glyf'];hm=F['hmtx']
def arc(cx,cy,r,a0,a1,n):  # 시계 방향(각도가 줄어듦)으로 도는 활: (조절점, 끝점) 목록
    o=[];st=(a1-a0)/n
    for i in range(n):
        m=a0+st*(i+.5);e=a0+st*(i+1);k=r/math.cos(abs(st)/2);o.append(((cx+k*math.cos(m),cy+k*math.sin(m)),(cx+r*math.cos(e),cy+r*math.sin(e))))
    return o
def cap(p,a,b,w):          # 끝이 둥근 막대
    r=w/2;t=math.atan2(b[1]-a[1],b[0]-a[0]);s=t+math.pi/2
    p.moveTo((a[0]+r*math.cos(s),a[1]+r*math.sin(s)));p.lineTo((b[0]+r*math.cos(s),b[1]+r*math.sin(s)))
    for c,e in arc(b[0],b[1],r,s,s-math.pi,4):p.qCurveTo(c,e)
    p.lineTo((a[0]+r*math.cos(s-math.pi),a[1]+r*math.sin(s-math.pi)))
    A=arc(a[0],a[1],r,s-math.pi,s-2*math.pi,4)
    for c,e in A:p.qCurveTo(c,e)
    p.closePath()
def dot(p,x,y,r,inv=False):
    a=0;p.moveTo((x+r,y))
    for c,e in arc(x,y,r,0,(2 if inv else -2)*math.pi,8):p.qCurveTo(c,e)
    p.closePath()
def tri(p,P,w=70):          # 모서리가 둥근 세모
    for i in range(3):cap(p,P[i],P[(i+1)%3],w)
    if (P[1][0]-P[0][0])*(P[2][1]-P[0][1])-(P[2][0]-P[0][0])*(P[1][1]-P[0][1])>0:P=P[::-1]
    p.moveTo(P[0]);p.lineTo(P[1]);p.lineTo(P[2]);p.closePath()
def path(p,L,w):
    for a,b in zip(L,L[1:]):cap(p,a,b,w)
G={
 ',':(255,lambda p:path(p,[(160,92),(98,-128)],122)),
 '·':(250,lambda p:dot(p,125,372,66)),
 '•':(380,lambda p:dot(p,190,372,118)),
 '×':(520,lambda p:(cap(p,(108,190),(412,494),118),cap(p,(108,494),(412,190),118))),
 '✕':(700,lambda p:(cap(p,(118,130),(582,594),128),cap(p,(118,594),(582,130),128))),
 '÷':(560,lambda p:(cap(p,(105,372),(455,372),118),dot(p,280,590,68),dot(p,280,154,68))),
 '±':(560,lambda p:(cap(p,(105,430),(455,430),112),cap(p,(280,255),(280,605),112),cap(p,(105,70),(455,70),112))),
 '−':(560,lambda p:cap(p,(105,397),(455,397),124)),
 '—':(900,lambda p:cap(p,(95,380),(805,380),92)),
 '…':(720,lambda p:[dot(p,130+230*i,2,64) for i in range(3)]),
 '→':(840,lambda p:(cap(p,(95,372),(745,372),104),path(p,[(520,597),(745,372),(520,147)],104))),
 '←':(840,lambda p:(cap(p,(95,372),(745,372),104),path(p,[(320,597),(95,372),(320,147)],104))),
 '↑':(640,lambda p:(cap(p,(320,30),(320,690),104),path(p,[(105,475),(320,690),(535,475)],104))),
 '↓':(640,lambda p:(cap(p,(320,30),(320,690),104),path(p,[(105,245),(320,30),(535,245)],104))),
 '↔':(980,lambda p:(cap(p,(95,372),(885,372),104),path(p,[(290,567),(95,372),(290,177)],104),path(p,[(690,567),(885,372),(690,177)],104))),
 '›':(360,lambda p:path(p,[(98,572),(268,372),(98,172)],98)),
 '‹':(360,lambda p:path(p,[(262,572),(92,372),(262,172)],98)),
 '▼':(780,lambda p:tri(p,[(110,590),(670,590),(390,130)])),
 '▲':(780,lambda p:tri(p,[(110,140),(670,140),(390,600)])),
 '▾':(600,lambda p:tri(p,[(120,500),(480,500),(300,220)])),
 '▴':(600,lambda p:tri(p,[(120,230),(480,230),(300,510)])),
 '●':(820,lambda p:dot(p,410,372,320)),
 '○':(820,lambda p:(dot(p,410,372,320),dot(p,410,372,232,True))),
 '°':(340,lambda p:(dot(p,170,610,128),dot(p,170,610,60,True))),
 '「':(460,lambda p:path(p,[(380,790),(170,790),(170,330)],84)),
 '」':(460,lambda p:path(p,[(80,-30),(290,-30),(290,430)],84)),
}
order=F.getGlyphOrder()
for ch,(w,f) in G.items():
    n=cm.get(ord(ch)) or 'bp%04X'%ord(ch)
    p=TTGlyphPen(None);f(p);g=p.glyph()
    if n not in order:order=order+[n]
    gl[n]=g;hm[n]=(w,0)
    for t in F['cmap'].tables:
        if t.isUnicode():t.cmap[ord(ch)]=n
F.setGlyphOrder(order)
new=[cm.get(ord(c)) or 'bp%04X'%ord(c) for c in G]
F['maxp'].numGlyphs=len(order)
removeOverlaps(F,new)
for n in new:
    g=gl[n];g.recalcBounds(gl);hm[n]=(hm[n][0],g.xMin)
# 글자 높이: 줄 높이는 지금까지 시험한 글꼴과 같은 1.448, 글자가 칸 한가운데 오게
F['hhea'].ascent,F['hhea'].descent,F['hhea'].lineGap=1120,-328,0
o=F['OS/2'];o.sTypoAscender,o.sTypoDescender,o.sTypoLineGap,o.usWinAscent,o.usWinDescent=871,-129,0,1120,328;o.fsSelection&=~(1<<7)
for r in F['name'].names:
    if r.nameID in(1,3,4,6,16):F['name'].setName('BPJua-Regular' if r.nameID==6 else 'BP Jua',r.nameID,r.platformID,r.platEncID,r.langID)
F.save('/tmp/cf/jua/BPJua.ttf');F=TTFont('/tmp/cf/jua/BPJua.ttf');cm=F.getBestCmap()
used=set(map(ord,USED));ha=[c for c in cm if 0xAC00<=c<=0xD7A3];base=[c for c in cm if c<0xAC00 or c>0xD7A3]
A=sorted(set(base)|(used&set(ha)));B=sorted(set(ha)-used)
def mk(cs,out):
    o=subset.Options();o.flavor='woff2';o.layout_features=['*'];o.drop_tables+=['DSIG'];o.hinting=False;o.name_IDs=['*'];o.notdef_outline=True
    f=subset.load_font('/tmp/cf/jua/BPJua.ttf',o);s=subset.Subsetter(o);s.populate(unicodes=cs);s.subset(f);subset.save_font(f,out,o);print(out,len(cs),os.path.getsize(out))
mk(A,OUT+'jua-a.woff2');mk(B,OUT+'jua-b.woff2')
def rng(cs):
    r=[];i=0
    while i<len(cs):
        j=i
        while j+1<len(cs) and cs[j+1]==cs[j]+1:j+=1
        r.append('U+%X'%cs[i] if i==j else 'U+%X-%X'%(cs[i],cs[j]));i=j+1
    return ','.join(r)
V=sys.argv[1] if len(sys.argv)>1 else '1'
T='@font-face{font-family:"Jua";font-style:normal;font-weight:100 900;font-display:swap;src:url(jua-%s.woff2?v=%s) format("woff2");unicode-range:%s}\n'
open(OUT+'jua.css','w').write('/* 배민 주아체(BM JUA)를 게임에 맞게 다듬은 것 · SIL Open Font License 1.1 · 전문 font/OFL.txt · 만드는 법: out/tools/mkfont.py */\n'+'/* 자주 쓰는 글자(jua-a)는 각 html 안에 적혀 있고, 여기는 어쩌다 쓰는 글자(jua-b)만 */\n'+T%('b',V,rng(B)))
print('css',os.path.getsize(OUT+'jua.css'),'없는 글자',[c for c in USED if ord(c) not in cm])
