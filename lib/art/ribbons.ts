import type * as THREE from 'three';

/** Dua pita kaca yang saling mengait, digambar ke canvas WebGL terpisah. */
export function createRibbons(T: typeof THREE) {
  const NS = 180,
    NC = 18,
    HW = 0.5,
    TH = 0.075,
    n = 2 * NS * NC,
    V = 2 * NS * NC;
  const pos = new Float32Array(V * 3),
    nor = new Float32Array(V * 3),
    uv = new Float32Array(V * 3),
    idx = new Uint32Array(n * 6),
    ctr = new Float32Array(n * 3),
    order = new Uint32Array(n),
    depth = new Float32Array(n),
    quads = new Uint32Array(n * 4);
  const sg = (v: number, e: number) => Math.sign(v) * Math.pow(Math.abs(v), e),
    v3 = (x: number, y: number, z: number) => new T.Vector3(x, y, z);
  const phi = 0.4,
    th = 0.92,
    e1 = v3(Math.cos(phi), 0, Math.sin(phi)),
    e2 = v3(0, Math.cos(th), Math.sin(th)),
    N = e1.clone().cross(e2).normalize();
  e2.copy(N.clone().cross(e1)).normalize();
  const at = (a: number) =>
    e1
      .clone()
      .multiplyScalar(2.05 * sg(Math.cos(a), 0.74))
      .add(e2.clone().multiplyScalar(1.62 * sg(Math.sin(a), 0.74)));
  // titik berjarak sama di sepanjang lintasan
  const raw: THREE.Vector3[] = [],
    M = 4000;
  const len = [0];
  for (let i = 0; i <= M; i++) {
    raw.push(at((i / M) * Math.PI * 2));
    if (i) len.push(len[i - 1] + raw[i].distanceTo(raw[i - 1]));
  }
  const path: THREE.Vector3[] = [];
  for (let i = 0, j = 0; i < NS; i++) {
    const g = (len[M] * i) / NS;
    while (len[j + 1] < g) j++;
    path.push(raw[j].clone());
  }
  for (let s = 0; s < 8; s++) {
    const c = path.map((p) => p.clone());
    path.forEach((p, i) =>
      p
        .copy(c[(i + NS - 1) % NS])
        .add(c[(i + 1) % NS])
        .add(c[i])
        .add(c[i])
        .multiplyScalar(0.25),
    );
  }
  let v = 0,
    qn = 0;
  for (let k = 0; k < 2; k++) {
    const rot = new T.Matrix4().makeRotationZ(k ? -Math.PI / 4 : Math.PI / 4);
    for (let i = 0; i < NS; i++) {
      const p = path[i],
        tg = path[(i + 1) % NS]
          .clone()
          .sub(path[(i + NS - 1) % NS])
          .normalize(),
        out = tg.clone().cross(N).normalize();
      for (let c = 0; c < NC; c++) {
        const a = (c / NC) * Math.PI * 2,
          ca = Math.cos(a),
          sa = Math.sin(a),
          w = sg(ca, 0.28) * HW,
          h = sg(sa, 0.75) * TH;
        const P = p.clone().addScaledVector(N, w).addScaledVector(out, h).applyMatrix4(rot),
          Q = N.clone()
            .multiplyScalar(sg(ca, 5))
            .addScaledVector(out, sg(sa, 0.55) + 1e-4)
            .normalize()
            .transformDirection(rot);
        pos.set([P.x, P.y, P.z], v * 3);
        nor.set([Q.x, Q.y, Q.z], v * 3);
        uv.set([Math.sin((i / NS) * 12.566 + 1.1 + k * 1.4), w / HW, k], v * 3);
        v++;
        const b = k * NS * NC,
          i2 = (i + 1) % NS,
          c2 = (c + 1) % NC;
        quads.set([b + i * NC + c, b + i2 * NC + c, b + i2 * NC + c2, b + i * NC + c2], qn * 4);
        qn++;
      }
    }
  }
  for (let q = 0; q < n; q++) {
    for (let a = 0; a < 3; a++)
      ctr[q * 3 + a] =
        (pos[quads[q * 4] * 3 + a] +
          pos[quads[q * 4 + 1] * 3 + a] +
          pos[quads[q * 4 + 2] * 3 + a] +
          pos[quads[q * 4 + 3] * 3 + a]) /
        4;
    order[q] = q;
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new T.BufferAttribute(nor, 3));
  geo.setAttribute('info', new T.BufferAttribute(uv, 3));
  const ib = new T.BufferAttribute(idx, 1);
  ib.setUsage(T.DynamicDrawUsage);
  geo.setIndex(ib);
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: { t: { value: 0 } },
    vertexShader:
      'attribute vec3 info; varying vec3 n, p, i; void main(){ i = info; n = normalize(normalMatrix * normal); vec4 m = modelViewMatrix * vec4(position, 1.); p = m.xyz; gl_Position = projectionMatrix * m; }',
    fragmentShader: `varying vec3 n, p, i; uniform float t;
float h(vec2 q){ return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
float soft(vec3 r, vec3 d, float k){ return pow(max(dot(r, normalize(d)), 0.), k); }
void main(){
  vec3 v = normalize(-p), m = normalize(n); if (dot(m, v) < 0.) m = -m;
  float g = h(floor(gl_FragCoord.xy * .7)) - .5; vec3 r = reflect(-v, normalize(m + g * .05));
  float f = pow(1. - max(dot(m, v), 0.), 2.1);
  float key = soft(r, vec3(-.55, .75, .55), 5.) * .95 + soft(r, vec3(.8, -.5, .5), 6.) * .7 + soft(r, vec3(.2, .3, -1.), 3.) * .55;
  float glow = pow(.5 + .5 * i.x, 3.) * .42;
  float edge = smoothstep(.86, 1., abs(i.y));
  float l = .055 + key * .62 + glow * (1. - abs(i.y) * .45) + f * .85 + edge * .5 + g * .045;
  vec3 deep = mix(vec3(.10, .10, .105), vec3(.20, .035, .01), i.z), mid = mix(vec3(.62, .63, .66), vec3(1., .29, .13), i.z), hi = mix(vec3(1.), vec3(1., .83, .74), i.z);
  vec3 c = mix(deep, mid, smoothstep(.02, .72, l)); c = mix(c, hi, smoothstep(.62, 1.35, l));
  float a = clamp(.5 + l * .5, 0., .96); gl_FragColor = vec4(c, a); }`,
  });
  const cv = document.createElement('canvas'),
    R = new T.WebGLRenderer({
      canvas: cv,
      antialias: true,
      alpha: true,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    });
  R.outputColorSpace = T.LinearSRGBColorSpace;
  R.setClearColor(0, 0);
  const S = new T.Scene(),
    G = new T.Mesh(geo, mat),
    cam = new T.PerspectiveCamera(26, 1, 0.1, 60);
  G.frustumCulled = false;
  S.add(G);
  const mv = new T.Matrix4();
  let dead = false;
  cv.addEventListener('webglcontextlost', () => {
    dead = true;
  });
  return {
    cv,
    ok: () => !dead,
    free() {
      R.dispose();
      geo.dispose();
      mat.dispose();
      R.forceContextLoss();
    },
    draw(w: number, hh: number, t: number, rx: number, ry: number, scroll: number) {
      if (cv.width !== w || cv.height !== hh) R.setSize(w, hh, false);
      const as = w / hh;
      cam.aspect = as;
      cam.position.z = as < 1 ? (11.6 / as) * 0.98 : 11.4;
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld();
      G.rotation.set(Math.sin(t * 0.5) * 0.16 + rx, Math.sin(t * 0.37) * 0.3 + ry, t * 0.1 + scroll * 0.9);
      G.updateMatrixWorld();
      const e = mv.multiplyMatrices(cam.matrixWorldInverse, G.matrixWorld).elements;
      for (let q = 0; q < n; q++) depth[q] = e[2] * ctr[q * 3] + e[6] * ctr[q * 3 + 1] + e[10] * ctr[q * 3 + 2];
      order.sort((a, b) => depth[a] - depth[b]);
      for (let k = 0, j = 0; k < n; k++) {
        const q = order[k] * 4,
          a = quads[q],
          b = quads[q + 1],
          c = quads[q + 2],
          d = quads[q + 3];
        idx[j++] = a;
        idx[j++] = b;
        idx[j++] = c;
        idx[j++] = a;
        idx[j++] = c;
        idx[j++] = d;
      }
      ib.needsUpdate = true;
      mat.uniforms.t.value = t;
      R.render(S, cam);
    },
  };
}

export type Ribbons = ReturnType<typeof createRibbons>;
