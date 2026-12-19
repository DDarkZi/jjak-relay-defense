/* 💰 v30.7 보상형 광고 다리(꺼져 있음). 회의록 docs/meetings/2026-12-20-도입회의_광고부활_둥지지키기.md '수익 순서 2단계'.
   - Google AdSense 'H5 게임 광고'(Ad Placement API: adBreak type 'reward')를 쓰는 준비 코드예요. 웹 코드만이라 TWA 앱을 다시 만들 필요가 없어요.
   - 켜는 법: AdSense에서 H5 게임 광고 승인을 받은 뒤 아래 ADS.pub에 게시자 ID('ca-pub-' + 숫자)를 넣기 → 스테이지 광고 부활(js/revstg.js)이 저절로 켜짐.
     (ADS.pub이 비어 있으면 아무것도 안 불러오고 window.__showRewardedAd도 안 만듦 = 지금과 똑같음)
   - 시험: ADS.pub을 넣은 뒤 주소 뒤 ?adtest=1 → 구글 시험 광고 모드(data-adbreak-test="on")
   - 광고가 준비 안 됐거나(adBreakDone의 breakStatus가 viewed가 아님) 8초 안에 안 뜨면 실패로 처리 → 부활 없이 결과창(돈·보상 손해 없음)
   - ⚠️ 켜기 전 할 일: privacy.html에 광고(쿠키·광고 ID) 안내 추가, 플레이 콘솔 '광고 포함'·데이터 보안 양식 수정(RELEASE_CHECKLIST) */
const ADS={pub:'',test:false,ready:false,busy:false,to:8000};
(function(){try{if(/[?&]adtest=1/.test(location.search))ADS.test=true}catch(e){}
 if(!/^ca-pub-\d{6,20}$/.test(ADS.pub))return;/* 게시자 ID가 없으면 끝(지금 상태) */
 try{const s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';s.setAttribute('data-ad-client',ADS.pub);if(ADS.test)s.setAttribute('data-adbreak-test','on');
  s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+encodeURIComponent(ADS.pub);document.head.appendChild(s);
  window.adsbygoogle=window.adsbygoogle||[];window.adBreak=window.adConfig=function(o){window.adsbygoogle.push(o)};
  window.adConfig({preloadAdBreaks:'on',sound:'on',onReady:()=>{ADS.ready=true}})}catch(e){console.error(e);return}
 /* revstg.js·game.js가 부르는 약속: __showRewardedAd(성공, 실패) — 끝까지 보면 성공 한 번, 아니면 실패 한 번 */
 window.__showRewardedAd=function(ok,fail){if(ADS.busy){try{fail&&fail()}catch(e){}return}ADS.busy=true;let done=false,shown=false,got=false;
  const end=(g)=>{if(done)return;done=true;ADS.busy=false;clearTimeout(t);try{if(g){ok&&ok()}else{fail&&fail()}}catch(e){console.error(e)}};
  const t=setTimeout(()=>{if(!shown)end(false)},ADS.to);
  try{window.adBreak({type:'reward',name:'stage_revive',
    beforeAd:()=>{shown=true},
    afterAd:()=>{},
    beforeReward:(showAdFn)=>{shown=true;showAdFn()},
    adViewed:()=>{got=true},
    adDismissed:()=>{got=false},
    adBreakDone:(info)=>{end(got&&(!info||info.breakStatus==='viewed'))}})}catch(e){console.error(e);end(false)}};
})();
