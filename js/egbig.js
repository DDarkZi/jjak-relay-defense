/* 🗺 v39.6 알 훔치기 큰 판(사용자 12-27 "2줄 늘리고, 알 개수와 서로의 인컴을 보여주는 부분을 다른 곳에 분배해서 상점과 게임 맵이 더 많이 가져가", "알 둥지에 알 개수가 보이니까 빼도 될 것 같아"). 끄기 ?egv=0
   - 넓은 판 11×14 → 11×16칸(두 쪽이 똑같아야 해서 늘릴 땐 2줄씩). 둥지에서 둥지로(?eg3 기본)일 때만
   - 위쪽 이름 줄(#duoV)을 없앰: 알 개수 = 둥지 옆 숫자. 내 인컴·상대 인컴·시계 = 맨 위 안내 칸(사용자 12-27 "알을 훔쳐라 저기에 인컴이랑 사용해") → 판 구석에는 아무것도 안 얹음. 안내 말은 예전처럼 같은 칸에 잠깐 덮였다가 사라짐. '다음 할 일'(#nxt)은 이 모드에서 뺌(v39.8, 사용자 "왜 필요해" → 완전히 없애기): 칸·탭 노란 점 둘 다. 스테이지·8인은 그대로
   - #duoV는 지우지 않고 자리만 옮김: 덱 시험판의 '상대 덱 보기'(.op 누르기)·특기 그림(.dmsk)이 그대로 여기 붙음
   load: egteam.js 다음. smoke egv */
const EGV={on:!/[?&]egv=0/.test(typeof location!=='undefined'?location.search:''),R:8,r0:null,
 /* 규칙이 켜져 있으면 칸 수를 맞춤(판을 만들기 바로 전마다) */fit(){const L=EGW.L[1];if(EGV.r0===null)EGV.r0=L.R;const k=EGV.on&&typeof EGN!=='undefined'&&EGN.on;L.R=k?EGV.R:EGV.r0;return!!k}};
(function(){if(typeof EGW==='undefined'||typeof DUO==='undefined'||!DUO.on)return;
 {const b=EGW.board;EGW.board=function(){EGV.fit();return b.apply(this,arguments)}}
 {const v=EGW.view;EGW.view=function(){const g=$('game');if(g)g.classList.toggle('egv',!!(EGV.fit()&&S&&S.egw&&S.egw.k===1));return v.apply(this,arguments)}}
 const on=()=>$('game').classList.contains('egv'),cell=c=>document.querySelector('#duoV .dus.'+c);
 /* '다음 할 일' 끄기: 칸은 css로 숨기고, 탭의 노란 점도 안 뜨게 빈 말을 돌려줌 */
 if(typeof U35!=='undefined'&&U35.next){const n=U35.next;U35.next=function(){return S&&S.egw&&!S.sim&&on()?['','wait',null,{s:' '}]:n.apply(this,arguments)}}
 /* 칸 글: 큰 숫자만(이름은 css). 아래 초록 줄 = 다음 인컴까지 */
 {const d=duoHud;duoHud=function(){const r=d.apply(this,arguments);if(S&&S.egw&&!S.sim&&on())for(const[i,c]of[[0,'me'],[DUO.opp,'op']]){const e=cell(c),m=e&&e.querySelector('small'),v='+'+S.pl[i].income;if(m&&m.textContent!==v)m.textContent=v}return r}}
 {const h=hud;hud=function(){const r=h.apply(this,arguments);if(S&&S.egw&&!S.sim&&on()){const e=cell('me');if(e)e.style.setProperty('--q',Math.round(Math.min(1,S.inc/TICK)*100)+'%')}return r}}
 /* 안내 말이 떠 있는 동안 .ntc: 인컴·시계가 한 줄로 줄어 위에 남음(사용자 12-28 "답답해") */
 const nt=()=>{const b=$('stgB'),v=e=>e&&e.style.display==='block';return!!(G().classList.contains('ispt')||v($('toast'))||v($('tip'))||b&&b.classList.contains('on')&&getComputedStyle(b).visibility==='visible')},G=()=>$('game');EGV.note=()=>{const g=G(),k=!!(S&&S.egw&&!S.sim&&on()&&nt());if(g.classList.contains('ntc')!==k)g.classList.toggle('ntc',k)};
 {const y=sync3;sync3=function(){const r=y.apply(this,arguments);if(!S||!S.sim)EGV.note();return r};for(const k in y)sync3[k]=y[k]}
 /* 저절로 느는 돈 '+N'도 내 인컴 칸에서 */
 if(typeof EGN!=='undefined'&&EGN.fxI){const f=EGN.fxI;EGN.fxI=function(a){const r=f.apply(this,arguments),c=on()&&cell('me');if(c){let e=c.querySelector('.egp');if(!e){e=document.createElement('i');e.className='egp';c.append(e)}e.textContent='+'+a;e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}return r}}
 {const o=EGW.off;EGW.off=function(){const g=$('game');if(g&&g.classList)g.classList.remove('egv','ntc');document.querySelectorAll('#duoV .dus').forEach(e=>{e._k=null});document.querySelectorAll('#duoV .egp').forEach(e=>e.remove());return o.apply(this,arguments)}}
 {const c=EGW.cam;EGW.cam=function(w,h){const g=$('game');if(g&&g.style)g.style.setProperty('--egm',Math.round(h)+'px');return c.apply(this,arguments)}}
})();
