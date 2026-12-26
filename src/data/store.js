import { COURSES, PRACTICES, MESSAGES, STAGES, CHAPTERS, SEED_STUDENTS, FEEDBACK_RULES } from './content.js';

const KEY = 'heyunshenghua_local_v1';
const SCHEMA_VERSION = 4;

export const AVATAR_PRESETS = [
  { id: 'lotus', label: '荷', name: '青荷印', bg: '#245a5b', fg: '#fbf8f0' },
  { id: 'seal', label: '韵', name: '朱砂章', bg: '#b23a32', fg: '#fff5e8' },
  { id: 'orange', label: '编', name: '棕编橙', bg: '#d9823b', fg: '#fffaf0' },
  { id: 'jade', label: '清', name: '荷叶青', bg: '#5f8b7e', fg: '#fbf8f0' },
  { id: 'gold', label: '莲', name: '浅金莲', bg: '#c5a06b', fg: '#2d2418' },
  { id: 'ink', label: '艺', name: '水墨艺', bg: '#1c4544', fg: '#f3e5cc' }
];

const ALL_LESSONS = STAGES.flatMap(stage =>
  stage.lessons.map((lesson, index) => ({ ...lesson, stage: stage.id, stageTitle: stage.title, no: index + 1 }))
);
const ALL_CHAPTERS = Object.values(CHAPTERS).flat();
const LESSON_MAP = Object.fromEntries([...ALL_LESSONS, ...ALL_CHAPTERS].map(l => [l.id, l]));
const PRACTICE_MAP = Object.fromEntries(PRACTICES.map(p => [p.id, p]));

export function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export { todayStr as getTodayStr };
function nowStr() {
  return `${todayStr()} ${String(new Date().getHours()).padStart(2, '0')}:${String(new Date().getMinutes()).padStart(2, '0')}`;
}

function buildDefault() {
  const main = SEED_STUDENTS[0];
  return {
    version: SCHEMA_VERSION,
    profile: {
      id: main.id, name: main.name, region: main.region, level: main.level,
      avatar: main.avatar, avatarData: '', avatarPreset: 'lotus',
      joinDate: main.joinDate, signature: main.signature,
      dailyGoal: main.dailyGoal, streak: main.streak,
      practiceMinutes: main.practiceMinutes, works: main.works
    },
    students: SEED_STUDENTS.map(s => ({ ...s })),
    enrollments: ['c1', 'c2', 'c3'],
    favorites: ['c2', 'c4'],
    progress: { c1: 100, c2: 68, c3: 42 },
    completedLessons: { c1: 8, c2: 7, c3: 5 },
    /* 分阶段章节学习状态：lessonId -> { done, minutes, lastAt, note } */
    lessonStates: {
      's1-l1': { done: true, minutes: 22, lastAt: '2026-12-18', note: '已掌握源流与整花结构' },
      's1-l2': { done: true, minutes: 30, lastAt: '2026-12-19', note: '嫩棕叶辨材练习' },
      's1-l3': { done: true, minutes: 25, lastAt: '2026-12-19', note: '' },
      's2-l1': { done: true, minutes: 34, lastAt: '2026-12-20', note: '煮叶后阴干控湿' },
      's2-l2': { done: true, minutes: 38, lastAt: '2026-12-21', note: '剖丝匀宽仍需练习' },
      's2-l3': { done: true, minutes: 24, lastAt: '2026-12-21', note: '顺脉理叶，叶背朝外' },
      's3-l1': { done: true, minutes: 35, lastAt: '2026-12-22', note: '压一挑一编面平整' },
      's3-l2': { done: true, minutes: 27, lastAt: '2026-12-22', note: '' },
      's3-l3': { done: false, minutes: 18, lastAt: '2026-12-23', note: '45° 斜折待巩固' },
      's4-l1': { done: true, minutes: 40, lastAt: '2026-12-23', note: '三回折压痕清晰' },
      'c1-ch6': { done: true, minutes: 20, lastAt: '2026-12-21', note: '' },
      'c2-ch6': { done: false, minutes: 36, lastAt: '2026-12-24', note: '外层花瓣起翘再收 5°' },
      'c3-ch9': { done: false, minutes: 28, lastAt: '2026-12-23', note: '三股花茎绞编待练习' }
    },
    /* 章节视频预留：lessonId -> 'assets/videos/<lessonId>.mp4'（无视频时自动降级为本地图文教学） */
    lessonVideos: {},
    /* 课程学习位置与最近学习记录：courseId -> { lessonId, chapterNo, at, stageId } */
    learningPositions: {
      c1: { lessonId: 's2-l3', stageId: 's2', chapterNo: 6, at: '2026-12-21 16:20' },
      c2: { lessonId: 'c2-ch7', stageId: 's4', chapterNo: 7, at: '2026-12-24 16:42' },
      c3: { lessonId: 'c3-ch9', stageId: 's6', chapterNo: 9, at: '2026-12-23 19:10' }
    },
    /* 学习时长记录：date -> 分钟，另存当前会话累计 */
    studyTime: { totalMinutes: 246, byDate: { '2026-12-18': 45, '2026-12-19': 55, '2026-12-20': 42, '2026-12-21': 48, '2026-12-22': 36, '2026-12-23': 20 } },
    lastLessonId: 's3-l3',
    currentStage: 's4',
    plans: [
      { id: 'pl1', title: '荷花花瓣起编 15 分钟', course: '《花瓣起编：三回折技法》', stage: 's4', date: '2026-12-24', minutes: 15, done: true, note: '顺脉理叶与三回折' },
      { id: 'pl2', title: '双层花瓣定型练习', course: '《荷瓣层叠与造型定姿》', stage: 's4', date: '2026-12-25', minutes: 45, done: false, note: '注意外层 8 瓣错位排布' },
      { id: 'pl3', title: '荷叶脉络平编收边', course: '《荷叶编织与脉络处理》', stage: 's6', date: '2026-12-27', minutes: 40, done: false, note: '完成半张荷叶试编' },
      { id: 'pl4', title: '整花组装与花茎绞编', course: '《荷瓣层叠与造型定姿》', stage: 's6', date: '2026-12-29', minutes: 60, done: false, note: '搭配莲蓬与三股花茎' }
    ],
    /* 练习记录：practiceId -> { title, note, minutes, time, status, feedback, feedbackKind, images, problems, history } */
    submissions: {
      p1: { title: '清莲初绽 · 起芯莲蓬', note: '莲蓬口沿收得平整，莲子分布匀称。', minutes: 45, time: '2026-12-22 11:12', status: '示例点评', feedbackKind: '示例点评', feedback: PRACTICES[0].feedback },
      p2: { title: '三回折单层荷瓣', note: '完成 6 片单层花瓣，压痕清晰，花瓣匀称度待提升。', minutes: 50, time: '2026-12-23 15:20', status: '示例点评', feedbackKind: '示例点评', feedback: PRACTICES[1].feedback }
    },
    /* 章节选择题自动判分记录：practiceId -> [{ answers, score, correct, total, time }] */
    chapterQuiz: {},
    /* 传承人反馈日志 */
    feedback: [
      { id: 'f1', practiceId: 'p2', stage: 's4', teacher: '韦兰芳', score: '88 分', level: '良', date: '2026-12-23', comment: PRACTICES[1].feedback.comment, read: false },
      { id: 'f2', practiceId: 'p1', stage: 's5', teacher: '黄素兰', score: '92 分', level: '优', date: '2026-12-22', comment: PRACTICES[0].feedback.comment, read: true }
    ],
    posts: [
      { id: 's1', author: '韦小荷', tag: '作品交流', title: '第一朵重瓣荷花终于成型了', body: '内外双层 16 瓣，最费工的是卷边收口，压一挑一编纹总算没乱。请导师指点一下花瓣起翘角度。', likes: 42, comments: 8, time: '2 小时前' },
      { id: 's2', author: '林素贞导师', tag: '技艺问答', title: '棕叶太干容易断纹怎么办？', body: '叶面过干可喷少量清水静置 3 分钟，切忌逆脉拉扯；顺脉由基部向叶尖轻捋即可恢复柔韧。', likes: 68, comments: 12, time: '昨天' },
      { id: 's3', author: '陈禾', tag: '学习心得', title: '荷韵茶盘平编收边的三点体会', body: '收边时棕丝湿度要均匀，边缘每绕两圈回穿一次，成品才不会松垮变形。', likes: 31, comments: 5, time: '3 天前' }
    ],
    messages: MESSAGES.map(m => ({
      ...m,
      kind: m.type === '学习提醒' ? 'reminder' : (m.type === '练习反馈' ? 'feedback' : 'system'),
      summary: m.body,
      from: m.kind === 'reminder' ? '学习计划助手'
        : (m.kind === 'feedback' ? '讲师 · 韦兰芳' : '研习馆教务'),
      linkLabel: m.type === '学习提醒' ? '打开今日学习计划'
        : (m.type === '练习反馈' ? '查看关联练习' : '前往关联页面'),
      targetName: m.title.replace(/^[^《]*《([^》]+)》.*$/, '《$1》') || m.title,
      targetParam: m.id === 1 ? 'p2' : (m.id === 4 ? 'p1' : '')
    })),
    /* 学习行为流水：用于个人中心学习记录与消息提醒联动 */
    activities: [
      { id: 'a1', kind: 'lesson', title: '完成《花瓣叠层与斜纹折法》学习', detail: '《花瓣起编：三回折技法》· 36 分钟', minutes: 36, time: '2026-12-24 16:42', href: '#/courseStudy/c2', date: '2026-12-24' },
      { id: 'a2', kind: 'practice', title: '提交「三回折单层荷瓣」练习', detail: '50 分钟 · 示例点评 88 分', minutes: 50, time: '2026-12-23 15:20', href: '#/practiceDetail/p2', date: '2026-12-23' },
      { id: 'a3', kind: 'lesson', title: '完成《三回折起瓣与压痕》学习', detail: '《花瓣起编：三回折技法》· 40 分钟', minutes: 40, time: '2026-12-23 11:05', href: '#/courseStudy/c2', date: '2026-12-23' },
      { id: 'a4', kind: 'practice', title: '提交「清莲初绽 · 起芯莲蓬」练习', detail: '45 分钟 · 示例点评 92 分', minutes: 45, time: '2026-12-22 11:12', href: '#/practiceDetail/p1', date: '2026-12-22' },
      { id: 'a5', kind: 'plan', title: '完成学习计划「荷花花瓣起编 15 分钟」', detail: '15 分钟 · 今日目标已达成', minutes: 15, time: '2026-12-24 09:35', href: '#/plan', date: '2026-12-24' }
    ]
  };
}

function mergeState(saved) {
  const base = buildDefault();
  if (!saved || typeof saved !== 'object') return base;
  const merged = { ...base, ...saved };
  merged.profile = { ...base.profile, ...(saved.profile || {}) };
  merged.studyTime = { ...base.studyTime, ...(saved.studyTime || {}) };
  merged.studyTime.byDate = { ...base.studyTime.byDate, ...((saved.studyTime && saved.studyTime.byDate) || {}) };
  ['progress', 'completedLessons', 'lessonStates', 'submissions', 'learningPositions', 'lessonVideos', 'chapterQuiz'].forEach(k => {
    merged[k] = { ...base[k], ...(saved[k] || {}) };
  });
  Object.keys(merged.submissions).forEach(k => {
    merged.submissions[k] = { ...(base.submissions[k] || {}), ...(merged.submissions[k] || {}) };
  });
    ['enrollments', 'favorites', 'plans', 'posts', 'feedback', 'students', 'messages', 'activities'].forEach(k => {
    if (!Array.isArray(saved[k])) merged[k] = base[k];
  });
  merged.messages = base.messages.map((bm, i) => ({ ...bm, ...(merged.messages[i] || {}) }));
  merged.materialChecks = { ...(saved.materialChecks || {}) };
  merged.version = SCHEMA_VERSION;
  return merged;
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return mergeState(raw ? JSON.parse(raw) : null);
  } catch {
    return buildDefault();
  }
}

let state = load();

/* ===== 统一数据读取 ===== */
export function getState() { return state; }
export const getProfile = () => state.profile;
export const getStudents = (role) => role ? state.students.filter(s => s.role === role) : state.students;
export const getStudent = (id) => state.students.find(s => s.id === id) || state.students[0];
export const getStages = () => STAGES;
export const getStage = (id) => STAGES.find(s => s.id === id) || STAGES[0];
export const getLessons = (stageId) => stageId ? ALL_LESSONS.filter(l => l.stage === stageId) : ALL_LESSONS;
export const getLesson = (id) => LESSON_MAP[id] || null;
export const getChapters = (courseId) => CHAPTERS[courseId] || [];
export const getChapter = (id) => (CHAPTERS && ALL_CHAPTERS.find(l => l.id === id)) || null;
export const getLessonState = (id) => state.lessonStates[id] || { done: false, minutes: 0, lastAt: '', note: '' };
export const getVideoSrc = (lessonId) => state.lessonVideos[lessonId] || '';
export const getLearningPosition = (courseId) => state.learningPositions[courseId] || null;
export function getContinueCourse() {
  const list = COURSES.filter(c => (state.progress[c.id] || 0) > 0 && (state.progress[c.id] || 0) < 100);
  if (!list.length) return COURSES.find(c => (state.progress[c.id] || 0) === 100) || COURSES[0];
  return list.sort((a, b) => String(state.learningPositions[b.id]?.at || '').localeCompare(String(state.learningPositions[a.id]?.at || '')))[0];
}
export function getContinueHref(course = getContinueCourse()) {
  const pos = state.learningPositions[course.id];
  const lesson = pos?.lessonId ? getLesson(pos.lessonId) : null;
  if (lesson && lesson.id && (lesson.stage || CHAPTERS[course.id]?.some(c => c.id === lesson.id))) {
    return `#/courseStudy/${course.id}?lesson=${lesson.id}`;
  }
  return `#/courseStudy/${course.id}`;
}
export function getContinueChapter(course = getContinueCourse()) {
  const pos = state.learningPositions[course.id];
  return (pos && getLesson(pos.lessonId)) || getChapters(course.id).find(ch => !getLessonState(ch.id).done) || getChapters(course.id)[0];
}
export const getPractices = (status) => status ? PRACTICES.filter(p => status === '已点评' ? p.status === '已点评' || state.submissions[p.id]?.status === '示例点评' : p.status === status) : PRACTICES;
export const getPractice = (id) => PRACTICE_MAP[id] || PRACTICES[2];
export const getSubmission = (id) => state.submissions[id] || null;
export const getChapterQuiz = (id) => state.chapterQuiz[id] || [];
export const getPlans = () => state.plans;
export const getFeedback = () => state.feedback;
export const getFeedbackRules = () => FEEDBACK_RULES;
export const getCourses = () => COURSES;
export const courseById = (id) => COURSES.find(c => c.id === id) || COURSES[0];
export const unreadCount = () => state.messages.filter(m => m.unread).length;
export const unreadFeedbackCount = () => state.feedback.filter(f => !f.read).length;

export function getProgress() {
  const done = ALL_LESSONS.filter(l => getLessonState(l.id).done).length;
  const stageDone = STAGES.filter(st => getLessons(st.id).every(l => getLessonState(l.id).done)).length;
  const reviewed = PRACTICES.filter(p => state.submissions[p.id]?.feedbackKind === '示例点评' || p.status === '已点评').length;
  const totalMinutes = state.studyTime.totalMinutes;
  return {
    doneLessons: done, totalLessons: ALL_LESSONS.length,
    lessonPercent: Math.round(done / ALL_LESSONS.length * 100),
    doneStages: stageDone, totalStages: STAGES.length,
    reviewedPractices: reviewed, totalPractices: PRACTICES.length,
    totalMinutes, todayMinutes: state.studyTime.byDate[todayStr()] || 0,
    works: state.profile.works, streak: computeStreak(),
    coursesCount: state.enrollments.filter(id => (state.progress[id] || 0) > 0).length
  };
}

/* 由本地学习记录（课程进度 / 计划 / 练习作品）动态计算学习课程数 */
export function getCourseStat() {
  const inProgress = COURSES.filter(c => (state.progress[c.id] || 0) > 0).length;
  const enrolled = state.enrollments.filter(id => COURSES.some(c => c.id === id)).length;
  return Math.max(inProgress, enrolled, 1);
}

/* 由章节完成记录、课程进度与练习作品动态计算已学章节数 */
export function getStudiedChapters() {
  const lessonDone = Object.values(state.lessonStates).filter(l => l && (l.done || l.minutes > 0)).length;
  const courseDone = Object.values(state.completedLessons).reduce((a, b) => a + (Number(b) || 0), 0);
  return Math.max(lessonDone, courseDone);
}

/* 由学习时长按日记录与已完成计划动态计算连续学习天数 */
export function computeStreak() {
  const active = new Set(Object.keys(state.studyTime.byDate || {}).filter(d => (state.studyTime.byDate[d] || 0) > 0));
  (state.plans || []).filter(p => p.done && p.date).forEach(p => active.add(p.date));
  Object.values(state.lessonStates || {}).forEach(l => { if (l && l.lastAt && (l.done || l.minutes > 0)) active.add(l.lastAt); });
  Object.values(state.submissions || {}).forEach(s => { if (s && s.time) active.add(String(s.time).slice(0, 10)); });
  let cursor = new Date();
  const key = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  if (!active.has(key(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (active.has(key(cursor)) && streak < 3660) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function getWelcomeGreeting(date = new Date()) {
  const h = date.getHours();
  if (h < 6) return { label: '夜深了', greet: '夜静编荷', note: '夜色温柔，慢捻一缕棕丝，让心先静下来。' };
  if (h < 11) return { label: '早上好', greet: '早安，织荷人', note: '晨光正好，顺脉理叶，今日宜起新瓣。' };
  if (h < 14) return { label: '中午好', greet: '午间小憩', note: '歇一歇手，回看一节图文，再续荷风。' };
  if (h < 18) return { label: '下午好', greet: '午后习艺', note: '一叶一编，指尖的耐心正慢慢开成花。' };
  return { label: '晚上好', greet: '灯下编荷', note: '点一盏灯，把今天的一折一编收进作品里。' };
}

export function getStageProgress(stageId) {
  const lessons = getLessons(stageId);
  const done = lessons.filter(l => getLessonState(l.id).done).length;
  const minutes = lessons.reduce((sum, l) => sum + (getLessonState(l.id).minutes || 0), 0);
  return { done, total: lessons.length, minutes, percent: lessons.length ? Math.round(done / lessons.length * 100) : 0 };
}

/* ===== 持久化与重置 ===== */
export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* 忽略隐私模式限制 */ }
}
export function reset() {
  state = buildDefault();
  save();
  return state;
}

/* ===== 状态更新 ===== */
export function touchLearningPosition(courseId, lessonId, minutes = 0) {
  const ch = getLesson(lessonId);
  const list = getChapters(courseId);
  const chapterNo = list.findIndex(c => c.id === lessonId) + 1;
  const pos = {
    lessonId,
    stageId: ch?.stageId || '',
    chapterNo: chapterNo || state.learningPositions[courseId]?.chapterNo || 1,
    at: nowStr()
  };
  state.learningPositions[courseId] = pos;
  state.lastLessonId = lessonId;
  if (ch?.stageId) state.currentStage = ch.stageId;
  const prev = state.lessonStates[lessonId] || { done: false, minutes: 0, lastAt: '', note: '' };
  state.lessonStates[lessonId] = {
    ...prev,
    minutes: prev.minutes + Math.max(0, Number(minutes) || 0),
    lastAt: todayStr()
  };
  if (Math.max(0, Number(minutes) || 0) > 0) {
    const ls = getLesson(lessonId);
    addActivity({ kind: 'lesson', title: `学习《${ls?.title || lessonId}》`, detail: `${ls?.stageTitle || '分步教学'} · ${minutes} 分钟`, minutes, href: `#/courseStudy/${ls?.stage || state.currentStage}?lesson=${lessonId}` });
  }
  save();
}

export function setChapterDone(courseId, lessonId, done = true, minutes = 0) {
  const ch = getLesson(lessonId);
  if (!ch) return null;
  const m = Math.max(0, Number(minutes) || ch.minutes || 15);
  const prev = state.lessonStates[lessonId] || { done: false, minutes: 0, lastAt: '', note: '' };
  state.lessonStates[lessonId] = {
    ...prev, done: !!done, minutes: prev.minutes + m, lastAt: todayStr(), note: prev.note
  };
  addStudyMinutes(m);
  addActivity({ kind: 'lesson', title: `完成《${ch.title}》学习`, detail: `《${courseById(courseId).title}》· ${m} 分钟`, minutes: m, href: `#/courseStudy/${courseId}?lesson=${lessonId}` });
  const list = getChapters(courseId);
  const doneCount = list.filter(c => getLessonState(c.id).done).length;
  const percent = list.length ? Math.round(doneCount / list.length * 100) : 0;
  state.progress[courseId] = percent;
  state.completedLessons[courseId] = doneCount;
  enrollCourse(courseId);
  touchLearningPosition(courseId, lessonId, 0);
  if (ch.stageId) {
    const sp = getStageProgress(ch.stageId);
    state.progress[ch.stageId] = sp.percent;
    state.completedLessons[ch.stageId] = sp.done;
  }
  save();
  return state.lessonStates[lessonId];
}

export function setLessonDone(lessonId, done = true, minutes = 0) {
  const lesson = getLesson(lessonId);
  if (!lesson) return null;
  const prev = getLessonState(lessonId);
  state.lessonStates[lessonId] = {
    done: !!done,
    minutes: prev.minutes + Math.max(0, Number(minutes) || 0),
    lastAt: todayStr(),
    note: prev.note
  };
  state.lastLessonId = lessonId;
  state.currentStage = lesson.stage;
  addStudyMinutes(minutes);
  addActivity({ kind: 'lesson', title: `完成《${lesson.title}》学习`, detail: `${lesson.stageTitle} · ${minutes || lesson.minutes} 分钟`, minutes: minutes || lesson.minutes, href: `#/courseStudy/${lesson.stage}?lesson=${lessonId}` });
  const sp = getStageProgress(lesson.stage);
  state.progress[lesson.stage] = sp.percent;
  state.completedLessons[lesson.stage] = sp.done;
  /* 同步课程总进度：以七大阶段完成率映射至现行课程卡 */
  const courseMap = { s1: 'c1', s2: 'c1', s3: 'c2', s4: 'c2', s5: 'c5', s6: 'c4', s7: 'c6' };
  const cid = courseMap[lesson.stage];
  if (cid) {
    const related = getLessons(lesson.stage);
    const courseLessons = COURSES.find(c => c.id === cid)?.lessons || 8;
    state.completedLessons[cid] = Math.min(courseLessons, Math.max(state.completedLessons[cid] || 0, Math.round(sp.done / related.length * courseLessons)));
    state.progress[cid] = Math.min(100, Math.round((state.completedLessons[cid] || 0) / courseLessons * 100));
    enrollCourse(cid);
  }
  save();
  return state.lessonStates[lessonId];
}

export function toggleFavorite(courseId) {
  if (state.favorites.includes(courseId)) {
    state.favorites = state.favorites.filter(x => x !== courseId);
    save(); return false;
  }
  state.favorites.push(courseId);
  save(); return true;
}

export function enrollCourse(courseId, progress = 0) {
  if (!state.enrollments.includes(courseId)) { state.enrollments.push(courseId); save(); }
  if (progress > 0 && !(state.progress[courseId] > 0)) {
    state.progress[courseId] = Math.min(100, progress);
    state.completedLessons[courseId] = Math.max(1, Math.round((COURSES.find(c => c.id === courseId)?.lessons || 8) * progress / 100));
    save();
  }
}

export function unenrollCourse(courseId) {
  state.enrollments = state.enrollments.filter(x => x !== courseId);
  state.progress[courseId] = 0;
  state.completedLessons[courseId] = 0;
  delete state.learningPositions[courseId];
  save();
}

export function addStudyMinutes(minutes, date = todayStr()) {
  const m = Math.max(0, Number(minutes) || 0);
  if (!m) return state.studyTime.totalMinutes;
  state.studyTime.totalMinutes += m;
  state.studyTime.byDate[date] = (state.studyTime.byDate[date] || 0) + m;
  state.profile.practiceMinutes = state.studyTime.totalMinutes;
  save();
  return state.studyTime.totalMinutes;
}

export function markLessonNote(lessonId, note) {
  const prev = getLessonState(lessonId);
  state.lessonStates[lessonId] = { ...prev, note: String(note || '').slice(0, 200), lastAt: todayStr() };
  save();
}

export function completeCourseLesson(courseId) {
  const c = courseById(courseId);
  const prev = state.completedLessons[c.id] || 0;
  state.completedLessons[c.id] = Math.min(c.lessons, prev + 1);
  state.progress[c.id] = Math.min(100, Math.round(state.completedLessons[c.id] / c.lessons * 100));
  enrollCourse(c.id);
  addStudyMinutes(Math.round(c.hours * 60 / c.lessons));
  save();
  return state.progress[c.id];
}

export function togglePlan(planId, done) {
  const p = state.plans.find(x => x.id === planId);
  if (!p) return null;
  const wasDone = p.done;
  p.done = typeof done === 'boolean' ? done : !p.done;
  if (p.done && !wasDone) {
    addStudyMinutes(p.minutes);
    addActivity({ kind: 'plan', title: `完成学习计划「${p.title}」`, detail: `${p.minutes} 分钟 · ${p.date}`, minutes: p.minutes, href: '#/plan' });
  }
  save();
  return p;
}

export function addPlan(data) {
  const p = {
    id: 'pl' + Date.now(),
    title: String(data.title || '').trim(),
    course: String(data.course || ''),
    stage: String(data.stage || ''),
    date: String(data.date || todayStr()),
    minutes: Math.max(5, Number(data.minutes) || 30),
    done: false,
    note: String(data.note || '')
  };
  if (!p.title) return null;
  state.plans.push(p);
  save();
  return p;
}

export function updatePlan(planId, data) {
  const p = state.plans.find(x => x.id === planId);
  if (!p) return null;
  const title = String(data.title ?? p.title).trim();
  if (!title) return null;
  p.title = title;
  if (data.course !== undefined) p.course = String(data.course);
  if (data.stage !== undefined) p.stage = String(data.stage);
  if (data.date !== undefined) p.date = String(data.date || todayStr());
  if (data.minutes !== undefined) p.minutes = Math.max(5, Number(data.minutes) || p.minutes);
  if (data.note !== undefined) p.note = String(data.note || '');
  save();
  return p;
}

export function deletePlan(planId) {
  state.plans = state.plans.filter(x => x.id !== planId);
  save();
}

export function saveSubmission(practiceId, data) {
  const p = getPractice(practiceId);
  const minutes = Math.max(0, Number(data.minutes) || p.minutes || 0);
  const prev = state.submissions[practiceId] || null;
  const now = nowStr().replace(/\//g, '-');
  const isSample = data.isSample === true;
  const record = {
    practiceId,
    title: String(data.title || '').trim() || p.title,
    note: String(data.note || '').trim(),
    problems: String(data.problems || '').trim(),
    images: Array.isArray(data.images) ? data.images.slice(0, 4) : (prev?.images || []),
    minutes,
    time: now,
    status: isSample ? '示例点评' : '本地已保存',
    feedbackKind: isSample ? '示例点评' : '本地保存',
    feedback: isSample ? (p.feedback || null) : null,
    history: Array.isArray(prev?.history) ? [...prev.history] : []
  };
  if (prev && (prev.title || prev.note || prev.images?.length || prev.time)) {
    record.history.unshift({
      id: prev.recordId || 'h-' + (prev.time || Date.now()),
      title: prev.title, note: prev.note || '', problems: prev.problems || '',
      images: prev.images || [], minutes: prev.minutes || 0, time: prev.time,
      status: prev.status || '本地已保存', feedbackKind: prev.feedbackKind || '本地保存',
      feedback: prev.feedback || null
    });
    record.history = record.history.slice(0, 12);
  }
  record.recordId = 'h-' + now + '-' + Math.random().toString(36).slice(2, 6);
  state.submissions[practiceId] = record;
  if (p.stage) {
    state.currentStage = p.stage;
    state.progress[p.stage] = getStageProgress(p.stage).percent;
  }
  addStudyMinutes(minutes);
  addActivity({ kind: 'practice', title: `提交「${record.title}」练习`, detail: `${minutes} 分钟 · ${record.status}`, minutes, href: `#/practiceDetail/${practiceId}` });
  if (state.profile.works < Object.keys(state.submissions).length) {
    state.profile.works = Object.keys(state.submissions).length;
  }
  save();
  return record;
}

export function saveChapterQuiz(practiceId, answers, score, correct, total) {
  const rec = {
    practiceId,
    answers: { ...answers },
    score: Number(score) || 0,
    correct: Number(correct) || 0,
    total: Number(total) || 0,
    time: nowStr().replace(/\//g, '-')
  };
  const list = state.chapterQuiz[practiceId] || [];
  list.unshift(rec);
  state.chapterQuiz[practiceId] = list.slice(0, 10);
  const prev = state.submissions[practiceId] || {};
  state.submissions[practiceId] = {
    ...prev,
    practiceId,
    title: prev.title || getPractice(practiceId).title,
    note: prev.note || '',
    minutes: prev.minutes || 0,
    time: prev.time || rec.time,
    status: prev.feedbackKind === '示例点评' ? '示例点评' : '自动评分已记录',
    feedbackKind: prev.feedbackKind === '示例点评' ? '示例点评' : '自动评分',
    feedback: prev.feedback || null,
    images: prev.images || [],
    history: prev.history || [],
    lastQuiz: rec
  };
  save();
  return rec;
}

export function getFeedbackItems() {
  const items = [];
  PRACTICES.forEach(p => {
    const sub = state.submissions[p.id];
    const quiz = (state.chapterQuiz[p.id] || [])[0];
    if (quiz) {
      items.push({
        id: 'q-' + p.id, practiceId: p.id, title: p.title,
        time: quiz.time, summary: `选择题自动判分 ${quiz.score} 分（答对 ${quiz.correct}/${quiz.total} 题）· 含答案解析`,
        status: '自动评分', kind: 'auto', detailHref: `#/practiceDetail/${p.id}`,
        images: sub?.images || [], thumb: sub?.images?.[0]?.dataUrl || ''
      });
    }
    if (p.feedback) {
      items.push({
        id: 'sample-' + p.id, practiceId: p.id, title: p.title + ' · 示例作品',
        time: p.feedback.date, summary: `示例点评（非本人教师批阅）：${p.feedback.comment}`,
        status: '示例点评', kind: 'sample', detailHref: `#/practiceDetail/${p.id}`,
        images: [], thumb: ''
      });
    }
    if (sub && sub.time) {
      const isSample = sub.feedbackKind === '示例点评';
      items.push({
        id: 's-' + p.id, practiceId: p.id, title: sub.title || p.title,
        time: sub.time, summary: isSample
          ? `示例点评（非本人教师批阅）：${sub.note || p.feedback?.comment || ''}`
          : `本地保存 · ${sub.note ? sub.note.slice(0, 42) : '作品缩略图与练习说明已存档，无教师批阅'}`,
        status: isSample ? '示例点评' : (sub.feedbackKind === '自动评分' ? '自动评分' : '本地已保存'),
        kind: isSample ? 'sample' : (sub.feedbackKind === '自动评分' ? 'auto' : 'local'),
        detailHref: `#/practiceDetail/${p.id}`,
        images: sub.images || [], thumb: sub.images?.[0]?.dataUrl || ''
      });
    }
  });
  return items.sort((a, b) => String(b.time).localeCompare(String(a.time)));
}

export function addFeedback(data) {
  const fb = {
    id: 'f' + Date.now(),
    practiceId: data.practiceId || '',
    stage: data.stage || state.currentStage,
    teacher: data.teacher || '韦兰芳',
    score: data.score || '待评',
    level: data.level || '良',
    date: todayStr(),
    comment: String(data.comment || '').trim(),
    read: false
  };
  state.feedback.unshift(fb);
  save();
  return fb;
}

export function readFeedback(id) {
  const fb = state.feedback.find(f => f.id === id);
  if (fb && !fb.read) { fb.read = true; save(); }
  return fb;
}

export const getActivities = () => state.activities || [];
export function addActivity(data) {
  const item = {
    id: 'a' + Date.now() + Math.random().toString(36).slice(2, 5),
    kind: data.kind || 'lesson',
    title: String(data.title || '').trim(),
    detail: String(data.detail || ''),
    minutes: Math.max(0, Number(data.minutes) || 0),
    time: nowStr().replace(/\//g, '-'),
    date: todayStr(),
    href: data.href || '#/achievements'
  };
  if (!item.title) return null;
  state.activities = [item, ...(state.activities || [])].slice(0, 60);
  save();
  return item;
}

export function pushReminder(title, body, target = 'plan', targetParam = '') {
  state.messages.unshift({
    id: Date.now(),
    type: '学习提醒',
    kind: 'reminder',
    unread: true,
    title: String(title || '今日习艺提醒'),
    time: nowStr().replace(/\//g, '-'),
    body: String(body || ''),
    summary: String(body || ''),
    from: '学习计划助手',
    linkLabel: '查看关联内容 →',
    target,
    targetName: title,
    targetParam
  });
  save();
  return state.messages[0];
}

export function getDailyMinutes(days = 7) {
  const out = [];
  const base = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(base.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    out.push({ date: key, label: `${d.getMonth() + 1}/${d.getDate()}`, minutes: state.studyTime.byDate[key] || 0 });
  }
  return out;
}

export function getCourseProgressList() {
  return COURSES
    .filter(c => (state.enrollments.includes(c.id) || (state.progress[c.id] || 0) > 0))
    .map(c => ({
      id: c.id, title: c.title, level: c.level, teacher: c.teacher, lessons: c.lessons,
      progress: state.progress[c.id] || 0,
      doneLessons: state.completedLessons[c.id] || 0,
      position: state.learningPositions[c.id] || null
    }))
    .sort((a, b) => b.progress - a.progress);
}

export function updateProfile(data) {
  const p = state.profile;
  p.name = String(data.name || '').trim() || p.name;
  p.region = String(data.region || '').trim();
  p.dailyGoal = Math.max(5, Math.min(180, Number(data.dailyGoal) || p.dailyGoal));
  p.signature = String(data.signature || '').slice(0, 80);
  if (data.avatarPreset !== undefined) p.avatarPreset = String(data.avatarPreset || 'lotus');
  if (data.avatarData !== undefined) p.avatarData = String(data.avatarData || '');
  if (data.avatar !== undefined) p.avatar = String(data.avatar || '').slice(0, 2) || p.avatar;
  const me = state.students.find(s => s.id === p.id);
  if (me) Object.assign(me, {
    name: p.name, region: p.region, dailyGoal: p.dailyGoal, signature: p.signature,
    avatar: p.avatar, avatarData: p.avatarData, avatarPreset: p.avatarPreset
  });
  save();
  return p;
}

export function avatarStyle(profile = state.profile) {
  if (profile?.avatarData) return `background-image:url('${profile.avatarData}');background-size:cover;background-position:center;color:transparent`;
  const preset = AVATAR_PRESETS.find(a => a.id === profile?.avatarPreset) || AVATAR_PRESETS[0];
  return `background:${preset.bg};color:${preset.fg}`;
}

export function avatarChar(profile = state.profile) {
  const preset = AVATAR_PRESETS.find(a => a.id === profile?.avatarPreset);
  return preset ? preset.label : (profile?.avatar || '荷');
}

export function likePost(id) {
  const p = state.posts.find(x => x.id === id);
  if (p) { p.likes += 1; save(); }
  return p;
}

export function addPost(data) {
  const p = {
    id: 's' + Date.now(), author: state.profile.name, tag: String(data.tag || '作品交流'),
    title: String(data.title || '').trim(), body: String(data.body || ''), likes: 0, comments: 0, time: '刚刚'
  };
  if (!p.title) return null;
  state.posts.unshift(p);
  save();
  return p;
}

export function setMessageUnread(id, unread) {
  const m = state.messages.find(x => x.id === Number(id));
  if (m) { m.unread = !!unread; save(); }
  return m;
}

export function readAllMessages() {
  state.messages.forEach(m => { m.unread = false; });
  save();
}

export function clearReadMessages() {
  state.messages = state.messages.filter(m => m.unread);
  save();
}
