/* 🧪 12각형 타일 실험(사용자 12-19): 스테이지 1-1에서만 보드 칸을 12각형으로. 끄기 ?t12=0, 모든 스테이지 ?t12=1 */
const T12={on:!/[?&]t12=0/.test(location.search),all:/[?&]t12=1/.test(location.search)};
function T12ON(){try{if(!T12.on||typeof S==='undefined'||!S||!S.stg||!S.stg.d)return false;const d=S.stg.d;if(d.mode)return false;return T12.all||(d.c===0&&d.s===0&&!d.h)}catch(e){return false}}
