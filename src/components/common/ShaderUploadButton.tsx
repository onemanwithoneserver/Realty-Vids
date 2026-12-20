import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { m, useReducedMotion } from "framer-motion";

const VERTEX_SHADER = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;
varying vec2 vUv;
uniform float uTime;
uniform float uHover;
uniform float uProgress;
uniform vec2 uPointer;
uniform vec2 uResolution;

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
    p = rot * p * 2.02 + vec2(0.16 * uTime, -0.11 * uTime);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(1.0, uResolution.y);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  float speed = 0.42 + uHover * 0.72 + uProgress * 0.9;
  float t = uTime * speed;

  vec2 q = vec2(fbm(p * 2.2 + vec2(t * 0.22, -t * 0.16)), fbm(p * 2.2 + vec2(1.7, 9.2)));
  float f = fbm(p * 2.5 + 1.45 * q + vec2(t * 0.18, t * 0.12));

  float causticWave = sin((p.x * 4.5 + p.y * 2.2) - t * 2.1 + f * 3.8) * 0.5 + 0.5;
  causticWave = pow(causticWave, 3.0) * (0.14 + 0.52 * uHover);

  vec2 ptr = vec2((uPointer.x - 0.5) * aspect, uPointer.y - 0.5);
  float dPtr = length(p - ptr);
  float pointerLens = exp(-dPtr * 3.6) * (0.22 + 0.55 * uHover);

  vec3 deepCrimson = vec3(0.54, 0.06, 0.13);
  vec3 brandCrimson = vec3(0.784, 0.118, 0.196);
  vec3 rubyGlow = vec3(0.95, 0.24, 0.34);
  vec3 pearlGlass = vec3(1.0, 0.86, 0.89);

  float energy = clamp(f * 0.88 + pointerLens * 0.55 + uProgress * 0.25 + mix(0.22, 0.44, uHover), 0.0, 1.3);
  vec3 col = mix(deepCrimson, brandCrimson, smoothstep(0.08, 0.48, energy));
  col = mix(col, rubyGlow, smoothstep(0.45, 0.88, energy));
  col = mix(col, pearlGlass, clamp(causticWave * 0.65 + pointerLens * 0.42, 0.0, 0.72));

  float topMeniscus = pow(max(0.0, 1.0 - abs(uv.y - 0.88) * 6.5), 2.5) * (0.22 + 0.38 * uHover);
  float bottomRefraction = pow(max(0.0, 1.0 - abs(uv.y - 0.14) * 5.2), 2.5) * (0.10 + 0.24 * uHover);
  col += vec3(1.0, 0.94, 0.96) * (topMeniscus + bottomRefraction);

  float alpha = mix(0.86, 0.64, clamp(uHover * 0.75 + causticWave * 0.35 + pointerLens * 0.2, 0.0, 1.0));
  gl_FragColor = vec4(col, alpha);
}
`;

export function CloudUploadGlyph({
  size = 18,
  animated = false,
  className = "",
}: {
  size?: number;
  animated?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`shrink-0 overflow-visible ${className}`}
      aria-hidden="true"
    >
      <path
        d="M7 18.25H16.5C18.9853 18.25 21 16.2353 21 13.75C21 11.4648 19.2964 9.57761 17.0906 9.29018C16.3652 6.53009 13.8548 4.5 10.875 4.5C7.35418 4.5 4.5 7.35418 4.5 10.875C4.5 11.1599 4.51869 11.4404 4.55486 11.7154C3.3574 12.3372 2.5 13.5914 2.5 15.0417C2.5 16.8136 3.93642 18.25 5.70833 18.25H7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <m.path
        d="M12 16V10M12 10L9.25 12.75M12 10L14.75 12.75"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={animated ? { y: [0, -2.5, 0] } : { y: 0 }}
        transition={
          animated
            ? { duration: 1.05, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.2 }
        }
      />
    </svg>
  );
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function PerimeterRedProgress({
  progress,
  active = true,
  rounded = "4px",
  strokeWidth = 2.5,
  className = "",
}: {
  progress: number;
  active?: boolean;
  rounded?: "4px" | "full";
  strokeWidth?: number;
  className?: string;
}) {
  const rawId = useId();
  const gradId = `rv-red-border-${rawId.replace(/:/g, "")}`;
  const clamped = Math.max(0, Math.min(100, progress));
  const radius = rounded === "full" ? "24px" : "4px";

  if (!active) return null;

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full overflow-visible z-20 ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8f0d1e" />
          <stop offset="48%" stopColor="#c81e32" />
          <stop offset="85%" stopColor="#ff2e4c" />
          <stop offset="100%" stopColor="#ff8596" />
        </linearGradient>
      </defs>

      <rect
        x={strokeWidth / 2}
        y={strokeWidth / 2}
        width={`calc(100% - ${strokeWidth}px)`}
        height={`calc(100% - ${strokeWidth}px)`}
        rx={radius}
        ry={radius}
        fill="none"
        stroke="rgba(200, 30, 50, 0.22)"
        strokeWidth={strokeWidth}
      />

      <rect
        x={strokeWidth / 2}
        y={strokeWidth / 2}
        width={`calc(100% - ${strokeWidth}px)`}
        height={`calc(100% - ${strokeWidth}px)`}
        rx={radius}
        ry={radius}
        fill="none"
        stroke="#ff2e4c"
        strokeWidth={strokeWidth + 3}
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="100"
        strokeDashoffset={100 - clamped}
        style={{
          filter: "blur(5px)",
          opacity: clamped > 0 ? 0.65 : 0,
          transition: "stroke-dashoffset 120ms linear, opacity 180ms ease",
        }}
      />

      <rect
        x={strokeWidth / 2}
        y={strokeWidth / 2}
        width={`calc(100% - ${strokeWidth}px)`}
        height={`calc(100% - ${strokeWidth}px)`}
        rx={radius}
        ry={radius}
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="100"
        strokeDashoffset={100 - clamped}
        style={{
          transition: "stroke-dashoffset 120ms linear",
        }}
      />
    </svg>
  );
}

export interface ShaderUploadButtonProps {
  label: string;
  loadingLabel?: string;
  icon?: ReactNode;
  onClick?: () => void;
  loading?: boolean;
  progress?: number;
  disabled?: boolean;
  size?: "md" | "lg";
  fullWidth?: boolean;
  asSpan?: boolean;
  className?: string;
}

export function ShaderUploadButton({
  label,
  loadingLabel = "Uploading",
  icon,
  onClick,
  loading = false,
  progress = 0,
  disabled = false,
  size = "lg",
  fullWidth = false,
  asSpan = false,
  className = "",
}: ShaderUploadButtonProps) {
  const reduceMotion = Boolean(useReducedMotion());
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hovered, setHovered] = useState(false);
  const stateRef = useRef({ hover: 0, progress: 0, px: 0.5, py: 0.5 });

  useEffect(() => {
    stateRef.current.hover = hovered ? 1 : 0;
  }, [hovered]);

  useEffect(() => {
    stateRef.current.progress = loading ? progress / 100 : 0;
  }, [loading, progress]);

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, "uTime");
    const uHover = gl.getUniformLocation(program, "uHover");
    const uProgress = gl.getUniformLocation(program, "uProgress");
    const uPointer = gl.getUniformLocation(program, "uPointer");
    const uResolution = gl.getUniformLocation(program, "uResolution");

    let smoothHover = 0;
    let smoothProg = 0;
    let rafId = 0;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(2, Math.round(rect.width * dpr));
      const h = Math.max(2, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };
    resize();

    const render = (now: number) => {
      resize();
      smoothHover += (stateRef.current.hover - smoothHover) * 0.1;
      smoothProg += (stateRef.current.progress - smoothProg) * 0.12;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform1f(uHover, smoothHover);
      gl.uniform1f(uProgress, smoothProg);
      gl.uniform2f(uPointer, stateRef.current.px, stateRef.current.py);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [reduceMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    stateRef.current.px = (e.clientX - rect.left) / rect.width;
    stateRef.current.py = 1 - (e.clientY - rect.top) / rect.height;
  };

  const sizeClass =
    size === "lg"
      ? "h-12 px-7 text-[13.5px] gap-2.5"
      : "h-10 px-5 text-[12.5px] gap-2";

  const sharedClasses = `group/shader relative isolate inline-flex items-center justify-center rounded-full font-bold tracking-[-0.01em] text-white select-none backdrop-blur-2xl backdrop-saturate-200 transition-all duration-300 ${sizeClass} ${
    fullWidth ? "w-full" : ""
  } ${
    disabled
      ? "opacity-55 cursor-not-allowed"
      : "cursor-pointer hover:scale-[1.035] active:scale-[0.97]"
  } ${
    hovered
      ? "shadow-[0_18px_40px_rgba(200,30,50,0.38),0_0_0_5px_rgba(200,30,50,0.14),inset_0_1.5px_1px_rgba(255,255,255,0.72),inset_0_-1.5px_2px_rgba(255,190,200,0.35)]"
      : "shadow-[0_12px_30px_rgba(200,30,50,0.3),inset_0_1.5px_1px_rgba(255,255,255,0.48),inset_0_-1px_2px_rgba(120,10,25,0.28)]"
  } ${className}`;

  const leadingIcon = icon ?? (
    <CloudUploadGlyph size={size === "lg" ? 18 : 16} animated={hovered && !reduceMotion} />
  );

  const inner = (
    <>
      <span
        className={`pointer-events-none absolute inset-0 rounded-full overflow-hidden transition-colors duration-300 ${
          hovered ? "bg-[#c81e32]/58" : "bg-[#c81e32]/84"
        }`}
      >
        {!reduceMotion && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="w-full h-full block"
          />
        )}

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-3 top-[1.5px] h-[44%] rounded-full bg-white/25 blur-[2px] transition-opacity duration-300 ${
            hovered ? "opacity-90" : "opacity-50"
          }`}
        />

        {!reduceMotion && (
          <m.span
            aria-hidden="true"
            initial={false}
            animate={
              hovered
                ? { x: ["-135%", "225%"], opacity: [0, 0.85, 0] }
                : { x: "-135%", opacity: 0 }
            }
            transition={
              hovered
                ? { duration: 1.15, ease: [0.22, 1, 0.36, 1], repeat: Infinity, repeatDelay: 0.45 }
                : { duration: 0.2 }
            }
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-20 bg-white/35 blur-[6px]"
          />
        )}

        <span
          className={`absolute inset-0 rounded-full ring-1 ring-inset transition-all duration-300 ${
            hovered ? "ring-white/75" : "ring-white/32 group-hover/shader:ring-white/60"
          }`}
        />
      </span>

      <PerimeterRedProgress
        progress={loading ? progress : 0}
        active={loading}
        rounded="full"
        strokeWidth={2.75}
      />

      <span className="relative z-10 inline-flex items-center justify-center gap-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.38)]">
        {loading ? (
          <>
            <CloudUploadGlyph size={size === "lg" ? 17 : 15} animated={!reduceMotion} />
            <span className="tabular">
              {loadingLabel} · {Math.round(progress)}%
            </span>
          </>
        ) : (
          <>
            {leadingIcon}
            <span>{label}</span>
          </>
        )}
      </span>
    </>
  );

  if (asSpan) {
    return (
      <span
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onPointerMove={handlePointerMove}
        className={sharedClasses}
      >
        {inner}
      </span>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled || loading}
      onClick={onClick}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerMove={handlePointerMove}
      className={sharedClasses}
    >
      {inner}
    </button>
  );
}
