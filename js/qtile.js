/* ❓ v38.0 시험판: 스테이지 물음표 상자(사용자 12-25 '? 타일 시험판 만들어줘'). 회의 docs/meetings/2026-12-25-물음표상자·우세막대.md
   기본 꺼짐. 켜기 ?qt=1 (또는 ?try=1 이면 우세 막대까지 같이). 2챕터부터, 모드 판·둥지 판·8인·2인엔 없음
   규칙: 한 판에 상자 2개. 벽처럼 자리를 막고 있고, 게임 돈을 내면 열림(두 번 톡: 첫 톡은 설명만 → 잘못 눌러 돈이 나가지 않음). 안 열어도 손해 없음
   겉모습이 힌트(각각 반반): 반짝 = 골드 2배/반값 쿠폰 · 덜컹 = 골드 2배/도망 병아리 3마리(잡으면 더 벌고, 놓치면 끝) · 망치 = 공짜 타워/힘나는 땅
   제미나이 셋 모두 '돈 냈는데 함정'은 빼라고 함 → 병아리도 다 잡으면 낸 돈의 2.4배. 진짜 돈·깃털은 안 씀
   시험: QT.open(번호)로 열기, QT.bot=1이면 자동 시험 AI가 염(2면 놓기만 함)(tools/sim/qtlab.js), smoke qt. load: stgfun.js 뒤(장치 칸·그림 도구를 같이 씀) */
const QT={on:/[?&](qt|try)=1/.test(location.search),bot:0,force:null,from:1,n:2,pr:.12,g:2,chk:.8,pad:.3,
 K:{shine:{n:'반짝 상자',L:['gold','cpn'],x:'골드 2배 또는 다음 타워 반값',c:0xffc928,d:0xf08c12},
  shake:{n:'덜컹 상자',L:['gold','chk'],x:'골드 2배 또는 병아리 3마리(잡으면 골드)',c:0xf0603c,d:0xa8281a},
  ham:{n:'뚝딱 상자',L:['tow','pad'],x:'공짜 타워 또는 힘나는 땅',c:0x3f8cf0,d:0x1f4fb0}}};
const qtSt=()=>S&&S.stg&&S.stg.qt&&!S.stg.done?S.stg:null;
const qtWord=t=>{if(!S.sim)funSay(t)};
function qtInit(st){const p=S.pl[0],Q=st.qt={L:[],cp:0,ck:[],pay:Math.max(60,Math.round(st.d.gold*QT.pr/10)*10)},ks=Object.keys(QT.K).sort(()=>Math.random()-.5),R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
 for(let i=0;i<QT.n;i++)for(let j=0;j<60;j++){const x=R(0,COLS-1),y=R(4,ROWS-5),k=QT.force&&QT.force[i]||ks[i];if(p.grid[y][x]||Math.hypot(cellX(x,y)-cellX(COLS>>1,ROWS>>1),cellY(y)-cellY(ROWS>>1))<2.3/* 영웅 첫 자리 */)continue;
  if(Q.L.some(q=>Math.hypot(cellX(q.x,q.y)-cellX(x,y),cellY(q.y)-cellY(y))<3)||funNb(x,y).some(([a,b])=>p.grid[b][a]))continue;
  const t=mk(Object.assign({},TB.wall,{n:QT.K[k].n,sn:QT.K[k].n,c:0,_fun:'qt_'+k}));t.inv=0;t.dune=1;t.dt=1e9;t.fun='qt';p.grid[y][x]=t;if(!allOK(p.grid)){p.grid[y][x]=null;continue}Q.L.push({x,y,k,t,s:0});break}}
/* 상자 자리에 놓을 공짜 타워: 내 속성으로 지을 수 있는 것 중 상자값의 1~2.4배(없으면 가장 가까운 것) */
function qtTower(p,pay){const L=T.filter(b=>b.d>0&&b.id!=='wall'&&!b.cctv&&!b.pylon&&!b.carrier&&!b.hidden&&!b.n24e&&techOK(p,b)),A=L.filter(b=>b.c>=pay&&b.c<=pay*2.4);return A.length?A[Math.floor(Math.random()*A.length)]:L.sort((a,b)=>Math.abs(a.c-pay*1.6)-Math.abs(b.c-pay*1.6))[0]}
function qtOpen(st,o,f){const p=S.pl[0],Q=st.qt;if(o.s||p.gold<Q.pay)return false;p.gold-=Q.pay;o.s=1;o.t0=S.t;const L=QT.K[o.k].L,r=o.r=f||L[Math.random()<.5?0:1],X=cellX(o.x,o.y),Y=cellY(o.y);p.grid[o.y][o.x]=null;let big='',c=0;
 if(r==='gold'){const g=Q.pay*QT.g;p.gold+=g;p.earn=(p.earn||0)+g;big=`골드 2배!<br>+${g}G`}
 else if(r==='cpn'){Q.cp=Q.pay*3;Q.cx=o;big='다음 타워 반값!';qtWord(`${si('tower')} 다음에 짓는 타워가 반값이에요`)}
 else if(r==='chk'){const w=st.d.W[Math.max(0,st.wi)],hm=Math.min(...w.g.filter(q=>q[0]!=='@boss').map(q=>q[3])),b=UB.chick,h=Math.max(20,Math.round(stgHP(STG_CH[st.d.c],b,isFinite(hm)?hm:b.hp)*.8));
  for(let i=0;i<3;i++){const u=spawnAt(p,b,1,h,X+(i-1)*.3,Y,{mig:1,mh:h});if(u){u.stun=.35*i;Q.ck.push(u)}}big='병아리가 도망간다!';c='#ffb09a';qtWord(`${si('chick')} 병아리를 잡으면 한 마리에 +${qtCh(Q)}G`)}
 else if(r==='tow'){const b=qtTower(p,Q.pay),t=mkR(b,p);t.inv=0;p.grid[o.y][o.x]=t;big=`공짜 타워!<br><small>${b.n}</small>`}
 else{o.pad=1;big='힘나는 땅!';qtWord(`${si('fast')} 이 칸에 지은 타워는 30% 빨리 쏴요`)}
 refreshPaths(p);if(!S.sim){funSfx(r==='chk'?'fun_bonk':r==='gold'?'fun_jack':'fun_full');funFx('star',o.x,o.y);funBig(X,Y-1,1,big,c);try{haptic([20,30,50])}catch(e){}}Q.pk=null;return true}
const qtCh=Q=>Math.round(Q.pay*QT.chk/5)*5;
function qtTick(st,dt){const Q=st.qt,p=S.pl[0];
 for(const o of Q.L)if(o.pad){const t=p.grid[o.y][o.x];if(t&&t.bp&&!t.dune&&t.cd>0&&!(t.dis>0))t.cd-=dt*QT.pad}
 if(Q.ck.length)Q.ck=Q.ck.filter(u=>{if(u.hp<=0){const g=qtCh(Q);p.gold+=g;p.earn=(p.earn||0)+g;Q.got=(Q.got||0)+1;if(!S.sim){funPop(u.x,u.y,1.4,`+${g}G`);funSfx('fun_coin')}return false}return p.units.includes(u)});
 if(QT.bot===1){Q.bt=(Q.bt??6+Math.random()*10)-dt;if(Q.bt<=0){Q.bt=4+Math.random()*6;const o=Q.L.find(o=>!o.s);if(o&&st.wi>=0&&p.gold>=Q.pay*1.2)qtOpen(st,o)}}}
QT.open=(i,r)=>{const st=qtSt(),o=st&&st.qt.L[i||0];return !!o&&qtOpen(st,o,r)};
/* 상자를 톡: 처음은 설명, 같은 상자를 또 누르면 열기 */
QT.tap=function(o){const st=qtSt();if(!st||!o||o.s)return false;const Q=st.qt,no=t=>{o.wg=S.t;funSfx('fun_no');funPop(cellX(o.x,o.y),cellY(o.y),1.2,t);return true};sel=null;insp=null;try{ui()}catch(e){}
 if(S.cdn>0)return no('곧 시작해요');if(Q.pk!==o){Q.pk=o;Q.pt=S.t;o.wg=S.t;funSfx('fun_turn');return true}
 if(S.pl[0].gold<Q.pay)return no('골드가 모자라요');return qtOpen(st,o)};

/* ---------- 그림 ---------- */
const QV={g:null,st:null,e:[],tx:null};
function qtTex(){if(QV.tx)return QV.tx;const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d');x.font='900 150px "Black Han Sans","Jua",system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.strokeStyle='#14100c';x.lineWidth=30;x.strokeText('?',80,88);x.fillStyle='#fff';x.fillText('?',80,88);return QV.tx=new THREE.CanvasTexture(c)}
/* 재질은 부품마다 하나씩만(rmM이 재질 묶음을 못 지움) */
function qtBox(k){const G=new THREE.Group(),g=new THREE.Group();g.name='qb';fShade(G,.52);G.add(g);g.rotation.x=-.62;g.position.set(0,.06,.14);const C=QT.K[k],q=(w,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w),new THREE.MeshBasicMaterial({map:qtTex(),transparent:true,depthWrite:false}));m.position.set(x,y,z);m.renderOrder=3;return m};g.scale.setScalar(1.14);
 const W=.84,H=.72;fAdd(g,new THREE.BoxGeometry(W,W,H),C.c,[0,0,H/2]);[-1,1].forEach(s=>{fAdd(g,new THREE.BoxGeometry(.1,W+.04,.1),C.d,[s*W/2,0,H-.02],null,null,{no:1});fAdd(g,new THREE.BoxGeometry(W+.12,.1,.1),C.d,[0,s*W/2,H-.02],null,null,{no:1});fAdd(g,new THREE.BoxGeometry(.1,.1,H),C.d,[s*W/2,-W/2,H/2],null,null,{no:1})});
 if(k!=='shake')g.add(q(.86,0,-.02,H+.04));else{const f=q(.7,0,-W/2-.07,.3);f.rotation.x=Math.PI/2;g.add(f)}/* 앞면 물음표 */
 if(k==='shine'){const h=new THREE.Shape();for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/2,r=i%2?.055:.2;h[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const e=new THREE.ExtrudeGeometry(h,{depth:.05,bevelEnabled:false});e.center();[[-.5,-.36,.86],[.52,-.3,.66],[.44,.44,.9]].forEach((v,i)=>{const a=fAdd(g,e,0xfff6a8,v,null,null,{e:0xb08a10});a.name='tw'+i})}
 if(k==='shake'){/* 뚜껑을 이고 내다보는 병아리 */const h=new THREE.Group();h.name='lid';h.position.set(0,.4,H+.05);g.add(h);const l=new THREE.Group();l.rotation.x=-.5;h.add(l);fAdd(l,new THREE.BoxGeometry(W+.08,W*.8,.12),C.c,[0,-.3,.22]);const m=q(.6,0,-.3,.3);l.add(m);
  fAdd(g,fSph(.3),0xffe14a,[0,-.2,H+.02]);[-.13,.13].forEach(x=>{fAdd(g,fSph(.085),0xffffff,[x,-.44,H+.12],null,null,{no:1});fAdd(g,fSph(.055),0x14100c,[x,-.5,H+.13],null,null,{no:1})});fAdd(g,new THREE.ConeGeometry(.075,.17,8),0xff8a1f,[0,-.54,H+.02],[Math.PI,0,0])}
 if(k==='ham'){/* 비스듬히 기댄 망치: 나무 자루가 보이게 화면 쪽으로 눕힘 */const h=new THREE.Group();h.name='hm';h.position.set(.3,-.5,.12);h.rotation.set(0,0,-.55);g.add(h);fAdd(h,new THREE.BoxGeometry(.11,.62,.1),0xb06a30,[0,.2,.1]);fAdd(h,new THREE.BoxGeometry(.46,.22,.2),0xaab4c4,[0,.56,.12]);fAdd(h,new THREE.BoxGeometry(.1,.26,.23),0x6b7688,[-.2,.56,.12],null,null,{no:1})}
 return G}
for(const k in QT.K)FMK['qt_'+k]=()=>qtBox(k);
function qtEl(i,c){let e=QV.e[i];if(!e){e=QV.e[i]=document.createElement('div');$('cv').parentNode.appendChild(e)}if(e._c!==c){e._c=c;e.className=c}return e}
function qtPut(i,c,x,y,z,h,m){const e=qtEl(i,c);if(e._h!==h){e._h=h;e.innerHTML=h}const v=new THREE.Vector3(x,BH-y,z).applyMatrix4(Sc.matrixWorld).project(Cam),el=R.domElement,w=el.clientWidth;e.style.display='';e.style.left=Math.max(m,Math.min(w-m,(v.x*.5+.5)*w))+'px';e.style.top=(-v.y*.5+.5)*el.clientHeight+'px'}
function qtOff(){QV.e.forEach(e=>e&&(e.style.display='none'));if(QV.g){try{Sc.remove(QV.g)}catch(e){}QV.g=null}QV.st=null}
function qtDraw(){const st=S&&S.stg&&S.stg.qt?S.stg:null;if(!st||typeof Sc==='undefined'||!Sc||!Cam||view!==0||over){if(QV.st)qtOff();return}
 if(QV.st!==st){qtOff();QV.st=st;QV.g=new THREE.Group();Sc.add(QV.g);QV.p=[]}const Q=st.qt,N=S.t,iX=1/XK,p=S.pl[0];if(Q.pk&&(Q.pk.s||sel||insp||N-Q.pt>7))Q.pk=null;
 Q.L.forEach((o,i)=>{const X=cellX(o.x,o.y),Y=cellY(o.y);let lb=0;
  if(!o.s){const m=tm.get(o.y*16+o.x),b=m&&m.getObjectByName('qb');if(b){const a=N-(o.wg??-9),q=(N+i*1.7)%3.2;b.rotation.z=(a<.4?Math.sin(a*45)*.2*(1-a/.4):0)+(o.k==='shake'&&q<.55?Math.sin(q*52)*.13:0);b.position.z=.14+(o.k==='shake'?(q<.55?Math.abs(Math.sin(q*17))*.12:0):Math.max(0,Math.sin(N*2.2+i))*.07);const l=b.getObjectByName('lid');if(l)l.rotation.x=q<.55?-.12*Math.abs(Math.sin(q*26)):0;const h=b.getObjectByName('hm');if(h)h.rotation.z=-.55+(q<.8?Math.abs(Math.sin(q*8))*.5:0);for(let j=0;j<3;j++){const w=b.getObjectByName('tw'+j);if(w)w.scale.setScalar(.55+.65*Math.abs(Math.sin(N*2.6+j*1.1)))}}
   const ok=p.gold>=Q.pay;qtPut(i,'qtl'+(ok?'':' no'),X,Y+.72,.05,`${si('gold')}${Q.pay}`,30);lb=1}
  else if(Q.cp&&Q.cx===o&&!p.grid[o.y][o.x]){qtPut(i,'qtl cp',X,Y+.1,.2,`${si('tower')}반값`,34);lb=1}
  if(!lb&&QV.e[i])QV.e[i].style.display='none';
  /* 힘나는 땅: 초록 테 + 위로 솟는 화살표 */if(o.pad){let r=QV.p[i];if(!r){r=QV.p[i]=new THREE.Group();const bk=fHexRing(0x0c3b1c,.36,.58,.95),gr=fHexRing(0x4ade80,.4,.54,1),fl=new THREE.Mesh(new THREE.CircleGeometry(.42,6),fBas(0x22c55e,.42));gr.position.z=.01;gr.renderOrder=4;fl.rotation.z=Math.PI/6;r.add(bk,gr,fl);const h=new THREE.Shape();[[0,.22],[.24,-.02],[.24,-.18],[0,.04],[-.24,-.18],[-.24,-.02]].forEach((q,j)=>h[j?'lineTo':'moveTo'](q[0],q[1]));const ge=new THREE.ShapeGeometry(h);r.userData.a=[0,1].map(()=>{const q=new THREE.Group(),b=new THREE.Mesh(ge,fBas(0x0c3b1c,1)),y=new THREE.Mesh(ge,fBas(0xeafff0,1));b.scale.setScalar(1.45);y.position.z=.01;b.renderOrder=5;y.renderOrder=6;q.add(b,y);r.add(q);return q});r.position.set(X,BH-Y,.07);r.scale.set(iX,1,1);QV.g.add(r)}
   const t=p.grid[o.y][o.x];r.userData.a.forEach((q,j)=>{const w=(N*.9+j*.5)%1;q.position.set(t?(j?.46:-.46):0,-.26+w*.5,t?.9:.03);q.scale.setScalar((t?.5:.9)*Math.sin(w*Math.PI)+.01)})}});
 const o=Q.pk;if(o){const K=QT.K[o.k];qtPut(QT.n,'qtb',cellX(o.x,o.y),cellY(o.y)-.9,1,`<b>${K.n}</b><span>${K.x}</span><em>${p.gold>=Q.pay?`${si('tapf')}한 번 더 톡! ${Q.pay}G`:`${Q.pay}G 모으면 열려요`}</em>`,100)}else if(QV.e[QT.n])QV.e[QT.n].style.display='none'}

/* ---------- 감싸기(켜져 있을 때만 일함) ---------- */
(function(){if(typeof FUN==='undefined'||!FUN.on)return;const go=(f,w)=>{try{return f()}catch(e){if(!QT.er){QT.er=1;console.error(e)}}};
 const _i=stgInit;stgInit=function(...a){const r=_i.apply(this,a);go(()=>{const st=S&&S.stg;if(QT.on&&st&&!st.d.mode&&!NEST&&COLS===7&&st.d.c>=QT.from&&(!STG.auto||QT.bot)){qtInit(st);if(!S.sim&&!STG.auto&&!SV.qtT)setTimeout(()=>go(()=>{if(qtSt()){SV.qtT=1;svSave();funSay(`${si('help')} 물음표 상자를 톡 하면 무엇이 나올지 알려줘요`)}}),8600)}});return r};
 const _t=stgTick;stgTick=function(dt,...a){const r=_t.call(this,dt,...a);const st=qtSt();if(st&&!st.cOpen&&!(S.cdn>0)&&!over)go(()=>qtTick(st,dt));return r};
 const _b=actBuild;actBuild=function(pid,x,y,id,...a){const st=!pid&&qtSt(),g=S.pl[pid]&&S.pl[pid].grid[y],had=g&&g[x],r=_b.call(this,pid,x,y,id,...a);
  /* 반값 쿠폰: 다음 타워(벽 제외) 값의 절반을 바로 돌려줌. 공짜 둥지 카드가 먼저 쓰인 타워(inv 0)에는 안 씀 */if(st&&st.qt.cp&&!had&&id!=='wall')go(()=>{const t=g&&g[x];if(!t||!t.bp||t.bp.id!==id||!(t.inv>0))return;const q=Math.min(st.qt.cp,Math.floor(TB[id].c/2));S.pl[0].gold+=q;t.inv=Math.max(0,t.inv-q);st.qt.cp=0;if(!S.sim){funPop(cellX(x,y),cellY(y),1.4,`반값! +${q}G`);funSfx('fun_coin')}});return r};
 const _s=sync3;sync3=function(dt){const r=_s.apply(this,arguments);go(qtDraw);return r};for(const k in _s)sync3[k]=_s[k];
 const _n=stgInfo;stgInfo=function(c,...a){const r=_n.call(this,c,...a);go(()=>{const e=QT.on&&c>=QT.from&&document.querySelector('#stgP .stgpb');if(e)e.insertAdjacentHTML('afterend',`<div class="stgpm funi">${si('help')} <b>물음표 상자</b>: 골드로 열면 좋은 것이 나와요. 한 판에 2개</div>`)});return r};
 $('cv').addEventListener('pointerdown',e=>{const st=qtSt();if(!st||over||paused||st.cOpen||!Cam||view!==0)return;if(typeof HR!=='undefined'&&HR.aim)return;const rc=$('cv').getBoundingClientRect(),px=e.clientX-rc.left,py=e.clientY-rc.top;
  if(typeof hrBoss!=='undefined'&&st.hr&&st.hr.koT<=0){const B=hrBoss();if(B&&B[1].some(q=>st.qt.L.some(o=>!o.s&&o.x===q.x&&o.y===q.y)))return}
  let b=null,bd=30;for(const o of st.qt.L){if(o.s)continue;const v=new THREE.Vector3(cellX(o.x,o.y),BH-cellY(o.y),.35).applyMatrix4(Sc.matrixWorld).project(Cam),d=Math.hypot((v.x*.5+.5)*rc.width-px,(-v.y*.5+.5)*rc.height-py);if(d<bd){bd=d;b=o}}
  if(b){e.stopImmediatePropagation();e.preventDefault();go(()=>QT.tap(b))}else st.qt.pk=null},true)})();
