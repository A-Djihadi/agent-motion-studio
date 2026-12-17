"""Dessins fixes sur trois encres. Seul FFmpeg gère la chronologie."""
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
import sys,math,subprocess
w,h=map(int,sys.argv[1:3]); video=Path(sys.argv[3]);v=w<h
ink,paper,fire='#122f37','#fff3d8','#ff7443'
args=[];chain=[]
for j,(bg,fg,accent,word) in enumerate([(paper,ink,'#cc4118','téléchargé'),(ink,paper,fire,'calculé'),(fire,ink,paper,'balisé')]):
    im=Image.new('RGB',(2*w,2*h),bg); d=ImageDraw.Draw(im)
    def pt(x,y):return round(w+2*x),round(h+2*y-25)
    def poly(pts,c):d.polygon([pt(*p) for p in pts],fill=c)
    def line(pts,c,s):d.line([pt(*p) for p in pts],fill=c,width=s*2,joint='curve')
    def dot(x,y,r,c):d.ellipse([pt(x-r,y-r),pt(x+r,y+r)],c)
    d.text(pt(0,-h*.33),'Kairn',font=ImageFont.truetype('LiberationSans-Bold.ttf',138),anchor='mm',fill=fg)
    if j==0:
        for k in range(3):
            x=-306+204*k; y=45*(-1)**k
            poly([(x,y-180),(x+196,-y-180),(x+196,-y+180),(x,y+180)],fg)
        pts=[(-245,117),(-183,-5),(-71,19),(24,-83),(145,-17),(243,-109)]
        line(pts,paper,24);line(pts,accent,13)
        for x,y in pts[::5]:dot(x,y,30,paper);dot(x,y,19,accent)
    if j==1:
        for i in range(16):
            pts=[]
            for k in range(301):
                a=math.tau*k/300;r=(.15+i*.053)*(1+.12*math.sin(3*a)+.06*math.cos(5*a))
                pts.append((373*math.cos(a)*r,211*math.sin(a)*r-42*math.cos(a)))
            line(pts,accent if i%4==0 else fg,6 if i%4==0 else 3)
        dot(0,0,15,accent)
    if j==2:
        poly([(-20,-170),(20,-170),(20,230),(-20,230)],fg)
        poly([(-260,-120),(172,-120),(284,-15),(172,90),(-260,90)],fg)
        for x in [-90,18,126]:line([(x-26,-64),(x+23,-15),(x-26,34)],accent,22)
        dot(0,-180,44,fg);dot(0,-180,27,accent)
        for a in range(5):line([(r*math.cos(a*math.pi/4),-180-r*math.sin(a*math.pi/4)) for r in [63,94]],fg,9)
    path=video.parent/f'{j}.png';im.resize((w,h),Image.Resampling.LANCZOS).save(path)
    args+=['-loop','1','-framerate','30','-t','5','-i',str(path)]
    title=f"drawtext=font='Liberation Sans':fontsize=83:fontcolor={fg}:x=(w-tw)/2:y=h*0.81-th/2:text='{word}'"
    if j==2:title+=f":enable='lt(t,2.5)',drawtext=font='Liberation Sans':fontsize={61 if v else 78}:fontcolor={fg}:text='Le sentier, même sans barre.':x=(w-tw)/2:y=h*0.81-th/2:enable='gte(t,2.5)'"
    chain.append(f'[{j}:v]format=yuv420p,{title}'+(',fade=in:d=0.36' if j==0 else '')+f'[s{j}]')
subprocess.run(['ffmpeg','-v','error',*args,'-filter_complex',';'.join(chain+['[s0][s1][s2]concat=n=3:v=1:a=0[v]']),'-map','[v]','-c:v','libx264','-preset','veryfast','-crf','16',video],check=True)
