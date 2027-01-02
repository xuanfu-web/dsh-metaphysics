// 问题聚焦：从用户的一句话里认出「问的是哪个方向」「问法属于哪一类」。
//
// 以前 direction 只认下拉框，默认「综合」——问「这次面试能不能过」也落到综合，
// 结果五个维度照排，感情健康和面试无关也照样整段输出，问题只在抬头复读一遍。
// 这里把「读问题」这一步补上，纯关键词、纯本地、可预期：
//   · inferDirection(question)   → wealth / career / love / health / study / travel / null
//   · questionType(question)     → yesno / choice / timing / open
//   · effectiveDirection(dir, q) → 显式方向优先；留空（auto）才按问题推断
//
// 认不准（两向打平、没有命中）一律回 null，由调用方退回 general，不硬猜。

export const DIRECTION_KEYS = ['general', 'wealth', 'career', 'love', 'health', 'study', 'travel'];

// 词表按「越长越具体越重」计分：命中一个词得 (字数 + 1) 分。
// 「面试」比「工作」更具体，但同向累加，不会互相抢。
const DIR_WORDS = {
  career: [
    '面试', '工作', '事业', '职业', '升职', '晋升', '加薪', '跳槽', '换工作', '求职', '录用',
    '入职', '转行', '创业', '岗位', '考核', '裁员', '离职', '辞职', '调岗', '试用期', '编制',
    '职场', '老板', '上司', '同事', 'offer', '实习', '升迁', '竞聘', '职称', '项目',
    '找工作', '就业', '换个工作', '换一份工作', '职业方向', '发展方向', '去哪发展', '去哪里发展',
    '去哪个方向', '去哪个城市', '去哪座城市', '行业', '赛道',
  ],
  wealth: [
    '财运', '钱', '收入', '赚钱', '发财', '投资', '理财', '股票', '基金', '买房', '卖房',
    '债务', '欠款', '回款', '生意', '盈利', '亏', '借钱', '还款', '贷款', '收益', '资金',
    '分红', '涨', '跌', '房子', '资产', '盈利', '赚钱', '工资', '奖金', '报酬',
  ],
  love: [
    '感情', '爱情', '恋爱', '对象', '男朋友', '女朋友', '男友', '女友', '结婚', '婚姻',
    '复合', '分手', '表白', '暗恋', '相亲', '桃花', '伴侣', '老公', '老婆', '前任',
    '缘分', '暧昧', '离婚', '喜欢', '追求', '相处', '恋人', '异地恋', '婚期', '订婚',
    '这个人合适', '这个人合不合适', '这个人合适不合适', '这个人靠谱', '这个人靠不靠谱',
    '他适合我', '她适合我', '他合适吗', '她合适吗', '他靠不靠谱', '她靠不靠谱',
    '我和他合适', '我和她合适', '我跟他合适', '我跟她合适', '我们合适', '我们合不合适',
    '我们合适吗', '我们还有可能', '有没有可能在一起', '在一起合适', '我跟他能成', '我和他能成',
  ],
  health: [
    '健康', '身体', '病', '医院', '体检', '失眠', '怀孕', '手术', '吃药', '康复', '疼',
    '头晕', '发烧', '感冒', '抑郁', '焦虑', '备孕', '生育', '血压', '心脏', '肠胃', '睡眠',
    '复查', '住院', '药', '恢复', '精神', '症状',
  ],
  study: [
    '学业', '学习', '考试', '考研', '高考', '中考', '成绩', '录取', '升学', '论文', '毕业',
    '留学', '考公', '考编', '雅思', '托福', '四六级', '上岸', '复试', '初试', '研究生',
    '博士', '硕士', '升学', '择校', '保研', '成绩单', '分数线', '题库', '复习',
  ],
  travel: [
    '出行', '旅行', '旅游', '出差', '搬家', '移民', '签证', '航班', '行程', '远行',
    '外出', '机票', '自驾', '火车', '高铁', '旅途', '迁徙', '移居', '出国', '返乡',
  ],
};

/** 给问题定方向。返回方向 key；认不准返回 null（由调用方回退 general）。 */
export function inferDirection(question) {
  const q = String(question == null ? '' : question).trim();
  if (!q) return null;
  const lower = q.toLowerCase();
  const hits = [];
  for (const key of Object.keys(DIR_WORDS)) {
    let score = 0;
    const matched = [];
    for (const w of DIR_WORDS[key]) {
      if (lower.includes(w)) { score += w.length + 1; matched.push(w); }
    }
    if (score > 0) hits.push({ key, score, matched });
  }
  if (!hits.length) return null;
  hits.sort((a, b) => b.score - a.score);
  // 两向同分：问题里确实两件事都问了，不替用户选，退回 general
  if (hits.length > 1 && hits[0].score === hits[1].score) return null;
  return hits[0].key;
}

/** 问句类型：是非 / 二选一 / 问时间 / 开放式。 */
export function questionType(question) {
  const q = String(question == null ? '' : question).trim();
  if (!q) return 'open';
  // 选择：A 还是 B、选哪个、哪一个好
  if (/还是/.test(q) || /选哪|挑哪|哪个好|哪一种好|哪条路|哪个方向|哪一行|哪个行业|哪座城市|哪个城市|去哪(?:里|儿)?(?:发展|工作|定居)|哪位更|哪个更|哪一个更|谁更/.test(q)) return 'choice';
  // 时点：什么时候、多久、哪天
  if (/什么时候|何时|多久|几时|哪一天|哪天|几月|几年|多少天|多少个月|多长时间|多快|还要等/.test(q)) return 'timing';
  // 是非：能不能、是否、会不会、（句末）吗
  if (/能不能|可不可以|能否|是否|会不会|有没有|是不是|该不该|要不要|行不行|成不成|适合吗|能成吗|能过吗|能考上吗|会成吗|会过吗|真的吗|值得吗|有必要吗|算不算|合适不合适|合不合适|适不适合|靠不靠谱|配不配|般不般配|值不值|好不好|对不对|处不处得来|旺不旺|顺不顺|能不能成/.test(q)) return 'yesno';
  if (/[^什怎哪什].吗\s*[？?。!！]*$/.test(q)) return 'yesno';
  return 'open';
}

/**
 * 实际生效的方向：显式给了七向之一就用它；留空/auto 才按问题推断。
 * 注意「general」是用户明确选了综合，不等于 auto，不要覆盖。
 */
export function effectiveDirection(direction, question) {
  const d = typeof direction === 'string' ? direction.trim() : '';
  if (d && d !== 'auto' && DIRECTION_KEYS.includes(d)) return d;
  return inferDirection(question) || 'general';
}
