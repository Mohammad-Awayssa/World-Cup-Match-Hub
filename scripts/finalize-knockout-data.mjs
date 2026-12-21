import { readFile, writeFile } from 'node:fs/promises';

const path = new URL('../src/data/matches.json', import.meta.url);
const document = JSON.parse(await readFile(path, 'utf8'));
const results = {
  73: ['South Africa', 'Canada', 0, 1],
  74: ['Germany', 'Paraguay', 1, 1, 3, 4],
  75: ['Netherlands', 'Morocco', 1, 1, 2, 3],
  76: ['Brazil', 'Japan', 2, 1],
  77: ['France', 'Sweden', 3, 0],
  78: ["Côte d'Ivoire", 'Norway', 1, 2],
  79: ['Mexico', 'Ecuador', 2, 0],
  80: ['England', 'Congo DR', 2, 1],
  81: ['USA', 'Bosnia and Herzegovina', 2, 0],
  82: ['Belgium', 'Senegal', 3, 2],
  83: ['Portugal', 'Croatia', 2, 1],
  84: ['Spain', 'Austria', 3, 0],
  85: ['Switzerland', 'Algeria', 2, 0],
  86: ['Argentina', 'Cabo Verde', 3, 2],
  87: ['Colombia', 'Ghana', 1, 0],
  88: ['Australia', 'Egypt', 1, 1, 2, 4],
  89: ['Paraguay', 'France', 0, 1],
  90: ['Canada', 'Morocco', 0, 3],
  91: ['Brazil', 'Norway', 1, 2],
  92: ['Mexico', 'England', 2, 3],
  93: ['Portugal', 'Spain', 0, 1],
  94: ['USA', 'Belgium', 1, 4],
  95: ['Argentina', 'Egypt', 3, 2],
  96: ['Switzerland', 'Colombia', 0, 0, 4, 3],
  97: ['France', 'Morocco', 2, 0],
  98: ['Spain', 'Belgium', 2, 1],
  99: ['Norway', 'England', 1, 2],
  100: ['Argentina', 'Switzerland', 3, 1],
  101: ['France', 'Spain', 0, 2],
  102: ['England', 'Argentina', 1, 2],
  103: ['France', 'England', 4, 6],
  104: ['Spain', 'Argentina', 1, 0],
};
const codes = {
  'South Africa': 'za', Canada: 'ca', Germany: 'de', Paraguay: 'py', Netherlands: 'nl', Morocco: 'ma', Brazil: 'br', Japan: 'jp', France: 'fr', Sweden: 'se', "Côte d'Ivoire": 'ci', Norway: 'no', Mexico: 'mx', Ecuador: 'ec', England: 'gb-eng', 'Congo DR': 'cd', USA: 'us', 'Bosnia and Herzegovina': 'ba', Belgium: 'be', Senegal: 'sn', Portugal: 'pt', Croatia: 'hr', Spain: 'es', Austria: 'at', Switzerland: 'ch', Algeria: 'dz', Argentina: 'ar', 'Cabo Verde': 'cv', Colombia: 'co', Ghana: 'gh', Australia: 'au', Egypt: 'eg',
};

for (const match of document.matches) {
  const result = results[match.matchNumber];
  if (!result) continue;
  const [homeTeam, awayTeam, homeScore, awayScore, homePenalties = null, awayPenalties = null] = result;
  Object.assign(match, {
    homeTeam,
    awayTeam,
    homeCode: codes[homeTeam],
    awayCode: codes[awayTeam],
    status: 'finished',
    homeScore,
    awayScore,
    homePenalties,
    awayPenalties,
    winner: homeScore > awayScore ? homeTeam : awayScore > homeScore ? awayTeam : homePenalties > awayPenalties ? homeTeam : awayTeam,
  });
}

document.lastUpdated = '2026-07-19';
document.source = 'FIFA World Cup 2026 official match results';
await writeFile(path, `${JSON.stringify(document, null, 2)}\n`);
