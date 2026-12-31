/* 📖 v35.7 도감 다시 정리(사용자 12-24 '도감도 보기좋게 정리하고'). menus.js 다음에 로드. 끄기 ?dx2=0(예전 긴 카드)
   - 목록: 3칸 사진첩(그림·이름·가격만) + 분류 단추 한 줄 + 지상/공중 고르기
   - 누르면 아래에서 '자세히' 창: 큰 그림, 이름표 달린 배지, 숫자 칸, 능력, 옆으로 넘기기
   새 새·타워를 넣으면 저절로 나옴(분류는 CU·CT). 능력 한 줄은 menus.js MNU.ab */
const DX2={on:!/[?&]dx2=0/.test(typeof location!=='undefined'?location.search:''),cat:{u:'all',t:'all',c:'all'},ag:{u:'',t:''},y:{},L:[],i:-1};
(function(){if(typeof dxRender==='undefined'||typeof document==='undefined'||typeof MNU==='undefined')return;const F=DX2,B=$('dexb'),SK={thunder:'bolt',dark:'poison'},ek=k=>si(SK[k]||k),esc=s=>String(s??'');
 const stg=()=>!!(SV.stg&&Object.keys(SV.stg).length),vis=u=>!u.hidden&&(!u.secret||eggHas(u.secret));
 const isS=u=>/^(s_|b_)/.test(u.id)||u.id==='roadrunner'||(u.n24&&u.id!=='n_cuckb');
 /* 분류: [키, 단추, 아이콘, 제목, 설명, 고르기] */
 const CU=[['base','기본','chick','기본 새','누구나 보낼 수 있어요',u=>vis(u)&&!u.x&&!u.tech&&!u.combo&&!u.ord],
  ['skill','특기','star','특기 있는 새','지나가며 말썽을 부려요',u=>vis(u)&&u.x&&!u.tech&&!u.combo&&!u.ord&&!isS(u)&&!u.early],
  ['tech','속성','fire','속성 새','그 속성을 골라야 열려요',u=>vis(u)&&u.tech],
  ['combo','조합','sparkle','조합 새','두 속성을 모두 골라야 열려요',u=>vis(u)&&u.combo],
  ['ord','8,000G','gem','8,000G 새','속성을 정해진 순서로 골라야 열려요',u=>vis(u)&&u.ord],
  ['stage','스테이지','map','스테이지 새','스테이지에서만 만나요',u=>stg()&&isS(u)],
  ['duo','2인','swords','2인 대전 새','2인 대전 상점에만 나와요',u=>u.early],
  /* v43.0 둥지에서 저절로 나오는 새(js/evotree2.js): 값·인컴 칸은 뜻이 없어 뺌 */['evo','둥지','nest','테크트리 새','테크트리 알 훔치기에서 둥지를 키우면 나와요',u=>u.ev2]];
 const CT=[['base','공용','build','공용 타워','처음부터 지을 수 있어요',t=>!t.tech&&!t.combo]].concat(TK.map(k=>[k,TECH[k].n,SK[k]||k,TECH[k].n+' 타워',TECH[k].d,t=>t.tech===k])).concat([['combo','조합','sparkle','조합 타워','두 속성을 모두 골라야 열려요',t=>t.combo]]);
 const el=x=>x.tech?[x.tech]:x.combo||x.ord||[],air=x=>x.t==='A',tgt=t=>!t.d||t.id==='wall'?'':t.t||'AG',g=c=>`${si('gold')}${c.toLocaleString()}`;
 const th=u=>isS(u)?/^b_/.test(u.id)?'stage':DXTH[u.id]||(air(u)?'sky':'meadow'):dxTh(u);
 const pic=(k,th)=>`<span class="ci dp"${th?` data-th="${th}"`:''}>${dxImg(k)}`;
 const agI=s=>`<span class="dg">${s.includes('A')?`<img src="${dxBi('air')}" alt="공중">`:''}${s.includes('G')?`<img src="${dxBi('ground')}" alt="지상">`:''}</span>`;
 const elI=x=>{const e=el(x);return e.length?`<span class="de">${e.map(ek).join('')}</span>`:''};
 const tU=u=>`<button class="dt" data-k="u:${u.id}">${pic('u_'+u.id,th(u))}${elI(u)}${agI(air(u)?'A':'G')}</span><b>${u.n}</b><s>${/^b_/.test(u.id)?si('crown')+'보스':u.id==='n_cuckb'||u.ev2?'':g(u.c)}</s></button>`;
 const tT=t=>`<button class="dt" data-k="t:${t.id}">${pic('t_'+t.id)}${elI(t)}${agI(tgt(t))}</span><b>${t.n}</b><s>${g(t.c)}</s></button>`;
 const tC=c=>{const t=TB[c.t],u=UB[c.u];return `<button class="dt dw" data-k="c:${c.t}"><span class="dce">${c.k.map(ek).join('<i>+</i>')}</span><span class="dcm"><b>${c.n}</b><small>${si('star')}${SKILL[c.t].n}</small></span><span class="ci dp">${dxImg('t_'+t.id)}</span><span class="ci dp" data-th="${th(u)}">${dxImg('u_'+u.id)}</span></button>`};
 const tE=m=>{const ok=EGG.n>=m.n;return `<button class="dt${ok?'':' lk'}" data-k="e:${m.n}"><span class="ci dp">${ok&&m.u?dxImg('u_'+m.u):`<i class="dq">${ok?si('egg'):si('lock')}</i>`}</span><b>${ok?m.t:'???'}</b><s>${si('egg')}${m.n}개</s></button>`};
 const agOk=(p,x)=>{const a=F.ag[p];return !a||(p==='u'?(air(x)?'A':'G')===a:tgt(x).includes(a))};
 function list(p){const O=[],only=F.ag[p]==='G'?' · 지상만':F.ag[p]==='A'?' · 공중만':'';if(p==='c'){const k=F.cat.c,L=COMBO.filter(c=>k==='all'||c.k.includes(k));O.push(['속성 조합',k==='all'?`두 속성을 고르면 타워·새·스킬이 하나씩 열려요`:`${TECH[k].n} 속성이 들어간 조합이에요`,L.map(tC),'dgw']);return O}
  for(const c of p==='u'?CU:CT){if(F.cat[p]!=='all'&&F.cat[p]!==c[0])continue;const L=(p==='u'?U:T).filter(x=>c[5](x)&&agOk(p,x));if(p==='u')L.sort((a,b)=>/^b_/.test(b.id)-/^b_/.test(a.id)||a.c-b.c);if(L.length)O.push([c[3],c[4]+only,L.map(p==='u'?tU:tT)])}
  if(p==='u'&&F.cat.u==='egg'){const H=eggHas('hatch')?U.filter(u=>/^hatch_/.test(u.id)&&(u.id!=='hatch_gold'||eggHas('gold'))&&(u.id!=='hatch_dino'||eggHas('dino'))):[],nx=eggNext();if(H.length)O.push(['부화 병아리','내 속성에 따라 달라져요',H.map(tU)]);
   O.push(['수상한 알 기록',S?`이번 판에 알 ${EGG.n}개`+(nx?` · 다음까지 ${nx.n-EGG.n}개`:' · 다 열었어요!'):'한 판에 알을 많이 보낼수록 열려요',EGGM.map(tE),'',`<div class="pbar"><i style="width:${Math.min(100,EGG.n/1.5)}%"></i></div>`])}return O}
 const chips=p=>{const C=p==='c'?TK.map(k=>[k,TECH[k].n,SK[k]||k]):p==='t'?CT:CU.filter(c=>U.some(c[5])).concat([['egg','알','egg']]);return [['all','전체','']].concat(C).map(c=>`<button data-c="${c[0]}" class="${F.cat[p]===c[0]?'on':''}">${c[2]&&c[1].length<3?si(c[2]):''}${c[1]}</button>`).join('')};
 F.draw=()=>{const p=dxPage;[...$('dext').children].forEach(b=>b.className=b.dataset.p===p?'on':'');let bar=$('dxC');if(!bar){bar=document.createElement('div');bar.id='dxC';B.before(bar);bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c)F.cat[dxPage]=b.dataset.c;else F.ag[dxPage]=F.ag[dxPage]===b.dataset.a?'':b.dataset.a;F.y[dxPage]=0;const x=bar.firstChild.scrollLeft;F.draw();bar.firstChild.scrollLeft=x;const o=bar.querySelector('.dcs .on');if(o){const l=o.offsetLeft-bar.firstChild.offsetLeft;if(l<x+10||l+o.offsetWidth>x+bar.firstChild.clientWidth-10)bar.firstChild.scrollLeft=l-60}})}
  const eggy=p==='u'&&F.cat.u==='egg';bar.style.display='';
  bar.innerHTML=`<div class="dcs">${chips(p)}</div>`+(p==='c'||eggy?'':`<div class="dca">${[['G','지상','ground'],['A','공중','air']].map(a=>`<button data-a="${a[0]}" class="${F.ag[p]===a[0]?'on':''}" aria-label="${a[1]}만 보기"><img src="${dxBi(a[2])}" alt="">${a[1]}</button>`).join('')}</div>`);
  const O=list(p);B.classList.add('dx2');B.innerHTML=O.map(o=>`<h3>${o[0]} <u>${o[2].length}</u><small>${o[1]}</small></h3>${o[4]||''}<div class="dgr${o[3]?' '+o[3]:''}">${o[2].join('')}</div>`).join('')||`<p class="dno">여기엔 아직 없어요</p>`;
  B.scrollTop=F.y[p]||0;F.L=[...B.querySelectorAll('.dt')].map(b=>b.dataset.k)};
 /* ---------- 자세히 창 ---------- */
 const cell=(i,n,v)=>`<span><small>${si(i)}${n}</small><b>${v}</b></span>`,tag=(s,c)=>`<em${c?` class="${c}"`:''}>${s}</em>`,lines=x=>esc(x).split(' · ').map(s=>s.trim()).filter(Boolean);
 const abil=(one,L)=>{L=L.filter(s=>s&&s!==one);return `<div class="dab"><b>${one}</b>${L.length&&!(L.length===1&&one.includes(L[0]))?`<ul>${L.map(s=>`<li>${s}</li>`).join('')}</ul>`:''}</div>`};
 const quo=f=>f?`<p class="dfl">${dxQ(f)}</p>`:'',gT=x=>{const e=el(x);return e.length?tag(e.map(ek).join('')+(x.ord?e.map(k=>TECH[k].n).join(' → ')+' 순서':e.map(k=>TECH[k].n).join('+')),'e'):''};
 const spd=v=>v>=2?'빠름':v>=1.2?'보통':'느림';
 function dU(u){const hp=dxHp(u),b=/^b_/.test(u.id),k=tier(u.c),K=(DXK[u.id]||'').split(',').filter(x=>x&&x!=='N'),v=u.ev2,st=isS(u)||v&&u.hp<2;
  return [pic('u_'+u.id,th(u))+'</span>',u.n,[v?tag((u.id==='v_doll'?'미끼':{n4:'지킴이',n1:'도둑'}[v])||'싸움꾼','rr'):tag(b?'보스':TIERN[k],b?'lg':k),tag(`<img src="${dxBi(air(u)?'air':'ground')}" alt="">${air(u)?'공중':'지상'}`),gT(u),...K.map(x=>tag(`<img src="${dxBi(DXKN[x][0])}" alt="">${DXKN[x][1]}`))],
   `<div class="dst">${b||st||v?'':cell('gold','가격',u.c.toLocaleString()+'G')}${st?'':u.hits?cell('heart','체력',`${u.hits}번 맞기`):cell('heart','체력',(hp.h+hp.sh).toLocaleString()+(hp.sh?`<i>보호막 ${hp.sh.toLocaleString()}</i>`:(u.count||1)>1?`<i>${u.count}마리</i>`:''))}${cell('fast','속도',`${u.sp}<i>${spd(u.sp)}</i>`)}${b||st||v?'':cell('w_inc','인컴','+'+u.inc)}${st||v?'':cell('heartb','뚫리면',`-${u.dm}`)}</div>`,
   abil(MNU.ab(u),lines(u.x)),(K.includes('C')?'<p class="dnt">타워는 풀려난 뒤 1.5초 동안 같은 방해에 안 걸려요.</p>':'')+quo(u.fl)]}
 function dT(t,lv){lv=lv||1;let d=t.d,r=t.r;for(let i=1;i<lv;i++){d=Math.floor(d*1.6);r=+(r+.25).toFixed(2)}const K=(DXT[t.id]||'').split(',').filter(Boolean),k=t.combo?'lg':t.tech?(t.c>=380?'ep':'rr'):'cm',a=tgt(t),w=t.id==='wall';
  const L=[];if(t.d){const h=document.createElement('div');h.innerHTML=tDetail(t);h.querySelectorAll('.cdet>div').forEach(x=>{if(!/레벨업마다/.test(x.textContent))L.push(x.innerHTML)})}else L.push(...lines(t.x));
  return [pic('t_'+t.id+(lv>1?'_'+lv:''))+'</span>',lv>1?t.lvn[lv-1]:t.n,[tag(TIERN[k],k),gT(t),a?tag(`${a.includes('A')?`<img src="${dxBi('air')}" alt="">`:''}${a.includes('G')?`<img src="${dxBi('ground')}" alt="">`:''}${a==='A'?'공중만':a==='G'?'지상만':'공중+지상'}`):'',...K.map(x=>tag(`<img src="${dxTi(x)}" alt="">${DXTN[x]}`))],
   `<div class="dst">${cell('gold','짓기',t.c+'G')}${t.d?cell('w_dmg','공격',d)+(t.glob?cell('target','사거리','내 판 전체'):cell('target','사거리',r+'칸'))+cell('time','1초에',(1/t.cd).toFixed(1)+'번'):t.cctv?cell('eye','감지',r+'칸')+cell('build','최대','2개'):t.snack?cell('target','사거리',r+'칸'):''}</div>${w?'':`<div class="dlv">${[1,2,3,4].map(i=>`<button data-lv="${i}" class="${i===lv?'on':''}"><i>${dxImg('t_'+t.id+(i>1?'_'+i:''))}</i><b>Lv${i}</b></button>`).join('')}</div>`}`,
   abil(MNU.abT(t),L),quo(t.fl)]}
 function dC(c){const t=TB[c.t],u=UB[c.u],s=SKILL[c.t];return [`<span class="ci dp dbig">${si('cb_'+c.t)}</span>`,c.n+' 조합',[],`<div class="dcc"><button data-go="t:${t.id}"><span class="ci dp">${dxImg('t_'+t.id)}</span><small>타워 · ${t.c}G</small><b>${t.n}</b></button><button data-go="u:${u.id}"><span class="ci dp" data-th="${th(u)}">${dxImg('u_'+u.id)}</span><small>새 · ${u.c}G</small><b>${u.n}</b></button></div>`,
  `<div class="dab dsk"><small>${si('star')}조합 스킬</small><b>${s.n}</b><p>${s.d}</p><small>다시 쓰기 ${s.cd}초 · 여는 값 ${SKC}G</small></div>`,quo(CFL[c.t])]}
 function dE(m){const ok=EGG.n>=m.n,u=ok&&m.u&&UB[m.u];return [`<span class="ci dp${u?'':' dbig'}">${u?dxImg('u_'+u.id):si(ok?'egg':'lock')}</span>`,ok?m.t:'???',[tag(`알 ${m.n}개`)],'',`<div class="dab"><b>${ok?m.d:`한 판에 수상한 알 ${m.n}개를 보내면 열려요`}</b></div>`,ok?'':`<p class="dnt">이번 판에 보낸 알: ${EGG.n}개</p>`]}
 const get=(k,lv)=>{const [p,id]=k.split(':');return p==='u'?dU(UB[id]):p==='t'?dT(TB[id],lv):p==='c'?dC(COMBO.find(c=>c.t===id)):dE(EGGM.find(m=>String(m.n)===id))};
 F.show=(k,lv,bk)=>{let s=$('dxS');if(!s){s=document.createElement('div');s.id='dxS';$('dexm').append(s);
   s.addEventListener('click',e=>{const b=e.target.closest('button');if(e.target===s||(b&&b.classList.contains('dcl'))){F.back?F.show(F.back):F.hide();return}if(!b)return;if(b.dataset.mv)F.move(+b.dataset.mv);else if(b.dataset.lv)F.show(F.k,+b.dataset.lv,F.back);else if(b.dataset.go)F.show(b.dataset.go,1,F.k)});
   let x0=0,y0=0;s.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});s.addEventListener('touchend',e=>{const t=e.changedTouches[0],a=t.clientX-x0,b=t.clientY-y0;if(Math.abs(a)>60&&Math.abs(b)<40&&!F.back)F.move(a<0?1:-1)},{passive:true})}
  F.k=k;F.back=bk||null;F.i=F.L.indexOf(k);const D=get(k,lv),nv=!bk&&F.i>=0&&F.L.length>1,op=s.classList.contains('on');
  s.innerHTML=`<div class="dxp${op?'':' in'}" role="dialog"><div class="dhd">${D[0]}<button class="dcl" aria-label="${bk?'돌아가기':'닫기'}">${bk?si('back'):'✕'}</button>${nv?`<button class="dmv l" data-mv="-1" aria-label="앞">‹</button><button class="dmv r" data-mv="1" aria-label="뒤">›</button>`:''}</div><div class="dbd"><h4>${D[1]}</h4><div class="dtg">${D[2].join('')}</div>${D[3]}${D[4]}${D[5]}</div></div>`;s.classList.add('on')};
 F.move=n=>{const L=F.L;if(!L.length)return;F.show(L[(F.i+n+L.length)%L.length])};F.hide=()=>{const s=$('dxS');if(s){s.classList.remove('on');s.innerHTML=''}F.back=null};
 B.addEventListener('click',e=>{const b=F.on&&e.target.closest('.dt');if(b)F.show(b.dataset.k)});B.addEventListener('scroll',()=>{if(F.on)F.y[dxPage]=B.scrollTop},{passive:true});
 /* 탭: 아이콘을 눌러도 바뀌게 */$('dext').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&e.target!==b&&b.dataset.p&&b.dataset.p!==dxPage){dxPage=b.dataset.p;dxEnsure()}});
 const _r=dxRender;dxRender=function(){if(!F.on){B.classList.remove('dx2');if($('dxC'))$('dxC').style.display='none';F.hide();return _r.apply(this,arguments)}F.hide();F.draw()};
 const _f=dxFill;dxFill=function(){const r=_f.apply(this,arguments);document.querySelectorAll('#dxS [data-dk]').forEach(e=>{const k=e.dataset.dk;if(DXC[k]){const im=new Image();im.alt='';im.src=DXC[k];e.replaceWith(im)}});return r};
 const _c=dxClose;dxClose=function(){F.hide();return _c.apply(this,arguments)};$('dexx').onclick=()=>dxClose();
})();
