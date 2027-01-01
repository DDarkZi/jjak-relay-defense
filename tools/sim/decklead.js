/* 덱 알 훔치기: 30초마다 알·인컴·타워 값을 적어 '앞선 쪽이 얼마나 이기나'를 봄. SEC=초 node tools/sim/decklead.js 1 난이도 덱A 덱B '패치' 결과파일(줄마다 JSON). 덱 = fast·tank·mix·rnd 또는 새 id(그 새만 몰아 보내기) → python3 tools/sim/decklead.py 결과파일 */
/* 🃏 알 훔치기 덱끼리 붙이기(js/deck.js). node tools/sim/decklab.js 판수 난이도 덱A 덱B ['패치']  (덱 = fast·tank·mix·rnd·all 또는 새 id를 쉼표로) → 줄마다 한 판 JSON
   두 쪽 모두 같은 성향의 컴퓨터(실력 차이를 없앰), 한 판마다 자리를 바꿈. 마지막 줄에 요약: A가 이긴 비율 · 길이 · 앞선 쪽 바뀐 횟수 · 특기 */
process.env.DATA_DIR=process.env.DATA_DIR||require('os').tmpdir();const {makeGame}=require('../../server/server.js');
const [,,N,D,A,B,PT]=process.argv,g=makeGame(),w=g.w;w.eval(PT||'0');
w.eval(`DK.on=true;if(typeof DMS!=='undefined')DMS.on=${process.env.NOMS?'false':'true'};EGN.set(1);tutOpen=()=>{};window.__dk=k=>k==='all'?DK.pool().map(u=>u.id):k==='rnd'?DK.rnd():(DK.P.find(p=>p.k===k)||{c:k.split(',')}).c;
{const f=spawn;spawn=function(t,u,ow,hp){if(window.__bs&&hp===undefined&&t.id!==ow){__bs[0]+=u.c/(u.count||1);__bs[1]++}return f.apply(this,arguments)}}window.__g=(d,A,B,sw)=>{over=false;diff=d;const L=AIP.filter(a=>(!a.hell||d==='X')&&!a.aonly),c=L[Math.floor(Math.random()*L.length)],D=DIFF[d],mk=()=>aiLearn({...mutG(c.g,.03),tech:c.g.tech,tech2:c.g.tech2,fav:c.fav,efav:c.g.efav,pn:c.n,fl:c.fl},D.learn||0,c.n);
 DK.nx=[__dk(A),__dk(B)];EGW.sel=1;DUO.pend=1;start(Array.from({length:8},mk));S.cdn=0;const a=S.pl[0],b=S.pl[4],lg=[];let sb=[0,0],sn=0,nx=30,did=0,lc=0,ld=0,ls=0;const iv=p=>p.grid.flat().reduce((n,t)=>n+(t&&!t.gh?t.inv||0:0),0);
 window.__bs=sb;while(!over&&S.t<480){step(.05);const s=Math.sign(a.eggs-b.eggs);if(s&&ld&&s!==ld){lc++;ls=S.t}if(s)ld=s;if(S.t>=nx){lg.push([a.eggs,b.eggs,a.income,b.income,Math.round(iv(a)),Math.round(iv(b)),Math.round(sb[0]),sb[1]]);nx+=30}
  if(!did&&S.t>=120){did=1;const F='${process.env.FIX||''}';if(F.includes('egg')){const m=Math.round((a.eggs+b.eggs)/2);a.eggs=b.eggs=m;a.life=b.life=Math.round(m/EGW.N*100)}if(F.includes('inc')){const m=Math.round((a.income+b.income)/2);a.income=b.income=m;const g=(a.gold+b.gold)/2;a.gold=b.gold=g}}}
 return JSON.stringify({W:a.alive&&(a.eggs>b.eggs||!b.alive)?1:-1,t:Math.round(S.t),e:[a.eggs,b.eggs],lg,lc,ls})}`);
const t0=Date.now(),O=process.argv[7];let n=0;while(Date.now()-t0<(+process.env.SEC||55)*1000)try{require('fs').appendFileSync(O,w.__g(D,A,B,0)+'\n');n++}catch(e){console.log(String(e.stack).slice(0,300));break}
process.exit(0);