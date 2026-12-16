import React, { useEffect, useRef } from "react";

interface WaterCausticShaderProps {
  /** Base RGB 0..1 of the currently dominant submerged liquid */
  colorRef: React.MutableRefObject<{
    deep: [number, number, number];
    mid: [number, number, number];
    crest: [number, number, number];
    opacity: number;
  }>;
}

const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision highp float;
  varying vec2 v_uv;

  uniform vec2 u_res;
  uniform float u_time;
  uniform vec3 u_deep;
  uniform vec3 u_mid;
  uniform vec3 u_crest;
  uniform float u_opacity;
  // 12 interactive ripples: xy = uv pos, z = birth time, w = strength
  uniform vec4 u_ripples[12];

  // Smooth 2D hash & value noise for fBm fluid currents
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  // Computes combined wave height at a given UV (fluid noise + interactive ripples)
  float waveHeight(vec2 uv, float t) {
    vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
    vec2 p = uv * aspect * 3.4;

    // Domain-warped organic liquid currents
    vec2 warp = vec2(
      fbm(p + vec2(t * 0.18, -t * 0.14)),
      fbm(p + vec2(-t * 0.15, t * 0.21) + 4.2)
    );
    float h = fbm(p + warp * 1.35 + vec2(t * 0.12, t * 0.08)) * 0.65;

    // Interactive damped sinusoidal ripples from cursor movement & clicks
    for (int i = 0; i < 12; i++) {
      vec4 rp = u_ripples[i];
      if (rp.w <= 0.001) continue;
      float age = t - rp.z;
      if (age < 0.0 || age > 3.2) continue;

      vec2 diff = (uv - rp.xy) * aspect;
      float dist = length(diff);
      float front = age * 0.48;
      float band = exp(-pow((dist - front) * 14.0, 2.0));
      float decay = exp(-age * 1.45) * rp.w;
      h += sin((dist - front) * 44.0) * band * decay * 0.35;
    }

    return h;
  }

  // Dual-layer interference caustic web
  float caustics(vec2 uv, float t) {
    vec2 p = uv * 6.5;
    float c1 = sin(p.x * 1.7 + t * 1.1 + sin(p.y * 1.9 - t * 0.9));
    float c2 = sin(p.y * 2.1 - t * 1.3 + sin(p.x * 1.5 + t * 0.8));
    float web = abs(c1 + c2);
    return pow(clamp(1.0 - web * 0.55, 0.0, 1.0), 3.2);
  }

  void main() {
    if (u_opacity <= 0.005) discard;

    vec2 uv = v_uv;
    float t = u_time;

    // Finite-difference surface normal for realistic light refraction & specular glints
    float eps = 0.004;
    float hC = waveHeight(uv, t);
    float hR = waveHeight(uv + vec2(eps, 0.0), t);
    float hU = waveHeight(uv + vec2(0.0, eps), t);

    vec3 normal = normalize(vec3((hC - hR) * 6.5, (hC - hU) * 6.5, 1.0));
    vec3 lightDir = normalize(vec3(0.35, 0.65, 0.85));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfVec = normalize(lightDir + viewDir);

    float diff = clamp(dot(normal, lightDir), 0.0, 1.0);
    float spec = pow(clamp(dot(normal, halfVec), 0.0, 1.0), 42.0);
    float fresnel = pow(1.0 - clamp(dot(normal, viewDir), 0.0, 1.0), 2.4);

    // Beer-Lambert depth gradient (brighter near top, richer deep color below)
    float depthMix = smoothstep(0.0, 1.0, uv.y);
    vec3 baseCol = mix(u_deep, u_mid, depthMix * 0.85 + hC * 0.25);
    baseCol = mix(baseCol, u_crest, smoothstep(0.55, 1.0, uv.y) * 0.55 + fresnel * 0.35);

    // Refracted underwater caustic shimmer
    vec2 refractedUv = uv + normal.xy * 0.035;
    float caust = caustics(refractedUv, t) * (0.22 + 0.35 * uv.y);

    vec3 finalCol = baseCol * (0.86 + 0.24 * diff);
    finalCol += u_crest * caust * 0.65;
    finalCol += vec3(1.0) * spec * 0.42;

    gl_FragColor = vec4(finalCol, u_opacity);
  }
`;

export const WaterCausticShader: React.FC<WaterCausticShaderProps> = ({ colorRef }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false });
    if (!gl) return; // Falls back cleanly to 2D canvas layer

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT_SRC));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG_SRC));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uDeep = gl.getUniformLocation(prog, "u_deep");
    const uMid = gl.getUniformLocation(prog, "u_mid");
    const uCrest = gl.getUniformLocation(prog, "u_crest");
    const uOpacity = gl.getUniformLocation(prog, "u_opacity");
    const uRipples = gl.getUniformLocation(prog, "u_ripples");

    const rippleData = new Float32Array(12 * 4);
    let rippleIdx = 0;
    let lastSpawn = 0;
    const startTime = performance.now();

    const pushRipple = (clientX: number, clientY: number, strength: number) => {
      if (prefersReducedMotion) return;
      const nowSec = (performance.now() - startTime) * 0.001;
      const offset = rippleIdx * 4;
      rippleData[offset] = clientX / Math.max(window.innerWidth, 1);
      rippleData[offset + 1] = 1.0 - clientY / Math.max(window.innerHeight, 1);
      rippleData[offset + 2] = nowSec;
      rippleData[offset + 3] = strength;
      rippleIdx = (rippleIdx + 1) % 12;
    };

    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastSpawn > 75) {
        pushRipple(e.clientX, e.clientY, 0.72);
        lastSpawn = now;
      }
    };

    const onDown = (e: PointerEvent) => pushRipple(e.clientX, e.clientY, 1.45);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const render = (now: number) => {
      const t = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      const c = colorRef.current;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (c.opacity > 0.005) {
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, t);
        gl.uniform3fv(uDeep, c.deep);
        gl.uniform3fv(uMid, c.mid);
        gl.uniform3fv(uCrest, c.crest);
        gl.uniform1f(uOpacity, c.opacity);
        gl.uniform4fv(uRipples, rippleData);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [colorRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};
