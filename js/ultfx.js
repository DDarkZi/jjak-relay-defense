/* 💥 v37.0 필살기·조합 스킬의 '큰 순간' 다듬기(제미나이 보고서 12-24: 특수효과 4.6·영웅 4.9). 끄기 ?ufx=0. 그림만 바꿈(판의 숫자·난수는 그대로).
   밝은 바닥 + 밝은 효과 + 밝은 새가 서로 묻히던 것이 가장 큰 문제 → ① 그 순간 바닥만 어둡게(새·타워·효과는 그대로 밝음) ② 새를 가리던 노란 원을 새 발밑에서 퍼지는 충격파로
   ③ 청소기는 빨아들이는 소용돌이 ④ 큰 글자는 영웅 얼굴 위로 비킴 ⑤ 조합 스킬 문양은 판 가운데가 아니라 새 떼 발밑에. birdfx.js의 조각 상자를 하나 더 써서 그리기 1번 */
const UFX=(function(){const X=typeof BFM!=='undefined'&&BFM,U={on:!!(X&&X.on)&&!/[?&]ufx=0/.test(location.search),stat:{}};if(!U.on)return U;
 const PI=Math.PI,{pa,star,INK}=X.H,C={},L=[],add=(n,f)=>{C[n]=L.length;L.push(f)},T=X.T,rr=X.rr;
 add('dim',g=>{const q=g.createRadialGradient(0,0,.1,0,0,1.08);q.addColorStop(0,'rgba(255,255,255,.62)');q.addColorStop(.45,'rgba(255,255,255,.95)');q.addColorStop(.75,'rgba(255,255,255,.8)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(-1.1,-1.1,2.2,2.2)});
 /* 짚이 쓸려 나간 듯 뾰족한 충격파(가운데는 뚫려 있음) */
 const hole=(g,f)=>{g.globalCompositeOperation='destination-out';f();g.globalCompositeOperation='source-over'},sh=(n,R,r,j)=>star(n,R,r).map((p,i)=>{const k=1+((i*37)%7-3)*(j||0);return[p[0]*k,p[1]*k]});
 add('spike',g=>{pa(g,sh(18,.98,.7,.018),INK,0);pa(g,sh(18,.93,.67,.018),'#fff',0);pa(g,sh(18,.8,.6,.018),'#ffe9a8',0);hole(g,()=>{pa(g,sh(18,.72,.55,.02),'#000',0)});g.lineWidth=.035;g.strokeStyle=INK;const P=sh(18,.72,.55,.02);g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));g.closePath();g.stroke()});
 /* 고무가 튕기는 물결 충격파 */
 const wav=(g,n,R,a)=>{g.beginPath();for(let i=0;i<=120;i++){const t=i/120*2*PI,r=R+Math.abs(Math.sin(t*n/2))*a;g[i?'lineTo':'moveTo'](Math.cos(t)*r,Math.sin(t)*r)}g.closePath()};
 add('wave',g=>{g.fillStyle=INK;wav(g,14,.86,.12);g.fill();g.fillStyle='#fff';wav(g,14,.81,.12);g.fill();g.fillStyle='#ffd0e4';wav(g,14,.7,.1);g.fill();hole(g,()=>{wav(g,14,.6,.09);g.fill()});g.lineWidth=.04;g.strokeStyle=INK;wav(g,14,.6,.09);g.stroke()});
 /* 만화 집중선 */
 add('rays',g=>{for(let i=0;i<20;i++){const a=i/20*2*PI+((i*13)%5)*.025,r=.42+((i*29)%9)*.025,w=.046+((i*17)%5)*.014;g.save();g.rotate(a);pa(g,[[r,0],[1.05,-w-.018],[1.05,w+.018]],INK,0);pa(g,[[r+.09,0],[1.05,-w],[1.05,w]],'#fff',0);g.restore()}});
 /* 빨아들이는 소용돌이: 굵은 팔 넷이 안으로 감김 */
 add('vort',g=>{const arm=(o,w,c)=>{g.fillStyle=c;g.beginPath();const N=40;for(let i=0;i<=N;i++){const t=i/N,a=o+t*3.5,r=.98-t*.8,k=w*Math.sin(Math.min(1,t*1.25+.05)*PI*.75+.35);g[i?'lineTo':'moveTo'](Math.cos(a)*(r+k),Math.sin(a)*(r+k))}for(let i=N;i>=0;i--){const t=i/N,a=o+t*3.5,r=.98-t*.8,k=w*Math.sin(Math.min(1,t*1.25+.05)*PI*.75+.35);g.lineTo(Math.cos(a)*(r-k),Math.sin(a)*(r-k))}g.closePath();g.fill()};for(let i=0;i<4;i++)arm(i*PI/2,.125,INK);for(let i=0;i<4;i++){arm(i*PI/2,.085,'#fff')}});
 let G=null;const NV=0x120c2e;
 function init(){if(G)return;const n=3,s=256,cv=document.createElement('canvas');cv.width=cv.height=n*s;const g=cv.getContext('2d');L.forEach((f,i)=>{g.save();g.beginPath();g.rect((i%n)*s,((i/n)|0)*s,s,s);g.clip();g.translate((i%n+.5)*s,(((i/n)|0)+.5)*s);g.scale(s*.45,s*.45);g.lineJoin=g.lineCap='round';try{f(g)}catch(e){console.error('ultfx',i,e)}g.restore()});const t=new THREE.CanvasTexture(cv);t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;G=X.sys(20,0,t,n);G.m.name='ufxG';G.m.renderOrder=1.5;X.S2.push(G);U.G=G}
 const P=(k,x,y,z,o)=>{init();return X.put(G,C[k],x,y,z,Object.assign({f:1},o))};U.P=P;
 /* 바닥만 어둡게 */
 U.dim=(x,y,o)=>{o=o||{};if(!(o.l<.5))U.qt=S.t+Math.min(1,o.l||.9);/* 큰 순간엔 새 체력 줄 숨김(심사 2곳 모두 '줄이 그림을 가린다') */U.stat.dim=(U.stat.dim||0)+1;return P('dim',x,y,.062,{w:o.w||13,l:o.l||.9,a:o.a||.68,c:o.c||NV,fin:.08,fi:.6,d:o.d||0})};
 /* 새 떼 가운데(보낼 새가 없으면 판 가운데) */
 U.mid=()=>{const p=S.pl[view],A=p.units.filter(u=>u.hp>0&&u.y>-.5),W=COLS+.5;if(!A.length)return[W/2,BH/2];let x=0,y=0;A.forEach(u=>{x+=u.x;y+=BH-u.y});return[Math.max(2.1,Math.min(W-2.1,x/A.length)),Math.max(3,Math.min(BH-2.6,y/A.length))]};
 /* 색을 하얀 쪽으로 옅게 */U.tint=c=>{const m=v=>Math.round(v+(255-v)*.5);return m(c>>16&255)<<16|m(c>>8&255)<<8|m(c&255)};
 const COL={crow:0xfbbf24,tube:0xf472b6,vac:0x38bdf8};
 /* 영웅 필살기: 노란 원 → 발밑 충격파 */
 if(typeof hrRing==='function'){const _r=hrRing;hrRing=function(x,y,R,k){const h=hrSt();if(!h||!X.on||S.sim)return _r(x,y,R,k);U.stat.hr=(U.stat.hr||0)+1;X.iso(()=>{const X0=x,Y=BH-y,c=k?0xfb923c:COL[h.k];if(!k)U.dim(X0,Y,{w:R*4.6,l:.85});P('rays',X0,Y,.075,{w:R*2.9,w0:.5,l:.42,c,a:.95,fi:.5});P(h.k==='tube'?'wave':'spike',X0,Y,.085,{w:R*2.35,w0:.18,l:.6,c,fi:.55,vr:h.k==='tube'?.8:.35});if(!k)P(h.k==='tube'?'wave':'spike',X0,Y,.08,{w:R*1.75,w0:.1,l:.6,d:.13,c:0xffffff,fi:.5,vr:-.5,a:.9});
   for(let i=0;i<10;i++){const a=i*PI/5+.2;T('puff',X0+Math.cos(a)*.7,Y+Math.sin(a)*.5,.2,{vx:Math.cos(a)*R*3.2,vy:Math.sin(a)*R*2.6,dr:3.6,w:.46,w0:.5,w1:1.25,l:.6,d:.04,c:h.k==='tube'?0xffc7de:0xe9cf9a,fi:.45})}})}}
 /* 큰 글자: 얼굴을 가리지 않게 머리 위로(판 위쪽이면 조금만) */
 if(typeof hrBig==='function'){const _b=hrBig,UP={'워이!':1.05,'빵빵!':1.35,'꿀꺽!':.55,'퉤퉤퉤!':.55};hrBig=function(h,t){const up=UP[t],n=(HR.fx||[]).length;const r=_b(up?{x:h.x,y:Math.max(1.15,h.y-up)}:h,t),q=(HR.fx||[])[n];if(q&&q.userData.big)q.userData.bk=/꿀꺽|퉤/.test(t)?1.55:1.35;return r}}
 /* 청소기 소용돌이: 삼키는 동안 발밑에서 돌고, 바람 줄기가 빨려 들어감 */
 let vt=null,wt=0;X.hooks.push((p,d,v)=>{const h=v===0&&typeof hrSt==='function'?hrSt():null,k=h&&h.sk,in1=k&&h.k==='vac'&&k.p<2;
  if(in1&&!vt){U.stat.vac=(U.stat.vac||0)+1;U.dim(h.x,BH-h.y,{w:12,l:1.5,a:.55});vt=P('vort',h.x,BH-h.y,.09,{w:7.4,w0:.35,l:2.4,c:0x7dd3fc,vr:11,fin:.12,fi:.98,pf:()=>[h.x,BH-h.y,.09]})}
  if(vt&&!in1){vt.t=Math.max(vt.t,vt.l*.99);vt=null;if(k&&h.k==='vac'&&k.L.length)P('rays',h.x,BH-h.y,.08,{w:5.6,w0:1.15,w1:.75,l:.5,c:0xbae6fd})}
  if(in1&&(wt-=d)<=0){wt=.045;const a=rr(0,6.28),R=rr(1.9,2.7),x=h.x+Math.cos(a)*R,y=BH-h.y+Math.sin(a)*R*.8;T('streak',x,y,.4,{f:1,to:[h.x,BH-h.y,.5],l:.26,w:.62,h:.26,w1:.35,r:Math.atan2(BH-h.y-y,h.x-x)+PI,c:0xe0f5ff,fi:.9,lo:1})}});
 /* 체력 줄 숨기기: calm.js와 부딪히지 않게 크기로 */
 if(typeof sync3==='function'){const _s=sync3;let was=0;sync3=function(){const r=_s.apply(this,arguments);if(S&&!S.sim){const q=U.qt>S.t&&U.qt-S.t<1.2;if(q||was)um.forEach(m=>{const ud=m.userData;for(const n of['f','bg']){const b=ud['b_'+n]||(ud['b_'+n]=m.getObjectByName(n));if(b)b.scale.y=q?.001:1}});was=q}return r}}
 return U})();
