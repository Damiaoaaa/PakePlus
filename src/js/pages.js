import { ASSETS, BRAND, COURSES, COURSE_COVERS, PRACTICES, MESSAGES, STAGES, FEEDBACK_RULES } from '../data/content.js';
import * as S from '../data/store.js';
import { getState, save, reset, unreadCount, courseById } from '../data/store.js';
import { icon, esc } from './icons.js';
import { motif } from './motifs.js';
import { lessonIllustration } from './lesson-art.js';

/* ===== 章节练习选择题：自动判分与答案解析 ===== */
export const CHAPTER_QUIZZES = {
  s1: [{ id: 'q1', title: '挑选贵港嫩棕叶时，最可靠的判断标准是？', options: ['叶面干硬、色泽发白', '叶面润泽、主脉柔韧且无虫眼裂纹', '叶片越厚越好'], answer: 1, explain: '嫩棕叶以色泽润泽、主脉柔韧、无虫眼裂纹为准；发脆干硬的老棕叶易断纹，不宜起瓣。' }],
  s2: [{ id: 'q1', title: '棕叶表面过干、容易断纹时应如何处理？', options: ['反复水煮软化', '顺脉用力拉扯', '喷少量清水静置约 3 分钟并覆湿布回润'], answer: 2, explain: '叶面过干可喷少量清水静置 3 分钟回润，切忌反复水煮或逆脉拉扯。' }],
  s3: [{ id: 'q1', title: '制作荷花花瓣时，棕叶斜折应沿什么方向进行？', options: ['逆叶脉向左硬折', '顺叶脉向外 45° 斜折', '横向对折压平'], answer: 1, explain: '顺叶脉向外 45° 斜折，折面平整且不易回弹；逆脉折容易断纹。' }],
  s4: [{ id: 'q1', title: '内外双层花瓣排布时，外层花瓣应如何安排？', options: ['与内层完全重合并拢', '错开半瓣间距插编并略收起翘角度', '全部向内卷曲抱芯'], answer: 1, explain: '内层 6 瓣抱芯、外层错位排布，起翘角度略收约 5°，花形才饱满挺括。' }],
  s5: [{ id: 'q1', title: '莲蓬口沿收口前，怎样做更挺括平整？', options: ['收最后两针前将棕丝略湿润再拉紧', '用胶水大面积粘固', '直接剪断余丝不回穿'], answer: 0, explain: '收最后两针前略湿润棕丝再拉紧，并回穿锁扣，口沿更干净平整。' }],
  s6: [{ id: 'q1', title: '荷叶平编收边时，怎样避免边缘松垮变形？', options: ['棕丝保持干硬', '边编边随意加力', '保持棕丝湿度均匀，每绕两圈回穿锁扣一次'], answer: 2, explain: '棕丝湿度均匀、每绕两圈回穿一次，边缘才能挺括且带自然波浪。' }],
  s7: [{ id: 'q1', title: '棕编荷花成品上色固形后应如何养护？', options: ['阳光暴晒快速定型', '阴处平放定型 24 小时并防潮防虫装框', '频繁喷水保持湿润'], answer: 1, explain: '薄涂环保固色剂后阴处平放定型 24 小时，装框密封防潮防虫，避免暴晒脆裂。' }]
};

export function statusClass(kind) {
  if (kind === 'auto') return 'tag-seal';
  if (kind === 'sample') return 'tag-green';
  return 'tag-muted';
}

/* 首页右下方练习反馈列表：作品缩略图、练习名称、提交时间、反馈摘要、状态标签 */
export function renderFeedbackList(limit = 4) {
  const items = S.getFeedbackItems().slice(0, limit);
  if (!items.length) return '<div class="pf-empty">暂无练习反馈，完成章节选择题或保存作品后即可查看。</div>';
  const hero = `<img src="${ASSETS.courseSquare}" alt="棕编荷花示范作品缩略图">`;
  return items.map(it => `<div class="pf-item">
    <button class="pf-thumb" type="button" data-action="viewHistory" data-id="${esc(it.practiceId)}" aria-label="查看 ${esc(it.title)} 历史详情">
      ${it.thumb ? `<img src="${it.thumb}" alt="${esc(it.title)} 作品缩略图">` : hero}
    </button>
    <div class="pf-info">
      <h4>${esc(it.title)}</h4>
      <time>${esc(it.time)}</time>
      <p>${esc(it.summary)}</p>
    </div>
    <span class="tag ${statusClass(it.kind)} pf-status">${esc(it.status)}</span>
  </div>`).join('');
}

const QUIZ_BANK = {
  s1: [
    { id: 's1-q1', title: '贵港棕编荷花常用的主料是？', options: ['一年生嫩棕叶', '塑料编织带', '牛皮纸'], answer: 0, explain: '贵港棕编荷花选用一年生嫩棕叶，柔韧且有自然光泽。' },
    { id: 's1-q2', title: '备料时，备用棕叶应如何保持湿度？', options: ['暴晒至干透', '用湿布覆盖暂存的棕叶', '浸泡一整夜'], answer: 1, explain: '暂不使用的棕叶以湿布覆存，保持微润即可，切忌暴晒或久泡。' }
  ],
  s2: [
    { id: 's2-q1', title: '剖丝时应沿什么方向操作？', options: ['逆主脉快速撕拉', '顺主脉匀力剖分抽丝', '任意横向切断'], answer: 1, explain: '顺主脉剖分并匀力抽拉，边缘齐整不起毛刺；逆脉必起毛刺。' },
    { id: 's2-q2', title: '煮叶后正确的晾晒方式是？', options: ['阳光下暴晒至发脆', '摊平阴干至表面不粘手、仍带韧性', '直接湿态起编'], answer: 1, explain: '竹夹取出摊平，阴处晾至微润不粘手，保留柔韧性，避免暴晒脆裂。' }
  ],
  s3: [
    { id: 's3-q1', title: '压一挑一编纹怎样保持编面平整？', options: ['每编两行回拉收紧一次，力度均匀', '越紧越好不必回拉', '只压不挑'], answer: 0, explain: '经纬交错压一挑一，每编两行回拉收紧，力度均匀才不起波浪。' },
    { id: 's3-q2', title: '45° 斜折时压痕应如何处理？', options: ['反复来回折多次', '顺脉一次压实折痕', '只用指甲划出印子'], answer: 1, explain: '折痕一次压实，反复回折容易伤叶脉导致断纹。' }
  ],
  s4: [
    { id: 's4-q1', title: '三回折起瓣的三个回折顺序是？', options: ['定瓣基 → 起翘 → 压边收口', '先剪断 → 上胶 → 压平', '只折一次即可'], answer: 0, explain: '第一次回折定瓣基，第二次起翘，第三次压边收口，每次顺脉压实。' },
    { id: 's4-q2', title: '内外双层 16 瓣的错位排布要点是？', options: ['内层 6 瓣起翘、外层 10 瓣错开半瓣间距', '内外瓣完全对齐堆叠', '全部等长不分层'], answer: 0, explain: '内层 6 瓣抱芯起翘、外层 10 瓣错位舒展，每瓣压住前一瓣约三分之一。' }
  ],
  s5: [
    { id: 's5-q1', title: '花蕊与花托固定时，线头如何处理？', options: ['留在花瓣正面作装饰', '由花托回穿锁扣并藏入托底', '用胶水糊住'], answer: 1, explain: '棉线绕花芯两圈后由花托回穿锁扣，线头藏入托底，正面整洁不露结。' },
    { id: 's5-q2', title: '莲蓬底盘起芯的直径约为多少？', options: ['约 3 厘米', '约 30 厘米', '越大约好'], answer: 0, explain: '细棕丝绕芯起编莲蓬底盘，直径约 3 厘米，口沿回穿锁扣收齐。' }
  ],
  s6: [
    { id: 's6-q1', title: '荷叶叶缘平编收边的正确做法是？', options: ['每绕两圈回穿锁扣一次，轻捏出自然波浪', '一圈到底不回穿', '边缘越紧越好不塑形'], answer: 0, explain: '沿外圈平编加厚两圈，每绕两圈回穿一次，再轻捏叶缘形成自然波浪。' },
    { id: 's6-q2', title: '三股绞编花茎要兼顾什么？', options: ['只用一股细丝', '挺度与柔韧，支撑整花不塌陷', '越软越好'], answer: 1, explain: '三股细棕丝等距绞编，兼顾挺度与柔韧，与荷叶底托自然衔接。' }
  ],
  s7: [
    { id: 's7-q1', title: '棕编蝴蝶蝶翼对称的关键是？', options: ['左右等尺寸裁片与镜像三回折', '随意折出即可', '只编一侧'], answer: 0, explain: '左右蝶翼采用等尺寸裁片与镜像折法，触须收尾减一折更显轻盈。' },
    { id: 's7-q2', title: '作品上色固形后应避免什么？', options: ['阴处平放定型', '暴晒与潮湿环境', '装框密封'], answer: 1, explain: '薄涂固色剂后阴处平放定型 24 小时，避免暴晒脆裂与潮湿霉变。' }
  ]
};

function quizCardHtml(p, idx = 0) {
  const q = QUIZ_BANK[p.stage]?.[idx] || CHAPTER_QUIZZES[p.stage] || QUIZ_BANK.s3[0];
  const quizzes = S.getChapterQuiz(p.id) || [];
  const latestQuiz = quizzes[0] || null;
  return `<div class="quiz-box" data-quiz-practice="${p.id}">
    <div class="quiz-head"><span class="tag tag-seal">章节练习 · 选择题</span><span>自动判分 · 含答案解析</span></div>
    <h4 class="quiz-question">第 ${idx + 1} 题：${esc(q.title)}</h4>
    <div class="quiz-options">${q.options.map((opt, i) => `<button class="quiz-option" type="button" data-action="answerQuiz" data-id="${p.id}" data-qidx="${idx}" data-opt="${i}"><b>${'ABCD'[i]}</b><span>${esc(opt)}</span></button>`).join('')}</div>
    <div class="quiz-feedback" id="quizFb-${p.id}">${latestQuiz ? `上次自动评分：${latestQuiz.score} 分（答对 ${latestQuiz.correct}/${latestQuiz.total} 题）· ${esc(latestQuiz.time)}` : '点击选项后立即自动判分并查看答案解析。'}</div>
  </div>`;
}

function historyHtml(p) {
  const sub = S.getSubmission(p.id);
  const quizzes = S.getChapterQuiz(p.id) || [];
  if (!sub && !quizzes.length) return '<div class="pf-empty">该练习暂无本地保存记录。</div>';
  const records = [];
  if (sub) {
    records.push(...(sub.history || []), {
      recordId: sub.recordId || 'cur', title: sub.title, note: sub.note, problems: sub.problems,
      images: sub.images || [], minutes: sub.minutes, time: sub.time,
      status: sub.status, feedbackKind: sub.feedbackKind, feedback: sub.feedback, isCurrent: true
    });
  }
  quizzes.forEach((q, i) => records.push({
    recordId: 'quiz-' + i, title: p.title + ' · 章节选择题', note: '章节选择题自动判分（含答案解析）',
    images: [], minutes: 0, time: q.time, status: '自动评分', feedbackKind: '自动评分',
    quiz: q, isCurrent: false
  }));
  const all = records.filter(x => x.title || x.note || x.time);
  return all.map((h, i) => {
    const isSample = h.feedbackKind === '示例点评';
    const isAuto = h.feedbackKind === '自动评分';
    const kindLabel = isSample ? '示例点评' : (isAuto ? '自动评分' : '本地保存');
    return `<div class="history-card ${h.isCurrent ? 'current' : ''}" data-history="${esc(h.recordId || i)}">
      <div class="history-head"><div><strong>${esc(h.title || p.title)}</strong><time>${esc(h.time || '')}</time></div>
        <span class="tag ${isSample ? 'tag-green' : (isAuto ? 'tag-seal' : 'tag-muted')}">${kindLabel}</span></div>
      ${(h.images || []).length ? `<div class="history-imgs">${h.images.map(im => `<button type="button" data-action="zoomImage" data-src="${esc(im.dataUrl)}" aria-label="放大作品图片"><img src="${esc(im.dataUrl)}" alt="作品预览"></button>`).join('')}</div>` : ''}
      <p class="history-note">${esc(h.note || '（未填写练习说明）')}</p>
      ${h.problems ? `<p class="history-note"><b>遇到的问题：</b>${esc(h.problems)}</p>` : ''}
      <div class="history-meta">${h.minutes || 0} 分钟 · ${h.isCurrent ? '当前记录（本地浏览器）' : '已归档历史记录'} · 无教师人工批阅</div>
      ${isSample && h.feedback ? `<div class="sample-note"><span class="tag tag-green">示例点评 · 非本人作品评价</span><strong>${esc(h.feedback.teacher)} · ${esc(h.feedback.score || h.feedback.level)} · ${esc(h.feedback.date)}</strong><p>${esc(h.feedback.comment)}</p></div>` : ''}
      ${isAuto && h.quiz ? `<div class="sample-note auto"><span class="tag tag-seal">自动评分 · 章节选择题</span><p>得分 ${h.quiz.score} 分（答对 ${h.quiz.correct}/${h.quiz.total} 题），${esc(h.quiz.time)}。</p></div>` : ''}
    </div>`;
  }).join('');
}

export function renderPractice(ctx) {
  const s = getState();
  const isManage = ctx.id === 'practiceManage';
  if (isManage) {
    const items = S.getFeedbackItems();
    const filter = ctx.query.kind || '全部';
    const list = filter === '全部' ? items : items.filter(it => it.status === filter);
    return `${pageHead('练习反馈管理 · 本地记录', '练习反馈与历史详情', '按状态区分自动评分、本地保存与示例点评，示例点评不代表教师批阅',
        `<a class="btn btn-primary" href="#/practice">${icon('brush')} 前往练习学习</a>`)}
      <div class="pf-manage-notice">
        <span class="tag tag-seal">自动评分</span> 章节选择题由系统按标准答案判分并给出解析；
        <span class="tag tag-muted">本地保存</span> 作品图片压缩后与练习说明写入本机浏览器；
        <span class="tag tag-green">示例点评</span> 预置往期示范作品评语，仅作对照，非本人教师批阅。
      </div>
      <div class="filters">${['全部', '自动评分', '本地已保存', '示例点评'].map(f => `<button class="filter-btn ${filter === f ? 'active' : ''}" data-filter="${f}" data-filter-type="kind">${f}</button>`).join('')}</div>
      <div class="card pf-manage-list">${list.length ? list.map(it => `<div class="list-item pf-row">
        <div class="thumb"><img src="${it.thumb || ASSETS.courseSquare}" alt="${esc(it.title)} 作品缩略图" loading="lazy"></div>
        <div class="info"><h4>${esc(it.title)}</h4><p>${esc(it.time)} · ${esc(it.summary)}</p></div>
        <div class="right"><span class="tag ${statusClass(it.kind)}">${esc(it.status)}</span>
          <button class="btn btn-ghost" type="button" data-action="viewHistory" data-id="${esc(it.practiceId)}">查看历史详情 →</button></div>
      </div>`).join('') : '<div class="pf-empty">暂无符合条件的练习反馈记录。</div>'}</div>`;
  }
  const filter = ctx.query.status || '全部';
  const filters = ['全部', '待练习', '待完成', '本地已保存', '示例点评'];
  const statusOf = p => s.submissions[p.id]?.feedbackKind === '示例点评' ? '示例点评'
    : (s.submissions[p.id] ? '本地已保存' : p.status);
  const list = PRACTICES.filter(p => filter === '全部' || statusOf(p) === filter);
  const right = `<div style="display:flex;flex-direction:column;gap:18px">
      <div class="card practice-feedback-panel" id="practiceFeedbackPanel">
        <div class="sec-head" style="margin-bottom:10px"><div><h2 style="font-size:18px">练习反馈</h2><p>作品缩略图 · 提交时间 · 反馈摘要 · 状态标签</p></div><a href="#/practiceManage">全部</a></div>
        <div class="pf-list">${renderFeedbackList(5)}</div>
      </div>
      <div class="card" style="padding:18px">
        <h3 style="font-family:var(--kai);font-size:18px;font-weight:400">反馈类型说明</h3>
        <div class="pf-legend"><span class="tag tag-seal">自动评分</span><p>章节选择题自动判分并显示答案解析</p></div>
        <div class="pf-legend"><span class="tag tag-muted">本地已保存</span><p>作品缩略图与练习说明仅存本机浏览器，无教师批阅</p></div>
        <div class="pf-legend"><span class="tag tag-green">示例点评</span><p>往期学员示范评语，非本人作品评价</p></div>
      </div>
    </div>`;
  return `${pageHead('实践练习 · 章节自测与作品留存', '一编一折见匠心', '按课程节奏完成章节选择题、棕编作品拍照与练习说明，全部记录保存在本机浏览器',
      `<a class="btn btn-primary" href="#/practiceDetail/p3">${icon('upload')} 提交作品</a>`)}
    <div class="stat-grid">
      <div class="card stat-card"><div class="stat-icon">${icon('edit')}</div><div><div class="num">${PRACTICES.length}</div><div class="label">练习任务总数</div></div></div>
      <div class="card stat-card"><div class="stat-icon green">${icon('check')}</div><div><div class="num">${PRACTICES.filter(p => statusOf(p) === '示例点评').length}</div><div class="label">示例点评</div></div></div>
      <div class="card stat-card"><div class="stat-icon seal">${icon('clock')}</div><div><div class="num">${PRACTICES.filter(p => statusOf(p) !== '示例点评').length}</div><div class="label">待完成</div></div></div>
    </div>
    <div class="filters">${filters.map(f => `<button class="filter-btn ${filter === f ? 'active' : ''}" data-filter="${f}" data-filter-type="status">${f}</button>`).join('')}</div>
    <div class="grid-side"><div class="card">${list.length ? list.map(p => {
      const st = statusOf(p);
      const sub = s.submissions[p.id];
      const thumb = sub?.images?.[0]?.dataUrl || ASSETS.courseSquare;
      return `<div class="list-item">
        <div class="thumb"><img src="${esc(thumb)}" alt="${esc(p.title)}" loading="lazy"></div>
        <div class="info"><h4>${esc(p.title)}</h4><p>${esc(p.course)} · 预计 ${p.minutes} 分钟${sub ? ' · 已记 ' + (sub.minutes || 0) + ' 分' : ' · 截止 ' + p.due}</p></div>
        <div class="right"><span class="tag ${st === '示例点评' ? 'tag-green' : st === '本地已保存' ? 'tag-muted' : st === '待完成' ? 'tag-seal' : 'tag-muted'}">${st}</span>
        <a class="btn btn-ghost" href="#/practiceDetail/${p.id}">查看详情 →</a></div>
      </div>`;
    }).join('') : '<div class="pf-empty">暂无符合条件的练习任务</div>'}</div>${right}</div>`;
}

export function renderPracticeDetail(ctx) {
  const p = PRACTICES.find(x => x.id === ctx.params.id) || PRACTICES[2];
  const s = getState();
  const sub = S.getSubmission(p.id);
  const isSample = sub?.feedbackKind === '示例点评';
  const effectiveStatus = isSample ? '示例点评' : (sub ? (sub.status || '本地已保存') : p.status);
  const fb = isSample ? (sub?.feedback || p.feedback) : null;
  const tab = ctx.query.tab || 'quiz';
  const historyTab = ctx.query.tab === 'history';
  const quizzes = S.getChapterQuiz(p.id) || [];
  const latestQuiz = quizzes[0] || null;
  return `${pageHead('练习详情与作品提交 · ' + p.title, p.title, `${p.course} · 预计 ${p.minutes} 分钟 · 建议提交 ${p.due}`,
      `<span class="tag ${isSample ? 'tag-green' : 'tag-muted'}">${esc(effectiveStatus)}</span>
       <a class="btn btn-ghost" href="#/practiceManage">反馈管理</a>`)}
    <div class="tabs">
      <button class="tab ${!historyTab ? 'active' : ''}" data-filter="${tab === 'submit' ? 'submit' : 'quiz'}" data-filter-type="ptab">章节练习与作品提交</button>
      <button class="tab ${historyTab ? 'active' : ''}" data-filter="history" data-filter-type="ptab">历史详情与反馈 (${(sub?.history?.length || 0) + (sub?.time ? 1 : 0) + quizzes.length})</button>
    </div>
    ${historyTab ? `<div class="card practice-history-panel"><div class="sec-head"><div><h2 style="font-size:19px">历史提交详情</h2><p>本地保存记录与示例点评分开呈现，示例点评不代表教师批阅</p></div></div>${historyHtml(p)}</div>`
    : `<div class="grid-side">
      <div style="display:flex;flex-direction:column;gap:18px">
        ${quizCardHtml(p, 0)}
        <div class="card" style="padding:20px">
          <h2 style="font-family:var(--kai);font-size:21px;font-weight:400">任务要求与参考成品</h2>
          <p style="color:var(--ink-soft);margin:10px 0 14px">${esc(p.note)}</p>
          <div class="step-list">${(p.requirements || []).map((r, i) => `<div class="step-row" style="padding:10px 0"><span class="step-no">${i + 1}</span><div><p>${esc(r)}</p></div></div>`).join('')}</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px">
            <img src="${ASSETS.course}" alt="示范成品 · 俯视" style="width:100%;height:210px;object-fit:cover;border-radius:10px">
            <img src="${ASSETS.courseFull}" alt="参考成品大图" style="width:100%;height:210px;object-fit:cover;border-radius:10px">
          </div>
          <p style="font-size:12px;color:var(--ink-muted);margin-top:8px">参考成品大图 · 内外双层 16 瓣，卷边朝外，编纹清晰（本地素材）</p>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:18px">
        <div class="card" style="padding:20px">
          <h2 style="font-family:var(--kai);font-size:20px;font-weight:400;margin-bottom:4px">提交棕编作品（仅本地保存）</h2>
          <p style="font-size:12px;color:var(--ink-muted);margin-bottom:14px">作品图片压缩后写入本机浏览器 localStorage，不会产生教师评分</p>
          <form id="submitForm" data-practice="${p.id}">
            <div class="field"><label for="workTitle">作品名称 *</label><input id="workTitle" name="title" required maxlength="40" placeholder="如：荷风初绽 · 双层棕编荷花" value="${esc(sub?.title && !isSample ? sub.title : '')}"></div>
            <div class="dropzone" id="dropzone" role="button" tabindex="0" aria-label="点击选择棕编作品本地图片">
              ${icon('upload')}
              <div><strong>点击选择或拖拽棕编作品图片</strong><small>支持 JPG / PNG / WebP，最多 4 张，单张不超过 8 MB，保存时自动压缩预览</small></div>
            </div>
            <input id="workImages" name="images" type="file" accept="image/*" multiple hidden>
            <div class="work-previews" id="workPreviews">${(sub?.images || []).length ? sub.images.map((im, i) => `<div class="work-preview"><img src="${esc(im.dataUrl)}" alt="作品预览 ${i + 1}"><button type="button" data-action="removePreview" data-index="${i}" aria-label="移除预览">×</button></div>`).join('') : ''}</div>
            <div class="field"><label for="workMin">本次练习时长（分钟）</label><input id="workMin" name="minutes" type="number" min="5" max="480" value="${sub?.minutes || p.minutes}"></div>
            <div class="field"><label for="workNote">练习说明 / 习艺心得 *</label><textarea id="workNote" name="note" required maxlength="500" placeholder="记录编法体会、工序收获与自我评价">${esc(sub?.note || '')}</textarea></div>
            <div class="field"><label for="workProblems">遇到的问题（选填）</label><textarea id="workProblems" name="problems" maxlength="300" placeholder="例如：外层花瓣起翘角度不一致">${esc(sub?.problems || '')}</textarea></div>
            <div class="form-actions"><button class="btn btn-primary" type="submit">${icon('upload')} 保存作品记录</button></div>
          </form>
          <div class="pf-legend" style="margin-top:14px"><span class="tag tag-muted">本地保存</span><p>记录含作品缩略图、练习说明与提交时间，可随时在「历史详情」回看。</p></div>
        </div>
        <div class="card" style="padding:18px">
          <h3 style="font-family:var(--kai);font-size:18px;font-weight:400">评价反馈与示例对照</h3>
          <div class="pf-legend" style="margin-top:10px"><span class="tag tag-green">示例点评 · 非本人评价</span><p>以下为预置往期示范作品评语，仅作对照学习，切勿视为真实教师批阅。</p></div>
          ${fb ? `<div class="sample-note"><strong>${esc(fb.teacher)} · ${esc(fb.score || fb.level)} · ${esc(fb.date)}</strong><p>${esc(fb.comment)}</p></div>`
            : '<div class="pf-empty">本练习暂无示例点评，提交后仅显示本地保存状态。</div>'}
          ${latestQuiz ? `<div class="sample-note auto"><span class="tag tag-seal">自动评分记录</span><p>最近一次章节选择题自动判分 ${latestQuiz.score} 分（答对 ${latestQuiz.correct}/${latestQuiz.total} 题），${esc(latestQuiz.time)}。</p></div>` : ''}
        </div>
      </div>
    </div>`}`;
}

const WD = ['日', '一', '二', '三', '四', '五', '六'];
const pad = n => String(n).padStart(2, '0');
const fmtDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseDate = s => { const p = String(s || '').split('-').map(Number); return new Date(p[0] || 2026, (p[1] || 1) - 1, p[2] || 1); };
const addDays = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; };
const mondayOf = d => addDays(d, -((d.getDay() + 6) % 7));
const cnDate = s => { const d = parseDate(s); return `${d.getMonth() + 1}月${d.getDate()}日`; };
const weekName = s => `星期${WD[parseDate(s).getDay()]}`;
const todayDate = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const todayStr = () => fmtDate(todayDate());
const weekRangeOf = s => {
  const ws = mondayOf(parseDate(s || todayStr()));
  return { start: fmtDate(ws), end: fmtDate(addDays(ws, 6)), days: Array.from({ length: 7 }, (_, i) => fmtDate(addDays(ws, i))) };
};
const planCourseHref = (course, stage) => {
  const list = S.getCourses();
  const c = list.find(x => `《${x.title}》` === course) || list.find(x => course && course.includes(x.title)) ||
    (stage ? list.find(x => S.getChapters(x.id).some(ch => ch.stageId === stage)) : null) || S.getContinueCourse();
  return S.getContinueHref(c);
};

/* ===== 课程筛选公共逻辑：关键词 / 分类 / 难度 / 学习状态 ===== */
export const COURSE_CATEGORIES = ['全部', '材料与工序', '编织技法', '整花造型', '细节专项', '创意组合', '养护创作'];
export const COURSE_LEVELS = ['全部', '初阶', '进阶', '高阶'];

export function courseStatus(c, st = getState()) {
  const p = st.progress[c.id] || 0;
  if (p >= 100) return '已完成';
  if (p > 0 || st.enrollments.includes(c.id)) return '学习中';
  return '未开始';
}

export function courseCover(c) {
  return COURSE_COVERS[c.id] || ASSETS.course;
}

export function filterCourses(list, { q = '', cat = '全部', level = '全部', status = '全部', tab = '全部' } = {}, st = getState()) {
  const kw = String(q || '').trim().toLowerCase();
  return list.filter(c => {
    const matchQ = !kw || [c.title, c.desc, c.teacher, c.tag, c.level, c.category].join(' ').toLowerCase().includes(kw);
    const matchCat = cat === '全部' || c.category === cat;
    const matchLevel = level === '全部' || c.level === level;
    const stt = courseStatus(c, st);
    const matchStatus = status === '全部' || stt === status;
    let matchTab = true;
    if (tab === '学习中') matchTab = stt === '学习中';
    else if (tab === '已完成') matchTab = stt === '已完成';
    else if (tab === '已收藏') matchTab = st.favorites.includes(c.id);
    else if (tab === '全部') matchTab = st.enrollments.includes(c.id) || st.favorites.includes(c.id) || (st.progress[c.id] || 0) > 0;
    return matchQ && matchCat && matchLevel && matchStatus && matchTab;
  });
}

function pageHead(eyebrow, title, desc, actions = '') {
  return `<div class="page-head">
    <div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${desc}</p></div>
    <div class="actions">${actions}</div>
  </div>`;
}
function courseCard(c, state) {
  const p = state.progress[c.id] || 0;
  const stt = courseStatus(c, state);
  const fav = state.favorites.includes(c.id);
  const statusCls = stt === '已完成' ? 'done' : stt === '学习中' ? 'learning' : 'new';
  return `<article class="card course-card featured-card">
    <a class="course-thumb" href="#/courseDetail/${c.id}" aria-label="查看课程：${esc(c.title)}">
      <img src="${courseCover(c)}" alt="${esc(c.title)} 课程封面" loading="lazy">
      <span class="badge">${esc(c.tag)}</span>
      <span class="level">${esc(c.level)}</span>
      <span class="status-chip ${statusCls}">${stt === '已完成' ? '已完成' : stt === '学习中' ? `进度 ${p}%` : '未开始'}</span>
    </a>
    <div class="course-body">
      <div class="featured-top"><h3><a href="#/courseDetail/${c.id}">${esc(c.title)}</a></h3>
        <button type="button" class="fav-btn ${fav ? 'active' : ''}" data-action="toggleFav" data-id="${c.id}" aria-label="${fav ? '取消收藏' : '收藏课程'}" title="${fav ? '取消收藏' : '收藏课程'}">${icon('heart')}</button>
      </div>
      <p>${esc(c.desc)}</p>
      <div class="course-meta"><span>${c.lessons} 课时</span><span>${c.hours} 小时</span><span>讲师 · ${esc(c.teacher)}</span></div>
      <div class="course-foot">
        <span>${stt === '已完成' ? '✓ 已完成全部课时' : stt === '学习中' ? `学习中 · ${p}%` : '尚未加入学习'}</span>
        <div class="featured-actions">
          <button type="button" class="btn btn-ghost" data-action="enrollCourse" data-id="${c.id}">${state.enrollments.includes(c.id) ? '已加入' : '+ 加入学习'}</button>
          <a class="btn btn-primary" href="#/courseDetail/${c.id}">课程详情 →</a>
        </div>
      </div>
    </div>
  </article>`;
}

export function courseEmptyState(type = 'search', message = '') {
  const cfg = {
    search: { title: '未找到匹配的课程', desc: message || '换个关键词，或调整分类与难度筛选再试试。', cta: '清除筛选条件', action: 'clearCourseFilters' },
    courses: { title: '暂无课程', desc: message || '当前分类下还没有课程，先去浏览全部课程吧。', cta: '浏览全部课程', action: 'clearCourseFilters' },
    my: { title: '此处尚待笔墨', desc: message || '当前分类下还没有课程，先去学习课程页面挑选一门棕编技艺吧。', cta: '前往学习课程页面 →', action: 'goCourses' }
  }[type] || {};
  return `<div class="empty-state" role="status">
    <svg viewBox="0 0 190 140" aria-hidden="true">
      <ellipse cx="95" cy="122" rx="68" ry="8" fill="#D9CBB0" opacity=".55"/>
      <path d="M45 108 Q80 76 112 98 T165 92" stroke="#8FA49B" stroke-width="1.5" fill="none" opacity=".6"/>
      <rect x="56" y="26" width="78" height="88" rx="6" fill="#FBF8F0" stroke="#C9B99C" stroke-width="1.6"/>
      <path d="M68 46h54M68 58h42M68 70h48" stroke="#DED2BC" stroke-width="3" stroke-linecap="round"/>
      <g transform="translate(126,88)">
        <path d="M0 0 C-8-8-10-19 0-25 C10-19 8-8 0 0Z" fill="#C87638" opacity=".85"/>
        <path d="M0 0 C-16-3-21-12-17-20 C-8-18-3-9 0 0Z" fill="#DE9F62" opacity=".85"/>
        <path d="M0 0 C16-3 21-12 17-20 C8-18 3-9 0 0Z" fill="#DE9F62" opacity=".85"/>
        <circle r="4" fill="#A8322D" opacity=".8"/>
      </g>
      <path d="M28 42 C36 34 44 38 42 46 C40 52 32 51 28 42Z" fill="#E8C39D" stroke="#C87638" stroke-width="1" opacity=".8"/>
      <path d="M28 42 C20 34 12 38 14 46 C16 52 24 51 28 42Z" fill="#E8C39D" stroke="#C87638" stroke-width="1" opacity=".8"/>
    </svg>
    <h3>${cfg.title}</h3><p>${cfg.desc}</p>
    <button type="button" class="btn btn-primary" data-action="${cfg.action}">${cfg.cta}</button>
  </div>`;
}

export function continueCard() {
  const c = S.getContinueCourse();
  const p = S.getProgress();
  const pos = S.getLearningPosition(c.id);
  const ch = S.getContinueChapter(c);
  const pct = S.getState().progress[c.id] || 0;
  const hours = Math.round((p.totalMinutes / 60) * 10) / 10;
  return `<section class="continue-card" aria-label="继续学习">
    <div class="continue-cover">
        <img src="${courseCover(c)}" alt="${esc(c.title)} 课程封面">
      <span class="continue-cover-tag">上次学到此处</span>
      <span class="continue-cover-seal" aria-hidden="true">荷</span>
    </div>
    <div class="continue-body">
      <div class="continue-kicker"><span class="tag tag-seal">继续学习</span><span>${esc(c.tag)} · ${esc(c.level)} · ${c.lessons} 课时</span></div>
      <h2 class="continue-title">${esc(c.title)}</h2>
      <div class="continue-chapter">当前章节：第 ${ch?.no || pos?.chapterNo || 1} 课 · ${esc(ch?.title || c.title)}<small>${esc(ch?.stageTitle || '')} · ${esc(ch?.stageNo || '')} 阶</small></div>
      <p class="continue-desc">${esc(c.desc)} 以分步图文对照练习，系统已记住你的学习位置与笔记，可随时断点续学。</p>
      <div class="continue-progress-row">
        <span style="font-size:12px;color:var(--ink-muted)">课程学习进度</span>
        <div class="progress"><i style="width:${pct}%"></i></div>
        <b class="continue-pct">${pct}%</b>
      </div>
      <div class="continue-foot">
        <div class="continue-meta">
          <span>讲师 · <b>${esc(c.teacher)}</b></span>
          <span>已学 <b>${p.totalMinutes}</b> 分钟（${hours} 小时）</span>
          <span>已完成 <b>${p.doneLessons}/${p.totalLessons}</b> 节 · 连续 <b>${p.streak}</b> 天</span>
          <span>最后学习：${esc(pos?.at || '今天')}</span>
        </div>
        <a class="btn btn-primary continue-btn" href="${S.getContinueHref(c)}">继续学习 ${icon('arrow')}</a>
      </div>
    </div>
  </section>`;
}

export function weekPlanCard(ctx) {
  const s = getState();
  const today = todayStr();
  const cal = ctx?.calState || (ctx?.routeState || {});
  const selectedDate = cal.selectedDate && s.plans.some(p => p.date === cal.selectedDate) ? cal.selectedDate
    : (s.plans.some(p => p.date === today) ? today : (s.plans[0]?.date || today));
  const week = weekRangeOf(selectedDate);
  const weekPlans = s.plans.filter(p => p.date >= week.start && p.date <= week.end)
    .sort((a, b) => a.date.localeCompare(b.date) || Number(a.done) - Number(b.done));
  const done = weekPlans.filter(p => p.done).length;
  const total = weekPlans.length;
  const pct = total ? Math.round(done / total * 100) : 0;
  const monthDate = parseDate(selectedDate);
  const calYear = cal.calMonth ? cal.calMonth.getFullYear() : monthDate.getFullYear();
  const calMonth = cal.calMonth ? cal.calMonth.getMonth() : monthDate.getMonth();
  const first = new Date(calYear, calMonth, 1);
  const start = addDays(first, -((first.getDay() + 6) % 7));
  const cells = Array.from({ length: 42 }, (_, i) => {
    const d = addDays(start, i);
    const key = fmtDate(d);
    const list = s.plans.filter(p => p.date === key);
    const dayDone = list.filter(p => p.done).length;
    const cls = [
      'wp-cal-day',
      d.getMonth() !== calMonth ? 'other' : '',
      key === today ? 'today' : '',
      list.length && dayDone === list.length ? 'done-day' : '',
      key === selectedDate ? 'selected' : ''
    ].filter(Boolean).join(' ');
    const marks = [
      dayDone ? `<span class="wp-ok">✓${dayDone}</span>` : '',
      Array.from({ length: Math.min(Math.max(0, list.length - dayDone), 3) }, () => '<i class="wp-dot"></i>').join('')
    ].join('');
    return `<button type="button" class="${cls}" data-action="wpSelectDate" data-date="${key}" title="${cnDate(key)} · ${list.length} 项计划">
      <span class="wp-day-num">${d.getDate()}${key === today ? '<em>今</em>' : ''}</span>
      ${marks ? `<span class="wp-marks">${marks}</span>` : ''}
    </button>`;
  }).join('');
  return `<section class="week-plan" aria-label="本周学习计划">
    <div class="wp-head">
      <div><div class="wp-kicker">${icon('calendar')} 本周学习计划</div>
        <h2 class="wp-title">${cnDate(week.start)} — ${cnDate(week.end)}</h2>
        <p class="wp-sub">本周日期 · 完成任务 ${done} / ${total} 项</p></div>
      <div class="wp-head-right"><button class="wp-link" type="button" data-action="wpNewPlan">＋ 新增计划</button>
        <a class="wp-link" href="#/plan">查看全部 →</a></div>
    </div>
    <div class="wp-progress">
      <div class="wp-progress-meta"><span>本周修习进度</span><b>${done} / ${total} 项 · ${pct}%</b></div>
      <div class="wp-progress-track"><i style="width:${pct}%"></i></div>
    </div>
    <div class="wp-tasks">${weekPlans.length ? weekPlans.map(p => `<div class="wp-task ${p.done ? 'done' : ''}">
      <input type="checkbox" data-action="wpTogglePlan" data-id="${p.id}" ${p.done ? 'checked' : ''} aria-label="完成 ${esc(p.title)}">
      <div class="wp-task-body">
        <div class="wp-task-title">${esc(p.title)}</div>
        <div class="wp-task-meta"><span>${cnDate(p.date)} · ${p.minutes} 分钟</span>
          <a href="${planCourseHref(p.course, p.stage)}" title="${esc(p.course)}">${esc(p.course)} →</a></div>
      </div>
      <div class="wp-task-actions">
        <button type="button" data-action="wpEditPlan" data-id="${p.id}" title="编辑计划">${icon('edit')}</button>
        <button type="button" class="del" data-action="delPlan" data-id="${p.id}" title="删除计划">${icon('trash')}</button>
      </div>
    </div>`).join('') : '<div class="wp-empty">本周暂无修习安排，点击「新增计划」安排一缕棕丝</div>'}</div>
    <div class="wp-cal">
      <div class="wp-cal-head">
        <strong>${calYear} 年 ${calMonth + 1} 月</strong>
        <div class="wp-cal-nav">
          <button type="button" data-action="wpPrevMonth" aria-label="上一月">‹</button>
          <button type="button" class="today" data-action="wpToday">今日</button>
          <button type="button" data-action="wpNextMonth" aria-label="下一月">›</button>
        </div>
      </div>
      <div class="wp-cal-week">${['一', '二', '三', '四', '五', '六', '日'].map((w, i) => `<span class="${i > 4 ? 'end' : ''}">${w}</span>`).join('')}</div>
      <div class="wp-cal-grid">${cells}</div>
      <div class="wp-legend"><span><i class="lg today"></i>今日</span><span><i class="wp-dot"></i>待办</span><span><i class="wp-ok">✓</i>已完成</span></div>
    </div>
  </section>`;
}

export function renderHome(ctx) {
  const s = getState();
  const pr = S.getProgress();
  const today = s.plans.filter(p => !p.done).slice(0, 3);
  const g = S.getWelcomeGreeting();
  const date = new Date();
  const dateText = `${date.getFullYear()} 年 ${date.getMonth() + 1} 月 ${date.getDate()} 日 · 星期${'日一二三四五六'[date.getDay()]}`;
  const stats = [
    { label: '学习课程', value: S.getCourseStat(), unit: '门', icon: 'book', tone: 'orange', href: '#/myCourses', tip: '查看我的课程' },
    { label: '学习时长', value: Math.round(pr.totalMinutes / 60 * 10) / 10, unit: '小时', icon: 'clock', tone: 'green', href: '#/achievements', tip: `约 ${pr.totalMinutes} 分钟 · 今日 ${pr.todayMinutes} 分钟` },
    { label: '已学章节', value: S.getStudiedChapters(), unit: '节', icon: 'layersCheck', tone: 'seal', href: '#/courseStudy', tip: `共 ${pr.totalLessons} 节 · 已完成 ${pr.doneLessons} 节` },
    { label: '连续学习天数', value: pr.streak, unit: '天', icon: 'flame', tone: 'pink', href: '#/plan', tip: '坚持每日习艺' }
  ];
  return `${pageHead('贵港棕编荷花 · 非遗传承', '荷韵生花，一叶一编', '以棕为墨，以荷为笺 · 从识叶到成花，循序习得贵港棕编荷花技艺',
      `<a class="btn btn-primary" href="#/courses">${icon('book')} 开始习艺</a><a class="btn btn-ghost" href="#/plan">${icon('calendar')} 今日计划</a>`)}
    <section class="welcome-banner" aria-label="欢迎横幅">
      ${motif('motif-hills', 'welcome-hills')}
      ${motif('motif-lotus-line', 'welcome-lotus-line')}
      <div class="welcome-copy">
        <div class="welcome-kicker">
          <span class="welcome-tag">${motif('motif-seal', 'welcome-seal')} ${BRAND.workshop}</span>
          <span class="welcome-date">${dateText}</span>
        </div>
        <div class="welcome-greet" id="welcomeGreet">${esc(g.label)}，${esc(s.profile.name)}</div>
        <h1 class="welcome-title">循着手艺，学会匠心</h1>
        <p class="welcome-wish">${esc(g.note)}　${esc(BRAND.heritage)}以一叶棕丝起形，于折痕之间留住手作的温度。</p>
        <div class="welcome-theme">
          <span class="welcome-subject">「${BRAND.heritage} · ${BRAND.workshop}」</span>
          <span class="welcome-aesthetic">${BRAND.aesthetic}</span>
        </div>
        <div class="welcome-actions">
          <a class="btn btn-primary" href="#/courseStudy/${s.currentStage || 's1'}">${icon('spark')} 继续习艺</a>
          <a class="btn welcome-btn-ghost" href="#/courses">浏览课程 ${icon('chevron')}</a>
        </div>
      </div>
      <div class="welcome-art" aria-hidden="true">
        ${motif('motif-welcome-lotus', 'welcome-lotus')}
        <div class="welcome-art-caption"><strong>${BRAND.heritage}</strong><span>非遗工坊 · 一叶一编 · 荷风自来</span></div>
      </div>
    </section>

    <section class="learning-stats" aria-label="学习统计">
      ${stats.map(st => `<a class="stat-tile tone-${st.tone}" href="${st.href}" title="${esc(st.tip)}">
        <span class="stat-tile-icon">${icon(st.icon)}</span>
        <span class="stat-tile-body">
          <span class="stat-tile-label">${st.label}</span>
          <span class="stat-tile-value"><b>${st.value}</b><small>${st.unit}</small></span>
          <span class="stat-tile-tip">${esc(st.tip)}</span>
        </span>
        <span class="stat-tile-more">${icon('chevron')}</span>
      </a>`).join('')}
    </section>

    <div class="continue-row">
      ${continueCard()}
      ${weekPlanCard(ctx)}
    </div>

    <section class="brand-hero ink-wash" aria-label="品牌展示区">
      ${motif('motif-lotus-line', 'ink-decor lotus-line')}
      ${motif('motif-ink-mountains', 'ink-decor mountains')}
      <div class="brand-hero-main ink-inner">
        <span class="brand-hero-badge">${motif('motif-seal', 'ink-decor')} 非遗技艺教学平台</span>
        <h1>${BRAND.cn}<span class="seal-mark">贵港<br>棕编</span></h1>
        <div class="en-line">${BRAND.en}</div>
        <p>「${BRAND.slogan}」平台以贵港棕编荷花技艺为核心，提供分步图文教学、实操练习、学习计划的完整传习路径。</p>
        <div class="brand-logo-lockup">
          <img class="brand-lockup-mark" src="${ASSETS.lotusMark}" alt="红色荷花标识">
          <div><div class="cn-name">${BRAND.cn}</div><div class="en-name">${BRAND.en}</div></div>
          <img src="${ASSETS.wordmarkEn}" alt="HE YUN SHENG HUA 英文标识" style="height:30px;width:auto;object-fit:contain;margin-left:auto" loading="lazy">
        </div>
      </div>
      <div class="brand-hero-side">
        <img src="${ASSETS.vertical}" alt="竖版棕编荷花装饰素材" loading="lazy">
        <span class="side-caption">竖版装饰 · 荷风清韵</span>
      </div>
    </section>

    <div class="banner-strip" style="margin:20px 0 26px">
      <img src="${ASSETS.banner}" alt="荷韵生花横幅素材" loading="lazy">
      ${motif('motif-hills', 'ink-decor mountains')}
      ${motif('motif-butterfly', 'ink-decor butterfly')}
      <div class="banner-overlay">
        <div><strong>本期研学 · ${esc(S.getContinueCourse().title)}</strong><div><span>进度 ${S.getState().progress[S.getContinueCourse().id] || 0}%　|　${BRAND.teacher}</span></div></div>
        <a class="btn" href="${S.getContinueHref()}">继续学习 →</a>
      </div>
    </div>

    <div class="sec-head" style="margin-top:24px"><div><h2>贵港棕编荷花 · 七阶习艺路径</h2><p>材料认识 → 棕叶处理 → 基础编织 → 花瓣制作 → 花蕊组合 → 荷叶制作 → 成品装饰</p></div><a href="${S.getContinueHref()}">继续学习 →</a></div>
    <div class="grid-4" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin-bottom:24px">
      ${STAGES.map(st => {
        const sp = S.getStageProgress(st.id);
        return `<a class="card" href="#/courseStudy/${st.id}" style="padding:16px;display:block">
          <div style="display:flex;align-items:center;gap:8px"><span class="badge">${st.no}</span><strong style="font-family:var(--kai);font-size:17px">${esc(st.title)}</strong></div>
          <div style="font-size:12px;color:var(--ink-muted);margin:6px 0 10px">${esc(st.subtitle)} · ${sp.done}/${sp.total} 课时</div>
          <div class="progress"><i style="width:${sp.percent}%"></i></div>
          <div style="font-size:12px;color:var(--ink-soft);margin-top:8px">${sp.percent === 100 ? '✓ 已完成' : '进度 ' + sp.percent + '% · ' + sp.minutes + ' 分钟'}</div>
        </a>`;
      }).join('')}
    </div>

    <div class="grid-side">
      <div>
        <div class="sec-head"><div><h2>精选技艺课程</h2><p>按习艺顺序编排，由选棕劈篾到完整成花</p></div><a href="#/courses">查看全部 →</a></div>
        <div class="grid-2">${COURSES.slice(0, 4).map(c => courseCard(c, s)).join('')}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:18px">
        <div class="card" style="padding:18px">
          <div class="sec-head" style="margin-bottom:12px"><div><h2 style="font-size:18px">今日习艺</h2><p>与学习计划实时同步</p></div><a href="#/plan">全部</a></div>
          ${today.length ? today.map(t => `<div class="list-item" style="padding:10px 0">
            <div class="info"><h4>${esc(t.title)}</h4><p>${esc(t.course)} · ${t.minutes} 分钟</p></div>
          </div>`).join('') : '<div class="empty">今日计划已全部完成</div>'}
          <a class="btn btn-primary" style="width:100%" href="#/practice">${icon('brush')} 进入实践练习</a>
        </div>
        <div class="card practice-feedback-panel" id="practiceFeedbackPanel">
          <div class="sec-head" style="margin-bottom:10px"><div><h2 style="font-size:18px">练习反馈</h2><p>作品缩略图 · 提交时间 · 反馈摘要 · 状态标签</p></div><a href="#/practiceManage">管理 →</a></div>
          <div class="pf-list">${renderFeedbackList(4)}</div>
        </div>
        <div class="vertical-feature">
          <img src="${ASSETS.course}" alt="棕编荷花课程展示素材" loading="lazy">
          ${motif('motif-lotus-leaf', 'ink-decor')}
          <div class="caption"><strong>匠人寄语</strong><span>「一叶棕丝，一瓣清荷；手熟则心静，编密则形正。」</span></div>
        </div>
      </div>
    </div>`;
}

export function renderCourses(ctx) {
  const s = getState();
  const q = (ctx.query.q || (typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('heyunshenghua_query') : '') || '').trim();
  const cat = ctx.query.cat || '全部';
  const level = ctx.query.level || '全部';
  const status = ctx.query.status || '全部';
  const filters = { q, cat, level, status };
  const list = filterCourses(COURSES, filters, s);
  const hasFilter = !!q || cat !== '全部' || level !== '全部' || status !== '全部';
  const searchBox = `<form class="course-search" id="courseSearchForm">
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
    <input id="courseSearchInput" name="q" type="search" value="${esc(q)}" placeholder="搜索课程名称、讲师、技法关键词..." autocomplete="off" aria-label="课程关键词搜索">
    <button class="btn btn-primary" type="submit">搜 索</button>
    ${q ? '<button class="btn btn-ghost" type="button" data-action="clearSearch">清除</button>' : ''}
  </form>`;
  return `${pageHead('学习课程 · 课程体系', q ? `搜索「${esc(q)}」的结果` : '精选技艺课程', '四阶十二技 · 从识叶到成花，每一步都有图文示范与本地进度记录',
    `<a class="btn btn-ghost" href="#/myCourses">${icon('shelf')} 我的课程</a>`)}
    <div class="course-filter-panel card">
      ${searchBox}
      <div class="filter-line"><span class="filter-label">课程分类</span>
        <div class="filter-options">${COURSE_CATEGORIES.map(c => `<button class="filter-btn ${cat === c ? 'active' : ''}" data-filter="${c}" data-filter-type="cat">${c}</button>`).join('')}</div>
      </div>
      <div class="filter-line"><span class="filter-label">难度筛选</span>
        <div class="filter-options">${COURSE_LEVELS.map(l => `<button class="filter-btn ${level === l ? 'active' : ''}" data-filter="${l}" data-filter-type="level">${l}</button>`).join('')}</div>
      </div>
      <div class="filter-line"><span class="filter-label">学习状态</span>
        <div class="filter-options">${['全部', '未开始', '学习中', '已完成'].map(st => `<button class="filter-btn ${status === st ? 'active' : ''}" data-filter="${st}" data-filter-type="status">${st}</button>`).join('')}</div>
      </div>
    </div>
    <div class="course-result-head"><strong>共 ${list.length} 门课程</strong>
      ${hasFilter ? '<button type="button" class="link-btn" data-action="clearCourseFilters">重置全部筛选</button>' : ''}
    </div>
    <div class="grid-3 featured-grid">${list.length ? list.map(c => courseCard(c, s)).join('') : courseEmptyState('search')}</div>`;
}

export function renderCourseDetail(ctx) {
  const c = courseById(ctx.params.id);
  const s = getState();
  const p = s.progress[c.id] || 0;
  const fav = s.favorites.includes(c.id);
  const enrolled = s.enrollments.includes(c.id);
  const chapters = S.getChapters(c.id);
  const pos = S.getLearningPosition(c.id);
  const curCh = S.getContinueChapter(c);
  return `${pageHead('课程详情 · ' + c.level, c.title, `${c.desc}　|　讲师 ${c.teacher}`,
    `<button class="btn btn-ghost" data-action="toggleFav" data-id="${c.id}">${icon('heart')} ${fav ? '已收藏' : '收藏课程'}</button>
     <button class="btn btn-ghost" data-action="enrollCourse" data-id="${c.id}">${enrolled ? '已加入学习' : '+ 加入学习'}</button>
     <a class="btn btn-primary" href="${S.getContinueHref(c)}">${icon('arrow')} ${p > 0 ? '继续学习' : '开始学习'}</a>`)}
    <div class="grid-side">
      <div style="display:flex;flex-direction:column;gap:18px">
        <div class="card" style="overflow:hidden">
          <div style="height:280px;overflow:hidden"><img src="${courseCover(c)}" alt="${esc(c.title)} 课程封面" style="width:100%;height:100%;object-fit:cover"></div>
          <div style="padding:20px">
            <div style="display:flex;gap:8px;margin-bottom:10px"><span class="tag">${esc(c.tag)}</span><span class="tag tag-green">${esc(c.level)}</span><span class="tag tag-muted">${c.lessons} 课时 · ${c.hours} 小时</span><span class="tag tag-muted">${esc(c.category)}</span></div>
            <h2 style="font-family:var(--kai);font-size:22px;font-weight:400">课程介绍</h2>
            <p style="color:var(--ink-soft);margin-top:8px">${esc(c.desc)} 课程采用分步图文教学，无视频素材也能按步骤反复对照练习；学习位置与完成状态自动保存在本地浏览器。</p>
          </div>
        </div>
        <div class="card" style="padding:20px">
          <div class="sec-head"><div><h2 style="font-size:19px">章节目录</h2><p>共 ${chapters.length} 课时 · 点击任意课时进入课程学习，自动断点续学</p></div><a href="${S.getContinueHref(c)}">继续上次学习 →</a></div>
          <div class="step-list">${chapters.map(ch => {
            const done = S.getLessonState(ch.id).done;
            const isCurrent = curCh?.id === ch.id;
            return `<a class="card step-row ${done ? 'done' : ''} ${isCurrent ? 'active' : ''}" href="#/courseStudy/${c.id}?lesson=${ch.id}" style="box-shadow:none">
              <span class="step-no">${done ? '✓' : String(ch.no).padStart(2, '0')}</span>
              <div><h4>第 ${String(ch.no).padStart(2, '0')} 课 · ${esc(ch.title)}${isCurrent ? ' <span class="tag tag-seal">上次学到此处</span>' : ''}</h4><p>${esc(ch.stageNo + ' · ' + ch.stageTitle)} · 图文分步教学 · 约 ${ch.minutes} 分钟${done ? ' · 已完成' : ''}</p></div>
            </a>`;
          }).join('')}</div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:18px">
        <div class="card" style="padding:18px">
          <div style="font-family:var(--kai);font-size:17px">学习进度</div>
          <div style="font-size:28px;font-family:var(--serif);margin:8px 0">${p}%</div>
          <div class="progress"><i style="width:${p}%"></i></div>
          <p style="font-size:12px;color:var(--ink-muted);margin:10px 0 14px">已完成 ${s.completedLessons[c.id] || 0} / ${chapters.length} 课时${pos ? '<br>上次学到：第 ' + (curCh?.no || pos.chapterNo) + ' 课 · ' + esc(pos.at) : ''}</p>
          <a class="btn btn-primary" style="width:100%" href="${S.getContinueHref(c)}">${p > 0 ? '继续学习' : '开始学习'} →</a>
        </div>
        <div class="card" style="padding:16px;display:flex;gap:12px;align-items:center;position:relative;overflow:hidden">
          ${motif('motif-lotus-line', 'ink-decor')}
          <img src="${ASSETS.verticalSm}" alt="竖版装饰" style="width:72px;height:108px;object-fit:cover;border-radius:8px;position:relative;z-index:2">
          <div style="position:relative;z-index:2"><div class="tag tag-seal">传承人</div><h3 style="font-family:var(--kai);font-size:17px;font-weight:400;margin-top:6px">${esc(c.teacher)}</h3><p style="font-size:12px;color:var(--ink-muted)">贵港棕编荷花技艺传习人，专注传统纹样与整花造型教学。</p></div>
        </div>
      </div>
    </div>`;
}

export function renderCourseStudy(ctx) {
  const param = ctx.params.id || '';
  const s = getState();
  const isCourse = COURSES.some(c => c.id === param);
  const course = isCourse ? courseById(param) : COURSES.find(c => S.getChapters(c.id).some(l => l.stageId === param)) || S.getContinueCourse();
  const chapters = S.getChapters(course.id);
  const stage = S.getStage(param !== course.id ? param : (s.currentStage || 's4'));
  const lessons = isCourse ? chapters : S.getLessons(stage.id);
  const pos = S.getLearningPosition(course.id);
  const savedLesson = isCourse ? (pos?.lessonId || s.lastLessonId) : s.lastLessonId;
  const selId = ctx.query.lesson && lessons.some(l => l.id === ctx.query.lesson) ? ctx.query.lesson
    : (savedLesson && lessons.some(l => l.id === savedLesson) ? savedLesson : lessons[0].id);
  const cur = S.getLesson(selId) || lessons[0];
  const idx = lessons.findIndex(l => l.id === cur.id);
  const prev = idx > 0 ? lessons[idx - 1] : null;
  const next = idx < lessons.length - 1 ? lessons[idx + 1] : null;
  const curState = S.getLessonState(cur.id);
  const doneCount = isCourse ? chapters.filter(l => S.getLessonState(l.id).done).length : S.getStageProgress(stage.id).done;
  const percent = isCourse ? (s.progress[course.id] || 0) : S.getStageProgress(stage.id).percent;
  const videoSrc = S.getVideoSrc(cur.id);
  const steps = cur.steps || [];
  const stepList = steps.length ? steps : [cur.title];
  const activeStep = Math.min(Math.max(0, (Number(ctx.query.step) || 1) - 1), Math.max(0, stepList.length - 1));
  const stepTitles = ['顺脉理叶', '45° 斜折', '内外叠瓣', '回穿固定'];
  const stepSubs = ['叶背朝外 · 顺脉舒展', '向右外翻 · 压实折痕', '内 6 外 8 · 错位排布', '绕芯锁扣 · 藏线花托'];
  const materialList = cur.materials || stage.materials || [];
  const rule = FEEDBACK_RULES.find(r => r.stage === (cur.stageId || stage.id)) || FEEDBACK_RULES[0];
  const lessonHref = l => `#/courseStudy/${isCourse ? course.id : stage.id}?lesson=${l.id}`;
  const finishAction = isCourse ? 'completeChapter' : 'completeLesson';
  S.touchLearningPosition(course.id, cur.id, 0);
  return `${pageHead('课程学习 · ' + (isCourse ? course.title : stage.no + ' ' + stage.title),
    '第 ' + String(isCourse ? cur.no : idx + 1).padStart(2, '0') + ' 课 · ' + cur.title,
    `${isCourse ? course.title : stage.title}　|　导师 ${cur.teacher || course.teacher}　|　${cur.minutes} 分钟 · 图文分步教学${videoSrc ? ' · 本地视频已就绪' : ' · 预留本地视频播放'}`,
    `<a class="btn btn-ghost" href="#/courseDetail/${course.id}">返回课程详情</a>
     <button class="btn btn-primary" data-action="${finishAction}" data-course="${course.id}" data-id="${cur.id}" data-minutes="${cur.minutes}">${icon('check')} ${curState.done ? '已完成 · 再次巩固' : '标记完成'}（+${cur.minutes} 分）</button>`)}
    <div class="study-layout">
      <div style="display:flex;flex-direction:column;gap:18px">
        <div class="filters">${COURSES.slice(0, 4).map(c => `<a class="filter-btn ${c.id === course.id ? 'active' : ''}" href="${S.getContinueHref(c)}">${esc(c.title.slice(0, 10))}</a>`).join('')}
          ${STAGES.map(st => `<a class="filter-btn ${!isCourse && st.id === stage.id ? 'active' : ''}" href="#/courseStudy/${st.id}">${st.no} ${esc(st.title)}</a>`).join('')}</div>

        <section class="study-stage" aria-label="图文步骤教学">
          <div class="study-visual">
            ${videoSrc ? `<video controls preload="metadata" src="${esc(videoSrc)}" aria-label="${esc(cur.title)} 本地教学视频"></video>`
              : lessonIllustration(activeStep, stepList[activeStep] || cur.title)}
            <span class="study-visual-badge"><i></i>${videoSrc ? '本地视频教学 · 可切换图文步骤' : '图文教学演示 · 无视频素材，已预留本地视频'}</span>
            <span class="study-step-count">步骤 ${String(activeStep + 1).padStart(2, '0')} / ${String(stepList.length).padStart(2, '0')}</span>
          </div>
          <div class="study-caption">
            <span class="study-caption-num">${String(activeStep + 1).padStart(2, '0')}</span>
            <div>
              <h3>${esc(stepList[activeStep] || cur.title)}</h3>
              <p>${esc(cur.desc)} ${stepList.length > 1 ? '· 本步操作：' + esc(stepList[activeStep]) : ''}</p>
              <div class="study-warn">✦ ${esc(cur.warn || cur.tip)}</div>
            </div>
          </div>
          ${stepList.length > 1 ? `<div class="study-step-tabs">
            ${stepList.map((st, i) => `<button class="study-step-tab ${i === activeStep ? 'active' : ''}" type="button" data-action="selectStep" data-course="${course.id}" data-lesson="${cur.id}" data-step="${i}">
              <b>${String(i + 1).padStart(2, '0')}</b><span>${esc(st)}</span><small>${esc(stepSubs[i] || '对照图文步骤练习')}</small>
            </button>`).join('')}
          </div>` : ''}
          <div class="study-step-controls">
            <button class="btn btn-ghost" type="button" data-action="selectStep" data-course="${course.id}" data-lesson="${cur.id}" data-step="${Math.max(0, activeStep - 1)}" ${activeStep === 0 ? 'disabled' : ''}>上一步</button>
            <button class="btn btn-ghost" type="button" data-action="selectStep" data-course="${course.id}" data-lesson="${cur.id}" data-step="${Math.min(stepList.length - 1, activeStep + 1)}" ${activeStep >= stepList.length - 1 ? 'disabled' : ''}>下一步</button>
            <span class="spacer"></span>
            <button class="btn btn-primary" data-action="${finishAction}" data-course="${course.id}" data-id="${cur.id}" data-minutes="${cur.minutes}">${icon('check')} 标记完成</button>
          </div>
        </section>

        <div class="card" style="padding:18px">
          <div class="sec-head" style="margin-bottom:12px"><div><h2 style="font-size:19px">本课图文要点</h2><p>按步骤对照练习，折痕一次压实，棕叶保持微润</p></div><span class="tag tag-green">${curState.done ? '✓ 已完成' : '学习中'}</span></div>
          <div class="step-list">${stepList.map((st, i) => `<div class="card step-row" style="box-shadow:none">
            <span class="step-no">${String(i + 1).padStart(2, '0')}</span>
            <div><h4>${esc(st)}</h4><p>${esc(i === activeStep ? (cur.desc || '') : stepSubs[i] || '对照示范图完成本步操作')}</p></div>
          </div>`).join('')}</div>
          <p style="color:var(--orange-dark);margin-top:12px;font-size:13px">✦ 操作要点：${esc(cur.tip || rule.tip)}</p>
          <div class="study-lesson-nav">
            ${prev ? `<a class="btn btn-ghost" href="${lessonHref(prev)}">← 上一节：${esc(prev.title)}</a>` : '<span class="btn btn-ghost" disabled>已是第一节</span>'}
            ${next ? `<a class="btn btn-primary" href="${lessonHref(next)}">下一节：${esc(next.title)} →</a>` : `<a class="btn btn-primary" href="#/practice">完成课程 · 进入练习 →</a>`}
          </div>
          <p style="font-size:11.5px;color:var(--ink-muted);margin-top:10px">已自动记录学习位置（${esc(pos?.at || '刚刚')}）· 本地保存，随时断点续学</p>
        </div>

        <div class="card" style="padding:18px">
          <h3 style="font-family:var(--kai);font-size:18px;font-weight:400">本节学习笔记（本地保存）</h3>
          <form id="lessonNoteForm" style="margin-top:10px">
            <input type="hidden" name="lessonId" value="${cur.id}">
            <div class="field"><label for="lessonNote">记录折痕、湿度或编纹体会</label><textarea id="lessonNote" name="note" placeholder="写下本节的手法心得与易错点">${esc(curState.note || '')}</textarea></div>
            <button class="btn btn-ghost" type="submit">保存笔记</button>
          </form>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:18px">
        <div class="card" style="padding:18px">
          <div style="font-family:var(--kai);font-size:18px;font-weight:400">${isCourse ? '课程章节目录' : '本阶段课时目录'}</div>
          <p style="font-size:12px;color:var(--ink-muted);margin:4px 0 12px">已完成 ${doneCount}/${lessons.length} · 进度 ${percent}%</p>
          <div class="progress" style="margin-bottom:12px"><i style="width:${percent}%"></i></div>
          <div class="study-chapter-list">${lessons.map(l => {
            const ls = S.getLessonState(l.id);
            return `<a class="study-chapter-row ${ls.done ? 'done' : ''} ${l.id === cur.id ? 'active' : ''}" href="${lessonHref(l)}">
              <span class="step-no">${ls.done ? '✓' : String(isCourse ? l.no : idx + 1).padStart(2, '0')}</span>
              <div style="flex:1;min-width:0"><h4>${esc(l.title)}</h4><p>${l.minutes} 分钟${ls.minutes ? ' · 已学 ' + ls.minutes + ' 分' : ''}${ls.done ? ' · 已完成' : ''}</p></div>
              ${l.id === cur.id ? '<i class="cur-dot" title="当前课时"></i>' : ''}
            </a>`;
          }).join('')}</div>
        </div>
        <div class="card" style="padding:18px">
          <h3 style="font-family:var(--kai);font-size:18px;font-weight:400">备料清单</h3>
          <p style="font-size:12px;color:var(--ink-muted);margin:6px 0 10px">按 1 朵荷花计 · 勾选已备齐材料</p>
          ${materialList.map((m, i) => `<label class="study-check"><input type="checkbox" data-action="toggleMaterial" data-course="${course.id}" data-lesson="${cur.id}" data-index="${i}" ${s.materialChecks?.[`mat:${cur.id}:${i}`] ? 'checked' : ''}><span>${esc(m)}</span></label>`).join('')}
          <h3 style="font-family:var(--kai);font-size:18px;font-weight:400;margin-top:14px">评价要点</h3>
          <p style="font-size:12.5px;color:var(--ink-soft);margin:6px 0 4px">${esc(rule.criterion)}</p>
          <p style="font-size:12px;color:var(--orange-dark)">✦ ${esc(rule.tip)}</p>
          <p style="font-size:11.5px;color:var(--ink-muted);margin-top:10px">本地视频预留：将 mp4 放入 <code>frontend/assets/videos/</code> 并在学习状态中登记 lessonVideos 即可自动播放，当前无附件视频，默认展示本地图文教学。</p>
        </div>
      </div>
    </div>`;
}
export function renderMyCourses(ctx) {
  const s = getState();
  const tab = ctx.query.tab || '全部';
  const q = (ctx.query.mq || '').trim();
  const tabs = ['全部', '学习中', '已完成', '已收藏'];
  const pr = S.getProgress();
  const activeCount = COURSES.filter(c => courseStatus(c, s) === '学习中').length;
  const doneCount = COURSES.filter(c => courseStatus(c, s) === '已完成').length;
  const favCount = s.favorites.filter(id => COURSES.some(c => c.id === id)).length;
  const counts = { 全部: s.enrollments.filter(id => COURSES.some(c => c.id === id)).length || favCount, 学习中: activeCount, 已完成: doneCount, 已收藏: favCount };
  const list = filterCourses(COURSES, { q, tab }, s);
  return `${pageHead('我的课程 · 学习书斋', '循章而习，由浅入深', `累计学习 ${pr.totalMinutes} 分钟 · 连续学习 ${pr.streak} 天 · 已完成 ${pr.doneLessons}/${pr.totalLessons} 节`,
      `<a class="btn btn-primary" href="${S.getContinueHref()}">${icon('arrow')} 继续学习</a><a class="btn btn-ghost" href="#/courses">${icon('shelf')} 探索更多课程</a>`)}
    ${continueCard()}
    <div class="stat-grid">
      <div class="card stat-card"><div class="stat-icon">${icon('clock')}</div><div><div class="num">${pr.totalMinutes}</div><div class="label">累计学习(分)</div></div></div>
      <div class="card stat-card"><div class="stat-icon green">${icon('book')}</div><div><div class="num">${activeCount}</div><div class="label">正在学习</div></div></div>
      <div class="card stat-card"><div class="stat-icon seal">${icon('check')}</div><div><div class="num">${pr.doneLessons}</div><div class="label">已完成章节</div></div></div>
    </div>
    <div class="my-course-panel card">
      <div class="my-toolbar">
        <div class="section-title">课程清单 <span class="count">共 ${list.length} 门</span></div>
        <form class="course-search compact" id="myCourseSearchForm">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input id="myCourseSearchInput" name="mq" type="search" value="${esc(q)}" placeholder="搜索我的课程" autocomplete="off" aria-label="搜索我的课程">
          <button class="btn btn-ghost" type="submit">搜索</button>
        </form>
      </div>
      <div class="tabs" role="tablist" aria-label="我的课程分类">
        ${tabs.map(t => `<button class="tab ${tab === t ? 'active' : ''}" role="tab" aria-selected="${tab === t}" data-filter="${t}" data-filter-type="tab">${t}<span class="tab-num">${counts[t] || 0}</span></button>`).join('')}
        <span class="tabs-hint">支持加入学习、取消收藏与移出学习列表</span>
      </div>
      <div class="course-list">${list.length ? list.map(c => {
        const p = s.progress[c.id] || 0;
        const stt = courseStatus(c, s);
        const fav = s.favorites.includes(c.id);
        const statusCls = stt === '已完成' ? 'done' : stt === '学习中' ? 'learning' : 'saved';
        const statusTxt = stt === '已完成' ? '已完成' : stt === '学习中' ? '学习中' : '已收藏';
        const pos = S.getLearningPosition(c.id);
        const ch = S.getContinueChapter(c);
        return `<div class="course-card my-row ${stt === '已完成' ? 'completed' : ''}">
          <a class="course-cover" href="#/courseDetail/${c.id}"><img src="${courseCover(c)}" alt="${esc(c.title)}" loading="lazy"><span class="cover-tag">${esc(c.level)} · ${esc(c.category)}</span><span class="cover-seal">荷</span></a>
          <div class="course-body">
            <div><div class="course-top"><div class="course-name"><a href="#/courseDetail/${c.id}">${esc(c.title)}</a><span class="status ${statusCls}">${statusTxt}</span></div></div>
            <div class="course-meta"><span>${c.lessons} 课时 · ${c.hours} 小时</span><span class="dot-sep">·</span><span>讲师 ${esc(c.teacher)}</span><span class="dot-sep">·</span><span>贵港棕编传习所</span></div>
            <div class="course-chapter"><span class="ch-label">当前章节</span><b>${esc(ch?.title || c.title)}</b></div></div>
            <div><div class="course-progress"><div class="progress-meta"><span>学习进度</span><b>${p}%</b></div><div class="bar"><i style="width:${p}%"></i></div></div>
            <div class="course-foot"><div class="course-actions">
              <a class="btn btn-sm primary" href="${S.getContinueHref(c)}">${stt === '已完成' ? '重温课程' : p > 0 ? '继续学习' : '开始学习'} →</a>
              <a class="btn btn-sm outline" href="#/courseDetail/${c.id}">课程详情</a>
            </div>
            <div class="course-tools">
              <button type="button" class="btn btn-sm outline" data-action="toggleFav" data-id="${c.id}">${fav ? '取消收藏' : '+ 收藏'}</button>
              <button type="button" class="btn btn-sm outline relearn" data-action="unenrollCourse" data-id="${c.id}" title="从我的课程中移除">移出</button>
            </div></div></div>
          </div>
        </div>`;
      }).join('') : courseEmptyState(q ? 'search' : 'my', q ? `未找到与「${esc(q)}」相关的课程。` : '当前分类下还没有课程，先去学习课程页面挑选一门棕编技艺吧。')}</div>
      <div class="page-foot"><span>贵港市棕编荷花技艺传习所 · 线上学堂</span><span>「手作有温，非遗常新」</span></div>
    </div>`;
}

export function renderPlan(ctx) {
  const s = getState();
  const today = todayStr();
  const cal = ctx?.calState || {};
  const mode = cal.calMode || 'month';
  const selectedDate = cal.selectedDate || today;
  const week = weekRangeOf(selectedDate);
  const byDate = date => s.plans.filter(p => p.date === date);
  const viewMonth = cal.calMonth || new Date(parseDate(selectedDate).getFullYear(), parseDate(selectedDate).getMonth(), 1);
  const y = viewMonth.getFullYear(), m = viewMonth.getMonth();
  const monthCount = s.plans.filter(p => { const d = parseDate(p.date); return d.getFullYear() === y && d.getMonth() === m; }).length;
  const weekCount = s.plans.filter(p => p.date >= week.start && p.date <= week.end).length;
  const sub = mode === 'month' ? `${y}年${m + 1}月 · 共 ${monthCount} 项修习安排` : `${cnDate(week.start)} — ${cnDate(week.end)} · 本周 ${weekCount} 项安排`;
  const wdHtml = ['一', '二', '三', '四', '五', '六', '日'].map((w, i) => `<span class="${i > 4 ? 'wk-end' : ''}">周${w}</span>`).join('');
  let calBody = '';
  if (mode === 'month') {
    const first = new Date(y, m, 1);
    const start = addDays(first, -((first.getDay() + 6) % 7));
    calBody = `<div class="cal-weekdays">${wdHtml}</div><div class="cal-grid">${Array.from({ length: 42 }, (_, i) => {
      const d = addDays(start, i), key = fmtDate(d), list = byDate(key);
      const done = list.filter(p => p.done).length, pend = list.length - done;
      const isToday = key === today, isSel = key === selectedDate, isOther = d.getMonth() !== m;
      const cls = ['cal-cell', isOther ? 'muted' : '', isToday ? 'today' : '', list.length && done === list.length ? 'done' : '', isSel ? 'selected' : ''].filter(Boolean).join(' ');
      const marks = (done ? `<span class="wp-ok">✓ ${done}</span>` : '') + Array.from({ length: Math.min(pend, 3) }, () => '<i class="dot"></i>').join('');
      const preview = list.find(p => !p.done) || list[0];
      return `<button type="button" class="${cls}" data-action="planSelectDate" data-date="${key}" title="${cnDate(key)} · ${list.length} 项计划">
        <b>${d.getDate()}${isToday ? '<em>今</em>' : ''}</b><small>${preview ? esc(preview.title) : ''}</small>${marks ? `<span>${marks}</span>` : ''}
      </button>`;
    }).join('')}</div>`;
  } else {
    calBody = `<div class="cal-weekdays">${wdHtml}</div><div class="week-grid">${week.days.map(key => {
      const d = parseDate(key), list = byDate(key);
      const done = list.filter(p => p.done).length, pend = list.length - done;
      const isToday = key === today, isSel = key === selectedDate;
      const cls = ['cal-wcol', isToday ? 'today' : '', list.length && done === list.length ? 'done' : '', isSel ? 'selected' : ''].filter(Boolean).join(' ');
      const marks = (done ? `<span class="wp-ok">✓ ${done}</span>` : '') + Array.from({ length: Math.min(pend, 3) }, () => '<i class="dot"></i>').join('');
      return `<button type="button" class="${cls}" data-action="planSelectDate" data-date="${key}">
        <span class="wd">周${WD[d.getDay()]}${isToday ? ' · 今' : ''}</span><b>${d.getDate()}</b><span class="marks">${marks}</span>
        ${list.slice(0, 3).map(p => `<span class="wtask ${p.done ? 'done' : ''}">${esc(p.title)}</span>`).join('')}
        ${list.length > 3 ? `<span class="wmore">另有 ${list.length - 3} 项</span>` : ''}
      </button>`;
    }).join('')}</div>`;
  }
  const list = byDate(selectedDate).slice().sort((a, b) => Number(a.done) - Number(b.done));
  const done = list.filter(p => p.done).length;
  const pct = list.length ? Math.round(done / list.length * 100) : 0;
  const ws = weekRangeOf(today);
  const weekPlans = s.plans.filter(p => p.date >= ws.start && p.date <= ws.end);
  const weekDone = weekPlans.filter(p => p.done).length;
  return `${pageHead('学习计划 · 修习日历', '循时定课，循序渐进', '与首页周计划、日历标记及本地存储实时同步，刷新后保留',
      `<button class="btn btn-primary" data-action="newPlan">＋ 新增计划</button>`)}
    <div class="plan-stats">
      <div class="card plan-stat"><span>本周目标</span><b>${weekDone} / ${weekPlans.length} 项</b><small>本周安排 ${weekPlans.length} 项 · 已完成 ${weekDone} 项</small></div>
      <div class="card plan-stat"><span>当日进度</span><b>${done} / ${list.length} 项</b><small>${cnDate(selectedDate)} · ${pct}% 完成</small></div>
      <div class="card plan-stat"><span>累计计划</span><b>${s.plans.length} 项</b><small>已完成 ${s.plans.filter(p => p.done).length} 项 · 本地保存</small></div>
      <div class="card plan-stat"><span>每日目标</span><b>${s.profile.dailyGoal} 分钟</b><small>连续学习 ${S.getProgress().streak} 天</small></div>
    </div>
    <div class="grid-side">
      <div style="display:flex;flex-direction:column;gap:18px">
        <div class="card" style="padding:18px">
          <div class="sec-head"><div><h2 style="font-size:19px">修习日历 · ${mode === 'month' ? `${y} 年 ${m + 1} 月` : `${cnDate(week.start)} — ${cnDate(week.end)}`}</h2><p>${sub}</p></div>
            <div class="wp-cal-tools"><div class="seg"><button type="button" class="${mode === 'month' ? 'active' : ''}" data-action="planMode" data-mode="month">月视图</button><button type="button" class="${mode === 'week' ? 'active' : ''}" data-action="planMode" data-mode="week">周视图</button></div>
              <button type="button" class="cal-nav-btn" data-action="planPrev" aria-label="上一期">‹</button>
              <button type="button" class="cal-nav-btn today" data-action="planToday">今日</button>
              <button type="button" class="cal-nav-btn" data-action="planNext" aria-label="下一期">›</button></div></div>
          ${calBody}
          <div class="wp-legend"><span><i class="lg today"></i>浅橙底 · 今日</span><span><i class="dot"></i>橙色圆点 · 待办</span><span><i class="wp-ok">✓</i>墨绿标识 · 已完成</span></div>
        </div>
        <div class="card" style="padding:18px">
          <div class="sec-head"><div><h2 style="font-size:19px">当日修习任务 · ${cnDate(selectedDate)}</h2><p>${weekName(selectedDate)}${selectedDate === today ? ' · 今日' : ''} · 与首页周计划实时同步</p></div>
            <button class="btn btn-primary" data-action="newPlan" data-date="${selectedDate}">＋ 新增计划</button></div>
          ${list.length ? list.map(p => `<div class="wp-task ${p.done ? 'done' : ''}" style="margin-bottom:10px">
            <input type="checkbox" data-action="togglePlan" data-id="${p.id}" ${p.done ? 'checked' : ''} aria-label="完成 ${esc(p.title)}">
            <div class="wp-task-body"><div class="wp-task-title">${esc(p.title)}</div>
              <div class="wp-task-meta"><span>${esc(p.course)} · ${p.minutes} 分钟${p.note ? ' · ' + esc(p.note) : ''}</span>
                <a href="${planCourseHref(p.course, p.stage)}">关联课程 →</a></div></div>
            <div class="wp-task-actions"><button type="button" data-action="editPlan" data-id="${p.id}" title="编辑计划">${icon('edit')}</button>
              <button type="button" class="del" data-action="delPlan" data-id="${p.id}" title="删除计划">${icon('trash')}</button></div>
          </div>`).join('') : '<div class="wp-empty">这一日尚无修习安排，点击「新增计划」添一缕棕丝</div>'}
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:18px">
        <div class="card" style="padding:18px">
          <h3 style="font-family:var(--kai);font-size:18px;font-weight:400">当日完成进度</h3>
          <div style="font-family:var(--serif);font-size:30px;margin:8px 0">${done}/${list.length}</div>
          <div class="progress"><i style="width:${pct}%"></i></div>
          <p style="font-size:12px;color:var(--ink-muted);margin-top:12px">每日目标 ${s.profile.dailyGoal} 分钟 · 与首页周计划实时同步</p>
        </div>
        <div class="card" style="padding:18px">
          <h3 style="font-family:var(--kai);font-size:18px;font-weight:400">本周修习安排</h3>
          <p style="font-size:12px;color:var(--ink-muted);margin:4px 0 10px">${cnDate(ws.start)} — ${cnDate(ws.end)} · ${weekDone}/${weekPlans.length} 项完成</p>
          <div class="progress" style="margin-bottom:12px"><i style="width:${weekPlans.length ? Math.round(weekDone / weekPlans.length * 100) : 0}%"></i></div>
          ${week.days.map(key => {
            const ps = byDate(key), dDone = ps.filter(p => p.done).length;
            return `<button type="button" class="plan-week-row ${key === today ? 'today' : ''} ${key === selectedDate ? 'selected' : ''}" data-action="planSelectDate" data-date="${key}">
              <span>周${WD[parseDate(key).getDay()]} ${cnDate(key)}</span><span class="pw-meta">${ps.length ? `${dDone}/${ps.length} 项` : '休息'}</span>
            </button>`;
          }).join('')}
        </div>
      </div>
    </div>`;
}

export function renderCommunity(ctx) {
  const s = getState();
  const cat = ctx.query.cat || '全部动态';
  const cats = ['全部动态', '作品交流', '技艺问答', '学习心得'];
  const list = s.posts.filter(p => cat === '全部动态' || p.tag === cat);
  return `${pageHead('学习社区 · 交流共学', '以棕为墨，以荷为笺', '与同好共习非遗手艺 · 1,286 位在册学员 · 368 件棕编作品 · 24 位传承导师',
      `<button class="btn btn-primary" data-action="newPost">＋ 发布内容</button>`)}
    <div class="filters">${cats.map(c => `<button class="filter-btn ${cat === c ? 'active' : ''}" data-filter="${c}" data-filter-type="cat">${c}</button>`).join('')}</div>
    <div class="grid-side">
      <div style="display:flex;flex-direction:column;gap:16px">
        ${list.map(p => `<article class="card" style="padding:18px">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
            <span class="avatar" style="width:34px;height:34px;font-size:15px">${esc(p.author[0])}</span>
            <div><strong>${esc(p.author)}</strong><div style="font-size:11.5px;color:var(--ink-muted)">${p.time}</div></div>
            <span class="tag" style="margin-left:auto">${esc(p.tag)}</span>
          </div>
          <h3 style="font-family:var(--kai);font-size:19px;font-weight:400">${esc(p.title)}</h3>
          <p style="color:var(--ink-soft);margin:8px 0 12px">${esc(p.body)}</p>
          <div style="display:flex;gap:14px;font-size:12.5px;color:var(--ink-muted)">
            <button data-action="likePost" data-id="${p.id}">${icon('heart')} ${p.likes}</button>
            <span>${icon('chat')} ${p.comments}</span>
          </div>
        </article>`).join('')}
      </div>
      <div style="display:flex;flex-direction:column;gap:18px">
        <div class="card" style="padding:18px"><h3 style="font-family:var(--kai);font-size:18px;font-weight:400">热门话题</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">${['#起瓣技法','#棕丝处理','#重瓣荷花','#蝴蝶编法','#荷叶茶盘','#莲蓬挂饰','#收口技巧'].map(t => `<span class="tag tag-muted">${t}</span>`).join('')}</div>
        </div>
        <div class="vertical-feature" style="min-height:300px"><img src="${ASSETS.verticalSm}" alt="非遗工坊竖版装饰" loading="lazy">
          <div class="caption"><strong>贵港棕编荷花传承工坊</strong><span>港北区荷城路非遗街区 12 号 · 周六、日开放</span></div></div>
      </div>
    </div>`;
}

/* ===== 学习进度：SVG 仪表盘、每日时长柱图、连续学习打卡与练习记录 ===== */
function progressDonut(percent, label, sub, tone = 'ink') {
  const r = 66, c = 2 * Math.PI * r;
  const val = Math.max(0, Math.min(100, Number(percent) || 0));
  const off = c * (1 - val / 100);
  return `<div class="pg-donut ${tone}">
    <svg viewBox="0 0 168 168" role="img" aria-label="${esc(label)} ${val}%">
      <circle class="pg-donut-bg" cx="84" cy="84" r="${r}"/>
      <circle class="pg-donut-val" cx="84" cy="84" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
    </svg>
    <div class="pg-donut-center"><b>${val}<small>%</small></b><span>${esc(label)}</span><em>${esc(sub)}</em></div>
  </div>`;
}

function streakFlameSvg(days) {
  const active = Math.min(days, 14);
  return `<svg viewBox="0 0 360 92" class="pg-streak-svg" role="img" aria-label="连续学习 ${days} 天">
    <defs>
      <linearGradient id="flameG" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#b23a32"/><stop offset="1" stop-color="#d9823b"/></linearGradient>
    </defs>
    <path d="M12 72 Q90 52 180 68 T348 62" stroke="#c5a06b" stroke-width="1.4" fill="none" stroke-dasharray="4 5" opacity=".7"/>
    ${Array.from({ length: 14 }, (_, i) => {
      const x = 18 + i * 25;
      const on = i < active;
      const h = on ? 28 + (i % 3) * 7 : 14;
      return `<g transform="translate(${x},${74 - h})" opacity="${on ? 1 : .28}">
        <path d="M8 ${h} C-2 ${h - 10} 1 ${h - 20} 6 ${h - 24} C6 ${h - 17} 10 ${h - 16} 10 ${h - 20} C15 ${h - 14} 18 ${h - 6} 8 ${h}Z" fill="${on ? 'url(#flameG)' : '#bfb7a6'}"/>
        <text x="8" y="${h + 14}" text-anchor="middle" font-size="9" fill="#7e8f89">${i + 1}</text>
      </g>`;
    }).join('')}
  </svg>`;
}

function weeklyBarsSvg(daily) {
  const max = Math.max(60, ...daily.map(d => d.minutes));
  const w = 720, h = 210, left = 44, bottom = 172, bw = 56, gap = 34;
  const goal = Number(getState().profile.dailyGoal) || 20;
  const gy = bottom - (goal / max) * 128;
  return `<svg viewBox="0 0 ${w} ${h}" class="pg-bars-svg" role="img" aria-label="近 7 日每日学习时长柱状图">
    <defs><linearGradient id="barG" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#245a5b"/><stop offset="1" stop-color="#5f8b7e"/></linearGradient></defs>
    ${[0, 0.25, 0.5, 0.75, 1].map(t => {
      const y = bottom - t * 128;
      return `<line x1="${left}" y1="${y}" x2="${w - 10}" y2="${y}" stroke="#e3dbc9" stroke-width="1"/>
        <text x="${left - 8}" y="${y + 4}" text-anchor="end" font-size="10" fill="#8b978f">${Math.round(max * t)}</text>`;
    }).join('')}
    <line x1="${left}" y1="${gy}" x2="${w - 10}" y2="${gy}" stroke="#d9823b" stroke-width="1.5" stroke-dasharray="6 4"/>
    <text x="${w - 8}" y="${gy - 5}" text-anchor="end" font-size="10" fill="#b5651c">目标 ${goal} 分</text>
    ${daily.map((d, i) => {
      const x = left + 18 + i * (bw + gap);
      const bh = d.minutes ? Math.max(5, d.minutes / max * 128) : 3;
      const y = bottom - bh;
      const today = i === daily.length - 1;
      return `<g>
        <rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="6" fill="${d.minutes ? (today ? 'url(#barG)' : '#3f7a5a') : '#dcd4c3'}" opacity="${today ? 1 : .85}"/>
        <text x="${x + bw / 2}" y="${y - 7}" text-anchor="middle" font-size="11" font-weight="700" fill="${d.minutes ? '#245a5b' : '#9ba49e'}">${d.minutes || 0}分</text>
        <text x="${x + bw / 2}" y="${bottom + 20}" text-anchor="middle" font-size="11" fill="#6d7773">${esc(d.label)}</text>
      </g>`;
    }).join('')}
  </svg>`;
}

export function renderAchievements(ctx) {
  const s = getState();
  const pr = S.getProgress();
  const daily = S.getDailyMinutes(7);
  const courses = S.getCourseProgressList();
  const avg = Math.round(courses.reduce((a, c) => a + c.progress, 0) / Math.max(1, courses.length));
  const subs = Object.entries(s.submissions);
  const goal = Number(s.profile.dailyGoal) || 20;
  const goalPct = Math.min(100, Math.round(pr.todayMinutes / goal * 100));
  const practiceRecords = subs.map(([id, sub]) => ({
    id, title: sub.title, time: sub.time, minutes: sub.minutes,
    status: sub.feedbackKind === '示例点评' ? '示例点评' : (sub.feedbackKind === '自动评分' ? '自动评分' : '本地已保存'),
    note: sub.note || '', thumb: sub.images?.[0]?.dataUrl || ''
  })).sort((a, b) => String(b.time).localeCompare(String(a.time)));
  const active = S.getActivities().filter(a => a.kind === 'practice').slice(0, 6);
  return `${pageHead('学习进度 · 数据总览', '习艺进度，一目了然', '课程完成比例、每日学习时长、连续学习天数与练习记录 · 与本地学员状态实时同步',
      `<a class="btn btn-ghost" href="#/profile">${icon('user')} 个人中心</a><a class="btn btn-primary" href="${S.getContinueHref()}">${icon('arrow')} 继续习艺</a>`)}
    <div class="pg-overview">
      ${progressDonut(avg, '课程完成比例', `${courses.length} 门在学课程`, 'ink')}
      <div class="pg-kpis">
        <div class="pg-kpi"><span class="pg-kpi-ico">${icon('clock')}</span><div><b>${pr.totalMinutes}</b><small>累计学习分钟（${Math.round(pr.totalMinutes / 60 * 10) / 10} 小时）</small></div></div>
        <div class="pg-kpi"><span class="pg-kpi-ico green">${icon('flame')}</span><div><b>${pr.streak} 天</b><small>连续学习天数 · 今日 ${pr.todayMinutes} 分钟</small></div></div>
        <div class="pg-kpi"><span class="pg-kpi-ico seal">${icon('clipboard')}</span><div><b>${subs.length} 条</b><small>练习记录 · ${pr.reviewedPractices} 条点评 / 评分</small></div></div>
        <div class="pg-kpi"><span class="pg-kpi-ico orange">${icon('layersCheck')}</span><div><b>${pr.doneLessons}/${pr.totalLessons}</b><small>已完成课时 · ${pr.doneStages} 个阶段通关</small></div></div>
      </div>
      ${progressDonut(goalPct, '今日目标', `${pr.todayMinutes} / ${goal} 分钟`, 'orange')}
    </div>

    <div class="pg-grid">
      <section class="card pg-panel">
        <div class="sec-head"><div><h2>每日学习时长</h2><p>近 7 日有效习艺分钟统计 · 橙线为每日目标</p></div><span class="tag tag-green">本地实时统计</span></div>
        ${weeklyBarsSvg(daily)}
      </section>
      <section class="card pg-panel">
        <div class="sec-head"><div><h2>连续学习天数</h2><p>已连续研习 ${pr.streak} 天，日均 ${Math.round(pr.totalMinutes / Math.max(1, Object.keys(s.studyTime.byDate).length))} 分钟</p></div><span class="tag tag-seal">荷风不辍</span></div>
        ${streakFlameSvg(pr.streak)}
        <div class="pg-streak-note"><b>${pr.streak} 天</b><span>连续打卡中 · 完成今日学习可延续记录</span><a href="#/plan">查看计划 →</a></div>
      </section>
    </div>

    <section class="card pg-panel">
      <div class="sec-head"><div><h2>课程完成比例</h2><p>每门在学课程的课时进度与最近学习位置</p></div><a href="#/myCourses">我的课程 →</a></div>
      <div class="pg-course-list">${courses.map(c => `<div class="pg-course-row">
        <div class="pg-course-info"><b>${esc(c.title)}</b><span>${esc(c.level)} · ${esc(c.teacher)} · ${c.doneLessons}/${c.lessons} 课时</span></div>
        <div class="pg-course-bar"><div class="progress"><i style="width:${c.progress}%"></i></div><em>${c.progress}%</em></div>
        <a class="btn btn-ghost" href="#/courseStudy/${c.id}">继续 →</a>
      </div>`).join('') || '<div class="empty">尚未加入课程，前往学习课程开始习艺。</div>'}</div>
    </section>

    <section class="card pg-panel">
      <div class="sec-head"><div><h2>七阶技艺掌握度</h2><p>材料认识 → 成品装饰 · 由课时完成自动换算</p></div><span class="tag tag-muted">${pr.doneStages}/${pr.totalStages} 阶段</span></div>
      <div class="pg-stages">${STAGES.map(st => {
        const sp = S.getStageProgress(st.id);
        return `<a class="pg-stage" href="#/courseStudy/${st.id}">
          <span class="pg-stage-no">${st.no}</span>
          <div class="pg-stage-main"><div><b>${esc(st.title)}</b><small>${sp.done}/${sp.total} 课时 · ${sp.minutes} 分钟</small></div>
            <div class="progress"><i style="width:${sp.percent}%"></i></div></div>
          <em>${sp.percent}%</em>
        </a>`;
      }).join('')}</div>
    </section>

    <section class="card pg-panel">
      <div class="sec-head"><div><h2>练习记录</h2><p>本地保存的作品、提交时间与点评 / 自动评分状态</p></div><a href="#/practice">前往练习 →</a></div>
      <div class="pg-records">${practiceRecords.map(r => `<a class="pg-record" href="#/practiceDetail/${r.id}">
        <span class="pg-record-thumb"><img src="${esc(r.thumb || ASSETS.course)}" alt="${esc(r.title)}" loading="lazy"></span>
        <span class="pg-record-info"><b>${esc(r.title)}</b><small>${esc(r.note || '本地练习记录')}</small><em>${esc(r.time)} · ${r.minutes} 分钟</em></span>
        <span class="tag ${r.status === '示例点评' ? 'tag-green' : (r.status === '自动评分' ? 'tag-seal' : 'tag-muted')}">${r.status}</span>
        <span class="pg-record-arrow">${icon('chevron')}</span>
      </a>`).join('') || '<div class="empty">暂无练习记录，前往练习学习提交第一件作品吧。</div>'}</div>
    </section>

    <section class="card pg-panel">
      <div class="sec-head"><div><h2>传承人反馈</h2><p>示例点评仅作参考，不代表本人作品的教师人工批阅</p></div></div>
      ${s.feedback.map(f => `<div class="list-item" style="padding:12px 0">
        <div class="info"><h4>${esc(f.teacher)} · ${esc(f.score || f.level)} <span class="tag tag-muted">${esc(f.date)}</span></h4>
        <p>${esc(f.comment)}</p></div>
        <button class="btn btn-ghost" data-action="readFeedback" data-id="${f.id}">${f.read ? '已阅' : '标为已阅'}</button>
      </div>`).join('')}
      ${active.length ? `<div class="pg-mini-log"><b>近期练习动态</b>${active.map(a => `<span>${esc(a.title)} · ${esc(a.time)}</span>`).join('')}</div>` : ''}
    </section>`;
}

export function renderMessages(ctx) {
  const s = getState();
  const tab = ctx.query.tab || '全部';
  const onlyUnread = ctx.query.unread === '1';
  const tabs = ['全部', '练习反馈', '学习提醒', '课程通知', '系统通知'];
  const typeMap = { '练习反馈': '练习反馈', '学习提醒': '学习提醒', '课程通知': '课程通知', '系统通知': '系统通知' };
  const list = s.messages.filter(m => (!onlyUnread || m.unread) && (tab === '全部' || m.type === typeMap[tab]));
  const kindIcon = { feedback: 'edit', reminder: 'bell', system: 'file' };
  const targetHref = m => {
  const param = m.targetParam || (m.id === 1 ? 'p2' : (m.id === 4 ? 'p1' : ''));
  return `#/${m.target}${param ? '/' + param : ''}`;
};
  return `${pageHead('消息中心 · 信', '消息与提醒', '汇集讲师练习点评、每日学习提醒与课程通知 · 未读数与顶部铃铛实时联动',
      `<button class="btn btn-ghost" data-action="readAll">全部已读</button><button class="btn btn-ghost" data-action="clearRead">清空已读</button>`)}
    <div class="msg-stats">
      <div class="card msg-stat"><span class="tag tag-seal">未读</span><b>${unreadCount()}</b><small>待查阅消息</small></div>
      <div class="card msg-stat"><span class="tag tag-green">反馈</span><b>${s.messages.filter(m => m.type === '练习反馈').length}</b><small>练习反馈与点评</small></div>
      <div class="card msg-stat"><span class="tag">提醒</span><b>${s.messages.filter(m => m.type === '学习提醒').length}</b><small>学习提醒与计划</small></div>
      <div class="card msg-stat"><span class="tag tag-muted">全部</span><b>${s.messages.length}</b><small>消息总数</small></div>
    </div>
    <div class="card msg-center-panel">
      <div class="msg-tabs">
        <div class="filters">${tabs.map(t => `<button class="filter-btn ${tab === t ? 'active' : ''}" data-filter="${t}" data-filter-type="tab">${t}</button>`).join('')}</div>
        <div class="msg-tools">
          <button class="filter-btn ${onlyUnread ? 'active' : ''}" data-filter="${onlyUnread ? '0' : '1'}" data-filter-type="unread">仅看未读</button>
        </div>
      </div>
      <div class="msg-list">${list.length ? list.map(m => `<div class="msg-row ${m.unread ? 'unread' : ''}">
        <span class="msg-row-ico ${m.kind || 'system'}">${icon(kindIcon[m.kind] || 'bell')}</span>
        <div class="msg-row-body">
          <div class="msg-row-head"><h4>${m.unread ? '<span class="tag tag-seal">未读</span>' : ''}${esc(m.title)}</h4><time>${esc(m.time)}</time></div>
          <p>${esc(m.summary || m.body)}</p>
          <div class="msg-row-meta"><span>${esc(m.type)} · ${esc(m.from || '研习馆')}</span><span>关联：${esc(m.targetName || m.title)}</span></div>
        </div>
        <div class="msg-row-actions">
          <button class="btn btn-ghost" data-action="toggleMsg" data-id="${m.id}">${m.unread ? '标为已读' : '标为未读'}</button>
          <a class="btn btn-primary" href="${targetHref(m)}" data-action="readMsg" data-id="${m.id}">${esc(m.linkLabel || '前往关联内容')} →</a>
        </div>
      </div>`).join('') : '<div class="empty">暂无符合条件的消息</div>'}</div>
      <p class="msg-tip">未读数量与顶部铃铛红点实时联动；点击「前往关联内容」自动标为已读并跳转至对应课程、练习或学习计划。</p>
    </div>`;
}

export function renderProfile(ctx) {
  const s = getState();
  const p = s.profile;
  const pr = S.getProgress();
  const favs = COURSES.filter(c => s.favorites.includes(c.id));
  const acts = S.getActivities();
  const onlyProgress = s.activityView === 'progress';
  const shownActs = onlyProgress ? acts.filter(a => a.kind === 'lesson' || a.kind === 'plan') : acts;
  const avatars = S.AVATAR_PRESETS;
  const curPreset = avatars.find(a => a.id === p.avatarPreset) || avatars[0];
  return `${pageHead('个人中心 · 学籍与习艺设置', p.name, `${p.level} · 加入于 ${p.joinDate} · ${p.region}`,
      `<a class="btn btn-ghost" href="#/achievements">${icon('chart')} 学习进度</a><button class="btn btn-ghost" data-action="resetAll">恢复示例数据</button>`)}
    <section class="pf-hero ink-wash" aria-label="学员概览">
      ${motif('motif-ink-mountains', 'ink-decor mountains')}
      ${motif('motif-lotus-line', 'ink-decor lotus-line')}
      <div class="pf-hero-inner ink-inner">
        <div class="pf-hero-avatar">
          <span class="avatar" id="profileAvatar" style="${S.avatarStyle(p)};width:84px;height:84px;font-size:36px">${esc(p.avatarData ? '' : S.avatarChar(p))}</span>
          <button type="button" class="pf-avatar-edit" data-action="uploadAvatar" aria-label="上传头像">${icon('upload')}</button>
        </div>
        <div class="pf-hero-info">
          <div class="pf-hero-kicker"><span class="tag tag-green">在学学员</span><span>加入于 ${esc(p.joinDate)} · ${esc(p.region)}</span></div>
          <div class="pf-hero-name"><h1>${esc(p.name)}</h1><button type="button" class="btn btn-ghost" data-action="focusNick">${icon('edit')} 编辑昵称</button></div>
          <p>${esc(p.signature)}</p>
          <div class="pf-hero-meta"><span class="tag">${esc(p.level)}</span><span class="tag tag-seal">${icon('flame')} 连续学习 ${pr.streak} 天</span><span class="tag tag-gold">每日目标 ${p.dailyGoal} 分钟</span></div>
        </div>
        <div class="pf-hero-stats">
          <div><b>${pr.doneLessons}<em>/${pr.totalLessons}</em></b><span>已完成课时</span></div>
          <div><b>${pr.totalMinutes}<em>分</em></b><span>累计学习</span></div>
          <div><b>${Object.keys(s.submissions).length}<em>件</em></b><span>练习记录</span></div>
        </div>
      </div>
      <div class="pf-hero-progress"><span>当前课程进度 · ${esc(S.getContinueCourse().title)}</span>
        <div class="progress"><i style="width:${s.progress[S.getContinueCourse().id] || 0}%"></i></div>
        <b>${s.progress[S.getContinueCourse().id] || 0}%</b>
      </div>
    </section>

    <div class="pf-layout">
      <section class="card pf-card">
        <div class="sec-head"><div><h2>个人资料与头像</h2><p>修改本地昵称、头像与习艺签名，全站实时同步</p></div><span class="tag tag-muted">仅存本机</span></div>
        <form id="profileForm">
          <input type="hidden" name="avatarPreset" value="${esc(p.avatarData ? '' : curPreset.id)}">
          <input type="hidden" name="avatarData" value="${esc(p.avatarData || '')}">
          <div class="pf-avatar-picker">
            <span class="pf-picker-label">选择本地头像</span>
            <div class="pf-avatar-options">${avatars.map(a => `<button type="button" class="avatar-choice ${!p.avatarData && curPreset.id === a.id ? 'active' : ''}" data-action="avatarPreset" data-id="${a.id}" title="${a.name}" aria-label="选择头像 ${a.name}" style="background:${a.bg};color:${a.fg}">${a.label}</button>`).join('')}
              <button type="button" class="avatar-choice upload" data-action="uploadAvatar" title="上传本地图片" aria-label="上传本地图片">${icon('upload')}</button>
            </div>
            <input type="file" id="avatarFile" accept="image/*" hidden>
          </div>
          <div class="pf-form-grid">
            <div class="field"><label for="pName">学员昵称 *</label><input id="pName" name="name" value="${esc(p.name)}" maxlength="16" required placeholder="请输入昵称"></div>
            <div class="field"><label for="pRegion">所在地区</label><input id="pRegion" name="region" value="${esc(p.region)}"></div>
            <div class="field"><label for="pGoal">每日学习目标（分钟）</label><div class="pf-goal-row">
              <button type="button" class="btn btn-ghost" data-action="dailyGoalStep" data-step="-5" aria-label="减少目标">−</button>
              <input id="pGoal" name="dailyGoal" type="number" min="5" max="180" value="${p.dailyGoal}">
              <button type="button" class="btn btn-ghost" data-action="dailyGoalStep" data-step="5" aria-label="增加目标">+</button>
            </div></div>
            <div class="field"><label for="pLevel">学习等级</label><input id="pLevel" value="${esc(p.level)}" disabled></div>
            <div class="field full"><label for="pSign">个人习艺签名</label><textarea id="pSign" name="signature" maxlength="80">${esc(p.signature)}</textarea></div>
          </div>
          <div class="pf-form-foot"><span>资料与头像保存在当前浏览器，昵称与头像将同步显示于顶部菜单、学习首页与社区。</span><button class="btn btn-primary" type="submit">保存资料</button></div>
        </form>
      </section>

      <div class="pf-side">
        <section class="card pf-card">
          <h2>我的收藏 <span class="tag tag-gold">${favs.length}</span></h2>
          <p class="pf-sub">已收藏的非遗课程，可随时取消或进入学习</p>
          <div class="pf-fav-list">${favs.length ? favs.map(c => `<div class="pf-fav-item">
            <a href="#/courseDetail/${c.id}"><img src="${COURSE_COVERS[c.id] || ASSETS.course}" alt="${esc(c.title)}" loading="lazy"><span><b>${esc(c.title)}</b><small>${esc(c.level)} · ${esc(c.teacher)} · 进度 ${s.progress[c.id] || 0}%</small></span></a>
            <button type="button" class="pf-fav-del" data-action="toggleFav" data-id="${c.id}" aria-label="取消收藏">${icon('trash')}</button>
          </div>`).join('') : '<div class="empty">暂无收藏课程，可在课程详情中点击收藏。</div>'}</div>
        </section>
        <section class="card pf-card">
          <h2>习艺统计</h2>
          <div class="pf-stat-grid">
            <div><b>${pr.streak} 天</b><span>连续学习</span></div>
            <div><b>${pr.totalMinutes} 分</b><span>累计学习</span></div>
            <div><b>${Object.keys(s.submissions).length} 件</b><span>练习记录</span></div>
            <div><b>${favs.length} 门</b><span>我的收藏</span></div>
          </div>
          <a class="btn btn-ghost" style="width:100%;margin-top:14px" href="#/achievements">查看完整学习进度 →</a>
        </section>
      </div>
    </div>

    <section class="card pf-card" style="margin-top:18px">
      <div class="sec-head"><div><h2>学习记录</h2><p>课程学习、练习提交与学习计划完成情况 · 与本地学员状态共享</p></div>
        <div class="pf-view-switch"><button type="button" class="filter-btn ${!onlyProgress ? 'active' : ''}" data-action="theaterMode" data-view="all">全部记录</button><button type="button" class="filter-btn ${onlyProgress ? 'active' : ''}" data-action="theaterMode" data-view="progress">仅学习进度</button></div>
      </div>
      <div class="pf-activity-list">${shownActs.length ? shownActs.map(a => `<a class="pf-activity ${a.kind}" href="${esc(a.href || '#/achievements')}">
        <span class="pf-activity-ico">${icon(a.kind === 'practice' ? 'brush' : (a.kind === 'plan' ? 'calendar' : 'book'))}</span>
        <span class="pf-activity-info"><b>${esc(a.title)}</b><small>${esc(a.detail)}</small></span>
        <span class="pf-activity-time">${esc(a.time)}${a.minutes ? ` · ${a.minutes} 分钟` : ''}</span>
      </a>`).join('') : '<div class="empty">暂无学习记录</div>'}</div>
    </section>`;
}

export function renderAssets(ctx) {
  const items = [
    ['红色荷花标识 / 品牌全称', 'brand-logo.jpg · 高清-LOGO 裁切压缩', ASSETS.logoSm, true],
    ['中文品牌名 · 荷韵生花', 'brand-wordmark-cn.jpg', ASSETS.wordmarkCn, true],
    ['英文标识 · HE YUN SHENG HUA', 'brand-wordmark-en.jpg', ASSETS.wordmarkEn, true],
    ['竖版装饰素材', 'vertical-decor.jpg · 60-90.png', ASSETS.verticalSm, false],
    ['横幅素材', 'banner-wide.jpg · 4000-120.png', ASSETS.bannerSm, false],
    ['课程展示素材', 'course-showcase.jpg · 287-262.jpg', ASSETS.course, false]
  ];
  return `${pageHead('品牌素材库 · 本地资源', '荷韵生花 · 视觉资产规范', '所有图片、字体与图标均存放于 frontend/assets，相对路径引用，禁止外部 CDN')}
    <div class="asset-grid">${items.map(([title, desc, src, contain]) => `<div class="card asset-card">
      <div class="asset-thumb ${contain ? 'contain' : ''}"><img src="${src}" alt="${esc(title)}" loading="lazy"></div>
      <h3>${esc(title)}</h3><p>${esc(desc)}</p><code>${src}</code>
    </div>`).join('')}</div>`;
}

export function renderModal(title, body, actions = '') {
  return `<div class="modal-mask" id="modalMask"><div class="modal" role="dialog" aria-modal="true">
    <h3>${esc(title)}</h3>${body}<div class="modal-foot">${actions}</div>
  </div></div>`;
}
