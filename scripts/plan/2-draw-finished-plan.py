import pickle,re,math,sys,cairosvg
sys.path[:0]=['/home/claude/gen','/home/claude/card']
import contextlib,io
with contextlib.redirect_stdout(io.StringIO()): import card as cd
D=pickle.load(open('d.pkl','rb')); IV,BR='#F1EEE8','#C4A273'
K=(0,0,0)
thin=lambda g:g['type']=='s' and g['col']==K and round(g['w'],2)==.12 and g['layer']=='Освещение'
# label leaders: a 3 pt dot plus the lines that hang on it
dots=[];rm=set()
for g in D:
    w,h=g['r'][2]-g['r'][0],g['r'][3]-g['r'][1]
    if thin(g) and abs(w-h)<.1 and 2.6<w<3.6 and 'C' in g['d']: dots.append(((g['r'][0]+g['r'][2])/2,(g['r'][1]+g['r'][3])/2,w/2)); rm.add(g['i'])
num=lambda g:[tuple(map(float,q)) for q in re.findall(r'(-?[\d.]+) (-?[\d.]+)',g['d'])]
L=[(g,num(g)) for g in D if thin(g) and 'C' not in g['d'] and 'Z' not in g['d'] and 'H' not in g['d'] and len(num(g))<=4 and not g['close']]
tips=[]
for g,p in L:
    if any(abs(math.dist(q,(x,y))-r)<.25 for q in (p[0],p[-1]) for x,y,r in dots): rm.add(g['i']); tips+=[p[0],p[-1]]
for _ in range(3):
    for g,p in L:
        if g['i'] in rm: continue
        x0,y0,x1,y1=g['r']
        if min(x1-x0,y1-y0)<.05 and any(math.dist(q,t)<.15 for q in(p[0],p[-1]) for t in tips): rm.add(g['i']); tips+=[p[0],p[-1]]
print('leaders removed',len(rm),'dots',len(dots))
B=dict(wall=[],wline=[],win=[],door=[],furn=[],hang=[])
for g in D:
    if g['i'] in rm or g['layer'] in('PDF_Text','','PDF_Structural - Bearing','NOI-THAT-WC'): continue
    d=g['d']+('Z' if g['close'] else ''); l=g['layer']; f=g['fill']
    if f and l=='Освещение': B['wall'].append(d)
    elif l=='06_остекление': B['win'].append(d)
    elif l in('07_двери',): B['door'].append(d)
    elif l=='03_тон линия': B['win'].append(d)
    elif l=='11_стены' or (l=='Освещение' and g['w']>.5): B['wline'].append(d)
    elif g['col']==(.95,.44,.45) : continue                       # wall hatching
    elif g['col']==(.48,.69,.87): B['furn'].append(d)
    elif l=='0': B['hang'].append(d)
    else: B['furn'].append(d)
print({k:len(v) for k,v in B.items()})
P={'1':(431,497),'2':(372,297),'3':(690,356),'4':(778,362),'5':(770,474),'6':(616,337),'7':(320,455),'8':(238,497)}
P.update({'1':(440,500),'2':(330,330)})
nums=''
for n,(x,y) in P.items():
    z=15; w=cd.R.width(n,z,0); nums+=cd.R.path(n,x-w/2,y+z*.35,z)
def svg(bg=None):
    x,y,w,h=140,84,734,520
    j=lambda k:''.join(B[k])
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" fill="none" stroke-linecap="round" stroke-linejoin="round">{f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{bg}"/>' if bg else ''}
<g stroke="{IV}" stroke-width=".5" stroke-opacity=".5"><path d="{j('furn')}"/><path d="{j('hang')}" stroke-width=".4"/></g>
<path d="{j('wall')}" fill="{IV}" stroke="{IV}" stroke-width=".3"/>
<path d="{j('wline')}" stroke="{IV}" stroke-width=".8"/>
<path d="{j('win')}{j('door')}" stroke="{BR}" stroke-width=".8"/>
<path d="{nums}" fill="{BR}"/></svg>'''
s=re.sub(r'(\d+\.\d)\d',r'\1',svg()); s=re.sub(r'(\d)\.0(?=\D)',r'\1',s)
open('plan.svg','w').write(s); print(len(s)//1024,'KB'); cairosvg.svg2png(bytestring=svg('#111').encode(),write_to='plan.png',output_width=1900)
