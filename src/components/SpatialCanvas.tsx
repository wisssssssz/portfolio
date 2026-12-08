import { useEffect, useRef } from 'react';
import { scrollStore } from '../utils/scrollEngine';

export type PolarityTheme = 'noir' | 'invert';

interface SpatialCanvasProps {
  polarity: PolarityTheme;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface StarParticle {
  x: number;
  y: number;
  z: number;
  prevZ: number;
  size: number;
  speed: number;
  alpha: number;
}

function createIcosahedron(): { vertices: Vec3[]; edges: [number, number][] } {
  const phi = (1 + Math.sqrt(5)) / 2;
  const raw: [number, number, number][] = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ];

  const vertices = raw.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return { x: x / len, y: y / len, z: z / len };
  });

  const edges: [number, number][] = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const dist = Math.hypot(
        vertices[i].x - vertices[j].x,
        vertices[i].y - vertices[j].y,
        vertices[i].z - vertices[j].z,
      );
      if (dist < 1.15) {
        edges.push([i, j]);
      }
    }
  }
  return { vertices, edges };
}

function rotatePoint(p: Vec3, rx: number, ry: number, rz = 0): Vec3 {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  if (rz === 0) return { x: x1, y: y2, z: z2 };
  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);
  return {
    x: x1 * cosZ - y2 * sinZ,
    y: x1 * sinZ + y2 * cosZ,
    z: z2,
  };
}

export function SpatialCanvas({ polarity }: SpatialCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const polarityRef = useRef<PolarityTheme>(polarity);
  polarityRef.current = polarity;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const { vertices, edges } = createIcosahedron();

    const stars: StarParticle[] = Array.from({ length: 150 }, () => {
      const z = Math.random() * 1.8 + 0.2;
      return {
        x: (Math.random() - 0.5) * 2.5,
        y: (Math.random() - 0.5) * 2.5,
        z,
        prevZ: z,
        size: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.0007 + 0.00025,
        alpha: Math.random() * 0.65 + 0.2,
      };
    });

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      pointer.active = true;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let rafId = 0;
    let t = 0;

    const render = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const isNoir = polarityRef.current === 'noir';
      const inkRgb = isNoir ? '255, 255, 255' : '12, 12, 14';
      const midRgb = isNoir ? '161, 161, 170' : '82, 82, 91';

      const scrollProg = scrollStore.progress;
      const scrollVel = scrollStore.velocity;
      const warpBoost = 1 + Math.min(18, Math.abs(scrollVel)) * 0.85;

      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      if (!prefersReducedMotion) {
        t += 0.004 + Math.min(0.015, Math.abs(scrollVel) * 0.0005);
      }

      // Dynamic core travel along an arc as you scroll down the page
      const coreX =
        width * (width > 960 ? 0.72 - Math.sin(scrollProg * Math.PI) * 0.22 : 0.5) +
        pointer.x * 26;
      const coreY =
        height * (0.43 + Math.sin(scrollProg * Math.PI * 2) * 0.08) +
        pointer.y * 18;

      // Monochrome atmospheric halo
      const grad = ctx.createRadialGradient(
        coreX,
        coreY,
        15,
        coreX,
        coreY,
        Math.min(width, height) * 0.54,
      );
      grad.addColorStop(0, `rgba(${inkRgb}, ${isNoir ? 0.085 : 0.065})`);
      grad.addColorStop(1, `rgba(${inkRgb}, 0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Perspective architectural floor grid driven by scroll Y
      ctx.save();
      const horizonY = height * 0.76 - scrollProg * 65;
      const gridAlpha = isNoir ? 0.06 : 0.07;
      ctx.strokeStyle = `rgba(${inkRgb}, ${gridAlpha})`;
      ctx.lineWidth = 0.8;
      const vpX = width * 0.5 + pointer.x * 40;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(vpX + i * 24, horizonY);
        ctx.lineTo(vpX + i * 195, height + 20);
        ctx.stroke();
      }
      const zStep = (scrollStore.y * 0.45) % 45;
      for (let row = 0; row < 8; row++) {
        const ratio = Math.pow((row * 45 + zStep) / 360, 1.85);
        const y = horizonY + ratio * (height - horizonY + 40);
        if (y >= horizonY && y <= height) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
      }
      ctx.restore();

      // Starfield & scroll-velocity warp streaks
      const projectedStars: { sx: number; sy: number }[] = [];
      for (const s of stars) {
        s.prevZ = s.z;
        if (!prefersReducedMotion) {
          s.z -= s.speed * warpBoost;
          if (s.z <= 0.14) {
            s.z = 2.0;
            s.prevZ = 2.0;
            s.x = (Math.random() - 0.5) * 2.5;
            s.y = (Math.random() - 0.5) * 2.5;
          }
        }
        const perspective = 1 / s.z;
        const prevPerspective = 1 / s.prevZ;
        const sx = width * 0.5 + (s.x - pointer.x * 0.08) * width * 0.55 * perspective;
        const sy = height * 0.5 + (s.y - pointer.y * 0.08) * height * 0.55 * perspective;
        const px = width * 0.5 + (s.x - pointer.x * 0.08) * width * 0.55 * prevPerspective;
        const py = height * 0.5 + (s.y - pointer.y * 0.08) * height * 0.55 * prevPerspective;

        if (sx >= -20 && sx <= width + 20 && sy >= -20 && sy <= height + 20) {
          const depthAlpha = Math.min(1, (2.0 - s.z) * 0.52) * s.alpha;
          if (warpBoost > 1.8) {
            ctx.strokeStyle = `rgba(${inkRgb}, ${(depthAlpha * 0.85).toFixed(3)})`;
            ctx.lineWidth = s.size * 0.9;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(sx, sy);
            ctx.stroke();
          } else {
            ctx.fillStyle = `rgba(${inkRgb}, ${depthAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(sx, sy, s.size * Math.min(1.5, perspective * 0.65), 0, Math.PI * 2);
            ctx.fill();
          }
          projectedStars.push({ sx, sy });
        }
      }

      // Pointer magnetic constellation filaments
      if (pointer.active) {
        const mx = (pointer.targetX * 0.5 + 0.5) * width;
        const my = (pointer.targetY * 0.5 + 0.5) * height;
        ctx.lineWidth = 0.75;
        for (let i = 0; i < projectedStars.length; i++) {
          const a = projectedStars[i];
          const distMouse = Math.hypot(a.sx - mx, a.sy - my);
          if (distMouse < 175) {
            const lineAlpha = (1 - distMouse / 175) * 0.24;
            ctx.strokeStyle = `rgba(${inkRgb}, ${lineAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        }
      }

      // Scroll-reactive 3D Geodesic Wireframe Core (expands mid-page then tightens)
      const breath = 1 + Math.sin(scrollProg * Math.PI) * 0.34;
      const scale = Math.min(width, height) * (width > 960 ? 0.23 : 0.18) * breath;
      const rx = t * 0.65 + pointer.y * 0.45 + scrollProg * Math.PI * 2.4;
      const ry = t * 0.9 + pointer.x * 0.55 + scrollProg * Math.PI * 1.6;
      const rz = scrollVel * 0.012;

      const explodeFactor = Math.sin(scrollProg * Math.PI) * 0.22;

      const transformed = vertices.map((v, idx) => {
        const offset = 1 + (idx % 2 === 0 ? explodeFactor : -explodeFactor * 0.5);
        const r = rotatePoint({ x: v.x * offset, y: v.y * offset, z: v.z * offset }, rx, ry, rz);
        const perspective = 3.2 / (3.2 - r.z);
        return {
          x: coreX + r.x * scale * perspective,
          y: coreY + r.y * scale * perspective,
          z: r.z,
        };
      });

      const outerTransformed = vertices.map((v) => {
        const r = rotatePoint(v, -rx * 0.5, ry * 0.7, -rz);
        const perspective = 3.2 / (3.2 - r.z);
        return {
          x: coreX + r.x * scale * 1.44 * perspective,
          y: coreY + r.y * scale * 1.44 * perspective,
          z: r.z,
        };
      });

      // Outer faint geodesic wireframe
      ctx.lineWidth = 0.85;
      for (const [i, j] of edges) {
        const a = outerTransformed[i];
        const b = outerTransformed[j];
        const depth = ((a.z + b.z) * 0.5 + 1) * 0.5;
        ctx.strokeStyle = `rgba(${midRgb}, ${(0.08 + depth * 0.16).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Inner razor-sharp B&W icosahedron
      ctx.lineWidth = 1.25;
      for (const [i, j] of edges) {
        const a = transformed[i];
        const b = transformed[j];
        const depth = ((a.z + b.z) * 0.5 + 1) * 0.5;
        ctx.strokeStyle = `rgba(${inkRgb}, ${(0.16 + depth * 0.44).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Crisp orbital nodes
      for (const p of transformed) {
        const depth = (p.z + 1) * 0.5;
        ctx.fillStyle = `rgba(${inkRgb}, ${(0.35 + depth * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.9 + depth * 1.9, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dual tilted orbital rings responding to scroll angle
      ctx.save();
      ctx.translate(coreX, coreY);
      ctx.rotate(-0.32 + scrollProg * 1.25 + pointer.x * 0.08);
      ctx.strokeStyle = `rgba(${inkRgb}, 0.2)`;
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 9]);
      ctx.beginPath();
      ctx.ellipse(0, 0, scale * 1.66, scale * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.rotate(0.65 - scrollProg * 0.9);
      ctx.setLineDash([2, 12]);
      ctx.strokeStyle = `rgba(${midRgb}, 0.22)`;
      ctx.beginPath();
      ctx.ellipse(0, 0, scale * 1.85, scale * 0.34, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="spatial-canvas" aria-hidden="true" />;
}
