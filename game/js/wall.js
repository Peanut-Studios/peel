// The picture: fence, paper, the piece in the hand, what falls, street and goats. One WebGL2 canvas, drawn only when asked.
import { COLS, ROWS, PH, W, H, GW, GH, SUB, DECADES } from './data.js';
import { layout, arts, pack } from './layout.js';
import { drawBill } from './posters.js';
import { rng } from './rng.js';

const CW = 128; const CH = 192; const AX = 16; const AY = 11; // atlas: 16 x 11 sheets of 128 x 192 pixels
const LAY = 13; // most layers a decade can have
const HEAD = `#version 300 es
precision highp float; precision highp int; precision highp usampler2D;
`;
// Paper of one decade at a place on the fence, for a given height. Shared by the fence itself and the piece in the hand.
const PAPER = `
uniform sampler2D uAtlas0, uAtlas1, uGrain; uniform usampler2D uMap0, uMap1; uniform sampler2D uH; uniform vec4 uCoat0, uCoat1; uniform vec2 uWood; uniform float uPx;
float hash(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
vec4 grain(vec2 p){ return texture(uGrain, p); }
// colour and whether paper is there; layer counts from 1
vec4 sheet(vec2 p, int layer, int which){
  ivec2 c = ivec2(floor(p.x), floor(p.y / 1.5)); if (c.x < 0 || c.y < 0 || c.x >= 73 || c.y >= 5) return vec4(0.);
  uvec4 m = which == 0 ? texelFetch(uMap0, ivec2(c.x, c.y + (layer - 1) * 5), 0) : texelFetch(uMap1, ivec2(c.x, c.y + (layer - 1) * 5), 0);
  vec2 org = vec2(float(c.x) - float(m.b & 15u), float(c.y) - float(m.b >> 4u)); vec2 size = vec2(float(m.a & 15u), float(m.a >> 4u));
  float s = hash(org + float(layer) * 7.13 + float(which)); float t = hash(org.yx * 1.7 + float(layer));
  vec2 half_ = size * vec2(1., 1.5) * .5; vec2 q = p - org * vec2(1., 1.5) - half_; float a = (s - .5) * .034 / max(1., size.x * .5); q = mat2(cos(a), sin(a), -sin(a), cos(a)) * q; q += (vec2(t, s) - .5) * vec2(.035, .05); q *= 1.022;
  vec2 uv = q / (half_ * 2.) + .5; vec2 e = min(uv, 1. - uv) * half_ * 2.; if (min(e.x, e.y) < 0.) return vec4(0.);
  vec2 at = (vec2(float(m.r), float(m.g)) + clamp(uv * size, vec2(.012), size - .012)) / vec2(16., 11.); vec2 g = vec2(uPx) / vec2(16., 16.5);
  vec3 col = which == 0 ? textureGrad(uAtlas0, at, vec2(g.x, 0.), vec2(0., g.y)).rgb : textureGrad(uAtlas1, at, vec2(g.x, 0.), vec2(0., g.y)).rgb;
  col *= .95 + .1 * t; float edge = smoothstep(0., .02, min(e.x, e.y)); return vec4(mix(col * .86 + .08, col, edge), 1.);
}
vec3 coat(vec2 p, int which){ vec4 c = which == 0 ? uCoat0 : uCoat1; float wood = which == 0 ? uWood.x : uWood.y; float b = p.x / .5; float k = fract(b); vec4 n = grain(vec2(p.x * .9 + floor(b) * .37, p.y * .045)); vec4 n2 = grain(p * .21);
  float line = smoothstep(.0, .035, k) * smoothstep(1., .965, k); vec3 w = mix(vec3(.47, .34, .22), vec3(.66, .5, .34), n.r) * (.86 + .2 * hash(vec2(floor(b), 3.))); vec3 v = c.rgb * (.9 + .16 * n.r + .1 * (n2.g - .5)); v = mix(v, v * .74, smoothstep(.66, .74, n2.r) * .5); return mix(v, w, wood) * mix(.62, 1., line); }
// tint: light falls from the upper left; wrinkles where the paste dried
vec3 paper(vec2 p, float h, int which){
  int l = int(h + .5); vec4 s = vec4(0.); int k = 0; for (; k < 5; k++) { if (l - k < 1) break; s = sheet(p, l - k, which); if (s.a > .5) break; }
  vec3 c = s.a > .5 ? s.rgb : coat(p, which); vec4 a = grain(p * .11 + float(l) * .137); vec4 b = grain(p * .11 + float(l) * .137 + vec2(.0035, .0035)); float w = (a.b - b.b) * (s.a > .5 ? 1. : .4);
  vec4 f = grain(p * .8); c *= 1. + w * .62; c *= .965 + .07 * f.r; if (k > 0 && s.a > .5) c *= .9; return c;
}
`;
const FRAG_WALL = `${HEAD}${PAPER}
in vec2 vP; out vec4 o; uniform vec4 uRect; uniform vec4 uPull; uniform vec4 uPull2; uniform vec4 uWet; uniform vec4 uHover; uniform float uBig; uniform float uTime;
// uPull: normal xy, front (a dot n), on. uPull2: base, arm, curl radius, thickness shown
float lifted(vec2 p){ return uPull.w > .5 && p.x > uRect.x && p.y > uRect.y && p.x < uRect.z && p.y < uRect.w ? uPull.z - dot(p, uPull.xy) : -1.; }
float height(vec2 p){ if (p.x < 0. || p.y < 0. || p.x >= 73. || p.y >= 7.5) return 0.; float h = floor(texelFetch(uH, ivec2(p * 8.), 0).r * 255. + .5); if (lifted(p) > 0.) h = max(min(h, uPull2.x), h - uPull2.y); return h; }
void main(){
  vec2 p = vP; vec4 n = grain(p * .43); vec4 n3 = grain(p * 1.9); vec2 j = (n.rg - .5) * .13 + (n3.gr - .5) * .06; vec2 q = clamp(p + j, vec2(.001), vec2(72.999, 7.499));
  if (uBig >= 0. && p.x < uBig) { vec3 c = paper(p, uPull2.x, 1); float d = uBig - p.x; c *= mix(.42, 1., smoothstep(0., 2.6, d)); o = vec4(c, 1.); }
  else {
    float h = height(q); vec3 c = paper(p, h, 0); float lo = h; float r = .045; for (int i = 0; i < 6; i++) { float a = float(i) * 1.0472 + .3; lo = min(lo, height(clamp(q + vec2(cos(a), sin(a)) * r * (.55 + n3.b), vec2(.001), vec2(72.999, 7.499)))); }
    float d = h - lo; if (d > .5) { vec3 fib = vec3(.95, .92, .86) * (.86 + .2 * n3.r); c = mix(c, fib, .86); if (d > 1.5) c = mix(c, vec3(.8, .74, .66) * (.7 + .5 * fract(n3.g * 6. + d * .37)), .35); }
    float sh = 0.; for (int i = 1; i < 5; i++) { float t = float(i) * .05; float u = height(clamp(q - vec2(.62, .78) * t, vec2(.001), vec2(72.999, 7.499))); sh = max(sh, clamp((u - h) * .042 - t * .55 + .1, 0., .5) * step(.5, u - h)); } c *= 1. - sh * 1.35;
    c *= .82 + .18 * clamp(h / 6. + .35, 0., 1.);
    if (uBig >= 0.) c *= 1. - .3 * smoothstep(1.6, 0., p.x - uBig);
    float f = lifted(p); if (f > 0.) c *= mix(.5, 1., smoothstep(0., uPull2.z * 2.6 + .25, f)); else if (uPull.w > .5 && f > -5. && p.x > uRect.x - .4 && p.y > uRect.y && p.x < uRect.z + .4 && p.y < uRect.w + .6) c *= 1. - .22 * smoothstep(uPull2.z * 2.2 + .5, 0., -f);
    if (uWet.w > .5) { float e = length(p - uWet.xy) + (n.r - .5) * .7; float k = smoothstep(uWet.z + .1, uWet.z - .15, e); c = mix(c, c * vec3(.66, .72, .78) + .03 * pow(n.b, 6.) * 8., k); }
    if (uHover.z > uHover.x) { vec2 a = p - uHover.xy; vec2 b = uHover.zw - p; float e = min(min(a.x, a.y), min(b.x, b.y)); if (e > 0. && height(q) > 0.) c += .035; float w = 1.6 * uPx; if (abs(e) < w && min(min(a.x, a.y), min(b.x, b.y)) > -w) c = mix(c, vec3(1., .97, .88), .85); }
    o = vec4(c, 1.);
  }
  o.rgb *= .9 + .1 * smoothstep(0., .5, p.y); o.rgb *= 1. - .16 * smoothstep(6.6, 7.5, p.y);
}`;
const VERT_PLANE = `${HEAD}
layout(location=0) in vec2 a; out vec2 vP; uniform vec4 uCam; uniform vec4 uArea; uniform float uFall; // uCam: left, top (units), scale to clip; uFall: 0 standing, 1 flat on the street
void main(){ vP = mix(uArea.xy, uArea.zw, a); vec2 q = vP; float w = 1.; if (uFall > 0.) { float t = uFall * 1.5708; float u = 7.5 - vP.y; vec2 mid = uCam.xy + 1. / uCam.zw; w = (13. - u * sin(t)) / 13.; q = mid + (vec2(vP.x, 7.5 - u * cos(t) + u * sin(t) * .22) - mid) / w; } vec2 c = (q - uCam.xy) * uCam.zw; gl_Position = vec4((c.x - 1.) * w, (1. - c.y) * w, .9 * w, w); }`;
// Writes the piece that is about to come off into its own picture (alpha 0 where nothing comes along).
const FRAG_CUT = `${HEAD}${PAPER}
in vec2 vP; out vec4 o; uniform vec2 uCut; uniform int uWhich;
float raw(vec2 p){ return floor(texelFetch(uH, ivec2(clamp(p, vec2(0.), vec2(72.99, 7.49)) * 8.), 0).r * 255. + .5); }
void main(){ vec4 n = grain(vP * .43); vec4 n3 = grain(vP * 1.9); vec2 j = (n.rg - .5) * .13 + (n3.gr - .5) * .06; vec2 q = clamp(vP + j, vec2(.001), vec2(72.999, 7.499)); float h = raw(q); float d = h - max(min(h, uCut.x), h - uCut.y); vec3 c = paper(vP, h, 0); o = vec4(c, d > .5 || uCut.y > 90. ? 1. : 0.); }`;
// The piece in the air: rolls up on a cylinder and leaves towards the hand; once free it bends and tumbles.
const VERT_SHEET = `${HEAD}
layout(location=0) in vec2 a; uniform vec4 uCam; uniform vec4 uRect; uniform vec4 uRoll; uniform vec4 uFree; uniform vec4 uSpin; uniform vec3 uShift; uniform float uMode; out vec2 vUv; out vec3 vN; out float vA; out float vZ;
// uRoll: normal xy, front, radius. uFree: position xy, curl, on. uSpin: angles, size. uMode 1: shadow
vec3 rx(vec3 v, float t){ return vec3(v.x, v.y * cos(t) - v.z * sin(t), v.y * sin(t) + v.z * cos(t)); } vec3 ry(vec3 v, float t){ return vec3(v.x * cos(t) + v.z * sin(t), v.y, -v.x * sin(t) + v.z * cos(t)); } vec3 rz(vec3 v, float t){ return vec3(v.x * cos(t) - v.y * sin(t), v.x * sin(t) + v.y * cos(t), v.z); }
void main(){
  vec2 m = mix(uRect.xy, uRect.zw, a); vUv = vec2(a.x, 1. - a.y); vec2 n = uRoll.xy; vec3 P; vec3 N;
  if (uFree.w < .5) { float s = uRoll.z - dot(m, n); vA = s; float R = uRoll.w; if (s <= 0.) { P = vec3(m, .012); N = vec3(0., 0., 1.); } else { float t = s / R; float tm = 2.5; float al; float z; if (t < tm) { al = -R * sin(t); z = R * (1. - cos(t)); } else { float e = s - R * tm; e = e / (1. + e * .06); al = -R * sin(tm) - cos(tm) * e; z = R * (1. - cos(tm)) + sin(tm) * e; t = tm; } P = vec3(m + n * (s + al), z + .012); N = vec3(-n * sin(t) * -1., cos(t)); } }
  else { vA = uRoll.z - dot(m, n); vec2 c = (uRect.xy + uRect.zw) * .5; vec2 d = m - c; float u = dot(d, n); vec2 v = d - n * u; float k = uFree.z; float t = u * k; vec3 q = vec3(v + n * (sin(t) / k), (1. - cos(t)) / k); vec3 nn = vec3(-n * sin(t), cos(t)); q *= uSpin.w; q = rz(ry(rx(q, uSpin.x), uSpin.y), uSpin.z); nn = rz(ry(rx(nn, uSpin.x), uSpin.y), uSpin.z); P = q + vec3(uFree.xy, uShift.z); N = nn; }
  vN = N; vZ = P.z; float D = 15.; vec2 mid = uCam.xy + 1. / uCam.zw; vec2 w;
  if (uMode > .5) { w = P.xy + vec2(.34, .42) * P.z * .55; P.z = 0.; } else { float f = D / max(4., D - P.z); w = mid + (P.xy + uShift.xy - mid) * f; }
  vec2 c = (w - uCam.xy) * uCam.zw; gl_Position = vec4(c.x - 1., 1. - c.y, uMode > .5 ? .6 : clamp(.5 - P.z * .035, -.95, .55), 1.);
}`;
const FRAG_SHEET = `${HEAD}
in vec2 vUv; in vec3 vN; in float vA; in float vZ; uniform sampler2D uArt, uGrain; uniform float uMode; uniform float uTear; uniform vec3 uBack; uniform float uFade; uniform float uThick; uniform vec2 uUv; out vec4 o;
void main(){ vec2 gv = vUv * uUv; vec4 g = texture(uGrain, gv * vec2(.9, .7)); if (vA + uTear * (g.r - .5 + .5 * (texture(uGrain, gv * 3.7).g - .5)) <= 0.) discard; vec4 t = texture(uArt, vUv); if (t.a < .5) discard; if (uMode > .5) { o = vec4(0., 0., 0., .3 * uFade); return; }
  vec3 N = normalize(vN); bool front = gl_FrontFacing; if (!front) N = -N; float l = clamp(dot(N, normalize(vec3(-.5, -.6, .75))), 0., 1.); vec3 c; if (front) c = t.rgb; else { vec4 q = texture(uGrain, gv * vec2(1.3, 1.1) + .37); c = uBack * (.9 + .16 * g.r); c = mix(c, c * .84, smoothstep(.52, .62, q.g) * .5); c = mix(c, t.rgb * .6 + .3, .07); }
  if (uThick > 0.) c = vec3(.86, .8, .7) * (.75 + .3 * g.g); c *= .5 + .68 * l; if (uThick < 0. && vA < 3.4) c *= .62 + .38 * smoothstep(.4, 3.4, vA); o = vec4(c, uFade); }`;
const VERT_SPRITE = `${HEAD}
layout(location=0) in vec2 a; layout(location=1) in vec4 r; layout(location=2) in vec4 u; layout(location=3) in vec4 k; uniform vec4 uCam; out vec2 vUv; out vec4 vK;
void main(){ vec2 d = (a - .5) * r.zw; float c = cos(k.x); float s = sin(k.x); d = vec2(d.x * c - d.y * s, d.x * s + d.y * c); vec2 p = r.xy + d; vUv = mix(u.xy, u.zw, a); vK = k; vec2 q = (p - uCam.xy) * uCam.zw; gl_Position = vec4(q.x - 1., 1. - q.y, 0., 1.); }`;
const FRAG_SPRITE = `${HEAD}
in vec2 vUv; in vec4 vK; uniform sampler2D uArt; out vec4 o; void main(){ vec4 t = texture(uArt, vUv); o = vec4(t.rgb * vK.y, t.a) * vK.z; if (o.a < .01) discard; }`;

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
export class Wall {
  constructor(canvas) {
    this.canvas = canvas; const g = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false }); if (!g) throw new Error('no WebGL2'); this.g = g; this.cam = { x: 0, w: 17 }; this.top = -1.35; this.span = 10.4; this.falling = []; this.art = []; this.pool = []; this.live = null; this.hover = null; this.wet = null; this.big = -1; this.draws = 0; this.time = 0; this.fall = 0;
    const make = (v, f) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(h)); g.attachShader(p, h); } g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p)); const u = {}; for (let i = 0, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i < n; i++) { const a = g.getActiveUniform(p, i); u[a.name] = g.getUniformLocation(p, a.name); } return { p, u }; };
    this.pWall = make(VERT_PLANE, FRAG_WALL); this.pCut = make(VERT_PLANE, FRAG_CUT); this.pSheet = make(VERT_SHEET, FRAG_SHEET); this.pSprite = make(VERT_SPRITE, FRAG_SPRITE);
    const mesh = (nx, ny) => { const v = []; const i = []; for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) v.push(x / nx, y / ny); for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const k = y * (nx + 1) + x; i.push(k, k + nx + 1, k + 1, k + 1, k + nx + 1, k + nx + 2); } const a = g.createVertexArray(); g.bindVertexArray(a); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array(v), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint16Array(i), g.STATIC_DRAW); g.bindVertexArray(null); return { a, n: i.length }; };
    this.quad = mesh(1, 1); this.grid = mesh(56, 40); this.long = mesh(240, 10);
    { const a = g.createVertexArray(); g.bindVertexArray(a); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 0, 1, 1, 0, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); this.sbuf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, this.sbuf); g.bufferData(g.ARRAY_BUFFER, 12 * 4 * 900, g.DYNAMIC_DRAW); for (let i = 0; i < 3; i++) { g.enableVertexAttribArray(1 + i); g.vertexAttribPointer(1 + i, 4, g.FLOAT, false, 48, i * 16); g.vertexAttribDivisor(1 + i, 1); } g.bindVertexArray(null); this.svao = a; }
    this.hTex = g.createTexture(); g.bindTexture(g.TEXTURE_2D, this.hTex); g.texStorage2D(g.TEXTURE_2D, 1, g.R8, GW, GH); this.near(); this.grainTex = this.makeGrain(); this.blank = g.createTexture(); g.bindTexture(g.TEXTURE_2D, this.blank); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array([90, 90, 90, 255])); this.blankMap = g.createTexture(); g.bindTexture(g.TEXTURE_2D, this.blankMap); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8UI, 1, 1, 0, g.RGBA_INTEGER, g.UNSIGNED_BYTE, new Uint8Array(4)); this.near(); this.aniso = g.getExtension('EXT_texture_filter_anisotropic');
  }
  near() { const { g } = this; for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); }
  makeGrain() { // four kinds of noise that repeat: fine, coarse, wrinkles, white
    const { g } = this; const n = 256; const d = new Uint8Array(n * n * 4); const r = rng(9); const lat = (s) => { const a = Float32Array.from({ length: s * s }, () => r()); return (x, y) => { const X = (x / n) * s; const Y = (y / n) * s; const i = Math.floor(X); const j = Math.floor(Y); const u = X - i; const v = Y - j; const U = u * u * (3 - 2 * u); const V = v * v * (3 - 2 * v); const q = (a_, b) => a[(b % s) * s + (a_ % s)]; return (q(i, j) * (1 - U) + q(i + 1, j) * U) * (1 - V) + (q(i, j + 1) * (1 - U) + q(i + 1, j + 1) * U) * V; }; }; const o = [4, 8, 16, 32, 64, 128].map(lat); const o2 = [4, 8, 16, 32, 64, 128].map(lat); const wr = new Float32Array(n * n); for (let i = 0; i < 130; i++) { let x = r() * n; let y = r() * n; let t = Math.PI / 2 + (r() - 0.5) * (r() < 0.75 ? 0.9 : 3); const l = 10 + r() * 62; const s = 0.8 + r() * 1.1; const bend = (r() - 0.5) * 0.02; const a = 0.35 + r() * 0.65; for (let k = 0; k < l; k += 0.7) { x += Math.cos(t) * 0.7; y += Math.sin(t) * 0.7; t += bend; const e = a * Math.sin((Math.PI * k) / l); for (let v = -4; v <= 4; v++) for (let u = -4; u <= 4; u++) { const X = Math.floor(x) + u; const Y = Math.floor(y) + v; const q = e * Math.exp(-((X - x) ** 2 + (Y - y) ** 2) / (2 * s * s)); const j = ((Y + n) % n) * n + ((X + n) % n); if (q > wr[j]) wr[j] = q; } } }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const k = (y * n + x) * 4; let a = 0; let b = 0; let w = 0; o.forEach((f, i) => { a += (f(x, y) - 0.5) * 0.62 ** i; }); o2.forEach((f, i) => { b += (f(x, y) - 0.5) * 0.62 ** i; }); w = wr[y * n + x] * 2; d[k] = Math.max(0, Math.min(255, 128 + a * 150)); d[k + 1] = Math.max(0, Math.min(255, 128 + b * 150)); d[k + 2] = Math.min(255, w * 120); d[k + 3] = r() * 255; }
    const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, n, n, 0, g.RGBA, g.UNSIGNED_BYTE, d); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); return t;
  }
  // Paints a decade's bills, a few at a time: *paint yields between them, so that the page never stops.
  *paint(d) {
    const { g } = this; if (this.art[d]) return; const c = document.createElement('canvas'); c.width = AX * CW; c.height = AY * CH; const x = c.getContext('2d'); const list = arts(d); const spot = pack(list, AX, AY); for (const [i, a] of list.entries()) { const p = spot[i]; x.save(); x.translate(p[0] * CW, p[1] * CH); drawBill(x, a, d, CW / 100, i + 1); x.restore(); yield; }
    const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, c); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAX_LEVEL, 3); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    const L = layout(d); const m = new Uint8Array(COLS * ROWS * LAY * 4); L.at.forEach((q, l) => { for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) { const p = L.posters[q[j * COLS + i]]; const k = ((l * ROWS + j) * COLS + i) * 4; m[k] = spot[p.art][0]; m[k + 1] = spot[p.art][1]; m[k + 2] = (i - p.x) | ((j - p.y) << 4); m[k + 3] = p.w | (p.h << 4); } }); const mt = g.createTexture(); g.bindTexture(g.TEXTURE_2D, mt); g.pixelStorei(g.UNPACK_ALIGNMENT, 1); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8UI, COLS, ROWS * LAY, 0, g.RGBA_INTEGER, g.UNSIGNED_BYTE, m); this.near(); this.art[d] = { t, mt };
  }
  ready(d) { if (!this.art[d]) for (const _ of this.paint(d)); }
  drop(d) { const a = this.art[d]; if (a) { this.g.deleteTexture(a.t); this.g.deleteTexture(a.mt); this.art[d] = null; } }
  resize(w, h, px) { this.canvas.width = Math.max(1, Math.round(w * px)); this.canvas.height = Math.max(1, Math.round(h * px)); this.css = [w, h]; this.px = px; this.cam.w = (this.span * w) / h; this.clampCam(); }
  clampCam() { const m = 1.6; const lo = -m; const hi = W + m - this.cam.w; this.cam.x = hi < lo ? (lo + hi) / 2 : Math.max(lo, Math.min(hi, this.cam.x)); }
  unit(x, y) { return { x: this.cam.x + (x / this.css[0]) * this.cam.w, y: this.top + (y / this.css[1]) * this.span }; }
  screen(x, y) { return [((x - this.cam.x) / this.cam.w) * this.css[0], ((y - this.top) / this.span) * this.css[1]]; }
  heights(h, box) { const { g } = this; g.bindTexture(g.TEXTURE_2D, this.hTex); g.pixelStorei(g.UNPACK_ALIGNMENT, 1); let y0 = 0; let y1 = GH; if (box) { y0 = Math.max(0, Math.floor(box[1] * SUB)); y1 = Math.min(GH, Math.ceil(box[3] * SUB)); } if (y1 > y0) g.texSubImage2D(g.TEXTURE_2D, 0, 0, y0, GW, y1 - y0, g.RED, g.UNSIGNED_BYTE, h.subarray(y0 * GW, y1 * GW)); }

  // ---------------------------------------------------------------- the piece in the hand
  paperUniforms(u, d, px) { const { g } = this; const tex = (n, k, t) => { if (!u[k]) return; g.activeTexture(g.TEXTURE0 + n); g.bindTexture(g.TEXTURE_2D, t); g.uniform1i(u[k], n); }; const a = this.art[d]; const b = this.art[d + 1]; tex(0, 'uAtlas0', a.t); tex(1, 'uAtlas1', b ? b.t : this.blank); tex(2, 'uGrain', this.grainTex); tex(3, 'uMap0', a.mt); tex(4, 'uMap1', b ? b.mt : this.blankMap); tex(5, 'uH', this.hTex); g.uniform4f(u.uCoat0, ...hex(DECADES[d].coat), 1); g.uniform4f(u.uCoat1, ...hex((DECADES[d + 1] || DECADES[d]).coat), 1); g.uniform2f(u.uWood, d >= DECADES.length - 1 ? 1 : 0, d + 1 >= DECADES.length - 1 ? 1 : 0); g.uniform1f(u.uPx, px); }
  target(big) { const { g } = this; const w = big ? 2048 : 640; const h = big ? 212 : 640; let t = this.pool.find((q) => !q.busy && q.big === big); if (!t) { t = { big, w, h, tex: g.createTexture(), fb: g.createFramebuffer() }; g.bindTexture(g.TEXTURE_2D, t.tex); g.texStorage2D(g.TEXTURE_2D, 1, g.RGBA8, w, h); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); g.bindFramebuffer(g.FRAMEBUFFER, t.fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t.tex, 0); this.pool.push(t); } t.busy = true; return t; }
  // Takes a picture of what the pull will bring along.
  cut(d, r, big = false) { const { g } = this; const t = this.target(big); const u = this.pCut.u; g.bindFramebuffer(g.FRAMEBUFFER, t.fb); g.viewport(0, 0, t.w, t.h); g.disable(g.DEPTH_TEST); g.disable(g.BLEND); g.disable(g.CULL_FACE); g.useProgram(this.pCut.p); this.paperUniforms(u, d, (r.x1 - r.x0) / t.w); g.uniform4f(u.uArea, r.x0, r.y0, r.x1, r.y1); g.uniform4f(u.uCam, r.x0, r.y0, 2 / (r.x1 - r.x0), 2 / (r.y1 - r.y0)); g.uniform2f(u.uCut, big ? 0 : r.base, big ? 99 : r.arm); g.bindVertexArray(this.quad.a); g.drawElements(g.TRIANGLES, this.quad.n, g.UNSIGNED_SHORT, 0); g.bindFramebuffer(g.FRAMEBUFFER, null); return t; }
  lift(d, r) { this.live = { r, t: this.cut(d, r), front: r.min, R: 0.16 + Math.min(0.5, r.most * 0.035 + r.E * 0.03), tug: 0 }; }
  back() { if (this.live) this.live.t.busy = false; this.live = null; }
  // Lets the piece go: it falls and fades. `tear` cuts it off at the fold.
  free(r, front, torn, vx, vy) { const l = this.live; if (!l) return; this.live = null; const s = torn ? front : r.E * 0.36; const cx = (r.x0 + r.x1) / 2 + r.n.x * s; const cy = (r.y0 + r.y1) / 2 + r.n.y * s; this.falling.push({ r, t: l.t, front: r.min + front, torn, age: 0, x: cx, y: cy, z: 0.5, vx: Math.max(-7, Math.min(7, vx * 0.5)) + r.n.x * 1.6, vy: Math.max(-6, Math.min(3, vy * 0.4)) - 1.8, a: -r.n.y * 1.35, b: r.n.x * 1.35, c: 0, va: -r.n.y * 2.1 + (Math.random() - 0.5), vb: r.n.x * 2.1 + (Math.random() - 0.5), vc: (Math.random() - 0.5) * 1.6, k0: Math.min(1.5, 2.6 / r.E), k: Math.min(1.5, 2.6 / r.E) }); while (this.falling.length > 7) this.falling.shift().t.busy = false; }
  step(dt) { this.time += dt; for (const f of this.falling) { f.age += dt; f.vy += 17 * dt; f.vx *= 1 - 0.8 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.z += (2.2 - f.z) * dt * 2.2; f.a += f.va * dt; f.b += f.vb * dt; f.c += f.vc * dt; f.k = 0.3 + (f.k0 - 0.3) * Math.exp(-f.age * 3.5); } this.falling = this.falling.filter((f) => { if (f.y < 13 && f.age < 1.7) return true; f.t.busy = false; return false; }); }
  get moving() { return this.falling.length > 0; }

  // ---------------------------------------------------------------- one picture
  frame(d, props) {
    const { g } = this; this.draws++; const { cam } = this; const vw = this.canvas.width; const vh = this.canvas.height; const C = [cam.x, this.top, 2 / cam.w, 2 / this.span]; g.viewport(0, 0, vw, vh); if (this.fall > 0) g.clearColor(0, 0, 0, 0); else g.clearColor(0.8, 0.86, 0.85, 1); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.enable(g.BLEND); g.disable(g.DEPTH_TEST); g.disable(g.CULL_FACE);
    if (props) this.batch(props.behind, C); if (this.fall > 0 && props) this.batch(props.front, C);
    g.disable(g.BLEND); { const u = this.pWall.u; g.useProgram(this.pWall.p); this.paperUniforms(u, d, cam.w / vw); g.uniform4f(u.uArea, 0, 0, W, H); g.uniform4f(u.uCam, ...C); const l = this.live; const big = this.big >= 0; g.uniform1f(u.uBig, this.big); g.uniform1f(u.uFall, this.fall); g.uniform1f(u.uTime, this.time); const next = DECADES[d + 1]; if (l) { const r = l.r; g.uniform4f(u.uRect, r.x0, r.y0, r.x1, r.y1); g.uniform4f(u.uPull, r.n.x, r.n.y, l.front, 1); g.uniform4f(u.uPull2, r.base, r.arm, l.R, 0); } else { g.uniform4f(u.uPull, 0, 0, 0, 0); g.uniform4f(u.uPull2, big && next ? next.layers : 0, 0, 0.4, 0); } const w = this.wet; g.uniform4f(u.uWet, w ? w.x : 0, w ? w.y : 0, w ? w.r : 0, w ? 1 : 0); const h = this.hover; g.uniform4f(u.uHover, h ? h.x0 : 1, h ? h.y0 : 0, h ? h.x1 : 0, h ? h.y1 : 0); g.bindVertexArray(this.quad.a); g.drawElements(g.TRIANGLES, this.quad.n, g.UNSIGNED_SHORT, 0); }
    if (props && !this.fall) { g.enable(g.BLEND); this.batch(props.front, C); }
    if (this.live || this.falling.length || this.bigCut) { const u = this.pSheet.u; g.useProgram(this.pSheet.p); g.uniform4f(u.uCam, ...C); g.enable(g.BLEND); g.blendFuncSeparate(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA, g.ONE, g.ONE_MINUS_SRC_ALPHA); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, this.grainTex); g.uniform1i(u.uGrain, 1); g.uniform1i(u.uArt, 0); g.activeTexture(g.TEXTURE0); const back = this.d0(d); g.uniform3f(u.uBack, ...back);
      const list = [...this.falling.map((f) => ({ ...f, free: 1 }))]; if (this.live) list.push({ r: this.live.r, t: this.live.t, front: this.live.front, R: this.live.R, tug: this.live.tug }); if (this.bigCut) list.push({ r: { x0: 0, y0: 0, x1: W, y1: H, n: { x: 1, y: 0 }, most: 5 }, t: this.bigCut, front: this.big, R: 0.95, tug: 0, big: 1 });
      for (const q of list) { const m = q.big ? this.long : this.grid; g.bindTexture(g.TEXTURE_2D, q.t.tex); g.bindVertexArray(m.a); const r = q.r; g.uniform4f(u.uRect, r.x0, r.y0, r.x1, r.y1); g.uniform4f(u.uRoll, r.n.x, r.n.y, q.free && !q.torn ? 999 : q.front, q.R || 0.3); g.uniform1f(u.uTear, q.torn ? 0.5 : 0); g.uniform2f(u.uUv, q.big ? 16 : 1, q.big ? 1.7 : 1); if (q.big) { const k = hex(DECADES[d].coat); g.uniform3f(u.uBack, ...back.map((v, i) => v * 0.45 + k[i] * 0.55)); } else g.uniform3f(u.uBack, ...back); const fade = q.free ? Math.max(0, Math.min(1, (13 - q.y) / 3)) : 1; g.uniform1f(u.uFade, fade); if (q.free) { g.uniform4f(u.uFree, q.x, q.y, q.k, 1); g.uniform4f(u.uSpin, q.a, q.b, q.c, 1); } else { g.uniform4f(u.uFree, 0, 0, 1, 0); g.uniform4f(u.uSpin, 0, 0, 0, 1); }
        g.uniform3f(u.uShift, 0, 0, q.free ? q.z : 0); g.uniform1f(u.uMode, 1); if (!q.free || (fade > 0.05 && q.y < 8)) { g.enable(g.DEPTH_TEST); g.depthMask(true); g.clear(g.DEPTH_BUFFER_BIT); g.depthFunc(g.LESS); g.drawElements(g.TRIANGLES, m.n, g.UNSIGNED_SHORT, 0); }
        g.clear(g.DEPTH_BUFFER_BIT); g.enable(g.DEPTH_TEST); g.depthFunc(g.LEQUAL); g.uniform1f(u.uMode, 0); const n = Math.min(4, Math.floor((r.most || 1) / 1.5)); const sh = q.tug ? Math.sin(this.time * 90) * 0.02 * q.tug : 0; for (let i = n; i >= 0; i--) { g.uniform1f(u.uThick, i ? 1 : q.big ? -1 : 0); g.uniform3f(u.uShift, i * 0.022 + sh, i * 0.026, (q.free ? q.z : 0)); g.drawElements(g.TRIANGLES, m.n, g.UNSIGNED_SHORT, 0); } }
      g.disable(g.DEPTH_TEST); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); }
    if (props) { g.enable(g.BLEND); this.batch(props.over, C); } g.bindVertexArray(null);
  }
  d0(d) { return d < 3 ? [0.9, 0.87, 0.8] : d < 7 ? [0.82, 0.73, 0.57] : [0.72, 0.57, 0.38]; }
  props(canvas) { const { g } = this; if (!this.pt) this.pt = g.createTexture(); g.bindTexture(g.TEXTURE_2D, this.pt); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, canvas); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); }
  // Flat pictures: { x, y, w, h (units, centre), u: [x0, y0, x1, y1], rot, light, alpha, flip }
  batch(list, C) { const { g } = this; if (!list || !list.length || !this.pt) return; const n = Math.min(900, list.length); const a = new Float32Array(n * 12); for (let i = 0; i < n; i++) { const s = list[i]; const u = s.u; a.set([s.x, s.y, s.w, s.h, s.flip ? u[2] : u[0], u[1], s.flip ? u[0] : u[2], u[3], s.rot || 0, s.light ?? 1, s.alpha ?? 1, 0], i * 12); } g.useProgram(this.pSprite.p); g.uniform4f(this.pSprite.u.uCam, ...C); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, this.pt); g.uniform1i(this.pSprite.u.uArt, 0); g.bindVertexArray(this.svao); g.bindBuffer(g.ARRAY_BUFFER, this.sbuf); g.bufferSubData(g.ARRAY_BUFFER, 0, a); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, n); g.bindVertexArray(null); }
}
