(function(){"use strict";
var __mods = {};
function __define(name, factory, deps){ var mod = {}; __mods[name]=mod; var exp = factory.apply(null, deps.map(d=>typeof d==="function"?d():undefined)); Object.assign(mod, exp); return function(){return mod;}; }
function __get(name, key){ return function(){ var m=__mods[name]; return key?m[key]:m; }; }
var __HM_data__content = __define("__HM_data__content", function(){"use strict";
const ASSETS = {
  logo: 'assets/icons/brand-logo-transparent.png',
  logoJpg: 'assets/images/optimized/brand-logo.jpg',
  logoSm: 'assets/images/optimized/brand-logo-sm.jpg',
  lotusMark: 'assets/icons/lotus-mark-transparent.png',
  lotusMarkSm: 'assets/icons/lotus-mark-sm.png',
  wordmarkCn: 'assets/images/optimized/brand-wordmark-cn.jpg',
  wordmarkEn: 'assets/images/optimized/brand-wordmark-en.jpg',
  vertical: 'assets/images/optimized/vertical-decor.jpg',
  verticalSm: 'assets/images/optimized/vertical-decor-sm.jpg',
  banner: 'assets/images/optimized/banner-wide.jpg',
  bannerSm: 'assets/images/optimized/banner-wide-sm.jpg',
  course: 'assets/images/optimized/course-showcase.jpg',
  courseWide: 'assets/images/optimized/course-showcase-wide.jpg',
  courseSquare: 'assets/images/optimized/course-showcase-square.jpg',
  courseFull: 'assets/images/optimized/course-showcase-full.jpg',
  originals: {
    logo: 'assets/images/original/brand-logo-hd.jpg',
    vertical: 'assets/images/original/vertical-decor-hd.png',
    banner: 'assets/images/original/banner-hd.png',
    course: 'assets/images/original/course-showcase-hd.jpg'
  }
};
const BRAND = {
  cn: '荷韵生花',
  en: 'HE YUN SHENG HUA',
  sub: '贵港棕编荷花非遗学堂',
  slogan: '一叶一编，荷风自来',
  theme: '循着手艺，学会匠心',
  heritage: '贵港棕编荷花',
  workshop: '非遗工坊',
  aesthetic: '东方美学，永不凋零',
  teacher: '韦兰芳 · 贵港棕编市级传承人'
};
const NAV = [
  { id: 'home', label: '学习首页', icon: 'home' },
  { id: 'courses', label: '学习课程', icon: 'book' },
  { id: 'courseDetail', label: '课程详情', icon: 'file', hidden: true },
  { id: 'courseStudy', label: '课程学习', icon: 'layers' },
  { id: 'practice', label: '练习学习', icon: 'brush' },
  { id: 'practiceDetail', label: '练习详情与作品提交', icon: 'edit', hidden: true },
  { id: 'myCourses', label: '我的课程', icon: 'shelf' },
  { id: 'plan', label: '学习计划', icon: 'calendar' },
  { id: 'community', label: '学习社区', icon: 'users' },
  { id: 'achievements', label: '学习成果', icon: 'award' },
  { id: 'messages', label: '消息中心', icon: 'bell', badge: 'unread' },
  { id: 'profile', label: '个人中心', icon: 'user' }
];
const COURSES = [
  { id: 'c1', title: '棕编荷花入门：选棕与劈篾', level: '初阶', category: '材料与工序', lessons: 8, hours: 4.5, teacher: '韦兰芳', desc: '认识贵港野生嫩棕叶，掌握煮叶、晾晒、剖丝与顺脉理叶的基础工序。', tag: '入门必修', progress: 100 },
  { id: 'c2', title: '花瓣起编：三回折技法', level: '初阶', category: '编织技法', lessons: 10, hours: 6, teacher: '韦兰芳', desc: '以主叶脉为中轴练习 45° 斜折、三回折起瓣与压一挑一编纹。', tag: '热门课程', progress: 68 },
  { id: 'c3', title: '荷瓣层叠与造型定姿', level: '进阶', category: '整花造型', lessons: 12, hours: 8, teacher: '林素贞', desc: '内外双层 16 瓣错位排布，配合莲蓬、荷叶与三股绞编花茎完成整花。', tag: '进阶实操', progress: 42 },
  { id: 'c4', title: '荷叶编织与脉络处理', level: '进阶', category: '整花造型', lessons: 9, hours: 5.5, teacher: '林素贞', desc: '学习平编收边、叶脉纹理精细处理与荷叶自然弧度定形。', tag: '技法精进', progress: 0 },
  { id: 'c5', title: '莲蓬与花蕊细编', level: '进阶', category: '细节专项', lessons: 7, hours: 4, teacher: '黄素兰', desc: '起芯编莲蓬、花蕊收拢与细节锁扣，让荷花形神兼备。', tag: '细节专项', progress: 0 },
  { id: 'c6', title: '蝴蝶点缀与整体组装', level: '高阶', category: '创意组合', lessons: 8, hours: 5, teacher: '黄素兰', desc: '编结棕编蝴蝶、蜻蜓配饰，完成荷韵茶盘与挂件整体装裱。', tag: '创意组合', progress: 0 },
  { id: 'c7', title: '上色固形与作品养护', level: '高阶', category: '养护创作', lessons: 6, hours: 3.5, teacher: '韦兰芳', desc: '天然防腐与固色保鲜，掌握成品防潮、防虫与装框保存方法。', tag: '养护必修', progress: 0 },
  { id: 'c8', title: '荷韵创作工坊：完整作品', level: '高阶', category: '养护创作', lessons: 10, hours: 9, teacher: '林素贞', desc: '从选料到成花独立完成一件非遗大师级立体棕编荷花作品。', tag: '结业创作', progress: 0 }
];
const COURSE_COVERS = Object.fromEntries(
  COURSES.map((c, i) => [c.id, `assets/images/covers/c${i + 1}.jpg`])
);
const PRACTICES = [
  { id: 'p1', title: '练习一 · 起芯编莲蓬', course: '《莲蓬与花蕊细编》', stage: 's5', status: '已点评', minutes: 45, due: '已完成', score: '优', note: '编纹紧密，莲蓬口沿平整。', requirements: ['用细棕丝绕芯起编莲蓬底盘，直径约 3 厘米', '莲子颗粒排列匀称，口沿回穿锁扣平整', '花蕊收拢居中，与花托衔接牢固'], feedback: { teacher: '黄素兰', score: '92 分', level: '优', date: '2026-12-22', comment: '莲蓬口沿收得干净，编纹匀密，可作为后续整花组装的核心件。下阶段注意花蕊与花瓣的高度配合。' } },
  { id: 'p2', title: '练习二 · 单层花瓣穿编', course: '《花瓣起编：三回折技法》', stage: 's4', status: '已点评', minutes: 50, due: '已完成', score: '良', note: '花瓣匀称度可再提升。', requirements: ['顺脉理叶后完成 45° 斜折与三回折起瓣', '连续编出 6 片单层花瓣，压一挑一编纹不断', '瓣尖起翘角度一致，叶背朝外'], feedback: { teacher: '韦兰芳', score: '88 分', level: '良', date: '2026-12-23', comment: '三回折起瓣压痕清晰，叶背朝外方向准确。建议下一练习中将外层花瓣起翘角度再略收 5°，整花更显挺括。' } },
  { id: 'p3', title: '练习三 · 双层卷瓣成形', course: '《荷瓣层叠与造型定姿》', stage: 's4', status: '待完成', minutes: 90, due: '2026-12-31', score: '', note: '需提交内外双层 16 瓣作品与心得。', requirements: ['内层 6 瓣起翘、外层 10 瓣错位排布，共 16 瓣', '外层卷瓣朝外，压一挑一编纹紧密无漏挑', '棉线绕芯回穿锁扣，花托藏线后定姿'], feedback: null },
  { id: 'p4', title: '练习四 · 荷叶配茎装裱', course: '《荷叶编织与脉络处理》', stage: 's6', status: '待完成', minutes: 60, due: '2027-01-05', score: '', note: '完成叶脉处理与三股绞编花茎。', requirements: ['由中心向外放射编出荷叶脉络，直径约 18 厘米', '叶缘波浪收口，平编收边不松散', '三股绞编花茎与花托自然衔接'], feedback: null },
  { id: 'p5', title: '练习五 · 荷韵茶盘平编收边', course: '《荷叶编织与脉络处理》', stage: 's6', status: '待练习', minutes: 75, due: '2027-01-10', score: '', note: '注意茶盘边缘收口平整。', requirements: ['以宽棕片平编打底，保持棕丝湿度均匀', '边缘每绕两圈回穿一次，锁扣平整', '茶盘整体圆正，可平稳放置'], feedback: null },
  { id: 'p6', title: '练习六 · 蝴蝶点缀与组装', course: '《蝴蝶点缀与整体组装》', stage: 's7', status: '待练习', minutes: 65, due: '2027-01-15', score: '', note: '掌握蝴蝶翅膀对称编法。', requirements: ['左右蝶翼各编三回折，比例对称', '触须收尾减一折，姿态轻盈', '荷花、荷叶、莲蓬与配饰整体装裱协调'], feedback: null },
  { id: 'p7', title: '练习七 · 成品固色与养护', course: '《上色固形与作品养护》', stage: 's7', status: '待练习', minutes: 40, due: '2027-01-20', score: '', note: '薄涂环保固色剂，阴处平放定型。', requirements: ['薄涂环保固色剂，保留棕丝自然光泽', '阴处平放定型 24 小时，避免暴晒脆裂', '记录防潮、防虫与装框保存要点'], feedback: null }
];

/* 贵港棕编荷花七大教学阶段：材料认识 → 棕叶处理 → 基础编织 → 花瓣制作 → 花蕊组合 → 荷叶制作 → 成品装饰 */
const STAGES = [
  { id: 's1', no: '01', title: '材料认识', subtitle: '识棕辨材 · 备料入门', hours: 3.5, teacher: '韦兰芳', badge: '入门必修',
    summary: '认识贵港野生嫩棕叶、棕丝纹理与挑针、剪刀等工具，掌握选叶、浸泡与保润的评判标准。',
    materials: ['一年生嫩棕叶 6 片', '细棕丝 1 把', '挑针、圆头剪刀', '清水喷壶与湿布'],
    lessons: [
      { id: 's1-l1', title: '贵港棕编源流与荷花赏析', minutes: 20, type: '图文', desc: '了解贵港棕编非遗脉络，辨识立体棕编荷花的花瓣、莲蓬、荷叶结构。', steps: ['观察成品的花瓣层次与叶脉走向', '辨认材料与成品部位的对应关系', '记下起瓣与收口的关键术语'], tip: '先看形再动手，明确整花由七道工艺衔接而成。' },
      { id: 's1-l2', title: '棕叶挑选：色泽、柔韧与脉纹', minutes: 28, type: '图文', desc: '辨别嫩棕与老棕，挑选叶面润泽、主脉柔韧、无虫眼裂纹的棕叶。', steps: ['对比嫩叶与老叶的色泽和手感', '沿主脉轻折测试回弹与断纹风险', '按花瓣、荷叶、花茎用途分级备料'], tip: '叶面过干易断纹，选叶以柔韧不发脆为准。' },
      { id: 's1-l3', title: '工具使用与工作台准备', minutes: 25, type: '图文', desc: '掌握挑针、剪刀、喷壶与湿布的用法，建立顺脉操作的安全习惯。', steps: ['挑针挑起棕丝不逆脉硬拽', '剪刀贴根部平剪，避免毛边', '湿布覆盖备用棕叶保持湿度'], tip: '工具随手归位，棕叶始终保持微润。' }
    ] },
  { id: 's2', no: '02', title: '棕叶处理', subtitle: '煮叶晾晒 · 剖丝顺脉', hours: 4.5, teacher: '韦兰芳', badge: '基础工序',
    summary: '完成煮叶、晾晒、剖丝、抽丝与顺脉理叶，让棕叶达到可折可编的柔韧状态。',
    materials: ['选好的嫩棕叶', '煮锅与竹夹', '剖丝竹刀', '清水与阴干架'],
    lessons: [
      { id: 's2-l1', title: '煮叶与晾晒控湿', minutes: 30, type: '图文', desc: '温水煮叶软化纤维，摊凉阴干至表面不粘手、叶身仍带韧性。', steps: ['清水加温后放入棕叶煮 8—10 分钟', '竹夹取出摊平，阴处晾至微润', '喷雾补湿，避免暴晒导致脆裂'], tip: '晾过头可用喷壶回润，切忌反复水煮。' },
      { id: 's2-l2', title: '剖丝、抽丝与匀宽度', minutes: 35, type: '图文', desc: '顺主脉剖分棕片，抽成宽窄一致的棕丝，分别用于花瓣、叶脉与花茎。', steps: ['沿主脉剖成左右两半，去除硬梗', '按用途分出宽片、中丝与细丝', '手指匀力抽拉，保持边缘齐整'], tip: '剖丝顺着脉纹走，逆脉必起毛刺。' },
      { id: 's2-l3', title: '顺脉理叶与保润', minutes: 22, type: '图文', desc: '由基部向叶尖轻捋理平，叶背朝外备用，编结前保持均匀湿度。', steps: ['指腹沿主脉由基部捋向叶尖', '理平卷边，叶背朝外定位', '暂不使用的棕丝以湿布覆存'], tip: '叶面过干可喷少量清水静置 3 分钟，切忌逆脉拉扯。' }
    ] },
  { id: 's3', no: '03', title: '基础编织', subtitle: '压一挑一 · 斜折压痕', hours: 5, teacher: '林素贞', badge: '核心技法',
    summary: '练习压一挑一编纹、顺脉对折、45° 斜折与压痕控制，为起瓣和编叶打牢手感。',
    materials: ['处理好的宽棕片与中丝', '压痕骨片', '定型夹'],
    lessons: [
      { id: 's3-l1', title: '压一挑一基础编纹', minutes: 32, type: '图文', desc: '掌握经纬交错的压一挑一节奏，保证编面平整、无漏挑与松垮。', steps: ['经丝固定，纬丝依次压一挑一穿插', '每编两行回拉收紧一次', '检查交点松紧，及时补压'], tip: '拉线力度均匀，编面才不起波浪。' },
      { id: 's3-l2', title: '顺脉对折与压痕控制', minutes: 26, type: '图文', desc: '以主叶脉为中轴向外翻折，拇指指腹一次压实折痕。', steps: ['对齐主脉确定折线', '由基部向叶尖顺向压痕', '指腹压实后轻放定型'], tip: '折痕一次压实，反复回折容易断纹。' },
      { id: 's3-l3', title: '45° 斜折角与斜纹折法', minutes: 34, type: '图文', desc: '控制斜折角度形成花瓣起势，练习斜纹折角的匀称排布。', steps: ['以叶脉为基准量出 45° 起折点', '斜向翻折并压实根部', '连续折出三片比对角度一致性'], tip: '逆脉折易回弹断纹，折角宜由基部向外展开。' }
    ] },
  { id: 's4', no: '04', title: '花瓣制作', subtitle: '三回折起瓣 · 双层叠瓣', hours: 6, teacher: '韦兰芳', badge: '热门课程',
    summary: '以三回折起瓣、单层穿编到内外双层 16 瓣错位排布，完成荷花花瓣的层叠与定姿。',
    materials: ['中宽棕丝 16 片以上', '细棉线', '花瓣定型模'],
    lessons: [
      { id: 's4-l1', title: '三回折起瓣与压痕', minutes: 36, type: '图文', desc: '三回折形成单片荷瓣的弧度与起翘，压一挑一编纹收拢瓣根。', steps: ['顺脉理叶，叶背朝外', '第一次回折定瓣基，第二次回折起翘，第三次压边收口', '压实折痕并整理瓣尖弧度'], tip: '每次回折都顺脉压实，瓣形才挺括不回弹。' },
      { id: 's4-l2', title: '单层花瓣穿编练习', minutes: 30, type: '图文', desc: '连续编出 6 片单层花瓣，统一尺寸与起翘角度。', steps: ['按同一模板裁片保证瓣长一致', '依次穿编并每片回拉收紧', '平视比对花瓣间距'], tip: '花瓣匀称度取决于裁片一致与拉线力度。' },
      { id: 's4-l3', title: '内外双层 16 瓣错位排布', minutes: 42, type: '图文', desc: '内层 6 瓣起翘、外层 10 瓣错位舒展，形成饱满双层荷花骨架。', steps: ['先排内层 6 瓣并绕芯临时固定', '外层 10 瓣错开半瓣间距插编', '每瓣压住前一瓣三分之一处'], tip: '内外层错位排布，花形饱满而不拥挤。' },
      { id: 's4-l4', title: '卷边收口与花瓣定姿', minutes: 28, type: '图文', desc: '调整外层花瓣起翘角度，完成卷边收口与整体定姿。', steps: ['微调外层起翘角度约收 5°', '检查压一挑一交点无漏挑', '指腹托住瓣根轻压定型'], tip: '先定型再调弧度，避免反复翻折伤叶脉。' }
    ] },
  { id: 's5', no: '05', title: '花蕊组合', subtitle: '起芯莲蓬 · 绕丝锁扣', hours: 4, teacher: '黄素兰', badge: '细节专项',
    summary: '起芯编莲蓬、搓丝绕花蕊、莲子点缀与花托回穿锁扣，让荷花形神兼备。',
    materials: ['细棕丝', '莲子颗粒或棕丝结', '棉线与挑针'],
    lessons: [
      { id: 's5-l1', title: '起芯编莲蓬底盘', minutes: 30, type: '图文', desc: '由中心向外绕芯编出莲蓬底盘，直径约 3 厘米，口沿平整。', steps: ['细棕丝十字起芯', '环形加丝逐圈扩编', '口沿回穿锁扣收齐'], tip: '收最后两针前将棕丝略湿润再拉紧，口沿更挺括。' },
      { id: 's5-l2', title: '花蕊搓丝与收拢', minutes: 26, type: '图文', desc: '搓制细棕丝花蕊，均匀环绕莲蓬并居中收拢。', steps: ['细丝对搓成均匀蕊丝', '沿莲蓬外圈等距排布', '棉线绕两圈固定花蕊根部'], tip: '花蕊高度略高于内层花瓣，层次更自然。' },
      { id: 's5-l3', title: '花托回穿固定与藏线', minutes: 32, type: '图文', desc: '棉线由花托回穿锁扣，线头藏入托底，完成花瓣与莲蓬的组合。', steps: ['将莲蓬置于双层花瓣中央', '棉线绕花芯两圈后由花托回穿', '线头藏入托底，轻提花瓣定姿'], tip: '拉线力度均匀，过紧会使花瓣卷边变形。' }
    ] },
  { id: 's6', no: '06', title: '荷叶制作', subtitle: '放射叶脉 · 平编收边', hours: 5.5, teacher: '林素贞', badge: '技法精进',
    summary: '由中心放射编叶脉，掌握平编收边、叶缘波浪处理与荷叶自然弧度定形，并绞编花茎。',
    materials: ['宽棕片与中丝', '荷叶定型夹', '三股细棕丝'],
    lessons: [
      { id: 's6-l1', title: '放射叶脉起编', minutes: 38, type: '图文', desc: '由中心向外等距放射铺排叶脉，保持经纬交点紧密均匀。', steps: ['确定中心点与 8 条主脉方向', '由内向外逐圈穿插纬丝', '叶脉留白位置准确，间距对称'], tip: '主脉要挺，辅脉随弧度自然收拢。' },
      { id: 's6-l2', title: '平编收边与波浪叶缘', minutes: 34, type: '图文', desc: '叶缘每绕两圈回穿一次，做出自然波浪起伏而不松散。', steps: ['沿外圈平编加厚两圈', '每绕两圈回穿锁扣一次', '轻捏叶缘形成自然波浪'], tip: '棕丝湿度要均匀，边缘才不会松垮变形。' },
      { id: 's6-l3', title: '三股绞编花茎与弧度定形', minutes: 30, type: '图文', desc: '三股细棕丝绞编挺括花茎，与荷叶、花托自然衔接并定型。', steps: ['三股细丝等距分股绞编', '编至所需长度后回折固定', '与荷叶底托衔接，调整自然弧度'], tip: '花茎兼顾挺度与柔韧，支撑整花不塌陷。' }
    ] },
  { id: 's7', no: '07', title: '成品装饰', subtitle: '蝴蝶点缀 · 装裱养护', hours: 6.5, teacher: '黄素兰', badge: '创意组合',
    summary: '编结棕编蝴蝶、蜻蜓配饰，完成荷韵茶盘与挂件整体装裱，掌握上色固形与作品养护。',
    materials: ['细棕丝与双色棕片', '装裱底托与麻绳', '环保固色剂'],
    lessons: [
      { id: 's7-l1', title: '棕编蝴蝶与蜻蜓配饰', minutes: 40, type: '图文', desc: '左右蝶翅三回折保持对称，触须收尾减一折更显轻盈。', steps: ['左右两翼等比起编三回折', '蝶身绞丝连接并固定触须', '蜻蜓翅脉以细棕丝勾出'], tip: '蝶翼对称依靠同尺寸裁片与镜像折法。' },
      { id: 's7-l2', title: '整花组装与荷韵装裱', minutes: 36, type: '图文', desc: '组合荷花、荷叶、莲蓬与蝴蝶，完成茶盘或挂件的整体装裱。', steps: ['先定花茎与荷叶主构架', '固定花头并调整朝向与层次', '点缀蝴蝶配饰，装裱落款'], tip: '先整体定姿再加配饰，避免反复拆装。' },
      { id: 's7-l3', title: '上色固形与作品养护', minutes: 30, type: '图文', desc: '薄涂环保固色剂保留自然光泽，阴处平放定型并做好防潮防虫。', steps: ['薄涂固色剂，不积色不闷光', '阴处平放定型 24 小时', '装框密封，定期防潮防虫'], tip: '避免暴晒与潮湿，棕编作品可长久保持润泽。' }
    ] }
];
const SEED_STUDENTS = [
  { id: 'u1', name: '韦荷清', region: '广西贵港 · 港北区', level: '三级 · 编花匠人', role: '学员', avatar: '荷',
    joinDate: '2025 年 9 月', streak: 12, practiceMinutes: 246, works: 3, dailyGoal: 20,
    signature: '「一棕一叶，编出荷风。」正在研习棕编荷花的花瓣起编与叶片收口，愿把老手艺慢慢编进日常。' },
  { id: 'u2', name: '韦小荷', region: '广西贵港 · 港南区', level: '二级 · 起编学徒', role: '学员', avatar: '小',
    joinDate: '2026 年 3 月', streak: 8, practiceMinutes: 162, works: 2, dailyGoal: 25,
    signature: '第一朵重瓣荷花终于成型了，继续练习卷边收口。' },
  { id: 'u3', name: '陈禾', region: '广西南宁 · 青秀区', level: '三级 · 编花匠人', role: '学员', avatar: '禾',
    joinDate: '2025 年 11 月', streak: 19, practiceMinutes: 318, works: 5, dailyGoal: 30,
    signature: '喜欢把棕编荷花做成茶盘与案头清供。' },
  { id: 'u4', name: '韦兰芳', region: '广西贵港 · 港北区', level: '市级非遗传承人', role: '导师', avatar: '韦',
    joinDate: '2018 年 6 月', streak: 96, practiceMinutes: 2860, works: 84, dailyGoal: 40,
    signature: '一叶一编，皆需耐心；顺脉而折，形自端正。' },
  { id: 'u5', name: '林素贞', region: '广西贵港 · 桂平市', level: '自治区级技艺导师', role: '导师', avatar: '林',
    joinDate: '2019 年 4 月', streak: 88, practiceMinutes: 2410, works: 72, dailyGoal: 40,
    signature: '叶脉是荷叶的骨，收边是荷韵的魂。' },
  { id: 'u6', name: '黄素兰', region: '广西贵港 · 平南县', level: '市级技艺导师', role: '导师', avatar: '黄',
    joinDate: '2020 年 9 月', streak: 64, practiceMinutes: 1980, works: 61, dailyGoal: 35,
    signature: '花蕊与莲蓬定神，细节见匠心。' }
];
const FEEDBACK_RULES = [
  { stage: 's1', key: '选叶与备料', criterion: '能准确区分嫩棕与老棕，工具摆放规范、棕叶保润得当', tip: '选叶以柔韧不发脆为准，备料时按花瓣、荷叶与花茎分级。' },
  { stage: 's2', key: '煮叶与剖丝', criterion: '煮叶时长适中，剖丝顺脉匀宽，理叶无逆脉断纹', tip: '叶面过干可喷少量清水静置 3 分钟，切忌反复水煮。' },
  { stage: 's3', key: '基础编纹', criterion: '压一挑一无漏挑，折痕一次压实，45° 斜折角度一致', tip: '拉线力度均匀，编面才不起波浪。' },
  { stage: 's4', key: '花瓣层叠', criterion: '内外双层 16 瓣错位排布，瓣形匀称、起翘角度统一', tip: '外层花瓣起翘可略收 5°，先定型再调弧度。' },
  { stage: 's5', key: '莲蓬花蕊', criterion: '莲蓬口沿平整，莲子匀密，花蕊居中且花托藏线干净', tip: '收最后两针前略湿润棕丝再拉紧，口沿更挺括。' },
  { stage: 's6', key: '荷叶与花茎', criterion: '放射叶脉间距对称，叶缘平编收边不松垮，花茎挺括', tip: '边缘每绕两圈回穿一次，棕丝湿度保持一致。' },
  { stage: 's7', key: '整体装饰', criterion: '蝴蝶配饰左右对称，整花构图协调，固色养护记录完整', tip: '先定主构架再点缀配饰，阴处平放定型避免暴晒。' }
];
const MESSAGES = [
  { id: 1, type: '练习反馈', unread: true, title: '《花瓣起编》作品点评已发布', time: '今天 15:20', body: '韦荷清学员：本次三回折起瓣压痕清晰，叶背朝外方向准确。建议下一练习中将外层花瓣起翘角度再略收 5°，整花更显挺括。', target: 'practiceDetail' },
  { id: 2, type: '学习提醒', unread: true, title: '今日习艺目标：15 分钟花瓣起编', time: '今天 09:00', body: '一叶一编，皆需耐心。今日建议完成「荷花花瓣起编」15 分钟练习，保持连续学习记录。', target: 'plan' },
  { id: 3, type: '课程通知', unread: true, title: '《荷瓣层叠与造型定姿》更新第 06 课', time: '昨天 18:40', body: '新上传「花瓣叠层与斜纹折法」图文分步教学，包含 4 个关键步骤与操作要点。', target: 'courseStudy' },
  { id: 4, type: '练习反馈', unread: true, title: '传承人点评：莲蓬起芯作品', time: '12-22 11:12', body: '莲蓬口沿收得干净，编纹匀密，可作为后续整花组装的核心件。', target: 'practice' },
  { id: 5, type: '学习提醒', unread: false, title: '本周学习计划完成 4 / 6 项', time: '12-21 20:00', body: '本周修习节奏稳定，建议周末安排一次 45 分钟整花组装练习。', target: 'plan' },
  { id: 6, type: '课程通知', unread: false, title: '线下工坊周末体验开放预约', time: '12-20 10:30', body: '贵港市港北区荷城路非遗街区 12 号，每周六、日 09:00—17:00，可预约小班体验。', target: 'community' }
];

/* 课程章节目录：按课程组织图文教学课时，每课含分步图文、要点、备料与自查 */
const CHAPTER_TITLES = {
  c1: ['识棕与选料', '煮叶晾晒与控湿', '剖丝与匀宽度', '顺脉理叶基础', '挑针与压痕工具', '棕叶保润与备料', '编纹入门体验', '阶段作品：规整棕片'],
  c2: ['主叶脉定位与起折点', '45° 斜折起瓣', '顺脉对折与压实', '三回折起瓣与压痕', '单层花瓣穿编', '花瓣叠层与斜纹折法', '内外双层排布', '压一挑一编纹巩固', '卷边收口', '阶段作品：单层荷花瓣'],
  c3: ['内外双层 16 瓣错位排布', '花瓣起翘角度调整', '卷边收口与定姿', '莲蓬底盘起芯', '花蕊搓丝与收拢', '花托回穿固定与藏线', '放射叶脉起编', '平编收边与波浪叶缘', '三股绞编花茎', '整花组装与定姿', '蝴蝶点缀配饰', '阶段作品：立体棕编荷花'],
  c4: ['宽棕片备料与湿度', '中心放射主脉起编', '逐圈穿插纬丝', '叶脉留白处理', '平编加厚收边', '波浪叶缘塑形', '荷叶弧度定型', '三股花茎衔接', '阶段作品：荷叶配茎'],
  c5: ['细棕丝分股', '十字起芯编底盘', '环形加丝扩编', '莲蓬口沿回穿锁扣', '莲子点缀匀排', '花蕊搓丝收拢', '阶段作品：莲蓬花蕊'],
  c6: ['蝶翼对称裁片', '左右三回折起翼', '蝶身绞丝连接', '触须减折收尾', '蜻蜓翅脉勾编', '荷韵茶盘构思', '茶盘平编打底', '阶段作品：荷韵装裱'],
  c7: ['固色剂薄涂手法', '阴处平放定型', '防潮防虫处理', '装框密封要点', '日常养护记录', '阶段作品：长效保存'],
  c8: ['选料与整体设计', '花瓣与荷叶分编', '花蕊莲蓬组装', '整花定姿', '配饰增添', '茶盘或挂件装裱', '落款与养护', '结业作品：荷韵清香', '作品复盘', '结业展示']
};

const LESSON_DETAILS = {
  '顺脉理叶': { desc: '取柔韧嫩棕叶，沿主叶脉由基部向叶尖轻轻捋平，叶背朝外备用。', warn: '叶面过干可喷少量清水，切忌逆脉拉扯致叶脉断裂', materials: ['柔韧嫩棕叶 6 片', '清水喷壶 1 个', '湿布 1 块'] },
  '45° 斜折': { desc: '以主叶脉为基准量出 45° 起折点，向右外翻并顺脉压实折痕，形成花瓣起势。', warn: '逆脉折易回弹断纹，折角宜由基部向外展开', materials: ['处理后的中宽棕丝', '压痕骨片', '定型夹'] },
  '三回折起瓣': { desc: '顺脉理叶、叶背朝外；第一次回折定瓣基，第二次回折起翘，第三次压边收口。', warn: '每次回折都顺脉压实，瓣形才挺括不回弹', materials: ['中宽棕丝 6 片', '细棉线 1 束', '花瓣定型模'] },
  '压一挑一': { desc: '经丝固定，纬丝依次压一挑一穿插，每编两行回拉收紧一次，保持编面平整。', warn: '拉线力度均匀，编面才不起波浪', materials: ['宽棕片与中丝', '挑针', '湿布'] },
  '内外叠瓣': { desc: '内层 6 瓣起翘抱芯，外层 8 至 10 瓣舒展错位叠加，每瓣压住前一瓣约三分之一。', warn: '内外层错位排布，花形饱满而不拥挤', materials: ['内外层棕片共 16 片', '细棉线', '花瓣定型模'] },
  '回穿固定': { desc: '棉线绕花芯两圈后由花托回穿锁扣，线头藏入花托底部，轻提花瓣定姿。', warn: '拉线力度均匀，避免过紧导致花瓣卷边变形', materials: ['细棉线', '挑针 / 细锥', '花托底片'] },
  '卷边收口': { desc: '微调外层花瓣起翘角度约收 5°，检查压一挑一交点无漏挑，指腹托住瓣根轻压定型。', warn: '先定型再调弧度，避免反复翻折伤叶脉', materials: ['已排布的双层花瓣', '定型夹', '湿布'] },
  '平编收边': { desc: '沿外圈平编加厚两圈，每绕两圈回穿锁扣一次，轻捏叶缘形成自然波浪。', warn: '棕丝湿度要均匀，边缘才不会松垮变形', materials: ['宽棕片与中丝', '挑针', '荷叶定型夹'] }
};

function fillSteps(title, fallbackSteps, tip) {
  const keys = Object.keys(LESSON_DETAILS);
  const hit = keys.find(k => title.includes(k.slice(0, 2)));
  if (hit) {
    const d = LESSON_DETAILS[hit];
    return { desc: d.desc, warn: d.warn, materials: d.materials };
  }
  return { desc: fallbackSteps.join('；') + '。', warn: tip || '顺脉操作，保持棕叶微润，折痕一次压实。', materials: ['柔韧嫩棕叶与棕丝', '挑针、圆头剪刀', '清水喷壶与湿布'] };
}

/* 将 7 阶图文教学内容映射为课程章节课时（与课程详情 / 课程学习共用同一套图文数据） */
const CHAPTERS = Object.fromEntries(COURSES.map(c => {
  const stageIds = ['s1', 's2', 's3', 's4', 's5', 's6', 's7'];
  const pool = [];
  const titles = CHAPTER_TITLES[c.id] || [];
  titles.forEach((t, idx) => {
    const stageIdx = Math.min(stageIds.length - 1, Math.floor(idx / Math.max(1, titles.length / stageIds.length)));
    const st = STAGES.find(s => s.id === stageIds[stageIdx]) || STAGES[0];
    const origin = st.lessons[idx % st.lessons.length];
    const detail = fillSteps(t, origin.steps, origin.tip);
    pool.push({
      id: `${c.id}-ch${idx + 1}`, no: idx + 1, title: t,
      stageId: st.id, stageNo: st.no, stageTitle: st.title,
      minutes: origin.minutes, type: '图文',
      desc: detail.desc, steps: origin.steps, warn: detail.warn,
      tip: origin.tip, materials: detail.materials, teacher: c.teacher
    });
  });
  return [c.id, pool];
}));

return {ASSETS,BRAND,CHAPTERS,COURSES,COURSE_COVERS,FEEDBACK_RULES,MESSAGES,NAV,PRACTICES,SEED_STUDENTS,STAGES};
}, []);
var __HM_js__icons = __define("__HM_js__icons", function(){"use strict";
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>',
  file: '<path d="M5 4h9l5 5v11H5z"/><path d="M14 4v5h5M8 13h8M8 17h6"/>',
  layers: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="5" rx="1.5"/><rect x="14" y="14" width="7" height="5" rx="1.5"/>',
  brush: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/><path d="M5 12 12 5"/>',
  shelf: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 10h5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M17 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 6"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-2.5L17 21l-1.5-7"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  star: '<path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 18l-5.8 3 1.1-6.5-4.7-4.6 6.5-.9z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  heart: '<path d="M20.8 5.6a5.2 5.2 0 0 0-7.4 0L12 7l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 21l8.8-8a5.2 5.2 0 0 0 0-7.4z"/>',
  chat: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  clipboard: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V2h6v2M9 11h6M9 15h6M9 19h4"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  flame: '<path d="M12 22c4.4 0 7-2.9 7-6.8 0-2.7-1.5-4.9-3.3-6.7.2 2.2-.8 3.5-2 4.1.4-3.1-1.1-6.1-3.7-8.6.4 3.6-1.6 5-3 7.2-1 1.6-1.5 3.1-1.5 4.7 0 3.5 2.6 6.1 6.5 6.1z"/><path d="M12 22c-1.9 0-3.2-1.3-3.2-3 0-1.6 1.2-2.7 2.4-3.8.3 1.3 1.1 2 2 2.3.3-1.5 1.2-2.6 2-3.5.4 1.6.9 2.6.9 4 0 2.2-1.6 4-4.1 4z"/>',
  layersCheck: '<path d="m3 7 9-4 9 4-9 4-9-4z"/><path d="m3 13 9 4 9-4"/><path d="m3 18 9 4 9-4"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>'
};
function icon(name, cls = '') {
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.book}</svg>`;
}
function esc(str) {
  return String(str ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

return {ICONS,esc,icon};
}, []);
var __HM_js__motifs = __define("__HM_js__motifs", function(){"use strict";
/* 本地内联 SVG 装饰图库：水墨山景、荷叶、棕编荷花、蝴蝶、浅金荷纹
   纯本地矢量，无外链依赖；通过 <svg><use href="#motif-*"/></svg> 复用 */
const MOTIFS = `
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
function motif(id, cls = 'ink-decor') {
  return `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#${id}"/></svg>`;
}

return {MOTIFS,motif};
}, []);
var __HM_js__lesson__art = __define("__HM_js__lesson__art", function(){"use strict";
/* 步骤教学内联 SVG 插画：全部本地生成，无外链资源 */
function lessonIllustration(stepIndex = 0, title = '') {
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

return {lessonIllustration};
}, []);
var __HM_data__store = __define("__HM_data__store", function(COURSES,PRACTICES,MESSAGES,STAGES,CHAPTERS,SEED_STUDENTS,FEEDBACK_RULES){"use strict";

const KEY = 'heyunshenghua_local_v1';
const SCHEMA_VERSION = 4;
const AVATAR_PRESETS = [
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
function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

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
function getState() { return state; }
const getProfile = () => state.profile;
const getStudents = (role) => role ? state.students.filter(s => s.role === role) : state.students;
const getStudent = (id) => state.students.find(s => s.id === id) || state.students[0];
const getStages = () => STAGES;
const getStage = (id) => STAGES.find(s => s.id === id) || STAGES[0];
const getLessons = (stageId) => stageId ? ALL_LESSONS.filter(l => l.stage === stageId) : ALL_LESSONS;
const getLesson = (id) => LESSON_MAP[id] || null;
const getChapters = (courseId) => CHAPTERS[courseId] || [];
const getChapter = (id) => (CHAPTERS && ALL_CHAPTERS.find(l => l.id === id)) || null;
const getLessonState = (id) => state.lessonStates[id] || { done: false, minutes: 0, lastAt: '', note: '' };
const getVideoSrc = (lessonId) => state.lessonVideos[lessonId] || '';
const getLearningPosition = (courseId) => state.learningPositions[courseId] || null;
function getContinueCourse() {
  const list = COURSES.filter(c => (state.progress[c.id] || 0) > 0 && (state.progress[c.id] || 0) < 100);
  if (!list.length) return COURSES.find(c => (state.progress[c.id] || 0) === 100) || COURSES[0];
  return list.sort((a, b) => String(state.learningPositions[b.id]?.at || '').localeCompare(String(state.learningPositions[a.id]?.at || '')))[0];
}
function getContinueHref(course = getContinueCourse()) {
  const pos = state.learningPositions[course.id];
  const lesson = pos?.lessonId ? getLesson(pos.lessonId) : null;
  if (lesson && lesson.id && (lesson.stage || CHAPTERS[course.id]?.some(c => c.id === lesson.id))) {
    return `#/courseStudy/${course.id}?lesson=${lesson.id}`;
  }
  return `#/courseStudy/${course.id}`;
}
function getContinueChapter(course = getContinueCourse()) {
  const pos = state.learningPositions[course.id];
  return (pos && getLesson(pos.lessonId)) || getChapters(course.id).find(ch => !getLessonState(ch.id).done) || getChapters(course.id)[0];
}
const getPractices = (status) => status ? PRACTICES.filter(p => status === '已点评' ? p.status === '已点评' || state.submissions[p.id]?.status === '示例点评' : p.status === status) : PRACTICES;
const getPractice = (id) => PRACTICE_MAP[id] || PRACTICES[2];
const getSubmission = (id) => state.submissions[id] || null;
const getChapterQuiz = (id) => state.chapterQuiz[id] || [];
const getPlans = () => state.plans;
const getFeedback = () => state.feedback;
const getFeedbackRules = () => FEEDBACK_RULES;
const getCourses = () => COURSES;
const courseById = (id) => COURSES.find(c => c.id === id) || COURSES[0];
const unreadCount = () => state.messages.filter(m => m.unread).length;
const unreadFeedbackCount = () => state.feedback.filter(f => !f.read).length;
function getProgress() {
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
function getCourseStat() {
  const inProgress = COURSES.filter(c => (state.progress[c.id] || 0) > 0).length;
  const enrolled = state.enrollments.filter(id => COURSES.some(c => c.id === id)).length;
  return Math.max(inProgress, enrolled, 1);
}

/* 由章节完成记录、课程进度与练习作品动态计算已学章节数 */
function getStudiedChapters() {
  const lessonDone = Object.values(state.lessonStates).filter(l => l && (l.done || l.minutes > 0)).length;
  const courseDone = Object.values(state.completedLessons).reduce((a, b) => a + (Number(b) || 0), 0);
  return Math.max(lessonDone, courseDone);
}

/* 由学习时长按日记录与已完成计划动态计算连续学习天数 */
function computeStreak() {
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
function getWelcomeGreeting(date = new Date()) {
  const h = date.getHours();
  if (h < 6) return { label: '夜深了', greet: '夜静编荷', note: '夜色温柔，慢捻一缕棕丝，让心先静下来。' };
  if (h < 11) return { label: '早上好', greet: '早安，织荷人', note: '晨光正好，顺脉理叶，今日宜起新瓣。' };
  if (h < 14) return { label: '中午好', greet: '午间小憩', note: '歇一歇手，回看一节图文，再续荷风。' };
  if (h < 18) return { label: '下午好', greet: '午后习艺', note: '一叶一编，指尖的耐心正慢慢开成花。' };
  return { label: '晚上好', greet: '灯下编荷', note: '点一盏灯，把今天的一折一编收进作品里。' };
}
function getStageProgress(stageId) {
  const lessons = getLessons(stageId);
  const done = lessons.filter(l => getLessonState(l.id).done).length;
  const minutes = lessons.reduce((sum, l) => sum + (getLessonState(l.id).minutes || 0), 0);
  return { done, total: lessons.length, minutes, percent: lessons.length ? Math.round(done / lessons.length * 100) : 0 };
}

/* ===== 持久化与重置 ===== */
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* 忽略隐私模式限制 */ }
}
function reset() {
  state = buildDefault();
  save();
  return state;
}

/* ===== 状态更新 ===== */
function touchLearningPosition(courseId, lessonId, minutes = 0) {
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
function setChapterDone(courseId, lessonId, done = true, minutes = 0) {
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
function setLessonDone(lessonId, done = true, minutes = 0) {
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
function toggleFavorite(courseId) {
  if (state.favorites.includes(courseId)) {
    state.favorites = state.favorites.filter(x => x !== courseId);
    save(); return false;
  }
  state.favorites.push(courseId);
  save(); return true;
}
function enrollCourse(courseId, progress = 0) {
  if (!state.enrollments.includes(courseId)) { state.enrollments.push(courseId); save(); }
  if (progress > 0 && !(state.progress[courseId] > 0)) {
    state.progress[courseId] = Math.min(100, progress);
    state.completedLessons[courseId] = Math.max(1, Math.round((COURSES.find(c => c.id === courseId)?.lessons || 8) * progress / 100));
    save();
  }
}
function unenrollCourse(courseId) {
  state.enrollments = state.enrollments.filter(x => x !== courseId);
  state.progress[courseId] = 0;
  state.completedLessons[courseId] = 0;
  delete state.learningPositions[courseId];
  save();
}
function addStudyMinutes(minutes, date = todayStr()) {
  const m = Math.max(0, Number(minutes) || 0);
  if (!m) return state.studyTime.totalMinutes;
  state.studyTime.totalMinutes += m;
  state.studyTime.byDate[date] = (state.studyTime.byDate[date] || 0) + m;
  state.profile.practiceMinutes = state.studyTime.totalMinutes;
  save();
  return state.studyTime.totalMinutes;
}
function markLessonNote(lessonId, note) {
  const prev = getLessonState(lessonId);
  state.lessonStates[lessonId] = { ...prev, note: String(note || '').slice(0, 200), lastAt: todayStr() };
  save();
}
function completeCourseLesson(courseId) {
  const c = courseById(courseId);
  const prev = state.completedLessons[c.id] || 0;
  state.completedLessons[c.id] = Math.min(c.lessons, prev + 1);
  state.progress[c.id] = Math.min(100, Math.round(state.completedLessons[c.id] / c.lessons * 100));
  enrollCourse(c.id);
  addStudyMinutes(Math.round(c.hours * 60 / c.lessons));
  save();
  return state.progress[c.id];
}
function togglePlan(planId, done) {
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
function addPlan(data) {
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
function updatePlan(planId, data) {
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
function deletePlan(planId) {
  state.plans = state.plans.filter(x => x.id !== planId);
  save();
}
function saveSubmission(practiceId, data) {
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
function saveChapterQuiz(practiceId, answers, score, correct, total) {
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
function getFeedbackItems() {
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
function addFeedback(data) {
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
function readFeedback(id) {
  const fb = state.feedback.find(f => f.id === id);
  if (fb && !fb.read) { fb.read = true; save(); }
  return fb;
}
const getActivities = () => state.activities || [];
function addActivity(data) {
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
function pushReminder(title, body, target = 'plan', targetParam = '') {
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
function getDailyMinutes(days = 7) {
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
function getCourseProgressList() {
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
function updateProfile(data) {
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
function avatarStyle(profile = state.profile) {
  if (profile?.avatarData) return `background-image:url('${profile.avatarData}');background-size:cover;background-position:center;color:transparent`;
  const preset = AVATAR_PRESETS.find(a => a.id === profile?.avatarPreset) || AVATAR_PRESETS[0];
  return `background:${preset.bg};color:${preset.fg}`;
}
function avatarChar(profile = state.profile) {
  const preset = AVATAR_PRESETS.find(a => a.id === profile?.avatarPreset);
  return preset ? preset.label : (profile?.avatar || '荷');
}
function likePost(id) {
  const p = state.posts.find(x => x.id === id);
  if (p) { p.likes += 1; save(); }
  return p;
}
function addPost(data) {
  const p = {
    id: 's' + Date.now(), author: state.profile.name, tag: String(data.tag || '作品交流'),
    title: String(data.title || '').trim(), body: String(data.body || ''), likes: 0, comments: 0, time: '刚刚'
  };
  if (!p.title) return null;
  state.posts.unshift(p);
  save();
  return p;
}
function setMessageUnread(id, unread) {
  const m = state.messages.find(x => x.id === Number(id));
  if (m) { m.unread = !!unread; save(); }
  return m;
}
function readAllMessages() {
  state.messages.forEach(m => { m.unread = false; });
  save();
}
function clearReadMessages() {
  state.messages = state.messages.filter(m => m.unread);
  save();
}

const getTodayStr = todayStr;

return {AVATAR_PRESETS,addActivity,addFeedback,addPlan,addPost,addStudyMinutes,avatarChar,avatarStyle,clearReadMessages,completeCourseLesson,computeStreak,courseById,deletePlan,enrollCourse,getActivities,getChapter,getChapterQuiz,getChapters,getContinueChapter,getContinueCourse,getContinueHref,getCourseProgressList,getCourseStat,getCourses,getDailyMinutes,getFeedback,getFeedbackItems,getFeedbackRules,getLearningPosition,getLesson,getLessonState,getLessons,getPlans,getPractice,getPractices,getProfile,getProgress,getStage,getStageProgress,getStages,getState,getStudent,getStudents,getStudiedChapters,getSubmission,getTodayStr,getVideoSrc,getWelcomeGreeting,likePost,markLessonNote,pushReminder,readAllMessages,readFeedback,reset,save,saveChapterQuiz,saveSubmission,setChapterDone,setLessonDone,setMessageUnread,todayStr,toggleFavorite,togglePlan,touchLearningPosition,unenrollCourse,unreadCount,unreadFeedbackCount,updatePlan,updateProfile};
}, [__get("__HM_data__content", "COURSES"),__get("__HM_data__content", "PRACTICES"),__get("__HM_data__content", "MESSAGES"),__get("__HM_data__content", "STAGES"),__get("__HM_data__content", "CHAPTERS"),__get("__HM_data__content", "SEED_STUDENTS"),__get("__HM_data__content", "FEEDBACK_RULES")]);
var __HM_js__pages = __define("__HM_js__pages", function(ASSETS,BRAND,COURSES,COURSE_COVERS,PRACTICES,MESSAGES,STAGES,FEEDBACK_RULES,S,getState,save,reset,unreadCount,courseById,icon,esc,motif,lessonIllustration){"use strict";






/* ===== 章节练习选择题：自动判分与答案解析 ===== */
const CHAPTER_QUIZZES = {
  s1: [{ id: 'q1', title: '挑选贵港嫩棕叶时，最可靠的判断标准是？', options: ['叶面干硬、色泽发白', '叶面润泽、主脉柔韧且无虫眼裂纹', '叶片越厚越好'], answer: 1, explain: '嫩棕叶以色泽润泽、主脉柔韧、无虫眼裂纹为准；发脆干硬的老棕叶易断纹，不宜起瓣。' }],
  s2: [{ id: 'q1', title: '棕叶表面过干、容易断纹时应如何处理？', options: ['反复水煮软化', '顺脉用力拉扯', '喷少量清水静置约 3 分钟并覆湿布回润'], answer: 2, explain: '叶面过干可喷少量清水静置 3 分钟回润，切忌反复水煮或逆脉拉扯。' }],
  s3: [{ id: 'q1', title: '制作荷花花瓣时，棕叶斜折应沿什么方向进行？', options: ['逆叶脉向左硬折', '顺叶脉向外 45° 斜折', '横向对折压平'], answer: 1, explain: '顺叶脉向外 45° 斜折，折面平整且不易回弹；逆脉折容易断纹。' }],
  s4: [{ id: 'q1', title: '内外双层花瓣排布时，外层花瓣应如何安排？', options: ['与内层完全重合并拢', '错开半瓣间距插编并略收起翘角度', '全部向内卷曲抱芯'], answer: 1, explain: '内层 6 瓣抱芯、外层错位排布，起翘角度略收约 5°，花形才饱满挺括。' }],
  s5: [{ id: 'q1', title: '莲蓬口沿收口前，怎样做更挺括平整？', options: ['收最后两针前将棕丝略湿润再拉紧', '用胶水大面积粘固', '直接剪断余丝不回穿'], answer: 0, explain: '收最后两针前略湿润棕丝再拉紧，并回穿锁扣，口沿更干净平整。' }],
  s6: [{ id: 'q1', title: '荷叶平编收边时，怎样避免边缘松垮变形？', options: ['棕丝保持干硬', '边编边随意加力', '保持棕丝湿度均匀，每绕两圈回穿锁扣一次'], answer: 2, explain: '棕丝湿度均匀、每绕两圈回穿一次，边缘才能挺括且带自然波浪。' }],
  s7: [{ id: 'q1', title: '棕编荷花成品上色固形后应如何养护？', options: ['阳光暴晒快速定型', '阴处平放定型 24 小时并防潮防虫装框', '频繁喷水保持湿润'], answer: 1, explain: '薄涂环保固色剂后阴处平放定型 24 小时，装框密封防潮防虫，避免暴晒脆裂。' }]
};
function statusClass(kind) {
  if (kind === 'auto') return 'tag-seal';
  if (kind === 'sample') return 'tag-green';
  return 'tag-muted';
}

/* 首页右下方练习反馈列表：作品缩略图、练习名称、提交时间、反馈摘要、状态标签 */
function renderFeedbackList(limit = 4) {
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
function renderPractice(ctx) {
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
function renderPracticeDetail(ctx) {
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
const COURSE_CATEGORIES = ['全部', '材料与工序', '编织技法', '整花造型', '细节专项', '创意组合', '养护创作'];
const COURSE_LEVELS = ['全部', '初阶', '进阶', '高阶'];
function courseStatus(c, st = getState()) {
  const p = st.progress[c.id] || 0;
  if (p >= 100) return '已完成';
  if (p > 0 || st.enrollments.includes(c.id)) return '学习中';
  return '未开始';
}
function courseCover(c) {
  return COURSE_COVERS[c.id] || ASSETS.course;
}
function filterCourses(list, { q = '', cat = '全部', level = '全部', status = '全部', tab = '全部' } = {}, st = getState()) {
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
function courseEmptyState(type = 'search', message = '') {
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
function continueCard() {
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
function weekPlanCard(ctx) {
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
function renderHome(ctx) {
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
function renderCourses(ctx) {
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
function renderCourseDetail(ctx) {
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
function renderCourseStudy(ctx) {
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
function renderMyCourses(ctx) {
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
function renderPlan(ctx) {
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
function renderCommunity(ctx) {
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
function renderAchievements(ctx) {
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
function renderMessages(ctx) {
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
function renderProfile(ctx) {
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
function renderAssets(ctx) {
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
function renderModal(title, body, actions = '') {
  return `<div class="modal-mask" id="modalMask"><div class="modal" role="dialog" aria-modal="true">
    <h3>${esc(title)}</h3>${body}<div class="modal-foot">${actions}</div>
  </div></div>`;
}

return {CHAPTER_QUIZZES,COURSE_CATEGORIES,COURSE_LEVELS,continueCard,courseCover,courseEmptyState,courseStatus,filterCourses,renderAchievements,renderAssets,renderCommunity,renderCourseDetail,renderCourseStudy,renderCourses,renderFeedbackList,renderHome,renderMessages,renderModal,renderMyCourses,renderPlan,renderPractice,renderPracticeDetail,renderProfile,statusClass,weekPlanCard};
}, [__get("__HM_data__content", "ASSETS"),__get("__HM_data__content", "BRAND"),__get("__HM_data__content", "COURSES"),__get("__HM_data__content", "COURSE_COVERS"),__get("__HM_data__content", "PRACTICES"),__get("__HM_data__content", "MESSAGES"),__get("__HM_data__content", "STAGES"),__get("__HM_data__content", "FEEDBACK_RULES"),__get("__HM_data__store"),__get("__HM_data__store", "getState"),__get("__HM_data__store", "save"),__get("__HM_data__store", "reset"),__get("__HM_data__store", "unreadCount"),__get("__HM_data__store", "courseById"),__get("__HM_js__icons", "icon"),__get("__HM_js__icons", "esc"),__get("__HM_js__motifs", "motif"),__get("__HM_js__lesson__art", "lessonIllustration")]);
var __HM_js__app = __define("__HM_js__app", function(NAV,S,icon,esc,MOTIFS,motif,P){"use strict";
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

function toast(msg) {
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

function render() {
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
return {render,toast};
}, [__get("__HM_data__content", "NAV"),__get("__HM_data__store"),__get("__HM_js__icons", "icon"),__get("__HM_js__icons", "esc"),__get("__HM_js__motifs", "MOTIFS"),__get("__HM_js__motifs", "motif"),__get("__HM_js__pages")]);
})();