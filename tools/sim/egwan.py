# 알 훔치기 시뮬 요약: python3 tools/sim/egwan.py 파일… (egwlab.js 결과, 파일을 쉼표로 이으면 합쳐서 봄)
import json,sys
U='-u' in sys.argv
for a in [x for x in sys.argv[1:] if x!='-u']:
    L=[json.loads(l) for f in a.split(',') for l in open(f) if l[0]=='{']
    if not L: print(a,'없음'); continue
    n=len(L); m=lambda k:sum(map(k,L))/n; S=[g for g in L if g['sd']]; E=[g.get('ext',0) for g in S]
    print(a.split('/')[-1],'%d판'%n,'시간 %d초'%m(lambda g:g['t']),'| 알0 %d%%'%(100*m(lambda g:min(g['e'])==0)),'| 연장 %d%%(최대 %d초, 60초 넘음 %d)'%(100*len(S)/n,max(E or [0]),sum(x>60 for x in E)),'| 역전 %.2f'%m(lambda g:g['lead']),'| 차이5이하 %d%%'%(100*m(lambda g:abs(g['e'][0]-g['e'][1])<=5)),'| 넘어간 알 %.1f(10개 이상 %d%%)'%(m(lambda g:2*g['N']-sum(g['e'])),100*m(lambda g:2*g['N']-sum(g['e'])>=10)),'| 집음 %d 되찾음 %d'%(m(lambda g:g['grab']),m(lambda g:g['back'])))
    # 중간(60·120·180초)에 앞선 쪽이 이긴 비율
    o=[]
    for T in (60,120,180):
        c=[(r,g) for g in L for r in g['R'] if abs(r[0]-T)<=1 and r[1]!=r[2]]
        if c: o.append('%d초 앞선 쪽 승 %d%%(%d판)'%(T,100*sum((r[1]>r[2])==(g['w']==0) for r,g in c)/len(c),len(c)))
    print('    ',' '.join(o))
    ft=[g for g in L if g.get('f')]
    if ft:
        q=lambda k:sum(g['f'][x].get(k,0) for g in ft for x in 'ab'); N=len(ft); kl=sum(g['f']['kl'] for g in ft); dm=sum(g['f']['dm'] for g in ft); th=sum(g['back'] for g in ft)+q('win')
        print('     싸움: 박치기 %.1f번(이김 %.1f, 되찾은 알 %.1f, 컴퓨터가 노린 것 %.1f) · 지킴이 %.1f마리 앉음(%dG) 막음 %.1f 붙잡음 %.1f | 쓰러진 새 가운데 싸움 몫 %.1f%% · 피해 몫 %.1f%% · 잡힌 도둑 가운데 박치기 몫 %.1f%%'%(q('hit')/N,q('win')/N,q('egg')/N,q('aim')/N,q('seat')/N,q('cost')/N,q('gw')/N,q('hold')/N,100*(q('win')+q('gw'))/max(1,kl),100*(q('dmg')+q('gd'))/max(1,dm+q('dmg')+q('gd')),100*q('win')/max(1,th)))
        no=[g for g in ft if g['f']['no'] is not None and not any(g['plan'])]
        if no: w=sum(g['w']!=g['f']['no'] for g in no); print('     새 선택을 쓰는 쪽 승 %d/%d = %d%%'%(w,len(no),100*w/len(no)))
    pl=[g for g in L if g.get('plan') and any(g['plan'])]
    if pl:
        W={}
        for g in pl:
            for i,k in enumerate(g['plan']): W.setdefault(k or 'AI',[0,0]); W[k or 'AI'][0]+=(g['w']==0)==(i==0); W[k or 'AI'][1]+=1
        print('     작전 승:',W)
    if U:
        T={}
        for g in L:
            for k,(c,e) in g['us'].items(): q=T.setdefault(k,[0,0]); q[0]+=c; q[1]+=e
        for k,(c,e) in sorted(T.items(),key=lambda x:-x[1][0])[:22]: print('     %-14s 쓴 돈 %7d 훔친 알 %4d  1000G당 %.2f'%(k,c,e,1000*e/max(1,c)))
