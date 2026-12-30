import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Chart from 'chart.js/auto';

/* ================= 디자인 (Finance Summary와 같은 형식) ================= */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&display=swap');
:root{--bg:#000;--panel:#0d1626;--line:#1b2638;--row:#18233a;--txt:#fff;--sub:#c5ccd8;--mute:#8a93a3;--accent:#1e88e5;--up:#ff5252;--down:#4aa3ff}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--txt);font-family:'Noto Sans KR',sans-serif;font-size:12px;-webkit-font-smoothing:antialiased}
header{max-width:1270px;margin:0 auto;padding:32px 22px 0}
h1{margin:0;font-size:30px;font-weight:900;letter-spacing:-.4px;line-height:1.15}
.sub{color:var(--mute);font-size:12px;margin:3px 0 12px}
.tabrow{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #1a1f29;padding-bottom:11px}
nav{display:flex;gap:6px}
nav button{background:none;border:0;color:#e6e9ee;font:700 13px 'Noto Sans KR',sans-serif;padding:6px 14px;border-radius:16px;cursor:pointer}
nav button:hover{background:#101826}
nav button.on{background:var(--accent);color:#fff}
.stampTop{color:var(--mute);font-size:11px}
main{max-width:1270px;margin:0 auto;padding:15px 22px 28px}
.hidden{display:none!important}
.center{text-align:center;padding:80px 0;color:var(--sub);font-size:12px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}
.sec{font-size:13px;font-weight:900;margin:15px 0 7px;padding-left:8px;border-left:3px solid var(--accent)}
.sec:first-child{margin-top:0}
.sec span{color:var(--mute);font-size:11px;font-weight:400;margin-left:8px}
.card{background:var(--panel);border:1px solid var(--line);border-radius:6px;overflow:hidden}
.card.wide{grid-column:1/-1}
.hd{display:flex;align-items:center;gap:6px;padding:6px 10px;font-size:12px;font-weight:900;letter-spacing:.4px;color:#fff}
.hd svg{width:13px;height:13px;flex:none}
.hd span{margin-left:auto;font-size:11px;font-weight:400;letter-spacing:0;opacity:.9}
.bl{background:linear-gradient(90deg,#1565c0,#1e88e5)}
.or{background:linear-gradient(90deg,#a85a1c,#cf8a30)}
.pu{background:linear-gradient(90deg,#5038c8,#7458d8)}
.tl{background:linear-gradient(90deg,#0f766e,#149c8f)}
.pk{background:linear-gradient(90deg,#c0395a,#d9577a)}
.bd{padding:10px 12px 9px}
.ch{position:relative;height:300px}
.ch.s{height:270px}
.ch.m{height:321px}
.ch.inv{height:222px}
.pch{position:relative;height:250px}
.kpi{display:grid;grid-template-columns:repeat(5,1fr)}
.k{padding:3px 12px;border-right:1px solid var(--row)}
.k:last-child{border-right:0}
.k .l{color:var(--mute);font-size:11px}
.k .v{font-size:17px;font-weight:700;margin:4px 0 3px;font-variant-numeric:tabular-nums}
.k .d{font-size:11px;color:var(--mute)}
.mt{width:100%;border-collapse:collapse;table-layout:fixed}
.mt th,.mt td{padding:9px 0;border-bottom:1px solid var(--row);font-size:13px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap;text-align:center}
.mt tr:last-child td{border-bottom:0}
.mt th{color:var(--sub)}
.mt td:first-child,.mt th:first-child{text-align:left;width:80px;padding-left:4px}
.mt .chg{width:105px}
.mt td span{display:inline-block;text-align:right}
.mt .amt span{width:85px}
.mt .chg span{width:75px}
.mt .chg b{font-size:10px;margin-right:4px}
.mt .none{color:var(--mute)}
.up{color:var(--up)!important}.down{color:var(--down)!important}
.hint{color:var(--mute);font-size:10.5px;margin-top:6px}
.lg{display:flex;justify-content:flex-end;flex-wrap:wrap;gap:5px}
.lg button{display:flex;align-items:center;gap:5px;background:none;border:1px solid #27344d;color:var(--sub);font:500 11px 'Noto Sans KR',sans-serif;padding:2px 9px;border-radius:12px;cursor:pointer}
.lg button:hover{border-color:#3b4a66}
.lg button i{width:6px;height:6px;border-radius:50%;display:inline-block}
.lg button.off{opacity:.35}
.lg button.all{color:var(--down);border-color:rgba(74,163,255,.45)}
.lghint{text-align:right;color:var(--mute);font-size:10.5px;margin:4px 0 6px}
.pies{display:grid;grid-template-columns:1fr 1fr;gap:6px;text-align:center}
.pies h3{margin:2px 0 6px;font-size:12px;font-weight:700;color:var(--txt)}
.pies p{color:var(--sub);margin:6px 0 0;font-size:11px}
.stampInv{color:var(--mute);text-align:right;font-size:10.5px;margin-top:6px}
.invbig{font-size:12px;font-weight:900}
.st{width:100%;border-collapse:collapse;table-layout:fixed;margin-top:4px}
.st th,.st td{padding:7px 6px;border-bottom:1px solid var(--row);font-size:12.5px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap;text-align:right}
.st th{color:var(--sub);font-size:12px}
.st th:first-child,.st td:first-child{text-align:left;width:34%}
.st td:first-child i{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:7px;vertical-align:1px}
.st tr.tot td{border-bottom:0;color:var(--sub)}
.st .none{color:var(--mute)}
.st .chg b{font-size:9.5px;margin-right:3px}
.sthint{color:var(--mute);font-size:10.5px;text-align:right;margin-top:8px}
.invnote{color:var(--mute);font-size:10.5px;margin-top:6px;line-height:1.45}
@media(max-width:1000px){.mt th,.mt td{font-size:11px;padding:7px 0}.mt td:first-child,.mt th:first-child{width:46px}.mt .chg{width:66px}.mt .amt span{width:56px}.mt .chg span{width:60px}.mt .chg b{font-size:9px;margin-right:2px}.grid{grid-template-columns:1fr}.kpi{grid-template-columns:1fr 1fr}.k{border-right:0;padding:6px 8px}h1{font-size:24px}}
`;

/* 카드 제목 띠 아이콘 */
const ICONS = {
  bar: <><path d="M4 20V10" /><path d="M10 20V4" /><path d="M16 20v-7" /><path d="M3 20h18" /></>,
  line: <><path d="M3 17l5-6 4 3 6-8" /><path d="M3 20h18" /></>,
  pie: <><circle cx="12" cy="12" r="8" /><path d="M12 4v8l6 5" /></>,
  coin: <><ellipse cx="12" cy="7" rx="7" ry="3" /><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7" /><path d="M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" /></>,
  pct: <><path d="M19 5L5 19" /><circle cx="7" cy="7" r="2.5" /><circle cx="17" cy="17" r="2.5" /></>,
  turn: <><path d="M20 11a8 8 0 0 0-14.9-3" /><path d="M4 4v4h4" /><path d="M4 13a8 8 0 0 0 14.9 3" /><path d="M20 20v-4h-4" /></>,
  shop: <><path d="M4 9l1-5h14l1 5" /><path d="M4 9h16v11H4z" /><path d="M9 20v-6h6v6" /></>,
  cal: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16" /><path d="M8 3v4" /><path d="M16 3v4" /></>,
  updn: <><path d="M7 4v16" /><path d="M4 7l3-3 3 3" /><path d="M17 20V4" /><path d="M14 17l3 3 3-3" /></>,
};
const Ico = ({ n }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ICONS[n]}</svg>
);
const Hd = ({ c, i, children }) => <div className={'hd ' + c}><Ico n={i} />{children}</div>;

/* ================= 공통 ================= */
const COL = { gold: '#f0a23c', goldDark: '#8a5a22', green: '#2ee66b', up: '#ff5252', down: '#4aa3ff', labor: '#33435f', exp: '#6b7fa3', prev: '#2a3954', text: '#ffffff', sub: '#8a93a3' };
const PAL = ['#f0a23c','#4aa3ff','#ff5252','#2ee66b','#9d7bff','#ffb86b','#3fd0e0','#ff7eb6','#b6d94c','#8a93a3','#d0a070','#c5ccd8'];
const GRID = '#18233a', ZERO = '#3b4a66';
const FONT = "'Noto Sans KR', sans-serif";
const colorOf = (names, n) => PAL[names.indexOf(n) % PAL.length];
/* 금액은 화면 어디서나 천원 단위 */
const chun = v => Math.round(v / 1e3).toLocaleString('ko-KR');
const fmtT = t => (t ? new Date(t).toLocaleString('ko-KR') : '');
const KPI = [['매출', 'sales'], ['순매출', 'net'], ['인건비', 'labor'], ['경비', 'exp'], ['순익', 'profit']];

const FS_URL = 'https://firestore.googleapis.com/v1/projects/biz-plan-1022/databases/(default)/documents/biz/latest';
const FS_URL_INV = 'https://firestore.googleapis.com/v1/projects/biz-plan-1022/databases/(default)/documents/inv/latest';
const INV_BENCHMARK = 2.0;
const INV_COLORS = { 전체: '#f0a23c', CIGA: '#4aa3ff', AIRAIN: '#ff5252', SHER: '#2ee66b', Blackout: '#9d7bff', '업계 평균': '#2ee66b' };
/* 위에 없는 새 브랜드는 아래 색을 차례로 사용 */
const INV_EXTRA = ['#3fd0e0', '#ff7eb6', '#b6d94c', '#d0a070'];
const invColor = (b, brands) => INV_COLORS[b] || INV_EXTRA[brands.filter(x => !INV_COLORS[x]).indexOf(b) % INV_EXTRA.length];

/* 막대 위 금액 표시 */
const valueLabels = {
  id: 'valueLabels',
  afterDatasetsDraw(chart, _a, opts) {
    if (!opts || !opts.on) return;
    const { ctx } = chart;
    ctx.save();
    ctx.font = '500 10px ' + FONT;
    ctx.fillStyle = '#dfe4ec';
    ctx.textAlign = 'center';
    chart.data.datasets.forEach((ds, i) => {
      const meta = chart.getDatasetMeta(i);
      if (meta.hidden || meta.type !== 'bar') return;
      meta.data.forEach((el, j) => {
        const v = ds.data[j];
        if (v == null || v === 0) return;
        ctx.textBaseline = v >= 0 ? 'bottom' : 'top';
        ctx.fillText(chun(v), el.x, v >= 0 ? el.y - 4 : el.y + 4);
      });
    });
    ctx.restore();
  },
};
Chart.register(valueLabels);

/* 선 끝에 값 표시 — 재고자산 회전율 차트에만 로컬로 붙임(다른 차트엔 영향 없음) */
const endLabel = {
  id: 'endLabel',
  afterDatasetsDraw(chart) {
    const { ctx, chartArea } = chart;
    ctx.save();
    ctx.font = '700 10.5px ' + FONT;
    ctx.textBaseline = 'middle';
    chart.data.datasets.forEach((ds, i) => {
      const meta = chart.getDatasetMeta(i);
      if (meta.hidden) return;
      const pts = meta.data;
      let lastIdx = -1;
      for (let j = ds.data.length - 1; j >= 0; j--) {
        if (ds.data[j] != null) { lastIdx = j; break; }
      }
      if (lastIdx < 0) return;
      const last = pts[lastIdx];
      const v = ds.data[lastIdx];
      ctx.fillStyle = ds.borderColor;
      ctx.fillText(v.toFixed(1) + '회', chartArea.right + 6, last.y);
    });
    ctx.restore();
  },
};

function setDefaults() {
  Chart.defaults.maintainAspectRatio = false;   // 그래프 높이는 CSS(.ch)로 고정 — 창 폭에 따라 커지지 않음
  Chart.defaults.color = COL.sub;
  Chart.defaults.font.family = FONT;
  Chart.defaults.font.size = 10;
  Chart.defaults.borderColor = GRID;
  Chart.defaults.scale.grid.color = GRID;
  Chart.defaults.scale.border.display = false;
  Chart.defaults.scale.ticks.padding = 4;
  Object.assign(Chart.defaults.plugins.legend.labels, { boxWidth: 6, boxHeight: 6, usePointStyle: true, pointStyle: 'circle', padding: 10 });
  Chart.defaults.plugins.legend.align = 'end';
  Object.assign(Chart.defaults.plugins.tooltip, {
    backgroundColor: '#0a111e', borderColor: '#27344d', borderWidth: 1, titleColor: COL.text, bodyColor: '#dfe4ec',
    padding: 7, cornerRadius: 5, boxPadding: 3, usePointStyle: true,
  });
  Chart.defaults.elements.bar.borderRadius = 3;
  Chart.defaults.datasets.bar.maxBarThickness = 24;
  Chart.defaults.elements.line.borderWidth = 1.5;
  Chart.defaults.elements.point.radius = 2;
}

/* ================= Firestore에서 데이터 읽기 ================= */
function days(period) {
  const m = String(period).match(/(\d+)-(\d+)\s*~\s*(\d+)-(\d+)/);
  if (!m) return 7;
  const y = new Date().getFullYear();
  return Math.round((new Date(y, m[3] - 1, m[4]) - new Date(y, m[1] - 1, m[2])) / 864e5) + 1;
}

function periodRange(period) {
  const m = String(period).match(/(\d+)-(\d+)\s*~\s*(\d+)-(\d+)/);
  const y = new Date().getFullYear();
  return { start: new Date(y, m[1] - 1, m[2]), end: new Date(y, m[3] - 1, m[4]) };
}

function fsToValue(v) {
  if (v.stringValue !== undefined) return v.stringValue;
  if (v.doubleValue !== undefined) return v.doubleValue;
  if (v.integerValue !== undefined) return Number(v.integerValue);
  if (v.booleanValue !== undefined) return v.booleanValue;
  if (v.nullValue !== undefined) return null;
  if (v.arrayValue !== undefined) return (v.arrayValue.values || []).map(fsToValue);
  if (v.mapValue !== undefined) return fsFieldsToObj(v.mapValue.fields || {});
  return null;
}
function fsFieldsToObj(fields) {
  return Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, fsToValue(v)]));
}

/* 주차·월 블록 하나를 화면에서 쓰는 모양으로 바꿈 */
function block(w, names) {
  return {
    label: w.l, month: w.m, period: w.p, days: days(w.p),
    sales: w.s, net: w.n, labor: w.lb, exp: w.e, profit: w.pf,
    units: names.map((name, i) => {
      const u = (w.u && w.u[i]) || {};
      return { name, net: u.net ?? 0, profit: u.profit ?? 0, sales: u.sales ?? 0, labor: u.labor ?? 0, exp: u.exp ?? 0 };
    }),
  };
}

async function fetchData() {
  const res = await fetch(FS_URL);
  if (!res.ok) return null;
  const json = await res.json();
  if (!json.fields) return null;
  const raw = fsFieldsToObj(json.fields);
  if (!raw.weeks) return null;
  return {
    t: raw.updatedAt,
    unitNames: raw.names,
    weeks: raw.weeks.map(w => block(w, raw.names)),
    /* 「종합(월)」 시트 탭의 마감된 달 — 마감 전인 달은 들어오지 않음 */
    months: (raw.months || []).map(m => ({ ...block(m, raw.mnames || raw.names), label: m.m + '월' })),
  };
}

async function fetchInvData() {
  try {
    const res = await fetch(FS_URL_INV);
    if (!res.ok) return null;
    const json = await res.json();
    if (!json.fields) return null;
    const raw = fsFieldsToObj(json.fields);
    if (!raw.months || !raw.months.length) return null;
    return {
      t: raw.updatedAt,
      brands: raw.brands || [],
      months: raw.months.map(m => ({ label: m.label, turnover: m.turnover, byBrand: m.byBrand || {} })),
    };
  } catch (e) { return null; }
}

/* 주차: 「종합(주)」에서 비용까지 입력된 주만 / 월: 「종합(월)」에 마감된 달만 */
function summarize(d) {
  const done = d.weeks.filter(w => w.labor || w.exp);
  const lastIdx = d.weeks.indexOf(done.at(-1));
  const pending = d.weeks.filter((w, i) => i > lastIdx && (w.sales || w.net));
  const months = d.months;

  /* BUSINESS 탭 '순매출 비중'용: 「종합(주)」 주차를 달별로 더한 사업아이템별 순매출 (진행 중인 달 포함) */
  const wMonths = [];
  done.forEach(w => {
    let m = wMonths.find(x => x.month === w.month);
    if (!m) {
      m = { month: w.month, label: w.month + '월', units: d.unitNames.map(n => ({ name: n, net: 0 })) };
      wMonths.push(m);
    }
    w.units.forEach((u, i) => { m.units[i].net += u.net; });
  });
  /* BUSINESS 전월누계: 당월을 뺀 모든 달의 사업아이템별 순매출 합계 (예: 12월이면 9월~11월) */
  const wBefore = wMonths.slice(0, -1);
  const bPrevCum = wBefore.length ? {
    range: wBefore.length > 1 ? `${wBefore[0].label}~${wBefore.at(-1).label}` : wBefore[0].label,
    units: d.unitNames.map((n, i) => ({ name: n, net: wBefore.reduce((a, m) => a + m.units[i].net, 0) })),
  } : null;

  /* SUMMARY 전월누계: 최근 마감월을 뺀 모든 마감월의 사업아이템별 순매출 합계 */
  const before = months.slice(0, -1);
  const prevCum = before.length ? {
    range: before.length > 1 ? `${before[0].label}~${before.at(-1).label}` : before[0].label,
    units: before[0].units.map((u, i) => ({ name: u.name, net: before.reduce((a, m) => a + m.units[i].net, 0) })),
  } : null;

  /* 월별 아이템 그래프에 올릴 아이템: 해당 숫자가 한 번이라도 있는 것만 (순익은 순매출이 있는 아이템만) */
  const mNames = months.length ? months[0].units.map(u => u.name) : [];
  const has = f => mNames.filter((n, i) => months.some(m => f(m.units[i]) !== 0));
  const mUnits = { sales: has(u => u.sales), net: has(u => u.net), cost: has(u => u.labor + u.exp), profit: has(u => u.net) };

  /* 월별현황 표의 열: 마감월 + 「종합(주)」에 주차는 있지만 아직 마감 안 된 달(금액은 '-') */
  const closedM = months.map(m => m.month);
  const openMonths = [...new Set(d.weeks.map(w => w.month))].filter(m => !closedM.includes(m));

  const trendUnits = d.unitNames.filter((n, i) => done.some(w => w.units[i].net > 0));
  const salesUnits = d.unitNames.filter((n, i) => done.some(w => w.units[i].sales > 0));
  /* 주차 순익 추이·비용 커버율: 순매출 추이와 같은 사업아이템만 표시 */
  const profitUnits = trendUnits;
  return { done, pending, months, openMonths, wMonths, prevCum, bPrevCum, mNames, mUnits, unitNames: d.unitNames, trendUnits, salesUnits, profitUnits, t: d.t };
}

/* ================= 그래프 ================= */
const ma = (a, n) => a.map((_, i) => i < n - 1 ? null : a.slice(i - n + 1, i + 1).reduce((x, y) => x + y, 0) / n);

function trailing30(weeks, key) {
  const daily = [];
  weeks.forEach(w => {
    const { start, end } = periodRange(w.period);
    const perDay = w[key] / w.days;
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) daily.push({ t: d.getTime(), v: perDay });
  });
  return weeks.map(w => {
    const { end } = periodRange(w.period);
    const cutoff = new Date(end); cutoff.setDate(cutoff.getDate() - 29);
    const inWin = daily.filter(x => x.t >= cutoff.getTime() && x.t <= end.getTime());
    return inWin.length ? inWin.reduce((a, x) => a + x.v, 0) / inWin.length : null;
  });
}
const yMan = () => ({ ticks: { callback: chun } });
const zeroGrid = () => ({ color: c => c.tick && c.tick.value === 0 ? ZERO : GRID });
const tipWon = () => ({ callbacks: { label: c => ` ${c.dataset.label}  ${chun(c.parsed.y)}` } });

function draw(s, inv) {
  const list = [];
  const add = (id, cfg) => { const el = document.getElementById(id); if (el) list.push(new Chart(el, cfg)); };
  const color = n => colorOf(s.unitNames, n);
  const W = s.done, L = W.map(w => w.label);

  /* ---------- SUMMARY: 「종합(월)」 마감월 ---------- */
  const M = s.months, ML = M.map(m => m.label);
  if (M.length) {
    const barOpts = () => ({ layout: { padding: { top: 14, bottom: 4 } },
      plugins: { valueLabels: { on: true }, tooltip: tipWon() },
      scales: { x: { grid: { display: false } }, y: { ...yMan(), grid: zeroGrid() } } });

    // 회사 총계 — 월별 매출·순매출
    add('cMSales', { type: 'bar', data: { labels: ML, datasets: [
      { label: '매출', data: M.map(m => m.sales), backgroundColor: COL.goldDark },
      { label: '순매출', data: M.map(m => m.net), backgroundColor: COL.gold },
    ] }, options: barOpts() });

    // 회사 총계 — 월별 인건비·경비
    add('cMCost', { type: 'bar', data: { labels: ML, datasets: [
      { label: '인건비', data: M.map(m => m.labor), backgroundColor: COL.labor },
      { label: '경비', data: M.map(m => m.exp), backgroundColor: COL.exp },
    ] }, options: barOpts() });

    // 회사 총계 — 월별 손익
    add('cMProfit', { type: 'bar', data: { labels: ML, datasets: [
      { label: '순익', data: M.map(m => m.profit), backgroundColor: M.map(m => m.profit >= 0 ? COL.up : COL.down) },
    ] }, options: { ...barOpts(), plugins: { legend: { display: false }, valueLabels: { on: true }, tooltip: tipWon() } } });

    // 사업아이템별 — 가로축 월, 선은 아이템 (범례는 HTML 버튼)
    const mColor = n => colorOf(s.mNames, n);
    const mLine = (names, f) => names.map(n => {
      const i = s.mNames.indexOf(n);
      return { label: n, data: M.map(m => f(m.units[i])),
        borderColor: mColor(n), backgroundColor: mColor(n), pointBackgroundColor: mColor(n),
        fill: false, pointRadius: 4, borderWidth: 2, tension: .2 };
    });
    const mOpts = { interaction: { mode: 'index', intersect: false },
      plugins: { legend: { display: false }, tooltip: tipWon() },
      scales: { x: { grid: { display: false }, offset: true }, y: { ...yMan(), grid: zeroGrid() } } };
    add('cUSales', { type: 'line', data: { labels: ML, datasets: mLine(s.mUnits.sales, u => u.sales) }, options: mOpts });
    add('cUNet', { type: 'line', data: { labels: ML, datasets: mLine(s.mUnits.net, u => u.net) }, options: mOpts });
    add('cUCost', { type: 'line', data: { labels: ML, datasets: mLine(s.mUnits.cost, u => u.labor + u.exp) }, options: mOpts });
    add('cUProfit', { type: 'line', data: { labels: ML, datasets: mLine(s.mUnits.profit, u => u.profit) }, options: mOpts });

    // 순매출 비중 — 왼쪽 전월누계, 오른쪽 최근 마감월 (마이너스 순매출 항목은 도넛에서 제외)
    for (const [id, m] of [['cPiePrev', s.prevCum], ['cPieCur', M.at(-1)]]) {
      if (!m) continue;
      const us = m.units.filter(u => u.net > 0);
      const tot = us.reduce((a, u) => a + u.net, 0);
      add(id, {
        type: 'doughnut',
        data: { labels: us.map(u => u.name),
          datasets: [{ data: us.map(u => u.net), backgroundColor: us.map(u => mColor(u.name)), borderColor: '#0d1626', borderWidth: 2 }] },
        options: { cutout: '68%', plugins: { legend: { position: 'bottom', align: 'center' },
          tooltip: { callbacks: { label: c => ` ${c.label}  ${chun(c.parsed)} (${(c.parsed / tot * 100).toFixed(1)}%)` } } } },
      });
    }
  }

  /* ---------- WEEKLY·BUSINESS: 「종합(주)」 주차 ---------- */
  add('cSales', {
    data: { labels: L, datasets: [
      { type: 'bar', label: '매출', data: W.map(w => w.sales), backgroundColor: COL.goldDark },
      { type: 'bar', label: '순매출', data: W.map(w => w.net), backgroundColor: COL.gold },
      { type: 'line', label: '매출 30일 이동평균', data: trailing30(W, 'sales'), yAxisID: 'y2',
        borderColor: COL.down, borderDash: [5, 4], pointRadius: 0, tension: .3, spanGaps: true },
      { type: 'line', label: '순매출 30일 이동평균', data: trailing30(W, 'net'), yAxisID: 'y2',
        borderColor: COL.green, borderDash: [5, 4], pointRadius: 0, tension: .3, spanGaps: true },
    ] },
    options: { plugins: { tooltip: tipWon() },
      scales: { x: { grid: { display: false } }, y: yMan(), y2: { position: 'right', min: 0, grid: { display: false }, ticks: { callback: chun } } } },
  });

  add('cCost', {
    data: { labels: L, datasets: [
      { type: 'bar', label: '인건비', data: W.map(w => w.labor), backgroundColor: COL.labor, stack: 'c' },
      { type: 'bar', label: '경비', data: W.map(w => w.exp), backgroundColor: COL.exp, stack: 'c' },
      { type: 'line', label: '4주 이동평균', data: ma(W.map(w => w.labor + w.exp), 4), stack: 'ma',
        borderColor: COL.gold, borderDash: [5, 4], pointBackgroundColor: COL.gold, spanGaps: true },
    ] },
    options: { plugins: { tooltip: tipWon() },
      scales: { x: { stacked: true, grid: { display: false } }, y: { stacked: true, ...yMan() } } },
  });

  {
    const p = W.map(w => w.profit);
    add('cProfit', {
      data: { labels: L, datasets: [
        { type: 'bar', label: '순익', data: p, backgroundColor: p.map(v => v >= 0 ? COL.up : COL.down) },
        { type: 'line', label: '순익 30일 이동평균', data: trailing30(W, 'profit'), borderColor: COL.gold, borderDash: [5, 4], pointRadius: 0, spanGaps: true },
      ] },
      options: { plugins: { tooltip: tipWon() },
        scales: { x: { grid: { display: false } }, y: { ...yMan(), grid: zeroGrid() } } },
    });
  }

  add('cCover', {
    type: 'line',
    data: { labels: L, datasets: [
      { label: '비용 커버율', data: W.map(w => (w.labor + w.exp) ? w.net / (w.labor + w.exp) * 100 : null),
        borderColor: COL.green, backgroundColor: 'rgba(46,230,107,.08)', pointBackgroundColor: COL.green, fill: true, tension: .3 },
      { label: '손익분기 100%', data: L.map(() => 100), borderColor: COL.up, borderDash: [4, 4], pointRadius: 0 },
    ] },
    options: { plugins: { tooltip: { callbacks: { label: c => ` ${c.dataset.label}  ${c.parsed.y.toFixed(1)}%` } } },
      scales: { x: { grid: { display: false } }, y: { min: 0, ticks: { callback: v => v + '%' } } } },
  });

  // BUSINESS 탭 — 사업아이템별 주차 매출 · 순매출 · 순익 추이
  if (W.length) {
    const unitLine = (names, key) => names.map(n => {
      const i = s.unitNames.indexOf(n);
      return {
        label: n, data: W.map(w => w.units[i][key]),
        borderColor: color(n), backgroundColor: color(n), pointBackgroundColor: color(n),
        cubicInterpolationMode: 'monotone', fill: false, pointRadius: 3, borderWidth: 2,
      };
    });
    const trendOpts = { interaction: { mode: 'index', intersect: false },
      plugins: { legend: { display: false }, tooltip: tipWon() },
      scales: { x: { grid: { display: false } }, y: { ...yMan(), grid: zeroGrid() } } };
    if (s.salesUnits.length) {
      add('cUnitSales', { type: 'line', data: { labels: L, datasets: unitLine(s.salesUnits, 'sales') }, options: trendOpts });
    }
    add('cUnitTrend', { type: 'line', data: { labels: L, datasets: unitLine(s.trendUnits, 'net') }, options: trendOpts });
    add('cUnitProfit', { type: 'line', data: { labels: L, datasets: unitLine(s.profitUnits, 'profit') }, options: trendOpts });

    // 사업아이템별 주차 비용 커버율 = 순매출 ÷ (인건비 + 경비), 비용이 0인 주는 표시 안 함
    const coverLines = s.trendUnits.map(n => {
      const i = s.unitNames.indexOf(n);
      return {
        label: n,
        data: W.map(w => { const u = w.units[i], c = u.labor + u.exp; return c ? u.net / c * 100 : null; }),
        borderColor: color(n), backgroundColor: color(n), pointBackgroundColor: color(n),
        cubicInterpolationMode: 'monotone', fill: false, pointRadius: 3, borderWidth: 2, spanGaps: true,
      };
    });
    add('cUnitCover', { type: 'line', data: { labels: L, datasets: [...coverLines,
      { label: '손익분기 100%', data: L.map(() => 100), borderColor: COL.up, borderDash: [4, 4], pointRadius: 0, borderWidth: 1.5 },
    ] }, options: { interaction: { mode: 'index', intersect: false },
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => c.parsed.y == null ? ` ${c.dataset.label}  비용 없음` : ` ${c.dataset.label}  ${c.parsed.y.toFixed(1)}%` } } },
      scales: { x: { grid: { display: false } }, y: { min: 0, ticks: { callback: v => v + '%' } } } } });
  }

  // BUSINESS 탭 — 순매출 비중: 왼쪽 전월누계, 오른쪽 당월 (마이너스 순매출 항목은 도넛에서 제외)
  for (const [id, m] of [['cBPiePrev', s.bPrevCum], ['cBPieCur', s.wMonths.at(-1)]]) {
    if (!m) continue;
    const us = m.units.filter(u => u.net > 0);
    const tot = us.reduce((a, u) => a + u.net, 0);
    add(id, {
      type: 'doughnut',
      data: { labels: us.map(u => u.name),
        datasets: [{ data: us.map(u => u.net), backgroundColor: us.map(u => color(u.name)), borderColor: '#0d1626', borderWidth: 2 }] },
      options: { cutout: '68%', plugins: { legend: { position: 'bottom', align: 'center' },
        tooltip: { callbacks: { label: c => ` ${c.label}  ${chun(c.parsed)} (${(c.parsed / tot * 100).toFixed(1)}%)` } } } },
    });
  }

  // BUSINESS 탭 — 재고자산 회전율 (Chart.js 기본 범례 끔 — 범례는 아래 HTML 버튼으로 별도 렌더링)
  if (inv && inv.months && inv.months.length) {
    const bc = b => invColor(b, inv.brands);
    const ds = [
      { label: '전체', data: inv.months.map(m => m.turnover), borderColor: COL.gold,
        backgroundColor: 'rgba(240,162,60,.08)', pointBackgroundColor: COL.gold, fill: true, borderWidth: 3, tension: .3, spanGaps: true },
      ...inv.brands.map((b, i) => ({
        label: b, data: inv.months.map(m => m.byBrand[b] ?? null),
        borderColor: bc(b, i), pointBackgroundColor: bc(b, i),
        borderWidth: 1.5, tension: .3, spanGaps: true,
      })),
      { label: `업계 평균(${INV_BENCHMARK.toFixed(1)}회)`, data: inv.months.map(() => INV_BENCHMARK), borderColor: COL.green, pointRadius: 0, borderWidth: 2 },
    ];
    add('cInvByBrand', {
      type: 'line',
      data: { labels: inv.months.map(m => m.label), datasets: ds },
      options: {
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => c.parsed.y == null ? ` ${c.dataset.label}  재고 없음` : ` ${c.dataset.label}  ${c.parsed.y.toFixed(2)}회` } } },
        scales: { x: { grid: { display: false } }, y: { min: 0, max: 3, ticks: { callback: v => v + '회' } } },
        layout: { padding: { right: 38 } },
      },
      plugins: [endLabel],
    });
  }

  return list;
}

/* ================= 화면 ================= */
const pct = (a, b) => (b ? (a - b) / Math.abs(b) * 100 : null);
const Chg = ({ v }) => (v === null ? <>—</> : <span className={v >= 0 ? 'up' : 'down'}>{v >= 0 ? '▲+' : '▼'}{v.toFixed(1)}%</span>);

/* 매출·순매출·인건비·경비·순익 5칸 (WEEKLY의 주계·누계) */
function KpiRow({ data, sub }) {
  return (
    <div className="kpi">
      {KPI.map(([l, k]) => (
        <div className="k" key={k}>
          <div className="l">{l}</div>
          <div className={'v ' + (k === 'profit' ? (data[k] >= 0 ? 'up' : 'down') : '')}>{chun(data[k])}</div>
          <div className="d">{sub ? sub(k) : ' '}</div>
        </div>
      ))}
    </div>
  );
}

/* 순매출 비중 Ⅱ — 사업아이템별 비중(전월누계 vs 당월)과 증감(%p)
   비중은 도넛과 같은 기준: 순매출이 플러스인 아이템끼리의 비중 */
function shareMap(m) {
  if (!m) return {};
  const pos = m.units.filter(u => u.net > 0);
  const tot = pos.reduce((a, u) => a + u.net, 0);
  return tot ? Object.fromEntries(pos.map(u => [u.name, u.net / tot * 100])) : {};
}
function ShareTable({ prev, cur, prevLabel, curLabel, colorFn }) {
  const p = shareMap(prev), c = shareMap(cur);
  const names = [...new Set([...Object.keys(p), ...Object.keys(c)])]
    .sort((a, b) => ((c[b] ?? p[b] ?? 0) - (c[a] ?? p[a] ?? 0)));
  const hasCur = Object.keys(c).length > 0, hasPrev = Object.keys(p).length > 0;
  const f = v => (v == null ? '-' : v.toFixed(1) + '%');
  return (
    <>
      <table className="st">
        <thead>
          <tr><th>사업아이템</th><th>{prevLabel}</th><th>{curLabel}</th><th>증감</th></tr>
        </thead>
        <tbody>
          {names.map(n => {
            const pv = hasPrev ? (p[n] ?? 0) : null, cv = hasCur ? (c[n] ?? 0) : null;
            const d = pv != null && cv != null ? cv - pv : null;
            return (
              <tr key={n}>
                <td><i style={{ background: colorFn(n) }} />{n}</td>
                <td className={pv == null ? 'none' : ''}>{f(pv)}</td>
                <td className={cv == null ? 'none' : ''}>{f(cv)}</td>
                <td className={'chg ' + (d == null || Math.abs(d) < 0.05 ? 'none' : d > 0 ? 'up' : 'down')}>
                  {d == null ? '-' : Math.abs(d) < 0.05 ? '0.0%p' : <><b>{d > 0 ? '▲' : '▼'}</b>{d > 0 ? '+' : ''}{d.toFixed(1)}%p</>}
                </td>
              </tr>
            );
          })}
          <tr className="tot">
            <td>합계</td><td>{hasPrev ? '100.0%' : '-'}</td><td>{hasCur ? '100.0%' : '-'}</td><td />
          </tr>
        </tbody>
      </table>
      <div className="sthint">증감은 {prevLabel} 대비 비중 차이(%p) · 순매출이 마이너스인 아이템은 비중에서 제외{!hasCur && ` · ${curLabel} 순매출 미입력`}</div>
    </>
  );
}

function App() {
  const [tab, setTab] = useState('summary');
  const [view, setView] = useState(null);
  const [inv, setInv] = useState(null);
  const [msg, setMsg] = useState('불러오는 중...');
  const [off, setOff] = useState({});   // 그래프별로 숨긴 항목 { 그래프 id: [이름, ...] }
  const charts = useRef([]);

  useEffect(() => {
    setDefaults();
    (async () => {
      try {
        const d = await fetchData();
        const invData = await fetchInvData();
        if (!d) { setMsg("시트 변경 후 20분 내 자동 반영됩니다. 그래도 안 보이면 새로고침 해주세요."); return; }
        const s = summarize(d);
        if (!s.months.length && !s.done.length) { setMsg('표시할 실적이 없습니다.'); return; }
        setInv(invData);
        setView(s);
      } catch (e) { setMsg('데이터를 읽지 못했습니다. 잠시 후 새로고침 해주세요.'); }
    })();
  }, []);

  useEffect(() => {
    if (!view) return;
    charts.current.forEach(c => c.destroy());
    charts.current = draw(view, inv);
    setOff({});
    return () => charts.current.forEach(c => c.destroy());
  }, [view, inv]);

  useEffect(() => { charts.current.forEach(c => c.resize()); }, [tab]);

  /* 범례 버튼: 그래프마다 따로 켜고 끔 */
  const toggle = (id, n) => {
    const ch = Chart.getChart(id); if (!ch) return;
    const i = ch.data.datasets.findIndex(d => d.label === n); if (i < 0) return;
    const visible = ch.isDatasetVisible(i);
    ch.setDatasetVisibility(i, !visible); ch.update();
    setOff(prev => ({ ...prev, [id]: visible ? [...(prev[id] || []), n] : (prev[id] || []).filter(x => x !== n) }));
  };
  const showAll = id => {
    const ch = Chart.getChart(id); if (!ch) return;
    ch.data.datasets.forEach((_, i) => ch.setDatasetVisibility(i, true)); ch.update();
    setOff(prev => ({ ...prev, [id]: [] }));
  };
  const Legend = ({ id, names, colorFn }) => (
    <>
      <div className="lg">
        <button className="all" onClick={() => showAll(id)}>전체</button>
        {names.map(n => (
          <button key={n} className={(off[id] || []).includes(n) ? 'off' : ''} onClick={() => toggle(id, n)}>
            <i style={{ background: colorFn(n) }} />{n}
          </button>
        ))}
      </div>
      <div className="lghint">항목을 한 번 누르면 숨김 · 다시 누르면 표시 · 각 선은 실제 값 그대로(쌓지 않음)</div>
    </>
  );

  const vis = t => (tab === t ? '' : 'hidden');
  const netTotal = m => m ? m.units.reduce((a, u) => a + u.net, 0) : 0;   // 도넛 아래 금액: 마이너스 포함 실제 순매출 합계

  /* SUMMARY: 최근 마감월 */
  const cur = view?.months.at(-1);
  const wCur = view?.wMonths.at(-1);   // BUSINESS 순매출 비중의 당월 (진행 중인 달 포함)
  const mColor = n => colorOf(view.mNames, n);
  const wColor = n => colorOf(view.unitNames, n);

  /* WEEKLY: 주계 = 가장 최근 주차, 누계 = 그 주차가 속한 달의 주차만 합산 */
  const lw = view?.done.at(-1), pw = view?.done.at(-2);
  const cumWeeks = lw ? view.done.filter(w => w.month === lw.month) : [];
  const cum = Object.fromEntries(KPI.map(([, k]) => [k, cumWeeks.reduce((a, w) => a + w[k], 0)]));

  const latestInv = inv && inv.months && inv.months.length ? inv.months.at(-1) : null;
  const invLegendItems = inv ? ['전체', ...inv.brands, `업계 평균(${INV_BENCHMARK.toFixed(1)}회)`] : [];
  const invLegendColor = n => n.startsWith('업계 평균') ? COL.green : invColor(n, inv.brands);

  return (
    <>
      <style>{CSS}</style>
      <header>
        <h1>Business Plan Summary</h1>
        <div className="sub">WE GROUP · 단위 천원</div>
        <div className="tabrow">
          <nav>
            {['summary', 'weekly', 'business'].map(t => (
              <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t === 'summary' ? 'MONTH' : t.toUpperCase()}</button>
            ))}
          </nav>
          {view && view.t && <div className="stampTop">비즈니스 플랜 데이터 기준 {fmtT(view.t)}</div>}
        </div>
      </header>

      <main>
        {!view && <section className="center">{msg}</section>}

        {view && (
          <>
            {/* ===== SUMMARY: 「종합(월)」 마감월만 ===== */}
            <section className={vis('summary')}>
              {!cur ? (
                <div className="center">「종합(월)」 시트 탭의 월 마감 자료가 아직 넘어오지 않았습니다. Apps Script에서 sendToFirestore를 한 번 실행해 주세요.</div>
              ) : (
                <>
                  <div className="sec">회사 총계<span>월 마감 기준 · {view.months[0].label} ~ {cur.label}</span></div>
                  <div className="grid">
                    <div className="card wide">
                      <Hd c="bl" i="cal">월별현황 <span>월 마감 기준 · 단위 천원 · 증감은 전월 대비</span></Hd>
                      <div className="bd">
                        <table className="mt">
                          <thead>
                            <tr>
                              <th />
                              {view.months.map(m => [<th key={m.label}>{m.label}</th>, <th key={m.label + 'c'} className="chg">증감</th>])}
                              {view.openMonths.map(m => [<th key={m}>{m}월</th>, <th key={m + 'c'} className="chg">증감</th>])}
                            </tr>
                          </thead>
                          <tbody>
                            {KPI.map(([l, k]) => (
                              <tr key={k}>
                                <td>{l}</td>
                                {view.months.map((m, i) => {
                                  const c = i ? pct(m[k], view.months[i - 1][k]) : null;
                                  return [
                                    <td key={m.label} className={'amt ' + (k === 'profit' ? (m[k] >= 0 ? 'up' : 'down') : '')}><span>{chun(m[k])}</span></td>,
                                    <td key={m.label + 'c'} className={'chg ' + (c === null ? 'none' : c >= 0 ? 'up' : 'down')}>
                                      <span>{c === null ? '-' : <><b>{c >= 0 ? '▲' : '▼'}</b>{c >= 0 ? '+' : ''}{c.toFixed(1)}%</>}</span>
                                    </td>,
                                  ];
                                })}
                                {view.openMonths.map(m => [<td key={m} className="amt none"><span>-</span></td>, <td key={m + 'c'} className="chg none"><span>-</span></td>])}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                  <div className="grid">
                    <div className="card">
                      <Hd c="or" i="bar">월별 매출 · 순매출 <span>단위 천원</span></Hd>
                      <div className="bd"><div className="ch m"><canvas id="cMSales" /></div></div>
                    </div>
                    <div className="card">
                      <Hd c="pu" i="coin">월별 인건비 · 경비 <span>단위 천원</span></Hd>
                      <div className="bd"><div className="ch m"><canvas id="cMCost" /></div></div>
                    </div>
                    <div className="card">
                      <Hd c="pk" i="updn">월별 순익 <span>단위 천원</span></Hd>
                      <div className="bd"><div className="ch m"><canvas id="cMProfit" /></div></div>
                    </div>
                  </div>

                  <div className="sec">사업아이템별<span>월 마감 기준 · 단위 천원</span></div>
                  <div className="grid">
                    <div className="card">
                      <Hd c="or" i="line">아이템별 월 매출</Hd>
                      <div className="bd"><Legend id="cUSales" names={view.mUnits.sales} colorFn={mColor} /><div className="ch s"><canvas id="cUSales" /></div></div>
                    </div>
                    <div className="card">
                      <Hd c="or" i="line">아이템별 월 순매출</Hd>
                      <div className="bd"><Legend id="cUNet" names={view.mUnits.net} colorFn={mColor} /><div className="ch s"><canvas id="cUNet" /></div></div>
                    </div>
                    <div className="card">
                      <Hd c="pu" i="line">아이템별 월 비용 <span>인건비 + 경비</span></Hd>
                      <div className="bd"><Legend id="cUCost" names={view.mUnits.cost} colorFn={mColor} /><div className="ch s"><canvas id="cUCost" /></div></div>
                    </div>
                    <div className="card">
                      <Hd c="pk" i="line">아이템별 월 순익</Hd>
                      <div className="bd"><Legend id="cUProfit" names={view.mUnits.profit} colorFn={mColor} /><div className="ch s"><canvas id="cUProfit" /></div></div>
                    </div>
                    <div className="card">
                      <Hd c="tl" i="pie">순매출 비중</Hd>
                      <div className="bd">
                        <div className="pies">
                          {view.prevCum && (
                            <div>
                              <h3>전월누계</h3>
                              <div className="pch"><canvas id="cPiePrev" /></div>
                              <p>{`${view.prevCum.range} · ${chun(netTotal(view.prevCum))}`}</p>
                            </div>
                          )}
                          <div>
                            <h3>{cur.label}</h3>
                            <div className="pch"><canvas id="cPieCur" /></div>
                            <p>{`${cur.label} · ${chun(netTotal(cur))}`}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="card">
                      <Hd c="tl" i="pct">순매출 비중 Ⅱ <span>사업아이템별 비중 증감</span></Hd>
                      <div className="bd">
                        <ShareTable prev={view.prevCum} cur={cur} prevLabel={view.prevCum ? `전월누계(${view.prevCum.range})` : '전월누계'} curLabel={cur.label} colorFn={mColor} />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </section>

            {/* ===== WEEKLY: 「종합(주)」 주차 ===== */}
            <section className={vis('weekly')}>
              {!lw ? (
                <div className="center">표시할 주차 실적이 없습니다.</div>
              ) : (
                <>
                  <div className="grid">
                    <div className="card">
                      <Hd c="bl" i="cal">주계 — {lw.label}
                        <span>
                          {lw.period}{pw ? ' · 전주 대비' : ''} · 비용 입력 완료분 기준
                          {view.pending.length > 0 && ` · ${view.pending.map(w => w.label).join(', ')} 비용 미입력 제외`}
                        </span>
                      </Hd>
                      <div className="bd">
                        <KpiRow data={lw} sub={pw ? k => <Chg v={pct(lw[k], pw[k])} /> : null} />
                      </div>
                    </div>
                    <div className="card">
                      <Hd c="tl" i="cal">누계 — {lw.month}월
                        <span>{cumWeeks[0].label} ~ {lw.label} · {cumWeeks[0].period.split('~')[0]} ~ {lw.period.split('~')[1]}</span>
                      </Hd>
                      <div className="bd">
                        <KpiRow data={cum} sub={() => `${cumWeeks.length}개 주차 합계`} />
                      </div>
                    </div>
                  </div>
                  <div className="grid">
                    <div className="card">
                      <Hd c="bl" i="bar">매출 및 순매출 <span>단위 천원</span></Hd>
                      <div className="bd">
                        <div className="ch"><canvas id="cSales" /></div>
                        <div className="hint">점선 — 최근 30일(달력일) 일평균 매출·순매출 이동평균. 위로 향하면 최근 한 달 흐름이 좋아지는 중, 아래로 향하면 나빠지는 중</div>
                      </div>
                    </div>
                    <div className="card">
                      <Hd c="or" i="coin">주차별 비용 <span>단위 천원</span></Hd>
                      <div className="bd">
                        <div className="ch"><canvas id="cCost" /></div>
                        <div className="hint">점선(4주 이동평균) — 최근 4주 비용 평균, 내려가면 비용 수준 감소</div>
                      </div>
                    </div>
                    <div className="card">
                      <Hd c="pk" i="updn">주차별 순익 <span>단위 천원</span></Hd>
                      <div className="bd">
                        <div className="ch"><canvas id="cProfit" /></div>
                        <div className="hint">점선 — 최근 30일(달력일) 일평균 순익 이동평균. 위로 향하면 최근 한 달 흐름이 개선 중, 아래로 향하면 악화 중</div>
                      </div>
                    </div>
                    <div className="card">
                      <Hd c="tl" i="pct">비용 커버율 <span>순매출 ÷ 총비용</span></Hd>
                      <div className="bd"><div className="ch"><canvas id="cCover" /></div></div>
                    </div>
                  </div>
                </>
              )}
            </section>

            {/* ===== BUSINESS: 2열 — 매출·순매출 / 순익·비용 커버율 / 순매출 비중·비중 Ⅱ / 재고자산 회전율 ===== */}
            <section className={vis('business')}>
              <div className="grid">
                <div className="card">
                  <Hd c="bl" i="line">사업아이템별 주차 매출 추이 <span>단위 천원</span></Hd>
                  <div className="bd">
                    {view.salesUnits.length > 0 ? (
                      <><Legend id="cUnitSales" names={view.salesUnits} colorFn={wColor} /><div className="ch s"><canvas id="cUnitSales" /></div></>
                    ) : (
                      <div className="center" style={{ padding: '60px 0' }}>사업아이템별 매출 데이터가 아직 반영되지 않았습니다. 시트를 한 번 수정하면 반영됩니다.</div>
                    )}
                  </div>
                </div>

                <div className="card">
                  <Hd c="or" i="line">사업아이템별 주차 순매출 추이 <span>단위 천원</span></Hd>
                  <div className="bd"><Legend id="cUnitTrend" names={view.trendUnits} colorFn={wColor} /><div className="ch s"><canvas id="cUnitTrend" /></div></div>
                </div>

                <div className="card">
                  <Hd c="pk" i="updn">사업아이템별 주차 순익 추이 <span>단위 천원</span></Hd>
                  <div className="bd"><Legend id="cUnitProfit" names={view.profitUnits} colorFn={wColor} /><div className="ch s"><canvas id="cUnitProfit" /></div></div>
                </div>

                <div className="card">
                  <Hd c="tl" i="pct">사업아이템별 주차 비용 커버율 <span>순매출 ÷ (인건비 + 경비)</span></Hd>
                  <div className="bd"><Legend id="cUnitCover" names={view.trendUnits} colorFn={wColor} /><div className="ch s"><canvas id="cUnitCover" /></div></div>
                </div>

                <div className="card">
                  <Hd c="tl" i="pie">순매출 비중 <span>단위 천원</span></Hd>
                  <div className="bd">
                    <div className="pies">
                      {view.bPrevCum && (
                        <div>
                          <h3>전월누계</h3>
                          <div className="pch"><canvas id="cBPiePrev" /></div>
                          <p>{`${view.bPrevCum.range} · ${chun(netTotal(view.bPrevCum))}`}</p>
                        </div>
                      )}
                      {wCur && (
                        <div>
                          <h3>{wCur.label}</h3>
                          <div className="pch"><canvas id="cBPieCur" /></div>
                          <p>{`${wCur.label} · ${chun(netTotal(wCur))}`}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="card">
                  <Hd c="tl" i="pct">순매출 비중 Ⅱ <span>사업아이템별 비중 증감</span></Hd>
                  <div className="bd">
                    <ShareTable prev={view.bPrevCum} cur={wCur} prevLabel={view.bPrevCum ? `전월누계(${view.bPrevCum.range})` : '전월누계'} curLabel={wCur ? wCur.label : '당월'} colorFn={wColor} />
                  </div>
                </div>

                {latestInv && (
                  <div className="card">
                    <Hd c="tl" i="turn">
                      <b className="invbig">{latestInv.turnover != null ? latestInv.turnover.toFixed(1) + '회' : '—'}</b>
                      재고자산 회전율 — 브랜드별
                      <span>와치베이(구매일 기준) · 업계 평균 {INV_BENCHMARK.toFixed(1)}회</span>
                    </Hd>
                    <div className="bd">
                      <div className="lg">
                        <button className="all" onClick={() => showAll('cInvByBrand')}>전체</button>
                        {invLegendItems.map(n => (
                          <button key={n} className={(off.cInvByBrand || []).includes(n) ? 'off' : ''} onClick={() => toggle('cInvByBrand', n)}>
                            <i style={{ background: invLegendColor(n) }} />{n}
                          </button>
                        ))}
                      </div>
                      <div className="ch inv"><canvas id="cInvByBrand" /></div>
                      <div className="invnote">재고자산 회전율은 지금 보유한 재고가 전부 팔리는 데 걸리는 기간을 뜻합니다. 연 1회전이면 재고 전체가 소진되는 데 약 1년, 연 2회전이면 약 6개월이 걸린다는 의미입니다. 숫자가 높을수록 재고가 빠르게 소진된다는 의미입니다. 보유 재고가 없는 구간은 선이 끊겨 표시됩니다.</div>
                      {inv.t && <div className="stampInv">재고 수불부 데이터 기준 {fmtT(inv.t)}</div>}
                    </div>
                  </div>
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);