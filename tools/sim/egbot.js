window.JB={phoenix:{tw:.15,push:0,lane:'risk',u:'phoenix',u0:45,tech:'fire'},owl:{tw:.15,push:0,lane:'risk',u:'owl',u0:25},falcon:{tw:.15,push:0,lane:'risk',u:'falcon',u0:20},pushair:{tw:.55,push:1,lane:'risk',u:'eff'},
 ...Object.fromEntries(Object.entries({wh:['woodpecker','heron'],gk:['e_guide','kiwi'],ek:['egg_legs','kiwi'],gf:['e_guide','e_flop'],wg:['woodpecker','e_guide'],rot:['egg_legs','kiwi','chick','e_flop','e_guide'],gh:['goose','heron'],pp:['peacock','heron']}).flatMap(([k,v])=>[['P'+k,{tw:.15,push:0,lane:'risk',pair:v}],['Z'+k,{tw:0,push:0,lane:'risk',pair:v}]])),
 big:{tw:.25,push:0,lane:'risk',big:1},hold:{tw:.35,push:3,lane:'risk',u:'eff'},
 tower:{tw:.7,push:0,lane:'risk',u:'eff'},birds:{tw:.15,push:0,lane:'risk',u:'eff'},push:{tw:.55,push:1,lane:'risk',u:'eff'},weak:{tw:.4,push:0,lane:'risk',u:'eff',burst:1200},
 mid:{tw:.4,push:0,lane:'mid',u:'eff'},worst:{tw:.4,push:0,lane:'worst',u:'eff'},bal:{tw:.4,push:0,lane:'risk',u:'eff'},
 notower:{tw:0,push:0,lane:'risk',u:'eff'},chick:{tw:.15,push:0,lane:'risk',u:'chick'},egg:{tw:.15,push:0,lane:'risk',u:'egg_legs'},guide:{tw:.15,push:0,lane:'risk',u:'e_guide'},egg0:{tw:0,push:0,lane:'risk',u:'egg_legs'},eggmid:{tw:.15,push:0,lane:'mid',u:'egg_legs'},duck:{tw:.2,push:0,lane:'risk',u:'duck'},
 bold:{tw:.4,push:0,lane:'risk',u:'eff',bold:1},late:{tw:.45,push:0,lane:'risk',u:'eff',save:1},air:{tw:.35,push:0,lane:'risk',u:'air'},noq:{tw:.4,push:0,lane:'risk',u:'eff',noq:1},
 wallin:{tw:.4,push:2,lane:'risk',u:'eff'},turtle:{tw:1,push:0,lane:'risk',u:'eff'},idle:{idle:1},newbie:{tw:.5,lane:'mid',u:'rand',push:0,noq:1,rnd:1}};
window.AGENT=function(pid,name){const C={...(JB[name]||{tw:.15,push:0,lane:'risk',u:name})},O0=DUO.opp,me=S.pl[pid],op=S.pl[pid===0?O0:0],nw=EGN.on;
 const pr=['ice','thunder','dark','fire','wind'];if(C.tech)me.tOff=[C.tech];const k=pr.find(k=>!me.tOff||me.tOff.includes(k));actTech(me.id,k);
 const paths=g=>nw?[0,1,2].map(k=>EGN.lane(g,NEST.cx,0,k)):[0,3,5,7,10].map(x=>bfs(g,x,0));
 let nd=0,log=[],lead=0,flips=0,spT=0,spU=0,q=0,taps=0,last='',us={},maxT=0,lc=0,nx=30,dq=new Map(),lastE=[me.eggs,op.eggs],fst=null;
 const HM=nw?ROWS>>1:0;
 const spot=(b,z)=>{const g=me.grid,P=paths(g),C2=[];for(let y=1;y<ROWS-1;y++)for(let x=0;x<COLS;x++){if(g[y][x]||NEST.nb[y][x])continue;if(z===1&&y>=HM)continue;if(z===0&&y<HM)continue;if(nw&&EGL.why(me,x,y))continue;const cx=cellX(x,y),cy=cellY(y);let n=0;for(const pa of P)if(pa)for(const c of pa)if(Math.hypot(cellX(c.x,c.y)-cx,cellY(c.y)-cy)<=Math.max(1.1,b.r||1))n++;C2.push([(C.push===3&&z===1?-3*Math.hypot(cx-(COLS+.5-NEST.X),cy-(EGW.D-NEST.Y)):n)+Math.random(),x,y])}C2.sort((a,b)=>b[0]-a[0]);for(const[n,x,y]of C2.slice(0,8)){g[y][x]=mkR(b,me);const ok=allOK(g);g[y][x]=null;if(ok)return[x,y,n]}return null};
 const tpick=()=>{const L=T.filter(b=>b.d>0&&!b.cctv&&techOK(me,b)&&tcost(me,b)<=me.gold);const air=me.units.some(u=>u.bp.t==='A')&&Math.random()<.5;return L.filter(b=>air?b.t!=='G':b.t!=='A').map(b=>[b.d/b.cd*(b.splash?1.6:1)*Math.pow(b.r||1,1.2)/tcost(me,b)*(.7+Math.random()*.6),b]).sort((a,b)=>b[0]-a[0]).map(a=>a[1])[0]};
 let pi=0;const upick=()=>{const cu=C.u;if(C.u0&&S.t<C.u0)C.u='eff';try{return upick0()}finally{C.u=cu}};const upick0=()=>{if(C.pair){const u=UB[C.pair[pi%C.pair.length]];if(!techOK(me,u)){pi++;return null}if(ucost(me,u)>me.gold||stkGet(me,u)<1)return null;pi++;return u}if(C.big){const L=U.filter(u=>!u.hidden&&!u.secret&&!u.mega&&techOK(me,u)&&u.c>=(S.t<70?300:900)&&u.c<=me.gold);return L.map(u=>[(u.hp*(u.count||1)*EGT_k(u))/u.c*Math.sqrt(u.sp)*(.8+Math.random()*.4),u]).sort((a,b)=>b[0]-a[0]).map(a=>a[1])[0]}let L=U.filter(u=>!u.hidden&&!u.secret&&!u.mega&&techOK(me,u)&&ucost(me,u)<=me.gold&&stkGet(me,u)>=1);if(C.u==='rand')return L[Math.floor(Math.random()*L.length)];if(C.u==='air')L=L.filter(u=>u.t==='A');else if(C.u!=='eff')return L.find(u=>u.id===C.u);return L.filter(u=>u.c>=Math.min(me.gold*.45,900)||L.length<3).map(u=>[(u.hp*(u.count||1)*EGT_k(u)+(u.shield||0))/u.c*Math.sqrt(u.sp)*(1+.15*((u.dm||1)-1))*(.8+Math.random()*.4),u]).sort((a,b)=>b[0]-a[0]).map(a=>a[1])[0]};
 const EGT_k=u=>nw?EGT.k(u):1;
 const act=()=>{if(C.idle)return;
  if(nw){if(C.lane==='risk')me.lnK=EGN.pick(op);else if(C.lane==='worst'){let b=0,v=-1;for(let k=0;k<3;k++){const s=EGN.risk(op.grid,EGN.lane(op.grid,NEST.cx,0,k),'G');if(s>v){v=s;b=k}}me.lnK=b}else me.lnK=1}
  for(let n=0;n<6;n++){const tot=spT+spU,wantT=C.tw>=1||(C.tw>0&&(tot?spT/tot:0)<C.tw&&(spT<120||spU>=80||C.tw>.6));
   if(wantT&&!(C.save&&S.t<0)){const g0=me.gold;let done=0;/* 올리기 */const up=[];me.grid.forEach((r,y)=>r.forEach((t,x)=>{if(t&&t.bp&&!t.gh&&t.bp.d&&t.lv<4&&upc(t,me)<=me.gold)up.push([t.d/t.bp.cd*.6/upc(t,me),x,y])}));up.sort((a,b)=>b[0]-a[0]);const nT=me.grid.flat().filter(t=>t&&t.bp&&!t.gh).length;
     if(up.length&&(nT>=5&&Math.random()<.5||nT>14)&&!C.rnd){actUpg(me.id,up[0][1],up[0][2]);done=me.gold<g0}
     if(!done){let b=tpick(),z=0;if(C.push&&nw&&EGL.n(me)<8&&Math.random()<(C.push===2?.8:.6))z=1;if(b){if(C.push===2&&z===1)b=TB.wall;let s=C.rnd?spot({r:.1},0):spot(b,nw?z:0);if(!s&&z)s=spot(b,0);if(s){actBuild(me.id,s[0],s[1],b.id);done=me.gold<g0}}}
     if(done){spT+=g0-me.gold;continue}if(C.tw>=.5&&me.gold<170)break}
   if(C.tw>=1)break;
   if(C.burst&&me.gold<Math.min(C.burst,300+S.t*8)&&S.t<EGW.T-20)break;
   if(C.save&&S.t>40&&S.t<EGW.T-62)break;
   if(C.bold&&nw&&S.t>15&&EGI.bold()<2&&S.t<EGW.T-60)break;
   const u=upick();if(!u)break;const g0=me.gold;actSend(me.id,u.id);if(me.gold>=g0)break;spU+=g0-me.gold;us[u.id]=(us[u.id]||0)+1}};

 const G=S.pl.filter(p=>0);
 return{C,me,tick(n){if(S.t>=nd){nd=S.t+2.5+(pid?Math.random()*.2:0);act()}
  if(!C.idle&&n%10===0){for(const d of me.drops.slice()){if(!dq.has(d))dq.set(d,S.t);else if(S.t-dq.get(d)>1.2){EGW.back(me,d,1);taps++}}
   if(!C.noq&&nw){const e=me.units.filter(u=>u.egb&&u.hp>0).reduce((s,u)=>s+u.egb,0);if(e>=2&&EGI.quack(me)===1)q++}}},
  res:()=>({spT,spU,q,taps,us:Object.entries(us).sort((a,b)=>b[1]-a[1]).slice(0,4).join('|'),tw:me.grid.flat().filter(t=>t&&t.bp&&!t.gh).length,fw:EGL.n(me),inc:me.income})}};
/* A = 0번 자리, B = 4번 자리(null이면 컴퓨터). 봇끼리는 sw로 자리를 바꿈 */
window.JP2=function(df,A,B){diff=df;EGW.sel=1;DUO.pend=1;let gs;
 if(window.__node){const L=(df==='A'?AIP.filter(a=>a.alpha&&!a.ret&&!a.labo):AIP.filter(a=>(!a.hell||df==='X'||df==='Z')&&!a.aonly)).slice().sort(()=>Math.random()-.5),D=DIFF[df];const mk=c=>aiLearn({...mutG(c.g,.07),tech:c.g.tech,tech2:c.g.tech2,fav:c.fav,efav:c.g.efav,pn:c.n,fl:c.fl},c.alpha?0:D.learn||0,c.n);gs=[];for(let i=0;i<8;i++)gs.push(mk(L[i%L.length]))}
 over=false;start(gs);S.sim=true;S.cdn=0;const O=DUO.opp,a=S.pl[0],b=S.pl[O],G=[];a.cfg=null;a.ai=false;if(a.tech){a.tech=null}if(B){b.cfg=null;b.ai=false;b.tech=null}
 G.push(AGENT(0,A));if(B)G.push(AGENT(O,B));let n=0,ld=0,fl=0,big=0,fl3=0,l3=0,nx=30,mxU=0,sU=0,nU=0,uL=0,nL=0,sd=0,fst=null;const log=[],fT=[];
 while(!over&&S.t<400){step(.05);n++;for(const g of G)g.tick(n);const e=a.eggs-b.eggs,d=Math.sign(e);if(S.egw.sd&&!sd)sd=S.t;if(d&&d!==ld){if(ld){fl++;fT.push(Math.round(S.t))}ld=d}if(Math.abs(e)>=3&&Math.sign(e)!==l3){if(l3)fl3++;l3=Math.sign(e)}
  if(n%20===0){const c=a.units.length+b.units.length;mxU=Math.max(mxU,c);if(S.t>150){uL+=c;nL++}}
  if(S.t>=nx){nx+=30;log.push(a.eggs+':'+b.eggs+'/'+a.income+':'+b.income)}}
 return{w:a.eggs>b.eggs?'승':a.eggs<b.eggs?'패':'무',ov:over?1:0,t:Math.round(S.t),e:[a.eggs,b.eggs],sd:sd?+(S.t-sd).toFixed(1):0,fl,fl3,fT,log:log.join(' '),A:G[0].res(),B:B?G[1].res():{inc:b.income,tw:b.grid.flat().filter(t=>t&&t.bp&&!t.gh).length,fw:EGL.n(b)},hN:S.egw.hN||0,bn:S.egw.bn||0,mxU,avU:nL?Math.round(uL/nL):0}};
