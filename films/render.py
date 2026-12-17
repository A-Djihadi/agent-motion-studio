"""Depuis films/ : python render.py NUMERO DOSSIER_DE_TRAVAIL [v|h]."""
from pathlib import Path
import os,sys,subprocess as sp,shutil,time,tempfile
import numpy as np
R=Path(__file__).resolve().parent
n=int(sys.argv[1]); src=next(R.glob(f'{n:02}-*')); work=Path(sys.argv[2]).resolve()
dur=[0,15,20,15,15,10,15][n]
os.environ.update(DO_NOT_TRACK='1',HYPERFRAMES_NO_TELEMETRY='1',HYPERFRAMES_NO_UPDATE_CHECK='1',CINETIC_GL='',CINETIC_CONCURRENCY='4')
def run(*args, cwd=work):sp.run(args,check=True,cwd=cwd)
def ff(*a):run('ffmpeg','-nostdin','-v','error',*a)
def score():
    # Six arrangements, une pulsation de marche. Pas d'échantillons.
    rate=48000; mix=np.zeros((rate*dur,2)); rng=np.random.default_rng(n)
    def add(start,length,amp,pan,fn):
        i=round(rate*start); buf=mix[i:i+round(rate*length)]; t=np.arange(len(buf))/rate
        sig=fn(t)*np.minimum(1,t*250)*np.minimum(1,(len(t)/rate-t)*25)
        buf[:]+=amp*sig[:,None]*np.sqrt([1-pan,1+pan])
    def key(t,m):return 2*np.pi*t*440*2**((m-69)/12)
    pulse=[0,.5,.5,.4,.75,.5,.625][n]; base=[0,38,33,40,36,35,38][n]
    for i in range(int((dur-.6)/pulse)):
        t=i*pulse; root=base+[0,5,9,7,0][(i//8)%5]
        if i%4==0:
            for k,off in enumerate([0,19,26]):
                add(t,pulse*5,.14/(1+k*.6),(k-1)*.34,lambda x:np.sin(key(x,root+off))*(1-np.exp(-18*x))*np.exp(-1.6*x))
        if (i+n)%8 not in (2,7):
            m=base+[24,31,33,26,36,33,31,26][(i*(1 if n%2 else 3)+n)%8]
            add(t,1.8,.14,.42*np.sin(i),lambda x:np.sin(key(x,m)+.54*np.sin(key(x,m+12))*np.exp(-7*x))*np.exp(-3.9*x))
        if n!=4 and i%2==0:add(t,.35,.17,0,lambda x:np.sin(349*x+7*(1-np.exp(-45*x)))*np.exp(-13*x))
        if n in [3,5,6]:add(t+pulse*.5,.1,.036,.3,lambda x:rng.normal(size=len(x))*np.exp(-54*x))
    if n==2:
        for t in (1.5,5,10,14):add(t,.15,.09,0,lambda x:(rng.normal(size=len(x))*.38+np.sin(1200*x))*np.exp(-60*x))
    mix[int(-.75*rate):]*=np.linspace(1,0,int(.75*rate))[:,None]
    return mix.astype('<f4').tobytes()
for mode in (sys.argv[3:] or ['h','v']):
    w,h=(1080,1920) if mode=='v' else (1920,1080)
    name='film-9x16.mp4' if mode=='v' else 'film.mp4'; dest=src/name
    if dest.exists():raise FileExistsError(dest)
    tmp=Path(tempfile.mkdtemp(dir=work)); video=tmp/'image.mp4'; sound=tmp/'mix.raw'
    sound.write_bytes(score()); start=time.perf_counter()
    if n==1:
        page=tmp/'page';page.mkdir();shutil.copy(work/'node_modules/gsap/dist/gsap.min.js',page)
        (page/'index.html').write_text((src/'index.html').read_text().replace('WIDTH',str(w)).replace('HEIGHT',str(h)))
        hf=os.getenv('HF','hyperframes');run(hf,'lint',page);run(hf,'check',page,'--strict');run(hf,'render',page,'--strict','--workers','6','--fps','30','-o',video)
    if n==2:
        shutil.copy(src/'Film.tsx',work/'src/films/main');shutil.copy(src/'films.ts',work/'src')
        run('node','scripts/frames.mjs','render','--muted','--final','--film','portrait' if w<h else 'main','--out',video)
    if n==3:
        shutil.copy(src/'index.jsx',tmp);run('npx','--offline','remotion','render',tmp/'index.jsx','Portrait' if w<h else 'Paysage',video,'--concurrency=4','--browser-executable='+os.environ['CINETIC_BROWSER'])
    if n in (4,5):
        shutil.copy(src/'scene.js',tmp);shutil.copy(R/'capture.cjs',tmp);run('node',tmp/'capture.cjs',str(n),str(w),str(h),str(dur),video)
    if n==6:run(sys.executable,src/'montage.py',str(w),str(h),video)
    ff('-i',video,'-f','f32le','-ar','48000','-ac','2','-i',sound,'-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-16:TP=-2:LRA=8','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart',tmp/name)
    elapsed=time.perf_counter()-start
    assert (tmp/name).stat().st_size<=20000000,tmp
    shutil.move(tmp/name,dest);print('TIME',n,mode,round(elapsed,2),flush=True)
    if mode=='h':ff('-ss',str([0,10,9,7.4,7.5,7.8,11][n]),'-i',dest,'-frames:v','1','-q:v','2',src/'poster.jpg')
