/* 🧹 v30.0 화면 통일(사용자 12-16 '메인 화면 다듬고 다른 화면도 통일, 이모티콘 같은 AI 느낌은 다 빼기'). 맨 마지막에 로드.
   ① 이모티콘 지우개: 화면 글자(DOM 텍스트)에서 그림 문자 이모티콘을 지움. 꼭 필요한 아이콘은 si('키') SVG로(js/stgicon.js).
      예외: class="emo-ok" 안쪽, 입력칸. 끄기 ?emo=1(옛 모습 보기)
   ② 메인 화면 모드 카드(스테이지·8인 대전·2인 대전·알 훔치기, v39.1부터 수상한 알·무한은 숨김) + 아래 메뉴 줄. 옛 버튼 #go·#modeb·#stgb는 지우지 않고 숨김(스크립트가 붙잡고 있음)
   ③ 상점: 깃털 팩(현금, 첫 구매 2배) + 숙련도 카드(깃털로 골라 사기, 오늘의 할인 3칸) + 하루 무료 선물. 확률형 뽑기 없음. 실제 결제는 SHOP_OPEN·플레이 콘솔 상품 등록 뒤 */
/* v30.1 (사용자 12-17 '없애기만 하면 어떡해'): 화살표(→←↑↓)는 글자라 그대로 두고, 뜻이 있는 이모티콘은 지우지 않고 제미나이가 그린 SVG 아이콘(EMAP → js/stgicon.js SI)으로 바꿈. 표에 없는 것만 지움 */
const EMOF={on:!/[?&]emo=1/.test(location.search),re:/(?:[\u{1F000}-\u{1FAFF}\u{1F1E6}-\u{1F1FF}\u2600-\u2604\u2607-\u2712\u2717-\u27BF\u2B00-\u2B1F\u2B22-\u2BFF\u2300-\u23FF\u2122\u2139\u3030\u303D\u3297\u3299]\uFE0F?(?:\u200D[\u{1F000}-\u{1FAFF}\u2600-\u27BF]\uFE0F?)*|[\uFE0F\u200D\u20E3])[ \u00A0]?/gu};
const EMAP={'⚡':'bolt','⛈':'bolt','🌩':'bolt','🪶':'feather','🧪':'lab','⚗':'lab','🧬':'lab','🔬':'lab','🤖':'robot','🔥':'fire','🥚':'egg','✨':'sparkle','💫':'sparkle','🌪':'wind','🌬':'wind','🎨':'paint','💥':'boom','🐣':'chick','🐥':'chick','💰':'money','🪙':'gold','🎯':'target','☠':'poison','💀':'skull','📢':'megaphone','📣':'megaphone','🗺':'map','🏗':'build','👀':'eye','👁':'eye','🔍':'eye','🔎':'eye','🦖':'dino','🦕':'dino','🛡':'shield','⏸':'pause','🎲':'dice','🌐':'globe','❄':'ice','🧊':'ice','🥶':'ice','❤':'heart','💖':'heart','💗':'heart','💔':'heartb','🧱':'nest','🏹':'tower','🏰':'tower','🦉':'owl','🐦':'bird','🦅':'bird','🦩':'bird','🦢':'bird','🕊':'bird','🦜':'bird','🦆':'bird','🐓':'bird','🐔':'bird','🦃':'bird','🦚':'bird','🦤':'bird','🐧':'bird','🚨':'siren','📖':'book','📘':'book','💎':'gem','⏳':'time','⏱':'time','⏰':'time','⌛':'time','⚠':'warn','📋':'clip','🔊':'sound','🔇':'mute','🏞':'plaza','🔌':'plug','🏴':'flag','🏁':'flag','🚩':'flag','💨':'fast','🔒':'lock','🔓':'unlock','🔮':'orb','👑':'crown','🚪':'back','☀':'sun','🌞':'sun','🔆':'sun','🎆':'firework','🎇':'firework','🔋':'battery','🌟':'star','⭐':'star','💡':'tip','🎉':'party','🥳':'party','🎊':'party','🌙':'moon','🏠':'home','📸':'camera','📹':'camera','🎥':'camera','🛒':'shop','🏆':'trophy','🥇':'medal','🥈':'medal','🥉':'medal','🏅':'medal','🎁':'gift','🃏':'card','🗑':'trash','🔭':'scope','🌀':'tornado','🎵':'music','🎶':'music','⚔':'swords','🥊':'swords','🗡':'swords','🔨':'hammer','🪓':'hammer','🛠':'build','🔧':'build','⬆':'up','📈':'up','▶':'play','⏩':'play','➕':'plus','❓':'help','ℹ':'info','⚙':'gear','✅':'check','❌':'close'};
function deEmo(s){return typeof s==='string'?s.replace(EMOF.re,''):s}
/* 이모티콘 → 아이콘 그림 HTML. 표에 있으면 si 아이콘, 없으면 지움. 표에 있는 게 하나도 없으면 null */
function emoKey(m){const c=[...m.replace(/[\uFE0F\u20E3 \u00A0]/g,'')];return EMAP[c[0]]}
function emoHtml(s){let hit=0,out='',i=0;const E=t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]);
 s.replace(EMOF.re,(m,o)=>{const k=emoKey(m);out+=E(s.slice(i,o));i=o+m.length;if(k&&typeof SI!=='undefined'&&SI[k]){hit=1;out+=si(k,'sie')+(/[ \u00A0]$/.test(m)?' ':'')}return m});return hit?out+E(s.slice(i)):null}
(function(){if(!EMOF.on)return;const T=/[\u{1F000}-\u{1FAFF}\u2300-\u23FF\u2600-\u2BFF\uFE0F\u2122\u2139]/u;
 const fix=n=>{if(n.nodeType===3){if(!T.test(n.data))return;const p=n.parentNode;if(p&&p.closest&&(p.closest('.emo-ok,#pemo,textarea,input,script,style')))return;
   if(p&&p.id==='lhic'&&typeof si==='function'){p.innerHTML=si('scope');return}
   if(p&&!/^(OPTION|SELECT|TITLE|text|tspan)$/i.test(p.nodeName)){const h=emoHtml(n.data);if(h!==null){const t=document.createElement('template');t.innerHTML=h;n.replaceWith(t.content);return}}
   const r=deEmo(n.data);if(r!==n.data)n.data=r;return}
  if(n.nodeType!==1||n.closest&&n.closest('.emo-ok,#pemo,script,style'))return;const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);const L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(fix);
  if(n.placeholder&&T.test(n.placeholder))n.placeholder=deEmo(n.placeholder)};
 try{fix(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')fix(m.target);else m.addedNodes.forEach(fix)}}).observe(document.body,{subtree:true,childList:true,characterData:true})}catch(e){console.error(e)}
 try{document.title=deEmo(document.title)}catch(e){}})();

/* ---------- 메인 화면 ---------- */
/* 🖼 모드 카드 그림: 사용자가 assets/ui/mode/{stage,vs8,egg,inf}.webp 를 넣으면 여기에 이름을 적기(없는 그림을 부르면 404 오류) */
const MODE_ART=['stage','vs8','duo','heist','egg','inf'].filter(k=>(k!=='duo'||!/[?&]lob=0/.test(location.search))&&(!(k==='egg'||k==='inf')||MODES.show[k]));/* ⚔ v34.1 duo.webp는 게임 3D 새로 만든 임시 그림(512x768). 사용자 그림이 오면 같은 이름으로 덮어쓰면 됨 *//* v30.1 사용자가 만든 그림 4장 */
function lobModes(){try{const H=SV.hero||{},ic=$('lhic');if(ic&&ic._id!==H.id){ic._id=H.id;ic.innerHTML=si('scope')}
 const sv=SV.stg||{},n=Object.entries(sv).reduce((a,[k,v])=>a+(k[0]==='H'?0:v),0),cur=typeof stgCur==='function'?stgCur(0):[0,0];
 const S1=$('mStgS');if(S1)S1.innerHTML=`${si('star')} ${n}/${STG_CH.length*STG_N*3}`;const B=$('mStgB');if(B)B.innerHTML=n?`${si('play')} ${cur[0]+1}-${cur[1]+1} 이어하기`:`${si('play')} 1-1 시작`;
 const vs=$('mVsS');if(vs)vs.textContent=`AI ${DIFF[diff].n.split(' ').pop()}`;
 const eg=$('mEgg'),es=$('mEggS');if(eg&&es&&MODES.soon&&MODES.soon.egg){eg.classList.add('lk','soon');es.innerHTML=`${si('time')} 준비 중`}else if(eg&&es){const o=modeOpen('egg'),d=eggSV();eg.classList.toggle('lk',!o);eg.classList.toggle('done',o&&d.g>=EGGD.cap);es.innerHTML=o?(d.g>=EGGD.cap?'오늘 보상 끝':`${si('feather')} 오늘 ${d.g}/${EGGD.cap}`):`${si('lock')} 1-5 깨면`}
 const inf=$('mInf'),is=$('mInfS');if(inf&&is){const o=modeOpen('inf'),sn=MODES.soon&&MODES.soon.inf;inf.classList.toggle('lk',!o);inf.classList.toggle('soon',!!sn);is.innerHTML=sn?`${si('time')} 준비 중`:o?(MODES.lab&&MODES.lab.inf?`${si('lab')} 실험 중${infSV().best?' · '+infSV().best:''}`:`최고 ${infSV().best}웨이브`):`${si('lock')} 1-5 깨면`}
 MODE_ART.forEach(k=>{const e=$({stage:'mStg',vs8:'mVs',duo:'mDuo',heist:'mHst',egg:'mEgg',inf:'mInf'}[k]);if(e&&!e._art){e._art=1;e.classList.add('art');e.style.backgroundImage=`linear-gradient(0deg,#000c,#0000 62%),url(assets/ui/mode/${k==='vs8'?'vs4':k}.webp)`}});const md=$('lmodes');if(md)md.style.display=MODES.on?'':'none';document.body.classList.toggle('lob30',MODES.on)}catch(e){console.error(e)}}
(function(){if(!MODES.on)return;const lb=document.querySelector('#title .lbot');if(!lb||$('lmodes'))return;
 lb.insertAdjacentHTML('afterbegin',`<div id="lmodes" class="lmodes">
  <button id="mStg" class="mc mstg"><span class="mci">${si('map')}</span><span class="mct"><b>스테이지</b><small id="mStgS"></small></span><em id="mStgB"></em></button>
  <div class="mrow"><button id="mVs" class="mc mvs"><span class="mci">${si('vs8')}</span><b>4인 대전</b><small id="mVsS"></small></button>
  <button id="mEgg" class="mc megg"><span class="mci">${si('egg')}</span><b>수상한 알</b><small id="mEggS"></small></button>
  <button id="mInf" class="mc minf"><span class="mci">${si('inf')}</span><b>무한의 새 떼</b><small id="mInfS"></small></button></div></div>`);
 ['mEgg','mInf'].forEach((i,j)=>$(i).classList.toggle('gone',!MODES.show[j?'inf':'egg']));
 $('mStg').onclick=()=>{try{sfx('click')}catch(e){}stgMenu()};$('mVs').onclick=()=>{try{sfx('click')}catch(e){}openMode()};
 $('mEgg').onclick=()=>{if(MODES.soon&&MODES.soon.egg)return stT0(`${si('time')} 수상한 알은 준비 중이에요. 조금만 기다려 주세요!`);if(!modeOpen('egg'))return stT0(`${si('lock')} 스테이지 1-5 보스를 깨면 열려요`);modeStart('egg')};
 $('mInf').onclick=()=>{try{sfx('click')}catch(e){}if(MODES.soon&&MODES.soon.inf)return stT0(`${si('time')} 무한의 새 떼는 준비 중이에요. 조금만 기다려 주세요!`);if(!modeOpen('inf'))return stT0(`${si('lock')} 스테이지 1-5 보스를 깨면 열려요`);modeStart('inf')};
 /* 8인 대전 창 안에 '시작' 버튼(옛 '플레이' 버튼 자리) */
 try{const t=document.querySelector('#modem .mhd');if(t)t.innerHTML=`${si('vs8')} 4인 대전`}catch(e){}const mb=document.querySelector('#modem .mbox');if(mb&&!$('mPlay')){const md=$('mode');const b=document.createElement('button');b.id='mPlay';b.className='lplay mok';b.innerHTML=`${si('play')} AI와 4인 대전 시작`;(md?md:mb).insertAdjacentElement('beforebegin',b);b.onclick=()=>{ovl('modem',0);tryStart()}}
 const _l=lobUI;lobUI=function(...a){const r=_l.apply(this,a);lobModes();return r};lobModes()})();
function stT0(h){const m=$('ltmsg');if(m){m.innerHTML=h;clearTimeout(stT0.t);stT0.t=setTimeout(()=>{m.innerHTML=''},2600)}}

/* ---------- 상점 ---------- */
/* 깃털 팩: 플레이 콘솔에 같은 상품 번호(소모성)로 등록해야 팔 수 있음. 가격 글자는 등록 전 임시(콘솔 가격이 있으면 그걸 보여 줌).
   첫 구매 2배(한 번만, SV.fb1). 숙련도 카드: 타워를 직접 골라 MSC.pk장 = 깃털 MSC.pkF, 오늘의 할인 3칸은 SHOP2.dk배(하루 한 번씩), 하루 무료 선물 깃털 SHOP2.free */
const SHOP2={free:1,dk:.6,packs:[{sku:'feather_30',f:30,p:'₩1,200',n:'깃털 한 줌'},{sku:'feather_110',f:110,p:'₩3,900',n:'깃털 꾸러미',b:'+10%'},{sku:'feather_300',f:300,p:'₩9,900',n:'깃털 상자',b:'+25%'}]};
(function(){try{SHOP2.packs.forEach(p=>{const o=SHOP_ITEMS.find(x=>x.sku===p.sku);if(o)Object.assign(o,{f:p.f,p:p.p,n:p.n});else SHOP_ITEMS.splice(SHOP_ITEMS.length-1,0,{sku:p.sku,f:p.f,p:p.p,n:p.n,d:''})})}catch(e){}
 const _g=shopGrant;shopGrant=function(tok,sku){const it=SHOP_ITEMS.find(x=>x.sku===sku);const g=_g(tok,sku);if(g&&g!=='make'&&it&&!SV.fb1){SV.fb1=1;SV.coins+=it.f;svSave();try{lobUI();renderTitle()}catch(e){}return g*2}return g}})();
function shopDay(){const t=new Date().toDateString();SV.shp=SV.shp||{};if(SV.shp.d!==t)SV.shp={d:t,fr:0,dl:{}};return SV.shp}
function shopDeals(){const ids=typeof mscIds==='function'?mscIds():[];if(!ids.length)return[];const d=new Date(),k=d.getFullYear()*400+d.getMonth()*31+d.getDate();let s=k*9301+49297;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};const a=ids.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,3)}/* 날짜로 정해지는 3칸(누구나 같은 날 같은 3개, 무작위 뽑기 아님) */
let SHOPT='f';

shopUI=function(){const box=$('shopl');if(!box)return;$('shopn').textContent=SV.coins;const sd=shopDay(),C=(typeof MSC!=='undefined'&&MSC.on&&typeof mscIds==='function');
 const hd=document.querySelector('#shopm .mhd');if(hd)hd.innerHTML=`${si('shop')} 상점`;
 const tb=`<div class="shtab"><button data-t="f" class="${SHOPT==='f'?'on':''}">${si('feather')} 깃털</button>${C?`<button data-t="c" class="${SHOPT==='c'?'on':''}">${si('cards')} 숙련도 카드</button>`:''}</div>`;
 let h='';
 if(SHOPT==='f'||!C){h+=`<div class="shfree"><span>${si('gift')}</span><div><b>오늘의 무료 선물</b><small>하루 한 번 ${si('feather')} ${SHOP2.free}</small></div><button id="shFr"${sd.fr?' disabled':''}>${sd.fr?'받음':'받기'}</button></div>`;
  if(SHOP_OPEN)h+=SHOP2.packs.map((p,i)=>`<div class="shpk"><span class="shpi">${si('feather','sib')}${i?si('feather','sib'):''}${i>1?si('feather','sib'):''}</span><div><b>${p.n}</b><em>${si('feather')} ${p.f}${!SV.fb1?` <i class="fb">첫 구매 2배 → ${p.f*2}</i>`:p.b?` <i>${p.b}</i>`:''}</em></div><button data-sku="${p.sku}" ${SHOP_OPEN&&DGS?'':'disabled'}>${SHOP_OPEN?(DGP[p.sku]||p.p):'준비 중'}</button></div>`).join('');
  const mk=null/* v30.3 영웅 제작권 판매 중단(사용자 12-19) */;if(mk)h+=`<details class="shmk"><summary>${si('scope')} 영웅 제작권</summary><p class="m">${deEmo(mk.d)} · <a href="hero_make.html" target="_blank">만드는 법 · 약관</a></p></details>`}
 else{const dl=shopDeals(),row=(id,deal)=>{const L=msLv(id),n=mscCnt(id),mx=L>=MS_MAX,pr=deal?Math.round(MSC.pkF*SHOP2.dk):MSC.pkF,used=deal&&sd.dl[id],img=typeof msShotT==='function'?msShotT(id):'';
   return `<div class="shcd${deal?' deal':''}"><span class="shci">${img?`<img src="${img}" alt="">`:si('tower')}</span><div><b>${TB[id].n}</b><small>Lv${L} · ${si('card')} ${mx?'최대':`${n}/${msNeed(L+1)}`}${deal?`<i class="sdk">-${Math.round((1-SHOP2.dk)*100)}%</i>`:''}</small></div><button data-id="${id}" data-d="${deal?1:0}"${mx||used||SV.coins<pr?' disabled':''}>${mx?'최대':used?'오늘 삼':`${si('cards')}${MSC.pk}장 ${si('feather')}${deal?`<s>${MSC.pkF}</s>`:''}${pr}`}</button></div>`};
  h+=`<p class="m shsub">${si('tip')} 원하는 타워 카드를 골라서 사요(뽑기 없음). 숙련도는 스테이지에서만 힘을 써요</p><div class="shh">${si('time')} 오늘의 할인 (${Math.round((1-SHOP2.dk)*100)}%, 하루 한 번씩)</div>`+dl.map(id=>row(id,1)).join('')+`<div class="shh">${si('tower')} 모든 타워</div>`+mscIds().map(id=>row(id,0)).join('')}
 box.innerHTML=tb+h;
 box.querySelectorAll('.shtab button').forEach(b=>b.onclick=()=>{SHOPT=b.dataset.t;shopUI()});
 const fr=$('shFr');if(fr)fr.onclick=()=>{const s=shopDay();if(s.fr)return;s.fr=1;SV.coins+=SHOP2.free;svSave();try{sfx('buy')}catch(e){}try{lobUI();renderTitle()}catch(e){}shopUI()};
 box.querySelectorAll('.shcd button').forEach(b=>b.onclick=()=>{const id=b.dataset.id,deal=b.dataset.d==='1',s=shopDay(),pr=deal?Math.round(MSC.pkF*SHOP2.dk):MSC.pkF;if(SV.coins<pr||msLv(id)>=MS_MAX||(deal&&s.dl[id]))return;SV.coins-=pr;if(deal)s.dl[id]=1;const q=mscAdd(id,MSC.pk);svSave();
  try{if(q.l1>q.l0)msSfx('ms_lvup');else sfx('buy')}catch(e){}$('shopmsg').innerHTML=`${si('cards')} ${TB[id].n} 카드 +${MSC.pk}${q.l1>q.l0?` · Lv${q.l1}!`:''}`;try{lobUI();renderTitle()}catch(e){}shopUI()});
 const nt=document.querySelector('#shopm .shopnote');if(nt)nt.textContent=SHOP_OPEN?'4인 대전은 돈으로 강해지지 않아요(숙련도는 혼자 하는 모드에서만 효과). 확률형 뽑기는 없어요. 구매한 깃털은 이 기기에 저장돼요(앱을 지우면 사라질 수 있어요).':'깃털은 스테이지에서 모으고, 숙련도 카드는 원하는 타워를 골라서 사요. 확률형 뽑기는 없어요.';
 const tp=document.querySelector('#shopm .mbox>p.m');if(tp&&!tp.classList.contains('shsub'))tp.innerHTML=`${si('feather')} 보유 <b id="shopn">${SV.coins}</b>`};

/* ---------- 🧹 v30.3 출시 정리(사용자 12-19 출시 점검 회의 docs/meetings/2026-12-19-출시점검회의.md) ---------- */
(function(){try{
 /* 개발용 실험실 난이도 숨김(?lab=1이면 보임) */
 if(!/[?&]lab=1/.test(location.search)){document.body.classList.add('nolab');try{if(SV.diff==='L'&&typeof setDiff==='function')setDiff('A')}catch(e){}}
 /* 설명·도감 머리줄: 다른 창처럼 노란 X */
 ['tipx','dexx'].forEach(i=>{const b=$(i);if(b){b.textContent='✕';b.classList.add('x30');b.setAttribute('aria-label','닫기')}});
 /* 설명: 처음 하는 사람용 3줄 + 8인 대전 규칙은 접기 + 개인정보처리방침 */
 const tb=document.querySelector('#tipm .tipb');if(tb){const cs=[...tb.querySelectorAll(':scope>.card')].filter(c=>/기본 설명|새 능력|깃털|타워 성격|모드/.test((c.querySelector('b')||{}).textContent||''));
  const q=document.createElement('div');q.className='card tipq';q.innerHTML=`<b>${si('tip')} 처음이라면 이것만</b><ol><li>메인에서 <b>스테이지</b>를 눌러 1-1부터 시작해요. 새가 길을 따라 걸어와요.</li><li>빈 칸을 눌러 타워를 지어요. 벽으로 길을 길게 만들수록 타워가 오래 때려요.</li><li>웨이브를 막으면 카드 1장을 골라요. 별을 모으면 깃털을 받아 연구소와 숙련도에 써요.</li></ol><small class="m">4인 대전은 AI 3명과 새를 주고받는 대결이에요. 규칙은 위의 '대전 규칙' 탭에 있어요.</small>`;
  if(cs.length){const d=document.createElement('details');d.className='card tipdet';d.innerHTML='<summary><b>4인 대전 자세한 규칙</b> <small class="m">(눌러서 펼치기)</small></summary>';cs[0].before(d);cs.forEach(c=>d.append(c));d.before(q)}else tb.prepend(q);
  const pv=document.createElement('p');pv.className='tippv';pv.innerHTML='<a href="privacy.html" target="_blank" rel="noopener">개인정보처리방침</a>';tb.append(pv);
  /* 📑 v31.11 설명 화면 탭(제미나이+Claude 회의): 줄글 한 장 → 처음·모드·규칙·소식 */
  const G=[['처음','tip',[]],['모드','map',[]],['대전 규칙','cup',[]],['소식','time',[]]];let g=0;[...tb.children].forEach(e=>{if(e===pv)return;const t=e.textContent;if(e.tagName==='H3')g=/모드/.test(t)?1:/규칙/.test(t)?2:3;const k=e.classList.contains('tipdet')?2:e.tagName==='H3'||g?g:0;G[k][2].push(e)});
  const bar=document.createElement('div');bar.className='tiptab';const go=k=>{G.forEach(([,,L],i)=>L.forEach(e=>e.classList.toggle('tiph',i!==k)));[...bar.children].forEach((b,i)=>b.classList.toggle('on',i===k));tb.scrollTop=0};
  G.forEach(([n,,],i)=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>{try{sfx('click')}catch(e){}go(i)};bar.append(b)});tb.prepend(bar);const rs=tb.querySelector('.tutrs');if(rs)tb.insertBefore(rs,pv);go(0)}
}catch(e){console.error(e)}})();
