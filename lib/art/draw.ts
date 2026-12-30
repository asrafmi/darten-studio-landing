export const CO4 = '#FF5B35';
export const c01 = (x: number) => Math.max(0, Math.min(1, x));
export const sm4 = (x: number) => {
  x = c01(x);
  return x * x * (3 - 2 * x);
};
export const rnd = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
// satu sel: sq 0 = titik (desain), sq 1 = piksel (kode)
export function cell(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, sq: number) {
  if (w < 0.3) return;
  if (sq > 0.97) {
    g.fillRect(x - w / 2, y - h / 2, w, h);
    return;
  }
  g.beginPath();
  if (sq < 0.03 && w === h) g.arc(x, y, w / 2, 0, 6.2832);
  else g.roundRect(x - w / 2, y - h / 2, w, h, (Math.min(w, h) / 2) * (1 - sq));
  g.fill();
}
export const FN = '"Inter Tight Variable", "Inter Variable", sans-serif';
function R4(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, f: string) {
  g.fillStyle = f;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
}
/** Layar chat, spreadsheet, dan catatan yang berantakan (titik awal hero). */
export function messy(g: CanvasRenderingContext2D, W: number, H: number) {
  g.fillStyle = '#0B0B0B';
  g.fillRect(0, 0, W, H);
  const u = Math.min(W, H) / 640,
    tall = H > W;
  type Shape = (x: number, y: number, w: number, h: number) => void;
  type Piece = [number, number, number, number, number, Shape];
  const put = (x: number, y: number, r: number, w: number, h: number, f: Shape) => {
    g.save();
    g.translate(x * W, y * H);
    g.rotate(r);
    f((-w * u) / 2, (-h * u) / 2, w * u, h * u);
    g.restore();
  };
  const chat =
    (c: string, n: number, tail: number): Shape =>
    (x, y, w, h) => {
      R4(g, x, y, w, h, 34 * u, c);
      for (let i = 0; i < n; i++)
        R4(g, x + 28 * u, y + (26 + i * 34) * u, (w - 56 * u) * (i === n - 1 ? 0.55 : 0.95), 16 * u, 8 * u, '#111');
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(tail > 0 ? x + w - 60 * u : x + 60 * u, y + h - 4);
      g.lineTo(tail > 0 ? x + w - 10 * u : x + 10 * u, y + h + 32 * u);
      g.lineTo(tail > 0 ? x + w - 20 * u : x + 20 * u, y + h - 20 * u);
      g.fill();
    };
  const sheet: Shape = (x, y, w, h) => {
    R4(g, x, y, w, h, 12 * u, '#D9D9D4');
    for (let r = 0; r < 5; r++)
      for (let c = 0; c < 4; c++)
        R4(
          g,
          x + (14 + (c * (w / u - 24)) / 4) * u,
          y + (14 + (r * (h / u - 24)) / 5) * u,
          w / 4 - 14 * u,
          h / 5 - 14 * u,
          4 * u,
          r === 0 ? '#111' : (r * 4 + c) % 5 === 0 ? CO4 : '#8A8A86',
        );
  };
  const note: Shape = (x, y, w, h) => {
    R4(g, x, y, w, h, 10 * u, CO4);
    [0, 1, 2].forEach((i) => R4(g, x + 26 * u, y + (40 + i * 44) * u, w - (52 + i * 34) * u, 16 * u, 8 * u, '#111'));
  };
  const P: Piece[] = tall
    ? [
        [0.34, 0.16, -0.12, 340, 150, chat('#F4F4F1', 3, -1)],
        [0.72, 0.36, 0.1, 330, 116, chat('#8A8A86', 2, 1)],
        [0.3, 0.55, 0.16, 330, 250, sheet],
        [0.74, 0.66, -0.14, 240, 200, note],
        [0.4, 0.87, -0.05, 420, 116, chat('#F4F4F1', 2, -1)],
      ]
    : [
        [0.13, 0.25, -0.13, 300, 150, chat('#F4F4F1', 3, -1)],
        [0.4, 0.2, 0.09, 330, 230, sheet],
        [0.67, 0.24, -0.1, 310, 116, chat('#8A8A86', 2, 1)],
        [0.89, 0.33, 0.15, 220, 210, note],
        [0.2, 0.73, 0.12, 250, 220, note],
        [0.45, 0.74, -0.07, 360, 150, chat('#F4F4F1', 3, -1)],
        [0.75, 0.75, 0.1, 340, 240, sheet],
      ];
  P.forEach((p) => put(...p));
}
