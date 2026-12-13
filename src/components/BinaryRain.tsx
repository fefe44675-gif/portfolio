import { useEffect, useRef } from "react";

const FOCAL = 600;
const CELL = 26;
const TRAIL = 12;
const DEPTH = 900;

type Stream = { x: number; y: number; z: number; speed: number; digits: number[] };
const bit = () => (Math.random() < 0.5 ? 0 : 1);

/** Cada dígito é desenhado uma vez e depois só copiado, o que deixa a animação leve. */
function sprite(text: string, color: string) {
  const image = document.createElement("canvas");
  image.width = image.height = 64;
  const ctx = image.getContext("2d")!;
  ctx.font = "600 46px 'JetBrains Mono Variable', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.fillText(text, 32, 34);
  return image;
}

/**
 * Binários caindo em profundidade, atrás do topo da página. A perspectiva acompanha o ponteiro,
 * um clique acelera a queda e, ao rolar, os dígitos passam pela câmera e saem de cena.
 * Roda somente no navegador do visitante.
 */
export function BinaryRain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const stage = canvas.parentElement!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let glyphs: HTMLCanvasElement[][] = [];
    let streams: Stream[] = [];
    let width = 0, height = 0, frame = 0, last = 0, time = 0, boost = 1, visible = true;
    let aimX = 0, aimY = 0, lookX = 0, lookY = 0;

    const spawn = (y: number): Stream => ({
      x: (Math.random() - 0.5) * width * 1.9,
      y,
      z: Math.random() * DEPTH,
      speed: 70 + Math.random() * 130,
      digits: Array.from({ length: TRAIL }, bit),
    });

    const draw = (seconds: number) => {
      time += seconds;
      lookX += (aimX - lookX) * Math.min(seconds * 3, 1);
      lookY += (aimY - lookY) * Math.min(seconds * 3, 1);
      const exit = Math.min(Math.max(scrollY / (height * 0.75), 0), 1);
      const yaw = lookX * 0.45 + Math.sin(time * 0.25) * 0.12;
      const cos = Math.cos(yaw), sin = Math.sin(yaw);
      ctx.clearRect(0, 0, width, height);
      if (exit === 1) return;

      const placed = streams.map((s) => {
        s.y += s.speed * boost * seconds;
        if (s.y - TRAIL * CELL > height) Object.assign(s, spawn(-height * (0.5 + Math.random() * 0.6)));
        if (Math.random() < seconds * 3) s.digits[Math.floor(Math.random() * TRAIL)] = bit();
        const offset = s.z - DEPTH / 2;
        return { s, x: s.x * cos - offset * sin, z: s.x * sin + offset * cos + DEPTH / 2 - exit * DEPTH * 1.3 };
      });
      placed.sort((a, b) => b.z - a.z);

      for (const { s, x, z } of placed) {
        if (z < -FOCAL * 0.6) continue;
        const scale = FOCAL / (FOCAL + z);
        const size = 30 * scale;
        const sx = width / 2 + x * scale;
        if (sx < -size || sx > width + size) continue;
        const fade = Math.min(Math.max(1.35 - z / DEPTH, 0.35), 1) * (1 - exit);
        for (let i = 0; i < TRAIL; i++) {
          const sy = height / 2 + (s.y - i * CELL - height / 2 - lookY * z * 0.12) * scale;
          if (sy < -size || sy > height + size) continue;
          ctx.globalAlpha = fade * (1 - i / TRAIL);
          ctx.drawImage(glyphs[i === 0 ? 1 : 0][s.digits[i]], sx - size / 2, sy - size / 2, size, size);
        }
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      streams = Array.from({ length: Math.min(Math.round(width / 16), 90) }, () => spawn(Math.random() * height * 1.2));
      draw(0);
    };

    const tick = (now: number) => {
      const seconds = Math.min((now - last) / 1000 || 0, 0.05);
      last = now;
      boost += (1 - boost) * seconds * 2;
      draw(seconds);
      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    const move = (e: PointerEvent) => {
      const box = stage.getBoundingClientRect();
      aimX = (e.clientX - box.left) / box.width - 0.5;
      aimY = (e.clientY - box.top) / box.height - 0.5;
    };
    const press = () => { boost = 6; };
    const scroll = () => still && draw(0);

    const load = () => {
      glyphs = [["#34c78a", "#34c78a"], ["#e2fff1", "#e2fff1"]].map((colors) => colors.map((color, digit) => sprite(String(digit), color)));
    };
    load();
    document.fonts.ready.then(load);

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && !still) { last = performance.now(); frame = requestAnimationFrame(tick); }
    });
    seen.observe(canvas);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerdown", press);
    addEventListener("scroll", scroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      seen.disconnect();
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerdown", press);
      removeEventListener("scroll", scroll);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="rain pointer-events-none absolute inset-0 h-full w-full" />;
}
