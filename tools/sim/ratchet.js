// 🔧 래칫(개선 유지·나쁘면 폐기) 도구 — 밸런스 수치 후보를 시뮬로 비교해 '오차를 넘게 좋아졌을 때만' 채택
// 사용: node tools/sim/ratchet.js 설정.json [장부.json]   (예: node tools/sim/ratchet.js tools/sim/ratchet/pylon.json)
// 설정 예: {"cmd":"node tools/sim/pylab.js 9 pigeon 5","metric":{"json":"avgDmgPct"},"goal":"target","target":40,"reps":6,
//           "margin":2,"base":"","candidates":[{"id":"am2","patch":"BAL.py.am=2"},{"id":"am1.7","patch":"BAL.py.am=1.7"}]}
//  - cmd: 한 번 돌리는 시뮬 명령(PATCH 환경변수로 후보 수치가 들어가요: pylab·vs7·report 모두 지원)
//  - metric: {"json":"키"}(마지막 JSON 줄의 값, % 제거) 또는 {"regex":"정규식(숫자 1개 캡처)"}
//  - goal: min(작을수록 좋음) · max(클수록 좋음) · target(target 값에 가까울수록 좋음)
//  - 방식: 기준(base)부터 후보를 차례로 비교 → 현재 최고보다 margin×오차 넘게 좋으면 채택(patch가 누적됨), 아니면 폐기
//  - 장부(기본 설정파일 옆 .ledger.json)에 한 번 돌릴 때마다 저장 → 컨테이너가 죽어도 같은 명령으로 이어서 돌아요
const fs=require('fs'),cp=require('child_process'),path=require('path');
const cfgPath=process.argv[2];if(!cfgPath){console.log('사용: node tools/sim/ratchet.js 설정.json [장부.json]');process.exit(1)}
const cfg=JSON.parse(fs.readFileSync(cfgPath,'utf8')),root=path.resolve(__dirname,'../..');
const ledPath=process.argv[3]||cfgPath.replace(/\.json$/,'')+'.ledger.json';
const led=fs.existsSync(ledPath)?JSON.parse(fs.readFileSync(ledPath,'utf8')):{runs:{}};
const reps=cfg.reps||5,margin=cfg.margin??2,PAR=+(process.env.PAR||2),goal=cfg.goal||'min';
const save=()=>fs.writeFileSync(ledPath,JSON.stringify(led,null,1));
const parse=out=>{const m=cfg.metric||{};if(m.regex){const r=out.match(new RegExp(m.regex));return r?+r[1]:NaN}
 const L=out.trim().split('\n').reverse().find(l=>l.trim().startsWith('{'));if(!L)return NaN;const v=JSON.parse(L)[m.json];return typeof v==='string'?parseFloat(v):+v};
const runOne=patch=>new Promise(res=>cp.exec(cfg.cmd,{cwd:root,env:{...process.env,PATCH:patch},maxBuffer:1e8,timeout:(cfg.timeoutSec||900)*1000},(e,so)=>res(parse(String(so||'')))));
async function measure(id,patch){const key=id,have=led.runs[key]=led.runs[key]||{patch,v:[]};const todo=Math.max(0,reps-have.v.length);
 const q=Array.from({length:todo},()=>0);let i=0;await Promise.all(Array.from({length:Math.min(PAR,todo)},async()=>{while(i++<todo){const v=await runOne(patch);if(!isNaN(v)){have.v.push(v);save()}else console.log('  (결과를 못 읽음:',id,')')}}));
 const v=have.v,n=v.length,mean=v.reduce((a,b)=>a+b,0)/Math.max(1,n),se=n>1?Math.sqrt(v.reduce((a,b)=>a+(b-mean)**2,0)/(n-1)/n):0;return{id,patch,n,mean,se}}
const score=m=>goal==='min'?m.mean:goal==='max'?-m.mean:Math.abs(m.mean-cfg.target);
const f=x=>x.toFixed(2);
(async()=>{console.log(`🔧 래칫 시작: ${cfg.cmd} · ${goal}${goal==='target'?' '+cfg.target:''} · 후보당 ${reps}회 · 기준 오차 ×${margin}`);
 let best=await measure('기준',cfg.base||'');console.log(`기준: ${f(best.mean)} ±${f(best.se)} (n=${best.n})`);const log=[];
 for(const c of cfg.candidates||[]){const m=await measure(c.id,(best.patch?best.patch+';':'')+c.patch);const gain=score(best)-score(m),err=Math.sqrt(best.se**2+m.se**2);const ok=gain>margin*err&&gain>0;
  console.log(`${ok?'✅ 채택':'❌ 폐기'} ${c.id}: ${f(m.mean)} ±${f(m.se)} (n=${m.n}) · 좋아진 정도 ${f(gain)} (오차 ${f(err)})`);log.push({id:c.id,mean:m.mean,se:m.se,ok});if(ok)best={...m,id:best.id+'+'+c.id}}
 console.log('\n=== 결과 ===\n채택된 누적 수치(PATCH):',best.patch||'(없음, 기준 그대로)');console.log('표본이 작으면 같은 명령을 한 번 더 돌려(장부에 쌓임: reps를 늘리고 다시 실행) 방향이 같은지 확인하세요.')})();
