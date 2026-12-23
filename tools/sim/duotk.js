/* 🦃 2인 대전 칠면조 시험(사용자 12-24 "너무 칠면조만 뽑네"). 0번 = 처음 TS초 동안 칠면조만 사는 사람 흉내, 4번 = 같은 성향의 보통 AI.
   node tools/sim/duotk.js 판수 난이도 칠면조인컴 TS초 [NEW=새 새 JSON]  — 회복은 늘 끔. TS=0이면 둘 다 보통 AI(새별 산 비율을 봄) */
process.env.DATA_DIR=process.env.DATA_DIR||require('os').tmpdir();const {makeGame}=require('../../server/server.js');
const [,,N_,D,TI,TS]=process.argv,w=makeGame().w;if(process.env.PATCH)w.eval(process.env.PATCH);
w.eval(`window.__tk=(d,ti,ts,sp)=>{over=false;diff=d;if(typeof DUO!=='undefined'&&DUO.inc)DUO.inc.turkey=ti;UB.turkey.inc=ti;const DF=DIFF[d],alp=d==='A',L=(alp?AIP.filter(a=>a.alpha&&!a.ret&&!a.labo):AIP.filter(a=>(!a.hell||d==='X'||d==='Z')&&!a.aonly)).slice().sort(()=>Math.random()-.5);
 const c=L[0],mk=()=>aiLearn({...mutG(c.g,.07),tech:c.g.tech,tech2:c.g.tech2,fav:c.fav,efav:c.g.efav,pn:c.n,fl:c.fl},c.alpha?0:DF.learn||0,c.n),gs=[];for(let i=0;i<8;i++)gs.push(mk());
 const _b=window.__b0||(window.__b0=buyU);const C={0:{},4:{}};const _g=window.__g0||(window.__g0=recBuy);recBuy=function(p,b){const o=C[p.id];if(o&&S.t<300)o[b.id]=(o[b.id]||0)+ucost(p,b);return _g.apply(this,arguments)};
 buyU=function(p,g,dump){if(ts&&p.id===0&&S.t<ts){const b=UB[sp],n=nextAlive(0);if(n===null||p.gold<ucost(p,b))return false;p.gold-=ucost(p,b);p.income+=gainInc(p,b);recBuy(p,b);spawn(S.pl[n],b,0);return true}return _b.apply(this,arguments)};
 DUO.ov={lsK:0};if(typeof DEG!=='undefined')DEG.hN=0;DUO.pend=1;start(gs);S.cdn=0;let a=null,b=null;while(!over&&S.t<1500){step(.05);if(!a&&S.t>=180)a=[S.pl[0].income,S.pl[4].income];if(!b&&S.t>=300)b=[S.pl[0].income,S.pl[4].income]}
 DUO.ov=null;buyU=_b;recBuy=_g;const al=S.pl.filter(p=>p.alive);return JSON.stringify({t:S.t,w:al.length===1?al[0].id:-1,a,b,C})}`);
const R=[];for(let i=0;i<+N_;i++)try{R.push(JSON.parse(w.__tk(D,+TI,+TS,process.env.SP||'turkey')))}catch(e){console.log('ERR',String(e.stack).slice(0,160));process.exit(1)}
const av=(k,i)=>{const L=R.filter(r=>r[k]).map(r=>r[k][i]);return L.length?Math.round(L.reduce((a,b)=>a+b,0)/L.length):0},sh={};let tot=0;R.forEach(r=>{for(const i of(+TS?[4]:[0,4]))for(const k in r.C[i]){sh[k]=(sh[k]||0)+r.C[i][k];tot+=r.C[i][k]}});
console.log(`[${process.env.SP||'turkey'}만] ${D} 칠면조 +${TI} TS ${TS} | ${R.length}판 0번 승 ${R.filter(r=>r.w===0).length} | 3분 인컴 ${av('a',0)}:${av('a',1)} · 5분 ${av('b',0)}:${av('b',1)} | 길이 ${Math.round(R.reduce((a,r)=>a+r.t,0)/R.length)}초 | 보통 AI가 5분까지 쓴 돈 ${Object.entries(sh).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k,v])=>k+' '+Math.round(v/tot*100)+'%').join(' ')}`);process.exit(0)
