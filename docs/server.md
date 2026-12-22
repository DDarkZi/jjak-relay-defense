# 🖥 게임 서버 (v31.5)

## 무엇이 달라지나
- **지금(서버 없음):** 방장 폰이 게임을 계산해요. 방장이 앱을 내리면 모두의 게임이 멈춰요. 연결도 폰끼리 직접 해서(PeerJS) 와이파이에 따라 안 붙을 때가 있어요.
- **서버가 생기면:** 서버가 방장 노릇을 하고 모든 사람이 손님으로 붙어요.
  - 누가 나가도 게임이 계속돼요. 나간 자리는 AI가 대신해요.
  - **빠른 대전:** 빈 방에 자동으로 들어가고, 30초 뒤(또는 8명이 차면) 시작해요.
  - **랭킹:** 판이 끝나면 사람 자리 등수로 점수를 줘요. 1~8등 = 30·20·14·9·5·2·0·0점.
- 서버 주소가 비어 있으면(`NET_SRV=''`) 예전 방식(PeerJS) 그대로예요. 빠른 대전·랭킹 버튼은 숨겨져요.

## 구조 (개발자용)
- `server/server.js`: Node + `ws` + `jsdom`. 방마다 게임 코드(js/*.js)를 가짜 브라우저에서 그대로 돌려요. 3D는 빈 껍데기(Proxy)로 대신해요.
  - `NET.srvHost(code,tr,opts)`가 방장 로직(hMsg·hStart·snap)을 다시 써요.
  - 게임 시계는 0.05초마다 `NET.srvTick`이 돌려요.
  - 한 방에 메모리 약 45MB, CPU는 실시간 한 판에 약 2%예요(10분 판을 14초에 계산).
- `js/net.js`:
  - `SRV`가 있으면 `wsT`(WebSocket)로 붙어요. 순서는 주소 `?srv=wss://…`(시험) > 저장된 `jjj_srv` > `NET_SRV`.
  - `?srv=0`이면 예전 방식이에요.
  - 서버 방에선 먼저 들어온 사람이 방장이에요(`st.lead`). 시작(`go`)과 난이도(`diff`)는 방장만 보낼 수 있어요.
- 랭킹 저장:
  - 기본은 `server/data/rank.json`이에요. 무료 서버는 잠들었다 깨면 지워질 수 있어요.
  - 서버 환경변수에 `UPSTASH_REDIS_REST_URL`·`UPSTASH_REDIS_REST_TOKEN`(무료 Upstash Redis)을 넣으면 거기에 저장돼서 안 지워져요.
- 개인정보: 닉네임과 기기 무작위 번호(`jjj_dev`)만 보내요. 이메일·이름은 보내지 않아요.
- 주소:
  - `GET /health` 상태
  - `GET /rank` 랭킹 상위 50
  - `ws /ws?new=1` 새 방 · `?room=코드` 참가 · `?quick=1` 빠른 대전

## 지금 상태 (12-22)
- 켜짐: `https://jjak-server.onrender.com` (Render 무료, Blueprint, **작업 브랜치에서 배포 중** → main에 올린 뒤 Render 설정의 브랜치를 main으로 바꾸기). 12-22 회의로 main에선 `NET_SRV=''`(꺼짐). 시험은 게임 주소 뒤 `?srv=wss://jjak-server.onrender.com`, 끄기 `?srv=0`.

## 켜는 방법 (사용자가 직접, 휴대폰으로도 가능)
1. https://render.com 에 GitHub 계정으로 가입해요. 무료이고 카드가 필요 없어요.
2. **New → Blueprint**를 누르고 이 저장소(jjak-relay-defense)를 고르면, `render.yaml`대로 `jjak-server`가 만들어져요.
3. 몇 분 뒤 서비스 주소가 나와요(예: `https://jjak-server-xxxx.onrender.com`). 그 주소를 Claude에게 알려 주세요. `js/net.js`의 `NET_SRV`에 `wss://…`로 넣어 드려요.
4. (선택) 랭킹이 지워지지 않게 하려면 https://upstash.com 무료 Redis를 만들어요. Render 서비스의 Environment에 URL·TOKEN을 붙여 넣어요. **이 값은 Claude에게 보내지 마세요.**

## 알아 둘 점
- 무료 서버는 15분 동안 아무도 안 쓰면 잠들어요. 깨는 데 30~60초 걸려요. 8인 대전 창을 열면 미리 깨우고, 화면엔 '서버가 깨어나는 중' 안내가 나와요.
- 서버는 `main` 브랜치 코드로 돌아요. 게임(main)과 서버 버전이 다르면 못 들어가요(버전 확인). 그래서 main에 올리면 서버도 자동으로 다시 배포돼요.
- 동시에 열 수 있는 방은 5개(`MAX_ROOMS`)예요. 사람이 많아지면 유료(월 약 7달러)로 올리거나 다른 서버로 옮겨요.
- 시험: `cd server && npm install && npm start` → 게임 주소 뒤 `?srv=ws://localhost:8080`.
