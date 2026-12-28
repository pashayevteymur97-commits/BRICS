import fitz,collections,pickle
doc=fitz.open('/mnt/user-data/uploads/db397402-plan_claude.pdf')
O={}
for n in range(4):
    p=doc[n]; print('page',n+1,p.rect)
    c=collections.Counter(); L=[]
    for g in p.get_drawings():
        r=g['rect']
        if r.x1>1000 or r.y1>585 or r.y0<85: continue
        f=g.get('fill'); 
        if f:
            f=tuple(round(x,2) for x in f); c[(g['layer'],f,g.get('fill_opacity'))]+=1; L.append((g['layer'],f,g['items'],tuple(r),g['type'],g.get('color')))
    for k,v in c.most_common(): print(v,k)
    O[n+1]=L
pickle.dump(O,open('f.pkl','wb'))
