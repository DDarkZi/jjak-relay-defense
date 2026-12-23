/* 실행: THREE_JS=three.min.js(r128) 경로, 8123 서버를 켠 뒤 node tools/sim/ms3test.js [타워,타워…]
   숙련 나무(js/mastery3.js): 진화·완성형을 하나씩 켜고(특기와 함께) 45초×자리 3가지. 실제로 무언가 한 횟수, 그 가지가 더한 피해, 오류를 셈. 새 공용 효과도 같이. */
const {chromium}=require('playwright');const ONLY=(process.argv[2]||'').split(',').filter(Boolean);
(async()=>{const b=await chromium.launch();const c=await b.newContext({serviceWorkers:'block'});await c.route('**/three.min.js',r=>r.fulfill({path:process.env.THREE_JS,contentType:'application/javascript'}));
const W=4,res=[],errs=[];const p0=await c.newPage();await p0.goto('http://localhost:8123/index.html?tns=0');await p0.waitForTimeout(1000);let ids=await p0.evaluate(()=>Object.keys(MS_D));if(ONLY.length)ids=ids.filter(i=>ONLY.includes(i));await p0.close();const Q=ids.slice();
await Promise.all([...Array(W)].map(async()=>{const p=await c.newPage();p.on('pageerror',e=>errs.push(String(e)));await p.goto('http://localhost:8123/index.html?tns=0&bdg=0');await p.waitForTimeout(1200);
while(Q.length){const id=Q.shift();res.push(...await p.evaluate(id=>{const out=[];
 const run=(tr,lay)=>{let s=77;Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  diff='M';STG.auto=1;STG.pend=stgMake(5,1);start();S.sim=1;try{augClose()}catch(e){}S.cdn=0;const P=S.pl[0];P.cfg=null;P.gold=900;P.grid.forEach(r=>r.fill(null));P.tech='ice';P.life=1e6;S.pl.slice(1).forEach(q=>q.alive=false);
  const mk=(tid,x,y)=>{const b=TB[tid];P.grid[y][x]={bp:b,lv:2,d:(b.d||0)*1.5,r:b.r||1,cd:0,inv:b.c}};
  const pos=lay===0?[3,5]:lay===1?[0,2]:[3,ROWS-3];mk(id,...pos);const nb=NBR[pos[1]&1].map(([a,b])=>[pos[0]+a,pos[1]+b]).filter(([a,b])=>a>=0&&a<COLS&&b>=0&&b<ROWS);
  if(lay===2){[['wall'],['acorn'],['ember'],['ice'],[id]].forEach(([k],i)=>{const q=nb[i];if(q)mk(k,...q)})}else if(lay===3){nb.slice(0,4).forEach((q,i)=>mk(['ember','acorn','storm','ice'][i],...q));mk('air',1,6);mk('storm',5,7)}else if(lay===4){}else if(lay===1){mk('wall',...nb[0]);mk('ice',4,3);mk('ember',4,4);mk('flu',3,3);mk('skunk',2,4)}else{mk('ice',5,5);mk('ember',5,6);mk('snack',2,3);if(id==='tesla'){mk('tesla',5,3);mk('tesla',2,7)}}
  refreshPaths(P);const st=S.stg.ms;st.T={};if(tr)st.T[id]=tr;S.stg.wi=99;S.stg.q=[];st.wT=0;MS2.n={};MS2.er=null;let tot=0;
  const G=['pigeon','duck','pigeon','woodpecker'].filter(k=>UB[k]),A=['seagull','humbee','falcon'].filter(k=>UB[k]),b0=TB[id];const _d=dmgU;dmgU=function(u,d,z,k){const h=_d(u,d,z,k);tot+=h||0;return h};
  for(let i=0;i<450&&!over;i++){if(i===225)st.wT=S.t;if(i%45===0)for(let q=0;q<(lay===4?2:7);q++){const a=b0.t==='A'||id==='snack'||(b0.t!=='G'&&q>=4),k=a?A[(i/45+q)%A.length|0]:G[(i/45+q)%G.length|0],hp=q===3?2600:q%2?160:420;{const u=spawnAt(P,UB[k],1,hp,2.6+q*.22,cellY(0)+q*.12,{mig:1,mh:hp})||P.units[P.units.length-1];if(lay===3&&u)u.hp=Math.min(u.hp,q===3?500:90)}}step(.1)}
  dmgU=_d;return{n:Object.assign({},MS2.n),tot,gold:P.gold-900,e:MS2.er}};
 const D=MS_D[id];D.tr.forEach((t,s)=>{const B=[0,1,2].map(l=>run([t.s],l));[t.r[0][0],t.r[0][1],t.r[2][0]].forEach((o,j)=>{const L=[0,1,2].map(l=>run([t.s,o],l));if(!L.some(x=>x.n[o.key]))[3,4].forEach(l=>{B[l]=B[l]||run([t.s],l);L[l]=run([t.s,o],l)});out.push({id,s,j,name:o.n,n:L.map(x=>x.n[o.key]||0),dmg:L.map((x,i)=>Math.round(x.tot/B[i].tot*100)),gold:L.map((x,i)=>x.gold-B[i].gold),e:L.map(x=>x.e).filter(Boolean)[0]})});
  /* 다 키운 가지(진화+잔가지+마무리)로 오류 확인 */for(let k=0;k<3;k++){const L=[run([t.s,t.r[0][k%2],t.r[1][k],t.r[2][k]],k)];out.push({id,s,j:'full'+k,name:t.r[1][k].n+'+'+t.r[2][k].n,g:[t.r[1][k].k,t.r[2][k].k].map(q=>[q,L[0].n[q]||0]),n:[1],dmg:[Math.round(L[0].tot/B[k].tot*100)],e:L[0].e})}});
 return out},id))}await p.close()}));await b.close();
require('fs').writeFileSync((process.env.OUT||'/tmp')+'/ms3test'+(process.env.TAG||'')+'.json',JSON.stringify(res));
const ev=res.filter(r=>!String(r.j).startsWith('full')),bad=ev.filter(r=>r.e||!r.n.some(x=>x>0)),fe=res.filter(r=>r.e);console.log('진화·완성형',ev.length,'한 번도 안 나감',bad.length,'오류',fe.length,'pageerr',[...new Set(errs)].slice(0,4));bad.forEach(r=>console.log(' ×',r.id,r.s,r.j,r.name,r.n.join('/'),r.e||''));fe.slice(0,20).forEach(r=>console.log(' !',r.id,r.name,r.e));
const wk=ev.filter(r=>Math.max(...r.dmg)>260);console.log('너무 셈(특기만보다 2.6배↑)',wk.map(r=>r.id+' '+r.name+' '+r.dmg.join('/')).join(' | '));
const G={};res.forEach(r=>(r.g||[]).forEach(([k,n])=>{(G[k]=G[k]||[]).push(n)}));console.log('공용',Object.entries(G).map(([k,v])=>k+' '+v.filter(x=>x>0).length+'/'+v.length).join(' '))})()
