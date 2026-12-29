# 새떼 주의보: 짹짹 디펜스 — Claude 작업 수첩 (핵심만)

> 2026-11-20 다이어트: 이 파일은 **매번 꼭 알아야 할 규칙만** 둬요. 지난 실험·버전별 기록 전문은 `docs/history.md`(옛 CLAUDE.md 그대로), 알파고 학습은 `docs/alphago_training.md`, 새 디자인은 `docs/design/README.md`. 필요할 때 그 파일을 grep/읽어서 쓸 것.

## 프로젝트
- 게임 이름 **새떼 주의보: 짹짹 디펜스**(짧은 이름 "새떼 주의보", 저장소는 jjak-relay-defense). 8명이 원형으로 이어진 3D 육각 타일 타워 디펜스 웹게임. 새(유닛)를 다음 사람 판으로 보내고 타워로 막음. 빌드 도구 없는 순수 HTML/CSS/JS + Three.js r128(CDN). 구글 플레이(TWA) 출시 준비 중.
- 로드맵: 유저 제작 영웅 · 새 종류 확장 · 광장 · 8인 온라인 대전 · 출시. 홍보 영상은 `tools/trailer/`.

## 사용자와 일하는 방식
- **답은 항상 한국어로, 초보자 눈높이로.** 사용자는 주로 휴대폰으로 작업·테스트.
- 바꾼 뒤엔 달라진 점을 짧게 정리하고, **폰 화면으로 확인 못 한 것(3D 모양·이펙트)은 솔직히** 말하기.
- 큰 변경 전엔 커밋으로 되돌릴 지점 남기기.
- **(사용자 12-12) main에 올리기 전엔 회의를 거치고, 백업(되돌릴 지점)을 남긴 뒤 사용자에게 물어서 허락받기.** 작업 브랜치 push는 그대로.
- 변경을 끝내면: ① `index.html` 업데이트 내역 맨 위에 `<li><b>vX.Y</b> …</li>` ② **`docs/history.md` 맨 아래 '🆕 이후 기록'에 한 줄 메모**(CLAUDE.md엔 새 규칙일 때만) ③ 작업 브랜치에 push + `git push origin HEAD:main`.
- 디자인(날개·꼬리·소품)을 바꾸면 `docs/design/README.md` 표 + 전후 비교 그림 추가.
- 알파고 학습·검증을 하면 `docs/alphago_training.md` 학습 이력·총 판 수와 `DIFF.A.d`('지금까지 N판 학습', 지금 31,366) 갱신. 검증 판은 안 셈.
- 출시 질문은 `assets/store/RELEASE_CHECKLIST.md`의 '📍 지금 어디까지'·'🧸 쉽게 이해하기'(도장 비유)로 쉽게 설명하고 표 갱신.
- 🩺 (12-14) **main 올리기 전 `node tools/qa/smoke.js`**(8123이 이미 켜져 있으면 그 폴더를 시험함 → 다른 폴더에선 `QA_PORT=다른번호`)(스킬 `jjak-phonecheck`, FAIL이면 안 올림, 바꾼 기능 시험은 smoke.js `T`에 추가). 사람 플레이 소감은 `jjak-playtest`(docs/playtests/), 수치 조정 전엔 `jjak-balance`(목표 대비 표, 데이터 없으면 '확인 못 함'). 아이디어 출처 Claude-Code-Game-Studios(MIT, 설치 안 함·읽기만).
- 회의가 필요하면 `.claude/skills/jjak-meeting`(A 도입 결정·B 알파고 연구·C 디자인 팀). 결정할 때만 열기(비용) **회의엔 제미나이도 항상 포함(사용자 12-16).** **(사용자 12-22) 디자인·UI·타워 작업은 항상 회의하며 진행: 바꾼 그림을 Claude와 제미나이가 각자 점수 매김 → 서로의 평가를 다시 평가 → 합의한 것만 고치고 다시 채점. 회의록 docs/meetings/.**
- 🔒 보안: 서명 키(signing.keystore)·비밀번호는 받지도 요청하지도 않기. 사용자 이메일 등 개인정보는 외부·문서에 넣지 않기. MCP·플러그인은 공식 저장소 것만. 커밋 메시지에 모델 이름 넣지 않기.

## 🤖 알파고 원칙 (사용자 확정)
- **알파고는 사람과 같은 돈(보너스 없음)으로, 학습으로만 강해진다.** 약하다고 돈 보너스로 해결하지 말 것.
- 사람 기록(`REC`, 알파고 난이도 판만, localStorage `jjj_rec_v1` 20판)을 받아 `tools/sim/human/`(replay.js·vs7.js·openings.js)로 학습·검증. 학습용/검증용 기록을 나눠 과적합 확인(처음 보는 기록에서도 좋아져야 도입).

## 파일 구조
- `index.html` 화면 마크업(로비·모드·영웅·광장·게임·도감·설명·결과·업데이트 내역) · `css/style.css`
- `js/game.js` — 모든 로직(클래식 스크립트, 전역 공유). 순서: 데이터(`T` 타워·`U` 새·`NM` 이름표·`BAL` 밸런스 `/*BAL*/…/*BALEND*/`·`DIFF`·`AIS`/`AIP` AI 성향·`ALPHA*`) → 게임 로직(`start`, `step`, `dmgU`, `spawn`, `escape`, AI `aiTick`·`buildT`·`buyU`·`aiUp`·`pickTower`) → 3D(`birdMesh2/3`, `towerMesh3`, `sync3`) → `ART` IIFE(`A.bird`, 새별 소품 `accParts`의 `D`, 소품 상자 `PROP`(accGeo 바로 위)) → `SFX`·도감 → 로비·영웅·광장 → `renderTitle()`.
- `js/net.js` 8인 온라인(PeerJS, 방장 주도) · `js/pfx_sheets.js` 픽셀 이펙트 시트(`PXS`) · `js/vendor/GLTFLoader.js`
- `assets/` hex3d 타일(Kenney CC0)·sfx(Kenney CC0)·models(Rodin GLB)·pfx·store · `tools/sim/` 시뮬 · `docs/` 기록

## 꼭 지킬 코딩 규칙·함정
- ⚠️ 한 줄 코드 중간에 `//` 주석 금지(뒤 코드가 다 주석이 됨, 버그 2번) → `/* */` 쓰기.
- 새 좌표계: 새는 **-y 방향**을 보고 z가 위. 몸통 (0,0,.26), 머리 (0,-.3,.46) 반지름 .15(부엉이 .2·병아리 .17), 타조만 큼.
- 한국어 조사는 `jo(단어,'을','를')`. `.ban`은 안내 배너 클래스.
- `S.sim`이면 사운드·이펙트 건너뜀, 통계 훅은 `S.st` 있을 때만.
- 소품: `PROP.xxx()`는 원점=붙는 점, `_rb`(둥근 상자)·`_ol`(검은 외곽선)·`_fin`(noStone) 사용, `A.bird`의 `put(...)` 블록에서 붙임(눈 위치 `EY`·`EW`, 날개 끝 `wingTip`). 날개 몸 메시는 'wb', 덮깃만 'cv'(조합 새 색칠용). 팀 색 부품은 `userData.noStone`. 환경맵이 없어 metalness 높이면 어둡고 emissive 세면 하얘짐.
- 밸런스 배율은 `applyModeBal`(원래 값 `u.hp0`·`b.d0`·`b.cd0`). 업그레이드 비용 `upc = c × BAL.upk × lv × (1 + BAL.upg × (lv-1))`.
- 난이도 내부 키 ↔ 이름: N 쉬움 · M 일반 · H 숙련 · X 어려움 · Z 헬 · A 🤖알파고(사람과 같은 돈). 옛 기록의 이름은 예전 기준이니 주의.
- 스위치: `HERO_ALL_OPEN`(v30.3 출시로 꺼짐, 시험 ?heroall=1) · 실험실 난이도는 숨김(?lab=1) · 영웅 제작권 판매 중단(사용자 12-19) · `SHOP_OPEN=false`(상점 닫음). · `REVIVE_OPEN=false`(광고 부활, 출시 때 true + `window.__showRewardedAd(cb)` 광고 연결 필요, 테스트는 주소 뒤 `?revive=1`).
- 💎 8,000G 순서 2속성 새(`U`의 `mega:1,ord:[몸,기술]`): 속성을 그 순서로 골라야 해금(`techOK`). 알파고는 `MEGA_AI=false`라 안 삼(시험은 PATCH='MEGA_AI=true'). 타워 사거리는 `trng(t)`로 읽을 것(사거리 감소). 새 능력 필드 설명은 `U.push` 위 주석, 시험은 `tools/sim/megalab.js`.
- 🚦 v22.3 LTW 규칙(BAL): 보내기 한도 `skOn`(**0=꺼짐이 기본, 사용자 12-07 '원래대로'**, 재고 `stkGet/stkUse`) · 목숨 훔치기 `lsK`(0=끔, 10초 최대 `lsMax`) · 철새 대이동 서든데스 `mig0`(초, 0=끔, `S.stg` 스테이지에선 안 옴) · `grw` 시간 성장(0=끔). 알파고는 옛 규칙 학습분이라 재학습 후보. 비교 `tools/sim/ltwlab.js`(VARS).
- 🏗 v23 특수 타워(`nox:1`, 연사·강타 특성 안 붙음, 공격은 `spTower`/`spGlob`): `flame`(부채꼴: ember 화염방사·cryo 냉동 `chill`→`u.chl` 냉기 6이면 빙결) · `rocket`(firework) · `arc`(tesla) · `torn`(tornado, `p.torns`·`tornTick`, 손님은 snap `tn`) · `cnf`(skunk, `u.cnf` 뒤로 걷기 `cnfMove`) · `glob`(thunder 낙뢰 예보기, 사거리 무시). 레벨별 변화는 `t.lv`로 그때그때 계산(업그레이드 함수 여러 곳이라). 속성 4번째 타워의 AI 가중치 `m_t4`는 학습 전이라 m_t1~3 평균. 4번째 타워 이름 `EVO`·`NM`, 디자인 `TD.*`(td 주석 '🏗 v23').
- 🎲 v24 속성 증강: `rollOff(p)`가 후보 3개 `p.tOff`(Fisher–Yates), 첫째 무료·둘째 `TECH2C`=1000G, 판마다 무료 다시 뽑기 1번 `p.rrl`/`actReroll`(온라인 'rr', 스냅샷 14 tOff·15 rrl), 카드 창 `augOpen/augClose`(혼자 할 땐 고르는 동안 카운트다운 멈춤). AI도 같은 규칙(성향 속성이 후보에 없으면 1번 다시 뽑고 그래도 없으면 무작위). 경제 BAL ui .8·kr .3·upk 1.26(v24). 알파고는 옛 규칙 학습분.
- 📏 v24.1 새 크기 `bSc(b)`(일반 모드 체력의 로그, .75~1.65, 악어새 1.2). 새 머리·몸 비율은 BODYS·HEADX(🎨 v24.1 덮어쓰기 블록) — 몸 길이 1.5 안팎, 맹금·떼 새는 머리 크게. 회의록 docs/meetings/2026-12-12-디자인회의_새비율·새타워.md. ⚠️ 새 모양 덮어쓰기 표(BODYS/HEADX/NECK/WINGC/MHC 등)는 birdMesh2 **함수 밖(앞)**에 둘 것(v24.3: 안에 있으면 첫 새 1마리가 옛 모양). `WTIP`·`bSc`만 함수 안. 🐦 v24.3 진짜 새 원칙: 몸은 진짜 새 색, 속성은 소품·빛·덮깃(회의록 docs/meetings/2026-12-13-디자인회의_진짜새.md).
- 세이브 localStorage `jjj_save_v1`(`SV`: coins=깃털, hero{id,name}, diff, 설정들, `stg` 스테이지 별·`stgC` 챕터 완주·`stgB` 보스 영웅).
- 🗺️ v25 스테이지 모드는 `js/stage.js`(game.js 다음 로드, 전역 공유). 판 = `S.stg`(없으면 일반 판). 훅: start 끝 `stgInit`(나머지 7명 alive=false, `REC=null` → 알파고 기록 제외) · step 처음 `stgTick` · 승패 `stgEnd` · `lateMul` 1 · 처치 보상 체력×`kr`(.3, 600 상한) · 보스 아닌 새 탈출 피해 절반 · `bSc`의 `b.bs`(보스 크기). 챕터 표 `STG_CH`(G 지상·A 공중 새, th 바닥 테마, boss), 웨이브 `stgMake`, 체력 `stgHP`. 화면은 `#game.stgm`이면 미니맵·전송 탭 숨김. 챕터 `night:1`이면 `stgNight`로 조명만 어둡게, 보스 `smn`(부하 소환, stgTick 안)·`zap`(폭풍왕)·`bt`(공략 팁). 저장 키 `stgKey(c,s,h)`(하드는 'H1-1', 화면 이름은 `stgLb` 하드 1-1), 하드 `STG_HARD` 체력 배율·`SV.stgC['H'+c]`, 도전 과제 `STG_MS`·`SV.stgM`, 깃털 보상 `STG_F`·`STG_MSG`(사용자 12-13 '절반으로', 다 모으면 약 730). 보스 새(`b_*`)는 `U.sort` 뒤 `U.push`로 맨 끝(온라인 `U[bi]` 번호 유지 — 새 새를 U 중간에 넣으면 버전이 다른 방장·손님 화면의 새가 바뀜). 도입 회의 docs/meetings/2026-12-13-도입회의_스테이지모드.md. v25.8: 🧩 보스 미로 기술 — 보스는 `t:'G'`로 미로를 걸어오고 `STG_CH.tr`(peck·drop·jump·dune·move·ice)를 `stgTrick`/`stgPick`/`stgDo`로 10초마다(2.5초 예고 `stgMark`), 모래 언덕 `t.dune`·얼음 다리 `t.ice`(bfs가 지나감). v25.7 역습은 v25.8에서 뺌(보내기 다시 막음) · v25.9 🃏 웨이브 카드(사용자 12-14 '판마다 운과 선택'): 웨이브를 막으면 `STG_CD` 13장 중 무게(`STG_CW` 보통10·희귀5·전설2)로 3장 → 1장, 효과는 `S.stg.bf`(dm·da·dg·db는 dmgU 감쌈, ii 이자, fr 공짜 타워는 actBuild 감쌈), 고르는 동안 `st.cOpen`이면 시간 멈춤, 시험 스크립트는 `STG.auto=1`(AI 판 p.cfg도 자동), 밸런스 `STG.life` 60 시작 목숨·`STG.hk` 1.05 새 체력, 별은 목숨 비율 · 👑 보스 영웅 `BOSSH`/`SV.stgB`(game.js 영웅 코드, 깨야 열림) · 스테이지 화면 글자엔 이모티콘 대신 `si('키')`(js/stgicon.js, game.js와 stage.js 사이 로드), 새 목록은 `stgBI`(3D 사진). v26.1 스테이지 고르기는 아래→위로 올라가는 지도(`stgMenu`·`stgMPos`·`STG.anim` 정찰새 점프, 노드 `.stgn`). 밸런스는 보통 AI를 0번 자리에 넣은 Playwright로 맞춤(사람 판 아님).
- 🚀 v26.6 챕터 12개(배경 assets/stage/map1~12.webp). 보스 기술 추가: cloud·gust·veil(`u.vl` 투명, CCTV엔 보임)·fly·meteor·sun(최종 보스가 다섯 기술 순환, `stgTr(u)`=u.trK||bp.tr). 뒤 챕터 보스 체력 배율 `C.bhp`.
- 🐣 v27.2 스테이지 새 15종은 js/stgbirds.js(stage.js 다음 로드, hidden:1, 표 `N`). 속성 저항·약점 `rs`(fire·ice·thunder·wind·dark 배율, resM 감쌈), 능력 cln·dive·chute·mw·shg는 `sbTick`, 소품 `SBX`, 부리 `SBK`. ⚠️ U에 새를 나중에 push하면 `u.el`(상점 버튼)이 없어 ui()가 멈추니 숨은 el을 붙일 것.
- 🔬 v26.3 연구소(스테이지 전용, js/stage.js 끝): `RLAB` 공통 연구 6종(⚠️ `LAB`은 game.js 실험실 전역이라 쓰면 stage.js 전체가 안 읽힘), `labV(k)` 효과값, `labCap()`=1+완주 챕터, 저장 `SV.lab`·`SV.labD`(하루 첫 승리). 성장 설계 전체 docs/tower_growth_ideas.md(다음: 숙련도·타워 연구).
- 🌟 v26.5 숙련도(스테이지 전용): 데이터 `MS_D`(js/mastery_data.js), 엔진 js/mastery.js(stage.js 다음 로드, stgInit/stgTick/stgEnd를 감쌈, 저장 `SV.ms{xp,pk}`). game.js 타워 명중 훅 `msHit`(S.stg && p.id 0만). 판 안 시간 지연은 setTimeout 말고 `msLater`(게임 시간 큐). 합성 효과음은 `SFX.add(이름,f)`.
- 🌟 v32.0 숙련도 특성은 js/mastery2.js(mastery.js 다음, 끄기 ?ms2=0, 옛 표는 mastery_data.js). `U2[id]`=Lv3 타워별 특기(겹치면 안 됨), `G2`=공용 효과(같은 효과=같은 이름, 한 효과 최대 8타워), `TBL`=타워별 Lv6·9·12·각성(한 마법 최대 3타워). 새 특성은 **행동이 바뀌게**(숫자만 올리기·확률 금지, 사용자 12-22 '너무 똑같다'), 피해는 `c.D`로 계산. 한도·발동은 smoke ms2.
- 🌳 v32.6 숙련 나무는 js/mastery3.js(mastery2 다음, 끄기 ?ms3=0): `EV[id]`=굵은 가지 2개마다 [진화1,진화2,완성형], `TR[id]`=잔가지·마무리 공용 효과(한 효과 최대 8타워), 선택 저장 `SV.ms.br`(옛 `pk`도 보존). 그림은 표 `IE[id]`(특기·진화·완성형)·`GI`(공용), 한 가지 안에서 겹치면 smoke FAIL. 두 진화는 꼬리표가 달라야 하고 숫자만 올리기 금지. 새 특기는 `tools/sim/ms3test.js id`로 발동 확인, smoke ms3.
- 🌲 v33.7 숙련 나무 화면은 js/mastery4.js(mastery3 다음, 끄기 ?ms4=0): 속성별 풍경·맨 위 '지금 할 일'·설명 옆 작은 장면, 바꾼 특기 12개도 여기. smoke ms4.
- 💗 v27.5 하트·숙련도 카드는 js/heartcard.js(mastery.js 다음). 하트 `HRT`(5개·20분·깃털 15 가득, 시작 때 빼고 이기면 돌려줌, `SV.hrt`), 시험은 `STG.auto`면 안 씀. 숙련도 `SV.ms.xp`는 이제 **카드 장수**(v:2, `msNeed`=`MSC.need`), 판 끝 3장 중 1장(`mscRoll`·`SV.ms.pend`), 깃털 구매는 골라 사기만(무작위 뽑기 금지 — 깃털 판매 예정이라 확률형이 됨). 🛟 v29.4 카드를 뺄 땐 heartcard.js를 지우지 말고 `MSC.on=false`(저장을 예전 경험치로 되돌림, smoke cardsafe). **하트는 꺼 둠 `HRT.open=false`(사용자 12-15 '카드만 먼저').** (12-15 회의 docs/meetings/2026-12-15-도입회의_하트카드_main.md → v29.4 안전장치 뒤 main 반영, 하트는 꺼짐. 사람 플레이 데이터는 아직.)
- 🎖️ v29.5 스테이지 강화 딱지 js/stgbadge.js(stgbirds.js 다음 로드): `BDG` 표·`bdgRate(c,s)`·`bdgApply`, stgMake·stgWaveGo·stgTick·dmgU를 감쌈(S.stg일 때만), 소품은 game.js A.bird 'propBdg'(b.tg). 최대 체력은 `u._bmh`(u.mh는 처치 보상에 쓰이니 건드리지 말 것). `bSc`는 함수 안이라 전역에서 못 부름. 끄기 ?bdg=0, smoke bdg. 날쌘이 소품은 비행 고글(`BDG_FV='gog'`, 사용자 12-16) — 바람개비 모자·목도리·계주 바통·머리띠는 **새 디자인 소품 후보로 보관**(?bf=, 그림 docs/design/stage_fast_candidates_v29.7.png).
- 🎁 v29.9 (사용자 12-16) **스테이지는 깨고 나면 끝나는 이야기**(반복 도전 아님 → 영구 성장은 세게 주지 않아도 됨). 챕터 별 15개를 다 모으면 별 선물 한 번(`STG_GF`·`SV.stgG`·`stgChS`, 옛 저장은 `stgGiftOld`), smoke gift.
- 🥚 v30.0 새 모드 js/modes.js(heartcard.js 다음): 수상한 알 `d.mode='egg'`(EGGD, SV.eggD 하루 깃털 상한 6 — ⚠️ `EGG`·`EGGM`은 8인 대전 알 기록 전역이라 쓰지 말 것) · 무한의 새 떼 `'inf'`(INF, SV.inf 첫 도달 보상만). 둘 다 S.stg를 빌리고 stgEnd를 맨 바깥에서 가로채 자체 결과창(별·다음 판 없음). 스위치 `MODES.on`(?modes=0)·`MODES.open`(v30.3 출시로 false → 1-5 뒤 열림, 시험 ?modes=1). **v31.0(사용자 12-21): 수상한 알은 닫힘 `MODES.soon.egg`(준비 중, 시험 ?egg=1), 무한은 실험용으로 열림 `MODES.lab.inf`(1-5 잠금 없음).** 챕터는 STG_CH **끝에만** 추가(저장 키), 그림 있는 챕터 수 `STG_IMGN`(없는 그림을 부르면 404 → smoke FAIL).
- 🧹 v30.0 화면 통일 js/ui30.js(맨 마지막 로드): **화면 글자에 이모티콘 금지(사용자 12-16)** — 지우개(MutationObserver, 예외 .emo-ok·#pemo, ?emo=1 끔)가 지우지만 새 글자엔 처음부터 `si('키')`를 쓸 것. v30.1(사용자 12-17 '없애기만 하면 어떡해'): 표 `EMAP`에 있는 이모티콘은 지우지 않고 아이콘으로 바꿈(새 아이콘은 제미나이가 그린 SVG를 stgicon.js SI에 추가), 화살표 →는 지우지 않음. 메인은 모드 카드 #lmodes(옛 #go·#modeb·#stgb는 숨김만, 지우면 스크립트가 멈춤), 카드 그림 `MODE_ART`(v30.1 사용자 그림 4장 들어감). 창은 남색 #1D1B2C·검은 3px·아래 그림자. 상점은 `shopUI` 덮어쓰기(SHOP2), 카드는 깃털로 골라 사기만(오늘의 할인은 날짜로 정해짐). 그림 프롬프트 docs/design/image_prompts_v30.md.
- ⚡ v30.4 스테이지 긴박감 js/tension.js(modes.js 다음, stgInit/stgWaveGo/stgTick/start 감쌈): 기습 새 떼 `st.tn`(보스·모드 판 제외, `TNS.hk`·1챕터 `hk0`), 긴급 얼리기 `#stgFz`(`st.tf`, 판당 1번), 목숨 경고 `tnsHurt`. 끄기 ?tns=0, smoke tns. **v30.5(사용자 '1번만 가끔'): 기습만 `TNS.pr` 30%(1-1 제외), 얼리기 `fzOn`·경고 `warn`은 false.**
- 🧊 v31.12 꽁꽁 깨기 js/shatter.js(tension.js 다음, 스테이지만·모드 판 제외, `SHT` 수치, 끄기 ?sht=0): 얼리는 코드를 새로 넣으면 `shtIce(p,u,초)`를 같이 불러야 얼음 모양·깨기가 됨(기절 `u.stun`과 구분하는 표시 `u.fzT`). 깨는 타워는 `shtTw`(강타 특성+도토리, 감속·빙결 타워 제외). smoke sht. 8인 대전에 넣으려면 알파고 재학습 필요.
- 🛡 v30.7 새 체력 구간 `HPT`·`hkOf(u)`(game.js applyModeBal 바로 위): 400G~ ×1.25 · 1000G~·메가 ×1.5, BAL.hpK와 큰 쪽, 최대 2.2배, 숨은(스테이지) 새 제외 — 체력 배율을 읽을 땐 `BAL.hpK` 대신 `hkOf`(bSc·dxHp도). 끄기 ?hpt=0, smoke hpt. 큰 새(1000G+) 알림 js/bigwarn.js(?bw=0).
- 💖 v30.7 스테이지 광고 부활 js/revstg.js(`STGRV`): 지면 한 번 묻고(1-1·1-2·모드 판·STG.auto 제외) 이어하면 목숨 50%·새 비우기·별 최대 2. 묻는 동안 `step`을 감싸 멈춤(⚠️ `st.cOpen`을 쓰면 카드 창이 다시 열림). 광고는 `window.__showRewardedAd(ok,fail)`가 있을 때만 뜸, 시험 ?revive=1, smoke revstg. 광고 다리 js/ads.js(AdSense H5 게임 광고 adBreak reward) — `ADS.pub`(게시자 ID)이 비면 아무것도 안 불러옴(지금), 넣으면 부활이 켜짐(켜기 전 privacy.html·데이터 보안 설문, RELEASE_CHECKLIST). 스테이지 안내 문구(#stgB·#toast·#cdn)는 `#game.stgm`에서 오른쪽 열(css 끝).
- 🪺 v30.7 둥지 지키기 js/nest.js(시험판 ?nest=1 → 메인 '무한' 카드가 둥지 지키기): 무한(inf)을 빌리고 `d.nest=1`. 판 크기는 `setBoard(c,r)`(COLS·ROWS·BH·EY·HALF가 이제 let), 둥근 판 `NEST`{m 판 안·nb 못 짓는 칸·ent 입구·on 열린 입구 수·X,Y 둥지}. **NEST가 있으면** bfs 목표=둥지 칸, allOK=모든 입구, 하늘 새는 둥지로 곧장, 둥지에 닿으면 탈출, 타워 표적 '앞선 새'는 `prg(u)`(새 코드에서 u.y로 앞섬을 잴 땐 prg), 새 방향 `nestFace`. 3D 장식은 처음 네모 판 크기로 만들어야 해서 nest.js가 먼저 `init3()`. 보스 미로 기술은 둥지 판에서 쉼. smoke nest.
- 🤖 v30.7 알파고 32칸(AIP `a32`, game.js TOP10 블록 바로 뒤): 10조합×전략(I 인컴·B 큰 새·F 요새)+속공 2, 학습 `tools/sim/lab32.js`(상태 tools/sim/lab32_state_20261220.json)·검증 `tools/sim/val32.js`(ONLY=이름목록). 정규 17칸(labo 없음)은 알파고 판에서 판마다 3명 무작위로 앉음(start의 `A32`). 다른 난이도 가르침 표는 새 표 2종 모두 나빠져 그대로(docs/alphago_training.md v30.7).
- 🆕 v30.8 새 능력 필드(game.js U.sort 바로 위 U.push): `umb` 투칸 우산(다른 새에게 `u.us` 보호막, u.sh와 따로·상태이상 씻김 없음, `umT` 끝 시각) · `bur` 굴올빼미 땅굴(`u.bur`>0이면 dmgU가 'dot'만 받고 표적 안 됨, 나오면 `u.vuT`까지 ×vk) · `tnt` 어그로(타워 본 표적이 공중 새면 R 안의 tnt 새로 바꿈) · `dr` 받는 피해 감소. 온라인 스냅샷 깃발 1024=us·2048=bur. 보통 우산은 `PROP.umbrella(c1,c2,c3,1)`(nm 없으면 뒤집힌 우산). smoke nb308.
- 🆕 v30.9 새 10종 능력 필드(U.sort 바로 위 두 번째 U.push 주석): rej·fry(rs)·cof(까치 커피: 근처 친구 이속, hsU·hsP)·mir·tnt.all/d·cpy(`u.cp` 복사본은 탈출 때도 이어짐)·stl(`t.stl` 타워 공격 ×.7)·cap·ut(`u.utd`)·brk. 망토는 `PROP.cape(겉,안,테,{star,op,r1,h})`, 휘날리는 스카프 `PROP.sandscarf(R)` — 판자(Bx)·고리(T)로 천을 만들지 말 것(사용자 12-20 '이상해'). smoke nb309. 사용자가 그림 보고 넣을 새를 고를 예정. 🐦 v31.1 (사용자 12-21) 새 다듬기 방향 = **소품 크게·작은 무늬 빼기·위에서 보이는 실루엣**(제미나이 연구 docs/design/gemini_bird_style_research_20261221.md), 첫 적용 왜가리 `H2`(?h2=0 예전). v31.2 전체 적용은 js/birdfix.js `BFX.D[id]`(p 소품별 배율·acc 섞인 장식 부분 확대·mg 8,000G 피벗·?bfx=0) — 새 소품 크기는 여기서 조절. 덧붙이는 귀여운 소품은 같은 파일 `CUTE.D`(기본 `CUTE.base` 병아리·펭귄·오리, 시험 ?cute=1, 끔 ?cute=0). 🎩 v31.8 대표 소품은 `TOPS.D[id]`(hg 숨길 부품·gs 크기·f 소품 그리기·spin 회전, 끄기 ?top=0): **등·머리에 큰 것 1개, 눕혀서**. 3차: 땅 새 꼬리는 `NB9T`(+TT·TSZX), 소품 움직임은 `m.userData.a9=[[물체,종류]]`→matTick(stm 김·bcn 깜빡·wfi·stp 도장·rot·bub·flp 펄럭, sync3는 fxm||a9일 때 부름).
- 💥 v31.10 이펙트는 `FXB`(끄기 ?fx=0): 밝은 바닥에서 AdditiveBlending은 하얗게 날아가 안 보임 → 새 이펙트도 덮어 그리기+진한 테두리로.
- 🤖 v27.7 GPT 새 시험장 js/gpt/gptbirds.js(`GPTB[id]`, `?gpt=1`일 때만). GPT 코드를 붙일 땐 함수 끝에 `;` 꼭(뒤 IIFE와 붙음). 프롬프트 docs/design/gpt_bird_prompts.md.
- 🐦 v27.8 새 몸통은 `bodyDeform`으로 다듬은 공(`SPB`, 기본·tall만). 몸통 외곽선도 같은 변형을 씀 — 몸 모양을 바꾸면 둘 다 바꿀 것. `?body=0`이면 예전 공.
- 🐥 **v33.0 새 그림은 js/newbirds.js(`NB.D[id]=[몸 설정, 소품 함수]`, birdfix 다음)**: 켜고 끄기 `SV.nb`(일시정지 '새로 그린 새')·`?nb=0/1`, 예전 그림은 `NB.old`(birdfix·TOPS·CUTE 등은 끈 때만 보임). 규칙: 몸을 .62 눕혀 **얼굴이 화면을 봄 · 소품은 얼굴 밖 큰 것 하나 · 굵은 외곽선**. 종류마다 몸·외곽선 2덩이로 합쳐 같이 씀(재질만 따로). 새를 추가하면 `NB.D`에도 넣기(없으면 예전 그림), 상태 색 `userData.nk`, 따로 켜고 끌 부품 `k.sep(이름,…)`. smoke nb. 얼굴에 붙이는 것은 `eyeG`(곡면 방향), 날개 무늬색은 `wt`(안쪽 깃). **그림 평가는 점수 말고 숨김 짝 비교**(좌우 섞고 자리 바꿔 두 번 — 작은 제미나이 점수는 ±1 흔들림).
- 🧬 v33.3 합성 새 js/birdfusion.js(newbirds 다음, 끄기 ?fu=0): 비싼 새는 새 그림 얼굴 + **원본 소품을 떼어 붙임** `org(부모,새,고르기,x,y,z,배율,{…})`. 원본 부품 이름은 propTop·propHat·propRobo 등. 화면을 똑바로 보는 자리는 `SG(h,화면x,화면y,깊이)`(땅 새는 깊이 .05 아래면 땅에 묻힘). 새를 추가하면 `SZ`(원본 크기)도 넣을 것, 얇은 고리는 `NS` 0. **비싼 새를 고칠 땐 원본의 대표 소품을 없애지 말 것(사용자 12-23).** 몸 전체가 원본인 새(찌르봇)는 **원본 비율을 그대로**(머리만 키우면 얼굴·몸통이 가려짐, 사용자 '너무 이상해'), 크게 확대해서도 볼 것. smoke fu.
- 🕊 v33.6 공중 새 7종은 예전 그림을 씀(사용자 12-23): `NB.KO`(js/newbirds.js, 값=앞으로 세우는 각도). 이 새들을 새 그림으로 되돌리지 말 것. 전부 새 그림으로 비교는 ?nb=1. v35.6부터 앵무새·해적갈매기·벌새(땅 새)도(사용자 12-24, 모두 10종). 고개를 드는 예전 새는 `NB.HU`(머리 조각만 목을 축으로 돌림).
- 🌾 v33.5 스테이지 영웅 js/hero.js(shatter·herokit 다음, 끄기 ?hero=0, 고르기 `SV.hrK`): `HRK` 표(허수아비·청소기·풍선), 판 상태 `S.stg.hr`, 1-1 첫 판·모드 판·8인 대전엔 없음. **주역은 타워(영웅 피해 15% 아래)·돈으로 강화 안 팖·길 안 막음.** 가만히 두면 순찰, 보스 예고 칸은 사람이 직접. 하늘 새는 바닥 그림자(newbirds `gsh`)가 있어야 떠 보임. smoke hero.
- 🎳 v33.9 스테이지 장치·보물새 js/stgfun.js(끄기 ?fun=0): 1챕터 건초·2 화약통·3 번개탑·4 거울, 5챕터부터 변형. 영웅 '보내기'·보스 예고 칸이 먼저. smoke fun. ⚠️ `setH(e,…)`는 예전 글을 `e._h`에 기억함 → 같은 창에 innerHTML을 직접 쓰면 `e._h=null` 할 것.
- 🚩 v34.0 영웅 응원 깃발(js/hero.js `HR.fl`·`HR.fR`): 보낸 자리 `h.hx,hy`(칸 `hcx,hcy`) 둘레 타워가 25% 빨리. 순찰·보스 막기(`hrGo(x,y,1)`)·쓰러짐엔 깃발 그대로, 끌어다 놓기 `hrDrag`. smoke hrflag.
- ⚔ v34.0 2인 대전 js/duo.js(끄기 ?duo=0): 8칸 중 0번·4번만 살림 `S.duo`, 수치는 `DUO.bal`(step 동안만 BAL을 바꿔 끼움, 8인에 안 샘), REC=null. 8인 화면 js/vs8.js(끄기 ?vs8=0)는 `VS8.ok()`일 때만(스테이지·2인·시뮬·서버 제외). smoke duo·vs8.
- 🎨 v34.0 화면 색·모서리·글자 크기는 css/unify.css 변수(`--u-*`)만 쓰고 새 색을 만들지 말 것(끄기 ?uni=0, 규칙 docs/design/ui_rules.md). smoke uni.
- 🏠 v34.1 메인 화면 큰 새 자리는 js/lobby2.js가 재서 맞춤(끄기 ?lob=0, 카드 높이를 바꾸면 저절로 따라옴). 싼 새 10종 그림은 js/birdpolish.js(`NB.BP`, 끄기 ?bp2=0)가 NB.D를 덮어씀. smoke lobby·bp2.
- 📈 v34.2 스테이지 난이도는 js/curve.js `CRV.w`(챕터별 새 체력 배율, 처치 보상은 반대로 맞춤, 끄기 ?crv=0) 한곳에서 조절, 다시 재기 tools/sim/crvlab.js. ⚠️ 새의 보호막·회복 같은 고정값은 8인 대전 기준이라 스테이지에선 `crvBird`가 줄여 줌 → 새 고정값 능력을 만들면 스테이지 체력에 맞는지 볼 것. smoke crv.
- 🪟 v34.3 타워 정보 줄(지금→다음)·스테이지 정보 창·웨이브 카드 안내는 js/uipol.js(css/uipol.css, body.uip, 끄기 ?up=0). 새 웨이브 카드를 만들면 `UPL.now`에 '지금→다음'도 넣기. smoke uip.
- 🧺 v34.4 신작 새 3종·타워 2종은 js/new24.js(스테이지·무한만, 끄기 ?n24=0, 8인 시험 ?n24=vs — 알파고가 안 배워서 8인엔 기본 꺼짐). 새는 `N24.CH` 챕터에만, 타워는 홀짝 챕터 `N24.TW`, 숙련도 표엔 없음. smoke n24. 디자인 채점은 docs/design/design_review.md 심사표로(만든 사람이 최종 점수를 매기지 않기).
- 🎯 v34.5 타워 모양·탄·명중·처치·숙련 특기 그림은 js/towerfx.js(`TFX`, 끄기 ?tfx=0, 그림만 바꿈·수치 그대로, 8인 대전에도 보임). 탄·파편은 한 묶음(그리기 1번)이라 새 이펙트도 여기 표 `K[id]`에 넣을 것, 난수는 게임 것 말고 `rnd`. smoke tfx.
- 🎨 v34.6 아이콘은 js/iconart.js(끄기 ?ico=0): `si('키')`가 assets/ui/icons/{big,small}.webp 그림을 씀(28px 이상 큰 판, 작으면 따로 그린 간단판, 얼굴은 속성·조합·카드·주인공만, 못 읽으면 옛 SVG). 원본 tools/icon, 만드는 법 스킬 `jjak-icon`. **사용자 12-24: 받은 그림을 그대로 쓰지 말고 우리만의 특성(우리 새 눈·부리·성격 눈썹)을 살릴 것.** smoke ico.
- 🐤 v34.6 새 54종 그림·표정은 js/birdpolish2.js(`NB.BP3`, 끄기 ?bp3=0), 메인·정찰새 고르기·광장처럼 카메라가 낮은 곳은 앞으로 숙여 얼굴을 보임 → 소품을 바꾸면 smoke low(두 눈이 안 가림)로 확인. **헤어롤 병아리는 사용자가 고른 그림이라 바꾸지 말 것.** smoke bp3·low.
- ✨ v34.6 새 움직임·능력 순간은 js/birdfx.js, 조합 스킬·보스 기술 연출은 js/skillfx.js(둘 다 끄기 ?bfx2=0, 그림만·게임 난수 안 씀). 큰 순간은 네 겹 틀 `X.four`(바닥 문양→감아 도는 궤적→떠오르는 알갱이→솟는 모양, 사용자 참고 그림), 자주 터지는 것은 1~2겹만. smoke bfx2.
- 🦸 v34.6 영웅 단추 하나·필살기 3단계는 js/hero2.js(끄기 ?hr2=0), 소풍 도시락 js/picnic.js(?pic=0). smoke hr2·picnic.
- 🥚 v34.6 2인 대전 황금알 쟁탈 js/duoegg.js(끄기 ?degg=0). 8인 작은 철새 떼 js/flock8.js는 **기본 꺼짐**(?flk=1, 켜려면 알파고 재학습). smoke degg·flk.
- 🏷️ v34.7 js·css 주소엔 버전 꼬리(`?v=`)가 붙음(업데이트 직후 옛 파일과 섞이지 않게): 업데이트 내역에 새 버전을 쓴 뒤 **`python3 tools/ver.py`** 한 번 실행(안 하면 smoke boot FAIL). 1-1엔 건초만, 1-2엔 영웅만(기습은 예전대로), 보물새 1-3부터·도시락 1-4부터 — 새 요소를 1챕터 앞쪽에 더 얹지 말 것.
- 🚩 v35.1 2인 대전 전용 새는 js/early.js(new24 바로 뒤, 끄기 ?early=0, 켜고 끄기는 `duoInc`): `TWN`(지금 쏘는 타워)로 치료비 계산, 온라인 값은 스냅샷 `er`. 2인 초반 균형은 `tools/sim/duoearly.js 판수 난이도 작전A 작전B`로 잼. `#ib`(타워 정보 줄)에 새 칸을 더할 땐 글 칸 안에 넣을 것(높이 66 고정, smoke uip). smoke early.
- 🛒 v35.3 게임 안 상점은 js/shop3.js(끄기 ?sh3=0): **한 줄 7칸, 새는 한 탭에서 스크롤**(사용자 12-24, 두 탭 안은 버림), 보던 자리 기억 `SH3.y`. 칸 이름은 끝말이 자동(겹치면 `SH3.nm`), 카드 글자는 ::after로 그리니 `u`·`s` 글자는 그대로 두기. 길게 누르기 `lpBind`는 손가락이 8px 움직이거나 목록이 내려가면 취소(안 그러면 문지르다 새가 보내짐). smoke shop3.
- 🗼 v35.3 판 위 타워 크기는 game.js `TWS`(1성 .86배, 별마다 +9%, 예전은 ?tws=1): 사용자 12-24 '타워가 커서 맵에 너무 가득 차' → 다시 키우지 말 것. 그림만이고 사거리·길은 그대로.
- 🔎 v35.4 전투 화면 한눈에 js/focus.js·css/focus.css(끄기 ?foc=0): 스테이지 안내는 **한 번에 하나**(카운트다운 > `stgBan` > `toast`, 급한 말은 `quick` 낱말이면 바로), 고른 타워 고리, 추천 타워 이름. 바닥 물 빼기는 ui35.js `U35.flo`(끄기 ?flo=0). 8인 둥근 지도는 다친 사람만 숫자. smoke foc.
- 🗂 v35.5 메뉴 화면(지도·결과·속성 고르기·정찰새·상점·도감·광장·숙련도 배치)은 js/menus.js·css/menus.css(끄기 ?mnu=0): 도감 능력 한 줄은 직접 줄인 표(숫자가 원문에 있는지 smoke menus가 확인) → 새를 추가하면 한 줄도 넣기.
- ⭐ v35.5 1대1 특기 시험판 js/duoms.js(`DMS` 표, **기본 꺼짐 ?dms=1**, AI 대전만): 저장된 숙련도 `SV.ms`는 절대 읽지 않기(둘 다 0에서 시작). 숙련도 상태는 `msSt(p)`로 읽을 것. 시뮬 `tools/sim/duomslab.js`, smoke dms.
- 📖 v35.7 도감은 js/dex.js(끄기 ?dx2=0): 3칸 목록 + 자세히 창, 분류는 표 `CU`(새)·`CT`(타워). 새를 추가하면 저절로 나오지만 분류에 안 걸리면 smoke dex가 FAIL. 타워 상점 칸 색은 속성 뜻(`data-el`), 비싼 정도로 칠하지 말 것.
- 🔧 v36.0 고른 타워의 강화·철거는 js/insp.js(끄기 ?isp=0): 아랫줄 '다음 할 일' 자리에 뜸. **타워를 골라도 게임 판 높이가 바뀌면 안 됨(사용자 12-24)** → 전투 화면에 줄을 새로 끼워 넣지 말고 있던 자리를 바꿔 쓸 것. 타워 설명을 바꾸려면 여전히 uipol.js `UPL.ib`(숨은 #ib를 읽어 말풍선에 씀). smoke isp.
- 💥 v37.0 필살기·조합 스킬의 '큰 순간'은 js/ultfx.js(`UFX`, 끄기 ?ufx=0): 밝은 효과를 더 얹지 말고 **`UFX.dim`으로 바닥만 어둡게 + 새 발밑에**. 독·화상 피해는 `u.hit`(하얀 번쩍)을 켜지 말 것. smoke ufx.
- ❓ v38.0 **시험판(기본 꺼짐, `?try=1` 모두 / `?qt=1`·`?adv=1`·`?swp=1` 하나씩)**: 스테이지 물음표 상자 js/qtile.js(`QT`, 2챕터부터, 첫 톡은 설명만·돈 안 나감, 꽝 금지) · 2인 우세 막대 js/duobar.js(`ADV`, 식은 AI 160판으로 맞춤 `tools/sim/duobar.js`) · 밀어서 상대 판 보기 js/duoswipe.js(`SWP`). 판에 놓는 물건의 재질은 부품마다 하나씩(재질 묶음이면 `rmM`이 멈춤). smoke qt·adv·swp.
- 🥚 v39.1 (사용자 12-25 '수상한 알·무한 모드 제거하고 알 훔치기로') **메인 카드는 스테이지·8인·2인·알 훔치기 4장.** 수상한 알·무한 카드는 `MODES.show`로 숨김(코드·기록은 그대로, 시험 ?egg=1·?inf=1·?nest=1) → 다시 꺼내지 말 것. 1대1 알 훔치기 js/eggwar.js(`EGW`, 카드 #mHst → `openMode(3)`, 전적 `SV.egwR`, 컴퓨터 상대만, 끄기 ?egw=0): 판 둘은 따로 계산하고 그림만 상대 판을 180도 돌려 음수 줄에 붙임. `NEST.two`(1 넓은 판 11×7·2 긴 판 7×11)를 빌리니 **7×16 칸 번호를 박아 쓰는 새 코드는 이 판에서 쉬게 할 것**(`NEST&&NEST.two`). 도둑은 `u.egb`(알 수)·`u.bp`가 도둑 옷이라 원래 새는 `u.bp0`. 알을 든 새는 못 숨음. 앞선 쪽 보너스 금지(눈덩이). 재기 `tools/sim/egwlab.js`+`egwan.py`. 이 판의 안내 말은 모두 머리줄 왼쪽 칸 한 곳에(둥지·가운데 줄·도둑을 안 가리게), 새 안내도 거기로. smoke egw·egwui.
- 🪺 v39.2 (사용자 12-26 '메인 기본') **알 훔치기는 둥지에서 둥지로가 기본**(끄기 `?eg3=0` = v39.1 옛 규칙·긴 판): 새는 내 둥지→상대 둥지→내 둥지 왕복, 길 세 갈래는 보내는 사람이 고름, 판 전체 함께 쓰기. 수치는 js/eggnest.js `EGN` 한곳(load: eggfight·eggidea·eggland·eggline·eggtune·eggnest). 새 체력을 줄일 땐 `EGN.um`(한도 위에 곱함) — `EGT.hp`에 넣으면 원래 한도가 꺼져 오히려 두 배가 됨. 저절로 느는 돈은 쉬움·일반 컴퓨터만 적게(`EGN.imA`), 숙련부터·알파고는 사람과 같음. 새·작전이 세 보이면 **섞기 봇만 보지 말고 진짜 컴퓨터(H·A) 상대로도** 재고 고칠 것(비싼 새는 섞기 봇에 85%, 컴퓨터엔 20~30%), 비율은 두 번 재기. smoke eg3(새 규칙)·egw·egf(옛 규칙).
- 🛤 v39.3 (사용자 12-26 첫 사람 판 '너무 정신없고, 후반에 미로가 다 막혀 한 줄로만 이동') 알 훔치기 세 길은 js/egglane.js(`EGB`, 끄기 ?eln=0): 왼쪽·가운데·오른쪽 띠마다 길 하나는 꼭 남음(`EGB.three`), 갈래 새는 제 띠로만, 바닥 길 색. **이 모드에 말풍선·안내·이펙트를 새로 얹지 말 것**(조용한 화면 `EGB.q`, 끄기 ?eqt=0). 길이 겹치는지는 `tools/sim/eglane.js`로 재기. smoke eg3.
- 🎽 v39.4 (사용자 12-26) 알 훔치기에서 **'화난 새'(뒤진 쪽 새가 알을 더 물고 들이받음)는 뺌 → 다시 넣지 말 것**(`EGN.ang`=0, 시험 ?ang=1). 편 구별은 js/egteam.js(`ETM`, 끄기 ?etm=0): 내 새 초록 동그라미·상대 새 빨간 마름모 발판. 새 그림에 편 색 테두리를 두르지 말 것(지저분해짐). smoke etm.
- 🃏 v39.5 **알 훔치기 새 덱(메인 카드 '덱 짜는', 주소 `?deck=1`)** js/deck.js·css/deck.css(`DK`): 40종에서 14장(200G 이하 4장 필수) + 고른 속성 새 덤, 컴퓨터도 같은 규칙. 거르는 곳은 game.js `dkOK` 하나. **타워 특기는 둘 다 0에서(사용자 12-26 '1') → `SV.ms`를 읽지 말 것**, 카드 뽑기·카드 레벨 금지. 새 하나가 '꼭 넣는 카드'가 되는지는 그 카드만 바꾼 덱끼리 `tools/sim/decklab.js`로 재고 `DK.um`(체력 배율)으로 고칠 것(꿀잡이새 75~80% → .5배). smoke deck.
- 🗺 v39.6 (사용자 12-27 '2줄 늘리고 상점과 맵을 더 크게, 게임 시간은 줄이지 마') 알 훔치기 판은 11×16칸 js/egbig.js(끄기 ?egv=0): **위쪽 이름 줄을 되살리거나 판 위에 새 줄을 넣지 말 것**, 속도 그대로, **한 판 6분·알 36개(v40.0, 사용자 12-28)**. 남은 알=둥지 숫자. **v39.7(사용자 '알을 훔쳐라 저기에 인컴이랑') 내·상대 인컴·시계=맨 위 안내 칸**(안내가 뜨면 한 줄로 줄어 같이 보임), 판 구석엔 아무것도 얹지 말 것. **v39.8(사용자 '2') 이 모드에 '다음 할 일'을 되살리지 말 것**(스테이지·8인·2인엔 있음). #duoV에 붙인 것은 `EGW.off`에서 지우기(2인 대전과 같이 씀). 줄 번호를 박지 말고 `ROWS>>1`로. **안내 말이 인컴·시계를 덮으면 안 됨**(사용자 12-28 '답답해', `.ntc`). 몰아 보낸 새는 js/egflock.js(`ESP`, 끄기 ?esp=0) 둥지 문에서 차례로 나오니, 시험에서 `spawn` 바로 뒤 판에 있길 바라면 `ESP.on=false`. **은신은 새마다 정해진 퍼센트를 지키고 상대 땅 기준으로 잼(사용자 12-28, js/eghide.js `EHD`) → 모두 똑같이 만들지 말 것.** 판의 길·타워·고리 색은 js/egpolish.js(`EPL`, 끄기 ?epl=0). 🏗 타워 값 규칙 시험판 js/twprice.js(`TWP`, **기본 꺼짐 ?twp=1**): 25개 넘으면 하나에 20%, 값은 `tcost(p,b)`로만 읽을 것(b.c 금지). smoke egv·egh·epl·twp.
- 🌳 v40.5 (사용자 12-29 '새는 둥지가 자동으로, 해금하는 테크 트리') 알 훔치기 둥지 나무 js/nesttree.js(`NST`, 메인 카드 '테크트리', 주소 ?nest3=1): 물량·정예·파수꾼(타워 힘)·돈(월세·닭장·까마귀) 4갈래×5단계, 켜면 새 직접 보내기는 쉼. 둥지마다 누르는 기술·과부하는 넣지 말 것. 나오는 초(`sec`)는 1초만 바꿔도 승률이 크게 뒤집힘 → 고치면 `tools/sim/nestlab.js`로 두 번 재기. smoke nst.
- 🥚 v40.6 (사용자 12-29 '메인에 2개 항목으로', '난이도 선택 후 시작을 눌러야 시작') **메인 카드는 스테이지·8인·2인·덱 짜는 알 훔치기·테크트리 알 훔치기 5장**, 예전 알 훔치기 카드는 숨김(?egg0=1). 규칙 켜고 끄기는 js/eggpick.js `EGK.set`에서만(DK.on·NST.on·DMS.on을 다른 데서 바꾸지 말 것), 전적 `SV.egwRd`·`egwRn`. **난이도를 누르면 바로 시작되게 되돌리지 말 것**(모든 대전 창). smoke pick.
- 🎭 v28.7 얼굴 표 `FACE`는 꺼져 있음(`FACE_ON=false`) → 새 얼굴 부품은 `FACE2[id]`에 넣을 것(sw 흰자·dc 다크서클·pp 졸린 눈동자·lid 'brow'·bl:'none' 볼터치 끔). 그림으로 꼭 전후 비교(v28.2 때 안 붙었는데 붙었다고 잘못 말함).
- 🏁 v29.2 스테이지 결과창은 `stgResUI`(#end.stgr): 큰 것만 보이고 상세는 #eInfo로 펼침. 결과창에 새 줄을 넣을 땐 펼침(#eres)에 넣거나 `.stgr` 규칙에 맞출 것(남색 #1D1B2C·검은 3px 테두리·아래 그림자 버튼, 안내 문구 대신 연출).
- 🦸 영웅 아이디어 모음 docs/hero_ideas.md(적용 결정 전, 사용자 "최대한 모아서 최종 판단").
- 🔭 v26.0 (사용자 12-14) **스테이지와 8인 대전을 확실히 나눠서 업데이트.** 새는 유닛으로만 쓰고, 예전 '영웅'(SV.hero·heroMesh·heroBoard·BOSSH)은 **8인 대전 정찰새**로 이름만 바꿈(코드 키는 hero 그대로). 정찰 온 새는 `heroBoard`에서 그 판 출구 줄에 번호 순서(`visitorsOf` 정렬, 최대 7)로 서고, `S.stg`면 안 보임. **진짜 영웅은 새와 따로 새로 만들 예정**(설계 전, 사용자와 정하기).
- ⚠️ 큰 코드 덩어리를 지운 뒤엔 도감 그림을 지우기 전 버전과 비교할 것(v22.2 종족 삭제 때 바로 뒤의 `A.towerMesh`·찌르봇 로봇 옷까지 지워져 타워·새가 옛 모양으로 돌아감 → v22.4 복구). 비교는 `dxThumbs()`의 DXC 그림 문자열 비교.
- 🧹 종족 모드는 v22.2(12-07)에 완전 삭제(사용자 요청). 되살릴 땐 커밋 `5c25f88`(삭제 직전). `tcost/ucost/refR/mkR`는 이름만 남은 단순 함수.

## 테스트 방법
- 로컬: `python3 -m http.server 8123`(또는 `npx serve .`). 온라인 테스트는 `?net=local` 창 여러 개.
- Playwright: 크로미움 내장. **서비스워커가 three CDN을 직접 받으므로 `serviceWorkers:'block'`** 필요. 3D 렌더는 `--use-gl=swiftshader`. 이 컨테이너엔 한글 시스템 글꼴이 없어 PIL로 한글을 그리면 깨짐 → 브라우저(Noto Sans KR)로 렌더.
- 시뮬(3D 없이): `tools/sim/report.js 판수 out.json "M,H,X,Z,A"` → `report_an.py`(속성·새·타워·성향 등수), 성향 진화 `tools/sim/evolve.js`(ARCH·HUM·SEEDN 등 환경변수, 자세한 건 docs/alphago_training.md), 사람 기록 대결 `tools/sim/human/vs7.js`. 수치 후보 비교·채택 `tools/sim/ratchet.js 설정.json`(오차를 넘게 좋아질 때만 채택, 장부로 이어 돌리기), 전봇대 격자 `tools/sim/pylab.js`. 타워 9개 4성 비교 `tools/sim/towerlab.js 새 마리수`. 표본 오차가 크니 한 번 결과로 판단하지 말 것.
- 도감 캡처 다시 뽑기 `tools/codex/cap.js`.

## 🌐 온라인 대전 요약 (js/net.js)
- 방장 기기만 `step()`, 손님은 명령(`NET.cmd`)만 보내고 0.1초 스냅샷을 그림. 손님 화면에선 자기가 0번(번호 회전 `(i-k+8)%8`).
- 행동 함수는 플레이어 번호를 받음: `actSend/actBuild/actUpg/actDem/actTech/actSkill(pid,…)`, UI 함수는 손님이면 `NET.cmd`. 안내는 `say(pid,msg)`.
- 손님이 나가면 AI가 대신, 재연결 토큰 있음. 방장 앱이 백그라운드로 가면 게임 멈춤.
- 🖥 v31.5 게임 서버 server/server.js(jsdom에서 js/*.js를 그대로 돌림 → game.js 전역을 바꾸면 서버도 같이 바뀜, `window.__G`로 S·over·NET 접근). net.js `NET_SRV`(배포 주소, 비면 PeerJS)·`?srv=`. 서버 방은 `st.srvH`(서버 쪽)·`st.srv`(손님 쪽), 0번 자리도 손님, 방장 `st.lead`. say(0)는 서버면 tell. 설명·배포 docs/server.md·render.yaml. **v31.7(12-22 회의): main에선 서버 꺼 둠 `NET_SRV=''`, 폰 2대 5판 시험 뒤 켜기.** 서버 실패면 PeerJS로 자동 전환.

## 📝 미뤄 둔 일 (자세한 내용은 docs/history.md 검색)
- 1200G 지상 새: 후보는 `docs/bird_ideas.md`(팀 회의 10종 + 예전 안). 폭주 로드러너는 디자인 시안까지(게임 미반영). **사용자 결정(11-20): 나중에 인스타 릴스로 시청자에게 새 아이디어를 받아 보기**(릴스 대본·투표 문구는 그때 준비).
- 새 알파고 10종을 aiLearn 선생님으로 배정(teach 검증) · AI끼리 게임 시간이 길어짐(후반 마무리 조정) · 사람 기록 약 20판 모이면 학습/검증 나눠 재시험(stgUp 등).
- 중반 긴장감 아이디어(v18.5 회의, 사용자 '나중에 한 번 더 고민'): ① 철새 대이동 예고 이벤트(6분쯤, 8명 모두 같은 무리) ③ Lv4 업그레이드 비용 소폭 상향(upg .2→.25). ②후반 탈출 피해 증가는 미정.
- **보류(사용자 12-04): 전봇대 가격 인상** — 이어진 전봇대 k개일 때 짓기·업그레이드 가격 ×(1+0.05×(k-1)) 안(9개 4성 7,254G→8.7~10k G, 짓자마자 올리면 싸지는 순서 효과). 폭 +5%/+10%, 짓기·업글 둘 다 or 업글만, 알파고 pickTower 영향 재검증이 남음. 표는 docs/history.md 12-04 줄.
- 너프 후보: 알파 칠면조 철거, 해적갈매기 쏠림. 조정 후보: 악어새(돈 많이 쓰고 효율 낮음), 커피 올빼미 약함, 업그레이드 효율.
- 이름 정리(사용자 11-25 '나중에'): 독 속성의 옛 이름 '어둠'이 남은 곳을 '독'으로 — 알파고 이름 '배치왕(화염+어둠)', docs(alphago_training 등) 표기. 코드 키 `dark`는 그대로.
- v23 타워 뒤 할 일: 알파고·어려움 AI 재학습(새 타워 7종은 m_t4 평균값만) · 🎮 오락실 레이저·특수 타워(압정 공장 등) 보류 · 새 속성: 사용자 '서포터 속성(혼자 약·조합 강) 3개' 원함 → 회의 추천 💧물+🎯표적(치명타형)+🧲자석(대안 ⚗️촉매), 서포터 첫 속성 붕괴 걱정(3명) → 첫 칸 허용 여부·1개 제한 사용자 확정 대기(docs/meetings/2026-12-07-서포터속성회의.md). 회의록 docs/meetings/2026-12-07-타워라인업회의.md.
- 벽 업그레이드·조합 벽 아이디어(사용자 '더 고민') · 새 재질 후보 10종(사용자 허락 후) · 수익 구조 3단계(보상형 광고 1개 → 깃털 판매, 페이투윈·뽑기 안 함).
- 출시: (12-02 assetlinks 지문 추가 완료) Tripo 무료 생성 모델은 쓰지 않음(권리 문제), Rodin은 OK. Polyfork(polyfork.dev) 무료 GLB는 OK(CC BY 4.0, 크레딧 assets/models/polyfork/CREDITS.md에 꼭 추가, .mjs·HD판은 쓰지 않기, 12-21 조건 확인).
