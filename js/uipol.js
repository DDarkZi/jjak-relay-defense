/* 🪟 v35 화면 다듬기 3차(회의록 docs/meetings/2026-12-24-밤샘_화면.md, 끄기 ?up=0). 낮은 점수 화면만: 타워 정보 줄 · 스테이지 정보 창 · 웨이브 카드 · 숙련도 안내 · 일시정지 그림.
   규칙은 안 바꾸고 글을 줄이고 '고르기 전에 알아야 할 것'만 앞에 둠. 모양은 css/uipol.css(body.uip). net.js 바로 앞에 로드 */
const UPL={on:!/[?&]up=0/.test(location.search)};
(function(){if(!UPL.on)return;document.body.classList.add('uip');
 /* 1. 타워 정보 줄: 이름·별 / 지금 → 다음 숫자 / 다음 레벨에 달라지는 점. 글을 누르면 전체 설명 */
 const nextTx=t=>{const p=(t.bp.x||'').split(' · '),n=p.find(s=>s.startsWith('Lv.'+(t.lv+1)));return n?`<em>${n.replace(/^Lv\.\d\s*/,'')}</em>`:p.filter(s=>!/^Lv\./.test(s)).slice(0,1).join(' · ')};
 const num=x=>(+x).toFixed(1).replace(/\.0$/,'');
 /* 딱지는 2개까지, 나머지는 +N(둘째 줄로 밀려 칸 밖에 붙던 것, 심사 12-24) */UPL.two=h=>{const L=h.match(/<span[\s\S]*?<\/span>/g)||[];return L.length>2?L.slice(0,2).join('')+`<span class="mst2" style="--tc:#CBD5E1">+${L.length-2}</span>`:h};
 UPL.ib=()=>{$('game').classList.toggle('insp',!!(insp&&insp.t&&view===0&&S&&S.stg));const ib=$('ib');if(!ib||!insp||view!==0||!insp.t||ib.style.display==='none')return;const t=insp.t,b=t.bp,e=ib.firstElementChild;if(!e)return;/* 숙련 특기 딱지: 따로 한 줄을 쓰면 칸이 커져 판이 밀리고 버튼이 어긋남(사용자 12-24 캡처) → 글 셋째 줄에 */const mq=S.stg&&typeof MS2!=='undefined'&&MS2.now?UPL.two(MS2.now(t,insp.x,insp.y)):'';if(b.id==='wall'&&!mq)return;const mx=t.lv>=4,ar=(a,z)=>mx||a===z?`<b>${a}</b>`:`<b>${a}</b><i>→${z}</i>`;
  const h=b.id==='wall'?`<span class="upn">${tName(t)}</span><span class="upx upms">${mq}</span>`:`<span class="upn">${tName(t)}<s>${[1,2,3,4].map(i=>`<u class="${i<=t.lv?'on':''}"></u>`).join('')}</s></span><span class="upv">${b.cctv?`감지 ${ar(num(t.r),num(t.r+.25))}칸`:`${t.d?`공격 ${ar(t.d,Math.floor(t.d*1.6))}`:''}${b.glob?'':` 사거리 ${ar(num(t.r),num(t.r+.25))}`}`}</span><span class="upx${mq?' upms':''}">${mq||nextTx(t)}${mq&&(mq.match(/<span/g)||[]).length<2&&!mx&&nextTx(t)?` <span class="upq">${nextTx(t)}</span>`:''}</span>`;
  if(e._u!==h||!e.classList.contains('upi')){e._u=h;e.className='upi';e.innerHTML=h;e.onclick=()=>{try{infoTip(b)}catch(x){}}}};
 const _u=ui;ui=function(...a){const r=_u.apply(this,a);try{UPL.ib()}catch(e){}return r};
 /* 2. 스테이지 정보 창 */
 const _i=stgInfo;stgInfo=function(c,s,h){const r=_i.apply(this,arguments);try{const e=$('stgP'),q=k=>e.querySelector(k),d=stgMake(c,s,h),pc=q('.stgpc'),won=!!stgSV()[d.key];
  const hd=document.createElement('div');hd.className='uphd';if(c<STG_IMGN)hd.style.backgroundImage=`linear-gradient(#0000 35%,#1d1b2ce6),url(assets/stage/map${c+1}.webp)`;pc.prepend(hd);hd.append(q('.stgpt'),q('.stgps'));
  const L=[...pc.querySelectorAll('.stgpb span')],ids=[...new Set(d.W.flatMap(w=>w.g.map(g=>g[0])).filter(i=>i!=='@boss'))],bn=document.createElement('div');bn.className='upbn';q('.stgpb').after(bn);
  const pick=i=>{L.forEach((x,j)=>x.classList.toggle('on',i===j));const u=UB[ids[i]],rs=stgRSw(ids[i]);bn.innerHTML=`<b>${u.n}</b>${u.t==='A'?`<small>${si('air')} 하늘</small>`:''}${u.stealth?`<small>${si('eye')} 숨어요</small>`:''}${u.tip?`<small>${u.tip}</small>`:''}${rs||''}`};
  L.forEach((x,i)=>{if(UB[ids[i]]&&UB[ids[i]].t==='A')x.classList.add('air');x.onclick=()=>pick(i)});if(L.length){let f=ids.findIndex(i=>UB[i]&&UB[i].tip);if(f<0)f=ids.findIndex(i=>stgRSw(i));pick(f<0?0:f)}
  q('.stgpb').classList.toggle('many',L.length>7);
  const m=q('.m');if(m&&won)m.remove();
  const fn=q('.funi');if(fn){const D=fn.querySelector('b');fn.title=fn.textContent;fn.innerHTML=fn.innerHTML.replace(/\.\s*웨이브마다[^<]*$/,'')}
  const p=q('.stghr p');if(p)upHr(p)}catch(x){console.error(x)}return r};
 const upHr=p=>{const i=p.innerHTML.search(/<br\s*\/?>/);if(i>0)p.innerHTML=p.innerHTML.slice(0,i)};
 const _r=hrRow;hrRow=function(d){const r=_r.apply(this,arguments);try{const p=document.querySelector('#stgP .stghr p');if(p)upHr(p)}catch(x){}return r};
 /* 3. 웨이브 카드: 고르면 어떻게 되는지 '지금 → 다음' */
 const pc=x=>'+'+Math.round(x*100)+'%';
 UPL.now=(k,w)=>{const st=S.stg,p=S.pl[0],b=st.bf,g=Math.floor(p.gold);switch(k){case'gold':return[g+'G',g+150+25*w+'G'];case'inc':return[p.income,p.income+6];case'inc2':return[p.income,p.income+18];case'dmg':return[pc(b.dm),pc(b.dm+.1)];case'dmg2':return[pc(b.dm),pc(b.dm+.25)];case'air':return[pc(b.dm+b.da),pc(b.dm+b.da+.25)];case'grd':return[pc(b.dm+b.dg),pc(b.dm+b.dg+.15)];case'boss':return[pc(b.dm+b.db),pc(b.dm+b.db+.4)];case'heal':return[Math.ceil(p.life),Math.ceil(Math.min(st.l0,p.life+Math.round(st.l0*.12)))];case'kill':{if(st.d.mode)return null;const o=.3/(typeof CRV!=='undefined'&&CRV.on&&CRV.w[st.d.c+1]||1),r=st.kr/o;return[pc(r-1),pc(r*1.4-1)]}case'intr':return['지금이면',Math.min(150,Math.floor(g*(b.ii+.08)))+'G']}return null};
 const _c=stgCardOpen;stgCardOpen=function(){const r=_c.apply(this,arguments);try{const st=S.stg;if(st&&st.cOpen){const w=st.wi+1;document.querySelectorAll('#aug .stgcd .augc').forEach(b=>{if(b.querySelector('.upnx'))return;const v=UPL.now(b.dataset.k,w);if(v)b.insertAdjacentHTML('beforeend',`<span class="upnx">${v[0]} → <b>${v[1]}</b></span>`)});const h=document.querySelector('#aug .stgcd h2+small');if(h)h.textContent=`웨이브 ${w} 막음! 이번 판에만 효과`}}catch(x){}return r};
 /* 4. 숙련도 안내: 글 네 줄 → 그림 세 칸 */
 const stp=()=>`<span class="upst"><span>${si('cards')}<b>카드 모으기</b><small>판 끝에 1장</small></span><i>›</i><span>${si('star')}<b>별 켜기</b><small>카드가 차면</small></span><i>›</i><span>${si('crown')}<b>특기 고르기</b><small>Lv3·6·9·12</small></span></span>`;
 const _l=labMenu;labMenu=function(){const r=_l.apply(this,arguments);try{document.querySelectorAll('.labn').forEach(n=>{if(/숙련도 카드/.test(n.textContent)&&!n.querySelector('.upst'))n.innerHTML=stp()})}catch(x){}return r};
 /* 5. 상점 깃털 칸: 거의 비어 있던 곳에 '지금 받을 수 있는 깃털'을 실제 진행으로 보여 주고 바로 가기(돈 안 드는 길만) */
 const go=(c,s)=>{ovl('shopm',0);stgMenu();if(c!=null)stgInfo(c,s,0)};
 UPL.earn=()=>{const sv=stgSV(),[c,s]=stgCur(0),L=[],B=s===STG_N-1,clr=(B?STG_F.boss:STG_F.clr);
  if(SV.labD!==new Date().toDateString())L.push(['sun','오늘 첫 승리','스테이지를 한 번 이기면',LAB_DAY,c,s]);
  if(!sv[stgKey(c,s,0)])L.push(['map',`${c+1}-${s+1} 처음 깨기`,`별 하나마다 ${STG_F.star} 더`,clr,c,s]);
  let b=null;for(let i=0;i<STG_CH.length;i++){const n=stgChS(i,0);if(n<STG_N*3&&n>0&&(!b||n>b[1]))b=[i,n]}if(b){let k=0;for(let i=0;i<STG_N;i++)if((sv[stgKey(b[0],i,0)]||0)<3){k=i;break}L.push(['star',`챕터 ${b[0]+1} 별 선물`,`별 ${b[1]}/${STG_N*3}`,STG_GF,b[0],k,b[1]/(STG_N*3)])}
  for(let i=0,f=0;i<STG_CH.length&&!f;i++)for(let j=0;j<STG_N;j++){const k=stgKey(i,j,0);if(sv[k]&&!stgMsSV()[k]){L.push(['goal',`${i+1}-${j+1} 도전`,stgMake(i,j,0).ms.n,STG_MSG,i,j]);f=1;break}}return L};
 const _p=shopUI;shopUI=function(){const r=_p.apply(this,arguments);try{const x=$('shopl');if(SHOPT==='f'&&!SHOP_OPEN&&!x.querySelector('.upea')){const L=UPL.earn();if(L.length){const d=document.createElement('div');d.className='upea';d.innerHTML=`<div class="shh">${si('feather')} 지금 모을 수 있는 깃털</div>`+L.map((q,i)=>`<div class="shcd"><span class="shci">${si(q[0])}</span><div><b>${q[1]}</b><small>${q[2]}</small>${q[6]!=null?`<u><i style="width:${Math.round(q[6]*100)}%"></i></u>`:''}</div><span class="upgn">+${q[3]}${si('feather')}</span><button data-i="${i}" aria-label="${q[1]} 하러 가기">가기</button></div>`).join('');const f=x.querySelector('.shfree');if(f)f.after(d);else x.append(d);d.querySelectorAll('button').forEach(b=>b.onclick=()=>{const q=L[+b.dataset.i];go(q[4],q[5])})}}}catch(e){console.error(e)}return r};
 /* 6. 실패 화면: 어디까지 갔는지(웨이브 칸)와 지난번보다 나아졌는지. 최고 기록은 SV.stgL[판] */
 const _e=stgEnd;stgEnd=function(win){const st=S&&S.stg,d=st&&st.d;let bh=null;try{const b=S.pl[0].units.find(u=>u.bp&&u.bp.boss);if(b)bh=Math.max(1,Math.ceil(100*b.hp/(b._bmh||b.mh)))}catch(e){}const r=_e.apply(this,arguments);try{
  if(!win&&d&&!d.mode){const n=d.W.length,k=Math.max(0,Math.min(n-1,st.wi)),R=SV.stgL=SV.stgL||{},o=R[d.key]||0;if(!S.sim&&k>o){R[d.key]=k;svSave()}
   const w=document.createElement('div');w.className='upls';w.innerHTML=`<b>${bh!=null?`보스 체력 ${bh}% 남았어요`:k?`웨이브 ${k}개를 막았어요`:'첫 웨이브에서 뚫렸어요'}</b><span>${d.W.map((x,i)=>`<i class="${i<k?'on':i===k?'now':''}${i===o&&o>k?' best':''}"></i>`).join('')}</span><small>${o&&k>o?`${si('medal')} 새 기록! 지난번 ${o}개`:n-k===1?'마지막 하나만 남았었어요!':`${n}개 중 ${k}개`}</small>`;const h=document.querySelector('#ew .stghn');if(h)h.before(w);else $('ew').prepend(w)}}catch(e){console.error(e)}return r};
})();
