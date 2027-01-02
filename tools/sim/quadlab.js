// 4인 대전 재기: node tools/sim/quadlab.js 초 난이도목록 출력 [4|8|N]  (PATCH='JS'). 시간 동안 도는 만큼 판 수. N=숫자 대신 mixA,B: 한 판에 난이도 섞기(0·4번 A, 2·6번 B)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'../..');
const [SEC,DL,OUT,NP='4',MIX='']=process.argv.slice(2),DS=DL.split(',');
const STUB="const __mk=()=>new Proxy(function(){},{get:(t,p)=>p===Symbol.toPrimitive?(()=>0):__mk(),apply:()=>__mk(),construct:()=>__mk(),set:()=>true});window.THREE=__mk();";
(async()=>{const br=await chromium.launch(),pg=await br.newPage(),errs=[];pg.setDefaultTimeout(0);pg.on('pageerror',e=>errs.push(String(e).slice(0,200)));
 await pg.route('**/three.min.js',r=>r.fulfill({body:STUB,contentType:'application/javascript'}));await pg.route('**/fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));await pg.route('**/*.glb',r=>r.abort());
 await pg.goto('file://'+root+'/index.html');await pg.waitForTimeout(300);await pg.addScriptTag({path:root+'/tools/sim/harness.js'});await pg.evaluate(()=>setTune({}));if(process.env.PATCH)await pg.evaluate(process.env.PATCH);
 fs.writeFileSync(OUT,'');const end=Date.now()+SEC*1000;let k=0;
 while(Date.now()<end){const d=DS[k++%DS.length];const r=await pg.evaluate(([d,NP,MIX])=>{R=R||__mk();Sc=Sc||__mk();Cam=Cam||__mk();
   const mk=d=>{const D=DIFF[d];let cf=(d==='A'?AIP.filter(a=>a.alpha&&!a.ret&&!a.labo):AIP.filter(a=>(!a.hell||d==='X'||d==='Z')&&!a.aonly)).sort(()=>Math.random()-.5);return cf.slice(0,8).map(c=>{const g=aiLearn({...mutG(c.g,.07),tech:c.g.tech,tech2:c.g.tech2,fav:c.fav,efav:c.g.efav,pn:c.n,fl:c.fl},c.alpha?0:D.learn||0,c.n);g.dk=d;return g})};
   diff=d;const A=mk(d),B=MIX?mk(MIX):null,gs=A.map((a,i)=>B&&(i%8===2||i%8===6)?B[i]:a);S=null;over=false;if(NP==='4')QUAD.sim=1;else QUAD.sim=0;start(gs);S.st={td:{},ti:{},tn:{},us:{},un:{},ue:{},up:0};
   const sn=[];let nx=60;const P=S.pl.filter(p=>!p.off);while(!over&&S.t<1800){step(.05);if(S.t>=nx){sn.push([nx,...P.map(p=>p.alive?[Math.round(p.life),p.income,p.units.length]:0)]);nx+=60}}
   const die=P.map(p=>p.alive?1e9:p.dieT||0),rank=die.map(x=>1+die.filter(y=>y>x).length);
   return{d,np:P.length,t:Math.round(S.t),die:P.map(p=>p.dieT?Math.round(p.dieT):0),pl:P.map((p,i)=>({n:p.cfg.pn,dk:p.cfg.dk,rank:rank[i],inc:p.income})),sn,us:S.st.us,ue:S.st.ue}},[d,NP,MIX]);
  fs.appendFileSync(OUT,JSON.stringify(r)+'\n')}
 console.log(OUT,k,'판 오류',errs.length,errs.slice(0,3));await br.close();process.exit(0)})();
