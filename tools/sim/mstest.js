/* 실행: THREE_JS=three.min.js(r128) 경로, 8123 서버를 켠 뒤 node tools/sim/mstest.js */
/* 숙련 특성 하나씩 켜고 45초: 발동 횟수·추가 피해 비율 */
const {chromium}=require('playwright');const Q=process.argv[2]||'',ONLY=(process.argv[3]||'').split(',').filter(Boolean);
(async()=>{const b=await chromium.launch();const c=await b.newContext({serviceWorkers:'block'});await c.route('**/three.min.js',r=>r.fulfill({path:process.env.THREE_JS,contentType:'application/javascript'}));
const W=4,res=[];const p0=await c.newPage();const errs=[];p0.on('pageerror',e=>errs.push(String(e)));await p0.goto('http://localhost:8123/index.html?tns=0'+Q);await p0.waitForTimeout(1200);let ids=await p0.evaluate(()=>Object.keys(MS_D));if(ONLY.length)ids=ONLY;await p0.close();
await Promise.all([...Array(W)].map(async(_,w)=>{const p=await c.newPage();p.on('pageerror',e=>errs.push(String(e)));await p.goto('http://localhost:8123/index.html?tns=0&bdg=0'+Q);await p.waitForTimeout(1500);
for(const id of ids.filter((_,i)=>i%W===w)){res.push(...await p.evaluate(id=>{const out=[];
 const run=(fi,j,lay)=>{let s=77;Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  diff='M';STG.auto=1;STG.pend=stgMake(5,1);start();S.sim=1;try{augClose()}catch(e){}S.cdn=0;const P=S.pl[0];P.cfg=null;P.gold=0;P.grid.forEach(r=>r.fill(null));P.tech='ice';P.life=1e6;S.pl.slice(1).forEach(q=>q.alive=false);
  const mk=(tid,x,y)=>{const b=TB[tid];P.grid[y][x]={bp:b,lv:2,d:(b.d||0)*1.5,r:b.r||1,cd:0,inv:b.c}};
  const pos=lay===0?[3,5]:lay===1?[0,2]:[3,ROWS-3];mk(id,...pos);const nb=NBR[pos[1]&1].map(([a,b])=>[pos[0]+a,pos[1]+b]).filter(([a,b])=>a>=0&&a<COLS&&b>=0&&b<ROWS);
  if(lay===2){[['wall'],['acorn'],['ember'],['ice'],[id]].forEach(([k],i)=>{const q=nb[i];if(q)mk(k,...q)})}else if(lay===1){mk('wall',...nb[0]);mk('ice',4,3);mk('ember',4,4);mk('flu',3,3)}else{mk('ice',5,5);mk('ember',5,6);mk('snack',2,3)}
  refreshPaths(P);const st=S.stg.ms;st.T={};if(fi>=0)st.T[id]=[MS_D[id].f[fi][j]];S.stg.wi=99;const D=S.stg.d;S.stg.q=[];
  if(typeof MS2!=='undefined'){MS2.n={};MS2.er=null}let ex=0,tot=0,kill=0;const _m=msDmg;msDmg=function(st,i2,u,d){const r=_m(st,i2,u,d);if(i2===id)ex+=r;return r};
  const G=['pigeon','duck','pigeon','woodpecker'].filter(k=>UB[k]),A=['seagull','humbee','falcon'].filter(k=>UB[k]);const b0=TB[id];let el=0;
  const td=S.st=S.st&&S.st.td?S.st:null;let base=0;const _d=dmgU;dmgU=function(u,d,z,k){const h=_d(u,d,z,k);tot+=h||0;return h};
  for(let i=0;i<450&&!over;i++){if(i%45===0)for(let q=0;q<7;q++){const air=b0.t==='A'||id==='snack'||(b0.t!=='G'&&q>=4);const k=air?A[(i/45+q)%A.length|0]:G[(i/45+q)%G.length|0];const hp=q===3?2600:q%2?160:420;spawnAt(P,UB[k],1,hp,2.6+q*.22,cellY(0)+q*.12,{mig:1,mh:hp})}step(.1)}
  msDmg=_m;dmgU=_d;const n=typeof MS2!=='undefined'?Object.values(MS2.n).reduce((a,b)=>a+b,0):0;const e=typeof MS2!=='undefined'?MS2.er:null;return{n,ex,tot,e,left:P.units.length}};
 for(let fi=0;fi<4;fi++)for(let j=0;j<2;j++){const o=MS_D[id].f[fi][j];const L=[0,1,2].map(l=>run(fi,j,l));const B=(self._b=self._b||{})[id]=self._b[id]||[0,1,2].map(l=>run(-1,0,l));out.push({id,fi,j,k:o.k||o.p,name:o.n,n:L.map(x=>x.n),ex:L.map((x,i)=>Math.round(x.ex)),tot:L.map(x=>Math.round(x.tot)),b:B.map(x=>Math.round(x.tot)),e:L.map(x=>x.e).filter(Boolean)[0]})}
 return out},id))}await p.close()}));
await b.close();require('fs').writeFileSync((process.env.OUT||'/tmp')+'/mstest'+(Q?'_q':'')+'.json',JSON.stringify(res));
const bad=res.filter(r=>r.e||(['blast','orbit','nova','bounce','patch','pop'].includes(r.k)?!r.ex.some(x=>x>0):!r.n.some(x=>x>0)));console.log('시험',res.length,'문제',bad.length,'pageerr',[...new Set(errs)].slice(0,4));bad.forEach(r=>console.log(r.id,r.fi,r.j,r.k,r.name,r.n.join('/'),r.ex.join('/'),r.e||''))})()
