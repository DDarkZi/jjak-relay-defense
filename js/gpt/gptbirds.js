/* 🤖 v27.7 GPT가 만든 새 시험장 (사용자 12-15 'GPT한테 그냥 맡겨 보자')
   - 주소 뒤 ?gpt=1 일 때만 켜짐(기본은 우리 디자인). GPTB[새 id] = GPT가 쓴 makeBird(THREE) 코드를 그대로 붙임.
   - GPT 규칙: -Y가 앞, Z가 위, 몸 (0,0,.26), 머리 (0,-.3,.46) r .15, 날개 그룹 userData.wingL/wingR → 여기서 펄럭임.
   - 우리 모양은 숨기기만 하고 지우지 않음(맞는 판정·크기는 그대로). */
const GPTB={};
const GPT_ON=/[?&]gpt=1/.test(location.search);
/* 2번째 GPT 쏙독새(2026-12-15, 사용자가 붙여 넣음, 1번째는 커밋 41a7c3e) */
GPTB.s_nightjar=function(THREE) {
  const bird = new THREE.Group();
  bird.name = "s_nightjar";
  const M = {
    brown: new THREE.MeshLambertMaterial({ color: 0x6b5238 }),
    dark: new THREE.MeshLambertMaterial({ color: 0x453326 }),
    light: new THREE.MeshLambertMaterial({ color: 0x9b7954 }),
    belly: new THREE.MeshLambertMaterial({ color: 0xb49a78 }),
    purple: new THREE.MeshLambertMaterial({ color: 0x913bff }),
    purpleDark: new THREE.MeshLambertMaterial({ color: 0x421b75 }),
    pink: new THREE.MeshLambertMaterial({ color: 0xff609c }),
    blush: new THREE.MeshLambertMaterial({ color: 0xff91a9 }),
    beak: new THREE.MeshLambertMaterial({ color: 0xe8a458 }),
    black: new THREE.MeshBasicMaterial({ color: 0x101019 }),
    white: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    green: new THREE.MeshBasicMaterial({ color: 0x38ff78 }),
    neonPink: new THREE.MeshBasicMaterial({ color: 0xff32b8 }),
    outline: new THREE.MeshBasicMaterial({ color: 0x141420, side: THREE.BackSide })
  };
  function addMesh(parent, geo, mat, pos, scale, rot = [0,0,0], outlined = true) {
    const group = new THREE.Group();
    group.position.set(...pos);
    group.rotation.set(...rot);
    parent.add(group);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.scale.set(...scale);
    group.add(mesh);
    if (outlined) {
      const edge = new THREE.Mesh(geo, M.outline);
      edge.scale.set(scale[0]*1.06, scale[1]*1.06, scale[2]*1.06);
      group.add(edge);
    }
    return group;
  }
  const sphere = new THREE.SphereGeometry(1, 14, 10);
  function ball(parent, mat, pos, size, rot) { return addMesh(parent, sphere, mat, pos, size, rot); }
  ball(bird, M.brown, [0,0,0.26], [0.29,0.45,0.27]);
  ball(bird, M.belly, [0,-0.12,0.17], [0.22,0.29,0.19]);
  [[-.17,.17,.42], [.15,.22,.43], [-.20,-.04,.36], [.19,-.08,.34], [-.13,.30,.38], [.12,.34,.38]].forEach((p,i) => {
    ball(bird, i%2 ? M.light : M.dark, p, [.065,.09,.035], [0,0,i*.4]);
  });
  ball(bird, M.brown, [0,-.22,.39], [.17,.18,.19]);
  ball(bird, M.brown, [0,-.31,.48], [.17,.16,.13]);
  [-1,0,1].forEach((s) => { ball(bird, M.dark, [s*.075,-.30,.60], [.045,.075,.055], [0,0,-s*.35]); });
  [-1,1].forEach(s => {
    ball(bird, M.black, [s*.09,-.425,.49], [.047,.025,.055]);
    ball(bird, M.white, [s*.09-.012,-.45,.515], [.014,.009,.017]);
    ball(bird, M.blush, [s*.14,-.425,.42], [.035,.018,.022]);
  });
  ball(bird, M.pink, [0,-.465,.405], [.085,.025,.065]);
  ball(bird, M.dark, [0,-.483,.405], [.045,.009,.027]);
  ball(bird, M.pink, [0,-.493,.385], [.035,.012,.025]);
  ball(bird, M.beak, [0,-.46,.47], [.045,.035,.025]);
  addMesh(bird, new THREE.TorusGeometry(.155,.025,8,20,Math.PI), M.purple, [0,-.30,.55], [1,1,1], [Math.PI/2,0,Math.PI]);
  [-1,1].forEach(s => {
    ball(bird, M.purpleDark, [s*.18,-.30,.48], [.065,.075,.09]);
    ball(bird, M.purple, [s*.205,-.34,.49], [.045,.045,.065]);
  });
  for (let i=0;i<5;i++) {
    const x = (i-2)*.085;
    ball(bird, i%2 ? M.dark : M.light, [x,.42,.20], [.055,.23,.045], [0,0,(i-2)*.13]);
  }
  const wingL = new THREE.Group();
  const wingR = new THREE.Group();
  wingL.position.set(-.20,.03,.32);
  wingR.position.set(.20,.03,.32);
  bird.add(wingL, wingR);
  function makeWing(parent, side) {
    const shape = new THREE.Shape();
    shape.moveTo(0,0);
    shape.quadraticCurveTo(side*.34,-.04,side*.43,.25);
    shape.quadraticCurveTo(side*.40,.48,side*.20,.58);
    shape.quadraticCurveTo(side*.32,.35,side*.15,.25);
    shape.quadraticCurveTo(side*.08,.12,0,0);
    const geo = new THREE.ExtrudeGeometry(shape, { depth:.07, bevelEnabled:true, bevelSegments:1, steps:1, bevelSize:.025, bevelThickness:.025 });
    addMesh(parent, geo, M.brown, [0,0,0], [1,1,1]);
    for (let i=0;i<4;i++) {
      ball(parent, i%2 ? M.dark : M.light, [side*(.12+i*.055),.18+i*.085,.045], [.065,.18,.035], [0,0,-side*.25]);
    }
    const stick = new THREE.CylinderGeometry(.035,.035,.28,10);
    addMesh(parent, stick, side < 0 ? M.green : M.neonPink, [side*.39,.49,.10], [1,1,1], [0,0,-side*.45]);
    ball(parent, M.purpleDark, [side*.39,.36,.10], [.065,.055,.055]);
  }
  makeWing(wingL,-1);
  makeWing(wingR,1);
  [-1,1].forEach(s => { ball(bird, M.beak, [s*.11,-.08,-.015], [.055,.09,.035]); });
  bird.userData.wingL = wingL;
  bird.userData.wingR = wingR;
  return bird;
};
;/* 앞 GPT 함수와 붙지 않게 */(function(){if(!GPT_ON)return;const _b=birdMesh3;birdMesh3=function(b,oc){const g=_b(b,oc);try{const f=b&&!b.look&&GPTB[b.id];if(f&&typeof THREE.Group==='function'){const m=f(THREE);m.userData.gpt=1;m.name='gptbird';
  let first=null;m.traverse(o=>{if(o.isMesh&&!first)first=o});
  if(first)first.onBeforeRender=()=>{g.children.forEach(c=>{if(c!==m)c.visible=false});const t=performance.now()*.008,L=m.userData.wingL,R=m.userData.wingR;if(L)L.rotation.y=Math.sin(t)*.6;if(R)R.rotation.y=-Math.sin(t)*.6};
  g.children.forEach(c=>c.visible=false);g.add(m)}}catch(e){console.error(e)}return g}})();
