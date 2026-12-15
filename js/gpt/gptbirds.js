/* 🤖 v27.7 GPT가 만든 새 시험장 (사용자 12-15 'GPT한테 그냥 맡겨 보자')
   - 주소 뒤 ?gpt=1 일 때만 켜짐(기본은 우리 디자인). GPTB[새 id] = GPT가 쓴 makeBird(THREE) 코드를 그대로 붙임.
   - GPT 규칙: -Y가 앞, Z가 위, 몸 (0,0,.26), 머리 (0,-.3,.46) r .15, 날개 그룹 userData.wingL/wingR → 여기서 펄럭임.
   - 우리 모양은 숨기기만 하고 지우지 않음(맞는 판정·크기는 그대로). */
const GPTB={};
const GPT_ON=/[?&]gpt=1/.test(location.search);
GPTB.s_nightjar=function(THREE) {
  const bird = new THREE.Group();
  bird.name = "Club DJ Nightjar";
  const MAT = {
    outline: new THREE.MeshBasicMaterial({ color: 0x141420, side: THREE.BackSide }),
    body: new THREE.MeshLambertMaterial({ color: 0x79543b }),
    belly: new THREE.MeshLambertMaterial({ color: 0xb99a78 }),
    head: new THREE.MeshLambertMaterial({ color: 0x886044 }),
    darkBrown: new THREE.MeshLambertMaterial({ color: 0x49352e }),
    feather: new THREE.MeshLambertMaterial({ color: 0x624433 }),
    beak: new THREE.MeshLambertMaterial({ color: 0xe2a45c }),
    mouth: new THREE.MeshLambertMaterial({ color: 0xd94d79 }),
    tongue: new THREE.MeshLambertMaterial({ color: 0xff91ad }),
    eye: new THREE.MeshLambertMaterial({ color: 0x090914 }),
    white: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    blush: new THREE.MeshLambertMaterial({ color: 0xf28a91 }),
    purple: new THREE.MeshLambertMaterial({ color: 0x853bd1 }),
    purpleDark: new THREE.MeshLambertMaterial({ color: 0x422078 }),
    greenGlow: new THREE.MeshBasicMaterial({ color: 0x55ff83 }),
    pinkGlow: new THREE.MeshBasicMaterial({ color: 0xff4fc8 })
  };
  const sphereGeometry = new THREE.SphereGeometry(1, 14, 10);
  function addMesh(parent, geometry, material, position, scale, outlined = true) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position); mesh.scale.set(...scale);
    if (outlined) { const outline = new THREE.Mesh(geometry, MAT.outline); outline.position.copy(mesh.position); outline.scale.copy(mesh.scale).multiplyScalar(1.06); parent.add(outline); }
    parent.add(mesh); return mesh;
  }
  function sphere(parent, material, pos, scale, outlined = true) { return addMesh(parent, sphereGeometry, material, pos, scale, outlined); }
  function cylinder(parent, material, rt, rb, h, pos, rotation = [0, 0, 0]) {
    const geometry = new THREE.CylinderGeometry(rt, rb, h, 10);
    const mesh = new THREE.Mesh(geometry, material); mesh.position.set(...pos); mesh.rotation.set(...rotation);
    const outline = new THREE.Mesh(geometry, MAT.outline); outline.position.copy(mesh.position); outline.rotation.copy(mesh.rotation); outline.scale.set(1.06, 1.06, 1.06);
    parent.add(outline); parent.add(mesh); return mesh;
  }
  sphere(bird, MAT.body, [0, 0, 0.26], [0.30, 0.45, 0.30]);
  sphere(bird, MAT.belly, [0, -0.065, 0.12], [0.245, 0.34, 0.19]);
  const markings = [[-0.17, -0.12, 0.43], [0.17, -0.12, 0.43], [-0.19, 0.08, 0.39], [0.19, 0.08, 0.39], [-0.12, 0.28, 0.39], [0.12, 0.28, 0.39]];
  markings.forEach((p, i) => { sphere(bird, i % 2 ? MAT.darkBrown : MAT.feather, p, [0.045, 0.065, 0.025], false); });
  sphere(bird, MAT.body, [0, -0.255, 0.405], [0.19, 0.17, 0.19]);
  sphere(bird, MAT.head, [0, -0.30, 0.46], [0.15, 0.15, 0.15]);
  sphere(bird, MAT.darkBrown, [0, -0.32, 0.603], [0.045, 0.075, 0.055]);
  sphere(bird, MAT.feather, [-0.055, -0.29, 0.59], [0.035, 0.065, 0.035]);
  [-1, 1].forEach(side => {
    sphere(bird, MAT.eye, [side * 0.083, -0.414, 0.49], [0.043, 0.026, 0.052]);
    sphere(bird, MAT.white, [side * 0.083 - 0.012, -0.437, 0.515], [0.014, 0.009, 0.017], false);
    sphere(bird, MAT.blush, [side * 0.12, -0.397, 0.405], [0.035, 0.016, 0.023], false);
  });
  sphere(bird, MAT.darkBrown, [0, -0.443, 0.385], [0.085, 0.025, 0.095]);
  sphere(bird, MAT.mouth, [0, -0.465, 0.382], [0.068, 0.013, 0.076], false);
  sphere(bird, MAT.tongue, [0, -0.477, 0.35], [0.035, 0.009, 0.019], false);
  const beakMesh = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.105, 8), MAT.beak);
  beakMesh.rotation.x = Math.PI / 2; beakMesh.position.set(0, -0.475, 0.43); bird.add(beakMesh);
  const bandMesh = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.022, 8, 16, Math.PI), MAT.purple);
  bandMesh.rotation.z = Math.PI; bandMesh.rotation.x = Math.PI / 2; bandMesh.position.set(0, -0.30, 0.53); bird.add(bandMesh);
  [-1, 1].forEach(side => {
    sphere(bird, MAT.purpleDark, [side * 0.145, -0.31, 0.47], [0.055, 0.045, 0.085]);
    sphere(bird, MAT.purple, [side * 0.155, -0.33, 0.47], [0.035, 0.025, 0.06]);
  });
  [-1, -0.5, 0, 0.5, 1].forEach((side, i) => {
    const feather = sphere(bird, i % 2 ? MAT.feather : MAT.darkBrown, [side * 0.105, 0.40, 0.24], [0.075, 0.20, 0.045]);
    feather.rotation.z = -side * 0.48;
  });
  function makeWing(side) {
    const wing = new THREE.Group(); wing.name = side < 0 ? "wingL" : "wingR";
    wing.position.set(side * 0.22, -0.02, 0.32);
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(side * 0.25, 0.06, side * 0.43, -0.10);
    shape.quadraticCurveTo(side * 0.35, -0.04, side * 0.27, -0.20);
    shape.quadraticCurveTo(side * 0.13, -0.12, 0, -0.08);
    shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.055, bevelEnabled: true, bevelSegments: 1, steps: 1, bevelSize: 0.012, bevelThickness: 0.01 });
    const wingMesh = new THREE.Mesh(geometry, MAT.body); wingMesh.position.z = -0.025; wing.add(wingMesh);
    for (let i = 0; i < 3; i++) {
      const f = sphere(wing, MAT.feather, [side * (0.22 + i * 0.045), -0.08 - i * 0.035, 0.025], [0.045, 0.11, 0.022], false);
      f.rotation.z = -side * 0.4;
    }
    cylinder(wing, side < 0 ? MAT.greenGlow : MAT.pinkGlow, 0.012, 0.012, 0.13, [side * 0.40, -0.13, 0.075], [0, 0, side * 0.6]);
    sphere(wing, side < 0 ? MAT.greenGlow : MAT.pinkGlow, [side * 0.40, -0.20, 0.075], [0.025, 0.025, 0.025], false);
    bird.add(wing); return wing;
  }
  const wingL = makeWing(-1), wingR = makeWing(1);
  wingL.rotation.y = -0.12; wingR.rotation.y = 0.12;
  [-1, 1].forEach(side => { sphere(bird, MAT.beak, [side * 0.105, 0.02, -0.035], [0.045, 0.075, 0.035]); });
  bird.userData.wingL = wingL; bird.userData.wingR = wingR;
  return bird;
}

;/* 앞 GPT 함수와 붙지 않게 */(function(){if(!GPT_ON)return;const _b=birdMesh3;birdMesh3=function(b,oc){const g=_b(b,oc);try{const f=b&&!b.look&&GPTB[b.id];if(f&&typeof THREE.Group==='function'){const m=f(THREE);m.userData.gpt=1;m.name='gptbird';
  let first=null;m.traverse(o=>{if(o.isMesh&&!first)first=o});
  if(first)first.onBeforeRender=()=>{g.children.forEach(c=>{if(c!==m)c.visible=false});const t=performance.now()*.008,L=m.userData.wingL,R=m.userData.wingR;if(L)L.rotation.y=Math.sin(t)*.6;if(R)R.rotation.y=-Math.sin(t)*.6};
  g.children.forEach(c=>c.visible=false);g.add(m)}}catch(e){console.error(e)}return g}})();
