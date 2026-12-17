# 🖼 v30.0 그림 프롬프트 (사용자가 직접 그릴 그림)

아침에 그림 생성기(제미나이 앱 등)로 만들어 주세요. 그림이 없어도 게임은 색 그라데이션과 SVG 아이콘으로 그대로 돌아가요.
**그림을 넣은 뒤 코드 한 줄만 바꾸면** 화면에 나와요(아래 '넣는 곳').

## 공통 문구 (모든 프롬프트 끝에 붙이기)

```
STYLE: cute chunky mobile game art, soft 3D clay-toy look, thick clean shapes, bright saturated palette (yellow #FFD23F, orange #FF8A3D, sky #60A5FA, green #4ADE80, purple #A78BFA), warm top-left light, gentle ambient occlusion, no text, no letters, no logos, no UI, no watermark, no emoji.
```

- 글자가 섞여 나오면 다시 생성해 주세요(글자는 게임이 따로 얹어요).
- 저장은 **webp**(품질 80 정도)로 해 주세요. 용량이 작아야 폰에서 빨라요.

## 1. 메인 화면 모드 카드 4장 — ✅ v30.1 완료(사용자 그림)

넣는 곳: `assets/ui/mode/` 폴더. 그림을 넣은 뒤 `js/ui30.js`의 `const MODE_ART=[];`에 넣은 그림 이름을 적어요(예: `['stage','vs8','egg','inf']`).
카드 아래쪽 25%에는 이름 글자가 올라가니 차분하게 비워 두세요.

| 파일 | 크기 | 프롬프트 |
|---|---|---|
| `stage.webp` | 1024×384 | Wide banner of a winding dirt path through a sunny meadow village, small hexagon-tile towers on both sides, a line of tiny round cartoon birds walking along the path, big oak tree on the left, calm empty grass in the bottom 25%. + STYLE |
| `vs8.webp` | 512×512 | Eight floating hexagon islands arranged in a ring, each with a different colored round chubby bird, glowing arrows passing birds from one island to the next, purple twilight sky, empty bottom 25%. + STYLE |
| `egg.webp` | 512×512 | A pile of oversized speckled eggs with tiny chicken legs on a straw farm field, one big egg cracked with mysterious light leaking out, a small blank wooden sign stuck in the pile, warm orange afternoon, empty bottom 25%. + STYLE |
| `inf.webp` | 512×512 | Endless swarm of small round cartoon birds streaming across a deep blue stormy sky in a swirling infinity-shaped spiral, tiny hexagon fortress on a hill bottom-right, dramatic but cute, empty bottom 25%. + STYLE |

## 2. 새 챕터 지도 배경 3장 (챕터 13~15)

넣는 곳: `assets/stage/map13.webp`, `map14.webp`, `map15.webp` (지금 map1~12와 같은 크기·비율). 다 넣으면 `js/stage.js`의 `const STG_IMGN=12;`를 `15`로 바꿔요.
가운데 길은 비워 두세요(스테이지 동그라미가 올라가요).

| 파일 | 챕터 | 프롬프트 |
|---|---|---|
| `map13.webp` | 13 수상한 알 공장 | Vertical scrolling game map, a cozy-but-suspicious egg factory: conveyor belts carrying giant speckled eggs, wooden crates, steam pipes, a few eggs with tiny chicken legs running away, warm gray and cream colors, a winding path from bottom to top kept clear in the center. + STYLE |
| `map14.webp` | 14 쥐라기 화석 계곡 | Vertical scrolling game map, a prehistoric valley: giant ferns, a smoking volcano far away, big fossil bones and dinosaur-bird skeletons in rock walls, a few small meteors in the orange sky, lush green and amber colors, a winding path from bottom to top kept clear in the center. + STYLE |
| `map15.webp` | 15 태초의 둥지 | Vertical scrolling game map, the first nest of all birds at the dawn of time: a gigantic glowing golden egg resting in an enormous twig nest on top of a mountain, starry deep brown and gold night sky, ancient stone circles, a winding path from bottom to top kept clear in the center. + STYLE |

## 3. 수상한 알 · 무한 모드 (선택, 나중에)

지금은 쓰는 곳이 없어요. 판 바닥 그림을 바꾸고 싶을 때 쓰세요.

| 파일 | 크기 | 프롬프트 |
|---|---|---|
| `assets/ui/mode/egg_floor.webp` | 1024×1024 | Top-down farm field texture with straw, scattered eggshell fragments, small fences, chicken footprints, low contrast so game pieces stand out. + STYLE |
| `assets/ui/mode/inf_bg.webp` | 540×960 | Vertical background, dark navy storm clouds parting, silhouettes of countless birds circling high above, faint hexagon ground at the bottom, low contrast center. + STYLE |

## 4. 상점 그림 (선택)

넣는 곳: `assets/ui/shop/`. 지금은 SVG 깃털 아이콘을 쓰고 있어요. 그림이 생기면 `js/ui30.js`의 `.shpi` 자리를 그림으로 바꿔요(말해 주시면 제가 연결할게요).

| 파일 | 크기 | 프롬프트 |
|---|---|---|
| `feather_s.webp` | 512×512, 투명 배경 | A single golden feather on a small red cushion, centered object, transparent background. + STYLE |
| `feather_m.webp` | 512×512, 투명 배경 | A bundle of golden feathers tied with a red ribbon, centered object, transparent background. + STYLE |
| `feather_l.webp` | 512×512, 투명 배경 | An open wooden treasure chest overflowing with golden feathers, centered object, transparent background. + STYLE |
| `card_back.webp` | 512×768 | Card back design, navy #1D1B2C with a gold hexagon pattern border and a single feather emblem in the center, symmetrical. + STYLE |
