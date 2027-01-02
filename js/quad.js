/* 🔷 v44.0 4인 대전(사용자 01-02 "8인대전은 4인대전으로 개발해"). 회의 docs/meetings/2027-01-03-4인대전.md. 예전 8인으로 시험 ?p8=1
   - 판은 8칸 그대로 두고 0·2·4·6번만 살려 둠(2인 대전과 같은 방법). 손님 화면은 2칸씩만 돌아서 온라인도 그대로 맞음(js/net.js rot)
   - 화면 번호는 seatNo(1~4, game.js), 둥근 지도는 네 조각(js/vs8.js의 VS8.n·VS8.at)
   - 시뮬(start(gs))은 QUAD.sim=1일 때만 4인 → 알파고 학습·예전 도구는 8인 그대로
   - 수치를 바꿀 땐 QUAD.bal: step 동안만 BAL에 끼우고 되돌림(8인·2인·스테이지에 안 샘)
   load: duo.js 다음, flock8.js·net.js 앞(서버 server.js 목록에도 있음) */
const QUAD={on:!/[?&]p8=1/.test(typeof location!=='undefined'?location.search:''),sim:0,w:0,L:[0,2,4,6],
 /* 난이도별: late1·late2 = 탈출 피해가 2배·3배가 되는 때, mig0 = 철새 대이동 시작(BAL은 420·540·600) */
 bal:{}};
QUAD.want=sim=>!!(QUAD.w&&(!sim||QUAD.sim));
QUAD.n=()=>QUAD.on?4:8;
/* 살려 둘 세 자리(2·4·6)에 앞에서 뽑힌 컴퓨터 셋을 앉힘: 헬·어려움은 센 성향이 앞에 옴 */
QUAD.seat=cf=>{const a=cf.splice(0,7),o=[a[3],a[0],a[4],a[1],a[5],a[2],a[6]].filter(Boolean);cf.unshift(...o)};
/* 나머지 네 자리를 비움 */
QUAD.init=()=>{S.pl.forEach((p,i)=>{if(!(i&1))return;p.alive=false;p.ai=false;p.cfg=null;p.units=[];p.grid.forEach(r=>r.fill(null));p.life=0;p.dieT=0;p.hero=null;p.name='';p.off=1});if(typeof REC!=='undefined'&&REC){REC.np=4;REC.ai=REC.ai.map((n,i)=>i&1?null:n)}};
(function(){const _s=start;start=function(gs){QUAD.w=QUAD.on&&!DUO.pend&&!(typeof STG!=='undefined'&&STG.pend)?1:0;try{const r=_s.apply(this,arguments);if(S&&S.four){QUAD.init();if(!S.sim)try{ui()}catch(e){}}return r}finally{QUAD.w=0}};
 const _t=step;step=function(){if(!S||!S.four)return _t.apply(this,arguments);const n=QUAD.bal[diff]||{},b={};for(const k in n){b[k]=BAL[k];BAL[k]=n[k]}try{return _t.apply(this,arguments)}finally{Object.assign(BAL,b)}}})();
