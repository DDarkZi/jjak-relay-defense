/* 🥚♾️ v30.0 새 모드 2개(사용자 12-16 '수상한 알 이벤트 맵, 무한의 새 떼'). 회의록 docs/meetings/2026-12-16-도입회의_밤샘_모드·메인·상점.md
   - 둘 다 스테이지 판(S.stg) 구조를 그대로 빌려 씀: d.mode = 'egg' | 'inf'. 별·보스 정찰새·다음 판 이동은 안 함(stgEnd를 맨 바깥에서 가로채서 자체 결과창).
   - 수상한 알 농장(egg): 하루 보너스 맵. 다리 달린 알이 굴러옴 → EGGD.T초 안에 못 깨면 부화해서 병아리가 됨. 깬 알 6개마다 깃털 1, 하루 최대 EGGD.cap.
     황금알은 3개로 셈. 마지막 웨이브엔 알통 대장닭이 걸어가며 알을 낳음. 저장 SV.eggD{d:날짜,g:오늘 받은 깃털,best}
   - 무한의 새 떼(inf): 목숨이 0이 될 때까지. 5웨이브마다 다음 챕터 새들, 10웨이브마다 그 챕터 보스. 체력 INF.h0×INF.k^(웨이브-1), 한 웨이브 최대 INF.cap마리.
     카드는 3웨이브마다. 기록 SV.inf{best,ms:{10:1..}}: 10·20·30·40·50웨이브 처음 도달 때만 깃털(반복 파밍 없음)
   - 끄기: MODES.on=false 또는 주소 ?modes=0 (메인 화면 버튼만 숨김). 시험 smoke egg·inf */
const MODES={on:!/[?&]modes=0/.test(location.search),open:/[?&]modes=1/.test(location.search)};/* v30.3 출시: 1-5를 깨야 열림(시험은 ?modes=1) *//* open: 테스트 기간엔 잠금 없이 열림(출시 때 false → 1-5 보스를 깨야 열림) */
const EGGD={T:12,cap:6,per:6,hk:1,W:[4,5,6,6,7,8]};
const INF={h0:180,k:1.1,cap:40,cardE:3,ms:[[10,3],[20,5],[30,8],[40,10],[50,15]]};
/* v30.2 (사용자 12-19 '무한 모드는 일단 닫고 준비 중으로') MODES.soon[k]면 메인 카드에 '준비 중', 시험은 ?inf=1 */
MODES.soon={inf:false,egg:!/[?&]egg=1/.test(location.search)};/* v31.0 (사용자 12-21 '수상한 알 닫고 무한은 실험용으로 열어') 알은 준비 중(시험 ?egg=1), 무한은 MODES.lab이라 1-5 잠금 없이 '실험 중' */
MODES.lab={inf:true};
/* v39.1 (사용자 12-25 '수상한 알·무한 모드 제거하고 알 훔치기로') 메인 카드에서 뺌. 코드와 기록(SV.eggD·SV.inf)은 그대로 두고, 시험할 때만 카드가 보임: ?egg=1 · ?inf=1(또는 ?nest=1) · ?modes=1 */
MODES.show={egg:/[?&](egg|modes)=1/.test(location.search),inf:/[?&](inf|nest|modes)=1/.test(location.search)};
function modeOpen(k){if(!MODES.on||MODES.soon[k])return false;if(MODES.lab&&MODES.lab[k])return true;if(MODES.open)return true;return !!(SV.stg&&SV.stg['1-5'])}
function eggSV(){const t=new Date().toDateString();SV.eggD=SV.eggD||{d:t,g:0,best:0};if(SV.eggD.d!==t){SV.eggD.d=t;SV.eggD.g=0}return SV.eggD}
function infSV(){SV.inf=SV.inf||{best:0,ms:{}};SV.inf.ms=SV.inf.ms||{};return SV.inf}
/* 진행도: 깬 가장 뒤 챕터(없으면 0) → 알·새 체력 기준 */
function modeTopC(){let c=0;for(let i=0;i<STG_CH.length;i++)if(SV.stg&&SV.stg[stgKey(i,0)])c=i;return c}
function eggMake(){const c=modeTopC(),C=STG_CH[c],t=Math.round(STG_T0*Math.pow(STG_K,c*STG_N)*(C.hp0||1)*STG.hk*EGGD.hk),W=EGGD.W.map((n,i)=>({g:[['egg_legs',n,Math.max(.6,1.1-i*.08),t*(1+i*.12),1]]}));
 W[W.length-1].g.push(['eggchief',1,2.5,t*1.6,1]);
 return {mode:'egg',c:0,tc:c,s:0,h:0,key:'EGG',lb:'수상한 알',n:'수상한 알 농장',W,gold:C.g0,boss:0,mod:'',mi:'',eh:t,ms:{k:'none',n:'',i:'goal'},intro:`${si('egg')} 수상한 알 농장! 알이 부화하기 전에 깨 주세요 · 깬 알 ${EGGD.per}개마다 ${si('feather')}1`}}
function infWave(n){const c=Math.floor((n-1)/5)%STG_CH.length,C=STG_CH[c],hm=INF.h0*Math.pow(INF.k,n-1),g=[],R=a=>a[Math.floor(Math.random()*a.length)],tot=Math.min(INF.cap,6+n);
 const nG=Math.max(3,Math.round(tot*.6)),nA=n>=3?Math.round(tot*.25):0,nS=tot-nG-nA;g.push([R(C.G),nG,Math.max(.35,.8-n*.01),hm,1]);if(nA)g.push([R(C.A),nA,.7,hm,1]);if(nS>0)g.push([C.G[0],nS,.35,hm*.6,1.1]);
 if(C.E&&n%3===0)g.push([C.E,1+Math.floor(n/15),1.6,hm,1]);const w={g,c};if(n%10===0){w.boss=1;g.unshift(['@boss',1,0,hm*1.4])}return w}
function infMake(){const d={mode:'inf',c:0,s:0,h:0,key:'INF',lb:'무한',n:'무한의 새 떼',W:[],gold:800,boss:0,mod:'',mi:'',ms:{k:'none',n:'',i:'goal'},intro:`${si('inf')} 무한의 새 떼! 목숨이 다할 때까지 버텨요 · 최고 기록 ${infSV().best}웨이브`};for(let i=1;i<=3;i++)d.W.push(infWave(i));return d}
function modeStart(k){if(!modeOpen(k))return;STG.anim=null;STG.pend=k==='egg'?eggMake():infMake();try{['stgm','modem'].forEach(i=>{if($(i))ovl(i,0)})}catch(e){}try{$('title').style.display='none'}catch(e){}try{start()}catch(e){console.error(e);STG.pend=null}}
(function(){
 /* 무한: 웨이브가 떨어지기 전에 미리 붙이고, 그 웨이브의 챕터·딱지 비율로 바꿈 */
 const _wg=stgWaveGo;stgWaveGo=function(){const st=S&&S.stg,d=st&&st.d;if(d&&d.mode==='inf'){while(d.W.length<st.wi+5)d.W.push(infWave(d.W.length+1));const w=d.W[st.wi+1];if(w){d.c=w.c;d.s=(st.wi+1)%4;d.bdr=Math.min(.5,.05+.01*(st.wi+1))}}
  const r=_wg.apply(this,arguments);
  try{if(d&&d.mode==='egg'){const gi=Math.floor(Math.random()*Math.max(1,st.q.filter(e=>!e._m&&e.b.id==='egg_legs').length));let i=0;st.q.forEach(e=>{if(e._m)return;e._m=1;if(e.b.id!=='egg_legs')return;e.h=Math.round(e.h);if(i++===gi){e.b=Object.assign({},e.b,{_gold:1});e.h=Math.round(e.h*1.6)}})}}catch(e){console.error(e)}return r};
 const _t=stgTick;stgTick=function(dt){const st=S&&S.stg,d=st&&st.d;if(d&&d.mode==='inf'&&st.wi>=0&&st.nt>30)st.nt=30;const r=_t(dt);if(!d||!d.mode||!S.stg)return r;
  try{const p=S.pl[0];if(d.mode==='egg'){for(const u of p.units){if(u.bp.id==='egg_legs'&&!u._eg){u._eg=1;u.hatch=1;u.ha=-(EGGD.T-BAL.hatchT);if((u.mh||u.hp)<d.eh*.3){u.hp=u.mh=Math.round(d.eh*.5);u.ha=-(EGGD.T*.6-BAL.hatchT)}u.eb=Math.max(0,(d.eh*2.2-200)/2);if(u.bp._gold){u.gold=1;if(!S.sim)try{popTxt(u,'황금알!')}catch(e){}}}
    else if(u._eg&&u.hd&&!u._hc){u._hc=1;st.hatchN=(st.hatchN||0)+1;if(!S.sim)try{popTxt(u,u.gold?'금수저 삐약!':'삐약!')}catch(e){}}
    if(u.bp.id==='eggchief'&&!u._say){u._say=1;if(!S.sim)try{popTxt(u,'이 알들, 내 알 아님!');stT(`${si('warn')} 알통 대장닭 등장! 걸어가며 알을 낳아요`)}catch(e){}}}
   const ek=st.eggK||0,f=Math.floor(ek/EGGD.per);if(f!==st._ef){st._ef=f;modeHud()}}
  else if(d.mode==='inf'&&st.wi+1!==st._iw){st._iw=st.wi+1;modeHud()}}catch(e){console.error(e)}return r};
 /* 수상한 알: 부화 전에 깬 알 세기(황금알은 3개) */
 const _d=dmgU;dmgU=function(u,...a){const r=_d(u,...a);try{const st=S&&S.stg;if(st&&st.d.mode==='egg'&&u&&u.hp<=0&&!u._ct&&u.bp&&u.bp.id==='egg_legs'&&!u.hd){u._ct=1;st.eggK=(st.eggK||0)+(u.gold?3:1);if(!S.sim&&u.gold)try{popTxt(u,'황금알 깨짐! +3')}catch(e){}}}catch(e){console.error(e)}return r};
 /* 무한: 카드는 INF.cardE웨이브마다만(매 웨이브 창이 뜨면 시간이 자꾸 멈춤) */
 const _co=stgCardOpen;stgCardOpen=function(){const st=S&&S.stg;if(st&&st.d.mode==='inf'&&(st.wi+1)%INF.cardE!==0)return;return _co.apply(this,arguments)};
 /* 판 끝: 모드면 자체 결과창 */
 const _e=stgEnd;stgEnd=function(win){const st=S&&S.stg,d=st&&st.d;if(!d||!d.mode)return _e.apply(this,arguments);if(over)return;over=true;
  try{const ae=$('aug');if(ae&&ae.querySelector('.stgcd')){ae.style.display='none';ae.classList.remove('stgdim')}}catch(e){}try{msClean()}catch(e){}try{sfx(win||d.mode==='inf'?'win':'lose');sfx('bgm_stop')}catch(e){}
  const me=S.pl[0];let gain=0,big='',sub='',rows='';
  if(d.mode==='egg'){const sv=eggSV(),ek=st.eggK||0,can=Math.max(0,EGGD.cap-sv.g);gain=Math.min(can,Math.floor(ek/EGGD.per));sv.g+=gain;const nb=ek>sv.best;if(nb)sv.best=ek;
   big=`깬 알 ${ek}개`;sub=`${win?'농장을 지켰어요!':'알에게 밀렸어요…'} · 부화 ${st.hatchN||0}마리${nb?' · 최고 기록!':''}`;
   rows=`<p class="m">${si('egg')} 깬 알 ${EGGD.per}개마다 ${si('feather')}1 · 오늘 ${sv.g}/${EGGD.cap}${sv.g>=EGGD.cap?' (오늘 보상 다 받음 · 기록 도전은 계속)':''}</p>`}
  else{const sv=infSV(),w=Math.max(0,st.wi),nb=w>sv.best;if(nb)sv.best=w;const got=[];INF.ms.forEach(([n,f])=>{if(w>=n&&!sv.ms[n]){sv.ms[n]=1;gain+=f;got.push(`${n}웨이브 +${f}`)}});
   big=`${w}웨이브`;sub=`${nb?'최고 기록!':`최고 기록 ${sv.best}웨이브`} · 처치 ${S.kills}`;
   rows=`<p class="m">${si('inf')} ${INF.ms.map(([n,f])=>`${n}웨이브 ${sv.ms[n]?si('win'):`+${f}`}`).join(' · ')}</p>`+(got.length?`<p class="m">${si('medal')} 처음 도달: ${got.join(' · ')}</p>`:'')}
  SV.coins+=gain;svSave();
  $('eT').innerHTML=si(d.mode==='egg'?'egg':'inf','sib');$('eH').textContent=big;$('eP').textContent=`${d.n} · ${sub} · ${fmt(S.t)}`;
  $('eres').innerHTML=rows+(st.cards.length?`<div class="stgec">${st.cards.map(k=>{const c=STG_CD.find(x=>x.k===k);return`<span style="--c:${STG_CC[c.r]}">${si(c.i)}${c.n}</span>`}).join('')}</div>`:'');
  $('ew').innerHTML=`<div class="rw stgfw">${si('feather')}<b>+${gain}</b><small>${sub}</small></div>`;
  try{if(d.mode==='inf'&&MSC.on&&!S.sim){const dmg=Object.assign({},(st.ms&&st.ms.xp)||{}),k=Math.floor(Math.max(0,st.wi)/5);if(k>0){const sv=msSV();if(sv.pend)mscAuto();const o=mscRoll(dmg);if(o.length){sv.pend={o,k};svSave();mscShow(sv.pend)}}}}catch(e){console.error(e)}
  ['spec','revive'].forEach(i=>{const b=$(i);if(b)b.style.display='none'});const nb=$('stgN');if(nb)nb.style.display='none';
  try{stgResUI(true);$('end').classList.toggle('lose',d.mode==='egg'&&!win);$('home').innerHTML=`${si('home')} 메인`}catch(e){console.error(e)}$('end').style.display='flex';try{endBtnDelay()}catch(e){}try{lobModes()}catch(e){}};
})();
/* 판 위 작은 표시(깬 알·웨이브) */
function modeHud(){const st=S&&S.stg;if(!st||!st.d.mode||S.sim)return;let e=$('modeH');if(!e){const mn=document.querySelector('#game main');if(!mn)return;e=document.createElement('div');e.id='modeH';mn.append(e)}
 e.style.display='';e.innerHTML=st.d.mode==='egg'?`${si('egg')}<b>${st.eggK||0}</b><small>${si('feather')}${Math.min(EGGD.cap-eggSV().g,Math.floor((st.eggK||0)/EGGD.per))}</small>`:`${si('inf')}<b>${Math.max(1,st.wi+1)}</b><small>${!infSV().best?'첫 도전':st.wi+1>infSV().best?'신기록!':'최고 '+infSV().best}</small>`}
(function(){const _i=stgInit;stgInit=function(...a){const r=_i.apply(this,a);try{const e=$('modeH');if(e)e.style.display='none';if(S&&S.stg&&S.stg.d.mode)modeHud()}catch(e){}return r}})();
