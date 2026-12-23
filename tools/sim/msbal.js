/* 실행: THREE_JS=three.min.js(r128) 경로, 8123 서버를 켠 뒤 node tools/sim/msbal.js */
/* 스테이지 판에서 숙련도 Lv15: 새 표 / 예전 표 / 숙련도 없음 비교 */
const {chromium}=require('playwright');const REP=+process.argv[2]||6,ST=[[1,2],[2,3],[4,3],[6,3],[8,3],[9,4]];
(async()=>{const b=await chromium.launch();const c=await b.newContext({serviceWorkers:'block'});await c.route('**/three.min.js',r=>r.fulfill({path:process.env.THREE_JS,contentType:'application/javascript'}));
const jobs=[];for(const V of (process.env.VS||'new,old,none').split(','))for(const s of ST)for(let k=0;k<REP;k++)jobs.push([V,s,k]);const out=[],er=new Set();
await Promise.all([...Array(4)].map(async()=>{while(jobs.length){const [V,[cc,ss],k]=jobs.shift(),p=await c.newPage();p.on('pageerror',e=>er.add(String(e)));await p.goto('http://localhost:8123/index.html?tns=0&bdg=0'+(V==='old'?'&ms3=0':''));await p.waitForTimeout(700);
 out.push(await p.evaluate(([cc,ss,V,k])=>{let s=1000+k*77+cc*13;Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  SV.ms={v:2,xp:{},pk:{}};if(V!=='none')Object.keys(MS_D).forEach((id,i)=>{SV.ms.xp[id]=msNeed(15);SV.ms.pk[id]=[0,1,2,3].map(j=>(i+j+k)%2);const z=[(i+k)%2,(i*3+k*5)%3,(i*2+k*7+1)%3];(SV.ms.br=SV.ms.br||{})[id]=[(i+k+1)%2,z,z.slice()]});
  diff='M';STG.auto=1;STG.pend=stgMake(cc,ss);start();S.sim=1;try{augClose()}catch(e){}S.cdn=0;const P=S.pl[0],q=AIP.filter(a=>!a.alpha&&!a.hell&&!a.aonly)[k%5];P.cfg=aiLearn({...q.g,fav:q.fav,fl:q.fl},DIFF.M.learn||0,q.n);
  const E=[['ice','fire'],['thunder','wind'],['dark','ice'],['fire','dark'],['wind','thunder'],['thunder','fire']][k%6];P.tech=E[0];P.tech2plan=E[1];const w0=Date.now();
  for(let i=0;i<60000&&!over;i++){step(.1);P.aiT+=.1;if(P.aiT>=DIFF.M.tick){P.aiT=0;try{aiTick(P)}catch(e){}}}
  return{V,st:(cc+1)+'-'+(ss+1),win:/클리어/.test($('eH').textContent),life:Math.max(0,P.life),er:typeof MS2!=='undefined'&&MS2.er,w:S.stg.wi/S.stg.d.W.length,ms:(Date.now()-w0)/S.t}},[cc,ss,V,k]));await p.close()}}));await b.close();
for(const V of (process.env.VS||'new,old,none').split(',')){const a=out.filter(o=>o.V===V);console.log(V.padEnd(5),'승',a.filter(x=>x.win).length+'/'+a.length,'목숨',(a.reduce((x,y)=>x+y.life,0)/a.length).toFixed(1),'계산 ms/게임초',(a.reduce((x,y)=>x+y.ms,0)/a.length).toFixed(1),ST.map(([x,y])=>{const q=a.filter(o=>o.st===(x+1)+'-'+(y+1));return(x+1)+'-'+(y+1)+' '+q.filter(o=>o.win).length+'/'+q.length+' '+(q.reduce((m,o)=>m+o.life,0)/q.length).toFixed(0)}).join(' · '))}
console.log('오류',[...er],[...new Set(out.map(o=>o.er).filter(Boolean))])})()
