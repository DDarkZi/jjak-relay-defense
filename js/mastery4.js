/* 🌳 v33.5 숙련 나무 새 화면 + 겹치던 특기 바꾸기 (사용자 12-23 '너무 똑같은 것 같아', '디자인 숙련도, 게임의 재미도 잘 살리고')
   - 화면: 속성마다 다른 나무(TH: 잎·가지·땅·하늘), 타워마다 자기 물건이 땅에 놓임. 맨 위 줄 = 지금 할 일. 안 자란 가지는 점선, 고른 가지만 굵고 밝음.
   - 새로 열린 칸은 직접 고를 때까지 '골라요!'(저장 SV.ms.sn[id]=[굵은 가지1 비트, 가지2 비트], 1=특기 2=진화 4=잔가지 8=마무리). 옛 저장(br·pk)은 그대로 씀.
   - 설명 카드의 작은 장면(MS4.pv)은 꼬리표(언제) × 결과(무엇이) 로 저절로 만들어짐. 결과는 설명 글에서 찾고, 틀리면 VB에 이름으로 적음.
   - 끄기 ?ms4=0 (예전 화면·예전 특기) */
const MS4={on:typeof MS3!=='undefined'&&MS3.on&&!/[?&]ms4=0/.test(location.search)};

/* ================= 특기 바꾸기 (v33.5): '뒤로 보내기'·'둘레에 튀기'가 여러 타워에 겹치던 12개를 그 타워만의 행동으로 =================
   쓰는 법: SW[타워]=[[굵은 가지, 층(0 진화 · 2 완성형), 몇째, 그림, [이름,꼬리표,설명,{on,hit,tick,die}]],…]. 자리(저장된 번호)는 그대로라 옛 저장도 그 자리의 새 특기를 가리킴 */
(function(){if(!MS4.on)return;
const {H,live,mu,mt,boss,mh,okT,near,rng,every,cnt,once,say,at,ring,beam,path,isW,adj,adjT,round,goal,top,hurt,stun,mark,move,ent,A,P,hit,pct,boom,late,tw,front,pois,air,isA,cntd}=MS3.X;
const wallsOn=c=>{const o=[],V=new Set([c.t]),Q=[[c.x,c.y]];while(Q.length&&o.length<16){const[x,y]=Q.shift();for(const[a,b]of NBR[y&1]){const X=x+a,Y=y+b,t=Y>=0&&Y<ROWS&&X>=0&&X<COLS&&c.p.grid[Y][X];if(t&&t.bp&&isW(t)&&!V.has(t)){V.add(t);o.push({x:cellX(X,Y),y:cellY(Y)});Q.push([X,Y])}}}return o};
const SW=MS4.SW={
wall:[[1,0,1,'brick',['벽간소음','자리','쿵쿵 소리가 이어 지은 벽을 타고 번져, 줄 끝까지 벽 옆 새가 모두 놀라요',{on(c){const W=wallsOn(c),z=new Set();let a=tw(c);for(const q of W){for(const u of near(c,1.2,q))if(!z.has(u)){z.add(u);stun(u,.7);hit(c,u,1.5)}ring(q.x,q.y,.6)}}}]]],
pylon:[[1,2,0,'send',['참새 새총','모으기','6마리가 앉으면 전깃줄을 새총처럼 당겨, 앉은 새를 앞선 새에게 날려 쾅!',{on(c){if(!cnt(c,'fu',6))return;say(at(c),'새총 장전!');near(c,2.8).filter(u=>air(u)&&u.gr>0).slice(0,3).forEach((v,i)=>late(c,.25+i*.25,()=>{const u=top(live(c.p).filter(q=>q!==v),prg);if(!u)return;beam(v,u,0xfde047);hit(c,v,2);boom(c,{x:u.x,y:u.y},.9,5);say(u,'피융!');msSfx('ms_blast')}))}}]]],
net:[[1,2,0,'scope',['관찰 일기','짝꿍','담아 본 종류는 약점을 적어 둬요. 그 종류 새는 모든 타워에게 30% 더 아파요',{on(c){const u=c.hits.find(q=>q.gr>1.9);if(!u)return;const b=c.st.dia||(c.st.dia=new Set());if(!b.has(u.bp.id)){b.add(u.bp.id);say(u,'약점 발견!');ring(u.x,u.y,.7)}},tick(c){const b=c.st.dia;if(b)for(const u of live(c.p))if(b.has(u.bp.id))mark(u,.3,.5)}}]]],
lava:[[0,0,0,'wave',['간헐천','조종','분화 3초 뒤 새가 가장 많은 곳에서 물기둥이 솟아요. 떴다가 떨어질 때 체력 8%',{on(c){late(c,3,()=>{const u=top(rng(c),q=>near(c,1,q).length);if(!u)return;const q={x:u.x,y:u.y},L=near(c,1,q).concat(u).filter((o,i,a)=>a.indexOf(o)===i&&!isA(o)&&!boss(o)&&!im(o,'kb')&&!(o.fl>0));for(const o of L){o.fl=1.5;o.fsrc='lava';A()}ring(q.x,q.y,1,'fring');say(u,'푸슈욱!');late(c,1.6,()=>{for(const o of L)pct(c,o,.08);if(L[0])ring(L[0].x,L[0].y,.8)})})}}]]],
static:[[1,2,0,'yarn',['털 속에 쏙','모으기','세 번째 찰싹마다 작은 새가 큰 새 털 속에 쏙! 한 마리가 돼요(체력은 반만)',{on(c){if(!cnt(c,'yb',3))return;const L=near(c,1,c.tg).concat(c.tg).filter((o,i,a)=>o.hp>0&&a.indexOf(o)===i).sort((a,b)=>b.hp-a.hp),b=L[0];let n=0;for(const o of L.slice(1))if(n<2&&!boss(o)&&o.hp<b.hp*.7){n++;const v=o.hp;beam(o,b,0xf9a8d4);hurt(c,o,v+1+(o.sh||0));if(!(o.hp>0))b.hp=Math.min(mh(b),b.hp+v*.5)}if(n){ring(b.x,b.y,.7);say(b,'쏙!')}}}]]],
flu:[[1,0,1,'home',['좀비 문지기','함정','좀비 하나가 입구에 눌러앉아, 새로 들어오는 새 5마리를 깨물고 독을 옮겨요',{on(c){if(!every(c,'zg',5))return;const Q=path(c.st,c.p),q=Q[Math.min(2,Q.length-1)];if(!q)return;let n=0;ent(c,{x:q.x,y:q.y,life:16,col:0x7ccf3a,size:.26,r:.7,touch:(u,e)=>{pois(c,u,2);hit(c,u,2);stun(u,.4);say(u,'앙!');if(++n>=5)e.life=0}});say(q.bp?q:at(c),'으어… 출근')}}]]],
flytrap:[[0,0,0,'feather',['퉤! 깃털 뱉기','조준','삼킨 새의 깃털을 가장 튼튼한 새에게 퉤! 큰 새를 삼킬수록 더 아파요',{on(c){const v=c.hits.find(q=>!(q.hp>0)),d=v?mh(v)*.6:P(c,c.tg,2);late(c,.6,()=>{const u=top(live(c.p),q=>q.hp);if(!u)return;beam(tw(c),u,0xffffff);hurt(c,u,Math.min(d,mh(u)*(boss(u)?.03:.35)));say(u,'퉤!')})}}]],
 [1,0,1,'heart',['찜해 둔 간식','조준','멀리서 맞은 새에게 침을 발라 찜! 체력 25% 아래면 어디 있든 혀가 날아가 꿀꺽',{hit(c){const u=c.tg;if(u.hp>0&&H(u.x-c.cx,u.y-c.cy)>1.6&&!boss(u)&&once(u,'zmS',1e9)){mu(u).zm=c.t;say(u,'찜!')}},tick(c){for(const u of live(c.p))if(u.m2&&u.m2.zm===c.t&&u.hp<mh(u)*.25){u.m2.zm=null;beam(tw(c),u,0xf472b6,.3);hurt(c,u,u.hp+1+(u.sh||0));say(u,'꿀꺽')}}}]]],
whiteout:[[0,0,1,'drop',['빨대 꽂기','모으기','섞고 나서 앞선 새에게 빨대를 꽂아 3초 동안 쪽쪽! 빤 만큼 다음 섞기가 빨라져요',{on(c){const u=front(c);if(!u)return;say(u,'쪼옥~');for(let i=1;i<7;i++)late(c,i*.5,()=>{if(!(u.hp>0))return;hit(c,u,.9);beam(u,tw(c),0xfbcfe8);const m=mt(c);if(m.mx!=null)m.mx-=.4})}}]]],
miasma:[[1,0,0,'swords',['너지? 너지!','조종','방귀 뀐 새 곁의 새들이 서로 범인이라며 콕콕! 2초마다 둘 다 체력 3%를 잃어요',{on(c,L){if(L.length<2||!every(c,'aw',2))return;const Q=L.slice(0,6);for(let i=0;i+1<Q.length;i+=2){const a=Q[i],b=Q[i+1];pct(c,a,.03);pct(c,b,.03);beam(a,b,0xfca5a5);say(a,i?'아니거든!':'너지?')}}}]]],
skunk:[[1,2,0,'cloud',['먼지구름 싸움판','모으기','8번 부딪히면 먼지구름이 펑! 3초 동안 둘레 새가 빨려 들어 투닥투닥 싸워요',{on(c,L){if(!cnt(c,'bz',8))return;const a=L[0]||c.tg;if(!a)return;const q={x:a.x,y:a.y};say(a,'투닥투닥!');for(let i=0;i<6;i++)late(c,.05+i*.5,()=>{for(const o of near(c,1.7,q).slice(0,6)){if(!boss(o)&&H(o.x-q.x,o.y-q.y)>.5)move(o,q.x,q.y);hit(c,o,.8)}ring(q.x,q.y,1)})}}]]],
frost:[[1,0,0,'gift',['땡 폭탄 돌리기','연쇄','땡! 하고 터진 힘이 아직 언 새에게 넘어가 쌓여요. 다음 땡!은 훨씬 커져요',{on(c,L){const u=L[0];if(!u)return;const o=top(live(c.p).filter(q=>q!==u&&q.stun>0&&q.m2&&q.m2.wt!=null),q=>-H(q.x-u.x,q.y-u.y));if(o){o.m2.wt+=P(c,o,4);A();beam(u,o,0x67e8f9);say(o,'넘겨!')}else hit(c,u,.6)}}]]]};
for(const id in SW)for(const[s,r,j,ic,e]of SW[id]){const D=MS_D[id],o=D&&D.tr&&D.tr[s].r[r][j];if(!o)continue;Object.assign(o,{n:e[0],g:e[1],d:e[2],h:cntd(o.key,e[3])});const R=MS3.IE[id].split('|').map(q=>q.split(','));R[s][r===2?3:j+1]=ic;MS3.IE[id]=R.join('|');delete MS3.IM[id]}
})();

/* ================= 나무 화면 ================= */
(function(){if(!MS4.on)return;
let HT=464;const Y=[354,280,206,132],TOP=50,BH4=478,LV=[3,6,9,12],LAST=4,ROW=['특기','진화','잔가지','마무리'];
/* 속성 테마: sky 하늘, bk 고른 가지 색, bl 그 밝은 줄, br 다른 가지 색, lf 잎 그림, fall 떠다니는 것, gd 땅 [바탕, 윗줄] */
const TH={
base:{fs:'#ff8f4a,#ffc861 46%,#fff0a8',sky:'#1d2c5e,#35597f 48%,#6fa36f',bk:'#a5632c',bl:'#e9a75c',br:'#7a4a24',gd:['#2f8a4c','#5cc46f'],an:'fall'},
fire:{fs:'#c3270f,#ff8a1f 44%,#ffe27a',sky:'#2a0d1c,#7a2320 50%,#e8772e',bk:'#5a2c22',bl:'#ff9d3c',br:'#4a2820',gd:['#4b2420','#ff7a2f'],an:'rise'},
ice:{fs:'#3b2f9e,#3fb8d8 40%,#d9fff4',sky:'#142a5c,#3a78b4 52%,#b9e4f7',bk:'#5aaede',bl:'#e4f8ff',br:'#4a86b8',gd:['#d8f0fb','#ffffff'],an:'fall'},
thunder:{fs:'#3a1fb0,#8c5bff 46%,#ffe98a',sky:'#15123a,#3b3483 50%,#8a7bd0',bk:'#4a4f78',bl:'#ffe14d',br:'#474a6c',gd:['#3a3d5c','#767bb0'],an:'flash'},
wind:{fs:'#1aa0c9,#7fe6d0 46%,#fff6bd',sky:'#0e3b54,#2e8a92 52%,#a9e6cf',bk:'#4c8f74',bl:'#c9ffe6',br:'#3f7a68',gd:['#3fa27e','#8fe8bd'],an:'side'},
dark:{fs:'#5a1c8c,#d05ab8 46%,#e4f59a',sky:'#1c1036,#4b2a6e 50%,#6d8a3a',bk:'#6a3f8f',bl:'#c79bff',br:'#533472',gd:['#46612a','#a6d846'],an:'bub'}};
const CL='M20 64C6 66-2 52 7 42-2 28 12 14 27 18 34 2 60 1 68 14 84 8 100 22 92 36 104 48 95 64 80 61 70 70 58 68 50 62 40 70 28 70 20 64z';
const LEAF={
base:`<path d="${CL}" fill="#3aa35a"/><path d="M22 30c6-9 16-9 21-4M52 20c7-6 15-4 18 2M70 40c6-4 13-2 15 3" stroke="#a6eda0" stroke-width="5" fill="none"/>`,
fire:'<path d="M22 68C2 60 2 36 18 24c0 10 6 12 10 8C28 18 38 10 48 2c-2 12 6 18 14 22 4-6 4-10 2-16 14 8 14 20 12 26 6 0 8-4 8-10 14 14 14 36-6 44z" fill="#f0561d"/><path d="M34 68c-12-8-8-22 2-30 2 8 6 8 8 4 2-8 6-12 10-16 0 12 14 16 16 28 1 7-2 12-6 14z" fill="#ffd23f" stroke="none"/>',
ice:'<path d="M50 2l11 24 20-14-5 25 23 0-17 27H18L1 37l23 0-5-25 20 14z" fill="#9adcff"/><path d="M50 2l0 62M61 26L50 50 39 26M81 12L62 62M19 12l19 50" stroke="#f2fcff" stroke-width="3" fill="none"/>',
thunder:`<path d="${CL}" fill="#6a68c4"/><path d="M22 30c6-9 16-9 21-4M52 20c7-6 15-4 18 2" stroke="#b9b7ff" stroke-width="5" fill="none"/><path d="M84 40L68 60h9l-5 14 19-21h-9l6-13zM16 42L6 58h7l-4 13 16-18h-8l6-11z" fill="#ffe14d"/>`,
wind:'<path d="M8 50C-4 36 10 20 26 26 28 6 60 2 68 20 86 12 102 30 92 44 96 58 82 66 70 62 60 70 44 70 38 62 26 70 8 64 8 50z" fill="#7fe0c0"/><path d="M14 44c14 8 34 2 34-9 0-8-11-9-13-2M54 52c12 6 32 0 32-11 0-8-11-9-13-2" stroke="#fff" stroke-width="4.5" fill="none"/>',
dark:'<path d="M38 40h24l5 28c-10 5-24 5-34 0z" fill="#e6d7f5"/><path d="M3 46C2 18 26 2 50 2s48 16 47 44c-10 9-84 9-94 0z" fill="#8d4fd6"/><circle cx="28" cy="27" r="8" fill="#c8f25a"/><circle cx="58" cy="17" r="7" fill="#c8f25a"/><circle cx="76" cy="36" r="7" fill="#c8f25a"/><circle cx="48" cy="38" r="5" fill="#c8f25a"/>'};
/* 먼 배경: 속성마다 한 장 */
const BG={
base:'<path d="M0 330q70-70 150-24t210-44v162H0z" fill="#3f7d63"/><path d="M0 356q90-40 190-12t170-16v96H0z" fill="#38915a"/>',
fire:'<path d="M-10 424L82 214q28-12 58 0l92 210z" fill="#4d1a1e"/><path d="M82 214q28 16 58 0l10 24-14 26-10-22-14 46-14-40-12 22z" fill="#ffb03a"/><path d="M200 424l74-128q18-8 34 0l72 128z" fill="#5f2020"/>',
ice:'<path d="M-20 424L70 226l98 198z" fill="#6aa9d6"/><path d="M70 226l-26 58 16-8 10 16 12-16 18 10z" fill="#fff"/><path d="M130 424l128-226 128 226z" fill="#82bfe6"/><path d="M258 198l-36 64 18-8 16 18 16-20 22 12z" fill="#fff"/>',
thunder:'<path d="M0 424V330h34v-34h40v50h36v-26h44v40h52v-64h36v44h40v-26h42v34h36v76z" fill="#2a2760"/><path d="M44 306h8v8h-8zM58 322h8v8h-8zM218 306h8v8h-8zM296 332h8v8h-8zM124 334h8v8h-8z" fill="#ffe14d"/><path d="M300 40l-26 48h16l-14 44 44-58h-18l20-34z" fill="#ffe14d" opacity=".55"/>',
wind:'<path d="M0 340q60-60 130-20t120-20 110 0v124H0z" fill="#3b9c8c"/><path d="M12 110h70c18 0 18-26 2-26-10 0-12 10-6 14M250 176h70c18 0 18-26 2-26-10 0-12 10-6 14M30 250h50c14 0 14-20 2-20" stroke="#e6fff6" stroke-width="5" opacity=".4" fill="none"/>',
dark:'<path d="M26 424V270l-20-24 6-4 18 18 4-30 6 0-2 44 20-22 5 4-24 34v134zM320 424V292l-24-26 5-4 20 20 2-34 6 0 0 40 18-18 5 4-20 26v126z" fill="#2c1a48"/><path d="M0 366q90-36 180-10t180-12v80H0z" fill="#3d5a2c"/>'};
const els=id=>{const b=TB[id],e=(b.tech?[b.tech]:typeof elOf==='function'?elOf(b):[]).filter(k=>TH[k]);return e.length?e:['base']};
const defs=()=>{if(document.getElementById('m4defs'))return;const d=document.createElement('div');d.id='m4defs';d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';d.innerHTML=`<svg width="0" height="0">${Object.keys(LEAF).map(k=>`<symbol id="m4l-${k}" viewBox="-4 -4 108 80">${LEAF[k]}</symbol>`).join('')}</svg>`;document.body.append(d)};
const leaf=(k,x,y,w,c)=>`<svg class="m4l ${c||''}" style="left:${x}%;top:${y}px;width:${w}px;height:${w*.74}px" stroke="#000" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><use href="#m4l-${k}"/></svg>`;
/* 가지 길: 천둥은 꺾인 전선, 바람은 크게 휜 줄기 */
const P=(k,x1,y1,x2,y2)=>{const m=(y1+y2)/2;if(k==='thunder'){const dx=(x2-x1);return`M${x1} ${y1}L${x1+dx*.25} ${m+6}L${x1+dx*.55+(dx<0?3:-3)} ${m+2}L${x1+dx*.72} ${m-10}L${x2} ${y2}`}if(k==='wind')return`M${x1} ${y1}C${x1+(x2>=x1?-7:7)} ${m+8} ${x2+(x2>=x1?7:-7)} ${m-8} ${x2} ${y2}`;return`M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`};
const ic=(id,o,c)=>`<i class="m4i ${c||''}" style="--tg:${MS_TAG[o.g]||'#a5b4fc'}">${si(MS3.ic(id,o))}</i>`;

/* ---------- 직접 골랐는지 기억 ---------- */
const seen=MS4.seen=(id,L)=>{const sv=msSV();sv.sn=sv.sn||{};let a=sv.sn[id];if(!Array.isArray(a)){const n=sv.br&&sv.br[id]||sv.pk[id]?LV.reduce((m,l,i)=>L>=l?m|1<<i:m,0):0;a=sv.sn[id]=[n,n]}return a};
MS4.todo=id=>{const L=msLv(id);if(L<3)return[];const a=seen(id,L)[MS3.br(id)[0]]|0;return[0,1,2,3].filter(r=>L>=LV[r]&&!(a&1<<r))};
const _pick=MS3.pick;MS3.pick=function(id,row,s,j){const a=seen(id,msLv(id));_pick(id,row,s,j);a[s]=a[s]|1|1<<row;svSave()};

/* ---------- 작은 장면: 꼬리표 × 결과 ---------- */
/* 글로 못 찾거나 틀리는 것만 이름으로: me=타워가 커짐 */const VB={};for(const[k,v]of Object.entries({'hit':'일출,니트 벗기,문 앞 대기,폭탄 소포,대피 훈련,얼음 거울,블랙아웃,퉤! 깃털 뱉기,너지? 너지!,자기 방귀에 취함,스며든 초장,코가 뻥,파리 떼,과부하 방전,떼어 낼 때 따끔,벽쿵','pois':'배탈,초장 온천,녹은 국물,대유행','stop':'시식 코너,벽간소음,배달 사고,끈적한 초장','freeze':'젖은 양말,다 같이 얼음,빙수 한 그릇,급속 냉동','pull':'온기 나누기,케첩 찍먹,온 가족 이사,먼지구름 싸움판','mark':'냉방병,초장 찍먹,케첩 추가,케첩 튀기,케첩 리필,한 상자 이사,레이저 포인터,민원 접수','up':'방울 합체,방울 잔치','back':'뒤로 배달,마라 중독','burn':'과열,모닥불,눈덩이 불덩이,대분화,분화 주기,불꽃 행진','me':'길어지는 혀,맵기 단계,새 콘 주세요,새벽 출근,야근,몰래 저장,녹기 전에,낮과 밤,점점 커져요,오늘은 맑음,먹성 폭발,쌈짓돈 자랑,화났다!,빨대 꽂기','fast':'삐- 경보,첫 파도 타기,막판 스퍼트,막타 신난다'}))v.split(',').forEach(n=>VB[n]=k);MS4.VB=VB;
const VR=[['eat',/꿀꺽|삼켜|삼키|한입/],['merge',/한 마리로|한 마리가 돼|합쳐/],['coin',/\d+G|돈을|용돈|배송비/],['freeze',/얼어|얼음!|꽁꽁|얼려|냉동|빙판|바닥이 얼/],['burn',/불이|불붙|불바다|불똥|불씨|불기둥|뜨거|타요|태워/],['back',/뒤로|되돌|돌려보|되돌아|입구로|물러|밀어|밀며|반송|뒷걸음/],['pull',/한곳|모여들|한자리|끌려|끌어|달라붙|한 덩어리|옮겨 쏟|옆에 잘못|뒤바|자리를 바꿔/],['up',/떴다|물방울에|떠 있|방울에|떠올라|솟구|공중에/],['fall',/땅으로|내려앉|내려와|땅에|못 날아/],['fast',/빨리|빨라|바로 한 번 더|바로 또|한 발씩 쏴|바로 그 새/],['pois',/독이|독을|독감|독가스|냄새|초장|방귀/],['stop',/멈|기절|느려|느리|잠들|발목|발을|못 일어|쉬어요|미끄러/],['mark',/더 아파|노려|더 아프|수배|약점/]];
const verb=(o,d)=>VB[o.n]||(VR.find(q=>q[1].test(d))||['hit'])[0];MS4.verb=verb;
const GI={자리:'z',짝꿍:'f',조준:'a',모으기:'c',함정:'t',조종:'s',연쇄:'n',돈:'g',위험:'r',한방:'d'},VI={burn:'fire',freeze:'icecube',pois:'poison',stop:'zzz',coin:'gold',mark:'target',up:'bubble',fast:'bolt',me:'up',hit:'boom',merge:'plus',eat:'fork'};
MS4.pv=(id,o,d)=>{const g=o?GI[o.g]||'s':'d',v=o?verb(o,d):/뒤로|밀어/.test(d)?'back':/땅으로/.test(d)?'fall':/꽁꽁|얼음 바닥/.test(d)?'freeze':/골드/.test(d)?'coin':'hit',k=o?MS3.ic(id,o):'crown',img=msShotT(id),B=(i,b)=>`<i class="b b${i}">${si(b)}<u>${v==='coin'?`<em>+G</em>`:VI[v]?si(VI[v]):''}</u></i>`;
 return`<div class="m4pv g-${g} v-${v}" aria-hidden="true"><s></s><i class="rg"></i>${img?`<img src="${img}" alt="">`:''}${g==='f'?`<i class="fr">${si('tower')}</i>`:''}${g==='c'?'<i class="ch"><b></b><b></b><b></b></i>':''}${g==='n'?'<i class="ln"></i>':''}<i class="p4">${si(k)}</i>${B(1,v==='fall'?'bird':'chick')}${B(2,'chick')}${B(3,'chick')}</div>`};

/* ---------- 그리기 ---------- */
const DY={base:0,fire:-15,ice:-9,thunder:-2,wind:-1,dark:-13};
const EX=[21,59],BX=[13.5,40.5,67.5],rows=[null,EX,BX,BX],CX=40,OX=91,fm=(a,b)=>typeof MSC!=='undefined'&&MSC.on?`${si('cards')}<b>${a}장</b> 더`:`${a} 더`;
MS3.sky=function(id,L,row,fresh,pv){defs();const D=MS_D[id],b=MS3.br(id),s=b[0],my=b[1+s],t=D.tr[s],ot=D.tr[1-s],fl=x=>s?100-x:x,E=els(id),k0=E[0],k1=E[1]||k0,K=TH[k0],G=TH[k1],full=L>=MS_MAX,td=MS4.todo(id),nx=LV.find(l=>L<l)||(full?0:MS_MAX);
 /* 먼 칸(이름 없는 봉오리)은 촘촘히: 낮은 레벨일수록 나무가 작음 */
 [2,1,0].forEach(r=>{Y[r]=Y[r+1]+(L<LV[r+1]&&LV[r+1]!==nx?56:LV[r+1]===nx?88:74)});HT=Y[0]+142;
 const st=(r,j)=>L<LV[r]?'lk':j===(r?my[r-1]:s)&&!td.includes(r)?'on':'op',br=[],base=HT-66,gr=MS4.gr;let nd='',lf='';
 const B=(x1,y1,x2,y2,k,r)=>br.push([P(r%2&&k1!==k0?k1:k0,x1,y1,x2,y2),k,r]);
 /* 다른 굵은 가지: 어둡게 한 줄 + 잎 3뭉치 */
 B(fl(CX),base,fl(OX),Y[1]+96,L>=3?'oo':'ol',0);[2,3].forEach(r=>{const g=L>=LV[r];if(g)B(fl(OX),r===2?Y[1]-10:Y[r-1],fl(OX),Y[r]+10,'o',0);if(g)lf+=leaf(r%2?k1:k0,fl(OX),Y[r]+6,58-r*5,'sd')});
 let px=fl(CX);const sg=[];[1,2,3].forEach(r=>{const X=rows[r].map(fl);if(L>=LV[r])X.forEach((x,j)=>sg.push([px,Y[r-1],x,Y[r],st(r,j),r]));else if(LV[r]===nx)sg.push([px,Y[r-1]-20,Math.max(Math.min(...X),Math.min(px,Math.max(...X))),Y[r]+44,'lk',r]);px=X[my[r-1]]});
 B(fl(CX),base,fl(CX),Y[0],L>=3?(td.includes(0)?'op':'on'):'lk',0);sg.forEach(q=>B(...q));if(L>=12)B(px,Y[3],50,TOP+8,full?'on':'lk',4);
 if(L>=3)lf+=leaf(k0,fl(CX),Y[0]+DY[k0],108,td.includes(0)?'op':'on');[1,2,3].forEach(r=>rows[r].forEach((x,j)=>{const q=st(r,j);if(q!=='lk')lf+=leaf(r%2?k1:k0,fl(x),Y[r]+DY[r%2?k1:k0]*(q==='on'?1:.7),q==='on'?108:72,q+(gr===r&&q==='on'?' gr':''))}));if(full)lf+=leaf(k0,33,TOP+16,112,'on')+leaf(k1,67,TOP+16,112,'on')+leaf(k0,50,TOP+8,150,'on');
 const node=(o,r,j,x)=>{const q=st(r,j),w=td.includes(r),fr=q==='lk'&&LV[r]!==nx&&!(row===r&&pv===j);return`<button class="m3n m4n ${q}${q==='on'?' pk':q==='lk'?' lk':''}${o.fin?' fin':''}${r===0?' stm':''}${td[0]===r?' new':''}${fr?' far':''}${row===r&&(pv==null?(r?my[r-1]:s):pv)===j?' cur':''}${gr===r&&q==='on'?' gr':''}" style="left:${x}%;top:${Y[r]}px;--tg:${MS_TAG[o.g]}" data-r="${r}" data-j="${j}" aria-label="${o.n}${q==='on'?' 고름':q==='lk'?` 잠김 Lv${LV[r]}`:' 고를 수 있음'}">${ic(id,o)}${q==='on'?`<b class="m4k">${si('check')}</b>`:''}${fr?'':`<span>${o.n}</span>`}</button>`};
 nd+=node(t.s,0,s,fl(CX));[1,2,3].forEach(r=>t.r[r-1].forEach((o,j)=>nd+=node(o,r,j,fl(rows[r][j]))));
 /* 다음에 열릴 칸은 판 하나로 묶음(점선이 이름을 가로지르지 않게) */
 {const r=LV.indexOf(nx);if(r>=0){const X=(r===0?[CX]:r===1?EX:[...BX,82]).map(fl),w=r===1?16:12,a=Math.min(...X)-w,z=Math.max(...X)+w;nd=`<i class="m4nx" style="left:${Math.max(1,a)}%;width:${Math.min(99,z)-Math.max(1,a)}%;top:${Y[r]-33}px"></i>`+nd}}
 LV.forEach((l,r)=>nd+=`<em class="m4v${L>=l?' on':l===nx?' nx':''}${td[0]===r?' td':''}" style="top:${Y[r]}px;left:${fl(78)}%">${L>=l?'':si('lock')}Lv${l}</em>`);
 nd+=`<button class="m3s m4s${td.includes(0)?' new':''}" style="${s?'left':'right'}:0;top:${Y[1]+22}px" data-s="${1-s}" aria-label="${ot.s.n} 가지로 바꾸기"><u>다른 가지</u>${ic(id,ot.s)}<b>${ot.s.n}</b><small>${L<3?'구경하기':td.includes(0)?'고르기':'바꾸기'}</small></button>`;
 nd+=`<button class="m3n m4n aw ${full?'on pk':'lk'}${row===LAST?' cur':''}" style="left:50%;top:${TOP}px;--tg:#ffd23f" data-r="4"><i class="m4i">${si('crown')}</i>${full?`<b class="m4k">${si('check')}</b>`:''}<span>${full?'':si('lock')}각성: ${D.aw.n}</span></button>`;
 /* 땅에 놓인 이 타워의 물건 */
 const its=[...new Set([MS3.ic(id,D.tr[0].s),MS3.ic(id,D.tr[1].s),MS3.ic(id,D.tr[s].r[0][my[0]])])];const gi=its.map((q,i)=>`<i class="m4o" style="left:${fl([15,62,76][i])}%;bottom:${[9,12,3][i]}px;--r:${[-14,10,18][i]}deg">${si(q)}</i>`).join('');
 const pa=(full?[...Array(14).keys()]:[]).map(i=>`<i class="m4d" style="left:${4+i*7}%;animation-delay:${-(i*37%14)*.56}s;--k:${['#ffd23f','#fff','#ff8fa3','#7dd3fc'][i%4]}"></i>`).join('')/* v37 축하 때 떨어지던 특기 그림이 칸 뒤에 반쯤 가려져 '오류처럼' 보였음(제미나이 둘 다) → 작은 색종이 */+[...Array(7)].map((_,i)=>`<i class="m4a ${K.an}" style="left:${4+i*14.5}%;top:${20+(i*97)%300}px;animation-delay:${-i*.9}s"></i>`).join('');
 /* 맨 위 줄: 지금 할 일 */
 const have=(msSV().xp[id]||0),n0=msNeed(L),n1=msNeed(Math.min(MS_MAX,L+1)),tg=nx?msNeed(nx):0,f0=nx?msNeed(LV.concat(MS_MAX)[LV.concat(MS_MAX).indexOf(nx)-1]||0):0,pc=nx?Math.max(3,Math.min(100,Math.round((have-f0)/(tg-f0)*100))):100,left=Math.max(1,Math.ceil(tg-have));
 const go=td.length?`<div class="m4g do"><b class="lv">Lv${L}</b><div><b>${ROW[td[0]]}를 하나 골라요!</b><small>${td.length>1?`고를 칸 ${td.length}개 · `:''}반짝이는 그림을 눌러요</small></div>${si('hand')}</div>`:full?`<div class="m4g fu">${si('trophy')}<div><b>${D.t}</b><small>'${t.r[2][my[2]].n}' 나무를 다 키웠어요!</small></div>${si('trophy')}</div>`:`<div class="m4g"><b class="lv">Lv${L}</b><div><b>다음 Lv${nx} ${nx===MS_MAX?'각성':ROW[LV.indexOf(nx)]}</b><span><i style="width:${pc}%"></i></span></div><em>${fm(left)}</em></div>`;
 /* 설명 카드 */
 const j=row?(pv==null?my[row-1]:pv):pv==null?s:pv,o=row===LAST?null:row?t.r[row-1][j]:D.tr[j].s,lk=row===LAST?!full:L<LV[row],need=row===LAST?MS_MAX:LV[row],ds=o?msDesc(o):msAwDesc(D.aw);
 const dt=`<div class="m4c${lk?' lk':''}" style="--tg:${o?MS_TAG[o.g]:'#ffd23f'}">${MS4.pv(id,o,ds)}<div><b>${o?o.n:D.aw.n}</b><p><u class="tg">${o?o.g:'각성'}</u>${o&&o.fin?'<u>완성형</u>':''}${lk?`<u class="no">${si('lock')} Lv${need}에 열려요</u>`:row<LAST&&!td.includes(row)?`<u class="ok">${si('check')} 고름</u>`:''}</p><small>${ds}</small></div></div><small class="m4f">${si('tip')} 그림을 누르면 바로 바뀌어요. 언제든 무료!</small>`;
 const col=TB[id].col!=null?'#'+TB[id].col.toString(16).padStart(6,'0'):'#a78bfa',img=msShotT(id,1)||msShotT(id),O=['ol','oo','o','lk','op','on'],svg=O.map(k=>br.filter(q=>q[1]===k).map(q=>`<path d="${q[0]}" class="m4x ${k}"/>`).join('')+br.filter(q=>q[1]===k).map(q=>`<path d="${q[0]}" class="m4b ${k}${q[2]===gr?' gr':''}"/>`).join('')+(k==='on'?br.filter(q=>q[1]===k).map(q=>`<path d="${q[0]}" class="m4h${q[2]===gr?' gr':''}"/>`).join(''):'')).join('');
 return`<div class="msf m2 m3 m4 e-${k0}" style="--tw:${col};--bk:${K.bk};--bl:${K.bl};--bo:${K.br}">${go}<div class="msky m3t m4t${fresh?' anim':''}${full?' full':''}" style="height:${HT}px;background:linear-gradient(${full?K.fs:K.sky})"><svg class="m4w" viewBox="0 0 360 ${BH4}" preserveAspectRatio="xMidYMax slice">${BG[k0]}<ellipse cx="180" cy="${BH4+34}" rx="250" ry="86" fill="${G.gd[1]}" stroke="#000" stroke-width="3"/><ellipse cx="180" cy="${BH4+44}" rx="250" ry="86" fill="${G.gd[0]}"/></svg>${full?'<i class="m4r"></i>':''}${pa}<svg class="m4z" viewBox="0 0 100 ${HT}" preserveAspectRatio="none">${svg}</svg>${lf}${gi}${img?`<img class="m3p m4p" src="${img}" alt="" style="left:${fl(CX)}%">${full?`<i class="m4kr" style="left:${fl(CX)}%">${si('star')}${si('star')}${si('star')}</i>`:''}`:''}${nd}</div><div class="msdt m3dt m4dt">${dt}</div></div>`};
/* ---------- 누르기 ---------- */
let PV=null;msSky=function(id,L,sel,fresh){const td=MS4.todo(id);if(fresh)sel=td.length?td[0]:L>=MS_MAX?LAST:Math.max(0,LV.filter(l=>L>=l).length-1);return MS3.sky(id,L,sel==null?0:sel,fresh,PV)};
const _t=msTab;msTab=function(box,open,sel){const r=_t(box,open,sel);
 box.querySelectorAll('.msc').forEach(c=>{const e=c.querySelector('.msh em');if(e&&MS4.todo(c.dataset.id).length)e.insertAdjacentHTML('beforebegin','<i class="m4q">골라요!</i>')});
 const go=(id,row,j)=>{const L=msLv(id),s=MS3.br(id)[0],ok=row<LAST&&L>=LV[row];if(ok){MS3.pick(id,row,row?s:j,j);try{sfx('buy')}catch(e){}}PV=ok||row===LAST?null:j;MS4.gr=ok?row:null;const y=box.scrollTop;try{msTab(box,id,row)}finally{PV=null;MS4.gr=null}box.scrollTop=y};
 box.querySelectorAll('.m4 button').forEach(b=>b.onclick=e=>{e.stopPropagation();const id=b.closest('.msc').dataset.id;if(b.dataset.s!=null){const s=+b.dataset.s;if(msLv(id)>=3)go(id,0,s);else{const q=MS3.br(id).slice();q[0]=s;SV.ms.br[id]=q;svSave();const y=box.scrollTop;msTab(box,id,0);box.scrollTop=y}return}go(id,+b.dataset.r,+b.dataset.j)});
 if(open&&sel==null){const k=box.querySelector('.m4');if(k)setTimeout(()=>{try{box.scrollTop+=k.getBoundingClientRect().top-box.getBoundingClientRect().top-2}catch(e){}},45)}return r}
})();
