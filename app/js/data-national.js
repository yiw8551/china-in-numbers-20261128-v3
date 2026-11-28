// National-level data for the atlas: headline indicators, long time series and the
// society indicators. Every figure is an official published number; each entry names
// its source and the year it describes so the Sources view can print them side by
// side. Units are stated on every series so nothing is read out of context.
//
// Main sources: National Bureau of Statistics (NBS), Statistical Communiqué on the
// 2024 National Economic and Social Development (published 28 Feb 2025); China
// Statistical Yearbook; the 7th National Population Census (2020); General
// Administration of Customs; CNNIC's 55th Statistical Report (Jan 2025).

export const HEADLINE = [
  { label: 'Population', value: '1,408.28 m', note: 'year-end total, down 1.39 m in the year', source: 'NBS Communiqué', year: 2024 },
  { label: 'GDP', value: '¥134.91 tn', note: 'up 5.0% in real terms on 2023', source: 'NBS Communiqué', year: 2024 },
  { label: 'GDP per person', value: '¥95,749', note: 'about US$13,300 at the 2024 average rate', source: 'NBS Communiqué', year: 2024 },
  { label: 'Urbanisation', value: '67.00%', note: '943.50 m people live in towns and cities', source: 'NBS Communiqué', year: 2024 },
  { label: 'Life expectancy', value: '79.0 yrs', note: 'up from about 35 years in 1949', source: 'National Health Commission', year: 2024 },
  { label: 'Income per person', value: '¥41,314', note: 'disposable income, up 5.1% in real terms', source: 'NBS Communiqué', year: 2024 },
];

// GDP at current prices, trillion yuan, selected years (NBS, post-census revisions).
export const GDP_MILESTONES = [
  { year: 1978, gdp: 0.37 },
  { year: 1990, gdp: 1.91 },
  { year: 2000, gdp: 10.03 },
  { year: 2010, gdp: 41.21 },
  { year: 2015, gdp: 68.89 },
  { year: 2020, gdp: 101.36 },
  { year: 2024, gdp: 134.91 },
];

// Real GDP growth, percent on the year before (NBS).
export const GDP_GROWTH = [
  { year: 2015, growth: 7.0 },
  { year: 2016, growth: 6.8 },
  { year: 2017, growth: 6.9 },
  { year: 2018, growth: 6.7 },
  { year: 2019, growth: 6.0 },
  { year: 2020, growth: 2.2 },
  { year: 2021, growth: 8.4 },
  { year: 2022, growth: 3.0 },
  { year: 2023, growth: 5.2 },
  { year: 2024, growth: 5.0 },
];

// Year-end population, hundred million people (NBS yearbooks; 2020 is the census).
export const POPULATION_SERIES = [
  { year: 1949, pop: 5.42 },
  { year: 1960, pop: 6.67 },
  { year: 1970, pop: 8.30 },
  { year: 1980, pop: 9.87 },
  { year: 1990, pop: 11.43 },
  { year: 2000, pop: 12.67 },
  { year: 2010, pop: 13.41 },
  { year: 2020, pop: 14.12 },
  { year: 2024, pop: 14.08 },
];

// Share of the population living in towns and cities, percent (NBS).
export const URBAN_SERIES = [
  { year: 1949, urban: 10.6 },
  { year: 1978, urban: 17.9 },
  { year: 2000, urban: 36.2 },
  { year: 2010, urban: 50.0 },
  { year: 2020, urban: 63.9 },
  { year: 2024, urban: 67.0 },
];

// Births and deaths, ten thousand people (NBS Communiqués).
export const BIRTHS_DEATHS = [
  { year: 2015, births: 1655, deaths: 975 },
  { year: 2016, births: 1786, deaths: 977 },
  { year: 2017, births: 1723, deaths: 986 },
  { year: 2018, births: 1523, deaths: 994 },
  { year: 2019, births: 1465, deaths: 998 },
  { year: 2020, births: 1200, deaths: 997 },
  { year: 2021, births: 1062, deaths: 1014 },
  { year: 2022, births: 956, deaths: 1041 },
  { year: 2023, births: 902, deaths: 1110 },
  { year: 2024, births: 954, deaths: 1093 },
];

// Age structure at year-end 2024 (NBS Communiqué): shares of the whole population.
export const AGE_STRUCTURE = [
  { band: 'Aged 0–15', share: 17.1, people: '239.99 m' },
  { band: 'Aged 16–59', share: 60.9, people: '857.98 m' },
  { band: 'Aged 60 and over', share: 22.0, people: '310.31 m' },
];
export const AGE_NOTE = 'People aged 65 and over numbered 220.23 m, 15.6% of the population (NBS, 2024).';

// Disposable income per person, yuan (NBS household survey).
export const INCOME_SERIES = [
  { year: 2015, income: 21966 },
  { year: 2016, income: 23821 },
  { year: 2017, income: 25974 },
  { year: 2018, income: 28228 },
  { year: 2019, income: 30733 },
  { year: 2020, income: 32189 },
  { year: 2021, income: 35128 },
  { year: 2022, income: 36883 },
  { year: 2023, income: 39218 },
  { year: 2024, income: 41314 },
];
export const INCOME_SPLIT_2024 = { urban: 54188, rural: 23119, source: 'NBS Communiqué', year: 2024 };

// Value added by sector, share of GDP 2024 (NBS Communiqué).
export const SECTORS = [
  { sector: 'Services', share: 56.7, value: '¥76.56 tn' },
  { sector: 'Industry & construction', share: 36.5, value: '¥49.21 tn' },
  { sector: 'Agriculture', share: 6.8, value: '¥9.14 tn' },
];

// Foreign trade in goods, 2024 (General Administration of Customs).
export const TRADE = [
  { flow: 'Exports', value: 25.45, note: 'up 7.1%' },
  { flow: 'Imports', value: 18.39, note: 'up 2.3%' },
];
export const TRADE_TOTAL = { value: '¥43.85 tn', note: 'total trade in goods, up 5.0% on 2023', source: 'Customs', year: 2024 };

// Society and daily-life indicators, each with its own source and year.
export const SOCIETY = [
  { label: 'High-speed rail', value: '48,000 km', note: 'operating mileage, the world\u2019s largest network', source: 'China State Railway', year: 2024 },
  { label: 'Internet users', value: '1.108 bn', note: '78.6% of the population is online', source: 'CNNIC 55th Report', year: 2024 },
  { label: 'New-energy vehicles', value: '31.40 m', note: 'electric and hybrid cars on the road', source: 'Ministry of Public Security', year: 2024 },
  { label: 'Grain harvest', value: '706.5 Mt', note: 'first harvest above 700 million tonnes', source: 'NBS Communiqué', year: 2024 },
  { label: 'Research & development', value: '¥3.61 tn', note: '2.68% of GDP spent on R&D', source: 'NBS Communiqué', year: 2024 },
  { label: 'Air quality', value: '29.3 µg/m³', note: 'average PM2.5 across 339 cities', source: 'Ministry of Ecology & Environment', year: 2024 },
  { label: 'Electricity use', value: '9.85 tn kWh', note: 'up 6.8% on the year before', source: 'National Energy Administration', year: 2024 },
  { label: 'Invention patents granted', value: '1.045 m', note: 'grants in the year', source: 'CNIPA', year: 2024 },
];

// The full figure list the Sources view prints: figure, value, source, year.
export const FIGURE_INDEX = [
  { figure: 'Population, year-end', value: '1,408.28 m', source: 'NBS Communiqué', year: 2024 },
  { figure: 'Births / deaths', value: '9.54 m / 10.93 m', source: 'NBS Communiqué', year: 2024 },
  { figure: 'GDP', value: '¥134.91 tn', source: 'NBS Communiqué', year: 2024 },
  { figure: 'GDP per person', value: '¥95,749', source: 'NBS Communiqué', year: 2024 },
  { figure: 'Urbanisation rate', value: '67.00%', source: 'NBS Communiqué', year: 2024 },
  { figure: 'Disposable income per person', value: '¥41,314', source: 'NBS Communiqué', year: 2024 },
  { figure: 'Disposable income, urban / rural', value: '¥54,188 / ¥23,119', source: 'NBS Communiqué', year: 2024 },
  { figure: 'Trade in goods', value: '¥43.85 tn', source: 'General Administration of Customs', year: 2024 },
  { figure: 'Life expectancy', value: '79.0 years', source: 'National Health Commission', year: 2024 },
  { figure: 'High-speed rail mileage', value: '48,000 km', source: 'China State Railway', year: 2024 },
  { figure: 'Internet users', value: '1.108 bn', source: 'CNNIC 55th Report', year: 2024 },
  { figure: 'Grain output', value: '706.5 Mt', source: 'NBS Communiqué', year: 2024 },
  { figure: 'Provincial GDP and population', value: '31 regions', source: 'Provincial statistical bureaus', year: 2024 },
  { figure: 'Population by province, census', value: '31 regions', source: '7th National Population Census', year: 2020 },
];
