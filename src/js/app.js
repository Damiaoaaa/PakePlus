import { NAV } from '../data/nav.js';
import * as S from '../data/store.js';
import { icon, esc } from './icons.js';
import { MOTIFS, motif } from './motifs.js';
import * as P from './pages.js';

/* 作品本地预览可变状态与渲染函数（避免给 ES 模块命名空间对象赋值） */
let stagedImages = [];
function renderPreviews() {
  const el = document.getElementById('workPreviews');
  if (!el) return;
  el.innerHTML = stagedImages.map((im, i) => `<div class="work-preview">
    <img src="${esc(im.dataUrl)}" alt="作品预览 ${i + 1}">
    <button type="button" data-action="removePreview" data-index="${i}" aria-label="移除预览">×</button>
  </div>`).join('');
}

document.getElementById('motifSprite').innerHTML = MOTIFS;

const ROUTES = {
  home: { title: '学习首页', chip: '学习首页', render: P.renderHome },
  courses: { title: '学习课程', chip: '学习课程', render: P.renderCourses },
  courseDetail: { title: '课程详情', chip: '课程详情', render: P.renderCourseDetail, nav: 'courses' },
  courseStudy: { title: '分步教学', chip: '分步教学', render: P.renderCourseStudy, nav: 'courseStudy' },
  practice: { title: '练习学习', chip: '练习学习', render: P.renderPractice },
  practiceManage: { title: '练习管理', chip: '练习管理', render: P.renderPractice, nav: 'practiceManage' },
  practiceDetail: { title: '练习详情与作品提交', chip: '练习详情与作品提交', render: P.renderPracticeDetail, nav: 'practice' },
  myCourses: { title: '我的课程', chip: '我的课程', render: P.renderMyCourses, nav: 'myCourses' },
  plan: { title: '学习计划', chip: '学习计划', render: P.renderPlan, state: { calMode: 'month', calMonth: null, selectedDate: null } },
  community: { title: '学习社区', chip: '学习社区', render: P.renderCommunity },
  achievements: { title: '学习进度', chip: '学习进度', render: P.renderAchievements },
  messages: { title: '消息中心', chip: '消息中心', render: P.renderMessages },
  profile: { title: '个人中心', chip: '个人中心', render: P.renderProfile },
  assets: { title: '品牌素材库', chip: '品牌素材库', render: P.renderAssets, nav: 'home' }
};

const pageEl = document.getElementById('page');
const navEl = document.getElementById('nav');
const crumbEl = document.getElementById('crumb');
const chipEl = document.getElementById('topbarChip');
const toastEl = document.getElementById('toast');
let toastTimer;

/* 图片加载异常：统一降级为本地占位样式，避免破图与未捕获异常 */
function guardImages(root = document) {
  root.querySelectorAll('img:not([data-guarded])').forEach(img => {
    img.dataset.guarded = '1';
    const fallback = () => img.classList.add('img-fallback');
    if (img.complete) { if (!img.naturalWidth) fallback(); }
    else img.addEventListener('error', fallback, { once: true });
    img.addEventListener('load', () => img.classList.remove('img-fallback'), { once: true });
  });
}

export function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

/* 图片加载异常降级：显示本地宣纸占位与说明，避免出现破图图标 */
const FALLBACK_LABEL = '荷韵生花 · 图片暂不可用';
document.addEventListener('error', e => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement) || img.dataset.fallbackDone) return;
  img.dataset.fallbackDone = '1';
  img.classList.add('img-fallback');
  if (!img.alt) img.alt = FALLBACK_LABEL;
  if (!img.title) img.title = FALLBACK_LABEL;
  const wrap = img.parentElement;
  if (wrap && !wrap.querySelector('.img-fallback-note')) {
    const note = document.createElement('span');
    note.className = 'img-fallback-note';
    note.textContent = '图片加载失败';
    wrap.appendChild(note);
  }
}, true);

/* 弹窗焦点管理与 Escape 关闭 */
let lastFocused = null;
function openModal(html) {
  closeModal();
  lastFocused = document.activeElement;
  pageEl.insertAdjacentHTML('beforeend', html);
  openModalFocus();
}
function openModalFocus() {
  const mask = document.getElementById('modalMask') || document.getElementById('imageLightbox');
  if (!mask) return;
  const target = mask.querySelector('[autofocus], input:not([type="hidden"]), .btn-primary, button');
  (target || mask.querySelector('.modal'))?.focus();
}
function closeModal() {
  const mask = document.getElementById('modalMask') || document.getElementById('imageLightbox');
  mask?.remove();
  if (lastFocused && document.contains(lastFocused)) {
    lastFocused.focus({ preventScroll: true });
    lastFocused = null;
  }
}

/* 键盘焦点：Escape 关闭弹窗/折叠菜单/消息下拉，Tab 在弹窗内循环 */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (document.getElementById('modalMask') || document.getElementById('imageLightbox')) {
      closeModal();
    } else if (document.body.classList.contains('nav-open')) {
      setNavOpen(false);
      document.getElementById('menuToggle')?.focus();
    } else if (!document.getElementById('msgDropdown')?.hidden) {
      toggleMsgDropdown(false);
      document.getElementById('msgBell')?.focus();
    }
    return;
  }
  if (e.key === 'Tab') {
    const modal = document.querySelector('#modalMask .modal, #imageLightbox .modal');
    if (!modal) return;
    const focusables = [...modal.querySelectorAll('button:not(:disabled), a[href], input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])')];
    if (!focusables.length) return;
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* 解析路由、渲染顶部与侧栏 */
function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '') || 'home';
  const [path, qs] = raw.split('?');
  const parts = path.split('/').filter(Boolean);
  const id = parts[1] || '';
  const query = Object.fromEntries(new URLSearchParams(qs || ''));
  return { id: parts[0] || 'home', params: { id }, query };
}

function renderTopbarUser() {
  const p = S.getProfile();
  const av = document.getElementById('topbarAvatar');
  if (av) {
    av.textContent = S.avatarChar(p);
    av.setAttribute('style', S.avatarStyle(p));
  }
  const nm = document.getElementById('topbarName');
  if (nm) nm.textContent = p.name;
  const aria = document.querySelector('.user');
  if (aria) aria.setAttribute('aria-label', `个人中心：${p.name}`);
}

function renderNav(activeNav) {
  navEl.innerHTML = NAV.filter(n => !n.hidden).map(n => {
    const badge = n.badge === 'unread' ? S.unreadCount() : (n.badge ? Number(n.badge) : null);
    return `<a class="nav-item ${activeNav === n.id ? 'active' : ''}" href="#/${n.id}" data-route="${n.id}" ${activeNav === n.id ? 'aria-current="page"' : ''}>
      ${icon(n.icon)}<span>${n.label}</span>
      ${badge ? `<span class="nav-count ${n.badge === 'unread' ? 'alert' : ''}">${badge}</span>` : ''}
    </a>`;
  }).join('');
  const unread = S.unreadCount();
  document.getElementById('msgDot').hidden = unread === 0;
  const badge = document.getElementById('msgBadge');
  if (badge) { badge.hidden = unread === 0; badge.textContent = unread > 99 ? '99+' : String(unread); }
  renderTopbarUser();
}

function msgTargetHref(m) {
  const param = m.targetParam || (m.id === 1 ? 'p2' : (m.id === 4 ? 'p1' : ''));
  return `#/${m.target}${param ? '/' + param : ''}`;
}

function renderMsgDropdown() {
  const box = document.getElementById('msgDropdown');
  if (!box || box.hidden) return;
  const list = S.getState().messages.slice(0, 6);
  const unread = S.unreadCount();
  box.innerHTML = `<div class="msg-dd-head">
      <div><strong>消息与学习提醒</strong><span>${unread ? `${unread} 条未读` : '全部已读'}</span></div>
      <button type="button" class="msg-dd-readall" data-action="readAll" ${unread ? '' : 'disabled'}>全部已读</button>
    </div>
    <div class="msg-dd-list">${list.length ? list.map(m => `<a class="msg-dd-item ${m.unread ? 'unread' : ''}" href="${msgTargetHref(m)}" data-action="readMsg" data-id="${m.id}">
      <span class="msg-dd-kind ${m.kind || 'system'}">${m.type === '学习提醒' ? '提醒' : (m.type === '练习反馈' ? '反馈' : '通知')}</span>
      <span class="msg-dd-body"><b>${esc(m.title)}</b><small>${esc(m.summary || m.body)}</small><em>${esc(m.time)}</em></span>
      ${m.unread ? '<i class="msg-dd-dot"></i>' : ''}
    </a>`).join('') : '<div class="msg-dd-empty">暂无消息</div>'}</div>
    <a class="msg-dd-foot" href="#/messages" data-action="closeMsgDropdown">查看全部消息中心 →</a>`;
}

function toggleMsgDropdown(force) {
  const box = document.getElementById('msgDropdown');
  const bell = document.getElementById('msgBell');
  if (!box || !bell) return;
  const next = typeof force === 'boolean' ? force : box.hidden;
  box.hidden = !next;
  bell.setAttribute('aria-expanded', String(next));
  if (next) renderMsgDropdown();
}

export function render() {
  const ctx = parseHash();
  const route = ROUTES[ctx.id] || ROUTES.home;
  const activeNav = route.nav || (ROUTES[ctx.id] ? ctx.id : 'home');
  renderNav(activeNav);
  toggleMsgDropdown(false);
  crumbEl.innerHTML = `荷韵生花 <span>/</span> <span class="cur">${esc(route.title)}</span>`;
  chipEl.textContent = route.chip || route.title;
  pageEl.innerHTML = `<div class="page-hero ink-wash">
      ${motif('motif-ink-mountains', 'ink-decor hero-mountains')}
      ${motif('motif-hero-lotus', 'ink-decor hero-lotus')}
      ${motif('motif-lotus-line', 'ink-decor lotus-line')}
      <div class="ink-inner">
        <div class="page-eyebrow"><i></i>贵港棕编荷花 · 非遗技艺传习</div>
        <div class="page-title-row"><h1>${esc(route.title)}</h1><span class="seal-mark">荷韵</span></div>
      </div>
    </div>` + route.render({ ...ctx, calState: route.state });
  document.title = `荷韵生花 · ${route.title}`;
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.body.classList.remove('nav-open');
  document.querySelectorAll('.nav-item').forEach(a => a.classList.toggle('active', a.dataset.route === activeNav));
  guardImages(pageEl);
  bindPageEvents();
}

async function filterRoute(qs) {
  const ctx = parseHash();
  ctx.query = { ...ctx.query, ...qs };
  location.hash = `#/${ctx.id}${new URLSearchParams(ctx.query).toString() ? '?' + new URLSearchParams(ctx.query).toString() : ''}`;
}

function bindPageEvents() {
  document.getElementById('profileForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    S.updateProfile({
      name: fd.get('name'), region: fd.get('region'),
      dailyGoal: fd.get('dailyGoal'), signature: fd.get('signature'),
      avatarPreset: fd.get('avatarPreset'), avatarData: fd.get('avatarData')
    });
    toast('资料、昵称与头像已保存到本地');
    render();
  });

  document.getElementById('lessonNoteForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    S.markLessonNote(String(fd.get('lessonId') || ''), String(fd.get('note') || ''));
    toast('章节学习笔记已保存');
    render();
  });

  document.getElementById('courseSearchForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get('q') || '').trim();
    sessionStorage.setItem('heyunshenghua_query', q);
    filterRoute({ q });
  });

  document.getElementById('myCourseSearchForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const mq = String(new FormData(e.currentTarget).get('mq') || '').trim();
    filterRoute({ mq });
  });

  document.getElementById('globalSearch')?.addEventListener('input', e => {
    if (location.hash.startsWith('#/courses')) {
      sessionStorage.setItem('heyunshenghua_query', e.target.value.trim());
    }
  });

  document.querySelectorAll('[data-action="toggleMaterial"]').forEach(box => {
    box.addEventListener('change', () => {
      const key = `mat:${box.dataset.lesson}:${box.dataset.index}`;
      const m = S.getState().materialChecks || (S.getState().materialChecks = {});
      m[key] = box.checked;
      S.save();
      toast(box.checked ? '已勾选备齐材料' : '已取消勾选');
    });
  });

  /* 棕编作品本地图片选择、拖拽与压缩预览 */
  const currentPracticeId = parseHash().params.id || 'p3';
  stagedImages = (S.getSubmission(currentPracticeId)?.images || []).slice(0, 4);
  renderPreviews();
  const fileInput = document.getElementById('workImages');
  const dropzone = document.getElementById('dropzone');
  const compressImage = (file) => new Promise((resolve) => {
    const reader = new FileReader();
    reader.onerror = () => resolve(null);
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(null);
      img.onload = () => {
        const max = 640;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve({ name: file.name, dataUrl: cv.toDataURL('image/jpeg', 0.68) });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
  const pickFiles = async (files) => {
    const list = Array.from(files || []).filter(f => /^image\//.test(f.type)).slice(0, 4 - stagedImages.length);
    for (const f of list) {
      if (f.size > 8 * 1024 * 1024) { toast('单张图片请不超过 8 MB'); continue; }
      const out = await compressImage(f);
      if (out) stagedImages.push(out);
    }
    renderPreviews();
    if (list.length) toast('已在本地压缩并生成作品预览');
  };
  fileInput?.addEventListener('change', () => pickFiles(fileInput.files));
  dropzone?.addEventListener('click', () => fileInput?.click());
  dropzone?.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput?.click(); } });
  dropzone?.addEventListener('dragover', e => { e.preventDefault(); dropzone.classList.add('dragover'); });
  dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone?.addEventListener('drop', e => { e.preventDefault(); dropzone.classList.remove('dragover'); pickFiles(e.dataTransfer?.files); });

  document.getElementById('submitForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.currentTarget;
    const pid = form.dataset.practice || parseHash().params.id || 'p3';
    const fd = new FormData(form);
    const newFiles = Array.from(document.getElementById('workImages')?.files || []).filter(f => /^image\//.test(f.type));
    if (newFiles.length) await pickFiles(newFiles);
    S.saveSubmission(pid, {
      title: fd.get('title'), note: fd.get('note'), problems: fd.get('problems'),
      minutes: fd.get('minutes'), images: stagedImages.slice(), isSample: false
    });
    toast('作品、预览图与练习说明已保存到本地浏览器（无教师评分）');
    render();
  });
}

/* 所有站内链接均走 hash 视图切换，避免触发整页重新加载 */
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#/"]');
  if (!link || link.hasAttribute('data-view-switch')) return;
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const target = link.getAttribute('href');
  if (!target) return;
  if (target === location.hash) { e.preventDefault(); render(); return; }
  e.preventDefault();
  link.setAttribute('data-view-switch', '1');
  try {
    location.hash = target;
  } finally {
    link.removeAttribute('data-view-switch');
  }
  if (location.hash !== target) render();
}, true);

document.addEventListener('click', e => {
  const filter = e.target.closest('[data-filter]');
  if (filter) {
    const type = filter.dataset.filterType || 'cat';
    const val = filter.dataset.filter;
    const ctx = parseHash();
    ctx.query[type] = val;
    const qs = new URLSearchParams(ctx.query).toString();
    location.hash = `#/${ctx.id}${qs ? '?' + qs : ''}`;
    return;
  }

  const action = e.target.closest('[data-action]');
  if (!action) {
    if (e.target.id === 'modalMask' || e.target.id === 'imageLightbox') closeModal();
    if (e.target.closest('#modalMask .btn-ghost') || e.target.closest('#imageLightbox .btn-ghost')) closeModal();
    return;
  }
  const act = action.dataset.action;
  const id = action.dataset.id;

  if (act === 'answerQuiz') {
    const p = S.getPractice(id);
    const qidx = Number(action.dataset.qidx) || 0;
    const q = P.CHAPTER_QUIZZES[p.stage] || P.CHAPTER_QUIZZES.s4;
    const opt = Number(action.dataset.opt);
    const correct = opt === q.answer ? 1 : 0;
    const rec = S.saveChapterQuiz(id, { [q.id]: opt }, correct * 100, correct, 1);
    const box = action.closest('.quiz-box');
    box?.querySelectorAll('.quiz-option').forEach(btn => {
      const o = Number(btn.dataset.opt);
      btn.classList.toggle('right', o === q.answer);
      btn.classList.toggle('wrong', o === opt && o !== q.answer);
    });
    const fb = box?.querySelector('.quiz-feedback');
    if (fb) fb.innerHTML = `<strong>${correct ? '回答正确' : '回答有误'}</strong> · 自动评分 ${rec.score} 分<br><b>答案解析：</b>${esc(q.explain)} <small>（${esc(rec.time)}，自动判分，非教师批阅）</small>`;
    toast(correct ? '回答正确，已自动记录评分与解析' : '已自动判分，请查看答案解析');
    return;
  }
  if (act === 'removePreview') {
    stagedImages.splice(Number(action.dataset.index), 1);
    renderPreviews();
    return;
  }
  if (act === 'zoomImage') {
    openModal(`<div class="modal-mask" id="imageLightbox"><div class="modal lightbox"><h3>作品图片预览</h3><img src="${esc(action.dataset.src)}" alt="作品大图"><div class="modal-foot"><button class="btn btn-ghost" data-modal-close>关闭</button></div></div></div>`);
    return;
  }
  if (act === 'viewHistory') {
    location.hash = `#/practiceDetail/${id}?tab=history`;
    return;
  }

  if (act === 'clearSearch') {
    sessionStorage.removeItem('heyunshenghua_query');
    document.getElementById('globalSearch').value = '';
    if (location.hash.startsWith('#/courses')) {
      const ctx = parseHash();
      delete ctx.query.q;
      location.hash = `#/courses${new URLSearchParams(ctx.query).toString() ? '?' + new URLSearchParams(ctx.query).toString() : ''}`;
    } else {
      filterRoute({ mq: '' });
    }
    return;
  }
  if (act === 'clearCourseFilters') {
    sessionStorage.removeItem('heyunshenghua_query');
    const el = document.getElementById('globalSearch');
    if (el) el.value = '';
    location.hash = '#/courses';
    return;
  }
  if (act === 'goCourses') { location.hash = '#/courses'; return; }
  if (act === 'enrollCourse') {
    if (S.getState().enrollments.includes(id)) {
      location.hash = `#/courseDetail/${id}`;
      return;
    }
    S.enrollCourse(id, 1);
    toast('已加入学习，可在「我的课程」中继续');
    render(); return;
  }
  if (act === 'unenrollCourse') {
    S.unenrollCourse(id);
    toast('已移出我的课程');
    render(); return;
  }
  if (act === 'toggleFav') {
    toast(S.toggleFavorite(id) ? '已加入我的收藏' : '已取消收藏');
    render(); return;
  }
  if (act === 'completeChapter') {
    S.setChapterDone(action.dataset.course, id, true, Number(action.dataset.minutes) || 15);
    toast('本节已标记完成，首页、我的课程与学习统计已同步');
    render(); return;
  }
  if (act === 'selectStep') {
    const ctx = parseHash();
    ctx.query.step = String(Number(action.dataset.step) + 1);
    ctx.query.lesson = action.dataset.lesson || ctx.query.lesson;
    const qs = new URLSearchParams(ctx.query).toString();
    location.hash = `#/${ctx.id}/${action.dataset.course || ctx.params.id}${qs ? '?' + qs : ''}`;
    return;
  }
  if (act === 'toggleMaterial') return;
  if (act === 'completeLesson') {
    S.setLessonDone(id, true, Number(action.dataset.minutes) || 15);
    toast('已记录完成本节课程与学习时长');
    render(); return;
  }
  if (act === 'completeCourseLesson') {
    S.completeCourseLesson(id);
    toast('已记录完成 1 课时');
    render(); return;
  }
  if (act === 'togglePlan' || act === 'wpTogglePlan') {
    const p = S.togglePlan(id, action.checked);
    if (p) { toast(p.done ? '已标记完成并计入学习时长' : '已恢复待办'); render(); }
    return;
  }
  if (act === 'wpPrevMonth' || act === 'wpNextMonth') {
    const st = ROUTES.home.state;
    const base = st.calMonth || new Date();
    st.calMonth = new Date(base.getFullYear(), base.getMonth() + (act === 'wpNextMonth' ? 1 : -1), 1);
    st.selectedDate = null;
    render(); return;
  }
  if (act === 'wpToday') {
    const st = ROUTES.home.state;
    const d = new Date();
    st.calMonth = new Date(d.getFullYear(), d.getMonth(), 1);
    st.selectedDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    render(); return;
  }
  if (act === 'wpSelectDate') {
    const st = ROUTES.home.state;
    st.selectedDate = action.dataset.date;
    const [y, m] = action.dataset.date.split('-').map(Number);
    st.calMonth = new Date(y, m - 1, 1);
    render(); return;
  }
  if (act === 'planSelectDate') {
    const st = ROUTES.plan.state;
    st.selectedDate = action.dataset.date;
    const [y, m] = action.dataset.date.split('-').map(Number);
    st.calMonth = new Date(y, m - 1, 1);
    render(); return;
  }
  if (act === 'planMode') {
    const st = ROUTES.plan.state;
    st.calMode = action.dataset.mode;
    render(); return;
  }
  if (act === 'planPrev' || act === 'planNext') {
    const st = ROUTES.plan.state;
    const dir = act === 'planNext' ? 1 : -1;
    if (st.calMode === 'week') {
      const d = new Date(st.selectedDate || new Date());
      d.setDate(d.getDate() + 7 * dir);
      st.selectedDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      st.calMonth = new Date(d.getFullYear(), d.getMonth(), 1);
    } else {
      const base = st.calMonth || new Date();
      st.calMonth = new Date(base.getFullYear(), base.getMonth() + dir, 1);
    }
    render(); return;
  }
  if (act === 'planToday') {
    const st = ROUTES.plan.state;
    const d = new Date();
    st.selectedDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    st.calMonth = new Date(d.getFullYear(), d.getMonth(), 1);
    render(); return;
  }
  if (act === 'delPlan') {
    const p = S.getPlans().find(x => x.id === id);
    if (!p) return;
    openModal(P.renderModal('删除学习计划', `<p>确定要删除「${esc(p.title)}」吗？删除后日历标记与本周计划将同步更新。</p>`,
      `<button class="btn btn-ghost" data-modal-close>再想想</button><button class="btn btn-seal" data-action="confirmDelPlan" data-id="${id}">确认删除</button>`));
    return;
  }
  if (act === 'confirmDelPlan') {
    S.deletePlan(id); closeModal(); toast('计划已删除'); render(); return;
  }
  if (act === 'newPlan' || act === 'wpNewPlan' || act === 'editPlan' || act === 'wpEditPlan') {
    const editing = act === 'editPlan' || act === 'wpEditPlan';
    const p = editing ? S.getPlans().find(x => x.id === id) : null;
    const defaultDate = action.dataset.date || (location.hash.startsWith('#/plan') ? ROUTES.plan.state.selectedDate : null) || S.todayStr();
    openModal(P.renderModal(editing ? '编辑学习计划' : '新增学习计划', `<form id="planForm">
      <input type="hidden" name="id" value="${p ? esc(p.id) : ''}">
      <div class="field"><label for="plTitle">任务名称 *</label><input id="plTitle" name="title" required placeholder="如：荷花花瓣起编 15 分钟" value="${p ? esc(p.title) : ''}"></div>
      <div class="field"><label for="plCourse">关联课程</label><select id="plCourse" name="course">${S.getCourses().map(c => {
        const v = `《${c.title}》`;
        return `<option value="${esc(v)}" ${p?.course === v ? 'selected' : ''}>${esc(v)}</option>`;
      }).join('')}</select></div>
      <div class="field"><label for="plStage">关联教学阶段</label><select id="plStage" name="stage">${S.getStages().map(st => `<option value="${st.id}" ${p?.stage === st.id ? 'selected' : ''}>${esc(st.no + ' · ' + st.title)}</option>`).join('')}</select></div>
      <div class="field"><label for="plDate">计划日期</label><input id="plDate" name="date" type="date" required value="${p ? esc(p.date) : esc(defaultDate)}"></div>
      <div class="field"><label for="plMin">预计时长（分钟）</label><input id="plMin" name="minutes" type="number" min="5" value="${p ? p.minutes : 30}"></div>
      <div class="field"><label for="plNote">修习备注</label><input id="plNote" name="note" placeholder="可选" value="${p ? esc(p.note || '') : ''}"></div>
    </form>`, `<button class="btn btn-ghost" data-modal-close>取消</button><button class="btn btn-primary" data-action="savePlan">${editing ? '保存修改' : '保存计划'}</button>`));
    return;
  }
  if (act === 'savePlan') {
    const fd = new FormData(document.getElementById('planForm'));
    const date = String(fd.get('date') || S.todayStr());
    const data = {
      title: fd.get('title'), course: fd.get('course'), stage: fd.get('stage'),
      date, minutes: fd.get('minutes'), note: fd.get('note')
    };
    if (fd.get('id')) S.updatePlan(String(fd.get('id')), data);
    else S.addPlan(data);
    const [y, m] = date.split('-').map(Number);
    if (location.hash.startsWith('#/plan')) {
      ROUTES.plan.state.selectedDate = date;
      ROUTES.plan.state.calMonth = new Date(y, m - 1, 1);
    } else {
      ROUTES.home.state.selectedDate = date;
      ROUTES.home.state.calMonth = new Date(y, m - 1, 1);
    }
    closeModal(); toast(fd.get('id') ? '计划已更新，日历与本周进度已同步' : '计划已保存，日历与本周进度已同步'); render(); return;
  }
  if (act === 'likePost') {
    S.likePost(id); render(); return;
  }
  if (act === 'newPost') {
    openModal(P.renderModal('发布内容', `<form id="postForm">
      <div class="field"><label for="poTitle">标题 *</label><input id="poTitle" name="title" required placeholder="分享作品或提出技艺问题"></div>
      <div class="field"><label for="poTag">分类</label><select id="poTag" name="tag"><option>作品交流</option><option>技艺问答</option><option>学习心得</option></select></div>
      <div class="field"><label for="poBody">内容</label><textarea id="poBody" name="body" placeholder="一叶一编，记录你的习艺点滴"></textarea></div>
    </form>`, `<button class="btn btn-ghost" data-modal-close>取消</button><button class="btn btn-primary" data-action="savePost">发布</button>`));
    return;
  }
  if (act === 'savePost') {
    const fd = new FormData(document.getElementById('postForm'));
    S.addPost({ tag: fd.get('tag'), title: fd.get('title'), body: fd.get('body') });
    closeModal(); toast('内容已发布'); render(); return;
  }
  if (act === 'toggleMsg') {
    S.setMessageUnread(id, !S.getState().messages.find(m => Number(m.id) === Number(id))?.unread);
    renderNav(ROUTES[parseHash().id]?.nav || parseHash().id);
    renderMsgDropdown();
    return;
  }
  if (act === 'readMsg') {
    S.setMessageUnread(id, false);
    renderNav(ROUTES[parseHash().id]?.nav || parseHash().id);
    renderMsgDropdown();
    return;
  }
  if (act === 'readAll') { S.readAllMessages(); toast('已全部标为已读'); renderNav(ROUTES[parseHash().id]?.nav || parseHash().id); renderMsgDropdown(); render(); return; }
  if (act === 'closeMsgDropdown') { toggleMsgDropdown(false); return; }
  if (act === 'focusNick') {
    const input = document.getElementById('pName');
    if (input) { input.focus(); input.select(); input.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    return;
  }
  if (act === 'avatarPreset') {
    const form = document.getElementById('profileForm');
    const preset = S.AVATAR_PRESETS.find(a => a.id === action.dataset.id) || S.AVATAR_PRESETS[0];
    if (form) {
      form.querySelector('[name="avatarPreset"]').value = preset.id;
      form.querySelector('[name="avatarData"]').value = '';
      form.querySelectorAll('.avatar-choice').forEach(b => b.classList.toggle('active', b.dataset.id === preset.id));
      const av = document.getElementById('profileAvatar');
      if (av) { av.textContent = preset.label; av.setAttribute('style', `background:${preset.bg};color:${preset.fg}`); }
    }
    toast(`已选择「${preset.name}」头像，点击保存资料生效`);
    return;
  }
  if (act === 'uploadAvatar') {
    document.getElementById('avatarFile')?.click();
    return;
  }
  if (act === 'dailyGoalStep') {
    const form = document.getElementById('profileForm');
    const input = form?.querySelector('[name="dailyGoal"]');
    if (input) {
      const v = Math.max(5, Math.min(180, (Number(input.value) || 20) + Number(action.dataset.step || 5)));
      input.value = v;
      const out = document.getElementById('goalValue');
      if (out) out.textContent = v;
      toast(`每日目标已调整为 ${v} 分钟，保存资料后生效`);
    }
    return;
  }
  if (act === 'theaterMode') {
    const isProgress = action.dataset.view === 'progress';
    const next = isProgress ? 'progress' : 'all';
    S.getState().activityView = next;
    S.save();
    toast(next === 'progress' ? '已切换为仅看学习进度' : '已显示完整学习记录');
    render();
    return;
  }
  if (act === 'clearRead') {
    const n = S.getState().messages.filter(m => !m.unread).length;
    if (!n) { toast('暂无已读消息可清空'); return; }
    openModal(P.renderModal('清空已读消息', `<p>确定要清空 ${n} 条已读消息吗？未读消息将保留，此操作仅影响本地浏览器数据。</p>`,
      `<button class="btn btn-ghost" data-modal-close>再想想</button><button class="btn btn-seal" data-action="confirmClearRead">确认清空</button>`));
    return;
  }
  if (act === 'confirmClearRead') { closeModal(); S.clearReadMessages(); toast('已清空已读消息'); render(); return; }
  if (act === 'readFeedback') { S.readFeedback(id); render(); return; }
  if (act === 'resetAll') {
    openModal(P.renderModal('恢复示例数据', `<p>确定要将本地学习数据重置为示例数据吗？你的学习进度、作品、计划与消息记录都将恢复初始状态。</p>`,
      `<button class="btn btn-ghost" data-modal-close>再想想</button><button class="btn btn-seal" data-action="confirmResetAll">确认重置</button>`));
    return;
  }
  if (act === 'confirmResetAll') { closeModal(); S.reset(); toast('本地学习数据已重置为示例数据'); render(); return; }
  if (act === 'modal-close' || action.hasAttribute('data-modal-close')) { closeModal(); }
});

document.getElementById('msgBell')?.addEventListener('click', e => {
  e.stopPropagation();
  toggleMsgDropdown();
});
document.addEventListener('click', e => {
  if (e.target.closest('#msgDropdown') || e.target.closest('#msgWrap')) return;
  toggleMsgDropdown(false);
});
document.getElementById('avatarFile')?.addEventListener('change', e => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (!/^image\//.test(file.type)) { toast('请选择图片文件'); return; }
  if (file.size > 5 * 1024 * 1024) { toast('头像图片请不超过 5 MB'); return; }
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement('canvas');
      cv.width = 128; cv.height = 128;
      const ctx2 = cv.getContext('2d');
      const side = Math.min(img.width, img.height);
      ctx2.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 128, 128);
      const dataUrl = cv.toDataURL('image/jpeg', 0.8);
      const form = document.getElementById('profileForm');
      if (!form) return;
      form.querySelector('[name="avatarData"]').value = dataUrl;
      form.querySelector('[name="avatarPreset"]').value = '';
      form.querySelectorAll('.avatar-choice').forEach(b => b.classList.remove('active'));
      const av = document.getElementById('profileAvatar');
      if (av) { av.textContent = ''; av.setAttribute('style', `background-image:url('${dataUrl}');background-size:cover;background-position:center;color:transparent`); }
      toast('头像已裁切为本地预览，点击保存资料生效');
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
});

const menuToggle = document.getElementById('menuToggle');
function setNavOpen(open) {
  document.body.classList.toggle('nav-open', open);
  menuToggle?.setAttribute('aria-expanded', String(open));
  menuToggle?.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
}
menuToggle?.addEventListener('click', () => setNavOpen(!document.body.classList.contains('nav-open')));
document.getElementById('scrim')?.addEventListener('click', () => setNavOpen(false));
window.addEventListener('resize', () => { if (window.innerWidth > 980 && document.body.classList.contains('nav-open')) setNavOpen(false); });
function runSearch() {
  const q = document.getElementById('globalSearch').value.trim();
  if (q) {
    sessionStorage.setItem('heyunshenghua_query', q);
    if (location.hash === '#/courses') render();
    else location.hash = '#/courses';
    toast(`已按「${q}」筛选课程`);
  }
}
document.getElementById('searchBtn').addEventListener('click', runSearch);
document.getElementById('globalSearch').addEventListener('keydown', e => {
  if (e.key === 'Enter') runSearch();
});
window.addEventListener('hashchange', render);
render();
