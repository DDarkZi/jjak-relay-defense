/* 🥚 v40.6 (사용자 12-29 "덱 짜는 알 훔치기 · 테크트리 알 훔치기, 메인에 2개 항목으로") 메인 카드 둘 → 고른 규칙만 켬
   - EGK.k: 'deck'(js/deck.js + js/duoms.js 특기) · 'nest'(js/nesttree.js) · ''(기본 알 훔치기: 새를 직접 보냄). 스위치(DK.on·NST.on·DMS.on)는 여기 EGK.set에서만 바꿈
   - 예전 '알 훔치기' 카드(#mHst)는 숨김: 시험 주소 ?egg0=1이면 다시 보임, 옛 규칙(?eg3=0)이면 이 카드만. 주소 ?deck=1·?nest3=1은 그 카드(openMode(3))의 규칙을 정함
   - 전적은 규칙마다 따로(SV.egwRd·egwRn, 기본은 egwR). 시험 smoke pick. load: deck.js 다음(net.js 앞) */
const EGK={k:'',u:''};
(function(){if(typeof document==='undefined'||typeof EGW==='undefined'||typeof DK==='undefined'||typeof NST==='undefined'||typeof DMS==='undefined')return;const K=EGK,ms=DMS.on&&!DMS.eo;
 K.k=K.u=DK.on?'deck':NST.on?'nest':'';
 K.T={deck:{b:'덱 짜는 알 훔치기',s:'새 14장을 골라 싸워요',t:'내가 고른 새 14장으로 상대 알을 훔쳐 와요!',sv:'egwRd'},nest:{b:'테크트리 알 훔치기',...(typeof EVT!=='undefined'&&EVT.on?{s:'짓고 진화시켜요',t:'빈 칸에 둥지를 짓고 진화시키면 새가 저절로 나가서 알을 훔쳐 와요!'}:{s:'둥지가 새를 보내요',t:'둥지를 하나씩 열면 새가 저절로 나가서 알을 훔쳐 와요!'}),sv:'egwRn'}};
 K.set=k=>{K.k=k;DK.on=k==='deck';NST.on=k==='nest';DMS.on=ms||k==='deck';DMS.eo=!ms;document.body.classList.toggle('dkon',DK.on)};
 /* 첫 안내(드론 기자)도 이 모드에 맞는 말로 */
 const T1=typeof TUT!=='undefined'?TUT[1][2]:'';
 K.tut=()=>{const e=S&&S.egw;TUT[1][2]=e?'아래쪽 둥지가 내 둥지예요. 상대 새가 알을 물고 제 둥지까지 돌아가면 알을 잃어요.':T1;if(!e)return;TUT[3][2]=S.pl[0].ev?'<b>빈 칸</b>을 누르면 방어·둥지·인컴·연구소 중에서 지어요. <b>지은 것</b>을 누르면 다음 모습으로 진화해요. '+(EVT.keep?'새는 셋이에요: <b>도둑</b>은 알만 훔치고, <b>싸움꾼</b>은 상대 새와 싸우고, <b>지킴이</b>는 내 땅을 지켜요.':'둥지는 새를 저절로 내보내고, <b>유닛 연구소</b>를 지으면 둥지의 새가 통째로 바뀌어요.'):S.pl[0].ns?'<b>둥지 나무</b> 탭에서 둥지를 왼쪽부터 하나씩 열어요. 열린 둥지는 새를 저절로 내보내요.':'<b>유닛 전송</b> 탭에서 새를 사면 상대 알을 훔치러 가요. 보낼 때마다 인컴이 올라서 4초마다 돈이 더 들어와요.';TUT[4][2]=`${Math.round(EGW.T/60)}분이 끝났을 때 알이 더 많은 쪽이 이겨요. 상대 알을 모두 훔치면 바로 이겨요!`};
 if(!EGW.on||typeof openMode!=='function'||typeof duoWin!=='function'||!$('modem'))return;
 const _o=openMode;openMode=function(d){if(d===3||d===4||d===5)K.set(d===4?'deck':d===5?'nest':K.u);return _o.call(this,d===4||d===5?3:d)};
 const _w=duoWin;duoWin=function(){const r=_w.apply(this,arguments),t=K.T[K.k],e=$('egwS');if(!(EGW.win&&DUO.win&&t))return r;const h=document.querySelector('#modem .mhd');if(h)h.innerHTML=`${EGW.egg()} ${t.b}`;const m=$('mPlay');if(m)m.innerHTML=`${si('play')} 시작`;if(e){e.firstChild.textContent=t.t;e.querySelectorAll('button').forEach(q=>q.style.display='none')}return r};
 {const _s=start;start=function(){const r=_s.apply(this,arguments);document.body.classList.toggle('dkon',!!(S&&S.dkS));return r}}
 const m=$('mHst');if(!m||typeof EGN==='undefined'||!EGN.on)return;if(!/[?&]egg0=1/.test(location.search))m.classList.add('gone');
 [['mDk','deck',4],['mNs','nest',5]].reduce((a,[id,k,n])=>{const b=document.createElement('button');b.id=id;b.className='mc art';b.innerHTML=`<b><u>${K.T[k].b.replace(' 알 훔치기','')}</u> 알 훔치기</b><small></small>`;b.onclick=()=>{try{sfx('click')}catch(e){}openMode(n)};a.after(b);return b},m);
 const _l=lobModes;lobModes=function(){const r=_l.apply(this,arguments);for(const[i,k]of[['mDk','deck'],['mNs','nest']]){const q=duoSV(K.T[k].sv),e=$(i).lastChild;e.textContent=q.w+q.l?`${q.w}승 ${q.l}패`:K.T[k].s}return r};lobModes();
})();
