import sys,re,math,collections
from geo2 import *
from shapely.affinity import affine_transform
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
shell,n1,n2=pickle.load(open('g.pkl','rb'))
IV,BR,BG='#F1EEE8','#C4A273','#121212'; SIDE,BSIDE='#77736B','#7D6748'
# ---- small repairs
k=box(612,85,760,130); shell=clean([shell.difference(k),clean([shell.intersection(k)],5,1),Polygon([(624,94),(757,107),(755,117),(624,101)])],1.4)
shell=unary_union([p for p in parts(shell) if p.area>30])
def band(n,b):
    L=[s for s in lines(n,lambda g:g[4]==.84 and g[2]==(0,0,1)) if all(b.contains(Point(p)) for p in s)]
    return unary_union([LineString(s) for s in L if len(s)==2 and math.dist(*s)>20]).convex_hull
kit=band(6,box(730,180,746,290)); off=band(7,box(705,300,735,465)); print('extra',kit.area,off.area)
n1=clean([n1,kit,box(152.8,224.4,274,226.6)],.2,2).difference(shell)
n2=clean([n2,off,box(226,46,227.6,141.5),box(226,160,227.6,286)],.2,2).difference(shell)
S2=Polygon([(226,24),(226,368),(327,368),(405.7,422.4),(836,469.8),(877,119),(757,106),(613.5,91),(613.5,244),(412,244),(412,24)])
S1=Polygon([(141,24),(141,384),(155,401.5),(219,477),(231.5,491),(256,494),(835,554.6),(877,119),(757,106),(613.5,91),(613.5,244),(412,244),(412,24)])
VOID=[(226,368),(327,368),(405.7,422.4),(836,469.8)]
# ---- furniture
KK=(0,0,0)
base={tuple((round(x,1),round(y,1)) for x,y in s) for s in lines(3,lambda g:g[4]==.12 and g[2]==KK)}
def furn(n):
    C=[]
    for g in dr(n):
        if g[1]!='s' or g[3]: continue
        ok=(g[2]==KK and g[4]==.12 and g[0]in('0','Освещение')) or g[0]=='0_Pen_No__1'
        if not ok: continue
        s=[q for q in segs(g[5]) if tuple((round(x,1),round(y,1)) for x,y in q) not in base]
        if s: C.append(s)
    ds=[]
    for i,s in enumerate(C):
        P=[p for q in s for p in q];x0,x1=min(p[0] for p in P),max(p[0] for p in P);y0,y1=min(p[1] for p in P),max(p[1] for p in P)
        if .9<x1-x0<3.2 and abs((x1-x0)-(y1-y0))<.2 and sum(len(q)-1 for q in s)>=8: ds.append((i,(x0+x1)/2,(y0+y1)/2,(x1-x0)/2))
    near=lambda p:any(math.dist(p,(x,y))<r+.5 for _,x,y,r in ds)
    rm={q[0] for q in ds};tips=[]
    for i,s in enumerate(C):
        e=[s[0][0],s[-1][-1]]
        if len(s)<=4 and i not in rm and any(near(p) for p in e): rm.add(i);tips+=e
    for _ in range(3):
        for i,s in enumerate(C):
            if i in rm or len(s)>2: continue
            e=[s[0][0],s[-1][-1]]
            if abs(e[0][1]-e[1][1])<.05 and any(math.dist(a,t)<.3 for a in e for t in tips): rm.add(i);tips+=e
    print('furn',n,len(C),'dots',len(ds),'removed',len(rm))
    keep=lambda q:not (all(p[1]>515 and 600<p[0]<700 for p in q) and math.dist(q[0],q[-1])>45) and (n==10 or all(S2.buffer(2).contains(Point(p)) for p in q))
    return [q for i,s in enumerate(C) if i not in rm for q in s if keep(q)]
def chain(S,nd=1):
    seen=set();U=[]
    for s in S:
        t=[]
        for x,y in s:
            p=(round(x,nd),round(y,nd))
            if not t or p!=t[-1]: t.append(p)
        if len(t)<2: continue
        kk=min(tuple(t),tuple(t[::-1]))
        if kk in seen: continue
        seen.add(kk);U.append(t)
    E=collections.defaultdict(list)
    for n,t in enumerate(U): E[t[0]].append(n);E[t[-1]].append(n)
    used=set();out=[]
    for n in range(len(U)):
        if n in used: continue
        used.add(n);c=list(U[n])
        for _ in range(2):
            while True:
                m=[k for k in E[c[-1]] if k not in used]
                if not m: break
                j=m[0];used.add(j);t=U[j] if U[j][0]==c[-1] else U[j][::-1];c+=t[1:]
            c.reverse()
        out.append(c)
    return out
f1=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.') if round(v,1) else '0'
def pth(C):
    o=''
    for c in C:
        t=[c[0]]
        for a,b in zip(c[1:],c[2:]+[None]):
            if b and abs((a[0]-t[-1][0])*(b[1]-t[-1][1])-(a[1]-t[-1][1])*(b[0]-t[-1][0]))<.05 and min(t[-1][0],b[0])<=a[0]<=max(t[-1][0],b[0]) and min(t[-1][1],b[1])<=a[1]<=max(t[-1][1],b[1]): continue
            t.append(a)
        o+='M'+'L'.join(f'{f1(x)} {f1(y)}' for x,y in t)
    return o
# ---- projection: turn a little, then look from the front and above
TH=math.radians(float(sys.argv[1]) if len(sys.argv)>1 else -9);SQ=.60;CX,CY=509,289
ca,sa=math.cos(TH),math.sin(TH)
MA=(ca,sa*SQ,-sa,ca*SQ); e=-(MA[0]*CX+MA[2]*CY);f=-(MA[1]*CX+MA[3]*CY)
pr=lambda x,y,z=0:(MA[0]*x+MA[2]*y+e,MA[1]*x+MA[3]*y+f-z)
PR=lambda g:affine_transform(g,[MA[0],MA[2],MA[1],MA[3],e,f])
prs=lambda S:[[pr(*p) for p in s] for s in S]
def path(g): return ''.join('M'+'L'.join(f'{f1(x)} {f1(y)}' for x,y in list(r.coords)[:-1])+'Z' for p in parts(g) for r in (p.exterior,*p.interiors))
glass=chain(lines(3,lambda g:g[2]==(0,.65,.87)))+[[(612,522.3),(643,525.6),(674,528.9)]]
rail=[VOID]
beams=lines(4,lambda g:g[0]=='metal' and g[4]==.84 and g[2]in((0,0,1),(0,1,1)))
main=[s for s in lines(4,lambda g:g[0]=='metal' and g[4]==.84 and g[2]==(1,0,1))]
print('main beams',len(main))
cols=[(160,40),(163,233),(321,599),(461,700),(636,722),(797,741),(989,761),(1204,785),(166,490)]
cols=[(x/1300*750+135,y/1300*750+15) for x,y in cols]
F1,F2=pth(chain(prs(furn(10)))),pth(chain(prs(furn(11))))
ft=TTFont('../package/files/montserrat-latin-400-normal.woff2');gs=ft.getGlyphSet();cm=ft.getBestCmap();upm=ft['head'].unitsPerEm
def nums(P,z=17):
    o=''
    for n,(x,y) in P.items():
        X_,Y_=pr(x,y);s=z/upm;w=sum(gs[cm[ord(c)]].width for c in str(n))*s;cx=X_-w/2
        for c in str(n):
            pen=SVGPathPen(gs,ntos=f1);gs[cm[ord(c)]].draw(TransformPen(pen,(s,0,0,-s,cx,Y_+z*.35)));o+=pen.getCommands();cx+=gs[cm[ord(c)]].width*s
    return o
NP1={1:(318,408),2:(297,250),3:(252,322),4:(252,240),5:(252,170),6:(251,92),7:(368,170),8:(346,227),9:(346,263),10:(342,322),11:(590,345),12:(470,440),13:(700,165),14:(800,137)}
NP2={15:(560,330),16:(745,385),17:(296,232),18:(305,88)}
