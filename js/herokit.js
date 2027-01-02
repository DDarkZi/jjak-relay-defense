/* 🌾 영웅 모양 후보(사용자 12-23 '함께 싸우는 영웅, 새가 아닌 것' → '그림으로 보여줘'). 아직 index.html에서 안 부름(고르기 전).
   좌표는 새와 같음: 앞 -y, 위 z, 원점은 발밑. 게임 화면은 거의 위에서 내려다보니 몸을 뒤로 눕혀(tl) 얼굴이 보이게 함.
   HEROM.crow 허수아비 · HEROM.vac 고양이 로봇청소기 · HEROM.tube 춤추는 풍선 인형. 움직일 부품은 userData.pt */
const HEROM=(function(){
 const V=(x,y,z)=>new THREE.Vector3(x,y,z),OLC=0x1a1626;
 const mt=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.75},o));
 /* 외곽선: 법선 방향으로 조금 부풀린 뒷면 */
 function ol(geo,w){const g=geo.clone();g.computeVertexNormals();const P=g.attributes.position,N=g.attributes.normal,m={};
  for(let i=0;i<P.count;i++){const k=[P.getX(i),P.getY(i),P.getZ(i)].map(v=>v.toFixed(3)).join();const a=m[k]||(m[k]=V(0,0,0));a.x+=N.getX(i);a.y+=N.getY(i);a.z+=N.getZ(i)}
  for(let i=0;i<P.count;i++){const k=[P.getX(i),P.getY(i),P.getZ(i)].map(v=>v.toFixed(3)).join(),a=m[k],l=Math.hypot(a.x,a.y,a.z)||1;P.setXYZ(i,P.getX(i)+a.x/l*w,P.getY(i)+a.y/l*w,P.getZ(i)+a.z/l*w)}
  const o=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:OLC,side:THREE.BackSide}));o.name='artOutl';return o}
 function add(p,geo,c,pos,o){o=o||{};const g=new THREE.Group(),m=new THREE.Mesh(geo,c&&c.isMaterial?c:mt(c,o.m));g.add(m);if(o.ol!==0)g.add(ol(geo,o.ol||.018));g.position.set(...pos);if(o.r)g.rotation.set(...o.r);if(o.s)g.scale.set(...o.s);p.add(g);return g}
 const S=(r,a,b)=>new THREE.SphereGeometry(r,a||28,b||20),
  C=(a,b,h,n)=>{const g=new THREE.CylinderGeometry(a,b,h,n||24);g.rotateX(Math.PI/2);return g},
  K=(r,h,n)=>{const g=new THREE.ConeGeometry(r,h,n||20);g.rotateX(Math.PI/2);return g},
  B=(x,y,z)=>new THREE.BoxGeometry(x,y,z),
  L=(pts,r,n)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),n||28,r,12,false);
 function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
 const MM={},memo=(k,f)=>MM[k]||(MM[k]=f());
 const plaid=()=>memo('p',plaid0),weave=(a,b)=>memo(a+b,()=>weave0(a,b));
 const plaid0=()=>{const t=tex(128,128,(x,w)=>{x.fillStyle='#dc3b3b';x.fillRect(0,0,w,w);x.fillStyle='rgba(60,10,40,.55)';for(let i=0;i<w;i+=64){x.fillRect(i,0,26,w);x.fillRect(0,i,w,26)}x.fillStyle='rgba(255,226,140,.9)';for(let i=44;i<w;i+=64){x.fillRect(i,0,5,w);x.fillRect(0,i,w,5)}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,1.4);return t};
 const weave0=(a,b)=>{const t=tex(64,64,(x,w)=>{x.fillStyle=a;x.fillRect(0,0,w,w);x.strokeStyle=b;x.lineWidth=3;for(let i=0;i<w;i+=16){x.beginPath();x.moveTo(i,0);x.lineTo(i+8,w);x.stroke()}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(7,1);return t};
 const flat=c=>new THREE.MeshBasicMaterial({color:c});
 function eye(p,x,y,z,r,o){o=o||{};const g=new THREE.Group();g.position.set(x,y,z);if(o.r)g.rotation.set(...o.r);const w=new THREE.Mesh(S(r),flat(0xffffff));w.scale.y=.45;const k=ol(S(r),.012);k.scale.y=.45;g.add(k,w);
  const b=new THREE.Mesh(S(r*.62),flat(0x1a1626));b.position.set((o.lx||0)*r,-r*.3,(o.lz||0)*r);b.scale.y=.4;g.add(b);const h=new THREE.Mesh(S(r*.22),flat(0xffffff));h.position.set((o.lx||0)*r+r*.2,-r*.56,(o.lz||0)*r+r*.24);g.add(h);p.add(g);return g}
 function wrap(h,tl,sc){const o=new THREE.Group(),t=new THREE.Group();t.rotation.x=-tl;t.add(h);o.add(t);o.scale.setScalar(sc||1);
  const sh=new THREE.Mesh(new THREE.CircleGeometry(.36,28),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.3,depthWrite:false}));sh.position.z=.035;o.add(sh);o.userData.pt=h.userData.pt||{};o.userData.tilt=t;return o}

 /* 🌾 허수아비 */
 function crow(ps){ps=ps||{};const h=new THREE.Group(),pt=h.userData.pt={};
  add(h,C(.05,.05,.52),0x9a6234,[0,0,.3]);                                   /* 외다리 막대 */
  add(h,S(.13),0x2563eb,[0,-.05,.08],{s:[.95,1.35,.72]});add(h,C(.115,.12,.13),0x2563eb,[0,.01,.18]);add(h,C(.13,.13,.05),0xfacc15,[0,.01,.25]); /* 파란 장화 */
  const straw=(p,x,y,z,rot,n,len)=>{for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*1.5,s=add(p,K(.035,len||.2,6),i%2?0xfcd34d:0xf5b82e,[0,0,0],{ol:.01});const q=new THREE.Group();q.position.set(x,y,z);q.rotation.set(rot[0],rot[1]+a,rot[2]);p.remove(s);s.position.z=(len||.2)*.5;q.add(s);p.add(q)}};
  straw(h,0,-.02,.5,[Math.PI,0,0],6,.22);
  const sm=new THREE.MeshStandardMaterial({map:plaid(),roughness:.85});
  add(h,C(.17,.265,.42),sm,[0,0,.68],{s:[1,.82,1]});
  add(h,B(.14,.02,.13),0x3b82f6,[-.1,-.205,.6],{r:[.22,.12,0],ol:.012});add(h,B(.012,.03,.09),0xfef3c7,[-.1,-.215,.6],{ol:0,r:[0,.6,0]});add(h,B(.012,.03,.09),0xfef3c7,[-.1,-.215,.6],{ol:0,r:[0,-.6,0]});
  /* 팔: 소매 + 지푸라기 손 */
  const arm=(s,a)=>{const g=new THREE.Group();g.position.set(s*.16,0,.8);g.rotation.y=s*a;const c=C(.115,.085,.34);c.rotateY(Math.PI/2*-1);add(g,c,sm,[s*.2,0,0],{s:[s>0?-1:1,1,1]});
   for(let i=0;i<5;i++){const q=new THREE.Group();q.position.set(s*.36,0,0);q.rotation.y=s*(Math.PI/2+(i-2)*.36);const k=add(q,K(.036,.2,6),i%2?0xfcd34d:0xf5b82e,[0,0,.09],{ol:.01});g.add(q)}h.add(g);return g};
  pt.al=arm(-1,ps.sk?-.75:.2);pt.ar=arm(1,ps.sk?-.95:-.45);
  /* 빗자루 */
  const br=new THREE.Group();br.position.set(.4,-.06,0);add(br,C(.028,.028,.95),0xa16207,[0,0,.1]);add(br,C(.075,.06,.09),0xdc2626,[0,0,.6]);
  /* 갈래갈래 벌어진 싸리 빗자루(v34.3: 매끈한 노란 깔때기라 나팔로 보인다는 답 → 어두운 가지 섞고 끝을 들쭉날쭉) */for(let i=0;i<11;i++){const q=new THREE.Group();q.position.set(0,i%2?-.035:.03,.6);q.rotation.y=(i-5)*.11;const L=.4+[.02,.1,0,.12,.05,.14,.03,.11,.01,.09,.02][i];add(q,C(.044,.03,L,6),[0xa16207,0xfcd34d,0xca8a04][i%3],[0,0,L/2-.02],{ol:.01});br.add(q)}add(br,C(.15,.13,.045),0xdc2626,[0,0,.78],{ol:.01,s:[1,.6,1]});
  br.rotation.y=ps.sk?.9:.25;pt.ar.add(br);pt.br=br;
  /* 머리: 삼베 자루 */
  const hd=new THREE.Group();hd.position.set(0,-.02,1.14);h.add(hd);pt.hd=hd;
  add(hd,S(.3),new THREE.MeshStandardMaterial({map:(t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,3);return t})(tex(64,64,(x,w)=>{x.fillStyle='#d8ac68';x.fillRect(0,0,w,w);for(let i=0;i<160;i++){x.fillStyle=i%2?'rgba(120,78,30,.16)':'rgba(255,240,200,.18)';const q=(i*37)%64,k=(i*23+i*i)%64;i%3?x.fillRect(q,k,9,2):x.fillRect(q,k,2,9)}})),roughness:.95}),[0,0,0],{s:[1.06,.95,.96],ol:.022});
  add(h,new THREE.TorusGeometry(.15,.045,10,24),0x16a34a,[0,-.01,.89]);add(h,B(.1,.05,.2),0x16a34a,[.13,-.17,.78],{r:[.2,-.35,0]}); /* 목 수건 */
  eye(hd,-.115,-.25,.05,.092,{r:[-.1,0,-.35],lx:.15});
  {const b=add(hd,C(.085,.085,.03),0x1f2937,[.12,-.262,.05],{r:[Math.PI/2-.1,0,.4],ol:.012});[[-.025,-.025],[.025,-.025],[-.025,.025],[.025,.025]].forEach(([x,y])=>{const d=new THREE.Mesh(S(.013,8,6),flat(0xf8fafc));d.position.set(x,y,-.018);b.add(d);const e=d.clone();e.position.z=.018;b.add(e)})} /* 단추 눈 */
  [-1,1].forEach(s=>{const k=new THREE.Mesh(S(.055),flat(0xf98b7a));k.scale.set(1,.3,.7);k.position.set(s*.2,-.215,-.07);k.rotation.z=s*.7;hd.add(k)});
  add(hd,K(.045,.14,12),0xf97316,[0,-.34,-.01],{r:[Math.PI/2+Math.PI,0,0],ol:.012});
  if(ps.sk){const m=add(hd,S(.075),0x7f1d1d,[0,-.262,-.115],{s:[1.15,.5,1],ol:.014})}
  else{const c=L([V(-.12,-.262,-.09),V(-.05,-.285,-.135),V(.05,-.285,-.135),V(.12,-.262,-.09)],.011);hd.add(new THREE.Mesh(c,flat(OLC)));[-.09,-.03,.03,.09].forEach((x,i)=>{const s=new THREE.Mesh(B(.012,.012,.055),flat(OLC));s.position.set(x,-.283,i%3?-.13:-.113);hd.add(s)})} /* 꿰맨 입 */
  /* 밀짚모자: 뒤로 젖혀 써서 얼굴이 보임 */
  const ht=new THREE.Group();ht.position.set(.02,.08,.2);ht.rotation.set(-.5,.1,0);hd.add(ht);pt.ht=ht;const sw=new THREE.MeshStandardMaterial({map:weave('#fcd34d','#d99a16'),roughness:.9});
  add(ht,C(.47,.5,.045,30),sw,[0,0,0],{ol:.02});add(ht,C(.17,.26,.24),sw,[0,0,.13]);add(ht,C(.245,.262,.07),0xdc2626,[0,0,.06],{ol:.008});add(ht,S(.17),sw,[0,0,.24],{s:[1,1,.35]});
  [[-.36,-.26,-.5],[.42,-.12,.5],[.3,-.36,.2]].forEach(([x,y,a])=>add(ht,K(.028,.17,6),0xeab308,[x,y,-.01],{r:[1.2,a,0],ol:.008}));
  add(ht,S(.05),0xffffff,[-.24,-.27,.06],{ol:.01});for(let i=0;i<5;i++)add(ht,S(.042),0xffffff,[-.24+Math.cos(i*1.257)*.07,-.27+Math.sin(i*1.257)*.07,.05],{ol:.01});add(ht,S(.036),0xfacc15,[-.24,-.27,.1],{ol:0});
  if(ps.sk)h.position.z=.1;return wrap(h,.72,ps.sc||.86)}

 /* 🤖 고양이 로봇청소기 */
 function vac(ps){ps=ps||{};const h=new THREE.Group(),pt=h.userData.pt={};
  add(h,C(.44,.46,.17,40),0xcbd5e1,[0,0,.17],{ol:.022});add(h,C(.4,.44,.05,40),0xdbe4ee,[0,0,.275],{ol:.01});
  {const a=new THREE.TorusGeometry(.465,.05,10,40,Math.PI);add(h,a,0xf97316,[0,0,.15],{r:[0,0,Math.PI]})} /* 앞 범퍼 */
  add(h,C(.31,.31,.03,36),0x1e293b,[0,-.01,.305],{ol:.01}); /* 얼굴 화면 */
  const led=flat(0x5eead4),pk=flat(0xf9a8d4),z=.328;
  if(ps.sk){[-1,1].forEach(s=>{const t=new THREE.Mesh(new THREE.TorusGeometry(.07,.017,8,24,Math.PI*1.6),led);t.position.set(s*.13,.05,z);t.rotation.z=s;h.add(t);const q=new THREE.Mesh(new THREE.TorusGeometry(.032,.014,8,20,Math.PI*1.5),led);q.position.set(s*.13,.05,z);h.add(q)});const m=new THREE.Mesh(new THREE.CircleGeometry(.075,24),flat(0xfb7185));m.position.set(0,-.13,z);h.add(m)}
  else{[-1,1].forEach(s=>{const e=new THREE.Mesh(new THREE.CircleGeometry(.066,26),led);e.scale.y=1.3;e.position.set(s*.125,.045,z);h.add(e);const q=new THREE.Mesh(new THREE.CircleGeometry(.022,14),flat(0x1e293b));q.scale.y=2.6;q.position.set(s*.125,.04,z+.004);h.add(q);const k=new THREE.Mesh(new THREE.CircleGeometry(.03,14),pk);k.scale.x=1.5;k.position.set(s*.215,-.075,z);h.add(k)});
   [-1,1].forEach(s=>{const t=new THREE.Mesh(new THREE.TorusGeometry(.036,.012,8,18,Math.PI),led);t.rotation.z=Math.PI;t.position.set(s*.036,-.095,z);h.add(t)})}
  {const n=new THREE.Mesh(new THREE.CircleGeometry(.028,3),pk);n.rotation.z=-Math.PI/2;n.position.set(0,-.055,z+.004);h.add(n)}
  /* 골판지 고양이 귀 + 테이프 */
  [-1,1].forEach(s=>{const sh=new THREE.Shape();sh.moveTo(-.16,0);sh.lineTo(.16,0);sh.quadraticCurveTo(.09,.2,.02,.32);sh.quadraticCurveTo(-.09,.2,-.16,0);const e=new THREE.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:false});const q=new THREE.Group();q.position.set(s*.24,.29,.27);q.rotation.set(.5,0,-s*.42);add(q,e,0xa8743a,[0,0,0],{ol:.018});
    const i2=new THREE.Shape();i2.moveTo(-.09,.03);i2.lineTo(.09,.03);i2.lineTo(.01,.22);const im=new THREE.Mesh(new THREE.ShapeGeometry(i2),pk);im.position.z=.056;q.add(im);const tp=new THREE.Mesh(B(.09,.12,.012),mt(0xfef9c3,{transparent:true,opacity:.92}));tp.position.set(-s*.02,-.01,.062);tp.rotation.z=s*.3;q.add(tp);h.add(q);pt['e'+s]=q});
  [-1,1].forEach(s=>[-.2,0,.2].forEach((a,i)=>{const w=new THREE.Mesh(C(.009,.009,.26,6),flat(OLC));w.rotation.set(0,Math.PI/2,0);const q=new THREE.Group();q.position.set(s*.42,-.1-i*.045+.03,.3);q.rotation.z=s*(-a);q.add(w);w.position.x=s*.11;h.add(q)})); /* 수염 */
  /* 꼬리 = 전원 코드 */
  {const t=new THREE.Group();t.position.set(0,.42,.2);h.add(t);pt.tl=t;add(t,L([V(0,0,0),V(.05,.18,.05),V(-.12,.32,.22),V(.05,.38,.42),V(.14,.34,.5)],.034),0x334155,[0,0,0],{ol:.014});add(t,B(.12,.12,.13),0x334155,[.18,.33,.55],{r:[0,.6,0]});[-1,1].forEach(s=>add(t,C(.015,.015,.09,8),0xfbbf24,[.25+s*.025,.33+s*.03,.62],{r:[0,.6,0],ol:.008}))}
  /* 옆 빗자루솔 */
  {const b=new THREE.Group();b.position.set(-.38,-.27,.05);for(let i=0;i<5;i++){const a=i*Math.PI*.4;add(b,K(.035,.2,6),0x0ea5e9,[Math.cos(a)*.1,Math.sin(a)*.1,0],{r:[-Math.PI/2,0,0].map((v,j)=>j===2?a-Math.PI/2:v),ol:.012})}h.add(b);pt.bs=b}
  return wrap(h,.38,ps.sc||1)}

 /* 🎈 춤추는 풍선 인형 */
 function tube(ps){ps=ps||{};const h=new THREE.Group(),pt=h.userData.pt={},w=ps.w==null?(ps.sk?-.24:.13):ps.w,cA=0xe8276f,cB=0xffc21a;
  add(h,C(.25,.29,.17,28),0x475569,[0,0,.11],{ol:.02});add(h,C(.2,.2,.03,28),0x0f172a,[0,0,.205],{ol:.006});for(let i=0;i<8;i++)add(h,B(.03,.2,.012),0x94a3b8,[Math.cos(i*.785)*.1,Math.sin(i*.785)*.1,.222],{r:[0,0,i*.785+1.57],ol:0}); /* 송풍기 */
  add(h,B(.1,.03,.06),0x22c55e,[.12,-.27,.11],{r:[0,0,.4],ol:.008});
  const P=[V(0,0,.2),V(w*.9,-.01,.42),V(-w*.6,0,.7),V(w*.25,-.02,.95),V(w*.6,-.03,1.12)];
  const cv=new THREE.CatmullRomCurve3(P);add(h,new THREE.TubeGeometry(cv,40,.155,18,false),cA,[0,0,0],{ol:.02});
  [.22,.42].forEach(t=>{const q=cv.getPoint(t),d=cv.getTangent(t),r=new THREE.Mesh(new THREE.TorusGeometry(.15,.026,8,28),mt(cB));r.position.copy(q);r.quaternion.setFromUnitVectors(V(0,0,1),d);h.add(r)});
  const hd=new THREE.Group(),e=P[4];hd.position.set(e.x,e.y,e.z+.03);hd.rotation.y=ps.sk?-.3:.18;h.add(hd);pt.hd=hd;
  add(hd,C(.2,.17,.42),cA,[0,0,.1],{ol:.02});add(hd,S(.2),cA,[0,0,.31],{s:[1,1,.55],ol:.02});
  eye(hd,-.085,-.165,.2,.085,{lx:-.12,lz:-.1});eye(hd,.09,-.165,.21,.1,{lx:.15,lz:.12});
  {const m=new THREE.Shape();m.moveTo(-.12,0);m.lineTo(.12,0);m.quadraticCurveTo(.1,-.15,0,-.15);m.quadraticCurveTo(-.1,-.15,-.12,0);const g=new THREE.ExtrudeGeometry(m,{depth:.03,bevelEnabled:false});g.rotateX(Math.PI/2);add(hd,g,0x7f1d1d,[0,-.165,.09],{ol:.013});const t=new THREE.Mesh(B(.17,.03,.03),flat(0xffffff));t.position.set(0,-.2,.072);hd.add(t);const u=new THREE.Mesh(S(.05),flat(0xfb7185));u.scale.set(1.1,.3,.6);u.position.set(0,-.197,-.025);hd.add(u)}
  for(let i=0;i<7;i++){const a=i*.9;add(hd,K(.042,.3,7),i%2?cB:0xff8a3d,[Math.cos(a)*.1,Math.sin(a)*.1,.5],{r:[-Math.sin(a)*.6,Math.cos(a)*.6,0],ol:.011})} /* 머리카락 */
  const arm=(s,up)=>{const b=cv.getPoint(.68),q=new THREE.Group();q.position.set(b.x+s*.1,b.y,b.z);
   const A=[V(0,0,0),V(s*.17,-.02,up*.05),V(s*.34,-.02,up*.02),V(s*.47,-.02,up*.2),V(s*.5,-.02,up*.46)];add(q,L(A,.066,30),cA,[0,0,0],{ol:.017});
   const f=A[4];for(let i=0;i<4;i++)add(q,K(.03,.2,6),i%2?cB:0xff8a3d,[f.x+(i-1.5)*.05,f.y,f.z+up*.09],{r:[up<0?Math.PI:0,(i-1.5)*.35*(up<0?-1:1),0],ol:.01});h.add(q);return q};
  pt.al=arm(-1,ps.sk?1:.85);pt.ar=arm(1,ps.sk?-1:.95);
  return wrap(h,.72,ps.sc||.86)}
 /* 🐥 같은 방식으로 다시 만든 새(12-23 사용자 '우리 새는 왜 저래?' 시험, 게임엔 아직 안 씀): 큰 얼굴이 화면을 봄(몸을 뒤로 눕힘) · 큰 덩어리 몇 개 · 굵은 외곽선 · 소품은 얼굴을 안 가림.
    bake: 부품을 재질별 3덩이로 합쳐 그리는 횟수를 줄임(움직이는 날개는 pt에 따로) */
 function bake(src){src.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(src.matrixWorld).invert(),B={l:[],f:[],o:[]};src.traverse(m=>{if(!m.isMesh)return;const k=m.name==='artOutl'?'o':m.material.isMeshBasicMaterial?'f':'l';let g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,m.matrixWorld));if(k==='l')g=g;B[k].push([g,m.material.color])});
  const out=new THREE.Group();for(const k in B){const L=B[k];if(!L.length)continue;let n=0;L.forEach(([g])=>n+=g.attributes.position.count);const P=new Float32Array(n*3),N=new Float32Array(n*3),C2=new Float32Array(n*3);let i=0;L.forEach(([g,c])=>{P.set(g.attributes.position.array,i*3);N.set(g.attributes.normal.array,i*3);for(let j=0;j<g.attributes.position.count;j++){C2[(i+j)*3]=c.r;C2[(i+j)*3+1]=c.g;C2[(i+j)*3+2]=c.b}i+=g.attributes.position.count});
   const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('color',new THREE.BufferAttribute(C2,3));
   const m=new THREE.Mesh(G,k==='l'?new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8}):new THREE.MeshBasicMaterial({vertexColors:true,side:k==='o'?THREE.BackSide:THREE.FrontSide}));if(k==='o')m.name='artOutl';out.add(m)}return out}
 const s1=r=>S(r,18,13);
 function face(h,o){[-1,1].forEach(q=>eye(h,q*o.ex,o.ey,o.ez,o.er,{r:[-.12,0,q*.3],lx:-q*.12+(o.lx||0),lz:o.lz||0}));
  if(o.ck)[-1,1].forEach(q=>{const k=new THREE.Mesh(s1(o.er*.62),flat(o.ck));k.scale.set(1.15,.35,.72);k.position.set(q*(o.ex+o.er*.95),o.ey+.045,o.ez-o.er*1.15);k.rotation.z=q*.75;h.add(k)})}
 const feet=(h,c,x,y)=>[-1,1].forEach(q=>{add(h,s1(.075),c,[q*x,y||-.06,.05],{s:[1,1.5,.5],ol:.016})});
 const BIRD={
  /* 심쿵 삐약이: 몸=머리 한 덩이, 헤어롤 3개, 하트 볼 */
  chick(h,w){add(h,S(.34),0xffc91f,[0,0,.4],{s:[1.06,1,1],ol:.024});add(h,s1(.2),0xfff0a8,[0,-.17,.27],{s:[1.1,.75,.85],ol:0});feet(h,0xf97316,.13,-.08);
   face(h,{ex:.145,ey:-.285,ez:.47,er:.098,ck:0xff7d92});add(h,s1(.062),0xf97316,[0,-.36,.385],{s:[1.25,1.1,.7],ol:.014});
   [[-.17,.2],[.17,.2],[0,0]].forEach(([x,r],i)=>{const g=new THREE.Group();g.position.set(x,-.05,.73-Math.abs(x)*.45);g.rotation.y=x*2.2;const c=[0xec4899,0x38bdf8,0xec4899][i];const y=C(.085,.085,.17,14);y.rotateY(Math.PI/2);add(g,y,c,[0,0,0],{ol:.017});[-1,1].forEach(q=>{const e=C(.045,.045,.02,12);e.rotateY(Math.PI/2);add(g,e,0xfff7ed,[q*.085,0,0],{ol:0})});[-.05,0,.05].forEach(d=>{const t=new THREE.TorusGeometry(.086,.009,5,16);t.rotateY(Math.PI/2);add(g,t,0xffffff,[d,0,0],{ol:0})});h.add(g)});
   [-1,1].forEach(q=>add(w(q*.33,0,.42),s1(.12),0xf5ac0c,[q*.02,0,-.05],{s:[.5,.9,1.15],ol:.018}));add(h,K(.07,.16,8),0xf5ac0c,[0,.36,.36],{r:[-1.2,0,0]})},
  /* 피서 중인 튜브 오리: 청둥오리 초록 머리 + 줄무늬 튜브 + 뒤로 쓴 밀짚모자 */
  duck(h,w){add(h,S(.3),0xefe9dc,[0,.04,.34],{s:[1.1,1.1,.95],ol:.024});feet(h,0xf97316,.15,-.16);add(h,K(.12,.24,10),0xefe9dc,[0,.4,.42],{r:[-1.1,0,0]});
   for(let i=0;i<8;i++){const t=new THREE.TorusGeometry(.36,.105,12,8,Math.PI/4);add(h,t,i%2?0xffffff:0xef4444,[0,.01,.33],{r:[0,0,i*Math.PI/4],ol:0})}add(h,new THREE.TorusGeometry(.36,.105,12,32),0xffffff,[0,.01,.33],{ol:.02,s:[.995,.995,.99]});
   add(h,C(.125,.14,.16),0xffffff,[0,-.05,.6],{ol:.016});const hd=new THREE.Group();hd.position.set(0,-.08,.84);h.add(hd);add(hd,S(.24),0x15803d,[0,0,0],{s:[1.05,1,1],ol:.024});
   face(hd,{ex:.105,ey:-.2,ez:.06,er:.083});add(hd,S(.11,20,12),0xfbbf24,[0,-.25,-.075],{s:[1.35,1.25,.42],ol:.018});add(hd,B(.15,.012,.012),0x92400e,[0,-.385,-.075],{ol:0});
   const ht=new THREE.Group();ht.position.set(0,.1,.16);ht.rotation.x=-.62;hd.add(ht);add(ht,C(.31,.33,.035,24),0xfacc15,[0,0,0],{ol:.018});add(ht,C(.12,.17,.14,20),0xfacc15,[0,0,.08],{ol:.016});add(ht,C(.165,.175,.045,20),0x2563eb,[0,0,.035],{ol:0});
   [-1,1].forEach(q=>add(w(q*.3,.05,.5),s1(.14),0xd8cfba,[q*.05,.02,0],{s:[.55,1.25,.8],r:[0,q*.5,0],ol:.018}))},
  /* 꽁꽁 펭귄: 하얀 하트 얼굴 + 털모자 + 목도리 */
  penguin(h,w){add(h,S(.31),0x26324d,[0,.02,.36],{s:[1.02,.96,1.12],ol:.024});add(h,S(.25),0xffffff,[0,-.105,.33],{s:[.95,.82,1.05],ol:0});feet(h,0xf97316,.14,-.12);
   const hd=new THREE.Group();hd.position.set(0,-.03,.79);h.add(hd);add(hd,S(.265),0x26324d,[0,0,0],{s:[1.06,.98,.97],ol:.024});[-1,1].forEach(q=>add(hd,s1(.15),0xffffff,[q*.085,-.145,-.015],{s:[1,.8,1.05],ol:0}));
   face(hd,{ex:.098,ey:-.235,ez:.02,er:.078,ck:0xff8fa3});add(hd,K(.05,.12,10),0xfb923c,[0,-.3,-.06],{r:[Math.PI/2+Math.PI,0,0],ol:.013});
   add(h,new THREE.TorusGeometry(.21,.072,12,26),0xe11d48,[0,-.03,.59],{ol:.018});add(h,B(.12,.06,.24),0xe11d48,[.15,-.27,.47],{r:[.25,-.2,0]});add(h,B(.122,.062,.04),0xffffff,[.155,-.285,.41],{r:[.25,-.2,0],ol:0});
   const ht=new THREE.Group();ht.position.set(0,.06,.13);ht.rotation.x=-.38;hd.add(ht);{const g=new THREE.SphereGeometry(.262,24,12,0,Math.PI*2,0,Math.PI/2);g.rotateX(Math.PI/2);add(ht,g,0xe11d48,[0,0,.03],{ol:.02,s:[1,1,.95]})}add(ht,new THREE.TorusGeometry(.245,.055,10,28),0xffffff,[0,0,.03],{ol:.016});add(ht,s1(.095),0xffffff,[0,0,.32],{ol:.018});
   [-1,1].forEach(q=>add(w(q*.29,0,.47),s1(.15),0x26324d,[q*.045,0,-.09],{s:[.42,.75,1.25],r:[0,q*-.45,0],ol:.018}))},
  /* 닭둘기: 식빵에 목이 낀 통통한 비둘기, 날개 활짝 */
  pigeon(h,w){add(h,S(.29),0x8a99ad,[0,.08,.32],{s:[1.12,1.12,.98],ol:.024});add(h,s1(.2),0xb9c4d2,[0,-.09,.24],{s:[1.1,.8,.9],ol:0});[-1,1].forEach(q=>add(h,s1(.06),0xf472b6,[q*.12,-.12,.04],{s:[1,1.4,.5],ol:.014}));
   for(let i=-1;i<2;i++)add(h,B(.13,.3,.035),i?0x64748b:0x475569,[i*.1,.47,.34],{r:[.15,0,-i*.3],ol:.016});
   const br=new THREE.Shape();br.moveTo(-.27,-.25);br.lineTo(.27,-.25);br.lineTo(.27,.08);br.bezierCurveTo(.4,.12,.36,.34,.16,.33);br.lineTo(-.16,.33);br.bezierCurveTo(-.36,.34,-.4,.12,-.27,.08);br.closePath();const e=new THREE.ExtrudeGeometry(br,{depth:.09,bevelEnabled:false,curveSegments:10});e.rotateX(Math.PI/2);const g=new THREE.Group();g.position.set(0,-.1,.66);g.rotation.x=.08;h.add(g);add(g,e,0xc2701f,[0,.03,0],{ol:.02});add(g,e,0xffe4ad,[0,-.012,.008],{s:[.84,.62,.84],ol:0});
   const hd=new THREE.Group();hd.position.set(0,-.2,.7);h.add(hd);add(hd,S(.215),0x64758c,[0,0,0],{s:[1.02,1,1],ol:.022});[0x10b981,0xa855f7].forEach((c,i)=>add(hd,new THREE.TorusGeometry(.165-i*.012,.045,9,24),c,[0,.01,-.13-i*.055],{ol:0}));
   [-1,1].forEach(q=>eye(hd,q*.1,-.165,.05,.08,{r:[-.1,0,q*.35],lx:-q*.35,lz:-.1}));add(hd,K(.05,.14,10),0x334155,[0,-.26,-.04],{r:[Math.PI/2+Math.PI,0,0],ol:.013});add(hd,s1(.042),0xffffff,[0,-.215,.005],{s:[1.4,.8,.8],ol:.01});
   [-1,1].forEach(q=>{const sh=new THREE.Shape();sh.moveTo(0,-.12);sh.quadraticCurveTo(.3,-.2,.62,-.02);sh.quadraticCurveTo(.64,.06,.54,.07);sh.quadraticCurveTo(.55,.17,.42,.15);sh.quadraticCurveTo(.41,.25,.27,.21);sh.quadraticCurveTo(.12,.28,0,.17);const G=new THREE.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:false,curveSegments:6});const a=w(q*.24,.06,.42),k=new THREE.Group();k.rotation.z=q<0?0:0;if(q<0){G.scale(-1,1,1);const P=G.attributes.position.array;for(let i=0;i<P.length;i+=9)for(let j=0;j<3;j++){const t=P[i+3+j];P[i+3+j]=P[i+6+j];P[i+6+j]=t}G.computeVertexNormals()}a.add(k);add(k,G,0x9aa8bb,[0,0,0],{ol:.022});[.2,.36].forEach((x,i)=>add(k,B(.055,.24-i*.06,.012),0x334155,[q*x,.03,.056],{r:[0,0,-q*.25],ol:0}))})}};
 function bird(id,o){o=o||{};const h=new THREE.Group(),W=[];const w=(x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);W.push(g);return g};BIRD[id](h,w);const r=new THREE.Group();r.add(bake(h));W.forEach(g=>{const p=g.position.clone();g.position.set(0,0,0);const b=bake(g);b.position.copy(p);r.add(b);g.b=b});r.userData.pt={w:W.map(g=>g.b)};const out=wrap(r,o.tl==null?.62:o.tl,o.sc||.9);if(id==='pigeon')out.children[1].visible=false;return out}
 return{crow,vac,tube,bird,BIRD}})();
