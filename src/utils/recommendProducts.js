const CATEGORY_ORDER = ['lipstick', 'blush', 'eyeshadow', 'foundation'];

const skinNames = {
  'cool-fair': '冷白皮',
  'warm-fair': '暖白皮',
  'yellow-one': '黄一白',
  'yellow-two': '黄二白',
  'deep-yellow': '黑黄皮',
  olive: '橄榄皮',
  unsure: '黄二白',
};

const styleTerms = {
  commute: ['日常通勤妆', '通勤妆', '日常妆', '低饱和妆容', '新手底妆', '学生党妆容'],
  korean: ['韩系清透妆', '日常妆', '低饱和妆容'],
  sweet: ['甜妹妆', '约会妆', '日常妆'],
  soft: ['约会妆', '韩系清透妆', '日常妆', '高级感妆容'],
  mood: ['氛围感妆容', '拍照妆容', '秋冬妆容', '复古妆'],
  chinese: ['新中式妆容', '复古妆', '重要场合妆容'],
  western: ['欧美感妆容', '拍照妆容', '持妆需求强的妆容', '重要场合妆容'],
};

const scenarioTerms = {
  daily: ['日常', '日常出门', '上课'],
  commute: ['上课', '通勤', '上班', '日常出门', '长时间外出'],
  interview: ['面试', '上班', '正式场合', '通勤'],
  date: ['约会', '日常', '拍照'],
  party: ['聚会', '拍照', '正式场合', '长时间外出'],
  photo: ['拍照', '聚会', '正式场合'],
  spring: ['日常', '约会', '拍照'],
  autumn: ['秋冬日常', '秋冬妆容', '约会', '聚会', '拍照'],
};

const keywordTerms = {
  commute: ['奶茶色', '低饱和', '通勤', '新手', '日常', '自然'],
  korean: ['清透', '奶茶棕', '玫瑰棕', '柔光', '自然'],
  sweet: ['蜜桃粉', '甜妹', '少女感', '温柔感', '提升气色'],
  soft: ['温柔感', '自然光泽', '柔光肌', '玫瑰'],
  mood: ['红棕色', '秋冬氛围', '拍照出片', '暖棕'],
  chinese: ['新中式', '经典红唇', '红棕色', '复古感'],
  western: ['持妆', '拍照友好', '经典红唇', '暖棕眼影'],
};

const skinKeywordTerms = {
  'cool-fair': ['蓝调', '粉棕', '玫瑰'],
  'warm-fair': ['蜜桃', '奶茶', '暖棕', '柔光'],
  'yellow-one': ['奶茶', '豆沙', '黄皮友好', '暖棕'],
  'yellow-two': ['奶茶', '豆沙', '黄皮友好', '红棕', '自然'],
  'deep-yellow': ['红棕', '焦糖', '多色号', '暖棕'],
  olive: ['玫瑰棕', '奶茶棕', '低饱和', '自然肤色'],
  unsure: ['奶茶', '豆沙', '自然', '新手'],
};

const scenarioKeywordTerms = {
  daily: ['日常', '自然', '新手'],
  commute: ['通勤', '低饱和', '自然', '持妆'],
  interview: ['通勤', '自然', '精致', '低饱和'],
  date: ['约会', '温柔', '提升气色', '柔光'],
  party: ['聚会', '持妆', '显气色', '拍照'],
  photo: ['拍照', '出片', '持妆', '显气色'],
  spring: ['清透', '蜜桃', '自然光泽', '少女感'],
  autumn: ['秋冬', '红棕', '暖棕', '玫瑰棕'],
};

function includesAny(source, targets) {
  return targets.some((target) => source.includes(target));
}

function scoreProduct(product, selections) {
  const skin = skinNames[selections.skin];
  const styles = styleTerms[selections.style] || [];
  const scenarios = scenarioTerms[selections.scenario] || [];
  const keywords = [
    ...(keywordTerms[selections.style] || []),
    ...(skinKeywordTerms[selections.skin] || []),
    ...(scenarioKeywordTerms[selections.scenario] || []),
  ];
  let score = 0;

  if (product.suitableSkinTone.includes(skin)) score += 3;
  if (includesAny(product.suitableStyle, styles)) score += 2;
  if (includesAny(product.suitableScenario, scenarios)) score += 2;

  const searchable = [
    ...product.tags,
    product.colorFamily,
    product.finish,
    product.reason,
  ].join(' ');
  if (keywords.some((keyword) => searchable.includes(keyword))) score += 1;

  return score;
}

export function getRecommendedProducts(userSelections, productList) {
  return CATEGORY_ORDER.reduce((groups, category) => {
    const categoryProducts = productList
      .filter((product) => product.category === category)
      .map((product, index) => ({
        ...product,
        matchScore: scoreProduct(product, userSelections),
        _order: index,
      }))
      .sort((a, b) => b.matchScore - a.matchScore || a._order - b._order);

    const matched = categoryProducts.filter((product) => product.matchScore > 0);
    const selected = (matched.length ? matched : categoryProducts).slice(0, 2);
    groups[category] = selected.map(({ _order, ...product }) => product);
    return groups;
  }, {});
}
