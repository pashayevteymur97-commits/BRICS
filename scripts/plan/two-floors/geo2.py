from og import *
import cairosvg
from shapely.geometry import MultiPolygon
def parts(g): return [p for p in (g.geoms if hasattr(g,'geoms') else [g]) if p.geom_type=='Polygon']
def grayU(n):
    P=[]
    for g in dr(n):
        if g[1]=='fs' and g[3] and abs(g[3][0]-.78)<.02:
            pts=[]
            for s in segs(g[5]): pts+=s
            try:
                p=Polygon(pts).buffer(0)
                if p.area>.05:P.append(p)
            except Exception: pass
    return unary_union(P)
def blk(n): return [p for p in polys(lines(n,lambda g:g[4]==.84 and g[2]==(0,0,0) and g[0]=='0')) if p.area>14]
clean=lambda g,e=.35,a=4:unary_union([p for p in parts(unary_union(g).buffer(e,join_style=2).buffer(-2*e,join_style=2).buffer(e,join_style=2)) if p.area>a])
shell=clean([*blk(3),grayU(3)])
def new(n,exist,colors,wmax=5):
    L=lines(n,lambda g:g[4]==.84 and g[2] in colors and g[0]in('Освещение','metal','0'))
    B=[list(p.exterior.coords) for p in parts(exist)]
    F=[]
    for p in polys(L+B):
        r=p.representative_point()
        if exist.contains(r): continue
        if 2*p.area/p.length<wmax and p.area>1.2: F.append(p)
    return clean(F,.3,2).difference(exist.buffer(.05))
if __name__=='__main__':
    n1=new(6,shell,[(0,0,1)]);n2=new(7,shell,[(0,0,1)])
    print(shell.area,n1.area,n2.area,len(parts(n1)),len(parts(n2)))
    pickle.dump((shell,n1,n2),open('g.pkl','wb'))
    def path(g):return ''.join('M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in r.coords)+'Z' for p in parts(g) for r in(p.exterior,*p.interiors))
    for k,(n) in enumerate((n1,n2)):
        raw=lines(6+k,lambda g:g[4]==.84 and g[2]==(0,0,1))
        s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="135 15 750 545"><rect x="135" y="15" width="750" height="545" fill="#111"/><path fill-rule="evenodd" fill="#F1EEE8" d="{path(shell)}"/><path fill-rule="evenodd" fill="#C4A273" d="{path(n)}"/><path stroke="red" stroke-width=".5" fill="none" d="'+''.join('M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in q) for q in raw)+'"/></svg>'
        cairosvg.svg2png(bytestring=s.encode(),write_to=f'w{k+1}.png',output_width=1300)
