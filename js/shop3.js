/* 🛒 v35.3 상점 한눈에(사용자 12-24 '아이콘이 커서 스크롤을 내려야 해 불편' → '한 줄에 7칸씩 스크롤로 내리면 될 것 같아').
   작은 카드 7칸씩, 새는 한 탭에서 내려 봄(보던 자리를 기억). 이름은 누르는 동안 판 아래에 크게.
   끄기 ?sh3=0, 게임 안에선 일시정지 → '상점 카드'(SV.shz=1이면 예전 큰 카드). 그림만 바꿈(보내기·짓기 규칙 그대로) */
const SH3={ok:!/[?&]sh3=0/.test(location.search),y:{}};
(()=>{if(!SH3.ok)return;const G=$('game'),A=$('shB'),B=$('shU'),t2=$('t2');
 const on=()=>SV.shz!==1;SH3.on=on;
 /* 탭을 오가도 보던 자리 그대로(숨기면 브라우저가 맨 위로 되돌림). 새 판이면 처음부터 */
 for(const e of [A,B])e.addEventListener('scroll',()=>{if(e.offsetParent)SH3.y[e.id]=e.scrollTop;SH3.hint(e)},{passive:true});
 for(const [t,e] of [[$('t1'),A],[t2,B]]){const f=t.onclick;t.onclick=function(){const r=f.apply(this,arguments);e.scrollTop=SH3.y[e.id]||0;SH3.hint(e);return r}}
 SH3.hint=e=>{const m=e.scrollHeight-e.clientHeight-e.scrollTop>6;if(e.classList.contains('more')!==m)e.classList.toggle('more',m)};
 const pr=e=>parseInt(e.querySelector('u').textContent)||0;SH3.fit=()=>{const o=on();G.classList.toggle('s3',o);if(!o||!S||S.sim)return;if(SH3.s!==S){SH3.s=S;SH3.y={};A.scrollTop=B.scrollTop=0}
  for(const e of B.children){if(e.style.display==='none')continue;const u=e.querySelector('u'),q=String(pr(e));if(u.dataset.c!==q){u.dataset.c=q;e.classList.toggle('k4',q.length>3)}const s=e.querySelector('s'),m=/^\+\d+/.exec(s.textContent),v=m?m[0]:'';if(s.dataset.n!==v)s.dataset.n=v}
  /* 판마다 새로 붙는 칸(소풍 도시락·신작 타워)에도 짧은 이름 */for(const e of A.children){if(e.classList.contains('tch'))continue;const q=e.querySelector('span');if(q&&!q.dataset.w)q.dataset.w=SH3.w({n:q.textContent});/* 칸 색 = 속성(전엔 파랑=비싼 타워라 헷갈림) */if(e.dataset.el===undefined){const b=T.find(t=>t.el===e);e.dataset.el=b?b.combo?'mix':b.tech||'':''}}
  SH3.hint(A);SH3.hint(B)};
 const _u=ui;ui=function(){const r=_u.apply(this,arguments);try{SH3.fit()}catch(e){if(!SH3.er){SH3.er=1;console.error(e)}}return r};
 /* 칸에는 이름 끝말(종류)만: 심쿵 삐약이 → 삐약이, 알까기 새총 → 새총 */SH3.nm={'슬리퍼':'슬리퍼','인형뽑기':'인형뽑기','전자레인지':'레인지포','도시락':'도시락','냉온탕':'냉온탕','철거':'철거반','재채기':'재채기','투명망토':'투명망토','눈사람':'눈사람','태풍 독수리':'태풍수리','초특급':'초특급','고무장갑':'고무장갑','방귀':'방귀통','에어컨 18도':'에어컨','삼형제':'펭귄','얼음땡':'얼음땡','해적갈매기':'해적','벌새 떼':'벌새'};SH3.w=b=>{for(const k in SH3.nm)if(b.n.includes(k))return SH3.nm[k];const a=b.n.replace(/[★↩]/g,'').trim().split(' ');let w=a.pop();if(w.length<2&&a.length)w=a.pop()+w;return w.length>5?w.slice(-5):w};
 [...T,...U].forEach(b=>{if(b.el&&b.el.setAttribute){b.el.setAttribute('aria-label',`${b.n} ${b.c}G`);const s=b.el.querySelector('span');if(s)s.dataset.w=SH3.w(b)}});
 /* 누르는 동안 카드 위에 큰 사진·이름 */
 const V=document.createElement('div');V.id='shpv';V.setAttribute('aria-hidden','true');G.append(V);let tm=0;
 const own=e=>T.find(b=>b.el===e)||U.find(b=>b.el===e);
 const show=ev=>{if(!on()||!S)return;const e=ev.target.closest&&ev.target.closest('.sh button');if(!e||e.classList.contains('tch'))return;const b=own(e);if(!b)return;clearTimeout(tm);
  const m=e.querySelector('i img'),me=S.pl[0],un=U.includes(b);V.innerHTML=`${m?`<img src="${m.src}" alt="">`:''}<span><b>${b.n}</b><em>${un?ucost(me,b):tcost(me,b)}G${un?` <i>인컴 +${gainInc(me,b)}</i>`:b.d?` <i>공격 ${b.d}</i>`:''}</em></span>`;
  V.style.display='flex';const r=e.getBoundingClientRect(),g=G.getBoundingClientRect(),w=V.offsetWidth,x=Math.max(4,Math.min(g.width-w-4,r.left-g.left+r.width/2-w/2));V.style.left=x+'px';/* 돈·목숨 줄을 안 가리게 판 맨 아래에 */V.style.top=(G.querySelector('main').getBoundingClientRect().bottom-g.top-V.offsetHeight-6)+'px'};
 const hide=d=>()=>{clearTimeout(tm);tm=setTimeout(()=>{V.style.display='none'},d)};
 /* 내리려고 문지를 땐 안 뜨게: 0.09초 머물거나 톡 눌렀다 뗐을 때만 */let dn=0,px=0,py=0;const stop=()=>{clearTimeout(dn);dn=0};
 for(const e of [A,B]){e.addEventListener('pointerdown',ev=>{stop();px=ev.clientX;py=ev.clientY;dn=setTimeout(()=>{dn=0;show(ev)},130)});e.addEventListener('pointerup',ev=>{if(dn){stop();show(ev)}hide(450)()});e.addEventListener('pointercancel',()=>{stop();hide(0)()});e.addEventListener('scroll',()=>{if(dn||V.style.display==='flex'){stop();clearTimeout(tm);V.style.display='none'}},{passive:true});e.addEventListener('pointermove',ev=>{if(dn&&Math.hypot(ev.clientX-px,ev.clientY-py)>6)stop()});e.addEventListener('pointerleave',()=>{stop();hide(200)()})}
 /* 소환 안내는 새마다 처음 한 번만 능력까지 길게, 그다음엔 한 줄(판 출구를 덜 가림) */const _to=toast,SN=new Set();toast=function(m){if(on()&&typeof m==='string'){const k=/^(.*소환! \(인컴 \+)(\d+\)) · /.exec(m);if(k){if(SN.has(k[1]))arguments[0]=k[1]+k[2];else SN.add(k[1])}}return _to.apply(this,arguments)};
 /* 일시정지 → 상점 카드 작게/크게 */
 const M=document.createElement('button');M.id='pmz';M.className='pmb';$('pm2').after(M);const _p=pmUI;pmUI=function(){const r=_p.apply(this,arguments);pmRow('pmz','cards','상점 카드',on()?'작게':'크게');return r};
 M.onclick=()=>{SV.shz=on()?1:0;svSave();ui();pmUI()}})();
