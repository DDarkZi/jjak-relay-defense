/* ⚖ v38.0 시험판: 2인 대전 우세 막대(사용자 12-25). 기본 꺼짐. 켜기 ?adv=1 (또는 ?try=1). 그림만, 게임 수치는 읽기만 함
   식은 AI 160판으로 맞춤(tools/sim/duobar.js·duobar_an.py): 목숨+인컴이면 처음 보는 판의 승자를 초반 70%·중반 91%·후반 95% 맞힘.
   '지금 온 새의 위협'은 더해도 안 나아져서 뺌(제미나이도 '널뛴다'고 반대). 초반 45초는 잘 못 맞히니 가운데에 둠
   기죽지 않게: 막대는 15~85% 사이만 움직이고, '역전!'은 내가 뒤집었을 때만. 가운데 칼을 누르면 왜 그런지 한 줄
   자리: #duoV의 아래 여백+테두리 안(판 높이 그대로). load: duo.js·insp.js 뒤, net.js 앞. smoke adv */
const ADV={on:/[?&](adv|try)=1/.test(location.search),t0:45,wl:4.1,wi:3.5,hold:3,gap:20};
ADV.val=function(a,b){const x=ADV.wl*(Math.max(0,a.life)-Math.max(0,b.life))/100+ADV.wi*Math.log((a.income+20)/(b.income+20));return Math.max(.15,Math.min(.85,.5+(1/(1+Math.exp(-x))-.5)*.75))};
ADV.why=function(){const a=S.pl[0],b=S.pl[DUO.opp],s=v=>(v>0?'+':'')+v,l=Math.round(a.life)-Math.round(b.life),i=a.income-b.income,v=ADV.val(a,b);return S.t<ADV.t0?'아직 막상막하예요':`${v>.54?'내가 앞서요':v<.46?'상대가 앞서요':'막상막하예요'} · 목숨 ${s(l)} · 인컴 ${s(i)}`};
ADV.draw=function(){const v=$('duoV');if(!v||!S||!S.duo||S.sim)return;let e=$('advB');if(!ADV.on){if(e)e.remove();v.classList.remove('adv');return}
 if(!e){e=document.createElement('div');e.id='advB';e.innerHTML='<u></u><i></i><s></s>';v.append(e);v.classList.add('adv');const q=document.createElement('b');q.id='advT';v.append(q);const c=v.querySelector(':scope>i');if(c)c.onclick=()=>{if(ADV.on&&S&&S.duo)toast(ADV.why())}}
 const p=S.t<ADV.t0?.5:ADV.val(S.pl[0],S.pl[DUO.opp]),k=Math.round(p*200)/2;if(e._k!==k){e._k=k;e.style.setProperty('--p',k+'%')}
 const d=p>.54?1:p<.46?-1:0;if(e._s!==S){e._s=S;e._l=0;e._c=0;e._w=-99}
 if(d&&d!==e._l){if(e._n!==d){e._n=d;e._c=S.t}if(S.t-e._c>=ADV.hold){const f=e._l;e._l=d;if(f&&d>0&&S.t-e._w>ADV.gap&&!over){e._w=S.t;const q=$('advT');q.textContent='역전!';q.classList.remove('on');void q.offsetWidth;q.classList.add('on')}}}else e._n=0};
(function(){if(typeof DUO==='undefined'||!DUO.on)return;const _h=duoHud;duoHud=function(){const r=_h.apply(this,arguments);try{ADV.draw()}catch(e){if(!ADV.er){ADV.er=1;console.error(e)}}return r}})();
