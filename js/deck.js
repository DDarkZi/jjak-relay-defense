/* 🃏 알 훔치기 '새 카드 덱' 시험판(사용자 12-26 "새 유닛을 카드로 만들어서 14~21마리 덱", "타워는 숙련도 업그레이드"). **v40.6부터 메인 카드 '덱 짜는 알 훔치기'로 켜짐(js/eggpick.js), 주소 ?deck=1도 됨**
   - 판 시작 전에 새 40종에서 14장을 고르고, 판에서는 그 14장 + 고른 속성의 새만 살 수 있음(p.dk, 거르는 곳은 game.js dkOK 하나). 컴퓨터도 똑같이 덱 14장
   - 200G 이하 새(DK.lo)는 꼭 DK.loN장: 없으면 초반에 할 일이 없음. 모든 새는 처음부터 열려 있음(뽑기·카드 레벨 없음). 8,000G 새는 4분 안에 못 사서 뺌
   - 타워 숙련도는 js/duoms.js '판 안 특기'를 알 훔치기 길이에 맞춰 씀(DK.ms): 둘 다 0에서 시작, 스테이지에서 키운 숙련도 SV.ms는 읽지 않음(사용자 12-26 '1')
   - 저장 SV.dk = 새 id 14개. 추천 덱 DK.P, 덱끼리 붙여 재기 tools/sim/decklab.js, 시험 smoke deck. load: egteam.js 다음 */
const DK={on:/[?&]deck=1/.test(typeof location!=='undefined'?location.search:''),n:14,lo:200,loN:4,E:['e_guide','e_flop'],nx:null,/* 시뮬이 정하는 두 덱 [0번, 상대] */
 ms:{t:[45,110],g:[400,1000]},/* 특기를 고를 수 있는 때(초)와 그 종류 타워에 들인 돈 */
 /* 새가 세지는 곡선(01-01 사용자 '덱 모드 초반 문제도 고쳐줘'): 2분 30초 뒤로 타워가 다 막아 알이 안 움직여서 2분에 앞선 쪽이 84%, 4분엔 90% 이겼음 → 68%·77%(마지막 값으로 168판). t초부터 1분마다 r배, 두 쪽 똑같이. 1.4배부터는 6분 전에 다 털리는 판이 늘어남 · gd = 컴퓨터가 초반에 타워에 들이는 돈의 바닥 [처음, 1초마다, 끝나는 초, 난이도마다 지킬 확률] */
 grow:{t:60,r:1.3,a:1},gd:[300,12,180,{N:0,M:.5}],
 um:{e_guide:.5,/* 01-01 이 새만 몰아 보내면 골고루 덱을 이기던 것(벌새 33/33, 병아리 98%, 수탉 69·알 65·거위 61%). 나머지 20여 종은 50% 아래라 그대로 */humbee:.4,chick:.6,egg_legs:.7,rooster:.5,goose:.7,/* 이 한 장으로 튼튼 덱이 빠른 덱을 70% 이김(빼면 51%) */e_flop:.7,/* 벌새·수탉이 약해져 밀린 빠른 덱을 하늘 새로 되돌림(튼튼 덱 상대 31 → 41%, 115판). 튼튼 덱의 큰 새를 낮추는 것은 소용없었음 */falcon:1.9,mkf:1.8,uswal:1.5,eagle:1.35,pigeon:1.25,parrot:1.4,crow:1.15,pirate:1.4,magpie:1.3},/* 덱 판에서만 새 체력 배율. 꿀잡이새: 이 카드 한 장 차이로 승률 75~80%(깃발 → 싼 새 4마리, 세 덱 모두) → .5면 60% 안팎 */
 P:[{k:'fast',n:'빠른 덱',d:'하늘 새와 빠른 새로 훅 다녀와요',c:['kiwi','turkey','e_guide','rooster','pigeon','parrot','crow','pirate','magpie','humbee','falcon','eagle','mkf','uswal']},
  {k:'tank',n:'튼튼 덱',d:'느려도 잘 안 쓰러지는 새들',c:['kiwi','e_flop','turkey','e_guide','goose','smpigeon','duck','peacock','dodo','owl','quail','crocbird','ostrich','sandpip']},
  {k:'mix',n:'골고루 덱',d:'처음이라면 이 덱!',c:['kiwi','turkey','e_guide','rooster','goose','parrot','duck','woodpecker','humbee','peacock','owl','eagle','crocbird','toucan']}]};
(function(){if(typeof EGW==='undefined'||typeof DUO==='undefined'||!EGW.on)return;const F=DK,O=DUO.opp;
 F.pool=()=>F._p||(F._p=U.filter(u=>(!u.hidden&&!u.n24||F.E.includes(u.id))&&!u.mega&&!u.secret&&!u.tech&&!u.ord&&!u.combo).sort((a,b)=>a.c-b.c));
 const inP=id=>F.pool().some(u=>u.id===id);
 F.low=L=>L.filter(id=>UB[id].c<=F.lo).length;
 /* 덱이 맞나: 빈 글이면 맞음 */
 F.why=L=>L.length<F.n?`${F.n-L.length}장 더 골라요`:L.length>F.n?`${L.length-F.n}장 빼요`:F.low(L)<F.loN?`${F.lo}G 이하 새가 ${F.loN}장 있어야 해요`:'';
 F.fix=L=>[...new Set(Array.isArray(L)?L:[])].filter(inP);
 F.mine=()=>{const L=F.fix(SV.dk);return F.why(L)?F.P[2].c.slice():L};
 F.sort=L=>L.slice().sort((a,b)=>UB[a].c-UB[b].c);
 /* 컴퓨터 덱: 추천 덱 하나에서 네 장까지 바꿈(사람과 같은 규칙) */
 F.rnd=()=>{const L=F.P[Math.floor(Math.random()*F.P.length)].c.slice();for(let i=Math.floor(Math.random()*5);i>0;i--){const j=Math.floor(Math.random()*L.length),q=F.pool().filter(u=>!L.includes(u.id)),o=L[j];if(!q.length)break;L[j]=q[Math.floor(Math.random()*q.length)].id;if(F.why(L))L[j]=o}return L};
 const live=F.live=()=>!!(F.on&&S&&S.egw&&S.dkS);
 if(EGW.pow){const f=EGW.pow;F.gk=()=>{const g=F.grow;return live()?g.a*g.r**(Math.max(0,Math.min(S.t,g.e||EGW.T)-g.t)/60):1};EGW.pow=()=>f()*F.gk()}
 {const f=aiTick;aiTick=function(p){const g=F.gd;if(g&&live()&&p.cfg&&S.t<g[2]&&Math.random()<(g[3][diff]??1)){let n=0;for(const r of p.grid)for(const t of r)if(t&&t.bp&&!t.gh)n+=t.inv||0;if(n<g[0]+g[1]*S.t&&buildT(p,phaseG(p),false))return}return f.apply(this,arguments)}}
 const T0=typeof DMS!=='undefined'?[DMS.t,DMS.g]:null;
 {const _i=duoInit;duoInit=function(){const r=_i.apply(this,arguments);const e=!!S.egw&&F.on&&!S.net;if(T0){DMS.t=e?F.ms.t:T0[0];DMS.g=e?F.ms.g:T0[1]}
  if(typeof EGT!=='undefined'&&EGT.m)for(const k in F.um){const w=typeof EGN!=='undefined'&&EGN.on&&EGN.um[k];if(e)EGT.m[k]=(w||1)*F.um[k];else if(w)EGT.m[k]=w;else delete EGT.m[k]}
  if(e){const n=F.nx||[];S.pl[0].dk=new Set(n[0]||F.mine());S.pl[O].dk=new Set(n[1]||F.rnd());S.dkS={0:new Set(),[O]:new Set()};if(!S.sim)try{hook();ui()}catch(q){}}return r}}
 /* 상대 특기가 놓는 물건(지뢰·장판·굴러가는 알)은 상대 판 좌표라, 반 바퀴 돌린 묶음 MG에 넣어 내 화면의 제자리에 보이게 */
 const hook=F.hook=()=>{if(typeof Sc==='undefined'||!Sc||Sc._dk)return;const G=Sc._dk=new THREE.Group(),a=Sc.add,r=Sc.remove;G.rotation.z=Math.PI;a.call(Sc,G);Sc.add=function(...m){if(msB===O&&EGW.M&&S&&S.egw){G.position.set(COLS+.5,2*BH-EGW.D,0);G.add(...m);return this}return a.apply(this,m)};Sc.remove=function(...m){m.forEach(q=>{if(q&&q.parent===G)G.remove(q);else r.call(this,q)});return this}};
 /* 나온 새 적기(상대 덱 보기에 씀) */
 const seen=(o,b)=>{if(S&&S.dkS&&S.dkS[o])S.dkS[o].add(b.id)};
 {const _s=spawn;spawn=function(t,b,ow,hp){if(hp===undefined)seen(ow,b);return _s.apply(this,arguments)}}
})();
/* ---------- 화면: 난이도 창의 '내 덱' 줄 → 덱 짜기 창. 색은 css/unify.css 변수만, 모양은 css/deck.css ---------- */
(function(){if(typeof document==='undefined'||typeof EGW==='undefined'||!EGW.on||typeof duoWin!=='function'||!$('modem'))return;const F=DK,O=DUO.opp;/* v40.6 켜고 끄기는 판마다(js/eggpick.js EGK) */if(F.on)document.body.classList.add('dkon');
 /* 새 사진은 화면이 안 멈추게 하나씩 */
 const Q=[];let qr=0;const pump=()=>{const id=Q.shift();if(!id){qr=0;return}try{if(!DXC['s_u_'+id])thumbOne('u_'+id)}catch(e){}document.querySelectorAll(`[data-dk="${id}"] .ph`).forEach(e=>{if(!e.firstChild&&DXC['s_u_'+id])e.innerHTML=`<img src="${DXC['s_u_'+id]}" alt="">`});requestAnimationFrame(pump)};
 const ph=id=>{if(DXC['s_u_'+id])return`<span class="ph"><img src="${DXC['s_u_'+id]}" alt=""></span>`;if(!Q.includes(id))Q.push(id);if(!qr){qr=1;requestAnimationFrame(pump)}return'<span class="ph"></span>'};
 const nm=b=>typeof SH3!=='undefined'&&SH3.w?SH3.w(b):b.n,eggN=b=>{const c=b.c/(b.count||1),n=c<EGN.one?1:c<EGN.one*2?2:3,w=EGN.w1&&EGN.w1[b.id];return w?Math.min(n,w):n},eggs=b=>EGW.egg().repeat(eggN(b));
 const card=(id,x='')=>{const b=UB[id];return`<button type="button" class="dkc ${b.t==='A'?'a':'g'} ${x}" data-dk="${id}" aria-label="${b.n} ${b.c}G">${ph(id)}<b>${nm(b)}</b><em>${b.c}G</em><i>${eggs(b)}</i></button>`};
 /* 난이도 창: '넓은 판' 하나뿐인 단추 자리에 내 덱 */
 const mini=L=>F.sort(L).map(id=>`<span data-dk="${id}">${ph(id)}</span>`).join(''),deckN=L=>{const s=F.sort(L).join(),p=F.P.find(p=>F.sort(p.c).join()===s);return p?p.n:'내가 짠 덱'};
 const _w=duoWin;duoWin=function(){const r=_w.apply(this,arguments),e=$('egwS'),on=!!(EGW.win&&DUO.win&&F.on);let b=$('dkS');if(!e||!b&&!on)return r;if(!b){b=document.createElement('button');b.type='button';b.id='dkS';b.onclick=()=>{try{sfx('click')}catch(q){}F.open()};e.after(b)}
  b.style.display=on?'':'none';if(on){e.querySelectorAll('button').forEach(q=>q.style.display='none');const L=F.mine();b.innerHTML=`<p><b>${deckN(L)}</b><small>이 새 ${F.n}장으로 싸워요</small><u>바꾸기</u></p><div>${mini(L)}</div>`}return r};
 let W=null,L=[],cur=null,sw=null;
 const draw=()=>{const o=W.querySelector('.dkp'),y=o?o.scrollTop:0,w=F.why(L),b=cur&&UB[cur];
  W.innerHTML=`<div class="dkw"><header><b>새 덱 짜기</b><span class="${w?'':'ok'}">${L.length} / ${F.n}장</span><button type="button" class="dkx" aria-label="닫기">${si('close')}</button></header>
<div class="dkq">${F.P.map((p,i)=>`<button type="button" data-p="${i}" class="${deckN(L)===p.n?'on':''}">${p.n}</button>`).join('')}</div>
<p class="dkh"><b>내 덱</b><small>누르면 빠져요</small></p>
<div class="dkd${sw?' sw':''}">${F.sort(L).map(id=>card(id,id===cur?'cur':'')).join('')}${'<span class="dkc no"></span>'.repeat(Math.max(0,F.n-L.length))}</div>
<div class="dki">${sw?`<b>${nm(UB[sw])} 넣기</b><small>위 덱에서 <u>뺄 새</u>를 누르면 서로 바뀌어요</small>`:b?`<b>${b.n}</b><small>${b.t==='A'?'하늘 새':'땅 새'} · 알 ${eggN(b)}개 · ${typeof MNU!=='undefined'&&MNU.ab?MNU.ab(b):b.x||''}</small>`:(()=>{const p=F.P.find(p=>p.n===deckN(L));return p?`<b>${p.n}</b><small>${p.d}</small>`:'<b>새를 눌러 넣고 빼요</b><small>비싼 새는 튼튼하고 알을 더 많이 물어요</small>'})()}</div>
<p class="dkh"><b>모든 새 ${F.pool().length}마리</b><small>누르면 덱에 들어가요</small></p>
<div class="dkp">${F.pool().map(u=>card(u.id,(L.includes(u.id)?'in ':'')+(u.id===cur||u.id===sw?' cur':''))).join('')}</div>
<button type="button" class="dkok" ${w?'disabled':''}>${w||'이 덱으로 할게요'}</button></div>`;W.querySelector('.dkp').scrollTop=y};
 const click=e=>{const t=e.target.closest('button');if(!t){return}try{sfx('click')}catch(q){}
  if(t.classList.contains('dkx'))return F.close();if(t.dataset.p){L=F.P[+t.dataset.p].c.slice();cur=sw=null;return draw()}
  if(t.classList.contains('dkok')){if(F.why(L))return;SV.dk=F.sort(L);svSave();F.close();duoWin();return}
  const id=t.dataset.dk;if(!id)return;const top=!!t.closest('.dkd');
  if(top&&sw){L=L.filter(q=>q!==id).concat(sw);cur=sw;sw=null}else if(L.includes(id)){if(cur===id||top){L=L.filter(q=>q!==id);cur=null}else{cur=id;sw=null}}else if(L.length>=F.n){sw=sw===id?null:id;cur=null}else{L.push(id);cur=id;sw=null}
  draw()};
 F.open=()=>{if(!W){W=document.createElement('div');W.id='dkW';W.addEventListener('click',click);document.body.append(W)}L=F.mine();cur=sw=null;W.classList.add('on');draw()};
 F.close=()=>{if(W)W.classList.remove('on')};
 /* 판 안: 상대 이름칸을 누르면 상대 덱(나온 새만, 나머지는 물음표). 상점 위에만 뜨고 게임은 안 멈춤 */
 let V=null;const show=on=>{const f=document.querySelector('#game footer');if(!f)return;if(!V){V=document.createElement('div');V.id='dkV';V.onclick=()=>show(false);f.append(V)}on=!!(on&&S&&S.dkS&&!over);V.classList.toggle('on',on);if(!on)return;const s=S.dkS[O],a=F.sort([...s].filter(id=>S.pl[O].dk.has(id))),x=[...s].filter(id=>!S.pl[O].dk.has(id));
  V.innerHTML=`<p><b>상대 덱</b><small>${a.length} / ${F.n}장 봤어요 · 누르면 닫혀요</small></p><div>${a.concat(x).map(id=>card(id)).join('')}${'<span class="dkc no">?</span>'.repeat(Math.max(0,F.n-a.length))}</div>`};F.opp=show;
 window.addEventListener('click',e=>{if(!S||!S.dkS||S.sim)return;const c=e.target.closest&&e.target.closest('#duoV .op');if(c)show(!(V&&V.classList.contains('on')))},true);
 {const _s=start;start=function(){const r=_s.apply(this,arguments);if(V)V.classList.remove('on');return r}}
})();
