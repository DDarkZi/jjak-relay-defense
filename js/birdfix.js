/* 🐦 v31.2 새 전체 다듬기(사용자 12-21 '모든 새 싹 다 회의해서 수정', 방향: 소품 크게·작은 무늬 빼기·위에서 보이는 실루엣).
   artFx('bird') 끝에서 bfApply(m,b)가 BFX[b.id]를 적용. 끄기 ?bfx=0. 소품(PROP)은 원점=붙는 점이라 scale만 키우면 붙은 자리에서 커짐.
   항목: s 모든 prop* 배율 · p {이름:배율} · hide [이름] · mv {이름:[dx,dy,dz]} · rz {이름:[rx,ry,rz] 더하기} */
const BFX={on:!/[?&]bfx=0/.test(location.search),D:{},
 ps:1.5,/* 공통: 따로 붙은 소품(prop*) 1.5배(회의 5명 공통 1.5~1.8) */
 keep:/Cape|Scarf|Jacket|Coat|Band|Strap|Tie|Chain|Bdg|Crown|Bro|Robo|Wheel|Mask|Pillow/,/* 옷·몸에 감는 것·몸 부품은 그대로(커지면 몸에서 떠 보임) */
 dot:.05};
Object.assign(BFX.D,{heron:{p:{propStamp:1}},
 /* 회의 고칠 목록(v31.2): 너무 커진 모자는 줄이고, 상징 소품은 더 크게 */
 demcrane:{p:{propHat:1.2}},pcondor:{p:{propHat:1,propBrk:1.8}},eggchief:{p:{propHat:1.2}},turkey:{p:{propHat:1.25}},
 smpigeon:{p:{propPhone:2}},auroraowl:{p:{propLs:1.9}},burowl:{p:{propBag:1.8}},crane:{p:{propTowel:1.8}},magpie:{p:{propCard:2,propCard2:1.7}},uswal:{p:{propRev:1.7}},
 penguin:{p:{propScarf:1.3}},b_astro:{p:{propScarf:1.3}},
 woodpecker:{acc:[[0,-.19,.72,.16,1.7,[0xdc2626,0xb91c1c,0xef4444]]]},
 m_kite:{mg:2},m_cassowary:{mg:1.4}});/* 공통: 섞인 장식(artAcc) 중 가장 긴 변이 .05 미만인 깨알 점·줄은 뺌(아트 디렉터 규칙 2) */
/* 섞인 장식 고치기: P=[[geo,x,y,z,sx,sy,sz,rx,ry,rz,색],...]. f.acc=[[x,y,z,반지름,배율,색목록?],...] 그 구 안의(색목록이 있으면 그 색만) 부품을 그 점 기준으로 키움, f.dot=false면 깨알 빼기 안 함 */
function bfAcc(b,H,P){if(BFX.dump){(BFX.dump[b.id]=BFX.dump[b.id]||[]).push({H:{hy:H.hy,hz:H.hz,hr:H.hr,z0:H.z0},P:P.map(q=>{const g=q[0];if(!g.boundingBox)g.computeBoundingBox();const v=g.boundingBox.getSize(new THREE.Vector3());return[+q[1].toFixed(3),+q[2].toFixed(3),+q[3].toFixed(3),+Math.max(v.x*Math.abs(q[4]),v.y*Math.abs(q[5]),v.z*Math.abs(q[6])).toFixed(3),(q[10]>>>0).toString(16)]})})}if(!BFX.on||!P||!P.length)return P;const f=BFX.D[b.id]||{};const box=new THREE.Box3(),v=new THREE.Vector3();
 let Q=P;if(f.dot!==false){Q=P.filter(q=>{const g=q[0];if(!g.boundingBox)g.computeBoundingBox();box.copy(g.boundingBox).getSize(v);const L=Math.max(v.x*Math.abs(q[4]),v.y*Math.abs(q[5]),v.z*Math.abs(q[6]));return L>=(f.dotL||BFX.dot)})}
 if(f.acc)Q=Q.map(q=>{for(const[x,y,z,r,k,cs]of f.acc){if(cs&&!cs.includes(q[10]>>>0))continue;const dx=q[1]-x,dy=q[2]-y,dz=q[3]-z;if(dx*dx+dy*dy+dz*dz<=r*r){q=q.slice();q[1]=x+dx*k;q[2]=y+dy*k;q[3]=z+dz*k;q[4]*=k;q[5]*=k;q[6]*=k;break}}return q});
 if(f.recol)Q=Q.map(q=>{const c=f.recol[q[10]];if(c==null)return q;q=q.slice();q[10]=c;return q});
 return Q}
function bfApply(m,b){if(!BFX.on||!b)return;const f=BFX.D[b.id]||BFX.D[b.look]||{};
 const top=[];m.traverse(o=>{if(o!==m&&/^prop/.test(o.name||'')){let q=o.parent,inner=false;while(q&&q!==m){if(/^prop/.test(q.name||'')){inner=true;break}q=q.parent}if(!inner)top.push(o)}});
 for(const o of top){const k=(f.p&&f.p[o.name]!=null)?f.p[o.name]:(f.s!=null?f.s:(BFX.keep.test(o.name)?1:BFX.ps));if(k!==1)o.scale.multiplyScalar(k);if(f.mv&&f.mv[o.name]){const d=f.mv[o.name];o.position.x+=d[0];o.position.y+=d[1];o.position.z+=d[2]}if(f.rz&&f.rz[o.name]){const d=f.rz[o.name];o.rotation.x+=d[0];o.rotation.y+=d[1];o.rotation.z+=d[2]}}
 if(f.hide)m.traverse(o=>{if(f.hide.includes(o.name))o.visible=false});
 if(f.fn)try{f.fn(m,b)}catch(e){console.warn('bfx fn',b.id,e)}
 try{cuteApply(m,b)}catch(e){console.warn('cute',b.id,e)}}
/* 8,000G 새: MGA가 만든 피벗(그룹) 소품을 굽기 전에 키움. f.mg 모든 그룹 배율 · f.mgi {번호:배율} */
function bfMega(id,g,d){if(!BFX.on)return;const f=BFX.D[id];if(!f||(f.mg==null&&!f.mgi))return;let i=0;for(const o of [...g.children,...d.children]){if(o.type!=='Group')continue;const k=f.mgi&&f.mgi[i]!=null?f.mgi[i]:(f.mg||1);i++;if(k!==1)o.scale.multiplyScalar(k)}}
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
