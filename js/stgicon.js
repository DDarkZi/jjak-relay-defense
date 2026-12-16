/* 🎨 v25.7 스테이지 그림 아이콘(사용자 12-13 '스테이지 설명에서 이모티콘을 모두 빼고 디자인팀에 새 이미지로'): 디자인 팀 회의 C 결정
   - 24×24 인라인 SVG, 외곽선 #1f2937, 둥근 끝, 색 6가지(노랑 #FFD23F·주황 #FF8A3D·빨강 #EF4444·초록 #4ADE80·하늘 #60A5FA·보라 #A78BFA) + 보조색
   - 볼터치는 새 얼굴 아이콘에만, 흰 테두리는 어두운 아이콘(빈 별·달밤)에만. 하이라이트는 왼쪽 위 흰 점(투명 .5)
   - 쓰는 법: si('wave') → <svg class="si">…</svg>. 회의록 docs/meetings/2026-12-13-디자인회의_스테이지아이콘.md */
const SI_HL=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r||1.3}" fill="#fff" opacity=".55" stroke="none"/>`;
const SI_BIRD=`<ellipse cx="10.5" cy="15" rx="8" ry="5.8" fill="#FFD23F"/><circle cx="15.5" cy="9.5" r="4.6" fill="#FFD23F"/><path d="M5.5 14q4-1.5 6.5 2-4.5 2.2-6.5-2z" fill="#F59E0B"/><path d="M19.8 8.6l3 1.3-3 1.3z" fill="#FF8A3D"/><circle cx="16.6" cy="8.7" r="1" fill="#1f2937" stroke="none"/><circle cx="15.4" cy="11.4" r="1" fill="#FF9AA2" stroke="none"/>`;
const SI_STAR='M12 2.6l2.8 5.9 6.5.8-4.8 4.4 1.3 6.4L12 16.9l-5.8 3.2 1.3-6.4-4.8-4.4 6.5-.8z';
const SI_CALL='<path d="M2.5 5.5l8.5 6.5-8.5 6.5z" fill="#FFD23F"/><path d="M11.5 5.5L20 12l-8.5 6.5z" fill="#FFD23F"/>';
const SI_CROWN=(t)=>`<g${t?` transform="${t}"`:''}><path d="M3.2 17.5L2.3 7.8l5 4 4.7-6.6 4.7 6.6 5-4-.9 9.7z" fill="#FFD23F"/><path d="M3.2 17.5h17.6v3H3.2z" fill="#F59E0B"/><circle cx="12" cy="14.2" r="1.7" fill="#EF4444"/>${SI_HL(7,11,1)}</g>`;
const SI_BADGE=(n)=>`<circle cx="18" cy="17.5" r="4.6" fill="#FFD23F"/><text x="18" y="20.1" font-size="7.2" font-weight="900" text-anchor="middle" fill="#1f2937" stroke="none" font-family="sans-serif">${n}</text>`;
const SI={
 /* 챕터 12개 */
 ch1:`<path d="M1.8 20.5a10.2 8.2 0 0 1 20.4 0z" fill="#4ADE80"/><path d="M12 14.5V9.6" fill="none"/><path d="M12 10c-3.2 0-4.6-2-4.6-4.5 3.2 0 4.6 2 4.6 4.5z" fill="#22C55E"/><path d="M12 10c3.2 0 4.6-2 4.6-4.5-3.2 0-4.6 2-4.6 4.5z" fill="#22C55E"/>${SI_HL(6.5,16.5,1.2)}`,
 ch2:`<path d="M6.5 12.5a5.5 5.5 0 0 1 11 0z" fill="#FFD23F"/><path d="M1.8 14.8q2.55-2.6 5.1 0t5.1 0 5.1 0 5.1 0V21.5H1.8z" fill="#60A5FA"/><path d="M4 18.5q2-1.6 4 0m4 0q2-1.6 4 0" fill="none" stroke="#fff" stroke-width="1.4"/>`,
 ch3:`<path d="M1.8 20.5L9.5 6.5l4.2 6.6 2.4-3.6 6.1 11z" fill="#94A3B8"/><path d="M9.5 6.5L7.2 10.7l1.5 1 .8-1.2 1.1 1.1 1.3-1.3z" fill="#fff"/><path d="M18.4 1.8L15.6 7h2.2l-2.1 4.4 4.6-6h-2.3z" fill="#FFD23F"/>`,
 ch4:`<path d="M3.5 17.5q5-6.5 11.5-.5z" fill="#F59E0B"/><path d="M1.5 21.5v-2q6-5 11.5-1t9.5-1.5v4.5z" fill="#FCD34D"/><path d="M16 17V7.8a1.6 1.6 0 0 1 3.2 0V17z" fill="#4ADE80"/><path d="M16 12.5h-1.6a1.2 1.2 0 0 1-1.2-1.2V9.8m6 1.2h1.4a1.2 1.2 0 0 0 1.2-1.2V8.4" fill="none"/>`,
 ch5:`<path d="M2.5 21.5l5.5-12 5.5 12z" fill="#1E3A8A" stroke="#fff" stroke-width="2.6"/><path d="M2.5 21.5l5.5-12 5.5 12z" fill="#1E3A8A"/><path d="M17.2 2.6a6.4 6.4 0 1 0 4.6 10.6 5.2 5.2 0 0 1-4.6-10.6z" fill="#FFD23F"/>${SI_HL(14.6,6.4,1)}`,
 ch6:`<path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10" fill="none" stroke-width="4.4"/><path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10" fill="none" stroke="#BAE6FD" stroke-width="2.1"/><circle cx="12" cy="12" r="2.6" fill="#E0F2FE"/>`,
 ch7:`<path d="M3 13.5h18l-3 4.5-3.5 1.5-3-2-3 2L5.5 18z" fill="#A16207"/><path d="M3 13.5q2-3 5-2.2 1.6-3.5 5-2.6 3-1.8 5.4.6 1.8.6 2.6 4.2z" fill="#4ADE80"/><path d="M1.5 9.5a3 3 0 0 1 4-2.6 3.4 3.4 0 0 1 6 .8h-10z" fill="#fff"/>${SI_HL(9,11,1)}`,
 ch8:`<path d="M2 19a10 10 0 0 1 20 0" fill="none" stroke="#EF4444" stroke-width="3"/><path d="M5 19a7 7 0 0 1 14 0" fill="none" stroke="#FFD23F" stroke-width="3" /><path d="M8 19a4 4 0 0 1 8 0" fill="none" stroke="#60A5FA" stroke-width="3"/><path d="M1.5 19.5h5M17.5 19.5h5" stroke="#fff" stroke-width="3"/>`,
 ch9:`<path d="M2 21.5V5q3 3 5 0t5 2 5-2 5 2v14.5z" fill="#1E1B4B" stroke="#fff" stroke-width="2.4"/><path d="M2 21.5V5q3 3 5 0t5 2 5-2 5 2v14.5z" fill="#1E1B4B"/><path d="M5 19V9q2 2 3.5 0M11 19V10q2 2 3 0M16.5 19V9.5q2 2 3 0" fill="none" stroke="#4ADE80" stroke-width="2"/><path d="M8 19v-6M14 19v-5" fill="none" stroke="#A78BFA" stroke-width="2"/>`,
 ch10:`<circle cx="12" cy="12" r="9.6" fill="#E5E7EB"/><circle cx="8.5" cy="9" r="2.4" fill="#C4C9D2"/><circle cx="15" cy="14.5" r="3" fill="#C4C9D2"/><circle cx="9" cy="16" r="1.3" fill="#C4C9D2"/>${SI_HL(7,6,1.2)}`,
 ch11:`<path d="M2.5 3.5l11 9" fill="none" stroke="#A78BFA" stroke-width="3.4"/><path d="M5 2.5l9.5 10" fill="none" stroke="#FFD23F" stroke-width="1.6"/><circle cx="16" cy="15" r="6" fill="#94A3B8"/><circle cx="14" cy="13.5" r="1.5" fill="#64748B"/><circle cx="18" cy="17" r="1.2" fill="#64748B"/>${SI_HL(14,12,1)}`,
 ch12:`<path d="M12 1.5l2 3.6 3.8-1.6-.4 4.1 4.1.6-2.6 3.2 2.6 3.2-4.1.6.4 4.1-3.8-1.6-2 3.6-2-3.6-3.8 1.6.4-4.1-4.1-.6 2.6-3.2-2.6-3.2 4.1-.6-.4-4.1 3.8 1.6z" fill="#FF8A3D"/><circle cx="12" cy="12" r="5.2" fill="#FFD23F"/>${SI_HL(10,10,1.2)}`,
 /* 게임 정보 */
 wave:`<path d="M2 7.5Q4.5 4.5 7 7.5T12 7.5T17 7.5T22 7.5V11.9Q19.5 14.9 17 11.9T12 11.9T7 11.9T2 11.9Z" fill="#93C5FD"/><path d="M2 14Q4.5 11 7 14T12 14T17 14T22 14V18.4Q19.5 21.4 17 18.4T12 18.4T7 18.4T2 18.4Z" fill="#3B82F6"/>`,
 left:SI_BIRD,
 air:`<path d="M8 12.5L5 3.5q6.5 1.6 7.4 9z" fill="#60A5FA"/>${SI_BIRD}`,
 call:SI_CALL,
 fast:`<path d="M1 10.5h3.6M.6 14h3M1.4 17.5h3.2" fill="none" stroke="#fff" stroke-width="1.8"/><g transform="translate(1.6 0)">${SI_BIRD}</g>`,
 swarm:`<g transform="translate(-1 -3) scale(.62)">${SI_BIRD}</g><g transform="translate(9 8) scale(.62)">${SI_BIRD}</g><g transform="translate(-1.5 9.5) scale(.55)">${SI_BIRD}</g>`,
 boss:SI_CROWN(),
 tip:`<path d="M12 1.5v1.6M4.6 4.6l1.2 1.2M19.4 4.6l-1.2 1.2" fill="none" stroke="#FFD23F" stroke-width="2.2"/><circle cx="12" cy="10.5" r="6" fill="#FFD23F"/><path d="M9 16h6v3.3a1.2 1.2 0 0 1-1.2 1.2h-3.6A1.2 1.2 0 0 1 9 19.3z" fill="#94A3B8"/>${SI_HL(9.8,8.3,1.4)}`,
 hard:`<path d="M12 1.8c1.2 4 6.3 6 6.3 12.2a6.3 6.3 0 0 1-12.6 0c0-3.1 2-5.2 3.1-6.2 0 2 1 3.2 2.1 3.2 0-3.2-1-6.3 1.1-9.2z" fill="#FF8A3D"/><path d="M12 12.3c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#FFD23F"/>`,
 map:`<path d="M2 5.2l6.3-2.2 7.6 2.2 6.1-2.2v15.6l-6.1 2.2-7.6-2.2L2 20.8z" fill="#FDE68A"/><path d="M8.3 3v15.6M15.9 5.2v15.6" fill="none" stroke-width="1.4"/><path d="M10.6 9.2l3.6 3.6m0-3.6l-3.6 3.6" fill="none" stroke="#EF4444" stroke-width="2.4"/>`,
 star:`<path d="${SI_STAR}" fill="#FFD23F"/>${SI_HL(9.6,9.4,1.3)}`,
 star0:`<path d="${SI_STAR}" fill="none" stroke="#fff" stroke-width="3.6" opacity=".8"/><path d="${SI_STAR}" fill="#334155"/>`,
 feather:`<path d="M19.6 2.6C10.4 3.6 4.8 10 4 19.2l2 1.2c3.4-1.2 10.4-4.4 13.6-17.8z" fill="url(#siFg)"/><path d="M5 20.4L15.8 7.6" fill="none" stroke="#B45309" stroke-width="1.5"/><path d="M8.6 13.4l-2.2-.6m5.2-3.2l-2-.8" fill="none" stroke="#B45309" stroke-width="1.2"/>`,
 gift:`<rect x="3.5" y="10" width="17" height="11" rx="1.6" fill="#EF4444"/><rect x="2.5" y="7" width="19" height="4.2" rx="1.2" fill="#F87171"/><path d="M12 7v14" stroke="#FFD23F" stroke-width="3.2"/><path d="M12 7C9.5 2.5 5.5 3.5 7 6.2c.8 1.2 3 .8 5 .8zM12 7c2.5-4.5 6.5-3.5 5-.8-.8 1.2-3 .8-5 .8z" fill="#FFD23F"/>${SI_HL(6,9)}`,
 medal:`<path d="M7.6 1.8l-1.8 8.6 3.2 1.2 3-5.2zM16.4 1.8l1.8 8.6-3.2 1.2-3-5.2z" fill="#EF4444"/><circle cx="12" cy="15.4" r="6.2" fill="#FFD23F"/><path d="M12 11.6l1.2 2.4 2.6.3-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.3z" fill="#F59E0B" stroke-width="1"/>`,
 goal:`<circle cx="12" cy="12" r="9.6" fill="#EF4444"/><circle cx="12" cy="12" r="6.2" fill="#fff"/><circle cx="12" cy="12" r="2.8" fill="#EF4444"/>`,
 heart:`<path d="M12 20.8l-8-7.9a4.9 4.9 0 0 1 8-5.8 4.9 4.9 0 0 1 8 5.8z" fill="#EF4444"/>${SI_HL(7.6,9.4,1.3)}`,
 m_life:`<path d="M12 20.8l-8-7.9a4.9 4.9 0 0 1 8-5.8 4.9 4.9 0 0 1 8 5.8z" fill="#EF4444"/><path d="M8.4 12.4l2.6 2.6 4.6-4.8" fill="none" stroke="#fff" stroke-width="2.3"/>`,
 m_wall:`<path d="M2.5 7.5h19v12h-19z" fill="#B45309"/><path d="M2.5 11.5h19M2.5 15.5h19M8.5 7.5v4M15.5 7.5v4M12 11.5v4M6 15.5v4M18 15.5v4" fill="none" stroke-width="1.2"/><circle cx="12" cy="13.5" r="9" fill="none" stroke="#EF4444" stroke-width="2.6"/><path d="M5.6 7.1l12.8 12.8" fill="none" stroke="#EF4444" stroke-width="2.6"/>`,
 m_tow:`<path d="M5.5 21V9h10v12z" fill="#94A3B8"/><path d="M4.5 9V4.8h2.5v2h2.2v-2h2.6v2H14v-2h2.5V9z" fill="#CBD5E1"/>${SI_BADGE(8)}`,
 m_call:`${SI_CALL}${SI_BADGE(3)}`,
 lock:`<path d="M7.8 11V8a4.2 4.2 0 0 1 8.4 0v3" fill="none" stroke-width="2.6"/><rect x="4.8" y="10.8" width="14.4" height="10.6" rx="2.6" fill="#94A3B8"/><path d="M12 14.6v3" fill="none" stroke-width="2.2"/>`,
 win:`<circle cx="12" cy="12" r="9.6" fill="#4ADE80"/><path d="M7.4 12.4l3.2 3.2 6-6.2" fill="none" stroke="#fff" stroke-width="2.6"/>`,
 fail:`<circle cx="12" cy="12" r="9.6" fill="#EF4444"/><path d="M8.6 8.6l6.8 6.8m0-6.8l-6.8 6.8" fill="none" stroke="#fff" stroke-width="2.6"/>`,
 dead:`<path d="M12 2.6a8.2 7.6 0 0 0-8.2 7.6c0 2.6 1.1 4.2 3 5.2v3.8h10.4v-3.8c1.9-1 3-2.6 3-5.2A8.2 7.6 0 0 0 12 2.6z" fill="#fff"/><circle cx="8.8" cy="10.2" r="2.1" fill="#1f2937"/><circle cx="15.2" cy="10.2" r="2.1" fill="#1f2937"/><path d="M10.8 13.6h2.4l-1.2 2.2z" fill="#FFD23F" stroke-width="1"/><path d="M10 19.2v2.2M14 19.2v2.2" fill="none"/>`,
 gold:`<circle cx="8.6" cy="14.6" r="6.2" fill="#F59E0B"/><circle cx="14.6" cy="9.8" r="6.6" fill="#FFD23F"/><text x="14.6" y="12.9" font-size="8.6" font-weight="900" text-anchor="middle" fill="#B45309" stroke="none" font-family="sans-serif">G</text>`,
 bdown:`<path d="M17.5 3l1 3.2 3.3-.4-2.4 2.3 1.9 2.8-3.2-.8-1.6 2.9-.6-3.3-3.2-1 3-1.5z" fill="#EF4444" stroke-width="1.2"/>${SI_CROWN('rotate(-22 12 14) translate(-1.5 2) scale(.82)')}`,
 warn:`<path d="M10.3 3.6a2 2 0 0 1 3.4 0l8.2 14.6a2 2 0 0 1-1.7 3H3.8a2 2 0 0 1-1.7-3z" fill="#FFD23F"/><path d="M12 8.6v5.6" fill="none" stroke-width="2.6"/><circle cx="12" cy="17.6" r="1.4" fill="#1f2937"/>`,
 nest:`<ellipse cx="9" cy="9.4" rx="2.6" ry="3.2" fill="#fff"/><ellipse cx="14.8" cy="8.8" rx="2.6" ry="3.2" fill="#E0F2FE"/><path d="M2 11.5h20c0 5.6-4.4 9.6-10 9.6S2 17.1 2 11.5z" fill="#A16207"/><path d="M4.4 14.2q7.6 2 15.2 0M6 17.6q6 1.6 12 0" fill="none" stroke="#713F12" stroke-width="1.2"/>`,
 nestx:`<path d="M2 11.5h20c0 5.6-4.4 9.6-10 9.6S2 17.1 2 11.5z" fill="#A16207"/><path d="M12.6 11.5l-2 3.4 2.6 1.4-1.6 4.4" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M5 4l2.4 2.4M19 4l-2.4 2.4M12 2v3" fill="none" stroke="#EF4444" stroke-width="2.2"/>`,
 send:`<path d="M2.5 13.5l17-9-4.5 16-4-5.5z" fill="#60A5FA"/><path d="M11 15l8.5-10.5" fill="none" stroke-width="1.4"/>`,
 unlock:`<circle cx="12" cy="14.2" r="7.4" fill="#FFD23F"/><path d="M5.6 9.4L5 3.6l3.4 2.6L12 1.8l3.6 4.4L19 3.6l-.6 5.8z" fill="#FFD23F"/><circle cx="12" cy="5.8" r="1.1" fill="#EF4444" stroke="none"/><circle cx="9.4" cy="13.2" r="1.1" fill="#1f2937" stroke="none"/><circle cx="14.6" cy="13.2" r="1.1" fill="#1f2937" stroke="none"/><path d="M10.6 15.4h2.8L12 17.6z" fill="#FF8A3D" stroke-width="1"/><circle cx="7.6" cy="15.6" r="1.2" fill="#FF9AA2" stroke="none"/><circle cx="16.4" cy="15.6" r="1.2" fill="#FF9AA2" stroke="none"/><path d="M21 13.4l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z" fill="#fff" stroke-width=".8"/>`,
 lab:`<path d="M9 2.5h6M10 2.5v6.2L4.2 18.6A2 2 0 0 0 6 21.5h12a2 2 0 0 0 1.8-2.9L14 8.7V2.5" fill="#E0F2FE"/><path d="M6.6 14.5h10.8l2.4 4.1A2 2 0 0 1 18 21.5H6a2 2 0 0 1-1.8-2.9z" fill="#A78BFA"/><circle cx="10" cy="17.6" r="1.2" fill="#fff" stroke="none"/><circle cx="13.6" cy="18.8" r=".9" fill="#fff" stroke="none"/>`,
 /* 🎨 v30.0 메인·공통 화면 아이콘(사용자 12-16 '이모티콘 같은 AI 느낌 다 빼기'), 같은 규칙: 24×24·외곽 #1f2937·6색 */
 egg:`<path d="M12 2.2c4 0 7.4 6.2 7.4 11.2a7.4 7.4 0 0 1-14.8 0C4.6 8.4 8 2.2 12 2.2z" fill="#FFF4D6"/><path d="M5.4 12.6l2.6-1.6 2.2 2 2.4-2.4 2.4 2.2 2.4-1.8 1.8 1.6" fill="none" stroke-width="1.5"/><circle cx="9" cy="16.5" r="1.1" fill="#FF8A3D" stroke="none"/><circle cx="14.6" cy="17.6" r=".9" fill="#FF8A3D" stroke="none"/>${SI_HL(9.2,6.6,1.4)}`,
 inf:`<path d="M12 12c-2.2-3-4-4.6-6.2-4.6a4.6 4.6 0 0 0 0 9.2C8 16.6 9.8 15 12 12s4-4.6 6.2-4.6a4.6 4.6 0 0 1 0 9.2C16 16.6 14.2 15 12 12z" fill="none" stroke="#1f2937" stroke-width="5.2"/><path d="M12 12c-2.2-3-4-4.6-6.2-4.6a4.6 4.6 0 0 0 0 9.2C8 16.6 9.8 15 12 12s4-4.6 6.2-4.6a4.6 4.6 0 0 1 0 9.2C16 16.6 14.2 15 12 12z" fill="none" stroke="#60A5FA" stroke-width="2.6"/>`,
 vs8:`<path d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5z" fill="#A78BFA"/><circle cx="12" cy="6.6" r="1.6" fill="#FFD23F"/><circle cx="16.8" cy="9.4" r="1.6" fill="#4ADE80"/><circle cx="16.8" cy="14.6" r="1.6" fill="#60A5FA"/><circle cx="12" cy="17.4" r="1.6" fill="#EF4444"/><circle cx="7.2" cy="14.6" r="1.6" fill="#FF8A3D"/><circle cx="7.2" cy="9.4" r="1.6" fill="#fff"/>`,
 trophy:`<path d="M7 3h10v5.5a5 5 0 0 1-10 0z" fill="#FFD23F"/><path d="M7 5H3.6c0 3 1.4 4.8 3.8 5M17 5h3.4c0 3-1.4 4.8-3.8 5" fill="none" stroke-width="1.8"/><path d="M10.4 13.2h3.2l.6 3.8H9.8z" fill="#F59E0B"/><rect x="7.6" y="17" width="8.8" height="3.6" rx="1" fill="#A16207"/>${SI_HL(9.4,5.4)}`,
 plus:`<circle cx="12" cy="12" r="9" fill="#4ADE80"/><path d="M12 7.5v9M7.5 12h9" stroke="#fff" stroke-width="3"/>`,
 gear:`<path d="M10.3 2.5h3.4l.5 2.6 2 .9 2.2-1.5 2.4 2.4-1.5 2.2.9 2 2.6.5v3.4l-2.6.5-.9 2 1.5 2.2-2.4 2.4-2.2-1.5-2 .9-.5 2.6h-3.4l-.5-2.6-2-.9-2.2 1.5-2.4-2.4 1.5-2.2-.9-2-2.6-.5v-3.4l2.6-.5.9-2-1.5-2.2 2.4-2.4 2.2 1.5 2-.9z" fill="#CBD5E1"/><circle cx="12" cy="12" r="3.4" fill="#475569"/>`,
 close:`<path d="M6 6l12 12M18 6L6 18" stroke="#1f2937" stroke-width="3.4"/>`,
 back:`<path d="M15 4.5L7.5 12l7.5 7.5" fill="none" stroke="#1f2937" stroke-width="3.4"/>`,
 check:`<path d="M4.5 12.5l5 5 10-11" fill="none" stroke="#1f2937" stroke-width="3.4"/>`,
 play:`<path d="M7 4.2v15.6L19.5 12z" fill="#FFD23F"/>`,
 book:`<path d="M3 5.2c3-1.4 6-1.4 9 .6v14.4c-3-2-6-2-9-.6z" fill="#60A5FA"/><path d="M21 5.2c-3-1.4-6-1.4-9 .6v14.4c3-2 6-2 9-.6z" fill="#93C5FD"/>`,
 sound:`<path d="M3.5 9h4l5-4.5v15l-5-4.5h-4z" fill="#FFD23F"/><path d="M15.6 8.6a5 5 0 0 1 0 6.8M18.2 6a8.6 8.6 0 0 1 0 12" fill="none" stroke-width="2"/>`,
 mute:`<path d="M3.5 9h4l5-4.5v15l-5-4.5h-4z" fill="#94A3B8"/><path d="M15.5 9l5 6M20.5 9l-5 6" fill="none" stroke="#EF4444" stroke-width="2.4"/>`,
 pause:`<rect x="5.5" y="4.5" width="4.6" height="15" rx="1.2" fill="#fff"/><rect x="13.9" y="4.5" width="4.6" height="15" rx="1.2" fill="#fff"/>`,
 shop:`<path d="M3 8.5h18l-1.4 11.5a1.6 1.6 0 0 1-1.6 1.4H6a1.6 1.6 0 0 1-1.6-1.4z" fill="#FF8A3D"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke-width="2"/><path d="M3 8.5h18l-.4 3H3.4z" fill="#FFD23F"/>`,
 scope:`<path d="M3 14.5l12.5-7 2.6 4.6-12.5 7z" fill="#60A5FA"/><path d="M15.5 7.5l3.4-1.9 2.6 4.6-3.4 1.9z" fill="#A78BFA"/><path d="M9 17l-2.5 4.5M11 16l2.5 5.5" fill="none" stroke-width="1.8"/>`,
 plaza:`<path d="M2.5 19.5h19" fill="none" stroke-width="2"/><path d="M5 19.5V11l7-6 7 6v8.5z" fill="#4ADE80"/><rect x="9.6" y="13.4" width="4.8" height="6.1" rx="1.2" fill="#A16207"/><path d="M3.2 12l8.8-7.6L20.8 12" fill="none" stroke-width="2"/>`,
 help:`<circle cx="12" cy="12" r="9" fill="#60A5FA"/><path d="M9.3 9.4a2.8 2.8 0 1 1 3.9 2.6c-.8.4-1.2 1-1.2 1.9v.6" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="12" cy="17.6" r="1.4" fill="#fff" stroke="none"/>`,
 dice:`<rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="#fff"/><circle cx="8.3" cy="8.3" r="1.5" fill="#1f2937" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="#1f2937" stroke="none"/><circle cx="15.7" cy="15.7" r="1.5" fill="#1f2937" stroke="none"/>`,
 trash:`<path d="M5.5 7.5h13l-1.2 12.4a1.6 1.6 0 0 1-1.6 1.4H8.3a1.6 1.6 0 0 1-1.6-1.4z" fill="#EF4444"/><path d="M3.5 6.5h17M9.5 6.5V3.8h5v2.7" fill="none" stroke-width="2"/>`,
 card:`<rect x="5" y="2.8" width="14" height="18.4" rx="2.4" fill="#A78BFA"/><rect x="7.6" y="5.6" width="8.8" height="8.6" rx="1.4" fill="#fff"/><path d="M12 7.4l1.1 2.2 2.4.3-1.8 1.6.5 2.3-2.2-1.2-2.2 1.2.5-2.3-1.8-1.6 2.4-.3z" fill="#FFD23F" stroke-width="1"/><path d="M8 17.4h8" fill="none" stroke="#fff" stroke-width="1.8"/>`,
 cards:`<rect x="2.6" y="5" width="11.4" height="15.4" rx="2" fill="#60A5FA" transform="rotate(-12 8.3 12.7)"/><rect x="9.4" y="3.6" width="11.4" height="15.4" rx="2" fill="#A78BFA"/><path d="M15.1 7.6l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z" fill="#FFD23F" stroke-width="1"/>`,
 tower:`<path d="M6.5 21h11l-1.4-10.5H7.9z" fill="#94A3B8"/><path d="M6 6.5h12v4H6z" fill="#CBD5E1"/><path d="M6 3.5h2.4v3H6zM10.8 3.5h2.4v3h-2.4zM15.6 3.5H18v3h-2.4z" fill="#CBD5E1"/><rect x="10.4" y="14.6" width="3.2" height="6.4" rx="1.4" fill="#475569"/>`,
 info:`<circle cx="12" cy="12" r="9" fill="#60A5FA"/><path d="M12 10.5v7" stroke="#fff" stroke-width="2.6"/><circle cx="12" cy="7" r="1.5" fill="#fff" stroke="none"/>`,
 fire:`<path d="M12 2.5c1 3.6 6.5 6 6.5 11.6a6.5 6.5 0 0 1-13 0c0-3 1.6-4.6 3-6 .2 1.8.8 2.8 2 3.4C10 8.6 11 5.4 12 2.5z" fill="#FF8A3D"/><path d="M12 12.6c1.4 1.4 3 2.4 3 4.4a3 3 0 0 1-6 0c0-1.6 1.6-2.8 3-4.4z" fill="#FFD23F"/>`,
 ice:`<path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2L3.8 16.8" stroke="#1f2937" stroke-width="4"/><path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2L3.8 16.8" stroke="#93C5FD" stroke-width="2"/>`,
 bolt:`<path d="M13.5 2L5 13.5h6l-1.5 8.5L19 10h-6z" fill="#FFD23F"/>`,
 wind:`<path d="M3 9h11.5a3 3 0 1 0-3-3M3 14.5h15a3 3 0 1 1-3 3" fill="none" stroke="#1f2937" stroke-width="4"/><path d="M3 9h11.5a3 3 0 1 0-3-3M3 14.5h15a3 3 0 1 1-3 3" fill="none" stroke="#5EEAD4" stroke-width="2"/>`,
 poison:`<path d="M12 2.5c3.6 4.4 6.6 8.2 6.6 12a6.6 6.6 0 0 1-13.2 0c0-3.8 3-7.6 6.6-12z" fill="#A3E635"/><circle cx="10" cy="14.5" r="1.4" fill="#1f2937" stroke="none"/><circle cx="14" cy="14.5" r="1.4" fill="#1f2937" stroke="none"/>`,
 home:`<path d="M3.5 11.5L12 4l8.5 7.5V20h-17z" fill="#FFD23F"/><rect x="9.6" y="13.6" width="4.8" height="6.4" rx="1" fill="#A16207"/>`,
 ch13:`<rect x="3" y="9" width="18" height="12" rx="1.4" fill="#94A3B8"/><path d="M3 9l4.5-5h9L21 9z" fill="#CBD5E1"/><path d="M12 10.6c1.9 0 3.4 2.8 3.4 5.1a3.4 3.4 0 0 1-6.8 0c0-2.3 1.5-5.1 3.4-5.1z" fill="#FFF4D6"/>${SI_HL(10.8,13,1)}`,
 ch14:`<path d="M2.5 20.5c2-6 5-9 8-9.5 1-3 3.6-5.5 7-5.5 2.4 0 3.8 1.4 4 3.4l-3.4 1.2c-.4 3.6-2.2 6.4-5.4 7.6l-.6 2.8z" fill="#84CC16"/><circle cx="17.4" cy="8.2" r="1" fill="#1f2937" stroke="none"/><path d="M7 17.5l1.2-2.6M10 16.6l.6-2.6" fill="none" stroke-width="1.4"/>`,
 ch15:`<path d="M2 15.5c3 4.6 17 4.6 20 0-2-2.4-18-2.4-20 0z" fill="#A16207"/><path d="M12 3c3.4 0 6 4.8 6 8.4a6 6 0 0 1-12 0C6 7.8 8.6 3 12 3z" fill="url(#siFg)"/><path d="M8.5 9.5l1.8 1.2 1.7-1.8 1.7 1.8 1.8-1.2" fill="none" stroke-width="1.3"/>${SI_HL(10,6.4,1.3)}`,
 time:`<circle cx="12" cy="13" r="8.4" fill="#fff"/><path d="M12 8.6V13l3 2" fill="none" stroke-width="2.2"/><path d="M9.6 2.6h4.8" fill="none" stroke-width="2.2"/>`};
const SI_DEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="siFg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD23F"/><stop offset="1" stop-color="#FF8A3D"/></linearGradient></defs></svg>';
try{document.body.insertAdjacentHTML('beforeend',SI_DEFS)}catch(e){}
function si(k,c){return `<svg class="si${c?' '+c:''}" viewBox="0 0 24 24" stroke="#1f2937" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${SI[k]||''}</svg>`}
/* 별 n개(채움)+빈 별 */
function siStars(n,c){let h='';for(let i=0;i<3;i++)h+=si(i<n?'star':'star0',c);return h}
/* 설명서(index.html)의 <i data-si="키"></i> 자리에 아이콘 넣기 */
try{document.querySelectorAll('[data-si]').forEach(e=>{e.outerHTML=si(e.dataset.si)})}catch(e){}
