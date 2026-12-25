/* 알 훔치기(js/eggwar.js) 판 길이·알 흐름. node tools/sim/egwlab.js 판(1|2) 판수 난이도 ['EGW.N=25;…'] > 줄마다 한 판(JSON) */
process.env.DATA_DIR=process.env.DATA_DIR||require('os').tmpdir();const {makeGame}=require('../../server/server.js');
const K=+process.argv[2]||1,N=+process.argv[3]||4,D0=process.argv[4]||'M',g=makeGame(),w=g.w;w.eval(process.argv[5]||'0');
w.eval(`window.__sim=(d,k)=>{over=false;diff=d;const D=DIFF[d],alp=d==='A',L=(alp?AIP.filter(a=>a.alpha&&!a.ret&&!a.labo):AIP.filter(a=>(!a.hell||d==='X'||d==='Z')&&!a.aonly)).slice().sort(()=>Math.random()-.5);
 const mk=c=>aiLearn({...mutG(c.g,.07),tech:c.g.tech,tech2:c.g.tech2,fav:c.fav,efav:c.g.efav,pn:c.n,fl:c.fl},c.alpha?0:D.learn||0,c.n),gs=[];for(let i=0;i<8;i++)gs.push(mk(L[i%L.length]));
 EGW.sel=k;DUO.pend=1;start(gs);if(!S.egw)return 'NO EGW';S.cdn=0;const a=S.pl[0],b=S.pl[4],R=[];let nx=30,g0=0,dr=0,tap=0,ld=0,lc=0;const bk=EGW.back;EGW.back=function(p,d,t){tap++;return bk.apply(this,arguments)};
 const has=new Set();while(!over&&S.t<900){step(.05);for(const p of[a,b])for(const u of p.units)if(u.egb&&!has.has(u)){has.add(u);g0++}const s=Math.sign(a.eggs-b.eggs);if(s&&ld&&s!==ld)lc++;if(s)ld=s;if(S.t>=nx){nx+=30;R.push([Math.round(S.t),a.eggs,b.eggs,a.income,b.income,a.units.length+b.units.length])}}EGW.back=bk;
 const tw=p=>p.grid.reduce((n,r)=>n+r.filter(Boolean).length,0),pl=bfs(a.grid,COLS>>1,0);return JSON.stringify({d,k,N:EGW.N,t:Math.round(S.t),to:S.egw.to||0,sd:S.egw.sd,e:[a.eggs,b.eggs],w:a.alive?0:4,grab:g0,back:tap,lead:lc,tw:[tw(a),tw(b)],path:pl&&pl.length,R})}`);
for(let i=0;i<N;i++)try{console.log(w.__sim(D0,K))}catch(e){console.error(String(e.stack).slice(0,600))}
process.exit(0);
