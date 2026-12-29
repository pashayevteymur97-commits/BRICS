from anim import *
import os
OUT=sys.argv[2] if len(sys.argv)>2 else 'plan.svg'
H=15;N=8;SEP=300;FR=62;UP=140
VX,VY,VW,VH=-424,-478,806,646
sh2=shell.intersection(S2.buffer(1))
# exact faces that look towards the viewer, far ones first, front faces lighter than side faces
def faces(g):
    Q=[]
    for p in parts(PR(g)):
        for r in (p.exterior,*p.interiors):
            c=list(r.coords); sgn=1 if r.is_ccw else -1
            hole=r is not p.exterior
            for a,b in zip(c,c[1:]):
                nx,ny=(b[1]-a[1])*sgn,-(b[0]-a[0])*sgn
                if hole: nx,ny=-nx,-ny
                if ny>1e-3: Q.append(((a[1]+b[1])/2,abs(nx)>1.2*ny,f'M{f1(a[0])} {f1(a[1])}L{f1(b[0])} {f1(b[1])}V{f1(b[1]-H)}L{f1(a[0])} {f1(a[1]-H)}Z'))
    Q.sort(); return ''.join(d for _,s,d in Q if not s),''.join(d for _,s,d in Q if s)
gl=chain(glass,0)
def quads(L,h): return ''.join(f'M{f1(a[0])} {f1(a[1])}L{f1(b[0])} {f1(b[1])}v-{h}L{f1(a[0])} {f1(a[1]-h)}Z' for c in prs(L) for a,b in zip(c,c[1:]) if math.dist(a,b)>5)
T=23.;t0=5.2;t1=9.2;t2=13.8;off=21.4
E1='cubic-bezier(.45,.05,.3,1)';css=[];cnt=[0,0]
def an(prop,p,ease=E1):
    nm=f'plan-{cnt[0]}';cnt[0]+=1
    if p[0][0]>0:p=[(0,p[0][1])]+p
    if p[-1][0]<T:p=p+[(T,p[-1][1])]
    css.append(f'@keyframes {nm}{{'+''.join(f'{t/T*100:.2f}%{{{prop}:{v}}}' for t,v in p)+'}');return f'{nm} {T:g}s {ease} infinite'
def cl(*a,x=''):
    c=f'plan-e{cnt[1]}';cnt[1]+=1;css.append(f'.{c}{{{x}animation:{",".join(a)}}}');return c
op=lambda *p:an('opacity',list(p))
vis=lambda a,b=None:op((a,0),(b or a+.8,1),(off,1),(off+.9,0))
draw=lambda a,b,*r:cl(an('stroke-dashoffset',[(a,1.005),(b,0)]),*r,x='stroke-dasharray:1 1.01;')
mt=lambda p:'matrix('+','.join(f'{v:.4f}' for v in p)+')'
FLAT=(1,0,0,1,-CX,-CY);AXO=(*MA,e,f)
ti0,ti1=3.2,4.7
tilt=cl(an('transform',[(ti0,mt(FLAT)),(ti1,mt(AXO)),(T-.01,mt(AXO)),(T,mt(FLAT))]))
L0,L1=t1+.7,t1+2.5
f1g=cl(an('transform',[(ti0,'translate(-20px,-156px)'),(ti1,f'translate(0px,-{UP}px)'),(L0,f'translate(0px,-{UP}px)'),(L1,'translate(0px,0px)'),(T-.01,'translate(0px,0px)'),(T,'translate(-20px,-156px)')]))
f2g=cl(an('transform',[(L0,f'translate(0px,-{UP+FR}px)'),(L1,f'translate(0px,-{SEP}px)')]))
defs=[];b=[]
def rise(idn,d,a,z,front,sides,top_anim,flat=False):
    """stacked outlines grow into walls, then the exact shaded faces take over"""
    lay=[]
    for i in range(1,N):
        c=cl(an('transform',[(a,'translate(0,0)'),(z,f'translate(0,{-i*H/N:.2f}px)')]),op((a,0),(a+.15,1),(z,1),(z+.25,0)))
        lay.append(f'<g class="{c}" opacity="0"><use href="#{idn}"/></g>')
    fr,sd=front
    ex=cl(op((z-.05,0),(z+.2,1),(off,1),(off+.9,0)))
    s1=''.join(lay)+f'<g class="{ex}"><path fill="#625F58" d="{sd}"/><path fill="#85817A" d="{fr}"/></g>'
    return s1
fe='fill-rule="evenodd"'
pshell=path(shell)
defs.append(f'<path id="plan-w1" {fe} fill="#77736B" stroke="#77736B" stroke-width="1.4" d="{path(PR(shell))}"/>')
for i,g in(('plan-w2',n1),('plan-w3',sh2),('plan-w4',n2)): defs.append(f'<path id="{i}" {fe} fill="#77736B" stroke="#77736B" stroke-width="1.4" d="{path(PR(g))}"/>')
lift=lambda a,z:an('transform',[(a,'translate(0,0)'),(z,f'translate(0,{-H}px)')])
def top(g,a,z,col,fade):
    return f'<g transform="translate(0 {-H})" class="{cl(lift(a,z),fade)}"><path class="{cl(*col)}" {fe} fill="{IV}" d="{path(PR(g))}"/></g>' if col else f'<g transform="translate(0 {-H})" class="{cl(lift(a,z),fade)}"><path {fe} fill="{IV}" d="{path(PR(g))}"/></g>'
bronze=lambda:[an('fill',[(t2-.3,BR),(t2+.9,IV)])]
s1=path(PR(S1));s2=path(PR(S2))
glp=pth(gl)
# ---- lower floor
R1a,R1b=ti1-.1,ti1+.6          # shell walls rise
A1,B1=L1-.7,L1+.4              # new walls of the lower floor
A2,B2=L1-.1,L1+1.0             # walls of the upper floor
low=[f'<path class="{cl(vis(ti1-.4))}" d="{s1}" fill="{IV}" fill-opacity=".05" stroke="{IV}" stroke-opacity=".4" stroke-width=".7"/>',
 # flat plan that tips over
 f'<g class="{tilt}" transform="{mt(AXO)}"><path class="{draw(0,2.2,op((2.3,1),(2.8,0)))}" opacity="0" pathLength="1" stroke="{IV}" stroke-width=".8" d="{pshell}"/><path class="{cl(op((1.5,0),(2.6,1),(ti1+.5,1),(ti1+.6,0)))}" opacity="0" {fe} fill="{IV}" d="{pshell}"/><path class="{draw(.8,2.4,op((off,1),(off+.9,0)))}" pathLength="1" stroke="{BR}" stroke-width="1" d="{glp}"/></g>',
 f'<path class="{draw(t2,t2+3,op((off,1),(off+.9,0)))}" pathLength="1" stroke="{IV}" stroke-width=".55" stroke-opacity=".75" d="{F1}"/>',
 rise('plan-w1',None,R1a,R1b,faces(shell),None,None),
 rise('plan-w2',None,A1,B1,faces(n1),None,None),
 top(shell,R1a,R1b,None,op((ti1-.15,0),(ti1,1),(off,1),(off+.9,0))),
 top(n1,A1,B1,bronze(),op((A1,0),(A1+.3,1),(off,1),(off+.9,0))),
 f'<path class="{cl(vis(R1b-.2))}" fill="{BR}" fill-opacity=".1" stroke="{BR}" stroke-width=".6" stroke-opacity=".8" d="{quads(gl,H)}"/>']
C=[pr(*c) for c in cols]
colp=''.join(f'M{f1(x)} {f1(y)}v-{FR}' for x,y in C)
low.append(f'<path class="{draw(t0,t0+1.1,op((L0,1),(L0+.3,0)))}" opacity="0" pathLength="1" stroke="{BR}" stroke-width="2.2" d="{colp}"/>')
st=cl(an('transform',[(L0,f'scaleY({FR/SEP:.3f})'),(L1,'scaleY(1)')]),op((L0,0),(L0+.3,.8),(off,.8),(off+.9,0)))
low.append(''.join(f'<g transform="translate({f1(x)} {f1(y)})"><path class="{st}" opacity=".8" stroke="{BR}" stroke-width=".7" stroke-dasharray="2.5 4" d="M0 0V-{SEP}"/></g>' for x,y in C))
# spiral stair between the floors
cx,cy,r=443.1,295.2,26.6;tn=2.75;K_=120
hp=lambda t,rr:(lambda p:(p[0],p[1]-t*SEP))(pr(cx+rr*math.cos(2*math.pi*tn*t+2.4),cy+rr*math.sin(2*math.pi*tn*t+2.4)))
hel='M'+'L'.join(f'{f1(x)} {f1(y)}' for x,y in(hp(i/K_,r) for i in range(K_+1)))
px,py=pr(cx,cy)
tr=''.join('M'+f'{f1(px)} {f1(py-i/40*SEP)}'+'L'+'{} {}'.format(*map(f1,hp(i/40,r))) for i in range(41))
low.append(f'<g stroke="{BR}"><path class="{draw(t2+.2,t2+2.2,op((off,1),(off+.9,0)))}" pathLength="1" stroke-width="1.8" d="{hel}"/><path class="{cl(vis(t2+1.2,t2+2.4))}" stroke-width=".6" stroke-opacity=".7" d="{tr}M{f1(px)} {f1(py)}v-{SEP}"/></g>')
def num(NP,a):
    d=nums(NP,19);return f'<g class="{cl(vis(a))}"><path stroke="{BG}" stroke-width="5" d="{d}"/><path fill="{BR}" d="{d}"/></g>'
low.append(num(NP1,t2+2.4))
# ---- upper floor
bm=pth(chain(prs(main)));bs=pth(chain(prs(beams)))
S_=t1
up=[f'<path class="{draw(t0+.9,t0+2.6,op((S_+.3,1),(S_+1,0)))}" opacity="0" pathLength="1" stroke="{BR}" stroke-width="1.1" d="{bm}"/>',
 f'<path class="{draw(t0+1.9,t0+3.4,op((S_+.3,1),(S_+1,0)))}" opacity="0" pathLength="1" stroke="{BR}" stroke-width=".6" stroke-opacity=".8" d="{bs}"/>',
 f'<g class="{cl(vis(S_,S_+.8))}"><path fill="#3a3835" d="{faces(S2)[0]}" transform="translate(0 {H*.0})" opacity="0"/><path fill="#1b1b1a" stroke="{IV}" stroke-opacity=".45" stroke-width=".8" d="{s2}"/></g>',
 f'<path class="{draw(t2+.5,t2+3.4,op((off,1),(off+.9,0)))}" pathLength="1" stroke="{IV}" stroke-width=".55" stroke-opacity=".75" d="{F2}"/>',
 rise('plan-w3',None,A2,B2,faces(sh2),None,None),rise('plan-w4',None,A2+.2,B2+.2,faces(n2),None,None),
 top(sh2,A2,B2,None,op((A2,0),(A2+.3,1),(off,1),(off+.9,0))),top(n2,A2+.2,B2+.2,bronze(),op((A2+.2,0),(A2+.5,1),(off,1),(off+.9,0))),
 f'<path class="{cl(vis(B2))}" fill="{BR}" fill-opacity=".1" stroke="{BR}" stroke-width=".6" stroke-opacity=".9" d="{quads([[VOID[1],VOID[2],(711,455.5)],[(714,456),VOID[3]]],11)}"/>',num(NP2,t2+2.8)]
M=[0,t0,t1,t2,off]
for i in range(4):
    a,zz=M[i],M[i+1]
    css.append(f'.plan-stage-{i+1}{{animation:{op((a,.4),(a+.3,1),(zz,1),(zz+.3,.4)) if i<3 else op((a,.4),(a+.3,1),(off+.5,1),(off+1.2,.4))}}}')
    nm=f'plan-{cnt[0]}';cnt[0]+=1;p=lambda t:f'{t/T*100:.2f}%'
    css.append(f'@keyframes {nm}{{0%,{p(a)}{{transform:scaleX(0)}}{p(zz)},{p(off+.5)}{{transform:scaleX(1);opacity:1}}{p(off+1.3)},to{{transform:scaleX(1);opacity:0}}}}.plan-stage-{i+1} i{{animation:{nm} {T:g}s linear infinite}}')
style='<style>\n@media (prefers-reduced-motion:reduce){.plan-stages{display:none}}\n@media (prefers-reduced-motion:no-preference){\n'+'\n'.join(css)+'\n}\n.plan-paused *{animation-play-state:paused!important}\n</style>'
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{VX} {VY} {VW} {VH}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{style}\n<defs>{"".join(defs)}</defs>\n<g class="{f1g}">'+'\n'.join(low)+f'</g>\n<g class="{f2g}" transform="translate(0 -{SEP})">'+'\n'.join(up)+'</g></svg>'
os.makedirs(os.path.dirname(OUT) or '.',exist_ok=True);open(OUT,'w').write(svg);print(len(svg)//1024,'KB',VW,VH)
