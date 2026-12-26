// Empreinte de la chambre : chambre.py et ses textures. Même calcul dans chambre.py. Sert à ne jamais recalculer la chambre ni sa lumière pour rien.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
const sha = (b) => createHash('sha256').update(b).digest('hex');
export const FICHIER = new URL('./chambre.empreinte', import.meta.url);
export const lue = (f = FICHIER) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').trim() : '');
export function empreinte(textures) {
  const script = fs.readFileSync(new URL('./chambre.py', import.meta.url), 'utf8').replace(/\r/g, '');
  const L = fs.readdirSync(textures).filter((f) => f.endsWith('.jpg')).sort();
  return sha([sha(script), ...L.map((f) => f + ' ' + sha(fs.readFileSync(`${textures}/${f}`)))].join('\n'));
}
