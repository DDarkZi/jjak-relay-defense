/* 🎽 알 훔치기 '내 새·상대 새 구별'(사용자 12-26 "내 유닛과 상대유닛 구별법"). 끄기 ?etm=0(예전 얇은 고리), 비교 ?etm=2(둘 다 동그라미)
   - 전에는 발밑 얇은 고리(초록·빨강)뿐이라 초록 땅의 초록 고리·빨간 땅의 빨간 고리가 안 보였음
   - 발판: 내 새 = 초록 동그라미, 상대 새 = 빨간 마름모. 흰 띠 + 검은 테라 땅 색과 같아도 갈림. 모양도 달라서 빨강·초록을 구별하기 어려운 사람도 알아봄
   - 이펙트를 더 얹은 것이 아니라 예전 고리를 바꾼 것. 그림만(규칙·난수 안 씀). 새 테두리를 편 색으로 두르는 안은 새 그림이 지저분해져서 뺌. load: egglane.js 다음 */
const ETM={k:(m=>m?+m[1]:1)(/[?&]etm=(\d)/.exec(typeof location!=='undefined'?location.search:'')),col:[0x12c46b,0xff2f2f],r:.78,dn:{}/* 새·방향마다 몸 맨 아래 자리(한 번만 잼) */};
(function(){if(typeof document==='undefined'||typeof EGW==='undefined'||typeof EGN==='undefined'||!EGN.on||!EGN.live||!EGW.draw)return;const O=DUO.opp,V=EGN.V;if(!V)return;
 const pad=(c,dia)=>{const e=document.createElement('canvas');e.width=e.height=128;const g=e.getContext('2d');g.lineJoin='round';const col='#'+c.toString(16).padStart(6,'0');
  if(dia){const P=r=>{g.beginPath();g.moveTo(64,64-r);g.lineTo(64+r,64);g.lineTo(64,64+r);g.lineTo(64-r,64);g.closePath()};[[52,'#120f1c',20],[53,"#fff",5],[42,col,5]].forEach(([r,s,w])=>{P(r);g.fillStyle=g.strokeStyle=s;g.lineWidth=w;g.fill();g.stroke()})}
  else[[60,'#120f1c'],[54,"#fff"],[45,col]].forEach(([r,s])=>{g.beginPath();g.arc(64,64,r,0,7);g.fillStyle=s;g.fill()});
  const t=new THREE.CanvasTexture(e);t.anisotropy=4;(EGW.junk=EGW.junk||[]).push(t);return t};
 /* 발판이 몸에 가리거나(독수리) 몸과 떨어지지(닭둘기) 않게: 새·보는 방향(8칸)마다 화면에서 몸 맨 아래를 한 번만 재 두고, 카메라에서 볼 때 바로 그 밑의 땅에 놓음 */
 const v=new THREE.Vector3(),c0=new THREE.Vector3(),Z=.058,shown=(o,m)=>{for(let q=o;q&&q!==m;q=q.parent)if(!q.visible)return false;return true};
 const foot=ETM.foot=(m,id)=>{const g=m.userData.nrot||m.userData.wob,k=id+'_'+(((Math.round((g?g.rotation.z:0)/(Math.PI/4))%8)+8)%8);let d=ETM.dn[k];if(d)return d;m.updateMatrixWorld(true);c0.setFromMatrixPosition(m.matrixWorld);let lo=1e9,x0=1e9,x1=-1e9;d=[0,0,0];
  m.traverse(o=>{if(!o.isMesh||/^(f|nbsh|artSoft|shd2)$/.test(o.name||'')||!m.userData.st&&o.material.transparent&&o.material.opacity<.5||!shown(o,m))return;const P=o.geometry.attributes.position;if(!P)return;for(let i=0;i<P.count;i+=7){v.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);const x=v.x-c0.x,y=v.y-c0.y,z=v.z-c0.z;if(Math.abs(x)>1.6||Math.abs(y)>1.6||Math.abs(z)>2)continue;x0=Math.min(x0,x);x1=Math.max(x1,x);const s=v.project(Cam).y;if(s<lo){lo=s;d[1]=y;d[2]=z}}});
  if(x1>x0)d[0]=(x0+x1)/2;return ETM.dn[k]=d};
 const _d=EGW.draw;EGW.draw=function(){const r=_d.apply(this,arguments),G=EGW.gp;if(!G||!EGN.live())return r;const on=ETM.k>0;if(V.ds)V.ds.forEach(m=>m.visible=!on);if(!on){if(V.pd)V.pd.forEach(m=>m.count=0);return r}
  if(V.pg!==G){V.pg=G;V.pd=ETM.col.map((c,j)=>{const m=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:pad(c,j&&ETM.k!==2),transparent:true,depthWrite:false}),160);m.renderOrder=3;m.frustumCulled=false;G.add(m);return m});V.po=new THREE.Object3D()}
  const n=[0,0],q=V.po;[0,O].forEach((i,b)=>{for(const u of S.pl[i].units){const c=u.owner===0?0:1;if(u.hp<=0||u.bur>0||n[c]>=160)continue;const m=um.get(u.id);let x=b?COLS+.5-u.x:u.x,y=b?BH-EGW.D+u.y:BH-u.y;if(m&&u.y>-.5){const d=foot(m,(u.bp0||u.bp).id),W=c0.setFromMatrixPosition(m.matrixWorld),px=W.x+d[0],py=W.y+d[1],pz=W.z+d[2],C=Cam.position,s=(C.z-Z)/Math.max(.5,C.z-pz);x=(C.x+(px-C.x)*s)/XK;y=C.y+(py-C.y)*s+.1}const z=ETM.r*(c&&ETM.k!==2?1.14:1)*Math.max(.85,Math.min(1.3,m?m.scale.y:1))*(u.rl==='a'?1.1:1);q.position.set(x,y,Z);q.scale.set(z/XK,z,1);q.updateMatrix();V.pd[c].setMatrixAt(n[c]++,q.matrix)}});
  V.pd.forEach((m,c)=>{m.count=n[c];m.instanceMatrix.needsUpdate=true});return r};
})();
