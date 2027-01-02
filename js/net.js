// 🌐 8인 온라인 대전 (베타)
// 방식: 방장(호스트) 기기 하나가 게임 전체를 계산하고, 손님은 명령만 보내고 화면 상태를 받아 그려요.
// 연결: PeerJS(무료 공개 중개 서버로 서로 찾은 뒤 기기끼리 직접 연결). 서버 비용·가입 없음.
// 테스트: 주소에 ?net=local 을 붙이면 같은 브라우저의 탭끼리 BroadcastChannel로 연결돼요.
// 자리 번호: 손님 화면에선 항상 자기가 0번이 되도록 돌려서(회전) 기존 1인용 화면 코드를 그대로 써요.
const NET=(()=>{
 const CODE_CH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',HZ=.1;
 const st={dev:{},srvH:0,srv:0,lead:-1,quick:false,qs:0,role:null,code:'',tr:null,slots:[],me:-1,started:false,gview:{},cid2slot:{},slot2cid:{},acc:0,ended:false,lost:false,lastView:0,nameT:0,tok:{},myTok:'',lastG:{},bytes:0,retry:0,glane:{},lc:{},lastLane:-2,duo:0,wd:0,re:{},sl:0,hr:{},pg:0};
 /* ⚔ 2인 대전(js/duo.js): 자리는 0번과 4번 둘뿐. 8칸을 4칸 돌리면 서로 상대가 항상 4번이라 두 사람 화면이 똑같음 */
 const DON=()=>typeof DUO!=='undefined'&&DUO.on,D4=4,QON=()=>typeof QUAD!=='undefined'&&QUAD.on,CAP=()=>st.duo?2:QON()?4:8,seatOK=j=>st.duo?j===0||j===D4:!QON()||!(j&1),inDuo=()=>!!(st.duo&&S&&S.duo),duoMiss=()=>[0,D4].filter(i=>(st.srvH||i)&&!st.slot2cid[i]);
 const ICE={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.cloudflare.com:3478']},{urls:['turn:eu-0.turn.peerjs.com:3478','turn:us-0.turn.peerjs.com:3478'],username:'peerjs',credential:'peerjsp'}]};// 직접 연결이 안 되면 PeerJS 무료 중계(TURN)로
 const UIX={};U.forEach((u,i)=>UIX[u.id]=i);const TIX={};T.forEach((t,i)=>TIX[t.id]=i);
 const myHello=()=>{let ic='🐥',n='짹짹이',hero=null;try{ic=hInfo(SV.hero.id).ic;n=SV.hero.name||n;const h=SV.hero;hero={id:h.id}}catch(e){}return{nick:String(n).slice(0,10),ic,hero,uv:uvSig(),dev:devId(),dv:DON()?1:0,qv:QON()?1:0}};
 /* 🔖 v30.9c 새 목록 지문: 방장·손님 버전이 다르면 새 번호(U[bi])가 어긋나니 들어오기 전에 막음 */
 function uvSig(){let h=0;const t=U.map(u=>u.id).join(',');for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return (h>>>0).toString(36)+'.'+U.length}
 const rot=(i,k)=>((i-k)%8+8)%8;// 방장 번호 i → 손님 k 화면의 번호

 // ---------- 연결(트랜스포트) ----------
 function loadPeer(cb,err){if(window.Peer)return cb();const src=['https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js','https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js'];let i=0;
  const tryOne=()=>{if(i>=src.length)return err('연결 도구를 불러오지 못했어요. 인터넷을 확인해 주세요');const s=document.createElement('script');s.src=src[i++];s.onload=()=>window.Peer?cb():tryOne();s.onerror=tryOne;document.head.appendChild(s)};tryOne()}
 const local=/[?&]net=local/.test(location.search);
 /* 🖥 v31.5 게임 서버(사용자 12-21 '서버도 만들자'): SRV가 있으면 서버가 방장 노릇(모두 손님). 방장 폰이 꺼져도 게임이 계속됨.
    주소: ?srv=wss://… (시험) > localStorage jjj_srv > NET_SRV(배포 후 넣기). ?srv=0 이면 예전 PeerJS */
 const NET_SRV='';/* 12-22 회의: 폰 시험 전까지 기본은 꺼 둠. 서버 주소 wss://jjak-server.onrender.com (시험 링크 ?srv=…) */
 let SRV=(()=>{try{const q=new URLSearchParams(location.search).get('srv');if(q==='0'){try{localStorage.removeItem('jjj_srv')}catch(e){}return''}if(q){try{localStorage.setItem('jjj_srv',q)}catch(e){}return q}return localStorage.getItem('jjj_srv')||NET_SRV}catch(e){return NET_SRV}})().replace(/\/$/,'');
 const devId=()=>{try{let d=localStorage.getItem('jjj_dev');if(!d){d=Math.random().toString(36).slice(2,12);localStorage.setItem('jjj_dev',d)}return d}catch(e){return'x'}};
 function wsT(q,h){let ws=null,open=false,closed=false;const o={send:d=>{if(ws&&open)try{ws.send(JSON.stringify(d))}catch(e){}},close:()=>{closed=true;try{ws&&ws.close()}catch(e){}}};
  try{ws=new WebSocket(SRV+'/ws?'+q)}catch(e){setTimeout(()=>h.err('error'),0);return o}
  const to=setTimeout(()=>{if(!open)h.slow&&h.slow()},12000);
  ws.onopen=()=>{open=true;clearTimeout(to);h.ready()};ws.onmessage=e=>{let d;try{d=JSON.parse(e.data)}catch(x){return}if(d.t==='room'){st.code=d.code;const c=$n('ncd');if(c)c.textContent=d.code;return}if(d.t==='ping')return;h.msg(d)};
  ws.onclose=()=>{clearTimeout(to);if(!open&&!closed)return h.err('noserver');if(!closed)h.close()};ws.onerror=()=>{};
  addEventListener('pagehide',()=>{try{ws.close()}catch(e){}});return o}
 function hostT(code,h,pre){pre=pre||'jjak-';
  if(local){const bc=new BroadcastChannel(pre+code);bc.onmessage=e=>{const m=e.data;if(m.to!=='H')return;if(m.k==='open')h.join(m.from);else if(m.k==='close')h.leave(m.from);else h.msg(m.from,m.d)};setTimeout(h.ready,0);
   return{send:(cid,d)=>bc.postMessage({to:cid,from:'H',k:'d',d}),close:()=>{try{bc.postMessage({to:'*',from:'H',k:'close'});bc.close()}catch(e){}}}}
  const conns={};let peer=null;const o={send:(cid,d)=>{const c=conns[cid];if(c&&c.open)try{c.send(d)}catch(e){}},close:()=>{try{peer&&peer.destroy()}catch(e){}}};
  loadPeer(()=>{peer=new Peer(pre+code,{debug:0,config:ICE});peer.on('open',()=>h.ready());peer.on('error',e=>h.err(e&&e.type==='unavailable-id'?'taken':(e&&e.type)||'error'));
   peer.on('connection',c=>{c.on('open',()=>{conns[c.peer]=c;h.join(c.peer)});c.on('data',d=>h.msg(c.peer,d));c.on('close',()=>{delete conns[c.peer];h.leave(c.peer)});c.on('error',()=>{})})},m=>h.err(m));
  return o}
 function guestT(code,h,pre){pre=pre||'jjak-';
  if(local){const id='G'+Math.random().toString(36).slice(2,8),bc=new BroadcastChannel(pre+code);bc.onmessage=e=>{const m=e.data;if(m.to===id)h.msg(m.d);else if(m.to==='*'&&m.k==='close')h.close()};
   addEventListener('pagehide',()=>{try{bc.postMessage({to:'H',from:id,k:'close'})}catch(e){}});
   setTimeout(()=>{bc.postMessage({to:'H',from:id,k:'open'});h.ready()},50);return{send:d=>bc.postMessage({to:'H',from:id,k:'d',d}),close:()=>{try{bc.postMessage({to:'H',from:id,k:'close'});bc.close()}catch(e){}}}}
  let peer=null,c=null;const o={send:d=>{if(c&&c.open)try{c.send(d)}catch(e){}},close:()=>{try{peer&&peer.destroy()}catch(e){}}};
  addEventListener('pagehide',()=>{try{peer&&peer.destroy()}catch(e){}});
  loadPeer(()=>{peer=new Peer({debug:0,config:ICE});peer.on('error',e=>h.err(e&&e.type==='peer-unavailable'?'noroom':(e&&e.type)||'error'));
   peer.on('open',()=>{c=peer.connect(pre+code,{reliable:true,serialization:'json'});const to=setTimeout(()=>{if(!c.open)h.slow&&h.slow()},12000);c.on('open',()=>{clearTimeout(to);h.ready()});c.on('data',d=>h.msg(d));c.on('close',()=>h.close());c.on('error',()=>{})})},m=>h.err(m));
  return o}

 // ---------- 로비 화면 ----------
 const $n=id=>document.getElementById(id);
 function panel(which){$n('netA').style.display=which==='a'?'':'none';$n('netR').style.display=which==='r'?'':'none'}
 function status(m){$n('nst').textContent=m||''}
 /* 🤖 AI 난이도: 방장만 바꿀 수 있고 손님은 보기만 */
 const ctl=()=>st.role==='host'&&!st.srv||(st.srv&&st.me>=0&&st.lead===st.me&&!st.quick);/* 🖥 서버 방에선 먼저 들어온 사람(방장)이 시작·난이도를 정함 */
 function renderDiff(){const b=$n('ndif');if(!b)return;const W=b.closest('.ndifw');if(W)W.style.display=st.duo?'none':'';const host=ctl(),k=st.role==='guest'?(st.diff||'N'):diff;
  b.innerHTML=Object.keys(DIFF).map(x=>`<button data-k="${x}" class="${x===k?'on':''}"${host?'':' disabled'}>${DIFF[x].n.replace(' ','<br>')}</button>`).join('');
  $n('ndd').textContent=(host?'':'방장이 정해요 · ')+DIFF[k].d}
 function renderSlots(){renderDiff();const box=$n('nsl');if(!box)return;box.innerHTML='';for(let i=0;i<8;i++){if(!seatOK(i))continue;const s=st.slots[i],d=document.createElement('div');d.className='nslot'+(s&&s.kind!=='ai'?' on':'')+(i===st.me?' me':'');
   d.innerHTML=`<em class="nav" style="background-position:-${i*44}px 0"></em><b></b><small></small>`;/* 🎨 v21.7 자리 카드: 자리 색 새 얼굴 + 사람/AI 구분 */d.querySelector('b').textContent=s&&s.kind!=='ai'?`${s.ic} ${s.nick}`:st.duo?'친구를 기다려요':`🤖 AI·${DIFF[st.role==='guest'?(st.diff||'N'):diff].n.split(' ').pop()}`;d.querySelector('small').textContent=s&&(s.kind==='host'||(st.srv&&st.lead===i&&!st.quick))?'👑 방장':i===st.me?'나':s&&s.kind!=='ai'?'준비됨':'';box.append(d)}
  const n=st.slots.filter(s=>s&&s.kind!=='ai').length;duoLook();{const w=$n('nwait');if(w)w.textContent=`대기 중 ${n}/${CAP()}`}$n('ngo').style.display=ctl()?'':'none';$n('ngo').textContent=st.duo?(n<2?'친구가 들어오면 시작할 수 있어요':'▶ 1대1 시작'):`▶ 게임 시작 (${n}명 + AI ${CAP()-n})`;$n('ngo').disabled=!!st.duo&&n<2;
  if(st.role==='guest'&&!ctl())status(st.quick?(st.qs>0?`빠른 대전: ${st.qs}초 뒤 시작해요 (사람이 다 차면 바로)`:'빠른 대전: 곧 시작해요'):'방장이 게임을 시작하기를 기다리는 중…');else if(st.srv)status('친구에게 방 코드나 초대 링크를 보내고, 다 모이면 시작을 눌러 주세요 (서버가 게임을 돌려서 앱을 내려도 게임이 계속돼요)')}
 /* ⚔ 방 창의 글자를 8인·2인에 맞춤 */
 function duoLook(){const m=$n('netm');if(!m)return;const on=!!(st.role?st.duo:st.wd);m.classList.toggle('duo',on);const h=m.querySelector('.nhd');if(h){if(!h._t)h._t=h.innerHTML;const t=on?'친구와 1대1':h._t;if(h._d!==on){h._d=on;h.innerHTML=t}}
  const q=m.querySelector('#netA>p.m');if(q){if(!q._t)q._t=q.textContent;q.textContent=on?'방 코드를 친구에게 보내 둘이 붙어요. 방장은 끝날 때까지 화면을 켜 두세요.':q._t}const a=$n('nai');if(a)a.style.display=on?'none':''}
 function open(duo){st.wd=duo===true&&DON()?1:0;if(DON()&&/[?&]vs=2/.test(location.search)&&/[?&]room=/.test(location.search))st.wd=1;ovl('netm',1);panel('a');duoLook();status('');if(SRV)try{fetch(SRV.replace(/^ws/,'http')+'/health').catch(()=>{})}catch(e){}/* 🖥 잠든 무료 서버 미리 깨우기 */const q=new URLSearchParams(location.search).get('room');if(q&&!st.role){$n('ncode').value=q.toUpperCase();}
  const h=myHello();$n('nme').textContent=`${h.ic} ${h.nick}`}
 function close(){leave();ovl('netm',0)}
 function inviteURL(){const u=new URL(location.href);u.searchParams.set('room',st.code);if(st.duo)u.searchParams.set('vs','2');else u.searchParams.delete('vs');return u.toString()}

 // ---------- 방장 ----------
 function srvGo(q,code){st.role='guest';st.srv=1;st.code=code||'';st.ended=false;st.lost=false;panel('r');$n('ncd').textContent=code||'…';status('서버에 연결하는 중… (처음엔 30초쯤 걸릴 수 있어요)');st.slots=Array(8).fill(null);renderSlots();st.myTok='';st.retry=0;st.srvQ=q;st.duo=/duo=1/.test(q)?1:0;renderSlots();gConnect(false)}
 function host(){if(st.role)return;if(SRV)return srvGo(st.wd?'new=1&duo=1':'new=1');st.role='host';st.duo=st.wd?1:0;st.code=Array.from({length:5},()=>CODE_CH[Math.floor(Math.random()*CODE_CH.length)]).join('');
  st.slots=Array(8).fill(null);st.slots[0]=Object.assign({kind:'host'},myHello());st.me=0;st.started=false;st.ended=false;
  panel('r');$n('ncd').textContent=st.code;status('방을 여는 중…');renderSlots();
  st.tr=hostT(st.code,{ready:()=>status('친구에게 방 코드나 초대 링크를 보내 주세요! 📌 방장은 게임 내내 앱을 화면에 켜 두세요(방장 폰이 게임을 유지해요)'),err:e=>{if(e==='taken'){leave();return host()}status('⚠️ 연결 오류: '+e+' (잠시 후 다시 시도해 주세요)')},
   join:cid=>{},leave:cid=>hLeave(cid),msg:(cid,d)=>hMsg(cid,d)})}
 function hBroadcastLobby(){Object.keys(st.cid2slot).forEach(cid=>st.tr.send(cid,{t:'lobby',slots:st.slots,duo:st.duo?1:0,four:QON()?1:0,you:st.cid2slot[cid],tok:st.tok[st.cid2slot[cid]],code:st.code,diff,lead:st.lead,quick:st.quick,qs:Math.ceil(st.qs||0)}));if(!st.srvH)renderSlots()}
 function hMsg(cid,d){if(!d||!d.t)return;
  if(d.t==='hello'&&d.uv!==uvSig()){st.tr.send(cid,{t:'full',m:'게임 버전이 방장과 달라요. 앱을 껐다 켜거나 새로고침한 뒤 다시 들어와 주세요'});return}
  if(d.t==='hello'&&!st.duo&&!!d.qv!==QON()){st.tr.send(cid,{t:'full',m:'게임 버전이 달라요. 앱을 껐다 켜거나 새로고침한 뒤 다시 들어와 주세요'});return}/* 🔷 4인 대전이 없는 예전 버전 */
  if(d.t==='hello'&&st.duo&&!d.dv){st.tr.send(cid,{t:'full',m:'2인 대전이 없는 예전 버전이에요. 앱을 껐다 켜거나 새로고침한 뒤 다시 들어와 주세요'});return}
  if(d.t==='hello'&&d.rejoin&&st.started){const i=d.slot|0,p=S&&S.pl[i];if(st.tok[i]===d.rejoin&&st.slot2cid[i]&&st.slot2cid[i]!==cid){const oc=st.slot2cid[i];delete st.cid2slot[oc];delete st.slot2cid[i];delete st.lastG[oc]}/* 📶 와이파이↔데이터가 바뀌어 옛 연결이 남아 있어도 같은 토큰이면 새 연결로 바꿈 */
   if(i<(st.srvH?0:1)||i>7||(st.duo&&st.ended)||st.tok[i]!==d.rejoin||st.slot2cid[i]||!p){st.tr.send(cid,{t:'full',m:'다시 들어갈 수 없어요 (게임이 끝났거나 자리가 없어요)'});return}
   st.cid2slot[cid]=i;st.slot2cid[i]=cid;delete st.lastG[cid];if(p.alive&&p.ai){p.ai=false;p.cfg=null;p.name=p.name.replace(/ 🤖$/,'')}st.gview[i]=i;
   st.tr.send(cid,{t:'start',k:i,hoff:S.off,names:S.pl.map(q=>q.name),diff,re:1,duo:st.duo?1:0,four:S.four?1:0});if(inDuo())duoBack(duoMiss());toast(`📶 ${st.slots[i].nick} 님이 다시 연결됐어요`);return}
  if(d.t==='hello'){if(st.started){st.tr.send(cid,{t:'full',m:'이미 시작한 방이에요'});return}if(st.cid2slot[cid]!=null)return;if(st.srvH&&d.dev&&Object.keys(st.dev).some(j=>st.dev[j]===String(d.dev).slice(0,16)&&st.slots[j])){st.tr.send(cid,{t:'full',m:'이 기기는 벌써 이 방에 들어와 있어요'});return}/* 한 기기 한 자리 */let i=st.slots.findIndex((s,j)=>(st.srvH?j>=0:j>0)&&seatOK(j)&&!s);if(i<0){st.tr.send(cid,{t:'full',m:`방이 꽉 찼어요 (${CAP()}명)`});return}
   st.slots[i]={kind:'guest',nick:String(d.nick||'손님').slice(0,10),ic:String(d.ic||'🐦').slice(0,4),hero:heroSafe(d.hero)};st.cid2slot[cid]=i;st.slot2cid[i]=cid;st.tok[i]=Math.random().toString(36).slice(2,10);st.dev[i]=String(d.dev||'').slice(0,16);if(st.srvH&&(st.lead<0||!st.slots[st.lead]))st.lead=i;hBroadcastLobby();if(!S)toast(`👋 ${st.slots[i].nick} 님이 들어왔어요`);return}
  if(st.srvH&&!st.started&&(d.t==='go'||d.t==='diff')){const i=st.cid2slot[cid];if(i==null||i!==st.lead||st.quick)return;if(d.t==='go')hStart();else if(DIFF[d.k]&&d.k!=='L'){setDiff(d.k);hBroadcastLobby()}return}
  const pid=st.cid2slot[cid];if(pid==null||!S||S.net!=='host')return;
  if(st.duo){st.hr[pid]=0;if(S.hold&&S.hold.q&&S.hold.i===pid)duoBack(duoMiss());if(d.t==='pg')return}/* ⚔ 손님이 살아 있다는 신호 */
  if(st.duo&&d.t==='bye'){delete st.cid2slot[cid];delete st.slot2cid[pid];delete st.lastG[cid];st.slots[pid]=null;if(st.ended){st.re={};if(st.srvH)Object.keys(st.cid2slot).forEach(c=>st.tr.send(c,{t:'re',w:-1}));else duoRe(-1);return}duoOut(pid,'quit');return}
  if(st.duo&&d.t==='re'){if(st.ended){st.re[pid]=1;reGo()}return}
  if(d.t==='view'){if(d.v>=0&&d.v<8&&S.pl[d.v]&&!S.pl[d.v].off)st.gview[pid]=d.v;return}
  if(d.t==='lane'){st.glane[pid]=d.v>=0&&d.v<8?d.v:null;return}
  if(d.t==='cmd'&&d.c){const c=d.c;try{if(c.a==='send')actSend(pid,String(c.b));else if(c.a==='build')actBuild(pid,c.x|0,c.y|0,String(c.t));else if(c.a==='upg')actUpg(pid,c.x|0,c.y|0);
   else if(c.a==='dem')actDem(pid,c.x|0,c.y|0);else if(c.a==='tech')actTech(pid,String(c.k));else if(c.a==='rr')actReroll(pid);else if(c.a==='skill')actSkill(pid)}catch(e){console.log(e)}}}
 function hLeave(cid){const i=st.cid2slot[cid];if(i==null)return;delete st.cid2slot[cid];delete st.slot2cid[i];delete st.lastG[cid];
  if(st.duo&&st.started){if(st.ended){st.slots[i]=null;st.re={};if(st.srvH)Object.keys(st.cid2slot).forEach(c=>st.tr.send(c,{t:'re',w:-1}));else duoRe(-1)}else if(S)duoDrop(i);return}/* ⚔ 1대1은 AI가 대신하지 않고 잠깐 멈춰서 기다림 */
  if(!st.started){st.slots[i]=null;if(st.srvH&&st.lead===i)st.lead=st.slots.findIndex(s=>s);hBroadcastLobby();return}
  const p=S&&S.pl[i];if(p&&p.alive){const a=AIS[Math.floor(Math.random()*AIS.length)];p.cfg=Object.assign({},a.g);p.ai=true;p.aiT=0;if(!p.tech){p.tech=p.tOff&&p.tOff.length?augPick(p.tOff,[]):TK[Math.floor(Math.random()*5)];rollOff(p)}if(!p.tech2plan&&!p.tech2){p.tech2plan=augPick(p.tOff&&p.tOff.length?p.tOff:TK.filter(k=>k!==p.tech),[])}if(!/ 🤖$/.test(p.name))p.name+=' 🤖';toast(`📴 ${st.slots[i].nick} 님 연결이 끊겨 AI가 대신해요 (다시 들어오면 돌려줘요)`)}}
 /* ⚔ 한 판 더: 두 사람이 모두 누르면 같은 방에서 바로 다시 시작 */
 function reGo(){const need=[0,D4].filter(i=>st.slots[i]);if(need.length<2)return;if(!need.every(i=>st.re[i])){need.forEach(i=>{if(st.re[i])return;const c=st.slot2cid[i];if(c)st.tr.send(c,{t:'re',w:1});else if(!i&&!st.srvH)duoRe(1)});return}
  st.re={};st.started=false;st.ended=false;st.lastG={};st.glane={};st.lc={};st.nameT=0;st.acc=0;over=false;hStart()}
 function again(){if(!st.duo||!st.ended||!st.tr)return false;if(st.role==='guest')st.tr.send({t:'re'});else{if(!st.slots[D4])return false;st.re[0]=1;reGo()}return true}
 function hStart(){if(st.role!=='host'||st.started)return;if(st.duo){if(!st.slots[0]||!st.slots[D4])return;DUO.pend=1}st.hr={};st.started=true;ovl('netm',0);gameMode='normal';start();S.net='host';if(st.duo){S.pl[0].name=st.slots[0].nick;S.pl[D4].name=st.slots[D4].nick}
  if(st.srvH){S.sim=1;const p=S.pl[0],s0=st.slots[0];if(!s0||s0.kind!=='guest'){const a=AIS[Math.floor(Math.random()*AIS.length)];p.cfg=Object.assign({},a.g);p.ai=true;p.aiT=0;if(!p.tech){p.tech=p.tOff&&p.tOff.length?augPick(p.tOff,[]):TK[Math.floor(Math.random()*5)];rollOff(p)}if(!p.tech2plan&&!p.tech2)p.tech2plan=augPick(p.tOff&&p.tOff.length?p.tOff:TK.filter(k=>k!==p.tech),[]);p.name=`${(S.off)%8+1}번 AI`}}
  for(let i=st.srvH?0:1;i<8;i++){const s=st.slots[i];if(!s||s.kind!=='guest')continue;const p=S.pl[i];p.cfg=null;p.ai=false;p.gold=500;p.income=30;p.tech=null;p.tech2=null;p.tech2plan=null;rollOff(p);p.name=st.duo?s.nick:`${seatNo(i)}번 ${s.ic}${s.nick}`;p.hero=s.hero||heroRand();st.gview[i]=i}
  ui();Object.keys(st.cid2slot).forEach(cid=>{const k=st.cid2slot[cid];st.tr.send(cid,{t:'start',k,hoff:S.off,names:S.pl.map(p=>p.name),heroes:S.pl.map((p,i)=>S.pl[(i+k)%8].hero),diff,duo:st.duo?1:0,four:S.four?1:0})})}
 const gridEnc=p=>{const o=[];p.grid.forEach((r,y)=>r.forEach((t,x)=>{if(t)o.push([y*COLS+x,TIX[t.bp.id],t.lv,t.d,Math.round(t.r*100),t.dis>0?1:0,t.inv])}));return o};
 function snap(k){const pl=Array(8);S.pl.forEach(p=>{pl[rot(p.id,k)]=[Math.floor(p.gold),p.income,Math.round(p.life),p.alive?1:0,p.tech||'',p.tech2||'',p.skU?1:0,Math.ceil(p.skCD||0),p.boost>0?1:0,p.reveal>0?1:0,p.dieT?Math.round(p.dieT):0,Math.round(p.dealt||0),p.kills||0,Math.round(p.earn||0),(p.tOff||[]).join(','),p.rrl?1:0]});
  const vb=st.gview[k]??k,v=S.pl[vb],hid=u=>u.bp.stealth&&u.y<BH*u.bp.stealth&&!(v.reveal>0)&&!u.seen;
  const us=v.units.map(u=>[u.id,UIX[u.bp.id],Math.round(u.x*100),Math.round(u.y*100),Math.round(Math.max(0,u.hp)/u.bp.hp*1000),rot(u.owner,k),(u.sh>0?1:0)|(u.fl>0?2:0)|(u.gr>0?4:0)|(u.stun>0?8:0)|(u.slow>0?16:0)|(u.bn>0?32:0)|((u.pois>0||u.ps>0)?64:0)|(u.hit>0?128:0)|(hid(u)?0:256)|(u.amp>0?512:0)|(u.us>0?1024:0)|(u.bur>0?2048:0)].concat(u.col?[u.col]:[]));
  const g={},cid=st.slot2cid[k],L=st.lastG[cid]||(st.lastG[cid]={}),full=st.nameT<=0,addG=(b,p)=>{const e=gridEnc(p),js=JSON.stringify(e);if(full||L[b]!==js){g[rot(b,k)]=e;L[b]=js}};addG(vb,v);if(vb!==k)addG(k,S.pl[k]);
  /* 미니맵: 내 새가 가 있는 판(또는 고른 판)의 타워·새 위치를 0.3초마다 */
  let ln=null;st.lc[k]=(st.lc[k]||0)+1;if(st.lc[k]%3===1){const cnt={};S.pl.forEach(p=>{if(p.alive&&p.id!==k){const n=p.units.filter(u=>u.owner===k).length;if(n)cnt[p.id]=n}});const ids=Object.keys(cnt).map(Number),pk=st.glane[k];
   let lb=pk!=null&&S.pl[pk]&&S.pl[pk].alive&&(cnt[pk]||!ids.length)?pk:null;if(lb==null)lb=ids.length?ids.sort((a,b)=>cnt[b]-cnt[a])[0]:nextAlive(k);
   if(lb!=null){addG(lb,S.pl[lb]);const rc=o2=>{const r={};Object.keys(o2).forEach(i=>r[rot(+i,k)]=o2[i]);return r},E={},K={};for(let i=0;i<8;i++){const q=k*8+i;if(S.escA&&S.escA[q])E[i]=S.escA[q];if(S.klA&&S.klA[q])K[i]=S.klA[q]}
    ln={b:rot(lb,k),c:rc(cnt),e:rc(E),k:rc(K),u:S.pl[lb].units.map(u=>[Math.round(u.x*20),Math.round(u.y*20),u.owner===k?1:0,Math.round(Math.max(0,u.hp)/u.bp.hp*100),u.bp.t==='A'&&!(u.gr>0)?1:0])}}}
  const sk={},P0=S.pl[k];if(P0.stk)for(const id in P0.stk){const b=UB[id];if(b&&P0.stk[id]<stkMax(b))sk[id]=[Math.round(P0.stk[id]*100)/100,Math.round((P0.stkT[id]||0)*10)/10]}/* 🚦 v22.3 손님 화면 재고 표시 */
  const o={t:'s',sk,T:Math.round(S.t*10)/10,c:Math.round(S.cdn*10)/10,i:Math.round(S.inc*10)/10,v:rot(vb,k),pl,g,u:us,eg:S.pl[k].egg||0,vz:visitorsOf(vb).map(j=>rot(j,k))};if(ln)o.ln=ln;if(v.torns&&v.torns.length)o.tn=v.torns.map(q=>[Math.round(q.x*100),Math.round(q.y*100),Math.round(q.r*100)]);/* 🌪 v23 토네이도 위치 */if(st.nameT<=0)o.n=S.pl.map((p,i)=>S.pl[(i+k)%8].name);if(S.hold)o.hd=[Math.ceil(S.hold.t),S.hold.w];if(S.deg&&typeof degNet==='function')o.de=degNet(k);/* 🥚 황금알 */if(S.flk&&typeof flkNet==='function')o.fk=flkNet(k);if(S.duo&&typeof EARLY!=='undefined'){const e=EARLY.net(vb);if(e)o.er=e}return o}
 function htick(dt){if(!st.tr||!st.started)return;if(inDuo()&&!st.ended&&!over)for(const i of[0,D4])if(st.slot2cid[i]){st.hr[i]=(st.hr[i]||0)+dt;if(st.hr[i]>8&&!S.hold){duoDrop(i);S.hold.q=1}}/* ⚔ 손님 앱이 꺼지거나 뒤로 가면 신호가 끊김 → 멈추고 기다림 */st.acc+=dt;const hz=Object.keys(st.cid2slot).length>=4?.15:HZ;/* 손님이 많으면 조금 덜 자주(방장 폰 업로드 줄이기) */if(st.acc<hz)return;st.acc=0;st.nameT-=HZ;Object.keys(st.cid2slot).forEach(cid=>{const k=st.cid2slot[cid];try{const o=snap(k);st.bytes+=JSON.stringify(o).length;st.tr.send(cid,o)}catch(e){}});if(st.nameT<=0)st.nameT=2}
 function hOver(w){if(st.ended||st.role!=='host')return;st.ended=true;if(st.srvH&&st.onOver)try{const ord=S.pl.slice().sort((a,b)=>(b.alive?1e9:(b.dieT||0))-(a.alive?1e9:(a.dieT||0)));st.onOver(st.slots.map((s,i)=>s&&s.kind==='guest'?{dev:st.dev[i],n:s.nick,pl:ord.indexOf(S.pl[i])+1,on:!!st.slot2cid[i]}:null).filter(Boolean),diff,!!st.duo)}catch(e){}Object.keys(st.cid2slot).forEach(cid=>st.tr.send(cid,{t:'end',w:w<0?-1:rot(w,st.cid2slot[cid]),y:S.duoY||''}))}
 /* 🖥 v31.5 서버 방장(서버의 브라우저 흉내 속에서만 불림): tr={send(cid,d),close()} , 서버가 hMsg/hLeave를 부름 */
 function srvHost(code,tr,o){o=o||{};Object.assign(st,{role:'host',srvH:1,code,tr,slots:Array(8).fill(null),me:-1,started:false,ended:false,lead:-1,duo:o.duo?1:0,re:{},hr:{},quick:!!o.quick,qs:o.qs||0,dev:{},onOver:o.onOver||null});if(o.diff&&DIFF[o.diff])setDiff(o.diff);return{cap:CAP,msg:hMsg,leave:hLeave,start:hStart,lobby:hBroadcastLobby,humans:()=>st.slots.filter(s=>s&&s.kind==='guest').length,setQs:v=>{st.qs=v}}}
 function srvTick(dt){if(!S||over)return;if(S.cdn>0){S.cdn-=dt;if(S.cdn<0)S.cdn=0}else step(dt);htick(dt)}
 function tell(pid,m){const cid=st.slot2cid[pid];if(cid&&st.tr)st.tr.send(cid,{t:'msg',m})}

 // ---------- 손님 ----------
 function join(){if(st.role)return;const code=String($n('ncode').value||'').trim().toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length!==5)return status('방 코드 5자리를 입력해 주세요');
  if(SRV)return srvGo('room='+code,code);st.role='guest';st.code=code;st.ended=false;st.lost=false;panel('r');$n('ncd').textContent=code;status('방에 연결하는 중…');st.slots=Array(8).fill(null);renderSlots();
  st.myTok='';st.retry=0;gConnect(false)}
 function gConnect(re){const code=st.code;
  st.tr=(st.srv?(h=>wsT(re||st.code?'room='+st.code:st.srvQ,h)):(h=>guestT(code,h)))({ready:()=>{if(re){st.tr.send(Object.assign({t:'hello',rejoin:st.myTok,slot:st.k},myHello()));return}status('들어가는 중…');st.tr.send(Object.assign({t:'hello'},myHello()))},msg:d=>gMsg(d),
   slow:()=>{if(re)return;if(st.srv)return status('⏳ 서버가 깨어나는 중이에요… 조금만 기다려 주세요');status('⏳ 연결이 오래 걸려요… 방장 화면이 켜져 있는지 확인하고, 안 되면 와이파이↔데이터를 바꿔 다시 들어와 보세요')},
   close:()=>gLost(),
   err:e=>{if(re||(S&&S.net==='guest'&&st.myTok))return gLost();if(st.srv&&e==='noserver'&&/^new=1/.test(st.srvQ||'')){/* 🖥 서버가 꺼져 있으면 예전 방식(방장 폰)으로 */try{st.tr&&st.tr.close()}catch(x){}st.tr=null;st.role=null;st.srv=0;SRV='';toast('서버가 쉬는 중이라 예전 방식(방장 폰)으로 방을 열어요');return host()}status(e==='noserver'?'⚠️ 게임 서버에 연결하지 못했어요. 잠시 뒤 다시 해 보세요':e==='noroom'?'⚠️ 그런 방이 없어요. 코드를 확인해 주세요':'⚠️ 연결 오류: '+e+' (와이파이↔데이터를 바꿔 보세요)');st.role=null;try{st.tr&&st.tr.close()}catch(x){}st.tr=null}})}
 /* 게임 중 끊기면 3초마다 최대 6번 다시 연결해요. 그동안 내 자리는 AI가 잠깐 대신해요 */
 function gLost(){if(!S||S.net!=='guest'){if(!S)status('📴 방이 닫혔어요');return}if(st.ended||st.lost)return;
  try{st.tr&&st.tr.close()}catch(e){}st.tr=null;if(st.retry>=6||!st.myTok){st.ended=true;endLocal('📴','방장과 연결이 끊겼어요');return}
  st.retry++;toast(`📶 연결이 끊겼어요… 다시 연결하는 중 (${st.retry}/6)`);setTimeout(()=>{if(!st.ended&&S&&S.net==='guest')gConnect(true)},3000)}
 function endLocal(ic,h){over=true;$n('eT').textContent=ic;$n('eH').textContent=h;$n('eP').textContent='';$n('ew').innerHTML='';$n('spec').style.display='none';$n('end').style.display='flex'}
 function gMsg(d){if(!d||!d.t)return;
  if(d.t==='lobby'){if(!d.duo&&!!d.four!==QON()){try{st.tr.close()}catch(e){}st.tr=null;st.role=null;return status('⚠️ 게임 버전이 달라요. 새로고침한 뒤 다시 들어와 주세요')}if(d.duo&&!DON()){try{st.tr.close()}catch(e){}st.tr=null;st.role=null;return status('⚠️ 2인 대전 방이에요. 새로고침한 뒤 다시 들어와 주세요')}st.duo=d.duo?1:0;st.slots=d.slots;st.me=d.you;if(d.tok)st.myTok=d.tok;if(d.diff)st.diff=d.diff;st.lead=d.lead??-1;st.quick=!!d.quick;st.qs=d.qs||0;if(d.code){st.code=d.code;$n('ncd').textContent=d.code}renderSlots();return}
  if(d.t==='full'&&st.srv&&/^new=1/.test(st.srvQ||'')&&!S&&/꽉 찼|오류/.test(d.m||'')){try{st.tr.close()}catch(e){}st.tr=null;st.role=null;st.srv=0;SRV='';toast('서버가 바빠서 예전 방식(방장 폰)으로 방을 열어요');return host()}
  if(d.t==='full'){if(S&&S.net==='guest'){st.ended=true;try{st.tr.close()}catch(e){}st.tr=null;endLocal('📴',d.m);return}status('⚠️ '+d.m);try{st.tr.close()}catch(e){}st.tr=null;st.role=null;return}
  if(d.t==='start')return gStart(d);
  if(!S||S.net!=='guest')return;
  if(d.t==='s')return gApply(d);
  if(d.t==='msg')return toast(d.m);
  if(d.t==='re'&&st.duo)return duoRe(d.w);
  if(d.t==='bye'&&S.duo){if(st.ended)return duoRe(-1);return gDuoEnd(0,'quit')}
  if(d.t==='end'&&S.duo)return gDuoEnd(d.w,d.y);
  if(d.t==='end'){st.ended=true;const w=d.w;if(w===0)return finish(true);if(w>=0&&(S.spec||st.lost))return specEnd(S.pl[w]);if(w>=0){endLocal('👀',`${S.pl[w].name} 우승!`)}else endLocal('🏁','게임 종료')}}
 /* ⚔ 손님 화면의 1대1 끝: 마지막 스냅샷보다 먼저 와도 승패가 맞게 */
 function gDuoEnd(w,y){if(st.ended)return;st.ended=true;if(over)return;S.hold=null;S.duoY=y||'';[0,D4].forEach(i=>{const p=S.pl[i];p.alive=w===i;if(!p.alive){if(!p.dieT)p.dieT=S.t;if(!y)p.life=0}});finish(w===0)}
 function gStart(d){if(!d.re){st.ended=false;st.lost=false;st.retry=0}st.sl=0;st.k=d.k;if(d.re&&S&&S.net==='guest'){st.retry=0;S.pl.forEach(p=>{p.units=[]});toast('📶 다시 연결됐어요!');return}try{heroReset()}catch(e){}try{if(NEST||COLS!==7||ROWS!==16){NEST=null;setBoard(7,16);if(ART.nestMode)ART.nestMode(false);if(typeof nestClear==='function')nestClear()}}catch(e){}/* 🪺 v30.7 둥지 판을 한 뒤 손님으로 들어와도 7×16 */diff=d.diff||'M';gameMode='normal';applyModeBal('normal');EGG.n=0;ovl('netm',0);
  S={t:0,inc:0,kills:0,dealt:0,off:(d.hoff+d.k)%8,sim:false,four:d.four?1:0,cdn:5,lm:1,pl:[],net:'guest'};techPend=null;
  for(let i=0;i<8;i++)S.pl.push({id:i,name:d.names[(i+d.k)%8],hero:d.heroes?heroSafe(d.heroes[i]):heroRand(),tech:null,tech2:null,skU:0,skCD:0,boost:0,reveal:0,color:PC[i],gold:500,income:30,ai:i>0,life:100,alive:true,grid:Array.from({length:ROWS},()=>Array(COLS).fill(null)),units:[],cfg:null,dealt:0});if(S.four)QUAD.init();
  sel=null;insp=null;view=0;st.lastView=0;paused=false;over=false;spd=1;document.querySelector('footer').style.opacity='';$n('pz').textContent='⏸';$n('sp').textContent='1x';$n('end').style.display='none';
  $n('title').style.display='none';$n('game').style.display='flex';if(!R)init3();resize();ui();lanePick=null;try{laneFit()}catch(e){}try{$n('t1').onclick&&$n('t1').onclick()}catch(e){}S.cdl=6;if(d.duo)duoInit();else if(typeof duoOff==='function')duoOff();cdnUI();sfx('start');toast(d.duo?'1대1 시작! 카운트다운 동안 속성을 골라요':'🌐 온라인 대전 시작! 카운트다운 동안 속성을 골라요')}
 function gGrid(p,arr){const seen=new Set();arr.forEach(([ci,ti,lv,dd,r,dis,inv])=>{const x=ci%COLS,y=(ci/COLS)|0,b=T[ti];seen.add(ci);let t=p.grid[y][x];if(!t||t.bp!==b){t=mkR(b,p);p.grid[y][x]=t}t.lv=lv;t.d=dd;t.r=r/100;t.dis=dis?1:0;t.inv=inv});
  p.grid.forEach((row,y)=>row.forEach((t,x)=>{if(t&&!seen.has(y*COLS+x))row[x]=null}))}
 function gApply(d){st.sl=0;if(d.de&&S.duo&&typeof degGot==='function')degGot(d.de);if(d.fk&&typeof flkGot==='function')flkGot(d.fk);if(S.duo)S.hold=d.hd?{t:d.hd[0],w:d.hd[1]}:null;S.vz=d.vz||[];S.t=d.T;if(d.sk){const P=S.pl[0],K={},Tm={};for(const id in d.sk){K[id]=d.sk[id][0];Tm[id]=d.sk[id][1]}P.stk=K;P.stkT=Tm}S.cdn=d.c;S.inc=d.i;if(d.eg!=null&&d.eg!==EGG.n){const m=EGGM.find(m=>m.n===d.eg);EGG.n=d.eg;if(m&&d.eg>0){sfx('unlock',{k:m.k});toast(`${m.ic} 해금! ${m.t} — ${m.d}`)}}if(d.n)d.n.forEach((n,i)=>S.pl[i].name=n);
  d.pl.forEach((a,i)=>{const p=S.pl[i];[p.gold,p.income,p.life]=a;p.alive=!!a[3];p.tech=a[4]||null;p.tech2=a[5]||null;p.skU=a[6];p.skCD=a[7];p.boost=a[8]?1:0;p.reveal=a[9]?1:0;if(a[10])p.dieT=a[10];p.dealt=a[11]||0;p.kills=a[12]||0;p.earn=a[13]||0;p.tOff=a[14]?a[14].split(','):null;p.rrl=a[15]?1:0});if(S.augRe&&S.pl[0].tOff&&S.pl[0].tOff.join()!==S.augRe){S.augRe=0;try{augOpen()}catch(e){}}if(!S.augS&&S.pl[0].tOff&&!S.pl[0].tech){S.augS=1;try{augOpen()}catch(e){}}
  Object.keys(d.g).forEach(i=>gGrid(S.pl[+i],d.g[i]));
  const v=d.v,p=S.pl[v],old=new Map(p.units.map(u=>[u.id,u])),nu=[];
  d.u.forEach(([id,bi,x,y,hp,ow,f,col])=>{const b=U[bi];let u=old.get(id);if(!u){u={id,bp:b,x:x/100,y:y/100,owner:ow,col:col||0};}else old.delete(id);
   u.bp=b;u.tx=x/100;u.ty=y/100;u.hp=hp/1000*b.hp;u.owner=ow;u.sh=f&1?1:0;u.fl=f&2?1:0;u.gr=f&4?1:0;u.stun=f&8?1:0;u.slow=f&16?1:0;u.bn=f&32?1:0;u.pois=f&64?1:0;u.ps=0;u.hit=f&128?.05:0;u.seen=!!(f&256);u.amp=f&512?1:0;u.us=f&1024?1:0;u.bur=f&2048?1:0;u.col=col||0;nu.push(u)});
  if(v===view)old.forEach(u=>{if(u.hp/u.bp.hp<.3&&u.ty<EY-.6){artFx('die',{u,col:u.bp.col,air:u.bp.t==='A'});sfx('die',{unit:u.bp.id})}});
  const lb0=S.laneNet?S.laneNet.b:-1;S.pl.forEach((q,i)=>{if(i!==v&&i!==lb0)q.units=[]});p.units=nu;if(S.duo&&typeof EARLY!=='undefined')EARLY.got(d.er||[],p);p.gtn=(d.tn||[]).map(a=>({x:a[0]/100,y:a[1]/100,r:a[2]/100}));
  if(d.ln){S.laneNet=d.ln;S.esc=d.ln.e;S.kl=d.ln.k;const lb=d.ln.b;if(lb!==v){S.pl.forEach((q,i)=>{if(i!==v&&i!==lb)q.units=[]});S.pl[lb].units=d.ln.u.map(a=>({x:a[0]/20,y:a[1]/20,owner:a[2]?0:9,hp:a[3],bp:{hp:100,t:a[4]?'A':'G'},gr:0}))}}
  if(!S.pl[0].alive&&!st.lost&&!st.ended){st.lost=true;finish(false)}}
 function gtick(dt){if(!S)return;if(S.duo&&!st.ended&&!over){/* ⚔ 방장 앱이 뒤로 가면 스냅샷이 끊김: 기다림 표시, 40초 넘으면 기권승 */st.sl+=dt;st.pg+=dt;if(st.pg>2){st.pg=0;try{st.tr&&st.tr.send({t:'pg'})}catch(e){}}if(st.sl>3&&st.tr)S.hold={t:Math.max(0,DUO.idle-st.sl),w:'idle'};if(st.sl>DUO.idle&&st.tr){try{st.tr.send({t:'bye'})}catch(e){}return gDuoEnd(0,'left')}}if(view!==st.lastView){st.lastView=view;st.tr&&st.tr.send({t:'view',v:(view+st.k)%8})}
  if(lanePick!==st.lastLane){st.lastLane=lanePick;st.tr&&st.tr.send({t:'lane',v:lanePick==null?-1:(lanePick+st.k)%8})}
  const p=S.pl[view],k=Math.min(1,dt*10);p.units.forEach(u=>{if(u.tx==null)return;u.x+=(u.tx-u.x)*k;u.y+=(u.ty-u.y)*k});
  if(p.gtn)p.gtn.forEach(o=>{o.y-=1.6*dt;o.fx=(o.fx||0)-dt;if(o.fx<=0){o.fx=.06;artFx('torn',{x:o.x,y:BH-o.y,r:o.r})}});
  // 손님 화면용 연출: 사거리 안의 새를 향해 타워가 쏘는 모습(실제 피해 계산은 방장이 해요)
  p.grid.forEach((row,y)=>row.forEach((t,x)=>{if(!t||!t.d||t.bp.pylon||t.bp.snack||t.dis>0)return;t.gc=(t.gc||Math.random()*t.bp.cd)-dt;if(t.gc>0)return;const cx=cellX(x,y),cy=cellY(y);let tg=null,my=-1;
   if(t.bp.glob){const C=p.units.filter(u=>u.seen);if(!C.length){t.gc=.2;return}t.gc=t.bp.cd;const g=C[Math.floor(Math.random()*C.length)];artFx('bolt',{x:g.x,y:BH-g.y,z:g.bp.t==='A'&&!(g.gr>0)?1.4:.3});sfx('shoot',{tower:t.bp.id});return}
   for(const u of p.units){const ty=u.gr>0?'G':u.fl>0?'A':u.bp.t;if((t.bp.t&&t.bp.t!==ty)||!u.seen)continue;if(Math.hypot(u.x-cx,u.y-cy)<=t.r&&u.y>my){my=u.y;tg=u}}
   if(!tg){t.gc=.2;return}t.gc=t.bp.cd;const b=t.bp,lv=t.lv||1;
   if(b.flame){artFx('flame',{x:cx,y:BH-cy,a:Math.atan2(tg.y-cy,tg.x-cx),ang:b.flame+(lv>=2?.25:0),r:t.r,ice:!!b.chill,lv});sfx('shoot',{tower:b.id});return}
   if(b.arc){artFx('tesla',{x:cx,y:BH-cy,pts:p.units.filter(u=>u.seen&&Math.hypot(u.x-cx,u.y-cy)<=t.r).slice(0,b.arc+lv-1).map(u=>[u.x,BH-u.y,u.bp.t==='A'&&!(u.gr>0)?1.4:.4]),lv});sfx('shoot',{tower:b.id});return}
   if(b.torn)return;if(b.cnf)artFx('stink',{x:tg.x,y:BH-tg.y,r:b.splash});
   beam(cx,BH-cy,tg,t.bp.col);sfx('shoot',{tower:t.bp.id});artFx('shoot',{tower:t.bp.id,x:cx,y:BH-cy,tx:tg.x,ty:BH-tg.y,air:tg.bp.t==='A',col:t.bp.col,b:t.bp})}))}
 function cmd(c){if(st.tr)st.tr.send({t:'cmd',c})}

 /* 🏆 v31.5 랭킹(서버에 저장된 8인 대전 점수) */
 function rankUI(){const b=$n('nrankb');if(!b)return;b.style.display='';b.textContent='불러오는 중…';const me=devId();
  fetch(SRV.replace(/^ws/,'http')+'/rank').then(r=>r.json()).then(L=>{b.innerHTML='';if(!L.length){b.textContent='아직 기록이 없어요. 첫 1등이 되어 보세요! (시험 기간 랭킹: 사람 2명 이상인 판만, 초기화될 수 있어요)';return}{const h=document.createElement('div');h.className='m';h.textContent='시험 기간 랭킹 · 사람 2명 이상인 판만 · 중간에 나가면 0점';b.append(h)}
   L.slice(0,30).forEach((r,i)=>{const d=document.createElement('div');d.className='nrk'+(r.me===me.slice(0,4)?' me':'');d.textContent=`${i+1}. ${r.n}  ${r.pt}점 · ${r.g}판 ${r.w}승`;b.append(d)})}).catch(()=>{b.textContent='랭킹을 불러오지 못했어요'})}
 // ---------- 공통 ----------
 function leave(){try{if(st.tr){const tr=st.tr;if(st.duo&&(st.started||S&&S.net)){/* ⚔ 나간다고 먼저 알리고 조금 뒤에 끊음(상대가 바로 이기게) */if(st.role==='guest')tr.send({t:'bye'});else Object.keys(st.cid2slot).forEach(c=>tr.send(c,{t:'bye'}));setTimeout(()=>{try{tr.close()}catch(e){}},500)}else tr.close()}}catch(e){}
  Object.assign(st,{srvH:0,dev:{},srv:0,lead:-1,quick:false,qs:0,role:null,code:'',tr:null,slots:[],me:-1,started:false,gview:{},cid2slot:{},slot2cid:{},acc:0,ended:false,lost:false,tok:{},myTok:'',lastG:{},bytes:0,retry:0,glane:{},lc:{},lastLane:-2,duo:0,re:{},sl:0,hr:{},pg:0});if($n('netm')){panel('a');duoLook()}}
 function bind(){if(!$n('netm'))return;$n('ndif').onclick=e=>{const b=e.target.closest('button');if(!b||!ctl()||st.started)return;if(st.srv){st.tr&&st.tr.send({t:'diff',k:b.dataset.k});return}setDiff(b.dataset.k);hBroadcastLobby()};$n('nmk').onclick=host;$n('njoin').onclick=join;$n('ngo').onclick=()=>{if(st.srv){st.tr&&st.tr.send({t:'go'});return}hStart()};{const q=$n('nquick');if(q)q.onclick=()=>{if(st.role)return;srvGo('quick=1')};const r=$n('nrank');if(r)r.onclick=rankUI;if(!SRV){q&&(q.style.display='none');r&&(r.style.display='none')}}$n('nx').onclick=close;
  $n('ncode').addEventListener('keydown',e=>{if(e.key==='Enter')join()});
  $n('ncopy').onclick=async()=>{const url=inviteURL(),txt=`🚨 새떼 주의보: 짹짹 디펜스 같이 해요! 방 코드: ${st.code}\n${url}`;try{if(navigator.share){await navigator.share({title:'새떼 주의보: 짹짹 디펜스',text:txt,url});return}}catch(e){}
   try{await navigator.clipboard.writeText(txt);toast('📋 초대 링크를 복사했어요')}catch(e){prompt('초대 링크를 복사해 주세요',url)}};
  const nb=$n('netb');if(nb)nb.onclick=e=>{e.stopPropagation();ovl('modem',0);open(DON()&&DUO.win?true:false)};
  if(new URLSearchParams(location.search).get('room'))setTimeout(open,400)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind);else bind();
 /* 원형 지도에 첫 글자를 띄우기 위한 사람 자리 닉네임(내 자리는 YOU라 제외) */
 function nick(i){if(!st.started&&!(S&&S.net==='guest'))return null;const hi=st.role==='guest'?(i+st.k)%8:i,s=st.slots[hi];return i!==0&&s&&s.kind!=='ai'?s.nick:null}
 /* 🏞 광장도 같은 연결 도구를 써요(방 id 앞머리만 jjpz-) */
 const newCode=()=>Array.from({length:5},()=>CODE_CH[Math.floor(Math.random()*CODE_CH.length)]).join('');
 return{again,duoMiss,srvHost,srvTick,get srv(){return!!st.srvH},open,cmd,tell,htick,gtick,nick,over:hOver,leave,pzHost:(c,h)=>hostT(c,h,'jjpz-'),pzGuest:(c,h)=>guestT(c,h,'jjpz-'),newCode,get role(){return st.role},_st:st,_drop:()=>{try{st.tr&&st.tr.close()}catch(e){}gLost()}}})();
