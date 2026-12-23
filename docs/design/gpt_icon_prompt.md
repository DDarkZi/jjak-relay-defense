# 아이콘 그림 프롬프트 (GPT용, 12-24)

**쓰는 법**: 아래 '공통'에 원하는 묶음(가~다)을 하나 붙여서 보내요. 한 번에 한 묶음만. `docs/design/night_icons_20261224.jpg`의 우리 속성 5개 부분을 잘라 같이 올리면 얼굴이 더 비슷하게 나와요. 이 프롬프트로 실제로 그림을 받아 본 적은 아직 없어요.

## 공통 (맨 앞에 붙이기)
```
Create ONE image: a sprite sheet of mobile game icons on a fully transparent background (real alpha PNG, no checkerboard drawn, no background color, no panels or frames behind the icons).
Leave a wide empty gap between icons. Nothing may touch or overlap a neighbouring icon. Each icon fills about 85% of its cell and all icons have the same visual size.

STYLE: polished hand-painted 2D casual game icon, chunky and rounded, readable at 24 pixels.
- One bold outer outline, about 3% of the icon size, in a very dark version of the icon's own main color (not pure black). Inner lines thinner.
- One light from the upper left. Three clear tones per color. Make shadows by shifting the hue (yellow to orange to red, light cyan to blue), not by adding grey or black. Colors stay bright and saturated.
- One crisp white highlight at the upper left, a soft bounce light at the lower right, 2 to 4 small floating pieces around the icon.

OUR SIGNATURE, the most important part: the object ITSELF is a grumpy little bird. Do not place a bird next to the object.
- Two big round white eyes, each with a thick black ring. The right eye is slightly smaller than the left.
- A tiny orange beak just below and between the eyes, and soft pink blush on both cheeks.
- Personality comes from half-closed colored eyelids and two SHORT, separate eyebrows at different heights.
- The object must still be recognizable if the face is covered.

DO NOT: add text, letters, numbers or logos; add ground shadows; join the eyebrows into one thick V; add wings, legs or a full bird body unless asked; imitate any existing game's characters.
```

## 가. 속성 5개
```
Grid: 5 columns x 1 row, in this exact order from left to right.
1. FIRE: a wide flame with several tongues, red-orange edge to yellow core, hot-tempered, eyelids slanted inward.
2. ICE: a six-armed snowflake with a hexagon crystal in the middle, the face on the hexagon, light cyan to blue, cool and haughty, eyelids half down.
3. LIGHTNING: a thick zigzag bolt, yellow to orange, the face on the upper half, edgy, tiny pupils.
4. WIND: a teal wave-shaped gust curling over at the top like a crest, ragged trailing tips on the left, relaxed and sleepy.
5. POISON: a round glass flask with a cork, green liquid, purple glass edge, one drip on the neck, green bubbles, sly side glance.
```

## 나. 조합 10개
```
Grid: 5 columns x 2 rows, in this exact order, left to right, top row first. Each icon mixes two elements into ONE object with ONE face.
1. FIRE + ICE: an ice cube with its top on fire, worried wide eyes, one sweat drop.
2. FIRE + LIGHTNING: a magenta flame with a lightning bolt as its crest.
3. FIRE + WIND: a flame whose lower half twists into a tornado, two separate orange bands and a thin tail below the face. No flat rim or bowl on top.
4. FIRE + POISON: a green flame whose face is a pale bird skull with a long beak.
5. ICE + LIGHTNING: a lightning bolt in front of a blue snowflake.
6. ICE + WIND: a snowball bird wearing a red scarf blown sideways, white wind lines on the left.
7. ICE + POISON: one big blue ice crystal with two smaller crystals leaning outward behind it, green slime dripping down from the tip. Not upright towers, not a castle.
8. LIGHTNING + WIND: a dark purple storm cloud, its left side torn into ragged wind-swept tips, one big yellow bolt below. No separate lines or bars.
9. LIGHTNING + POISON: a flask of yellow-green liquid with a lightning bolt for a cork.
10. WIND + POISON: a puffy green toxic cloud with purple eyelids, its lower left trailing off into one curled tail.
```

## 다. 웨이브 카드 13개
```
Grid: 5 columns x 3 rows, in this exact order, left to right, top row first. The last two cells stay empty.
1. A bulging brown money pouch, smiling with closed eyes, two gold coins on top.
2. A yellow chick sitting in a twig nest, one gold coin on each side of it inside the nest.
3. A yellow bird head with a huge sharpened steel beak and one sparkle. No other object.
4. A butterfly net with a long sagging mesh bag, a surprised yellow bird looking out of the hoop. It must not look like a magnifying glass.
5. An open steel jaw trap with a small angry bird sitting in the middle.
6. An egg wrapped in bandages with a small red heart at the upper right.
7. A torn wanted poster filled by one big egg with a moustache, one small gold coin at the lower right.
8. A golden crown pierced by an arrow. No face.
9. A nest holding an egg with a moustache, a red price tag hanging from the nest with no text on it.
10. A green account book with a rising line on the cover and a gold coin with a feather on it. No face.
11. A furious flame bird head with a big golden beak.
12. A nest holding a cluster of golden eggs, the middle one smiling with closed eyes.
13. A speckled egg with a four-leaf clover on top, wide hopeful eyes.
```

## 받은 그림 넣기
1. 배경이 정말 투명한지 보기. 네모칸 무늬가 그려져 있으면 다시 받기(`clean.py`가 멈춤).
2. 아이콘을 전부 그려 둔 임시 폴더를 준비(스킬 `jjak-icon` 3번). 일부만 있는 폴더에서 묶으면 나머지가 사라져요.
3. 자르기. 열쇠는 위 번호 순서 그대로, 버릴 칸은 `-`:
```
가: python3 tools/icon/clean.py 받은그림.png 임시폴더 fire,ice,bolt,wind,poison
나: python3 tools/icon/clean.py 받은그림.png 임시폴더 cb_steam,cb_plasma,cb_firestorm,cb_pyre,cb_aurora,cb_whiteout,cb_frostbane,cb_tempest,cb_venomvolt,cb_miasma
다: python3 tools/icon/clean.py 받은그림.png 임시폴더 w_gold,w_inc,w_dmg,w_air,w_grd,w_heal,w_kill,w_boss,w_free,w_intr,w_dmg2,w_inc2,w_luck
```
   '몇 칸 찾음'이 열쇠 수와 다르면 조각이 붙었거나 떨어진 것이니 멈추고 그림을 보기.
4. `python3 tools/icon/sheet.py 보기.png 220 임시폴더 fire,ice,…`로 작은 크기까지 보기.
5. 좋으면 `python3 tools/icon/sprite.py 임시폴더` → `node tools/qa/smoke.js ico`.
