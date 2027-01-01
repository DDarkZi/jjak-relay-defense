"""tools/sim/decklead.js 결과 읽기: A 쪽 승, 그 시각에 알·인컴·타워 값이 앞선 쪽이 이긴 비율"""
import json,sys
for f in sys.argv[1:]:
    R=[json.loads(l) for l in open(f)];n=len(R);o=[]
    def W(i,k,mn=0):
        q=[(r['lg'][k][i]-r['lg'][k][i+1],r['W']) for r in R if len(r['lg'])>k];q=[x for x in q if abs(x[0])>mn];return sum((a>0)==(w>0) for a,w in q),len(q)
    for k in(1,3,5,7):
        e,i,t=W(0,k),W(2,k),W(4,k);d=sum(abs(r['lg'][k][0]-r['lg'][k][1]) for r in R if len(r['lg'])>k)/n;o.append(f"{(k+1)*30}초 알 {e[0]}/{e[1]}={100*e[0]//max(1,e[1])}% 인컴 {100*i[0]//max(1,i[1])}% 타워값 {100*t[0]//max(1,t[1])}% 알차이 {d:.1f}")
    print(f.split('/')[-1],n,'판 A승',sum(r['W']==1 for r in R),'역전',round(sum(r['lc'] for r in R)/n,1),'안 뒤집힘',round(100*sum(r['lc']==0 for r in R)/n),'% 3분뒤 뒤집힘',round(100*sum(r['ls']>180 for r in R)/n),'% 일찍끝',sum(r['t']<355 for r in R));[print('   ',x) for x in o]
