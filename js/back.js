/* ◀ v44.0 안드로이드 뒤로가기(js/back.js): 창이 열려 있으면 맨 위 창 하나만 닫음. 전엔 상점·지도·난이도·광장·덱 짜기에서 뒤로가기를 누르면 앱이 꺼졌음
   - 창을 새로 만들면 BACK.L에 [창, 닫기 단추] 한 줄(위에 뜨는 것부터). 게임 중(일시정지 메뉴)·결과 화면·도감은 game.js popstate가 맡음. smoke back */
const BACK={L:[['#evT.on','[data-k="x"]'],['#stmv','.stx'],['#wn','.wnx'],['#hrtm','.hrtx'],['#dkW.on','[aria-label="닫기"]'],['#labm','#labx'],['#dxS.on','.dcl'],['#stgP','#stgPx'],['#stgm','#stgx'],['#tipm','#tipx'],['#herom','#herox'],['#shopm','#shopx'],['#plaza','#pzx'],['#netm','#nx'],['#modem','#mx']]};
(function(){if(typeof document==='undefined'||typeof histPush!=='function')return;
 const vis=e=>e&&getComputedStyle(e).display!=='none'&&e.offsetWidth>0;
 BACK.top=()=>{for(const[w,b]of BACK.L){const e=document.querySelector(w);if(vis(e))return[e,e.querySelector(b)]}return null};
 BACK.any=()=>!!(BACK.top()||vis($('dexm'))||vis($('pm'))||(S&&!S.sim&&(!over||vis($('end')))));
 BACK.go=()=>{const t=BACK.top();if(!t)return false;if(t[1])t[1].click();else t[0].style.display='none';return true};
 /* 창을 연 누름 바로 뒤에 '뒤로' 칸을 하나 만들어 둠 */
 const k=()=>{if(!(history.state&&history.state.jj)&&BACK.any())histPush()};
 addEventListener('click',k);addEventListener('click',()=>setTimeout(k,80),true);/* 누름이 도중에 막힌 창도 */
})();
