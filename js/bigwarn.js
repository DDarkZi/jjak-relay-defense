/* 🚨 v30.7 큰 새 경고(회의 12-20 '출시 재미'): 8인 대전에서 1000G 이상 새가 내 판에 처음 들어오면 짧은 경고. 같은 새는 10초에 한 번. 끄기 ?bw=0 */
const BW={on:!/[?&]bw=0/.test(location.search),c:1000,gap:10,last:{}};
(function(){if(typeof spawn!=='function')return;const _s=spawn;spawn=function(t,b,owner,hp,ex){const r=_s.apply(this,arguments);
 try{if(BW.on&&S&&!S.sim&&!S.stg&&t&&t.id===0&&owner!==0&&hp===undefined&&b&&!b.hidden&&(b.c||0)>=BW.c){const k=b.id,now=S.t;if(!(BW.last[k]>now-BW.gap)){BW.last[k]=now;const nm=b.n;toast(`${typeof si==='function'?si('siren'):''} 큰 새 출격! ${typeof jo==='function'?jo(nm,'이','가'):nm} 내 판으로 와요`);try{sfx('alarm')}catch(e){}}}}catch(e){}
 return r}})();
