/* 🛍 v44.0 상점·결제·오늘의 할 일·기록 옮기기(사용자 01-03 "누구나 재밌게 하고 결제로 수익도 생기는 구조"). 회의 docs/meetings/2027-01-03-수익구조회의.md
   - 결제 칸은 플레이 스토어 앱 + 콘솔에 상품이 등록돼 있을 때만 저절로 열림(STO.look). 둘 중 하나라도 없으면 결제 칸은 아예 안 보임 → 켜는 스위치 = 콘솔 상품 등록
   - 파는 것: 첫걸음 꾸러미(저장 하나에 한 번) · 깃털 3종. 모두 소모성(산 걸 폰에 적은 뒤 consume = 구글에 '잘 받았다' 알림). 영구 상품은 서버가 있어야 확인 처리를 할 수 있어서 안 씀
   - 폰에 제대로 적혔는지 다시 읽어 보고 나서만 consume → 저장이 실패하면 구글이 사흘 뒤 저절로 환불
   - 대전은 돈으로 안 세짐 · 뽑기 없음 · 강제 광고 없음. 끄기 ?sto=0 · 가짜 결제로 시험 ?fakepay=1(내 컴퓨터 주소에서만)
   load: menus.js 다음 */
const STO={on:!/[?&]sto=0/.test(location.search),open:0,
 star:{sku:'starter_1',n:'첫걸음 꾸러미',f:100,h:'starling',p:'₩2,900'},
 ad:{n:3,k:2},/* 결과 화면 광고 2배: 하루 n번(광고 다리가 있을 때만 단추가 보임) */
 day:{r:[2,2,3],all:2}};
/* ---------- 오늘의 할 일: 날짜로 정해짐(누구나 같음). 한 모드를 강요하지 않기, 돈 쓰기·광고 보기를 시키지 않기 ---------- */
const DAYT={play1:{n:'아무 모드나 한 판 하기',i:'play',k:'pl',m:1},min6:{n:'모두 합쳐 6분 놀기',i:'time',k:'tm',m:6},
 kill:{n:'새 120마리 막기',i:'goal',k:'kl',m:120},tw:{n:'타워 15개 짓기',i:'tower',k:'tw',m:15},star:{n:'3성 타워 3개 만들기',i:'star',k:'s3',m:3},
 win1:{n:'한 판 이기기',i:'trophy',k:'wn',m:1},play3:{n:'아무 모드나 세 판 하기',i:'swords',k:'pl',m:3},md2:{n:'두 가지 모드 해 보기',i:'map',k:'md',m:2}};
const DAYS=[['play1','min6'],['kill','tw','star'],['win1','play3','md2']];
(function(){if(!STO.on)return;const sv=()=>{svSave()},safe=f=>{try{return f()}catch(e){console.error(e)}};
 /* 하루 기록 SV.day={d:날짜, c:{세는 것}, g:[받았나], a:다 받기} — 시계를 되돌려도 다시 못 받게 날짜가 앞으로 갈 때만 새로 시작 */
 const dno=()=>{const t=new Date();return Math.floor((t-t.getTimezoneOffset()*6e4)/864e5)};
 STO.day.sv=()=>{const d=dno(),s=SV.day;if(!s||typeof s.d!=='number'||d>s.d||s.d-d>40)SV.day={d,c:{},md:[],g:[0,0,0],a:0,ad:0};return SV.day};
 STO.day.list=()=>{const d=STO.day.sv().d;return DAYS.map((L,i)=>DAYT[L[(d*(i+3)+i)%L.length]])};
 const val=(s,t)=>t.k==='md'?s.md.length:t.k==='tm'?Math.floor((s.c.tm||0)/60):s.c[t.k]||0;
 STO.day.ready=()=>{const s=STO.day.sv(),L=STO.day.list();let n=L.filter((t,i)=>!s.g[i]&&val(s,t)>=t.m).length;if(s.g.every(Boolean)&&!s.a)n++;if(!shopDay().fr)n++;return n};
 STO.mode=()=>S.stg?'stg':S.duo?(typeof EGW!=='undefined'&&S.egw?'egg':'duo'):'vs';
 STO.day.end=(G,win)=>{if(!G||G.sim||G._dy||G.t<20)return;G._dy=1;const s=STO.day.sv(),c=s.c,a=(k,v)=>c[k]=(c[k]||0)+v,me=G.pl[0];a('pl',1);if(win)a('wn',1);a('tm',Math.round(G.t));a('kl',G.net==='guest'?me.kills||0:G.kills||0);
  let tw=0,s3=0;me.grid.forEach(r=>r.forEach(t=>{if(t){tw++;if(t.lv>=3)s3++}}));a('tw',tw);a('s3',s3);const m=STO.mode();if(!s.md.includes(m))s.md.push(m);sv();dot()};
 const _f=finish;finish=function(w){const r=_f.apply(this,arguments);safe(()=>{STO.day.end(S,w);adBtn()});return r};
 const _g=stgEnd;stgEnd=function(w){const r=_g.apply(this,arguments);safe(()=>{STO.day.end(S,w)});return r};
 /* 아래 메뉴 '상점'에 빨간 점: 받을 것이 있을 때만 */
 const dot=STO.dot=()=>{const b=$('shopo');if(!b)return;let e=b.querySelector('.stdot');const n=STO.day.ready();if(!n){if(e)e.remove();return}if(!e){e=document.createElement('u');e.className='stdot';b.append(e)}e.textContent=n;e.setAttribute('aria-label',`받을 선물 ${n}개`)};
 const _l=lobUI;lobUI=function(){const r=_l.apply(this,arguments);safe(dot);return r};
 const give=(n)=>{SV.coins+=n;sv();safe(()=>sfx('buy'));safe(()=>{lobUI();renderTitle()});shopUI()};

 /* ---------- 결과 화면 광고 2배(광고 다리가 있을 때만) ---------- */
 function adBtn(){const e=$('ew');if(!e||S.net||S._ad||typeof window.__showRewardedAd!=='function')return;const m=/\+(\d+)/.exec((e.querySelector('.rw')||{}).textContent||''),s=STO.day.sv();if(!m||s.ad>=STO.ad.n)return;const n=Math.min(10,+m[1]*(STO.ad.k-1)),b=document.createElement('button');
  b.className='stad';b.innerHTML=`${si('play')} 광고 보고 ${si('feather')} +${n} 더 받기 <small>오늘 ${STO.ad.n-s.ad}번 남음</small>`;e.append(b);const G=S;b.onclick=()=>{b.disabled=true;window.__showRewardedAd(()=>{if(G._ad)return;G._ad=1;const q=STO.day.sv();q.ad++;SV.coins+=n;sv();b.innerHTML=`${si('win')} ${si('feather')} +${n} 받았어요`},()=>{b.disabled=false;b.innerHTML='지금은 광고가 없어요'})}}
 {const _q=rewardUI;rewardUI=function(){const r=_q.apply(this,arguments);safe(adBtn);return r}}

 /* ---------- 결제 ---------- */
 if(!SHOP_ITEMS.some(x=>x.sku===STO.star.sku))SHOP_ITEMS.push({sku:STO.star.sku,f:STO.star.f,p:STO.star.p,n:STO.star.n,d:''});
 STO.fake=/[?&]fakepay=1/.test(location.search)&&/^(localhost|127\.0\.0\.1|)$/.test(location.hostname);
 if(STO.fake){let k=0,own=[];DGS={getDetails:async L=>L.filter(x=>x!=='hero_make').map(i=>({itemId:i,price:{currency:'KRW',value:String((SHOP_ITEMS.find(x=>x.sku===i)||{}).p||'').replace(/\D/g,'')||'1000'}})),listPurchases:async()=>own.map(x=>({...x})),consume:async t=>{if(STO.noCon)throw Error('x');own=own.filter(x=>x.purchaseToken!==t)}};
  STO.pay=async sku=>{const t='fake'+Date.now()+(k++);own.push({itemId:sku,purchaseToken:t});return{tok:t,done:async()=>{}}}}
 else STO.pay=async sku=>{const rq=new PaymentRequest([{supportedMethods:PLAY_BILL,data:{sku}}],{total:{label:'합계',amount:{currency:'KRW',value:'0'}}}),rs=await rq.show();return{tok:rs.details&&(rs.details.purchaseToken||rs.details.token),done:x=>rs.complete(x)}};
 const IT=sku=>SHOP_ITEMS.find(x=>x.sku===sku),starGot=()=>!!(SV.buy&&SV.buy.some(b=>b.s===STO.star.sku));
 /* 지급: 두 번 지급 막기(SV.ptok) + 산 기록(SV.buy). 첫 구매 2배는 v44에서 첫걸음 꾸러미로 바뀜 */
 shopGrant=function(tok,sku){const it=IT(sku);SV.ptok=SV.ptok||[];if(!it||!tok||SV.ptok.includes(tok))return 0;SV.ptok.push(tok);if(SV.ptok.length>200)SV.ptok.shift();
  if(it.make){(SV.orders=SV.orders||[]).push({code:tok.slice(-8).toUpperCase(),t:Date.now()});sv();return'make'}
  let f=it.f;if(sku===STO.star.sku){const h=STO.star.h;if(!SV.heroes.includes(h)){if(heroOwn(h))f+=heroPrice(UB[h]);else SV.heroes.push(h)}}
  SV.coins+=f;(SV.buy=SV.buy||[]).push({s:sku,f,t:Date.now(),c:tok.slice(-8).toUpperCase()});sv();safe(()=>{lobUI();renderTitle()});return f};
 const saved=tok=>{try{const s=JSON.parse(localStorage.getItem(SAVE_KEY)||'{}');return(s.ptok||[]).includes(tok)}catch(e){return false}};
 STO.settle=async(s,tok,sku)=>{const g=shopGrant(tok,sku);if(!saved(tok)){/* 폰에 못 적음(저장 공간 가득 등): 확인을 안 보내면 구글이 환불해 줌 */return -1}for(let i=0;i<3;i++){try{await s.consume(tok);break}catch(e){await new Promise(r=>setTimeout(r,400*(i+1)))}}return g};
 let rsB=0;shopRestore=async function(){if(rsB)return 0;rsB=1;let n=0;try{const s=await shopSvc();if(!s)return 0;for(const p of await s.listPurchases()){const g=await STO.settle(s,p.purchaseToken,p.itemId);if(g>0){n+=g;stT0(`${si('feather')} 구매한 깃털 +${g}을 받았어요`)}}}catch(e){}finally{rsB=0}return n};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&STO.open)shopRestore()});
 /* 가게 문: 앱 안이고 콘솔 상품이 하나라도 있으면 열림 */
 STO.look=async()=>{const s=await shopSvc();if(!s){STO.open=0;SHOP_OPEN=false;return 0}try{const L=await s.getDetails([STO.star.sku,...SHOP2.packs.map(p=>p.sku)]);L.forEach(d=>{try{DGP[d.itemId]=new Intl.NumberFormat('ko-KR',{style:'currency',currency:d.price.currency}).format(+d.price.value)}catch(e){}});STO.have=L.map(d=>d.itemId);STO.open=L.length?1:0}catch(e){STO.open=0;STO.have=[]}SHOP_OPEN=!!STO.open;return STO.open};
 openShop=async function(t){SHOPT=typeof t==='string'?t:'d';ovl('shopm',1);$('shopmsg').textContent='';shopUI();const o=STO.open;await STO.look();if(STO.open!==o||STO.open)shopUI()};
 $('shopo').onclick=()=>openShop('d');$('shopc').onclick=()=>openShop('d');
 let bz=0;shopBuy=async function(sku){if(!STO.open||bz)return;const s=await shopSvc(),m=$('shopmsg');if(!s)return;if(sku===STO.star.sku&&starGot())return;bz=1;m.textContent='결제 창을 여는 중…';
  try{const p=await STO.pay(sku);if(!p.tok)throw Error('no token');const g=await STO.settle(s,p.tok,sku);try{await p.done(g===-1?'fail':'success')}catch(e){}
   m.innerHTML=g===-1?'이 폰에 저장하지 못했어요. 돈은 구글이 며칠 안에 돌려줘요. 저장 공간을 비우고 다시 해 주세요':g?`고마워요! ${si('feather')} +${g}${sku===STO.star.sku?' · 정찰새도 왔어요':''}`:'이미 받은 구매예요';if(g>0)sfx('unlock',{k:'shop'});shopUI()}
  catch(e){m.textContent=e&&e.name==='AbortError'?'구매를 취소했어요':'결제를 못 했어요. 돈이 나갔다면 앱을 다시 켤 때 깃털이 들어와요'}finally{bz=0}};

 /* ---------- 상점 화면: 오늘 · 깃털 · 카드 ---------- */
 const day=()=>{const s=STO.day.sv(),L=STO.day.list(),all=s.g.every(Boolean);return`<div class="shh">${si('goal')} 오늘의 할 일</div><div class="stday">`+L.map((t,i)=>{const v=Math.min(t.m,val(s,t)),ok=v>=t.m;return`<div class="strow${s.g[i]?' got':''}">${si(t.i)}<div><b>${t.n}</b><u><i style="width:${Math.round(100*v/t.m)}%"></i></u></div><button data-day="${i}"${ok&&!s.g[i]?'':' disabled'} aria-label="${t.n} 보상">${s.g[i]?si('win'):ok?`받기 +${STO.day.r[i]}`:`${v}/${t.m}`}</button></div>`}).join('')+
  `<div class="strow stall${s.a?' got':''}">${si('gift')}<div><b>셋 다 받으면 선물 하나 더</b></div><button data-day="a"${all&&!s.a?'':' disabled'} aria-label="모두 완료 보상">${s.a?si('win'):`+${STO.day.all}`}</button></div></div>`};
 const star=()=>{const t=STO.star;if(!STO.have||!STO.have.includes(t.sku)||starGot())return'';const k='s_u_'+t.h;if(!DXC[k])try{thumbOne('u_'+t.h)}catch(e){}/* 돈 받고 파는 새라 진짜 모습이 꼭 보여야 함 */return`<div class="ststar"><span class="sthr">${DXC[k]?`<img src="${DXC[k]}" alt="">`:si('bird')}</span><div><b>${t.n}</b><p>${si('feather')} ${t.f} <i>+</i> 정찰새 ${UB[t.h].sn||UB[t.h].n}</p><small>한 번만 살 수 있어요 · 꾸미기 새라 힘은 같아요</small></div><button data-sku="${t.sku}">${DGP[t.sku]||t.p}</button></div>`};
 const hist=()=>{const L=(SV.buy||[]).slice(-5).reverse();return L.length?`<details class="sthist"><summary>산 기록 ${SV.buy.length}개</summary>${L.map(b=>`<p><span>${new Date(b.t).toLocaleDateString('ko-KR')}</span><b>${(IT(b.s)||{}).n||b.s}</b><em>번호 ${b.c}</em></p>`).join('')}</details>`:''};
 const _s=shopUI;shopUI=function(){const d=SHOPT==='d',f=SHOPT==='f',o=SHOP_OPEN;if(f&&!STO.open)SHOPT='d';const T=SHOPT;if(T==='d'){SHOPT='f';SHOP_OPEN=false}let r;try{r=_s.apply(this,arguments)}finally{SHOPT=T;SHOP_OPEN=o}
  safe(()=>{const x=$('shopl'),tb=x.querySelector('.shtab');if(!tb)return;const mk=(t,i,n)=>`<button data-t="${t}" class="${SHOPT===t?'on':''}">${si(i)} ${n}</button>`;tb.innerHTML=mk('d','gift','오늘')+(STO.open?mk('f','feather','깃털'):'')+(typeof MSC!=='undefined'&&MSC.on?mk('c','cards','카드'):'');
   tb.querySelectorAll('button').forEach(b=>b.onclick=()=>{SHOPT=b.dataset.t;$('shopmsg').textContent='';shopUI()});
   if(T==='d'){const g=x.querySelector('.shfree');if(g)g.insertAdjacentHTML('afterend',day());x.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{const s=STO.day.sv(),L=STO.day.list(),k=b.dataset.day;if(k==='a'){if(s.a||!s.g.every(Boolean))return;s.a=1;return give(STO.day.all)}if(s.g[k]||val(s,L[k])<L[k].m)return;s.g[k]=1;give(STO.day.r[k])})}
   if(T==='f'){const g=x.querySelector('.shfree');if(g)g.remove();x.querySelectorAll('.shpk').forEach(e=>{const b=e.querySelector('button');if(!STO.have.includes(b.dataset.sku))e.remove();else{const i=e.querySelector('i.fb');if(i){const p=SHOP2.packs.find(q=>q.sku===b.dataset.sku);if(p&&p.b){i.className='';i.textContent=p.b}else i.remove()}}});tb.insertAdjacentHTML('afterend',`<p class="stpr">${si('win')}<b>뽑기 없음</b>${si('win')}<b>대전은 돈으로 안 세져요</b></p>`+star());
    x.insertAdjacentHTML('beforeend',hist()+`<p class="m stlaw">미성년자는 보호자와 함께 결제해 주세요. 환불은 구글 플레이의 주문 내역에서 신청할 수 있어요. 문의할 때 산 기록의 번호를 알려 주세요.</p>`);}
   const nt=document.querySelector('#shopm .shopnote');if(nt)nt.innerHTML=(T==='c'?'카드는 원하는 타워를 골라서 사요. 뽑기는 없어요.':T==='f'?'':'할 일은 날마다 바뀌어요.')+` <button class="stmv">${si('send')} 기록 옮기기</button>`;const mv=nt&&nt.querySelector('.stmv');if(mv)mv.onclick=()=>STO.move()});return r};

 /* ---------- 기록 옮기기: 글자 코드(폰 바꿀 때·앱 지우기 전). 서버 없음 ---------- */
 const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},un=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const sum=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
 const pipe=async(u,C)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(C)).arrayBuffer());
 STO.code=async()=>{const j=JSON.stringify(SV),u=new TextEncoder().encode(j);let t='A',b=u;if(typeof CompressionStream!=='undefined'){b=await pipe(u,new CompressionStream('deflate'));t='B'}const c=b64(b);return`JJAK${t}.${c}.${sum(c)}`};
 STO.read=async txt=>{const m=/JJAK([AB])\.([\w-]+)\.([0-9a-z]+)/.exec(String(txt).replace(/\s+/g,''));if(!m||sum(m[2])!==m[3])return null;try{let u=un(m[2]);if(m[1]==='B')u=await pipe(u,new DecompressionStream('deflate'));const o=JSON.parse(new TextDecoder().decode(u));return o&&typeof o==='object'&&!Array.isArray(o)&&typeof o.coins==='number'&&isFinite(o.coins)?o:null}catch(e){return null}};
 const sumUp=o=>{const s=Object.values(o.stg||{}).reduce((a,v)=>a+(+v||0),0);return`${si('feather')} ${+o.coins||0} · ${si('star')} ${s} · ${si('trophy')} ${+o.wins||0}`};
 /* 덮어쓰기 전 지금 기록은 jjj_save_bak에 하나 남김. 두 기록의 구매 번호는 합쳐서 같은 구매가 두 번 지급되지 않게 */
 const cl=(v,d=0)=>d>8?null:typeof v==='string'?v.replace(/[<>"'`&]/g,'').slice(0,4000):Array.isArray(v)?v.map(x=>cl(x,d+1)):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k])=>k!=='__proto__').map(([k,x])=>[cl(k),cl(x,d+1)])):v;/* 남이 준 코드에 섞인 태그 글자 지우기 */
 STO.put=z=>{const o=cl(z);const old=localStorage.getItem(SAVE_KEY);if(old)localStorage.setItem('jjj_save_bak',old);const pt=[...new Set([...(SV.ptok||[]),...(Array.isArray(o.ptok)?o.ptok:[])])].slice(-200);const q=JSON.stringify({...o,ptok:pt});localStorage.setItem(SAVE_KEY,q);for(const k in SV)delete SV[k];Object.assign(SV,JSON.parse(q));return localStorage.getItem(SAVE_KEY)===q};
 STO.move=()=>{let e=$('stmv');if(e)e.remove();e=document.createElement('div');e.id='stmv';e.innerHTML=`<div role="dialog" aria-label="기록 옮기기"><button class="x30 stx" aria-label="닫기">✕</button><h2>기록 옮기기</h2><p>깃털·별·정찰새는 이 폰에만 저장돼요. 폰을 바꾸거나 앱을 지우기 전에 코드를 복사해 두세요.</p>
  <div class="stbx"><b>이 폰의 기록</b><span>${sumUp(SV)}</span><button id="stcp">${si('cards')} 코드 복사하기</button></div><div class="stbx"><b>다른 폰의 코드 넣기</b><textarea id="stin" rows="2" placeholder="JJAK…" autocomplete="off" spellcheck="false"></textarea><span id="stpv"></span><button id="stok" disabled>이 기록으로 바꾸기</button></div><small>코드는 다른 사람에게 주지 마세요. 내 기록이 그대로 들어 있어요.</small></div>`;document.body.append(e);
  const q=i=>e.querySelector(i),x=()=>e.remove();e.onclick=v=>{if(v.target===e)x()};q('.stx').onclick=x;
  q('#stcp').onclick=async()=>{const c=await STO.code(),b=q('#stcp');let ok=0;try{await navigator.clipboard.writeText(c);ok=1}catch(r){}SV.mvT=Date.now();sv();if(ok)b.innerHTML=`${si('win')} 복사했어요. 메모장에 붙여 두세요`;else{q('#stin').value=c;q('#stin').select();b.textContent='아래 칸의 글자를 길게 눌러 복사하세요'}};
  let o=null,n=0;q('#stin').oninput=async()=>{const k=++n,v=q('#stin').value,z=v.trim()?await STO.read(v):null;if(k!==n)return;o=z;q('#stok').disabled=!o;q('#stpv').innerHTML=!v.trim()?'':o?`찾은 기록 ${sumUp(o)}<em>지금 이 폰의 기록은 지워져요</em>`:'코드가 잘렸거나 달라요. 처음부터 끝까지 복사해 주세요'};
  let sure=0;q('#stok').onclick=()=>{if(!o)return;if(!sure){sure=1;q('#stok').textContent='지금 기록이 바뀌어요. 한 번 더 누르세요';return}let ok=false;try{ok=STO.put(o)}catch(r){}if(ok)location.reload();else q('#stpv').textContent='저장하지 못했어요. 저장 공간을 비우고 다시 해 주세요'}};
 safe(()=>{navigator.storage&&navigator.storage.persist&&!SV.prs&&(SV.wins>0||Object.keys(SV.stg||{}).length>2)&&navigator.storage.persist().then(r=>{if(r){SV.prs=1;sv()}})});
 window.addEventListener('load',()=>setTimeout(()=>{STO.look();safe(dot)},1800));
})();
