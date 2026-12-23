/* 🐦 v31.2 새 전체 다듬기(사용자 12-21 '모든 새 싹 다 회의해서 수정', 방향: 소품 크게·작은 무늬 빼기·위에서 보이는 실루엣).
   artFx('bird') 끝에서 bfApply(m,b)가 BFX[b.id]를 적용. 끄기 ?bfx=0. 소품(PROP)은 원점=붙는 점이라 scale만 키우면 붙은 자리에서 커짐.
   항목: s 모든 prop* 배율 · p {이름:배율} · hide [이름] · mv {이름:[dx,dy,dz]} · rz {이름:[rx,ry,rz] 더하기} */
const BFX={on:!/[?&]bfx=0/.test(location.search),D:{},
 ps:1.5,/* 공통: 따로 붙은 소품(prop*) 1.5배(회의 5명 공통 1.5~1.8) */
 keep:/Cape|Scarf|Jacket|Coat|Band|Strap|Tie|Chain|Bdg|Crown|Bro|Robo|Wheel|Mask|Pillow/,/* 옷·몸에 감는 것·몸 부품은 그대로(커지면 몸에서 떠 보임) */
 dot:.05};
Object.assign(BFX.D,{heron:{p:{propStamp:1}},
 /* 회의 고칠 목록(v31.2): 너무 커진 모자는 줄이고, 상징 소품은 더 크게 */
 demcrane:{p:{propHat:1.2}},pcondor:{p:{propHat:1,propBrk:1.8}},eggchief:{p:{propHat:1.2}},turkey:{p:{propHat:.85}},
 smpigeon:{p:{propPhone:2}},auroraowl:{p:{propLs:1.9}},burowl:{p:{propBag:1.8}},crane:{p:{propTowel:1.8}},magpie:{p:{propCard:2,propCard2:1.7}},uswal:{p:{propRev:1.7}},
 penguin:{p:{propScarf:1.3}},b_astro:{p:{propScarf:1.3}},
 woodpecker:{acc:[[0,-.19,.72,.16,1.7,[0xdc2626,0xb91c1c,0xef4444]]]},
 m_kite:{mg:2},m_cassowary:{mg:1.4}});/* 공통: 섞인 장식(artAcc) 중 가장 긴 변이 .05 미만인 깨알 점·줄은 뺌(아트 디렉터 규칙 2) */
/* 섞인 장식 고치기: P=[[geo,x,y,z,sx,sy,sz,rx,ry,rz,색],...]. f.acc=[[x,y,z,반지름,배율,색목록?],...] 그 구 안의(색목록이 있으면 그 색만) 부품을 그 점 기준으로 키움, f.dot=false면 깨알 빼기 안 함 */
function bfAcc(b,H,P){if(BFX.dump){(BFX.dump[b.id]=BFX.dump[b.id]||[]).push({H:{hy:H.hy,hz:H.hz,hr:H.hr,z0:H.z0},P:P.map(q=>{const g=q[0];if(!g.boundingBox)g.computeBoundingBox();const v=g.boundingBox.getSize(new THREE.Vector3());return[+q[1].toFixed(3),+q[2].toFixed(3),+q[3].toFixed(3),+Math.max(v.x*Math.abs(q[4]),v.y*Math.abs(q[5]),v.z*Math.abs(q[6])).toFixed(3),(q[10]>>>0).toString(16)]})})}if(!BFX.on||!P||!P.length)return P;const f=BFX.D[b.id]||{};const box=new THREE.Box3(),v=new THREE.Vector3();
 let Q=P;if(f.dot!==false){Q=P.filter(q=>{const g=q[0];if(!g.boundingBox)g.computeBoundingBox();box.copy(g.boundingBox).getSize(v);const L=Math.max(v.x*Math.abs(q[4]),v.y*Math.abs(q[5]),v.z*Math.abs(q[6]));return L>=(f.dotL||BFX.dot)})}
 const no=TOPS.on&&TOPS.D[b.id]&&TOPS.D[b.id].no;if(no)Q=Q.filter(q=>!no.some(([z,cs])=>q[3]>=z&&cs.includes(q[10]>>>0)));/* TOPS.D[id].no=[[이 높이 이상,색목록],...]: 큰 소품과 겹치는 옛 장식 빼기(?top=0이면 그대로) */
 if(f.acc)Q=Q.map(q=>{for(const[x,y,z,r,k,cs]of f.acc){if(cs&&!cs.includes(q[10]>>>0))continue;const dx=q[1]-x,dy=q[2]-y,dz=q[3]-z;if(dx*dx+dy*dy+dz*dz<=r*r){q=q.slice();q[1]=x+dx*k;q[2]=y+dy*k;q[3]=z+dz*k;q[4]*=k;q[5]*=k;q[6]*=k;break}}return q});
 if(f.recol)Q=Q.map(q=>{const c=f.recol[q[10]];if(c==null)return q;q=q.slice();q[10]=c;return q});
 return Q}
function bfApply(m,b){if(!BFX.on||!b)return;const f=BFX.D[b.id]||BFX.D[b.look]||{};
 const top=[];m.traverse(o=>{if(o!==m&&/^prop/.test(o.name||'')){let q=o.parent,inner=false;while(q&&q!==m){if(/^prop/.test(q.name||'')){inner=true;break}q=q.parent}if(!inner)top.push(o)}});
 for(const o of top){const k=(f.p&&f.p[o.name]!=null)?f.p[o.name]:(f.s!=null?f.s:(BFX.keep.test(o.name)?1:BFX.ps));if(k!==1)o.scale.multiplyScalar(k);if(f.mv&&f.mv[o.name]){const d=f.mv[o.name];o.position.x+=d[0];o.position.y+=d[1];o.position.z+=d[2]}if(f.rz&&f.rz[o.name]){const d=f.rz[o.name];o.rotation.x+=d[0];o.rotation.y+=d[1];o.rotation.z+=d[2]}}
 if(f.hide)m.traverse(o=>{if(f.hide.includes(o.name))o.visible=false});
 if(f.fn)try{f.fn(m,b)}catch(e){console.warn('bfx fn',b.id,e)}
 try{cuteApply(m,b)}catch(e){console.warn('cute',b.id,e)}
 try{topApply(m,b)}catch(e){console.warn('top',b.id,e)}}
/* 8,000G 새: MGA가 만든 피벗(그룹) 소품을 굽기 전에 키움. f.mg 모든 그룹 배율 · f.mgi {번호:배율} */
function bfMega(id,g,d){if(!BFX.on)return;
 const tp=TOPS.on&&TOPS.D[id];if(tp&&(tp.hg||tp.gs)){[...g.children,...d.children].filter(o=>o.type==='Group').forEach((o,i)=>{if(tp.gs&&tp.gs[i])o.scale.multiplyScalar(tp.gs[i]);if(tp.hg&&tp.hg.includes(i)){if(o.parent===g)g.remove(o);else o.visible=false}})}
 const f=tp&&tp.hg&&id==='m_kite'?null:BFX.D[id];if(!f||(f.mg==null&&!f.mgi))return;let i=0;for(const o of [...g.children,...d.children]){if(o.type!=='Group')continue;const k=f.mgi&&f.mgi[i]!=null?f.mgi[i]:(f.mg||1);i++;if(k!==1)o.scale.multiplyScalar(k)}}
/* 🧸 v31.3 귀여운 소품 시험(사용자 12-21 '헤어롤 병아리 같은 의견', 2번 진행): ?cute=1일 때만. 마음에 드는 것만 남길 예정.
   CUTE[id](add,H,z0) — add(이름,모양,색,위치,크기,회전) 은 둥근 덩어리+검은 외곽선을 'propCute' 그룹에 붙임 */
const CUTE={on:/[?&]cute=1/.test(location.search),off:/[?&]cute=0/.test(location.search),base:{chick:1,penguin:1,duck:1}/* v31.4 사용자 12-21 확정: 헤어롤 병아리·털모자 펭귄·밀짚모자 오리는 기본(?cute=0 끔), 나머지는 ?cute=1 시험 */,mats:{},
 m(c){return this.mats[c]||(this.mats[c]=new THREE.MeshStandardMaterial({color:c,roughness:.7,metalness:0}))},
 ol:null,geo:{},g(k,f){return this.geo[k]||(this.geo[k]=f())},
 D:{
  chick:(a,H)=>{const t=H.hz+H.hr;[-1,0,1].forEach((i,n)=>{a('rl','cyl',[0xec4899,0xf59e0b,0x06b6d4][n],[i*.1,H.hy+.03-Math.abs(i)*.03,t+.02-Math.abs(i)*.04],[.06,.17,.06],[0,0,Math.PI/2]);a('rp','box',0xffffff,[i*.1,H.hy+.03-Math.abs(i)*.03,t+.085-Math.abs(i)*.04],[.015,.15,.015])});return{hide:['propHeart']}},
  pigeon:(a,H,z0)=>{a('crust','rbox',0xb45309,[0,.08,z0+.25],[.3,.28,.05],[.2,0,0]);a('bread','rbox',0xfbbf24,[0,.08,z0+.276],[.25,.23,.03],[.2,0,0])},
  owl:(a,H)=>{const t=H.hz+H.hr;a('mask','rbox',0x1e3a8a,[0,H.hy+.06,t-.02],[.3,.1,.07],[-.5,0,0]);[-1,1].forEach(s=>a('eye','rbox',0xf9a8d4,[s*.07,H.hy+.035,t+.02],[.08,.03,.02],[-.5,0,0]))},
  dodo:(a,H)=>{const t=H.hz+H.hr;a('bowl','hemi',0xa16207,[0,H.hy+.02,t-.04],[.2,.2,.13]);a('rim','torus',0x854d0e,[0,H.hy+.02,t-.04],[.2,.2,.2])},
  penguin:(a,H)=>{const t=H.hz+H.hr;a('hat','hemi',0xdc2626,[0,H.hy,t-.06],[.17,.17,.12]);a('hband','cyl',0xffffff,[0,H.hy,t-.05],[.18,.04,.18],[Math.PI/2,0,0]);a('pom','sph',0xffffff,[0,H.hy,t+.1],[.065,.065,.065])},
  frostpeng:(a,H,z0)=>{a('ice','rbox',0x3b82f6,[0,.2,z0+.2],[.3,.24,.24],[.3,0,.15]);a('ice2','rbox',0xbfdbfe,[.03,.2,z0+.33],[.14,.12,.04],[.3,0,.15]);a('frost','hemi',0xffffff,[0,H.hy,H.hz+H.hr-.05],[.14,.14,.08])},
  goose:(a,H)=>{a('gum','sph',0xf472b6,[0,H.hy-H.hr-.16,H.hz-.02],[.1,.1,.1]);a('gum2','sph',0xfbcfe8,[-.03,H.hy-H.hr-.2,H.hz+.03],[.03,.03,.03]);return{scale:{propShades:1.5}}},
  duck:(a,H)=>{const t=H.hz+H.hr;a('brim','cyl',0xfde68a,[0,H.hy,t-.03],[.24,.02,.24],[Math.PI/2,0,0]);a('crown','cyl',0xfcd34d,[0,H.hy,t+.02],[.12,.08,.12],[Math.PI/2,0,0]);a('band','cyl',0xdc2626,[0,H.hy,t+.0],[.125,.025,.125],[Math.PI/2,0,0])}
 }};
function cuteApply(m,b){if(!b||CUTE.off||!(CUTE.on||CUTE.base[b.id]))return;const f=CUTE.D[b.id];if(!f)return;
 const H=headPos(b.id),z0=.26+((typeof LIFT!=='undefined'&&LIFT[b.id])||0),G=new THREE.Group();G.name='propCute';
 const OL=CUTE.ol||(CUTE.ol=new THREE.MeshBasicMaterial({color:0x141420,side:THREE.BackSide}));
 const GEO={cyl:()=>new THREE.CylinderGeometry(1,1,1,18),box:()=>new THREE.BoxGeometry(1,1,1),sph:()=>new THREE.SphereGeometry(1,18,12),
  hemi:()=>new THREE.SphereGeometry(1,18,10,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2),torus:()=>new THREE.TorusGeometry(1,.07,8,24),
  rbox:()=>{const q=new THREE.BoxGeometry(1,1,1,4,4,4),p=q.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=.5/Math.max(.5,v.length()*.78);v.multiplyScalar(Math.min(1,k*1.18));p.setXYZ(i,Math.max(-.5,Math.min(.5,v.x)),Math.max(-.5,Math.min(.5,v.y)),Math.max(-.5,Math.min(.5,v.z)))}q.computeVertexNormals();return q}};
 const add=(n,k,c,p,s,r)=>{const geo=CUTE.g(k,GEO[k]),o=new THREE.Mesh(geo,CUTE.m(c));o.name='cute_'+n;o.position.set(p[0],p[1],p[2]);o.scale.set(s[0],s[1],s[2]);if(r)o.rotation.set(r[0],r[1],r[2]);G.add(o);
  if(k!=='torus'){const L=new THREE.Mesh(geo,OL);L.position.copy(o.position);L.rotation.copy(o.rotation);L.scale.set(s[0]+.022,s[1]+.022,s[2]+.022);G.add(L)}return o};
 const r=f(add,H,z0)||{};if(r.hide)m.traverse(o=>{if(r.hide.includes(o.name))o.visible=false});if(r.scale)m.traverse(o=>{if(r.scale[o.name])o.scale.multiplyScalar(r.scale[o.name])});
 G.traverse(o=>{o.userData.noStone=1});m.add(G)}

/* 👑 v31.8 위에서 보이는 대표 소품(사용자 12-22 '디자인 개선 더 열심히'): 8,000G 새·스테이지 새는 웃긴 소품이 배·발밑에 있거나 세로로 서 있어서 게임 화면(위에서 봄)에선 안 보였음 →
   등·머리 위에 한눈에 읽히는 큰 소품 1개. 끄기 ?top=0.
   TOPS.D[id]={hg:[안 보이게 할 MGA 그룹 번호(g 다음 d 순서)], gs:{번호:배율}, f(a,o), fn(m)} · a(모양,색,위치,크기,회전,외곽선 없음)·o={H,z0,bx,by,bz,top(등 꼭대기 z)}
   부품은 새마다 한 덩어리로 합쳐 그림(색 1 + 외곽선 1 = 그리기 2번) */
const TOPS={on:!/[?&]top=0/.test(location.search),gc:{},mc:{},geo:{},
 shp:(k,P,d)=>()=>{const s=new THREE.Shape();P(s);const g=new THREE.ExtrudeGeometry(s,{depth:d||1,bevelEnabled:false,curveSegments:10});g.translate(0,0,-(d||1)/2);return g},
 G(k){return this.geo[k]||(this.geo[k]=(this.K[k])())},K:{},D:{}};
Object.assign(TOPS.K,{
 sph:()=>new THREE.SphereGeometry(1,18,12),bal:()=>new THREE.SphereGeometry(1,12,8),/* 작은 공(조각 수 절반) */cyl:()=>new THREE.CylinderGeometry(1,1,1,20).rotateX(Math.PI/2),/* 축이 z(위) */
 cone:()=>new THREE.ConeGeometry(1,1,16).rotateX(Math.PI/2),box:()=>CUTE_RB(),hemi:()=>new THREE.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2),
 pyr:()=>new THREE.CylinderGeometry(.001,1,1,4).rotateX(Math.PI/2).rotateZ(Math.PI/4),ring:()=>new THREE.TorusGeometry(1,.13,8,28),
 horn:()=>new THREE.CylinderGeometry(1,.3,1,20).rotateX(Math.PI/2),/* 위로 벌어지는 나팔 */
 plus:TOPS.shp('plus',s=>{const a=.34;[[-a,1],[a,1],[a,a],[1,a],[1,-a],[a,-a],[a,-1],[-a,-1],[-a,-a],[-1,-a],[-1,a],[-a,a]].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y))}),
 tree:TOPS.shp('tree',s=>{[[0,1],[.5,.4],[.26,.4],[.72,-.15],[.4,-.15],[.9,-.72],[.2,-.72],[.2,-1],[-.2,-1],[-.2,-.72],[-.9,-.72],[-.4,-.15],[-.72,-.15],[-.26,.4],[-.5,.4]].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y))}),
 flame:TOPS.shp('flame',s=>{s.moveTo(0,1.1);s.bezierCurveTo(.1,.6,.75,.3,.7,-.3);s.bezierCurveTo(.65,-.85,.3,-1,0,-1);s.bezierCurveTo(-.4,-1,-.75,-.75,-.68,-.2);s.bezierCurveTo(-.62,.1,-.42,.15,-.38,.45);s.bezierCurveTo(-.2,.3,-.05,.6,0,1.1)}),
 blade:TOPS.shp('blade',s=>{s.moveTo(0,0);s.bezierCurveTo(.5,.1,.62,.75,.2,1);s.bezierCurveTo(-.15,1.05,-.3,.5,0,0)}),
 leaf:TOPS.shp('leaf',s=>{s.moveTo(0,0);s.quadraticCurveTo(.5,.5,0,1);s.quadraticCurveTo(-.5,.5,0,0)}),
 loop:TOPS.shp('loop',s=>{s.moveTo(0,0);s.bezierCurveTo(.3,.55,1,.75,1,.1);s.bezierCurveTo(1,-.6,.3,-.5,0,0)}),/* 리본 고리 한쪽 */
 fan:TOPS.shp('fan',s=>{s.moveTo(-.12,0);s.lineTo(-.34,.8);s.quadraticCurveTo(0,1.2,.34,.8);s.lineTo(.12,0)}),
 tri:TOPS.shp('tri',s=>{s.moveTo(0,1);s.lineTo(.6,-1);s.lineTo(-.6,-1)})});
TOPS.K.heart=TOPS.shp('heart',s=>{s.moveTo(0,-1);s.bezierCurveTo(-.3,-.6,-1.1,-.2,-1,.36);s.bezierCurveTo(-.9,.96,-.16,1,0,.5);s.bezierCurveTo(.16,1,.9,.96,1,.36);s.bezierCurveTo(1.1,-.2,.3,-.6,0,-1)});
TOPS.K.bolt=TOPS.shp('bolt',s=>{[[.25,1],[-.62,-.12],[-.08,-.12],[-.3,-1],[.62,.22],[.08,.22]].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y))});/* 번개 */
for(let i=0;i<8;i++)TOPS.K['w'+i]=()=>new THREE.SphereGeometry(1,5,8,i*Math.PI/4,Math.PI/4,0,Math.PI/2).rotateX(Math.PI/2);/* 낙하산 조각 */
function CUTE_RB(){const q=new THREE.BoxGeometry(1,1,1,4,4,4),p=q.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=.5/Math.max(.5,v.length()*.78);v.multiplyScalar(Math.min(1,k*1.18));p.setXYZ(i,Math.max(-.5,Math.min(.5,v.x)),Math.max(-.5,Math.min(.5,v.y)),Math.max(-.5,Math.min(.5,v.z)))}q.computeVertexNormals();return q}
Object.assign(TOPS.D,{
 /* 얼음찜질 따오기: 머리 위 둥근 얼음주머니(파랑+흰 마개) · 등에 빨간 십자 구급상자 */
 m_ibis:{hg:[0,1],f:(a,o)=>{const{H}=o,t=H.hz+H.hr;a('sph',0x38a8ff,[0,H.hy+.01,t+.02],[.18,.18,.085]);a('sph',0x9fdcff,[-.07,H.hy-.05,t+.07],[.06,.05,.035],null,1);a('cyl',0xffffff,[0,H.hy+.01,t+.12],[.07,.07,.06]);
   a('box',0x2f7fe0,[0,.1,o.top+.05],[.36,.3,.17]);a('box',0xeaf6ff,[0,.1,o.top+.13],[.37,.31,.05]);[0,1,2].forEach(i=>a('box',0x2f9bff,[0,.1,o.top+.16],[.035,.2,.015],[0,0,i*Math.PI/3],1))}}/* 아이스박스+눈꽃(빨간 십자는 적십자 표장이라 쓰지 않음) */,
 /* 바람잡이 바위닭: 등에 눕힌 큰 선풍기(날개가 돎) */
 m_andes:{hg:[0,2,3],f:(a,o)=>{a('cyl',0x2a2f3a,[0,.12,o.top+.0],[.06,.06,.12]);a('ring',0x2ec4b6,[0,.12,o.top+.09],[.23,.23,.2])},
  spin:{p:o=>[0,.12,o.top+.1],f:a=>{for(let i=0;i<3;i++)a('blade',0xffffff,[0,0,0],[.19,.2,.025],[0,0,i*Math.PI*2/3]);a('sph',0xffd23f,[0,0,.02],[.055,.055,.04])}}},
 /* 응원단장 금강앵무: 등에 큰 노란 메가폰 */
 m_macaw:{hg:[0],f:(a,o)=>{const r=[Math.PI/2-.25,0,0],z=o.top+.09;a('horn',0xf5b800,[0,.1,z],[.2,.2,.38],r);a('cyl',0xffffff,[0,-.09,z+.05],[.205,.205,.05],r);a('box',0x6d28d9,[0,.3,z-.04],[.17,.12,.15])}},
 /* 폭죽 퍼핀: 등에 눕힌 큰 빨간 로켓 */
 m_puffin:{hg:[7,8],f:(a,o)=>{const z=o.top+.1,r=[Math.PI/2,0,0];a('cyl',0xff2d2d,[0,.1,z],[.1,.1,.36],r);a('cyl',0xffd23b,[0,.02,z],[.104,.104,.06],r,1);a('cyl',0xffd23b,[0,.18,z],[.104,.104,.06],r,1);a('cone',0xffffff,[0,-.16,z],[.105,.105,.17],r);
   [-1,1].forEach(s=>a('tri',0xffd23b,[s*.13,.25,z],[.09,.09,.03]));a('flame',0xff8a1a,[0,.4,z],[.1,.12,.05],[0,0,0]);a('flame',0xfff06a,[0,.37,z+.02],[.05,.07,.04],null,1)}},
 /* 세계일주 제비갈매기: 지구본 배낭 크게 */
 m_tern:{gs:{0:1.65,1:1.65}},
 /* 천사인 척 눈풀머: 등에 큰 보라 선물 리본(무료 시향) */
 m_snowpet:{f:(a,o)=>{const z=o.top+.03;[-1,1].forEach(s=>{a('loop',0x9b3fe0,[0,.12,z],[s*.24,.24,.07]);a('leaf',0x7a27bd,[0,.12,z-.02],[.13,.3,.04],[0,0,s*2.6])});a('sph',0xc77dff,[0,.12,z+.02],[.065,.065,.055])}},
 /* 대장장이 해머코프: 등에 달군 큰 망치 */
 m_hammer:{hg:[0,1,2],f:(a,o)=>{const z=o.top+.08;a('box',0xc98a4a,[.0,.2,z],[.07,.5,.07],[0,0,.35]);a('box',0x4b5563,[.09,-.03,z+.02],[.4,.18,.17],[0,0,.35]);a('box',0xff5a1a,[-.085,-.093,z+.025],[.11,.19,.18],[0,0,.35]);a('box',0xffd23f,[-.12,-.105,z+.08],[.05,.12,.08],[0,0,.35],1);a('box',0xffd23f,[.09,-.03,z+.1],[.06,.185,.02],[0,0,.35],1)}},
 /* 갈대아저씨 해오라기: 등에서 부채처럼 퍼진 부들(갈대) */
 m_bittern:{hg:[0],f:(a,o)=>{const y=.02,z=o.top+.0;[-1.05,-.5,0,.5,1.05].forEach((r,i)=>{const L=i%2?.62:.5,X=q=>[-Math.sin(r)*q,y+Math.cos(r)*q,z+.05+q*.28];a('box',0x5f9e2f,X(L*.45),[.03,L,.03],[.27,0,r]);a('box',0x7a3f18,X(L*.95),[.085,.2,.085],[.27,0,r]);a('box',0xffe9a8,X(L*.95+.13),[.025,.07,.025],[.27,0,r],1)});
   [-.78,.78,-.25,.25].forEach(r=>a('leaf',0x9be23a,[0,y,z+.05],[.15,.44,.02],[.3,0,r]));a('box',0xff5a4a,[0,y+.05,z+.05],[.15,.06,.09])}},
 /* 부우웅 카카포: 등에 노란 나무 방향제(차에 거는 것) */
 m_kakapo:{hg:[0],f:(a,o)=>{const z=o.top+.03;a('tree',0xffd21f,[0,.12,z],[.2,.24,.05],[-.12,0,.2]);a('tree',0xff8a1a,[0,.12,z+.03],[.11,.13,.02],[-.12,0,.2],1);a('ring',0xffffff,[-.055,-.15,z+.03],[.05,.05,.06],[0,0,0])}},
 /* 불쏘시개 솔개: 등에 장작 두 개와 큰 불꽃 */
 m_kite:{hg:[0,1,2],f:(a,o)=>{const z=o.top+.03;[-1,1].forEach(s=>{a('box',0x8a4f22,[0,-.02,z],[.08,.36,.08],[0,0,s*.95]);[-1,1].forEach(q=>a('sph',0xf2c98a,[-s*Math.sin(.95)*.17*q,-.02+Math.cos(.95)*.17*q,z],[.036,.036,.036],null,1))});
   a('flame',0xff3d1a,[0,.17,z+.09],[.19,.25,.05],[.35,0,0]);a('flame',0xff9a1a,[0,.13,z+.12],[.125,.17,.04],[.35,0,0],1);a('flame',0xfff06a,[0,.09,z+.14],[.065,.09,.04],[.35,0,0],1)}},
 /* 빙판질주 칼새: 등에 큰 스케이트화 */
 m_swift:{hg:[2],f:(a,o)=>{const z=o.top+.06,R=-.35,c=Math.cos(R),q=Math.sin(R),P=(u,v,h)=>[u*c-v*q,.1+u*q+v*c,z+(h||0)];a('box',0xffffff,P(.03,.1),[.2,.22,.13],[0,0,R]);a('box',0xffffff,P(-.03,-.06),[.32,.16,.13],[0,0,R]);a('box',0xff3b5c,P(.03,.2),[.21,.06,.14],[0,0,R]);a('box',0x9fb3c8,P(-.03,-.18),[.42,.045,.06],[0,0,R]);[-.0,.08].forEach(v=>a('box',0x2563eb,P(-.02,v,.065),[.12,.025,.02],[0,0,R],1))}},
 /* 찰칵 금조: 등에 큰 카메라(렌즈가 위를 봄) */
 m_rrun:{hg:[0],f:(a,o)=>{const z=o.top+.05;a('box',0x23262f,[0,.02,z],[.36,.27,.15]);a('box',0xff3b3b,[0,-.105,z+.01],[.34,.03,.13],null,1);a('cyl',0xdfe6ee,[0,.03,z+.1],[.105,.105,.07]);a('cyl',0x1b3f8f,[0,.03,z+.14],[.078,.078,.02],null,1);a('sph',0x8fd3ff,[-.03,.0,z+.15],[.025,.025,.012],null,1);a('box',0xffe14a,[.13,.11,z+.085],[.07,.05,.04],null,1)}},
 /* 코집게 후투티: 늘 펼친 부채 볏(끝은 검정) */
 m_fulmar:{hg:[2],f:(a,o)=>{const{H}=o,z=H.hz+H.hr*.75;for(let i=-3;i<=3;i++){const r=-i*.42;a('fan',i%2?0xd9480f:0xf07a1c,[0,H.hy+.02,z+.03*(3-Math.abs(i))/3],[.17,.3,.03],[.35,0,r]);a('sph',0x17181d,[Math.sin(-r)*.31,H.hy+.02+Math.cos(r)*.29,z+.11+.03*(3-Math.abs(i))/3],[.05,.05,.03])}}},
 /* 열기도깨비 이프리트: 노란 도깨비뿔 두 개 · 등에 뾰족 방망이 */
 m_ifrit:{hg:[0,1,2,3],f:(a,o)=>{const{H}=o,t=H.hz+H.hr*.6;[-1,1].forEach(s=>{a('cone',0xffd23f,[s*.15,H.hy+.0,t+.08],[.07,.07,.24],[0,s*.75,0]);a('sph',0xff7a1a,[s*.085,H.hy,t+.02],[.075,.075,.05])});
   const z=o.top+.08,R=.45,c=Math.cos(R),q=Math.sin(R),P=(u,v,h)=>[u*c-v*q,.2+u*q+v*c,z+(h||0)];a('horn',0x8a3b12,P(0,-.02),[.14,.14,.4],[Math.PI/2,0,R]);a('cyl',0xffd23f,P(0,.2),[.055,.055,.09],[Math.PI/2,0,R]);[[-.06,-.14],[.06,-.08],[-.02,.03]].forEach(([u,v])=>a('sph',0xffffff,P(u,v,.11),[.042,.042,.035],null,1))}},
 /* 깃펜비서 킥수리: 등에 결재판(초록 체크) */
 m_secretary:{f:(a,o)=>{const z=o.top+.02;a('box',0xb8743a,[0,.1,z],[.31,.4,.05]);a('box',0xffffff,[0,.12,z+.03],[.25,.31,.02],null,1);a('box',0xcbd5e1,[0,-.08,z+.045],[.14,.06,.04]);a('box',0x16a34a,[-.05,.09,z+.05],[.035,.1,.02],[0,0,.75],1);a('box',0x16a34a,[.025,.12,z+.05],[.035,.2,.02],[0,0,-.6],1)}},
 /* 고무장갑 콘도르: 머리에 쓴 분홍 고무장갑(닭 볏처럼) */
 m_condor:{f:(a,o)=>{const{H}=o,t=H.hz+H.hr;a('box',0xff4f86,[0,H.hy+.05,t+.0],[.27,.25,.12]);a('cyl',0xffb3cb,[0,H.hy+.17,t-.03],[.12,.12,.05],[Math.PI/2+.3,0,0]);[-1.5,-.5,.5,1.5].forEach(i=>a('sph',0xff4f86,[i*.07,H.hy-.1+Math.abs(i)*.025,t+.03],[.04,.125,.045],[0,0,i*.17]));a('sph',0xff4f86,[.15,H.hy+.02,t+.0],[.09,.036,.036],[0,0,.55])}},
 /* 스테이지: 비단깃새 낙하산을 위에서 보이는 무지개 돔으로 · 검은머리물떼새 해 후광을 위로 눕힘 */
 s_quetzal:{fn:m=>{const x=m.getObjectByName('sbx');if(x)x.children.forEach(o=>{if(o.geometry&&o.geometry.type==='TorusGeometry')o.visible=false})},f:(a,o)=>{const c=[0xef4444,0xf8fafc,0xf59e0b,0xf8fafc,0x3b82f6,0xf8fafc,0x8b5cf6,0xf8fafc];for(let i=0;i<8;i++)a('w'+i,c[i],[0,.2,o.top+.2],[.27,.27,.17],null,1);a('hemi',0x141420,[0,.2,o.top+.185],[.29,.29,.17],null,2);a('sph',0xffd23f,[0,.2,o.top+.37],[.04,.04,.03])}},
 /* v31.9 디자인팀(아트 디렉터) 약한 새 15종: 초록 판에 묻히거나 서로 헷갈리는 새부터 */
 parrot:{f:(a,o)=>{const z=o.top+.07;a('box',0xffffff,[0,.1,z],[.46,.34,.07]);a('tri',0xffffff,[.1,-.11,z],[.07,.09,.05],[0,0,Math.PI+.3]);[-.075,.075].forEach(x=>{a('box',0xff2a2a,[x,.14,z+.045],[.06,.16,.02],null,1);a('sph',0xff2a2a,[x,.015,z+.045],[.035,.035,.02],null,1)})}},
 hatch_dark:{f:(a,o)=>{const z=o.top-.02;a('sph',0xa855f7,[0,.27,z],[.18,.17,.15]);a('sph',0xc084fc,[.17,.2,z],[.12,.12,.1]);a('sph',0xc084fc,[-.16,.23,z],[.13,.12,.11]);a('sph',0xe9d5ff,[-.04,.23,z+.13],[.07,.07,.05],null,1)}},
 archaeo_g:{f:(a,o)=>{const z=o.top+.03;a('cyl',0xf4e4bc,[0,.08,z],[.24,.24,.11]);for(let i=0;i<26;i++){const q=i*.5,r=.2-i*.0068;a('sph',i%3?0x8a5a2b:0x6b4220,[Math.cos(q)*r,.08+Math.sin(q)*r,z+.055],[.034-i*.0006,.034-i*.0006,.02],null,1)}a('horn',0xf4e4bc,[.19,.19,z],[.1,.1,.2],[Math.PI/2,0,.6])}},
 hatch_thunder:{f:(a,o)=>{const z=o.top+.07,r=[Math.PI/2,0,0];a('cyl',0x1f2430,[0,.13,z],[.1,.1,.24],r);a('cyl',0xf08a24,[0,-.03,z],[.103,.103,.12],r);a('cyl',0xe5e7eb,[0,-.11,z],[.045,.045,.05],r);a('box',0xffe14a,[.0,.13,z+.1],[.04,.13,.02],null,1);a('box',0xffe14a,[.0,.13,z+.1],[.13,.04,.02],null,1)}},
 /* 갓깬 삐약이(v31.14 다시): 노란 몸 + 머리에 금 간 껍데기 모자(톱니 테두리) */hatch_chick:{f:(a,o)=>{const H=o.H,r=H.hr*.95,y=H.hy+.05,z=H.hz+H.hr*.52;a('hemi',0xe8d8b8,[0,y,z],[r,r,r*.9],[-.35,0,0]);for(let i=0;i<8;i++){const q=i*Math.PI/4;a('box',0xe8d8b8,[Math.cos(q)*r*.93,y+Math.sin(q)*r*.88,z+.01+Math.sin(q)*-.055],[.075,.075,.05],[-.35,0,q+Math.PI/4])}
   [[-.03,.08,.8],[.025,.02,-.8],[-.03,-.04,.8]].forEach(([x,q,w])=>a('box',0x4a3b2c,[x,y+q,z+r*.93],[.024,.09,.02],[-.35-q*2,0,w],1))}},
 /* 탈주 칠면조: 몸값(금화) 자루를 메고 도망 */turkey:{f:(a,o)=>{const z=o.top+.06;a('sph',0xc98500,[.02,.12,z],[.22,.23,.15]);a('cyl',0xc98500,[.02,-.12,z+.04],[.07,.07,.09],[.9,0,0]);a('ring',0x5a2408,[.02,-.09,z+.03],[.078,.078,.1],[.9,0,0],1);a('cyl',0x5a2408,[.02,.13,z+.14],[.14,.14,.03]);a('cyl',0xffc400,[.02,.13,z+.16],[.115,.115,.02],null,1);a('box',0x5a2408,[.02,.13,z+.175],[.035,.13,.012],null,1)}},
 frostpeng:{f:(a,o)=>{const z=o.top+.06;a('box',0xff3d6e,[0,.12,z],[.25,.34,.13]);a('box',0xffffff,[0,.0,z+.01],[.265,.13,.14]);a('box',0xe8b878,[0,.34,z],[.07,.15,.045])}},
 /* 눈보라 갈매기(눈사람 콘셉트): 당근 코 */blizgull:{f:(a,o)=>{const z=o.top+.08;a('cone',0xff7a1a,[0,.02,z],[.12,.12,.44],[Math.PI/2,0,0]);[-.6,0,.6].forEach(r=>a('leaf',0x65c21e,[0,.22,z],[.11,.22,.05],[0,0,r]));[-.02,.1].forEach(y=>a('box',0xc2500c,[.03,y,z+.075],[.09,.018,.012],null,1))}},
 falcon:{f:(a,o)=>{const z=o.top+.05,B=(x,y,w,h)=>a('box',0x111318,[x,.08+y,z+.035],[w,h,.02],null,1);a('cyl',0xffffff,[0,.08,z],[.23,.23,.05]);a('ring',0xe11d2e,[0,.08,z+.02],[.2,.2,.2],null,1);
   B(-.05,.075,.085,.028);B(-.08,.045,.028,.06);B(-.05,.01,.085,.028);B(-.02,-.025,.028,.06);B(-.05,-.06,.085,.028);B(.065,.075,.08,.028);B(.065,-.06,.08,.028);B(.038,.008,.026,.14);B(.095,.008,.026,.14)}},
 plague:{f:(a,o)=>{const z=o.top+.06;a('box',0xff8fb8,[0,.1,z],[.42,.29,.17]);a('sph',0x3b1a2a,[0,.1,z+.085],[.12,.07,.02],null,1);[-.35,.4].forEach((r,i)=>a('leaf',i?0xffffff:0xe8edf5,[0,.06,z+.1],[.2,.24,.04],[.7,0,r]))}},
 archaeo:{f:(a,o)=>{const z=o.top+.07;a('box',0xfff6dc,[0,.08,z],[.4,.11,.11],[0,0,.35]);[-1,1].forEach(s=>[-1,1].forEach(q=>a('sph',0xfff6dc,[s*.2*Math.cos(.35)-q*.06*Math.sin(.35),.08+s*.2*Math.sin(.35)+q*.06*Math.cos(.35),z],[.08,.08,.075])))}},
 /* 🍳 v31.13 알부자 회장닭: 칠면조와 위에서 똑같은 검은 모자였음 → 신사 모자 위에 달걀 프라이 */eggchief:{f:(a,o)=>{const H=o.H,y=H.hy+.01,z=H.hz+H.hr+.27;a('sph',0xffffff,[0,y,z],[.21,.2,.04]);[[.16,.1,.1],[-.17,.05,.11],[.05,-.17,.1],[-.08,.17,.09]].forEach(([x,q,r])=>a('sph',0xffffff,[x,y+q,z],[r,r,.038]));a('sph',0xffb300,[.01,y+.01,z+.035],[.105,.105,.07],null,1);a('sph',0xfff3b0,[-.025,y+.045,z+.095],[.03,.022,.012],null,1)}},
 /* 🐦 v32.1 위에서 보면 덩어리였던 새 6종(회의 docs/meetings/2026-12-23-디자인회의_로비·새6종.md) */
 /* 일진 거위: 검은 가죽 잠바 + 등판 해골 */goose:{f:(a,o)=>{const z=o.z0+.02,t=o.top;a('sph',0x1d1f29,[0,.1,z],[o.bx*1.09,o.by*.78,o.bz*1.09]);a('sph',0xffffff,[0,.16,t+.0],[.125,.115,.05]);a('box',0xffffff,[0,.045,t+.005],[.13,.07,.06]);[-1,1].forEach(q=>a('sph',0x14151c,[q*.05,.15,t+.045],[.034,.038,.014],null,1));[-.03,.03].forEach(x=>a('box',0x14151c,[x,.035,t+.04],[.012,.05,.012],null,1))}},
 /* 스몸비 비둘기: 코앞에 큰 폰(화면이 하늘을 봄) */smpigeon:{fn:m=>{const x=m.getObjectByName('propPhone');if(x)x.visible=false},f:(a,o)=>{const H=o.H,y=H.hy-H.hr-.27,z=H.hz-.06;a('box',0x15171f,[0,y,z],[.38,.52,.06],[.22,0,0]);a('box',0x35d6ff,[0,y,z+.03],[.33,.45,.02],[.22,0,0],1);a('box',0xffffff,[0,y+.1,z+.062],[.2,.12,.012],[.22,0,0],1);[-.03,-.1].forEach((q,i)=>a('box',i?0xffffff:0xff4f86,[i?-.03:.0,y+q,z+.04+q*.22],[i?.14:.2,.04,.012],[.22,0,0],1))}},
 /* 야근 올빼미: 등에 큰 커피잔(위에서 커피가 보임) */owl:{fn:m=>{const x=m.getObjectByName('propMug');if(x)x.visible=false},f:(a,o)=>{const z=o.top+.07,y=.12;a('cyl',0xffffff,[0,y,z],[.21,.21,.2]);a('cyl',0x4a2511,[0,y,z+.1],[.165,.165,.02],null,1);a('sph',0xe8c79a,[-.03,y+.02,z+.112],[.075,.05,.012],null,1);a('ring',0xffffff,[.26,y,z],[.08,.08,.12])}},
 /* 대머리 독수리: 금발 가발에 어울리는 큰 분홍 빗 */eagle:{f:(a,o)=>{const z=o.top+.05,R=.32,c=Math.cos(R),q=Math.sin(R),P=(u,v)=>[u*c-v*q,.17+u*q+v*c,z];a('box',0xff4fa0,P(0,.075),[.54,.09,.08],[0,0,R]);for(let i=-3;i<=3;i++)a('box',0xff4fa0,P(i*.078,-.045),[.036,.17,.06],[0,0,R])}},
 /* 월급루팡 도요새: 등에 덮은 달 무늬 이불 */sandpip:{f:(a,o)=>{const t=o.top;a('sph',0x2f6fe8,[0,.12,o.z0+.03],[o.bx*1.14,o.by*.86,o.bz*1.12]);a('sph',0xffe14a,[0,.16,t+.035],[.15,.15,.035],null,1);a('sph',0x2f6fe8,[.075,.195,t+.05],[.125,.125,.035],null,1);[[-.2,.02],[.19,.02]].forEach(([x,y])=>a('sph',0xffffff,[x,y,t-.03],[.035,.035,.03],null,1))}},
 /* 철거반장 두루미: 등에 검노 빗금 공사판(안전모는 작게) */demcrane:{fn:m=>{const x=m.getObjectByName('propHat');if(x)x.scale.multiplyScalar(.74)},f:(a,o)=>{const z=o.top+.04;a('box',0xffc81f,[0,.16,z],[.5,.3,.07]);[-.17,-.02,.13].forEach(x=>a('box',0x15171f,[x+.02,.16,z+.037],[.07,.33,.012],[0,0,-.5],1));[-1,1].forEach(q=>a('sph',0xff3b30,[q*.2,.33,z+.05],[.05,.05,.05]))}},
 /* 🐣 v32.2 스테이지 새 6종(회의 docs/meetings/2026-12-23-디자인회의_광장·스테이지새.md) */
 /* 금수저 병아리: 보라 벨벳 방석에 누운 큰 금수저 */hatch_gold:{f:(a,o)=>{const z=o.top+.04,R=.5,c=Math.cos(R),q=Math.sin(R),P=(u,v,h)=>[u*c-v*q,.12+u*q+v*c,z+h];a('box',0x7c2fd6,[0,.12,z],[.42,.4,.09]);a('box',0xffc400,P(0,-.1,.07),[.055,.3,.04],[0,0,R]);a('sph',0xffc400,P(0,.12,.07),[.1,.135,.045],[0,0,R]);a('sph',0xfff2a8,P(-.025,.14,.105),[.04,.065,.015],[0,0,R],1)}},
 /* 피뢰침 수염수리: 등에 내리꽂힌 큰 번개 */s_lammergeier:{f:(a,o)=>{a('bolt',0xffe135,[0,.16,o.top+.05],[.42,.44,.07],[0,0,-.1])}},
 /* 찜질방 사막꿩: 큰 양머리 수건 */s_sandgrouse:{f:(a,o)=>{const H=o.H,y=H.hy+.07,z=H.hz+H.hr*.95;a('sph',0xffffff,[0,y,z],[H.hr*1.2,H.hr*1.05,.085]);[-.045,.045].forEach(q=>a('box',0xff5f93,[0,y+q,z+.078],[H.hr*1.7,.028,.02],null,1));[-1,1].forEach(q=>{const x=q*(H.hr+.13);a('cyl',0xffffff,[x,y,z],[.155,.155,.14]);[.12,.07].forEach(r=>a('ring',0xff5f93,[x,y,z+.07],[r,r,.09],null,1));a('sph',0xff5f93,[x,y,z+.075],[.025,.025,.015],null,1)})}},
 /* 문워크 푸른발얼가니새: 앞뒤로 엇갈린 큰 파란 물갈퀴(문워크 자세) */s_booby:{fn:m=>m.traverse(q=>{if(q.isMesh&&q.material&&q.material.color&&q.material.color.getHex()===0x1e90ff)q.visible=false}),f:(a,o)=>{[-1,1].forEach(q=>{const x=q*.27,y=q<0?-.14:.3,R=q*.14;a('fan',0x19a7ff,[x,y+.13,.07],[.36,-.3,.06],[0,0,R]);a('sph',0x19a7ff,[x,y+.12,.07],[.06,.07,.045]);[-1,0,1].forEach(t=>a('sph',0x19a7ff,[x+t*.085+q*.03,y-.15+(t?.03:0),.075],[.05,.07,.045]));[-.5,.5].forEach(t=>a('box',0x0b5fb0,[x+t*.075+q*.015,y-.03,.12],[.02,.17,.01],[0,0,t*.5+R],1))})}},
 /* 숯불 호아친: 등에 멘 큰 석쇠(빨간 숯·검은 철망) */s_hoatzin:{f:(a,o)=>{const z=o.top+.06;a('box',0x23262f,[0,.12,z],[.48,.42,.12]);a('box',0xff3b14,[0,.12,z+.055],[.4,.34,.02],null,1);[[-.1,.04],[.09,.18],[-.05,.22],[.12,.02]].forEach(([x,y])=>a('sph',0xffb01f,[x,y,z+.065],[.055,.045,.012],null,1));[-.12,-.04,.04,.12].forEach(x=>a('box',0x15171f,[x,.12,z+.085],[.02,.36,.015],null,1));a('box',0x8a4f22,[.03,.12,z+.12],[.5,.03,.03],[0,0,.12]);[-.13,0,.13].forEach((x,i)=>a('sph',i===1?0x3fae3a:0xa8481c,[x+.03,.12+x*.12,z+.13],[.06,.055,.05]))}},
 /* 샤워캡 뱁새: 분홍 물방울무늬 샤워캡을 크게 */s_tit:{f:(a,o)=>{const H=o.H,r=H.hr*1.5,y=H.hy+.05,z=H.hz+H.hr*.35;a('sph',0xffffff,[0,y,z-.03],[r*1.1,r*1.1,.05]);a('hemi',0xff4f9e,[0,y,z],[r,r,r*.8]);[[0,0,1],[.6,.1,.76],[-.55,.25,.76],[.15,.62,.74],[-.3,-.55,.74],[.4,-.5,.72]].forEach(([x,q,h])=>a('sph',0xffffff,[x*r,y+q*r,z+r*.8*h],[.036,.036,.022],null,1))}},
 /* 🐦 v32.5 상점·스테이지 새 8종(위에서 보면 소품이 안 보이거나 다른 새와 헷갈리던 새) */
 /* 각설이 도도새: 등에 가로로 멘 큰 장구(북면 두 개 + 팽팽한 흰 줄) */dodo:{f:(a,o)=>{const z=o.top+.1,y=.1;[-1,1].forEach(q=>{a('horn',0xc4321f,[q*.18,y,z],[.175,.175,.32],[0,q*Math.PI/2,0]);a('cyl',0xfff1cf,[q*.37,y,z],[.25,.25,.08],[0,Math.PI/2,0]);a('box',0xffffff,[0,y+q*.18,z+.1],[.7,.024,.03])});a('cyl',0xffc21a,[0,y,z],[.08,.08,.1],[0,Math.PI/2,0])}},
 /* 똥폭격 갈매기: 등에 눕힌 큰 똥(소용돌이 네 단) */seagull:{no:[[.5,[0x92400e]]],f:(a,o)=>{const z=o.top+.03;[[.0,.3,.1],[.135,.225,.095],[.255,.15,.08]].forEach(([y,w,h],i)=>{a('sph',0x6b3410,[0,y+.02,z+i*.03],[w,h,.12]);a('bal',0xb8753a,[-w*.45,y+.045,z+i*.03+.1],[w*.3,.02,.015],[0,0,.12],1)});a('cone',0x6b3410,[.03,.39,z+.08],[.075,.075,.17],[-Math.PI/2,0,-.45])}},
 /* 시급 알바트로스: 지폐가 삐져나온 노란 월급봉투 */albatross:{f:(a,o)=>{const z=o.top+.06,y=.23;[[-.17,.3],[.17,-.3],[0,0]].forEach(([u,t],i)=>{a('box',0x2fae57,[u,y+.25,z-.01+i*.008],[.19,.42,.03],[0,0,t]);a('bal',0xe3fbd3,[u*1.25,y+.33,z+.012+i*.008],[.055,.055,.012],null,1)});a('box',0xe0a860,[0,y,z+.02],[.52,.34,.07]);
   [[-.105,.35],[-.035,-.35],[.035,.35],[.105,-.35]].forEach(([u,t])=>a('box',0x8f1515,[u,y-.01,z+.062],[.036,.2,.015],[0,0,t],1));a('box',0x8f1515,[0,y+.01,z+.066],[.34,.034,.015],null,1)}},
 /* 맥반석 병아리: 벌겋게 달군 돌판 위 구운 달걀 세 알(양머리는 찜질방 사막꿩과 겹쳐서 뺌) */hatch_fire:{no:[[.5,[0xf9a8d4,0xf472b6,0xffffff,0x7dd3fc]]],f:(a,o)=>{const z=o.top+.02,y=.2;a('cyl',0xff2a00,[0,y,z],[.33,.29,.06]);a('cyl',0x33363f,[0,y,z+.03],[.27,.235,.06],null,1);[[-.12,-.05,.25],[.12,-.05,-.25],[0,.12,0]].forEach(([x,q,r])=>{a('bal',0x8a4a20,[x,y+q,z+.12],[.105,.135,.1],[0,0,r]);a('bal',0xf0c090,[x-.03,y+q+.05,z+.205],[.025,.035,.012],null,1)})}},
 /* 아이스 병아리: 머리에 떨어진 콘 아이스크림(얼굴은 보이게 뒤로) */hatch_ice:{no:[[.7,[0xfdf2f8,0xf9a8d4,0xdc2626]]],f:(a,o)=>{const H=o.H,y=H.hy+.1,z=H.hz+H.hr*.72;a('sph',0x5fd6d0,[0,y,z],[.19,.14,.12]);[-1,1].forEach(q=>a('bal',0x5fd6d0,[q*.15,y-.07,z-.04],[.06,.075,.07]));a('cone',0xe0953a,[0,y+.28,z+.02],[.165,.165,.4],[-Math.PI/2,0,0]);[-1,1].forEach(q=>[.17,.28].forEach(v=>a('box',0x8a4f16,[0,y+v,z+.17-(v-.09)*.4],[.2-(v-.17)*.8,.02,.02],[-.39,0,q*.55],1)));[[-.08,.0],[.07,-.03],[.0,.06]].forEach(([x,q])=>a('bal',0x5a2c12,[x,y+q,z+.11],[.024,.024,.015],null,1))}},
 /* 부스스 바위딱새: 정전기로 뒤로 삐죽삐죽 뻗친 큰 머리털(끝은 노랗게 찌릿) */s_redstart:{fn:m=>sbxHide(m,[0xe5e7eb,0xf8fafc,0xffd700]),f:(a,o)=>{const H=o.H,y=H.hy-.02,z=H.hz+H.hr*.72,K=(c,w,L0,h,no)=>{for(let i=0;i<7;i++){const k=(i-3)/3,r=k*1.25,l=L0*(i%2?.8:1);a('leaf',c,[0,y,z+h],[w,l,.05],[.12,0,r],no)}};K(0xffd81f,.24,.62,0);K(0x2b2e37,.2,.47,.05,1)}},
 /* 하트풍선 군함조: 세워져 있던 목 풍선을 앞으로 눕혀 큰 빨간 하트로 */s_frigate:{fn:m=>sbxHide(m,[0xff3b6b,0xffffff]),f:(a,o)=>{const H=o.H,y=H.hy-.2,z=H.hz-.06;a('heart',0xf0142f,[0,y,z],[.36,.36,.13]);a('bal',0xffffff,[-.23,y+.17,z+.07],[.05,.075,.02],[0,0,-.6],1)}},
 /* 털모자 흰멧새: 펭귄의 빨간 털모자와 겹쳐서 뒤로 길게 늘어진 파란 줄무늬 방울 모자로 */s_bunting:{fn:m=>{const x=m.getObjectByName('sbx');sbxHide(m,[0xdc2626]);if(x)x.children.forEach(q=>{if(q.material&&q.material.color.getHex()===0xffffff&&q.position.z>.5)q.visible=false})},f:(a,o)=>{const H=o.H,r=H.hr*1.25,y=H.hy+.02,z=H.hz+.11;a('cyl',0xffffff,[0,y,z],[r*1.17,r*1.17,.09]);a('hemi',0x2563eb,[0,y+.01,z+.03],[r,r,r*.95]);[[.03,.13,.155],[.08,.23,.13],[.15,.32,.105],[.23,.39,.085]].forEach(([x,q,w],i)=>a('bal',i%2?0x2563eb:0xffffff,[x,y+q,z+.13-i*.012],[w,w*.8,w*.8],[0,0,-.4-i*.2]));a('bal',0xffd21f,[.34,y+.45,z+.09],[.11,.11,.1])}},
 pigeon:{f:(a,o)=>{const z=o.top+.05;a('box',0xb45309,[0,.09,z],[.42,.36,.09]);a('box',0xffcf70,[0,.09,z+.035],[.35,.29,.06],null,1);[[.17,-.06,.075],[.1,-.09,.06]].forEach(([x,y,r])=>a('sph',0x9aa3af,[x,y+.03,z+.05],[r,r,.04],null,1))}},
 burowl:{fn:m=>m.traverse(q=>{if(q.name==='propBag')q.visible=false}),f:(a,o)=>{const z=o.top+.06,y=.1;a('box',0x16a34a,[0,y,z],[.4,.44,.13]);a('box',0xffffff,[0,y+.03,z+.066],[.34,.2,.02],null,1);a('box',0x141420,[-.085,y+.04,z+.08],[.14,.15,.02],null,1);a('box',0x141420,[.085,y+.04,z+.08],[.14,.15,.02],null,1);a('box',0xffd21f,[0,y+.17,z+.07],[.22,.055,.02],null,1);[-1,1].forEach(q=>a('cyl',0xffe14a,[q*.12,y-.14,z+.07],[.045,.045,.03],null,1));a('box',0xffffff,[0,y-.14,z+.07],[.1,.03,.02],null,1)}},/* 지하철 앞모습(2호선 초록)을 하늘 보게 눕힘 */
 hatch_dino:{f:(a,o)=>{const{H}=o,t=H.hz+H.hr*.2;a('hemi',0x8b5cf6,[0,H.hy+.02,t],[H.hr*1.2,H.hr*1.2,H.hr*1.05]);[-1,1].forEach(s=>{a('sph',0xffffff,[s*.085,H.hy-.03,t+H.hr*.95],[.058,.058,.05]);a('sph',0x111318,[s*.085,H.hy-.055,t+H.hr*.95+.03],[.028,.028,.03],null,1)});[0,1,2].forEach(i=>a('cone',0xfde047,[0,H.hy+.09+i*.1,t+H.hr*.85-i*.07],[.05,.05,.1]))}},
 b_vulture:{f:(a,o)=>{const z=o.top+.05;[[0,-1,0xffd76a],[1,0,0xa86400],[0,1,0x5e3600],[-1,0,0xe89a1c]].forEach(([x,y,c],i)=>a('tri',c,[x*.115,.14+y*.115,z+.02],[.4,.125,.05],[0,0,[0,Math.PI/2,Math.PI,-Math.PI/2][i]],0));a('box',0xfff3c4,[0,.14,z+.06],[.05,.05,.05],null,1)}},
 swan:{f:(a,o)=>{const z=o.top+.04;a('box',0xff5a36,[0,.1,z],[.35,.46,.07]);[-.0,.14].forEach(y=>a('box',0xffffff,[0,y+.06,z+.03],[.33,.055,.03],null,1))}},
 /* 눈에 안 띄던 비단: 대머리수리 가발 가르마 · 가마우지 서핑보드 등에 */
 s_cormorant:{f:(a,o)=>{const z=o.top+.04;a('sph',0xffd23f,[.05,.12,z],[.13,.42,.05],[0,0,-.35]);a('box',0xff4d6d,[.05,.12,z+.045],[.035,.7,.02],[0,0,-.35],1)}},
 s_oyster:{fn:m=>{const x=m.getObjectByName('sbx');const h=x&&x.children.find(o=>o.type==='Group');if(h){h.rotation.x=-1.15;h.position.z+=.12;h.position.y+=.06}}}
});
function topMerge(L,outline){const P=[],N=[],C=[],v=new THREE.Vector3(),M=new THREE.Matrix4(),NM=new THREE.Matrix3(),q=new THREE.Quaternion(),e=new THREE.Euler(),c=new THREE.Color();
 for(const[k,col,p,s,r,no]of L){if(outline?no===1:no===2)continue;let g=TOPS.G(k);if(g.index)g=g.toNonIndexed();const w=outline&&no!==2?.026:0,sg=x=>x<0?-1:1,ext=/^(plus|tree|flame|blade|leaf|loop|fan|tri|bolt|heart)$/.test(k)?.5:/^(box|cyl|cone|horn)$/.test(k)?1:.5,S0=[s[0]+sg(s[0])*w*ext,s[1]+sg(s[1])*w*ext,s[2]+sg(s[2])*w*(/^(sph|bal|hemi|ring)$/.test(k)?.5:1)];
  M.compose(v.set(p[0],p[1],p[2]).clone(),q.setFromEuler(e.set(...(r||[0,0,0]))),new THREE.Vector3(...S0));NM.getNormalMatrix(M);c.set(col);const a=g.attributes.position,n=g.attributes.normal,flip=S0[0]*S0[1]*S0[2]<0;
  for(let i=0;i<a.count;i++){const j=flip?i-i%3+[0,2,1][i%3]:i;v.fromBufferAttribute(a,j).applyMatrix4(M);P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,j).applyMatrix3(NM).normalize();N.push(v.x,v.y,v.z);C.push(c.r,c.g,c.b)}}
 if(!P.length)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));if(!outline)g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return g}
/* 스테이지 소품 상자(sbx)에서 그 색의 옛 부품 숨기기 */
function sbxHide(m,cs){const x=m.getObjectByName('sbx');if(x)x.children.forEach(o=>{if(o.material&&o.material.color&&cs.includes(o.material.color.getHex()))o.visible=false})}
function topApply(m,b){if(!TOPS.on||!b)return;const D=TOPS.D[b.id];if(!D||m.getObjectByName('propTop'))return;if(D.fn)D.fn(m);if(!D.f)return;
 const BS=(typeof BODYS!=='undefined'&&BODYS[b.id])||[1,1.25,.95],z0=.26+((typeof LIFT!=='undefined'&&LIFT[b.id])||0),o={H:headPos(b.id),z0,bx:.26*BS[0],by:.26*BS[1],bz:.26*BS[2]};o.top=z0+o.bz;
 const mc=TOPS.mc,mt=mc.c||(mc.c=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:0})),ol=mc.o||(mc.o=new THREE.MeshBasicMaterial({color:0x141420,side:THREE.BackSide})),G=new THREE.Group();G.name='propTop';
 const part=(key,f,par)=>{let c=TOPS.gc[key];if(!c){const L=[];f((...x)=>L.push(x),o);c=TOPS.gc[key]=[topMerge(L,0),topMerge(L,1)]}[mt,ol].forEach((t,i)=>{if(c[i]){const q=new THREE.Mesh(c[i],t);q.userData.noStone=1;par.add(q)}})};
 part(b.id,D.f,G);if(D.spin){const R=new THREE.Group();R.position.set(...D.spin.p(o));part(b.id+'_s',D.spin.f,R);G.add(R);const pv=m.userData.an;m.userData.an=(t,mm)=>{if(pv)pv(t,mm);R.rotation.z=t*9}}
 G.userData.noStone=1;m.add(G)}
