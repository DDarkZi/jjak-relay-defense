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
 const plaid=()=>{const t=tex(128,128,(x,w)=>{x.fillStyle='#dc3b3b';x.fillRect(0,0,w,w);x.fillStyle='rgba(60,10,40,.55)';for(let i=0;i<w;i+=64){x.fillRect(i,0,26,w);x.fillRect(0,i,w,26)}x.fillStyle='rgba(255,226,140,.9)';for(let i=44;i<w;i+=64){x.fillRect(i,0,5,w);x.fillRect(0,i,w,5)}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,1.4);return t};
 const weave=(a,b)=>{const t=tex(64,64,(x,w)=>{x.fillStyle=a;x.fillRect(0,0,w,w);x.strokeStyle=b;x.lineWidth=3;for(let i=0;i<w;i+=16){x.beginPath();x.moveTo(i,0);x.lineTo(i+8,w);x.stroke()}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(7,1);return t};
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
  for(let i=0;i<7;i++){const q=new THREE.Group();q.position.set(0,0,.62);q.rotation.y=(i-3)*.2;add(q,K(.05,.36,7),i%2?0xfbbf24:0xeab308,[0,0,.14],{r:[Math.PI,0,0],ol:.011});br.add(q)}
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
 return{crow,vac,tube}})();
