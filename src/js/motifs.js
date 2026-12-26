/* 本地内联 SVG 装饰图库：水墨山景、荷叶、棕编荷花、蝴蝶、浅金荷纹
   纯本地矢量，无外链依赖；通过 <svg><use href="#motif-*"/></svg> 复用 */
export const MOTIFS = `
<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>
  <linearGradient id="m-petal" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#F2C89A"/><stop offset=".52" stop-color="#D99851"/><stop offset="1" stop-color="#B86E32"/>
  </linearGradient>
  <linearGradient id="m-petal2" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#F5D5A8"/><stop offset="1" stop-color="#C57C3E"/>
  </linearGradient>
  <linearGradient id="m-leaf" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#7EA18A"/><stop offset="1" stop-color="#2F5A4A"/>
  </linearGradient>
  <linearGradient id="m-paper" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#FCF9F1"/><stop offset="1" stop-color="#EFE7D5"/>
  </linearGradient>
  <pattern id="m-weave" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
    <path d="M0 0V10M5 0V10" stroke="#7B451C" stroke-width=".7" opacity=".28"/>
    <path d="M0 5H10" stroke="#FFF1D8" stroke-width=".6" opacity=".35"/>
  </pattern>
  <pattern id="m-weave-green" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)">
    <path d="M0 0V9M4.5 0V9" stroke="#1E4037" stroke-width=".7" opacity=".26"/>
    <path d="M0 4.5H9" stroke="#D7E6D3" stroke-width=".55" opacity=".3"/>
  </pattern>

  <!-- 水墨山景 -->
  <symbol id="motif-ink-mountains" viewBox="0 0 600 160" preserveAspectRatio="none">
    <path d="M0 160V112c48-8 76-46 118-52 34-5 56 26 88 18 38-10 62-58 104-60 48-2 68 42 108 46 38 4 62-20 96-16 34 4 56 30 86 34v78Z" fill="#1F3B39" opacity=".16"/>
    <path d="M0 160v-30c54-4 86-32 134-28 44 4 66 34 112 24 48-10 66-46 114-42 42 4 62 32 106 32 44 0 76-22 134-14v58Z" fill="#1F3B39" opacity=".22"/>
    <path d="M0 160v-16c70 4 116-14 170-10 52 4 80 18 132 12 62-7 94-22 150-14 50 7 94 20 148 14v14Z" fill="#1F3B39" opacity=".28"/>
    <path d="M40 92c40-6 74 2 112 4M280 78c36-4 68 6 102 6M460 96c34-3 62 2 96 5" stroke="#FCF9F1" stroke-width="3" opacity=".5" fill="none" stroke-linecap="round"/>
    <path d="M430 38q6-5 12 0 6-5 12 0M460 28q5-4 10 0 5-4 10 0" stroke="#1F3B39" stroke-width="1.6" fill="none" opacity=".5"/>
  </symbol>

  <!-- 浅墨远山 -->
  <symbol id="motif-hills" viewBox="0 0 1200 96" preserveAspectRatio="none">
    <path d="M0 96V70Q90 30 180 62T380 54T600 68T820 44T1020 62T1200 40V96Z" fill="#6D877E" opacity=".30"/>
    <path d="M0 96V82Q120 52 240 76T480 72T720 80T960 66T1200 78V96Z" fill="#3F7A5A" opacity=".22"/>
    <path d="M0 92h1200" stroke="#C5A06B" stroke-width="1" opacity=".35" stroke-dasharray="20 12"/>
  </symbol>

  <!-- 荷叶（墨绿 + 浅金脉络） -->
  <symbol id="motif-lotus-leaf" viewBox="0 0 240 160">
    <ellipse cx="122" cy="130" rx="82" ry="10" fill="#1F3B39" opacity=".08"/>
    <g transform="translate(120,76)">
      <path d="M0 0 62-14A70 52 0 1 0 62 14Z" fill="url(#m-leaf)" stroke="#2A4A40" stroke-width="1.5"/>
      <path d="M0 0 62-14A70 52 0 1 0 62 14Z" fill="url(#m-weave-green)"/>
      <g stroke="#D7E6D3" stroke-width="1" opacity=".62" fill="none">
        <path d="M0 0-62-4M0 0-52-34M0 0-22-49M0 0 16-50M0 0 52-30M0 0 62 8M0 0-54 30M0 0-18 48M0 0 26 47"/>
      </g>
      <circle cx="0" cy="0" r="5" fill="#E2C48F" stroke="#9E6C36" stroke-width="1"/>
      <path d="M-68-12c-6 10-6 24 0 34" stroke="#2A4A40" stroke-width="1.6" fill="none"/>
    </g>
  </symbol>

  <!-- 棕编蝴蝶 -->
  <symbol id="motif-butterfly" viewBox="0 0 80 70">
    <path d="M40 34C28 12 8 6 6 22c-2 12 12 18 24 18-12 2-20 10-14 20 6 10 20 4 24-14" fill="#D68C49" opacity=".9" stroke="#9B5726" stroke-width="1"/>
    <path d="M40 34C52 12 72 6 74 22c2 12-12 18-24 18 12 2 20 10 14 20-6 10-20 4-24-14" fill="#E5AE70" opacity=".92" stroke="#9B5726" stroke-width="1"/>
    <path d="M40 34C30 18 16 16 16 25c0 7 10 10 20 10M40 34c10-16 24-18 24-9 0 7-10 10-20 10" fill="none" stroke="#FFF2DA" stroke-width="1.2" opacity=".8"/>
    <path d="M40 22v32M40 24c-3-7-7-11-11-13M40 24c3-7 7-11 11-13" fill="none" stroke="#1F3B3A" stroke-width="2" stroke-linecap="round"/>
    <circle cx="18" cy="24" r="2.5" fill="#1F3B3A" opacity=".6"/><circle cx="62" cy="24" r="2.5" fill="#1F3B3A" opacity=".6"/>
    <circle cx="22" cy="52" r="2" fill="#B23A32" opacity=".6"/><circle cx="58" cy="52" r="2" fill="#B23A32" opacity=".6"/>
  </symbol>

  <!-- 浅金色线描荷瓣纹样 -->
  <symbol id="motif-lotus-line" viewBox="0 0 470 290">
    <g opacity=".5" fill="none" stroke="#C5A06B" stroke-width="1.3">
      <circle cx="332" cy="132" r="116"/><circle cx="332" cy="132" r="96" stroke-dasharray="4 7"/><circle cx="332" cy="132" r="64" opacity=".6"/>
      <path d="M332 132C300 96 268 86 244 102C256 128 290 140 332 132Z"/>
      <path d="M332 132C364 96 396 86 420 102C408 128 374 140 332 132Z"/>
      <path d="M332 132C312 82 314 42 332 24C350 42 352 82 332 132Z"/>
      <path d="M332 132C284 142 250 168 250 194C284 196 316 172 332 132Z"/>
      <path d="M332 132C380 142 414 168 414 194C380 196 348 172 332 132Z"/>
      <path d="M332 132C316 174 316 216 332 240C348 216 348 174 332 132Z"/>
      <path d="M118 200C142 180 178 186 192 208C172 226 138 224 118 200Z"/>
      <path d="M110 226C130 210 158 214 168 232"/>
    </g>
    <use href="#motif-butterfly" transform="translate(168 76) rotate(-14) scale(1.35)" opacity=".55"/>
    <use href="#motif-butterfly" transform="translate(424 214) rotate(18) scale(.85)" opacity=".4"/>
  </symbol>

  <!-- 棕编荷花主视觉：棕编花瓣 + 荷叶墨绿 + 荷花粉晕 + 蝴蝶 -->
  <symbol id="motif-hero-lotus" viewBox="0 0 340 260">
    <ellipse cx="176" cy="222" rx="132" ry="20" fill="#1F3B39" opacity=".08"/>
    <path d="M174 168c-4 24 6 38-4 58" stroke="#3F7A5A" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M174 168c-4 24 6 38-4 58" stroke="#E2C48F" stroke-width="1.4" stroke-dasharray="5 5" fill="none"/>
    <g transform="translate(58,166) scale(.95)"><use href="#motif-lotus-leaf"/></g>
    <g transform="translate(196,184) scale(.72)"><use href="#motif-lotus-leaf"/></g>
    <g transform="translate(174,132)">
      <path d="M0 34C-62 10-74-46-26-82-12-48-4-16 0 34Z" fill="url(#m-petal)" stroke="#965424" stroke-width="1.3"/>
      <path d="M0 34C62 10 74-46 26-82 12-48 4-16 0 34Z" fill="url(#m-petal)" stroke="#965424" stroke-width="1.3"/>
      <path d="M0 34C-62 10-74-46-26-82-12-48-4-16 0 34Z" fill="url(#m-weave)"/>
      <path d="M0 34C62 10 74-46 26-82 12-48 4-16 0 34Z" fill="url(#m-weave)"/>
      <path d="M0 36C-44 24-68-12-50-54-18-36-6-6 0 36Z" fill="#E6A59E" opacity=".72"/>
      <path d="M0 36C44 24 68-12 50-54 18-36 6-6 0 36Z" fill="#E6A59E" opacity=".72"/>
      <path d="M0 36C-44 24-68-12-50-54-18-36-6-6 0 36Z" fill="url(#m-petal2)" opacity=".7" stroke="#A6622B" stroke-width="1.2"/>
      <path d="M0 36C44 24 68-12 50-54 18-36 6-6 0 36Z" fill="url(#m-petal2)" opacity=".7" stroke="#A6622B" stroke-width="1.2"/>
      <path d="M0 38C-24 26-32-10-12-44 6-22 8 8 0 38Z" fill="#F3D39D" stroke="#B07134" stroke-width="1.1"/>
      <path d="M0 38C24 26 32-10 12-44-6-22-8 8 0 38Z" fill="#F3D39D" stroke="#B07134" stroke-width="1.1"/>
      <ellipse cx="0" cy="-10" rx="17" ry="12" fill="#82A06E" stroke="#476A50" stroke-width="1.1"/>
      <g fill="#E8D6A3"><circle cx="-8" cy="-12" r="2"/><circle cx="0" cy="-15" r="2"/><circle cx="8" cy="-12" r="2"/><circle cx="-4" cy="-6" r="2"/><circle cx="5" cy="-6" r="2"/></g>
    </g>
    <use href="#motif-butterfly" x="252" y="34" width="66" height="58"/>
    <path d="M16 226c34-6 66-6 96 0M226 232c32-6 64-6 92 0" stroke="#3F7A5A" stroke-width="1.3" opacity=".45" fill="none"/>
  </symbol>

  <!-- 非遗朱红方印 -->
  <symbol id="motif-seal" viewBox="0 0 64 64">
    <rect x="4" y="4" width="56" height="56" rx="6" fill="#B23A32"/>
    <rect x="9" y="9" width="46" height="46" rx="3" fill="none" stroke="#F7F2E7" stroke-width="1.4" opacity=".75"/>
    <text x="32" y="43" text-anchor="middle" font-family="KaiTi, STKaiti, serif" font-size="32" fill="#FBF8F0">荷</text>
  </symbol>

  <!-- 欢迎横幅右侧：大幅棕编荷花与荷叶 · 东方美学主视觉 -->
  <symbol id="motif-welcome-lotus" viewBox="0 0 520 340">
    <ellipse cx="290" cy="306" rx="210" ry="18" fill="#1F3B39" opacity=".1"/>
    <path d="M288 240c-6 28 10 44-2 66" stroke="#3F7A5A" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M288 240c-6 28 10 44-2 66" stroke="#E2C48F" stroke-width="1.6" stroke-dasharray="6 6" fill="none"/>
    <g transform="translate(58,220) scale(1.25)"><use href="#motif-lotus-leaf"/></g>
    <g transform="translate(300,238) scale(.95)"><use href="#motif-lotus-leaf"/></g>
    <g transform="translate(286,188) scale(1.32)">
      <path d="M0 38C-74 12-88-58-32-98-14-58-5-18 0 38Z" fill="url(#m-petal)" stroke="#965424" stroke-width="1.4"/>
      <path d="M0 38C74 12 88-58 32-98 14-58 5-18 0 38Z" fill="url(#m-petal)" stroke="#965424" stroke-width="1.4"/>
      <path d="M0 38C-74 12-88-58-32-98-14-58-5-18 0 38Z" fill="url(#m-weave)"/>
      <path d="M0 38C74 12 88-58 32-98 14-58 5-18 0 38Z" fill="url(#m-weave)"/>
      <path d="M0 40C-54 26-82-16-60-64-22-42-7-6 0 40Z" fill="#E6A59E" opacity=".78"/>
      <path d="M0 40C54 26 82-16 60-64 22-42 7-6 0 40Z" fill="#E6A59E" opacity=".78"/>
      <path d="M0 40C-54 26-82-16-60-64-22-42-7-6 0 40Z" fill="url(#m-petal2)" opacity=".72" stroke="#A6622B" stroke-width="1.3"/>
      <path d="M0 40C54 26 82-16 60-64 22-42 7-6 0 40Z" fill="url(#m-petal2)" opacity=".72" stroke="#A6622B" stroke-width="1.3"/>
      <path d="M0 40C-30 26-40-12-16-54 8-26 10 8 0 40Z" fill="#F3D39D" stroke="#B07134" stroke-width="1.2"/>
      <path d="M0 40C30 26 40-12 16-54-8-26-10 8 0 40Z" fill="#F3D39D" stroke="#B07134" stroke-width="1.2"/>
      <path d="M0 42C-16 26-20-10-8-38 10-16 12 14 0 42Z" fill="url(#m-weave)" opacity=".75" stroke="#A6622B" stroke-width="1"/>
      <ellipse cx="0" cy="-12" rx="20" ry="14" fill="#82A06E" stroke="#476A50" stroke-width="1.2"/>
      <g fill="#E8D6A3"><circle cx="-10" cy="-14" r="2.4"/><circle cx="0" cy="-18" r="2.4"/><circle cx="10" cy="-14" r="2.4"/><circle cx="-5" cy="-7" r="2.4"/><circle cx="6" cy="-7" r="2.4"/></g>
    </g>
    <use href="#motif-butterfly" transform="translate(404,54) rotate(12) scale(1.05)"/>
    <use href="#motif-butterfly" transform="translate(94,104) rotate(-18) scale(.7)" opacity=".8"/>
    <path d="M26 300c44-8 92-8 138 0M352 308c44-8 92-8 140 0" stroke="#3F7A5A" stroke-width="1.4" opacity=".45" fill="none"/>
  </symbol>
</defs>
</svg>`;

export function motif(id, cls = 'ink-decor') {
  return `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#${id}"/></svg>`;
}
