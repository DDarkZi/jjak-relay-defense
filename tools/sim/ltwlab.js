// 🚦 v22.3 보내기 한도·목숨 훔치기 비교: node tools/sim/ltwlab.js 판수 "M,A" 출력.json
// 안(VARS): 이름 → 판 시작 전에 실행할 JS. 판 길이·판당 새 수·분당 보낸 수·첫 탈락·20분 넘긴 판 수
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const root=path.resolve(__dirname,'../..');
const N=+process.argv[2]||6,DS=(process.argv[3]||'M,A').split(','),OUT=process.argv[4]||'/tmp/ltwlab.json',PAR=+(process.env.PAR||4);
const VARS=JSON.parse(process.env.VARS||JSON.stringify({old:"BAL.skOn=0;BAL.lsK=0",lim:"BAL.skOn=1;BAL.lsK=0",limSteal:"BAL.skOn=1;BAL.lsK=.5",limStealHp:"BAL.skOn=1;BAL.lsK=.5;U.forEach(u=>{u.hp0=Math.round(u.hp0*1.15);if(u.sh0)u.sh0=Math.round(u.sh0*1.15)})"}));
const STUB="const __mk=()=>new Proxy(function(){},{get:(t,p)=>p===Symbol.toPrimitive?(()=>0):__mk(),apply:()=>__mk(),construct:()=>__mk(),set:()=>true});window.THREE=__mk();";
(async()=>{const br=await chromium.launch();const jobs=[];for(let k=0;k<N;k++)DS.forEach(d=>Object.keys(VARS).forEach(v=>jobs.push([d,v])));const res=[],errs=[];
 await Promise.all(Array.from({length:PAR},async()=>{
  while(jobs.length){const [d,v]=jobs.shift();const pg=await br.newPage();pg.setDefaultTimeout(0);pg.on('pageerror',e=>errs.push(String(e).slice(0,200)));
   await pg.route('**/three.min.js',r=>r.fulfill({body:STUB,contentType:'application/javascript'}));await pg.route('**/fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));await pg.route('**/*.glb',r=>r.abort());
   await pg.goto('file://'+root+'/index.html');await pg.waitForTimeout(250);await pg.addScriptTag({path:root+'/tools/sim/harness.js'});await pg.evaluate(VARS[v]);
   const r=await pg.evaluate(d=>{R=R||__mk();Sc=Sc||__mk();Cam=Cam||__mk();diff=d;const D=DIFF[d];
    const cf=(d==='A'?AIP.filter(a=>a.alpha&&!a.ret&&!a.labo).sort((x,y)=>(y.a3||0)-(x.a3||0)):AIP.filter(a=>!a.hell&&!a.aonly)).sort(()=>Math.random()-.5).slice(0,8);
    const gs=cf.map(c=>aiLearn({...mutG(c.g,.07),tech:c.g.tech,tech2:c.g.tech2,fav:c.fav,efav:c.g.efav,pn:c.n,fl:c.fl},c.alpha?0:D.learn||0,c.n));
    let sends=0;const o=recBuy;recBuy=(p,b)=>{sends++;return o(p,b)};
    S=null;over=false;start(gs);const cnt=[];let mx=0,lastS=-1,stT=0,stN=0;
    while(!over&&S.t<1500){const t0=performance.now();step(.05);stT+=performance.now()-t0;stN++;const s=Math.floor(S.t);if(s!==lastS){lastS=s;S.pl.forEach(p=>{if(p.alive){cnt.push(p.units.length);if(p.units.length>mx)mx=p.units.length}})}}
    recBuy=o;cnt.sort((a,b)=>a-b);const die=S.pl.map(p=>p.dieT||0).filter(x=>x>0).sort((a,b)=>a-b);
    return{d,t:Math.round(S.t),avg:+(cnt.reduce((a,b)=>a+b,0)/cnt.length).toFixed(1),p95:cnt[Math.floor(cnt.length*.95)]||0,mx,spm:+(sends/8/(S.t/60)).toFixed(1),first:Math.round(die[0]||0),stepMs:+(stT/stN).toFixed(2)}},d);
   r.v=v;res.push(r);console.log(JSON.stringify(r));fs.writeFileSync(OUT,JSON.stringify(res));await pg.close()}}));
 const g={};res.forEach(r=>{const k=r.d+' '+r.v;(g[k]=g[k]||[]).push(r)});const m=(a,f)=>a.reduce((s,r)=>s+r[f],0)/a.length,md=(a,f)=>{const x=a.map(r=>r[f]).sort((p,q)=>p-q);return x[Math.floor(x.length/2)]};
 console.log('\n안 | 판 | 판길이 평균(중앙) | 20분+ | 첫 탈락 | 판당 새 평균·상위5%·최대(중앙) | 분당 보낸 수 | step');
 for(const k of Object.keys(g).sort()){const a=g[k];console.log(k,'|',a.length,'|',(m(a,'t')/60).toFixed(1)+'분('+(md(a,'t')/60).toFixed(1)+')','|',a.filter(r=>r.t>=1200).length,'|',(m(a,'first')/60).toFixed(1)+'분','|',m(a,'avg').toFixed(1),m(a,'p95').toFixed(0),md(a,'mx'),'|',m(a,'spm').toFixed(0),'|',m(a,'stepMs').toFixed(2)+'ms')}
 console.log('errors',errs.length,errs.slice(0,3));await br.close()})();
