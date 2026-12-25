/* 👆 v38.0 시험판: 2인 대전에서 판을 밀어 상대 판 보기(사용자 12-25 "스크롤로 1대1 대전 상대방 맵보는건 어때?"). 기본 꺼짐. 켜기 ?swp=1 (또는 ?try=1)
   두 판이 위아래로 이어진 것처럼: 내 판에서 아래로 당기면 위에서 상대 판이 내려오고, 상대 판에서 위로 밀면 내 판으로. 단추(상대 판·위쪽 이름 칸)는 그대로
   3D는 한 번에 한 판만 그리므로, 미는 순간 지금 판을 사진으로 찍어 두고 새 판을 진짜로 그려서 나란히 움직임(그리기 부담 그대로)
   누르기와 구분: 손가락이 12px 넘게 위아래로 가면 밀기, 아니면 손을 뗄 때 원래 누르기(짓기·고르기)를 그대로 보냄. load: duo.js 뒤, net.js 앞. smoke swp */
const SWP={on:/[?&](swp|try)=1/.test(location.search),min:12,go:.2,ms:200,d:null,pass:0};
(function(){if(typeof DUO==='undefined'||!DUO.on||!$('cv')||!$('cv').addEventListener)return;
 const cv=$('cv'),ok=()=>SWP.on&&S&&S.duo&&!S.egw&&!S.sim&&!over&&R&&Cam&&S.pl[0].alive&&S.pl[DUO.opp].alive;
 const shot=()=>{const e=R.domElement,c=document.createElement('canvas');c.width=e.width;c.height=e.height;sync3(0);c.getContext('2d').drawImage(e,0,0);c.className='swpS';return c};/* 그린 바로 뒤에 찍어야 빈 그림이 안 됨 */
 const setV=v=>{view=v;insp=null;if(v)sel=null;try{ui()}catch(e){}duoHud(1);sync3(0)};
 const put=y=>{const d=SWP.d;d.y=y;d.s.style.transform=`translateY(${y}px)`;R.domElement.style.transform=`translateY(${y-d.k*d.H}px)`;d.b.style.transform=`translateY(${d.k>0?y:y+d.H}px)`};
 const clean=()=>{const d=SWP.d;SWP.d=null;R.domElement.style.transform=R.domElement.style.transition='';if(d&&d.s)[d.s,d.b].forEach(e=>e.remove());const g=$('game');if(g)g.classList.remove('swping')};
 /* k=1: 내 판 → 상대 판(아래로 당김), k=-1: 상대 판 → 내 판(위로 밂) */
 const begin=k=>{const d=SWP.d;d.k=k;d.H=cv.clientHeight;d.v0=view;d.sel=sel;d.s=shot();d.b=document.createElement('div');d.b.className='swpB';d.b.innerHTML=k>0?`<span>${si('eye')}상대 판</span><span>${si('home')}내 판</span>`:`<span>${si('eye')}상대 판</span><span>${si('home')}내 판</span>`;cv.append(d.s,d.b);$('game').classList.add('swping');setV(k>0?DUO.opp:0)};
 const finish1=go=>{const d=SWP.d;if(!d||!d.s)return clean();d.end=1;const T=`transform ${SWP.ms}ms ease-out`;[d.s,d.b,R.domElement].forEach(e=>e.style.transition=T);put(go?d.k*d.H:0);setTimeout(()=>{if(SWP.d!==d)return;clean();if(!go&&S&&S.duo){setV(d.v0);if(!d.v0){sel=d.sel;try{ui()}catch(e){}}}else if(go){try{haptic(10)}catch(e){}SV.swpN=(SV.swpN||0)+1;if(SV.swpN<=3)svSave()}tab()},SWP.ms+20)};
 cv.addEventListener('pointerdown',e=>{if(SWP.pass||!ok())return;if(e.isPrimary===false||SWP.d){e.stopImmediatePropagation();return}SWP.d={x:e.clientX,y0:e.clientY,t:performance.now(),id:e.pointerId,S};e.stopImmediatePropagation()},true);
 addEventListener('pointermove',e=>{const d=SWP.d;if(!d||d.end||e.pointerId!==d.id)return;if(!ok()||d.S!==S)return clean();const y=e.clientY-d.y0,x=e.clientX-d.x;
  if(!d.s){if(Math.hypot(x,y)<SWP.min)return;d.mv=1;const k=view?-1:1;if(Math.abs(y)<=Math.abs(x)||y*k<=0)return;d.y0+=k*SWP.min;begin(k);return put(0)}
  const L=[d.lt||0,d.ly||0];d.lt=performance.now();d.ly=y;if(d.lt>L[0])d.vy=(y-L[1])/(d.lt-L[0]);put(d.k>0?Math.max(0,Math.min(d.H,y)):Math.min(0,Math.max(-d.H,y)))});
 const up=e=>{const d=SWP.d;if(!d||d.end||e.pointerId!==d.id)return;if(d.s)return finish1(e.type!=='pointercancel'&&(d.y*d.k>d.H*SWP.go||(d.vy||0)*d.k>.5));SWP.d=null;if(d.mv||e.type==='pointercancel'||performance.now()-d.t>900||!S||over)return;
  /* 그냥 누른 것: 원래 처리로 다시 보냄 */SWP.pass=1;try{cv.dispatchEvent(new PointerEvent('pointerdown',{clientX:d.x,clientY:d.y0,bubbles:true,cancelable:true,pointerId:d.id,isPrimary:true}))}finally{SWP.pass=0}};
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
 /* 판 가장자리 손잡이: 어느 쪽으로 밀면 되는지(세 번 밀고 나면 글은 사라지고 화살표만) */
 const tab=()=>{let e=$('swpT');const on=ok()&&!SWP.d&&!(S.cdn>0)&&!S.hold;if(!on){if(e)e.style.display='none';return}if(!e){e=document.createElement('div');e.id='swpT';cv.parentNode.append(e)}const k=(view?1:0)+((SV.swpN||0)<3?2:0);if(e._k!==k||e.style.display==='none'){e._k=k;e.className=view?'dn':'';e.innerHTML=`<i></i>${k&2?`<span>${view?'위로 밀면 내 판':'당기면 상대 판'}</span>`:''}`;e.style.display=''}};
 SWP.tab=tab;const _h=duoHud;duoHud=function(){const r=_h.apply(this,arguments);try{const g=$('game');if(g)g.classList.toggle('swp',!!(SWP.on&&S&&S.duo&&!S.egw));if(SWP.d&&SWP.d.s&&(over||SWP.d.S!==S))clean();tab()}catch(e){}return r};
 const _f=finish;finish=function(){if(SWP.d)clean();const e=$('swpT');if(e)e.style.display='none';return _f.apply(this,arguments)}})();
