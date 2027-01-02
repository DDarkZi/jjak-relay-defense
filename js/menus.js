/* 🪟 v35.4 메뉴 화면 8곳 다듬기(심사 12-24, 끄기 ?mnu=0, 모양 css/menus.css body.mnu). shop3.js 다음에 로드
   ① 지도: 갈 곳에 '시작' 말풍선, 잠긴 칸은 둥지, 보스는 검은 그림자 ② 결과: 기뻐하는 내 정찰새, 카드 고르기가 먼저
   ③ 속성 카드: 얼굴 크게·한 줄·대표 타워 1개 ④ 정찰새: 깃털 보유, 잠긴 새도 제 색 ⑤ 상점: 까치 주인과 진열대
   ⑥ 도감: 능력 한 줄(흰 글자) + 농담 2줄, 누르면 전체 ⑦ 광장: 이름표 안 겹치기·처음 한 줄 안내·가까운 카메라 ⑧ 숙련도: 설명 카드가 나무를 안 가림
   규칙·수치·저장은 안 바꿈(SV.pzh: 광장 안내를 봤는지만 새로 적음) */
const MNU={on:!/[?&]mnu=0/.test(location.search)};
(function(){if(!MNU.on)return;document.body.classList.add('mnu');
 const safe=f=>{try{return f()}catch(e){console.error(e)}};
 /* 큰 새 사진(256px): 상점 사진기(SHR)를 잠깐 키워 찍고 돌려놓음 */
 const pic=MNU.pic=id=>{const k='mn_'+id;if(DXC[k])return DXC[k];if(!UB[id]||typeof THREE==='undefined')return'';return safe(()=>{const sk='s_u_'+id,o=DXC[sk];if(!SHR)thumbOne('u_'+id);SHR.r.setSize(448,448,false);try{thumbOne('u_'+id);const s=SHR.r.domElement,W=s.width,c=document.createElement('canvas');c.width=c.height=W;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(s,0,0);const d=x.getImageData(0,0,W,W).data;let l=W,r=-1,t=W,b=-1;for(let j=0;j<W;j+=2)for(let i=0;i<W;i+=2)if(d[(j*W+i)*4+3]>40){if(i<l)l=i;if(i>r)r=i;if(j<t)t=j;if(j>b)b=j}
   if(r>=0){const q=Math.max(r-l,b-t)+10,p=document.createElement('canvas');p.width=p.height=256;const y=p.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(c,(l+r)/2-q/2,(t+b)/2-q/2,q,q,0,0,256,256);DXC[k]=p.toDataURL()}}finally{if(o)DXC[sk]=o;SHR.r.setSize(224,224,false)}return DXC[k]||''})||''};
 const myBird=()=>{const id=SV.hero&&SV.hero.id,x=typeof BOSSH!=='undefined'&&BOSSH.find(b=>b.id===id);return UB[id]?id:x&&UB[x.b]?x.b:'chick'};MNU.myBird=myBird;

 /* ---------- ① 스테이지 지도 ---------- */
 const map=an=>{const sc=$('stgsc'),H=STG.h?1:0,sv=stgSV(),cur=stgCur(H),lz=[];if(!sc)return;
  sc.querySelectorAll('.stgn').forEach(b=>{const c=+b.dataset.c,s=+b.dataset.s,bs=b.classList.contains('boss'),lb=stgLb(c,s,H),lk=b.disabled;b.setAttribute('aria-label',`${lb}${bs?' 보스':''}${lk?' 잠김':''}`);
   if(lk){b.querySelector('i').innerHTML=`${si('lock')}${c+1}-${s+1}`;if(bs){b.querySelector('.bimg').innerHTML='';b._bi=STG_CH[c].boss;lz.push(b)}else b.insertAdjacentHTML('afterbegin',`<em>${si('nest')}</em>`)}
   if(bs)b.insertAdjacentHTML('beforeend',`<em class="cr">${si('crown')}</em>`);
   if(c===cur[0]&&s===cur[1]&&!sv[stgKey(c,s,H)])b.classList.add('now')});
  /* 보스 그림자는 보이는 칸만 찍음 */
  if(lz.length&&typeof IntersectionObserver!=='undefined'){const io=new IntersectionObserver(L=>L.forEach(q=>{if(!q.isIntersecting)return;io.unobserve(q.target);const e=q.target.querySelector('.bimg');if(e&&!e.firstChild)e.innerHTML=stgBI(q.target._bi)}),{root:sc,rootMargin:'160px'});lz.forEach(b=>io.observe(b))}
  const st=sc.querySelector('.stgstart');if(st)st.innerHTML=`${si('flag')}출발`;
  if(!sv[stgKey(cur[0],cur[1],H)]){const go=()=>{const me=$('stgme');if(!me||me.querySelector('.mn-go'))return;const g=document.createElement('button');/* 다음 칸들과 안 겹치는 쪽: 첫 칸·셋째 칸·보스는 옆, 나머지는 위 */const m=cur[0]%2;g.className='mn-go'+['m',' u','',' u',''][cur[1]].replace('m',m?'':' l').replace(/^$/,cur[1]===2&&m?' l':'');g.innerHTML=`${si('play')}시작`;g.setAttribute('aria-label',stgLb(cur[0],cur[1],H)+' 시작');g.onclick=()=>stgInfo(cur[0],cur[1],H);me.append(g)};an&&an.h===H?setTimeout(go,an.t[0]!==an.f[0]?2350:1550):go()}};
 const _m=stgMenu;stgMenu=function(){const an=STG.anim,r=_m.apply(this,arguments);safe(()=>map(an));return r};

 /* ---------- ② 스테이지 결과 ---------- */
 const starN=()=>{const a=$('eT').innerHTML,t=document.createElement('div');for(const n of[3,2,1]){t.innerHTML=siStars(n,'sib');if(t.innerHTML===a)return n}return 0};
 /* 별을 왜 못 받았는지 바로 보이게: '♥48 남기면 별 3개!' */const say=n=>{const st=S.stg,d=['','휴, 막았다!','해냈다!','완벽해!'][n];if(n===3||!st||st.d.mode)return d;if(st.rv&&n===2)return'이어하기 없이 별 3개!';return`${si('heart')}${Math.ceil(st.l0*(n===2?.8:.4))} 남기면 별 ${n+1}개!`};
 const _r=stgResUI;stgResUI=function(win){const r=_r.apply(this,arguments);safe(()=>{const E=$('end'),f=document.querySelector('#ew .stgfw');E.classList.remove('mnp');if(!win||!f||S.sim)return;const n=starN(),d=document.createElement('div');d.className='mn-ch';d.innerHTML=`<span class="b">${n?`<q>${say(n)}</q>`:''}<i></i></span>`;f.before(d);d.append(f);
   requestAnimationFrame(()=>{const p=pic(myBird());if(p)d.querySelector('i').innerHTML=`<img src="${p}" alt="">`;else d.querySelector('.b').remove()})});return r};
 /* 카드 앞면: 테두리 색 대신 속성 딱지 */
 const _f=mscFace;mscFace=function(id){const h=_f.apply(this,arguments),t=TB[id],k=t&&(t.tech?{thunder:'bolt',dark:'poison'}[t.tech]||t.tech:t.combo?'cb_'+id:'');return k?h.replace('<div class="cdf">',`<div class="cdf"><u class="mn-el">${si(k)}</u>`):h};
 const _s=mscShow;mscShow=function(){const r=_s.apply(this,arguments);safe(()=>{const x=document.querySelector('#ew .cdrw'),E=$('end');if(!x)return;E.classList.add('mnp');/* 안 고르고 넘어가면 mscAuto가 첫 카드를 줌 */x.querySelector('.cdmsg').textContent='안 고르고 넘어가면 첫 번째 카드를 받아요';
   x.querySelectorAll('.cdc').forEach(b=>b.addEventListener('click',()=>{if(!b.classList.contains('pk')||b.querySelector('.mn-ck'))return;E.classList.remove('mnp');b.insertAdjacentHTML('beforeend',`<em class="mn-ck">${si('check')}</em>`)}))});return r};

 /* ---------- ③ 속성 고르기(ui35 ③ 뒤에) ---------- */
 const ONE=MNU.one={fire:'불붙여 태우기',ice:'느리게 얼리기',thunder:'번개가 줄줄이',wind:'뒤로 밀어내기',dark:'독으로 약하게'};
 const _a=augOpen;augOpen=function(){const r=_a.apply(this,arguments);safe(()=>document.querySelectorAll('#aug .augw:not(.stgcd) .augc').forEach(c=>{if(c._mn)return;const k=c.dataset.k,p=c.querySelector('p.u35p'),m=c.querySelector('em.u35b');if(!p||!m)return;c._mn=1;c.classList.add('mn-a');c.querySelector(':scope>s').textContent=ONE[k];
   [...p.children].slice(1).forEach(e=>e.remove());m.title=UB[TECH[k].u].n;m.setAttribute('aria-label','전용 새 '+UB[TECH[k].u].n);m.querySelector('span').innerHTML='전용 새'}));return r};

 /* ---------- ④ 정찰새 ---------- */
 const hb=document.querySelector('#herom .mbox');if(hb)hb.insertAdjacentHTML('afterbegin','<span class="mn-cn"></span>');
 const _h=heroOpt;heroOpt=function(){const r=_h.apply(this,arguments);safe(()=>{const c=document.querySelector('#herom .mn-cn');if(c){c.innerHTML=`${si('feather')}<b>${SV.coins}</b>`;c.setAttribute('aria-label','보유 깃털 '+SV.coins)}
   $('hopt').querySelectorAll('button.hlk').forEach(b=>{const u=UB[b.dataset.v],s=b.querySelector('small');b.insertAdjacentHTML('beforeend',`<u class="mn-lk">${si('lock')}</u>`);if(u&&s&&!b.classList.contains('hboss')&&!b.classList.contains('hcus')){const p=heroPrice(u);s.className='mn-pr'+(SV.coins<p?' no':'');s.innerHTML=`${si('feather')}${p}`}});
   /* 가진 새: 딱지로 알려 줌(가격도 자물쇠도 없어 헷갈림, 심사 12-24) */$('hopt').querySelectorAll('button[data-v]:not(.hlk)').forEach(b=>b.insertAdjacentHTML('beforeend',`<small class="mn-ow${b.classList.contains('on')?' on':''}">${b.classList.contains('on')?'사용 중':'보유'}</small>`))});return r};

 /* ---------- ⑤ 상점: 법카요정 까치가 주인 ---------- */
 MNU.kp='magpie';
 const _p=shopUI;shopUI=function(){const r=_p.apply(this,arguments);safe(()=>{const f=document.querySelector('#shopl .shfree');if(!f||f.classList.contains('mn-st'))return;const g=f.querySelector(':scope>span'),t=f.querySelector(':scope>div'),b=$('shFr'),got=b.disabled;f.classList.add('mn-st');
   f.insertAdjacentHTML('afterbegin',`<i class="mn-aw"></i><div class="mn-rw"><i class="mn-kp">${DXC['mn_'+MNU.kp]?`<img src="${DXC['mn_'+MNU.kp]}" alt="">`:''}</i><q>${got?'내일 또 와요!':'오늘은 내가 쏜다!'}</q></div><div class="mn-ct"></div>`);g.classList.add('mn-gf');f.querySelector('.mn-rw').append(g);f.querySelector('.mn-ct').append(t,b);if(got)f.classList.add('got');
   const i=f.querySelector('.mn-kp');if(!i.firstChild)requestAnimationFrame(()=>{const p=pic(MNU.kp);if(p)i.innerHTML=`<img src="${p}" alt="">`})});return r};

 /* ---------- ⑥ 도감 ----------
    능력 글은 u.x(농담은 u.fl)로 이미 나뉘어 있음. 길면 아래 표의 짧은 줄을 씀. 표의 숫자는 모두 원래 설명에 있어야 함(smoke menus가 확인) */
 const AB=MNU.AB={egg_legs:'보낼수록 튼튼 · 6초 뒤 병아리로 부화',parrot:'근처 타워를 1.5초 삐지게 해요',smpigeon:'처음 4초, 친구 대신 맞아요',magpie:'6초마다 친구들을 25% 빠르게',seagull:'2.5초마다 아래 타워를 느리게',humbee:'5~7마리 떼 · 강타 피해 절반',swan:'보호막을 둘러요 · 번개에 약함',heron:'쓰러질 때 친구 3마리 2초 무적',dodo:'쓰러져도 30% 확률로 벌떡',flamingo:'4초마다 타워 공격력 -30%',falcon:'공격을 30% 피해요',owl:'큰 보호막 · 커피로 다시 채워요',comet:'보호막 · 넉백 면역 · 초고속',eagle:'체력 절반에 가발! 타워 2초 눈부심',auroraowl:'공중 친구 대신 맞아요 · 받는 피해 -20%',mkf:'5초마다 공격 1번을 튕겨 내요',quail:'3.5초마다 복사본을 뽑아요',nightjar:'화염엔 회복 · 빙결엔 1.8배 아픔',crocbird:'체력 35% 아래면 1.6배 빨라져요',eggchief:'3초마다 수상한 알을 낳아요',starling:'쓰러지면 5형제로 흩어져요',ostrich:'8초마다 훌쩍 점프해요',jay:'타워 공격력 30%를 훔쳐요',toucan:'5초마다 친구 3마리에게 보호막',sandpip:'한 방에 체력 7%까지만 깎여요',pelican:'쓰러지면 새 8마리가 쏟아져요',uswal:'체력 40% 아래면 유턴 뒤 질주',burowl:'7초마다 땅굴에 2초 숨어요',demcrane:'6초마다 타워를 들고 걸어가요',pcondor:'6초마다 센 타워 전원을 3초 꺼요',archaeo:'체력 절반에 쿵! 타워 2초 기절',m_tern:'감속 면역 · 한 마리 공격 20% 빗나감',m_secretary:'맞을수록 충전 → 타워 2개 마비'};
 const AT=MNU.AT={wall:'길을 막아 멀리 돌아가게 해요',egg:'계속 쏘면 점점 빨라져요',air:'하늘 새만 · 점점 빨리 쏴요',snack:'과자로 하늘 새를 땅에 내려요',pylon:'이어 지으면 전깃줄이 생겨요',cctv:'숨은 새를 찾아내요',ember:'앞쪽으로 불을 계속 뿜어요',lava:'넓게 화상 · 3번째마다 치명타',sun:'아주 멀리 · 3번째마다 치명타',firework:'하늘 새만 · 터지며 주변 화상',bliz:'주변 모두 감속 · 3번째마다 치명타',cryo:'맞을수록 느려지다 1.5초 꽁꽁',static:'새 3마리로 튀는 번개',thunder:'내 판 어디든 벼락 + 기절',storm:'새 5마리로 튀는 번개 + 기절',tesla:'주변 새 3마리에게 계속 전기',wind:'비눗방울에 1.4초 가둬요',twister:'하늘 새에 강하고 밀어내요',tornado:'거꾸로 달려가 새를 밀어내요',flu:'넓게 독 · 3번째마다 치명타',flytrap:'땅 새를 덥석 물어 묶어요',skunk:'독 구름 · 1.5초 뒤로 걷게 해요',firestorm:'주변 화상 + 넉백'};
 const seg=(x,n)=>{const L=String(x||'').split(' · ').filter(s=>!/스테이지/.test(s)).map(s=>s.replace(/^[^:·]{1,12}: /,'').trim()).filter(Boolean);let o=L[0]||'';for(const s of L.slice(1)){if((o+' · '+s).length>n)break;o+=' · '+s}return o};
 MNU.ab=u=>AB[u.id]||(u.ab?seg(u.ab,24):seg(u.x,24))||(u.sp>=2?'특별한 능력은 없지만 빨라요':'특별한 능력은 없어요');
 MNU.abT=t=>AT[t.id]||(!t.x&&t.heavy?'3번째 공격마다 치명타':seg(t.x,24))||'한 마리씩 때려요';
 const dx=(h,s)=>h.replace('<div class="cd ','<div class="cd mn-d ').replace('<div class="cf">“”</div>','').replace(/<div class="cn">[\s\S]*?<\/div>/,m=>m+`<div class="mn-ab">${s}</div>`).replace(/<\/div>$/,'<button class="mn-mo">자세히</button></div>');
 const _u=cardU;cardU=function(u){return dx(_u(u),MNU.ab(u))};const _t=cardT;cardT=function(t){return dx(_t(t),MNU.abT(t))};
 /* 더 볼 것이 없는 카드엔 '자세히'를 안 붙임 */const _d=dxRender;dxRender=function(){const r=_d.apply(this,arguments);safe(()=>$('dexb').querySelectorAll('.mn-d').forEach(c=>{const f=c.querySelector('.cf');if(!c.querySelector('.cx,.cdet')&&!(f&&f.scrollHeight>f.clientHeight+2)){c.classList.remove('mn-d');c.classList.add('mn-e');c.querySelector('.mn-mo').remove()}}));return r};
 $('dexb').addEventListener('click',e=>{const c=e.target.closest('.mn-d');if(!c)return;const o=c.classList.toggle('mn-op');c.querySelector('.mn-mo').textContent=o?'접기':'자세히'});

 /* ---------- ⑦ 광장 ---------- */
 /* 이름표: 나 → AI → 가까운 새 순서로 자리 잡기. 겹치면 위로, 세 번 올려도 겹치면 그 이름표는 쉼. 내 새 얼굴을 덮는 이름표도 쉼. 화면 밖으로 잘리지 않게 옆으로 당김 */
 pzDeclut=function(){const W=LR._w||innerWidth,G=$('plog'),P=G&&G.offsetHeight?[[G.offsetLeft+G.offsetWidth/2,G.offsetTop+G.offsetHeight,G.offsetWidth,G.offsetHeight]]:[],me=PZ.me,L=PZ.b.filter(b=>b.el.style.display!=='none').sort((a,b)=>(b===me)-(a===me)||(b.say>0)-(a.say>0)||(!!b.ai)-(!!a.ai)||Math.hypot(a.x-me.x,a.y-me.y)-Math.hypot(b.x-me.x,b.y-me.y));
  for(const b of L){const e=b.el,n=e.lastChild,w=b._nw||(b._nw=n.offsetWidth||70),h=b._nh||(b._nh=n.offsetHeight||20),sp=b.say>0,bw=sp?Math.max(w,b.bb.offsetWidth):w,bh=sp?h+b.bb.offsetHeight+9:h;if(b._sx<-10||b._sx>W+10){e.style.visibility='hidden';continue}
   const x=Math.max(bw/2+4,Math.min(W-bw/2-4,b._sx));let y=b._sy,k=0,hit;while((hit=P.find(q=>Math.abs(q[0]-x)<(q[2]+bw)/2+4&&y-bh<q[1]+3&&y>q[1]-q[3]-3))&&k<3){y=hit[1]-hit[3]-4;k++}
   const face=b!==me&&!sp&&Math.abs(x-me._sx)<(bw+58)/2&&y-bh<me._sy+88&&y>me._sy;const off=b!==me&&(!!hit||face||y-(sp?h:bh)<2);e.style.visibility=off?'hidden':'';if(off)continue;P.push([x,y,bw,bh]);e.style.left=x+'px';e.style.top=y+'px'}};
 const _l=lobFit;lobFit=function(cam){const r=_l.apply(this,arguments);if(PZ&&cam===PZ.cam&&cam.aspect<1.1){const x=PZ.me.x*.9,y=PZ.me.y*.9,k=Math.max(.76,Math.min(1,(LR._h||600)/600));cam.position.set(x,y-6.9*k,5.7*k);cam.lookAt(x,y+.55,0);cam.updateMatrixWorld()}return r};
 const _ph=pzHead;pzHead=function(){const r=_ph.apply(this,arguments);safe(()=>{if(SV.pzh||$('mnT')||!PZ||!PZ.me||!$('plv'))return;SV.pzh=1;svSave();const e=document.createElement('div');e.id='mnT';e.innerHTML=`${si('tapf')}땅을 톡 하면 걸어가요`;$('plv').append(e);const x=()=>{e.remove();$('plv').removeEventListener('pointerdown',x,true)};$('plv').addEventListener('pointerdown',x,true)});return r};

 /* ---------- ⑧ 숙련도: 다 키운 타워는 카드 사기 줄이 필요 없음 ---------- */
 const _ms=msTab;msTab=function(box){const r=_ms.apply(this,arguments);safe(()=>box.querySelectorAll('.msc.op').forEach(c=>{const b=c.querySelector('.mscb');if(b&&msLv(c.dataset.id)>=MS_MAX)b.remove()}));return r};
})();
