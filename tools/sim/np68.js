// 사용: node tools/sim/np68.js 판수 "M,A" 출력.json  (12-07 회의용 6인 vs 8인 비교)
// 6인 vs 8인: 같은 규칙으로 AI 판을 돌리고, 6인은 시작 때 2자리를 탈락 처리(빈 판은 새가 그냥 통과)
// 재는 것: 한 판 길이, 살아있는 판의 새 수(평균·최대, 상위 5%), step() 시간
const {chromium}=require('playwright'),fs=require('fs');const root=require('path').resolve(__dirname,'../..');
const N=+process.argv[2]||12,DS=(process.argv[3]||'M,A').split(','),PAR=4;
const STUB="const __mk=()=>new Proxy(function(){},{get:(t,p)=>p===Symbol.toPrimitive?(()=>0):__mk(),apply:()=>__mk(),construct:()=>__mk(),set:()=>true});window.THREE=__mk();";
(async()=>{const br=await chromium.launch();const jobs=[];DS.forEach(d=>{for(let k=0;k<N;k++){jobs.push([d,8]);jobs.push([d,6])}});const res=[],errs=[];
 await Promise.all(Array.from({length:PAR},async()=>{const pg=await br.newPage();pg.setDefaultTimeout(0);pg.on('pageerror',e=>errs.push(String(e).slice(0,200)));
  await pg.route('**/three.min.js',r=>r.fulfill({body:STUB,contentType:'application/javascript'}));await pg.route('**/fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));await pg.route('**/*.glb',r=>r.abort());
  await pg.goto('file://'+root+'/index.html');await pg.waitForTimeout(300);await pg.addScriptTag({path:root+'/tools/sim/harness.js'});await pg.evaluate(()=>setTune({}));
  while(jobs.length){const [d,np]=jobs.shift();const r=await pg.evaluate(([d,np])=>{R=R||__mk();Sc=Sc||__mk();Cam=Cam||__mk();diff=d;const D=DIFF[d];
    const cf=(d==='A'?AIP.filter(a=>a.alpha&&!a.ret&&!a.labo).sort((x,y)=>(y.a3||0)-(x.a3||0)):AIP.filter(a=>(!a.hell||d==='X'||d==='Z')&&!a.aonly)).sort(()=>Math.random()-.5);
    const pick=cf.slice(0,8).sort(()=>Math.random()-.5);
    const gs=pick.map(c=>aiLearn({...mutG(c.g,.07),tech:c.g.tech,tech2:c.g.tech2,fav:c.fav,efav:c.g.efav,pn:c.n,fl:c.fl},c.alpha?0:D.learn||0,c.n));
    S=null;over=false;start(gs);
    if(np===6){[3,7].forEach(i=>{const p=S.pl[i];p.alive=false;p.life=0;p.dieT=0.01})}/* 마주보는 두 자리 비움 */
    const cnt=[];let stT=0,stN=0,mx=0,lastS=-1;
    while(!over&&S.t<1800){const t0=performance.now();step(.05);stT+=performance.now()-t0;stN++;
      const s=Math.floor(S.t);if(s!==lastS){lastS=s;S.pl.forEach(p=>{if(p.alive){cnt.push(p.units.length);if(p.units.length>mx)mx=p.units.length}})}}
    cnt.sort((a,b)=>a-b);const avg=cnt.reduce((a,b)=>a+b,0)/cnt.length;
    return{d,np,t:Math.round(S.t),avg:+avg.toFixed(1),p95:cnt[Math.floor(cnt.length*.95)]||0,mx,stepMs:+(stT/stN).toFixed(3)}},[d,np]);
   res.push(r);console.log(JSON.stringify(r));fs.writeFileSync(process.argv[4]||'/tmp/np68.json',JSON.stringify(res))}}));
 fs.writeFileSync(process.argv[4]||'/tmp/np68.json',JSON.stringify(res));
 const g={};res.forEach(r=>{const k=r.d+' '+r.np+'인';(g[k]=g[k]||[]).push(r)});
 const m=(a,f)=>(a.reduce((s,r)=>s+r[f],0)/a.length);
 for(const k of Object.keys(g).sort()){const a=g[k];console.log(k,'판',a.length,'| 게임',(m(a,'t')/60).toFixed(1)+'분','| 판당 새 평균',m(a,'avg').toFixed(1),'상위5%',m(a,'p95').toFixed(0),'최대',m(a,'mx').toFixed(0),'| step',m(a,'stepMs').toFixed(2)+'ms')}
 console.log('errors',errs.length,errs.slice(0,3));await br.close()})();
