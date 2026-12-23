/* 🎨 v35 아이콘 그림(사용자 12-24 '홈 화면 아이콘 느낌이 너무 좋은데 다른 곳은 이모티콘만 쓰고 속성 마크도 허접'): si('키')가 납작한 SVG 대신 칠한 그림을 씀.
   - 그림은 assets/ui/icons/{big,small}.webp 두 장. 본 tools/icon/icons.js → 만드는 법 .claude/skills/jjak-icon/SKILL.md
   - 28px 이상이면 큰 그림(얼굴·명암), 그보다 작으면 따로 그린 간단판(요소 하나·큰 눈과 부리)을 CSS 컨테이너 크기로 저절로 고름
   - 그림이 다 읽힐 때까지, 또는 못 읽으면 옛 SVG(js/stgicon.js)가 그대로 보임. 단추 기호(닫기·재생·뒤로 등)와 표에 없는 키도 옛 SVG. 끄기 ?ico=0 */
const IA={on:!/[?&]ico=0/.test(location.search),rdy:false,n:10,nb:101,K:/*KEYS*/{fire:0,ice:1,bolt:2,wind:3,poison:4,cb_steam:5,cb_plasma:6,cb_firestorm:7,cb_pyre:8,cb_aurora:9,cb_whiteout:10,cb_frostbane:11,cb_tempest:12,cb_venomvolt:13,cb_miasma:14,feather:15,gold:16,money:17,heart:18,star:19,gift:20,card:21,cards:22,trophy:23,crown:24,boss:25,goal:26,egg:27,nest:28,time:29,shield:30,tower:31,orb:32,lab:33,scope:34,bird:35,tip:36,camera:37,medal:38,sun:39,chick:40,crow:41,robot:42,shop:43,home:44,owl:45,fast:46,hard:47,air:48,w_gold:49,w_inc:50,w_dmg:51,w_air:52,w_grd:53,w_heal:54,w_kill:55,w_free:56,w_dmg2:57,w_inc2:58,w_luck:59,heartb:60,star0:61,book:62,map:63,lock:64,unlock:65,skull:66,dice:67,wave:68,gem:69,swords:70,warn:71,call:72,sparkle:73,boom:74,hammer:75,sound:76,mute:77,build:78,party:79,clip:80,w_boss:81,w_intr:82,eye:83,siren:84,megaphone:85,flag:86,plug:87,dead:88,win:89,moon:90,gear:91,music:92,trash:93,swarm:94,globe:95,paint:96,battery:97,bdown:98,vs8:99,hay:100,firework:101,zzz:102,hand:103,net:104,mat:105,mine:106,yarn:107,cloudr:108,tongue:109,icecube:110,bowl:111,pot:112,popcorn:113,cone:114,dino:115,brick:116,acorn:117,bomb:118,cloud:119,fried:120,shell:121,drop:122,sock:123,bubble:124,rock:125,chili:126,link:127,crate:128,fan:129,shaved:130,toilet:131,bottle:132,potato:133,rocket:134,paw:135,fork:136,fail:137,plaza:138,keg:139,rod:140,mirror:141,ch1:142,ch2:143,ch3:144,ch4:145,ch5:146,ch6:147,ch7:148,ch8:149,ch9:150,ch10:151,ch11:152,ch12:153,ch13:154,ch14:155,ch15:156}/*KEYSEND*/,A:{target:'goal',tornado:'wind',nestx:'hammer'},svg:si};
(function(){if(!IA.on)return;const K=IA.K,TKN={fire:'🔥',ice:'❄',thunder:'⚡',wind:'🌪',dark:'☠'};
 /* 큰 판엔 앞의 nb개만, 나머지(숙련 나무·챕터)는 작은 판 하나로 */IA.rows=[IA.nb,Object.keys(K).length].map(c=>Math.ceil(c/IA.n));
 const pos=i=>{const c=i%IA.n,r=Math.floor(i/IA.n),y=q=>(r/(IA.rows[q]-1)*100).toFixed(3);return `--x:${(c/(IA.n-1)*100).toFixed(3)}%;--y:${y(1)}%`+(i<IA.nb?`;--Y:${y(0)}%`:'')};
 IA.has=k=>K[IA.A[k]||k]!==undefined;
 si=function(k,c){const i=K[IA.A[k]||k];if(i===undefined)return IA.svg(k,c);return `<ic-a class="si ia${i<IA.nb?'':' is'}${c?' '+c:''}" style="${pos(i)}" aria-hidden="true"><ic-b></ic-b>${IA.rdy?'':IA.svg(k)}</ic-a>`};
 /* 새 키의 옛 그림(못 읽었을 때) */
 const old={crow:'chick'};Object.keys(K).forEach(k=>{if(!SI[k])SI[k]=SI[old[k]]||''});
 [['steam','fire'],['plasma','bolt'],['firestorm','fire'],['pyre','fire'],['aurora','bolt'],['whiteout','ice'],['frostbane','ice'],['tempest','bolt'],['venomvolt','poison'],['miasma','wind']].forEach(([k,o])=>{SI['cb_'+k]=SI[o]});
 if(typeof EMAP!=='undefined'){EMAP['☠']='poison'}
 const D='assets/ui/icons/',V='?v=88a1f400',st=document.createElement('style');st.id='iaCss';
/* contain:layout: 숙련 나무처럼 .si를 position:static으로 바꾸는 곳에서도 그림이 제 칸 안에 머묾 */
 st.textContent=`ic-a.ia{display:inline-block;container-type:size;contain:layout;position:relative}ic-a.ia>ic-b{display:none;position:absolute;inset:-3%;background:url(${D}small.webp${V}) var(--x) var(--y)/${IA.n*100}% ${IA.rows[1]*100}% no-repeat}
@container (min-width:27.5px){ic-a.ia:not(.is)>ic-b{background:url(${D}big.webp${V}) var(--x) var(--Y)/${IA.n*100}% ${IA.rows[0]*100}% no-repeat}}
ic-a.ia>svg.si{position:absolute;inset:0;width:100%!important;height:100%!important;margin:0!important;vertical-align:0}
.iar ic-a.ia>ic-b{display:block}.iar ic-a.ia>svg.si{display:none}`;document.head.appendChild(st);
 /* 먼저 읽힌 화면(설명서 등)의 옛 그림도 새 그림으로 */
 IA.conv=()=>{const t=document.createElement('div'),m={};for(const k in K)if(SI[k]&&!/^(w_|cb_)/.test(k)){t.innerHTML=IA.svg(k);const h=t.firstChild.innerHTML;if(!m[h])m[h]=k}for(const k in IA.A){t.innerHTML=IA.svg(k);m[t.firstChild.innerHTML]=k}
  document.querySelectorAll('svg.si').forEach(e=>{if(e.closest('ic-a'))return;const k=m[e.innerHTML];if(k)e.outerHTML=si(k,[...e.classList].filter(c=>c!=='si').join(' '))})};
 Promise.all(['small','big'].map(f=>new Promise((ok,no)=>{const im=new Image();im.onload=ok;im.onerror=no;im.src=D+f+'.webp'+V}))).then(()=>{IA.rdy=true;document.documentElement.classList.add('iar')}).catch(()=>{});
 addEventListener('DOMContentLoaded',()=>{try{
  IA.conv();
  /* 웨이브 카드 13장은 저마다 자기 그림 */
  if(typeof STG_CD!=='undefined')STG_CD.forEach(c=>{if(K['w_'+c.k]!==undefined){SI['w_'+c.k]=SI[c.i];c.i='w_'+c.k}});
  /* 두 속성이 붙어 나오면(🔥⚡) 조합 그림 하나로 */
  if(typeof emoHtml==='function'&&typeof COMBO!=='undefined'){EMAP['☠']='poison';const P={};COMBO.forEach(c=>{const [a,b]=c.k.map(k=>TKN[k]);P[a+b]=P[b+a]='cb_'+c.t});const re=/(🔥|❄|⚡|🌪|☠)\uFE0F?(🔥|❄|⚡|🌪|☠)\uFE0F?/gu,e0=emoHtml;
   emoHtml=function(s){if(typeof s!=='string'||/타워/.test(s)||!re.test(s))return e0(s);/* '타워 🔥⚡' 탭은 고른 속성 두 개를 따로 보여 줌 */re.lastIndex=0;let o='',i=0,hit=0;const esc=t=>{const h=e0(t);return h===null?deEmo(t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]):h};s.replace(re,(m,a,b,x)=>{const k=P[a+b];if(!k)return m;hit=1;o+=esc(s.slice(i,x))+si(k,'sie');i=x+m.length;return m});return hit?o+esc(s.slice(i)):e0(s)}}
 }catch(e){console.error(e)}})})();
