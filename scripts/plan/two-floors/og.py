import pymupdf as fitz,pickle
from shapely.geometry import Polygon,LineString,Point,box
from shapely.ops import unary_union,polygonize
d=fitz.open('drawing.pdf')
q=lambda x:tuple(round(v,2) for v in x) if x else None
IN=lambda r:not(r.x0>885 or r.y0>565 or r.x1<130)
D={}
def dr(n):
    if n not in D: D[n]=[(g.get('layer'),g['type'],q(g.get('color')),q(g.get('fill')),round(g.get('width')or 0,2),g['items'],g['rect']) for g in d[n-1].get_drawings() if IN(g['rect'])]
    return D[n]
def segs(items):
    S=[]
    for it in items:
        if it[0]=='l': S.append([(it[1].x,it[1].y),(it[2].x,it[2].y)])
        elif it[0]=='c':
            p=it[1:5];S.append([(sum(a*p[j].x for j,a in enumerate(w)),sum(a*p[j].y for j,a in enumerate(w))) for t in(0,.25,.5,.75,1) for w in[((1-t)**3,3*t*(1-t)**2,3*t*t*(1-t),t**3)]])
        elif it[0]=='re': r=it[1];S.append([(r.x0,r.y0),(r.x1,r.y0),(r.x1,r.y1),(r.x0,r.y1),(r.x0,r.y0)])
        elif it[0]=='qu': r=it[1];S.append([(p.x,p.y) for p in(r.ul,r.ur,r.lr,r.ll,r.ul)])
    return S
def lines(n,f): return [s for g in dr(n) if f(g) for s in segs(g[5])]
def polys(L,snap=.0):
    U=unary_union([LineString(s).buffer(0) if 0 else LineString([(round(x,1),round(y,1)) for x,y in s]) for s in L if len(s)>1])
    return list(polygonize(U))
if __name__=='__main__':
    for n in(3,6,7,10,11):
        gray=[];
        for g in dr(n):
            if g[1]=='fs' and g[3] and abs(g[3][0]-.78)<.02:
                for s in segs(g[5]):
                    pass
        blk=lines(n,lambda g:g[4]==.84 and g[2]==(0,0,0) and g[0]=='0')
        P=polys(blk)
        print(n,'black polys',len(P),sorted([(round(p.area),[round(v) for v in p.bounds]) for p in P],reverse=True)[:40])
    for n in(6,7):
        blu=lines(n,lambda g:g[4]==.84 and g[2]==(0,0,1))
        P=polys(blu);print(n,'blue polys',len(P),sorted([(round(p.area),[round(v) for v in p.bounds]) for p in P],reverse=True)[:45])
    for g in dr(4):
        if g[0]=='metal' and g[2]==(0,0,1): print('beam',[tuple(round(v,1) for v in p) for p in segs(g[5])[0]])
    print('L7',[[tuple(round(v,1) for v in p) for p in s] for s in lines(7,lambda g:g[0]=='Освещение' and g[4]==.12 and g[2]in((0,0,1),(0,1,1)))])
