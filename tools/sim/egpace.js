/* 🐢 알 훔치기가 얼마나 바쁜지 재기(회의 12-27). node tools/sim/egpace.js 판수 난이도 ['패치'] [이름]
   같은 성향 컴퓨터끼리. 1분마다: 판 위 새 수(평균·많을 때 10%) · 1초에 생기는 새 · 1초에 쓰러지는 새 · 타워 수, 그리고 편도 걸음 시간·길이·역전·120초 앞선 쪽 */
process.env.DATA_DIR=process.env.DATA_DIR||require('os').tmpdir();const {makeGame}=require('../../server/server.js');
const [,,N,D,PT,NM]=process.argv,g=makeGame(),w=g.w;
w.eval(`EGN.set(1);tutOpen=()=>{};${PT||'0'};
window.__g=d=>{over=false;diff=d;const L=(d==='A'?AIP.filter(a=>a.alpha&&!a.ret&&!a.labo):AIP.filter(a=>(!a.hell||d==='X'||d==='Z')&&!a.aonly)),c=L[Math.floor(Math.random()*L.length)],D=DIFF[d],mk=()=>aiLearn({...mutG(c.g,.03),tech:c.g.tech,tech2:c.g.tech2,fav:c.fav,efav:c.g.efav,pn:c.n,fl:c.fl},c.alpha?0:D.learn||0,c.n);
 EGW.sel=1;DUO.pend=1;start(Array.from({length:8},mk));S.cdn=0;const a=S.pl[0],b=S.pl[4],B=[0,1,2,3].map(()=>({n:[],s:0,k:0,t:0,q:0})),born=new Map(),way=[];let ld=0,lc=0,ha=0,pr=new Map(),i=0;
 while(!over&&S.t<420){step(.05);const m=B[Math.min(3,Math.floor(S.t/60))];m.q+=.05;const s=Math.sign(a.eggs-b.eggs);if(s&&ld&&s!==ld)lc++;if(s)ld=s;if(S.t>=120&&!ha)ha=s||9;
  if(++i%5===0){const now=new Map();for(const p of[a,b])for(const u of p.units)if(u.hp>0)now.set(u.id,u);for(const[k,u]of now){if(!pr.has(k)){m.s++;born.set(k,S.t)}if(u.egb&&born.has(k)){way.push(S.t-born.get(k));born.delete(k)}}for(const k of pr.keys())if(!now.has(k))m.k++;pr=now;m.n.push(now.size);m.t=[a,b].reduce((z,p)=>z+p.grid.flat().filter(t=>t&&!t.gh&&t.bp).length,0)}}
 return JSON.stringify({B:B.map(m=>({n:m.n.reduce((x,y)=>x+y,0)/Math.max(1,m.n.length),h:m.n.sort((x,y)=>x-y)[Math.floor(m.n.length*.9)]||0,s:m.s/Math.max(1,m.q),k:m.k/Math.max(1,m.q),t:m.t})),t:S.t,lc,ah:ha===9?0:(ha>0)===a.alive?1:-1,w:way.reduce((x,y)=>x+y,0)/Math.max(1,way.length),rows:Math.round((2*BH-EGW.D)/HH),c:COLS})}`);
const R=[];for(let i=0;i<+N;i++)try{R.push(JSON.parse(w.__g(D)))}catch(e){console.error(String(e.stack).slice(0,400))}
const m=f=>R.reduce((s,r)=>s+f(r),0)/R.length,q=(k,d=0)=>[0,1,2,3].map(i=>m(r=>r.B[i][k]).toFixed(d)).join('/');
console.log(`${NM||'지금'} ${D} ${R.length}판 ${R[0].c}x${R[0].rows} | 새 평균 ${q('n')} 많을때 ${q('h')} | 초당 생김 ${q('s',1)} 쓰러짐 ${q('k',1)} | 타워 ${q('t')} | 알까지 ${m(r=>r.w).toFixed(0)}초 | ${m(r=>r.t).toFixed(0)}초 역전 ${m(r=>r.lc).toFixed(1)} 2분앞선쪽 ${(R.filter(r=>r.ah===1).length/Math.max(1,R.filter(r=>r.ah).length)*100).toFixed(0)}%`);process.exit(0);
