// La liste des robots, dans l'ordre du menu, et les tables que lisent le moteur, l'image, le son et l'affichage.
// Ajouter un robot : son fichier, une ligne d'import, son nom dans PERSOS.
import karim from './karim.js';
import sied from './sied.js';
import lame from './lame.js';
import pole from './pole.js';
import piston from './piston.js';
import givre from './givre.js';
import bobine from './bobine.js';
import ressort from './ressort.js';
import dylan from './dylan.js';
import vatsan from './vatsan.js';
import lucas from './lucas.js';
import kenan from './kenan.js';
import houssam from './houssam.js';
import { COMMUNES } from './commun.js';
export const PERSOS = { karim, sied, lame, pole, piston, givre, bobine, ressort, dylan, vatsan, lucas, kenan, houssam };
export const ORDRE = Object.keys(PERSOS);
/** réunit un champ de tous les robots ; deux robots ne peuvent pas employer le même nom */
const table = (champ, commun = {}) => {
  const T = Object.assign(Object.create(null), commun);
  for (const k of ORDRE)
    for (const n in PERSOS[k][champ]) {
      if (n in T) throw new Error(`${champ}.${n} (${k}) existe déjà`);
      T[n] = PERSOS[k][champ][n];
    }
  return T;
};
export const ACTIONS = table('actions', COMMUNES), // techniques, par nom d'action
  TIRS = table('tirs'), // projectiles
  ZONES = table('zones'), // zones au sol et attaques des territoires
  RECUS = table('recus'), // messages réseau propres à un robot
  EVENEMENTS = table('evenements'), // réactions en image et en son
  COUPS = table('coups'), // coups qui ont leur propre bruit
  MORT = table('mort', { choc: 'au choc des territoires' }); // « A démonte B … »
