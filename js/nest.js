/* 🪺 v30.7 둥지 지키기 (사용자 12-20 '무한모드를 중앙에 둥지를 지키는 컨셉으로 동서남북 모든 방향에서 새가 날아오고 6각형들을 모아 원형을 만들어 중앙 둥지의 알을 지키는 버전')
   회의록 docs/meetings/2026-12-20-도입회의_광고부활_둥지지키기.md
   - 무한의 새 떼(modes.js 'inf')를 그대로 빌려 판만 바꿈: 11×11 격자에서 둥근 칸(반지름 NESTD.R)만 판, 가운데 칸이 둥지(알).
   - 입구 4곳(북·남·동·서). 처음엔 북·남 2곳, NESTD.open 웨이브부터 동·서가 차례로 열림(한 웨이브 전에 예고).
   - 길찾기 목표 = 둥지 칸(game.js bfs의 NEST). 둥지와 그 둘레 6칸·입구 칸엔 못 지음. 모든 입구에서 둥지로 가는 길이 남아야 지을 수 있음(allOK).
   - 하늘 새는 둥지로 곧장 날아옴. 새가 둥지에 닿으면 목숨이 줄어듦(예전 '탈출'과 같음).
   - 체력 성장은 웨이브마다 NESTD.hk(무한 1.1보다 낮음: 입구가 여러 곳이라). 기록은 SV.nest(무한과 따로).
   - 아직 시험판: 주소 뒤 ?nest=1 일 때만 메인 '무한' 카드가 둥지 지키기로 열림. AI(8인 대전)·스테이지·무한은 그대로. smoke nest */
const NESTD={on:/[?&]nest=1/.test(typeof location!=='undefined'?location.search:''),C:11,R:4.75,hk:1.07,open:[[1,2],[4,3],[8,4]],mk:0,g:null,eggs:[],shake:0,warned:0,l0:null};
const NEST_DIR=['북쪽','남쪽','동쪽','서쪽'];

/* 둥근 판 만들기: m 판 안, nb 못 짓는 칸, ent 입구(북·남·동·서 순서) */
function nestBuild(){const C=NESTD.C,c0=C>>1,X=cellX(c0,c0),Y=cellY(c0),m=[],nb=[];
 for(let r=0;r<C;r++){m.push([]);nb.push([]);for(let c=0;c<C;c++){m[r].push(Math.hypot(cellX(c,r)-X,cellY(r)-Y)<=NESTD.R?1:0);nb[r].push(0)}}
 const best=(f)=>{let b=null,bv=-1e9;for(let r=0;r<C;r++)for(let c=0;c<C;c++){if(!m[r][c])continue;const v=f(cellX(c,r)-X,cellY(r)-Y);if(v>bv+1e-6){bv=v;b=[c,r]}}return b};
 const ent=[best((dx,dy)=>-dy*10-Math.abs(dx)),best((dx,dy)=>dy*10-Math.abs(dx)),best((dx,dy)=>dx*10-Math.abs(dy)),best((dx,dy)=>-dx*10-Math.abs(dy))];
 nb[c0][c0]=1;for(const[dx,dy]of NBR[c0&1]){const x=c0+dx,y=c0+dy;if(m[y]&&m[y][x])nb[y][x]=1}for(const[x,y]of ent)nb[y][x]=1;
 return{cx:c0,cy:c0,X,Y,R:NESTD.R,m,nb,ent,on:2}}
const nestOn=()=>!!(S&&S.stg&&S.stg.d&&S.stg.d.nest);
const nestWant=w=>{let n=2;for(const[a,k]of NESTD.open)if(w>=a)n=Math.max(n,k);return Math.min(4,n)};

/* 3D: 가운데 둥지(풀 둥지 + 알 3개) · 입구 고리(열림 초록, 곧 열림 주황) */
function nestDeco(){nestClear();if(typeof Sc==='undefined'||!Sc||typeof THREE==='undefined'||S.sim)return;
 const g=new THREE.Group();g.name='nestDeco';const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.75},o||{}));
 const X=NEST.X,Y=BH-NEST.Y,nest=new THREE.Group();nest.position.set(X,Y,0);
 const bowl=new THREE.Mesh(new THREE.TorusGeometry(.36,.13,8,20),M(0x8b5a2b));bowl.position.z=.12;nest.add(bowl);
 const base=new THREE.Mesh(new THREE.CylinderGeometry(.34,.26,.12,16),M(0x6b4423));base.rotation.x=Math.PI/2;base.position.z=.06;nest.add(base);
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2,s=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.34,5),M(i%2?0xc9a063:0xa47148));s.position.set(Math.cos(a)*.4,Math.sin(a)*.4,.2);s.rotation.set(Math.PI/2,0,a+.9);nest.add(s)}
 NESTD.eggs=[];[[-.1,-.04,0xfff7e6],[.1,-.05,0xfde7c8],[0,.09,0xfff1f2]].forEach(([x,y,c])=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.13,16,12),M(c,{roughness:.4,emissive:0x3a2a10,emissiveIntensity:.15}));e.scale.set(1,1,1.3);e.position.set(x,y,.26);nest.add(e);NESTD.eggs.push(e)});
 const glow=new THREE.Mesh(new THREE.RingGeometry(.5,.62,32),new THREE.MeshBasicMaterial({color:0xfde047,transparent:true,opacity:.55,depthWrite:false}));glow.position.z=.04;glow.name='glow';nest.add(glow);
 g.add(nest);NESTD.nest=nest;nestGLB(nest,[bowl,base,...nest.children.filter(c=>c.geometry&&c.geometry.type==='CylinderGeometry'&&c!==base)]);
 NESTD.marks=NEST.ent.map(([x,y],i)=>{const k=new THREE.Group();k.position.set(cellX(x,y),BH-cellY(y),.05);
  const ring=new THREE.Mesh(new THREE.RingGeometry(.3,.42,6),new THREE.MeshBasicMaterial({color:0x4ade80,transparent:true,opacity:.8,depthWrite:false}));ring.rotation.z=Math.PI/6;k.add(ring);
  const ar=new THREE.Mesh(new THREE.ConeGeometry(.13,.3,3),new THREE.MeshBasicMaterial({color:0xeafff3,transparent:true,opacity:.9,depthWrite:false}));
  const dx=NEST.X-cellX(x,y),dy=NEST.Y-cellY(y);ar.rotation.z=Math.atan2(-dx,-dy);/* 콘은 +y가 뾰족, 화면 좌표(BH-y)로 둥지 쪽 */ar.position.z=.06;k.add(ar);k.userData={ring,ar,i};g.add(k);return k});
 g.renderOrder=5;Sc.add(g);NESTD.g=g;nestMarkUpd()}
/* 🪺 v31.0 둥지 모델: polyfork.dev 'Empty Bird Nest'(CC BY 4.0, 크레딧은 assets/models/polyfork/CREDITS.md). 불러오면 코드 둥지(그릇·바닥·막대)를 숨김, 끄기 ?pfnest=0 */
const NESTGLB={on:!/[?&]pfnest=0/.test(typeof location!=='undefined'?location.search:''),f:'assets/models/polyfork/empty-bird-nest.glb',sc:5.6,s:null};
function nestGLB(nest,old){if(!NESTGLB.on||typeof THREE==='undefined'||!THREE.GLTFLoader)return;const put=src=>{if(NESTD.nest!==nest)return;const m=src.clone(true);m.rotation.x=Math.PI/2;m.scale.setScalar(NESTGLB.sc);m.position.z=0;m.name='pfnest';nest.add(m);old.forEach(o=>o.visible=false);NESTD.eggs.forEach(e=>{e.position.z=.24;e.scale.set(.85,.85,1.1)})};
 if(NESTGLB.s)return put(NESTGLB.s);new THREE.GLTFLoader().load(NESTGLB.f,g=>{NESTGLB.s=g.scene;g.scene.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});put(g.scene)},undefined,e=>console.warn('nest glb',e))}
function nestClear(){try{if(NESTD.g&&NESTD.g.parent)NESTD.g.parent.remove(NESTD.g)}catch(e){}NESTD.g=null;NESTD.marks=null;NESTD.nest=null;NESTD.eggs=[]}
function nestMarkUpd(){if(!NESTD.marks||!NEST)return;NESTD.marks.forEach(k=>{const i=k.userData.i,op=i<NEST.on,nx=i===NEST.on&&NESTD.warned>=NEST.on+1;k.visible=op||nx;k.userData.ring.material.color.setHex(op?0x4ade80:0xfb923c);k.userData.ar.material.color.setHex(op?0xeafff3:0xffedd5)})}

(function(){
 if(NESTD.on){MODES.soon.inf=false;const _mo=modeOpen;modeOpen=function(k){return k==='inf'?!!MODES.on:_mo.apply(this,arguments)};
  const lab=()=>{const b=document.querySelector('#mInf b');if(b&&b.textContent!=='둥지 지키기')b.textContent='둥지 지키기'};addEventListener('load',()=>{lab();setTimeout(lab,800);setTimeout(lab,2500)})}
 /* 무한 판 만들기 → 둥지 판 표시(d.nest), 기록·체력 성장은 둥지용 */
 const _im=infMake;infMake=function(){if(!NESTD.on)return _im.apply(this,arguments);NESTD.mk=1;try{const d=_im.apply(this,arguments);d.nest=1;d.n='둥지 지키기';d.key='NEST';d.lb='둥지';d.intro=`${si('nest')} 둥지 지키기! 사방에서 오는 새로부터 가운데 알을 지켜요 · 최고 기록 ${infSV().best}웨이브`;return d}finally{NESTD.mk=0}};
 const _sv=infSV;infSV=function(){if(NESTD.mk||nestOn()){SV.nest=SV.nest||{best:0,ms:{}};SV.nest.ms=SV.nest.ms||{};return SV.nest}return _sv.apply(this,arguments)};
 const _iw=infWave;infWave=function(n){if(!(NESTD.mk||nestOn()))return _iw.apply(this,arguments);const k=INF.k;INF.k=NESTD.hk;try{return _iw.apply(this,arguments)}finally{INF.k=k}};
 /* 판 크기는 start 전에 바꿔야 8명의 판(grid)이 그 크기로 만들어짐 */
 const _s=start;start=function(){const d=typeof STG!=='undefined'&&STG.pend,on=!!(d&&d.nest);
  if(NEST||COLS!==7||ROWS!==16){NEST=null;setBoard(7,16)}
  if(on){/* 3D 장식(둘레 나무·입구 띠)은 처음 한 번 네모 판 크기로 만들어지므로 먼저 만들어 둠 */if(!R){const s0=S;S=null;try{init3()}catch(e){console.error(e)}finally{S=s0}}setBoard(NESTD.C,NESTD.C);NEST=nestBuild()}
  NESTD.warned=0;NESTD.l0=null;NESTD.shake=0;
  const r=_s.apply(this,arguments);try{if(typeof ART!=='undefined'&&ART.nestMode)ART.nestMode(on)}catch(e){}try{resize()}catch(e){}
  if(on){try{nestDeco()}catch(e){console.error(e)}}else nestClear();return r};
 /* 보스 미로 기술(모래 언덕·점프 등)은 네모 판 기준이라 둥지 판에선 쉼 */
 if(typeof stgTrick==='function'){const _tr=stgTrick;stgTrick=function(st){if(st&&st.d&&st.d.nest)return;return _tr.apply(this,arguments)}}
 const _t=stgTick;stgTick=function(dt){const r=_t.apply(this,arguments);if(!NEST||!nestOn())return r;try{const st=S.stg,w=st.wi+1,want=nestWant(w),p=S.pl[0];
   if(want>NEST.on){NEST.on=want;if(!S.sim){toast(`새 입구가 열렸어요! 이제 ${NEST_DIR[want-1]}에서도 새가 와요`);sfx('alarm')}try{refreshPaths(p)}catch(e){}nestMarkUpd()}
   const nx=nestWant(w+1);if(nx>NEST.on&&NESTD.warned<nx&&st.q&&!st.q.length&&!S.sim){NESTD.warned=nx;toast(`다음 웨이브부터 ${NEST_DIR[nx-1]} 입구가 열려요`);nestMarkUpd()}
   if(NESTD.l0!=null&&p.life<NESTD.l0)NESTD.shake=.5;NESTD.l0=p.life;
   if(NESTD.nest&&!S.sim){NESTD.shake=Math.max(0,NESTD.shake-dt);const k=NESTD.shake;NESTD.eggs.forEach((e,i)=>{e.rotation.y=k?Math.sin(S.t*40+i)*.35*k:0});const gl=NESTD.nest.getObjectByName('glow');if(gl){gl.material.opacity=k?.9:.35+.2*Math.sin(S.t*3);gl.material.color.setHex(k?0xef4444:0xfde047)}
    if(NESTD.marks)NESTD.marks.forEach(m=>{const op=m.userData.i<NEST.on;m.userData.ar.position.y=op?Math.sin(S.t*4)*.08:0;m.userData.ring.material.opacity=op?.8:.45+.4*Math.abs(Math.sin(S.t*5))})}
  }catch(e){console.error(e)}return r};
})();
