# 우세 막대 식 고르기: python3 duobar_an.py 기록들... (tools/sim/duobar.js 결과). 앞 절반 판으로 맞추고 뒤 절반(처음 보는 판)으로 확인
import sys,json,math,random
G=[json.loads(l) for f in sys.argv[1:] for l in open(f) if l.startswith('{')]
G=[g for g in G if g['w'] is not None];random.seed(1);random.shuffle(G);H=len(G)//2
def F(r):
    t,la,lb,ia,ib,va,vb=r
    return dict(life=(la-lb)/100,inc=math.log((ia+20)/(ib+20)),thr=(vb-va)/(va+vb+400))
S={'목숨만':['life'],'인컴만':['inc'],'목숨+인컴':['life','inc'],'목숨+인컴+위협':['life','inc','thr']}
def fit(D,K):
    w=[0.]*len(K)
    for _ in range(1500):
        g=[0.]*len(K)
        for x,y in D:
            p=1/(1+math.exp(-max(-30,min(30,sum(a*x[k] for a,k in zip(w,K))))))
            for i,k in enumerate(K):g[i]+=(y-p)*x[k]
        w=[a+2*b/len(D) for a,b in zip(w,g)]
    return w
print('판',len(G),'내가 이긴 판',sum(g['w'] for g in G))
for n,K in S.items():
    A=[(F(r),g['w']) for g in G[:H] for r in g['R']];w=fit(A,K);o=[]
    for a,b in((0,.34),(.34,.67),(.67,1.01)):
        q=[(sum(c*F(r)[k] for c,k in zip(w,K)),g['w']) for g in G[H:] for r in g['R'] if a<=r[0]/g['t']<b];o.append('%d%%'%round(100*sum((v>0)==(y==1) for v,y in q)/len(q)))
    fl=[]
    for g in G[H:]:
        s=[sum(c*F(r)[k] for c,k in zip(w,K))>0 for r in g['R']];fl.append(sum(x!=y for x,y in zip(s,s[1:])))
    print(n,'무게',[round(x,2) for x in w],'맞힘 초반/중반/후반',o,'한 판에 뒤집힘',round(sum(fl)/len(fl),1))
