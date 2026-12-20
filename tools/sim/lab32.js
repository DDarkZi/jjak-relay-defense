// 🧪 v30.7 알파고 32칸 학습(사용자 12-20 '32가지 다양한 속성', 회의 팀4+제미나이 docs/meetings/2026-12-20-도입회의_알파고32_체력.md)
// 10조합 × 전략 3(I 인컴 스노우볼 · B 큰 새 한방 · F 요새) + 속공 물량러시 2칸 = 32칸.
// v20.8 실패(한 유전자에서 출발 → 약함)를 피하려고 칸마다 '그 조합의 기존 최고 알파고'에서 출발, 판마다 8자리 중 2자리는 기존 정규 알파고(기준선).
// 자식은 이번 세대 4판 이상 + 부모 누적 평균보다 0.3등 이상 좋을 때만 승계.
// 사용: node tools/sim/lab32.js 상태.json 세대 세대당판수
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const root=path.resolve(__dirname,'../..');
const [SF,GN0,K0]=process.argv.slice(2),GENS=+GN0||1,K=+K0||40,PAR=+(process.env.PAR||4);
const STUB="const __mk=()=>new Proxy(function(){},{get:(t,p)=>p===Symbol.toPrimitive?(()=>0):__mk(),apply:()=>__mk(),construct:()=>__mk(),set:()=>true});window.THREE=__mk();";
const TK=['fire','ice','thunder','wind','dark'],TN={fire:'화염',ice:'빙결',thunder:'뇌전',wind:'폭풍',dark:'독'};
const ST={I:{n:'인컴 스노우볼',r:{inc0:[100,140],incRate:[35,60],keep:[300,800],rush:[450,900]}},
 B:{n:'큰 새 한방',r:{uHeavy:[.7,1],uTier:[.75,1],big:[.6,1],burstK:[2,5],uShare:[.5,1]}},
 F:{n:'요새',r:{tw0:[9,14],twRate:[2.5,4],upAgg:[.6,1],def8:[.9,1.3],uShare:[.2,.5]}},
 R:{n:'속공 러시',r:{rush:[150,320],inc0:[30,75],uShare:[.7,1],uTier:[.2,.45]}}};
const clampS=(g,st)=>{for(const k in ST[st].r){const[a,b]=ST[st].r[k];g[k]=Math.max(a,Math.min(b,g[k]??(a+b)/2))}return g};
const fixT=(g,i,j)=>{g.tech=i+.5;g.tech2=j+.5;return g};
(async()=>{const br=await chromium.launch();const pages=[];for(let i=0;i<PAR;i++){const pg=await br.newPage();pg.setDefaultTimeout(0);
  await pg.route('**/three.min.js',r=>r.fulfill({body:STUB,contentType:'application/javascript'}));await pg.route('**/fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));await pg.route('**/*.glb',r=>r.abort());
  await pg.goto('file://'+root+'/index.html');await pg.waitForTimeout(300);await pg.addScriptTag({path:root+'/tools/sim/harness.js'});await pg.evaluate(()=>setTune({}));if(process.env.PATCH)await pg.evaluate(process.env.PATCH);pages.push(pg)}
 const GK=await pages[0].evaluate(()=>GK);const mut=(g,s)=>{const o={...g};for(const k in GK){const[a,b]=GK[k];if(o[k]==null)continue;o[k]=Math.max(a,Math.min(b,o[k]+(Math.random()+Math.random()+Math.random()-1.5)*2*s*(b-a)))}return o};
 const POOL=await pages[0].evaluate(()=>AIP.filter(a=>a.alpha&&!a.ret).map(a=>({n:a.n,g:mutG(a.g,0),fav:a.fav||{},fl:a.fl||{},a3:a.a3||0,labo:!!a.labo,ti:Math.floor(a.g.tech??9),tj:Math.floor(a.g.tech2??9)})));
 const REG=POOL.filter(a=>!a.labo);console.error('기존 알파고',POOL.length,'정규',REG.length);
 let st=fs.existsSync(SF)?JSON.parse(fs.readFileSync(SF)):null;
 if(!st){const slots=[];const seedOf=(i,j)=>{const m=POOL.filter(a=>(a.ti===i&&a.tj===j)||(a.ti===j&&a.tj===i));m.sort((x,y)=>(x.labo-y.labo)||(y.a3-x.a3));return m[0]||REG.find(a=>a.n==='알파 실험: 교훈 불바람 정석')||REG[0]};
  const add=(i,j,s)=>{const S0=seedOf(i,j);let g=fixT({...S0.g},i,j);clampS(g,s);slots.push({k:TK[i]+'+'+TK[j]+'-'+s,n:`알파 32: ${TN[TK[i]]}${TN[TK[j]]} ${ST[s].n}`,seed:S0.n,g,fav:S0.fav,fl:S0.fl,s:0,c:0,i,j,st:s})};
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(const s of 'IBF')add(i,j,s);add(0,1,'R');add(0,3,'R');
  st={gen:0,games:0,slots,log:[],reg:{}}}
 const save=()=>fs.writeFileSync(SF,JSON.stringify(st));
 for(let G=0;G<GENS;G++){const cand=[];st.slots.forEach((P,si)=>{cand.push({...P,si,par:1,gs:0,gc:0});const g=clampS(fixT(mut(P.g,.1),P.i,P.j),P.st);cand.push({...P,g,si,par:0,gs:0,gc:0})});
  let q=[];const next6=()=>{const o=[];while(o.length<6){if(!q.length)q=cand.map((_,i)=>i).sort(()=>Math.random()-.5);const k=q.shift();if(!o.includes(k))o.push(k)}return o};
  let left=K;await Promise.all(pages.map(async pg=>{while(left>0){left--;const seat=next6();const rg=REG.slice().sort(()=>Math.random()-.5).slice(0,2);
   const cf=[...seat.map(k=>({n:cand[k].n,g:cand[k].g,fav:cand[k].fav,fl:cand[k].fl})),...rg.map(a=>({n:a.n,g:a.g,fav:a.fav,fl:a.fl}))];const ord=cf.map((_,i)=>i).sort(()=>Math.random()-.5);
   let rk;try{rk=await pg.evaluate(cf=>{R=R||__mk();Sc=Sc||__mk();Cam=Cam||__mk();diff='A';const gs=cf.map(c=>aiLearn({...mutG(c.g,0),tech:c.g.tech,tech2:c.g.tech2,fav:c.fav||{},pn:c.n,fl:c.fl||{}},0,c.n));S=null;over=false;start(gs);
    while(!over&&S.t<1800)step(.05);const die=S.pl.map(p=>p.alive?1e9:p.dieT||0);return{r:die.map(x=>1+die.filter(y=>y>x).length),t:Math.round(S.t)}},ord.map(i=>cf[i]))}catch(e){console.error('ERR',String(e).slice(0,150));continue}
   const r=[];ord.forEach((ci,pos)=>{r[ci]=rk.r[pos]});seat.forEach((k,i)=>{cand[k].gs+=r[i];cand[k].gc++});rg.forEach((a,i)=>{const o=st.reg[a.n]=st.reg[a.n]||{s:0,c:0};o.s+=r[6+i];o.c++});st.games++;st.tsum=(st.tsum||0)+rk.t}}));
  let sw=0;st.slots=st.slots.map((P,si)=>{const pa=cand[2*si],ch=cand[2*si+1];const ps=P.s+pa.gs,pc=P.c+pa.gc,pm=ps/Math.max(1,pc),cm=ch.gs/Math.max(1,ch.gc);
   if(ch.gc>=4&&cm<pm-.3){sw++;return{...P,g:ch.g,s:ch.gs,c:ch.gc}}return{...P,s:ps,c:pc}});st.gen++;
  const avg=a=>(a.reduce((x,y)=>x+y,0)/Math.max(1,a.length)).toFixed(2);const regM=Object.values(st.reg);
  const line=`세대 ${st.gen}: 승계 ${sw}/32 · 누적 ${st.games}판 · 평균 게임 ${Math.round((st.tsum||0)/Math.max(1,st.games))}초 · 32칸 평균 ${avg(st.slots.map(P=>P.s/Math.max(1,P.c)))} · 기준 알파고 평균 ${(regM.reduce((a,o)=>a+o.s,0)/Math.max(1,regM.reduce((a,o)=>a+o.c,0))).toFixed(2)}`;st.log.push(line);console.log(line);save()}
 await br.close()})();
