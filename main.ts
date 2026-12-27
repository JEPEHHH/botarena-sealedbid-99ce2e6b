import { buildDossier } from './vendor/makefun-game.ts';
import { writeFileSync, mkdirSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/dossier.json', buildDossier('/output', {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
}));
