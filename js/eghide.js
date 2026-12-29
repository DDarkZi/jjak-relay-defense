/* 👻 알 훔치기 은신(사용자 12-28 "은신 전체 은신이지", "각 새별 은신 퍼센트 있잖아"). 끄기 ?ehd=0
   새마다 정해진 은신 퍼센트(까마귀 50·유령 70·역병 75·뽀옹 80)는 그대로. 재는 자리만 고침: 카드 말대로 '상대 진영'의 몇 %까지로.
      예전엔 보낸 둥지부터 판 전체로 재서 까마귀 50%가 가운데 줄에서 끝나 상대 땅에선 못 숨었음. 제 땅에선 내내 숨음
      CCTV 안이거나 알을 물면 보임 — 원래 규칙 그대로
   새 표(U)는 다른 모드와 같이 쓰니 판을 시작할 때 바꾸고, 다른 판을 시작하거나 나가면 되돌림. load: egflock.js 다음, 시뮬(server/server.js)에도 */
const EHD={on:!/[?&]ehd=0/.test(typeof location!=='undefined'?location.search:'')};
(function(){if(typeof EGW==='undefined'||typeof DUO==='undefined'||!DUO.on||typeof EGN==='undefined'||!EGN.live)return;let sv=null;
 /* 가운데(두 땅이 만나는 곳)부터 상대 둥지까지의 f만큼 간 자리 */
 EHD.y=f=>{const m=EGW.D/2;return m+(NEST.Y-m)*f};
 EHD.set=function(v){if(v&&!sv){sv=[];for(const u of U)if(u.stealth>0&&u.stealth<1){sv.push([u,u.stealth,u.x]);u.stealth=EHD.y(u.stealth)/BH;if(u.x)u.x=u.x.replace('진영 절반','상대 땅 절반').replace('진영 70%','상대 땅 70%').replace('3/4까지','상대 땅 3/4까지')}}else if(!v&&sv){for(const[u,s,x]of sv){u.stealth=s;u.x=x}sv=null}};
 const _st=start;start=function(){EHD.set(0);const r=_st.apply(this,arguments);if(EHD.on&&EGN.live())EHD.set(1);return r};
 const _of=EGW.off;EGW.off=function(){EHD.set(0);return _of.apply(this,arguments)};
})();
