import contextlib,io
with contextlib.redirect_stdout(io.StringIO()):
    from g2 import *
from shapely.geometry import LineString,Point
import os,subprocess
OUT='/home/claude/brics/public/images/projects/qraf-116/plan.svg'
src='old.svg'
if not os.path.exists(src): open(src,'w').write(open(OUT).read())
svg=open(src).read(); P=re.findall(r'<path [^>]*>',svg); D=lambda p:re.search(r' d="([^"]*)"',p).group(1)
furn,hang=[D(p) for p in P[:2]]
wl=D([p for p in P if 'stroke="#F1EEE8" stroke-width=".8"' in p][0]); win=D([p for p in P if 'stroke="#C4A273"' in p][0]); num=D(P[-1])
early=late=''
for x in wl.split('M')[1:]:
    q=[tuple(map(float,a)) for a in re.findall(r'(-?[\d.]+) (-?[\d.]+)',x)]
    if len(q)<2: print('skip',x[:40]); continue
    if LineString(q+([q[0]] if 'Z' in x else [])).within(F.buffer(.7)): continue
    b=LineString(q).bounds
    if b[3]<113 or (b[0]>721 and b[2]<737.5 and b[1]>520): early+='M'+x
    else: late+='M'+x
T=21.4; IV,BR,RE='#F1EEE8','#C4A273','#C0553A'
S=dict(dem=5.,new=7.6,aft=11.6,off=19.6)
ease='cubic-bezier(.45,.05,.3,1)'; css=[]; n=0
def an(prop,pts):
    """pts: (time, value) pairs; a value holds until the next pair with another value, moves are eased"""
    global n
    nm=f'plan-{n}'; n+=1; out=[]
    pts=[(0,pts[0][1])]+pts if pts[0][0]>0 else pts
    if pts[-1][0]<T: pts=pts+[(T,pts[-1][1])]
    for t,v in pts: out.append(f'{t/T*100:.2f}%{{{prop}:{v}}}')
    css.append(f'@keyframes {nm}{{{"".join(out)}}}'); return f'{nm} {T:g}s {ease} infinite'
k=0
def el(d,attrs,anims,line=False,base=''):
    global k; c=f'plan-e{k}'; k+=1
    css.append(f'.{c}{{{"stroke-dasharray:1 1.01;" if line else ""}animation:{",".join(anims)}}}')
    return f'<path class="{c}"{" pathLength=\"1\"" if line else ""} {attrs} d="{d}"/>'
draw=lambda a,b:[(a,1.005),(b,0)]
erase=[(S['off'],0),(S['off']+1.6,1.005)]
dash=lambda a,b:an('stroke-dashoffset',draw(a,b)+erase)
op=lambda *p:an('opacity',list(p))
o=S['off']
before=kept.union(dem.buffer(.02,join_style=2)); bd,kd,dd,nd,fd=map(path,(clean(before,.05),kept,dem,new,F))
body=[
 f'<g stroke="{IV}" stroke-width=".5" stroke-opacity=".6">'+el(furn,'',[dash(S['aft'],S['aft']+2.6)],1)+el(hang,'stroke-width=".4"',[dash(S['aft']+.4,S['aft']+3)],1)+'</g>',
 # removed walls: ivory, turn terracotta, go
 el(dd,f'fill-rule="evenodd" fill="{IV}" stroke="{IV}" stroke-width=".3" opacity="0"',[op((1.5,0),(2.6,1),(S['dem']+1.6,1),(S['dem']+2.4,0)),an('fill',[(S['dem'],IV),(S['dem']+.6,RE)]),an('stroke',[(S['dem'],IV),(S['dem']+.6,RE)])]),
 # walls that stay
 el(kd,f'fill-rule="evenodd" fill="{IV}" stroke="{IV}" stroke-width=".3"',[op((1.5,0),(2.6,1),(o-.2,1),(o+.9,0))]),
 # one clean shape without seams for the existing plan
 el(bd,f'fill-rule="evenodd" fill="{IV}" stroke="{IV}" stroke-width=".3" opacity="0"',[op((1.5,0),(2.6,1),(S['dem']-.02,1),(S['dem']+.02,0))]),
 # new walls: bronze, then ivory
 el(nd,f'fill-rule="evenodd" fill="{IV}" stroke="{IV}" stroke-width=".3"',[op((S['new']+1.3,0),(S['new']+2.2,1),(o-.2,1),(o+.9,0)),an('fill',[(S['aft']-.4,BR),(S['aft']+.8,IV)]),an('stroke',[(S['aft']-.4,BR),(S['aft']+.8,IV)])]),
 # one clean shape without seams for the finished plan
 el(fd,f'fill-rule="evenodd" fill="{IV}"',[op((S['aft']+.8,0),(S['aft']+1.4,1),(o-.2,1),(o+.9,0))]),
 # outlines that only show while drawing or erasing
 el(bd,f'stroke="{IV}" stroke-width=".6" opacity="0"',[an('stroke-dashoffset',draw(0,2.2)),op((0,1),(2.5,1),(2.9,0))],1),
 el(nd,f'stroke="{BR}" stroke-width=".8" opacity="0"',[an('stroke-dashoffset',draw(S['new'],S['new']+1.8)),op((S['new']-.05,0),(S['new'],1),(S['new']+2.2,1),(S['new']+2.6,0))],1),
 el(fd,f'stroke="{IV}" stroke-width=".6" opacity="0"',[an('stroke-dashoffset',erase),op((o-.3,0),(o,1),(T-.1,1),(T,0))],1),
 el(early,f'stroke="{IV}" stroke-width=".8"',[dash(0,1.6)],1),
 el(late,f'stroke="{IV}" stroke-width=".8"',[dash(S['aft'],S['aft']+1.8)],1),
 el(win,f'stroke="{BR}" stroke-width=".8"',[dash(.8,2.6)],1),
 el(num,f'fill="{BR}"',[op((S['aft']+2,0),(S['aft']+3,1),(o-.2,1),(o+.6,0))])]
# the four stage labels under the drawing (HTML in PlanDrawing.tsx)
b=[0,S['dem'],S['new'],S['aft'],o]
for i in range(4):
    a,z=b[i],b[i+1]
    css.append(f'.plan-stage-{i+1}{{animation:{op((a,.4),(a+.3,1),(z,1),(z+.3,.4)) if i<3 else op((a,.4),(a+.3,1),(o+.8,1),(o+1.5,.4))}}}')
    nm=f'plan-{n}'; n+=1
    p=lambda t:f'{t/T*100:.2f}%'
    css.append(f'@keyframes {nm}{{0%,{p(a)}{{transform:scaleX(0)}}{p(z)},{p(o+.6)}{{transform:scaleX(1);opacity:1}}{p(o+1.5)},to{{transform:scaleX(1);opacity:0}}}}.plan-stage-{i+1} i{{animation:{nm} {T:g}s linear infinite}}')
style='<style>\n@media (prefers-reduced-motion:reduce){.plan-stages{display:none}}\n@media (prefers-reduced-motion:no-preference){\n'+'\n'.join(css)+'\n}\n.plan-paused *{animation-play-state:paused!important}\n</style>'
s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="140 84 734 520" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{style}\n'+'\n'.join(body)+'</svg>'
open(OUT,'w').write(s); print(len(s)//1024,'KB','early',early.count('M'),'late',late.count('M'))
cairosvg.svg2png(bytestring=re.sub(r'<style>.*?</style>','<rect x="140" y="84" width="734" height="520" fill="#111"/>',re.sub(r' (class|pathLength)="[^"]*"','',s),flags=re.S).encode(),write_to='final.png',output_width=1300)
