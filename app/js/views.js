// The four views that ship in the first load: overview, people, economy and
// sources. Each returns the HTML for its section; the provinces explorer lives in
// views-provinces.js and is imported only when a visitor opens it, which keeps the
// first load small. Charts come from charts.js, figures from data-national.js —
// every number printed here carries its source and year beside it.

import {
  HEADLINE, GDP_MILESTONES, GDP_GROWTH, POPULATION_SERIES, URBAN_SERIES,
  BIRTHS_DEATHS, AGE_STRUCTURE, AGE_NOTE, INCOME_SERIES, INCOME_SPLIT_2024,
  SECTORS, TRADE, TRADE_TOTAL, SOCIETY, FIGURE_INDEX,
} from './data-national.js';
import { lineChart, barChart, pairedBars, donut, stackedBar, compareBars, ACCENT, SECOND } from './charts.js';

function statCards() {
  return HEADLINE.map((h) => `
    <article class="stat-card">
      <p class="stat-label">${h.label}</p>
      <p class="stat-value">${h.value}</p>
      <p class="stat-note">${h.note}</p>
      <p class="stat-source">${h.source} · ${h.year}</p>
    </article>`).join('');
}

function societyCards() {
  return SOCIETY.map((s) => `
    <article class="mini-card">
      <p class="mini-label">${s.label}</p>
      <p class="mini-value">${s.value}</p>
      <p class="mini-note">${s.note}</p>
      <p class="stat-source">${s.source} · ${s.year}</p>
    </article>`).join('');
}

export function overviewView() {
  const growth = barChart(GDP_GROWTH.map((d) => ({ x: d.year, y: d.growth })), { formatY: (v) => v.toFixed(1), suffix: '%' });
  const pop = lineChart(POPULATION_SERIES.map((d) => ({ x: d.year, y: d.pop })), { formatY: (v) => v.toFixed(1), suffix: ' bn', color: SECOND, height: 210 });
  const urban = lineChart(URBAN_SERIES.map((d) => ({ x: d.year, y: d.urban })), { formatY: (v) => Math.round(v), suffix: '%', height: 210 });
  return `
  <section class="view">
    <div class="view-head">
      <h2>China at a glance</h2>
      <p class="lede">The headline numbers of the world\u2019s second-largest economy, from the official
      statistics of 2024 — each figure with the office that published it and the year it describes.</p>
    </div>
    <div class="stat-grid">${statCards()}</div>
    <article class="panel">
      <div class="panel-head">
        <h3>Growth of the economy, 2015–2024</h3>
        <div class="toggle" role="group" aria-label="Chart measure">
          <button type="button" class="toggle-btn is-on" data-chart="growth">Growth %</button>
          <button type="button" class="toggle-btn" data-chart="level">GDP level</button>
        </div>
      </div>
      <div id="growth-chart">${growth}</div>
      <p class="caption">Real GDP growth on the year before. Switch to GDP level to see the size of the
      economy itself, from ¥0.37 trillion in 1978 to ¥134.91 trillion in 2024. Source: NBS.</p>
    </article>
    <div class="two-col">
      <article class="panel">
        <h3>Population, 1949–2024</h3>
        ${pop}
        <p class="caption">Year-end population in billions. The total peaked in 2021 and eased to
        1.408 billion at the end of 2024. Source: NBS yearbooks; 2020 census.</p>
      </article>
      <article class="panel">
        <h3>Urbanisation, 1949–2024</h3>
        ${urban}
        <p class="caption">Share of people living in towns and cities, percent. Two of every three
        people in China now live in an urban area. Source: NBS.</p>
      </article>
    </div>
    <h3 class="strip-title">Daily life in numbers</h3>
    <div class="mini-grid">${societyCards()}</div>
  </section>`;
}

// Wires the overview's chart toggle after its HTML is in the page.
export function mountOverview() {
  const box = document.getElementById('growth-chart');
  if (!box) return;
  const buttons = document.querySelectorAll('[data-chart]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.toggle('is-on', b === btn));
      if (btn.dataset.chart === 'level') {
        box.innerHTML = lineChart(GDP_MILESTONES.map((d) => ({ x: d.year, y: d.gdp })), { formatY: (v) => '¥' + v.toFixed(0) + ' tn' });
      } else {
        box.innerHTML = barChart(GDP_GROWTH.map((d) => ({ x: d.year, y: d.growth })), { formatY: (v) => v.toFixed(1), suffix: '%' });
      }
    });
  });
}

export function peopleView() {
  const births = pairedBars(BIRTHS_DEATHS.map((d) => ({ x: d.year, a: d.births, b: d.deaths })), {});
  const pop = lineChart(POPULATION_SERIES.map((d) => ({ x: d.year, y: d.pop })), { formatY: (v) => v.toFixed(1), suffix: ' bn', color: SECOND });
  return `
  <section class="view">
    <div class="view-head">
      <h2>People</h2>
      <p class="lede">1.408 billion people, growing older and more urban. Births picked up in 2024
      after seven years of falls, but deaths still outnumber them, so the total is easing down.</p>
    </div>
    <article class="panel">
      <h3>Births and deaths, 2015–2024</h3>
      <p class="legend"><span class="swatch swatch-a"></span> Births
      <span class="swatch swatch-b"></span> Deaths <span class="legend-note">ten thousand people a year</span></p>
      ${births}
      <p class="caption">Births rose to 9.54 million in 2024, the year of the dragon, after falling to
      9.02 million in 2023. Deaths were 10.93 million, so the population fell by 1.39 million in the
      year. Source: NBS Communiqués, 2015–2024.</p>
    </article>
    <article class="panel">
      <h3>Who the population is, 2024</h3>
      ${stackedBar(AGE_STRUCTURE)}
      <p class="caption">${AGE_NOTE} The working-age band (16–59) still holds three of every five
      people, but its share shrinks a little every year. Source: NBS Communiqué, 2024.</p>
    </article>
    <article class="panel">
      <h3>The long climb, 1949–2024</h3>
      ${pop}
      <p class="caption">Year-end population in billions: from 542 million at the founding of the
      People\u2019s Republic to a peak above 1.41 billion, and the first gentle decline since the 1960s.
      Source: NBS yearbooks; 2020 census.</p>
    </article>
  </section>`;
}

export function economyView() {
  const level = lineChart(GDP_MILESTONES.map((d) => ({ x: d.year, y: d.gdp })), { formatY: (v) => '¥' + v.toFixed(0) + ' tn' });
  const income = lineChart(INCOME_SERIES.map((d) => ({ x: d.year, y: d.income })), { formatY: (v) => '¥' + Math.round(v / 1000) + 'k', color: SECOND });
  const trade = compareBars(TRADE.map((t) => ({ label: t.flow, value: t.value, color: t.flow === 'Exports' ? ACCENT : SECOND })), { format: (v) => '¥' + v.toFixed(2) + ' tn', height: 120 });
  const sectorList = SECTORS.map((s) => `<li><strong>${s.sector}</strong> — ${s.value}, ${s.share}% of GDP</li>`).join('');
  return `
  <section class="view">
    <div class="view-head">
      <h2>Economy</h2>
      <p class="lede">A ¥134.91 trillion economy in 2024: services earn more than half of it,
      households earn more every year, and the surplus on goods trade is the world\u2019s largest.</p>
    </div>
    <div class="two-col">
      <article class="panel">
        <h3>Size of the economy</h3>
        ${level}
        <p class="caption">GDP at current prices, trillion yuan. China passed ¥100 trillion in 2020.
        Source: NBS, post-census revisions.</p>
      </article>
      <article class="panel donut-panel">
        <h3>What earns it, 2024</h3>
        ${donut(SECTORS)}
        <ul class="sector-list">${sectorList}</ul>
        <p class="caption">Value added by sector. Source: NBS Communiqué, 2024.</p>
      </article>
    </div>
    <div class="two-col">
      <article class="panel">
        <h3>Income per person, 2015–2024</h3>
        ${income}
        <p class="caption">Disposable income per person, yuan a year. In 2024 urban households averaged
        ¥${INCOME_SPLIT_2024.urban.toLocaleString('en-US')} and rural households
        ¥${INCOME_SPLIT_2024.rural.toLocaleString('en-US')}. Source: NBS household survey.</p>
      </article>
      <article class="panel">
        <h3>Trade in goods, 2024</h3>
        ${trade}
        <p class="caption">${TRADE_TOTAL.value} of goods crossed the border in 2024, ${TRADE_TOTAL.note.split(', ')[1] || ''}.
        Exports grew 7.1% and imports 2.3%. Source: General Administration of Customs, 2024.</p>
      </article>
    </div>
  </section>`;
}

export function sourcesView() {
  const rows = FIGURE_INDEX.map((f) => `
    <tr data-figure="${(f.figure + ' ' + f.source).toLowerCase()}">
      <td>${f.figure}</td><td class="num">${f.value}</td><td>${f.source}</td><td class="num">${f.year}</td>
    </tr>`).join('');
  return `
  <section class="view">
    <div class="view-head">
      <h2>Data &amp; sources</h2>
      <p class="lede">Every figure on this site is an official published statistic. Search the list
      to find where a number came from and the year it describes.</p>
    </div>
    <article class="panel">
      <label class="search-label" for="figure-search">Search the figures</label>
      <input id="figure-search" class="search-input" type="search" placeholder="Try \u2018rail\u2019, \u2018income\u2019 or \u2018population\u2019" autocomplete="off"/>
      <table class="data-table" id="figure-table">
        <thead><tr><th>Figure</th><th>Value</th><th>Source</th><th>Year</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="caption" id="figure-count">${FIGURE_INDEX.length} figures listed.</p>
    </article>
    <article class="panel">
      <h3>How to read these numbers</h3>
      <p class="body-text">The National Bureau of Statistics (NBS) publishes the annual Statistical
      Communiqué each February, covering the year just ended; the figures here are the 2024 edition
      unless a row says otherwise. Provincial figures come from the 31 provincial bureaus\u2019 own 2024
      communiqués and add up to the national totals to within rounding. Population counts are the
      year-end resident population — people living in a place, not registered there. Money figures
      are at current prices unless a chart says \u201creal growth\u201d.</p>
    </article>
  </section>`;
}

// Wires the figure search: typing filters the table rows in place.
export function mountSources() {
  const input = document.getElementById('figure-search');
  const count = document.getElementById('figure-count');
  if (!input) return;
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll('#figure-table tbody tr').forEach((row) => {
      const hit = !q || row.dataset.figure.includes(q);
      row.style.display = hit ? '' : 'none';
      if (hit) shown++;
    });
    if (count) count.textContent = shown + ' of ' + FIGURE_INDEX.length + ' figures listed.';
  });
}
