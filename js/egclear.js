/* 👀 v43.2 알 훔치기 '처음 봐도 알게, 한눈에'(01-01 제미나이 심사: 처음 6.8·5.8, 전투 화면 5.5·4.2). 끄기 ?egr=0. 그림·글만 바꿈(규칙·수치·난수 그대로), 판 위에 새로 얹는 것 없음
   ① 편 발판을 더 크게(EGR.pad) — 다섯 답 중 네 답이 첫째로 꼽음 ② 덱 모드도 타워 색을 차분하게(진화 나무와 같은 방법, E.calm) → 새가 먼저 보임
   ③ 덱 모드 상점: 아래에 비던 자리만큼 칸을 키움(한 줄 7칸 그대로) ④ 첫 설명을 이 모드 것 세 장으로(전엔 8인 대전 설명 5장), 모드마다 처음 한 번
   ⑤ 나무엔 속성이 없는데 '상대 인컴' 옆에 속성 그림이 뜨던 것 없앰 ⑥ 둘레 단추 테 = 역할 색(css/egbig.css) ⑦ '유동 수비형의 ○○ 접근!' → '상대 ○○ 접근!'. load: nestcard.js 다음. smoke egr */
const EGR={on:!/[?&]egr=0/.test(typeof location!=='undefined'?location.search:''),pad:1.2,cardMax:86,bush:.5};
(function(){if(!EGR.on||typeof EGW==='undefined'||typeof DUO==='undefined'||typeof document==='undefined')return;
 const egg=()=>!!(S&&S.egw&&!S.sim),deck=()=>!!(egg()&&typeof DK!=='undefined'&&DK.on&&!S.pl[0].ev);
 if(typeof ETM!=='undefined'){ETM.r*=EGR.pad;ETM.col=[0x1cf07c,0xff2020]/* 땅의 초록·빨강보다 훨씬 밝게 */}
 if(typeof EVT!=='undefined'&&EVT.calmX)EVT.calmX=deck;
 /* 판 둘레 덤불을 어둡게: 판과 새가 먼저 보임 */{const t=EGW.tile;EGW.tile=function(c,r,b){const q=t.apply(this,arguments);return b?q:q.map(v=>v*EGR.bush)}}
 /* 덱 모드도 물고 가는 알을 크게(1.2배, 나무 모드는 1.3배) */if(typeof EPL!=='undefined')EPL.eggX=deck;
 /* 상점 칸 키우기: 보이는 칸 수로 줄 수를 세고, 남는 높이를 나눠 가짐(55~86px). 작은 폰처럼 남는 자리가 없으면 예전 그대로 */
 const G=$('game');EGR.fit=()=>{const o=deck()&&G.classList.contains('s3')&&G.classList.contains('egw1');for(const id of['shA0','shB','shU']){const e=$(id);if(!e)continue;if(!o){if(e._eh){e._eh=0;e.style.removeProperty('--ch');e.classList.remove('chb')}continue}if(!e.offsetParent)continue;
   const n=[...e.children].filter(c=>c.style.display!=='none'&&c.offsetParent).length,r=Math.max(2,Math.ceil(n/7)),c=getComputedStyle(e),H=e.clientHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom),g=parseFloat(c.rowGap)||4,h=Math.min(EGR.cardMax,Math.floor((H-g*(r-1))/r)),v=h>=61?h:0;if(e._eh!==v){e._eh=v;e.classList.toggle('chb',!!v);v?e.style.setProperty('--ch',v+'px'):e.style.removeProperty('--ch')}}};
 {const u=ui;ui=function(){const r=u.apply(this,arguments);if(S&&!S.sim)EGR.fit();return r}}
 for(const t of['t1','t2']){const e=$(t),f=e&&e.onclick;if(f)e.onclick=function(){const r=f.apply(this,arguments);EGR.fit();return r}}
 /* 접근 안내 */
 EGR.say=m=>typeof m==='string'&&/접근!$/.test(m)?m.replace(S.pl[DUO.opp].name+'의 ','상대 '):m;{const f=toast;toast=function(m){if(egg())arguments[0]=EGR.say(m);return f.apply(this,arguments)}}
 /* 첫 설명 세 장. 그림은 게임 안 새 사진 */
 const ph=k=>{try{if(!DXC['s_'+k])thumbOne(k)}catch(e){}return DXC['s_'+k]?`<img src="${DXC['s_'+k]}" alt="">`:''},pic=(...a)=>`<span class="egT">${a.map(([k,t,c])=>k==='>'?'<em></em>':`<span class="${c||''}">${/^[a-z]+$/.test(k)?si(k):ph(k)}${t?`<small>${t}</small>`:''}</span>`).join('')}</span>`;
 EGR.cards=()=>{const m=Math.round(EGW.T/60),L=[['','상대 알을 훔쳐 와요',pic(['u_kiwi','내 둥지'],['>'],['egg','상대 알','y'],['>'],['u_kiwi','돌아오면 성공'])+`내 새가 <b>위쪽 둥지</b>의 알을 물고 <b>아래쪽 내 둥지</b>까지 돌아오면 성공! ${m}분 뒤 알이 더 많은 쪽이 이겨요.`,null]];
  const N=S.pl[0].ev&&EVT.N,b=i=>'u_'+N[i].b;if(N)L.push(['','빈 칸을 눌러 지어요',pic([b('nk'),'1단계'],['>'],[b('n1'),'2단계'],['>'],[b('n11'),'3단계'])+'<b>둥지</b>는 새를 저절로 내보내고, <b>방어</b>는 상대 새를 막아요. 지은 것을 <b>다시 누르면 진화</b>해요.',null],
   ['','새는 세 가지예요',pic([b('n1'),'도둑','t'],[b('n4'),'지킴이','g'],[b('n2'),'싸움꾼','a'])+'<b>도둑</b>은 알만 훔치고, <b>지킴이</b>는 도둑을 막고, <b>싸움꾼</b>은 지킴이를 이겨요.',null]);
  else L.push(['','새를 사서 보내요',pic(['u_chick','새 사기'],['>'],['gold','인컴 오름','y'])+'<b>유닛 전송</b>에서 새를 누르면 바로 떠나요. 보낼수록 <b>인컴</b>(4초마다 받는 돈)도 올라요.','t2'],
   ['','타워로 막아요',pic(['t_acorn','타워'],['>'],['egg','알 지키기','y'])+'<b>타워</b>를 고르고 빈 칸을 누르면 세워져요. 길이 구불구불할수록 새가 더 오래 맞아요.','t1']);return L};
 if(typeof EGK!=='undefined'&&typeof TUT!=='undefined'){const k=EGK.tut;EGK.tut=function(){const r=k.apply(this,arguments);if(S&&S.egw&&!EGR.o){EGR.o=TUT.slice();TUT.splice(0,TUT.length,...EGR.cards())}return r};
  const t=tutOpen;tutOpen=function(){if(EGR.o){TUT.splice(0,TUT.length,...EGR.o);EGR.o=null}const r=t.apply(this,arguments),e=$('tut');document.body.classList.toggle('egtu',!!(e&&S&&S.egw));if(e&&S&&S.egw){SV.tutE=Object.assign({},SV.tutE,{[S.pl[0].ev?'n':'d']:1});svSave()}return r};
  /* 다른 모드를 해 본 사람도 이 모드는 처음이니 한 번 */const s=start;start=function(gs){const r=s.apply(this,arguments);if(!gs&&SV.tut&&egg()&&!S.net&&!(SV.tutE&&SV.tutE[S.pl[0].ev?'n':'d']))setTimeout(()=>{if(egg()&&!over)tutOpen()},400);return r}}
})();

/* v44 판이 타워로 차면 타워를 조금씩 작게(둘이 합쳐 24개부터, 64개에서 가장 작게): 새와 편 색 칸이 먼저 보이게. 그림만이고 사거리·길은 그대로. 진화 나무는 건물 크기 규칙이 따로라 뺌. 끄기 ?etw=0 */
(function(){if(typeof TWS==='undefined'||typeof EGW==='undefined'||/[?&]etw=0/.test(location.search))return;const W={a:24,b:64,k:.76,n:0,t:-9,S:null};if(typeof EGR!=='undefined')EGR.tw=W;const _k=TWS.k;
 TWS.k=function(t){const k=_k.apply(this,arguments);if(!S||!S.egw||S.sim||S.evo||!t||t.bp&&t.bp.ev)return k;if(W.S!==S||Math.abs(S.t-W.t)>1){W.S=S;W.t=S.t;let n=0;for(const i of[0,DUO.opp])S.pl[i].grid.forEach(r=>r.forEach(q=>{if(q&&q.bp&&q.bp.id!=='wall')n++}));W.n=n}return k*(1-(1-W.k)*Math.max(0,Math.min(1,(W.n-W.a)/(W.b-W.a))))}})();
