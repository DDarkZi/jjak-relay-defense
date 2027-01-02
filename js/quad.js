/* 🔷 v44.0 4인 대전(사용자 01-03 "8인대전은 4인대전으로 개발해"). 회의 docs/meetings/2027-01-03-4인대전.md. 예전 8인으로 시험 ?p8=1
   - 판은 8칸 그대로 두고 0·2·4·6번만 살려 둠(2인 대전과 같은 방법). 손님 화면은 2칸씩만 돌아서 온라인도 그대로 맞음(js/net.js rot)
   - 화면 번호는 seatNo(1~4, game.js), 둥근 지도는 네 조각(js/vs8.js의 VS8.n·VS8.at)
   - 시뮬(start(gs))은 QUAD.sim=1일 때만 4인 → 알파고 학습·예전 도구는 8인 그대로
   - 수치를 바꿀 땐 QUAD.bal: step 동안만 BAL에 끼우고 되돌림(8인·2인·스테이지에 안 샘)
   load: duo.js 다음, flock8.js·net.js 앞(서버 server.js 목록에도 있음) */
const QUAD={on:!/[?&]p8=1/.test(typeof location!=='undefined'?location.search:''),sim:0,w:0,L:[0,2,4,6],
 /* 난이도별: late1·late2 = 탈출 피해가 2배·3배가 되는 때, mig0 = 철새 대이동 시작(BAL은 420·540·600) */
 bal:{N:{late1:300,late2:420,mig0:480},M:{late1:390,late2:480,mig0:540},H:{late1:390,late2:480,mig0:480},A:{late1:300,late2:420,mig0:540}},
 /* 🧳 손님 떼: 2분·3분 30초·5분에 네 판 모두에 똑같은 떼(보낸 사람 없음, 훔치기 없음). 크기는 그때 살아 있는 사람들 인컴 평균 × ek× 셋째 값(새값으로 셈)이고, 이미 빠른 어려움·헬은 ed로 작게. 20초 전에 땅인지 하늘인지 알려 줌 */
 ev:[[120,'G',1],[210,'A',.8],[300,'G',.55]],ek:14,ed:{X:.4,Z:.3},ewn:20};
QUAD.evPick=(k,t)=>{const G=k*QUAD.ek,L=U.filter(u=>!u.hidden&&!u.mega&&!u.tech&&u.t===t&&u.c>=50&&!u.hatch&&!u.flock).sort((a,b)=>a.c-b.c);let b=L[0];for(const u of L)if(u.c<=G/5)b=u;return{b,n:Math.max(4,Math.min(9,Math.round(G/b.c)))}};
QUAD.evTick=()=>{const i=S.evI||0,e=QUAD.ev[i];if(!e||!QUAD.ek)return;
 if(!S.sim&&S.evW!==i&&S.t>=e[0]-QUAD.ewn){S.evW=i;try{newsBird(`${QUAD.ewn}초 뒤 ${e[1]==='A'?'하늘':'땅'} 손님 떼! 네 명 모두에게 와요`)}catch(x){}}
 if(S.t<e[0])return;S.evI=i+1;const A=S.pl.filter(p=>p.alive),m=A.reduce((a,p)=>a+p.income,0)/A.length,{b,n}=QUAD.evPick(m*e[2]*(QUAD.ed[diff]||1),e[1]);
 A.forEach(p=>{let o=p.id;for(let j=1;j<8;j++){const q=(p.id-j+8)%8;if(S.pl[q].alive){o=q;break}}for(let j=0;j<n;j++)spawn(p,b,o,b.hp,{mig:1})})};
QUAD.want=sim=>!!(QUAD.w&&(!sim||QUAD.sim));
QUAD.n=()=>QUAD.on?4:8;
/* 살려 둘 세 자리(2·4·6)에 앞에서 뽑힌 컴퓨터 셋을 앉힘: 헬·어려움은 센 성향이 앞에 옴 */
QUAD.seat=cf=>{const a=cf.splice(0,7),o=[a[3],a[0],a[4],a[1],a[5],a[2],a[6]].filter(Boolean);cf.unshift(...o)};
/* 나머지 네 자리를 비움 */
QUAD.init=()=>{S.pl.forEach((p,i)=>{if(!(i&1))return;p.alive=false;p.ai=false;p.cfg=null;p.units=[];p.grid.forEach(r=>r.fill(null));p.life=0;p.dieT=0;p.hero=null;p.name='';p.off=1});if(typeof REC!=='undefined'&&REC){REC.np=4;REC.ai=REC.ai.map((n,i)=>i&1?null:n)}};
(function(){const _s=start;start=function(gs){QUAD.w=QUAD.on&&!DUO.pend&&!(typeof STG!=='undefined'&&STG.pend)?1:0;try{const r=_s.apply(this,arguments);if(S&&S.four){QUAD.init();if(!S.sim)try{ui()}catch(e){}}return r}finally{QUAD.w=0}};
 const _t=step;step=function(){if(!S||!S.four)return _t.apply(this,arguments);const n=QUAD.bal[diff]||{},b={};for(const k in n){b[k]=BAL[k];BAL[k]=n[k]}try{if(!over)QUAD.evTick();return _t.apply(this,arguments)}finally{Object.assign(BAL,b)}}})();
/* 화면 두 가지(01-03 제미나이 심사 "남의 판인지 모르겠다"·"손님 떼가 언제 오는지 안 보인다"): ① 남의 판을 보는 동안 노란 테두리와 '내 판으로' 단추 ② 시계 옆에 다음 떼까지 남은 초(1분 전부터) */
QUAD.ui=()=>{const ok=!!(S&&S.four&&!S.sim&&!over),G=$('game');if(!G||!G.classList)return;let v=$('qvw'),c=$('qev');const o=ok&&view?view:0;
 if(!o){if(v)v.style.display='none'}else{if(!v){v=document.createElement('div');v.id='qvw';v.innerHTML='<button><b></b><span>내 판으로</span></button>';v.firstChild.onclick=()=>{view=0;ui();QUAD.ui()};document.querySelector('#game main').append(v)}
  v.style.display='';const t=`${VS8.nm(o)} 판 보는 중`,b=v.querySelector('b');if(b.textContent!==t)b.textContent=t}
 let n=0,w='';if(ok){const e=QUAD.ev.find(e=>e[0]>S.t),m=(QUAD.bal[diff]||{}).mig0||BAL.mig0;if(e){n=Math.ceil(e[0]-S.t);w=e[1]==='A'?'하늘 떼':'땅 떼'}else if(m>S.t){n=Math.ceil(m-S.t);w='대이동'}}
 if(!n||n>60||S.cdn>0){if(c)c.style.display='none';return}if(!c){c=document.createElement('span');c.id='qev';c.innerHTML='<small></small><b></b>';$('al').before(c)}
 c.style.display='';c.classList.toggle('hot',n<=20);if(c.firstChild.textContent!==w)c.firstChild.textContent=w;const q=n+'초';if(c.lastChild.textContent!==q)c.lastChild.textContent=q};
{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{QUAD.ui()}catch(e){console.error(e)}return r}}

/* 처음 하는 사람이 꼴찌만 하던 까닭(01-03 잼: 새를 한 번도 안 보내면 쉬움에서도 30판 모두 4등, 가끔 보내면 12판 1등) → ① 45초 동안 안 보냈으면 '유닛 전송' 단추가 깜빡 ② 진 까닭을 무작위 대신 진짜로 말함 */
QUAD.why=()=>{const P=S.pl[0],O=S.pl.filter(p=>!p.off&&p.id),av=f=>O.reduce((a,p)=>a+f(p),0)/O.length,tw=p=>p.grid.flat().filter(t=>t&&t.bp&&t.bp.id!=='wall').length,lv=p=>p.grid.flat().reduce((a,t)=>a+(t&&t.bp&&t.bp.id!=='wall'?t.lv:0),0),n=x=>Math.round(x).toLocaleString();
 const a=P.income,b=av(p=>p.income),c=lv(P),d=av(lv);if(a<b*.25)return`새를 거의 안 보냈어! 새를 보내야 인컴이 올라. 나 +${n(a)}, 다른 사람 +${n(b)}`;if(a<b*.6)return`인컴이 모자랐어. 나 +${n(a)}, 다른 사람 +${n(b)}. 처음 3분에 싼 새를 자주 보내 봐`;
 if(c<d*.65)return`타워가 모자랐어. 나 ${n(tw(P))}개, 다른 사람 ${n(av(tw))}개. 인컴은 좋으니 이제 타워에 써 봐`;return null};
{const _e=aiEnd;aiEnd=function(win){const r=_e.apply(this,arguments);if(win===false&&S&&S.four&&!S.sim)try{const w=QUAD.why(),p=document.querySelector('.aiend p');if(w&&p)p.textContent=w}catch(e){console.error(e)}return r}}
{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{const b=$('t2'),P=S&&S.pl&&S.pl[0];if(b&&b.classList)b.classList.toggle('qsnd',!!(S&&S.four&&!S.sim&&!over&&!S.srv&&P&&P.alive&&!P.cfg&&S.t>45&&P.income<=(S.qi0===undefined?(S.qi0=P.income):S.qi0)&&!b.classList.contains('on')))}catch(e){}return r}}
