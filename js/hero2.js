/* 🌾 v34.3 영웅 손맛(밤샘 12-24, 회의 docs/meetings/2026-12-24-밤샘_영웅.md). hero.js 위에 덧씌움(stgfun.js 다음 로드). 끄기 ?hr2=0 → v34.2 그대로. 스테이지에서만.
   ① 단추 하나: 필살기가 차면 그 이름(톡 = 새가 가장 몰린 곳으로 알아서 날아감 · 끌기 = 고른 곳으로), 차는 동안은 남은 초(톡 = 깃발 옮기기, 영웅을 끌어도 됨), 보스 예고 땐 '막기!'
   ② 셋이 다르게 움직임: 허수아비=외다리로 껑충 · 청소기=미끄러지며 온 판을 돌아다님 · 풍선=바람이 빠졌다가 새 자리에서 뿅
   ③ 필살기 3단계(준비→쾅→여운): 워이! 날아가 내려찍고 새들이 달아남 · 돌진! 줄지어 삼켰다가 퉤퉤퉤 · 빵빵! 거인으로 부풀어 튕겨 내고 바람 빠지며 집으로
   ④ 표시 줄이기: 필살기 단추·머리 위 화살표·집에 있을 때 깃발·응원 글자를 뺌. 대신 영웅 발밑에 색 발판, 겁먹은 새는 몸을 떪
   필살기 뒤엔 깃발 자리로 돌아감(깃발은 끌어 옮길 때만 바뀜) */
const HR2={on:HR.on&&typeof HEROM!=='undefined'&&!/[?&]hr2=0/.test(location.search),R:{crow:2.3,vac:2.6,tube:1.9},cap:10,cap4:16,back:3,leash:{crow:3.1,vac:9,tube:3.1},stop:0,tw:[],fx:[],skA:0};
/* 새가 가장 몰린 곳. n 마릿수, x·y 자리 */
function hrBest(h){const p=S.pl[0],R=HR2.R[h.k],L=p.units.filter(u=>u.hp>0&&!u.hrV&&u.y>-.2);let b=null;for(const u of L){let n=0,x=0,y=0,c=0;for(const o of L)if(Math.hypot(o.x-u.x,o.y-u.y)<=R*.8){c++;const w=o.bp.boss?.6:h.k==='tube'&&o.bp.t==='A'?1.4:1;n+=w;x+=o.x*w;y+=o.y*w}const v=n+prg(u)*.06;if(!b||v>b.v)b={v,n,c,x:x/n,y:y/n}}return b}
function hrSpot(x,y){return[Math.max(.5,Math.min(COLS-.1,x)),Math.max(cellY(1)-.2,Math.min(cellY(ROWS-1),y))]}
function hrSkill(X,Y){const st=S&&S.stg,h=hrSt();if(!h||S.cdn>0||st.cOpen||paused||h.koT>0||h.uT>0||h.sk)return false;let q=X!=null?{x:X,y:Y}:hrBest(h);if(!q){if(!S.sim){try{sfx('fun_no')}catch(e){}stT(`${si('goal')} 새가 오면 눌러 주세요!`)}return false}
 const[x,y]=hrSpot(q.x,q.y+(X!=null||h.k!=='crow'?0:.35));if(h.in&&h.in.length)hrSpit(h);h.uT=HR.ult;h.uN++;h.mv=0;h.bk=0;h.puf=0;h.sk={p:0,t:0,x0:h.x,y0:h.y,x,y,z:0,L:[],n:0};if(Math.abs(x-h.x)>.1)h.fx=x>h.x?1:-1;
 if(!S.sim){sfx(h.k==='vac'?'hr_rev':h.k==='tube'?'hr_defl':'hr_leap');haptic(15)}hrUI(1);return true}
function hr2Home(h){h.sk=null;h.cmd=S.t-HR.pat+3;/* 3초 뒤 다시 순찰 */if(Math.hypot(h.hx-h.x,h.hy-h.y)<.1)return;h.tx=h.hx;h.ty=h.hy;h.cx=h.hcx;h.cy=h.hcy;h.mv=1;h.hop=0;h.new=0}
/* 새를 (x1,y1)로 날려 보냄: d초 동안 z만큼 솟았다가 내려앉음 */
function hr2Fly(u,x0,y0,x1,y1,d,z,dl){HR2.tw=HR2.tw.filter(q=>q.u!==u);HR2.tw.push({u,x0,y0,x1,y1,t:-(dl||0),d,z});u.x=x0;u.y=y0;u.stun=Math.max(u.stun||0,d+(dl||0)+.1)}
/* 온 길로 n(×2칸) 되돌린 자리 */
function hr2Back(u,n){if(u.bp.t==='G'&&u.path&&u.path.length){const i=Math.max(0,Math.min(u.pi||0,u.path.length-1)-Math.round(2*n)),q=u.path[i];u.pi=i;u.kbt=7;return[cellX(q.x,q.y),cellY(q.y)]}u.kbt=7;return[u.x,Math.max(cellY(0),u.y-1.1*n)]}
function hr2Tw(dt){HR2.tw=HR2.tw.filter(q=>{const u=q.u;if(u.hp<=0||!S.pl[0].units.includes(u))return false;q.t+=dt;const a=Math.max(0,Math.min(1,q.t/q.d));u.x=q.x0+(q.x1-q.x0)*a+(q.ox?Math.sin(a*Math.PI)*q.ox:0);u.y=q.y0+(q.y1-q.y0)*a;q.h=Math.sin(a*Math.PI)*q.z;if(q.t<0)return true;if(u.hrV)u.hrV=0;if(a>=1){if(!S.sim)hr2Puff(u.x,u.y,3,0xe7d3b0,.5);return false}return true})}
const HRZ={
 /* 허수아비: 껑충 날아가 내려찍으며 워이! */
 crow(st,h,k,dt){if(k.p===0){const D=.5,a=Math.min(1,k.t/D);h.x=k.x0+(k.x-k.x0)*a;h.y=k.y0+(k.y-k.y0)*a;k.z=Math.sin(a*Math.PI)*2.1;if(a>=1){k.p=1;k.t=0;k.z=0;hr2Woi(h,0);hr2Combo(h,HR.uR)}}
  else{if(h.L>=4&&!k.e&&k.t>.75){k.e=1;hr2Woi(h,1)}if(k.t>(h.L>=4?1.5:1.1))hr2Home(h)}},
 /* 청소기: 부르릉 → 새를 줄줄이 삼킴 → 퉤퉤퉤 */
 vac(st,h,k,dt){const p=S.pl[0],cap=h.L>=4?HR2.cap4:HR2.cap;if(k.p===0){if(k.t>.35){k.p=1;k.t=0;if(!S.sim)sfx('hr_dash')}}
  else if(k.p===1){let s=11*dt;const live=u=>u.hp>0&&!u.bp.boss&&!u.hrV&&u.y>-.2;
   if(!k.to||!live(k.to)||k.L.length>=cap){k.to=null;if(k.L.length<cap&&k.t<1.7){const c=k.L.length?h:{x:k.x,y:k.y};let d0=k.L.length?3.2:HR2.R.vac;for(const u of p.units)if(live(u)){const d=Math.hypot(u.x-c.x,u.y-c.y);if(d<d0){d0=d;k.to=u}}}}
   if(!k.to&&!k.L.length&&k.t<1.2&&Math.hypot(k.x-h.x,k.y-h.y)>.2){const d=Math.hypot(k.x-h.x,k.y-h.y),m=Math.min(d,s);h.x+=(k.x-h.x)/d*m;h.y+=(k.y-h.y)/d*m}
   else if(k.to){const u=k.to,dx=u.x-h.x,dy=u.y-h.y,d=Math.hypot(dx,dy)||1,m=Math.min(d,s);if(Math.abs(dx)>.1)h.fx=dx>0?1:-1;h.x+=dx/d*m;h.y+=dy/d*m}
   else{k.p=2;k.t=0;if(k.L.length&&!S.sim)hrBig({x:Math.max(1.6,Math.min(COLS-1.4,h.x)),y:Math.max(2.2,h.y)},'꿀꺽!')}
   for(const u of p.units)if(k.L.length<cap&&live(u)&&Math.hypot(u.x-h.x,u.y-h.y)<1.05){u.hrV=1;hr2Suck(u,h);HR2.tw=HR2.tw.filter(q=>q.u!==u);k.L.push(u);h.uS++;h.swA=.3;if(!S.sim){sfx('hr_gulp');haptic(12)}}
   for(const u of k.L){u.x=h.x;u.y=h.y;u.stun=Math.max(u.stun||0,.6)}}
  else if(k.p===2){for(const u of k.L){u.x=h.x;u.y=h.y;u.stun=Math.max(u.stun||0,.6)}if(k.t>.55){k.p=3;k.t=0;k.i=0;k.n=k.L.length;if(k.n)hr2Hit(h,'퉤퉤퉤!',.09);hr2Combo(h,1.8)}}
  else{while(k.i<k.L.length&&k.t>=k.i*.11){const u=k.L[k.i++];if(u.hp<=0||!p.units.includes(u))continue;const[x,y]=hr2Back(u,HR2.back);hr2Fly(u,h.x,h.y,x,y,.6,2);u.hrV=0;hr2Puff(h.x,h.y-.3,2,0xbae6fd,.6);h.swA=.3;h.dm+=dmgU(u,(u._bmh||u.mh||u.bp.hp)*.05)||0;if(!S.sim){sfx('hr_spit');haptic(10)}}for(let i=k.i;i<k.L.length;i++){const u=k.L[i];u.x=h.x;u.y=h.y;u.stun=Math.max(u.stun||0,.6)}if(k.i>=k.L.length&&k.t>k.L.length*.11+.5)hr2Home(h)}},
 /* 풍선: 푸슈~ 납작 → 거인으로 뿅! → 3초 튕김 → 바람 빠지며 집으로 */
 tube(st,h,k,dt){if(k.p===0){if(k.t>.32){k.p=1;k.t=0;h.x=k.x;h.y=k.y}}
  else if(k.p===1){if(k.t>.22){k.p=2;k.t=0;h.puf=2.6;const R=HR2.R.tube;let n=0;for(const u of S.pl[0].units){if(u.hp<=0||u.hrV||Math.hypot(u.x-h.x,u.y-h.y)>R)continue;n++;if(u.bp.boss){u.stun=Math.max(u.stun||0,.6);continue}const A=u.bp.t==='A',x0=u.x,y0=u.y,[x,y]=hr2Back(u,2);hr2Fly(u,x0,y0,x,y,.8,A?1.6:2.8);{const q=HR2.tw[HR2.tw.length-1],dx=x0-h.x;q.ox=(Math.abs(dx)<.15?(n%2?1:-1):Math.sign(dx))*1.3;if(x0+q.ox<.4||x0+q.ox>COLS)q.ox*=-1}u.hrQ=S.t+1.2;if(A)u.stun=Math.max(u.stun||0,1.8)}h.uS+=n;hr2Hit(h,'빵빵!',.13);hr2Combo(h,R);if(!S.sim){sfx('hr_puff');sfx('hr_boing');hrRing(h.x,h.y,R+.3,0);hr2Puff(h.x,h.y,12,0xfbcfe8,1.1)}}}
  else if(k.p===2){if(h.puf>0)hrPuff(h,dt);if(!(h.puf>0)){k.p=3;k.t=0;k.x0=h.x;k.y0=h.y;if(!S.sim)sfx('hr_defl')}}
  else{const a=Math.min(1,k.t/.95);h.x=k.x0+(h.hx-k.x0)*a+Math.sin(a*13)*.9*(1-a);h.y=k.y0+(h.hy-k.y0)*a+Math.cos(a*13)*.6*(1-a)*a;k.z=1.3*Math.sin(a*Math.PI)+.2*(1-a);if(a>=1){h.x=h.hx;h.y=h.hy;h.cx=h.hcx;h.cy=h.hcy;h.pop=S.t;hr2Home(h);if(!S.sim)sfx('hr_land')}}}};
/* 합동: 필살기가 닿은 곳에 화약통이 있으면 같이 터지고, 다 찬 번개탑·오르골·자석도 같이 켜짐(장치 자리를 보고 필살기를 쓰는 재미) */
function hr2Combo(h,R){try{const st=funSt();if(!st)return;const f=st.fn,p=S.pl[0],nr=o=>Math.hypot(cellX(o.x,o.y)-h.x,cellY(o.y)-h.y)<=R;let c=0;if(f.k==='keg')for(const o of f.L){if(o.fu==null&&S.t>o.t0&&nr(o)){o.fu=.3;c=1}}else if(f.k==='rod'&&f.ch>=1&&nr(f)&&funRodL(p,f).length){funZap(st,p);c=1}if(c){h.cb=(h.cb||0)+1}}catch(e){console.error(e)}}
/* 쾅: 짧은 멈춤 + 흔들림 + 큰 글자 하나 */
function hr2Hit(h,t,sh){if(S.sim)return;HR2.stop=.07;try{funShake(sh)}catch(e){}hrBig({x:Math.max(1.9,Math.min(COLS-1.6,h.x)),y:Math.max(2.2,h.y)},t);haptic([25,20,70])}
function hr2Woi(h,k){const p=S.pl[0],R=HR.uR+(k?.5:0);let n=0,g=0;h.woi=.95;for(const u of p.units){if(u.hp<=0||u.hrV||Math.hypot(u.x-h.x,u.y-h.y)>R)continue;if(u.bp.boss){u.stun=Math.max(u.stun||0,.6);continue}u.cnf=Math.max(u.cnf||0,1.5);u.hsU=S.t+1.75;u.hsP=.7;u.pan=S.t+1.75;/* 짧고 빠르게 줄행랑(달아나는 거리는 예전과 같음) */if(!k){hr2Fly(u,u.x,u.y,u.x,u.y,.28,.7,Math.hypot(u.x-h.x,u.y-h.y)*.06);u.stun=.3}/* 깜짝 놀라 제자리에서 펄쩍 → 뒤돌아 달아남 */n++}
 if(h.L>=3&&!k&&n){g=Math.min(HR.gmax,n*HR.gold);p.gold+=g;h.g+=g}h.uS+=n;h.sk&&(h.sk.n=n);if(S.sim)return;sfx('hr_woi',{k});if(!k){sfx('hr_thud');hr2Hit(h,'워이!',.14);hr2Puff(h.x,h.y,10,0xead7b0,1);hr2Bits(h.x,h.y,14,[0xfcd34d,0xeab308])}hrRing(h.x,h.y,R,k);if(g)hr2Coins(h.x,h.y-.6,h.x,h.y,Math.min(6,n))}
/* 평소 동작: 쓸기·삼켰다 뱉기·찰싹에 맞은 새가 눈에 보이게 날아감(효과 크기는 예전과 같음) */
/* 새 그림을 잠깐 돌림: sync3가 회전을 되돌려 주지 않으므로 처음 값을 기억했다가 끝나면 되돌림 */
function hr2Rot(w,v){const D=w.userData;if(D.rz0==null)D.rz0=w.rotation.z;w.rotation.z=D.rz0+v;D.rzF=HR2.fr}
function hr2Suck(u,h){if(S.sim)return;u.suk={t:S.t,x:u.x,y:u.y};for(let i=0;i<3;i++){const m=hr2M(hr2G().s,0xffffff,1.25);m.position.set(u.x,BH-u.y,.4);hr2Add(m,{d:.2+i*.07,s:.1,to:1,x0:u.x+(Math.random()-.5)*.9,y0:u.y+(Math.random()-.5)*.9,x:h.x,y:h.y})}}
function hr2Sweep(st,h){const p=S.pl[0],C=p.units.filter(u=>u.hp>0&&!u.bp.boss&&!u.hrV&&!(u.cnf>0)&&!im(u,'kb')&&!(u.kbt>0)&&Math.hypot(u.x-h.x,u.y-h.y)<=HR.swR).sort((a,b)=>prg(b)-prg(a)).slice(0,h.L>=2?2:1);if(!C.length)return false;for(const u of C){const x0=u.x,y0=u.y,[x,y]=hr2Back(u,1);hr2Fly(u,x0,y0,x,y,.38,.9);h.dm+=dmgU(u,(u._bmh||u.mh||u.bp.hp)*HR.swD)||0;hr2Puff(x0,y0,4,0xfde68a,.5)}h.sN+=C.length;h.swA=.35;h.fx=C[0].x>=h.x?1:-1;if(!S.sim){sfx('hr_sweep');hr2Arc(h)}return true}
function hr2SpitB(h){const p=S.pl[0],I=h.in||[];h.in=[];for(const{u,x,y}of I){u.hrV=0;if(u.hp<=0||!p.units.includes(u))continue;u.x=x;u.y=y;const[a,b]=hr2Back(u,2);hr2Fly(u,h.x,h.y,a,b,.5,1.5);h.dm+=dmgU(u,(u._bmh||u.mh||u.bp.hp)*.06)||0;h.swA=.3;if(!S.sim){sfx('hr_spit');hr2Puff(h.x,h.y,4,0xbae6fd,.5)}if(h.L>=3)for(const o of p.units)if(o!==u&&o.hp>0&&!o.bp.boss&&!o.hrV&&!(o.kbt>0)&&Math.hypot(o.x-x,o.y-y)<.9)kbU(o,1)}}
/* 빗자루 자국: 부채꼴이 휙 */
function hr2Arc(h){try{const a0=h.fx>0?-1.1:PI-1.1,g=new THREE.Group();[[.55,1.32,0x1a1626,.55],[.62,1.25,0xfff3c4,.95]].forEach(([a,b,c,o])=>{const m=new THREE.Mesh(new THREE.RingGeometry(a,b,20,1,a0,2.2),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false}));m.userData.o=o;g.add(m)});g.position.set(h.x,BH-h.y,.5);HR2.arc&&Sc.remove(HR2.arc);HR2.arc=g;g.userData.t=S.t;g.userData.d=h.fx;Sc.add(g)}catch(e){}}
/* ---------- 이펙트: 먼지 뭉치 · 지푸라기 · 금화 ---------- */
let HRQ=null;function hr2G(){if(HRQ)return HRQ;const o=(c,s)=>new THREE.MeshBasicMaterial({color:c,side:s||THREE.FrontSide});return HRQ={s:new THREE.SphereGeometry(1,12,9),b:new THREE.BoxGeometry(.07,.3,.05),c:(()=>{const g=new THREE.CylinderGeometry(.15,.15,.06,16);return g})(),k:o(0x1a1626,THREE.BackSide),m:{}}}
function hr2M(geo,c,ol){const q=hr2G(),m=new THREE.Mesh(geo,q.m[c]||(q.m[c]=new THREE.MeshLambertMaterial({color:c}))),k=new THREE.Mesh(geo,q.k);k.scale.setScalar(ol);m.add(k);return m}
function hr2Add(m,o){if(HR2.fx.length>90)return;m.scale.setScalar(.01);Sc.add(m);HR2.fx.push(Object.assign({m,t:0},o))}
function hr2Puff(x,y,n,c,r){if(S.sim||typeof Sc==='undefined'||!Sc)return;for(let i=0;i<n;i++){const a=i/n*6.28+Math.random()*.4,m=hr2M(hr2G().s,c,1.16);m.position.set(x,BH-y,.15);hr2Add(m,{d:.45+Math.random()*.15,vx:Math.cos(a)*r*3,vy:Math.sin(a)*r*2.6,vz:.8,g:0,s:.12+.12*r,dr:4})}}
function hr2Bits(x,y,n,C){if(S.sim)return;for(let i=0;i<n;i++){const a=Math.random()*6.28,v=1.5+Math.random()*2.4,m=hr2M(hr2G().b,C[i%C.length],1.35);m.position.set(x,BH-y,.6);m.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);hr2Add(m,{d:.8,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:3+Math.random()*2,g:9,s:1,rt:9})}}
function hr2Coins(x0,y0,x,y,n){if(S.sim)return;for(let i=0;i<n;i++){const m=hr2M(hr2G().c,0xfacc15,1.22);m.position.set(x0,BH-y0,.4);hr2Add(m,{d:.45+i*.06,s:1.15,rt:12,to:1,x0:x0+(Math.random()-.5)*.5,y0:y0+(Math.random()-.5)*.5,x,y})}}
function hr2FxT(dt){const h=hrSt();HR2.fx=HR2.fx.filter(q=>{q.t+=dt;const a=q.t/q.d,m=q.m;if(a>=1||!h){Sc.remove(m);return false}if(q.to){const e=a*a;m.position.set(q.x0+(h.x-q.x0)*e,BH-(q.y0+(h.y-q.y0)*e),.5+Math.sin(a*Math.PI)*1.1);m.scale.setScalar(q.s*(1-.4*e))}else{const f=q.dr?Math.exp(-q.dr*dt):1;q.vx*=f;q.vy*=f;m.position.x+=q.vx*dt;m.position.y+=q.vy*dt;q.vz-=q.g*dt;m.position.z=Math.max(.08,m.position.z+q.vz*dt);m.scale.setScalar(q.dr?q.s*(a<.25?.4+a*2.4:Math.max(.05,1-(a-.25)/.75)):q.s*(a>.7?(1-a)/.3:1))}if(q.rt){m.rotation.x+=dt*q.rt;m.rotation.z+=dt*q.rt*.7}return true})}
/* ---------- 그리기(원래 hrView 뒤에 덧씌움) ---------- */
function hr2View(dt){HR2.fr=(HR2.fr||0)+1;hr2FxT(dt);{const g=HR2.arc;if(g){const a=(S.t-g.userData.t)/.28;if(a>=1||a<0){Sc.remove(g);HR2.arc=null}else{g.rotation.z=(.8-1.6*a)*g.userData.d;g.scale.setScalar(.85+.25*a);g.children.forEach(m=>m.material.opacity=m.userData.o*(1-a*a))}}}const h=hrSt(),V=HR2.V;if(!h||view!==0||!HR.g){if(V)V.visible=false;return}const t=S.t,m=HR.m,k=h.sk,ko=h.koT>0,col=HRK[h.k].c;
 /* 발판: 타워(회색 육각)와 다른 둥근 색 발판 */
 if(HR2.gp!==HR.g){HR2.gp=HR.g;const D=HR2.D=new THREE.Group(),c=(r,c,z,o)=>{const q=new THREE.Mesh(new THREE.CircleGeometry(r,36),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false}));q.position.z=z;q.renderOrder=2;D.add(q)};c(.63,0x1a1626,.04,.85);c(.57,0xffffff,.045,1);c(.49,col,.05,1);HR.g.add(D)}
 const z=k?k.z:0;HR2.D.visible=!ko;HR2.D.scale.setScalar(1-.45*Math.min(1,z/2));HR.ar.visible=false;{const g=S.pl[0].grid[h.cy],f=S.stg.fn,kg=f&&f.L&&f.L.some(o=>Math.hypot(cellX(o.x,o.y)-h.x,cellY(o.y)-h.y)<.75),w=!k&&!ko&&(kg||!h.mv&&g&&g[h.cx]&&g[h.cx].bp);HR2.up=(HR2.up||0)+((w?h.k==='vac'?.95:kg?.3:.5:0)-(HR2.up||0))*.3}m.position.z+=z+HR2.up;/* 타워 위에 설 때 타워가 얼굴을 뚫고 나오지 않게 더 높이 */
 if(h.mv&&h.k==='vac'){m.position.z=.03;m.rotation.z=-.2*h.fx+Math.sin(t*30)*.03;m.scale.set(1.06,1.06,.95);if((HR2.du=(HR2.du||0)-dt)<=0){HR2.du=.12;hr2Puff(h.x-.35*h.fx,h.y+.1,1,0xffffff,.25)}}
 if(h.k==='tube'&&!k){if(h.mv){m.position.z=.03;m.scale.set(1.25,1.25,.22);m.rotation.z=Math.sin(t*14)*.2;HR2.pop=t}else{const a=t-(HR2.pop??-9);if(a>=0&&a<.5){const s=1+Math.exp(-a*7)*Math.cos(a*24)*-.7;m.scale.set(1/Math.sqrt(Math.max(.3,s)),1/Math.sqrt(Math.max(.3,s)),s)}}}
 if(k){if(h.k==='crow'){if(k.p===0){const a=k.t/.5;m.scale.set(.9,.9,1.18);m.rotation.z=-h.fx*(.5-a);m.scale.multiplyScalar(1.15+.35*Math.sin(a*Math.PI))}else{const a=k.t,s=a<.12?.6+a*4.5:1.14+Math.sin(a*42)*.05*Math.max(0,1-a);m.scale.set(1.35/Math.sqrt(s),1.35/Math.sqrt(s),1.35*s)}}
  else if(h.k==='vac'){const n=k.L.length-(k.i||0),f=1+Math.min(.75,n*.09);if(k.p===0){m.rotation.z=Math.sin(t*70)*.1;m.scale.set(1.15,1.15,.82)}else if(k.p===1){m.rotation.z=-.22*h.fx;m.scale.set(f*1.05,f*1.05,f*.95);if((HR2.du=(HR2.du||0)-dt)<=0){HR2.du=.04;hr2Puff(h.x,h.y+.15,1,0xbae6fd,.5)}}else{const w=1+.09*Math.sin(t*(k.p===2?46:60));m.scale.set(f*w,f*w,f/w)}}
  else if(h.k==='tube'){if(k.p===0){const s=Math.max(.12,1-k.t/.3);m.scale.set(1.35-.35*s,1.35-.35*s,s);m.rotation.z=Math.sin(t*50)*.15}else if(k.p===1)m.scale.set(1.2+k.t*2,1.2+k.t*2,.14);else if(k.p===2){const s=1+Math.exp(-k.t*4)*Math.cos(k.t*22)*.5;m.scale.set(1.75/Math.sqrt(s),1.75/Math.sqrt(s),1.75*s)}else{m.rotation.z=t*22;m.scale.setScalar(Math.max(.55,1.5-k.t*1.1))}}}
 /* 기분: 판이 비면 두 번 폴짝(만세), 목숨이 깎이면 납작 움찔 */{const P=S.pl[0],n=P.units.length;if(HR2.un>0&&!n&&S.stg.wi>=0)HR2.joy=t;HR2.un=n;if(HR2.lf!=null&&P.life<HR2.lf-.01)HR2.sad=t;HR2.lf=P.life;const a=t-(HR2.joy??-9),b=t-(HR2.sad??-9);if(!k&&!ko&&!h.mv){if(a>=0&&a<.9){m.position.z+=Math.abs(Math.sin(a/.45*PI))*.55;m.rotation.z+=Math.sin(a*14)*.18}else if(b>=0&&b<.5){m.scale.z*=.75;m.position.x=Math.sin(b*60)*.06}else m.position.x=0}}
 /* 달아나는 새: 발밑 먼지 */if((HR2.pd=(HR2.pd||0)-dt)<=0){HR2.pd=.16;for(const u of S.pl[0].units)if(u.pan>t&&u.hp>0&&u.bp.t==='G')hr2Puff(u.x,u.y+.25,1,0xead7b0,.35)}
 /* 날아가는·떠는 새 */for(const u of S.pl[0].units){const q=u.suk;if(!q)continue;const a=(t-q.t)/.24,w=um.get(u.id);if(a>=1||a<0||!u.hrV){u.suk=null;continue}if(w){const e=a*a;w.scale.setScalar(Math.max(.01,(w.userData.hs||1)*(1-.8*e)));w.position.set(q.x+(h.x-q.x)*e+Math.sin(a*9)*.25*(1-a),BH-(q.y+(h.y-q.y)*e),.5+a*.4);hr2Rot(w,a*8)}}/* 빨려 들어가는 새 */
 for(const q of HR2.tw){const w=um.get(q.u.id);if(w&&q.t>=0){w.position.z+=q.h||0;if(q.z>1){hr2Rot(w,Math.min(1,q.t/q.d)*Math.PI*4*(q.ox<0?-1:1))}}}
 for(const u of S.pl[0].units){const w=um.get(u.id),D=w&&w.userData;if(D&&D.rz0!=null&&D.rzF!==HR2.fr){w.rotation.z=D.rz0;D.rz0=null}}
 if(h.k==='crow'&&!ko)for(const u of S.pl[0].units)if(u.hrS>t&&!u.bp.boss){const w=um.get(u.id);if(w)w.position.x+=Math.sin(t*38+u.id)*.045}
 /* 깃발: 영웅이 집을 비웠거나 옮기는 중에만 */const away=Math.hypot(h.hx-h.x,h.hy-h.y)>.9,sk=HR2.skA&&(HR.dr||HR.aim);if(HR.F){HR.F.visible=!!HR.fl&&(away||!!HR.dr)&&!sk;HR.F.userData.P.scale.setScalar(.8);HR.F.userData.P.position.x=(HR.dr?cellX(HR.dr.x,HR.dr.y):h.hx)<1.4?.3:-.78;const sh=!sk&&(HR.dr||HR.aim||t-(h.fgT??-9)<3);HR.F.userData.r.visible=HR.F.userData.r0.visible=!!sh;if(sh&&!sk)HR.F.visible=true;HR.F.userData.P.visible=away||!!HR.dr;if(!sh)HR.Fa.visible=false}
 if(sk&&HR.cells)HR.cells.visible=false;
 /* 필살기를 끌어서 고르는 중: 떨어질 자리 하나만 */
 let G=HR2.V;if(!G||G.parent!==Sc){G=HR2.V=new THREE.Group();const r=(a,b,c,o)=>{const q=new THREE.Mesh(new THREE.RingGeometry(a,b,56),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthTest:false}));q.renderOrder=40;G.add(q);return q};r(0,1,0xe11d48,.22);r(.93,1.03,0x1a1626,.8);r(.95,1.01,0xffffff,1);G.position.z=.12;Sc.add(G)}
 const land=k&&h.k==='crow'&&k.p===0,on=sk&&HR.dr||land;G.visible=!!on;if(on){const X=land?k.x:cellX(HR.dr.x,HR.dr.y),Y=land?k.y:cellY(HR.dr.y),R=HR2.R[h.k]*(land?.5+.5*k.t/.5:1);G.position.set(X,BH-Y,.12);G.scale.set(R,R,1)}}
/* ---------- 단추 하나 ---------- */
function hr2UI(f){const gm=$('game');if(!gm)return;const h=hrSt();gm.classList.toggle('hron',!!h);gm.classList.toggle('hr2',!!h);if(!h)return;let b=$('hrB');if(!b){b=document.createElement('div');b.id='hrB';b.innerHTML='<button id="hrG"><i></i><img alt="" draggable="false"><span><b></b><small></small></span></button><button id="hrU" hidden></button>';document.querySelector('#game .tabs').append(b);$('hrG').onclick=hr2Tap;$('hrU').onclick=()=>hrUlt()}
 const G=$('hrG'),T=(e,t)=>{if(e.textContent!==t)e.textContent=t},ko=h.koT>0,B=!ko&&!h.sk&&hrBoss(),w=h.uT>0,rdy=!ko&&!B&&!w&&!HR.aim,C=G.classList;C.toggle('on',!!HR.aim);C.toggle('ko',ko);C.toggle('call',!!B);C.toggle('rdy',rdy);const bn=rdy?Math.round((hrBest(h)||{n:0}).c||0):0;C.toggle('hot',bn>=3);if(G._k!==h.k){G._k=h.k;G.querySelector('img').src=hrPic(h.k)}
 G.querySelector('i').style.width=w&&!ko&&!B?(100*(1-h.uT/HR.ult)).toFixed(0)+'%':'0';T(G.querySelector('b'),ko?`${Math.ceil(h.koT)}초`:HR.aim?'취소':B?'막기!':HRK[h.k].q);T(G.querySelector('small'),ko?'쓰러짐':HR.aim||B?'':w?`${Math.ceil(h.uT)}초 뒤`:bn?`새 ${bn}마리`:'새를 기다려요')}
function hr2Tap(){const h=hrSt();if(!h||performance.now()-(HR.dgT||-999)<350)return;if(h.koT>0)return hrGo(0,0);sel=null;insp=null;ui();if(HR.aim)return hrAim(0);const B=hrBoss();if(B){const q=B[1].find(q=>!(h.cx===q.x&&h.cy===q.y))||B[1][0];return hrGo(q.x,q.y,1)}if(h.uT<=0)return hrUlt();hrAim(1)}
(function(){if(!HR2.on)return;
 HRK.vac.u='돌진! 새를 줄줄이 삼키고 멀리 퉤퉤퉤 뱉어요';HRK.vac.LV[3]='돌진! 때 새를 16마리까지 삼켜요';HRK.crow.u='워이! 새 떼 한가운데로 날아가 모두 쫓아내요';HRK.tube.u='빵빵! 거인처럼 부풀어 새들을 튕겨 날려요';HRK.vac.d='판을 돌아다니며 새를 삼켰다 뒤로 뱉고, 떨어진 금화도 주워요';
 HR.ult=26;/* 저절로 가장 몰린 곳에 떨어져 힘이 세진 만큼 2초 늦게(같은 AI 312판: 목숨 80→84%) */hrUI=hr2UI;hrUlt=function(){return hrSkill()};
 HRS.crow.b=(st,h)=>hr2Sweep(st,h);{const w=HRS.vac.b;HRS.vac.b=(st,h)=>{const r=w(st,h);if(r)for(const o of h.in)hr2Suck(o.u,h);return r}}hrSpit=h=>hr2SpitB(h);{const w=HRS.tube.b;HRS.tube.b=(st,h)=>{const T=S.t+6-1e-6,r=w(st,h);if(r)for(const u of S.pl[0].units)if(u.hp>0&&u.hrW>=T&&!u.bp.boss){const s0=u.stun;hr2Fly(u,u.x,u.y,u.x,u.y,.4,.9);u.stun=s0;hr2Puff(u.x,u.y,4,0xf9a8d4,.5)}return r}}
 const _g=hrGo;hrGo=function(x,y,why){const h=hrSt();if(h&&HR2.skA&&!why&&h.koT<=0){HR2.skA=0;hrAim(0);return hrSkill(cellX(x,y),cellY(y))}if(h&&h.sk&&h.koT<=0){if(why)return true;h.hx=cellX(x,y);h.hy=cellY(y);h.hcx=x;h.hcy=y;h.cmd=h.fgT=S.t;h.n++;hrAim(0);return true}/* 필살기 중이면 끝나고 그리로 */if(h&&!why)h.fgT=S.t;return _g(x,y,why)};
 /* 단추에서 끌기 시작: 필살기가 차 있으면 떨어질 자리를 고르는 것 */
 document.addEventListener('pointerdown',e=>{const h=hrSt();HR2.skA=h&&h.uT<=0&&!h.sk&&h.koT<=0&&!hrBoss()&&e.target.closest&&e.target.closest('#hrG')?1:0},true);document.addEventListener('pointerup',()=>{HR2.skA=0});document.addEventListener('pointercancel',()=>{HR2.skA=0});
 const _t=hrTick;hrTick=function(st,dt){const h=st.hr;if(st.cOpen)return;hr2Tw(dt);if(h.sk){hrFlag(h,dt);h.uT=Math.max(0,h.uT-dt);if(h.woi>0)h.woi-=dt;if(h.swA>0)h.swA-=dt;h.sk.t+=dt;HRZ[h.k](st,h,h.sk,dt);return}_t(st,dt)};
 const _a=hrAI;hrAI=function(st,h,dt){if((h.aiT||0)-dt<=0&&h.koT<=0&&h.uT<=0){const b=hrBest(h);if(b&&b.n>=4){hrSkill();return}}_a(st,h,dt)};
 /* 순찰: 청소기는 온 판을 돌고 나머지는 집 둘레. 입구 줄까지는 안 올라감(화면 밖으로 나가 안 보임). 새가 없으면 집(깃발)으로 돌아와 기다림 */
 hrPatrol=function(st,h,dt){if(STG.auto||h.mv||h.koT>0||HR.aim||S.t-(h.cmd||0)<HR.pat||S.t-(h.ptT||-9)<3||hrBoss())return;const p=S.pl[0],y0=cellY(1)-.3,L=p.units.filter(u=>u.hp>0&&!u.bp.boss&&!u.hrV&&u.y>y0&&Math.hypot(u.x-h.hx,u.y-h.hy)<=HR2.leash[h.k]);
  if(!L.length){if(Math.hypot(h.hx-h.x,h.hy-h.y)>.3&&S.t-(h.ptT||-9)>4&&!(h.in&&h.in.length)){h.ptT=S.t;h.tx=h.hx;h.ty=h.hy;h.cx=h.hcx;h.cy=h.hcy;h.mv=1;h.hop=0}return}
  const u=h.k==='vac'?L.sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y))[0]:h.k==='tube'?L.sort((a,b)=>(b.bp.t==='A')-(a.bp.t==='A')||prg(b)-prg(a))[0]:L.sort((a,b)=>prg(b)-prg(a))[0];if(Math.hypot(u.x-h.x,u.y-h.y)<1)return;
  let c=nearCell(u.x,Math.min(cellY(ROWS-1),Math.max(cellY(1),u.y+.6)));if(p.grid[c.y][c.x]){const N=NBR[c.y&1].map(([a,b])=>({x:c.x+a,y:c.y+b})).filter(n=>n.x>=0&&n.x<COLS&&n.y>0&&n.y<ROWS&&!p.grid[n.y][n.x]).sort((a,b)=>Math.hypot(cellX(a.x,a.y)-u.x,cellY(a.y)-u.y)-Math.hypot(cellX(b.x,b.y)-u.x,cellY(b.y)-u.y));if(N[0])c=N[0]}h.ptT=S.t;h.tx=cellX(c.x,c.y);h.ty=cellY(c.y);h.cx=c.x;h.cy=c.y;h.mv=1;h.hop=0};
 /* 기습 새 떼(tension.js)도 '막기!': 4초 예고 안에 그 칸에 서 있으면 내려온 새들이 놀라 나자빠짐(예전엔 볼 수만 있었음) */
 const _b=hrBoss;hrBoss=function(){const b=_b();if(b)return b;const a=S.stg&&S.stg.tn;return a&&!a.done&&a.t!=null?[null,[{x:a.x,y:a.y}]]:null};
 if(typeof tnsDrop==='function'){const d=tnsDrop;tnsDrop=function(st){const a=st.tn,p=S.pl[0],h=hrSt(),n0=new Set(p.units),ok=h&&h.koT<=0&&!h.sk&&a&&Math.hypot(cellX(a.x,a.y)-h.x,cellY(a.y)-h.y)<.75;d(st);if(!ok)return;h.am=(h.am||0)+1;h.swA=.35;for(const u of p.units)if(!n0.has(u)){const x0=u.x,y0=u.y,[x,y]=hr2Back(u,1+Math.random()*2);hr2Fly(u,x0,y0,x,y,.6,1.8);u.stun=2.2}if(!S.sim){hr2Hit(h,'어딜!',.12);sfx('hr_block');hr2Puff(h.x,h.y,10,0xead7b0,1)}}}
 /* 글자 줄이기: 잡담·응원은 빼고 꼭 필요한 것만, 새 비명은 .9초에 하나 */
 const _o=hrPop;hrPop=function(h,t,c){if(c==='hn'/* 줍는 금화는 날아오는 그림으로 */||!/레벨|꽈당|일어났다|어림없지/.test(t))return;_o(h,t,c)};
 const _s=popTxtS;popTxtS=function(u,t){if(S.t-(HR2.pt??-9)<.9&&S.t>=HR2.pt)return;HR2.pt=S.t;_s(u,t)};
 const _v=hrView;hrView=function(){_v();hr2View(HR2.dt||.016)};const _y=sync3;sync3=function(dt){HR2.dt=dt;return _y.apply(this,arguments)};for(const k in _y)sync3[k]=_y[k];
 const _i=stgInit;stgInit=function(...a){HR2.tw=[];HR2.stop=0;HR2.pt=-9;HR2.pop=HR2.joy=HR2.sad=-9;HR2.un=0;HR2.lf=null;HR2.slow=0;HR2.bo=null;return _i.apply(this,a)};
 /* 맞는 순간 .07초 멈춤 */
 const _q=step;step=function(dt){if(HR2.stop>0){HR2.stop-=dt;if(S&&S.stg&&!S.sim)return}if(!S||!S.stg||S.sim)return _q.apply(this,arguments);if(HR2.slow>0){HR2.slow-=dt;dt*=.3}/* 보스를 쓰러뜨린 순간은 .8초 느리게, 영웅은 만세 */const B=S.stg.bU,r=_q.call(this,dt);if(B&&B.hp<=0&&HR2.bo!==B&&S.stg){HR2.bo=B;HR2.slow=.8;HR2.joy=S.t+.3;try{funShake(.16);hr2Bits(B.x,B.y,22,[0xfacc15,0xffffff,0xe11d48]);const h=hrSt();if(h)hr2Coins(B.x,B.y,h.x,h.y,6)}catch(e){}}return r};
 /* 청소기가 줍는 금화가 눈에 보이게 */
 const _k=dmgU;dmgU=function(u,...a){const r=_k(u,...a);try{if(u&&u.hp<=0&&u.hrD&&!u.hrC&&!S.sim){u.hrC=1;const h=hrSt();if(h&&h.k==='vac'&&Math.hypot(u.x-h.x,u.y-h.y)<=2.2)hr2Coins(u.x,u.y,h.x,h.y,2)}}catch(e){}return r};
 if(typeof SFX!=='undefined'&&SFX.add){const A=SFX.add;
  A('hr_leap',(H,t)=>{H.tone(t,{type:'sine',f:260,f2:900,dur:.28,v:.2});H.noise(t,{ft:'bandpass',f:900,f2:2400,dur:.4,v:.12})});
  A('hr_thud',(H,t)=>{H.tone(t,{type:'sine',f:130,f2:38,dur:.32,v:.42});H.noise(t,{ft:'lowpass',f:700,f2:90,dur:.3,v:.3})});
  A('hr_rev',(H,t)=>{[0,.11,.22].forEach((d,i)=>H.tone(t+d,{type:'sawtooth',f:90+i*30,f2:170+i*60,dur:.1,v:.16}))});
  A('hr_defl',(H,t)=>{H.noise(t,{ft:'bandpass',f:2600,f2:600,dur:.45,v:.16});H.tone(t,{type:'sawtooth',f:620,f2:150,dur:.45,v:.07})})}})();
