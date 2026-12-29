/* 🎯 v35.4 전투 화면 한눈에(심사 12-24: 안내가 한꺼번에 외침·오른쪽 열 겹침). 끄기 ?foc=0, 모양은 css/focus.css(#game.foc)
   ① 스테이지 안내는 한 번에 하나: 카운트다운 > 큰 안내(#stgB) > 작은 안내(#toast). 기다린 작은 안내는 마지막 하나만 뒤에 보여 줌
   ② 카운트다운 글은 지금 할 일(속성을 이미 골랐으면 '타워를 지어 두세요', 알 훔치기는 '곧 시작해요')
   ③ '타워 강화' 추천에 어느 타워인지 이름, 추천 타워와 고른 타워는 판 위에 표시(고른 타워: 흰 고리)
   그림·글자만: 규칙·수치·난수는 안 건드림 */
const FOC=(()=>{const X={on:!/[?&]foc=0/.test(location.search),ban:0,wait:null};if(!X.on||typeof S==='undefined')return X;const G=$('game');G.classList.add('foc');
 const now=()=>performance.now(),stg=()=>!!(S&&S.stg&&!S.sim),busy=()=>stg()&&(S.cdn>0||now()<X.ban);
 /* 지금 바로 알아야 하는 말(돈 부족·못 짓는 까닭)은 기다리지 않음 */
 const quick=m=>/부족|막혀|막을|없어요|먼저|못 |안 돼/.test(String(m));
 const _t=toast;toast=function(m){if(m&&busy()&&!quick(m)){X.wait={a:arguments,t:now(),S};return}return _t.apply(this,arguments)};
 const _b=stgBan;stgBan=function(){if(stg()){X.ban=now()+2700;const t=$('toast');if(t&&!quick(t.textContent)){clearTimeout(t._t);t.style.display='none'}}return _b.apply(this,arguments)};
 X.tick=()=>{const au=$('aug'),pk=!!(au&&au.style.display!=='none'&&au.querySelector('.augw'));if(G.classList.contains('pick')!==pk)G.classList.toggle('pick',pk);/* 닫힌 창의 카드도 화면에 남아 있어 display를 봄 */const w=X.wait;if(w&&!busy()){X.wait=null;if(w.S===S&&!over&&now()-w.t<9000)_t.apply(null,w.a)}};
 const _c=cdnUI;cdnUI=function(){const r=_c.apply(this,arguments);if(S&&S.cdn>0&&!S.rvCd){const s=$('cdn').querySelector('small'),v=S.pl[0].ev?'빈 칸을 눌러 볼 수 있어요':S.pl[0].tech?(S.egw?'곧 시작해요':'타워를 지어 두세요'):'속성을 골라 두세요';if(s&&s.textContent!==v)s.textContent=v}return r};
 /* 추천 줄: 'Lv1→2 340G' 앞에 타워 이름 */
 if(typeof U35!=='undefined'&&U35.next){const _n=U35.next;U35.next=function(){const x=_n.apply(this,arguments);if(x&&/강화$/.test(x[0])&&x[3]&&x[2]){const me=S.pl[0];let b=null;me.grid.forEach(r=>r.forEach(t=>{if(t&&t.bp&&t.bp.d>0&&t.bp.id!=='wall'&&t.lv<4&&upc(t,me)<=me.gold&&(!b||t.lv>b.lv||t.lv===b.lv&&t.bp.c>b.bp.c))b=t}));if(b){X.up=b;const n=typeof SH3!=='undefined'&&SH3.w?SH3.w(b.bp):b.bp.n;x[3]=Object.assign({},x[3],{s:`${n} Lv${b.lv}→${b.lv+1} · ${upc(b,me)}G`})}}return x}}
 /* 고른 타워 고리: 판 위에 하나만 만들어 계속 씀 */
 let R3=null,in3=null;const ring=()=>{if(typeof THREE==='undefined'||!Sc)return;const t=insp&&view===0&&!S.sim?insp:null;if(!t){if(R3)R3.visible=false;in3=null;return}
  if(!R3||!R3.parent){const g=new THREE.RingGeometry(.47,.57,6,1,Math.PI/6),a=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,depthTest:false})),b=new THREE.Mesh(new THREE.RingGeometry(.44,.61,6,1,Math.PI/6),new THREE.MeshBasicMaterial({color:0x111111,transparent:true,opacity:.75,depthWrite:false,depthTest:false}));a.renderOrder=7;b.renderOrder=6;R3=new THREE.Group();R3.add(b,a);Sc.add(R3)}
  R3.visible=true;R3.position.set(cellX(t.x,t.y),BH-cellY(t.y),.06);const k=in3===t.t?1+.05*Math.sin(now()/160):1;in3=t.t;R3.scale.set(k,k,1)};
 const _h=hud;hud=function(){const r=_h.apply(this,arguments);if(S&&!S.sim){try{X.tick();ring()}catch(e){console.error(e)}}return r};
 return X})();
