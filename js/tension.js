/* ⚡ v30.4 스테이지 긴박감(사용자 12-19 플레이 소감 '스테이지 처음부터 지루했어, 이겼어, 긴박한 것도 없고 똑같고 노잼'
   → 회의 docs/meetings/2026-12-19-도입회의_긴박감.md, 팀 4명 + 제미나이). 스테이지(S.stg)에서만, 8인 대전 영향 없음. 끄기 ?tns=0
   ① 기습 새 떼: 보스 아닌 스테이지에서 3번째 웨이브~끝에서 둘째 웨이브 중 한 번, 지금 길 한가운데 칸에 4초 예고 뒤 새 떼가 내려옴
      (옆 입구는 길 계산을 크게 바꿔야 해서 보스 '오리 낙하'처럼 칸에 떨어뜨림). 1-1은 60% 확률·4마리, 1-2부터 5마리, 뒤로 갈수록 조금 많게(최대 8), 길의 55~70% 지점(출구 쪽)
   ② 긴급 얼리기: 판마다 1번, 화면의 모든 새를 3초 얼림(피해는 작게). 목숨이 깎이면 버튼이 반짝임
   ③ 목숨 경고: 목숨이 깎일 때마다 화면 테두리가 빨갛게 번쩍, 별 경계(80%·40%) 아래로 처음 내려가면 배너
   load: modes.js 다음, ui30.js 앞 */
const TNS={on:!/[?&]tns=0/.test(location.search),aw:4,fz:3,fzD:.08,hk:1,hk0:.75,pr:.3,fzOn:false,warn:false};/* v30.5 사용자 12-19 '1번만 가끔': 기습만 켜고 30% 확률(1-1·보스·모드 판 제외), 얼리기·경고는 꺼 둠(fzOn·warn) *//* hk 기습 새 체력(그 웨이브 새 대비), hk0 첫 챕터는 조금 약하게 */
function tnsSt(){return S&&S.stg&&!S.stg.done?S.stg:null}
function tnsAmbush(st){const p=S.pl[0],d=st.d,a=st.tn;if(!a||a.done)return;
 const path=bfs(p.grid,COLS>>1,0)||[];if(path.length<6){a.done=1;return}
 const q=path[Math.floor(path.length*(.55+Math.random()*.15))];a.x=q.x;a.y=q.y;a.t=TNS.aw;a.mk=stgMark(q.x,q.y,0xef4444,TNS.aw+.2,1);
 if(!S.sim){try{stgBan(`${si('siren')} 기습!`,`${TNS.aw}초 뒤 빨간 칸에 새 떼가 내려와요`);sfx('alarm',{mul:1});haptic([80,60,80])}catch(e){}}}
function tnsDrop(st){const p=S.pl[0],a=st.tn;a.done=1;if(a.mk)a.mk.kill=1;const b=a.b,h=a.h;if(!b)return;
 for(let i=0;i<a.n;i++){const ox=((i%3)-1)*.26,oy=(Math.floor(i/3)-.5)*.2;try{spawnAt(p,b,1,h,cellX(a.x,a.y)+ox,cellY(a.y)+oy,{mig:1,mh:h})}catch(e){console.error(e)}}
 if(!S.sim){try{stgFx(a.x,a.y,0xef4444)}catch(e){}}}
function tnsFreeze(){const st=tnsSt();if(!TNS.fzOn||!st||!st.tf||st.tf.used||S.cdn>0)return;const p=S.pl[0];st.tf.used=1;let n=0;
 p.units.forEach(u=>{if(u.hp<=0)return;u.stun=Math.max(u.stun||0,TNS.fz);u.hp-=Math.min(u.hp-1,(u.mh||u.hp)*TNS.fzD);n++});
 if(!S.sim){try{sfx('freeze')}catch(e){try{sfx('click')}catch(e){}}try{stT(`${si('ice')} 긴급 얼리기! 새 ${n}마리가 ${TNS.fz}초 동안 얼었어요`);const g=$('game');g.classList.remove('tnsfz');void g.offsetWidth;g.classList.add('tnsfz')}catch(e){}}tnsBtn()}
function tnsBtn(){const st=tnsSt();let b=$('stgFz');if(!st||!TNS.on||!TNS.fzOn){if(b)b.style.display='none';return}
 if(!b){const mn=document.querySelector('#game main');if(!mn)return;b=document.createElement('button');b.id='stgFz';b.innerHTML=`${si('ice')}<small>긴급</small>`;b.onclick=e=>{e.stopPropagation();tnsFreeze()};mn.append(b)}
 const used=st.tf&&st.tf.used;b.style.display='';b.classList.toggle('used',!!used);b.classList.toggle('hot',!used&&S.t-(st.tf?st.tf.hit:-99)<6)}
function tnsHurt(st,me){const l0=st.l0||100,r=me.life/l0,w=st.tw||(st.tw={});if(!S.sim){try{const g=$('game');g.classList.remove('tnshit');void g.offsetWidth;g.classList.add('tnshit')}catch(e){}}
 if(st.tf)st.tf.hit=S.t;
 [[.8,'별 하나가 날아갔어요!'],[.4,'별이 하나만 남았어요!']].forEach(([k,t])=>{if(r<k&&!w[k]){w[k]=1;if(!S.sim){try{stgBan(`${si('warn')} ${t}`,`목숨 ${Math.max(0,Math.ceil(me.life))} / ${l0}`);haptic([120,60,120])}catch(e){}}}})}
(function(){if(!TNS.on)return;
 const _i=stgInit;stgInit=function(...a){const r=_i.apply(this,a);try{const st=S&&S.stg;if(st){const d=st.d,nW=d.W.length;st.tf={used:0,hit:-99};st.tl=S.pl[0].life;
   if(!d.boss&&!d.mode&&nW>=4&&(d.c>0||d.s>0)&&Math.random()<TNS.pr){const lo=2,hi=nW-2;st.tn={wi:lo+Math.floor(Math.random()*(hi-lo+1)),dl:6+Math.random()*5,n:Math.min(8,(d.c||d.s?5:4)+Math.floor((d.c*5+d.s)/5))}}
   tnsBtn()}}catch(e){console.error(e)}return r};
 const _w=stgWaveGo;stgWaveGo=function(...a){const r=_w.apply(this,a);try{const st=tnsSt();if(st&&st.tn&&!st.tn.done&&st.wi===st.tn.wi&&st.tn.go==null){const e=st.q[0];st.tn.go=S.t+st.tn.dl;st.tn.b=e?e.b:null;st.tn.h=e?Math.round(e.h*(st.d&&st.d.c===0?TNS.hk0:TNS.hk)):100}}catch(e){console.error(e)}return r};
 const _t=stgTick;stgTick=function(dt,...a){const r=_t.call(this,dt,...a);try{const st=tnsSt();if(!st||S.cdn>0)return r;const me=S.pl[0];
   if(st.tn&&!st.tn.done&&st.tn.go!=null&&!st.cOpen){if(st.tn.t==null){if(S.t>=st.tn.go)tnsAmbush(st)}else if((st.tn.t-=dt)<=0)tnsDrop(st)}
   if(TNS.warn&&st.tl!=null&&me.life<st.tl-.01)tnsHurt(st,me);st.tl=me.life;
   if(!S.sim&&(st.tbu=(st.tbu||0)-dt)<=0){st.tbu=.3;tnsBtn()}}catch(e){console.error(e)}return r};
 /* 8인 대전·로비로 나가면 버튼 숨김 */
 const _s=start;start=function(...a){const r=_s.apply(this,a);try{tnsBtn()}catch(e){}return r};})();
