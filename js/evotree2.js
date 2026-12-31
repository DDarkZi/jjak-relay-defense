/* 🌳 진화 나무 넓히기(v43.0, 사용자 12-31 "진행해 유닛 트리 더 늘리고 새로운 유닛이 필요하면 만들어서 넣어줘"). 끄기 ?ev2=0(= v42.3 나무)
   회의 docs/meetings/2026-12-31-알훔치기-유닛나무회의.md. evotree.js의 표에 붙이고, 새가 하는 일은 모두 여기
   - 둥지 줄기 셋 → 넷(지킴이 n4 = 상대 땅에 안 가고 내 땅을 도는 새), 줄기마다 갈래 셋. 완성형 12 → 22
   - 물려받기 E.TR: 2·3단계 둥지의 재주를 그 뒤로 자란 둥지의 새가 모두 이어받음(어느 길로 자랐는지가 남음)
   - 5단계 합체 E.fuse: 바로 옆에 붙은 완성 둥지 둘 → 하나(한 칸이 빔). 줄기 짝마다 하나씩 10가지
   - 연구소 E.keep: 연구소를 지은 뒤에 짓거나 자란 둥지부터 새가 바뀜(먼저 지은 둥지는 그대로)
   - 뽑기·확률 없음(셋째마다, 처음 두 방처럼 정해진 순서). 두 쪽·컴퓨터 같은 규칙. 저장된 숙련도 안 읽음
   - 수치는 EV2 한곳. 새 그림은 js/evobirds.js. load: evotrait.js 다음, 시뮬(server/server.js)에도. 재기 tools/sim/treelab.js, 시험 smoke evo3 */
const EV2={on:!/[?&]ev2=0/.test(typeof location!=='undefined'?location.search:''),
 /* 물려받기 */lid:2,boost:{k:2,s:3},chick:{ev:3,hp:240},rise:.35,hide:3,cover:{R:1.4,k:.75},stop:{R:1.3,s:1,cd:4},smoke:{R:1.8,s:1,cd:4},heal:{R:1.8,k:.12},grab:2.4,relay:{R:.95,far:2.4,cd:2},doll:{hp:.3,s:2.5},
 /* 완성형·합체 */hud:{R:1.15,k:.08,n:5},esc:{see:4.5,R:.55,sp:2.2},taxi:1.7,lad:{ev:5,s:6,min:3},puff:{ev:3.5,s:3.5,hp:1000,ah:1.3},call:{ev:5,n:2,b:'crow',hp:616},zap:{ev:5,R:2.4,n:3,s:1.2},dune:{ev:3.2,s:6,min:2},ice:{ev:7,k:.12},rev:.5,
 /* 지킴이 */gd:{slow:1.2,mark:{R:1.8,s:3,k:1.3},gate:2.6,stare:1.2,lab:{a:1.25,h:1.5}}};
(function(){if(typeof EVT==='undefined'||!EVT.live||!EVT.reg||typeof EVX==='undefined'||!EV2.on||!EVT.on)return;const E=EVT,N=E.N,X=EV2,O=DUO.opp,foe=i=>i===0?O:0,live=E.live;
 /* ---------- 새 유닛 8종 ---------- U 맨 끝(온라인 번호 유지), 상점·다른 모드엔 안 나옴 */
 const NU=[
  {id:'v_relay',n:'계주 제비',c:150,hp:900,sp:2,t:'G',dm:1,inc:0,col:0x1e3a8a,x:'알을 앞에 있는 친구에게 휙 던져 넘겨요',fl:'바통을 놓친 적은 없어요. 알을 놓친 적은 두 번 있어요.'},
  {id:'v_swan',n:'경호 흑고니',c:620,hp:5200,sp:1,t:'G',dm:2,inc:0,col:0x15161c,x:'알 문 친구 옆에 붙어 대신 맞으며 함께 와요',fl:'선글라스는 밤에도 안 벗어요. 가끔 기둥에 부딪혀요.'},
  {id:'v_taxi',n:'콜택시 에뮤',c:480,hp:3800,sp:1.5,t:'G',dm:2,inc:0,col:0xfacc15,x:'알 문 친구를 등에 태우고 빠르게 돌아와요',fl:'기본요금은 알 하나. 심야 할증은 알 두 개.'},
  {id:'v_ladder',n:'사다리차 황새',c:420,hp:2600,sp:1.2,t:'G',dm:2,inc:0,col:0xf1f5f9,x:'타워 위에 사다리를 걸쳐 잠깐 지름길을 만들어요',fl:'이사는 자신 있는데 자기 집은 아직 못 구했어요.'},
  {id:'v_doll',n:'바람 인형',c:20,hp:700,sp:.1,t:'G',dm:0,inc:0,col:0xf43f5e,x:'타워를 속이는 가짜 새예요. 알은 못 물어요',fl:'개업 축하합니다! 오늘만 흔들흔들.'},
  {id:'v_sentry',n:'호루라기 참새',c:0,hp:1,sp:2.6,t:'G',dm:0,inc:0,col:0xa16207,x:'내 땅을 돌며 도둑을 콕콕 쪼아요',fl:'호루라기 소리는 큰데 몸이 작아서 아무도 못 찾아요.'},
  {id:'v_skua',n:'압수 도둑갈매기',c:0,hp:1,sp:4,t:'A',dm:0,inc:0,col:0x6b4f3a,x:'도둑이 문 알을 부리에서 낚아채 둥지로 돌려놓아요',fl:'도둑 출신이라 도둑 마음을 잘 알아요.'},
  {id:'v_shoe',n:'째려보는 넓적부리황새',c:0,hp:1,sp:1.6,t:'G',dm:0,inc:0,col:0x7b8fa8,x:'둥지 앞에 서서 처음 온 도둑을 째려봐 얼려요',fl:'화난 거 아니에요. 원래 이렇게 생겼어요.'}];
 NU.forEach(u=>{u.hidden=1;u.ev2=1;u.ic='';try{u.el=document.createElement('button');u.el.style.display='none'}catch(e){}UB[u.id]=u;try{NM[u.id]=[u.n,u.fl,u.n]}catch(e){}});U.push(...NU);
 /* ---------- 이 나무에서만 쓰는 몸 ---------- 원래 새의 그림에 이 판 체력·값을 입힘: [체력, 잡으면 주는 값, 빠르기, 알 수, 더] */
 const B=E.B={},BD={
  s_bunting:[520,90,1.5,1],v_relay:[640,150,2,1],s_tit:[560,110,1.3,1],s_cormorant:[1700,420,1.1,1],v_swan:[5600,620,1,2],v_taxi:[3800,480,1.5,2],s_booby:[900,260,1.4,1],v_ladder:[2600,420,1.2,2],s_frigate:[3400,420,1.6,2],v_doll:[700,20,.1,1],
  s_redstart:[470,90,1.8,1],s_quetzal:[800,150,2.1,1],starbro0:[620,110,1.6,1],s_nightjar:[1500,420,1.4,1],m_kingf:[4300,620,1.3,2],m_andes:[3200,480,1.7,2],hatch_wind:[800,260,1.7,1],m_swift:[2200,420,1.8,2],s_bop:[2000,420,1.3,2],
  hatch_fire:[650,90,1.3,1],hatch_dino:[1150,150,1.6,1],hatch_ice:[850,110,1.1,1],s_sandgrouse:[2100,420,1,1],s_hornbill:[6500,620,.85,2],m_rrun:[4600,480,1.3,2],hatch_dark:[1150,260,1.2,1],s_lammergeier:[3400,420,1,2],s_hoatzin:[2800,420,1,2],
  n_oxp:[430,90,1.6,1],e_guide:[800,150,1.9,1],hatch_thunder:[600,110,1.4,1],s_oyster:[1500,420,1.2,1],n_spoon:[4400,620,1,2],m_bittern:[3200,480,1.4,2],e_flop:[800,260,1.4,1],n_cuck:[2200,420,1.5,2],m_snowpet:[1900,420,1.2,2],
  roadrunner:[1,0,4,1],m_secretary:[1,0,3,1],m_puffin:[1,0,3.4,1],m_ibis:[1,0,3.4,1],
  b_nightowl:[13000,1500,1,3],b_sunking:[10500,1500,1,3],b_stormking:[12000,1500,1,3],b_astro:[12000,1500,.8,3,{over:1}],b_vulture:[13000,1500,1.05,3],b_gyr:[12500,1500,1,3],m_fulmar:[9500,1500,1.2,3],m_ptarm:[13500,1500,.85,3],m_kite:[9500,1500,1.2,3],m_condor:[1,0,2.4,1]};
 const OFF={mega:0,boss:0,tr:null,tw:null,dd:null,rs:null,chg:0,wk:null,zap:0,smn:0,revive:0,stealth:0,talk:null,hop:null,que:null,cuk:null,flock:0,hits:0,robo:0,shield:0,count:1,dodge:0,heal:0,rage:0,imm:null,zz:null,tnt:null,gd2:0,ev2:1};const GS={v_sentry:.86,roadrunner:1,m_secretary:1.12,m_puffin:1,m_ibis:1,v_skua:1.02,v_shoe:1.18,m_condor:1.45,v_doll:.92};
 for(const id in BD){const[h,c,sp,eg,o]=BD[id];if(!UB[id])continue;B[id]=Object.assign(Object.create(UB[id]),OFF,{hp:h,c,sp,dm:eg>2?9:eg>1?2:1,eg,bs:GS[id]||Math.max(.75,Math.min(1.5,.62+.4*Math.log10(Math.max(100,h)/100)))},o)}const DA=Object.assign(Object.create(B.v_doll),{t:'A'});/* 나는 새가 띄운 인형은 하늘에(같은 타워가 속게) */
 /* 1G당 체력 한도(js/eggtune.js)는 이미 여기서 체력을 정했으니 안 씀 */{const f=EGT.k0;EGT.k0=b=>b.ev2&&b!==UB[b.id]?1:f(b)}
 {const f=EGW.want;EGW.want=function(u){const b=u.bp;return b.ev2&&b.eg?Math.max(b.eg,u.eve||0):f.apply(this,arguments)}}
 /* ---------- 나무에 붙이기 ---------- */
 const add=(id,n,x,b,c,s,up,o)=>{N[id]=Object.assign({k:'n',n,x,b,c,s,up:up||[]},o)};
 N.nk.up=['n1','n2','n3','n4'];N.n1.up=['n11','n12','n13'];N.n2.up=['n21','n22','n23'];N.n3.up=['n31','n32','n33'];
 add('n13','이어달리기 둥지','알을 앞 친구에게 넘김','s_bunting',3,7,['n131','n132']);add('n131','계주 선수촌','멀리 있는 친구에게 휙','v_relay',2,5.4);add('n132','옹기종기 둥지','뭉칠수록 단단해짐','s_tit',4,7);
 add('n23','호위 둥지','알 문 친구를 감쌈','s_cormorant',1,6,['n231','n232']);add('n231','경호실','대신 맞으며 함께 옴','v_swan',1,8.6);add('n232','콜택시 차고','알 문 친구를 태워 옴','v_taxi',1,9);
 add('n33','장난감 둥지','쓰러지며 인형을 남김','s_booby',1,8,['n331','n332']);add('n331','사다리차 둥지','타워 위로 지름길','v_ladder',1,12);add('n332','풍선 공장','가짜로 타워를 속임','s_frigate',1,7.5);
 /* 지킴이: mx 한 둥지에 몇 마리 · s 다시 나오는 초 · e 몇 번 쪼면 쉬러 감 · d 한 번 아픔 · cd 쪼는 초 · md 하는 일 */
 add('n4','지킴이 둥지','내 땅을 돌며 지킴','v_sentry',1,6,['n41','n42'],{gd:{md:'peck',mx:1,s:6,e:8,d:75,cd:1}});
 add('n41','순찰대 둥지','도둑을 빨리 쫓음','roadrunner',1,6,['n411','n412'],{gd:{md:'peck',mx:1,s:5,e:10,d:190,cd:.8}});
 add('n42','구조대 둥지','떨어진 알을 주워 옴','m_ibis',1,6,['n421','n422'],{gd:{md:'save',mx:1,s:5,e:9,d:110,cd:1}});
 add('n411','킥수리 도장','도둑을 뒤로 걷어참','m_secretary',2,6,[],{gd:{md:'kick',mx:2,s:6,e:9,d:420,cd:1.5}});
 add('n412','조명탄 발사대','숨은 새도 1.3배 아픔','m_puffin',2,6,[],{gd:{md:'mark',mx:2,s:6,e:9,d:190,cd:1.6}});
 add('n421','알 압수반','부리에서 알을 낚아챔','v_skua',1,14,[],{gd:{md:'snatch',mx:1,s:13,e:1,d:300,cd:1}});
 add('n422','문지기 초소','둥지 앞에서 째려봄','v_shoe',1,6,[],{gd:{md:'gate',mx:1,s:5,e:14,d:520,cd:1.2}});
 /* 합체: 줄기 짝 → [이름, 한 줄, 새, 재주] */
 E.C.n[4]=4000;E.ks[4]=1;E.st5=10;
 const Z=E.Z={11:['밤의 여왕 궁전','부하를 계속 부름','b_nightowl','call'],22:['태양왕 신전','한 번 되살아남','b_sunking','rev'],33:['폭풍왕 요새','타워 셋을 멈춤','b_stormking','zap'],12:['우주 기지','미로를 뛰어넘음','b_astro',''],13:['모래폭풍 사막','타워 위로 길을 냄','b_vulture','dune'],23:['얼음 왕궁','얼음 보호막','b_gyr','ice'],
  44:['콘도르 경비대','크고 센 지킴이','m_condor','',{md:'kick',mx:2,s:4,e:16,d:900,cd:1.3}],14:['후투티 망루','공격하며 지킴','m_fulmar','call',{md:'peck',mx:1,s:5,e:12,d:480,cd:.8}],24:['뇌조 성채','버티며 지킴','m_ptarm','ice',{md:'kick',mx:1,s:5,e:12,d:620,cd:1.4}],34:['솔개 봉화대','방해하며 지킴','m_kite','zap',{md:'mark',mx:1,s:5,e:12,d:420,cd:1.4}]};
 for(const k in Z){const[n,x,b,a,gd]=Z[k];add('z'+k,n,x,b,1,E.st5,[],{z:1,st:5,pa:'',id:'z'+k,ab:a,gd})}
 E.reg();E.keep=1;E.zp=.5;
 /* 연구소마다 바뀌는 새(재주는 둥지 것이라 그대로): 지킴이·합체는 새가 안 바뀌고 E.gk로 세짐 */
 const AL={a:{n13:['s_redstart',3,7],n131:['s_quetzal',2,4.6],n132:['starbro0',4,6.5],n23:['s_nightjar',1,6],n231:['m_kingf',1,9],n232:['m_andes',1,9],n33:['hatch_wind',1,8],n331:['m_swift',1,12],n332:['s_bop',1,12]},
  h:{n13:['hatch_fire',3,7],n131:['hatch_dino',2,4.6],n132:['hatch_ice',4,6.5],n23:['s_sandgrouse',1,6],n231:['s_hornbill',1,9],n232:['m_rrun',1,9],n33:['hatch_dark',1,8],n331:['s_lammergeier',1,12],n332:['s_hoatzin',1,12]},
  s:{n13:['n_oxp',3,7],n131:['e_guide',2,4.6],n132:['hatch_thunder',4,6.5],n23:['s_oyster',1,6],n231:['n_spoon',1,9],n232:['m_bittern',1,9],n33:['e_flop',1,8],n331:['n_cuck',1,12],n332:['m_snowpet',1,12]}};
 for(const l in AL)Object.assign(E.ALT[l],AL[l]);
 /* 새가 바뀌어도 하는 일은 같으니 카드 한 줄은 그 둥지의 것 */{const f=E.ds;E.ds=function(p,id,t){return AL.a[id]?N[id].x:f.apply(this,arguments)}}
 /* 물려받는 재주의 짧은 말(전체 나무·둥지 설명) */
 E.TR={n1:'떨어뜨린 알을 곁 친구가 주움',n2:'처음 두 방을 막음',n3:'처음 만난 타워를 1초 멈춤',n4:'쪼인 새가 느려짐',n11:'셋째마다 병아리가 뒤이음',n12:'나와서 3초 동안 2배 빠름',n13:'알을 앞 친구에게 넘김',n21:'한 번 벌떡 일어남',n22:'알 물면 3초 숨음',n23:'곁의 알 문 친구가 덜 아픔',n31:'쓰러지며 타워를 1초 멈춤',n32:'쓰러지며 곁 친구 치료',n33:'쓰러지며 인형을 남김',n41:'지킴이가 더 빨리 쪼음',n42:'떨어진 알을 주워 옴'};
 const AB={n131:'relay',n132:'hud',n231:'esc',n232:'taxi',n331:'lad',n332:'puff'};for(const k in Z)AB['z'+k]=Z[k][3];
 /* 둥지가 지닌 재주 모음. 합체는 두 줄기의 첫 재주 */const TS={};
 E.trs=id=>TS[id]||(TS[id]=new Set(N[id].z?['n'+id[1],'n'+id[2]]:E.line(id).filter(i=>E.TR[i])));
 /* ---------- 합체 ---------- */
 E.mates=(p,x,y)=>{const a=E.of(p.grid[y]&&p.grid[y][x]);if(!a||N[a].st!==4||N[a].k!=='n')return[];const o=[];for(const m of E.near(p,x,y)){if(N[m.id].st!==4)continue;const z='z'+[a[1],m.id[1]].sort().join('');if(!o.some(q=>q.z===z))o.push({x:m.x,y:m.y,z,from:m.id})}return o};
 E.fuse=(p,x,y,z)=>{const m=E.mates(p,x,y).find(q=>q.z===z);if(!m||!p.alive||S.cdn>0||over)return false;const c=E.cost(p,z);if(p.gold<c)return false;const t=p.grid[y][x],u=p.grid[m.y][m.x],n=E.mk(p,z);n.inv=t.inv+u.inv+c;n.lu=p.ev.ul;n.popT=S.t;p.grid[y][x]=n;p.grid[m.y][m.x]=null;p.gold-=c;p.ev.sp.n+=c;p.ev.zn=(p.ev.zn||0)+1;E.scan(p);refreshPaths(p);return true};
 E.fuseAI=p=>{const F=p.ev.L.filter(l=>l.q.st===4);for(const l of F){const m=E.mates(p,l.x,l.y);if(!m.length)continue;if(p.gold<E.C.n[4])return p.units.some(u=>u.egb)?0:-1;return E.fuse(p,l.x,l.y,m[0].z)?1:0}return 0};
 /* ---------- 새가 태어날 때 ---------- */
 const {birth}=E;E.birth=function(i,x,y,bid,gk,gl){const p=S.pl[i],f=S.pl[foe(i)],id=E.of(p.grid[y][x]),n=f.units.length,r=birth.apply(this,arguments);if(!id)return r;const T=E.trs(id),ab=AB[id];
  for(let j=n;j<f.units.length;j++){const u=f.units[j];u.evi=T;u.evA=ab;u.ev0=S.t;u.evM=S.t+2;if(!B[bid]&&u.bp.revive)u.evrk=0;if(T.has('n21')||ab==='rev'){if(!u.rv){u.rv=1;u.evrk=ab==='rev'?X.rev:X.rise}}}return r};
 /* 이 새의 빠르기 배율은 한 자리에서만(다른 파일의 배율과 안 섞이게) */const setK=(u,k)=>{if((u._k2||1)===k)return;u.evk=(u.evk||1)/(u._k2||1)*k;u._k2=k};
 const path0=(p,u)=>{if(u.bp.t!=='G'||u.bp.over)return;const c=nearCell(u.x,u.y),q=EGN.lane(p.grid,c.x,c.y,u.ln==null?1:u.ln,false);if(q){u.path=q;u.pi=0;u.lnP=q}};
 /* 알을 내려놓고 다시 상대 둥지로 */const undress=(p,u)=>{u.egb=0;if(u.bp0){u.bp=u.bp0;u.bp0=null}path0(p,u)};
 const zap=(p,x,y,R,s,n,key,cd)=>{const L=[];p.grid.forEach((r,j)=>r.forEach((t,i)=>{if(!t||!(t.d>0)||t.gh&&!t.own||S.t<((t.ev2z||0)))return;const d=Math.hypot(cellX(i,j)-x,cellY(j)-y);if(d<=R)L.push([d,t])}));L.sort((a,b)=>a[0]-b[0]);let k=0;for(const[,t0]of L){if(k>=n)break;const t=t0.gh?t0.own:t0;if(S.t<(t.ev2z||0))continue;t.dis=Math.max(t.dis||0,s);t.ev2z=t0.ev2z=S.t+cd;k++}return k};
 const doll=(p,u,x,y,hp,s)=>{const d=spawnAt(p,u.bp.t==='A'?DA:B.v_doll,u.owner,hp,x,y,{cp:1,evn:1,evD:S.t+s,ln:u.ln});d.mh=hp;setK(d,1e-5);return d};
 /* 지름길: 이 새 곁의 타워 가운데 잠깐 넘어 다닐 수 있게 하면 길이 가장 짧아지는 것 */
 const bridge=(p,u,s,min)=>{const c=nearCell(u.x,u.y),up=!!u.egb,L=u.ln==null?1:u.ln,len=()=>{const r=EGN.lane(p.grid,c.x,c.y,L,up);return r?r.length:99},a=len();let b=null,bl=a-min+1,seen=new Set();const Q=[c];for(let k=0;k<2;k++)for(const q of Q.slice())for(const[i,j]of NBR[q.y&1]){const x=q.x+i,y=q.y+j,t=p.grid[y]&&p.grid[y][x];if(seen.has(x+','+y))continue;seen.add(x+','+y);if(!t){if(x>=0&&x<COLS&&y>=0&&y<ROWS)Q.push({x,y});continue}if(t.ice||!t.bp)continue;t.ice=1;const l=len();t.ice=0;if(l<bl){bl=l;b=[t,x,y]}}if(!b)return false;b[0].ice=1;p.ev.ld=p.ev.ld||[];p.ev.ld.push({t:b[0],x:b[1],y:b[2],e:S.t+s});refreshPaths(p);for(const o of p.units)o.lnP=null;return true};
 {/* 사다리가 놓인 동안에도 '길을 다 막나'는 사다리 없이 셈 */const f=E.can;E.can=function(p){const L=[];for(const r of p.grid)for(const t of r)if(t&&t.ice){t.ice=0;L.push(t)}try{return f.apply(this,arguments)}finally{for(const t of L)t.ice=1}}}
 /* ---------- 맞을 때 ---------- */
 const _d=dmgU;dmgU=function(u,d,z,k){if(!u||!(d>0)||!u.evn||!live())return _d.apply(this,arguments);const hit=k===undefined,al=u.hp>0,T=u.evi;
  if(al){if(u.evG&&u.evG.hp>0&&u.evG.evT===u){const w=u.evG;return dmgU(w,d,z,k)}
   if(hit&&T&&T.has('n2')&&(u.evL||0)<X.lid){u.evL=(u.evL||0)+1;return 0}
   if(u.evC)d*=1-u.evC;if(u.evW&&u.egb)d*=X.cover.k;if(u.mkT>S.t&&k!=='gd')d*=X.gd.mark.k}
  return _d.call(this,u,d,z,k)};
 /* ---------- 매 순간 ---------- */
 const near=(L,u,R,f)=>{for(const o of L)if(o!==u&&o.hp>0&&o.owner===u.owner&&Math.hypot(o.x-u.x,o.y-u.y)<=R&&f(o)===1)return o;return null};
 const slow=(p,i)=>{/* 0.2초마다: 모여 있는 셈·첫 타워·재주 */const W=S.pl[foe(i)],L=p.units.filter(u=>u.evn&&u.owner!==i&&u.hp>0);
  for(const u of L)u.evW=0;for(const u of L){const T=u.evi;if(!T||u.evD)continue;const A=u.evA;
   if(T.has('n23'))near(L,u,X.cover.R,o=>{o.evW=1});
   if(A==='hud'){let n=0;near(L,u,X.hud.R,o=>{if(o.evA==='hud')n++});u.evC=Math.min(X.hud.n,n)*X.hud.k}
   if(T.has('n3')&&!u.ev3&&zap(p,u.x,u.y,X.stop.R,X.stop.s,1,'n3',X.stop.cd))u.ev3=1;
   if(u.egb&&u.bur<=0&&T.has('n22')&&!u.ev22){u.ev22=1;u.vl=X.hide}
   if(u.egb&&T.has('n13')&&S.t>=(u.evR||0)){/* 이어달리기: 집에 더 가까운 빈손 친구에게 */const R=A==='relay'?X.relay.far:X.relay.R;let b=null;near(L,u,R,o=>{if(!o.egb&&!o.evT&&!o.evD&&o.evi&&o.evi.has('n13')&&!(o.bur>0)&&o.y<u.y-.25&&(!b||o.y<b.y))b=o});if(b){const n=u.egb;undress(p,u);u.evR=S.t+X.relay.cd;b.egb=n;b.path=null;b.pi=0;b.utd=1;b.evR=S.t+.4;W.ev.rl=(W.ev.rl||0)+1}}
   if(S.t<u.evM)continue;
   if(A==='lad'){u.evM=S.t+(bridge(p,u,X.lad.s,X.lad.min)?X.lad.ev:.6)}
   else if(A==='dune'){u.evM=S.t+(bridge(p,u,X.dune.s,X.dune.min)?X.dune.ev:.6)}
   else if(A==='puff'){u.evM=S.t+X.puff.ev;const dx=NEST.X-u.x,dy=(u.egb?-1:1)*Math.max(.1,Math.abs(NEST.Y-u.y)),m=Math.hypot(dx,dy)||1,c=nearCell(u.x+dx/m*X.puff.ah,u.y+dy/m*X.puff.ah);doll(p,u,cellX(c.x,c.y),cellY(c.y),X.puff.hp*EGW.pow(),X.puff.s)}
   else if(A==='zap'){if(zap(p,u.x,u.y,X.zap.R,X.zap.s,X.zap.n,'z',X.stop.cd))u.evM=S.t+X.zap.ev}
   else if(A==='ice'){u.evM=S.t+X.ice.ev;u.sh=Math.max(u.sh||0,(u.mh||u.bp.hp)*X.ice.k)}
   else if(A==='call'){u.evM=S.t+X.call.ev;for(let q=0;q<X.call.n;q++){const h=X.call.hp*EGW.pow(),c=spawnAt(p,UB[X.call.b],u.owner,h,Math.max(.4,Math.min(COLS+.1,u.x+(q?.45:-.45))),u.y,{cp:1,evn:1,ln:u.ln});c.mh=h}}}};
 /* 경호·택시: 알 문 친구를 만나 붙어서 같이 옴 */
 const esc=(p,i,dt)=>{const L=p.units.filter(u=>u.owner!==i&&u.hp>0&&u.evn);for(const w of L){const tx=w.evA==='taxi';if(!tx&&w.evA!=='esc')continue;let c=w.evT;if(c&&(!L.includes(c)||!c.egb||w.egb||w.stun>0)){c.evG=null;w.evT=c=null;w.evS=0;setK(w,1);path0(p,w)}if(w.egb||w.stun>0)continue;
   if(!c){let b=null,bd=X.esc.see;for(const o of L)if(o.egb&&!(o.evG&&o.evG.hp>0)&&o.evA!=='esc'&&o.evA!=='taxi'&&!o.evD){const d=Math.hypot(o.x-w.x,o.y-w.y);if(d<bd){bd=d;b=o}}if(!b)continue;w.evT=c=b;w.evS=0}
   setK(w,1e-5);const d=Math.hypot(c.x-w.x,c.y-w.y);if(!w.evS){if(d<X.esc.R){w.evS=1;c.evG=w}else{const m=Math.min(d,w.bp.sp*X.esc.sp*dt);w.x+=(c.x-w.x)/d*m;w.y+=(c.y-w.y)/d*m;continue}}
   w.x=c.x+(tx?0:.34);w.y=c.y+(tx?.02:.12)}
  for(const u of L)if(u.egb||u._k2){const g=u.evG;if(u.evT||u.evD)continue;if(g&&(!(g.hp>0)||g.evT!==u))u.evG=null;setK(u,(u.evG&&u.evG.evA==='taxi'?X.taxi:1)*(u.evi&&u.evi.has('n12')&&S.t-u.ev0<X.boost.s?X.boost.k:1))}else if(u.evi&&u.evi.has('n12')&&!u.evT&&!u.evD)setK(u,S.t-u.ev0<X.boost.s?X.boost.k:1)};
 const died=(p,i,u)=>{const T=u.evi,o=S.pl[u.owner];if(!T||u.cp||!o||!o.ev)return;const h=u.mh||u.bp.hp;
  if(T.has('n11')&&(o.ev.k11=(o.ev.k11||0)+1)%X.chick.ev===0){const q=X.chick.hp*EGW.pow(),c=spawnAt(p,UB.chick,u.owner,q,u.x,u.y,{cp:1,evn:1,ln:u.ln});c.mh=q}
  if(T.has('n31'))zap(p,u.x,u.y,X.smoke.R,X.smoke.s,1,'n31',X.smoke.cd);
  if(T.has('n32'))near(p.units,u,X.heal.R,q=>{const m=q.mh||q.bp.hp;if(q.hp<m)q.hp=Math.min(m,q.hp+Math.min(m*.4,h*X.heal.k))});
  if(T.has('n33')){const c=nearCell(u.x,u.y);doll(p,u,cellX(c.x,c.y),cellY(c.y),h*X.doll.hp,X.doll.s)}};
 /* ---------- 지킴이 ---------- 내 땅만 날아다님(타워에 안 맞고 길도 안 막음). 힘이 다하면 둥지로 돌아가 쉬고, 잠시 뒤 다시 나옴 */
 const G0=p=>p.ev.G||(p.ev.G=[]);E.B2=id=>B[id]||UB[id];
 E.gt=(p,t,x,y,q)=>{const g=q.gd,ul=p.ev.ul;let n=0;for(const o of G0(p))if(o.hx===x&&o.hy===y&&o.nid===q.id)n++;if(n<g.mx&&S.t>=(t.ga||0)){t.ga=S.t+g.s;const b=B[q.b]||UB[q.b],X0=cellX(x,y),Y0=cellY(y);G0(p).push({id:++uid,bp:q.z===1&&!q.gk1?b:b,owner:p.id,hp:1,mh:1,x:X0,y:Y0,hx:x,hy:y,nid:q.id,e:Math.round(g.e*(ul==='h'?X.gd.lab.h:1)),cT:0,ph:(uid%7)*.9,path:null,pi:0,slow:0,stun:0,pois:0,sh:0,t0:S.t,grd:1,pw:p.ev.uh||1});p.ev.gn=(p.ev.gn||0)+1}return !q.z||!!q.z&&q.id==='z44'};
 const hide=(p,u)=>u.bur>0||(u.vl>0||u.bp.stealth&&u.y<BH*u.bp.stealth)&&!u.seen&&!(p.reveal>0);
 const gtick=(p,i,dt)=>{const L=G0(p);if(!L.length)return;const mid=cellY(ROWS>>1)-.6,T=p.units.filter(u=>u.owner!==i&&u.hp>0&&u.y>mid&&!u.evD),V=T.filter(u=>!hide(p,u));
  p.ev.G=L.filter(g=>{const t=p.grid[g.hy]&&p.grid[g.hy][g.hx],q=N[g.nid],gd=q.gd,al=E.of(t)===g.nid,HX=cellX(g.hx,g.hy),HY=cellY(g.hy);if(!al&&!g.dp)return false;const v=g.bp.sp*(p.ev.ul==='a'?X.gd.lab.a:1),go=(x,y,k)=>{const d=Math.hypot(x-g.x,y-g.y),m=Math.min(d,v*(k||1)*dt);if(d>.001){g.x+=(x-g.x)/d*m;g.y+=(y-g.y)/d*m}return d-m};
   /* 알을 든 지킴이는 둥지로 */if(g.dp){if(!p.drops.includes(g.dp)){g.dp=null;return true}const d=go(NEST.X,NEST.Y);g.dp.x=g.x;g.dp.y=g.y;g.dp.t=Math.max(g.dp.t,2);g.dp.a=0;if(d<.25){EGW.back(p,g.dp,1);g.dp=null;p.ev.gs=(p.ev.gs||0)+1}return true}
   if(g.e<=0){return go(HX,HY)>.15}
   if((gd.md==='save'||E.trs(g.nid).has('n42'))&&gd.md!=='gate'){let b=null,bd=9;for(const d of p.drops)if(d.y>mid&&!L.some(o=>o!==g&&(o.dp===d||o.wd===d))){const q=Math.hypot(d.x-g.x,d.y-g.y);if(q<bd){bd=q;b=d}}g.wd=b;if(b){if(go(b.x,b.y,1.25)<.2){g.dp=b;g.wd=null;g.e--}return true}}
   const gate=gd.md==='gate';let b=null,bv=1e9;for(const u of gate?V.filter(u=>Math.hypot(u.x-NEST.X,u.y-NEST.Y)<X.gd.gate):V){if(gd.md==='snatch'&&!u.egb)continue;const s=Math.hypot(u.x-g.x,u.y-g.y)-(u.egb?gate?1:30:0)+L.filter(o=>o!==g&&o.tg===u).length*1.5+(gate&&u.evst?3:0);if(s<bv){bv=s;b=u}}g.tg=b;
   if(!b){const a=S.t*.7+g.ph;if(gate)go(NEST.X+(g.hx<NEST.cx?-1:1)*.9,NEST.Y-1.1,.6);else go(Math.max(.6,Math.min(COLS-.1,HX+Math.cos(a)*1.1)),Math.max(mid+1,Math.min(HY-1.5,cellY(Math.round(ROWS*.72))+Math.sin(a)*.9)),.45);return true}
   const d=go(b.x,b.y+.1,1);if(d>.5||S.t<g.cT)return true;g.cT=S.t+gd.cd*(E.trs(g.nid).has('n41')?.85:1);g.e--;g.pk=S.t;const pw=EGW.pow()*g.pw;
   if(gd.md==='snatch'){const s=b.stun;b.egb-=1;if(!(b.egb>0))undress(p,b);b.stun=Math.max(s||0,.6);const e={x:g.x,y:g.y,n:1,t:9,a:0};p.drops.push(e);g.dp=e;p.ev.sn=(p.ev.sn||0)+1}
   b.slow=Math.max(b.slow||0,X.gd.slow);
   if(gd.md==='mark')for(const u of T)if(Math.hypot(u.x-b.x,u.y-b.y)<=X.gd.mark.R){u.mkT=S.t+X.gd.mark.s;u.seen=true}
   if(gate&&!b.evst){b.evst=1;b.stun=Math.max(b.stun||0,X.gd.stare)}
   if(gd.md==='kick'&&S.t>=(b.evKk||0)){b.evKk=S.t+3;b.stun=Math.max(b.stun||0,.35);if(b.path&&b.path.length){const k=Math.max(0,b.pi-2),c=b.path[k];if(c){b.x=cellX(c.x,c.y);b.y=cellY(c.y);b.pi=k}}else b.y=Math.max(cellY(0),b.y+(b.egb?1:-1)*1.1)}
   const h0=b.hp;dmgU(b,gd.d*pw,0,'gd');p.ev.gd=(p.ev.gd||0)+Math.max(0,h0-Math.max(0,b.hp));return true})};
 const _s=step;step=function(dt){if(!live()||over||S.cdn>0||duoHeld())return _s.apply(this,arguments);const W=[0,O].map(i=>S.pl[i].units.slice());
  for(const i of[0,O]){const p=S.pl[i],e=p.ev;if(e.ld&&e.ld.length){let n=0;e.ld=e.ld.filter(q=>{if(S.t<q.e&&p.grid[q.y][q.x]===q.t)return true;q.t.ice=0;const g=p.grid[q.y][q.x];if(g)g.ice=0;n=1;return false});if(n)refreshPaths(p)}esc(p,i,dt);for(const u of W[i?1:0])if(u.rv===1&&u.evrk)u.evr1=1}
  const r=_s.apply(this,arguments);if(over)return r;
  [0,O].forEach((i,k)=>{const p=S.pl[i],L=new Set(p.units);for(const u of W[k]){if(u.vl>0)u.vl=Math.max(0,u.vl-dt);if(u.evr1&&!u.rv&&u.hp>0){u.evr1=0;u.hp=(u.mh||u.bp.hp)*u.evrk;u.evrk=0}if(u.hp<=0&&!L.has(u))died(p,i,u)}
   if(p.units.some(u=>u.evD&&(S.t>=u.evD||u.egb)))p.units=p.units.filter(u=>!(u.evD&&(S.t>=u.evD||u.egb)));
   /* 알 이어받기: 방금 떨어진 알을 가장 가까운 떼 새에게 */for(const d of p.drops)if(!d.ev2){d.ev2=1;if(d.gd)continue;let b=null,bd=X.grab;for(const u of p.units)if(u.owner!==i&&u.hp>0&&!u.egb&&!u.evT&&!u.evD&&!(u.bur>0)&&u.evi&&u.evi.has('n1')){const q=Math.hypot(u.x-d.x,u.y-d.y);if(q<bd){bd=q;b=u}}if(b){d.x=b.x;d.y=b.y;S.pl[foe(i)].ev.pu=(S.pl[foe(i)].ev.pu||0)+1}}
   if(S.t>=(p.ev.s2||0)){p.ev.s2=S.t+.2;slow(p,i)}gtick(p,i,dt)});return r};
})();
