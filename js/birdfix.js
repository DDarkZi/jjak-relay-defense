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
 if(f.fn)try{f.fn(m,b)}catch(e){console.warn('bfx fn',b.id,e)}}
/* 8,000G 새: MGA가 만든 피벗(그룹) 소품을 굽기 전에 키움. f.mg 모든 그룹 배율 · f.mgi {번호:배율} */
function bfMega(id,g,d){if(!BFX.on)return;const f=BFX.D[id];if(!f||(f.mg==null&&!f.mgi))return;let i=0;for(const o of [...g.children,...d.children]){if(o.type!=='Group')continue;const k=f.mgi&&f.mgi[i]!=null?f.mgi[i]:(f.mg||1);i++;if(k!==1)o.scale.multiplyScalar(k)}}
