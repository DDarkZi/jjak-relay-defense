"""그림을 두 장(큰 120칸·작은 64칸)으로 모으고 js/iconart.js의 열쇠 표를 고침. python3 tools/icon/sprite.py 임시폴더 [큰 품질] [작은 품질]"""
import sys,json,re,os,math,hashlib
from PIL import Image
d=sys.argv[1];q1=int(sys.argv[2]) if len(sys.argv)>2 else 60;q2=int(sys.argv[3]) if len(sys.argv)>3 else 56
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');J=json.load(open(d+'/order.json'));have=lambda k:os.path.exists(f'{d}/big/{k}.png');ks=[k for k in J['ks'] if have(k)];nb=sum(have(k) for k in J['ks'][:J['bigN']]);n=10;O=R+'/assets/ui/icons';os.makedirs(O,exist_ok=True);tot=0
for f,s,q in(('big',120,q1),('small',64,q2)):
    kk=ks[:nb] if f=='big' else ks;r=math.ceil(len(kk)/n)   # 큰 판에는 앞쪽 bigN개만
    c=Image.new('RGBA',(n*s,r*s))
    for i,k in enumerate(kk):
        m=Image.open(f'{d}/{f}/{k}.png').convert('RGBa').resize((s-2,s-2),Image.LANCZOS,box=None).convert('RGBA');c.paste(m,(i%n*s+1,i//n*s+1))
    c.save(f'{O}/{f}.webp',quality=q,alpha_quality=75,method=6);z=os.path.getsize(f'{O}/{f}.webp');tot+=z;print(f,c.size,z//1024,'KB')
p=R+'/js/iconart.js';t=open(p).read();t=re.sub(r'/\*KEYS\*/.*?/\*KEYSEND\*/',lambda m:'/*KEYS*/'+json.dumps({k:i for i,k in enumerate(ks)}).replace('"','').replace(' ','')+'/*KEYSEND*/',t);
h=hashlib.md5(open(O+'/big.webp','rb').read()+open(O+'/small.webp','rb').read()).hexdigest()[:8]   # 그림이 바뀌면 주소 꼬리도 저절로 바뀜(옛 그림·새 표가 섞이지 않게)
t=re.sub(r'nb:\d+',f'nb:{nb}',t);t=re.sub(r"V='\?v=[^']*'",f"V='?v={h}'",t);open(p,'w').write(t);print(len(ks),'개',tot//1024,'KB')
