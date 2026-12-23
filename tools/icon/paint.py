"""🎨 아이콘 화가: 층(마스크)마다 부풀린 입체를 계산해 홈 화면 그림처럼 칠함.
   쓰는 법: node tools/icon/mask.js 임시폴더 [열쇠,열쇠]  →  python3 tools/icon/paint.py 임시폴더 [열쇠,열쇠]  →  sprite.py
   규칙(기준 그림에서 잰 것): 빛은 위 왼쪽 앞 · 그늘은 남색·자주 쪽으로 색을 돌림 · 밝은 곳은 노랑 쪽 · 오른쪽 아래 반사광 · 윗변 밝은 가장자리 선 · 검은 외곽선 100칸 중 3칸"""
import sys,json,os
for _k in("OPENBLAS_NUM_THREADS","OMP_NUM_THREADS"):os.environ[_k]="1"
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G,distance_transform_edt as D,zoom
from scipy.sparse import diags
from scipy.sparse.linalg import spsolve
N=384;U=N/100
yy,xx=np.mgrid[0:N,0:N].astype(np.float32)
def sm(a,b,x):
    t=np.clip((x-a)/(b-a+1e-9),0,1);return t*t*(3-2*t)
def lin(c):return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def srgb(c):
    c=np.clip(c,0,1);return np.where(c<=.0031308,c*12.92,1.055*c**(1/2.4)-.055)
M1=np.array([[.4122214708,.5363325363,.0514459929],[.2119034982,.6806995451,.1073969566],[.0883024619,.2817188376,.6299787005]])
M2=np.array([[.2104542553,.793617785,-.0040720468],[1.9779984951,-2.428592205,.4505937099],[.0259040371,.0757617800,-.8086757660]])
M2[2]=[.0259040371,.7827717662,-.8086757660]
I1=np.linalg.inv(M1);I2=np.linalg.inv(M2)
def hexc(h):
    h=h.lstrip('#');h=''.join(c*2 for c in h) if len(h)==3 else h;return np.array([int(h[i:i+2],16) for i in (0,2,4)])/255
def lab(h):return M2@np.cbrt(M1@lin(hexc(h)))
def unlab(L):
    return srgb(np.clip((L@I2.T)**3@I1.T,0,1))
def shift(L,dl,cm,tow,amt):
    """밝기 dl, 채도 cm배, 색상각을 tow(라디안) 쪽으로 amt만큼 돌림"""
    C=np.hypot(L[1],L[2])*cm;h=np.arctan2(L[2],L[1])
    d=(tow-h+np.pi)%(2*np.pi)-np.pi
    h+=np.clip(d,-amt,amt);return np.array([np.clip(L[0]+dl,.05,.995),C*np.cos(h),C*np.sin(h)])
YEL=np.deg2rad(95);BLU=np.deg2rad(300)
def inflate(m):
    """풍선처럼 부푼 높이(푸아송 방정식) 0~1"""
    k=8;h_,w_=m.shape;s=m.reshape(h_//k,k,w_//k,k).mean((1,3))>.5;n=s.sum()
    if n<6:return np.zeros(m.shape,np.float32)
    idx=-np.ones(s.shape,int);idx[s]=np.arange(n);ys,xs=np.nonzero(s)
    from scipy.sparse import coo_matrix
    r=[np.arange(n)];c=[np.arange(n)];v=[np.full(n,4.)]
    for dy,dx in((0,1),(1,0),(0,-1),(-1,0)):
        y=ys+dy;x=xs+dx;ok=(y>=0)&(x>=0)&(y<s.shape[0])&(x<s.shape[1]);q=np.where(ok,idx[np.clip(y,0,s.shape[0]-1),np.clip(x,0,s.shape[1]-1)],-1);g=q>=0
        r.append(np.arange(n)[g]);c.append(q[g]);v.append(np.full(g.sum(),-1.))
    h=spsolve(coo_matrix((np.concatenate(v),(np.concatenate(r),np.concatenate(c)))).tocsc(),np.ones(n))
    o=np.zeros(s.shape);o[s]=np.sqrt(np.maximum(h,0));o=zoom(o,k,order=1,grid_mode=True,mode='nearest')
    return G(o,k*.9).astype(np.float32)*k
def ink0(ls,mk):
    """외곽선 먹색: 순검정이 아니라 주인공 색을 아주 어둡게(잰 값 #100000·#000418처럼)"""
    b=None
    for l,m in zip(ls,mk):
        if l.get('c') and l.get('m') not in('hl','glow','spark','flat') and not l.get('on'):
            s=m.sum()
            if b is None or s>b[0]:b=(s,lab(l['c']))
    if b is None:return np.array([.05,.03,.06])
    h=np.arctan2(b[1][2],b[1][1]);c=.035 if np.hypot(b[1][1],b[1][2])>.03 else .01
    return unlab(np.array([[.13,c*np.cos(h),c*np.sin(h)]]))[0]
def paint(ls,mk,small=False):
    im=np.zeros((N,N,3));A=np.zeros((N,N));sil=np.zeros((N,N));back=[];par=None;ids={}
    INK=ink0(ls,mk);ow=(5.2 if small else 2.3)*U;front=[]
    for i,l in enumerate(ls):
        if l.get('sm')==9 or small and l.get('sm')==0:continue
        if not small and l.get('sm')==1:continue
        m=mk[i].astype(np.float64)
        if l.get('on'):
            q=par if l['on']==1 else ids[l['on']];m=m*q
        elif l.get('m') not in('hl','glow','spark'):par=m
        if l.get('id'):ids[l['id']]=m
        t=l.get('m','n');c=lab(l['c']) if l.get('c') else None;a=l.get('a',1)
        if t=='glow':
            g=G(m,l.get('b',5)*U)*a;col=hexc(l['c'])
            if l.get('back'):back.append((g,col));continue
            g=g*(A>0) if l.get('in') else g
            im=im*(1-g[...,None])+col*g[...,None];continue
        if t=='hl':
            if small and not l.get('sm'):continue
            g=(G(m,l['b']*U) if l.get('b') else m)*a;col=hexc(l.get('c','#ffffff'))
            im=im*(1-g[...,None])+col*g[...,None];continue
        if t=='spark':
            if small:continue
            front.append((m,hexc(l.get('c','#fff6c8')),a));continue
        b=m>.5
        if not b.any():continue
        ry=np.flatnonzero(b.any(1));rx=np.flatnonzero(b.any(0));y0,y1,x0,x1=ry[0],ry[-1],rx[0],rx[-1]
        pd=int(7*U);w=(slice(max(0,(y0-pd)//8*8),min(N,-(-(y1+pd)//8)*8)),slice(max(0,(x0-pd)//8*8),min(N,-(-(x1+pd)//8)*8)))
        Fm,Fim,FA,Fpar=m,im,A,par;m=m[w];im=im[w].copy();A=A[w].copy();par=par[w];Yw=yy[w];Xw=xx[w]
        if t=='flat' and not l.get('l',1.25):   # 납작한 조각은 바로 칠함
            if l.get('z',1.0) and A.any() and not small:
                s=G(np.roll(m,(int(2.4*U*l.get('z',1.0)),int(1.6*U*l.get('z',1.0))),(0,1)),1.5*U*l.get('z',1.0))*.42;im*=1-(s*(1-m))[...,None]*np.array([1,.95,.8])
            r=hexc(l['c'])
            if l.get('c2'):q=sm(l.get('ga',.15),l.get('gb',.9),(Yw-y0)/(y1-y0+1))[...,None];r=r*(1-q)+hexc(l['c2'])*q
            ma=(m*a)[...,None];im=im*(1-ma)+r*ma;A=np.maximum(A,m*(a if l.get('ghost') else 1))
            m,Fim[w],FA[w],par=Fm,im,A,Fpar;im,A=Fim,FA
            if not l.get('free'):sil=np.maximum(sil,m)
            continue
        lw=l.get('l',1.25)*U*(1.35 if small and l.get('l',1.25) else 1);ins=D(m>.5);body=np.clip(ins-lw+.5,0,1) if lw>0 else m
        p=l.get('p',7)*U;d=np.clip((ins-lw)/max(p,1),0,1);H=np.sqrt(np.maximum(1-(1-d)**2,0))*p*.75
        if l.get('h',.5):H=H+inflate(m)*l.get('h',.5)*1.1
        H=G(H,max(1.2,p*.12));gy,gx=np.gradient(H)
        nz=1/np.sqrt(1+gx*gx+gy*gy);nx=-gx*nz;ny=-gy*nz
        Lx,Ly,Lz=-.47,-.62,.63
        v=nx*Lx+ny*Ly+nz*Lz-Lz
        gr=.5-((Yw-y0)/(y1-y0+1)*.65+(Xw-x0)/(x1-x0+1)*.35)
        v=v*l.get('k',1)*.72+gr*l.get('g',.34)
        flat=l.get('q',.45)   # 만화 칠처럼 단계 나누기
        st=(sm(-.62,-.5,v)+sm(-.26,-.16,v)+sm(.1,.2,v)-2)*.3
        v=v*(1-flat)+st*flat
        met=t=='metal'
        if met:
            r=ny*.8+nx*.35;v=v*.7+.42*np.exp(-((r+.42)/.16)**2)-.42*np.exp(-((r-.2)/.2)**2)+.25*np.exp(-((r-.72)/.14)**2)
        lo2=lab(l['c2']) if l.get('c2') else None
        base=np.broadcast_to(c,m.shape+(3,)).copy()
        if lo2 is not None:
            q=sm(l.get('ga',.15),l.get('gb',.9),(Yw-y0)/(y1-y0+1))[...,None];base=base*(1-q)+lo2*q
        c0=c
        def var(dl,cm,tow,amt):
            o=shift(c0,dl,cm,tow,amt)
            if lo2 is None:return o
            return o*(1-q)+shift(lo2,dl,cm,tow,amt)*q
        sat=np.hypot(c0[1],c0[2])
        dk=l.get('dk',.095 if sat>.05 else .13)   # 잰 값: 그늘도 밝고 진하게, 어둡게 하기보다 색을 돌림
        Ls=var(-dk,1.08,BLU,.36 if sat>.03 else 0);Ld=var(-dk*2.3,1.02,BLU,.72 if sat>.03 else 0);Lh=var(min(.1,(1-c0[0])*.62),.92,YEL,.22 if sat>.03 else 0);Lx2=var(min(.2,(1-c0[0])*.9),.55,YEL,.3 if sat>.03 else 0)
        if t=='matte':Lx2=Lh
        w1=sm(0,-.34,v) if False else np.clip(-v/.34,0,1);w2=np.clip((-v-.34)/.42,0,1);w3=np.clip(v/.2,0,1);w4=np.clip((v-.2)/.22,0,1)
        def mix(x,y,w):return x*(1-w[...,None])+y*w[...,None]
        col=mix(mix(mix(mix(base,Ls,w1),Ld,w2),Lh,w3),Lx2,w4)
        rgb=unlab(col)
        # 반사광(오른쪽 아래) + 윗변 밝은 선
        n2=np.hypot(nx,ny)+1e-6;e=np.clip(ins-lw,0,None);lit=np.clip((nx*Lx+ny*Ly)/n2/.78,-1,1)
        band=sm(5.2*U,1.6*U,e)*sm(0,1.4*U,e)*np.clip(-lit-.25,0,1)*l.get('bo',.42 if lw>0 else 0)*(0 if small else 1)
        bc=unlab(np.array([shift(c0,.06,1.05,np.deg2rad(20),.35)]))[0];rgb=rgb*(1-band[...,None])+bc*band[...,None]
        rim=sm(1.7*U,.8*U,e)*sm(-.2,.6*U,e)*np.clip(lit-.1,0,1)*l.get('ri',.75 if lw>0 else 0)*(.6 if small else 1)
        rc=unlab(np.array([shift(c0,min(.24,(1-c0[0])*.9),.5,YEL,.3)]))[0];rgb=rgb*(1-rim[...,None])+rc*rim[...,None]
        # 반짝임
        gl=l.get('s',{'n':.55,'metal':.7,'glass':.95,'matte':0,'flat':0}.get(t,.5))
        if gl:
            hz=(nx*-.36+ny*-.48+nz*.80);sp=sm(.945,.985,hz)*sm(.06,.2,n2)*gl;sp=G(sp,1.2)*(e>U*.6);rgb=rgb*(1-sp[...,None])+sp[...,None]
        if t=='flat':
            rgb=unlab(base)
        # 아래층에 그림자
        shz=l.get('z',1.0)
        if shz and A.any() and not small:
            s=G(np.roll(m,(int(2.4*U*shz),int(1.6*U*shz)),(0,1)),1.5*U*shz)*.42*(par if l.get('on') and l['on']==1 else 1)
            im*=1-(s*(1-m))[...,None]*np.array([1,.95,.8])
        lc=l.get('lc');ink=hexc(lc) if lc else INK*.6+unlab(np.array([shift(c0,-.62*c0[0]-.05,.9,BLU,.5)]))[0]*.4
        lay=ink*(1-body[...,None])+rgb*body[...,None] if lw>0 else rgb
        ma=(m*a)[...,None];im=im*(1-ma)+lay*ma;A=np.maximum(A,m*(a if l.get('ghost') else 1))
        m,Fim[w],FA[w],par=Fm,im,A,Fpar;im,A=Fim,FA
        if not l.get('free'):sil=np.maximum(sil,m)
    # 바깥 외곽선
    dist=D(sil<.5);o=np.clip(ow-dist+.5,0,1);a=np.maximum(o,A);im=im*A[...,None]+INK*(1-A[...,None])
    if back and not small:
        ga=np.zeros((N,N));gc=np.zeros((N,N,3))
        for g,c in back:g=np.clip(g,0,1);gc=gc*(1-g[...,None])+c*g[...,None];ga=1-(1-ga)*(1-g)
        gc=gc/np.maximum(ga,1e-4)[...,None];t=a+ga*(1-a);im=(im*a[...,None]+gc*(ga*(1-a))[...,None])/np.maximum(t,1e-4)[...,None];a=t
    for m,c,k in front:
        o=np.clip(1.5*U-D(m<.5)+.5,0,1)*.0
        im=im*(1-m[...,None]*k)+c*m[...,None]*k;t=np.maximum(a,m*k);a=t
    # 마무리: 살짝 따뜻하게 + 대비
    im=np.clip(im,0,1);im=np.clip(im+(im-.5)*.05,0,1)
    return Image.fromarray((np.dstack([im,np.clip(a,0,1)])*255).round().astype(np.uint8),'RGBA')
def main():
    d=sys.argv[1];only=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2] else None
    J=json.load(open(d+'/layers.json'));os.makedirs(d+'/big',exist_ok=True);os.makedirs(d+'/small',exist_ok=True)
    from multiprocessing import Pool
    ks=[k for k in J if not only or k in only]
    with Pool(3) as p:p.starmap(one,[(d,k,J[k]) for k in ks])
def one(d,k,ls):
    im=np.asarray(Image.open(f'{d}/mask/{k}.png').convert('RGBA'))[...,3]/255.
    mk=[im[i*N:(i+1)*N] for i in range(len(ls))]
    paint(ls,mk).save(f'{d}/big/{k}.png');paint(ls,mk,True).save(f'{d}/small/{k}.png')
if __name__=='__main__':main()
