/* 🖥 새떼 주의보 게임 서버 (v31.5, 사용자 12-21 '서버도 만들자')
   - 방마다 게임 코드(js/*.js)를 가짜 브라우저(jsdom)에서 그대로 돌려 '방장' 노릇을 해요. 사람은 모두 손님으로 붙어요.
     → 방 만든 사람이 앱을 내려도 게임이 멈추지 않아요.
   - 빠른 대전: 빈 공개 방에 자동으로 들어가고, 30초 뒤(또는 4명이 차면) 시작해요.
   - 랭킹: 판이 끝나면 사람 자리의 등수로 점수를 더해 data/rank.json에 저장해요(개인정보 없음: 닉네임 + 기기 무작위 번호).
   실행: cd server && npm install && npm start  (PORT 환경변수, 기본 8080)
   주소: ws(s)://주소/ws?new=1 | ?new=1&duo=1(2인 방) | ?room=CODE | ?quick=1 , GET /rank , GET /health */
const http=require('http'),fs=require('fs'),path=require('path');
const {WebSocketServer}=require('ws');
const {JSDOM,VirtualConsole}=require('jsdom');

const ROOT=path.resolve(__dirname,'..');
const PORT=+process.env.PORT||8080;
const DATA=process.env.DATA_DIR||path.join(__dirname,'data');
const MAX_ROOMS=+process.env.MAX_ROOMS||5;/* 무료 서버(메모리 512MB) 기준 */
const QUICK_WAIT=+process.env.QUICK_WAIT||30;
const TICK=.05;/* 게임 20번/초 */
const CODE_CH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const log=(...a)=>console.log(new Date().toISOString().slice(11,19),...a);

/* ---------- 게임 코드 준비 ---------- */
const SCRIPTS=['js/pfx_sheets.js','js/game.js','js/stgicon.js','js/stage.js','js/stgbirds.js','js/stgbadge.js','js/mastery_data.js','js/mastery.js','js/mastery2.js','js/heartcard.js','js/modes.js','js/tension.js','js/bigwarn.js','js/revstg.js','js/birdfix.js','js/duo.js','js/duoegg.js','js/quad.js','js/flock8.js','js/new24.js','js/early.js','js/duoms.js','js/eggwar.js','js/eggland.js','js/eggfight.js','js/eggline.js','js/eggidea.js','js/eggtune.js','js/eggnest.js','js/egglane.js','js/egteam.js','js/egbig.js','js/egflock.js','js/eghide.js','js/twprice.js','js/nesttree.js','js/evotree.js','js/evotrait.js','js/evotree2.js','js/deck.js','js/net.js'];
const HTML=fs.readFileSync(path.join(ROOT,'index.html'),'utf8').replace(/<script[^>]*src="[^"]*"[^>]*><\/script>/g,'');
const SRC=SCRIPTS.map(f=>fs.readFileSync(path.join(ROOT,f),'utf8'));
const STUB="const __mk=()=>new Proxy(function(){},{get:(t,p)=>p===Symbol.toPrimitive?(()=>0):__mk(),apply:()=>__mk(),construct:()=>__mk(),set:()=>true});window.THREE=__mk();window.__mk=__mk;"+
 "window.ResizeObserver=class{observe(){}disconnect(){}};window.IntersectionObserver=class{observe(){}disconnect(){}};window.matchMedia=()=>({matches:false,addListener(){},addEventListener(){}});"+
 "HTMLCanvasElement.prototype.getContext=()=>__mk();window.requestAnimationFrame=()=>0;window.cancelAnimationFrame=()=>{};window.AudioContext=undefined;window.webkitAudioContext=undefined;";
function makeGame(){
 const vc=new VirtualConsole();const errs=[];vc.on('jsdomError',e=>errs.push(String(e.message||e).slice(0,200)));
 const dom=new JSDOM(HTML,{runScripts:'dangerously',url:'http://localhost/index.html?srvhost=1',virtualConsole:vc});
 const w=dom.window,add=c=>{const e=w.document.createElement('script');e.textContent=c;w.document.body.appendChild(e)};
 add(STUB);SRC.forEach(add);add("R=window.R||__mk();Sc=window.Sc||__mk();Cam=window.Cam||__mk();window.__G={NET,get S(){return S},get over(){return over}};");
 if(errs.length)log('game load warnings',errs.slice(0,3));
 return{dom,w,errs};
}

/* ---------- 랭킹 ---------- */
fs.mkdirSync(DATA,{recursive:true});
const RANKF=path.join(DATA,'rank.json');
let RANK={};try{RANK=JSON.parse(fs.readFileSync(RANKF,'utf8'))}catch(e){}
/* 무료 서버는 잠들었다 깨면 파일이 지워져요 → UPSTASH_REDIS_REST_URL·UPSTASH_REDIS_REST_TOKEN(무료 Upstash Redis)을 서버 설정에 넣으면 거기에 랭킹을 저장해요 */
const UP=process.env.UPSTASH_REDIS_REST_URL,UPT=process.env.UPSTASH_REDIS_REST_TOKEN,UPK='jjak_rank_v1';
const upCall=cmd=>fetch(UP,{method:'POST',headers:{Authorization:'Bearer '+UPT,'Content-Type':'application/json'},body:JSON.stringify(cmd)}).then(r=>r.json());
if(UP&&UPT)upCall(['GET',UPK]).then(r=>{if(r&&r.result){const o=JSON.parse(r.result);for(const k in o)if(!RANK[k]||(o[k].g||0)>(RANK[k].g||0))RANK[k]=o[k];log('rank loaded from redis',Object.keys(RANK).length)}}).catch(e=>log('redis load fail',e.message));
const PTS=[30,12,4,0];/* 4명 중 등수별 점수(깎지 않음) */
let rankDirty=false;
function addResult(list,diff){{const seen=new Set();list=list.filter(r=>r.dev&&!seen.has(r.dev)&&seen.add(r.dev))}if(list.length<2){log('result skipped (1 human)');return}/* 혼자+AI 판은 점수 없음(회의 12-22) */for(const r of list){if(!r.dev)continue;const o=RANK[r.dev]||(RANK[r.dev]={n:r.n,g:0,w:0,pt:0});o.n=String(r.n||'손님').slice(0,10);o.g++;if(r.pl===1)o.w++;o.pt+=r.on===false?0:(PTS[r.pl-1]||0);/* 중간에 나가면 0점 */o.t=Date.now()}rankDirty=true;log('result',diff,JSON.stringify(list))}
setInterval(()=>{if(!rankDirty)return;rankDirty=false;const js=JSON.stringify(RANK);try{fs.writeFileSync(RANKF+'.tmp',js);fs.renameSync(RANKF+'.tmp',RANKF)}catch(e){log('rank save fail',e.message)}if(UP&&UPT)upCall(['SET',UPK,js]).catch(e=>log('redis save fail',e.message))},10000);
const rankTop=()=>Object.entries(RANK).map(([d,o])=>({n:o.n,pt:o.pt,g:o.g,w:o.w,me:d.slice(0,4)})).sort((a,b)=>b.pt-a.pt||b.w-a.w).slice(0,50);

/* ---------- 방 ---------- */
const rooms=new Map();let cidN=0;
/* 서버 게임 버전 지문(net.js uvSig와 같은 계산) */
const UVS=(()=>{const g=makeGame(),v=g.w.eval("(function(){let h=0;const t=U.map(u=>u.id).join(',');for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return (h>>>0).toString(36)+'.'+U.length})()");try{g.w.close()}catch(e){}return v})();
function newCode(){for(;;){const c=Array.from({length:5},()=>CODE_CH[Math.floor(Math.random()*CODE_CH.length)]).join('');if(!rooms.has(c))return c}}
function createRoom(quick,duo){/* duo: 2인 방(?new=1&duo=1), 자리 2개·AI 없음·랭킹 점수 없음 */
 if(rooms.size>=MAX_ROOMS)return null;
 const code=newCode(),g=makeGame(),conns=new Map();
 const tr={send:(cid,d)=>{const ws=conns.get(cid);if(ws&&ws.readyState===1)try{ws.send(JSON.stringify(d))}catch(e){}},close:()=>{}};
 const room={code,quick,g,conns,made:Date.now(),empty:0,started:false,ended:0,qs:quick?QUICK_WAIT:0};
 room.h=g.w.__G.NET.srvHost(code,tr,{quick,qs:room.qs,diff:'M',duo,onOver:(list,diff,duo)=>{room.ended=Date.now();if(!duo)addResult(list,diff)}});
 /* 게임 시계: 판이 시작되면 TICK마다 진행(늦어지면 따라잡되 한 번에 최대 0.5초) */
 let last=Date.now(),acc=0;
 room.iv=setInterval(()=>{const now=Date.now();acc+=Math.min(.5,(now-last)/1000);last=now;
  try{
   if(!room.started&&room.quick&&room.h.humans()>0){room.qs-=Math.min(acc,1);room.h.setQs(room.qs);if(Math.floor(room.qs)!==room.qsL){room.qsL=Math.floor(room.qs);if(room.qsL%5===0)room.h.lobby()}if(room.qs<=0||room.h.humans()>=room.h.cap())startRoom(room)}
   if(room.started&&!room.g.w.__G.over){while(acc>=TICK){room.g.w.__G.NET.srvTick(TICK);acc-=TICK}}else acc=0;
  }catch(e){log('tick error',code,e.stack&&e.stack.split('\n').slice(0,3).join(' | '))}
 },TICK*1000);
 rooms.set(code,room);log('room +',code,quick?'quick':'',`rooms=${rooms.size}`);return room}
function startRoom(room){if(room.started)return;try{room.h.start()}catch(e){log('start error',room.code,e.message)}room.started=!!room.g.w.__G.S;room.startT=Date.now()}
/* hStart를 방장이 눌러도 started 표시가 되게 */
function syncStarted(room){if(!room.started&&room.g.w.__G.S&&room.g.w.__G.S.net==='host'){room.started=true;room.startT=Date.now()}}
function closeRoom(room,why){clearInterval(room.iv);for(const ws of room.conns.values())try{ws.close()}catch(e){}try{room.g.w.close()}catch(e){}rooms.delete(room.code);log('room -',room.code,why,`rooms=${rooms.size}`)}
/* 청소: 빈 대기방 60초, 게임 중 사람 0명 2분, 끝난 방 30초, 한 판 최대 40분 */
setInterval(()=>{const now=Date.now();for(const r of rooms.values()){syncStarted(r);if(r.ended&&r.g.w.__G.S&&!r.g.w.__G.over){r.ended=0;r.startT=now}/* 2인 방 '한 판 더' */
 if(r.conns.size===0){r.empty=r.empty||now}else r.empty=0;
 if(r.ended&&now-r.ended>30000)closeRoom(r,'ended');
 else if(!r.started&&r.empty&&now-r.empty>60000)closeRoom(r,'empty lobby');
 else if(r.started&&r.empty&&now-r.empty>120000)closeRoom(r,'all left');
 else if(r.started&&now-r.startT>40*60000)closeRoom(r,'too long')}},5000);

/* ---------- HTTP + WebSocket ---------- */
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://x');const H={'Access-Control-Allow-Origin':'*','Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'};
 if(u.pathname==='/rank'){res.writeHead(200,H);return res.end(JSON.stringify(rankTop()))}
 if(u.pathname==='/health'||u.pathname==='/'){res.writeHead(200,H);return res.end(JSON.stringify({ok:1,rooms:rooms.size,max:MAX_ROOMS,mem:Math.round(process.memoryUsage().rss/1e6)}))}
 res.writeHead(404,H);res.end('{}')});
const wss=new WebSocketServer({server,path:'/ws',maxPayload:16*1024});
wss.on('connection',(ws,req)=>{
 const q=new URL(req.url,'http://x').searchParams;let room=null,cid=null;ws.isAlive=true;
 const fail=m=>{try{ws.send(JSON.stringify({t:'full',m}));ws.close()}catch(e){}};
 /* 방 참가는 바로, 새 방·빠른 대전은 올바른 인사(hello, 같은 버전)를 받은 뒤에 방을 만듦(빈 접속으로 방 차지 막기, 회의 12-22) */
 const attach=()=>{cid='c'+(++cidN);room.conns.set(cid,ws);ws.send(JSON.stringify({t:'room',code:room.code}))};
 if(q.get('room')){room=rooms.get(String(q.get('room')).toUpperCase());if(!room)return fail('그런 방이 없어요. 코드를 확인해 주세요');attach()}
 const hello=setTimeout(()=>{if(!room)fail('연결 시간이 지났어요. 다시 해 보세요')},15000);
 let n=0,t0=Date.now();
 ws.on('message',buf=>{if(++n>60){if(Date.now()-t0<1000)return;n=0;t0=Date.now()}/* 1초 60개 넘으면 버림 */
  let d;try{d=JSON.parse(buf)}catch(e){return}if(!d||typeof d!=='object')return;
  if(!room){if(d.t!=='hello')return;if(d.uv!==UVS)return fail('게임 버전이 서버와 달라요. 앱을 껐다 켜거나 새로고침한 뒤 다시 해 주세요');
   try{room=q.get('quick')?([...rooms.values()].find(r=>r.quick&&!r.started&&r.h.humans()<r.h.cap())||createRoom(true)):createRoom(false,q.get('duo')==='1')}catch(e){log('room error',e.stack);return fail('서버 오류예요. 잠시 뒤 다시 해 보세요')}
   if(!room)return fail('서버가 꽉 찼어요. 잠시 뒤 다시 해 보세요');attach()}
  try{room.h.msg(cid,d)}catch(e){log('msg error',room.code,e.message)}syncStarted(room)});
 ws.on('pong',()=>{ws.isAlive=true});
 ws.on('close',()=>{clearTimeout(hello);if(!room||!cid)return;room.conns.delete(cid);try{room.h.leave(cid)}catch(e){}});
});
/* 연결 살아 있는지 25초마다 확인(무료 서버 프록시가 조용한 연결을 끊지 않게) */
setInterval(()=>{for(const ws of wss.clients){if(!ws.isAlive){ws.terminate();continue}ws.isAlive=false;try{ws.ping()}catch(e){}}},25000);
if(require.main===module)server.listen(PORT,()=>log('jjak server on',PORT,'data',DATA));
module.exports={makeGame,addResult,rankTop};
process.on('SIGTERM',()=>{try{fs.writeFileSync(RANKF,JSON.stringify(RANK))}catch(e){}process.exit(0)});
