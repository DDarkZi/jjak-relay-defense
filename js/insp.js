/* 🔧 v36.0 타워를 고르면 판이 작아지던 것(사용자 12-24): 강화·철거 단추를 타워 곁에 띄우고, 타워 설명은 아랫줄 '다음 할 일' 자리에. 화면 높이가 안 바뀜.
   끄기 ?isp=0(예전처럼 아래 한 줄 #ib). 그림만 바꿈: 강화·철거는 예전 upg0()·dem0() 그대로 */
const ISP=(()=>{const I={on:!/[?&]isp=0/.test(location.search),bar:!/[?&]isp=a/.test(location.search)};if(!I.on||typeof UPL==='undefined')return I;
 const G=$('game'),main=$('cv').parentNode,mk=(t,id,h)=>{const e=document.createElement(t);e.id=id;e.innerHTML=h||'';return e};
 const U1=mk('button','ispU'),D1=mk('button','ispD'),N=mk('button','ispN');U1.type=D1.type=N.type='button';main.append(U1,D1);
 G.classList.add('isp');if(I.bar)G.classList.add('ispb');
 const v=new THREE.Vector3();let arm=0,armT=null,key='';
 I.show=()=>!!(S&&!over&&insp&&insp.t&&view===0&&S.pl[0].alive&&S.pl[0].grid[insp.y]&&S.pl[0].grid[insp.y][insp.x]);
 const set=(e,h)=>{if(e._x!==h){e._x=h;e.innerHTML=h}};
 /* 철거는 두 번 눌러야 됨(판 위에 떠 있어 잘못 누르기 쉬움) */
 const disarm=()=>{arm=0;D1.classList.remove('arm')};
 U1.onclick=()=>{if(!I.show())return;if(insp.t.lv>=4)return toast('이미 최대 강화예요');haptic(10);disarm();upg0();I.tg();I.up()};
 D1.onclick=()=>{if(!I.show())return;if(insp.t.bp.id!=='wall'&&!arm){arm=1;D1.classList.add('arm');haptic(8);clearTimeout(armT);armT=setTimeout(()=>{disarm();I.up()},2500);return I.up()}disarm();haptic(15);dem0();I.up()};
 N.onclick=()=>{if(I.show())try{infoTip(insp.t.bp)}catch(e){}};
 /* 타워 위치를 화면 좌표로: 강화는 위, 철거는 아래. 가장자리면 안쪽으로 */
 I.place=()=>{if(I.bar){I.tag();return}if(!I.show()||!Cam||!G.classList.contains('isp1'))return;const w=main.clientWidth,h=main.clientHeight,c=$('cv');v.set(cellX(insp.x,insp.y)*XK,BH-cellY(insp.y),.35).project(Cam);const x=c.offsetLeft+(v.x+1)/2*c.clientWidth,y=c.offsetTop+(1-v.y)/2*c.clientHeight,uw=U1.offsetWidth,uh=U1.offsetHeight,dw=D1.offsetWidth,dh=D1.offsetHeight,gp=24,cl=(a,b,q)=>Math.max(b,Math.min(q,a));
  let uy=y-gp-uh-8,dy=y+gp;if(U1.style.display==='none')uy=y;/* 맨 위·맨 아래 줄이면 단추를 옆으로 */
  let ux=x-uw/2,dx=x-dw/2;if(uy<4){uy=cl(y-uh/2,4,h-uh-4);ux=x+gp+uw<w?x+gp:x-gp-uw}if(dy+dh>h-4){dy=cl(y-dh/2,4,h-dh-4);dx=x-gp-dw>4?x-gp-dw:x+gp}
  U1.style.transform=`translate(${cl(ux,4,w-uw-4).toFixed(1)}px,${uy.toFixed(1)}px)`;D1.style.transform=`translate(${cl(dx,4,w-dw-4).toFixed(1)}px,${dy.toFixed(1)}px)`};
 /* 아랫줄 안: 이름·숫자는 타워 위 작은 말풍선(누르기는 그대로 통과) */I.tag=()=>{if(!I.show()||!Cam)return;const w=main.clientWidth,c=$('cv');v.set(cellX(insp.x,insp.y)*XK,BH-cellY(insp.y),.35).project(Cam);const x=c.offsetLeft+(v.x+1)/2*c.clientWidth,y=c.offsetTop+(1-v.y)/2*c.clientHeight,tw=N.offsetWidth,th=N.offsetHeight;let ty=y-26-th;if(ty<4)ty=y+24;N.style.transform=`translate(${Math.max(4,Math.min(w-tw-4,x-tw/2)).toFixed(1)}px,${ty.toFixed(1)}px)`};
 I.up=()=>{const s=I.show(),k=s?insp.x+','+insp.y:'';if(k!==key){key=k;disarm();I.tg()}
  const bar=document.querySelector('#game .bar');if(bar&&U1.parentNode!==(I.bar?bar:main)||N.parentNode!==(I.bar?main:bar)){if(I.bar){bar.append(U1,D1);main.append(N)}else bar.append(N)}
  G.classList.toggle('isp1',s);if(!s)return;const me=S.pl[0],t=insp.t,wl=t.bp.id==='wall',mx=t.lv>=4,c=mx?0:upc(t,me);
  U1.style.display=wl?'none':'';U1.classList.toggle('no',!mx&&me.gold<c);U1.classList.toggle('mx',mx);
  set(U1,mx?`${si('crown')}<span><b>최대</b></span>`:`${si('up')}<span><small>Lv${t.lv}→${t.lv+1}</small><b>${c}G</b></span>`);U1.setAttribute('aria-label',mx?'최대 강화':`강화 ${c}골드`);
  set(D1,arm?'<span><b>정말?</b></span>':`${si('hammer')}<span><small>철거</small><b>+${Math.floor(t.inv*refR(me))}G</b></span>`);
  const q=document.querySelector('#ib .upi');/* 숙련 특기 딱지도 함께 */set(N,q?q.innerHTML:`<span class="upn">${tName(t)}</span>`);I.place()};
 /* 이름·숫자 말풍선은 4초 뒤 사라짐(새를 가리지 않게). 고른 타워를 다시 누르면 전체 설명과 함께 다시 */I.tg=()=>{G.classList.add('ispt');clearTimeout(I.tt);I.tt=setTimeout(()=>G.classList.remove('ispt'),4000)};
 const _c=cell;cell=function(x,y){const same=I.show()&&insp.x===x&&insp.y===y,r=_c.apply(this,arguments);if(same&&I.show()){I.tg();try{infoTip(insp.t.bp)}catch(e){}}return r};
 const _u=ui;ui=function(...a){const r=_u.apply(this,a);try{I.up()}catch(e){console.error(e)}return r};
 const _s=sync3;sync3=function(...a){const r=_s.apply(this,a);try{I.place()}catch(e){}return r};
 return I})();
