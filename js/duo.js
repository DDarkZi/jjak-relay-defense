/* ⚔ v33.7 2인 대전(사용자 12-23 "2인 대전도 만들자. 1대1로 하는 거야."). 회의 docs/meetings/2026-12-23-도입회의_2인대전.md. 끄기 ?duo=0
   - 판은 8칸 그대로 두고 0번(나)과 4번(상대)만 살려 둠. 4칸 돌리면 서로 상대가 4번이라 온라인 두 사람 화면이 똑같음(js/net.js rot).
   - 규칙: 내 새가 상대 판을 뚫으면 피해를 주고 거기서 끝(되돌아오지 않음 — escape의 nextAlive가 보낸 사람이라 원래 코드 그대로).
   - 길이는 1대1 전용 수치 DUO.bal로만 맞춤. BAL은 step 한 번 동안만 바꿔 끼우고 바로 되돌려서 8인 대전에 새지 않음.
   - 온라인: 빈자리 AI 없음. 연결이 끊기면 AI가 대신하지 않고 DUO.wait초 멈춰서 기다림, 스스로 나가면 바로 상대 승리.
   - 사람 기록(REC)에 안 들어감. load: ui30.js 다음, net.js 앞(서버 server.js 목록에도 있음) */
const DUO={on:!/[?&]duo=0/.test(location.search),opp:4,pend:0,win:0,wait:25,idle:40,
 /* 난이도별 1대1 전용 수치: late1·late2 = 탈출 피해가 커지는 때, mig0 = 철새 대이동 시작(8인은 420·540·600). 어려움·헬은 빨리 끝나서 8인 값 그대로. 온라인(사람끼리)은 M 값 */
 bal:{N:{late1:180,late2:300,mig0:360},M:{late1:240,late2:360,mig0:420},H:{late1:180,late2:300,mig0:360},X:{late1:420,late2:540,mig0:600},Z:{late1:420,late2:540,mig0:600},A:{late1:120,late2:240,mig0:270}},ov:null,
 inc:{turkey:11}};/* 🦃 2인 대전만 칠면조 인컴 14→11(회의 12-24: 칠면조만 사는 쪽의 3분 인컴 1.5배 → 비슷). 8인·스테이지는 14 그대로 */
function duoInc(on){for(const k in DUO.inc){const u=UB[k];if(!u)continue;if(u.inc0===undefined)u.inc0=u.inc;u.inc=on?DUO.inc[k]:u.inc0;const e=u.el&&u.el.querySelector&&u.el.querySelector('s');if(e)e.textContent='+'+u.inc}
 const v=UB.voltbat;if(v){if(v.x0===undefined)v.x0=v.x||'';v.x=on?v.x0.replace(/ · 라이프 흡수 3/,''):v.x0}}/* 전기 박쥐: 2인에선 흡혈이 없으니 설명에서도 뺌 */
/* ❤️ 2인 대전엔 목숨 회복이 없음(사용자 12-24): 뚫을 때 훔치기 lsK 0 · 흡혈 새(game.js escape) · 하트 알(duoegg.js) */
const duoBal=()=>({lsK:0,...(DUO.bal[S&&S.net?'M':diff]||DUO.bal.M),...(DUO.ov||{})});
function duoSV(egw){const k=egw?typeof egw==='string'?egw:egw!==1&&S&&S.dkS?'egwRd':egw!==1&&S&&(S.pl[0].ns||S.pl[0].ev)?'egwRn':'egwR':'duo',d=SV[k];return SV[k]=d&&typeof d==='object'?d:{w:0,l:0}}/* egw: 알 훔치기 전적은 따로 */
/* 판을 만든 뒤(start·손님 gStart) 나머지 여섯 자리를 비움 */
function duoInit(){S.duo=1;duoInc(1);S.hold=null;REC=null;const nm=p=>String(p.name||'').replace(/^\d+번 /,'').replace(/^[^가-힣A-Za-z0-9]+/,'');
 S.pl.forEach((p,i)=>{if(i===0||i===DUO.opp){p.name=nm(p)||(i?'상대':'나');return}p.alive=false;p.ai=false;p.cfg=null;p.units=[];p.grid.forEach(r=>r.fill(null));p.life=0;p.dieT=0;p.hero=null;p.name=''});
 if(S.sim)return;const g=$('game');if(g){g.classList.remove('stgm');g.classList.add('duom')}{/* 🔁 한 판 더 = 같은 상대와 다시(컴퓨터도 같은 성향·이름). 처음 화면으로 나가면 새 상대 */const o=S.pl[DUO.opp],k=DUO.re;if(k&&!S.net&&k.d===diff)Object.assign(o,{name:k.name,cfg:k.cfg,tech:k.tech,tech2plan:k.tech2plan,hero:k.hero});DUO.re=null;DUO.now={d:diff,name:o.name,cfg:o.cfg,tech:o.tech,tech2plan:o.tech2plan,hero:o.hero}}
 duoPanel();try{laneFit()}catch(e){}duoHud(1)}
function duoOff(){duoInc(0);const g=$('game');if(g)g.classList.remove('duom');const h=$('duoH');if(h)h.style.display='none'}

/* ---------- 멈춤(온라인 연결 끊김) ---------- */
function duoDrop(i){if(!S||!S.duo||over)return;S.hold={t:DUO.wait,w:'drop',i}}
function duoBack(miss){if(!S||!S.duo||over)return;S.hold=miss&&miss.length?{t:DUO.wait,w:'drop',i:miss[0]}:{t:3,w:'back'}}
function duoOut(i,y){if(!S||!S.duo||over)return;S.hold=null;S.duoY=y;S.pl[i].life=0;S.cdn=0}
const duoHeld=()=>!!(S&&S.duo&&S.hold);
(function(){if(!DUO.on)return;
 const _s=start;start=function(gs,p0h){const on=DUO.pend;DUO.pend=0;duoInc(0);if(on&&typeof STG!=='undefined')STG.pend=null;const r=_s.apply(this,arguments);if(on)duoInit();else if(!(S&&S.sim))duoOff();return r};
 const _t=step;step=function(dt){if(!S||!S.duo)return _t.apply(this,arguments);
  if(S.hold){S.hold.t-=dt;if(S.hold.t>0)return;const h=S.hold;S.hold=null;if(h.w==='drop')duoOut(h.i,'left')}
  const b={},n=duoBal();for(const k in n){b[k]=BAL[k];BAL[k]=n[k]}
  try{return _t.apply(this,arguments)}finally{Object.assign(BAL,b);duoLog()}};
 /* 멈춘 동안엔 아무도 짓거나 보내지 못함(한쪽만 준비하는 것 방지) */
 const G=f=>function(pid){if(duoHeld())return say(pid,'잠깐 멈췄어요. 곧 이어져요');return f.apply(this,arguments)};
 actSend=G(actSend);actBuild=G(actBuild);actUpg=G(actUpg);actDem=G(actDem);actTech=G(actTech);actSkill=G(actSkill);

 /* ---------- 결과창 ---------- */
 const _f=finish;finish=function(win){const E=$('end');if(!S||!S.duo||S.sim){if(E&&E.classList)E.classList.remove('duor');return _f.apply(this,arguments)}
  S.hold=null;document.querySelectorAll('.duc').forEach(e=>e.remove());const o=S.pl[DUO.opp],draw=!win&&!S.pl[0].alive&&!o.alive,r=_f.apply(this,arguments);
  try{E.classList.add('duor');E.classList.toggle('lose',!win&&!draw);$('eT').innerHTML=si(win?'trophy':draw?'swords':'fail');$('eH').textContent=draw?'무승부':win?'승리!':'패배';
   $('eP').textContent=S.duoY==='quit'?'상대가 나갔어요':S.duoY==='left'?'상대가 돌아오지 않았어요':fmt(S.t);
   ['spec','revive'].forEach(i=>{const b=$(i);if(b)b.style.display='none'});const a=$('again');if(!a._t0)a._t0=a.innerHTML;a.innerHTML='한 판 더';a.disabled=!!S.duoY&&!!S.net;const m=$('duoM');if(m)m.textContent=''}catch(e){console.error(e)}
  duoHud(1);if(!S.duoY)duoKO(win,draw);return r};
 const _r=rewardUI;rewardUI=function(win){if(!S||!S.duo)return _r.apply(this,arguments);const e=$('ew');if(!e||S.sim||S.rwd)return;S.rwd=1;
  /* 깃털: 이기면 8인 우승의 절반(온라인은 2), 지면 1, 1분 안에 끝나면 없음. 8인 우승 수(SV.wins)는 건드리지 않음 */
  const d=duoSV(S.egw),draw=!win&&!S.pl[0].alive&&!S.pl[DUO.opp].alive,c=S.t<60?0:win?(S.net?2:duoCoin(diff)):1;if(win)d.w++;else if(!draw)d.l++;{const q=DUO.ser||(DUO.ser=[0,0]);if(win)q[0]++;else if(!draw)q[1]++}SV.coins+=c;svSave();
  e.innerHTML=`<div class="rw">${c?`${si('feather')} 깃털 +${c} · `:''}${S.egw?'알 훔치기':'2인 대전'} ${d.w}승 ${d.l}패</div>`};
 const _u=resultUI;resultUI=function(){if(!S||!S.duo)return _u.apply(this,arguments);const e=$('eres');if(!e||S.sim)return;const a=S.pl[0],b=S.pl[DUO.opp],q=s=>{const n=document.createElement('span');n.textContent=s;return n.innerHTML};
  const row=(n,x,y,f)=>`<tr><td class="${x>y?'dw':''}">${f?f(x):x}</td><th>${n}</th><td class="${y>x?'dw':''}">${f?f(y):y}</td></tr>`;
  e.innerHTML=`<table class="dut"><tr class="nmr"><td class="me${a.alive?' win':''}">${q(a.name)}</td><th>${DUO.ser&&DUO.ser[0]+DUO.ser[1]>1?`<b class="dus2">${DUO.ser[0]} : ${DUO.ser[1]}</b>`:'대'}</th><td class="op${b.alive?' win':''}">${q(b.name)}</td></tr>`+
   row('남은 목숨',Math.max(0,Math.round(a.life)),Math.max(0,Math.round(b.life)))+row('인컴',a.income,b.income,v=>'+'+v)+row('준 피해',Math.round(a.dealt||0),Math.round(b.dealt||0))+(typeof DEG!=='undefined'&&DEG.on?row('황금알',(S.dle||[]).filter(e=>e[1]===0).length,(S.dle||[]).filter(e=>e[1]===DUO.opp).length):row('막은 새',a.kills||0,b.kills||0))+'</table>'+duoGraph()+'<p id="duoM" class="m"></p>'};
 const _ae=aiEnd;aiEnd=function(win){if(!S||!S.duo)return _ae.apply(this,arguments);const w=SV.wins;SV.wins=win&&duoSV(S.egw).w===1?1:2;try{return _ae.apply(this,arguments)}finally{SV.wins=w}};
 const ag=$('again');if(ag){const o=ag.onclick;ag.onclick=function(){if(S&&S.duo){if(!S.net){$('end').style.display='none';DUO.pend=1;DUO.re=DUO.now;return start()}if(NET.again()){ag.disabled=true;ag.innerHTML='상대를 기다려요';return}return duoRe(-1)}return o&&o.apply(this,arguments)}}
 const hm=$('home');if(hm){const o=hm.onclick;hm.onclick=function(){const d=S&&S.duo,r=o.apply(this,arguments);DUO.ser=DUO.re=null;if(d||$('game').classList.contains('duom'))duoOff();const a=$('again'),E=$('end');if(a&&a._t0){a.innerHTML=a._t0;a.disabled=false}E.classList.remove('duor','lose');return r}}
 {const f0=finish;finish=function(){const a=$('again');if(a&&a._t0&&!(S&&S.duo)){a.innerHTML=a._t0;a.disabled=false}return f0.apply(this,arguments)}}

 /* ---------- 판 화면 ---------- */
 const _m=minimap;minimap=function(){if(!S||!S.duo)return _m.apply(this,arguments);duoHud()};
 const _l=laneFit;laneFit=function(){_l.apply(this,arguments);if(!S||!S.duo)return;const m=document.querySelector('main'),sd=document.querySelector('.side'),cv=$('lanec');if(!m||!cv||!cv.style)return;const w=cv.clientWidth||110,ln=$('lane'),sk=document.querySelector('.skb'),ex=ln?ln.offsetHeight-cv.offsetHeight:90,h=Math.max(64,Math.min(Math.round(w*1.86),m.clientHeight-Math.max(74,ex)-Math.max(80,sk?sk.offsetHeight:0)-36));cv.style.height=h+'px';cv.width=224;cv.height=Math.round(224*h/w)};
 const _pm=pmUI;pmUI=function(){const r=_pm.apply(this,arguments);if(S&&S.duo&&S.net)$('pmn').textContent='온라인 대전은 멈추지 않아요 · 나가면 상대가 이겨요';return r};
 const TT=[[3,2,'<b>유닛 전송</b> 탭에서 새를 사면 상대 판으로 달려가요. 보낼 때마다 인컴이 올라서 4초마다 돈이 더 들어와요.'],[4,2,'상대 목숨을 먼저 0으로 만들면 이겨요. 오른쪽 위 작은 판을 누르면 상대 판을 크게 볼 수 있어요.']].map(q=>[...q,TUT[q[0]][q[1]]]);
 const _tu=tutOpen;tutOpen=function(){const d=S&&S.duo;TT.forEach(([i,j,a,b])=>TUT[i][j]=d?a:b);if(typeof EGK!=='undefined')EGK.tut();return _tu.apply(this,arguments)};

 /* ---------- 메인 화면 입구: 난이도 창을 같이 씀 ---------- */
 const _o=openMode;openMode=function(d){DUO.win=d===2?1:0;duoWin();return _o.apply(this,arguments)};
 const _y=tryStart;tryStart=function(){DUO.pend=DUO.win?1:0;DUO.win=0;return _y.apply(this,arguments)};
 {const x=$('modex');if(x){const o=x.onclick;x.onclick=function(){DUO.win=0;return o&&o.apply(this,arguments)}}}
 const row=document.querySelector('#lmodes .mrow'),vs=$('mVs');if(row&&vs&&!$('mDuo')){const b=document.createElement('button');b.id='mDuo';b.className='mc mduo';b.innerHTML=`<span class="mci">${si('swords')}</span><b>2인 대전</b><small id="mDuoS"></small>`;vs.after(b);row.classList.add('m4');
  b.onclick=()=>{try{sfx('click')}catch(e){}openMode(2)};
  if(typeof lobModes==='function'){const _lm=lobModes;lobModes=function(){const r=_lm.apply(this,arguments);const e=$('mDuoS'),d=duoSV();if(e)e.textContent=d.w+d.l?`${d.w}승 ${d.l}패`:'1대1';return r};lobModes()}}
})();
const duoCoin=k=>Math.ceil((COIN_WIN[k]||2)/2);
function duoWin(){const m=$('modem');if(!m)return;const on=!!DUO.win;m.classList.toggle('duo',on);const h=m.querySelector('.mhd');if(h)h.innerHTML=on?`${si('swords')} 2인 대전`:`${si('vs8')} 4인 대전`;
 document.querySelectorAll('#dif .dk em').forEach(e=>{const k=e.parentNode.dataset.k;e.innerHTML=`${si('feather')}+${on?duoCoin(k):COIN_WIN[k]}`});const p=$('mPlay');if(p)p.innerHTML=`${si('play')} ${on?'컴퓨터와 1대1 시작':'AI와 4인 대전 시작'}`;
 const n=$('netb');if(n){const b=n.querySelector('b'),s=n.querySelector('small');if(!n._t)n._t=[b.textContent,s.textContent];b.textContent=on?'친구와 1대1':n._t[0];s.textContent=on?'방 코드를 보내 둘이 붙어요':n._t[1]}}
/* 📈 두 사람 목숨 흐름(결과창): 방장은 step, 손님은 화면 그릴 때 3초마다 적음 */
function duoLog(){if(!S||!S.duo||S.sim)return;const L=S.dlg||(S.dlg=[]),l=L[L.length-1];if(!l||S.t-l[0]>=3)L.push([S.t,Math.max(0,S.pl[0].life),Math.max(0,S.pl[DUO.opp].life)]);const r=S.deg&&S.deg.r;if(r&&(S.dlr||0)!==r[0]){S.dlr=r[0];(S.dle||(S.dle=[])).push([S.t,r[1],r[2]])}}
function duoGraph(){/* 알 판은 시간이 다 돼 져도 life가 0이 됨 → 진짜 남은 알로 */const lf=i=>S.egw?S.pl[i].eggs/EGW.N*100:Math.max(0,S.pl[i].life),L=(S.dlg||[]).filter(l=>l[0]<S.t).concat([[S.t,lf(0),lf(DUO.opp)]]);if(L.length<8)return'';const T=Math.max(1,S.t),W=336,H=112,X=t=>(10+t/T*(W-24)).toFixed(1),Y=v=>(94-v*.8).toFixed(1),ln=(j,c)=>{const p=L.map(q=>X(q[0])+' '+Y(q[j])).join('L');return`<path d="M${p}" stroke="#000" stroke-width="6.5"/><path d="M${p}" stroke="${c}" stroke-width="3.5"/>`};
 /* 승부처: 진 쪽 목숨이 15초 동안 가장 많이 깎인 때 */
 const lo=S.pl[0].alive?2:1;let bi=0,bd=0;for(let i=0;i<L.length;i++){let j=i;while(j+1<L.length&&L[j+1][0]-L[i][0]<=15.5)j++;const d=L[i][lo]-L[j][lo];if(d>bd+.5){bd=d;bi=i}}
 let k='';if(bd>=12&&S.duoY!=='quit'&&S.duoY!=='left'){const x=+X(L[bi][0]),w=Math.min(+X(L[bi][0]+15),W-14)-x,m=x>W/2;/* 글자는 두 선에서 가장 먼 높이로 */const tx0=m?x-78:x+Math.max(6,w)+2,tx1=tx0+76,yy=[];L.forEach((q,i)=>{const a=+X(q[0]),b=i+1<L.length?+X(L[i+1][0]):a;if(b>=tx0&&a<=tx1)yy.push(+Y(q[1]),+Y(q[2]))});const ty=[78,50,28,90].map(v=>[Math.min(99,...yy.map(q=>Math.abs(q-(v-4)))),v]).sort((a,b)=>b[0]-a[0])[0][1];k=`<rect x="${x}" y="12" width="${Math.max(6,w)}" height="84" fill="#FFD23F33"/><text x="${m?x-4:x+Math.max(6,w)+4}" y="${ty}" text-anchor="${m?'end':'start'}" fill="#FFD23F">승부처 -${Math.round(bd)}</text>`}
 const eg=(S.dle||[]).filter(e=>e[1]>=0).map(e=>{const q=L.reduce((a,b)=>Math.abs(b[0]-e[0])<Math.abs(a[0]-e[0])?b:a),y=+Y(q[e[1]===0?1:2]);return`<ellipse cx="${X(e[0])}" cy="${y}" rx="5" ry="6.2" fill="${DEG.K[e[2]].c}" stroke="#000" stroke-width="2"/>`}).join('');
 return`<svg class="dug" viewBox="0 0 ${W} ${H}"><path d="M10 14H${W-14}M10 54H${W-14}M10 94H${W-14}" stroke="#ffffff1c" stroke-width="1.5"/>${k}<g fill="none" stroke-linejoin="round" stroke-linecap="round">${lo===2?ln(2,'#FF5A4D')+ln(1,'#2BC253'):ln(1,'#2BC253')+ln(2,'#FF5A4D')}</g>${eg}<text x="10" y="109" fill="#CBD5E1">목숨 흐름</text><text x="${W-14}" y="109" text-anchor="end" fill="#CBD5E1">${fmt(S.t)}</text></svg>`}
/* 끝나는 순간: 결과창이 뜨기 전 1.2초 동안 큰 글씨 + 진 쪽 이름표가 깨짐 */
function duoKO(win,draw){const m=document.querySelector('#game main'),v=$('duoV');if(!m||!v)return;{const b=$('stgB');if(b)b.classList.remove('on')}let k=$('duoK');if(!k){k=document.createElement('div');k.id='duoK';m.append(k)}k.textContent=S.egw&&[0,DUO.opp].every(i=>S.pl[i].eggs>0)?'시간 끝!':draw?'동시에 KO!':'KO!';k.className='';void k.offsetWidth;k.className=win?'on w':'on';v.querySelectorAll('.dus').forEach((e,i)=>{if(draw||(i===0)!==!!win)e.classList.add('dko')});haptic([60,40,140]);{const E=$('end').firstElementChild;E.querySelectorAll('.duc').forEach(e=>e.remove());if(win)for(let i=0;i<18;i++){const c=document.createElement('u');c.className='duc';c.style.cssText=`left:${4+i*5.3}%;background:${['#FFD23F','#4ADE80','#FF7A9A','#7DD3FC'][i%4]};animation-delay:${1.2+(i*7%10)/12}s;--r:${i%2?1:-1}`;E.append(c)}}clearTimeout(duoKO.t);duoKO.t=setTimeout(()=>{k.className=''},1500)}
/* 온라인 '한 판 더': 1 = 상대가 원함, -1 = 상대가 나감 */
function duoRe(k){if(!S||!S.duo||!over)return;const a=$('again'),m=$('duoM');if(k<0){a.disabled=true;a.innerHTML='상대가 나갔어요';if(m)m.textContent=''}else if(m)m.textContent='상대가 한 판 더 하고 싶어 해요!'}

/* 위쪽 맞대결 띠(목숨·인컴·속성) + 오른쪽 위 상대 판 */
function duoPanel(){let v=$('duoV');if(!v){v=document.createElement('div');v.id='duoV';const s=c=>`<div class="dus ${c}"><p><b></b><span class="dte"></span></p><div class="dul"><u></u><em></em></div><small></small></div>`;v.innerHTML=s('me')+`<i>${si('swords')}</i>`+s('op');const mn=document.querySelector('#game main');mn.parentNode.insertBefore(v,mn);
  const go=w=>{if(!S||!S.duo)return;view=w;sel=null;insp=null;ui();duoHud(1)};v.querySelector('.op').onclick=()=>go(DUO.opp);v.querySelector('.me').onclick=()=>go(0);
  const b=document.createElement('button');b.id='duoL';b.onclick=()=>go(view?0:DUO.opp);$('lane').append(b)}
 v._k=null;v._l=null;v.querySelectorAll('.dko').forEach(e=>e.classList.remove('dko'))}
function duoHud(f){const now=performance.now();if(!f&&now-(duoHud.t||0)<150)return;duoHud.t=now;const v=$('duoV');if(!v||!S||!S.duo)return;duoLog();
 [[0,'.me'],[DUO.opp,'.op']].forEach(([i,c])=>{const p=S.pl[i],e=v.querySelector(c),L=Math.max(0,Math.round(p.life)),k=[L,p.income,p.tech,p.tech2,p.name,view===i].join('|');if(e._k===k)return;const l0=e._L;e._k=k;e._L=L;e.querySelector('b').textContent=p.name;
  e.querySelector('.dte').innerHTML=[p.tech,p.tech2].filter(Boolean).map(t=>si({fire:'fire',ice:'ice',thunder:'bolt',wind:'wind',dark:'poison'}[t])).join('');
  e.querySelector('u').style.width=Math.min(100,L)+'%';e.querySelector('em').innerHTML=`${si('heart')}${L}`;if(!i||!(S.deg&&S.deg.st))e.querySelector('small').textContent='인컴 +'+p.income;e.classList.toggle('low',L<=30);e.classList.toggle('vw',view===i);
  if(l0!=null&&L<l0){e.classList.remove('hit');void e.offsetWidth;e.classList.add('hit')}});
 const b=$('duoL'),t=view?'내 판 보기':'상대 판 보기';if(b&&b._t!==t){b._t=t;b.innerHTML=`${si(view?'home':'eye')}${t.replace(' 보기','')}`}
 let h=$('duoH');const H=over?null:S.hold,n=H?Math.ceil(H.t):0,x=H?(H.w==='back'?`<b>${n}</b><small>다시 이어져요</small>`:`<b>${n}</b><small>${H.w==='idle'?'상대 앱이 멈췄어요':'상대 연결이 끊겼어요'}<br>${n}초 안에 안 오면 내가 이겨요</small>`):'';
 if(!h&&x){h=document.createElement('div');h.id='duoH';document.querySelector('#game main').append(h)}if(h&&h._x!==x){h._x=x;h.innerHTML=x;h.style.display=x?'':'none'}}
