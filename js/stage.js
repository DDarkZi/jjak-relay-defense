/* 🗺️ v25.0 스테이지 모드(사용자 12-13 "땡땡마법사·탕탕특공대처럼 스테이지형"): 혼자 하는 챕터·스테이지 진행.
   - 다른 7명 판 없음(미니맵·유닛 전송 숨김). 새는 정해진 웨이브로 내 판에 들어오고, 마지막 웨이브를 다 막으면 클리어.
   - 별: 목숨 80↑ ⭐⭐⭐ · 40↑ ⭐⭐ · 그 밖 ⭐. 처음 깨면 깃털, 별을 더 따면 그만큼 더.
   - 저장 SV.stg = {'1-1':3,...}. 한 챕터 5스테이지, 5번째는 보스.
   - game.js 훅: start() 끝의 stgInit() · step() 처음 stgTick() · 승패 판정 stgEnd() · lateMul·처치 보상 kr · bSc의 b.bs(보스 크기) */
const STG={pend:null};
const STG_CH=[
 {n:'풀밭 마을',ic:'🌱',G:['chick','kiwi','turkey','rooster','goose','duck'],A:['pigeon','parrot'],th:0,boss:'turkey',bn:'대왕 칠면조',bk:'꼬르륵… 추수감사절은 취소다!',hp0:1,g0:650},
 {n:'바닷가 항구',ic:'🏖',G:['penguin','duck','woodpecker','flamingo'],A:['seagull','pirate','swan','crow'],th:4,boss:'pelican',bn:'해적선장 펠리컨',bk:'부리 주머니에 보물(과 갈매기)을 가득 담았다!',hp0:.9,g0:800},
 {n:'폭풍 산맥',ic:'⛰',G:['woodpecker','peacock','dodo','owl'],A:['crow','falcon','albatross','eagle'],th:2,boss:'b_stormking',bn:'폭풍왕 콘도르',bk:'번개 왕관이 번쩍! 하늘이 내 편이다!',hp0:.72,g0:1000}];
const STG_N=5,STG_T0=170,STG_K=1.13,STG_BOSS=24;
/* 새 1마리 체력 = 목표 × (그 새 체력 / 챕터 지상 새 평균)^0.3 → 튼튼한 새는 조금 더 튼튼, 챕터가 바뀌어도 난이도가 이어짐 */
function stgHP(C,b,t){const L=C.G.map(i=>UB[i].hp),ref=Math.exp(L.reduce((a,v)=>a+Math.log(v),0)/L.length);return Math.round(t*Math.pow(b.hp/ref,.3))}
const stgKey=(c,s)=>`${c+1}-${s+1}`;
function stgSV(){SV.stg=SV.stg||{};return SV.stg}
function stgOpen(c,s){if(c===0&&s===0)return true;const k=s>0?stgKey(c,s-1):stgKey(c-1,STG_N-1);return !!stgSV()[k]}
/* 웨이브 만들기: 스테이지가 뒤로 갈수록 새 수·체력·섞이는 종류가 늘어남. 그룹 [새 id, 마리, 간격(초), 체력 배율] */
function stgMake(c,s){const C=STG_CH[c],gi=c*STG_N+s,boss=s===STG_N-1,nW=6+s+(boss?1:0),hp=STG_T0*Math.pow(STG_K,gi)*(C.hp0||1),W=[];/* hp = 이 스테이지 새 1마리 목표 체력(종류별 차이는 stgHP에서 줄여서) */
 let seed=gi*977+13;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 for(let w=0;w<nW;w++){const k=w/Math.max(1,nW-1),g=[],tier=Math.min(C.G.length-1,Math.floor(k*(C.G.length-1)+rnd()*1.2+s*.35)),hm=hp*(.65+.75*k);/* 첫 웨이브는 약하게, 마지막은 1.4배 */
  const gb=C.G[tier],ng=Math.round(4+w*.9+s*.6+c*.5);g.push([gb,ng,Math.max(.4,.85-.03*w),hm]);
  if((s>=1||c>0)&&w%2===1){const ab=C.A[Math.min(C.A.length-1,Math.floor(k*C.A.length*.9+rnd()*.6+(s>=3?.6:0)))];g.push([ab,Math.round(2+w*.5+s*.4),.7,hm])}
  if(w>=3&&rnd()<.5){const fb=C.G[Math.max(0,tier-1)];g.push([fb,Math.round(3+w*.8),.35,hm*.7])}/* 빠른 잔챙이 떼 */
  W.push({g})}
 if(boss){const bw=W[nW-1];bw.boss=1;bw.g.unshift(['@boss',1,0,hp*1.4])}
 return {c,s,key:stgKey(c,s),n:`${C.ic} ${C.n} ${stgKey(c,s)}${boss?' 👑보스':''}`,W,gold:C.g0+s*40,boss}}
/* 보스: 원래 새 디자인 그대로 크게(bs) + 왕관. 체력 = 그 새 기본 체력 × 배율 */
function stgBoss(C,hm){const base=UB[C.boss]||UB.turkey,c=STG_CH.indexOf(C),h=Math.round(hm*STG_BOSS);/* 보스 체력 = 마지막 웨이브 목표 체력 × STG_BOSS */
 return Object.assign({},base,{n:`👑 ${C.bn}`,sn:C.bn,boss:1,bs:C.boss==='pelican'?2.1:2.3,hp:h,hp0:h,c:900,dm:30,sp:base.sp*.75,count:1,carry:C.boss==='pelican'?6:base.carry})}
function stgStart(c,s){STG.pend=stgMake(c,s);ovl('stgm',0);try{start()}catch(e){console.error(e);STG.pend=null}}
/* start() 끝에서 부름: 스테이지면 판 구성, 아니면 스테이지 표시 지우기 */
function stgInit(){const gm=$('game');if(!STG.pend||(S&&S.sim)){if(gm)gm.classList.remove('stgm');if(S)S.stg=null;return}
 const d=STG.pend;STG.pend=null;STG.cur=d;try{REC=null}catch(e){}/* 스테이지 판은 알파고 학습용 사람 기록에 넣지 않음 */
 S.stg={d,wi:-1,q:[],nt:8,wt:0,kr:2,done:0,ui:0};S.pl.forEach((p,i)=>{if(!i){p.gold=d.gold;p.income=36;return}p.alive=false;p.cfg=null;p.units=[];p.dieT=0});
 S.off=STG_CH[d.c].th||0;/* 바닥 테마 = (보는 판+S.off)%8%5 → 챕터 테마 */S.pl[0].name=`${d.n}`;if(gm)gm.classList.add('stgm');try{$('t1').onclick()}catch(e){}stgUI(1);
 setTimeout(()=>{try{toast(`${d.n} · 웨이브 ${d.W.length}개를 막으면 클리어!`)}catch(e){}},400)}
function stgWaveGo(){const st=S.stg,d=st.d;st.wi++;const w=d.W[st.wi];if(!w)return;st.wt=0;st.call=0;const C=STG_CH[d.c];
 w.g.forEach(([id,n,gap,hm],gi)=>{let b=id==='@boss'?stgBoss(C,hm):UB[id];if(!b)return;const h=id==='@boss'?b.hp:stgHP(C,b,hm);for(let i=0;i<n;i++)st.q.push({t:st.wt+(gi*1.2)+i*gap,b,h})});
 st.q.sort((a,b)=>a.t-b.t);if(!S.sim){sfx('alarm',{mul:1});if(w.boss){stgBan(`⚠️ 보스 등장! 👑 ${C.bn}`,C.bk);haptic([120,80,120])}else stgBan(`🌊 웨이브 ${st.wi+1} / ${d.W.length}`,stgPeek(w))}}
function stgPeek(w){return w.g.map(([id,n])=>id==='@boss'?'👑':`${UB[id].ic}×${n}`).join('  ')}
function stgBan(a,b){const e=$('stgB');if(!e)return;e.innerHTML=`<b>${a}</b>${b?`<small>${b}</small>`:''}`;e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
function stgTick(dt){const st=S.stg;if(!st||st.done||S.cdn>0)return;const p=S.pl[0],d=st.d;
 if(st.wi<0||(!st.q.length&&st.wi<d.W.length-1)){st.nt-=dt;if(st.wi>=0&&!p.units.length&&st.nt>4)st.nt=4;if(st.nt<=0){if(st.wi>=0){const bn=40+15*st.wi;p.gold+=bn;p.earn=(p.earn||0)+bn;if(!S.sim)toast(`💰 웨이브 보너스 +${bn}G`)}stgWaveGo();st.nt=28+st.wi*1.5}}
 st.wt+=dt;while(st.q.length&&st.q[0].t<=st.wt){const e=st.q.shift(),h=e.h;spawn(p,e.b,1,h,{mig:1,mh:h})}
 if(st.wi>=d.W.length-1&&!st.q.length&&!p.units.length&&p.alive&&!over){st.done=1;stgEnd(true)}
 if((st.ui-=dt)<=0){st.ui=.25;stgUI()}}
/* 웨이브 일찍 부르기: 남은 시간 × 2G 보너스 */
function stgCall(){const st=S&&S.stg;if(!st||st.q.length||st.wi>=st.d.W.length-1||S.cdn>0)return;const g=Math.max(0,Math.round(st.nt*2));S.pl[0].gold+=g;st.nt=0;if(g)toast(`⏩ 일찍 부르기 +${g}G`);stgUI()}
function stgUI(force){const e=$('stgI');if(!e||!S||!S.stg)return;const st=S.stg,d=st.d,n=d.W.length,wi=Math.max(0,st.wi+1),left=st.q.length+S.pl[0].units.length;
 const canCall=!st.q.length&&st.wi<n-1&&S.cdn<=0;const h=`<div class="sk">${d.key}</div><div class="sw">🌊 ${Math.min(wi,n)}/${n}</div><div class="sl">🐦 ${left}</div>`+(canCall?`<button id="stgC">⏩ ${Math.ceil(Math.max(0,st.nt))}s<small>+${Math.round(Math.max(0,st.nt)*2)}G</small></button>`:'');
 if(h!==e._h){e._h=h;e.innerHTML=h;const b=$('stgC');if(b)b.onclick=stgCall}}
function stgStars(life){return life>=80?3:life>=40?2:1}
function stgEnd(win){if(over)return;over=true;const st=S.stg,d=st.d,me=S.pl[0];sfx(win?'win':'lose');sfx('bgm_stop');
 const sv=stgSV(),old=sv[d.key]||0,star=win?stgStars(me.life):0;let gain=0;
 if(win){if(!old)gain+=d.boss?12:5;gain+=Math.max(0,star-old)*2;if(star>old)sv[d.key]=star;SV.coins+=gain;svSave()}
 $('eT').textContent=win?'⭐'.repeat(star)+'☆'.repeat(3-star):'💀';$('eH').textContent=win?`${d.key} 클리어!`:`${d.key} 실패…`;
 $('eP').textContent=`${d.n} · 웨이브 ${Math.min(st.wi+1,d.W.length)}/${d.W.length} · 남은 목숨 ${me.life} · 처치 ${S.kills} · ⏱ ${fmt(S.t)}`;
 $('eres').innerHTML=win?`<p class="m">⭐ 목숨 80↑ 별 3개 · 40↑ 별 2개</p>`:`<p class="m">💡 ${stgHint(d)}</p>`;
 $('ew').innerHTML=win?`<div class="rw">🪶 깃털 +${gain} <small>(${old?`최고 별 ${Math.max(old,star)}개`:'첫 클리어'} · 보유 ${SV.coins})</small></div>`:'';
 ['spec','revive'].forEach(i=>{const b=$(i);if(b)b.style.display='none'});
 let nb=$('stgN');if(!nb){nb=document.createElement('button');nb.id='stgN';nb.className=$('again').className;$('again').parentNode.insertBefore(nb,$('again'));nb.onclick=()=>{const x=nb._nx;if(x)stgStart(x[0],x[1])}}
 const nx=d.s<STG_N-1?[d.c,d.s+1]:d.c<STG_CH.length-1?[d.c+1,0]:null;nb._nx=win&&nx?nx:null;nb.textContent=nx?`▶ 다음 스테이지 ${stgKey(nx[0],nx[1])}`:'';nb.style.display=win&&nx?'':'none';
 $('end').style.display='flex';try{endBtnDelay()}catch(e){}}
function stgHint(d){const C=STG_CH[d.c];return d.boss?'보스는 체력이 아주 많아요. 길을 벽으로 늘리고 강한 타워를 업그레이드해요':C.A.length&&d.s>=1?'🎯 공중 새는 알 새총·깃털 대공·그물포로 막아요':'🧱 벽 둥지로 길을 길게 만들면 타워가 더 오래 때려요'}
/* 🗺️ 스테이지 고르기 창 */
function stgMenu(){let m=$('stgm');if(!m){m=document.createElement('div');m.id='stgm';m.className='ovl';document.body.append(m)}
 const sv=stgSV(),tot=Object.values(sv).reduce((a,b)=>a+b,0);
 let h=`<div class="mbox stgbox"><div class="mhd">🗺️ 스테이지 <small>⭐ ${tot}/${STG_CH.length*STG_N*3}</small></div>`;
 STG_CH.forEach((C,c)=>{const op=stgOpen(c,0);h+=`<div class="stgch${op?'':' lock'}"><div class="stgct">${C.ic} 챕터 ${c+1} · ${C.n}${op?'':' 🔒'}</div><div class="stgrow">`;
  for(let s=0;s<STG_N;s++){const k=stgKey(c,s),o=stgOpen(c,s),n=sv[k]||0,bs=s===STG_N-1;h+=`<button class="stgs${o?'':' lock'}${bs?' boss':''}${n?' clr':''}" data-c="${c}" data-s="${s}"${o?'':' disabled'}><b>${bs?'👑':k}</b><i>${o?'⭐'.repeat(n)+'<em>'+'☆'.repeat(3-n)+'</em>':'🔒'}</i></button>`}
  h+=`</div></div>`});
 h+=`<p class="m">혼자 하는 모드예요. 정해진 새 웨이브를 막으면 클리어! 별을 모으면 🪶 깃털을 받아요.</p><button class="lplay mok" id="stgx">닫기</button></div>`;
 m.innerHTML=h;m.querySelectorAll('.stgs').forEach(b=>b.onclick=()=>{if(b.disabled)return;stgStart(+b.dataset.c,+b.dataset.s)});$('stgx').onclick=()=>ovl('stgm',0);ovl('stgm',1)}
/* 보스 왕관: 머리 위 금관(모든 새 공통, 머리 위치는 birdMesh2 기본값 기준) */
(function(){const _b=birdMesh3;birdMesh3=function(b,oc){const g=_b(b,oc);if(b&&b.boss){try{const hx=HEADX[b.id],z0=.26+(LIFT[b.id]||0),hz=hx?hx.hz:z0+.2,hy=hx?hx.hy:-.3,hr=hx?hx.hr:.15,cr=new THREE.Group(),G=new THREE.MeshLambertMaterial({color:0xfacc15,emissive:0x5a3a00}),R=new THREE.MeshLambertMaterial({color:0xef4444,emissive:0x400000});
  const band=new THREE.Mesh(new THREE.CylinderGeometry(.09,.08,.05,12,1,true),G);band.material.side=THREE.DoubleSide;band.rotation.x=Math.PI/2;cr.add(band);
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2,k=new THREE.Mesh(new THREE.ConeGeometry(.026,.07,6),G);k.rotation.x=Math.PI/2;k.position.set(Math.cos(a)*.085,Math.sin(a)*.085,.055);cr.add(k);const j=new THREE.Mesh(new THREE.SphereGeometry(.016,8,6),R);j.position.set(Math.cos(a)*.088,Math.sin(a)*.088,.0);cr.add(j)}
  cr.position.set(0,hy+.02,hz+hr*.92);cr.rotation.x=-.15;cr.userData.noStone=1;g.add(cr)}catch(e){}}return g}})();
/* 로비 버튼 */
(function(){const go=$('go');if(!go||$('stgb'))return;const b=document.createElement('button');b.id='stgb';b.className='lstg';b.innerHTML='<i>🗺️</i><span>스테이지</span>';go.parentNode.insertBefore(b,go);b.onclick=stgMenu;
 const ag=$('again');if(ag){const o=ag.onclick;ag.onclick=()=>{if(S&&S.stg&&STG.cur){$('end').style.display='none';return stgStart(STG.cur.c,STG.cur.s)}o&&o()}}
 const hm=$('home');if(hm){const o=hm.onclick;hm.onclick=(...a)=>{const r=o&&o(...a);try{$('game').classList.remove('stgm')}catch(e){}if(S&&S.stg&&STG.cur)setTimeout(()=>{try{if($('title').style.display!=='none')stgMenu()}catch(e){}},50);return r}}
 const mn=document.querySelector('#game main');if(mn&&!$('stgB')){const e=document.createElement('div');e.id='stgB';mn.append(e)}
 const sd=document.querySelector('#game .side');if(sd&&!$('stgI')){const e=document.createElement('div');e.id='stgI';sd.prepend(e)}})();
