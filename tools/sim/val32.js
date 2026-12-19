// 🧪 v30.7 알파고 32칸 검증: lab32.js 학습이 끝난 칸들을 '새 판'에서 기존 정규 알파고와 겨룸(학습 점수와 따로).
// 판마다 32칸 중 무작위 4칸 + 기존 정규 알파고 4명. 칸별·전체 평균 등수(낮을수록 강함)를 기존 정규 알파고 평균과 비교.
// 사용: node tools/sim/val32.js 상태.json 판수 [결과.json]   (ONLY=이름목록.json 이면 그 칸만)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const root=path.resolve(__dirname,'../..');
const [SF,N0,OUT]=process.argv.slice(2),N=+N0||64,PAR=+(process.env.PAR||4);
const STUB="const __mk=()=>new Proxy(function(){},{get:(t,p)=>p===Symbol.toPrimitive?(()=>0):__mk(),apply:()=>__mk(),construct:()=>__mk(),set:()=>true});window.THREE=__mk();";
(async()=>{const st=JSON.parse(fs.readFileSync(SF));const br=await chromium.launch();const pages=[];
 for(let i=0;i<PAR;i++){const pg=await br.newPage();pg.setDefaultTimeout(0);await pg.route('**/three.min.js',r=>r.fulfill({body:STUB,contentType:'application/javascript'}));await pg.route('**/fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));await pg.route('**/*.glb',r=>r.abort());
  await pg.goto('file://'+root+'/index.html');await pg.waitForTimeout(300);await pg.addScriptTag({path:root+'/tools/sim/harness.js'});await pg.evaluate(()=>setTune({}));if(process.env.PATCH)await pg.evaluate(process.env.PATCH);pages.push(pg)}
 const REG=await pages[0].evaluate(()=>AIP.filter(a=>a.alpha&&!a.ret&&!a.labo).map(a=>({n:a.n,g:mutG(a.g,0),fav:a.fav||{},fl:a.fl||{}})));
 const ONLY=process.env.ONLY?JSON.parse(fs.readFileSync(process.env.ONLY)):null;/* ONLY=이름 목록.json → 그 칸만(고른 뒤 다시 재기) */const S32=st.slots.filter(P=>!ONLY||ONLY.includes(P.n)).map(P=>({n:P.n,g:P.g,fav:P.fav,fl:P.fl}));const res={slot:{},reg:{},games:0,tsum:0};
 let q=[];const pick4=()=>{const o=[];while(o.length<4){if(!q.length)q=S32.map((_,i)=>i).sort(()=>Math.random()-.5);const k=q.shift();if(!o.includes(k))o.push(k)}return o};
 let left=N;await Promise.all(pages.map(async pg=>{while(left>0){left--;const a=pick4(),rg=REG.slice().sort(()=>Math.random()-.5).slice(0,4);
  const cf=[...a.map(k=>S32[k]),...rg];const ord=cf.map((_,i)=>i).sort(()=>Math.random()-.5);let rk;
  try{rk=await pg.evaluate(cf=>{R=R||__mk();Sc=Sc||__mk();Cam=Cam||__mk();diff='A';const gs=cf.map(c=>aiLearn({...mutG(c.g,0),tech:c.g.tech,tech2:c.g.tech2,fav:c.fav||{},pn:c.n,fl:c.fl||{}},0,c.n));S=null;over=false;start(gs);
   while(!over&&S.t<1800)step(.05);const die=S.pl.map(p=>p.alive?1e9:p.dieT||0);return{r:die.map(x=>1+die.filter(y=>y>x).length),t:Math.round(S.t)}},ord.map(i=>cf[i]))}catch(e){console.error('ERR',String(e).slice(0,150));continue}
  const r=[];ord.forEach((ci,pos)=>{r[ci]=rk.r[pos]});a.forEach((k,i)=>{const o=res.slot[S32[k].n]=res.slot[S32[k].n]||{s:0,c:0,w:0};o.s+=r[i];o.c++;if(r[i]===1)o.w++});
  rg.forEach((x,i)=>{const o=res.reg[x.n]=res.reg[x.n]||{s:0,c:0,w:0};o.s+=r[4+i];o.c++;if(r[4+i]===1)o.w++});res.games++;res.tsum+=rk.t;if(res.games%8===0)console.error('판',res.games)}}));
 const M=o=>{const v=Object.values(o),s=v.reduce((a,x)=>a+x.s,0),c=v.reduce((a,x)=>a+x.c,0),w=v.reduce((a,x)=>a+x.w,0);return{m:+(s/Math.max(1,c)).toFixed(2),c,win:+(w/Math.max(1,c)).toFixed(3)}};
 res.sum={slot:M(res.slot),reg:M(res.reg),t:Math.round(res.tsum/Math.max(1,res.games))};console.log(JSON.stringify(res.sum));
 Object.entries(res.slot).sort((a,b)=>a[1].s/a[1].c-b[1].s/b[1].c).forEach(([n,o])=>console.log((o.s/o.c).toFixed(2),o.c,o.w,n));
 if(OUT)fs.writeFileSync(OUT,JSON.stringify(res));await br.close()})();
