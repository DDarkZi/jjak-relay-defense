/* 알 훔치기 '땅' 시험(js/eggland.js) 재기. node tools/sim/egllab.js 판 판수 난이도 ['코드'] — 쓰는 법·나오는 값은 egwlab.js와 같고 더해진 것:
   환경변수 LA·LB = 두 쪽의 가운데 땅 욕심(0~1, 안 주면 판마다 무작위), 한 판마다 자리를 바꿈 · 나오는 값 Z: 30초마다 [시각, 가운데 땅 0번, 4번] · zf 처음 가운데에 지은 때 [0번, 4번] · fz 60초에 가운데 타워가 셋 이상 많은 쪽 · sg 포위 횟수 · tb 타워 돈 */
const fs=require('fs'),p=require('path').join(__dirname,'egwlab.js');let s=fs.readFileSync(p,'utf8');
const sub=(a,b)=>{if(!s.includes(a))throw Error('egwlab.js가 바뀜: '+a.slice(0,60));s=s.replace(a,()=>b)};
sub("start(gs);if(!S.egw)","if(typeof EGL!=='undefined')EGL.lz=window.__lz;start(gs);if(!S.egw)");
sub("R=[],H=[],us={};","R=[],H=[],us={},Z=[],zn=p=>typeof EGL!=='undefined'&&EGL.on()?EGL.n(p):0;");
sub("if(S.t>=nx){nx+=30;","if(S.t>=nx){nx+=30;Z.push([Math.round(S.t),zn(a),zn(b)]);");
sub("plan:pl0,us,R,","plan:pl0,us,R,Z,lz:[a.lz,b.lz],zf:[a,b].map(p=>p.zlog?p.zlog[0][0]:null),sg:S.egw.sgN||0,bn:S.egw.bn||0,bw:S.egw.bw||0,ch:S.egw.ch||0,tb:[a,b].map(p=>Math.round(p.grid.flat().reduce((n,t)=>n+(t&&t.inv||0),0))),");
sub("console.log(w.__sim(","(w.__lz=LZ&&(i%2?[LZ[1],LZ[0]]:LZ)),console.log(w.__sim(");
sub("for(let i=0;i<N;i++)","const LZ=process.env.LA!=null||process.env.LB!=null?[+(process.env.LA??.5),+(process.env.LB??.5)]:null;for(let i=0;i<N;i++)");
module.paths=module.paths||[];const M=new (require('module'))(p,module);M.filename=p;M.paths=module.paths;M._compile(s,p);
