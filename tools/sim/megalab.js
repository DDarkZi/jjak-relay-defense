// 💎 v22.0 8,000G 새(mega) 실험실: 방어(공용 타워 N개 + 내 속성) 한 판에 새 한 마리를 보내 몇 초 버티는지·능력이 몇 번 걸렸는지 잼
// 사용: node tools/sim/megalab.js [판수=10] [새id,새id…(기본 전부)] [타워수=14]   환경변수 PATCH='JS'
const {chromium}=require('playwright'),path=require('path');const root=path.resolve(__dirname,'../..');
const [N0,IDS,TN0]=process.argv.slice(2),N=+N0||10,TN=+TN0||14;
const STUB="const __mk=()=>new Proxy(function(){},{get:(t,p)=>p===Symbol.toPrimitive?(()=>0):__mk(),apply:()=>__mk(),construct:()=>__mk(),set:()=>true});window.THREE=__mk();";
(async()=>{const b=await chromium.launch(),pg=await b.newPage();pg.setDefaultTimeout(0);pg.on('pageerror',e=>console.log('ERR',String(e).slice(0,200)));
 await pg.route('**/three.min.js',r=>r.fulfill({body:STUB,contentType:'application/javascript'}));await pg.route('**/fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+root+'/index.html');await pg.waitForTimeout(300);await pg.addScriptTag({path:root+'/tools/sim/harness.js'});if(process.env.PATCH)await pg.evaluate(process.env.PATCH);
 const r=await pg.evaluate(([N,IDS,TN])=>{R=R||__mk();Sc=Sc||__mk();Cam=Cam||__mk();const ids=IDS?IDS.split(','):U.filter(u=>u.mega).map(u=>u.id),out=[];
  let tw=0;const o=twApply;twApply=function(p,u,e){const n=o(p,u,e);tw+=n;return n};
  for(const id of ids){const b=UB[id];let esc=0,tt=0,hp=0,tws=0,lastOK=0;
   for(let k=0;k<N;k++){diff='M';start();S.sim=true;S.cdn=0;S.pl.forEach(q=>{q.ai=false;q.cfg=null});const p=S.pl[0];p.gold=1e9;p.life=1e6;p.tech=b.ord[0];p.tech2=b.ord[1];
    const com=T.filter(t=>t.d&&!t.pylon&&!t.snack&&!t.cctv&&!t.tech&&!t.combo&&!t.race&&t.c<=400),el=T.filter(t=>t.tech===b.ord[0]||t.tech===b.ord[1]);const pool=com.concat(el);
    let placed=0,g=0;while(placed<TN&&g++<400){const x=Math.floor(Math.random()*COLS),y=3+Math.floor(Math.random()*(ROWS-4)),t=pool[Math.floor(Math.random()*pool.length)];actBuild(p.id,x,y,t.id);placed=cnt(p.grid)}
    tw=0;const u=spawn(p,b,1);if(!u&&!p.units.length){continue}lastOK++;let t0=S.t;while(p.units.length&&S.t-t0<400&&!over)step(.05);const dt=S.t-t0;tt+=dt;if(p.life<1e6)esc++;tws+=tw}
   out.push({id,n:lastOK,escRate:+(esc/Math.max(1,lastOK)).toFixed(2),avgT:+(tt/Math.max(1,lastOK)).toFixed(1),twPerGame:+(tws/Math.max(1,lastOK)).toFixed(1),ok:techOK(S.pl[0],b)})}
  return out},[N,IDS,TN]);
 console.log(JSON.stringify(r,null,0).replace(/\},\{/g,'},\n{'));await b.close()})();
