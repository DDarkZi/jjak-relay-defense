"""📏 받은 그림의 외곽선 두께·먹색·명암 5단·채도·색 돌림·흰빛·찌꺼기를 숫자로 잼: python3 tools/icon/measure.py 그림.png …"""
# 사용자 그림에서 외곽선·명암·채움·하이라이트 재기
import numpy as np,colorsys
from PIL import Image
from scipy.ndimage import label,distance_transform_edt as D,binary_dilation as BD
def an(f,minsz=9000):
    a=np.asarray(Image.open(f).convert('RGBA')).astype(float);al=a[...,3]/255;H=a.shape[0]
    lb,n=label(BD(al>.5,iterations=14))
    for i in range(1,n+1):
        m=(lb==i)&(al>.5);ys,xs=np.nonzero(m)
        if len(ys)<minsz:continue
        y0,y1,x0,x1=ys.min(),ys.max(),xs.min(),xs.max();S=max(y1-y0,x1-x0);d=D(m);rgb=a[...,:3]/255;L=rgb@[.299,.587,.114]
        # 외곽선: 가장자리에서 안쪽으로 밝기가 올라오는 거리
        pr=[np.median(L[m&(d>=k)&(d<k+1)]) for k in range(1,30)]
        lo=min(pr[:8]);hi=np.median(L[m&(d>30)]) if (d>30).any() else max(pr);th=next((k+1 for k,v in enumerate(pr) if v>lo+.4*(hi-lo) and k>1),30)
        e=m&(d>2)&(d<max(4,th*.6));ink=np.median(rgb[e],0)
        inn=m&(d>th+2);px=rgb[inn];hs=np.array([colorsys.rgb_to_hsv(*p) for p in px[::max(1,len(px)//4000)]])
        l=hs[:,2];sat=hs[:,1]
        def hue(q):
            z=hs[q];z=z[z[:,1]>.25]
            if len(z)<8:return None
            t=np.angle(np.exp(2j*np.pi*z[:,0]).mean())*180/np.pi;return round(t%360)
        hl=(px.min(1)>.93).mean()
        ps=np.quantile(l,[.05,.25,.5,.75,.95]);soft=(al[lb==i]>.03)&(al[lb==i]<.5)
        print(f"{f.split("/")[-1][:12]} ({x0},{y0}) {S:4} 선 {th/S*100:.1f}% 먹색 {[round(v*255) for v in ink]} 밝기5단 {ps.round(2)} 채도중 {np.median(sat):.2f} 색상 어두움{hue(l<ps[1])} 중간{hue((l>ps[1])&(l<ps[3]))} 밝음{hue(l>ps[3])} 흰빛 {hl*100:.1f}% 찌꺼기 {soft.sum()/m.sum()*100:.0f}%")

import sys
for f in sys.argv[1:]:an(f,(Image.open(f).height*.07)**2)
