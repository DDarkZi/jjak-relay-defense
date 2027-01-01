/* 🧬 테크트리 알 훔치기 '진화 나무'(사용자 12-29 "타일 빈칸을 클릭하면 방어·둥지·인컴 타워를 선택, 거기서 또 뻗어나가는 형식", "디지몬처럼", "맵을 더 넓게"). 끄기 ?evo=0(= v40.5 갈래 넷 표, js/nesttree.js)
   사용자가 고른 것(12-29): 11×22칸 · 새는 지은 둥지 자리에서 나옴 · 약 50종 · 속성은 나무 안에(속성 고르기·조합 스킬 없음)
   - 빈 칸 → 방어·둥지·인컴. 지은 것 → 다음 진화 2~3개 중 하나(되돌리기 없음, 철거하면 낸 돈의 70%). 새 직접 보내기 없음
   - 방어(k 'd')는 원래 타워를 단계 = 레벨로 씀(st 1~4 → Lv1~4). 값 = 그 타워를 그 레벨까지 키우는 값 − 이미 낸 값(EVT.inv)이라 원래 타워 균형을 그대로 물려받음
   - 둥지(k 'n')·인컴(k 'm')은 내 땅 뒤쪽 back줄에만, 한도 없음. 하나 더 지을 때마다 비싸짐(E.up). 타워처럼 길을 막음
   - 둥지는 s초마다 b 새를 n마리(gap초 간격). 둥지가 있는 띠(왼쪽·가운데·오른쪽)로만 걸어감 → 어디에 짓느냐가 곧 갈 길
   - v42.0(사용자 12-30 "한도는 없어, 방어냐 물량이냐 유저가 선택", "타워 특성·유닛 특성 연구소", "유닛은 연구소에 따라 둥지가 달라지게", "기본 새에 장착 템"): 건물 수 한도 없음(둥지·인컴은 지을수록 값이 더 빨리 오름) ·
     연구소(k 'r')는 타워·유닛 하나씩. 유닛 연구소가 하늘 a·갑옷 h·재주 s면 모든 둥지가 표 ALT의 새로 바뀜(다음에 나오는 새부터) · 장비 GR은 1~2단계 둥지에서 진화 대신 고름(그 새 그대로 3번 키움). 특성 효과는 js/evotrait.js
   - 두 쪽·컴퓨터 같은 규칙. 앞선 쪽·뒤진 쪽 보너스, 뽑기, 누르는 기술 없음
   - 이 파일은 규칙과 컴퓨터(EVT.ai), 화면은 js/evoui.js. 재기 tools/sim/evolab.js. load: nesttree.js 다음, 시뮬(server/server.js)에도. ⚠️ game.js에 전역 EVO(타워 진화 이름)가 이미 있으니 EVT만 쓸 것 */
const EVT={on:!/[?&]evo=0/.test(typeof location!=='undefined'?location.search:''),H:11,back:7,max:{n:999,m:999,r:2},/* n번째 첫 값 = C + a·n + b·n² */step:{n:[50,8],m:[60,25],r:[0,0]},gap:1,LV:[1,2,3,4],/* 단계별로 나오는 초에 곱함(앞 단계는 더 자주: 처음 3분 동안 알이 하나도 안 움직이던 것) */uc:.6,hpL:{a:.12}/* 하늘 새는 연구소 한 단계마다 체력 +12% */,lab:[2,5]/* 둥지 2채나 타워 5개를 지으면 연구소가 열림 */,gp:.6/* 같은 길로 나가는 새 사이 가장 짧은 초 */,ks:[.5,.4,.6,1],/* 처음부터 있는 작은 둥지 자리(둥지에서 몇 줄 앞) */st0:3,/* 연구소마다 나오는 초 배율 */kl:{a:1,h:1,s:1},/* 이 판에서만 체력 배율: 아주 큰 새는 45초에 한 마리도 셌음 → 덜 단단한 대신 자주 */hm:{archaeo:.65,m_tern:.6,m_macaw:.65,starling:.65,m_cassowary:.6,m_kakapo:.8,m_hammer:.8,jay:.65,demcrane:.65,m_pitohui:.6,m_ifrit:.6,pelican:.75,burowl:.7,pcondor:.75},
 /* 단계별 값: 둥지·인컴 */C:{n:[150,350,1000,2500],m:[120,300,900],r:[150,200,700,1600]},
 D:{n:'nk',d:'egg',m:'mr',r:'r0'},
 N:{
  /* ── 둥지 1 → 3 → 6 → 12 ── */
  nk:{k:'n',n:'작은 둥지',x:'키위 한 마리씩',b:'kiwi',c:1,s:7,up:['n1','n2','n3']},
  n1:{k:'n',n:'떼 둥지',x:'싼 새를 여럿',b:'chick',c:2,s:8,up:['n11','n12']},
  n2:{k:'n',n:'훈련 둥지',x:'튼튼한 새 하나',b:'duck',c:1,s:11,up:['n21','n22']},
  n3:{k:'n',n:'수상한 둥지',x:'타워를 방해',b:'parrot',c:1,s:9,up:['n31','n32']},
  n11:{k:'n',n:'바글바글 둥지',x:'쓰러지면 알로 갈라짐',b:'goose',c:2,s:5.9,up:['n111','n112']},
  n12:{k:'n',n:'부지런 둥지',x:'쉬지 않고 빨리',b:'rooster',c:1,s:2.9,up:['n121','n122']},
  n21:{k:'n',n:'버티기 둥지',x:'맷집 좋은 새',b:'dodo',c:1,s:5.6,up:['n211','n212']},
  n22:{k:'n',n:'숨바꼭질 둥지',x:'하늘로 몰래',b:'crow',c:1,s:5.6,up:['n221','n222']},
  n31:{k:'n',n:'훼방꾼 둥지',x:'타워를 쪼아 멈춤',b:'woodpecker',c:1,s:9.4,up:['n311','n312']},
  n32:{k:'n',n:'응원단 둥지',x:'곁의 새를 치료',b:'peacock',c:1,s:18.6,up:['n321','n322']},
  n111:{k:'n',n:'벌떼 궁전',x:'작은 새가 우르르',b:'humbee',c:12,s:5.2},
  n112:{k:'n',n:'닭둘기 광장',x:'하늘을 덮는 떼',b:'pigeon',c:5,s:4.7},
  n121:{k:'n',n:'쉴 틈 없는 둥지',x:'가장 자주 나옴',b:'turkey',c:2,s:1.4},
  n122:{k:'n',n:'퀵배달 본부',x:'가장 빠른 새',b:'comet',c:1,s:11.8},
  n211:{k:'n',n:'악어새 요새',x:'다치면 화나서 돌진',b:'crocbird',c:1,s:6.1},
  n212:{k:'n',n:'타조 발레단',x:'타워를 뛰어넘음',b:'ostrich',c:1,s:6.4},
  n221:{k:'n',n:'투명망토 둥지',x:'더 깊이 숨어 들어감',b:'ghostcrow',c:1,s:14.3},
  n222:{k:'n',n:'독수리 절벽',x:'하늘의 큰 새',b:'eagle',c:1,s:4.0},
  n311:{k:'n',n:'똥폭격 기지',x:'타워가 느려짐',b:'seagull',c:2,s:5.4},
  n312:{k:'n',n:'언박싱 본부',x:'타워 힘을 훔침',b:'jay',c:1,s:34},
  n321:{k:'n',n:'온천 둥지',x:'친구를 많이 치료',b:'crane',c:1,s:22},
  n322:{k:'n',n:'우산 병원',x:'친구에게 보호막',b:'toucan',c:1,s:32},
  /* ── 방어 1 → 3 → 6 → 12: 원래 타워 id 그대로 ── */
  egg:{k:'d',x:'땅·하늘 다 쏨',up:['acorn','air','ice']},
  acorn:{k:'d',x:'땅 새에게 세게',up:['lava','flu']},air:{k:'d',x:'하늘 새에게 세게',up:['static','breeze']},ice:{k:'d',x:'새를 느리게',up:['frost','wind']},
  lava:{k:'d',x:'불: 둘레까지 화상',up:['sun','pyre']},flu:{k:'d',x:'독: 둘레가 계속 아픔',up:['flytrap','acid']},static:{k:'d',x:'번개: 옆 새로 튐',up:['storm','tempest']},breeze:{k:'d',x:'바람: 뒤로 밀기',up:['twister','tornado']},frost:{k:'d',x:'얼음: 가끔 꽁꽁',up:['bliz','aurora']},wind:{k:'d',x:'방울에 가둠',up:['skunk','whiteout']},
  sun:{k:'d',x:'멀리서 한 방'},pyre:{k:'d',x:'화상과 독을 함께'},flytrap:{k:'d',x:'덥석 물고 삼킴'},acid:{k:'d',x:'맞은 새가 더 아픔'},storm:{k:'d',x:'5마리에게 튀고 기절'},tempest:{k:'d',x:'튀면서 밀어냄'},twister:{k:'d',x:'하늘 새 전문'},tornado:{k:'d',x:'회오리가 길을 거슬러'},bliz:{k:'d',x:'둘레가 모두 느려짐'},aurora:{k:'d',x:'튀면서 얼림'},skunk:{k:'d',x:'새가 뒤로 걸음'},whiteout:{k:'d',x:'느리게 하고 밀기'},
  /* ── 인컴 1 → 3 → 3 ── inc = 4초마다 더 받는 돈 · egg = eggT초마다 목돈 · coin = 판에서 새가 쓰러질 때마다 */
  mr:{k:'m',n:'월세 둥지',x:'꾸준히 조금',inc:5,up:['m1','m2','m3']},
  m1:{k:'m',n:'월세 빌딩',x:'꾸준히 많이',inc:21,up:['m11']},m2:{k:'m',n:'닭장',x:'모아서 한 번에',egg:80,up:['m21']},m3:{k:'m',n:'까마귀 둥지',x:'새가 쓰러질 때마다',coin:6,up:['m31']},
  m11:{k:'m',n:'월세 타운',x:'가장 꾸준히',inc:64},m21:{k:'m',n:'황금 닭장',x:'큰 목돈',egg:235},m31:{k:'m',n:'동전 은행',x:'싸울수록 큰돈',coin:16},
  /* ── 연구소 1 → 2 → 6 → 12 ── ul = 둥지 새를 바꿈, tr = 특성(js/evotrait.js) */
  r0:{k:'r',n:'작은 연구소',x:'타워나 새를 연구',up:['rt','ru']},
  rt:{k:'r',n:'타워 연구소',x:'내 타워 모두에게',up:['tb','tg','ts']},ru:{k:'r',n:'유닛 연구소',x:'둥지의 새가 바뀜',up:['ua','uh','us']},
  tb:{k:'r',n:'폭탄 연구소',x:'맞은 곳 둘레도 아픔',up:['tb1','tb2']},tg:{k:'r',n:'끈끈이 연구소',x:'맞은 새가 느려짐',up:['tg1','tg2']},ts:{k:'r',n:'망원경 연구소',x:'더 멀리 쏨',up:['ts1','ts2']},
  ua:{k:'r',n:'하늘 연구소',x:'나는 새, 체력 +24%',ul:'a',up:['ua1','ua2']},uh:{k:'r',n:'갑옷 연구소',x:'튼튼한 땅 새로 바뀜',ul:'h',up:['uh1','uh2']},us:{k:'r',n:'재주 연구소',x:'타워를 방해하는 새',ul:'s',up:['us1','us2']},
  tb1:{k:'r',n:'왕폭탄 공장',x:'폭발이 더 크고 셈'},tb2:{k:'r',n:'불꽃놀이 공장',x:'쓰러진 새가 펑 터짐'},tg1:{k:'r',n:'꽁꽁 공장',x:'많이 맞으면 얼어붙음'},tg2:{k:'r',n:'알 경비 본부',x:'알 문 새에게 1.5배'},ts1:{k:'r',n:'첫 발 사격장',x:'타워마다 첫 발이 2배'},ts2:{k:'r',n:'하늘 감시소',x:'숨은 새 보임·하늘 1.5배'},
  ua1:{k:'r',n:'순풍 비행장',x:'알 물면 1.4배 빨리, 체력 +36%'},ua2:{k:'r',n:'곡예 비행단',x:'네 번째 공격 피함, 체력 +36%'},uh1:{k:'r',n:'냄비 뚜껑 공방',x:'처음 일곱 방을 막음'},uh2:{k:'r',n:'의리 훈련소',x:'쓰러지며 친구 치료'},us1:{k:'r',n:'연막 연구실',x:'쓰러지며 타워를 멈춤'},us2:{k:'r',n:'마술 연구실',x:'알 물면 1초 무적'}},
 /* 유닛 연구소에 따라 바뀌는 둥지: [새, 마릿수, 초] */
 ALT:{
  a:{nk:['pigeon',1,12.0],n1:['crow',2,12.0],n2:['pirate',1,8.0],n3:['magpie',1,11],n11:['swan',2,10.4],n12:['falcon',1,4.5],n21:['albatross',1,11.2],n22:['plague',1,10.7],n31:['voltbat',1,14.8],n32:['seagull',2,9.9],n111:['blizgull',4,6.8],n112:['parrot',5,20.5],n121:['comet',1,3.3],n122:['stormeagle',1,5.8],n211:['eagle',1,3.3],n212:['pelican',1,36],n221:['uswal',1,23.0],n222:['archaeo',1,38],n311:['thunderbird',1,22],n312:['m_tern',1,36],n321:['m_macaw',1,23.0],n322:['phoenix',1,10.3]},
  h:{nk:['duck',1,12.0],n1:['goose',1,8.0],n2:['smpigeon',1,6.0],n3:['heron',1,14.0],n11:['kiwi',5,7.8],n12:['rooster',2,6.0],n21:['flamingo',1,8.3],n22:['owl',1,9.1],n31:['peacock',1,6.4],n32:['penguin',3,7.4],n111:['frostpeng',4,6.1],n112:['dodo',3,8.3],n121:['crocbird',1,6.7],n122:['quail',1,8.0],n211:['sandpip',1,8.1],n212:['burowl',1,5.7],n221:['nightjar',1,17.9],n222:['starling',1,25.2],n311:['m_cassowary',1,20.2],n312:['m_kakapo',1,10.7],n321:['eggchief',1,7.9],n322:['m_hammer',1,6.9]},
  s:{nk:['parrot',1,13.0],n1:['smpigeon',1,10.5],n2:['woodpecker',1,18],n3:['crow',1,9.0],n11:['magpie',2,15.4],n12:['falcon',1,11.1],n21:['heron',1,17],n22:['ghostcrow',1,22],n31:['seagull',1,7.0],n32:['flamingo',1,16.1],n111:['plague',2,20.0],n112:['thunderbird',2,21.6],n121:['voltbat',1,21.9],n122:['plasmabird',1,9.0],n211:['jay',1,30],n212:['demcrane',1,32],n221:['burowl',1,28],n222:['mkf',1,20],n311:['m_pitohui',1,8.7],n312:['pcondor',1,21.1],n321:['auroraowl',1,19.1],n322:['m_ifrit',1,36]}},
 /* 바뀐 새의 카드 한 줄 */BX:{pigeon:'빠른 하늘 새',pirate:'튼튼한 하늘 새',crow:'반쯤 숨어서 감',falcon:'아주 빠른 새',albatross:'빠르고 튼튼함',plague:'깊이 숨어서 감',voltbat:'타워를 마비',magpie:'친구를 빠르게',blizgull:'안 느려지는 짝꿍',swan:'보호막을 두름',comet:'가장 빠른 새',stormeagle:'기절하지 않음',eagle:'하늘의 큰 새',pelican:'쓰러지면 승객이 우르르',uswal:'다치면 돌았다 돌진',archaeo:'쿵 내려앉아 기절',thunderbird:'타워를 마비',pcondor:'센 타워를 끔',auroraowl:'공격을 대신 맞음',toucan:'친구에게 우산',duck:'맷집 좋은 새',goose:'쓰러지면 알로 갈라짐',smpigeon:'공격을 대신 맞음',heron:'쓰러지며 친구 구함',rooster:'빠른 땅 새',flamingo:'타워 힘을 줄임',owl:'큰 보호막',penguin:'안 느려지는 삼형제',frostpeng:'안 느려지는 넷',dodo:'벌떡 일어남',quail:'복사본을 뽑음',sandpip:'한 방에 안 쓰러짐',burowl:'땅굴로 숨음',nightjar:'불을 먹고 회복',starling:'다섯이 합체',demcrane:'타워를 이고 감',eggchief:'걸으며 알을 낳음',parrot:'타워를 삐지게',woodpecker:'타워를 쪼아 멈춤',ghostcrow:'깊이 숨어서 감',seagull:'타워를 느리게',plasmabird:'빠르게 마비',jay:'타워 힘을 훔침',mkf:'공격을 튕겨 냄',kiwi:'작은 새가 우르르',peacock:'곁의 새를 치료',crocbird:'다치면 화나서 돌진',phoenix:'한 번 되살아남',m_tern:'빙글빙글 돌며 돌풍',m_macaw:'타워 힘을 빼는 응원',m_cassowary:'번개 발차기로 멈춤',m_kakapo:'지나간 타워가 느려짐',m_hammer:'친구를 빠르게',m_pitohui:'독침으로 타워 방해',m_ifrit:'타워 사거리를 줄임'},
 /* 기본 새 장비(1~2단계 둥지에서만). hp 체력 · dr 피해 줄임 · sp 빠르기 · eg 한 번에 무는 알 · s 나오는 초 배율, 단계마다. c 값 */
 GR:{c:[350,1000,2500],/* 연구소마다 기본 새의 힘이 달라서 장비 둥지의 초에만 곱함 */lk:{'':.86,a:.41,h:1.4,s:.51},h:{n:'냄비 투구',x:'덜 아파요',hp:[1.25,2,3.2],dr:[.12,.18,.25],s:[1,.95,.9]},k:{n:'로켓 운동화',x:'빨리 뛰어요',hp:[1.25,2.15,3.7],sp:[1.2,1.35,1.5],s:[1,.95,.9]},b:{n:'큰 배낭',x:'알을 더 많이 물어요',hp:[1.3,2.25,3.8],sp:[.95,.92,.9],eg:[2,2,3],s:[1,.95,.9]}},
 eggT:12};
(function(){if(typeof EGN==='undefined'||!EGN.live||typeof NST==='undefined'||typeof EGV==='undefined')return;const E=EVT,N=E.N,O=DUO.opp,foe=i=>i===0?O:0;
 const live=E.live=()=>!!(E.on&&S&&EGN.live()&&S.pl[0].ev),want=()=>E.on&&NST.on&&EGN.on;
 /* 단계·부모 */
 const walk=()=>{for(const r of['nk','egg','mr','r0'])(function w(id,st,pa){const q=N[id];q.id=id;q.st=st;q.pa=pa;q.up=q.up||[];for(const c of q.up)w(c,st+1,id)})(r,1,'')};walk();
 /* 둥지·인컴 건물의 설계도: 상점(T)에는 안 넣음(번호·상점 단추가 안 밀리게) */
 const reg=id=>{const q=N[id];if(q.k==='d'){q.n=TB[id].n;return}q.bp={id:'ev_'+id,ev:id,n:q.n,c:E.C[q.k][q.st-1],d:0,r:0,cd:9,ic:'',col:q.k==='n'?0xd6a45a:q.k==='r'?0x8b5cf6:0xf59e0b,x:q.x,nox:1};TB['ev_'+id]=q.bp};for(const id in N)reg(id);
 /* 나무를 넓힌 뒤(js/evotree2.js) 새로 붙은 것만 등록 */E.reg=()=>{walk();for(const id in N)if(N[id].k!=='d'&&!N[id].bp)reg(id)};
 E.of=t=>t&&t.bp&&!t.gh?t.bp.ev||(N[t.bp.id]?t.bp.id:''):'';
 /* 방어 타워를 그 레벨까지 키우는 데 원래 드는 값 */
 E.inv=id=>{const b=TB[id],L=E.LV[N[id].st-1];let s=b.c;for(let l=1;l<L;l++)s+=b.c*BAL.upk*l*(1+BAL.upg*(l-1));return s};
 E.cnt=(p,k)=>{let n=0;for(const r of p.grid)for(const t of r){const id=E.of(t);if(id&&N[id].k===k)n++}return n};
 E.cost=(p,id)=>{const q=N[id];if(q.z)return E.C.n[4];if(q.k==='d')return q.pa?Math.round((E.inv(id)-E.inv(q.pa))/10)*10:TB[id].c;const n=E.cnt(p,q.k),s=E.step[q.k];/* 인컴은 다섯째부터 진화 값도 조금씩 오름(끝없이 짓기가 정답이 되지 않게) */return Math.round((q.pa?E.C[q.k][q.st-1]*(q.k==='m'?1+.12*Math.max(0,n-4):q.k==='r'&&E.line(id)[1]==='rt'?1.9/* 타워 연구소는 타워 수십 개에 걸려서 더 비쌈 */:q.k==='r'&&q.st>2?E.uc/* 유닛 연구소만 지으면 41%로 손해였음 */:1):E.C[q.k][0]+s[0]*n+s[1]*n*n)/10)*10};
 /* 같은 연구소는 하나씩 */E.lock=(p,id)=>{if(id!=='rt'&&id!=='ru')return'';for(const r of p.grid)for(const t of r){const o=E.of(t);if(o&&N[o].k==='r'&&E.line(o).includes(id))return'이미 있어요'}return''};
 E.mk=(p,id)=>{const q=N[id],b=q.bp||TB[id],t=mkR(b,p);if(q.k==='d'){const L=E.LV[q.st-1];for(let l=1;l<L;l++){t.d=Math.floor(t.d*1.6);t.r+=.25}t.lv=L}else t.lv=Math.min(4,q.st);return t};
 /* 지을 수 없는 까닭(빈 글이면 됨) */
 E.isB=y=>y>=ROWS-1-E.back&&y<ROWS-1;
 E.why=(p,x,y,k)=>{if(k!=='d'){if(!E.isB(y))return'뒤쪽 땅에만';if(E.cnt(p,k)>=E.max[k])return'타워·유닛 하나씩';if(k==='r'&&E.cnt(p,'n')<E.lab[0]&&E.cnt(p,'d')<E.lab[1])return'둥지2·타워5 뒤'}return''};
 E.can=(p,x,y)=>{/* 칸 자체: 길·땅 규칙 */if(!nestBOK(x,y))return'여기엔 못 지어요';if(p.grid[y][x])return'이미 지은 자리예요';const w=EGL.why(p,x,y);if(w)return w;p.grid[y][x]=E.T0||(E.T0=mk(TB.egg));const ok=allOK(p.grid);p.grid[y][x]=null;return ok?'':'여기를 막으면 새가 갈 길이 없어요'};
 E.put=(p,x,y,k)=>{const id=E.D[k],c=E.cost(p,id);if(!p.alive||S.cdn>0||over||p.gold<c||E.why(p,x,y,k)||E.can(p,x,y))return false;const t=E.mk(p,id);p.grid[y][x]=t;p.gold-=c;t.inv=c;t.lu=p.ev.ul;t.popT=S.t;p.ev.sp[k]+=c;E.scan(p);refreshPaths(p);return true};
 E.grow=(p,x,y,id)=>{const t=p.grid[y]&&p.grid[y][x],q=N[id],o=E.of(t);if(!q||!o||q.pa!==o||t.gk||E.lock(p,id)||!p.alive||S.cdn>0||over)return false;const c=E.cost(p,id);if(p.gold<c)return false;const n=E.mk(p,id);n.inv=t.inv+c;n.lu=p.ev.ul;n.dis=t.dis;n.zt=t.zt;n.popT=S.t;n.at=t.at;p.grid[y][x]=n;p.gold-=c;p.ev.sp[q.k]+=c;E.scan(p);return true};
 /* 장비: 단계마다 새 건물로 바꿔 끼워 그림도 다시 그림. 한 번 끼우면 진화는 못 함 */
 E.gcost=t=>E.GR.c[t.gl||0];E.gear=(p,x,y,k)=>{const t=p.grid[y]&&p.grid[y][x],o=E.of(t);if(!o||N[o].k!=='n'||N[o].st>2||t.gk&&t.gk!==k||(t.gl||0)>2||!E.GR[k]||!E.GR[k].hp||!p.alive||S.cdn>0||over)return false;const c=E.gcost(t);if(p.gold<c)return false;p.gold-=c;p.grid[y][x]=Object.assign({},t,{gk:k,gl:(t.gl||0)+1,lv:Math.min(4,N[o].st+(t.gl||0)+1),inv:t.inv+c,popT:S.t});p.ev.sp.n+=c;E.scan(p);return true};
 /* 이 둥지가 지금 내보내는 것: 새·마릿수·초 */
 E.keep=0;/* 1이면 연구소를 지은 뒤 짓거나 자란 둥지부터 새가 바뀜(t.lu, js/evotree2.js) */E.spec=(p,id,t)=>{const q=N[id],ul=E.keep&&t&&t.lu!=null?t.lu:p&&p.ev?p.ev.ul:'',a=ul&&E.ALT[ul][id];const r=a?{b:a[0],c:a[1],s:a[2]*E.ks[q.st-1]*(E.kl[ul]||1)}:{b:q.b,c:q.c,s:E.sec(q)};if(t&&t.gk)r.s*=E.GR[t.gk].s[t.gl-1]*(E.GR.lk[ul]||1);return r};
 /* 보이는 이름·한 줄: 연구소로 새가 바뀌면 그 새 이름으로 */
 E.nm=(p,id,t)=>{const q=N[id];if(q.k!=='n')return q.n;const z=E.spec(p,id,t);return z.b===q.b||typeof SH3==='undefined'?q.n:SH3.w(UB[z.b])+' 둥지'};E.ds=(p,id,t)=>{const q=N[id];if(q.k!=='n')return q.x;const b=E.spec(p,id,t).b;return b===q.b?q.x:E.BX[b]||q.x};
 /* 새·장비가 바뀐 둥지의 설계도(그림이 바뀌게 따로 만들어 기억) */
 const VB={},vb=(q,b,k,l)=>b===q.b&&!k?q.bp:VB[q.id+b+(k||'')+(l||'')]||(VB[q.id+b+(k||'')+(l||'')]=Object.assign({},q.bp,{evb:b,evg:k,evl:l}));
 /* 건물 목록과 인컴 합(짓기·진화·철거 뒤와 0.5초마다) */
 E.sec=q=>q.s*E.ks[q.st-1];
 E.scan=p=>{const L=[],tr=new Set();let inc=0,egg=0,coin=0,ul='',us=0;p.grid.forEach((r,y)=>r.forEach((t,x)=>{if(!t||!t.bp||!t.bp.ev)return;const q=N[t.bp.ev];if(q.k==='n')L.push({t,x,y,q});else if(q.k==='r'){for(const i of E.line(q.id)){tr.add(i);if(N[i].ul){ul=N[i].ul;us=q.st}}}else{inc+=q.inc||0;egg+=q.egg||0;coin+=q.coin||0}}));const e=p.ev;e.L=L;e.ul=ul;e.uh=1+(E.hpL[ul]||0)*(us-1);e.tr=tr;for(const l of L){const b=vb(l.q,E.spec(p,l.q.id,l.t).b,l.t.gk,l.t.gl);if(l.t.bp!==b)l.t=p.grid[l.y][l.x]=Object.assign({},l.t,{bp:b})}if(E.rng)E.rng(p);if(inc!==e.inc){p.income+=inc-e.inc;e.inc=inc}if(egg&&!e.egg)e.et=S.t+E.eggT;e.egg=egg;e.coin=coin};
 /* 둥지에서 새 한 마리: 그 둥지 칸에서 태어나 제 띠로 */
 E.band=ox=>Math.max(0,EGB.b.findIndex(b=>ox>=b[0]&&ox<=b[1]));
 E.birth=(i,x,y,bid,gk,gl)=>{const f=S.pl[foe(i)],[ox,oy]=EGL.mir(x,y),k=E.band(ox),n=f.units.length,e0=typeof ESP!=='undefined'&&ESP.on;if(e0)ESP.on=false;try{spawn(f,E.B&&E.B[bid]||UB[bid],i)}finally{if(e0)ESP.on=true}
  let r=null;for(let j=n;j<f.units.length;j++){const u=f.units[j];u.ln=k;if(u.bp.t==='G'){if(!r){for(const[a,b]of NBR[oy&1]){const X=ox+a,Y=oy+b;if(X<0||X>=COLS||Y<0||Y>=ROWS||!EGB.in(k,X,Y))continue;const t=f.grid[Y][X];if(t&&!t.carrier)continue;const q=EGN.lane(f.grid,X,Y,k,false);if(q&&(!r||q.length<r.length))r=q}}if(!r)continue;/* 둥지 둘레가 다 막혔으면 큰 둥지에서 */u.path=r;u.pi=0;u.lnP=r}u.x=cellX(ox,oy);u.y=cellY(oy);u.evn=1;if(E.wear)E.wear(S.pl[i],u,gk,gl)}};
 E.tick=()=>{for(const i of[0,O]){const p=S.pl[i],e=p.ev;if(S.t>=(e.sc||0)){e.sc=S.t+.5;E.scan(p)}
   for(const{t,x,y,q}of e.L){if(p.grid[y][x]!==t)continue;if(q.gd&&E.gt&&E.gt(p,t,x,y,q))continue;const z=E.spec(p,q.id,t);if(t.at==null)t.at=S.t+Math.min(2,z.s*.4);if(S.t>=t.at){t.at=Math.max(S.t,t.at)+z.s;for(let j=0;j<z.c;j++)e.Q.push([S.t+j*(z.b==='humbee'?.12:E.gap),x,y,z.b,t.gk,t.gl])}}
   if(e.Q.length)e.Q=e.Q.filter(q=>{if(q[0]>S.t)return true;if(E.of(p.grid[q[2]][q[1]])){/* 같은 길에서 새가 한 덩이로 겹치지 않게 조금씩 띄움(2초 넘게는 안 기다림) */const k=E.band(EGL.mir(q[1],q[2])[0]),lb=e.lb||(e.lb=[-9,-9,-9]);if(S.t-lb[k]<E.gp&&S.t-q[0]<2)return true;lb[k]=S.t;E.birth(i,q[1],q[2],q[3],q[4],q[5])}return false});
   if(e.egg&&S.t>=e.et){e.et=S.t+E.eggT;p.gold+=e.egg;e.got+=e.egg;if(!S.sim&&!i&&E.fxG)E.fxG(e.egg)}}};
 {const f=EGV.fit;EGV.fit=function(){EGV.R=want()?E.H:8;return f.apply(this,arguments)}}
 {const f=duoInit;duoInit=function(){const r=f.apply(this,arguments),v=!!(want()&&S.egw&&EGN.live()&&!S.net);EGN.lp=v?0:1;if(v)for(const i of[0,O]){const p=S.pl[i];p.ns=null;p.ev={L:[],Q:[],inc:0,egg:0,coin:0,et:0,got:0,sp:{n:0,d:0,m:0,r:0},ul:'',tr:new Set()};p.tOff=null;p.grid.forEach(r=>r.forEach((t,x)=>{if(t&&t.bp&&!t.gh)r[x]=null}));if(E.st0){const t=E.mk(p,'nk');t.inv=0;p.grid[ROWS-1-E.st0][COLS>>1]=t}}return r}}
 const _s=step;step=function(){if(!live()||over||S.cdn>0||duoHeld())return _s.apply(this,arguments);E.tick();const c=[0,O].map(i=>S.pl[i].ev.coin),W=c[0]||c[1]?[0,O].map(i=>S.pl[i].units.slice()):0,r=_s.apply(this,arguments);
  if(W){let n=0;[0,O].forEach((i,k)=>{const L=new Set(S.pl[i].units);for(const u of W[k])if(u.hp<=0&&!L.has(u)&&!u.cp)n+=1/((u.bp0||u.bp).count||1)});if(n)[0,O].forEach((i,k)=>{const g=c[k]*n;S.pl[i].gold+=g;S.pl[i].ev.got+=g})}return r};
 /* 새 직접 보내기·속성·조합 스킬은 이 규칙에서 쉼 */
 {const a=actSend;actSend=function(){if(live())return;return a.apply(this,arguments)};const b=buyOne;buyOne=function(){return live()?false:b.apply(this,arguments)};const c=buyU;buyU=function(){return live()?false:c.apply(this,arguments)};const d=actTech;actTech=function(){if(live())return;return d.apply(this,arguments)};const e=actSkill;actSkill=function(){if(live())return;return e.apply(this,arguments)}}
 /* ---------- 컴퓨터 ---------- 판마다 작전 P: w 둥지 몫 · e 인컴 채 수 · f 둥지 완성형 둘 · d 타워 완성형 취향. 어려울수록 자주(D.tick) 두고 헛손질(idle)이 적음 */
 E.fin=k=>Object.values(N).filter(q=>q.k===k&&!q.up.length&&!q.z).map(q=>q.id);const pick=L=>L[Math.floor(Math.random()*L.length)];
 E.idle={N:.93,M:.78,H:.2,X:.05,Z:0,A:0};/* 어려움부터: 돈은 그대로, 여섯 번 재서 잘 이기던 작전 가운데서만 고름(12-31, 전엔 어려움이 숙련보다 쉬웠음) */E.best={d:{X:1,Z:1,A:1},f:['n211','n142','n132','n411','n412','n232','n131','n141','n111','n121'],u:['us2','us1','ua2'],t:['tg1','tg2','tb2'],g:['k','h','']};E.planD=()=>{const P=E.plan(),B=E.best;if(!B.d[diff])return P;P.w=.45+Math.random()*.1;P.u=pick(B.u);P.t=pick(B.t);P.g=pick(B.g);P.f=[pick(B.f.filter(i=>!N[i].gd)),pick(B.f)];return P};E.W=.45;E.fl=14;/* 타워를 몇 초에 하나씩 늘리나 */
 const fT=E.fin('r').filter(i=>i[0]==='t'),fU=E.fin('r').filter(i=>i[0]==='u');
 E.plan=()=>{const fN=E.fin('n'),a=pick(fN.filter(i=>!N[i].gd)),b=pick(fN);return{z:E.zp?Math.random()<E.zp:0,w:E.W-.15+Math.random()*.3,e:Math.floor(Math.random()*6),/* 연구소·장비 */u:Math.random()<.75?pick(fU):'',t:Math.random()<.6?pick(fT):'',g:Math.random()<.3?pick(['h','k','b']):'',f:[a,b],m:pick(['m11','m21','m31'])}};
 const line=id=>{const o=[];for(let q=id;q;q=N[q].pa)o.unshift(q);return o};E.line=line;
 /* 상대 새가 지나갈 길 셋(띠마다), 상대 둥지가 많은 띠에 무게 */
 const lanes=p=>{const f=S.pl[foe(p.id)],w=[.5,.5,.5];for(const{x,y,q}of f.ev.L)if(!q.gd||q.z)w[E.band(EGL.mir(x,y)[0])]+=q.st*q.st;const R=Math.random;return[0,1,2].map(k=>({w:w[k],r:EGN.lane(p.grid,NEST.cx,0,k,false)||[]}))};
 const cover=(L,x,y,r)=>{const cx=cellX(x,y),cy=cellY(y);let s=0;for(const l of L){let n=0;for(const c of l.r)if(Math.hypot(cellX(c.x,c.y)-cx,cellY(c.y)-cy)<=r)n++;s+=n*l.w}return s};
 const air=p=>{const f=S.pl[foe(p.id)];let a=.3,g=1;for(const{t,q}of f.ev.L){if(q.gd&&!q.z)continue;const v=q.st*q.st,z=E.spec(f,q.id,t).b;if((E.B&&E.B[z]||UB[z]).t==='A')a+=v;else g+=v}return a/(a+g)};
 /* 바로 옆 칸의 둥지들 */E.near=(p,x,y)=>{const o=[];for(const[a,b]of NBR[y&1]){const X=x+a,Y=y+b,t=p.grid[Y]&&p.grid[Y][X],id=E.of(t);if(id&&N[id].k==='n')o.push({x:X,y:Y,t,id})}return o};
 E.bld=(p,k)=>{/* 둥지·인컴 자리: 뒤쪽 줄에서 길을 덜 바꾸는 칸. 둥지는 타워가 가장 적은 띠에 */if(p.gold<E.cost(p,E.D[k])||E.cnt(p,k)>=E.max[k])return false;const C=[];for(let y=ROWS-1-E.back;y<ROWS-1;y++)for(let x=0;x<COLS;x++)if(!p.grid[y][x])C.push([x,y]);const f=S.pl[foe(p.id)],T=[1,1,1],me=[0,0,0];for(const r of f.grid)r.forEach((t,x)=>{if(t&&t.bp&&!t.gh&&t.d>0)T[E.band(x)]+=t.lv});for(const{x,y}of p.ev.L)me[E.band(EGL.mir(x,y)[0])]++;
  C.sort((a,b)=>v(a)-v(b));function v([x,y]){const b=E.band(EGL.mir(x,y)[0]);return(k==='n'?T[b]*.25+me[b]*2-(p.ev.P&&p.ev.P.z&&E.near(p,x,y).length?5:0):0)+(k!=='n'?(ROWS-1-y)*.6:Math.abs(ROWS-5-y)*.5)+((x*7+y*13)%5)*.3}
  for(const[x,y]of C.slice(0,8))if(!E.can(p,x,y))return E.put(p,x,y,k);return false};
 E.tow=(p,L)=>{if(p.gold<TB.egg.c)return false;const C=[],hm=EGL.hm();for(let y=hm-2;y<ROWS-1;y++)for(let x=0;x<COLS;x++)if(!p.grid[y][x]){let v=cover(L,x,y,2.6)*(1-Math.abs(y-(hm+3))*.03)+Math.random()*3;for(const[a,b]of NBR[y&1]){const t=p.grid[y+b]&&p.grid[y+b][x+a];if(t&&t.d>0)v+=1.2}C.push([v,x,y])}C.sort((a,b)=>b[0]-a[0]);
  /* 앞선 후보 여섯 가운데 상대 길을 가장 늘리는 칸 */let best=null,bv=-1e9,n=0;const f=S.pl[foe(p.id)];for(const[v,x,y]of C){if(n>=5)break;if(E.can(p,x,y))continue;n++;p.grid[y][x]=E.T0;const a=EGL.paths(p.grid);p.grid[y][x]=null;const s=v+(a?a[0]*1.5:0);if(s>bv){bv=s;best=[x,y]}}return best?E.put(p,best[0],best[1],'d'):false};
 E.upg=(p,L,ar)=>{/* 길을 가장 많이 보는 타워부터, 상대 새가 하늘·땅 어느 쪽인지 보고 갈래를 고름 */let b=null,bv=0;p.grid.forEach((r,y)=>r.forEach((t,x)=>{const id=E.of(t);if(!id||N[id].k!=='d')return;for(const c of N[id].up){const q=TB[c],k=E.cost(p,c);const fit=q.t==='A'?ar*1.6:q.t==='G'?(1-ar)*1.25:.9,v=cover(L,x,y,q.r+.25*(N[c].st-1))*fit*(.85+((x*31+y*17+c.length*7+(p.ev.P.s||0))%10)*.05)/Math.pow(k,.55);if(v>bv){bv=v;b=[x,y,c,k]}}}));if(!b)return 0;if(p.gold<b[3])return -1;return E.grow(p,b[0],b[1],b[2])?1:0};
 E.ai=p=>{const e=p.ev,P=e.P||(e.P=E.planD());if(P.s==null)P.s=Math.floor(Math.random()*99);/* 첫 둥지는 쉬움도 바로(가만히 있으면 고장처럼 보임) *//* 쉬는 비율은 주사위 말고 일정한 박자로(01-01): 주사위면 쉬움이 운 나쁘게 3분 넘게 가만히 있는 판이 60판에 한 번 나왔음 */if(e.L.length){e.idc=(e.idc==null?Math.random():e.idc)+1-(E.idle[diff]||0);if(e.idc<1)return;e.idc-=1}E.scan(p);const L=lanes(p),ar=air(p);
  for(let z=0;z<4;z++){let nT=0;for(const r of p.grid)for(const t of r)if(t&&t.bp&&!t.gh&&N[t.bp.id])nT++;const nN=E.cnt(p,'n'),nM=E.cnt(p,'m'),sn=e.sp.n+e.sp.m+e.sp.r,st=e.sp.d;
   if(!nN){if(E.bld(p,'n'))continue;return}if(nT<3){if(E.tow(p,L))continue;return}
   const hot=p.units.filter(u=>u.owner!==p.id&&u.hp>0&&u.y>BH*.55).length>5;
   if(!(hot&&nT<14)&&sn/(sn+st+1)<P.w){
    /* 인컴 먼저(3분 반까지) */if(nM<P.e&&S.t<150&&nN>=1){if(E.bld(p,'m'))continue;return}
    if(P.e&&S.t<230){let q=null;p.grid.forEach((r,y)=>r.forEach((t,x)=>{const id=E.of(t);if(id&&N[id].k==='m'&&N[id].up.length){const c=N[id].up.find(c=>line(P.m).includes(c))||N[id].up[0];if(!q||N[id].st<q[3])q=[x,y,c,N[id].st]}}));if(q&&(q[3]<2||nN>=2)){if(E.grow(p,q[0],q[1],q[2]))continue;if(e.L.some(l=>l.q.st>1))return}}
    /* 연구소: 유닛은 둥지 둘부터, 타워는 타워 여덟부터 */{const lb=E.labAI(p,P,nN,nT);if(lb>0)continue;if(lb<0)return}
    if(E.fuseAI&&P.z){const f=E.fuseAI(p);if(f>0)continue;if(f<0)return}/* 둥지: 정한 완성형 쪽으로 진화, 다 자랐으면 하나 더 */const G=e.L.filter(l=>l.q.up.length).sort((a,b)=>b.q.st-a.q.st),nx=G[0];const wantN=Math.min(E.max.n,1+Math.floor(S.t/45));if(P.g){/* 장비 작전: 기본 새 둥지를 늘리며 장비로 키움 */const H=e.L.filter(l=>l.q.st<=2&&(l.t.gl||0)<3).sort((a,b)=>(b.t.gl||0)-(a.t.gl||0));if(nN<wantN&&H.length<2){if(E.bld(p,'n'))continue;return}if(H[0]){if(E.gear(p,H[0].x,H[0].y,H[0].t.gk||P.g))continue;return}if(E.bld(p,'n'))continue;return}if(nN<wantN&&(nN<2||G.length<2)){if(E.bld(p,'n'))continue;return}
    if(nx){const f=P.f[e.L.indexOf(nx)%2],c=nx.q.up.find(c=>line(f).includes(c))||pick(nx.q.up);if(E.grow(p,nx.x,nx.y,c))continue;return}if(nN<E.max.n&&E.bld(p,'n'))continue}
   const fl=Math.min(30,4+S.t/E.fl);if(nT<fl){if(E.tow(p,L))continue;return}const r=E.upg(p,L,ar);if(r>0)continue;if(r===0&&nT<60&&E.tow(p,L))continue;return}};
 E.labAI=(p,P,nN,nT)=>{for(const[f,ok]of[[P.u,nN>1],[P.t,nT>=8]]){if(!f||!ok)continue;const ln=E.line(f);let cur=null,r0=null;p.grid.forEach((r,y)=>r.forEach((t,x)=>{const o=E.of(t);if(!o||N[o].k!=='r')return;if(o==='r0')r0=[x,y,o];else if(ln.includes(o))cur=[x,y,o]}));const c=cur||r0;if(!c){if(E.cnt(p,'r')>=E.max.r)continue;return E.bld(p,'r')?1:-1}if(c[2]===f)continue;const nx=ln[ln.indexOf(c[2])+1];/* 마무리는 넉넉할 때만 */if(N[nx].st===4&&p.gold<E.cost(p,nx)*1.2)continue;return E.grow(p,c[0],c[1],nx)?1:-1}return 0};
 {const a=aiTick;aiTick=function(p){if(live()&&p.ev){if(p.alive)E.ai(p);return}return a.apply(this,arguments)}}
})();
