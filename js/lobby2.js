/* 🏠 v34.1 메인 화면의 큰 새(ui30·duo 다음 로드, 끄기 ?lob=0)
   새를 제목 아래 ~ 모드 카드 위의 빈 자리에 꼭 맞게 넣음. 카드 높이·화면 크기·새 키가 달라도 스스로 다시 맞춤.
   카메라는 조금 낮추고 LC.setViewOffset으로 보이는 자리를 옮김 → 정찰새 고르기 창(hero)·광장은 예전 그대로.
   lobbyFrame이 그리기 바로 전에 aiLobby를 부르므로 그걸 감쌈(이때 카메라 위치·크기는 이미 정해져 있음) */
const LOB2={on:!/[?&]lob=0/.test(location.search),lh:null,n:0,b0:0,big:1.16,top:1.2,w:.6,r:null,ai:.27};
(function(){const G={s:[.82,.82,1.12],z:.95},N={s:[.84,.84,.9],z:.62};
 /* 새의 진짜 키와 폭(안 보이는 부품은 뺌) */
 const size=()=>{const bx=new THREE.Box3(),q=new THREE.Box3(),r=LH.rotation.z,z=LH.position.z;LH.rotation.z=0;LH.position.z=.02;LH.updateMatrixWorld(true);
  LH.traverseVisible(o=>{if(!o.geometry)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();q.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);bx.union(q)});LH.rotation.z=r;LH.position.z=z;
  if(bx.isEmpty())return;LOB2.top=Math.min(1.9,Math.max(1.05,bx.max.z+.05));LOB2.w=Math.min(1,Math.max(.6,-bx.min.x,bx.max.x))};
 /* 빈 자리: 제목 아래부터 카드 위까지. 가로 화면이면 카드 왼쪽 */
 const room=()=>{const H=$('lstage').getBoundingClientRect(),c=$('lmodes').getBoundingClientRect(),g=document.querySelector('#title .llogo').getBoundingClientRect(),m=document.querySelector('#title .lmenu').getBoundingClientRect(),side=H.width>H.height&&c.left-H.left>H.width*.42,hint=$('lhint').offsetHeight;
  const R={x0:0,x1:side?c.left-H.left:H.width,y0:g.bottom-H.top+4,y1:(side?m.top:c.top)-H.top-3,hint};LOB2.r=R;
  const s=$('lstage').style;s.setProperty('--ly',R.y1-(hint?hint+5:0)+'px')};
 const off=()=>{if(LC.view&&LC.view.enabled)LC.clearViewOffset()};
 const glass=o=>{const g=LS.getObjectByName('glass');if(g){g.scale.set(...o.s);g.position.z=o.z}};
 const P=(x,y,z)=>{const v=new THREE.Vector3(x,y,z).project(LC);return[(v.x+1)/2*LR._w,(1-v.y)/2*LR._h]};
 const _a=aiLobby;aiLobby=function(t,hero){const md=$('lmodes'),on=LOB2.on&&!hero&&md&&md.offsetHeight>0;document.body.classList.toggle('lob2',!!on);
  if(!on){off();glass(G);if(LAI)LAI.scale.setScalar(.42);if(LH&&LOB2.b0&&LOB2.lh===LH)LH.scale.setScalar(LOB2.b0);return _a.apply(this,arguments)}
  if(LOB2.lh!==LH){LOB2.lh=LH;LOB2.b0=LH.scale.x;LH.scale.setScalar(LOB2.b0*LOB2.big);size();LOB2.n=0}if(LOB2.k!==LR._w+'x'+LR._h){LOB2.k=LR._w+'x'+LR._h;LOB2.n=0}if(LOB2.n--<=0){LOB2.n=20;room()}
  LH.scale.setScalar(LOB2.b0*LOB2.big);glass(N);if(typeof PZ2!=='undefined'&&PZ2.on)LS.getObjectByName('glass').visible=false;off();LC.position.set(0,-6.6,1.55);LC.lookAt(0,0,.7);LC.updateMatrixWorld();const R=LOB2.r,W=LR._w,H=LR._h,a=P(0,0,LOB2.top),b=P(0,-.85,-.26),u=P(1,0,.6)[0]-P(0,0,.6)[0];
  const k=Math.min((R.y1-R.y0)/(b[1]-a[1]),(R.x1-R.x0)/2/(u*(LOB2.w+.3)));LOB2.px=u*k;/* 날개·소품이 넓은 새는 드론을 줄이고 살짝 왼쪽으로 */const wide=LOB2.w>.66,ds=wide?.27:LOB2.ai,mid=(R.x0+R.x1)/2;/* v35.1 새와 받침대는 늘 한가운데(드론은 머리 옆 위로) */
  LC.setViewOffset(W,H,a[0]-mid/k,b[1]-R.y1/k,W/k,H/k);
  if(LOB2.mid!==mid){LOB2.mid=mid;$('lstage').style.setProperty('--lx',mid+'px')}
  _a.apply(this,arguments);if(!LAI||!LAI.visible)return;
  /* AI 드론: 화면 오른쪽 끝에 붙되 새에서 너무 멀어지지 않게 */
  LAI.scale.setScalar(ds);const x=Math.min(LOB2.w+.5,(R.x1-mid)/(u*k*1.09)-ds*1.02)/* 프로펠러 끝까지 화면 안(v35) */,z=Math.min(1.22,LOB2.top-.12)+Math.sin(t*1.7)*.05;LAI.position.set(x,-.55,z);const q=P(x,-.55,z+.1),B=$('aib');B.style.left=q[0]/W*100+'%';B.style.top=q[1]/H*100+'%';/* 말풍선이 제목을 가리면 드론 아래로 */const sp=B.lastChild;if(sp.style.display!=='none'&&LOB2.sp!==sp.textContent){LOB2.sp=sp.textContent;B.classList.remove('dn');if(B.getBoundingClientRect().top-(parseFloat(getComputedStyle(sp).bottom)||24)-sp.offsetHeight<document.querySelector('#title .llogo').getBoundingClientRect().bottom+2)B.classList.add('dn')}}})();
