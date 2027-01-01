/* 📋 둥지별 성적표(사용자 01-01 '둥지별 성적표 만들고'): 테크트리 알 훔치기가 끝나면 결과 창에서 내 둥지마다 들인 돈·가져온 알·알 물고 잡힌 횟수·잡은 새를 보여 줌. 끄기 ?nsc=0
   - 세기만 함: 게임 규칙·난수·속도는 그대로(기록 칸 t.nst는 둥지가 자라도 이어지고, 합체하면 둘을 더함, 헐어도 남음)
   - 세는 곳: 새가 태어날 때 u.nst(여기) · 알을 집에 가져옴/물고 쓰러짐(js/eggwar.js home·drop) · 새를 잡음(js/evotree2.js slay·gtick)
   - 판 위에는 아무것도 안 얹음. 결과 창에서도 한 줄만 보이고 누르면 펼쳐짐. 모양 css/evoui.css '.nsc'. load: evoui.js 다음. smoke nsc */
const NSC={on:!/[?&]nsc=0/.test(typeof location!=='undefined'?location.search:''),all:0,who:0};
(function(){if(!NSC.on||typeof EVT==='undefined'||!EVT.live||typeof DUO==='undefined')return;const E=EVT,N=E.N,F=NSC,O=DUO.opp;
 const foe=i=>i===0?O:0,at=(p,x,y)=>p.grid[y]&&p.grid[y][x],nest=t=>{const id=E.of(t);return id&&N[id].k==='n'?id:''};
 /* 그 칸의 기록(없으면 새로). 둥지 물건이 바뀔 때마다 이름·값을 다시 적음 */
 const rec=F.rec=(p,x,y)=>{const t=at(p,x,y),id=nest(t);if(!id||!p.ev)return null;if(!t.nst){t.nst={eg:0,ct:0,kl:0,n:0,g:0,id,x,y};(p.ev.nst||(p.ev.nst=[])).push(t.nst)}const r=t.nst;r.id=id;r.g=t.inv||0;r.gk=t.gk;r.gl=t.gl;return r};
 {const f=E.birth;E.birth=function(i,x,y){const q=S.pl[foe(i)],n=q.units.length,r=f.apply(this,arguments),c=rec(S.pl[i],x,y);if(c)for(let j=n;j<q.units.length;j++){q.units[j].nst=c;c.n++}return r}}
 {const f=E.put;E.put=function(p,x,y){const r=f.apply(this,arguments);if(r)rec(p,x,y);return r}}
 {const f=E.grow;E.grow=function(p,x,y){const o=rec(p,x,y),r=f.apply(this,arguments);if(r&&o){at(p,x,y).nst=o;rec(p,x,y)}return r}}
 {const f=E.gear;E.gear=function(p,x,y){const o=rec(p,x,y),r=f.apply(this,arguments);if(r&&o)rec(p,x,y);return r}}
 if(E.fuse){const f=E.fuse;E.fuse=function(p,x,y,z){const m=E.mates(p,x,y).find(q=>q.z===z),a=rec(p,x,y),b=m&&rec(p,m.x,m.y),r=f.apply(this,arguments);if(r&&a&&b){at(p,x,y).nst=a;rec(p,x,y);for(const k of['eg','ct','kl','n'])a[k]+=b[k];p.ev.nst=p.ev.nst.filter(q=>q!==b);/* 아직 날고 있는 새도 합쳐진 둥지 몫으로 */for(const u of S.pl[foe(p.id)].units)if(u.nst===b)u.nst=a}return r}}
 /* 같은 둥지끼리 한 줄로: [이름, 몇 채, 들인 돈, 알, 잡힘, 잡은 새] */
 F.rows=p=>{if(!p||!p.ev)return[];p.grid.forEach((r,y)=>r.forEach((t,x)=>{if(nest(t))rec(p,x,y)}));const M=new Map();for(const r of p.ev.nst||[]){const k=r.id+(r.gk||'')+(r.gl||''),t={gk:r.gk,gl:r.gl};let m=M.get(k);if(!m){const b=E.spec(p,r.id,t).b;M.set(k,m={k,id:r.id,pic:r.gk?'w_'+b+'_'+r.gk+r.gl:'u_'+b,nm:E.nm(p,r.id,t),sub:r.gk?E.GR[r.gk].n+' '+r.gl:N[r.id].z?'합체':N[r.id].st===4?'완성':N[r.id].st+'단계',role:E.role?E.role(r.id):'t',c:0,g:0,eg:0,ct:0,kl:0})}m.c++;m.g+=r.g;m.eg+=r.eg;m.ct+=r.ct;m.kl+=r.kl}
  return[...M.values()].sort((a,b)=>b.eg-a.eg||b.kl-a.kl||b.g-a.g)};
 /* 한 줄 요약: 알을 가장 많이 가져온 둥지 */
 F.best=L=>L.find(m=>m.eg>0)||L.slice().sort((a,b)=>b.kl-a.kl).find(m=>m.kl>0);
 if(typeof document==='undefined')return;
 const img=k=>{try{if(!DXC['s_'+k])thumbOne(k)}catch(e){}return DXC['s_'+k]?`<img src="${DXC['s_'+k]}" alt="">`:''};
 const G=v=>v>=10000?(v/10000).toFixed(1)+'만':v.toLocaleString(),z=v=>v?`<td>${v}</td>`:'<td class="z">0</td>';
 const H=(a,b)=>`<th><span>${a}</span><span>${b}</span></th>`;/* 결과 창에선 br이 숨겨져 있음(style.css) */
 const draw=F.draw=()=>{const B=document.querySelector('#eres .nsc');if(!B)return;const L=F.rows(S.pl[F.who?O:0]),mine=F.rows(S.pl[0]),b=F.best(mine),op=B.classList.contains('op'),W=F.all?L:L.slice(0,5),kl=L.some(m=>m.kl)/* 싸운 둥지가 없으면 그 칸은 뺌 */,bs=F.best(L);
  B.innerHTML=`<button type="button" class="nsh" aria-expanded="${op}">${b?`<i>${img(b.pic)}</i><span><small>으뜸 둥지</small><b>${b.nm}</b></span><em>${b.eg?`알 ${b.eg}`:`잡은 새 ${b.kl}`}</em>`:'<span><b>둥지별 성적표</b></span>'}<u>${op?'접기':'둥지 성적'}</u></button>`+(op?
   `<div class="nst"><button type="button" data-w="0" class="${F.who?'':'on'}">내 둥지</button><button type="button" data-w="1" class="${F.who?'on':''}">상대 둥지</button></div>`+
   (L.length?`<table><tr><th>둥지</th>${H('들인','돈')}${H('가져온','알')}${H('알 물고','잡힘')}${kl?H('잡은','새'):''}</tr>${W.map(m=>`<tr class="${m===bs?'bs':''}"><th><i>${img(m.pic)}${m.c>1?`<s>×${m.c}</s>`:''}</i><span><b>${m.nm}</b><small>${m.sub}</small></span></th><td>${G(m.g)}</td>${z(m.eg)}${z(m.ct)}${kl?z(m.kl):''}</tr>`).join('')}</table>${L.length>W.length?`<button type="button" class="nsm">나머지 ${L.length-W.length}종 더 보기</button>`:''}`:'<p>지은 둥지가 없어요</p>'):'')};
 const _r=resultUI;resultUI=function(){const r=_r.apply(this,arguments);if(S&&S.egw&&!S.sim&&S.pl[0].ev&&E.live())try{const e=$('eres'),d=document.createElement('div');d.className='nsc';F.all=F.who=0;const g=e.querySelector('.dug');if(g)g.before(d);else e.append(d);d.onclick=v=>{const b=v.target.closest('button');if(!b)return;if(b.classList.contains('nsh'))d.classList.toggle('op');else if(b.dataset.w!=null){F.who=+b.dataset.w;F.all=0}else F.all=1;draw()};draw()}catch(x){console.error(x)}return r};
})();
