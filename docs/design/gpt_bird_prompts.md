# GPT에게 새 3D 코드 맡기기 — 제미나이가 쓴 프롬프트 (2026-12-15)
> 쓰는 법: 마스터 프롬프트 → 새 프롬프트 하나 → GPT 코드를 Claude에게 붙여 넣기 → js/gpt/gptbirds.js의 GPTB[id]에 넣고 주소 뒤 ?gpt=1로 확인.

모바일 게임 3D 아트 디렉터로서, 이전 실패(감자 같은 한 덩어리 몸, 너무 작은 날개와 소품)를 완벽히 교정할 수 있는 **마스터 프롬프트**와 **15종 개별 프롬프트**, 그리고 **수정용 피드백 프롬프트** 세트를 작성했습니다.

Three.js r128 환경에서 48px 크기로 렌더링될 때도 실루엣과 소품이 명확히 보이도록 **수치적 제약과 구조적 분리(머리/몸/날개/소품)**를 강력하게 지시합니다.

---

### 1. 마스터 프롬프트 (Master Prompt)
*첫 시연 시 GPT에게 전체 규칙을 주입하기 위한 마스터 프롬프트입니다. (영문)*

```text
You are an expert Three.js procedural modeling engineer and mobile game 3D character artist.
We are building a 3D tower defense game "Bird Alert" using Three.js r128.
The camera is top-down diagonal (isometric-ish), and characters render around 48px on screen.
To prevent the "potato-shaped blob" error, you must strictly follow these structural and proportional rules.

### TECHNICAL & CODE RULES:
1. Function Signature: Return a `THREE.Group` via function `makeBird(THREE)`.
2. Orientation: -Y is forward, Z is up. Body center at `(0, 0, 0.26)`. Total character scale approx 1.0.
3. Anatomy Separation (DO NOT MERGE INTO ONE MESH):
   - Body: Elongated/styled ellipsoid (Length approx 0.9). 
   - Head: Distinct sphere (Radius approx 0.15) connected near `(0, -0.3, 0.46)`.
   - Wings: TWO separate pivot Groups stored in `bird.userData.wingL` and `bird.userData.wingR`. Wings must be appropriately sized (species-accurate, e.g., long swept-back wings for nightjars, not stubby fins).
4. Materials & Outlines:
   - Use ONLY `MeshLambertMaterial` or `MeshBasicMaterial` (No textures, no metalness).
   - Outline Effect: Every mesh must have a twin clone using `MeshBasicMaterial({ color: 0x141420, side: THREE.BackSide })` scaled up by `1.06`.
5. Low-Poly & Clean Code:
   - Keep geometries low-poly (e.g., SphereGeometry(r, 14, 10)).
   - Keep total code under 150 lines.

### DESIGN & SILHOUETTE RULES (CRITICAL FOR 48PX VISIBILITY):
- NO POTATO SHAPES: Body and head must be clearly distinct forms.
- SPECIES IDENTITY: Incorporate true anatomical features (beak, crest, tail, correct body color).
- OVERSIZED PROPS: 1 or 2 funny props (hats, backpacks, glowing sticks, headphones) must be placed on the head or back, scaled 1.5x to 2x larger than normal so they are instantly readable at 48px.
- BLUSH: Add cute pink cheek spheres on the head.
```

---

### 2. 15종 개별 새 프롬프트 (Bird-Specific Prompts)
*마스터 프롬프트 뒤에 덧붙여서 각 새를 생성할 때 사용하는 프롬프트입니다.*

#### [1] s_tit (샤워캡 뱁새)
```text
Create 's_tit' (Shower Cap Long-tailed Tit).
- Body Color: 0xc9a07a (Warm brown/tan).
- Silhouette: Tiny round body, long slender tail.
- Key Props (OVERSIZED): A bright floral patterned shower cap on the head, a tiny rubber duck sitting on top of the cap, and a spray bottle backpack.
- Wings: Folded neatly at the sides (`bird.userData.wingL/R`).
```

#### [2] s_cormorant (서핑 가마우지)
```text
Create 's_cormorant' (Surfing Cormorant).
- Body Color: 0x22272b (Dark slate/black).
- Silhouette: Sleek diving bird body with a long hooked beak.
- Key Props (OVERSIZED): A bright turquoise surfboard strapped under its belly/feet, and wet glossy feathers.
- Wings: Streamlined, folded back.
```

#### [3] s_lammergeier (피뢰침 수염수리)
```text
Create 's_lammergeier' (Bearded Vulture with Lightning Rod).
- Body Color: 0xe07b39 (Orange-brown chest, dark wings).
- Silhouette: Large aggressive bird shape with a distinct feathered beard/mop.
- Key Props (OVERSIZED): A large copper lightning rod strapped vertically to its head/back, and a white bone held in its beak.
- Wings: Broad, powerful wings folded at sides.
```

#### [4] s_redstart (부스스 바위딱새)
```text
Create 's_redstart' (Frizzy Rock Thrush).
- Body Color: 0x3a3b3c (Charcoal grey with orange tail).
- Silhouette: Compact aerial body, distinctive electric-frizzed hair tuft on head.
- Key Props (OVERSIZED): Static electricity spark meshes crackling around its head.
- Wings: Spread slightly for flying (`bird.userData.wingL/R`).
```

#### [5] s_sandgrouse (찜질방 사막꿩)
```text
Create 's_sandgrouse' (Sauna Desert Sandgrouse).
- Body Color: 0xd2b48c (Sandy beige).
- Silhouette: Plump ground-dwelling bird.
- Key Props (OVERSIZED): A rolled-up white sauna towel wrapped around its head (head-towel horns), and a tall traditional beverage bottle strapped to its back.
- Wings: Folded at sides.
```

#### [6] roadrunner (폭주 로드러너)
```text
Create 'roadrunner' (Biker Roadrunner).
- Body Color: 0xb08b5a (Earth brown and cream).
- Silhouette: Streamlined running bird with an elongated tail and sharp crest.
- Key Props (OVERSIZED): A tight black biker/motorcycle helmet with goggles on the head, and a mini leather jacket collar around the neck.
- Wings: Swept back aerodynamic shape.
```

#### [7] s_nightjar (클럽 DJ 쏙독새) - *수정된 버전*
```text
Create 's_nightjar' (Club DJ Nightjar - FIXED PROPORTIONS).
- Body Color: 0x6b5238 (Camouflage bark brown with mottled patterns).
- Silhouette: Distinct flattened head, wide mouth, and LONG SWEPT-BACK CRESCENT WINGS (`bird.userData.wingL/R`) matching a nightjar. NOT a potato shape.
- Key Props (OVERSIZED): Oversized glowing neon headphones on the head, and two giant glowing neon sticks (pink/cyan) held clearly in its wings/claws, massive enough to read at 48px.
```

#### [8] s_bunting (털모자 흰멧새)
```text
Create 's_bunting' (Snow Bunting).
- Body Color: 0xf8fafc (Pure snowy white).
- Silhouette: Fluffy winter bird.
- Key Props (OVERSIZED): A bulky knitted winter beanie hat with a huge pom-pom on top, and miniature snowshoes on its feet.
- Wings: Compact winter-folded wings.
```

#### [9] s_frigate (하트풍선 군함조)
```text
Create 's_frigate' (Heart-Balloon Frigatebird).
- Body Color: 0x15181c (Dark glossy black).
- Silhouette: Angular aggressive aerial body with an extremely long angled tail.
- Key Props (OVERSIZED): A massive bright red heart-shaped gular pouch inflated on its chest/neck.
- Wings: Long, sharply angled wings (`bird.userData.wingL/R`).
```

#### [10] s_quetzal (낙하산 케찰)
```text
Create 's_quetzal' (Parachute Resplendent Quetzal).
- Body Color: 0x12a05a (Vibrant emerald green).
- Silhouette: Elegant bird with an exceptionally long tail ribbon.
- Key Props (OVERSIZED): A multi-colored rainbow parachute backpack strapped to its back with suspension cords leading to its shoulders.
- Wings: Gliding wings.
```

#### [11] s_bop (미러볼 극락조)
```text
Create 's_bop' (Mirrorball Bird-of-Paradise).
- Body Color: 0xc0392b (Deep red/crimson body with a bare blue head).
- Silhouette: Slender fancy dancer bird with coiled tail wires.
- Key Props (OVERSIZED): A giant sparkling faceted mirrorball mounted on a stick right above its head.
- Wings: Fancy display wings (`bird.userData.wingL/R`).
```

#### [12] s_booby (문워크 푸른발얼가니새)
```text
Create 's_booby' (Moonwalking Blue-footed Booby).
- Body Color: 0x7a5a3a (Brown back, white chest).
- Silhouette: Sturdy seabird with notably oversized, bright cyan-blue feet.
- Key Props (OVERSIZED): Bright blue chunky cartoon shoes/feet, comical dancing pose structure.
- Wings: Folded neatly at sides.
```

#### [13] s_hornbill (운석투구 코뿔새)
```text
Create 's_hornbill' (Meteor Helmet Hornbill).
- Body Color: 0x1c1c1c (Dark charcoal/black).
- Silhouette: Heavy body with a massive curved beak.
- Key Props (OVERSIZED): A huge glowing orange/fiery meteorite helmet on top of its beak/head decorated with star stickers, and a mini oxygen tank on its back.
- Wings: Heavy solid wings.
```

#### [14] s_hoatzin (숯불 호아친)
```text
Create 's_hoatzin' (Charcoal Hoatzin).
- Body Color: 0x8b5a2b (Rustic brown).
- Silhouette: Bird with a distinct spiky punk rock crest on its head.
- Key Props (OVERSIZED): A smoking charcoal grill/brazier strapped to its back, and a food skewer held near its beak.
- Wings: Ground-bird folded wings.
```

#### [15] s_oyster (태양사제 물떼새)
```text
Create 's_oyster' (Sun Priest Oystercatcher).
- Body Color: 0x111111 (Jet black with a bright orange carrot-like beak).
- Silhouette: Sleek shorebird.
- Key Props (OVERSIZED): A glowing golden sun-halo ring floating behind its head, and oversized golden futuristic sunglasses over its eyes.
- Wings: Folded neatly at sides.
```

---

### 3. 고치기 프롬프트 (Correction Prompts)
*GPT의 결과물이 마음에 들지 않을 때 그대로 복사해서 붙여넣을 수 있는 긴급 교정 프롬프트입니다.*

#### 피드백 1: "감자처럼 한 덩어리로 나왔을 때 (몸과 머리 분리 및 실루엣 교정)"
```text
The current model looks like a single potato blob. 
Fix the anatomy immediately:
1. Separate the Head and Body clearly. The Body must be an elongated ellipsoid (length ~0.9), and the Head must be a distinct sphere (radius ~0.15) attached at the neck position.
2. Ensure the silhouette matches a real bird, not a rounded rock. Add proper tail and beak geometry.
3. Keep the 1.06x BlackSide outline on all meshes.
```

#### 피드백 2: "날개가 너무 작거나 없거나, 파츠가 합쳐져서 펄럭이지 않을 때"
```text
The wings are missing, too stubby, or incorrectly structured.
Fix them:
1. Create TWO separate wing meshes.
2. Put them into `bird.userData.wingL` and `bird.userData.wingR` as `THREE.Group` instances so we can animate their rotation.
3. Scale the wings up to match the specific bird species anatomy (e.g., long swept wings for aerial birds, neatly folded layered wings for ground birds). No tiny fin-like wings!
```

#### 피드백 3: "소품(헤드폰, 야광봉, 모자 등)이 너무 작아서 48px 화면에서 안 보일 때"
```text
The props (hats, items, accessories) are way too small and invisible at a 48px game resolution.
Fix them:
1. Scale up all accessory props (headphones, weapons, hats, backpacks) by 1.5x to 2.0x larger than realistic proportions.
2. Position them prominently on top of the head or mounted on the back so they act as clear visual silhouettes from a top-down diagonal camera angle.
```