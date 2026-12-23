"use client";
import { useEffect, useRef, useState } from 'react';

interface TwistRibbonProps {
  images: string[];
  wordmark?: string;
  fontFamily?: string;
  fontWeight?: number;
  wordmarkColor?: string;
  wordmarkSize?: number;
  background?: string;
  ribbonWidth?: number;
  cardShape?: number;
  gap?: number;
  corners?: number;
  twists?: number;
  depth?: number;
  speed?: number;
  twistDrift?: number;
  backFace?: 'image' | 'color';
  backColor?: string;
  shading?: number;
  fog?: number;
  tilt?: number;
  drag?: boolean;
  scrollBoost?: number;
  scrollMotion?: number;
  intro?: boolean;
  introOnView?: boolean;
  scrollMode?: 'hero' | 'section';
  maxCards?: number;
  baseTiltX?: number;
  orientation?: 'auto' | 'horizontal' | 'vertical';
  className?: string;
}

type Vec3 = [number, number, number];

const sub3 = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot3 = (a: Vec3, b: Vec3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross3 = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const norm3 = (v: Vec3): Vec3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const rotateAxis = (v: Vec3, axis: Vec3, angle: number): Vec3 => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const cr = cross3(axis, v);
  const d = dot3(axis, v) * (1 - c);
  return [
    v[0] * c + cr[0] * s + axis[0] * d,
    v[1] * c + cr[1] * s + axis[1] * d,
    v[2] * c + cr[2] * s + axis[2] * d,
  ];
};

function makePerspective(fovRad: number, aspect: number, near: number, far: number): Float32Array {
  const f = 1 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ]);
}

function makeModelView(rx: number, ry: number, rz: number, dist: number, liftY: number) {
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const cy = Math.cos(ry), sy = Math.sin(ry);
  const cz = Math.cos(rz), sz = Math.sin(rz);
  const m00 = cy * cz;
  const m10 = -cy * sz;
  const m20 = sy;
  const m01 = sx * sy * cz + cx * sz;
  const m11 = -sx * sy * sz + cx * cz;
  const m21 = -sx * cy;
  const m02 = -cx * sy * cz + sx * sz;
  const m12 = cx * sy * sz + sx * cz;
  const m22 = cx * cy;
  return {
    mv: new Float32Array([
      m00, m01, m02, 0,
      m10, m11, m12, 0,
      m20, m21, m22, 0,
      0, liftY, -dist, 1,
    ]),
    nm: new Float32Array([m00, m01, m02, m10, m11, m12, m20, m21, m22]),
  };
}

function buildLemniscateGeometry(rx: number, ry: number, depth: number, vertical: boolean, segs = 900) {
  const raw: Vec3[] = [];
  const samples = 4000;
  for (let i = 0; i < samples; i++) {
    const t = (i / samples) * Math.PI * 2;
    const x = rx * Math.sin(t);
    const y = (ry / 2) * Math.sin(2 * t);
    const z = depth * Math.cos(t);
    raw.push(vertical ? [y, x, z] : [x, y, z]);
  }
  const cumLen = [0];
  for (let i = 1; i <= samples; i++) {
    const a = raw[i - 1];
    const b = raw[i % samples];
    cumLen.push(cumLen[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]));
  }
  const totalLen = cumLen[samples];
  const P: Vec3[] = [];
  let cursor = 0;
  for (let i = 0; i < segs; i++) {
    const target = (i / segs) * totalLen;
    while (cumLen[cursor + 1] < target) cursor++;
    const f = (target - cumLen[cursor]) / (cumLen[cursor + 1] - cumLen[cursor] || 1);
    const a = raw[cursor % samples];
    const b = raw[(cursor + 1) % samples];
    P.push([
      a[0] + (b[0] - a[0]) * f,
      a[1] + (b[1] - a[1]) * f,
      a[2] + (b[2] - a[2]) * f,
    ]);
  }
  const T = P.map((_, i) => norm3(sub3(P[(i + 1) % segs], P[(i - 1 + segs) % segs])));
  const N: Vec3[] = [norm3(cross3([0, 0, 1], T[0]))];
  for (let i = 1; i < segs; i++) {
    const prev = N[i - 1];
    const tan = T[i];
    const d = dot3(prev, tan);
    N.push(norm3(sub3(prev, [tan[0] * d, tan[1] * d, tan[2] * d])));
  }
  const lastN = N[segs - 1];
  const tan0 = T[0];
  const d0 = dot3(lastN, tan0);
  const closedN = norm3(sub3(lastN, [tan0[0] * d0, tan0[1] * d0, tan0[2] * d0]));
  const twistErr = Math.atan2(dot3(cross3(closedN, N[0]), tan0), dot3(closedN, N[0]));
  for (let i = 0; i < segs; i++) {
    N[i] = norm3(rotateAxis(N[i], T[i], (twistErr * i) / segs));
  }
  const B = T.map((tan, i) => norm3(cross3(tan, N[i])));

  const count = (segs + 1) * 2;
  const aP = new Float32Array(count * 3);
  const aN = new Float32Array(count * 3);
  const aB = new Float32Array(count * 3);
  const aT = new Float32Array(count * 3);
  const aS = new Float32Array(count);
  const aSide = new Float32Array(count);

  for (let i = 0; i <= segs; i++) {
    const idx = i % segs;
    for (let side = 0; side < 2; side++) {
      const v = i * 2 + side;
      aP.set(P[idx], v * 3);
      aN.set(N[idx], v * 3);
      aB.set(B[idx], v * 3);
      aT.set(T[idx], v * 3);
      aS[v] = i / segs;
      aSide[v] = side;
    }
  }

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const pt of P) {
    minX = Math.min(minX, pt[0]);
    maxX = Math.max(maxX, pt[0]);
    minY = Math.min(minY, pt[1]);
    maxY = Math.max(maxY, pt[1]);
  }
  return { aP, aN, aB, aT, aS, aSide, count, L: totalLen, M: segs, P, N, B, T, width: maxX - minX, height: maxY - minY };
}

function parseColor(color: string): [number, number, number] {
  const rgba = /rgba?\(([^)]+)\)/.exec(color);
  if (rgba) {
    const [r, g, b] = rgba[1].split(',').map((v) => parseFloat(v));
    return [r / 255, g / 255, b / 255];
  }
  const hexMatch = /#([0-9a-fA-F]{3,8})/.exec(color);
  let hex = hexMatch ? hexMatch[1] : 'F5F4F8';
  if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('');
  const val = parseInt(hex.slice(0, 6), 16);
  if (Number.isNaN(val)) return [0.96, 0.957, 0.973];
  return [((val >> 16) & 255) / 255, ((val >> 8) & 255) / 255, (val & 255) / 255];
}

function compileProgram(gl: WebGL2RenderingContext, vsSrc: string, fsSrc: string): WebGLProgram {
  const compile = (type: number, src: string) => {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('Unable to create shader');
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const msg = gl.getShaderInfoLog(shader) || 'shader error';
      gl.deleteShader(shader);
      throw new Error(msg);
    }
    return shader;
  };
  const prog = gl.createProgram();
  if (!prog) throw new Error('Unable to create program');
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(prog) || 'link error');
  }
  return prog;
}

const RIBBON_VS = `#version 300 es
in vec3 aP;
in vec3 aN;
in vec3 aB;
in vec3 aT;
in float aS;
in float aSide;

uniform mat4 uProj;
uniform mat4 uMV;
uniform mat3 uNM;

uniform float uTwists;
uniform float uPhase;
uniform float uWidth;
uniform float uBase;

out vec2 vUv;
out vec3 vNormal;
out vec3 vView;

void main() {
  float th = uTwists * 6.28318530718 * aS + uPhase + uBase;
  vec3 W = cos(th) * aN + sin(th) * aB;
  vec3 pos = aP + W * (aSide - 0.5) * uWidth;
  vec3 n = cross(aT, W);
  vec4 mv = uMV * vec4(pos, 1.0);
  vView = mv.xyz;
  vNormal = uNM * n;
  vUv = vec2(aS, aSide);
  gl_Position = uProj * mv;
}`;

const RIBBON_FS = `#version 300 es
precision highp float;

in vec2 vUv;
in vec3 vNormal;
in vec3 vView;

uniform sampler2D uAtlas;
uniform float uCount;
uniform float uOffset;
uniform float uImgCount;
uniform float uCols;
uniform float uRows;
uniform float uAspect;
uniform float uGap;
uniform float uRadius;
uniform float uReveal;
uniform vec3 uBg;
uniform float uFog;
uniform float uNear;
uniform float uFar;
uniform float uShade;
uniform float uBackMode;
uniform vec3 uBack;
uniform float uHasImg;
uniform float uFlip[48];

out vec4 outColor;

float sdRound(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  if (vUv.x > uReveal) discard;

  float u = fract(vUv.x - uOffset) * uCount;
  float idx = floor(u);
  vec2 p = vec2(fract(u) * uAspect, vUv.y);
  vec2 halfSize = vec2(uAspect, 1.0) * 0.5;
  vec2 inner = halfSize - vec2(uGap * 0.5);
  float d = sdRound(p - halfSize, inner, uRadius);
  float aa = fwidth(d) * 1.2;
  float alpha = 1.0 - smoothstep(-aa, aa, d);

  vec2 iuvG = (p - (halfSize - inner)) / (inner * 2.0);
  vec2 gx = dFdx(iuvG) / vec2(uCols, uRows);
  vec2 gy = dFdy(iuvG) / vec2(uCols, uRows);

  if (alpha < 0.02) discard;

  vec2 iuv = iuvG;
  bool front = gl_FrontFacing;
  if (front) iuv.y = 1.0 - iuv.y;
  if (uFlip[int(min(idx, 47.0))] > 0.5) iuv = 1.0 - iuv;

  vec3 col;
  if (front && uBackMode > 0.5) {
    col = uBack;
  } else if (uHasImg > 0.5) {
    float img = idx - uImgCount * floor((idx + 0.5) / uImgCount);
    float r = floor((img + 0.5) / uCols);
    float c = img - uCols * r;
    vec2 auv = vec2((c + iuv.x) / uCols, 1.0 - (r + 1.0 - iuv.y) / uRows);
    col = textureGrad(uAtlas, auv, gx, gy).rgb;
  } else {
    // Logo gradient spectrum fallback (Magenta -> Purple -> Indigo -> Cyan)
    float k = mod(idx, 5.0) / 5.0;
    vec3 mag = vec3(0.847, 0.031, 0.784);
    vec3 ind = vec3(0.345, 0.239, 0.965);
    vec3 cyn = vec3(0.094, 0.627, 0.878);
    col = k < 0.5 ? mix(mag, ind, k * 2.0) : mix(ind, cyn, (k - 0.5) * 2.0);
  }

  vec3 n = normalize(vNormal);
  vec3 v = normalize(-vView);
  float ndv = abs(dot(n, v));
  float light = mix(1.0 - uShade, 1.0, smoothstep(0.0, 0.85, ndv));
  col *= light;
  col += vec3(1.0) * pow(1.0 - ndv, 6.0) * 0.08 * uShade;

  float fz = smoothstep(uNear, uFar, -vView.z) * uFog;
  col = mix(col, uBg, fz);
  outColor = vec4(col * alpha, alpha);
}`;

const WORDMARK_VS = `#version 300 es
in vec2 aPos;
uniform mat4 uProj;
uniform mat4 uMV;
uniform vec2 uSize;
uniform float uLift;
out vec2 vUv;

void main() {
  vUv = aPos * 0.5 + 0.5;
  vec3 p = vec3(aPos * uSize * 0.5, 0.0);
  p.y += uLift;
  gl_Position = uProj * uMV * vec4(p, 1.0);
}`;

const WORDMARK_FS = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uOpacity;
out vec4 outColor;
void main() {
  vec4 t = texture(uTex, vUv);
  outColor = t * uOpacity;
}`;

const safeEncodeURI = (url: string) => {
  try {
    return encodeURI(decodeURI(url));
  } catch {
    return url;
  }
};

const loadImg = (url: string) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = safeEncodeURI(url);
  });

const easeOutCubic = (t: number) => 1 - (1 - Math.min(1, Math.max(0, t))) ** 3;
const easeInOutCubic = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c < 0.5 ? 4 * c * c * c : 1 - (-2 * c + 2) ** 3 / 2;
};

export function TwistRibbon(props: TwistRibbonProps) {
  const {
    images = [],
    wordmark = 'sdc',
    fontFamily = 'Bricolage Grotesque',
    fontWeight = 700,
    wordmarkColor = '#110E1B',
    wordmarkSize = 0.72,
    background = '#F5F4F8',
    ribbonWidth = 0.86,
    cardShape = 0.75,
    gap = 0.06,
    corners = 0.06,
    twists = 2,
    depth = 1.15,
    speed = 0.35,
    twistDrift = 0.25,
    backFace = 'image',
    backColor = '#110E1B',
    shading = 0.42,
    fog = 0.35,
    tilt = 1,
    drag = true,
    scrollBoost = 1,
    scrollMotion = 1,
    intro = true,
    introOnView = false,
    scrollMode = 'hero',
    maxCards = 18,
    baseTiltX = 0.24,
    orientation = 'auto',
    className = '',
  } = props;

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const propsRef = useRef(props);

  useEffect(() => {
    propsRef.current = props;
  });

  const [fallback, setFallback] = useState(false);

  const imgKey = images.join('|');
  const geomKey = `${ribbonWidth}|${cardShape}|${depth}|${orientation}`;
  const markKey = `${wordmark}|${fontFamily}|${fontWeight}|${wordmarkColor}|${wordmarkSize}`;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!gl) {
      queueMicrotask(() => setFallback(true));
      return;
    }

    let disposed = false;
    let raf = 0;
    let ribbonProg: WebGLProgram;
    let markProg: WebGLProgram;

    try {
      ribbonProg = compileProgram(gl, RIBBON_VS, RIBBON_FS);
      markProg = compileProgram(gl, WORDMARK_VS, WORDMARK_FS);
    } catch {
      queueMicrotask(() => setFallback(true));
      return;
    }

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const ribbonVao = gl.createVertexArray();
    const buffers: WebGLBuffer[] = [];
    let geom: ReturnType<typeof buildLemniscateGeometry> | null = null;
    let isVert = false;

    const rebuildGeom = () => {
      const cfg = propsRef.current;
      geom = buildLemniscateGeometry(2.65, 2.65, cfg.depth ?? 1.25, isVert);
      gl.bindVertexArray(ribbonVao);
      buffers.forEach((b) => gl.deleteBuffer(b));
      buffers.length = 0;
      const bindAttrib = (name: string, arr: Float32Array, size: number) => {
        const loc = gl.getAttribLocation(ribbonProg, name);
        if (loc < 0) return;
        const buf = gl.createBuffer();
        if (!buf) return;
        buffers.push(buf);
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      };
      bindAttrib('aP', geom.aP, 3);
      bindAttrib('aN', geom.aN, 3);
      bindAttrib('aB', geom.aB, 3);
      bindAttrib('aT', geom.aT, 3);
      bindAttrib('aS', geom.aS, 1);
      bindAttrib('aSide', geom.aSide, 1);
      gl.bindVertexArray(null);
    };

    const markVao = gl.createVertexArray();
    const quadBuf = gl.createBuffer();
    gl.bindVertexArray(markVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(markProg, 'aPos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    const markTex = gl.createTexture();
    let markAspect = 4;
    let markReady = false;

    const uploadWordmark = async () => {
      const cfg = propsRef.current;
      const text = cfg.wordmark ?? 'sdc';
      if (!text.trim()) {
        markReady = false;
        return;
      }
      const fam = (cfg.fontFamily ?? 'Bricolage Grotesque').split(',')[0].replace(/['"]/g, '').trim() || 'Bricolage Grotesque';
      const wt = cfg.fontWeight ?? 700;
      try {
        await document.fonts?.load?.(`${wt} 200px "${fam}"`);
      } catch {}
      if (disposed) return;

      const c2d = document.createElement('canvas');
      const ctx = c2d.getContext('2d');
      if (!ctx) return;

      const glyphs = Array.from(text);
      const fontSizePx = 360;
      const tracking =
        glyphs.length <= 3
          ? fontSizePx * 0.24
          : glyphs.length <= 4
          ? fontSizePx * 0.16
          : glyphs.length <= 5
          ? fontSizePx * 0.05
          : 0;
      ctx.font = `${wt} ${fontSizePx}px "${fam}", sans-serif`;

      const widths = glyphs.map((ch) => ctx.measureText(ch).width);
      const totalWidth =
        widths.reduce((acc, w) => acc + w, 0) +
        Math.max(0, glyphs.length - 1) * tracking;

      const sample = ctx.measureText(text);
      const asc = sample.actualBoundingBoxAscent || 270;
      const desc = sample.actualBoundingBoxDescent || 72;

      c2d.width = Math.ceil(totalWidth + 80);
      c2d.height = Math.ceil(asc + desc + 64);

      ctx.font = `${wt} ${fontSizePx}px "${fam}", sans-serif`;
      ctx.textBaseline = 'alphabetic';

      // Soft canvas halo behind glyphs so the wordmark stays crisp over moving ribbon cards
      const haloColor = cfg.background || '#F5F4F8';
      ctx.save();
      ctx.shadowColor = haloColor;
      ctx.shadowBlur = 28;
      ctx.fillStyle = haloColor;
      let haloX = 40;
      glyphs.forEach((ch, idx) => {
        ctx.fillText(ch, haloX, 32 + asc);
        haloX += widths[idx] + tracking;
      });
      ctx.restore();

      ctx.fillStyle = cfg.wordmarkColor || '#110E1B';
      let cursorX = 40;
      glyphs.forEach((ch, idx) => {
        ctx.fillText(ch, cursorX, 32 + asc);
        cursorX += widths[idx] + tracking;
      });

      markAspect = c2d.width / c2d.height;
      gl.bindTexture(gl.TEXTURE_2D, markTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c2d);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      markReady = true;
    };

    const atlasTex = gl.createTexture();
    let imgCount = 0;
    let cols = 1;
    let rows = 1;
    let atlasReadyAt = 0;
    const anisoExt =
      gl.getExtension('EXT_texture_filter_anisotropic') ||
      gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');

    const uploadAtlas = async () => {
      const cfg = propsRef.current;
      const urls = (cfg.images || []).filter(Boolean).slice(0, 24);
      const shape = Math.max(0.4, Math.min(2, cfg.cardShape ?? 0.75));
      const cellW = Math.round(640 * shape);
      const loaded = (await Promise.all(urls.map(loadImg))).filter((x): x is HTMLImageElement => Boolean(x));
      if (disposed) return;
      if (!loaded.length) {
        imgCount = 0;
        return;
      }
      cols = Math.max(1, Math.min(loaded.length, Math.floor(4096 / cellW)));
      rows = Math.ceil(loaded.length / cols);

      const atlas = document.createElement('canvas');
      atlas.width = cols * cellW;
      atlas.height = rows * 640;
      const ctx = atlas.getContext('2d');
      if (!ctx) return;
      ctx.imageSmoothingQuality = 'high';

      loaded.forEach((im, idx) => {
        const cx = (idx % cols) * cellW;
        const cy = Math.floor(idx / cols) * 640;
        const ir = im.naturalWidth / im.naturalHeight;
        const tr = cellW / 640;
        let sw = im.naturalWidth;
        let sh = im.naturalHeight;
        let sx = 0;
        let sy = 0;
        if (ir > tr) {
          sw = sh * tr;
          sx = (im.naturalWidth - sw) / 2;
        } else {
          sh = sw / tr;
          sy = (im.naturalHeight - sh) / 2;
        }
        ctx.drawImage(im, sx, sy, sw, sh, cx, cy, cellW, 640);
      });

      gl.bindTexture(gl.TEXTURE_2D, atlasTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (anisoExt) gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      imgCount = loaded.length;
      atlasReadyAt = performance.now();
    };

    const getUniforms = (prog: WebGLProgram, names: string[]) => {
      const map: Record<string, WebGLUniformLocation | null> = {};
      names.forEach((n) => {
        map[n] = gl.getUniformLocation(prog, n);
      });
      return map;
    };

    const rU = getUniforms(
      ribbonProg,
      'uProj.uMV.uNM.uBase.uTwists.uPhase.uWidth.uAtlas.uCount.uOffset.uImgCount.uCols.uRows.uAspect.uGap.uRadius.uReveal.uBg.uFog.uNear.uFar.uShade.uBackMode.uBack.uHasImg.uFlip'.split('.')
    );
    const mU = getUniforms(markProg, ['uProj', 'uMV', 'uSize', 'uTex', 'uOpacity', 'uLift']);

    let width = 1;
    let height = 1;
    let dpr = 1;
    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const orient = propsRef.current.orientation || 'auto';
      const nextVert = orient === 'vertical' || (orient === 'auto' && height > width * 1.15);
      if (nextVert !== isVert || !geom) {
        isVert = nextVert;
        rebuildGeom();
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    let dragging = false;
    let lastX = 0;
    let dragVel = 0;
    let flowOffset = 0;
    let scrollImpulse = 0;
    let lastScrollY = window.scrollY;
    let scrollProgress = 0;
    let smoothedScroll = 0;
    let prevSmoothed = 0;

    const onPtrMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      ptr.tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ptr.ty = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      if (dragging) {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        const delta = (dx / Math.max(320, width)) * 0.35;
        flowOffset -= delta;
        dragVel = -delta / 0.016;
      }
    };
    const onPtrDown = (e: PointerEvent) => {
      if (propsRef.current.drag === false) return;
      dragging = true;
      lastX = e.clientX;
      dragVel = 0;
      wrap.style.cursor = 'grabbing';
    };
    const onPtrUp = () => {
      dragging = false;
      wrap.style.cursor = propsRef.current.drag === false ? 'default' : 'grab';
    };
    const onScroll = () => {
      const y = window.scrollY;
      scrollImpulse += (y - lastScrollY) * 0.0009 * (propsRef.current.scrollBoost ?? 1);
      lastScrollY = y;
    };
    const onWheel = (e: WheelEvent) => {
      const d = Math.max(-120, Math.min(120, e.deltaY));
      scrollImpulse += d * 0.0011 * (propsRef.current.scrollBoost ?? 1);
    };

    window.addEventListener('pointermove', onPtrMove, { passive: true });
    wrap.addEventListener('pointerdown', onPtrDown);
    window.addEventListener('pointerup', onPtrUp);
    window.addEventListener('scroll', onScroll, { passive: true });
    wrap.addEventListener('wheel', onWheel, { passive: true });
    wrap.style.cursor = propsRef.current.drag === false ? 'default' : 'grab';

    let visible = true;
    let introStartMs: number | null = introOnView ? null : performance.now();
    const io = new IntersectionObserver((entries) => {
      const isNowVisible = entries[0]?.isIntersecting ?? true;
      if (isNowVisible && introStartMs === null) {
        introStartMs = performance.now();
      }
      visible = isNowVisible;
      if (visible && !raf) raf = requestAnimationFrame(render);
    });
    io.observe(wrap);

    const mountMs = performance.now();
    let lastMs = mountMs;
    let phase = 0;
    const flipArr = new Float32Array(48);

    const render = (now: number) => {
      raf = 0;
      if (disposed || !geom) return;

      const cfg = propsRef.current;
      const dt = Math.min(0.05, (now - lastMs) / 1000);
      lastMs = now;

      const elapsed = (now - mountMs) / 1000;
      const introElapsed = introStartMs === null ? 0 : (now - introStartMs) / 1000;
      const doIntro = cfg.intro !== false && !reducedMotion;
      const tNorm = doIntro ? introElapsed / 0.95 : 1;
      const reveal = doIntro ? Math.max(0.28, easeInOutCubic(Math.min(1, tNorm * 1.15))) : 1;
      const zoomScale = doIntro ? 1 + (1 - easeOutCubic(tNorm)) * 0.2 : 1;
      const markAlpha = doIntro ? easeOutCubic((introElapsed - 0.15) / 0.75) : 1;
      const imgFade = imgCount ? Math.max(0.35, easeOutCubic((now - atlasReadyAt) / 450)) : 0;

      ptr.x += (ptr.tx - ptr.x) * 0.05;
      ptr.y += (ptr.ty - ptr.y) * 0.05;
      scrollImpulse *= 0.92;

      const rect = wrap.getBoundingClientRect();
      if ((cfg.scrollMode ?? scrollMode) === 'section') {
        const vh = window.innerHeight || 800;
        const total = vh + rect.height;
        scrollProgress = total > 0 ? Math.max(0, Math.min(1, (vh - rect.top) / total)) : 0;
      } else {
        scrollProgress = rect.height > 0 ? Math.max(0, Math.min(1, -rect.top / rect.height)) : 0;
      }
      smoothedScroll += (scrollProgress - smoothedScroll) * (reducedMotion ? 1 : 0.08);

      const sMotion = reducedMotion ? 0 : cfg.scrollMotion ?? 1;
      const sEase = easeInOutCubic(smoothedScroll) * sMotion;
      const sDelta = (smoothedScroll - prevSmoothed) * sMotion;
      prevSmoothed = smoothedScroll;

      if (!dragging) {
        dragVel *= 0.94;
        flowOffset += dragVel * dt;
      }

      const flowSpd = reducedMotion ? 0 : cfg.speed ?? 0.35;
      const rw = Math.max(0.2, cfg.ribbonWidth ?? 0.78);
      const cs = Math.max(0.4, Math.min(2, cfg.cardShape ?? 1.15));
      const cardCap = Math.max(8, Math.min(48, Math.round(cfg.maxCards ?? maxCards)));
      const cardCount = Math.min(cardCap, Math.max(6, Math.round(geom.L / (rw * cs))));
      const cardAspect = geom.L / (cardCount * rw);

      flowOffset += ((flowSpd + scrollImpulse * 6) / cardCount) * dt * (doIntro ? Math.min(1, tNorm * 1.5) : 1);
      phase += ((reducedMotion ? 0 : cfg.twistDrift ?? 0.25) + scrollImpulse * 2) * dt + sDelta * 3.2;
      flowOffset += sDelta * 0.9;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      const fov = (30 * Math.PI) / 180;
      const asp = width / height;
      const pad = 1.18;
      const halfW = (geom.width / 2 + rw * 0.68) * pad;
      const halfH = (geom.height / 2 + rw * 0.78) * pad;
      const dW = halfW / (Math.tan(fov / 2) * asp);
      const dH = halfH / Math.tan(fov / 2);
      const depthPad = (cfg.depth ?? 1.25) * 0.58;
      const dist = (Math.max(dW, dH) + depthPad) * zoomScale * (1 - sEase * 0.14);

      const proj = makePerspective(fov, asp, 0.1, 100);
      const tScale = cfg.tilt ?? 1;
      const idleSway = reducedMotion ? 0 : Math.sin(elapsed * 0.35) * 0.05;
      const { mv, nm } = makeModelView(
        ((cfg.baseTiltX ?? baseTiltX) + ptr.y * 0.12) * tScale +
          (doIntro ? (1 - easeOutCubic(tNorm)) * -0.32 : 0) +
          sEase * 0.22,
        (ptr.x * 0.22 + idleSway) * tScale +
          (doIntro ? (1 - easeOutCubic(tNorm)) * 0.55 : 0) +
          sEase * 0.55,
        isVert ? 0 : doIntro ? (1 - easeOutCubic(tNorm)) * -0.06 : 0,
        dist,
        0
      );

      const bgCol = parseColor(cfg.background || '#F5F4F8');
      const tw = Math.round(cfg.twists ?? 2);
      const invTan = 1 / Math.tan(fov / 2);
      const mulNM = (v: Vec3): Vec3 => [
        nm[0] * v[0] + nm[3] * v[1] + nm[6] * v[2],
        nm[1] * v[0] + nm[4] * v[1] + nm[7] * v[2],
        nm[2] * v[0] + nm[5] * v[1] + nm[8] * v[2],
      ];

      for (let i = 0; i < cardCount; i++) {
        const s = (((i + 0.5) / cardCount + flowOffset) % 1 + 1) % 1;
        const mi = Math.round(s * geom.M) % geom.M;
        const th = tw * Math.PI * 2 * s + phase;
        const pVec = geom.P[mi];
        const nVec = geom.N[mi];
        const bVec = geom.B[mi];
        const tVec = geom.T[mi];
        const csTh = Math.cos(th);
        const snTh = Math.sin(th);
        const wVec: Vec3 = [
          csTh * nVec[0] + snTh * bVec[0],
          csTh * nVec[1] + snTh * bVec[1],
          csTh * nVec[2] + snTh * bVec[2],
        ];
        const nCross = cross3(tVec, wVec);
        const viewPt = mulNM(pVec);
        viewPt[2] -= dist;
        const viewW = mulNM(wVec);
        const viewN = mulNM(nCross);
        const faceW: Vec3 = -(viewN[0] * viewPt[0] + viewN[1] * viewPt[1] + viewN[2] * viewPt[2]) > 0
          ? viewW
          : [-viewW[0], -viewW[1], -viewW[2]];
        const eps = 0.05;
        const y0 = (invTan * viewPt[1]) / -viewPt[2];
        const dy = (invTan * (viewPt[1] + faceW[1] * eps)) / -(viewPt[2] + faceW[2] * eps) - y0;
        if (dy < -0.004) flipArr[i] = 1;
        else if (dy > 0.004) flipArr[i] = 0;
      }

      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      gl.disable(gl.CULL_FACE);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(true);

      gl.useProgram(ribbonProg);
      gl.uniformMatrix4fv(rU.uProj, false, proj);
      gl.uniformMatrix4fv(rU.uMV, false, mv);
      gl.uniformMatrix3fv(rU.uNM, false, nm);
      gl.uniform1f(rU.uTwists, tw);
      gl.uniform1f(rU.uBase, 0);
      gl.uniform1f(rU.uPhase, phase);
      gl.uniform1f(rU.uWidth, rw);
      gl.uniform1f(rU.uCount, cardCount);
      gl.uniform1f(rU.uOffset, flowOffset);
      gl.uniform1f(rU.uImgCount, Math.max(1, imgCount));
      gl.uniform1f(rU.uCols, cols);
      gl.uniform1f(rU.uRows, rows);
      gl.uniform1f(rU.uAspect, cardAspect);
      gl.uniform1f(rU.uGap, Math.max(0, Math.min(0.4, cfg.gap ?? 0.06)));
      gl.uniform1f(rU.uRadius, Math.max(0.001, Math.min(0.3, cfg.corners ?? 0.06)));
      gl.uniform1f(rU.uReveal, reveal);
      gl.uniform3f(rU.uBg, bgCol[0], bgCol[1], bgCol[2]);
      gl.uniform1f(rU.uFog, cfg.fog ?? 0.35);
      gl.uniform1f(rU.uNear, dist - 1.2);
      gl.uniform1f(rU.uFar, dist + 1.6);
      gl.uniform1f(rU.uShade, cfg.shading ?? 0.42);
      gl.uniform1f(rU.uBackMode, cfg.backFace === 'color' ? 1 : 0);
      const bk = parseColor(cfg.backColor || '#110E1B');
      gl.uniform3f(rU.uBack, bk[0], bk[1], bk[2]);
      gl.uniform1f(rU.uHasImg, imgCount && imgFade > 0.01 ? 1 : 0);
      gl.uniform1fv(rU.uFlip, flipArr);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, atlasTex);
      gl.uniform1i(rU.uAtlas, 0);
      gl.bindVertexArray(ribbonVao);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, geom.count);
      gl.bindVertexArray(null);

      if (markReady && markAlpha > 0.001) {
        gl.useProgram(markProg);
        gl.disable(gl.DEPTH_TEST);
        gl.depthMask(false);
        const rawW = geom.width * (cfg.wordmarkSize ?? 0.72) * (isVert ? 1.5 : 1);
        const maxH = isVert ? geom.width * 0.42 : geom.height * 0.34;
        const maxW = isVert ? geom.width * 0.78 : geom.width * 0.56;
        const mw = Math.min(rawW, maxW, maxH * markAspect);
        gl.uniformMatrix4fv(mU.uProj, false, proj);
        gl.uniformMatrix4fv(mU.uMV, false, mv);
        gl.uniform2f(mU.uSize, mw, mw / markAspect);
        gl.uniform1f(mU.uOpacity, markAlpha);
        gl.uniform1f(mU.uLift, (1 - markAlpha) * -0.2);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, markTex);
        gl.uniform1i(mU.uTex, 1);
        gl.bindVertexArray(markVao);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.bindVertexArray(null);
        gl.depthMask(true);
        gl.enable(gl.DEPTH_TEST);
      }

      if (visible && !document.hidden) {
        raf = requestAnimationFrame(render);
      }
    };

    const onVis = () => {
      if (!document.hidden && visible && !raf) {
        lastMs = performance.now();
        raf = requestAnimationFrame(render);
      }
    };

    document.addEventListener('visibilitychange', onVis);
    uploadAtlas();
    uploadWordmark();
    raf = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPtrMove);
      wrap.removeEventListener('pointerdown', onPtrDown);
      window.removeEventListener('pointerup', onPtrUp);
      window.removeEventListener('scroll', onScroll);
      wrap.removeEventListener('wheel', onWheel);
      document.removeEventListener('visibilitychange', onVis);
      buffers.forEach((b) => gl.deleteBuffer(b));
      gl.deleteBuffer(quadBuf);
      gl.deleteTexture(atlasTex);
      gl.deleteTexture(markTex);
      gl.deleteProgram(ribbonProg);
      gl.deleteProgram(markProg);
    };
  }, [imgKey, geomKey, markKey]);

  if (fallback) {
    const preview = images.filter(Boolean).slice(0, 7);
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden select-none ${className}`}
        style={{ background }}
      >
        <div className="absolute inset-0 flex items-center justify-center perspective-[1400px]">
          <div className="flex w-[92%] justify-center gap-[1.2%] [transform:rotateX(14deg)_rotateZ(-8deg)]">
            {(preview.length ? preview : [0, 1, 2, 3, 4, 5, 6]).map((item, idx) => {
              const offset = idx - 3;
              const fallbackColors = ['#D808C8', '#7020B0', '#583DF6', '#18A0E0'];
              return (
                <div
                  key={idx}
                  className="aspect-[3/4] flex-[0_0_11.5%] rounded-[14px] shadow-[0_30px_60px_rgba(17,14,27,0.14)]"
                  style={{
                    background:
                      typeof item === 'string'
                        ? `url("${safeEncodeURI(item)}") center / cover`
                        : fallbackColors[idx % fallbackColors.length],
                    transform: `translateY(${Math.abs(offset) * -18}px) rotateY(${offset * 9}deg)`,
                  }}
                />
              );
            })}
          </div>
          <div
            className="relative font-display leading-none tracking-[-0.04em]"
            style={{ fontWeight, color: wordmarkColor, fontSize: `${wordmarkSize * 18}vw` }}
          >
            {wordmark}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className={`relative h-full w-full overflow-hidden touch-pan-y select-none ${className}`}
      style={{ background }}
    >
      <canvas
        ref={canvasRef}
        aria-label={wordmark}
        role="img"
        className="absolute inset-0 block h-full w-full"
      />
    </div>
  );
}
