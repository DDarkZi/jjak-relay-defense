/* 🎨 알 훔치기 '판이 한눈에'(사용자 12-28 "각 팀별 알훔치기 기준 평점 9점"). 끄기 ?epl=0. 심사에서 세 모델이 똑같이 짚은 것만, 그림만 바꿈(규칙·수치 그대로, 새 말풍선·이펙트 없음)
   ① 길 = 밝은 모래색, 칸 사이 굵은 선을 없애 하나로 이어진 띠(전엔 가운데 땅과 같은 노랑 + 칸마다 갈색 테) ② 타워의 어두운 색만 밝혀 올림(L) — 갈색·회색 덩어리로 보이던 것. 붐빌 때 흐리게 하던 것도 거의 안 함. 4성 금테는 편 색 칸을 안 가리게 작게
   ③ 새가 문 알을 조금 크게, 도둑·떨어진 알 고리를 두껍게, 편 발판을 조금 크게, 아주 작은 새만 조금 크게 ④ 왼쪽 아래 서 있던 정찰새는 이 판에선 쉼(보낸 새처럼 보였음)
   타워 크기는 그대로(사용자 12-24 '맵에 너무 가득 차'). load: eghide.js 다음 */
const EPL={on:!/[?&]epl=0/.test(typeof location!=='undefined'?location.search:''),L:.68,ring:1.12,egg:1.18,pad:1.16,arw:1.4,mn:.96,up:1.25,road:[0xf6e9cb,0xe6d2a4],both:0xecc04a,u:{value:1}};
(function(){if(!EPL.on||typeof document==='undefined'||typeof THREE==='undefined'||typeof EGW==='undefined'||typeof EGN==='undefined'||!EGN.live||!EGW.draw)return;const O=DUO.opp,live=()=>!!(EPL.on&&S&&S.egw&&!S.sim&&EGN.live());
 const D0=typeof CALM!=='undefined'&&CALM.K?CALM.K.dim:1,R0=EGB.rd,B0=EGL.C&&EGL.C.both,E0=typeof ETM!=='undefined'?ETM.r:0;
 EPL.set=v=>{EPL.on=!!v;EGB.rd=v?EPL.road:R0;EGL.C.both=v?EPL.both:B0;if(E0)ETM.r=E0*(v?EPL.pad:1);EGL.dirty=1};if(!EGB.rd||!EGL.C)return;EPL.set(1);
 /* 어두운 색만 올리는 재질: 값 1이면 원래와 같음(다른 모드) */
 /* 표시는 userData에 두지 말 것: 붐빌 때 쓰는 복사본(js/calm.js)에 표시만 따라가서 안 밝아짐 */const HK=new WeakSet(),hook=m=>{if(HK.has(m)||!m.isMeshStandardMaterial)return;HK.add(m);m.onBeforeCompile=s=>{s.uniforms.uEpl=EPL.u;s.fragmentShader='uniform float uEpl;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=pow(max(diffuseColor.rgb,vec3(0.0)),vec3(uEpl));float eL=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=max(mix(vec3(eL),diffuseColor.rgb,1.0+(1.0-uEpl)*.9),vec3(0.0));')};m.needsUpdate=true};
 let n=0,AR=null;const _y=sync3;sync3=function(dt){const r=_y.apply(this,arguments),on=live();EPL.u.value=on?EPL.L:1;if(D0<1)CALM.K.dim=on?.92:D0;if(!on)return r;
  /* 가장 급한 새 위의 빨간 화살표를 크게(v40.3, 여러 모델이 '작다'고 함) */{if(!AR||!AR.parent)AR=Sc.children.find(q=>q.name==='cmA');if(AR&&AR.visible)AR.scale.multiplyScalar(EPL.arw)}
  if(n++%6===0)tm.forEach(m=>{const t=m.userData.t;m.traverse(o=>{if(o.name==='artT'&&o.material)hook(o.material)});if(t&&t.lv>=4&&!m.userData.epR){const I=m.name==='artTI'?m:m.getObjectByName('artTI'),h=I&&I.children.filter(q=>q.isGroup).pop();if(h&&h.scale.x>1.3){h.scale.setScalar(EPL.ring);m.userData.epR=1}}});
  for(const i of[0,O])for(const u of S.pl[i].units){const m=um.get(u.id);if(!m||u.hp<=0)continue;const s=m.scale.y;if(s>.3&&s<EPL.mn)m.scale.multiplyScalar(Math.min(EPL.up,EPL.mn/s))}
  return r};for(const k in _y)sync3[k]=_y[k];
 const G1=new THREE.RingGeometry(.36,.62,32),G2=new THREE.RingGeometry(.31,.7,32);G1.userData.cached=G2.userData.cached=1;
 const _d=EGW.draw;EGW.draw=function(){const r=_d.apply(this,arguments);if(live())for(const i of[0,O])for(const u of S.pl[i].units){const m=u.egb&&um.get(u.id),e=m&&m.userData.egC;if(e){e.scale.multiplyScalar(EPL.egg);e.position.z+=.16*e.scale.x}}
  /* 도둑·떨어진 알 고리: 두껍게 + 검은 테(땅 색과 같아도 보이게) */const v=live();(EGW.rg||[]).forEach(q=>{let b=q.userData.epB;if(!b){if(!v)return;q.userData.g0=q.geometry;q.userData.g1=G1;b=q.userData.epB=new THREE.Mesh(G2,new THREE.MeshBasicMaterial({color:0x120f1c,transparent:true,opacity:.9,depthWrite:false}));b.position.z=-.004;b.renderOrder=2.9;q.add(b)}q.geometry=v?G1:q.userData.g0;b.visible=v});return r};
 const _h=heroBoard;heroBoard=function(){const r=_h.apply(this,arguments);if(live())HB.forEach(e=>{if(e.m)e.m.visible=false;if(e.tag)e.tag.visible=false;e.shown=0});return r};
})();
