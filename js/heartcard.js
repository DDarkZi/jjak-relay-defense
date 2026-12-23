/* 💗 v27.5 스테이지 하트 + 🃏 숙련도 카드 (사용자 12-15, 제미나이 회의 docs/meetings/2026-12-15-도입회의_하트·숙련도카드.md)
   하트: 최대 HRT.max개, HRT.min분마다 1개. 시작할 때 1개 먼저 쓰고 이기면 돌려받음(=지면만 잃음, 중간에 나가도 잃음 → 꼼수 막기).
         매일 첫 접속에 가득 무료 충전, 깃털 HRT.fF개로 가득 채우기. 8인 대전엔 없음. 시험(STG.auto·S.sim·?heart=0)엔 안 씀.
   카드: 숙련도 레벨이 경험치 대신 카드 장수로 오름(SV.ms.xp = 카드 장수, v2로 옮김, 옛 경험치는 SV.ms.xo).
         판이 끝나면 3장 중 1장(이번 판 많이 쓴 타워·아직 덜 큰 타워·아무 타워) × 장수, 깃털로 원하는 타워 카드 묶음 사기(무작위 뽑기 없음).
         Lv15를 넘는 카드는 1장 = 깃털 1개. 저장 SV.hrt{n,t,d} · SV.ms.pend(아직 안 고른 카드) */
const HRT={max:5,min:20,fF:15,open:false};/* 💤 사용자 12-15 '하트는 꺼 두고 카드만 먼저': open:false면 하트 안 씀(칩·창·차감 없음), 카드는 그대로 */
const MSC={need:[0,2,5,9,14,20,26,34,42,51,60,70,80,92,103,115],pk:5,pkF:10,on:!/[?&]card=0/.test(typeof location!=='undefined'?location.search:'')};
/* 🛟 v29.4 안전장치(회의 12-15): MSC.on=false(또는 주소 ?card=0)면 카드를 통째로 끄고, 저장된 카드 장수를 같은 레벨·같은 진행률의 예전 경험치로 되돌림(mscRevert). ⚠️ 카드를 뺄 땐 git revert로 이 파일을 지우지 말고 MSC.on=false로 끌 것(옛 코드는 카드 장수를 경험치로 읽어 레벨이 떨어짐). */
/* 아이콘(카드 앞·뒤) — 스테이지 아이콘 규칙(외곽선 #1f2937, 6색) */
SI.card=`<rect x="5" y="3" width="14" height="18" rx="2.4" fill="#A78BFA"/><rect x="7.6" y="5.6" width="8.8" height="8" rx="1.4" fill="#fff"/><path d="M9.5 17.5h5" fill="none" stroke-width="1.8"/>${SI_HL(8,6.5,1.1)}`;
SI.cards=`<rect x="3" y="5" width="12" height="16" rx="2.2" fill="#60A5FA" transform="rotate(-10 9 13)"/><rect x="9" y="3" width="12" height="16" rx="2.2" fill="#A78BFA"/><rect x="11.4" y="5.6" width="7.2" height="6.6" rx="1.2" fill="#fff"/>`;

function hrtOff(){try{return !HRT.open||(typeof STG!=='undefined'&&STG.auto)||(S&&S.sim)||/[?&]heart=0/.test(location.search)}catch(e){return true}}
function hrtSV(){if(!SV.hrt)SV.hrt={n:HRT.max,t:Date.now(),d:''};return SV.hrt}
function hrtSync(){const h=hrtSV(),now=Date.now(),T=HRT.min*60000,td=new Date().toDateString();
 if(h.d!==td){h.d=td;if(h.n<HRT.max){h.n=HRT.max;h.fr=1}}/* 매일 첫 접속 무료 가득 충전 */
 if(h.n>=HRT.max)h.t=now;else{const k=Math.floor((now-h.t)/T);if(k>0){h.n=Math.min(HRT.max,h.n+k);h.t=h.n>=HRT.max?now:h.t+k*T}}return h}
function hrtLeft(){const h=hrtSync();return h.n>=HRT.max?0:Math.max(0,HRT.min*60000-(Date.now()-h.t))}
function hrtClock(ms){const s=Math.ceil(ms/1000);return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`}
function hrtUse(){const h=hrtSync();if(h.n>=HRT.max)h.t=Date.now();h.n--;svSave()}
function hrtGive(){const h=hrtSync();h.n=Math.min(HRT.max,h.n+1);if(h.n>=HRT.max)h.t=Date.now();svSave()}
function hrtFill(){if(SV.coins<HRT.fF)return 0;SV.coins-=HRT.fF;const h=hrtSync();h.n=HRT.max;h.t=Date.now();svSave();return 1}
/* 하트 칸(지도 위 머리) */
function hrtChip(){const h=hrtSync(),L=hrtLeft();let hs='';for(let i=0;i<HRT.max;i++)hs+=`<i class="${i<h.n?'':'off'}">${si('heart')}</i>`;return`<span class="hrtc">${hs}<small>${h.n>=HRT.max?'가득':hrtClock(L)}</small></span>`}
function hrtTick(){const m=$('stgm');if(!m||m.style.display==='none'){clearInterval(hrtTick.iv);hrtTick.iv=0;return}const c=m.querySelector('.hrtc');if(c)c.outerHTML=hrtChip();const z=$('hrtm');if(z&&z.style.display!=='none'){const h=hrtSync(),t=z.querySelector('.hrtt');if(h.n>0){ovl('hrtm',0)}else if(t)t.textContent=hrtClock(hrtLeft())}}
/* 하트가 없을 때 */
function hrtNo(){let m=$('hrtm');if(!m){m=document.createElement('div');m.id='hrtm';m.className='ovl';document.body.append(m)}
 const poor=SV.coins<HRT.fF;
 m.innerHTML=`<div class="mbox hrtbox"><button class="hrtx" aria-label="닫기">✕</button><div class="hrtbig">${si('heart')}<b>0</b></div><h3>하트가 없어요</h3><p>${si('time')} 다음 하트까지 <b class="hrtt">${hrtClock(hrtLeft())}</b><small>${HRT.min}분마다 1개 · 최대 ${HRT.max}개 · 이기면 하트를 돌려받아요</small></p>
 <button class="hrtf"${poor?' disabled':''}>${si('heart')} 가득 채우기 <span>${si('feather')} ${HRT.fF}</span></button><small class="hrtfc">${si('feather')} 보유 ${SV.coins}${poor?' · 깃털이 모자라요':''}</small><button class="hrt8">${si('send')} 하트 없이 8인 대전 하기</button></div>`;
 m.querySelector('.hrtx').onclick=()=>ovl('hrtm',0);
 m.querySelector('.hrtf').onclick=()=>{if(!hrtFill())return;try{sfx('buy')}catch(e){}ovl('hrtm',0);try{stgMenu()}catch(e){}};
 m.querySelector('.hrt8').onclick=()=>{ovl('hrtm',0);try{ovl('stgm',0)}catch(e){}try{const e=$('end');if(e&&S&&S.stg&&over){e.style.display='none';$('home').onclick()}}catch(e){}};
 ovl('hrtm',1);if(!hrtTick.iv)hrtTick.iv=setInterval(hrtTick,1000)}

/* ---------- 숙련도 카드 ---------- */
const msOldNeed=L=>Math.round((typeof MS_X0!=='undefined'?MS_X0:30)*Math.pow(L,1.7));
/* 카드 장수 → 예전 경험치(같은 레벨·같은 진행률) */
function mscToXp(c){let L=0;while(L<MS_MAX&&c>=MSC.need[L+1])L++;let x=msOldNeed(L);if(L<MS_MAX){const f=(c-MSC.need[L])/(MSC.need[L+1]-MSC.need[L]);x+=Math.floor(f*(msOldNeed(L+1)-msOldNeed(L)))}return x}
function mscRevert(s){if(s.v!==2)return s;const nx={};Object.entries(s.xp||{}).forEach(([id,c])=>{const x=Math.max(mscToXp(c),0);if(x>0)nx[id]=x});s.xc=s.xp;s.xp=nx;s.v=1;delete s.pend;return s}
if(!MSC.on){const _s=msSV;msSV=function(){const s=_s();if(s.v===2){mscRevert(s);try{svSave()}catch(e){}}return s}}
else{msNeed=function(L){return MSC.need[Math.max(0,Math.min(MS_MAX,L))]};
(function(){const _s=msSV;msSV=function(){const s=_s();if(s.v!==2){/* 옛 경험치 → 같은 레벨·같은 진행률의 카드 장수 */const xo=Object.assign({},s.xp),nx={};
  Object.entries(xo).forEach(([id,x])=>{let L=0;while(L<MS_MAX&&x>=msOldNeed(L+1))L++;let c=MSC.need[L];if(L<MS_MAX){const f=(x-msOldNeed(L))/(msOldNeed(L+1)-msOldNeed(L));c+=Math.floor(f*(MSC.need[L+1]-MSC.need[L]))}if(c>0)nx[id]=c});
  s.xo=xo;s.xp=nx;s.v=2;try{svSave()}catch(e){}}return s}})();
msGain=function(){return[]}}/* 경험치 대신 카드(아래 stgEnd) */
function mscIds(){return Object.keys(MS_D).filter(id=>TB[id])}
function mscCnt(id){return msSV().xp[id]||0}
/* 카드 더하기 → {l0,l1,f(넘친 깃털)} */
function mscAdd(id,k){const sv=msSV(),l0=msLv(id),cap=MSC.need[MS_MAX],c0=sv.xp[id]||0,c1=Math.min(cap,c0+k),f=c0+k-c1;sv.xp[id]=c1;if(f>0)SV.coins+=f;svSave();return{l0,l1:msLv(id),f}}
function mscK(d,win){if(!win)return 1;return Math.round((d.c+3)*(d.boss?2:1)*(d.h?1.5:1))}
/* 3장 고르기: ① 이번 판에 피해를 많이 준 타워(피해 비례 무작위) ② 아직 Lv15 아닌 타워 ③ 아무 타워 */
function mscRoll(dmg){const all=mscIds(),out=[],up=all.filter(id=>msLv(id)<MS_MAX),R=a=>a[Math.floor(Math.random()*a.length)];
 const used=Object.entries(dmg||{}).filter(([id,v])=>v>0&&up.includes(id));if(used.length){let s=used.reduce((a,x)=>a+x[1],0)*Math.random();for(const[id,v]of used){s-=v;if(s<=0){out.push(id);break}}if(!out.length)out.push(used[0][0])}
 let p=up.filter(id=>!out.includes(id));if(p.length)out.push(R(p));
 while(out.length<3){p=all.filter(id=>!out.includes(id));if(!p.length)break;out.push(R(p))}return out}
const MSC_EC={fire:'#FF8A3D',ice:'#60A5FA',thunder:'#FFD23F',wind:'#4ADE80',dark:'#A78BFA'};
function mscCol(id){return MSC_EC[TB[id]&&TB[id].tech]||'#9CA3AF'}
function mscFace(id,k){const L=msLv(id),c=mscCnt(id),n1=msNeed(Math.min(MS_MAX,L+1)),n0=msNeed(L),pc=L>=MS_MAX?100:Math.round((c-n0)/(n1-n0)*100),img=msShotT(id);
 return`<div class="cdf"><em class="cdk">+${k}</em>${img?`<img src="${img}" alt="">`:si('card')}<b>${TB[id].n}</b><small>Lv${L}${L>=MS_MAX?' · 넘치면 깃털':''}</small><span class="cdb"><i style="width:${pc}%"></i></span><small class="cdn">${L>=MS_MAX?'최대':`${c}/${n1}`}</small></div>`}
/* 결과 화면 카드 3장 */
function mscShow(pend){const ew=$('ew');if(!ew||!pend)return;const old=ew.querySelector('.cdrw');if(old)old.remove();
 ew.insertAdjacentHTML('beforeend',`<div class="rw cdrw"><b>${si('cards')} 숙련도 카드 · 1장 고르세요</b><div class="cdrow">${pend.o.map((id,i)=>`<button class="cdc" data-id="${id}" style="--c:${mscCol(id)};animation-delay:${i*.12}s"><div class="cdin"><div class="cdbk">${si('card')}</div>${mscFace(id,pend.k)}</div></button>`).join('')}</div><small class="cdmsg"></small></div>`);
 const box=ew.querySelector('.cdrw');box.querySelectorAll('.cdc').forEach(b=>b.onclick=()=>{if(box.dataset.done)return;box.dataset.done=1;const id=b.dataset.id,r=mscAdd(id,pend.k);delete msSV().pend;svSave();
  box.querySelectorAll('.cdc').forEach(o=>o.classList.add(o===b?'pk':'dim'));const f=b.querySelector('.cdf');if(f)f.outerHTML=mscFace(id,pend.k);
  const nf=r.l1>r.l0&&(MS_FK.some(x=>x>r.l0&&x<=r.l1)||r.l1===MS_MAX);
  box.querySelector('.cdmsg').innerHTML=r.l1>r.l0?`${si('star')} <b>${TB[id].n} Lv${r.l0} → Lv${r.l1}!</b>${nf?` ${si('unlock')} 새 특성이 열렸어요 · 연구소 → 숙련도`:''}`:`${si('card')} ${TB[id].n} 카드 +${pend.k}${r.f?` · 넘친 카드 ${si('feather')} +${r.f}`:''}`;
  if(r.l1>r.l0){b.classList.add('lvup');msSfx('ms_lvup')}else try{sfx('buy')}catch(e){}})}
/* 안 고르고 넘어가면 첫 카드를 자동으로 받음 */
function mscAuto(){if(!MSC.on)return;const sv=msSV(),p=sv.pend;if(!p)return;delete sv.pend;if(!p.o||!TB[p.o[0]])return;const r=mscAdd(p.o[0],p.k);try{stT(`${si('card')} 고르지 않은 카드는 ${TB[p.o[0]].n} 카드 +${p.k}로 받았어요${r.l1>r.l0?` · Lv${r.l1}!`:''}`)}catch(e){}}

(function(){
 const _st=stgStart;stgStart=function(c,s,h){if(hrtOff()){try{if(!STG.auto)mscAuto()}catch(e){}return _st(c,s,h)}mscAuto();const hh=hrtSync();
  if(hh.n<1){try{const e=$('end');if(e&&S&&S.stg&&over)e.style.display='flex'}catch(e){}hrtNo();return}
  hrtUse();STG.hU=1;return _st(c,s,h)};
 const _e=stgEnd;stgEnd=function(win){if(over)return;const dmg=Object.assign({},(S.stg&&S.stg.ms&&S.stg.ms.xp)||{}),d=S.stg&&S.stg.d;const r=_e(win);
  try{let hl='';if(STG.hU){STG.hU=0;if(win){hrtGive();hl=`${si('heart')} 이겨서 하트를 돌려받았어요`}else hl=`${si('heart')} 하트 -1 · 남은 하트 ${hrtSync().n}/${HRT.max}`}
   if(hl){const ew=$('ew');if(ew)ew.insertAdjacentHTML('beforeend',`<div class="rw hrtrw">${hl}</div>`)}}catch(e){console.error(e)}
  try{if(MSC.on&&d&&!S.sim){const sv=msSV();if(sv.pend)mscAuto();const o=mscRoll(dmg);if(o.length){sv.pend={o,k:mscK(d,win)};svSave();mscShow(sv.pend)}}}catch(e){console.error(e)}return r};
 const _m=stgMenu;stgMenu=function(...a){mscAuto();const r=_m.apply(this,a);try{if(!hrtOff()){const hd=$('stgm').querySelector('.stghd .mhd');if(hd)hd.insertAdjacentHTML('afterend',hrtChip());const h=hrtSV();if(h.fr){h.fr=0;svSave();stT(`${si('heart')} 오늘의 무료 충전! 하트가 가득 찼어요`)}if(!hrtTick.iv)hrtTick.iv=setInterval(hrtTick,1000)}}catch(e){console.error(e)}return r};
 const _i=stgInfo;stgInfo=function(...a){const r=_i.apply(this,a);try{const g=$('stgPg');if(g&&!hrtOff()&&!g.querySelector('.hrtg'))g.insertAdjacentHTML('beforeend',`<small class="hrtg">${si('heart')}1 · 이기면 돌려받아요</small>`)}catch(e){}return r};
 /* 연구소 숙련도 탭: 카드 장수 + 깃털로 카드 묶음 사기 */
 const _t=msTab;msTab=function(box,open,sel){mscAuto();const r=_t(box,open,sel);if(!MSC.on)return r;try{
  const n=box.querySelector('.labn');if(n)n.innerHTML=`${si('tip')} 판이 끝나면 <b>숙련도 카드</b> 3장 중 1장을 골라 모아요. 카드가 차면 별이 하나씩 켜지고, Lv3·6·9·12 갈림길에서 특성을 골라요(언제든 바꾸기). 꼭대기 Lv15면 판 안에서 쓰는 <b>각성 마법</b>! 원하는 타워 카드는 깃털로 살 수 있어요.`;
  box.querySelectorAll('.msc').forEach(c=>{const id=c.dataset.id,L=msLv(id),k=mscCnt(id),b=c.querySelector('.msb');if(b)b.insertAdjacentHTML('afterend',`<small class="mscn">${si('card')} ${L>=MS_MAX?'최대':`다음 별까지 ${k-msNeed(L)}/${msNeed(L+1)-msNeed(L)}`}</small>`);
   if(c.classList.contains('op')){const dt=c.querySelector('.msh'),poor=SV.coins<MSC.pkF,mx=L>=MS_MAX;if(dt){dt.insertAdjacentHTML('afterend',`<div class="mscb"><span>${si('cards')} 카드 ${MSC.pk}장</span><button${poor||mx?' disabled':''}>${mx?'최대 레벨':`${si('feather')} ${MSC.pkF} 사기`}</button><small>${si('feather')} 보유 ${SV.coins}</small></div>`);
    c.querySelector('.mscb button').onclick=e=>{e.stopPropagation();if(SV.coins<MSC.pkF||msLv(id)>=MS_MAX)return;SV.coins-=MSC.pkF;const q=mscAdd(id,MSC.pk);const lf=document.querySelector('#labm .labf b');if(lf)lf.textContent=SV.coins;if(q.l1>q.l0)msSfx('ms_lvup');else try{sfx('buy')}catch(er){}msTab(box,id,sel)}}}})}catch(e){console.error(e)}return r};
})();
