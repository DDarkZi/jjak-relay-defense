/* 📈 v34.1 스테이지 난이도 곡선(회의록 docs/meetings/2026-12-23-밸런스_스테이지곡선v34.1.md): 영웅·장치·딱지·기습을 모두 켠 채 재서, 앞뒤 챕터보다 확실히 튀는 곳만 새 체력을 조금 고침.
   w[챕터] 일반 새 체력 배율 · s['챕터-스테이지'] 그 판만 더 곱함. 챕터 번호는 화면 번호(1부터). 보스 체력·골드·마릿수는 그대로.
   마지막에 곱하므로 다른 표(STG_CH.hp0·HR.hk·FUN.hk)는 건드리지 않음. 모드 판(무한·둥지·알)·8인·2인 대전엔 없음. 끄기 ?crv=0(예전 값). 다시 재기 tools/sim/crvlab.js */
const CRV={on:!/[?&]crv=0/.test(typeof location!=='undefined'?location.search:''),
 w:{3:.84,5:1.2,6:1.25,7:1.1,8:.92,9:1.05,11:.92,12:.9,15:.82},
 s:{},
 /* 튀던 진짜 까닭: 올빼미 보호막(3078)과 두루미·공작 회복은 8인 대전 체력 기준 고정값이라, 새 체력이 작은 스테이지에선 몇 배로 세졌음(8챕터 두루미·11챕터 올빼미가 새는 목숨의 절반).
    sh 원래 보호막은 그 새 체력의 sh배까지 · hl 회복량을 스테이지 체력에 맞춤(1 켬) */
 sh:.6,hl:1};
function crvK(c,s){return CRV.on?(CRV.w[c+1]||1)*(CRV.s[`${c+1}-${s+1}`]||1):1}
(function(){const _k=stgMake;stgMake=function(c,s,...a){const d=_k.call(this,c,s,...a),k=d.mode?1:crvK(c,s);d.crv=k;if(k!==1)d.W.forEach(w=>w.g.forEach(g=>{if(g[0]!=='@boss')g[3]*=k}));return d};
 /* 처치 보상은 체력에 비례하므로, 체력을 낮추면 돈도 줄어 도로 어려워짐(3챕터 .84배에서 목숨이 그대로였음) → 보상 비율을 반대로 맞춰 버는 돈은 예전과 같게 */
 const _i=stgInit;stgInit=function(...a){const r=_i.apply(this,a);const st=S&&S.stg;if(st&&st.d.crv&&st.d.crv!==1)st.kr/=st.d.crv;return r};
 const _w=stgWaveGo;stgWaveGo=function(...a){const r=_w.apply(this,a);const st=S&&S.stg;if(CRV.on&&st&&!st.d.mode)for(const e of st.q)e.b=crvBird(e.b,e.h);return r}})();
/* 보호막·회복 새만 복사해서 맞춤(UB 원본은 그대로 → 8인 대전 영향 없음). 보스·딱지가 새로 준 보호막은 건드리지 않음 */
function crvBird(b,h){if(!b||b.boss||b._crv)return b;const o=UB[b.id];if(!o)return b;const f={};if(o.shield&&b.shield===o.shield&&b.shield>h*CRV.sh)f.shield=Math.round(h*CRV.sh);if(CRV.hl&&b.heal&&h<b.hp)f.hlA=(b.hlA||.06)*h/b.hp;return f.shield||f.hlA?Object.assign({},b,f,{_crv:1,hp0:b.hp0??b.hp,sh0:b.sh0}):b}
