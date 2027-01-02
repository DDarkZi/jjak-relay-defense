/* 🆕 v34.4 신작: 새 3종 + 타워 2종(회의록 docs/meetings/2026-12-24-밤샘_신작.md). duo.js 다음에 로드.
   지금까지 없던 '행동'만: 숫자만 다른 새·타워는 넣지 않음.
   새(모두 hidden, U 맨 끝) — 능력은 n24Tick(tornTick 뒤, 판마다 한 번)
     n_oxp  무임승차 등쪼기새 hop : 큰 땅 새 머리에 올라타 같이 감(u.rd=태운 새, u.bur=1이라 표적이 안 됨). 태운 새는 조금 느려지고, 쓰러지면 엉덩방아를 찧고 다른 새로 갈아탐
     n_spoon 맛집 웨이팅 저어새 que: 가장 비싼 타워를 맛집으로 알고 줄을 섬. 뒤따르는 땅 새도 한 줄로 서고, 손님 받느라 그 타워는 멈춤. d초 뒤 '입장!' 하며 우르르. 저어새를 먼저 잡으면 줄이 흩어지고 타워도 바로 다시 일함
     n_cuck  무단전입 뻐꾸기 cuk : 벽 둥지에 몰래 알을 낳음(t.n24e). 7초 안에 그 둥지를 철거하지 않으면 거기서 새끼(n_cuckb)가 걸어 나옴
   타워(T에는 안 넣음 → AI·도감 목록·숙련도 표에 빈칸이 안 생김, 단추는 여기서 따로 만듦) — 공격은 spTower를 감쌈
     n_slip 엄마 슬리퍼 둥지: 슬리퍼가 곧게 날아갔다 돌아옴(가는 길·오는 길 두 번 맞음)
     n_claw 인형뽑기 둥지: 맨 앞 새를 집어 온 길로 되돌려 놓음. 세 번째마다 놓침(대신 떨어져서 더 아픔), 무거운 새는 못 듦
   나오는 곳: 새는 스테이지 정해진 챕터(N24.CH)에서 한 판에 2번쯤, 타워는 스테이지에서 챕터마다 번갈아 하나·무한에선 둘 다. 8인·2인 대전엔 없음.
   끄기 ?n24=0 · 8인 대전 시험 ?n24=vs(사람만 타워, 새는 전송 목록에). U에는 늘 넣어 온라인 새 번호를 똑같이 지킴 */
const N24=(()=>{const q=typeof location!=='undefined'?location.search:'';return{on:!/[?&]n24=0/.test(q),vs:/[?&]n24=vs/.test(q),
 CH:{1:['n_spoon'],7:['n_spoon'],12:['n_spoon'],3:['n_oxp'],9:['n_oxp'],13:['n_oxp'],0:['n_cuck'],4:['n_cuck'],10:['n_cuck']},
 B:['n_oxp','n_spoon','n_cuck'],TW:['n_slip','n_claw'],T:{}}})();
(function(){
 const PI2=Math.PI*2,V=p=>p.id===view&&!S.sim,say=(u,t)=>{try{popTxt(u,t,'hn')}catch(e){}},stat=k=>{const o=S.n24||(S.n24={});o[k]=(o[k]||0)+1};
 /* ---------- 새 ---------- */
 const N=[
  {id:'n_oxp',n:'무임승차 등쪼기새',c:240,hp:260,sp:1.55,t:'G',dm:1,inc:12,tip:'큰 새 머리에 올라타요',hop:{R:1.15,sl:.12},ic:'🚌',col:0x8a6242,talk:['저 앞까지만 태워 주세요~','기사님, 여기요!','내릴게요… 아, 아직요!'],x:'무임승차: 큰 땅 새 머리에 올라타 같이 가요(타는 동안 안 맞음) · 태운 새는 조금 느려져요 · 태운 새가 쓰러지면 엉덩방아를 찧고 다른 새로 갈아타요',fl:'진짜 소등쪼기새도 소 등에 타고 다녀요. 차비는… 등 긁어 드릴게요.'},
  {id:'n_spoon',n:'맛집 웨이팅 저어새',c:700,hp:950,sp:1.05,t:'G',dm:2,inc:36,tip:'비싼 타워 앞에 줄을 서요',que:{R:1.9,d:3.4,ev:7,q:1.7,n:6,go:.8,gd:2.4},ic:'🥄',col:0xf1f5f9,talk:['여기가 그 맛집이야?','한 시간쯤은 기다리지!','사진부터 찍고 먹자'],x:'줄 서기: 가장 비싼 타워를 맛집으로 알고 줄을 서요 · 뒤따르는 땅 새도 같이 줄을 서고, 그 타워는 손님 받느라 멈춰요 · 3.4초 뒤 입장! 하며 우르르 달려요 · 저어새를 먼저 잡으면 줄이 흩어져요',fl:'부리가 숟가락이라 숟가락은 안 챙겨도 돼요. 대기 번호는 7번.'},
  {id:'n_cuck',n:'무단전입 뻐꾸기',c:480,hp:480,sp:1.35,t:'A',dm:1,inc:24,tip:'둥지에 알을 숨겨요',cuk:{R:1.25,n:2,ev:2.6,h:7,k:.55},ic:'📦',col:0x7b8794,talk:['집 보러 왔어요~','여기 햇볕 잘 드네?','우리 애 좀 부탁해요!'],x:'무단전입: 벽 둥지에 몰래 알을 낳고 가요(2개까지) · 7초 안에 그 둥지를 철거하지 않으면 거기서 새끼 뻐꾸기가 걸어 나와요',fl:'진짜 뻐꾸기도 남의 둥지에 알을 낳아요. 전입신고는 안 했어요.'},
  {id:'n_cuckb',n:'새끼 뻐꾸기',c:120,hp:260,sp:1.25,t:'G',dm:1,inc:0,kid:1,ic:'🐣',col:0x9aa5b1,x:'내 둥지에서 깨어난 뻐꾸기 새끼',fl:'밥 줘요! 여기 우리 집이잖아요!'}];
 N.forEach(u=>{u.hidden=N24.vs&&!u.kid?0:1;u.n24=1;try{u.el=document.createElement('button');u.el.classList.add('tr-'+tierOf(u.c));u.el.innerHTML=`<i>${u.ic}</i><span>${u.n}</span><u>${u.c}G</u><s>+${u.inc}</s><b class="stk"></b>`;u.el.style.display='none';u.el.onclick=()=>{send(u);ui()};if(!u.hidden)$('shU').append(u.el)}catch(e){}UB[u.id]=u;try{NM[u.id]=[u.n,u.fl,u.n]}catch(e){}});
 U.push(...N);try{Object.assign(DXK,{n_oxp:'D',n_spoon:'C',n_cuck:'R',n_cuckb:'N'});Object.assign(DXTH,{n_oxp:'meadow',n_spoon:'water',n_cuck:'sky',n_cuckb:'meadow'})}catch(e){}
 /* 입구까지 거슬러 가는 길(지금 칸부터) */
 function upR(p,x,y){const c=nearCell(x,y),q=[[c.x,c.y]],par={},k=(a,b)=>a+','+b,seen=new Set([k(c.x,c.y)]);for(let i=0;i<q.length;i++){const[a,b]=q[i];if(NEST?NEST.ent.some((e,j)=>j<NEST.on&&e[0]===a&&e[1]===b):b===0){const o=[];let z=q[i];while(z){o.unshift(z);z=par[k(z[0],z[1])]}return o}
   for(const[dx,dy]of NBR[b&1]){const nx=a+dx,ny=b+dy,s=k(nx,ny);if(nx<0||nx>=COLS||ny<0||ny>=ROWS||seen.has(s)||(NEST&&!NEST.m[ny][nx])||p.grid[ny][nx])continue;seen.add(s);par[s]=[a,b];q.push([nx,ny])}}return[[c.x,c.y]]}
 function rePath(p,u){if(u.bp.t!=='G')return;const c=nearCell(u.x,u.y);u.path=bfs(p.grid,c.x,c.y)||u.path;u.pi=0}
 const hold=u=>{if(u._sp0===undefined){u._sp0=u.spm||1;u.spm=1e-4}},free=u=>{if(u._sp0!==undefined){u.spm=u._sp0;u._sp0=undefined}};
 const stuck=u=>u.stun>0||u.fl>0||u.cnf>0||u.jt>0;
 /* 🚌 무임승차 */
 function hopT(p,u,b,has){const h=u.rd;
  if(h){if(h.hp>0&&has.has(h)){u.x=h.x;u.y=h.y;u.bur=1;u.pois=u.ps=u.bn=u.slow=0;if(!(h.hsU>S.t&&h.hsP>0)){h.hsU=S.t+.2;h.hsP=-b.hop.sl}return}
   u.rd=null;u.bur=0;u.hopT=S.t+1.6;rePath(p,u);if(h.hp<=0){u.stun=Math.max(u.stun||0,.8);if(V(p)){say(u,'아이쿠!');artFx('smoke',{x:u.x,y:BH-u.y,r:.35,col:0xd6c3a5})}}return}
  if(S.t<(u.hopT||0)||stuck(u))return;let best=null,bd=b.hop.R;for(const o of p.units){if(o===u||o.hp<=0||o.bp.t!=='G'||o.bp.boss||o.bp.hop||o.bp.hp<=b.hp||o.bur>0||(o.rdB&&o.rdB.rd===o&&o.rdB.hp>0))continue;const d=Math.hypot(o.x-u.x,o.y-u.y);if(d<bd){bd=d;best=o}}
  if(best){u.rd=best;u.bur=1;best.rdB=u;u.rdT=S.t;stat('hop');if(V(p))say(u,(u.rdN=(u.rdN||0)+1)>1?'환승입니다~':'좀 탈게요~')}}
 /* 🥄 맛집 줄 서기 */
 function queEnd(p,u,b,go){const q=u.qs;u.qs=null;u.qT=b.que.ev;q.t.n24q=0;if(go){stat('queGo');u.hsU=S.t+b.que.gd;u.hsP=b.que.go;if(V(p))say(u,'입장!')}else q.t.dis=0;free(u);rePath(p,u)}
 function queT(p,u,b,dt){const Q=b.que,q=u.qs;
  if(q){if(p.grid[q.y][q.x]!==q.t||S.t>=q.u){queEnd(p,u,b,S.t>=q.u);return}
   if(S.t>=(q.jT||0)){q.jT=S.t+.15;for(const o of p.units){if(q.L.length>=Q.n)break;if(o===u||o.hp<=0||o.bp.t!=='G'||o.bp.boss||o.bp.que||o.rd||o.bur>0||o.qL||o._sp0!==undefined||stuck(o)||o.qC>S.t)continue;if(Math.hypot(o.x-u.x,o.y-u.y)>Q.q||prg(o)>prg(u)+.35)continue;o.qL=u;o.qI=q.L.length+1;hold(o);q.L.push(o);stat('wait');if(V(p)&&q.L.length===1)say(o,'나도 줄!')}}
   return}
  u.qT=(u.qT??1.6)-dt;if(u.qT>0||stuck(u)||(NEST?0:u.y>EY-1.2||u.y<cellY(1)))return;u.qT=.4;let bt=null,bv=-1;for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const t=p.grid[y][x];if(!t||!t.bp||!t.bp.d||t.bp.pylon||t.dis>0||t.carrier||t.n24q||!ctrlFree(t,'que')||Math.hypot(cellX(x,y)-u.x,cellY(y)-u.y)>Q.R)continue;const v=t.lv*1e4+t.inv;if(v>bv){bv=v;bt={t,x,y}}}
  if(!bt||!ctrlHit(bt.t,'que',Q.d))return;bt.t.dis=Math.max(bt.t.dis||0,Q.d);bt.t.n24q=1;const R=upR(p,u.x,u.y);u.qs=Object.assign(bt,{u:S.t+Q.d,L:[],R:[[u.x,u.y],...R.slice(1).map(([a,c])=>[cellX(a,c),cellY(c)])]});hold(u);stat('que');if(V(p))say(u,'여기가 맛집!')}
 /* 줄 선 새: 저어새 뒤로 한 줄(길을 거슬러 .5칸마다) */
 function waitT(p,u,dt,has){const L=u.qL,q=L.qs;if(!q||L.hp<=0||!has.has(L)){u.qL=null;u.qC=S.t+3;free(u);rePath(p,u);if(L.hp>0&&S.t>=L.hsU-L.bp.que.gd-.3&&S.t<L.hsU){u.hsU=L.hsU;u.hsP=L.hsP}return}
  let s=u.qI*.6,R=q.R,x=R[0][0],y=R[0][1];for(let i=1;i<R.length&&s>0;i++){const d=Math.hypot(R[i][0]-x,R[i][1]-y)||.01,k=Math.min(1,s/d);x+=(R[i][0]-x)*k;y+=(R[i][1]-y)*k;s-=d}const dx=x-u.x,dy=y-u.y,d=Math.hypot(dx,dy),m=Math.min(d,1.8*dt);if(d>.01){u.x+=dx/d*m;u.y+=dy/d*m}}
 /* 📦 무단전입 */
 function cukT(p,u,b,dt){const K=b.cuk;if((u.ckN||0)>=K.n)return;u.ckT=(u.ckT??.8)-dt;if(u.ckT>0||stuck(u))return;u.ckT=.25;let best=null,bd=K.R,bw=0;for(let y=1;y<ROWS-1;y++)for(let x=0;x<COLS;x++){const t=p.grid[y][x];if(!t||!t.bp||t.dune||t.fun||t.ice||t.n24e||t.carrier)continue;const w=t.bp.id==='wall'?1:0,d=Math.hypot(cellX(x,y)-u.x,cellY(y)-u.y);if(d>K.R)continue;if(w>bw||(w===bw&&d<bd)){bw=w;bd=d;best=t}}
  if(!best)return;u.ckN=(u.ckN||0)+1;u.ckT=K.ev;best.n24e={at:S.t+K.h,h:Math.round((u.mh||b.hp)*K.k),o:u.owner};stat('egg');if(V(p)){say(u,'몰래 전입!');sfx('lay')}}
 function eggT(p){if(p.n24T>S.t)return;p.n24T=S.t+.1;const L=[];p.grid.forEach((r,y)=>r.forEach((t,x)=>{if(t&&t.n24e){L.push([t,x,y]);const e=t.n24e;if(S.t<e.at||t.carrier)return;t.n24e=null;
   const f=NBR[y&1].map(([a,c])=>[x+a,y+c]).filter(([a,c])=>a>=0&&a<COLS&&c>=1&&c<ROWS-1&&!p.grid[c][a]&&(!NEST||NEST.m[c][a])).map(([a,c])=>[a,c,bfs(p.grid,a,c)]).filter(z=>z[2]).sort((a,c)=>c[2].length-a[2].length)[0];if(!f)return;const u=spawnAt(p,UB.n_cuckb,e.o,e.h,cellX(f[0],f[1]),cellY(f[1]),{mig:1,mh:e.h,src:'n_cuck'});stat('hatch');if(V(p)){say(u,'여기 우리 집인데요?');sfx('hatch',{to:'chick'});artFx('smoke',{x:u.x,y:BH-u.y,r:.4,col:0xffffff})}}}));
  /* 알이 있던 둥지를 철거하면 퇴거 */const K=p.n24E||[];for(const[t,x,y]of K)if(t.n24e&&p.grid[y][x]!==t&&!L.some(z=>z[0]===t)){t.n24e=null;stat('evict');if(V(p))try{popAt(cellX(x,y),cellY(y),.8,'퇴거 완료!','hn')}catch(e){}}p.n24E=L}
 /* ---------- 타워 ---------- */
 const TW=[
  {id:'n_slip',n:'엄마 슬리퍼 둥지',c:200,d:14,r:3.3,cd:2.2,ic:'🩴',col:0xf472b6,lvn:['엄마 슬리퍼 둥지','왕슬리퍼 둥지','두 짝 슬리퍼 둥지','등짝 스매싱 둥지'],x:'슬리퍼가 곧게 날아갔다가 돌아와요 · 가는 길, 오는 길 두 번 맞아요 · 길게 곧은 길 끝에 두면 좋아요 · Lv.2 슬리퍼가 커짐 · Lv.3 두 짝을 던짐(한 짝은 조금 약하게) · Lv.4 세 번째마다 초대형 등짝 스매싱',fl:'도망가 봐야 소용없어요. 엄마 슬리퍼는 돌아오니까.'},
  {id:'n_claw',n:'인형뽑기 둥지',c:260,d:70,r:2.8,cd:6.5,ic:'🧸',col:0xfb7185,back:4,lvn:['인형뽑기 둥지','단골 인형뽑기','쌍집게 인형뽑기','뽑기왕 둥지'],x:'맨 앞 새를 집어 온 길로 4칸 되돌려 놓아요 · 세 번째마다 놓쳐요(대신 떨어져서 2.5배로 아파요) · 무거운 새와 밀리지 않는 새는 못 들고 떨어뜨리기만 해요 · Lv.2 5칸 · Lv.3 두 마리씩 · Lv.4 절대 안 놓치고 7칸',fl:'한 판만 더 하면 진짜 뽑을 것 같은데…'}];
 TW.forEach(t=>{t.nox=1;t.n24=1;TB[t.id]=t;N24.T[t.id]=t;NM[t.id]=[t.n,t.fl,t.n];try{Object.assign(DXT,{n_slip:'splash',n_claw:'spec,kb'})}catch(e){}});
 N24.ok=id=>{if(!N24.on||!S||S.duo||S.net)return false;if(S.pl[0].hT&&S.pl[0].hT.has(id))return false;/* 처음 하는 사람: 1-4부터(js/first.js) */const d=S.stg&&S.stg.d;if(!d)return N24.vs;return d.mode==='egg'?false:d.mode?true:N24.TW[d.c%2]===id};
 function buildBtn(){if(N24._b||!TB.net||!TB.net.el||!TB.net.el.after)return;N24._b=1;const nx=TB.cctv&&TB.cctv.el||TB.net.el;TW.forEach(t=>{const e=document.createElement('button');e.classList.add('tr-'+tierOf(t.c));e.innerHTML=`<i>${t.ic}</i><span>${t.n}</span><u>${t.c}G</u>`;e.style.display='none';e.onclick=()=>{if(e._lp){e._lp=0;return}sel=sel===t?null:t;view=0;insp=null;ui()};lpBind(e,()=>infoTip(t,1));nx.before(e);t.el=e})}
 try{buildBtn()}catch(e){console.error(e)}
 {const _u=ui;ui=function(){const r=_u.apply(this,arguments);try{const me=S&&S.pl[0];/* 새 타워가 보일 땐 아직 못 짓는 CCTV를 맨 뒤로(단추 줄이 안 늘어 보이게) */{const c=TB.cctv&&TB.cctv.el;if(c)c.style.order=c.classList.contains('off')&&N24.TW.some(i=>N24.ok(i))?1:''}if(me)TW.forEach(t=>{const e=t.el;if(!e)return;const on=N24.ok(t.id);e.style.display=on?'':'none';if(!on){if(sel===t)sel=null;return}e.classList.toggle('sel',sel===t);e.classList.toggle('off',me.gold<tcost(me,t));if(!t._q&&!S.sim&&SHQd){t._q=1;SHQ.unshift('t_'+t.id)}})}catch(e){}return r}}
 {const _a=actBuild;actBuild=function(pid,x,y,tid){if(TB[tid]&&TB[tid].n24&&!N24.ok(tid))return;return _a.apply(this,arguments)}}
 {const _s=spTower;spTower=function(p,t,b,cx,cy,vis,tg){if(!b.n24)return _s.apply(this,arguments);const crit=(t.acid>S.t?.7:1)*(t.stl>S.t?.7:1),v=V(p);
  if(b.id==='n_slip'){t.cd=spCd(p,t,b);t.sn=(t.sn||0)+1;const big=t.lv>=4&&t.sn%3===0,n=t.lv>=3&&!big?2:1,a0=Math.atan2(tg.y-cy,tg.x-cx),R=trng(t)+.5;p.slps=p.slps||[];for(let i=0;i<n;i++){const a=a0+(n>1?(i?.17:-.17):0);if(p.slps.length>=24)p.slps.shift();p.slps.push({x:cx,y:cy,cx,cy,dx:Math.cos(a),dy:Math.sin(a),R,s:0,b,tw:t,w:big?.8:t.lv>=2?.5:.4,d:t.d*crit*(big?1.5:t.lv>=3?.65:1),big,lv:t.lv,hit:new Set()})}stat('slip')}
  else{const n=t.lv>=3?2:1,C=p.units.filter(o=>vis(o)&&o.hp>0&&!o.cl&&!(o.clU>S.t)&&!(o.fl>0)&&!o.bp.boss&&!o.qL&&!o.qs&&Math.hypot(o.x-cx,o.y-cy)<=trng(t)).sort((a,c)=>prg(c)-prg(a)).slice(0,n);if(!C.length){t.cd=.3;return}t.cd=spCd(p,t,b);
   for(const u of C){t.cn=(t.cn||0)+1;const slip=u.bp.hp>=3000||im(u,'kb')||(t.lv<4&&t.cn%3===0);let to=null;if(!slip){const k=t.lv>=4?7:t.lv>=2?5:b.back;if(u.bp.t==='G'){const R=upR(p,u.x,u.y),c=R[Math.min(k,R.length-1)];to=[cellX(c[0],c[1]),cellY(c[1])]}else if(NEST){const dx=u.x-NEST.X,dy=u.y-NEST.Y,d=Math.hypot(dx,dy)||1,m=Math.min(k*.85,Math.max(0,NEST.R-d));to=[u.x+dx/d*m,u.y+dy/d*m]}else to=[u.x,Math.max(cellY(0),u.y-k*.85)]}
    u.cl={t:S.t,d:slip?.7:1.15,x:u.x,y:u.y,to,dm:t.d*crit*(slip?2.5:1),b,tw:t};u.clU=S.t+9;hold(u);stat(slip?'drop':'claw')}}
  t.shT=S.t;if(p.id===view){t.kick=1;sfx('shoot',{tower:b.id==='n_slip'?'breeze':'net'})}}}
 {const _m=msHit;msHit=function(p,t,b){if(b&&b.n24)return;return _m.apply(this,arguments)}}
 function clawT(p,u){const c=u.cl,k=Math.min(1,(S.t-c.t)/c.d);u.stun=Math.max(0,Math.min(u.stun||0,.1));if(c.to){const e=Math.max(0,Math.min(1,(k-.2)/.6)),s=e*e*(3-2*e);u.x=c.x+(c.to[0]-c.x)*s;u.y=c.y+(c.to[1]-c.y)*s}else{u.x=c.x;u.y=c.y}
  if(k<1)return;u.cl=null;free(u);rePath(p,u);spHit(p,c.b,u,c.dm);if(!im(u,'stun'))u.stun=Math.max(u.stun||0,c.to?.35:.9);if(V(p)){say(u,c.to?'뽑았다!':u.bp.hp>=3000||im(u,'kb')?'너무 무거워!':'아, 놓쳤다!');artFx('smoke',{x:u.x,y:BH-u.y,r:.45,col:0xe2e8f0})}}
 function slipT(p,dt){const v=V(p);p.slps=p.slps.filter(o=>{o.s+=(o.big?5.4:6.6)*dt;const bk=o.s>o.R,q=bk?2*o.R-o.s:o.s;if(q<=0)return false;if(bk&&!o.bk){o.bk=1;o.hit.clear()}o.x=o.cx+o.dx*q;o.y=o.cy+o.dy*q;for(const u of p.units){if(o.hit.has(u)||u.hp<=0||u.cl||!unHid(p,u)||Math.hypot(u.x-o.x,u.y-o.y)>o.w+.12)continue;o.hit.add(u);const e=spHit(p,o.b,u,o.d);if(v){(p.n24H=p.n24H||[]).push({x:u.x,y:u.y,z:u.bp.t==='A'?1.5:.5,t:S.t,big:o.big,r:o.s*7+u.id});if(p.n24H.length>14)p.n24H.shift()}if(v&&e&&S.t>(p.slP||0)){p.slP=S.t+(o.big?.25:.9);say(u,o.big?'등짝 스매싱!':bk?'돌아왔다!':'찰싹!')}}return true})}
 /* ---------- 틱: 새가 움직인 뒤 판마다 한 번 ---------- */
 function n24Tick(p,dt){if(p.slps&&p.slps.length)slipT(p,dt);let has=null;for(const u of p.units.slice()){const b=u.bp;if(u.cl){if(u.hp>0)clawT(p,u);continue}if(!b.n24&&!u.qL)continue;has=has||new Set(p.units);if(u.hp<=0)continue;if(u.qL)waitT(p,u,dt,has);if(b.hop)hopT(p,u,b,has);else if(b.que)queT(p,u,b,dt);else if(b.cuk)cukT(p,u,b,dt)}
  /* 맛집 타워: 저어새가 먼저 쓰러지면 바로 다시 일함 */if(p.n24Q)p.n24Q=p.n24Q.filter(q=>{if(!q.t.n24q)return false;if(q.u.hp>0&&p.units.includes(q.u))return true;q.t.n24q=0;q.t.dis=0;stat('queBrk');if(V(p))try{popAt(cellX(q.x,q.y),cellY(q.y),1.1,'줄이 흩어졌다!','hn')}catch(e){}return false});for(const u of p.units)if(u.qs&&!u.qs.k){u.qs.k=1;(p.n24Q=p.n24Q||[]).push({t:u.qs.t,u,x:u.qs.x,y:u.qs.y})}
  eggT(p)}
 {const _t=tornTick;tornTick=function(p,dt){const r=_t.apply(this,arguments);try{n24Tick(p,dt)}catch(e){console.error(e)}return r}}
 /* ---------- 스테이지 웨이브에 섞기: 한 판에 2번쯤, 섞은 만큼 원래 새를 줄임 ---------- */
 {const _k=stgMake;stgMake=function(c,s){const d=_k.apply(this,arguments);if(!N24.on||d.mode)return d;const L=N24.CH[c];if(!L||(c===0&&s<2)||(c>0&&s===0))return d;const id=L[0],nW=d.W.length,at=[2+(s%2),nW-2];at.forEach((w,i)=>{const W=d.W[w],g=W&&W.g.find(g=>g[0]!=='@boss'&&UB[g[0]]&&UB[g[0]].t==='G');if(!g||(i&&at[0]===w)||W.n24)return;const n=id==='n_oxp'?2+(s>2?1:0):1+(i&&s>1?1:0),cut=id==='n_cuck'?Math.ceil(n*1.6):n;g[1]=Math.max(3,g[1]-cut);W.n24=id;W.g.splice(W.g.indexOf(g)+1,0,[id,n,id==='n_oxp'?.7:1.4,g[3]*(id==='n_oxp'?.7:1),1])});return d}}
 {const _w=stgWaveGo;stgWaveGo=function(){const r=_w.apply(this,arguments);try{const st=S&&S.stg,w=st&&st.d.W[st.wi],id=w&&w.n24;if(id&&!S.sim&&!st.n24S){st.n24S=1;const m={n_oxp:'큰 새 머리에 올라타요. 태운 새를 먼저 잡아요',n_spoon:'비싼 타워 앞에 줄을 서요. 저어새부터 잡아요',n_cuck:'둥지에 알을 숨겨요. 7초 안에 그 둥지를 철거해요'};setTimeout(()=>{try{if(S&&S.stg===st&&!over)stT(`${UB[id].n}: ${m[id]}`)}catch(e){}},2600)}}catch(e){}return r}}
 /* ---------- 도감: 새는 '스테이지 신작' 묶음(부화 병아리 목록엔 안 섞이게 잠깐 뺌), 타워는 맨 아래 묶음 ---------- */
 {const _d=tDetail;tDetail=function(t){return t&&t.n24?`<div class="cdet"><div>⬆️ 레벨업마다 공격력 ×1.6 · 사거리 +0.25</div></div>`:_d.apply(this,arguments)}}
 function shots(){TW.forEach(t=>{if(DXC['t_'+t.id])return;const s0=DXC['s_t_'+t.id];try{for(let l=1;l<5;l++){N24._lv=l;thumbOne('t_'+t.id);DXC['t_'+t.id+(l>1?'_'+l:'')]=DXC['s_t_'+t.id]}}catch(e){console.error('n24 thumb',e)}finally{N24._lv=0;DXC['s_t_'+t.id]=s0||DXC['t_'+t.id]}})}
 {const _r=dxRender;dxRender=function(){const i0=U.indexOf(N[0]),cut=U.splice(i0,N.length);try{_r.apply(this,arguments)}finally{U.splice(i0,0,...cut)}
  if(!N24.on||!(SV.stg&&Object.keys(SV.stg).length))return;const H=(t,s)=>`<h3>${t} <small>${s}</small></h3>`,b=$('dexb');
  if(dxPage==='u')b.insertAdjacentHTML('beforeend',H('스테이지에서 만나는 새','챕터 웨이브에 가끔 섞여 나와요')+N.map(cardU).join(''));
  else if(dxPage==='t'){try{shots()}catch(e){}b.insertAdjacentHTML('beforeend',H('스테이지·무한 전용 타워','스테이지는 챕터마다 하나씩, 무한은 둘 다 지을 수 있어요')+TW.map(cardT).join(''))}}}
 N24.upR=upR;
})();
/* ---------- 그림: 새는 NB.D 방식(얼굴이 화면을 봄·얼굴 밖 큰 소품 하나·굵은 외곽선), 타워·알·슬리퍼·집게도 같은 부품으로 ---------- */
(function(){if(typeof NB==='undefined'||!NB.D||!NB.merge)return;const{PI,INK,W0,G,E,H,C,K,B,T,L,X,SH,eyeG,ball,hand}=NB,GO=0xfacc15,RD=0xe11d48;
 const SG=(h,x,y,d,rz)=>G(h,x,.814*y-.581*d,.581*y+.814*d,.62,0,rz||0);
 const rr=(a,b,r)=>[[-a+r,-b],[a-r,-b],[a,-b,a,-b+r],[a,b-r],[a,b,a-r,b],[-a+r,b],[-a,b,-a,b-r],[-a,-b+r],[-a,-b,-a+r,-b]];
 /* 몸 좌표에서 카메라(위 53도)를 보는 판: 낮은 카메라(도감·메인)에서도 얼굴 쪽을 봄 */const PG=(h,x,y,z,rz,rx)=>G(h,x,y,z,rx==null?1.28:rx,0,rz||0);
 /* 자세: 온몸을 한 덩이로 기울이고 눌러 무게를 실음 */const pose=(h,ry,x,sx,sz)=>{const g=new THREE.Group();h.children.slice().forEach(o=>g.add(o));g.rotation.y=ry;g.position.x=x||0;g.scale.set(sx||1,1,sz||1);h.add(g);return g};
 /* 눈: 얼굴 곡면에 붙어 어느 각도에서도 보임. px,pz 보는 쪽, lid 눈꺼풀 */const eye=(hd,k,x,z,r,px,pz,lid,ring)=>{const g=eyeG(hd,k,x,z);C(g,ring==null?INK:ring,0,-.004,0,r*1.24,r*1.24,.02,{f:1,o:ring==null?0:.012});E(g,W0,0,-.012,0,r,r*.34,r,{o:0,n:14});E(g,INK,px*r,-r*.36,pz*r,r*.6,r*.26,r*.66,{o:0,n:10});E(g,W0,px*r+r*.22,-r*.6,pz*r+r*.26,r*.23,r*.09,r*.23,{o:0});if(lid!=null)H(g,lid,0,-.004,r*.38,r*1.16,r*.6,r*.8,{o:.01});return g};
 const D={
  /* 손잡이에 대롱대롱 매달려 조는 척하는 무임승차객: 팔을 머리 위로 쭉 뻗고 온몸이 늘어짐 */
  n_oxp:[{hb:.36,c:0x9c5a2b,be:0xffd98a,hc:0xb56c36,b:[.95,.95,1.12],bk:'0',ey:'0',ft:-1,wg:'-',tl:'cone'},(h,hd,k)=>{const z=k.z0,bz=z+.43;hd.rotation.y=-.2;
   [-1,1].forEach(q=>{eye(hd,k,q*.115,.035,.1,.24,-.12,0x8f4f24,GO);E(eyeG(hd,k,q*.185,-.1),0xfb923c,0,0,0,.045,.014,.032,{o:0})});
   E(hd,GO,0,-.225,-.085,.105,.06,.06,{o:.016});K(hd,RD,0,-.315,-.1,.09,.17,{r:[PI/2+.1,0,0],o:.02});[-.05,.03].forEach((x,i)=>K(hd,0xb56c36,x,.03,.27,.05,.17,{r:[-.3,x*7,0],o:.016}));
   /* 축 늘어진 반대 날개와 대롱거리는 다리 */E(h,0x7a431d,-.33,.0,z-.08,.075,.12,.22,{r:[0,.35,0],o:.02});[[-.1,.02,.5],[.08,.09,.1]].forEach(a=>{C(h,0x4b5563,a[0],-.02,a[1]+.04,.03,.03,.16,{o:.012});E(h,0x4b5563,a[0]-.02,-.09,a[1]-.03,.07,.11,.04,{r:[.5,0,a[2]],o:.015})});
   pose(h,.3,-.2,.98,1.05);
   /* v35.1 지하철 손잡이에 대롱대롱(눈가림 심사: 매달린 자세가 있던 쪽이 이김). 봉은 길고 반듯하게, 고리는 머리에서 떨어뜨리고, 몸만 기울임. 봉이 가장 높아서 체력 줄은 그 위로 올라감 */
   const rx=.4,rz=bz+.36,g=PG(h,rx,-.1,rz);T(g,GO,0,0,0,.15,.05,{o:.028});B(g,0xe11d48,0,.27,-.01,.11,.22,.05,{o:.024});B(g,0x334155,0,.17,0,.16,.08,.09,{o:.02});C(g,0x94a3b8,-.2,.41,0,.055,.055,1.1,{r:[0,PI/2,0],o:.026});[-.75,.35].forEach(x=>C(g,0x475569,x,.41,0,.085,.085,.07,{r:[0,PI/2,0],o:.022}));
   L(h,0x7a431d,[[.12,-.02,z+.1],[.3,-.05,z+.22],[.42,-.08,rz-.24],[rx,-.12,rz-.12]],.082,{o:.024});E(h,0x7a431d,rx,-.17,rz-.11,.105,.075,.09,{o:.02})}],
  /* 숟가락 부리 저어새: 까만 얼굴이 그대로 숟가락으로 이어짐 · 목을 빼고 날개를 번쩍 든 '저요!' · 가슴에 7번 턱받이 */
  n_spoon:[{c:0xf8fafc,be:W0,hc:0xf8fafc,lg:.15,nk:.1,nr:.1,hr:.24,b:[.92,.95,1],bk:'0',ey:'0',ft:0x1f2937,wg:'-',tl:'cone'},(h,hd,k)=>{const z=k.z0;hd.rotation.y=.16;
   [-1,1].forEach(q=>{eye(hd,k,q*.12,.075,.1,-.26,-.2)});
   E(hd,0xf59e0b,0,-.2,-.09,.105,.09,.075,{o:.018});
   const g=PG(hd,0,-.27,-.08,-.62,1.42);X(g,0xf59e0b,0,0,-.04,[[-.07,.05],[0,.09,.07,.05],[.05,-.12],[.05,-.3],[.19,-.36,.19,-.52],[.17,-.74,0,-.74],[-.17,-.74,-.19,-.52],[-.19,-.36,-.05,-.3],[-.05,-.12]],.08,{o:.028});E(g,0xb45309,0,-.54,.04,.135,.145,.014,{o:0});E(g,0xd97706,.015,-.56,.052,.105,.11,.012,{o:0});E(g,0xfef3c7,-.06,-.47,.066,.028,.05,.008,{o:0});[-1,1].forEach(q=>E(eyeG(hd,k,q*.19,-.07),0xfb7185,0,0,0,.05,.016,.034,{o:0}));
   [-1,0,1].forEach(i=>K(hd,i?0xfde047:GO,i*.09,.1,.25,.075,.36,{r:[-.6,i*.6,0],o:.02}));
   /* 턱받이 */const b=PG(h,.03,-.27,z+.04,-.1,1.2);X(b,RD,0,0,-.03,[[-.2,.16],[0,.06,.2,.16],[.25,-.12],[.16,-.27,0,-.27],[-.16,-.27,-.25,-.12]],.05,{o:.022});X(b,W0,.05,-.07,.022,[[-.1,.12],[.11,.12],[.11,.06],[.01,-.14],[-.07,-.14],[.02,.06],[-.1,.06]],.012,{o:0});
   /* 번쩍 든 날개, 다른 날개는 허리 */const w=G(h,.27,.02,z+.1,0,.55,0);E(w,W0,0,0,.2,.09,.06,.27,{o:.022});[-.06,.02,.1].forEach((x,i)=>E(w,0x1f2937,x*.8,0,.42+(i===1?.03:0),.035,.035,.07,{r:[0,x*3,0],o:.014}));E(h,0xe2e8f0,-.29,.02,z-.02,.07,.13,.18,{r:[0,.3,0],o:.02});
   pose(h,-.09,.07)}],
  /* 이삿짐 상자를 통째로 입고 날아온 뻐꾸기: 상자가 곧 몸, 알은 품에 */
  n_cuck:[{c:0x3f6ea8,be:null,hc:0x5b8fce,wc:0x3f6ea8,wt:0xdbeafe,wg:'p',hr:.25,bk:'0',ey:'0',tl:'bar',tc:0x1e3a5f,t2:0x2f5586},(h,hd,k)=>{const z=k.z0;hd.position.x=.11;hd.position.z-=.02;hd.rotation.y=.12;
   k.W.forEach((w,i)=>{const g=new THREE.Group();w.children.slice().forEach(o=>g.add(o));g.rotation.set(.85,0,(i?-1:1)*-.3);g.scale.setScalar(1.05);w.add(g);w.position.x*=1.4;w.position.z+=.03});
   [-1,1].forEach(q=>{eye(hd,k,q*.115,.05,.1,-.3,-.12,null,GO);B(eyeG(hd,k,q*.115,.185,1.04),0x1e3a5f,0,0,0,.13,.04,.036,{r:[0,q*.3,0],o:0});E(eyeG(hd,k,q*.19,-.09),0xfb7185,0,0,0,.045,.014,.03,{o:0})});
   K(hd,0x334155,0,-.32,-.07,.06,.17,{r:[PI/2+.2,0,0],o:.016});E(hd,GO,0,-.235,-.07,.075,.035,.045,{o:.01});[-1,0,1].forEach(i=>K(hd,0x2f5586,i*.055,.03,.27,.055,.21,{r:[-.5,i*.45,0],o:.016}));
   const b=G(h,0,-.02,z-.03);B(b,0xbd7a38,0,0,0,.72,.54,.42,{o:.028});B(b,0x8a5a2b,0,0,.2,.62,.44,.03,{o:0});B(b,0x38bdf8,0,0,-.0,.13,.55,.424,{o:0});[-1,1].forEach(q=>B(b,0xe8b878,q*.43,0,.25,.2,.52,.03,{r:[0,q*-.5,0],o:.022}));b.rotation.x=-.42;
   const e=G(h,-.2,-.1,z+.31,.1,-.28,0);E(e,0xe0f7ff,0,0,0,.155,.15,.215,{o:.026});[[-.05,.1],[.06,.02],[-.04,-.05]].forEach(a=>E(e,0x0891b2,a[0],-.135,a[1],.026,.02,.03,{o:0}));
   const s=G(b,.2,-.275,-.02,PI/2);X(s,W0,0,0,0,[[-.09,-.08],[.09,-.08],[.09,.02],[0,.1],[-.09,.02]],.014,{o:0});B(s,0xe11d48,0,-.04,.016,.05,.08,.01,{o:0});
   pose(h,.07,-.03)}],
  /* 둥지보다 커져 버린 새끼: 통통한 몸이 둥지에 꽉 끼고, 두 날개를 파닥이며 입을 쩍 */
  n_cuckb:[{one:1,r:.37,b:[1.1,.96,1],c:0x7fb0e6,be:null,bk:'0',ey:'0',ft:0xf59e0b,fs:1.25,wg:'-',fz:.08},(h,hd,k)=>{const z=k.z0;
   [-1,1].forEach(q=>{eye(hd,k,q*.155,.2,.11,-q*.14,-.05);E(eyeG(hd,k,q*.255,.05),0xfb7185,0,0,0,.05,.016,.035,{o:0})});
   const m=eyeG(hd,k,0,.03,1.0),X2=(c,s,y,o)=>X(m,c,0,y,0,[[0,.13*s],[.12*s,.12*s,.17*s,0],[.12*s,-.14*s,0,-.15*s],[-.12*s,-.14*s,-.17*s,0],[-.12*s,.12*s,0,.13*s]],.06,{f:1,o});X2(0xf59e0b,1.06,.0,.022);X2(0xb91c1c,.74,-.012,0);E(m,0xfb7185,0,-.075,-.055,.07,.012,.04,{o:0});
   /* 뻐꾸기가 두고 간 바로 그 점박이 알껍데기를 모자처럼 */const c=G(hd,.06,.12,.265,-.42,.26,0);c.scale.setScalar(.92);H(c,0xe0f7ff,0,0,0,.27,.26,.23,{o:.026});for(let i=0;i<8;i++){const a=i*PI/4;K(c,0xe0f7ff,Math.sin(a)*.235,-Math.cos(a)*.225,-.02,.095,.13,{r:[PI,0,0],o:.016})}[[-.9,.45,.045],[.35,.6,.055],[-.15,1.05,.04],[1.1,.35,.04]].forEach(a=>E(c,0x0891b2,Math.sin(a[0])*Math.cos(a[1])*.27,-Math.cos(a[0])*Math.cos(a[1])*.26,Math.sin(a[1])*.23,a[2],a[2],a[2],{o:0}));
   [-1,1].forEach(q=>E(h,0x5b8fce,q*.44,-.0,z+.16,.075,.1,.19,{r:[0,q*.85,0],o:.022}));
   T(h,0x8b5a2b,0,0,z-.23,.32,.095,{o:.024});T(h,0xc98a48,0,0,z-.145,.36,.055,{o:.02});[-1.25,-.5,.5,1.25].forEach((a,i)=>B(h,0xf0c078,Math.sin(a)*.415,-Math.cos(a)*.415,z-.145,.24,.03,.03,{r:[0,i%2?.2:-.2,a],o:0}));
   pose(h,.06,0,1.05,.97)}]};
 Object.assign(NB.D,D);
 /* ---------- 타워(2차): 큰 덩어리 2~3개만. 손에 든 슬리퍼·집게는 따로 떼어, 날아가 있는 동안엔 손이 빔 ---------- */
 const SOLE=[[-.17,-.26],[-.17,-.45,.0,-.45],[.17,-.45,.17,-.26],[.16,-.1,.17,-.02],[.23,.1,.235,.22],[.23,.5,.0,.5],[-.23,.5,-.235,.22],[-.23,.1,-.17,-.02],[-.16,-.12,-.17,-.26]];
 const slipper=(p,x,y,z,s,c,o)=>{const g=G(p,x,y,z);g.scale.setScalar(s);if(o)g.rotation.set(...o);const dk=new THREE.Color(c).multiplyScalar(.6).getHex();X(g,dk,0,0,-.07,SOLE,.13,{o:.035});X(g,new THREE.Color(c).lerp(new THREE.Color(0xffffff),.55).getHex(),0,0,.062,SOLE.map(a=>a.map(v=>v*.8)),.012,{o:0});
  X(g,c,0,0,.05,[[-.255,-.06],[0,-.12,.255,-.06],[.285,.26],[0,.21,-.285,.26]],.17,{o:.032});[-.1,0,.1].forEach(y=>B(g,W0,0,.062+y,.224,.5,.052,.012,{o:0}));return g};
 const SC=[0x2563eb,0xef4444,0xec4899,0xf59e0b],CB=[[.36,.32,.4],[.44,.34,.46],[.6,.35,.46],[.6,.38,.52]];/* 뽑기 상자 반폭·반깊이·높이 */
 /* 손에 든 것의 자리 [x,y,z,크기,기울기] */const HS=lv=>lv>=4?[[.54,.2,.76,1.04,[.42,.1,-.42]]]:lv>=3?[[.47,.1,.68,.66,[.42,.1,-.34]],[-.5,.1,.68,.66,[.42,-.1,.34]]]:lv>=2?[[.5,.1,.72,.92,[.42,.1,-.38]]]:[[.47,.08,.72,.92,[.42,.1,-.34]]];
 /* v34.8 단계마다 겉모양이 달라짐. 슬리퍼 둥지는 엄마가 점점 화남: 1 쪽머리·뚱함 → 2 뽀글머리+빨간 두건 → 3 구르프 말고 두 짝 들고 고함 → 4 머리가 불꽃 왕관처럼 솟고 왕슬리퍼 한 짝(v35.1: 둘레 슬리퍼는 뺌) */
 const TM={n_slip(g,lv){const R=[.34,.4,.43,.47][lv-1];T(g,0x8b5a2b,0,0,.13,R,.12,{o:.03});T(g,0xc98a48,0,0,.24,R+.01,.075,{o:.024});if(lv>=3)T(g,0xe0ab68,0,0,.34,R-.03,.06,{o:.022});
   const m=G(g,lv>=3?0:-.05,-.04,[.4,.48,.54,.58][lv-1],-.78);m.scale.setScalar([1.02,1.16,1.22,1.28][lv-1]);E(m,lv>=4?0xfdb89a:0xfde8c8,0,0,-.06,.32,.28,.31,{o:.026});
   const HB=lv>=4?0xb91c1c:lv>=3?0x7c2d12:0x5b3420;
   if(lv===1){E(m,HB,0,.05,.13,.31,.25,.2,{o:.024});ball(m,HB,0,.1,.4,.155,{o:.024});T(m,0xec4899,0,.09,.3,.1,.035,{o:.014})}
   else if(lv===2){[[-.25,.0,.14],[-.15,.03,.3],[.05,.04,.36],[.23,.02,.24],[.0,.16,.3]].forEach(a=>ball(m,HB,a[0],a[1],a[2],.165,{o:.024}));const b=G(m,0,-.02,.15,.2);T(b,RD,0,0,0,.315,.062,{o:.02});[-1,1].forEach(q=>E(m,RD,.26+q*.075,-.16,.3+q*.05,.105,.05,.065,{r:[0,q*-.7,0],o:.018}));ball(m,0xfca5a5,.265,-.2,.29,.045,{o:.012})}
   else if(lv===3){[[-.3,.02,.06],[.3,.02,.06],[0,.12,.2]].forEach(a=>ball(m,HB,a[0],a[1],a[2],.17,{o:.024}));[[-.21,.02,.24,-.75],[0,.0,.34,0],[.21,.02,.24,.75]].forEach((a,i)=>{const q=G(m,a[0],a[1],a[2],0,a[3],0);C(q,i===1?0xf472b6:0x38bdf8,0,0,.02,.115,.115,.3,{r:[PI/2,0,0],o:.024});C(q,HB,0,-.004,.02,.06,.06,.325,{r:[PI/2,0,0],o:0})})}
   else{E(m,HB,0,.06,.1,.32,.24,.2,{o:.024});[[-.3,.08,.16,-1.05,.3],[-.17,.05,.3,-.5,.42],[.0,.04,.36,0,.54],[.17,.05,.3,.5,.42],[.3,.08,.16,1.05,.3]].forEach((a,i)=>{const q=G(m,a[0],a[1],a[2],-.25,a[3],0);K(q,0xef4444,0,0,a[4]*.32,.145,a[4],{o:.024});K(q,0xfbbf24,0,-.075,a[4]*.2,.08,a[4]*.62,{o:0})})}
   [-1,1].forEach(q=>{const t=[.0,-.34,-.5,-.62][lv-1],e=lv>=3?1.15:1;E(m,lv>=4?0xfef08a:W0,q*.125,-.25,.03,.095*e,.04,(lv===1?.075:.1)*e,{o:.014});E(m,INK,q*.105,-.29,lv===1?.01:.02,lv>=4?.036:.052,.022,lv>=4?.045:.06,{o:0});B(m,INK,q*.125,-.295,lv===1?.09:.135,.2,.035,lv>=3?.066:.052,{r:[0,q*t,0],o:0});E(m,lv>=4?0xf43f5e:0xfb7185,q*.245,-.2,-.1,lv>=4?.075:.06,.02,.04,{o:0})});
   if(lv>=3){/* 고함: 벌린 부리 */E(m,0x7f1d1d,0,-.27,-.15,.095,.06,lv>=4?.105:.085,{o:.018});E(m,0xfb7185,0,-.315,-.195,.055,.02,.035,{o:0});K(m,0xf59e0b,0,-.33,-.06,.1,.16,{r:[PI/2-.25,0,0],o:.018})}else K(m,0xf59e0b,0,-.34,-.09,.08,.17,{r:[PI/2,0,0],o:.018});
   HS(lv).forEach(a=>{const q=a[0]>.1?1:a[0]<-.1?-1:0;(q?[q]:[-1,1]).forEach(q=>E(g,0xfde8c8,q*.38,.02,lv>=4?.72:.55,.1,.1,lv>=4?.26:.18,{r:[0,q*(lv>=4?.1:.45),0],o:.022}))})},
  /* 인형뽑기: 유리 상자 안에 병아리가 들어 있음(유리는 tw에서 따로 비치게). 1 꼬마 기계 → 2 줄무늬 차양·두 마리 → 3 넓은 쌍집게 기계·전구 → 4 금테 왕궁 기계·왕관 쓴 왕병아리 */
  n_claw(g,lv){const c=[0xf472b6,0xa855f7,0x3b82f6,0xf59e0b][lv-1],c2=new THREE.Color(c).multiplyScalar(.7).getHex(),[w,d,h]=CB[lv-1],z0=.36;
   B(g,c2,0,0,.18,w*2+.1,d*2+.1,.34,{o:.032});B(g,W0,0,0,z0,w*2,d*2,.03,{o:0});B(g,0xe0f2fe,0,-d-.06,.19,w*1.3,.02,.18,{o:0});ball(g,RD,-w*.4,-d-.09,.2,.07,{o:.014});ball(g,0x22c55e,w*.05,-d-.09,.2,.055,{o:.012});B(g,INK,w*.45,-d-.075,.2,.16,.02,.05,{o:0});
   const pet=(x,y,z,s,k,rz)=>{const m=G(g,x,y,z,-.72,0,rz||0);m.scale.setScalar(s);E(m,k,0,0,0,.31,.28,.29,{o:.03});K(m,k,0,.02,.31,.07,.14,{o:.02});[-1,1].forEach(q=>{E(m,INK,q*.11,-.262,.05,.05,.025,.066,{o:0});E(m,W0,q*.11+.015,-.287,.08,.018,.01,.02,{o:0});E(m,0xfb7185,q*.2,-.215,-.05,.05,.02,.035,{o:0})});K(m,0xf97316,0,-.3,-.03,.06,.13,{r:[PI/2,0,0],o:.014});return m};
   if(lv===1)pet(0,.0,.56,.98,0xfde047);else if(lv===2){pet(-.2,.05,.57,.8,0xfde047,.12);pet(.21,-.05,.55,.8,0x7dd3fc,-.12)}else if(lv===3){pet(-.36,-.02,.54,.76,0xfde047,.1);pet(0,.08,.6,.8,0xfda4af);pet(.36,-.02,.54,.76,0x86efac,-.1)}
   else{pet(-.38,-.06,.5,.6,0x7dd3fc,.15);pet(.38,-.06,.5,.6,0xfda4af,-.15);const m=pet(0,.02,.7,1.28,0xfde047),q=G(m,0,.03,.27);C(q,GO,0,0,.05,.17,.15,.1,{o:.02});for(let i=0;i<5;i++){const a=i*PI*2/5-PI/2;K(q,GO,Math.cos(a)*.13,Math.sin(a)*.13,.14,.06,.13,{o:.016})}ball(q,RD,0,-.165,.05,.035,{o:.01})}
   /* 상자 뼈대: 기둥 넷 + 윗테 */const f=lv>=4?GO:c,tz=z0+h;[-1,1].forEach(x=>[-1,1].forEach(y=>B(g,f,x*w,y*d,z0+h/2,.075,.075,h,{o:.02})));[-1,1].forEach(q=>{B(g,f,0,q*d,tz,w*2+.1,.075,.075,{o:.022});B(g,f,q*w,0,tz,.075,d*2-.05,.075,{o:.022})});
   if(lv===2)for(let i=0;i<6;i++){const x=(i-2.5)*w*.36;B(g,i%2?W0:0xe11d48,x,-d-.13,z0+.06,w*.365,.24,.05,{r:[.45,0,0],o:.018});ball(g,i%2?W0:0xe11d48,x,-d-.25,z0+.0,w*.17,{o:.016})}
   if(lv>=3){const n=lv>=4?5:4;for(let i=0;i<n;i++){const x=(i/(n-1)-.5)*2*w;[-1].forEach(y=>ball(g,i%2?W0:0xfde047,x,y*d,tz+.06,.062,{o:.014}))}}
   if(lv>=4)[-1,1].forEach(q=>{C(g,0xe11d48,q*w,d,tz+.16,.13,.15,.3,{o:.024});K(g,GO,q*w,d,tz+.44,.19,.3,{o:.024})});
   /* 집게 팔 */const y=d+.13,az=tz+.38;B(g,c2,0,y,az/2+.1,.17,.15,az,{o:.026});B(g,c,0,y,az,lv>=3?1.06:.34,.2,.16,{o:.026});if(lv>=4)X(G(g,0,y,az+.16,.5),GO,0,0,0,SH.star(.3),.08,{o:.026})}};
 const claw=(g,open,c)=>{C(g,0x334155,0,0,.16,.1,.1,.16,{o:.022});ball(g,c||RD,0,0,.03,.155,{o:.026});for(let i=0;i<3;i++){const a=i*PI*2/3+PI/2,q=G(g,0,0,0,0,0,a),w=open?.36:.27;L(q,0x9fb0c3,[[.08,0,0],[w,0,-.08],[w+.03,0,-.3],[w-.13,0,-.46]],.055,{o:.024})}};
 const LM=()=>new THREE.MeshLambertMaterial({vertexColors:true}),OM=()=>new THREE.MeshBasicMaterial({color:INK,side:THREE.BackSide}),GC={},geo=(k,f)=>GC[k]||(GC[k]=(()=>{const g=new THREE.Group();f(g);const q=NB.merge(g),Z=NB.LITE,t=Z&&Z.on?Z.n(q.l)+Z.n(q.o):0;if(t>3700){const r=3700/t,nl=Z.n(q.l),no=Z.n(q.o);q.o=Z.f(q.o,Math.round(no*r*.94),.03);q.l=Z.f(q.l,3700-Z.n(q.o),.025)}return q})()),put=(p,q)=>{if(q.l){const m=new THREE.Mesh(q.l,LM());m.castShadow=true;p.add(m)}if(q.o)p.add(new THREE.Mesh(q.o,OM()));return p};
 const mesh=(k,f)=>put(new THREE.Group(),geo(k,f));
 const FS=(b,lv)=>b.id==='n_claw'?[.86,.78,.64,.62][lv-1]:[1.02,.86,.76,.74][lv-1];
 function tw(b,lv){lv=Math.max(1,Math.min(4,lv||1));const g=mesh(b.id+lv,q=>{const f=G(q,0,0,.1);f.scale.setScalar(FS(b,lv));TM[b.id](f,lv);/* 다른 타워와 키·폭을 맞춤(눈가림 심사: 혼자 컸음) *//* 다른 타워와 같은 육각 돌판 */[[.54,.1,0x475569,.05],[.48,.03,0x64748b,.105]].forEach(a=>{const m=new THREE.Object3D(),h=GC['hx'+a[0]]||(GC['hx'+a[0]]=new THREE.CylinderGeometry(a[0],a[0]*1.05,a[1],6).rotateY(PI/6).rotateX(PI/2));m.userData={g:h,c:a[2],w:a[1]>.05?.02:0};m.position.z=a[3];q.add(m)})});const sh=new THREE.Mesh(tw.sh||(tw.sh=(()=>{const c=new THREE.CircleGeometry(.68,24);c.userData.cached=1;return c})()),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.24,depthWrite:false}));sh.position.z=.012;sh.name='nbsh';g.add(sh);if(b.id==='n_claw'){const[w,d,h]=CB[lv-1],q=new THREE.Mesh(tw.gl||(tw.gl=(()=>{const a=new THREE.BoxGeometry(1,1,1);a.userData.cached=1;return a})()),new THREE.MeshLambertMaterial({color:0xbfe9ff,transparent:true,opacity:.13,depthWrite:false}));q.name='n24gl';const F=FS(b,lv);q.scale.set(w*2*F,d*2*F,h*F);q.position.set(0,0,.1+(.36+h/2)*F);q.renderOrder=2;g.add(q);const ay=(d+.04)*F,az=.1+(.36+h+.38)*F-.02;for(let i=0;i<(lv>=3?2:1);i++){const c=mesh('claw0',q=>{claw(q,1);C(q,0x334155,0,0,.24,.05,.05,.12,{o:.014})});c.scale.setScalar(lv>=3?.62:lv>=2?.86:.8);c.position.set(lv>=3?(i?.3:-.3):0,ay,az);c.rotation.x=-.7;c.name='n24c'+i;g.add(c)}}
  else HS(lv).forEach((a,i)=>{const c=mesh('fs'+lv,q=>slipper(q,0,0,0,1,SC[lv-1]));c.position.set(a[0],a[1],a[2]+.1);c.scale.setScalar(a[3]);c.rotation.set(...a[4]);c.name='n24s'+i;g.add(c)});return g}
 {const _m=mkTowerMesh;mkTowerMesh=function(b,lv){return b&&b.n24&&TM[b.id]?tw(b,lv):_m.apply(this,arguments)};const _t=towerMesh3;towerMesh3=function(b){return b&&b.n24&&TM[b.id]?tw(b,N24._lv||1):_t.apply(this,arguments)}}
 /* 글자 표(맛집·대기 번호): 한 번만 그려 같이 씀 */const TX={};function tag(s,c,w){const k=s+c;if(TX[k])return TX[k];const cv=document.createElement('canvas');cv.width=w?192:96;cv.height=96;const x=cv.getContext('2d'),W=cv.width;x.lineWidth=9;x.strokeStyle='#1a1626';x.fillStyle=c;x.beginPath();x.moveTo(24,8);x.arcTo(W-8,8,W-8,88,18);x.arcTo(W-8,88,8,88,18);x.arcTo(8,88,8,8,18);x.arcTo(8,8,W-8,8,18);x.closePath();x.fill();x.stroke();x.fillStyle=c==='#ffffff'?'#e11d48':'#ffffff';x.font='900 58px "Noto Sans KR",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(s,W/2,52);const t=new THREE.CanvasTexture(cv);return TX[k]=t}
 const spr=(p,n,s,c,w,sc,z)=>{let q=p.getObjectByName(n);if(!q){q=new THREE.Sprite(new THREE.SpriteMaterial({map:tag(s,c,w),depthTest:false,transparent:true}));q.geometry.userData.cached=1;q.name=n;q.renderOrder=29;p.add(q)}const k=1/p.scale.y;q.scale.set(sc*(w?2:1)*k,sc*k,1);q.position.set(0,z*.35*k,z*k);return q},off=(p,n)=>{const q=p.getObjectByName(n);if(q)q.visible=false};
 const PL={},pool=(k,mk)=>{const a=PL[k]||(PL[k]={l:[],i:0});let m=a.l[a.i++];if(!m){m=mk();Sc.add(m);a.l.push(m)}m.visible=true;return m};
 {const _x=syncExtras;syncExtras=function(p,dt){const r=_x.apply(this,arguments);try{draw(p)}catch(e){if(!draw.e){draw.e=1;console.error('n24',e)}}return r}}
 function draw(p){for(const k in PL){PL[k].i=0;PL[k].l.forEach(m=>m.visible=false)}const t=S.t;
  for(const s of p.slps||[]){const m=pool('slip'+Math.min(4,s.lv)+(s.big?'b':''),()=>mesh('fs'+Math.min(4,s.lv),q=>slipper(q,0,0,0,1,SC[Math.min(4,s.lv)-1])));m.position.set(s.x,BH-s.y,.55);m.scale.setScalar(s.big?2.3:s.lv>=2?1.55:1.25);m.rotation.set(.4,0,-s.s*4.2)}
  /* 찰싹! 맞은 자리에 큰 별 */if(p.n24H)p.n24H=p.n24H.filter(h=>{const k=(t-h.t)/.22;if(k<0||k>1)return false;const m=pool('hit',()=>mesh('hit',g=>{X(g,GO,0,0,0,SH.star(.62,8),.05,{o:.05});X(g,W0,0,0,.055,SH.star(.36,8),.02,{o:0})}));m.position.set(h.x,BH-h.y+.25,h.z+.75);m.rotation.set(.3,0,h.r);m.scale.setScalar((h.big?1.6:1)*(k<.35?.5+k*2:1.2-(k-.35)*.9));return true})
  for(const u of p.units){const m=um.get(u.id);if(!m)continue;
   if(u.rd&&u.bur>0){const h=um.get(u.rd.id);if(h){const T=h.userData.top||{y:.4,z:.8},k=h.scale.y,q=Math.min(1,(t-(u.rdT||0))/.3);m.position.set(h.position.x,h.position.y+(T.y*k*.9+.04)*q,h.position.z+T.z*k*1.0*q+Math.sin(PI*q)*.5+.03*Math.abs(Math.sin(t*9)))}}
   if(u.cl){const c=u.cl,k=Math.min(1,(t-c.t)/c.d),z=c.to?(k<.2?k/.2:k>.82?(1-k)/.18:1)*.95:(k<.45?k/.45*.75:k<.62?.75:.75*(1-Math.pow((k-.62)/.38,2))),gr=c.to?k<.86:k<.62,z0=.05+(u.bp.t==='A'?1.1:0);m.position.z=z0+Math.max(0,z);m.rotation.z=Math.sin(t*16)*(c.to?.12:.06);const q=pool('clw'+(gr?0:1),()=>mesh('clw'+(gr?0:1),g=>claw(g,!gr))),T=m.userData.top||{y:.4,z:.8},s=m.scale.y;q.position.set(u.x,m.position.y+T.y*s*.55,(gr?m.position.z:z0+.8+(k-.62)*3)+T.z*s+.3);q.scale.setScalar(1.7);
    /* 타워에서 뻗은 굵은 팔 */const w=c.tw&&p.grid.reduce((r,l,y)=>{const x=l.indexOf(c.tw);return x<0?r:[cellX(x,y),BH-cellY(y)]},null);if(w){const r=pool('arm',()=>mesh('arm',g=>C(g,TB.n_claw.col,0,0,.5,.075,.075,1,{o:.028}))),a=new THREE.Vector3(w[0],w[1]+.2,1.45),e=q.position.clone();e.z+=.4;const d=e.sub(a),n=d.length();r.position.copy(a);r.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),d.normalize());r.scale.set(1,1,n)}}
   else if(m.rotation.z&&u.clU>t)m.rotation.z=0;
   if(u.qs||u.qL)spr(m,'n24n',String(u.qs?7:7+u.qI),'#ffffff',0,.5,1.35).visible=true;else if(m.userData.n24n)off(m,'n24n');m.userData.n24n=!!(u.qs||u.qL)}
  p.grid.forEach((r,y)=>r.forEach((q,x)=>{if(!q)return;const m=tm.get(y*16+x);if(q.n24e){const e=q.n24e,k=Math.max(0,1-(e.at-t)/7),g=pool('egg',()=>mesh('egg',h=>{T(h,0xb7793f,0,0,.02,.2,.055,{o:.02});E(h,0xbae6fd,0,0,.17,.19,.18,.23,{o:.026});[[-.08,.2],[.07,.27],[.02,.12],[-.03,.33]].forEach(a=>E(h,0x7c5a3a,a[0],-.165+Math.abs(a[1]-.17)*.35,a[1],.03,.02,.03,{o:0}))}));g.position.set(cellX(x,y),BH-cellY(y)+.04,(q.bp.id==='wall'?.62:.95));g.scale.setScalar(1.15+.1*k);const w=k>.55?Math.sin(t*34)*.16*k:Math.sin(t*3)*.05;g.rotation.set(-.35,w,0);const c=g.children[0].material;c.emissive.setHex(k>.65&&Math.sin(t*14)>0?0xb91c1c:0)}
   if(!m)return;if(q.n24q)spr(m,'n24s','맛집','#e11d48',1,.42,1.5).visible=true;else if(m.userData.n24s)off(m,'n24s');m.userData.n24s=!!q.n24q;
   if(q.bp.n24){const k=(t-(q.shT||-9))/.26,L=q.bp.id==='n_slip';m.rotation.x=L&&k<1?.5*Math.sin(PI*k):0;const n=L?(p.slps||[]).filter(s=>s.tw===q).length:p.units.filter(u=>u.cl&&u.cl.tw===q).length;for(let i=0;i<2;i++){const c=m.getObjectByName((L?'n24s':'n24c')+i);if(c)c.visible=i>=n}}}))}
 N24.mesh=mesh;N24.TM=TM;
})();
