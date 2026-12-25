# 리서치팀 — 새 싸움 · 함께 쓰는 땅 · 훔쳐서 되돌아오기

2026-12-25 조사. 코드는 고치지 않았어요.

## 1. 한 줄 결론
**새 규칙은 두세 개만 넣는 게 좋아요.** 먼저 시험할 것은 ① 막판에 알을 물고 뛰는 새 기다려 주기, ② 알 문 새만 붙잡는 '문지기 새' 한 마리예요. 땅 나누기는 가운데 두 줄에서만 작게 해 보고, 떼싸움과 '땅이 돈을 주는 규칙'은 넣지 않는 게 좋아요.

## 2. 추천
| 안건 | 추천 | 까닭 |
|---|---|---|
| 새끼리 싸움 | **고쳐서 넣자** | 모두가 싸우는 대신, 막을 수 있는 수가 정해진 새 한 종류만 |
| 땅 나누기(바둑처럼) | **작게 시험만** | 같은 격자에서 두 사람이 땅을 다투는 타워 대전의 개발 뒷이야기를 못 찾음. 바둑식 집 계산은 초보자가 끝을 알기 어려움 |
| 훔쳐서 되돌아오기 | **지금 틀 유지 + 끝맺음 고치기** | 비슷한 게임들이 가장 자주 고친 곳이 '끝나는 순간'과 '교착' |

## 3. 자료를 어떻게 읽었나 (꼭 봐 주세요)
이 세션은 네트워크가 막혀 위키·개발자 글 대부분을 **직접 열지 못했어요**(위키백과, 팬덤, wiki.gg, 닌텐도, Hive Workshop, gamedeveloper 등). 그래서 표시를 셋으로 나눴어요.
- **[읽음]** 원본 코드나 설정 파일을 직접 열어 확인함(GitHub·GitLab).
- **[발췌]** 검색 도구가 보여 준 그 페이지의 요약·인용만 봄. 원문 앞뒤는 확인 못 함. 숫자는 쓰기 전에 다시 확인하면 좋음.
- **[짐작]** 내 생각. 출처 없음.

---

## 4. 조사 ① 유닛끼리 길에서 싸우는 타워 대전

| 게임 | 규칙 | 우리에게 주는 뜻 |
|---|---|---|
| Kingdom Rush | 병영이 병사 **3명**을 길에 세워 땅 적을 붙잡음. 하늘 적은 못 막음. 모이는 자리는 사람이 정함 [발췌 A1] | 싸움의 일은 '죽이기'보다 **붙잡아서 타워가 때릴 시간 벌기**. 팬 분석도 같은 말을 함 [발췌 A2, 개발자 말 아님] |
| Arknights | 유닛마다 **막는 수**가 있음. 넘치는 적은 그냥 지나감. 방패 역할은 보통 3, 막는 수 0도 있음. 하늘·유령은 못 막음 [발췌 A3] | 숫자 하나로 '몇 마리까지 막나'가 읽힘. 떼에는 뚫림 |
| Legion TD 2 | 타워가 곧 싸우는 병사. 죽어도 **다음 웨이브에 되살아남**, 놓은 뒤엔 못 옮김 [발췌 A4] | 싸움이 주인공이 되면 타워 게임이 '진형 게임'으로 바뀜 [짐작] |
| 〃 | 원거리 병사가 앞으로 뛰어나가거나 근접 병사가 춤추듯 헤매는 문제를 패치로 계속 고침(v2.38, 7.00) [발췌 A5] | **자동 싸움은 표적 규칙을 계속 손봐야 하는 비싼 기능** |
| 〃 | 부드러움을 먼저 해서 유닛이 서로 겹쳐 지나가기도 함 [발췌 A6] | 새끼리 몸으로 길을 막게 하지 않는 편이 안전 |
| Clash Royale | 대부분 가장 가까운 적을 때리고, 몇 종류는 건물만 봄 [발췌 A7]. 개발자 Pavel Volkov: 읽기 쉬움이 넓은 사람에게 통하는 가장 큰 기둥 [발췌 A8] | 새마다 다른 표적 규칙 말고 **한 문장 규칙 하나** |
| Castle Fight | 건물이 병사를 자동으로 내보내 가운데서 싸움. 이용자들이 **교착**이 잦다고 말함 [발췌 A9, 이용자 글] | 힘이 비슷하면 가운데서 멈춤. 떼싸움의 가장 큰 위험 |
| Bloons TD Battles 2 · Kingdom Rush Battles | 서로 따로 된 길을 지키고 보내기만 함 [발췌 A10, A11]. 뒤 게임에는 '대결하는 느낌이 부족하다'는 이용자 평이 있음 [발췌, 한 사람] | 안 싸우면 타워·미로가 주인공으로 남지만 '맞붙는 느낌'은 약해짐. 우리는 '훔치고 쫓기'가 그 자리를 채움 |
| Plants vs. Zombies 대전 | 한 잔디밭 9칸을 식물 6칸·좀비 3칸으로 나눔. 식물은 표적 3개를 부수면, 좀비는 집에 들어가면 승. 서든데스에선 충전이 빨라짐 [발췌 A12] | 한 판을 같이 써도 **내 칸·네 칸을 못 박아** 헷갈림을 없앰 |

**싸움을 넣으면 재밌어지는 것** [짐작, 위 사례를 묶음]
- 맞부딪히는 순간이 생기고, 붙잡힌 적을 타워가 때리는 '합동 작전'이 보임.

**망가지는 것** [짐작]
- 타워 값어치: 싸우는 새가 너무 세면 타워를 안 지어도 됨.
- 미로: 새가 길에서 멈추면 '긴 길'의 값어치가 흔들림.
- 폰 화면: 체력 막대와 싸움 효과가 겹침. 한 인디 자동 전투 제작자는 체력 막대와 피해 숫자가 큰 싸움에선 어수선해져서 켜고 끄는 선택으로 뒀다고 함 [발췌 A13].

**조작 없이 읽히게 하는 법** [짐작]
1. 싸우는 새는 한 종류만, 모습이 확 다르게. 2. 붙으면 둘 다 멈춤(움직임으로 구별). 3. 한 번에 한두 싸움만. 4. 상대를 바꾸지 않고 끝까지 하나만 봄. 5. 결과는 하나(잡힘 또는 놓침).

**싸움팀이 알아 둘 우리 판 사정** (`/home/user/jjak-relay-defense/js/eggwar.js` 읽음)
- 지금은 **내 새와 상대 새가 한 판에 같이 있는 때가 없어요.** 내 판에는 상대 새만, 상대 판에는 내 새만 있어요. 만나는 곳은 가운데 줄뿐이에요. 그래서 싸움을 넣으려면 '내 판에 세우는 새'가 필요해요.
- 가운데 줄에서 부딪히게 하면, 다친 채 겨우 빠져나온 도둑이 막 나온 멀쩡한 새를 만나요. 제미나이가 짚은 문제이고 나도 동의해요. 그래서 이 안은 버렸어요.

---

## 5. 조사 ② 한 판을 함께 쓰며 땅을 다투는 게임

| 게임 | 규칙 | 우리에게 주는 뜻 |
|---|---|---|
| Quoridor(벽 놓기) | 두 사람이면 벽 **10개씩**. 상대 길을 **완전히 막으면 안 됨**(마지막 벽으로 이길 수 있어도 안 됨). 벽을 다 쓰면 달리기 시합이 됨 [발췌 B1] | 가두기 문제의 가장 깔끔한 답: **길 하나 남기기 + 놓는 수 한도** |
| maze-wars(미로 대전, 공개 코드) | 타워를 시험 삼아 놓고 길이 없으면 거절("this position is blocking the path") [읽음 B2] | 우리도 이미 같은 방식(`allOK`). 함께 쓰는 땅이면 **두 사람 길을 모두** 검사해야 함 |
| Line Tower Wars · Wintermaul Wars | 길을 막으면 새가 타워를 부수는 방식도 있음 [발췌 B3, 이용자 글]. 어떤 Wintermaul Wars 판은 괴물이 가운데서 나와 양쪽으로 감. 한쪽 미로를 길게 하면 괴물이 가운데로 돌아 짧은 길로 감 [발췌 B4] | 거절 방식이 폰에서 더 알기 쉬움 [짐작]. 가운데를 같이 쓰면 **길이 갑자기 뒤집히는 일**이 생김 |
| Ataxx · Hexxagon | 한 칸 옆은 복제, 두 칸은 이동. 닿은 상대 말이 모두 내 색이 됨. 둘 곳이 없으면 쉼 [발췌 B5] | 규칙이 두 줄이라 쉬움. 한 수에 여러 칸이 뒤집혀 역전이 큼 [짐작]. 차례제라 실시간엔 바로 못 옮김 |
| Antiyoy(육각 땅따먹기, 공개 코드) | 칸마다 수입 **1**, 병사 유지비 **2·6·18·36**. 땅이 끊기면 가장 큰 조각만 돈을 가져가고 나머지는 **0원**(수도 칸을 뺏기면 모두 0원), 한 칸짜리 조각은 건물이 부서짐. 돈이 0 아래면 그 땅 병사가 **모두 죽음**. 탑은 자기와 옆 6칸을 지킴 [읽음 B6] | 포위가 아주 짜릿하지만 **지는 쪽을 끝장내는 규칙**. 우리에겐 맞지 않음. '옆 6칸을 지킨다'는 영향권 표시는 배울 만함 |
| Territorial.io | 이자가 약 **7%에서 1%로** 줄어듦. 가진 돈 상한은 땅×150 [발췌 B7] | 땅이 돈을 주는 게임은 상한과 줄어드는 이자를 둠 |
| Clash Royale | 강 건너엔 못 놓음. 상대 탑을 부수면 **그 쪽 길에만** 놓을 자리가 넓어짐 [발췌 B8] | 땅은 '내 자리·네 자리 + 조금 넓어짐'만으로 충분 |
| Splatoon | 3분, 많이 칠한 쪽 승. 싸움을 못 해도 칠하면 도움이 된다는 이용자 말 [발췌 B9]. 3편은 시작 자리에 갇히는 일 때문에 내리는 자리를 고르게 하고 잠깐 무적을 줌 [발췌 B10] | **색으로만 보이는 땅**이 가장 쉬움. 지는 쪽의 안전한 자리가 꼭 있어야 함 |
| Polytopia | 상대 땅의 길은 못 씀, 중립 땅의 길은 누구나 씀 [발췌 B11] | 가운데는 중립으로 두는 예 |
| Rampart(1990) | 벽으로 성을 둘러싸야 살아남고, 둘러싼 땅에만 대포를 놓음. 짓기와 쏘기가 번갈아 옴 [발췌 B12] | '둘러싸기'를 쓰려면 짓는 시간이 따로 필요 [짐작]. 우리 4분 실시간엔 무거움 |
| 바둑 | 어떤 땅이 안전한지 알려면 돌의 삶과 죽음을 알아야 하고, 초보자는 **언제 끝났는지** 모르는 일이 많음. 그래서 먼저 '하나 잡으면 이김' 규칙이나 작은 판으로 가르침 [발췌 B13] | '바둑처럼'은 **느낌만** 빌리고 집 세기는 빼기 |

**눈덩이를 막은 방법들**: ① 땅의 이득을 줄어들게(Territorial.io) ② 뺏기지 않는 시작 자리(Splatoon, Clash Royale) ③ 지는 쪽 몫 늘리기(Legion TD 2는 새어 나간 돈을 뒤진 사람에게 더 주도록 바꿈 [발췌 B14]).
**초보자가 얼마나 알아듣나**: 비율이나 실험 숫자는 **못 찾음**.

---

## 6. 조사 ③ 훔쳐서 되돌아오기

### 우리와 가장 닮은 게임
- **Defense Grid: The Awakening** — 적이 전력 코어를 물고 되돌아 나감. 잡으면 코어가 떨어져 **천천히 집으로 되돌아가고**, 가는 길에 다른 적이 다시 주울 수 있음. 하늘 적이 가져간 것은 되찾지 못함 [발췌 C1, 한 안내 글은 다르게 씀].
- **Cursed Treasure** — 도둑이 보석을 들고 길 끝으로 감. 잡으면 떨어진 자리에 남아 다음 도둑이 더 쉽게 가져감. 자료끼리 말이 갈림 [발췌 C2].
- **Pikmin 2 대전** — 상대 구슬을 가져오면 승. 일꾼을 보내면 나르던 쪽이 **싸우느라 물건을 떨어뜨림**. 자기 구슬은 스스로 못 들어서 옮겨진 자리에 남음 [발췌 C3].

두 타워 게임은 모두 혼자 하는 게임이에요. **훔쳐서 돌아오는 1대1 타워 대전의 앞선 예는 못 찾았어요.**

### 긴장감을 만드는 숫자
| 게임 | 떨어진 물건 | 교착 풀기 | 끝맺음 |
|---|---|---|---|
| Xonotic(공개 코드) | **30초** 뒤 돌아감, 우리 편이 닿으면 바로, 집 가까이 떨어지면 바로 [읽음 C4] | 두 깃발이 각각 **60초** 넘게 집 밖이면 나르는 사람 자리를 상대에게 보여 줌 [읽음 C4] | |
| 와우 전쟁노래 협곡(공개 서버 코드, 회사 원본은 아님) | **10초** 뒤 돌아감 [읽음 C5] | 둘 다 들린 지 **10분**이면 나르는 사람이 약해지고 **15분**에 더 약해짐 [읽음 C5]. 요즘 판은 1분부터 받는 피해 +10%씩 최대 +100% [발췌 C6] | 3점 먼저. 시간이 끝나 동점이면 **마지막에 넣은 쪽 승** [읽음 C5] |
| Team Fortress 2 | **60초** [발췌 C7] | | 시간이 다 돼도 물건이 밖에 있으면 **연장** [발췌 C7] |
| Battlefield | | 둘 다 들리면 **180초** 셈, 끝나면 둘 다 제자리 [발췌 C8] | |
| Overwatch | | | 무승부가 많아 서든데스를 넣고 **깃발을 가운데로 가깝게** 옮김 [발췌 C9] |
| Splatoon 레인메이커(물건 나르기) | | 60초 안에 못 나르면 터짐 [발췌 C10, 한 곳만] | 지는 쪽이 막판에 관문을 뚫으면 연장, 나르던 사람이 쓰러지면 끝 [발췌 C10] |
| TF2 수레 밀기 | 30초 안 밀면 뒤로 굴러감 [발췌 C11] | 중간 지점은 되돌아가지 않음 [발췌] | 밀고 있으면 연장(5초, 다시 밀면 새로 셈) [발췌] |
| Brawl Stars 보석 | 쓰러지면 **가진 것 모두** 떨어뜨림 [발췌 C12] | | 10개 모아 **15초** 버티면 승, 10개 아래면 셈이 멈춤 [발췌] |

### 자주 나오는 문제와 해결
1. **둘 다 지키기만 함.** Overwatch 첫 깃발 뺏기는 '둘 다 웅크려 0점'이거나 '한쪽이 쉽게 3점'이라는 평을 받음 [발췌 C13, 기자 평]. 해결: 시간이 갈수록 지키기 어렵게, 막판에 거리를 짧게.
2. **끝이 안 남.** '내 깃발이 집에 있어야 점수' 규칙은 교착을 키움. 한 이용자는 62분짜리 판을 적음 [발췌 C14]. 우리는 이 규칙이 없으니 **앞으로도 넣지 말기**.
3. **훔친 것이 내 점수에도 더해져 두 배로 벌어짐.** maze-wars는 한 마리 새면 상대 목숨 -1, 내 목숨 +1(시작 20) [읽음 B2]. Line Tower Wars를 다시 설계하자는 글은 이것 때문에 끝에 목숨이 몇 사람에게 몰린다고 지적함 [발췌 C15]. 우리는 상대 알만 줄어드니 **지금이 맞음**.
4. **한꺼번에 몰아 보내기.** Bloons TD Battles 2는 '빽빽한 떼 보내기'를 여러 번 약하게 함(80→60마리, 보내는 시간 1→1.2초) [발췌 C16]. Line Tower Wars는 새마다 재고를 둠 [발췌 C17]. Legion TD 2는 보낸 용병이 다음 싸움이 시작할 때 도착해 준비할 틈이 있음 [발췌 C18].

---

## 7. 규칙 원리 9개와 '우리 게임이라면'
모두 기본 꺼짐 스위치로, **한 번에 하나씩** 시험하는 것을 권해요. 숫자는 출발점일 뿐이고 내가 돌려 본 값이 아니에요.

| # | 원리 | 우리 게임이라면 (작은 시험) | 보면 되는 숫자 | 우선 |
|---|---|---|---|---|
| 1 | **나르는 중에는 끝내지 않는다** (TF2, Splatoon) | 지금은 4분이 되면 앞선 쪽이 그 자리에서 이김(`eggwar.js` 50줄, 뛰는 도둑이 있어도 끝남). 4분에 **이미 알을 문** 뒤진 쪽 새가 모두 성공하면 동점이나 역전일 때만, 그 새들이 끝날 때까지 기다림. 상한 15초 | 막판 역전 비율, 늘어난 시간, 15초에 잘린 비율(5% 아래) | **1** |
| 2 | **막는 수가 정해진 붙잡기** (Arknights, Kingdom Rush) | '문지기 새' 한 종류. 내 판에 한 마리만 세움. **알을 문 새만** 1.5초 붙잡고 5초 쉼. 스스로는 못 쓰러뜨림. 하늘 새는 못 막음 | 싼 새 떼 승률이 더 오르지 않는지, 타워 짓는 돈이 줄지 않는지 | **2** |
| 3 | **오래 막히면 둘 다 지키기 어렵게** (와우, Xonotic) | 45초 동안 아무도 못 훔치면 두 쪽 새 이동 +15%, 훔치면 10초 뒤 풀림. **먼저 할 일:** 지금 판에서 45초 빈 시간이 얼마나 잦은지 세기. 드물면 필요 없음 | 가장 긴 빈 시간, 쉬움 난이도 연장 비율 | **3** |
| 4 | **많이 들면 약해진다** (와우, Brawl Stars) | 알 하나마다 이동 -6%, 많아야 -36%. 지금은 많이 물어도 속도가 같음(`EGW.slow` 1) | 역전 횟수가 줄지 않는지 꼭 보기(뒤진 쪽이 더 많이 물어서 손해일 수 있음) | 4 |
| 5 | **몰아 보내기에는 틈이나 한도** (LTW 재고, Legion TD 2 도착 시간) | ㄱ. 싼 새 모두가 함께 쓰는 재고 6마리, 4초에 1마리씩 참. ㄴ. 같은 새를 잇달아 5마리 넘게 보내면 가운데 줄에 1.5초 모였다 나옴(예고) | 모아 보내기 승률 65~69% → 58% 아래 | 5, **사용자 확인 필요** |
| 6 | **길 하나 남기기 + 놓는 수 한도** (Quoridor) | 함께 쓰는 땅은 가운데 두 줄만. 한 사람 2개까지. 두 쪽 길이 모두 남아야 놓임. 놓은 것은 60초 뒤 사라지고 5초 전에 깜빡임 | 먼저 놓은 쪽 승률(52% 아래), 놓기 거절 횟수, 길이 바뀔 때 새가 멈추는 버그 | 6 |
| 7 | **땅은 돈을 주지 않는다** (Antiyoy의 반대) | 가운데 땅은 '길을 조금 바꾸는 자리'로만. 수입·공격력 없음. 뒤쪽 줄과 둥지 둘레는 절대 안 뺏김 | 60·120초에 앞선 쪽 승률이 오르지 않는지 | 6과 함께 |
| 8 | **훔친 것은 한쪽에만 센다** (LTW의 반대) | 지금 그대로. 내 둥지에 알을 더하지 않고, '내 알이 집에 있어야 점수' 규칙도 넣지 않음 | 바꿀 것 없음 | 지키기 |
| 9 | **떨어진 물건도 살아 움직인다** (Defense Grid) | 떨어진 알이 6초 동안 둥지 쪽으로 구름. 누르면 바로 되찾기는 그대로 두고 누르는 넓이를 알의 2.5배로 | 타워를 잘못 누르는 일(사람 시험 필요) | 뒤로 |

**같이 넣지 말 것:** 1번과 4번. 알이 무거워 느려진 새가 결승선 코앞에서 15초에 잘릴 수 있어요.
**5번은 조심:** 재고 규칙(`BAL.skOn`)은 코드에 이미 있어요. 하지만 사용자가 12-07에 '원래대로'라며 껐어요. 시험은 해도 넣기 전에 꼭 물어봐야 해요.

### 팀별로 바로 쓸 것
- **싸움팀:** 2번부터. 비교용으로 '모두 싸우기'도 한 번 돌리면 왜 안 되는지 숫자로 보일 수 있음.
- **땅팀:** 6·7번. 바둑식 집 세기와 가두기는 빼기. 색으로만 보이게.
- **아이디어팀:** 1·3번. 그리고 아래 '9점에 모자란 것'.

---

## 8. 제미나이 의견 (gemini-4-helium 두 번)
첫 번째는 원리 목록을 보이고 반대를 부탁했고, 두 번째는 고친 안을 다시 보였어요. 원문: `/tmp/claude-0/s/796084214122/scratchpad/e2/rsrc_ask/`

| 안 | 첫 점수 → 고친 뒤 | 제미나이가 한 말 | 내 판단 |
|---|---|---|---|
| 1 막판 기다리기 | 8 → 8 | 뒤집을 수 없을 때까지 기다리면 늘어짐. 연장 중 +25% 빠르게 | 앞말은 **동의**해서 반영. 빠르게 하기는 **보류**(규칙 위에 규칙). 먼저 되돌아오는 데 몇 초 걸리는지 재기 |
| 2 문지기 새 | 3 → 8 | 모든 새를 막으면 비싼 새만 손해, 떼엔 무력. 알 문 새만 잡고 5초 쉬게 | **동의**, 반영 |
| 가운데 줄 맞싸움 | 2 (뺌) | 다친 도둑이 멀쩡한 새에게 짐. 싼 새 떼가 가운데를 덮음 | **동의**, 버림 |
| 3 교착 풀기 | 7 → 7 | 30초·+25%로 더 세게 | **보류**. 빈 시간을 먼저 세어야 함 |
| 4 무거운 알 | (새 안) 6 | 뒤진 쪽은 절반만 느려지게 | 한 알 -6%·최대 -36%는 **동의**. 절반은 **반대**: 뒤진 쪽은 이미 알을 더 물어서 도움이 겹침 |
| 5 떼 견제 | (새 안) 4 | 같은 새만 세면 두 종류로 뚫림. 예고는 빼라 | 앞말은 **동의**해 함께 쓰는 재고로 바꿈. 예고 빼기는 **반대**: 첫 번엔 예고가 빠졌다고 지적해 놓고 말이 바뀜 |
| 6 가운데 두 줄 | 6 → 5 | 한 사람 1개, 60초로 | 60초는 **동의**. 개수는 1개와 2개를 둘 다 재기 |
| 7 땅은 돈 안 줌 | 4 | 이득이 없으면 아무도 안 놓음 | **일부 동의**. 길이 실제로 길어지는지 숫자로 확인하고, 안 쓰이면 땅 안을 통째로 버리기 |
| 9 구르는 알 | 5 → 3 | 고를 것이 없는 '설거지'라 되찾기 누르기를 없애라 | **반대**. 없애면 사람이 급히 움직일 일이 거의 사라짐. 다만 누가 맞는지는 사람이 해 봐야 앎 |

**가장 새겨들을 말:** 일곱 개를 다 넣어도 **6점**이라고 했어요. 대부분 망하지 않게 막는 규칙이라서요. 9점에 모자란 것은 **단순함**, 그리고 **상대 미로와 때를 읽고 찔러 뒤집는 맛**이라고 했어요. 점수는 모델 하나의 의견이라 그대로 믿을 숫자는 아니지만, 방향에는 동의해요. 이 조사로 찾은 것은 주로 '안 망가지게 하는 법'이에요.

## 9. 확인 못 한 것 · 못 찾은 것
- 위키·개발자 글 원문은 네트워크에 막혀 못 읽음. **[발췌]** 표시는 모두 원문 확인이 남음. 풀려면 사용자가 세션 네트워크 설정에서 허락해야 함.
- **못 찾음:** 두 사람이 같은 격자에 타워를 섞어 짓는 대전 게임의 개발 뒷이야기, Desktop Tower Defense 대전 규칙, 초보자 이해도 숫자, Kingdom Rush 병영을 만든 까닭(개발자 말), Splatoon이 3분인 까닭(개발자 말).
- Hex Warriors는 육각 판에서 카드로 유닛을 내는 안드로이드 게임이라는 소개 글만 봄 [발췌 D1]. 규칙은 모름.
- 규칙 후보의 숫자는 하나도 돌려 보지 않음. 시험 팀이 재야 함.

## 10. 출처
**직접 읽음**
- B2 maze-wars 코드: https://github.com/xescugc/maze-wars (`utils/graph/graph.go` canAddTower, `store/game.go` stealLive)
- B6 Antiyoy 코드: https://github.com/yiotro/Antiyoy (`GameRules.java`, `RulesetGeneric.java`, `FieldManager.java` splitProvince, `GameController.java` checkForBankrupts, `Hex.java` getDefenseNumber)
- C4 Xonotic: https://gitlab.com/xonotic/xonotic-data.pk3dir/-/raw/master/gametypes-server.cfg · https://gitlab.com/xonotic/xonotic-data.pk3dir/-/raw/master/qcsrc/common/gametypes/gametype/ctf/sv_ctf.qc (교착이 너무 자주 뜬다는 제안: https://gitlab.com/xonotic/xonotic-data.pk3dir/-/merge_requests/736)
- C5 TrinityCore(3.3.5): https://github.com/TrinityCore/TrinityCore/blob/3.3.5/src/server/game/Battlegrounds/Zones/BattlegroundWS.cpp · 같은 폴더 `BattlegroundWS.h`

**검색 발췌만 봄**
- A1 https://kingdomrushtd.fandom.com/wiki/Militia_Barracks · A2 https://forums.ironhidegames.com/viewtopic.php?f=5&t=25908 · A3 https://arknights.wiki.gg/wiki/Attribute/Block
- A4 https://en.namu.wiki/w/Legion%20TD%202 · https://steamcommunity.com/sharedfiles/filedetails/?id=1793195628 · A5 https://beta.legiontd2.com/updates/v238-maccabeus-rework-pathingtargeting/ · https://preview.legiontd2.com/updates/v700-season-7/ · A6 https://legiontd2.wiki.gg/wiki/Pathing_%26_Targeting
- A7 https://royaleguild.com/en/guides/troop-placement-kiting-guide · A8 https://www.pockettactics.com/clash-royale/interview · A9 https://www.hiveworkshop.com/threads/castle-fight-1-30.241772/ · https://www.hiveworkshop.com/threads/castle-fight-de-beta-9-33.346513/
- A10 https://bloons.fandom.com/wiki/Bloons_TD_Battles_2 · A11 https://support.ironhidegames.com/support/solutions/articles/4000223620-kingdom-rush-battles-beginners-guide · 이용자 평 https://apps.apple.com/us/app/kingdom-rush-battles-td-game/id6746510979 · A12 https://strategywiki.org/wiki/Plants_vs._Zombies/Versus_Mode · https://plantsvszombies.wiki.gg/wiki/Versus_Mode · A13 https://psytropolis.itch.io/metabattler/devlog/474438/v027-update-health-bars
- B1 https://en.wikipedia.org/wiki/Quoridor · https://officialgamerules.org/game-rules/quoridor/ · B3 https://www.hiveworkshop.com/threads/td-like-wintermaul-wars-or-line-tower-wars-help.186061/ · B4 https://www.thehelper.net/threads/wintermaul-wars-td-map-problems-help-please.156373/ · B5 https://en.wikipedia.org/wiki/Ataxx · https://playabstractgames.com/en/ataxx/rules/
- B7 https://territorial.io/wiki/gameplay · https://territorial.miraheze.org/wiki/Game_mechanics · B8 https://en.wikipedia.org/wiki/Clash_Royale · B9 https://splatoonwiki.org/wiki/Turf_War · https://www.nintendolife.com/features/why-is-splatoon-so-popular-in-japan · B10 https://splatoonwiki.org/wiki/Spawner_drone · https://splatoon.fandom.com/wiki/Spawner_drone
- B11 https://polytopia.fandom.com/wiki/Roads_(Building) · B12 https://en.wikipedia.org/wiki/Rampart_(video_game) · https://www.arcade-museum.com/Videogame/rampart · B13 https://en.wikipedia.org/wiki/Go_variants · https://note.com/natsuki_kibe/n/ncd5b93c2f69c · B14 https://store.steampowered.com/news/posts/?feed=steam_community_announcements&appids=469600&appgroupname=Legion+TD+2&enddate=1718080863
- C1 https://en.wikipedia.org/wiki/Defense_Grid:_The_Awakening · https://store.steampowered.com/manual/18500 · 다르게 쓴 글 https://steamcommunity.com/sharedfiles/filedetails/?id=218777908 · C2 https://kongregate.fandom.com/wiki/Cursed_Treasure:_Don't_Touch_My_Gems! · https://flashgaming.fandom.com/wiki/Cursed_Treasure · C3 https://www.pikminwiki.com/2-Player_Battle · https://gamefaqs.gamespot.com/gamecube/589374-pikmin-2/faqs/44173
- C6 https://warcraft.wiki.gg/wiki/Warsong_Gulch · C7 https://wiki.teamfortress.com/wiki/Capture_the_Flag · C8 https://battlefield.fandom.com/wiki/Capture_the_Flag · C9 https://www.engadget.com/2018/02/07/overwatch-update-capture-the-flag-map/ · https://www.theroar.com.au/2018/02/10/will-the-new-changes-make-overwatchs-capture-the-flag-mode-fun/ · C10 https://splatoonwiki.org/wiki/Rainmaker · https://game8.co/games/Splatoon-3/archives/388874
- C11 https://developer.valvesoftware.com/wiki/Team_Fortress_2/Creating_a_Payload_Map · https://www.gametruth.com/guides/tf2-payload-cart-speed-overtime-payload-race/ · C12 https://brawlstars.fandom.com/wiki/Gem_Grab · C13 https://kotaku.com/overwatchs-new-ctf-mode-has-too-many-draws-1791586483 · C14 https://forums.bungie.org/halo/archive37.pl?read=1093017 · C15 https://www.hiveworkshop.com/threads/builder-alliances-redesigning-line-tower-wars.270119/
- C16 https://bloons.fandom.com/wiki/Bloons_TD_Battles_2/Balance_changes · C17 https://maps.w3reforged.com/featured-maps/line-tower-wars-reforged · C18 https://legiontd2.wiki.gg/wiki/Mercenary · D1 https://sourceforge.net/app/hex-warriors/android/
