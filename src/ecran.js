// Taille de l'écran de jeu et sens choisi sur téléphone. Quand l'appareil refuse de tourner, c'est la page qui tourne.
export const EC = { w: innerWidth, h: innerHeight, pivot: false, portrait: false };
export function majEcran(sens, tact) {
  const W = innerWidth,
    H = innerHeight,
    reel = W < H ? 'portrait' : 'paysage',
    b = document.body,
    s = b.style;
  EC.pivot = !!(tact && (sens === 'portrait' || sens === 'paysage') && sens !== reel);
  EC.w = EC.pivot ? H : W;
  EC.h = EC.pivot ? W : H;
  EC.portrait = EC.w < EC.h;
  s.width = EC.pivot ? EC.w + 'px' : '';
  s.height = EC.pivot ? EC.h + 'px' : '';
  s.transform = EC.pivot ? `translate(${W}px,0) rotate(90deg)` : '';
  for (const [c, v] of [
    ['pivot', EC.pivot],
    ['portrait', EC.portrait],
    ['etroit', EC.w <= 760],
    ['court', EC.h <= 480],
  ])
    b.classList.toggle(c, v);
}
/** position d'un doigt dans la page, même quand elle est tournée */
export const doigtEn = (e) => (EC.pivot ? [e.clientY, innerWidth - e.clientX] : [e.clientX, e.clientY]);
/** demande à l'appareil de se bloquer dans ce sens ; beaucoup de téléphones refusent, la page tourne alors elle-même */
export async function bloque(sens) {
  try {
    if (sens === 'auto') screen.orientation?.unlock?.();
    else await screen.orientation?.lock?.(sens === 'portrait' ? 'portrait' : 'landscape');
  } catch {}
}
