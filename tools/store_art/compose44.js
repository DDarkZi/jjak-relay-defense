/* v44 스토어 스크린샷 꾸미기: node tools/store_art/compose44.js 원본폴더 출력폴더 → 1080×1920 여덟 장. 큰 새 사진은 게임에서 바로 뽑음(로컬 서버 8170) */
const {chromium}=require('playwright'),fs=require('fs');const[,,IN,OUT]=process.argv;
const L=[['stage','이상한 새떼가<br>몰려온다!','길을 꼬아 막는 타워 디펜스','#FFD23F','#2FA56A','#0d3b2a','flamingo',1],
['nest','둥지를 짓고<br>진화시켜라','지은 둥지에서 새떼가 쏟아져요','#9DFF7A','#3f8f4b','#12351c','crocbird',0],
['deck','상대 둥지의<br>알을 훔쳐라!','새 14장으로 덱 짜기','#FF9DB5','#b2436a','#3d1024','parrot',1],
['quad','네 명이 둥글게<br>새를 넘겨라','끝까지 버틴 한 명이 우승','#8FE3FF','#3b6fd1','#101f4a','goose',0],
['boss','챕터마다<br>다른 보스','기술을 예고하면 피하고 막기','#FFB46B','#c0562a','#411607','eagle',1],
['card','막을 때마다<br>카드 한 장','판마다 달라지는 작전','#D9B8FF','#6d48c9','#1f1147','owl',0],
['lobby','골라 노는<br>다섯 가지','회원가입 없이 바로 시작','#FFE27A','#5b3fc4','#1c1240','penguin',1],
['dex','사연 많은 새<br>모두 만나기','도감에서 능력도 한눈에','#FFC9DE','#9c4f8f','#331030','ostrich',0]];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const c=await b.newContext({serviceWorkers:'block',viewport:{width:1080,height:1920}});if(process.env.THREE_JS)await c.route('**/three.min.js',r=>r.fulfill({path:process.env.THREE_JS,contentType:'application/javascript'}));const g=await c.newPage();await g.goto('http://localhost:8170/?tns=0');await g.waitForTimeout(2500);const B={};for(const l of L)B[l[6]]=await g.evaluate(i=>{if(!DXC['s_u_'+i])thumbOne('u_'+i);return DXC['s_u_'+i]},l[6]);
 const pg=await c.newPage();for(const[i,[f,t,s,col,bg,dk,bird,R]]of L.entries()){if(!fs.existsSync(`${IN}/${f}.png`))continue;await pg.goto('http://localhost:8170/privacy.html');await pg.setContent(`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Noto+Sans+KR:wght@800&display=swap"></head><body style="margin:0;width:1080px;height:1920px;overflow:hidden;position:relative;background:radial-gradient(circle at ${R?30:70}% 12%,${bg},${dk} 85%);font-family:'Black Han Sans',sans-serif">
<div style="position:absolute;${R?'left':'right'}:64px;top:64px;text-align:${R?'left':'right'};font-size:122px;line-height:1.08;color:${col};-webkit-text-stroke:14px #000;paint-order:stroke fill;text-shadow:0 10px 0 #000">${t}</div>
<div style="position:absolute;${R?'left':'right'}:68px;top:352px;font:800 46px 'Noto Sans KR',sans-serif;color:#fff;-webkit-text-stroke:8px #000;paint-order:stroke fill">${s}</div>
<div style="position:absolute;left:110px;top:446px;width:860px;height:1560px;border-radius:52px;border:12px solid #000;background:#000;box-shadow:0 0 0 8px ${col},0 30px 60px #0009;box-sizing:border-box;overflow:hidden"><img src="data:image/png;base64,${fs.readFileSync(`${IN}/${f}.png`).toString('base64')}" style="width:100%;display:block"></div>
<img src="${B[bird]}" style="position:absolute;${R?'right':'left'}:14px;top:150px;width:350px;height:350px;object-fit:contain;filter:drop-shadow(0 12px 0 #0006);${R?'':'transform:scaleX(-1)'}"></body></html>`,{waitUntil:'networkidle'}).catch(()=>{});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(300);await pg.screenshot({path:`${OUT}/0${i+1}_${f}.png`})}await b.close()})();
