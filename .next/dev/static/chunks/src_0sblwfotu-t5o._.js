(()=>{"use strict";(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/ui/Lanyard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
"use client";
'use client';
;
;
const CARD_SIZES = {
    portrait: [
        1.6,
        2.25
    ],
    landscape: [
        2.25,
        1.6
    ]
};
const ANCHORS = {
    left: 0.27,
    center: 0.5,
    right: 0.73
};
const THICKNESS = 0.018;
const BEVEL = 0.007;
const JOINTS = 4;
const NODE_WEIGHT = 1 / 0.05;
const MAX_STEP = 1 / 360;
const ITERATIONS = 2;
const SAMPLES = 48;
const FOV = 24;
const STRAP_WIDTH = 0.36;
const RING_RADIUS = 0.095;
const RING_TUBE = 0.0135;
const EYELET_RADIUS = 0.036;
const CLAMP_BODY = 0.15;
const FACE_WIDTH = 1024;
const FINISHES = {
    glossy: {
        roughness: 0.42,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        foil: 0,
        anisotropy: 0
    },
    matte: {
        roughness: 0.85,
        metalness: 0,
        clearcoat: 0,
        clearcoatRoughness: 0.6,
        foil: 0,
        anisotropy: 0
    },
    holographic: {
        roughness: 0.3,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        foil: 1,
        anisotropy: 0
    },
    metallic: {
        roughness: 0.36,
        metalness: 0.75,
        clearcoat: 0.5,
        clearcoatRoughness: 0.18,
        foil: 0,
        anisotropy: 0.7
    }
};
const BAND_COLUMNS = [
    0,
    0.07,
    0.93,
    1
];
const BAND_BEND = [
    -0.95,
    -0.28,
    0.28,
    0.95
];
const FLIP_SPIN = 9;
const FOIL_VERTEX_HEAD = `
varying vec2 vFoilUv;
varying vec3 vFoilX;
varying vec3 vFoilY;
`;
const FOIL_VERTEX_BODY = `
vFoilUv = uv;
vFoilX = normalize((modelViewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz);
vFoilY = normalize((modelViewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
`;
const FOIL_FRAGMENT_HEAD = `
uniform float foilStrength;
uniform float foilAspect;
uniform vec3 foilKey;
uniform vec3 foilFill;
uniform vec3 foilTop;
varying vec2 vFoilUv;
varying vec3 vFoilX;
varying vec3 vFoilY;

float foilHash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float foilBump(float t, float center, float width) {
  float x = (t - center) / width;
  return max(0.0, 1.0 - x * x);
}

vec3 foilSpectrum(float t) {
  return vec3(
    foilBump(t, 0.82, 0.32) + 0.4 * foilBump(t, 0.02, 0.12),
    foilBump(t, 0.5, 0.26),
    foilBump(t, 0.18, 0.24)
  );
}

vec3 foilGrating(float u, float spacing) {
  vec3 color = vec3(0.0);
  for (int m = 1; m <= 2; m++) {
    float order = float(m);
    float t = (spacing * abs(u) / order - 0.38) / 0.32;
    color += foilSpectrum(t) / order;
  }
  return color;
}

vec3 foilShard(vec2 p) {
  vec2 base = floor(p);
  float best = 9.0;
  float edge = 9.0;
  vec2 id = base;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = base + vec2(float(i), float(j));
      vec2 site = cell + vec2(foilHash(cell), foilHash(cell + 7.31)) * 0.9 + 0.05;
      float d = length(site - p);
      if (d < best) {
        edge = best;
        best = d;
        id = cell;
      } else if (d < edge) {
        edge = d;
      }
    }
  }
  return vec3(foilHash(id + 3.17), foilHash(id + 11.73), edge - best);
}
`;
const FOIL_FRAGMENT_BODY = `
if (foilStrength > 0.0) {
  vec3 foilView = normalize(vViewPosition);
  vec3 foilNormal = normalize(normal);
  vec2 foilP = vec2(vFoilUv.x, vFoilUv.y * foilAspect);
  vec3 shard = foilShard(foilP * 26.0);
  vec2 ray = foilP - vec2(-1.6, 2.6 * foilAspect);
  float angle = atan(ray.y, ray.x) + (shard.x - 0.5) * 0.16;
  vec3 grating = normalize(vFoilX * cos(angle) + vFoilY * sin(angle));
  float spacing = 1.7 * (0.95 + shard.y * 0.1);
  vec3 rainbow = foilGrating(dot(foilKey + foilView, grating), spacing);
  rainbow += 0.6 * foilGrating(dot(foilTop + foilView, grating), spacing);
  rainbow *= 0.8 + 0.2 * smoothstep(0.0, 0.04, shard.z);
  rainbow = max(rainbow - 0.35 * min(rainbow.r, min(rainbow.g, rainbow.b)), 0.0);
  vec2 grid = foilP * 64.0;
  vec2 cell = floor(grid);
  vec2 jitter = vec2(foilHash(cell + 1.7), foilHash(cell + 9.2));
  float flake = smoothstep(0.32, 0.06, length(fract(grid) - jitter * 0.6 - 0.2)) * step(0.45, foilHash(cell + 4.4));
  vec3 facet = normalize(foilNormal + (vFoilX * (jitter.x - 0.5) + vFoilY * (jitter.y - 0.5)) * 0.8);
  float glint = pow(max(dot(reflect(-foilKey, facet), foilView), 0.0), 28.0);
  glint += 0.7 * pow(max(dot(reflect(-foilTop, facet), foilView), 0.0), 28.0);
  float fine = 1.0 - smoothstep(0.35, 0.9, max(fwidth(grid.x), fwidth(grid.y)));
  vec3 sparkle = flake * glint * fine * (vec3(0.7) + foilGrating(dot(foilKey + foilView, grating) + jitter.x * 0.4, spacing));
  float ink = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  float foil = foilStrength * (0.08 + 0.92 * smoothstep(0.04, 0.7, ink));
  float facing = clamp(dot(foilNormal, foilView), 0.0, 1.0);
  float tint = clamp(dot(rainbow, vec3(0.4)), 0.0, 1.0);
  outgoingLight = outgoingLight * (1.0 - foil * (0.3 + 0.32 * tint)) + (rainbow * 0.62 * (0.4 + 0.6 * facing) + sparkle * 1.6) * foil;
}
`;
const METALS = {
    silver: {
        color: '#d9dce2',
        roughness: 0.16
    },
    gold: {
        color: '#e4b965',
        roughness: 0.2
    },
    graphite: {
        color: '#4d4f55',
        roughness: 0.28
    }
};
const clamp = (value, min, max)=>Math.min(max, Math.max(min, value));
const mix = (a, b, t)=>a + (b - a) * t;
const parseColor = (value, fallback)=>{
    try {
        const ctx = document.createElement('canvas').getContext('2d');
        if (!ctx) return fallback;
        ctx.fillStyle = '#000000';
        ctx.fillStyle = value;
        const resolved = ctx.fillStyle;
        if (resolved.startsWith('#')) {
            const n = parseInt(resolved.slice(1), 16);
            return [
                (n >> 16 & 255) / 255,
                (n >> 8 & 255) / 255,
                (n & 255) / 255
            ];
        }
        const parts = resolved.match(/[\d.]+/g);
        if (!parts || parts.length < 3) return fallback;
        return [
            Number(parts[0]) / 255,
            Number(parts[1]) / 255,
            Number(parts[2]) / 255
        ];
    } catch  {
        return fallback;
    }
};
const luminance = (rgb)=>0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
const toCss = (rgb, alpha = 1)=>`rgba(${Math.round(rgb[0] * 255)}, ${Math.round(rgb[1] * 255)}, ${Math.round(rgb[2] * 255)}, ${alpha})`;
const seeded = (start)=>{
    let state = start >>> 0;
    return ()=>{
        state = state + 0x6d2b79f5 >>> 0;
        let t = state;
        t = Math.imul(t ^ t >>> 15, t | 1);
        t ^= t + Math.imul(t ^ t >>> 7, t | 61);
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
};
const traceRoundedRect = (path, x, y, width, height, radius)=>{
    const r = Math.max(0, Math.min(radius, width / 2, height / 2));
    const k = r * 0.4477;
    path.moveTo(x + r, y);
    path.lineTo(x + width - r, y);
    path.bezierCurveTo(x + width - k, y, x + width, y + k, x + width, y + r);
    path.lineTo(x + width, y + height - r);
    path.bezierCurveTo(x + width, y + height - k, x + width - k, y + height, x + width - r, y + height);
    path.lineTo(x + r, y + height);
    path.bezierCurveTo(x + k, y + height, x, y + height - k, x, y + height - r);
    path.lineTo(x, y + r);
    path.bezierCurveTo(x, y + k, x + k, y, x + r, y);
};
const loadImage = (cache, url)=>{
    if (!url) return Promise.resolve(null);
    const cached = cache.get(url);
    if (cached) return cached;
    const promise = new Promise((resolve)=>{
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.decoding = 'async';
        image.onload = ()=>resolve(image);
        image.onerror = ()=>resolve(null);
        image.src = url;
    });
    cache.set(url, promise);
    return promise;
};
const cardLayout = (orientation, cornerRadius)=>{
    const [width, height] = CARD_SIZES[orientation] || CARD_SIZES.portrait;
    const radius = mix(0.03, Math.min(width, height) * 0.2, clamp(cornerRadius, 0, 1));
    const slot = {
        width: 0.34,
        height: 0.07,
        y: height / 2 - 0.13
    };
    const ringY = height / 2 - 0.055;
    return {
        width,
        height,
        radius,
        slot,
        ringY,
        hangY: ringY + RING_RADIUS
    };
};
const buildCardGeometry = (layout)=>{
    const { width, height, radius, slot } = layout;
    const outline = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Shape"]();
    traceRoundedRect(outline, -width / 2 + BEVEL, -height / 2 + BEVEL, width - BEVEL * 2, height - BEVEL * 2, Math.max(radius - BEVEL, 0.005));
    const hole = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Path"]();
    traceRoundedRect(hole, -slot.width / 2 - BEVEL, slot.y - slot.height / 2 - BEVEL, slot.width + BEVEL * 2, slot.height + BEVEL * 2, slot.height / 2 + BEVEL);
    outline.holes.push(hole);
    const body = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExtrudeGeometry"](outline, {
        depth: THICKNESS,
        bevelEnabled: true,
        bevelThickness: BEVEL,
        bevelSize: BEVEL,
        bevelSegments: 5,
        curveSegments: 24
    });
    body.translate(0, 0, -THICKNESS / 2);
    const face = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShapeGeometry"](outline, 24);
    const position = face.getAttribute('position');
    const uv = face.getAttribute('uv');
    for(let i = 0; i < position.count; i++){
        uv.setXY(i, (position.getX(i) + width / 2) / width, (position.getY(i) + height / 2) / height);
    }
    uv.needsUpdate = true;
    return {
        body,
        face
    };
};
const buildClampGeometry = (width)=>{
    const shape = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Shape"]();
    const w = width * 1.16;
    traceRoundedRect(shape, -w / 2 + 0.014, -CLAMP_BODY / 2 + 0.014, w - 0.028, CLAMP_BODY - 0.028, 0.024);
    const geometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExtrudeGeometry"](shape, {
        depth: 0.02,
        bevelEnabled: true,
        bevelThickness: 0.014,
        bevelSize: 0.014,
        bevelSegments: 6,
        curveSegments: 10
    });
    geometry.translate(0, 0, -0.01);
    return geometry;
};
const buildBandGeometry = (count)=>{
    const columns = BAND_COLUMNS.length;
    const geometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
    geometry.setAttribute('position', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](new Float32Array(count * columns * 3), 3));
    geometry.setAttribute('normal', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](new Float32Array(count * columns * 3), 3));
    geometry.setAttribute('uv', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](new Float32Array(count * columns * 2), 2));
    const index = [];
    for(let i = 0; i < count - 1; i++){
        for(let c = 0; c < columns - 1; c++){
            const a = i * columns + c;
            index.push(a, a + columns, a + 1, a + 1, a + columns, a + columns + 1);
        }
    }
    geometry.setIndex(index);
    return geometry;
};
const buildEnvironment = (renderer)=>{
    const scene = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Scene"]();
    scene.background = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](0.035, 0.035, 0.04);
    const geometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](1, 1);
    const materials = [];
    const panel = (intensity, position, scale, rotation = 0)=>{
        const material = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](intensity, intensity, intensity),
            side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
        });
        materials.push(material);
        const mesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](geometry, material);
        mesh.position.set(...position);
        mesh.scale.set(scale[0], scale[1], 1);
        mesh.lookAt(0, 0, 0);
        mesh.rotateZ(rotation);
        scene.add(mesh);
    };
    panel(2.6, [
        0,
        4.5,
        8
    ], [
        9,
        4
    ]);
    panel(6, [
        -5.5,
        0.5,
        7
    ], [
        0.9,
        14
    ]);
    panel(4, [
        5,
        -0.5,
        8
    ], [
        0.6,
        14
    ]);
    panel(3.5, [
        0,
        -1,
        9
    ], [
        24,
        0.35
    ], Math.PI / 3);
    panel(2.5, [
        1,
        2.5,
        9
    ], [
        24,
        0.2
    ], Math.PI / 3);
    panel(1.4, [
        0,
        6,
        -6
    ], [
        12,
        4
    ]);
    panel(0.5, [
        0,
        -7,
        1
    ], [
        16,
        6
    ]);
    panel(0.9, [
        8,
        0,
        -2
    ], [
        4,
        10
    ]);
    const pmrem = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["PMREMGenerator"](renderer);
    const target = pmrem.fromScene(scene, 0.035);
    pmrem.dispose();
    geometry.dispose();
    materials.forEach((material)=>material.dispose());
    return target;
};
const makeCanvasTexture = (canvas, anisotropy)=>{
    const texture = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](canvas);
    texture.colorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
    texture.anisotropy = anisotropy;
    return texture;
};
const buildGrainTexture = ()=>{
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](canvas);
    const random = seeded(7);
    const field = Float32Array.from({
        length: size * size
    }, ()=>random());
    const height = (x, y)=>{
        let sum = 0;
        for(let j = -1; j <= 1; j++){
            for(let i = -1; i <= 1; i++)sum += field[(y + j + size) % size * size + (x + i + size) % size];
        }
        return sum / 9 * 1.6;
    };
    const image = ctx.createImageData(size, size);
    for(let y = 0; y < size; y++){
        for(let x = 0; x < size; x++){
            const nx = height((x - 1 + size) % size, y) - height((x + 1) % size, y);
            const ny = height(x, (y - 1 + size) % size) - height(x, (y + 1) % size);
            const length = Math.hypot(nx, ny, 1);
            const i = (y * size + x) * 4;
            image.data[i] = (nx / length * 0.5 + 0.5) * 255;
            image.data[i + 1] = (ny / length * 0.5 + 0.5) * 255;
            image.data[i + 2] = (1 / length * 0.5 + 0.5) * 255;
            image.data[i + 3] = 255;
        }
    }
    ctx.putImageData(image, 0, 0);
    const texture = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](canvas);
    texture.wrapS = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
    texture.wrapT = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
    texture.repeat.set(5, 7);
    return texture;
};
const buildWeaveTexture = ()=>{
    const size = 128;
    const threads = 8;
    const random = seeded(19);
    const fiber = Float32Array.from({
        length: size * size
    }, ()=>random());
    const profile = (f)=>Math.sqrt(Math.max(0, 1 - 4 * f * f));
    const height = (x, y)=>{
        const px = (x % size + size) % size;
        const py = (y % size + size) % size;
        const u = px / size * threads;
        const v = py / size * threads;
        const cu = Math.floor(u);
        const cv = Math.floor(v);
        const fu = u - cu - 0.5;
        const fv = v - cv - 0.5;
        const lift = (cu + cv) % 2 === 0;
        const warp = profile(fu) * (0.55 + 0.45 * Math.cos(fv * Math.PI * (lift ? 1 : 0.6)));
        const weft = profile(fv) * (0.55 + 0.45 * Math.cos(fu * Math.PI * (lift ? 0.6 : 1)));
        return (lift ? Math.max(warp, weft * 0.7) : Math.max(weft, warp * 0.7)) + fiber[py * size + px] * 0.08;
    };
    const data = new Uint8Array(size * size * 4);
    for(let y = 0; y < size; y++){
        for(let x = 0; x < size; x++){
            const nx = (height(x - 1, y) - height(x + 1, y)) * 1.6;
            const ny = (height(x, y - 1) - height(x, y + 1)) * 1.6;
            const length = Math.hypot(nx, ny, 1);
            const i = (y * size + x) * 4;
            data[i] = (nx / length * 0.5 + 0.5) * 255;
            data[i + 1] = (ny / length * 0.5 + 0.5) * 255;
            data[i + 2] = (1 / length * 0.5 + 0.5) * 255;
            data[i + 3] = 255;
        }
    }
    const texture = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DataTexture"](data, size, size);
    texture.wrapS = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
    texture.wrapT = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
    texture.magFilter = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LinearFilter"];
    texture.minFilter = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LinearMipmapLinearFilter"];
    texture.generateMipmaps = true;
    texture.needsUpdate = true;
    return texture;
};
const drawFitted = (ctx, image, width, height, fit)=>{
    const scale = (fit === 'contain' ? Math.min : Math.max)(width / image.width, height / image.height);
    const w = image.width * scale;
    const h = image.height * scale;
    ctx.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
};
const paintFace = (canvas, image, color, fit)=>{
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = toCss(color);
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (image) drawFitted(ctx, image, canvas.width, canvas.height, fit);
};
const paintStrap = (canvas, image, color)=>{
    const across = 192;
    const along = image ? Math.max(64, Math.round(image.width / image.height * across)) : across * 2;
    canvas.width = across;
    canvas.height = along;
    const ctx = canvas.getContext('2d');
    if (!ctx) return along / across;
    ctx.fillStyle = toCss(color);
    ctx.fillRect(0, 0, across, along);
    if (image) {
        ctx.save();
        ctx.translate(across, 0);
        ctx.rotate(Math.PI / 2);
        ctx.drawImage(image, 0, 0, along, across);
        ctx.restore();
        return along / across;
    }
    const ink = luminance(color) > 0.5 ? [
        0,
        0,
        0
    ] : [
        1,
        1,
        1
    ];
    ctx.fillStyle = toCss(ink, 0.05);
    for(let y = 0; y < along; y += 4)ctx.fillRect(0, y, across, 1);
    ctx.fillStyle = toCss(ink, 0.2);
    for(let y = 0; y < along; y += 14){
        ctx.fillRect(across * 0.075, y, 2, 8);
        ctx.fillRect(across * 0.925 - 2, y, 2, 8);
    }
    return along / across;
};
const createSimulation = ()=>{
    const vectors = ()=>Array.from({
            length: JOINTS + 1
        }, ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]());
    return {
        nodes: vectors(),
        previous: vectors(),
        velocities: vectors(),
        lengths: new Float64Array(JOINTS),
        impulses: new Float64Array(JOINTS),
        rest: 1,
        anchor: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
        body: {
            position: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
            previous: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
            velocity: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
            quaternion: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Quaternion"](),
            previousQuaternion: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Quaternion"](),
            angular: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
            mass: 1,
            inverseInertia: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](1, 1, 1),
            hang: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
        },
        grab: null,
        turn: 0,
        twist: 0,
        twistRaw: 0,
        calm: 0
    };
};
const scratch = {
    a: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
    b: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
    c: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
    d: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
    e: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
    f: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
    g: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
    pin: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
    q: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Quaternion"](),
    r: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Quaternion"]()
};
const applyInverseInertia = (body, vector, out)=>{
    scratch.r.copy(body.quaternion).invert();
    out.copy(vector).applyQuaternion(scratch.r);
    out.set(out.x * body.inverseInertia.x, out.y * body.inverseInertia.y, out.z * body.inverseInertia.z);
    return out.applyQuaternion(body.quaternion);
};
const rotateBody = (q, w)=>{
    const { x: qx, y: qy, z: qz, w: qw } = q;
    q.x += 0.5 * (w.x * qw + w.y * qz - w.z * qy);
    q.y += 0.5 * (w.y * qw + w.z * qx - w.x * qz);
    q.z += 0.5 * (w.z * qw + w.x * qy - w.y * qx);
    q.w += 0.5 * (-w.x * qx - w.y * qy - w.z * qz);
    q.normalize();
};
const bodyWeight = (body, r, normal)=>{
    const rn = scratch.c.crossVectors(r, normal);
    return 1 / body.mass + rn.dot(applyInverseInertia(body, rn, scratch.d));
};
const pushBody = (body, r, impulse)=>{
    body.position.addScaledVector(impulse, 1 / body.mass);
    rotateBody(body.quaternion, applyInverseInertia(body, scratch.e.crossVectors(r, impulse), scratch.f));
};
const solveSegment = (sim, i, h, physics)=>{
    const { nodes, body } = sim;
    const a = nodes[i];
    const wa = i === 0 ? 0 : NODE_WEIGHT;
    const last = i === JOINTS - 1;
    const r = scratch.g;
    let b = nodes[i + 1];
    if (last) {
        r.copy(body.hang).applyQuaternion(body.quaternion);
        b = scratch.b.copy(body.position).add(r);
    }
    const delta = scratch.a.subVectors(b, a);
    const length = delta.length();
    const stretch = length - sim.rest;
    if (stretch <= 0 || length < 1e-9) return;
    const normal = delta.divideScalar(length);
    const wb = last ? bodyWeight(body, r, normal) : NODE_WEIGHT;
    const rate = (length - sim.lengths[i]) / h;
    const tension = physics.hold * Math.tanh(physics.stiffness * stretch / physics.hold) + physics.spring * stretch + physics.bandDamping * Math.max(0, rate);
    const room = tension * h * h - sim.impulses[i];
    if (room <= 0) return;
    const lambda = Math.min(stretch / (wa + wb), room);
    sim.impulses[i] += lambda;
    if (wa) a.addScaledVector(normal, lambda * wa);
    if (last) pushBody(body, r, normal.multiplyScalar(-lambda));
    else b.addScaledVector(normal, -lambda * wb);
};
const solvePin = (body, grab, target)=>{
    const r = scratch.g.copy(grab.local).applyQuaternion(body.quaternion);
    const delta = scratch.a.copy(target).sub(body.position).sub(r);
    const distance = delta.length();
    if (distance < 1e-9) return;
    const normal = delta.divideScalar(distance);
    const lambda = distance / bodyWeight(body, r, normal);
    pushBody(body, r, normal.multiplyScalar(lambda));
};
const placeHanging = (sim, layout, intro)=>{
    const { nodes, previous, velocities, body, anchor } = sim;
    nodes[0].copy(anchor);
    for(let i = 1; i <= JOINTS; i++){
        nodes[i].copy(nodes[i - 1]);
        if (intro) nodes[i].x += sim.rest;
        else nodes[i].y -= sim.rest;
    }
    body.quaternion.identity();
    if (intro) body.quaternion.setFromAxisAngle(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 0, 1), Math.PI / 2);
    body.hang.set(0, layout.hangY, 0);
    const offset = scratch.a.copy(body.hang).applyQuaternion(body.quaternion);
    body.position.copy(nodes[JOINTS]).sub(offset);
    body.previous.copy(body.position);
    body.previousQuaternion.copy(body.quaternion);
    body.velocity.set(0, 0, 0);
    body.angular.set(0, 0, 0);
    for(let i = 0; i <= JOINTS; i++){
        previous[i].copy(nodes[i]);
        velocities[i].set(0, 0, 0);
    }
    sim.lengths.fill(sim.rest);
    sim.turn = 0;
    sim.twist = 0;
    sim.twistRaw = 0;
    sim.calm = 0;
};
const configureSimulation = (sim, layout, length)=>{
    sim.rest = length / JOINTS;
    const { width, height } = layout;
    const body = sim.body;
    const t = THICKNESS + BEVEL * 2;
    body.mass = 1;
    body.inverseInertia.set(12 / (height * height + t * t), 12 / (width * width + t * t), 12 / (width * width + height * height));
    body.hang.set(0, layout.hangY, 0);
};
const stepSimulation = (sim, dt, physics, time)=>{
    const steps = Math.max(1, Math.ceil(dt / MAX_STEP - 1e-6));
    const h = dt / steps;
    const { nodes, previous, velocities, body } = sim;
    const windX = physics.breeze * (Math.sin(time * 0.53) * 0.7 + Math.sin(time * 1.31 + 1.7) * 0.3) * 3;
    const windZ = physics.breeze * Math.sin(time * 0.37 + 0.6) * 2;
    const grab = sim.grab;
    const pin = scratch.pin;
    const nodeDrag = Math.exp(-physics.nodeDrag * h);
    const linearDrag = Math.exp(-physics.linearDrag * h);
    const angularDrag = Math.exp(-physics.angularDrag * h);
    for(let s = 0; s < steps; s++){
        for(let i = 1; i < JOINTS; i++){
            const v = velocities[i];
            v.y -= physics.gravity * h;
            v.x += windX * h;
            v.z += windZ * h;
            previous[i].copy(nodes[i]);
            nodes[i].addScaledVector(v, h);
        }
        body.previous.copy(body.position);
        body.previousQuaternion.copy(body.quaternion);
        const q = body.quaternion;
        if (grab) {
            const turn = scratch.q.copy(grab.rotation).multiply(scratch.r.copy(q).invert());
            if (turn.w < 0) turn.set(-turn.x, -turn.y, -turn.z, -turn.w);
            const torque = scratch.a.set(turn.x, turn.y, turn.z).multiplyScalar(2 * physics.grip);
            torque.addScaledVector(body.angular, -physics.gripDamping);
            body.angular.addScaledVector(applyInverseInertia(body, torque, scratch.b), h);
        }
        const up = scratch.a.set(0, 1, 0).applyQuaternion(q);
        const front = scratch.b.set(-up.x * up.z, -up.y * up.z, 1 - up.z * up.z);
        if (front.lengthSq() > 1e-3) {
            const facing = scratch.d.set(0, 0, 1).applyQuaternion(q);
            const raw = Math.atan2(scratch.e.crossVectors(front, facing).dot(up), front.dot(facing));
            let turned = raw - sim.twistRaw;
            if (turned > Math.PI) turned -= Math.PI * 2;
            else if (turned < -Math.PI) turned += Math.PI * 2;
            sim.twist += turned;
            sim.twistRaw = raw;
        }
        if (!grab) {
            const spin = body.angular.dot(up);
            body.angular.addScaledVector(up, (physics.twist * (sim.turn - sim.twist) - physics.twistDamping * spin) * h);
        }
        body.velocity.y -= physics.gravity * h;
        body.velocity.x += windX * 0.35 * h;
        body.velocity.z += windZ * 0.35 * h;
        body.position.addScaledVector(body.velocity, h);
        rotateBody(body.quaternion, scratch.f.copy(body.angular).multiplyScalar(h));
        sim.impulses.fill(0);
        if (grab) pin.lerpVectors(grab.from, grab.target, (s + 1) / steps);
        for(let iteration = 0; iteration < ITERATIONS; iteration++){
            for(let i = 0; i < JOINTS; i++)solveSegment(sim, i, h, physics);
            if (grab) solvePin(body, grab, pin);
        }
        for(let i = 1; i < JOINTS; i++){
            const v = velocities[i].subVectors(nodes[i], previous[i]).divideScalar(h).multiplyScalar(nodeDrag);
            v.multiplyScalar(1 / (1 + physics.nodeAir * v.length() * h));
        }
        body.velocity.subVectors(body.position, body.previous).divideScalar(h);
        const dq = scratch.q.copy(body.previousQuaternion).invert().premultiply(body.quaternion);
        body.angular.set(dq.x, dq.y, dq.z).multiplyScalar(2 / h * (dq.w < 0 ? -1 : 1));
        const normal = scratch.a.set(0, 0, 1).applyQuaternion(body.quaternion);
        const across = body.velocity.dot(normal);
        const along = scratch.b.copy(body.velocity).addScaledVector(normal, -across);
        along.multiplyScalar(1 / (1 + physics.air * along.length() * h));
        body.velocity.copy(along).addScaledVector(normal, across / (1 + physics.broadside * Math.abs(across) * h)).multiplyScalar(linearDrag);
        body.angular.multiplyScalar(angularDrag / (1 + physics.spinAir * body.angular.length() * h));
        if (body.velocity.lengthSq() > 3600) body.velocity.setLength(60);
        if (body.angular.lengthSq() > 1600) body.angular.setLength(40);
        nodes[JOINTS].copy(body.hang).applyQuaternion(body.quaternion).add(body.position);
        for(let i = 0; i < JOINTS; i++)sim.lengths[i] = nodes[i].distanceTo(nodes[i + 1]);
    }
    if (grab) grab.from.copy(grab.target);
    let energy = body.velocity.lengthSq() + body.angular.lengthSq() * 0.3;
    for(let i = 1; i < JOINTS; i++)energy += velocities[i].lengthSq() * 0.05;
    sim.calm = energy < 2e-4 ? sim.calm + dt : 0;
};
const Lanyard = ({ frontImage, backImage, imageFit = 'cover', cardColor = '#ffffff', orientation = 'portrait', finish = 'glossy', cornerRadius = 0.3, size = 0.6, anchor = 'center', strapLength = 0.5, strapImage, strapColor = '#111111', strapWidth = 0.65, metal = 'silver', gravity = 1, damping = 0.5, elasticity = 0.5, breeze = 0.5, interactive = true, intro = true, className = '', style })=>{
    _s();
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const settingsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const applyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    settingsRef.current = {
        frontImage,
        backImage,
        imageFit: imageFit === 'contain' ? 'contain' : 'cover',
        cardColor,
        orientation: orientation === 'landscape' ? 'landscape' : 'portrait',
        finish,
        cornerRadius,
        size,
        anchor,
        strapLength,
        strapImage,
        strapColor,
        strapWidth,
        metal,
        gravity,
        damping,
        elasticity,
        breeze,
        interactive,
        intro
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Lanyard.useEffect": ()=>{
            applyRef.current?.();
        }
    }["Lanyard.useEffect"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Lanyard.useEffect": ()=>{
            const container = containerRef.current;
            if (!container) return undefined;
            let renderer;
            try {
                renderer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WebGLRenderer"]({
                    antialias: true,
                    alpha: true,
                    powerPreference: 'high-performance'
                });
            } catch  {
                return undefined;
            }
            renderer.setClearColor(0x000000, 0);
            renderer.outputColorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
            renderer.toneMapping = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NeutralToneMapping"];
            renderer.toneMappingExposure = 1;
            const canvas = renderer.domElement;
            canvas.className = 'block w-full h-full';
            canvas.setAttribute('aria-hidden', 'true');
            container.appendChild(canvas);
            const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
            const scene = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Scene"]();
            const environment = buildEnvironment(renderer);
            scene.environment = environment.texture;
            const camera = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerspectiveCamera"](FOV, 1, 0.1, 200);
            const keyLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](0xffffff, 1.6);
            keyLight.position.set(-2.5, 4, 6);
            const fillLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](0xffffff, 0.35);
            fillLight.position.set(3, -1, 4);
            scene.add(keyLight, fillLight);
            const imageCache = new Map();
            const images = {
                front: null,
                back: null,
                strap: null
            };
            const frontCanvas = document.createElement('canvas');
            const backCanvas = document.createElement('canvas');
            const strapCanvas = document.createElement('canvas');
            const frontTexture = makeCanvasTexture(frontCanvas, anisotropy);
            const backTexture = makeCanvasTexture(backCanvas, anisotropy);
            const strapTexture = makeCanvasTexture(strapCanvas, anisotropy);
            strapTexture.wrapS = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ClampToEdgeWrapping"];
            strapTexture.wrapT = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
            const grain = buildGrainTexture();
            const weave = buildWeaveTexture();
            const foilUniforms = {
                foilStrength: {
                    value: 0
                },
                foilAspect: {
                    value: 1.4
                },
                foilKey: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
                },
                foilFill: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
                },
                foilTop: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
                }
            };
            const injectFoil = {
                "Lanyard.useEffect.injectFoil": (shader)=>{
                    Object.assign(shader.uniforms, foilUniforms);
                    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>\n${FOIL_VERTEX_HEAD}`).replace('#include <project_vertex>', `#include <project_vertex>\n${FOIL_VERTEX_BODY}`);
                    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${FOIL_FRAGMENT_HEAD}`).replace('#include <opaque_fragment>', `${FOIL_FRAGMENT_BODY}\n#include <opaque_fragment>`);
                }
            }["Lanyard.useEffect.injectFoil"];
            const frontMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
                map: frontTexture,
                normalMap: grain,
                normalScale: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](0.06, 0.06)
            });
            const backMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
                map: backTexture,
                normalMap: grain,
                normalScale: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](0.06, 0.06)
            });
            frontMaterial.onBeforeCompile = injectFoil;
            backMaterial.onBeforeCompile = injectFoil;
            const edgeMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]();
            const metalMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                metalness: 1
            });
            const bandMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
                map: strapTexture,
                normalMap: weave,
                normalScale: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](0.7, 0.7),
                roughness: 0.68,
                sheen: 1,
                sheenRoughness: 0.42,
                sheenColor: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](0.32, 0.32, 0.34),
                side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
            });
            const cardGroup = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
            const bodyMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](undefined, edgeMaterial);
            const frontMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](undefined, frontMaterial);
            const backMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](undefined, backMaterial);
            const ring = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](RING_RADIUS, RING_TUBE, 18, 72), metalMaterial);
            ring.rotation.y = Math.PI / 2 - 0.7;
            cardGroup.add(bodyMesh, frontMesh, backMesh, ring);
            scene.add(cardGroup);
            const bandGeometry = buildBandGeometry(SAMPLES);
            const band = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](bandGeometry, bandMaterial);
            band.frustumCulled = false;
            scene.add(band);
            const clampGroup = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
            const clampMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](buildClampGeometry(STRAP_WIDTH), metalMaterial);
            clampMesh.position.y = EYELET_RADIUS + CLAMP_BODY / 2 - 0.004;
            const eyelet = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](EYELET_RADIUS, 0.0105, 14, 40), metalMaterial);
            clampGroup.add(clampMesh, eyelet);
            scene.add(clampGroup);
            const sim = createSimulation();
            const controls = [];
            const mouth = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
            const tuck = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
            const curve = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CatmullRomCurve3"](controls, false, 'centripetal');
            const view = {
                width: 1,
                height: 1
            };
            let layout = cardLayout('portrait', 0.3);
            let applied = {};
            let strapScale = STRAP_WIDTH;
            let tileRatio = 2;
            let raf = 0;
            let last = performance.now();
            let time = 0;
            let visible = true;
            let alive = true;
            let placed = false;
            let hovering = false;
            let press = null;
            let imageToken = 0;
            const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
            const paintFaces = {
                "Lanyard.useEffect.paintFaces": ()=>{
                    const s = settingsRef.current;
                    const color = parseColor(s.cardColor, [
                        1,
                        1,
                        1
                    ]);
                    const width = FACE_WIDTH;
                    const height = Math.round(FACE_WIDTH * layout.height / layout.width);
                    if (frontCanvas.width !== width || frontCanvas.height !== height) {
                        frontCanvas.width = width;
                        frontCanvas.height = height;
                        backCanvas.width = width;
                        backCanvas.height = height;
                        frontTexture.dispose();
                        backTexture.dispose();
                    }
                    paintFace(frontCanvas, images.front, color, s.imageFit);
                    paintFace(backCanvas, images.back || images.front, color, s.imageFit);
                    frontTexture.needsUpdate = true;
                    backTexture.needsUpdate = true;
                    start();
                }
            }["Lanyard.useEffect.paintFaces"];
            const repaintStrap = {
                "Lanyard.useEffect.repaintStrap": ()=>{
                    const s = settingsRef.current;
                    tileRatio = paintStrap(strapCanvas, images.strap, parseColor(s.strapColor, [
                        0.07,
                        0.07,
                        0.07
                    ]));
                    weave.repeat.set(2, 2 * tileRatio);
                    strapTexture.dispose();
                    strapTexture.needsUpdate = true;
                    start();
                }
            }["Lanyard.useEffect.repaintStrap"];
            const frameView = {
                "Lanyard.useEffect.frameView": ()=>{
                    const s = settingsRef.current;
                    const aspect = view.width / view.height;
                    let viewHeight = layout.height / clamp(s.size, 0.15, 0.9);
                    const minimumWidth = layout.width / 0.72;
                    if (viewHeight * aspect < minimumWidth) viewHeight = minimumWidth / aspect;
                    const viewWidth = viewHeight * aspect;
                    camera.aspect = aspect;
                    camera.position.set(0, 0, viewHeight / 2 / Math.tan(FOV * Math.PI / 360));
                    camera.lookAt(0, 0, 0);
                    camera.updateProjectionMatrix();
                    camera.updateMatrixWorld();
                    foilUniforms.foilKey.value.set(-2.5, 4, 6).normalize().transformDirection(camera.matrixWorldInverse);
                    foilUniforms.foilFill.value.set(3, -1, 4).normalize().transformDirection(camera.matrixWorldInverse);
                    foilUniforms.foilTop.value.set(0.5, 4.5, 8).normalize().transformDirection(camera.matrixWorldInverse);
                    const anchorX = ((ANCHORS[s.anchor] ?? 0.5) - 0.5) * viewWidth;
                    const anchorY = viewHeight / 2 + 0.2;
                    const cardTop = viewHeight / 2 - viewHeight * mix(0.12, 0.42, clamp(s.strapLength, 0, 1));
                    const hangTop = cardTop + (layout.hangY - layout.height / 2);
                    sim.anchor.set(anchorX, anchorY, 0);
                    configureSimulation(sim, layout, anchorY - hangTop);
                    sim.nodes[0].copy(sim.anchor);
                    sim.previous[0].copy(sim.anchor);
                }
            }["Lanyard.useEffect.frameView"];
            const apply = {
                "Lanyard.useEffect.apply": ()=>{
                    const s = settingsRef.current;
                    const layoutKey = `${s.orientation}|${s.cornerRadius}`;
                    if (layoutKey !== applied.layoutKey) {
                        layout = cardLayout(s.orientation, s.cornerRadius);
                        const geometry = buildCardGeometry(layout);
                        bodyMesh.geometry.dispose();
                        frontMesh.geometry.dispose();
                        backMesh.geometry.dispose();
                        bodyMesh.geometry = geometry.body;
                        frontMesh.geometry = geometry.face;
                        backMesh.geometry = geometry.face.clone();
                        frontMesh.position.z = THICKNESS / 2 + BEVEL + 0.0006;
                        backMesh.rotation.y = Math.PI;
                        backMesh.position.z = -(THICKNESS / 2 + BEVEL + 0.0006);
                        ring.position.set(0, layout.ringY, 0);
                        applied.framingKey = '';
                    }
                    const framingKey = `${layoutKey}|${s.size}|${s.anchor}|${s.strapLength}|${view.width}|${view.height}`;
                    if (framingKey !== applied.framingKey) {
                        frameView();
                        if (!placed) {
                            placeHanging(sim, layout, s.intro && !reducedMotion);
                            placed = true;
                        } else if (layoutKey !== applied.layoutKey) {
                            placeHanging(sim, layout, false);
                        }
                    }
                    const imageKey = `${s.frontImage}|${s.backImage}|${s.strapImage}`;
                    if (imageKey !== applied.imageKey) {
                        const token = ++imageToken;
                        Promise.all([
                            loadImage(imageCache, s.frontImage),
                            loadImage(imageCache, s.backImage),
                            loadImage(imageCache, s.strapImage)
                        ]).then({
                            "Lanyard.useEffect.apply": ([front, back, strap])=>{
                                if (!alive || token !== imageToken) return;
                                images.front = front;
                                images.back = back;
                                images.strap = strap;
                                paintFaces();
                                repaintStrap();
                            }
                        }["Lanyard.useEffect.apply"]);
                    }
                    const faceKey = `${layoutKey}|${s.cardColor}|${s.imageFit}`;
                    if (faceKey !== applied.faceKey) paintFaces();
                    if (s.strapColor !== applied.strapColor) repaintStrap();
                    const finish = FINISHES[s.finish] || FINISHES.glossy;
                    const card = parseColor(s.cardColor, [
                        1,
                        1,
                        1
                    ]);
                    [
                        frontMaterial,
                        backMaterial
                    ].forEach({
                        "Lanyard.useEffect.apply": (material)=>{
                            material.roughness = finish.roughness;
                            material.metalness = finish.metalness;
                            material.clearcoat = finish.clearcoat;
                            material.clearcoatRoughness = finish.clearcoatRoughness;
                            material.anisotropy = finish.anisotropy;
                        }
                    }["Lanyard.useEffect.apply"]);
                    foilUniforms.foilStrength.value = finish.foil;
                    foilUniforms.foilAspect.value = layout.height / layout.width;
                    edgeMaterial.color.setRGB(card[0] * 0.92, card[1] * 0.92, card[2] * 0.92, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"]);
                    edgeMaterial.roughness = Math.min(finish.roughness, 0.35);
                    edgeMaterial.metalness = finish.metalness;
                    edgeMaterial.clearcoat = 1;
                    edgeMaterial.clearcoatRoughness = 0.08;
                    const metalLook = METALS[s.metal] || METALS.silver;
                    metalMaterial.color.set(metalLook.color);
                    metalMaterial.roughness = metalLook.roughness;
                    strapScale = STRAP_WIDTH * clamp(s.strapWidth, 0.4, 2);
                    if (strapScale !== applied.strapScale) {
                        clampMesh.geometry.dispose();
                        clampMesh.geometry = buildClampGeometry(strapScale);
                    }
                    canvas.style.touchAction = s.interactive ? 'pan-y' : 'auto';
                    applied = {
                        layoutKey,
                        framingKey,
                        imageKey,
                        faceKey,
                        strapColor: s.strapColor,
                        strapScale
                    };
                    start();
                }
            }["Lanyard.useEffect.apply"];
            const points = Array.from({
                length: SAMPLES
            }, {
                "Lanyard.useEffect.points": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
            }["Lanyard.useEffect.points"]);
            const sides = Array.from({
                length: SAMPLES
            }, {
                "Lanyard.useEffect.sides": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
            }["Lanyard.useEffect.sides"]);
            const bends = BAND_BEND.map({
                "Lanyard.useEffect.bends": (angle)=>[
                        Math.cos(angle),
                        Math.sin(angle)
                    ]
            }["Lanyard.useEffect.bends"]);
            const work = {
                tangent: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                toCamera: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                basis: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Matrix4"](),
                up: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                across: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                facing: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                end: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
            };
            const updateBand = {
                "Lanyard.useEffect.updateBand": ()=>{
                    const hang = sim.nodes[JOINTS];
                    const reach = EYELET_RADIUS + CLAMP_BODY + 0.05;
                    let guide = JOINTS - 1;
                    while(guide > 0 && sim.nodes[guide].distanceTo(hang) < reach * 1.1)guide--;
                    const axis = work.up.subVectors(sim.nodes[guide], hang);
                    if (axis.lengthSq() < 1e-8) axis.set(0, 1, 0).applyQuaternion(sim.body.quaternion);
                    axis.normalize();
                    mouth.copy(hang).addScaledVector(axis, reach);
                    tuck.copy(hang).addScaledVector(axis, EYELET_RADIUS + CLAMP_BODY * 0.35);
                    controls.length = 0;
                    for(let i = 0; i <= guide; i++)controls.push(sim.nodes[i]);
                    controls.push(mouth, tuck);
                    curve.updateArcLengths();
                    for(let i = 0; i < SAMPLES; i++)curve.getPointAt(i / (SAMPLES - 1), points[i]);
                    const length = curve.getLength();
                    const held = 1 - mouth.distanceTo(tuck) / Math.max(length, 0.001);
                    const position = bandGeometry.getAttribute('position');
                    const normal = bandGeometry.getAttribute('normal');
                    const uv = bandGeometry.getAttribute('uv');
                    const columns = BAND_COLUMNS.length;
                    const restLength = sim.rest * JOINTS;
                    const repeats = restLength / (strapScale * tileRatio);
                    const width = strapScale / Math.pow(Math.max(1, length / Math.max(restLength, 0.001)), 0.35);
                    const { tangent, toCamera, across, facing } = work;
                    for(let i = 0; i < SAMPLES; i++){
                        tangent.subVectors(points[Math.min(SAMPLES - 1, i + 1)], points[Math.max(0, i - 1)]);
                        if (tangent.lengthSq() < 1e-12) tangent.set(0, -1, 0);
                        tangent.normalize();
                        toCamera.subVectors(camera.position, points[i]).normalize();
                        const side = sides[i].crossVectors(toCamera, tangent);
                        if (side.lengthSq() < 1e-10) side.copy(i > 0 ? sides[i - 1] : scratch.a.set(1, 0, 0));
                        side.normalize();
                        if (i > 0 && side.dot(sides[i - 1]) < 0) side.negate();
                        const angle = -sim.twist * Math.pow(Math.min(1, i / (SAMPLES - 1) / held), 1.3);
                        facing.crossVectors(tangent, side);
                        across.copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(facing, Math.sin(angle));
                        facing.crossVectors(tangent, across);
                        const p = points[i];
                        const v = (1 - i / (SAMPLES - 1)) * repeats;
                        for(let c = 0; c < columns; c++){
                            const k = i * columns + c;
                            const offset = (BAND_COLUMNS[c] - 0.5) * width;
                            const [bendCos, bendSin] = bends[c];
                            position.setXYZ(k, p.x + across.x * offset, p.y + across.y * offset, p.z + across.z * offset);
                            normal.setXYZ(k, facing.x * bendCos + across.x * bendSin, facing.y * bendCos + across.y * bendSin, facing.z * bendCos + across.z * bendSin);
                            uv.setXY(k, BAND_COLUMNS[c], v);
                        }
                    }
                    work.end.copy(across);
                    position.needsUpdate = true;
                    normal.needsUpdate = true;
                    uv.needsUpdate = true;
                    across.copy(work.end).addScaledVector(axis, -work.end.dot(axis)).normalize();
                    facing.crossVectors(across, axis).normalize();
                    work.basis.makeBasis(across, axis, facing);
                    clampGroup.quaternion.setFromRotationMatrix(work.basis);
                    clampGroup.position.copy(hang);
                }
            }["Lanyard.useEffect.updateBand"];
            const render = {
                "Lanyard.useEffect.render": ()=>{
                    cardGroup.position.copy(sim.body.position);
                    cardGroup.quaternion.copy(sim.body.quaternion);
                    updateBand();
                    renderer.render(scene, camera);
                }
            }["Lanyard.useEffect.render"];
            const physics = {
                "Lanyard.useEffect.physics": ()=>{
                    const s = settingsRef.current;
                    const gravity = 40 * clamp(s.gravity, 0, 3);
                    const weight = Math.max(gravity, 20);
                    const springy = clamp(s.elasticity, 0, 1);
                    const settle = clamp(s.damping, 0, 1);
                    return {
                        gravity,
                        hold: weight * mix(2.2, 5.5, springy),
                        stiffness: weight * 10 * JOINTS,
                        spring: weight * mix(0.1, 0.4, springy) * JOINTS,
                        bandDamping: weight * mix(0.3, 0.08, springy) * JOINTS,
                        linearDrag: 0.25 * Math.pow(16, settle),
                        angularDrag: 0.5 * Math.pow(12, settle),
                        air: 0.15,
                        broadside: 0.5,
                        spinAir: 0.03,
                        nodeDrag: 2,
                        nodeAir: 0.2,
                        twist: 30,
                        twistDamping: 3,
                        grip: 40,
                        gripDamping: 6,
                        breeze: reducedMotion ? 0 : clamp(s.breeze, 0, 1)
                    };
                }
            }["Lanyard.useEffect.physics"];
            const tick = {
                "Lanyard.useEffect.tick": (now)=>{
                    raf = 0;
                    if (!alive) return;
                    const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000));
                    last = now;
                    time += dt;
                    const current = physics();
                    stepSimulation(sim, dt, current, time);
                    const body = sim.body;
                    if (!Number.isFinite(body.position.x + body.position.y + body.position.z + body.quaternion.w)) {
                        sim.grab = null;
                        placeHanging(sim, layout, false);
                    }
                    render();
                    const resting = sim.calm > 1.8 && !sim.grab && !hovering;
                    if (visible && !resting) raf = requestAnimationFrame(tick);
                }
            }["Lanyard.useEffect.tick"];
            const start = {
                "Lanyard.useEffect.start": ()=>{
                    if (raf || !visible || !alive) return;
                    sim.calm = 0;
                    last = performance.now();
                    raf = requestAnimationFrame(tick);
                }
            }["Lanyard.useEffect.start"];
            const raycaster = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Raycaster"]();
            const pointer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"]();
            const toPointer = {
                "Lanyard.useEffect.toPointer": (event)=>{
                    const rect = canvas.getBoundingClientRect();
                    pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
                    raycaster.setFromCamera(pointer, camera);
                }
            }["Lanyard.useEffect.toPointer"];
            const pickCard = {
                "Lanyard.useEffect.pickCard": ()=>{
                    cardGroup.updateMatrixWorld();
                    const hits = raycaster.intersectObjects([
                        bodyMesh,
                        frontMesh,
                        backMesh
                    ], false);
                    return hits[0] || null;
                }
            }["Lanyard.useEffect.pickCard"];
            const setCursor = {
                "Lanyard.useEffect.setCursor": (value)=>{
                    if (canvas.style.cursor !== value) canvas.style.cursor = value;
                }
            }["Lanyard.useEffect.setCursor"];
            const flip = {
                "Lanyard.useEffect.flip": (point)=>{
                    const body = sim.body;
                    const up = scratch.a.set(0, 1, 0).applyQuaternion(body.quaternion);
                    let direction = sim.turn > 0 ? -1 : 1;
                    if (sim.turn === 0) {
                        const away = scratch.c.subVectors(point, camera.position).normalize();
                        direction = scratch.b.subVectors(point, body.position).cross(away).dot(up) < 0 ? -1 : 1;
                    }
                    sim.turn = sim.turn === 0 ? Math.PI * direction : 0;
                    body.angular.addScaledVector(up, FLIP_SPIN * direction);
                }
            }["Lanyard.useEffect.flip"];
            const onPointerDown = {
                "Lanyard.useEffect.onPointerDown": (event)=>{
                    if (!settingsRef.current.interactive || event.button > 0) return;
                    toPointer(event);
                    const hit = pickCard();
                    if (!hit) return;
                    sim.grab = {
                        local: hit.point.clone().sub(sim.body.position).applyQuaternion(sim.body.quaternion.clone().invert()),
                        rotation: sim.body.quaternion.clone(),
                        reach: hit.distance,
                        from: hit.point.clone(),
                        target: hit.point.clone()
                    };
                    press = {
                        x: event.clientX,
                        y: event.clientY,
                        time: performance.now(),
                        point: hit.point.clone()
                    };
                    canvas.setPointerCapture?.(event.pointerId);
                    setCursor('grabbing');
                    event.preventDefault();
                    start();
                }
            }["Lanyard.useEffect.onPointerDown"];
            const onPointerMove = {
                "Lanyard.useEffect.onPointerMove": (event)=>{
                    if (!settingsRef.current.interactive) return;
                    toPointer(event);
                    if (sim.grab) {
                        if (press && Math.hypot(event.clientX - press.x, event.clientY - press.y) > 6) press = null;
                        raycaster.ray.at(sim.grab.reach, sim.grab.target);
                        start();
                        return;
                    }
                    if (event.pointerType === 'touch') return;
                    const wasHovering = hovering;
                    hovering = !!pickCard();
                    if (hovering && !wasHovering) start();
                    setCursor(hovering ? 'grab' : '');
                }
            }["Lanyard.useEffect.onPointerMove"];
            const onPointerUp = {
                "Lanyard.useEffect.onPointerUp": (event)=>{
                    if (!sim.grab) return;
                    sim.grab = null;
                    if (press && event.type === 'pointerup' && performance.now() - press.time < 450) flip(press.point);
                    press = null;
                    canvas.releasePointerCapture?.(event.pointerId);
                    setCursor(hovering && event.pointerType !== 'touch' ? 'grab' : '');
                    start();
                }
            }["Lanyard.useEffect.onPointerUp"];
            const onTouchStart = {
                "Lanyard.useEffect.onTouchStart": (event)=>{
                    if (!settingsRef.current.interactive || event.touches.length !== 1) return;
                    toPointer(event.touches[0]);
                    if (pickCard()) event.preventDefault();
                }
            }["Lanyard.useEffect.onTouchStart"];
            canvas.addEventListener('pointerenter', start);
            canvas.addEventListener('pointerdown', onPointerDown);
            canvas.addEventListener('pointermove', onPointerMove);
            canvas.addEventListener('pointerup', onPointerUp);
            canvas.addEventListener('pointercancel', onPointerUp);
            canvas.addEventListener('lostpointercapture', onPointerUp);
            canvas.addEventListener('touchstart', onTouchStart, {
                passive: false
            });
            const resize = {
                "Lanyard.useEffect.resize": ()=>{
                    view.width = Math.max(1, container.clientWidth);
                    view.height = Math.max(1, container.clientHeight);
                    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
                    renderer.setSize(view.width, view.height, false);
                    apply();
                    render();
                }
            }["Lanyard.useEffect.resize"];
            const resizeObserver = new ResizeObserver(resize);
            resizeObserver.observe(container);
            const intersectionObserver = new IntersectionObserver({
                "Lanyard.useEffect": ([entry])=>{
                    visible = entry.isIntersecting;
                    if (visible) start();
                }
            }["Lanyard.useEffect"]);
            intersectionObserver.observe(container);
            const onVisibility = {
                "Lanyard.useEffect.onVisibility": ()=>{
                    if (!document.hidden) start();
                }
            }["Lanyard.useEffect.onVisibility"];
            document.addEventListener('visibilitychange', onVisibility);
            applyRef.current = apply;
            resize();
            return ({
                "Lanyard.useEffect": ()=>{
                    alive = false;
                    cancelAnimationFrame(raf);
                    applyRef.current = null;
                    resizeObserver.disconnect();
                    intersectionObserver.disconnect();
                    document.removeEventListener('visibilitychange', onVisibility);
                    canvas.removeEventListener('pointerdown', onPointerDown);
                    canvas.removeEventListener('pointermove', onPointerMove);
                    canvas.removeEventListener('pointerup', onPointerUp);
                    canvas.removeEventListener('pointercancel', onPointerUp);
                    canvas.removeEventListener('lostpointercapture', onPointerUp);
                    canvas.removeEventListener('touchstart', onTouchStart);
                    [
                        bodyMesh,
                        frontMesh,
                        backMesh,
                        ring,
                        clampMesh,
                        eyelet,
                        band
                    ].forEach({
                        "Lanyard.useEffect": (mesh)=>mesh.geometry?.dispose()
                    }["Lanyard.useEffect"]);
                    [
                        frontMaterial,
                        backMaterial,
                        edgeMaterial,
                        metalMaterial,
                        bandMaterial
                    ].forEach({
                        "Lanyard.useEffect": (material)=>material.dispose()
                    }["Lanyard.useEffect"]);
                    [
                        frontTexture,
                        backTexture,
                        strapTexture,
                        grain,
                        weave
                    ].forEach({
                        "Lanyard.useEffect": (texture)=>texture.dispose()
                    }["Lanyard.useEffect"]);
                    environment.dispose();
                    renderer.dispose();
                    if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
                }
            })["Lanyard.useEffect"];
        }
    }["Lanyard.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: `relative w-full h-full overflow-hidden ${className}`.trim(),
        style: style
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Lanyard.tsx",
        lineNumber: 1463,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Lanyard, "+zY8Rpn9EjgBObtijf8fful/gWs=");
_c = Lanyard;
const __TURBOPACK__default__export__ = Lanyard;
var _c;
__turbopack_context__.k.register(_c, "Lanyard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/MemberCubeModal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MemberCubeModal",
    ()=>MemberCubeModal,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/teamData.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/PixelArt.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/external-link.mjs [app-client] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$git$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderGit2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/folder-git-2.mjs [app-client] (ecmascript) <export default as FolderGit2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.mjs [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/share-2.mjs [app-client] (ecmascript) <export default as Share2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$compass$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Compass$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/compass.mjs [app-client] (ecmascript) <export default as Compass>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function MemberCubeModal({ member, onClose }) {
    _s();
    const [currentFace, setCurrentFace] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [imgError, setImgError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mouseTilt, setMouseTilt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    const [isDragging, setIsDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [dragAngle, setDragAngle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        x: -5,
        y: 0
    });
    const [isHoveringOptions, setIsHoveringOptions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isManualMode, setIsManualMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const viewportRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const dragStartRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        y: 0,
        startAngleY: 0,
        startAngleX: -5
    });
    const isFaculty = member ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isFacultyMember"])(member) : false;
    const maxFaces = isFaculty ? 2 : 3;
    // Reset face and states when member changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MemberCubeModal.useEffect": ()=>{
            setCurrentFace(0);
            setImgError(false);
            setMouseTilt({
                x: 0,
                y: 0
            });
            setDragAngle({
                x: -5,
                y: 0
            });
            setIsHoveringOptions(false);
            setIsManualMode(false);
        }
    }["MemberCubeModal.useEffect"], [
        member
    ]);
    // Lock body scroll while modal is open
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MemberCubeModal.useEffect": ()=>{
            if (member) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
            return ({
                "MemberCubeModal.useEffect": ()=>{
                    document.body.style.overflow = '';
                }
            })["MemberCubeModal.useEffect"];
        }
    }["MemberCubeModal.useEffect"], [
        member
    ]);
    // Manual face selection: locks the cube to chosen face so mouse movement doesn't override it
    const handleSelectFaceManual = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "MemberCubeModal.useCallback[handleSelectFaceManual]": (face)=>{
            setCurrentFace(face);
            setMouseTilt({
                x: 0,
                y: 0
            });
            setIsManualMode(true); // Permanently lock face while browsing with options
        }
    }["MemberCubeModal.useCallback[handleSelectFaceManual]"], []);
    // Close on Escape key and rotate with arrow keys
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MemberCubeModal.useEffect": ()=>{
            if (!member) return;
            const handleKeyDown = {
                "MemberCubeModal.useEffect.handleKeyDown": (e)=>{
                    if (e.key === 'Escape') onClose();
                    if (e.key === 'ArrowRight') {
                        const next = (currentFace + 1) % maxFaces;
                        handleSelectFaceManual(next);
                    }
                    if (e.key === 'ArrowLeft') {
                        const prev = (currentFace - 1 + maxFaces) % maxFaces;
                        handleSelectFaceManual(prev);
                    }
                }
            }["MemberCubeModal.useEffect.handleKeyDown"];
            window.addEventListener('keydown', handleKeyDown);
            return ({
                "MemberCubeModal.useEffect": ()=>window.removeEventListener('keydown', handleKeyDown)
            })["MemberCubeModal.useEffect"];
        }
    }["MemberCubeModal.useEffect"], [
        member,
        onClose,
        maxFaces,
        currentFace,
        handleSelectFaceManual
    ]);
    // Track mouse movement to move the cube and change face in respective direction
    // ONLY active directly over the 3D viewport, completely disabled when using options/buttons
    const handleMouseMove = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "MemberCubeModal.useCallback[handleMouseMove]": (e)=>{
            if (isDragging || isHoveringOptions) return;
            // If hovering over any buttons, links, or controls inside the face: FREEZE movement!
            const target = e.target;
            if (target.closest('button, a, input, [data-options-panel="true"]')) {
                // Just return to FREEZE the cube in its current tilted position
                // Do NOT reset to {0,0}, otherwise the link moves out from under the cursor!
                return;
            }
            const rect = viewportRef.current?.getBoundingClientRect();
            if (!rect) return;
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            // Normalized coordinates: -1 (far left/top) to +1 (far right/bottom)
            const relX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (rect.width * 0.75)));
            const relY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (rect.height * 0.75)));
            // Dynamic 3D tilt: cube tilts towards mouse position
            const tiltY = relX * 20;
            const tiltX = -relY * 16;
            setMouseTilt({
                x: tiltX,
                y: tiltY
            });
            // Change face when mouse moves in respective direction ONLY if user hasn't locked via options
            if (!isManualMode) {
                if (relX > 0.35) {
                    setCurrentFace(1);
                } else if (relX < -0.35 && !isFaculty) {
                    setCurrentFace(2);
                } else if (Math.abs(relX) < 0.22) {
                    setCurrentFace(0);
                }
            }
        }
    }["MemberCubeModal.useCallback[handleMouseMove]"], [
        isDragging,
        isHoveringOptions,
        isFaculty,
        isManualMode
    ]);
    const handleMouseLeave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "MemberCubeModal.useCallback[handleMouseLeave]": ()=>{
            if (!isDragging) {
                setMouseTilt({
                    x: 0,
                    y: 0
                });
            }
        }
    }["MemberCubeModal.useCallback[handleMouseLeave]"], [
        isDragging
    ]);
    // Drag-to-rotate support on the viewport only
    const handlePointerDown = (e)=>{
        // Only drag when clicking viewport/cube area, not interactive links/buttons
        if (e.target.closest('button, a, input, [data-options-panel="true"]')) return;
        setIsDragging(true);
        setIsManualMode(false); // Dragging resets manual lock so user can freely interact
        const baseAngleY = currentFace === 0 ? 0 : currentFace === 1 ? -90 : 90;
        dragStartRef.current = {
            x: e.clientX,
            y: e.clientY,
            startAngleY: baseAngleY,
            startAngleX: -5
        };
    };
    const handlePointerMove = (e)=>{
        if (!isDragging) return;
        const dx = e.clientX - dragStartRef.current.x;
        const dy = e.clientY - dragStartRef.current.y;
        const newAngleY = dragStartRef.current.startAngleY + dx * 0.5;
        const newAngleX = Math.max(-30, Math.min(30, dragStartRef.current.startAngleX - dy * 0.4));
        setDragAngle({
            x: newAngleX,
            y: newAngleY
        });
    };
    const handlePointerUp = ()=>{
        if (!isDragging) return;
        setIsDragging(false);
        // Snap to nearest face based on current drag angle
        const normAngle = ((dragAngle.y % 360 + 360) % 360 + 360) % 360;
        if (normAngle >= 45 && normAngle < 135 && !isFaculty) {
            setCurrentFace(2); // Left (Projects)
        } else if (normAngle >= 225 && normAngle < 315) {
            setCurrentFace(1); // Right (Socials)
        } else {
            setCurrentFace(0); // Front (Profile)
        }
        setDragAngle({
            x: -5,
            y: 0
        });
    };
    if (!member || typeof document === 'undefined') return null;
    const projects = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getMemberProjects"])(member);
    // Calculate composite 3D rotation:
    const baseAngleY = currentFace === 0 ? 0 : currentFace === 1 ? -90 : 90;
    const effectiveTiltX = isHoveringOptions ? 0 : mouseTilt.x;
    const effectiveTiltY = isHoveringOptions ? 0 : mouseTilt.y;
    const finalRotY = isDragging ? dragAngle.y : baseAngleY + effectiveTiltY;
    const finalRotX = isDragging ? dragAngle.x : -5 + effectiveTiltX;
    const cubeRotation = `rotateX(${finalRotX}deg) rotateY(${finalRotY}deg)`;
    const modalContent = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": `${member.name} Showcase Cube`,
        className: "fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8 bg-ink/80 backdrop-blur-md overflow-y-auto animate-fade-in select-none",
        onClick: (e)=>{
            if (e.target === e.currentTarget) onClose();
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative flex flex-col items-center my-auto w-full max-w-md py-6 sm:py-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full flex items-center justify-between mb-4 px-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "pixel text-[11px] text-lime bg-ink px-3 py-1 rounded-full border-2 border-lime shadow-hard flex items-center gap-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$compass$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Compass$3e$__["Compass"], {
                                            size: 13,
                                            className: "animate-spin-slow text-lime"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                            lineNumber: 199,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "3D CUBE INSPECTOR"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                            lineNumber: 200,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                    lineNumber: 198,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "pixel text-[9px] text-cream hidden sm:inline",
                                    children: member.id
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                    lineNumber: 202,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                            lineNumber: 197,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: onClose,
                            className: "flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-pink text-ink shadow-hard transition-transform active:scale-95 hover:-translate-y-0.5",
                            "aria-label": "Close cube inspector",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                size: 18,
                                strokeWidth: 2.5
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                lineNumber: 213,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                            lineNumber: 207,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                    lineNumber: 196,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-3 px-3 py-1 rounded-full border border-lime/40 bg-ink/90 text-lime font-mono text-[9px] font-bold flex items-center gap-1.5 shadow-sm",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "h-1.5 w-1.5 rounded-full bg-lime animate-pulse"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                            lineNumber: 219,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "MOVE MOUSE OVER CUBE TO ROTATE • OPTIONS REMAIN STABLE"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                            lineNumber: 220,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                    lineNumber: 218,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: viewportRef,
                    onPointerDown: handlePointerDown,
                    onPointerMove: handlePointerMove,
                    onPointerUp: handlePointerUp,
                    onPointerCancel: handlePointerUp,
                    onMouseMove: handleMouseMove,
                    onMouseLeave: handleMouseLeave,
                    className: "perspective-1200 w-full flex items-center justify-center min-h-[450px] py-4 cursor-grab active:cursor-grabbing",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])('preserve-3d relative', isDragging ? 'transition-none' : 'transition-transform duration-300 ease-out'),
                        style: {
                            width: '300px',
                            height: '410px',
                            transform: cubeRotation
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])('absolute inset-0 rounded-[30px] border-[3px] border-ink bg-cream p-5 shadow-hard backface-hidden flex flex-col justify-between overflow-hidden transition-all', currentFace === 0 ? 'ring-3 ring-lime shadow-[0_0_20px_rgba(207,255,94,0.4)]' : ''),
                                style: {
                                    transform: 'translateZ(150px)'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "pixel text-[8.5px] text-inkSoft/80 bg-creamDeep border border-ink px-2 py-0.5 rounded-full",
                                                        children: member.id
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 257,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "rounded-full border border-ink bg-lime px-2 py-0.5 text-[9px] font-extrabold uppercase text-ink",
                                                        children: [
                                                            "FACE 1/",
                                                            maxFaces,
                                                            " • PROFILE"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 260,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 256,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3 relative aspect-[4/5] h-44 w-36 mx-auto overflow-hidden rounded-[20px] border-2 border-ink bg-sky/30 shadow-hard-soft",
                                                children: [
                                                    !imgError && member.avatar ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: member.avatar,
                                                        alt: member.name,
                                                        onError: ()=>setImgError(true),
                                                        className: "h-full w-full object-cover pointer-events-none",
                                                        style: {
                                                            objectPosition: 'center 20%'
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 268,
                                                        columnNumber: 21
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "blob-indigo flex h-full w-full items-center justify-center p-4",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PixelHeart"], {
                                                            cell: "8px",
                                                            on: "#FFB5F8",
                                                            off: "#1714B0"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                            lineNumber: 277,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 276,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "absolute bottom-2 right-2 rounded-full border border-ink bg-cream px-2 py-0.5 text-[8.5px] font-black uppercase text-ink shadow-[2px_2px_0_#000] max-w-[120px] truncate",
                                                        children: member.division
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 280,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 266,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3 text-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "font-display text-lg sm:text-xl font-black uppercase leading-tight tracking-tight text-ink",
                                                        children: member.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 287,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mt-1.5 flex justify-center items-center gap-2",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "rounded-full border border-ink bg-pink/40 px-2.5 py-0.5 text-xs font-bold text-ink",
                                                            children: member.role
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                            lineNumber: 291,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 290,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1 text-xs font-medium text-inkSoft",
                                                        children: member.program
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 295,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 286,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 255,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-t border-ink/20 pt-2.5 flex items-center justify-between text-xs text-peri font-bold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: isFaculty ? 'Move right for Advisory →' : 'Move mouse to rotate faces'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 303,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PixelSpark"], {
                                                cell: "3px",
                                                color: "#6663FD"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 304,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 302,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                lineNumber: 246,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])('absolute inset-0 rounded-[30px] border-[3px] border-ink bg-cream p-5 shadow-hard backface-hidden flex flex-col justify-between overflow-hidden transition-all', currentFace === 1 ? 'ring-3 ring-pink shadow-[0_0_20px_rgba(254,152,244,0.4)]' : ''),
                                style: {
                                    transform: 'rotateY(90deg) translateZ(150px)'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "pixel text-[8.5px] text-inkSoft/80 bg-creamDeep border border-ink px-2 py-0.5 rounded-full",
                                                        children: isFaculty ? 'FACULTY' : 'SDC CIT'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 320,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "rounded-full border border-ink bg-pink px-2 py-0.5 text-[9px] font-extrabold uppercase text-ink",
                                                        children: [
                                                            "FACE 2/",
                                                            maxFaces,
                                                            " • ",
                                                            isFaculty ? 'ADVISORY' : 'SOCIALS'
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 323,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 319,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "pixel text-[9px] text-peri",
                                                        children: isFaculty ? 'STAFF ADVISOR' : 'GET IN TOUCH'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 329,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "mt-1 font-display text-lg font-black uppercase tracking-tight text-ink",
                                                        children: member.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 332,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-0.5 text-xs font-bold text-inkSoft",
                                                        children: [
                                                            isFaculty ? 'Affiliation' : 'Division',
                                                            ": ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-peri uppercase",
                                                                children: member.division
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                lineNumber: 336,
                                                                columnNumber: 63
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 335,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 328,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-4 space-y-2.5",
                                                children: member.socials.map((s)=>{
                                                    const isLinkedIn = s.label.toLowerCase().includes('linkedin');
                                                    const isInsta = s.label.toLowerCase().includes('instagram');
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: s.href,
                                                        target: "_blank",
                                                        rel: "noopener noreferrer",
                                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])('flex items-center justify-between rounded-[18px] border-2 border-ink p-3 card-hover shadow-hard-soft transition-transform', isLinkedIn ? 'bg-[#DFF1FF]' : isInsta ? 'bg-[#FFE6FB]' : 'bg-lime/30'),
                                                        onPointerDown: (e)=>e.stopPropagation(),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-2.5",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex h-8 w-8 items-center justify-center rounded-full border border-ink bg-cream",
                                                                        children: isLinkedIn ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                            className: "h-3.5 w-3.5 text-ink",
                                                                            fill: "currentColor",
                                                                            viewBox: "0 0 24 24",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                                d: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                                lineNumber: 361,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                            lineNumber: 360,
                                                                            columnNumber: 31
                                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__["Share2"], {
                                                                            size: 14
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                            lineNumber: 364,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                        lineNumber: 358,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-xs font-black uppercase text-ink",
                                                                                children: s.label
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                                lineNumber: 368,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-[10px] text-inkSoft truncate max-w-[170px]",
                                                                                children: s.href.replace(/^https?:\/\/(www\.)?/, '')
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                                lineNumber: 369,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                        lineNumber: 367,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                lineNumber: 357,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                                                size: 13,
                                                                className: "text-ink shrink-0"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                lineNumber: 374,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, s.label, true, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 346,
                                                        columnNumber: 23
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 341,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 318,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-t border-ink/20 pt-2.5 flex items-center justify-between text-xs text-peri font-bold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: isFaculty ? '← Move center for Profile' : '← Move left for Projects'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 383,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PixelSpark"], {
                                                cell: "3px",
                                                color: "#FF98F4"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 384,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 382,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                lineNumber: 309,
                                columnNumber: 13
                            }, this),
                            !isFaculty && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])('absolute inset-0 rounded-[30px] border-[3px] border-ink bg-cream p-5 shadow-hard backface-hidden flex flex-col justify-between overflow-hidden transition-all', currentFace === 2 ? 'ring-3 ring-peri shadow-[0_0_20px_rgba(111,33,173,0.4)]' : ''),
                                style: {
                                    transform: 'rotateY(-90deg) translateZ(150px)'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "pixel text-[8.5px] text-inkSoft/80 bg-creamDeep border border-ink px-2 py-0.5 rounded-full",
                                                        children: "BUILDS"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 401,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "rounded-full border border-ink bg-peri text-cream px-2 py-0.5 text-[9px] font-extrabold uppercase",
                                                        children: "FACE 3/3 • PROJECTS"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 404,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 400,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "pixel text-[9px] text-lime bg-ink px-2 py-0.5 rounded",
                                                        children: "CONTRIBUTIONS"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 410,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "mt-1 font-display text-lg font-black uppercase tracking-tight text-ink",
                                                        children: "Projects & Sprints"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 413,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 409,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3 space-y-2.5",
                                                children: projects.map((p, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "rounded-[16px] border-2 border-ink bg-creamDeep p-3 shadow-hard-soft",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center justify-between gap-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                        className: "font-display text-xs font-black uppercase text-ink",
                                                                        children: p.title
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                        lineNumber: 426,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "pixel text-[7.5px] rounded-full border border-ink bg-lime px-2 py-0.5 text-ink shrink-0",
                                                                        children: p.tag
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                        lineNumber: 429,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                lineNumber: 425,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-1 text-[11px] text-inkSoft leading-relaxed",
                                                                children: p.description
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                lineNumber: 433,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, idx, true, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 421,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 419,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 399,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-t border-ink/20 pt-2.5 flex items-center justify-between text-xs text-peri font-bold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Move center for Profile →"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 443,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PixelSpark"], {
                                                cell: "3px",
                                                color: "#6663FD"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 444,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 442,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                lineNumber: 390,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                        lineNumber: 234,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                    lineNumber: 224,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-options-panel": "true",
                    onMouseEnter: ()=>{
                        setIsHoveringOptions(true);
                        setMouseTilt({
                            x: 0,
                            y: 0
                        });
                    },
                    onMouseMove: (e)=>{
                        e.stopPropagation();
                        if (!isHoveringOptions) setIsHoveringOptions(true);
                        if (mouseTilt.x !== 0 || mouseTilt.y !== 0) setMouseTilt({
                            x: 0,
                            y: 0
                        });
                    },
                    onMouseLeave: ()=>{
                        setIsHoveringOptions(false);
                    },
                    className: "mt-6 sm:mt-10 flex flex-col items-center gap-3 w-full pb-2 relative z-30",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>{
                                        const prev = (currentFace - 1 + maxFaces) % maxFaces;
                                        handleSelectFaceManual(prev);
                                    },
                                    className: "flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-cream text-ink shadow-hard transition-transform active:scale-90 hover:bg-lime",
                                    "aria-label": "Previous cube face",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                        size: 18,
                                        strokeWidth: 2.5
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 479,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                    lineNumber: 470,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-1 rounded-full border-2 border-ink bg-cream p-1 shadow-hard",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>handleSelectFaceManual(0),
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])('flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase transition-all', currentFace === 0 ? 'bg-lime text-ink shadow-[2px_2px_0_#000]' : 'text-ink hover:text-peri'),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                    size: 12
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                    lineNumber: 493,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Profile"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                    lineNumber: 494,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                            lineNumber: 483,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>handleSelectFaceManual(1),
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])('flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase transition-all', currentFace === 1 ? 'bg-pink text-ink shadow-[2px_2px_0_#000]' : 'text-ink hover:text-peri'),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__["Share2"], {
                                                    size: 12
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                    lineNumber: 507,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: isFaculty ? 'Advisory' : 'Socials'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                    lineNumber: 508,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                            lineNumber: 497,
                                            columnNumber: 15
                                        }, this),
                                        !isFaculty && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>handleSelectFaceManual(2),
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])('flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase transition-all', currentFace === 2 ? 'bg-peri text-cream shadow-[2px_2px_0_#000]' : 'text-ink hover:text-peri'),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$git$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderGit2$3e$__["FolderGit2"], {
                                                    size: 12
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                    lineNumber: 522,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Projects"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                    lineNumber: 523,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                            lineNumber: 512,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                    lineNumber: 482,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>{
                                        const next = (currentFace + 1) % maxFaces;
                                        handleSelectFaceManual(next);
                                    },
                                    className: "flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-cream text-ink shadow-hard transition-transform active:scale-90 hover:bg-lime",
                                    "aria-label": "Next cube face",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                        size: 18,
                                        strokeWidth: 2.5
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 537,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                    lineNumber: 528,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                            lineNumber: 469,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "pixel text-[8.5px] text-cream/90 text-center",
                            children: isFaculty ? 'CLICK BUTTONS OR MOVE OVER CUBE TO ROTATE' : 'CLICK TABS TO LOCK FACE • MOVE OVER CUBE TO TILT'
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                            lineNumber: 541,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                    lineNumber: 453,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
            lineNumber: 194,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
        lineNumber: 185,
        columnNumber: 5
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"])(modalContent, document.body);
}
_s(MemberCubeModal, "y9gyEQn4USptD2+PWmG0RarQBRQ=");
_c = MemberCubeModal;
const __TURBOPACK__default__export__ = MemberCubeModal;
var _c;
__turbopack_context__.k.register(_c, "MemberCubeModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/MemberLanyardCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MemberLanyardCard",
    ()=>MemberLanyardCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Lanyard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Lanyard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanyardScheduler$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LanyardScheduler.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const sdcLogoUrl = '/images/logo.png';
function hexToRgba(hex, alpha = 1) {
    if (!hex) return `rgba(0,0,0,${alpha})`;
    let h = hex.replace('#', '');
    if (h.length === 3) {
        h = h.split('').map((c)=>c + c).join('');
    }
    const int = parseInt(h.slice(0, 6), 16) || 0;
    const r = int >> 16 & 255;
    const g = int >> 8 & 255;
    const b = int & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
// ─── Division → accent colour ────────────────────────────────────────────────
const DIVISION_COLORS = {
    'Staff Advisors': {
        bg: '#6F21AD',
        text: '#FFFFFF',
        accent: '#BA10C0'
    },
    'Chief Architects': {
        bg: '#09090B',
        text: '#CFFF5E',
        accent: '#CFFF5E'
    },
    'Executive Directors': {
        bg: '#00D2FF',
        text: '#09090B',
        accent: '#09090B'
    },
    'Associate Directors': {
        bg: '#3633CE',
        text: '#FFFFFF',
        accent: '#AEADFF'
    },
    'Treasurers': {
        bg: '#CFFF5E',
        text: '#09090B',
        accent: '#09090B'
    },
    'External Affairs Lead': {
        bg: '#BA10C0',
        text: '#FFFFFF',
        accent: '#FFB5F8'
    },
    'Heads of Technical Management': {
        bg: '#09090B',
        text: '#00D2FF',
        accent: '#00D2FF'
    },
    'Technical Consultants': {
        bg: '#1E293B',
        text: '#00D2FF',
        accent: '#00D2FF'
    },
    'Head of Public Relations': {
        bg: '#FFB5F8',
        text: '#09090B',
        accent: '#BA10C0'
    },
    'The Public Relations Team': {
        bg: '#FFB5F8',
        text: '#09090B',
        accent: '#BA10C0'
    },
    'Head of Design': {
        bg: '#FE98F4',
        text: '#09090B',
        accent: '#6F21AD'
    },
    'Designers': {
        bg: '#FE98F4',
        text: '#09090B',
        accent: '#6F21AD'
    },
    'Head of Program Management': {
        bg: '#ABDAFC',
        text: '#09090B',
        accent: '#3633CE'
    },
    'The Program Managers': {
        bg: '#ABDAFC',
        text: '#09090B',
        accent: '#3633CE'
    }
};
const DEFAULT_COLORS = {
    bg: '#09090B',
    text: '#CFFF5E',
    accent: '#CFFF5E'
};
function getColors(div) {
    return DIVISION_COLORS[div] || DEFAULT_COLORS;
}
// ─── Strap colour per division ───────────────────────────────────────────────
const STRAP_COLORS = {
    'Staff Advisors': '#6F21AD',
    'Chief Architects': '#09090B',
    'Executive Directors': '#0891B2',
    'Associate Directors': '#3633CE',
    'Treasurers': '#65A30D',
    'External Affairs Lead': '#BA10C0',
    'Heads of Technical Management': '#09090B',
    'Technical Consultants': '#1E293B',
    'Head of Public Relations': '#DB2777',
    'The Public Relations Team': '#DB2777',
    'Head of Design': '#A21CAF',
    'Designers': '#A21CAF',
    'Head of Program Management': '#2563EB',
    'The Program Managers': '#2563EB'
};
// ─── Canvas ID card renderer ─────────────────────────────────────────────────
function drawMemberCard(canvas, member, avatarImg, logoImg, side) {
    const W = 400, H = 560;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';
    const colors = getColors(member.division);
    ctx.fillStyle = '#F5F0E8';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, W, 12);
    if (side === 'front') {
        const photoH = 420;
        if (avatarImg) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, W, photoH);
            ctx.clip();
            const scale = Math.max(W / avatarImg.width, photoH / avatarImg.height);
            const sw = avatarImg.width * scale, sh = avatarImg.height * scale;
            ctx.drawImage(avatarImg, (W - sw) / 2, (photoH - sh) / 2 - sh * 0.05, sw, sh);
            ctx.restore();
            const grad = ctx.createLinearGradient(0, photoH - 80, 0, photoH);
            grad.addColorStop(0, 'rgba(245,240,232,0)');
            grad.addColorStop(1, '#F5F0E8');
            ctx.fillStyle = grad;
            ctx.fillRect(0, photoH - 80, W, 80);
        } else {
            ctx.fillStyle = '#E2E8F0';
            ctx.fillRect(0, 0, W, photoH);
        }
        if (logoImg) ctx.drawImage(logoImg, 20, 24, 32, 32);
        ctx.fillStyle = 'rgba(245, 240, 232, 0.9)';
        roundRect(ctx, 60, 24, 250, 32, 16);
        ctx.fill();
        ctx.fillStyle = '#09090B';
        ctx.font = 'bold 10px monospace';
        ctx.textBaseline = 'top';
        ctx.fillText('STUDENT DEVELOPERS CELL', 72, 30);
        ctx.fillStyle = '#64748B';
        ctx.font = '9px monospace';
        ctx.fillText('CIT // 2025-2026', 72, 42);
        ctx.fillStyle = colors.bg;
        const badgeText = member.division.toUpperCase();
        ctx.font = 'bold 11px monospace';
        const badgeW = ctx.measureText(badgeText).width + 24;
        roundRect(ctx, 20, photoH - 30, badgeW, 24, 12);
        ctx.fill();
        ctx.fillStyle = colors.text;
        ctx.textBaseline = 'middle';
        ctx.fillText(badgeText, 32, photoH - 18);
        ctx.fillStyle = '#09090B';
        ctx.font = 'bold 26px sans-serif';
        ctx.textBaseline = 'top';
        ctx.fillText(member.name, 24, photoH + 10);
        ctx.fillStyle = colors.accent === '#09090B' ? '#3633CE' : colors.bg;
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText(member.role, 24, photoH + 42);
        ctx.fillStyle = '#64748B';
        ctx.font = '12px sans-serif';
        ctx.fillText(member.program, 24, photoH + 62);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '10px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(member.id.toUpperCase(), W - 24, photoH + 64);
        ctx.textAlign = 'left';
        ctx.fillStyle = colors.bg;
        ctx.fillRect(0, H - 32, W, 32);
        ctx.fillStyle = colors.text;
        ctx.font = 'bold 10px monospace';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPEN SOURCE & INNOVATION', 24, H - 16);
        ctx.fillStyle = '#CFFF5E';
        ctx.beginPath();
        ctx.arc(W - 24, H - 16, 4, 0, Math.PI * 2);
        ctx.fill();
    } else {
        if (logoImg) ctx.drawImage(logoImg, W / 2 - 40, 60, 80, 80);
        ctx.fillStyle = '#09090B';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText('Student Developers Cell', W / 2, 160);
        ctx.fillStyle = '#64748B';
        ctx.font = '11px sans-serif';
        ctx.fillText('Coimbatore Institute of Technology', W / 2, 184);
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(80, 210);
        ctx.lineTo(W - 80, 210);
        ctx.stroke();
        ctx.fillStyle = '#09090B';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('From Restlessness To A System.', W / 2, 226);
        ctx.textAlign = 'left';
        ctx.font = '11px sans-serif';
        [
            '01  LEARN — Zero-fluff fundamentals',
            '02  BUILD — Ship working code',
            '03  REVIEW — Honest peer critique',
            '04  SHOWCASE — Public demo proof'
        ].forEach((s, i)=>ctx.fillText(s, 40, 268 + i * 28));
        ctx.textAlign = 'center';
        ctx.fillStyle = '#64748B';
        ctx.font = '10px monospace';
        ctx.fillText(member.name.toUpperCase(), W / 2, 400);
        ctx.fillText(member.division.toUpperCase(), W / 2, 418);
        ctx.fillStyle = colors.bg;
        ctx.fillRect(0, H - 44, W, 44);
        ctx.fillStyle = colors.text;
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPEN SOURCE & TECHNOLOGY BUILDERS', W / 2, H - 22);
    }
    return canvas.toDataURL('image/png');
}
function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}
function MemberLanyardCard({ member, onClick }) {
    _s();
    const [frontUrl, setFrontUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [backUrl, setBackUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [prewarmed, setPrewarmed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [inView, setInView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isHovered, setIsHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const { activeRowTop, setActiveRowTop } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanyardScheduler$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useActiveRow"])();
    // ── Pre-warm canvas ID card textures ahead of arrival ──────────────────────
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MemberLanyardCard.useEffect": ()=>{
            const observer = new IntersectionObserver({
                "MemberLanyardCard.useEffect": ([e])=>setPrewarmed(e.isIntersecting)
            }["MemberLanyardCard.useEffect"], {
                rootMargin: '600px'
            });
            if (containerRef.current) observer.observe(containerRef.current);
            return ({
                "MemberLanyardCard.useEffect": ()=>observer.disconnect()
            })["MemberLanyardCard.useEffect"];
        }
    }["MemberLanyardCard.useEffect"], []);
    // ── Track viewport visibility ──────────────────────────────────────────────
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MemberLanyardCard.useEffect": ()=>{
            const observer = new IntersectionObserver({
                "MemberLanyardCard.useEffect": ([e])=>setInView(e.isIntersecting)
            }["MemberLanyardCard.useEffect"], {
                rootMargin: '40px 0px 40px 0px'
            });
            if (containerRef.current) observer.observe(containerRef.current);
            return ({
                "MemberLanyardCard.useEffect": ()=>observer.disconnect()
            })["MemberLanyardCard.useEffect"];
        }
    }["MemberLanyardCard.useEffect"], []);
    // ── Draw canvas ID card (once, lazily) ────────────────────────────────────
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MemberLanyardCard.useEffect": ()=>{
            if (!prewarmed || frontUrl) return;
            if (!canvasRef.current) canvasRef.current = document.createElement('canvas');
            const canvas = canvasRef.current;
            const avatarP = member.avatar ? new Promise({
                "MemberLanyardCard.useEffect": (res)=>{
                    const img = new Image();
                    img.crossOrigin = 'anonymous';
                    img.onload = ({
                        "MemberLanyardCard.useEffect": ()=>res(img)
                    })["MemberLanyardCard.useEffect"];
                    img.onerror = ({
                        "MemberLanyardCard.useEffect": ()=>{
                            const i2 = new Image();
                            i2.onload = ({
                                "MemberLanyardCard.useEffect": ()=>res(i2)
                            })["MemberLanyardCard.useEffect"];
                            i2.onerror = ({
                                "MemberLanyardCard.useEffect": ()=>res(null)
                            })["MemberLanyardCard.useEffect"];
                            i2.src = member.avatar;
                        }
                    })["MemberLanyardCard.useEffect"];
                    img.src = member.avatar;
                }
            }["MemberLanyardCard.useEffect"]) : Promise.resolve(null);
            const logoP = new Promise({
                "MemberLanyardCard.useEffect": (res)=>{
                    const img = new Image();
                    img.crossOrigin = 'anonymous';
                    img.onload = ({
                        "MemberLanyardCard.useEffect": ()=>res(img)
                    })["MemberLanyardCard.useEffect"];
                    img.onerror = ({
                        "MemberLanyardCard.useEffect": ()=>res(null)
                    })["MemberLanyardCard.useEffect"];
                    img.src = sdcLogoUrl;
                }
            }["MemberLanyardCard.useEffect"]);
            Promise.all([
                avatarP,
                logoP
            ]).then({
                "MemberLanyardCard.useEffect": ([av, lo])=>{
                    try {
                        setFrontUrl(drawMemberCard(canvas, member, av, lo, 'front'));
                        setBackUrl(drawMemberCard(canvas, member, av, lo, 'back'));
                    } catch  {
                        setFrontUrl(drawMemberCard(canvas, member, null, lo, 'front'));
                        setBackUrl(drawMemberCard(canvas, member, null, lo, 'back'));
                    }
                }
            }["MemberLanyardCard.useEffect"]);
        }
    }["MemberLanyardCard.useEffect"], [
        member,
        prewarmed,
        frontUrl
    ]);
    const colors = getColors(member.division);
    const strapColor = STRAP_COLORS[member.division] || '#111111';
    const getDocTop = ()=>{
        if (!containerRef.current) return null;
        return Math.round(containerRef.current.getBoundingClientRect().top + window.scrollY);
    };
    const handleMouseEnter = ()=>{
        setIsHovered(true);
        const top = getDocTop();
        if (top !== null) {
            setActiveRowTop(top);
        }
    };
    const handleMouseLeave = ()=>{
        setIsHovered(false);
    };
    const handleTouchStart = ()=>{
        const top = getDocTop();
        if (top !== null) {
            setActiveRowTop(top);
        }
    };
    // Row matching: check if this card belongs to the currently hovered horizontal row
    const myDocTop = containerRef.current ? Math.round(containerRef.current.getBoundingClientRect().top + window.scrollY) : null;
    const isRowActive = activeRowTop !== null && myDocTop !== null ? Math.abs(myDocTop - activeRowTop) < 35 : false;
    // Play lanyard effect for cards in the active row while in viewport
    const isLanyardActive = inView && (isHovered || isRowActive);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        onClick: onClick,
        onMouseEnter: handleMouseEnter,
        onMouseLeave: handleMouseLeave,
        onTouchStart: handleTouchStart,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("group cursor-pointer relative rounded-2xl border-2 border-ink shadow-hard-soft hover:shadow-hard transition-all duration-300 overflow-hidden", isLanyardActive ? "bg-[#0B0E17]" : "bg-white"),
        children: [
            isLanyardActive && frontUrl && backUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    width: '100%',
                    height: 440,
                    background: `radial-gradient(circle at 50% 40%, ${hexToRgba(colors.accent, 0.32)} 0%, ${hexToRgba(colors.bg, 0.16)} 45%, #0B0E17 80%)`
                },
                className: "relative overflow-hidden transition-all duration-300",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 pointer-events-none opacity-20",
                        style: {
                            backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.25) 1px, transparent 1px)',
                            backgroundSize: '16px 16px'
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                        lineNumber: 338,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-0 left-1/2 -translate-x-1/2 z-10 pointer-events-none",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-2 w-12 rounded-b-md border-b-2 border-x-2 border-ink bg-slate-900/90 shadow-xs"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                            lineNumber: 348,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                        lineNumber: 347,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Lanyard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        frontImage: frontUrl,
                        backImage: backUrl,
                        imageFit: "cover",
                        cardColor: "#F5F0E8",
                        orientation: "portrait",
                        finish: "glossy",
                        cornerRadius: 0.15,
                        size: 0.72,
                        anchor: "center",
                        strapLength: 0.38,
                        strapColor: strapColor,
                        strapWidth: 0.55,
                        metal: "silver",
                        gravity: 1.25,
                        damping: 0.52,
                        elasticity: 0.5,
                        breeze: 0.08,
                        interactive: true,
                        intro: true
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                        lineNumber: 352,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute bottom-2.5 inset-x-3 flex items-center justify-between pointer-events-none z-10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "pixel text-[8.5px] font-bold text-white/50 tracking-wider",
                                children: member.id
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                                lineNumber: 376,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "pixel text-[8px] font-bold text-white/80 tracking-wider flex items-center gap-1.5 bg-black/60 px-2 py-0.5 rounded-full border border-white/20 backdrop-blur-xs shadow-xs",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "h-1.5 w-1.5 rounded-full animate-ping",
                                        style: {
                                            backgroundColor: colors.accent
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                                        lineNumber: 380,
                                        columnNumber: 15
                                    }, this),
                                    "DRAG BADGE"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                                lineNumber: 379,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                        lineNumber: 375,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                lineNumber: 329,
                columnNumber: 9
            }, this) : /*
         * Static ID card preview while resting or outside active row
         */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    width: '100%',
                    height: 440
                },
                className: "relative flex items-center justify-center p-5 bg-creamDeep/35 transition-colors duration-300",
                children: frontUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: frontUrl,
                    alt: `${member.name} ID Card`,
                    loading: "lazy",
                    className: "max-h-full max-w-full rounded-[14px] border-2 border-ink shadow-hard object-contain transition-transform duration-300 group-hover:scale-102"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                    lineNumber: 397,
                    columnNumber: 13
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col items-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-16 w-16 rounded-full border-2 border-ink bg-creamDeep animate-pulse"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                            lineNumber: 405,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "pixel text-[9px] text-ink/40",
                            children: "LOADING..."
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                            lineNumber: 406,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                    lineNumber: 404,
                    columnNumber: 13
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                lineNumber: 392,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("px-3 py-2.5 border-t-2 border-ink transition-colors duration-300", isLanyardActive ? "bg-creamDeep text-ink" : "bg-cream text-ink"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-display text-sm font-black uppercase tracking-tight text-ink group-hover:text-peri transition-colors leading-snug line-clamp-1",
                        children: member.name
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                        lineNumber: 419,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-0.5 text-xs font-bold text-peri line-clamp-1",
                        children: member.role
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                        lineNumber: 422,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-0.5 text-[10px] font-medium text-inkSoft line-clamp-1",
                        children: member.division
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                        lineNumber: 423,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                lineNumber: 413,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
        lineNumber: 312,
        columnNumber: 5
    }, this);
}
_s(MemberLanyardCard, "NMZJAnkj3oKoNwZ3yg5OgK5+mCc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanyardScheduler$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useActiveRow"]
    ];
});
_c = MemberLanyardCard;
var _c;
__turbopack_context__.k.register(_c, "MemberLanyardCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/PixelArt.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PixelDoodle",
    ()=>PixelDoodle,
    "PixelHeart",
    ()=>PixelHeart,
    "PixelPortrait",
    ()=>PixelPortrait,
    "PixelSpark",
    ()=>PixelSpark
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const HEART = [
    '011000000110',
    '011011000110',
    '111111111111',
    '111111111111',
    '111111111111',
    '011111111110',
    '011111111110',
    '001111111100',
    '001111111100',
    '000111111000',
    '000011110000',
    '000001100000'
];
function PixelHeart({ cell = '8px', on = '#FE98F4', off = '#52014A', className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: `grid w-fit [grid-template-columns:repeat(12,minmax(0,1fr))] ${className}`,
        children: HEART.join('').split('').map((v, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "aspect-square",
                style: {
                    width: cell,
                    backgroundColor: v === '1' ? on : off
                }
            }, i, false, {
                fileName: "[project]/src/components/ui/PixelArt.tsx",
                lineNumber: 35,
                columnNumber: 11
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/PixelArt.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
_c = PixelHeart;
const SPARK = [
    '000000',
    '000100',
    '001110',
    '000100',
    '101001',
    '010010'
];
function PixelSpark({ cell = '4px', color = '#767DE2', className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: `grid w-fit [grid-template-columns:repeat(6,minmax(0,1fr))] ${className}`,
        children: SPARK.join('').split('').map((v, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "aspect-square",
                style: {
                    width: cell,
                    backgroundColor: v === '1' ? color : 'transparent'
                }
            }, i, false, {
                fileName: "[project]/src/components/ui/PixelArt.tsx",
                lineNumber: 74,
                columnNumber: 11
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/PixelArt.tsx",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
_c1 = PixelSpark;
const DIANA = [
    '0001111111110000',
    '0011111111111000',
    '0011111111111100',
    '0111111111111110',
    '0111111111111111',
    '1111111111111111',
    '1110111111011111',
    '1110011111001111',
    '1110111111011111',
    '1111111111111111',
    '1111111111111111',
    '1111110111011111',
    '0111111001111110',
    '0111111111111110',
    '0011111111111100',
    '0001111111111000'
];
const MARKO = [
    '0000001111000000',
    '0000111111110000',
    '0001111111111000',
    '0011111111111100',
    '0111111111111110',
    '1111111111111111',
    '1111111111111111',
    '1110111111011111',
    '1110011111001111',
    '1110111111011111',
    '1111111111111111',
    '1111111011111111',
    '0111111111111110',
    '0111111111111110',
    '0011111111111100',
    '0001111111111000'
];
function PixelPortrait({ variant, className = '' }) {
    const rows = variant === 'pink' ? DIANA : MARKO;
    const on = variant === 'pink' ? '#FFB5F8' : '#A9D7FB';
    const off = variant === 'pink' ? '#7D1773' : '#2F5E80';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: `aspect-square w-full border-2 border-ink bg-cream p-2 ${className}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-full w-full [grid-template-columns:repeat(16,minmax(0,1fr))] grid",
            style: {
                backgroundColor: off
            },
            children: rows.join('').split('').map((v, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "aspect-square h-full w-full",
                    style: {
                        backgroundColor: v === '1' ? on : off
                    }
                }, i, false, {
                    fileName: "[project]/src/components/ui/PixelArt.tsx",
                    lineNumber: 145,
                    columnNumber: 13
                }, this))
        }, void 0, false, {
            fileName: "[project]/src/components/ui/PixelArt.tsx",
            lineNumber: 137,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/PixelArt.tsx",
        lineNumber: 133,
        columnNumber: 5
    }, this);
}
_c2 = PixelPortrait;
const DOODLE = [
    '0011100000111000',
    '0100010001000100',
    '1111111111111111',
    '1011110110111101',
    '1111111111111111',
    '0111111111111110',
    '0011111111111100',
    '0001111111111000',
    '0000111111110000',
    '0000011111100000',
    '0000001111000000',
    '0000000110000000'
];
function PixelDoodle({ cell = '7px', on = '#8A87FF', off = '#A9D7FB', className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: `grid w-fit [grid-template-columns:repeat(16,minmax(0,1fr))] ${className}`,
        children: DOODLE.join('').split('').map((v, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "aspect-square",
                style: {
                    width: cell,
                    backgroundColor: v === '1' ? on : off
                }
            }, i, false, {
                fileName: "[project]/src/components/ui/PixelArt.tsx",
                lineNumber: 190,
                columnNumber: 11
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/PixelArt.tsx",
        lineNumber: 183,
        columnNumber: 5
    }, this);
}
_c3 = PixelDoodle;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "PixelHeart");
__turbopack_context__.k.register(_c1, "PixelSpark");
__turbopack_context__.k.register(_c2, "PixelPortrait");
__turbopack_context__.k.register(_c3, "PixelDoodle");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/LanyardScheduler.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanyardSchedulerProvider",
    ()=>LanyardSchedulerProvider,
    "useActiveRow",
    ()=>useActiveRow,
    "useLanyardSlot",
    ()=>useLanyardSlot
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * LanyardScheduler
 * ─────────────────────────────────────────────────────────────────────────────
 * Limits the number of live Three.js Lanyard WebGL instances on the Team page
 * to MAX_ACTIVE (4) at any given time.
 *
 * How it works:
 * • 4 visible cards in the viewport acquire the 4 slots and play their Lanyards.
 * • When you scroll down and cards leave the viewport, they release their slots.
 * • The next 4 visible cards claim the freed slots and play their Lanyards!
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
const MAX_ACTIVE = 12; // allows all visible member cards on screen (up to 3 full rows) to play simultaneously
const Ctx = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function LanyardSchedulerProvider({ children }) {
    _s();
    const [activeRowTop, setActiveRowTop] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const activeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Set());
    const listenersRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Set());
    const notify = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LanyardSchedulerProvider.useCallback[notify]": ()=>{
            listenersRef.current.forEach({
                "LanyardSchedulerProvider.useCallback[notify]": (cb)=>cb()
            }["LanyardSchedulerProvider.useCallback[notify]"]);
        }
    }["LanyardSchedulerProvider.useCallback[notify]"], []);
    const subscribe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LanyardSchedulerProvider.useCallback[subscribe]": (cb)=>{
            listenersRef.current.add(cb);
            return ({
                "LanyardSchedulerProvider.useCallback[subscribe]": ()=>listenersRef.current.delete(cb)
            })["LanyardSchedulerProvider.useCallback[subscribe]"];
        }
    }["LanyardSchedulerProvider.useCallback[subscribe]"], []);
    const acquire = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LanyardSchedulerProvider.useCallback[acquire]": (id)=>{
            if (activeRef.current.has(id)) return true; // already have it
            if (activeRef.current.size >= MAX_ACTIVE) return false; // pool full
            activeRef.current.add(id);
            notify();
            return true;
        }
    }["LanyardSchedulerProvider.useCallback[acquire]"], [
        notify
    ]);
    const release = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LanyardSchedulerProvider.useCallback[release]": (id)=>{
            if (activeRef.current.has(id)) {
                activeRef.current.delete(id);
                notify();
            }
        }
    }["LanyardSchedulerProvider.useCallback[release]"], [
        notify
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Ctx.Provider, {
        value: {
            activeRowTop,
            setActiveRowTop,
            acquire,
            release,
            subscribe
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/LanyardScheduler.tsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
_s(LanyardSchedulerProvider, "GV2Gu/h1cDcDMSTWwyWYVFlNePo=");
_c = LanyardSchedulerProvider;
function useActiveRow() {
    _s1();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(Ctx);
    return {
        activeRowTop: ctx?.activeRowTop ?? null,
        setActiveRowTop: ctx?.setActiveRowTop ?? (()=>{})
    };
}
_s1(useActiveRow, "/dMy7t63NXD4eYACoT93CePwGrg=");
function useLanyardSlot(id, inView) {
    _s2();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(Ctx);
    const [hasSlot, setHasSlot] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useLanyardSlot.useEffect": ()=>{
            if (!ctx) {
                setHasSlot(inView);
                return;
            }
            if (!inView) {
                ctx.release(id);
                setHasSlot(false);
                return;
            }
            const check = {
                "useLanyardSlot.useEffect.check": ()=>{
                    const granted = ctx.acquire(id);
                    setHasSlot(granted);
                }
            }["useLanyardSlot.useEffect.check"];
            check();
            const unsub = ctx.subscribe(check);
            return ({
                "useLanyardSlot.useEffect": ()=>{
                    unsub();
                }
            })["useLanyardSlot.useEffect"];
        }
    }["useLanyardSlot.useEffect"], [
        ctx,
        id,
        inView
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useLanyardSlot.useEffect": ()=>{
            return ({
                "useLanyardSlot.useEffect": ()=>{
                    ctx?.release(id);
                }
            })["useLanyardSlot.useEffect"];
        }
    }["useLanyardSlot.useEffect"], [
        ctx,
        id
    ]);
    return hasSlot;
}
_s2(useLanyardSlot, "DR0KJ/gDjkmQHAU5qaeHZU7/b9A=");
var _c;
__turbopack_context__.k.register(_c, "LanyardSchedulerProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/teamData.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SDC_TEAM",
    ()=>SDC_TEAM,
    "getMemberAvatar",
    ()=>getMemberAvatar,
    "getMemberProjects",
    ()=>getMemberProjects,
    "isFacultyMember",
    ()=>isFacultyMember
]);
// Vite eager glob to bundle all local images from src/images
const localImageSlugs = new Set([
    "aakash-balasubramani",
    "aakash-blog",
    "adhidev-blog",
    "adhidev-s",
    "adhiya-rangaraj",
    "ananthika-blog",
    "ananthika-c",
    "ashwanth-s",
    "ashwina-jayakrishnan",
    "bhuvanesh-a",
    "bhuvanesh-blog",
    "charan-sekar",
    "dharshini-blog",
    "dharshini-s",
    "docker_blog",
    "dr-d-k-kavitha",
    "dr-k-e-hemapriya",
    "dr-r-sudha-muthusamy",
    "harish-blog",
    "harish-raja-r",
    "hayakreev-raja",
    "janani-blog",
    "janani-sree",
    "jeydarsana-j",
    "kalaiselvan-k",
    "keerthana-blog",
    "keerthana-venkatachalam",
    "lakshana-ramesh",
    "lathikka-blog",
    "lathikka-ma",
    "madhumitha-n",
    "nesika-saravanan",
    "nikhil-s-s",
    "nithish-venkat",
    "rithika-m",
    "rochana-r",
    "saadhia-h",
    "samiksha-muthukumar",
    "sdc-3d-flow-ribbon",
    "shane-israel",
    "shri-sundaram",
    "team-1",
    "team-2",
    "theebikasri-jagadees",
    "vijayaganth-blog",
    "vijayaganth-kathiresan"
]);
function getMemberAvatar(slug, fallbackUrl) {
    if (localImageSlugs.has(slug)) {
        return `/images/${slug}.jpg`;
    }
    return fallbackUrl || '';
}
function isFacultyMember(member) {
    return member.division === 'Faculty' || member.division === 'Staff Advisors' || Boolean(member.noIdCard);
}
function getMemberProjects(member) {
    // Faculty never have projects
    if (isFacultyMember(member)) {
        return [];
    }
    if (member.projects && member.projects.length > 0) {
        return member.projects;
    }
    const d = member.division.toLowerCase();
    if (d.includes('executive') || d.includes('treasurer')) {
        return [
            {
                title: 'Speed Coding 2026 Engine',
                tag: 'Initiative',
                description: 'Engineered the 9-minute pairing match algorithm and campus-wide event coordination framework.'
            },
            {
                title: 'CIT Campus Tech Ecosystem',
                tag: 'Strategy',
                description: 'Fostered inter-departmental collaborations with 200+ active student developers across CIT.'
            }
        ];
    }
    if (d.includes('technical') || d.includes('architect')) {
        return [
            {
                title: 'SDC Core Platform',
                tag: 'Full-Stack',
                description: 'Architected real-time terminal challenge runner and pairing queues using TypeScript & Vite.'
            },
            {
                title: 'CIT Open Source Scaffold',
                tag: 'DevOps',
                description: 'Automated CI/CD pipelines, containerized sandbox testing, and template repositories for new joiners.'
            }
        ];
    }
    if (d.includes('design')) {
        return [
            {
                title: 'SDC Design System 2.0',
                tag: 'Design System',
                description: 'Crafted the neo-brutalist poster aesthetic, custom pixel art blueprints, and typography guidelines.'
            },
            {
                title: 'Interactive Zine & Social Assets',
                tag: 'UI/UX',
                description: 'Produced retro terminal sticker packs, event countdown visuals, and member showcase badges.'
            }
        ];
    }
    if (d.includes('public relations') || d.includes('external')) {
        return [
            {
                title: 'Build in Public Dispatch',
                tag: 'Campaign',
                description: 'Spotlighting member projects, hackathon victories, and community build stories on LinkedIn & GitHub.'
            },
            {
                title: 'Industry Speaker Keynotes',
                tag: 'Outreach',
                description: 'Curated technical talk series featuring alumni engineers from top tech companies.'
            }
        ];
    }
    if (d.includes('program')) {
        return [
            {
                title: '24-Hour Build Sprint Logistics',
                tag: 'Hackathon',
                description: 'Structured hackathon problem tracks, live mentor matching, and submission review pipelines.'
            },
            {
                title: 'Speed Pairing Tournament Tracker',
                tag: 'Operations',
                description: 'Live scoreboard and schedule management tool used during Friday night sessions.'
            }
        ];
    }
    return [
        {
            title: 'Community Open Source Sprint',
            tag: 'Ship',
            description: 'Coordinated weekly sprint review sessions and shared peer debugging workspaces.'
        }
    ];
}
const SDC_TEAM = [
    {
        id: 'SDC-25-26-001',
        slug: 'theebikasri-jagadees',
        name: 'Theebikasri Jagadees',
        role: 'Executive Director',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Executive Directors',
        avatar: getMemberAvatar('theebikasri-jagadees', 'https://lh3.googleusercontent.com/d/11ptnl9KQ8kYWt69IprD6NfToQKdeZ_GH=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/theebikasri-jagadees-b6b597321'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/theebikasri.j'
            }
        ]
    },
    {
        id: 'SDC-25-26-002',
        slug: 'shane-israel',
        name: 'Shane Israel',
        role: 'Executive Director',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Executive Directors',
        avatar: getMemberAvatar('shane-israel', 'https://lh3.googleusercontent.com/d/1Zxk0cJxMs5nx4L-NeNB0uwBBj7QYjOPJ=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/shane-israel/'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_shane__israel_lh44_/'
            }
        ]
    },
    {
        id: 'SDC-25-26-003',
        slug: 'madhumitha-n',
        name: 'Madhumitha N',
        role: 'Chief Architect',
        program: 'MSc AI&ML, 4th Yr',
        division: 'Chief Architects',
        avatar: getMemberAvatar('madhumitha-n', 'https://sdccit.vercel.app/assets/img/members25-26/MADHUMITHA.jpg'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/madhumitha-n-2526362a6'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_.madhu._n'
            }
        ]
    },
    {
        id: 'SDC-25-26-004',
        slug: 'nikhil-s-s',
        name: 'Nikhil S S',
        role: 'Chief Architect',
        program: 'BE ECE, 4th Yr',
        division: 'Chief Architects',
        avatar: getMemberAvatar('nikhil-s-s', 'https://sdccit.vercel.app/assets/img/members25-26/Nikhil.jpg'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/nikhil-s-s-2005official'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/nikhil._.s.s'
            }
        ]
    },
    {
        id: 'SDC-25-26-005',
        slug: 'jeydarsana-j',
        name: 'Jeydarsana J',
        role: 'Associate Director',
        program: 'MSc DCS, 3rd Yr',
        division: 'Associate Directors',
        avatar: getMemberAvatar('jeydarsana-j', 'https://lh3.googleusercontent.com/d/1vjGPIeSZOl4Q-APdAbkQxSS5vo5obCCt=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/jeydarsana-j-994505329'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/__jd___06'
            }
        ]
    },
    {
        id: 'SDC-25-26-006',
        slug: 'kalaiselvan-k',
        name: 'Kalaiselvan K',
        role: 'Associate Director',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Associate Directors',
        avatar: getMemberAvatar('kalaiselvan-k', 'https://lh3.googleusercontent.com/d/1WjcNKoYHHGtD-7sY2mNrpzCAdSEiq-Hh=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/kalaiselvan-k-3871912a7'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/k_kalaiselvan_'
            }
        ]
    },
    {
        id: 'SDC-25-26-007',
        slug: 'nesika-saravanan',
        name: 'Nesika Saravanan',
        role: 'Treasurer',
        program: 'MSc SS, 3rd Yr',
        division: 'Treasurers',
        avatar: getMemberAvatar('nesika-saravanan', 'https://lh3.googleusercontent.com/d/133GGALqIbZOwcjSMJbjkg9IfQ90Ovdaz=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/nesika-saravanan-261981339'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/__.nesika.__'
            }
        ]
    },
    {
        id: 'SDC-25-26-008',
        slug: 'nithish-venkat',
        name: 'Nithish Venkat',
        role: 'Treasurer',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Treasurers',
        avatar: getMemberAvatar('nithish-venkat', 'https://lh3.googleusercontent.com/d/1kGRbGLHTDO1W3hxIXILfNOxIrqcgnArf=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/nithish-venkat-4756442b4'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/freak.nx4'
            }
        ]
    },
    {
        id: 'SDC-25-26-009',
        slug: 'lakshana-ramesh',
        name: 'Lakshana Ramesh',
        role: 'External Affairs',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'External Affairs Lead',
        avatar: getMemberAvatar('lakshana-ramesh', 'https://lh3.googleusercontent.com/d/1nYLQjlJe4Tev3ciy22j-lvFMfFtCmOKy=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/lakshana-ramesh-04b84b320'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_lakshana_ramesh06'
            }
        ]
    },
    {
        id: 'SDC-25-26-010',
        slug: 'ananthika-c',
        name: 'Ananthika C.',
        role: 'Technical Management Lead',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Heads of Technical Management',
        avatar: getMemberAvatar('ananthika-c', 'https://lh3.googleusercontent.com/d/10W1kn1dg0gd0nG1Kt34gooKj73gPZ_vh=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/ananthika-c-7996a3320'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/antarcticx._'
            }
        ]
    },
    {
        id: 'SDC-25-26-011',
        slug: 'harish-raja-r',
        name: 'Harish Raja R',
        role: 'Technical Management Lead',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Heads of Technical Management',
        avatar: getMemberAvatar('harish-raja-r', 'https://lh3.googleusercontent.com/d/1ym0614ueasHHI-2fLJVYgEbVZ-GTTJ0A=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/harish-raja-r'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/harish.weirdo'
            }
        ]
    },
    {
        id: 'SDC-25-26-012',
        slug: 'vijayaganth-kathiresan',
        name: 'Vijayaganth Kathiresan',
        role: 'Technical Consultant',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'Technical Consultants',
        avatar: getMemberAvatar('vijayaganth-kathiresan', 'https://lh3.googleusercontent.com/d/1PEvoFauuIN8v5thTEoVx6WFyhBrfq7z7=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/vijayaganth-k-verified-b20406375'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/sdc_cit/'
            }
        ]
    },
    {
        id: 'SDC-25-26-013',
        slug: 'shri-sundaram',
        name: 'Shri Sundaram',
        role: 'Technical Consultant',
        program: 'BE ECE, 2nd Yr',
        division: 'Technical Consultants',
        avatar: getMemberAvatar('shri-sundaram', 'https://lh3.googleusercontent.com/d/1zQ34kIGpXhiesWgD989lNm35Q4VVHnAZ=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://linkedin.com/in/shri-sundaram-2b2bb5383'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/sdc_cit/'
            }
        ]
    },
    {
        id: 'SDC-25-26-014',
        slug: 'hayakreev-raja',
        name: 'Hayakreev Raja',
        role: 'Technical Consultant',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'Technical Consultants',
        avatar: getMemberAvatar('hayakreev-raja', 'https://lh3.googleusercontent.com/d/16XWeK4HalQzaU8A6aExqSRB-sg8yN41i=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/hayakreev-raja-a54508395'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/hayak_015'
            }
        ]
    },
    {
        id: 'SDC-25-26-015',
        slug: 'adhidev-s',
        name: 'Adhidev S',
        role: 'Technical Consultant',
        program: 'MSc SS, 2nd Yr',
        division: 'Technical Consultants',
        avatar: getMemberAvatar('adhidev-s', 'https://lh3.googleusercontent.com/d/1jZu6GHYhguXZRFwET-uI9ld02Ujc9pfE=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/company/sdc-cit/'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/adhidev_02'
            }
        ]
    },
    {
        id: 'SDC-25-26-016',
        slug: 'bhuvanesh-a',
        name: 'Bhuvanesh A',
        role: 'Technical Consultant',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'Technical Consultants',
        avatar: getMemberAvatar('bhuvanesh-a', 'https://lh3.googleusercontent.com/d/11aJ_Z7gMlL-7bvqR8NnS_X98-YxKiLSH=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/bhuvanesh-a-16321b320'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_.bhuvanesh._10_'
            }
        ]
    },
    {
        id: 'SDC-25-26-017',
        slug: 'dharshini-s',
        name: 'Dharshini S',
        role: 'Technical Consultant',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'Technical Consultants',
        avatar: getMemberAvatar('dharshini-s', 'https://lh3.googleusercontent.com/d/1GIZzw-tqlZETR2hxdCWJ9fF8_xt-QuAV=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/dharshini-s-526a52375'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_d.h.a.r.s.h.in.i_'
            }
        ]
    },
    {
        id: 'SDC-25-26-018',
        slug: 'adhiya-rangaraj',
        name: 'Adhiya Rangaraj',
        role: 'Head of Public Relations',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Head of Public Relations',
        avatar: getMemberAvatar('adhiya-rangaraj', 'https://lh3.googleusercontent.com/d/1zkbqcBzfJXBC3H1IbQuwLoaUuozA2qDW=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/adhiya-rangaraj-a3429a302/'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/sdc_cit/'
            }
        ]
    },
    {
        id: 'SDC-25-26-019',
        slug: 'saadhia-h',
        name: 'Saadhia H',
        role: 'Public Relations Team',
        program: 'BE CSE, 2nd Yr',
        division: 'The Public Relations Team',
        avatar: getMemberAvatar('saadhia-h', 'https://lh3.googleusercontent.com/d/1Cnqfrxe5NkxwfKmQbZyJqRklaJbfqfhY=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/saadhia-h-1b5990384'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/sdc_cit/'
            }
        ]
    },
    {
        id: 'SDC-25-26-020',
        slug: 'ashwanth-s',
        name: 'Ashwanth S',
        role: 'Public Relations Team',
        program: 'BE CSE, 2nd Yr',
        division: 'The Public Relations Team',
        avatar: getMemberAvatar('ashwanth-s', 'https://lh3.googleusercontent.com/d/1IYpiMI33XI350n6fOJk-Np5TADHo2sr3=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/ashwanth-s-3ab75737a'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/ashwanth7704'
            }
        ]
    },
    {
        id: 'SDC-25-26-021',
        slug: 'ashwina-jayakrishnan',
        name: 'Ashwina Jayakrishnan',
        role: 'Public Relations Team',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'The Public Relations Team',
        avatar: getMemberAvatar('ashwina-jayakrishnan', 'https://lh3.googleusercontent.com/d/1fJH3mzkRuXOPYmI5Fb1Gch3qM-mo0u6r=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/ashwina-jayakrishnan-00b783355'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/ashhwee_.__'
            }
        ]
    },
    {
        id: 'SDC-25-26-022',
        slug: 'samiksha-muthukumar',
        name: 'Samiksha Muthukumar',
        role: 'Head of Design',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Head of Design',
        avatar: getMemberAvatar('samiksha-muthukumar', 'https://lh3.googleusercontent.com/d/1qIuNry87uZpu3e_Gmvc9n4xuXaxLgLYG=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/samiksha-muthukumar-499b60320/'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/unique__grl__25/'
            }
        ]
    },
    {
        id: 'SDC-25-26-023',
        slug: 'rochana-r',
        name: 'Rochana R',
        role: 'Designer',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'Designers',
        avatar: getMemberAvatar('rochana-r', 'https://lh3.googleusercontent.com/d/10_br9f425vV6QRvaBTn3OXJvHT0yWRnw=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/rochana-r-419a8b388'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_.sugarrrr'
            }
        ]
    },
    {
        id: 'SDC-25-26-024',
        slug: 'charan-sekar',
        name: 'Charan Sekar',
        role: 'Designer',
        program: 'MSc DS, 2nd Yr',
        division: 'Designers',
        avatar: getMemberAvatar('charan-sekar', 'https://lh3.googleusercontent.com/d/1cs0rVSCNSXHSGefBsCWjQDMakJTpVg45=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/charan-sekar-4670a0381'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/l_cy_offl'
            }
        ]
    },
    {
        id: 'SDC-25-26-025',
        slug: 'rithika-m',
        name: 'Rithika M',
        role: 'Designer',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'Designers',
        avatar: getMemberAvatar('rithika-m', 'https://lh3.googleusercontent.com/d/1qwdAmjPaQaN_NT9BUT7XQlw4-51pzcuv=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/rithika-m-a797783bb'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/rithikamohan_'
            }
        ]
    },
    {
        id: 'SDC-25-26-026',
        slug: 'lathikka-ma',
        name: 'Lathikka MA',
        role: 'Program Management Lead',
        program: 'MSc DS, 3rd Yr',
        division: 'Head of Program Management',
        avatar: getMemberAvatar('lathikka-ma', 'https://lh3.googleusercontent.com/d/1c0aNqgU7yh3rXeaRGMxNtsqilW2rqKY7=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/lathikka-ma-cit'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/lathikkkaa'
            }
        ]
    },
    {
        id: 'SDC-25-26-027',
        slug: 'janani-sree',
        name: 'Janani Sree',
        role: 'Program Manager',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'The Program Managers',
        avatar: getMemberAvatar('janani-sree', 'https://lh3.googleusercontent.com/d/1fU5aTdG5YEvr58z7z4ZrXVTo2wpFEy6v=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/janani-sree-6a6491372'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/jananisreep'
            }
        ]
    },
    {
        id: 'SDC-25-26-028',
        slug: 'aakash-balasubramani',
        name: 'Aakash Balasubramani',
        role: 'Program Manager',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'The Program Managers',
        avatar: getMemberAvatar('aakash-balasubramani', 'https://lh3.googleusercontent.com/d/1jCzDOgGM2SKch3ypjJT4Oo3NH-Xqvfqu=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/aakash-balasubramani-994b47320'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_.aakash.b._'
            }
        ]
    },
    {
        id: 'SDC-25-26-029',
        slug: 'keerthana-venkatachalam',
        name: 'Keerthana Venkatachalam',
        role: 'Program Manager',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'The Program Managers',
        avatar: getMemberAvatar('keerthana-venkatachalam', 'https://lh3.googleusercontent.com/d/1YFtp8tx--dBy2QGpO78Hhf-ZQYPbUn-3=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/keerthana-venkatachalam-340394320'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_.keerthh.__'
            }
        ]
    },
    {
        id: 'SDC-25-26-030',
        slug: 'dr-d-k-kavitha',
        name: 'Dr D.K. Kavitha',
        role: 'Staff Advisor',
        program: 'CIT Faculty',
        division: 'Staff Advisors',
        avatar: getMemberAvatar('dr-d-k-kavitha', 'https://lh3.googleusercontent.com/d/1ANBuN1TqFKojC5ofZhutTpXsXrlO569z=w1000'),
        noIdCard: true,
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/search/results/all/?keywords=Dr%20D.K.%20Kavitha%20CIT%20Coimbatore'
            },
            {
                label: 'CIT Profile',
                href: 'https://cit.edu.in/faculty/dr-d-kavitha'
            }
        ]
    },
    {
        id: 'SDC-25-26-031',
        slug: 'dr-r-sudha-muthusamy',
        name: 'Dr R. Sudha Muthusamy',
        role: 'Staff Advisor',
        program: 'CIT Faculty',
        division: 'Staff Advisors',
        avatar: getMemberAvatar('dr-r-sudha-muthusamy', 'https://lh3.googleusercontent.com/d/1E5ODHmwA7xNL3lp3u79jWj2qeFIMpjrk=w1000'),
        noIdCard: true,
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/search/results/all/?keywords=Dr%20R.%20Sudha%20Muthusamy%20CIT%20Coimbatore'
            },
            {
                label: 'CIT Profile',
                href: 'https://cit.edu.in/faculty/dr-r-sudha-muthusamy-430'
            }
        ]
    },
    {
        id: 'SDC-25-26-032',
        slug: 'dr-k-e-hemapriya',
        name: 'Dr K. E. Hemapriya',
        role: 'Staff Advisor',
        program: 'CIT Faculty',
        division: 'Staff Advisors',
        avatar: getMemberAvatar('dr-k-e-hemapriya', 'https://lh3.googleusercontent.com/d/1zGWRWjZ8yoIU5kvJcN8n0GYcZs7uG8C8=w1000'),
        noIdCard: true,
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/search/results/all/?keywords=Dr%20K.%20E.%20Hemapriya%20CIT%20Coimbatore'
            },
            {
                label: 'CIT Profile',
                href: 'https://cit.edu.in/faculty/dr-k-e-hemapriya'
            }
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useScrollReveal.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useScrollReveal",
    ()=>useScrollReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function useScrollReveal(options = {}) {
    _s();
    const { threshold = 0.15, rootMargin = '0px 0px -40px 0px', once = true } = options;
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useScrollReveal.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            const observer = new IntersectionObserver({
                "useScrollReveal.useEffect": ([entry])=>{
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        if (once) observer.unobserve(el);
                    } else if (!once) {
                        setIsVisible(false);
                    }
                }
            }["useScrollReveal.useEffect"], {
                threshold,
                rootMargin
            });
            observer.observe(el);
            return ({
                "useScrollReveal.useEffect": ()=>observer.disconnect()
            })["useScrollReveal.useEffect"];
        }
    }["useScrollReveal.useEffect"], [
        threshold,
        rootMargin,
        once
    ]);
    return {
        ref,
        isVisible
    };
}
_s(useScrollReveal, "Wk8baY7uc+CWSrD2kMBp+I8qtIg=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/page-components/TeamPage.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TeamPage",
    ()=>TeamPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/teamData.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/PixelArt.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$MemberCubeModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/MemberCubeModal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$MemberLanyardCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/MemberLanyardCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanyardScheduler$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LanyardScheduler.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useScrollReveal$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useScrollReveal.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavigationContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/NavigationContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
const sdcLogo = '/images/logo.png';
// Division order: Faculty first, then Chief Architects, then Executive Directors, then follow existing order
const ORDERED_DIVISIONS = [
    'Staff Advisors',
    'Chief Architects',
    'Executive Directors',
    'Associate Directors',
    'Treasurers',
    'External Affairs Lead',
    'Heads of Technical Management',
    'Technical Consultants',
    'Head of Public Relations',
    'The Public Relations Team',
    'Head of Design',
    'Designers',
    'Head of Program Management',
    'The Program Managers'
];
const FILTER_CATEGORIES = [
    {
        id: 'All',
        label: 'All'
    },
    {
        id: 'Staff Advisors',
        label: 'Faculty',
        matches: [
            'Staff Advisors'
        ]
    },
    {
        id: 'Chief Architects',
        label: 'Chief Architects',
        matches: [
            'Chief Architects'
        ]
    },
    {
        id: 'Directors',
        label: 'Directors',
        matches: [
            'Executive Directors',
            'Associate Directors'
        ]
    },
    {
        id: 'Treasurer',
        label: 'Treasurer',
        matches: [
            'Treasurers'
        ]
    },
    {
        id: 'Technical',
        label: 'Technical',
        matches: [
            'Heads of Technical Management',
            'Technical Consultants'
        ]
    },
    {
        id: 'Design',
        label: 'Design',
        matches: [
            'Head of Design',
            'Designers'
        ]
    },
    {
        id: 'Public Relations',
        label: 'Public Relations',
        matches: [
            'External Affairs Lead',
            'Head of Public Relations',
            'The Public Relations Team'
        ]
    },
    {
        id: 'Program Managers',
        label: 'Program Managers',
        matches: [
            'Head of Program Management',
            'The Program Managers'
        ]
    }
];
function TeamCardGrid({ members, onMemberClick }) {
    _s();
    const { setActiveRowTop } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanyardScheduler$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useActiveRow"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onMouseLeave: ()=>setActiveRowTop(null),
        className: "grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
        children: members.map((member)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$MemberLanyardCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MemberLanyardCard"], {
                member: member,
                onClick: ()=>onMemberClick(member)
            }, member.id, false, {
                fileName: "[project]/src/page-components/TeamPage.tsx",
                lineNumber: 58,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/page-components/TeamPage.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
_s(TeamCardGrid, "VKal/Ho9ok5tnS5HxQ9vGrO21aU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanyardScheduler$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useActiveRow"]
    ];
});
_c = TeamCardGrid;
function TeamPage() {
    _s1();
    const [selectedCategory, setSelectedCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('All');
    const [activeCubeMember, setActiveCubeMember] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const { ref, isVisible } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useScrollReveal$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useScrollReveal"])();
    const { navigate } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavigationContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNavigation"])();
    // Flat array of all members in the requested order (Faculty -> Chief Architect -> Executive -> following order)
    const allOrderedMembers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TeamPage.useMemo[allOrderedMembers]": ()=>{
            const list = [];
            ORDERED_DIVISIONS.forEach({
                "TeamPage.useMemo[allOrderedMembers]": (divName)=>{
                    const members = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SDC_TEAM"].filter({
                        "TeamPage.useMemo[allOrderedMembers].members": (m)=>m.division === divName
                    }["TeamPage.useMemo[allOrderedMembers].members"]);
                    list.push(...members);
                }
            }["TeamPage.useMemo[allOrderedMembers]"]);
            return list;
        }
    }["TeamPage.useMemo[allOrderedMembers]"], []);
    // Grouped sections for filtered division tabs
    const groupedSections = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TeamPage.useMemo[groupedSections]": ()=>{
            if (selectedCategory === 'All') return [];
            const activeFilter = FILTER_CATEGORIES.find({
                "TeamPage.useMemo[groupedSections].activeFilter": (c)=>c.id === selectedCategory
            }["TeamPage.useMemo[groupedSections].activeFilter"]);
            return ORDERED_DIVISIONS.map({
                "TeamPage.useMemo[groupedSections]": (divName)=>{
                    if (activeFilter && activeFilter.matches && !activeFilter.matches.includes(divName)) {
                        return null;
                    }
                    const members = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SDC_TEAM"].filter({
                        "TeamPage.useMemo[groupedSections].members": (m)=>m.division === divName
                    }["TeamPage.useMemo[groupedSections].members"]);
                    if (members.length === 0) return null;
                    return {
                        division: divName,
                        members
                    };
                }
            }["TeamPage.useMemo[groupedSections]"]).filter(Boolean);
        }
    }["TeamPage.useMemo[groupedSections]"], [
        selectedCategory
    ]);
    const totalMembersShowing = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TeamPage.useMemo[totalMembersShowing]": ()=>{
            if (selectedCategory === 'All') return allOrderedMembers.length;
            return groupedSections.reduce({
                "TeamPage.useMemo[totalMembersShowing]": (acc, s)=>acc + s.members.length
            }["TeamPage.useMemo[totalMembersShowing]"], 0);
        }
    }["TeamPage.useMemo[totalMembersShowing]"], [
        selectedCategory,
        allOrderedMembers,
        groupedSections
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanyardScheduler$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LanyardSchedulerProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-cream",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "bg-sky border-b-2 border-ink px-6 py-10 md:px-10 md:py-14",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "pixel text-[11px] text-ink md:text-xs",
                                        children: "SDC CIT / 2025–2026 TEAM DIRECTORY"
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                        lineNumber: 117,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "mt-4 font-display text-4xl font-black uppercase leading-[0.92] tracking-tight sm:text-5xl md:text-6xl",
                                        children: [
                                            "The",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                                lineNumber: 122,
                                                columnNumber: 15
                                            }, this),
                                            "Builders",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-pink",
                                                children: "."
                                            }, void 0, false, {
                                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                                lineNumber: 123,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                        lineNumber: 120,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-4 max-w-lg text-base leading-snug text-ink md:text-lg",
                                        children: "Meet the minds and hands behind the code, hackathons, design systems, and workshops at Student Developers Cell."
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                        lineNumber: 125,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-6 flex flex-wrap items-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "day-chip",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "pixel text-[10px]",
                                                    children: [
                                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SDC_TEAM"].length,
                                                        " MEMBERS"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                                    lineNumber: 130,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                                lineNumber: 129,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "rounded-full border-2 border-ink bg-lime px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink shadow-hard",
                                                children: "Open Source & Innovation"
                                            }, void 0, false, {
                                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                                lineNumber: 132,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                        lineNumber: 128,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                lineNumber: 116,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative hidden items-center justify-center lg:flex",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "blob-indigo-art relative h-52 w-full max-w-xs border-[3px] border-ink shadow-hard card-hover",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PixelHeart"], {
                                            cell: "10px",
                                            className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-float"
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 140,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute right-5 top-5 h-8 w-8 rounded-full border-[3px] border-ink bg-pink animate-pulse-soft"
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 144,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute bottom-5 left-5 h-7 w-7 rounded-full border-[3px] border-ink bg-cream animate-pulse-soft"
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 145,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PixelSpark"], {
                                            cell: "4px",
                                            color: "#FFB5F8",
                                            className: "absolute right-8 bottom-8 animate-pulse-soft"
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 146,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute -left-5 -top-4 rotate-[-6deg] border-[3px] border-ink bg-lime px-3 py-1.5 shadow-hard",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "pixel text-[8px]",
                                                children: "PEOPLE OF SDC"
                                            }, void 0, false, {
                                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                                lineNumber: 148,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 147,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute -right-4 -bottom-4 rotate-[6deg] flex items-center gap-2 rounded-xl border-2 border-ink bg-white p-2 shadow-hard transition-transform duration-300 hover:rotate-0 hover:scale-105",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-ink bg-creamDeep p-0.5",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: sdcLogo,
                                                        alt: "SDC",
                                                        className: "h-full w-full object-contain"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                                        lineNumber: 152,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                                    lineNumber: 151,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "pixel text-[8px] font-bold text-ink",
                                                    children: "CIT SDC"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                                    lineNumber: 154,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 150,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                    lineNumber: 139,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                lineNumber: 138,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/page-components/TeamPage.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/page-components/TeamPage.tsx",
                    lineNumber: 114,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "sticky top-[73px] z-20 border-b-2 border-ink bg-creamDeep/95 backdrop-blur px-6 py-3.5 md:px-10",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center justify-between gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "pixel mr-2 text-[10px] text-inkSoft",
                                        children: "FILTER:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                        lineNumber: 165,
                                        columnNumber: 13
                                    }, this),
                                    FILTER_CATEGORIES.map((cat)=>{
                                        const active = selectedCategory === cat.id;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>setSelectedCategory(cat.id),
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])('rounded-full border-2 border-ink px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider transition-all', active ? 'bg-lime text-ink shadow-[2px_2px_0_#000] -translate-y-0.5' : 'bg-cream text-ink hover:bg-lime/30'),
                                            children: cat.label
                                        }, cat.id, false, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 169,
                                            columnNumber: 17
                                        }, this);
                                    })
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                lineNumber: 164,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "pixel text-[9px] text-peri font-bold",
                                    children: [
                                        totalMembersShowing,
                                        " SHOWN • DRAG THE BADGE!"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                    lineNumber: 187,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                lineNumber: 186,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/page-components/TeamPage.tsx",
                        lineNumber: 163,
                        columnNumber: 9
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/page-components/TeamPage.tsx",
                    lineNumber: 162,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "px-6 py-10 md:px-10 md:py-14",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            ref: ref,
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])('reveal', isVisible && 'visible'),
                            children: selectedCategory === 'All' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TeamCardGrid, {
                                members: allOrderedMembers,
                                onMemberClick: setActiveCubeMember
                            }, void 0, false, {
                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                lineNumber: 199,
                                columnNumber: 13
                            }, this) : /* Filtered view: group by matching divisions */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: groupedSections.map((section)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mb-12 last:mb-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-2.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-2.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                                className: "font-display text-xl font-black uppercase tracking-tight text-ink md:text-2xl",
                                                                children: section.division
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                                                lineNumber: 210,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "pixel rounded-full border border-ink bg-lime px-2 py-0.5 text-[9px] font-bold text-ink",
                                                                children: [
                                                                    section.members.length,
                                                                    " ",
                                                                    section.members.length === 1 ? 'member' : 'members'
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                                                lineNumber: 213,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                                        lineNumber: 209,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "pixel text-[8px] text-inkSoft hidden sm:inline",
                                                        children: "SDC CIT DIRECTORY"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                                        lineNumber: 217,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                                lineNumber: 208,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TeamCardGrid, {
                                                members: section.members,
                                                onMemberClick: setActiveCubeMember
                                            }, void 0, false, {
                                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                                lineNumber: 222,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, section.division, true, {
                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                        lineNumber: 207,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                lineNumber: 205,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/page-components/TeamPage.tsx",
                            lineNumber: 196,
                            columnNumber: 9
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-14 overflow-hidden rounded-[28px] border-[3px] border-ink bg-lime p-6 md:p-10 shadow-hard",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col items-start justify-between gap-6 md:flex-row md:items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "pixel text-[9px] text-ink",
                                                children: "CALL FOR BUILDERS"
                                            }, void 0, false, {
                                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                                lineNumber: 236,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "mt-1.5 font-display text-2xl font-black uppercase md:text-3xl text-ink",
                                                children: "Want to build with us?"
                                            }, void 0, false, {
                                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                                lineNumber: 237,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 max-w-xl text-sm font-medium text-ink md:text-base",
                                                children: "We recruit builders, designers, organizers, and curious makers every semester. Say hello or submit an enquiry!"
                                            }, void 0, false, {
                                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                                lineNumber: 240,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                        lineNumber: 235,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "secondary",
                                        size: "md",
                                        onClick: ()=>navigate('contact'),
                                        children: "Get in Touch"
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                        lineNumber: 244,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                lineNumber: 234,
                                columnNumber: 11
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/page-components/TeamPage.tsx",
                            lineNumber: 233,
                            columnNumber: 9
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/page-components/TeamPage.tsx",
                    lineNumber: 195,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$MemberCubeModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MemberCubeModal"], {
                    member: activeCubeMember,
                    onClose: ()=>setActiveCubeMember(null)
                }, void 0, false, {
                    fileName: "[project]/src/page-components/TeamPage.tsx",
                    lineNumber: 256,
                    columnNumber: 7
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/page-components/TeamPage.tsx",
            lineNumber: 112,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/page-components/TeamPage.tsx",
        lineNumber: 111,
        columnNumber: 5
    }, this);
}
_s1(TeamPage, "/n3l74oXw3vAryBsUTI0lXelVos=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useScrollReveal$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useScrollReveal"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavigationContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNavigation"]
    ];
});
_c1 = TeamPage;
var _c, _c1;
__turbopack_context__.k.register(_c, "TeamCardGrid");
__turbopack_context__.k.register(_c1, "TeamPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);})()

//# sourceMappingURL=src_0sblwfotu-t5o._.js.map