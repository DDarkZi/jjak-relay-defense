/* 🐣 v44.0 처음 켠 사람의 첫 판(사용자 01-03 "누구나 재밌게"). 새 기능을 얹는 게 아니라 1-1 첫 판만 덜어 냄. 끄기 ?fst=0
   - 메인 '1-1 시작' → 지도·설명 창 없이 바로 첫 판
   - 상점은 세 칸(둥지·새총·대포)만, 속성 고르기는 1-2부터
   - 손가락 말풍선 네 번: 새총 짓기 → 대포 짓기 → 타워 누르기 → 강화. 다 할 때까지 새가 기다려 줌
   - 1-2~1-4는 타워를 한두 가지씩만 새로 보여 줌(FST.nw, p.hT에 든 타워는 techOK가 막음). 1-5부터 전부. 예전부터 하던 사람(SV.fst 없음)은 그대로
   - 한 번 끝나면(이기든 지든) SV.fst=1, 그다음부터는 예전과 같음
   또: 스테이지 웨이브 카드를 고르는 동안 돈·시간이 계속 흐르던 버그를 여기서 멈춤(전엔 오래 볼수록 돈이 쌓였음)
   load: store.js 다음(step·start를 바깥에서 감쌈) */
const FST={on:!/[?&]fst=0/.test(location.search),ids:['wall','egg','acorn'],at:[[3,6],[2,9]],
 say:['여기를 눌러 새총을 지어요','하나 더! 대포를 지어요','지은 타워를 눌러요','강화해서 더 세게!'],
 /* 몇 번째 스테이지에서 처음 보이나 */nw:{2:['air','snack'],3:['net'],4:['n_slip'],5:['pylon','cctv']},
 early:d=>{if(!FST.on||!SV.fst||!d||d.c!==0||d.h||d.mode||SV.fst!==1)return null;const C=SV.stg||{};if(C['1-5']||Object.keys(C).some(k=>!/^1-/.test(k)))return null;let r=1;while(r<5&&C['1-'+r])r++;r=Math.max(r,d.s+1);const hid=[];for(const k in FST.nw)if(+k>r)hid.push(...FST.nw[k]);return{hid,nw:r===d.s+1?FST.nw[r]||[]:[]}},
 fresh:()=>FST.on&&!SV.fst&&!Object.keys(SV.stg||{}).length,
 st:()=>S&&!S.sim&&!over&&S.stg&&S.stg.fst||null};
(function(){const G=$('game'),safe=f=>{try{return f()}catch(e){console.error(e)}};
 const _q=step;step=function(dt){if(S&&S.stg&&!S.sim&&!over&&S.stg.cOpen&&!STG.auto&&!S.pl[0].cfg)return stgTick(dt);
  const f=FST.st();if(f&&f.k<4&&!(S.cdn>0))S.stg.nt=Math.max(S.stg.nt,3);return _q.apply(this,arguments)};
 if(!FST.on)return;
 const _s=start;start=function(){const d=STG.pend,go=d&&d.key==='1-1'&&!d.h&&!d.mode&&!STG.auto&&FST.fresh();const r=_s.apply(this,arguments);safe(()=>{const me=S&&S.pl[0];G.classList.toggle('fstS',!!(go&&S.stg));G.classList.toggle('fstG',!!(go&&S.stg));
   {const q=!go&&S.stg&&!S.sim&&!STG.auto?FST.early(S.stg.d):null;if(me)me.hT=q&&q.hid.length?new Set(q.hid):null;T.concat(TB.n_slip||[]).forEach(t=>t.el&&t.el.classList&&t.el.classList.toggle('fnew',!!(q&&q.nw.includes(t.id))));G.classList.toggle('fstT',!!(q&&S.stg.d.s<3));if(q)ui()}
   if(!go||!S.stg)return bub();S.stg.fst={k:0};me.tOff=null;/* 처음부터 놓여 있는 새총 하나를 치우고 그 값을 돌려줌(직접 지어 보게) */me.grid.forEach(r=>r.forEach((t,x)=>{if(t){r[x]=null;me.gold+=100}}));try{augClose()}catch(e){}S.cdn=0;cdnUI();FST.ids.forEach(i=>{const b=TB[i];if(b&&b.el&&b.el.classList)b.el.classList.add('fsk')});try{$('t1').onclick()}catch(e){}ui()});return r};
 const _c=cell;cell=function(x,y){const f=FST.st();if(f&&f.k<2&&!S.pl[0].grid[y][x]&&y>0&&y<ROWS-1){sel=TB[f.k?'acorn':'egg'];pend={x,y,id:sel.id};/* 안내 중엔 한 번만 눌러도 지어짐 */}const r=_c.apply(this,arguments);if(f)safe(tick);return r};
 const _u=ui;ui=function(){const r=_u.apply(this,arguments);if(G.classList.contains('fstS')){const t=$('t1');if(t&&/속성/.test(t.textContent)){t.innerHTML=`${si('tower')} 타워`}}return r};
 const end=()=>{SV.fst=1;svSave();bub();G.classList.remove('fstG')};
 const _e=stgEnd;stgEnd=function(){const f=S&&S.stg&&S.stg.fst;const r=_e.apply(this,arguments);if(f)safe(end);return r};
 const list=()=>{const L=[];S.pl[0].grid.forEach((r,y)=>r.forEach((t,x)=>{if(t&&t.bp.id!=='wall')L.push({x,y,t})}));return L};
 function tick(){const f=FST.st();if(!f||f.k>=4)return;const L=list(),k=L.some(o=>o.t.lv>1)?4:L.length<1?0:L.length<2?1:insp&&insp.t&&insp.t.bp.id!=='wall'?3:2;if(k!==f.k){f.k=k;if(k===4){bub();G.classList.remove('fstG');stT(`${si('win')} 잘했어요! 이제 새가 와요`)}}}
 const v=new THREE.Vector3();
 /* 가리키는 칸에 미리 얹어 봄 → 새가 걸어올 길(노란 점)과 타워가 쏘는 동그라미가 저절로 그려짐(game.js prevUpd·guideUpd) */function show(f){if(f.k<2){const p=at(f),t=TB[f.k?'acorn':'egg'];if(!sel||sel!==t||!pend||pend.x!==p[0]||pend.y!==p[1]){sel=t;pend={x:p[0],y:p[1],id:t.id}}f.pv=1}else if(f.pv){f.pv=0;sel=null;pend=null}}
 const at=f=>{let p=FST.at[f.k];if(S.pl[0].grid[p[1]][p[0]])p=[p[0]+1,p[1]];return p};
 function bub(f){let e=$('fstB');if(!f){if(e)e.remove();G.classList.remove('fst3');return}if(!e){e=document.createElement('div');e.id='fstB';e.innerHTML=`<i></i><b></b>`;$('cv').parentNode.append(e)}
  const t=FST.say[f.k],b=e.lastChild;if(b.textContent!==t)b.textContent=t;G.classList.toggle('fst3',f.k===3);e.classList.toggle('hide',f.k===3);if(f.k===3)return;
  let p;if(f.k===2){const o=list()[0];p=[o.x,o.y]}else p=at(f);
  v.set(cellX(p[0],p[1])*XK,BH-cellY(p[1]),.1).project(Cam);const c=$('cv');e.style.transform=`translate(${(c.offsetLeft+(v.x+1)/2*c.clientWidth).toFixed(1)}px,${(c.offsetTop+(1-v.y)/2*c.clientHeight).toFixed(1)}px)`}
 const _y=sync3;sync3=function(){const r=_y.apply(this,arguments);const f=FST.st();if(f&&f.k<4&&Cam&&view===0&&!paused)safe(()=>{tick();if(f.k<4)bub(f);show(f)});else if($('fstB'))bub();return r};
 /* 노란 점이 거짓말하지 않게(01-03 심사 "왼쪽이라더니 오른쪽으로 온다"): 첫 판 첫 두 떼는 점이 그려진 가운데 입구로 들어와 같은 길로 걷고, 점은 첫 떼가 끝날 때까지 남김 */
 const ln=()=>FST.st()&&S.stg.wi<2,fx=(f,a,o)=>{const R=Math.random;let n=0;Math.random=()=>o&&n++?R():.5;try{return f.apply(null,a)}finally{Math.random=R}};
 const _b=bfs;bfs=function(){return ln()?fx(_b,arguments):_b.apply(this,arguments)};
 const _w=spawn;spawn=function(t){return ln()&&t.id===0?fx(_w,arguments,1):_w.apply(this,arguments)};
 const _g=guideUpd;guideUpd=function(){const o=ln();if(GUIDE.mat)GUIDE.mat.ok.visible=!o;if(!o||sel||S.stg.wi>0&&!S.pl[0].units.length)return _g.apply(this,arguments);sel=TB.wall;try{return _g.apply(this,arguments)}finally{sel=null}};
 /* 메인: 처음이면 지도를 건너뛰고 바로 */const m=$('mStg');if(m){const o=m.onclick;m.onclick=function(){if(FST.fresh()){safe(()=>sfx('click'));return stgStart(0,0,0)}return o.apply(this,arguments)}}
})();
