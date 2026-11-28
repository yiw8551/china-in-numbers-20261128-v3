// The 31 mainland provincial-level regions: population, GDP and GDP per person for
// 2024, plus each region's cell in the tile map. Figures are the ones the provincial
// statistical bureaus published in their 2024 communiqués (population is the
// year-end resident population; GDP is at current prices). Per-person GDP is the
// published figure and matches GDP divided by population to within rounding.
//
// col/row place each region on a schematic grid that keeps the real geography
// recognisable — west at the left, north at the top — one square per region.

export const NATIONAL = { population: 140828, gdp: 1349084, perCapita: 95749 };

export const PROVINCES = [
  { name: 'Guangdong', pop: 12780, gdp: 141634, perCapita: 110830, col: 5, row: 6 },
  { name: 'Jiangsu', pop: 8526, gdp: 137008, perCapita: 160694, col: 6, row: 3 },
  { name: 'Shandong', pop: 10080, gdp: 98566, perCapita: 97796, col: 5, row: 2 },
  { name: 'Zhejiang', pop: 6670, gdp: 90131, perCapita: 135509, col: 6, row: 4 },
  { name: 'Sichuan', pop: 8364, gdp: 64697, perCapita: 77307, col: 2, row: 4 },
  { name: 'Henan', pop: 9785, gdp: 63590, perCapita: 64978, col: 4, row: 3 },
  { name: 'Hubei', pop: 5834, gdp: 60013, perCapita: 102885, col: 4, row: 4 },
  { name: 'Fujian', pop: 4193, gdp: 57761, perCapita: 137858, col: 6, row: 5 },
  { name: 'Shanghai', pop: 2480, gdp: 53927, perCapita: 217447, col: 7, row: 3 },
  { name: 'Hunan', pop: 6539, gdp: 53231, perCapita: 81403, col: 4, row: 5 },
  { name: 'Anhui', pop: 6123, gdp: 50625, perCapita: 82694, col: 5, row: 3 },
  { name: 'Beijing', pop: 2183, gdp: 49843, perCapita: 228345, col: 5, row: 0 },
  { name: 'Hebei', pop: 7378, gdp: 47527, perCapita: 64415, col: 5, row: 1 },
  { name: 'Shaanxi', pop: 3962, gdp: 35538, perCapita: 89697, col: 3, row: 3 },
  { name: 'Jiangxi', pop: 4502, gdp: 34248, perCapita: 76072, col: 5, row: 4 },
  { name: 'Liaoning', pop: 4155, gdp: 32613, perCapita: 78491, col: 6, row: 2 },
  { name: 'Chongqing', pop: 3190, gdp: 32193, perCapita: 100922, col: 3, row: 4 },
  { name: 'Yunnan', pop: 4655, gdp: 31534, perCapita: 67737, col: 2, row: 6 },
  { name: 'Guangxi', pop: 5013, gdp: 28600, perCapita: 57052, col: 4, row: 6 },
  { name: 'Inner Mongolia', pop: 2388, gdp: 26315, perCapita: 110197, col: 3, row: 0 },
  { name: 'Shanxi', pop: 3445, gdp: 25495, perCapita: 74006, col: 4, row: 1 },
  { name: 'Guizhou', pop: 3857, gdp: 22667, perCapita: 58769, col: 3, row: 5 },
  { name: 'Xinjiang', pop: 2620, gdp: 20508, perCapita: 78276, col: 0, row: 1 },
  { name: 'Tianjin', pop: 1364, gdp: 18024, perCapita: 132144, col: 6, row: 1 },
  { name: 'Heilongjiang', pop: 3029, gdp: 16477, perCapita: 54397, col: 7, row: 0 },
  { name: 'Jilin', pop: 2317, gdp: 14361, perCapita: 61981, col: 7, row: 1 },
  { name: 'Gansu', pop: 2458, gdp: 13003, perCapita: 52900, col: 2, row: 2 },
  { name: 'Hainan', pop: 1048, gdp: 7936, perCapita: 75722, col: 5, row: 7 },
  { name: 'Ningxia', pop: 729, gdp: 5503, perCapita: 75482, col: 3, row: 2 },
  { name: 'Qinghai', pop: 593, gdp: 3951, perCapita: 66623, col: 1, row: 3 },
  { name: 'Tibet', pop: 370, gdp: 2763, perCapita: 74668, col: 0, row: 4 },
];

// The three measures the map and the table can switch between.
export const METRICS = [
  { key: 'gdp', label: 'GDP', unit: '¥ bn', scale: 10, format: (p) => '¥' + Math.round(p.gdp / 10).toLocaleString('en-US') + ' bn' },
  { key: 'pop', label: 'Population', unit: 'million', scale: 100, format: (p) => (p.pop / 100).toFixed(1) + ' m' },
  { key: 'perCapita', label: 'GDP per person', unit: '¥', scale: 1, format: (p) => '¥' + p.perCapita.toLocaleString('en-US') },
];

export function metricOf(province, key) {
  if (key === 'pop') return province.pop;
  if (key === 'perCapita') return province.perCapita;
  return province.gdp;
}

export function shareOfGdp(province) {
  return (province.gdp / NATIONAL.gdp) * 100;
}
