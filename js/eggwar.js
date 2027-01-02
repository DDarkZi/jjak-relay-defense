/* 🥚 v39.0 1대1 '알 훔치기'(사용자 12-25 "상대방 둥지의 알을 훔치는 것 · 맵을 자연스럽게 붙이고 · 오른쪽 미니맵 빈 공간까지 전부 게임 맵으로"). 회의 docs/meetings/2026-12-25-알훔치기.md
   v39.1부터 메인 화면 '알 훔치기' 카드로 들어감(사용자 12-25, 수상한 알·무한 카드 자리). 끄기 ?egw=0. 난이도 창에서 판을 고름: 1 넓은 판(상점 아래) · 2 긴 판(상점 오른쪽). 컴퓨터 상대만(온라인은 아직)
   - 판: 계산은 지금처럼 두 사람 판을 따로 하고, 그림만 상대 판을 180도 돌려 위에 붙임. 상대 칸 (c,r) = 내 판 좌표의 (COLS-1-c, -r-1) → 육각 칸이 빈틈없이 이어짐
   - 둥지는 판 끝 줄 가운데 한 칸. 길 찾기는 둥지 판(NEST)을 빌림(NEST.two=1), ent = 가운데 줄 모든 칸
   - 새가 둥지에 닿으면 알을 들고(u.egb 개) 가운데로 되돌아 뜀. 가운데를 넘어야 훔친 것. 타워는 도둑을 먼저 쏨(prg)
   - 도둑을 잡으면 알이 떨어짐(EGW.dropT초 뒤 저절로 돌아감, 주인이 누르면 바로, 다른 새가 지나가면 주워 감)
   - 둥지마다 알 EGW.N개, 다 잃으면 짐. EGW.T초가 되면 알이 많이 남은 쪽 승, 같으면 다음 한 알. 마지막 EGW.last초는 한 마리가 알을 하나씩 더 듦
   - 지고 있는 쪽 새는 알을 더 묾: 3개 뒤질 때마다 하나씩, 많아야 3개(EGW.mdN·mdM)
   - p.life = 남은 알 비율×100(컴퓨터 판단이 목숨 0~100을 보므로). 알 회복 없음. smoke egw */
const EGW={on:!/[?&]egw=0/.test(typeof location!=='undefined'?location.search:''),sel:0,pend:0,N:20,T:240,last:60,dropT:6,slow:1,
 L:{1:{C:11,R:7,n:'넓은 판'},2:{C:7,R:11,n:'긴 판'}},ai:{N:4.6,M:3.4,H:2.6,X:1.9,Z:1.4,A:1.6},
 want:u=>{const d=u.cp?1:u.bp.dm||1;return(d>=13?5:d>=9?4:d>=4?3:d>=2?2:1)+(S.t>=EGW.T-EGW.last?1:0)+EGW.mad(u.owner)},
 K2:0,D:0,/* 땅 규칙(js/eggland.js): K2 = 두 판이 겹치는 줄 수, D = 그 높이. 0이면 지금처럼 가운데 줄에서 맞닿음 */
 mdN:3,mdM:3,mad:i=>{const a=S.pl[i],b=S.pl[i===0?DUO.opp:0];return EGW.mdN>0?Math.max(0,Math.min(EGW.mdM,Math.floor((b.eggs-a.eggs)/EGW.mdN))):0}/* 지고 있는 쪽 새는 화나서 알을 더 묾: mdN개 뒤질 때마다 하나씩, 많아야 mdM개 */};
/* 판 크기·둥지: start 안에서 판을 만들기 바로 전에 불림(js/game.js) */
EGW.board=function(sim){const k=EGW.pend;if(!k){EGW.K2=EGW.D=0;if(NEST&&NEST.two){NEST=null;setBoard(7,16)}return}
 if(!R&&!sim){const s0=S;S=null;try{init3()}catch(e){console.error(e)}finally{S=s0}}/* 둘레 장식은 네모 판 크기로 한 번 만들어 둠 */
 const{C,R:Q0}=EGW.L[k],zk=typeof EGL!=='undefined'?EGL.zk(k,Q0):0,Q=Q0+zk;EGW.K2=zk*2;EGW.D=EGW.K2*HH;setBoard(C,Q);const m=[],nb=[];for(let r=0;r<Q;r++){m.push(Array(C).fill(1));nb.push(Array(C).fill(r===0||r===Q-1?1:0))}
 const nx=C>>1;NEST={two:k,cx:nx,cy:Q-1,X:cellX(nx,Q-1),Y:cellY(Q-1),R:Q*HH,m,nb,ent:Array.from({length:C},(_,x)=>[x,0]),on:C,eg:[k===1?nx-1:nx,Q-3]};if(zk)EGL.board(zk)};
EGW.up=function(p,x,y){/* 알 들고 가운데 줄로 가는 길 */const g=p.grid,q=[[x,y]],par={},seen=new Set([x+','+y]);for(let i=0;i<q.length;i++){const[a,b]=q[i];if(b<=(NEST.hr||0)){const o=[];let c=[a,b];while(c){o.unshift({x:c[0],y:c[1]});c=par[c[0]+','+c[1]]}o.up=1;return o}
  for(const[dx,dy]of NBR[b&1]){const nx=a+dx,ny=b+dy,k=nx+','+ny;if(nx<0||nx>=COLS||ny<0||ny>=ROWS||seen.has(k)||(g[ny][nx]&&!g[ny][nx].carrier&&!g[ny][nx].ice))continue;seen.add(k);par[k]=[a,b];q.push([nx,ny])}}return null};
EGW.hp=1.25;EGW.hk=.2;EGW.atk=.75;EGW.sd0=3;EGW.sdk=10;EGW.pow=()=>EGW.hp*(1+EGW.hk*S.t/60)*(S.t>EGW.T?EGW.sd0*2**((S.t-EGW.T)/EGW.sdk):1);
(function(){if(typeof DUO==='undefined'||!DUO.on)return;
 const O=DUO.opp,TH=new Map(),isT=()=>!!(S&&S.egw);
 const thief=b=>{let q=TH.get(b);if(!q){q=Object.create(b);q.sp=b.sp*EGW.slow;q.stealth=0;q.over=0;q.bur=null;q.egO=b;TH.set(b,q)}return q};/* 도둑은 숨지 못함(속도 EGW.slow배) */
 const nestN=p=>p.eggs-p.units.reduce((s,u)=>s+(u.egb||0),0)-p.drops.reduce((s,d)=>s+d.n,0);EGW.nestN=nestN;
 const setLife=p=>{p.life=Math.max(0,Math.round(p.eggs/EGW.N*100))};
 /* 도둑 옷: 도중에 새가 바뀌면(알 부화·시조새 착륙) 새 몸에 다시 입힘 */const dress=u=>{if(u.bp.egO)return;u.bp0=u.bp;u.bp=thief(u.bp);u.bur=0/* 알을 들면 땅굴에도 못 숨음 */};
 const letGo=(p,u)=>{if(u.carry)craneDrop(p,u,false)};/* 타워를 든 채 사라지면 그 타워가 영영 안 돌아옴 */
 const grab=(p,u,n)=>{u.egb=(u.egb||0)+n;dress(u);u.path=null;u.pi=0;u.utd=1;if(p.id===0&&!S.sim){try{sfx('alarm')}catch(e){}EGW.fx(p,u,'grab')}else if(!S.sim)EGW.fx(p,u,'grab')};
 const _st=start;start=function(gs){EGW.pend=DUO.pend&&EGW.sel&&(gs||EGW.on)&&!EGW.net()?EGW.sel:0;if(!gs)EGW.off();if(!EGW.pend)EGW.setOv(0);try{const r=_st.apply(this,arguments);if(isT()&&!S.sim){/* js/nest.js start가 둘레 장식을 다시 켜 놓은 것 */try{ART.nestMode&&ART.nestMode(true)}catch(e){}resize()}return r}finally{EGW.pend=0}};
 /* 2인 대전 수치는 이 판 동안만 바꿈(연달아 해도 원래 값을 잃지 않게 한 번만 적어 둠) */EGW.setOv=on=>{if(on&&!EGW.ovS)EGW.ovS=[DUO.ov];if(EGW.ovS)DUO.ov=on?{...(EGW.ovS[0]||{}),mig0:0,late1:1e9,late2:1e9}:EGW.ovS[0];if(!on)EGW.ovS=null};
 EGW.net=()=>typeof NET!=='undefined'&&!!NET.role;
 const _di=duoInit;duoInit=function(){EGW.setOv(EGW.pend);if(EGW.pend){S.egw={k:EGW.pend,st:{},sd:0};[0,O].forEach(i=>{const p=S.pl[i];p.eggs=EGW.N;p.drops=[];S.egw.st[i]=0})}
  const r=_di.apply(this,arguments);if(isT()&&!S.sim)EGW.view();return r};
 /* 둥지에 닿음: 알이 있으면 들고 되돌아 뜀(1을 돌려주면 새가 판에 남음) */
 const _es=escape;escape=function(p,u){if(!isT()||p.eggs===undefined)return _es.apply(this,arguments);const n=Math.min(nestN(p),EGW.want(u));if(n<=0)return letGo(p,u);grab(p,u,n);return 1};
 const home=(p,u)=>{/* 가운데를 넘음: 훔치기 성공 */const L=p.life,n=u.egb,o=S.pl[p.id===0?O:0];p.eggs=Math.max(0,p.eggs-n);S.egw.st[o.id]+=n;if(u.nst)u.nst.eg+=n/* 둥지 성적표(js/nestcard.js) */;letGo(p,u);/* 목숨 훔치기는 여기서도 끔(step 밖이라 8인 값이 쓰여 훔친 쪽 목숨이 어긋남) */const b=u.bp,ls=BAL.lsK;u.bp=u.bp0;BAL.lsK=0;try{_es(p,u)}finally{BAL.lsK=ls}u.bp=b;p.lkR=null;o.stR=null;setLife(p);if(S.egw.sd)p.life=0;if(!S.sim)EGW.fx(p,u,'home',n)};
 const drop=(p,u)=>{if(u.nst)u.nst.ct+=u.egb||0;let c={x:NEST.cx,y:NEST.cy},bd=1e9;for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){if(p.grid[y][x])continue;const d=Math.hypot(cellX(x,y)-u.x,cellY(y)-u.y);if(d<bd){bd=d;c={x,y}}}/* 타워에 가리지 않게 가장 가까운 빈 칸 */p.drops.push({x:cellX(c.x,c.y),y:cellY(c.y),n:u.egb,t:EGW.dropT,a:p.ai?(EGW.ai[diff]||3)*(.7+Math.random()*.6):0});if(!S.sim)EGW.fx(p,u,'drop')};
 EGW.back=(p,d,tap)=>{const i=p.drops.indexOf(d);if(i<0)return;p.drops.splice(i,1);if(!S.sim)EGW.fx(p,d,tap?'tap':'back')};
 const tick=(dt,was)=>{for(const i of[0,O]){const p=S.pl[i];
   for(const u of was[i])if(u.hp<=0&&!p.units.includes(u))drop(p,u);
   p.units=p.units.filter(u=>{if(!u.egb||u.hp<=0)return true;/* 막 쓰러진 도둑은 못 넘음(다음 순간 알을 떨어뜨림) */dress(u);const fly=u.bp.t==='A'&&!(u.gr>0);
    const hy=cellY(EGW.fr||NEST.hr||0);/* 결승선 줄(js/eggidea.js 3번이 막판에 옮김, 평소 0) */if(fly?u.y<=hy+.05:(u.path&&u.path.up&&u.pi>=u.path.length)||u.y<=hy+.02){home(p,u);return false}
    if(u.bp.t==='G'&&(!u.path||!u.path.up)){const c=nearCell(u.x,u.y),q=EGW.up(p,c.x,c.y);if(q){u.path=q;u.pi=0}}return true});
   for(const d of p.drops.slice()){d.t-=dt;if(d.a&&(d.a-=dt)<=0){EGW.back(p,d,1);continue}if(d.t<=0){EGW.back(p,d);continue}
    const u=p.units.find(u=>u.owner!==i&&!u.egb&&u.rl!=='a'&&u.hp>0&&!(u.bur>0)&&Math.hypot(u.x-d.x,u.y-d.y)<.5);if(u){p.drops.splice(p.drops.indexOf(d),1);grab(p,u,d.n)}}}
  const e=S.egw,a=S.pl[0],b=S.pl[O];
  const mw=EGW.mad(0)?1:EGW.mad(O)?2:0;if(mw&&!((e.md||0)&mw)){e.md=(e.md||0)|mw;if(!S.sim)stgBan(EGW.mad(0)?'우리 새가 화났어요!':'상대 새가 화났어요!',EGW.mad(0)?'뒤지는 동안 알을 더 많이 물어 와요':'상대가 뒤지는 동안 알을 더 많이 물어 가요')}/* 내 쪽·상대 쪽 한 판에 한 번씩만 알림 */
  if(!e.lw&&S.t>=EGW.T-EGW.last){e.lw=1;if(!S.sim){stgBan('막판 1분!','새가 알을 하나씩 더 들고 가요');sfx('alarm',{mul:2})}}
  if(!e.sd&&S.t>=EGW.T){if(a.eggs===b.eggs){e.sd=1;if(!S.sim){stgBan('동점!','다음 알을 훔치면 이겨요! <br>새가 점점 세져요');sfx('alarm',{mul:3})}}else{(a.eggs<b.eggs?a:b).life=0;e.to=1}}};
 /* 헷갈린(스컹크) 하늘 도둑: 뒤로 = 둥지 쪽(원래 코드는 위로 보내서 오히려 빨리 달아남) */
 const _cf=cnfMove;cnfMove=function(u,b,sp,dt){if(u.egb&&b.t==='A'){u.y=Math.min(NEST.Y,u.y+sp*.7*dt);return}return _cf.apply(this,arguments)};
 /* 도둑을 복사한 새(메추라기)는 도둑 옷을 벗고 나옴 */
 const _sa=spawnAt;spawnAt=function(t,b,...r){return _sa.call(this,t,b.egO||b,...r)};
 /* 알파고 '사람 설계도'는 7×16 칸 번호라 이 판에선 쉼(넓은 판에서 게임이 멈췄음) */
 const _hb=hbBuild;hbBuild=function(){return NEST&&NEST.two?null:_hb.apply(this,arguments)};const _hu=hbUp;hbUp=function(){return NEST&&NEST.two?null:_hu.apply(this,arguments)};
 const _s=step;step=function(dt){if(!isT())return _s.apply(this,arguments);if(duoHeld()||over)return _s.apply(this,arguments);
  const was={0:S.pl[0].units.filter(u=>u.egb),[O]:S.pl[O].units.filter(u=>u.egb)};if(!S.sim)VWH=p=>{const o=p.id===O;view=o?O:0;EGW.M=o};
  try{_s.apply(this,arguments)}finally{VWH=null;EGW.M=false;if(!S.sim)view=0}if(!over&&S.cdn<=0)tick(dt,was)};
 /* 새로 보내는 새가 시간이 갈수록 세짐: hp 처음 배율, hk 1분마다 늘어나는 비율(2분 뒤 타워가 다 막아 알이 안 움직이던 것) · 동점 연장은 sd0배에서 시작해 sdk초마다 두 배 → 60초 안에 끝남. 두 쪽 똑같이 적용 */
 const _sp=spawn;spawn=function(t,b,ow,hp,ex){if(!isT()||hp!==undefined)return _sp.apply(this,arguments);const n=t.units.length,q=_sp.apply(this,arguments),k=EGW.pow();for(let i=n;i<t.units.length;i++){const u=t.units[i];if(u.bp.talk)u.tkN=9;/* 판이 좁아 새 말풍선은 끔 */u.mh=(u.mh||u.hp)*k;u.hp*=k}return q};
 /* 컴퓨터 판단(돈·체력 보너스 아님): 동점 연장이거나 막판에 지고 있으면 지키기만 하지 않고 가진 돈으로 새부터 보냄 */
 const _ai=aiTick;aiTick=function(p){if(isT()&&p.cfg&&S.t>=EGW.T-EGW.last&&(S.egw.sd||p.eggs<S.pl[p.id===0?O:0].eggs)&&Math.random()<EGW.atk&&buyU(p,phaseG(p),true))return;return _ai.apply(this,arguments)};
 /* 컴퓨터 미로: 이 판 크기에 맞춘 가로 뱀(원래 설계도는 7×16용) */
 const _mz=mazeOrder;mazeOrder=function(p){if(!(NEST&&NEST.two))return _mz.apply(this,arguments);if(p.mzo)return p.mzo;const o=[],fl=Math.random()<.5;for(let r=2,i=0;r<=ROWS-2;r+=2,i++)for(let x=0;x<COLS;x++)if(x!==((i%2===0)===fl?COLS-1:0))o.push([x,r]);p.mzK='hsnake';p.mzName='가로 뱀';p.mzDem=false;return p.mzo=o};
 /* ---------- 상대 판 효과를 위쪽 판 자리로 옮기기(계산하는 동안만 EGW.M) ---------- */
 const PX=new WeakMap();EGW.px=u=>{let q=PX.get(u);if(!q){q=Object.create(u,{x:{get(){return COLS+.5-u.x}},y:{get(){return EGW.D-u.y}},shb:{get(){return u.shb},set(v){u.shb=v}},wgfx:{get(){return u.wgfx},set(v){u.wgfx=v}}});PX.set(u,q)}return q};
 const mx=x=>COLS+.5-x,my=y=>2*BH-EGW.D-y,mU=u=>u&&u.bp&&u.x!==undefined?EGW.px(u):u;
 /* 한 번만 뒤집기: 안쪽 그림 함수가 PXS·artFx를 다시 불러도 또 뒤집지 않게 */const one=f=>{const m=EGW.M;EGW.M=false;try{return f()}finally{EGW.M=m}};
 const _a=artFx;artFx=function(n,a){/* 조금 뒤에 뜨는 그림(부화·착륙)은 계산이 끝난 다음이라 새가 어느 판인지 봄 */const late=!EGW.M&&a&&a.u&&n!=='bird'&&isT()&&!S.sim&&S.pl[O].units.includes(a.u);if((EGW.M||late)&&a){a={...a};if(a.x!=null)a.x=mx(a.x);if(a.y!=null)a.y=my(a.y);if(a.tx!=null)a.tx=mx(a.tx);if(a.ty!=null)a.ty=my(a.ty);if(n==='flame')a.a+=Math.PI;if(a.pts)a.pts=a.pts.map(q=>[mx(q[0]),my(q[1]),q[2]]);if(a.u)a.u=mU(a.u)}return one(()=>_a.call(this,n,a))};
 if(typeof PXS!=='undefined'&&PXS.play){const f=PXS.play;PXS.play=function(n,x,y,...r){return EGW.M?one(()=>f.call(this,n,mx(x),my(y),...r)):f.apply(this,arguments)}}
 if(typeof PFX!=='undefined'&&PFX.play){const f=PFX.play;PFX.play=function(n,x,y,...r){return EGW.M?one(()=>f.call(this,n,mx(x),my(y),...r)):f.apply(this,arguments)}}
 if(typeof popTxt==='function'){const f=popTxt;popTxt=function(u,...r){return EGW.M?one(()=>f.call(this,mU(u),...r)):f.call(this,u,...r)}}
 if(typeof dmgPop==='function'){const f=dmgPop;dmgPop=function(u,...r){if(EGW.M)return;return f.call(this,u,...r)}}
 if(typeof popAt==='function'){const f=popAt;popAt=function(x,y,...r){return EGW.M?undefined:f.call(this,x,y,...r)}}
 {const f=beamU;beamU=function(a,b,c){return EGW.M?one(()=>f.call(this,mU(a),mU(b),c)):f.apply(this,arguments)}}
 {const S0=typeof SFX!=='undefined'&&SFX.play;if(S0)SFX.play=function(n){if(EGW.M&&!/leak|steal/.test(n))return;return S0.apply(this,arguments)}}
 /* 두 판을 한 번에 그림: 그리는 동안만 내 판에 상대 판의 타워·새를 음수 줄로 더함 */
 const TX=new WeakMap(),tpx=t=>{let q=TX.get(t);if(!q){q=Object.create(t,{carrier:{get(){return t.carrier&&EGW.px(t.carrier)}},kick:{get(){return t.kick},set(v){t.kick=v}}});TX.set(t,q)}return q};
 const _y=sync3;sync3=function(dt){if(!isT()||S.sim)return _y.apply(this,arguments);view=0;const p=S.pl[0],o=S.pl[O],G=p.grid,U=p.units,g=G.slice();
  g.forEach=function(f){G.forEach((r,y)=>f(y<EGW.K2?r.map(t=>t&&t.gh?tpx(t.own):t):r,y,g));for(let r=EGW.K2;r<ROWS;r++)f(o.grid[r].map(t=>t?tpx(t):t).reverse(),EGW.K2-r-1,g)};p.grid=g;p.units=U.concat(o.units.map(EGW.px));
  try{_y.apply(this,arguments)}finally{p.grid=G;p.units=U}try{EGW.draw(dt||0)}catch(e){if(!EGW.er){EGW.er=1;console.error(e)}}};for(const k in _y)sync3[k]=_y[k];
})();
EGW.tile=(c,r,inB)=>{if(!inB)return[.36,.44,.42];if(EGW.K2&&r>=0&&r<EGW.K2)return EGL.tile(c,r);const me=r>=0,q=me?r:EGW.K2-r-1;if(q===ROWS-1&&Math.abs(cellX(c,r)-(COLS+.5)/2)<.6)return[1,.84,.5];if(q===0)return me?[.95,.95,.85]:[1,.86,.78];if(q===ROWS-1)return me?[.62,.64,.62]:[.72,.5,.48];const d=(r+c)%2?0:.07;return me?[.76+d,.76+d,.78+d]:[.88+d,.64+d,.6+d]};
/* 카메라: 두 판이 화면에 꽉 차게(살짝 기울임) */
EGW.cam=function(w,h){try{const g=$('game'),q=document.querySelector('#game main');g.style.setProperty('--egt',(q.getBoundingClientRect().top-g.getBoundingClientRect().top)+'px')}catch(e){}const a=w/h,v=new THREE.Vector3(),W=COLS+.5,H=2*BH-EGW.D;Cam.aspect=a;let xk=1;
 const set=(z,k,cy)=>{Cam.position.set(W/2*k,cy-z*.13,z);Cam.lookAt(W/2*k,cy-.1,0);Cam.updateProjectionMatrix();Cam.updateMatrixWorld()},ext=k=>{let X=0,T=-9,B=9;for(const[x,y]of[[-.05,-.12],[W+.05,-.12],[-.05,H+(NEST.two===1?.62:.5)],[W+.05,H+(NEST.two===1?.62:.5)]]){v.set(x*k,y,0).project(Cam);X=Math.max(X,Math.abs(v.x));T=Math.max(T,v.y);B=Math.min(B,v.y)}return[X,T,B]};
 let z=20,cy=H/2;for(let i=0;i<14;i++){set(z,xk,cy);const[X,T,B]=ext(xk),hs=(T-B)/2;z*=Math.max(hs,X)/.995;cy+=(T+B)/2*hs*0+((T+B)/2)*z*Math.tan(Cam.fov*Math.PI/360);if(i>4&&X<.98)xk=Math.min(1.35,xk*(.995/X)**.7)}
 XK=xk;Sc.scale.x=XK;set(z,xk,cy)};
/* ---------- 화면 ---------- */
EGW.egg=(c='#FFF7E0')=>`<svg class="eggi" viewBox="0 0 40 48"><path d="M20 3c9 0 17 14.5 17 25a17 17 0 0 1-34 0C3 17.5 11 3 20 3z" fill="${c}" stroke="#000" stroke-width="4"/><path d="M12 15c1.5-3.5 4-6 6.5-6.5" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg>`;
EGW.off=function(){const g=$('game');if(!g||!g.classList)return;if(EGW.gp){Sc.remove(EGW.gp);EGW.gp.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});EGW.gp=null}/* 판마다 새로 그린 그림도 지움(전엔 한 판에 9장씩 쌓였음) */(EGW.junk||[]).forEach(t=>t.dispose());EGW.junk=[];if(EGW.skP){const k=$('skb');EGW.skP.append(k);EGW.skP=null}if(EGW.nxP){const n=$('nxt');if(n)EGW.nxP.append(n);EGW.nxP=null}if(EGW.mk3){EGW.mk3.visible=false;Sc.remove(EGW.mk3);EGW.mk3=null}EGW.dn=null;g.classList.remove('egw','egw1','egw2');document.querySelectorAll('.egn,#egI,#egT').forEach(e=>e.remove())};
EGW.view=function(){const g=$('game');g.classList.add('egw','egw'+S.egw.k);g.classList.remove('swp');try{ART.nestMode&&ART.nestMode(true)}catch(e){}
 const k=$('skb');if(k&&!EGW.skP){EGW.skP=k.parentNode;(S.egw.k===2?document.querySelector('#game footer'):document.querySelector('#game .bar')).append(k)}
 /* 머리줄 왼쪽 = 안내 자리(다음 할 일·안내 말·타워 이름표가 모두 여기에 나옴 → 판을 안 가림), 시계는 두 이름 칸 사이, 인컴은 돈 옆 */
 const hd=document.querySelector('#game header'),bar=document.querySelector('#game .bar');EGW.nx=()=>{const n=$('nxt');if(n&&n.parentNode!==hd){EGW.nxP=bar;hd.prepend(n)}};EGW.nx();
 if(!$('egI')){const i=document.createElement('span');i.id='egI';i.innerHTML='<small>인컴</small><b></b>';bar.insertBefore(i,bar.children[1]||null)}
 if(!$('egT')){const t=document.createElement('b');t.id='egT';const w=document.querySelector('#duoV>i');if(w)w.append(t)}
 const m=document.querySelector('#game main');for(const w of['op','me']){const e=document.createElement('div');e.className='egn '+w;m.append(e)}
 {const t=$('t2');if(t)t._e2=null}EGW.nests();try{resize()}catch(e){console.error(e)}duoHud(1);
 /* 규칙이 바뀌어서(v39.2) 해 본 사람에게도 새 안내를 세 번 */const nk=typeof NST!=='undefined'&&NST.live&&NST.live()?'egnN':typeof EGN!=='undefined'&&EGN.on?'eg3N':'egwN';if(!(SV[nk]>2)){SV[nk]=(SV[nk]||0)+1;setTimeout(()=>{if(S&&S.egw&&!over)stgBan('알을 훔쳐라!','새가 상대 알을 물고 <br>가운데 줄을 넘으면 성공')},900)}};
/* 둥지 두 개 + 떨어진 알 자리 */
EGW.nests=function(){const G=EGW.gp=new THREE.Group(),std=(c,o)=>new THREE.MeshStandardMaterial({color:c,roughness:.75,...(o||{})}),bk=new THREE.MeshBasicMaterial({color:0x15101f,side:THREE.BackSide});
 const eg=new THREE.SphereGeometry(.165,16,12);eg.scale(1,1,1.28);eg.userData.cached=1;EGW.g3={eg,bk,em:[std(0xe8cf98),std(0xe89a86)]};
 EGW.mk=(i,s=1)=>{const q=new THREE.Group(),a=new THREE.Mesh(eg,EGW.g3.em[i]),b=new THREE.Mesh(eg,bk);b.scale.setScalar(1.3);q.add(b,a);q.scale.setScalar(s);return q};
 EGW.ns=[0,1].map(i=>{const n=new THREE.Group(),y=i?BH-EGW.D+NEST.Y:BH-NEST.Y;n.position.set(i?COLS+.5-NEST.X:NEST.X,y,0);const bo=new THREE.Mesh(new THREE.TorusGeometry(.5,.17,8,22),std(0x9a6633)),bl=new THREE.Mesh(new THREE.TorusGeometry(.5,.215,8,22),bk),fl=new THREE.Mesh(new THREE.CircleGeometry(.5,20),std(0x5f3d1e));bo.position.z=bl.position.z=.16;fl.position.z=.08;n.add(bl,bo,fl);
  for(let k=0;k<16;k++){const t=k/16*6.283,s=new THREE.Mesh(new THREE.CylinderGeometry(.026,.026,.42,5),std(k%2?0xd6ae6c:0x7a4f26));s.position.set(Math.cos(t)*.56,Math.sin(t)*.56,.24);s.rotation.set(Math.PI/2,0,t+.8);n.add(s)}
  n.eg=[[0,-.02],[-.31,-.1],[.31,-.1],[-.2,.26],[.2,.26],[-.14,-.34],[.16,-.34]].map(([x,y2],k)=>{const e=EGW.mk(i,1);e.position.set(x,y2,k?.3:.42);n.add(e);return e});G.add(n);return n});
 /* 가운데 줄: 여기를 넘으면 훔친 것. 훔친 순간 번쩍(내가 훔치면 초록, 뺏기면 빨강) */const W=COLS+.5,ln=EGW.ln=[],P=[];for(let c=0;c<COLS;c++){const x=cellX(c,EGW.K2/2),y=BH-cellY(EGW.K2/2);P.push([x-.5,y+HH/3],[x,y+HH*2/3])}P.push([cellX(COLS-1,EGW.K2/2)+.5,BH-cellY(EGW.K2/2)+HH/3]);
 for(const[w,c,z,o]of[[.26,0x000000,.05,.6],[.15,0xfff3b0,.055,1]]){const a=[];for(let i=0;i+1<P.length;i++){const[x1,y1]=P[i],[x2,y2]=P[i+1],d=Math.hypot(x2-x1,y2-y1),nx=-(y2-y1)/d*w/2,ny=(x2-x1)/d*w/2;a.push(x1+nx,y1+ny,z,x1-nx,y1-ny,z,x2+nx,y2+ny,z,x1-nx,y1-ny,z,x2-nx,y2-ny,z,x2+nx,y2+ny,z)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:THREE.DoubleSide}));m.renderOrder=2;m.frustumCulled=false;G.add(m);ln.push(m)}
 EGW.lnT=0;EGW.dr=[];EGW.rg=[];Sc.add(G)};
EGW.draw=function(dt){const G=EGW.gp;if(!G)return;const O=DUO.opp,t=S.t;{const q=EGW.lnT=Math.max(0,EGW.lnT-dt),m=EGW.ln[1].material;m.color.setHex(q>0?EGW.lnC:0xfff3b0);m.opacity=q>0?.6+.4*Math.sin(q*30):.9;EGW.ln[0].material.opacity=q>0?.9:.55}
 [0,O].forEach((i,k)=>{const p=S.pl[i],n=EGW.nestN(p),N=EGW.ns[k],sh=Math.ceil(n/EGW.N*7);N.eg.forEach((e,j)=>e.visible=j<sh);N.sk=Math.max(0,(N.sk||0)-dt);N.rotation.z=N.sk?Math.sin(t*38)*.12*N.sk*2:0;N.scale.set(1/XK,1,1)});
 /* 도둑: 머리 위에 알 + 발밑 고리(내 알이면 빨강, 내 새면 초록) */let ri=0;const ring=(x,y,c,s)=>{let r=EGW.rg[ri];if(!r){r=new THREE.Mesh(new THREE.RingGeometry(.36,.56,24),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false}));r.renderOrder=3;G.add(r);EGW.rg.push(r)}ri++;r.visible=true;r.position.set(x,y,.07);r.scale.set(s/XK,s,1);r.material.color.setHex(c);r.material.opacity=.95};
 [0,O].forEach((i,k)=>S.pl[i].units.forEach(u=>{if(!u.egb)return;const m=um.get(u.id);if(!m)return;let e=m.userData.egC;if(!e||e.n!==u.egb){if(e)m.remove(e);e=m.userData.egC=new THREE.Group();e.n=u.egb;const c=Math.min(3,u.egb);for(let j=0;j<c;j++){const q=EGW.mk(k,1.15);q.position.set((j-(c-1)/2)*.3,j===1&&c===3?.12:0,0);e.add(q)}m.add(e)}const s=1/m.scale.y;e.scale.setScalar(s);e.position.set(0,(.5+Math.abs(Math.sin(t*9+u.id))*.06)*s,.95*s)/* 얼굴 위쪽에 이고 감 */;const y=k?BH-EGW.D+u.y:BH-u.y,x=k?COLS+.5-u.x:u.x;ring(x,y,k?0x34e07a:0xff3b30,1+.12*Math.sin(t*9))}));
 let di=0;[0,O].forEach((i,k)=>S.pl[i].drops.forEach(d=>{let e=EGW.dr[di];if(!e||e.k!==k){if(e)G.remove(e);e=EGW.dr[di]=EGW.mk(k,1.5);e.k=k;G.add(e)}di++;e.visible=true;const y=k?BH-EGW.D+d.y:BH-d.y,x=k?COLS+.5-d.x:d.x;e.position.set(x,y,.24+Math.abs(Math.sin(t*5))*.12);const dk=S.pl[0].ev?.62:1;/* 22줄 판은 칸이 작아 떨어진 알·고리도 작게(이웃 칸을 안 덮게) */{const z=(1.75+.12*Math.sin(t*8))*dk;e.scale.set(z/XK,z,z)};ring(x,y,d.hd?(k?0x2ff08a:0xff4a35):k?0xff9d2e:0xffd23f,(.8+.55*Math.min(1,d.hd===2?d.t/20:d.hd?1:d.t/EGW.dropT))*dk)}));
 for(let j=di;j<EGW.dr.length;j++)if(EGW.dr[j])EGW.dr[j].visible=false;for(let j=ri;j<EGW.rg.length;j++)EGW.rg[j].visible=false;
 const v=EGW.v3||(EGW.v3=new THREE.Vector3()),c=$('cv');[[1,'.op',O],[0,'.me',0]].forEach(([k,q,i])=>{const e=document.querySelector('.egn'+q);if(!e)return;const N=EGW.ns[k],n=S.pl[i].eggs/* 위 이름 칸과 같은 수(물려 가는 중인 알은 아직 안 뺏긴 것) */;v.set(N.position.x*XK,N.position.y,.2).project(Cam);const x=(v.x*.5+.5)*c.clientWidth,y=(-v.y*.5+.5)*c.clientHeight;e.style.transform=`translate(${x+18}px,${y-14}px)`;if(e._n!==n){e._n=n;e.textContent=n;e.classList.toggle('low',n<=5)}})};
EGW.fx=function(p,u,k,n){const o=p.id!==0,x=o?COLS+.5-u.x:u.x,y=o?EGW.D-u.y:u.y,M=EGW.M;EGW.M=false;try{const q={x,y,bp:u.bp||UB.chick,id:u.id||0};
  if(k==='grab'){EGW.ns[o?1:0].sk=.5;popTxt(q,o?'잡았다!':'도둑이야!');haptic(o?10:[30,40,30])}
  else if(k==='home'){popTxt(q,o?`+${n} 훔쳤다!`:`-${n} 뺏겼어…`);sfx(o?'degy':'degn');EGW.lnT=.9;EGW.lnC=o?0x3dff8a:0xff4030;haptic(o?[20,20,40]:80);const e=document.querySelector('.dus.'+(o?'op':'me'));if(e){e.classList.remove('hit');void e.offsetWidth;e.classList.add('hit')}}
  else if(k==='drop'){artFx('smoke',{x,y:BH-y,r:.5,col:0xfff1c4});if(!o&&!(SV.egwD>2)&&!(S.t<(S.egw.tq||0))){SV.egwD=(SV.egwD||0)+1;toast('떨어진 알을 누르면 바로 되찾아요!')}}
  else if(k==='tap'){artFx('smoke',{x,y:BH-y,r:.6,col:0xffe680});if(!o){popTxt(q,'되찾았다!');sfx('click');haptic(12)}}}catch(e){}EGW.M=M};
(function(){if(typeof document==='undefined'||!$('cv')||!$('cv').addEventListener)return;
 const cv=$('cv'),at=e=>{const r=cv.getBoundingClientRect(),p=new THREE.Vector3();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:-((e.clientY-r.top)/r.height)*2+1},Cam);return ray.ray.intersectPlane(pln,p)?{x:p.x/XK,y:BH-p.y}:null};
 /* 누르기 도우미(칸이 34px로 작음): 살짝 빗나가면 하려던 칸으로. 미리보기 칸 → 고른 게 없으면 옆 타워 → 짓는 중이면 옆 빈칸 */
 EGW.pick=(x,y)=>{const G=S.pl[0].grid,L=[];for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const d=Math.hypot(cellX(c,r)-x,cellY(r)-y);if(d<.75)L.push({x:c,y:r,d,t:G[r][c]})}L.sort((a,b)=>a.d-b.d);const n=L[0];if(!n)return null;const q=L.filter(c=>c.d<.72);
  if(sel){if(pend&&pend.id===sel.id){const k=q.find(c=>c.x===pend.x&&c.y===pend.y);if(k)return k}const ok=c=>!c.t&&!NEST.nb[c.y][c.x];if(!ok(n)&&!(n.t&&n.d<.36))return q.find(ok)||n;return n}
  return n.t?n:q.find(c=>c.t)||n};
 const mark=c=>{let m=EGW.mk3;if(!c){if(m)m.visible=false;return}if(!m){const R=(a,b,h,o)=>{const q=new THREE.Mesh(new THREE.RingGeometry(a,b,6,1,Math.PI/6),new THREE.MeshBasicMaterial({color:h,transparent:true,opacity:o,depthTest:false,depthWrite:false}));q.renderOrder=o<1?8:9;return q};m=EGW.mk3=new THREE.Group();m.add(R(.5,.86,0x111111,.8),R(.56,.8,0xffffff,1));Sc.add(m)}m.visible=true;m.position.set(cellX(c.x,c.y),BH-cellY(c.y),.06)};
 cv.addEventListener('pointerdown',e=>{if(!S||!S.egw||over||!Cam)return;e.stopImmediatePropagation();const q=at(e);if(!q||EGW.dn)return;const{x,y}=q;
  if(y<0){const c=nearCell(COLS+.5-x,EGW.D-y),t=S.pl[DUO.opp].grid[c.y][c.x];if(t&&c.d<.62)toast(`상대 ${t.bp.n}${t.lv>1?' Lv'+t.lv:''}`);else if(!sel&&insp){insp=null;ui()}return}
  let b=null,bd=.85;for(const d of S.pl[0].drops){const k=Math.hypot(d.x-x,d.y-y);if(k<bd){bd=k;b=d}}if(b)return EGW.back(S.pl[0],b,1);
  EGW.dn={id:e.pointerId,S,c:EGW.pick(x,y)};mark(EGW.dn.c)},true);
 /* 누른 채 움직이면 칸을 고쳐 고를 수 있고, 손을 떼는 칸으로 정해짐 */
 addEventListener('pointermove',e=>{const d=EGW.dn;if(!d||d.id!==e.pointerId)return;if(d.S!==S||over){EGW.dn=null;return mark()}const q=at(e),c=q&&q.y>-.4?EGW.pick(q.x,q.y):null,k=c&&d.c&&c.x===d.c.x&&c.y===d.c.y;if(k)return;d.c=c;mark(c);if(c)haptic(4)});
 const end=go=>e=>{const d=EGW.dn;if(!d||d.id!==e.pointerId)return;EGW.dn=null;mark();if(go&&d.c&&d.S===S&&S.egw&&!over)cell(d.c.x,d.c.y)};addEventListener('pointerup',end(1));addEventListener('pointercancel',end(0));
 /* 새 탭으로 가면 짓던 타워는 놓음(판에 초록 원이 남아 도둑을 가리던 것) */
 {const t=$('t2'),f=t.onclick;t.onclick=function(){if(S&&S.egw&&(sel||insp)){sel=null;pend=null;insp=null;ui()}return f&&f.apply(this,arguments)}}
 /* 이 판엔 목숨 대신 알 */{const f=toast;toast=function(m){if(S&&S.egw&&!S.sim&&typeof m==='string'&&/목숨 30/.test(m))arguments[0]=`알이 ${S.pl[0].eggs}개 남았어요! 수비를 보강하세요`;return f.apply(this,arguments)}}
 document.addEventListener('click',e=>{if(S&&S.egw&&e.target.closest&&e.target.closest('#duoV .dus'))e.stopPropagation()},true);
 /* 위쪽 이름 칸: 목숨 대신 알, 시계는 남은 시간 */
 const _d=duoHud;duoHud=function(f){const r=_d.apply(this,arguments);if(!S||!S.egw)return r;const v=$('duoV');if(!v)return r;[[0,'.me'],[DUO.opp,'.op']].forEach(([i,c])=>{const p=S.pl[i],e=v.querySelector(c),m=e.querySelector('em'),h=`${EGW.egg()}${p.eggs}`;if(m._h!==h||m.querySelector('.si')){m.innerHTML=h;m._h=h}e.querySelector('u').style.width=p.eggs/EGW.N*100+'%';e.classList.remove('vw')});return r};
 const _h=hud;hud=function(){const r=_h.apply(this,arguments);if(S&&S.egw){const t=EGW.T-S.t;const T=$('egT'),I=$('egI');if(T){st('egT',S.egw.sd?'동점!':fmt(Math.max(0,Math.ceil(t))));T.classList.toggle('egl',t<EGW.last)}if(I){const b=I.lastChild,v='+'+S.pl[0].income;if(b.textContent!==v)b.textContent=v;I.style.setProperty('--q',Math.round(Math.min(1,S.inc/TICK)*100)+'%')}if(EGW.nx)EGW.nx()}return r};
 const _r=resultUI;resultUI=function(){const r=_r.apply(this,arguments);if(S&&S.egw&&!S.sim)try{const a=S.pl[0],b=S.pl[DUO.opp],e=$('eres'),R=e.querySelectorAll('table.dut tr');const w=(tr,n,x,y)=>{tr.innerHTML=`<td class="${x>y?'dw':''}">${x}</td><th>${n}</th><td class="${y>x?'dw':''}">${y}</td>`};w(R[1],'남은 알',a.eggs,b.eggs);w(R[3],'훔친 알',S.egw.st[0],S.egw.st[DUO.opp]);w(R[4],'막은 새',a.kills||0,b.kills||0);const t=e.querySelector('.dug text[y="109"]');if(t)t.textContent='남은 알 흐름';e.querySelectorAll('.dug text').forEach(q=>{const m=/^승부처 -(\d+)/.exec(q.textContent);if(m)q.textContent=`승부처 알 -${Math.round(m[1]/100*EGW.N)}`})}catch(x){console.error(x)}return r};
 /* 메인 화면 '알 훔치기' 카드 → 2인 대전과 같은 난이도 창에서 판(넓은·긴)을 고름. 온라인은 아직이라 '친구와' 줄은 숨김 */
 const _om=openMode;openMode=function(d){EGW.win=d===3&&EGW.on?1:0;EGW.sel=EGW.win?(SV.egwK===1?1:2):0;return _om.call(this,EGW.win?2:d)};
 const _w=duoWin;duoWin=function(){const r=_w.apply(this,arguments);let b=$('egwS');const on=!!(EGW.win&&DUO.win),n=$('netb');if(!b&&on){b=document.createElement('div');b.id='egwS';b.innerHTML='<b></b>'+[[1,'넓은 판','상점은 아래'],[2,'긴 판','상점은 오른쪽']].map(([k,n,d])=>`<button type="button" data-k="${k}"><i class="ebd e${k}"></i><span>${n}<small>${d}</small></span></button>`).join('');b.firstChild.textContent='상대 알을 물고 가운데 줄을 넘으면 성공!';const m=$('mPlay');m.parentNode.insertBefore(b,m);b.onclick=e=>{const q=e.target.closest('button');if(!q)return;EGW.sel=SV.egwK=+q.dataset.k;try{svSave();sfx('click')}catch(x){}duoWin()}}
  if(n)n.classList.toggle('gone',on);if(b){b.style.display=on?'':'none';b.querySelectorAll('button').forEach(q=>q.classList.toggle('on',+q.dataset.k===EGW.sel))}if(on){const h=document.querySelector('#modem .mhd'),p=$('mPlay');if(h)h.innerHTML=`${EGW.egg()} 알 훔치기`;if(p)p.innerHTML=`${si('play')} 컴퓨터와 알 훔치기 시작`}return r};
 {const row=document.querySelector('#lmodes .mrow'),d=$('mDuo');if(EGW.on&&row&&d&&!$('mHst')){const b=document.createElement('button');b.id='mHst';b.className='mc mhst';b.innerHTML='<b>알 훔치기</b><small id="mHstS"></small>';d.after(b);b.onclick=()=>{try{sfx('click')}catch(e){}openMode(3)};
  const _lm=lobModes;lobModes=function(){const r=_lm.apply(this,arguments),e=$('mHstS'),q=duoSV(1);if(e)e.textContent=q.w+q.l?`${q.w}승 ${q.l}패`:'상대 알을 훔쳐요';return r};lobModes()}}
 const hm=$('home');if(hm){const o=hm.onclick;hm.onclick=function(){const r=o&&o.apply(this,arguments);EGW.off();if(EGW.setOv)EGW.setOv(0);if(NEST&&NEST.two){/* 처음 화면으로 나가면 바로 7×16 */NEST=null;setBoard(7,16)}return r}}
})();
