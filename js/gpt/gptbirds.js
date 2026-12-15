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
/* GPT 각설이 도도새(2026-12-15, 사용자가 붙여 넣음): 삿갓·누더기 조끼·엿 깡통·지팡이 */
GPTB.dodo=function(THREE) {
  const bird = new THREE.Group();
  bird.name = "s_dodo_gakseoli";
  const M = {
    body: new THREE.MeshLambertMaterial({ color: 0x82705b }),
    bodyLight: new THREE.MeshLambertMaterial({ color: 0xa18a6b }),
    bodyDark: new THREE.MeshLambertMaterial({ color: 0x594a3b }),
    belly: new THREE.MeshLambertMaterial({ color: 0xc0aa88 }),
    beak: new THREE.MeshLambertMaterial({ color: 0x9b5934 }),
    beakTip: new THREE.MeshLambertMaterial({ color: 0x493024 }),
    orange: new THREE.MeshLambertMaterial({ color: 0xd98b32 }),
    black: new THREE.MeshBasicMaterial({ color: 0x171313 }),
    white: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    blush: new THREE.MeshLambertMaterial({ color: 0xe98d91 }),
    cloth: new THREE.MeshLambertMaterial({ color: 0x684b3c }),
    clothRed: new THREE.MeshLambertMaterial({ color: 0x963e35 }),
    clothBlue: new THREE.MeshLambertMaterial({ color: 0x425d69 }),
    clothYellow: new THREE.MeshLambertMaterial({ color: 0xc69a45 }),
    clothGreen: new THREE.MeshLambertMaterial({ color: 0x68764b }),
    straw: new THREE.MeshLambertMaterial({ color: 0xb99854 }),
    strawDark: new THREE.MeshLambertMaterial({ color: 0x806334 }),
    metal: new THREE.MeshLambertMaterial({ color: 0x9a9b91 }),
    metalDark: new THREE.MeshLambertMaterial({ color: 0x555b59 }),
    wood: new THREE.MeshLambertMaterial({ color: 0x70482b }),
    candy: new THREE.MeshLambertMaterial({ color: 0xe9a13d }),
    outline: new THREE.MeshBasicMaterial({ color: 0x17131a, side: THREE.BackSide })
  };
  const sphere = new THREE.SphereGeometry(1, 14, 10);
  function part(parent, geo, mat, pos, scale, rot = [0, 0, 0], outline = true) {
    const group = new THREE.Group();
    group.position.set(...pos);
    group.rotation.set(...rot);
    parent.add(group);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.scale.set(...scale);
    mesh.castShadow = true;
    group.add(mesh);
    if (outline) {
      const edge = new THREE.Mesh(geo, M.outline);
      edge.scale.set(scale[0] * 1.06, scale[1] * 1.06, scale[2] * 1.06);
      group.add(edge);
    }
    return group;
  }
  function ball(parent, mat, pos, size, rot) { return part(parent, sphere, mat, pos, size, rot); }
  /* 1. 몸통 */
  ball(bird, M.body, [0, 0, 0.26], [0.34, 0.43, 0.31]);
  ball(bird, M.belly, [0, -0.20, 0.20], [0.25, 0.25, 0.20]);
  [[-0.20, 0.12, 0.43], [0.19, 0.17, 0.43], [-0.23, -0.06, 0.32], [0.22, -0.02, 0.35], [-0.15, 0.29, 0.40], [0.13, 0.30, 0.42]].forEach((p, i) => {
    ball(bird, i % 2 ? M.bodyDark : M.bodyLight, p, [0.055, 0.075, 0.025]);
  });
  /* 2. 머리 */
  ball(bird, M.body, [0, -0.32, 0.49], [0.20, 0.19, 0.17]);
  [-1, 0, 1].forEach(i => {
    ball(bird, M.bodyDark, [i * 0.075, -0.29, 0.63], [0.045, 0.07, 0.05], [0, 0, -i * 0.25]);
  });
  [-1, 1].forEach(s => {
    ball(bird, M.black, [s * 0.115, -0.475, 0.53], [0.035, 0.025, 0.045]);
    ball(bird, M.white, [s * 0.105, -0.497, 0.55], [0.011, 0.009, 0.013]);
    ball(bird, M.blush, [s * 0.15, -0.45, 0.45], [0.035, 0.015, 0.022]);
  });
  /* 3. 큰 부리 */
  ball(bird, M.beak, [0, -0.49, 0.46], [0.105, 0.095, 0.075]);
  const beakTip = new THREE.ConeGeometry(0.065, 0.15, 8);
  part(bird, beakTip, M.beakTip, [0, -0.52, 0.38], [1, 1, 1], [Math.PI, 0, 0]);
  ball(bird, M.beak, [0, -0.48, 0.37], [0.08, 0.06, 0.035]);
  /* 4. 삿갓 */
  const hatTop = new THREE.ConeGeometry(0.17, 0.15, 10);
  part(bird, hatTop, M.straw, [0, -0.30, 0.74], [1, 1, 1], [Math.PI / 2, 0.15, 0]);/* 우리가 고침: GPT가 Y축 위로 만들어 옆으로 서 있었음 */
  const hatBrim = new THREE.CylinderGeometry(0.27, 0.27, 0.035, 14);
  part(bird, hatBrim, M.strawDark, [0, -0.30, 0.66], [1, 1, 0.72], [Math.PI / 2, 0, 0]);
  const hatRing = new THREE.TorusGeometry(0.22, 0.018, 6, 16);
  part(bird, hatRing, M.straw, [0, -0.30, 0.69], [1, 0.72, 1]);
  for (let i = 0; i < 6; i++) {
    ball(bird, M.strawDark, [Math.cos(i * Math.PI / 3) * 0.17, -0.30 + Math.sin(i * Math.PI / 3) * 0.12, 0.70], [0.018, 0.018, 0.012]);
  }
  /* 5. 누더기 옷 */
  ball(bird, M.cloth, [0, -0.08, 0.28], [0.30, 0.27, 0.22]);
  ball(bird, M.clothRed, [-0.16, -0.20, 0.36], [0.09, 0.07, 0.045], [0, 0, -0.25]);
  ball(bird, M.clothBlue, [0.15, -0.16, 0.39], [0.09, 0.08, 0.04], [0, 0, 0.3]);
  ball(bird, M.clothYellow, [-0.12, 0.05, 0.46], [0.08, 0.09, 0.035]);
  ball(bird, M.clothGreen, [0.13, 0.06, 0.45], [0.08, 0.07, 0.035]);
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 0.105;
    ball(bird, i % 2 ? M.clothRed : M.cloth, [x, -0.12, 0.08], [0.07, 0.09, 0.045], [0, 0, (i - 2) * 0.2]);
  }
  ball(bird, M.clothYellow, [0.05, -0.18, 0.48], [0.055, 0.24, 0.045], [0, 0, -0.5]);
  /* 6. 날개와 소품 */
  const wingL = new THREE.Group();
  const wingR = new THREE.Group();
  wingL.position.set(-0.27, 0.02, 0.32);
  wingR.position.set(0.27, 0.02, 0.32);
  bird.add(wingL, wingR);
  function makeWing(parent, side) {
    ball(parent, M.bodyDark, [side * 0.10, 0.05, 0], [0.13, 0.24, 0.09], [0, 0, -side * 0.45]);
    ball(parent, M.bodyLight, [side * 0.16, 0.15, 0.04], [0.09, 0.16, 0.055], [0, 0, -side * 0.55]);
  }
  makeWing(wingL, -1);
  makeWing(wingR, 1);
  const tinCan = new THREE.CylinderGeometry(0.075, 0.065, 0.13, 10);
  part(wingL, tinCan, M.metal, [-0.17, 0.28, 0.04], [1, 1, 1], [Math.PI / 2, 0, 0]);
  const canRim = new THREE.TorusGeometry(0.07, 0.012, 6, 12);
  part(wingL, canRim, M.metalDark, [-0.17, 0.21, 0.04], [1, 1, 1]);
  ball(wingL, M.candy, [-0.17, 0.24, 0.09], [0.045, 0.035, 0.025]);
  const stick = new THREE.CylinderGeometry(0.018, 0.024, 0.46, 7);
  part(wingR, stick, M.wood, [0.17, 0.20, 0.05], [1, 1, 1], [0, 0, -0.35]);
  ball(wingR, M.straw, [0.25, 0.42, 0.05], [0.045, 0.045, 0.045]);
  /* 7. 다리와 발 */
  [-1, 1].forEach(s => {
    const leg = new THREE.CylinderGeometry(0.025, 0.025, 0.13, 7);
    part(bird, leg, M.orange, [s * 0.13, -0.06, 0.02], [1, 1, 1], [Math.PI / 2, 0, 0]);
    ball(bird, M.orange, [s * 0.13, -0.12, -0.02], [0.08, 0.09, 0.035]);
    for (let i = 0; i < 3; i++) {
      ball(bird, M.orange, [s * 0.13 + (i - 1) * 0.045, -0.18, -0.025], [0.025, 0.055, 0.022]);
    }
  });
  bird.userData.wingL = wingL;
  bird.userData.wingR = wingR;
  return bird;
};
/* GPT가 준 각설이 움직임: 좌우로 흔들 + 날개 까딱 + 통통 */
GPTA.dodo=function(bird,time){bird.rotation.z=Math.sin(time*5)*.09;const flap=Math.sin(time*7)*.22;bird.userData.wingL.rotation.y=-flap;bird.userData.wingR.rotation.y=flap;bird.position.z=.04+Math.abs(Math.sin(time*5))*.045};

/* GPT 락스핏 딱따구리(2026-12-15, 사용자가 올린 html에서 모델 부분만 옮김). GPT는 위=Y·앞=-Z로 만들어서 우리 쪽(위=Z·앞=-Y)으로 돌리고 0.38배로 줄임 */
GPTB.woodpecker=function(THREE) {
  const bird = new THREE.Group(), turn = new THREE.Group(), model = new THREE.Group();
  bird.name = "rockspit_woodpecker";
  turn.rotation.set(Math.PI / 2, 0, Math.PI, 'ZYX');/* Y위→Z위, -Z앞→-Y앞 */
  turn.scale.setScalar(0.38);
  bird.add(turn); turn.add(model);
  const mat = (color, roughness = 0.82) => new THREE.MeshStandardMaterial({ color, roughness });
  const M = {
    body: mat(0x252a31), wing: mat(0x343b43), belly: mat(0xf1eee2),
    white: mat(0xfff8e8), red: mat(0xe64c45), red2: mat(0xb92f35),
    beak: mat(0xf0a52d, 0.58), beakDark: mat(0x9c641c),
    eye: mat(0x17191d, 0.35), shine: mat(0xffffff, 0.25),
    feet: mat(0xd87832), claw: mat(0x4a3430)
  };
  function ellipsoid(parent, material, pos, scale, seg = 16) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, seg, Math.max(8, Math.floor(seg * 0.7))), material);
    mesh.position.set(...pos); mesh.scale.set(...scale); parent.add(mesh); return mesh;
  }
  function capsuleBetween(parent, material, a, b, radius, radial = 8) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
    const d = new THREE.Vector3().subVectors(B, A);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, d.length(), radial), material);
    mesh.position.copy(A).add(B).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    parent.add(mesh); return mesh;
  }
  ellipsoid(model, M.body, [0, 1.03, 0], [0.57, 0.76, 0.48], 20);
  ellipsoid(model, M.belly, [0, 0.96, -0.315], [0.39, 0.58, 0.23], 18);
  for (let i = -1; i <= 1; i++) {
    const tail = ellipsoid(model, M.wing, [i * 0.13, 0.64, 0.48], [0.105, 0.12, 0.52], 10);
    tail.rotation.x = -0.18; tail.rotation.z = i * 0.13;
  }
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.58, -0.08);
  model.add(headPivot);
  ellipsoid(headPivot, M.body, [0, 0.12, -0.02], [0.47, 0.43, 0.43], 18);
  ellipsoid(headPivot, M.white, [-0.28, 0.02, -0.285], [0.16, 0.22, 0.105], 12);
  ellipsoid(headPivot, M.white, [0.28, 0.02, -0.285], [0.16, 0.22, 0.105], 12);
  const crest = new THREE.Group(); crest.position.set(0, 0.38, 0.03); headPivot.add(crest);
  ellipsoid(crest, M.red, [0, 0.12, 0.04], [0.29, 0.20, 0.28], 12);
  const crestTip = ellipsoid(crest, M.red2, [0, 0.29, 0.12], [0.17, 0.25, 0.16], 10);
  crestTip.rotation.x = -0.25;
  const beakPivot = new THREE.Group();
  beakPivot.position.set(0, -0.02, -0.37);
  headPivot.add(beakPivot);
  const upperBeak = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.62, 6), M.beak);
  upperBeak.rotation.x = -Math.PI / 2; upperBeak.position.set(0, -0.03, -0.28);
  upperBeak.scale.set(0.85, 1, 0.72); beakPivot.add(upperBeak);
  ellipsoid(beakPivot, M.beakDark, [0, 0, -0.055], [0.19, 0.12, 0.16], 10);
  for (const side of [-1, 1]) {
    ellipsoid(headPivot, M.white, [side * 0.205, 0.16, -0.355], [0.105, 0.12, 0.075], 12);
    ellipsoid(headPivot, M.eye, [side * 0.205, 0.16, -0.419], [0.057, 0.073, 0.035], 12);
    ellipsoid(headPivot, M.shine, [side * 0.225, 0.19, -0.447], [0.018, 0.022, 0.012], 8);
  }
  const wings = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group(); pivot.position.set(side * 0.47, 1.25, 0.03); model.add(pivot);
    const wing = ellipsoid(pivot, M.wing, [side * 0.11, -0.05, 0.04], [0.22, 0.48, 0.16], 14);
    wing.rotation.z = side * -0.22;
    for (let k = 0; k < 3; k++) {
      const feather = ellipsoid(pivot, M.body, [side * (0.13 + k * 0.045), -0.27, -0.015], [0.07, 0.22, 0.075], 8);
      feather.rotation.z = side * -0.28;
    }
    wings.push(pivot);
  }
  for (const side of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(side * 0.22, 0.47, -0.01); model.add(leg);
    capsuleBetween(leg, M.feet, [0, 0, 0], [0, -0.27, -0.015], 0.055, 8);
    for (let t = -1; t <= 1; t++) {
      capsuleBetween(leg, M.feet, [0, -0.25, 0], [t * 0.12, -0.31, -0.17], 0.035, 6);
      ellipsoid(leg, M.claw, [t * 0.12, -0.31, -0.17], [0.035, 0.025, 0.045], 7);
    }
  }
  model.position.y = -0.12;
  bird.userData = { wingL: wings[0], wingR: wings[1], head: headPivot, beak: beakPivot, model };
  return bird;
};
/* GPT 대기 모션 + 1.5초마다 '연속 쪼기' 3번(GPT 공격 애니메이션을 반복) */
GPTA.woodpecker=function(bird,time){const u=bird.userData,c=time%1.5;u.model.position.y=-.12+Math.sin(time*2.6)*.035;let hx=Math.sin(time*2.2)*.025,bx=0;if(c<.57){const p=(c%.19)/.19,s=Math.sin(Math.PI*Math.min(1,p*1.35));hx=-.18-s*.58;bx=-s*.24}u.head.rotation.x=hx;u.beak.rotation.x=bx;u.wingL.rotation.z=-.03+Math.sin(time*2)*.025;u.wingR.rotation.z=.03-Math.sin(time*2)*.025};

/* GPT 닌자 까마귀(2026-12-15, '이름만 보고 마음대로' 프롬프트, 사용자가 붙여 넣음) */
GPTB.crow=function(THREE) {
  const bird = new THREE.Group();
  const mat = (color, roughness = 0.9) => new THREE.MeshStandardMaterial({ color, roughness, flatShading: true });
  const black = mat(0x20232c), dark = mat(0x11141c), feather = mat(0x343947), red = mat(0xc92f42), redDark = mat(0x812333), gold = mat(0xf3b83e), white = mat(0xfff3df), eyeMat = mat(0x111018);
  function sphere(parent, material, pos, scale, seg = 8) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, seg, 6), material);
    mesh.position.set(...pos); mesh.scale.set(...scale); parent.add(mesh); return mesh;
  }
  function cone(parent, material, pos, radius, height, rot = 0) {
    const mesh = new THREE.Mesh(new THREE.ConeGeometry(radius, height, 5), material);
    mesh.position.set(...pos); mesh.rotation.x = rot; parent.add(mesh); return mesh;
  }
  const body = sphere(bird, black, [0, 0, 0.26], [0.20, 0.17, 0.25]);
  sphere(bird, feather, [0, -0.105, 0.24], [0.135, 0.075, 0.17]);
  const head = new THREE.Group(); head.position.set(0, -0.025, 0.49); bird.add(head);
  sphere(head, black, [0, -0.005, 0], [0.19, 0.17, 0.18]);
  sphere(head, red, [0, -0.125, 0.015], [0.185, 0.075, 0.105]);
  sphere(head, redDark, [0.13, 0.015, 0.105], [0.065, 0.045, 0.055]);
  const strap = sphere(head, red, [-0.19, 0.035, 0.06], [0.105, 0.025, 0.025]); strap.rotation.z = -0.3;
  for (const side of [-1, 1]) {
    sphere(head, white, [side * 0.085, -0.151, 0.025], [0.045, 0.025, 0.052]);
    sphere(head, eyeMat, [side * 0.085, -0.174, 0.025], [0.022, 0.012, 0.034]);
  }
  const beak = cone(head, gold, [0, -0.205, -0.015], 0.055, 0.12, Math.PI / 2); beak.scale.set(0.85, 0.8, 0.85);
  cone(head, black, [0, 0.01, 0.19], 0.055, 0.14);
  for (let i = -1; i <= 1; i++) {
    const tail = sphere(bird, dark, [i * 0.07, 0.19, 0.17], [0.045, 0.17, 0.055]);
    tail.rotation.x = -0.35; tail.rotation.z = i * 0.25;
  }
  function makeWing(side) {
    const wing = new THREE.Group(); wing.position.set(side * 0.17, 0, 0.32);
    const main = sphere(wing, feather, [side * 0.045, 0, 0], [0.085, 0.13, 0.19]); main.rotation.y = side * -0.2;
    for (let i = 0; i < 3; i++) {
      const f = sphere(wing, black, [side * (0.07 + i * 0.025), 0.015, -0.09 - i * 0.025], [0.035, 0.07, 0.11]); f.rotation.y = side * 0.3;
    }
    bird.add(wing); return wing;
  }
  const wingL = makeWing(-1), wingR = makeWing(1);
  for (const side of [-1, 1]) {
    sphere(bird, gold, [side * 0.09, -0.015, 0.055], [0.035, 0.045, 0.09]);
    for (let i = -1; i <= 1; i++) {
      const toe = sphere(bird, gold, [side * 0.09 + i * 0.025, -0.065, 0.045], [0.018, 0.055, 0.025]); toe.rotation.x = -0.4;
    }
  }
  const cape = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.27, 5), redDark);
  cape.position.set(0, 0.13, 0.28); cape.rotation.x = -Math.PI / 2; bird.add(cape);
  bird.userData.wingL = wingL; bird.userData.wingR = wingR; bird.userData.head = head; bird.userData.body = body; bird.userData.cape = cape;
  return bird;
};
GPTA.crow=function(bird, time) {
  const u = bird.userData;
  u.body.position.z = 0.26 + Math.sin(time * 3) * 0.012;
  u.wingL.rotation.y = Math.sin(time * 4) * 0.12;
  u.wingR.rotation.y = -Math.sin(time * 4) * 0.12;
  u.head.rotation.x = Math.sin(time * 2) * 0.035;
  u.cape.rotation.y = Math.sin(time * 3) * 0.08;
};

/* GPT 일진 거위(2026-12-15, '이름만 보고 마음대로' 프롬프트, 사용자가 붙여 넣음): 선글라스·삐딱한 모자·건방진 눈썹 */
GPTB.goose=function(THREE) {
  const bird = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({color: 0xf5f1e8, flatShading: true});
  const orange = new THREE.MeshStandardMaterial({color: 0xffa21a, flatShading: true});
  const black = new THREE.MeshStandardMaterial({color: 0x171717, flatShading: true});
  const dark = new THREE.MeshStandardMaterial({color: 0x333333, flatShading: true});
  function sphere(parent, x, y, z, sx, sy, sz, mat, seg=8) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, seg, 6), mat);
    m.position.set(x,y,z); m.scale.set(sx,sy,sz); parent.add(m); return m;
  }
  function box(parent,x,y,z,sx,sy,sz,mat) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat);
    m.position.set(x,y,z); parent.add(m); return m;
  }
  sphere(bird,0,0,0.26,0.22,0.29,0.23,white);
  sphere(bird,0,-0.17,0.49,0.105,0.105,0.19,white);
  sphere(bird,0,-0.24,0.61,0.15,0.13,0.14,white);
  const head = new THREE.Group(); head.position.set(0,-0.24,0.61); bird.add(head);
  sphere(head,0,0,0,0.15,0.13,0.14,white);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.075,0.19,5), orange);
  beak.rotation.set(Math.PI/2+Math.PI/2,0,0);/* 우리가 고침: GPT 부리가 옆을 봐서 앞(-Y)으로 */ beak.position.set(0,-0.2,-0.035); head.add(beak);
  sphere(head,-0.075,-0.105,0.025,0.025,0.018,0.03,black);
  sphere(head,0.075,-0.105,0.025,0.025,0.018,0.03,black);
  box(head,0,-0.12,0.035,0.29,0.035,0.075,black);
  sphere(head,-0.075,-0.14,0.035,0.065,0.025,0.052,dark);
  sphere(head,0.075,-0.14,0.035,0.065,0.025,0.052,dark);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.14,0.09,5), black);
  cap.position.set(0,0,0.13); cap.rotation.z = -0.2; head.add(cap);
  sphere(head,0,0,0.095,0.15,0.13,0.025,black);
  const wingL = new THREE.Group(), wingR = new THREE.Group();
  wingL.position.set(-0.19,-0.02,0.31); wingR.position.set(0.19,-0.02,0.31); bird.add(wingL,wingR);
  sphere(wingL,-0.06,0,0,0.105,0.19,0.09,white);
  sphere(wingR,0.06,0,0,0.105,0.19,0.09,white);
  wingL.rotation.y = -0.2; wingR.rotation.y = 0.2;
  sphere(bird,0,0.24,0.34,0.10,0.12,0.09,white);
  for (const x of [-0.105,0.105]) {
    box(bird,x,-0.015,0.075,0.035,0.04,0.16,orange);
    sphere(bird,x,-0.075,0.025,0.07,0.11,0.025,orange);
  }
  box(head,-0.075,-0.12,0.085,0.07,0.025,0.018,black);
  box(head,0.075,-0.12,0.085,0.07,0.025,0.018,black);
  bird.userData.wingL = wingL; bird.userData.wingR = wingR; bird.userData.head = head;
  return bird;
};
GPTA.goose=function(bird, time) {
  const t = time;
  bird.position.z = Math.sin(t * 3) * 0.018;
  bird.rotation.z = Math.sin(t * 1.8) * 0.035;
  bird.userData.wingL.rotation.y = -0.2 - Math.sin(t * 4) * 0.18;
  bird.userData.wingR.rotation.y = 0.2 + Math.sin(t * 4) * 0.18;
  bird.userData.head.rotation.z = Math.sin(t * 2) * 0.06;
};

/* GPT 야근 올빼미(2026-12-15, '이름만 보고 마음대로' 프롬프트, 사용자가 붙여 넣음): 다크서클·처진 눈꺼풀·사원증 목걸이 */
GPTB.owl=function(THREE) {
  const bird = new THREE.Group();
  const brown = new THREE.MeshStandardMaterial({color:0x95603c,flatShading:true});
  const lightBrown = new THREE.MeshStandardMaterial({color:0xc18b5c,flatShading:true});
  const cream = new THREE.MeshStandardMaterial({color:0xf3dfb9,flatShading:true});
  const white = new THREE.MeshStandardMaterial({color:0xffffff,flatShading:true});
  const black = new THREE.MeshStandardMaterial({color:0x252525,flatShading:true});
  const orange = new THREE.MeshStandardMaterial({color:0xffa52d,flatShading:true});
  const blue = new THREE.MeshStandardMaterial({color:0x3278b9,flatShading:true});
  function sphere(p,x,y,z,sx,sy,sz,mat) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1,8,6),mat);
    m.position.set(x,y,z); m.scale.set(sx,sy,sz); p.add(m); return m;
  }
  function box(p,x,y,z,sx,sy,sz,mat) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat);
    m.position.set(x,y,z); p.add(m); return m;
  }
  sphere(bird,0,0,0.26,0.24,0.27,0.24,brown);
  sphere(bird,0,-0.18,0.25,0.17,0.12,0.17,cream);
  const head = new THREE.Group(); head.position.set(0,-0.17,0.47); bird.add(head);
  sphere(head,0,0,0.09,0.21,0.17,0.18,brown);
  const earL = new THREE.Mesh(new THREE.ConeGeometry(0.075,0.19,5),brown);
  earL.position.set(-0.14,0,0.24); earL.rotation.y=-0.3; head.add(earL);
  const earR = earL.clone(); earR.position.x=0.14; earR.rotation.y=0.3; head.add(earR);
  sphere(head,-0.09,-0.135,0.11,0.09,0.035,0.10,cream);
  sphere(head,0.09,-0.135,0.11,0.09,0.035,0.10,cream);
  const tired = new THREE.MeshStandardMaterial({color:0x765b59,flatShading:true});
  sphere(head,-0.09,-0.16,0.065,0.072,0.018,0.055,tired);
  sphere(head,0.09,-0.16,0.065,0.072,0.018,0.055,tired);
  sphere(head,-0.09,-0.17,0.12,0.045,0.022,0.055,white);
  sphere(head,0.09,-0.17,0.12,0.045,0.022,0.055,white);
  sphere(head,-0.09,-0.19,0.13,0.025,0.015,0.035,black);
  sphere(head,0.09,-0.19,0.13,0.025,0.015,0.035,black);
  sphere(head,-0.09,-0.17,0.17,0.075,0.025,0.025,brown);
  sphere(head,0.09,-0.17,0.17,0.075,0.025,0.025,brown);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.045,0.12,5), orange);
  beak.position.set(0,-0.20,0.055); beak.rotation.x=-Math.PI/2; head.add(beak);
  const wingL = new THREE.Group(), wingR = new THREE.Group();
  wingL.position.set(-0.19,-0.01,0.29); wingR.position.set(0.19,-0.01,0.29); bird.add(wingL,wingR);
  sphere(wingL,-0.06,0,0,0.10,0.17,0.10,brown);
  sphere(wingR,0.06,0,0,0.10,0.17,0.10,brown);
  for(let i=0;i<3;i++) {
    sphere(wingL,-0.09,-0.07+i*0.06,-0.04,0.035,0.065,0.04,lightBrown);
    sphere(wingR,0.09,-0.07+i*0.06,-0.04,0.035,0.065,0.04,lightBrown);
  }
  sphere(bird,0,0.23,0.32,0.12,0.13,0.08,brown);
  for(const x of [-0.11,0.11]) {
    sphere(bird,x,-0.01,0.07,0.035,0.04,0.08,orange);
    sphere(bird,x,-0.09,0.025,0.07,0.11,0.025,orange);
  }
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.085,0.009,5,12,Math.PI), blue);
  strap.position.set(0,-0.16,0.34); strap.rotation.x=Math.PI/2; bird.add(strap);
  box(bird,0,-0.245,0.24,0.105,0.025,0.12,blue);
  box(bird,0,-0.263,0.26,0.06,0.008,0.012,white);
  bird.userData.wingL=wingL; bird.userData.wingR=wingR; bird.userData.head=head;
  return bird;
};
GPTA.owl=function(bird,time) {
  const t=time;
  bird.userData.head.rotation.x = 0.08+Math.sin(t*1.5)*0.12;
  bird.userData.head.rotation.z = Math.sin(t*0.8)*0.035;
  bird.position.z = Math.sin(t*1.8)*0.012;
  bird.rotation.z = Math.sin(t*1.1)*0.025;
  bird.userData.wingL.rotation.y = -0.1-Math.sin(t*1.5)*0.08;
  bird.userData.wingR.rotation.y = 0.1+Math.sin(t*1.5)*0.08;
};

/* GPT 욕쟁이 앵무새(2026-12-15, '이름만 보고 마음대로' 프롬프트, 사용자가 붙여 넣음): 화난 눈썹·큰 갈고리 부리·금목걸이, 욕하듯 부리 딱딱 */
GPTB.parrot=function(THREE) {
  const bird = new THREE.Group();
  const green = new THREE.MeshStandardMaterial({color:0x25b85b,flatShading:true});
  const red = new THREE.MeshStandardMaterial({color:0xe83c32,flatShading:true});
  const yellow = new THREE.MeshStandardMaterial({color:0xffc52e,flatShading:true});
  const black = new THREE.MeshStandardMaterial({color:0x171717,flatShading:true});
  const white = new THREE.MeshStandardMaterial({color:0xffffff,flatShading:true});
  const gold = new THREE.MeshStandardMaterial({color:0xffc000,metalness:0.5,roughness:0.4});
  function sphere(p,x,y,z,sx,sy,sz,mat) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1,8,6),mat);
    m.position.set(x,y,z); m.scale.set(sx,sy,sz); p.add(m); return m;
  }
  function cone(p,x,y,z,r,h,mat,rotation=0) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(r,h,6),mat);
    m.position.set(x,y,z); m.rotation.x = rotation; p.add(m); return m;
  }
  sphere(bird,0,0,0.26,0.22,0.27,0.23,green);
  sphere(bird,0,-0.16,0.27,0.16,0.13,0.18,new THREE.MeshStandardMaterial({color:0x91e45a,flatShading:true}));
  const head = new THREE.Group(); head.position.set(0,-0.19,0.48); bird.add(head);
  sphere(head,0,0,0.08,0.16,0.14,0.16,red);
  for(let i=0;i<3;i++) cone(head,(i-1)*0.065,0,0.25,0.045,0.14,red,0.1);
  sphere(head,-0.075,-0.12,0.12,0.045,0.025,0.05,white);
  sphere(head,0.075,-0.12,0.12,0.045,0.025,0.05,white);
  sphere(head,-0.075,-0.145,0.12,0.018,0.012,0.03,black);
  sphere(head,0.075,-0.145,0.12,0.018,0.012,0.03,black);
  const browL = new THREE.Mesh(new THREE.BoxGeometry(0.09,0.025,0.025),black);
  browL.position.set(-0.075,-0.13,0.18); browL.rotation.y = -0.35; head.add(browL);
  const browR = browL.clone(); browR.position.x = 0.075; browR.rotation.y = 0.35; head.add(browR);
  const beak = new THREE.Group(); beak.position.set(0,-0.15,0.045); head.add(beak);
  sphere(beak,0,-0.04,0,0.105,0.105,0.09,yellow);
  const hook = new THREE.Mesh(new THREE.ConeGeometry(0.075,0.16,5), yellow);
  hook.position.set(0,-0.12,-0.045); hook.rotation.x = Math.PI; beak.add(hook);
  sphere(beak,0,-0.11,-0.085,0.07,0.06,0.035,new THREE.MeshStandardMaterial({color:0xd98a16,flatShading:true}));
  const wingL = new THREE.Group(), wingR = new THREE.Group();
  wingL.position.set(-0.18,-0.02,0.29); wingR.position.set(0.18,-0.02,0.29); bird.add(wingL,wingR);
  sphere(wingL,-0.055,0,0,0.095,0.18,0.10,green);
  sphere(wingR,0.055,0,0,0.095,0.18,0.10,green);
  for(let i=0;i<3;i++) {
    sphere(wingL,-0.09,-0.08+i*0.07,-0.04,0.035,0.075,0.045,red);
    sphere(wingR,0.09,-0.08+i*0.07,-0.04,0.035,0.075,0.045,red);
  }
  for(let i=0;i<3;i++) cone(bird,(i-1)*0.07,0.25,0.24,0.035,0.22,i===1?red:green,-0.5);
  for(const x of [-0.1,0.1]) {
    sphere(bird,x,-0.02,0.07,0.035,0.04,0.09,yellow);
    sphere(bird,x,-0.10,0.025,0.07,0.11,0.025,yellow);
  }
  const chain = new THREE.Mesh(new THREE.TorusGeometry(0.11,0.012,5,12,Math.PI), gold);
  chain.position.set(0,-0.16,0.35); chain.rotation.x = Math.PI/2; bird.add(chain);
  bird.userData.wingL = wingL; bird.userData.wingR = wingR; bird.userData.head = head; bird.userData.beak = beak;
  return bird;
};
GPTA.parrot=function(bird,time) {
  const t = time;
  bird.position.z = Math.sin(t*3)*0.015;
  bird.userData.wingL.rotation.y = -Math.sin(t*5)*0.25;
  bird.userData.wingR.rotation.y = Math.sin(t*5)*0.25;
  bird.userData.head.rotation.z = Math.sin(t*7)*0.07;
  bird.userData.beak.rotation.x = Math.abs(Math.sin(t*9))*0.25;
};

;/* 앞 GPT 함수와 붙지 않게 */(function(){if(!GPT_ON)return;const _b=birdMesh3;birdMesh3=function(b,oc){const g=_b(b,oc);try{const f=b&&!b.look&&GPTB[b.id];if(f&&typeof THREE.Group==='function'){const m=f(THREE);m.userData.gpt=1;m.name='gptbird';
  let first=null;m.traverse(o=>{if(o.isMesh&&!first)first=o});
  if(first)first.onBeforeRender=()=>{g.children.forEach(c=>{if(c!==m)c.visible=false});const an=GPTA[b.id];if(an){try{an(m,performance.now()/1000)}catch(e){}return}const t=performance.now()*.008,L=m.userData.wingL,R=m.userData.wingR;if(L)L.rotation.y=Math.sin(t)*.6;if(R)R.rotation.y=-Math.sin(t)*.6};
  g.children.forEach(c=>c.visible=false);g.add(m)}}catch(e){console.error(e)}return g}})();
