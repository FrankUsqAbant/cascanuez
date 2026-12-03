/**
 * Trama botánica (componente 4:32): ramilletes lineales en filas alternas.
 * Misma geometría que el SVG del Figma (sprig), generada como mosaico repetible para CSS.
 */
const k = (v: number, s: number) => +(v * s).toFixed(2);
export function sprig(x: number, y: number, s = 1) {
  const a = (v: number) => k(v, s);
  return `M${x} ${y + a(26)}V${y}M${x} ${y + a(8)}c${a(-4)} ${a(-1)} ${a(-6)} ${a(-4)} ${a(-6)} ${a(-7)}c${a(3)} 0 ${a(6)} ${a(2)} ${a(6)} ${a(7)}Zm0 0c${a(4)} ${a(-1)} ${a(6)} ${a(-4)} ${a(6)} ${a(-7)}c${a(-3)} 0 ${a(-6)} ${a(2)} ${a(-6)} ${a(7)}Zm0 ${a(8)}c${a(-4)} ${a(-1)} ${a(-6)} ${a(-4)} ${a(-6)} ${a(-7)}c${a(3)} 0 ${a(6)} ${a(2)} ${a(6)} ${a(7)}Zm0 0c${a(4)} ${a(-1)} ${a(6)} ${a(-4)} ${a(6)} ${a(-7)}c${a(-3)} 0 ${a(-6)} ${a(2)} ${a(-6)} ${a(7)}Z`;
}
/** Mosaico de 2 filas (la segunda desplazada medio paso), como data-URI para background-image. */
export function tramaTile(col: string, gx: number, gy: number, s: number, filas = 2) {
  const W = gx, H = gy * filas;
  let d = '';
  for (let r = 0; r < filas; r++) {
    const y = 24 + r * gy;
    if (r % 2 === 0) d += sprig(gx / 2, y, s);
    else { d += sprig(0, y, s); d += sprig(gx, y, s); }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none"><path d="${d}" stroke="${col}" stroke-width="1"/></svg>`;
  return { url: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`, size: `${W}px ${H}px` };
}
export const TRAMA = {
  heroEscritorio: tramaTile('#2F5442', 120, 132, 1.4),
  heroMovil: tramaTile('#2F5442', 96, 120, 1.2),
  franjaEscritorio: tramaTile('#CDD3C8', 64, 72, 1, 1),
  franjaMovil: tramaTile('#CDD3C8', 56, 72, 1, 1),
};
