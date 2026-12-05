// 断语版投影（0.90 M2）：只服务「依据版 / 断语版」切换与导出，不参与结构校验。
// 从 claims.js 拆出来是因为体积：总览块只用核心校验，chart 块才需要这里的投影。
import { confWord } from './claims.js';

// 整块豁免的类型：只装数值与数据格，没有「句子」可改。
// 这是覆盖率断言唯一的白名单口子，另设上限（≤ 块数的 30%）——
// 今天放 table、明天放 timeline，最后会把覆盖率吃掉一半，断言就成了摆设。
export const PLAIN_KEEP = Object.freeze(['stats', 'bars', 'kv', 'evidence', 'day']);
/**
 * 断语版需要改写的字段。定义在数据层、被断言层共用：
 * 谁缺了、谁照抄了依据版，都在这里一次说清，不靠「看起来没问题」。
 */
const PLAIN_FIELDS = {
  prose: [['plain', 'text']],
  note: [['plain', 'text']],
  list: [['plainTitle', 'title'], ['plainText', 'text']],
  timeline: [['plainTitle', 'title'], ['plainNote', 'note']],
  cols: [['plainText', 'text']],
  action: [['plain', 'text']],
  table: [['plainNote', 'note']],
};

/**
 * 断语版文风清洗（M2 文风闸）：只在断语版上跑，依据版一个字符不动。
 *   破折号：这一版是口语，破折号留着就是「解释癖」，一律换逗号；
 *   「多半」：对冲词，换「大多」；
 *   术语：只做最安全的两组同义替换（窄门→窄路、判词→结论），判断句式的改写不放这里，
 *   那是文案源头的事——正则改语气会把句子改坏。
 */
const PLAIN_SWAPS = [['窄门', '窄路'], ['判词', '结论'], ['多半', '大多']];
const tidyPlainString = (s) => {
  let t = String(s).replace(/——/g, '，').replace(/，{2,}/g, '，').replace(/，([。；！？])/g, '$1');
  for (const [a, b] of PLAIN_SWAPS) t = t.split(a).join(b);
  return t;
};
const tidyPlainDeep = (v) => {
  if (typeof v === 'string') return tidyPlainString(v);
  if (Array.isArray(v)) return v.map(tidyPlainDeep);
  if (v && typeof v === 'object') {
    for (const k of Object.keys(v)) v[k] = tidyPlainDeep(v[k]);
    return v;
  }
  return v;
};

/**
 * 找出这张版里「该改却没改」的位置。
 * 判据两条：字段缺失，或者字段与依据版逐字相同（说明写的时候直接复制了）。
 * table 只在有 note 时才要求改写——表体是数据格，不是句子。
 */
export function plainGaps(plate) {
  const gaps = [];
  const need = (path, plainV, canonV) => {
    if (!canonV) return;
    if (typeof plainV !== 'string' || !plainV.trim()) { gaps.push(`${path}·缺`); return; }
    if (plainV === canonV) gaps.push(`${path}·照抄`);
  };
  (plate && plate.blocks ? plate.blocks : []).forEach((b, i) => {
    if (b.plainDrop) return;
    const spec = PLAIN_FIELDS[b.t];
    if (!spec) return;
    if (b.t === 'table' && !b.note) return;
    if (b.t === 'list' || b.t === 'timeline' || b.t === 'cols') {
      (b.items || []).forEach((x, j) => {
        spec.forEach(([pv, cv]) => need(`${b.t}[${i}].${j}.${cv}`, x && x[pv], x && x[cv]));
      });
      return;
    }
    spec.forEach(([pv, cv]) => need(`${b.t}[${i}].${cv}`, b[pv], b[cv]));
  });
  need('plate.title', plate && plate.plainTitle, plate && plate.title);
  need('plate.lead', plate && plate.plainLead, plate && plate.lead);
  return gaps;
}

/**
 * 把一张版投影成断语版：纯函数，深拷贝后改，原版一格不动。
 * 只换表达：证据块整块不出、依据列表清空、置信度换档位词。
 * 推理结果（分数、窗口、排序）一个数都不动——那是两版必须相等的东西。
 */
export function applyEdition(plate, edition) {
  if (!plate || edition !== 'plain') return plate;
  const p = JSON.parse(JSON.stringify(plate));
  if (p.plainTitle) p.title = p.plainTitle;
  if (p.plainLead) p.lead = p.plainLead;
  if (p.plainRight) p.right = p.plainRight;
  p.edition = 'plain';
  p.blocks = (p.blocks || [])
    // 依据版靠表说话，断语版把表压成几句话：plainProse 是在断语版里顶替这张表的位置
    .map((b) => (b.plainDrop && typeof b.plainProse === 'string' ? { t: 'prose', text: b.plainProse, plain: b.plainProse } : b))
    .filter((b) => b.t !== 'evidence' && !b.plainDrop)
    .map((b) => {
      if (b.plainH) b.h = b.plainH;
      switch (b.t) {
        case 'prose':
        case 'note':
          if (b.plain) b.text = b.plain;
          break;
        case 'action':
          // 标题也要换：对策页的标题取自七件事，断语版不能留着「不是缺对象」这种依据口径
          if (b.plainTitle) b.title = b.plainTitle;
          if (b.plain) b.text = b.plain;
          if (Array.isArray(b.plainSteps) && b.plainSteps.length) b.steps = b.plainSteps;
          if (b.plainAvoid) b.avoid = b.plainAvoid;
          if (b.plainWatch) b.watch = b.plainWatch;
          delete b.ev;
          break;
        case 'list':
          b.items = (b.items || []).map((x) => {
            const o = { ...x };
            if (x && x.plainTitle) o.title = x.plainTitle;
            if (x && x.plainSub) o.sub = x.plainSub;
            if (x && x.plainText) o.text = x.plainText;
            delete o.ev;
            if (o.conf != null) { o.confShown = confWord(o.conf); delete o.conf; }
            return o;
          });
          break;
        case 'timeline': {
          const items = (b.items || []).map((x) => {
            const o = { ...x };
            if (x && x.plainTitle) o.title = x.plainTitle;
            if (x && x.plainNote) o.note = x.plainNote;
            if (o.conf != null) { o.confShown = confWord(o.conf); delete o.conf; }
            return o;
          });
          // 一页里八条都写「较稳」，等于没标记；只留真正不同的那一条
          const tally = {};
          items.forEach((x) => { if (x.confShown) tally[x.confShown] = (tally[x.confShown] || 0) + 1; });
          const keys = Object.keys(tally);
          if (keys.length <= 1) {
            items.forEach((x) => { delete x.confShown; });
          } else {
            const topKey = keys.sort((a, b) => tally[b] - tally[a])[0];
            if (tally[topKey] / items.length >= 0.8) {
              items.forEach((x) => { if (x.confShown === topKey) delete x.confShown; });
            }
          }
          b.items = items;
          break;
        }
        case 'stats':
          b.items = (b.items || []).map((x) => {
            if (!x) return x;
            const o = { ...x };
            if (x.plainK) o.k = x.plainK;
            if (x.plainN) o.n = x.plainN;
            if (x.plainV) o.v = x.plainV;
            return o;
          });
          break;
        case 'kv':
          // kv 的第三格是断语版取值：没有就沿用依据版
          b.items = (b.items || []).map((x) => (Array.isArray(x) && x[2] ? [x[0], x[2]] : x));
          break;
        case 'cols':
          b.items = (b.items || []).map((x) => {
            if (!x) return x;
            const o = { ...x };
            if (x.plainK) o.k = x.plainK;
            if (x.plainText) o.text = x.plainText;
            return o;
          });
          break;
        case 'table':
          if (b.plainNote) b.note = b.plainNote;
          // 列名本身带术语时（「触发 / 置信度」）也要换：只换格子，表头仍是行话，
          // 断语版一眼就能看出是硬投影
          if (Array.isArray(b.plainCols) && b.plainCols.length) b.cols = b.plainCols;
          if (Array.isArray(b.plainRows) && b.plainRows.length) b.rows = b.plainRows;
          break;
        default:
          break;
      }
      return b;
    });
  return tidyPlainDeep(p);
}

// 导出全部走上面的 `export const/function`：build-client 的 buildModule 逐条登记。
// 末尾不要再写 `export default {…}` 或 `export {…}`——前者被删成一行会留下悬空的 `};`，
// 后者与前面的 `export function` 重名，都会把分块打成语法错。
