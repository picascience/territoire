// Range dans public/ ce que produisent Blender, les textures et les voix. À lancer depuis le dossier Territoire.
//   node outils/assets.mjs <dossier de travail>                 tout (la chambre seulement si elle a changé)
//   node outils/assets.mjs <dossier de travail> voix=lucas      la voix d'un robot, sans toucher aux autres (voix=lucas,dylan ou voix)
//   node outils/assets.mjs <dossier de travail> robot=lucas     le modèle d'un robot (rb/robots-lucas.glb), sans toucher aux autres
//   … modeles : tous les modèles · bruits : les bruitages · sons : bruitages et voix · chambre : la chambre et sa lumière
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { FICHIER, lue } from './empreinte.mjs';
import { remplace } from './robot-glb.mjs';
import { PERSOS, ORDRE } from '../src/robots/index.js';
const [S, ...quoi] = process.argv.slice(2),
  O = 'public/a',
  arrete = (m) => {
    console.error(m);
    process.exit(1);
  };
if (!S) arrete('Il manque le dossier de travail : node outils/assets.mjs <dossier> [voix=nom | robot=nom | modeles | bruits | sons | chambre]');
const demande = Object.fromEntries(quoi.map((q) => [q.split('=')[0], q.split('=')[1]?.split(',')]));
for (const q in demande) {
  if (!['voix', 'robot', 'modeles', 'bruits', 'sons', 'chambre'].includes(q)) arrete('Option inconnue : ' + q);
  for (const k of demande[q] || []) if (!ORDRE.includes(k)) arrete(`Robot inconnu : ${k}. Robots : ${ORDRE.join(', ')}`);
}
if ('robot' in demande && !demande.robot) arrete('Quel robot ? robot=nom');
const tout = !quoi.length,
  veut = (...L) => tout || L.some((q) => q in demande);
fs.mkdirSync(O + '/s', { recursive: true });

// ---------------------------------------------------------------- chambre et lumière : seulement si chambre.py ou ses textures ont changé
if (veut('chambre')) {
  const neuve = lue(`${S}/chf/chambre.empreinte`);
  if (!neuve || neuve === lue()) console.log("chambre : pas de changement, je n'y touche pas");
  else {
    const sharp = (await import('sharp')).default,
      { debruite } = await import('./debruite.mjs');
    for (const n of 'papier tapis sol couette uni oreiller petit rideau ardoise cuir maille'.split(' '))
      await sharp(`${S}/texout/${n}.jpg`).webp({ quality: 82 }).toFile(`${O}/${n}.webp`);
    let f = new Float32Array(fs.readFileSync(`${S}/chf/lm.f32`).buffer);
    const N = Math.sqrt(f.length / 3),
      M = 2.4,
      o = Buffer.alloc(N * N * 3),
      raw = { width: N, height: N, channels: 3 };
    const g = (v) => {
      v = Math.min(1, Math.max(0, v / M));
      return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
    };
    f = await debruite(f, N);
    for (let i = 0; i < f.length; i++) o[i] = Math.round(g(f[i]));
    await sharp(o, { raw }).webp({ quality: 96, smartSubsample: true }).toFile(`${O}/lumiere.webp`);
    await sharp(o, { raw }).resize(2048).webp({ quality: 93, smartSubsample: true }).toFile(`${O}/lumiere-p.webp`);
    fs.copyFileSync(`${S}/chf/chambre.glb`, `${O}/chambre.glb`);
    fs.copyFileSync(`${S}/chf/chambre.json`, 'src/data/chambre.json');
    fs.copyFileSync(`${S}/chf/chambre.empreinte`, FICHIER);
    console.log('chambre : rangée');
  }
}

// ---------------------------------------------------------------- modèles
if (veut('modeles'))
  for (const f of ['robots.glb', 'decors.glb']) fs.copyFileSync(`${S}/rb/${f}`, `${O}/${f}`);
for (const k of demande.robot || []) {
  const f = `${O}/robots.glb`;
  if (!fs.existsSync(`${S}/rb/robots-${k}.glb`)) arrete(`Il manque le modèle de ${k} : ${S}/rb/robots-${k}.glb (voir outils/robots.py)`);
  fs.writeFileSync(f, remplace(fs.readFileSync(f), fs.readFileSync(`${S}/rb/robots-${k}.glb`), k));
  console.log(`modèle : ${k}`);
}

// ---------------------------------------------------------------- bruitages
if (veut('bruits', 'sons')) {
  const [I, R, F] = ['impact', 'rpg', 'scifi'].map((n) => `${S}/ga/kenney/sons-${n}/Audio/`),
    copie = (a, b) => fs.copyFileSync(a, `${O}/s/${b}.ogg`);
  // cinq prises numérotées
  for (const [n, b] of Object.entries({
    impactMetal_heavy: 'metalL',
    impactMetal_medium: 'metalM',
    impactMetal_light: 'metalP',
    impactPlate_heavy: 'plaqueL',
    impactPlate_light: 'plaqueP',
    impactGlass_medium: 'verre',
    impactGlass_light: 'verreP',
    impactPunch_heavy: 'poing',
    impactSoft_heavy: 'mou',
    impactWood_medium: 'bois',
    impactMining: 'pierre',
    footstep_carpet: 'pasT',
    footstep_concrete: 'pasP',
    footstep_wood: 'pasB',
  }))
    for (let i = 0; i < 5; i++) copie(`${I}${n}_00${i}.ogg`, b + i);
  // listes choisies
  for (const [b, L] of Object.entries({
    lame: ['knifeSlice', 'knifeSlice2', 'drawKnife1', 'drawKnife2', 'drawKnife3'],
    air: ['cloth1', 'cloth2', 'cloth3', 'cloth4'],
    clic: ['metalClick', 'metalLatch'],
  }))
    L.forEach((n, i) => copie(`${R}${n}.ogg`, b + i));
  // familles : tous les fichiers dont le nom commence pareil, cinq au plus
  const famille = (d, n, b) =>
    fs
      .readdirSync(d)
      .filter((f) => new RegExp('^' + n + '_?\\d*\\.ogg$').test(f))
      .sort()
      .slice(0, 5)
      .forEach((f, i) => copie(d + f, b + i));
  for (const [d, L] of [
    [I, 'impactTin_medium:etain impactPlank_medium:planche impactGlass_heavy:verreL footstep_snow:neige impactPunch_medium:poingM impactGeneric_light:divers'],
    [R, 'creak:grince doorClose:porte metalPot:pot bookPlace:livre handleCoins:pieces'],
    [F, 'laser:zap spaceTrash:rebut phaseJump:phase'],
  ])
    for (const q of L.split(' ')) famille(d, ...q.split(':'));
}

// ---------------------------------------------------------------- voix des territoires (synthèse vocale) : ter.prise = [fichier, début en s, vitesse, pause la plus longue en s] ; null : pas de réglage
if (veut('voix', 'sons'))
  for (const k of (!('sons' in demande) && demande.voix) || ORDRE) {
    const [f, debut, vitesse, pause = 0.3] = PERSOS[k].ter.prise;
    if (!fs.existsSync(`${S}/voix/${f}.wav`)) arrete(`Il manque la voix de ${k} : ${S}/voix/${f}.wav`);
    execFileSync('ffmpeg', [
      ...['-v', 'error', '-y', ...(debut == null ? [] : ['-ss', String(debut)]), '-i', `${S}/voix/${f}.wav`, '-af'],
      `silenceremove=start_periods=1:start_threshold=-42dB:stop_periods=-1:stop_duration=${pause}:stop_threshold=-38dB,${vitesse == null ? '' : `atempo=${vitesse},`}loudnorm=I=-17:TP=-2`,
      ...['-ac', '1', '-ar', '44100', '-c:a', 'libvorbis', '-q:a', '4', `${O}/s/voix-${k}.ogg`],
    ]);
    console.log(`voix : ${k}`);
  }
