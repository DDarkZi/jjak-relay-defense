/* 🌳 v32.6 숙련도 진짜 나무 (사용자 12-23 '숙련도에 따라 갈라지는 가지를 더 많이 갈라지게')
   - 예전(v32.0): 서로 상관없는 A/B 스위치 4개(별 9개, 16가지). 이제: Lv3 굵은 가지 2 → Lv6 그 가지의 진화 2 → Lv9 그 가지의 잔가지 3 → Lv12 그 가지의 마무리 3(첫째는 그 가지만의 '완성형') → Lv15 각성. 별 19개, 36가지.
   - 고른 굵은 가지의 것만 켜짐. 가지마다 고른 것을 따로 기억(SV.ms.br[id]=[굵은가지,[진화,잔가지,마무리],[…]]), 언제든 무료로 바꾸기. 예전 선택 SV.ms.pk는 그대로 두고 처음 볼 때 옮겨 읽음(되돌리기 ?ms3=0).
   - 규칙: 두 진화는 노리는 새·발동 조건이 서로 달라야 함. 숫자만 올리기·확률 금지. 공용 효과는 한 효과 최대 8타워(smoke ms3가 셈).
   - 쓰는 법: EV[id]=[[진화1,진화2,완성형],[…]], 하나 = [이름,꼬리표,설명,{on,hit,tick,die}]. on(c,맞은 새들,쓰러진 새)=그 가지의 특기가 발동할 때마다. 나머지는 mastery2.js와 같음. */
const MS3={on:MS2.on&&!/[?&]ms3=0/.test(location.search),a:0};
(function(){if(!MS3.on)return;
const X=MS2.X,{H,live,mu,mt,boss,mh,okT,isA,near,rng,pw,bonus,every,cnt,once,say,at,ring,beam,path,pathIn,isW,adj,adjT,round,xy,goal,inR,segD,frozen,top,E}=X,A=()=>{MS3.a++};
/* 실제로 무언가 했는지 세는 껍데기(시험용) */
const w=f=>function(){A();return f.apply(this,arguments)};
const hurt=w(X.hurt),stun=w(X.stun),frz=w(X.frz),slow=w(X.slow),cnf=w(X.cnf),mark=w(X.mark),move=w(X.move),lend=w(X.lend),zn=w(X.zone),ent=w(X.ent),roll=w(X.roll),gold=w(X.gold),kb=w((u,n,f)=>kbU(u,boss(u)?n*.4:n,f&&!boss(u)));
const P=(c,u,k)=>c.D>0?c.D*k:pw(c,u,k*.8),hit=(c,u,k)=>u&&u.hp>0&&hurt(c,u,P(c,u,k)),pct=(c,u,k)=>u&&u.hp>0&&hurt(c,u,mh(u)*(boss(u)?k*.1:k));
const boom=(c,q,r,k,x)=>{for(const u of near(c,r,q))if(u!==x)hit(c,u,k);ring(q.x,q.y,r)},late=(c,s,f)=>{A();msLater(c.st,f,s)};
const zone=(c,q,el,life,r,k)=>zn(c,q.x,q.y,{el,life,r,k}),tw=c=>({x:c.cx,y:c.cy}),front=c=>top(rng(c),prg),tough=c=>top(rng(c),q=>q.hp),f1=c=>c.tg&&c.tg.hp>0?c.tg:front(c);
const pois=(c,u,n)=>{if(im(u,'poison'))return;for(let i=0;i<(n||1);i++)addPois(u,Math.max(8,(c.D||0)*.3),c.b.id);A()},burn=(c,u)=>{burnU(u,Object.assign({},c.b,{burn:Math.max(5,(c.D||0)*.35)}),1);A()};
const hx=(t,s)=>{(t.m2||(t.m2={})).hx=S.t+s;A()},bolt=(c,q,r,k,s)=>{for(const u of near(c,r,q)){hit(c,u,k);if(s)stun(u,s)}if(msV()){artFx('bolt',{x:q.x,y:BH-q.y,z:.3,big:1});msSfx('ms_zap')}};
const spots=(c,n)=>{const Q=pathIn(c),L=Q.length?Q:path(c.st,c.p);return L.length?[...Array(n)].map((_,i)=>L[Math.floor((i+.5)*L.length/n)]):[]};
const wrap=(c,f)=>{const e=c.st.en[c.st.en.length-1];if(!e||!e.touch)return;const g=e.touch;A();e.touch=(u,q)=>{g(u,q);f(u,q)}};
const inZ=(c,u,id)=>c.st.pt.some(z=>z.src===id&&H(z.x-u.x,z.y-u.y)<z.r),air=u=>u.bp.t==='A',wave=(c,k)=>{const m=mt(c);if(m[k]===c.st.wT)return false;m[k]=c.st.wT;return true};
const mine=(c,q,k,o)=>ent(c,Object.assign({x:q.x,y:q.y,life:25,col:0x8b5a2b,size:.16,r:.45,gnd:1,touch:(u,e)=>{boom(c,{x:e.x,y:e.y},.85,k);e.life=0}},o||{}));
const turn=u=>{const p=u.path,i=u.pi;if(!p||!(i>0)||!p[i+1])return false;const q=[p[i-1],p[i],p[i+1]].map(n=>[cellX(n.x,n.y),cellY(n.y)]);return Math.abs((q[1][0]-q[0][0])*(q[2][1]-q[1][1])-(q[1][1]-q[0][1])*(q[2][0]-q[1][0]))>.2};
const same=c=>c.p.grid.reduce((n,r)=>n+r.filter(t=>t&&t.bp&&t.bp.id===c.b.id).length,0),toNext=(c,q,r,L)=>near(c,r,q).filter(u=>!(L||[]).includes(u)).sort((a,b)=>H(a.x-q.x,a.y-q.y)-H(b.x-q.x,b.y-q.y))[0];

/* ================= 새 공용 잔가지(Lv9) · 마무리(Lv12) ================= */
Object.assign(MS2.G,{
corner:['모퉁이 사냥','자리','길이 꺾이는 모퉁이에서 맞은 새는 휘청! 멈칫하고 80% 더',{hit(c){for(const u of c.hits)if(u.hp>0&&turn(u)&&once(u,'co',3)){hit(c,u,.8);stun(u,.4)}}}],
back:['뒤통수','조준','타워를 지나쳐 도망가는 새에게 피해 +70%',{hit(c){for(const u of c.hits)if(u.hp>0&&u.y>c.cy+.3)hit(c,u,.7)}}],
alter:['골고루 배급','조준','쏠 때마다 다른 새를 맞히면 +12%씩(최대 +72%)',{hit(c){const m=mt(c);if(m.al!==c.tg)m.an=Math.min(6,(m.an||0)+1);else m.an=0;m.al=c.tg;if(m.an)bonus(c,.12*m.an),A()}}],
rest:['낮잠의 힘','모으기','3초 넘게 쉰 다음 첫 발은 3배',{hit(c){const m=mt(c);if(S.t-(m.rt==null?-9:m.rt)>3)hit(c,c.tg,2);m.rt=S.t}}],
hurry:['화났다!','위험','목숨을 잃으면 15초 동안 피해 +70%',{hit(c){if(S.t-(c.st.lfT==null?-99:c.st.lfT)<15)bonus(c,.7),A()}}],
rich:['쌈짓돈 자랑','돈','돈을 안 쓰고 400G 들고 있을 때마다 +10%(최대 +50%)',{hit(c){const n=Math.min(5,Math.floor(c.p.gold/400));if(n)bonus(c,.1*n),A()}}],
only:['한 우물','자리','판에 이 타워가 딱 1개면 피해 +50%',{on:c=>same(c)===1,hit(c){if(same(c)===1)bonus(c,.5),A()}}],
chorus:['합창','짝꿍','8초마다 같은 속성 타워 수만큼 앞선 새들을 함께 때려요',{tick(c){const me=elOf(c.b);let n=0;c.p.grid.forEach(r=>r.forEach(t=>{if(t&&t.bp&&elOf(t.bp).some(e=>me.includes(e)))n++}));if(n<2||!rng(c).length||!every(c,'ch8',8))return;live(c.p).filter(u=>okT(c.b,u)).sort((a,b)=>prg(b)-prg(a)).slice(0,Math.min(6,n)).forEach(u=>{hit(c,u,1.3);beam(tw(c),u,c.b.col)})}}],
rear:['꼬리 자르기','조준','3발마다 맨 뒤에 처진 새도 같이 쏴요',{hit(c){if(!cnt(c,'rr',3))return;const u=top(rng(c),q=>-prg(q));if(u&&u!==c.tg){hit(c,u,1.1);beam(tw(c),u,c.b.col)}}}],
lead:['선두 저지','조준','맨 앞에 선 새에게 +40%, 발목도 1초 잡아요',{hit(c){if(c.tg.hp>0&&c.tg===front(c)){hit(c,c.tg,.4);slow(c.tg,1)}}}],
cross:['협공','짝꿍','방금 다른 타워가 때린 새에게 피해 +45%',{hit(c){for(const u of c.hits){const l=u.m2&&u.m2.lh;if(u.hp>0&&l&&l.t!==c.t&&S.t-l.s<1)hit(c,u,.45)}}}],
rewind:['되감기','조종','체력이 절반 아래로 떨어지는 순간 3칸 뒤로(새마다 1번)',{hit(c){for(const u of c.hits)if(u.hp>0&&u.hp<mh(u)*.5&&!boss(u)&&once(u,'rw',1e9)){kb(u,3,true);say(u,'되감기!')}}}],
bomb:['시한폭탄','한방','5발마다 폭탄을 붙여요. 3초 뒤 둘레까지 쾅!',{hit(c){if(!cnt(c,'bo',5))return;const u=c.tg;say(u,'째깍');late(c,3,()=>{boom(c,{x:u.x,y:u.y},1.1,2.1);msSfx('ms_blast')})}}],
ghost:['분신술','함정','10초마다 출구 쪽 길에 분신이 나타나 5초 동안 대신 쏴요',{tick(c){if(!rng(c).length||!every(c,'gh',10))return;const Q=path(c.st,c.p).filter(q=>H(q.x-c.cx,q.y-c.cy)<(trng(c.t)||2)+2),q=Q[Q.length-1];if(!q)return;let z=0;ent(c,{x:q.x,y:q.y,life:5,col:c.b.col,size:.24,r:0,step(e,dt){z+=dt;if(z<.6)return;z=0;const u=top(near(c,1.9,e).filter(o=>okT(c.b,o)),prg);if(u){hit(c,u,.7);beam(e,u,c.b.col)}}})}}],
again:['막타 신난다','모으기','이 타워가 새를 쓰러뜨리면 기다리지 않고 바로 또 쏴요',{die(c,D){if(D.mine&&c.t.cd>.05){c.t.cd=.05;A()}}}],
over:['남은 힘 옮기기','연쇄','새를 쓰러뜨린 공격이 가장 가까운 새에게 이어져요',{die(c,D){if(!D.mine)return;const u=toNext(c,D,2.3);if(u){hit(c,u,1.3);beam(D,u,c.b.col)}}}],
rope:['발목 줄','함정','6발마다 길에 줄을 쳐요. 지나는 땅 새가 걸려 넘어져요',{hit(c){if(!cnt(c,'rp',6))return;const Q=pathIn(c),m=mt(c);if(!Q.length)return;const q=Q[(m.ri=(m.ri||0)+4)%Q.length];ent(c,{x:q.x,y:q.y,life:7,geo:'box',col:0xfde047,size:.12,r:.45,gnd:1,touch:u=>{stun(u,.8);hit(c,u,.5);say(u,'어이쿠')}})}}],
spot:['저 녀석이야!','짝꿍','4발마다 둘레 타워가 다 같이 그 새만 1.5초 노려요(+15%)',{hit(c){if(!cnt(c,'sp',4)||!(c.tg.hp>0))return;mark(c.tg,.15,1.5);for(const t of round(c,2.6))if(t.bp.d)t.foc={o:c.tg,u:S.t+1.5};ring(c.tg.x,c.tg.y,.6)}}],
wave:['첫 파도 타기','모으기','웨이브가 시작되고 8초 동안 두 배로 빨리 쏴요',{tick(c){if(S.t-(c.st.wT||0)<8&&c.t.cd>0){c.t.cd-=.2;A()}}}],
spurt:['막판 스퍼트','위험','목숨이 70% 아래면 1.5배로 빨리 쏴요',{tick(c){if(c.p.life<(S.stg.l0||60)*.7&&c.t.cd>0){c.t.cd-=.1;A()}}}],
combo:['상태 터뜨리기','연쇄','불·독·느림·기절 중 2개가 겹친 새를 맞히면 펑!',{hit(c){for(const u of c.hits){const n=(u.bn>0)+(u.ps>0)+(u.slow>0||u.chl>1?1:0)+(u.stun>0)+(u.cnf>0);if(u.hp>0&&n>=2&&once(u,'cm',3)){hit(c,u,.6*n);boom(c,{x:u.x,y:u.y},1,.7,u);say(u,'펑!')}}}}]});

/* ================= 가지마다 [진화 1, 진화 2, 완성형] ================= */
const EV=MS3.E={
wall:[[['관리비 폭탄','자리','월세 낸 새가 다른 벽 옆을 지날 때마다 관리비로 체력 2%를 내요',{tick(c){for(const u of near(c,1.3)){const m=mu(u);if(!m.rent)continue;const o=m.wl||(m.wl=new Set());if(!o.has(c.t)&&o.size<12){o.add(c.t);if(o.size>1)pct(c,u,.02)}}}}],
  ['적금 붓기','모으기','월세 12번을 모으면 만기! 30G를 한 번에 받아요',{on(c){if(cnt(c,'sv',12))gold(c,30)}}],
  ['두고 간 이삿짐','함정','월세 낸 새가 쓰러지면 이삿짐이 남아 지나는 새 3마리의 발을 걸어요',{die(c,D){if(!D.u.m2||!D.u.m2.rent||D.dep)return;D.dep=1;let n=0;ent(c,{x:D.x,y:D.y,life:6,geo:'box',col:0xd6a56a,size:.17,r:.5,gnd:1,touch:(u,e)=>{stun(u,.9);say(u,'웬 짐이…');if(++n>=3)e.life=0}})}}]],
 [['민원 접수','짝꿍','놀라서 멈춘 새를 둘레 타워들이 다 같이 노려봐요',{on(c){const u=near(c,1.5).find(q=>q.stun>0);if(u){for(const t of round(c,3))if(t.bp.d){t.foc={o:u,u:S.t+2};A()}hit(c,u,2);say(u,'신고합니다!')}}}],
  ['항의 방문','조종','놀란 새가 따지러 두 칸 되돌아가요',{on(c){const u=near(c,1.5).find(q=>q.stun>0);if(u){kb(u,2);say(u,'너무하네!')}}}],
  ['윗집 파티','모으기','5번 놀라게 하면 파티 시작! 2.5칸 안 새가 모두 멈춰요',{on(c){if(cnt(c,'pt',5)){for(const u of near(c,2.5)){stun(u,1.2);hit(c,u,3)}ring(c.cx,c.cy,2.5);say(at(c),'둠칫둠칫')}}}]]],
egg:[[['깨지는 알','연쇄','굴러간 알이 처음 부딪힌 새에게서 깨져 4마리에게 파편이 튀어요',{on(c){let f=0;wrap(c,(u,e)=>{if(f)return;f=1;near(c,1.8,u).slice(0,4).forEach(o=>{hit(c,o,1.2);beam(u,o,0xfff3d6)});ring(u.x,u.y,1.2)})}}],
  ['삐약이 부화','함정','알이 떠난 자리에 삐약이가 나와 5초 동안 콕콕 쪼아요',{on(c){const q=f1(c);if(!q)return;let z=0;ent(c,{x:q.x,y:q.y,life:5,col:0xffe14d,size:.17,r:0,step(e,dt){z+=dt;if(z<.5)return;z=0;const u=near(c,1.1,e)[0];if(u){hit(c,u,.55);say(u,'콕!')}}})}}],
  ['왕란','한방','4번 굴리면 왕란! 닿는 새를 모두 뒤로 밀며 굴러요',{on(c){const q=f1(c);if(q&&cnt(c,'kg',4)){say(at(c),'왕란이다!');roll(c,{from:q,col:0xffd27a,size:.5,r:.85,egg:1,sp:2.6,f:u=>{hit(c,u,5);kb(u,1.5)}})}}}]],
 [['노른자 미끌','함정','4번 이어 맞히면 노른자가 터져, 지나던 땅 새 4마리가 미끄러져요',{hit(c){const m=mt(c);if(!(m.yn>=3))return;m.yn=0;hit(c,c.tg,1.5);say(c.tg,'노른자!');ring(c.tg.x,c.tg.y,.6);let n=0;ent(c,{x:c.tg.x,y:c.tg.y,life:5,col:0xffc629,size:.2,r:.55,gnd:1,touch:(u,e)=>{stun(u,.7);hit(c,u,1.2);say(u,'미끌!');if(++n>=4)e.life=0}})}}],
  ['이어달리기','연쇄','쏘던 새가 쓰러지면 쌓은 만큼 다음 새로 이어져요',{die(c,D){const m=mt(c);if(D.u===m.yu){m.kp=m.yn;A()}},hit(c){const m=mt(c);if(m.kp&&!m.yn){m.yn=m.kp;m.kp=0}}}],
  ['쌍안경','조준','쌓이는 동안 가장 튼튼한 다른 새도 같이 쏴요',{on(c){const u=top(rng(c).filter(q=>q!==c.tg),q=>q.hp);if(u){hit(c,u,.6);beam(tw(c),u,c.b.col)}}}]]],
air:[[['착불 반송','돈','새를 반송할 때마다 배송비 8G를 받아요',{on(c){gold(c,8)}}],
  ['폭탄 소포','연쇄','반송되는 새 손에 소포를 들려 보내 입구에서 펑! 새로 온 새들도 맞아요',{on(c){const u=c.hits.find(q=>q.m2&&q.m2.rtn===S.t+1e9);if(u)late(c,.9,()=>{boom(c,{x:u.x,y:u.y},1.7,2.2);msSfx('ms_blast')})}}],
  ['문전 박대','조종','반송됐던 새가 다시 오면 문이 쾅! 뒤따르던 새까지 1.5초 멈춰요',{tick(c){for(const u of rng(c))if(u.m2&&u.m2.rtn&&u.m2.rtn<S.t+1e9-2&&!boss(u)&&once(u,'dor',12)){for(const o of near(c,1.1,u).slice(0,5)){stun(o,1.5);hit(c,o,1.5)}ring(u.x,u.y,1.1);say(u,'쾅!')}}}]],
 [['문 앞 대기','모으기','새로 들어온 하늘 새마다 환영 미사일 3발을 더 쏴요',{hit(c){for(const u of c.hits)if(u.hp>0&&u.y<BH/3&&once(u,'dw',1e9))for(let i=1;i<4;i++)late(c,i*.13,()=>{hit(c,u,.7);ring(u.x,u.y,.4)})}}],
  ['총알 배송','연쇄','입구 쪽에서 새가 쓰러지면 곧바로 다음 새에게 날아가요',{die(c,D){if(D.mine&&D.y<BH/3){c.t.cd=Math.min(c.t.cd,.05);A();const u=toNext(c,D,3);if(u&&isA(u)){hit(c,u,.8);beam(D,u,c.b.col)}}}}],
  ['당일 도착','자리','8초마다 입구 쪽 하늘 새 전부에게 한 발씩 배달',{tick(c){const L=live(c.p).filter(u=>isA(u)&&u.y<BH/3);if(L.length&&every(c,'dd',8))L.slice(0,8).forEach((u,i)=>late(c,i*.07,()=>{hit(c,u,1.6);ring(u.x,u.y,.5)}))}}]]],
acorn:[[['볼주머니 쏟기','연쇄','모아 둔 도토리가 맞은 새 둘레로도 와르르 쏟아져요',{on(c){boom(c,c.tg,1.3,1.2,c.tg)}}],
  ['몰래 저장','모으기','쏘는 중에도 4발마다 도토리 2개를 몰래 저장해요',{hit(c){if(cnt(c,'sn',4)){mt(c).ac=Math.min(8,(mt(c).ac||0)+2);A()}}}],
  ['곳간 털기','한방','8개를 꽉 채워 쏘면 사거리 안 모두에게 도토리 비!',{tick(c){const m=mt(c);if(m.ac>=8)m.af=1},on(c){const m=mt(c);if(m.af){m.af=0;for(const u of rng(c))hit(c,u,2.2);ring(c.cx,c.cy,trng(c.t),'fring');say(at(c),'곳간 개방!')}}}]],
 [['줄줄이 지뢰','연쇄','지뢰가 터지면 3칸 안의 다른 지뢰도 따라 터져요',{on(c){wrap(c,(u,e)=>{for(const o of c.st.en)if(o!==e&&o.mine===c.t&&o.life>0&&!o.ch&&H(o.x-e.x,o.y-e.y)<3){o.ch=1;late(c,.25,()=>{if(o.life>0)o.touch(u,o)})}})}}],
  ['로켓 지뢰','조준','밟으면 위로도 솟구쳐요. 땅만 쏘던 대포가 하늘 새도 맞혀요!',{on(c){wrap(c,(u,e)=>{near(c,2,e).filter(isA).slice(0,4).forEach(o=>{hit(c,o,2);beam(e,o,0xfb923c)})})}}],
  ['도토리 밭','함정','웨이브가 시작될 때 길에 큰 지뢰 4개를 미리 묻어요',{tick(c){if(wave(c,'wf'))spots(c,4).forEach(q=>mine(c,q,2.4,{size:.22,life:40}))}}]]],
snack:[[['화장실 급해','조종','배탈 난 새는 땅에서 1.5초 더 못 날아가요',{on(c){for(const u of live(c.p))if(air(u)&&u.gr>0&&once(u,'to',6)){u.gr+=1.5;A();say(u,'잠깐만…')}}}],
  ['배탈 폭탄','연쇄','배탈 난 새가 쓰러지면 펑! 둘레 새도 아파요',{die(c,D){if(D.u.m2&&D.u.m2.bt&&!D.bf){D.bf=1;for(const u of near(c,1.4,D))pct(c,u,.12);ring(D.x,D.y,1.4)}}}],
  ['화장실 만원','연쇄','배탈 난 새가 4마리 모이면 변기가 막혀 펑! 사거리 안 모두가 뒤집어써요',{on(c){const L=live(c.p).filter(u=>air(u)&&u.gr>0);if(L.length<4||!every(c,'wc',5))return;for(const u of rng(c).concat(L)){if(u.hp>0){hit(c,u,3);slow(u,1.5)}}ring(c.cx,c.cy,trng(c.t));say(L[0],'막혔다!')}}]],
 [['매운 부스러기','연쇄','주워 먹은 새가 매워서 입에서 불이 나요',{on(c){for(const u of near(c,1.6))if(u.stun>0&&once(u,'hb',6)){burn(c,u);say(u,'매워!')}}}],
  ['단골손님','조종','먹고 간 새가 맛을 못 잊어 4초 뒤 이 자리로 되돌아와요(1번)',{on(c){const u=near(c,1.6).find(q=>q.m2&&q.m2.crb>S.t+5.7&&!boss(q));if(u&&once(u,'rgl',1e9)){const q={x:u.x,y:u.y};late(c,4,()=>{if(u.hp>0&&u.y>q.y){move(u,q.x,q.y);say(u,'또 왔어요!')}})}}}],
  ['과식','한방','네 마리째마다 봉지를 통째로 먹고 배가 터질 듯! 체력 20%',{on(c){const u=near(c,1.6).find(q=>q.m2&&q.m2.crb>S.t+5.7);if(u&&cnt(c,'ea',4)){pct(c,u,.2);say(u,'꺼억…')}}}]]],
pylon:[[['멀티 콘센트','자리','옆에 붙은 타워 둘레까지 감전이 퍼져요',{on(c){for(const t of adjT(c)){const q=xy(c,t);for(const u of near(c,1.4,q))stun(u,.7);ring(q.x,q.y,1.2)}}}],
  ['재가동','짝꿍','감전 뒤 3초 동안 옆 타워가 30% 빨리 쏴요',{on(c){mt(c).re=S.t+3},tick(c){if(mt(c).re>S.t)for(const t of adjT(c))lend(t,.3)}}],
  ['동네 정전','한방','세 번째 감전은 4칸까지 퍼지고 체력 6%를 깎아요',{on(c){if(!cnt(c,'bk',3))return;for(const u of near(c,4)){pct(c,u,.06);stun(u,.8)}ring(c.cx,c.cy,4);say(at(c),'정전이다!')}}]],
 [['찌릿 빨랫줄','연쇄','앉은 새와 전봇대 사이가 전깃줄! 그 사이를 지나는 새가 감전돼요',{on(c){let a=tw(c);const L=near(c,2.8).filter(u=>air(u)&&u.gr>0).slice(0,4);for(const b of L){beam(a,b,0xfde047);for(const u of near(c,4))if(!L.includes(u)&&segD(u,a,b)<.55&&once(u,'zz',1.5)){hit(c,u,2.5);say(u,'찌릿!')}a=b}if(L.length)for(const u of L)if(once(u,'zy',6))hit(c,u,2)}}],
  ['참새 모임','조종','앉은 새를 따라 둘레 하늘 새 2마리도 내려앉아요',{on(c){near(c,2.8).filter(u=>isA(u)&&!boss(u)).slice(0,2).forEach(u=>{u.gr=1.4;A();say(u,'나도 끼워 줘')})}}],
  ['만석입니다','모으기','6마리가 앉으면 전깃줄이 출렁! 모두 4칸 뒤로 튕겨요',{on(c){if(cnt(c,'fu',6)){for(const u of near(c,2.4)){kb(u,4,true);hit(c,u,3)}ring(c.cx,c.cy,2.2);say(at(c),'만석이요!')}}}]]],
cctv:[[['공범 수배','연쇄','수배된 새 둘레 3마리도 공범으로 25% 더 아파요',{on(c){const u=tough(c);if(u)for(const o of near(c,1.8,u).slice(0,3)){mark(o,.25,5);beam(u,o,0xf87171)}}}],
  ['출동 명령','짝꿍','수배가 뜨는 순간 2.5칸 안 타워들이 바로 그 새에게 한 발씩 쏴요',{on(c){const u=tough(c);if(u)for(const t of round(c,2.6))if(t.bp.d){t.cd=0;t.foc={o:u,u:S.t+2};A()}}}],
  ['연속 검거','연쇄','수배범을 잡으면 옆에 있던 가장 튼튼한 새가 바로 다음 수배범!',{on(c){const u=tough(c);if(u)mu(u).wz=1},die(c,D){if(!D.u.m2||!D.u.m2.wz)return;D.u.m2.wz=0;const u=top(near(c,4,D),q=>q.hp);if(u){mark(u,.4,6);hit(c,u,2);mu(u).wn=1;mu(u).wz=1;ring(u.x,u.y,.7);say(u,'너도 수배!')}}}]],
 [['빨간 선 넘지 마','함정','찍힌 새가 지나온 길에 빨간 선이 남아, 밟은 새 3마리의 발목을 잡아요',{tick(c){const v=mt(c).lp;if(!(v&&v.hp>0&&every(c,'rl',2.5)))return;let n=0;ent(c,{x:v.x,y:v.y,life:5,geo:'box',col:0xef4444,size:.13,r:.45,gnd:1,touch:(u,e)=>{if(u===v)return;stun(u,.8);hit(c,u,1.6);say(u,'삐빅!');if(++n>=3)e.life=0}})}}],
  ['다음 용의자','연쇄','찍힌 새가 쓰러지면 옆 새가 놀라 체력 8%를 잃어요',{die(c,D){if(D.u===mt(c).lz){const u=toNext(c,D,2.5);if(u){pct(c,u,.08);mt(c).lp=u;say(u,'나 아냐!')}}},tick(c){mt(c).lz=mt(c).lp}}],
  ['위성 빔','한방','같은 새를 4초 동안 찍으면 하늘에서 큰 빛이 떨어져요',{tick(c){const m=mt(c),u=m.lp;if(m.lk!==u){m.lk=u;m.lt=0}if(!(u&&u.hp>0))return;m.lt+=.2;if(m.lt>=4){m.lt=0;pct(c,u,.12);for(const o of near(c,1.1,u))pct(c,o,.06);ring(u.x,u.y,1.1,'fring');say(u,'포착!')}}}]]],
net:[[['조이는 그물','조종','엮인 새들이 한가운데로 꽉 끌려와요',{on(c){for(const u of c.hits)if(u!==c.tg&&u.hp>0)move(u,u.x+(c.tg.x-u.x)*.7,u.y+(c.tg.y-u.y)*.7)}}],
  ['끊어진 그물','연쇄','엮인 새 하나가 쓰러지면 나머지는 체력 10%를 잃어요',{die(c,D){const L=D.u.m2&&D.u.m2.lk;if(L&&L.s&&L.u>S.t&&!D.nk){D.nk=1;for(const o of L.g)if(o.hp>0)pct(c,o,.1)}}}],
  ['저인망','모으기','6번 엮으면 큰 그물! 사거리 안 하늘 새가 모두 땅으로',{on(c){if(cnt(c,'tr6',6)){for(const u of rng(c))if(isA(u)){u.gr=Math.max(u.gr||0,boss(u)?.6:1.8);A()}ring(c.cx,c.cy,trng(c.t),'fring');say(at(c),'그물 올려!')}}}]],
 [['표본 만들기','한방','통에 담긴 새는 체력 12%를 잃어요',{on(c){const u=c.hits.find(q=>q.gr>1.9);if(u)pct(c,u,.12)}}],
  ['방학 숙제','돈','처음 담아 보는 종류의 새마다 용돈 20G',{on(c){const u=c.hits.find(q=>q.gr>1.9),b=c.st.bk||(c.st.bk=new Set());if(u&&!b.has(u.bp.id)){b.add(u.bp.id);gold(c,20,u);say(u,'새 친구다!')}}}],
  ['통 뒤집기','조종','담은 새를 입구 쪽 3칸 뒤에 쏟아 놓아요',{on(c){const u=c.hits.find(q=>q.gr>1.9);if(u){kb(u,3,true);for(const o of near(c,1.2,u))if(isA(o)&&!boss(o)){o.gr=1.2;A()}}}}]]],
ember:[[['겉바속촉','연쇄','육즙이 터진 새는 1.5초 뒤 튀김옷이 바사삭! 조각이 4마리에게 튀어요',{on(c,L){const u=L[0];if(u)late(c,1.5,()=>{const q={x:u.x,y:u.y};near(c,2,u).slice(0,4).forEach(o=>{hit(c,o,3);beam(q,o,0xf59e0b)});if(u.hp>0){hit(c,u,3);say(u,'바사삭')}ring(q.x,q.y,1.2)})}}],
  ['뚝뚝 육즙','함정','육즙이 터진 새가 3초 동안 걸으며 불붙은 기름을 흘려요',{on(c,L){if(L[0])mu(L[0]).oil3=S.t+3},tick(c){if(!every(c,'olt',.6))return;const u=live(c.p).find(q=>q.m2&&q.m2.oil3>S.t);if(u)zone(c,u,'fire',2.4,.6,2.4)}}],
  ['통구이','한방','육즙이 두 번 터진 새는 통구이! 체력 20%',{on(c,L){const u=L[0];if(!u)return;const m=mu(u);m.rk=(m.rk||0)+1;if(m.rk>=2){m.rk=0;pct(c,u,.2);say(u,'통구이!')}}}]],
 [['튀는 기름','연쇄','불바다가 생길 때 둘레 3마리에게 기름이 튀어 불붙어요',{on(c,L,D){for(const u of near(c,2,D).slice(0,3)){burn(c,u);hit(c,u,3);beam(D,u,0xfb923c)}}}],
  ['시식 코너','조종','불바다에서 쓰러진 새는 치킨이 돼, 뒤에 오는 새들이 멈춰서 맛봐요',{die(c,D){if(D.ck||!inZ(c,D,'ember'))return;D.ck=1;let n=0;ent(c,{x:D.x,y:D.y,life:6,col:0xd97706,size:.17,r:.55,gnd:1,touch:(u,e)=>{stun(u,1.2);say(u,'냠!');if(++n>=3)e.life=0}})}}],
  ['가마솥 엎기','모으기','불바다 4번째마다 가까운 길 3곳이 한꺼번에 불바다',{on(c){if(cnt(c,'pt4',4)){spots(c,3).forEach(q=>zone(c,q,'fire',4,.95,2.4));say(at(c),'가마솥!')}}}]]],
lava:[[['간헐천','조종','분화 3초 뒤 새가 가장 많은 곳에서 뜨거운 물이 솟아 3칸 뒤로 날려요',{on(c){late(c,3,()=>{const u=top(rng(c),q=>near(c,1,q).length);if(!u)return;const q={x:u.x,y:u.y};for(const o of near(c,1,q)){hit(c,o,2);kb(o,3,true)}ring(q.x,q.y,1,'fring');say(q.bp?q:u,'푸슈욱!')})}}],
  ['화산재','조준','분화하면 하늘 새도 재를 뒤집어써 2초 동안 땅으로 내려와요',{on(c){for(const u of near(c,trng(c.t)))if(isA(u)&&!boss(u)){u.gr=2;A();say(u,'에취!')}}}],
  ['대분화','한방','세 번째 분화엔 앞선 새 3마리에게 불덩이가 떨어져요',{on(c){if(cnt(c,'be',3))rng(c).sort((a,b)=>prg(b)-prg(a)).slice(0,3).forEach((u,i)=>late(c,.3+i*.2,()=>{boom(c,{x:u.x,y:u.y},1.1,4);msSfx('ms_boom')}))}}]],
 [['돌 파편','연쇄','굳은 새 겉돌이 깨져 둘레 새에게 튀어요',{on(c,L){if(L[0])boom(c,L[0],1.3,1.4,L[0])}}],
  ['길막 바위','조종','굳은 새가 바위처럼 막아 뒤따르던 새들도 멈춰요',{on(c,L){if(L[0])for(const o of near(c,1.2,L[0]).slice(0,4)){stun(o,.8);say(o,'비켜!')}}}],
  ['화석 발굴','돈','굳은 채 쓰러진 새는 화석이 돼 12G를 줘요',{die(c,D){if(D.u.m2&&D.u.m2.hd>S.t+3.4&&!D.fo){D.fo=1;gold(c,12,D)}}}]]],
sun:[[['손거울','조준','비춘 새가 딱 한 마리면 빛이 꺾여, 사거리 밖 맨 앞 새에게도 닿아요',{on(c,L){if(L.length!==1)return;const R=rng(c),u=top(live(c.p).filter(q=>q!==L[0]&&okT(c.b,q)&&!R.includes(q)),prg);if(u){hit(c,u,1.4);beam(L[0],u,0xffe066);say(u,'눈부셔!')}}}],
  ['긴 햇살','자리','빛이 맞은 새 뒤로도 4칸을 더 뻗어 태워요',{hit(c){const a=tw(c),d=H(c.tg.x-a.x,c.tg.y-a.y)||1,q={x:c.tg.x+(c.tg.x-a.x)/d*4,y:c.tg.y+(c.tg.y-a.y)/d*4};let n=0;for(const u of live(c.p))if(u!==c.tg&&n<5&&segD(u,c.tg,q)<.5){n++;hit(c,u,.6)}if(n)beam(c.tg,q,0xffb020)}}],
  ['등대 회전','모으기','4번 줄을 세우면 빛이 한 바퀴 돌며 모두 훑어요',{on(c){if(!cnt(c,'lh4',4))return;rng(c).sort((a,b)=>Math.atan2(a.y-c.cy,a.x-c.cx)-Math.atan2(b.y-c.cy,b.x-c.cx)).slice(0,14).forEach((u,i)=>late(c,i*.05,()=>{hit(c,u,1.2);beam(tw(c),u,0xffe066)}))}}]],
 [['한낮 땡볕','함정','낮에 맞은 자리는 아스팔트가 녹아 2.5초 동안 뜨거워요',{on(c){if(every(c,'as',2))zone(c,c.tg,'fire',2.5,.9,.7)}}],
  ['꿀잠','조종','밤에 맞은 새는 2.5초 잠들어요. 자는 새의 첫 한 방은 1.8배!',{hit(c){if(S.t%17>=10)for(const u of c.hits)if(u.hp>0&&once(u,'mn',7)){stun(u,2.5);mu(u).dip=S.t+2.6;say(u,'쿨쿨')}}}],
  ['일출','한방','밤이 끝나는 순간 해가 떠올라 사거리 안 모두에게 2.5배',{tick(c){const m=mt(c),d=S.t%17<10;if(d&&m.dz===false){for(const u of rng(c))hit(c,u,1.5);ring(c.cx,c.cy,trng(c.t),'fring')}m.dz=d}}]]],
firework:[[['불꽃 꼬리','연쇄','피날레 1초 뒤 살아남은 하늘 새 2마리를 쫓아가 또 터져요',{on(c){late(c,1,()=>rng(c).slice(-2).forEach(u=>{hit(c,u,1.2);ring(u.x,u.y,.7);beam(tw(c),u,0xfde047)}))}}],
  ['하늘 글씨','조종','피날레가 글씨를 써서 하늘 새 모두 1.2초 동안 읽느라 멈춰요',{on(c){for(const u of rng(c))if(isA(u))stun(u,1.2);say(at(c),'생일 축하!')}}],
  ['광클 발사','모으기','피날레가 끝날 때마다 4초 동안 두 배로 빨리 쏴요',{on(c){hx(c.t,4)}}]],
 [['명당자리','조종','구경하던 땅 새들이 한자리로 우르르 모여요',{on(c){const L=near(c,1.9,c.tg).filter(u=>!isA(u)&&u.stun>0&&!boss(u)),a=L[0];if(a)for(const u of L.slice(1,6))move(u,a.x,a.y)}}],
  ['불똥 주의','연쇄','구경하던 새 머리에 불똥이 떨어져 불붙어요',{on(c){for(const u of near(c,1.9,c.tg))if(!isA(u)&&u.stun>0){burn(c,u);hit(c,u,.6)}}}],
  ['자릿세','돈','구경 온 땅 새마다 자릿세 2G씩 받아요',{on(c){const n=near(c,1.9,c.tg).filter(u=>!isA(u)&&u.stun>0&&once(u,'tk',5)).length;if(n)gold(c,2*Math.min(5,n))}}]]],
ice:[[['볼링 스트라이크','연쇄','미끄러진 새가 뒤의 새들과 부딪혀 같이 넘어져요',{on(c){const u=c.hits.find(q=>q.kbt>6.8);if(u)for(const o of near(c,1.8,u).slice(0,5)){hit(c,o,1);stun(o,.6)}}}],
  ['젖은 양말','짝꿍','미끄러져 발이 젖은 새가 5초 안에 다른 얼음 타워에 맞으면 동상! 체력 12%',{on(c){for(const u of c.hits)if(u.kbt>6.8)mu(u).sock=S.t+5},tick(c){for(const u of live(c.p)){const m=u.m2,l=m&&m.lh;if(m&&m.sock>S.t&&l&&l.t!==c.t&&S.t-l.s<.25&&elOf(l.t.bp).includes('ice')){m.sock=0;pct(c,u,.12);say(u,'발 시려!')}}}}],
  ['미끄럼틀','한방','같은 새가 또 미끄러지면 이번엔 단번에 6칸 뒤로!',{on(c){for(const u of c.hits)if(u.kbt>6.8){const m=mu(u);m.s3=(m.s3||0)+1;if(m.s3>=2){m.s3=0;kb(u,4,true);say(u,'슈우웅~')}}}}]],
 [['껍데기 파편','연쇄','반숙이 터질 때 껍데기가 튀어 둘레 새가 아파요',{on(c,L,D){boom(c,D,1.3,1.8)}}],
  ['점점 큰 후라이','모으기','연달아 터질수록 후라이가 커져 빙판이 길을 덮어요(최대 2배)',{on(c,L,D){const m=mt(c);m.fn=S.t-(m.fT||-9)<4?Math.min(6,(m.fn||0)+1):0;m.fT=S.t;zone(c,D,'ice',5,1.1+.18*m.fn,1);if(m.fn>2)say(D,'왕후라이!')}}],
  ['계란 한 판','모으기','4번 터지면 길 4곳이 한꺼번에 빙판이 되고 모두 얼어요',{on(c){if(cnt(c,'eb',4)){spots(c,4).forEach(q=>zone(c,q,'ice',5,1.1,1));for(const u of rng(c))frz(c,u,1);say(at(c),'한 판이요!')}}}]]],
frost:[[['얼음 이어달리기','연쇄','얼음이 옮아간 새는 그 충격으로 1.5배 피해도 입어요',{on(c){for(const u of rng(c))if(u.fzT>S.t&&once(u,'ie',6))hit(c,u,1.5)}}],
  ['꽁꽁 묶음','조종','언 새들이 가장 뒤에 있는 언 새 옆으로 끌려가요',{on(c){const L=rng(c).filter(u=>u.stun>0&&!boss(u)).sort((a,b)=>prg(a)-prg(b));for(const u of L.slice(1,5))if(once(u,'tie',6))move(u,L[0].x,L[0].y)}}],
  ['다 같이 얼음','모으기','얼음이 6번 옮으면 사거리 안 모두가 1.3초 얼음!',{on(c){if(cnt(c,'al6',6)){for(const u of rng(c))frz(c,u,1.3);ring(c.cx,c.cy,trng(c.t),'fring');say(at(c),'다 같이 얼음!')}}}]],
 [['얼음 파편','연쇄','땡! 하고 깨진 얼음이 둘레 새에게 튀어요',{on(c,L){if(L[0])boom(c,L[0],1.4,1,L[0])}}],
  ['다시 술래','조종','땡 한 새는 2초 뒤 다시 1초 동안 얼어요',{on(c,L){for(const u of L.slice(0,3))if(once(u,'ag',7))late(c,2,()=>{if(u.hp>0){frz(c,u,1);say(u,'또 얼음?')}})}}],
  ['눈치 게임','한방','땡을 6번 하면 얼거나 느린 새 모두 체력 8%를 잃어요',{on(c){if(cnt(c,'ng',6))for(const u of live(c.p))if(frozen(u))pct(c,u,.08)}}]]],
bliz:[[['콧물 빙판','함정','냉방병 걸린 새가 3초마다 콧물을 흘려 바닥이 얼어요',{on(c){const u=rng(c).find(q=>q.m2&&q.m2.cl>=4);if(u&&every(c,'nz',3))zone(c,u,'ice',3,.8,1)}}],
  ['온기 나누기','조종','냉방병에 걸린 새 곁으로 앞선 새들이 되돌아와 한 덩어리로 웅크려요',{on(c){for(const u of rng(c))if(u.m2&&u.m2.cl>=4&&once(u,'gohome',1e9)){let n=0;for(const o of near(c,2.4,u))if(o!==u&&!boss(o)&&prg(o)>prg(u)&&n<5){n++;move(o,u.x+(n%3-1)*.15,u.y)}for(const o of near(c,.8,u))slow(o,2);say(u,'추워…')}}}],
  ['단체 감기','연쇄','냉방병 새가 쓰러지면 둘레 새도 바로 냉방병에 걸려요',{die(c,D){if(D.u.m2&&D.u.m2.cl>=4)for(const u of near(c,1.8,D)){mu(u).cl=4;hit(c,u,1.5)}}}]],
 [['갑자기 온풍','한방','강풍 3초 뒤 온풍으로 바뀌어, 얼거나 느린 새가 온도차로 체력 8%',{on(c){for(const u of rng(c))slow(u,3.4);late(c,3,()=>{for(const u of near(c,trng(c.t)+1))if(frozen(u))pct(c,u,.08);say(at(c),'온풍!')})}}],
  ['리모컨 연타','모으기','강풍 뒤 4초 동안 바람이 갈라져, 다른 새 3마리도 같이 얼려요',{on(c){mt(c).rm=S.t+4},hit(c){if(mt(c).rm>S.t)for(const u of rng(c).filter(q=>q!==c.tg&&okT(c.b,q)).slice(0,3)){hit(c,u,.6);slow(u,1.5);beam(tw(c),u,0xbae6fd)}}}],
  ['온 동네 강풍','한방','세 번째 강풍은 판 위의 새를 모두 2칸 밀어내요',{on(c){if(cnt(c,'gw',3)){for(const u of live(c.p)){kb(u,2);hit(c,u,2)}say(at(c),'강풍 주의!')}}}]]],
cryo:[[['와장창','연쇄','조각상에 부딪히면 깨진 조각이 둘레 새에게 튀어요',{on(c){wrap(c,(u,e)=>boom(c,{x:e.x,y:e.y},1.4,4,u))}}],
  ['얼음 전시회','함정','조각상이 두 배 오래 서 있고 더 넓게 길을 막아요',{on(c){const e=c.st.en[c.st.en.length-1];if(e){e.life=13;e.r=.85;A()}}}],
  ['얼음 바위','모으기','조각상 4개마다 큰 얼음이 길을 거꾸로 굴러가며 얼려요',{on(c,L,D){if(cnt(c,'ib',4))roll(c,{from:D,col:0x9fe3ff,size:.4,r:.75,sp:2.8,f:u=>{frz(c,u,1);hit(c,u,5)}})}}]],
 [['빙수 깎기','짝꿍','언 새를 다른 타워가 때릴 때마다 얼음이 깎여 둘레로 튀어요',{on(){},tick(c){for(const u of rng(c)){const l=u.m2&&u.m2.lh;if(u.stun>0&&l&&l.t!==c.t&&S.t-l.s<.25&&once(u,'shv',.45)){hit(c,u,1.5);for(const o of near(c,1.2,u).slice(0,3))hit(c,o,2.5);ring(u.x,u.y,.6)}}}}],
  ['성에 폭발','연쇄','언 채로 쓰러진 새가 터져 둘레 새도 0.8초 얼어요',{die(c,D){if((D.u.stun>0||D.u.frU>S.t)&&!D.sf){D.sf=1;for(const u of near(c,1.4,D)){frz(c,u,.8);hit(c,u,3)}ring(D.x,D.y,1.4)}}}],
  ['영하 196도','모으기','5번 얼리면 3초 동안 닿는 새가 모두 바로 얼어요',{on(c){if(cnt(c,'ln',5)){mt(c).az=S.t+3;say(at(c),'영하 196도!')}},hit(c){if(mt(c).az>S.t)for(const u of c.hits)if(u.hp>0&&once(u,'az',3))frz(c,u,1)}}]]],
static:[[['피뢰침 머리','짝꿍','정전기 터진 새는 5초 동안 피뢰침! 다른 타워가 때리면 번개가 또 쳐요',{on(c,L){for(const u of L)mu(u).rod=S.t+5},tick(c){for(const u of live(c.p)){const m=u.m2,l=m&&m.lh;if(m&&m.rod>S.t&&l&&l.t!==c.t&&S.t-l.s<.25&&once(u,'rdh',1)){hit(c,u,1.1);if(msV())artFx('bolt',{x:u.x,y:BH-u.y,z:.3})}}}}],
  ['옮는 정전기','연쇄','정전기가 터질 때 둘레 새에게도 2초어치가 옮아요',{on(c,L){for(const u of L.slice(0,3))for(const o of near(c,1.6,u).slice(0,3))if(!L.includes(o)){mu(o).st=Math.min(6,(mu(o).st||0)+2);hit(c,o,.3)}}}],
  ['니트 벗기','모으기','사거리 안 정전기를 모두 합쳐 10이 넘으면 한꺼번에 파바박!',{tick(c){const L=rng(c);if(L.reduce((n,u)=>n+(u.m2&&u.m2.st||0),0)<10||!every(c,'ko',3))return;for(const u of L){hit(c,u,.45*(mu(u).st||0));u.m2.st=0}ring(c.cx,c.cy,trng(c.t));msSfx('ms_zap')}}]],
 [['덕지덕지','조종','둘레 새 2마리가 더 달라붙어 한 덩어리가 돼요',{on(c){near(c,2.2,c.tg).filter(u=>!boss(u)&&!(u.stun>0)).slice(0,2).forEach(u=>{move(u,c.tg.x,c.tg.y);stun(u,.8)})}}],
  ['떼어 낼 때 따끔','한방','달라붙은 새들이 떨어지는 순간 따끔! 2배 피해',{on(c){const L=near(c,.7,c.tg).concat(c.tg);late(c,.85,()=>L.forEach(u=>hit(c,u,2)))}}],
  ['털실 뭉치','연쇄','세 번째 찰싹마다 붙은 새들이 털실처럼 4칸 뒤로 굴러가요',{on(c){if(cnt(c,'yb',3))for(const u of near(c,1,c.tg).concat(c.tg)){kb(u,4,true);hit(c,u,1.5)}}}]]],
thunder:[[['벼락 웅덩이','함정','벼락 떨어진 자리에 찌릿한 물웅덩이가 4초 남아요',{on(c){const u=top(live(c.p),prg);if(!u)return;const n=u.path&&u.path[Math.min(u.path.length-1,u.pi+1)],q=n&&!air(u)?{x:cellX(n.x,n.y),y:cellY(n.y)}:{x:u.x,y:u.y+1};late(c,2.1,()=>zone(c,q,'zap',4,1.1,2))}}],
  ['정정 보도','조준','벼락 1초 뒤 가장 튼튼한 새에게 한 번 더 떨어져요',{on(c){late(c,3,()=>{const u=top(live(c.p),q=>q.hp);if(u){bolt(c,{x:u.x,y:u.y},.6,2.2);say(u,'정정합니다')}})}}],
  ['호우 특보','한방','세 번째 예보는 앞선 새 4마리 머리 위에 모두 떨어져요',{on(c){if(cnt(c,'hr3',3))late(c,2.2,()=>live(c.p).sort((a,b)=>prg(b)-prg(a)).slice(0,4).forEach((u,i)=>late(c,.05+i*.15,()=>bolt(c,{x:u.x,y:u.y},.9,2,.4))))}}]],
 [['오늘은 맑음','모으기','만회에 성공하면 날이 개어 다음 예보가 3배 빨리 나와요',{on(c){if(c.hits.length>2&&c.t.cd>0){c.t.cd*=.33;A();say(at(c),'맑음!')}}}],
  ['우산 소동','조종','오보에 속은 새들이 우산을 펴다 부딪혀, 함께 잠깐 멈춰요',{on(c){if(c.hits.length>2||!(c.tg.hp>0)||!every(c,'umb',2.5))return;const L=near(c,1.7,c.tg).slice(0,5);for(const u of L){stun(u,.7);hit(c,u,.5)}ring(c.tg.x,c.tg.y,1.1);say(c.tg,'비 온다며!')}}],
  ['긴급 특보','한방','오보가 4번 꽉 차면 그 새에게 바로 4배 벼락',{on(c){const m=mt(c);if(c.hits.length<=2&&m.ob>=4&&c.tg.hp>0){m.ob=0;hit(c,c.tg,3);say(c.tg,'긴급 특보!');if(msV())artFx('bolt',{x:c.tg.x,y:BH-c.tg.y,z:.3,big:1})}}}]]],
storm:[[['일 떠넘기기','연쇄','하품한 새가 옆 새와 일을 나눠, 둘의 체력이 똑같아져요(튼튼한 새 손해)',{on(c){const u=live(c.p).find(q=>q.slow>2.7&&!boss(q)&&once(q,'sk9',5));if(!u)return;const o=top(near(c,2.2,u).filter(q=>!boss(q)),q=>Math.abs(q.hp-u.hp));if(!o)return;const v=(u.hp+o.hp)/2;for(const q of[u,o]){if(q.hp>v)hurt(c,q,q.hp-v);else q.hp=Math.min(mh(q),v)}beam(u,o,0xc4b5fd);say(o,'이것 좀 해 줘')}}],
  ['지각비','돈','새가 하품할 때마다 지각비 2G를 걷어요',{on(c){gold(c,2)}}],
  ['하품은 옮는다','연쇄','하품이 둘레 3마리에게 옮아 느려지고 25% 더 아파요',{on(c){const u=live(c.p).find(q=>q.slow>2.7);if(u)for(const o of near(c,1.8,u).slice(0,3)){slow(o,2.5);mark(o,.25,3)}}}]],
 [['컵라면 엎기','함정','야근 5초마다 앞선 새 발밑에 컵라면을 엎어 바닥이 뜨거워져요',{tick(c){const m=mt(c);if(m.ws==null){m.cup=0;return}const n=Math.floor((S.t-m.ws)/5);if(n>(m.cup||0)){m.cup=n;const u=front(c);if(u){zone(c,u,'fire',4,1,1.6);say(u,'앗 뜨거!')}}}}],
  ['분노의 키보드','한방','야근 중엔 4발마다 가장 앞선 새를 3배로 내리쳐요',{on(c){if(cnt(c,'kb4',4)){const u=front(c);if(u){hit(c,u,3);if(msV())artFx('bolt',{x:u.x,y:BH-u.y,z:.3,big:1})}}}}],
  ['새벽 출근','모으기','웨이브가 시작되면 처음부터 야근 최고 단계로 일해요',{tick(c){const m=mt(c);if(m.ws===S.t&&S.t-(c.st.wT||0)<20){m.ws=S.t-20;A()}}}]]],
tesla:[[['고압선','조종','번개 줄에 걸린 새는 감전돼 0.6초 멈춰요(4초에 1번)',{on(c,L){for(const u of L)if(once(u,'hv',4))stun(u,.6)}}],
  ['불꽃 튀는 전선','연쇄','번개 줄에 닿은 새에게서 둘레 2마리로 불꽃이 튀어요',{on(c,L){if(L[0]&&every(c,'fk',.8))for(const o of near(c,1.8,L[0]).slice(0,2)){hit(c,o,3);beam(L[0],o,0xfef08a)}}}],
  ['번개 우리','짝꿍','코일 3개가 서로 이어지면 한가운데에 계속 벼락이 쳐요',{tick(c){const L=round(c,4.1).filter(t=>t.bp.id==='tesla');if(L.length<2||!every(c,'cg',1.6))return;const Q=L.slice(0,2).map(t=>xy(c,t)).concat(tw(c)),q={x:Q.reduce((n,o)=>n+o.x,0)/3,y:Q.reduce((n,o)=>n+o.y,0)/3};if(near(c,1.7,q).length)bolt(c,q,1.7,3)}}]],
 [['번개 충전','짝꿍','방전한 뒤 4초 동안 옆 타워가 때린 새에게서도 둘레 2마리로 번개가 튀어요',{on(c){mt(c).em=S.t+4},tick(c){if(!(mt(c).em>S.t))return;const T=adjT(c);for(const u of near(c,4)){const l=u.m2&&u.m2.lh;if(l&&T.includes(l.t)&&S.t-l.s<.3&&once(u,'el',1))for(const o of near(c,1.7,u).filter(q=>q!==u).slice(0,2)){hit(c,o,2.2);beam(u,o,0xfef08a)}}}}],
  ['잔류 전기','함정','방전하면 가까운 길 3곳에 찌릿한 바닥이 남아요',{on(c){spots(c,3).forEach(q=>zone(c,q,'zap',3.5,.9,1.6))}}],
  ['블랙아웃','한방','세 번째 방전은 판 위 모든 새의 체력 5%를 깎고 멈춰요',{on(c){if(cnt(c,'bo3',3)){for(const u of live(c.p)){pct(c,u,.05);stun(u,.7)}say(at(c),'블랙아웃!')}}}]]],
breeze:[[['불난 집 부채질','짝꿍','불붙은 새가 바람을 맞으면 불이 뒤에 오는 새 3마리에게 번져요',{on(c,L){for(const u of L)if(u.bn>0&&once(u,'fan',5)){near(c,2.2,u).filter(o=>o.y<u.y+.1&&!(o.bn>0)).slice(0,3).forEach(o=>{burn(c,o);hit(c,o,.4);beam(u,o,0xfb923c)});say(u,'화르륵')}}}],
  ['아아아아~','조종','바람을 2초 쐬면 선풍기에 대고 노래하느라 1초 멈춰요',{on(c,L){for(const u of L){const m=mu(u);m.aa=(m.aa||0)+1;if(m.aa>=9){m.aa=0;stun(u,1);say(u,'아아아~')}}}}],
  ['회전 3단','모으기','한 바퀴 돌 때마다 사거리 안 새를 모두 한 칸 밀어내요',{tick(c){if(rng(c).length&&every(c,'r3',6)){for(const u of rng(c)){kb(u,1);hit(c,u,1.2)}ring(c.cx,c.cy,trng(c.t),'fring')}}}]],
 [['벽 무너짐','연쇄','쿵 부딪힌 벽이 무너져 둘레 새도 깔려요',{on(c,L){if(L[0])boom(c,L[0],1.4,1.8,L[0])}}],
  ['쏟아진 별','함정','벽쿵 때 머리에서 별 3개가 쏟아져 길에 남아요. 밟은 새는 아야!',{on(c,L){const u=L[0];if(!u)return;for(let i=0;i<3;i++){const a=i*2.1+.5;ent(c,{x:u.x+Math.cos(a)*.55,y:u.y+Math.sin(a)*.55,life:9,col:0xffd23f,size:.13,r:.4,gnd:!isA(u),touch:(o,e)=>{hit(c,o,2.2);stun(o,.3);say(o,'아야!');e.life=0}})}}}],
  ['핀볼','자리','둘레에 벽이 있으면 벽쿵한 새가 벽 사이를 튕기며 부딪힌 새까지 쳐요',{on(c,L){const u=L[0],W=round(c,3.2).filter(isW).slice(0,4);if(!u||!W.length)return;let a={x:u.x,y:u.y};W.forEach((t,i)=>{const q=xy(c,t),z=a;a=q;late(c,.12*(i+1),()=>{beam(z,q,0x5eead4);hit(c,u,1.4);for(const o of near(c,.8,q))hit(c,o,1.4);say(at(c),'띠용!')})})}}]]],
wind:[[['비눗물 폭탄','연쇄','합체 방울이 터지며 아래 땅 새들에게 비눗물이 쏟아져요',{on(c){for(const u of near(c,1.7,c.tg))if(!(u.fl>0)){hit(c,u,.9);slow(u,2)}}}],
  ['오래 가는 방울','조종','합체한 새들은 1초 더 둥둥 떠 있어요',{on(c,L){for(const u of L)if(u.fl>0&&once(u,'lf',5)){u.fl+=1;A()}}}],
  ['방울 잔치','모으기','3번 합체하면 가까운 땅 새 4마리도 방울에 태워요',{on(c){if(cnt(c,'bp4',3))rng(c).filter(u=>!isA(u)&&!(u.fl>0)&&!boss(u)&&!im(u,'kb')).slice(0,4).forEach(u=>{u.fl=1.2;u.fsrc='wind';A();say(u,'둥실~')})}}]],
 [['쿵 내려놓기','한방','내려놓을 때 쿵! 체력 7%를 잃어요',{on(c){for(const u of live(c.p))if(u.kbt>6.7&&u.m2&&u.m2.fw===0&&once(u,'dr',3))pct(c,u,.07)}}],
  ['엉뚱한 주소','조종','맨 뒤에 있는 새 옆에 잘못 내려놓아요',{on(c){const z=top(live(c.p),q=>-prg(q));for(const u of live(c.p))if(z&&u!==z&&u.kbt>6.7&&u.m2&&u.m2.fw===0&&once(u,'wa',6)){move(u,z.x,z.y);say(u,'여기 어디?')}}}],
  ['배달 사고','연쇄','내려놓은 자리의 새들과 부딪혀 다 같이 넘어져요',{on(c){const u=live(c.p).find(q=>q.kbt>6.7&&q.m2&&q.m2.fw===0);if(u&&every(c,'cr',1))for(const o of near(c,1.4,u).slice(0,5)){hit(c,o,1.5);stun(o,.7)}}}]]],
twister:[[['바사삭','연쇄','모인 새가 많을수록 다 같이 더 크게 바사삭',{on(c){const L=near(c,1.3,c.tg).slice(0,6);for(const u of L.concat(c.tg))hit(c,u,.18*L.length)}}],
  ['기름 범벅','짝꿍','모인 새들은 6초 동안 기름 범벅! 불이 닿으면 화르륵 체력 10%',{on(c){for(const u of near(c,1.3,c.tg))mu(u).grs=S.t+6;if(cnt(c,'grc',3))burn(c,c.tg)},tick(c){for(const u of live(c.p))if(u.m2&&u.m2.grs>S.t&&u.bn>0){u.m2.grs=0;pct(c,u,.1);for(const o of near(c,.9,u))hit(c,o,.4);ring(u.x,u.y,.9,'fring')}}}],
  ['감자 통째로','한방','4번째로 모을 땐 모인 하늘 새가 모두 땅으로 뚝!',{on(c){if(cnt(c,'pt5',4))for(const u of near(c,1.6,c.tg).concat(c.tg))if(isA(u)&&!boss(u)){u.gr=2;A();hit(c,u,.6)}}}]],
 [['케첩 튀기','연쇄','둘레 하늘 새 2마리에게도 케첩이 튀어요',{on(c){for(const u of near(c,1.8,c.tg).filter(isA).slice(0,2)){mark(u,.35,5);beam(c.tg,u,0xef4444)}}}],
  ['케첩 찍먹','조종','케첩 묻은 새를 감자로 콕 찍어 사거리 맨 위로 끌고 가요',{hit(c){for(const u of c.hits)if(u.hp>0&&u.msm>S.t&&isA(u)&&!boss(u)&&once(u,'dpk',8)){const y=c.cy-trng(c.t)*.85;if(u.y>y){move(u,u.x,y);hit(c,u,.5);say(u,'콕!')}}}}],
  ['케첩 리필','모으기','케첩 묻은 새가 쓰러지면 가장 튼튼한 새에게 다시 짜요',{die(c,D){if(D.u.msm>S.t){const u=top(live(c.p).filter(isA),q=>q.hp);if(u){mark(u,.35,5);hit(c,u,.8);say(u,'찍!')}}}}]]],
tornado:[[['길 잃은 새','조종','사거리 끝에서 맞은 새는 길을 잃고 1초 뒤로 걸어요',{on(c){for(const u of c.hits)if(u.hp>0&&H(u.x-c.cx,u.y-c.cy)>trng(c.t)*.6&&once(u,'ls',5)){cnf(u,1);say(u,'여기 어디?')}}}],
  ['향수병','함정','맞은 새가 사거리를 벗어나면 집 생각에 체력 7%를 잃어요',{on(c){for(const u of c.hits)mu(u).hs=c.t},tick(c){for(const u of live(c.p))if(u.m2&&u.m2.hs===c.t&&H(u.x-c.cx,u.y-c.cy)>trng(c.t)+.2){u.m2.hs=null;pct(c,u,.07);say(u,'집에 갈래…')}}}],
  ['세계 일주','함정','웨이브마다 길 끝에 작은 소용돌이를 남겨요(3마리까지 5칸 뒤로)',{tick(c){if(!wave(c,'ww'))return;const Q=pathIn(c),q=Q[Q.length-1];if(!q)return;let n=0;ent(c,{x:q.x,y:q.y,life:60,col:0x9ae6e6,size:.2,r:.55,touch:(u,e)=>{if(boss(u))return;kb(u,5,true);say(u,'다시 처음부터?');if(++n>=3)e.life=0}})}}]],
 [['깨진 그릇','함정','쏟은 자리에 깨진 그릇 3개가 남아 밟으면 아파요',{on(c,L){const q=L[0];if(q)for(let i=0;i<3;i++)mine(c,{x:q.x+(i-1)*.4,y:q.y+.5},1.2,{col:0xe2e8f0,size:.12,life:12})}}],
  ['한 상자 이사','연쇄','옮긴 새들은 한 상자! 6초 동안 하나가 맞으면 나머지도 30% 아파요',{on(c,L){const g=L.slice(0,6);if(g.length>1)g.forEach((u,i)=>{mu(u).lk={g,u:S.t+6,k:.3};A();if(i)beam(g[i-1],u,0xd6a56a)})}}],
  ['온 가족 이사','한방','세 번째 이사 땐 사거리 안 새가 모두 이사 가요',{on(c){if(!cnt(c,'mv3',3))return;const L=rng(c).filter(u=>!boss(u)).sort((a,b)=>prg(a)-prg(b)),a=L[0];if(a)for(const u of L.slice(1,12)){move(u,a.x,a.y);hit(c,u,.8)}}}]]],
flu:[[['슈퍼 전파자','연쇄','독이 3번 쌓인 새는 둘레 모두에게 한꺼번에 옮겨요',{on(c){const u=rng(c).find(q=>q.pst>=3&&q.ps>0);if(u){for(const o of near(c,1.6,u).slice(0,6))pois(c,o);say(u,'에에취!')}}}],
  ['옆집도 감염','짝꿍','옆에 붙은 타워가 때린 새도 독감에 걸려요',{tick(c){const T=adjT(c);if(T.length)for(const u of live(c.p)){const l=u.m2&&u.m2.lh;if(l&&T.includes(l.t)&&S.t-l.s<.3&&once(u,'nb',2)){pois(c,u);say(u,'콜록')}}}}],
  ['대유행','모으기','사거리 안 5마리가 독에 걸리면 모두 체력 6%를 잃어요',{tick(c){const L=rng(c).filter(u=>u.ps>0);if(L.length>=5&&every(c,'pd',7)){for(const u of L)pct(c,u,.06);ring(c.cx,c.cy,trng(c.t));say(at(c),'대유행!')}}}]],
 [['좀비 떼','연쇄','좀비가 두 마리씩 나와요',{on(c,L,D){const pv=D.u.pv||8;late(c,.7,()=>roll(c,{from:D,col:0x5fae2a,size:.2,sp:1.7,life:5,f:u=>{hit(c,u,2);if(!im(u,'poison'))addPois(u,pv,'flu')}}))}}],
  ['으악 좀비다','조종','좀비와 마주친 새는 놀라서 1.5초 뒤로 도망가요',{on(c){wrap(c,u=>{cnf(u,1.5);say(u,'으악!')})}}],
  ['좀비 대장','한방','세 번째 좀비는 대장! 닿는 새마다 체력 15%',{on(c,L,D){if(cnt(c,'zk',3))roll(c,{from:D,col:0x3f8a1d,size:.42,r:.8,sp:1.2,life:7,f:u=>pct(c,u,.15)})}}]]],
flytrap:[[['꺼억 트림','조종','삼키고 1초 뒤 트림! 둘레 새가 냄새에 뒷걸음쳐요',{on(c){late(c,1,()=>{for(const u of near(c,trng(c.t)))if(!isA(u))cnf(u,1);ring(c.cx,c.cy,trng(c.t));say(at(c),'꺼억~')})}}],
  ['먹성 폭발','모으기','삼킬 때마다 입이 커져 더 튼튼한 새도 삼켜요(최대 35%)',{on(c){const m=mt(c);m.bm=Math.min(13,(m.bm||0)+1)},hit(c){const n=mt(c).bm||0;for(const u of c.hits)if(n&&u.hp>0&&!boss(u)&&u.hp<mh(u)*(.22+.01*n)){hurt(c,u,u.hp+1+(u.sh||0));say(u,'꿀꺽');break}}}],
  ['보스도 냠','한방','보스나 큰 새는 10초마다 한입 크게 뜯어 먹어요',{hit(c){const u=tough(c);if(u&&(boss(u)||mh(u)>=1500)&&(mt(c).bb==null||S.t-mt(c).bb>=10)&&(mt(c).bb=S.t)){hurt(c,u,boss(u)?mh(u)*.03+c.D*2:mh(u)*.18);say(u,'와구!')}}}]],
 [['혀 채찍','연쇄','혀가 세 번 자랄 때마다 앞선 땅 새 4마리를 훑어 때려요',{on(c){if(cnt(c,'wh',3))rng(c).sort((a,b)=>prg(b)-prg(a)).slice(0,4).forEach(u=>{hit(c,u,1.6);beam(tw(c),u,0xf472b6)})}}],
  ['끈적한 혀','조종','멀리서 맞은 새를 혀로 감아 두 칸 뒤로 던져요',{hit(c){const u=c.tg;if(u.hp>0&&H(u.x-c.cx,u.y-c.cy)>1.7&&once(u,'tg2',6)){kb(u,2);say(u,'으에엑')}}}],
  ['두 갈래 혀','모으기','혀가 5번 자라면 그때부터 늘 두 마리를 때려요',{hit(c){if((mt(c).tn||0)<5)return;const u=top(rng(c).filter(q=>q!==c.tg),prg);if(u){hit(c,u,.85);beam(tw(c),u,0xf472b6)}}}]]],
acid:[[['스며든 초장','한방','4초 동안 아무도 큰 한 방을 안 먹이면 초장이 스며들어 체력 11%',{on(c){for(const u of c.hits){const m=u.m2;if(u.hp>0&&m&&m.dip>S.t+3.9)late(c,3.8,()=>{if(u.hp>0&&m.dip>0){m.dip=0;pct(c,u,.11);say(u,'새콤해…')}})}}}],
  ['초장 돌려 먹기','연쇄','둘레 새 3마리에게도 초장이 묻어요',{on(c){for(const u of near(c,2,c.tg).filter(q=>!c.hits.includes(q)).slice(0,3)){mu(u).dip=S.t+4;hit(c,u,.4)}}}],
  ['초장 한 통','모으기','10번 찍으면 통째로! 사거리 안 모두 초장 범벅',{on(c){if(cnt(c,'dt',8)){for(const u of rng(c)){hit(c,u,1.2);mu(u).dip=S.t+4}ring(c.cx,c.cy,trng(c.t));say(at(c),'한 통 다!')}}}]],
 [['끈적한 초장','조종','부은 순간 둘레 새 발이 달라붙어 멈추고 느려져요',{on(c){for(const u of near(c,1.5,c.tg).concat(c.tg)){stun(u,.6);slow(u,2.5)}}}],
  ['넘친 초장','함정','1.5초 뒤 초장이 넘쳐 새가 가는 앞길에도 늪이 생겨요',{on(c){const u=c.tg;late(c,1.5,()=>{const n=u.path&&u.path[Math.min(u.path.length-1,(u.pi||0)+2)];zone(c,n&&u.hp>0?{x:cellX(n.x,n.y),y:cellY(n.y)}:{x:u.x,y:u.y},'poison',4,1.1,1)})}}],
  ['초장 온천','연쇄','늪 위에서 새가 쓰러지면 그 자리에 늪이 또 생겨요',{die(c,D){if(!D.hs&&inZ(c,D,'acid')&&every(c,'on',.8)){D.hs=1;zone(c,D,'poison',4,1.2,1);for(const u of near(c,1.2,D))hit(c,u,.8)}}}]]],
skunk:[[['코가 뻥','한방','냄새 길을 밟은 새는 보호막이 녹아요. 보호막이 없으면 체력 4%(5초에 1번)',{on(c){for(const u of live(c.p))if(!isA(u)&&inZ(c,u,'skunk')&&once(u,'nose',5)){if(u.sh>0||u.us>0){u.sh=0;u.us=0;A();say(u,'보호막이!')}else pct(c,u,.04)}}}],
  ['파리 떼','연쇄','냄새 밴 새에게 파리가 꼬여 둘레 새들까지 3초 동안 괴롭혀요',{on(c){const u=live(c.p).find(q=>q.m2&&q.m2.trl>S.t&&once(q,'fly',6));if(u){say(u,'윙윙~');for(let i=1;i<6;i++)late(c,i*.6,()=>{if(u.hp>0)for(const o of near(c,1.1,u).concat(u).slice(0,5))hit(c,o,.55)})}}}],
  ['동네 소문','연쇄','냄새 밴 새 곁의 새들에게도 냄새가 옮아 길을 남겨요',{on(c){const u=live(c.p).find(q=>q.m2&&q.m2.trl>S.t);if(u)for(const o of near(c,1.3,u).slice(0,2))if(once(o,'rm',7)){mu(o).trl=S.t+2.5;pois(c,o)}}}]],
 [['우당탕','연쇄','부딪힌 자리 둘레 새들까지 같이 아야!',{on(c,L){if(L[0])boom(c,L[0],1.2,1.2,L[0])}}],
  ['정신 못 차림','조종','부딪힌 새들은 1초 더 헷갈려서 뒤로 걸어요',{on(c,L){for(const u of L)if(once(u,'dzz',4))cnf(u,1.2)}}],
  ['대소동','모으기','8번 부딪히면 대소동! 사거리 안 모두 1.5초 뒤로',{on(c){if(cnt(c,'bz',8)){for(const u of rng(c)){cnf(u,1.5);hit(c,u,1.5)}say(at(c),'난리 났네!')}}}]]],
steam:[[['뚜껑 발사','조준','폭발 때 뚜껑이 날아가 사거리 밖 가장 튼튼한 새 머리에 쾅!',{on(c){const u=top(live(c.p),q=>q.hp);if(u){beam(tw(c),u,0xe2e8f0);late(c,.35,()=>{hit(c,u,4);stun(u,.5);ring(u.x,u.y,.7);say(u,'땡그랑!')})}}}],
  ['눌어붙은 누룽지','함정','폭발하면 가까운 길 3곳이 4초 동안 뜨거워져요',{on(c){spots(c,3).forEach(q=>zone(c,q,'fire',4,.95,1.1))}}],
  ['두 번 끓이기','한방','두 번째 폭발마다 0.7초 뒤 한 번 더 터져요',{on(c){if(cnt(c,'tw2',2))late(c,.7,()=>{for(const u of rng(c))hit(c,u,2);ring(c.cx,c.cy,trng(c.t),'fring');msSfx('ms_blast')})}}]],
 [['냉탕 풍덩','조종','바닥이 두 번 바뀔 때마다 맞은 새들이 0.8초 얼어붙어요',{on(c){if(cnt(c,'cb',2))for(const u of c.hits)if(u.hp>0)frz(c,u,.8)}}],
  ['온탕 풍덩','연쇄','바닥이 두 번 바뀔 때마다 맞은 새와 둘레 새에게 불이 붙어요',{on(c){if(cnt(c,'hb3',2))for(const u of near(c,1.8,c.tg).concat(c.tg)){burn(c,u);hit(c,u,.4)}}}],
  ['때 밀기','한방','얼거나 느린 새에게 불까지 붙어 있으면 체력 10%',{hit(c){for(const u of c.hits)if(u.hp>0&&frozen(u)&&u.bn>0&&once(u,'sc',5)){pct(c,u,.1);say(u,'시원하다!')}}}]]],
plasma:[[['팝콘','연쇄','문이 열려 있는 동안 팝콘이 멀리 있는 새에게도 튀어요',{tick(c){if(mt(c).op>S.t&&every(c,'pc',.5)){const u=top(near(c,5),q=>H(q.x-c.cx,q.y-c.cy));if(u){hit(c,u,.8);beam(tw(c),u,0xfef3c7);say(u,'톡!')}}}}],
  ['찬밥 데우기','짝꿍','문이 열린 동안 옆 타워가 따뜻해져 40% 빨리 쏴요',{tick(c){if(mt(c).op>S.t)for(const t of adjT(c))lend(t,.4)}}],
  ['달걀 폭발','한방','문이 닫히는 순간 안에 넣은 달걀이 펑! 2.6칸 큰 폭발',{on(c){late(c,2.9,()=>{boom(c,tw(c),2.6,3.2);msSfx('ms_boom');say(at(c),'펑!')})}}]],
 [['녹은 물 튀기','연쇄','녹은 얼음물이 튀어 둘레 새에게 1.2배 피해',{on(c,L){if(L[0])boom(c,L[0],1.4,1.2,L[0])}}],
  ['속은 아직 꽁꽁','조종','해동 1초 뒤 속이 덜 녹아 다시 0.9초 얼어요',{on(c,L){for(const u of L.slice(0,3))if(once(u,'rf',4))late(c,1,()=>{if(u.hp>0){frz(c,u,.9);say(u,'덜 녹았네')}})}}],
  ['완벽 해동','모으기','해동 3번째 새는 속까지 익어 체력 15%를 잃어요',{on(c,L){if(L[0]&&cnt(c,'pd5',3)){pct(c,L[0],.15);say(L[0],'잘 익었다!')}}}]]],
firestorm:[[['눈덩이 불덩이','모으기','불회오리가 새를 태울 때마다 점점 커져 길을 가득 채워요',{on(c){let n=0;wrap(c,(u,e)=>{n=Math.min(8,n+1);e.r=.6+n*.09;hit(c,u,.5*n);if(e.m)e.m.scale.setScalar(1+n*.16)})}}],
  ['모닥불','함정','산책을 떠날 때 가까운 길 2곳에 모닥불을 7초 피워요',{on(c){spots(c,2).forEach(q=>zone(c,q,'fire',7,.85,1.2))}}],
  ['불꽃 행진','한방','두 번째 산책마다 불회오리 세 개가 줄지어 걸어요',{on(c){if(cnt(c,'pr',2))for(let i=1;i<3;i++)late(c,i*.5,()=>roll(c,{from:tw(c),col:0xffb020,size:.24,sp:2.2,life:5,f:u=>hit(c,u,2.2)}))}}]],
 [['번지는 불','연쇄','불똥 맞은 새가 이미 불타고 있으면 둘레로 확 번져요',{on(c,L){for(const u of L)if(u.bn>0&&once(u,'spr',1.5)){for(const o of near(c,1.2,u).slice(0,4)){burn(c,o);hit(c,o,.9)}ring(u.x,u.y,1.1)}else burn(c,u)}}],
  ['불씨 배달','짝꿍','2칸 안 불 타워가 때리던 새가 쓰러지면 그 자리에서 불씨가 터져요',{die(c,D){const l=D.u.m2&&D.u.m2.lh;if(!l||D.fdl||!E(c,'fire').includes(l.t))return;D.fdl=1;for(const o of near(c,1.3,D).slice(0,5)){hit(c,o,1.1);burn(c,o)}ring(D.x,D.y,1.2,'fring')}}],
  ['합동 불쇼','모으기','8발마다 불 타워 수만큼 앞선 새들에게 불기둥이 솟아요',{on(c){if(cnt(c,'fj',4)){const n=Math.min(5,E(c,'fire').length+1);rng(c).sort((a,b)=>prg(b)-prg(a)).slice(0,n).forEach((u,i)=>late(c,i*.12,()=>boom(c,{x:u.x,y:u.y},.9,3)))}}}]]],
pyre:[[['우유 장사','돈','맵기 3단계부터 맞은 새에게 우유를 2G에 팔아요(새마다 1번)',{hit(c){if(mt(c).hv>=3)for(const u of c.hits)if(u.hp>0&&once(u,'mlk',1e9)){gold(c,2,u)}}}],
  ['맛집 옆집','짝꿍','맵기 4단계부터 손님이 넘쳐 옆 타워도 20% 빨라져요',{tick(c){if(mt(c).hv>=4&&rng(c).length)for(const t of adjT(c))lend(t,.2)}}],
  ['지옥맛','한방','맵기 5단계에서 6번 맞히면 냄비 엎기! 다시 순한맛부터',{hit(c){const m=mt(c);if(m.hv>=5&&cnt(c,'hl',6)){m.hv=0;m.hk=0;for(const u of rng(c)){hit(c,u,3.5);burn(c,u)}ring(c.cx,c.cy,trng(c.t),'fring');say(at(c),'지옥맛!');msSfx('ms_boom')}}}]],
 [['혀 깨물기','한방','얼얼해서 혀를 깨물어 체력 7%를 잃어요',{on(c){for(const u of c.hits)if(u.cnf>.9&&once(u,'bt7',5))pct(c,u,.07)}}],
  ['국물 튀기','연쇄','얼얼한 새 둘레 2마리에게 불과 독이 함께 튀어요',{on(c){const u=c.hits.find(q=>q.cnf>0);if(u)for(const o of near(c,1.8,u).slice(0,2)){burn(c,o);pois(c,o)}}}],
  ['마라 중독','모으기','얼얼했던 새가 쓰러지면 둘레 새들도 얼얼해져요',{die(c,D){if(D.u.m2&&D.u.m2.nm&&!D.ma){D.ma=1;for(const u of near(c,1.6,D)){cnf(u,1);hit(c,u,.8)}}}}]]],
aurora:[[['2인용 장판','함정','장판을 두 장 깔아요. 앞길에 하나 더!',{tick(c){const Q=pathIn(c);if(Q.length&&rng(c).length&&every(c,'z2',3)){const q=Q[Math.floor(Q.length*.8)];zone(c,q,mt(c).ph?'zap':'ice',3,.95,.5)}}}],
  ['뜨끈해서 못 일어나','조종','장판에 두 번 걸린 새는 드러누워 1.6초 쉬어요',{on(c){for(const u of rng(c))if(u.m2&&u.m2.pa>S.t+4.7){u.m2.pl=(u.m2.pl||0)+1;if(u.m2.pl>=2){u.m2.pl=0;stun(u,1.6);say(u,'5분만 더…')}}}}],
  ['합선 장판','한방','얼음과 감전이 바뀌는 순간 장판 둘레가 펑!',{tick(c){const m=mt(c);if(m.pz!=null&&m.pz!==m.ph){const Q=path(c.st,c.p),q=Q.length&&Q.reduce((a,b)=>H(a.x-c.cx,a.y-c.cy)<=H(b.x-c.cx,b.y-c.cy)?a:b);if(q&&near(c,1.3,q).length)boom(c,q,1.3,1.3)}m.pz=m.ph}}]],
 [['얼음 거울','조준','튄 전기가 거울처럼 되돌아와, 튄 수만큼 맞은 새가 또 맞아요',{on(c,L){for(const u of L.slice(0,4))beam(u,c.tg,0xa5f3fc);if(c.tg.hp>0)hit(c,c.tg,.45*L.length)}}],
  ['전하 모으기','모으기','5번 튈 때마다 가장 튼튼한 새에게 3.5배로 몰아 쳐요',{on(c){if(cnt(c,'qe',5)){const u=tough(c);if(u){hit(c,u,3.5);beam(tw(c),u,0xa5f3fc);say(u,'찌릿!')}}}}],
  ['북극 번개','연쇄','튄 전기가 거기서 새 2마리에게 한 번 더 튀어요',{on(c,L){const a=L[L.length-1];if(a)for(const u of near(c,2.4,a).filter(q=>!L.includes(q)&&!c.hits.includes(q)).slice(0,2)){hit(c,u,.6);beam(a,u,0xa5f3fc)}}}]]],
whiteout:[[['얼음 부스러기','함정','자리를 바꾼 두 곳에 얼음이 흩어져 바닥이 얼어요',{on(c){const L=rng(c).sort((a,b)=>prg(b)-prg(a));if(L.length>1){zone(c,L[0],'ice',4,1,1);zone(c,L[L.length-1],'ice',4,1,1)}}}],
  ['거꾸로 갈기','조종','둘째로 앞선 새도 어지러워 두 칸 물러나요',{on(c){const u=rng(c).sort((a,b)=>prg(b)-prg(a))[0];if(u){kb(u,2,true);say(u,'어질…')}}}],
  ['믹서 폭주','한방','세 번째 섞기엔 새들을 한자리에 모아 왕창 갈아요',{on(c){if(!cnt(c,'mx3',3))return;const L=rng(c).filter(u=>!boss(u)).sort((a,b)=>prg(a)-prg(b)),a=L[0];for(const u of L.slice(1,9))move(u,a.x,a.y);for(const u of L.slice(0,9))hit(c,u,4);say(at(c),'위이이잉!')}}]],
 [['체리 토핑','한방','눈사태 1초 뒤 커다란 체리 3개가 튼튼한 새 머리에 퐁퐁퐁!',{on(c){late(c,1,()=>{rng(c).sort((a,b)=>b.hp-a.hp).slice(0,3).forEach((u,i)=>late(c,i*.2,()=>{if(u.hp>0){hit(c,u,7);stun(u,.6);ring(u.x,u.y,.6,'fring');say(u,'퐁!')}}))})}}],
  ['팥빙수 장사','돈','눈사태를 맞은 새 한 마리마다 3G(최대 30G)',{on(c,L){gold(c,Math.min(30,3*(L.length+1)))}}],
  ['곱빼기요','한방','눈사태가 2초 뒤 한 번 더 쏟아져요',{on(c){late(c,2,()=>{for(const u of rng(c)){frz(c,u,.8);hit(c,u,4)}ring(c.cx,c.cy,trng(c.t),'fring')})}}]]],
frostbane:[[['옆자리도 상함','연쇄','도장 찍힌 새가 먼저 쓰러지면 둘레 2마리가 바로 상해요',{die(c,D){if(D.u.m2&&D.u.m2.xp>S.t+4&&!D.sp){D.sp=1;near(c,1.7,D).slice(0,2).forEach(u=>{pct(c,u,.12);say(u,'윽 상했다')})}}}],
  ['1+1 행사','짝꿍','도장 찍힌 새 곁에 같은 종류 새가 있으면 그 새도 덤으로 도장이 찍혀요',{on(c){const u=c.hits.find(q=>q.hp>0&&q.m2&&q.m2.xp>S.t+8.8);if(!u)return;const o=near(c,3,u).find(q=>q.bp.id===u.bp.id&&once(q,'xp',9));if(o){beam(u,o,0xc084fc);say(o,'1+1');late(c,5,()=>pct(c,o,Math.min(.16,.16*o.hp/mh(o))))}}}],
  ['재고 정리','모으기','도장 10개마다 도장 찍힌 새가 모두 그 자리에서 상해요',{on(c){if(cnt(c,'inv',10)){for(const u of live(c.p))if(u.m2&&u.m2.xp>S.t)pct(c,u,.12);say(at(c),'재고 정리!')}}}]],
 [['드라이아이스','조종','웨이브 시작 10초 동안은 맞은 새가 0.6초 얼어요',{hit(c){if(S.t-Math.max(mt(c).wz||0,c.st.wT||0)<10)for(const u of c.hits)if(u.hp>0&&once(u,'di',3))frz(c,u,.6)}}],
  ['녹은 국물','함정','녹은 뒤에는 4발마다 끈적한 국물 웅덩이가 생겨요',{hit(c){if(S.t-Math.max(mt(c).wz||0,c.st.wT||0)>13&&cnt(c,'ml',4))zone(c,c.tg,'poison',4,1.1,1)}}],
  ['새 콘 주세요','모으기','새 8마리가 쓰러질 때마다 새 콘으로! 다시 꽁꽁 세져요',{die(c,D){if(inR(c,D)&&cnt(c,'nc',8)){mt(c).wz=S.t;A();say(at(c),'새 콘!')}}}]]],
tempest:[[['대피 훈련','한방','돌려보낸 새는 뛰느라 지쳐 체력 9%를 잃어요',{on(c){for(const u of near(c,trng(c.t)+3))if(u.kbt>6.7&&once(u,'dt9',9))pct(c,u,.09)}}],
  ['가짜 출구','함정','대피한 새 앞에 가짜 출구 표지판! 다음 새 3마리가 속아 되돌아가요',{on(c){if(!every(c,'fx',3))return;const Q=pathIn(c),q=Q[Math.max(0,Q.length-3)];if(!q)return;let n=0;ent(c,{x:q.x,y:q.y,life:8,geo:'box',col:0x22c55e,size:.16,r:.5,touch:(u,e)=>{cnf(u,1.6);say(u,'어? 저쪽인가');if(++n>=3)e.life=0}})}}],
  ['두 번째 대피','자리','출구에 다시 온 새를 한 번 더, 이번엔 4칸 돌려보내요',{tick(c){for(const u of near(c,trng(c.t)))if(goal(u,1.6)&&!boss(u)&&u.m2&&u.m2.ev&&!(u.kbt>6)&&once(u,'ev2',1e9)){kb(u,4,true);say(u,'또 대피!')}}}]],
 [['실시간 속보','조준','알림이 울릴 때마다 보스나 큰 새에게 번개 속보도 떨어뜨려요',{on(c){{const u=top(live(c.p).filter(q=>boss(q)||mh(q)>=2500),prg);if(u){bolt(c,{x:u.x,y:u.y},.7,3);say(u,'속보!')}}}}],
  ['재난 지원금','돈','덩치 큰 새가 쓰러지면 지원금 20G가 나와요',{die(c,D){if(mh(D.u)>=2500&&!D.aid){D.aid=1;gold(c,20,D)}}}],
  ['전국 동시 알림','짝꿍','큰 새가 나타나면 8초 동안 모든 타워가 30% 더 아프게',{tick(c){for(const u of live(c.p))if((boss(u)||mh(u)>=2500)&&once(u,'sr',1e9)){mark(u,.3,8);say(u,'삐-!')}}}]]],
venomvolt:[[['연장선','자리','옆에 붙은 타워 곁을 지나는 새도 찌릿해요',{hit(c){if(cnt(c,'ex',2))for(const t of adjT(c)){const q=xy(c,t),u=near(c,1.5,q)[0];if(u){hit(c,u,.7);beam(q,u,0xc084fc)}}}}],
  ['과전류','짝꿍','8발마다 붙은 타워 모두가 바로 한 번 더 쏴요',{on(c){if(cnt(c,'oc',8))for(const t of adjT(c))if(t.cd>0){t.cd=0;A()}}}],
  ['문어 다리','한방','4자리가 꽂히면 7발마다 사거리 안 모두에게 찌릿!',{on(c){if(adjT(c).length>=4&&cnt(c,'oct',7)){for(const u of rng(c)){hit(c,u,1.5);beam(tw(c),u,0xc084fc)}say(at(c),'문어발!')}}}]],
 [['벽 타고 찌릿','자리','누전이 가까운 벽을 타고 흘러 벽 곁의 새들도 찌릿해요',{on(c){for(const t of round(c,3).filter(isW).slice(0,5)){const q=xy(c,t);for(const u of near(c,1.2,q).slice(0,2)){hit(c,u,.9);beam(q,u,0xa3e635)}}}}],
  ['스파크','연쇄','누전된 자리가 터져 둘레 새에게 2배 피해',{on(c,L,D){boom(c,D,1.3,2)}}],
  ['전기세 폭탄','모으기','누전 5번마다 독 걸린 새가 모두 체력 7%를 잃어요',{on(c){if(cnt(c,'eb5',5)){for(const u of live(c.p))if(u.ps>0)pct(c,u,.07);say(at(c),'전기세 폭탄!')}}}]]],
miasma:[[['창문 활짝','모으기','독가스가 3번 고이면 창문을 열어 사거리 안에 한꺼번에 뿜어요',{on(c){if(cnt(c,'win',3)){for(const u of rng(c)){pois(c,u,2);hit(c,u,3)}ring(c.cx,c.cy,trng(c.t));say(at(c),'환기!')}}}],
  ['가스 불 조심','짝꿍','불붙은 새가 독가스에 들어가면 펑! 크게 터져요',{tick(c){for(const u of live(c.p))if(u.bn>0&&!isA(u)&&inZ(c,u,'miasma')&&once(u,'gx',3)){boom(c,{x:u.x,y:u.y},1.2,4);say(u,'펑!')}}}],
  ['밀폐된 방','자리','5칸 넘게 막히면 독가스가 길 2곳에 더 차올라요',{on(c){if(adj(c).length>=5)spots(c,2).forEach(q=>zone(c,q,'poison',6,1,1.6))}}]],
 [['코 막고 도망','조종','방귀 뀐 새 곁의 새들이 3초마다 한 칸 물러나요',{on(c,L){if(L.length&&every(c,'aw',3))for(const u of L.slice(0,5)){kb(u,1);say(u,'으악')}}}],
  ['자기 방귀에 취함','한방','방귀 뀐 새 자신도 1초마다 체력 2%를 잃어요',{tick(c){if(every(c,'sf',1))for(const u of live(c.p))if(u.m2&&u.m2.ft>S.t)pct(c,u,.02)}}],
  ['방귀 이어달리기','연쇄','방귀 뀐 새가 쓰러지면 옆 새 2마리가 이어받아요',{die(c,D){if(D.u.m2&&D.u.m2.ft>S.t&&!D.fr){D.fr=1;for(const u of near(c,1.9,D).slice(0,2)){mu(u).ft=S.t+5;hit(c,u,2);say(u,'어? 나야?')}}}}]]]};

/* ================= 가지마다 잔가지 3개 | 공용 마무리 2개 ================= */
const TR={
wall:'lend,last,rich|charge,spurt;edge,fresh,corner|nova,rope',
egg:'twin,small,lead|bounce,again;wallb,fast,only|gold,bomb',
air:'front,fresh,hurry|echo,rewind;pack,big,rest|burst,wave',
acorn:'solo,big,rest|kill,bomb;path,swarm,corner|pierce,rope',
snack:'front,air,rich|gold,combo;lend,swarm,lead|pull,ghost',
pylon:'edge,ctrl,cross|patch:zap,wave;wallb,fast,rear|charge,rewind',
cctv:'goalk,last,hurry|charge,spot;path,big,cross|pull,spurt',
net:'twin,swarm,rest|burst,over;solo,fast,only|exec,rewind',
ember:'mix,ctrl,cross|exec,combo;path,small,back|patch:fire,over',
lava:'pack,swarm,rest|echo,rope;goalk,big,lead|orbit,combo',
sun:'edge,fresh,rear|pierce,ghost;solo,lone,rest|charge,wave',
firework:'mix,swarm,chorus|burst,again;twin,air,rich|gold,spot',
ice:'front,last,lead|bounce,rope;wallb,dot,corner|patch:ice,over',
frost:'mix,dot,cross|pull,ghost;goalk,fresh,only|pop,bomb',
bliz:'edge,swarm,corner|patch:ice,combo;pack,fast,hurry|nova,spurt',
cryo:'path,lone,back|orbit,over;twin,dot,chorus|exec,spot',
static:'front,small,rear|bounce,wave;lend,swarm,alter|echo,rope',
thunder:'edge,big,lead|pop,ghost;solo,last,rear|burst,spurt',
storm:'goalk,ctrl,back|exec,rewind;mix,lone,alter|orbit,again',
tesla:'wallb,fast,chorus|bounce,rope;pack,ctrl,hurry|nova,bomb',
breeze:'edge,air,back|nova,rewind;front,small,corner|pull,combo',
wind:'lend,air,chorus|burst,over;solo,fresh,rear|pop,bomb',
twister:'front,swarm,alter|pierce,spot;path,big,cross|kill,again',
tornado:'edge,fast,back|orbit,wave;solo,fresh,rich|echo,ghost',
flu:'twin,ctrl,chorus|patch:poison,combo;pack,small,rear|burst,over',
flytrap:'goalk,lone,hurry|gold,again;wallb,big,rest|kill,spurt',
acid:'mix,dot,cross|pop,spot;path,fast,corner|patch:poison,rope',
skunk:'lend,last,lead|burst,ghost;front,ctrl,alter|nova,rewind',
steam:'pack,fresh,rest|blast,wave;goalk,ctrl,cross|charge,combo',
plasma:'solo,last,hurry|blast,spurt;wallb,lone,only|pierce,spot',
firestorm:'path,last,back|blast,ghost;twin,dot,chorus|kill,again',
pyre:'goalk,big,rich|blast,spurt;mix,dot,alter|pop,combo',
aurora:'path,small,lead|blast,rope;lend,air,alter|bounce,over',
whiteout:'pack,fast,rear|pull,rewind;front,dot,hurry|kill,wave',
frostbane:'solo,small,only|exec,bomb;twin,last,rest|echo,spurt',
tempest:'goalk,air,lead|pop,rewind;lend,ctrl,cross|pierce,spot',
venomvolt:'pack,lone,only|bounce,again;mix,dot,alter|gold,over',
miasma:'wallb,small,corner|patch:poison,bomb;twin,fresh,back|orbit,ghost'};

/* ---------- 나무 만들기: MS_D[id].tr=[{s:굵은가지,r:[진화2,잔가지3,마무리3]},…] ---------- */
const cntd=(key,f)=>{const o={};for(const k in f)if(typeof f[k]==='function')o[k]=k==='on'&&f[k].length<2&&!/evo/.test(key)?f[k]:function(){const a=MS3.a;f[k].apply(this,arguments);if(MS3.a>a)MS2.n[key]=(MS2.n[key]||0)+1};return o};
for(const k in MS2.G){const g=MS2.G[k];if(['corner','back','alter','rest','hurry','rich','only','chorus','rear','lead','cross','rewind','bomb','ghost','again','over','rope','spot','wave','spurt','combo'].includes(k))g[3]=cntd(k,g[3])}
for(const id in TR){const D=MS_D[id];if(!D)continue;D.tr=TR[id].split(';').map((r,s)=>{const[b,f]=r.split('|').map(q=>q.split(',').map(k=>X.one(k,id))),ev=EV[id][s].map((e,j)=>({n:e[0],p:'e',id,g:e[1],d:e[2],v:{},fin:j===2,key:`evo:${id}:${s}:${j}`,h:cntd(`evo:${id}:${s}:${j}`,e[3])}));return{s:D.f[0][s],r:[ev.slice(0,2),b,[ev[2],...f]]}})}

MS3.X=Object.assign({},X,{hurt,stun,frz,slow,cnf,mark,move,lend,zn,ent,roll,gold,kb,A,P,hit,pct,boom,late,zone,tw,front,tough,f1,pois,burn,inZ,wave,wrap,spots,bolt,hx,air,mine,turn,same,toNext,cntd});/* mastery4.js가 같이 씀 */
/* ---------- 고른 가지 읽기·저장 ---------- */
const br=MS3.br=id=>{const sv=msSV(),D=MS_D[id];sv.br=sv.br||{};const b=sv.br[id];if(Array.isArray(b)&&b.length===3)return b;const o=sv.pk[id]||[],K=[1,2,3].map(i=>D.f[i][o[i]|0].k);return[o[0]|0,...D.tr.map(t=>[0,Math.max(0,t.r[1].findIndex(q=>K.slice(0,2).includes(q.k))),Math.max(0,t.r[2].findIndex(q=>q.k===K[2]))])]};
MS3.pick=(id,row,s,j)=>{const b=br(id).map(q=>Array.isArray(q)?q.slice():q);b[0]=s;if(row>0)b[1+s][row-1]=j;SV.ms.br=SV.ms.br||{};SV.ms.br[id]=b;const o=(msSV().pk[id]||[0,0,0,0]).slice();o[0]=s;SV.ms.pk[id]=o;svSave()};
MS3.sel=(id,row)=>{const b=br(id);return row?b[1+b[0]][row-1]:b[0]};
msTraits=function(id){const D=MS_D[id];if(!D||!D.tr)return[];const L=msLv(id),b=br(id),t=D.tr[b[0]],o=[];if(L>=3)o.push(t.s);[6,9,12].forEach((lv,i)=>{if(L>=lv)o.push(t.r[i][b[1+b[0]][i]]||t.r[i][0])});return o};
})();

/* ================= 나무 화면: 아래에서 위로 자람. 고른 굵은 가지는 넓게, 다른 가지는 옆에 접힘(360px 폰에서도 글자가 읽히게) ================= */
(function(){if(!MS3.on)return;
const IC={자리:'home',짝꿍:'heart',조준:'target',모으기:'battery',함정:'warn',조종:'tornado',연쇄:'bolt',돈:'gold',위험:'skull',한방:'boom'},HT=404,Y=[292,222,152,84],TOP=26,LV=[3,6,9,12],LAST=4;
/* 특기 그림: 색=꼬리표, 그림=내용. 공용 효과는 어느 타워에서나 같은 그림(GI), 특기·진화·완성형은 IE[타워]='특기,진화1,진화2,완성형|둘째 가지' (한 가지 안에서 안 겹치게, smoke ms3) */
const GI={'골키퍼':'goal','꼼짝 마':'lock','퇴장 명령':'fail','뒤통수':'back','되감기':'left','섞어찌개':'paint','외톨이':'tower','호위 구슬':'orb','골고루 배급':'dice','메아리':'sound','선두 저지':'flag','대공 사격':'air','용돈 벌이':'gold','쌈짓돈 자랑':'money','협공':'swords','사거리 빌리기':'scope','떼 잡이':'swarm','모여라':'nest','과속 단속':'fast','분신술':'cards','길목 지킴이':'map','마무리 청소':'trash','장판 깔기':'warn','상태 터뜨리기':'sparkle','점점 커져요':'up','꿰뚫기':'send','마지막 방어선':'heartb','합동 사격':'megaphone','저 녀석이야!':'eye','거인 사냥':'boss','막판 스퍼트':'time','구석 자리':'home','충격파':'wave','모퉁이 사냥':'build','도미노 펑':'boom','벽 튕기기':'brick','쌍둥이':'plus','시한폭탄':'bomb','막타 신난다':'party','합창':'music','꼬리 자르기':'dino','첫인사':'bird','첫 파도 타기':'wave','일대일':'medal','한 우물':'target','콕콕콕 펑':'chick','낮잠의 힘':'moon','발목 줄':'hand','화났다!':'siren','문지기':'shield','통통 튕기기':'bubble','남은 힘 옮기기':'heart','기 모으기':'battery','쾅 폭발':'boom','상처 옮기기':'heartb'};
const IE={wall:'gold,clip,plus,crate|sound,megaphone,back,party',egg:'egg,shell,chick,crown|eye,fried,send,scope',air:'gift,gold,bomb,home|ch2,bird,rocket,sun',acorn:'acorn,crate,lock,cloudr|mine,link,rocket,ch1',snack:'drop,toilet,bomb,warn|popcorn,chili,heart,crate',pylon:'battery,plug,up,moon|bird,bolt,swarm,wave',cctv:'clip,link,fast,medal|eye,lock,warn,globe',net:'net,nest,link,air|shell,camera,book,trash',ember:'pot,time,drop,dead|fire,sparkle,gift,pot',lava:'ch3,wave,cloudr,boom|rock,boom,lock,dino',sun:'sun,sparkle,ch12,tornado|ch5,hard,zzz,sun',firework:'firework,rocket,book,fast|camera,flag,fire,shop',ice:'fried,trophy,sock,left|shell,egg,up,nest',frost:'icecube,send,link,ice|boom,sparkle,left,eye',bliz:'ice,drop,heart,globe|fan,sun,play,globe',cryo:'icecube,sparkle,camera,rock|ice,shaved,boom,gem',static:'sock,bolt,link,sparkle|link,nest,boom,yarn',thunder:'warn,drop,megaphone,cloudr|book,sun,drop,siren',storm:'zzz,cards,gold,megaphone|time,bowl,hammer,sun',tesla:'link,warn,firework,bolt|battery,up,mine,moon',breeze:'fan,fire,music,tornado|brick,rock,star,goal',wind:'bubble,bomb,up,party|gift,hammer,map,swarm',twister:'potato,popcorn,drop,trash|bottle,sparkle,fork,plus',tornado:'map,help,heartb,globe|crate,shell,link,tornado',flu:'poison,megaphone,link,globe|skull,swarm,warn,crown',flytrap:'fork,cloud,up,crown|tongue,link,send,cards',acid:'bottle,drop,swarm,pot|poison,lock,wave,pot',skunk:'cloud,shield,swarm,sound|swords,boom,tornado,siren',steam:'pot,send,fire,plus|drop,icecube,fire,hand',plasma:'hard,popcorn,heart,egg|sun,drop,icecube,check',firestorm:'tornado,up,fire,swarm|cards,fire,gift,firework',pyre:'chili,gold,heart,pot|tongue,dead,drop,poison',aurora:'mat,cards,zzz,bolt|bolt,camera,battery,star',whiteout:'cards,ice,tornado,trash|shaved,bottle,gold,plus',frostbane:'time,swarm,cards,crate|cone,ice,drop,gift',tempest:'home,fast,help,plus|siren,bolt,gold,globe',venomvolt:'plug,link,play,boom|poison,brick,sparkle,clip',miasma:'cloud,home,fire,lock|poison,fast,skull,send'},IM={};
MS3.IE=IE;MS3.IM=IM;const ic=MS3.ic=(id,o)=>{if(!IM[id]){const M=IM[id]=new Map(),D=MS_D[id];(IE[id]||'').split('|').forEach((r,s)=>{const t=D&&D.tr&&D.tr[s];if(t)r.split(',').forEach((k,i)=>M.set(i===0?t.s:i<3?t.r[0][i-1]:t.r[2][0],k))})}return IM[id].get(o)||GI[o.n]||IC[o.g]||'star'};
const mdi=id=>(o,c)=>`<i class="m3i${c||''}" style="--tg:${MS_TAG[o.g]||'#a5b4fc'}">${si(ic(id,o))}</i>`;
const P=(x1,y1,x2,y2)=>`M${x1} ${y1}C${x1} ${(y1+y2)/2} ${x2} ${(y1+y2)/2} ${x2} ${y2}`;
MS3.sky=function(id,L,row,fresh,pv){const md=mdi(id),D=MS_D[id],b=MS3.br(id),s=b[0],my=b[1+s],t=D.tr[s],ot=D.tr[1-s],fl=x=>s?100-x:x,EX=[21,57],BX=[13,39,65],rows=[null,EX,BX,BX],CX=39,OX=90.5;
 /* 가지: [경로, 상태] 상태 on=고름, op=고를 수 있음, lk=잠김, o=접힌 다른 가지. 모두 검은 테두리 위에 색 */
 const br=[];let nd='',lf='';const B=(x1,y1,x2,y2,k)=>{br.push([P(x1,y1,x2,y2),k]);if(k==='on')[.36,.66].forEach((q,i)=>{const u=1-q,ym=(y1+y2)/2,bx=u*u*u*x1+3*u*u*q*x1+3*u*q*q*x2+q*q*q*x2,by=u*u*u*y1+3*u*u*q*ym+3*u*q*q*ym+q*q*q*y2;lf+=`<i class="m3f" style="left:${bx}%;top:${by}px;--r:${i?-55:125}deg"></i>`})};
 const st=(r,j)=>L<LV[r]?'lk':j===(r?my[r-1]:s)?'on':'op',base=HT-58;
 B(fl(CX),base,fl(OX),Y[0]+6,'oo');[[86,95],[85,91,97],[85,91,97]].forEach((X,r)=>X.forEach(x=>B(fl(OX),r?Y[r]:Y[0]-20,fl(x),Y[r+1]+10,'o')));
 let px=fl(CX);const seg=[];[1,2,3].forEach(r=>{const X=rows[r].map(fl),k=my[r-1];X.forEach((x,j)=>seg.push([px,Y[r-1],x,Y[r],st(r,j)]));px=X[k]});
 seg.sort((a,b)=>(a[4]==='on')-(b[4]==='on'));B(fl(CX),base,fl(CX),Y[0],L>=3?'on':'lk');seg.forEach(q=>B(...q));B(px,Y[3],50,TOP+8,L>=MS_MAX?'on':'lk');
 /* 단계 눈금 */
 LV.forEach((l,r)=>nd+=`<div class="m3h${L>=l?' on':''}" style="top:${Y[r]}px"><em class="m3l" style="${s?'left':'right'}:22%">Lv${l}</em></div>`);
 const nx=LV.find(l=>L<l),node=(o,r,j,x)=>{const lk=L<LV[r],pk=!lk&&(r?my[r-1]===j:true);return`<button class="m3n${pk?' pk':''}${lk?' lk':''}${lk&&LV[r]===nx?' nxt':''}${row===r&&(pv==null?(r?my[r-1]:s):pv)===j?' cur':''}${r===0?' stm':''}${o.fin?' fin':''}" style="left:${x}%;top:${Y[r]}px;--tg:${MS_TAG[o.g]}" data-r="${r}" data-j="${j}">${md(o)}${lk?`<b class="mslc">${si('lock')}</b>`:''}<span>${o.n}</span></button>`};
 nd+=node(t.s,0,s,fl(CX));[1,2,3].forEach(r=>t.r[r-1].forEach((o,j)=>nd+=node(o,r,j,fl(rows[r][j]))));
 [[86,95],[85,91,97],[85,91,97]].forEach((X,r)=>X.forEach((x,j)=>{nd+=`<i class="m3d" style="left:${fl(x)}%;top:${Y[r+1]+10}px;--tg:${MS_TAG[ot.r[r][j].g]}"></i>`}));
 nd+=`<button class="m3s" style="${s?'left':'right'}:3px" data-s="${1-s}" aria-label="${ot.s.n} 가지로 바꾸기">${md(ot.s)}<b>${ot.s.n}</b><small>${L>=3?'갈아타기':'구경하기'}</small></button>`;
 nd+=`<button class="m3n aw${L>=MS_MAX?' pk':' lk'}${row===LAST?' cur':''}" style="left:50%;top:${TOP}px;--tg:#fbbf24" data-r="4"><i class="m3i">${si('crown')}</i><span>각성: ${D.aw.n}</span></button>`;
 /* 설명은 카드 한 장: 누른 별 */
 const j=row?(pv==null?my[row-1]:pv):pv==null?s:pv,o=row===LAST?null:row?t.r[row-1][j]:D.tr[j].s,lk=row===LAST?L<MS_MAX:L<LV[row],need=row===LAST?15:LV[row],TL=['굵은 가지','진화','잔가지','마무리','꼭대기'][row];
 const dt=`<div class="m3c${lk?' lk':' on'}" style="--tg:${o?MS_TAG[o.g]:'#fbbf24'}">${o?md(o):`<i class="m3i">${si('crown')}</i>`}<div><b>${o?o.n:D.aw.n}<u>${o&&o.fin?'완성형':TL}</u>${o?`<u class="tg">${o.g}</u>`:''}</b><small>${o?msDesc(o):msAwDesc(D.aw)}</small>${lk?`<small class="mslk">${si('lock')} Lv${need}에 열려요 (지금 Lv${L})</small>`:''}</div></div>`;
 const col=TB[id].col!=null?'#'+TB[id].col.toString(16).padStart(6,'0'):'#a78bfa',img=msShotT(id,1)||msShotT(id),K=['o','oo','lk','op','on'],svg=K.map(k=>br.filter(q=>q[1]===k).map(q=>`<path d="${q[0]}" class="m3o ${k}"/>`).join('')+br.filter(q=>q[1]===k).map(q=>`<path d="${q[0]}" class="m3b ${k}"/>`).join('')).join('');
 return`<div class="msf m2 m3" style="--tw:${col}"><div class="msky m3t${fresh?' anim':''}${L>=MS_MAX?' full':''}" style="height:${HT}px"><i class="m3g"></i><svg viewBox="0 0 100 ${HT}" preserveAspectRatio="none">${svg}</svg>${lf}${img?`<img class="m3p" src="${img}" alt="" style="left:${fl(CX)}%">`:''}${nd}</div><div class="msdt m3dt">${dt}<small class="mshn">${si('tip')} 별을 누르면 바로 바뀌어요. 언제나 무료!</small></div></div>`};
let PV=null;msSky=function(id,L,sel,fresh){return MS3.sky(id,L,sel==null?0:sel,fresh,PV)};
const _t=msTab;msTab=function(box,open,sel){const r=_t(box,open,sel),pop=(id,row)=>{const n=box.querySelector(`.msc[data-id="${id}"] .m3n.pk[data-r="${row}"]`);if(n){for(let k=0;k<8;k++){const q=document.createElement('b');q.className='msbu';q.style.setProperty('--a',k*45+'deg');n.append(q)}setTimeout(()=>n.querySelectorAll('.msbu').forEach(q=>q.remove()),700)}};
 const go=(id,row,j)=>{const L=msLv(id),s=MS3.br(id)[0],ok=row<4&&L>=LV[row];if(ok){MS3.pick(id,row,row?s:j,j);try{sfx('buy')}catch(e){}}PV=ok||row===4?null:j;try{msTab(box,id,row)}finally{PV=null}if(ok)pop(id,row)};
 box.querySelectorAll('.m3 button').forEach(b=>b.onclick=e=>{e.stopPropagation();const id=b.closest('.msc').dataset.id;if(b.dataset.s!=null){MS3.pick(id,0,+b.dataset.s,+b.dataset.s);go(id,0,+b.dataset.s);return}go(id,+b.dataset.r,+b.dataset.j)});if(open&&sel==null){const k=box.querySelector('.m3t');if(k)setTimeout(()=>{try{box.scrollTop+=k.getBoundingClientRect().top-box.getBoundingClientRect().top-4}catch(e){}},30)}return r}
})();
