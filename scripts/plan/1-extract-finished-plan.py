import pymupdf as fitz, pickle
d=fitz.open('/mnt/user-data/uploads/bd125a8f-plan_claude.pdf'); p=d[0]; out=[]
for i,g in enumerate(p.get_drawings()):
    r=g['rect']
    if r.x0>870 or r.y0>600 or r.width>900: continue
    s='';cur=None
    for it in g['items']:
        k=it[0]
        if k=='l':
            a,b=it[1],it[2]
            if cur!=(a.x,a.y): s+=f'M{a.x:.2f} {a.y:.2f}'
            s+=f'L{b.x:.2f} {b.y:.2f}'; cur=(b.x,b.y)
        elif k=='c':
            a,b,c,e=it[1:5]
            if cur!=(a.x,a.y): s+=f'M{a.x:.2f} {a.y:.2f}'
            s+=f'C{b.x:.2f} {b.y:.2f} {c.x:.2f} {c.y:.2f} {e.x:.2f} {e.y:.2f}'; cur=(e.x,e.y)
        elif k=='re': q=it[1]; s+=f'M{q.x0:.2f} {q.y0:.2f}H{q.x1:.2f}V{q.y1:.2f}H{q.x0:.2f}Z'; cur=None
        elif k=='qu': q=it[1]; s+=''.join(('M' if j==0 else 'L')+f'{t.x:.2f} {t.y:.2f}' for j,t in enumerate((q.ul,q.ur,q.lr,q.ll)))+'Z'; cur=None
    c=lambda c: None if c is None else tuple(round(x,2) for x in c)
    out.append(dict(i=i,layer=g.get('layer'),type=g['type'],col=c(g.get('color')),fill=c(g.get('fill')),w=g.get('width') or 0,r=(r.x0,r.y0,r.x1,r.y1),d=s,close=g.get('closePath'),eo=g.get('even_odd'),n=len(g['items'])))
pickle.dump(out,open('d.pkl','wb')); print(len(out))
