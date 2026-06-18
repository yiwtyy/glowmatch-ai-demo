export const skinTones = [
  { id: 'cool-fair', name: '冷白皮', note: '偏粉或蓝调，银饰更衬肤色', color: '#f8dfdd' },
  { id: 'warm-fair', name: '暖白皮', note: '肤色白皙，带柔和暖黄调', color: '#f5dbc3' },
  { id: 'yellow-one', name: '黄一白', note: '偏暖的浅肤色，整体明亮', color: '#efd0a5' },
  { id: 'yellow-two', name: '黄二白', note: '自然暖黄调，容易受色彩影响', color: '#dfb57d' },
  { id: 'deep-yellow', name: '黑黄皮', note: '健康深肤色，适合有分量的暖色', color: '#a9704e' },
  { id: 'olive', name: '橄榄皮', note: '肤色中带一点青绿或灰调', color: '#c5a77c' },
  { id: 'unsure', name: '不确定，让 AI 帮我判断', note: '根据日常肤色表现快速匹配', color: 'linear-gradient(135deg, #f4d7ca, #c9b18a)' },
];

export const makeupStyles = [
  { id: 'commute', name: '日常通勤妆', icon: '☕', note: '干净自然，适合上课、上班和面试' },
  { id: 'korean', name: '韩系清透妆', icon: '💧', note: '清透水光感，像天生好皮肤' },
  { id: 'sweet', name: '甜妹妆', icon: '🍑', note: '提升气色，妆面柔和有亲和力' },
  { id: 'soft', name: '纯欲妆', icon: '🫧', note: '柔雾与微光平衡，自然又精致' },
  { id: 'mood', name: '氛围感妆容', icon: '🌹', note: '适合拍照，强调色彩和整体氛围' },
  { id: 'chinese', name: '新中式妆容', icon: '🪭', note: '红棕哑光，轮廓利落又含蓄' },
  { id: 'western', name: '欧美感妆容', icon: '✨', note: '强调轮廓、显色度与高对比' },
];

export const scenarios = [
  { id: 'daily', name: '日常出门', icon: '🌤', note: '轻松、快速、不费力' },
  { id: 'commute', name: '上课 / 通勤', icon: '👜', note: '持妆自然，新手不容易出错' },
  { id: 'interview', name: '面试', icon: '📄', note: '干净得体，低攻击性' },
  { id: 'date', name: '约会', icon: '💌', note: '温柔显气色，拉近距离感' },
  { id: 'party', name: '聚会', icon: '🥂', note: '更有记忆点，灯光下也出彩' },
  { id: 'photo', name: '拍照', icon: '📷', note: '提升显色度，镜头里更立体' },
  { id: 'spring', name: '春夏清透妆', icon: '🌷', note: '轻盈透气，色彩鲜活' },
  { id: 'autumn', name: '秋冬氛围妆', icon: '🍂', note: '温暖浓郁，自带故事感' },
];

export const guides = [
  {
    id: 1,
    tag: '黄皮必看',
    title: '黄皮如何选口红才不显黑？',
    summary: '避开荧光感和灰紫调，从豆沙、奶茶、红棕里找到提气色本命色。',
    read: '4 min',
    tone: '#d9847c',
    content: '黄皮选口红，重点不是一味追求“显白”，而是让唇色与肤色的暖度保持协调。日常优先低饱和豆沙、奶茶红与柔和红棕；想要更有气场，可以选择饱和度适中的砖红。试色时记得观察自然光下的全脸效果。',
  },
  {
    id: 2,
    tag: '配色公式',
    title: '不同肤色适合的腮红颜色',
    summary: '冷暖、明度、饱和度怎么选？一张配色公式快速看懂。',
    read: '3 min',
    tone: '#efa9a0',
    content: '冷白皮适合冷粉、玫瑰与莓果色；暖白皮适合蜜桃与珊瑚；黄皮更适合杏仁粉、奶杏和暖玫瑰；黑黄皮可大胆尝试焦糖与赤陶。腮红应少量多次，边缘晕染比颜色本身更重要。',
  },
  {
    id: 3,
    tag: '新手友好',
    title: '新手底妆选择指南',
    summary: '不盲目追求白一个度，自然贴肤才是“不假面”的关键。',
    read: '5 min',
    tone: '#c9a78f',
    content: '底妆先看肤质，再看色号。干皮优先保湿光泽型，油皮选择柔焦持妆型。色号尽量贴近脖颈，黄皮不要用过粉、过白的底妆强行提亮；把提亮留给面中区域，整体会更自然。',
  },
  {
    id: 4,
    tag: '场景妆容',
    title: '面试妆容避雷清单',
    summary: '干净、精神、有亲和力，比浓艳和追求潮流更加分。',
    read: '3 min',
    tone: '#b8897b',
    content: '面试妆容的关键词是整洁和可信赖。避免过亮高光、夸张假睫毛、边界明显的修容和过深唇色。选择半哑光底妆、低饱和眼影与有血色感的唇色，让五官清晰但不过分抢眼。',
  },
  {
    id: 5,
    tag: '氛围加分',
    title: '约会妆容搭配公式',
    summary: '柔和眼妆 + 奶油腮红 + 水润唇色，近距离看也精致。',
    read: '4 min',
    tone: '#d7758c',
    content: '约会妆容适合弱化边界感。用同色系完成眼影、腮红和口红的呼应，妆面会自然统一。眼妆保留一点细闪，腮红轻扫在面中，唇妆选择带光泽的柔和色，比高饱和大红更有亲和力。',
  },
  {
    id: 6,
    tag: '季节趋势',
    title: '秋冬氛围感妆容色系推荐',
    summary: '玫瑰棕、赤陶、焦糖与酒渍红，让妆面有温度也有层次。',
    read: '4 min',
    tone: '#925f58',
    content: '秋冬适合降低明度、增加一点棕调。玫瑰棕温柔耐看，赤陶和焦糖更有暖意，酒渍红适合作为重点色。为了避免妆面沉重，底妆保持轻薄，眼唇只选择一处加深即可。',
  },
];

const toneRules = {
  'cool-fair': {
    profile: '肤色明亮偏冷，适合干净、通透的冷调色彩',
    colors: ['玫粉色', '蓝调红', '梅子色', '冷调粉'],
    lip: ['清透玫粉', '蓝调浆果红', '柔雾梅子色'],
    blush: ['冷粉色', '浅玫瑰色', '淡紫粉'],
    eye: ['灰粉棕', '藕粉色', '冷调香槟'],
    base: '选择中性偏粉、贴合肤色的底妆，局部提亮即可，不必一味追求更白。',
    avoid: '偏黄的土橘、灰感太重的裸棕，可能让肤色看起来疲惫。',
  },
  'warm-fair': {
    profile: '肤色白皙偏暖，柔和明快的暖调最能提升气色',
    colors: ['蜜桃色', '珊瑚色', '橘调奶茶', '暖杏色'],
    lip: ['蜜桃奶茶', '柔和珊瑚', '橘调豆沙'],
    blush: ['蜜桃粉', '奶杏色', '珊瑚粉'],
    eye: ['浅杏棕', '蜜桃棕', '细闪香槟'],
    base: '底妆选择自然暖调或中性调，保留肤色原本的通透感。',
    avoid: '蓝紫调过重的唇色和惨白底妆，容易破坏肤色的温柔感。',
  },
  'yellow-one': {
    profile: '肤色明亮偏暖，适合柔和、显气色又不过黄的颜色',
    colors: ['奶茶色', '豆沙色', '蜜桃杏', '暖玫瑰'],
    lip: ['奶茶豆沙', '蜜桃红', '柔和红棕'],
    blush: ['杏仁粉', '蜜桃杏', '暖玫瑰'],
    eye: ['奶茶棕', '柔雾杏棕', '香槟金'],
    base: '选择中性偏暖的自然色号，面中轻提亮，保持通透不假面。',
    avoid: '荧光橘、灰紫和过冷粉色，可能压住原本的明亮感。',
  },
  'yellow-two': {
    profile: '自然暖黄调，低饱和暖色能显白不显土',
    colors: ['奶茶色', '豆沙色', '杏仁粉', '暖玫瑰'],
    lip: ['豆沙色', '奶茶色', '柔和红棕'],
    blush: ['杏仁粉', '奶杏色', '暖玫瑰'],
    eye: ['大地色', '浅棕色', '奶茶棕'],
    base: '选择自然偏暖、贴近脖颈的底妆，避免过白导致假面感。',
    avoid: '荧光粉、冷玫紫与紫调过重的口红，容易显黑或显土。',
  },
  'deep-yellow': {
    profile: '健康深暖肤色，浓郁但不荧光的色彩更有质感',
    colors: ['红棕色', '焦糖色', '砖红色', '土橘色'],
    lip: ['浓郁红棕', '焦糖砖红', '复古土橘'],
    blush: ['焦糖杏', '赤陶色', '暖棕红'],
    eye: ['深咖棕', '赤陶棕', '古铜金'],
    base: '优先匹配面颈交界的暖调色号，用局部遮瑕代替厚重提白。',
    avoid: '粉白底妆、荧光浅粉和灰白高光，会让面部与身体色差明显。',
  },
  olive: {
    profile: '肤色带自然灰绿调，低饱和中性色最显高级',
    colors: ['玫瑰棕', '灰粉色', '低饱和豆沙', '中性裸棕'],
    lip: ['玫瑰棕', '灰调豆沙', '中性红棕'],
    blush: ['灰粉色', '裸杏色', '玫瑰棕'],
    eye: ['灰棕色', '卡其棕', '低饱和玫瑰'],
    base: '选择中性或橄榄调底妆，避免粉调色号把肤色衬得发灰。',
    avoid: '荧光粉、明亮橘和过粉底妆，容易与肤色底调打架。',
  },
};

const styleRules = {
  commute: { title: '低饱和', finish: '自然柔雾', focus: '边界柔和、快速好上手', boost: '整体控制在同一暖度，妆面会更干净耐看。' },
  korean: { title: '韩系清透', finish: '轻薄水光', focus: '清透底妆与细腻光泽', boost: '减少重色块，用局部光泽营造“天生好皮肤”。' },
  sweet: { title: '蜜桃甜感', finish: '奶油柔光', focus: '圆润腮红与柔和唇色', boost: '把腮红位置稍微上移，能自然增加甜感与亲和力。' },
  soft: { title: '柔雾纯欲', finish: '柔雾微光', focus: '轻盈睫毛与水润唇妆', boost: '眼妆做减法，让唇颊的呼吸感成为重点。' },
  mood: { title: '红棕氛围感', finish: '柔焦哑光', focus: '色彩层次与整体呼应', boost: '眼唇选择一个重点加深，拍照更立体也不显脏。' },
  chinese: { title: '新中式红棕', finish: '细腻哑光', focus: '利落眉眼与克制红棕', boost: '减少大面积珠光，用干净线条增加精致感。' },
  western: { title: '高对比', finish: '高级缎光', focus: '面部轮廓与高显色度', boost: '修容少量多次，保留皮肤质感会比厚重遮盖更高级。' },
};

const scenarioRules = {
  daily: { title: '日常', reason: '简单快速、不容易出错，出门前十分钟也能完成', tip: '颜色少量叠加，保留一点原生肤质。' },
  commute: { title: '通勤', reason: '干净自然、持妆得体，适合上课和长时间办公', tip: '眼唇控制在低饱和范围，补妆也更方便。' },
  interview: { title: '面试', reason: '降低攻击性并提升精神感，近距离交流也自然可信', tip: '避开大颗闪片和边界明显的修容。' },
  date: { title: '约会', reason: '提升气色、柔和有亲和力，近距离看也细腻', tip: '唇妆可增加一点水润感，让整张脸更鲜活。' },
  party: { title: '聚会', reason: '适度增加显色度和记忆点，在室内灯光下依然有层次', tip: '重点色只放在眼睛或嘴唇其中一处。' },
  photo: { title: '出片', reason: '强化色彩和轮廓，镜头中更有氛围感与立体度', tip: '腮红比日常稍重一层，注意与眼影色系呼应。' },
  spring: { title: '春夏', reason: '妆感轻盈透气，色彩鲜活但不厚重', tip: '使用轻薄底妆，定妆集中在容易出油的区域。' },
  autumn: { title: '秋冬', reason: '色彩温暖有分量，搭配秋冬衣着更和谐', tip: '降低明度但别堆叠过多深色，避免妆面沉重。' },
};

const pick = (items, seed, offset = 0) => items[(seed + offset) % items.length];

export function buildRecommendation(selection, seed = 0) {
  const actualSkin = selection.skin === 'unsure' ? 'yellow-two' : selection.skin;
  const skin = toneRules[actualSkin];
  const style = styleRules[selection.style];
  const scenario = scenarioRules[selection.scenario];
  const skinName = skinTones.find((item) => item.id === actualSkin)?.name;
  const styleName = makeupStyles.find((item) => item.id === selection.style)?.name;
  const scenarioName = scenarios.find((item) => item.id === selection.scenario)?.name;
  const aiNote = selection.skin === 'unsure' ? 'AI 初步判断为黄二白 · ' : '';

  return {
    skinName,
    styleName,
    scenarioName,
    profile: `${aiNote}${skin.profile}。`,
    title: `${skinName.includes('黄') ? '黄皮' : skinName}友好${style.title}${scenario.title}妆`,
    colors: [...skin.colors.slice(seed % 2), ...skin.colors.slice(0, seed % 2)],
    reason: `你的肤色更适合${skin.colors.slice(0, 3).join('、')}这类颜色。结合${styleName}的${style.focus}，可以${scenario.reason}。${style.boost}`,
    cards: [
      { type: '口红', icon: 'lip', color: '#c86772', title: pick(skin.lip, seed), text: `优先选择${skin.lip.join('、')}，薄涂更日常，叠涂更显气色。` },
      { type: '腮红', icon: 'blush', color: '#e5a29a', title: pick(skin.blush, seed, 1), text: `${skin.blush.join('、')}都很友好，少量扫在面中会更柔和。` },
      { type: '眼影', icon: 'eye', color: '#a97869', title: pick(skin.eye, seed, 2), text: `用${skin.eye.join('、')}做渐层，保持边界干净，${scenario.tip}` },
      { type: '底妆', icon: 'base', color: '#d7b99f', title: style.finish, text: skin.base },
    ],
    avoid: skin.avoid,
  };
}
