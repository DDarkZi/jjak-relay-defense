/* 알 훔치기 '땅' 시험판(js/eggland.js) 규칙 점검: 두 판이 늘 맞는지·길이 안 막히는지·한도·새가 맴돌지 않는지. node tools/sim/eglchk.js → 줄마다 한 판, "E":{} 면 이상 없음 (규칙 1·2·3 × 판 1·2 × 난이도 5 × 3판 + 넓은 공유 12판) */
process.env.DATA_DIR=require('os').tmpdir();const {makeGame}=require('../../server/server.js');const w=makeGame().w;
w.eval(`window.__c=(d,k,m,z)=>{over=false;diff=d;EGL.k=m;if(z){EGL.z[k]=z;EGL.cap[k]=30}const L=(d==='A'?AIP.filter(a=>a.alpha&&!a.ret&&!a.labo):AIP.filter(a=>!a.aonly)).slice().sort(()=>Math.random()-.5),gs=[];for(let i=0;i<8;i++){const c=L[i%L.length];gs.push(aiLearn({...mutG(c.g,.07),tech:c.g.tech,tech2:c.g.tech2,fav:c.fav,efav:c.g.efav,pn:c.n,fl:c.fl},c.alpha?0:DIFF[d].learn||0,c.n))}
 EGW.sel=k;DUO.pend=1;start(gs);S.cdn=0;const a=S.pl[0],b=S.pl[4],E={},e=m=>E[m]=(E[m]||0)+1;let n=0,air=0,cross=0;if(!EGL.on())return 'NOT ON '+EGW.K2+' '+m;
 while(!over&&S.t<400){step(.05);n++;if(n%4===0&&!over){const K=EGW.K2;for(const[p,o]of[[a,b],[b,a]]){for(let y=0;y<K;y++)for(let x=0;x<COLS;x++){const t=p.grid[y][x],q=o.grid[K-1-y][COLS-1-x];if(!!t!==!!q)e('한쪽만');if(t&&q&&!t.gh===!q.gh)e('겹침 '+(t.gh?'둘 다 자리표':'둘 다 진짜'));if(t&&t.gh&&t.own!==q)e('주인 다름')}
   if(!EGL.paths(p.grid)&&!p.grid.flat().some(t=>t&&t.carrier))e('길 막힘');if(EGL.n(p)>EGL.cap[k])e('한도 넘음 '+EGL.n(p));for(const u of p.units){if(!isFinite(u.x+u.y))e('NaN');if(u.bp.t==='G'&&S.t-u.t0>120)e('오래 맴돎 '+u.bp.id+(u.egb?' 도둑':''))}}
   for(const u of a.units)for(const v of b.units)if(u.y<K*HH&&Math.hypot(u.x-(COLS+.5-v.x),u.y-(K*HH-v.y))<.5)cross++}}
 return JSON.stringify({d,k,m,z:EGW.K2,t:Math.round(S.t),z2:[EGL.n(a),EGL.n(b)],e:[a.eggs,b.eggs],cross,E})}`);
for(const m of[1,2,3])for(const k of[1,2])for(const d of['N','M','H','X','A'])for(let i=0;i<3;i++)console.log(w.__c(d,k,m,0));
for(const z of[3,5,7])for(const d of['M','X'])console.log(w.__c(d,1,1,z));for(const z of[4,8,11])for(const d of['M','X'])console.log(w.__c(d,2,1,z));process.exit(0)
