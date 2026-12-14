/* 🐣 v27.2 스테이지 새 새 15종(사용자 12-14 '제미나이와 회의해서 속성 저항·재밌는 능력, 스테이지에 맞는 새'). 회의록 docs/meetings/2026-12-14-제미나이회의_스테이지새.md
   - 모두 hidden:1(8인 대전 상점·AI엔 안 나옴, 스테이지 전용). U 맨 끝에 붙여 온라인 새 번호 유지.
   - rs: 속성 피해 배율 {fire,ice,thunder,wind,dark}(0.5 = 절반만 받음 저항, 1.5 = 1.5배 약점). 직접 맞는 공격은 resM, 화상·독 지속 피해는 sbTick에서 값을 줄임.
   - 새 능력(필드): cln 4초마다 주변 화상·독 씻기 · dive 체력 절반에 한 번 앞으로 급강하 · chute 넉백 뒤 2초 피해 70% 감소 · mw 6초마다 1초 무적(문워크) · shg 4초마다 옆 새에게 보호막.
     나머지는 원래 있던 능력(rage·dash·zap·dodge·stealth·acid·peck·count·imm) 재사용.
   - 디자인: 진짜 새 색(MHC 머리·WINGC 날개·BODYS 몸 비율·SBK 부리) + 웃긴 소품(SBX, 새 좌표 -y 앞·z 위). */
const SBK={};/* 부리 [굵기, 길이, 색] (game.js 부리 표에 없을 때 읽음) */
(function(){
 const N=[/* [id, 이름, 지상/공중, 체력, 속도, 탈출 피해, 저항, 능력 필드, 아이콘, 몸 색, 짧은 능력 설명, 도감 글] */
  ['s_tit','샤워캡 오목눈이','G',300,1.5,1,{dark:.5,ice:1.5},{count:2,cln:1},'🚿',0xc9a07a,'4초마다 물을 뿌려 주변 새의 화상·독을 씻어요','꽃무늬 샤워캡에 분무기 배낭을 멘 작은 붉은머리오목눈이. 무리 지어 다니며 4초마다 "촥촥~" 친구들 몸에 붙은 불과 독을 씻어 줘요. 독은 절반만 받고 얼음엔 약해요.'],
  ['s_cormorant','서핑 가마우지','G',900,1.15,2,{fire:.5,thunder:1.5},{rage:1,imm:['burn']},'🏄',0x22272b,'화상 면역 · 체력이 적으면 서핑보드로 빨라져요','젖은 깃털이라 불이 잘 안 붙는 민물가마우지. 체력이 바닥나면 서핑보드에 올라타 쌩 달아나요. 물기 때문에 번개에 1.5배로 약해요.'],
  ['s_lammergeier','피뢰침 수염수리','G',3600,.8,5,{thunder:.3,wind:.7,ice:1.5},{imm:['stun']},'⚡',0xe07b39,'번개 피해 70% 감소 · 기절 면역 · 얼음에 약해요','머리에 구리 피뢰침을 테이프로 감은 수염수리. 번개를 맞아도 땅으로 흘려보내 거의 안 아파요. 대신 얼음에 1.5배로 약하니 얼려서 잡아요.'],
  ['s_redstart','정전기 바위딱새','A',420,1.9,1,{thunder:.5,dark:1.5},{zap:1},'🌩️',0x3a3b3c,'날갯짓 정전기로 근처 타워를 잠깐 마비시켜요','정전기로 머리가 폭탄 머리가 된 검은머리바위딱새. 주황 꼬리를 파르르 떨면 근처 타워가 찌릿 멈춰요. 독에 약해요.'],
  ['s_sandgrouse','모래목욕 사막꿩','G',800,1.2,2,{fire:.5,wind:.7,ice:1.5},{dodge:.3},'🏜️',0xd2b48c,'모래 연막으로 공격을 30% 피해요','모래 양동이를 헬멧처럼 쓴 사막꿩. 모래 목욕 연막 때문에 공격 셋 중 하나는 빗나가요. 사막 햇볕에 강하고 얼음에 약해요.'],
  ['roadrunner','폭주 로드러너','G',600,1.5,2,{fire:.7,wind:1.5},{dash:{ev:3.5,d:1,m:2}},'🏍️',0xb08b5a,'3.5초마다 1초 동안 2배로 질주해요','헬멧에 특공복을 입은 폭주 길달리기새. 3.5초마다 부릉! 2배 속도로 질주해요. 바람에 약하니 회오리로 밀어내요.'],
  ['s_nightjar','야광봉 쏙독새','A',700,1.7,2,{dark:.5,thunder:1.5},{stealth:.6},'🌙',0x6b5238,'나무껍질 위장으로 숨어 와요(CCTV에 보여요)','나무껍질과 똑같은 무늬의 쏙독새. 야광봉을 흔들며 파티를 다니지만 이상하게 안 보여요(부엉이 CCTV엔 보여요). 번개에 약해요.'],
  ['s_bunting','털모자 흰멧새','G',380,1.4,1,{ice:.2,fire:1.5},{count:3,imm:['slow']},'❄️',0xf8fafc,'얼음 피해 80% 감소 · 감속 면역 · 불에 약해요','방울 털모자에 설피를 신은 흰멧새 무리. 눈밭 출신이라 얼음 공격은 거의 안 통해요. 불에 1.5배 약해요.'],
  ['s_frigate','하트풍선 군함조','A',2400,1.5,4,{wind:.3,dark:1.5},{dive:1,imm:['kb']},'🎈',0x15181c,'넉백 면역 · 체력이 절반이 되면 앞으로 급강하해요','목의 빨간 풍선 주머니를 하트처럼 부풀린 군함조. 바람을 타고 다녀 넉백이 안 통하고, 체력이 절반이 되면 날개를 접고 쑥 급강하해요. 독에 약해요.'],
  ['s_quetzal','낙하산 케찰','A',900,1.6,2,{wind:.2,fire:1.5},{chute:1},'🪂',0x12a05a,'바람 피해 80% 감소 · 밀려나면 낙하산으로 2초 동안 피해 70% 감소','무지개 낙하산을 멘 케찰. 긴 꼬리깃을 휘날리며, 바람에 밀려나면 낙하산을 펴고 둥실 떠서 2초 동안 잘 안 다쳐요. 불에 약해요.'],
  ['s_bop','미러볼 극락조','A',1500,1.5,3,{ice:.6,thunder:.6,dark:1.5},{acid:1},'🪩',0xc0392b,'춤 자랑으로 근처 타워 공격력을 잠깐 떨어뜨려요','파란 맨머리에 돌돌 말린 꼬리를 가진 윌슨극락조. 미러볼을 반짝이며 춤추면 타워가 넋을 놓고 약해져요. 얼음·번개에 강하고 독에 약해요.'],
  ['s_booby','문워크 푸른발얼가니새','G',1100,1.1,2,{thunder:.5,dark:1.5},{mw:1,imm:['stun','kb']},'🕺',0x7a5a3a,'6초마다 1초 문워크(무적) · 기절·넉백 면역','새파란 발로 문워크를 추는 푸른발얼가니새. 6초마다 1초 동안 춤에 빠져 아무 피해도 안 받아요. 독에 약해요.'],
  ['s_hornbill','운석투구 코뿔새','G',3800,.8,5,{fire:.5,dark:.5,ice:1.5},{peck:1,imm:['kb']},'☄️',0x1c1c1c,'투구로 근처 타워를 쳐서 마비 · 넉백 면역','부리 위 커다란 투구에 별 스티커를 붙인 큰코뿔새. 산소통을 메고 우주를 걸어와 투구로 타워를 쾅! 불·독에 강하고 얼음에 약해요.'],
  ['s_hoatzin','숯불 호아친','G',1700,1,3,{fire:.2,dark:.5,ice:1.5},{acid:1,imm:['burn']},'🔥',0x8b5a2b,'화상 면역 · 숯불 냄새로 근처 타워 공격력을 떨어뜨려요','등에 숯불 화로를 멘 호아친(별명 냄새새). 불은 거의 안 통하고 독도 절반. 고기 굽는 냄새에 타워가 정신을 놓아요. 얼음에 약해요.'],
  ['s_oyster','태양사제 물떼새','G',900,1.3,2,{fire:.4,thunder:1.5},{shg:1},'🌞',0x111111,'4초마다 옆 새에게 보호막(⚡번개에 약함)','황금 선글라스를 쓴 검은머리물떼새. 당근 같은 부리로 햇빛을 모아 4초마다 옆 새에게 보호막을 씌워요. 보호막은 번개에 2배로 깨져요.']];
 const add=[];N.forEach(([id,n,t,hp,sp,dm,rs,ab,ic,col,ab1,dx])=>{const u=Object.assign({id,hidden:1,sbx:1,n,c:Math.round(hp*.5),hp,sp,t,dm,inc:0,ic,col,rs,ab:ab1,x:`🗺️ 스테이지 새 · ${ab1}`},ab);try{u.el=document.createElement('div');u.el.style.display='none'}catch(e){}/* 상점 버튼 자리(숨김) */add.push(u);UB[id]=u;try{NM[id]=[n,dx,n]}catch(e){}});
 U.push(...add);
 /* 🎨 진짜 새 색·몸 비율 */
 Object.assign(MHC,{s_tit:0xa0522d,s_cormorant:0x2a2f33,s_lammergeier:0xf1e6c8,s_redstart:0x1f1f1f,s_sandgrouse:0xe0a050,s_nightjar:0x5e4632,s_bunting:0xfafafa,s_frigate:0x1b1f24,s_quetzal:0x0e9150,s_bop:0x1f2937,s_booby:0xc8b89a,s_hornbill:0x1f1f1f,s_hoatzin:0x8b5a2b,s_oyster:0x111111});
 Object.assign(WINGC,{s_tit:0x8b5a3c,s_cormorant:0x2d3a35,s_lammergeier:0x3f4247,s_redstart:0x34363a,s_sandgrouse:0xbf9a6a,s_nightjar:0x4a3828,s_bunting:0x1f2937,s_frigate:0x1d2126,s_quetzal:0x0b7d55,s_bop:0x7f1d1d,s_booby:0x5e4428,s_hornbill:0x1c1c1c,s_hoatzin:0x6b4423,s_oyster:0x111111});
 Object.assign(WCV,{s_lammergeier:0x4b5057,s_nightjar:0x8b7355,s_bunting:0xffffff,s_quetzal:0x22c55e,s_hornbill:0xf5f5f0,s_oyster:0xfafafa});
 Object.assign(BODYS,{s_tit:[1.15,1.1,1.1],s_cormorant:[.9,1.5,.9],s_lammergeier:[1.05,1.4,.98],s_redstart:[.92,1.3,.9],s_sandgrouse:[1.1,1.25,.95],s_nightjar:[1.05,1.3,.88],s_bunting:[1.1,1.15,1.05],s_frigate:[.85,1.6,.82],s_quetzal:[.9,1.3,.92],s_bop:[.95,1.15,.95],s_booby:[.95,1.35,1],s_hornbill:[1.05,1.4,1],s_hoatzin:[1,1.35,1],s_oyster:[.95,1.35,.95]});
 Object.assign(MLEG,{s_booby:[.05,0x1e90ff],s_oyster:[.035,0xf4a3a8],s_bunting:[.03,0x111111],s_hornbill:[.045,0x3f3f46]});
 Object.assign(SBK,{s_tit:[.035,.06,0xe8c39e],s_cormorant:[.035,.2,0x6b7280],s_lammergeier:[.05,.17,0x9ca3af],s_redstart:[.025,.11,0x111111],s_sandgrouse:[.04,.08,0x6b7280],s_nightjar:[.06,.05,0x3b2a1a],s_bunting:[.03,.07,0xf4c06a],s_frigate:[.035,.24,0x9ca3af],s_quetzal:[.035,.07,0xfacc15],s_bop:[.025,.12,0x111111],s_booby:[.045,.2,0x7a8fa0],s_hornbill:[.075,.3,0xfacc15],s_hoatzin:[.045,.1,0x3f3f46],s_oyster:[.035,.34,0xf05a1a]});
})();
/* 🎨 소품 상자: 새 좌표 -y 앞·z 위. H = 머리 {hy,hz,hr}, z0 = 몸 중심 높이 */
const SBX=(()=>{const PI=Math.PI,MC={},GC2={};
 const M=(c,o)=>{const k=c+JSON.stringify(o||{});return MC[k]||(MC[k]=new THREE.MeshLambertMaterial(Object.assign({color:c},o||{})))};
 const G=(k,f)=>GC2[k]||(GC2[k]=f());
 const sp=r=>G('s'+r,()=>new THREE.SphereGeometry(r,14,10)),cy=(a,b,h,n)=>G(`c${a}_${b}_${h}_${n||12}`,()=>new THREE.CylinderGeometry(a,b,h,n||12)),bx=(x,y,z)=>G(`b${x}_${y}_${z}`,()=>new THREE.BoxGeometry(x,y,z)),
  co=(r,h,n)=>G(`k${r}_${h}_${n||8}`,()=>new THREE.ConeGeometry(r,h,n||8)),to=(r,t,a)=>G(`t${r}_${t}_${a||6.3}`,()=>new THREE.TorusGeometry(r,t,8,20,a||PI*2)),hs=r=>G('h'+r,()=>new THREE.SphereGeometry(r,16,8,0,PI*2,0,PI/2));
 const mk=(g,geo,m,x,y,z,r,s)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);if(r)o.rotation.set(r[0],r[1],r[2]);if(s)o.scale.set(s[0],s[1],s[2]);g.add(o);return o};
 const top=(g,H,col,k)=>mk(g,hs(H.hr*(k||1.12)),M(col),0,H.hy,H.hz+H.hr*.25,[PI/2,0,0]);/* 머리 위 반구(모자) */
 const eyesBar=(g,H,col,lens,em)=>{const ek=H.hr/.15;[-1,1].forEach(s=>mk(g,cy(.042*ek,.042*ek,.02,14),M(lens,{emissive:em||0}),s*.08*ek,H.hy-.1*ek-.01,H.hz+.06*ek,[0,0,0],null).rotation.set(PI/2,0,0));mk(g,bx(.2*ek,.015,.02),M(col),0,H.hy-.1*ek-.01,H.hz+.06*ek+.02)};
 return {
  s_tit(g,H,z0){top(g,H,0xec4899,1.1);mk(g,to(H.hr*1.05,.022),M(0xfbcfe8),0,H.hy,H.hz+H.hr*.25);[[.06,-.05],[-.07,.02],[.0,.09],[.08,.07]].forEach(([x,y])=>mk(g,sp(.018),M(0xffffff),x,H.hy+y,H.hz+H.hr*1.05));/* 꽃무늬 샤워캡 */
   mk(g,cy(.075,.075,.2),M(0xfacc15),0,.22,z0+.12,[PI/2,0,0]);mk(g,sp(.075),M(0xfacc15),0,.22,z0+.22);mk(g,cy(.012,.012,.18),M(0x38bdf8),.07,.12,z0+.28,[0,0,-.9]);mk(g,co(.03,.06),M(0x0ea5e9),.13,.04,z0+.3,[PI/2,0,-.9])},/* 분무기 배낭 */
  s_cormorant(g,H,z0){mk(g,bx(.34,1.05,.04),M(0x22d3ee),0,-.05,.03,null,[1,1,1]).scale.set(1,1,1);mk(g,bx(.06,1.0,.045),M(0xfacc15),0,-.05,.035);mk(g,sp(.17),M(0x22d3ee),0,-.55,.03,null,[1,.9,.2]);/* 서핑보드 */
   [-1,1].forEach(s=>mk(g,sp(.035),M(0xfde047),s*.06,H.hy-H.hr*.75,H.hz-.04));/* 노란 턱 */eyesBar(g,{hy:H.hy+.02,hz:H.hz+.07,hr:H.hr},0x111827,0x67e8f9,0x0e7490)},/* 물안경 */
  s_lammergeier(g,H,z0){mk(g,co(.04,.1),M(0x111111),0,H.hy-H.hr-.05,H.hz-.09,[PI,0,0]);/* 검은 수염 */mk(g,to(H.hr*1.02,.025),M(0x111111),0,H.hy-.02,H.hz+.04,[PI/2,0,0],[1,1,.6]);/* 눈가 검은 띠 */
   mk(g,to(H.hr*.98,.03),M(0x9ca3af),0,H.hy,H.hz+H.hr*.55);mk(g,cy(.015,.02,.32),M(0xb87333,{emissive:0x3a1a00}),0,H.hy+.02,H.hz+H.hr+.14,[PI/2,0,0]);mk(g,sp(.035),M(0xd4893d,{emissive:0x4a2000}),0,H.hy+.02,H.hz+H.hr+.31);/* 구리 피뢰침 */
   [[.05,.24,.5],[-.03,.2,-.5],[.04,.16,.5]].forEach(([x,dz,r])=>mk(g,bx(.025,.02,.08),M(0xfde047,{emissive:0xca8a04}),x,H.hy+.02,H.hz+H.hr+dz,[0,r,0]))},/* 찌릿 번개 */
  s_redstart(g,H,z0){[[0,0,.1],[.07,.03,.07],[-.07,.03,.07],[.05,-.04,.06],[-.05,-.04,.06],[0,.07,.06],[0,-.06,.04]].forEach(([x,y,z])=>mk(g,sp(.055),M(0x111111),x,H.hy+y,H.hz+H.hr*.7+z));/* 정전기 폭탄 머리 */
   [[.11,.0,.17],[-.1,.04,.15],[.02,.08,.2]].forEach(([x,y,z])=>mk(g,sp(.018),M(0xfde047,{emissive:0xeab308}),x,H.hy+y,H.hz+z));eyesBar(g,H,0x111827,0xfde047,0x6b5a00);
   [-.35,0,.35].forEach(a=>mk(g,co(.04,.22),M(0xe8620c),Math.sin(a)*.1,.36,z0+.04,[-PI/2+.2,0,a]))},/* 주황 꼬리 */
  s_sandgrouse(g,H,z0){mk(g,bx(.3,.03,.05),M(0x1f1f1f),0,-.3,z0-.02,[0,0,0]);/* 검은 가슴띠 */mk(g,cy(.09,.12,.14),M(0xef4444),0,H.hy,H.hz+H.hr+.04,[PI/2,0,0]);mk(g,to(.11,.01,PI),M(0xfacc15),0,H.hy,H.hz+H.hr+.08,[0,0,0]);/* 모래 양동이 헬멧 */
   mk(g,to(.15,.04),M(0xdc2626),0,H.hy+.06,H.hz-H.hr*.8,[1.2,0,0]);mk(g,bx(.06,.03,.16),M(0xf8fafc),.08,H.hy+.18,H.hz-H.hr-.06,[.3,0,0])},/* 빨간 스카프 */
  s_nightjar(g,H,z0){mk(g,bx(.24,.04,.07),M(0x1e3a8a),0,H.hy-.04,H.hz+H.hr*.75,[-.3,0,0]);mk(g,co(.03,.03,5),M(0xfde047,{emissive:0xb45309}),.05,H.hy-.07,H.hz+H.hr*.8,[PI/2,0,0]);/* 별 안대 */
   [-1,1].forEach(s=>mk(g,cy(.018,.018,.28),M(s>0?0x4ade80:0xf472b6,{emissive:s>0?0x16a34a:0xbe185d}),s*.3,-.12,z0+.1,[0,0,s*.5]));/* 야광봉 */[-1,1].forEach(s=>mk(g,co(.012,.08),M(0x2e1c0c),s*.07,H.hy-H.hr*.9,H.hz-.05,[0,0,s*1.2]))},/* 입수염 */
  s_bunting(g,H,z0){top(g,H,0xdc2626,1.15);mk(g,to(H.hr*1.1,.035),M(0xffffff),0,H.hy,H.hz+H.hr*.3);mk(g,sp(.055),M(0xffffff),0,H.hy+.02,H.hz+H.hr*1.32);/* 방울 털모자 */
   [-1,1].forEach(s=>{mk(g,to(.08,.015),M(0x8b5a2b),s*.08,-.02,.02,null,[1,1.5,1]);mk(g,bx(.02,.2,.01),M(0xa16207),s*.08,-.02,.02);mk(g,bx(.12,.02,.01),M(0xa16207),s*.08,-.02,.02)})},/* 나뭇가지 설피 */
  s_frigate(g,H,z0){mk(g,sp(.15),M(0xe11d48,{emissive:0x5a0010}),0,-.3,z0-.05,null,[1,.9,1.1]);mk(g,sp(.03),M(0xffffff,{emissive:0x666666}),-.05,-.42,z0+.02);/* 빨간 풍선 주머니 */
   top(g,H,0x7c4a21,1.1);[-1,1].forEach(s=>mk(g,bx(.06,.03,.12),M(0x5b3415),s*H.hr*.95,H.hy+.01,H.hz-.02));eyesBar(g,{hy:H.hy+.01,hz:H.hz+.08,hr:H.hr},0x5b3415,0xfbbf24,0x6b4a00)},/* 가죽 비행모·고글 */
  s_quetzal(g,H,z0){mk(g,sp(.15),M(0xd62839),0,-.12,z0-.1,null,[1,1,.7]);/* 빨간 배 */mk(g,sp(.08),M(0x16a34a),0,H.hy+.02,H.hz+H.hr*.85,null,[.6,1.4,.9]);/* 둥근 볏 */
   [-1,1].forEach(s=>mk(g,bx(.05,.9,.012),M(0x16a34a),s*.03,.75,z0-.08,[-.15,0,s*.06]));/* 긴 꼬리깃 */
   [0xef4444,0xf59e0b,0x22c55e,0x3b82f6].forEach((c,i)=>mk(g,to(.2-i*.035,.03,PI),M(c),0,.12,z0+.42,[PI/2,0,0]));mk(g,cy(.004,.004,.3),M(0x9ca3af),.15,.12,z0+.3,[0,0,.4]);mk(g,cy(.004,.004,.3),M(0x9ca3af),-.15,.12,z0+.3,[0,0,-.4])},/* 무지개 낙하산 */
  s_bop(g,H,z0){mk(g,hs(H.hr*1.02),M(0x1e90ff,{emissive:0x0b3a7a}),0,H.hy,H.hz+H.hr*.35,[PI/2,0,0],[1,1,.6]);/* 파란 맨머리 */mk(g,bx(.2,.06,.14),M(0xfacc15),0,H.hy+H.hr,H.hz-.04);/* 노란 망토깃 */
   mk(g,sp(.16),M(0x10b981,{emissive:0x044e35}),0,-.28,z0,null,[1.1,.4,1]);/* 초록 가슴 방패 */[-1,1].forEach(s=>mk(g,to(.08,.012,PI*1.5),M(0x111111),s*.06,.5,z0-.02,[0,PI/2,0]));/* 돌돌 꼬리 */
   mk(g,sp(.045),M(0xe5e7eb,{emissive:0x666666}),0,-.36,z0-.14);mk(g,to(.09,.006),M(0xfacc15),0,-.27,z0+.02,[1.1,0,0])},/* 미러볼 목걸이 */
  s_booby(g,H,z0){mk(g,sp(.2),M(0xf5f0e6),0,-.12,z0-.04,null,[1,1,1]);/* 흰 배 */[-1,1].forEach(s=>mk(g,sp(.08),M(0x1e90ff),s*.09,-.08,.02,null,[1,1.4,.25]));/* 새파란 물갈퀴 */
   mk(g,cy(.17,.17,.015,20),M(0xf8fafc),0,H.hy,H.hz+H.hr*.75,[PI/2,0,0]);mk(g,cy(.09,.1,.1,16),M(0xf8fafc),0,H.hy,H.hz+H.hr*.75+.05,[PI/2,0,0]);mk(g,cy(.1,.1,.025,16),M(0x111111),0,H.hy,H.hz+H.hr*.75+.02,[PI/2,0,0])},/* 흰 페도라 */
  s_hornbill(g,H,z0){mk(g,sp(.09),M(0xf59e0b),0,H.hy-H.hr*.9,H.hz+H.hr*.55,null,[.7,1.9,.7]);[[0,-.02],[-.06,.04]].forEach(([d,e])=>mk(g,co(.022,.025,5),M(0xffffff,{emissive:0x888888}),.06,H.hy-H.hr*.9+d,H.hz+H.hr*.6+e,[0,PI/2,0]));/* 운석 투구 + 별 스티커 */
   mk(g,sp(.17),M(0xf5f5f0),0,-.2,z0-.06,null,[1,1,.9]);/* 흰 배 */mk(g,cy(.07,.07,.26),M(0xcbd5e1),0,.26,z0+.12,[PI/2,0,0]);mk(g,cy(.04,.04,.05),M(0xef4444),0,.26,z0+.27,[PI/2,0,0])},/* 산소통 */
  s_hoatzin(g,H,z0){mk(g,sp(.16),M(0xc2692e),0,-.2,z0-.07,null,[1,1,.9]);/* 적갈색 배 */const ek=H.hr/.15;[-1,1].forEach(s=>mk(g,sp(.05*ek),M(0x38bdf8),s*.08*ek,H.hy-.08*ek,H.hz+.05*ek,null,[1,.5,1]));/* 파란 맨 얼굴 */
   for(let i=0;i<6;i++)mk(g,co(.025,.17),M(i%2?0xd97706:0x92400e),0,H.hy+.06-i*.025,H.hz+H.hr+.05,[-.35+i*.14,0,0]);/* 뾰족 볏 */
   mk(g,hs(.13),M(0x1f2937),0,.24,z0+.26,[-PI/2,0,0]);[[0,0],[.05,.03],[-.05,.02],[.02,-.05]].forEach(([x,y])=>mk(g,sp(.035),M(0xf97316,{emissive:0xc2410c}),x,.24+y,z0+.27));[[0,.4],[.04,.52]].forEach(([x,z])=>mk(g,sp(.05),M(0xd1d5db,{transparent:true,opacity:.55}),x,.24,z0+z))},/* 숯불 화로 배낭 */
  s_oyster(g,H,z0){mk(g,sp(.19),M(0xfafafa),0,-.08,z0-.08,null,[1,1.2,.85]);/* 흰 배 */eyesBar(g,H,0xeab308,0xf97316,0x7c2d12);mk(g,co(.05,.06,8),M(0xfacc15,{emissive:0x7a5a00}),0,.05,z0+.3,[0,0,0]);/* 황금 태양 선글라스·등의 작은 태양 */
   mk(g,cy(.035,.035,.12),M(0xffffff),0,-.27,z0+.06,[0,0,.3]);mk(g,cy(.02,.02,.03),M(0xf97316),.02,-.27,z0+.13)}};/* 선크림 튜브 */
})();
(function(){const _b=birdMesh3;birdMesh3=function(b,oc){const g=_b(b,oc);try{const f=b&&!b.look&&SBX[b.id];if(f){const hx=HEADX[b.id],z0=.26+(LIFT[b.id]||0),H={hz:hx?hx.hz:z0+.2,hy:hx?hx.hy:-.3,hr:hx?hx.hr:.15},x=new THREE.Group();x.name='sbx';f(x,H,z0);g.add(x)}}catch(e){console.error(e)}return g}})();
/* ⚔️ 속성 저항·약점: 직접 맞는 공격(resM 경로) */
(function(){const _r=resM;resM=function(h,b){let m=_r(h,b);const rs=h&&h.bp&&h.bp.rs;if(rs){for(const e of elOf(b))if(rs[e]!=null)m*=rs[e]}return m}})();
/* 🕺 문워크 무적 · 🪂 낙하산 피해 감소 */
(function(){const _d=dmgU;dmgU=function(u,d,...a){if(u&&u.bp&&u.bp.sbx&&d>0){if(u.mwU>S.t)return 0;if(u.pcU>S.t)d*=.3}return _d(u,d,...a)}})();
const SB_RS={fire:'불',ice:'얼음',thunder:'번개',wind:'바람',dark:'독'};
/* 스테이지 미리보기용 저항 글자: '불 강'(초록, 덜 아픔) · '얼음 약'(빨강, 더 아픔) */
function stgRS(id){const b=UB[id],rs=b&&b.rs;if(!rs)return'';return`<em class="sbrs">${Object.entries(rs).map(([k,v])=>`<i class="${v<1?'r':'w'}">${SB_RS[k]}${v<1?' 강':' 약'}</i>`).join('')}</em>`}
/* 🐣 판 안 능력(스테이지 판에서만): stgTick 감쌈 */
function sbTick(st,p,dt){if(!st||st.cOpen||S.cdn>0)return;const U2=p.units;
 for(const u of U2){const b=u.bp;if(!b.sbx||u.hp<=0)continue;
  if(!S.sim&&!(st.sbSeen||(st.sbSeen={}))[b.id]){st.sbSeen[b.id]=1;try{stT(`${b.ic} 새 새 등장! ${b.n}: ${b.ab}`)}catch(e){}}
  const rs=b.rs||{};/* 화상·독 지속 피해도 저항 반영(새로 걸릴 때마다 값 줄임) */
  if(rs.fire!=null&&u.bn>0&&u.bv&&u._bvR!==u.bv){u.bv*=rs.fire;u._bvR=u.bv}
  if(rs.dark!=null){if(u.pois>0&&u.pd&&u._pdR!==u.pd){u.pd*=rs.dark;u._pdR=u.pd}if(u.ps>0&&u.pv&&u._pvR!==u.pv){u.pv*=rs.dark;u._pvR=u.pv}}
  if(b.cln){u.clT=(u.clT??2)-dt;if(u.clT<=0){u.clT=4;let n=0;for(const o of U2){if(o.hp>0&&Math.hypot(o.x-u.x,o.y-u.y)<1.6&&(o.bn>0||o.pois>0||o.ps>0)){o.bn=0;o.pois=0;o.ps=0;o.pst=0;o.pv=0;n++}}if(n&&!S.sim)try{popTxt(u,'촥촥~ 씻었다!')}catch(e){}}}
  if(b.dive&&!u.dvd&&u.hp<(u.mh||b.hp)*.5){u.dvd=1;u.y=Math.min(cellY(ROWS-2),u.y+2.2);if(!S.sim)try{popTxt(u,'급강하!')}catch(e){}}
  if(b.chute){if(u.kbt>0&&!u._kb){u.pcU=S.t+2;if(!S.sim)try{popTxt(u,'낙하산 펼쳐!')}catch(e){}}u._kb=u.kbt>0}
  if(b.mw){u.mwT=(u.mwT??3)-dt;if(u.mwT<=0){u.mwT=6;u.mwU=S.t+1;if(!S.sim)try{popTxt(u,'문워크~')}catch(e){}}}
  if(b.shg){u.sgT=(u.sgT??2)-dt;if(u.sgT<=0){u.sgT=4;let best=null,bd=1.6;for(const o of U2){if(o===u||o.hp<=0||o.sh>0||o.bp.boss)continue;const d=Math.hypot(o.x-u.x,o.y-u.y);if(d<bd){bd=d;best=o}}if(best){best.sh=Math.round((best.mh||best.bp.hp)*.2);if(!S.sim)try{popTxt(best,'태양 보호막!')}catch(e){}}}}}}
(function(){const _t=stgTick;stgTick=function(dt){_t(dt);try{if(S&&S.stg)sbTick(S.stg,S.pl[0],dt)}catch(e){console.error(e)}}})();
