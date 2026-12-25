/* 🥚 2인 대전 황금알 쟁탈(12-24 밤샘, 회의 docs/meetings/2026-12-24-밤샘_대전.md). S.duo 판에만 있음. 끄기 ?degg=0
   - 예고(DEG.warn초) 뒤 가운데에 황금알이 놓임. 상대 판에 살아 있는 내 새의 값(골드) 합이 크면 알이 내 쪽으로 굴러옴 → 끝까지 오거나 시간이 다 됐을 때 가까운 쪽이 가짐.
     보내야 밀리고, 막아야 안 밀림. 새 단추 없이 원래 하던 '보내기·막기'만 씀.
   - 알 셋: g 돈(인컴 gN번치) · z 잠(상대 타워가 zT초 잠듦) · h 하트(상대 목숨 hN을 깎음, 회복 없음). 첫 알은 늘 돈, 그 뒤는 판마다 섞인 순서.
   - 목숨이 밀리는 쪽 새는 조금 더 세게 밂(back). AI도 같은 돈·같은 규칙이고, 알을 노릴지 말지만 난이도 확률(ai)로 정함.
   - 알을 가져간 쪽은 다음 알이 상대 쪽으로 기울어 놓임(ln, 이어서 이길수록 더): 한 사람이 다 가져가는 것을 막고 '이번 건 버릴까'를 고르게 함.
   - 계산은 방장만(step). 손님은 스냅샷 de로 받음(js/net.js). S.deg.pos는 +가 0번(나) 쪽. */
const DEG={on:!/[?&]degg=0/.test(typeof location!=='undefined'?location.search:''),t0:105,gap:52,gapD:{X:72,Z:72}/* 이미 바쁜 난이도는 뜸하게 */,warn:12,dur:18,roll:8,k0:40,back:1.2,ln:.3,lnM:.6,win:.12,gN:6,zT:5,hN:10,ai:{N:.3,M:.5,H:.7,X:.85,Z:1,A:.9},
 K:{g:{n:'돈 알',c:'#FFD23F',i:'gold',x:'인컴 6번치 골드'},z:{n:'잠 알',c:'#7DD3FC',i:'moon',x:'상대 타워 5초 재우기'},h:{n:'하트 알',c:'#FF7A9A',i:'heart',x:'상대 목숨 10 깎기'}}};
const degOn=()=>!!(DEG.on&&S&&S.duo&&!S.egw);/* 알 훔치기 판(js/eggwar.js)엔 황금알 없음 */
/* 상대 판에 살아 있는 내 새의 값: 무리 새는 마릿수로 나누고, 대이동 새·복사된 새는 빼고, 다친 새는 덜 침 */
const degV=(i,j)=>{let v=0;for(const u of S.pl[j].units)if(u.owner===i&&!u.mig&&!u.cp&&u.hp>0){const b=u.src&&UB[u.src]||u.bp,c=b.cntR?(b.cntR[0]+b.cntR[1])/2:(b.count||1);v+=(b.c||60)/c*(.4+.6*Math.min(1,u.hp/(u.mh||u.bp.hp)))}return v};
function degNext(e){if(!e.q.length){e.q=['z','h','g'].sort(()=>Math.random()-.5);if(e.q[0]===e.k)e.q.push(e.q.shift())}return e.q.shift()}
function degTick(dt){let e=S.deg;const O=DUO.opp;if(!e)e=S.deg={st:'',t:DEG.t0-DEG.warn,pos:0,k:'',q:['g'],n:0,sk:0,r:null,go:{}};
 e.t-=dt;
 if(!e.st){if(e.t<=0){e.k=degNext(e);e.st='w';e.t=DEG.warn;e.pos=-Math.sign(e.sk)*Math.min(DEG.lnM,Math.abs(e.sk)*DEG.ln);e.n++;e.go={};[0,O].forEach(i=>{const p=S.pl[i];if(p.cfg)e.go[i]=Math.random()<(DEG.ai[diff]??.6)&&p.life>12})}return}
 if(e.st==='w'){if(e.t<=0){e.st='c';e.t=DEG.dur}return}
 const L=S.pl[0].life-S.pl[O].life,a=degV(0,O)*(1+DEG.back*Math.max(0,-L)/100),b=degV(O,0)*(1+DEG.back*Math.max(0,L)/100);e.a=a;e.b=b;
 e.pos=Math.max(-1,Math.min(1,e.pos+(a-b)/(a+b+DEG.k0)*dt/DEG.roll));
 if(Math.abs(e.pos)>=1||e.t<=0){const w=e.pos>=DEG.win?0:e.pos<=-DEG.win?O:-1;degGive(w,e);e.r=[e.n,w,e.k];{const g=w<0?0:w?-1:1;e.sk=g?(Math.sign(e.sk)===g?e.sk+g:g):0}e.st='';e.t=(S.net?DEG.gap:DEG.gapD[diff]||DEG.gap)-DEG.warn;e.pos=0}}
function degGive(w,e){if(S.degL)S.degL.push([Math.round(S.t),e.k,w]);if(w<0)return;const O=DUO.opp,p=S.pl[w],q=S.pl[w?0:O];
 if(e.k==='g'){const g=Math.max(150,p.income*DEG.gN);p.gold+=g;p.earn=(p.earn||0)+g;e.g=g}
 else if(e.k==='z')q.grid.forEach(r=>r.forEach(t=>{if(t&&t.bp.d){t.dis=Math.max(t.dis||0,DEG.zT);t.emo={i:'💤',u:S.t+DEG.zT}}}));
 else{const n=Math.min(DEG.hN,Math.max(0,q.life-1));q.life-=n}/* 하트 알만으로는 안 짐(1은 남김) · 내 목숨은 안 참(사용자 12-24) */}
/* 컴퓨터: 노리기로 했으면 예고 끝 무렵 돈을 모으고, 겨루는 동안 밀리면 더 보냄. 이기는 중이면 아낌 */
function degAI(p){const e=S.deg;if(!e||!e.st||!e.go[p.id]||!p.cfg)return 0;const hurt=p.units.some(u=>u.owner!==p.id&&u.y>BH*.6);
 if(e.st==='w')return !hurt&&e.t<7&&S.cdn<=0?1:0;
 const m=p.id?-1:1,me=p.id?e.b:e.a,ot=p.id?e.a:e.b;if(e.pos*m>.75||(e.pos*m>.2&&me>ot*1.3))return 0;if(e.pos*m<-.7&&ot>me*3){e.go[p.id]=false;return 0}/* 졌다 싶으면 포기하고 수비 */
 let n=0;while(n<3&&buyU(p,p.cfg,true))n++;return n?1:0}
(function(){if(!DEG.on||typeof DUO==='undefined'||!DUO.on)return;
 const _s=step;step=function(dt){if(!S||!S.duo)return _s.apply(this,arguments);const h=duoHeld(),r=_s.apply(this,arguments);if(!h&&!over&&S&&S.duo&&!S.egw&&S.pl[0].alive&&S.pl[DUO.opp].alive)degTick(dt);return r};
 const _a=aiTick;aiTick=function(p){if(degOn()&&degAI(p))return;return _a.apply(this,arguments)};
 const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{degUI()}catch(e){console.error(e)}return r};
 if(typeof SFX!=='undefined'&&SFX.add){const A=SFX.add;A('degw',(H,t)=>{[784,988,1319].forEach((f,i)=>H.tone(t+i*.09,{type:'triangle',f,dur:.22,v:.16}))});
  A('degy',(H,t)=>{[659,880,1109,1760].forEach((f,i)=>H.tone(t+i*.07,{type:'square',f,dur:.16,v:.09}));H.noise(t,{ft:'highpass',f:2600,dur:.12,v:.12})});A('degn',(H,t)=>{[440,349,262].forEach((f,i)=>H.tone(t+i*.12,{type:'triangle',f,f2:f*.92,dur:.22,v:.16}))})}})();
/* ---------- 온라인: 방장 → 손님(번호가 4칸 돌아가니 방향만 뒤집음) ---------- */
function degNet(k){const e=S.deg;if(!e)return null;const m=k?-1:1,w=x=>x<0?-1:(x-k+8)%8;return[e.st,Math.max(0,Math.round(e.t*10)/10),Math.round(e.pos*m*100)/100,e.k,e.n,e.r?[e.r[0],w(e.r[1]),e.r[2]]:0,e.g||0,e.st==='c'?Math.round(((e.a||0)-(e.b||0))*m):0]}
function degGot(d){if(!d||!S)return;const[st,t,pos,k,n,r,g,f]=d;S.deg={st,t,pos,k,n,r:r||null,g,f}}
/* ---------- 화면: 위쪽 맞대결 띠에 걸린 외줄 하나 ---------- */
const degEgg=k=>`<svg viewBox="0 0 40 48"><path d="M20 3c9 0 17 14.5 17 25a17 17 0 0 1-34 0C3 17.5 11 3 20 3z" fill="${DEG.K[k].c}" stroke="#000" stroke-width="4"/><path d="M12 14c1.5-3.5 4-6 6.5-6.5" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg>${si(DEG.K[k].i)}`;
function degUI(){let R=$('degR');const e=degOn()&&!S.sim?S.deg:null,v=$('duoV');if(!e||!v||over){if(R)R.className='';return}
 if(!R){R=document.createElement('div');R.id='degR';R.innerHTML='<s><b></b></s><u></u><i></i><em></em><p></p>';v.append(R)}
 if(R._S!==S){R._S=S;R._n=0;R._r=e.r?e.r[0]:0;R._o=0}
 const[sl,ar,eg,num,tip]=R.children,K=DEG.K[e.k];
 if(e.st&&R._n!==e.n){R._n=e.n;eg.innerHTML=degEgg(e.k);tip.innerHTML=`<b>${K.n}</b> ${K.x}`;sfx('degw');haptic(20);if(!R._o){R._o=1;stgBan('황금알이 나와요!',e.n===1?'상대 판에 내 새가 많이 버틸수록<br>알이 내 쪽으로 굴러와요':K.x)}}
 const dz=e.st==='c'&&e.pos<-.55,c=e.st==='c'?(dz?'on go dz':'on go'):e.st==='w'?'on wt':'';if(R._c!==c){R._c=c;R.className=c}
 if(e.st){const x=50-e.pos*42;eg.style.left=x+'%';{const b=sl.firstChild;b.className=x<50?'l':'r';b.style.left=Math.min(x,50)+'%';b.style.width=Math.abs(x-50)+'%'}const n=Math.ceil(e.t);if(num._n!==n){num._n=n;num.textContent=n;if(e.st==='c'&&n<=5&&n>0||e.st==='w'&&n<=3&&n>0)sfx('tick',{n})}
  num.style.left=x+'%';const f=e.f!==undefined?e.f:(e.a||0)-(e.b||0),k=e.st==='c'&&Math.abs(f)>12?(f>0?'l':'r')+(Math.abs(f)>250?3:Math.abs(f)>90?2:1):'';if(ar._k!==k){ar._k=k;ar.className=k?k[0]:'';ar.innerHTML=k?'<b></b>'.repeat(+k[1]):''}ar.style.left=x+'%'}
 {/* 겨루는 동안엔 상대 인컴 자리에 상대가 모은 돈: 노리는지 허세인지 읽기 */const m=v.querySelector('.op small'),o=S.pl[DUO.opp],q=e.st?Math.floor(o.gold/10)*10:-1;if(m&&m._g!==q){m._g=q;m.innerHTML=q>=0?`모은 돈 ${si('gold')}${q.toLocaleString()}`:'인컴 +'+o.income;m.classList.toggle('dgg',q>=0)}}
 if(e.r&&e.r[0]!==R._r){R._r=e.r[0];const w=e.r[1],k=e.r[2],q=DEG.K[k];
  if(w<0)stgBan('알이 깨졌어요','가운데에서 끝나 아무도 못 가져요');else{const me=w===0;degFly(k,me);sfx(me?'degy':'degn');haptic(me?[30,30,60]:80);
   stgBan(me?`${q.n} 획득!`:`${jo(q.n,'을','를')} 뺏겼어요`,k==='g'?(me?`+${e.g||0}G`:`상대 +${e.g||0}G`):k==='z'?(me?'상대 타워가 5초 잠들어요. 지금 보내요!':'내 타워가 5초 잠들어요'):(me?'상대 목숨 10을 깎았어요':'내 목숨 10이 깎였어요'))}}}
/* 가져간 쪽 이름표로 알이 튀어 들어감 */
function degFly(k,me){const v=$('duoV'),f=document.createElement('i');f.className='degF '+(me?'l':'r');f.innerHTML=degEgg(k);v.append(f);setTimeout(()=>f.remove(),900);const d=v.querySelector(me?'.me':'.op');d.classList.remove('dgot');void d.offsetWidth;d.classList.add('dgot')}
