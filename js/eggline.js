/* 🥚 시험판: '알 훔치기' 둥지 줄서기(12-26 재미 회의). 기본 꺼짐. 켜기 ?egq=1 (?egq=2.2처럼 초를 바로 적어도 됨)
   알은 한 번에 한 마리만 집음 → 다음 새는 q초 뒤. 싼 새를 여덟 마리 넘게 한꺼번에 보내면 둥지 앞에 줄을 서고 그동안 타워에 맞음(숙련 삐약이 떼 승률 75·82% → 65·66%, 박치기와 함께 45·64%).
   큰 새는 한 번에 알을 여러 개 물어서 거의 안 걸림. 동점 연장엔 쉼. 두 쪽 같은 규칙. load: eggwar.js·eggfight.js 다음. 시뮬: egwlab.js … 'EGQ.q=1.5' */
/* m: 알을 하나 더 물 때마다 뒤 새가 더 기다리는 초(줄줄이 3개씩 물고 나가 몇 초 만에 다 털리던 것) */
const EGQ={sm:0,m:EGF2?1.5:0,q:(m=>m?(+m[1]===1?1.5:+m[1]):EGF2?1.5:0)(/[?&]egq=([\d.]+)/.exec(typeof location!=='undefined'?location.search:''))};
(function(){if(typeof EGW==='undefined'||typeof DUO==='undefined'||!DUO.on)return;
 const _es=escape;escape=function(p,u){if(!(EGQ.q>0)||!S||!S.egw||p.eggs===undefined||u.egb||S.egw.sd||typeof DK!=='undefined'&&DK.on&&!DK.wait/* 덱 모드도 줄 안 섬(사용자 12-31 '없애') */)return _es.apply(this,arguments);
  /* 눈에 익은 도둑: 방금 집은 것과 같은 종류가 이어서 오면 sm초씩(3번까지 쌓임) 더 기다림 → 한 새만 보내기를 막음 */const same=EGQ.sm>0&&p.nqL===u.bp.id;
  if(S.t<(p.nqT||0)+(same?EGQ.sm*Math.min(3,p.nqS||1):0)){if(!u.nqW){u.nqW=S.t;p.nqN=(p.nqN||0)+1}return 1}
  const r=_es.apply(this,arguments);if(r===1&&u.egb){p.nqT=S.t+EGQ.q+EGQ.m*(u.egb-1);p.nqS=p.nqL===u.bp.id?(p.nqS||1)+1:1;p.nqL=u.bp.id;u.nqW=0}return r};
 /* 그림: 기다리는 새를 둥지 문 쪽에 부채꼴로 세움(계산 자리는 그대로) */
 if(typeof document==='undefined')return;
 const wait=p=>p.units.filter(u=>u.nqW&&!u.egb&&u.hp>0).sort((a,b)=>a.nqW-b.nqW||a.id-b.id);EGQ.wait=wait;
 const _y=sync3;sync3=function(dt){if(!(EGQ.q>0)||!S||!S.egw||S.sim)return _y.apply(this,arguments);const K=[];for(const i of[0,DUO.opp]){const p=S.pl[i],w=wait(p);
   w.forEach((u,j)=>{K.push([u,u.x,u.y]);const row=j/5|0,n=Math.min(5,w.length-row*5),a=((j%5)-(n-1)/2)*.62,r=1.15+row*.75;u.x=NEST.X+Math.sin(a)*r;u.y=NEST.Y-Math.cos(a)*r});
   if(w.length>=3&&!(S.t<(p.nqM||0))){p.nqM=S.t+9;const M=EGW.M;EGW.M=false;try{const q={x:NEST.X,y:NEST.Y-2.1,id:-1,bp:w[0].bp};popTxt(i?{...q,x:COLS+.5-q.x,y:EGW.D-q.y}:q,'줄 서!')}catch(e){}EGW.M=M}}
  try{return _y.apply(this,arguments)}finally{for(const[u,x,y]of K){u.x=x;u.y=y}}};for(const k in _y)sync3[k]=_y[k];
})();
