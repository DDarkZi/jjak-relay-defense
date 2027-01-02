import json,sys,collections as C
m=lambda a:sorted(a)[len(a)//2] if a else 0
for f in sys.argv[1:]:
    R=[json.loads(l) for l in open(f)];G=C.defaultdict(list)
    for r in R:G[(r['np'],r['d'])].append(r)
    for (n,d),L in sorted(G.items()):
        D=[sorted(x for x in r['die'] if x) for r in L]
        T=[r['t'] for r in L];u=C.Counter();
        for r in L:u.update(r['us'])
        tot=sum(u.values()) or 1
        rk=C.defaultdict(list)
        for r in L:
            for p in r['pl']:rk[p['dk']].append(p['rank'])
        print(f"{f.split('/')[-1]} {n}인 {d} {len(L)}판 · 끝 {m(T)}초 (빠른 {min(T)} 느린 {max(T)}) · 첫 탈락 {m([x[0] for x in D if x])} · 새 "+' '.join(f"{k}{v*100//tot}%" for k,v in u.most_common(5))+(' · 평균등수 '+str({k:round(sum(v)/len(v),2) for k,v in rk.items()}) if len(rk)>1 else ''))
