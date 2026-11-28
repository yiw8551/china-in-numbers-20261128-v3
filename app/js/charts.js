// Hand-built SVG charts for the atlas. Every builder takes plain data and returns an
// SVG string; there is no chart library and nothing is fetched. Colours come from
// the site palette so charts and pages always agree.

export const INK = '#262019';
export const ACCENT = '#b23a17';
export const SECOND = '#38618c';
export const GOLD = '#c98f2d';
export const FAINT = '#8d8271';
export const GRID = '#e4dac6';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function frame(width, height, inner) {
  return `<svg viewBox="0 0 ${width} ${height}" role="img" style="width:100%;height:auto;display:block">${inner}</svg>`;
}

// A line chart with a soft area fill, end-point label and light gridlines.
// points: [{x: label, y: number}]; formatY formats axis and end labels.
export function lineChart(points, { width = 560, height = 240, color = ACCENT, formatY = (v) => v, suffix = '' } = {}) {
  const padL = 44, padR = 56, padT = 14, padB = 26;
  const ys = points.map((p) => p.y);
  const min = Math.min(...ys);
  const max = Math.max(...ys);
  const rawLo = min - (max - min) * 0.25;
  const lo = min >= 0 ? Math.max(0, rawLo) : rawLo;
  const hi = max + (max - min) * 0.15;
  const X = (i) => padL + (i * (width - padL - padR)) / (points.length - 1);
  const Y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (height - padT - padB);
  let inner = '';
  for (let g = 0; g <= 3; g++) {
    const v = lo + ((hi - lo) * g) / 3;
    const y = Y(v);
    inner += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`;
    inner += `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="${FAINT}">${esc(formatY(v))}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(i).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' ');
  const area = `${path} L${X(points.length - 1).toFixed(1)},${height - padB} L${X(0).toFixed(1)},${height - padB} Z`;
  inner += `<path d="${area}" fill="${color}" opacity="0.10"/>`;
  inner += `<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`;
  points.forEach((p, i) => {
    if (i === 0 || i === points.length - 1 || points.length <= 8) {
      inner += `<circle cx="${X(i)}" cy="${Y(p.y)}" r="3" fill="${color}"/>`;
      inner += `<text x="${X(i)}" y="${height - 8}" text-anchor="middle" font-size="10" fill="${FAINT}">${esc(p.x)}</text>`;
    }
  });
  const last = points[points.length - 1];
  inner += `<text x="${X(points.length - 1) + 8}" y="${Y(last.y) + 4}" font-size="12" font-weight="700" fill="${INK}">${esc(formatY(last.y))}${esc(suffix)}</text>`;
  return frame(width, height, inner);
}

// Vertical bars with the value printed over each bar; good for growth rates.
export function barChart(points, { width = 560, height = 240, color = ACCENT, formatY = (v) => v, suffix = '' } = {}) {
  const padL = 36, padR = 10, padT = 22, padB = 26;
  const max = Math.max(...points.map((p) => p.y)) * 1.15;
  const step = (width - padL - padR) / points.length;
  const barW = Math.min(38, step * 0.62);
  let inner = `<line x1="${padL}" y1="${height - padB}" x2="${width - padR}" y2="${height - padB}" stroke="${GRID}"/>`;
  points.forEach((p, i) => {
    const h = (p.y / max) * (height - padT - padB);
    const x = padL + step * i + (step - barW) / 2;
    const y = height - padB - h;
    inner += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="2" fill="${p.color || color}"/>`;
    inner += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${INK}">${esc(formatY(p.y))}${esc(suffix)}</text>`;
    inner += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="10" fill="${FAINT}">${esc(p.x)}</text>`;
  });
  return frame(width, height, inner);
}

// Two series of bars side by side per year (births against deaths).
export function pairedBars(rows, { width = 560, height = 240 } = {}) {
  const padL = 40, padR = 10, padT = 22, padB = 26;
  const max = Math.max(...rows.flatMap((r) => [r.a, r.b])) * 1.12;
  const step = (width - padL - padR) / rows.length;
  const barW = Math.min(15, step * 0.34);
  let inner = `<line x1="${padL}" y1="${height - padB}" x2="${width - padR}" y2="${height - padB}" stroke="${GRID}"/>`;
  rows.forEach((r, i) => {
    const cx = padL + step * i + step / 2;
    const ha = (r.a / max) * (height - padT - padB);
    const hb = (r.b / max) * (height - padT - padB);
    inner += `<rect x="${(cx - barW - 1).toFixed(1)}" y="${(height - padB - ha).toFixed(1)}" width="${barW}" height="${ha.toFixed(1)}" fill="${ACCENT}"/>`;
    inner += `<rect x="${(cx + 1).toFixed(1)}" y="${(height - padB - hb).toFixed(1)}" width="${barW}" height="${hb.toFixed(1)}" fill="${SECOND}"/>`;
    if (i === rows.length - 1) {
      inner += `<text x="${(cx - barW / 2 - 1).toFixed(1)}" y="${(height - padB - ha - 5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="600" fill="${INK}">${r.a.toLocaleString('en-US')}</text>`;
      inner += `<text x="${(cx + barW / 2 + 1).toFixed(1)}" y="${(height - padB - hb - 5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="600" fill="${INK}">${r.b.toLocaleString('en-US')}</text>`;
    }
    inner += `<text x="${cx.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="9.5" fill="${FAINT}">${esc(r.x)}</text>`;
  });
  return frame(width, height, inner);
}

// A donut for shares that sum to 100, with the labels around it. The canvas is
// wider than the ring so the percentage labels never spill past the edges.
export function donut(parts, { size = 340 } = {}) {
  const cx = size / 2, cy = size / 2, r = size * 0.30, thick = size * 0.13;
  const colors = [SECOND, GOLD, ACCENT];
  let angle = -90;
  let inner = '';
  parts.forEach((p, i) => {
    const sweep = (p.share / 100) * 360;
    const a0 = (angle * Math.PI) / 180;
    const a1 = ((angle + sweep) * Math.PI) / 180;
    const large = sweep > 180 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    inner += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="${thick}"/>`;
    const mid = ((angle + sweep / 2) * Math.PI) / 180;
    const lx = cx + (r + thick * 0.85) * Math.cos(mid);
    const ly = cy + (r + thick * 0.85) * Math.sin(mid);
    inner += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">${p.share}%</text>`;
    angle += sweep;
  });
  inner += `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="12" fill="${FAINT}">GDP by sector</text>`;
  inner += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">2024</text>`;
  return frame(size, size, inner);
}

// One horizontal stacked bar for the age structure.
export function stackedBar(parts, { width = 560, height = 92 } = {}) {
  const colors = [SECOND, GOLD, ACCENT];
  const barY = 16, barH = 34;
  let x = 0;
  let inner = '';
  parts.forEach((p, i) => {
    const w = (p.share / 100) * width;
    inner += `<rect x="${x.toFixed(1)}" y="${barY}" width="${Math.max(0, w - 2).toFixed(1)}" height="${barH}" fill="${colors[i % colors.length]}"/>`;
    inner += `<text x="${(x + w / 2).toFixed(1)}" y="${barY + barH / 2 + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${p.share}%</text>`;
    inner += `<text x="${(x + w / 2).toFixed(1)}" y="${barY + barH + 22}" text-anchor="middle" font-size="11" fill="${INK}">${esc(p.band)}</text>`;
    inner += `<text x="${(x + w / 2).toFixed(1)}" y="${barY + barH + 38}" text-anchor="middle" font-size="10" fill="${FAINT}">${esc(p.people)}</text>`;
    x += w;
  });
  return frame(width, height, inner);
}

// Two horizontal bars comparing one region with the national figure.
export function compareBars(rows, { width = 520, height = 120, format = (v) => v } = {}) {
  const max = Math.max(...rows.map((r) => r.value)) * 1.08;
  const labelW = 108, valueW = 92;
  const barArea = width - labelW - valueW;
  let inner = '';
  rows.forEach((r, i) => {
    const y = 14 + i * 52;
    const w = (r.value / max) * barArea;
    inner += `<text x="${labelW - 8}" y="${y + 17}" text-anchor="end" font-size="12" font-weight="600" fill="${INK}">${esc(r.label)}</text>`;
    inner += `<rect x="${labelW}" y="${y}" width="${w.toFixed(1)}" height="24" rx="2" fill="${r.color}"/>`;
    inner += `<text x="${labelW + w + 8}" y="${y + 17}" font-size="12.5" font-weight="700" fill="${INK}">${esc(format(r.value))}</text>`;
  });
  return frame(width, height, inner);
}

// A choropleth made of one square tile per region. shade(t) turns a 0..1 position
// between the metric's min and max into a fill colour; the caller supplies it so
// the map and its legend always agree. Tiles are buttons in the page, so this
// builder returns the tiles as HTML, not SVG.
export function tileShade(t) {
  const stops = ['#efe3cd', '#e3c491', '#d29a4e', '#c07a24', '#b23a17'];
  const idx = Math.min(stops.length - 1, Math.floor(t * stops.length));
  return stops[idx];
}
