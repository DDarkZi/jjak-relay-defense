/* 🌿 붐빌 때 차분하게(2차 12-24, 심사 '새가 몰리면 새가 안 보인다'). 그림만 바꿈: 피해·돈·새 위치 값·게임 난수는 그대로. 끄기 ?calm=0
   붐빔 단계 CALM.lv 0~3 하나를 모든 이펙트가 같이 봄(towerfx·birdfx는 CALM.lv를 읽음).
   보이는 순서: 보스·앞선 새·체력 줄 > 큰 순간(조합 스킬·보스 기술) > 자잘한 명중·글자 */
const CALM=(()=>{const X={on:!/[?&]calm=0/.test(typeof location!=='undefined'?location.search:''),lv:0,n4:0,
 UP:[18,36,60],/* 새 수 + 떠 있는 조각/10 이 이 값을 넘으면 1·2·3단계 */
 K:{size:[1,1,.96,.92],/* 새 크기 */spread:[0,.15,.22,.28],/* 겹친 새를 옆으로 벌리는 최대 거리(칸) */bar:[99,14,9,7],/* 체력 줄을 보일 앞선 새 수 */kill:[0,.9,1.25,1.6],/* 처치를 하나로 합치는 거리 */word:[0,.35,.9,1.5]},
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
 if(typeof PXS!=='undefined'&&PXS.play){const _y=PXS.play;PXS.play=function(id,x,y,z,q){if(X.lv&&live())q=Object.assign({},q,{op:((q&&q.op)||1)*[1,.7,.5,.4][X.lv],fit:q&&q.fit?q.fit*[1,.9,.8,.7][X.lv]:q&&q.fit});return _y.call(this,id,x,y,z,q)}}
 /* ---------- ③ 새: 앞선 새가 위, 겹치면 살짝 벌리기, 늘 하얗게 번쩍이지 않게 ---------- */
 const WH=new THREE.Color(0xffffff),OF=new Map(),RS=[];let fr=0,ORD=[];
 function birds(P,dt){const us=P.units,L=X.lv,C=Cam.position,kx=Sc.scale.x||1,cx=C.x/kx,cy=C.y,cz=C.z,N=us.length;const A=[];
  for(const u of us){const m=um.get(u.id);if(!m||!m.visible||u.hp<=0)continue;let o=OF.get(u.id);if(!o)OF.set(u.id,o={x:0,y:0,d:0,s:1,w:-9});o.u=u;o.m=m;o.f=fr;o.r=.36*(m.scale.y||1);o.z=m.position.z;const k=cz/(cz-o.z);o.sx=(m.position.x-cx)*kx*k;o.sy=(m.position.y-cy)*k;A.push(o)}
  if(fr%30===0)OF.forEach((o,i)=>{if(o.f!==fr)OF.delete(i)});
  /* 앞선 정도 순서(뒤→앞). 같은 줄이면 작은 새가 위 */A.sort((a,b)=>(a.u.bp.boss?99:prg(a.u)-a.r*.5)-(b.u.bp.boss?99:prg(b.u)-b.r*.5));const T=A.length,mx=X.K.spread[L],K8=T-X.K.bar[L];
  /* 벌리기: 얼굴 하나만큼 떨어지게 두 번 풀기 */if(L){const it=T>110?1:2;for(let q=0;q<it;q++)for(let i=0;i<T;i++){const a=A[i];for(let j=i+1;j<T;j++){const b=A[j];const dy=b.sy-b.y*0+b.y-a.sy-a.y;if(dy>.8||dy<-.8)continue;let dx=b.sx+b.x-a.sx-a.x;if(dx>.9||dx<-.9)continue;const w=(a.r+b.r)*.95,d=Math.hypot(dx,dy*1.15);if(d>=w)continue;let ux=dx/(d||1),uy=dy/(d||1);if(d<.03){const g=(a.u.id*2.4+b.u.id)%6.28;ux=Math.cos(g);uy=Math.sin(g)}const f=(w-d)*.16,fa=a.u.bp.boss?0:1,fb=b.u.bp.boss?0:1;a.x-=ux*f*fa;a.y-=uy*f*fa;b.x+=ux*f*fb;b.y+=uy*f*fb}}}
  const lim=8,TF=new Map();if(typeof TFX!=='undefined'&&TFX.FX2)for(const q of TFX.FX2)TF.set(q[0],q);
  for(let i=0;i<T;i++){const o=A[i],m=o.m,u=o.u;const back=Math.exp(-dt*(L?1.2:6));o.x*=back;o.y*=back;const h=Math.hypot(o.x,o.y);if(h>mx&&L){o.x*=mx/h;o.y*=mx/h}
   /* 겹친 순서: 뒤에 깔린 새의 '지금 깊이'보다 늘 조금 앞(번호로 하면 움직이는 동안 앞뒤가 깜빡임) */let l=0,nd=0;if(L)for(let j=0;j<i;j++){const b=A[j];if(Math.abs(b.sx+b.x-o.sx-o.x)<(o.r+b.r)*1.25&&Math.abs(b.sy+b.y-o.sy-o.y)<(o.r+b.r)*1.25){l=1;const v=b.z+b.d+.62-o.z;if(v>nd)nd=v}}o.l=l;
   const big=u.bp.boss||i>=T-3,S1=big?1:X.K.size[L];o.s+=(S1-o.s)*Math.min(1,dt*5);nd=Math.min(lim,nd);o.d=nd>o.d?nd:o.d+(nd-o.d)*Math.min(1,dt*5);
   const gx=o.x/kx,gy=o.y;let px=m.position.x+gx,py=m.position.y+gy,pz=m.position.z;
   /* 보는 눈 쪽으로만 당김 → 화면 속 자리·크기는 그대로, 겹친 순서만 바뀜 */const dx=cx-px,dy=cy-py,dz=cz-pz,ln=Math.sqrt(dx*dx*kx*kx+dy*dy+dz*dz)||1,t=Math.min(.45,o.d/ln);px+=dx*t;py+=dy*t;pz+=dz*t;const k=(1-t)*o.s;
   if(t>.0005||h>.002||o.s<.999){const q=TF.get(m);/* 타워 명중이 찌그러뜨린 새는 그 전 크기를 원래로(안 그러면 맞을 때마다 작아짐) */if(q)RS.push([m,q[1],q[2],q[3],m.position.clone()]);else RS.push([m,m.scale.x,m.scale.y,m.scale.z,m.position.clone()]);m.position.set(px,py,pz);m.scale.multiplyScalar(k)}
   const ud=m.userData;/* 바닥 그림자가 다른 새 얼굴을 덮지 않게 */if((ud.cmS===1)!==(o.l>0&&L>0)){ud.cmS=o.l>0&&L>0?1:0;for(const c of m.children)if(c.name==='nbsh'||c.name==='shd2')c.visible=!ud.cmS}
   /* 체력 줄: 보스·앞선 새·많이 다친 새만 */const sb=L<1||u.bp.boss||i>=K8||u.hp<(u.mh||u.bp.hp)*.35;if(ud.cmB!==sb&&!(ud.cmB===undefined&&sb)){ud.cmB=sb;const f=m.getObjectByName('f'),b=m.getObjectByName('bg');if(f)f.visible=sb;if(b)b.visible=sb}
   /* 하얀 번쩍: 광역 타워가 많으면 늘 하얘서 얼굴이 안 보임 → 한 마리에 1초쯤 한 번, 아주 짧게 */if(L&&ud.nk&&u.hit>0){if(S.t<o.w)o.w=-9;const on=S.t-o.w<.07||S.t-o.w>[0,.9,1.4,2][L]&&(o.w=S.t,true);if(!on)ud.nk(Object.create(u,{hit:{value:0}}))}
   /* 불·독 물들임: 몰려 있으면 옅게 해서 새마다의 색이 보이게 */if(L&&ud.L&&ud.L.color){const c=ud.L.color,h=c.getHex();if(h!==0xffffff&&h!==ud.cmH){c.lerp(WH,.6);ud.cmH=c.getHex()}}
   if(L>1&&ud.talk&&!u.bp.boss&&ud.talk.visible)ud.talk.visible=false}}
 /* ---------- ④ 타워: 4성이 많거나 새가 몰리면 금테 빛·별을 조용히 ---------- */
 function towers(P){let n=0;for(const r of P.grid)for(const t of r)if(t&&t.lv>=4)n++;X.n4=n;const q=X.lv>=2||n>=10&&X.lv>=1?2:X.lv>=1||n>=8?1:0;tm.forEach(m=>{const ud=m.userData,t=ud.t;if(!t)return;
   if(q||ud.cmT)for(const c of m.children){if(c.name==='lvE'){const s=c.children[0];if(s){s.scale.setScalar(q>1?.25:q?.32:.4);s.position.set(q>1?.38:.42,q>1?-.36:-.4,1.1)}}else if(c.isMesh&&c.material.transparent&&c.material.isMeshBasicMaterial&&c.material.color.r+c.material.color.g+c.material.color.b>.5)c.visible=q<1}
   const e=ud.emoS;if(e&&e.visible){const k=q>1?.42:.6;e.scale.set(k,k,1)}ud.cmT=q})}
 let tT=0;
 function post(dt){const P=S.pl[view];if(S0!==S||V0!==view){S0=S;V0=view;OF.clear();KL.length=0;X.lv=0;gS=0;gT=-9}fr++;level(dt);birds(P,dt);if(gS&&S.t-gT>=1)money();if((tT-=dt)<=0||X._q!==X.lv){tT=.12;X._q=X.lv;towers(P)}const L=$('dmgl');if(L&&X._c!==X.lv){X._c=X.lv;L.classList.toggle('cm1',X.lv===1);L.classList.toggle('cm2',X.lv>1)}}
 /* 그린 뒤 크기·자리를 되돌림: 안 그러면 맞을 때마다 작아지고, 쓰러진 새가 당겨진 자리에서 크게 그려짐 */
 const _s=sync3;sync3=function(){try{return _s.apply(this,arguments)}finally{for(const q of RS){q[0].scale.set(q[1],q[2],q[3]);q[0].position.copy(q[4])}RS.length=0}};
 try{const c=document.createElement('style');c.textContent='#dmgl.cm1 b.t{font-size:14px;opacity:0}#dmgl.cm2 b.t{font-size:12px}#dmgl.cm1 b.t.hn,#dmgl.cm2 b.t.hn{font-size:13px}';document.head.appendChild(c)}catch(e){}
 X.post=post;X.OF=OF;return X})();
