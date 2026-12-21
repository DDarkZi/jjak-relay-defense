/* 🎨 v31.0 툰 셰이딩 시험(제미나이 연구 12-21 '탁한 명암·배경에 묻힘'): ?toon=1 일 때만 새 몸 재질을 2~3단 명암 MeshToonMaterial + 테두리 빛(림)으로 바꿈.
   외곽선(artOutl)·눈(f)·이펙트(Basic 재질)는 그대로. 끄면 아무 영향 없음. 비교 그림 docs/design/toon_v31.0.png */
const TOON={on:/[?&]toon=1/.test(location.search),rim:.28,pw:3,steps:[105,175,225],c:new WeakMap(),g:null};
function toonGrad(){if(TOON.g)return TOON.g;const s=TOON.steps,d=new Uint8Array(s.length*3);s.forEach((v,i)=>{d[i*3]=d[i*3+1]=d[i*3+2]=v});const t=new THREE.DataTexture(d,s.length,1,THREE.RGBFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;return TOON.g=t}
function toonMat(m){if(!m||!m.isMeshStandardMaterial)return m;let n=TOON.c.get(m);if(n)return n;
 n=new THREE.MeshToonMaterial({color:m.color.clone(),map:m.map||null,gradientMap:toonGrad(),transparent:m.transparent,opacity:m.opacity,side:m.side,depthWrite:m.depthWrite,emissive:m.emissive?m.emissive.clone():new THREE.Color(0),emissiveIntensity:m.emissiveIntensity==null?1:m.emissiveIntensity});
 n.onBeforeCompile=sh=>{sh.uniforms.rimK={value:TOON.rim};sh.uniforms.rimP={value:TOON.pw};
  sh.fragmentShader='uniform float rimK;uniform float rimP;\n'+sh.fragmentShader.replace('#include <dithering_fragment>','{float rr=pow(1.0-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.0,1.0),rimP)*rimK;gl_FragColor.rgb+=vec3(rr);}\n#include <dithering_fragment>')};
 TOON.c.set(m,n);return n}
function toonify(g){if(!g)return g;g.traverse(o=>{if(!o.isMesh||o.name==='artOutl'||o.name==='f')return;if(Array.isArray(o.material))o.material=o.material.map(toonMat);else o.material=toonMat(o.material)});return g}
if(TOON.on&&typeof birdMesh3==='function'){const _b=birdMesh3;birdMesh3=function(b,oc){return toonify(_b(b,oc))}}
