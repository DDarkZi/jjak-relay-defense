/* 🌟 v26.5 타워 숙련도 (스테이지 전용, 사용자 12-14 '재밌는 걸로 골라서 숙련도 · 다양한 공격 방법·마법 스킬·이펙트·효과음')
   - 타워 종류마다 숙련 Lv0~15. 스테이지에서 그 타워가 준 피해로 경험치(이긴 판 100%, 진 판 50%).
   - Lv3·6·9·12 갈림길 A/B (언제든 바꾸기, 러시 로얄식) → 공격 방식이 바뀌는 '특성 부품'(MS_P).
   - Lv15 각성 = 판 안에서 버튼으로 쓰는 마법(MS_AW, 쿨타임 MS_CD초). 그 타워를 지어 놔야 버튼이 나옴.
   - 데이터 MS_D(타워별 칭호·특성·각성)는 제미나이 회의(docs/meetings/2026-12-14-제미나이회의_숙련도.md)에서 만든 걸 다듬음.
   - 게임 코드 연결: game.js 일반·특수 타워 공격 뒤 msHit(…), stage.js stgInit/stgTick/stgEnd를 감쌈. 8인 대전엔 영향 없음(S.stg일 때만).
   - 저장 SV.ms={xp:{id:n},pk:{id:[0|1,…]}} */
const MS_MAX=15,MS_FK=[3,6,9,12],MS_CD=60,MS_X0=30;
function msNeed(L){return Math.round(MS_X0*Math.pow(L,1.7))}/* Lv L까지 모아야 할 누적 경험치 */
function msSV(){SV.ms=SV.ms||{};SV.ms.xp=SV.ms.xp||{};SV.ms.pk=SV.ms.pk||{};return SV.ms}
function msLv(id){const x=msSV().xp[id]||0;let L=0;while(L<MS_MAX&&x>=msNeed(L+1))L++;return L}
function msPk(id,i){return (msSV().pk[id]||[])[i]|0}
/* 지금 켜진 특성 목록 */
function msTraits(id){const D=MS_D[id];if(!D)return[];const L=msLv(id),o=[];MS_FK.forEach((lv,i)=>{if(L>=lv&&D.f[i]){const x=D.f[i][msPk(id,i)];if(x)o.push(x)}});return o}

/* ---------- 설명 글(숫자에서 자동) ---------- */
const MS_EL={fire:'불',ice:'얼음',poison:'독',zap:'전기'},pc=x=>Math.round(x*100);
function msDesc(o){const v=o.v||{};return({bounce:`가까운 새 ${v.n||1}마리에게 튕김(60%)`,blast:`맞은 자리 폭발 ${pc(v.k||.5)}%`,pop:`같은 새 ${v.n||5}번 맞히면 펑! ${v.k||3}배`,patch:`맞은 자리에 ${MS_EL[v.el]||'불'} 장판 ${v.t||4}초`,mark:`맞은 새가 받는 피해 +${pc(v.k||.15)}%`,kill:`처치마다 공격 +${pc(v.k||.02)}%(최대 50%)`,gold:`처치마다 +${v.g||2}G`,stat:`공격 +${pc((v.dm||0)+(v.rg||0)/2)}%${v.rt?` · 속도 +${pc(v.rt)}%`:''}`,nova:`${v.n||5}번 쏠 때마다 충격파 ${v.k||1}배`,orbit:`주위를 도는 구슬 ${v.n||2}개(계속 피해)`,aura:v.el==='slow'?`주변 ${v.r||1.6}칸 새 감속`:v.el==='mark'?`주변 ${v.r||1.6}칸 받는 피해 +15%`:`주변 ${v.r||1.6}칸 지속 피해`})[o.p]||''}
function msAwDesc(a){const v=a.v||{};return({meteor:`운석 ${v.n||6}개 쾅!`,freeze:`모든 새 ${v.t||4}초 꽁꽁`,storm:`번개 ${v.n||12}번 + 기절`,blackhole:`모든 새를 ${v.c||3}칸 뒤로 쭉`,goldrain:`골드 +${v.g||400}`,heal:`목숨 +${v.l||10}`,haste:`${v.t||8}초 동안 내 타워 공속 2배`,nuke:`모든 새에게 최대체력 ${pc(v.p||.25)}% 피해`,summon:`삐약이 ${v.n||5}마리 돌격 자폭`})[a.k]||''}
const MS_PASS=b=>!b.d||b.pylon||(b.glob&&!(typeof MS2!=='undefined'&&MS2.on));/* 공격이 없거나 따로 공격하는 타워(벽·CCTV·과자·전봇대·낙뢰 예보기)는 숙련 특성이 있으면 2.2초마다 '숙련 한 방'을 쏨 */
/* ---------- 특성 부품 ---------- */
const MS_COL={fire:0xf97316,ice:0x7dd3fc,poison:0x84cc16,zap:0xfacc15};
/* 🥊 숙련도 상태: 스테이지는 S.stg.ms 하나, 2인 대전 시험판(js/duoms.js, ?dms=1)은 판마다 하나씩 S.dms[판 번호]. 둘 다 아니면 없음(아무 일도 안 함) */
let msB=null;/* 지금 계산 중인 판(2인 시험판에서 상대 판 그림·소리를 막는 데 씀) */
const msSt=p=>!S?null:S.stg?(p&&p.id?null:S.stg.ms):S.dms?S.dms[p?p.id:0]||null:null;
const msV=()=>S&&!S.sim&&(!S.dms||msB===view);
const msM=()=>S&&!S.sim;/* 판에 남는 물건(지뢰·장판)은 상대 판 것도 만들고 숨겨 둠 → js/duoms.js dmsShow */
function msNear(p,o,r,n,ex){const c=[];for(const u of p.units){if(u===o||u.hp<=0||(ex&&ex.includes(u)))continue;const d=Math.hypot(u.x-o.x,u.y-o.y);if(d<=r)c.push([d,u])}c.sort((a,b)=>a[0]-b[0]);return c.slice(0,n).map(x=>x[1])}
function msDmg(st,id,u,d){if(!u||u.hp<=0||!(d>0))return 0;if(st.lim)return st.lim(id,u,d);/* 2인 시험판: 추가 피해 상한 */const e=dmgU(u,d)||0;st.xp[id]=(st.xp[id]||0)+e;return e}
function msFxT(st,k,gap){if(!msV())return false;const t=st.fxT||(st.fxT={});if(S.t-(t[k]||-9)<(gap||.25))return false;t[k]=S.t;return true}
const MS_P={
 bounce(st,p,t,b,tg,v){let cur=tg;const done=[tg];for(let i=0;i<(v.n||1);i++){const nb=msNear(p,cur,2.2,1,done)[0];if(!nb)break;msDmg(st,b.id,nb,t.d*.6);if(msV())beamU(cur,nb,b.col||0xffffff);done.push(nb);cur=nb}},
 blast(st,p,t,b,tg,v){const r=v.r||.9;for(const u of p.units)if(u.hp>0&&Math.hypot(u.x-tg.x,u.y-tg.y)<=r)msDmg(st,b.id,u,t.d*(v.k||.5));if(msFxT(st,'bl'+b.id,.3)){artFx('pulse',{x:tg.x,y:BH-tg.y,r});msSfx('ms_blast')}},
 pop(st,p,t,b,tg,v){const k='mp_'+b.id;tg[k]=(tg[k]||0)+1;if(tg[k]>=(v.n||5)){tg[k]=0;msDmg(st,b.id,tg,t.d*(v.k||3));if(msV()){artFx('crit',{u:tg});popTxt(tg,'펑!');try{PXS.play('explosions/plasma-explosion',tg.x,BH-tg.y,tg.bp.t==='A'?1:0,{sc:.6})}catch(e){}msSfx('ms_pop')}}},
 patch(st,p,t,b,tg,v){if(S.t-(t.mpT||-9)<1)return;t.mpT=S.t;const el=v.el||'fire';st.pt.push({x:tg.x,y:tg.y,r:.85,el,life:v.t||4,src:b.id,dps:t.d*(el==='fire'||el==='poison'?.9:.35),m:msPatchMesh(tg.x,tg.y,.85,el)});if(st.pt.length>10){const o=st.pt.shift();msKill(o.m)}},
 mark(st,p,t,b,tg,v){tg.msm=S.t+3;tg.msk=Math.max(tg.msk&&tg.msm>S.t?tg.msk:0,v.k||.15)},
 kill(st,p,t,b,tg,v){const c=st.kc[b.id]||0;if(c)msDmg(st,b.id,tg,t.d*Math.min(.5,c*(v.k||.02)))},
 gold(){},
 stat(st,p,t,b,tg,v){if(v.dm)msDmg(st,b.id,tg,t.d*v.dm);if(v.rt&&t.cd>0)t.cd/=1+v.rt;if(v.rg)msDmg(st,b.id,tg,t.d*v.rg*.5)},
 nova(st,p,t,b,tg,v,cx,cy){t.mnv=(t.mnv||0)+1;if(t.mnv<(v.n||5))return;t.mnv=0;const R=Math.max(1.6,trng(t)*.8);for(const u of p.units)if(u.hp>0&&Math.hypot(u.x-cx,u.y-cy)<=R)msDmg(st,b.id,u,t.d*(v.k||1));if(msV()){artFx('fring',{x:cx,y:BH-cy,r:R});msSfx('ms_nova')}},
 orbit(){},aura(){}};
/* 처치 판정(특성 kill·gold) */
function msAfter(st,p,t,b,hits,T){let k=0;for(const h of hits)if(h.hp<=0&&!h.msd){h.msd=1;k++}if(!k)return;st.kc[b.id]=(st.kc[b.id]||0)+k;for(const x of T)if(x.p==='gold'){p.gold+=k*((x.v&&x.v.g)||2)}}
function msHit(p,t,b,tg,hits,cx,cy){const st=msSt(p);if(!st)return;let e=0;for(const h of hits)e+=t.d;st.xp[b.id]=(st.xp[b.id]||0)+e;const T=st.T[b.id];if(!T||!tg)return;
 for(const x of T){const f=MS_P[x.p];if(f)try{f(st,p,t,b,tg,x.v||{},cx,cy)}catch(er){}}msAfter(st,p,t,b,hits,T)}

/* ---------- 장판·구슬·오라 (stgTick마다) ---------- */
function msPatchMesh(x,y,r,el){if(!msM()||typeof Sc==='undefined'||!Sc)return null;try{const m=new THREE.Mesh(new THREE.CircleGeometry(r,20),new THREE.MeshBasicMaterial({color:MS_COL[el]||0xffffff,transparent:true,opacity:.45,depthWrite:false}));m.position.set(x,BH-y,.06);const g=new THREE.Mesh(new THREE.RingGeometry(r*.93,r,26),new THREE.MeshBasicMaterial({color:({fire:0x9a3412,ice:0x0369a1,poison:0x3f6212,zap:0x854d0e})[el]||0x1b1526,transparent:true,opacity:.85,depthWrite:false}));g.position.z=.01;m.add(g);/* v32.0 진한 테두리: 겹쳐도 어느 바닥인지 보이게 */Sc.add(m);return m}catch(e){return null}}
function msKill(m){if(!m)return;try{Sc.remove(m);m.children.forEach(q=>{q.geometry&&q.geometry.dispose();q.material&&q.material.dispose()});m.geometry.dispose();m.material.dispose()}catch(e){}}
function msTick(dt,p){p=p||S.pl[0];const st=msSt(p);if(!st)return;if(st.q.length){const now=st.q.filter(q=>q.at<=S.t);st.q=st.q.filter(q=>q.at>S.t);now.forEach(q=>{try{q.f()}catch(e){}})}
 st.pt=st.pt.filter(z=>{z.life-=dt;if(z.life<=0){msKill(z.m);return false}if(z.m)z.m.material.opacity=Math.min(.45,z.life*.3);
  for(const u of p.units){if(u.hp<=0||(u.bp.t==='A'&&!(u.gr>0)))continue;if(Math.hypot(u.x-z.x,u.y-z.y)>z.r)continue;
   if(z.el==='ice'){if(!im(u,'slow'))u.slow=Math.max(u.slow||0,.6)}else if(z.el==='zap'){if(Math.random()<dt*.6&&!im(u,'stun'))u.stun=Math.max(u.stun||0,.4)}msDmg(st,z.src,u,z.dps*dt+(z.hpk?u.bp.hp*z.hpk*(u.bp.boss?.15:1)*dt:0))}return true});
 /* 구슬(orbit)·오라(aura): 지은 타워마다 */
 st.ot=(st.ot||0)+dt;const tk=st.ot>=.2;if(tk)st.ot=0;
 p.grid.forEach((row,y)=>row.forEach((t,x)=>{if(!t||!t.bp)return;const cx=cellX(x,y),cy=cellY(y);if(tk&&MS_PASS(t.bp)&&MS_D[t.bp.id]){let n=0;for(const u of p.units)if(u.hp>0&&Math.hypot(u.x-cx,u.y-cy)<2)n++;if(n)st.xp[t.bp.id]=(st.xp[t.bp.id]||0)+n*6}/* 공격 없는 타워는 곁을 지나간 새로 경험치 */const T=st.T[t.bp.id];if(!T)return;
  if(MS_PASS(t.bp)&&T.some(q=>q.p!=='orbit'&&q.p!=='aura')){t.mvs=(t.mvs||0)+dt;if(t.mvs>=2.2){const tg=msNear(p,{x:cx,y:cy},2.6,1)[0];if(tg){t.mvs=0;const d0=t.d;t.d=Math.max(d0||0,tg.bp.hp*(tg.bp.boss?.015:.08));if(msV())artFx('pulse',{x:cx,y:BH-cy,r:.7});msHit(p,t,t.bp,tg,[tg],cx,cy);t.d=d0}}}
  for(const q of T){const v=q.v||{};
   if(q.p==='orbit'){const n=v.n||2,R=1.05;t.mo=(t.mo||0)+dt*2.4;if(msV()){if(!t.moM){t.moM=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),new THREE.MeshBasicMaterial({color:t.bp.col||0xfde047}));Sc.add(m);t.moM.push(m);st.om.push(m)}}t.moM.forEach((m,i)=>{const a=t.mo+i*6.283/n;m.position.set(cx+Math.cos(a)*R,BH-cy+Math.sin(a)*R,.55)})}
    if(tk)for(let i=0;i<n;i++){const a=t.mo+i*6.283/n,ox=cx+Math.cos(a)*R,oy=cy-Math.sin(a)*R;for(const u of p.units)if(u.hp>0&&Math.hypot(u.x-ox,u.y-oy)<.5)msDmg(st,t.bp.id,u,Math.max((t.d||0)*.5,u.bp.hp*(u.bp.boss?.004:.03))*(v.w||1))}}
   else if(q.p==='aura'&&tk){const r=v.r||1.6,el=v.el||'slow';for(const u of p.units){if(u.hp<=0||Math.hypot(u.x-cx,u.y-cy)>r)continue;if(el==='slow'){if(!im(u,'slow'))u.slow=Math.max(u.slow||0,.5)}else if(el==='mark'){u.msm=S.t+1;u.msk=Math.max(u.msk&&u.msm>S.t?u.msk:0,.15)}else msDmg(st,t.bp.id,u,u.bp.hp*(u.bp.boss?.004:.012))}}}}));
 st.cd=Math.max(0,st.cd-dt);msBar()}

/* ---------- 각성 마법 ---------- */
function msLater(st,f,d){st.q.push({at:S.t+d,f})}/* 게임 시간 기준(멈춤 존중) */
const MS_AW={
 meteor(p,v,st,id){const U=p.units.filter(u=>u.hp>0).sort((a,b)=>b.y-a.y).slice(0,v.n||6);U.forEach((u,i)=>msLater(st,()=>{if(u.hp<=0)return;for(const o of p.units)if(o.hp>0&&Math.hypot(o.x-u.x,o.y-u.y)<1)msDmg(st,id,o,o.bp.hp*(o.bp.boss?.05:.35)*(v.k||1));if(msV()){try{PXS.play('fire/flame-pillar',u.x,BH-u.y,0,{fit:1.6});PXS.play('impacts/ground-slam',u.x,BH-u.y,0,{sc:.8})}catch(e){}msSfx('ms_boom')}},i*.16))},
 freeze(p,v,st){const t=v.t||4;p.units.forEach(u=>{if(u.hp>0&&!im(u,'stun')){u.stun=Math.max(u.stun||0,u.bp.boss?t*.4:t);if(typeof shtIce==='function')shtIce(p,u,u.bp.boss?t*.4:t)}});if(msV())try{PFX.many('ice',p.units);PXS.some('ice/ice-shatter',p.units,10,{fit:1.4,delay:Math.max(.5,t-.6)})}catch(e){}},
 storm(p,v,st,id){for(let k=0;k<(v.n||12);k++)msLater(st,()=>{const L=p.units.filter(u=>u.hp>0);if(!L.length)return;const u=L[Math.random()*L.length|0];msDmg(st,id,u,u.bp.hp*(u.bp.boss?.03:.22));if(!im(u,'stun'))u.stun=Math.max(u.stun||0,.6);if(msV()){artFx('bolt',{x:u.x,y:BH-u.y,z:u.bp.t==='A'?1.4:.3,big:1});if(k%3===0)msSfx('ms_zap')}},k*.11)},
 blackhole(p,v,st){p.units.forEach(u=>{if(u.hp>0)kbU(u,v.c||3,!u.bp.boss)});if(msV())try{p.units.slice(0,8).forEach(u=>PXS.play('nature/tornado',u.x,BH-u.y,0,{sc:.7}))}catch(e){}},
 goldrain(p,v){p.gold+=v.g||400;if(msV())try{PXS.play('holy/feather-burst',COLS/2,BH-cellY(ROWS-2),0,{sc:1.4})}catch(e){}},
 heal(p,v){p.life=Math.min(S.stg.l0+10,p.life+(v.l||10));if(msV())try{PXS.play('holy/feather-burst',COLS/2,BH-cellY(ROWS-1),0,{sc:1.2})}catch(e){}},
 haste(p,v){p.boost=Math.max(p.boost||0,v.t||8)},
 nuke(p,v,st,id){p.units.forEach(u=>{if(u.hp>0)msDmg(st,id,u,u.bp.hp*(v.p||.25)*(u.bp.boss?.25:1))});if(msV())try{PFX.many('gfire',p.units)}catch(e){}},
 summon(p,v,st,id){const L=p.units.filter(u=>u.hp>0).sort((a,b)=>b.y-a.y).slice(0,v.n||5);L.forEach((u,i)=>msLater(st,()=>{if(u.hp<=0)return;if(msV()){popTxt(u,'삐약 쾅!');try{PXS.play('impacts/ground-slam',u.x,BH-u.y,0,{sc:.7})}catch(e){}msSfx('ms_pop')}for(const o of p.units)if(o.hp>0&&Math.hypot(o.x-u.x,o.y-u.y)<1.1)msDmg(st,id,o,o.bp.hp*(o.bp.boss?.04:.3))},.3+i*.22))}};
function msAwOK(id){return msLv(id)>=MS_MAX&&MS_D[id]&&MS_D[id].aw}
function msCast(id){const st=S&&S.stg&&S.stg.ms;if(!st||st.cd>0||over||S.cdn>0)return;const A=MS_D[id].aw,f=MS_AW[A.k];if(!f)return;st.cd=MS_CD;st.used++;
 try{f(S.pl[0],A.v||{},st,id)}catch(e){console.error(e)}msSfx('ms_'+A.k);if(msV())try{stgBan(`${A.n}!`,msAwDesc(A))}catch(e){}msBar(1)}
/* 판 안 각성 버튼 줄: 지어 둔 타워 중 각성한 것 */
function msBar(force){const st=S.stg&&S.stg.ms;if(!st||!msV())return;let e=$('msAW');const ids=[...new Set(S.pl[0].grid.flat().filter(t=>t&&t.bp&&msAwOK(t.bp.id)).map(t=>t.bp.id))];
 if(!e){const mn=document.querySelector('#game main');if(!mn)return;e=document.createElement('div');e.id='msAW';mn.append(e)}
 const key=ids.join()+'|'+Math.ceil(st.cd);if(!force&&e._k===key)return;e._k=key;e.style.display=ids.length?'flex':'none';
 /* 🎯 v35.7 쉬는 시간은 모두 같으니 하나로 합침(전엔 똑같은 초가 4개 떠서 잘림), 준비되면 타워 그림 단추 */const pic=id=>{const k='s_t_'+id;try{if(typeof thumbOne==='function'&&!DXC[k])thumbOne('t_'+id)}catch(x){}return DXC[k]?`<img src="${DXC[k]}" alt="">`:''};
 e.innerHTML=st.cd>0?`<button class="rest" disabled>${si('sparkle')}<b>각성 마법</b><small>${Math.ceil(st.cd)}초 뒤</small></button>`:ids.map(id=>`<button data-i="${id}">${pic(id)}<b>${MS_D[id].aw.n}</b></button>`).join('');
 e.querySelectorAll('button[data-i]').forEach(b=>b.onclick=()=>msCast(b.dataset.i))}

/* ---------- 판 시작·끝 연결 ---------- */
function msStart(){if(!S||!S.stg)return;const T={};Object.keys(MS_D).forEach(id=>{const x=msTraits(id);if(x.length)T[id]=x});S.stg.ms={xp:{},kc:{},T,pt:[],om:[],q:[],cd:20,used:0};const e=$('msAW');if(e){e.style.display='none';e._k=''}}
function msClean(){const st=S&&S.stg&&S.stg.ms;if(!st)return;st.pt.forEach(z=>msKill(z.m));st.pt=[];st.om.forEach(msKill);st.om=[];try{S.pl[0].grid.flat().forEach(t=>{if(t)t.moM=null})}catch(e){}const e=$('msAW');if(e)e.style.display='none'}
function msGain(win){const st=S.stg&&S.stg.ms;if(!st)return[];const sv=msSV(),out=[],D=S.stg.d,gi=D.c*STG_N+D.s,pot=(50+12*gi)*(D.boss?1.5:1)*(D.h?1.5:1)*(win?1:.5),tot=Object.values(st.xp).reduce((a,b)=>a+b,0)||1;/* 판마다 경험치 상자(pot)를 피해 비율로 나눔 → 뒤 챕터일수록 많이 */
 Object.entries(st.xp).forEach(([id,d])=>{if(!MS_D[id])return;const g=Math.round(pot*d/tot);if(g<1)return;const l0=msLv(id);sv.xp[id]=(sv.xp[id]||0)+g;out.push({id,g,l0,l1:msLv(id)})});svSave();return out.sort((a,b)=>b.g-a.g)}
(function(){
 const _i=stgInit;stgInit=function(...a){const r=_i.apply(this,a);try{msStart()}catch(e){console.error(e)}return r};
 const _t=stgTick;stgTick=function(dt){const r=_t(dt);try{if(S&&S.stg&&!S.stg.done&&!(S.cdn>0))msTick(dt)}catch(e){console.error(e)}return r};
 const _e=stgEnd;stgEnd=function(win){if(over)return;let G=[];try{G=msGain(win);msClean()}catch(e){console.error(e)}const r=_e(win);
  try{if(G.length){const ups=G.filter(g=>g.l1>g.l0);const el=$('ew');if(el)el.insertAdjacentHTML('beforeend',`<div class="rw msrw"><b>${si('lab')} 숙련도</b>${G.slice(0,4).map(g=>`<span>${TB[g.id].n} +${g.g}${g.l1>g.l0?` <em>Lv${g.l1}!</em>`:''}</span>`).join('')}${ups.some(g=>MS_FK.includes(g.l1)||g.l1===MS_MAX)?'<small>새 특성이 열렸어요! 연구소 → 숙련도</small>':''}</div>`);if(ups.length)msSfx('ms_lvup')}}catch(e){console.error(e)}return r};
 /* 🐛 판 중간에 나가거나 바로 새 판을 열면 장판·알·선풍기 바람·깃발·마법 버튼이 다음 판(8인 대전 포함)에 남던 것 → 나갈 때·시작할 때도 치움 */const _s=start;start=function(...a){try{msClean()}catch(e){}return _s.apply(this,a)};
 const hm=$('home');if(hm&&hm.onclick){const o=hm.onclick;hm.onclick=(...a)=>{try{msClean()}catch(e){}return o(...a)}}
 const _d=dmgU;dmgU=function(u,d,...a){if(S&&S.stg&&u&&u.msm>S.t&&d>0)d*=1+(u.msk||0);return _d(u,d,...a)};
})();

/* ---------- 연구소 '숙련도' 탭 ---------- */
function msShotT(id,big){const k=(big?'mtb_':'mt_')+id;if(DXC[k]||typeof THREE==='undefined')return DXC[k];try{let R=msShotT.R;if(!R){const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(96,96);const sc=new THREE.Scene();sc.add(new THREE.AmbientLight(0xffffff,.6));sc.add(new THREE.HemisphereLight(0xe0f2ff,0x6b5a3a,.6));const dl=new THREE.DirectionalLight(0xffffff,1);dl.position.set(3,-4,7);sc.add(dl);const cam=new THREE.PerspectiveCamera(30,1,.05,60);cam.up.set(0,0,1);R=msShotT.R={r,sc,cam}}
 R.r.setSize(big?360:96,big?360:96);const m=mkTowerMesh(TB[id],big?4:2);R.sc.add(m);m.updateMatrixWorld(true);const bx=new THREE.Box3().setFromObject(m),c=bx.getCenter(new THREE.Vector3()),s=bx.getSize(new THREE.Vector3()),dd=Math.max(s.x,s.y,s.z)*2+.3;R.cam.position.set(c.x+dd*.35,c.y-dd*.8,c.z+dd*.55);R.cam.lookAt(c);R.r.render(R.sc,R.cam);DXC[k]=R.r.domElement.toDataURL();R.sc.remove(m)}catch(e){}return DXC[k]}
/* 🌌 v26.9 숙련도 별자리 지도(사용자 12-14 '별자리 맵으로'): 아래 Lv1 → 위 Lv15 별을 잇고, Lv3·6·9·12에서 양쪽 특성 별 2개로 갈라짐. 꼭대기 큰 별 = 각성 마법.
   켜진 별 = 이미 도달한 레벨, 고른 특성 별은 금빛 선으로 이어짐. 특성 별을 누르면 그 특성으로 바뀌고(언제든 무료), 아래 상자에 설명 */
const MS_SH=350;
/* v32.0 꼬리표(자리·짝꿍…)와 갈림길 질문 */function msTg(o){return o.g&&typeof MS_TAG!=='undefined'?`<span class="mstx" style="background:${MS_TAG[o.g]}">${o.g}</span>`:''}
function msHd(i){return typeof MS2!=='undefined'&&MS2.on?`<div class="mshd">${MS_HD[i]}</div>`:''}
function msSky(id,L,sel,fresh){const D=MS_D[id],tc=TB[id]&&TB[id].tech,neb={fire:'fire',ice:'ice',thunder:'thunder',wind:'wind',dark:'dark'}[tc]||'base',H=MS_SH,yy=l=>H-26-(l-1)*(H-70)/(MS_MAX-1),xx=l=>50+Math.sin(l*1.1)*9;let ln='',st='';
 for(let l=1;l<=MS_MAX;l++){const on=L>=l,fi=MS_FK.indexOf(l),x=xx(l),y=yy(l);
  if(l>1)ln+=`<line x1="${xx(l-1)}" y1="${yy(l-1)}" x2="${x}" y2="${y}" class="${on?'on':''}" style="animation-delay:${l*.05}s"/>`;
  if(fi>=0)D.f[fi].forEach((o,j)=>{const sx=j?83:17,sy=y-14,pk=on&&msPk(id,fi)===j;ln+=`<line x1="${x}" y1="${y}" x2="${sx}" y2="${sy}" class="${pk?'pk':on?'on2':''}" style="animation-delay:${l*.05+.1}s"/>`;
   st+=`<button class="mss op${pk?' pk':''}${on?'':' lk'}${fi===0?' uq':''}${sel===fi?' cur':''}" style="left:${sx}%;top:${sy}px;--tg:${typeof MS_TAG!=='undefined'&&MS_TAG[o.g]||'#a5b4fc'}" data-i="${fi}" data-j="${j}"><i></i>${on?'':`<b class="mslc">${si('lock')}</b>`}<span class="${j?'r':'l'}">${o.n}</span></button>`});
  st+=`<button class="mss${l===MS_MAX?' aw':''}${on?' on':''}${l===MS_MAX&&sel===4?' sel':''}" style="left:${x}%;top:${y}px"${l===MS_MAX?' data-aw="1"':''}><i></i>${l===MS_MAX||fi>=0||l===1?`<em>${l===MS_MAX?'각성':'Lv'+l}</em>`:''}</button>`}
 let dt='';if(sel===4)dt=`<div class="msr aw${L<MS_MAX?' lk':''}"><u>Lv15</u><div><b>${si('star')} 각성: ${D.aw.n}</b><small>${msAwDesc(D.aw)}</small></div></div>`;
 else{const i=sel,lk=L<MS_FK[i],pk=msPk(id,i);dt=(lk?`<small class="mslk">${si('lock')} Lv${MS_FK[i]}에 열려요 (지금 Lv${L}) · 미리 보기만 돼요</small>`:'')+`${msHd(i)}<div class="msr${lk?' lk':''}"><u>Lv${MS_FK[i]}</u>${D.f[i].map((o,j)=>`<button data-i="${i}" data-j="${j}" class="${!lk&&pk===j?'on':''}"${lk?' disabled':''}><b>${msTg(o)}${o.n}</b><small>${msDesc(o)}</small></button>`).join('')}</div>`}
 const M2=typeof MS2!=='undefined'&&MS2.on,big=M2&&msShotT(id,1),tcol=M2&&TB[id].col!=null?'#'+TB[id].col.toString(16).padStart(6,'0'):'#a78bfa';
 const DT=`<div class="msdt">${dt}<small class="mshn">${si('tip')} ${M2?'별을 누르면 설명이 바뀌고, 켜진 갈림길 별은 바로 골라져요(무료)':'별을 눌러 보세요 · 켜진 갈림길 별을 누르면 그 특성으로 바뀌어요(무료)'}</small></div>`;
 return`<div class="msf${M2?' m2':''}" style="--tw:${tcol}">${M2?DT:''}<div class="msky${fresh?' anim':''}${L>=MS_MAX?' full':''}" style="height:${H}px">${big?`<img class="msbig" src="${big}" alt="">`:neb?`<div class="msneb" style="background-image:url(assets/ms/neb_${neb}.webp)"></div>`:''}<svg viewBox="0 0 100 ${H}" preserveAspectRatio="none">${ln}</svg>${st}</div>${M2?'':DT}</div>`}
function msTab(box,open,sel){const sv=msSV(),ids=Object.keys(MS_D).filter(id=>TB[id]).sort((a,b)=>(sv.xp[b]||0)-(sv.xp[a]||0)||T.findIndex(t=>t.id===a)-T.findIndex(t=>t.id===b));
 let fresh=0;if(open&&sel==null){fresh=1;const L=msLv(open);sel=L>=MS_MAX?4:Math.max(0,MS_FK.filter(k=>L>=k).length-1)}
 box.innerHTML=`<p class="labn">${si('tip')} 스테이지에서 그 타워로 피해를 줄수록 숙련도 별이 하나씩 켜져요. Lv3·6·9·12 갈림길에서 특성을 고르고(언제든 바꾸기), 꼭대기 별 Lv15면 판 안에서 쓰는 <b>각성 마법</b>!</p>`+ids.map(id=>{const D=MS_D[id],L=msLv(id),x=sv.xp[id]||0,n0=msNeed(L),n1=msNeed(Math.min(MS_MAX,L+1)),pc=L>=MS_MAX?100:Math.round((x-n0)/(n1-n0)*100),img=msShotT(id),op=open===id;
  return`<div class="msc${op?' op':''}" data-id="${id}"><div class="msh">${img?`<img src="${img}" alt="">`:''}<div class="mst"><b>${TB[id].n}</b><small>${D.t||''}</small><span class="msb"><i style="width:${pc}%"></i></span></div><em>Lv${L}</em></div>${op?msSky(id,L,sel,fresh):''}</div>`}).join('');
 box.querySelectorAll('.msh').forEach(h=>h.onclick=()=>{const id=h.parentNode.dataset.id;msTab(box,open===id?null:id)});
 const pick=(id,i,j)=>{const a=(msSV().pk[id]||[0,0,0,0]).slice();a[i]=j;SV.ms.pk[id]=a;svSave();try{sfx('buy')}catch(er){}};
 const burst=(id,i)=>{try{const s=box.querySelector(`.msc[data-id="${id}"] .mss.pk[data-i="${i}"]`);if(s){for(let k=0;k<8;k++){const q=document.createElement('b');q.className='msbu';q.style.setProperty('--a',k*45+'deg');s.append(q)}setTimeout(()=>s.querySelectorAll('.msbu').forEach(q=>q.remove()),700)}}catch(er){}};
 box.querySelectorAll('.msdt button[data-i]').forEach(b=>b.onclick=e=>{e.stopPropagation();const id=b.closest('.msc').dataset.id,i=+b.dataset.i;pick(id,i,+b.dataset.j);msTab(box,id,i);burst(id,i)});
 box.querySelectorAll('.mss').forEach(b=>b.onclick=e=>{e.stopPropagation();const id=b.closest('.msc').dataset.id;if(b.dataset.aw){msTab(box,id,4);return}if(b.dataset.i==null)return;const i=+b.dataset.i;const ok=!b.classList.contains('lk');if(ok)pick(id,i,+b.dataset.j);msTab(box,id,i);if(ok)burst(id,i)})}

/* ---------- 효과음 (WebAudio 합성) ---------- */
function msSfx(n){if(S&&S.dms&&msB!=null&&msB!==view)return;try{sfx(n)}catch(e){}}
(function(){if(typeof SFX==='undefined'||!SFX.add)return;const A=SFX.add;
 A('ms_lvup',(H,t)=>{H.arp(t,[72,76,79,84,88],.07,{type:'triangle',dur:.16,v:.22});H.tone(t+.36,{type:'sine',f:H.mtof(91),dur:.5,v:.15,vib:8,vibF:7})});
 A('ms_pop',(H,t)=>{H.tone(t,{type:'sine',f:700,f2:120,dur:.14,v:.3});H.noise(t,{ft:'bandpass',f:1800,f2:400,dur:.12,v:.25})});
 A('ms_blast',(H,t)=>{H.noise(t,{ft:'lowpass',f:900,f2:150,dur:.22,v:.28});H.tone(t,{type:'sine',f:140,f2:55,dur:.2,v:.25})});
 A('ms_nova',(H,t)=>{H.tone(t,{type:'sawtooth',f:300,f2:1200,dur:.25,v:.12,lp:2400});H.noise(t+.05,{ft:'highpass',f:3000,dur:.25,v:.12})});
 A('ms_boom',(H,t)=>{H.noise(t,{ft:'lowpass',f:600,f2:80,dur:.5,v:.4});H.tone(t,{type:'sine',f:90,f2:35,dur:.45,v:.35});H.crackles(t+.05,6,.3,.15)});
 A('ms_zap',(H,t)=>{H.noise(t,{ft:'highpass',f:2500,dur:.1,v:.25,am:60});H.tone(t,{type:'square',f:1600,f2:200,dur:.12,v:.08})});
 A('ms_meteor',(H,t)=>{H.tone(t,{type:'sawtooth',f:1800,f2:120,dur:.9,v:.14,lp:1500});H.noise(t,{ft:'bandpass',f:3000,f2:300,dur:.9,v:.18})});
 A('ms_freeze',(H,t)=>{H.arp(t,[96,91,88,84],.05,{type:'sine',dur:.3,v:.12});H.noise(t+.1,{ft:'highpass',f:6000,dur:.6,v:.12});H.bubbles(t+.2,6,.4,.06,1500,3000)});
 A('ms_storm',(H,t)=>{H.noise(t,{ft:'lowpass',f:400,dur:1.2,v:.25});H.noise(t,{ft:'highpass',f:2500,dur:.15,v:.3,am:40})});
 A('ms_blackhole',(H,t)=>{H.tone(t,{type:'sine',f:400,f2:40,dur:1.1,v:.3,vib:20,vibF:9});H.noise(t,{ft:'bandpass',f:800,f2:120,dur:1.1,v:.15,q:4})});
 A('ms_goldrain',(H,t)=>{for(let i=0;i<10;i++)H.tone(t+i*.06,{type:'triangle',f:H.mtof(84+[0,4,7,12,16][i%5]),dur:.12,v:.12})});
 A('ms_heal',(H,t)=>{H.arp(t,[67,71,74,79],.1,{type:'sine',dur:.5,v:.15,vib:4})});
 A('ms_haste',(H,t)=>{H.tone(t,{type:'square',f:200,f2:900,dur:.3,v:.1,lp:3000});H.arp(t+.25,[79,83,86],.05,{type:'square',dur:.08,v:.07,lp:3000})});
 A('ms_nuke',(H,t)=>{H.noise(t,{ft:'lowpass',f:1200,f2:60,dur:1.2,v:.4});H.tone(t,{type:'sine',f:70,f2:30,dur:1,v:.35});H.bubbles(t+.3,10,.8,.08,200,500)});
 A('ms_summon',(H,t)=>{for(let i=0;i<5;i++)H.tone(t+i*.09,{type:'sine',f:1500+i*100,f2:2200,dur:.06,v:.12})});
})();
