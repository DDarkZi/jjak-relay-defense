/* 🌿 붐빌 때 차분하게(2차 12-24, 심사 '새가 몰리면 새가 안 보인다'). 그림만 바꿈: 피해·돈·새 위치 값·게임 난수는 그대로. 끄기 ?calm=0
   붐빔 단계 CALM.lv 0~3 하나를 모든 이펙트가 같이 봄(towerfx·birdfx는 CALM.lv를 읽음).
   보이는 순서: 보스·앞선 새·체력 줄 > 큰 순간(조합 스킬·보스 기술) > 자잘한 명중·글자 */
const CALM=(()=>{const X={on:!/[?&]calm=0/.test(typeof location!=='undefined'?location.search:''),lv:0,n4:0,
 UP:[18,36,60],/* 새 수 + 떠 있는 조각/10 이 이 값을 넘으면 1·2·3단계 */
 K:{size:[1,1,.96,.92],/* 새 크기 */spread:[0,.15,.22,.28],/* 겹친 새를 옆으로 벌리는 최대 거리(칸) */grp:1.3,/* 급한 무리: 맨 앞 새에서 이 거리(칸) 안 */bar:6,/* 그 무리에서 체력 줄을 보일 새 수 */far:.5,/* 길의 이만큼 넘게 온 무리만 화살표 */dim:.74,/* 붐빌 때 타워 밝기 */kill:[0,.9,1.25,1.6],/* 처치를 하나로 합치는 거리 */word:[0,.35,.9,1.5]},
 st:{die:0,txt:0,fx:0}};if(!X.on||typeof S==='undefined'&&typeof THREE==='undefined')return X;
 const live=()=>X.on&&S&&!S.sim&&S.pl&&S.pl[view],cut=k=>{X.st[k]++};
 /* 난수: three.js가 물체를 만들 때 쓰는 Math.random을 지킴 */
 let hold=0,S0=null,V0=-1;const KL=[];
 function level(dt){const P=S.pl[view],n=P.units.length;let e=0;if(typeof TFX!=='undefined'&&TFX.stat){const t=TFX.stat();e+=t.p+t.pr*2+t.co*2}if(typeof BFM!=='undefined'&&BFM.TS)e+=(BFM.TS.k||0)*.6;const v=n<10?0:n+Math.min(24,e/10);let w=0;X.UP.forEach((q,i)=>{if(v>q-(X.lv>i?5:0))w=i+1});if(w>X.lv){X.lv=w;hold=0}else if(w<X.lv&&(hold+=dt)>.6){X.lv--;hold=0}else if(w===X.lv)hold=0}
 /* ---------- ① 이펙트 합치기 ---------- */
 const LIM={smoke:[9,4,2,1],crit:[9,3,2,1],leak:[9,1,1,1],stink:[9,2,1,1],gulp:[9,2,1,1],pulse:[9,2,1,1],fring:[9,2,1,1],pop:[9,3,2,1],shatter:[9,3,2,1]},WN={};
 const take=n=>{const L=LIM[n],w=WN[n]||(WN[n]={t:-9,n:0});if(S.t-w.t>.45||S.t<w.t){w.t=S.t;w.n=0}return w.n++<L[X.lv]};
 function kill(u){if(!u||!u.bp||u.bp.boss||u.bp.c>=1000||u.bp.mega)return true;for(let i=KL.length-1;i>=0;i--)if(S.t-KL[i][2]>.4||S.t<KL[i][2])KL.splice(i,1);const R=X.K.kill[X.lv];for(const k of KL)if(Math.hypot(k[0]-u.x,k[1]-u.y)<R)return false;KL.push([u.x,u.y,S.t]);return KL.length<=[99,6,4,3][X.lv]}
 const _a=artFx;artFx=function(n,a){if(X.lv&&live()){if(n==='die'){if(!kill(a&&a.u)){cut('die');return}}else if(LIM[n]&&!take(n)){cut('fx');return}}const r=_a.apply(this,arguments);if(n==='update'&&live())try{post((a&&a.dt)||0)}catch(e){X.on=false;X.lv=0;console.error('calm',e)}return r};
 /* ---------- ② 글자 합치기: 돈은 더해서 한 번, 몇 마리 맞음·빗나감은 가끔, 보스 말은 늘 ---------- */
 let gS=0,gU=null,gT=-9,wT=-9,xT=-9,mT=-9;const _p=popTxt;
 popTxt=function(u,t,c){if(!X.lv||!live()||u&&u.bp&&u.bp.boss)return _p.apply(this,arguments);const s=String(t),L=X.lv,g=/^\+(\d+)\s*G?$/.exec(s),x=/×\s?(\d+)/.exec(s);if(S.t<gT)gT=wT=xT=mT=-9;
  if(g){gS+=+g[1];gU={x:u.x,y:u.y,_z:u._z,bp:u.bp,gr:u.gr,c};if(S.t-gT<1){cut('txt');return}return money()}
  if(x){if(+x[1]<[0,4,7,10][L]||S.t-xT<[0,.7,1.2,2][L]){cut('txt');return}xT=S.t;return _p(u,t,'hn')}
  if(s==='MISS!'){if(S.t-mT<L){cut('txt');return}mT=S.t;return _p.apply(this,arguments)}
  if(S.t-wT<X.K.word[L]){cut('txt');return}wT=S.t;return _p.apply(this,arguments)};
 const money=()=>{const s=gS,u=gU;gS=0;gU=null;gT=S.t;if(u&&s)_p(u,'+'+s+'G',u.c)};
 /* 큰 픽셀 이펙트(독가스·바닥 꽝): 작고 옅게 */
 if(typeof PXS!=='undefined'&&PXS.play){const _y=PXS.play;PXS.play=function(id,x,y,z,q){if(X.lv&&live())q=Object.assign({},q,{op:((q&&q.op)||1)*[1,.7,.5,.4][X.lv],fit:q&&q.fit?q.fit*[1,.9,.8,.7][X.lv]:q&&q.fit});const r=_y.call(this,id,x,y,z,q&&q.op?Object.assign(q,{op:q.op*1.0007}):q);if(X.lv&&r&&r.me&&live())r.me.material.depthTest=true;return r}}
 /* 덩굴 타워가 무는 큰 입(심사 '수박·오이'): 붐비면 2~3개까지, 작게, 새 아래층 */const CH=[];if(typeof PFX!=='undefined'&&PFX.play){const _q=PFX.play;PFX.play=function(k,x,y,z,d,sc,du){if(!X.lv||!live())return _q.apply(this,arguments);for(let i=CH.length-1;i>=0;i--)if(S.t>CH[i].e||S.t<CH[i].e-3)CH.splice(i,1);if(CH.length>=[9,3,2,2][X.lv]){cut('fx');return}const w=[1,.8,.65,.6][X.lv];CH.push({x,y,e:S.t+(d||0)+1.8});return _q.call(this,k,x,y,z,d,(sc||1)*w,du)}}
 const under=()=>{if(CH.length)for(const c of Sc.children)if(c.isSprite&&c.renderOrder===40)for(const q of CH)if(c.position.x===q.x&&c.position.y===q.y){c.material.depthTest=true;c.renderOrder=5;break}};
 /* ---------- ③ 새: 앞선 새가 위, 겹치면 살짝 벌리기, 늘 하얗게 번쩍이지 않게 ---------- */
 const WH=new THREE.Color(0xffffff),OF=new Map(),RS=[];let fr=0,ORD=[];
 let OM=null;const thick=b=>OM||(OM=(()=>{const m=b.clone();m.color.setHex(0x0b0814);m.dispose=()=>{};m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(position-vec3(0.,0.,.2)+vec3(1e-5))*.02;')};return m})());
 /* 급한 곳: 출구에 가장 가까운 무리 하나. 화살표 하나 + 그 무리의 체력 줄. 자주 옮겨 다니지 않게 .5칸 넘게 앞서야 바꿈 */
 const GR=new Set(),BR=new Set();let LD=null,AR=null,aA=0;
 const past=u=>typeof NEST!=='undefined'&&NEST?-prg(u)<ROWS*.3:u.y>BH*X.K.far;
 function lead(A,L){GR.clear();BR.clear();const T=A.length;if(!L||!T){LD=null;return}let b=null,c=null;for(const o of A){if(!b||prg(o.u)>prg(b.u))b=o;if(LD&&o.u===LD.u)c=o}if(!c||prg(b.u)-prg(c.u)>.5)c=b;LD=c;const near=A.filter(o=>Math.hypot(o.u.x-c.u.x,o.u.y-c.u.y)<=X.K.grp).sort((p,q)=>prg(q.u)-prg(p.u));near.forEach((o,i)=>{GR.add(o.u.id);if(i<X.K.bar)BR.add(o.u.id)});
  /* 큰 새: 1000G 넘는 새, 또는 이 판 새들 가운데보다 체력이 3배 넘는 새 가운데 앞선 넷 */const H=A.map(o=>o.u.mh||o.u.bp.hp).sort((x,y)=>x-y),md=H[T>>1]*3;let k=0;for(let i=T-1;i>=0;i--){const u=A[i].u;if(u.bp.boss||u.bp.mega)BR.add(u.id);else if(k<4&&(u.bp.c>=1000||(u.mh||u.bp.hp)>md)&&!BR.has(u.id)){BR.add(u.id);k++}}}
 function arrow(dt,L){const ok=L>0&&LD&&LD.u.hp>0&&past(LD.u)&&!LD.u.bp.boss&&!(S.stg&&S.stg.c===0&&S.stg.s<2),id=ok?LD.u.id:0,on=ok;aA+=((on?1:0)-aA)*Math.min(1,dt*(on?14:8));if(!AR){if(!on)return;AR=(typeof BFM!=='undefined'&&BFM.iso?BFM.iso:f=>f())(()=>{const sh=k=>{const s=new THREE.Shape(),w=.3+k,t=.13+k;s.moveTo(0,-.3-k*1.35);s.lineTo(w,.03);s.lineTo(t,.03+k*.6);s.lineTo(t,.32+k);s.lineTo(-t,.32+k);s.lineTo(-t,.03+k*.6);s.lineTo(-w,.03);return new THREE.ShapeGeometry(s)},g=new THREE.Group(),mk=(k,c,o)=>{const m=new THREE.Mesh(sh(k),new THREE.MeshBasicMaterial({color:c,transparent:true,depthTest:false,depthWrite:false}));m.renderOrder=o;g.add(m)};mk(.1,0x14101f,43);mk(.045,0xffffff,44);mk(0,0xff4b2b,45);g.name='cmA';return g})}
  if(AR.parent!==Sc)Sc.add(AR);AR.visible=aA>.03;if(on){/* 같은 무리 안에서 앞선 새가 바뀌면 바로 따라붙고, 먼 무리면 옮겨 톡 튐 */const m=LD.m,d=AR.userData,p=AR.position,X1=m.position.x,Y1=m.position.y+Math.max(.85,.98*m.scale.y),far=!d.u||Math.hypot(X1-d.x,Y1-d.y)>1.6;if(far){d.x=X1;d.y=Y1;aA=Math.min(aA,.45)}else{const k=d.u===id&&Math.hypot(X1-d.x,Y1-d.y)<.12?1:Math.min(1,dt*14);d.x+=(X1-d.x)*k;d.y+=(Y1-d.y)*k}d.u=id;p.set(d.x,d.y+.06*Math.sin(S.t*6),m.position.z+.4)}else if(aA<.05)AR.userData.u=0;{const k=.78*(.6+.4*aA);AR.scale.set(k/(Sc.scale.x||1),k,1)};AR.children.forEach(c=>c.material.opacity=aA)}
 function birds(P,dt){const us=P.units,L=X.lv,C=Cam.position,kx=Sc.scale.x||1,cx=C.x/kx,cy=C.y,cz=C.z,N=us.length;const A=[];
  for(const u of us){const m=um.get(u.id);if(!m||!m.visible||u.hp<=0||m.userData.hs!=null/* 청소기 속: 작아진 크기를 원래 크기로 기억하면 안 됨 */)continue;let o=OF.get(u.id);if(!o)OF.set(u.id,o={x:0,y:0,d:0,s:1,w:-9});o.u=u;o.m=m;o.f=fr;o.r=.36*(m.scale.y||1);o.z=m.position.z;const k=cz/(cz-o.z);o.sx=(m.position.x-cx)*kx*k;o.sy=(m.position.y-cy)*k;A.push(o)}
  if(fr%30===0)OF.forEach((o,i)=>{if(o.f!==fr)OF.delete(i)});
  /* 앞선 정도 순서(뒤→앞). 같은 줄이면 작은 새가 위 */for(const o of A){const u=o.u,g=prg(u);let n=0;/* 입구처럼 빽빽한 곳(n=둘레 새 수): 더 벌리고 조금 더 작게, 작은 새가 위로 */if(L>1&&!u.bp.boss)for(const b of A)if(b!==o&&Math.abs(b.sx-o.sx)<.75&&Math.abs(b.sy-o.sy)<.75)n++;o.n=(o.n||0)+(n-(o.n||0))*Math.min(1,dt*4);o.q=L>1?Math.max(0,Math.min(1,(o.n-3)/5)):0;o.g=u.bp.boss?99:g-o.r*(.5+o.q*1.1)}
  A.sort((a,b)=>a.g-b.g);const T=A.length,mx0=X.K.spread[L];lead(A,L);
  /* 벌리기: 얼굴 하나만큼 떨어지게 두 번 풀기 */if(L){const it=T>110?1:2;for(let q=0;q<it;q++)for(let i=0;i<T;i++){const a=A[i];for(let j=i+1;j<T;j++){const b=A[j];const dy=b.sy-b.y*0+b.y-a.sy-a.y;if(dy>.8||dy<-.8)continue;let dx=b.sx+b.x-a.sx-a.x;if(dx>.9||dx<-.9)continue;const w=(a.r+b.r)*.95,d=Math.hypot(dx,dy*1.15);if(d>=w)continue;let ux=dx/(d||1),uy=dy/(d||1);if(d<.03){const g=(a.u.id*2.4+b.u.id)%6.28;ux=Math.cos(g);uy=Math.sin(g)}const f=(w-d)*(.16+.12*Math.min(a.q,b.q)),fa=a.u.bp.boss?0:1,fb=b.u.bp.boss?0:1;a.x-=ux*f*fa;a.y-=uy*f*fa;b.x+=ux*f*fb;b.y+=uy*f*fb}}}
  const lim=8,TF=new Map();if(typeof TFX!=='undefined'&&TFX.FX2)for(const q of TFX.FX2)TF.set(q[0],q);
  for(let i=0;i<T;i++){const o=A[i],m=o.m,u=o.u;const back=Math.exp(-dt*(L?1.2-.8*o.q:6));o.x*=back;o.y*=back;const mx=mx0*(1+(GR.has(u.id)?0:1.3)*o.q),h=Math.hypot(o.x,o.y);if(h>mx&&L){o.x*=mx/h;o.y*=mx/h}
   /* 겹친 순서: 뒤에 깔린 새의 '지금 깊이'보다 늘 조금 앞(번호로 하면 움직이는 동안 앞뒤가 깜빡임) */let l=0,nd=0;if(L)for(let j=0;j<i;j++){const b=A[j];if(Math.abs(b.sx+b.x-o.sx-o.x)<(o.r+b.r)*1.25&&Math.abs(b.sy+b.y-o.sy-o.y)<(o.r+b.r)*1.25){l=1;const v=b.z+b.d+.62-o.z;if(v>nd)nd=v}}o.l=l;
   const big=u.bp.boss||GR.has(u.id),S1=big?1:X.K.size[L]*(1-.1*o.q);o.s+=(S1-o.s)*Math.min(1,dt*5);nd=Math.min(lim,nd);o.d=nd>o.d?nd:o.d+(nd-o.d)*Math.min(1,dt*5);
   const gx=o.x/kx,gy=o.y;let px=m.position.x+gx,py=m.position.y+gy,pz=m.position.z;
   /* 보는 눈 쪽으로만 당김 → 화면 속 자리·크기는 그대로, 겹친 순서만 바뀜 */const dx=cx-px,dy=cy-py,dz=cz-pz,ln=Math.sqrt(dx*dx*kx*kx+dy*dy+dz*dz)||1,t=Math.min(.45,o.d/ln);px+=dx*t;py+=dy*t;pz+=dz*t;const k=(1-t)*o.s;
   if(t>.0005||h>.002||o.s<.999){const q=TF.get(m);/* 타워 명중이 찌그러뜨린 새는 그 전 크기를 원래로(안 그러면 맞을 때마다 작아짐) */if(q)RS.push([m,q[1],q[2],q[3],m.position.clone()]);else RS.push([m,m.scale.x,m.scale.y,m.scale.z,m.position.clone()]);m.position.set(px,py,pz);m.scale.multiplyScalar(k)}
   const ud=m.userData;/* 바닥 그림자가 다른 새 얼굴을 덮지 않게 */if((ud.cmS===1)!==(o.l>0&&L>0)){ud.cmS=o.l>0&&L>0?1:0;for(const c of m.children)if(c.name==='nbsh'||c.name==='shd2')c.visible=!ud.cmS}
   /* 체력 줄: 급한 무리·큰 새·보스만 */const sb=L<1||BR.has(u.id);if(ud.cmB!==sb&&!(ud.cmB===undefined&&sb)){ud.cmB=sb;const f=m.getObjectByName('f'),b=m.getObjectByName('bg');if(f)f.visible=sb;if(b)b.visible=sb}
   /* 하얀 번쩍: 광역 타워가 많으면 늘 하얘서 얼굴이 안 보임 → 한 마리에 1초쯤 한 번, 아주 짧게 */if(L&&ud.nk&&u.hit>0){if(S.t<o.w)o.w=-9;const on=S.t-o.w<.07||S.t-o.w>[0,.9,1.4,2][L]&&(o.w=S.t,true);if(!on)ud.nk(Object.create(u,{hit:{value:0}}))}
   /* 불·독 물들임: 몰려 있으면 옅게 해서 새마다의 색이 보이게 */if(L&&ud.L&&ud.L.color){const c=ud.L.color,h=c.getHex();if(h!==0xffffff&&h!==ud.cmH){c.lerp(WH,.6);ud.cmH=c.getHex()}}
   /* 외곽선: 붐비면 한 겹 두껍게(재질 하나를 바꿔 끼움, 그리기 수 그대로) */if((ud.cmO||0)!==(L>1?1:0)){ud.cmO=L>1?1:0;m.traverse(q=>{if(q.name==='nbo'){if(ud.cmO){if(!q.userData.cmM){q.userData.cmM=q.material;q.material=thick(q.material)}}else if(q.userData.cmM){q.material=q.userData.cmM;q.userData.cmM=null}}})}
   /* 보호막의 뿌연 막: 겹치면 안개처럼 얼굴을 가려서 옅게(막이 있다는 표시는 남김) */if(ud.cmD!==(L>1?1:0)||fr%15===0){ud.cmD=L>1?1:0;for(const c of m.children)if(c.name==='shd'&&c.material){if(c.userData.op0==null)c.userData.op0=c.material.opacity;c.material.opacity=c.userData.op0*(L>1?.35:1)}}
   if(L>1&&ud.talk&&!u.bp.boss&&ud.talk.visible)ud.talk.visible=false}}
 /* ---------- ④ 타워: 4성이 많거나 새가 몰리면 금테 빛·별을 조용히 ---------- */
 const DM=new Map();let dm=0;/* 흐린 재질: 물건은 조금, 4성 금 고리는 많이 */
 const dimOf=(m,k)=>{const id=m.uuid+k;let d=DM.get(id);if(!d){d=(typeof BFM!=='undefined'&&BFM.iso?BFM.iso:f=>f())(()=>m.clone());d.dispose=()=>{};DM.set(id,d={d,m,k})}return d.d};
 const swap=(q,k)=>{if(k){if(!q.userData.cmM){q.userData.cmM=q.material;q.material=dimOf(q.material,k)}}else if(q.userData.cmM){if([...DM.values()].some(e=>e.d===q.material))q.material=q.userData.cmM;q.userData.cmM=null}};
 function towers(P){let n=0;for(const r of P.grid)for(const t of r)if(t&&t.lv>=4)n++;X.n4=n;const q=X.lv>=2||n>=10&&X.lv>=1?2:X.lv>=1||n>=8?1:0;tm.forEach(m=>{const ud=m.userData,t=ud.t;if(!t)return;const w=X.lv>=2||dm>.03?1:0;
   if(q||ud.cmT)for(const c of m.children){if(c.name==='lvE'){const s=c.children[0];if(s){s.scale.setScalar(q>1?.25:q?.32:.4);s.position.set(q>1?.38:.42,q>1?-.36:-.4,1.1);s.material.opacity=q>1?.5:1}}else if(c.isMesh&&c.material.transparent&&c.material.isMeshBasicMaterial&&c.material.color.r+c.material.color.g+c.material.color.b>.5)c.visible=q<1}
   if(w!==(ud.cmW||0)){ud.cmW=w;const I=m.name==='artTI'?m:m.getObjectByName('artTI');if(I){const G=I.children.filter(c=>c.isGroup),ring=t.lv>=4&&G.length>1?G[G.length-1]:null;I.traverse(c=>{if(c.name!=='artT')return;if(c.material.transparent){c.visible=!w;return}let p=c;while(p&&p!==ring&&p!==I)p=p.parent;swap(c,w?(ring&&p===ring?2:1):0)})}}ud.cmT=q})}
 /* 타워 위 멀미·기절 얼굴: 가까이 있는 것끼리는 하나만, 작게 */function faces(){if(!X.lv)return;const F=[];tm.forEach(m=>{const e=m.userData.emoS;if(!e||!e.visible)return;const x=m.position.x,y=m.position.y;if(F.some(f=>Math.hypot(f[0]-x,f[1]-y)<2.9)){e.visible=false;return}F.push([x,y]);const k=X.lv>1?.32:.5;e.scale.set(k,k,1);e.position.x=.3;e.position.z=1.2})}
 function dimTick(dt){const g=X.lv>=2?1:0;if(dm===g)return;dm+=Math.sign(g-dm)*Math.min(Math.abs(g-dm),dt*2.5);DM.forEach(e=>{const k=1-(1-(e.k===2?.42:X.K.dim))*dm;if(e.d.color)e.d.color.copy(e.m.color).multiplyScalar(k);if(e.k===2&&e.d.color)e.d.color.b=Math.min(1,e.d.color.b*(1+.5*dm))})}
 let tT=0;
 function post(dt){const P=S.pl[view];if(S0!==S||V0!==view){S0=S;V0=view;OF.clear();KL.length=0;X.lv=0;gS=0;gT=-9}fr++;level(dt);birds(P,dt);arrow(dt,X.lv);faces();under();if(gS&&S.t-gT>=1)money();if((tT-=dt)<=0||X._q!==X.lv){tT=.12;X._q=X.lv;const n0=DM.size;towers(P);if(DM.size!==n0){const k=dm;dm=k?k-.001:.001}}dimTick(dt);const L=$('dmgl');if(L&&X._c!==X.lv){X._c=X.lv;L.classList.toggle('cm1',X.lv===1);L.classList.toggle('cm2',X.lv>1)}}
 /* 그린 뒤 크기·자리를 되돌림: 안 그러면 맞을 때마다 작아지고, 쓰러진 새가 당겨진 자리에서 크게 그려짐 */
 const _s=sync3;sync3=function(){try{return _s.apply(this,arguments)}finally{for(const q of RS){q[0].scale.set(q[1],q[2],q[3]);q[0].position.copy(q[4])}RS.length=0}};
 try{const c=document.createElement('style');c.textContent='#dmgl.cm1 b.t{font-size:14px;opacity:0}#dmgl.cm2 b.t{font-size:12px}#dmgl.cm1 b.t.hn,#dmgl.cm2 b.t.hn{font-size:13px}';document.head.appendChild(c)}catch(e){}
 X.post=post;X.OF=OF;X.lead=()=>({id:LD&&LD.u.id,grp:GR.size,bars:BR.size,arrow:!!(AR&&AR.visible),faces:[...tm.values()].filter(m=>m.userData.emoS&&m.userData.emoS.visible).length});return X})();
