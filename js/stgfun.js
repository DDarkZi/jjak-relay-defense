/* 🎪 v33.5 스테이지 재미(사용자 12-23 '스테이지를 더 재밌게', 앞서 '타워 건설 말고 재미요소를 추가'): 챕터 장치 + 보물새.
   회의 docs/meetings/2026-12-23-스테이지재미_챕터장치.md. 스테이지(S.stg)에서만, 모드 판(d.mode)·둥지 판(NEST)에선 쉼. 8인 대전 영향 없음. 끄기 ?fun=0
   A. 챕터 장치(FUN.CH[c]) — 판 위에 있는 것을 '톡' 누르거나, 그 자리에 맞춰 길·타워를 다시 짬. 숫자만 바꾸는 규칙은 없음
      hay 1챕터 건초 볼링   : 맨 아랫줄(못 짓는 줄)의 건초를 누르면 새들이 온 길을 거꾸로 굴러 올라가며 땅 새를 싣고 감. 웨이브마다 1개
      keg 2챕터 화약통      : 웨이브마다 파도가 길 위에 화약통을 놓고 감(최대 2). 새가 옆에 왔을 때 누르면 쾅, 가까운 통도 같이 터짐
      rod 3챕터 번개탑      : 판 가운데 바위 위(못 지나가는 칸 = 공짜 벽). 천천히 충전, 다 차면 눌러서 둘레 새에게 번개. 바로 옆 6칸 타워도 5초 동안 두 배로 빨리 쏨
      sun 4챕터 햇빛 거울   : 판 가장자리. 햇빛이 곧게 뻗다가 타워·벽에 막힘. 누를 때마다 방향이 돌아감 → 빛줄기에 길을 맞추거나 길에 빛을 맞춤
   B. 보물새 — 가끔(한 판 최대 1번) 금색 새가 판 위를 지나감. 세 번 톡톡 누르면 잡혀 골드. 타워가 쏘지 않고, 놓쳐도 손해 없음(units에 넣지 않는 그림 새)
   약속: 새가 근처에 없으면 눌러도 안 쓰임(잘못 눌러도 손해 없음) · 못 지나가는 장치는 allOK로 길을 확인하고 놓음 · 카드 고르는 동안 멈춤
   시험: FUN.press(이름)로 누르기, FUN.bot=1이면 자동 시험 AI가 장치를 씀(tools/sim/funbal.js), smoke fun
   load: tension.js·shatter.js 다음 */
const FUN={on:!/[?&]fun=0/.test(location.search),bot:0,force:null,
 /* 챕터 → 장치. [뼈대, 모습]이면 뼈대(움직임·누르기)는 같고 모습과 효과가 다름 */
 CH:{0:'hay',1:'keg',2:'rod',3:'sun',4:['rod','lull'],5:['hay','snow'],6:['keg','puff'],7:['sun','fan'],8:['rod','mag'],9:['hay','moon'],10:['keg','star'],11:'sun',12:['keg','eggb'],13:['hay','fossil'],14:'rod'},
 D:{hay:{n:'건초 볼링',i:'hay',x:'톡 누르면 길을 거슬러 굴러가며 땅 새를 싣고 올라가요. 웨이브마다 1개',go:'건초를 톡! 길을 거슬러 굴러가요'},
  keg:{n:'화약통',i:'keg',x:'웨이브마다 파도가 길 위에 놓고 가요. 새가 옆에 왔을 때 톡 누르면 쾅!',go:'새가 옆에 오면 화약통을 톡!'},
  rod:{n:'번개탑',i:'rod',x:'다 차면 톡 눌러 둘레 새에게 번개! 바로 옆 6칸 타워도 잠깐 빨리 쏴요',go:'번개탑 바로 옆에 타워를 지어 두고, 다 차면 톡!'},
  sun:{n:'햇빛 거울',i:'mirror',x:'누를 때마다 빛 방향이 돌아가요. 타워와 벽은 빛을 막으니 길을 비워 둬요',go:'거울을 톡톡 돌려 빛을 새들의 길에 맞춰요'},
  lull:{n:'달빛 오르골',i:'moon',x:'달빛이 다 차면 톡! 둘레 새들이 3초 동안 쿨쿨 잠들어요',go:'달빛이 다 차면 오르골을 톡! 새들이 잠들어요'},
  snow:{n:'눈덩이',i:'ice',x:'톡 누르면 길을 거슬러 굴러가며 새를 싣고, 꽁꽁 얼려 내려놓아요. 언 새는 강타 타워로 깨요',go:'눈덩이를 톡! 새를 꽁꽁 얼려요'},
  puff:{n:'방방 구름',i:'cloud',x:'새가 구름 옆에 왔을 때 톡! 온 길로 6칸 튕겨 날아가요',go:'새가 옆에 오면 구름을 톡! 방방 튕겨요'},
  fan:{n:'무지개 선풍기',i:'fan',x:'누를 때마다 바람 방향이 돌아가요. 땅 새는 느려지고 하늘 새는 뒤로 밀려요',go:'선풍기를 톡톡 돌려 바람을 새들의 길에 맞춰요'},
  mag:{n:'오로라 자석',i:'sparkle',x:'다 차면 톡! 둘레 새를 자석 옆으로 끌어모아요. 한 번에 때리는 타워를 옆에 둬요',go:'다 차면 자석을 톡! 새들이 한곳에 모여요'},
  moon:{n:'달돌',i:'rock',x:'톡 누르면 길을 거슬러 굴러가요. 실린 새는 둥실 떠올라 잠깐 못 움직여요',go:'달돌을 톡! 새들이 둥실 떠올라요'},
  star:{n:'떨어진 별',i:'star',x:'웨이브마다 길 위에 떨어져요. 톡 누르면 터지고, 멀리 있는 별까지 이어 터져요',go:'새가 옆에 오면 별을 톡!'},
  eggb:{n:'수상한 알폭탄',i:'egg',x:'톡 누르면 쾅! 가끔 알 속에서 골드가 쏟아져요',go:'새가 옆에 오면 수상한 알을 톡!'},
  fossil:{n:'화석 바위',i:'rock',x:'톡 누르면 길을 거슬러 굴러가요. 무거워서 더 아파요',go:'화석 바위를 톡! 길을 거슬러 굴러가요'}},
 hay:{len:9,sp:7.5,d:.05,boss:.03,reach:8.5},
 keg:{R:1.45,d:.16,boss:.025,chain:3.2,max:2},
 rod:{R:2.3,T:15,d:.18,boss:.02,n:10,buff:5},
 sun:{d:.055,boss:.004,w:.42},
 /* 장치가 도와주는 만큼 새 체력을 조금 올림(같은 AI 켬·끔 비교로 맞춤, 보스는 그대로) */hk:{0:1.12,1:1.1},
 /* 모습마다 다른 피해·범위 */P:{snow:{d:.04},moon:{d:.04},fossil:{d:.12},puff:{d:0},star:{d:.2,chain:9},eggb:{d:.2},lull:{d:0,n:12},mag:{d:.04,R:3,n:12},fan:{d:0}},
 bird:{pr:.3,taps:3,life:9}};
const D6=[[[1,0],[1,0]],[[0,1],[1,1]],[[-1,1],[0,1]],[[-1,0],[-1,0]],[[-1,-1],[0,-1]],[[0,-1],[1,-1]]];/* 6방향(오른쪽부터 시계 방향), [짝수 줄, 홀수 줄] */
const funSt=()=>S&&S.stg&&S.stg.fn&&!S.stg.done?S.stg:null;
const funIn=(x,y)=>x>=0&&x<COLS&&y>=0&&y<ROWS;
const funSV=()=>{SV.fun=SV.fun||{};return SV.fun};
const funLive=u=>u.hp>0&&!(u.bur>0);
const funMh=u=>u._bmh||u.mh||u.bp.hp;
function funSay(t){try{stT(t);clearTimeout(toast.t);toast.t=setTimeout(()=>{$('toast').style.display='none'},4200)}catch(e){}}
function funPop(x,y,z,t){x=Math.max(.8,Math.min(COLS-.6,x));try{popTxt({x,y,_z:z,bp:{t:'G'}},t,'hn')}catch(e){}}
/* 크게 터지는 글자(1.4초): 몇 마리 맞혔는지 */
function funBig(x,y,z,t,c){if(S.sim||!R||!Cam)return;try{let L=FV.L;if(!L){L=FV.L=[];FV.li=0;for(let i=0;i<3;i++){const e=document.createElement('div');e.className='funP';$('cv').parentNode.appendChild(e);L.push(e)}}const e=L[FV.li++%3],v=new THREE.Vector3(x,BH-y,z).applyMatrix4(Sc.matrixWorld).project(Cam),el=R.domElement,w=el.clientWidth;e.innerHTML=t;e.style.color=c||'#ffd23f';e.className='funP';e.style.left=Math.max(78,Math.min(w-190,(v.x*.5+.5)*w))+'px';e.style.top=Math.max(40,(-v.y*.5+.5)*el.clientHeight)+'px';void e.offsetWidth;e.className='funP on'}catch(e){}}
function funSfx(k){if(!S.sim)try{sfx(k)}catch(e){}}
/* 뼈대 k의 값에 모습 v의 값을 덮어쓴 것 */
const funP=(f,q)=>{const v=FUN.P[f.v];return v&&v[q]!=null?v[q]:FUN[f.k][q]};
/* 한 번에 많이 잡을수록 덤 골드(4마리부터) → 기다렸다 누르는 맛 */
function funPay(st,n){if(n<4)return 0;const g=n*(4+st.d.c),p=S.pl[0];p.gold+=g;p.earn=(p.earn||0)+g;funSfx('fun_coin');return g}
const funTx=(t,n,g)=>`${t}<br>${n}마리${g?` <small>+${g}G</small>`:''}`;
function funShake(a){FV.sk=S.t;FV.sa=a}
function funPath(p){return bfs(p.grid,COLS>>1,0)||[]}

/* ---------- 놓기 ---------- */
/* 못 지나가는 장치(번개탑·거울): 벽처럼 칸을 차지. dune 표시 = 팔기·강화·보스 기술 대상에서 빠짐(stage.js), dt 아주 크게 = 안 사라짐 */
function funSolid(p,k,x,y,v){v=v||k;const t=mk(Object.assign({},TB.wall,{n:FUN.D[v].n,sn:FUN.D[v].n,c:0,_fun:v}));t.inv=0;t.dune=1;t.dt=1e9;t.fun=k;p.grid[y][x]=t;if(allOK(p.grid))return true;p.grid[y][x]=null;return false}
function funInit(st){const p=S.pl[0],q=FUN.force||FUN.CH[st.d.c],k=Array.isArray(q)?q[0]:q,v=Array.isArray(q)?q[1]:q;st.fn={k,v,t:0,uses:0,hot:0,ut:0};const f=st.fn;if(!k)return;
 const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
 if(k==='hay'){f.x=R(1,COLS-2);f.y=ROWS-1;f.on=1}
 else if(k==='keg')f.L=[];
 else if(k==='rod'||k==='sun'){for(let i=0;i<40;i++){const x=k==='rod'?R(2,COLS-3):(Math.random()<.5?0:COLS-1),y=k==='rod'?R(5,ROWS-7):R(5,ROWS-6);if(Math.hypot(cellX(x,y)-cellX(COLS>>1,ROWS>>1),cellY(y)-cellY(ROWS>>1))<1.2)continue;/* 영웅이 처음 서는 자리는 비움 */if(!p.grid[y][x]&&funSolid(p,k,x,y,v)){f.x=x;f.y=y;break}}
  if(f.x==null){st.fn.k=null;return}
  if(k==='rod')f.ch=.35;else{f.dir=f.x?3:0;f.an=null;funBeam(st,p)}}}
/* 보물새: 한 판에 많아야 1번, 안 나온 판이 이어지면 조금씩 잘 나옴 */
function funBirdInit(st){const d=st.d,s=funSV(),nW=d.W.length,pr=FUN.bird.pr+.15*(s.m||0);if((!d.c&&d.s<2)||nW<3)return;/* 1-2는 첫 영웅만: 보물새는 1-3부터 */
 if(Math.random()>=pr){if(!S.sim&&!STG.auto){s.m=(s.m||0)+1;svSave()}return}if(!S.sim&&!STG.auto){s.m=0;svSave()}
 const hi=nW-(d.boss?2:1);let wi=1+Math.floor(Math.random()*Math.max(1,hi-1));if(st.tn&&st.tn.wi===wi)wi=wi>1?wi-1:wi+1;st.tb={wi,dl:4+Math.random()*4,g:60+15*d.c}}

/* ---------- 한 걸음(판 시간) ---------- */
function funTick(st,dt){const f=st.fn,p=S.pl[0],k=f.k;f.t+=dt;
 if(f.wi!==st.wi){f.wi=st.wi;if(st.wi>=0)funWave(st,p)}
 if((f.ut-=dt)<=0){f.ut=.2;f.hot=funHot(st,p);if(k==='sun')funBeam(st,p);
  if(f.hot&&!S.sim&&!STG.auto&&k!=='sun'&&!f.told){f.told=1;const s=funSV();if((s[f.v]||0)<1)funSay(`${si(FUN.D[f.v].i)} ${FUN.D[f.v].go}`)}}
 if(k==='hay')funRoll(st,p,dt);
 else if(k==='keg'){for(const o of f.L){if(o.fu!=null&&(o.fu-=dt)<=0)funBoom(st,p,o)}f.L=f.L.filter(o=>!o.x_)}
 else if(k==='rod'){const t=p.grid[f.y][f.x];if(!t||t.fun!=='rod'){f.k=null;return}
  if(f.ch<1&&(st.q.length||p.units.length)){f.ch=Math.min(1,f.ch+dt/FUN.rod.T);if(f.ch>=1)funSfx('fun_full')}
  if(f.bf>0){f.bf-=dt;for(const[x,y]of funNb(f.x,f.y)){const q=p.grid[y][x];if(q&&q.bp&&!q.dune&&q.cd>0&&!(q.dis>0))q.cd-=dt}}}
 else if(k==='sun')funSun(st,p,dt);
 if(st.tb)funBirdTick(st,dt);
 if(FUN.bot)funBot(st,p,dt)}
const funNb=(x,y)=>NBR[y&1].map(([a,b])=>[x+a,y+b]).filter(([a,b])=>funIn(a,b));
/* 웨이브가 시작될 때 */
function funWave(st,p){const f=st.fn;f.told=0;
 if(f.k==='hay'&&!f.on&&!f.r){f.on=1;f.x=1+Math.floor(Math.random()*(COLS-2));f.pop=S.t}
 if(f.k==='keg'){f.wv=S.t;funSfx(f.v==='keg'?'fun_wave':'fun_gold');const pa=funPath(p);f.L.forEach(o=>{if(!pa.some(q=>Math.hypot(cellX(q.x,q.y)-cellX(o.x,o.y),cellY(q.y)-cellY(o.y))<1.1))funKegPut(p,f,o)});/* 길이 바뀌어 외딴 통은 새 길 위로 */if(f.L.length<FUN.keg.max){const o={};if(funKegPut(p,f,o))f.L.push(o)}}
 if(f.k==='rod'&&!S.sim&&!STG.auto&&!st.wi&&!funSV()[f.v])funSay(`${si(FUN.D[f.v].i)} ${FUN.D[f.v].go}`);
 if(f.k==='sun'&&!S.sim&&!STG.auto&&!st.wi&&!(funSV()[f.v]>1))funSay(`${si(FUN.D[f.v].i)} ${FUN.D[f.v].go}`)}
function funKegPut(p,f,o){const pa=funPath(p).filter(q=>q.y>=3&&q.y<=ROWS-3&&!p.grid[q.y][q.x]&&!f.L.some(z=>z!==o&&Math.hypot(z.x-q.x,z.y-q.y)<2));if(!pa.length)return false;const q=pa[Math.floor(pa.length*(.15+.7*Math.random()))];o.x=q.x;o.y=q.y;o.t0=S.t+.35;o.fu=null;return true}
/* 지금 누르면 먹히는지(근처에 새가 있는지) */
function funHot(st,p){const f=st.fn,k=f.k;if(!k||st.wi<0)return 0;
 if(k==='hay'){f.tg=null;if(!f.on)return 0;const A=p.units.filter(u=>funLive(u)&&u.bp.t==='G'&&!(u.fl>0)&&u.path&&u.path.length-u.pi<=FUN.hay.len);if(!A.some(u=>u.path.length-u.pi<=FUN.hay.reach))return 0;
  /* 가장 많은 새를 만나는 길로(가장 뒤쪽 새의 남은 길을 거꾸로) */let b=-1;for(const u of A.slice(-14)){const R=u.path.slice(Math.max(0,u.pi-1));let n=0;for(const o of A)if(R.some(q=>Math.hypot(cellX(q.x,q.y)-o.x,cellY(q.y)-o.y)<.8))n++;const v=n+(u.path.length-u.pi)*.01;if(v>b){b=v;f.tg=u;f.cn=n}}return f.tg?1:0}
 if(k==='keg'){let n=0;for(const o of f.L){o.cn=S.t>o.t0&&o.fu==null?p.units.filter(u=>funLive(u)&&Math.hypot(u.x-cellX(o.x,o.y),u.y-cellY(o.y))<FUN.keg.R).length:0;o.hot=o.cn>0;if(o.hot)n++}return n}
 if(k==='rod'){f.cn=f.ch>=1?funRodL(p,f).length:0;return f.cn?1:0}
 return 0}
const funRodL=(p,f)=>{const X=cellX(f.x,f.y),Y=cellY(f.y);return p.units.filter(u=>funLive(u)&&Math.hypot(u.x-X,u.y-Y)<=funP(f,'R')).slice(0,funP(f,'n'))};

/* ---------- 누르기 ---------- */
/* 판 칸 (x,y)를 눌렀을 때 장치가 받으면 true. force면 새가 없어도 씀(시험) */
function funTap(x,y){const st=funSt();if(!st||S.cdn>0||over||view!==0||st.cOpen)return false;const f=st.fn,p=S.pl[0],k=f.k;if(!k)return false;
 if(k==='hay'){if(!f.on||f.r||y!==f.y||Math.abs(x-f.x)>1)return false;return funUse(st,p)}
 if(k==='keg'){const o=f.L.find(o=>o.x===x&&o.y===y&&o.fu==null);if(!o)return false;if(!o.hot&&sel)return false;/* 타워를 짓는 중이고 새가 없으면 짓게 둠(통은 옆으로 옮겨 감) */return funUse(st,p,o)}
 if(f.x!==x||f.y!==y)return false;return funUse(st,p)}
function funUse(st,p,o){const f=st.fn,k=f.k,ob=o||f;f.hot=funHot(st,p);sel=null;insp=null;try{ui()}catch(e){}
 const wait=t=>{ob.wg=S.t;funSfx('fun_no');funPop(cellX(ob.x,ob.y),cellY(ob.y),1,t);return true};
 if(k==='hay'){if(!f.hot)return wait('새가 오면 톡!');return funHayGo(st,p)}
 if(k==='keg'){if(!o.hot)return wait('새가 옆에 오면!');o.fu=.12;funDone(st);return true}
 if(k==='rod'){if(f.ch<1)return wait(`충전 ${Math.floor(f.ch*100)}%`);if(!f.hot)return wait('새가 가까이 오면!');return funZap(st,p)}
 if(k==='sun'){const V=funDirs(p,f);if(!V.length)return wait('빛이 막혔어요');let d=f.dir;for(let i=1;i<=6;i++){const n=(f.dir+i)%6;if(V.includes(n)){d=n;break}}f.dir=d;f.wg=S.t;funBeam(st,p);funSfx('fun_turn');try{haptic(12)}catch(e){}funDone(st);return true}
 return false}
function funDone(st){st.fn.uses++;if(S.sim||STG.auto||FUN.bot)return;const s=funSV(),k=st.fn.v;if((s[k]||0)<5){s[k]=(s[k]||0)+1;svSave()}}
FUN.press=function(){const st=funSt();if(!st)return false;const f=st.fn,p=S.pl[0];if(f.k==='keg'){funHot(st,p);const o=f.L.find(o=>o.hot)||f.L[0];return !!o&&funTap(o.x,o.y)}return funTap(f.x,f.y)};
/* 피해: 그 새 최대 체력의 비율(보스는 아주 작게) */
function funHit(u,f,z){const d=u.bp.boss?(funP(f,'d')?FUN[f.k].boss:0):funP(f,'d');return d?dmgU(u,Math.max(1,funMh(u)*d),z)||0:0}

/* 칸에서 입구(첫 줄)까지 거슬러 올라가는 길 */
function funUp(p,x,y){const q=[[x,y]],par={},seen=new Set([x+','+y]);for(let i=0;i<q.length;i++){const[a,b]=q[i];if(b===0){const o=[];let c=q[i];while(c){o.unshift({x:c[0],y:c[1]});c=par[c[0]+','+c[1]]}return o}for(const[n,m]of funNb(a,b)){const k=n+','+m;if(seen.has(k)||p.grid[m][n])continue;seen.add(k);par[k]=[a,b];q.push([n,m])}}return[]}
/* ① 건초 볼링 */
function funHayGo(st,p){const f=st.fn,u=f.tg,H=FUN.hay,R=[];let x=f.x;const end=u.path[u.path.length-1];while(x!==end.x){x+=Math.sign(end.x-x);R.push({x,y:f.y})}
 for(let i=u.path.length-1;i>=0;i--){const q=u.path[i];if(q.y===f.y&&R.length&&R[R.length-1].x===q.x&&R[R.length-1].y===q.y)continue;R.push(q)}{const e=R[R.length-1];if(e)R.push(...funUp(p,e.x,e.y).slice(1))}/* 새들이 온 길을 마저 거슬러 */
 /* 아래쪽을 지나 길 위로 H.len칸까지, 첫 줄 앞에서 멈춤 */let n=R.findIndex(q=>q.y<f.y);n=Math.min(R.length,(n<0?0:n)+H.len);const L=R.slice(0,n).filter(q=>q.y>0);if(!L.length)return false;
 f.on=0;f.r={L,i:0,x:cellX(f.x,f.y),y:cellY(f.y),got:[],rot:0,h:0,n:0};funDone(st);funSfx('fun_roll');try{haptic([20,30,20])}catch(e){}return true}
function funRoll(st,p,dt){const f=st.fn,r=f.r;if(!r)return;let s=FUN.hay.sp*dt;while(s>0&&r.i<r.L.length){const q=r.L[r.i],tx=cellX(q.x,q.y),ty=cellY(q.y),d=Math.hypot(tx-r.x,ty-r.y);if(d>1e-6)r.h=Math.atan2(-(ty-r.y),tx-r.x);if(d<=s){r.x=tx;r.y=ty;r.i++;s-=d;r.rot+=d}else{r.x+=(tx-r.x)/d*s;r.y+=(ty-r.y)/d*s;r.rot+=s;s=0}}
 for(const u of p.units){if(!funLive(u)||u.bp.t!=='G'||u.fl>0||r.got.includes(u)||(r.bs||[]).includes(u)||Math.hypot(u.x-r.x,u.y-r.y)>1.25/* .95면 옆 출구로 갈라진 새를 놓쳐 '톡! ×5'인데 3마리만 실림(30번 중 9번) */)continue;funHit(u,f);r.n++;funSfx('fun_bonk');
  if(u.bp.boss){(r.bs=r.bs||[]).push(u);u.stun=Math.max(u.stun||0,.8);funPop(u.x,u.y,1.6,'퍽!');continue}r.got.push(u);if(r.got.length<=3)r.got.length===1&&funPop(u.x,u.y,1.4,'데굴!')}
 r.got=r.got.filter(u=>u.hp>0&&p.units.includes(u));r.got.forEach((u,i)=>{const a=r.rot*1.6+i*2.4;u.x=r.x+Math.cos(a)*.52;u.y=r.y+Math.sin(a)*.42;u.stun=Math.max(u.stun||0,.25)});
 if(r.i>=r.L.length){const q=r.L[r.L.length-1];r.got.forEach((u,i)=>{const c=r.L[Math.max(0,r.L.length-1-(r.got.length-1-i))],np=p.grid[c.y][c.x]?null:bfs(p.grid,c.x,c.y);u.x=cellX(c.x,c.y);u.y=cellY(c.y);if(np){u.path=np;u.pi=0}u.stun=Math.max(u.stun||0,.9);if(f.v==='snow'){u.stun=Math.max(u.stun,2);try{shtIce(p,u,2)}catch(e){}}else if(f.v==='moon'&&!u.fl){u.fl=1.6;u.fpop=0;u.fsrc='egg'}});/* 길 위에 한 칸씩 흩어져 잠깐 어지러움 → 다시 줄지어 걸음 */f.r=null;f.last=r.n;
  const g=funPay(st,r.n);if(!S.sim){funSfx('fun_straw');funShake(.07);funFx(f.v==='hay'?'straw':f.v,q.x,q.y);if(r.n)funBig(cellX(q.x,q.y),cellY(q.y)-.9,1,r.n>=4?funTx('스트라이크!',r.n,g):r.n>1?`${r.n}마리 데굴!`:'데굴!')}}}
/* ② 화약통 */
function funBoom(st,p,o){const f=st.fn,X=cellX(o.x,o.y),Y=cellY(o.y);o.x_=1;let n=0;for(const u of p.units){if(!funLive(u)||Math.hypot(u.x-X,u.y-Y)>FUN.keg.R)continue;n++;funHit(u,f);if(u.bp.boss)u.stun=Math.max(u.stun||0,.4);else if(f.v==='puff')funBoing(p,u);else{if(u.bp.t==='G')kbU(u,1,true);u.stun=Math.max(u.stun||0,.5)}}
 f.last=n;let ch=0;for(const q of f.L)if(q!==o&&!q.x_&&q.fu==null&&Math.hypot(cellX(q.x,q.y)-X,cellY(q.y)-Y)<=funP(f,'chain')){q.fu=.28;ch=1}
 f.cs=(o.ch?f.cs||0:0)+n;const lucky=f.v==='eggb'&&Math.random()<.3?40+8*st.d.c:0;if(lucky)p.gold+=lucky;const g=ch?0:funPay(st,f.cs);/* 이어 터지면 마릿수를 모두 더해 마지막에 덤 골드 */
 if(!S.sim){const pf=f.v==='puff';funSfx(pf?'fun_boing':'fun_boom');funFx(pf?'puff':f.v==='star'?'star':'boom',o.x,o.y);funShake(pf?.05:.13);funBig(X,Y-1.1,1,lucky?`알 속에 골드!<br>+${lucky}G`:o.ch?funTx(pf?'방방방!':'연쇄 폭발!',f.cs,g):(pf?'방방!':'쾅!')+(n>1?` ${n}마리${g?`<br><small>+${g}G</small>`:''}`:''),o.ch?'#ff9a3c':0);try{haptic(o.ch?[60,30,90]:60)}catch(e){}}f.L.forEach(q=>{if(q.fu===.28)q.ch=1})}
/* 방방 구름: 온 길로 6칸 튕겨 날아가 둥실 떠 있다 내려옴 */
function funBoing(p,u){if(u.bp.t!=='G'){u.y=Math.max(cellY(0),u.y-2);u.stun=Math.max(u.stun||0,.4);return}const c=nearCell(u.x,u.y),L=funUp(p,c.x,c.y),q=L[Math.min(L.length-1,6)];if(!q)return;const np=bfs(p.grid,q.x,q.y);if(!np)return;u.x=cellX(q.x,q.y);u.y=cellY(q.y);u.path=np;u.pi=0;if(!(u.fl>0)){u.fl=.9;u.fpop=0;u.fsrc='egg'}}
/* ③ 번개탑 */
function funZap(st,p){const f=st.fn,L=funRodL(p,f);f.ch=0;f.bf=FUN.rod.buff;f.z=S.t;f.zl=L.map(u=>[u.x,u.y,u.bp.t==='A'?1.4:.4]);if(f.v!=='rod')f.bf=0;L.forEach(u=>{funHit(u,f,1);const bs=u.bp.boss;if(f.v==='lull'){u.stun=Math.max(u.stun||0,bs?.6:3)}else if(f.v==='mag'){if(!bs)funPull(p,f,u)}else if(!bs)u.stun=Math.max(u.stun||0,.5)});f.last=L.length;funDone(st);const g=funPay(st,L.length);
 if(!S.sim){if(f.v!=='rod'){f.zl=f.v==='mag'?f.zl:[];funSfx(f.v==='lull'?'fun_lull':'fun_mag');funRing(f);L.slice(0,6).forEach(u=>funPop(u.x,u.y,u.bp.t==='A'?1.9:1.3,f.v==='lull'?'쿨쿨':'끌려간다!'));funBig(cellX(f.x,f.y),cellY(f.y)-1.7,1,funTx(f.v==='lull'?'쿨쿨쿨…':'철컥!',L.length,g),f.v==='lull'?'#d8c8ff':'#8dffce');return true}funShake(.1);funSfx('fun_zap');try{haptic([40,20,70])}catch(e){}L.slice(0,4).forEach((u,i)=>{try{PXS.play('lightning/lightning-strike',u.x,BH-u.y,0,{fit:1.7,delay:i*.05})}catch(e){}});const tw=funNb(f.x,f.y).filter(([x,y])=>{const q=p.grid[y][x];return q&&q.bp&&!q.dune&&q.bp.id!=='wall'});funBig(cellX(f.x,f.y),cellY(f.y)-1.7,1,L.length>1?funTx('번쩍!',L.length,g):'번쩍!');tw.forEach(([x,y])=>{try{artFx('evolve',{x:cellX(x,y),y:BH-cellY(y),lv:1,b:{col:0xfacc15}})}catch(e){}})}return true}
/* 자석: 바로 옆 빈칸으로 끌어당김 */
function funPull(p,f,u){let b=null,bd=1e9;for(const[x,y]of funNb(f.x,f.y)){if(p.grid[y][x]||y<1)continue;const d=Math.hypot(cellX(x,y)-u.x,cellY(y)-u.y);if(d<bd){bd=d;b={x,y}}}if(!b)return;if(u.bp.t==='G'){const np=bfs(p.grid,b.x,b.y);if(!np)return;u.path=np;u.pi=0}u.x=cellX(b.x,b.y)+(Math.random()-.5)*.2;u.y=cellY(b.y);u.stun=Math.max(u.stun||0,1.2)}
/* ④ 햇빛 거울 */
function funRay(p,x,y,d){const L=[];for(let i=0;i<20;i++){const[a,b]=D6[d][y&1];x+=a;y+=b;if(!funIn(x,y)||p.grid[y][x])break;L.push([x,y])}return L}
function funDirs(p,f){const o=[];for(let d=0;d<6;d++)if(funRay(p,f.x,f.y,d).length)o.push(d);return o}
function funBeam(st,p){const f=st.fn;f.B=funRay(p,f.x,f.y,f.dir);const e=f.B.length?f.B[f.B.length-1]:[f.x,f.y];f.ex=cellX(e[0],e[1]);f.ey=cellY(e[1]);const V=funDirs(p,f);f.nx=null;for(let i=1;i<6;i++){const d=(f.dir+i)%6;if(V.includes(d)){f.nx=funRay(p,f.x,f.y,d);break}}/* 다음에 누르면 갈 방향 */}
function funSun(st,p,dt){const f=st.fn,t=p.grid[f.y][f.x];if(!t||t.fun!=='sun'){f.k=null;return}if((f.st=(f.st||0)-dt)>0)return;f.st=.25;const ax=cellX(f.x,f.y),ay=cellY(f.y),vx=f.ex-ax,vy=f.ey-ay,l2=vx*vx+vy*vy;f.n=0;if(l2<.01)return;
 for(const u of p.units){if(!funLive(u))continue;const k=Math.max(0,Math.min(1,((u.x-ax)*vx+(u.y-ay)*vy)/l2));if(Math.hypot(u.x-ax-vx*k,u.y-ay-vy*k)>FUN.sun.w)continue;f.n++;u._sun=S.t;if(f.v==='fan'){if(!u.bp.boss){if(u.bp.t==='A')u.y=Math.max(cellY(0),u.y-.2);else if(!im(u,'slow'))u.slow=Math.max(u.slow||0,.5)}}else{const h=u.hp;dmgU(u,Math.max(1,funMh(u)*(u.bp.boss?FUN.sun.boss:FUN.sun.d))*.25,0,'dot');if(h>0&&u.hp<=0){const g=6+st.d.c;p.gold+=g;if(!S.sim)funPop(u.x,u.y,1.3,`노릇노릇! +${g}G`)}}
  if(!S.sim&&!u._hot){u._hot=1;if(S.t-(f.pt||-9)>1.2){f.pt=S.t;funPop(u.x,u.y,u.bp.t==='A'?1.9:1.2,f.v==='fan'?'휘이잉~':'앗 뜨거!');funSfx(f.v==='fan'?'fun_wind':'fun_sizz')}}}}

/* ---------- 보물새 ---------- */
function funBirdTick(st,dt){const b=st.tb;if(b.done)return;if(b.t==null){if(st.wi!==b.wi)return;if((b.dl-=dt)>0)return;b.t=0;b.n=0;b.sx=Math.random()<.5?1:-1;b.y0=cellY(3+Math.floor(Math.random()*3));b.id=(STG_CH[st.d.c].A||['pigeon'])[0];funSfx('fun_gold');if(!S.sim&&!STG.auto&&!funSV().tb)funSay(`${si('gold')} 보물새다! 톡톡 세 번 누르면 잡혀요`)}
 b.t+=dt;const k=b.t/FUN.bird.life;if(b.c!=null){if((b.c-=dt)<=0)b.done=1;return}if(k>=1){b.done=1;return}
 {const w=COLS/2-.75,e=Math.max(0,1-Math.min(k,1-k)*12);b.x=COLS/2+.25-b.sx*(Math.cos(k*Math.PI*3)*w+(k<.5?1:-1)*e*2.2)};b.y=b.y0+k*(cellY(ROWS-6)-b.y0)+Math.sin(b.t*2.4)*.35;b.vx=b.sx*Math.sin(k*Math.PI*3)}
FUN.pet=function(){const st=funSt(),b=st&&st.tb;if(!b||b.t==null||b.done||b.c!=null)return false;b.n++;b.hit=S.t;const p=S.pl[0],end=b.n>=FUN.bird.taps,g=end?b.g+12*Math.max(0,st.wi):15;p.gold+=g;p.earn=(p.earn||0)+g;b.got=(b.got||0)+g;
 if(end)b.c=.7;else b.t=Math.min(FUN.bird.life*.98,b.t+.12);
 if(!S.sim){funSfx(end?'fun_jack':'fun_coin');try{haptic(end?[30,20,30,20,80]:15)}catch(e){}end?funBig(b.x,b.y-.6,1.5,`잡았다!<br>+${g}G`):funPop(b.x,b.y,2.2,`+${g}G`);if(end){try{artFx('hatch',{u:{x:b.x,y:b.y,gold:1}})}catch(e){}stT(`${si('gold')} 보물새를 잡았어요! 모두 +${b.got}G`)}if(!STG.auto){funSV().tb=1;svSave()}}
 return true};

/* 자동 시험 AI가 쓰는 손(밸런스 재기용): 사람처럼 늦게·완벽하지 않게 */
function funBot(st,p,dt){const f=st.fn;f.bt=(f.bt??1)-dt;if(f.bt>0)return;f.bt=.6+Math.random()*.6;
 if(f.k==='hay'&&f.hot){const L=f.tg.path.length-f.tg.pi;if(L<=4)FUN.press()}
 else if(f.k==='keg'){for(const o of f.L)if(o.hot&&p.units.filter(u=>funLive(u)&&Math.hypot(u.x-cellX(o.x,o.y),u.y-cellY(o.y))<FUN.keg.R).length>=2){funTap(o.x,o.y);break}}
 else if(f.k==='rod'&&f.hot&&funRodL(p,f).length>=3)FUN.press();
 else if(f.k==='sun'&&st.wi>=0&&(f.bw||-1)!==st.wi){f.bw=st.wi;const pa=new Set(funPath(p).map(q=>q.x+','+q.y));let b=f.dir,bv=-1;for(const d of funDirs(p,f)){const v=funRay(p,f.x,f.y,d).filter(([x,y])=>pa.has(x+','+y)).length;if(v>bv){bv=v;b=d}}if(b!==f.dir){f.dir=b;f.uses++;funBeam(st,p)}}
 const b=st.tb;if(b&&b.t>0&&!b.done&&Math.random()<.5)FUN.pet()}

/* ---------- 그림 ---------- */
const FV={g:null,k:null,st:null,s:{}};
const _fm={},fMat=(c,o)=>{const k=c+JSON.stringify(o||{});return _fm[k]||(_fm[k]=new THREE.MeshLambertMaterial(Object.assign({color:c},o||{})))},fBas=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,depthWrite:false,side:THREE.DoubleSide});
const fOut=()=>_fm.ol||(_fm.ol=new THREE.MeshBasicMaterial({color:0x14100c,side:THREE.BackSide}));
/* 부품 하나 + 굵은 검은 외곽선 */
function fAdd(g,geo,c,pos,rot,sc,o){const m=new THREE.Mesh(geo,o&&o.mat||fMat(c,o&&o.e?{emissive:o.e}:null));m.position.set(...(pos||[0,0,0]));if(rot)m.rotation.set(...rot);if(sc)m.scale.set(...sc);g.add(m);if(!(o&&o.no)){geo.computeBoundingSphere();const r=geo.boundingSphere.radius,ol=new THREE.Mesh(geo,fOut());ol.scale.setScalar(1+.045/Math.max(.08,r));m.add(ol)}return m}
const fCyl=(a,b,h,n)=>new THREE.CylinderGeometry(a,b,h,n||18),fSph=(r)=>new THREE.SphereGeometry(r,18,14),fTor=(R,r)=>new THREE.TorusGeometry(R,r,8,24);
function fShade(g,r){const m=new THREE.Mesh(new THREE.CircleGeometry(r,20),fBas(0x000000,.28));m.position.set(.05,-.05,.035);g.add(m);return m}
function fHexRing(c,a,b,op){const m=new THREE.Mesh(new THREE.RingGeometry(a,b,6,1),fBas(c,op));m.rotation.z=Math.PI/6;m.renderOrder=3;return m}
/* 동그란 끝면에 소용돌이(건초)·불꽃 표시(화약통 뚜껑) */
function fTex(k){if(fTex.m&&fTex.m[k])return fTex.m[k];/* 한 번 그린 그림은 계속 씀(전엔 판마다 새로 그려 쌓였음) */const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');if(k==='hay'){x.fillStyle='#f6c944';x.fillRect(0,0,128,128);x.strokeStyle='#a8650f';x.lineWidth=7;x.lineCap='round';x.beginPath();for(let a=0;a<Math.PI*7;a+=.15){const r=4+a*2.55;x.lineTo(64+Math.cos(a)*r,64+Math.sin(a)*r)}x.stroke()}
 else if(k==='straw'){x.fillStyle='#f2bd35';x.fillRect(0,0,128,128);for(let i=0;i<190;i++){x.strokeStyle=['#ffe27a','#cf9222','#f9d154','#e0a526'][i%4];x.lineWidth=1.5+i%2;const a=i*37%128,b=i*71%128,q=i*2.4;x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.cos(q)*9,b+Math.sin(q)*16);x.stroke()}}
 else{x.fillStyle='#ffd23f';x.fillRect(0,0,128,128);x.fillStyle='#1b1512';x.beginPath();x.arc(64,72,30,0,7);x.fill();x.strokeStyle='#1b1512';x.lineWidth=9;x.beginPath();x.moveTo(78,46);x.quadraticCurveTo(88,26,104,30);x.stroke();x.fillStyle='#ef4444';x.beginPath();x.arc(104,28,12,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(54,62,8,0,7);x.fill()}
 return(fTex.m=fTex.m||{})[k]=new THREE.CanvasTexture(c)}
const FMK={
 hay(){const g=new THREE.Group(),b=new THREE.Group();g.add(b);b.name='roll';const w=new THREE.MeshLambertMaterial({map:fTex('straw')}),e=new THREE.MeshLambertMaterial({map:fTex('hay')}),geo=fCyl(.4,.4,.62,24);const m=fAdd(b,geo,0,[0,0,0],[0,0,Math.PI/2],null,{mat:[w,e,e]});
  [-.17,.17].forEach(x=>fAdd(b,fCyl(.415,.415,.06,24),0xb3541e,[x,0,0],[0,0,Math.PI/2],null,{no:1}));/* 삐죽 튀어나온 지푸라기 */for(let i=0;i<16;i++){const a=i*2.39,s=i%2?1:-1;fAdd(b,new THREE.BoxGeometry(.2,.035,.035),i%3?0xffe27a:0xcf9222,[s*(.3+.05*(i%3)),Math.cos(a)*.38,Math.sin(a)*.38],[0,s*.5+a,a],null,{no:1})}return g},
 keg(){const G=new THREE.Group(),g=new THREE.Group();G.add(g);g.rotation.x=-.8;g.position.set(0,-.2,.06);fShade(G,.4);const X=[Math.PI/2,0,0];fAdd(g,new THREE.LatheGeometry([[0,0],[.25,0],[.32,.18],[.34,.3],[.32,.42],[.25,.6],[0,.6]].map(q=>new THREE.Vector2(q[0],q[1])),20),0xe5322d,[0,0,.04],X);
  [.13,.47].forEach(z=>fAdd(g,fTor(.315,.035),0x2b2f3a,[0,0,.04+z],null,null,{no:1}));fAdd(g,fCyl(.24,.24,.03,20),0,[0,0,.65],X,null,{mat:[fMat(0xffd23f),new THREE.MeshLambertMaterial({map:fTex('keg')}),fMat(0xffd23f)]});
  const s=fAdd(g,fSph(.07),0xfff3b0,[.22,.05,.78],null,null,{e:0xffa800});s.name='spark';fAdd(g,fCyl(.02,.02,.2,6),0x8b5a2b,[.17,.03,.71],[1.2,0,-.9],null,{no:1});return G},
 rod(){const G=new THREE.Group(),g=new THREE.Group();G.add(g);g.rotation.x=-.85;g.position.set(0,-.3,.1);fShade(G,.46);const X=[Math.PI/2,0,0];[[0,-.02,.13,.36],[-.24,.1,.1,.2],[.25,.08,.1,.19],[.1,-.27,.09,.18],[-.15,-.24,.08,.16]].forEach((q,i)=>fAdd(g,new THREE.DodecahedronGeometry(q[3],0),i%2?0x7c8798:0x98a3b3,[q[0],q[1],q[2]],[i,i*2,i],[1,1,.8]));
  fAdd(g,fCyl(.06,.1,1,12),0xc2703a,[0,0,.75],X);[0,1,2].forEach(i=>{const r=fAdd(g,fTor(.2-.02*i,.055),0x3b4252,[0,0,.52+i*.23],null,null,{mat:new THREE.MeshLambertMaterial({color:0x3b4252})});r.name='c'+i});
  const b=fAdd(g,fSph(.19),0,[0,0,1.36],null,null,{mat:new THREE.MeshLambertMaterial({color:0x55607a})});b.name='ball';return G},
 sun(){const g=new THREE.Group();fShade(g,.42);const X=[Math.PI/2,0,0];fAdd(g,fCyl(.3,.38,.16,8),0xc98a4b,[0,0,.1],X);fAdd(g,fCyl(.07,.09,.34,10),0x8b5a2b,[0,0,.32],X);const h=new THREE.Group();h.name='head';h.position.z=.62;g.add(h);
  const t=new THREE.Group();t.rotation.y=.62;h.add(t);const R=[0,0,0];fAdd(t,fTor(.35,.075),0xffb020,[0,0,0],R);fAdd(t,fCyl(.34,.34,.05,28),0x7fd4f5,[0,0,.02],X,null,{no:1,e:0x0b3a52});const s=fAdd(t,new THREE.PlaneGeometry(.12,.42),0,[-.06,.05,.05],[0,0,-.5],null,{no:1,mat:fBas(0xffffff,.85)});s.renderOrder=4;
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2;fAdd(t,new THREE.ConeGeometry(.07,.17,8),0xffd23f,[Math.cos(a)*.5,Math.sin(a)*.5,0],[0,0,a-Math.PI/2])}return g}};
/* 같은 뼈대, 다른 모습 */
Object.assign(FMK,(()=>{const X=[Math.PI/2,0,0];
 const ball=(c,f)=>()=>{const g=new THREE.Group(),b=new THREE.Group();g.add(b);b.name='roll';fAdd(b,new THREE.IcosahedronGeometry(.43,c.d),c.c,null,null,null,c.e?{e:c.e}:null);f(b);return g};
 const dots=(b,c,L,o)=>L.forEach(q=>{const v=new THREE.Vector3(q[0],q[1],q[2]).normalize(),m=fAdd(b,new THREE.CylinderGeometry(q[3],q[3],.03,12),c,v.clone().multiplyScalar(.415).toArray(),null,null,{no:1});m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v);if(o)o(m)});
 const base=(c1,c2)=>{const G=new THREE.Group(),g=new THREE.Group();G.add(g);g.rotation.x=-.85;g.position.set(0,-.3,.1);fShade(G,.46);[[0,-.02,.13,.36],[-.24,.1,.1,.2],[.25,.08,.1,.19],[.1,-.27,.09,.18],[-.15,-.24,.08,.16]].forEach((q,i)=>fAdd(g,new THREE.DodecahedronGeometry(q[3],0),i%2?c1:c2,[q[0],q[1],q[2]],[i,i*2,i],[1,1,.8]));return[G,g]};
 const lit=c=>({mat:new THREE.MeshLambertMaterial({color:c})}),D=[[1,.2,.3,.13],[-.6,.8,.2,.1],[.1,-1,.4,.15],[.3,.1,1,.14],[-.5,-.4,-.8,.12],[-1,-.1,.4,.1],[.5,.7,-.6,.13],[.2,-.6,-.9,.09]];
 return{snow:ball({d:2,c:0xf4fbff},b=>dots(b,0xb9e3ff,D)),moon:ball({d:1,c:0xe6e9f2,e:0x4a4f66},b=>dots(b,0x8f98ad,D)),
 fossil:ball({d:1,c:0xb98d58},b=>D.slice(0,5).forEach(q=>{const v=new THREE.Vector3(q[0],q[1],q[2]).normalize();[.15,.09].forEach(R=>{const m=fAdd(b,fTor(R,.028),0xf2e2c0,v.clone().multiplyScalar(.42).toArray(),null,null,{no:1});m.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),v)})})),
 puff(){const G=new THREE.Group();fShade(G,.42);const g=new THREE.Group();G.add(g);g.position.z=.3;[[0,0,0,.3],[-.27,.02,-.03,.21],[.27,.02,-.03,.21],[-.12,.17,.02,.22],[.14,.17,.02,.2]].forEach(q=>fAdd(g,fSph(q[3]),0xffffff,[q[0],q[1],q[2]],null,null,{e:0x24313d}));[-.09,.09].forEach(x=>fAdd(g,fSph(.035),0x1b1512,[x,-.1,.27],null,null,{no:1}));[-.17,.17].forEach(x=>fAdd(g,fSph(.04),0xff9ec0,[x,-.15,.21],null,null,{no:1}));fAdd(g,new THREE.TorusGeometry(.05,.014,6,10,Math.PI),0x1b1512,[0,-.12,.28],[0,0,Math.PI],null,{no:1});return G},
 star(){const G=new THREE.Group();fShade(G,.4);const h=new THREE.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.2:.4;h[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const ge=new THREE.ExtrudeGeometry(h,{depth:.12,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:2});ge.center();fAdd(G,ge,0xffd93a,[0,0,.25],[-.25,0,0],null,{e:0x6b4a00});[-.08,.08].forEach(x=>fAdd(G,fSph(.035),0x1b1512,[x,0,.38],null,null,{no:1}));return G},
 eggb(){const G=new THREE.Group(),g=new THREE.Group();G.add(g);g.rotation.x=-.8;g.position.set(0,-.2,.06);fShade(G,.38);fAdd(g,fSph(.31),0xfff1d0,[0,0,.36],null,[1,1,1.28]);[[.2,-.2,.4,.08],[-.2,-.18,.5,.07],[0,-.29,.25,.07],[.1,-.2,.66,.05]].forEach(q=>fAdd(g,fSph(q[3]),0x9b4de0,[q[0],q[1],q[2]],null,null,{no:1}));fAdd(g,fCyl(.02,.02,.18,6),0x8b5a2b,[.05,0,.82],[1.2,0,-.5],null,{no:1});const s=fAdd(g,fSph(.07),0xfff3b0,[.12,.03,.92],null,null,{e:0xffa800});s.name='spark';return G},
 lull(){const[G,g]=base(0x5b4a8a,0x7767ad);fAdd(g,fCyl(.26,.3,.26,16),0x3e2f6b,[0,0,.42],X);fAdd(g,fTor(.28,.04),0xffd23f,[0,0,.54],null,null,{no:1});[0,1,2].forEach(i=>{const r=fAdd(g,fSph(.08),0,[(i-1)*.24,-.2,.62+(i===1?.04:0)],null,null,lit(0x3b4252));r.name='c'+i});const h=new THREE.Shape();h.absarc(0,0,.3,-2.2,2.2,false);h.absarc(.16,0,.24,1.95,-1.95,true);const ge=new THREE.ExtrudeGeometry(h,{depth:.09,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1,curveSegments:16});ge.center();const b=fAdd(g,ge,0,[0,0,1.12],[Math.PI/2-.35,0,Math.PI*0],null,lit(0x7a86a0));b.name='ball';return G},
 mag(){const[G,g]=base(0x2f6b63,0x4a9387);[0,1,2].forEach(i=>{const r=fAdd(g,fTor(.21-.02*i,.05),0,[0,0,.42+i*.14],null,null,lit(0x3b4252));r.name='c'+i});const u=fAdd(g,new THREE.TorusGeometry(.26,.095,8,18,Math.PI),0xe5322d,[0,0,.98],[Math.PI/2,0,Math.PI]);[-.26,.26].forEach(x=>{fAdd(g,fCyl(.095,.095,.18,12),0xe5322d,[x,0,1.06],X);fAdd(g,fCyl(.1,.1,.12,12),0xf1f5f9,[x,0,1.2],X)});const b=fAdd(g,new THREE.OctahedronGeometry(.13,0),0,[0,0,1.3],null,null,lit(0x7a86a0));b.name='ball';return G},
 fan(){const G=new THREE.Group();fShade(G,.42);fAdd(G,fCyl(.28,.36,.16,8),0x6d5bd0,[0,0,.1],X);fAdd(G,fCyl(.07,.09,.34,10),0x4338a0,[0,0,.32],X);const h=new THREE.Group();h.name='head';h.position.z=.62;G.add(h);const t=new THREE.Group();t.rotation.y=-.55;h.add(t);const bl=new THREE.Group();bl.name='bl';t.add(bl);[0xef4444,0xf59e0b,0xfacc15,0x22c55e,0x3b82f6,0xa855f7].forEach((c,i)=>{const q=new THREE.Group();q.rotation.x=i/6*Math.PI*2;const m=fAdd(q,fSph(.15),c,[0,.24,0],null,[.25,1.15,.75]);bl.add(q)});fAdd(t,fTor(.45,.045),0xffffff,[0,0,0],[0,Math.PI/2,0]);fAdd(t,fSph(.1),0xffd23f,[.06,0,0]);return G}}})());
/* 짧은 폭발·지푸라기 조각(그림만) */
function funFx(k,x,y){if(!FV.g||typeof THREE==='undefined')return;const X=cellX(x,y),Y=BH-cellY(y);try{if(k==='boom'){artFx('smoke',{x:X,y:Y,r:1.3,col:0x4b5563});artFx('evolve',{x:X,y:Y,lv:3,b:{col:0xff6a1a}});PXS.play('impacts/ground-slam',X,Y,0,{fit:3})}}catch(e){}
 const g=new THREE.Group();g.position.set(X,Y,.1);const P=[],n=k==='boom'?14:18;for(let i=0;i<n;i++){const a=i/n*6.283+Math.random()*.4,v=k!=='straw'?2+Math.random()*2.4:1+Math.random()*1.8,CC=({boom:[0xe5322d,0x2b2f3a],straw:[0xf6c944,0xc98a1b],snow:[0xffffff,0x9fdcff],moon:[0xd6dbe6,0x8a93a8],fossil:[0xc9a06a,0x7a5a34],puff:[0xffffff,0xd6ecff],star:[0xffe14a,0xff9a3c]})[k]||[0xf6c944,0xc98a1b],m=k==='straw'?new THREE.Mesh(FV.sw||(FV.sw=new THREE.BoxGeometry(.24,.035,.035)),fMat(CC[i%2])):new THREE.Mesh(FV.bx||(FV.bx=new THREE.BoxGeometry(.18,.1,.07)),fMat(CC[i%3?0:1]));m.userData.v=[Math.cos(a)*v,Math.sin(a)*v,2.4+Math.random()*2.4];g.add(m);P.push(m)}
 {/* 뭉게뭉게 연기(3D) */const n2=k==='boom'?8:k==='straw'?5:6,c2=({boom:[0x8d8780,0xe9e4da],straw:[0xfde9a8,0xf6d77a],snow:[0xffffff,0xd5efff],moon:[0xdfe3ee,0xb6bdd0],fossil:[0xe7cfa6,0xcaa673],puff:[0xffffff,0xe3f3ff],star:[0xffe98a,0xffb84d]})[k]||[0xffffff,0xffffff];for(let i=0;i<n2;i++){const a=i/n2*6.283+.3,m=new THREE.Mesh(FV.pg||(FV.pg=new THREE.IcosahedronGeometry(.3,2)),fMat(c2[i%2])),o=new THREE.Mesh(FV.pg,fOut());o.scale.setScalar(1.13);m.add(o);m.userData={pf:.75+.5*Math.random(),v:[Math.cos(a)*1.5,Math.sin(a)*1.5,.9+Math.random()*.7]};m.position.set(Math.cos(a)*.25,Math.sin(a)*.25,.2);m.scale.setScalar(.01);g.add(m);P.push(m)}}
 if(k==='boom'||k==='star'||k==='puff'){const Q=k==='star'?[0x2a1a02,0xff9a1f,0xffe14a,0xffffff]:k==='puff'?[0x1e4a72,0x9fd8ff,0xe6f6ff,0xffffff]:[0x2a0d02,0xf4511e,0xffb81c,0xfffbe0];const st=(n,a,b,c,op,z)=>{const h=new THREE.Shape();for(let i=0;i<n*2;i++){const q=i*Math.PI/n,r=i%2?b:a*(i%4?.86:1);h[i?'lineTo':'moveTo'](Math.cos(q)*r,Math.sin(q)*r)}const m=new THREE.Mesh(new THREE.ShapeGeometry(h),fBas(c,op));m.position.z=z;m.renderOrder=20+z*10;return m};g.userData.d=[st(11,1.12,.74,Q[0],1,.3),st(11,1,.66,Q[1],1,.33),st(11,.78,.5,Q[2],1,.36),st(9,.5,.32,Q[3],1,.39)];g.userData.d.forEach(m=>g.add(m))}
 g.userData.t=S.t;g.userData.P=P;g.renderOrder=12;Sc.add(g);(FV.fx=FV.fx||[]).push(g)}
function funFxTick(dt){FV.fx=(FV.fx||[]).filter(g=>{const a=S.t-g.userData.t;if(a>.9||a<0){Sc.remove(g);return false}g.userData.P.forEach(m=>{const v=m.userData.v;if(m.userData.pf){const e=.2+a-a*a*.5;m.position.set(v[0]*e,v[1]*e,.2+v[2]*a);m.scale.setScalar(Math.max(.01,m.userData.pf*(a<.18?a/.18:Math.pow(1-(a-.18)/.72,.7))));return}m.position.x+=v[0]*dt;m.position.y+=v[1]*dt;m.position.z=Math.max(0,m.position.z+v[2]*dt);v[2]-=9*dt;m.rotation.x+=dt*9;m.rotation.z+=dt*7;m.scale.setScalar(Math.max(.01,1-a/.9))});if(g.userData.d){const k=Math.min(1,a/.1),r=(g.userData.r||FUN.keg.R)*(.35+.75*k-(a>.1?.1*Math.min(1,(a-.1)/.1):0)),q=Math.max(0,1-Math.max(0,a-.2)/.14);g.userData.d.forEach((m,i)=>{m.scale.setScalar(Math.max(.01,r*(i===3?1-Math.min(1,a/.4)*.6:1)));m.rotation.z=a*(i%2?.5:-.3);m.material.opacity=q})}return true})}
function funClear(){if(FV.g){try{Sc.remove(FV.g)}catch(e){}}(FV.fx||[]).forEach(g=>Sc.remove(g));FV.fx=[];(FV.L||[]).forEach(e=>e.className='funP');FV.g=null;FV.st=null;FV.s={};const b=$('funB');if(b)b.style.display='none'}
function funBub(x,y,z,html){/* 장치 위 말풍선(누를 수 있을 때만). 누름은 통과 */let e=$('funB');if(!html){if(e)e.style.display='none';return}if(!e){e=document.createElement('div');e.id='funB';$('cv').parentNode.appendChild(e)}if(e._h!==html){e._h=html;e.innerHTML=html}
 const v=new THREE.Vector3(x,BH-y,z).applyMatrix4(Sc.matrixWorld).project(Cam),el=R.domElement;e.style.display='';e.style.left=Math.max(40,Math.min(el.clientWidth-40,(v.x*.5+.5)*el.clientWidth))+'px';e.style.top=((-v.y*.5+.5)*el.clientHeight)+'px'}
const funBt=n=>`${si('tapf')}<b${n>=4?' class="bg4"':''}>톡!${n>1?` ×${n}`:''}</b>`;
function funDraw(dt){if(typeof Sc!=='undefined'&&Sc){const a=S?S.t-(FV.sk??-9):9;if(a>=0&&a<.3){const q=FV.sa*(1-a/.3);Sc.position.set(Math.sin(a*90)*q,Math.cos(a*77)*q,0);FV.sm=1}else if(FV.sm){FV.sm=0;Sc.position.set(0,0,0)}}
 const st=S&&S.stg&&S.stg.fn?S.stg:null;if(!st||typeof Sc==='undefined'||!Sc||view!==0){if(FV.g)funClear();return}
 if(FV.st!==st){funClear();FV.st=st;FV.g=new THREE.Group();Sc.add(FV.g)}const f=st.fn,k=f.k,s=FV.s,G=FV.g,iX=1/XK,T=S.t,pu=.5+.5*Math.sin(T*8),nw=k?(funSV()[f.v]||0):9;let bub=null;
 const wig=o=>{const a=T-(o.wg??-9);return a>=0&&a<.4?Math.sin(a*45)*.22*(1-a/.4):0},put=(m,x,y,z,sc)=>{m.position.set(x,BH-y,z);m.scale.set((sc||1)*iX,sc||1,sc||1)};
 const ring=(id,x,y,on,c)=>{let r=s[id];if(!r){r=s[id]=fHexRing(c,.4,.52,.9);G.add(r)}r.visible=!!on;if(on){r.position.set(x,BH-y,.09);const q=1+.1*pu;r.scale.set(q*iX,q,1);r.material.opacity=.65+.35*pu}};
 if(k==='hay'){if(!s.m){s.m=FMK[f.v]();G.add(s.m);s.sh=fShade(G,.42)}const r=f.r,m=s.m,b=m.getObjectByName('roll');m.visible=s.sh.visible=!!(f.on||r);let x,y,z=.42;
  if(r){x=r.x;y=r.y;m.rotation.z=r.h-Math.PI/2;b.rotation.y=0;b.rotation.x=-r.rot/.42;z=.8+Math.abs(Math.sin(r.rot*2.2))*.14}else{x=cellX(f.x,f.y);y=cellY(f.y);const pp=T-(f.pop??-9);if(pp<.5)z+=(1-pp/.5)*(1-pp/.5)*2.4;m.rotation.z=.75+wig(f)+(f.hot?Math.sin(T*9)*.12:0);b.rotation.x=0;b.rotation.y=.75;if(f.hot)z+=Math.abs(Math.sin(T*6))*.22}
  put(m,x,y,z,r?1.5:1.18);s.sh.position.set(x+.05,BH-y-.05,.04);ring('r',cellX(f.x,f.y),cellY(f.y),f.on&&f.hot,0xfff04a);if(f.on&&f.hot)bub=[x,y-.35,1.5,funBt(f.cn)];
  /* 굴러갈 길 화살표 */if(!s.ar){s.ar=[];const q=new THREE.Shape();q.moveTo(-.2,-.12);q.lineTo(0,.13);q.lineTo(.2,-.12);q.lineTo(.2,.03);q.lineTo(0,.28);q.lineTo(-.2,.03);const ge=new THREE.ShapeGeometry(q);for(let i=0;i<7;i++){const a=new THREE.Group(),o=new THREE.Mesh(ge,fBas(0x5b2c06,.75)),c=new THREE.Mesh(ge,fBas(0xffe14a,.95));o.scale.setScalar(1.4);o.position.y=-.03;c.position.z=.01;o.renderOrder=2;c.renderOrder=3;a.add(o,c);G.add(a);s.ar.push(a)}}
  const tg=f.on&&f.hot&&f.tg&&f.tg.path?f.tg.path:null;s.ar.forEach((a,i)=>{const j=tg?tg.length-2-i:-1;a.visible=j>0;if(j>0){const q=tg[j],n=tg[j-1];a.position.set(cellX(q.x,q.y),BH-cellY(q.y),.08);a.rotation.z=Math.atan2(cellY(q.y)-cellY(n.y),cellX(n.x,n.y)-cellX(q.x,q.y))-Math.PI/2;const w=(T*7-i)%7,e=.85+.3*Math.max(0,1-Math.abs(w-.5));a.children[1].material.opacity=1;a.scale.set(e*iX,e,1)}})}
 else if(k==='keg'){s.k=s.k||[];for(let i=0;i<FUN.keg.max;i++){let m=s.k[i];if(!m){m=s.k[i]=FMK[f.v]();G.add(m)}const o=f.L[i];m.visible=!!o;ring('r'+i,o?cellX(o.x,o.y):0,o?cellY(o.y):0,o&&o.hot,0xff7a1a);if(!o)continue;const x=cellX(o.x,o.y),y=cellY(o.y),a=T-(o.t0-.35);let z=0;if(a<.6)z=Math.abs(Math.cos(a/.6*Math.PI*1.5))*(1-a/.6)*1.8;if(o.hot)z+=Math.abs(Math.sin(T*8+i))*.12;const g=o.fu!=null?1.25+.1*Math.sin(T*60):1;put(m,x,y,z,g);m.rotation.z=.3+i+wig(o);const sp=m.getObjectByName('spark');if(sp)sp.scale.setScalar(o.hot||o.fu!=null?1.2+.7*Math.sin(T*30):.55);if(o.hot&&!bub)bub=[x,y-.55,1.2,funBt(o.cn)]}
  /* 파도: 웨이브 시작 때 판을 한 번 쓸고 감 */if(f.v==='keg'){if(!s.w){s.w=new THREE.Group();[[0x38bdf8,.42,2.2,0],[0x0ea5e9,.4,1.3,-.5],[0xffffff,.8,.24,1.1]].forEach(q=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(COLS+1.4,q[2]),fBas(q[0],q[1]));m.position.set(0,q[3],q[3]*.02+.1);m.renderOrder=5;s.w.add(m)});for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.CircleGeometry(.26+.1*(i%3),14),fBas(0xffffff,.85));m.position.set((i-3)*1.15,1.1,.14);m.renderOrder=6;s.w.add(m)}G.add(s.w)}const a=(T-(f.wv??-9))/1.3;s.w.visible=a>=0&&a<1;if(s.w.visible){s.w.position.set(COLS/2+.25,(a<.5?a*2:2-a*2)*BH*.62-1,0);s.w.children.forEach((m,i)=>{if(i>2)m.position.y=1.1+Math.sin(T*9+i)*.12})}}}
 else if(k==='rod'){const t=S.pl[0].grid[f.y][f.x],m=t&&tm.get(f.y*16+f.x);if(m){if(s.m!==m){s.m=m;s.nb0=funNb(f.x,f.y).filter(q=>q[1]>0&&q[1]<ROWS-1);s.nb=s.nb||s.nb0.map(([x,y])=>{const r=fHexRing(0xfff27a,.41,.53,1),o=fHexRing(0x2b1a55,.37,.57,.75);o.rotation.z=0;o.position.z=-.01;o.renderOrder=2;r.add(o);r.position.set(cellX(x,y),BH-cellY(y),.07);r.scale.set(iX,1,1);const q=new THREE.Mesh(new THREE.CircleGeometry(.42,6),fBas(0xffd000,.5));q.rotation.z=Math.PI/6*0;q.name='fill';r.add(q);G.add(r);r.visible=f.v!=='lull';return r})}
   m.rotation.z=wig(f);for(let i=0;i<3;i++){const c=m.getObjectByName('c'+i),on=f.ch>=(i+1)/3-.001;if(c)c.material.color.setHex(on?0xffd23f:0x3b4252),c.material.emissive.setHex(on?0x7a5200:0)}const b=m.getObjectByName('ball'),fu=f.ch>=1,C=f.v==='lull'?[0xfff3b8,0x8a7430]:f.v==='mag'?[0x6bffbf,0x0f7a52]:[0xfff27a,pu>.5?0xb08a00:0x6a5200];if(b){b.material.color.setHex(fu?C[0]:0x7a86a0);b.material.emissive.setHex(fu?C[1]:0);b.scale.setScalar(fu?1.12+.14*pu:1)}
   s.nb.forEach((r,i)=>{const on=f.bf>0;r.material.opacity=on?.7+.3*Math.sin(T*18+i):.95;r.material.color.setHex(on?0xfff27a:0xfacc15)});if(f.v==='rod'){/* 두 배로 빨라진 타워: 위로 솟는 화살표 + 5초가 줄어드는 고리 */if(!s.up)s.up=s.nb.map(r=>{const g=new THREE.Group();g.userData.a=[0,1].map(()=>{const h=new THREE.Shape();[[0,.2],[.23,-.02],[.23,-.17],[0,.03],[-.23,-.17],[-.23,-.02]].forEach((q,i)=>h[i?'lineTo':'moveTo'](q[0],q[1]));const ge=new THREE.ShapeGeometry(h),b=new THREE.Mesh(ge,fBas(0x2b1a55,1)),y=new THREE.Mesh(ge,fBas(0xffe14a,1));b.scale.setScalar(1.45);b.position.y=-.005;y.position.z=.01;b.renderOrder=27;y.renderOrder=28;const q=new THREE.Group();q.add(b,y);g.add(q);return q});const c=new THREE.Mesh(new THREE.RingGeometry(.44,.58,40,1,Math.PI/2,Math.PI*2),fBas(0x4ade80,1));c.renderOrder=9;c.position.z=.06;g.userData.c=c;g.add(c);g.position.set(r.position.x,r.position.y,0);g.scale.x=iX;G.add(g);return g});
    s.up.forEach((g,i)=>{const[x,y]=s.nb0[i],t=S.pl[0].grid[y][x];g.visible=f.bf>0&&!!t&&!t.fun&&t.bp&&t.bp.d>0;if(g.visible){g.userData.c.geometry.setDrawRange(0,Math.ceil(40*f.bf/FUN.rod.buff)*6);g.userData.a.forEach((q,j)=>{const w=(T*1.6+j*.5)%1;q.position.set(0,.1+w*.75,1.5);q.scale.setScalar(Math.sin(w*Math.PI)*1.15+.01)})}})}
   ring('r',cellX(f.x,f.y),cellY(f.y),f.hot,0xfff04a);if(f.hot)bub=[cellX(f.x,f.y),cellY(f.y)-1,1.4,funBt(f.cn)]}
  /* 번개 줄기 */if(f.z!=null){const a=T-f.z;if(!s.z||s.zt!==f.z){if(s.z)G.remove(s.z);s.zt=f.z;s.z=new THREE.Group();const x0=cellX(f.x,f.y),y0=BH-cellY(f.y);(f.zl||[]).forEach(q=>{const A=new THREE.Vector3(x0,y0,1.4),B=new THREE.Vector3(q[0],BH-q[1],q[2]);[[.13,f.v==='mag'?0x064e3b:0x4c1d95,-.01],[.075,f.v==='mag'?0x6bffbf:0xffe14a,0],[.035,0xffffff,.06]].forEach(w=>{let p=A.clone();Math.sin(1);for(let i=1;i<=5;i++){const n=A.clone().lerp(B,i/5);if(i<5){n.x+=Math.sin(i*7.1+q[0]*9)*.2;n.y+=Math.cos(i*5.3+q[1]*7)*.2}const L=p.distanceTo(n),c=new THREE.Mesh(new THREE.CylinderGeometry(w[0],w[0],L,5),new THREE.MeshBasicMaterial({color:w[1],side:w[2]?THREE.BackSide:THREE.FrontSide}));c.position.copy(p).lerp(n,.5);c.position.z+=w[2];if(w[2]>0)c.renderOrder=30;c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),n.clone().sub(p).normalize());s.z.add(c);p=n}});[[.5,f.v==='mag'?0x064e3b:0x4c1d95,.75],[.42,f.v==='mag'?0x6bffbf:0xffe14a,.9],[.24,0xffffff,1]].forEach((w,i)=>{const h=new THREE.Shape();for(let j=0;j<14;j++){const an=j*Math.PI/7,R=w[0]*(j%2?.55:1);h[j?'lineTo':'moveTo'](Math.cos(an)*R,Math.sin(an)*R)}const c=new THREE.Mesh(new THREE.ShapeGeometry(h),fBas(w[1],w[2]));c.position.set(q[0],BH-q[1],q[2]+.35+i*.02);c.renderOrder=26+i;s.z.add(c)})});G.add(s.z)}s.z.visible=a<.42&&(a*24|0)%4!==3}}
 else if(k==='sun'){const t=S.pl[0].grid[f.y][f.x],m=t&&tm.get(f.y*16+f.x);if(m){const ax=cellX(f.x,f.y),ay=cellY(f.y),want=Math.atan2(-(f.ey-ay),f.ex-ax);if(f.an==null)f.an=want;let d=want-f.an;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;f.an+=d*Math.min(1,dt*14);const h=m.getObjectByName('head');if(h)h.rotation.z=f.an;m.rotation.z=0;
   if(!s.b){s.b=new THREE.Group();(f.v==='fan'?[[0x0b4a6e,.62,.4],[0x7dd3fc,.54,.6],[0xe6fbff,.18,.8]]:[[0x7a2e00,.5,.42],[0xffa51f,.42,.75],[0xfff3a0,.2,.95]]).forEach((q,i)=>{const ge=new THREE.PlaneGeometry(1,q[1]);ge.translate(.5,0,0);const p=new THREE.Mesh(ge,fBas(q[0],q[2]));p.position.z=i*.012;p.renderOrder=3+i;s.b.add(p)});s.du=[];for(let i=0;i<9;i++){const p=new THREE.Mesh(new THREE.CircleGeometry(.055,8),fBas(0xffffff,.95));p.position.z=.05;p.renderOrder=7;s.b.add(p);s.du.push(p)}s.e=new THREE.Mesh(new THREE.CircleGeometry(.4,6),fBas(0xffc23a,.7));s.e.position.z=.04;s.e.renderOrder=6;s.b.add(s.e);G.add(s.b);s.gh=[];for(let i=0;i<14;i++){const p=new THREE.Mesh(new THREE.CircleGeometry(.17,12),fBas(f.v==='fan'?0x0b4a6e:0x7a2e00,.9)),w=new THREE.Mesh(new THREE.CircleGeometry(.115,12),fBas(f.v==='fan'?0xe6fbff:0xfff3a0,1));w.position.z=.01;p.renderOrder=3;w.renderOrder=4;p.add(w);G.add(p);s.gh.push(p)}}
   /* 돌아가는 화살표(누르면 돌아간다는 표시) */if(!s.tr){s.tr=new THREE.Group();[0,1].forEach(i=>{const g=new THREE.Group();g.rotation.z=i*Math.PI;[[0x2a1a02,.075,.2],[0xffffff,.045,.13]].forEach((q,j)=>{const a=new THREE.Mesh(new THREE.RingGeometry(.62-q[1],.62+q[1],20,1,.35,1.75),fBas(q[0],1)),h=new THREE.Shape();h.moveTo(0,q[2]*1.3);h.lineTo(-q[2]*1.25,-q[2]*.75);h.lineTo(q[2]*1.25,-q[2]*.75);const t=new THREE.Mesh(new THREE.ShapeGeometry(h),fBas(q[0],1));t.position.set(.62*Math.cos(.35),.62*Math.sin(.35),0);t.rotation.z=.35+Math.PI;a.position.z=t.position.z=j*.01;a.renderOrder=t.renderOrder=22+j;g.add(a,t)});s.tr.add(g)});G.add(s.tr);s.gl=[];for(let i=0;i<14;i++){const h=new THREE.Mesh(new THREE.CircleGeometry(.52,6),fBas(f.v==='fan'?0xe6fbff:0xfff6b0,.4));h.renderOrder=2;G.add(h);s.gl.push(h)}s.fl=[];if(f.v!=='fan')for(let i=0;i<8;i++){const g=new THREE.Group();[[0x7a1d02,.2,.52],[0xff6a1a,.17,.46],[0xffe14a,.1,.28]].forEach((q,j)=>{const h=new THREE.Shape();h.moveTo(0,q[2]);h.quadraticCurveTo(q[1]*1.5,q[2]*.25,q[1]*.7,-q[1]*.6);h.quadraticCurveTo(0,-q[1]*1.2,-q[1]*.7,-q[1]*.6);h.quadraticCurveTo(-q[1]*1.5,q[2]*.25,0,q[2]);const m=new THREE.Mesh(new THREE.ShapeGeometry(h),fBas(q[0],1));m.position.z=j*.01;m.renderOrder=24+j;g.add(m)});G.add(g);s.fl.push(g)}}
   s.tr.position.set(ax,BH-ay,1.2);s.tr.rotation.z=-T*1.4;s.tr.scale.set(iX*(1+.05*pu),1+.05*pu,1);s.gl.forEach((h,i)=>{const q=f.B&&f.B[i];h.visible=!!q;if(q){h.position.set(cellX(q[0],q[1]),BH-cellY(q[1]),.06);h.scale.x=iX;h.material.opacity=.5+.25*Math.sin(T*5-i*.8)}});
   if(s.fl.length){const L=S.pl[0].units.filter(u=>u._sun!=null&&T-u._sun<.4&&u.hp>0);s.fl.forEach((g,i)=>{const u=L[i];g.visible=!!u;if(u){g.position.set(u.x+.12,BH-u.y+.42,(u.bp.t==='A'?1.7:.9));const w=.85+.2*Math.sin(T*22+i*2);g.scale.set(iX*(1.7-w)*.85,w*.85,1)}})}
   s.gh.forEach((p,i)=>{const q=f.nx&&f.nx[i];p.visible=!!q;if(q){p.position.set(cellX(q[0],q[1]),BH-cellY(q[1]),.08);p.scale.set((1+.25*Math.sin(T*5-i))*iX,1+.25*Math.sin(T*5-i),1)}});if(f.v==='fan'){const bl=m.getObjectByName('bl');if(bl)bl.rotation.x=T*14}
   const L=Math.hypot(f.ex-ax,f.ey-ay),on=f.B&&f.B.length>0;s.b.visible=on;if(on){const Le=L+.42;s.b.position.set(ax,BH-ay,.13);s.b.rotation.z=f.an;for(let i=0;i<3;i++){s.b.children[i].scale.set(Le,1+(i===1?.14*Math.sin(T*6):0),1)}s.du.forEach((p,i)=>{const q=(T*.7+i*.37)%1;p.position.x=.4+q*Le*.95;p.position.y=Math.sin(i*5+T*2)*.13;p.scale.setScalar(.6+Math.sin(q*Math.PI)*.8)});s.e.position.x=Le-.05;s.e.scale.setScalar(.8+.16*pu)}
   const q=(st.wi<0||f.uses<1)&&nw<2&&(T%4)<2.6;ring('r',ax,ay,q||T-(f.wg??-9)<.3,0xfff04a);if(q)bub=[ax,ay-.45,1.2,`${si('tapf')}<b>돌리기</b>`]}}
 /* 보물새 */const b=st.tb;if(b&&b.t!=null&&!b.done&&b.x!=null){if(!s.tb){s.tb=funGold(b.id);G.add(s.tb);s.ts=fShade(G,.34);s.tk=[];for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.CircleGeometry(.09,4),fBas(0xfff7c0,1));m.renderOrder=31;G.add(m);s.tk.push(m)}}
   const m=s.tb,c=b.c!=null?1-b.c/.7:0,h=T-(b.hit??-9),z=1.7+(h<.3?Math.sin(h/.3*Math.PI)*.6:0)+c*1.2;m.visible=true;put(m,b.x,b.y,z,(1.5+(h<.2?.4*(1-h/.2):0))*(1-c*.9));m.rotation.z=b.c!=null?c*14:-b.vx*.7+Math.sin(T*10)*.08;s.ts.position.set(b.x+.1,BH-b.y-.25,.05);s.ts.visible=!c;s.tk.forEach((q,i)=>{const p=(T*1.5+i/6)%1;q.visible=!c;q.position.set(b.x+Math.cos(i*2.1+T)*.55,BH-b.y+Math.sin(i*2.1+T*1.3)*.5-p*.3,z);q.scale.setScalar(1.3*Math.sin(p*Math.PI));q.rotation.z=T*3});
   if(b.c==null)bub=[b.x,b.y-1.15,z+.1,`${si('gold')}<b>톡톡! ${FUN.bird.taps-b.n}</b>`]}else if(s.tb){s.tb.visible=s.ts.visible=false;s.tk.forEach(q=>q.visible=false)}
 if(bub&&!over&&!(S.stg.cOpen))funBub(bub[0],bub[1],bub[2],bub[3]||`${si('tapf')}<b>톡!</b>`);else funBub();funFxTick(dt)}
/* 둘레로 퍼지는 고리(오르골·자석) */
function funRing(f){try{const c=f.v==='lull'?0xb79cff:0x4dffb5;artFx('evolve',{x:cellX(f.x,f.y),y:BH-cellY(f.y),lv:2,b:{col:c}});const g=new THREE.Group();g.position.set(cellX(f.x,f.y),BH-cellY(f.y),.15);g.userData={t:S.t,P:[],r:funP(f,'R'),d:[[0x241043,.86,1.03],[c,.89,1]].map(q=>new THREE.Mesh(new THREE.RingGeometry(q[1],q[2],48),fBas(q[0],1)))};g.userData.d.forEach((m,i)=>{m.position.z=i*.02;m.renderOrder=20+i;g.add(m)});Sc.add(g);(FV.fx=FV.fx||[]).push(g)}catch(e){}}
/* 있는 새 모양 그대로 금색으로 */
function funGold(id){const m=birdMesh3(UB[id]||UB.pigeon,0xfacc15),G0=new THREE.Color(0xc87500),G1=new THREE.Color(0xffe45c),c=new THREE.Color(),mt=new Map();
 const gold=q=>{const l=.3*q.r+.59*q.g+.11*q.b,hi=Math.max(q.r,q.g,q.b),lo=Math.min(q.r,q.g,q.b);if(hi<.16)return;if(lo>.88){q.setHex(0xffdc50);return}q.copy(G0).lerp(G1,Math.min(1,.25+l*1.1))};/* 까만 눈·외곽선과 흰자는 거의 그대로 */
 m.traverse(o=>{if(!o.isMesh)return;if(o.geometry&&o.geometry.type==='PlaneGeometry'||/^(f|bg|nbsh)$/.test(o.name)){o.visible=false;return}if(o.material&&o.material.vertexColors&&o.geometry.attributes.color){const g=o.geometry.clone(),a=g.attributes.color;for(let i=0;i<a.count;i++){c.setRGB(a.getX(i),a.getY(i),a.getZ(i));gold(c);a.setXYZ(i,c.r,c.g,c.b)}o.geometry=g;return}
  const f=q=>{if(!q||q.side===THREE.BackSide||!q.color)return q;let n=mt.get(q);if(!n){n=q.clone();gold(n.color);mt.set(q,n)}return n};o.material=Array.isArray(o.material)?o.material.map(f):f(o.material)});return m}

/* ---------- 감싸기 ---------- */
(function(){if(!FUN.on)return;
 const _i=stgInit;stgInit=function(...a){const r=_i.apply(this,a);try{const st=S&&S.stg;if(FUN.on&&st&&!st.d.mode&&!NEST&&COLS===7){funInit(st);funBirdInit(st)}}catch(e){console.error(e)}return r};
 const _k=stgMake;stgMake=function(c,...a){const d=_k.call(this,c,...a);if(FUN.on&&!d.mode){const k=FUN.hk[c]||1;if(k!==1)d.W.forEach(w=>w.g.forEach(g=>{if(g[0]!=='@boss')g[3]*=k}))}return d};
 const _t=stgTick;stgTick=function(dt,...a){const r=_t.call(this,dt,...a);try{const st=funSt();if(st&&!st.cOpen&&!(S.cdn>0)&&!over)funTick(st,dt)}catch(e){console.error(e)}return r};
 const _s=sync3;sync3=function(dt){const r=_s.apply(this,arguments);try{funDraw(dt)}catch(e){if(!FUN.er){FUN.er=1;console.error(e)}}return r};for(const k in _s)sync3[k]=_s[k];
 const _m=mkTowerMesh;mkTowerMesh=function(b,lv){return b&&b._fun&&FMK[b._fun]?FMK[b._fun]():_m(b,lv)};
 /* 화약통 자리에 지으면 통이 옆 길로 옮겨 감 */
 const _b=actBuild;actBuild=function(pid,x,y,...a){const r=_b.call(this,pid,x,y,...a);try{const st=funSt();if(st&&!pid&&st.fn.k==='keg'&&S.pl[0].grid[y]&&S.pl[0].grid[y][x])for(const o of st.fn.L)if(o.x===x&&o.y===y&&!funKegPut(S.pl[0],st.fn,o))o.x_=1}catch(e){}return r};
 /* 판 누르기: 보물새 → 장치 → 원래(타워 짓기·고르기) */
 $('cv').addEventListener('pointerdown',e=>{const st=funSt();if(!st||over||paused||st.cOpen||S.cdn>0||!Cam||view!==0)return;const rc=$('cv').getBoundingClientRect(),hr=typeof HR!=='undefined'&&st.hr?st.hr:null,px=e.clientX-rc.left,py=e.clientY-rc.top,b=st.tb;
  const at=(x,y,z)=>{const v=new THREE.Vector3(x,BH-y,z).applyMatrix4(Sc.matrixWorld).project(Cam);return Math.hypot((v.x*.5+.5)*rc.width-px,(-v.y*.5+.5)*rc.height-py)};
  if(hr&&HR.aim)return;/* 영웅을 보낼 칸을 고르는 중이면 영웅이 먼저 */
  if(b&&b.t!=null&&!b.done&&b.x!=null&&at(b.x,b.y,1.7)<34){FUN.pet();e.stopImmediatePropagation();e.preventDefault();return}
  if(!st.fn.k)return;ray.setFromCamera({x:px/rc.width*2-1,y:-(py/rc.height)*2+1},Cam);const p=new THREE.Vector3();if(!ray.ray.intersectPlane(pln,p))return;const c=nearCell(p.x/XK,BH-p.y);if(hr&&hr.koT<=0){const B=hrBoss();if(B&&B[1].some(q=>q.x===c.x&&q.y===c.y))return}/* 보스 예고 칸도 영웅이 먼저 */
  {/* 누를 수 있는 장치는 폰에서 48px 넓이로 받음 */const f=st.fn,O=f.k==='keg'?f.L.filter(o=>o.hot):f.hot||f.k==='sun'?[f]:[],o=sel?null:O.find(o=>at(cellX(o.x,o.y),cellY(o.y),0)<24);if(o){c.x=o.x;c.y=o.y;c.d=0}}
  if(c.d<.62&&funTap(c.x,c.y)){e.stopImmediatePropagation();e.preventDefault()}},true);
 /* 스테이지 정보 창: 이 챕터의 장치 한 줄 */
 const _n=stgInfo;stgInfo=function(c,...a){const r=_n.call(this,c,...a);try{const q=FUN.CH[c],D=FUN.on&&FUN.D[Array.isArray(q)?q[1]:q],e=document.querySelector('#stgP .stgpb');if(D&&e)e.insertAdjacentHTML('afterend',`<div class="stgpm funi">${si(D.i)} 장치 <b>${D.n}</b>: ${D.x}</div>`)}catch(e){}return r};
 if(typeof SFX!=='undefined'&&SFX.add){const A=(n,f)=>SFX.add(n,f);
  A('fun_roll',(H,t)=>{H.noise(t,{ft:'lowpass',f:260,f2:480,dur:1.1,v:.32,am:14});[0,.18,.36,.54,.72].forEach((d,i)=>H.tone(t+d,{type:'sine',f:95+i*12,f2:60,dur:.13,v:.26}))});
  A('fun_bonk',(H,t)=>{H.tone(t,{type:'triangle',f:520+Math.random()*180,f2:180,dur:.12,v:.2})});
  A('fun_straw',(H,t)=>{H.noise(t,{ft:'highpass',f:2600,dur:.28,v:.2});H.arp(t,[72,76,79],.06,{type:'triangle',dur:.12,v:.14})});
  A('fun_boom',(H,t)=>{H.noise(t,{ft:'lowpass',f:1500,f2:70,dur:.8,v:.42});H.tone(t,{type:'sine',f:120,f2:34,dur:.55,v:.4})});
  A('fun_wave',(H,t)=>{H.noise(t,{ft:'lowpass',f:500,f2:1800,dur:.6,v:.14});H.noise(t+.5,{ft:'lowpass',f:1600,f2:300,dur:.8,v:.12})});
  A('fun_full',(H,t)=>{H.arp(t,[76,83,88],.06,{type:'square',dur:.1,v:.07,lp:3000})});
  A('fun_zap',(H,t)=>{H.noise(t,{ft:'highpass',f:1800,dur:.16,v:.34});H.tone(t,{type:'sawtooth',f:1600,f2:90,dur:.4,v:.2,lp:3200});H.noise(t+.08,{ft:'lowpass',f:500,f2:80,dur:.7,v:.28})});
  A('fun_boing',(H,t)=>{H.tone(t,{type:'sine',f:180,f2:720,dur:.22,v:.3});H.tone(t+.2,{type:'sine',f:300,f2:900,dur:.2,v:.2})});
  A('fun_lull',(H,t)=>{H.arp(t,[84,79,76,72,76,72],.16,{type:'sine',dur:.4,v:.15})});
  A('fun_mag',(H,t)=>{H.tone(t,{type:'sawtooth',f:140,f2:420,dur:.35,v:.14,lp:1400});H.tone(t+.33,{type:'square',f:1100,f2:700,dur:.08,v:.16,lp:3000})});
  A('fun_wind',(H,t)=>{H.noise(t,{ft:'bandpass',f:500,f2:1200,dur:.5,v:.14})});
  A('fun_turn',(H,t)=>{H.tone(t,{type:'triangle',f:900,f2:1500,dur:.09,v:.16});H.tone(t+.08,{type:'sine',f:2100,dur:.18,v:.1})});
  A('fun_sizz',(H,t)=>{H.noise(t,{ft:'highpass',f:4200,dur:.22,v:.1})});
  A('fun_no',(H,t)=>{H.tone(t,{type:'triangle',f:300,f2:240,dur:.08,v:.14});H.tone(t+.1,{type:'triangle',f:300,f2:240,dur:.08,v:.14})});
  A('fun_gold',(H,t)=>{H.arp(t,[84,88,91,96],.08,{type:'triangle',dur:.16,v:.13})});
  A('fun_coin',(H,t)=>{H.tone(t,{type:'square',f:988,dur:.06,v:.08,lp:4000});H.tone(t+.06,{type:'square',f:1319,dur:.16,v:.08,lp:4000})});
  A('fun_jack',(H,t)=>{H.arp(t,[72,76,79,84,88,91,96],.05,{type:'square',dur:.12,v:.08,lp:4000});H.arp(t+.3,[96,91,96],.07,{type:'triangle',dur:.2,v:.12})})}
})();
