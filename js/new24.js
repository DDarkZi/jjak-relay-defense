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
  {id:'n_oxp',n:'무임승차 등쪼기새',c:240,hp:260,sp:1.55,t:'G',dm:1,inc:12,hop:{R:1.15,sl:.12},ic:'🚌',col:0x8a6242,talk:['저 앞까지만 태워 주세요~','기사님, 여기요!','내릴게요… 아, 아직요!'],x:'무임승차: 큰 땅 새 머리에 올라타 같이 가요(타는 동안 안 맞음) · 태운 새는 조금 느려져요 · 태운 새가 쓰러지면 엉덩방아를 찧고 다른 새로 갈아타요',fl:'진짜 소등쪼기새도 소 등에 타고 다녀요. 차비는… 등 긁어 드릴게요.'},
  {id:'n_spoon',n:'맛집 웨이팅 저어새',c:700,hp:950,sp:1.05,t:'G',dm:2,inc:36,que:{R:1.9,d:3.4,ev:7,q:1.7,n:6,go:.8,gd:2.4},ic:'🥄',col:0xf1f5f9,talk:['여기가 그 맛집이야?','한 시간쯤은 기다리지!','사진부터 찍고 먹자'],x:'줄 서기: 가장 비싼 타워를 맛집으로 알고 줄을 서요 · 뒤따르는 땅 새도 같이 줄을 서고, 그 타워는 손님 받느라 멈춰요 · 3.4초 뒤 입장! 하며 우르르 달려요 · 저어새를 먼저 잡으면 줄이 흩어져요',fl:'부리가 숟가락이라 숟가락은 안 챙겨도 돼요. 대기 번호는 7번.'},
  {id:'n_cuck',n:'무단전입 뻐꾸기',c:480,hp:480,sp:1.35,t:'A',dm:1,inc:24,cuk:{R:1.25,n:2,ev:2.6,h:7,k:.55},ic:'📦',col:0x7b8794,talk:['집 보러 왔어요~','여기 햇볕 잘 드네?','우리 애 좀 부탁해요!'],x:'무단전입: 벽 둥지에 몰래 알을 낳고 가요(2개까지) · 7초 안에 그 둥지를 철거하지 않으면 거기서 새끼 뻐꾸기가 걸어 나와요',fl:'진짜 뻐꾸기도 남의 둥지에 알을 낳아요. 전입신고는 안 했어요.'},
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
  if(best){u.rd=best;best.rdB=u;u.rdT=S.t;stat('hop');if(V(p))say(u,(u.rdN=(u.rdN||0)+1)>1?'환승입니다~':'좀 탈게요~')}}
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
  let s=u.qI*.5,R=q.R,x=R[0][0],y=R[0][1];for(let i=1;i<R.length&&s>0;i++){const d=Math.hypot(R[i][0]-x,R[i][1]-y)||.01,k=Math.min(1,s/d);x+=(R[i][0]-x)*k;y+=(R[i][1]-y)*k;s-=d}const dx=x-u.x,dy=y-u.y,d=Math.hypot(dx,dy),m=Math.min(d,1.8*dt);if(d>.01){u.x+=dx/d*m;u.y+=dy/d*m}}
 /* 📦 무단전입 */
 function cukT(p,u,b,dt){const K=b.cuk;if((u.ckN||0)>=K.n)return;u.ckT=(u.ckT??.8)-dt;if(u.ckT>0||stuck(u))return;u.ckT=.25;let best=null,bd=K.R,bw=0;for(let y=1;y<ROWS-1;y++)for(let x=0;x<COLS;x++){const t=p.grid[y][x];if(!t||!t.bp||t.dune||t.fun||t.ice||t.n24e||t.carrier)continue;const w=t.bp.id==='wall'?1:0,d=Math.hypot(cellX(x,y)-u.x,cellY(y)-u.y);if(d>K.R)continue;if(w>bw||(w===bw&&d<bd)){bw=w;bd=d;best=t}}
  if(!best)return;u.ckN=(u.ckN||0)+1;u.ckT=K.ev;best.n24e={at:S.t+K.h,h:Math.round((u.mh||b.hp)*K.k),o:u.owner};stat('egg');if(V(p)){say(u,'몰래 전입!');sfx('lay')}}
 function eggT(p){if(p.n24T>S.t)return;p.n24T=S.t+.1;const L=[];p.grid.forEach((r,y)=>r.forEach((t,x)=>{if(t&&t.n24e){L.push([t,x,y]);const e=t.n24e;if(S.t<e.at||t.carrier)return;t.n24e=null;
   const f=NBR[y&1].map(([a,c])=>[x+a,y+c]).filter(([a,c])=>a>=0&&a<COLS&&c>=1&&c<ROWS-1&&!p.grid[c][a]&&(!NEST||NEST.m[c][a])).map(([a,c])=>[a,c,bfs(p.grid,a,c)]).filter(z=>z[2]).sort((a,c)=>c[2].length-a[2].length)[0];if(!f)return;const u=spawnAt(p,UB.n_cuckb,e.o,e.h,cellX(f[0],f[1]),cellY(f[1]),{mig:1,mh:e.h,src:'n_cuck'});stat('hatch');if(V(p)){say(u,'여기 우리 집인데요?');sfx('hatch',{to:'chick'});artFx('smoke',{x:u.x,y:BH-u.y,r:.4,col:0xffffff})}}}));
  /* 알이 있던 둥지를 철거하면 퇴거 */const K=p.n24E||[];for(const[t,x,y]of K)if(t.n24e&&p.grid[y][x]!==t&&!L.some(z=>z[0]===t)){t.n24e=null;stat('evict');if(V(p))try{popAt(cellX(x,y),cellY(y),.8,'퇴거 완료!','hn')}catch(e){}}p.n24E=L}
 /* ---------- 타워 ---------- */
 const TW=[
  {id:'n_slip',n:'엄마 슬리퍼 둥지',c:180,d:26,r:3.3,cd:1.9,ic:'🩴',col:0xf472b6,lvn:['엄마 슬리퍼 둥지','왕슬리퍼 둥지','두 짝 슬리퍼 둥지','등짝 스매싱 둥지'],x:'슬리퍼가 곧게 날아갔다가 돌아와요 · 가는 길, 오는 길 두 번 맞아요 · 길게 곧은 길 끝에 두면 좋아요 · Lv.2 슬리퍼가 커짐 · Lv.3 두 짝을 던짐 · Lv.4 세 번째마다 초대형 등짝 스매싱',fl:'도망가 봐야 소용없어요. 엄마 슬리퍼는 돌아오니까.'},
  {id:'n_claw',n:'인형뽑기 둥지',c:280,d:60,r:2.8,cd:6.5,ic:'🧸',col:0xfb7185,back:4,lvn:['인형뽑기 둥지','단골 인형뽑기','쌍집게 인형뽑기','뽑기왕 둥지'],x:'맨 앞 새를 집어 온 길로 4칸 되돌려 놓아요 · 세 번째마다 놓쳐요(대신 떨어져서 2.5배로 아파요) · 무거운 새와 밀리지 않는 새는 못 들고 떨어뜨리기만 해요 · Lv.2 5칸 · Lv.3 두 마리씩 · Lv.4 절대 안 놓치고 7칸',fl:'한 판만 더 하면 진짜 뽑을 것 같은데…'}];
 TW.forEach(t=>{t.nox=1;t.n24=1;TB[t.id]=t;N24.T[t.id]=t;NM[t.id]=[t.n,t.fl,t.n];try{Object.assign(DXT,{n_slip:'splash',n_claw:'spec,kb'})}catch(e){}});
 N24.ok=id=>{if(!N24.on||!S||S.duo||S.net)return false;const d=S.stg&&S.stg.d;if(!d)return N24.vs;return d.mode==='egg'?false:d.mode?true:N24.TW[d.c%2]===id};
 function buildBtn(){if(N24._b||!TB.net||!TB.net.el||!TB.net.el.after)return;N24._b=1;let a=TB.net.el;TW.forEach(t=>{const e=document.createElement('button');e.classList.add('tr-'+tierOf(t.c));e.innerHTML=`<i>${t.ic}</i><span>${t.n}</span><u>${t.c}G</u>`;e.style.display='none';e.onclick=()=>{if(e._lp){e._lp=0;return}sel=sel===t?null:t;view=0;insp=null;ui()};lpBind(e,()=>infoTip(t,1));a.after(e);a=e;t.el=e})}
 try{buildBtn()}catch(e){console.error(e)}
 {const _u=ui;ui=function(){const r=_u.apply(this,arguments);try{const me=S&&S.pl[0];if(me)TW.forEach(t=>{const e=t.el;if(!e)return;const on=N24.ok(t.id);e.style.display=on?'':'none';if(!on){if(sel===t)sel=null;return}e.classList.toggle('sel',sel===t);e.classList.toggle('off',me.gold<tcost(me,t));if(!t._q&&!S.sim&&SHQd){t._q=1;SHQ.unshift('t_'+t.id)}})}catch(e){}return r}}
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
 N24.upR=upR;
})();
