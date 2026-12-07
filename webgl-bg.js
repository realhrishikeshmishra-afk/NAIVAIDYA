/**
 * 60FPS Real-Time 3D Flowing Studio Terrain & Floating Orbs (WebGL2)
 * Renders a smooth, vertex-displaced 3D metallic-silk wave surface with
 * realistic studio specular lighting, floating 3D glassmorphic spheres,
 * depth particles, and mouse/scroll-reactive camera glide.
 */
(function () {
  const canvas = document.getElementById('bg-3d-canvas');
  if (!canvas) return;

  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: true,
    powerPreference: 'high-performance',
  });
  if (!gl) return;

  // --- Matrix Helpers ---
  function mat4Perspective(out, fovy, aspect, near, far) {
    const f = 1.0 / Math.tan(fovy / 2);
    out.fill(0);
    out[0] = f / aspect;
    out[5] = f;
    out[10] = (far + near) / (near - far);
    out[11] = -1;
    out[14] = (2 * far * near) / (near - far);
    return out;
  }

  function mat4LookAt(out, eye, center, up) {
    let zx = eye[0] - center[0], zy = eye[1] - center[1], zz = eye[2] - center[2];
    let len = Math.hypot(zx, zy, zz) || 1;
    zx /= len; zy /= len; zz /= len;

    let xx = up[1] * zz - up[2] * zy;
    let xy = up[2] * zx - up[0] * zz;
    let xz = up[0] * zy - up[1] * zx;
    len = Math.hypot(xx, xy, xz) || 1;
    xx /= len; xy /= len; xz /= len;

    const yx = zy * xz - zz * xy;
    const yy = zz * xx - zx * xz;
    const yz = zx * xy - zy * xx;

    out[0] = xx; out[1] = yx; out[2] = zx; out[3] = 0;
    out[4] = xy; out[5] = yy; out[6] = zy; out[7] = 0;
    out[8] = xz; out[9] = yz; out[10] = zz; out[11] = 0;
    out[12] = -(xx * eye[0] + xy * eye[1] + xz * eye[2]);
    out[13] = -(yx * eye[0] + yy * eye[1] + yz * eye[2]);
    out[14] = -(zx * eye[0] + zy * eye[1] + zz * eye[2]);
    out[15] = 1;
    return out;
  }

  function mat4Mul(out, a, b) {
    const a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    const a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    const a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    const a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    for (let i = 0; i < 4; i++) {
      const b0 = b[i * 4], b1 = b[i * 4 + 1], b2 = b[i * 4 + 2], b3 = b[i * 4 + 3];
      out[i * 4] = a00 * b0 + a10 * b1 + a20 * b2 + a30 * b3;
      out[i * 4 + 1] = a01 * b0 + a11 * b1 + a21 * b2 + a31 * b3;
      out[i * 4 + 2] = a02 * b0 + a12 * b1 + a22 * b2 + a32 * b3;
      out[i * 4 + 3] = a03 * b0 + a13 * b1 + a23 * b2 + a33 * b3;
    }
    return out;
  }

  function mat4TranslateScale(out, tx, ty, tz, s) {
    out.fill(0);
    out[0] = s; out[5] = s; out[10] = s; out[15] = 1;
    out[12] = tx; out[13] = ty; out[14] = tz;
    return out;
  }

  // --- Shaders ---
  // 1. 3D Flowing Metallic-Silk Wave Surface
  const WAVE_VS = `#version 300 es
  layout(location = 0) in vec2 a_xz;

  uniform mat4 u_vp;
  uniform float u_time;

  out vec3 v_worldPos;
  out vec3 v_normal;

  float waveHeight(vec2 p, float t) {
    float h = sin(p.x * 0.42 + t * 0.85) * cos(p.y * 0.36 - t * 0.65) * 0.85;
    h += sin(p.x * 0.85 - p.y * 0.55 + t * 1.15) * 0.32;
    h += cos(length(p * 0.35) - t * 0.9) * 0.28;
    return h;
  }

  void main() {
    float h = waveHeight(a_xz, u_time);
    float eps = 0.08;
    float hx = waveHeight(a_xz + vec2(eps, 0.0), u_time);
    float hz = waveHeight(a_xz + vec2(0.0, eps), u_time);

    vec3 pos = vec3(a_xz.x, h - 1.5, a_xz.y);
    vec3 n = normalize(vec3(h - hx, eps, h - hz));

    v_worldPos = pos;
    v_normal = n;
    gl_Position = u_vp * vec4(pos, 1.0);
  }`;

  const WAVE_FS = `#version 300 es
  precision highp float;

  in vec3 v_worldPos;
  in vec3 v_normal;
  out vec4 outColor;

  uniform vec3 u_camPos;
  uniform vec3 u_accent;
  uniform vec3 u_accent2;

  void main() {
    vec3 N = normalize(v_normal);
    vec3 V = normalize(u_camPos - v_worldPos);
    vec3 R = reflect(-V, N);

    vec3 L1 = normalize(vec3(5.0, 7.0, 4.0));
    vec3 L2 = normalize(vec3(-6.0, 3.0, -5.0));
    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);

    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);
    float spec1 = pow(max(dot(N, H1), 0.0), 56.0);
    float spec2 = pow(max(dot(N, H2), 0.0), 32.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.4);

    // Subtle contour lines along the wave elevation
    float contour = abs(fract(v_worldPos.y * 2.2) - 0.5);
    float line = smoothstep(0.045, 0.0, contour) * 0.18;

    vec3 base = vec3(0.018, 0.028, 0.055);
    vec3 env = mix(vec3(0.015, 0.025, 0.05), u_accent * 0.35 + u_accent2 * 0.25, clamp(R.y * 0.5 + 0.5, 0.0, 1.0));

    vec3 col = base + env * (0.35 + 0.65 * fresnel);
    col += u_accent * (diff1 * 0.22 + spec1 * 0.95 + fresnel * 0.45);
    col += u_accent2 * (diff2 * 0.18 + spec2 * 0.75);
    col += u_accent * line;

    // Smooth horizon distance fog
    float dist = length(v_worldPos.xz - u_camPos.xz);
    float fog = 1.0 - exp(-dist * dist * 0.0042);
    vec3 fogCol = vec3(0.016, 0.008, 0.032);
    col = mix(col, fogCol, clamp(fog, 0.0, 1.0));

    outColor = vec4(col, 1.0);
  }`;

  // 2. Floating 3D Glassmorphic Studio Orbs
  const ORB_VS = `#version 300 es
  layout(location = 0) in vec3 a_pos;
  layout(location = 1) in vec3 a_norm;

  uniform mat4 u_mvp;
  uniform mat4 u_model;

  out vec3 v_worldPos;
  out vec3 v_normal;

  void main() {
    vec4 wp = u_model * vec4(a_pos, 1.0);
    v_worldPos = wp.xyz;
    v_normal = normalize(mat3(u_model) * a_norm);
    gl_Position = u_mvp * vec4(a_pos, 1.0);
  }`;

  const ORB_FS = `#version 300 es
  precision highp float;

  in vec3 v_worldPos;
  in vec3 v_normal;
  out vec4 outColor;

  uniform vec3 u_camPos;
  uniform vec3 u_accent;
  uniform vec3 u_accent2;

  void main() {
    vec3 N = normalize(v_normal);
    vec3 V = normalize(u_camPos - v_worldPos);
    vec3 L1 = normalize(vec3(4.0, 6.0, 4.0));
    vec3 H1 = normalize(L1 + V);

    float diff = max(dot(N, L1), 0.0);
    float spec = pow(max(dot(N, H1), 0.0), 72.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);

    vec3 col = mix(vec3(0.03, 0.05, 0.10), u_accent * 0.65 + u_accent2 * 0.35, fresnel);
    col += u_accent * diff * 0.25 + vec3(0.95, 0.98, 1.0) * spec * 1.15;

    outColor = vec4(col, 0.88);
  }`;

  // 3. 3D Atmospheric Particles
  const PART_VS = `#version 300 es
  layout(location = 0) in vec3 a_pos;
  uniform mat4 u_vp;
  uniform float u_time;
  void main() {
    vec3 p = a_pos;
    p.y += sin(u_time * 0.5 + a_pos.x * 0.7 + a_pos.z * 0.5) * 0.35;
    gl_Position = u_vp * vec4(p, 1.0);
    gl_PointSize = clamp(22.0 / max(gl_Position.w, 1.0), 1.5, 4.8);
  }`;

  const PART_FS = `#version 300 es
  precision mediump float;
  uniform vec3 u_accent;
  out vec4 outColor;
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = dot(d, d);
    if (r > 0.25) discard;
    float a = smoothstep(0.25, 0.02, r) * 0.6;
    outColor = vec4(mix(vec3(0.85, 0.94, 1.0), u_accent, 0.55), a);
  }`;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }

  function link(vsSrc, fsSrc) {
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    return p;
  }

  const waveProg = link(WAVE_VS, WAVE_FS);
  const orbProg = link(ORB_VS, ORB_FS);
  const partProg = link(PART_VS, PART_FS);
  if (!waveProg || !orbProg || !partProg) return;

  // --- Build Wave Grid Mesh ---
  const GRID = 96;
  const SIZE = 30;
  const wavePos = new Float32Array((GRID + 1) * (GRID + 1) * 2);
  let ptr = 0;
  for (let z = 0; z <= GRID; z++) {
    for (let x = 0; x <= GRID; x++) {
      wavePos[ptr++] = (x / GRID - 0.5) * SIZE;
      wavePos[ptr++] = (z / GRID - 0.5) * SIZE;
    }
  }
  const waveIdx = new Uint16Array(GRID * GRID * 6);
  let iptr = 0;
  for (let z = 0; z < GRID; z++) {
    for (let x = 0; x < GRID; x++) {
      const a = z * (GRID + 1) + x;
      const b = a + GRID + 1;
      waveIdx[iptr++] = a; waveIdx[iptr++] = b; waveIdx[iptr++] = a + 1;
      waveIdx[iptr++] = b; waveIdx[iptr++] = b + 1; waveIdx[iptr++] = a + 1;
    }
  }
  const waveVao = gl.createVertexArray();
  gl.bindVertexArray(waveVao);
  const wb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, wb);
  gl.bufferData(gl.ARRAY_BUFFER, wavePos, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const wib = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, wib);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, waveIdx, gl.STATIC_DRAW);

  // --- Build Sphere Mesh for Floating Orbs ---
  function createSphere(latB, lonB) {
    const pos = [], norm = [], idx = [];
    for (let lat = 0; lat <= latB; lat++) {
      const t = (lat * Math.PI) / latB;
      const st = Math.sin(t), ct = Math.cos(t);
      for (let lon = 0; lon <= lonB; lon++) {
        const p = (lon * 2 * Math.PI) / lonB;
        const x = Math.cos(p) * st, y = ct, z = Math.sin(p) * st;
        pos.push(x, y, z);
        norm.push(x, y, z);
      }
    }
    for (let lat = 0; lat < latB; lat++) {
      for (let lon = 0; lon < lonB; lon++) {
        const a = lat * (lonB + 1) + lon;
        const b = a + lonB + 1;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const pb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, pb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    const nb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, nb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(norm), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
    const ib = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    return { vao, count: idx.length };
  }
  const orbMesh = createSphere(22, 28);

  // --- Build 3D Particles ---
  const P_COUNT = 320;
  const pArr = new Float32Array(P_COUNT * 3);
  for (let i = 0; i < P_COUNT; i++) {
    pArr[i * 3] = (Math.random() - 0.5) * 24;
    pArr[i * 3 + 1] = Math.random() * 6.5 - 0.5;
    pArr[i * 3 + 2] = (Math.random() - 0.5) * 24;
  }
  const partVao = gl.createVertexArray();
  gl.bindVertexArray(partVao);
  const pBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pBuf);
  gl.bufferData(gl.ARRAY_BUFFER, pArr, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  // Floating Orbs config
  const orbs = [
    { x: -3.6, y: 1.3, z: -2.5, r: 0.65, spd: 0.55, ph: 0.0 },
    { x: 3.8, y: 1.8, z: -3.8, r: 0.92, spd: 0.42, ph: 1.7 },
    { x: 0.4, y: 2.6, z: -6.2, r: 0.48, spd: 0.68, ph: 3.1 },
    { x: -5.2, y: 2.3, z: -5.5, r: 0.36, spd: 0.60, ph: 4.4 },
    { x: 5.5, y: 0.9, z: -1.6, r: 0.42, spd: 0.50, ph: 2.4 },
  ];

  // Uniforms
  const wVp = gl.getUniformLocation(waveProg, 'u_vp');
  const wTime = gl.getUniformLocation(waveProg, 'u_time');
  const wCam = gl.getUniformLocation(waveProg, 'u_camPos');
  const wAcc1 = gl.getUniformLocation(waveProg, 'u_accent');
  const wAcc2 = gl.getUniformLocation(waveProg, 'u_accent2');

  const oMvp = gl.getUniformLocation(orbProg, 'u_mvp');
  const oModel = gl.getUniformLocation(orbProg, 'u_model');
  const oCam = gl.getUniformLocation(orbProg, 'u_camPos');
  const oAcc1 = gl.getUniformLocation(orbProg, 'u_accent');
  const oAcc2 = gl.getUniformLocation(orbProg, 'u_accent2');

  const pVp = gl.getUniformLocation(partProg, 'u_vp');
  const pTime = gl.getUniformLocation(partProg, 'u_time');
  const pAcc = gl.getUniformLocation(partProg, 'u_accent');

  const proj = new Float32Array(16);
  const view = new Float32Array(16);
  const vp = new Float32Array(16);
  const model = new Float32Array(16);
  const mvp = new Float32Array(16);

  let targetMX = 0, targetMY = 0, mx = 0, my = 0;
  let targetScroll = 0, scrollVal = 0;

  window.addEventListener('pointermove', (e) => {
    targetMX = (e.clientX / window.innerWidth) * 2 - 1;
    targetMY = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  window.addEventListener('scroll', () => {
    const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScroll = window.scrollY / maxS;
  }, { passive: true });

  const pal1 = [
    [0.91, 0.27, 0.96], // Belvo Neon Magenta
    [0.66, 0.33, 0.97], // Electric Violet
    [0.96, 0.45, 0.71], // Fuchsia Rose
    [0.75, 0.15, 0.83], // Deep Orchid
  ];
  const pal2 = [
    [0.48, 0.12, 0.82],
    [0.91, 0.27, 0.96],
    [0.58, 0.20, 0.92],
    [0.94, 0.38, 0.78],
  ];

  function lerpColor(pal, t) {
    const idx = t * (pal.length - 1);
    const i0 = Math.floor(idx);
    const i1 = Math.min(pal.length - 1, i0 + 1);
    const f = idx - i0;
    return [
      pal[i0][0] + (pal[i1][0] - pal[i0][0]) * f,
      pal[i0][1] + (pal[i1][1] - pal[i0][1]) * f,
      pal[i0][2] + (pal[i1][2] - pal[i0][2]) * f,
    ];
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.floor(window.innerWidth * dpr);
    const h = Math.floor(window.innerHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }
  window.addEventListener('resize', resize);
  resize();

  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  const start = performance.now();
  function frame(now) {
    const t = (now - start) * 0.001;
    mx += (targetMX - mx) * 0.05;
    my += (targetMY - my) * 0.05;
    scrollVal += (targetScroll - scrollVal) * 0.05;

    const c1 = lerpColor(pal1, scrollVal);
    const c2 = lerpColor(pal2, scrollVal);

    gl.clearColor(0.016, 0.008, 0.032, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    const aspect = canvas.width / Math.max(1, canvas.height);
    mat4Perspective(proj, 0.85, aspect, 0.1, 50.0);

    const camX = mx * 1.35 + Math.sin(scrollVal * 2.2) * 1.4;
    const camY = 2.1 - my * 0.55;
    const camZ = 6.8 - scrollVal * 1.6;
    mat4LookAt(view, [camX, camY, camZ], [mx * 0.4, 0.2, -3.5], [0, 1, 0]);
    mat4Mul(vp, proj, view);

    // 1. Draw 3D Flowing Wave Terrain
    gl.useProgram(waveProg);
    gl.uniformMatrix4fv(wVp, false, vp);
    gl.uniform1f(wTime, t);
    gl.uniform3f(wCam, camX, camY, camZ);
    gl.uniform3f(wAcc1, c1[0], c1[1], c1[2]);
    gl.uniform3f(wAcc2, c2[0], c2[1], c2[2]);
    gl.bindVertexArray(waveVao);
    gl.drawElements(gl.TRIANGLES, waveIdx.length, gl.UNSIGNED_SHORT, 0);

    // 2. Draw Floating 3D Studio Orbs
    gl.useProgram(orbProg);
    gl.uniform3f(oCam, camX, camY, camZ);
    gl.uniform3f(oAcc1, c1[0], c1[1], c1[2]);
    gl.uniform3f(oAcc2, c2[0], c2[1], c2[2]);
    gl.bindVertexArray(orbMesh.vao);
    for (let i = 0; i < orbs.length; i++) {
      const o = orbs[i];
      const oy = o.y + Math.sin(t * o.spd + o.ph) * 0.35;
      const ox = o.x + Math.cos(t * o.spd * 0.6 + o.ph) * 0.22;
      mat4TranslateScale(model, ox, oy, o.z, o.r);
      mat4Mul(mvp, vp, model);
      gl.uniformMatrix4fv(oModel, false, model);
      gl.uniformMatrix4fv(oMvp, false, mvp);
      gl.drawElements(gl.TRIANGLES, orbMesh.count, gl.UNSIGNED_SHORT, 0);
    }

    // 3. Draw 3D Atmospheric Particles
    gl.useProgram(partProg);
    gl.uniformMatrix4fv(pVp, false, vp);
    gl.uniform1f(pTime, t);
    gl.uniform3f(pAcc, c1[0], c1[1], c1[2]);
    gl.bindVertexArray(partVao);
    gl.drawArrays(gl.POINTS, 0, P_COUNT);

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
