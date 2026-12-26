/* 步骤教学内联 SVG 插画：全部本地生成，无外链资源 */
export function lessonIllustration(stepIndex = 0, title = '') {
  const leaves = [
    `<path d="M450 350 C430 285 440 210 455 150 C470 210 480 285 450 350Z" fill="#d9823b" stroke="#8d5b2c" stroke-width="2"/>
     <path d="M450 348 L455 156" stroke="#7d4f24" stroke-width="2"/>
     <path d="M390 350 Q420 310 450 300 T510 350" stroke="#3f7a5a" stroke-width="2" fill="none" opacity=".6"/>`,
    `<path d="M450 340 C395 290 360 225 388 175 C420 205 442 270 450 340Z" fill="#c97638" stroke="#8d5b2c" stroke-width="2"/>
     <path d="M450 340 C505 290 540 225 512 175 C480 205 458 270 450 340Z" fill="#e4a86c" stroke="#8d5b2c" stroke-width="2"/>
     <path d="M450 340 L450 180" stroke="#7d4f24" stroke-width="2" stroke-dasharray="5 4"/>`,
    `<g fill="#d9823b" stroke="#8d5b2c" stroke-width="1.6">
       <path d="M450 345 C420 285 400 220 428 170 C448 215 455 285 450 345Z"/>
       <path d="M450 345 C480 285 500 220 472 170 C452 215 445 285 450 345Z" fill="#e4a86c"/>
       <path d="M450 345 C375 310 335 250 360 205 C405 235 435 290 450 345Z" fill="#c97638"/>
       <path d="M450 345 C525 310 565 250 540 205 C495 235 465 290 450 345Z" fill="#c97638"/>
     </g>
     <circle cx="450" cy="345" r="15" fill="#b23a32"/>`,
    `<circle cx="450" cy="330" r="20" fill="#b23a32"/>
     <path d="M450 330 C-0 0" stroke="#b23a32" stroke-width="2" fill="none"/>
     <g stroke="#8d5b2c" stroke-width="2" fill="none">
       <path d="M420 330 Q400 300 370 310"/><path d="M480 330 Q500 300 530 310"/>
       <path d="M430 345 Q410 375 385 365"/><path d="M470 345 Q490 375 515 365"/>
     </g>
     <rect x="402" y="368" width="96" height="10" rx="5" fill="#c5a06b"/>`
  ];
  const i = Math.abs(Number(stepIndex) || 0) % 4;
  const safeTitle = String(title || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  return `<svg viewBox="0 0 900 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${safeTitle} 分步图文示范">
    <defs>
      <linearGradient id="lsBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7eedc"/><stop offset="1" stop-color="#e5d3b7"/></linearGradient>
      <radialGradient id="lsGlow" cx="50%" cy="42%" r="52%"><stop offset="0" stop-color="#fffaf0" stop-opacity=".9"/><stop offset="1" stop-color="#fffaf0" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="900" height="440" fill="url(#lsBg)"/>
    <circle cx="450" cy="220" r="220" fill="url(#lsGlow)"/>
    <path d="M0 360 Q180 320 340 355 T680 345 T900 360 V440 H0Z" fill="#245a5b" opacity=".10"/>
    <path d="M0 392 Q220 355 460 388 T900 375 V440 H0Z" fill="#245a5b" opacity=".16"/>
    <circle cx="450" cy="230" r="168" fill="none" stroke="#c5a06b" stroke-width="1.4" stroke-dasharray="6 8" opacity=".65"/>
    <g transform="translate(0 15)">${leaves[i]}</g>
    <g transform="translate(760 74)" opacity=".85">
      <path d="M0 0 C-10-11-20-7-17 3 C-14 11-4 10 0 0Z" fill="#f0d2a8" stroke="#8d5b2c" stroke-width="1"/>
      <path d="M0 0 C10-11 20-7 17 3 C14 11 4 10 0 0Z" fill="#f0d2a8" stroke="#8d5b2c" stroke-width="1"/>
      <path d="M0 0 V13" stroke="#8d5b2c" stroke-width="1.4"/>
    </g>
    <text x="130" y="92" fill="#5d716c" font-size="13" font-family="Songti SC,serif" letter-spacing="2">一叶一编 · 顺脉成荷</text>
    <text x="130" y="116" fill="#b5651c" font-size="11" font-family="PingFang SC,sans-serif">图文教学示范 · 步骤 ${String(i + 1).padStart(2, '0')}</text>
  </svg>`;
}
