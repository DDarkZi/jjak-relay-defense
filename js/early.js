/* 🚩 2인 대전 초반 작전 새 2종(사용자 12-24 '초반 전략에 특별함이 있는 새가 필요해', 회의 docs/meetings/2026-12-24-초반전략새.md). new24.js 다음에 로드. 2인 대전에만 나옴(끄기 ?early=0)
   - e_guide 길잡이 꿀잡이새: 들어오고 g.wait초 뒤 깃발을 듦. 판의 g.lim까지 내려가는 동안, 내가 새로 보내는 g.max G 이하 새 g.n마리가 입구가 아니라 이 새 옆에서 나타남 → 깃발 새부터 잡아야 함.
   - e_flop 엄살왕 들꿩: 처음 보는 타워에 맞을 때마다 드러눕고 보낸 사람이 치료비 f.g G를 받음. 타워 하나당 한 판에 한 번(t.efp), 한 마리에 f.n번까지 → 타워를 많이 지은 상대에게 좋고, 적은 상대엔 손해.
   - 치료비는 새로 생기는 돈(상대 돈은 안 줄어듦). 계산은 방장만, 손님은 스냅샷 er(깃발 남은 수·치료비 낸 타워).
   ⚠️ U 맨 끝에 붙임(온라인 번호). index.html과 server/server.js 목록에서 new24.js 바로 뒤 순서를 지킬 것. */
const EARLY={on:!/[?&]early=0/.test(typeof location!=='undefined'?location.search:''),
 g:{wait:3,lim:.85,max:300,n:4,dm:0,st:.07,mx:10,fl:30},f:{g:20,n:4,lie:.55},
 ai:{N:.25,M:.5,H:.75,X:.9,Z:1,A:1},ids:['e_guide','e_flop'],st:null};
(function(){if(typeof U==='undefined')return;const F=EARLY;
 const N=[
  {id:'e_guide',n:'길잡이 꿀잡이새',c:160,hp:1000,sp:1.2,t:'G',dm:1,inc:9,tip:'다음 새들이 이 새 옆에서 나와요',gd:1,ic:'🚩',col:0xb08d57,talk:['깃발 보고 따라오세요!','이쪽이 꿀이에요!','한 줄로 서세요~'],x:'깃발 길잡이: 들어오고 3초 뒤부터, 다음에 보내는 300G 이하 새 4마리가 입구가 아니라 이 새 옆에서 나타나요 · 따라온 새가 뚫으면 상대 인컴의 7%를 훔쳐 와요(한 번에 최대 10) · 출구 바로 앞에선 안 돼요 · 깃발 새가 먼저 쓰러지면 끝',fl:'진짜 꿀잡이새도 꿀 있는 곳까지 길을 안내해요'},
  {id:'e_flop',n:'엄살왕 들꿩',c:120,hp:440,sp:1.3,t:'G',dm:1,inc:5,tip:'타워에 맞으면 치료비를 받아요',fp:1,ic:'🩹',col:0x9a7b5f,talk:['아이고 나 죽네!','목격자 있어요!','여기 부러졌어요…'],x:'치료비: 처음 보는 타워에 맞을 때마다 드러눕고 나에게 20G가 들어와요(한 마리에 4번까지) · 타워 하나당 한 판에 한 번뿐 · 타워가 많은 상대에게 보내요',fl:'진짜 들꿩 엄마도 다친 척으로 적을 속여요'}];
 N.forEach(u=>{u.hidden=1;u.early=1;try{u.el=document.createElement('button');u.el.classList.add('tr-'+tierOf(u.c));u.el.innerHTML=`<i>${u.ic}</i><span>${u.n}</span><u>${u.c}G</u><s>+${u.inc}</s><b class="stk"></b>`;u.el.style.display='none';u.el.onclick=()=>{if(u.el._lp){u.el._lp=0;return}send(u);ui()};if(typeof lpBind==='function')lpBind(u.el,()=>{if(!(S&&S.egw))infoTip(u)},()=>{/* 알 훔치기 판에선 다른 새처럼 길게 누르면 연속 보내기 */if(!S||!S.egw||over)return false;const g=S.pl[0].gold;send(u);ui();if(S.pl[0].gold>=g)return false;haptic(6);return true});const nx=(UB[u.c<140?'turkey':'rooster']||{}).el;if(nx&&nx.before)nx.before(u.el);else $('shU').append(u.el)}catch(e){}UB[u.id]=u;try{NM[u.id]=[u.n,u.fl,u.n]}catch(e){}});
 U.push(...N);try{Object.assign(DXK,{e_guide:'D',e_flop:'D'});Object.assign(DXTH,{e_guide:'meadow',e_flop:'meadow'})}catch(e){}
 const on=()=>!!(F.on&&S&&S.duo),stat=(k,n)=>{const o=S.er||(S.er={});o[k]=(o[k]||0)+(n||1)},V=p=>p.id===view&&!S.sim;
 /* 2인일 때만 상점에 보임: duoInc(on)이 start 앞에서 끄고 duoInit에서 켬 */
 {const _i=duoInc;duoInc=function(o){const r=_i.apply(this,arguments);const v=o&&F.on;N.forEach(u=>{u.hidden=v?0:1;try{u.el.style.display=v?'':'none'}catch(e){}});return r}}
 const far=(u)=>u.y/BH;
 const ready=(g,b)=>g.hp>0&&((g.gdN??F.g.n)>0||(b&&g.gdL>0&&g.gdB===b))&&S.t-g.t0>=F.g.wait&&far(g)<=F.g.lim&&!(g.bur>0);
 F.guide=(p,o,s)=>{let b=null;for(const u of p.units)if(u.bp.gd&&u.owner===o&&ready(u,s)&&(!b||u.y>b.y))b=u;return b};
 {const _s=spawn;spawn=function(t,b,owner,hp,ex){const u=_s.apply(this,arguments);
  if(!u||ex||owner===t.id||!on()||b.gd||b.flock||b.c>F.g.max)return u;const g=F.guide(t,owner,b);if(!g)return u;
  /* 무리 새(cntOf 마리)는 묶음 전체가 한 번 */if(!(g.gdL>0&&g.gdB===b)){g.gdN=(g.gdN??F.g.n)-1;g.gdL=typeof cntOf==='function'?cntOf(b):1;g.gdB=b}g.gdL--;
  const a=(g.gdA=(g.gdA||0)+1)*2.4,k=.16;u.x=Math.max(.1,g.x+Math.cos(a)*k);u.y=g.y+Math.sin(a)*k;if(b.t==='G'){const c=nearCell(g.x,g.y);u.path=bfs(t.grid,c.x,c.y)||u.path;u.pi=0}u.gdF=S.t;stat('gd'+owner);
  if(V(t))try{popTxt(g,'여기요!','hn');artFx('smoke',{x:u.x,y:BH-u.y,r:.4,col:0xfff1c2})}catch(e){}return u}}
 /* 상점 사진: 숨은 새는 사진 줄에 없으니 2인이 켜질 때 넣음 */
 {const _u=ui;ui=function(){const r=_u.apply(this,arguments);try{if(on()&&!S.sim&&typeof SHQd!=='undefined'&&SHQd)N.forEach(u=>{if(!u._q){u._q=1;SHQ.unshift('u_'+u.id)}})}catch(e){}return r}}
 /* 치료비: game.js step이 쏘는 타워를 TWN에 적어 둠(독·전깃줄은 빼고) */
 {const _d=dmgU;dmgU=function(u,d,z,k){const r=_d.apply(this,arguments);if(u&&u.bp&&u.bp.fp&&k===undefined&&TWN&&on()&&(u.fpN||0)<F.f.n){const t=TWN.t,p=TWN.p,o=S.pl[u.owner];if(o&&o.alive&&o.id!==p.id&&!t.efp){t.efp=1;u.fpN=(u.fpN||0)+1;o.gold+=F.f.g;o.earn=(o.earn||0)+F.f.g;u.fpL=S.t+F.f.lie;stat('fp',F.f.g);if(V(p))try{popTxt(u,'아이고! +'+F.f.g+'G','hn')}catch(e){}if(o.id===0&&!S.sim)F.sum=(F.sum||0)+F.f.g}}return r}}
 /* 꿀 도둑: 깃발을 따라온 새가 뚫으면 상대 인컴의 g.st(한 번에 최대 g.mx)를 훔침 — 욕심쟁이일수록 많이 잃음(상대 인컴은 처음 값 g.fl 아래로는 안 내려감). 왜: 초반에 타워를 덜 짓고 인컴만 올리는 쪽이 거의 다 이겼고(시뮬 40판 중 34~39판), 목숨을 더 깎는 것으로는 벌이 안 됐음 */
 {const _e=escape;escape=function(p,u){if(on()&&u.gdF!==undefined&&p.alive&&u.owner!==p.id&&!u.gdX){u.gdX=1;const o=S.pl[u.owner],n=Math.min(F.g.mx,Math.round(p.income*F.g.st),Math.max(0,p.income-F.g.fl));if(F.g.dm)p.life=Math.max(0,p.life-F.g.dm);if(n&&o&&o.alive){p.income-=n;o.income+=n;stat('ho'+u.owner,n);if(V(p))try{popTxt(u,'꿀 +'+n,'hn')}catch(e){}if(!S.sim){if(o.id===0)F.hg=(F.hg||0)+n;else if(p.id===0)F.hl=(F.hl||0)+n}}stat('gx'+u.owner)}return _e.apply(this,arguments)}}
 /* 드러누운 동안 멈춤 */
 {const _t=tornTick;tornTick=function(p,dt){const r=_t.apply(this,arguments);if(on())for(const u of p.units)if(u.bp.fp){const lie=u.fpL>S.t&&u.hp>0;if(lie&&u._fs===undefined){u._fs=u.spm||1;u.spm=1e-4}else if(!lie&&u._fs!==undefined){u.spm=u._fs;u._fs=undefined}}return r}}
 /* 치료비 알림: 내 새가 받은 돈을 2초에 한 번 모아서 */
 {const _s=step;step=function(dt){const r=_s.apply(this,arguments);if(F.sum&&S&&!S.sim&&S.t-(F.sT||-9)>2){F.sT=S.t;toast(`엄살왕 치료비 +${F.sum}G`);F.sum=0}if((F.hg||F.hl)&&S&&!S.sim&&S.t-(F.sT||-9)>2){F.sT=S.t;toast(F.hg?`길잡이가 상대 꿀을 훔쳤어요 · 인컴 +${F.hg}`:`꿀을 빼앗겼어요 · 인컴 -${F.hl}`);if(F.hg)F.hg=0;else F.hl=0}return r};const _b=start;start=function(){F.sum=F.hg=F.hl=0;F.sT=-9;return _b.apply(this,arguments)}}
 /* 컴퓨터: 상대 타워가 적으면 길잡이로 몰아 보내기, 치료비 안 낸 타워가 많으면 엄살왕. 돈은 사람과 같음 */
 F.tw=(q)=>{let n=0,f=0;q.grid.forEach(r=>r.forEach(t=>{if(t&&t.bp&&t.bp.d&&!t.bp.pylon){n++;if(!t.efp)f++}}));return[n,f]};
 function aiEarly(p){if(!p.cfg||S.t<12||S.t>200||p.life<25)return 0;const q=S.pl[nextAlive(p.id)];if(!q)return 0;if(S.t<(p.erT||0))return 0;p.erT=S.t+1;
  const mine=q.units.filter(u=>u.owner===p.id),g=F.guide(q,p.id),G0=UB.e_guide,P0=UB.e_flop,[n,f]=F.tw(q);
  if(g&&far(g)>.22){let k=0;while(k<g.gdN||k===0){const L=['duck','goose','rooster','turkey','chick'].map(i=>UB[i]).filter(b=>ucost(p,b)<=p.gold);if(!L.length||(g.gdN??F.g.n)<=0||k>=F.g.n||!buyOne(p,L[0]))break;k++}if(k)return 1}
  if(p.erGo==null)p.erGo=Math.random()<(F.ai[diff]??.6)?1:0;if(!p.erGo)return 0;const hurt=p.units.some(u=>u.owner!==p.id&&u.y>BH*.55);if(hurt)return 0;
  if(mine.some(u=>u.bp.gd))return g||p.gold<900?1:0;/* 깃발이 걷는 동안 돈 모으기 */
  if(f>=3&&p.gold>=ucost(p,P0)&&!mine.some(u=>u.bp.fp))return buyOne(p,P0)?1:0;
  if(n<=2+S.t/45&&S.t-(p.erG||-99)>45&&p.gold>=ucost(p,G0)+240&&buyOne(p,G0)){p.erG=S.t;return 1}return 0}
 {const _a=aiTick;aiTick=function(p){if(on()&&!F.noAI)try{if(aiEarly(p))return}catch(e){console.error(e)}return _a.apply(this,arguments)}}
 /* 손님 화면: 깃발 남은 수·드러눕기·치료비 낸 타워 */
 F.net=vb=>{const p=S.pl[vb],G=[],L=[],C=[];for(const u of p.units){if(u.bp.gd)G.push([u.id,ready(u)?u.gdN??F.g.n:0]);if(u.bp.fp&&u.fpL>S.t)L.push(u.id)}p.grid.forEach((r,y)=>r.forEach((t,x)=>{if(t&&t.efp)C.push(y*COLS+x)}));return G.length||L.length||C.length?[G,L,C]:null};
 F.got=(d,p)=>{const m=new Map(p.units.map(u=>[u.id,u]));(d[0]||[]).forEach(([i,n])=>{const u=m.get(i);if(u)u.gdS=n});for(const u of p.units)if(u.bp.fp)u.fpL=(d[1]||[]).includes(u.id)?S.t+.3:0;const C=new Set(d[2]||[]);p.grid.forEach((r,y)=>r.forEach((t,x)=>{if(t)t.efp=C.has(y*COLS+x)?1:0}))};
 F.left=u=>u.gdS!==undefined?u.gdS:ready(u)?u.gdN??F.g.n:0;
})();
/* ---------- 그림(NB.D 방식) ---------- */
(function(){if(typeof NB==='undefined'||!NB.D)return;const{PI,INK,W0,G,E,H,C,K,B,T,L,X,SH,eyeG}=NB,GO=0xfacc15,RD=0xe11d48,F=EARLY;
 const hex=r=>[0,1,2,3,4,5].map(i=>[Math.cos(i*PI/3+PI/6)*r,Math.sin(i*PI/3+PI/6)*r]);
 const PG=(h,x,y,z,rz,rx)=>G(h,x,y,z,rx==null?1.28:rx,0,rz||0);
 Object.assign(NB.D,{
  /* 여행사 가이드: 얼굴만 한 세모 깃발을 번쩍 든 꿀잡이새. 깃발 아래 꿀방울 = 남은 횟수 */
  e_guide:[{hr:.285,r:.32,c:0xb58a5a,be:0xfff1d6,hc:0xc79a66,bk:'cone',bc:0xf97316,er:.115,ex:.125,ck:0xfda4af,ft:0xf97316,tl:'fork',tc:0x7c5a3a,wc:0x8a6238},(h,hd,k)=>{const z=k.z0;
   [-1,1].forEach(q=>B(eyeG(hd,k,q*.125,.175,1.03),0x7c4a1e,0,0,0,.11,.03,.028,{r:[0,q*-.25,0],o:0}));
   /* 햇빛 가리개 */T(hd,0x16a34a,0,.03,.18,.215,.035,{o:.018});const v=G(hd,0,-.17,.225,-.75);E(v,0x22c55e,0,-.05,0,.19,.1,.025,{o:.02});
   /* 든 팔과 깃대 */L(h,0x8a6238,[[.2,-.04,z+.08],[.31,-.1,z+.18],[.35,-.13,z+.31]],.07,{o:.022});const g=PG(h,.35,-.13,z+.33,-.06);g.scale.setScalar(.86);C(g,0x8b5a2b,0,.24,0,.026,.026,.98,{f:1,o:.016});E(g,GO,0,.76,0,.05,.05,.05,{o:.016});
   X(g,0xf59e0b,.02,.2,-.02,[[0,.5],[.36,.48,.66,.25],[.36,.04,0,0]],.045,{o:.03});X(g,W0,.02,.2,.028,[[.07,.41],[.3,.385,.48,.25],[.3,.12,.07,.09]],.012,{o:0});
   /* 벌집 무늬 */[[.2,.46],[.33,.46],[.265,.35]].forEach(a=>C(g,0xd97706,a[0],a[1]-.0,.046,.058,.058,.012,{o:0}));
   E(h,0xc79a66,.35,-.17,z+.33,.085,.07,.085,{o:.02});
   for(let i=0;i<4;i++)k.sep('hon'+i,q=>{const d=G(q,-.42-(i%2)*.15,-.16,z+.36-i*.09,1.28);X(d,0xf59e0b,0,0,0,hex(.1),.05,{o:.022});X(d,0xfde047,0,0,.052,hex(.062),.006,{o:0})})}],
  /* 엄살왕: 머리에 붕대와 반창고, 겨드랑이에 목발, 눈물 찔끔 */
  e_flop:[{c:0x9a6b45,be:0xf3dfc4,hc:0xa97850,bk:'cone',bc:0x44403c,ey:'0',ft:0xd6b48a,tl:'fan',tc:0x6b4423,t2:0xb98a5e,t3:0x3f2a18},(h,hd,k)=>{const z=k.z0;
   /* 질끈 감은 눈 하나, 슬쩍 뜬 눈 하나(눈치 보는 중) */const a=eyeG(hd,k,-.115,.02);[-1,1].forEach(s=>B(a,INK,.0,-.02,s*.03,.13,.03,.032,{r:[0,s*.5,0],o:0}));const b=eyeG(hd,k,.115,.02);C(b,INK,0,-.004,0,.108,.108,.01,{f:1,o:0});E(b,W0,0,-.008,0,.092,.03,.092,{o:0,n:14});E(b,INK,-.03,-.03,-.012,.048,.02,.055,{o:0});E(b,W0,-.012,-.048,.014,.016,.008,.016,{o:0});H(b,0x7c5233,0,-.006,.03,.1,.056,.072,{o:.01});
   [-1,1].forEach(q=>E(eyeG(hd,k,q*.19,-.09),0xfb923c,0,0,0,.05,.016,.034,{o:0}));X(eyeG(hd,k,-.2,-.05,1.05),0x38bdf8,0,-.02,-.02,SH.drop(.07),.03,{f:1,o:.016});
   /* 붕대: 이마 위로 얇게 비스듬히 + 분홍 반창고(빨간 십자는 '치료해 주는 새'로 오해해서 뺌) */const w=G(hd,0,.02,.14,-.12,.24,0);T(w,W0,0,0,.02,.2,.042,{o:.02});T(w,0xe2e8f0,0,.01,.075,.168,.036,{o:.016});E(w,0xa97850,0,.01,.09,.15,.15,.08,{o:0});const c=G(w,-.1,-.225,.03,0,0,-.4);B(c,0xfda4af,0,0,0,.15,.024,.055,{r:[0,.5,0],o:.012});B(c,W0,0,-.008,0,.05,.024,.056,{r:[0,.5,0],o:0});
   [-1,1].forEach(q=>E(w,W0,.24,.02+q*.03,.06+q*.055,.075,.03,.045,{r:[0,q*.6,0],o:.018}));
   /* 목발 */const g=PG(h,-.42,-.08,z-.02,.14);[-1,1].forEach(q=>L(g,0xc98a48,[[q*.1,.42,0],[q*.085,.05,0],[0,-.32,0]],.026,{o:.02}));B(g,0xf472b6,0,.44,0,.3,.09,.09,{o:.024});B(g,0xc98a48,0,.14,0,.2,.05,.05,{o:.016});E(g,INK,0,-.34,0,.045,.045,.045,{o:.01});E(h,0xa97850,-.4,-.13,z+.1,.08,.07,.08,{o:.02});
   /* 팔걸이 */const s=PG(h,.13,-.29,z+.05,.1,1.35);X(s,0x7dd3fc,0,0,0,[[-.2,.13],[.17,.15],[.2,-.03],[.14,-.13,0,-.13],[-.14,-.1,-.2,.13]],.05,{o:.022});E(h,W0,.27,-.27,z+.1,.075,.07,.075,{o:.018})}]});
 /* 치료비 낸 타워 표시(반창고): 상대 판을 볼 때는 늘, 내 판에선 방금 낸 것만 */
 let MP=null;const mat=()=>{if(MP)return MP;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.translate(32,32);x.rotate(-.7);const r=(a,b,q)=>{x.beginPath();x.moveTo(-a+q,-b);x.arcTo(a,-b,a,b,q);x.arcTo(a,b,-a,b,q);x.arcTo(-a,b,-a,-b,q);x.arcTo(-a,-b,a,-b,q);x.closePath()};r(27,12,11);x.fillStyle='#fda4af';x.fill();x.lineWidth=5;x.strokeStyle='#1a1626';x.stroke();x.fillStyle='#fff1f2';x.fillRect(-9,-9,18,18);return MP=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false,transparent:true})};
 {const _x=syncExtras;syncExtras=function(p,dt){const r=_x.apply(this,arguments);if(!S||!S.duo)return r;try{
  for(const u of p.units){const b=u.bp;if(!b.gd&&!b.fp)continue;const m=um.get(u.id);if(!m)continue;
   if(b.gd){const n=F.left(u);if(m._hon!==n){m._hon=n;for(let i=0;i<4;i++){const q=m.getObjectByName('hon'+i);if(q)q.visible=i<n}}}
   else{const on=u.fpL>S.t;if(on){m._fp=1;m.rotation.z=1.25+Math.sin(S.t*26)*.1}else if(m._fp){m._fp=0;m.rotation.z=0}}}
  p.grid.forEach((row,y)=>row.forEach((t,x)=>{if(!t)return;const m=tm.get(y*16+x);if(!m)return;if(t.efp&&m._ef===undefined)m._ef=S.t;const v=!!t.efp&&(p.id!==0||S.t-m._ef<4);let q=m._efs;if(v&&!q){q=m._efs=new THREE.Sprite(mat());q.renderOrder=28;m.add(q)}if(q){q.visible=v;if(v){const k=1/m.scale.y;q.scale.set(.3*k,.3*k,1);q.position.set(.3*k,-.2*k,.95*k)}}}))}catch(e){if(!F.err){F.err=1;console.error('early',e)}}return r}}
})();
