import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface NeuralLatticeProps {
  prefersReducedMotion: boolean;
}

interface NodePoint {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  layer: number;
  phase: number;
  radius: number;
  accent: boolean;
}

interface Edge {
  from: number;
  to: number;
  weight: number;
}

interface Impulse {
  edgeIndex: number;
  progress: number;
  speed: number;
}

const LAYER_COUNTS = [4, 5, 5, 3];

export function NeuralLattice({ prefersReducedMotion }: NeuralLatticeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const nodes: NodePoint[] = [];
    const edges: Edge[] = [];
    const impulses: Impulse[] = [];

    const buildGraph = () => {
      nodes.length = 0;
      edges.length = 0;
      impulses.length = 0;

      const padX = width * 0.13;
      const padY = height * 0.16;
      const usableW = Math.max(width - padX * 2, 120);
      const usableH = Math.max(height - padY * 2, 120);

      const layerOffsets: number[] = [];
      let cursor = 0;

      LAYER_COUNTS.forEach((count, layerIdx) => {
        layerOffsets.push(cursor);
        const lx = padX + (usableW * layerIdx) / (LAYER_COUNTS.length - 1);
        for (let i = 0; i < count; i++) {
          const frac = count === 1 ? 0.5 : i / (count - 1);
          const stagger = (layerIdx % 2 === 1 ? 0.035 : -0.02) * usableH;
          const ly = padY + frac * usableH + (i % 2 === 0 ? stagger * 0.5 : -stagger * 0.5);
          nodes.push({
            baseX: lx,
            baseY: ly,
            x: lx,
            y: ly,
            layer: layerIdx,
            phase: layerIdx * 1.3 + i * 0.9,
            radius: layerIdx === 0 || layerIdx === LAYER_COUNTS.length - 1 ? 3.4 : 2.9,
            accent: (layerIdx + i) % 3 === 1,
          });
          cursor++;
        }
      });

      // Sparse, intentional geometric connections between consecutive layers
      for (let l = 0; l < LAYER_COUNTS.length - 1; l++) {
        const startA = layerOffsets[l];
        const countA = LAYER_COUNTS[l];
        const startB = layerOffsets[l + 1];
        const countB = LAYER_COUNTS[l + 1];

        for (let a = 0; a < countA; a++) {
          for (let b = 0; b < countB; b++) {
            const normA = a / Math.max(countA - 1, 1);
            const normB = b / Math.max(countB - 1, 1);
            if (Math.abs(normA - normB) <= 0.52 || (a + b) % 4 === 0) {
              edges.push({
                from: startA + a,
                to: startB + b,
                weight: Math.abs(normA - normB) < 0.2 ? 1 : 0.45,
              });
            }
          }
        }
      }

      // A few calm signal impulses traversing selected paths
      const step = Math.max(1, Math.floor(edges.length / 8));
      for (let i = 0; i < edges.length; i += step) {
        impulses.push({
          edgeIndex: i,
          progress: (i * 0.17) % 1,
          speed: 0.0032 + (i % 3) * 0.0009,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGraph();
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (timeMs: number) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Subtle structural concentric guides
      const cx = width * 0.5;
      const cy = height * 0.5;
      ctx.save();
      ctx.strokeStyle = 'rgba(245, 243, 238, 0.045)';
      ctx.lineWidth = 1;
      [0.24, 0.39].forEach((factor) => {
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(width, height) * factor, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      // Update node positions gently
      const pointer = pointerRef.current;
      for (const node of nodes) {
        const driftX = prefersReducedMotion ? 0 : Math.sin(t * 0.75 + node.phase) * 3.5;
        const driftY = prefersReducedMotion ? 0 : Math.cos(t * 0.65 + node.phase) * 4.2;

        let pullX = 0;
        let pullY = 0;
        if (pointer.active && !prefersReducedMotion) {
          const dx = pointer.x - node.baseX;
          const dy = pointer.y - node.baseY;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            const strength = (1 - dist / 140) * 6;
            pullX = (dx / dist) * strength;
            pullY = (dy / dist) * strength;
          }
        }

        node.x = node.baseX + driftX + pullX;
        node.y = node.baseY + driftY + pullY;
      }

      // Draw edges
      for (const edge of edges) {
        const a = nodes[edge.from];
        const b = nodes[edge.to];
        if (!a || !b) continue;

        let highlight = 0;
        if (pointer.active) {
          const midX = (a.x + b.x) * 0.5;
          const midY = (a.y + b.y) * 0.5;
          const dist = Math.hypot(pointer.x - midX, pointer.y - midY);
          highlight = Math.max(0, 1 - dist / 130);
        }

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        if (highlight > 0.15) {
          ctx.strokeStyle = `rgba(82, 123, 255, ${0.18 + highlight * 0.42})`;
          ctx.lineWidth = 1.15;
        } else if (edge.weight > 0.8) {
          ctx.strokeStyle = 'rgba(82, 123, 255, 0.2)';
          ctx.lineWidth = 0.9;
        } else {
          ctx.strokeStyle = 'rgba(245, 243, 238, 0.08)';
          ctx.lineWidth = 0.75;
        }
        ctx.stroke();
      }

      // Draw calm travelling signal impulses
      if (!prefersReducedMotion) {
        for (const imp of impulses) {
          imp.progress += imp.speed;
          if (imp.progress > 1) imp.progress = 0;
          const edge = edges[imp.edgeIndex];
          if (!edge) continue;
          const a = nodes[edge.from];
          const b = nodes[edge.to];
          if (!a || !b) continue;

          const ix = a.x + (b.x - a.x) * imp.progress;
          const iy = a.y + (b.y - a.y) * imp.progress;

          ctx.beginPath();
          ctx.arc(ix, iy, 1.9, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(82, 123, 255, 0.88)';
          ctx.fill();
        }
      }

      // Draw nodes
      for (const node of nodes) {
        let proximity = 0;
        if (pointer.active) {
          const dist = Math.hypot(pointer.x - node.x, pointer.y - node.y);
          proximity = Math.max(0, 1 - dist / 110);
        }

        // Subtle outer ring for accent or hovered nodes
        if (node.accent || proximity > 0.2) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + 4 + proximity * 2, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(82, 123, 255, ${0.22 + proximity * 0.45})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + proximity * 0.9, 0, Math.PI * 2);
        ctx.fillStyle =
          node.accent || proximity > 0.25 ? '#527BFF' : 'rgba(245, 243, 238, 0.82)';
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReducedMotion]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[24px] border border-[#F5F3EE]/12 bg-[#14171F]/80 p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)]"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
    >
      {/* Subtle architectural corner grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(245,243,238,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,243,238,0.04) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Top micro header */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#F5F3EE]/8 pb-3">
        <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#527BFF]" />
          Neural Architecture
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#A1A1AA]/75">
          Latent Graph
        </span>
      </div>

      {/* Canvas stage */}
      <div className="relative z-10 h-[270px] w-full sm:h-[330px] lg:h-[370px]">
        <canvas
          ref={canvasRef}
          aria-label="Abstract neural network topology visualization"
          className="h-full w-full"
        />
      </div>

      {/* Bottom micro footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#F5F3EE]/8 pt-3 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#A1A1AA]">
        <span>4 Layers · 17 Nodes</span>
        <span className="text-[#527BFF]">Interactive Topology</span>
      </div>
    </motion.div>
  );
}
