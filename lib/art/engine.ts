import { CO4, FN, c01, sm4, rnd, cell, messy } from './draw';
import { GLY } from './glyphs';
import { createRibbons, type Ribbons } from './ribbons';

/** Status satu <canvas data-c="..."> yang dianimasikan. */
type Item = {
  el: HTMLCanvasElement;
  k: string;
  i: number;
  on: boolean;
  g: CanvasRenderingContext2D;
  t0?: number;
  w?: number;
  h?: number;
  done?: boolean;
  p?: number;
  n: number;
  m: number;
  s: number;
  rx?: number;
  ry?: number;
  A?: Uint8ClampedArray;
  P?: HTMLCanvasElement;
  mid?: HTMLCanvasElement;
  sm?: HTMLCanvasElement;
  sx?: CanvasRenderingContext2D;
  bl?: HTMLCanvasElement;
  pts?: [number, number, number, number][];
};
type Draw = (
  o: Item,
  w: number,
  h: number,
  t: number,
  still: boolean,
  vh: number,
  small: boolean,
  fresh: boolean,
) => boolean;

/**
 * Menggerakkan semua efek titik/piksel di halaman.
 * Komponen cukup menandai elemen dengan data-c, data-sweep, data-scrub, data-led, data-panel, atau data-poster.
 */
export class ArtEngine {
  private alive = false;
  private raf = 0;
  private q = 1;
  private n = 0;
  private sum = 0;
  private last = 0;
  private its: Item[] = [];
  private texts: { el: HTMLElement; c: string }[] = [];
  private led: HTMLElement | null = null;
  private panel: HTMLElement | null = null;
  private poster: HTMLImageElement | null = null;
  private io?: IntersectionObserver;
  private so?: IntersectionObserver;
  private rb?: Ribbons;
  private rbx = false;
  private three?: typeof import('three');
  private px?: number;
  private py = 0;
  private pt = 0;
  private scroll = () => {
    this.kick();
  };
  private move = (e: PointerEvent) => {
    this.px = e.clientX;
    this.py = e.clientY;
    this.pt = performance.now();
    this.kick();
  };

  constructor(private root: HTMLElement) {}

  start() {
    this.alive = true;
    this.q = 1;
    this.panel = this.root.querySelector<HTMLElement>('[data-panel]');
    this.poster = this.root.querySelector<HTMLImageElement>('[data-poster]');
    import('three').then(
      (T) => {
        this.three = T;
        this.kick();
      },
      () => {
        this.rbx = true;
        this.kick();
      },
    );
    this.its = [...this.root.querySelectorAll<HTMLCanvasElement>('canvas[data-c]')]
      .map((el) => ({
        el,
        k: el.dataset.c!,
        i: +(el.dataset.i || 0),
        on: false,
        g: el.getContext('2d')!,
        n: 0,
        m: 0,
        s: 0,
      }))
      .filter((o) => o.g);
    this.texts = [...this.root.querySelectorAll<HTMLElement>('[data-scrub]')].map((el) => ({
      el,
      c: getComputedStyle(el).color,
    }));
    this.led = this.root.querySelector<HTMLElement>('[data-led]');
    document.addEventListener('scroll', this.scroll, true);
    window.addEventListener('resize', this.scroll);
    window.addEventListener('pointermove', this.move);
    if ('IntersectionObserver' in window) {
      this.io = new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            const o = this.its.find((x) => x.el === e.target);
            if (o) {
              o.on = e.isIntersecting;
              if (o.on && !o.t0) o.t0 = performance.now();
            }
          });
          this.kick();
        },
        { rootMargin: '0px 0px -6% 0px' },
      );
      this.its.forEach((o) => this.io!.observe(o.el));
      this.so = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              this.so!.unobserve(e.target);
              this.sweep(e.target as HTMLElement);
            }
          }),
        { rootMargin: '0px 0px -12% 0px' },
      );
      this.root.querySelectorAll('[data-sweep]').forEach((e) => this.so!.observe(e));
    } else
      this.its.forEach((o) => {
        o.on = true;
        o.t0 = 1;
      });
    const go = () => {
      if (this.alive) {
        this.its.forEach((o) => {
          o.w = 0;
        });
        this.kick();
      }
    };
    this.kick();
    if (document.fonts && document.fonts.load) document.fonts.load('600 40px "Inter Tight"').then(go, go);
  }

  destroy() {
    this.alive = false;
    this.rb?.free();
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.io?.disconnect();
    this.so?.disconnect();
    document.removeEventListener('scroll', this.scroll, true);
    window.removeEventListener('resize', this.scroll);
    window.removeEventListener('pointermove', this.move);
  }

  private still() {
    return !window.matchMedia || matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  private ink(el: HTMLElement, col: string, dim: string, p: number) {
    // sapuan koral di huruf
    const s = el.style,
      a = p * 118 - 9;
    s.backgroundImage =
      'linear-gradient(90deg,' +
      col +
      ' ' +
      (a - 5) +
      '%,' +
      CO4 +
      ' ' +
      a +
      '%,' +
      CO4 +
      ' ' +
      (a + 2) +
      '%,' +
      dim +
      ' ' +
      (a + 7) +
      '%)';
    s.webkitBackgroundClip = s.backgroundClip = 'text';
    s.webkitTextFillColor = 'transparent';
  }
  private clean(el: HTMLElement) {
    const s = el.style;
    s.backgroundImage = s.webkitBackgroundClip = s.backgroundClip = s.webkitTextFillColor = '';
  }
  private sweep(el: HTMLElement) {
    if (this.still()) return;
    const col = getComputedStyle(el).color,
      t0 = performance.now();
    const f = (t: number) => {
      const p = c01((t - t0) / 1000);
      if (p >= 1 || !this.alive) {
        this.clean(el);
        return;
      }
      this.ink(el, col, 'rgba(128,128,128,0)', 1 - Math.pow(1 - p, 2));
      requestAnimationFrame(f);
    };
    f(t0);
  }
  private kick() {
    if (!this.raf && this.alive) this.raf = requestAnimationFrame((t) => this.frame(t));
  }
  private frame(t: number) {
    this.raf = 0;
    if (!this.alive) return;
    const still = this.still(),
      vh = Math.min(window.innerHeight, 1000),
      small = window.innerWidth <= 860;
    if (this.last && t - this.last < 200) {
      this.n = (this.n || 0) + 1;
      this.sum = (this.sum || 0) + t - this.last;
      if (this.n > 40) {
        if (this.sum / this.n > 30 && this.q > 0.5) {
          this.q -= 0.25;
          this.its.forEach((o) => {
            if (o.k === 'hero') o.w = 0;
          });
        }
        this.n = this.sum = 0;
      }
    }
    this.last = t;
    this.texts.forEach(({ el, c }) => {
      const r = el.getBoundingClientRect();
      const p = still ? 1 : c01((vh * 0.86 - r.top) / (r.height + vh * 0.3));
      if (p >= 1) this.clean(el);
      else if (r.top < window.innerHeight + 200)
        this.ink(
          el,
          c === 'rgb(11, 11, 11)' ? '#0B0B0B' : '#FFFFFF',
          c === 'rgb(11, 11, 11)' ? '#BDBDB8' : '#4A4A48',
          p,
        );
      if (p >= 1 && c !== 'rgb(11, 11, 11)') el.style.color = '#FFFFFF';
    });
    let more = false;
    this.its.forEach((o) => {
      if (!o.on) return;
      const w = o.el.clientWidth,
        h = o.el.clientHeight;
      if (!w || !h) return;
      const d = Math.min(window.devicePixelRatio || 1, 2),
        fresh = o.w !== w || o.h !== h;
      if (fresh) {
        o.w = w;
        o.h = h;
        o.el.width = Math.round(w * d);
        o.el.height = Math.round(h * d);
        o.g.setTransform(d, 0, 0, d, 0, 0);
        o.done = false;
      }
      const go = (this as unknown as Record<string, Draw | undefined>)['d_' + o.k];
      if (go && !o.done) more = go.call(this, o, w, h, t, still, vh, small, fresh) || more;
    });
    if (more && !still && !document.hidden) this.kick();
    else if (document.hidden) setTimeout(() => this.kick(), 700);
  }
  private grid(o: Item, src: CanvasImageSource, W: number, H: number) {
    // gambar jadi petak warna kecil untuk titik dan piksel
    const mw = o.n * 2,
      mh = o.m * 2;
    if (!o.mid) {
      o.mid = document.createElement('canvas');
      o.sm = document.createElement('canvas');
      o.sx = o.sm.getContext('2d', { willReadFrequently: true })!;
    }
    if (!o.sm || !o.sx) return new Uint8ClampedArray();
    if (o.mid.width !== mw || o.mid.height !== mh) {
      o.mid.width = mw;
      o.mid.height = mh;
    }
    if (o.sm.width !== o.n || o.sm.height !== o.m) {
      o.sm.width = o.n;
      o.sm.height = o.m;
    }
    const m = o.mid.getContext('2d')!;
    m.imageSmoothingQuality = 'high';
    m.globalCompositeOperation = 'copy';
    m.drawImage(src, 0, 0, W, H, 0, 0, mw, mh);
    o.sx.fillStyle = '#0B0B0B';
    o.sx.fillRect(0, 0, o.n, o.m);
    o.sx.drawImage(o.mid, 0, 0, o.n, o.m);
    return o.sx.getImageData(0, 0, o.n, o.m).data;
  }
  private glass(o: Item, w: number, h: number, src: CanvasImageSource) {
    // pita tajam dengan pendaran cahaya
    const g = o.g,
      r = Math.min(w, h),
      G = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, r * 0.85);
    G.addColorStop(0, 'rgba(96,44,28,.55)');
    G.addColorStop(0.55, 'rgba(48,26,20,.35)');
    G.addColorStop(1, 'rgba(11,11,11,0)');
    g.fillStyle = G;
    g.fillRect(0, 0, w, h);
    g.drawImage(src, 0, 0, w, h);
    if (!o.bl) o.bl = document.createElement('canvas');
    const bw = Math.round(w / 14),
      bh = Math.round(h / 14);
    if (o.bl.width !== bw || o.bl.height !== bh) {
      o.bl.width = bw;
      o.bl.height = bh;
    }
    const b = o.bl.getContext('2d')!;
    b.globalCompositeOperation = 'copy';
    if ('filter' in b) b.filter = 'blur(2px)';
    b.drawImage(src, 0, 0, bw, bh);
    const ga = g.globalAlpha;
    g.globalCompositeOperation = 'lighter';
    g.globalAlpha = ga * 0.42;
    g.imageSmoothingQuality = 'high';
    g.drawImage(o.bl, 0, 0, w, h);
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = ga;
  }
  private d_hero(o: Item, w: number, h: number, t: number, still: boolean, vh: number, small: boolean, fresh: boolean) {
    const g = o.g;
    if (fresh || !o.A) {
      o.n = Math.round((small ? 54 : 124) * Math.max(0.75, this.q));
      o.s = w / o.n;
      o.m = Math.ceil(h / o.s);
      const c = document.createElement('canvas');
      c.width = small ? 760 : 1600;
      c.height = Math.round((c.width * h) / w);
      messy(c.getContext('2d')!, c.width, c.height);
      o.A = this.grid(o, c, c.width, c.height).slice();
    }
    if (!this.rb && !this.rbx) {
      if (this.three) {
        try {
          this.rb = createRibbons(this.three);
        } catch {
          this.rbx = true;
        }
      } else if (t - (o.t0 || t) > 12000) this.rbx = true;
    }
    const r = o.el.getBoundingClientRect(),
      p = still ? 1 : c01((vh * (small ? 0.6 : 0.52) - r.top) / (vh * 0.34));
    if (this.panel) this.panel.style.transform = p >= 1 ? '' : 'scale(' + (0.84 + 0.16 * sm4(p)).toFixed(4) + ')';
    const sharp = sm4((p - 0.45) / 0.55),
      k = w / r.width,
      inn = this.px !== undefined && !still;
    const T = 10,
      q = ((t - (o.t0 || t)) / 1000) % T;
    let f = q < 1.5 ? 0 : q < 3.5 ? sm4((q - 1.5) / 2) : q < 9 ? 1 : 1 - sm4(q - 9);
    f = Math.max(f, sm4(p * 2.2));
    o.rx = o.rx || 0;
    o.ry = o.ry || 0;
    o.rx += ((inn ? c01(this.py / vh) - 0.5 : 0) * 0.5 - o.rx) * 0.06;
    o.ry += ((inn ? c01(this.px! / window.innerWidth) - 0.5 : 0) * 0.8 - o.ry) * 0.06;
    let src: HTMLCanvasElement | null = null,
      W = 0,
      H = 0;
    if (this.rb && this.rb.ok()) {
      if (f > 0 || sharp > 0) {
        const d = Math.min(window.devicePixelRatio || 1, 1.75) * this.q;
        W = sharp > 0 ? Math.round(w * d) : o.n * 3;
        H = Math.round((W * h) / w);
        this.rb.draw(W, H, still ? 0 : t / 1000 - (o.t0 || 0) / 1000, o.rx, o.ry, p);
        src = this.rb.cv;
      }
    } else if (this.poster && this.poster.complete && this.poster.naturalWidth) {
      // tanpa 3D: gambar diam, dipotong pas di tengah
      if (!o.P || fresh) {
        o.P = document.createElement('canvas');
        o.P.width = Math.round(w);
        o.P.height = Math.round(h);
        const z = Math.min(w, h) * (small ? 1.02 : 1);
        o.P.getContext('2d')!.drawImage(this.poster, (w - z) / 2, (h - z) / 2, z, z);
      }
      src = o.P;
      W = o.P.width;
      H = o.P.height;
    }
    g.fillStyle = '#0B0B0B';
    g.fillRect(0, 0, w, h);
    if (sharp >= 1 && src) {
      this.glass(o, w, h, src);
      return !still;
    }
    let B: Uint8ClampedArray | null = null;
    if (src && f > 0) {
      try {
        B = this.grid(o, src, W, H);
      } catch {}
    }
    if (!B) f = 0;
    const s = o.s,
      front = f * (o.n + 40) - 17,
      mx = ((this.px ?? -1e9) - r.left) * k,
      my = (this.py - r.top) * k,
      hot = Math.max(0, 1 - (t - (this.pt || -9e9)) / 900),
      R = s * 9,
      fade = src ? 1 - c01((sharp - 0.35) / 0.5) : 1;
    let i = 0;
    g.globalAlpha = fade;
    if (fade > 0)
      for (let y = 0; y < o.m; y++)
        for (let x = 0; x < o.n; x++, i += 4) {
          const e = B ? c01((front - x + (rnd(x, y) - 0.5) * 14) / 9) : 0,
            D = (e > 0.5 && B ? B : o.A)!,
            near = 1 - Math.abs(e * 2 - 1);
          let cr = D[i],
            cg = D[i + 1],
            cb = D[i + 2];
          if (e > 0.5) {
            const m = Math.max(cr, cg, cb),
              u = m > 20 ? Math.min(255, 48 + m * 1.15) / m : 1;
            cr = (cr * u) | 0;
            cg = (cg * u) | 0;
            cb = (cb * u) | 0;
          }
          const lum = (cr * 0.3 + cg * 0.59 + cb * 0.11) / 255,
            top = e > 0.5 ? Math.max(cr, cg, cb) / 255 : lum;
          let z = s * (0.16 + 0.74 * Math.sqrt(top));
          const X = x * s + s / 2,
            Y = y * s + s / 2;
          let sq = e;
          if (near > 0.05) z *= 1 - near * 0.45;
          if (hot > 0) {
            const dx = X - mx,
              dy = Y - my,
              q2 = dx * dx + dy * dy;
            if (q2 < R * R) {
              const v = (1 - Math.sqrt(q2) / R) * hot;
              z = Math.max(z, s * 0.9 * v);
              sq = 1 - sq * (1 - v);
              if (v > 0.25) {
                cr = 255;
                cg = 91;
                cb = 53;
              }
            }
          }
          if (near > 0.3 && rnd(y, x) > 0.7) {
            cr = 255;
            cg = 91;
            cb = 53;
          } else if (top < 0.09) cr = cg = cb = 34;
          g.fillStyle = 'rgb(' + cr + ',' + cg + ',' + cb + ')';
          cell(g, X - near * s * 1.2, Y, z + near * s * 2.2, z, sq); // jejak memanjang = motion blur
        }
    g.globalAlpha = 1;
    if (sharp > 0.1 && src) {
      g.globalAlpha = c01((sharp - 0.1) / 0.6);
      this.glass(o, w, h, src);
      g.globalAlpha = 1;
    }
    return true;
  }
  private d_div(o: Item, w: number, h: number) {
    // hitam larut jadi terang
    const g = o.g,
      s = Math.max(9, w / 110),
      n = Math.ceil(w / s),
      m = Math.ceil(h / s);
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#ECECE8';
    for (let y = 0; y < m; y++)
      for (let x = 0; x <= n; x++) {
        const v = c01((y + 1) / (m - 1) + (rnd(x, y) - 0.5) * 0.28);
        cell(
          g,
          x * s + s / 2,
          y * s + s / 2,
          (s + 0.6) * Math.pow(v, 0.8),
          (s + 0.6) * Math.pow(v, 0.8),
          sm4(v * 1.5 - 0.4),
        );
      }
    o.done = true;
    return false;
  }
  private d_cover(o: Item, w: number, h: number, t: number, still: boolean) {
    const g = o.g,
      p = still ? 1 : (t - (o.t0 || t) - 120) / 1300;
    g.clearRect(0, 0, w, h);
    if (p >= 1) {
      o.done = true;
      return false;
    }
    const s = Math.max(11, w / 46),
      n = Math.ceil(w / s),
      m = Math.ceil(h / s);
    for (let y = 0; y < m; y++)
      for (let x = 0; x < n; x++) {
        const e = c01(p * 2.3 - (x / n) * 0.9 - (y / m) * 0.2 - rnd(x, y) * 0.25),
          z = (s + 1) * (1 - e);
        if (z < 0.5) continue;
        g.fillStyle = e > 0.15 && rnd(y, x) > 0.8 ? CO4 : '#DCDCD6';
        cell(g, x * s + s / 2, y * s + s / 2, z * (e > 0 ? 1.35 - e * 0.35 : 1), z, e > 0 ? e : 1);
      }
    return true;
  }
  private d_glyph(o: Item, w: number, h: number, t: number, still: boolean) {
    const g = o.g,
      G = GLY[o.i],
      s = w / 14,
      p = still ? 9 : (t - (o.t0 || t)) / 1000;
    g.clearRect(0, 0, w, h);
    const r = o.el.getBoundingClientRect(),
      mx = (this.px ?? -1e9) - r.left,
      my = this.py - r.top,
      hot = Math.max(0, 1 - (t - (this.pt || -9e9)) / 1200),
      mix = o.i / 3;
    for (let y = 0; y < 14; y++)
      for (let x = 0; x < 14; x++) {
        const c = (G[y - 1] || '')[x - 1] || '.',
          e = sm4(p * 1.6 - (x + y) * 0.05),
          on = c !== '.',
          wob = Math.sin(t / 700 + x * 0.6 + y * 0.4);
        let z = s * (on ? 0.16 + 0.66 * e + (still ? 0 : wob * 0.04) : 0.16);
        const X = x * s + s / 2,
          Y = y * s + s / 2,
          dd = Math.hypot(X - mx, Y - my);
        if (hot > 0 && dd < s * 3) z = Math.max(z, s * 0.8 * hot * (1 - dd / (s * 3)));
        g.fillStyle = on ? (c === 'o' ? CO4 : '#F4F4F1') : '#4A4A48';
        cell(g, X, Y, z, z, on ? (rnd(x + o.i, y) < mix ? 1 : 0) : 0);
      }
    return true;
  }
  private d_wave(o: Item, w: number, h: number, t: number, still: boolean, vh: number, small: boolean) {
    const g = o.g,
      r = o.el.getBoundingClientRect(),
      goal = still ? 1 : small ? c01((vh * 0.7 - r.top) / h) : c01((vh * 0.92 - r.top) / (vh * 0.55));
    o.p = o.p === undefined ? 0 : o.p;
    o.p += (goal - o.p) * (still ? 1 : 0.09);
    g.clearRect(0, 0, w, h);
    const N = small ? Math.round(h / 13) : Math.round(w / 15),
      at = (u: number): [number, number] =>
        small
          ? [14 + Math.sin(u * Math.PI * 7) * 8, 10 + u * (h - 20)]
          : [10 + u * (w - 20), h * 0.46 + Math.sin(u * Math.PI * 8) * h * 0.2 * (1 - Math.abs(u - 0.5) * 0.4)];
    for (let i = 0; i <= N; i++) {
      const u = i / N,
        [x, y] = at(u),
        on = u <= o.p!,
        d = Math.abs(u - o.p!) * N;
      g.fillStyle = d < 1.2 && o.p! < 0.995 ? CO4 : on ? '#0B0B0B' : '#BDBDB8';
      const z = (on ? 8 : 4) + Math.max(0, 5 - d) * (o.p! < 0.995 ? 1.6 : 0);
      cell(g, x, y, z, z, sm4(u * 1.6 - 0.3));
    }
    [0, 1, 2, 3].forEach((k) => {
      let u = k / 4;
      if (small) {
        const li = o.el.nextElementSibling?.children[k] as HTMLElement | undefined;
        if (li) u = c01((li.offsetTop + 14 - 10) / (h - 20));
        if (u > 1) u = k / 4;
      }
      const [x, y] = at(small ? u : u + 0.012),
        on = o.p! >= u - 0.001;
      g.fillStyle = '#ECECE8';
      cell(g, x, y, 34, 34, k / 3);
      g.fillStyle = on ? CO4 : '#BDBDB8';
      cell(g, x, y, 22, 22, k / 3);
    });
    if (!still && Math.abs(goal - o.p!) < 0.001) return false;
    return true;
  }
  private d_led(o: Item, w: number, h: number, t: number, still: boolean, vh: number, small: boolean, fresh: boolean) {
    const el = this.led,
      g = o.g;
    if (!el) return false;
    if (fresh || !o.pts) {
      const cs = getComputedStyle(el),
        fs = parseFloat(cs.fontSize),
        lh = parseFloat(cs.lineHeight),
        s = (o.s = fs / 17),
        n = Math.ceil(w / s),
        m = Math.ceil(h / s);
      const c = document.createElement('canvas');
      c.width = n * 4;
      c.height = m * 4;
      const x = c.getContext('2d', { willReadFrequently: true })!,
        k = 4 / s;
      x.scale(k, k);
      x.font = '600 ' + fs + 'px ' + FN;
      if ('letterSpacing' in x) x.letterSpacing = -0.03 * fs + 'px';
      x.textBaseline = 'alphabetic';
      x.fillStyle = '#FFF';
      const words = (el.textContent ?? '').trim().split(/\s+/),
        lines = [''];
      words.forEach((q: string) => {
        const u = (lines[lines.length - 1] + ' ' + q).trim();
        if (x.measureText(u).width > w && lines[lines.length - 1]) lines.push(q);
        else lines[lines.length - 1] = u;
      });
      lines.forEach((L, i) => x.fillText(L, 0, i * lh + lh * 0.5 + fs * 0.35));
      const d = x.getImageData(0, 0, c.width, c.height).data;
      const pts: [number, number, number, number][] = (o.pts = []);
      for (let y = 0; y < m; y++)
        for (let X = 0; X < n; X++) {
          let a = 0;
          for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) a += d[((y * 4 + j) * c.width + X * 4 + i) * 4 + 3];
          a /= 4080;
          if (a > 0.22) pts.push([X * s + s / 2, y * s + s / 2, c01(a * 1.25), rnd(X, y)]);
        }
      if (o.pts.length) el.style.color = 'transparent';
    }
    const r = o.el.getBoundingClientRect(),
      mx = (this.px ?? -1e9) - r.left,
      my = this.py - r.top,
      hot = Math.max(0, 1 - (t - (this.pt || -9e9)) / 1100),
      p = still ? 9 : (t - (o.t0 || t)) / 1000,
      s = o.s;
    g.clearRect(0, 0, w, h);
    o.pts!.forEach(([x, y, a, q]) => {
      const e = sm4(p * 1.3 - (x / w) * 0.8 - q * 0.3);
      if (e <= 0) return;
      const z = s * 0.92 * a * e;
      let c = e < 0.85 && q > 0.4 ? CO4 : '#F4F4F1';
      const dd = Math.hypot(x - mx, y - my);
      if (hot > 0 && dd < 90 && 1 - dd / 90 > 0.35 * (2 - hot)) c = CO4;
      g.fillStyle = c;
      cell(g, x, y, z + (1 - e) * s * 2, z, sm4((x / w) * 2 - 0.5));
    });
    return p < 2.4 || hot > 0;
  }
}
