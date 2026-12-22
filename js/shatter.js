/* 🧊💥 v31.12 꽁꽁 깨기(사용자 12-22, 스테이지 전용): 얼어붙은 새를 강타 타워가 맞히면 얼음이 깨지며 추가 피해 + 파편.
   회의 docs/meetings/2026-12-22-도입회의_꽁꽁깨기.md (Claude ↔ 제미나이). 8인 대전·모드 판(무한·알)엔 영향 없음. 끄기 ?sht=0
   얼음 표시 u.fzT(끝 시각)는 game.js 빙결 3곳(서리 결정류·냉동 분사기·Lv.4 번짐)과 숙련도 각성 '얼리기'가 shtIce로 남김.
   load: tension.js 다음 */
const SHT={on:!/[?&]sht=0/.test(location.search),k:1.5,hp:.04,bh:.01,sp:.4,r:.9,cd:4,slow:1,acorn:1};
function shtSt(){return SHT.on&&S&&S.stg&&!S.stg.d.mode&&!S.stg.done?S.stg:null}
/* 깰 수 있는 타워: '강타' 특성(공격 간격 1.5초 이상) + 도토리 중포. 얼음·감속 타워는 자기 얼음을 못 깸 */
function shtTw(b){return !!b&&!b.slow&&!b.freeze&&!b.chill&&(!!b.heavy||(!!SHT.acorn&&b.id==='acorn'))}
function shtIcer(b){return !!b&&!!(b.freeze||b.chill)}
function shtOn(u){return u.stun>0&&u.fzT>S.t}
function shtIce(p,u,d){const st=shtSt();if(!st||p.id||!u||u.hp<=0)return;u.fzT=Math.max(u.fzT||0,S.t+d);
 if(!S.sim&&!STG.auto&&!SV.shtA&&!st.shA){st.shA=1;SV.shtA=1;svSave();try{stT(`${si('ice')} 새가 얼었어요! 강타 타워(${NM_SHT()})로 때리면 얼음이 와장창 깨져요`)}catch(e){}}}
function NM_SHT(){const p=S.pl[0],L=T.filter(b=>shtTw(b)&&techOK(p,b));return L.slice(0,2).map(b=>b.sn||b.n).join('·')||'도토리 중포'}
function shtBreak(p,t,b,h){const st=S.stg,boss=!!h.bp.boss,mh=h._bmh||h.mh||h.bp.hp,D=t.d*SHT.k+mh*(boss?SHT.bh:SHT.hp);
 h.shU=S.t+SHT.cd;h.fzT=0;h.stun=0;h.chl=0;if(!im(h,'slow'))h.slow=Math.max(h.slow||0,SHT.slow);st.shN=(st.shN||0)+1;let sum=0;
 if(h.hp>0)sum+=dmgU(h,D)||0;
 for(const o of p.units){if(o===h||o.hp<=0||o.bur>0||Math.hypot(o.x-h.x,o.y-h.y)>SHT.r)continue;sum+=dmgU(o,D*SHT.sp)||0}
 st.shD=(st.shD||0)+sum;if(S.st)S.st.td[b.id]=(S.st.td[b.id]||0)+sum;
 if(!S.sim&&p.id===view){artFx('shatter',{x:h.x,y:BH-h.y,air:h.bp.t==='A',r:SHT.r});if(S.t-(st.shF||-9)>.12){st.shF=S.t;sfx('shatter');popTxt(h,'와장창!','hn');if(boss)try{haptic(40)}catch(e){}}
  if(!STG.auto&&!SV.shtB){SV.shtB=1;svSave();try{stT(`${si('ice')} 꽁꽁 깨기! 얼음 파편이 옆 새도 때려요`)}catch(e){}}}}
/* 타워 설명 한 줄(스테이지 판에서만) */
function shtTip(b){return !shtSt()?'':shtTw(b)?' · 언 새를 맞히면 와장창 추가 피해':shtIcer(b)?' · 언 새는 강타 타워로 깨요':''}
(function(){if(!SHT.on)return;
 const _m=msHit;msHit=function(p,t,b,tg,hits,cx,cy){try{if(shtSt()&&!p.id&&shtTw(b))for(const h of hits)if(shtOn(h)&&!(h.shU>S.t))shtBreak(p,t,b,h)}catch(e){console.error(e)}return _m(p,t,b,tg,hits,cx,cy)};
 if(typeof SFX!=='undefined'&&SFX.add)SFX.add('shatter',(H,t)=>{H.noise(t,{ft:'highpass',f:3200,dur:.09,v:.2});[2600,3400,4300,1900].forEach((f,i)=>H.tone(t+i*.025,{type:'triangle',f,f2:f*.6,dur:.12,v:.1}))})})();
