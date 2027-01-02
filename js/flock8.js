/* 🪽 8인 대전 '작은 철새 떼'(12-24 밤샘, 회의 docs/meetings/2026-12-24-밤샘_대전.md). **기본 끔**, 켜기 ?flk=1 — 알파고가 이 규칙을 배우지 않았기 때문.
   - 4분·6분에 살아 있는 모두에게 똑같은 무리가 한 번. 20초 전에 예고(하늘에 무리 그림자 + 남은 초).
   - 세기는 살아 있는 사람 인컴의 가운데 값에 맞춤(8명 모두 같은 체력). 다 막으면 인컴 rw번치 골드.
   - 무리 새는 대이동 새(mig)와 같은 취급: 목숨 훔치기 없음, 다음 판으로 안 넘어감. 스테이지·2인 대전엔 없음. */
const FLK={on:/[?&]flk=1/.test(typeof location!=='undefined'?location.search:''),warn:20,gap:.55,rw:3,W:[{t:240,b:'goose',n:6,k:1.3,nm:'거위 떼'},{t:360,b:'pigeon',n:9,k:1.3,nm:'비둘기 떼'}],ref:[260,560]};
const flkOK=()=>!!(FLK.on&&S&&S.pl&&S.pl.length===8&&!S.stg&&!S.duo&&!S.four);/* 4인 대전엔 손님 떼(js/quad.js)가 따로 있음 */
function flkTick(dt){let f=S.flk;if(!f)f=S.flk={i:0,st:'',q:null,r:null};const w=FLK.W[f.i];
 if(!f.st&&w&&S.t>=w.t-FLK.warn)f.st='w';
 if(f.st==='w'&&S.t>=w.t){const L=S.pl.filter(p=>p.alive).map(p=>p.income).sort((a,b)=>a-b),md=L.length?(L[(L.length-1)>>1]+L[L.length>>1])/2:0,b=UB[w.b];f.hp=b.hp*w.k*Math.max(.6,Math.pow(md/FLK.ref[f.i],.8));f.st='c';f.n=w.n;f.nt=0;S.pl.forEach(p=>{p.fkL=0;p.fkA=p.alive})}
 if(f.st==='c'){if(f.n>0){f.nt-=dt;if(f.nt<=0){f.nt=FLK.gap;f.n--;S.pl.forEach(p=>{if(!p.alive)return;let o=(p.id+7)%8;for(let j=1;j<8;j++){const q=(p.id-j+8)%8;if(S.pl[q].alive){o=q;break}}spawn(p,UB[w.b],o,f.hp,{mig:1,fk:1,mh:f.hp})})}}
  else if(!S.pl.some(p=>p.alive&&p.units.some(u=>u.fk))){f.st='';f.i++;f.rn=(f.rn||0)+1;f.r=S.pl.map(p=>p.fkA?(p.alive?p.fkL:-1):-1);S.pl.forEach(p=>{if(p.alive&&p.fkA&&!p.fkL){const g=Math.round(p.income*FLK.rw);p.gold+=g;p.earn=(p.earn||0)+g;p.fkG=g}});if(S.fkS)S.fkS.push(f.r)}}}
(function(){if(!FLK.on)return;const _s=step;step=function(dt){const r=_s.apply(this,arguments);if(!over&&flkOK()&&S.net!=='guest')flkTick(dt);return r};
 const _e=escape;escape=function(p,u){if(u&&u.fk&&p.alive&&flkOK())p.fkL=(p.fkL||0)+1;return _e.apply(this,arguments)};
 const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{flkUI()}catch(e){console.error(e)}return r}})();
/* 온라인: 방장 → 손님 k [상태, 남은 초, 몇 번째, 결과 번호, 내가 놓친 수, 받은 골드]. 방장이 켰으면 손님 화면에도 나옴 */
function flkNet(k){const f=S.flk;if(!f)return null;const w=FLK.W[f.i];return[f.st,f.st==='w'?Math.ceil(w.t-S.t):0,f.i,f.rn||0,f.r?f.r[k]:-1,S.pl[k].fkG||0]}
function flkGot(d){if(!FLK.on){FLK.on=1;const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{flkUI()}catch(e){}return r}}const[st,s,i,rn,l,g]=d;S.flk={st,s,i,rn,r:[l]};S.pl[0].fkG=g}
function flkUI(){let e=$('flkB');const f=S&&!S.sim&&!over&&flkOK()?S.flk:null;if(!f){if(e)e.className='';return}
 if(!e){e=document.createElement('div');e.id='flkB';e.innerHTML='<div></div><p></p>';document.querySelector('#game main').append(e)}
 const w=FLK.W[f.i],c=(f.st==='w'?'wt':f.st==='c'?'on':'')+(S.pl[0].alive?'':' x');
 if(e._S!==S){e._S=S;e._r=f.rn||0;e._k=null;e._c=null}
 if(e._k!==f.st+f.i){e._k=f.st+f.i;if(f.st==='w'){const sh='<svg viewBox="0 0 40 26"><path d="M20 9c-3-6-11-9-19-7 5 2 8 6 10 11 3-1 6 0 7 3l2 9 2-9c1-3 4-4 7-3 2-5 5-9 10-11-8-2-16 1-19 7z"/></svg>';e.firstChild.innerHTML=Array.from({length:7},(_,i)=>`<b style="left:${50+(i%2?1:-1)*Math.ceil(i/2)*13}%;top:${78-Math.ceil(i/2)*26}px">${sh}</b>`).join('');let im='';try{im=stgBI(w.b)}catch(x){}e.lastChild.innerHTML=`${im}<span>${w.nm}</span><em></em>`;try{sfx('alarm',{mul:1})}catch(x){}haptic(30)}
  if(f.st==='c'&&S.pl[0].alive){stgBan(`${jo(w.nm,'이','가')} 왔어요!`,'8명 모두 똑같은 무리예요');haptic([40,30,40])}}
 if(e._c!==c){e._c=c;e.className=c}
 if(f.st==='w'){const n=f.s!==undefined?f.s:Math.ceil(w.t-S.t),m=e.querySelector('em');if(m&&m._n!==n){m._n=n;m.textContent=n}}
 if(f.rn&&f.rn!==e._r){e._r=f.rn;const l=f.r[0];if(l===0&&S.pl[0].alive){stgBan('한 마리도 안 놓쳤어요!',`+${S.pl[0].fkG||0}G`);sfx('unlock')}else if(l>0)stgBan(`${l}마리 놓쳤어요`,'다 막으면 골드를 받아요')}}
