/* 🛤 알 훔치기 '세 갈래는 끝까지'(사용자 12-26 "후반에 미로가 다 막히고 각자 첫 번째 줄로만 이동"). 끄기 ?eln=0
   - 판을 왼쪽·가운데·오른쪽 세 띠(EGB.b)로 나누고, 갈래 k의 새는 제 띠 안으로만 걸음(둥지 옆 두 줄은 함께 씀). 타워로 띠 하나를 다 막을 수 없음
   - 그 전엔 판을 가로로 꽉 막고 구멍을 하나만 남겨서 3분 뒤 세 갈래의 92%가 같은 한 줄이었음(숙련 6판)
   load: eggnest.js 다음. 재기 tools/sim/eglane.js */
const EGB={on:(typeof EGN3!=='undefined'&&EGN3&&!/[?&]eln=0/.test(typeof location!=='undefined'?location.search:''))?1:0,b:[[0,3],[4,6],[7,10]],f:2};
(function(){if(typeof EGN==='undefined'||!EGN.lane||typeof EGL==='undefined')return;
 const live=EGB.live=()=>!!(EGB.on&&EGN.live()&&EGN.ln===3&&COLS===11),free=(g,x,y)=>!g[y][x]||g[y][x].carrier||g[y][x].ice;
 const inB=EGB.in=(k,x,y)=>y<EGB.f||y>=ROWS-EGB.f||x>=EGB.b[k][0]&&x<=EGB.b[k][1],own=x=>EGB.b.findIndex(b=>x>=b[0]&&x<=b[1]);
 /* 띠 k 안에서만 가장 짧은 길. up이면 첫 줄(제 둥지)까지, 아니면 둥지 칸까지 */
 const go=EGB.go=(g,sx,sy,k,up)=>{const par=new Int16Array(ROWS*COLS).fill(-1),q=[sy*COLS+sx],NB=Math.random()<.5?NBR:NBR2,H=NEST.hr||0;par[q[0]]=q[0];for(let i=0;i<q.length;i++){let c=q[i];const y=c/COLS|0,x=c%COLS;if(up?y<=H:x===NEST.cx&&y===NEST.cy){const o=[];for(;;){o.unshift({x:c%COLS,y:c/COLS|0});if(par[c]===c)break;c=par[c]}if(up)o.up=1;return o}
   for(const[a,b]of NB[y&1]){const X=x+a,Y=y+b,n=Y*COLS+X;if(X<0||X>=COLS||Y<0||Y>=ROWS||par[n]>=0||!inB(k,X,Y)||!free(g,X,Y))continue;par[n]=c;q.push(n)}}return null};
 const _l=EGN.lane;EGN.lane=function(g,x,y,k,up){if(!live())return _l.apply(this,arguments);const r=inB(k,x,y)&&go(g,x,y,k,up)||own(x)!==k&&go(g,x,y,own(x),up);if(!r)return _l.apply(this,arguments);const m=r.find(c=>c.y===ROWS>>1)||r[r.length>>1];EGN.way=[m.x,m.y];return r};
 /* 세 띠가 모두 뚫려 있나: [길이 합, 3], 하나라도 막히면 null */
 const three=EGB.three=g=>{let s=0;for(let k=0;k<3;k++){const r=go(g,NEST.cx,0,k);if(!r)return null;s+=r.length}return[s,3]};
 const _p=EGL.paths;EGL.paths=function(g){return live()?three(g):_p.apply(this,arguments)};
 const _s=EGL.shut;EGL.shut=function(x,y){if(!live())return _s.apply(this,arguments);const g=S.pl[0].grid,t=g[y][x];g[y][x]=1;try{return!three(g)}finally{g[y][x]=t}};
 /* 갈래가 정해진 새는 어디서든 제 띠로(전엔 가운데 줄을 지나면 가장 짧은 길로 바뀌어 한 줄로 모였음) */
 const _r=EGN.route;EGN.route=function(){if(!live())return _r.apply(this,arguments);for(const i of[0,DUO.opp]){const p=S.pl[i];for(const u of p.units){if(u.ln==null||u.bp.t!=='G'||!u.path||u.path===u.lnP)continue;const c=nearCell(u.x,u.y),q=EGN.lane(p.grid,c.x,c.y,u.ln,!!u.path.up);if(q){u.path=q;u.pi=0}u.lnP=u.path}}};
})();
/* ---------- 조용한 화면(사용자 12-26 "너무 정신없기도 하고") ---------- 끄기 ?eqt=0. 그림·안내 말만 줄임(규칙은 그대로)
   - 말풍선은 알이 오간 순간(훔쳤다·뺏겼어·되찾았다·꽥)만 · 위쪽 안내는 누가 무엇을 보냈다·진화·치료비·수상한 알 셈을 빼고, 다가온다는 말은 10초에 하나 · 바람 줄 없음 */
EGB.q=EGB.on&&!/[?&]eqt=0/.test(typeof location!=='undefined'?location.search:'')?1:0;
(function(){if(typeof document==='undefined'||!EGB.live||!EGN.V)return;const on=()=>!!(EGB.q&&S&&S.egw&&!S.sim&&EGB.live()),V=EGN.V;
 {const f=popTxt;popTxt=function(u,s){if(on()&&!/훔쳤다|뺏겼어|되찾았다|꽥/.test(s))return;return f.apply(this,arguments)}}
 {const f=toast;toast=function(m){if(S&&S.egw&&!S.sim&&EGB.live()&&typeof m==='string'&&/길이 막혀서/.test(m))arguments[0]=m='왼쪽·가운데·오른쪽 길은 다 막을 수 없어요';if(on()&&!over&&typeof m==='string'){if(/소환!|진화!|치료비|수상한 알 \d/.test(m))return;if(/접근!/.test(m)){if(S.t<(V.tz||0)&&S.t>(V.tz||0)-11)return;V.tz=S.t+10}}return f.apply(this,arguments)}}
 {const f=EGW.draw;EGW.draw=function(){const r=f.apply(this,arguments);if(on()&&V.fs)for(const j of[1,2])if(V.fs[j])V.fs[j].count=0;return r}}
})();
/* 세 길을 바닥에 모래색으로: 새가 지금 걷는 칸(타워가 생기거나 없어질 때만 다시 칠함) */
(function(){if(typeof document==='undefined'||!EGL.paint||!EGB.live)return;const c=new THREE.Color(),put=(m,i,n,h)=>{c.setHex(h);const a=m.geometry.attributes.color.array;for(let k=i*n;k<(i+1)*n;k++){a[k*3]=c.r;a[k*3+1]=c.g;a[k*3+2]=c.b}};
 EGB.rd=[0xf7dc9a,0xc9964a];const f=EGL.paint;EGL.paint=function(){const r=f.apply(this,arguments);if(!EGB.live()||sel||!EGL.f)return r;const g=S.pl[0].grid,R=Math.random;Math.random=()=>.3;try{for(let k=0;k<3;k++){const q=EGB.go(g,NEST.cx,0,k);if(q)for(const p of q){if(g[p.y][p.x])continue;const i=p.y*COLS+p.x;put(EGL.f,i,18,EGB.rd[0]);put(EGL.r,i,36,EGB.rd[1])}}}finally{Math.random=R}return r};
})();
