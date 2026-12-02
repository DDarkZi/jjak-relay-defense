// ⚡ 전봇대 격자 실험(v21.29): 전체 게임 없이 '전봇대 N개를 이은 격자에 새 한 마리(또는 한 무리)를 지나가게' 해서 몇 초에 죽는지·피해량을 잼
// 사용: node tools/sim/pylab.js [전봇대수=9] [새=pigeon] [마리수=1] [PATCH]  — 예) node tools/sim/pylab.js 9 pigeon 5
const {chromium}=require('playwright'),path=require('path');const root=path.resolve(__dirname,'../..');
const [N0,BID,CNT0]=process.argv.slice(2),N=+N0||9,BIRD=BID||'pigeon',CNT=+CNT0||1;
const STUB="const __mk=()=>new Proxy(function(){},{get:(t,p)=>p===Symbol.toPrimitive?(()=>0):__mk(),apply:()=>__mk(),construct:()=>__mk(),set:()=>true});window.THREE=__mk();";
(async()=>{const b=await chromium.launch(),pg=await b.newPage();pg.setDefaultTimeout(0);pg.on('pageerror',e=>console.log('ERR',String(e).slice(0,200)));
 await pg.route('**/three.min.js',r=>r.fulfill({body:STUB,contentType:'application/javascript'}));await pg.route('**/fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+root+'/index.html');await pg.waitForTimeout(300);await pg.addScriptTag({path:root+'/tools/sim/harness.js'});if(process.env.PATCH)await pg.evaluate(process.env.PATCH);
 const TR=+(process.env.TR||20);
 const r=await pg.evaluate(([N,BIRD,CNT,TR])=>{R=R||__mk();Sc=Sc||__mk();Cam=Cam||__mk();const rs=[];
  for(let k=0;k<TR;k++){diff='M';start();S.sim=true;S.cdn=0;S.pl.forEach(q=>{q.ai=false;q.cfg=null});const p=S.pl[0];p.gold=1e9;p.life=1e6;
   /* 전봇대 N개를 한 덩어리로 이어 짓기(위쪽 줄부터) · 새는 무작위 칸에서 출발 → TR번 반복해 평균 */
   let placed=0;for(let y=3;y<ROWS&&placed<N;y++)for(let x=0;x<COLS&&placed<N;x++){actBuild(p.id,x,y,'pylon');if(p.grid[y][x])placed++}
   pyWires(p);const wires=(p.wires||[]).length;for(let i=0;i<CNT;i++)spawn(p,UB[BIRD],1);
   const us=p.units.slice(),hp0=us.reduce((a,u)=>a+u.hp,0);let steps=0,last=hp0;while(steps++<4000){step(.05);const cur=us.filter(u=>p.units.includes(u));if(!cur.length)break;last=cur.reduce((a,u)=>a+Math.max(0,u.hp),0)}
   const leaked=1e6-p.life;rs.push({placed,wires,hp0,dmg:hp0-(leaked>0?last:0),leaked,kill:leaked===0})}
  const m=f=>rs.reduce((a,r)=>a+f(r),0)/rs.length;return{bird:BIRD,n:CNT,pylons:rs[0].placed,wires:rs[0].wires,killRate:Math.round(100*m(r=>r.kill?1:0))+'%',avgLeak:+m(r=>r.leaked).toFixed(2),avgDmgPct:Math.round(100*m(r=>r.dmg/r.hp0))+'%',trials:rs.length}},[N,BIRD,CNT,TR]);
 console.log(JSON.stringify(r));await b.close()})();
