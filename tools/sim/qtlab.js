/* 물음표 상자 켬(AI가 염)/끔 비교: QT 시험판. ST='[[1,1]]' PORT=8123 node tools/sim/qtlab.js 판수 */
const {chromium}=require('playwright');const REP=+process.argv[2]||5,ST=JSON.parse(process.env.ST||'[[0,0],[0,2],[1,1],[1,3],[2,1],[2,3],[3,1],[3,3]]'),VS=(process.env.VS||'on,put,off').split(',');
(async()=>{const b=await chromium.launch();const c=await b.newContext({serviceWorkers:'block'});await c.route('**/three.min.js',r=>r.fulfill({path:process.env.THREE_JS,contentType:'application/javascript'}));
const jobs=[];for(const s of ST)for(let k=0;k<REP;k++)for(const V of VS)jobs.push([V,s,k]);const out=[],er=new Set();
await Promise.all([...Array(+process.env.PP||3)].map(async()=>{while(jobs.length){const [V,[cc,ss],k]=jobs.shift(),p=await c.newPage();p.on('pageerror',e=>er.add(String(e)));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load|favicon/.test(m.text()))er.add(m.text().slice(0,300))});await p.goto('http://localhost:'+(process.env.PORT||8133)+'/index.html?tns=0'+(V==='off'?'':'&qt=1'));await p.waitForTimeout(600);
 out.push(await p.evaluate(([cc,ss,V,k])=>{let s=1000+k*77+cc*13;Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  if(typeof FUN!=='undefined'){FUN.bot=1;QT.bot=V==='on'?1:V==='put'?2:0}
  diff='M';STG.auto=1;STG.pend=stgMake(cc,ss);start();S.sim=1;try{augClose()}catch(e){}S.cdn=0;const P=S.pl[0],q=AIP.filter(a=>!a.alpha&&!a.hell&&!a.aonly)[k%5];P.cfg=aiLearn({...q.g,fav:q.fav,fl:q.fl},DIFF.M.learn||0,q.n);
  const E=[['ice','fire'],['thunder','wind'],['dark','ice'],['fire','dark'],['wind','thunder'],['thunder','fire']][k%6];P.tech=E[0];P.tech2plan=E[1];const w0=Date.now();
  for(let i=0;i<60000&&!over;i++){step(.1);P.aiT+=.1;if(P.aiT>=DIFF.M.tick){P.aiT=0;try{aiTick(P)}catch(e){}}}
  return{V,st:(cc+1)+'-'+(ss+1),over,win:/클리어/.test($('eH').textContent),life:Math.max(0,P.life),uses:S.stg.qt?S.stg.qt.L.filter(o=>o.s).length:0,tb:S.stg.tb?(S.stg.tb.got||0)+1:0,w:S.stg.d.W.length,t:S.t}},[cc,ss,V,k]));await p.close()}}));await b.close();
const A=a=>a.reduce((x,y)=>x+y,0)/(a.length||1),sd=a=>{const m=A(a);return Math.sqrt(A(a.map(x=>(x-m)**2)))};
for(const [x,y] of ST){const n=(x+1)+'-'+(y+1);console.log(n,VS.map(V=>{const q=out.filter(o=>o.st===n&&o.V===V);return V+' 승'+q.filter(o=>o.win).length+'/'+q.length+' 목숨'+A(q.map(o=>o.life)).toFixed(1)+'±'+(sd(q.map(o=>o.life))/Math.sqrt(q.length)).toFixed(1)+' 별'+A(q.map(o=>o.win?o.life>=48?3:o.life>=24?2:1:0)).toFixed(1)+(V==='off'?'':' 누름/웨'+A(q.map(o=>o.uses/o.w)).toFixed(1)+' 보물'+q.filter(o=>o.tb).length)}).join(' | '))}
for(const V of VS){const q=out.filter(o=>o.V===V);console.log('전체',V,'승',q.filter(o=>o.win).length+'/'+q.length,'목숨',A(q.map(o=>o.life)).toFixed(1),'시간',A(q.map(o=>o.t)).toFixed(0),'안끝남',q.filter(o=>!o.over).length)}
console.log('오류',[...er])})()
