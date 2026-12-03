"use client";

import { useEffect, useRef } from "react";

/**
 * Animação sobre a grelha de fundo: aparecem pontos em interseções aleatórias
 * e ligam-se aos vizinhos por linhas que seguem a grelha, formando reticulados
 * que vão crescendo e desaparecendo.
 *
 * `cellSize` tem de ser igual ao tamanho das células do `.bg-grid`
 * (o `background-size` no teu CSS) para os pontos caírem nas interseções.
 */
type Props = {
  className?: string;
  cellSize?: number;
  /** Cor em "r, g, b" */
  color?: string;
  /** Máximo de pontos visíveis ao mesmo tempo */
  maxNodes?: number;
  /** Intervalo (ms) entre novos pontos */
  spawnEvery?: number;
  /** Distância máxima (em células) para dois pontos se ligarem */
  maxLinkDistance?: number;
};

type Node = {
  x: number; // coluna
  y: number; // linha
  born: number;
  life: number;
};

type Link = {
  a: Node;
  b: Node;
  corner: { x: number; y: number }; // canto do "L" (em células)
  born: number;
  duration: number; // tempo a desenhar a linha
};

const FADE_IN = 500;
const FADE_OUT = 1200;
const MAX_DEGREE = 3;

export default function GridNetwork({
  className,
  cellSize = 60,
  color = "0, 168, 232",
  maxNodes = 28,
  spawnEvery = 650,
  maxLinkDistance = 4,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    // Respeita quem prefere menos movimento
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let nodes: Node[] = [];
    let links: Link[] = [];
    let lastSpawn = 0;
    let raf = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.floor(width / cellSize);
      rows = Math.floor(height / cellSize);
      // remove o que ficou fora da área
      nodes = nodes.filter((n) => n.x <= cols && n.y <= rows);
      links = links.filter((l) => nodes.includes(l.a) && nodes.includes(l.b));
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const alphaOf = (born: number, end: number, now: number) => {
      const fadeIn = Math.min(1, (now - born) / FADE_IN);
      const fadeOut = Math.min(1, (end - now) / FADE_OUT);
      return Math.max(0, Math.min(fadeIn, fadeOut));
    };

    const degree = (n: Node) =>
      links.reduce((acc, l) => acc + (l.a === n || l.b === n ? 1 : 0), 0);

    const spawn = (now: number) => {
      if (nodes.length >= maxNodes || cols < 2 || rows < 2) return;

      // interseção aleatória livre (evita as bordas)
      let x = 0;
      let y = 0;
      let tries = 0;
      do {
        x = 1 + Math.floor(Math.random() * (cols - 1));
        y = 1 + Math.floor(Math.random() * (rows - 1));
        tries++;
      } while (nodes.some((n) => n.x === x && n.y === y) && tries < 20);
      if (tries >= 20) return;

      const node: Node = { x, y, born: now, life: 6000 + Math.random() * 5000 };

      // liga aos vizinhos mais próximos
      const neighbours = nodes
        .map((n) => ({ n, d: Math.abs(n.x - x) + Math.abs(n.y - y) }))
        .filter(({ n, d }) => d > 0 && d <= maxLinkDistance && degree(n) < MAX_DEGREE)
        .sort((a, b) => a.d - b.d)
        .slice(0, 1 + Math.floor(Math.random() * 2));

      nodes.push(node);

      neighbours.forEach(({ n, d }, i) => {
        // caminho em "L" para acompanhar as linhas da grelha
        const corner = Math.random() < 0.5 ? { x: n.x, y } : { x, y: n.y };
        links.push({
          a: node,
          b: n,
          corner,
          born: now + 250 + i * 200,
          duration: 300 + d * 180,
        });
      });
    };

    const drawLink = (l: Link, now: number) => {
      if (now < l.born) return;

      const alpha = Math.min(
        alphaOf(l.a.born, l.a.born + l.a.life, now),
        alphaOf(l.b.born, l.b.born + l.b.life, now),
      );
      if (alpha <= 0) return;

      const p0 = { x: l.a.x * cellSize, y: l.a.y * cellSize };
      const p1 = { x: l.corner.x * cellSize, y: l.corner.y * cellSize };
      const p2 = { x: l.b.x * cellSize, y: l.b.y * cellSize };
      const len1 = Math.hypot(p1.x - p0.x, p1.y - p0.y);
      const len2 = Math.hypot(p2.x - p1.x, p2.y - p1.y);

      const t = Math.min(1, (now - l.born) / l.duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const drawn = (len1 + len2) * eased;

      let tip: { x: number; y: number };
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      if (drawn <= len1) {
        const k = len1 ? drawn / len1 : 1;
        tip = { x: p0.x + (p1.x - p0.x) * k, y: p0.y + (p1.y - p0.y) * k };
      } else {
        ctx.lineTo(p1.x, p1.y);
        const k = len2 ? (drawn - len1) / len2 : 1;
        tip = { x: p1.x + (p2.x - p1.x) * k, y: p1.y + (p2.y - p1.y) * k };
      }
      ctx.lineTo(tip.x, tip.y);

      ctx.strokeStyle = `rgba(${color}, ${0.45 * alpha})`;
      ctx.lineWidth = 1;
      ctx.shadowColor = `rgba(${color}, ${0.8 * alpha})`;
      ctx.shadowBlur = 6;
      ctx.stroke();

      // "cabeça" brilhante enquanto a linha está a ser desenhada
      if (t < 1) {
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${0.9 * alpha})`;
        ctx.shadowBlur = 10;
        ctx.fill();
      }
    };

    const drawNode = (n: Node, now: number) => {
      const alpha = alphaOf(n.born, n.born + n.life, now);
      if (alpha <= 0) return;
      const cx = n.x * cellSize;
      const cy = n.y * cellSize;

      // pulso ao nascer
      const age = now - n.born;
      if (age < 900) {
        const k = age / 900;
        ctx.beginPath();
        ctx.arc(cx, cy, 2 + k * 12, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${color}, ${0.6 * (1 - k)})`;
        ctx.lineWidth = 1;
        ctx.shadowBlur = 0;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(cx, cy, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color}, ${alpha})`;
      ctx.shadowColor = `rgba(${color}, ${alpha})`;
      ctx.shadowBlur = 8;
      ctx.fill();
    };

    const loop = (now: number) => {
      if (now - lastSpawn > spawnEvery) {
        spawn(now);
        lastSpawn = now;
      }

      nodes = nodes.filter((n) => now < n.born + n.life);
      links = links.filter((l) => nodes.includes(l.a) && nodes.includes(l.b));

      ctx.clearRect(0, 0, width, height);
      links.forEach((l) => drawLink(l, now));
      nodes.forEach((n) => drawNode(n, now));

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [cellSize, color, maxNodes, spawnEvery, maxLinkDistance]);

  return (
    <div aria-hidden className={className}>
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  );
}