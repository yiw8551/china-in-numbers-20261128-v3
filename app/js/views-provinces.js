// The provinces explorer: a tile map of the 31 regions, a table you can sort by any
// column, and a detail panel for the region you pick. This module — and the
// province dataset it imports — loads only when a visitor opens the Provinces
// view, so it never weighs on the first load (see the dossier's Totals line).

import { PROVINCES, NATIONAL, METRICS, metricOf, shareOfGdp } from './data-provinces.js';
import { compareBars, tileShade, ACCENT, SECOND } from './charts.js';

const state = { metric: 'gdp', selected: 'Guangdong', sortKey: 'gdp', sortDir: -1 };

function metric() {
  return METRICS.find((m) => m.key === state.metric);
}

function province(name) {
  return PROVINCES.find((p) => p.name === name);
}

function rankOf(p, key) {
  return [...PROVINCES].sort((a, b) => metricOf(b, key) - metricOf(a, key)).findIndex((x) => x.name === p.name) + 1;
}

function tileMap() {
  const values = PROVINCES.map((p) => metricOf(p, state.metric));
  const min = Math.min(...values);
  const max = Math.max(...values);
  const tiles = PROVINCES.map((p) => {
    const t = (metricOf(p, state.metric) - min) / (max - min || 1);
    const sel = p.name === state.selected ? ' is-selected' : '';
    const dark = t > 0.55 ? ' tile-dark' : '';
    return `<button type="button" class="tile${sel}${dark}" data-province="${p.name}"
      style="grid-column:${p.col + 1};grid-row:${p.row + 1};background:${tileShade(t)}"
      title="${p.name}: ${metric().format(p)}">
      <span class="tile-name">${p.name}</span><span class="tile-value">${metric().format(p)}</span>
    </button>`;
  }).join('');
  return `<div class="tile-map" role="group" aria-label="Tile map of the 31 regions">${tiles}</div>
    <p class="map-legend"><span>Smaller</span><span class="legend-ramp"></span><span>Larger</span>
    <span class="legend-note">${metric().label}, 2024 — one square per region, laid out by geography</span></p>`;
}

function table() {
  const rows = [...PROVINCES].sort((a, b) => {
    const d = metricOf(a, state.sortKey) - metricOf(b, state.sortKey);
    return state.sortDir * d;
  });
  const arrow = (key) => (state.sortKey === key ? (state.sortDir === -1 ? ' ↓' : ' ↑') : '');
  const body = rows.map((p) => `
    <tr data-province="${p.name}" class="${p.name === state.selected ? 'is-selected' : ''}">
      <td>${p.name}</td>
      <td class="num">${(p.pop / 100).toFixed(1)} m</td>
      <td class="num">¥${Math.round(p.gdp / 10).toLocaleString('en-US')} bn</td>
      <td class="num">¥${p.perCapita.toLocaleString('en-US')}</td>
      <td class="num">${shareOfGdp(p).toFixed(1)}%</td>
    </tr>`).join('');
  return `
  <table class="data-table province-table">
    <thead><tr>
      <th data-sort="name">Region</th>
      <th data-sort="pop">Population${arrow('pop')}</th>
      <th data-sort="gdp">GDP${arrow('gdp')}</th>
      <th data-sort="perCapita">GDP per person${arrow('perCapita')}</th>
      <th>Share of GDP</th>
    </tr></thead>
    <tbody>${body}</tbody>
  </table>`;
}

function detail() {
  const p = province(state.selected);
  const bars = compareBars([
    { label: p.name, value: p.perCapita, color: ACCENT },
    { label: 'China', value: NATIONAL.perCapita, color: SECOND },
  ], { format: (v) => '¥' + v.toLocaleString('en-US'), height: 120 });
  return `
  <div class="detail-head">
    <h3>${p.name}</h3>
    <p class="detail-sub">Rank ${rankOf(p, 'gdp')} of 31 by GDP · Rank ${rankOf(p, 'pop')} by population</p>
  </div>
  <dl class="detail-figures">
    <div><dt>Population</dt><dd>${(p.pop / 100).toFixed(2)} m</dd></div>
    <div><dt>GDP</dt><dd>¥${Math.round(p.gdp / 10).toLocaleString('en-US')} bn</dd></div>
    <div><dt>Share of national GDP</dt><dd>${shareOfGdp(p).toFixed(1)}%</dd></div>
  </dl>
  <h4 class="detail-chart-title">GDP per person against the national figure</h4>
  ${bars}
  <p class="caption">Population is the year-end resident population, 2024; GDP at current prices.
  Source: ${p.name} statistical bureau, 2024 communiqué; NBS for the national figure.</p>`;
}

export function provincesView() {
  const switcher = METRICS.map((m) => `
    <button type="button" class="toggle-btn${m.key === state.metric ? ' is-on' : ''}" data-metric="${m.key}">${m.label}</button>`).join('');
  return `
  <section class="view">
    <div class="view-head">
      <h2>Provinces</h2>
      <p class="lede">Thirty-one regions, one country: Guangdong alone produces a tenth of national
      GDP, and a resident of Beijing earns on paper more than four times one of Gansu. Pick a square
      on the map — or a row in the table — to inspect a region.</p>
    </div>
    <article class="panel">
      <div class="panel-head">
        <h3>The map, one square per region</h3>
        <div class="toggle" role="group" aria-label="Map measure">${switcher}</div>
      </div>
      <div class="province-top">
        <div id="tile-map">${tileMap()}</div>
        <div class="detail-side" id="province-detail">${detail()}</div>
      </div>
    </article>
    <article class="panel">
      <h3>All 31 regions, 2024</h3>
      <div id="province-table">${table()}</div>
      <p class="caption">Click a column heading to sort by it; click a row to inspect that region.
      Source: provincial statistical bureaus, 2024 communiqués.</p>
    </article>
  </section>`;
}

// Re-renders the parts that depend on state, then re-wires their controls.
export function mountProvinces() {
  const rerender = () => {
    const map = document.getElementById('tile-map');
    const tbl = document.getElementById('province-table');
    const det = document.getElementById('province-detail');
    if (map) map.innerHTML = tileMap();
    if (tbl) tbl.innerHTML = table();
    if (det) det.innerHTML = detail();
    wire();
  };
  const wire = () => {
    document.querySelectorAll('[data-metric]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.metric = btn.dataset.metric;
        document.querySelectorAll('[data-metric]').forEach((b) => b.classList.toggle('is-on', b === btn));
        rerender();
      });
    });
    document.querySelectorAll('[data-province]').forEach((el) => {
      el.addEventListener('click', () => {
        state.selected = el.dataset.province;
        rerender();
      });
    });
    document.querySelectorAll('[data-sort]').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.dataset.sort;
        if (key === 'name') {
          state.sortKey = 'gdp';
          state.sortDir = -1;
        } else if (state.sortKey === key) {
          state.sortDir = -state.sortDir;
        } else {
          state.sortKey = key;
          state.sortDir = -1;
        }
        rerender();
      });
    });
  };
  wire();
}
