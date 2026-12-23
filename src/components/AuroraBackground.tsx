"use client";

import { useEffect, useRef } from "react";

const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse;
void main(){
  vec2 p = (gl_FragCoord.xy - .5*uRes) / uRes.y;
  vec2 m = (uMouse - .5) * vec2(uRes.x/uRes.y, 1.);
  float t = uTime * .12;
  vec2 q = p * 1.4;
  for (int i = 1; i < 5; i++) {
    float fi = float(i);
    q += .55/fi * vec2(sin(q.y*fi*1.7 + t*fi + m.x), cos(q.x*fi*1.3 - t*fi + m.y));
  }
  float f = .5 + .5*sin(q.x + q.y + t);
  float g = .5 + .5*cos(q.x*1.2 - q.y*.8 - t*1.3);
  vec3 col = mix(vec3(.05,.01,.18), vec3(.42,.12,.85), f);
  col = mix(col, vec3(.95,.35,.85), g*g*.6);
  col += .35 * exp(-3.5*length(p - m)) * vec3(.7,.4,1.);
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))*43758.5453) - .5) * .03;
  col *= mix(.55, 1., smoothstep(1.3, .2, length(p)));
  gl_FragColor = vec4(col, 1.);
}`;

// Full-screen WebGL shader: a domain-warped purple aurora that leans toward the cursor.
// Falls back to a CSS gradient if WebGL is unavailable; renders a single still frame for reduced motion.
export default function AuroraBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMouse = gl.getUniformLocation(prog, "uMouse");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let raf = 0;
    let visible = true;
    const start = performance.now();

    // The aurora is soft, so it is rendered at a fixed pixel budget and upscaled by CSS.
    // This keeps 4K screens as cheap as 1080p; quality drops further if frames run slow.
    const PIXEL_BUDGET = 900_000;
    let quality = 1;
    let ema = 16;
    let slow = 0;
    let last = performance.now();

    const resize = () => {
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      const scale = Math.min(1, Math.sqrt((PIXEL_BUDGET * quality) / (w * h)));
      canvas.width = Math.max(2, Math.round(w * scale));
      canvas.height = Math.max(2, Math.round(h * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      // Resizing clears the canvas: repaint in the same task so an empty frame is never shown.
      draw();
    };

    const adapt = () => {
      const now = performance.now();
      const dt = Math.min(now - last, 100);
      last = now;
      // Ignore the start-up window (page load + intro are always slow frames).
      if (now - start < 4000) return;
      ema += (dt - ema) * 0.1;
      slow = ema > 24 ? slow + 1 : 0;
      if (slow > 45 && quality > 0.3) {
        quality *= 0.75;
        slow = 0;
        resize();
      }
    };

    const draw = () => {
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      gl.uniform1f(uTime, (performance.now() - start) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = () => {
      if (visible) {
        draw();
        adapt();
      } else {
        last = performance.now();
      }
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = 1 - e.clientY / window.innerHeight;
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    resize();
    window.addEventListener("resize", resize);
    if (reduced) {
      draw();
    } else {
      window.addEventListener("pointermove", onMove);
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="aurora" aria-hidden="true" />;
}
