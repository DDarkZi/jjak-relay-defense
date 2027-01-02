/* 🥚 시험판: 심사팀이 직접 해 보고 찾은 것을 고친 숫자(12-26 재미 회의). ?eg2=1·2일 때만. load: eggidea.js 다음. 시뮬: egwlab.js … 'EGT.on=1;…'
   hp 새 하나씩 따로 정하는 체력 배율 · cap 한 마리가 무는 알의 위(원래 몫이 더 크면 원래 몫) · l1 막판 1분엔 하나만 뒤져도 박치기 */
const EGT={on:typeof EGF2!=='undefined'&&EGF2?1:0,L:5,hp:{},m:{}/* 한도로 줄인 뒤에 더 곱하는 새마다 배율(hp 표는 한도를 통째로 바꾸니 '더 줄이기'엔 이것을 쓸 것: 12-26에 .75를 hp에 넣어 체력이 두 배가 된 적 있음) */,cap:3};
/* L: 1G당 체력이 이보다 큰 새는 이 판에서만 L에 맞춰 줄임(황제펭귄 10.4 · 도도새 9.2 · 튜브 오리 7.1 — 타워 4개만 두고 한 새만 보내도 숙련을 76~95% 이기던 구멍). hp 표에 있으면 그 값을 씀 */
EGT.k=b=>EGT.k0(b)*(EGT.m[b.id]||1);
EGT.k0=b=>{if(EGT.hp[b.id])return EGT.hp[b.id];if(!EGT.L||!b.c)return 1;const e=(b.hp*(b.count||1)+(b.shield||0))/b.c;return Math.min(1,EGT.L/e)};
(function(){if(typeof EGW==='undefined'||typeof DUO==='undefined'||!DUO.on)return;const on=()=>!!(EGT.on&&S&&S.egw);
 const _w=EGW.want;EGW.want=u=>{const w=_w(u);if(!on()||!EGT.cap)return w;const d=u.cp?1:u.bp.dm||1,b=d>=13?5:d>=9?4:d>=4?3:d>=2?2:1;return Math.max(b,Math.min(EGT.cap,w))};
 const _s=spawn;spawn=function(t,b,ow,hp){const k=on()&&hp===undefined&&ow!==t.id?EGT.k(b):1;if(k===1)return _s.apply(this,arguments);const n=t.units.length,r=_s.apply(this,arguments);for(let i=n;i<t.units.length;i++){const u=t.units[i];if(u.bp!==b||u.egk)continue;u.egk=1;u.mh=(u.mh||u.hp)*k;u.hp*=k}if(r&&r.bp===b&&!r.egk){r.egk=1;r.mh=(r.mh||r.hp)*k;r.hp*=k}return r};
})();
/* 처음 하는 사람이 '타워' 칸만 보고 새를 안 보내 지던 것: 시작하면 '새' 칸을 열고, 첫 할 일을 '첫 새를 보내요'로(한 마리 보내면 하던 대로) */
(function(){if(typeof document==='undefined'||typeof EGW==='undefined'||!EGT.on||typeof U35==='undefined'||!U35.next)return;const on=()=>!!(S&&S.egw&&!S.sim&&!S.net);
 const _a=actSend;actSend=function(pid){const g=on()&&pid===0?S.pl[0].gold:0,r=_a.apply(this,arguments);if(g&&S&&S.pl[0].gold<g)S.egS=(S.egS||0)+1;return r};
 const _n=U35.next;U35.next=function(){if(on()&&!S.egS&&!(S.cdn>0)&&S.t<90)return['첫 새를 보내요','go',()=>{const t=$('t2');if(t&&t.onclick)t.onclick()},{s:'알 훔치러 가기',tab:'t2'}];return _n.apply(this,arguments)};
 const _s=step;step=function(){const r=_s.apply(this,arguments);if(on()&&!S.egO&&!(S.cdn>0)&&S.t>0){S.egO=1;if(!S.egS&&!sel&&!insp)try{$('t2').onclick()}catch(e){console.error(e)}}return r};
 /* 졌을 때 아나운서 말: 뽑기 말고 이 판에서 실제로 밀린 것(타워부터 지어 진 사람에게 '타워를 더 빨리'라고 하던 것) */
 if(typeof aiEnd==='function'){const _e=aiEnd;aiEnd=function(win){const r=_e.apply(this,arguments);if(win===false&&S&&S.egw&&!S.sim)try{const a=S.pl[0],b=S.pl[DUO.opp],p=document.querySelector('.aiend p');if(p)p.textContent=a.income<b.income*.75?`인컴이 ${a.income} 대 ${b.income}! 처음부터 새를 자주 보내 봐`:S.egi&&EGI.on(2)&&!S.egi.q[0]?'엄마새의 꽥을 한 번도 안 썼어. 도둑이 둘일 때가 딱이야':`내 새가 알 ${S.egw.st[0]}개를 훔쳤어. 다음 판은 막판 1분에 몰아 보내 봐`}catch(e){console.error(e)}return r}}
})();
