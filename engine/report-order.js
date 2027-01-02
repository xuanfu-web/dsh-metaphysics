// 解读分节的组织：哪些段是「主体阅读」，哪些段是「查证/口径」。
// 只做排序与标注，不改一个字、不删任何段——内容全在，只是不让人在读完主线前
// 先撞上十二段依据。界面按 kind 把这些段收进一个折叠区。
const METHOD = new Set(['caveats', 'limits', 'quant', 'checks', 'classics']);
// 八字主体段：先讲盘面与取舍，末尾才是各派细节
const BAZI_MAIN = ['framework', 'portrait', 'reasoning', 'yongshen', 'tactics', 'timeline', 'years', 'suiyun', 'advice', 'cross'];
const ZW_MAIN = ['identity', 'palaces', 'pattern-good', 'sihua', 'advice', 'reasoning', 'timeline'];
// 依据与细节：跟在主体之后，各自可折叠
const DETAIL = ['renyuan', 'climate', 'qiongtong', 'palaces', 'geju', 'bingyao', 'xianshen', 'structure', 'anhe', 'hehua', 'caiku', 'balance', 'shensha', 'fly', 'flyComposite', 'flow', 'pattern-bad'].filter((k) => k !== 'cross');

/** 只调整顺序与 kind，返回新数组；不认识的段保持原位不动。 */
export function orderSections(system, sections) {
  if (!Array.isArray(sections) || !sections.length) return sections || [];
  const main = system === 'ziwei' ? ZW_MAIN : system === 'bazi' ? BAZI_MAIN : null;
  if (!main) return sections;
  const rank = (k) => {
    if (main.includes(k)) return [0, main.indexOf(k)];
    if (DETAIL.includes(k)) return [1, DETAIL.indexOf(k)];
    return [2, 0];
  };
  return sections
    .map((s, i) => ({ s, i, r: rank(s.key) }))
    .sort((a, b) => (a.r[0] - b.r[0]) || (a.r[1] - b.r[1]) || (a.i - b.i))
    .map(({ s }) => (s.main
      ? Object.assign({}, s, { kind: undefined })
      : METHOD.has(s.key)
        ? (s.kind === 'method' ? s : { ...s, kind: 'method' })
        : s));
}
