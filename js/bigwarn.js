/* 🚨 v30.7 큰 새 경고(회의 12-20 '출시 재미'): 8인 대전에서 1000G 이상 새가 내 판에 처음 들어오면 짧은 경고. 같은 새는 10초에 한 번. 끄기 ?bw=0 */
const BW={on:!/[?&]bw=0/.test(location.search),c:1000,gap:10,/* 떼로 칠 마리 수 */flock:10,last:{}};
(function(){if(typeof spawn!=='function')return;const _s=spawn;spawn=function(t,b,owner,hp,ex){const r=_s.apply(this,arguments);
 try{if(BW.on&&S&&!S.sim&&!S.stg&&t&&t.id===0&&owner!==0&&hp===undefined&&b&&!b.hidden&&(b.c||0)>=BW.c){const k=b.id,now=S.t;if(!(BW.last[k]>now-BW.gap)){BW.last[k]=now;const nm=b.n;toast(S.four&&S.pl[owner]?`${seatNo(owner)}번이 보냈어요! ${nm}`:`큰 새 출격! ${typeof jo==='function'?jo(nm,'이','가'):nm} 내 판으로 와요`);try{sfx('alarm')}catch(e){}}}}catch(e){}
 /* 🔁 v44 4인 대전: 한 사람이 3초 안에 떼로 보내면 누가 몇 마리 보냈는지(20초에 한 번) */try{if(BW.on&&S&&S.four&&t&&t.id===0&&owner!==0&&hp===undefined&&S.pl[owner]&&b&&!b.hidden){const f=BW.f&&BW.f.S===S?BW.f:BW.f={S,l:{},t:-99,n:0},L=f.l[owner]=(f.l[owner]||[]).filter(x=>x>S.t-3);L.push(S.t);if(L.length>=BW.flock&&S.t-f.t>20){f.t=S.t;f.n++;if(!S.sim){toast(`${seatNo(owner)}번이 떼로 보냈어요! ${b.sn||b.n}`);try{sfx('alarm')}catch(e){}}}}}catch(e){}
 return r}})();
