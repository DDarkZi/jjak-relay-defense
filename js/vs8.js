/* 🎯 v33.7 8인 대전 알아보기 쉽게(회의 docs/meetings/2026-12-23-회의_8인대전v33.7.md). 규칙·수치는 안 바꿈 — 화면과 알림만. 끄기 ?vs8=0
   ① 알림 정리: 같은 새 '접근' 알림이 1분에 40번까지 떠서 진짜 급한 '뚫림'을 덮던 것 → 새마다 처음 한 번, 그 뒤 2분에 한 번, 알림끼리 12초
   ② 둥근 지도: 글자 7px → 11px 이상, 목숨만큼 차오르는 칸, 가운데 내 등수, 빨강=나를 공격 중 · 노랑=내 새가 가 있는 곳, 목숨이 깎이면 번쩍
   ③ 내 공격: 뚫은 만큼 상대 판 위에 '-6'이 튀어 오름(예전 '뚫었어요' 글 알림 대신)
   ④ 탈락 소식에 누가 떨어뜨렸는지 · 마지막 2명 연출(온라인 손님도 봄)
   ⑤ 결과창: 큰 글씨로 등수, 나를 가장 아프게 한 새, 아직 안 끝난 사람은 '생존 중'
   S.sim·스테이지·2인 대전(S.duo)·게임 서버에선 아무것도 안 함. Math.random·게임 값은 건드리지 않음. */
const VS8={on:!/[?&]vs8=0/.test(typeof location!=='undefined'?location.search:''),rep:120,gap:12,keep:2.6,S:null,mute:0};
VS8.ok=()=>!!(VS8.on&&typeof S!=='undefined'&&S&&S.pl&&S.pl.length===8&&!S.sim&&!S.stg&&!S.duo&&!(typeof NET!=='undefined'&&NET.srv));
VS8.st=()=>{if(VS8.S!==S){VS8.S=S;VS8.v={seen:{},low:-99,imp:-99,tip:{},life:S.pl.map(p=>p.life),alive:S.pl.map(p=>p.alive),fl:Array(8).fill(-99),atk:{},dl:S.pl[0].dealt||0,acc:0,accT:-99,esc:{},q:[],by:{},bb:{},rT:0,n:0,cut:0}}return VS8.v};
VS8.no=i=>seatNo(i);
/* 둥근 지도 조각 수와 i번 사람의 조각 자리(4인 대전은 짝수 칸 넷만) */
VS8.n=()=>S.four?4:8;VS8.at=i=>{const q=(i+S.off)%8;return S.four?q>>1:q};VS8.st8=()=>S.four?2:1;
/* 이름: 온라인 친구는 별명, 나머지는 번호 */
VS8.nm=i=>{let k=null;try{k=S.net&&typeof NET!=='undefined'&&NET.nick?NET.nick(i):null}catch(e){}return i===0?'나':k?Array.from(k).slice(0,6).join(''):VS8.no(i)+'번'};
VS8.order=()=>S.pl.filter(p=>!p.off).sort((a,b)=>(b.alive-a.alive)||(b.alive?b.life-a.life:(b.dieT||0)-(a.dieT||0)));
VS8.rank=()=>{const m=S.pl[0];return 1+S.pl.filter(p=>p!==m&&(m.alive?p.alive&&p.life>m.life:p.alive||(p.dieT||0)>(m.dieT||0))).length};

/* ---------- ① 알림 정리 ---------- */
/* 돌려주는 값: null=안 띄움, 글=그 글로 띄움 */
VS8.filter=function(m){const v=VS8.st(),t=S.t;m=String(m);let k=null,out=m;
 if(/^🚨 .* 접근!$/.test(m)){const p=S.pl.find(q=>m.startsWith('🚨 '+q.name+'의 '));const b=p?m.slice(('🚨 '+p.name+'의 ').length,-4):m;k='b:'+b;if(p)out=`🚨 ${VS8.nm(p.id)}의 ${b} 접근!`}
 else if(/^큰 새 출격!/.test(m)){const u=U.find(b=>m.includes(b.n));k='b:'+(u?u.n:m)}
 else if(/번이 떼로 보냈어요!/.test(m))k='f:'+m[0];else if(/^🐝 벌새 떼/.test(m))k='b:벌새떼';else if(/^🦖 화석이|^🔥 불사조가|^🚌 펠리컨/.test(m))k='x:'+m.slice(0,6);else if(/^🏗 철거반장이/.test(m))k='x:철거';
 if(k){if(v.seen[k]!==undefined&&(t-v.seen[k]<VS8.rep)||t-v.low<VS8.gap||t-v.imp<VS8.keep){v.cut++;return null}v.seen[k]=t;v.low=t;return out}
 if(/^❤️ 내 새가/.test(m)){v.cut++;return null}/* ③이 대신 보여 줌 */
 if(/^🚨 뚫림/.test(m)){/* 같은 도움말은 40초에 한 번만: 나머지는 한 줄로 짧게 */const i=m.indexOf('\n💡 ');if(i>0){const tp=m.slice(i);if(t-(v.tip[tp]??-99)<40)out=m.slice(0,i);else v.tip[tp]=t}}
 v.imp=t;return out};
{const _t=toast;toast=function(m){if(VS8.ok()&&$('game').style.display!=='none'){let o=m;try{o=VS8.filter(m)}catch(e){console.error(e)}if(o===null){VS8.mute=performance.now();return}arguments[0]=o;return _t(o)}return _t.apply(this,arguments)};
 /* 안 띄운 '큰 새 출격' 알림의 경보음도 같이 쉼(바로 뒤에 불리는 것만) */
 if(typeof SFX!=='undefined'&&SFX.play){const _p=SFX.play;SFX.play=function(n,a){if(VS8.mute&&n==='alarm'&&!(a&&a.mul)&&performance.now()-VS8.mute<8){VS8.mute=0;return}return _p.apply(this,arguments)}}}

/* ---------- ② 둥근 지도 ---------- */
{const _m=minimap;minimap=function(){const c=$('mm');if(!VS8.ok()){if(c.width!==164){c.width=c.height=164}return _m.apply(this,arguments)}
 if(c.width!==300)c.width=c.height=300;const v=VS8.st(),now=performance.now();if(v.vw===view&&now-v.rT<110)return;v.rT=now;v.vw=view;VS8.draw(c,v,now)}}
VS8.draw=function(c,v,now){const x=c.getContext('2d'),K=c.width/96,cx=48,o=VS8.arw?41.5:46.5,n=15,Q=Math.PI*2/VS8.n(),pu=(Math.sin(now/170)+1)/2;x.setTransform(K,0,0,K,0,0);x.clearRect(0,0,96,96);x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
 const tg=VS8.tgt||{},arc=(a,r0,r1)=>{x.beginPath();x.arc(cx,cx,r1,a+.025,a+Q-.025);x.arc(cx,cx,r0,a+Q-.05,a+.05,true);x.closePath()},
  txt=(s,X,Y,sz,col,lw)=>{x.font=`900 ${sz}px system-ui,"Noto Sans KR",sans-serif`;if(lw!==0){x.lineWidth=2.6;x.strokeStyle='#000';x.strokeText(s,X,Y)}x.fillStyle=col;x.fillText(s,X,Y)};
 for(let i=0;i<8;i+=VS8.st8()){const a=-Math.PI/2+VS8.at(i)*Q,m=a+Q/2,p=S.pl[i],cs=Math.cos(m),sn=Math.sin(m),L=Math.max(0,Math.min(1,p.life/100)),at=p.alive&&i&&v.atk[i]&&S.t-v.atk[i]<1.5,my=p.alive&&tg[i],bd=at||my||(i&&view===i),R3=S.four?29.5:bd?37.5:32,X=cx+R3*cs,Y=cx+R3*sn+(S.four&&bd?(sn>0?3:5.5):0);
  arc(a,n,o);x.fillStyle=p.alive?'#1D1B2C':'#0b0a14';x.fill();
  if(p.alive&&L>0){arc(a,n,n+(o-n)*L);x.globalAlpha=view===i?.9:.55;x.fillStyle=p.color;x.fill();x.globalAlpha=1}
  /* v44 위험한 사람(목숨 40 아래)은 조각 전체가 빨갛게 숨쉼: 누가 위험한지 한눈에 */if(p.alive&&p.life<40){arc(a,n,o);x.globalAlpha=.3+.4*pu;x.fillStyle='#EF4444';x.fill();x.globalAlpha=1}
  if(p.alive&&S.t-v.fl[i]<.7){arc(a,n,o);x.fillStyle='#ffffffcc';x.fill()}
  arc(a,n+.8,o-.8);x.lineWidth=view===i?2.8:1.4;x.strokeStyle=view===i?'#fff':'#000';x.stroke();
  /* 번호표는 지금 얽힌 사람만: 빨강=나를 공격 중(깜빡), 노랑=내 새가 가 있는 곳, 흰색=보고 있는 판. 나머지는 목숨만 크게(숫자가 바글바글하다는 회의 지적) */
  if(bd){let s=String(VS8.no(i)),nk=null;try{nk=S.net&&typeof NET!=='undefined'&&NET.nick?NET.nick(i):null}catch(e){}if(nk)s=Array.from(nk)[0];
  const bx=S.four?X:cx+21.8*cs,by=S.four?Y-12.5:cx+21.8*sn;/* 네 조각은 넓어서 번호표를 숫자 위에 */x.beginPath();x.arc(bx,by,at?6.3+pu*1.2:6.3,0,7);x.fillStyle=!p.alive?'#2a2838':at?'#EF4444':my?'#FFD23F':'#d9d6ee';x.fill();x.lineWidth=1.3;x.strokeStyle='#000';x.stroke();txt(s,bx,by+.6,11.6,!p.alive?'#6b6780':at?'#fff':'#1D1B2C',0)}
  if(!p.alive){x.strokeStyle='#6b6780';x.lineWidth=3;x.beginPath();x.moveTo(X-4,Y-4);x.lineTo(X+4,Y+4);x.moveTo(X+4,Y-4);x.lineTo(X-4,Y+4);x.stroke()}
  /* v35.4 다친 사람만 숫자(심사 12-24: 100이 여덟 개 붙어 읽힘). 꽉 찬 조각 = 100 */else if(!i||p.life<99.5)txt(i?Math.max(0,Math.round(p.life)):'나',X,Y+.6,(bd?(p.life>=99.5?11.6:12):13.5)+(S.four&&i?2:0),!i?'#FFD23F':p.life<30&&!S.four?'#FF8A8A':'#fff')}
 if(VS8.arw)VS8.arrows(x,cx,Q,v,pu);
 x.beginPath();x.arc(cx,cx,n-1.2,0,7);x.fillStyle='#14123a';x.fill();if(view)txt('내 판',cx,cx+.6,11.6,'#7dd3fc');else txt(VS8.rank()+'등',cx,cx+.6,13.5,'#FFD23F')};
/* v37 바깥 테두리 화살표(제미나이 둘 다 '공격 방향이 안 보인다'): 노랑 = 내 새가 가는 쪽, 빨강 = 지금 나에게 오는 쪽(맞는 동안만). 끄기 ?arw=0 */
VS8.arw=!/[?&]arw=0/.test(location.search);
VS8.arrows=function(x,cx,Q,v,pu){const me=S.pl[0];if(!me||!me.alive)return;const mid=i=>-Math.PI/2+VS8.at(i)*Q+Q/2,R=45,go=(i,j,col,w)=>{let a=mid(i),b=mid(j);while(b<=a)b+=Math.PI*2;a+=.2;b-=.02;const h=.17,dr=(c,W,H)=>{x.strokeStyle=x.fillStyle=c;x.lineWidth=W;x.lineCap='round';x.beginPath();x.arc(cx,cx,R,a,b-h);x.stroke();const P=(r,t)=>[cx+r*Math.cos(t),cx+r*Math.sin(t)],q=[P(R-H,b-h-.02),P(R+H*.62,b-h-.02),P(R-H*.15,b+(H>4?.05:0))];x.beginPath();q.forEach((p,k)=>x[k?'lineTo':'moveTo'](p[0],p[1]));x.closePath();x.fill();if(H>4){x.lineWidth=1.4;x.stroke()}};x.lineJoin='round';dr('#000',w+2.4,5.2);dr(col,w,3.9)};
 const n=nextAlive(0);let k=null;for(let d=1;d<8;d++){const j=(8-d)%8;if(S.pl[j].alive){k=j;break}}
 if(k&&S.pl.some((p,i)=>i&&p.alive&&v.atk[i]&&S.t-v.atk[i]<1.5)){x.globalAlpha=.6+.4*pu;go(k,0,'#EF4444',2.6);x.globalAlpha=1}if(n)go(0,n,'#FFD23F',2.6)};
/* 가운데(지름 32px)를 누르면 내 판으로: 예전엔 가운데 8px만 눌려서 엉뚱한 판이 열렸음 */
{const c=$('mm');if(c)c.addEventListener('pointerdown',e=>{if(!VS8.ok())return;const r=c.getBoundingClientRect(),d=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)/r.width*96;if(d>16)return;e.stopImmediatePropagation();if(!S.pl[0].alive)return toast('내 진영은 탈락했어요');view=0;sel=null;insp=null;ui()},true)}

/* ---------- ③ 내 공격이 뚫은 만큼 ---------- */
VS8.pop=function(txt,big){const L=$('lane');if(!L||L.style.display==='none')return;let f=$('vsF');if(!f){f=document.createElement('b');f.id='vsF';L.append(f)}f.textContent=txt;f.className='';void f.offsetWidth;f.className='on'+(big?' vsb':'');L.classList.remove('vshit');void L.offsetWidth;L.classList.add('vshit')};
/* ---------- ④ 탈락 소식·마지막 2명 ---------- */
{const _e=escape;escape=function(p,u){if(!VS8.ok()||!p||!u)return _e.apply(this,arguments);const l=p.life,al=p.alive,r=_e.apply(this,arguments);try{if(al&&p.life<l&&u.owner!==p.id){const v=VS8.st();(v.kb=v.kb||{})[p.id]=u.mig?-1:u.owner;if(p.id===0){const k=u.src||u.bp.id,d=l-p.life;v.bb[k]=(v.bb[k]||0)+d;const q=v.by[k]||(v.by[k]={});if(!u.mig)q[u.owner]=(q[u.owner]||0)+d}}}catch(e){console.error(e)}return r}}
{const _n=newsBird;newsBird=function(t){if(VS8.ok()&&/진영 탈락/.test(String(t)))return;/* 아래 VS8.tick이 더 자세히 알려 줌 */return _n.apply(this,arguments)};VS8.news=_n}
VS8.out=function(v,d,n){if(n<2)return;const me=S.pl[0];
 if(n===2&&me.alive&&!S.spec){const f=S.pl.find(p=>p.alive&&p.id);v.q=[];if(NEWS)newsEnd();if(typeof stgBan==='function')stgBan('마지막 2명!',`${si('heart')} 나 ${Math.round(me.life)} <em>대</em> ${si('heart')} ${VS8.esc(VS8.nm(f.id))} ${Math.round(f.life)}`);try{sfx('start');haptic([60,40,120])}catch(e){}return}
 v.q.push(d)};
VS8.esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
VS8.say=function(v){if(!v.q.length||NEWS||over)return;const ds=v.q;v.q=[];const n=S.pl.filter(p=>p.alive).length,k=v.kb&&ds.length===1?v.kb[ds[0]]:undefined;let t;
 if(ds.length>1)t=`${ds.map(VS8.nm).slice(0,3).join('·')} 탈락! 남은 ${n}명`;else if(k===0)t=`내 새가 ${jo(VS8.nm(ds[0]),'을','를')} 떨어뜨렸어요! 남은 ${n}명`;else if(k>0)t=`${jo(VS8.nm(k),'이','가')} ${jo(VS8.nm(ds[0]),'을','를')} 떨어뜨림! 남은 ${n}명`;else t=`${VS8.nm(ds[0])} 탈락! 남은 ${n}명`;
 VS8.news(t)};
/* 화면 한 번 그릴 때마다: 바뀐 것만 찾아 연출(온라인 손님도 받은 값만으로) */
VS8.tick=function(){const g=$('game');const ok=VS8.ok();if(g.classList.contains('vs8')!==ok)g.classList.toggle('vs8',ok);if(!ok)return;const v=VS8.st(),t=S.t,me=S.pl[0];if(t===v.t)return;v.t=t;
 if(S.net==='guest'){S.dealt=me.dealt||0;S.kills=me.kills||0}/* 손님 화면의 '준 피해'가 늘 0이던 것 */
 const dead=[];for(let i=0;i<8;i++){const p=S.pl[i];if(S.four&&i&1)continue;/* 4인: 빈 자리를 '탈락'으로 세던 것 */if(p.life<v.life[i])v.fl[i]=t;v.life[i]=p.life;if(!p.alive&&v.alive[i]){v.alive[i]=false;if(i)dead.push(i)}else if(p.alive)v.alive[i]=true}
 if(dead.length){const n=S.pl.filter(p=>p.alive).length;dead.forEach(d=>VS8.out(v,d,n))}VS8.say(v);
 if(t-(v.sT??-9)>=.2){v.sT=t;VS8.tgt=me.alive?laneTargets():{};if(me.alive&&(S.net!=='guest'||view===0))for(const u of me.units)if(u.owner>0&&u.owner<8)v.atk[u.owner]=t}
 if(t-(v.fT??-9)>=2){v.fT=t;const h=document.querySelector('.side').offsetHeight;if(h!==v.fH){v.fH=h;laneFit()}}/* 작은 폰에서 조합 스킬 칸이 상대 판에 가리던 것 */
 const d=(me.dealt||0)-v.dl;if(d>0){v.dl=me.dealt;v.acc+=d}if(v.acc>=.5&&t-v.accT>=.8){v.accT=t;const k=Math.round(v.acc);v.acc=0;VS8.pop('-'+k,k>=8)}};
{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{VS8.tick()}catch(e){console.error(e)}return r}}

/* ---------- ⑤ 결과창 ---------- */
/* 12-24: 칸 6개 → 5개(막은 새 뺌), 글자 키움. 아직 안 끝난 사람은 등수 대신 '생존', 끝 칸에 남은 목숨 */
{const _p=specEnd;specEnd=function(w){const r=_p.apply(this,arguments);try{if(VS8.ok()){$('end').classList.add('vsd');$('end').classList.remove('vsr');$('eT').innerHTML=si('trophy');if(w)$('eH').textContent=(w.id?String(w.name).replace(/^\d+번 *[^가-힣A-Za-z0-9]*/,''):'내')+' 우승!';$('eP').innerHTML=`나는 <b class="vsm">${VS8.rank()}등</b> · ${VS8.esc(fmt(S.pl[0].dieT||S.t))} 버팀`}}catch(e){console.error(e)}return r}}
{const _r=resultUI;resultUI=function(){if(!VS8.ok())return _r.apply(this,arguments);const e=$('eres');if(!e)return;const L=VS8.order(),fin=L.filter(p=>p.alive).length<2;
 e.innerHTML='<table class="vst"><tr><th>등수</th><th>진영</th><th>피해</th><th>인컴</th><th>'+(fin?'시간':'목숨')+'</th></tr>'+L.map((p,i)=>`<tr class="${p.id?'':'me'}${p.alive&&fin?' win':''}"><td>${p.alive&&!fin?'<span class="vsl">생존</span>':i<3?`<i class="rk r${i+1}">${i+1}</i>`:i+1}</td><td class="nm"><u style="background:${p.color}">${VS8.no(p.id)}</u>${VS8.esc(String(p.name).replace(/^\d+번 *[^가-힣A-Za-z0-9]*/,''))}</td><td>${Math.round(p.dealt||0)}</td><td>+${p.income}</td><td>${p.alive?`<span class="vsh">${si('heart')}${Math.max(1,Math.round(p.life))}</span>`:fmt(p.dieT||S.t)}</td></tr>`).join('')+'</table>'}}
{const _f=finish;finish=function(win){$('end').classList.remove('vsr','vsd');const r=_f.apply(this,arguments);try{if(!VS8.ok())return r;$('end').classList.add('vsd');const v=VS8.st(),me=S.pl[0],n=S.pl.filter(p=>p.alive).length;if(!win&&!me.alive){$('eH').innerHTML=`${si('skull')} ${VS8.rank()}등!`;$('end').classList.add('vsr')}
  const kc=Object.keys(v.bb).sort((a,b)=>v.bb[b]-v.bb[a])[0],b=kc&&UB[kc];let h=`${VS8.esc(fmt(S.t))} 버팀 · 총 ${Math.round(me.earn||0).toLocaleString()}G`;
  if(b&&!win){const q=v.by[kc]||{},w=Object.keys(q).sort((a,c)=>q[c]-q[a])[0];let im='';try{im=stgBI(kc)}catch(e){}h+=`<span class="vsW">${im}<span>가장 아팠던 새<b>${VS8.esc(b.n)} -${Math.round(v.bb[kc])}</b>${w!==undefined?`<small>${VS8.esc(jo(VS8.nm(+w),'이','가'))} 보낸 새</small>`:''}</span></span>`}
  $('eP').innerHTML=h;
  const rx=$('recx'),hm=$('home');if(rx&&hm&&rx.nextElementSibling!==null&&rx.compareDocumentPosition(hm)&4)hm.after(rx)/* '다시 도전'이 폰 화면 밖으로 밀리던 것: 기록 보내기를 맨 아래로 */}catch(e){console.error(e)}return r}}
/* 새 판(스테이지 포함)이 시작되면 결과창 모양 이름표를 떼어 다른 모드 결과창에 안 남게 */
{const _st=start;start=function(){const e=$('end');if(e&&e.classList)e.classList.remove('vsr','vsd');return _st.apply(this,arguments)}}
