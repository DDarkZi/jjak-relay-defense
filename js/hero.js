/* 🌾 v33.5 스테이지 영웅(사용자 12-23 '함께 싸우는 영웅, 새가 아닌 것' → '영웅도 만들어서 넣어봐'). 조사 docs/meetings/2026-12-23-리서치_스테이지영웅.md
   스테이지(S.stg)에서만. 8인 대전·모드 판(무한·알·둥지)·1-1 첫 판엔 없음. 끄기 ?hero=0. 모양은 js/herokit.js(HEROM), 로드는 tension.js·shatter.js 다음.
   조작: 아래 '보내기' → 칸(또는 영웅을 누르고 칸). 보스가 기술 칸을 예고하면 그 칸을 바로 눌러도 감. 버튼을 안 누르면 판 터치는 예전 그대로.
   영웅은 길을 막지 않고 타워 위에도 섬(길찾기·미로 그대로).
   평소  근처 새가 겁먹어 느려짐(u.hrS, 이동은 game.js step) · 빗자루로 새를 뒤로 쓸어 냄 · 문지기: 마지막 줄까지 온 새는 한 번 크게 되돌림
         딱지 새 옆에 서면 강화 딱지를 뜯음(stgbadge.js) · 보스 예고 칸에 서 있으면 기술을 막음(대신 다침)
   필살기 워이! 근처 새가 왔던 길로 달아남(u.cnf)
   판 안 성장(숫자 말고 행동): Lv2 두 마리씩 쓸기 · Lv3 놀란 새가 금화를 떨어뜨림 · Lv4 메아리(한 번 더)
   쪼이면 하트가 줄고 0이면 ko초 쓰러짐. 판 밖 강화·판매 없음
   세 영웅(HRK): crow 허수아비(처음부터) · vac 냥냥 청소기(1챕터 완주: 삼켰다 뱉기·금화 줍기, 돌진!) · tube 춤추는 풍선(2챕터 완주: 하늘 새 전문, 빵빵!)
   고르기는 스테이지 시작 창(stgInfo) 아래 줄, 저장 SV.hrK. 문지기·딱지 뜯기·보스 막기는 셋 다 같음 */
const HR={on:!/[?&]hero=0/.test(location.search),v:3.4,R:1.7,slow:.72,hp:6,ko:4,rg:3,sw:3,swR:1.3,swD:.05,ult:24,uR:2.3,flee:2,gold:3,gmax:30,lv:[0,2,4,6],tear:.8,pat:10,blk:2,hk:[1,1.1,1.2],/* 영웅이 도와주는 만큼 새 체력: 1챕터 그대로 · 2~3챕터 · 4챕터부터 */
 m:null,aim:0};
/* 🚩 v34.0 응원 깃발: 보낸 자리에 깃발이 꽂히고 그 둘레 타워가 빨리 쏨(영웅이 순찰·보스 막기를 가거나 쓰러져도 깃발은 그대로). 영웅이나 보내기 버튼을 끌어다 놓아도 됨(hrDrag). 끄기 HR.fl=0 */
Object.assign(HR,{fl:.25,fR:1.75});
function hrNear(p,X,Y){const L=[];if(!p.grid)return L;for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const t=p.grid[y][x];if(t&&t.bp&&(t.bp.d||t.bp.snack)&&!t.bp.pylon&&Math.hypot(cellX(x,y)-X,cellY(y)-Y)<=HR.fR)L.push([t,x,y])}return L}
function hrFlag(h,dt){h.fN=0;if(!HR.fl)return;/* 쓰러져도 깃발은 계속 응원(제미나이 둘 다 '꺼지면 억울하다') */for(const[t]of hrNear(S.pl[0],h.hx,h.hy)){h.fN++;if(t.cd>0&&!(t.dis>0))t.cd-=dt*HR.fl}}
const HRK={
 crow:{n:'허수아비',q:'워이!',c:0xfacc15,ck:()=>true,d:'근처 새가 겁먹어 느려지고, 빗자루로 새를 뒤로 쓸어 내요',u:'워이! 근처 새가 왔던 길로 달아나요',say:['얼씬도 마!','내 밭이야!','훠이 훠이~','쓱싹!'],
  LV:['','이제 빗자루로 두 마리씩 쓸어요','워이!에 놀란 새가 금화를 떨어뜨려요','워이!가 메아리쳐서 한 번 더 울려요']},
 vac:{n:'냥냥 청소기',q:'돌진!',c:0x38bdf8,un:0,ck:()=>!!(SV.stgC&&SV.stgC[0]),d:'새를 꿀꺽 삼켰다가 뒤쪽에 퉤! 근처에서 쓰러진 새의 금화도 주워요',u:'돌진! 위쪽으로 달리며 만나는 새를 모두 밀어내요',say:['냥~ 꿀꺽!','먼지 발견!','위이잉~','골골골…'],
  LV:['','이제 두 마리씩 삼켜요','뱉은 새에 맞은 옆 새도 같이 밀려나요','돌진하고 돌아올 때도 새를 밀어내요']},
 tube:{n:'춤추는 풍선',q:'빵빵!',c:0xf472b6,un:1,ck:()=>!!(SV.stgC&&SV.stgC[1]),d:'하늘 새의 눈을 빙글빙글 돌려 느리게 하고, 긴 팔로 때려 기절시켜요',u:'빵빵! 크게 부풀어 다가오는 새를 튕겨 내요',say:['춤추자~!','휘청휘청~','찰싹!','둠칫둠칫'],
  LV:['','이제 팔로 두 마리씩 때려요','빵빵! 끝에 펑 터지며 근처 새를 모두 밀어요','맞은 새 옆의 새도 같이 어지러워요']}};
function hrKind(){const k=SV.hrK;return HRK[k]&&HRK[k].ck()?k:'crow'}
function hrSt(){const st=S&&S.stg;return st&&st.hr&&!st.done?st.hr:null}
function hrOK(d){return HR.on&&!d.mode&&!(typeof NEST!=='undefined'&&NEST)&&(d.c>0||d.s>0||!!stgSV()['1-1'])}
function hrLv(st){let L=1;HR.lv.forEach((w,i)=>{if(st.wi>=w)L=i+1});return L}
function hrPop(h,t,c){if(!S.sim)try{popTxt({x:h.x,y:h.y,id:-7,bp:UB.chick,hp:1},t,c)}catch(e){}}
/* 알아서 순찰: 10초쯤 명령이 없으면 처음 보낸 자리 둘레 3칸 안에서 가장 앞선 새 곁으로. 보스 예고 칸은 스스로 안 감(직접 막는 재미) */
function hrPatrol(st,h,dt){if(STG.auto||h.mv||h.koT>0||HR.aim||S.t-(h.cmd||0)<HR.pat||S.t-(h.ptT||-9)<3.5||hrBoss())return;const p=S.pl[0],u=p.units.filter(u=>u.hp>0&&!u.bp.boss&&!u.hrV&&Math.hypot(u.x-h.hx,u.y-h.hy)<=3.1).sort((a,b)=>prg(b)-prg(a))[0];if(!u||Math.hypot(u.x-h.x,u.y-h.y)<1.1)return;
 let c=nearCell(u.x,Math.min(cellY(ROWS-1),u.y+.6));if(p.grid[c.y][c.x]){const N=NBR[c.y&1].map(([a,b])=>({x:c.x+a,y:c.y+b})).filter(n=>n.x>=0&&n.x<COLS&&n.y>0&&n.y<ROWS&&!p.grid[n.y][n.x]).sort((a,b)=>Math.hypot(cellX(a.x,a.y)-u.x,cellY(a.y)-u.y)-Math.hypot(cellX(b.x,b.y)-u.x,cellY(b.y)-u.y));if(N[0])c=N[0]}h.ptT=S.t;h.tx=cellX(c.x,c.y);h.ty=cellY(c.y);h.cx=c.x;h.cy=c.y;h.mv=1;h.hop=0}
function hrGo(x,y,why){const h=hrSt();if(!h)return false;if(h.koT>0){if(!S.sim)stT(`${si('warn')} ${jo(HRK[h.k].n,'이','가')} 쓰러져 있어요. ${Math.ceil(h.koT)}초 뒤에 일어나요`);return true}
 h.tx=cellX(x,y);h.ty=cellY(y);h.cx=x;h.cy=y;h.mv=1;h.hop=0;h.n++;h.cmd=S.t;h.bk=why?1:0;if(!why){h.hx=h.tx;h.hy=h.ty;h.hcx=x;h.hcy=y;h.new=1}if(!S.sim){sfx('click');haptic(12)}hrAim(0);return true}
function hrAim(v){HR.aim=v?1:0;const g=HR.cells;if(g)g.visible=!!v;if(v)hrTint();hrUI(1);if(v&&!S.sim)stT(`${si('goal')} ${jo(HRK[(hrSt()||{k:'crow'}).k].n,'을','를')} 보낼 칸을 눌러요`)}
/* 좋은 자리만 표시(둘레 타워가 가장 많은 칸과 하나 적은 칸). 온 판을 칠하면 복잡하다는 제미나이 둘의 지적. 표시 안 된 칸에도 놓을 수 있음 */
function hrTint(){const I=HR.I;if(!I||!HR.fl)return;const p=S.pl[0],c=new THREE.Color(),M=new THREE.Matrix4(),N=[];for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)N.push(y&&y<ROWS-1?hrNear(p,cellX(x,y),cellY(y)).length:0);const mx=Math.max(...N);
 N.forEach((n,i)=>{const x=i%COLS,y=(i-x)/COLS,on=mx<1||n===mx||(mx>2&&n===mx-1),k=on?1:0;M.makeScale(k,k,1);M.setPosition(cellX(x,y),BH-cellY(y),.1);I.setMatrixAt(i,M);c.setHex(mx>0&&n===mx?0xfb923c:0xfde68a);I.setColorAt(i,c)});I.instanceMatrix.needsUpdate=true;I.instanceColor.needsUpdate=true}
/* 필살기 워이! */
function hrUlt(){const st=S&&S.stg,h=hrSt();if(!h||S.cdn>0||st.cOpen||paused)return;if(h.koT>0||h.uT>0)return;h.uT=HR.ult;h.uN++;HRS[h.k].u(st,h);hrBig(h,HRK[h.k].q);hrUI(1)}
const HRS={crow:{u(st,h){hrShout(st,h,0);if(h.L>=4)h.echo=.9},b:(st,h)=>hrSweep(st,h),sw:3},
 vac:{u(st,h){h.mv=0;h.dash=1;h.dy0=h.y;h.back=0;h.dh={};if(!S.sim){sfx('hr_dash');haptic([20,20,60])}},b:(st,h)=>hrGulp(st,h),sw:4},
 tube:{u(st,h){h.puf=3.5;if(!S.sim){sfx('hr_puff');haptic([30,30,60])}},b:(st,h)=>hrWhip(st,h),sw:2.6}};
function hrShout(st,h,k){const p=S.pl[0],R=HR.uR+(k?.4:0);let n=0,g=0;h.woi=.7;
 for(const u of p.units){if(u.hp<=0||Math.hypot(u.x-h.x,u.y-h.y)>R)continue;if(u.bp.boss){u.stun=Math.max(u.stun||0,.6);popTxtS(u,'움찔!');continue}u.cnf=Math.max(u.cnf||0,HR.flee);n++;if(!k)popTxtS(u,['꺄악!','엄마야!','살려 줘!','으악!'][n%4])}
 if(h.L>=3&&!k&&n){g=Math.min(HR.gmax,n*HR.gold);p.gold+=g;h.g+=g}
 h.uS+=n;if(!S.sim){sfx('hr_woi',{k});haptic(k?20:[30,30,60]);hrRing(h.x,h.y,R,k);if(g)stT(`${si('gold')} 놀란 새 ${n}마리가 +${g}G를 떨어뜨렸어요`)}}
function popTxtS(u,t){if(!S.sim)try{popTxt(u,t)}catch(e){}}
function hrRing(x,y,R,k){try{const m=new THREE.Mesh(new THREE.RingGeometry(.82,1,44),new THREE.MeshBasicMaterial({color:k?0xfb923c:0xfacc15,transparent:true,opacity:.95,depthTest:false})),o=new THREE.Mesh(new THREE.RingGeometry(.77,1.05,44),new THREE.MeshBasicMaterial({color:0x1a1626,transparent:true,opacity:.6,depthTest:false}));m.renderOrder=42;o.renderOrder=41;const g=new THREE.Group();g.add(o,m);g.position.set(x,BH-y,.2);g.userData={t0:S.t,R};Sc.add(g);(HR.fx=HR.fx||[]).push(g)}catch(e){}}
function hrHurt(h,n,why){h.hp-=n;h.hit=.25;h.lh=S.t;if(!S.sim)sfx('hr_ow');if(h.hp<=0){h.hp=0;h.koT=HR.ko;h.kN++;h.mv=0;if(!S.sim){hrPop(h,'으악, 꽈당!');haptic([60,40,60]);if(!h.koS){h.koS=1;stT(`${si('warn')} ${jo(HRK[h.k].n,'이','가')} 쪼여서 쓰러졌어요! ${HR.ko}초 뒤에 일어나요. 깃발 응원은 계속돼요. 새가 몰리면 옮겨 주세요`)}}}hrUI(1)}
function hrSweep(st,h){const p=S.pl[0],N=h.L>=2?2:1,C=p.units.filter(u=>u.hp>0&&!u.bp.boss&&!(u.cnf>0)&&!im(u,'kb')&&!(u.kbt>0)&&Math.hypot(u.x-h.x,u.y-h.y)<=HR.swR).sort((a,b)=>prg(b)-prg(a)).slice(0,N);if(!C.length)return false;
 for(const u of C){kbU(u,1);const d=(u._bmh||u.mh||u.bp.hp)*HR.swD;h.dm+=dmgU(u,d)||0;if(!S.sim)try{artFx('smoke',{x:u.x,y:BH-u.y,r:.45,col:0xfde68a})}catch(e){}}
 h.sN+=C.length;h.swA=.35;h.fx=C[0].x>=h.x?1:-1;if(!S.sim){sfx('hr_sweep');if(S.t-(h.sayT||-9)>6){h.sayT=S.t;hrPop(h,HRK.crow.say[h.sN%4])}}return true}
/* 냥냥 청소기: 꿀꺽(2초) → 뒤쪽에 퉤 */
function hrGulp(st,h){if((h.in||[]).length)return false;const p=S.pl[0],C=p.units.filter(u=>u.hp>0&&!u.bp.boss&&!u.hrV&&!(u.kbt>0)&&!im(u,'kb')&&Math.hypot(u.x-h.x,u.y-h.y)<=1.15).sort((a,b)=>prg(b)-prg(a)).slice(0,h.L>=2?2:1);if(!C.length)return false;
 h.in=C.map(u=>{u.hrV=1;u.stun=Math.max(u.stun||0,2.1);return{u,x:u.x,y:u.y}});h.inT=2;h.sN+=C.length;h.swA=.35;if(!S.sim){sfx('hr_gulp');if(S.t-(h.sayT||-9)>6){h.sayT=S.t;hrPop(h,HRK.vac.say[h.sN%4])}}return true}
function hrSpit(h){const p=S.pl[0],I=h.in||[];h.in=[];for(const{u,x,y}of I){u.hrV=0;if(u.hp<=0||!p.units.includes(u))continue;u.x=x;u.y=y;u.stun=0;kbU(u,2,true);h.dm+=dmgU(u,(u._bmh||u.mh||u.bp.hp)*.06)||0;if(!S.sim){popTxtS(u,'퉤!');sfx('hr_spit');try{artFx('smoke',{x:u.x,y:BH-u.y,r:.5,col:0xbae6fd})}catch(e){}}
  if(h.L>=3)for(const o of p.units)if(o!==u&&o.hp>0&&!o.bp.boss&&!o.hrV&&!(o.kbt>0)&&Math.hypot(o.x-x,o.y-y)<.9)kbU(o,1)}}
function hrDash(h,dt){const p=S.pl[0],top=cellY(1),s=8*dt;if(!h.back){h.y-=s;if(h.y<=Math.max(top,h.dy0-6.5)){h.back=1;h.dh={}}}else{h.y+=s*.8;if(h.y>=h.dy0){h.y=h.dy0;h.dash=0;return}}
 if(h.back&&h.L<4)return;for(const u of p.units){if(u.hp<=0||u.bp.boss||u.hrV||h.dh[u.id]||Math.hypot(u.x-h.x,u.y-h.y)>.95)continue;h.dh[u.id]=1;kbU(u,h.back?1:2,true);h.uS++;popTxtS(u,['위잉!','엄마야!','부웅~'][h.uS%3])}}
/* 춤추는 풍선: 하늘 새부터 찰싹 */
function hrWhip(st,h){const p=S.pl[0],C=p.units.filter(u=>u.hp>0&&!u.bp.boss&&!(u.hrW>S.t)&&Math.hypot(u.x-h.x,u.y-h.y)<=1.75).sort((a,b)=>(b.bp.t==='A')-(a.bp.t==='A')||prg(b)-prg(a)).slice(0,h.L>=2?2:1);if(!C.length)return false;
 for(const u of C){const f=u.bp.t==='A',hit=(o,t)=>{o.hrW=S.t+6;o.stun=Math.max(o.stun||0,t)};hit(u,f?1.4:.7);h.dm+=dmgU(u,(u._bmh||u.mh||u.bp.hp)*(f?.07:.04))||0;if(h.L>=4)for(const o of p.units)if(o!==u&&o.hp>0&&!o.bp.boss&&!(o.hrW>S.t)&&Math.hypot(o.x-u.x,o.y-u.y)<.8)hit(o,.7);if(!S.sim){popTxtS(u,'찰싹!');try{artFx('smoke',{x:u.x,y:BH-u.y,r:.45,col:0xf9a8d4})}catch(e){}}}
 h.sN+=C.length;h.swA=.35;h.fx=C[0].x>=h.x?1:-1;if(!S.sim){sfx('hr_slap');if(S.t-(h.sayT||-9)>6){h.sayT=S.t;hrPop(h,HRK.tube.say[h.sN%4])}}return true}
function hrPuff(h,dt){const p=S.pl[0];h.puf-=dt;for(const u of p.units){if(u.hp<=0||u.bp.boss||u.hrQ>S.t||Math.hypot(u.x-h.x,u.y-h.y)>1.35)continue;u.hrQ=S.t+1;kbU(u,1,true);h.uS++;popTxtS(u,'뿅!');if(!S.sim)sfx('hr_boing')}
 if(h.puf<=0){h.puf=0;if(h.L>=3){for(const u of p.units)if(u.hp>0&&!u.bp.boss&&Math.hypot(u.x-h.x,u.y-h.y)<=2.2)kbU(u,2,true);if(!S.sim){hrRing(h.x,h.y,2.2,1);sfx('hr_pop');hrPop(h,'펑!')}}}}
/* 마지막 줄 문지기: 새는 새를 한 마리마다 한 번 크게 되돌림 */
function hrGate(h){const p=S.pl[0];if(h.y<EY-2.6)return;for(const u of p.units){if(u.hp<=0||u.bp.boss||u.hrL||u.y<EY-1.15||Math.hypot(u.x-h.x,u.y-h.y)>1.35)continue;u.hrL=1;kbU(u,3,true);h.gN++;h.swA=.35;if(!S.sim){popTxtS(u,'어딜 가!');sfx('hr_sweep');haptic(25)}}}
/* 강화 딱지 뜯기 */
function hrTear(h,dt){const p=S.pl[0];let u=p.units.find(o=>o.id===h.tr&&o.hp>0&&o.bp.tg&&Math.hypot(o.x-h.x,o.y-h.y)<=1.35);if(!u){h.trT=0;u=p.units.filter(o=>o.hp>0&&o.bp.tg&&!o.bp.boss&&Math.hypot(o.x-h.x,o.y-h.y)<=1.1).sort((a,b)=>prg(b)-prg(a))[0];h.tr=u?u.id:0}if(!u)return;
 h.trT+=dt;if(h.trT<HR.tear)return;h.trT=0;h.tr=0;const k=u.bp.tg,b=UB[u.bp.id];if(!b)return;const q=Object.assign({},b,{hp0:b.hp0??b.hp});if(!k.includes('fast')&&u.bp.sp!==b.sp)q.sp=u.bp.sp;u.bp=q;if(k.includes('helm'))u.sh=0;u._spl=1;h.tN++;
 if(!S.sim){try{const m=um.get(u.id);if(m){rmM(m);um.delete(u.id)}}catch(e){}popTxtS(u,'딱지 뜯겼다!');sfx('hr_tear');haptic(20);if(!h.tS){h.tS=1;stT(`${si('medal')} 정예 딱지를 뜯었어요! 이제 보통 새예요`)}}}
function hrBoss(){const u=S.pl[0].units.find(o=>o.trP&&o.hp>0);return u?[u,[{x:u.trP.x,y:u.trP.y}].concat(u.trP.more||[],u.trP.to?[u.trP.to]:[])]:null}
/* 자동 시험·시뮬용 간단한 조종(사람 판에선 안 씀) */
function hrAI(st,h,dt){h.aiT=(h.aiT||0)-dt;if(h.aiT>0||h.koT>0)return;h.aiT=.6;const p=S.pl[0],B=hrBoss();if(B){const q=B[1][0];if(h.cx!==q.x||h.cy!==q.y)hrGo(q.x,q.y,1);return}
 if(HR.fl&&!h.mv&&S.t-(h.aiF??-99)>15){h.aiF=S.t;let b=hrNear(p,h.hx,h.hy).length,q=null;for(let y=1;y<ROWS-1;y++)for(let x=0;x<COLS;x++){const n=hrNear(p,cellX(x,y),cellY(y)).length;if(n>b){b=n;q=[x,y]}}if(q){hrGo(q[0],q[1]);return}}
 const L=p.units.filter(u=>u.hp>0&&!u.bp.boss).sort((a,b)=>prg(b)-prg(a));if(!L.length)return;if(L.filter(u=>Math.hypot(u.x-h.x,u.y-h.y)<HR.uR).length>=4)hrUlt();if(h.mv||S.t-(h.aiG||-9)<3)return;
 const u=L[0],c=nearCell(u.x,Math.min(cellY(ROWS-1),u.y+.7));if(Math.hypot(u.x-h.x,u.y-h.y)>1.3){h.aiG=S.t;hrGo(c.x,c.y,1)}}
function hrTick(st,dt){const h=st.hr,p=S.pl[0];if(st.cOpen)return;
 const L=hrLv(st);if(L>h.L){h.L=L;h.hp=HR.hp;if(!S.sim){hrPop(h,'레벨 업!');stT(`${si('medal')} ${HRK[h.k].n} Lv${L}! ${HRK[h.k].LV[L-1]}`);sfx('unlock',{k:'cctv'})}hrUI(1)}
 hrFlag(h,dt);h.uT=Math.max(0,h.uT-dt);if(h.woi>0)h.woi-=dt;if(h.swA>0)h.swA-=dt;if(h.hit>0)h.hit-=dt;if(h.echo>0&&(h.echo-=dt)<=0&&h.koT<=0)hrShout(st,h,1);
 if(STG.auto||p.cfg)hrAI(st,h,dt);
 if(h.koT>0){h.koT-=dt;if(h.koT<=0){h.koT=0;h.hp=HR.hp;hrPop(h,'다시 일어났다!');hrUI(1)}return}
 if(h.hp<HR.hp&&S.t-h.lh>HR.rg){h.rgT=(h.rgT||0)+dt;if(h.rgT>=2){h.rgT=0;h.hp++}}
 if(h.in&&h.in.length){h.inT-=dt;for(const o of h.in){o.u.x=h.x;o.u.y=h.y}if(h.inT<=0)hrSpit(h)}
 if(h.dash){hrDash(h,dt);return}if(h.puf>0){hrPuff(h,dt);return}
 if(h.mv){const dx=h.tx-h.x,dy=h.ty-h.y,d=Math.hypot(dx,dy),s=HR.v*dt;h.hop+=dt;if(Math.abs(dx)>.05)h.fx=dx>0?1:-1;if(d<=s){h.x=h.tx;h.y=h.ty;h.mv=0;if(!S.sim){if(h.new){h.new=0;hrPop(h,h.fN?`타워 ${h.fN}개 힘내라!`:'타워 옆이 좋아!')}sfx('hr_land');try{artFx('smoke',{x:h.x,y:BH-h.y,r:.5,col:0xd6b36a})}catch(e){}}}else{h.x+=dx/d*s;h.y+=dy/d*s}return}
 for(const u of p.units){if(u.hp<=0)continue;const d=Math.hypot(u.x-h.x,u.y-h.y);if(d<=HR.R&&!u.bp.boss){if(h.k==='crow')u.hrS=S.t+.2;else if(h.k==='tube'&&u.bp.t==='A')u.hrS=S.t+.2}
  if(d<(u.bp.boss?.75:.42)&&!u.hrV&&!(u.cnf>0)&&!(u.stun>0)&&!(u.hrP>S.t)){u.hrP=S.t+1.5;hrHurt(h,u.bp.boss?2:1);if(h.koT>0)return}}
 if(h.bk&&!STG.auto&&!hrBoss()){h.bk=0;h.tx=h.hx;h.ty=h.hy;h.cx=h.hcx;h.cy=h.hcy;h.mv=1;h.hop=0;return}/* 보스를 막고 깃발로 돌아옴 */
 hrPatrol(st,h,dt);hrGate(h);h.swT-=dt;if(h.swT<=0&&HRS[h.k].b(st,h))h.swT=HRS[h.k].sw;hrTear(h,dt)}
/* ---------- 화면 ---------- */
/* 부품 60여 개를 움직이는 덩이(몸·두 팔·머리)마다 재질별로 합침 */
function hrMerge(g,keep){g.updateMatrixWorld(true);const iv=new THREE.Matrix4().copy(g.matrixWorld).invert(),B=new Map(),rm=[];(function w(o){for(const c of o.children){if(keep.includes(c))continue;if(c.isMesh){rm.push(c);const M=c.material,k=(M.map?M.map.uuid:'')+(M.isMeshBasicMaterial?'b':'s')+M.side;let e=B.get(k);if(!e)B.set(k,e={M,L:[]});let q=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();q.applyMatrix4(new THREE.Matrix4().multiplyMatrices(iv,c.matrixWorld));e.L.push([q,M.color])}w(c)}})(g);
 rm.forEach(c=>c.parent.remove(c));for(const {M,L} of B.values()){let n=0;L.forEach(([q])=>n+=q.attributes.position.count);const A={position:new Float32Array(n*3),normal:new Float32Array(n*3),uv:new Float32Array(n*2),color:new Float32Array(n*3)};let i=0;for(const[q,c]of L){const m=q.attributes.position.count;['position','normal'].forEach(k=>A[k].set(q.attributes[k].array,i*3));if(q.attributes.uv)A.uv.set(q.attributes.uv.array,i*2);for(let j=0;j<m;j++){A.color[(i+j)*3]=c.r;A.color[(i+j)*3+1]=c.g;A.color[(i+j)*3+2]=c.b}i+=m}
  const G=new THREE.BufferGeometry();for(const k in A)G.setAttribute(k,new THREE.BufferAttribute(A[k],k==='uv'?2:3));const m=M.clone();m.color.set(0xffffff);m.vertexColors=true;const o=new THREE.Mesh(G,m);if(M.side===THREE.BackSide)o.name='artOutl';g.add(o)}}
function hrMesh(k){const m=HEROM[k](),K=Object.entries(m.userData.pt).filter(([n,o])=>o&&o.isObject3D&&n!=='ht'&&n!=='br').map(e=>e[1]);K.forEach(q=>hrMerge(q,[]));hrMerge(m,K);const g=new THREE.Group();m.scale.multiplyScalar(k==='vac'?1.15:1.32);g.add(m);g.userData=m.userData;return g}
function hrHearts(n){const c=document.createElement('canvas');c.width=16+32*HR.hp-16;c.height=36;const x=c.getContext('2d');for(let i=0;i<HR.hp;i++){const X=16+i*32,Y=19;x.beginPath();x.moveTo(X,Y+11);x.bezierCurveTo(X-20,Y-4,X-9,Y-17,X,Y-7);x.bezierCurveTo(X+9,Y-17,X+20,Y-4,X,Y+11);x.fillStyle=i<n?'#ef4444':'#3f3a52';x.lineWidth=5;x.strokeStyle='#1a1626';x.stroke();x.fill()}return new THREE.CanvasTexture(c)}
function hrView(){const h=hrSt();if(HR.fx)HR.fx=HR.fx.filter(g=>{const a=(S.t-g.userData.t0)/(g.userData.big?1:.55);if(a>=1||a<0){Sc.remove(g);return false}if(g.userData.big){const z=(a<.15?.5+a/.15*.75:1.25-.25*Math.min(1,(a-.15)/.1))*2.5*(g.userData.bk||1);g.scale.set(z,z/2,1);g.material.opacity=a>.75?(1-a)*4:1;return true}g.scale.setScalar(.3+(g.userData.R-.3)*(1-(1-a)*(1-a)));g.children.forEach((c,i)=>c.material.opacity=(i?.95:.6)*(1-a*a));return true});
 if(!h||view!==0){if(HR.g)HR.g.visible=false;if(HR.F)HR.F.visible=HR.Fa.visible=false;if(HR.cells)HR.cells.visible=false;return}
 if(!HR.g||HR.g.parent!==Sc||HR.gk!==h.k){if(HR.g)Sc.remove(HR.g);if(HR.cells)Sc.remove(HR.cells);HR.gk=h.k;HR.hn=-1;const col=HRK[h.k].c,g=HR.g=new THREE.Group();HR.m=hrMesh(h.k);g.add(HR.m);const C=(r0,r1,c,o,z)=>{const m=new THREE.Mesh(r0?new THREE.RingGeometry(r0,r1,48):new THREE.CircleGeometry(r1,48),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false}));m.position.z=z;g.add(m);return m};HR.a=C(0,HR.R,col,.14,.055);C(HR.R-.09,HR.R+.02,0x1a1626,.45,.058);HR.o=g.children[g.children.length-1];HR.b=C(HR.R-.07,HR.R,col,.9,.06);HR.h=new THREE.Sprite(new THREE.SpriteMaterial({depthTest:false,transparent:true}));HR.h.scale.set(1.25,.235,1);HR.h.renderOrder=45;g.add(HR.h);const ar=new THREE.Shape();ar.moveTo(-.2,.13);ar.lineTo(.2,.13);ar.lineTo(0,-.15);ar.closePath();const AG=new THREE.ShapeGeometry(ar),mk1=(c,s,o)=>{const m=new THREE.Mesh(AG,new THREE.MeshBasicMaterial({color:c,depthTest:false,transparent:true}));m.scale.setScalar(s);m.renderOrder=o;return m};HR.ar=new THREE.Group();HR.ar.add(mk1(0x1a1626,1.5,46),mk1(col,1,47));g.add(HR.ar);Sc.add(g);
  const cg=HR.cells=new THREE.Group();const gm=new THREE.CircleGeometry(.4,6);gm.rotateZ(Math.PI/6);const cm=new THREE.MeshBasicMaterial({color:0xfde047,transparent:true,opacity:.5,depthTest:false}),I=new THREE.InstancedMesh(gm,cm,COLS*ROWS),M=new THREE.Matrix4();for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)I.setMatrixAt(y*COLS+x,M.makeTranslation(cellX(x,y),BH-cellY(y),.1));I.renderOrder=38;HR.I=I;const wc=new THREE.Color(0xffffff);for(let i=0;i<COLS*ROWS;i++)I.setColorAt(i,wc);cm.color.setHex(HR.fl?0xffffff:0xfde047);cg.add(I);cg.visible=false;Sc.add(cg);HR.cm=cm}
 const g=HR.g,m=HR.m,pt=m.userData.pt,t=S.t,ko=h.koT>0,tw=!h.mv&&S.pl[0].grid[h.cy]&&S.pl[0].grid[h.cy][h.cx];g.visible=true;
 hrFlagView(h,t,ko);
 const hz=h.mv?Math.abs(Math.sin(h.hop*9))*.38:0;g.position.set(h.x,BH-h.y,0);HR.lift=(HR.lift||0)+((tw?.5:0)-(HR.lift||0))*.3;m.position.z=.03+hz+HR.lift;
 const sq=h.mv?1+.08*Math.cos(h.hop*18):h.woi>0?1.18:1+.02*Math.sin(t*3);m.scale.set(1/Math.sqrt(sq),1/Math.sqrt(sq),sq);
 m.rotation.z=(ko?1.35*Math.min(1,(HR.ko-h.koT)*5):h.mv?-.12*h.fx:Math.sin(t*1.7)*.05)+(h.hit>0?Math.sin(t*60)*.12:0);
 const sw=h.swA>0?Math.sin((1-h.swA/.35)*Math.PI):0;
 if(h.k==='crow'){pt.ar.rotation.y=.45-(h.woi>0?1.3:0)-sw*1.5;pt.ar.rotation.z=-sw*.9*h.fx;pt.al.rotation.y=-.2+(h.woi>0?1.2:0)+Math.sin(t*2)*.06;pt.hd.rotation.z=(h.woi>0?Math.sin(t*50)*.08:Math.sin(t*1.3)*.07);pt.hd.scale.setScalar(h.woi>0?1.15:1)}
 else if(h.k==='vac'){const f=(h.in&&h.in.length)?1:0;m.scale.multiplyScalar(1+.18*f+.1*sw);m.rotation.z+=f?Math.sin(t*28)*.07:0;if(pt.tl)pt.tl.rotation.z=Math.sin(t*(f?14:4))*.35;if(pt.bs)pt.bs.rotation.z=t*9}
 else{const f=h.puf>0?1:0;HR.pf=(HR.pf||0)+(f-(HR.pf||0))*.25;m.scale.multiplyScalar(1+.55*HR.pf);m.rotation.z+=Math.sin(t*(f?9:5))*.13;pt.al.rotation.y=(pt.al.userData.y0??(pt.al.userData.y0=pt.al.rotation.y))+Math.sin(t*7)*.35-sw*1.1*(h.fx<0?1:0);pt.ar.rotation.y=(pt.ar.userData.y0??(pt.ar.userData.y0=pt.ar.rotation.y))+Math.cos(t*7)*.35+sw*1.1*(h.fx>0?1:0);pt.hd.rotation.z=Math.sin(t*5+1)*.2}
 S.pl[0].units.forEach(u=>{const q=um.get(u.id);if(!q)return;const D=q.userData;if(u.hrV){if(D.hs==null)D.hs=q.scale.y;q.scale.setScalar(.01)}else if(D.hs!=null){q.scale.setScalar(D.hs);D.hs=null}});/* v34.3 뱉은 새가 .01 크기로 남아 안 보이던 것 고침(sync3는 크기를 되돌려 주지 않음) */
 HR.a.visible=HR.b.visible=HR.o.visible=!ko&&!h.mv&&!h.dash;if(HR.fl)HR.a.visible=HR.b.visible=HR.o.visible=false;/* 고리는 깃발 것 하나만 */HR.b.material.opacity=.75+.2*Math.sin(t*3);
 if(HR.hn!==h.hp){HR.hn=h.hp;if(HR.h.material.map)HR.h.material.map.dispose();HR.h.material.map=hrHearts(h.hp);HR.h.material.needsUpdate=true}HR.h.visible=h.hp<HR.hp&&!ko;HR.h.position.set(0,1.32+hz*.5,.9+HR.lift);
 HR.ar.visible=!ko;HR.ar.position.set(0,1.62+HR.lift*.4+hz*.5+.07*Math.sin(t*5),1.1+HR.lift);if(HR.aim){HR.cells.visible=true;HR.cm.opacity=.55+.14*Math.sin(performance.now()/160)}
 HR.ut=(HR.ut||0)+1;if(HR.ut%8===0)hrUI()}
/* 깃발(깃대·펄럭이는 천)·둘레 고리·타워 위 빨라짐 화살표 */
function hrFlagView(h,t,ko){let F=HR.F;if(!F||F.parent!==Sc||F.userData.k!==h.k){if(F){Sc.remove(F);Sc.remove(HR.Fa)}F=HR.F=new THREE.Group();F.userData={k:h.k};const col=HRK[h.k].c,L=(c)=>new THREE.MeshLambertMaterial({color:c}),B=c=>new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide});
  const cy=(r,z,c,o)=>{const g=new THREE.CylinderGeometry(r,r,z,10);g.rotateX(Math.PI/2);const m=new THREE.Mesh(g,o?B(c):L(c));m.position.z=z/2;return m};const P=new THREE.Group();P.position.set(-.78,-.12,0);P.scale.setScalar(1.18);P.add(cy(.055,1.42,0x1a1626,1),cy(.075,1.36,0xfff7ed));const kn=new THREE.Mesh(new THREE.SphereGeometry(.1,12,10),L(0xfacc15));kn.position.z=1.44;P.add(kn);
  const tri=(w,h0,h1,c,y)=>{const s=new THREE.Shape();s.moveTo(-.04,h0);s.lineTo(w,(h0+h1)/2);s.lineTo(-.04,h1);s.closePath();const g=new THREE.ShapeGeometry(s);g.rotateX(Math.PI/3);const m=new THREE.Mesh(g,B(c));m.position.set(0,y,0);return m};
  const C=new THREE.Group();C.position.z=.72;C.add(tri(.98,-.08,.72,0x1a1626,.02),tri(.82,-.01,.65,col,-.02));P.add(C);F.userData.C=C;F.add(P);F.userData.P=P;
  const rg=(a,b,c,o,z)=>{const m=new THREE.Mesh(new THREE.RingGeometry(a,b,56),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false}));m.position.z=z;F.add(m);return m};F.userData.r0=rg(HR.fR-.1,HR.fR+.05,0x1a1626,.7,.07);F.userData.r=rg(HR.fR-.065,HR.fR+.015,0xffffff,1,.075);Sc.add(F);
  const A=HR.Fa=new THREE.Group(),v=L=>{const s=new THREE.Shape();L.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return new THREE.ShapeGeometry(s)};A.userData.G=[v([[-.25,-.16],[0,-.01],[.25,-.16],[.25,.05],[0,.215],[-.25,.05]]),v([[-.19,-.075],[0,.05],[.19,-.075],[.19,.02],[0,.145],[-.19,.02]])];A.userData.M=[0x1a1626,0xfde047].map(c=>new THREE.MeshBasicMaterial({color:c,depthTest:false,transparent:true}));Sc.add(A)}
 F.visible=HR.Fa.visible=!!HR.fl;const D=HR.dr,X=D?cellX(D.x,D.y):h.hx,Y=D?cellY(D.y):h.hy,sh=D||HR.aim||S.t-(h.cmd||0)<3;F.position.set(X,BH-Y,0);F.userData.r.visible=F.userData.r0.visible=!!sh;/* 3초 뒤엔 깃발만 */F.userData.C.rotation.z=Math.sin(t*5)*.22;F.userData.r.material.color.setHex(D?0xfde047:0xffffff);
 const A=HR.Fa,L=HR.fl&&sh?hrNear(S.pl[0],X,Y):[];/* 화살표는 고를 때와 꽂은 뒤 3초만 */while(A.children.length<L.length){const g=new THREE.Group();A.userData.G.forEach((q,i)=>{for(const d of[0]){const m=new THREE.Mesh(q,A.userData.M[i]);m.position.y=d;m.renderOrder=43+i;g.add(m)}});A.add(g)}
 A.children.forEach((g,i)=>{const q=L[i];g.visible=!!q;if(q)g.position.set(cellX(q[1],q[2])+.42,BH-cellY(q[2])+.1+.08*Math.sin(t*6+i),1)})}
/* 끌어다 놓기: 판의 영웅이나 '보내기' 버튼을 끌면 깃발이 따라옴 */
function hrCellAt(e){const r=$('cv').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return null;ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:-((e.clientY-r.top)/r.height)*2+1},Cam);const p=new THREE.Vector3();if(!ray.ray.intersectPlane(pln,p))return null;const c=nearCell(p.x/XK,BH-p.y);return c.d<.9?c:null}
function hrDrag(){let G=null;const ok=()=>{const h=hrSt();return h&&h.koT<=0&&!over&&!S.stg.cOpen&&view===0&&Cam?h:null},end=()=>{G=null;HR.dr=null;hrAim(0)};
 $('cv').addEventListener('pointerdown',e=>{const h=ok();if(!h||sel||HR.aim||h.mv)return;const b=S.stg.tb;if(b&&b.t!=null&&!b.done)return;/* 보물새가 있으면 누르기가 먼저 */const c=hrCellAt(e);if(!c||Math.hypot(cellX(c.x,c.y)-h.x,cellY(c.y)-h.y)>.75)return;const B=hrBoss();if(B&&B[1].some(q=>q.x===c.x&&q.y===c.y))return;
  G={b:0,x:e.clientX,y:e.clientY,c};e.stopImmediatePropagation();e.preventDefault()},true);
 document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#hrG')&&ok())G={b:1,x:e.clientX,y:e.clientY}},true);
 document.addEventListener('pointermove',e=>{if(!G)return;if(!ok())return end();if(!G.on&&Math.hypot(e.clientX-G.x,e.clientY-G.y)<14)return;if(!G.on){G.on=1;insp=null;sel=null;hrAim(1)}const c=hrCellAt(e);HR.dr=c?{x:c.x,y:c.y}:null},{passive:true});
 document.addEventListener('pointerup',e=>{if(!G)return;const g=G,c=HR.dr,h=ok();if(!g.on){G=null;if(!g.b&&h)cell(g.c.x,g.c.y);return}HR.dgT=performance.now();end();if(h&&c)hrGo(c.x,c.y)});
 document.addEventListener('pointercancel',()=>{if(G)end()})}
const HRP={};function hrPic(k){if(HRP[k]!=null)return HRP[k];HRP[k]='';try{const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(160,160);const s=new THREE.Scene();s.add(new THREE.AmbientLight(0xffffff,.75));const d=new THREE.DirectionalLight(0xffffff,.7);d.position.set(2,-4,6);s.add(d);const m=HEROM[k]();s.add(m);m.updateMatrixWorld(true);const b=new THREE.Box3();m.traverse(o=>{if(o.isMesh&&!(o.geometry.type==='CircleGeometry'&&o.parent===m))b.expandByObject(o)});const c=b.getCenter(new THREE.Vector3()),z=b.getSize(new THREE.Vector3()),D=Math.max(z.x,z.y*.8+z.z*.45)*1.95+z.z*.5,cm=new THREE.PerspectiveCamera(30,1,.1,50);cm.position.set(c.x,c.y-D*.42,c.z+D*.9);cm.lookAt(c);r.render(s,cm);HRP[k]=r.domElement.toDataURL();r.dispose();if(r.forceContextLoss)r.forceContextLoss()}catch(e){}return HRP[k]}
/* 필살기 이름을 크게 */
const HRB={};function hrBig(h,t){if(S.sim)return;try{let T=HRB[t];if(!T){const c=document.createElement('canvas');c.width=384;c.height=192;const x=c.getContext('2d');x.translate(192,96);x.rotate(-.07);x.font='900 118px Jua, sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=38;x.strokeStyle='#1a1626';x.strokeText(t,0,6);x.lineWidth=14;x.strokeStyle='#fff';x.strokeText(t,0,0);x.fillStyle='#e11d48';x.fillText(t,0,0);T=HRB[t]=new THREE.CanvasTexture(c)}
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:T,depthTest:false,transparent:true}));s.renderOrder=99;s.position.set(h.x,BH-h.y+1.9,1.4);s.userData={t0:S.t,big:1};Sc.add(s);(HR.fx=HR.fx||[]).push(s)}catch(e){}}
function hrUI(f){const gm=$('game');if(!gm)return;const h=hrSt();gm.classList.toggle('hron',!!h);if(!h)return;let b=$('hrB');if(!b){b=document.createElement('div');b.id='hrB';b.innerHTML=`<button id="hrG"><img alt=""><span><b></b><small></small></span></button><button id="hrU"><i></i><span></span></button>`;document.querySelector('#game .tabs').append(b);$('hrG').onclick=()=>{const h=hrSt();if(!h||performance.now()-(HR.dgT||-999)<350)return;if(h.koT>0)return hrGo(0,0);sel=null;insp=null;ui();hrAim(!HR.aim)};$('hrU').onclick=hrUlt}
 const G=$('hrG'),Q=$('hrU'),T=(e,t)=>{if(e.textContent!==t)e.textContent=t},ko=h.koT>0;G.classList.toggle('on',!!HR.aim);G.classList.toggle('ko',ko);G.classList.toggle('call',!ko&&!!hrBoss());if(G._k!==h.k){G._k=h.k;G.firstChild.src=hrPic(h.k)}T(G.querySelector('b'),ko?`${Math.ceil(h.koT)}초`:HR.aim?'취소':'보내기');T(G.querySelector('small'),ko?'쓰러짐':`Lv${h.L}`);
 const w=h.uT>0;Q.classList.toggle('rdy',!w&&!ko);Q.firstChild.style.width=(100*(1-h.uT/HR.ult)).toFixed(0)+'%';T(Q.lastChild,w?`${Math.ceil(h.uT)}`:HRK[h.k].q)}
function hrRow(d){const e=$('stgP'),b=e&&e.querySelector('.stgpbtn');if(!b||!hrOK(d))return;let q=e.querySelector('.stghr');if(!q){q=document.createElement('div');q.className='stghr';b.before(q)}const k=hrKind(),nw=SV.hrN||{};
 q.innerHTML=`<small class="hrt">함께 갈 영웅</small><div>${Object.keys(HRK).map(i=>{const H=HRK[i],o=H.ck();return`<button data-k="${i}" class="${i===k?'on':''}${o?'':' lk'}"><img src="${hrPic(i)}" alt=""><b>${H.n}</b>${o?i!=='crow'&&!nw[i]?'<em>새 영웅</em>':'':`<em class="l">${H.un+1}챕터 완주</em>`}</button>`}).join('')}</div><p><b>${HRK[k].q}</b> ${HRK[k].u.replace(/^\S+ /,'')}<br>${HRK[k].d}</p>`;
 q.querySelectorAll('button').forEach(x=>x.onclick=ev=>{ev.stopPropagation();const i=x.dataset.k;if(!HRK[i].ck()){toast(`${HRK[i].un+1}챕터를 끝까지 깨면 함께할 수 있어요`);return}SV.hrK=i;SV.hrN=Object.assign({},SV.hrN,{[i]:1});svSave();hrRow(d)})}
(function(){if(!HR.on||typeof HEROM==='undefined')return;
 const _i=stgInit;stgInit=function(...a){const r=_i.apply(this,a);try{HR.aim=0;if(HR.cells)HR.cells.visible=false;const st=S&&S.stg;if(st&&hrOK(st.d)){const hk=HR.hk[st.d.c>2?2:st.d.c?1:0];if(hk!==1)st.d.W.forEach(w=>w.g.forEach(g=>g[3]*=hk));const x=COLS>>1,y=Math.floor(ROWS*.5);st.hr={k:hrKind(),x:cellX(x,y),y:cellY(y),hx:cellX(x,y),hy:cellY(y),cmd:0,cx:x,cy:y,hcx:x,hcy:y,fN:0,L:1,hp:HR.hp,uT:6,swT:0,koT:0,lh:-9,hop:0,fx:1,trT:0,tr:0,mv:0,n:0,sN:0,gN:0,tN:0,uN:0,uS:0,bN:0,kN:0,dm:0,g:0};
   if(!(SV.hrT||{})[st.hr.k]&&!STG.auto&&!S.sim)st.hrI=1}hrUI(1)}catch(e){console.error(e)}return r};
 const _t=stgTick;stgTick=function(dt,...a){const r=_t.call(this,dt,...a);try{const st=S&&S.stg;if(st&&st.hr&&!st.done&&!over&&!(S.cdn>0)){hrTick(st,dt);if(st.hrI&&st.wi>=0&&(st.hrW=(st.hrW||0)+dt)>4){st.hrI=0;/* 웨이브 안내를 덮지 않게 4초 뒤 */SV.hrT=Object.assign({},SV.hrT,{[st.hr.k]:1});svSave();stgBan(`${si('goal')} 영웅 도착!`,typeof HR2!=='undefined'&&HR2.on?'영웅 단추를 톡! 새가 가장 몰린 곳으로 날아가요. 끌어다 놓으면 둘레 타워가 더 빨리 쏴요.':`깃발 둘레 타워는 더 빨리 쏴요! 영웅을 끌어서 타워가 많은 곳에 놓아 주세요. 새가 몰리면 ${HRK[st.hr.k].q}`)}}}catch(e){console.error(e)}return r};
 /* 보스 기술 막기: 예고가 끝나는 순간 영웅이 그 칸에 서 있으면 취소 */
 const _d=stgDo;stgDo=function(st,p,u,P){const h=hrSt();if(h&&h.koT<=0&&!h.mv&&[P].concat(P.more||[],P.to?[P.to]:[]).some(q=>Math.hypot(cellX(q.x,q.y)-h.x,cellY(q.y)-h.y)<.6)){h.bN++;u.stun=Math.max(u.stun||0,1.5);if(!S.sim){stgBan(`${si('medal')} 막았다!`,`${jo(HRK[h.k].n,'이','가')} ${jo(STG_TRN[stgTr(u)],'을','를')} 몸으로 막았어요`);sfx('hr_block');haptic([40,30,90]);hrPop(h,'어림없지!');stgFx(P.x,P.y,0xfacc15)}hrHurt(h,HR.blk);return}return _d(st,p,u,P)};
 hrDrag();
 /* 판 누르기 */
 const _c=cell;cell=function(x,y){const h=view===0&&!over?hrSt():null;if(h){if(HR.aim)return hrGo(x,y);if(h.koT<=0){const B=hrBoss();if(B&&B[1].some(q=>q.x===x&&q.y===y)&&!(h.cx===x&&h.cy===y)){sel=null;insp=null;ui();return hrGo(x,y,1)}}
   if(!sel&&h.cx===x&&h.cy===y&&!h.mv&&!S.pl[0].grid[y][x]){insp=null;ui();return hrAim(1)}}return _c(x,y)};
 const _y=sync3;sync3=function(dt){const r=_y.call(this,dt);try{hrView()}catch(e){if(!HR.er){HR.er=1;console.error(e)}}return r};
 /* 스테이지 시작 창: 함께 갈 영웅 고르기 */
 const _n=stgInfo;stgInfo=function(c,s,h){const r=_n.call(this,c,s,h);try{hrRow(stgMake(c,s,h))}catch(e){console.error(e)}return r};
 const _k=dmgU;dmgU=function(u,...a){const r=_k(u,...a);try{const h=u&&u.hp<=0&&!u.hrD?hrSt():null;if(h&&h.k==='vac'&&h.koT<=0){u.hrD=1;if(Math.hypot(u.x-h.x,u.y-h.y)<=2.2&&S.pl[0].units.includes(u)){const g=1+Math.floor(S.stg.wi/3);S.pl[0].gold+=g;h.g+=g;if(!S.sim){h.gp=(h.gp||0)+g;if(S.t-(h.gT||-9)>.6){hrPop(h,'+'+h.gp+'G','hn');h.gp=0;h.gT=S.t}}}}}catch(e){}return r};
 const _s=start;start=function(...a){const r=_s.apply(this,a);try{hrUI(1)}catch(e){}return r};
 if(typeof SFX!=='undefined'&&SFX.add){const A=SFX.add;
  A('hr_woi',(H,t,a)=>{const v=a&&a.k?.12:.22;H.tone(t,{type:'sawtooth',f:300,f2:640,dur:.16,v});H.tone(t+.15,{type:'sawtooth',f:620,f2:250,dur:.3,v});H.tone(t+.02,{type:'square',f:150,f2:320,dur:.3,v:v*.4});H.noise(t+.1,{ft:'bandpass',f:1400,dur:.25,v:v*.4})});
  A('hr_sweep',(H,t)=>{H.noise(t,{ft:'bandpass',f:2600,dur:.09,v:.14});H.noise(t+.08,{ft:'bandpass',f:1700,dur:.12,v:.12})});
  A('hr_ow',(H,t)=>H.tone(t,{type:'square',f:420,f2:180,dur:.1,v:.1}));
  A('hr_land',(H,t)=>{H.tone(t,{type:'sine',f:170,f2:70,dur:.11,v:.2})});
  A('hr_tear',(H,t)=>{H.noise(t,{ft:'highpass',f:1800,dur:.16,v:.2});H.tone(t+.14,{type:'triangle',f:900,f2:1500,dur:.12,v:.14})});
  A('hr_gulp',(H,t)=>{H.noise(t,{ft:'bandpass',f:900,dur:.3,v:.16});H.tone(t+.05,{type:'sine',f:500,f2:120,dur:.25,v:.2})});
  A('hr_spit',(H,t)=>{H.tone(t,{type:'sine',f:160,f2:520,dur:.1,v:.2});H.noise(t+.05,{ft:'highpass',f:2200,dur:.07,v:.12})});
  A('hr_dash',(H,t)=>{H.tone(t,{type:'sawtooth',f:120,f2:520,dur:.6,v:.14});H.noise(t,{ft:'bandpass',f:1200,dur:.8,v:.14})});
  A('hr_puff',(H,t)=>{H.tone(t,{type:'sawtooth',f:210,f2:205,dur:.16,v:.18});H.tone(t+.22,{type:'sawtooth',f:210,f2:205,dur:.3,v:.18});H.noise(t,{ft:'lowpass',f:700,dur:.5,v:.1})});
  A('hr_boing',(H,t)=>H.tone(t,{type:'sine',f:240,f2:620,dur:.13,v:.16}));
  A('hr_pop',(H,t)=>{H.noise(t,{ft:'highpass',f:900,dur:.12,v:.28});H.tone(t,{type:'square',f:200,f2:60,dur:.12,v:.18})});
  A('hr_slap',(H,t)=>{H.noise(t,{ft:'bandpass',f:1900,dur:.06,v:.24});H.tone(t,{type:'triangle',f:480,f2:240,dur:.08,v:.12})});
  A('hr_block',(H,t)=>{H.tone(t,{type:'square',f:190,f2:90,dur:.2,v:.22});[660,880,1180].forEach((f,i)=>H.tone(t+.12+i*.07,{type:'triangle',f,dur:.16,v:.16}))})}})();
