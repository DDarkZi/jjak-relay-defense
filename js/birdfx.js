/* 🎬 v34.4 새 몸짓·능력 이펙트(사용자 12-24 '특수효과 팀도 구성해서 스킬이나 새들의 특수 움직임, 특수 이펙트도 신경 써줘'). 끄기 ?bfx2=0
   규칙은 하나도 안 건드림: 판의 숫자(위치·체력·돈·Math.random)를 읽기만 하고, 그림(메시)의 회전·늘어남·높이와 그림 조각만 바꿈.
   짜임: ① FXA 그림 조각 한 장(8×8칸) ② 조각 상자 두 개(바닥 G·위 T, 그리기 2번) ③ 움직임 MV(새마다 걸음) ④ 발동 보기(앞 장면과 값 비교) ⑤ 능력별 그림 AB
   걸리는 곳: artFx('update')(sync3가 그리기 바로 전에 부름)·popTxt(빗나감 같은 순간). S.sim이면 아무것도 안 함. 조합 스킬·보스 기술은 js/skillfx.js */
/* 붐빔 단계 0~3(js/calm.js가 정함, 없거나 끄면 0): 이펙트 파일이 모두 이것만 읽음 */const calmLv=()=>typeof CALM!=='undefined'&&CALM.on?CALM.lv:0;
const BFM=(function(){
 const PI=Math.PI,INK='#1a1626',q=k=>{try{return new RegExp('[?&]'+k).test(location.search)}catch(e){return false}};
 const X={on:!q('bfx2=0'),RM:false,err:0,cap:{T:240,G:80},stat:{}};
 try{X.RM=matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}
 /* 그림 전용 난수(판의 난수와 따로) */let sd=20261224;const rn=()=>{sd=(sd*48271)%2147483647;return sd/2147483647},rr=(a,b)=>a+(b-a)*rn();X.rr=rr;X.rn=rn;
 /* three.js는 물체를 만들 때마다 Math.random을 씀 → 그림을 그리는 동안만 따로 쓰는 난수로 바꿔 판의 난수 순서를 지킴 */X.iso=f=>{const m=Math.random;Math.random=rn;try{return f()}catch(e){if(X.err++<3)console.error('birdfx',e)}finally{Math.random=m}};
 const cl=(v,a,b)=>v<a?a:v>b?b:v;

 /* ---------- ① 그림 조각: 굵은 외곽선 만화 그림 ---------- */
 const C={},LS=[];const add=(n,f)=>{C[n]=LS.length;LS.push(f)};
 const pa=(g,pts,fill,lw,open)=>{g.beginPath();pts.forEach((p,i)=>i?(p.length>4?g.bezierCurveTo(...p):p.length>2?g.quadraticCurveTo(...p):g.lineTo(p[0],p[1])):g.moveTo(p[0],p[1]));if(!open)g.closePath();if(lw!==0){g.lineWidth=lw||.17;g.strokeStyle=INK;g.stroke()}if(fill){g.fillStyle=fill;g.fill()}};
 const ci=(g,x,y,r,fill,lw,ry)=>{g.beginPath();g.ellipse(x,y,r,ry||r,0,0,7);if(lw!==0){g.lineWidth=lw||.17;g.strokeStyle=INK;g.stroke()}if(fill){g.fillStyle=fill;g.fill()}};
 const ln=(g,pts,col,w)=>{g.beginPath();pts.forEach((p,i)=>i?(p.length>2?g.quadraticCurveTo(...p):g.lineTo(p[0],p[1])):g.moveTo(p[0],p[1]));g.lineWidth=w;g.strokeStyle=col;g.stroke()};
 const star=(n,R,r,o)=>{const a=[];for(let i=0;i<n*2;i++){const t=-PI/2+(o||0)+i*PI/n,k=i%2?r:R;a.push([Math.cos(t)*k,Math.sin(t)*k])}return a};
 const blob=(g,L,fill,lw)=>{L.forEach(c=>{g.beginPath();g.arc(c[0],c[1],c[2]+(lw||.09),0,7);g.fillStyle=INK;g.fill()});L.forEach(c=>{g.beginPath();g.arc(c[0],c[1],c[2],0,7);g.fillStyle=fill;g.fill()})};
 add('puff',g=>{const L=[[-.42,.15,.38],[.4,.2,.36],[0,-.28,.44],[-.1,.3,.42]];blob(g,L,'#fff');g.globalAlpha=.16;ci(g,.1,.36,.4,INK,0,.22);g.globalAlpha=1});
 add('spark',g=>pa(g,[[0,-.95],[.12,-.12,.95,0],[.12,.12,0,.95],[-.12,.12,-.95,0],[-.12,-.12,0,-.95]],'#fff',.16));
 add('burst',g=>{pa(g,star(9,.95,.56),'#fff',.16);pa(g,star(9,.58,.34,.2),'#ffffff',0)});
 add('ring',g=>{g.lineWidth=.3;g.strokeStyle=INK;g.beginPath();g.arc(0,0,.8,0,7);g.stroke();g.lineWidth=.18;g.strokeStyle='#fff';g.beginPath();g.arc(0,0,.8,0,7);g.stroke()});
 add('plus',g=>{const a=.3,b=.86;pa(g,[[-a,-b],[a,-b],[a,-a],[b,-a],[b,a],[a,a],[a,b],[-a,b],[-a,a],[-b,a],[-b,-a],[-a,-a]],'#ffffff',.2);const c=.15,d=.7;pa(g,[[-c,-d],[c,-d],[c,-c],[d,-c],[d,c],[c,c],[c,d],[-c,d],[-c,c],[-d,c],[-d,-c],[-c,-c]],'#22c55e',0)});
 add('swear',g=>{pa(g,star(11,.96,.74).concat([]),'#fff',.14);pa(g,[[-.5,-.35],[-.2,-.1],[-.42,0],[-.15,.36],[-.22,.05],[-.02,-.03]],'#ef4444',0);ln(g,[[.12,-.36],[.02,.34]],INK,.09);ln(g,[[.32,-.36],[.22,.34]],INK,.09);ln(g,[[-.02,-.12],[.42,-.12]],INK,.09);ln(g,[[-.06,.12],[.38,.12]],INK,.09);ln(g,[[.58,-.38],[.56,.1]],'#ef4444',.13);ci(g,.55,.32,.08,'#ef4444',0)});
 add('splat',g=>{const L=[[0,0,.46],[-.5,-.2,.2],[.5,.1,.24],[.15,-.55,.18],[-.3,.5,.2],[.35,.55,.15],[-.72,.2,.11],[.68,-.42,.1]];blob(g,L,'#fff',.08);g.globalAlpha=.6;ci(g,-.14,-.16,.13,'#fff',0);g.globalAlpha=1});
 add('drop',g=>{pa(g,[[0,-.9],[.62,.1,.55,.4],[.4,.85,0,.85],[-.4,.85,-.55,.4],[-.62,.1,0,-.9]],'#fff',.17);g.globalAlpha=.5;ci(g,-.2,.35,.12,INK,0,.2);g.globalAlpha=1});
 add('cup',g=>{ci(g,.6,.12,.26,null,.3);ci(g,.6,.12,.26,null,0);g.lineWidth=.14;g.strokeStyle='#fff';g.beginPath();g.arc(.6,.12,.26,0,7);g.stroke();pa(g,[[-.62,-.38],[.58,-.38],[.46,.72],[.4,.84,.28,.84],[-.32,.84],[-.44,.84,-.5,.72]],'#fff',.17);ci(g,-.02,-.4,.6,'#7c4a21',.14,.17);pa(g,[[-.54,.05],[.5,.05],[.46,.4],[-.5,.4]],'#f97316',0)});
 add('umb',g=>{ln(g,[[0,-.3],[0,.62],[.02,.9,.3,.8]],INK,.24);ln(g,[[0,-.3],[0,.62],[.02,.88,.28,.8]],'#fbbf24',.1);pa(g,[[-.95,.1],[-.85,-.8,0,-.88],[.85,-.8,.95,.1],[.65,-.1,.33,.1],[0,-.1,-.32,.1],[-.65,-.1,-.95,.1]],'#ef4444',.17);pa(g,[[-.32,.08],[-.34,-.5,0,-.86],[.34,-.5,.33,.08],[0,-.1,-.32,.08]],'#fff',0)});
 add('stamp',g=>{g.lineWidth=.2;g.strokeStyle='#fff';g.beginPath();g.arc(0,0,.84,0,7);g.stroke();g.lineWidth=.13;g.strokeStyle='#dc2626';g.beginPath();g.arc(0,0,.84,0,7);g.stroke();g.fillStyle='#fff';g.globalAlpha=.9;g.beginPath();g.arc(0,0,.74,0,7);g.fill();g.globalAlpha=1;g.fillStyle='#dc2626';g.font='900 .74px "Noto Sans KR",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('반려',0,.05)});
 add('shard',g=>{pa(g,[[-.35,-.85],[.55,-.4],[.2,.85],[-.5,.3]],'#7dd3fc',.17);pa(g,[[-.3,-.7],[.1,-.35],[-.1,.3],[-.4,.2]],'#e0f7ff',0)});
 add('bolt',g=>{const P=[[.2,-.95],[-.55,.12],[-.08,.12],[-.3,.95],[.55,-.22],[.08,-.22],[.5,-.95]];pa(g,P,'#fff',.2)});
 add('chip',g=>{pa(g,[[-.7,-.3],[.5,-.5],[.75,.2],[-.45,.5]],'#d9914a',.2);ln(g,[[-.45,-.05],[.45,-.2]],'#8a4f1d',.1)});
 add('note',g=>{ln(g,[[-.35,.55],[-.35,-.65],[.5,-.8],[.5,.35]],INK,.36);ln(g,[[-.35,.55],[-.35,-.65],[.5,-.8],[.5,.35]],'#fff',.17);ci(g,-.52,.58,.24,'#fff',.15,.19);ci(g,.32,.4,.24,'#fff',.15,.19)});
 add('streak',g=>{pa(g,[[-.9,0],[-.2,-.8,.8,-.42],[1.05,0,.8,.42],[-.2,.8,-.9,0]],'#fff',.26)});
 add('feather',g=>{pa(g,[[-.85,.5],[-.6,-.6,.8,-.72],[.6,.5,-.45,.45]],'#fff',.15);ln(g,[[-.95,.62],[-.2,.15,.45,-.4]],INK,.08)});
 add('flame',g=>{pa(g,[[0,-.95],[.15,-.4,.5,-.1],[.85,.5,0,.9],[-.85,.5,-.5,-.15],[-.4,.05,-.28,.05],[-.3,-.5,0,-.95]],'#fff',.17);pa(g,[[0,-.25],[.35,.3,.3,.5],[.1,.8,0,.78],[-.35,.7,-.28,.4],[-.1,.3,0,-.25]],'#fff7c2',0)});
 add('flake',g=>{for(const[w,c]of[[.34,INK],[.15,'#fff']])for(let i=0;i<3;i++){const a=i*PI/3,x=Math.cos(a),y=Math.sin(a);ln(g,[[-x*.85,-y*.85],[x*.85,y*.85]],c,w);for(const s of[-1,1])for(const d of[-.5,.5])ln(g,[[x*.45*s,y*.45*s],[x*.45*s+Math.cos(a+d*1.9)*.3*s,y*.45*s+Math.sin(a+d*1.9)*.3*s]],c,w*.85)}});
 add('spike',g=>{pa(g,[[-.75,.9],[-.55,-.1],[-.3,.4],[-.02,-.95],[.28,.35],[.55,-.25],[.78,.9]],'#a5e8ff',.17);pa(g,[[-.12,.75],[-.02,-.6],[.1,.75]],'#fff',0)});
 add('bubble',g=>{ci(g,0,0,.7,'#fff',.17);g.globalAlpha=.25;ci(g,.12,.14,.48,INK,0);g.globalAlpha=1;ci(g,-.25,-.28,.16,'#fff',0)});
 add('skull',g=>{blob(g,[[0,-.18,.56],[0,.32,.36]],'#fff',.1);ci(g,-.22,-.12,.17,INK,0);ci(g,.22,-.12,.17,INK,0);pa(g,[[0,.08],[.08,.24],[-.08,.24]],INK,0);for(const x of[-.14,0,.14])ln(g,[[x,.42],[x,.62]],INK,.05)});
 add('box',g=>{pa(g,[[-.75,-.2],[.75,-.2],[.68,.8],[-.68,.8]],'#c98b4b',.17);pa(g,[[-.75,-.2],[-.95,-.62],[-.25,-.62],[-.05,-.2]],'#e2ab6c',.13);pa(g,[[.75,-.2],[.95,-.62],[.25,-.62],[.05,-.2]],'#e2ab6c',.13);pa(g,[[-.14,-.18],[.14,-.18],[.14,.45],[-.14,.45]],'#fde68a',0)});
 add('plug',g=>{ln(g,[[0,.4],[.05,.95],[.6,.85]],INK,.28);ln(g,[[0,.4],[.05,.93],[.6,.84]],'#fff',.12);for(const x of[-.25,.25])pa(g,[[x-.09,-.9],[x+.09,-.9],[x+.09,-.4],[x-.09,-.4]],'#e2e8f0',.13);pa(g,[[-.55,-.42],[.55,-.42],[.5,.2],[.3,.52,0,.52],[-.3,.52,-.5,.2]],'#facc15',.17)});
 add('sheet',g=>{pa(g,[[-.55,-.78],[.3,-.78],[.6,-.48],[.6,.8],[-.55,.8]],'#fff',.17);for(const y of[-.3,-.02,.26,.52])ln(g,[[-.32,y],[.36,y]],'#94a3b8',.09)});
 add('coin',g=>{ci(g,0,0,.76,'#facc15',.18);ci(g,0,0,.52,'#fde68a',0);ln(g,[[.24,-.26],[-.1,-.42,-.24,0],[-.1,.42,.26,.24]],'#a16207',.13);ln(g,[[.05,.04],[.28,.04],[.28,.26]],'#a16207',.12)});
 add('crack',g=>{for(const[w,c]of[[.2,INK],[.08,'#5b4636']])for(let i=0;i<7;i++){const a=i*.9+.2,r=.55+.38*((i*37%10)/10);ln(g,[[0,0],[Math.cos(a+.25)*r*.5,Math.sin(a+.25)*r*.5],[Math.cos(a-.08)*r,Math.sin(a-.08)*r]],c,w)}ci(g,0,0,.2,INK,0)});
 add('scorch',g=>{const L=[[0,0,.5],[-.4,.15,.3],[.42,-.1,.3],[.1,.42,.28],[-.1,-.42,.28]];g.globalAlpha=.75;L.forEach(c=>ci(g,c[0],c[1],c[2],'#fff',0));g.globalAlpha=1});
 add('frost',g=>{pa(g,star(8,.94,.6),'#fff',.07);g.globalAlpha=.5;for(let i=0;i<8;i++){const a=i*PI/4;ln(g,[[0,0],[Math.cos(a)*.7,Math.sin(a)*.7]],'#38bdf8',.05)}g.globalAlpha=1});
 add('swirl',g=>{for(const[w,c]of[[.34,INK],[.18,'#fff']])for(const o of[0,PI]){g.beginPath();for(let i=0;i<=26;i++){const t=i/26,a=o+t*4.2,r=.12+t*.74;i?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(Math.cos(a)*r,Math.sin(a)*r)}g.lineWidth=w;g.strokeStyle=c;g.stroke()}});
 add('star',g=>{pa(g,star(5,.9,.42),'#fde047',.18)});
 add('bang',g=>{pa(g,[[-.2,-.92],[.2,-.92],[.12,.3],[-.12,.3]],'#ef4444',.24);ci(g,0,.68,.19,'#ef4444',.22)});
 add('shell',g=>{pa(g,[[-.7,.1],[-.6,-.7,.05,-.8],[.7,-.6,.72,.1],[.42,.45],[.18,.1],[-.1,.5],[-.35,.12]],'#fff7e0',.17)});
 add('anger',g=>{for(const[w,c]of[[.4,INK],[.2,'#ef4444']])for(let i=0;i<4;i++){const a=i*PI/2,co=Math.cos(a),s=Math.sin(a),R=(x,y)=>[x*co-y*s,x*s+y*co];const p=R(.2,-.85),m=R(.22,-.22),e=R(.85,-.2);ln(g,[p,[m[0],m[1],e[0],e[1]]],c,w)}});
 add('zed',g=>{const P=[[-.55,-.6],[.55,-.6],[-.5,.6],[.6,.6]];ln(g,P,INK,.46);ln(g,P,'#fff',.22)});
 add('egg',g=>{pa(g,[[0,-.85],[.62,-.3,.6,.25],[.5,.8,0,.8],[-.5,.8,-.6,.25],[-.62,-.3,0,-.85]],'#fff7e0',.17);ci(g,-.2,-.05,.13,'#fff',0,.2)});
 add('uturn',g=>{const P=[[.5,.75],[.5,-.05],[.5,-.62,0,-.62],[-.5,-.62,-.5,-.05],[-.5,.2]];ln(g,P,INK,.48);ln(g,P,'#38bdf8',.26);pa(g,[[-.95,.12],[-.05,.12],[-.5,.8]],'#38bdf8',.16)});
 add('mirror',g=>{ln(g,[[0,.4],[0,.95]],INK,.34);ln(g,[[0,.4],[0,.92]],'#fbbf24',.17);ci(g,0,-.22,.64,'#fbbf24',.17,.68);ci(g,0,-.22,.48,'#bae6fd',0,.52);pa(g,[[-.28,-.02],[.1,-.62],[.24,-.52],[-.14,.1]],'#fff',0)});
 add('wig',g=>{blob(g,[[-.5,.1,.32],[.5,.1,.32],[0,-.25,.5],[-.36,-.2,.3],[.36,-.2,.3],[-.62,.45,.2],[.62,.45,.2]],'#6b4423',.09);ln(g,[[-.4,-.35],[0,-.6,.4,-.35]],'#a0703c',.1);ln(g,[[-.55,0],[0,-.2,.55,0]],'#a0703c',.08)});
 add('rock',g=>{pa(g,[[-.75,.1],[-.5,-.6],[.1,-.8],[.7,-.35],[.72,.4],[.15,.8],[-.5,.65]],'#fff',.17);g.globalAlpha=.35;ci(g,.2,.1,.22,INK,0);ci(g,-.3,-.2,.14,INK,0);ci(g,-.05,.48,.12,INK,0);g.globalAlpha=1});
 add('cloud',g=>{const L=[[-.55,.12,.32],[.55,.12,.34],[-.2,-.18,.42],[.28,-.12,.38],[0,.2,.36]];blob(g,L,'#fff',.08);g.globalAlpha=.25;ci(g,0,.36,.6,INK,0,.14);g.globalAlpha=1});
 add('ghost',g=>{/* 잔상: 새 실루엣 */g.globalAlpha=.9;blob(g,[[0,-.3,.36],[0,.28,.4]],'#fff',0);pa(g,[[-.2,.05],[-.95,-.15],[-.55,.5],[-.15,.45]],'#fff',0);pa(g,[[.2,.05],[.95,-.15],[.55,.5],[.15,.45]],'#fff',0);g.globalAlpha=1});
 add('aim',g=>{for(const[w,c]of[[.28,INK],[.14,'#fff']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(0,0,.62,0,7);g.stroke();for(let i=0;i<4;i++){const a=i*PI/2;ln(g,[[Math.cos(a)*.38,Math.sin(a)*.38],[Math.cos(a)*.94,Math.sin(a)*.94]],c,w)}}});
 add('veil',g=>{const G=g.createLinearGradient(0,-.9,0,.9);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.35,'rgba(255,255,255,.85)');G.addColorStop(1,'rgba(255,255,255,.05)');pa(g,[[-.9,-.7],[-.45,-1,0,-.7],[.45,-.4,.9,-.7],[.9,.8],[.45,.55,0,.8],[-.45,1.05,-.9,.8]],G,0)});
 add('sonic',g=>{for(const[w,c]of[[.3,INK],[.15,'#fff']])for(const r of[.3,.62,.92]){g.lineWidth=w*(r>.9?.7:1);g.strokeStyle=c;g.beginPath();g.arc(0,.45,r,-PI*.78,-PI*.22);g.stroke()}ci(g,0,.45,.12,'#fff',.12)});
 add('eye',g=>{pa(g,[[-.92,0],[0,-.95,.92,0],[0,.95,-.92,0]],'#fff',.17);ci(g,0,0,.34,'#ef4444',.08);ci(g,0,0,.15,INK,0);ci(g,-.1,-.12,.08,'#fff',0)});
 add('dot',g=>{ci(g,0,0,.86,'#fff',0)});
 add('hole',g=>{ci(g,0,0,.9,'#6b4423',0);ci(g,0,.05,.66,'#1c1210',0)});
 add('case',g=>{pa(g,[[-.3,-.5],[-.3,-.78],[.3,-.78],[.3,-.5]],null,.2);pa(g,[[-.8,-.48],[.8,-.48],[.8,.65],[-.8,.65]],'#fff',.17);pa(g,[[-.8,0],[.8,0],[.8,.16],[-.8,.16]],'#fde68a',0)});
 add('chute',g=>{for(const x of[-.7,0,.7])ln(g,[[x,.05],[0,.95]],INK,.07);pa(g,[[-.95,.12],[-.85,-.85,0,-.9],[.85,-.85,.95,.12],[.63,-.08,.32,.12],[0,-.08,-.32,.12],[-.63,-.08,-.95,.12]],'#fb923c',.16);pa(g,[[-.32,.1],[-.3,-.5,0,-.86],[.3,-.5,.32,.1],[0,-.08,-.32,.1]],'#4ade80',0)});
 add('snow',g=>{ci(g,0,0,.82,'#fff',.15);g.globalAlpha=.35;g.lineWidth=.1;g.strokeStyle='#60a5fa';g.beginPath();g.arc(0,0,.5,.4,3.4);g.stroke();g.globalAlpha=1;ci(g,.3,.35,.14,'#cfe8ff',0)});
 add('beam',g=>{g.fillStyle=INK;g.fillRect(-1.1,-.92,2.2,1.84);g.fillStyle='#fff';g.fillRect(-1.1,-.5,2.2,1)});
 add('brick',g=>{pa(g,[[-.8,-.5],[.8,-.5],[.8,.55],[-.8,.55]],'#b9764a',.17);ln(g,[[-.8,.02],[.8,.02]],INK,.07);ln(g,[[0,-.5],[0,.02]],INK,.07);ln(g,[[-.4,.02],[-.4,.55]],INK,.07);ln(g,[[.4,.02],[.4,.55]],INK,.07)});
 add('arrow',g=>{pa(g,[[0,-.85],[.75,0],[.32,0],[.32,.8],[-.32,.8],[-.32,0],[-.75,0]],'#fff',.18)});
 add('mound',g=>{pa(g,[[-.95,.6],[-.75,-.1,-.4,-.3],[0,-.62,.4,-.3],[.75,-.1,.95,.6],[0,.95,-.95,.6]],'#a9764a',.16);ln(g,[[-.35,-.05],[-.1,.12],[-.22,.35]],INK,.07);ln(g,[[.3,0],[.42,.25]],INK,.07);ci(g,-.55,.45,.1,'#7a4f2b',0);ci(g,.6,.5,.12,'#7a4f2b',0);ci(g,.08,-.2,.09,'#d6a878',0)});
 add('drum',g=>{ln(g,[[-.1,.15],[-.7,.75]],INK,.42);ln(g,[[-.1,.15],[-.66,.7]],'#fff',.2);pa(g,[[-.25,.3],[-.35,-.6,.35,-.8],[1.05,-.75,.75,0],[.5,.6,-.25,.3]],'#d97706',.17);ci(g,.25,-.35,.16,'#fcd34d',0,.1)});
 add('band',g=>{const G=g.createLinearGradient(0,-1.1,0,1.1);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.35,'rgba(255,255,255,1)');G.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=G;g.fillRect(-1.16,-1.1,2.32,2.2)});
 add('glow',g=>{const G=g.createRadialGradient(0,0,0,0,0,1.05);G.addColorStop(0,'rgba(255,255,255,1)');G.addColorStop(.5,'rgba(255,255,255,.55)');G.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=G;g.fillRect(-1.1,-1.1,2.2,2.2)});
 add('thin',g=>{for(const[w,c]of[[.11,INK],[.065,'#fff']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(0,0,.92,0,7);g.stroke()}});
 X.C=C;X.H={pa,ci,ln,star,blob,INK};
 let TX=null;function atlas(){if(TX)return TX;const S1=128,cv=document.createElement('canvas');cv.width=cv.height=S1*8;const g=cv.getContext('2d');LS.forEach((f,i)=>{g.save();g.beginPath();g.rect((i%8)*S1,(i>>3)*S1,S1,S1);g.clip();g.translate((i%8+.5)*S1,((i>>3)+.5)*S1);const k=i===C.beam?S1/2:S1*.43;g.scale(k,k);g.lineJoin='round';g.lineCap='round';try{f(g)}catch(e){}g.restore()});TX=new THREE.CanvasTexture(cv);TX.anisotropy=2;return TX}

 /* ---------- ② 조각 상자 ---------- */
 const VS='attribute vec4 a1;attribute vec4 a2;attribute vec4 a3;uniform float uX;uniform float uN;varying vec2 vU;varying vec4 vC;void main(){float c=cos(a1.w),s=sin(a1.w);vec2 q=position.xy*a2.xy;q=vec2(c*q.x-s*q.y,s*q.x+c*q.y);vec4 mv;if(a2.w>.5)mv=modelViewMatrix*vec4(a1.xyz+vec3(q.x/uX,q.y,0.),1.);else{mv=modelViewMatrix*vec4(a1.xyz,1.);mv.xy+=q;}vC=a3;float r=floor(a2.z/uN+.001),k=a2.z-r*uN;vU=vec2((k+position.x+.5)/uN,1.-(r+.5-position.y)/uN);gl_Position=projectionMatrix*mv;}';
 const FS='uniform sampler2D uT;varying vec2 vU;varying vec4 vC;void main(){vec4 t=texture2D(uT,vU);float a=t.a*vC.a;if(a<.02)discard;gl_FragColor=vec4(t.rgb*vC.rgb,a);}';
 function sys(N,top,tx,cn){const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));g.setIndex([0,1,2,0,2,3]);g.userData.cached=1;const A=[0,1,2].map(i=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);a.setUsage(THREE.DynamicDrawUsage);g.setAttribute('a'+(i+1),a);return a});g.instanceCount=0;
  const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{uT:{value:tx||atlas()},uX:{value:1},uN:{value:cn||8}},vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,depthTest:!top}));m.frustumCulled=false;m.renderOrder=top?37:2;m.name=top?'bfxT':'bfxG';return{m,A,N,L:[]}}
 let TS=null,GS=null;const init=()=>{if(TS)return;TS=sys(X.cap.T,1);GS=sys(X.cap.G,0);X.TS=TS;X.GS=GS};
 /* 조각 하나. o: w 크기 · w0/w1 시작·끝 배율 · h 세로비 · l 수명 · d 기다림 · vx,vy,vz,g · r 기울기 · vr · c 색 · a 진하기 · f 눕히기 · u 따라갈 새 · to[x,y,z] 날아갈 곳(arc 높이) · on 도착하면 · pop 튀어나옴 · orb 도는 반지름 · fi 사라지기 시작(0~1) */
 const hx=c=>[((c>>16)&255)/255,((c>>8)&255)/255,(c&255)/255];
 function put(s,cell,x,y,z,o){if(!X.on||!s)return null;init();if(s.L.length>=s.N){if(o.lo)return null;s.L.shift()}const e=Object.assign({cell:typeof cell==='number'?cell:C[cell]||0,x,y,z,t:-(o.d||0)},o);e.x0=x;e.y0=y;e.z0=z;e.l=o.l||.6;e.w=(o.w||.4)*(s===TS&&!o.sx&&!o.f?1.22:1);e.C=hx(o.c==null?0xffffff:o.c);e.r=o.r||0;s.L.push(e);return e}
 const T=(c,x,y,z,o)=>put((init(),TS),c,x,y,z,o||{}),G=(c,x,y,o)=>put((init(),GS),c,x,y,(o&&o.z)||.07,Object.assign({f:1},o));X.T=T;X.G=G;X.put=put;X.sys=sys;X.S2=[];/* 큰 그림 상자(skillfx.js의 네 겹 틀) */
 function stepS(s,dt){const L=s.L;let n=0;const a=s.A[0].array,b=s.A[1].array,c=s.A[2].array;
  for(let i=0;i<L.length;i++){const e=L[i];e.t+=dt;if(e.t>=e.l){if(e.on)try{e.on(e)}catch(q){}continue}L[n++]=e}L.length=n;let k=0;
  for(let i=0;i<n;i++){const e=L[i];if(e.t<0)continue;const u=e.t/e.l;let x,y,z,r=e.r+(e.vr||0)*e.t;
   if(e.pf){const q=e.pf(u,e);x=q[0];y=q[1];z=q[2]==null?e.z0:q[2]}else if(e.to){const v=e.ez?1-(1-u)*(1-u):u;x=e.x0+(e.to[0]-e.x0)*v;y=e.y0+(e.to[1]-e.y0)*v;z=e.z0+(e.to[2]-e.z0)*v+(e.arc||0)*4*u*(1-u);if(e.arc&&!e.f)y+=(e.arc||0)*1.1*4*u*(1-u)*.45}
   else{const t=e.t,D=e.dr?(1-Math.exp(-e.dr*t))/e.dr:t;x=e.x0+(e.vx||0)*D;y=e.y0+(e.vy||0)*D;z=e.z0+(e.vz||0)*D-(e.g||0)*t*t*.5;if(e.g&&!e.f){y+=(e.vz||0)*D*.35-(e.g||0)*t*t*.18}if(z<.06&&e.g)z=.06;
    if(e.u){if(e.u.hp>0||e.k){e.lx=e.u.x;e.ly=BH-e.u.y}const dx=(e.lx??x)-e.ux,dy=(e.ly??y)-e.uy;if(e.ux==null){e.ux=e.u.x;e.uy=BH-e.u.y}else{x+=dx;y+=dy}}
    if(e.orb){const q=e.t*(e.os||5)+(e.oa||0);x+=Math.cos(q)*e.orb/XK;y+=Math.sin(q)*e.orb*.45;z+=Math.sin(q)*.02}}
   const w0=e.w0==null?1:e.w0,w1=e.w1==null?1:e.w1;let w=e.w*(w0+(w1-w0)*(e.lin?u:1-(1-u)*(1-u)));if(e.pop){const p=Math.min(1,e.t/e.pop);w*=p<1?p*(2.2-1.2*p)*(p<.7?1.12:1):1}
   const fi=e.fi==null?.6:e.fi,al=(e.a==null?1:e.a)*(u>fi?Math.max(0,1-(u-fi)/(1-fi)):1)*(e.fin?Math.min(1,e.t/e.fin):1)*(e.blk&&Math.floor(e.t*22)%2?.25:1);
   if(k>=s.N)break;const j=k*4;a[j]=x;a[j+1]=y;a[j+2]=z;a[j+3]=r;b[j]=w*(e.sx||1);b[j+1]=w*(e.h||1);b[j+2]=e.cell;b[j+3]=e.f?1:0;c[j]=e.C[0];c[j+1]=e.C[1];c[j+2]=e.C[2];c[j+3]=al;k++}
  s.m.geometry.instanceCount=k;s.m.visible=k>0;if(k)s.A.forEach(q=>q.needsUpdate=true);s.m.material.uniforms.uX.value=XK;s.k=k}

 /* ---------- 자주 쓰는 모양 ---------- */
 const at=u=>({x:u.x,y:BH-u.y,z:u.bp.t==='A'&&!(u.gr>0)?1.4:.35});X.at=at;
 const ring=(x,y,c,R,l,o)=>G('ring',x,y,Object.assign({w:R*2.3,w0:.15,w1:1,l:l||.45,c,fi:.35},o));
 const puffs=(x,y,z,c,n,R,o)=>{for(let i=0;i<n;i++){const a=i*2*PI/n+rr(-.3,.3);T('puff',x,y,z,Object.assign({vx:Math.cos(a)*R*3/XK,vy:Math.sin(a)*R*2.4,vz:.25,dr:4,w:rr(.24,.36)*(R>.5?1.25:1),w0:.5,w1:1.15,l:rr(.4,.6),r:rr(-.6,.6),vr:rr(-1,1),c,fi:.45},o))}};
 const bits=(cell,x,y,z,c,n,v,o)=>{for(let i=0;i<n;i++){const a=i*2*PI/n+rr(-.35,.35),k=rr(.7,1.15)*v;T(cell,x,y,z,Object.assign({vx:Math.cos(a)*k/XK,vy:Math.sin(a)*k*.8,vz:rr(1.6,2.8),g:8,w:rr(.15,.23),l:rr(.5,.75),r:rr(0,6),vr:rr(-9,9),c,fi:.7},o))}};
 const boom=(x,y,z,c,w,o)=>{T('burst',x,y,z,Object.assign({w:w*1.15,w0:.35,w1:1,l:.24,c,r:rr(0,3),fi:.55},o));T('burst',x,y,z,Object.assign({w:w*.62,w0:.3,w1:1,l:.2,c:0xffffff,r:rr(0,3),fi:.5},o))};
 const arc=(x0,y0,z0,x1,y1,z1,c,o)=>{o=o||{};const rep=o.n||2,dx=(x1-x0)*XK,dy=y1-y0,L=Math.hypot(dx,dy),n=Math.max(2,Math.min(5,Math.round(L/.45)));for(let q=0;q<rep;q++){let px=x0,py=y0;for(let i=1;i<=n;i++){const t=i/n,j=i<n?rr(-.2,.2):0,nx=x0+(x1-x0)*t+(-dy/(L||1))*j/XK,ny=y0+dy*t+(dx/(L||1))*j,ex=(nx-px)*XK,ey=ny-py,l=Math.hypot(ex,ey);T('beam',(px+nx)/2,(py+ny)/2,z0+(z1-z0)*(t-.5/n),{f:1,w:1,sx:l*1.08,h:(o.th||.13)*1.25,r:Math.atan2(ey,ex),l:.11,d:(o.d||0)+q*.09,c,fi:.7,lin:1});px=nx;py=ny}}};
 const toss=(cell,x0,y0,z0,x1,y1,z1,l,h,o)=>T(cell,x0,y0,z0,Object.assign({to:[x1,y1,z1],arc:h,l,w:.36,fi:.97},o));
 const streaks=(u,dx,dy,c,n,o)=>{const p=at(u),r=Math.atan2(dy,dx*XK);for(let i=0;i<n;i++){const s=(i-(n-1)/2)*.2,nx=-Math.sin(r),ny=Math.cos(r);T('streak',p.x-dx*.45+nx*s/XK,p.y-dy*.45+ny*s,p.z,Object.assign({f:1,w:rr(.5,.8),h:.17,r,vx:-dx*1.6,vy:-dy*1.6,dr:3,l:rr(.25,.4),d:i*.03,c,a:.9},o))}};
 Object.assign(X,{ring,puffs,bits,boom,arc,toss,streaks});
 /* 화면 흔들림: 아주 약하게, 움직임 줄이기면 안 함 */let shA=0,shT=0,shD=1;X.shake=(a,d)=>{if(X.RM||pfS>=2)return;if(a>=shA*(shT/shD||0)){shA=Math.min(.13,a);shT=shD=d||.3}};
 /* 소리: 같은 소리는 .25초, 전체는 .08초 간격 */const sl={};let sa=-9;X.snd=(n,v)=>{const t=performance.now()/1000;if(t-(sl[n]||-9)<(v||.25)||t-sa<.08)return;sl[n]=sa=t;try{sfx(n,{})}catch(e){}};

 /* ---------- ③ 걸음걸이 ----------
    g 걸음 · f 빠르기 · k 크기 · i [버릇, 몇 초마다, 몇 초 동안]. 표에 없으면 땅 새는 walk, 하늘 새는 flap */
 const MV={egg_legs:{g:'patter',f:1.5},chick:{g:'hop',f:1.5},turkey:{g:'panic',f:2.1,i:['sweat',2.4,.8]},rooster:{g:'strut',f:1.7,i:['crow',5,.9]},goose:{g:'strut',f:1.2,k:1.3,i:['honk',4,.6]},duck:{g:'waddle',f:1,i:['tail',4,.6]},penguin:{g:'waddle',f:1.35,k:.9},frostpeng:{g:'waddle',f:1.4,k:.9},woodpecker:{g:'bang',f:1.7,i:['note',1.8,.1]},flamingo:{g:'strut',f:.8,k:.8},peacock:{g:'strut',f:.9,i:['show',6,1.2]},dodo:{g:'dance',f:1.1,i:['spin',5,.7]},owl:{g:'trudge',f:.75,i:['doze',7,1.4]},humbee:{g:'hover',f:3},starling:{g:'robo',f:.9},demcrane:{g:'stomp',f:.8},archaeo_g:{g:'stomp',f:1.3},crocbird:{g:'stomp',f:.8,k:.8},ostrich:{g:'ballet',f:1},crane:{g:'strut',f:1},burowl:{g:'commute',f:1.8},heron:{g:'trudge',f:.9},nightjar:{g:'strut',f:1},smpigeon:{g:'zombie',f:.8,i:['trip',4.5,.9]},quail:{g:'patter',f:2},sandpip:{g:'sleepy',f:.55,i:['zed',2.6,.1]},pcondor:{g:'stomp',f:.85},eggchief:{g:'stomp',f:.8},
  pigeon:{g:'flap',f:1.3},parrot:{g:'flap',f:1.2,i:['nag',3,.5]},crow:{g:'ninja',f:1.2,i:['blink',3.6,.35]},pirate:{g:'sway',f:.8},seagull:{g:'soar',f:.6},swan:{g:'grace',f:.5},falcon:{g:'dive',f:1.6,i:['whoosh',1.5,.1]},albatross:{g:'soar',f:.4,k:1.3},thunderbird:{g:'flap',f:1.1,i:['spark',2.2,.1]},eagle:{g:'grace',f:.5,k:.8},phoenix:{g:'soar',f:.6},pelican:{g:'heavy',f:.7},archaeo:{g:'heavy',f:.6},plasmabird:{g:'dive',f:1.8,i:['spark',2,.1]},comet:{g:'dive',f:2,i:['whoosh',1.1,.1]},plague:{g:'flap',f:1,i:['cough',3.5,.6]},auroraowl:{g:'grace',f:.5},blizgull:{g:'soar',f:.8},stormeagle:{g:'soar',f:.8},voltbat:{g:'jit',f:2.2,i:['spark',2.4,.1]},ghostcrow:{g:'ghost',f:.45},toucan:{g:'heavy',f:.8},magpie:{g:'flap',f:1.5},mkf:{g:'dive',f:1.4},jay:{g:'flap',f:1.2},uswal:{g:'dive',f:1.6,i:['whoosh',2,.1]},
  hatch_chick:{g:'hop',f:1.7},hatch_fire:{g:'hop',f:2.2},hatch_ice:{g:'waddle',f:1.5},hatch_thunder:{g:'jit',f:2.4},hatch_wind:{g:'ghost',f:.6},hatch_dark:{g:'waddle',f:1.4},hatch_gold:{g:'strut',f:1.5},hatch_dino:{g:'stomp',f:1},
  m_cassowary:{g:'box',f:1.5},m_ptarm:{g:'trudge',f:.9},m_hammer:{g:'stomp',f:.9},m_bittern:{g:'commute',f:.7},m_kakapo:{g:'waddle',f:.8},m_rrun:{g:'run',f:2.2},m_secretary:{g:'strut',f:.9},m_ibis:{g:'grace',f:.7},m_andes:{g:'flap',f:1.2},m_macaw:{g:'cheer',f:1.3},m_puffin:{g:'flap',f:1.4},m_tern:{g:'soar',f:1.1},m_snowpet:{g:'grace',f:.6},m_kingf:{g:'dive',f:1.6},m_kite:{g:'soar',f:.9},m_swift:{g:'dive',f:1.9,i:['whoosh',1.3,.1]},m_fulmar:{g:'flap',f:1},m_ifrit:{g:'ghost',f:.6},m_pitohui:{g:'flap',f:1.1},m_condor:{g:'heavy',f:.55},
  s_tit:{g:'hop',f:2},s_cormorant:{g:'surf',f:.8},s_lammergeier:{g:'stomp',f:.8},s_redstart:{g:'jit',f:2},s_sandgrouse:{g:'trudge',f:1.1},roadrunner:{g:'run',f:2.4},s_nightjar:{g:'cheer',f:1.9,i:['note',1.7,.1]},s_bunting:{g:'hop',f:1.6},s_frigate:{g:'soar',f:.7},s_quetzal:{g:'ghost',f:.6},s_bop:{g:'cheer',f:1.6,i:['spin',3.2,.7]},s_booby:{g:'moon',f:1.1,i:['note',2,.1]},s_hornbill:{g:'stomp',f:.8},s_hoatzin:{g:'strut',f:1.1},s_oyster:{g:'strut',f:1.1},
  b_vulture:{g:'stomp',f:.7},b_stormking:{g:'stomp',f:.7},b_nightowl:{g:'trudge',f:.6},b_gyr:{g:'strut',f:.7},b_astro:{g:'ghost',f:.45},b_sunking:{g:'stomp',f:.7}};for(let i=0;i<5;i++)MV['starbro'+i]={g:'tumble',f:1.4+i*.1};
 /* 걸음: p=걸음 박자(라디안) → o{x 앞뒤 끄덕, y 좌우 기우뚱, z 고개 돌리기, h 높이, s 늘어남(+키 큼), d 옆 이동, b 몸 통째 돌기, w 짧은 날개} */
 const S1=Math.sin,A1=Math.abs,GT={
  walk(p,o){o.y=.1*S1(p);o.h=.05*A1(S1(p));o.b=.08*S1(p)},
  patter(p,o){o.y=.16*S1(p);o.h=.05*A1(S1(p));o.b=.05*S1(p)},
  hop(p,o){const j=A1(S1(p*.5));o.h=.2*j;o.s=.16*(j-.55);o.y=.07*S1(p*.5);o.w=.5*j},
  panic(p,o){o.y=.2*S1(p);o.z=.22*S1(p*.33);o.h=.09*A1(S1(p));o.w=.9*S1(p*2);o.x=.12;o.b=.12*S1(p)},
  strut(p,o){const n=S1(p);o.x=.17*Math.max(-.4,n);o.d=0;o.h=.045*A1(S1(p));o.s=.05*S1(p+.8);o.b=.05*S1(p*.5)},
  waddle(p,o){o.y=.27*S1(p);o.d=.05*S1(p);o.h=.04*A1(Math.cos(p));o.b=.1*S1(p);o.w=.25*S1(p)},
  bang(p,o){const n=Math.pow(A1(S1(p*.5)),3);o.x=.55*n-.12;o.s=-.09*n;o.y=.06*S1(p*.25);o.h=.05*(1-n)},
  dance(p,o){o.d=.11*S1(p*.5);o.y=.2*S1(p*.5);o.h=.09*A1(S1(p));o.z=.18*S1(p*.5+1);o.s=.06*S1(p*2)},
  trudge(p,o){o.x=.1+.06*S1(p);o.y=.09*S1(p*.5);o.h=.03*A1(S1(p));o.s=-.04;o.b=.04*S1(p*.5)},
  zombie(p,o){o.x=.13+.05*S1(p);o.y=.13*S1(p*.5);o.z=.1*S1(p*.21);o.h=.02;o.b=.1*S1(p*.5)},
  sleepy(p,o){o.x=.1*S1(p)+.08;o.y=.2*S1(p*.5);o.s=.05*S1(p);o.b=.06*S1(p*.5)},
  commute(p,o){o.x=.14;o.y=.08*S1(p);o.h=.04*A1(S1(p));o.s=-.05;o.b=.03*S1(p)},
  run(p,o){o.x=-.12;o.y=.12*S1(p);o.h=.07*A1(S1(p));o.s=-.06;o.b=.05*S1(p)},
  robo(p,o){const n=Math.round(S1(p)*1.4)/1.4;o.y=.09*n;o.h=.05*A1(n);o.b=.07*n},
  stomp(p,o){const n=A1(S1(p*.5)),q=Math.pow(1-n,6);o.y=.1*S1(p*.5);o.h=.09*n;o.s=-.12*q+.02;o.b=.05*S1(p*.5);o.st=1},
  ballet(p,o){const j=A1(S1(p*.5));o.h=.12*j;o.s=.09*j;o.y=.12*S1(p*.5);o.z=.35*S1(p*.25)},
  box(p,o){o.d=.07*S1(p*.5);o.z=.3*S1(p);o.x=.1*S1(p*2);o.h=.05*A1(S1(p*.5));o.y=.08*S1(p*.5)},
  moon(p,o){o.z=.25;o.y=.12*S1(p);o.d=.05*S1(p);o.x=-.08;o.h=.03*A1(S1(p))},
  surf(p,o){o.y=.2*S1(p*.5);o.d=.09*S1(p*.5);o.x=-.07;o.h=.05+.05*S1(p);o.b=.12*S1(p*.5)},
  flap(p,o){o.h=.07*S1(p);o.y=.07*S1(p*.5);o.s=.04*S1(p+1.5);o.b=.05*S1(p*.5)},
  soar(p,o){o.y=.2*S1(p*.7);o.d=.09*S1(p*.7);o.h=.06*S1(p*.5);o.b=.1*S1(p*.7);o.fw=.22},
  grace(p,o){o.h=.1*S1(p);o.y=.06*S1(p*.5);o.s=.03*S1(p);o.b=.04*S1(p*.5);o.fw=.55},
  heavy(p,o){const n=S1(p);o.h=.13*n;o.s=.07*Math.cos(p);o.y=.05*S1(p*.5);o.b=.03*S1(p*.5);o.fw=1.25},
  dive(p,o){o.x=.22;o.s=.13;o.y=.08*S1(p);o.h=.03*S1(p*1.7);o.b=.03*S1(p);o.fw=.45},
  sway(p,o){o.y=.26*S1(p*.7);o.d=.13*S1(p*.35);o.h=.06*S1(p);o.b=.14*S1(p*.7+.6)},
  ninja(p,o){o.x=.16;o.s=-.05;o.h=.03*S1(p*.5);o.y=.05*S1(p*.5);o.b=.03*S1(p*.5);o.fw=.6},
  hover(p,o){o.h=.08*S1(p*1.3);o.d=.05*S1(p*.9);o.y=.1*S1(p*2.1);o.b=.06*S1(p)},
  jit(p,o){o.y=.09*S1(p*2.3);o.d=.03*S1(p*3.1);o.h=.06*S1(p);o.b=.08*S1(p*1.7)},
  ghost(p,o){o.h=.13*S1(p);o.d=.13*S1(p*.6);o.y=.14*S1(p*.6+.7);o.s=.06*S1(p);o.b=.05*S1(p*.6);o.fw=.4},
  cheer(p,o){const j=A1(S1(p*.5));o.h=.12*j;o.z=.22*S1(p*.5);o.y=.12*S1(p*.5);o.s=.1*(j-.5)},
  tumble(p,o){o.y=.45*S1(p);o.h=.12*S1(p*1.3);o.d=.07*S1(p*.8);o.b=.2*S1(p)}};
 X.MV=MV;X.GT=GT;
 const NOMV=new Set(['kiwi']);
 /* 버릇·발동 몸짓: v=0→1 진행 */const bell=v=>S1(PI*cl(v,0,1)),AC={
  trip(v,o){const k=v<.35?v/.35:1-(v-.35)/.65;o.x+=.85*k*k;o.h+=.12*bell(v*1.6);o.y+=.25*S1(v*9)*(1-v)},
  crow(v,o){o.x-=.4*bell(v);o.s+=.2*bell(v);o.w=1.2*bell(v)},honk(v,o){o.x+=.5*bell(v);o.s+=.12*bell(v);o.h+=.05*bell(v)},
  tail(v,o){o.z+=.45*S1(v*26)*(1-v)},show(v,o){o.z+=2*PI*(v*v*(3-2*v));o.h+=.12*bell(v)},spin(v,o){o.z+=2*PI*(v*v*(3-2*v));o.h+=.2*bell(v)},
  doze(v,o){o.x+=v<.75?.45*v/.75:.45*(1-(v-.75)*4);o.s-=.05*bell(v);if(v>.75)o.h+=.14*bell((v-.75)*4)},
  nag(v,o){o.x+=.3*bell(v*3%1);o.z+=.15*S1(v*20)},blink(v,o){o.d+=.42*S1(v*2*PI)*(1-v*.4);o.s-=.12*bell(v)},cough(v,o){o.x+=.4*bell(v*2%1);o.s-=.08*bell(v*2%1)},
  pop(v,o){o.s+=.42*S1(v*PI*2.6)*(1-v);o.h+=.5*bell(v)},squish(v,o){o.s-=.32*S1(v*PI*1.6)*(1-v)},peck(v,o){const k=A1(S1(v*PI*3));o.x+=.8*k*(1-v*.4);o.h-=.05*k},spit(v,o){o.x+=v<.35?-.45*v/.35:.6*bell((v-.35)/.65);o.s+=.12*bell(v)},
  sip(v,o){o.x-=.5*bell(v)},throwx(v,o){o.x+=v<.3?-.35*v/.3:.45*bell((v-.3)/.7);o.h+=.15*bell(v);o.w=1.2*bell(v)},stamp(v,o){o.h+=.3*bell(v);o.s-=.2*(v>.8?1:0)},
  dodge(v,o){o.d+=(o.sg||1)*.5*bell(v);o.y-=(o.sg||1)*.6*bell(v)},rage(v,o){o.z+=.2*S1(v*50);o.s+=.16*bell(v)},flip(v,o){o.z+=PI*2*v*v*(3-2*v);o.y+=.18*bell(v)},tumb(v,o){o.y+=(o.sg||1)*2*PI*(1-(1-v)*(1-v));o.h+=.35*bell(v)},shove(v,o){o.x-=.7*bell(v);o.h+=.12*bell(v)},
  pull(v,o){o.x+=v<.45?-.4*v/.45:.55*bell((v-.45)/.55);o.s+=.1*bell(v)},kick(v,o){o.z+=1.1*S1(v*PI*2);o.h+=.2*bell(v)},puffup(v,o){o.s+=.2*bell(v);o.w=1.4*bell(v)},jumpy(v,o){o.h+=.35*bell(v);o.s+=.2*S1(v*PI*2)}};
 X.act=(u,k,d)=>{const s=ST.get(u.id);if(!s)return;s.ak=k;s.at=0;s.ad=d||.6;s.sg=(u.id&1)?1:-1};
 const O={};
 /* 몸통 묶음 찾기: 새 그림은 userData.t, 예전 그림(NB.KO)은 부품을 한 묶음으로 */
 function rig(m){const ud=m.userData;if(ud.bfr!==undefined)return ud.bfr;let t=null,nb=0;if(ud.nb&&ud.t){t=ud.t;nb=1}else if(ud.ko){t=m.getObjectByName('nbTilt');if(!t){t=new THREE.Group();t.name='nbTilt0';m.children.slice().forEach(o=>{if(!/^(f|bg|hp\d|nbsh|shd|umbP|iceb)$/.test(o.name)&&!(o.geometry&&o.geometry.type==='PlaneGeometry')&&!o.isSprite)t.add(o)});m.add(t)}}
  return ud.bfr=t?{t,nb,rx:t.rotation.x,ry:t.rotation.y,rz:t.rotation.z,px:t.position.x,py:t.position.y,pz:t.position.z,sx:t.scale.x,sy:t.scale.y,sz:t.scale.z,bd:ud.wob||m.children[0]}:null}
 function move(u,m,s,dt,busy){const R=rig(m);if(!R)return;const b=u.bp;if(NOMV.has(b.id))return;const air=b.t==='A',c=s.mv||(s.mv=MV[b.id]||MV[b.look]||(air?{g:'flap',f:1.1}:{g:'walk',f:1.4}));
  const ice=u.stun>0&&(u.fzT>S.t||S.t<X.iceU),dz=u.stun>0&&!ice||u.cnf>0,held=u.stun>0;let f=c.f*(held?0:u.slow>0||u.chl>2?.5:1)*(S.t<(u.hsU||0)?1.5:1)*(u.dsD>0?2:1)*(u.bn>0?1.35:1);if(b.rage&&u.hp<b.hp*.35)f*=1.7;s.ph+=dt*f*2*PI;
  O.x=O.y=O.z=O.h=O.s=O.d=O.b=0;O.w=null;O.fw=null;O.st=0;O.sg=s.sg||1;const K=(c.k||1)*(b.boss?.7:1);(GT[c.g]||GT.walk)(s.ph,O);if(K!==1){O.x*=K;O.y*=K;O.h*=K;O.d*=K}
  /* 발 구를 때 먼지(큰 땅 새만) */if(O.st&&!held){const st=Math.floor(s.ph/2/PI);if(s.st!=null&&st!==s.st&&!busy&&(b.hp>=6000||b.boss)&&TS.L.length<90){const p=at(u),q=m.scale.y*.32*(st&1?1:-1);for(const e of[-1,1])T('puff',p.x+q/XK,p.y-.12,.12,{vx:e*.8/XK,vy:.1,dr:4,w:.2,w0:.5,w1:1.1,l:.35,c:0xd8c9a6,a:.85,lo:1})}s.st=st}
  if(held&&!ice){O.y+=.2*S1(S.t*5+u.id);O.x-=.12;O.s-=.04}if(ice){O.y+=.035*S1(S.t*70+u.id);O.w=0}if(u.cnf>0){O.z+=(S.t*5+u.id)%(2*PI);O.y+=.12*S1(S.t*9)}
  if(u.fl>0){O.z+=S.t*1.6;O.y+=.35*S1(S.t*2.2+u.id)}if(u.bn>0&&!held){O.h+=.05*A1(S1(S.t*16+u.id));O.w=.9*S1(S.t*26)}else if((u.ps>0||u.pois>0)&&!held){O.y+=.08*S1(S.t*3+u.id);O.x+=.07;O.s-=.05}
  if(u.trP){O.s-=.1+.03*S1(S.t*40);O.z+=.04*S1(S.t*45)}/* 보스 기술 준비: 웅크리고 부르르 */
  /* 버릇 */if(!s.ak&&c.i&&!held&&!busy){s.it=(s.it==null?c.i[1]*(.3+.7*((u.id*37%100)/100)):s.it)-dt;if(s.it<=0){s.it=c.i[1]*rr(.8,1.25);const k=c.i[0];if(ID[k])ID[k](u,at(u),s);if(AC[k]){s.ak=k;s.at=0;s.ad=c.i[2]}}}
  if(s.ak){s.at+=dt;const v=s.at/s.ad;if(v>=1)s.ak=null;else AC[s.ak](v,O)}
  /* 맞으면 움찔 */if(u.hit>0&&!(s.hq>0)&&s.h0<=0){s.fl=1;s.hq=.22}s.h0=u.hit;if(s.hq>0)s.hq-=dt;if(s.fl>0){s.fl=Math.max(0,s.fl-dt*7);O.s-=.1*s.fl}
  /* 도는 쪽으로 기울기 */const vx=cl((u.x-s.x)/Math.max(.004,dt),-3,3);if(A1(u.x-s.x)<.5)s.vx+=(vx-s.vx)*Math.min(1,dt*6);O.y+=cl(s.vx*.09,-.2,.2);
  if(X.RM){O.h*=.4;O.d=0;O.b*=.4;O.y*=.5;O.x*=.5}
  const t=R.t,q=1/Math.max(.6,m.scale.y);t.rotation.set(R.rx+O.x,R.ry+O.y,R.rz+O.z);const sz=1+cl(O.s,-.4,.5),sw=1/Math.sqrt(sz);t.scale.set(R.sx*sw,R.sy*sw,R.sz*sz);t.position.x=R.px+O.d*q;
  if(R.nb){t.position.z=(air?.05:.03)+Math.max(air?-.3:0,O.h)*q;R.bd.rotation.z=O.b;const w2=m.userData.w2;if(w2&&w2.length)w2.forEach((e,i)=>{e.rotation.y=O.w!=null?O.w*(i?-1:1)*.8:S1(s.ph)*.24});if(O.fw!=null&&m.userData.w.length&&!held)m.userData.w.forEach((e,i)=>{e.rotation.y=(i?-1:1)*(S1(S.t*(O.fw>1?8:9)+u.id)*.5*O.fw+(O.fw<.5?-.12:0))});if(held&&m.userData.w.length)m.userData.w.forEach((e,i)=>{e.rotation.y=(i?-1:1)*.35})}
  else{t.position.z=R.pz+O.h*q;if(R.bd!==t)R.bd.rotation.z=O.b;else t.rotation.z=R.rz+O.z+O.b}}

 /* 버릇에 붙는 작은 그림 */const ID={
  sweat(u,p){for(const q of[-1,1])T('drop',p.x+q*.2/XK,p.y+.35,p.z+.4,{u,vx:q*1/XK,vy:.7,vz:.6,g:5,w:.16,r:-q*.9,l:.45,c:0x7dd3fc,lo:1})},
  crow(u,p){T('note',p.x+.32/XK,p.y+.42,p.z+.5,{u,vx:.25,vy:.45,w:.24,pop:.12,l:.8,c:0xfde047,lo:1})},honk(u,p){T('sonic',p.x,p.y-.12,p.z+.3,{u,vy:-.6,r:PI,w:.4,w0:.5,l:.45,c:0xffffff,lo:1})},
  note(u,p){const c=[0xf472b6,0x67e8f9,0xfde047][(rn()*3)|0];T('note',p.x+rr(-.35,.35)/XK,p.y+.38,p.z+.45,{u,vx:rr(-.3,.3),vy:.55,w:.24,pop:.12,l:.75,r:rr(-.3,.3),c,lo:1})},
  show(u,p){for(let i=0;i<5;i++){const a=PI*(.1+.2*i);T('spark',p.x+Math.cos(a)*.5/XK,p.y+Math.sin(a)*.45+.1,p.z+.3,{u,w:.22,pop:.1,l:.6,d:.2+i*.08,vr:3,c:i&1?0x34d399:0xfde047,lo:1})}},
  spin(u,p){ring(p.x,p.y-.1,0xfde68a,.5,.5,{lo:1})},trip(u,p){T('bang',p.x+.28/XK,p.y+.55,p.z+.5,{u,w:.32,h:1,pop:.1,l:.65,lo:1});T('puff',p.x,p.y-.3,.1,{w:.22,w1:1.4,d:.25,l:.35,c:0xe2e8f0,lo:1})},
  zed(u,p){T('zed',p.x+.22/XK,p.y+.36,p.z+.5,{u,vx:.22,vy:.42,w:.2,w0:.5,w1:1.25,l:1.1,r:.2,c:0xbfdbfe,lo:1})},doze(u,p){ID.zed(u,p);T('bang',p.x+.24/XK,p.y+.5,p.z+.5,{u,w:.26,d:1.05,pop:.08,l:.4,lo:1})},
  nag(u,p){T('sonic',p.x,p.y-.1,p.z+.35,{u,vy:-.5,r:PI,w:.34,w0:.5,l:.4,c:0xfca5a5,lo:1})},cough(u,p){T('puff',p.x,p.y-.15,p.z,{vy:-.6,w:.3,w0:.4,w1:1.5,l:.7,d:.1,c:0xa3e635,a:.85,lo:1})},
  blink(u,p){if(u.bp.stealth&&!u.seen&&u.y<BH*u.bp.stealth)return;for(const q of[-1,1])T('ghost',p.x+q*.36/XK,p.y,p.z,{u,w:.85,l:.32,d:q>0?0:.09,c:0x4c3f78,a:.6,fi:.1,lo:1})},
  spark(u,p){T('bolt',p.x+rr(-.4,.4)/XK,p.y+rr(-.1,.35),p.z+.3,{u,w:.24,pop:.05,l:.22,r:rr(-.7,.7),blk:1,c:0xfde047,lo:1})},whoosh(u,p){streaks(u,0,-1,0xffffff,2,{lo:1,a:.75})}};

 /* ---------- ④ 발동 보기 ---------- */
 const ST=new Map();X.ST=ST;let lastT=0,lastV=-1,bk=1;X.iceU=0;
 const cool={};/* 붐빔 단계(js/calm.js)가 높으면 같은 능력 그림을 더 드물게 */const ok=(k,g)=>{const t=S.t;g=g*[1,1.5,3,5][calmLv()]+[0,0,.35,.6][calmLv()];if(cool[k]!=null&&t>=cool[k]&&t-cool[k]<g)return false;cool[k]=t;X.stat[k]=(X.stat[k]||0)+1;return true};X.ok=ok;
 /* 판의 타워 훑기 */const near=(p,u,R,f)=>{const L=[];for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const t=p.grid[y][x];if(!t||!t.bp||!t.bp.d)continue;const cx=cellX(x,y),cy=cellY(y),d=Math.hypot(cx-u.x,cy-u.y);if(d<=R&&(!f||f(t)))L.push({t,d,x:cx,y:BH-cy})}return L.sort((a,b)=>a.d-b.d)};X.near=near;
 const fresh=(t,d)=>t.emo&&A1(t.emo.u-S.t-d)<.35;const TZ=.95;/* 타워 머리 높이 */X.TZ=TZ;
 const pals=(p,u,R,n,f)=>p.units.filter(o=>o!==u&&o.hp>0&&Math.hypot(o.x-u.x,o.y-u.y)<=R&&(!f||f(o))).sort((a,b)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(b.x-u.x,b.y-u.y)).slice(0,n);X.pals=pals;
 const up=(v,q)=>v!=null&&q!=null&&v>q+.3;
 const EC={fire:0xfb7a22,ice:0x7ddcff,thunder:0xfde047,wind:0x5eead4,dark:0xa3e635};X.EC=EC;
 /* 타워를 방해하는 그림(8,000G 새·쓰러질 때): 새 → 타워로 날아가 붙음 */
 function hex(k,c,x,y,z,q,d){d=d||0;if(k==='zp'){arc(x,y,z,q.x,q.y,TZ,c,{d,n:3,th:.16});T('bolt',q.x,q.y+.1,TZ+.2,{w:.55,pop:.08,l:.4,d:d+.08,c});boom(q.x,q.y,TZ,c,.6,{d:d+.06})}
  else if(k==='gs'){toss('swirl',x,y,z,q.x,q.y,TZ,.3,.1,{w:.6,vr:-14,c,d,on:()=>{T('swirl',q.x,q.y,TZ,{w:.95,w0:.6,l:.6,vr:-11,c});for(let i=0;i<3;i++)T('streak',q.x,q.y,TZ,{f:1,w:.4,h:.16,vx:Math.cos(i*2.1)*2/XK,vy:Math.sin(i*2.1)*2,r:i*2.1,l:.3,c:0xffffff})}})}
  else if(k==='dz'){for(let i=0;i<2;i++)toss('puff',x,y,z,q.x+rr(-.15,.15),q.y+rr(-.1,.15),TZ,.32+i*.06,.25,{w:.42,w1:1.3,c:i?0x9ca3af:c,d});T('burst',q.x,q.y,TZ+.1,{w:.95,w0:.2,l:.28,d:d+.3,c:0xfff3b0});puffs(q.x,q.y,TZ,0x9ca3af,3,.16,{d:d+.32,l:.8})}
  else if(k==='rd'){for(let i=0;i<3;i++)toss(i<2?'puff':'flake',x,y,z,q.x+rr(-.12,.12),q.y+rr(-.1,.1),TZ,.26+i*.05,.15,{w:.3+.06*i,w1:1.25,c:i<2?c:0xffffff,d,vr:4});/* 사거리가 줄어드는 고리 */G('ring',q.x,q.y,{w:2.9,w0:1,w1:.34,l:.65,d:d+.3,c,fi:.75});}
  else{toss('drop',x,y,z,q.x,q.y,TZ,.32,.5,{w:.36,c,vr:3,d,on:()=>{T('splat',q.x,q.y,TZ,{w:.8,w0:.3,l:.85,c,r:rr(0,6),fi:.6});bits('drop',q.x,q.y,TZ,c,4,1.1,{w:.14})}})}}X.hex=hex;

 /* ---------- ⑤ 능력별: 준비 → 터짐 → 여운 ---------- */
 const AB={
  heal(u,p,P){const L=pals(P,u,1.85,4,o=>o.hp<(o.mh||o.bp.hp)*.995);const me=u.hp<(u.mh||u.bp.hp)*.995&&u.bp.hlS;if(!L.length&&!me)return;if(!ok('heal',.35))return;if(!(X.four&&ok('f4heal',2.4)&&X.four('heal',u)))ring(p.x,p.y-.1,0x4ade80,1.75,.55,{a:.8});(me?[u,...L]:L).forEach((o,i)=>{const a=at(o);T('plus',a.x+rr(-.15,.15)/XK,a.y+.25,a.z+.4,{u:o,vy:.75,w:.27,pop:.12,l:.7,d:i*.06})})},
  peck(u,p,P){const L=near(P,u,1.35,t=>t.dis>1.5);if(!L.length||!ok('peck',.12))return;const q=L[0];X.act(u,'peck',.55);for(let i=0;i<3;i++){boom(q.x+rr(-.12,.12)/XK,q.y+rr(-.05,.15),TZ,i&1?0xffffff:0xfde047,.7,{d:i*.16});for(let j=0;j<2;j++)T('chip',q.x,q.y,TZ,{vx:rr(-1.6,1.6)/XK,vy:rr(-.3,1),vz:2,g:8,w:.22,vr:rr(-10,10),l:.6,d:.03+i*.16})}T('star',q.x,q.y+.35,TZ+.3,{orb:.3,os:6,w:.2,l:1.3,d:.5});T('star',q.x,q.y+.35,TZ+.3,{orb:.3,os:6,oa:PI,w:.2,l:1.3,d:.5})},
  zap(u,p,P){const L=near(P,u,1.85,t=>t.dis>1.5).slice(0,4);if(!L.length||!ok('zap',.15))return;const c=EC[(u.bp.combo&&'thunder')||'thunder'];X.act(u,'puffup',.45);T('burst',p.x,p.y,p.z,{u,w:1,w0:1.2,w1:.4,l:.14,c});L.forEach((q,i)=>{arc(p.x,p.y,p.z,q.x,q.y,TZ,c,{d:.1+i*.05,n:3,th:.15});boom(q.x,q.y,TZ,c,.62,{d:.15+i*.05});T('bolt',q.x,q.y+.25,TZ+.3,{w:.42,pop:.08,l:.5,d:.2+i*.05,c})});X.snd('bf_zap')},
  sulk(u,p,P){const L=near(P,u,1.9,t=>fresh(t,1.5));if(!L.length||!ok('sulk',.12))return;const q=L[0];X.act(u,'nag',.6);if(!(u.tkT>S.t))T('swear',p.x+.38/XK,p.y+.5,p.z+.4,{u,w:.78,pop:.14,l:.7,r:.1});for(let i=0;i<3;i++)toss(['anger','bolt','bang'][i],p.x,p.y,p.z,q.x,q.y+.1,TZ+.2,.3,.25,{w:.24,d:.1+i*.1,vr:5,c:i===1?0xef4444:0xffffff});T('anger',q.x+.2/XK,q.y+.4,TZ+.3,{w:.46,pop:.14,l:.9,d:.45})},
  poop(u,p,P){const L=near(P,u,1.4,t=>t.poop>S.t+2.6);if(!L.length||!ok('poop',.12))return;const q=L[0];X.act(u,'squish',.45);T('drop',p.x,p.y-.05,p.z,{to:[q.x,q.y,TZ],l:.3,w:.3,w0:.7,w1:1.4,lin:1,fi:.98,on:()=>{T('splat',q.x,q.y+.05,TZ+.05,{w:1,w0:.3,l:.55,r:rr(0,6)});bits('drop',q.x,q.y,TZ,0xffffff,5,1.3,{w:.15});ring(q.x,q.y,0xffffff,.65,.3)}})},
  acid(u,p,P){const L=near(P,u,2,t=>t.acid>S.t+3.6);if(!L.length||!ok('acid',.12))return;const q=L[0],c=u.bp.id==='s_bop'?0xf472b6:u.bp.id==='s_hoatzin'?0xa8a29e:0xa3e635;X.act(u,'spit',.5);const cell=u.bp.id==='s_bop'?'spark':u.bp.id==='s_hoatzin'?'puff':'drop';for(let i=0;i<3;i++)toss(cell,p.x,p.y+.1,p.z+.2,q.x+rr(-.12,.12)/XK,q.y+rr(-.08,.12),TZ,.34,.55,{w:.3-.05*i,d:.14+i*.05,c,vr:4,on:i?null:()=>{T('splat',q.x,q.y,TZ+.02,{w:.9,w0:.3,l:.9,c,r:rr(0,6)});for(let j=0;j<3;j++)T('bubble',q.x+rr(-.25,.25)/XK,q.y+rr(-.1,.2),TZ,{vy:.45,w:rr(.13,.2),l:.75,d:.12+j*.15,c})}})},
  coffee(u,p){if(!ok('coffee',.15))return;X.act(u,'sip',.9);T('cup',p.x+.36/XK,p.y+.12,p.z+.5,{u,w:.52,pop:.14,l:1,r:.35,vr:-.9});for(let i=0;i<3;i++)T('puff',p.x+(.34+i*.05)/XK,p.y+.42,p.z+.6,{u,vx:.1,vy:.45,w:.16,w0:.5,w1:1.5,l:.6,d:.15+i*.16,a:.85});ring(p.x,p.y,0x60a5fa,.75,.5,{d:.5,w0:1,w1:.45})},
  umb(u,p,P){const L=pals(P,u,(u.bp.umb.R||3)+.3,3,o=>o.us>0&&o.umT>S.t+3.5);if(!L.length||!ok('umb',.12))return;X.act(u,'throwx',.6);L.forEach((o,i)=>{const a=at(o);toss('umb',p.x,p.y+.2,p.z+.3,a.x,a.y+.25,a.z+.5,.42,.7,{w:.6,vr:13,d:.12+i*.07,on:()=>{const e=at(o);ring(e.x,e.y,0x93c5fd,.6,.4);T('umb',e.x,e.y+.42,e.z+.6,{u:o,w:.72,pop:.12,l:.55});bits('spark',e.x,e.y+.2,e.z+.4,0xbfdbfe,4,1.1,{w:.16,g:0,vz:0,dr:3})}})})},
  dig(u,p){T('mound',p.x,p.y+.02,.3,{u,w:.95,pop:.14,l:u.bur+.02,fi:.97});if(!ok('dig',.12))return;G('hole',p.x,p.y-.05,{w:.95,w0:.3,l:1.1,fi:.7});bits('chip',p.x,p.y,.2,0xb08a60,7,1.5,{w:.2});puffs(p.x,p.y,.2,0xb98d5f,5,.3);T('arrow',p.x,p.y+.55,1,{w:.4,r:PI,vy:-.7,pop:.1,l:.5,c:0x4ade80})},
  undig(u,p){X.act(u,'pop',.6);if(!ok('undig',.12))return;G('hole',p.x,p.y-.05,{w:1,l:.9,fi:.6});bits('chip',p.x,p.y,.3,0xb08a60,8,1.8,{w:.22});puffs(p.x,p.y,.25,0xb98d5f,5,.35);boom(p.x,p.y+.1,.4,0xfde68a,.8);for(const q of[-1,1])T('drop',p.x+q*.25/XK,p.y+.4,.9,{u,vx:q*.6/XK,vy:.4,vz:.3,g:3,w:.17,l:.6,d:.45,r:-q*.7,c:0x7dd3fc})},
  copy(u,p){if(!ok('copy',.12))return;X.act(u,'squish',.6);T('beam',p.x,p.y+.5,p.z+.3,{u,to:null,vy:-2.4,w:1,sx:.85,h:.12,l:.42,c:0x4ade80,fi:.8});for(let i=0;i<3;i++)T('sheet',p.x,p.y+.1,p.z+.3,{vx:rr(-1.3,1.3)/XK,vy:rr(.5,1.1),vz:.8,g:3,w:.32,r:rr(-.4,.4),vr:rr(-4,4),l:.8,d:.32+i*.07});boom(p.x,p.y+.14,p.z,0xffffff,.8,{d:.3})},
  steal(u,p,P){const L=near(P,u,2,t=>t.stl>S.t+5);if(!L.length||!ok('steal',.12))return;const q=L[0];X.act(u,'pull',.6);puffs(q.x,q.y,TZ,0xe7c08a,3,.2);toss('box',q.x,q.y,TZ,p.x,p.y+.15,p.z+.3,.42,.6,{w:.52,vr:4,on:()=>{const a=at(u);T('box',a.x,a.y+.5,a.z+.4,{u,w:.62,pop:.1,l:.6});bits('spark',a.x,a.y+.5,a.z+.4,0xfde047,5,1.2,{w:.2,g:2});ring(a.x,a.y,0x60a5fa,.75,.45,{w0:1.1,w1:.5})}});T('arrow',q.x,q.y+.4,TZ+.2,{w:.34,r:PI,vy:-.4,pop:.1,l:.8,d:.1,c:0xef4444})},
  uturn(u,p){X.act(u,'flip',.7);T('uturn',p.x,p.y+.55,p.z+.5,{u,w:.85,pop:.14,l:.9});for(let i=0;i<4;i++)T('puff',p.x+rr(-.2,.2)/XK,p.y-1.6+i*.4,p.z,{w:.34,w0:.5,w1:1.3,l:.5,d:i*.04,c:0xffffff,a:.9});for(const q of[-.12,.12])T('streak',p.x+q/XK,p.y-1.2,p.z-.2,{f:1,w:1.8,h:.1,r:PI/2,l:.55,c:0x38bdf8});boom(p.x,p.y-2.2,p.z,0x7dd3fc,.8)},
  off(u,p,P){const L=near(P,u,2.2,t=>fresh(t,u.bp.brk.d));if(!L.length||!ok('off',.12))return;const q=L[0];X.act(u,'pull',.7);T('plug',q.x,q.y,TZ+.1,{to:[p.x+(q.x-p.x)*.35,p.y+(q.y-p.y)*.35,p.z+.3],l:.55,d:.18,w:.56,r:Math.atan2(p.y-q.y,(p.x-q.x)*XK)-PI/2,fi:.85});G('dot',q.x,q.y,{w:1.25,l:2.4,d:.2,c:0x0f172a,a:.55,fin:.12,z:.1});for(let i=0;i<4;i++)T('bolt',q.x+rr(-.25,.25)/XK,q.y+rr(0,.3),TZ+.2,{vx:rr(-1,1)/XK,vy:rr(-.2,.9),w:.22,l:.3,d:.18+i*.04,blk:1,c:0xfde047})},
  treat(u,p,P){const L=pals(P,u,1.9,5);if(!L.length||!ok('treat',.12))return;X.act(u,'throwx',.55);L.forEach((o,i)=>{const a=at(o);toss('cup',p.x,p.y+.1,p.z+.3,a.x,a.y+.2,a.z+.3,.38,.55,{w:.42,vr:9,d:.08+i*.06,on:()=>{T('puff',o.x,BH-o.y+.35,a.z+.4,{u:o,vy:.4,w:.18,w1:1.4,l:.45});streaks(o,0,-1,0xfbbf24,3)}})})},
  wig(u,p,P){X.act(u,'puffup',.7);T('wig',p.x,p.y+.35,p.z+.5,{vx:1.5*(u.id&1?1:-1)/XK,vy:1.3,vz:1,g:3.2,w:.62,vr:9,l:1.1,fi:.85});T('burst',p.x,p.y+.3,p.z+.6,{u,w:1.9,w0:.15,l:.3,c:0xfff6b8,a:.95});T('spark',p.x,p.y+.3,p.z+.6,{u,w:1.1,pop:.1,l:.8,vr:2,c:0xffffff});near(P,u,2.1,t=>t.dis>1.5).slice(0,4).forEach((q,i)=>{T('streak',p.x+(q.x-p.x)*.5,p.y+.2+(q.y-p.y-.2)*.5,1.2,{f:1,w:Math.hypot((q.x-p.x)*XK,q.y-p.y),h:.2,r:Math.atan2(q.y-p.y-.2,(q.x-p.x)*XK),l:.25,d:.05,c:0xfff3a0});T('spark',q.x,q.y+.2,TZ+.2,{w:.55,pop:.1,l:.5,d:.1,c:0xfff3a0})});X.snd('bf_ting')},
  rage(u,p){X.act(u,'rage',.8);T('anger',p.x+.35/XK,p.y+.5,p.z+.6,{u,w:.62,pop:.14,l:1.1});ring(p.x,p.y-.1,0xef4444,1,.45);for(const q of[-1,1])for(let i=0;i<3;i++)T('puff',p.x+q*.22/XK,p.y+.15,p.z+.4,{u,vx:q*1.5/XK,vy:.25,dr:2.5,w:.28,w0:.4,w1:1.3,l:.5,d:i*.13,c:0xffffff})},
  jump(u,p){ring(p.x,p.y-.1,0xfbcfe8,.8,.4);puffs(p.x,p.y-.15,.15,0xffffff,4,.25);for(let i=0;i<3;i++)T('feather',p.x+rr(-.2,.2)/XK,p.y+rr(-.1,.3),.6,{vx:rr(-.5,.5),vy:rr(.1,.6),w:.24,vr:rr(-3,3),l:.9,c:0xffe4f1})},
  land(u,p){X.act(u,'squish',.5);G('crack',p.x,p.y-.12,{w:1.7,w0:.5,l:1.3,a:.8,fi:.5});ring(p.x,p.y-.1,0xffffff,1.6,.45);puffs(p.x,p.y-.15,.15,0xd8c9a6,7,.55);X.shake(.05,.22)},
  hatchrage(u,p){G('crack',p.x,p.y,{w:2.6,w0:.4,l:1.8,a:.85});bits('rock',p.x,p.y,.4,0xc4b596,9,2.3,{w:.3});ring(p.x,p.y,0x2dd4bf,1.9,.55);X.shake(.08,.3)},
  revive(u,p){X.act(u,'pop',.8);G('scorch',p.x,p.y-.1,{w:1.5,l:1.8,c:0x3b1d0a,a:.7});for(let i=0;i<9;i++){const a=i*.698;T('flame',p.x+Math.cos(a)*.62/XK,p.y+Math.sin(a)*.42-.1,.3,{vx:-Math.cos(a)*.9/XK,vy:1-Math.sin(a)*.6,w:.44,w0:.7,w1:.35,l:.6,d:i*.035,c:i&1?0xfb923c:0xfacc15})}boom(p.x,p.y,p.z,0xffb020,1.7,{d:.28});T('plus',p.x,p.y+.5,p.z+.4,{u,vy:.7,w:.36,pop:.1,l:.8,d:.45})},
  extinct(u,p){X.act(u,'pop',.9);T('ghost',p.x,p.y+.1,p.z+.3,{vy:1.1,w:.85,l:.35,c:0xdbeafe,a:.8,fi:.3});T('ghost',p.x,p.y+.9,p.z+.3,{to:[p.x,p.y,p.z],l:.18,d:.33,w:.85,c:0xdbeafe,a:.9});boom(p.x,p.y,p.z,0xfde047,1.3,{d:.45});ring(p.x,p.y-.1,0xfde047,1,.45,{d:.45});T('plus',p.x+.3/XK,p.y+.45,p.z+.5,{u,vy:.6,w:.3,pop:.1,l:.7,d:.55})},
  shbreak(u,p){if(!ok('shb',.1))return;const k=u.bp.boss?1.7:1;boom(p.x,p.y,p.z+.1,0x7dd3fc,1.1*k);bits('shard',p.x,p.y,p.z,0xffffff,7,2*k,{w:.26*k});ring(p.x,p.y,0x60a5fa,.95*k,.4)},
  poof(u,p){if(!ok('poof',.1))return;const c=u.bp.id==='ghostcrow'?0xbfd0ea:u.bp.id==='plague'?0x9bbf4a:u.bp.id==='s_nightjar'?0xf0a8d8:0x9a8cc9;X.act(u,'pop',.5);puffs(p.x,p.y,p.z,c,6,.34,{w:.44,l:.6});T('star',p.x+.35/XK,p.y+.3,p.z+.4,{w:.26,pop:.08,l:.45,d:.12,vr:4})},
  dash(u,p){if(!ok('dash',.12))return;puffs(p.x,p.y+.15,p.z-.2,0xe7dcc2,4,.26);streaks(u,0,-1,0xffffff,4,{w:.9});if(u.bp.id==='roadrunner')T('flame',p.x,p.y+.45,p.z,{u,w:.4,r:PI,l:.6,c:0xfb923c})},
  cap(u,p){if(!ok('cap',.5))return;X.act(u,'squish',.5);T('zed',p.x+.25/XK,p.y+.4,p.z+.5,{u,vx:.2,vy:.45,w:.34,pop:.1,l:.8,r:.2,c:0xbfdbfe});ring(p.x,p.y,0xbfdbfe,.6,.35)},
  fry(u,p){if(!ok('fry',.4))return;T('drum',p.x+.36/XK,p.y+.42,p.z+.5,{u,vy:.3,w:.64,pop:.12,l:.8});T('plus',p.x-.3/XK,p.y+.3,p.z+.4,{u,vy:.6,w:.42,pop:.1,l:.8});for(let i=0;i<2;i++)T('puff',p.x+rr(-.2,.2)/XK,p.y+.4,p.z+.5,{u,vy:.6,w:.2,w1:1.5,l:.6,d:i*.12,a:.8})},
  lay(u,p){X.act(u,'squish',.6);if(!ok('lay',.1))return;T('egg',p.x,p.y+.35,.3,{vy:.6,vz:1.4,g:6,w:.3,vr:5,l:.45});puffs(p.x,p.y+.2,.2,0xfff7e0,3,.16)},
  taunt(u,p){if(!ok('taunt',.3))return;const n=ST.get(u.id);if(n&&!n.f4&&X.four&&X.four('taunt',u)){n.f4=1;return}T('sonic',p.x,p.y+.3,p.z+.45,{u,vy:.5,w:.46,w0:.4,w1:1.2,l:.6,c:0x67e8f9});ring(p.x,p.y,0x67e8f9,(u.bp.tnt.R||1.8)*.8,.8,{a:.4})},
  aura(u,p){if(!ok('aura',.4))return;const h=u.bp.ha,c=h?0xfbbf24:EC[u.bp.rs.k]||0xffffff;ring(p.x,p.y,c,(h||u.bp.rs).R*.8,.8,{a:.45});if(h)for(const q of[-1,1])T('arrow',p.x+q*.5/XK,p.y-.1,p.z,{u,r:PI,vy:-.8,w:.24,l:.5,c,a:.9})},
  dive(u,p){X.act(u,'peck',.4);for(let i=0;i<5;i++)T('streak',p.x+(i-2)*.2/XK,p.y+1.2+rr(-.3,.3),p.z,{f:1,w:rr(1.1,1.9),h:.1,r:PI/2,l:.4,d:i*.02,c:i&1?0xffffff:0xfb7185});T('ghost',p.x,p.y+1.6,p.z,{w:.8,l:.3,c:0x1f2937,a:.5});T('ghost',p.x,p.y+.8,p.z,{w:.85,l:.38,c:0x1f2937,a:.6});boom(p.x,p.y,p.z,0xfb7185,1)},
  chute(u,p){T('chute',p.x,p.y+.75,p.z+.7,{u,w:1.15,pop:.18,l:2,fi:.88});puffs(p.x,p.y,p.z,0xffffff,4,.25)},
  moon(u,p){X.act(u,'spin',.9);for(let i=0;i<3;i++)T('ghost',p.x,p.y+.25+i*.28,p.z,{w:.8,l:.5,d:.08+i*.1,c:0x60a5fa,a:.55-.1*i,fi:.1});for(let i=0;i<4;i++)T('spark',p.x+rr(-.45,.45)/XK,p.y+rr(-.3,.4),p.z+.3,{u,w:.26,pop:.08,l:.4,d:i*.18,vr:4,c:0xfef9c3});ID.note(u,p)},
  sun(u,p,P){const L=pals(P,u,1.7,1,o=>o.sh>0);if(!L.length)return;const o=L[0],a=at(o);X.act(u,'throwx',.6);if(X.four)X.four('shield',o);T('burst',p.x,p.y+.45,p.z+.6,{u,w:.8,pop:.15,l:.45,vr:3,c:0xfacc15});arc(p.x,p.y+.35,p.z+.4,a.x,a.y,a.z,0xfde047,{d:.12,n:2,th:.14});ring(a.x,a.y,0xfacc15,.7,.5,{d:.2,w0:1.3,w1:.6});T('burst',a.x,a.y,a.z+.2,{u:o,w:.95,w0:.3,l:.35,d:.22,c:0xfde68a})},
  wash(u,p,P){X.act(u,'throwx',.5);const L=pals(P,u,1.7,4);(L.length?L:[u]).forEach((o,i)=>{const a=at(o);for(let j=0;j<3;j++)toss('drop',p.x,p.y+.2,p.z+.3,a.x+rr(-.2,.2)/XK,a.y+rr(-.1,.2),a.z+.2,.3,.35,{w:.2,d:.05*i+j*.05,c:0x7dd3fc});for(let j=0;j<2;j++)T('bubble',a.x+rr(-.25,.25)/XK,a.y+rr(0,.3),a.z+.3,{u:o,vy:.55,w:rr(.15,.24),pop:.1,l:.8,d:.3+j*.1,c:0xdff6ff});T('spark',a.x+.2/XK,a.y+.35,a.z+.4,{u:o,w:.3,pop:.1,l:.4,d:.42})})},
  miss(u,p){if(!ok('miss',.12))return;X.act(u,'dodge',.35);for(let i=0;i<2;i++)T('ghost',p.x+(i?.12:-.05)*((u.id&1)?-1:1)/XK,p.y,p.z,{w:.85*(u.bp.mega?1.3:1),l:.28,d:i*.05,c:0xe0f2fe,a:.6,fi:.05});streaks(u,(u.id&1)?1:-1,0,0xffffff,3,{w:.55})},
  reflect(u,p,P){if(!ok('mir',.12))return;X.act(u,'dodge',.4);const L=near(P,u,6,t=>fresh(t,u.bp.mir.d)||t.dis>1.2),q=L[0];T('mirror',p.x,p.y-.05,p.z+.6,{u,w:.85,pop:.1,l:.65});T('burst',p.x+.1/XK,p.y+.1,p.z+.7,{u,w:.9,w0:.2,l:.18,d:.06});if(q){arc(p.x,p.y,p.z,q.x,q.y,TZ,0x7dd3fc,{d:.1,n:2,th:.12});boom(q.x,q.y,TZ,0x7dd3fc,.75,{d:.16});T('star',q.x,q.y+.35,TZ+.3,{orb:.3,os:6,w:.2,l:1,d:.3});T('star',q.x,q.y+.35,TZ+.3,{orb:.3,os:6,oa:PI,w:.2,l:1,d:.3})}X.snd('bf_ting')},
  grab(u,p){X.act(u,'peck',.6);if(X.four)X.four('grab',u);T('bang',p.x+.4/XK,p.y+.8,p.z+.8,{u,w:.42,pop:.12,l:.8});puffs(p.x,p.y,.2,0xfacc15,5,.4)},
  moongate(u,p){X.act(u,'puffup',.8);T('sonic',p.x,p.y+.55,p.z+.7,{u,w:.9,w0:.4,l:.6,c:0xc4b5fd});for(const q of[-.35,.35])for(let i=0;i<3;i++)T('puff',p.x+q+rr(-.12,.12),p.y+.2+rr(-.1,.1),.6,{w:.44,w0:.5,w1:1.3,l:.6,d:i*.05,c:0x5b4b8a})}};
 X.AB=AB;
 /* 쓰러질 때·지나갔을 때 */
 function gone(s,P){const u=s.u,b=u.bp,p={x:u.x,y:BH-u.y,z:b.t==='A'?1.4:.35},esc=u.hp>0||u.y>=EY-.05;
  if(esc){if((b.steal||b.drain)&&u.y>=EY-.3&&ok('loot',.15)){const c=b.steal?'coin':'plus';for(let i=0;i<6;i++)T(c,p.x+rr(-.5,.5)/XK,p.y+rr(-.1,.2),.5,{vx:rr(-1,1)/XK,vy:rr(1.4,2.6),vz:1,g:5,w:.34,vr:rr(-4,4),l:.9,d:i*.03,c:b.steal?0xffffff:0xff7a9a})}return}
  if(!ok('die'+b.id,.1))return;
  if(b.rej){const L=pals(P,u,1.8,3,o=>o.ivT>S.t+1.4);T('stamp',p.x,p.y+.1,1,{w:.85,w0:1.8,w1:1,l:.6,fi:.6,r:-.25,fin:.05});G('ring',p.x,p.y,{w:3.4,w0:.2,l:.5,d:.12,c:0xef4444,fi:.4});L.forEach((o,i)=>{const a=at(o);T('stamp',a.x+.32/XK,a.y+.45,a.z+.6,{u:o,w:.42,w0:2,w1:1,l:1.2,d:.18+i*.07,fi:.8,r:.2,fin:.05});ring(a.x,a.y,0xfacc15,.6,.5,{d:.25+i*.07})});X.shake(.04,.18);X.snd('bf_stamp')}
  if(b.split){for(let i=0;i<5;i++)T('shell',p.x,p.y,p.z+.2,{vx:rr(-1.8,1.8)/XK,vy:rr(-.6,1.2),vz:2.2,g:8,w:.27,vr:rr(-9,9),l:.7});for(const q of[-1,1])T('egg',p.x,p.y,.4,{to:[p.x+q*.32/XK,p.y-.1,.2],arc:.45,l:.35,w:.4,vr:q*8,fi:.95})}
  if(b.robo){bits('chip',p.x,p.y,.6,0xc7d2fe,8,2.6,{w:.27});ring(p.x,p.y,0xa78bfa,1.9,.5);X.shake(.06,.25)}
  if(b.carry){for(let i=0;i<6;i++)T('case',p.x,p.y,p.z,{vx:rr(-2,2)/XK,vy:rr(-.7,1.2),vz:2.2,g:7,w:.38,vr:rr(-7,7),l:.85,d:i*.03,c:[0xef4444,0x38bdf8,0xfacc15,0x4ade80][i&3]});boom(p.x,p.y,p.z,0xffffff,1.5);bits('feather',p.x,p.y,p.z,0xffffff,6,1.6,{w:.32,g:2.5,l:1})}
  if(b.dd){const c=EC[(b.ord||[])[1]]||0xffffff,k=b.dd[0].k;if(b.id==='m_puffin'){for(let q=0;q<3;q++){const cx=p.x+[-.6,.6,0][q],cy=p.y+[.3,.2,.8][q],co=[0xf472b6,0x67e8f9,0xfde047][q];T('burst',cx,cy,1.4,{w:1,w0:.2,l:.25,d:q*.16,c:co});for(let i=0;i<8;i++)T('streak',cx,cy,1.4,{f:1,w:.36,h:.22,r:i*PI/4,vx:Math.cos(i*PI/4)*2.6/XK,vy:Math.sin(i*PI/4)*2.6,dr:3,l:.5,d:q*.16,c:co})}}else{const g=EC.dark;G('splat',p.x,p.y,{w:2.4,w0:.25,l:4,c:0x7cb518,a:.85,fi:.8});for(let i=0;i<6;i++)T('bubble',p.x+rr(-.7,.7)/XK,p.y+rr(-.5,.5),.2,{vy:.4,w:rr(.16,.28),pop:.1,l:.8,d:.2+i*.3,c:g})}
   near(P,u,b.dd[0].R+.1,t=>t.emo&&t.emo.u>S.t+.8).slice(0,3).forEach((q,i)=>hex(k,k==='zp'?0xfde047:EC.dark,p.x,p.y,p.z,q,i*.05))}}
 /* 새 하나: 앞 장면과 비교 */
 function watch(u,m,P,dt,busy){const b=u.bp,s=ST.get(u.id);let n=s;if(!s||s.u!==u&&s.b!==b){n={u,b,ph:(u.id*2.399)%(2*PI),x:u.x,y:u.y,vx:0,h0:0,hp:u.hp,sh:u.sh,bt:rr(0,.5)};ST.set(u.id,n);save(n,u,P);return n}n.u=u;
  if(n.b!==b){if(b.id==='archaeo_g')AB.hatchrage(u,at(u));n.b=b;n.mv=null;save(n,u,P);return n}
  const p=at(u);
  if(b.heal&&u.ht!=null&&u.ht<n.ht)AB.heal(u,p,P);
  if(b.peck&&up(u.pk,n.pk))AB.peck(u,p,P);if(b.zap&&up(u.pk,n.pk))AB.zap(u,p,P);
  if(b.sulk&&up(u.sk,n.sk))AB.sulk(u,p,P);if(b.poop&&up(u.pp,n.pp))AB.poop(u,p,P);if(b.acid&&up(u.ac,n.ac))AB.acid(u,p,P);
  if(b.coffee&&up(u.cf,n.cf))AB.coffee(u,p);if(b.umb&&up(u.ub,n.ub))AB.umb(u,p,P);if(b.cof&&up(u.cfT,n.cfT))AB.treat(u,p,P);
  if(b.bur){if(u.bur>0&&!(n.bur>0))AB.dig(u,p);else if(!(u.bur>0)&&n.bur>0)AB.undig(u,p);if(u.bur>0){const q=m.userData.mnd;if(q)q.visible=false}if(u.bur>0&&(n.tr=(n.tr||0)-dt)<=0){n.tr=.16;T('puff',p.x+rr(-.15,.15)/XK,p.y+.2,.1,{w:.26,w0:.5,w1:1.3,l:.45,c:0xb98d5f,lo:1})}}
  if(b.cpy&&(u.cpN||0)>(n.cpN||0))AB.copy(u,p);if(b.stl&&up(u.slT,n.slT)&&u.slT>1)AB.steal(u,p,P);if(b.ut&&u.utd&&!n.utd)AB.uturn(u,p);if(b.brk&&up(u.bk,n.bk)&&u.bk>1)AB.off(u,p,P);
  if(b.wig&&u.wg&&!n.wg)AB.wig(u,p,P);if(b.grab&&u.carry&&!n.car)AB.grab(u,p);if(b.rage&&u.hp<hpOf(u)*.35){if(n.hp>=hpOf(u)*.35)AB.rage(u,p);else if((n.tr=(n.tr||0)-dt)<=0&&!busy){n.tr=.4;for(const q of[-1,1])T('puff',p.x+q*.22/XK,p.y+.2,p.z+.4,{u,vx:q*1/XK,vy:.3,dr:2,w:.2,w1:1.4,l:.4,lo:1})}}
  if(u.jt>0&&!(n.jt>0))AB.jump(u,p);else if(!(u.jt>0)&&n.jt>0)AB.land(u,p);
  if(n.rv&&!u.rv&&u.hp>0)AB.revive(u,p);if((u.ext||0)>(n.ext||0))AB.extinct(u,p);if(n.sh>0&&!(u.sh>0)&&!b.coffee|0)AB.shbreak(u,p);else if(n.sh>0&&!(u.sh>0)&&b.coffee)AB.shbreak(u,p);
  if(b.stealth||n.vl){const hd=(b.stealth&&u.y<BH*b.stealth||u.vl>0)&&!u.seen;if(n.hd&&!hd&&u.hp>0)AB.poof(u,p);n.hd=hd}
  if((b.dash||b.id==='roadrunner')&&u.dsD>0){if(!(n.dsD>0))AB.dash(u,p);else if((n.tr=(n.tr||0)-dt)<=0){n.tr=.09;streaks(u,0,-1,0xffffff,1,{lo:1});}}
  if(b.cap&&n.hp-u.hp>(u.mh||b.hp)*.055)AB.cap(u,p);if(b.fry&&u.hp>n.hp+1)AB.fry(u,p);if(b.lay&&u.lt<n.lt)AB.lay(u,p);
  if(b.tnt&&(!b.tnt.d||(n.age=(n.age||0)+dt)<b.tnt.d)&&(n.ta=(n.ta==null?.1:n.ta)-dt)<=0){n.ta=b.tnt.d?.9:2.4;AB.taunt(u,p)}
  if((b.ha||b.rs&&b.rs.R)&&(n.au=(n.au==null?.5:n.au)-dt)<=0){n.au=1.8;if(!busy)AB.aura(u,p)}
  if(b.tw&&u.tw0)b.tw.forEach((e,i)=>{if(n.tw&&(e.ch?0:up(u.tw0[i],n.tw[i])))twGo(u,p,P,e,i)});
  if(b.smn&&u.smT>n.smT+.5)AB.moongate(u,p);if(b.dive&&u.dvd&&!n.dvd)AB.dive(u,p);if(b.chute&&u.pcU>S.t&&!(n.pcU>S.t-.1))AB.chute(u,p);if(b.mw&&u.mwU>S.t&&u.mwU!==n.mwU)AB.moon(u,p);if(b.shg&&up(u.sgT,n.sgT))AB.sun(u,p,P);if(b.cln&&up(u.clT,n.clT))AB.wash(u,p,P);
  if(u.kbt>0&&!(n.kbt>0)&&u.kbt>5){X.act(u,b.hp<4000&&!b.boss?'tumb':'shove',.45);if(!busy)for(const q of[-.15,.15])T('streak',p.x+q/XK,p.y-.5,p.z,{f:1,w:.7,h:.14,r:PI/2,vy:-.6,l:.3,c:0xd1fae5,lo:1})}
  /* 상태가 보이게: 어질어질 별·불꽃·거품(바쁘면 쉼) */if(!busy&&(n.bt-=dt)<=0){n.bt=.55;if(u.hrV){}/* 청소기 뱃속 새의 별이 고양이 얼굴을 가렸음 */else if(u.stun>0&&!(u.fzT>S.t)&&!(S.t<X.iceU))for(const q of[0,PI])T('star',p.x,p.y+.5*m.scale.y,p.z+.75,{u,orb:.34,os:6,oa:n.bt*0+S.t*6+q,w:.27,l:.57,fi:.92,c:0xfde047,lo:1});else if(u.bn>0||u.pois>0&&u.bc)T('flame',p.x+rr(-.2,.2)/XK,p.y+.3,p.z+.3,{u,vy:.5,w:.36,w0:.7,w1:.4,l:.45,c:u.amp>0?0xa3e635:0xfb923c,lo:1});else if(u.ps>0||u.pois>0)T('bubble',p.x+rr(-.2,.2)/XK,p.y+.3,p.z+.3,{u,vy:.45,w:.15,pop:.1,l:.6,c:0xa3e635,lo:1})}
  save(n,u,P);return n}
 function twGo(u,p,P,e){const id=u.bp.id,c=EC[(u.bp.ord||[])[1]]||0xffffff,L=near(P,u,e.R+.15,t=>e.k==='rd'?A1((t.rdU||0)-S.t-e.d)<.3:e.k==='ts'?A1((t.tsU||0)-S.t-e.d)<.3:fresh(t,e.d)).slice(0,e.n);if(!L.length||!ok('tw'+id+e.k,.12))return;X.act(u,TWA[id]||'throwx',.65);if(X.four&&u.bp.ord&&ok('f4'+id,1.6)){const k=COMBO.find(q=>q.k.every(z=>u.bp.ord.includes(z)));X.four('mega',u,{c,sg:k&&'s_'+k.t,mo:({fire:['flame','spark'],ice:['flake','shard'],thunder:['bolt','spark'],wind:['feather','swirl'],dark:['bubble','skull']})[u.bp.ord[1]]})}L.forEach((q,i)=>hex(e.k,id==='m_rrun'?0xffffff:c,p.x,p.y,p.z,q,.12+i*.07));if(id==='m_rrun'){T('burst',p.x,p.y-.05,p.z+.6,{u,w:2.4,w0:.2,l:.16,d:.05});T('burst',p.x,p.y-.05,p.z+.6,{u,w:1.6,w0:.2,l:.14,d:.2})}if(e.k==='zp')X.snd('bf_zap')}
 const TWA={m_cassowary:'kick',m_secretary:'kick',m_hammer:'peck',m_ibis:'spit',m_pitohui:'spit',m_condor:'puffup',m_macaw:'puffup',m_rrun:'squish',m_kingf:'spit',m_ptarm:'jumpy'};
 const KEYS=['ht','pk','sk','pp','ac','cf','ub','cfT','bur','cpN','slT','utd','bk','wg','hp','jt','rv','ext','sh','dsD','lt','smT','dvd','pcU','mwU','sgT','clT','kbt'];
 function save(n,u){for(const k of KEYS)n[k]=u[k];n.car=!!u.carry;if(u.tw0)n.tw=u.tw0.slice();n.x=u.x;n.y=u.y}
 X.hooks=[];/* skillfx.js가 붙임 */
 function tick(dt,v){if(typeof S==='undefined'||!S||S.sim||typeof Sc==='undefined'||!Sc||!S.pl||!S.pl[v])return;init();const P=S.pl[v];if(TS.m.parent!==Sc){Sc.add(GS.m);Sc.add(TS.m)}
  if(v!==lastV||S.t<lastT-.5||S!==X._S){ST.clear();TS.L.length=GS.L.length=0;X.S2.forEach(q=>{q.L.length=0});for(const k in cool)delete cool[k];lastV=v;X._S=S;X.iceU=0;X.fresh=1}
  let d=S.t-lastT;lastT=S.t;if(!(d>0))d=(typeof paused!=='undefined'&&paused)?0:dt;d=Math.min(d,.12);X.dt=d;const n=P.units.length,busy=n>70||TS.L.length>130||calmLv()>1;X.busy=busy;
  if(d>0){const us=X._u||(X._u=new Set());us.clear();/* 90마리가 넘으면 한 마리를 두세 장면에 한 번만 살핌(능력 이펙트가 0.05초 늦을 뿐) */const sk=n>150?3:n>90?2:1,fr=X._f=(X._f||0)+1;for(const u of P.units){us.add(u.id);const s0=ST.get(u.id),w=sk===1||!s0||(u.id+fr)%sk===0,mv=s0&&n<=130;if(!w&&!mv)continue;const m=um.get(u.id);if(!m)continue;if(mv)move(u,m,s0,d,busy);if(w)watch(u,m,P,d*sk,busy)}
   ST.forEach((s,id)=>{if(!us.has(id)){ST.delete(id);if(X.fresh!==1)gone(s,P)}})}
  for(const h of X.hooks)h(P,d,v);X.fresh=0;stepS(GS,d);for(const q of X.S2){if(q.m.parent!==Sc)Sc.add(q.m);stepS(q,d)}stepS(TS,d);
  if(X.shd){Sc.position.x-=X.shd[0];Sc.position.y-=X.shd[1];X.shd=null}if(shT>0){shT-=d;const k=shA*Math.max(0,shT/shD);X.shd=[S1(shT*83)*k,Math.cos(shT*71)*k*.8];Sc.position.x+=X.shd[0];Sc.position.y+=X.shd[1]}}
 X.tick=tick;
 if(typeof artFx==='function'&&X.on){const _a=artFx;artFx=function(n,a){const r=_a(n,a);if(n==='update'&&X.on&&a)X.iso(()=>tick(a.dt||0,a.view));return r};
  const _p=popTxt;popTxt=function(u,t,c){const r=_p(u,t,c);if(X.on&&u&&u.bp&&u.id!=null&&S&&!S.sim)X.iso(()=>{if(t==='MISS!')AB.miss(u,at(u));else if(u.bp.mir&&/반사|미러/.test(t))AB.reflect(u,at(u),S.pl[view])});return r};
  if(typeof SFX!=='undefined'&&SFX.add){const A=SFX.add;A('bf_zap',(H,t)=>{H.noise(t,{ft:'highpass',f:2600,dur:.08,v:.1});H.tone(t,{type:'sawtooth',f:900,f2:180,dur:.12,v:.05})});A('bf_ting',(H,t)=>{[1760,2637].forEach((f,i)=>H.tone(t+i*.05,{type:'triangle',f,dur:.22,v:.07}))});A('bf_stamp',(H,t)=>{H.tone(t,{type:'sine',f:170,f2:60,dur:.16,v:.2});H.noise(t,{ft:'lowpass',f:900,dur:.06,v:.12})})}}
 X.count=()=>({T:TS?TS.k||0:0,G:GS?GS.k||0:0,st:ST.size});
 return X})();
