import pickle,re,cairosvg
from shapely.geometry import Polygon,box
from shapely.ops import unary_union
O=pickle.load(open('f.pkl','rb'))
def polys(L):
    P=[]
    for lay,f,items,r,t,col in L:
        if lay=='06_остекление' or lay=='ШТРИХ': continue
        rings=[];cur=[]
        for it in items:
            if it[0]=='l':
                a,b=it[1],it[2]
                if not cur or abs(cur[-1][0]-a.x)+abs(cur[-1][1]-a.y)>.02:
                    if len(cur)>2: rings.append(cur)
                    cur=[(a.x,a.y)]
                cur.append((b.x,b.y))
            elif it[0]=='re': q=it[1]; rings.append([(q.x0,q.y0),(q.x1,q.y0),(q.x1,q.y1),(q.x0,q.y1)])
            elif it[0]=='qu': q=it[1]; rings.append([(p.x,p.y) for p in(q.ul,q.ur,q.lr,q.ll)])
            else: print('?',it[0])
        if len(cur)>2: rings.append(cur)
        P+= [Polygon(x).buffer(0) for x in rings]
    return P
mk=lambda P:unary_union([p.buffer(.15,join_style=2) for p in P]).buffer(-.15,join_style=2)
clean=lambda g,e=.45:g.buffer(-e,join_style=2).buffer(e,join_style=2)
S={k:mk(polys(O[k])) for k in O}
s=open('old.svg').read()
d=re.search(r'<path fill-rule="evenodd"[^>]*? d="([^"]*)"',s).group(1)
R=[[tuple(map(float,q)) for q in re.findall(r'([\d.]+) ([\d.]+)',x)] for x in d.split('M')[1:]]
F=None
for r in R: p=Polygon(r).buffer(0); F=p if F is None else F.symmetric_difference(p)
S['F']=F
for k,g in S.items(): print(k,round(g.area),[round(x,1) for x in g.bounds])
def path(g):
    G=getattr(g,'geoms',[g]); f=lambda c:'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in list(c.coords)[:-1])+'Z'
    return ''.join(f(p.exterior)+''.join(f(h) for h in p.interiors) for p in G if p.geom_type=='Polygon' and p.area>.5)
E,K,N,F=S[1],S[2],S[4],S['F']
dem=clean(E.difference(K)); new=clean(F.difference(K.intersection(E)))
print('E-K',round(dem.area),'F-K',round(new.area),'K-F',round(clean(K.difference(F)).area),'K-E',round(clean(K.difference(E)).area),'F-N',round(clean(F.difference(N)).area),'N-F',round(clean(N.difference(F)).area))
def pic(layers,fn): cairosvg.svg2png(bytestring=(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="140 84 734 520"><rect x="140" y="84" width="734" height="520" fill="#111"/>'+''.join(f'<path fill-rule="evenodd" d="{path(g)}" fill="{c}" fill-opacity="{o}"/>' for g,c,o in layers)+'</svg>').encode(),write_to=fn,output_width=1000)
if __name__=='__main__':
    pic([(E,'#ddd',1)],'1.png'); pic([(K,'#ddd',1),(dem,'#f44',1)],'2.png'); pic([(F,'#ddd',1),(new,'#46f',1)],'3.png'); pic([(clean(K.difference(F)),'#f0f',1),(clean(K.difference(E)),'#ff0',1),(clean(F.difference(N)),'#0ff',.7),(clean(N.difference(F)),'#0f0',.7)],'4.png')
    import subprocess; subprocess.run('montage 1.png 2.png 3.png 4.png -tile 2x -geometry +4+4 m.png',shell=True)
