"""그림 모아 보기: python3 tools/icon/sheet.py 나올파일 칸크기 임시폴더 열쇠,… [한 줄 칸수] — 큰 그림 밑에 54·36(큰 판) 28·22(간단판)"""
import sys
from PIL import Image

o,s,d,ks=sys.argv[1:5];s=int(s);ks=ks.split(',');per=int(sys.argv[5]) if len(sys.argv)>5 else 8
import math
rows=math.ceil(len(ks)/per);H=s+70
c=Image.new('RGB',(per*(s+8),rows*H),(42,39,64))
for i,k in enumerate(ks):
    x=(i%per)*(s+8)+4;y=(i//per)*H+4
    b=Image.open(f'{d}/big/{k}.png');q=Image.open(f'{d}/small/{k}.png')
    for im,sz,px,py in((b,s,0,0),(b,54,0,s+4),(b,36,60,s+10),(q,28,102,s+14),(q,22,134,s+18)):
        r=im.resize((sz,sz),Image.LANCZOS);c.paste(r,(x+px,y+py),r)
c.save(o)
