/* 🗺 v39.6 알 훔치기 큰 판(사용자 12-27 "2줄 늘리고, 알 개수와 서로의 인컴을 보여주는 부분을 다른 곳에 분배해서 상점과 게임 맵이 더 많이 가져가", "알 둥지에 알 개수가 보이니까 빼도 될 것 같아"). 끄기 ?egv=0
   - 넓은 판 11×14 → 11×16칸(두 쪽이 똑같아야 해서 늘릴 땐 2줄씩). 둥지에서 둥지로(?eg3 기본)일 때만
   - 위쪽 이름 줄(#duoV)을 없앰: 알 개수 = 둥지 옆 숫자, 내 인컴·상대 인컴 = 돈 옆 한 칸에 위아래로(#egI, 심사 12-27: 흩어 놓으니 비교가 어려움), 시계 = 판 왼쪽 위 구석, 상대 속성 = 판 오른쪽 위 구석(타워를 못 짓는 둥지 줄 위). 생긴 높이는 판과 상점이 나눠 가짐(css/egbig.css)
   - #duoV는 지우지 않고 자리만 옮김: 덱 시험판의 '상대 덱 보기'(.op 누르기)·특기 그림(.dmsk)이 그대로 여기 붙음
   load: egteam.js 다음. smoke egv */
const EGV={on:!/[?&]egv=0/.test(typeof location!=='undefined'?location.search:''),R:8,r0:null,
 /* 규칙이 켜져 있으면 칸 수를 맞춤(판을 만들기 바로 전마다) */fit(){const L=EGW.L[1];if(EGV.r0===null)EGV.r0=L.R;const k=EGV.on&&typeof EGN!=='undefined'&&EGN.on;L.R=k?EGV.R:EGV.r0;return!!k}};
(function(){if(typeof EGW==='undefined'||typeof DUO==='undefined'||!DUO.on)return;
 {const b=EGW.board;EGW.board=function(){EGV.fit();return b.apply(this,arguments)}}
 {const v=EGW.view;EGW.view=function(){const g=$('game');if(g)g.classList.toggle('egv',!!(EGV.fit()&&S&&S.egw&&S.egw.k===1));return v.apply(this,arguments)}}
 /* 상대 인컴: #egI의 마지막 자식은 내 인컴이어야 해서(eggwar.js hud) 그 앞에 넣음 */
 {const h=hud;hud=function(){const r=h.apply(this,arguments);if(S&&S.egw&&!S.sim){const I=$('egI'),g=$('game');if(I&&g.classList.contains('egv')){let o=I.querySelector('.egO');if(!o){o=document.createElement('small');o.className='egO';I.insertBefore(o,I.lastChild)}const v='상대 +'+S.pl[DUO.opp].income;if(o.textContent!==v)o.textContent=v}}return r}}
 {const o=EGW.off;EGW.off=function(){const g=$('game');if(g&&g.classList)g.classList.remove('egv');return o.apply(this,arguments)}}
 {const c=EGW.cam;EGW.cam=function(w,h){const g=$('game');if(g&&g.style)g.style.setProperty('--egm',Math.round(h)+'px');return c.apply(this,arguments)}}
})();
