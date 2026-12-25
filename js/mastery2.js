/* 🌟 v32.0 숙련도 새로 짜기 (사용자 12-22 '타워 숙련도도 아주 다양하게 특성을 더 부각해 줘. 너무 똑같은 것 같아')
   - 예전: 특성 304개인데 실제 효과는 10가지. 이제 Lv3 = 그 타워만의 특기(76개, 겹침 없음), Lv6 = 어디에 놓을까, Lv9 = 누구를 노릴까, Lv12 = 마무리 한 방.
   - 공용 효과(G2)는 같은 효과면 같은 이름(한 번 배우면 끝). 한 효과는 최대 8개 타워까지, 각성 마법은 최대 3개 타워까지(smoke ms2가 셈).
   - 확률 없음(항상 정해진 조건). 스테이지 전용. 끄기 ?ms2=0 → mastery_data.js의 예전 표 그대로.
   - 쓰는 법: U2[id]=[[이름,꼬리표,설명,{hit,tick,die}],…] hit=맞혔을 때, tick=0.2초마다, die=새가 쓰러졌을 때(D.mine=내가 쓰러뜨림) */
const MS2={on:!/[?&]ms2=0/.test(location.search),h:[],n:{}};
const MS_TAG={자리:'#38bdf8',짝꿍:'#f472b6',조준:'#fb923c',모으기:'#facc15',함정:'#a3e635',조종:'#c4b5fd',연쇄:'#22d3ee',돈:'#fde047',위험:'#f87171',한방:'#fda4af'};
const MS_HD=['이 타워만의 특기','어디에 놓을까?','누구를 노릴까?','마무리 한 방'];
(function(){
const H=Math.hypot,dist=(a,b)=>H(a.x-b.x,a.y-b.y),live=p=>p.units.filter(u=>u.hp>0&&!(u.bur>0));
const mu=u=>u.m2||(u.m2={}),mt=c=>c.t.m2||(c.t.m2={}),boss=u=>!!u.bp.boss,mh=u=>u.mh||u.bp.hp;
const okT=(b,u)=>!b.t||b.t===(u.gr>0?'G':u.fl>0?'A':u.bp.t),isA=u=>u.bp.t==='A'&&!(u.gr>0);
const near=(c,r,o)=>{o=o||{x:c.cx,y:c.cy};return live(c.p).filter(u=>u!==o&&H(u.x-o.x,u.y-o.y)<=r)};
const rng=c=>near(c,trng(c.t)||2.4).filter(u=>okT(c.b,u));
const pw=(c,u,s)=>MS_PASS(c.b)||!c.b.d?u.bp.hp*(boss(u)?.008:.05)*s:c.D/c.b.cd*s;/* s초 동안 쏜 만큼의 피해 */
/* c.D = 특성 계산용 한 발 피해: 한 발이 약하고 불·독으로 때리는 타워는 특성이 티가 안 나서 초당 26 기준까지 올려 봄(광역 2배·단일 3배까지) */
const DK=b=>!b.d||b.pylon?1:Math.max(1,Math.min(b.self||b.splash||b.flame?2:3,26/(b.d/b.cd)));
const hurt=(c,u,d)=>(c.vs&&c.vs.push(u),msDmg(c.st,c.b.id,u,MS_PASS(c.b)?Math.min(d,u.bp.hp*(boss(u)?.008:.045)):d)),use=(c,k)=>{if(c.sg)c.fn=(c.fn||0)+1;MS2.n[k]=(MS2.n[k]||0)+1};
const bonus=(c,f)=>{if(f>0)c.hits.forEach((h,i)=>{if(h.hp>0)hurt(c,h,c.D*f*(c.b.chain&&i?.75:1))})};
const every=(c,k,s)=>{const m=mt(c);if(m[k]==null){m[k]=S.t;return false}if(S.t-m[k]<s)return false;m[k]=S.t;return true};
const cnt=(c,k,n)=>{const m=mt(c);m[k]=(m[k]||0)+1;if(m[k]<n)return false;m[k]=0;return true};
const once=(u,k,s)=>{const m=mu(u);if(m[k]>S.t)return false;m[k]=S.t+s;return true};
const cv=u=>{if(MS2.cv&&u&&u.bp&&u.id!=null)MS2.cv.add(u)};/* 특기가 건드린 새(js/towerfx.js 특기 그림용) */
const say=(u,s)=>{cv(u);if(msV()&&S.t-(MS2.sT||-9)>.35){MS2.sT=S.t;popTxt(u,s)}},at=(c)=>({x:c.cx,y:c.cy,bp:{t:'G'}});
const ring=(x,y,r,k)=>{if(msV())artFx(k||'pulse',{x,y:BH-y,r})},BOLTC=new Set([0xfef08a,0x7dd3fc,0xfde047]),beam=(a,b,col,life)=>{/* 1픽셀 줄은 폰에서 안 보여서(v32.0) 어두운 테두리 + 밝은 띠로 */if(!msV()||!Sc||fx.length>120)return;const dx=b.x-a.x,dy=a.y-b.y,l=H(dx,dy);if(l<.1)return;const za=u=>u.bp&&isA(u)?1.4:.45;if(BOLTC.has(col)&&typeof UFX!=='undefined'&&UFX.on){/* v37 번개는 곧은 막대 대신 꺾인 번개로 */BFM.iso(()=>BFM.arc(a.x,BH-a.y,za(a)+.2,b.x,BH-b.y,za(b)+.2,col,{n:Math.max(2,Math.ceil((life||.17)/.09)),th:.24}));return}const z=(za(a)+za(b))/2+.1,an=Math.atan2(dy,dx);[[.17,0x1b1526,.75,0],[.09,col||0xffffff,1,.02]].forEach(([w,k,o,dz])=>{const m=new THREE.Mesh(GC('msbm',()=>new THREE.PlaneGeometry(1,1)),new THREE.MeshBasicMaterial({color:k,transparent:true,opacity:o,depthTest:false,side:THREE.DoubleSide}));m.scale.set(l,w,1);m.rotation.z=an;m.position.set((a.x+b.x)/2,BH-(a.y+b.y)/2,z+dz);m.renderOrder=dz?9:8;Sc.add(m);fx.push([m,life||.17])})};
const stun=(u,s)=>{cv(u);if(!im(u,'stun'))u.stun=Math.max(u.stun||0,boss(u)?s*.4:s)};
const frz=(c,u,s)=>{cv(u);if(im(u,'stun'))return;s=boss(u)?s*.4:s;u.stun=Math.max(u.stun||0,s);if(typeof shtIce==='function')shtIce(c.p,u,s)};
const slow=(u,s)=>{cv(u);if(!im(u,'slow'))u.slow=Math.max(u.slow||0,s)},cnf=(u,s)=>{cv(u);if(!im(u,'kb')&&!(u.fl>0))u.cnf=Math.max(u.cnf||0,boss(u)?s*.3:s)};
const mark=(u,k,s)=>{cv(u);u.msk=Math.max(u.msm>S.t?u.msk||0:0,k);u.msm=Math.max(u.msm||0,S.t+s)};
const path=(st,p)=>{if(!st.pth||S.t-st.pthT>1){st.pthT=S.t;st.pth=(bfs(p.grid,COLS>>1,0)||[]).map(q=>({x:cellX(q.x,q.y),y:cellY(q.y)}))}return st.pth};
const pathIn=c=>path(c.st,c.p).filter(q=>H(q.x-c.cx,q.y-c.cy)<=(trng(c.t)||2));
/* 새를 다른 자리로 옮기기: 땅 새는 자기 길에서 가장 가까운 칸으로(벽 속에 안 박히게) */
const move=(u,x,y)=>{if(boss(u)||u.carry)return false;if(u.bp.t==='A'||!u.path){u.x=Math.max(.35,Math.min(COLS+.15,x));u.y=Math.max(cellY(0),y);if(u.zx0!=null)u.zx0=u.x;return true}
 let bi=-1,bd=.9;u.path.forEach((n,i)=>{const d=H(cellX(n.x,n.y)-x,cellY(n.y)-y);if(d<bd){bd=d;bi=i}});if(bi<0)return false;u.x=cellX(u.path[bi].x,u.path[bi].y);u.y=cellY(u.path[bi].y);u.pi=bi;return true};
const NBS=(p,x,y)=>NBR[y&1].map(([a,b])=>[x+a,y+b]).filter(([a,b])=>a>=0&&b>=0&&a<COLS&&b<ROWS).map(([a,b])=>p.grid[b][a]).filter(t=>t&&t.bp);
const isW=t=>t.bp.id==='wall'||t.bp.wall,adj=c=>NBS(c.p,c.x,c.y),adjT=c=>adj(c).filter(t=>!isW(t));
const round=(c,r)=>{const o=[];c.p.grid.forEach((row,y)=>row.forEach((t,x)=>{if(t&&t.bp&&t!==c.t&&H(cellX(x,y)-c.cx,cellY(y)-c.cy)<=r)o.push(t)}));return o};
const xy=(c,t)=>{for(let y=0;y<ROWS;y++){const x=c.p.grid[y].indexOf(t);if(x>=0)return{x:cellX(x,y),y:cellY(y)}}return{x:c.cx,y:c.cy}};
const lend=(t,k)=>{if(t.m2ld===S.t||!(t.cd>0))return;t.m2ld=S.t;t.cd-=.2*k};
const goal=(u,n)=>NEST?prg(u)>-n:EY-u.y<n*HH;
const zone=(c,x,y,o)=>{const el=o.el||'fire',r=o.r||.85;{const i=c.st.pt.findIndex(q=>q.z&&H(q.x-x,q.y-y)<.45);if(i>=0)msKill(c.st.pt.splice(i,1)[0].m)}/* 겹친 장판은 새것만 */c.st.pt.push({x,y,r,el,life:o.life||4,src:c.b.id,z:1,dps:o.dps!=null?o.dps:c.D/c.b.cd*(o.k||.7),hpk:o.hpk||0,m:msPatchMesh(x,y,r,el)});while(c.st.pt.length>18)msKill(c.st.pt.shift().m)};
/* 움직이는·기다리는 것(굴러가는 알, 지뢰, 얼음 조각상) */
const ent=(c,o)=>{o.life=o.life||6;o.hit=new Set();o.c=c;if(msM()&&Sc){try{const m=new THREE.Group(),k=o.size||.26,g=o.geo==='box'?new THREE.BoxGeometry(k*1.5,k*1.5,k*2):new THREE.SphereGeometry(k,14,10),a=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:o.col||0xffffff,roughness:.6})),e=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x1b1526,side:THREE.BackSide}));e.scale.setScalar(1.14);m.add(e,a);if(o.egg){m.scale.set(1,1.25,1);[[0,0,1],[.7,.3,.65],[-.6,.5,.6],[.2,-.75,.62],[-.5,-.5,-.7],[.5,.6,-.6]].forEach(([x,y,z])=>{const q=new THREE.Mesh(GC('msdt',()=>new THREE.SphereGeometry(.055,8,6)),new THREE.MeshBasicMaterial({color:0x8a4b1f}));q.position.set(x*k*.97,y*k*.97,z*k*.97);m.add(q)})}m.position.set(o.x,BH-o.y,k);Sc.add(m);o.m=m;c.st.om.push(m)}catch(e){}}
 o.m2k=()=>{if(o.m){try{Sc.remove(o.m);o.m.children[0].geometry.dispose();o.m.children.forEach(q=>q.material.dispose())}catch(e){}o.m=null}};if(MS2.fe&&o.m&&msV())try{MS2.fe(c,o)}catch(e){console.error('msfx',e)}(c.st.en=c.st.en||[]).push(o);if(c.st.en.length>14){c.st.en.shift().m2k()}return o};
/* 길을 거꾸로 굴러가기 */
const roll=(c,o)=>{const P=path(c.st,c.p);if(P.length<3)return;let i=P.length-1;if(o.from){let bd=9;P.forEach((q,k)=>{const d=H(q.x-o.from.x,q.y-o.from.y);if(d<bd){bd=d;i=k}});i=Math.min(P.length-1,i+1)}
 ent(c,{x:P[i].x,y:P[i].y,life:o.life||4,col:o.col,size:o.size||.28,egg:o.egg,r:o.r||.6,touch:o.f,step(e,dt){let s=(o.sp||3.2)*dt;while(s>0&&i>0){const n=P[i-1],d=H(n.x-e.x,n.y-e.y);if(d<=s){e.x=n.x;e.y=n.y;s-=d;i--}else{e.x+=(n.x-e.x)/d*s;e.y+=(n.y-e.y)/d*s;s=0}}if(i<=0)e.life=0;if(e.m){e.m.rotation.x-=dt*9;e.m.rotation.y+=dt*3}if(o.trail)o.trail(e,dt)}})};
const inR=(c,D)=>H(D.x-c.cx,D.y-c.cy)<=(trng(c.t)||2.4)+.3;
const segD=(u,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy||1,k=Math.max(0,Math.min(1,((u.x-a.x)*dx+(u.y-a.y)*dy)/l));return H(u.x-a.x-dx*k,u.y-a.y-dy*k)};
const frozen=u=>u.stun>0||u.slow>0||u.chl>1,top=(L,f)=>L.sort((a,b)=>f(b)-f(a))[0],gold=(c,g,o)=>{c.p.gold+=g;c.p.earn=(c.p.earn||0)+g;say(o||at(c),`+${g}G`)};
const E=(c,k)=>round(c,2.1).filter(t=>elOf(t.bp).includes(k));

/* ================= Lv3 이 타워만의 특기 ================= */
const U2=MS2.U={
wall:[['월세 인상','돈','새가 처음 옆을 지나갈 때 월세 2G를 받아요',{tick(c){for(const u of near(c,1.3))if(once(u,'rent',1e9)){use(c,'wall0');gold(c,2,u)}}}],
 ['층간소음','자리','벽을 많이 붙여 지을수록 지나는 새가 더 자주 깜짝 놀라 멈춰요',{tick(c){const n=adj(c).filter(isW).length;if(!every(c,'ns',Math.max(2.4,6-n*.7)))return;const u=near(c,1.5).sort((a,b)=>prg(b)-prg(a))[0];if(u){use(c,'wall1');stun(u,.7);say(u,'쿵쿵!')}}}]],
egg:[['알 굴리기','함정','8발마다 큰 알이 길을 거꾸로 굴러가며 닿는 새를 모두 쳐요',{hit(c){if(cnt(c,'rl',8)){use(c,'egg0');const d=c.D*2.2;roll(c,{from:c.tg,col:0xf2c27a,size:.32,egg:1,f:u=>hurt(c,u,d)})}}}],
 ['쌍란 조준','조준','같은 새만 쏠수록 한 발마다 +20%(최대 +160%)',{hit(c){const m=mt(c);if(m.yu===c.tg)m.yn=Math.min(8,m.yn+1);else{m.yu=c.tg;m.yn=0}if(m.yn){use(c,'egg1');hurt(c,c.tg,c.D*.2*m.yn)}}}]],
air:[['반송 처리','조종','체력이 25% 아래로 떨어진 하늘 새를 입구로 반송해요(새마다 1번)',{hit(c){for(const u of c.hits)if(u.hp>0&&u.hp<mh(u)*.25&&isA(u)&&!boss(u)&&once(u,'rtn',1e9)){use(c,'air0');move(u,u.x,cellY(0));say(u,'반송!')}}}],
 ['새벽 배송','자리','방금 들어온(위쪽 1/3) 하늘 새에게 피해 2배',{hit(c){for(const u of c.hits)if(u.hp>0&&u.y<BH/3){use(c,'air1');hurt(c,u,c.D)}}}]],
acorn:[['겨울 저장','모으기','쉴 때 도토리를 모아(최대 8개) 다음 발에 몰아 쏴요',{tick(c){if(!rng(c).length)mt(c).ac=Math.min(8,(mt(c).ac||0)+.2)},hit(c){const n=Math.floor(mt(c).ac||0);if(n>0){use(c,'acorn0');mt(c).ac=0;hurt(c,c.tg,c.D*.6*n);say(c.tg,`저장분 ${n}발!`);ring(c.tg.x,c.tg.y,.6)}}}],
 ['도토리 지뢰','함정','3발마다 길에 지뢰를 묻어요(최대 4개). 밟으면 쾅!',{hit(c){if(!cnt(c,'mn',3))return;const L=(c.st.en||[]).filter(e=>e.mine===c.t);if(L.length>=4)return;const Q=pathIn(c).filter(q=>!L.some(e=>H(e.x-q.x,e.y-q.y)<.5));if(!Q.length)return;const q=Q[(mt(c).mi=((mt(c).mi||0)+3))%Q.length],d=c.D*1.7;use(c,'acorn1');ent(c,{x:q.x,y:q.y,life:25,mine:c.t,col:0x8b5a2b,size:.17,r:.45,gnd:1,touch:(u,e)=>{for(const o of near(c,.95,e))hurt(c,o,d);ring(e.x,e.y,.95);msSfx('ms_blast');e.life=0}})}}]],
snack:[['배탈','연쇄','과자 먹으러 땅에 내려온 새가 배탈이 나 초마다 체력 3%를 잃어요',{tick(c){for(const u of live(c.p))if(u.bp.t==='A'&&u.gr>0&&mu(u).bt!==S.t){mu(u).bt=S.t;use(c,'snack0');hurt(c,u,mh(u)*(boss(u)?.001:.006))}}}],
 ['부스러기 길','조종','곁을 지나는 땅 새가 6초마다 멈춰서 주워 먹어요',{tick(c){let n=0;for(const u of near(c,1.6))if(u.bp.t==='G'&&n<3&&once(u,'crb',6)){n++;use(c,'snack1');stun(u,.8);say(u,'냠냠')}}}]],
pylon:[['두꺼비집 내리기','모으기','9초마다 2칸 안의 새를 모두 1초 감전시켜요',{tick(c){if(near(c,2).length&&every(c,'fb',9)){use(c,'pylon0');for(const u of near(c,2)){stun(u,1);hurt(c,u,pw(c,u,1.2))}ring(c.cx,c.cy,2);msSfx('ms_zap')}}}],
 ['전깃줄 앉기','조종','하늘 새가 전깃줄에 내려앉아 쉬어요. 이때 땅 타워도 맞혀요',{tick(c){for(const u of near(c,1.7))if(isA(u)&&!boss(u)&&once(u,'sit',1e9)){use(c,'pylon1');u.gr=1.4;say(u,'잠깐 앉자')}}}]],
cctv:[['현상 수배','조준','10초마다 가장 튼튼한 새를 수배! +40% 아프고, 잡으면 15G',{tick(c){const L=rng(c);if(L.length&&every(c,'wn',10)){const u=top(L,q=>q.hp);use(c,'cctv0');mark(u,.4,6);mu(u).wn=1;say(u,'수배 중!');ring(u.x,u.y,.7)}},die(c,D){if(D.u.m2&&D.u.m2.wn){D.u.m2.wn=0;gold(c,15,D)}}}],
 ['레이저 포인터','짝꿍','2칸 안의 내 타워가 모두 가장 튼튼한 새만 쏴요. 피해 +15%',{tick(c){const m=mt(c);if(!(m.lp&&m.lp.hp>0&&H(m.lp.x-c.cx,m.lp.y-c.cy)<=trng(c.t)+.4))m.lp=top(rng(c),q=>q.hp);const u=m.lp;if(!u)return;mark(u,.15,.6);for(const t of round(c,2.1))if(t.bp.d){use(c,'cctv1');t.foc={o:u,u:S.t+.5}}if(S.t-(m.bv||-9)>.3){m.bv=S.t;beam({x:c.cx,y:c.cy},u,0xff3b5c)}}}]],
net:[['그물 엮기','연쇄','같이 맞은 새는 한 몸! 하나가 멈추면 다 멈추고 피해도 나눠요',{hit(c){const g=c.hits.filter(u=>u.hp>0).slice(0,6);if(g.length>1){use(c,'net0');g.forEach((u,i)=>{mu(u).lk={g,u:S.t+4,k:.15,s:1};if(i)beam(g[i-1],u,0xfef3c7)})}},tick(c){for(const u of rng(c)){const L=u.m2&&u.m2.lk;if(L&&L.s&&L.u>S.t&&u.stun>.25)for(const o of L.g)if(o!==u&&o.hp>0&&!(o.stun>0)&&once(o,'nst',2.5)){use(c,'net0');stun(o,u.stun)}}}}],
 ['채집통','조종','4번 맞은 하늘 새는 채집통에 담겨 2초 동안 땅에 내려와요',{hit(c){for(const u of c.hits)if(u.hp>0&&isA(u)&&!boss(u)){const m=mu(u);m.nt=(m.nt||0)+1;if(m.nt>=4){m.nt=0;use(c,'net1');u.gr=2;say(u,'잡았다!')}}}}]],
ember:[['육즙 폭발','연쇄','8번 구우면 육즙이 펑! 둘레 새에게 불이 옮겨붙어요',{hit(c){for(const u of c.hits){const m=mu(u);m.ck=(m.ck||0)+1;if(m.ck>=8){m.ck=0;use(c,'ember0');say(u,'육즙 펑!');ring(u.x,u.y,1.3);hurt(c,u,c.D*5);for(const o of near(c,1.35,u)){hurt(c,o,c.D*3);burnU(o,c.b,1+(c.t.lv-1)*.5)}}}}}],
 ['기름 튀김','함정','불붙은 새가 쓰러진 자리에 3초 동안 불바다가 생겨요',{die(c,D){if(D.u.bn>0&&H(D.x-c.cx,D.y-c.cy)<3&&!D.oil){D.oil=1;use(c,'ember1');zone(c,D.x,D.y,{el:'fire',life:3,k:2.6,r:1})}}}]],
lava:[['분화 주기','모으기','12초마다 분화! 사거리 안 길 5곳에 용암이 떨어져요',{tick(c){const Q=pathIn(c);if(Q.length&&rng(c).length&&every(c,'er',12)){use(c,'lava0');for(let i=0;i<5;i++){const q=Q[Math.floor(i*Q.length/5)];zone(c,q.x,q.y,{el:'fire',life:4,k:1.5,r:.75})}ring(c.cx,c.cy,trng(c.t),'fring');msSfx('ms_boom')}}}],
 ['용암 굳히기','짝꿍','얼거나 느려진 새가 맞으면 용암이 굳어 1초 멈추고 3.5배 피해',{hit(c){for(const u of c.hits)if(u.hp>0&&frozen(u)&&once(u,'hd',5)){use(c,'lava1');stun(u,1);hurt(c,u,c.D*2.5);say(u,'굳었다!')}}}]],
sun:[['일직선 화상','자리','등대와 맞은 새 사이의 새도 모두 타요. 직선 길에 좋아요',{hit(c){const a={x:c.cx,y:c.cy};let n=0;for(const u of live(c.p))if(u!==c.tg&&segD(u,a,c.tg)<.5){n++;hurt(c,u,c.D*.7)}if(n){use(c,'sun0');beam(a,c.tg,0xffb020)}}}],
 ['낮과 밤','위험','낮 10초는 피해 2배, 밤 7초는 절반 속도로 쏴요',{tick(c){const d=S.t%17<10;if(mt(c).dn!==d){mt(c).dn=d;say(at(c),d?'낮이다!':'밤이다…');if(MS2.fx&&msV())MS2.fx(c,d?'day':'night',[])}if(!d&&c.t.cd>0)c.t.cd+=.1},hit(c){if(S.t%17<10){use(c,'sun1');bonus(c,1)}}}]],
firework:[['피날레','모으기','6번째 발사마다 4마리에게 펑펑! 불똥이 떨어져 땅 새도 타요',{hit(c){if(!cnt(c,'fn',6))return;use(c,'firework0');rng(c).sort((a,b)=>prg(b)-prg(a)).slice(0,4).forEach((u,i)=>msLater(c.st,()=>{for(const o of near(c,.9,u))hurt(c,o,c.D*.6);hurt(c,u,c.D*1.1);ring(u.x,u.y,.9);zone(c,u.x,u.y+.3,{el:'fire',life:3,r:.6,k:.7});msSfx('ms_pop')},i*.12))}}],
 ['불꽃 구경','조종','폭죽이 터지면 아래 땅 새들이 구경하느라 멈춰요',{hit(c){for(const u of near(c,1.8,c.tg))if(u.bp.t==='G'&&once(u,'fw',5)){use(c,'firework1');stun(u,.9);say(u,'우와~')}}}]],
ice:[['미끄덩','조종','3번 맞은 새는 노른자에 미끄러져 뒤로 두 칸 쭉 밀려요',{hit(c){for(const u of c.hits)if(u.hp>0){const m=mu(u);m.sl=(m.sl||0)+1;if(m.sl>=3&&!(u.kbt>0)){m.sl=0;use(c,'ice0');kbU(u,2);say(u,'미끄덩')}}}}],
 ['반숙 터짐','함정','사거리 안에서 쓰러진 새 자리에 반숙이 터져 4초 동안 빙판이 돼요',{die(c,D){if(!D.eg&&inR(c,D)){D.eg=1;use(c,'ice1');zone(c,D.x,D.y,{el:'ice',life:4,r:1.1,k:.8})}}}]],
frost:[['얼음!','연쇄','언 새 곁을 지나가는 새도 같이 얼어요(새마다 6초에 1번)',{tick(c){for(const u of rng(c))if(u.stun>0&&u.fzT>S.t)for(const o of near(c,.75,u))if(!(o.stun>0)&&once(o,'cf',6)){use(c,'frost0');frz(c,o,.9);say(o,'얼음!')}}}],
 ['땡!','모으기','얼음이 풀리는 순간, 언 동안 맞은 피해의 70%를 한 번 더',{tick(c){for(const u of rng(c)){const m=mu(u);if(u.stun>0){if(m.wt==null)m.wt=0}}for(const u of live(c.p)){const m=u.m2;if(m&&m.wt!=null&&!(u.stun>0)){const d=Math.min(m.wt*.7,mh(u)*(boss(u)?.03:.3));m.wt=null;if(d>0){use(c,'frost1');hurt(c,u,d);say(u,'땡!');ring(u.x,u.y,.5)}}}}}]],
bliz:[['냉방병','자리','찬바람을 4초 넘게 쐰 새는 받는 피해 +30%(길이 오래 도는 곳에)',{tick(c){for(const u of rng(c)){const m=mu(u);m.cl=(m.cl||0)+.2;if(m.cl>=4){use(c,'bliz0');mark(u,.3,1.5);if(once(u,'clS',9))say(u,'에취!')}}}}],
 ['강풍 버튼','위험','9초마다 사거리 안 새를 모두 뒤로 밀고, 2초 쉬어요',{tick(c){const L=rng(c);if(L.length>1&&every(c,'gs',9)){use(c,'bliz1');L.forEach(u=>kbU(u,1.5));c.t.cd=Math.max(0,c.t.cd||0)+2;ring(c.cx,c.cy,trng(c.t),'fring')}}}]],
cryo:[['얼음 조각상','함정','느려진 새가 쓰러지면 조각상이 남아, 부딪힌 새를 얼려요',{die(c,D){if((D.u.stun>0||D.u.chl>1||D.u.slow>0)&&H(D.x-c.cx,D.y-c.cy)<3&&!D.ic){D.ic=1;use(c,'cryo0');ent(c,{x:D.x,y:D.y,life:6,geo:'box',col:0x9fe3ff,size:.2,r:.55,gnd:1,touch:u=>{frz(c,u,.8);hurt(c,u,pw(c,u,1.5))}})}}}],
 ['급속 냉동','한방','새가 어는 순간 체력 8% 피해, 둘레 새도 차가워져요',{tick(c){for(const u of rng(c))if(u.frU>S.t&&once(u,'qf',3)){use(c,'cryo1');hurt(c,u,mh(u)*(boss(u)?.01:.08));say(u,'꽁!');for(const o of near(c,1.3,u))if(!im(o,'slow'))o.chl=Math.min(5.5,(o.chl||0)+2)}}}]],
static:[['문질문질','자리','사거리 안을 오래 걸은 새일수록 정전기가 쌓여 세게 터져요',{tick(c){for(const u of rng(c))if(!(u.stun>0)){const m=mu(u);m.st=Math.min(6,(m.st||0)+.2)}},hit(c){for(const u of c.hits){const n=u.m2&&u.m2.st||0;if(u.hp>0&&n>=1){u.m2.st=0;use(c,'static0');hurt(c,u,c.D*.35*n);if(n>=3)say(u,'파직!')}}}}],
 ['찰싹 정전기','조종','6발마다 맞은 새와 옆 새가 달라붙어 0.8초 멈춰요',{hit(c){if(!cnt(c,'ck',6))return;const o=near(c,1.8,c.tg).filter(u=>!boss(u)).sort((a,b)=>dist(a,c.tg)-dist(b,c.tg))[0];if(!o)return;use(c,'static1');move(o,c.tg.x,c.tg.y);stun(o,.8);stun(c.tg,.8);beam(o,c.tg,0xfef08a);say(c.tg,'찰싹!')}}]],
thunder:[['예보 적중','함정','8초마다 앞선 새의 길 앞에 예고 표시, 2초 뒤 큰 벼락',{tick(c){const L=live(c.p);if(!L.length||!every(c,'fc',8))return;const u=top(L,prg);let q={x:u.x,y:u.y};if(u.bp.t==='G'&&u.path&&u.path.length){const n=u.path[Math.min(u.path.length-1,u.pi+1)];q={x:cellX(n.x,n.y),y:cellY(n.y)}}else q.y+=1;use(c,'thunder0');ring(q.x,q.y,1.1);const e=()=>{for(const o of near(c,1.15,q)){hurt(c,o,c.D*3.2);stun(o,.5)}if(msV()){artFx('bolt',{x:q.x,y:BH-q.y,z:.3,big:1});msSfx('ms_zap')}};msLater(c.st,()=>ring(q.x,q.y,1.1),1);msLater(c.st,e,2)}}],
 ['오보 만회','위험','2마리 이하면 오보로 쌓이고, 3마리 이상 맞히면 한꺼번에 만회해요',{hit(c){const m=mt(c);if(c.hits.length<=2){m.ob=Math.min(4,(m.ob||0)+1);use(c,'thunder1')}else if(m.ob){use(c,'thunder1');bonus(c,.75*m.ob);say(c.tg,`오보 ${m.ob}번 만회!`);m.ob=0}}}]],
storm:[['월요병','조종','기절에서 깬 새는 하품하느라 3초 동안 느려요',{tick(c){for(const u of rng(c))if(u.stun>0)mu(u).mw=1;for(const u of live(c.p))if(u.m2&&u.m2.mw&&!(u.stun>0)){u.m2.mw=0;use(c,'storm0');slow(u,3);say(u,'하암~')}}}],
 ['야근','모으기','5초 일할 때마다 새 1마리씩 더 때려요(최대 +4). 쉬면 퇴근',{tick(c){const m=mt(c);if(rng(c).length){m.ws=m.ws==null?S.t:m.ws;m.wl=S.t}else if(m.wl!=null&&S.t-m.wl>3){m.ws=null;m.wn=0}},hit(c){const m=mt(c),n=m.ws!=null?Math.min(4,Math.floor((S.t-m.ws)/5)):0;if(n>(m.wn||0)){m.wn=n;say(at(c),`야근 ${n*5}초째`)}if(n){const L=rng(c).filter(u=>!c.hits.includes(u)).slice(0,n);if(L.length)use(c,'storm1');for(const u of L){hurt(c,u,c.D*.6);beam({x:c.cx,y:c.cy},u,0xc4b5fd)}}}}]],
tesla:[['코일 연결','짝꿍','4칸 안의 코일끼리 번개 줄이 이어져, 지나는 새가 감전돼요',{tick(c){c.p.grid.forEach((row,y)=>row.forEach((o,x)=>{if(!o||!o.bp||o===c.t||o.bp.id!=='tesla'||y*99+x<c.y*99+c.x)return;const q={x:cellX(x,y),y:cellY(y)},a={x:c.cx,y:c.cy};if(H(q.x-a.x,q.y-a.y)>4.1)return;let n=0;for(const u of live(c.p))if(segD(u,a,q)<.55){n++;hurt(c,u,pw(c,u,.2)*2.4)}if(n)use(c,'tesla0');if(S.t-(mt(c).bv||-9)>.38){mt(c).bv=S.t;beam(a,q,n?0xfef08a:0x7dd3fc,.42)}}))}}],
 ['과부하 방전','위험','6초 동안 쏘면 꽉 차서 사거리 전체 방전, 그 뒤 1초 쉬어요',{hit(c){const m=mt(c);if(S.t-(m.ol||-9)>1.5)m.oh=0;m.oh=(m.oh||0)+Math.min(.5,S.t-(m.ol||S.t));m.ol=S.t;if(m.oh>=6){m.oh=0;use(c,'tesla1');for(const u of rng(c))hurt(c,u,pw(c,u,3.2));c.t.cd+=1;ring(c.cx,c.cy,trng(c.t));msSfx('ms_nova')}}}]],
breeze:[['회전 모드','자리','선풍기가 빙글 돌며, 바람 닿는 쪽 새들이 뒤로 걸어요',{tick(c){const a=S.t*1.05%6.283;for(const u of rng(c)){if(Math.abs(angD(Math.atan2(u.y-c.cy,u.x-c.cx),a))<.65){use(c,'breeze0');cnf(u,.35);hurt(c,u,pw(c,u,.07))}}if(msV()&&!mt(c).fan&&Sc){const m=new THREE.Mesh(new THREE.CircleGeometry(trng(c.t),14,-.65,1.3),new THREE.MeshBasicMaterial({color:0x5eead4,transparent:true,opacity:.42,depthWrite:false,side:THREE.DoubleSide}));m.position.set(c.cx,BH-c.cy,.09);Sc.add(m);c.st.om.push(m);mt(c).fan=m;(c.st.fan=c.st.fan||[]).push([m,c.t,c.x,c.y])}}}],
 ['벽쿵','한방','3번 맞은 새는 2칸 날아가 벽에 쿵! 0.8초 기절(8초에 1번)',{hit(c){for(const u of c.hits)if(u.hp>0){const m=mu(u);m.g3=(m.g3||0)+1;if(m.g3>=3&&once(u,'wk',8)){m.g3=0;use(c,'breeze1');kbU(u,2,!im(u,'kb')&&!boss(u));stun(u,.8);hurt(c,u,c.D*2.5);say(u,'쿵!')}}}}]],
wind:[['방울 합체','연쇄','2발마다 방울이 커져 곁의 새까지 삼키고, 둘이 함께 떠올라요',{hit(c){if(!cnt(c,'mg',2))return;const u=near(c,1.8,c.tg).filter(o=>!(o.fl>0)&&!(o.bbt>0)&&!boss(o)&&!im(o,'kb')).sort((a,b)=>dist(a,c.tg)-dist(b,c.tg))[0];if(!u)return;use(c,'wind0');u.fl=1.2;u.bbt=3;u.fpop=c.D;u.fsrc='wind';hurt(c,u,c.D*.8);hurt(c,c.tg,c.D*.8);beam(u,c.tg,0xc4f1ff);say(c.tg,'합체!')}}],
 ['뒤로 배달','조종','방울이 터질 때 새를 한 칸 반 뒤에 내려놓아요',{tick(c){for(const u of live(c.p)){if(u.fl>0&&u.fsrc==='wind')mu(u).fw=1;else if(u.m2&&u.m2.fw){u.m2.fw=0;use(c,'wind1');kbU(u,1.5,!boss(u))}}}}]],
twister:[['감자칩 모으기','조종','맞은 하늘 새 둘레 새들을 한곳으로 끌어모아요',{hit(c){let n=0;for(const u of near(c,2.2,c.tg))if(isA(u)&&!boss(u)&&once(u,'gt',3)){n++;move(u,u.x+(c.tg.x-u.x)*.7,u.y+(c.tg.y-u.y)*.7)}if(n){use(c,'twister0');ring(c.tg.x,c.tg.y,1)}}}],
 ['케첩 추가','짝꿍','3번 맞으면 케첩 범벅! 5초 동안 모든 타워에게 +35% 아파요',{hit(c){const m=mu(c.tg);m.kc=(m.kc||0)+1;if(m.kc>=3){m.kc=0;use(c,'twister1');mark(c.tg,.35,5);say(c.tg,'케첩!')}}}]],
tornado:[['집 떠나면 고생','자리','멀리 있는 새일수록 더 아파요(사거리 끝에서 +90%)',{hit(c){const r=trng(c.t);for(const u of c.hits)if(u.hp>0){use(c,'tornado0');hurt(c,u,c.D*.9*Math.min(1,H(u.x-c.cx,u.y-c.cy)/r))}}}],
 ['이삿짐 쏟기','조종','8초마다 가까운 새 3마리를 맨 뒤 새 자리로 옮겨 쏟아요',{tick(c){const L=rng(c).filter(u=>!boss(u));if(L.length<3||!every(c,'mv',8))return;L.sort((a,b)=>prg(a)-prg(b));const q={x:L[0].x,y:L[0].y};use(c,'tornado1');L.slice(-3).forEach(u=>{move(u,q.x,q.y);hurt(c,u,c.D*1.5)});ring(q.x,q.y,.9);say(L[0],'이삿짐이요~')}}]],
flu:[['기침 전파','연쇄','독 걸린 새가 2초마다 곁의 새에게 독을 옮겨요',{tick(c){if(!every(c,'cg',2))return;let n=0;for(const u of rng(c))if(u.ps>0&&n<6){const o=near(c,1.3,u).find(q=>!(q.ps>0)&&!im(q,'poison'));if(o){n++;use(c,'flu0');addPois(o,u.pv||8,'flu');say(o,'콜록')}}}}],
 ['독감 좀비','연쇄','독이 쌓인 새가 쓰러지면 좀비가 돼 거꾸로 걸으며 독을 옮겨요',{die(c,D){if(D.zb||!(D.u.pst>=3)||!inR(c,D)||S.t-(mt(c).zb||-9)<2.5)return;D.zb=1;mt(c).zb=S.t;use(c,'flu1');say(D,'으어어…');const pv=D.u.pv||8;roll(c,{from:D,col:0x7ccf3a,size:.24,sp:1.3,life:5,f:u=>{hurt(c,u,pw(c,u,2.2));if(!im(u,'poison')){addPois(u,pv,'flu');addPois(u,pv,'flu')}}})}}]],
flytrap:[['한입에 꿀꺽','위험','체력 22% 아래 새는 한입에! 대신 2초 소화하느라 쉬어요',{hit(c){for(const u of c.hits)if(u.hp>0&&!boss(u)&&u.hp<mh(u)*.22){use(c,'flytrap0');hurt(c,u,u.hp+1+(u.sh||0));c.t.cd+=2;say(u,'꿀꺽');if(msV())artFx('gulp',{u});break}}}],
 ['길어지는 혀','모으기','새가 쓰러질 때마다 혀가 길어져 사거리가 늘어요(최대 +1.2칸)',{die(c,D){const m=mt(c);if(inR(c,D)&&(m.tn||0)<20){m.tn=(m.tn||0)+1;c.t.r+=.06;use(c,'flytrap1');if(m.tn%5===0)say(at(c),'날름~')}}}]],
acid:[['초장 찍먹','짝꿍','초장 묻은 새는 다음 큰 한 방을 1.8배로 맞아요(5초에 1번)',{hit(c){for(const u of c.hits)if(u.hp>0&&once(u,'dp',5)){use(c,'acid0');mu(u).dip=S.t+4}}}],
 ['초장 부먹','함정','5발마다 길에 넓은 초장 늪을 5초 동안 부어요',{hit(c){if(cnt(c,'bm',5)){use(c,'acid1');zone(c,c.tg.x,c.tg.y,{el:'poison',life:5,r:1.5,k:1})}}}]],
skunk:[['냄새 배임','함정','맞은 새가 3초 동안 걸어간 자리마다 냄새 길이 남아요',{hit(c){mu(c.tg).trl=S.t+3},tick(c){if(!every(c,'tr',.6))return;const u=live(c.p).find(q=>q.m2&&q.m2.trl>S.t);if(u){use(c,'skunk0');zone(c,u.x,u.y,{el:'poison',life:2.6,r:.6,k:1.6})}}}],
 ['박치기 소동','연쇄','헷갈린 새가 다른 새와 부딪히면 둘 다 아야!',{tick(c){for(const u of live(c.p))if(u.cnf>0)for(const o of near(c,.75,u))if(once(u,'bp',1.5)){use(c,'skunk1');hurt(c,u,pw(c,u,2.5));hurt(c,o,pw(c,o,2.5));stun(o,.3);say(u,'꽁!')}}}]],
steam:[['압력솥','모으기','8발째에 사거리 전체 폭발! 3초 쉬면 김이 빠져요',{hit(c){const m=mt(c);if(S.t-(m.pl||-9)>3)m.pr=0;m.pl=S.t;m.pr=(m.pr||0)+1;if(m.pr>=8){m.pr=0;use(c,'steam0');for(const u of rng(c))hurt(c,u,c.D*2.4);ring(c.cx,c.cy,trng(c.t),'fring');msSfx('ms_blast');say(at(c),'치익! 펑!')}}}],
 ['냉탕 온탕','짝꿍','2발마다 바닥이 바뀌어요: 곁에 불 타워면 온탕(불), 얼음 타워면 냉탕(얼음)',{hit(c){if(!cnt(c,'ct',2))return;const f=E(c,'fire').length,i=E(c,'ice').length;if(!f&&!i)return;const m=mt(c),el=f&&i?(m.ctf=!m.ctf)?'fire':'ice':f?'fire':'ice';use(c,'steam1');zone(c,c.tg.x,c.tg.y,{el,life:4,r:1.15,k:1});hurt(c,c.tg,c.D*.7)}}]],
plasma:[['과열','위험','10발마다 3초 멈추지만, 문이 열려 2칸 안 새가 익어요',{hit(c){if(cnt(c,'ht',10)){use(c,'plasma0');c.t.cd+=3;mt(c).op=S.t+3;say(at(c),'과열!')}},tick(c){if(!(mt(c).op>S.t))return;for(const u of near(c,2.2))hurt(c,u,pw(c,u,.2)*2.6);if(S.t-(mt(c).bv||-9)>.45){mt(c).bv=S.t;ring(c.cx,c.cy,2.2)}}}],
 ['해동 버튼','짝꿍','얼거나 느린 새에게 3배 피해, 대신 녹아서 다시 움직여요',{hit(c){for(const u of c.hits)if(u.hp>0&&frozen(u)){use(c,'plasma1');hurt(c,u,c.D*2);u.slow=0;u.stun=0;u.chl=0;say(u,'해동!')}}}]],
firestorm:[['불길 산책','함정','10초마다 불회오리가 길을 거꾸로 걸어가며 불씨를 남겨요',{tick(c){if(rng(c).length&&every(c,'wk',10)){use(c,'firestorm0');let z=0;roll(c,{from:{x:c.cx,y:c.cy},col:0xff7a1a,size:.24,sp:2.2,life:5,f:u=>hurt(c,u,pw(c,u,3)),trail:(e,dt)=>{z+=dt;if(z>.6){z=0;zone(c,e.x,e.y,{el:'fire',life:2.5,r:.6,k:1})}}})}}}],
 ['불 나눠 쓰기','짝꿍','2발마다 2칸 안 불 타워 하나하나에서도 불똥이 날아가 새를 맞혀요',{hit(c){if(!cnt(c,'fsh',2))return;const L=E(c,'fire').slice(0,4);let n=0;for(const t of L){const q=xy(c,t),u=near(c,Math.max(2.6,trng(t)||0),q)[n%2]||c.tg;if(!(u.hp>0))continue;if(!n)use(c,'firestorm1');n++;hurt(c,u,c.D*.8);beam(q,u,0xfb923c)}}}]],
pyre:[['맵기 단계','모으기','2마리 쓰러질 때마다 맵기 +1. 매울수록 국물이 멀리 튀어요(5단계)',{die(c,D){if(inR(c,D)){const m=mt(c);m.hk=(m.hk||0)+1;m.hT=S.t;const l=Math.min(5,m.hk>>1);if(l>(m.hv||0)){m.hv=l;say(at(c),`맵기 ${l}단계`)}}},hit(c){const m=mt(c);if(S.t-(m.hT||0)>12){m.hk=0;m.hv=0}if(m.hv){use(c,'pyre0');const r=.9+m.hv*.3;for(const u of near(c,r,c.tg).slice(0,8))hurt(c,u,c.D*.45);if(m.hv>=3)ring(c.tg.x,c.tg.y,r)}}}],
 ['얼얼한 혀','조종','불과 독에 둘 다 걸린 새는 얼얼해서 1초 동안 뒤로 걸어요',{hit(c){for(const u of c.hits)if(u.bn>0&&u.ps>0&&once(u,'nm',6)){use(c,'pyre1');cnf(u,1);say(u,'얼얼…')}}}]],
aurora:[['전기장판 켜기','함정','가까운 길에 장판을 깔아요. 얼음과 감전이 번갈아 나와요',{tick(c){const Q=path(c.st,c.p);if(!Q.length)return;const q=Q.reduce((a,b)=>H(a.x-c.cx,a.y-c.cy)<=H(b.x-c.cx,b.y-c.cy)?a:b),ph=Math.floor(S.t/2.5)%2;if(mt(c).ph!==ph){mt(c).ph=ph;zone(c,q.x,q.y,{el:ph?'zap':'ice',life:2.5,r:.95,dps:0})}for(const u of near(c,.95,q)){if(!ph){if(once(u,'pa',5)){use(c,'aurora0');frz(c,u,.8)}}else if(once(u,'pb',2.5)){use(c,'aurora0');hurt(c,u,c.D*1.1)}}}}],
 ['극과 극','연쇄','언 새를 때리면 전기가 튀어 옆 새 3마리도 60% 피해',{hit(c){for(const h of c.hits.slice(0,2))if(h.stun>0||h.slow>0){const L=near(c,2.2,h).filter(u=>!c.hits.includes(u)).slice(0,3);if(L.length)use(c,'aurora1');for(const u of L){hurt(c,u,c.D*.6);beam(h,u,0xa5f3fc)}}}}]],
whiteout:[['갈아 섞기','조종','7초마다 가장 앞선 새와 맨 뒤 새의 자리를 바꿔요',{tick(c){const L=rng(c).filter(u=>!boss(u)&&u.bp.t==='G');if(L.length<3||!every(c,'mx',7))return;L.sort((a,b)=>prg(b)-prg(a));const a=L[0],z=L[L.length-1],q={x:a.x,y:a.y};if(!move(a,z.x,z.y))return;use(c,'whiteout0');move(z,q.x,q.y);kbU(z,1,true);say(a,'섞섞!');ring(a.x,a.y,.7)}}],
 ['빙수 한 그릇','모으기','사거리 안에서 새 6마리가 쓰러지면 눈사태! 모두 얼고 큰 피해',{die(c,D){if(H(D.x-c.cx,D.y-c.cy)>trng(c.t)+.3)return;const m=mt(c);m.sc=(m.sc||0)+1;if(m.sc>=6){m.sc=0;use(c,'whiteout1');for(const u of rng(c)){frz(c,u,1.3);hurt(c,u,pw(c,u,8))}ring(c.cx,c.cy,trng(c.t),'fring');say(at(c),'빙수 나왔습니다!');msSfx('ms_freeze')}}}]],
frostbane:[['유통기한 5초','한방','맞은 새에게 날짜 도장! 5초 뒤 남은 체력 16%가 상해요',{hit(c){for(const u of c.hits)if(u.hp>0&&once(u,'xp',9)){use(c,'frostbane0');msLater(c.st,()=>{if(u.hp>0){hurt(c,u,u.hp*(boss(u)?.02:.16));say(u,'상했다…')}},5)}}}],
 ['녹기 전에','위험','웨이브 시작엔 +90%! 점점 약해지다, 녹으면 새를 느리게 해요',{hit(c){const f=.9*(1-(S.t-Math.max(mt(c).wz||0,c.st.wT||0))/25);use(c,'frostbane1');if(f>.03)bonus(c,f);if(f<.45)c.hits.forEach(u=>slow(u,2.5))}}]],
tempest:[['대피 안내','조종','출구 바로 앞까지 온 새를 3칸 돌려보내요(새마다 1번)',{tick(c){for(const u of near(c,trng(c.t)))if(goal(u,2.2)&&!boss(u)&&once(u,'ev',1e9)){use(c,'tempest0');kbU(u,3,true);say(u,'대피하세요!')}}}],
 ['삐- 경보','짝꿍','보스나 덩치 큰 새가 있으면 5초마다 알림! 모든 타워가 바로 한 발 쏴요',{tick(c){if(!live(c.p).some(u=>boss(u)||mh(u)>=2500)||!every(c,'al',5))return;use(c,'tempest1');c.p.grid.forEach(r=>r.forEach(t=>{if(t&&t.bp&&t.bp.d&&t.cd>0&&t!==c.t)t.cd=0}));say(at(c),'삐- 경보!')}}]],
venomvolt:[['꽂은 만큼','자리','옆에 붙은 타워 수만큼 다른 새에게도 40% 전기를 쏴요',{hit(c){const n=Math.min(5,adjT(c).length);if(!n)return;const L=rng(c).filter(u=>!c.hits.includes(u)).slice(0,n);if(L.length)use(c,'venomvolt0');for(const u of L){hurt(c,u,c.D*.4);beam({x:c.cx,y:c.cy},u,0xc084fc)}}}],
 ['누전','연쇄','독 걸린 새가 쓰러지면 남은 독이 옆 새 2마리에게 그대로 넘어가요',{die(c,D){const u=D.u;if(!(u.pst>0)||D.lk||H(D.x-c.cx,D.y-c.cy)>trng(c.t)+.5)return;D.lk=1;for(const o of near(c,2,D).filter(q=>!im(q,'poison')).slice(0,2)){use(c,'venomvolt1');for(let i=0;i<u.pst;i++)addPois(o,u.pv||8,'venomvolt');beam(D,o,0xa3e635)}}}]],
miasma:[['환기 실패','자리','옆이 3칸 이상 막히면 독가스가 고여요. 막힐수록 넓어요',{hit(c){const n=adj(c).length;if(n>=3&&cnt(c,'vt',4)){use(c,'miasma0');zone(c,c.tg.x,c.tg.y,{el:'poison',life:7,r:.7+n*.14,k:.9})}}}],
 ['방귀 뀐 새','조준','5초마다 가장 튼튼한 새가 냄새를 달고 다녀 옆 새들이 계속 아파요',{tick(c){const L=rng(c);if(L.length&&every(c,'ft',5)){const u=top(L,q=>q.hp);mu(u).ft=S.t+5;say(u,'나 아니야!')}for(const u of live(c.p))if(u.m2&&u.m2.ft>S.t)for(const o of near(c,1.3,u)){use(c,'miasma1');hurt(c,o,pw(c,o,.2)*3)}}}]]};

/* ================= 공용 효과(같은 효과 = 같은 이름) ================= */
const top3=(c)=>c.y<ROWS/3,bot3=c=>c.y>=ROWS*2/3,big=u=>u.bp.sp>=1.5;
const G2=MS2.G={
/* Lv6 어디에 놓을까 */
solo:['외톨이','자리','옆 6칸에 타워가 없으면 피해 +45%',{on:c=>!adjT(c).length,hit(c){if(G2.solo[3].on(c)){use(c,'solo');bonus(c,.45)}}}],
pack:['사거리 빌리기','짝꿍','옆 타워의 사거리도 써서 3발마다 그쪽 새도 쏴요(60%)',{on:c=>adjT(c).length>0,hit(c){const A=adjT(c);if(!A.length||!cnt(c,'pk',3))return;const done=[...c.hits];for(const t of A.slice(0,4)){const q=xy(c,t),u=live(c.p).filter(o=>!done.includes(o)&&okT(c.b,o)&&H(o.x-q.x,o.y-q.y)<=(trng(t)||1.5)).sort((a,b)=>prg(b)-prg(a))[0];if(u){done.push(u);use(c,'pack');hurt(c,u,c.D*.6);beam({x:c.cx,y:c.cy},u,c.b.col)}}}}],
wallb:['벽 튕기기','자리','옆에 붙은 벽 하나마다 새 한 마리에게 더 튕겨요(45%)',{on:c=>adj(c).some(isW),hit(c){const n=adj(c).filter(isW).length;if(!n)return;const L=near(c,2.4,c.tg).filter(u=>!c.hits.includes(u)).slice(0,n);if(L.length)use(c,'wallb');let a=c.tg;for(const u of L){hurt(c,u,c.D*.45);beam(a,u,c.b.col);a=u}}}],
front:['문지기','자리','입구 쪽(위 1/3)에 지으면 새를 느리게 하고 피해 +30%',{on:top3,hit(c){if(top3(c)){use(c,'front');bonus(c,.3);c.hits.forEach(u=>slow(u,1))}}}],
goalk:['골키퍼','자리','출구 쪽(아래 1/3)에 지으면 8발마다 앞선 새를 쳐내요. 피해 +20%',{on:bot3,hit(c){if(!bot3(c))return;use(c,'goalk');bonus(c,.2);if(cnt(c,'gk',8)){const u=top(rng(c),prg);if(u){kbU(u,1);say(u,'막았다!')}}}}],
twin:['쌍둥이','짝꿍','3칸 안에 같은 타워가 있으면 3발마다 함께 한 발 더',{on:c=>round(c,3.1).some(t=>t.bp.id===c.b.id),hit(c){if(G2.twin[3].on(c)&&cnt(c,'tw',3)){use(c,'twin');bonus(c,1.2);beam({x:c.cx,y:c.cy},c.tg,c.b.col)}}}],
lend:['합동 사격','짝꿍','옆에 붙은 타워가 3번 쏠 때마다 이 타워도 그 새에게 같이 한 발',{on:c=>adjT(c).some(t=>t.bp.d),join(c,u){if(!cnt(c,'jn',3))return;use(c,'lend');hurt(c,u,MS_PASS(c.b)?pw(c,u,1):c.D*.8);beam({x:c.cx,y:c.cy},u,0xf472b6)}}],
mix:['섞어찌개','짝꿍','옆에 붙은 다른 속성 하나마다 피해 +22%',{on:c=>G2.mix[3].n(c)>0,n:c=>{const me=elOf(c.b),s=new Set();adjT(c).forEach(t=>elOf(t.bp).forEach(e=>{if(!me.includes(e))s.add(e)}));return s.size},hit(c){const n=G2.mix[3].n(c);if(n){use(c,'mix');bonus(c,.22*n)}}}],
path:['길목 지킴이','자리','사거리 안에 길이 한 칸 지날 때마다 피해 +4%(최대 +48%)',{on:c=>pathIn(c).length>5,hit(c){const n=Math.min(12,pathIn(c).length);if(n){use(c,'path');bonus(c,.04*n)}}}],
edge:['구석 자리','자리','맨 왼쪽·오른쪽 줄에 지으면 3발마다 가로 한 줄을 훑어요',{on:c=>c.x===0||c.x===COLS-1,hit(c){if((c.x===0||c.x===COLS-1)&&cnt(c,'eg',3)){use(c,'edge');const y=c.tg.y;for(const u of live(c.p))if(Math.abs(u.y-y)<.55)hurt(c,u,c.D*.9);beam({x:0,y},{x:COLS+.5,y},c.b.col)}}}],
/* Lv9 누구를 노릴까 */
big:['거인 사냥','조준','3발마다 사거리 안 가장 튼튼한 새에게 한 발 더 + 남은 체력 3%',{hit(c){if(!cnt(c,'bg',3))return;const u=top(rng(c),q=>q.hp);if(u){use(c,'big');hurt(c,u,c.D+u.hp*(boss(u)?.004:.03));beam({x:c.cx,y:c.cy},u,0xfb923c)}}}],
small:['마무리 청소','조준','체력이 절반 아래로 떨어진 새에게 피해 +90%',{hit(c){for(const u of c.hits)if(u.hp>0&&u.hp<mh(u)*.5){use(c,'small');hurt(c,u,c.D*.9)}}}],
fast:['과속 단속','조준','발 빠른 새에게 피해 +60%, 1.5초 느리게',{hit(c){for(const u of c.hits)if(u.hp>0&&big(u)){use(c,'fast');hurt(c,u,c.D*.6);slow(u,1.5)}}}],
air:['대공 사격','조준','하늘 새에게 피해 +55%',{hit(c){for(const u of c.hits)if(u.hp>0&&u.bp.t==='A'){use(c,'air');hurt(c,u,c.D*.55)}}}],
swarm:['떼 잡이','조준','맞은 새 둘레에 4마리 넘게 뭉쳐 있으면 모두에게 50% 피해',{hit(c){const L=near(c,1.3,c.tg);if(L.length>=3){use(c,'swarm');hurt(c,c.tg,c.D*.5);for(const u of L)hurt(c,u,c.D*.5);ring(c.tg.x,c.tg.y,1.1)}}}],
lone:['일대일','조준','사거리 안에 새가 2마리 이하면 피해 +60%',{hit(c){if(rng(c).length<=2){use(c,'lone');bonus(c,.6)}}}],
fresh:['첫인사','조준','이 타워가 처음 맞히는 새에게 피해 2.2배',{hit(c){for(const u of c.hits){const f=mu(u).fr=mu(u).fr||{};if(!f[c.b.id]){f[c.b.id]=1;if(u.hp>0){use(c,'fresh');hurt(c,u,c.D*1.2)}}}}}],
last:['마지막 방어선','조준','출구 4칸 안까지 온 새에게 피해 +75%',{hit(c){for(const u of c.hits)if(u.hp>0&&goal(u,4)){use(c,'last');hurt(c,u,c.D*.75)}}}],
ctrl:['꼼짝 마','짝꿍','얼거나 기절하거나 느린 새에게 피해 +55%',{hit(c){for(const u of c.hits)if(u.hp>0&&frozen(u)){use(c,'ctrl');hurt(c,u,c.D*.55)}}}],
dot:['상처 옮기기','연쇄','불·독에 걸린 새를 맞히면 옆 새에게도 옮기고 피해 +30%',{hit(c){for(const u of c.hits)if(u.hp>0&&(u.bn>0||u.ps>0)){use(c,'dot');hurt(c,u,c.D*.3);if(!once(u,'dt',1.5))continue;const o=near(c,1.3,u).find(q=>u.bn>0?!(q.bn>0)&&!im(q,'burn'):!(q.ps>0)&&!im(q,'poison'));if(!o)continue;if(u.bn>0){o.bn=u.bn;o.bv=u.bv;o.bsrc=u.bsrc}else addPois(o,u.pv||8,u.psrc);beam(u,o,u.bn>0?0xfb923c:0xa3e635)}}}],
/* Lv12 마무리 한 방 */
blast:['쾅 폭발','연쇄','',{old:1}],orbit:['호위 구슬','자리','타워 둘레를 도는 구슬 2개가 닿는 새를 계속 때려요',{old:1}],nova:['충격파','모으기','',{old:1}],bounce:['통통 튕기기','연쇄','',{old:1}],patch:['장판 깔기','함정','',{old:1}],pop:['콕콕콕 펑','모으기','',{old:1}],
burst:['도미노 펑','연쇄','사거리 안에서 쓰러진 새가 펑! 둘레 새에게 그 새 체력 20% 피해',{die(c,D){if(D.bu||!inR(c,D))return;const L=near(c,1.3,D);if(!L.length)return;D.bu=1;use(c,'burst');const d=Math.min(mh(D.u)*.2,c.D*4+80);for(const u of L)hurt(c,u,d);ring(D.x,D.y,1.1)}}],
exec:['퇴장 명령','한방','체력 18% 아래로 떨어진 새는 바로 퇴장(보스 제외)',{hit(c){for(const u of c.hits)if(u.hp>0&&!boss(u)&&u.hp<mh(u)*.18){use(c,'exec');hurt(c,u,u.hp+1);say(u,'퇴장!')}}}],
pull:['모여라','조종','7발마다 맞은 새 둘레 새들을 한곳에 모아 묶어요',{hit(c){if(!cnt(c,'pl',7))return;let n=0;for(const u of near(c,1.9,c.tg))if(n<6&&once(u,'pu',6)&&move(u,c.tg.x,c.tg.y)){n++;stun(u,.5)}if(n){use(c,'pull');ring(c.tg.x,c.tg.y,1.2);say(c.tg,'모여라!')}}}],
pierce:['꿰뚫기','자리','맞은 새 뒤로 쭉 뚫고 나가 3마리까지 60% 피해',{hit(c){const a={x:c.cx,y:c.cy},d=H(c.tg.x-a.x,c.tg.y-a.y)||1,q={x:c.tg.x+(c.tg.x-a.x)/d*3,y:c.tg.y+(c.tg.y-a.y)/d*3},L=live(c.p).filter(u=>!c.hits.includes(u)&&segD(u,c.tg,q)<.5).slice(0,3);if(L.length){use(c,'pierce');for(const u of L)hurt(c,u,c.D*.6);beam(c.tg,q,c.b.col)}}}],
echo:['메아리','함정','1초 뒤 같은 자리를 한 번 더 때려요(60%)',{hit(c){const q={x:c.tg.x,y:c.tg.y},d=c.D*.6;if(S.t-(mt(c).ec||-9)<.5)return;mt(c).ec=S.t;msLater(c.st,()=>{const L=near(c,.85,q);if(L.length){use(c,'echo');for(const u of L)hurt(c,u,d);ring(q.x,q.y,.7)}},1)}}],
charge:['기 모으기','모으기','6초마다 사거리 2배로 힘 모은 한 발(2.5초치)',{tick(c){const L=near(c,(trng(c.t)||2)*2).filter(u=>okT(c.b,u));if(L.length&&every(c,'cg2',6)){const u=top(L,q=>q.hp);use(c,'charge');hurt(c,u,pw(c,u,2.5));beam({x:c.cx,y:c.cy},u,0xfacc15);ring(u.x,u.y,.6)}}}],
gold:['용돈 벌이','돈','사거리 안에서 새가 쓰러질 때마다 +2G',{die(c,D){if(!D.gd&&inR(c,D)){D.gd=1;use(c,'gold');gold(c,2,D)}}}],
kill:['점점 커져요','모으기','새가 쓰러질 때마다 공격이 커져 옆 새까지 맞아요',{die(c,D){if(inR(c,D))mt(c).kl=Math.min(13,(mt(c).kl||0)+1)},hit(c){const n=mt(c).kl||0;if(!n)return;const r=.3+n*.08,L=near(c,r,c.tg).filter(u=>!c.hits.includes(u));if(L.length)use(c,'kill');for(const u of L)hurt(c,u,c.D*.6);if(n>=5)ring(c.tg.x,c.tg.y,r)}}]};

/* ================= 타워별 표: 칭호 | Lv6 | Lv9 | Lv12 | 각성 ================= */
const TBL=MS2.T={
wall:['난공불락 월세왕','lend,edge','last,fresh','nova,charge','문 잠금','gate',{t:8}],
egg:['달걀 투척 챔피언','twin,wallb','small,fast','gold,bounce','왕알 볼링','roll',{n:3}],
air:['하늘의 무법자 사냥꾼','front,pack','big,fresh','burst,echo','전원 강제 착륙','land',{t:6}],
acorn:['도토리 폭격대장','solo,path','big,swarm','pierce,kill','왕 도토리 운석','meteor',{n:7}],
snack:['과자 뿌리는 천사','lend,front','air,swarm','pull,gold','과자 파티','goldrain',{g:400}],
pylon:['찌릿찌릿 참새봉','wallb,edge','fast,ctrl','charge,patch:zap','대정전','storm',{n:14}],
cctv:['부엉이 감시반장','path,goalk','big,last','pull,charge','전국 지명수배','paint',{t:10}],
net:['잠자리채 골목대장','solo,twin','fast,swarm','exec,burst','하늘 그물 내리기','land',{t:7}],
ember:['바베큐 파티장','path,mix','small,ctrl','patch:fire,exec','불길 깔기','field',{el:'fire',t:7}],
lava:['분화구 삼촌','goalk,pack','big,swarm','echo,orbit','용암 굴리기','roll',{n:3}],
sun:['태양의 주도자','solo,edge','lone,fresh','pierce,charge','햇살 훑기','sweep',{}],
firework:['동네 폭죽 대장','twin,mix','air,swarm','burst,gold','앙코르 공연','echo',{t:8}],
ice:['반숙 장인','front,wallb','dot,last','patch:ice,bounce','얼음 바닥','field',{el:'ice',t:8}],
frost:['얼음땡 술래','goalk,mix','fresh,dot','pop,pull','전원 얼음!','freeze',{t:4}],
bliz:['냉방비 폭탄','pack,edge','fast,swarm','nova,patch:ice','빙하기','freeze',{t:4}],
cryo:['냉동 인간 제조기','path,twin','lone,dot','exec,orbit','얼음 창고','field',{el:'ice',t:8}],
static:['니트 정전기왕','lend,front','swarm,small','bounce,echo','니트로 꽁꽁 엮기','link',{t:8}],
thunder:['기상청 족집게','solo,edge','big,last','burst,pop','천둥번개 대폭우','storm',{n:14}],
storm:['월요일의 지배자','mix,goalk','lone,ctrl','orbit,exec','월요일 아침','cnfall',{t:3}],
tesla:['에디슨의 라이벌','pack,wallb','fast,ctrl','nova,bounce','초고압 과충전','haste',{t:8}],
breeze:['부채질 달인','front,edge','air,small','pull,nova','역대급 태풍','blackhole',{c:4}],
wind:['비눗방울 아저씨','lend,solo','air,fresh','pop,burst','방울 엮기','link',{t:8}],
twister:['하늘 싹쓸이','path,front','swarm,big','pierce,kill','하늘 훑기','sweep',{}],
tornado:['떠돌이 삼촌','solo,edge','fresh,fast','orbit,echo','빅 토네이도','blackhole',{c:4}],
flu:['역학조사관','pack,twin','small,ctrl','patch:poison,burst','집단 어지럼증','cnfall',{t:3}],
flytrap:['꿀꺽 식물원장','goalk,wallb','big,lone','gold,kill','왕 파리지옥','pick',{p:.6}],
acid:['초장 소믈리에','path,mix','fast,dot','pop,patch:poison','초장 대잔치','paint',{t:10}],
skunk:['구린내 제조기','front,lend','ctrl,last','burst,nova','출입 금지 냄새','gate',{t:8}],
steam:['사우나 사장님','pack,goalk','ctrl,fresh','blast,charge','찜질방 열기','nuke',{p:.25}],
plasma:['전자레인지 명장','solo,wallb','lone,last','pierce,blast','연속 조리','echo',{t:8}],
firestorm:['불맛 셰프','twin,path','dot,last','kill,blast','불타는 운석','meteor',{n:7}],
pyre:['마라탕 맛집 사장','mix,goalk','dot,big','pop,blast','마라 육수 쏟기','nuke',{p:.25}],
aurora:['겨울밤 전기세','lend,path','air,small','bounce,blast','밤새 켜 두기','haste',{t:8}],
whiteout:['빙수 가게 알바왕','pack,front','fast,dot','kill,pull','얼음 갈기','storm',{n:14}],
frostbane:['편의점 폐기 담당','twin,solo','small,last','echo,exec','유통기한 총정리','nuke',{p:.25}],
tempest:['재난 방송국장','goalk,lend','air,ctrl','pierce,pop','대피소 간식','heal',{l:10}],
venomvolt:['문어발 배선왕','pack,mix','dot,lone','bounce,gold','합선!','link',{t:8}],
miasma:['환기 담당 일진','wallb,twin','small,fresh','orbit,patch:poison','특대 방귀','pick',{p:.6}]};

/* ================= 새 각성 마법 ================= */
const Uall=p=>live(p),awC=(p,st,id)=>({st,p,b:TB[id],D:TB[id].d||20,t:{d:TB[id].d||20,m2:{},r:2,cd:0},cx:COLS/2,cy:BH/2,x:0,y:0,hits:[]});
Object.assign(MS_AW,{
 roll(p,v,st,id){const c=awC(p,st,id);for(let k=0;k<(v.n||3);k++)msLater(st,()=>roll(c,{col:c.b.col,size:.42,r:.8,sp:4.5,life:7,f:u=>{hurt(c,u,u.bp.hp*(boss(u)?.03:.2));kbU(u,1)}}),k*.8)},
 gate(p,v,st){st.gate=S.t+(v.t||8)},
 pick(p,v,st,id){const u=top(Uall(p),q=>q.hp);if(!u)return;const c=awC(p,st,id);hurt(c,u,u.bp.hp*(boss(u)?.12:(v.p||.6)));say(u,'왕!');ring(u.x,u.y,1.1,'fring')},
 paint(p,v){Uall(p).forEach(u=>mark(u,.4,v.t||10))},
 cnfall(p,v){Uall(p).forEach(u=>cnf(u,v.t||3))},
 echo(p,v,st,id){st.ech={id,u:S.t+(v.t||8)}},
 land(p,v){Uall(p).forEach(u=>{if(u.bp.t==='A')u.gr=Math.max(u.gr||0,boss(u)?2:v.t||6)})},
 field(p,v,st,id){const c=awC(p,st,id),P=path(st,p);for(let i=0;i<8;i++){const q=P[Math.floor((i+.5)*P.length/8)];if(q)zone(c,q.x,q.y,{el:v.el,life:v.t||7,r:1,dps:0,hpk:v.el==='fire'?.07:.035})}},
 link(p,v,st){const g=Uall(p).slice(0,12);g.forEach((u,i)=>{mu(u).lk={g,u:S.t+(v.t||8),k:.2};if(i)beam(g[i-1],u,0xfef08a)})},
 sweep(p,v,st,id){const c=awC(p,st,id);for(let r=0;r<ROWS;r++)msLater(st,()=>{const y=cellY(r);for(const u of Uall(p))if(!mu(u)['sw'+st.used]&&Math.abs(u.y-y)<.9){mu(u)['sw'+st.used]=1;hurt(c,u,u.bp.hp*(boss(u)?.05:.28))}beam({x:0,y},{x:COLS+.5,y},c.b.col)},r*.09)}});
const AWD={roll:v=>`왕알 ${v.n||3}개가 길을 거꾸로 굴러요`,gate:v=>`${v.t||8}초 동안 출구 앞 새를 계속 밀어내요`,pick:v=>`가장 튼튼한 새에게 최대 체력 ${pc(v.p||.6)}% 피해`,paint:v=>`${v.t||10}초 동안 모든 새가 +40% 아파요`,cnfall:v=>`모든 새가 ${v.t||3}초 동안 뒤로 걸어요`,echo:v=>`${v.t||8}초 동안 이 타워가 두 번씩 쏴요`,land:v=>`모든 하늘 새를 ${v.t||6}초 땅으로`,field:v=>`길 8곳에 ${MS_EL[v.el]||'불'} 바닥 ${v.t||7}초`,link:v=>`${v.t||8}초 동안 새 12마리가 피해를 함께 받아요`,sweep:()=>'위에서 아래로 빛줄기가 판을 훑어요'};

if(!MS2.on)return;
/* ---------- 표를 MS_D에 덮어쓰기 ---------- */
const GV={blast:{r:.95,k:.45},orbit:{n:2,w:.35},nova:{n:6,k:1.3},bounce:{n:2},pop:{n:5,k:2.6}};
/* 느린 타워(1초 넘게 걸림)는 같은 새를 여러 번 못 맞히니 콕콕콕·충격파 횟수를 줄임 */
const one=(k,id)=>{const[a,el]=k.split(':'),g=G2[a],sl=TB[id]&&TB[id].d&&TB[id].cd>.8;return{n:g[0],p:g[3].old?a:'g',k:a,g:g[1],d:g[2],v:a==='patch'?{el:el||'fire',t:3.5}:sl&&a==='pop'?{n:3,k:2.4}:sl&&a==='nova'?{n:4,k:1.2}:GV[a]||{}}};
for(const id in TBL){if(!MS_D[id])continue;const r=TBL[id];MS_D[id]={t:r[0],f:[U2[id].map((u,j)=>({n:u[0],p:'u',id,j,g:u[1],d:u[2],v:{}}))].concat([1,2,3].map(i=>r[i].split(',').map(k=>one(k,id)))),aw:{n:r[4],k:r[5],v:r[6]}}}
const D0=msDesc;msDesc=o=>o.d||D0(o);const A0=msAwDesc;msAwDesc=a=>AWD[a.k]?AWD[a.k](a.v||{}):A0(a);
/* 특기가 발동하면(use) 진화·완성형의 on(c, 맞은 새들, 쓰러진 새)을 이어서 부름 (v32.6 js/mastery3.js) */
const run=(c,q,f,k,T,D)=>{if(q.p!=='u'){f[k](c,D);return}c.fn=0;c.vs=[];c.sg=1;const V=MS2.fx&&msV()?MS2.cv=new Set():null;try{f[k](c,D)}finally{c.sg=0;MS2.cv=null}const n=c.fn,vs=c.vs;if(n&&V)try{for(const u of vs)V.add(u);MS2.fx(c,q.id+q.j,[...V],D,k)}catch(e){console.error('msfx',e)}c.vs=null;c.fn=0;if(n)for(const x of T)if(x.h&&x.h.on)x.h.on(c,[...new Set(vs)].filter(u=>u.hp>0),D)};
const fn=x=>x.h?x.h:x.p==='u'?U2[x.id][x.j][3]:x.p==='g'?G2[x.k][3]:null;
const ctx=(st,p,t,b,cx,cy)=>{const y=Math.round(cy/HH-.5);return{st,p,t,b,D:t.d*DK(b),cx,cy,y,x:Math.round(cx-.5-(y&1?.5:0)),hits:[],tg:null}};
MS_P.u=MS_P.g=MS_P.e=()=>{};
/* 특수 타워(화염방사·폭죽 등)는 맞은 새를 spHit에서 모음 */
const _sp=spHit;spHit=function(p,b,h,d){if(S&&msSt(p)&&MS2.h.length<40)MS2.h.push([b.id,h,p.id]);return _sp.apply(this,arguments)};
const _hit=msHit;msHit=function(p,t,b,tg,hits,cx,cy){const st=msSt(p);if(!st||!tg)return;if(b.nox){const e=MS2.h.filter(q=>q[0]===b.id&&q[2]===p.id).map(q=>q[1]);if(e.length)hits=[...new Set(e)]}MS2.h.length=0;
 const T=st.T[b.id],pv=st.cur;st.cur=t;for(const D of st.dead)if(!D.t&&hits.includes(D.u))D.t=t;
 _hit(p,t,b,tg,hits,cx,cy);
 if(T){const c=ctx(st,p,t,b,cx,cy);c.tg=tg;c.hits=hits;for(const x of T){const f=fn(x);if(f&&f.hit)try{run(c,x,f,'hit',T)}catch(e){if(!MS2.er){MS2.er=x.n+' '+e;console.error(e)}}}
  for(const h of hits)if(h.hp>0)mu(h).lh={t,s:S.t};
  if(st.ech&&st.ech.id===b.id&&st.ech.u>S.t)bonus(c,1)}
 if(!MS_PASS(b)&&tg.hp>0)for(const o of adj(ctx(st,p,t,b,cx,cy)))/* 🐛 adjT는 벽을 빼서 월세 둥지의 합동 사격이 안 나갔음 → adj */{const X=st.T[o.bp.id];if(!X||!X.some(q=>q.k==='lend'))continue;const q=xy({p,cx,cy},o),c=ctx(st,p,o,o.bp,q.x,q.y);st.cur=o;try{G2.lend[3].join(c,tg)}catch(e){}}
 st.cur=pv};
const _st=msStart;msStart=function(){_st();if(S&&S.stg&&S.stg.ms){Object.assign(S.stg.ms,{dead:[],en:[],wT:0});MS2.h.length=0}};
const _w=stgWaveGo;stgWaveGo=function(){const r=_w.apply(this,arguments);if(S.stg&&S.stg.ms)S.stg.ms.wT=S.t;return r};
/* 받는 피해: 초장 찍먹·땡 저축·그물 엮기, 그리고 쓰러진 새 기록 */
let lkN=0;const _d=dmgU;dmgU=function(u,d,z,k){const st=S&&(S.stg?S.stg.ms:S.dms&&u&&S.dms[u.dmB]),m=st&&u&&u.m2,al=u&&u.hp>0;if(m&&m.dip>S.t&&k!=='dot'&&d>=15){m.dip=0;d*=1.8}const r=_d.apply(this,[u,d,z,k]);if(!st||!st.dead)return r;
 if(m){if(m.wt!=null)m.wt+=r||0;const L=m.lk;if(L&&L.u>S.t&&!lkN&&r>0){lkN=1;try{for(const o of L.g)if(o!==u&&o.hp>0)dmgU(o,r*L.k,0,'dot')}finally{lkN=0}}}
 if(al&&u.hp<=0&&!u.msDd){u.msDd=1;st.dead.push({u,x:u.x,y:u.y,bp:{t:u.bp.t},t:st.cur||null})}return r};
/* 자리 특성이 켜진 타워 옆엔 꼬리표 색 작은 깃발(제미나이 지적: 배치가 맞았는지 한눈에) */
const flags=(st,p)=>{st.fl=st.fl||new Map();const seen=new Set();p.grid.forEach((row,y)=>row.forEach((t,x)=>{const q=t&&t.bp&&(st.T[t.bp.id]||[]).find(o=>o.p==='g'&&G2[o.k][3].on);if(!q)return;let on=false;try{on=G2[q.k][3].on({st,p,t,b:t.bp,D:t.d,cx:cellX(x,y),cy:cellY(y),x,y,hits:[]})}catch(e){}if(!on)return;seen.add(t);if(st.fl.has(t))return;const g=new THREE.Group(),P=(ge,c,px,pz,s)=>{const m=new THREE.Mesh(ge,new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));m.position.set(px,0,pz);if(s)m.scale.setScalar(s);g.add(m);return m},tri=GC('msfl',()=>{const h=new THREE.Shape();h.moveTo(0,.12);h.lineTo(.3,0);h.lineTo(0,-.12);h.lineTo(0,.12);return new THREE.ShapeGeometry(h)});
 P(GC('mspl',()=>{const c=new THREE.CylinderGeometry(.022,.022,.62,6);c.rotateX(Math.PI/2);return c}),0x1b1526,0,.31);const e=P(tri,0x1b1526,-.02,.5,1.35);e.rotation.x=1;const f=P(tri,parseInt(MS_TAG[q.g].slice(1),16),0,.505);f.rotation.x=1;f.position.y=-.012;g.position.set(cellX(x,y)+.33,BH-cellY(y)-.3,.05);Sc.add(g);st.fl.set(t,g)}));
 for(const[t,g]of st.fl)if(!seen.has(t)){Sc.remove(g);g.children.forEach(m=>m.material.dispose());st.fl.delete(t)}};
const _tk=msTick;msTick=function(dt,p){_tk(dt,p);p=p||S.pl[0];const st=msSt(p);if(!st||!st.dead)return;
 st.en=st.en.filter(e=>{e.life-=dt;if(e.step)e.step(e,dt);if(e.life>0&&e.touch)for(const u of live(p)){if(e.hit.has(u)||(e.gnd&&isA(u))||H(u.x-e.x,u.y-e.y)>e.r)continue;e.hit.add(u);try{e.touch(u,e)}catch(q){}if(e.life<=0)break}if(e.m)e.m.position.set(e.x,BH-e.y,e.m.position.z);if(e.life<=0){e.m2k();return false}return true});
 if(st.gate>S.t)for(const u of live(p))if(goal(u,1.8)){kbU(u,boss(u)?1:3,true);say(u,'출입 금지!')}
 if(st.fan)st.fan=st.fan.filter(([m,t,x,y])=>{if(p.grid[y][x]!==t){msKill(m);return false}m.rotation.z=-(S.t*1.05%6.283);return true});
 st.t2=(st.t2||0)+dt;if(msV()&&S.t-(st.flT||-9)>1){st.flT=S.t;flags(st,p)}const tk=st.t2>=.2;if(tk)st.t2=0;if(p.life<(st.lfv==null?p.life:st.lfv))st.lfT=S.t;st.lfv=p.life;const dead=st.dead.splice(0);if(!tk&&!dead.length)return;
 p.grid.forEach((row,y)=>row.forEach((t,x)=>{if(!t||!t.bp||t.carrier)return;const T=st.T[t.bp.id];if(!T)return;let c=null;const pv=st.cur;
  for(const q of T){const f=fn(q);if(!f||!(f.tick&&tk||f.die&&dead.length))continue;c=c||{st,p,t,b:t.bp,D:t.d*DK(t.bp),cx:cellX(x,y),cy:cellY(y),x,y,hits:[],tg:null};st.cur=t;try{if(f.die)for(const D of dead){D.mine=D.t===t;run(c,q,f,'die',T,D)}if(f.tick&&tk&&!(t.dis>0))run(c,q,f,'tick',T)}catch(e){if(!MS2.er){MS2.er=q.n+' '+e;console.error(e)}}}st.cur=pv;if(tk&&t.m2&&t.m2.hx>S.t&&t.cd>0)t.cd-=.2}))};
const _cl=msClean;msClean=function(){try{const st=S&&S.stg&&S.stg.ms;if(st&&st.en){st.en.forEach(e=>e.m2k());st.en=[]}if(st&&st.fl){for(const g of st.fl.values()){Sc.remove(g);g.children.forEach(m=>m.material.dispose())}st.fl=null}}catch(e){}return _cl()};
/* 지금 이 타워의 자리 특성이 켜졌는지(타워 정보창용) */
MS2.now=function(t,x,y){const st=S&&S.stg&&S.stg.ms,T=st&&t&&t.bp&&st.T[t.bp.id];if(!T)return'';const c={st,p:S.pl[0],t,b:t.bp,D:t.d,cx:cellX(x,y),cy:cellY(y),x,y,hits:[],tg:null};return T.map(q=>{const f=fn(q);let on=null;try{if(f&&f.on)on=f.on(c)}catch(e){}return`<span class="mst2${on===false?' off':''}" style="--tc:${MS_TAG[q.g]||'#fff'}">${q.n}${on==null?'':on?' 켜짐':' 꺼짐'}</span>`}).join('')};
MS2.X={H,dist,live,mu,mt,boss,mh,okT,isA,near,rng,pw,hurt,use,bonus,every,cnt,once,say,at,ring,beam,stun,frz,slow,cnf,mark,path,pathIn,move,NBS,isW,adj,adjT,round,xy,lend,goal,zone,ent,roll,inR,segD,frozen,top,gold,E,one};
if(typeof SFX!=='undefined'&&SFX.add){const A=SFX.add;
 A('ms_roll',(H,t)=>{for(let i=0;i<7;i++)H.tone(t+i*.09,{type:'sine',f:120+i%2*40,f2:70,dur:.09,v:.25})});A('ms_gate',(H,t)=>{H.tone(t,{type:'square',f:180,f2:90,dur:.18,v:.16,lp:900});H.noise(t+.12,{ft:'lowpass',f:700,f2:120,dur:.2,v:.3})});
 A('ms_pick',(H,t)=>{H.noise(t,{ft:'bandpass',f:500,f2:1800,dur:.12,v:.25});H.tone(t+.12,{type:'sine',f:160,f2:45,dur:.3,v:.4})});A('ms_paint',(H,t)=>{H.arp(t,[84,79,84,79],.09,{type:'square',dur:.09,v:.08,lp:2600})});
 A('ms_cnfall',(H,t)=>{H.tone(t,{type:'sine',f:600,f2:250,dur:.9,v:.18,vib:60,vibF:7})});A('ms_echo',(H,t)=>{[0,.14,.28].forEach((d,i)=>H.arp(t+d,[76,83],.05,{type:'triangle',dur:.12,v:.2-i*.05}))});
 A('ms_land',(H,t)=>{H.tone(t,{type:'triangle',f:1100,f2:180,dur:.5,v:.2});H.noise(t+.45,{ft:'lowpass',f:500,f2:100,dur:.2,v:.3})});A('ms_field',(H,t)=>{H.noise(t,{ft:'lowpass',f:900,f2:300,dur:.7,v:.22});H.bubbles(t+.1,8,.6,.08,300,900)});
 A('ms_link',(H,t)=>{H.arp(t,[72,79,84,91],.04,{type:'sawtooth',dur:.08,v:.08,lp:3000})});A('ms_sweep',(H,t)=>{H.tone(t,{type:'sawtooth',f:1500,f2:300,dur:.9,v:.1,lp:2600});H.noise(t,{ft:'highpass',f:3500,dur:.8,v:.08})})}
})();
