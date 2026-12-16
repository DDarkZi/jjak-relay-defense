/* 🎖️ v29.5 스테이지 새 강화 딱지(회의 docs/meetings/2026-12-16-도입회의_새강화·알농장·무한모드.md, 사용자 12-16 '3스테이지 병아리가 더 강하고 특별한 능력')
   같은 새라도 뒤 스테이지일수록 딱지가 붙음. 딱지마다 눈에 보이는 소품(game.js A.bird의 'bdg' 블록) + 능력.
   스테이지 전용: stgMake·stgWaveGo·stgTick·dmgU를 감쌈(S.stg 없으면 아무것도 안 함). 새 종류(UB)는 그대로 두고 큐 항목의 b만 복사(id 유지).
   help:  BDG 표 · bdgRate(c,s) 붙는 비율 · bdgPick 고르기 · bdgApply 능력 넣기 */
const BDG={
 helm:{n:'단단이',i:'nest',c0:0,x:'냄비 헬멧이 먼저 피해를 막아요(번개에 약함)'},
 fast:{n:'날쌘이',i:'fast',c0:0,x:'비행 고글을 쓰고 더 빨리 달려요'},
 heal:{n:'회복',i:'heart',c0:1,x:'반창고를 붙이고 체력이 조금씩 차요'},
 split:{n:'분열',i:'swarm',c0:2,x:'쓰러지면 꼬마 새 2마리로 나뉘어요'},
 cap:{n:'우두머리',i:'medal',c0:3,x:'왕관을 쓰고 주변 새를 빠르게 해요'},
 hide:{n:'숨기',i:'warn',c0:4,w:.35,x:'가끔 투명해져요(부엉이 CCTV엔 보여요)'}};
/* 날쌘이 소품 = 비행 고글(사용자 12-16 결정). 나머지 band 머리띠·prop 바람개비 모자·scarf 목도리·baton 계주 바통은 나중에 다른 새 디자인에 쓰려고 남겨 둠(?bf=로 시험) */
var BDG_FV='gog';
const BDG_ON=!/[?&]bdg=0/.test(typeof location!=='undefined'?location.search:'');
/* 챕터 c(0~11)·스테이지 s(0~4)별 딱지 붙는 비율, 1챕터는 3스테이지(s=2)부터 조금 */
function bdgRate(c,s){if(!BDG_ON)return 0;if(c===0)return s>=2?.1:0;return c<=1?.12:c<=3?.15:c<=7?.2:.28}
function bdgMax(c){return c>=8?2:1}
function bdgPick(c,mod,rnd){const ks=Object.keys(BDG).filter(k=>BDG[k].c0<=c&&!(k==='split'&&mod==='swarm'));const w=ks.map(k=>BDG[k].w||1);
 let r=rnd()*w.reduce((a,b)=>a+b,0);for(let i=0;i<ks.length;i++){r-=w[i];if(r<=0)return ks[i]}return ks[0]}
const BDG_NOT=b=>!b||b.boss||b.id==='egg_legs'||b.look;
function bdgApply(b,tg,h){const o={tg,n:(tg.length>1?'최정예 ':'정예 ')+b.n,sn:(tg.length>1?'최정예 ':'정예 ')+(b.sn||b.n)};
 if(tg.includes('helm'))o.shield=Math.round(h*.3);
 if(tg.includes('fast')&&b.sp<2.2)o.sp=b.sp*1.15;
 if(tg.includes('hide'))o.stealth=1;
 if(tg.includes('cap'))o.ha={p:.12,R:1.6};
 return Object.assign({},b,{hp0:b.hp0??b.hp},o)}
(function(){
 /* 체력 배율: 딱지가 붙는 만큼 웨이브 체력을 낮춰 전체 난이도는 비슷하게 */
 const _mk=stgMake;stgMake=function(c,s,h){const d=_mk(c,s,h);const r=bdgRate(c,s);d.bdr=r;if(r>0){const k=1/(1+r*1.2);d.W.forEach(w=>w.g.forEach(g=>{if(g[0]!=='@boss')g[3]*=k}))}return d};
 const _wg=stgWaveGo;stgWaveGo=function(){_wg();try{const st=S.stg,d=st&&st.d;if(!d||!d.bdr)return;const M=STG_MOD[d.s]||{},rnd=Math.random;
  st.q.forEach(e=>{if(e._bd)return;e._bd=1;if(BDG_NOT(e.b)||rnd()>=d.bdr)return;const tg=[bdgPick(d.c,M.k,rnd)];if(bdgMax(d.c)>1&&rnd()<.35){const t2=bdgPick(d.c,M.k,rnd);if(!tg.includes(t2))tg.push(t2)}e.b=bdgApply(e.b,tg,e.h)})}catch(e){console.error(e)}};
 /* 판 안: 회복 · 처음 본 딱지 안내 */
 const _t=stgTick;stgTick=function(dt){_t(dt);try{const st=S&&S.stg;if(!st||st.cOpen||S.cdn>0)return;const p=S.pl[0];
  for(const u of p.units){const tg=u.bp.tg;if(!tg||u.hp<=0)continue;if(!u._bmh)u._bmh=u.hp;/* 처음 본 체력 = 최대 체력(u.mh는 처치 보상에 쓰여서 건드리지 않음) */
   if(!S.sim){const seen=st.bdgSeen||(st.bdgSeen={});tg.forEach(k=>{if(!seen[k]){seen[k]=1;try{stT(`${si(BDG[k].i)} 정예 새 · ${BDG[k].n}: ${BDG[k].x}`)}catch(e){}}})}
   if(tg.includes('heal')){const mh=u._bmh;if(u.hp<mh)u.hp=Math.min(mh,u.hp+mh*.01*dt)}}}catch(e){console.error(e)}};
 /* 분열: 쓰러지면 꼬마 새 2마리(체력 35%, 딱지 없음) */
 const _d=dmgU;dmgU=function(u,...a){const r=_d(u,...a);try{if(S&&S.stg&&u&&u.hp<=0&&!u._spl&&u.bp&&u.bp.tg&&u.bp.tg.includes('split')){u._spl=1;const base=UB[u.bp.id];if(base){const mh=Math.max(1,Math.round((u._bmh||u.mh||u.bp.hp)*.35)),cb=Object.assign({},base,{bs:(typeof bSc==='function'?bSc(base):base.bs||(base.id==='crocbird'?1.2:Math.max(.75,Math.min(1.65,.62+.4*Math.log10(Math.max(100,(base.hp0??base.hp)*(((BAL.mode||{}).normal||{}).uh||1)*((BAL.hpK&&BAL.hpK[base.id])||1))/100)))))*.7,n:'꼬마 '+base.n,sn:'꼬마 '+(base.sn||base.n),hp0:base.hp0??base.hp});const p=S.pl[0];
  for(let i=0;i<2;i++)spawnAt(p,cb,1,mh,u.x+(i?.25:-.25),u.y,{mig:1,mh});if(!S.sim)try{popTxt(u,'분열!')}catch(e){}}}}catch(e){console.error(e)}return r};
})();
