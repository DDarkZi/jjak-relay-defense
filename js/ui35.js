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
 /* ② 사진 */
 const item=k=>k[0]==='u'?UB[k.slice(2)]:TB[k.slice(2)],shot=k=>{if(!DXC['s_'+k])try{thumbOne(k)}catch(e){DXC['s_'+k]=''}return DXC['s_'+k]};
 const put=k=>{const x=item(k),p=DXC['s_'+k],i=x&&x.el&&x.el.querySelector('i');if(i&&p){i.innerHTML=`<img src="${p}" alt="">`;x.el.classList.add('pic')}};
 const ph=()=>[...T,...U].forEach(x=>{const i=x.el&&x.el.querySelector('i');if(i)i.dataset.ph=[...x.n][0]});ph();
 let f=0;const _t=shopThumbTick;shopThumbTick=function(){if(!SHQd){_t();if(!SHQd)return}
  for(let i=SHQ.length;i--;)if(DXC['s_'+SHQ[i]]!==undefined)put(SHQ.splice(i,1)[0]);
  if(!SHQ.length||(!augOn&&!(S.cdn>0)&&S.t>4&&f++%2))return;let j=SHQ.findIndex(k=>{const x=item(k);return x&&x.el&&x.el.offsetParent});const k=SHQ.splice(j<0?0:j,1)[0];shot(k);put(k)};
 /* 메인 화면에서 쉴 때만 한 장씩(판·창이 열리면 멈춤) */
 const idle=window.requestIdleCallback?g=>requestIdleCallback(g,{timeout:700}):g=>setTimeout(g,60);let wq=null;
 const warm=()=>{if(!wq)wq=[...T.filter(t=>!t.tech&&!t.combo&&!t.hidden).map(t=>'t_'+t.id),...U.filter(u=>!u.hidden).slice(0,6).map(u=>'u_'+u.id),...T.filter(t=>t.tech&&!t.combo).map(t=>'t_'+t.id)];if(S&&!over)return;
  while(wq.length&&DXC['s_'+wq[0]]!==undefined)wq.shift();if(!wq.length)return;if(!document.hidden&&$('lmodes')&&$('lmodes').offsetParent)shot(wq.shift());setTimeout(()=>idle(warm),220)};U35.warm=warm;
 if(typeof WebGLRenderingContext!=='undefined')addEventListener('load',()=>setTimeout(()=>idle(warm),2500));
 /* 빈 자리(data-pk)를 한 프레임에 한 장씩 채움 */
 const slot=k=>DXC['s_'+k]?`<img src="${DXC['s_'+k]}" alt="">`:`<q data-pk="${k}">${[...item(k).n][0]}</q>`;let run=0;
 const fill=()=>{const q=document.querySelector('#aug q[data-pk],#wn q[data-pk]');if(!q){run=0;return}const k=q.dataset.pk,p=shot(k);if(p){const m=new Image();m.alt='';m.src=p;q.replaceWith(m)}else q.removeAttribute('data-pk');requestAnimationFrame(fill)};
 const go=()=>{if(!run){run=1;requestAnimationFrame(fill)}};
 /* ③ 속성 카드 */
 const _a=augOpen;augOpen=function(){const r=_a.apply(this,arguments);try{const b=[...document.querySelectorAll('#aug .augw:not(.stgcd) .augc')];b.forEach(c=>{const t=TECH[c.dataset.k],p=c.querySelector('p'),m=c.querySelector('em:not(.cb)');if(!t||!p||p.classList.contains('u35p'))return;p.className='u35p';p.innerHTML=t.t.map(i=>`<span>${slot('t_'+i)}<b>${TB[i].n}</b></span>`).join('');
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
})();
