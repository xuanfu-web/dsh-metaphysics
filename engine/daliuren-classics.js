// 大六壬经占：只取《黄帝金匮玉衡经》里能由盘面直接验算的条目。
// 不把需要来人身份、具体所问之事、神将互克细目的条文硬塞进通用结果。
// 文义以所据 PDF（低调的廉价艺术家整理本）PAGE 8–15 为准。

const ZHI_WUXING = {
  子: '水', 丑: '土', 寅: '木', 卯: '木', 辰: '土', 巳: '火',
  午: '火', 未: '土', 申: '金', 酉: '金', 戌: '土', 亥: '水',
};
const GAN_WUXING = {
  甲: '木', 乙: '木', 丙: '火', 丁: '火', 戊: '土',
  己: '土', 庚: '金', 辛: '金', 壬: '水', 癸: '水',
};

// 五行相生、相克（键生/克值）
const SHENG = { 金: '水', 水: '木', 木: '火', 火: '土', 土: '金' };
const KE = { 金: '木', 木: '土', 土: '水', 水: '火', 火: '金' };
// 反查「谁克我」
const KE_ME = { 木: '金', 火: '水', 土: '木', 金: '火', 水: '土' };
const STEMS = { 木: '甲乙', 火: '丙丁', 土: '戊己', 金: '庚辛', 水: '壬癸' };
const BRANCHES = { 木: '寅卯', 火: '巳午', 土: '辰戌丑未', 金: '申酉', 水: '子亥' };

// 节气月建：以“节”换月，不用农历初一。前一节与其中气之间同属一月，
// 所以十二节、十二中气都要有落点（引擎给的是最近一个节气，可能是中气）。
const TERM_MONTH = {
  立春: '寅', 雨水: '寅', 惊蛰: '卯', 春分: '卯', 清明: '辰', 谷雨: '辰',
  立夏: '巳', 小满: '巳', 芒种: '午', 夏至: '午', 小暑: '未', 大暑: '未',
  立秋: '申', 处暑: '申', 白露: '酉', 秋分: '酉', 寒露: '戌', 霜降: '戌',
  立冬: '亥', 小雪: '亥', 大雪: '子', 冬至: '子', 小寒: '丑', 大寒: '丑',
};

// 四时旺相休囚死：当令者旺，我生者相，生我者休，克我者囚，我克者死。
// 辰戌丑未为四季土旺之月，单列一行。
const SEASON_QI = {
  春: { 旺: '木', 相: '火', 休: '水', 囚: '金', 死: '土' },
  夏: { 旺: '火', 相: '土', 休: '木', 囚: '水', 死: '金' },
  秋: { 旺: '金', 相: '水', 休: '土', 囚: '火', 死: '木' },
  冬: { 旺: '水', 相: '木', 休: '金', 囚: '土', 死: '火' },
  四季: { 旺: '土', 相: '金', 休: '火', 囚: '木', 死: '水' },
};
const SEASON_BY_MONTH = {
  寅: '春', 卯: '春', 辰: '春', 巳: '夏', 午: '夏', 未: '夏',
  申: '秋', 酉: '秋', 戌: '秋', 亥: '冬', 子: '冬', 丑: '冬',
};

// 金匮章第一经发用取象（只说初传五行落到哪类事，不以一五行定全盘吉凶）
const IMAGERY = {
  金: { clause: '得金，言钱、兵', hint: '钱粮、兵革、金铁之器', tone: '中' },
  木: { clause: '得木，忧折伤', hint: '折伤、木器、生发之事', tone: '忧' },
  火: { clause: '得火，忧口舌', hint: '口舌、文书、炎上之事', tone: '忧' },
  土: { clause: '得土，言斗讼', hint: '田土、争讼、阻隔之事', tone: '中' },
  水: { clause: '得水，言逃亡、淫泆', hint: '流动、逃亡、暗昧之事', tone: '忧' },
};

// 玉衡章第六经「三言比」：说的是三传同归一个三合类局，并非任意三个同五行支。
const SANHE_GROUPS = {
  水局: ['申', '子', '辰'],
  木局: ['亥', '卯', '未'],
  火局: ['寅', '午', '戌'],
  金局: ['巳', '酉', '丑'],
};

const YANG_ZHI = ['子', '寅', '辰', '午', '申', '戌'];
export function monthBranchOf(termName) {
  return TERM_MONTH[termName] ?? null;
}

export function seasonOfMonth(monthZhi) {
  const season = SEASON_BY_MONTH[monthZhi] ?? null;
  if (!season) return null;
  // 土寄旺于四季：辰未戌丑月以土为旺；但春月仍须先判为春，再落土旺。
  const seasonKey = ['辰', '未', '戌', '丑'].includes(monthZhi) ? '四季' : season;
  return { season, seasonKey, table: SEASON_QI[seasonKey] };
}

export function qiOfElement(element, table) {
  for (const k of ['旺', '相', '休', '囚', '死']) if (table[k] === element) return k;
  return null;
}

/**
 * 从已排好的六壬盘提取经占。
 * @param {object} r buildDaliuren 的结果
 */
export function analyzeDaliurenClassics(r) {
  const chu = r?.sanChuan?.chu;
  if (!chu || !chu.zhi) return null;
  const yongEl = ZHI_WUXING[chu.zhi];
  if (!yongEl) return null;

  const monthZhi = monthBranchOf(r.jieqi?.name);
  const seasonInfo = monthZhi ? seasonOfMonth(monthZhi) : null;
  let qi = null;
  if (seasonInfo) {
    const level = qiOfElement(yongEl, seasonInfo.table);
    const seasonLabel = seasonInfo.seasonKey === '四季' ? '四季土旺' : `${seasonInfo.season}月`;
    qi = {
      season: seasonInfo.season,
      seasonKey: seasonInfo.seasonKey,
      monthZhi,
      element: yongEl,
      level,
      label: `${monthZhi}月属${seasonLabel} · 初传${yongEl}为${level}气`,
      text: `初传${chu.zhi}属${yongEl}，${seasonLabel}里${yongEl}居「${level}」。四时之气只示盛衰，不单凭这一项定吉凶。`,
    };
  }

  const im = IMAGERY[yongEl];
  const imagery = {
    element: yongEl,
    clause: im.clause,
    hint: im.hint,
    text: `初传${chu.zhi}属${yongEl}，经曰「${im.clause}」。${im.hint}。`,
  };

  // 顺逆：只在一课直取（贼克／比用／涉害）时成立，且以实际出发关系的下贼上优先。
  let relation = null;
  const geName = r.geJu?.name;
  if (['贼克', '比用', '涉害'].includes(geName) && Array.isArray(r.siKe)) {
    const hits = r.siKe.filter((k) => k.shang === chu.zhi);
    const hit = hits.find((k) => k.relation === '下贼上') || hits.find((k) => k.relation === '上克下');
    if (hit) {
      const isXia = hit.relation === '下贼上';
      const lesson = Number(hit.position);
      const lessonName = Number.isInteger(lesson) && lesson >= 1 && lesson <= 4 ? `${['一', '二', '三', '四'][lesson - 1]}课` : '';
      relation = {
        kind: hit.relation,
        order: isXia ? '逆' : '顺',
        label: `${hit.relation} · ${isXia ? '逆' : '顺'}`,
        text: isXia
          ? `${lessonName}下神${hit.xia}、上神${hit.shang}，为下贼上，逆取。经曰「下克上为逆，忧深在内难解」，又曰「忧男子，病己身」。`
          : `${lessonName}下神${hit.xia}、上神${hit.shang}，为上克下，顺取。经曰「上克下为顺，忧浅在外易解」，又曰「忧女子，亡命他人」。`,
      };
    }
  }

  // 吉凶期：用所生为吉期，所畏（克用）为凶期；经以功曹木用喜丙丁、凶庚辛为例。
  const joyEl = SHENG[yongEl];
  const foeEl = KE_ME[yongEl];
  const timing = {
    joy: { element: joyEl, stems: STEMS[joyEl], branches: BRANCHES[joyEl] },
    foe: { element: foeEl, stems: STEMS[foeEl], branches: BRANCHES[foeEl] },
    text: `以用所生为吉期、所畏为凶期：${yongEl}用喜在${STEMS[joyEl]}（${joyEl}），凶在${STEMS[foeEl]}（${foeEl}）。`,
  };

  const signals = [];
  const tri = ['chu', 'zhong', 'mo'].map((k) => r.sanChuan?.[k]?.zhi).filter(Boolean);
  if (tri.length === 3) {
    for (const [groupName, group] of Object.entries(SANHE_GROUPS)) {
      if (new Set(group).size === 3 && group.every((z) => tri.includes(z))) {
        signals.push({
          id: 'san-yan-bi',
          tone: 'caution',
          name: '三言比',
          text: `三传 ${tri.join('、')} 同属${groupName}。玉衡章第六经以三传自比同类为“三言比”，谓其类象为“淫邪之心，事将危败”；这只是经中取象，须合所问之事看。`,
        });
        break;
      }
    }
  }

  const dayGan = String(r.dayGanZhi || '')[0];
  const dayEl = GAN_WUXING[dayGan];
  const hourEl = ZHI_WUXING[r.hourZhi];
  if (dayEl && hourEl && KE[hourEl] === dayEl) {
    const useAlso = KE[yongEl] === dayEl;
    signals.push(useAlso ? {
      id: 'shi-yong-ke-ri',
      tone: 'caution',
      name: '时用俱克日',
      text: `时支${r.hourZhi}（${hourEl}）克日干${dayGan}（${dayEl}），初传${chu.zhi}（${yongEl}）又同克日干。玉衡章第五经把“时克其日，用又助之”列为天罡四张之象，谓此时举事受阻，宜先解其所克。`,
    } : {
      id: 'shi-ke-ri',
      tone: 'info',
      name: '时克日',
      text: `时支${r.hourZhi}（${hourEl}）克日干${dayGan}（${dayEl}）；初传未同克日干，玉衡章第五经的“用又助之”这一层不见。`,
    });
  }

  // 用起阳辰／阴辰：经以初传落阳支忧在他人、落阴支忧在己身。作为轻量提示，不替代全课判断。
  const isYang = YANG_ZHI.includes(chu.zhi);
  signals.push({
    id: 'yong-yin-yang',
    tone: 'info',
    name: isYang ? '用起阳辰' : '用起阴辰',
    text: isYang
      ? `初传${chu.zhi}为阳支。金匮章第一经曰“用起阳辰，忧事废他人”，象偏在外、在他人。`
      : `初传${chu.zhi}为阴支。金匮章第一经曰“忧起己身”，象偏在内、在自身。`,
  });

  return {
    source: '《黄帝金匮玉衡经》',
    chapters: ['金匮章第一经', '金匮章第二经', '玉衡章第五经', '玉衡章第六经'],
    yong: { zhi: chu.zhi, element: yongEl, isYang },
    qi,
    imagery,
    relation,
    timing,
    signals,
    note: '经文取象只作读盘的一条线索；需所问之事、来人身份、应期支干细目的条文未作自动断语。',
  };
}
