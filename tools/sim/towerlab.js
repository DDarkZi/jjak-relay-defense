// 🏗 타워 비교 실험(v21.34): 같은 타워 9개를 3×3 덩어리로 짓고 4성(Lv.4)까지 올린 뒤, 새 N마리가 한꺼번에 지나갈 때의 피해를 잼
// 사용: node tools/sim/towerlab.js [새=ostrich] [마리수=20] [타워수=9]   (환경변수 TR=반복수 기본 10, PAR=동시 창 수 기본 3, ONLY=타워id,… 일부만)
// 결과: 피해율(처치+준 피해), 처치 수, 샌 새 수, 9개 4성 총 비용. 배치는 모든 타워가 똑같아요(가운데 3칸 × 3줄, 길은 양옆으로 열려 있음)
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');const root=path.resolve(__dirname,'../..');
const [BID,CNT0,N0]=process.argv.slice(2),BIRD=BID||'ostrich',CNT=+CNT0||20,N=+N0||9,TR=+(process.env.TR||10),PAR=+(process.env.PAR||3);
const STUB="const __mk=()=>new Proxy(function(){},{get:(t,p)=>p===Symbol.toPrimitive?(()=>0):__mk(),apply:()=>__mk(),construct:()=>__mk(),set:()=>true});window.THREE=__mk();";
(async()=>{const br=await chromium.launch();const pg0=await br.newPage();
 const boot=async pg=>{pg.setDefaultTimeout(0);pg.on('pageerror',e=>console.error('ERR',String(e).slice(0,160)));await pg.route('**/three.min.js',r=>r.fulfill({body:STUB,contentType:'application/javascript'}));await pg.route('**/fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
  await pg.goto('file://'+root+'/index.html');await pg.waitForTimeout(300);await pg.addScriptTag({path:root+'/tools/sim/harness.js'});if(process.env.PATCH)await pg.evaluate(process.env.PATCH)};
 await boot(pg0);const ids=await pg0.evaluate(()=>T.filter(b=>!b.race&&!b.hidden&&!['wall','snack','cctv'].includes(b.id)).map(b=>b.id));await pg0.close();
 const list=(process.env.ONLY?process.env.ONLY.split(','):ids),rows=[];
 await Promise.all(Array.from({length:PAR},async()=>{const pg=await br.newPage();await boot(pg);
  while(list.length){const id=list.shift();const r=await pg.evaluate(([id,BIRD,CNT,N,TR])=>{R=R||__mk();Sc=Sc||__mk();Cam=Cam||__mk();const rs=[];let name='',d4=0,cd=0,cost=0;
   for(let k=0;k<TR;k++){diff='M';start();S.sim=true;S.cdn=0;S.pl.forEach(q=>{q.ai=false;q.cfg=null});const p=S.pl[0],b=TB[id];name=b.n;p.gold=1e9;p.life=1e6;
    p.tech=b.combo?b.combo[0]:b.tech||'fire';p.tech2=b.combo?b.combo[1]:null;
    const g0=p.gold;let placed=0;const cells=[];for(let y=5;y<5+Math.ceil(N/3);y++)for(let x=2;x<5;x++)cells.push([x,y]);
    for(const[x,y]of cells){if(placed>=N)break;actBuild(0,x,y,id);if(p.grid[y][x])placed++}
    for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const t=p.grid[y][x];if(t&&t.bp.id===id)for(let u=0;u<3;u++)actUpg(0,x,y)}
    cost=Math.round(g0-p.gold);const t0=p.grid[5][2]||p.grid[5][3];if(t0){d4=t0.d;cd=t0.bp.cd}
    for(let i=0;i<CNT;i++)spawn(p,UB[BIRD],1);const us=p.units.slice(),hp0=us.reduce((a,u)=>a+u.hp,0),fin=new Map();let steps=0;
    while(steps++<4000){step(.05);us.forEach(u=>{if(!fin.has(u)&&!p.units.includes(u))fin.set(u,u.hp)});if(fin.size>=us.length)break}
    us.forEach(u=>{if(!fin.has(u))fin.set(u,u.hp)});let esc=0,rem=0;fin.forEach(h=>{if(h>0){esc++;rem+=h}});
    rs.push({placed,hp0,dmgPct:100*(hp0-rem)/hp0,kills:us.length-esc,esc})}
   const m=f=>rs.reduce((a,r)=>a+f(r),0)/rs.length;return{id,name,placed:rs[0].placed,d4,cd,cost,dmgPct:m(r=>r.dmgPct),kills:m(r=>r.kills),esc:m(r=>r.esc)}},[id,BIRD,CNT,N,TR]);
   rows.push(r);console.error('done',rows.length)}}));
 rows.sort((a,b)=>b.dmgPct-a.dmgPct);fs.writeFileSync(process.env.OUT||('/tmp/towerlab_'+BIRD+'.json'),JSON.stringify(rows));
 console.log(`| 순위 | 타워 | 지은 수 | 4성 한 발 | 간격(초) | 9개 총 비용 | 피해율 | 처치 | 샌 새 | 1000G당 피해율 |\n|---|---|---|---|---|---|---|---|---|---|`);
 rows.forEach((r,i)=>console.log(`| ${i+1} | ${r.name} | ${r.placed} | ${r.d4} | ${r.cd} | ${r.cost.toLocaleString()}G | ${r.dmgPct.toFixed(1)}% | ${r.kills.toFixed(1)} | ${r.esc.toFixed(1)} | ${(r.dmgPct/(r.cost/1000)).toFixed(2)} |`));
 await br.close()})();
