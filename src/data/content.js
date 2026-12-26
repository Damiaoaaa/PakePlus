export const ASSETS = {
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

export const BRAND = {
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

export const NAV = [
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

export const COURSES = [
  { id: 'c1', title: '棕编荷花入门：选棕与劈篾', level: '初阶', category: '材料与工序', lessons: 8, hours: 4.5, teacher: '韦兰芳', desc: '认识贵港野生嫩棕叶，掌握煮叶、晾晒、剖丝与顺脉理叶的基础工序。', tag: '入门必修', progress: 100 },
  { id: 'c2', title: '花瓣起编：三回折技法', level: '初阶', category: '编织技法', lessons: 10, hours: 6, teacher: '韦兰芳', desc: '以主叶脉为中轴练习 45° 斜折、三回折起瓣与压一挑一编纹。', tag: '热门课程', progress: 68 },
  { id: 'c3', title: '荷瓣层叠与造型定姿', level: '进阶', category: '整花造型', lessons: 12, hours: 8, teacher: '林素贞', desc: '内外双层 16 瓣错位排布，配合莲蓬、荷叶与三股绞编花茎完成整花。', tag: '进阶实操', progress: 42 },
  { id: 'c4', title: '荷叶编织与脉络处理', level: '进阶', category: '整花造型', lessons: 9, hours: 5.5, teacher: '林素贞', desc: '学习平编收边、叶脉纹理精细处理与荷叶自然弧度定形。', tag: '技法精进', progress: 0 },
  { id: 'c5', title: '莲蓬与花蕊细编', level: '进阶', category: '细节专项', lessons: 7, hours: 4, teacher: '黄素兰', desc: '起芯编莲蓬、花蕊收拢与细节锁扣，让荷花形神兼备。', tag: '细节专项', progress: 0 },
  { id: 'c6', title: '蝴蝶点缀与整体组装', level: '高阶', category: '创意组合', lessons: 8, hours: 5, teacher: '黄素兰', desc: '编结棕编蝴蝶、蜻蜓配饰，完成荷韵茶盘与挂件整体装裱。', tag: '创意组合', progress: 0 },
  { id: 'c7', title: '上色固形与作品养护', level: '高阶', category: '养护创作', lessons: 6, hours: 3.5, teacher: '韦兰芳', desc: '天然防腐与固色保鲜，掌握成品防潮、防虫与装框保存方法。', tag: '养护必修', progress: 0 },
  { id: 'c8', title: '荷韵创作工坊：完整作品', level: '高阶', category: '养护创作', lessons: 10, hours: 9, teacher: '林素贞', desc: '从选料到成花独立完成一件非遗大师级立体棕编荷花作品。', tag: '结业创作', progress: 0 }
];

export const COURSE_COVERS = Object.fromEntries(
  COURSES.map((c, i) => [c.id, `assets/images/covers/c${i + 1}.jpg`])
);

export const PRACTICES = [
  { id: 'p1', title: '练习一 · 起芯编莲蓬', course: '《莲蓬与花蕊细编》', stage: 's5', status: '已点评', minutes: 45, due: '已完成', score: '优', note: '编纹紧密，莲蓬口沿平整。', requirements: ['用细棕丝绕芯起编莲蓬底盘，直径约 3 厘米', '莲子颗粒排列匀称，口沿回穿锁扣平整', '花蕊收拢居中，与花托衔接牢固'], feedback: { teacher: '黄素兰', score: '92 分', level: '优', date: '2026-12-22', comment: '莲蓬口沿收得干净，编纹匀密，可作为后续整花组装的核心件。下阶段注意花蕊与花瓣的高度配合。' } },
  { id: 'p2', title: '练习二 · 单层花瓣穿编', course: '《花瓣起编：三回折技法》', stage: 's4', status: '已点评', minutes: 50, due: '已完成', score: '良', note: '花瓣匀称度可再提升。', requirements: ['顺脉理叶后完成 45° 斜折与三回折起瓣', '连续编出 6 片单层花瓣，压一挑一编纹不断', '瓣尖起翘角度一致，叶背朝外'], feedback: { teacher: '韦兰芳', score: '88 分', level: '良', date: '2026-12-23', comment: '三回折起瓣压痕清晰，叶背朝外方向准确。建议下一练习中将外层花瓣起翘角度再略收 5°，整花更显挺括。' } },
  { id: 'p3', title: '练习三 · 双层卷瓣成形', course: '《荷瓣层叠与造型定姿》', stage: 's4', status: '待完成', minutes: 90, due: '2026-12-31', score: '', note: '需提交内外双层 16 瓣作品与心得。', requirements: ['内层 6 瓣起翘、外层 10 瓣错位排布，共 16 瓣', '外层卷瓣朝外，压一挑一编纹紧密无漏挑', '棉线绕芯回穿锁扣，花托藏线后定姿'], feedback: null },
  { id: 'p4', title: '练习四 · 荷叶配茎装裱', course: '《荷叶编织与脉络处理》', stage: 's6', status: '待完成', minutes: 60, due: '2027-01-05', score: '', note: '完成叶脉处理与三股绞编花茎。', requirements: ['由中心向外放射编出荷叶脉络，直径约 18 厘米', '叶缘波浪收口，平编收边不松散', '三股绞编花茎与花托自然衔接'], feedback: null },
  { id: 'p5', title: '练习五 · 荷韵茶盘平编收边', course: '《荷叶编织与脉络处理》', stage: 's6', status: '待练习', minutes: 75, due: '2027-01-10', score: '', note: '注意茶盘边缘收口平整。', requirements: ['以宽棕片平编打底，保持棕丝湿度均匀', '边缘每绕两圈回穿一次，锁扣平整', '茶盘整体圆正，可平稳放置'], feedback: null },
  { id: 'p6', title: '练习六 · 蝴蝶点缀与组装', course: '《蝴蝶点缀与整体组装》', stage: 's7', status: '待练习', minutes: 65, due: '2027-01-15', score: '', note: '掌握蝴蝶翅膀对称编法。', requirements: ['左右蝶翼各编三回折，比例对称', '触须收尾减一折，姿态轻盈', '荷花、荷叶、莲蓬与配饰整体装裱协调'], feedback: null },
  { id: 'p7', title: '练习七 · 成品固色与养护', course: '《上色固形与作品养护》', stage: 's7', status: '待练习', minutes: 40, due: '2027-01-20', score: '', note: '薄涂环保固色剂，阴处平放定型。', requirements: ['薄涂环保固色剂，保留棕丝自然光泽', '阴处平放定型 24 小时，避免暴晒脆裂', '记录防潮、防虫与装框保存要点'], feedback: null }
];

/* 贵港棕编荷花七大教学阶段：材料认识 → 棕叶处理 → 基础编织 → 花瓣制作 → 花蕊组合 → 荷叶制作 → 成品装饰 */
export const STAGES = [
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

export const SEED_STUDENTS = [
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

export const FEEDBACK_RULES = [
  { stage: 's1', key: '选叶与备料', criterion: '能准确区分嫩棕与老棕，工具摆放规范、棕叶保润得当', tip: '选叶以柔韧不发脆为准，备料时按花瓣、荷叶与花茎分级。' },
  { stage: 's2', key: '煮叶与剖丝', criterion: '煮叶时长适中，剖丝顺脉匀宽，理叶无逆脉断纹', tip: '叶面过干可喷少量清水静置 3 分钟，切忌反复水煮。' },
  { stage: 's3', key: '基础编纹', criterion: '压一挑一无漏挑，折痕一次压实，45° 斜折角度一致', tip: '拉线力度均匀，编面才不起波浪。' },
  { stage: 's4', key: '花瓣层叠', criterion: '内外双层 16 瓣错位排布，瓣形匀称、起翘角度统一', tip: '外层花瓣起翘可略收 5°，先定型再调弧度。' },
  { stage: 's5', key: '莲蓬花蕊', criterion: '莲蓬口沿平整，莲子匀密，花蕊居中且花托藏线干净', tip: '收最后两针前略湿润棕丝再拉紧，口沿更挺括。' },
  { stage: 's6', key: '荷叶与花茎', criterion: '放射叶脉间距对称，叶缘平编收边不松垮，花茎挺括', tip: '边缘每绕两圈回穿一次，棕丝湿度保持一致。' },
  { stage: 's7', key: '整体装饰', criterion: '蝴蝶配饰左右对称，整花构图协调，固色养护记录完整', tip: '先定主构架再点缀配饰，阴处平放定型避免暴晒。' }
];

export const MESSAGES = [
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
export const CHAPTERS = Object.fromEntries(COURSES.map(c => {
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
