/* 🎯 타워 손맛(밤샘 12-24): 쏘기 직전 움찔 → 탄 → 닿는 순간 새가 밀리고 번쩍 → 잡으면 날아가며 쓰러짐. 그림만 바꿈(피해·속도·사거리 그대로).
   모든 탄·번개·파편을 사각형 한 묶음(드로우콜 1)으로 그림. 바닥이 밝아서 더하기 빛은 안 쓰고 진한 테두리로 덮어 그림.
   타워별 연출은 표 K[id]={pj:[그림,궤적,크기], mz:발사구, hit:닿는 순간, kd:잡는 모양}. 끄기 ?tfx=0. 회의록 docs/meetings/2026-12-24-밤샘_타워숙련.md */
const TFX=(()=>{const X={on:!/[?&]tfx=0/.test(typeof location!=='undefined'?location.search:''),n:0};if(!X.on||typeof THREE==='undefined'||typeof ART==='undefined')return X;
const INK='#1b1430',N=520,PIx=Math.PI,rr=(a,b)=>a+rnd()*(b-a);let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};/* 게임 난수를 건드리지 않게 따로 */
/* ---------- 그림 64칸(가운데 0,0 · 오른쪽이 앞) ---------- */
const O=(g,f,c,w)=>{g.beginPath();f(g);g.lineJoin=g.lineCap='round';if(w!==0){g.strokeStyle=INK;g.lineWidth=(w||8)*2;g.stroke()}g.fillStyle=c;g.fill()},EL=(x,y,a,b,r)=>g=>g.ellipse(x,y,a,b??a,r||0,0,7),
 PO=(...p)=>g=>{g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath()},ST=(n,a,b,o)=>g=>{for(let i=0;i<n*2;i++){const q=i*PIx/n+(o||0),r=i%2?b:a;g[i?'lineTo':'moveTo'](Math.cos(q)*r,Math.sin(q)*r)}g.closePath()},
 BL=(n,R,k,s)=>g=>{const p=[];for(let i=0;i<n;i++){const a=i*2*PIx/n,r=R*(1+k*Math.sin(i*2.4+(s||0)));p.push([Math.cos(a)*r,Math.sin(a)*r])}for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?g.quadraticCurveTo(a[0],a[1],m[0],m[1]):g.moveTo((p[n-1][0]+a[0])/2,(p[n-1][1]+a[1])/2);if(!i)g.quadraticCurveTo(a[0],a[1],m[0],m[1])}g.closePath()},
 LN=(g,c,w,...p)=>{g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke()},
 CL=g=>{[[-24,8,20],[24,8,20],[-10,-12,24],[14,-10,22],[0,12,24]].forEach(([x,y,r])=>{g.moveTo(x+r,y);g.arc(x,y,r,0,7)})};
const D={
solid:g=>{g.fillStyle='#fff';g.fillRect(-64,-64,128,128)},
egg:g=>{O(g,EL(0,0,42,34),'#fffaf0');O(g,EL(-8,-10,20,10),'#fff',0);O(g,EL(6,18,24,8),'#f3dcb8',0)},
yolk:g=>{O(g,BL(9,42,.22),'#fff');O(g,EL(2,-2,21),'#ffb300',0);O(g,EL(-4,-8,7),'#fff3b0',0)},
shell:g=>O(g,PO(-34,-10,-14,-26,0,-12,14,-26,34,-8,20,26,-18,26),'#fff6e0'),
parcel:g=>{O(g,PO(-52,-34,-26,-18,-26,18,-52,34,-40,0),'#7dd3fc');O(g,PO(-28,-26,24,-26,50,0,24,26,-28,26),'#d99a55');O(g,PO(-4,-26,10,-26,10,26,-4,26),'#ff5b5b',0);O(g,PO(24,-26,50,0,24,26),'#b97835',0)},
feather:g=>{O(g,g=>{g.moveTo(-46,4);g.quadraticCurveTo(-6,-40,50,-6);g.quadraticCurveTo(0,30,-46,4)},'#fff');LN(g,'#94a3b8',5,-54,6,34,-4)},
acorn:g=>{O(g,g=>{g.ellipse(8,0,40,30,0,0,7)},'#d98a2b');O(g,EL(16,-10,18,7),'#ffcf7a',0);O(g,g=>{g.moveTo(-10,-34);g.quadraticCurveTo(-46,-30,-46,0);g.quadraticCurveTo(-46,30,-10,34);g.quadraticCurveTo(-20,0,-10,-34)},'#7a4a1c');LN(g,INK,10,-46,0,-58,-4)},
nut:g=>O(g,PO(-28,-14,8,-26,30,2,4,24,-22,18),'#d98a2b'),
crack:g=>{for(let i=0;i<7;i++){const a=i*.9+.2,L=36+i%3*9;LN(g,INK,11,0,0,Math.cos(a)*L*.5+5,Math.sin(a)*L*.5-4,Math.cos(a)*L,Math.sin(a)*L)}},
cracker:g=>{for(const c of[[INK,40],['#ffb84d',24],['#ffe0a3',8]]){g.beginPath();g.arc(-2,6,32,-2.9,.3);g.strokeStyle=c[0];g.lineWidth=c[1];g.lineCap='round';g.stroke()}},
net:g=>{O(g,EL(0,0,54),'rgba(214,250,255,.28)',5);for(const w of[[INK,11],['#fff',5]])for(let i=-36;i<=36;i+=24){const L=Math.sqrt(52*52-i*i);LN(g,w[0],w[1],i,-L,i,L);LN(g,w[0],w[1],-L,i,L,i)}g.beginPath();g.arc(0,0,54,0,7);g.strokeStyle='#ff9f1c';g.lineWidth=7;g.stroke()},
flame:g=>{const f=k=>g=>{g.moveTo(54*k,0);g.quadraticCurveTo(10*k,-46*k,-34*k,-26*k);g.quadraticCurveTo(-20*k,-8*k,-52*k,0);g.quadraticCurveTo(-20*k,8*k,-34*k,26*k);g.quadraticCurveTo(10*k,46*k,54*k,0)};g.save();O(g,f(1),'#ff4a12');g.restore();O(g,f(.7),'#ffa21f',0);O(g,f(.38),'#fff2a8',0)},
puff:g=>{g.save();O(g,CL,'#fff',7);g.restore();O(g,CL,'#fff',0);O(g,EL(6,18,30,10),'rgba(90,110,160,.22)',0)},
mist:g=>{const q=g.createRadialGradient(0,0,6,0,0,58);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.6,'rgba(255,255,255,.6)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(-64,-64,128,128)},
rock:g=>{O(g,BL(8,44,.12),'#5a2a22');O(g,BL(7,26,.2,2),'#ff5a1f',0);O(g,EL(-4,-6,11),'#ffe066',0);LN(g,'#ff8a1f',6,-34,14,-16,22,-6,34)},
splat:g=>O(g,g=>{for(let i=0;i<22;i++){const a=i*2*PIx/22,r=i%2?27:38+(i*7%5)*4;g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}g.closePath();[[46,-30,8],[-44,34,9],[-50,-20,6]].forEach(([x,y,r])=>{g.moveTo(x+r,y);g.arc(x,y,r,0,7)})},'#fff',6),
sun:g=>{O(g,ST(12,58,36),'#ffb300',4);O(g,EL(0,0,33),'#ffe45c',5);O(g,EL(0,0,18),'#fff',0)},
rocket:g=>{O(g,PO(-34,-30,-6,-14,-6,14,-34,30),'#ffd23f');O(g,PO(-30,-16,22,-16,22,16,-30,16),'#ff3b5c');O(g,PO(22,-22,58,0,22,22),'#2f6bff');LN(g,'#fff',7,-14,-15,-14,15);LN(g,'#fff',7,6,-15,6,15)},
star:g=>{O(g,ST(5,54,25,-PIx/2),'#fff');O(g,EL(-6,-8,9),'rgba(255,255,255,.9)',0)},
fried:g=>{O(g,BL(8,46,.16),'#eafaff');O(g,BL(8,40,.16),'#fff',0);O(g,EL(4,0,20),'#ffab00',0);O(g,EL(-2,-7,7),'#fff0a8',0);LN(g,'#38c6ff',5,-40,14,-28,30);LN(g,'#38c6ff',5,26,-34,38,-20)},
shard:g=>{O(g,PO(58,0,8,-20,-46,-10,-54,0,-46,10,8,20),'#46cdf5');O(g,PO(56,0,8,-18,-46,-9,-50,0),'#e6fbff',0)},
crys:g=>{O(g,PO(0,-56,20,-22,17,46,-17,46,-20,-22),'#46cdf5');O(g,PO(0,-54,-19,-22,-15,44,0,44),'#d9f8ff',0)},
flake:g=>{for(const c of[[INK,17],['#fff',8]])for(let i=0;i<6;i++){const a=i*PIx/3,x=Math.cos(a),y=Math.sin(a);LN(g,c[0],c[1],0,0,x*50,y*50);for(const s of[-.6,.6])LN(g,c[0],c[1],x*28,y*28,x*28+Math.cos(a+s)*17,y*28+Math.sin(a+s)*17)}O(g,EL(0,0,9),'#38c6ff',0)},
zap:g=>{O(g,ST(9,58,24,.2),'#ffd400',5);O(g,ST(9,36,15,.2),'#fff',0)},
cloud:g=>{g.save();O(g,CL,'#6b6488',7);g.restore();O(g,CL,'#6b6488',0);O(g,EL(-8,-18,16,8),'#938cb5',0);LN(g,INK,6,-24,-4,-8,2);LN(g,INK,6,24,-4,8,2);O(g,EL(-13,9,5),'#fff',0);O(g,EL(13,9,5),'#fff',0);LN(g,INK,5,-9,25,0,20,9,25)},
leaf:g=>{O(g,g=>{g.moveTo(-44,0);g.quadraticCurveTo(0,-44,52,0);g.quadraticCurveTo(0,44,-44,0)},'#3ddc6b');LN(g,'#12723a',6,-58,0,34,0);LN(g,'#12723a',4,-8,0,8,-14);LN(g,'#12723a',4,-8,0,8,14)},
arc:g=>{for(const c of[[INK,27],['#fff',13]]){g.beginPath();g.arc(-34,0,58,-.85,.85);g.strokeStyle=c[0];g.lineWidth=c[1];g.lineCap='round';g.stroke()}},
bubble:g=>{O(g,EL(0,0,48),'rgba(190,236,255,.75)',5);g.beginPath();g.arc(0,0,42,.3,1.6);g.strokeStyle='#ff9be0';g.lineWidth=7;g.stroke();O(g,EL(-18,-18,12,8,-.7),'#fff',0);O(g,EL(20,-22,5),'#fff',0)},
spud:g=>{LN(g,INK,15,-60,0,60,0);LN(g,'#e2b277',7,-60,0,60,0);for(let i=0;i<5;i++)O(g,EL(-32+i*16,0,9,34-Math.abs(i-2)*3,.35),i%2?'#ffdc6b':'#ff9f1c',5)},
chip:g=>{O(g,EL(0,0,34,28),'#ffcf4d');O(g,EL(-4,-4,17,12),'#fff0b0',0)},
virus:g=>{for(let i=0;i<8;i++){const a=i*PIx/4;LN(g,INK,16,0,0,Math.cos(a)*48,Math.sin(a)*48);O(g,EL(Math.cos(a)*48,Math.sin(a)*48,6),'#a3ff4d',4)}O(g,EL(0,0,34),'#3fcf4a');O(g,EL(-12,-5,8),'#fff',0);O(g,EL(13,-5,8),'#fff',0);O(g,EL(-10,-4,4),INK,0);O(g,EL(12,-4,4),INK,0);LN(g,INK,5,-10,13,0,18,11,12)},
sauce:g=>{O(g,g=>{g.moveTo(-56,0);g.quadraticCurveTo(-14,-12,2,-32);g.arc(16,0,34,-2,2);g.quadraticCurveTo(-14,12,-56,0)},'#e8202e');O(g,EL(22,-12,12,7),'#ffb0a0',0);[[8,10],[26,8],[0,-6]].forEach(([x,y])=>O(g,EL(x,y,4),'#ffe066',0))},
bucket:g=>{O(g,PO(-34,-30,34,-30,24,36,-24,36),'#d0843f');O(g,EL(0,-30,34,11),'#bfefff');LN(g,'#7a4318',7,-30,-6,30,-6);LN(g,'#7a4318',7,-26,16,26,16)},
pop:g=>{const f=g=>[[-20,6,22],[20,8,21],[0,-18,24],[2,18,20]].forEach(([x,y,r])=>{g.moveTo(x+r,y);g.arc(x,y,r,0,7)});O(g,f,'#fff4c9',7);O(g,f,'#fff4c9',0);O(g,EL(2,4,10),'#ffb300',0)},
fswirl:g=>{O(g,BL(10,48,.12),'#e8330f');for(let k=0;k<2;k++){g.beginPath();for(let t=0;t<=1;t+=.05){const a=k*PIx+t*4.4,r=4+t*38;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.strokeStyle=k?'#ffb020':'#fff0a0';g.lineWidth=13;g.lineCap='round';g.stroke()}},
swirl:g=>{for(const c of[[INK,24],['#fff',12]])for(let k=0;k<2;k++){g.beginPath();for(let t=0;t<=1;t+=.05){const a=k*PIx+t*3.6,r=6+t*42;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.strokeStyle=c[0];g.lineWidth=c[1];g.lineCap='round';g.stroke()}},
chili:g=>{O(g,g=>{g.moveTo(-34,-14);g.quadraticCurveTo(20,-34,56,16);g.quadraticCurveTo(8,18,-34,16);g.closePath()},'#f01f2b');O(g,EL(2,-9,20,5,.2),'#ffb3a6',0);O(g,PO(-34,-18,-22,-10,-24,14,-36,18,-44,2),'#2fae4a');LN(g,INK,13,-44,2,-58,-8)},
bingsu:g=>{O(g,PO(-46,6,46,6,28,44,-28,44),'#59c3ff');O(g,g=>{g.moveTo(-44,8);g.quadraticCurveTo(-36,-46,0,-48);g.quadraticCurveTo(36,-46,44,8);g.closePath()},'#fff');O(g,g=>{g.moveTo(-26,-24);g.quadraticCurveTo(0,-56,26,-24);g.quadraticCurveTo(12,-8,0,-20);g.quadraticCurveTo(-12,-4,-26,-24)},'#ff4f8b',0);O(g,EL(-16,-2,7),'#7a2530',0);O(g,EL(12,-4,7),'#7a2530',0)},
cone:g=>{O(g,PO(-56,0,6,-22,6,22),'#e2a052');LN(g,'#9a5f22',4,-34,-6,-2,14);LN(g,'#9a5f22',4,-34,6,-2,-14);O(g,EL(22,0,32),'#ff8ed0');O(g,EL(14,-12,10,6),'#ffe0f3',0);O(g,EL(34,12,9),'#7fd94a',0);O(g,EL(20,18,6),'#7fd94a',0)},
alert:g=>{O(g,PO(0,-52,54,42,-54,42),'#ff2f3f');O(g,PO(0,-30,35,32,-35,32),'#fff',0);LN(g,INK,12,0,-12,0,10);O(g,EL(0,24,7),INK,0)},
plug:g=>{LN(g,INK,17,-60,0,-20,0);LN(g,'#9be815',8,-60,0,-20,0);O(g,PO(-24,-28,12,-28,24,-14,24,14,12,28,-24,28),'#a855f7');LN(g,INK,19,24,-13,48,-13);LN(g,INK,19,24,13,48,13);LN(g,'#ffe066',9,26,-13,48,-13);LN(g,'#ffe066',9,26,13,48,13)},
ghost:g=>{O(g,g=>{g.moveTo(-32,42);g.lineTo(-32,-6);g.arc(0,-6,32,PIx,0);g.lineTo(32,42);g.lineTo(16,30);g.lineTo(0,42);g.lineTo(-16,30);g.closePath()},'#f4fbff',6);O(g,EL(-12,-8,5,7),INK,0);O(g,EL(12,-8,5,7),INK,0);O(g,PO(-6,4,6,4,0,14),'#ff9f1c',0)},
streak:g=>O(g,PO(56,0,-10,-9,-56,0,-10,9),'#fff',5),
ringc:g=>{for(const c of[[INK,9],['#fff',5]]){g.beginPath();g.arc(0,0,57,0,7);g.strokeStyle=c[0];g.lineWidth=c[1];g.stroke()}},
pow:g=>{O(g,ST(9,59,38,.1),'#ff4f64',4);O(g,ST(9,43,28,.1),'#fff',0)},
scorch:g=>{const q=g.createRadialGradient(0,0,4,0,0,56);q.addColorStop(0,'rgba(40,22,30,.85)');q.addColorStop(.55,'rgba(40,22,30,.5)');q.addColorStop(1,'rgba(40,22,30,0)');g.fillStyle=q;g.fillRect(-64,-64,128,128)},
drop:g=>{O(g,g=>{g.moveTo(44,0);g.quadraticCurveTo(0,-34,-26,-22);g.arc(-22,0,26,-1.7,1.7,true);g.quadraticCurveTo(0,34,44,0)},'#fff');O(g,EL(-24,-8,8,5),'rgba(255,255,255,.9)',0)},
flash:g=>{O(g,ST(8,56,30,.2),'#fff',4)},
bolt:g=>O(g,PO(14,-56,-30,8,-4,8,-14,56,32,-12,6,-12),'#ffd400',7),
/* 숙련 특기용 */
coin:g=>{O(g,EL(0,0,46),'#ffc21a');O(g,EL(0,0,31),'#ffe37a',5);O(g,PO(-15,-15,-7,15,0,-2,7,15,15,-15,8,-15,5,2,0,-12,-5,2,-8,-15),'#7a4a00',0)},
link:g=>{for(const [w,c] of [[25,INK],[12,'#ffd23f']]){g.strokeStyle=c;g.lineWidth=w;for(const x of[-21,21]){g.beginPath();g.ellipse(x,0,24,16,0,0,7);g.stroke()}}},
zz:g=>{for(const [x,y,k] of[[-22,22,.8],[20,-18,1.15]]){g.save();g.translate(x,y);g.scale(k,k);for(const [w,c] of[[24,INK],[13,'#6f8dff']]){g.strokeStyle=c;g.lineWidth=w;g.lineJoin=g.lineCap='round';g.beginPath();g.moveTo(-18,-18);g.lineTo(18,-18);g.lineTo(-18,18);g.lineTo(18,18);g.stroke()}g.restore()}},
moon:g=>O(g,g=>{g.arc(0,0,46,.6,5.2);g.quadraticCurveTo(-14,-8,38,26)},'#dfe6ff'),
scope:g=>{for(const [w,c] of[[17,INK],[8,'#ff2f3f']]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.arc(0,0,37,0,7);g.stroke();for(let i=0;i<4;i++){const a=i*PIx/2;g.beginPath();g.moveTo(Math.cos(a)*22,Math.sin(a)*22);g.lineTo(Math.cos(a)*54,Math.sin(a)*54);g.stroke()}}},
date:g=>{O(g,g=>g.rect(-46,-38,92,80),'#fff');O(g,g=>g.rect(-46,-38,92,24),'#ff3b4b');for(const [w,c] of[[15,'#ff3b4b']]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(-18,0);g.lineTo(18,30);g.moveTo(18,0);g.lineTo(-18,30);g.stroke()}},
bell:g=>{O(g,EL(0,38,13),'#c98a00');O(g,g=>{g.moveTo(-46,32);g.quadraticCurveTo(-32,20,-32,-8);g.arc(0,-10,32,PIx,0);g.quadraticCurveTo(32,20,46,32)},'#ffcf2e')},
back:g=>{for(const y of[-20,18])O(g,PO(0,y-34,44,y+4,26,y+18,0,y-6,-26,y+18,-44,y+4),'#5ee0ff')}};
const KN=Object.keys(D),KI={};KN.forEach((k,i)=>KI[k]=i);X.D=D;
/* ---------- 묶음 그리기 ---------- */
let M=null,M0=null,CK=0,at={},atG={},Sc0=null;
function mk(){const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');KN.forEach((k,i)=>{g.save();g.beginPath();g.rect(i%8*128,(i>>3)*128,128,128);g.clip();g.translate(i%8*128+64,(i>>3)*128+64);g.scale(.96,.96);D[k](g);g.restore()});X.cv=c;
 const t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearMipmapLinearFilter;t.flipY=false;const G=new THREE.InstancedBufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));G.setIndex([0,1,2,0,2,3]);G.userData.cached=1;
 for(const [n,s] of[['iP',4],['iA',4],['iD',4],['iC',3]]){const a=new THREE.InstancedBufferAttribute(new Float32Array(N*s),s);a.setUsage(THREE.DynamicDrawUsage);G.setAttribute(n,a);at[n]=a}
 const m=new THREE.ShaderMaterial({uniforms:{uT:{value:t}},transparent:true,depthWrite:false,depthTest:false,side:THREE.DoubleSide,
  vertexShader:'attribute vec4 iP,iA,iD;attribute vec3 iC;varying vec2 vU;varying vec4 vC;void main(){vC=vec4(iC,iA.w);float k=floor(iP.w+.5),X=mod(k,8.),Y=floor(k/8.+.001);vU=(vec2(X,Y)+vec2(position.x+.5,.5-position.y)*.97+.015)/8.;vec2 q=position.xy;float c=cos(iA.z),s=sin(iA.z);vec4 p;if(iD.w>2.5){q*=iA.xy;p=modelViewMatrix*vec4(iP.xyz+vec3(q.x*c-q.y*s,q.x*s+q.y*c,0.),1.);}else{p=modelViewMatrix*vec4(iP.xyz,1.);if(iD.w>.5){vec2 d=(modelViewMatrix*vec4(iD.xyz,0.)).xy;float L=length(d);d=L>.0001?d/L:vec2(1.,0.);q*=vec2(iD.w>1.5?L+iA.y*.7:iA.x,iA.y);p.xy+=d*q.x+vec2(-d.y,d.x)*q.y;}else{q*=iA.xy;p.xy+=vec2(q.x*c-q.y*s,q.x*s+q.y*c);}}gl_Position=projectionMatrix*p;}',
  fragmentShader:'uniform sampler2D uT;varying vec2 vU;varying vec4 vC;void main(){vec4 t=texture2D(uT,vU);float a=t.a*vC.a;if(a<.01)discard;gl_FragColor=vec4(t.rgb*vC.rgb,a);}'});
 M=new THREE.Mesh(G,m);M.frustumCulled=false;M.renderOrder=37;M.name='tfx';
 /* 바닥 얼룩·고리는 따로 한 묶음: 깊이를 봐서 새·타워 뒤로 들어감 */const G0=new THREE.InstancedBufferGeometry();G0.setAttribute('position',G.attributes.position);G0.setIndex(G.index);G0.userData.cached=1;for(const n in at){const a=new THREE.InstancedBufferAttribute(new Float32Array(160*at[n].itemSize),at[n].itemSize);a.setUsage(THREE.DynamicDrawUsage);G0.setAttribute(n,a);atG[n]=a}const m0=m.clone();m0.uniforms.uT.value=t;m0.depthTest=true;M0=new THREE.Mesh(G0,m0);M0.frustumCulled=false;M0.renderOrder=6;M0.name='tfxg'}
const flush=(Q,a)=>{const G=Q.geometry;G.instanceCount=ni;Q.visible=ni>0;if(ni)for(const n in a){a[n].needsUpdate=true;a[n].updateRange.count=ni*a[n].itemSize}};
const Ls=[[],[],[],[]],PR=[],BO=[],LQ=[],RE=[],CO=[];let free=[];X.stat=()=>({p:Ls.reduce((a,l)=>a+l.length,0),pr:PR.length,bo:BO.length,co:CO.length});
let q8=1;/* 새가 많으면 파편을 줄임 */
/* 조각 하나: o={s 크기,s1 끝 크기,h 세로 배율,v:[x,y,z],g 중력,dr 감속,r 각도,vr 회전,c 색,a 진하기,ly 층,l 수명,m 1=가는 방향으로 3=바닥,d 늦게 시작,in 톡 커지는 시간} */
let HC=0;/* 명중 그림을 그리는 중: 1 보통, 2 붐빔 → 얼굴·체력 줄을 비키게 발밑 쪽으로, 작고 짧게 */
function P(k,x,y,z,o){if(HC&&o.m!==3&&(o.ly??2)>0&&!o.v&&(o.s1||o.s||0)>.45){const q=HC>1?.68:.85;o=Object.assign({},o,{s:o.s*q,s1:(o.s1??o.s)*q,l:Math.min(o.l||.35,.28),a:(o.a??1)*.85});y-=.3;z-=.12}/* 붐비면 자잘한 명중 그림은 새 뒤로(깊이를 보는 묶음) */if(HC&&calmLv()&&(o.ly??2)>0&&!o.big){o=Object.assign({},o,{ly:0});z=Math.max(.12,z-.45)}const ly=o.ly??2,L=Ls[ly];if(L.length>150)return null;const p=free.pop()||{};p.k=KI[k];p.x=x;p.y=y;p.z=z;const v=o.v;p.vx=v?v[0]:0;p.vy=v?v[1]:0;p.vz=v?v[2]:0;p.t=-(o.d||0);p.l=o.l||.35;p.s=o.s||.4;p.s1=o.s1??p.s;p.h=o.h||1;p.r=o.r||0;p.vr=o.vr||0;p.c=o.c??0xffffff;p.a=o.a??1;p.g=o.g||0;p.dr=o.dr||0;p.m=o.m||0;p.in=o.in??.05;p.ax=o.ax||0;p.ay=o.ay||0;p.u=o.u||null;p.ox=o.ox||0;p.oy=o.oy||0;L.push(p);return p}
/* 붐빌 때(새 24마리 넘음) 화면 전체 한도: 고리 0.4초에 4개, 튀는 조각 0.12초에 18개 */let CRW=0,rT=-9,rN=0,bT=-9,bN=0;
const rOK=()=>{if(!CRW)return true;if(CK-rT>.4||CK<rT){rT=CK;rN=0}return rN++<[4,3,2,1][calmLv()]};
function burst(k,n,x,y,z,sp,o){if(CRW){if(CK-bT>.12||CK<bT){bT=CK;bN=0}if(bN>=[18,12,7,4][calmLv()])return;n=Math.min(n,[4,4,3,2][calmLv()]);bN+=n}n=Math.max(2,Math.round(n*q8));const a0=o.a0??rnd()*6.28,w=o.w??6.283;for(let i=0;i<n;i++){const a=a0+(w>6?i/n*w:(i/(n-1||1)-.5)*w)+rr(-.15,.15),v=sp*rr(.75,1.15);P(Array.isArray(k)?k[i%k.length]:k,x+Math.cos(a)*.12,y+Math.sin(a)*.12,z,Object.assign({},o,{v:[Math.cos(a)*v,Math.sin(a)*v,(o.up||0)*rr(.7,1.2)],r:rnd()*6.28,vr:o.vr==null?rr(-9,9):o.vr,c:Array.isArray(o.c)?o.c[i%o.c.length]:o.c}))}}
const gnd=(k,x,y,r,o)=>P(k,x,y,.09,Object.assign({m:3,s:r*2,ly:0,l:.7,in:.06},o)),rng=(x,y,z,r,c,o)=>rOK()&&P('ringc',x,y,z,Object.assign({m:3,s:r*.5,s1:r*2.1,l:.3,c,ly:r>1.3?0:1,in:0,a:r>1.3?.5:.9},o));
function bolt(x0,y0,z0,x1,y1,z1,c,w,l,o){if(BO.length>=[46,26,16,11][calmLv()])return;o=o||{};w*=[1,.9,.75,.65][calmLv()];BO.push({a:[x0,y0,z0],b:[x1,y1,z1],c,w,l,t:0,n:o.n||Math.max(3,Math.min(8,Math.round(Math.hypot(x1-x0,y1-y0,z1-z0)*3))),am:o.am??.3,cc:o.cc??0xffffff,j:-1,p:null})}
const cC={};const col3=c=>cC[c]||(cC[c]=[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255]);let ni=0;
function put(k,x,y,z,w,h,r,a,c,dx,dy,dz,m){if(ni>=N)return;const i=ni++,p=at.iP.array,q=at.iA.array,d=at.iD.array,e=at.iC.array,j=i*4,C=col3(c);p[j]=x;p[j+1]=y;p[j+2]=z;p[j+3]=k;q[j]=w;q[j+1]=h;q[j+2]=r;q[j+3]=a;d[j]=dx;d[j+1]=dy;d[j+2]=dz;d[j+3]=m;e[i*3]=C[0];e[i*3+1]=C[1];e[i*3+2]=C[2]}
function draw(dt){const at1=at;ni=0;at=atG;for(let ly=0;ly<4;ly++){const L=Ls[ly];if(ly===1){flush(M0,atG);at=at1;ni=0}
  if(ly===2){for(const pass of[0,1,2])for(const b of BO){const j=Math.floor(b.t/.05);if(j!==b.j){b.j=j;b.p=[];for(let i=0;i<=b.n;i++){const t=i/b.n,q=i&&i<b.n?b.am:0;b.p.push([b.a[0]+(b.b[0]-b.a[0])*t+(rnd()-.5)*q,b.a[1]+(b.b[1]-b.a[1])*t+(rnd()-.5)*q,b.a[2]+(b.b[2]-b.a[2])*t+(rnd()-.5)*q*.5])}}
    const u=b.t/b.l,f=u<.5?1.2:1.2*(1-(u-.5)/.5)+.1,w=pass===0?b.w*f+.055:pass===1?b.w*f:b.w*f*.42;for(let i=0;i<b.n;i++){const p=b.p[i],q=b.p[i+1];put(0,(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,0,w,0,1,pass===0?0x1b1430:pass===1?b.c:b.cc,q[0]-p[0],q[1]-p[1],q[2]-p[2],2)}}
   for(const p of PR){const t=Math.min(1,p.t),x=p.x0+(p.x1-p.x0)*t,y=p.y0+(p.y1-p.y0)*t,z=p.z0+(p.z1-p.z0)*t+p.arc*4*t*(1-t)+(p.fl?Math.sin(t*9)*.1:0),k=p.s*(.55+.45*Math.min(1,t*5))*(p.grow?.5+.7*t:1),st=p.dir?1+.28*Math.sin(Math.min(1,t*1.4)*PIx):1;p.x=x;p.y=y;p.z=z;
    if(p.dir)put(p.k,x,y,z,k*st,k/Math.sqrt(st),0,1,0xffffff,p.x1-p.x0,p.y1-p.y0,p.z1-p.z0+p.arc*4*(1-2*t),1);else put(p.k,x,y,z,k,k,p.t*p.sp,1,0xffffff,0,0,0,0)}}
  for(let i=0;i<L.length;i++){const p=L[i];if(p.t<0)continue;const u=p.t/p.l,s=p.t<p.in?.45+.75*p.t/p.in:p.t<p.in*2.2?1.2-.2*(p.t-p.in)/(p.in*1.2):1,w=(p.s+(p.s1-p.s)*(1-(1-u)*(1-u)))*(p.in?s:1),a=p.a*(u>.65?(1-u)/.35:1);
   if(p.m===1)put(p.k,p.x,p.y,p.z,w,w*p.h,0,a,p.c,p.ax||p.vx,p.ay||p.vy,p.ax||p.ay?0:p.vz,1);else put(p.k,p.x,p.y,p.z,w,w*p.h,p.r,a,p.c,0,0,0,p.m)}}
 flush(M,at)}
function tick(dt){for(const L of Ls)for(let i=L.length-1;i>=0;i--){const p=L[i];p.t+=dt;if(p.t<0)continue;if(p.t>=p.l){L[i]=L[L.length-1];L.pop();if(free.length<300)free.push(p);continue}const d=Math.max(0,1-p.dr*dt);p.vz-=p.g*dt;p.vx*=d;p.vy*=d;p.vz*=d;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.g&&p.z<.12){p.z=.12;p.vz*=-.35;p.vx*=.6;p.vy*=.6;p.vr*=.5}p.r+=p.vr*dt;if(p.u){if(!(p.u.hp>0)&&p.l-p.t>.15)p.t=Math.max(p.t,p.l*.66);else{p.x=p.u.x+p.ox;p.y=BH-p.u.y+p.oy}}}
 for(let i=BO.length-1;i>=0;i--){const b=BO[i];b.t+=dt;if(b.t>=b.l)BO.splice(i,1)}
 for(let i=PR.length-1;i>=0;i--){const p=PR[i];p.t+=dt/p.dur;if(p.t>=1){PR.splice(i,1);p.on();continue}if(p.tr&&(p.q=(p.q||0)+dt)>.045&&p.x!=null){p.q=0;p.tr(p)}}
 for(let i=LQ.length-1;i>=0;i--){const e=LQ[i];e.t-=dt;if(e.t<=0){LQ.splice(i,1);e.f()}}}
const later=(t,f)=>{if(LQ.length<60)LQ.push({t,f})};
/* ---------- 타워별 연출 표 ---------- */
const W0=0xffffff,ang=(ux,uy)=>Math.atan2(uy,ux);
const debris=(k,n,c)=>(x,y,z,ux,uy)=>burst(k,n,x,y,z,2.4,{s:.24,s1:.16,g:9,up:2.4,l:.5,c});
const FIRE3=(x,y,z,n,s)=>{for(let i=0;i<n;i++){const a=i/n*6.28+rnd();P('flame',x+Math.cos(a)*.22,y+Math.sin(a)*.18,z,{m:1,v:[Math.cos(a)*.35,1.1+rnd()*.5,.5],s:s*rr(.8,1.15),s1:s*.3,l:rr(.34,.5),h:.8,d:i*.025})}};
/* 닿는 순간: (x,y,z,ux,uy,L 레벨,b) — z는 새 몸 가운데 높이 */
const K={
egg:{pj:['egg','lob',.46,9],hit(x,y,z,ux,uy){P('yolk',x,y,z+.12,{s:.72,s1:.62,l:.42,r:rnd()*6});burst('shell',4,x,y,z,2.2,{s:.24,g:9,up:2,l:.45})}},
air:{pj:['parcel','dart',.72],mz:0x9be7ff,hit(x,y,z,ux,uy){P('pow',x,y,z,{s:.7,s1:.85,l:.22,r:rnd()*6});burst('feather',5,x,y,z,1.9,{s:.36,g:2.5,up:1.4,dr:1.5,l:.65,c:[W0,0x7dd3fc]});burst('nut',2,x,y,z,2,{s:.22,g:8,up:2,l:.4})}},
acorn:{pj:['acorn','lob',.62,11],rec:1.7,mz:0xffc46b,big:1,hit(x,y,z,ux,uy){gnd('crack',x,y-.1,.62,{l:.9,a:.75});rng(x,y,.12,.75,0xffc46b);P('pow',x,y,z,{s:.75,s1:1,l:.2,ly:1,r:rnd()*6});burst('nut',6,x,y,z,3,{s:.3,g:11,up:3,l:.55});for(const s of[-1,1])P('puff',x+s*.3,y-.15,.2,{v:[s*1.3,.1,.2],dr:3,s:.34,s1:.6,l:.42,c:0xe8c08a,ly:1})}},
snack:{pj:['cracker','spray',.42],hit(x,y){P('star',x,y,.5,{s:.3,l:.25,c:0xffd23f})}},
net:{pj:['net','lob',.95,2],grow:1,hit(x,y,z){P('net',x,y,z+.1,{s:1.15,s1:1.02,l:.62,ly:3,in:.07,a:.95});P('net',x,y,z+.1,{s:1.2,s1:1.05,l:.01});for(let i=0;i<4;i++){const a=i*1.57+.78;P('star',x+Math.cos(a)*.5,y+Math.sin(a)*.5,z,{s:.2,s1:.1,v:[Math.cos(a),Math.sin(a),.3],l:.3,c:0x7df3ff})}rng(x,y,.12,1,0x22d3ee)}},
lava:{pj:['rock','lob',.72,6],rec:1.3,mz:0xff7a1a,big:1,tr:p=>P('flame',p.x,p.y,p.z,{m:1,ax:p.x0-p.x1,ay:p.y0-p.y1,s:.36,s1:.12,l:.26,ly:1}),hit(x,y,z,ux,uy,L,b){gnd('splat',x,y-.12,.85,{c:0xff5a1f,l:.95,s:1.2,s1:1.75});gnd('splat',x,y-.12,.5,{c:0xffd23f,l:.8,s:.7,s1:1,r:1});burst('drop',7,x,y,.3,2.4,{m:1,c:[0xff5a1f,0xffb020],s:.34,s1:.18,g:9,up:3.6,l:.55});P('puff',x,y+.1,z+.2,{v:[0,.5,.8],s:.4,s1:.75,l:.5,c:0x6b5a5a,ly:1})}},
sun:{beam:[0xffb300,.34,.26,0xfff6c4],rec:1.5,mz:0xffe066,big:1,charge:['sun',.75],hit(x,y,z,ux,uy){gnd('scorch',x,y-.1,.8,{l:1.1});P('sun',x,y,z,{s:.5,s1:1.45,l:.3,vr:3,ly:1});burst('streak',7,x,y,z,3.6,{m:1,c:[0xffd23f,W0],s:.5,h:.5,dr:3,l:.3,vr:0});FIRE3(x,y,z,3,.42)}},
firework:{pj:['rocket','lob',.68],dir:1,mz:0xff7ab8,rec:1.2,tr:p=>P('star',p.x,p.y,p.z,{s:.2,s1:.05,l:.28,c:0xffe066,vr:6,ly:1}),hit(x,y,z,ux,uy,L,b,big){const C=[0xff3b5c,0xffd23f,0x35c4ff,0x3ddc6b,0xc77dff],n=big?13:9,v=big?5:3.7;P('pow',x,y,z,{s:big?1.3:.8,l:.2,ly:1});burst('star',n,x,y,z,v,{c:C,s:big?.42:.33,s1:.12,dr:3,g:1.2,up:.4,l:.62,ly:3});burst('streak',n,x,y,z,v*.62,{m:1,c:[W0,0xffe066],s:.4,h:.45,dr:3,l:.36});if(big)rng(x,y,z-.1,1.9,0xffd23f)}},
ice:{pj:['fried','lob',.62,8],hit(x,y,z){P('fried',x,y,z+.14,{s:.74,s1:.66,l:.45,r:rnd()*6});burst('shard',4,x,y,z,2.1,{m:1,s:.3,s1:.16,g:7,up:1.6,l:.42});P('flake',x+.3,y+.32,z+.3,{s:.34,l:.4,vr:3})}},
frost:{pj:['shard','dart',.66],mz:0x9be7ff,hit(x,y,z,ux,uy){for(let i=0;i<5;i++){const s=i-2;P('crys',x+s*.17,y-.16+Math.abs(s)*.07,z-.02,{s:.62-Math.abs(s)*.13,h:1,r:-s*.34,l:.46,in:.07,d:Math.abs(s)*.02,ly:i%2?1:2})}burst('shard',4,x,y,z,2.6,{m:1,s:.26,s1:.12,g:8,up:1.4,l:.35})}},
bliz:{self:1,rec:.9,mz:0,go(x,y,r){rng(x,y,.14,r,0x9be7ff,{l:.5});for(let i=0;i<10*q8+2;i++){const a=i/(10*q8+2)*6.28,v=r*2.7;P(i%2?'arc':'flake',x+Math.cos(a)*.4,y+Math.sin(a)*.4,.6,{m:i%2?1:0,v:[Math.cos(a)*v,Math.sin(a)*v,0],dr:2.1,s:i%2?.62:.44,s1:i%2?1:.3,h:1,c:i%2?0xd8f5ff:W0,l:.55,vr:4})}},hit(x,y,z){P('flake',x,y,z+.2,{s:.42,l:.35,vr:3})}},
static:{zap:[0xffd400,.1],mz:0xffe066,hit(x,y,z){P('zap',x,y,z,{s:.72,s1:.82,l:.2,r:rnd()*6});burst('streak',5,x,y,z,2.8,{m:1,c:[0xffd400,0xff7ac8],s:.36,h:.5,dr:2,l:.3})}},
storm:{sky:[0x8b7bff,.13],cloud:1,rec:.8,hit(x,y,z){P('zap',x,y,z,{s:.85,l:.22,c:0xc9c0ff,r:rnd()*6});gnd('scorch',x,y-.1,.5,{l:.8});burst('drop',5,x,y,z,1.9,{m:1,c:0x6db7ff,s:.24,g:9,up:2.4,l:.45})}},
breeze:{fan:1,rec:.7,pj:['leaf','dart',.56],hit(x,y,z,ux,uy){P('swirl',x+ux*.2,y+uy*.2,z+.1,{v:[ux*1.6,uy*1.6,0],s:1.25,s1:.8,l:.46,vr:-15,c:0x7ff5e0});for(let i=0;i<2;i++)P('arc',x-ux*.3,y-uy*.3,z,{m:1,v:[ux*3.4,uy*3.4,0],dr:3,s:.6,s1:1.05,l:.34,d:i*.07,c:0xc9fff5});burst('leaf',3,x,y,z,1.6,{s:.28,g:2,up:1,l:.5,dr:1,a0:ang(ux,uy),w:1.6})}},
wind:{pj:['bubble','float',.66,1],hit(x,y,z){rng(x,y,z,.7,0x9be7ff);burst('bubble',5,x,y,z,1.5,{s:.26,s1:.14,g:-1.2,up:.8,dr:1.5,l:.55,vr:0})}},
twister:{pj:['spud','dart',.82],mz:0xffd75e,rec:1.2,hit(x,y,z,ux,uy){P('swirl',x,y,z,{v:[ux,uy,0],s:.95,s1:.6,l:.4,vr:-17,c:0xffd75e});burst('chip',6,x,y,z,2.7,{s:.25,g:7,up:2.2,l:.55})}},
flu:{pj:['virus','lob',.66,5],mz:0x9dff57,hit(x,y,z){gnd('splat',x,y-.1,.7,{c:0x6be04a,l:.7});burst('virus',5,x,y,z,1.9,{s:.26,s1:.18,g:3,up:1.8,dr:1,l:.65});rng(x,y,.12,1.1,0x6be04a)}},
acid:{pj:['sauce','lob',.72],dir:1,mz:0xff5a4a,hit(x,y,z){gnd('splat',x,y-.12,.9,{c:0xe8202e,s:1.2,s1:1.85,l:1,r:rnd()*6});burst('drop',7,x,y,z,2.3,{m:1,c:[0xe8202e,0xff6a4a],s:.32,s1:.2,g:9,up:3,l:.5});P('splat',x,y,z+.1,{s:.55,l:.4,c:0xff4a3a,r:rnd()*6})}},
skunk:{pj:['puff','lob',.62,3],tint:0xcfe04a,mz:0xd6ea3c,rec:1.4,hit(x,y,z){for(let i=0;i<5;i++){const a=i*1.257;P('puff',x+Math.cos(a)*.2,y+Math.sin(a)*.2,.4,{v:[Math.cos(a)*1.3,Math.sin(a)*1.3,.3],dr:2.6,s:.42,s1:.75,l:.55,c:i%2?0xb7d52a:0xe6f27a,ly:1})}}},
steam:{pj:['bucket','lob',.66,8],mz:0xffffff,hit(x,y,z){burst('drop',5,x,y,z,2.2,{m:1,c:0x7ddcff,s:.28,g:9,up:2.4,l:.4});for(let i=0;i<5;i++)P('puff',x+(i-2)*.24,y-.05,.4+i%2*.15,{v:[(i-2)*.35,.25,1],dr:.8,s:.34,s1:.82,l:.75,d:i*.03,c:i%2?0xffd9e2:W0,ly:2})}},
plasma:{wave:0xff8a1f,mz:0xffb04a,rec:1.1,hit(x,y,z){P('pow',x,y,z,{s:.7,l:.2,ly:1,r:rnd()*6});burst('pop',6,x,y,z,2.2,{s:.3,s1:.26,g:9,up:3.4,l:.65});rng(x,y,z-.1,.6,0xffb04a)}},
firestorm:{pj:['fswirl','dart',.78,-20],mz:0xff9a2f,go(x,y,r){rng(x,y,.14,r,0xff7a1a,{l:.45});for(let i=0;i<8*q8+2;i++){const a=i/(8*q8+2)*6.28,v=r*2.2;P('flame',x+Math.cos(a)*.35,y+Math.sin(a)*.35,.5,{m:1,v:[Math.cos(a)*v,Math.sin(a)*v,0],dr:2.4,s:.55,s1:.35,l:.45})}},hit(x,y,z,ux,uy){FIRE3(x,y,z,3,.5);P('fswirl',x+ux*.2,y+uy*.2,z,{v:[ux,uy,0],s:.7,s1:.3,vr:-16,l:.38})}},
pyre:{pj:['chili','lob',.72,9],mz:0xff5a3a,tr:p=>P('flame',p.x,p.y,p.z,{m:1,ax:p.x0-p.x1,ay:p.y0-p.y1,s:.28,s1:.1,l:.2,ly:1}),hit(x,y,z){gnd('splat',x,y-.1,.8,{c:0xff3a12,l:.8});burst('chili',5,x,y,z,2.5,{s:.36,g:9,up:3,l:.55});FIRE3(x,y,z,4,.5)}},
aurora:{sky:[0x35d6ff,.13,0xffb8ec],hit(x,y,z){P('zap',x,y,z,{s:.7,l:.2,c:0x8fe9ff,ly:1,r:rnd()*6});P('flake',x,y,z+.15,{s:.62,s1:.5,l:.42,vr:4});burst('streak',5,x,y,z,2.5,{m:1,c:[0xff8ad8,0x35d6ff],s:.36,h:.5,dr:2,l:.32})}},
whiteout:{self:1,pj:['bingsu','lob',.74,0],mz:0xff9ac0,go(x,y,r){rng(x,y,.14,r,0xff9ac0,{l:.45});for(let i=0;i<9*q8+2;i++){const a=i/(9*q8+2)*6.28,v=r*2.5;P(i%3?'puff':'drop',x+Math.cos(a)*.35,y+Math.sin(a)*.35,.6,{m:i%3?0:1,v:[Math.cos(a)*v,Math.sin(a)*v,0],dr:2.2,s:.34,s1:.26,c:i%3?W0:0xff4f8b,l:.5,vr:3})}},hit(x,y,z){P('splat',x,y,z+.05,{s:.7,l:.4,r:rnd()*6});burst('drop',5,x,y,z,2,{m:1,c:[0xff4f8b,0x7a2530],s:.24,g:9,up:2.4,l:.45})}},
frostbane:{pj:['cone','lob',.76],dir:1,mz:0xff9ad6,hit(x,y,z){P('splat',x,y,z,{s:.85,l:.5,c:0xff8ed0,r:rnd()*6,ly:1});P('cone',x+.02,y+.16,z+.35,{m:1,ax:.05,ay:-1,s:.6,l:.62,ly:3});burst('drop',5,x,y,z,2,{m:1,c:[0xff8ed0,0x7fd94a],s:.26,g:9,up:2.4,l:.45})}},
tempest:{sky:[0xffd400,.13],alert:1,hit(x,y,z,ux,uy){P('zap',x,y,z,{s:.8,l:.22,r:rnd()*6});P('swirl',x+ux*.15,y+uy*.15,z,{v:[ux,uy,0],s:.8,s1:.45,l:.42,vr:-15,c:0x9fd8ff})}},
venomvolt:{plug:1,zap:[0x9be815,.1],mz:0xc79bff,hit(x,y,z){P('zap',x,y,z,{s:.68,l:.2,c:0xb6ff3a,ly:1,r:rnd()*6});burst('drop',6,x,y,z,2.1,{m:1,c:[0x9be815,0xa855f7],s:.27,g:8,up:2.4,l:.5})}},
miasma:{self:1,go(x,y,r){rng(x,y,.14,r,0xb7d52a,{l:.6});for(let i=0;i<9*q8+2;i++){const a=i/(9*q8+2)*6.28+.3,v=r*1.75;P(i%3?'puff':'leaf',x+Math.cos(a)*.35,y+Math.sin(a)*.35,.5,{v:[-Math.sin(a)*v*.6+Math.cos(a)*v,Math.cos(a)*v*.6+Math.sin(a)*v,0],dr:1.9,s:i%3?.42:.3,s1:i%3?.72:.2,c:i%3?(i%2?0xb7d52a:0xe6f27a):0xc79bff,l:.7,vr:3})}},hit(x,y,z,ux,uy){P('swirl',x,y,z,{v:[ux*.8,uy*.8,0],s:.7,s1:.4,l:.42,vr:-14,c:0xc8ea4a})}}};X.K=K;
const KD={fire:'fire',ice:'ice',thunder:'thunder',wind:'wind',dark:'dark'},kindOf=b=>KD[b.tech||(b.combo&&b.combo[0])]||'dust',AIRU=u=>u.bp.t==='A'&&!(u.gr>0);
const zB=air=>air?1.75:.62;
const tAt=(x,y)=>{const p=S.pl[view],r=Math.round(NEST?0:0);for(const row of p.grid)for(const t of row)if(t&&t._fx===x&&t._fy===y)return t;return null};
/* 새가 맞은 느낌: 닿을 때 밀리고 납작, 하얗게 번쩍 */
function mark(u,b,delay,ux,uy,amp){u._kb=kindOf(b);u._kt=CK+delay;u._kx=ux;u._ky=uy;u._ld=CK+delay;if(RE.length<70)RE.push({u,t:-delay,ux,uy,a:(u.bp.boss?.35:1)*amp})}
X.shoot=a=>{const{tower,x,y,tx,ty,air,b,big,lv}=a,k=K[tower];if(!k||!M||!b)return false;const L=Math.max(1,Math.min(4,lv||1)),FS=1+(L-1)*.1,p=S.pl[view],dd=Math.hypot(tx-x,ty-y)||1,ux=(tx-x)/dd,uy=(ty-y)/dd,z1=zB(air),z0=.95,R=(b.r||2)+(lv?(lv-1)*.12:0);X.n++;
 const t=tw(x,y);if(t){t._ks=CK;t._ux=ux;t._uy=uy;t._ra=k.rec||1}
 const mx=x+ux*.42,my=y+uy*.42;if(k.mz){P('flash',mx,my,z0,{s:(k.big?.62:.42)*FS,l:.11,in:.03,r:rnd()*6,c:k.mz,ly:3});if(k.big||L>2)for(const s of[-1,1])P('puff',mx,my,z0,{v:[ux*1.2-uy*s*1.3,uy*1.2+ux*s*1.3,.3],dr:4,s:.24,s1:.42,l:.3,ly:1})}
 const sty=k.pj&&k.pj[1],dur=k.pj?(sty==='dart'?Math.max(.15,dd/12):sty==='float'?Math.max(.24,dd/5):Math.max(.2,dd/8.5)):k.wave?Math.max(.12,dd/14):k.sky?.1:.02;
 /* 누가 맞나(그림용): 실제 피해는 게임이 이미 계산함 */let n=0;for(const u of p.units){const dx=u.x-tx,dy=BH-u.y-ty,d=Math.hypot(dx,dy),s=b.self||k.go?Math.hypot(u.x-x,BH-u.y-y)<=R:d<=(b.splash||.02);if(!s||n>=14)continue;n++;const q=b.self?[(u.x-x),(BH-u.y-y)]:d>.05?[dx,dy]:[ux,uy],l=Math.hypot(q[0],q[1])||1;mark(u,b,dur,q[0]/l,q[1]/l,(k.big?1.5:1)*(d<.05?1:.75))}
 const cr=p.units.length>24,land=()=>{if(cr&&k._lt<=CK&&CK-k._lt<[.14,.2,.28,.36][calmLv()]&&Math.hypot(k._lx-tx,k._ly-ty)<[1.2,1.4,1.7,2][calmLv()])return;/* 같은 타워 종류가 같은 곳을 거의 동시에 맞히면 한 번만 */k._lt=CK;k._lx=tx;k._ly=ty;HC=cr?2:1;try{k.hit&&k.hit(tx,ty,z1,ux,uy,L,b,big)}finally{HC=0}if(cr)return;if(L>3)rng(tx,ty,z1-.3,.8,0xffd23f,{l:.24});if(L>=4)burst('star',4,tx,ty,z1,2.4,{s:.22,s1:.08,c:0xffd23f,dr:2,up:1,l:.4})};
 if(k.go)k.go(x,y,R,L);
 if(k.fan)for(let i=0;i<3;i++)P('arc',x+ux*(.4+i*.12),y+uy*(.4+i*.12),z0-.2,{m:1,v:[ux*5.4,uy*5.4,(z1-z0)*2],dr:1.6,s:.45+i*.12,s1:.8+i*.1,c:i%2?W0:0x9ff5e6,l:.3,d:i*.05,a:.95});
 if(k.beam){const w=k.beam;bolt(mx,my,z0+.2,tx,ty,z1,w[0],w[1]*FS,w[2]*1.3,{am:0,n:1,cc:w[3]})}
 if(k.wave){const m=Math.max(3,Math.round(dd*2.2));for(let i=0;i<m;i++){const q=(i+.6)/m;P('arc',x+(tx-x)*q,y+(ty-y)*q,z0+(z1-z0)*q,{m:1,ax:ux,ay:uy,s:.62+q*.5,l:.36,d:q*dur,c:i%2?0xffd23f:k.wave})}}
 if(k.zap){bolt(mx,my,z0+.1,tx,ty,z1,k.zap[0],k.zap[1]*FS,.24);if(k.plug)P('plug',tx-ux*.25,ty-uy*.25,z1,{m:1,ax:ux,ay:uy,s:.62,l:.26,ly:3})}
 if(k.sky){const h=z1+1.5,ox=rr(-.2,.2);if(k.cloud)P('cloud',tx+ox,ty+.75,h,{s:.98*FS,s1:.9,l:.55,ly:3});if(k.alert)P('alert',tx,ty+.75,h,{s:.74*FS,l:.5,ly:3,in:.07});later(.09,()=>bolt(tx+ox,ty+.55,h-.25,tx,ty,z1,k.sky[0],k.sky[1]*FS,.28,{cc:k.sky[2]||W0,am:.4}))}
 if(k.pj){if(PR.length>=70)land();else{const m=sty==='spray'?3:1;for(let i=0;i<m;i++){const jx=m>1?Math.cos(i*2.1+rnd())*1.1:0,jy=m>1?Math.sin(i*2.1+rnd())*1.1:0;PR.push({k:KI[k.pj[0]],x0:mx,y0:my,z0,x1:tx+jx,y1:ty+jy,z1:m>1?.2:z1,t:0,dur:m>1?.4:dur,arc:sty==='lob'?.45+dd*.13:m>1?.9:0,fl:sty==='float',s:k.pj[2]*FS*1.12,dir:sty==='dart'&&!k.pj[3]||k.dir,sp:k.pj[3]??9,grow:k.grow,x:null,tr:k.tr||(L>=4?p=>P('star',p.x,p.y,p.z,{s:.18,s1:.05,l:.25,c:0xffd23f,ly:1}):sty==='dart'?p=>P('streak',p.x,p.y,p.z,{m:1,ax:ux,ay:uy,s:.4,s1:.1,h:.4,a:.7,l:.14,ly:1}):null),on:m>1?()=>k.hit(tx+jx,ty+jy):land})}}}else if(dur>.05)later(dur,land);else land();return true};
const tw=(x,y)=>{for(const m of tm.values())if(Math.abs(m.position.x-x)<.02&&Math.abs(m.position.y-y)<.02&&m.userData.t)return m.userData.t;/* 반동으로 밀린 순간엔 칸으로 찾음 */const p=S.pl[view],r=Math.round((BH-y-cellY(0))/(cellY(1)-cellY(0)));if(p.grid[r])for(let c=0;c<COLS;c++)if(p.grid[r][c]&&Math.abs(cellX(c,r)-x)<.02)return p.grid[r][c];return null};
/* ---------- 쏘기 직전 움찔·반동, 새 밀림, 쓰러지는 새 ---------- */
const FX2=[];/* 화면만 잠깐 바꾼 크기를 되돌릴 목록 */
function pose(dt){const p=S.pl[view];if(!p)return;const us=p.units;
 /* 체력 줄은 늘 이펙트 위에 */um.forEach(m=>{const d=m.userData;if(d.hbT)return;d.hbT=1;for(const[n,o]of[['bg',38],['f',39]]){const h=m.getObjectByName(n);if(h&&h.isMesh&&h.material&&h.material.isMeshBasicMaterial){h.material.transparent=true;h.renderOrder=o}}});
 tm.forEach(m=>{const t=m.userData.t;if(!t||t.bp.id==='wall'||t.carrier||t.dis>0)return;let ex=0,ey=0,sz=1,sx=1,rx=0,ry=0;const b=t.bp,cd=b.cd||1;
  if(b.d&&!b.pylon&&cd>=.5||b.snack){const W=Math.min(.34,cd*.32);if(t.cd>0&&t.cd<W){if(!t._wu){t._wu=1;t._wt=null;const R=trng(t);for(const u of us)if((b.glob||Math.hypot(u.x-m.position.x,BH-u.y-m.position.y)<=R)&&(!b.t||(b.t==='A')===AIRU(u))&&!(u.bur>0)){t._wt=u;break}if(t._wt){const k=K[b.id];if(k&&k.charge)P(k.charge[0],m.position.x,m.position.y,1.35,{s:.1,s1:k.charge[1],l:W,in:0,vr:5,ly:3})}}
    if(t._wt){const q=1-t.cd/W,e=q*q*(3-2*q),dx=t._wt.x-m.position.x,dy=BH-t._wt.y-m.position.y,d=Math.hypot(dx,dy)||1;sz=1-.24*e;sx=1+.13*e;ex=-dx/d*.1*e;ey=-dy/d*.1*e;if(cd>=1.2)ex+=Math.sin(CK*70)*.018*e}}else if(t.cd<=0||t.cd>W)t._wu=0}
  const a=CK-(t._ks??-9);if(a<.42){const r=t._ra||1,f=Math.exp(-a*9),o=Math.cos(a*24);sz*=1+.24*r*f*o;sx*=1-.09*r*f*o;const g=a<.05?1:Math.exp(-(a-.05)*11);ex-=t._ux*.13*r*g;ey-=t._uy*.13*r*g;rx=-t._uy*.2*r*f*o;ry=t._ux*.2*r*f*o}
  if(sz!==1||ex||ey){m.scale.x*=sx;m.scale.y*=sx;m.scale.z*=sz;m.position.x+=ex;m.position.y+=ey}m.rotation.x=rx;m.rotation.y=ry});
 for(let i=RE.length-1;i>=0;i--){const r=RE[i];r.t+=dt;const m=um.get(r.u.id),Lm=m&&m.userData.L;if(!m||r.t>.3){if(Lm&&r.w&&!(r.u.hit>0))Lm.emissiveIntensity=0;RE.splice(i,1);continue}
  if(r.t<0){if(Lm&&r.u.hit>0)Lm.emissiveIntensity=0;continue}/* 탄이 닿기 전엔 하얘지지 않게 */
  if(Lm){Lm.emissiveIntensity=r.t<.09?.6:0;r.w=1}const f=Math.exp(-r.t*13),o=Math.cos(r.t*22);if(m.userData.tfs!==CK){m.userData.tfs=CK;FX2.push([m,m.scale.x,m.scale.y,m.scale.z])}m.position.x+=r.ux*.17*r.a*f;m.position.y+=r.uy*.17*r.a*f;const s=.2*r.a*f*o;m.scale.x*=1+s;m.scale.y*=1-s*.7;m.scale.z*=1-s}
 for(let i=CO.length-1;i>=0;i--)if(corpse(CO[i],dt)){rmM(CO[i].m);CO.splice(i,1)}}
function endCo(){for(const c of CO)rmM(c.m);CO.length=0}
function tint(c,h,e){const L=c.L;if(!L||!L.color)return;L.color.setHex(h);if(L.emissiveIntensity!=null)L.emissiveIntensity=e}
function corpse(c,dt){c.t+=dt;if(c.t<0)return false;const m=c.m,l=c.l,u=c.t/l,k=c.k,air=c.air,B=c.big;if(!c.go){c.go=1;m.traverse(o=>{if(/^(f|bg|shd|nbsh|hp\d+|lvE|iceb)$/.test(o.name)||o===m.userData.talk||o===m.userData.bub)o.visible=false});const z=c.z+.45;
   if(k==='dust'){P('pow',c.x,c.y,z,{s:.8*B,s1:1.05*B,l:.18,ly:1,r:rnd()*6});tint(c,W0,.6)}else if(k==='fire'){tint(c,0x2b2024,0);FIRE3(c.x,c.y,z,4,.5*B)}else if(k==='ice'){tint(c,0x7fdcff,.12);P('flake',c.x,c.y,z+.2,{s:.6*B,l:.2})}else if(k==='thunder'){P('zap',c.x,c.y,z,{s:1*B,l:.18,ly:1,r:rnd()*6})}else if(k==='wind'){P('swirl',c.x,c.y,z,{s:1*B,s1:.6,l:l,vr:-16,ly:1,c:0xb6fff0})}else tint(c,0x7ddc3f,0)}
  if(u>=1){const x=m.position.x,y=m.position.y,z=m.position.z+.3,C=c.c;P('puff',x,y,z,{s:.5*B,s1:.95*B,l:.26,ly:1,c:k==='fire'?0x77696c:k==='dark'?0xc6ef8a:W0});
   if(k==='ice'){burst('shard',7,x,y,z,3,{m:1,s:.34*B,s1:.2,g:10,up:2.6,l:.5});burst('nut',3,x,y,z,2.2,{s:.2,g:9,up:2,c:0x9be7ff,l:.4})}
   else if(k==='thunder'){burst('streak',6,x,y,z,3,{m:1,c:[0xffd400,W0],s:.4,h:.5,dr:2,l:.32});burst('feather',4,x,y,z,1.4,{s:.3,c:0x4a4458,g:2,up:1.2,dr:1.5,l:.6})}
   else if(k==='dark'){P('ghost',x,y,z+.1,{v:[0,.25,1.3],s:.5*B,s1:.42,l:.85,ly:3,in:.1,a:.95})}
   else if(k==='fire'){burst('feather',3,x,y,z,1.2,{s:.26,c:0x3a2f35,g:2,up:1.2,dr:1.5,l:.6});burst('star',3,x,y,z,1.8,{s:.2,s1:.06,c:0xffa21f,up:1,l:.4})}
   else{burst('feather',6,x,y,z,2,{s:.34*B,c:[C,W0],g:2.4,up:1.6,dr:1.5,l:.7});burst('star',4,x,y,z,2.4,{s:.28,s1:.08,c:0xffd23f,dr:2,up:1,l:.45})}
   return true}
  const e=1-(1-u)*(1-u);let x=c.x,y=c.y,z=c.z,s=1,sz=1,r=0;
  if(k==='dust'){x+=c.ux*1.15*e;y+=c.uy*1.15*e;z+=1.1*4*u*(1-u)*.5;r=c.sp*u*8;s=1-.25*u;if(u>.3)tint(c,W0,0)}
  else if(k==='fire'){const j=Math.min(1,u*2);z+=.7*Math.sin(PIx*j)*(1-u);s=1-.15*u;sz=1+.2*Math.sin(u*20)*(1-u);x+=c.ux*.35*e;y+=c.uy*.35*e}
  else if(k==='ice'){x+=Math.sin(c.t*95)*.045;s=1.04}
  else if(k==='thunder'){const f=Math.floor(c.t/.05)%2;tint(c,f?0x14101f:0xfff3a0,f?0:.9);x+=Math.sin(c.t*120)*.06;z+=.18;s=f?1.08:.98}
  else if(k==='wind'){const a=u*9;x+=c.ux*1.6*e+Math.cos(a)*.25*u;y+=c.uy*1.6*e+Math.sin(a)*.25*u;z+=1.6*e;r=-u*16;s=1-.6*u}
  else{s=1+.35*e;sz=1-.85*e;tint(c,0x7ddc3f,0)}
  m.position.set(Math.max(-.6,Math.min(COLS+1,x)),y,z);m.rotation.z=r;m.scale.set(c.sx*s,c.sy*s,c.sz*s*sz);return false}
/* ---------- 게임에 끼우기 ---------- */
const o={};for(const n of['shoot','die','update','chain','wire','bolt','ignite','smoke','tesla','flame','fring','pulse','init'])o[n]=ART[n];
const ok=()=>X.on&&M&&S&&!S.sim;
ART.init=a=>{const r=o.init&&o.init(a);try{if(!M)mk();a.scene.add(M0,M)}catch(e){X.on=false;console.error('tfx',e)}return r};
ART.shoot=a=>{if(ok())try{if(X.shoot(a))return}catch(e){console.error('tfx',e)}return o.shoot(a)};
ART.chain=a=>{if(!ok())return o.chain(a);const dz=a.z>1?.35:.22;bolt(a.x,a.y,a.z+dz,a.tx,a.ty,a.tz+dz,a.col===0xfb923c?0xff8a1f:a.col===0x818cf8?0x8b7bff:a.col===0x93c5fd?0x35d6ff:a.col===0xa5b4fc?0xffd400:a.col===0xbef264?0x9be815:0xffd400,.065,.22,{am:.3});P('zap',a.tx,a.ty,a.tz+dz,{s:.4,l:.18,r:rnd()*6,c:a.col===0x93c5fd?0x8fe9ff:W0,ly:1});const kb=a.col===0x93c5fd?'ice':a.col===0xfb923c?'fire':'thunder';for(const u of S.pl[view].units)if(Math.abs(u.x-a.tx)<.01&&Math.abs(BH-u.y-a.ty)<.01){const d=Math.hypot(a.tx-a.x,a.ty-a.y)||1;mark(u,{tech:kb},.02,(a.tx-a.x)/d,(a.ty-a.y)/d,.7);break}};
ART.bolt=a=>{if(!ok())return o.bolt(a);const c=a.big?0xb39bff:0xffd400,x=a.x,y=a.y,z=a.z+.2,ox=rr(-.35,.35);bolt(x+ox,y+.7,4.4,x,y,z,c,a.big?.17:.13,.32,{am:.55,n:8});gnd('scorch',x,y-.08,.75,{l:1});gnd('crack',x,y-.08,.45,{l:.7,a:.6});P('zap',x,y,z+.1,{s:a.big?1.25:1,l:.22,ly:1,r:rnd()*6});rng(x,y,.12,1,0xffd400);burst('streak',6,x,y,z,3.2,{m:1,c:[0xffd400,W0],s:.42,h:.5,dr:2,up:1.4,l:.34});for(const u of S.pl[view].units)if(Math.hypot(u.x-x,BH-u.y-y)<.95){mark(u,{tech:'thunder'},0,0,1,1.1)}};
ART.tesla=a=>{if(!ok())return o.tesla(a);const t=tw(a.x,a.y);for(const q of a.pts){bolt(a.x,a.y,1.12,q[0],q[1],q[2]+.2,a.lv>=4?0xb07bff:0x3fa9ff,.07*(1+a.lv*.08),.17,{am:.34});P('zap',q[0],q[1],q[2]+.2,{s:.36,l:.14,c:0xbfe6ff,r:rnd()*6,in:.02})}if(a.pts.length){P('zap',a.x,a.y,1.15,{s:.4+a.lv*.05,l:.14,c:0xe3d4ff,r:rnd()*6,in:.02});if(t)t._kb=1;for(const u of S.pl[view].units)for(const q of a.pts)if(Math.abs(u.x-q[0])<.01&&Math.abs(BH-u.y-q[1])<.01){u._kb='thunder';u._kt=CK;u._kx=0;u._ky=1}}};
ART.smoke=a=>{if(!ok())return o.smoke(a);const r=a.r||.5,c=a.col??W0,n=Math.max(3,Math.round((3+r*2)*q8));for(let i=0;i<n;i++){const q=i/n*6.28+rnd();P('puff',a.x+Math.cos(q)*r*.35,a.y+Math.sin(q)*r*.35,.3,{v:[Math.cos(q)*r*.8,Math.sin(q)*r*.8,.35],dr:2.4,s:.26,s1:.34+r*.22,l:rr(.45,.65),c:i%2?c:W0,ly:1})}};
ART.ignite=a=>{if(!ok())return o.ignite(a);const u=a.u,x=u.x,y=BH-u.y;for(let i=0;i<5;i++){const q=i*1.257+rnd();P('flame',x+Math.cos(q)*.2,y+Math.sin(q)*.2,.4,{m:1,v:[Math.cos(q)*2.4,Math.sin(q)*2.4,.2],dr:2,s:.4,s1:.22,l:.36})}};
ART.pulse=a=>{if(!ok())return o.pulse(a);rng(a.x,a.y,.14,a.r,0x6cc3ff,{l:.4});rng(a.x,a.y,.14,a.r*.8,W0,{l:.34,d:.06})};
ART.fring=a=>{if(!ok())return o.fring(a);rng(a.x,a.y,.14,a.r,0xff7a1a,{l:.45});for(let i=0;i<14*q8;i++){const q=i/(14*q8)*6.28;P('flame',a.x+Math.cos(q)*.3,a.y+Math.sin(q)*.3,.45,{m:1,v:[Math.cos(q)*a.r*2.6,Math.sin(q)*a.r*2.6,0],dr:2.3,s:.62,s1:.4,l:.48})}};
ART.flame=a=>{if(!ok())return o.flame(a);const n=(a.ice?3:3)+(a.lv>=3?1:0),t=tw(a.x,a.y),ca=Math.cos(a.a),sa=-Math.sin(a.a);if(t){t._ux=ca;t._uy=sa;t._ks=CK-.03;t._ra=.32}
 for(let i=0;i<n;i++){const q=a.a+((i+.5)/n*2-1)*a.ang*.75+rr(-.12,.12),c=Math.cos(q),s=-Math.sin(q),v=a.r/.3*rr(.8,1.05);if(a.ice)P(i%2?'puff':'mist',a.x+c*.38,a.y+s*.38,.75,{v:[c*v,s*v,0],dr:1.6,s:.24,s1:rr(.62,.8),l:rr(.3,.4),c:i%2?0xe2f8ff:0x4cc3f5,ly:i%2?2:1,vr:3,in:0});else P('flame',a.x+c*.42,a.y+s*.42,.75,{m:1,v:[c*v,s*v,0],dr:1.5,s:.34,s1:rr(.62,.82)*(a.lv>=2?1.12:1),h:.85,l:rr(.26,.36),in:0})}
 if(a.ice&&rnd()<.6){const q=a.a+rr(-1,1)*a.ang*.6,k=a.r*rr(.55,.9);P('flake',a.x+Math.cos(q)*k,a.y-Math.sin(q)*k,1,{s:.36,l:.32,vr:3})}else if(!a.ice&&rnd()<.4)P('puff',a.x+ca*a.r*.95,a.y+sa*a.r*.95,.9,{v:[ca*.5,.5,.6],s:.22,s1:.46,l:.45,c:0x6b5a5a,ly:0,a:.85});
 const kb={tech:a.ice?'ice':'fire'};for(const u of S.pl[view].units){const dx=u.x-a.x,dy=BH-u.y-a.y;if(Math.hypot(dx,dy)<=a.r+.1){u._kb=kb.tech;u._kt=CK;u._kx=ca;u._ky=sa}}};
let wT=-9;ART.wire=a=>{if(!ok())return o.wire(a);if(CK-wT<.4&&CK>=wT)return;wT=CK;const p=S.pl[view];if(!p||!p.wires||p.id!==view)return;let n=0;const c=a.mult>2?0xff6a2f:0xffd400;for(const w of p.wires){if(n>=10)break;n++;bolt(w.x1,BH-w.y1,1.15,w.x2,BH-w.y2,1.15,c,.05,.2,{am:.16,n:4})}n=0;
 for(const u of p.units){if(n>=4)break;if(u.bur>0||u.hp<=0)continue;let bd=.85,q=null;for(const w of p.wires){const ax=w.x2-w.x1,ay=w.y2-w.y1,k=Math.max(0,Math.min(1,((u.x-w.x1)*ax+(u.y-w.y1)*ay)/(ax*ax+ay*ay||1))),X1=w.x1+ax*k,Y1=w.y1+ay*k,d=Math.hypot(u.x-X1,u.y-Y1);if(d<bd){bd=d;q=[X1,Y1]}}if(!q)continue;n++;const z=zB(AIRU(u));bolt(q[0],BH-q[1],1.15,u.x,BH-u.y,z,c,.075,.2,{am:.2,n:3});P('zap',u.x,BH-u.y,z,{s:.55,l:.18,r:rnd()*6});mark(u,{tech:'thunder'},0,0,1,.5)}};
/* 처치 소리: 속성마다 다르게(0.22초에 한 번, 새 울음 위에 얇게) */
let sndT=-9;const snd=k=>{if(k==='dust'||performance.now()-sndT<220)return;sndT=performance.now();sfx('tfx_'+k)};
if(typeof SFX!=='undefined'&&SFX.add){const A=SFX.add;A('tfx_fire',(H,t)=>{H.noise(t,{ft:'bandpass',q:1.2,f:2600,f2:500,dur:.24,v:.13});H.crackles&&H.tone(t,{type:'sine',f:150,f2:60,dur:.14,v:.16})});
 A('tfx_ice',(H,t)=>{H.arp(t,[96,91,98,86],.03,{type:'triangle',dur:.09,v:.09});H.noise(t,{ft:'highpass',f:5200,dur:.09,v:.08})});A('tfx_thunder',(H,t)=>{H.tone(t,{type:'square',f:900,f2:120,dur:.13,v:.07,lp:2600});H.noise(t,{ft:'highpass',f:3000,dur:.06,v:.12})});
 A('tfx_wind',(H,t)=>{H.noise(t,{ft:'bandpass',q:2.5,f:420,f2:2400,dur:.32,a:.06,v:.15})});A('tfx_dark',(H,t)=>{H.bubbles?H.bubbles(t,5,.26,.09,220,620):H.tone(t,{type:'sine',f:500,f2:200,dur:.2,v:.1})})}
ART.die=a=>{const u=a.u,m=u&&um.get(u.id);if(!ok()||!m||CO.length>=14||u.bp.robo||m.userData.t===undefined&&0){return o.die(a)}um.delete(u.id);const rec=CK-(u._kt??-9)<.35,ld=Math.max(0,Math.min(.45,(u._ld||0)-CK)),k=rec?u._kb:u.bn>0?'fire':u.pois>0||u.ps>0?'dark':u._kb||'dust';snd(k);let ux=u._kx||0,uy=u._ky??1;if(!ux&&!uy)uy=1;
 CO.push({m,L:m.userData.L||(m.userData.wob&&m.userData.wob.material),k,x:m.position.x,y:m.position.y,z:m.position.z,ux,uy,sx:m.scale.x,sy:m.scale.y,sz:m.scale.z,sp:ux<0?1:-1,air:a.air,c:a.col??W0,big:u.bp.boss?2:Math.min(1.5,Math.max(1,m.scale.y)),t:-ld,l:u.bp.boss?.8:k==='wind'?.5:k==='dust'?.36:.3});if(u.bp.boss)o.die(a);const f=m.getObjectByName('f');if(f)f.scale.x=.01};
/* 독 구름이 새 얼굴을 덜 가리게 */if(typeof PXS!=='undefined'&&PXS.play){const _p=PXS.play;PXS.play=function(id,x,y,z,q){if(id==='nature/toxic-gas'&&q&&q.op&&ok())q=Object.assign({},q,{op:q.op*.62});return _p.call(this,id,x,y,z,q)}}
let LS=null,LVw=-1;ART.update=a=>{const r=o.update(a);if(ok())try{const dt=Math.min(.1,a.dt||0);if(LS!==S||LVw!==a.view){LS=S;LVw=a.view;endCo();Ls.forEach(l=>l.length=0);PR.length=BO.length=LQ.length=RE.length=0}CK+=dt;const nU=S.pl[view]?S.pl[view].units.length:0;CRW=nU>24;q8=nU>140?.45:nU>70?.7:1;pose(dt);tick(dt);draw(dt)}catch(e){console.error('tfx',e);X.on=false}return r};
const _sy=sync3;sync3=function(dt){_sy.call(this,dt);for(const [m,x,y,z] of FX2)m.scale.set(x,y,z);FX2.length=0};X.FX2=FX2;
X.P=P;X.burst=burst;X.gnd=gnd;X.rng=rng;X.bolt=bolt;X.later=later;X.K=K;X.ok=ok;X.zB=zB;X.kd=()=>CO.map(c=>c.k);return X})();
/* 🗼 타워 모양(밤샘 12-24): ① 물건을 받침보다 크게 ② 위에서 보는 화면이라 뒤로 눕혀 앞모습이 보이게 ③ 굵은 외곽선 ④ 바닥 빛 고리는 덮어 그리기.
   TS[id]=[눕히는 각도, Lv1 배율, 위아래 옮김]. 다시 그린 타워는 TN[id]. ?tfx=0이면 전부 예전 모양 */
(function(){if(!TFX.on||typeof ART==='undefined'||!ART.tkit)return;const KT=ART.tkit(),{TD,cx,base,crown,feather,sparks}=KT,INKC=0x1b1430;
const TS=TFX.TS={egg:[.3,1.22],air:[.42,1.22],acorn:[.35,1.25],snack:[.5,1.3],pylon:[.2,1.05],cctv:[.45,1.25],net:[.1,1.12],ember:[.25,1.22],lava:[.3,1.12],sun:[.7,1.2,-.12,0],firework:[.35,1.25],ice:[.15,1.2],frost:[.3,1.25],bliz:[.5,1.28],cryo:[.35,1.35],static:[.45,1.12,-.02],thunder:[.2,1.12],storm:[.2,1.2],tesla:[.3,1.15],breeze:[.1,1.15],wind:[.25,1.18],twister:[.75,1.08,-.14],tornado:[1,.98,-.2],flu:[.45,1.08,-.05],flytrap:[.3,1.2],acid:[.65,1.12,-.08],skunk:[.35,1.25],steam:[.5,1.32,-.02],plasma:[.5,1.32],firestorm:[.4,1.2],pyre:[.15,1.18],aurora:[.25,1.2],whiteout:[.45,1.2],frostbane:[.15,1.12],tempest:[.55,1.2,-.05],venomvolt:[.35,1.25],miasma:[.1,1.08]},TN=TFX.TN={};
const {spiral,bubbles,eyes}=KT,RD=0xe8202e,W1=0xf3f3ee,GO=0xffcf3f,K1=0x1c1c22,FW=e=>Math.PI/2-e;
/* 다시 그린 타워(낮은 점수부터) */
TN.static={1:c=>{base(c,1);c.s('H',0,0,.22,.3,.3,.46,0xd94a4a);c.s('T.42',0,0,.2,.27,.27,.3,W1);for(let i=0;i<9;i++){const a=i*Math.PI*2/9;c.s('O',Math.cos(a)*.27,Math.sin(a)*.27,.42,.045,.045,.07,W1)}feather(c,'s',.02,.02,.56,.62,0xfde047,0,.3);c.s('S',0,0,.68,.11,.11,.1,W1);sparks(c,.5,.42,4)}};
const tater=(c,r,n,top)=>{c.s('C',0,0,.62,.03,.03,1.2,0xe0bb7a);const q=c.spin(0,0,0,1.4);for(let i=0;i<n;i++){const t=i/(n-1),w=r*(1-.42*Math.abs(t-.42)*1.6),e=q.sub(Math.cos(i*2)*.02,Math.sin(i*2)*.02,.24+.72*t,.3,.12);e.s('C',0,0,0,w,w,.055,i%2?0xffd45a:0xffb52e);e.s('T.14',0,0,0,w,w,w*.5,0xa85a12)}if(top)top()};
TN.twister={1:c=>{base(c,1);tater(c,.27,6)},2:c=>{base(c,2);tater(c,.3,6,()=>{c.s('S',0,0,1.0,.15,.15,.1,0xffe066);for(const a of[.4,2.4,4.6])c.s('S',Math.cos(a)*.13,Math.sin(a)*.13,.92,.05,.05,.12,0xffe066)})},
 3:c=>{base(c,3);tater(c,.3,6,()=>c.s('S',0,0,1.0,.15,.15,.1,0xffe066));[-1,1].forEach(k=>{const q=c.sub(k*.3,-.12,.1,0,k*.28,0,.62);tater(q,.24,5)})}};
/* 전자레인지: 문이 열려 주황빛이 새어 나오고 눈이 달림 */
const oven=(c,z,w,n)=>{c.s('B',0,0,z,w,w*.72,w*.7,0xf6f1e8);c.s('B',-w*.1,-w*.365,z-.01,w*.68,.03,w*.52,0x2a2430);c.g('B',-w*.1,-w*.385,z-.01,w*.58,.02,w*.42,0xff9a1f);c.s('S',-w*.1,-w*.4,z-w*.12,w*.2,.04,w*.13,0xffe08a);c.s('B',w*.38,-w*.37,z,w*.17,.03,w*.56,0x9ca3af);c.g('S',w*.38,-w*.395,z+w*.17,.04,.02,.04,0x4ade80);[-1,1].forEach(k=>c.s('S',w*.38,-w*.395,z-.02+k*.045-.03,.035,.02,.035,K1));for(let i=0;i<n;i++){const x=(i-(n-1)/2)*.24;c.s('C',x,-w*.1,z+w*.42,.1,.1,.12,0x6b7280);c.g('S',x,-w*.1,z+w*.5,.11,.11,.09,0xffd23f)}};
TN.plasma={1:c=>{base(c,1);oven(c,.38,.62,1)},2:c=>{base(c,2);oven(c,.4,.66,2)}};
TN.acid={1:c=>{base(c,1,0x7a3a2a);c.s('C',0,0,.115,.37,.37,.03,RD);for(const[x,y,r]of[[.27,-.18,.07],[-.28,-.12,.055],[.2,.26,.05]])c.s('S',x,y,.13,r,r,r*.7,0xff5a4a);c.s('C',0,.02,.4,.19,.19,.46,RD);c.s('F.5',0,.02,.69,.19,.19,.12,RD);c.s('F.4',0,.02,.86,.095,.095,.24,0x2f9e44);c.s('C',0,.02,.4,.196,.196,.2,W1);c.s('S',.02,-.18,.4,.05,.02,.075,RD,0,.4);c.s('S',.05,-.18,.48,.03,.02,.02,0x2f9e44)},
 2:c=>{base(c,2,0x7a3a2a);c.s('C',0,0,.115,.38,.38,.03,RD);c.s('C',-.07,.04,.42,.19,.19,.5,RD);c.s('F.5',-.07,.04,.73,.19,.19,.12,RD);c.s('F.4',-.07,.04,.9,.095,.095,.24,0x2f9e44);c.s('C',-.07,.04,.42,.196,.196,.22,W1);c.s('S',-.06,-.16,.42,.055,.02,.08,RD,0,.4);const q=c.sub(.22,-.16,.24);q.s('S',0,0,0,.13,.13,.12,0xff4a4a);q.s('S',.04,0,.12,.05,.02,.025,0x2f9e44,0,.4);q.s('C',0,0,.13,.012,.012,.06,0x5a3a1a)}};
const twist=(c,n,s,m)=>{const f=c.spin(0,0,.12,5);for(let i=0;i<n;i++){const r=(.1+.06*i)*s;f.s('T.42',Math.cos(i*1.7)*.035,Math.sin(i*1.7)*.035,.06+.125*i*s,r,r,r*.85,i%2?0xffffff:0x6fc7e8)}const z=.12+.125*(n-1.6)*s;eyes(c,0,-(.1+.06*(n-1.4))*s-.05,z-.04,.085,.12);if(m)[-1,1].forEach(k=>c.s('B',k*.12,-(.1+.06*(n-1))*s-.06,z+.1,.13,.03,.035,K1,0,k*.5))};
TN.tornado={1:c=>{base(c,1,0x64748b);twist(c,6,1)},2:c=>{base(c,2,0x64748b);twist(c,6,1.08,1)},3:c=>{base(c,3,0x64748b);[-1,1].forEach(k=>{const q=c.sub(k*.2,k*.06,0,0,k*.12,0,.78);twist(q,6,1,k>0)})}};
TN.flu={1:c=>{base(c,1);for(let i=0;i<7;i++){const a=i*.9+.2;c.seg('s',Math.cos(a)*.2,Math.sin(a)*.2,.36,Math.cos(a)*.36,Math.sin(a)*.36,.4,.03,0x2fae4a);c.s('s',Math.cos(a)*.37,Math.sin(a)*.37,.41,.055,.055,.055,0xa3ff4d)}c.s('S',0,0,.38,.28,.28,.26,0x4ade80);c.s('C',0,.02,.67,.1,.1,.18,0xe6fff0);c.s('C',0,.02,.8,.11,.11,.09,0x9a6a3a);eyes(c,0,-.23,.45,.07,.1);c.s('B',0,-.27,.31,.25,.05,.13,0xffffff);bubbles(c,.95,.12,3,0x9dff57)}};
TN.sun={4:c=>{base(c,4);[[.62,.12],[.46,.2]].forEach(([w,z])=>c.s('B',0,0,z,w,w,.1,0xe0c48a));for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;c.s('C',Math.cos(a)*.24,Math.sin(a)*.24,.36,.045,.045,.28,W1)}const d=c.sub(0,-.02,.62,FW(.75)),r=c.spin(0,-.02,.6,.9,FW(.75));for(let i=0;i<12;i++){const a=i*Math.PI/6,q=i%2?.56:.5;r.seg('s',Math.cos(a)*.27,Math.sin(a)*.27,0,Math.cos(a)*q,Math.sin(a)*q,0,i%2?.085:.075,i%2?0xff8a1f:0xffc93c,'F0')}d.s('S',0,0,.02,.32,.32,.14,0xffd84a);[-1,1].forEach(k=>d.s('B',k*.12,.06,.15,.17,.12,.05,K1));d.s('B',0,.09,.15,.3,.03,.05,K1);[-1,1].forEach(k=>d.s('B',k*.1,.085,.18,.05,.025,.02,0xffffff));for(let i=-2;i<=2;i++)d.s('s',i*.045,-.1+Math.abs(i)*.018,.14,.026,.02,.02,0xb3300f);return[0,.3,.72,.075]}};
TN.lava={4:c=>{base(c,4,0x4a3f3a);c.s('F.62',0,0,.3,.42,.42,.44,0x7a4036);for(let i=0;i<7;i++){const a=i*.9;c.seg('g',Math.cos(a)*.24,Math.sin(a)*.24,.52,Math.cos(a)*.36,Math.sin(a)*.36,.2+(i%3)*.07,.045,i%2?0xff5a1f:0xffa21f,'S')}c.s('T.3',0,0,.52,.27,.27,.25,0x5a2f28);c.g('C',0,0,.53,.25,.25,.03,0xff6a1f);const h=c.sub(0,-.02,.62,-.1,0,0,1);h.s('S',0,0,.06,.22,.2,.2,0xffd9b8);[-1,1].forEach(k=>{h.s('T.5',k*.2,0,.16,.1,.1,.1,0xffffff,0,Math.PI/2);h.s('S',k*.22,0,.16,.06,.06,.06,0xff9ab8)});h.s('H',0,.01,.1,.225,.21,.17,0xffffff);eyes(h,0,-.17,.05,.045,.08);[-1,1].forEach(k=>h.s('S',k*.14,-.15,-.01,.04,.02,.025,0xff7a6a));h.s('S',0,-.195,-.03,.03,.015,.018,0xb3300f);return[0,.04,.94,.075]}};
const EC={fire:0x8f4a38,ice:0x4a7fae,thunder:0x6656a0,wind:0x3a8c84,dark:0x5f7d33};/* 받침에 속성 색 */
for(const id in TS){const f0=TD[id];if(!f0)continue;TD[id]=(c,lv,b)=>{const[tl,k1,dy,t4]=TS[id],k=[0,k1,1+(k1-1)*.8,1+(k1-1)*.55,1+(k1-1)*.25][lv],q=lv>=4?t4??.55:1,a=-tl*q,z0=.1,nB=2+(lv>=4?1:0)+(lv===2?1:lv===3?2:lv>=4?3:0),c2=c.sub(0,(dy||0)*q,z0+.03,a,0,0,k).sub(0,0,-z0);let n=0;
  const p=Object.assign({},c2);p.s=(...v)=>{if(n<nB){if(n<2){const e=EC[b.tech||(b.combo&&b.combo[0])];if(e)v[7]=n?((e>>1)&0x7f7f7f)+0x585858:e}n++;c.s(...v);return p}c2.s(...v);return p};const top=(TN[id]&&TN[id][lv]||f0)(p,lv,b);
  if(top==null)return top;const t=Array.isArray(top)?top:[0,0,top],y=t[1]*k,z=(t[2]-z0)*k;return[t[0]*k,(dy||0)*q+y*Math.cos(a)-z*Math.sin(a),z0+.03+y*Math.sin(a)+z*Math.cos(a),(t[3]||.075)*k*1.45]}}
/* 외곽선: 같은 자리 점들의 법선을 모아 바깥으로 밀어낸 껍데기(타워 종류·레벨마다 한 번만 만듦) */
const HM=new THREE.MeshBasicMaterial({color:INKC,side:THREE.BackSide});HM.dispose=()=>{};const HG={};
function hull(k,geos,w){if(HG[k])return HG[k];const P=[],I=[];let o=0;for(const g of geos){const p=g.attributes.position,n=g.attributes.normal,mp=new Map(),K=new Array(p.count);for(let i=0;i<p.count;i++){const q=(p.getX(i)*400|0)+','+(p.getY(i)*400|0)+','+(p.getZ(i)*400|0);let e=mp.get(q);if(!e){e=[0,0,0];mp.set(q,e)}const nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i);if(Math.abs(e[0]*nx+e[1]*ny+e[2]*nz)<.98*Math.hypot(e[0],e[1],e[2])||!e[3]){e[0]+=nx;e[1]+=ny;e[2]+=nz;e[3]=1}K[i]=e}
  for(let i=0;i<p.count;i++){const e=K[i],l=Math.hypot(e[0],e[1],e[2])||1,m=Math.min(1.5,1);P.push(p.getX(i)+e[0]/l*w*m,p.getY(i)+e[1]/l*w*m,p.getZ(i)+e[2]/l*w*m)}const ix=g.index.array;for(let i=0;i<ix.length;i++)I.push(ix[i]+o);o+=p.count}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setIndex(I);G.computeBoundingSphere();G.userData.cached=1;return HG[k]=G}
const opq=o=>o.isMesh&&o.name==='artT'&&!o.material.transparent;
const _tm=ART.towerMesh;ART.towerMesh=a=>{const g=_tm(a);if(!g||!TFX.on)return g;try{const key=g.userData.artKey;let i=0;g.traverse(o=>{if(!o.isMesh&&o.children.some(opq))(g._hl||(g._hl=[])).push(o);if(o.material&&o.material.blending===THREE.AdditiveBlending)o.material.blending=THREE.NormalBlending});
  if(a.lv>=4&&g._hl){const I=g.getObjectByName('artTI'),h=I&&I.children.filter(q=>q.isGroup).pop();if(h){h.position.z=.09;h.rotation.x=0;h.scale.setScalar(1.42)}}/* 4성 금테는 물건을 가로지르지 않게 받침 둘레로 */
  (g._hl||[]).forEach(o=>{const L=o.children.filter(opq).map(q=>q.geometry),h=new THREE.Mesh(hull(key+'_'+(i++),L,.026),HM);h.name='artTO';o.add(h)});delete g._hl}catch(e){console.error('towerhull',e)}return g};
const _tw=ART.tower;ART.tower=a=>{const r=_tw(a);try{a.m.children.forEach(o=>{if(o.material&&o.material.blending===THREE.AdditiveBlending)o.material.blending=THREE.NormalBlending})}catch(e){}return r}})();

/* 🌳 숙련 특기 그림(밤샘 12-24): 특기가 나가는 순간 그 특기만의 그림을 새 머리 위·발밑·타워 위에. 글은 더 쌓지 않음.
   SG[타워+가지]=[[방식,그림,색,크기,시간],…] 방식 h=머리 위에 떠 따라감 · s=몸에 쾅 찍힘 · g=발밑 바닥 · b=조각 튐 · r=고리 · T=타워 위 · L=타워에서 줄기 */
(function(){if(!TFX.on||typeof MS2==='undefined'||!MS2.on)return;const{P,burst,gnd,rng,bolt,zB}=TFX,W=0xffffff;
const SG=TFX.SG={wall0:[['h','coin',W,.62,.8]],wall1:[['h','alert',W,.6,.8]],
egg1:[['s','fried',W,.6]],air0:[['s','parcel',W,.9],['h','back',W,.7,.7]],air1:[['h','sun',W,.62,.55],['b','feather',W]],
acorn0:[['b','acorn',W],['s','pow',0xffd23f,1.1]],snack0:[['h','swirl',0x9be815,.6,.9],['b','drop',0x9be815]],snack1:[['g','chip',W,.42,.9],['b','cracker',W]],
pylon0:[['s','zap',W,.85],['L','',0xffd400]],pylon1:[['w','solid',0x1b1430,.9,1.3],['h','zz',W,.55,1.3]],cctv0:[['h0','scope',W,1.15,2.2]],cctv1:[['h0','scope',W,.8,.6]],
net0:[['h','link',W,.62,.9]],net1:[['h0','net',W,1.25,1.8]],ember0:[['s','pow',0xff7a2a,1.05],['f','flame',W,.75],['r','',0xff7a2a,1.3]],lava1:[['s','rock',W,1],['b','rock',W]],
sun0:[['s','flame',W,.6]],sun1:[['s','sun',W,.75]],day:[['T','sun',W,1.3,1.1]],night:[['T','moon',W,1.1,1.1]],firework1:[['h','star',0xffe45c,.6,.9]],
ice0:[['g','yolk',W,.42,.7],['h','back',W,.6,.6]],frost0:[['s','crys',W,.95]],frost1:[['s','pow',0x46cdf5,1.1],['b','shard',W]],bliz0:[['h','flake',W,.62,1],['b','drop',0x8fd8ff]],bliz1:[['h','back',W,.65,.6]],
cryo1:[['s','crys',W,1.05],['b','flake',W]],static0:[['s','zap',W,.95],['b','feather',0xfff0a0]],static1:[['h','link',W,.62,.8],['s','zap',W,.8]],
thunder1:[['s','zap',W,1],['L','',0xffd400]],thunder1w:[['T','bolt',W,.6,.55]],storm0:[['h','zz',W,.72,1.6]],storm1:[['s','zap',W,.6]],tesla1:[['s','zap',W,.8],['L','',0xb58cff]],
breeze0:[['h','swirl',0x8fe8dc,.55,.6]],breeze1:[['s','pow',W,1.15],['b','star',0xffe45c]],wind0:[['s','bubble',W,1.3]],wind1:[['h','back',W,.65,.6],['b','bubble',W]],
twister0:[['g','swirl',0xffc23a,.8,.6]],twister1:[['s','sauce',W,1.05],['h','drop',0xff2f2f,.5,2.2],['b','drop',0xff2f2f]],tornado0:[['d','swirl',W,.55]],tornado1:[['s','parcel',W,.8],['g','swirl',W,.8,.6]],
flu0:[['h','virus',W,.55,.8],['b','drop',0x7be04a]],flu1:[['h','ghost',W,.6,.9]],flytrap1:[['T','back',0xff7aa8,.8,.7]],acid0:[['s','sauce',W,1.1],['h','drop',0xff2f2f,.55,1.6]],
skunk1:[['h','star',0xffe45c,.6,.8],['s','pow',W,.9]],steam0:[['b','puff',W],['s','puff',W,.9]],plasma0:[['s','flame',W,.8],['L','',0xff8a2b]],plasma1:[['b','drop',0x8fd8ff],['s','pow',0xff8a2b,1.1]],
firestorm1:[['s','flame',W,.7]],pyre0:[['T','chili',W,.9,.8],['b','drop',0xff4a1a]],pyre1:[['h','chili',W,.72,1.1],['h0','flame',W,.45,.7]],aurora1:[['s','zap',W,.8],['b','shard',W]],
whiteout0:[['g','swirl',0xff9ad0,.9,.8],['h','bingsu',W,.65,.8]],whiteout1:[['s','flake',W,1],['b','flake',W]],frostbane0:[['h','date',W,.62,1.6]],frostbane1:[['s','cone',W,.8]],
tempest0:[['h','back',W,.75,.8],['s','alert',W,.8]],tempest1:[['T','bell',W,1.35,1],['tr','',0xff2f3f,1.5]],venomvolt0:[['s','zap',0xc8ff6a,.7]],venomvolt1:[['h','drop',0x9be815,.6,.9],['b','drop',0x9be815]]};
const TH=new WeakMap(),ok=(o,k,g)=>{let m=TH.get(o);if(!m)TH.set(o,m={});if(m[k]>S.t)return false;m[k]=S.t+g;return true};
/* 길에 남거나 굴러가는 것: 색 공 대신 타워에 맞는 그림(사라지면 같이 사라짐) */
const EN={acorn:['acorn',.62,0],firestorm:['fswirl',1.15,9],cryo:['crys',.6,0],flu:['ghost',.8,0],lava:['rock',.7,5]};
MS2.fe=(c,o)=>{const q=EN[c.b.id];if(!q||!TFX.ok()||o.egg)return;const u={get x(){return o.x},get y(){return o.y},get hp(){return o.life>0?1:0}};if(P(q[0],o.x,BH-o.y,.35,{s:q[1],l:o.life+.2,u,vr:q[2],ly:1,in:.12}))o.m.children.forEach(m=>m.visible=false)};
/* 특기 그림 자리(심사 '몰리면 새가 안 보인다'): 한 새에 하나 · 화면에 최대 9개(붐비면 5개) · 같은 특기는 0.5초에 한 번으로 합침 · 새 얼굴이 없는 옆·발밑 자리를 골라 놓고, 빈 자리가 없으면 작고 반투명하게 */
const LIVE=[],BUSY=new WeakMap(),SAME={},SLOT=[[.5,-.3],[-.5,-.3],[.56,.02],[-.56,.02],[0,-.52]];
function pic(c,u,s,z,l,col,vr,flat){for(let i=LIVE.length-1;i>=0;i--)if(LIVE[i].e<=S.t||LIVE[i].e>S.t+4)LIVE.splice(i,1);const U=c.p?c.p.units:[u],crowd=U.length>24;if(LIVE.length>=(crowd?[5,4,3,2][calmLv()]:9)||(BUSY.get(u)||0)>S.t&&BUSY.get(u)<S.t+4)return false;
 l=Math.min(l||.55,crowd?.8:1.3);const x=u.x,y=BH-u.y,b=u.hp>0?zB(u.bp.t==='A'&&!(u.gr>0)):.3,f=u.hp>0?u:null;if(!flat)for(const q of LIVE)if(Math.hypot(q.x-x,q.y-y)<.9)return false;
 if(flat)P(s,x,y,.1,{m:3,s:Math.min(1.15,z),l,c:col,u:f,ly:0,a:.75,in:.09,vr});
 else{let best=null,bd=-1;for(const[ox,oy]of SLOT){if(x+ox<.1||x+ox>COLS+.4)continue;let d=9;for(const o of U)if(o!==u&&o.hp>0)d=Math.min(d,Math.hypot(o.x-x-ox,BH-o.y+.12-y-oy));if(d>bd+.08){bd=d;best=[ox,oy]}}if(!best)return false;const tight=bd<.45;P(s,x+best[0],y+best[1],b-.12,{s:Math.min(tight?.42:.62,z),l,c:col,u:f,ox:best[0],oy:best[1],ly:2,a:tight?.55:.95,in:.08,vr})}
 BUSY.set(u,S.t+l);LIVE.push({x,y,e:S.t+l});return true}
TFX.sgLive=()=>LIVE.filter(q=>q.e>S.t).length;
MS2.fx=(c,k,vs,D)=>{const X=c.cx,Y=BH-c.cy;if(k==='thunder1'&&!vs.length)k='thunder1w';const F=SG[k];if(!F||!TFX.ok()||SAME[k]>S.t&&SAME[k]<S.t+1)return;SAME[k]=S.t+.5;const crowd=c.p&&c.p.units.length>24;vs=vs.filter(u=>u&&u.x!=null&&u.bp).slice(0,crowd?2:4);if(!vs.length&&D&&D.x!=null)vs=[D];
 for(const[m,s,col,z,l]of F){if(m==='T')P(s,X,Y,1.25,{s:Math.min(1,z),l,c:col,v:[0,0,.45],ly:3,in:.09});else if(m==='tr')for(let i=0;i<(crowd?1:3);i++)rng(X,Y,.12,z*(1+i*.35),col,{d:i*.13,a:.8,ly:0})}
 const M=F.find(q=>/^(h0?|s|g|d|w)$/.test(q[0]));for(const u of vs){const x=u.x,y=BH-u.y,b=u.hp>0?zB(u.bp.t==='A'&&!(u.gr>0)):.4;if(M){const[m,s,col,z,l]=M;pic(c,u,s==='solid'?'zz':s,z*(m==='h'||m==='s'?1.1:1),m==='s'?.45:l,s==='solid'?W:col,s==='scope'?1.2:s==='swirl'?7:0,m==='h0')}
  for(const[m,s,col,z]of F){if(m==='L')bolt(X,Y,.9,x,y,b-.2,col,.06,.22);else if(crowd)continue;else if(m==='b')burst(s,3,x,y-.25,.3,1.8,{s:.24,s1:.14,g:8,up:1.6,l:.4,c:col,ly:1});else if(m==='r')rng(x,y,.12,z,col,{ly:0,a:.7})}}}})();

/* 뿌려진 과자: 노란 막대 셋 → 테두리 있는 큼직한 과자 */
(function(){if(!TFX.on||typeof snackM==='undefined')return;const HB=new THREE.MeshBasicMaterial({color:0x1b1430,side:THREE.BackSide}),CB=new THREE.MeshBasicMaterial({color:0xff9d2e});HB.dispose=CB.dispose=()=>{};let G0=null,G1=null;const _s=sync3;sync3=function(){const r=_s.apply(this,arguments);for(const g of snackM){if(g._tf)continue;g._tf=1;G0=G0||(()=>{const a=new THREE.TorusGeometry(.095,.045,6,12,4.7);a.userData.cached=1;return a})();G1=G1||(()=>{const a=new THREE.TorusGeometry(.095,.072,6,12,4.7);a.userData.cached=1;return a})();g.children.forEach(k=>k.visible=false);const h=new THREE.Mesh(G1,HB),m=new THREE.Mesh(G0,CB);h.position.z=m.position.z=.1;g.add(h,m)}return r}})();
