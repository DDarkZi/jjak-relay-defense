/* 🐦 알 훔치기 '뭉친 새 풀기'(사용자 12-28 "알 털러가서 너무 뭉쳐있던데"). 끄기 ?esp=0
   ① 둥지 문: 꾹 눌러 여러 마리를 보내면 0.15초마다 나와서 한 덩어리로 걸었음 → 같은 길로 가는 새는 앞 새가 G칸쯤 걸어간 뒤에 나옴(많이 밀리면 조금 더 촘촘히).
      돈·인컴은 누를 때 바로, 다른 길이나 하늘 새는 안 기다림. 두 쪽·컴퓨터 모두 같은 규칙
   ② 그래도 느려지는 타워 곁에서 겹친 새는 서로 밀어 옆으로 나란히 그림(많아야 M칸). 그림만이고 계산 자리·맞는 판정은 그대로. 혼자 걷는 새는 길 가운데 그대로
   ③ 둥지에서 차례를 기다리는 새(js/eggline.js 부채꼴)는 거기서 이미 벌려 세우니 뺌. load: egbig.js 다음, 시뮬(server/server.js)에도 */
const ESP={on:!/[?&]esp=0/.test(typeof location!=='undefined'?location.search:''),G:1.25,g0:.35,g1:1,D:.7,M:.5,k:9};
(function(){if(typeof EGW==='undefined'||typeof DUO==='undefined'||!DUO.on||typeof EGN==='undefined'||!EGN.live)return;const O=DUO.opp,live=()=>ESP.on&&!!S&&EGN.live();
 /* ① 둥지 문 */
 const _sp=spawn;spawn=function(t,b,ow,hp){if(!live()||hp!==undefined||ow===t.id)return _sp.apply(this,arguments);const n=t.units.length,r=_sp.apply(this,arguments),e=S.egw,Q=e.dq||(e.dq=[]),D=e.dt||(e.dt={}),N=t.units.splice(n);
  for(const u of N){if(u.gdF===S.t){t.units.push(u);continue}/* 꿀잡이새를 따라 길 중간에서 나온 새(js/early.js)는 문을 안 지남 */const k=ow+(u.bp.t==='A'?'A':'G'+u.ln),q=Q.filter(z=>z.k===k),at=Math.max(S.t,D[k]||0);D[k]=at+(u.bp.flock?.1:Math.max(ESP.g0,Math.min(ESP.g1,ESP.G/(u.bp.sp||1)))*(q.length>7?.6:1));if(at<=S.t&&!q.length)t.units.push(u);else Q.push({u,t:t.id,k,at})}return r};
 const _s=step;step=function(){if(live()&&!over&&S.egw.dq&&S.egw.dq.length)S.egw.dq=S.egw.dq.filter(q=>{if(q.at>S.t)return true;const p=S.pl[q.t],u=q.u;if(u.path){const c=nearCell(u.x,u.y);u.path=bfs(p.grid,c.x,c.y)||u.path;u.pi=0;u.lnP=null}/* 기다리는 사이 타워가 생겼을 수 있음 */u.t0=S.t;p.units.push(u);return false});return _s.apply(this,arguments)};
 /* ② 겹친 새 벌려 그리기 */
 if(typeof document==='undefined')return;
 ESP.push=function(L,dt){/* L: {u,x,y(판 하나로 맞춘 자리),a(하늘),s(크기)} */const n=L.length,s=Math.min(1,ESP.k*dt);
  for(const q of L){q.o=q.u.esO||(q.u.esO=[0,0]);q.f=[0,0]}
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=L[i],b=L[j];if(a.a!==b.a)continue;let dx=a.x+a.o[0]-b.x-b.o[0],dy=a.y+a.o[1]-b.y-b.o[1],d=Math.hypot(dx,dy);const D=ESP.D*(a.s+b.s)/2;if(d>=D)continue;
   if(d<.02){const g=(a.u.id*2.4+b.u.id)%6.28;dx=Math.cos(g);dy=Math.sin(g);d=1}const f=(D-Math.min(d,D))*.5+.02;dx=dx/d*f;dy=dy/d*f;a.f[0]+=dx;a.f[1]+=dy;b.f[0]-=dx;b.f[1]-=dy;a.c=b.c=1}
  for(const q of L){const o=q.o,k=q.c?.12:.5,x=o[0],y=o[1];o[0]+=(q.f[0]-x*k)*s;o[1]+=(q.f[1]-y*k)*s;const r=Math.hypot(o[0],o[1]);if(r>ESP.M){o[0]*=ESP.M/r;o[1]*=ESP.M/r}
   /* 옆으로 밀린 만큼은 '걸은 것'이 아니니 보는 방향(nestFace)에서 뺌 */const m=um.get(q.u.id),w=m&&m.userData;if(w&&w.nx!==undefined){w.nx+=o[0]-x;w.ny+=o[1]-y}}};
 const _y=sync3;sync3=function(dt){if(!S||!S.egw||S.sim||!live())return _y.apply(this,arguments);const L=[],K=[];
  for(const i of[0,O])for(const u of S.pl[i].units){if(u.hp<=0||u.nqW&&!u.egb||u.held||u.bp.flock)continue;L.push({u,i,x:i?COLS+.5-u.x:u.x,y:i?EGW.D-u.y:u.y,a:u.bp.t==='A'&&!(u.gr>0),s:Math.max(.8,Math.min(1.3,(um.get(u.id)||{scale:{y:1}}).scale.y))})}
  if(L.length<200)ESP.push(L,Math.min(.05,dt||0));
  for(const q of L)if(q.o){const u=q.u,m=q.i?-1:1;K.push([u,u.x,u.y]);u.x+=m*q.o[0];u.y+=m*q.o[1]}
  try{return _y.apply(this,arguments)}finally{for(const[u,x,y]of K){u.x=x;u.y=y}}};for(const k in _y)sync3[k]=_y[k];
})();
