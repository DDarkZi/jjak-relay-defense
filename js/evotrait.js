/* 🔬 진화 나무의 연구소 특성·장비 효과(v42.0, 사용자 12-30 "타워 특성, 유닛 특성 연구소", "기본 새에 장착 템 업그레이드"). 표와 값은 js/evotree.js(N의 r·t·u, GR), 여기는 효과만
   - 저장된 숙련도(SV.ms)는 안 읽음: 두 쪽 모두 판에서 지은 연구소로만. 뽑기·확률 없음(네 번째 공격, 처음 일곱 방처럼 정해진 순서)
   - 특성 여부는 p.ev.tr(지금 켜진 갈래 이름 모음). 새는 태어날 때의 특성을 u.evt로 들고 나감 → 연구소를 바꾸면 다음 새부터
   - 수치는 EVX 한곳. load: evotree.js 다음, 시뮬(server/server.js)에도. 시험 smoke evo2 */
const EVX={krg:[1.4,2.3,4]/* 장비 입은 새를 잡으면 단계만큼 더(원래 싼 새라 안 올리면 장비 쪽만 상대에게 돈을 안 줌) */,kr:1.8/* 새를 잡고 받는 돈(두 쪽 똑같이): 방어로 버티는 쪽도 돈이 돌게 */,tow:1.1/* 이 모드의 타워 힘(두 쪽 모두): 방어 위주도 물량 위주만큼 통하게 */,bomb:{R:1,k:.22},big:{R:1.5,k:.4},pop:{R:1.3,k:.15},glue:.4,ice:{n:18,s:.9},guard:1.5,far:.6,first:2,sky:1.5,wind:1.4,dodge:4,lid:7,heal:{R:2,k:.2},smoke:{R:2.2,s:1.2,cd:4},magic:1};
(function(){if(typeof EVT==='undefined'||!EVT.live)return;const E=EVT,X=EVX,O=DUO.opp,live=E.live;
 /* 망원경: 타워 사거리. 원래 값(evr0)을 기억해 두고 켜고 끌 때마다 다시 */
 E.rng=p=>{const v=p.ev.tr.has('ts')?X.far:0;for(const r of p.grid)for(const t of r)if(t&&t.bp&&!t.gh&&t.d>0&&(t.evr||0)!==v){t.r+=v-(t.evr||0);t.evr=v}};
 /* 새가 태어날 때: 장비와 유닛 특성 */
 E.wear=(p,u,gk,gl)=>{const T=p.ev.tr;const hm=E.hm[u.bp.id];if(hm&&!u.cp){u.mh=(u.mh||u.hp)*hm;u.hp*=hm}const uh=p.ev.uh;if(uh>1&&!u.cp){u.mh=(u.mh||u.hp)*uh;u.hp*=uh}for(const k of['ua1','ua2','uh1','uh2','us1','us2'])if(T.has(k))u.evt=k;if(!gk)return;const g=E.GR[gk],i=gl-1;u.evg=gk;u.evl=gl;u.evr=X.krg[i];u.mh=(u.mh||u.hp)*g.hp[i];u.hp*=g.hp[i];if(g.sp)u.evk=g.sp[i];if(g.dr)u.evd=g.dr[i];if(g.eg)u.eve=g.eg[i]};
 {const f=EGW.want;EGW.want=function(u){const n=f.apply(this,arguments);return u.eve?Math.max(n,u.eve):n}}
 let ex=0;const near=(p,u,R,f)=>{for(const o of p.units.slice())if(o!==u&&o.hp>0&&Math.hypot(o.x-u.x,o.y-u.y)<=R)f(o)};
 const dead=(p,o,u)=>{u.evx=1;/* 불꽃놀이 */if(p.ev.tr.has('tb2')&&!ex){ex=1;try{near(p,u,X.pop.R,q=>dmgU(q,(u.mh||u.bp.hp)*X.pop.k,0,'ex'))}finally{ex=0}}
  if(u.evt==='uh2')near(p,u,X.heal.R,q=>{if(q.owner===u.owner){const m=q.mh||q.bp.hp;q.hp=Math.min(Math.max(m,q.hp),q.hp+Math.min(m*.5,(u.mh||u.bp.hp)*X.heal.k))}});
  if(u.evt==='us1'){let b=null,bd=X.smoke.R;p.grid.forEach((r,y)=>r.forEach((t,x)=>{if(!t||!(t.d>0)||t.gh&&!t.own||S.t<(t.evz||0))return;const d=Math.hypot(cellX(x,y)-u.x,cellY(y)-u.y);if(d<bd){bd=d;b=t}}));if(b){b=b.gh?b.own:b;b.dis=Math.max(b.dis||0,X.smoke.s);b.evz=S.t+X.smoke.cd}}};
 const _d=dmgU;dmgU=function(u,d,z,k){if(!u||!(d>0)||!live())return _d.apply(this,arguments);const o=S.pl[u.owner],p=S.pl[u.owner===0?O:0];if(!o||!o.ev)return _d.apply(this,arguments);const T=p.ev.tr,hit=k===undefined,al=u.hp>0;
  if(k!=='ex')d*=X.tow;if(u.evd)d*=1-u.evd;if(hit&&al){if(u.evt==='uh1'&&(u.evh=(u.evh||0)+1)<=X.lid||u.evt==='ua2'&&(u.evh=(u.evh||0)+1)%X.dodge===0)return 0}
  if(T.size&&al&&k!=='ex'){if(u.egb&&T.has('tg2'))d*=X.guard;if(u.bp.t==='A'&&T.has('ts2'))d*=X.sky;
   if(hit&&TWN&&TWN.p===p&&T.has('ts1')){const m=u.evf||(u.evf=new Set());if(!m.has(TWN.t)){m.add(TWN.t);d*=X.first}}
   if(hit&&T.has('tg')){u.slow=Math.max(u.slow,X.glue);if(T.has('tg1')&&(u.evc=(u.evc||0)+1)%X.ice.n===0)u.stun=Math.max(u.stun,X.ice.s)}}
  const r=_d.call(this,u,d,z,k);
  if(hit&&al&&!ex&&T.has('tb')&&!(TWN&&TWN.t.evs===S.t)){/* 한 번 쏠 때 폭발도 한 번 */if(TWN)TWN.t.evs=S.t;const b=T.has('tb1')?X.big:X.bomb;ex=1;try{near(p,u,b.R,q=>dmgU(q,d*b.k,0,'ex'))}finally{ex=0}}
  if(al&&u.hp<=0&&!u.evx)dead(p,o,u);return r};
 const _s=step;step=function(){const r=_s.apply(this,arguments);if(live()&&!over)for(const i of[0,O]){const p=S.pl[i];if(!p.ev)continue;const sky=p.ev.tr.has('ts2');for(const u of p.units){if(sky)u.seen=true;if(u.egb&&!u.evw){u.evw=1;if(u.evt==='ua1')u.evk=(u.evk||1)*X.wind;if(u.evt==='us2')u.ivT=Math.max(u.ivT||0,S.t+X.magic)}}}return r};
})();
