/* 1대1 우세 막대(js/trial38.js ADV)가 승패를 얼마나 맞히나. node tools/sim/duobar.js 판수 난이도 > 줄마다 한 판(JSON)
   30초마다 [시각, 내 목숨, 상대 목숨, 내 인컴, 상대 인컴, 내 판에 온 새 값, 상대 판에 간 새 값] → tools/sim/duobar_an.py */
process.env.DATA_DIR=process.env.DATA_DIR||require('os').tmpdir();const {makeGame}=require('../../server/server.js');
const N=+process.argv[2]||8,D0=process.argv[3]||'M',g=makeGame(),w=g.w;
w.eval(`window.__sim=d=>{over=false;diff=d;const D=DIFF[d],alp=d==='A',L=(alp?AIP.filter(a=>a.alpha&&!a.ret&&!a.labo):AIP.filter(a=>(!a.hell||d==='X'||d==='Z')&&!a.aonly)).slice().sort(()=>Math.random()-.5);
 const mk=c=>aiLearn({...mutG(c.g,.07),tech:c.g.tech,tech2:c.g.tech2,fav:c.fav,efav:c.g.efav,pn:c.n,fl:c.fl},c.alpha?0:D.learn||0,c.n),gs=[];for(let i=0;i<8;i++)gs.push(mk(L[i%L.length]));
 DUO.pend=1;start(gs);S.cdn=0;const R=[];let nx=30;const V=p=>p.units.reduce((s,u)=>s+(u.bp.c||60)/(u.bp.count||1)*Math.max(0,u.hp/(u.mh||u.bp.hp)),0);
 while(!over&&S.t<1200){step(.05);if(S.t>=nx){nx+=30;const a=S.pl[0],b=S.pl[4];R.push([Math.round(S.t),Math.round(a.life),Math.round(b.life),a.income,b.income,Math.round(V(a)),Math.round(V(b))])}}
 return JSON.stringify({d,t:Math.round(S.t),w:S.pl[0].alive&&!S.pl[4].alive?1:!S.pl[0].alive&&S.pl[4].alive?0:null,R})}`);
for(let i=0;i<N;i++)try{console.log(w.__sim(D0))}catch(e){console.error(String(e.stack).slice(0,300))}
process.exit(0);
