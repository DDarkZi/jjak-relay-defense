/* 🐣 v27.2 스테이지 새 새 15종(사용자 12-14 '제미나이와 회의해서 속성 저항·재밌는 능력, 스테이지에 맞는 새'). 회의록 docs/meetings/2026-12-14-제미나이회의_스테이지새.md
   - 모두 hidden:1(8인 대전 상점·AI엔 안 나옴, 스테이지 전용). U 맨 끝에 붙여 온라인 새 번호 유지.
   - rs: 속성 피해 배율 {fire,ice,thunder,wind,dark}(0.5 = 절반만 받음 저항, 1.5 = 1.5배 약점). 직접 맞는 공격은 resM, 화상·독 지속 피해는 sbTick에서 값을 줄임.
   - 새 능력(필드): cln 4초마다 주변 화상·독 씻기 · dive 체력 절반에 한 번 앞으로 급강하 · chute 넉백 뒤 2초 피해 70% 감소 · mw 6초마다 1초 무적(문워크) · shg 4초마다 옆 새에게 보호막.
     나머지는 원래 있던 능력(rage·dash·zap·dodge·stealth·acid·peck·count·imm) 재사용.
   - 디자인: 진짜 새 색(MHC 머리·WINGC 날개·BODYS 몸 비율·SBK 부리) + 웃긴 소품(SBX, 새 좌표 -y 앞·z 위). */
const SBK={};/* 부리 [굵기, 길이, 색] (game.js 부리 표에 없을 때 읽음) */
(function(){
 const N=[/* [id, 이름, 지상/공중, 체력, 속도, 탈출 피해, 저항, 능력 필드, 아이콘, 몸 색, 짧은 능력 설명, 도감 글] */
  ['s_tit','샤워캡 뱁새','G',300,1.5,1,{dark:.5,ice:1.5},{count:2,cln:1},'🚿',0xc9a07a,'4초마다 물을 뿌려 주변 새의 화상·독을 씻어요','꽃무늬 샤워캡 위에 고무오리를 얹고 분무기 배낭을 멘 뱁새(붉은머리오목눈이). 무리 지어 다니며 4초마다 "촥촥~" 친구들 몸에 붙은 불과 독을 씻어 줘요. 독은 절반만 받고 얼음엔 약해요.'],
  ['s_cormorant','서핑 가마우지','G',900,1.15,2,{fire:.5,thunder:1.5},{rage:1,imm:['burn']},'🏄',0x22272b,'화상 면역 · 체력이 적으면 서핑보드로 빨라져요','젖은 깃털이라 불이 잘 안 붙는 민물가마우지. 체력이 바닥나면 서핑보드에 올라타 쌩 달아나요. 물기 때문에 번개에 1.5배로 약해요.'],
  ['s_lammergeier','피뢰침 수염수리','G',3600,.8,5,{thunder:.3,wind:.7,ice:1.5},{imm:['stun']},'⚡',0xe07b39,'번개 피해 70% 감소 · 기절 면역 · 얼음에 약해요','머리에 구리 피뢰침을 감고 부리엔 뼈다귀를 문 수염수리(진짜로 뼈를 먹어요). 번개를 맞아도 땅으로 흘려보내 거의 안 아파요. 대신 얼음에 1.5배로 약하니 얼려서 잡아요.'],
  ['s_redstart','부스스 바위딱새','A',420,1.9,1,{thunder:.5,dark:1.5},{zap:1},'🌩️',0x3a3b3c,'날갯짓 정전기로 근처 타워를 잠깐 마비시켜요','정전기로 머리털이 사방으로 부스스 뻗친 검은머리바위딱새. 주황 꼬리를 파르르 떨면 근처 타워가 찌릿 멈춰요. 독에 약해요.'],
  ['s_sandgrouse','찜질방 사막꿩','G',800,1.2,2,{fire:.5,wind:.7,ice:1.5},{dodge:.3},'🏜️',0xd2b48c,'모래 연막으로 공격을 30% 피해요','양머리 수건을 쓰고 식혜를 멘 사막꿩. 뜨끈한 모래찜질 김 때문에 공격 셋 중 하나는 빗나가요. 사막 햇볕에 강하고 얼음에 약해요.'],
  ['roadrunner','폭주 로드러너','G',600,1.5,2,{fire:.7,wind:1.5},{dash:{ev:3.5,d:1,m:2}},'🏍️',0xb08b5a,'3.5초마다 1초 동안 2배로 질주해요','헬멧에 특공복을 입은 폭주 길달리기새. 3.5초마다 부릉! 2배 속도로 질주해요. 바람에 약하니 회오리로 밀어내요.'],
  ['s_nightjar','클럽 DJ 쏙독새','A',700,1.7,2,{dark:.5,thunder:1.5},{stealth:.6},'🌙',0x6b5238,'나무껍질 위장으로 숨어 와요(CCTV에 보여요)','나무껍질 무늬의 쏙독새 DJ. 헤드폰을 쓰고 입을 쩍 벌린 채 야광봉을 흔들며 파티를 다니지만 이상하게 안 보여요(부엉이 CCTV엔 보여요). 번개에 약해요.'],
  ['s_bunting','털모자 흰멧새','G',380,1.4,1,{ice:.2,fire:1.5},{count:3,imm:['slow']},'❄️',0xf8fafc,'얼음 피해 80% 감소 · 감속 면역 · 불에 약해요','방울 털모자에 설피를 신은 흰멧새 무리. 눈밭 출신이라 얼음 공격은 거의 안 통해요. 불에 1.5배 약해요.'],
  ['s_frigate','하트풍선 군함조','A',2400,1.5,4,{wind:.3,dark:1.5},{dive:1,imm:['kb']},'🎈',0x15181c,'넉백 면역 · 체력이 절반이 되면 앞으로 급강하해요','목의 빨간 풍선 주머니를 하트처럼 부풀린 군함조. 바람을 타고 다녀 넉백이 안 통하고, 체력이 절반이 되면 날개를 접고 쑥 급강하해요. 독에 약해요.'],
  ['s_quetzal','낙하산 케찰','A',900,1.6,2,{wind:.2,fire:1.5},{chute:1},'🪂',0x12a05a,'바람 피해 80% 감소 · 밀려나면 낙하산으로 2초 동안 피해 70% 감소','무지개 낙하산을 멘 케찰. 긴 꼬리깃을 휘날리며, 바람에 밀려나면 낙하산을 펴고 둥실 떠서 2초 동안 잘 안 다쳐요. 불에 약해요.'],
  ['s_bop','미러볼 극락조','A',1500,1.5,3,{ice:.6,thunder:.6,dark:1.5},{acid:1},'🪩',0xc0392b,'춤 자랑으로 근처 타워 공격력을 잠깐 떨어뜨려요','파란 맨머리에 돌돌 말린 꼬리를 가진 윌슨극락조. 머리 위 미러볼을 반짝이며 춤추면 타워가 넋을 놓고 약해져요. 얼음·번개에 강하고 독에 약해요.'],
  ['s_booby','문워크 푸른발얼가니새','G',1100,1.1,2,{thunder:.5,dark:1.5},{mw:1,imm:['stun','kb']},'🕺',0x7a5a3a,'6초마다 1초 문워크(무적) · 기절·넉백 면역','새파란 발로 문워크를 추는 푸른발얼가니새. 6초마다 1초 동안 춤에 빠져 아무 피해도 안 받아요. 독에 약해요.'],
  ['s_hornbill','운석투구 코뿔새','G',3800,.8,5,{fire:.5,dark:.5,ice:1.5},{peck:1,imm:['kb']},'☄️',0x1c1c1c,'투구로 근처 타워를 쳐서 마비 · 넉백 면역','부리 위 주황 운석 투구에 별 스티커를 붙이고 불꽃 꼬리를 단 큰코뿔새. 산소통을 메고 우주를 걸어와 투구로 타워를 쾅! 불·독에 강하고 얼음에 약해요.'],
  ['s_hoatzin','숯불 호아친','G',1700,1,3,{fire:.2,dark:.5,ice:1.5},{acid:1,imm:['burn']},'🔥',0x8b5a2b,'화상 면역 · 숯불 냄새로 근처 타워 공격력을 떨어뜨려요','펑크 볏에 꼬치를 물고 등에 숯불 화로를 멘 호아친(별명 냄새새). 불은 거의 안 통하고 독도 절반. 고기 굽는 냄새에 타워가 정신을 놓아요. 얼음에 약해요.'],
  ['s_oyster','태양사제 물떼새','G',900,1.3,2,{fire:.4,thunder:1.5},{shg:1},'🌞',0x111111,'4초마다 옆 새에게 보호막(⚡번개에 약함)','머리 뒤에 금빛 태양 후광을 두르고 황금 선글라스를 쓴 검은머리물떼새. 당근 같은 부리로 햇빛을 모아 4초마다 옆 새에게 보호막을 씌워요. 보호막은 번개에 2배로 깨져요.']];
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
/* 🐣 v27.3 디자인 다듬기(사용자 12-14 '날개가 다 비슷·머리-몸 연결 자연스럽게·소품 신경', 디자인 팀 4명 + 제미나이 회의 docs/meetings/2026-12-14-디자인회의_스테이지새.md)
   SBW.w 날개 모양(feather·sea·raptor·round·bolt·fire·bat·crescent, 지상 새는 접어서 몸 옆) · SBW.t 꼬리(fan·fork·raptor·stub·spear·needle·ribbon) · SBW.wl 날개 길이 · SBW.tip 날개 끝 색.
   목: NECK(몸 앞 위 → 머리 아래를 구슬로 이어 '공 두 개 붙인' 이음매를 메움). 소품엔 검은 외곽선(sbOL). */
const SBW={w:{s_tit:'round',s_cormorant:'sea',s_lammergeier:'raptor',s_redstart:'feather',s_sandgrouse:'crescent',s_nightjar:'crescent',s_bunting:'feather',s_frigate:'sea',s_quetzal:'round',s_bop:'round',s_booby:'sea',s_hornbill:'raptor',s_hoatzin:'round',s_oyster:'crescent'},
 t:{s_tit:'spear',s_cormorant:'stub',s_lammergeier:'spear',s_redstart:'fan',s_sandgrouse:'needle',s_nightjar:'fan',s_bunting:'fork',s_frigate:'fork',s_quetzal:'stub',s_bop:'stub',s_booby:'spear',s_hornbill:'fan',s_hoatzin:'fan',s_oyster:'stub'},
 wl:{s_tit:.26,s_cormorant:.3,s_lammergeier:.34,s_sandgrouse:.3,s_bunting:.28,s_booby:.32,s_hornbill:.34,s_hoatzin:.3,s_oyster:.3,s_redstart:.3,s_nightjar:.38,s_frigate:.5,s_quetzal:.32,s_bop:.3},
 tip:{s_tit:0x6b3f22,s_cormorant:0x111418,s_lammergeier:0x24262b,s_redstart:0xf26b1d,s_sandgrouse:0x6b4f2a,s_nightjar:0x2e1c0c,s_bunting:0x111827,s_frigate:0x0b0d10,s_quetzal:0x065f46,s_bop:[0xfacc15,0xc0392b],s_booby:0x3b2a1a,s_hornbill:[0x111111,0xf5f5f0],s_hoatzin:0x3b2a14,s_oyster:0x111111}};
Object.assign(TSZX,{s_tit:[.4,.42],s_lammergeier:[.46,.5],s_booby:[.36,.42],s_sandgrouse:[.26,.4],s_bunting:[.24,.26],s_frigate:[.3,.5],s_hoatzin:[.4,.32],s_hornbill:[.36,.3]});/* 꼬리 크기 [폭, 길이] */
Object.assign(BODYS,{s_sandgrouse:[1.1,1.25,.92],s_redstart:[.96,1.12,.96],s_booby:[.92,1.4,.98],s_oyster:[.95,1.4,.92]});
Object.assign(HEADX,{s_cormorant:{hz:.66,hy:-.42,hr:.14},s_booby:{hz:.6,hy:-.38,hr:.15},s_oyster:{hz:.55,hy:-.36,hr:.14},s_lammergeier:{hz:.52,hy:-.34,hr:.16}});
/* 목 [시작(y,z), 조절점, 끝, 굵기 시작→끝, 색] — 짧은 목은 이음매만 메우고, 가마우지·얼가니새·물떼새는 진짜처럼 긴 목 */
(function(){const z0=.26,S=(r0,r1,c,ey,ez)=>[[-.12,z0+.1],[-.2,z0+.16],[ey??-.27,ez??z0+.17],r0,r1,c];
 Object.assign(NECK,{s_tit:S(.14,.13,0xb98b62),s_lammergeier:[[-.12,z0+.1],[-.26,z0+.2],[-.32,.46],.13,.12,0xf1e6c8],s_redstart:S(.12,.11,0x262626),s_sandgrouse:S(.13,.12,0xd9a560),s_nightjar:S(.13,.12,0x5e4632),s_bunting:S(.13,.12,0xfafafa),
  s_frigate:S(.11,.1,0x1b1f24),s_quetzal:S(.12,.11,0x0e9150),s_bop:S(.11,.1,0xfacc15),s_hornbill:S(.13,.12,0x1f1f1f),s_hoatzin:S(.13,.12,0x8b5a2b),
  s_cormorant:[[-.14,z0+.08],[-.36,z0+.16],[-.42,.56],.1,.085,0x2a2f33],s_booby:[[-.14,z0+.08],[-.3,z0+.18],[-.38,.5],.11,.1,0xe9dfcc],s_oyster:[[-.14,z0+.08],[-.3,z0+.16],[-.36,.46],.1,.09,0x111111]})})();
Object.assign(MHC,{s_redstart:0x262626,s_booby:0xe9dfcc,s_lammergeier:0xf1e6c8});Object.assign(WCV,{s_oyster:0xffffff,s_booby:0xf5f0e6,s_frigate:0x2b3138,s_redstart:0x9ca3af});
Object.assign(SBK,{s_booby:[.045,.22,0x5ab4e6],s_hoatzin:[.05,.1,0x52525b],s_oyster:[.035,.36,0xf05a1a]});
try{UB.s_sandgrouse.col=0xd8b27a;UB.s_oyster.col=0x15171a}catch(e){}
/* 🎨 소품 상자: 새 좌표 -y 앞·z 위. H = 머리 {hy,hz,hr}, z0 = 몸 중심 높이 */
const SBX=(()=>{const PI=Math.PI,MC={},GC2={};
 const M=(c,o)=>{const k=c+JSON.stringify(o||{});return MC[k]||(MC[k]=new THREE.MeshLambertMaterial(Object.assign({color:c},o||{})))};
 const GL=(c,e,o)=>M(c,Object.assign({emissive:e},o||{}));
 const G=(k,f)=>GC2[k]||(GC2[k]=f());
 const sp=r=>G('s'+r,()=>new THREE.SphereGeometry(r,14,10)),cy=(a,b,h,n)=>G(`c${a}_${b}_${h}_${n||12}`,()=>new THREE.CylinderGeometry(a,b,h,n||12)),bx=(x,y,z)=>G(`b${x}_${y}_${z}`,()=>new THREE.BoxGeometry(x,y,z)),
  co=(r,h,n)=>G(`k${r}_${h}_${n||8}`,()=>new THREE.ConeGeometry(r,h,n||8)),to=(r,t,a)=>G(`t${r}_${t}_${a||6.3}`,()=>new THREE.TorusGeometry(r,t,8,20,a||PI*2)),hs=r=>G('h'+r,()=>new THREE.SphereGeometry(r,16,8,0,PI*2,0,PI/2)),
  ico=r=>G('i'+r,()=>new THREE.IcosahedronGeometry(r,1)),heart=s=>G('hrt'+s,()=>{const h=new THREE.Shape();h.moveTo(0,-.5);h.bezierCurveTo(-.15,-.3,-.55,-.1,-.5,.18);h.bezierCurveTo(-.45,.48,-.08,.5,0,.25);h.bezierCurveTo(.08,.5,.45,.48,.5,.18);h.bezierCurveTo(.55,-.1,.15,-.3,0,-.5);const q=new THREE.ExtrudeGeometry(h,{depth:.28,bevelEnabled:true,bevelThickness:.12,bevelSize:.1,bevelSegments:3,curveSegments:12});q.translate(0,0,-.14);q.scale(s,s,s);return q}),
  bolt=(h,d)=>G(`bo${h}_${d}`,()=>{const P=[[.1,.5],[-.22,.02],[-.02,.02],[-.14,-.5],[.24,.06],[.03,.06],[.2,.5]],q=new THREE.Shape();P.forEach(([x,y],i)=>i?q.lineTo(x*h,y*h):q.moveTo(x*h,y*h));const e=new THREE.ExtrudeGeometry(q,{depth:d,bevelEnabled:false});e.translate(0,0,-d/2);return e}),
  star=(r,d)=>G(`st${r}_${d}`,()=>{const h=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*PI*2+PI/2,rr=i%2?r*.45:r;i?h.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):h.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}const q=new THREE.ExtrudeGeometry(h,{depth:d,bevelEnabled:false});q.translate(0,0,-d/2);return q});
 const mk=(g,geo,m,x,y,z,r,s)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);if(r)o.rotation.set(r[0],r[1],r[2]);if(s)o.scale.set(s[0],s[1],s[2]);g.add(o);return o};
 const nol=o=>{o.userData.nol=1;return o};/* 외곽선 안 붙일 것(빛·연기·아주 가는 선) */
 const top=(g,H,col,k)=>mk(g,hs(H.hr*(k||1.12)),M(col),0,H.hy,H.hz+H.hr*.25,[PI/2,0,0]);/* 머리 위 반구(모자) */
 const eyesBar=(g,H,col,lens,em)=>{const ek=H.hr/.15;[-1,1].forEach(s=>mk(g,cy(.042*ek,.042*ek,.02,14),M(lens,{emissive:em||0}),s*.08*ek,H.hy-.1*ek-.01,H.hz+.06*ek,[PI/2,0,0]));mk(g,bx(.2*ek,.015,.02),M(col),0,H.hy-.1*ek-.01,H.hz+.06*ek+.02)};
 return {
  s_tit(g,H,z0){top(g,H,0xec4899,1.12);mk(g,to(H.hr*1.07,.025),M(0xfbcfe8),0,H.hy,H.hz+H.hr*.25);[[.06,-.05],[-.07,.02],[.0,.09],[.08,.07]].forEach(([x,y])=>nol(mk(g,sp(.02),M(0xffffff),x,H.hy+y,H.hz+H.hr*1.05)));/* 꽃무늬 샤워캡 */
   const dz=H.hz+H.hr*1.28;mk(g,sp(.06),M(0xfde047),0,H.hy+.01,dz,null,[1,1.25,.8]);mk(g,sp(.04),M(0xfde047),0,H.hy-.05,dz+.05);mk(g,co(.018,.04),M(0xf97316),0,H.hy-.095,dz+.045,[PI/2,0,0]);/* 샤워캡 위 노란 고무오리 */[[.1,.03,.0,.035],[-.1,.0,.02,.03],[.06,.1,.05,.025],[-.05,-.08,.06,.022]].forEach(([x,y,z,r])=>nol(mk(g,sp(r),M(0xe0f2fe,{transparent:true,opacity:.7,emissive:0x0c4a6e}),x,H.hy+y,dz+z)));/* 비눗방울 */
   mk(g,cy(.075,.075,.2),M(0x38bdf8),0,.24,z0+.14,[PI/2,0,0]);mk(g,sp(.075),M(0x38bdf8),0,.24,z0+.24);mk(g,cy(.014,.014,.2),M(0xfacc15),.08,.14,z0+.3,[0,0,-.9]);mk(g,co(.032,.07),M(0xf59e0b),.15,.06,z0+.32,[PI/2,0,-.9]);
   [[.2,-.02,.36],[.24,-.06,.3],[.17,-.08,.4]].forEach(([x,y,z])=>nol(mk(g,sp(.022),M(0xbae6fd,{emissive:0x0369a1,transparent:true,opacity:.85}),x,y,z0+z)))},/* 분무기 배낭 + 물방울 */
  s_cormorant(g,H,z0){mk(g,sp(.5),M(0x00d9d0),0,-.1,.035,null,[.42,1.5,.05]);mk(g,bx(.07,1.3,.05),M(0xfacc15),0,-.1,.045);mk(g,co(.06,.14),M(0xf472b6),0,.58,.09,[-PI/2+.6,0,0]);/* 서핑보드 + 뒷날개 */
   [[-.14,-.8],[.14,-.78],[0,-.88],[-.24,-.66],[.24,-.66]].forEach(([x,y],i)=>nol(mk(g,sp(.035+(i%2)*.015),M(0xffffff,{transparent:true,opacity:.9}),x,y,.08+(i%3)*.04)));/* 물보라 */
   [-1,1].forEach(s=>mk(g,sp(.035),M(0xfde047),s*.06,H.hy-H.hr*.6,H.hz-.05));eyesBar(g,{hy:H.hy+.02,hz:H.hz+.07,hr:H.hr},0x111827,0x67e8f9,0x0e7490);mk(g,sp(.06),M(0xfde047),0,H.hy-H.hr-.12,H.hz-.05,null,[2.2,.7,.9]);mk(g,co(.05,.08,3),M(0xfacc15),.16,H.hy-H.hr-.12,H.hz-.05,[0,0,-PI/2]);nol(mk(g,sp(.012),M(0x111111),-.09,H.hy-H.hr-.16,H.hz-.03))},/* 노란 턱·물안경·부리에 문 노란 물고기 */
  s_lammergeier(g,H,z0){mk(g,co(.05,.13),M(0x111111),0,H.hy-H.hr-.04,H.hz-.1,[PI,0,0]);/* 검은 수염 */mk(g,cy(.022,.022,.22),M(0xfffbeb),0,H.hy-H.hr-.1,H.hz-.04,[0,0,PI/2]);[-1,1].forEach(q=>[-1,1].forEach(v=>mk(g,sp(.03),M(0xfffbeb),q*.11,H.hy-H.hr-.1+v*.02,H.hz-.04)));/* 부리에 문 뼈다귀 */[-1,1].forEach(s=>mk(g,sp(.05),M(0x111111),s*.09,H.hy-.08,H.hz+.06,null,[1,.4,.5]));/* 눈가 검은 띠 */
   mk(g,to(H.hr*1.0,.035),M(0x9ca3af),0,H.hy,H.hz+H.hr*.5);mk(g,cy(.03,.038,.62),M(0xb87333,{emissive:0x3a1a00}),0,H.hy+.02,H.hz+H.hr+.29,[PI/2,0,0]);[.12,.3,.46].forEach(z=>mk(g,to(.045,.014),M(0x7c4a1e),0,H.hy+.02,H.hz+H.hr+z));mk(g,sp(.085),GL(0xffe45c,0xb8960a),0,H.hy+.02,H.hz+H.hr+.64);/* 굵은 구리 피뢰침 + 노란 구슬 */
   [[.13,.62,.6],[-.13,.6,-.6],[.0,.78,0]].forEach(([x,dz,r])=>nol(mk(g,bx(.04,.02,.13),GL(0x7dd3fc,0x0284c7),x,H.hy+.02,H.hz+H.hr+dz,[0,r,0])))},/* 파란 지지직 */
  s_redstart(g,H,z0){const c=H.hz+H.hr*.55;for(let i=0;i<14;i++){const a=i/14*PI*2,el=.3+(i%3)*.35;mk(g,co(.035,.2),M(i%2?0xf8fafc:0xe5e7eb),Math.cos(a)*Math.cos(el)*.12,H.hy+Math.sin(a)*Math.cos(el)*.12,c+Math.sin(el)*.12,null).lookAt(new THREE.Vector3(Math.cos(a)*Math.cos(el)*2,H.hy+Math.sin(a)*Math.cos(el)*2,c+Math.sin(el)*2))}
   g.children.slice(-14).forEach(o=>o.rotateX(PI/2));/* 부스스 뻗친 흰 정전기 머리 */
   mk(g,bolt(.42,.06),GL(0xffd700,0xb08900),H.hr+.09,H.hy+.04,H.hz+H.hr*1.1,[PI/2,0,-.35]);/* 머리 옆 큰 노란 번개 */eyesBar(g,{hy:H.hy,hz:H.hz+.03,hr:H.hr},0x5b3415,0x7dd3fc,0x0284c7);[[.13,.07,-.5],[-.13,.07,.5],[.0,.1,0]].forEach(([x,z,r])=>nol(mk(g,bx(.06,.012,.014),GL(0xbae6fd,0x38bdf8),x,H.hy-.12,H.hz+z,[0,r,0])));/* 파란 전류 고글 */
   mk(g,sp(.13),M(0xf26b1d),0,-.14,z0-.08,null,[1,1,.75])},/* 노란 번개 + 고글 + 주황 가슴 */
  s_sandgrouse(g,H,z0){mk(g,to(.2,.022),M(0x1f1f1f),0,-.1,z0-.02,[1.1,0,0],[1.05,1,1]);/* 검은 가슴띠 */
   mk(g,to(H.hr*1.02,.045),M(0xfdf6e3),0,H.hy,H.hz+H.hr*.45);[-1,1].forEach(q=>{mk(g,sp(.075),M(0xfdf6e3),q*H.hr*.75,H.hy+.01,H.hz+H.hr*.85);mk(g,to(.045,.012),M(0xf0e2bf),q*H.hr*.75,H.hy-.02,H.hz+H.hr*.85,[PI/2,0,0])});/* 찜질방 양머리 수건 */mk(g,cy(.045,.04,.1,12),M(0xf5e6c4),.22,.05,z0+.3,[PI/2,0,0]);mk(g,cy(.006,.006,.14),M(0xef4444),.24,.05,z0+.38,[PI/2,0,.3]);/* 등에 식혜 컵 */
   [[0,.25,.36],[.06,.3,.3],[-.06,.28,.32]].forEach(([x,y,z])=>nol(mk(g,sp(.035),M(0xe8c992,{transparent:true,opacity:.8}),x,y,z0+z)))},/* 모래 목욕 먼지 */
  s_nightjar(g,H,z0){const ek=H.hr/.15;mk(g,sp(.075*ek),M(0xf472b6),0,H.hy-H.hr*.75,H.hz-.04,null,[1.35,.5,.7]);mk(g,sp(.05*ek),M(0x7f1d1d),0,H.hy-H.hr*.82,H.hz-.04,null,[1.2,.4,.5]);nol(mk(g,sp(.03*ek),M(0xff91ad),0,H.hy-H.hr*.86,H.hz-.07,null,[1.2,.4,.5]));/* 크게 벌린 입 + 혀(GPT 안) */[[-.13,-.08],[.13,-.08],[-.15,.1],[.15,.1],[-.08,.26],[.08,.26],[0,.02]].forEach(([x,y],i)=>nol(mk(g,sp(.045),M(i%2?0x3b2a1a:0x8a6a45),x,y,z0+.235-Math.abs(y-.08)*.15,null,[1,1.4,.35])));/* 등의 얼룩무늬(진짜 쏙독새 위장색, GPT 안) */
   mk(g,to(H.hr*1.06,.022,PI),M(0x111827),0,H.hy+.02,H.hz+.02,[0,PI/2,PI/2]);[-1,1].forEach(s=>mk(g,cy(.06,.06,.05,16),M(0x7c3aed),s*H.hr*1.05,H.hy+.02,H.hz+.02,[0,0,PI/2]));/* DJ 헤드폰 */
   [-1,1].forEach(s=>{nol(mk(g,cy(.03,.03,.36),GL(s>0?0x4ade80:0xf472b6,s>0?0x22c55e:0xdb2777),s*.62,.02,z0+.1,[0,0,s*.4]))})},/* 날개 끝 야광봉(빛남) */
  s_bunting(g,H,z0){top(g,H,0xdc2626,1.15);mk(g,to(H.hr*1.12,.04),M(0xffffff),0,H.hy,H.hz+H.hr*.3);mk(g,sp(.06),M(0xffffff),0,H.hy+.02,H.hz+H.hr*1.34);/* 방울 털모자 */
   mk(g,to(.15,.045),M(0x16a34a),0,H.hy+.06,H.hz-H.hr*.85,[1.15,0,0]);mk(g,bx(.07,.035,.2),M(0x16a34a),.09,H.hy+.15,H.hz-H.hr-.1,[.3,0,0]);/* 초록 목도리 */
   [-1,1].forEach(s=>{mk(g,to(.08,.015),M(0x8b5a2b),s*.08,-.02,.02,null,[1,1.5,1]);mk(g,bx(.02,.2,.01),M(0xa16207),s*.08,-.02,.02);mk(g,bx(.12,.02,.01),M(0xa16207),s*.08,-.02,.02)})},/* 나뭇가지 설피 */
  s_frigate(g,H,z0){const hm=mk(g,heart(.42),GL(0xff3b6b,0x5a0010),0,-.33,z0-.04,[PI/2,0,0]);mk(g,sp(.035),M(0xffffff,{emissive:0x777777}),-.07,-.42,z0+.06);/* 2배 빨간 하트 풍선 목주머니 */
   top(g,H,0x7c4a21,1.12);[-1,1].forEach(s=>mk(g,bx(.06,.03,.12),M(0x5b3415),s*H.hr*.98,H.hy+.01,H.hz-.02));eyesBar(g,{hy:H.hy+.01,hz:H.hz+.08,hr:H.hr},0x5b3415,0xfbbf24,0x6b4a00);mk(g,bx(.04,.18,.01),M(0xf8fafc),.05,H.hy+.16,H.hz+H.hr*.6,[.2,0,.2])},/* 가죽 비행모·고글·흰 머플러 */
  s_quetzal(g,H,z0){mk(g,sp(.15),M(0xd62839),0,-.12,z0-.1,null,[1,1,.7]);mk(g,sp(.09),M(0x16a34a),0,H.hy+.02,H.hz+H.hr*.85,null,[.6,1.5,.9]);/* 빨간 배·둥근 볏 */
   [-1,1].forEach(s=>mk(g,bx(.05,1.15,.014),M(0x16a34a),s*.035,.9,z0-.1,[-.18,0,s*.07]));[-1,1].forEach(s=>mk(g,sp(.04),M(0x0e7490),s*.04,1.46,z0-.2,null,[1,1.6,.4]));/* 아주 긴 꼬리깃 */
   [0xef4444,0xf59e0b,0x22c55e,0x3b82f6,0x8b5cf6].forEach((c,i)=>mk(g,to(.24-i*.035,.03,PI),M(c),0,.12,z0+.44,[PI/2,0,0]));nol(mk(g,cy(.004,.004,.3),M(0x9ca3af),.17,.12,z0+.32,[0,0,.4]));nol(mk(g,cy(.004,.004,.3),M(0x9ca3af),-.17,.12,z0+.32,[0,0,-.4]))},/* 무지개 낙하산 */
  s_bop(g,H,z0){mk(g,hs(H.hr*1.02),GL(0x1e90ff,0x0b3a7a),0,H.hy,H.hz+H.hr*.35,[PI/2,0,0],[1,1,.6]);mk(g,bx(.22,.07,.16),M(0xfacc15),0,H.hy+H.hr,H.hz-.04);/* 파란 맨머리·노란 망토깃 */
   mk(g,sp(.16),GL(0x10b981,0x044e35),0,-.28,z0,null,[1.1,.4,1]);/* 초록 가슴 방패 */[-1,1].forEach(s=>mk(g,to(.1,.014,PI*1.5),M(0x111111),s*.07,.52,z0-.02,[0,PI/2,0]));/* 돌돌 꼬리 */
   const mb=mk(g,ico(.085),M(0xe5e7eb,{emissive:0x555555,flatShading:true}),0,H.hy+.02,H.hz+H.hr+.2);nol(mk(g,cy(.004,.004,.12),M(0x9ca3af),0,H.hy+.02,H.hz+H.hr+.08,[PI/2,0,0]));
   [[.1,.05],[-.1,.02],[.04,-.1]].forEach(([x,y])=>nol(mk(g,sp(.015),GL(0xffffff,0xffffff),x,H.hy+y,H.hz+H.hr+.24)))},/* 머리 위 큰 미러볼 + 반짝 */
  s_booby(g,H,z0){mk(g,sp(.2),M(0xf5f0e6),0,-.12,z0-.04);/* 흰 배 */[-1,1].forEach(s=>mk(g,sp(.13),M(0x1e90ff),s*.12,-.16,.025,[0,0,s*.25],[1,1.5,.28]));/* 새파란 물갈퀴 */
   {const ht=new THREE.Group();ht.position.set(0,H.hy,H.hz+H.hr*.75);ht.rotation.set(.25,.3,0);g.add(ht);mk(ht,cy(.16,.16,.015,20),M(0x111111),0,0,0,[PI/2,0,0]);mk(ht,cy(.085,.095,.11,16),M(0x111111),0,0,.055,[PI/2,0,0]);mk(ht,cy(.097,.097,.03,16),M(0xdc2626),0,0,.025,[PI/2,0,0])}/* 흰 페도라 */
   mk(g,sp(.07),M(0xffffff),.27,-.12,z0+.04,null,[1,1,1.2]);[0,1,2].forEach(i=>mk(g,cy(.018,.018,.06),M(0xffffff),.26+(i-1)*.03,-.16,z0+.12,[0,0,0]));nol(mk(g,sp(.02),GL(0xfde047,0xeab308),.3,-.2,z0+.16))},/* 반짝이 흰 장갑 한 짝 */
  s_hornbill(g,H,z0){mk(g,sp(.15),M(0xff8a3d),0,H.hy-H.hr*.95,H.hz+H.hr*.62,null,[.75,1.9,.75]);[[.07,-.02,.05],[-.06,.1,.08],[.02,.2,.02]].forEach(([x,y,z])=>mk(g,bx(.06,.05,.035),M(0x57534e),x,H.hy-H.hr*.95+y,H.hz+H.hr*.62+.08+z,[.3,.5,.2]));/* 1.6배 주황 운석 투구 + 돌 조각 */
   [[.1,-.05],[-.1,.08]].forEach(([d,e])=>mk(g,star(.035,.012),M(0xfde047,{emissive:0x8a6a00}),d,H.hy-H.hr*.9+e,H.hz+H.hr*.62+.02,[0,PI/2*Math.sign(d),0]));
   [0,1,2].forEach(i=>nol(mk(g,co(.05-i*.012,.14),GL(i?0xfde047:0xf97316,i?0xeab308:0xc2410c,{transparent:true,opacity:.85}),0,H.hy-H.hr*.95+.32+i*.06,H.hz+H.hr*.62+.02,[-PI/2,0,0])));/* 투구 뒤 불꽃 꼬리 */
   mk(g,sp(.17),M(0xf5f5f0),0,-.2,z0-.06,null,[1,1,.9]);mk(g,cy(.07,.07,.26),M(0xcbd5e1),0,.26,z0+.12,[PI/2,0,0]);mk(g,cy(.04,.04,.05),M(0xef4444),0,.26,z0+.27,[PI/2,0,0])},/* 흰 배·산소통 */
  s_hoatzin(g,H,z0){mk(g,sp(.16),M(0xc2692e),0,-.2,z0-.07,null,[1,1,.9]);const ek=H.hr/.15;[-1,1].forEach(s=>mk(g,sp(.05*ek),M(0x38bdf8),s*.08*ek,H.hy-.08*ek,H.hz+.05*ek,null,[1,.5,1]));/* 적갈색 배·파란 맨 얼굴 */
   for(let i=0;i<9;i++){const a=(i-4)*.22;mk(g,co(.03,.26),M(i%2?0xf59e0b:0x92400e),Math.sin(a)*.03,H.hy+.04+Math.sin(a)*.0,H.hz+H.hr+.08,[-.25+a*.0,0,0]).rotation.set(-.3+Math.abs(a)*.3,0,a)}/* 부채꼴 펑크 볏 */
   mk(g,cy(.008,.008,.34),M(0xa16207),.12,H.hy-.2,H.hz-.06,[0,0,PI/2]);[[.0,0xef4444],[.08,0x92400e],[.16,0xfacc15]].forEach(([d,c])=>mk(g,sp(.035),M(c),.02+d,H.hy-.2,H.hz-.06));/* 부리에 문 꼬치 */
   mk(g,hs(.14),M(0x1f2937),0,.24,z0+.26,[-PI/2,0,0]);[[0,0],[.05,.03],[-.05,.02],[.02,-.05]].forEach(([x,y])=>nol(mk(g,sp(.04),GL(0xf97316,0xc2410c),x,.24+y,z0+.27)));[[0,.42],[.05,.55],[-.02,.68]].forEach(([x,z],i)=>nol(mk(g,sp(.05+i*.012),M(0xd1d5db,{transparent:true,opacity:.55}),x,.24,z0+z)))},/* 숯불 화로 + 연기 */
  s_oyster(g,H,z0){mk(g,sp(.19),M(0xfafafa),0,-.1,z0-.08,null,[1,1.25,.85]);/* 흰 배 */eyesBar(g,H,0xeab308,0xf97316,0x7c2d12);
   const hl=new THREE.Group();hl.position.set(0,H.hy+.12,H.hz+.04);g.add(hl);nol(mk(hl,cy(.2,.2,.02,24),GL(0xffd23a,0xd97706,{transparent:true,opacity:.92}),0,0,0,[0,0,0]));
   for(let i=0;i<12;i++){const a=i/12*PI*2;const r=mk(hl,co(.035,i%2?.09:.14),GL(i%2?0xfb923c:0xffd23a,i%2?0xc2410c:0xca8a04),Math.cos(a)*.26,0,Math.sin(a)*.26);r.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(Math.cos(a),0,Math.sin(a)))}/* 머리 뒤 금빛 태양 후광 */
   mk(g,cy(.035,.035,.12),M(0xffffff),0,-.29,z0+.06,[0,0,.3]);mk(g,cy(.02,.02,.03),M(0xf97316),.02,-.29,z0+.13)}};/* 선크림 튜브 */
})();
/* 소품 외곽선: 소품마다 검은 뒷면 껍질(작은 것은 조금 더 두껍게). 빛·투명·가는 선은 뺌 */
const sbOLM=new THREE.MeshBasicMaterial({color:0x141420,side:THREE.BackSide});
function sbOL(x){const L=[];x.traverse(o=>{if(o.isMesh&&!o.userData.nol&&!(o.material&&o.material.transparent))L.push(o)});L.forEach(o=>{if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const s=o.scale,r=o.geometry.boundingSphere.radius*Math.max(s.x,s.y,s.z)||.05,k=Math.max(1.06,Math.min(1.5,1+.016/r)),q=new THREE.Mesh(o.geometry,sbOLM);q.scale.setScalar(k);q.userData.nol=1;q.userData.noStone=1;o.add(q)})}
(function(){const _b=birdMesh3;birdMesh3=function(b,oc){const g=_b(b,oc);try{const f=b&&!b.look&&SBX[b.id];if(f){const hx=HEADX[b.id],z0=.26+(LIFT[b.id]||0),H={hz:hx?hx.hz:z0+.2,hy:hx?hx.hy:-.3,hr:hx?hx.hr:.15},x=new THREE.Group();x.name='sbx';f(x,H,z0);sbOL(x);g.add(x)}}catch(e){console.error(e)}return g}})();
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
  if(b.dive&&!u.dvd&&u.hp<(u.mh||b.hp)*.5){u.dvd=1;if(NEST){/* 🪺 둥지 판: 둥지 쪽으로 급강하 */if(b.t==='A'){const dx=NEST.X-u.x,dy=NEST.Y-u.y,d=Math.hypot(dx,dy)||1,k=Math.min(2.2,d-.8);if(k>0){u.x+=dx/d*k;u.y+=dy/d*k}}}else u.y=Math.min(cellY(ROWS-2),u.y+2.2);if(!S.sim)try{popTxt(u,'급강하!')}catch(e){}}
  if(b.chute){if(u.kbt>0&&!u._kb){u.pcU=S.t+2;if(!S.sim)try{popTxt(u,'낙하산 펼쳐!')}catch(e){}}u._kb=u.kbt>0}
  if(b.mw){u.mwT=(u.mwT??3)-dt;if(u.mwT<=0){u.mwT=6;u.mwU=S.t+1;if(!S.sim)try{popTxt(u,'문워크~')}catch(e){}}}
  if(b.shg){u.sgT=(u.sgT??2)-dt;if(u.sgT<=0){u.sgT=4;let best=null,bd=1.6;for(const o of U2){if(o===u||o.hp<=0||o.sh>0||o.bp.boss)continue;const d=Math.hypot(o.x-u.x,o.y-u.y);if(d<bd){bd=d;best=o}}if(best){best.sh=Math.round((best.mh||best.bp.hp)*.2);if(!S.sim)try{popTxt(best,'태양 보호막!')}catch(e){}}}}}}
(function(){const _t=stgTick;stgTick=function(dt){_t(dt);try{if(S&&S.stg)sbTick(S.stg,S.pl[0],dt)}catch(e){console.error(e)}}})();
