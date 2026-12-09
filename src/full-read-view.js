// 全解（页面内）渲染层：把 buildFullRead() 的结构按「版」排成一册可滚动的报告。
// 只读 fullRead 数据，不碰引擎；样式全部走 panel-kit 的主题变量，深浅两套自动跟随。
(function () {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const CSS = `
.mp-fr{margin:14px 0 6px;border-top:1px solid var(--hair);padding-top:18px}
.mp-fr-head{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:4px}
.mp-fr-head b{font:600 15px/1.3 "Songti SC","SimSun",serif;color:var(--ink);letter-spacing:.04em}
.mp-fr-head span{font-size:11.5px;color:var(--faint)}
.mp-fr-head i{margin-left:auto;font-style:normal;font-size:11px;color:var(--faint);letter-spacing:.08em}
.mp-fr-note-top{font-size:11.5px;color:var(--muted);margin:0 0 10px}
.mp-fr-fold{margin:20px 0 0;border-top:1px solid var(--hair);padding-top:14px}
.mp-fr-fold>summary{cursor:pointer;font-size:12px;letter-spacing:.04em;color:var(--muted);list-style:none}
.mp-fr-fold>summary::-webkit-details-marker{display:none}
.mp-fr-fold>summary::before{content:"▸ ";color:var(--faint)}
.mp-fr-fold[open]>summary::before{content:"▾ "}
.mp-fr-fold[open]>summary{margin-bottom:12px}
.mp-fr-plate{padding:22px 0 18px;border-top:1px solid var(--hair)}
.mp-fr-plate:first-of-type{border-top:0;padding-top:8px}
.mp-fr-ph{display:flex;align-items:baseline;gap:8px;font-size:10.5px;letter-spacing:.16em;color:var(--faint);text-transform:uppercase}
.mp-fr-ph b{font:600 13px/1 "Songti SC","SimSun",serif;letter-spacing:.06em;color:var(--quan);text-transform:none}
.mp-fr-ph em{margin-left:auto;font-style:normal;letter-spacing:.04em;font-size:10.5px;color:var(--faint)}
.mp-fr-title{font:600 22px/1.35 "Songti SC","SimSun",serif;color:var(--ink);margin:8px 0 6px;letter-spacing:.02em}
.mp-fr-lead{font-size:13px;line-height:1.95;color:var(--ink2);max-width:54em;margin:0 0 14px}
.mp-fr-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0 16px}
.mp-fr-stat{border:1px solid var(--hair);background:var(--band);padding:10px 12px;border-radius:8px}
.mp-fr-stat k{display:block;font-size:10.5px;letter-spacing:.12em;color:var(--faint)}
.mp-fr-stat v{display:block;font:600 24px/1.15 "Songti SC","SimSun",serif;color:var(--ink);margin:2px 0 0}
.mp-fr-stat v small{font-size:11px;font-weight:400;color:var(--muted);margin-left:5px;letter-spacing:0}
.mp-fr-stat p{margin:5px 0 0;font-size:11px;line-height:1.6;color:var(--muted)}
.mp-fr-cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 22px;margin:14px 0 4px}
.mp-fr-col k{display:block;font-size:10.5px;letter-spacing:.1em;color:var(--faint);margin-bottom:3px}
.mp-fr-col b{display:block;font:600 14px/1.5 "Songti SC","SimSun",serif;color:var(--ink);margin-bottom:2px}
.mp-fr-col p{margin:0;font-size:12.5px;line-height:1.85;color:var(--ink2);text-align:left;max-width:54em}
.mp-fr-sec{margin:16px 0 4px}
.mp-fr-sec h4{margin:0 0 4px;font:600 12.5px/1.5 "Songti SC","SimSun",serif;color:var(--quan);letter-spacing:.06em}
.mp-fr-sec p{margin:0;font-size:12.5px;line-height:1.9;color:var(--ink2);max-width:54em}
.mp-fr-tbl{overflow-x:auto;margin:10px 0 4px;border:1px solid var(--hair);border-radius:8px}
.mp-fr-tbl table{width:100%;border-collapse:collapse;font-size:11.5px;min-width:520px}
.mp-fr-tbl caption{text-align:left;font:600 12.5px/1.5 "Songti SC","SimSun",serif;color:var(--quan);padding:9px 12px 6px;background:var(--band);border-bottom:1px solid var(--hair)}
.mp-fr-tbl th{text-align:left;font-weight:600;color:var(--label);font-size:10.5px;letter-spacing:.06em;padding:6px 10px;border-bottom:1px solid var(--hair);white-space:nowrap}
.mp-fr-tbl td{padding:6px 10px;border-bottom:1px solid var(--hair);color:var(--ink2);vertical-align:top;line-height:1.65}
.mp-fr-tbl tr:last-child td{border-bottom:0}
.mp-fr-tbl td:first-child{white-space:nowrap;color:var(--ink)}
.mp-fr-tblnote{margin:5px 0 0;font-size:11px;line-height:1.7;color:var(--faint)}
.mp-fr-list{margin:6px 0 0}
.mp-fr-item{padding:13px 0 12px;border-top:1px solid var(--hair)}
.mp-fr-item:first-child{border-top:0}
.mp-fr-item-h{display:flex;align-items:baseline;gap:9px;flex-wrap:wrap}
.mp-fr-p{font:600 11px/1 "Songti SC","SimSun",serif;color:var(--quan);letter-spacing:.08em;min-width:22px}
.mp-fr-item-h b{font:600 15px/1.45 "Songti SC","SimSun",serif;color:var(--ink);letter-spacing:.02em}
.mp-fr-item-h span{font-size:11.5px;color:var(--muted)}
.mp-fr-conf{margin-left:auto;display:flex;align-items:center;gap:6px;font-size:10.5px;color:var(--faint)}
.mp-fr-bar{width:54px;height:3px;background:var(--hair);border-radius:2px;overflow:hidden}
.mp-fr-bar i{display:block;height:100%;background:var(--quan);border-radius:2px}
.mp-fr-item p{margin:5px 0 0;font-size:12.5px;line-height:1.9;color:var(--ink2);max-width:54em}
.mp-fr-ev{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px}
.mp-fr-ev span{font-size:10.5px;color:var(--muted);border:1px solid var(--hair);background:var(--band);border-radius:999px;padding:1px 7px}
.mp-fr-ev em{font-style:normal;font-size:10.5px;color:var(--faint);margin-right:2px}
.mp-fr-tl{margin:6px 0 0;position:relative}
.mp-fr-tl::before{content:"";position:absolute;left:52px;top:6px;bottom:6px;width:1px;background:var(--hair)}
.mp-fr-tlrow{display:grid;grid-template-columns:46px 14px minmax(0,1fr);gap:0 10px;padding:7px 0;position:relative}
.mp-fr-tlyear{text-align:right;font:600 12px/1.5 "Songti SC","SimSun",serif;color:var(--ink);font-variant-numeric:tabular-nums}
.mp-fr-tlyear small{display:block;font-weight:400;font-size:10px;color:var(--faint)}
.mp-fr-tldot{position:relative}
.mp-fr-tldot::before{content:"";position:absolute;left:3px;top:6px;width:7px;height:7px;border-radius:50%;background:var(--card);border:1.5px solid var(--quan)}
.mp-fr-tlbody b{font-size:12.5px;color:var(--ink);font-weight:600;margin-right:6px}
.mp-fr-tlbody em{font-style:normal;font-size:10.5px;color:var(--faint);margin-left:4px}
.mp-fr-tlbody p{margin:2px 0 0;font-size:11.5px;line-height:1.75;color:var(--muted)}
.mp-fr-bars{position:relative;display:flex;align-items:flex-end;gap:6px;height:96px;margin:14px 0 4px;padding:0 2px}
.mp-fr-bars::before{content:"";position:absolute;left:2px;right:2px;top:50%;height:1px;background:var(--hair)}
.mp-fr-bcol{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%;gap:4px}
.mp-fr-bcol i{display:block;width:100%;max-width:26px;border-radius:3px 3px 0 0;background:var(--quan);opacity:.85}
.mp-fr-bcol i.neg{background:var(--red);opacity:.7;border-radius:0 0 3px 3px}
.mp-fr-bcol span{font-size:10.5px;color:var(--faint);letter-spacing:.02em}
.mp-fr-bwrap{display:flex;flex-direction:column;justify-content:flex-end;height:100%;width:100%;align-items:center}
.mp-fr-bpos{display:flex;align-items:flex-end;height:50%;width:100%;justify-content:center}
.mp-fr-bneg{display:flex;align-items:flex-start;height:50%;width:100%;justify-content:center}
.mp-fr-kv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 20px;margin:10px 0}
.mp-fr-kvi{display:flex;gap:8px;font-size:11.5px;line-height:1.7;color:var(--ink2);border-bottom:1px dotted var(--hair);padding-bottom:5px}
.mp-fr-kvi b{color:var(--label);font-weight:600;white-space:nowrap}
.mp-fr-action{margin:10px 0;padding:12px 14px;border-left:2px solid var(--quan);background:var(--band);border-radius:0 8px 8px 0}
.mp-fr-action b{font:600 13px/1.5 "Songti SC","SimSun",serif;color:var(--ink)}
.mp-fr-action em{font-style:normal;font-size:10.5px;color:var(--faint);margin-left:8px}
.mp-fr-action p{margin:4px 0 0;font-size:12px;line-height:1.85;color:var(--ink2)}
.mp-fr-steps{margin-top:6px;padding-left:18px;font-size:11.8px;line-height:1.85;color:var(--ink2)}
.mp-fr-avoid,.mp-fr-watch{margin-top:5px;font-size:11.3px;line-height:1.7;color:var(--faint)}
.mp-fr-avoid i,.mp-fr-watch i{font-style:normal;color:var(--quan);margin-right:6px}
.mp-fr-note{font-size:11px;line-height:1.8;color:var(--faint);border-left:1px solid var(--hair);padding-left:10px;margin:12px 0 2px;max-width:62em}
.mp-fr-ebox{margin:12px 0 2px;padding:9px 11px;border:1px solid var(--hair);background:var(--band);border-radius:8px}
.mp-fr-ebox>b{display:block;font-size:10px;letter-spacing:.12em;color:var(--quan);margin-bottom:6px}
.mp-fr-ebox span{display:inline-block;font-size:10.5px;line-height:1.6;color:var(--muted);border:1px solid var(--hair);background:var(--card);border-radius:999px;padding:1px 7px;margin:0 4px 4px 0}
.mp-fr-fold{margin:16px 0 0;border-top:1px solid var(--hair);padding-top:10px}
.mp-fr-fold summary{cursor:pointer;font-size:11.5px;color:var(--muted);letter-spacing:.04em}
.mp-fr-fold[open] summary{margin-bottom:8px}
@media (max-width:720px){
  .mp-fr-stats{grid-template-columns:1fr}
  .mp-fr-cols{grid-template-columns:1fr;gap:12px}
  .mp-fr-kv{grid-template-columns:1fr}
  .mp-fr-title{font-size:19px}
  .mp-fr-tl::before{left:44px}
  .mp-fr-tlrow{grid-template-columns:38px 12px minmax(0,1fr);gap:0 8px}
  .mp-fr-bars{gap:3px}
  /* 窄屏表格改「一条一块」：五列横排只会把「这一年」挤到屏幕外 */
  .mp-fr-tbl{border:0;border-radius:0;overflow:visible}
  .mp-fr-tbl table{min-width:0;font-size:12px}
  .mp-fr-tbl caption{padding:8px 0 6px;background:none}
  .mp-fr-tbl thead{display:none}
  .mp-fr-tbl tbody,.mp-fr-tbl tr,.mp-fr-tbl td{display:block}
  .mp-fr-tbl tr{border-bottom:1px solid var(--hair);padding:6px 0}
  .mp-fr-tbl tr:last-child{border-bottom:0}
  .mp-fr-tbl td{border:0;padding:3px 0;display:flex;gap:10px}
  .mp-fr-tbl td::before{content:attr(data-label);flex:none;width:58px;color:var(--faint);font-size:10.5px;letter-spacing:.06em;padding-top:1px}
  .mp-fr-tbl td:first-child{white-space:normal;font-weight:600;color:var(--ink)}
  .mp-fr-item-h{gap:6px 8px}
  .mp-fr-item-h b{font-size:15.5px}
  .mp-fr-item-h > span:not(.mp-fr-p):not(.mp-fr-conf){flex:1 1 100%;order:3;font-size:11.5px}
  .mp-fr-item-h .mp-fr-conf{order:2}
  .mp-fr-tlbody p{font-size:11.5px}
}
/* 宿主侧栏是「窗口宽、卡片窄」：@media 只看视口，1280 宽的窗口里 420 宽的卡片不会触发窄屏规则。
   这里补一份容器查询，和上面的视口规则同规则，保证侧栏里的全解也能单列、表格改一条一块。 */
@container (max-width:720px){
  .mp-fr-stats{grid-template-columns:1fr}
  .mp-fr-cols{grid-template-columns:1fr;gap:12px}
  .mp-fr-kv{grid-template-columns:1fr}
  .mp-fr-title{font-size:19px}
  .mp-fr-tl::before{left:44px}
  .mp-fr-tlrow{grid-template-columns:38px 12px minmax(0,1fr);gap:0 8px}
  .mp-fr-bars{gap:3px}
  .mp-fr-tbl{border:0;border-radius:0;overflow:visible}
  .mp-fr-tbl table{min-width:0;font-size:12px}
  .mp-fr-tbl caption{padding:8px 0 6px;background:none}
  .mp-fr-tbl thead{display:none}
  .mp-fr-tbl tbody,.mp-fr-tbl tr,.mp-fr-tbl td{display:block}
  .mp-fr-tbl tr{border-bottom:1px solid var(--hair);padding:6px 0}
  .mp-fr-tbl tr:last-child{border-bottom:0}
  .mp-fr-tbl td{border:0;padding:3px 0;display:flex;gap:10px}
  .mp-fr-tbl td::before{content:attr(data-label);flex:none;width:58px;color:var(--faint);font-size:10.5px;letter-spacing:.06em;padding-top:1px}
  .mp-fr-tbl td:first-child{white-space:normal;font-weight:600;color:var(--ink)}
  .mp-fr-item-h{gap:6px 8px}
  .mp-fr-item-h b{font-size:15.5px}
  .mp-fr-item-h > span:not(.mp-fr-p):not(.mp-fr-conf){flex:1 1 100%;order:3;font-size:11.5px}
  .mp-fr-item-h .mp-fr-conf{order:2}
  .mp-fr-tlbody p{font-size:11.5px}
}
@media print{
  .mp-fr{break-inside:auto}
  .mp-fr-plate{break-inside:auto;border-top:1px solid #ccc}
  .mp-fr-tbl{overflow:visible}
}
`;

  const confBar = (v) => `<span class="mp-fr-conf">${esc(v)}%<span class="mp-fr-bar"><i style="width:${Math.max(0, Math.min(100, Number(v) || 0))}%"></i></span></span>`;

  function blockHTML(b) {
    if (!b) return '';
    if (b.t === 'stats') {
      return `<div class="mp-fr-stats">${(b.items || []).map((x) => `<div class="mp-fr-stat"><k>${esc(x.k)}</k><v>${esc(x.v)}${x.s ? `<small>${esc(x.s)}</small>` : ''}</v>${x.n ? `<p>${esc(x.n)}</p>` : ''}</div>`).join('')}</div>`;
    }
    if (b.t === 'cols') {
      return `${b.h ? `<div class="mp-fr-sec"><h4>${esc(b.h)}</h4></div>` : ''}<div class="mp-fr-cols">${(b.items || []).map((x) => `<div class="mp-fr-col"><k>${esc(x.k)}</k>${x.v ? `<b>${esc(x.v)}</b>` : ''}<p>${esc(x.text || '')}</p></div>`).join('')}</div>`;
    }
    if (b.t === 'prose') {
      return `<div class="mp-fr-sec">${b.h ? `<h4>${esc(b.h)}</h4>` : ''}<p>${esc(b.text || '')}</p></div>`;
    }
    if (b.t === 'table') {
      return `<div class="mp-fr-tbl"><table>${b.h ? `<caption>${esc(b.h)}</caption>` : ''}
        <thead><tr>${(b.cols || []).map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${(b.rows || []).map((r) => `<tr>${r.map((c, ci) => `<td data-label="${esc((b.cols || [])[ci] || '')}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
        ${b.note ? `<p class="mp-fr-tblnote">${esc(b.note)}</p>` : ''}`;
    }
    if (b.t === 'list') {
      return `${b.h ? `<div class="mp-fr-sec"><h4>${esc(b.h)}</h4></div>` : ''}<div class="mp-fr-list">${(b.items || []).map((x) => `<div class="mp-fr-item">
        <div class="mp-fr-item-h">${x.p ? `<span class="mp-fr-p">${esc(x.p)}</span>` : (x.no ? `<span class="mp-fr-p">${esc(x.no)}</span>` : '')}<b>${esc(x.title)}</b>${x.sub ? `<span>${esc(x.sub)}</span>` : ''}${x.conf ? confBar(x.conf) : ''}</div>
        ${x.text ? `<p>${esc(x.text)}</p>` : ''}
        ${x.ev && x.ev.length ? `<div class="mp-fr-ev"><em>依据</em>${x.ev.map((e) => `<span>${esc(e)}</span>`).join('')}</div>` : ''}
      </div>`).join('')}</div>`;
    }
    if (b.t === 'timeline') {
      return `${b.h ? `<div class="mp-fr-sec"><h4>${esc(b.h)}</h4></div>` : ''}<div class="mp-fr-tl">${(b.items || []).map((x) => `<div class="mp-fr-tlrow">
        <div class="mp-fr-tlyear">${esc(x.year)}<small>${x.age != null ? `${x.age} ${b.ageConvention === 'zhxu' ? '虚岁' : '周岁'}` : ''}</small></div>
        <div class="mp-fr-tldot"></div>
        <div class="mp-fr-tlbody"><b>${esc(x.title || '')}</b><em>${x.conf ? `${x.conf}%` : ''}</em><p>${esc(x.note || '')}</p></div>
      </div>`).join('')}</div>`;
    }
    if (b.t === 'bars') {
      const max = Math.max(0.001, ...(b.items || []).map((x) => Math.abs(Number(x.v) || 0)));
      return `<div class="mp-fr-bars">${(b.items || []).map((x) => {
        const h = Math.round(Math.abs(Number(x.v) || 0) / max * 44);
        const neg = Number(x.v) < 0;
        return `<div class="mp-fr-bcol"><div class="mp-fr-bwrap"><div class="mp-fr-bpos">${neg ? '' : `<i style="height:${h}px"></i>`}</div><div class="mp-fr-bneg">${neg ? `<i class="neg" style="height:${h}px"></i>` : ''}</div></div><span>${esc(x.label)}</span></div>`;
      }).join('')}</div>`;
    }
    if (b.t === 'kv') {
      return `<div class="mp-fr-kv">${(b.items || []).map((x) => `<div class="mp-fr-kvi"><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div>`;
    }
    if (b.t === 'action') {
      // 一条判断 = 一句怎么做 + 三条落地的 + 一条明确不做的 + 一条怎么验。
      // 少了后三样，这一栏就只是口号。
      const steps = (Array.isArray(b.steps) && b.steps.length)
        ? `<ol class="mp-fr-steps">${b.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : '';
      const avoid = b.avoid ? `<p class="mp-fr-avoid"><i>不要</i>${esc(b.avoid)}</p>` : '';
      const watch = b.watch ? `<p class="mp-fr-watch"><i>怎么验</i>${esc(b.watch)}</p>` : '';
      return `<div class="mp-fr-action"><b>${esc(b.p)}　${esc(b.title)}</b><p>${esc(b.text)}</p>${steps}${avoid}${watch}</div>`;
    }
    if (b.t === 'note') return `<p class="mp-fr-note">${esc(b.text)}</p>`;
    if (b.t === 'evidence') {
      return `<div class="mp-fr-ebox"><b>${esc(b.h || '本页依据')}</b>${(b.items || []).map((x) => `<span>${esc(x)}</span>`).join('')}</div>`;
    }
    return '';
  }

  function plateHTML(p) {
    return `<section class="mp-fr-plate">
      <div class="mp-fr-ph"><b>第${esc(p.no)}版</b><span>${esc(p.kicker || '')}</span><em>${esc(p.right || '')}</em></div>
      <h3 class="mp-fr-title">${esc(p.title)}</h3>
      ${p.lead ? `<p class="mp-fr-lead">${esc(p.lead)}</p>` : ''}
      ${(p.blocks || []).map(blockHTML).join('')}
    </section>`;
  }

  function html(fr) {
    if (!fr || !fr.plates || !fr.plates.length) return '';
    // 版数由数据算，不再写死「十一版」：加一版就自动跟着变
  const versions = fr.versionLabel || `${(fr.plates || []).length} 版`;
    const readNote = fr.readNote || '按「骨架 → 七件事 → 走过的路 → 出处 → 事业 → 婚姻 → 健康 → 行运 → 对策 → 口径」读一遍。置信度是结构确定度，不是事情发生的概率。';
    return `<div class="mp-fr" id="mp-full-read">
      <div class="mp-fr-head"><b>${esc(fr.title || '命盘全解')}</b><span>${esc((fr.meta && fr.meta.structure) || '')}</span><i>${esc(versions)} · 每条判断带依据与置信度</i></div>
      <p class="mp-fr-note-top">${esc(readNote)}</p>
      ${fr.plates.map(plateHTML).join('')}
    </div>`;
  }

  function install() {
    if (document.getElementById('mp-full-css')) return;
    const st = document.createElement('style');
    st.id = 'mp-full-css';
    st.setAttribute('data-plugin', '@local/metaphysics-full-read');
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  window.__MP_FULL = { html, install, CSS };
})();
