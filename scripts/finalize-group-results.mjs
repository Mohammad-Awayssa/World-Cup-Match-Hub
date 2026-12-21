import { readFile, writeFile } from 'node:fs/promises';

const path = new URL('../src/data/matches.json', import.meta.url);
const document = JSON.parse(await readFile(path, 'utf8'));
const scores = [
  [2, 0], [2, 1], [1, 1], [4, 1], [1, 1], [1, 1], [0, 1], [2, 0],
  [7, 1], [2, 2], [1, 0], [5, 1], [0, 0], [1, 1], [1, 1], [2, 2],
  [3, 1], [1, 4], [3, 0], [3, 1], [1, 1], [4, 2], [1, 0], [1, 3],
  [1, 1], [4, 1], [6, 0], [1, 0], [2, 0], [0, 1], [3, 0], [0, 1],
  [5, 1], [2, 1], [0, 0], [0, 4], [4, 0], [0, 0], [2, 2], [1, 3],
  [2, 0], [3, 0], [3, 2], [1, 2], [5, 0], [0, 0], [0, 1], [1, 0],
  [2, 1], [3, 1], [0, 3], [4, 2], [0, 3], [1, 0], [0, 2], [2, 1],
  [1, 1], [1, 3], [3, 2], [0, 0], [1, 4], [5, 0], [0, 0], [0, 1],
  [1, 1], [1, 5], [0, 2], [2, 1], [0, 0], [3, 1], [3, 3], [1, 3],
];

for (const match of document.matches) {
  if (match.stage !== 'Group Stage') continue;
  const [homeScore, awayScore] = scores[match.matchNumber - 1];
  if (homeScore == null || awayScore == null) throw new Error(`Missing result for match ${match.matchNumber}`);
  Object.assign(match, {
    status: 'finished',
    homeScore,
    awayScore,
    homePenalties: null,
    awayPenalties: null,
    winner: homeScore === awayScore ? null : homeScore > awayScore ? match.homeTeam : match.awayTeam,
  });
}

await writeFile(path, `${JSON.stringify(document, null, 2)}\n`);
