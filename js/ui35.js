/* 🧾 v35 화면 다듬기 4차(끄기 ?ui35=0, 모양 css/uipol.css 맨 아래 body.u35). uipol.js 다음에 로드
   ① 판 경계: 판 밖 타일을 어둡게, 연보라로 보이던 바위산 판은 회색 돌로
   ② 상점 사진: 메인 화면에서 쉴 때 미리 찍고, 판에서는 보이는 칸부터. 아직이면 이름 첫 글자
   ③ 속성 고르기 카드에 타워·전용 새 그림 ④ 업데이트 뒤 '바뀐 점 3가지' 한 번(저장 SV.wn) ⑤ 광장 머리줄
   규칙·수치·난수는 안 건드림 */
const U35={on:!/[?&]ui35=0/.test(location.search),wn:35,out:[.5,.52,.6],stone:[1.16,1.1,.84]};
(function(){if(!U35.on)return;document.body.classList.add('u35');
 /* ① 판 타일 색: 판 안 타일은 크기 .97, 밖은 1(hex3Theme). 둥지 판은 제 색이 있어 그대로 */
 let bm=[];const _up=ART.update;ART.update=function(a){const r=_up.apply(this,arguments);try{if(S&&!S.sim&&!NEST&&(!bm.length||!bm[0].parent))U35.board(a.view||0)}catch(e){}return r};
 U35.board=v=>{bm=[];Sc.traverse(o=>{if(o.isInstancedMesh&&o.renderOrder===-1&&o.instanceColor)bm.push(o)});const ch=S.stg&&STG_CH[S.stg.d.c],st=((v+(S.off||0))%8)%5===2&&!(ch&&(ch.snow||ch.night)),/* 눈·밤 챕터는 푸른빛이 맞음 */O=U35.out,G=U35.stone;
  bm.forEach(m=>{const M=m.instanceMatrix.array,C=m.instanceColor.array;for(let i=0;i<m.count;i++){const k=Math.hypot(M[i*16],M[i*16+1])<.985?(st?G:null):O;if(k)for(let j=0;j<3;j++)C[i*3+j]*=k[j]}m.instanceColor.needsUpdate=true})};
 /* ①-2 v35.4 바닥 물 빼기(심사 12-24: 주황·붉은 바닥이 타워와 새를 묻음): 짙은 색일수록 회색 쪽으로 섞고 살짝 밝게. 입구·출구 줄(제 색이 있는 칸)은 그대로. 끄기 ?flo=0 */
 U35.flo=/[?&]flo=0/.test(location.search)?0:.52;
 const _h3=ART.update;ART.update=function(){const r=_h3.apply(this,arguments);if(U35.flo&&!U35.fm&&bm.length){const m=U35.fm=bm[0].material,o=m.onBeforeCompile;m.onBeforeCompile=function(q){if(o)o.apply(this,arguments);q.fragmentShader=q.fragmentShader.replace('#include <tonemapping_fragment>',`{vec3 fc=gl_FragColor.rgb;float mx=max(fc.r,max(fc.g,fc.b)),mn=min(fc.r,min(fc.g,fc.b)),sa=mx>.001?(mx-mn)/mx:0.;float wr=smoothstep(.0,.25,fc.r-fc.g);float k=${U35.flo.toFixed(2)}*smoothstep(.35,.8,sa)*(.45+.55*wr)+.2*smoothstep(.28,.5,fc.r-fc.g)*step(.6,sa);
#ifdef USE_COLOR
k*=1.-smoothstep(.12,.3,max(vColor.r,max(vColor.g,vColor.b))-min(vColor.r,min(vColor.g,vColor.b)));
#endif
float lm=dot(fc,vec3(.36,.5,.14));gl_FragColor.rgb=mix(fc,vec3(lm)*mix(vec3(1.02,1.,.94),vec3(1.08,.99,.8),wr),k);}
#include <tonemapping_fragment>`)};m.customProgramCacheKey=()=>'u35flo';m.needsUpdate=true}return r};
 /* ② 사진 */
 const item=k=>k[0]==='u'?UB[k.slice(2)]:TB[k.slice(2)],shot=k=>{if(!DXC['s_'+k])try{thumbOne(k)}catch(e){DXC['s_'+k]=''}return DXC['s_'+k]};
 const put=k=>{const x=item(k),p=DXC['s_'+k],i=x&&x.el&&x.el.querySelector('i');if(i&&p){i.innerHTML=`<img src="${p}" alt="">`;x.el.classList.add('pic')}};
 const ph=()=>[...T,...U].forEach(x=>{const i=x.el&&x.el.querySelector('i');if(i)i.dataset.ph=[...x.n][0]});ph();
 let f=0;const _t=shopThumbTick;shopThumbTick=function(){if(!SHQd){_t();if(!SHQd)return}
  for(let i=SHQ.length;i--;)if(DXC['s_'+SHQ[i]]!==undefined)put(SHQ.splice(i,1)[0]);
  /* v35.3 지금 눈에 보이는 칸(내린 자리 기준)이 먼저, 안 보이는 칸은 네 프레임에 하나, 카드를 누르고 있으면 쉼 → 시작 직후 버벅임을 줄임 */
  if(!SHQ.length||U35.hold||(!augOn&&!(S.cdn>0)&&S.t>4&&f++%2))return;let j=SHQ.findIndex(k=>{const x=item(k),e=x&&x.el;if(!e||!e.offsetParent)return false;const q=e.parentNode,y=e.offsetTop-(q.offsetTop||0)-(e.offsetParent===q?-q.offsetTop:0)-q.scrollTop;return y>-40&&y<q.clientHeight});if(j<0&&f%8>1)return;const k=SHQ.splice(j<0?0:j,1)[0];shot(k);put(k)};
 for(const i of ['shB','shU']){const e=$(i);e.addEventListener('pointerdown',()=>{U35.hold=1});for(const k of ['pointerup','pointercancel','pointerleave'])e.addEventListener(k,()=>{U35.hold=0})}
 /* 메인 화면에서 쉴 때만 한 장씩(판·창이 열리면 멈춤) */
 const idle=window.requestIdleCallback?g=>requestIdleCallback(g,{timeout:700}):g=>setTimeout(g,60);let wq=null;
 const warm=()=>{if(!wq)wq=[...T.filter(t=>!t.tech&&!t.combo&&!t.hidden).map(t=>'t_'+t.id),...U.filter(u=>!u.hidden).slice(0,6).map(u=>'u_'+u.id),...T.filter(t=>t.tech&&!t.combo).map(t=>'t_'+t.id)];if(S&&!over)return;
  while(wq.length&&DXC['s_'+wq[0]]!==undefined)wq.shift();if(!wq.length)return;if(!document.hidden&&$('lmodes')&&$('lmodes').offsetParent)shot(wq.shift());setTimeout(()=>idle(warm),220)};U35.warm=warm;
 if(typeof WebGLRenderingContext!=='undefined')addEventListener('load',()=>setTimeout(()=>idle(warm),2500));
 /* 빈 자리(data-pk)를 한 프레임에 한 장씩 채움 */
 const slot=k=>DXC['s_'+k]?`<img src="${DXC['s_'+k]}" alt="">`:`<q data-pk="${k}">${[...item(k).n][0]}</q>`;let run=0;
 const fill=()=>{const q=document.querySelector('#aug q[data-pk],#wn q[data-pk]');if(!q){run=0;return}const k=q.dataset.pk,p=shot(k);if(p){const m=new Image();m.alt='';m.src=p;q.replaceWith(m)}else q.removeAttribute('data-pk');requestAnimationFrame(fill)};
 const go=()=>{if(!run){run=1;requestAnimationFrame(fill)}};
 /* ③ 속성 카드: 대표 타워 2개만 크게(v35.1, 4개는 빽빽하다는 심사) */U35.rep={fire:['ember','sun'],ice:['frost','cryo'],thunder:['static','tesla'],wind:['wind','tornado'],dark:['flytrap','skunk']};
 const _a=augOpen;augOpen=function(){const r=_a.apply(this,arguments);try{const b=[...document.querySelectorAll('#aug .augw:not(.stgcd) .augc')];b.forEach(c=>{const t=TECH[c.dataset.k],p=c.querySelector('p'),m=c.querySelector('em:not(.cb)');if(!t||!p||p.classList.contains('u35p'))return;p.className='u35p';const R=U35.rep[c.dataset.k]||t.t.slice(0,2);p.innerHTML=R.map(i=>`<span>${slot('t_'+i)}<b>${TB[i].n}</b></span>`).join('')+`<small>타워 ${t.t.length-R.length}개 더</small>`;
   if(m){m.classList.add('u35b');m.innerHTML=`${slot('u_'+t.u)}<span><s>전용 새</s>${UB[t.u].n}</span>`}});if(b.length)go()}catch(e){console.error(e)}return r};
 /* ④ 바뀐 점 3가지: 전에 해 본 사람에게만, 메인 화면에서 한 번 */
 const old=SV.wn!==U35.wn&&(SV.wins>0||SV.coins>0||!!SV.tut||Object.keys(SV.stg||{}).length>0);if(!old)SV.wn=U35.wn;
 U35.news=()=>{let hp='';try{hp=hrPic('crow')}catch(x){}let e=$('wn');if(e)e.remove();e=document.createElement('div');e.id='wn';const R=(p,t,s)=>`<li>${p}<div><b>${t}</b><small>${s}</small></div></li>`;
  e.innerHTML=`<div role="dialog" aria-label="바뀐 점"><button class="wnx" aria-label="닫기">${si('close')}</button><h2>바뀐 점 3가지</h2><ul>${R(`<i>${hp?`<img src="${hp}" alt="">`:si('hay')}</i>`,'스테이지에 영웅','단추를 누르면 새가 몰린 곳으로 날아가요. 1-2부터 만나요.')}${R('<i style="background-image:url(assets/ui/mode/duo.webp)"></i>','2인 대전','한 명과 1대1로 겨뤄요. 황금알을 내 쪽으로 끌어와요.')}${R(`<i>${slot('u_chick')}</i>`,'새 그림','예전 그림은 일시정지 창에서 ‘새로 그린 새’를 끄면 돌아와요.')}</ul><button class="wnk">알겠어요</button></div>`;
  const x=()=>{e.remove();removeEventListener('keydown',k)},k=v=>{if(v.key==='Escape')x()};addEventListener('keydown',k);e.onclick=v=>{if(v.target===e||v.target.closest('button'))x()};document.body.append(e);SV.wn=U35.wn;svSave();go()};
 if(old&&!/[?&](room|plaza|net)=/.test(location.search))addEventListener('load',()=>setTimeout(()=>{const m=$('lmodes');if(SV.wn===U35.wn||(S&&!over)||!m||!m.offsetParent||[...document.querySelectorAll('.ovl')].some(o=>o.offsetParent||getComputedStyle(o).display!=='none'))return;U35.news()},1100));
 /* ⑤ 광장 머리줄: 이름판·X를 다른 창과 같게, 상태는 아랫줄 알약으로. 말풍선 표정이 지워지던 것도 고침 */
 const X=$('pzx');if(X){X.textContent='✕';X.classList.add('x30');X.setAttribute('aria-label','닫기')}
 const _h=pzHead;pzHead=function(){const r=_h.apply(this,arguments);const j=$('pzjn'),e=$('pzn');if(j)j.innerHTML=`${si('home')} 친구 광장 가기`;if(e&&j)e.append(j);return r};
 const _s=pzSay;pzSay=function(b,t,m){const r=_s.apply(this,arguments);if(m)b.bb.classList.add('emo-ok');return r};
 /* ⑥ 전투 화면(v35.1): 아랫줄에 돈·목숨·'다음 할 일'을 크게, 인컴·길·방어는 오른쪽 열로. 2인 대전은 제 화면이 따로 있어 예전 그대로 */
 const B=document.querySelector('#game .bar'),lf=$('lf'),dm=$('dm');if(B&&lf&&dm&&$('ic')){
  const LS0=lf.parentNode,DS=dm.parentNode,up=e=>{while(e&&e.parentNode!==B)e=e.parentNode;return e},I=up($('ic')),PL=up($('pl')),DF=up($('df')),mk=(t,c)=>{const e=document.createElement(t);e.className=c;return e};
  const L=mk('span','lfb'),Si=mk('div','st u35i'),Sp=mk('div','st u35d'),N=mk('button','nxt');N.id='nxt';N.innerHTML='<i></i><span><small></small><b></b></span>';const NI=N.firstChild,NS=N.querySelector('small'),NB1=N.querySelector('b'),ph=b=>{const m=b&&b.el&&b.el.querySelector('i img');return m?m.src:''};L.innerHTML=si('heart');LS0.after(Si);Si.after(Sp);LS0.classList.add('u35o');
  let md=null;const place=du=>{if(md===du)return;md=du;const g=$('game');g.classList.toggle('hud2',!du);if(du){LS0.append(lf);B.append(PL,DF,I);L.remove();N.remove()}else{L.append(lf);B.append(L,N);Si.append(I);Sp.append(PL,DF)}try{laneFit()}catch(e){}};
  const tws=me=>{const a=[];me.grid.forEach((r,y)=>r.forEach((t,x)=>{if(t&&t.bp&&t.bp.id!=='wall')a.push({t,x,y})}));return a};
  /* [글, 종류(go 지금·bad 급함·wait 모으기), 누르면 할 일, {im 그 타워 사진, s 값, tab 가야 할 탭}] */
  U35.next=()=>{const me=S.pl[0],g=me.gold,A=tws(me).filter(q=>q.t.bp.d>0),low=me.life<=30,t1=()=>$('t1').click(),fl=e=>{if(e){e.classList.remove('u35f');void e.offsetWidth;e.classList.add('u35f');setTimeout(()=>e.classList.remove('u35f'),1700)}},pick=b=>()=>{t1();sel=b;insp=null;ui();b.el.scrollIntoView({block:'nearest'});fl(b.el)};
   if(!me.alive||S.spec)return['구경하는 중','wait',null];
   const can=T.filter(t=>t.d>0&&!t.cctv&&techOK(me,t)&&tcost(me,t)<=g).sort((a,b)=>tcost(me,b)-tcost(me,a))[0],u=A.filter(q=>q.t.lv<4&&upc(q.t,me)<=g).sort((a,b)=>b.t.lv-a.t.lv||b.t.bp.c-a.t.bp.c)[0],up2=u&&(()=>{view=0;sel=null;insp={t:u.t,x:u.x,y:u.y};ui();fl(document.querySelector('#game.ispb #ispU')||$('ib'))}),sk=$('skb'),iB=can&&{im:ph(can),s:tcost(me,can)+'G',tab:'t1'},iU=u&&{im:ph(u.t.bp),s:`Lv${u.t.lv}→${u.t.lv+1} ${upc(u.t,me)}G`};
   if(!me.tech)return['첫 속성 고르기','go',()=>augOpen()];
   if(low&&(u||can))return[u?'위험해요! 타워 강화':'위험해요! 타워 짓기','bad',u?up2:pick(can),u?iU:iB];
   if(A.length<4&&can)return['타워 짓기','go',pick(can),iB];
   if(me.skU&&me.skCD<=0&&me.units.length>=5)return['조합 스킬 쓰기','go',()=>fl(sk)];
   if(!me.tech2&&g>=TECH2C)return['둘째 속성 고르기','go',()=>augOpen(),{s:TECH2C+'G'}];
   if(me.tech2&&!me.skU&&g>=SKC)return['조합 스킬 열기','go',()=>fl(sk),{s:SKC+'G'}];
   if(!S.stg&&S.t-(U35.sT||0)>10&&U.some(x=>!x.hidden&&techOK(me,x)&&ucost(me,x)<=g))return['새 보내고 인컴 받기','go',()=>{$('t2').click();fl($('shU'))},{tab:'t2'}];
   if(u&&A.length>=4)return['타워 강화','go',up2,iU];
   if(can)return['타워 더 짓기','go',pick(can),iB];
   const w=!me.tech2&&g>TECH2C*.5?['둘째 속성까지',TECH2C-g]:['타워까지',Math.min(...T.filter(t=>t.d>0&&!t.cctv&&techOK(me,t)).map(t=>tcost(me,t)))-g];return[`${w[0]} ${Math.max(1,Math.ceil(w[1]/10)*10)}G`,'wait',null]};
  U35.duoN=!/[?&]dun=0/.test(location.search);const _as=actSend;actSend=function(p){if(!p)U35.sT=S.t;return _as.apply(this,arguments)};
  let act=null,nT=0,nW=0,S0=null;N.onclick=()=>{if(act&&S&&!over){haptic(8);act();nT=0}};
  const _hd=hud;hud=function(){const r=_hd.apply(this,arguments);if(!S||S.sim)return r;if(S0!==S){S0=S;U35.sT=0;nT=0}/* v35.9 1대1에도 '다음 할 일'(목숨은 위 이름판에 있어 여기선 숨김) */place(!!S.duo&&!U35.duoN);$('game').classList.toggle('dun',!!S.duo&&U35.duoN);if(S.duo&&!U35.duoN)return r;const n=performance.now();if(n-nT<250)return r;nT=n;
   const me=S.pl[0],m=S.stg&&S.stg.l0||100,q=Math.max(0,Math.min(1,me.life/m));L.style.setProperty('--q',(q*100).toFixed(0)+'%');L.classList.toggle('low',me.life<=30);
   try{const x=U35.next();act=x[2];const o=x[3]||{},b=NB1,ns=o.s||'다음 할 일';if(NS.textContent!==ns)NS.textContent=ns;if(N._im!==(o.im||'')){N._im=o.im||'';NI.innerHTML=o.im?`<img src="${o.im}" alt="">`:'';nW=0}N.setAttribute('aria-label','다음 할 일: '+x[0]);['t1','t2'].forEach(k=>$(k).classList.toggle('u35t',o.tab===k&&!$(k).classList.contains('on')));const c='nxt '+x[1];if(b.textContent!==x[0]||nW!==innerWidth){nW=innerWidth;b.textContent=x[0];N.className=c;if(b.scrollWidth>b.parentNode.clientWidth)N.classList.add('sm')}else if(!N.classList.contains(x[1]))N.className=c+(N.classList.contains('sm')?' sm':'')}catch(e){console.error(e)}return r};
  /* 상대 판 제목: 번호는 크게, 이름은 다음 줄에(잘리던 것) */
  const _lp=lanePanel;lanePanel=function(){const r=_lp.apply(this,arguments);if(S&&!S.duo){const e=$('lanet'),h=e._h;if(h!==U35.lh){U35.lh=h;const k=/^🎯 (\d+번) ?(.+)$/.exec(h||'');if(k){e.innerHTML=`<b>${k[1]}</b><i>${typeof emoHtml==='function'&&emoHtml(k[2])||k[2]}</i>`}laneFit()}}return r};
  const _lf=laneFit;laneFit=function(){const r=_lf.apply(this,arguments);if(S&&!S.duo&&md===false){const c=$('lanec'),w=$('lane'),m=document.querySelector('#game main'),sd=document.querySelector('#game .side');if(c&&c.style&&w&&w.offsetHeight){const h=Math.max(56,Math.min(210,m.clientHeight-sd.offsetHeight-(w.offsetHeight-c.offsetHeight)-22));c.style.height=h+'px';c.height=h*2;/* 너무 작으면 못 읽으니 숫자만(심사 12-24) */c.style.display=h<84?'none':''}}return r}}
})();
