/* 🤖 v27.7 GPT가 만든 새 시험장 (사용자 12-15 'GPT한테 그냥 맡겨 보자')
   - 주소 뒤 ?gpt=1 일 때만 켜짐(기본은 우리 디자인). GPTB[새 id] = GPT가 쓴 makeBird(THREE) 코드를 그대로 붙임.
   - GPT 규칙: -Y가 앞, Z가 위, 몸 (0,0,.26), 머리 (0,-.3,.46) r .15, 날개 그룹 userData.wingL/wingR → 여기서 펄럭임.
   - 우리 모양은 숨기기만 하고 지우지 않음(맞는 판정·크기는 그대로). */
const GPTB={},GPTA={};/* GPTA[id](bird,초) = GPT가 준 그 새만의 움직임(없으면 기본 펄럭임) */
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

/* GPT 가발 쓴 흰머리독수리(2026-12-15, 사용자가 붙여 넣음) → 독수리(eagle) 자리 시험 */
GPTB.eagle=function(THREE) {
  const bird = new THREE.Group();
  bird.name = "s_bald_eagle_wig";
  const M = {
    brown: new THREE.MeshLambertMaterial({ color: 0x553522 }),
    brownLight: new THREE.MeshLambertMaterial({ color: 0x815638 }),
    brownDark: new THREE.MeshLambertMaterial({ color: 0x302016 }),
    white: new THREE.MeshLambertMaterial({ color: 0xf0eee5 }),
    bald: new THREE.MeshLambertMaterial({ color: 0xe5d9c8 }),
    yellow: new THREE.MeshLambertMaterial({ color: 0xffbd24 }),
    orange: new THREE.MeshLambertMaterial({ color: 0xe98a13 }),
    wig: new THREE.MeshLambertMaterial({ color: 0x24160f }),
    wigLight: new THREE.MeshLambertMaterial({ color: 0x57351f }),
    wigShine: new THREE.MeshLambertMaterial({ color: 0x80502d }),
    black: new THREE.MeshBasicMaterial({ color: 0x101018 }),
    eyeWhite: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    blush: new THREE.MeshLambertMaterial({ color: 0xef8c91 }),
    outline: new THREE.MeshBasicMaterial({ color: 0x141420, side: THREE.BackSide })
  };
  const sphere = new THREE.SphereGeometry(1, 14, 10);
  function part(parent, geo, mat, pos, scale, rot = [0,0,0]) {
    const group = new THREE.Group();
    group.position.set(...pos);
    group.rotation.set(...rot);
    parent.add(group);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.scale.set(...scale);
    group.add(mesh);
    const outline = new THREE.Mesh(geo, M.outline);
    outline.scale.set(scale[0] * 1.06, scale[1] * 1.06, scale[2] * 1.06);
    group.add(outline);
    return group;
  }
  function ball(parent, mat, pos, size, rot) { return part(parent, sphere, mat, pos, size, rot); }
  ball(bird, M.brown, [0, 0, 0.26], [0.31, 0.44, 0.28]);
  ball(bird, M.brownLight, [0, -0.19, 0.22], [0.24, 0.27, 0.19]);
  for (let i = 0; i < 5; i++) {
    ball(bird, i % 2 ? M.brown : M.brownDark, [(i - 2) * 0.07, -0.20, 0.36], [0.035, 0.08, 0.025], [0, 0, (i - 2) * 0.1]);
  }
  ball(bird, M.white, [0, -0.25, 0.39], [0.18, 0.18, 0.18]);
  ball(bird, M.white, [0, -0.34, 0.51], [0.19, 0.17, 0.16]);
  ball(bird, M.bald, [0.035, -0.31, 0.655], [0.095, 0.085, 0.025]);
  [-1, 1].forEach(s => {
    ball(bird, M.black, [s * 0.105, -0.475, 0.53], [0.035, 0.025, 0.045]);
    ball(bird, M.eyeWhite, [s * 0.105 - 0.01, -0.498, 0.548], [0.012, 0.009, 0.014]);
  });
  ball(bird, M.yellow, [0, -0.49, 0.46], [0.075, 0.09, 0.075]);
  const beakTip = new THREE.ConeGeometry(0.045, 0.12, 8);
  part(bird, beakTip, M.orange, [0, -0.54, 0.40], [0.8, 1, 0.8], [Math.PI, 0, 0]);
  [-1, 1].forEach(s => { ball(bird, M.brownDark, [s * 0.035, -0.55, 0.48], [0.009, 0.008, 0.012]); });
  [-1, 1].forEach(s => { ball(bird, M.blush, [s * 0.15, -0.45, 0.46], [0.035, 0.015, 0.022]); });
  ball(bird, M.wig, [0.015, -0.30, 0.70], [0.19, 0.17, 0.09], [0, 0, -0.15]);
  ball(bird, M.wigLight, [-0.09, -0.39, 0.72], [0.13, 0.11, 0.07], [0, 0, -0.5]);
  ball(bird, M.wig, [0.10, -0.25, 0.77], [0.11, 0.15, 0.065], [0, 0, -0.6]);
  ball(bird, M.wigShine, [-0.09, -0.43, 0.76], [0.10, 0.035, 0.018], [0, 0, -0.35]);
  ball(bird, M.wigLight, [0.04, -0.20, 0.79], [0.08, 0.07, 0.025], [0, 0, -0.6]);
  [-1, 1].forEach(s => { ball(bird, M.wig, [s * 0.17, -0.29, 0.68], [0.045, 0.09, 0.035], [0, 0, s * 0.5]); });
  const wingL = new THREE.Group();
  const wingR = new THREE.Group();
  wingL.position.set(-0.23, 0.04, 0.31);
  wingR.position.set(0.23, 0.04, 0.31);
  bird.add(wingL, wingR);
  function makeWing(parent, side) {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(side * 0.24, 0.02, side * 0.42, 0.20);
    shape.quadraticCurveTo(side * 0.45, 0.42, side * 0.20, 0.53);
    shape.quadraticCurveTo(side * 0.27, 0.31, side * 0.12, 0.23);
    shape.quadraticCurveTo(side * 0.04, 0.12, 0, 0);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.07, bevelEnabled: true, bevelSegments: 1, bevelSize: 0.02, bevelThickness: 0.02 });
    part(parent, geo, M.brown, [0, 0, 0], [1, 1, 1]);
    for (let i = 0; i < 4; i++) {
      ball(parent, i % 2 ? M.brownLight : M.brownDark, [side * (0.10 + i * 0.055), 0.16 + i * 0.07, 0.05], [0.055, 0.15, 0.035], [0, 0, -side * 0.3]);
    }
  }
  makeWing(wingL, -1);
  makeWing(wingR, 1);
  for (let i = 0; i < 5; i++) {
    ball(bird, M.brownDark, [(i - 2) * 0.065, 0.39, 0.20], [0.05, 0.20, 0.04], [0, 0, (i - 2) * 0.12]);
  }
  [-1, 1].forEach(s => {
    ball(bird, M.yellow, [s * 0.12, -0.06, 0.015], [0.06, 0.08, 0.04]);
    for (let i = 0; i < 3; i++) {
      ball(bird, M.orange, [s * 0.12 + (i - 1) * 0.035, -0.11, 0.01], [0.018, 0.05, 0.018], [0, 0, (i - 1) * 0.2]);
    }
  });
  bird.userData.wingL = wingL;
  bird.userData.wingR = wingR;
  return bird;
};

/* GPT가 준 독수리 움직임: 날갯짓 + 가발이 살짝 흔들림 */
GPTA.eagle=function(bird,time){const flap=Math.sin(time*6)*.3;bird.userData.wingL.rotation.y=-flap;bird.userData.wingR.rotation.y=flap;bird.rotation.z=Math.sin(time*3)*.025};
;/* 앞 GPT 함수와 붙지 않게 */(function(){if(!GPT_ON)return;const _b=birdMesh3;birdMesh3=function(b,oc){const g=_b(b,oc);try{const f=b&&!b.look&&GPTB[b.id];if(f&&typeof THREE.Group==='function'){const m=f(THREE);m.userData.gpt=1;m.name='gptbird';
  let first=null;m.traverse(o=>{if(o.isMesh&&!first)first=o});
  if(first)first.onBeforeRender=()=>{g.children.forEach(c=>{if(c!==m)c.visible=false});const an=GPTA[b.id];if(an){try{an(m,performance.now()/1000)}catch(e){}return}const t=performance.now()*.008,L=m.userData.wingL,R=m.userData.wingR;if(L)L.rotation.y=Math.sin(t)*.6;if(R)R.rotation.y=-Math.sin(t)*.6};
  g.children.forEach(c=>c.visible=false);g.add(m)}}catch(e){console.error(e)}return g}})();
