/* 🛒 v35.2 상점 한눈에(사용자 12-24 '아이콘이 커서 스크롤을 내려야 해 불편, 다른 유닛을 빨리 뽑기 힘듦').
   작은 카드 7칸×3줄 + 유닛을 '싼 새·비싼 새' 두 탭으로 → 내리지 않고 탭 한 번. 이름은 누르는 동안 카드 위에 뜸.
   끄기 ?sh3=0, 게임 안에선 일시정지 → '상점 카드'(SV.shz=1이면 예전 큰 카드). 그림만 바꿈(보내기·짓기 규칙 그대로) */
const SH3={ok:!/[?&]sh3=0/.test(location.search),p:1,rows:3};
(()=>{if(!SH3.ok)return;const G=$('game'),A=$('shB'),B=$('shU'),t2=$('t2'),t3=document.createElement('button');t3.id='t3';t2.after(t3);
 const on=()=>SV.shz!==1;SH3.on=on;
 const page=p=>{if(SH3.p===p&&B.dataset.p===String(p))return;SH3.p=p;B.dataset.p=p;G.classList.toggle('s3p2',p===2);B.scrollTop=0};SH3.page=page;
 const _2=t2.onclick;t2.onclick=function(){const r=_2.apply(this,arguments);page(1);return r};
 t3.onclick=()=>{_2.call(t2);page(2)};t3.innerHTML=si('feather');
 /* 값 순서대로 앞쪽 21마리(3줄)는 첫 탭, 나머지는 둘째 탭. 42마리를 넘으면 한 줄에 8칸 */
 const pr=e=>parseInt(e.querySelector('u').textContent)||0;SH3.fit=()=>{const o=on();G.classList.toggle('s3',o);if(!o||!S||S.sim){t3.style.display='none';if(B.dataset.p!=='1')page(1);return}
  const L=[...B.children].filter(e=>e.style.display!=='none'),n=L.length,c=n>42?8:7,cap=c*SH3.rows,two=n>cap;B.style.setProperty('--c',c);
  L.forEach((e,i)=>{const g=i<cap?'1':'2';if(e.dataset.g!==g)e.dataset.g=g;const u=e.querySelector('u'),q=String(pr(e));if(u.dataset.c!==q){u.dataset.c=q;e.classList.toggle('k4',q.length>3)}const s=e.querySelector('s'),m=/^\+\d+/.exec(s.textContent),v=m?m[0]:'';if(s.dataset.n!==v)s.dataset.n=v});if(!two&&SH3.p===2)page(1);t3.style.display=two&&!S.stg?'':'none';
  const lb=(e,x)=>{if(e.dataset.l!==x){e.dataset.l=x;e.setAttribute('aria-label','유닛 '+x)}};
  if(n){lb(t2,two?`새 ~${pr(L[cap-1])}G`:'유닛 전송');if(two)lb(t3,`새 ${pr(L[cap])}G~`)}};
 const _u=ui;ui=function(){const r=_u.apply(this,arguments);try{SH3.fit()}catch(e){if(!SH3.er){SH3.er=1;console.error(e)}}return r};
 /* 칸에는 이름 끝말(종류)만: 심쿵 삐약이 → 삐약이, 알까기 새총 → 새총 */SH3.nm={'냉온탕':'냉온탕','철거':'철거반','재채기':'재채기','투명망토':'투명망토','눈사람':'눈사람','태풍 독수리':'태풍수리','초특급':'초특급','고무장갑':'고무장갑','방귀':'방귀통','에어컨 18도':'에어컨','삼형제':'펭귄','얼음땡':'얼음땡','해적갈매기':'해적','벌새 떼':'벌새'};SH3.w=b=>{for(const k in SH3.nm)if(b.n.includes(k))return SH3.nm[k];const a=b.n.replace(/[★↩]/g,'').trim().split(' ');let w=a.pop();if(w.length<2&&a.length)w=a.pop()+w;return w.length>5?w.slice(-5):w};
 [...T,...U].forEach(b=>{if(b.el&&b.el.setAttribute){b.el.setAttribute('aria-label',`${b.n} ${b.c}G`);const s=b.el.querySelector('span');if(s)s.dataset.w=SH3.w(b)}});
 /* 누르는 동안 카드 위에 큰 사진·이름 */
 const V=document.createElement('div');V.id='shpv';V.setAttribute('aria-hidden','true');G.append(V);let tm=0;
 const own=e=>T.find(b=>b.el===e)||U.find(b=>b.el===e);
 const show=ev=>{if(!on()||!S)return;const e=ev.target.closest&&ev.target.closest('.sh button');if(!e||e.classList.contains('tch'))return;const b=own(e);if(!b)return;clearTimeout(tm);
  const m=e.querySelector('i img'),me=S.pl[0],un=U.includes(b);V.innerHTML=`${m?`<img src="${m.src}" alt="">`:''}<span><b>${b.n}</b><em>${un?ucost(me,b):tcost(me,b)}G${un?` <i>인컴 +${gainInc(me,b)}</i>`:b.d?` <i>공격 ${b.d}</i>`:''}</em></span>`;
  V.style.display='flex';const r=e.getBoundingClientRect(),g=G.getBoundingClientRect(),w=V.offsetWidth,x=Math.max(4,Math.min(g.width-w-4,r.left-g.left+r.width/2-w/2));V.style.left=x+'px';/* 돈·목숨 줄을 안 가리게 판 맨 아래에 */V.style.top=(G.querySelector('main').getBoundingClientRect().bottom-g.top-V.offsetHeight-6)+'px'};
 const hide=d=>()=>{clearTimeout(tm);tm=setTimeout(()=>{V.style.display='none'},d)};
 for(const e of [A,B]){e.addEventListener('pointerdown',show);e.addEventListener('pointerup',hide(450));e.addEventListener('pointercancel',hide(0));e.addEventListener('pointerleave',hide(700))}
 /* 소환 안내는 새마다 처음 한 번만 능력까지 길게, 그다음엔 한 줄(판 출구를 덜 가림) */const _to=toast,SN=new Set();toast=function(m){if(on()&&typeof m==='string'){const k=/^(.*소환! \(인컴 \+)(\d+\)) · /.exec(m);if(k){if(SN.has(k[1]))arguments[0]=k[1]+k[2];else SN.add(k[1])}}return _to.apply(this,arguments)};
 /* 일시정지 → 상점 카드 작게/크게 */
 const M=document.createElement('button');M.id='pmz';M.className='pmb';$('pm2').after(M);const _p=pmUI;pmUI=function(){const r=_p.apply(this,arguments);pmRow('pmz','cards','상점 카드',on()?'작게':'크게');return r};
 M.onclick=()=>{SV.shz=on()?1:0;svSave();page(1);ui();pmUI()};page(1)})();
