/* 🗺️ v25.0 스테이지 모드(사용자 12-13 "땡땡마법사·탕탕특공대처럼 스테이지형"): 혼자 하는 챕터·스테이지 진행.
   - 다른 7명 판 없음(미니맵·유닛 전송 숨김). 새는 정해진 웨이브로 내 판에 들어오고, 마지막 웨이브를 다 막으면 클리어.
   - 별: 처음 목숨(STG.life)의 80%↑ ⭐⭐⭐ · 40%↑ ⭐⭐ · 그 밖 ⭐. 처음 깨면 깃털, 별을 더 따면 그만큼 더.
   - 저장 SV.stg = {'1-1':3,...}. 한 챕터 5스테이지, 5번째는 보스.
   - game.js 훅: start() 끝의 stgInit() · step() 처음 stgTick() · 승패 판정 stgEnd() · lateMul·처치 보상(체력×kr) · bSc의 b.bs(보스 크기) */
const STG={pend:null,life:60,hk:1.05};/* ⚖️ v25.9 카드로 강해진 만큼(사용자 12-14 '1 2'): 시작 목숨 life(원래 100) · 새 체력 hk배 */
const STG_CH=[
 {n:'풀밭 마을',ic:'ch1',G:['chick','kiwi','s_tit','turkey','rooster','goose','duck'],A:['pigeon','parrot'],th:0,boss:'turkey',bn:'대왕 칠면조',bk:'꼬르륵… 추수감사절은 취소다!',tr:'peck',bt:'길을 막는 둥지를 쪼아 부숴요(빨간 표시). 표시된 둥지 대신 옆에 벽을 하나 더 두면 길이 다시 길어져요',hp0:1,g0:650},
 {n:'바닷가 항구',ic:'ch2',G:['penguin','duck','s_cormorant','woodpecker','flamingo'],A:['seagull','pirate','swan','crow'],th:4,boss:'pelican',bn:'해적선장 펠리컨',bk:'부리 주머니에 보물(과 갈매기)을 가득 담았다!',tr:'drop',bt:'부리 주머니에서 오리 부대를 미로 한가운데(빨간 표시)에 떨어뜨려요. 미로 가운데에도 타워를 둬요. 쓰러지면 새들이 쏟아져요',hp0:.9,g0:800},
 {n:'폭풍 산맥',ic:'ch3',G:['rooster','woodpecker','goose','peacock'],E:'s_lammergeier',A:['s_redstart','crow','falcon','thunderbird','stormeagle'],th:2,boss:'b_stormking',bn:'폭풍왕 콘도르',bk:'번개 왕관이 번쩍! 하늘이 내 편이다!',tr:'jump',bt:'번개처럼 길을 건너뛰어(노란 표시) 앞으로 순간이동해요. 근처 타워도 마비시켜요. 출구 가까이에도 타워를 둬요',hp0:.62,g0:1000},
 {n:'모래 사막',ic:'ch4',G:['roadrunner','turkey','s_sandgrouse','rooster','peacock'],E:'ostrich',A:['parrot','crow','falcon','eagle'],th:1,boss:'b_vulture',bn:'사막 대왕 대머리수리',bk:'선글라스 끼면 모래바람도 끄떡없지!',tr:'dune',bt:'앞길에 모래 언덕(갈색 표시)을 쌓아 길을 바꿔요. 바뀐 길에 타워가 없으면 위험해요. 감속·화상은 안 통해요',hp0:.55,g0:1150},
 {n:'달밤 숲',ic:'ch5',night:1,G:['kiwi','chick','turkey','owl','dodo'],A:['crow','s_nightjar','pigeon','ghostcrow'],th:3,boss:'b_nightowl',bn:'밤의 여왕 수리부엉이',bk:'부엉! 까마귀들아, 숨어서 몰려가라!',tr:'move',bt:'내 벽 하나를 다른 칸으로 옮겨요(보라 표시). 숨는 까마귀도 불러요. 부엉이 CCTV와 여유 벽을 준비해요',hp0:.34,g0:1300},
 {n:'얼음 빙하',ic:'ch6',snow:1,G:['chick','s_bunting','penguin','goose','frostpeng'],A:['seagull','swan','albatross','blizgull'],th:2,boss:'b_gyr',bn:'빙하 제왕 흰매',bk:'얼음 보호막이 있는 한 난 무적이다!',tr:'ice',bt:'타워를 얼려 지나갈 수 있는 얼음 다리로 만들어요(하늘 표시, 9초). 감속은 안 통하고 얼음 보호막은 번개에 2배로 깨져요',hp0:.22,g0:1450},
 /* 🚀 v26.6 챕터 7~12(사용자 12-14 '챕터 계획 좋아', 배경은 사용자가 Gemini로 그림): 하늘섬 → 무지개 → 오로라 → 달 → 은하 → 태양 신전. 새 체력은 챕터마다 약 1.2배(hp0로 맞춤) */
 {n:'구름 위 하늘섬',ic:'ch7',G:['rooster','goose','peacock','dodo','owl'],E:'s_frigate',A:['pigeon','parrot','falcon','eagle'],th:0,boss:'eagle',bn:'제왕독수리 대장',bk:'구름 위는 내 영역이다! 먹구름아, 타워를 덮어라!',tr:'cloud',bt:'먹구름(회색 표시)이 내려앉은 곳의 타워가 4초 동안 멈춰요. 타워를 한곳에 몰지 말고 길을 따라 나눠 둬요',hp0:.143,g0:1600},
 {n:'무지개 바람길',ic:'ch8',G:['flamingo','peacock','crane','woodpecker'],A:['s_quetzal','parrot','blizgull','albatross','thunderbird'],th:4,boss:'albatross',bn:'대왕 알바트로스',bk:'날개 한 번에 난기류! 네 타워는 바람에 날아간다~',tr:'gust',bt:'난기류로 타워 하나를 옆 칸으로 밀어내요(초록 표시). 밀려난 타워도 그대로 쏘지만 길이 바뀌어요. 여유 벽을 준비해요',hp0:.093,g0:1750},
 {n:'오로라 하늘',ic:'ch9',night:1,G:['owl','penguin','frostpeng','crane'],A:['blizgull','ghostcrow','auroraowl','voltbat','s_bop'],th:2,boss:'auroraowl',bn:'오로라 올빼미 여왕',bk:'오로라 커튼 뒤로 사라져 볼까? 호호!',tr:'veil',bt:'오로라 커튼(분홍 표시)으로 5초 동안 투명해져 타워가 못 때려요. 부엉이 CCTV 근처에선 보여요. 보호막은 번개에 2배로 깨져요',hp0:.061,g0:1900},
 {n:'달',ic:'ch10',night:1,G:['s_booby','frostpeng','dodo','starling'],A:['falcon','voltbat','comet','plasmabird'],th:2,boss:'b_astro',bn:'무중력 펭귄 선장',bk:'무중력이면 펭귄도 난다! 제트팩 점화!',tr:'fly',bt:'제트팩으로 벽을 넘어 3~4칸 앞으로 곧장 날아가요(하늘 표시). 출구 가까이에도 타워를 둬요. 넉백·감속은 안 통해요',hp0:.045,g0:2050},
 {n:'별똥별 은하',ic:'ch11',night:1,G:['owl','dodo','crane','eggchief'],E:'s_hornbill',A:['comet','plasmabird','stormeagle','ghostcrow'],th:3,boss:'comet',bn:'별똥별 혜성 매',bk:'소원을 빌어 봐! 별똥별이 네 타워로 떨어질 테니까!',tr:'meteor',bt:'운석(주황 표시)이 비싼 타워 3개에 떨어져 6초 동안 멈춰요. 한 타워에만 돈을 몰지 말고 고르게 키워요',hp0:.04,g0:2200,bhp:1.3},
 {n:'태양 신전',ic:'ch12',G:['s_oyster','flamingo','s_hoatzin','crocbird','eggchief'],A:['comet','phoenix','plasmabird','stormeagle'],th:1,boss:'b_sunking',bn:'태양왕 불사조',bk:'모든 보스의 힘이 내 안에! 쓰러져도 태양은 다시 뜬다!',tr:'sun',bt:'태양 신전의 왕! 먹구름·난기류·오로라·무중력·운석을 돌아가며 써요. 한 번 쓰러지면 체력 절반으로 되살아나요. 화상은 안 통해요',hp0:.04,g0:2400,bhp:2.4},
 /* 🥚 v30.0 챕터 13~15(사용자 12-16 '스테이지 추가', 회의 밸런스 표): 태양왕을 쓰러뜨리자 수상한 알이 시간을 거슬러… 알 공장 → 쥐라기 → 태초의 둥지. 배경 그림은 사용자가 그릴 예정(docs/design/image_prompts_v30.md), 없으면 색 그라데이션 */
 {n:'수상한 알 공장',ic:'ch13',G:['chick','s_tit','hatch_fire','hatch_ice','dodo'],E:'eggchief',A:['hatch_wind','pigeon','parrot','phoenix'],th:0,boss:'eggchief',bn:'알통 대장닭 회장',bk:'이 알들은 전부 내 알 아님! …아마도.',tr:'drop',bt:'미로 한가운데(파란 표시)에 수상한 알 3개를 떨어뜨려요. 알은 금방 부화하니 미로 가운데에도 타워를 둬요',hp0:.024,g0:2550,bhp:1.4},
 {n:'쥐라기 화석 계곡',ic:'ch14',G:['ostrich','s_hoatzin','crocbird','roadrunner','hatch_thunder'],E:'demcrane',A:['falcon','eagle','stormeagle','phoenix'],th:1,boss:'archaeo',bn:'시조새 할아버지',bk:'내가 새들의 원조다! 운석아, 다시 떨어져라!',tr:'meteor',bt:'운석(주황 표시)이 비싼 타워 3개에 떨어져 6초 동안 멈춰요. 타워를 고르게 키우고 출구 가까이에도 둬요',hp0:.016,g0:2700,bhp:1.6},
 {n:'태초의 둥지',ic:'ch15',night:1,G:['hatch_dark','s_oyster','eggchief','dodo','hatch_gold'],E:'ostrich',A:['phoenix','comet','plasmabird','archaeo'],th:3,boss:'hatch_dino',bn:'태초의 티라노 병아리',bk:'삐약…? 아니, 크아앙! 모든 새는 나에게서 시작됐다!',tr:'sun',bt:'진짜 마지막 보스! 먹구름·난기류·오로라·무중력·운석을 돌아가며 써요. 체력이 아주 많으니 끝까지 타워를 키워요',hp0:.0108,g0:2850,bhp:2.6}];
const STG_N=5,STG_T0=170,STG_K=1.13,STG_BOSS=24,STG_BW=.78;/* STG_BW v25.3: 보스 판 일반 웨이브 체력(8판 시험에서 4~7번째 웨이브에서 많이 져서) */
/* 새 1마리 체력 = 목표 × (그 새 체력 / 챕터 지상 새 평균)^0.3 → 튼튼한 새는 조금 더 튼튼, 챕터가 바뀌어도 난이도가 이어짐 */
function stgHP(C,b,t){const L=C.G.map(i=>UB[i].hp),ref=Math.exp(L.reduce((a,v)=>a+Math.log(v),0)/L.length);return Math.round(t*Math.pow(b.hp/ref,.3))}
const stgKey=(c,s,h)=>`${h?'H':''}${c+1}-${s+1}`,stgLb=(c,s,h)=>`${h?'하드 ':''}${c+1}-${s+1}`;/* 저장 키(하드는 H1-1)·화면 이름(하드 1-1, v25.7 이모티콘 뺌). 코드 안 번호는 c·s 0부터 */
/* 🔥 v25.3 하드 모드: 보통 챕터를 다 깨면(SV.stgC[c]) 그 챕터 하드가 열림. 새 체력 STG_HARD배, 첫 클리어·챕터 완주 깃털 2배. 별·도전 기록은 H 키로 따로 */
const STG_HARD=1.5;
/* 🪶 v25.6 깃털 보상(사용자 12-13 '절반으로'): 첫 클리어·보스 첫 클리어·새 별 1개·챕터 완주(하드는 첫 클리어·완주 2배), 도전 과제는 STG_MSG. 다 모으면 약 730개 */
const STG_F={clr:2,boss:6,star:1,ch:10};
/* 🎁 v29.9 별 선물(사용자 12-16 '깨고 나면 끝, 별 3개를 다 모으면 선물'): 챕터 5판에서 별 15개를 다 모으면 한 번 선물 상자(깃털 STG_GF, 하드 2배). 받은 기록 SV.stgG[챕터키] */
const STG_GF=15;function stgChS(c,h){let n=0;const sv=stgSV();for(let i=0;i<STG_N;i++)n+=sv[stgKey(c,i,h)]||0;return n}
function stgSV(){SV.stg=SV.stg||{};return SV.stg}
function stgOpen(c,s,h){if(h)return s>0?!!stgSV()[stgKey(c,s-1,1)]:!!(SV.stgC&&SV.stgC[c]);if(c===0&&s===0)return true;const k=s>0?stgKey(c,s-1):stgKey(c-1,STG_N-1);return !!stgSV()[k]}
/* 웨이브 만들기: 스테이지가 뒤로 갈수록 새 수·체력·섞이는 종류가 늘어남. 그룹 [새 id, 마리, 간격(초), 목표 체력, 속도 배율]
   스테이지 특징(STG_MOD, 챕터 안 순서): 1 기본 · 2 🎯 공중 새 주의 · 3 ⚡ 빠른 새(속도 1.15배, 체력 0.78배) · 4 🐦 떼 공격(작은 새 떼 추가, 체력 0.85배) · 5 👑 보스 */
const STG_MOD=[null,{k:'air',n:'공중 새 주의',i:'air'},{k:'fast',n:'빠른 새',i:'fast'},{k:'swarm',n:'떼 공격',i:'swarm'},{k:'boss',n:'보스',i:'boss'}];
/* 🎯 v25.2 도전 과제: 스테이지마다 1개(골라진 규칙대로), 클리어하면서 해내면 처음 한 번 깃털 +3. 저장 SV.stgM */
const STG_MS=[{k:'perfect',n:'목숨을 하나도 잃지 않기',i:'m_life'},{k:'nowall',n:'벽 둥지 없이 깨기',i:'m_wall'},{k:'tw8',n:'타워 8개 이하로 깨기',i:'m_tow'},{k:'call',n:'웨이브 일찍 부르기 3번 이상',i:'m_call'}],STG_MSG=2;
function stgMsOK(d,st,me){const k=d.ms.k,tw=me.grid.flat().filter(t=>t&&t.bp);return k==='perfect'?me.life>=st.l0:k==='nowall'?!tw.some(t=>t.bp.id==='wall'&&!t.dune):k==='tw8'?tw.filter(t=>t.bp.id!=='wall').length<=8:k==='call'?(st.calls||0)>=3:false}
function stgMsSV(){SV.stgM=SV.stgM||{};return SV.stgM}
function stgMake(c,s,h){h=h?1:0;const C=STG_CH[c],gi=c*STG_N+s,boss=s===STG_N-1,nW=6+s+(boss?1:0),M=STG_MOD[s]||{},hp=STG_T0*Math.pow(STG_K,gi)*(C.hp0||1)*(M.k==='fast'?.78:M.k==='swarm'?.85:1)*(h?STG_HARD:1)*STG.hk,sp=M.k==='fast'?1.15:1,W=[];/* hp = 이 스테이지 새 1마리 목표 체력(종류별 차이는 stgHP에서 줄여서) */
 let seed=gi*977+13;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 for(let w=0;w<nW;w++){const k=w/Math.max(1,nW-1),g=[],tier=Math.min(C.G.length-1,Math.floor(k*(C.G.length-1)+rnd()*1.2+s*.35)),hm=hp*(.65+.75*k)*(boss?STG_BW:1);/* 첫 웨이브는 약하게, 마지막은 1.4배. 보스 판의 일반 웨이브는 STG_BW배(보스 체력은 그대로) */
  const gb=C.G[tier],ng=Math.round(4+w*.9+s*.6+c*.5);g.push([gb,ng,Math.max(.4,.85-.03*w),hm,sp]);
  if((s>=1||c>0)&&(w%2===1||(M.k==='air'&&w>=1))){const ab=C.A[Math.min(C.A.length-1,Math.floor(k*C.A.length*.9+rnd()*.6+(s>=3?.6:0)))];g.push([ab,Math.round(2+w*.5+s*.4),.7,hm,sp])}
  if(C.E&&w>=Math.floor(nW/2)&&w%2===0)g.push([C.E,1+Math.floor(s/2),1.6,hm,sp]);/* 💪 정예 새(타조): 뒤쪽 웨이브에 몇 마리만(떼로 오면 못 막음, v25.3) */
  if((w>=3&&rnd()<.5)||(M.k==='swarm'&&w>=1)){const fb=C.G[Math.max(0,tier-1)];g.push([fb,Math.round(3+w*.8)+(M.k==='swarm'?3:0),.35,hm*(M.k==='swarm'?.5:.7),sp])}/* 빠른 잔챙이 떼 */
  W.push({g})}
 if(boss){const bw=W[nW-1];bw.boss=1;bw.g.unshift(['@boss',1,0,hp*1.4])}
 return {c,s,h,key:stgKey(c,s,h),lb:stgLb(c,s,h),n:`${C.n} ${stgLb(c,s,h)}${boss?' 보스':''}`,W,gold:C.g0+s*40,boss,mod:M.n||'',mi:M.i||'',ms:STG_MS[(c+s*3)%STG_MS.length]}}
/* 보스: 원래 새 디자인 그대로 크게(bs) + 왕관. 체력 = 그 새 기본 체력 × 배율 */
function stgBoss(C,hm){const base=UB[C.boss]||UB.turkey,c=STG_CH.indexOf(C),h=Math.round(hm*STG_BOSS*(base.t==='A'?STG_BWK:1)*(C.bhp||1));/* v26.6 C.bhp: 뒤 챕터 보스 체력 배율 *//* v25.8 날던 보스는 미로를 걸어오며 더 오래 맞으니 체력 STG_BWK배 *//* 보스 체력 = 마지막 웨이브 목표 체력 × STG_BOSS */
 return Object.assign({},base,{n:C.bn,sn:C.bn,boss:1,bs:C.boss==='pelican'?2.1:2.3,hp:h,hp0:h,c:900,dm:30,sp:base.sp*(base.t==='A'?.6:.75),count:1,t:'G',over:0,tr:C.tr,trh:Math.round(stgHP(C,UB.duck,hm/1.4)*.6),carry:C.boss==='pelican'?6:base.carry,smh:base.smn?Math.round(stgHP(C,UB[base.smn],hm/1.4)*.6):0,shield:base.shield?Math.round(h*.25):base.shield})}/* ❄️ 보호막 보스는 체력의 25% 보호막 */
function stgStart(c,s,h){STG.anim=null;STG.pend=stgMake(c,s,h);if($('stgm'))ovl('stgm',0);try{start()}catch(e){console.error(e);STG.pend=null}}
/* start() 끝에서 부름: 스테이지면 판 구성, 아니면 스테이지 표시 지우기 */
/* 🌙 밤 챕터: 장면 조명을 푸르스름하게 낮춤(원래 값 기억했다가 되돌림) */
function stgNight(on){try{if(typeof Sc==='undefined'||!Sc)return;const A=o=>o.isAmbientLight;Sc.children.forEach(o=>{if(!o.isLight)return;const u=o.userData;if(u.l0==null){u.l0=o.intensity;u.c0=o.color.getHex()}o.intensity=on===2?u.l0*(A(o)?1.05:.95):on?u.l0*(A(o)?.8:.92):u.l0;o.color.setHex(on===2?(A(o)?0xe0f2fe:0xdbeafe):on?(A(o)?0x8fa3e0:0xbcd0ff):u.c0)})}catch(e){}}/* on: 1 밤 · 2 눈(차가운 빛) */
function stgInit(){const gm=$('game');try{const k=$('stgK');if(k){k._n=-1;k.innerHTML='';k.style.display='none'}}catch(e){}if(!STG.pend||(S&&S.sim)){if(gm)gm.classList.remove('stgm');if(S)S.stg=null;stgNight(0);return}
 const d=STG.pend;STG.pend=null;STG.cur=d;try{REC=null}catch(e){}/* 스테이지 판은 알파고 학습용 사람 기록에 넣지 않음 */
 S.stg={d,wi:-1,q:[],nt:8,wt:0,kr:.3,done:0,ui:0,calls:0,mk:[],cards:[],bf:{dm:0,da:0,dg:0,db:0,ii:0,fr:0}};try{const ae=$('aug');if(ae){ae.classList.remove('stgdim');if(ae.querySelector('.stgcd'))ae.style.display='none'}}catch(e){}S.pl.forEach((p,i)=>{if(!i){p.gold=d.gold;p.income=36;return}p.alive=false;p.cfg=null;p.units=[];p.dieT=0});S.pl[0].life=STG.life+labV('life');S.pl[0].gold+=labV('gold');S.stg.bf.dm+=labV('atk');S.stg.l0=S.pl[0].life;/* 🔬 v26.3 연구소 */
 S.off=STG_CH[d.c].th||0;stgNight(STG_CH[d.c].night?1:STG_CH[d.c].snow?2:0);/* 바닥 테마 = (보는 판+S.off)%8%5 → 챕터 테마 */S.pl[0].name=`${d.n}`;if(gm)gm.classList.add('stgm');try{$('t1').onclick()}catch(e){}stgUI(1);
 if(d.mode){setTimeout(()=>{try{stT(d.intro)}catch(e){}},400);return}
 setTimeout(()=>{try{stT(`${stgTt(d)}${d.mod&&!d.boss?` · ${si(d.mi)}${d.mod}`:''} · 웨이브 ${d.W.length}개를 막으면 클리어!`)}catch(e){}},400);setTimeout(()=>{try{if(S&&S.stg&&!over&&!S.stg.fst)stT(`${si('goal')} 도전: ${si(d.ms.i)}${d.ms.n}${stgMsSV()[d.key]?' '+si('win'):` (+${STG_MSG}${si('feather')})`}`)}catch(e){}},4200);}
function stgWaveGo(){const st=S.stg,d=st.d;st.wi++;const w=d.W[st.wi];if(!w)return;st.wt=0;st.call=0;const C=STG_CH[d.c];
 w.g.forEach(([id,n,gap,hm,sp],gi)=>{let b=id==='@boss'?stgBoss(C,hm):UB[id];if(!b)return;if(sp&&sp!==1&&id!=='@boss'&&b.sp<2.2)b=Object.assign({},b,{sp:b.sp*sp,hp0:b.hp0??b.hp});/* 원래 빠른 새(송골매 등)는 그대로 */const h=id==='@boss'?b.hp:stgHP(C,b,hm);for(let i=0;i<n;i++)st.q.push({t:st.wt+(gi*1.2)+i*gap,b,h})});
 st.q.sort((a,b)=>a.t-b.t);if(!S.sim){sfx('alarm',{mul:1});if(w.boss){stgBan(`${si('warn')} 보스 등장! ${si('boss')}${C.bn}`,`${C.bk}${C.bt?`<br>${si('tip')} ${C.bt}`:''}`);haptic([120,80,120])}else stgBan(`${si(d.mode==='inf'?'inf':'wave')} 웨이브 ${st.wi+1}${d.mode==='inf'?'':` / ${d.W.length}`}`,stgPeek(w))}}
function stgPeek(w){return w.g.map(([id,n])=>id==='@boss'?si('boss'):`<span class="sbn">${stgBI(id)}×${n}</span>`).join(' ')}
function stgBan(a,b){const e=$('stgB');if(!e)return;e.innerHTML=`<b>${a}</b>${b?`<small>${b}</small>`:''}`;e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
function stgTick(dt){const st=S.stg;if(!st||st.done||S.cdn>0)return;const p=S.pl[0],d=st.d;
 if(st.wi>=0&&st.cw!==st.wi&&!st.q.length&&!p.units.length&&st.wi<d.W.length-1&&!(typeof augOn!=='undefined'&&augOn)){st.cw=st.wi;if(st.bf.ii){const g=Math.min(150,Math.floor(p.gold*st.bf.ii));if(g>0){p.gold+=g;if(!S.sim)stT(`${si('medal')} 이자 +${g}G`)}}stgCardOpen()}/* 🃏 v25.9 웨이브를 다 막으면 카드 */
 if(st.cOpen){if((st.ui-=dt)<=0){st.ui=.25;stgUI();if(!S.sim&&!STG.auto&&!S.pl[0].cfg){const e=$('aug');if(e&&!e._pk&&(e.style.display==='none'||!e.querySelector('.stgcd')))stgCardOpen()}}return}/* 🐛 v27.1 카드 창이 타워 누르기·속성 창 등으로 사라져도 다시 띄움(안 그러면 시간이 멈춘 채 진행 안 됨) */
 if(st.wi<0||(!st.q.length&&st.wi<d.W.length-1)){st.nt-=dt;if(st.wi>=0&&!p.units.length&&st.nt>4)st.nt=4;if(st.nt<=0){if(st.wi>=0){const bn=40+15*st.wi;p.gold+=bn;p.earn=(p.earn||0)+bn;if(!S.sim)stT(`${si('gold')} 웨이브 보너스 +${bn}G`)}stgWaveGo();st.nt=28+st.wi*1.5}}
 st.wt+=dt;while(st.q.length&&st.q[0].t<=st.wt){const e=st.q.shift(),h=e.h;spawn(p,e.b,1,h,{mig:1,mh:h})}
 stgTrick(st,p,dt);
 for(const u of p.units){const b=u.bp;if(!b.boss||!b.smn||u.hp<=0)continue;u.smT=(u.smT??5)-dt;if(u.smT<=0){u.smT=7;const sb=UB[b.smn],h=b.smh||200;for(let i=0;i<2;i++)spawnAt(p,sb,1,h,u.x+(i?.35:-.35),Math.max(.2,u.y-.2),{mig:1,mh:h});if(!S.sim){try{popTxt(u,b.smn==='crow'?'부엉! 부하 소환':'태양의 부하들아!')}catch(e){}if(!st.smw){st.smw=1;stT(b.smn==='crow'?`${si('ch5')} ${b.sn||b.n}가 숨는 ${sb.n} 부하를 불렀어요! 부엉이 CCTV로 찾아요`:`${si('ch12')} ${b.sn||b.n}가 ${sb.n} 부하 2마리를 불렀어요! 부하도 한 번 되살아나요`)}}}}/* 🌙 보스 부하 소환 */
 {const B=p.units.find(u=>u.bp.boss&&u.hp>0);if(B)st.bU=B;else if(st.bU){const k=st.bU.hp<=0,C=STG_CH[d.c];st.bU=null;if(!S.sim){if(k){stgBan(`${si('bdown')} 보스 격파!`,`${si('boss')} ${C.bn}`);try{haptic([60,40,60,40,160])}catch(e){}}else stgBan(`${si('warn')} 보스가 지나갔어요`,'목숨이 크게 줄었어요')}}}/* 🎉 v25.4 보스 격파 배너 */
 if(st.wi>=d.W.length-1&&!st.q.length&&!p.units.length&&p.alive&&!over){st.done=1;stgEnd(true)}
 if((st.ui-=dt)<=0){st.ui=.25;stgUI()}}
/* 웨이브 일찍 부르기: 남은 시간 × 2G 보너스 */
function stgCall(){const st=S&&S.stg;if(!st||st.cOpen||st.q.length||st.wi>=st.d.W.length-1||S.cdn>0)return;const g=Math.max(0,Math.round(st.nt*2));S.pl[0].gold+=g;st.nt=0;st.calls=(st.calls||0)+1;if(g)stT(`${si('call')} 일찍 부르기 +${g}G`);stgUI()}
function stgUI(force){const e=$('stgI');if(!e||!S||!S.stg)return;const st=S.stg,d=st.d,n=d.W.length,wi=Math.max(0,st.wi+1),left=st.q.length+S.pl[0].units.length;
 const canCall=!st.q.length&&st.wi<n-1&&S.cdn<=0;/* 📱 v25.3 버튼을 매초 새로 만들면 폰에서 누름이 씹힘 → 한 번 만들고 글자만 바꿈 */
 if(!e._b){e._b=1;e.innerHTML=`<div class="sk"></div><div class="sw">${si('wave')}<span></span></div><div class="sl">${si('left')}<span></span></div><div class="sn"></div><button id="stgC">${si('call')}<span></span><small></small></button>`;$('stgC').onclick=stgCall}
 const q=e.children,T=(el,t)=>{if(el.textContent!==t)el.textContent=t},sec=Math.ceil(Math.max(0,st.nt));T(q[0],d.lb);T(q[1].lastChild,d.mode==='inf'?`${wi}`:`${Math.min(wi,n)}/${n}`);T(q[2].lastChild,`${left}`);
 const nw=canCall&&d.W[st.wi+1],nk=nw?st.wi+1:-1;if(q[3]._k!==nk){q[3]._k=nk;q[3].innerHTML=nw?`다음 ${stgPeek(nw)}`:''}q[3].style.display=nw?'':'none';/* 👀 v25.4 다음 웨이브 미리보기(v25.7 새 사진) */
 const b=q[4];b.style.display=canCall?'':'none';if(canCall){T(b.children[1],`${sec}s`);T(b.children[2],`+${Math.round(Math.max(0,st.nt)*2)}G`)}
 {let cd=$('stgK');if(!cd){const mn=document.querySelector('#game main');if(mn){cd=document.createElement('div');cd.id='stgK';mn.append(cd)}}{const q=$('stgBB');if(cd)cd.style.visibility=q&&q.offsetParent?'hidden':''}/* 보스 체력 줄이 뜨면 그 자리를 비켜 줌 */const n=st.cards.length;if(cd&&cd._n!==n){cd._n=n;const m={};st.cards.forEach(k=>m[k]=(m[k]||0)+1);cd.innerHTML=Object.entries(m).map(([k,v])=>{const c=STG_CD.find(x=>x.k===k);return`<span style="--c:${STG_CC[c.r]}" title="${c.n}">${si(c.i)}${v>1?`<b>×${v}</b>`:''}</span>`}).join('');cd.style.display=n?'':'none'}}/* 🃏 고른 카드 */
 const bb=$('stgBB');if(bb){const B=S.pl[0].units.find(u=>u.bp.boss&&u.hp>0);if(B){const r=Math.max(0,Math.min(1,B.hp/(B.mh||B.bp.hp)));bb.style.display='block';bb.innerHTML=`<span>${si('boss')}${B.bp.n}</span><i><b style="width:${(r*100).toFixed(1)}%"></b></i><em>${Math.ceil(r*100)}%</em>`}else if(bb.style.display!=='none')bb.style.display='none'}}
function stgStars(life,l0){const r=life/(l0||100);return r>=.8?3:r>=.4?2:1}/* 처음 목숨의 80%↑ 별 3 · 40%↑ 별 2 */
function stgEnd(win){{const k=$('stgK');if(k){k.innerHTML='';k._n=-1}/* 결과 창 위에 카드 표시가 겹치던 것 */}if(over)return;over=true;try{const ae=$('aug');if(ae&&ae.querySelector('.stgcd')){ae.style.display='none';ae.classList.remove('stgdim')}}catch(e){}const st=S.stg,d=st.d,me=S.pl[0];sfx(win?'win':'lose');sfx('bgm_stop');
 const sv=stgSV(),old=sv[d.key]||0,star=win?stgStars(me.life,st.l0):0;let gain=0;
 let rpB=0,dyB=0,chB=0,gfB=0,mok=win&&stgMsOK(d,st,me),msB=0,bh=null;if(win){if(d.boss&&!d.h){const x=BOSSH[d.c];SV.stgB=SV.stgB||{};if(x&&!SV.stgB[x.id]){SV.stgB[x.id]=1;bh=x}}/* 👑 v25.7 보스를 깨면 그 보스가 내 영웅으로 */if(!old)gain+=(d.boss?STG_F.boss:STG_F.clr)*(d.h?2:1);if(mok&&!stgMsSV()[d.key]){SV.stgM[d.key]=1;msB=STG_MSG;gain+=msB}gain+=Math.max(0,star-old)*STG_F.star;if(!old){const nx2=d.s<STG_N-1?[d.c,d.s+1]:d.c<STG_CH.length-1?[d.c+1,0]:null;if(nx2)STG.anim={f:[d.c,d.s],t:nx2,h:d.h?1:0}}if(star>old)sv[d.key]=star;SV.stgC=SV.stgC||{};let all=1;for(let i=0;i<STG_N;i++)if(!sv[stgKey(d.c,i,d.h)])all=0;const ck=d.h?'H'+d.c:d.c;if(all&&!SV.stgC[ck]){SV.stgC[ck]=1;chB=STG_F.ch*(d.h?2:1);gain+=chB}SV.stgG=SV.stgG||{};if(stgChS(d.c,d.h)>=STG_N*3&&!SV.stgG[ck]){SV.stgG[ck]=1;gfB=STG_GF*(d.h?2:1);gain+=gfB}if(old){rpB=1+star+(d.boss?3:0);gain+=rpB}const td=new Date().toDateString();if(SV.labD!==td){SV.labD=td;dyB=LAB_DAY;gain+=dyB}if(labV('fth'))gain=Math.ceil(gain*(1+labV('fth')));SV.coins+=gain;/* 🔬 v26.3 다시 깨기 1+별(+보스 3) · 하루 첫 승리 +20 · 깃털 주머니 */svSave();stgBtn()}/* 🏅 챕터 5스테이지를 다 깨면 한 번 +20 */
 $('eT').innerHTML=win?siStars(star,'sib'):si('dead','sib');$('eH').textContent=win?`${d.lb} 클리어!`:`${d.lb} 실패…`;
 $('eP').textContent=`${d.n} · 웨이브 ${Math.min(st.wi+1,d.W.length)}/${d.W.length} · 남은 목숨 ${me.life} · 처치 ${S.kills} · ${fmt(S.t)}`;
 $('eres').innerHTML=(win?`<p class="m">${si('star')} 목숨 ${Math.ceil(st.l0*.8)} 이상 별 3개 · ${Math.ceil(st.l0*.4)} 이상 별 2개</p>`:'')+(st.cards.length?`<div class="stgec">${st.cards.map(k=>{const c=STG_CD.find(x=>x.k===k);return`<span style="--c:${STG_CC[c.r]}">${si(c.i)}${c.n}</span>`}).join('')}</div>`:'')+`<p class="m">${si('goal')} 도전: ${si(d.ms.i)}${d.ms.n} ${mok?si('win')+' 성공':win?si('fail'):'—'}${msB?` +${msB}${si('feather')}`:''}</p>`;
 $('ew').innerHTML=(win?`<div class="rw stgfw">${si('feather')}<b>+${gain}</b><small>(${old?`다시 깨기 +${rpB}`:'첫 클리어'}${dyB?` · 오늘 첫 승리 +${dyB}`:''}${labV('fth')?` · 주머니 +${Math.round(labV('fth')*100)}%`:''}${chB?` · ${si('medal')} 챕터 ${d.c+1}${d.h?' 하드':''} 완주 +${chB}`:''} · 보유 ${SV.coins})</small></div>`:'')+(win?'':`<p class="stghn">${si('tip')} ${stgHint(d)}</p>`)+(gfB?`<div class="rw stggf"><span class="gbx">${si('gift','sib')}</span><div><b>별 선물!</b><small>챕터 ${d.c+1}${d.h?' 하드':''} 별 ${STG_N*3}개를 다 모았어요 · ${si('feather')} +${gfB}</small></div></div>`:'')+(bh?`<div class="rw stgun">${si('unlock','sib')}<div><b>${bh.n}</b> 해금!<small>4인 대전 정찰새로 쓸 수 있어요</small><button id="stgHB">정찰새로 하기</button></div></div>`:'');
 if(bh){const hb=$('stgHB');if(hb)hb.onclick=()=>{SV.hero.id=bh.id;svSave();try{lobUI()}catch(e){}hb.textContent='내 정찰새가 됐어요!';hb.disabled=true}}
 ['spec','revive'].forEach(i=>{const b=$(i);if(b)b.style.display='none'});
 let nb=$('stgN');if(!nb){nb=document.createElement('button');nb.id='stgN';nb.className=$('again').className;$('again').parentNode.insertBefore(nb,$('again'));nb.onclick=()=>{const x=nb._nx;if(!x)return;/* 🗺️ v26.1 다음 스테이지: 지도에서 정찰새가 폴짝 뛰어간 뒤 정보 창 */const c=STG.cur;STG.anim={f:[c.c,c.s],t:[x[0],x[1]],h:x[2]?1:0,go:1};STG.h=x[2]?1:0;$('end').style.display='none';try{$('home').onclick()}catch(e){stgMenu()}}}
 let nx=d.s<STG_N-1?[d.c,d.s+1,d.h]:d.c<STG_CH.length-1?[d.c+1,0,d.h]:null;if(nx&&!stgOpen(nx[0],nx[1],nx[2]))nx=null;nb._nx=win&&nx?nx:null;nb.textContent=nx?`다음 스테이지 ${stgLb(nx[0],nx[1],nx[2])} ▶`:'';nb.style.display=win&&nx?'':'none';
 try{stgResUI(win)}catch(e){console.error(e)}$('end').style.display='flex';try{endBtnDelay()}catch(e){}}
/* 🏁 v29.2 결과창 단순화(사용자 12-15 'AI 티가 너무 나', 제미나이 회의): 별·제목·깃털·카드·버튼만 크게, 통계·별 기준·웨이브 카드·도전·깃털 내역은 오른쪽 위 버튼(eInfo)을 누르면 펼침. 지도 화면처럼 단색 남색 패널 + 검은 3px 테두리 + 아래 그림자 버튼. 8인 대전 결과창은 finish가 원래대로 돌림. */
const END0={};function stgResUI(win){const E=$('end'),H=$('home'),A=$('again');if(!END0.h){END0.h=H.innerHTML;END0.a=A.innerHTML}E.classList.add('stgr');E.classList.toggle('lose',!win);E.classList.remove('det');
 let ib=$('eInfo');if(!ib){ib=document.createElement('button');ib.id='eInfo';ib.setAttribute('aria-label','자세히');E.firstElementChild.prepend(ib);ib.onclick=()=>E.classList.toggle('det')}ib.innerHTML=si('tip');
 H.innerHTML=`${si('map')} 지도`;A.innerHTML='다시하기'}
{const _f=finish;finish=function(...a){try{const E=$('end');E.classList.remove('stgr','lose','det');if(END0.h){$('home').innerHTML=END0.h;$('again').innerHTML=END0.a}}catch(e){}return _f.apply(this,a)}}
function stgHint(d){const C=STG_CH[d.c];return d.boss?`보스: ${C.bt||'체력이 아주 많아요'}. 표시된 칸을 보고 벽·타워로 길을 다시 짜요`:C.A.length&&d.s>=1?'공중 새는 알까기 새총·택배 미사일·그물포로 막아요':'벽 둥지로 길을 길게 만들면 타워가 더 오래 때려요'}
/* 로비 버튼에 모은 별 수 표시 */
function stgBtn(){const b=$('stgb');if(!b)return;const n=Object.entries(stgSV()).reduce((a,[k,v])=>a+(k[0]==='H'?0:v),0);b.innerHTML=`<i>${si('map')}</i><span>스테이지</span>${n?`<small>${si('star')}${n}</small>`:'<small>NEW</small>'}`}
/* 🗺️ v26.1 스테이지 지도(사용자 12-14 '땅에서 나무를 올라가거나 하늘로 올라가게'): 아래 풀밭에서 출발해 꼬불꼬불 길을 따라 위로 올라가 하늘 위 빙하 꼭대기까지.
   챕터마다 높이(고도)·배경·장식이 다름. 깬 길은 금색, 지금 할 스테이지엔 내 정찰새가 서 있음. 깨고 돌아오면 정찰새가 다음 칸으로 폴짝 뛰어감(STG.anim). */
const STG_IMGN=12;/* 🖼 배경 그림이 있는 챕터 수(map1~12.webp). 사용자가 map13~15를 그려 넣으면 15로 */
const STG_MOV=70,STG_MB=530,STG_M0=110,STG_MTOP=230,STG_MX=[50,74,52,27,50],STG_ALT=['0m','120m','1,800m','2,600m','3,900m','5,500m','7,000m','8,800m','100km','38만km','1억km','1.5억km','???','1억 5천만 년 전','태초'];
const STG_MBG=[['#3f6212','#65a30d','#a3e635'],['#0e7490','#22d3ee','#fde68a'],['#44403c','#78716c','#a8a29e'],['#b45309','#f59e0b','#fde68a'],['#1e1b4b','#312e81','#4c1d95'],['#7dd3fc','#bae6fd','#f0f9ff'],['#38bdf8','#7dd3fc','#e0f2fe'],['#f9a8d4','#fbcfe8','#fde68a'],['#1e1b4b','#3730a3','#22c55e'],['#475569','#94a3b8','#e2e8f0'],['#1e1b4b','#4c1d95','#7c3aed'],['#7c2d12','#f59e0b','#fde68a'],['#57534e','#a8a29e','#fef3c7'],['#365314','#65a30d','#d9f99d'],['#1c1917','#78350f','#fbbf24']];
function stgMPos(c,s){const y=STG_M0+c*STG_MB+118+s*86,x=(c%2?100-STG_MX[s]:STG_MX[s]);return{x,y}}
function stgDeco(c,w){/* 챕터 배경 장식(그림 SVG, 위치 고정) */const R=(i,a)=>((i*9301+c*49297+a*233)%1000)/1000;let g='';
 const at=(x,y,s,svg,o)=>`<svg class="stgdc" style="left:${x}%;bottom:${y}px;width:${s}px;opacity:${o||.9}" viewBox="0 0 40 40">${svg}</svg>`;
 for(let i=0;i<7;i++){const x=(i%2?R(i,1)*22:78+R(i,1)*18),y=c*STG_MB+STG_M0+30+i*60+R(i,2)*30,s=34+R(i,3)*26;
  g+=at(x,y,s,[
   '<rect x="17" y="22" width="6" height="16" rx="2" fill="#78350f"/><circle cx="20" cy="17" r="13" fill="#16a34a"/><circle cx="14" cy="13" r="6" fill="#22c55e"/>',
   '<path d="M2 26q6-6 12 0t12 0 12 0" stroke="#e0f2fe" stroke-width="3" fill="none"/><path d="M2 33q6-6 12 0t12 0 12 0" stroke="#bae6fd" stroke-width="3" fill="none"/>',
   '<path d="M2 38L16 8l8 12 5-6 9 24z" fill="#57534e"/><path d="M16 8l-4 9 4-2 3 3z" fill="#f5f5f4"/>',
   '<path d="M0 38q10-14 20-6t20-4v10z" fill="#d97706"/><rect x="26" y="12" width="4" height="18" rx="2" fill="#15803d"/><rect x="22" y="17" width="3" height="7" rx="1.5" fill="#15803d"/>',
   i%3?'<circle cx="20" cy="20" r="2" fill="#fef9c3"/><circle cx="8" cy="10" r="1.3" fill="#fff"/><circle cx="32" cy="28" r="1.5" fill="#fff"/>':'<path d="M28 6a14 14 0 1 0 6 26a11 11 0 1 1-6-26z" fill="#fef08a"/>',
   '<path d="M20 4v32M6 12l28 16M6 28l28-16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
   '<path d="M6 26a6 6 0 0 1 8-6 8 8 0 0 1 15 2 5 5 0 0 1 1 10H8a5 5 0 0 1-2-6z" fill="#fff"/>',
   '<path d="M20 6l10 10-10 10-10-10z" fill="#f472b6"/><path d="M20 26q-4 6 2 12" stroke="#a78bfa" stroke-width="2" fill="none"/>',
   '<path d="M20 4l3 13 13 3-13 3-3 13-3-13-13-3 13-3z" fill="#bbf7d0"/>',
   '<circle cx="20" cy="20" r="14" fill="#e5e7eb"/><circle cx="14" cy="15" r="4" fill="#cbd5e1"/><circle cx="25" cy="25" r="5" fill="#cbd5e1"/>',
   '<path d="M4 4l22 22" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/><circle cx="28" cy="28" r="6" fill="#fef08a"/>',
   '<circle cx="20" cy="20" r="9" fill="#fde047"/><path d="M20 2v7M20 31v7M2 20h7M31 20h7M7 7l5 5M28 28l5 5M33 7l-5 5M12 28l-5 5" stroke="#fb923c" stroke-width="3" stroke-linecap="round"/>'][c],c===4?.95:.8)}
 if(c===0)g+=`<div class="stgtree" style="bottom:${STG_M0-14}px;height:${STG_MB-60}px"></div>`;/* 출발: 큰 나무 줄기를 타고 올라감 */
 return g}
function stgCur(H){for(let c=0;c<STG_CH.length;c++)for(let s=0;s<STG_N;s++)if(stgOpen(c,s,H)&&!stgSV()[stgKey(c,s,H)])return[c,s];return[STG_CH.length-1,STG_N-1]}
function stgGiftOld(){/* 업데이트 전에 이미 별을 다 모은 챕터는 지도를 열 때 선물 */SV.stgG=SV.stgG||{};let g=0;for(const h of[0,1])for(let c=0;c<STG_CH.length;c++){const k=h?'H'+c:c;if(!SV.stgG[k]&&stgChS(c,h)>=STG_N*3){SV.stgG[k]=1;g+=STG_GF*(h?2:1)}}if(g){SV.coins+=g;svSave();try{stT(`${si('gift')} 별 선물! 별을 다 모은 챕터 선물 ${si('feather')} +${g}`)}catch(e){}}return g}
function stgMenu(){let m=$('stgm');try{stgGiftOld()}catch(e){}if(!m){m=document.createElement('div');m.id='stgm';m.className='ovl';document.body.append(m)}
 const sv=stgSV(),hOK=!!(SV.stgC&&SV.stgC[0]);if(!hOK)STG.h=0;const H=STG.h?1:0,tot=Object.entries(sv).reduce((a,[k,v])=>a+((k[0]==='H')===!!H?v:0),0);
 const NC=STG_CH.length,HT=STG_M0+NC*STG_MB+STG_MTOP,Y=y=>HT-y;
 let pts=[],done=[];for(let c=0;c<NC;c++)for(let s=0;s<STG_N;s++){const p=stgMPos(c,s);pts.push(p);done.push(!!sv[stgKey(c,s,H)])}
 const seg=(a,b)=>{const my=(Y(a.y)+Y(b.y))/2;return`M${a.x} ${Y(a.y)}C${a.x} ${my} ${b.x} ${my} ${b.x} ${Y(b.y)}`};
 let pa='',pd='';for(let i=1;i<pts.length;i++){const d=seg(pts[i-1],pts[i]);pa+=d;if(done[i-1])pd+=d}
 const st0={x:50,y:STG_M0-50};pa=seg(st0,pts[0])+pa;pd=seg(st0,pts[0])+pd;
 let w=`<div class="stgw" style="height:${HT}px">`;
 /* v26.2 챕터 배경 그림(제미나이 앱으로 그린 assets/stage/mapN.webp), 위 챕터가 아래 챕터 위로 70px 겹치며 스르륵 이어짐. 그림이 없으면 예전 색 그라데이션 */
 STG_CH.forEach((C,c)=>{const b=STG_MBG[c],ov=c?STG_MOV:0,bot=c?STG_M0+c*STG_MB-ov:0,top=(c===NC-1?STG_MB+STG_MTOP:STG_MB)+ov+(c?0:STG_M0);w+=`<div class="stgband stgimg${c?' fade':''}" style="bottom:${bot}px;height:${top}px;background-color:${b[1]};background-image:${c<STG_IMGN?`url(assets/stage/map${c+1}.webp),`:''}linear-gradient(0deg,${b[0]},${b[1]} 55%,${b[2]})"></div>`});
 w+=`<svg class="stgpath" viewBox="0 0 100 ${HT}" preserveAspectRatio="none"><path d="${pa}" class="pa"/><path d="${pd}" class="pd"/></svg>`;
 STG_CH.forEach((C,c)=>{const op=stgOpen(c,0,H),bx=BOSSH[c],bo=bx&&SV.stgB&&SV.stgB[bx.id],med=SV.stgC&&SV.stgC[H?'H'+c:c];
  w+=`<div class="stgcl${op?'':' lock'}" style="bottom:${STG_M0+c*STG_MB+8}px"><b>${si(C.ic)} 챕터 ${c+1} · ${C.n}</b><small>${si('goal')} 고도 ${STG_ALT[c]}${med?' · '+si('medal')+'완주':''}${op?(()=>{const n=stgChS(c,H),g=SV.stgG&&SV.stgG[H?'H'+c:c];return` · ${si(g?'gift':'star')}${g?'선물 받음':`${n}/${STG_N*3}`}`})():''}${bo&&!H?' · '+si('unlock')+'보스 정찰새':''}${op?'':' · '+si('lock')}</small></div>`;
  for(let s=0;s<STG_N;s++){const p=stgMPos(c,s),k=stgKey(c,s,H),o=stgOpen(c,s,H),n=sv[k]||0,bs=s===STG_N-1;
   w+=`<button class="stgn${o?'':' lock'}${bs?' boss':''}${n?' clr':''}" style="left:${p.x}%;bottom:${p.y}px" data-c="${c}" data-s="${s}"${o?'':' disabled'}>${bs?`<span class="bimg">${o?stgBI(C.boss):si('boss')}</span>`:`<b>${c+1}-${s+1}</b>`}${stgMsSV()[k]?`<u>${si('goal')}</u>`:''}<i>${o?siStars(n):si('lock')}</i></button>`}});
 w+=`<div class="stgstart" style="bottom:${STG_M0-82}px">${si('nest')} 출발</div><div class="stgtop" style="top:24px">${si(STG_CH[STG_CH.length-1].ic)} ${STG_CH[STG_CH.length-1].n}</div>`;
 const cur=stgCur(H),cp=stgMPos(cur[0],cur[1]);let mk=STG.anim&&STG.anim.h===H?STG.anim:null;STG.anim=null;const fp=mk?stgMPos(mk.f[0],mk.f[1]):cp;
 w+=`<div class="stgme" id="stgme" style="left:${fp.x}%;bottom:${fp.y+34}px">${stgBI((SV.hero&&SV.hero.id)||'chick')}</div></div>`;
 m.innerHTML=`<div class="mbox stgbox stgmap${H?' hard':''}"><div class="stghd"><div class="mhd">${si('map')} 스테이지 <small>${si('star')} ${tot}/${NC*STG_N*3}</small></div><button id="stgx" aria-label="닫기">✕</button></div><div class="stgtab"><button data-h="0" class="${H?'':'on'}">${si('map')} 보통</button><button data-h="1" class="${H?'on':''}"${hOK?'':' disabled'}>${si('hard')} 하드${hOK?'':' '+si('lock')}</button><button data-l="1" class="stglab">${si('lab')}연구소</button><button data-q="1" class="stgq">?</button></div><div class="stgsc" id="stgsc">${w}</div></div>`;
 m.querySelectorAll('.stgn').forEach(b=>b.onclick=()=>{if(b.disabled)return;stgInfo(+b.dataset.c,+b.dataset.s,H)});
 m.querySelectorAll('.stgtab button[data-h]').forEach(b=>b.onclick=()=>{if(b.disabled)return;STG.h=+b.dataset.h;stgMenu()});
 m.querySelector('.stglab').onclick=()=>labMenu();m.querySelector('.stgq').onclick=()=>{try{stT(H?`${si('hard')} 하드: 새 체력 ${STG_HARD}배 · 첫 클리어·챕터 완주 깃털 2배`:`혼자 하는 모드! 웨이브를 막으면 클리어, 막을 때마다 ${si('star')} 카드 3장 중 1장. 보스를 깨면 ${si('unlock')} 4인 대전 정찰새로 열려요${hOK?'':` · 챕터 1을 다 깨면 ${si('hard')} 하드`}`)}catch(e){}};
 $('stgx').onclick=()=>ovl('stgm',0);ovl('stgm',1);
 const sc=$('stgsc'),me=$('stgme'),toY=p=>Math.max(0,HT-p.y-sc.clientHeight*.55);sc.scrollTop=toY(fp);
 if(mk){const tp=stgMPos(mk.t[0],mk.t[1]),up=mk.t[0]!==mk.f[0];setTimeout(()=>{me.classList.add('hop');me.style.left=tp.x+'%';me.style.bottom=(tp.y+34)+'px';sc.scrollTo({top:toY(tp),behavior:'smooth'});if(up)stgUpBan(mk.t[0]);try{sfx('upgrade',{lv:up?3:1})}catch(e){}},450);
  setTimeout(()=>{me.classList.remove('hop');if(mk.go)stgInfo(mk.t[0],mk.t[1],H)},up?2300:1500)}}
/* 챕터가 바뀔 때: 위로 올라가는 큰 글씨 */
function stgUpBan(c){const e=document.createElement('div');e.className='stgup';e.innerHTML=`<small>${si('send')} 더 높이!</small><b>${si(STG_CH[c].ic)} 챕터 ${c+1} · ${STG_CH[c].n}</b><small>고도 ${STG_ALT[c]}</small>`;const m=$('stgm');if(m){m.append(e);setTimeout(()=>e.remove(),2200)}}
/* v32.5 '독 강 / 얼음 약'은 뜻이 헷갈려서 이 창에서는 '독 저항 / 얼음 약점'으로 */
function stgRSw(i){return typeof stgRS==='function'?stgRS(i).replace(/ 강<\/i>/g,' 저항</i>').replace(/ 약<\/i>/g,' 약점</i>'):''}
/* 스테이지 미리보기: 나오는 새·웨이브 수·보스·별 기록 → ▶ 시작 */
function stgInfo(c,s,h){const d=stgMake(c,s,h),C=STG_CH[c],n=stgSV()[d.key]||0,ids=[...new Set(d.W.flatMap(w=>w.g.map(g=>g[0])).filter(i=>i!=='@boss'))];
 const air=ids.some(i=>UB[i].t==='A'),stl=ids.some(i=>UB[i].stealth);let e=$('stgP');if(!e){e=document.createElement('div');e.id='stgP';$('stgm').append(e)}
 const bx=BOSSH[c],bo=bx&&SV.stgB&&SV.stgB[bx.id];
 e.innerHTML=`<div class="stgpc"><div class="stgpt">${stgTt(d)}</div><div class="stgps">${n?siStars(n):'첫 도전'} · ${si('wave')} 웨이브 ${d.W.length}개${d.mod&&!d.boss?` · ${si(d.mi)}${d.mod}`:''}</div>
  <div class="stgpb">${ids.map(i=>`<span title="${UB[i].n}">${stgBI(i)}<small>${UB[i].sn||UB[i].n}</small>${stgRSw(i)}</span>`).join('')}</div>
  <div class="stgpm">${si('goal')} 도전: ${si(d.ms.i)}${d.ms.n} ${stgMsSV()[d.key]?si('win'):`<small>(+${STG_MSG}${si('feather')})</small>`}</div>
  ${d.boss?`<div class="stgpk">${si('boss')} 보스: <b>${C.bn}</b><br><small>${C.bk}</small>${C.bt?`<br><small>${si('tip')} ${C.bt}</small>`:''}<br><small>${si('unlock')} ${!h&&!bo?'깨면 이 보스가 정찰새로 열려요!':'보스 정찰새 해금 완료'}</small></div>`:''}
  <p class="m">${air?`${si('air')} 공중 새가 나와요(알까기 새총·택배 미사일·그물포)`:`${si('nest')} 지상 새만 나와요 · 벽으로 길을 늘려요`}${stl?' · 숨는 새는 부엉이 CCTV':''}</p>
  <div class="stgpbtn"><button id="stgPx">닫기</button><button id="stgPg">▶ 시작</button></div></div>`;
 e.style.display='flex';$('stgPx').onclick=()=>{e.style.display='none'};$('stgPg').onclick=()=>{e.style.display='none';stgStart(c,s,h)}}
/* 보스 왕관: 머리 위 금관(모든 새 공통, 머리 위치는 birdMesh2 기본값 기준) */
(function(){const _b=birdMesh3;birdMesh3=function(b,oc){const g=_b(b,oc);if(b&&b.boss){try{const hx=HEADX[b.id],z0=.26+(LIFT[b.id]||0),hz=hx?hx.hz:z0+.2,hy=hx?hx.hy:-.3,hr=hx?hx.hr:.15,cr=new THREE.Group(),G=new THREE.MeshLambertMaterial({color:0xfacc15,emissive:0x5a3a00}),R=new THREE.MeshLambertMaterial({color:0xef4444,emissive:0x400000});
  const band=new THREE.Mesh(new THREE.CylinderGeometry(.09,.08,.05,12,1,true),G);band.material.side=THREE.DoubleSide;band.rotation.x=Math.PI/2;cr.add(band);
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2,k=new THREE.Mesh(new THREE.ConeGeometry(.026,.07,6),G);k.rotation.x=Math.PI/2;k.position.set(Math.cos(a)*.085,Math.sin(a)*.085,.055);cr.add(k);const j=new THREE.Mesh(new THREE.SphereGeometry(.016,8,6),R);j.position.set(Math.cos(a)*.088,Math.sin(a)*.088,.0);cr.add(j)}
  let top=hz+hr;try{g.updateMatrixWorld(true);const bx=new THREE.Box3(),k=g.scale.z||1;g.traverse(o=>{if(o.isMesh&&o.visible&&o.geometry&&o.geometry.type!=='PlaneGeometry'&&!/^(artOutl|hp)/.test(o.name||'')){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();bx.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld))}});if(!bx.isEmpty())top=Math.max(top,(bx.max.z-g.position.z)/k)}catch(e){}/* v25.7 체력바 판 등은 빼고 높이 잼 *//* 모자·꼬리 위로 떠 있는 왕관 */cr.scale.setScalar(1.35);cr.position.set(0,hy+.02,top+.05);cr.rotation.x=-.15;cr.userData.noStone=1;g.add(cr)}catch(e){}}return g}})();
/* 🚀 v26.4 look 보스: 몸은 b.look 새 그대로 그리고(id만 바꾼 대리 객체) 위에 BOSSX 소품을 얹음. 새 좌표: -y가 앞, z가 위 */
const BOSSX={
 b_astro(g,H){const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{})),add=(geo,m,x,y,z,r)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);if(r)o.rotation.set(r[0],r[1],r[2]);g.add(o);return o};
  const R=H.hr*1.75;add(new THREE.SphereGeometry(R,20,14),M(0xbfe9ff,{transparent:true,opacity:.28,depthWrite:false,emissive:0x0b3a5a}),0,H.hy,H.hz);/* 유리 헬멧 */
  add(new THREE.SphereGeometry(R*.13,8,6),M(0xffffff,{emissive:0x888888}),-R*.42,H.hy-R*.72,H.hz+R*.42);/* 반짝 */
  add(new THREE.TorusGeometry(R*.82,.035,8,20),M(0xe5e7eb),0,H.hy+.02,H.hz-R*.62);/* 목 테 */
  add(new THREE.CylinderGeometry(.012,.012,.2,6),M(0x9ca3af),R*.5,H.hy+.05,H.hz+R*.9,[PI/2,0,0]);add(new THREE.SphereGeometry(.035,8,6),M(0xef4444,{emissive:0xaa0000}),R*.5,H.hy+.05,H.hz+R*.9+.12);/* 안테나 */
  [-1,1].forEach(s=>{add(new THREE.CylinderGeometry(.07,.07,.34,12),M(0xf8fafc),s*.09,.22,H.z0+.26,[PI/2,0,0]);add(new THREE.SphereGeometry(.07,10,8),M(0xf8fafc),s*.09,.22,H.z0+.43);add(new THREE.ConeGeometry(.06,.24,10),M(0xfb923c,{emissive:0xc2410c}),s*.09,.22,H.z0-.03,[-PI/2,0,0]);add(new THREE.ConeGeometry(.035,.16,8),M(0xfde047,{emissive:0xca8a04}),s*.09,.22,H.z0,[-PI/2,0,0])});/* 제트팩 + 불꽃 */
  add(new THREE.BoxGeometry(.26,.05,.2),M(0x64748b),0,.18,H.z0+.27);
  add(new THREE.CylinderGeometry(.06,.06,.02,14),M(0x2563eb),0,-.27,H.z0+.24,[PI/2,0,0]);add(new THREE.SphereGeometry(.025,6,4),M(0xfde047,{emissive:0x806000}),0,-.285,H.z0+.24)},/* 가슴 배지 */
 b_sunking(g,H){const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{})),add=(geo,m,x,y,z,r)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);if(r)o.rotation.set(r[0],r[1],r[2]);g.add(o);return o};
  const cy=.2,cz=H.hz+.12,hl=new THREE.Group();hl.position.set(0,cy,cz);g.add(hl);/* ☀️ 등 뒤 태양 후광(앞에서 보이게 x-z 평면) */
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.36,.045,8,28),M(0xfacc15,{emissive:0xb45309}));ring.rotation.x=PI/2;hl.add(ring);
  for(let i=0;i<12;i++){const a=i/12*PI*2,r=new THREE.Mesh(new THREE.ConeGeometry(.055,i%2?.16:.24,8),M(i%2?0xfb923c:0xfde047,{emissive:i%2?0xc2410c:0xca8a04}));r.position.set(Math.cos(a)*.47,0,Math.sin(a)*.47);r.rotation.y=0;r.rotation.z=0;r.lookAt(Math.cos(a)*2,0,Math.sin(a)*2);r.rotateX(PI/2);hl.add(r)}
  const disc=new THREE.Mesh(new THREE.CircleGeometry(.34,24),M(0xfde68a,{emissive:0xf59e0b,transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false}));disc.rotation.x=PI/2;disc.position.y=.02;hl.add(disc);
  add(new THREE.CylinderGeometry(.09,.09,.03,16),M(0xfacc15,{emissive:0x8a5a00}),0,-.27,H.z0+.22,[PI/2,0,0]);add(new THREE.SphereGeometry(.035,8,6),M(0xef4444,{emissive:0x800000}),0,-.29,H.z0+.22)}};/* 태양 메달 */
(function(){const _b=birdMesh3,px=b=>Object.assign(Object.create(b),{id:b.look,col:UB[b.look].col});birdMesh3=function(b,oc){if(!b||!b.look||!UB[b.look])return _b(b,oc);const g=_b(px(b),oc);try{const f=BOSSX[b.id];if(f){let H;try{H=headOf(b.look)}catch(e){}const hx=HEADX[b.look],z0=.26+(LIFT[b.look]||0);H=H||{hz:hx?hx.hz:z0+.2,hy:hx?hx.hy:-.3,hr:hx?hx.hr:.15};H.z0=z0;const x=new THREE.Group();x.name='bossx';f(x,H);g.add(x)}}catch(e){console.error(e)}return g};
 try{const _a=ART.bird;if(_a)ART.bird=a=>_a(a&&a.b&&a.b.look&&UB[a.b.look]?Object.assign({},a,{b:px(a.b)}):a)}catch(e){}})();
/* v25.8 역습(적 둥지)은 뺌(사용자 12-14 'C'): 스테이지엔 받을 사람이 없으니 새 보내기는 막음 */
(function(){const _s=actSend;actSend=function(pid,...a){if(S&&S.stg)return;return _s(pid,...a)}})();
/* 🧩 v25.8 보스 미로 기술(사용자 12-14 'C: 보스전을 미로 퍼즐로'): 스테이지 보스는 미로를 걸어오고(t:'G'), 10초마다 기술로 길을 바꿈.
   2.5초 전에 칸에 색 표시(예고) → 그동안 벽·타워로 대응. peck 둥지 쪼아 부수기 · drop 오리 부대 미로 한가운데 낙하 · jump 앞으로 순간이동
   · dune 모래 언덕(18초 뒤 사라짐) · move 내 벽 옮기기 · ice 타워를 얼음 다리로(9초). 길이 완전히 막히는 수는 쓰지 않음(allOK) */
const STG_BWK=1.5,STG_TRT=10,STG_TRW=2.5,STG_TRC={peck:0xef4444,drop:0xef4444,jump:0xfacc15,dune:0xb45309,move:0xa855f7,ice:0x38bdf8,cloud:0x64748b,gust:0x4ade80,veil:0xf472b6,fly:0x7dd3fc,meteor:0xfb923c};
const STG_TRN={peck:'둥지 쪼아 부수기',drop:'오리 부대 낙하',jump:'번개 점프',dune:'모래 언덕',move:'벽 옮기기',ice:'얼음 다리',cloud:'먹구름',gust:'난기류',veil:'오로라 커튼',fly:'무중력 비행',meteor:'유성우'};
/* 🚀 v26.6 7~12챕터 기술: cloud 먹구름(한 곳 근처 타워 최대 3개 4초 멈춤) · gust 난기류(타워 1개를 옆 칸으로 밀기) · veil 오로라 커튼(5초 투명, CCTV엔 보임 u.vl) · fly 무중력(벽을 넘어 3~4줄 앞으로) · meteor 유성우(비싼 타워 3개 6초 멈춤) · sun 최종 보스는 다섯 가지를 돌아가며(u.trK) */
const STG_SUN=['cloud','gust','veil','fly','meteor'],stgTr=u=>u.trK||u.bp.tr;
function stgMark(x,y,col,dur,big){if(S.sim||typeof Sc==='undefined'||!Sc)return null;try{const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.85,depthTest:false,side:THREE.DoubleSide});
 const ring=new THREE.Mesh(new THREE.RingGeometry(.3,.47,6,1),m);ring.rotation.z=Math.PI/6;g.add(ring);const dot=new THREE.Mesh(new THREE.CircleGeometry(.3,6),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.45,depthTest:false}));dot.rotation.z=Math.PI/6;g.add(dot);
 g.position.set(cellX(x,y),BH-cellY(y),.12);g.renderOrder=40;g.traverse(o=>o.renderOrder=40);if(big)g.scale.setScalar(1.25);Sc.add(g);const k={g,t0:S.t,end:S.t+dur};S.stg.mk.push(k);return k}catch(e){return null}}
function stgMarkTick(st){if(!st.mk||!st.mk.length)return;st.mk=st.mk.filter(k=>{if(S.t>=k.end||k.kill){try{Sc.remove(k.g)}catch(e){}return false}const a=S.t-k.t0;k.g.scale.setScalar((k.g.userData.s0||(k.g.userData.s0=k.g.scale.x))*(1+.12*Math.sin(a*9)));return true})}
function stgFx(x,y,col){if(S.sim)return;try{artFx('smoke',{x:cellX(x,y),y:BH-cellY(y),r:.8,col})}catch(e){}}
const stgCell=u=>nearCell(u.x,u.y);
function stgOK(g){try{return !!allOK(g)}catch(e){return false}}
/* 보스의 남은 길에서 k칸 앞 */
function stgAhead(u,k){if(!u.path||!u.path.length)return null;return u.path[Math.min(u.path.length-1,Math.max(0,u.pi)+k)]}
function stgPick(st,p,u){const tr=stgTr(u),G=p.grid,c=stgCell(u),L0=(bfs(G,c.x,c.y)||[]).length;
 if(tr==='peck'||tr==='ice'){/* 치우면 보스 길이 가장 많이 줄어드는 타워(보스 근처 4줄 안) */let best=null,bv=1;for(let y=Math.max(0,c.y-1);y<=Math.min(ROWS-1,c.y+4);y++)for(let x=0;x<COLS;x++){const t=G[y][x];if(!t||!t.bp||t.dune||t.ice||t.carrier)continue;G[y][x]=null;const L=(bfs(G,c.x,c.y)||[]).length;G[y][x]=t;const v=L0-L-Math.hypot(x-c.x,y-c.y)*.3;if(L&&v>bv){bv=v;best={x,y}}}
  if(!best){let nd=2.2;for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const t=G[y][x];if(!t||!t.bp||t.dune||t.ice||t.carrier)continue;const d=Math.hypot(cellX(x,y)-u.x,cellY(y)-u.y);if(d<nd){nd=d;best={x,y}}}}return best}
 if(tr==='drop'){const pa=bfs(G,COLS>>1,0)||[],m=pa.filter(q=>q.y>=5&&q.y<=ROWS-4&&q.y>c.y+1);if(!m.length)return null;const q=m[Math.floor(m.length*(.35+Math.random()*.3))];return {x:q.x,y:q.y}}
 if(tr==='jump'){const L=(u.path||[]).length-u.pi;if(L<7)return null;const q=stgAhead(u,Math.min(7,L-3));return q&&{x:q.x,y:q.y}}
 if(tr==='dune'){const out=[];for(let k=2;k<=7&&out.length<2;k++){const q=stgAhead(u,k);if(!q||q.y>=ROWS-1||q.y<1||G[q.y][q.x])continue;G[q.y][q.x]={dune:1};const ok=stgOK(G)&&bfs(G,c.x,c.y);G[q.y][q.x]=null;if(ok&&!out.some(o=>o.x===q.x&&o.y===q.y)){out.push({x:q.x,y:q.y});G[q.y][q.x]={dune:1}}}out.forEach(o=>G[o.y][o.x]=null);return out.length?{x:out[0].x,y:out[0].y,more:out.slice(1)}:null}
 if(tr==='move'){const W=[];for(let y=1;y<ROWS-1;y++)for(let x=0;x<COLS;x++){const t=G[y][x];if(t&&t.bp&&t.bp.id==='wall'&&!t.dune&&!t.carrier)W.push({x,y,d:Math.abs(y-c.y)})}if(!W.length)return null;W.sort((a,b)=>a.d-b.d);
  for(const w of W.slice(0,6)){const t=G[w.y][w.x];G[w.y][w.x]=null;const L1=(bfs(G,c.x,c.y)||[]).length;const E=[];for(let y=1;y<ROWS-1;y++)for(let x=0;x<COLS;x++){if(G[y][x]||(x===w.x&&y===w.y))continue;G[y][x]=t;if(stgOK(G))E.push({x,y});G[y][x]=null}G[w.y][w.x]=t;if(E.length&&L1<L0+1){const to=E[Math.floor(Math.random()*E.length)];return {x:w.x,y:w.y,to}}}return null}
 const TW=(f)=>{const o=[];for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const t=G[y][x];if(t&&t.bp&&!t.dune&&!t.ice&&!t.carrier&&t.bp.id!=='wall'&&(!f||f(t,x,y)))o.push({x,y,t})}return o};
 if(tr==='cloud'){const q=stgAhead(u,3)||c,L=TW().map(o=>Object.assign(o,{d:Math.hypot(cellX(o.x,o.y)-cellX(q.x,q.y),cellY(o.y)-cellY(q.y))})).filter(o=>o.d<2.3&&!(o.t.dis>0)).sort((a,b)=>a.d-b.d).slice(0,3);if(!L.length)return null;return {x:L[0].x,y:L[0].y,more:L.slice(1).map(o=>({x:o.x,y:o.y}))}}
 if(tr==='meteor'){const L=TW(t=>!(t.dis>0)).sort((a,b)=>(b.t.inv||0)-(a.t.inv||0)).slice(0,3);if(!L.length)return null;return {x:L[0].x,y:L[0].y,more:L.slice(1).map(o=>({x:o.x,y:o.y}))}}
 if(tr==='gust'){const L=TW((t,x,y)=>y>=Math.max(1,c.y-1)&&y<=Math.min(ROWS-2,c.y+5)).sort(()=>Math.random()-.5);for(const o of L){const N=NBR[o.y&1].map(([dx,dy])=>({x:o.x+dx,y:o.y+dy})).filter(n=>n.x>=0&&n.x<COLS&&n.y>=1&&n.y<ROWS-1&&!G[n.y][n.x]).sort(()=>Math.random()-.5);for(const n of N){G[o.y][o.x]=null;G[n.y][n.x]=o.t;const ok=stgOK(G);G[n.y][n.x]=null;G[o.y][o.x]=o.t;if(ok)return {x:o.x,y:o.y,to:n}}}return null}
 if(tr==='veil')return {x:c.x,y:c.y,self:1};
 if(tr==='fly'){let best=null,bd=1e9;for(let y=c.y+3;y<=Math.min(ROWS-2,c.y+4);y++)for(let x=0;x<COLS;x++){if(G[y][x])continue;const d=Math.abs(x-c.x)+(y===c.y+4?0:.5);if(d<bd&&bfs(G,x,y)){bd=d;best={x,y}}}return best}
 return null}
function stgDo(st,p,u,P){const tr=stgTr(u),G=p.grid,C=STG_CH[st.d.c],say=t=>{if(!S.sim)try{popTxt(u,t)}catch(e){}};
 if(tr==='peck'||tr==='ice'){const t=G[P.y][P.x];if(!t||!t.bp)return;if(tr==='peck'){p.gold+=Math.floor((t.inv||0)*.5);G[P.y][P.x]=null;refreshPaths(p);say('콰직!');stgFx(P.x,P.y,0xfacc15);if(!S.sim)stT(`${si('boss')} ${C.bn}가 ${t.bp.n||'둥지'}를 쪼아 부쉈어요! (절반 환불)`)}
  else{t.ice=1;t.iceT=9;t.dis=Math.max(t.dis||0,9);refreshPaths(p);say('얼음 다리!');stgFx(P.x,P.y,0xbae6fd);stgMark(P.x,P.y,0x7dd3fc,9);if(!S.sim)stT(`${si('ch6')} 타워가 9초 동안 얼음 다리가 됐어요! 새들이 그 칸을 지나가요`)}return}
 if(tr==='drop'){const egg=C.boss==='eggchief',b=egg?UB.egg_legs:UB.duck,h=u.bp.trh||200;for(let i=0;i<3;i++)spawnAt(p,b,1,h,cellX(P.x,P.y)+(i-1)*.28,cellY(P.y),{mig:1,mh:h});say(egg?'알 폭탄 투하!':'오리 부대, 상륙!');stgFx(P.x,P.y,0x60a5fa);return}
 if(tr==='jump'){const np=bfs(G,P.x,P.y);if(!np)return;u.x=cellX(P.x,P.y);u.y=cellY(P.y);u.path=np;u.pi=0;say('번쩍!');stgFx(P.x,P.y,0xfacc15);return}
 if(tr==='dune'){const L=[P].concat(P.more||[]);let n=0;for(const q of L){if(G[q.y][q.x])continue;const t=mk(TB.wall);t.dune=1;t.dt=18;t.inv=0;G[q.y][q.x]=t;if(!stgOK(G)){G[q.y][q.x]=null;continue}n++;stgFx(q.x,q.y,0xd97706)}if(n){refreshPaths(p);say('모래바람!');if(!S.sim)stT(`${si('ch4')} 모래 언덕 ${n}개! 18초 동안 길이 바뀌어요`)}return}
 if(tr==='cloud'||tr==='meteor'){const L=[P].concat(P.more||[]),dur=tr==='cloud'?4:6;let n=0;for(const q of L){const t=G[q.y][q.x];if(!t||!t.bp)continue;t.dis=Math.max(t.dis||0,dur);n++;stgFx(q.x,q.y,tr==='cloud'?0x475569:0xf97316);stgMark(q.x,q.y,tr==='cloud'?0x64748b:0xfb923c,dur)}if(n){say(tr==='cloud'?'먹구름!':'별똥별 쾅!');if(!S.sim){try{msSfx(tr==='cloud'?'ms_zap':'ms_boom')}catch(e){}stT(`${si(tr==='cloud'?'ch7':'ch11')} 타워 ${n}개가 ${dur}초 동안 멈췄어요!`)}}return}
 if(tr==='gust'){const t=G[P.y][P.x],to=P.to;if(!t||!t.bp||!to||G[to.y][to.x])return;G[P.y][P.x]=null;G[to.y][to.x]=t;if(!stgOK(G)){G[to.y][to.x]=null;G[P.y][P.x]=t;return}refreshPaths(p);say('휘이잉~ 난기류!');stgFx(P.x,P.y,0x4ade80);stgFx(to.x,to.y,0x4ade80);if(!S.sim)stT(`${si('ch8')} ${t.bp.n||'타워'}가 바람에 옆 칸으로 밀려났어요!`);return}
 if(tr==='veil'){u.vl=5;say('오로라 커튼~');stgFx(stgCell(u).x,stgCell(u).y,0xf472b6);if(!S.sim)stT(`${si('ch9')} 보스가 5초 동안 투명해졌어요! 부엉이 CCTV 근처에선 보여요`);return}
 if(tr==='fly'){if(G[P.y][P.x])return;const np=bfs(G,P.x,P.y);if(!np)return;u.x=cellX(P.x,P.y);u.y=cellY(P.y);u.path=np;u.pi=0;say('제트팩 점화!');stgFx(P.x,P.y,0x7dd3fc);return}
 if(tr==='move'){const t=G[P.y][P.x],to=P.to;if(!t||!to||G[to.y][to.x])return;G[P.y][P.x]=null;G[to.y][to.x]=t;if(!stgOK(G)){G[to.y][to.x]=null;G[P.y][P.x]=t;return}refreshPaths(p);say('부엉~ 벽 이사!');stgFx(P.x,P.y,0xa855f7);stgFx(to.x,to.y,0xa855f7);if(!S.sim)stT(`${si('ch5')} 벽 하나가 다른 칸으로 옮겨졌어요!`)}}
function stgTrick(st,p,dt){stgMarkTick(st);const G=p.grid;
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const t=G[y][x];if(!t)continue;if(t.dune&&(t.dt-=dt)<=0){G[y][x]=null;refreshPaths(p);stgFx(x,y,0xd97706)}else if(t.ice&&(t.iceT-=dt)<=0){t.ice=0;refreshPaths(p)}}/* 모래 언덕·얼음 다리 시간 끝 */
 for(const u of p.units){const b=u.bp;if(u.vl>0)u.vl=Math.max(0,u.vl-dt);if(!b.boss||!b.tr||u.hp<=0)continue;
  if(u.trP){u.trP.t-=dt;if(u.trP.t<=0){const P=u.trP;u.trP=null;(P.mk||[]).forEach(k=>k&&(k.kill=1));try{stgDo(st,p,u,P)}catch(e){console.log(e)}}continue}
  u.trT=(u.trT??5)-dt;if(u.trT>0)continue;u.trT=b.tr==='sun'?7:STG_TRT;/* v26.7 최종 보스는 7초마다 */if(b.tr==='sun')u.trK=STG_SUN[(u.trn=(u.trn||0)+1)%STG_SUN.length];const P=stgPick(st,p,u);if(!P)continue;P.t=STG_TRW;const col=STG_TRC[stgTr(u)];P.mk=[stgMark(P.x,P.y,col,STG_TRW+.2,1)];(P.more||[]).forEach(q=>P.mk.push(stgMark(q.x,q.y,col,STG_TRW+.2,1)));if(P.to)P.mk.push(stgMark(P.to.x,P.to.y,0xd8b4fe,STG_TRW+.2));u.trP=P;
  if(!S.sim){try{popTxt(u,STG_TRN[stgTr(u)]+'!')}catch(e){}if(!st.trw){st.trw=1;stgBan(`${si('warn')} ${STG_TRN[stgTr(u)]}!`,`${STG_CH[st.d.c].bn}가 ${STG_TRW}초 뒤에 표시된 칸의 길을 바꿔요`)}}}}
/* 모래 언덕은 내 타워가 아니라 팔거나 업그레이드할 수 없음 */
(function(){const _d=actDem;actDem=function(pid,x,y,...a){try{const t=S&&S.stg&&S.pl[pid].grid[y][x];if(t&&t.dune)return}catch(e){}let ex=0;try{const t=S&&S.stg&&!pid&&S.pl[0].grid[y][x];if(t&&t.inv)ex=Math.floor(t.inv*labV('dem'))}catch(e){}const r=_d(pid,x,y,...a);if(ex)S.pl[0].gold+=ex;return r};const _u=actUpg;actUpg=function(pid,x,y,...a){try{const t=S&&S.stg&&S.pl[pid].grid[y][x];if(t&&t.dune)return}catch(e){}return _u(pid,x,y,...a)}})();
/* 🃏 v25.9 웨이브 카드(사용자 12-14 '판마다 운과 선택이 달라지는 방식', 제미나이 회의 1순위): 웨이브를 다 막으면 무작위 카드 3장 중 1장.
   고르는 동안 다음 웨이브 시간이 멈춤. 판마다 1번 무료 다시 뽑기. 등급 r 1 보통(흰)·2 희귀(파랑)·3 전설(보라), w = 뽑힐 무게.
   효과는 S.stg.bf에 쌓임: dm 모든 공격 · da 공중 새 · dg 지상 새 · db 보스·정예 배율(dmgU 감쌈) · ii 이자 · fr 공짜 타워 수 */
const STG_CD=[
 {k:'gold',r:1,n:'깃털 지갑',i:'gold',d:w=>`바로 +${150+25*w}G`,f:(st,p,w)=>{p.gold+=150+25*w}},
 {k:'inc',r:1,n:'둥지 저금통',i:'time',d:()=>'인컴 +6 (4초마다)',f:(st,p)=>{p.income+=6}},
 {k:'dmg',r:1,n:'날카로운 부리',i:'goal',d:()=>'모든 공격 +10%',f:st=>{st.bf.dm+=.1}},
 {k:'air',r:1,n:'대공 그물',i:'air',d:()=>'공중 새에게 공격 +25%',f:st=>{st.bf.da+=.25}},
 {k:'grd',r:1,n:'발목 덫',i:'fast',d:()=>'지상 새에게 공격 +15%',f:st=>{st.bf.dg+=.15}},
 {k:'heal',r:1,n:'붕대',i:'heart',d:()=>`목숨 +${Math.round(STG.life*.12)} (처음 목숨까지)`,f:(st,p)=>{p.life=Math.min(st.l0,p.life+Math.round(st.l0*.12))},ok:(st,p)=>p.life<st.l0},
 {k:'kill',r:1,n:'사냥 보상',i:'bdown',d:()=>'처치 보상 +40%',f:st=>{st.kr*=1.4}},
 {k:'boss',r:2,n:'왕관 사냥꾼',i:'boss',d:()=>'보스·정예 새에게 공격 +40%',f:st=>{st.bf.db+=.4},ok:st=>st.d.boss||!!STG_CH[st.d.c].E},
 {k:'free',r:2,n:'공짜 둥지',i:'nest',d:()=>'다음에 짓는 타워 1개(벽 빼고) 값을 돌려받음',f:st=>{st.bf.fr++}},
 {k:'intr',r:2,n:'이자 통장',i:'medal',d:()=>'웨이브를 막을 때마다 가진 돈의 8% (최대 150G)',f:st=>{st.bf.ii+=.08}},
 {k:'dmg2',r:3,n:'전설의 부리',i:'hard',d:()=>'모든 공격 +25%',f:st=>{st.bf.dm+=.25}},
 {k:'inc2',r:3,n:'황금 둥지',i:'gold',d:()=>'인컴 +18 (4초마다)',f:(st,p)=>{p.income+=18}},
 {k:'luck',r:3,n:'행운의 알',i:'feather',d:()=>'반반 확률: +700G 또는 +150G',f:(st,p)=>{const g=Math.random()<.5?700:150;p.gold+=g;if(!S.sim)stT(`${si('feather')} 행운의 알: +${g}G${g>500?' 대박!':''}`)}}];
const STG_CW={1:10,2:5,3:2},STG_CC={1:'#94a3b8',2:'#38bdf8',3:'#facc15'},STG_CN={1:'보통',2:'희귀',3:'전설'};
function stgRoll(st,p){const pool=STG_CD.filter(c=>!c.ok||c.ok(st,p)),out=[];while(out.length<3&&pool.length){const W=c=>STG_CW[c.r]*(c.r>1?1+labV('luck'):1);let s=pool.reduce((a,c)=>a+W(c),0),r=Math.random()*s,i=0;for(;i<pool.length-1;i++){r-=W(pool[i]);if(r<=0)break}out.push(pool.splice(i,1)[0].k)}st.off=out}
function stgCardOpen(){const st=S.stg,p=S.pl[0];if(!st.off)stgRoll(st,p);st.cOpen=1;
 if(STG.auto||p.cfg){stgCardPick(st.off[Math.floor(Math.random()*st.off.length)]);return}/* 시험용 AI 판은 무작위로 바로 고름 */
 const e=$('aug');if(!e){stgCardPick(st.off[0]);return}const w=st.wi+1;
 e.innerHTML=`<div class="augw stgcd"><h2>${si('star')} 카드 고르기</h2><small>웨이브 ${w} 막음! 3장 중 1장 · 이번 판에만 효과</small><div class="augl">${st.off.map(k=>{const c=STG_CD.find(x=>x.k===k);return`<button class="augc r${c.r}" data-k="${k}" style="--c:${STG_CC[c.r]}"><u>${STG_CN[c.r]}</u><i>${si(c.i)}</i><b>${c.n}</b><s>${c.d(w)}</s></button>`}).join('')}</div>${st.rr?'':`<button class="augr">${si('dice')} 다시 뽑기 (이번 판 1번)</button>`}</div>`;
 try{augOn=false}catch(x){}e.classList.add('stgdim');e.querySelectorAll('.augc').forEach(b=>b.onclick=()=>{if(e._pk)return;e._pk=1;b.classList.add('pk');e.querySelectorAll('.augc').forEach(o=>{if(o!==b)o.classList.add('no')});setTimeout(()=>{e._pk=0;e.style.display='none';e.classList.remove('stgdim');stgCardPick(b.dataset.k)},260)});const rb=e.querySelector('.augr');if(rb)rb.onclick=()=>{e.querySelectorAll('.augc').forEach(o=>o.classList.add('fo'));setTimeout(()=>{st.rr=1;st.off=null;stgRoll(st,p);stgCardOpen();e.querySelectorAll('.augc').forEach(o=>o.classList.add('fi'))},160)};e.style.display='flex';/* ✨ v26.0 제미나이 UI 검사: 배경 더 어둡게·고르면 커지며 번쩍·다시 뽑기는 뒤집기 */try{sfx('upgrade',{lv:2})}catch(x){}}
function stgCardPick(k){const st=S.stg,p=S.pl[0],c=STG_CD.find(x=>x.k===k);if(!st)return;/* 카드를 누르자마자 나가면 늦게 불려 멈추던 것 */st.cOpen=0;st.off=null;if(!c)return;c.f(st,p,st.wi+1);st.cards.push(k);if(!S.sim&&k!=='luck')stT(`${si(c.i)} ${c.n}: ${c.d(st.wi+1)}`);stgUI()}
/* 카드 효과: 공격 배율 */
(function(){const _d=dmgU;dmgU=function(u,d,...a){const st=S&&S.stg;if(st&&st.bf&&d>0&&u&&u.bp){const b=st.bf,bp=u.bp;d*=1+b.dm+(bp.t==='A'?b.da:b.dg)+((bp.boss||bp.id===STG_CH[st.d.c].E)?b.db:0)}return _d(u,d,...a)}})();
/* 카드 효과: 공짜 둥지(다음 타워 값 돌려받기) */
(function(){const _b=actBuild;actBuild=function(pid,x,y,tid,...a){const st=S&&S.stg,was=S&&S.pl[pid]&&S.pl[pid].grid[y]&&S.pl[pid].grid[y][x];const r=_b(pid,x,y,tid,...a);try{if(st&&pid===0&&st.bf.fr>0&&tid!=='wall'&&!was){const t=S.pl[0].grid[y][x];if(t&&t.bp&&t.bp.id===tid){const g=tcost(S.pl[0],TB[tid]);S.pl[0].gold+=g;t.inv=0;st.bf.fr--;if(!S.sim)stT(`${si('nest')} 공짜 둥지! +${g}G 돌려받음`)}}}catch(e){}return r}})();
/* 🖼 v25.7 새 목록은 이모티콘 대신 도감 3D 사진(필요한 새만 바로 찍음). 사진이 없으면 새 그림 아이콘 */
function stgBI(id){const k='u_'+id;if(!DXC[k])try{stgShot(id)}catch(e){}return DXC[k]?`<img class="sbi" src="${DXC[k]}" alt="">`:si('left','sbi')}
function stgShot(id){if(typeof THREE==='undefined'||(S&&S.sim))return;const u=UB[id];if(!u)return;let R=STG.r;if(!R){const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(120,120);
  const sc=new THREE.Scene();sc.add(new THREE.AmbientLight(0xffffff,.55));sc.add(new THREE.HemisphereLight(0xe0f2ff,0x6b5a3a,.6));const dl=new THREE.DirectionalLight(0xffffff,1);dl.position.set(3,-4,7);sc.add(dl);const cam=new THREE.PerspectiveCamera(30,1,.05,60);cam.up.set(0,0,1);R=STG.r={r,sc,cam}}
 const m=birdMesh3(u,0x60a5fa);try{artFx('bird',{m,b:u,dex:true})}catch(e){}m.traverse(o=>{if(o.geometry&&o.geometry.type==='PlaneGeometry')o.visible=false});R.sc.add(m);m.updateMatrixWorld(true);
 const bx=new THREE.Box3();m.traverse(o=>{if(o.isMesh&&o.visible){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();bx.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld))}});
 const c=bx.getCenter(new THREE.Vector3()),s=bx.getSize(new THREE.Vector3()),dd=Math.max(s.x,s.y,s.z*1.2)*1.75+.15;R.cam.position.set(c.x+dd*.3,c.y-dd*.82,c.z+dd*.5);R.cam.lookAt(c);R.r.render(R.sc,R.cam);
 DXC['u_'+id]=R.r.domElement.toDataURL();R.sc.remove(m);m.traverse(o=>{if(o.material)o.material.dispose()})}
/* 화면 제목(챕터 아이콘 + 이름) · 그림이 들어가는 알림 */
function stgTt(d){return `${si(STG_CH[d.c].ic)} ${d.n.replace(' 보스','')}${d.boss?` ${si('boss')}보스`:''}${d.h?' '+si('hard'):''}`}
function stT(h){try{toast(' ');const e=$('toast');if(e)e.innerHTML=h}catch(e){}}
/* 👑 v25.7 이전 판에서 이미 깬 보스도 영웅으로 열어 줌 */
(function(){try{const sv=stgSV();SV.stgB=SV.stgB||{};let ch=0;STG_CH.forEach((C,c)=>{const x=BOSSH[c];if(x&&sv[stgKey(c,STG_N-1)]&&!SV.stgB[x.id]){SV.stgB[x.id]=1;ch=1}});if(ch)svSave()}catch(e){}})();
/* 로비 버튼 */
(function(){const go=$('go');if(!go||$('stgb'))return;const b=document.createElement('button');b.id='stgb';b.className='lstg';go.parentNode.insertBefore(b,go);b.onclick=stgMenu;stgBtn();
 const ag=$('again');if(ag){const o=ag.onclick;ag.onclick=()=>{if(S&&S.stg&&STG.cur){$('end').style.display='none';if(STG.cur.mode){if(typeof modeOpen==='function'&&!modeOpen(STG.cur.mode)){try{$('home').onclick()}catch(e){}return}return modeStart(STG.cur.mode)}return stgStart(STG.cur.c,STG.cur.s,STG.cur.h)}o&&o()}}
 const hm=$('home');if(hm){const o=hm.onclick;hm.onclick=(...a)=>{const was=!!(S&&S.stg&&STG.cur&&!STG.cur.mode),r=o&&o(...a);try{$('game').classList.remove('stgm')}catch(e){}stgNight(0);if(was)setTimeout(()=>{try{stgMenu()}catch(e){}},80);return r}}
 const mn=document.querySelector('#game main');if(mn&&!$('stgB')){const e=document.createElement('div');e.id='stgB';mn.append(e);const f=document.createElement('div');f.id='stgBB';f.style.display='none';mn.append(f)}
 const sd=document.querySelector('#game .side');if(sd&&!$('stgI')){const e=document.createElement('div');e.id='stgI';sd.prepend(e)}})();
/* 🔬 v26.3 연구소 1단계(사용자 12-14 '연구소+숙련도 둘 다', 제미나이 회의 docs/meetings/2026-12-14-제미나이회의_타워성장.md): 깃털로 스테이지 전용 영구 강화.
   공통 연구 6종 × 5단계. 단계 상한 = 1 + 완주한 챕터 수(깃털만으로 끝까지 못 감). 언제든 무료 초기화. 저장 SV.lab{k:lv}, 하루 첫 승리 SV.labD.
   타워 연구·숙련도 탭은 자리만(다음 단계). 설계 전체 docs/tower_growth_ideas.md */
const RLAB=[
 {k:'atk',n:'날카로운 부리',i:'goal',p:.02,f:v=>`모든 공격 +${Math.round(v*100)}%`},
 {k:'gold',n:'비상금 둥지',i:'gold',p:40,f:v=>`시작 골드 +${v}G`},
 {k:'life',n:'튼튼한 둥지',i:'heart',p:2,f:v=>`시작 목숨 +${v}`},
 {k:'dem',n:'알뜰 철거',i:'nestx',p:.03,f:v=>`철거 환급 ${70+Math.round(v*100)}%`},
 {k:'luck',n:'행운 카드',i:'star',p:.15,f:v=>`희귀·전설 카드 확률 +${Math.round(v*100)}%`},
 {k:'fth',n:'깃털 주머니',i:'feather',p:.05,f:v=>`얻는 깃털 +${Math.round(v*100)}%`}];
const LAB_C=[20,35,60,100,160],LAB_MX=5,LAB_DAY=20;
function labSV(){SV.lab=SV.lab||{};return SV.lab}
function labLv(k){return labSV()[k]||0}
function labV(k){const L=RLAB.find(x=>x.k===k);return L?labLv(k)*L.p:0}
function labCap(){let n=0;for(let c=0;c<STG_CH.length;c++)if(SV.stgC&&SV.stgC[c])n++;return Math.min(LAB_MX,1+n)}
function labSpent(){return RLAB.reduce((a,L)=>{let s=0;for(let i=0;i<labLv(L.k);i++)s+=LAB_C[i];return a+s},0)}
function labBuy(k){const lv=labLv(k),c=LAB_C[lv];if(lv>=labCap()||SV.coins<c)return 0;SV.coins-=c;labSV()[k]=lv+1;svSave();return 1}
function labReset(){const s=labSpent();if(!s)return;SV.coins+=s;SV.lab={};svSave()}
function labMenu(fx,tab){if(tab)STG.labT=tab;const MT=STG.labT==='ms'&&typeof msTab==='function';let m=$('labm');if(!m){m=document.createElement('div');m.id='labm';m.className='ovl';document.body.append(m)}
 const cap=labCap(),sp=labSpent();
 const card=L=>{const lv=labLv(L.k),c=LAB_C[lv],mx=lv>=LAB_MX,lk=!mx&&lv>=cap,poor=!mx&&!lk&&SV.coins<c;
  return `<div class="labc${mx?' mx':''}${lk?' lk':''}${fx===L.k?' up':''}"><i>${si(L.i)}</i><div class="labt"><b>${L.n}</b><span class="labp">${[...Array(LAB_MX)].map((_,j)=>`<u class="${j<lv?'on':j<cap?'':'cl'}"></u>`).join('')}</span><small>${lv?L.f(lv*L.p):'아직 연구 안 함'}${mx?'':` <em>→ ${L.f((lv+1)*L.p)}</em>`}</small></div>${mx?`<button disabled>최고</button>`:lk?`<button disabled>${si('lock')}<small>챕터 ${cap} 완주</small></button>`:`<button data-k="${L.k}"${poor?' class="poor"':''}>${si('feather')}${c}</button>`}</div>`};
 m.innerHTML=`<div class="mbox labbox"><div class="stghd"><div class="mhd">${si('lab')} 연구소</div><button id="labx" aria-label="닫기">✕</button></div>
 <div class="labf">${si('feather')} <b>${SV.coins}</b><small>깃털</small><button id="labr"${sp?'':' disabled'}>무료 초기화</button></div>
 <div class="stgtab labtab"><button data-t="c" class="${MT?'':'on'}">공통 연구</button><button data-t="ms" class="${MT?'on':''}">숙련도</button><button disabled>타워 연구 ${si('lock')}</button></div>
 <div class="labl">${MT?'':RLAB.map(card).join('')}</div>
 <p class="labn"${MT?' style="display:none"':''}>${si('tip')} 스테이지에서만 효과가 있어요. 챕터를 완주할수록 더 높은 단계가 열려요(지금 최대 ${cap}단계). 이미 깬 스테이지도 다시 이기면 깃털을 받고, 하루 첫 승리는 +${LAB_DAY}!</p></div>`;
 m.querySelectorAll('.labc button[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(labBuy(k)){try{sfx('buy')}catch(e){}labMenu(k)}else{try{stT(`${si('feather')} 깃털이 모자라요`)}catch(e){}}});
 m.querySelectorAll('.labtab button[data-t]').forEach(b=>b.onclick=()=>labMenu(null,b.dataset.t));if(MT)msTab(m.querySelector('.labl'));$('labr').onclick=()=>{if(!confirm('연구를 모두 되돌리고 깃털을 전부 돌려받을까요?'))return;labReset();labMenu()};
 $('labx').onclick=()=>{ovl('labm',0);if($('stgm')&&$('stgm').style.display==='flex')stgMenu()};ovl('labm',1)}
