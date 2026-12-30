// 黄历增强层（引擎端专用 · 不打包进浏览器客户端）
//
// 在 almanac.js 的基础上，补齐只有 Node 端才拿得到的三块：
//  1. 逐日吉神宜趋（getDayJiShen）与凶神宜忌（getDayXiongSha）
//  2. 彭祖百忌（getPengZuGan / getPengZuZhi）
// 节假日与民俗节日已经是 almanac.js 的纯查表能力，两端都有，不在这里重复算。
//
// 为什么单独一个模块：almanac.js 是纯 ESM 且零依赖，浏览器客户端分块要把它
// 原样打包，所以不能在里面 import lunar-javascript。这里做成 Node 工具端专用的
// 增强层，index.js 的 almanac 分派优先调它，失败时降级回原 almanac。
import lunarPkg from 'lunar-javascript/index.js';
import { buildAlmanac } from './almanac.js';

const { Solar } = lunarPkg;

/**
 * 黄历增强主函数：返回结构与 buildAlmanac 兼容，新增字段。
 * @param {{year:number, month:number, day:number}} input 公历日期（必须真实存在）
 */
export function buildAlmanacFull(input) {
  const base = buildAlmanac(input); // 通行简表口径 + 节假日/民俗节日（两端一致）
  const { year, month, day } = input;
  const lunar = Solar.fromYmd(year, month, day).getLunar();

  // 1) 逐日吉神凶煞
  const jiShen = lunar.getDayJiShen();
  const xiongSha = lunar.getDayXiongSha();

  // 2) 彭祖百忌（日干 + 日支两段）
  const pengZu = [
    lunar.getPengZuGan(),
    lunar.getPengZuZhi(),
  ].filter(Boolean);

  // 更新自述：把「未收录」改成「已收录」
  const meta = {
    ...base.meta,
    scope: '通行口径：宜忌按建除十二神简表，另叠加 lunar-javascript 同源逐日吉神宜趋 / 凶神宜忌 / 彭祖百忌；已收录值日十二神（黄道/黑道）、时辰吉凶、二十八宿、胎神、吉神方位、纳音、六合三合吉配、法定节假日与调休、民俗节日习俗',
  };

  // 在 sources 基础上补本层的数据来源署名
  const sources = [
    ...(base.sources || []),
    '逐日吉神宜趋 / 凶神宜忌 / 彭祖百忌：lunar-javascript（同源农历）',
  ];

  return {
    ...base,
    meta,
    sources,
    // 增强字段（空时保持 undefined，让调用方判断）
    jiShen: jiShen && jiShen.length ? jiShen : undefined,
    xiongSha: xiongSha && xiongSha.length ? xiongSha : undefined,
    pengZu: pengZu.length ? pengZu : undefined,
    enhanced: true,
  };
}