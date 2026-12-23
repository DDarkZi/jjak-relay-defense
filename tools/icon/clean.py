"""🧽 받은 그림(투명 배경 격자 한 장)을 칸마다 잘라 찌꺼기 지우고 외곽선·크기를 맞춤.
   python3 tools/icon/clean.py 그림.png 임시폴더 열쇠,열쇠,…      (왼쪽 위부터 읽는 순서, 버릴 칸은 -)
   결과: 임시폴더/big·small/열쇠.png → sprite.py 임시폴더 로 묶기. 배경이 투명이 아니면(네모칸 무늬 그림 등) 멈춤"""
import sys,os
import numpy as np
from PIL import Image
from scipy.ndimage import label,binary_dilation as BD,distance_transform_edt as D,gaussian_filter as G
f,d,ks=sys.argv[1:4];ks=ks.split(',');a=np.asarray(Image.open(f).convert('RGBA')).astype(float)
if (a[...,3]<8).mean()<.15:sys.exit('투명 배경이 아니에요: 배경을 없앤 PNG로 다시 받아 주세요')
H=a.shape[0];al=a[...,3]/255;lb,n=label(BD(al>.35,iterations=max(4,H//95)))
o=[]
for i in range(1,n+1):
    m=(lb==i)&(al>.35)
    if m.sum()<(H*.05)**2:continue
    y,x=np.nonzero(m);o.append((y.min(),y.max(),x.min(),x.max(),i))
h=np.median([q[1]-q[0] for q in o]);o.sort(key=lambda q:(q[0]+q[1])/2);rows=[]   # 줄 나누기
for q in o:
    c=(q[0]+q[1])/2
    if rows and c-rows[-1][0]<h*.6:rows[-1][1].append(q)
    else:rows.append([c,[q]])
o=[q for _,r in rows for q in sorted(r,key=lambda q:q[2])];print(len(o),'칸 찾음 / 열쇠',len(ks))
for s in('big','small'):os.makedirs(f'{d}/{s}',exist_ok=True)
for k,(y0,y1,x0,x1,i) in zip(ks,o):
    if k=='-':continue
    c=a[y0:y1+1,x0:x1+1,:3]/255;m=np.where(lb[y0:y1+1,x0:x1+1]==i,al[y0:y1+1,x0:x1+1],0)
    m=np.clip((m-.45)/.4,0,1)                       # 반투명 찌꺼기 지우기
    core=D(m>.98)>2;ix=D(~core,return_distances=False,return_indices=True);e=~core&(m>0);c[e]=c[ix[0],ix[1]][e]   # 가장자리 색 번짐: 안쪽 색으로
    S=max(m.shape);sc=352/S;sz=(max(1,round(m.shape[1]*sc)),max(1,round(m.shape[0]*sc)))
    im=Image.fromarray((np.dstack([c*m[...,None],m])*255).round().astype(np.uint8),'RGBa').resize(sz,Image.LANCZOS)
    for name,w in(('big',.012),('small',.05)):      # 외곽선: 모자란 만큼만 짙은 먹색을 두름
        t=Image.new('RGBa',(384,384));t.paste(im,((384-sz[0])//2,(384-sz[1])//2));q=np.asarray(t).astype(float)/255;A=q[...,3]
        ink=np.median((q[...,:3]/np.maximum(A,.01)[...,None])[(D(A>.5)>0)&(D(A>.5)<4)],0)*.35
        r=np.clip(w*384-D(A<.5)+.5,0,1)*(1-A);z=q[...,:3]+ink*r[...,None];B=A+r
        Image.fromarray((np.dstack([z,B]).clip(0,1)*255).round().astype(np.uint8),'RGBa').convert('RGBA').save(f'{d}/{name}/{k}.png')
