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
  {id:'n_slip',n:'엄마 슬리퍼 둥지',c:200,d:14,r:3.3,cd:2.2,ic:'🩴',col:0xf472b6,lvn:['엄마 슬리퍼 둥지','왕슬리퍼 둥지','두 짝 슬리퍼 둥지','등짝 스매싱 둥지'],x:'슬리퍼가 곧게 날아갔다가 돌아와요 · 가는 길, 오는 길 두 번 맞아요 · 길게 곧은 길 끝에 두면 좋아요 · Lv.2 슬리퍼가 커짐 · Lv.3 두 짝을 던짐 · Lv.4 세 번째마다 초대형 등짝 스매싱',fl:'도망가 봐야 소용없어요. 엄마 슬리퍼는 돌아오니까.'},
  {id:'n_claw',n:'인형뽑기 둥지',c:260,d:70,r:2.8,cd:6.5,ic:'🧸',col:0xfb7185,back:4,lvn:['인형뽑기 둥지','단골 인형뽑기','쌍집게 인형뽑기','뽑기왕 둥지'],x:'맨 앞 새를 집어 온 길로 4칸 되돌려 놓아요 · 세 번째마다 놓쳐요(대신 떨어져서 2.5배로 아파요) · 무거운 새와 밀리지 않는 새는 못 들고 떨어뜨리기만 해요 · Lv.2 5칸 · Lv.3 두 마리씩 · Lv.4 절대 안 놓치고 7칸',fl:'한 판만 더 하면 진짜 뽑을 것 같은데…'}];
 TW.forEach(t=>{t.nox=1;t.n24=1;TB[t.id]=t;N24.T[t.id]=t;NM[t.id]=[t.n,t.fl,t.n];try{Object.assign(DXT,{n_slip:'splash',n_claw:'spec,kb'})}catch(e){}});
 N24.ok=id=>{if(!N24.on||!S||S.duo||S.net)return false;const d=S.stg&&S.stg.d;if(!d)return N24.vs;return d.mode==='egg'?false:d.mode?true:N24.TW[d.c%2]===id};
 function buildBtn(){if(N24._b||!TB.net||!TB.net.el||!TB.net.el.after)return;N24._b=1;const nx=TB.cctv&&TB.cctv.el||TB.net.el;TW.forEach(t=>{const e=document.createElement('button');e.classList.add('tr-'+tierOf(t.c));e.innerHTML=`<i>${t.ic}</i><span>${t.n}</span><u>${t.c}G</u>`;e.style.display='none';e.onclick=()=>{if(e._lp){e._lp=0;return}sel=sel===t?null:t;view=0;insp=null;ui()};lpBind(e,()=>infoTip(t,1));nx.before(e);t.el=e})}
 try{buildBtn()}catch(e){console.error(e)}
 {const _u=ui;ui=function(){const r=_u.apply(this,arguments);try{const me=S&&S.pl[0];/* 새 타워가 보일 땐 아직 못 짓는 CCTV를 맨 뒤로(단추 줄이 안 늘어 보이게) */{const c=TB.cctv&&TB.cctv.el;if(c)c.style.order=c.classList.contains('off')&&N24.TW.some(i=>N24.ok(i))?1:''}if(me)TW.forEach(t=>{const e=t.el;if(!e)return;const on=N24.ok(t.id);e.style.display=on?'':'none';if(!on){if(sel===t)sel=null;return}e.classList.toggle('sel',sel===t);e.classList.toggle('off',me.gold<tcost(me,t));if(!t._q&&!S.sim&&SHQd){t._q=1;SHQ.unshift('t_'+t.id)}})}catch(e){}return r}}
 {const _a=actBuild;actBuild=function(pid,x,y,tid){if(TB[tid]&&TB[tid].n24&&!N24.ok(tid))return;return _a.apply(this,arguments)}}
 {const _s=spTower;spTower=function(p,t,b,cx,cy,vis,tg){if(!b.n24)return _s.apply(this,arguments);const crit=(t.acid>S.t?.7:1)*(t.stl>S.t?.7:1),v=V(p);
  if(b.id==='n_slip'){t.cd=spCd(p,t,b);t.sn=(t.sn||0)+1;const big=t.lv>=4&&t.sn%3===0,n=t.lv>=3&&!big?2:1,a0=Math.atan2(tg.y-cy,tg.x-cx),R=trng(t)+.5;p.slps=p.slps||[];for(let i=0;i<n;i++){const a=a0+(n>1?(i?.17:-.17):0);if(p.slps.length>=24)p.slps.shift();p.slps.push({x:cx,y:cy,cx,cy,dx:Math.cos(a),dy:Math.sin(a),R,s:0,b,A:!!0,w:big?.8:t.lv>=2?.5:.4,d:t.d*crit*(big?2:1),big,lv:t.lv,hit:new Set()})}stat('slip')}
  else{const n=t.lv>=3?2:1,C=p.units.filter(o=>vis(o)&&o.hp>0&&!o.cl&&!(o.clU>S.t)&&!(o.fl>0)&&!o.bp.boss&&!o.qL&&!o.qs&&Math.hypot(o.x-cx,o.y-cy)<=trng(t)).sort((a,c)=>prg(c)-prg(a)).slice(0,n);if(!C.length){t.cd=.3;return}t.cd=spCd(p,t,b);
   for(const u of C){t.cn=(t.cn||0)+1;const slip=u.bp.hp>=3000||im(u,'kb')||(t.lv<4&&t.cn%3===0);let to=null;if(!slip){const k=t.lv>=4?7:t.lv>=2?5:b.back;if(u.bp.t==='G'){const R=upR(p,u.x,u.y),c=R[Math.min(k,R.length-1)];to=[cellX(c[0],c[1]),cellY(c[1])]}else if(NEST){const dx=u.x-NEST.X,dy=u.y-NEST.Y,d=Math.hypot(dx,dy)||1,m=Math.min(k*.85,Math.max(0,NEST.R-d));to=[u.x+dx/d*m,u.y+dy/d*m]}else to=[u.x,Math.max(cellY(0),u.y-k*.85)]}
    u.cl={t:S.t,d:slip?.7:1.15,x:u.x,y:u.y,to,dm:t.d*crit*(slip?2.5:1),b};u.clU=S.t+9;hold(u);stat(slip?'drop':'claw')}}
  if(p.id===view){t.kick=1;sfx('shoot',{tower:b.id==='n_slip'?'breeze':'net'})}}}
 {const _m=msHit;msHit=function(p,t,b){if(b&&b.n24)return;return _m.apply(this,arguments)}}
 function clawT(p,u){const c=u.cl,k=Math.min(1,(S.t-c.t)/c.d);u.stun=Math.max(0,Math.min(u.stun||0,.1));if(c.to){const e=Math.max(0,Math.min(1,(k-.2)/.6)),s=e*e*(3-2*e);u.x=c.x+(c.to[0]-c.x)*s;u.y=c.y+(c.to[1]-c.y)*s}else{u.x=c.x;u.y=c.y}
  if(k<1)return;u.cl=null;free(u);rePath(p,u);spHit(p,c.b,u,c.dm);if(!im(u,'stun'))u.stun=Math.max(u.stun||0,c.to?.35:.9);if(V(p)){say(u,c.to?'뽑았다!':u.bp.hp>=3000||im(u,'kb')?'너무 무거워!':'아, 놓쳤다!');artFx('smoke',{x:u.x,y:BH-u.y,r:.45,col:0xe2e8f0})}}
 function slipT(p,dt){const v=V(p);p.slps=p.slps.filter(o=>{o.s+=(o.big?5.4:6.6)*dt;const bk=o.s>o.R,q=bk?2*o.R-o.s:o.s;if(q<=0)return false;if(bk&&!o.bk){o.bk=1;o.hit.clear()}o.x=o.cx+o.dx*q;o.y=o.cy+o.dy*q;for(const u of p.units){if(o.hit.has(u)||u.hp<=0||u.cl||!unHid(p,u)||Math.hypot(u.x-o.x,u.y-o.y)>o.w+.12)continue;o.hit.add(u);const e=spHit(p,o.b,u,o.d);if(v&&e&&S.t>(p.slP||0)){p.slP=S.t+(o.big?.25:.9);say(u,o.big?'등짝 스매싱!':bk?'돌아왔다!':'찰싹!')}}return true})}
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
 const D={
  /* 지하철 손잡이를 잡은 무임승차객: 빨간 부리 + 노란 눈테 */
  n_oxp:[{c:0x9c5a2b,be:0xffd98a,hc:0xb56c36,wc:0x7a431d,bk:'0',ey:'0',ft:0x4b5563,tl:'cone'},(h,hd,k)=>{
   [-1,1].forEach(q=>{const g=eyeG(hd,k,q*.118,.045);C(g,GO,0,.004,0,.106,.106,.02,{f:1,o:.012});E(g,W0,0,-.012,0,.083,.03,.083,{o:0});E(g,INK,-q*.012,-.03,.004,.054,.024,.06,{o:0});E(g,W0,.012,-.052,.022,.017,.008,.017,{o:0});H(g,0x8f4f24,0,-.012,.03,.112,.055,.075,{r:[0,q*-.22,0],o:.008});E(hd,0xfb923c,q*.17,-.165,-.085,.045,.02,.03,{o:0})});
   E(hd,GO,0,-.225,-.1,.1,.05,.055,{o:.016});K(hd,RD,0,-.33,-.12,.082,.2,{r:[PI/2+.25,0,0],o:.018});
   const g=SG(h,.37,.66,.62,-.06);g.scale.setScalar(1.18);C(g,0xe2e8f0,0,.47,-.02,.05,.05,.62,{r:[0,PI/2,0],o:.022});B(g,0x475569,0,.31,.02,.1,.3,.05,{o:.02});B(g,0x334155,0,.47,.04,.14,.13,.07,{o:.018});T(g,GO,0,-.03,0,.175,.048,{o:.026});
   const a=SG(h,.35,.2,.6,-.16);E(a,0x7a431d,0,0,0,.085,.24,.07,{o:.02});[-.045,0,.045].forEach(x=>E(a,0x4f3522,x,.24,.05,.026,.05,.03,{o:.01}))}],
  /* 숟가락 부리 + 대기 번호판 */
  n_spoon:[{c:0xf8fafc,be:W0,hc:W0,wc:0xe2e8f0,lg:.12,bk:'0',ey:'n',er:.088,ex:.105,ez:.045,ck:0xfb7185,ft:0x1f2937},(h,hd,k)=>{/* 저어새의 까만 얼굴과 노란 목띠 */E(hd,0x1f2937,0,-.075,-.0,.225,.185,.155,{o:0});T(h,0xfbbf24,0,-.02,k.nz+.02,.2,.055,{o:.014});
   /* 부리 = 은숟가락: 몸 밖 왼쪽 아래로 뻗어 멀리서도 숟가락 모양이 보임 */const g=SG(h,-.02,.2,.95,-.62);X(g,0xaebccd,0,0,-.03,[[-.05,.05],[.0,.09,.05,.05],[.042,-.27],[.155,-.33,.16,-.48],[.14,-.68,0,-.68],[-.14,-.68,-.16,-.48],[-.155,-.33,-.042,-.27]],.05,{o:.026});E(g,0x7b8ba1,0,-.49,.022,.105,.135,.012,{o:0});E(g,W0,-.03,-.44,.034,.03,.06,.006,{o:0});E(g,0xfbbf24,0,.03,.0,.085,.06,.05,{o:.016});
   [-1,0,1].forEach(i=>K(hd,i?0xfde047:GO,i*.1,.05,.28,.075,.36,{r:[-.35,i*.6,0],o:.02}));
   const n=SG(h,.42,.42,.62,-.14);B(n,0x92400e,0,-.42,-.02,.05,.5,.04,{o:.016});X(n,RD,0,0,-.03,rr(.23,.25,.07),.06,{o:.024});X(n,W0,0,0,.032,rr(.185,.205,.05),.012,{o:0});X(n,INK,0,0,.046,[[-.11,.14],[.12,.14],[.12,.075],[.01,-.15],[-.075,-.15],[.03,.07],[-.11,.07]],.012,{o:0})}],
  /* 이삿짐 상자에 알을 담아 든 뻐꾸기 */
  n_cuck:[{c:0x3f6ea8,be:0xf8fafc,hc:0x5b8fce,wc:0x2f5586,wt:0xdbeafe,wg:'p',bk:'0',ey:'0',tl:'bar',tc:0x1e3a5f,t2:0x2f5586},(h,hd,k)=>{/* 날개가 화면에서 납작한 줄로 안 보이게 세움 */k.W.forEach((w,i)=>{const g=new THREE.Group();w.children.slice().forEach(o=>g.add(o));g.rotation.set(1.0,0,(i?-1:1)*-.28);w.add(g)});
   [-1,1].forEach(q=>{const g=eyeG(hd,k,q*.112,.05);C(g,GO,0,.002,0,.112,.112,.02,{f:1,o:.012});E(g,W0,0,-.012,0,.092,.026,.092,{o:0});E(g,INK,.03,-.03,.006,.056,.022,.062,{o:0});E(g,W0,.05,-.05,.034,.021,.008,.021,{o:0});B(g,0x1e3a5f,0,-.03,.15,.13,.03,.034,{r:[0,q*.35,0],o:0});E(hd,0xfb7185,q*.185,-.15,-.075,.045,.025,.03,{o:0})});[-1,0,1].forEach(i=>K(hd,0x2f5586,i*.05,.03,.27,.05,.2,{r:[-.5,i*.45,0],o:.016}));
   K(hd,0x334155,0,-.29,-.06,.055,.15,{r:[PI/2+.2,0,0],o:.014});E(hd,GO,0,-.225,-.06,.07,.035,.04,{o:.008});
   const g=SG(h,0,-.4,.66);B(g,0xc68a45,0,0,0,.56,.3,.26,{o:.026});B(g,0x38bdf8,0,-.01,.0,.11,.305,.268,{o:0});[-1,1].forEach(q=>B(g,0xb97f42,q*.25,.24,.02,.2,.13,.025,{r:[0,0,q*.55],o:.018}));
   E(g,0xe0f7ff,0,.23,.04,.15,.205,.12,{o:.024});[[-.07,.24],[.06,.31],[.045,.2]].forEach(a=>E(g,0x0891b2,a[0],a[1],.145,.02,.02,.014,{o:0}));B(g,W0,.16,-.08,.136,.12,.09,.008,{o:0});[-1,1].forEach(q=>E(g,0x2f5586,q*.27,-.03,.08,.06,.12,.09,{o:.016}))}],
  /* 입만 큰 새끼: 둥지째 걸어 나옴 */
  n_cuckb:[{c:0x7fb0e6,be:0xe0f2fe,hc:0x93c5fd,hr:.3,wc:0x5b8fce,bk:'0',ey:'0',ft:0xf59e0b},(h,hd,k)=>{
   [-1,1].forEach(q=>{const g=SG(h,q*.145,.42,.97);E(g,INK,0,0,0,.088,.088,.03,{o:0});E(g,W0,0,0,.012,.074,.074,.03,{o:0});E(g,INK,-q*.012,.012,.032,.046,.05,.018,{o:0});E(g,W0,.0,.032,.046,.016,.016,.008,{o:0});E(SG(h,q*.225,.23,.9),0xfb7185,0,0,0,.05,.034,.03,{o:0})});
   const g=SG(h,0,.15,.95);X(g,0xf59e0b,0,0,-.02,[[0,.16],[.12,.15,.2,.0],[.17,-.2,0,-.21],[-.17,-.2,-.2,0],[-.12,.15,0,.16]],.07,{o:.022});X(g,0xb91c1c,0,-.005,.052,[[0,.11],[.09,.1,.145,.0],[.12,-.155,0,-.16],[-.12,-.155,-.145,0],[-.09,.1,0,.11]],.01,{o:0});E(g,0xfb7185,0,-.09,.066,.085,.055,.012,{o:0});
   [[-.09,.12],[0,0],[.09,-.12]].forEach(a=>K(hd,0xdbeafe,a[0],.0,.33,.05,.2,{r:[-.2,-a[1]*3.4,0],o:.016}));
   T(h,0x8b5a2b,0,.02,k.z0-.13,.34,.08,{o:.022});T(h,0xb7793f,0,.02,k.z0-.03,.36,.06,{o:.018});[-1.1,-.4,.35,1].forEach((a,i)=>B(h,0xe0ab68,Math.sin(a)*.41,-Math.cos(a)*.41,k.z0-.06,.24,.03,.03,{r:[0,i%2?.4:-.4,a],o:0}))}]};
 Object.assign(NB.D,D);
 /* ---------- 타워 ---------- */
 const SOLE=[[-.15,-.26],[-.15,-.42,.0,-.42],[.15,-.42,.155,-.26],[.15,-.1,.15,-.02],[.19,.1,.21,.2],[.21,.46,.03,.47],[-.2,.47,-.215,.2],[-.19,.08,-.15,-.02],[-.15,-.12,-.15,-.26]];
 const slipper=(p,x,y,z,s,c,o)=>{const g=G(p,x,y,z);g.scale.setScalar(s);if(o)g.rotation.set(...o);const dk=new THREE.Color(c).multiplyScalar(.62).getHex();X(g,dk,0,0,-.05,SOLE,.1,{o:.03});X(g,new THREE.Color(c).lerp(new THREE.Color(0xffffff),.3).getHex(),0,0,.052,SOLE.map(a=>a.map(v=>v*.82)),.012,{o:0});
  X(g,c,0,0,.05,[[-.215,-.02],[0,-.08,.215,-.02],[.245,.21],[0,.17,-.245,.21]],.12,{o:.028});[-.075,0,.075].forEach(y=>B(g,W0,0,.07+y*.9,.176,.4,.036,.012,{o:0}));return g};
 const nest=(p,z,R)=>{C(p,0x7c4a21,0,0,z-.06,R*.94,R*.72,.2,{o:.026});T(p,0xa86b32,0,0,z+.02,R*.93,.075,{o:.022});T(p,0xc98a48,0,0,z+.09,R*.85,.055,{o:.018});for(let i=0;i<9;i++){const a=i*.7+.2;B(p,i%2?0xe0ab68:0x8a5426,Math.sin(a)*R*.97,-Math.cos(a)*R*.97,z+.03+(i%3)*.03,.26,.03,.03,{r:[0,i%2?.35:-.35,a],o:0})}};
 const SC=[0x2563eb,0xef4444,0xec4899,0xfacc15];
 const TM={n_slip(g,lv){nest(g,.16,.44);/* 파마 머리 엄마 새 */const m=G(g,-.05,.03,.52,-.42);E(m,0xfde8c8,0,0,-.08,.3,.27,.3,{o:.026});E(m,0xf472b6,0,-.13,-.22,.2,.17,.17,{o:.014});
   [[-.24,-.02,.2],[-.13,-.06,.31],[.02,-.07,.35],[.16,-.05,.29],[.25,-.01,.17],[-.1,.12,.32],[.1,.12,.32],[-.27,.02,.05],[.27,.02,.04]].forEach(a=>ball(m,0x5b3420,a[0],a[1],a[2],.115,{o:.02}));[[-.13,-.15,.35],[.03,-.165,.39],[.16,-.14,.33]].forEach(a=>E(m,0x8a5636,a[0],a[1],a[2],.045,.02,.035,{o:0}));
   [-1,1].forEach(q=>{E(m,W0,q*.105,-.25,.045,.07,.035,.075,{o:.01});E(m,INK,q*.095,-.283,.035,.038,.02,.045,{o:0});B(m,INK,q*.11,-.285,.135,.15,.03,.036,{r:[0,q*-.5,0],o:0});E(m,0xfb7185,q*.2,-.215,-.06,.05,.02,.035,{o:0})});K(m,0xf59e0b,0,-.32,-.04,.055,.13,{r:[PI/2,0,0],o:.015});
   const s=lv>=2?1.12:.96;slipper(g,.45,.08,.92,s,SC[lv-1],[.6,.12,-.36]);E(g,0xfde8c8,.34,-.04,.54,.09,.09,.17,{r:[0,.35,0],o:.02});if(lv>=3){slipper(g,-.52,.08,.84,.95,SC[lv-1],[.6,-.12,.42]);E(g,0xfde8c8,-.41,-.04,.5,.08,.09,.16,{r:[0,-.4,0],o:.02})}
   if(lv>=4){[-1,1].forEach(q=>X(g,RD,q*.0+.0,-.44,.26,SH.star(.13),.05,{r:[1,0,0],o:.018}))}},
  n_claw(g,lv){const c=[0xf472b6,0xa855f7,0x3b82f6,0xf59e0b][lv-1],c2=new THREE.Color(c).multiplyScalar(.7).getHex();B(g,c2,0,0,.12,.78,.64,.24,{o:.028});B(g,c,0,0,.26,.8,.66,.06,{o:.02});B(g,0xe0f2fe,0,.02,.3,.68,.54,.02,{o:0});
   /* 조종간과 단추 */const j=G(g,0,-.37,.2,-.0);B(j,0xfef3c7,0,0,0,.52,.14,.12,{o:.02});C(j,0x334155,-.13,-.0,.12,.018,.018,.14,{o:.01});ball(j,RD,-.13,-.0,.21,.055,{o:.014});E(j,0x22c55e,.05,-.01,.065,.045,.045,.025,{o:.01});E(j,GO,.17,-.01,.065,.045,.045,.025,{o:.01});
   /* 인형들 */[[-.2,-.13,0xfde047],[.02,-.17,0x7dd3fc],[.22,-.1,0xf9a8d4],[-.1,.09,0x86efac],[.14,.12,0xfdba74]].forEach((a,i)=>{const m=G(g,a[0],a[1],.4,-.5,0,(i%3-1)*.3);E(m,a[2],0,0,0,.135,.125,.13,{o:.018});[-1,1].forEach(q=>E(m,INK,q*.045,-.118,.025,.02,.012,.026,{o:0}));K(m,0xf97316,0,-.14,-.02,.028,.06,{r:[PI/2,0,0],o:0})});
   /* 기둥과 지붕 틀(위가 뚫려 안이 보임) */[-1,1].forEach(q=>[-1,1].forEach(r=>C(g,W0,q*.36,r*.29+.01,.56,.028,.028,.56,{o:.016})));[-1,1].forEach(q=>{B(g,c,0,q*.29+.01,.85,.8,.085,.09,{o:.022});B(g,c,q*.36,.01,.85,.085,.5,.09,{o:.02})});[-.27,-.135,0,.135,.27].forEach((x,i)=>E(g,i%2?W0:0xfde047,x,-.325,.86,.03,.02,.03,{o:0}));/* 집게가 매달린 문틀 */[-1,1].forEach(q=>B(g,c,q*.36,.29,1.1,.085,.085,.5,{o:.02}));B(g,c,0,.29,1.36,.8,.1,.1,{o:.022});B(g,0x475569,0,.2,1.36,.3,.12,.07,{o:.014});
   if(lv>=4){const s=G(g,0,.3,1.0,.9);X(s,GO,0,.34,.0,SH.star(.2),.06,{o:.022})}}};
 const claw=(g,open,c)=>{C(g,0x475569,0,0,.12,.1,.075,.1,{o:.02});ball(g,c||RD,0,0,.02,.1,{o:.02});for(let i=0;i<3;i++){const a=i*PI*2/3+PI/2,q=G(g,0,0,0,0,0,a),w=open?.27:.2;L(q,0xcbd5e1,[[.06,0,0],[w,0,-.08],[w+.02,0,-.24],[w-.1,0,-.36]],.032,{o:.018})}};
 const LM=()=>new THREE.MeshLambertMaterial({vertexColors:true}),OM=()=>new THREE.MeshBasicMaterial({color:INK,side:THREE.BackSide}),GC={},geo=(k,f)=>GC[k]||(GC[k]=(()=>{const g=new THREE.Group();f(g);return NB.merge(g)})()),put=(p,q)=>{if(q.l){const m=new THREE.Mesh(q.l,LM());m.castShadow=true;p.add(m)}if(q.o)p.add(new THREE.Mesh(q.o,OM()));return p};
 const mesh=(k,f)=>put(new THREE.Group(),geo(k,f));
 function tw(b,lv){lv=Math.max(1,Math.min(4,lv||1));const g=mesh(b.id+lv,q=>{const f=G(q,0,0,.1);f.scale.setScalar(b.id==='n_claw'?.9:.94);TM[b.id](f,lv);/* 다른 타워와 같은 육각 돌판 */[[.54,.1,0x475569,.05],[.48,.03,0x64748b,.105]].forEach(a=>{const m=new THREE.Object3D(),h=GC['hx'+a[0]]||(GC['hx'+a[0]]=new THREE.CylinderGeometry(a[0],a[0]*1.05,a[1],6).rotateY(PI/6).rotateX(PI/2));m.userData={g:h,c:a[2],w:a[1]>.05?.02:0};m.position.z=a[3];q.add(m)})});const sh=new THREE.Mesh(tw.sh||(tw.sh=(()=>{const c=new THREE.CircleGeometry(.68,24);c.userData.cached=1;return c})()),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.24,depthWrite:false}));sh.position.z=.012;sh.name='nbsh';g.add(sh);if(b.id==='n_claw'){for(let i=0;i<(lv>=3?2:1);i++){const c=mesh('claw0',q=>{claw(q,1);C(q,0x64748b,0,0,.24,.022,.022,.16,{o:.01})});c.scale.setScalar(lv>=3?.62:.72);c.position.set(lv>=3?(i?.17:-.17):0,.14,.95);c.name='n24c'+i;g.add(c)}}return g}
 {const _m=mkTowerMesh;mkTowerMesh=function(b,lv){return b&&b.n24&&TM[b.id]?tw(b,lv):_m.apply(this,arguments)};const _t=towerMesh3;towerMesh3=function(b){return b&&b.n24&&TM[b.id]?tw(b,N24._lv||1):_t.apply(this,arguments)}}
 /* 글자 표(맛집·대기 번호): 한 번만 그려 같이 씀 */const TX={};function tag(s,c,w){const k=s+c;if(TX[k])return TX[k];const cv=document.createElement('canvas');cv.width=w?192:96;cv.height=96;const x=cv.getContext('2d'),W=cv.width;x.lineWidth=9;x.strokeStyle='#1a1626';x.fillStyle=c;x.beginPath();x.moveTo(24,8);x.arcTo(W-8,8,W-8,88,18);x.arcTo(W-8,88,8,88,18);x.arcTo(8,88,8,8,18);x.arcTo(8,8,W-8,8,18);x.closePath();x.fill();x.stroke();x.fillStyle=c==='#ffffff'?'#e11d48':'#ffffff';x.font='900 58px "Noto Sans KR",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(s,W/2,52);const t=new THREE.CanvasTexture(cv);return TX[k]=t}
 const spr=(p,n,s,c,w,sc,z)=>{let q=p.getObjectByName(n);if(!q){q=new THREE.Sprite(new THREE.SpriteMaterial({map:tag(s,c,w),depthTest:false,transparent:true}));q.geometry.userData.cached=1;q.name=n;q.renderOrder=29;p.add(q)}const k=1/p.scale.y;q.scale.set(sc*(w?2:1)*k,sc*k,1);q.position.set(0,z*.35*k,z*k);return q},off=(p,n)=>{const q=p.getObjectByName(n);if(q)q.visible=false};
 const PL={},pool=(k,mk)=>{const a=PL[k]||(PL[k]={l:[],i:0});let m=a.l[a.i++];if(!m){m=mk();Sc.add(m);a.l.push(m)}m.visible=true;return m};
 {const _x=syncExtras;syncExtras=function(p,dt){const r=_x.apply(this,arguments);try{draw(p)}catch(e){if(!draw.e){draw.e=1;console.error('n24',e)}}return r}}
 function draw(p){for(const k in PL){PL[k].i=0;PL[k].l.forEach(m=>m.visible=false)}const t=S.t;
  for(const s of p.slps||[]){const m=pool('slip'+Math.min(4,s.lv)+(s.big?'b':''),()=>mesh('fs'+Math.min(4,s.lv),q=>slipper(q,0,0,0,1,SC[Math.min(4,s.lv)-1])));m.position.set(s.x,BH-s.y,.55);m.scale.setScalar(s.big?1.9:s.w*1.75);m.rotation.set(.35,0,-s.s*4.2)}
  for(const u of p.units){const m=um.get(u.id);if(!m)continue;
   if(u.rd&&u.bur>0){const h=um.get(u.rd.id);if(h){const T=h.userData.top||{y:.4,z:.8},k=h.scale.y,q=Math.min(1,(t-(u.rdT||0))/.3);m.position.set(h.position.x,h.position.y+(T.y*k*.9+.04)*q,h.position.z+T.z*k*1.0*q+Math.sin(PI*q)*.5+.03*Math.abs(Math.sin(t*9)))}}
   if(u.cl){const c=u.cl,k=Math.min(1,(t-c.t)/c.d),z=c.to?(k<.2?k/.2:k>.82?(1-k)/.18:1)*.95:(k<.45?k/.45*.75:k<.62?.75:.75*(1-Math.pow((k-.62)/.38,2))),gr=c.to?k<.86:k<.62,z0=.05+(u.bp.t==='A'?1.1:0);m.position.z=z0+Math.max(0,z);m.rotation.z=Math.sin(t*16)*(c.to?.12:.06);const q=pool('clw'+(gr?0:1),()=>mesh('clw'+(gr?0:1),g=>{claw(g,!gr);C(g,0x64748b,0,0,.5,.026,.026,.72,{o:.014});B(g,0xf472b6,0,0,.92,.4,.26,.16,{o:.026});B(g,0xfde047,0,-.135,.92,.3,.02,.05,{o:0})}));const T=m.userData.top||{y:.4,z:.8},s=m.scale.y;q.position.set(u.x,m.position.y+T.y*s*.6,(gr?m.position.z:z0+.8+(k-.62)*3)+T.z*s+.42);q.scale.setScalar(1.45)}
   else if(m.rotation.z&&u.clU>t)m.rotation.z=0;
   if(u.qs||u.qL)spr(m,'n24n',String(u.qs?7:7+u.qI),'#ffffff',0,.5,1.35).visible=true;else if(m.userData.n24n)off(m,'n24n');m.userData.n24n=!!(u.qs||u.qL)}
  p.grid.forEach((r,y)=>r.forEach((q,x)=>{if(!q)return;const m=tm.get(y*16+x);if(q.n24e){const e=q.n24e,k=Math.max(0,1-(e.at-t)/7),g=pool('egg',()=>mesh('egg',h=>{T(h,0xb7793f,0,0,.02,.2,.055,{o:.02});E(h,0xbae6fd,0,0,.17,.19,.18,.23,{o:.026});[[-.08,.2],[.07,.27],[.02,.12],[-.03,.33]].forEach(a=>E(h,0x7c5a3a,a[0],-.165+Math.abs(a[1]-.17)*.35,a[1],.03,.02,.03,{o:0}))}));g.position.set(cellX(x,y),BH-cellY(y)+.04,(q.bp.id==='wall'?.62:.95));g.scale.setScalar(1.15+.1*k);const w=k>.55?Math.sin(t*34)*.16*k:Math.sin(t*3)*.05;g.rotation.set(-.35,w,0);const c=g.children[0].material;c.emissive.setHex(k>.65&&Math.sin(t*14)>0?0xb91c1c:0)}
   if(!m)return;if(q.n24q)spr(m,'n24s','맛집','#e11d48',1,.42,1.5).visible=true;else if(m.userData.n24s)off(m,'n24s');m.userData.n24s=!!q.n24q;
   if(q.bp.id==='n_claw'){const busy=t-(q.shT||-9)<1.2;for(let i=0;i<2;i++){const c=m.getObjectByName('n24c'+i);if(c)c.position.z=.95+.04*Math.sin(t*2+i*2)}}}))}
 N24.mesh=mesh;N24.TM=TM;
})();
