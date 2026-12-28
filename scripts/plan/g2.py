from geo import *
longw=box(655,255.6,664.8,435.2)
raw=clean(F.difference(E.difference(longw)))
sel=[p for p in getattr(raw,'geoms',[raw]) if p.centroid.y>142 and 160<p.centroid.x<853 and p.area>4]
new=unary_union(sel); kept=clean(F.difference(new),.05)
tiny=[p for p in getattr(kept,'geoms',[kept]) if p.area<12]; print('tiny',[(round(p.area,1),[round(v) for v in p.bounds]) for p in tiny])
new=unary_union([new]+[p.buffer(.02,join_style=2) for p in tiny]); kept=clean(F.difference(new),.05)
d0=clean(E.difference(kept)); dem=unary_union([p for p in getattr(d0,'geoms',[d0]) if p.area>4 and 160<p.centroid.x<853 and p.centroid.y>142])
if __name__=='__main__':
    print('new',round(new.area),'kept',round(kept.area),'dem',round(dem.area),'check',round(kept.union(new).symmetric_difference(F).area,1))
    svg=open('old.svg').read()
    wl=[m for m in re.findall(r'<path [^>]*>',svg) if 'stroke="#F1EEE8" stroke-width=".8"' in m][0]
    dd=re.search(r' d="([^"]*)"',wl).group(1); subs=['M'+x for x in dd.split('M')[1:]]
    print(len(subs)); 
    import collections
    bb=[]
    for x in subs:
        n=list(map(float,re.findall(r'-?[\d.]+',x)))
        bb.append((min(n[::2]),min(n[1::2]),max(n[::2]),max(n[1::2])) if 'H' not in x and 'V' not in x else ('HV',x[:60]))
    for b in sorted(set(bb),key=str): print(b)
    pic([(kept,'#ddd',1),(dem,'#c33',1)],'1.png'); pic([(kept,'#ddd',1),(new,'#C4A273',1)],'2.png')
    subprocess=__import__('subprocess'); subprocess.run('montage 1.png 2.png -tile 1x -geometry +4+4 m.png',shell=True)
