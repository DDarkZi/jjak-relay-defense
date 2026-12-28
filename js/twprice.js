/* 🏗 알 훔치기 타워 값 규칙(사용자 12-28 '2번 좋아'). 시험판: 기본 꺼짐, 켜기 ?twp=1
   내 타워가 TWP.free개가 될 때까지 제값, 그다음부터 하나 더 지을 때마다 값이 TWP.up(원래 값의 비율)씩 오름. 업그레이드는 제값 그대로.
   둥지(벽)도 한 개로 셈. 철거하면 개수가 줄어 값도 다시 내려가고, 낸 돈의 70%를 돌려받음(원래 규칙) → 팔고 다시 짓기로 이득을 못 봄. 컴퓨터도 같은 규칙.
   개수는 refreshPaths 때 다시 셈(짓는 코드가 '칸에 놓고 → 돈 내고 → refreshPaths' 순서라, 그때그때 세면 살 때와 낼 때 값이 달라짐). load: eghide.js 다음, 시뮬(server/server.js)에도 */
const TWP={on:/[?&]twp=1/.test(typeof location!=='undefined'?location.search:''),free:25,up:.2,ai:1};
(function(){if(typeof EGN==='undefined'||!EGN.live)return;const live=()=>TWP.on&&S&&EGN.live();
 TWP.n=p=>{let n=0;for(const r of p.grid)for(const t of r)if(t&&t.bp&&!t.gh)n++;return n};
 TWP.k=p=>live()&&p?1+TWP.up*Math.max(0,(p.twN||0)+1-TWP.free):1;
 const _t=tcost;tcost=(p,b)=>{const k=TWP.k(p);return k===1?_t(p,b):Math.round(b.c*k/5)*5};
 const _m=mkR;mkR=(b,p)=>{const t=_m(b,p);if(live())t.inv=tcost(p,b);return t};
 const _r=refreshPaths;refreshPaths=function(p){const r=_r.apply(this,arguments);if(TWP.on&&p&&p.grid)p.twN=TWP.n(p);return r};
 /* 상점: 값이 오른 타워 칸은 값 글자 바탕을 빨갛게(새 글·안내는 안 띄움). 판을 나가면 원래대로 */
 if(typeof document!=='undefined'&&document.head&&typeof ui==='function'){const c=document.createElement('style');c.textContent='.sh button.twu>u{background:var(--u-rd,#DC2626);color:#fff}';document.head.appendChild(c);const _u=ui;ui=function(){const r=_u.apply(this,arguments);if(S&&!S.sim){const v=TWP.k(S.pl[0])>1;if(v!==TWP.sh){TWP.sh=v;T.forEach(t=>t.el&&t.el.classList.toggle('twu',v))}}return r}}
 /* 컴퓨터도 값을 견줌: 새 타워 하나(힘 1, 값 k배)보다 업그레이드(힘 ×1.6)가 이득이면 업그레이드 먼저, 돈이 모자라면 짓지 않고 모음. 벽·꼭 지을 것(forceB)은 그대로 */
 TWP.r=l=>.6*Math.pow(1.6,l-1)/(BAL.upk*l*(1+BAL.upg*(l-1)));
 const _b=buildT;buildT=function(p,g,wall){const k=TWP.k(p);if(TWP.ai&&k>1&&!wall&&!p.forceB){let up=0;for(const r of p.grid)for(const t of r)if(t&&t.bp&&!t.gh&&t.bp.d>0&&t.lv<4&&TWP.r(t.lv)>1/k)up++;if(up)return aiUp(p,{up:4})}return _b.apply(this,arguments)};
})();
