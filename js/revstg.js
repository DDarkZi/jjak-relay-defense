/* 💖 v30.7 스테이지 광고 부활(사용자 12-20 '스테이지 도중 죽으면 광고로 부활', 회의 docs/meetings/2026-12-20-도입회의_광고부활_둥지지키기.md)
   목숨 0 → '광고 보고 이어하기 / 포기' 창(판당 1번, 1-1·1-2·모드 판 제외). 부활: 목숨 = 시작의 50%, 내 판 새 모두 지움, 5초 뒤 재개. 부활한 판은 별 최대 2개.
   실제 광고 window.__showRewardedAd(성공,실패)가 있을 때만 나옴(STGRV.open). 시험 ?revive=1(광고 대신 3초). 광고 실패면 결과창으로. 끄기 ?srv=0 */
const STGRV={on:!/[?&]srv=0/.test(location.search),open:true,lifeK:.5,wait:3};
function stgRvOK(){try{const st=S&&S.stg;if(!STGRV.on||!st||S.sim||S.net||STG.auto)return false;const d=st.d;if(d.mode||(d.c===0&&d.s<2)||st.rv||st.rvNo)return false;
 return REVIVE_TEST||(STGRV.open&&adReady())}catch(e){return false}}
(function(){if(typeof stgEnd!=='function')return;const _e=stgEnd;
 stgEnd=function(win){try{const st=S&&S.stg;if(!win&&!over&&st&&st.rvAsk)return;if(!win&&!over&&stgRvOK()){st.rvAsk=1;stgRvUI();return}}catch(e){}return _e.apply(this,arguments)};
 const _st=step;step=function(dt){try{if(S&&S.stg&&S.stg.rvAsk)return}catch(e){}return _st.apply(this,arguments)};
 const _s=stgStars;stgStars=function(){const r=_s.apply(this,arguments);try{if(S&&S.stg&&S.stg.rv)return Math.min(2,r)}catch(e){}return r}})();
function stgRvUI(){let e=$('stgRv');if(!e){e=document.createElement('div');e.id='stgRv';(document.querySelector('main')||document.body).append(e)}
 const st=S.stg,l=Math.max(1,Math.round((st.l0||60)*STGRV.lifeK));
 e.innerHTML=`<div class="rvb"><div class="rvi">${typeof si==='function'?si('heart'):''}</div><b>목숨이 다 떨어졌어요</b><small>광고를 보면 목숨 ${l}로 이어서 할 수 있어요<br>판 위의 새는 모두 사라져요 · 이 판은 별 최대 2개</small>
 <button id="stgRvGo">광고 보고 이어하기</button><button id="stgRvNo">포기하기</button></div>`;e.style.display='flex';
 $('stgRvGo').onclick=()=>stgRvGo();$('stgRvNo').onclick=()=>stgRvQuit()}
function stgRvClose(){const e=$('stgRv');if(e)e.style.display='none';const st=S&&S.stg;if(st)st.rvAsk=0}
function stgRvQuit(){const st=S.stg;stgRvClose();st.rvNo=1;if(!S.pl[0].alive)stgEnd(false)}
function stgRvGo(){const st=S.stg;if(st.rvBusy)return;st.rvBusy=1;const b=$('stgRvGo');if(b){b.disabled=true;b.textContent='광고 보는 중…'}
 const ok=()=>{st.rvBusy=0;if(!S||S.stg!==st||over)return;const me=S.pl[0];st.rv=1;me.alive=true;me.life=Math.max(1,Math.round((st.l0||60)*STGRV.lifeK));delete me.dieT;
  me.units.forEach(u=>{if(u.carry&&u.carry.t){u.carry.t.dis=0;u.carry.t.carrier=null}});me.units=[];me.grid.forEach(r=>r.forEach(t=>{if(t&&t.dis>=50){t.dis=0;t.carrier=null}}));
  stgRvClose();S.cdn=5;S.cdl=-1;S.rvCd=1;toast(`부활! 목숨 ${me.life} · 판 위의 새를 모두 지웠어요`);try{sfx('revive')}catch(e){}try{ui()}catch(e){}};
 const fail=()=>{st.rvBusy=0;toast('광고를 불러오지 못했어요');stgRvQuit()};
 try{if(adReady())window.__showRewardedAd(ok,fail);else if(REVIVE_TEST)setTimeout(ok,STGRV.wait*1000);else fail()}catch(e){fail()}}
