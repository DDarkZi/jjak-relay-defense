/* 🟩 알 훔치기 '땅' 시험판(사용자 12-25 "타워건설을 맵을 공유할지, 바둑처럼"). 기본 꺼짐, ?egl=1 먼저 지은 사람 땅 · ?egl=2 이어 짓기(내 땅·내 타워 옆에만) · 시뮬만: 3 이어 짓기+포위
   만든 방법: 판을 하나로 합치지 않고, 두 사람 판을 위로 z줄씩 늘려 가운데 2z줄(EGW.K2)을 겹침. 내 칸 (c,r) = 상대 칸 (COLS-1-c, K2-1-r). 그래서 길 찾기·타워 공격·새 능력은 원래 코드 그대로 돌아감
   - 상대가 지은 칸은 내 판에 '자리표'({gh:1,own:진짜 타워})로 놓임: 길만 막고 쏘지 않음. EGL.sync가 맞춤
   - 새는 가운데 땅의 저쪽 끝(0번 줄)에서 나와 걸어오고, 도둑은 저쪽 끝까지 다 건너야 훔친 것(NEST.hr=0) → 양쪽 새가 같은 땅을 지나감
   - 길 막기 금지는 두 사람 판 모두 검사(NEST.sh). 한 사람이 가운데에 지을 수 있는 칸은 EGL.cap개까지(가로 칸 수보다 적어 혼자 벽을 못 세움)
   - z가 판 줄 수와 같으면 판 전체 공유(시뮬 실험용). 시험 smoke 없음(시험판), 재기 tools/sim/egllab.js */
/* v39.2부터 기본 켜짐(사용자 12-26 '메인 기본'), 끄기 ?eg3=0 = v39.1 옛 규칙(긴 판 포함). 둥지에서 둥지로 + 이어 짓기 + 추격 박치기·줄서기·심심한 새떼·막판 기다리기·꽥(js/eggnest.js) */
const EGN3=/[?&]eg3=0/.test(typeof location!=='undefined'?location.search:'')?0:1;
const EGL={k:(m=>m?+m[1]:EGN3?2:0)(/[?&]egl=([1-3])/.exec(typeof location!=='undefined'?location.search:'')),
 z:{1:2,2:2},cap:{1:8,2:6},hr:0,hp:1,/* 이 판에서만 새 체력 배율(두 쪽 같음) */sg:3,tk:0,/* 1 = 바둑처럼 빼앗김(1레벨로 상대 것이 됨, 시뮬만) */sgT:0,sgR:20,/* sgT 0 = 둘러싸인 동안 계속 잠듦, 초를 주면 그만큼만 잠들고 sgR초 동안 다시 안 잠듦 */ex:0,/* 초를 주면 가운데 타워가 그만큼 뒤에 사라지고 철거 값을 돌려받음(시뮬만) */am:1,dr:0,/* 1 = 제 타워는 제 새에게 길이 됨(상대 새만 막음, js/eggnest.js) */nn:/[?&]nn=1/.test(typeof location!=='undefined'?location.search:'')?1:EGN3,/* 1 = 둥지에서 둥지로(사용자 12-26): 판 전체를 함께 쓰고 새는 제 둥지에서 나와 제 둥지로 돌아감. '내 땅'은 내 쪽 절반 */az:.5,nd:1.9,lz:null,
 zk:(k,R0)=>EGL.k?EGL.nn?R0:Math.min(R0,EGL.z[k]):0,hm:()=>EGL.nn?ROWS>>1:EGW.K2/* 이 줄부터 아래가 내 땅 */};
/* 판 만들 때(EGW.board 끝): 겹치는 줄의 규칙을 NEST에 붙임 */
EGL.board=function(zk){const K=EGW.K2,N=NEST;N.k2=K;N.hr=typeof EGL.hr==='function'?EGL.hr(zk):EGL.hr;N.nb[0].fill(0);if(K>=ROWS)N.nb[0].fill(1);if(EGL.nn){N.ent=[-1,0,1].map(d=>[N.cx+d,0]);N.on=3}N.sh=EGL.sh;
 N.en=t=>{const pk=t.grid.pk,F=N.ent.filter(([x,y])=>(!t.grid[y][x]||t.grid[y][x].carrier)&&!(pk&&pk.has(x)));return(F.length?F:N.ent)[Math.floor(Math.random()*(F.length||N.on))]}};
(function(){if(typeof EGW==='undefined'||typeof DUO==='undefined')return;const O=DUO.opp;
 const GH={id:'land',n:'상대 타워',c:0,d:0,r:0,cd:1,ic:'',col:0,x:''},real=t=>!!(t&&t.bp&&!t.gh);
 const isL=()=>!!(S&&S.egw&&EGW.K2&&NEST&&NEST.sh),oth=p=>S.pl[p.id===0?O:0];EGL.on=isL;
 /* 자리표: 두루미가 들고 간 동안엔 지나갈 수 있음 · lv 9 = 컴퓨터가 올리거나 바꾸지 않음 */
 const gh=t=>({gh:1,own:t,bp:GH,lv:9,d:0,r:0,inv:0,cd:0,dis:0,get carrier(){return t.carrier||(EGL.dr?1:0)/* 내 타워는 내 새가 넘어감 */}});
 EGL.zone=y=>y>=0&&y<EGW.K2;EGL.mir=(x,y)=>[COLS-1-x,EGW.K2-1-y];
 EGL.n=p=>{let n=0;for(let y=0;y<EGL.hm();y++)for(let x=0;x<COLS;x++)if(real(p.grid[y][x]))n++;return n};
 /* 상대 판의 자리표를 맞춤. 새로 생기거나 사라진 칸이 있으면 그 판 새들의 길을 다시 찾음 */
 EGL.sync=function(){if(!isL())return;const K=EGW.K2;let any=0;for(const p of[S.pl[0],S.pl[O]]){const o=oth(p);let ch=0;for(let y=0;y<K;y++)for(let x=0;x<COLS;x++){const t=p.grid[y][x],ox=COLS-1-x,oy=K-1-y,q=o.grid[oy][ox];if(real(t)){if(!q||q.gh&&q.own!==t){if(!q)ch=1;o.grid[oy][ox]=gh(t);if(t.zt==null){t.zt=S.t;(p.zlog=p.zlog||[]).push([Math.round(S.t),x,y])}}}else if(!t&&q&&q.gh){o.grid[oy][ox]=null;ch=1}}if(ch){any=1;refreshPaths(o)}}if(any){EGL.pock(S.pl[0].grid);EGL.pock(S.pl[O].grid);EGL.dirty=1}};
 /* 지을 수 있나: 빈 글이면 됨 */
 EGL.why=function(p,x,y){if(!isL()||!EGL.zone(y))return'';if(NEST.nb[y][x])return'둥지 줄엔 못 지어요';const t=p.grid[y][x];if(t)return t.gh?'상대 타워 자리예요':'이미 지은 자리예요';
  if(EGW.K2>=ROWS-2&&Math.hypot(cellX(x,y)-(COLS+.5-NEST.X),cellY(y)-(EGW.D-NEST.Y))<EGL.nd)return'상대 둥지 바로 옆엔 못 지어요';
  if(y<EGL.hm()&&EGL.n(p)>=EGL.cap[S.egw.k])return`가운데 땅엔 ${EGL.cap[S.egw.k]}개까지만 지어요`;
  if(EGL.k>=2&&y<EGL.hm()&&!EGL.adj(p,x,y))return'내 땅이나 내 타워 옆에만 지어요';return''};
 EGL.adj=(p,x,y)=>NBR[y&1].some(([a,b])=>{const X=x+a,Y=y+b;return X>=0&&X<COLS&&Y>=0&&Y<ROWS&&(Y>=EGL.hm()||real(p.grid[Y][X]))});
 /* 빈 입구마다 둥지까지 길이 있는지: [합, 입구 수], 하나라도 막히면 null */
 EGL.paths=g=>{let s=0,n=0;for(const[x,y]of NEST.ent){if(g[y][x]||g.pk&&g.pk.has(x))continue;const p=bfs(g,x,y);if(!p)return null;s+=p.length;n++}return n<3?null:[s,n]};
 /* 빠른 길 검사(그림용): 둥지에서 한 번 번져서 빈 입구를 모두 만나는지. 막히는 칸은 고르기 전에 어둡게 */
 const flood=(g,bx,by)=>{const seen=new Uint8Array(ROWS*COLS),q=[NEST.cy*COLS+NEST.cx];seen[q[0]]=1;for(let i=0;i<q.length;i++){const y=q[i]/COLS|0,x=q[i]%COLS;for(const[a,b]of NBR[y&1]){const X=x+a,Y=y+b,k=Y*COLS+X;if(X<0||X>=COLS||Y<0||Y>=ROWS||seen[k]||X===bx&&Y===by)continue;const t=g[Y][X];if(t&&!t.carrier)continue;seen[k]=1;q.push(k)}}return seen};
 const open3=(g,bx,by)=>{const seen=flood(g,bx,by);let n=0;for(let x=0;x<COLS;x++)if(!g[0][x]&&!(g.pk&&g.pk.has(x))&&!(bx===x&&by===0)){if(!seen[x])return false;n++}return n>=3};
 /* 갇힌 입구(pk): 타워를 치우거나 두루미가 옮긴 뒤 둘레가 다 막힌 빈 입구. 새가 안 나오고 길 검사에서도 뺌(안 빼면 아무도 못 짓게 됨) */
 EGL.pock=g=>{const seen=flood(g,-1,-1),k=new Set();for(let x=0;x<COLS;x++)if((!g[0][x]||g[0][x].carrier)&&!seen[x])k.add(x);g.pk=k.size?k:null};
 EGL.shut=(x,y)=>{const[a,b]=EGL.mir(x,y);return!open3(S.pl[0].grid,x,y)||!EGL.dr&&!open3(S.pl[O].grid,a,b)};
 /* game.js allOK가 부름: 이 판에 새로 놓은 가운데 칸이 규칙에 맞고, 상대 판 길도 안 막는지 */
 EGL.sh=function(g){if(!S||!S.pl||!S.pl[O])return true;const p=S.pl.find(q=>q.grid===g);if(!p||(p.id!==0&&p.id!==O))return true;const o=oth(p),K=EGW.K2,put=[];
  for(let y=0;y<K;y++)for(let x=0;x<COLS;x++){const t=g[y][x];if(!t||t.gh)continue;const ox=COLS-1-x,oy=K-1-y;if(o.grid[oy][ox])continue;g[y][x]=null;const w=EGL.why(p,x,y);g[y][x]=t;if(w)return false;put.push([ox,oy])}
  if(!put.length)return!EGL.cr||!!EGL.paths(o.grid);put.forEach(([x,y])=>o.grid[y][x]=EGL.dr?{carrier:1}:1);const r=EGL.paths(o.grid);put.forEach(([x,y])=>o.grid[y][x]=null);EGL.oL=r;return!!r};
 /* 컴퓨터: 가운데 땅 욕심 p.lz(판마다 다름). 상대 새 길은 길게·내 새 길은 짧게·길을 많이 보는 칸 */
 const avg=r=>r?r[0]/r[1]:0;
 EGL.ai=function(p,fb){const k=S.egw.k;if(p.lz==null){const L=EGL.lz&&EGL.lz[p.id===0?0:1];p.lz=L!=null?L:.1+Math.random()*.9}if(EGL.n(p)>=EGL.cap[k]*(EGL.am?p.lz>0?1:0:Math.min(1,.35+p.lz))||Math.random()>(EGL.am?1:EGL.az)*p.lz)return false;
  const g=phaseG(p),b=fb||(Math.random()<.2?TB.wall:pickTower(p,g));if(!b||b.cctv||b.snack||!(p.gold>=tcost(p,b)))return false;const o=oth(p),C=[];for(let y=0;y<EGL.hm();y++)for(let x=0;x<COLS;x++)if(!EGL.why(p,x,y))C.push([x,y]);if(!C.length)return false;
  const L0=avg(EGL.paths(p.grid)),M0=avg(EGL.paths(o.grid)),t=mkR(b,p);let best=null,bv=-1e9;C.sort(()=>Math.random()-.5);
  for(const[x,y]of C.slice(0,12)){p.grid[y][x]=t;const ok=allOK(p.grid);if(ok){const L=avg(EGL.paths(p.grid)),M=avg(EGL.oL),pa=bfs(p.grid,COLS>>1,0)||[],px=cellX(x,y),py=cellY(y);let c=0;if(b.r)pa.forEach(q=>{if(Math.hypot(cellX(q.x,q.y)-px,cellY(q.y)-py)<=b.r)c++});let v=1.6*(L-L0)-1.2*(M-M0)+c*.7+Math.random()*1.5+EGL.sgv(p,x,y);if(v>bv){bv=v;best=[x,y]}}p.grid[y][x]=null}
  if(!best)return false;p.grid[best[1]][best[0]]=t;p.gold-=tcost(p,b);if(S.st){S.st.ti[b.id]=(S.st.ti[b.id]||0)+tcost(p,b);S.st.tn[b.id]=(S.st.tn[b.id]||0)+1}refreshPaths(p);return true};
 /* 포위(3): 가운데 타워에 상대 타워가 sg개 붙고 내 편이 더 적으면 잠듦 */
 EGL.nbs=(p,x,y)=>{let m=0,e=0;for(const[a,b]of NBR[y&1]){const X=x+a,Y=y+b;if(X<0||X>=COLS||Y<0||Y>=ROWS)continue;const t=p.grid[Y][X];if(t&&t.gh)e++;else if(real(t))m++;else if(Y>=EGW.K2)m+=.5}return[m,e]};
 EGL.sgv=(p,x,y)=>{if(EGL.k<3)return 0;let v=0;for(const[a,b]of NBR[y&1]){const X=x+a,Y=y+b;if(X<0||X>=COLS||!EGL.zone(Y))continue;const t=p.grid[Y][X],o=oth(p);if(t&&t.gh){const[ox,oy]=EGL.mir(X,Y),[m,e]=EGL.nbs(o,ox,oy);if(e+1>=EGL.sg&&e+1>m&&!(e>=EGL.sg&&e>m))v+=4;else v+=.6}else if(real(t)&&t.sg)v+=3}const[m,e]=EGL.nbs(p,x,y);if(e>=EGL.sg&&e>m)v-=6;return v};
 EGL.old=function(){for(const p of[S.pl[0],S.pl[O]])for(let y=0;y<EGW.K2;y++)for(let x=0;x<COLS;x++){const t=p.grid[y][x];if(real(t)&&t.zt!=null&&S.t-t.zt>EGL.ex)actDem(p.id,x,y)}};
 EGL.siege=function(){for(const p of[S.pl[0],S.pl[O]])for(let y=0;y<EGW.K2;y++)for(let x=0;x<COLS;x++){const t=p.grid[y][x];if(!real(t))continue;const[m,e]=EGL.nbs(p,x,y),s0=e>=EGL.sg&&e>m?1:0;let s=s0;if(s0&&EGL.tk&&!t.carrier){const o=oth(p),[ox,oy]=EGL.mir(x,y);p.grid[y][x]=null;o.grid[oy][ox]=mkR(t.bp,o);S.egw.sgN=(S.egw.sgN||0)+1;EGL.sync();continue}if(EGL.sgT){if(s0&&!(t.sgE>S.t-EGL.sgR))t.sgE=S.t+EGL.sgT;s=t.sgE>S.t?1:0}if(s!==(t.sg||0)){t.sg=s;EGL.dirty=1;if(s)S.egw.sgN=(S.egw.sgN||0)+1}if(s)t.dis=Math.max(t.dis||0,.2)}};
 const _ai=aiTick;aiTick=function(p){if(!isL()||(p.id!==0&&p.id!==O))return _ai.apply(this,arguments);EGL.sync();if(!EGL.am&&EGL.ai(p)){EGL.sync();return}const r=_ai.apply(this,arguments);EGL.sync();return r};
 /* 컴퓨터 미로는 자기 땅(겹치지 않는 줄)에만, 가운데는 위의 EGL.ai가 고름 */
 /* am 1(기본): 컴퓨터가 원래 타워를 지으려던 순간에 p.lz 확률로 자리만 가운데로 바꿈(타워에 쓰는 돈은 그대로 → '자리 값'만 재짐) · am 0: 따로 먼저 지음(돈이 새서 욕심쪽이 짐, 14:05 시험 30%) */
 const _bt=buildT;buildT=function(p,g,wall){if(isL()&&EGL.am&&(p.id===0||p.id===O)&&!p.forceB&&EGL.ai(p,wall?TB.wall:null))return true;return _bt.apply(this,arguments)};
 /* 두루미가 내려놓을 땐 자리표가 이미 있어서 상대 판 길도 꼭 다시 봄 */
 const _cd=craneDrop;craneDrop=function(){EGL.cr=1;try{return _cd.apply(this,arguments)}finally{EGL.cr=0;if(isL())EGL.sync()}};
 const _mz=mazeOrder;mazeOrder=function(p){if(!isL()||p.mzo)return _mz.apply(this,arguments);const o=[],fl=Math.random()<.5,r0=EGL.nn?ROWS>>1:Math.min(EGW.K2,ROWS-4);for(let r=r0,i=0;r<=ROWS-2;r+=2,i++)for(let x=0;x<COLS;x++)if(x!==((i%2===0)===fl?COLS-1:0))o.push([x,r]);p.mzK='hsnake';p.mzName='가로 뱀';p.mzDem=false;return p.mzo=o};
 const _ab=actBuild;actBuild=function(pid,x,y){if(isL()){const w=EGL.why(S.pl[pid],x,y);if(w)return say(pid,w);const r=_ab.apply(this,arguments);EGL.sync();return r}return _ab.apply(this,arguments)};
 const _ad=actDem;actDem=function(pid,x,y){if(isL()){const t=S.pl[pid].grid[y]&&S.pl[pid].grid[y][x];if(t&&t.gh)return;const r=_ad.apply(this,arguments);EGL.sync();return r}return _ad.apply(this,arguments)};
 const _au=actUpg;actUpg=function(pid,x,y){if(isL()){const t=S.pl[pid].grid[y]&&S.pl[pid].grid[y][x];if(t&&t.gh)return}return _au.apply(this,arguments)};
 const _c=cell;cell=function(x,y){if(isL()&&view===0){const t=S.pl[0].grid[y]&&S.pl[0].grid[y][x];if(t&&t.gh){insp=null;ui();return toast(`상대 ${t.own.bp.n}${t.own.lv>1?' Lv'+t.own.lv:''}`)}if(!t&&sel){const w=EGL.why(S.pl[0],x,y);if(w)return toast(w)}}return _c.apply(this,arguments)};
 const _pw=EGW.pow;EGW.pow=()=>_pw()*(isL()?EGL.hp:1);
 const _s=step;step=function(){const r=_s.apply(this,arguments);if(isL()&&!over){EGL.sync();if(EGL.k>=3)EGL.siege();if(EGL.ex)EGL.old()}return r};
 /* 새 능력(두루미 이사 등)이 지을 수 있는지 볼 때도 같은 규칙(allOK → EGL.sh) */
})();
EGL.tile=(c,r)=>[.93,.87,.7].map(v=>v-((r+c)%2?.06:0));
/* ---------- 그림: 가운데 땅 칸 색(내 것 초록·상대 것 빨강·빈 땅 모래색) + 양쪽 끝 줄(도둑이 넘어야 하는 줄) ---------- */
EGL.C={me:0x1fd884,op:0xff6a30,meL:0x8fe3a0,opL:0xf59c86,both:0xf2d267,no:0xa89c7c,ok:0xffffff};
(function(){if(typeof EGW==='undefined'||typeof document==='undefined'||!EGW.nests)return;const O=DUO.opp,real=t=>!!(t&&t.bp&&!t.gh);
 const hex=(P,x,y,r,z)=>{for(let k=0;k<6;k++){const a=Math.PI/6+k*Math.PI/3,b=a+Math.PI/3;P.push(x,y,z,x+Math.cos(a)*r,y+Math.sin(a)*r,z,x+Math.cos(b)*r,y+Math.sin(b)*r,z)}};
 const ring=(P,x,y,r,q,z)=>{for(let k=0;k<6;k++){const a=Math.PI/6+k*Math.PI/3,b=a+Math.PI/3,v=(t,s)=>[x+Math.cos(t)*s,y+Math.sin(t)*s,z];P.push(...v(a,q),...v(a,r),...v(b,r),...v(a,q),...v(b,r),...v(b,q))}};
 const mesh=(P,op,o)=>{const g=new THREE.BufferGeometry(),n=P.length/3;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(n*3),3));const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:op,depthWrite:false}));m.renderOrder=o;m.frustumCulled=false;return m};
 const line=(r,c,w)=>{const P=[],V=[];for(let x=0;x<COLS;x++){const X=cellX(x,r),Y=BH-cellY(r);P.push([X-.5,Y+HH/3],[X,Y+HH*2/3])}P.push([cellX(COLS-1,r)+.5,BH-cellY(r)+HH/3]);for(let i=0;i+1<P.length;i++){const[a,b]=P[i],[x,y]=P[i+1],d=Math.hypot(x-a,y-b),nx=-(y-b)/d*w/2,ny=(x-a)/d*w/2;V.push(a+nx,b+ny,.06,a-nx,b-ny,.06,x+nx,y+ny,.06,a-nx,b-ny,.06,x-nx,y-ny,.06,x+nx,y+ny,.06)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:1,depthWrite:false,side:THREE.DoubleSide}));m.renderOrder=2;m.frustumCulled=false;return m};
 const _n=EGW.nests;EGW.nests=function(){const r=_n.apply(this,arguments);if(!EGL.on())return r;const G=EGW.gp,K=EGW.K2,F=[],R=[];EGW.ln.forEach(m=>m.visible=false);
  for(let y=0;y<K;y++)for(let x=0;x<COLS;x++){hex(F,cellX(x,y),BH-cellY(y),.572,.036);ring(R,cellX(x,y),BH-cellY(y),.572,.49,.045)}
  EGL.f=mesh(F,.95,1);EGL.r=mesh(R,1,1.5);EGL.l=[[0,0x120f1c,.3],[0,0xff8a72,.15],[K,0x120f1c,.3],[K,0x5ff0a0,.15]].map((a,i)=>{const m=line(...a);m.renderOrder=2+(i%2)*.1;return m});G.add(EGL.f,EGL.r,...EGL.l);EGL.dirty=1;EGL.sk='';return r};
 const c=new THREE.Color(),put=(m,i,n,h)=>{c.setHex(h);const a=m.geometry.attributes.color.array;for(let k=i*n;k<(i+1)*n;k++){a[k*3]=c.r;a[k*3+1]=c.g;a[k*3+2]=c.b}};
 /* 칸마다: 주인 색(진한 칸 + 테두리), 빈칸은 누가 지을 수 있는지(이어 짓기) 옅은 색. 타워를 고르면 지을 수 있는 칸만 하얀 테두리 */
 EGL.paint=function(){const me=S.pl[0],op=S.pl[O],K=EGW.K2,C=EGL.C;let i=0;for(let y=0;y<K;y++)for(let x=0;x<COLS;x++,i++){const t=me.grid[y][x],[ox,oy]=EGL.mir(x,y);let f,r;
   if(real(t)){f=C.me;r=0x0b5c2c}else if(t&&t.gh){f=C.op;r=0x7a1408}else{const a=!EGL.why(me,x,y),b=!EGL.why(op,ox,oy);f=EGL.k<2?C.no:a&&b?C.both:a?C.meL:b?C.opL:C.no;r=f}
   if(sel&&!t){const a=!EGL.why(me,x,y)&&!EGL.shut(x,y);r=a?C.ok:0x4d483e;f=a?C.meL:0x6f685a}
   if(real(t)&&t.sg||t&&t.gh&&t.own.sg){f=0x7d7891;r=real(t)?0x0b5c2c:0x7a1408}
   put(EGL.f,i,18,f);put(EGL.r,i,36,r)}EGL.f.geometry.attributes.color.needsUpdate=EGL.r.geometry.attributes.color.needsUpdate=true};
 const _d=EGW.draw;EGW.draw=function(dt){const r=_d.apply(this,arguments);if(!EGW.gp||!EGL.f||!EGL.on())return r;const key=(sel?1:0)+'|'+cnt(S.pl[0].grid)+'|'+cnt(S.pl[O].grid)+'|'+EGL.n(S.pl[0])+'|'+EGL.n(S.pl[O]);if(EGL.dirty||EGL.sk!==key){EGL.dirty=0;EGL.sk=key;EGL.paint()}
  /* 훔친 쪽 줄이 번쩍: 내가 훔치면 아래 초록 줄, 뺏기면 위 빨강 줄 */const q=EGW.lnT,mine=EGW.lnC===0x3dff8a;EGL.l[1].material.color.setHex(q>0&&!mine&&Math.sin(q*30)>0?0xffffff:0xff5a3c);EGL.l[3].material.color.setHex(q>0&&mine&&Math.sin(q*30)>0?0xffffff:0x1fdc78);return r};
 const _u=ui;ui=function(){const r=_u.apply(this,arguments);if(EGL.on()&&!S.sim&&sel){const t=$('tip');if(t)t.textContent=`${sel.n} (${tcost(S.pl[0],sel)}G) · 가운데 땅 ${EGL.n(S.pl[0])}/${EGL.cap[S.egw.k]}`+(EGL.n(S.pl[0])>=EGL.cap[S.egw.k]?' · 가운데는 다 지었어요':EGL.k>=2?' · 하얀 칸에 이어 지어요':' · 하얀 칸은 먼저 지은 사람 땅')}return r};
 const _b=stgBan;stgBan=function(a,b){if(EGL.on()&&!EGL.nn&&a==='알을 훔쳐라!')arguments[1]='알을 물고 <br>가운데 땅을 다 건너면 성공';return _b.apply(this,arguments)};
})();
