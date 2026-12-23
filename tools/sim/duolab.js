/* ⚔ 2인 대전(js/duo.js) 판 길이·자리 유불리 시험. 크로미움 없이 서버의 가짜 브라우저(jsdom, server/node_modules)에서 AI끼리 돌림.
   node tools/sim/duolab.js 판수 "M,H" '{"late1":240}' [mirror]
   두 자리 모두 start()와 같은 방식으로 만든 AI(성향 무작위). mirror=1이면 두 자리에 똑같은 성향을 앉힘(자리 차이만 봄). 8인 비교는 마지막 인자에 vs8 */
process.env.DATA_DIR=process.env.DATA_DIR||require('os').tmpdir();const {makeGame}=require('../../server/server.js');
const N=+process.argv[2]||20,DS=(process.argv[3]||'M').split(','),BL=JSON.parse(process.argv[4]||'{}'),MD=process.argv[5]||'';
const g=makeGame(),w=g.w;w.eval(`window.__sim=(d,bal,md)=>{over=false;diff=d;const D=DIFF[d],alp=d==='A',L=(alp?AIP.filter(a=>a.alpha&&!a.ret&&!a.labo):AIP.filter(a=>(!a.hell||d==='X'||d==='Z')&&!a.aonly)).slice().sort(()=>Math.random()-.5);
 const mk=c=>aiLearn({...mutG(c.g,.07),tech:c.g.tech,tech2:c.g.tech2,fav:c.fav,efav:c.g.efav,pn:c.n,fl:c.fl},c.alpha?0:D.learn||0,c.n),gs=[];for(let i=0;i<8;i++)gs.push(mk(L[i%L.length]));if(md==='mirror')gs[4]=mk(L[0]);
 const o0=JSON.stringify(BAL),_=(DUO.ov=bal);DUO.pend=md==='vs8'?0:1;start(gs);const n0=S.pl.filter(p=>p.alive).length;let a=0;S.cdn=0;while(!over&&S.t<1500){step(.05);if(S.t>=300&&!a)a=S.pl.filter(p=>p.alive).map(p=>[p.income,Math.round(p.life)])}DUO.ov=null;
 const al=S.pl.filter(p=>p.alive);return JSON.stringify({d,n0,t:Math.round(S.t),w:al.length===1?al[0].id:al.length?'none':'draw',leak:JSON.stringify(BAL)!==o0,a,nm:[gs[0].pn,gs[4].pn],life:S.pl.map(p=>Math.round(p.life)).filter((x,i)=>i%4===0),inc:[S.pl[0].income,S.pl[4].income],mg:S.migT?1:0})}`);
for(const d of DS){const R=[];const t0=Date.now();for(let i=0;i<N;i++){try{R.push(JSON.parse(w.__sim(d,BL,MD)))}catch(e){console.log('ERR',String(e.stack).split('\n').slice(0,3).join('|'))}}
 const T=R.map(r=>r.t).sort((a,b)=>a-b),q=p=>T[Math.min(T.length-1,Math.floor(p*T.length))],c=k=>R.filter(r=>r.w===k).length;
 console.log(`${d} ${R.length}판 | 길이 평균 ${Math.round(T.reduce((a,b)=>a+b,0)/T.length)}초 · 10% ${q(.1)} · 절반 ${q(.5)} · 90% ${q(.9)} · 최소 ${T[0]} 최대 ${T[T.length-1]} | 0번 승 ${c(0)} · 4번 승 ${c(4)} · 무승부 ${c('draw')} · 안 끝남 ${c('none')} | 5~10분 ${R.filter(r=>r.t>=300&&r.t<=600).length} · 대이동까지 ${R.filter(r=>r.mg).length} · 수치 샘 ${R.filter(r=>r.leak).length} | 시작 인원 ${R[0]&&R[0].n0} | ${Math.round((Date.now()-t0)/1000)}초`);if(process.env.V)R.forEach(r=>console.log(JSON.stringify(r)))}
process.exit(0);
