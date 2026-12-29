/* 🥊 2인 대전 '판 안 특기' 시험판(12-24, 회의 docs/meetings/2026-12-24-도입회의_1대1숙련도.md). **기본 꺼짐, 주소 ?dms=1일 때만.** early.js 다음, net.js 앞에 로드
   - 컴퓨터와 하는 2인 대전에서만(온라인 판·8인 대전·스테이지엔 없음). 스테이지에서 키운 숙련도(SV.ms)는 읽지도 쓰지도 않음 → 둘 다 0에서 시작.
   - 2:10과 4:30이 지나고 한 타워 종류에 들인 돈(지금 판에 선 것의 짓기+업그레이드)이 g를 넘으면 특기 하나. 한 판 두 개, 서로 다른 타워. 후보는 돈을 가장 많이 들인 종류부터(무작위 없음).
   - 특기는 js/mastery2.js의 Lv3 특기(MS2.U) 중 '맞은 새에게 피해를 더 주는 것'만 허용 목록 SK에 적음. 추가 피해는 모두 msDmg → st.lim을 지나며, 고른 뒤 그 타워 종류가 준 피해의 cap(25%)을 못 넘음.
     뺀 것: 뒤로 밀기·멈춤·잡아당기기·최대체력 %·돈·받는 피해 늘리기·독 옮기기(상한을 못 거는 것)·공격 없는 타워·웨이브용·스스로 쉬는 것.
   - 상태는 판마다 S.dms[0], S.dms[4] 하나씩(mastery.js msSt). S.stg는 안 씀. 상대 판 그림·소리는 msB(지금 계산 중인 판)가 보는 판일 때만.
   - 첫 시뮬(12-24, 일반 난이도, 켬·끔 200~400판씩): 돈 벌기 승률 -0.5~-2.0%p, 길이 +3~+8초, 역전은 엇갈림 → 모두 오차 안. 도토리 두 특기는 승률 63·66%지만 피해를 0으로 해도(cap 0) 67·66%라 특기 탓이 아님
   - 시뮬 tools/sim/duomslab.js, 시험 smoke dms */
const DMS={on:/[?&](dms|deck)=1/.test(typeof location!=='undefined'?location.search:''),eo:(q=>/[?&]deck=1/.test(q)&&!/[?&]dms=1/.test(q))(typeof location!=='undefined'?location.search:''),/* eo 1 = 알 훔치기에서만(?deck=1, js/deck.js) */
 t:[130,270],/* 고를 수 있는 때(초) */
 g:[800,2000],/* 그 타워 종류에 들인 돈 */
 sub:.5,/* 곁들이는 둘째 종류는 기준의 절반만 넘어도 보기에 나옴 */
 wait:15,/* 보기가 하나뿐이면 이만큼 더 기다렸다가 하나만이라도 보여 줌 */
 n:2,back:20,nB:3,/* 보기 수 · 목숨이 이만큼 뒤지면 보기 nB개 */
 cap:.25,/* 특기 추가 피해 상한: 그 종류가 준 피해의 비율 */
 ai:2,/* 컴퓨터가 고르는 데 걸리는 초 */aiN:7,/* 내 판에 새가 이보다 많으면 '여럿'(m) 특기를 고름 */
 /* 허용 목록: 타워 → [특기 번호(0·1), 그림, m 여럿에 좋음 / s 한 마리에 좋음, 한 줄 설명] */
 SK:{egg:[[0,'egg','m','큰 알이 길을 거꾸로 굴러가며 새를 쳐요'],[1,'eye','s','같은 새를 계속 쏠수록 더 아파요']],
  air:[[1,'sun','s','방금 들어온 하늘 새를 더 세게 쏴요']],
  acorn:[[0,'acorn','s','쉴 때 모은 도토리를 한 번에 쏴요'],[1,'mine','m','길에 지뢰를 묻어요. 밟으면 쾅!']],
  ember:[[1,'fire','m','불붙은 새가 쓰러진 자리가 불바다가 돼요']],
  lava:[[0,'ch3','m','12초마다 길 다섯 곳에 용암이 떨어져요']],
  sun:[[0,'sun','m','등대와 맞은 새 사이의 새도 모두 타요']],
  firework:[[0,'firework','m','여섯 번째마다 네 마리에게 펑펑!']],
  ice:[[1,'fried','m','쓰러진 자리에 미끄러운 반숙이 퍼져요']],
  frost:[[1,'icecube','s','얼음이 풀릴 때 쌓인 피해가 한 번 더!']],
  static:[[0,'yarn','s','오래 걸은 새일수록 정전기가 세게 터져요']],
  storm:[[1,'moon','m','쉬지 않고 쏠수록 때리는 새가 늘어요']],
  tornado:[[0,'home','s','멀리 있는 새일수록 더 아파요']],
  acid:[[1,'bowl','m','다섯 번째마다 길에 초장 늪을 부어요']],
  skunk:[[0,'cloud','m','맞은 새가 걸은 자리에 냄새 길이 남아요']],
  steam:[[0,'pot','m','여덟 번째에 사거리 전체가 펑!']],
  firestorm:[[0,'tornado','m','불회오리가 길을 거꾸로 걸으며 불씨를 남겨요'],[1,'fire','s','곁의 불 타워에서도 불똥이 날아가요']],
  pyre:[[0,'chili','m','새가 쓰러질수록 국물이 멀리 튀어요']],
  aurora:[[1,'bolt','m','언 새를 때리면 옆 새에게 전기가 튀어요']],
  venomvolt:[[0,'plug','m','옆에 붙은 타워 수만큼 더 많은 새를 쏴요']],
  miasma:[[0,'home','m','둘레가 막힐수록 독가스가 고여요'],[1,'cloud','m','가장 튼튼한 새가 냄새를 달고 다녀요']]}};
(function(){if(typeof DUO==='undefined'||!DUO.on||typeof MS2==='undefined')return;const F=DMS,O=DUO.opp,SIDE=[0,O];let EX=0,SH=null;
 const uw=(id,j)=>MS2.U[id][j],other=i=>S.pl[i?0:O];
 F.nm=c=>uw(c.id,c.j)[0];
 /* 타워 종류마다 지금 판에 서 있는 것에 들인 돈 */
 const spent=F.spent=p=>{const o={};p.grid.forEach(r=>r.forEach(t=>{if(t&&t.bp&&!t.carrier)o[t.bp.id]=(o[t.bp.id]||0)+(t.inv||0)}));return o};
 const mk=()=>({xp:{},kc:{},T:{},pt:[],om:[],q:[],cd:0,used:0,dead:[],en:[],wT:0,bd:{},ex:{},pk:[],of:null,chk:0});
 function init(){if(!F.on||S.net||!S.duo||F.eo&&!S.egw)return;S.dms={};for(const i of SIDE){const st=S.dms[i]=mk();
  /* 추가 피해 상한: 고른 뒤 그 종류가 준 피해 × cap 만큼만 */
  st.lim=(id,u,d)=>{const q=(st.bd[id]||0)*F.cap-(st.ex[id]||0);if(!(q>.5))return 0;EX=1;let e=0;try{e=dmgU(u,Math.min(d,q))||0}finally{EX=0}st.ex[id]=(st.ex[id]||0)+e;return e}}SH=null}
 function clean(){if(!S||!S.dms)return;for(const i of SIDE){const st=S.dms[i];if(!st)continue;st.pt.forEach(z=>msKill(z.m));st.en.forEach(e=>e.m2k&&e.m2k());st.om.forEach(msKill);st.pt=[];st.en=[];st.om=[];st.q=[];st.T={};st.of=null}}
 F.clean=clean;
 /* 고를 보기 만들기: 없으면 null */
 F.offer=(p,st)=>{const k=st.pk.length;if(k>=F.t.length||S.t<F.t[k])return null;const inv=spent(p),used=new Set(st.pk.map(c=>c.id)),L=Object.keys(inv).filter(id=>F.SK[id]&&!used.has(id)).sort((a,b)=>inv[b]-inv[a]||(a<b?-1:1));
  if(!L.length||inv[L[0]]<F.g[k])return null;const n=other(p.id).life-p.life>=F.back?F.nB:F.n,o=F.SK[L[0]].map(s=>({id:L[0],j:s[0]}));
  const R=L.slice(1).filter(id=>inv[id]>=F.g[k]*F.sub);for(const id of R)o.push({id,j:F.SK[id][0][0]});for(const id of R)if(F.SK[id][1])o.push({id,j:F.SK[id][1][0]});
  if(o.length<2&&S.t<Math.max(F.t[k],st.w0||(st.w0=S.t))+F.wait)return null;return o.slice(0,n)};
 F.row=c=>F.SK[c.id].find(s=>s[0]===c.j);
 F.pick=(pid,i)=>{const st=S&&S.dms&&S.dms[pid],c=st&&st.of&&st.of[i];if(!c||over)return false;const u=uw(c.id,c.j);st.T[c.id]=[{n:u[0],g:u[1],d:u[2],p:'u',id:c.id,j:c.j,v:{}}];st.bd[c.id]=0;st.ex[c.id]=0;st.pk.push({id:c.id,j:c.j,t:S.t});st.of=null;st.w0=0;
  if(!S.sim&&F.ui)F.ui.got(pid,c);return true};
 /* 컴퓨터: 새가 많으면 여럿 특기, 적으면 한 마리 특기. 없으면 첫 보기(돈을 가장 많이 들인 타워) */
 F.aiPick=(p,st)=>{const w=p.units.length>=F.aiN?'m':'s',i=st.of.findIndex(c=>F.row(c)[2]===w);return Math.max(0,i)};
 /* 보는 판의 물건만 보이게 */
 function show(){const v=view,ch=SH!==v;SH=v;for(const i of SIDE){const st=S.dms[i],on=i===v||!!S.egw;for(const z of st.pt)if(z.m)z.m.visible=on;for(const e of st.en){if(!e.m)continue;e.m.visible=on;if(ch){e.hd=!on;if(on&&MS2.fe)try{MS2.fe(e.c,e)}catch(q){}}}}}
 F.tick=dt=>{const tw=TWN;for(const i of SIDE){const p=S.pl[i],st=S.dms[i];if(!p.alive)continue;TWN=null;/* 특기 피해가 엄살왕 치료비(js/early.js)를 부르지 않게 */msB=i;const mr=S.egw&&i&&!S.sim,vw=view;if(mr){EGW.M=true;view=i}try{msTick(dt,p)}catch(e){console.error(e)}finally{msB=null;TWN=tw;if(mr){EGW.M=false;view=vw}}
   if(S.t-st.chk>=.5){st.chk=S.t;if(!st.of){st.of=F.offer(p,st);if(st.of)st.oT=S.t}if(st.of&&(p.cfg||p.ai)&&S.t-st.oT>=F.ai)F.pick(i,F.aiPick(p,st))}}
  if(!S.sim)show()};
 {const _i=duoInit;duoInit=function(){const r=_i.apply(this,arguments);init();return r}}
 {const _s=start;start=function(){try{clean()}catch(e){}const r=_s.apply(this,arguments);if(F.ui)F.ui.draw(1);return r}}
 {const _f=finish;finish=function(){try{clean()}catch(e){}const r=_f.apply(this,arguments);if(S&&S.dms&&F.ui)F.ui.draw(1);return r}}
 {const _s=step;step=function(dt){if(!S||!S.dms)return _s.apply(this,arguments);const h=duoHeld(),r=_s.apply(this,arguments);if(!h&&!over&&S.dms&&!(S.cdn>0))F.tick(dt);return r}}
 {const _a=spawnAt;spawnAt=function(t){const r=_a.apply(this,arguments);if(S&&S.dms&&r)r.dmB=t.id;return r}}
 {const _h=msHit;msHit=function(p){if(!S||!S.dms)return _h.apply(this,arguments);const b=msB;msB=p.id;try{return _h.apply(this,arguments)}finally{msB=b}}}
 /* 그 타워가 원래 준 피해(상한 계산용). 특수 타워는 spHit, 나머지는 지금 쏘는 타워 TWN */
 const base=(i,id,r)=>{const st=S.dms[i];if(st&&st.T[id]&&r>0)st.bd[id]=(st.bd[id]||0)+r};let SP=0;
 {const _p=spHit;spHit=function(p,b){if(!S||!S.dms)return _p.apply(this,arguments);SP++;let r=0;try{r=_p.apply(this,arguments)}finally{SP--}if(!EX)base(p.id,b.id,r);return r}}
 {const _d=dmgU;dmgU=function(u,d,z,k){const r=_d.apply(this,arguments);if(S&&S.dms&&!EX&&!SP&&k===undefined&&TWN&&u&&u.dmB===TWN.p.id)base(u.dmB,TWN.t.bp.id,r);return r}}
 {const hm=$('home');if(hm&&hm.onclick){const o=hm.onclick;hm.onclick=function(){try{clean()}catch(e){}const r=o.apply(this,arguments);if(F.ui)F.ui.draw(1);return r}}}
})();
/* ---------- 화면: 작은 '특기' 단추 → 아래쪽 판(판은 가리지 않고 게임도 안 멈춤)에 큰 카드. 색은 css/unify.css 변수만(?uni=0이면 뒤에 적은 값) ---------- */
(function(){if(typeof document==='undefined'||typeof DUO==='undefined'||!DUO.on||typeof MS2==='undefined'||!document.head)return;const F=DMS,O=DUO.opp,V=(k,v)=>`var(--u-${k},${v})`;
 const cs=document.createElement('style');cs.textContent=`
#dmsB{position:absolute;z-index:7;right:6px;width:96px;height:56px;display:none;align-items:center;justify-content:center;gap:4px;padding:0 4px;background:${V('main','linear-gradient(#FFD23F,#F59E0B)')};color:${V('ink','#1C1917')};border:${V('b','3px solid #000')};border-radius:${V('r2','12px')};box-shadow:${V('s2','0 3px 0 #000')};font:400 ${V('t5','18px')}/1.1 ${V('font','"Black Han Sans",system-ui')};text-align:left;animation:dmsP 1.1s infinite}
#dmsB.on{display:flex}#dmsB .si{width:30px;height:30px;flex:none}#dmsB small{display:block;font:800 ${V('t1','11px')}/1.2 system-ui;margin-top:2px;white-space:nowrap}#dmsB:active{transform:translateY(2px);box-shadow:none}
@keyframes dmsP{50%{transform:scale(1.06)}}
#dmsS{position:absolute;inset:0;z-index:8;display:none;flex-direction:column;gap:8px;padding:8px;background:${V('win','#1D1B2C')};box-sizing:border-box}#dmsS.on{display:flex}
#dmsS>p{margin:0;display:flex;align-items:center;gap:6px;min-height:42px;color:${V('yl','#FFD23F')};font:400 ${V('t5','18px')}/1.15 ${V('font','"Black Han Sans",system-ui')}}#dmsS>p span{flex:1;min-width:0}#dmsS>p small{display:block;font:700 ${V('t2','12px')}/1.3 system-ui;color:${V('sub','#CBD5E1')}}
#dmsX{flex:none;width:42px;height:42px;display:flex;align-items:center;justify-content:center;background:${V('yl','#FFD23F')};color:${V('ink','#1C1917')};border:${V('b','3px solid #000')};border-radius:${V('r2','12px')};box-shadow:${V('s2','0 3px 0 #000')}}#dmsX .si{width:22px;height:22px}
#dmsC{flex:1;min-height:0;max-height:210px;display:flex;gap:8px;padding-bottom:4px}
#dmsC button{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 6px 8px;background:${V('card','#2A2740')};color:${V('txt','#fff')};border:${V('b','3px solid #000')};border-radius:${V('r2','12px')};box-shadow:${V('s2','0 3px 0 #000')};overflow:hidden}#dmsC button:active{background:${V('btn','#3D3958')};transform:translateY(2px);box-shadow:none}
#dmsC .ph{flex:1 1 60px;min-height:44px;max-height:96px;display:flex;align-items:center;justify-content:center;gap:2px}#dmsC .ph img{height:100%;max-height:84px;max-width:58%;object-fit:contain}#dmsC .ph .si{width:44px;height:44px;flex:none}
#dmsC b{font:400 ${V('t5','18px')}/1.1 ${V('font','"Black Han Sans",system-ui')};color:${V('yl','#FFD23F')};word-break:keep-all}#dmsC em{font:800 ${V('t1','11px')}/1.3 system-ui;color:${V('sub','#CBD5E1')};max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#dmsC small{font:700 ${V('t3','13px')}/1.3 system-ui;color:${V('txt','#fff')};word-break:keep-all;text-align:center}
#dmsC.n3 .ph{flex-direction:column;max-height:104px}#dmsC.n3 .ph img{height:auto;max-width:100%;max-height:50px}#dmsC.n3 .ph .si{width:34px;height:34px}#dmsC.n3 b{font-size:${V('t4','15px')}}#dmsC.n3 small{font-size:${V('t2','12px')}}
@media (max-height:700px){#dmsC.n3 .ph img{display:none}#dmsC .ph .si{width:38px;height:38px}}
.dus{position:relative}.dmsk{position:absolute;bottom:1px;right:5px;display:flex;gap:3px;pointer-events:none}.dus.op .dmsk{right:auto;left:5px}.dmsk i{width:18px;height:18px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:${V('in','#121020')};border:${V('b2','2px solid #000')};border-radius:6px}.dmsk .si{width:14px;height:14px}.dmsk i.nw{animation:dmsN .9s 3}@keyframes dmsN{40%{transform:scale(1.7);background:${V('yl','#FFD23F')}}}`;
 let B=null,P=null;const live=()=>!!(S&&S.dms&&!S.sim&&!over);
 const make=()=>{if(B)return;const m=document.querySelector('#game main'),f=document.querySelector('#game footer');if(!m||!f)return;document.head.append(cs);B=document.createElement('button');B.id='dmsB';B.setAttribute('aria-label','특기 고르기');B.innerHTML=`${si('star')}<span>특기<small>고르기</small></span>`;B.onclick=e=>{e.stopPropagation();try{sfx('click')}catch(q){}open(!P.classList.contains('on'))};m.append(B);
  P=document.createElement('div');P.id='dmsS';if(getComputedStyle(f).position==='static')f.style.position='relative';f.append(P)};
 const pic=id=>{const k='s_t_'+id;try{if(!DXC[k]&&typeof thumbOne==='function')thumbOne('t_'+id)}catch(e){}return DXC[k]?`<img src="${DXC[k]}" alt="">`:''};
 const open=on=>{make();if(!P)return;const st=S&&S.dms&&S.dms[0],c=st&&st.of;on=!!(on&&c&&live());P.classList.toggle('on',on);if(!on)return;const more=c.length>F.n;
  P.innerHTML=`<p><span>특기를 하나 골라요<small>${more?(S.egw?'알이':'목숨이')+' 뒤져서 보기가 하나 더 있어요':'이 타워 종류 모두에 붙어요 · 게임은 안 멈춰요'}</small></span><button id="dmsX" aria-label="나중에 고르기">${si('close')}</button></p><div id="dmsC" class="n${c.length}">${c.map((q,i)=>`<button data-i="${i}"><span class="ph">${pic(q.id)}${si(F.row(q)[1])}</span><em>${TB[q.id].n}</em><b>${F.nm(q)}</b><small>${F.row(q)[3]}</small></button>`).join('')}</div>`;
  P.querySelector('#dmsX').onclick=()=>open(false);P.querySelectorAll('#dmsC button').forEach(b=>b.onclick=()=>{if(F.pick(0,+b.dataset.i))open(false)})};
 /* 단추 자리: 오른쪽 줄에 빈칸이 있으면 거기, 없으면(작은 폰) 조합 스킬 왼쪽 아래 */
 const place=()=>{/* 알 훔치기: 판을 안 가리게 상점 탭 옆 셋째 칸(줄 높이는 그대로) */const eg=!!S.egw,tb=document.querySelector('#game .tabs'),mn=document.querySelector('#game main');if(tb&&(B.parentNode===tb)!==eg){(eg?tb:mn).append(B);B.classList.toggle('tb',eg);B.style.right=B.style.bottom=''}if(tb)tb.classList.toggle('ms3',eg&&B.classList.contains('on'));if(eg)return;const m=B.parentNode.getBoundingClientRect(),l=$('lane').getBoundingClientRect(),k=(document.querySelector('.skb')||m).getBoundingClientRect(),gap=l.height&&k.height?k.top-l.bottom:0;if(!m.height)return;if(gap>=72){B.style.right='6px';B.style.bottom=Math.round(m.bottom-k.top+(gap-56)/2)+'px'}else{B.style.right=Math.round(m.right-(k.height?k.left:m.right)+8)+'px';B.style.bottom='10px'}};
 const icons=(i,nw)=>{const e=document.querySelector(i?'#duoV .op':'#duoV .me');if(!e)return;let q=e.querySelector('.dmsk');const L=S&&S.dms?S.dms[i].pk:[];if(!q){if(!L.length)return;q=document.createElement('span');q.className='dmsk';e.append(q)}q.innerHTML=L.map((c,j)=>`<i class="${nw&&j===L.length-1?'nw':''}" title="${F.nm(c)}">${si(F.row(c)[1])}</i>`).join('')};
 F.ui={open,draw(){if(!B&&!(S&&S.dms))return;/* 특기 없는 판에선 아무것도 안 만듦 */make();if(!B)return;[0,O].forEach(i=>icons(i));open(false);this.tick()},
  tick(){if(!B)return;const st=live()&&S.dms[0],on=!!(st&&st.of);if(on!==B.classList.contains('on')){B.classList.toggle('on',on);if(!on&&B.classList.contains('tb'))B.parentNode.classList.remove('ms3');if(on){place();try{sfx('unlock',{k:'dms'})}catch(e){}haptic(30)}else P.classList.remove('on')}else if(on&&S.t-(F.ui.pt||0)>1){F.ui.pt=S.t;place()}},
  got(i,c){icons(i,1);if(S.egw){if(i===0)try{sfx('ms_lvup')}catch(e){}return}/* 알 훔치기는 조용히: 이름표 옆 작은 그림만 */const n=F.nm(c);if(i===0){toast(`${TB[c.id].n}에 '${n}' 특기가 붙었어요`);try{sfx('ms_lvup')}catch(e){}}else toast(`상대가 '${n}' 특기를 골랐어요`)}};
 {const _h=hud;hud=function(){const r=_h.apply(this,arguments);if(B)F.ui.tick();return r}}
})();
