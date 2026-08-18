"use client";

import { useEffect, useRef, useState } from "react";

export default function CentenaryHero3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
      const y = (e.clientY / innerHeight - 0.5) * 2;
      setMousePos((prev) => ({ ...prev, targetX: x, targetY: y }));
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // 3D Particles Array
    interface Particle3D {
      x: number;
      y: number;
      z: number;
      size: number;
      color: string;
      speed: number;
      angle: number;
      radius: number;
    }

    const particles: Particle3D[] = [];
    const count = 180;
    const colors = ["#fbbf24", "#f59e0b", "#d97706", "#ffffff", "#818cf8", "#c084fc"];

    for (let i = 0; i < count; i++) {
      const radius = 80 + Math.random() * 320;
      const angle = Math.random() * Math.PI * 2;
      particles.push({
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        z: (Math.random() - 0.5) * 500,
        size: 1 + Math.random() * 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: (Math.random() * 0.008 + 0.002) * (Math.random() > 0.5 ? 1 : -1),
        angle,
        radius,
      });
    }

    let rotationX = 0;
    let rotationY = 0;
    let curMouseX = 0;
    let curMouseY = 0;

    const render = () => {
      // Smooth mouse interpolation
      curMouseX += (mousePos.targetX - curMouseX) * 0.05;
      curMouseY += (mousePos.targetY - curMouseY) * 0.05;

      rotationX += 0.003;
      rotationY += 0.004;

      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2 + curMouseX * 40;
      const centerY = height / 2 + curMouseY * 30;
      const focalLength = 350;

      // Draw Orbiting 3D Golden Rings
      const ringCount = 3;
      for (let r = 0; r < ringCount; r++) {
        const ringRadius = 160 + r * 70;
        const ringAngle = rotationX * (r + 1) * 0.7;

        ctx.save();
        ctx.translate(centerX, centerY);

        // 3D Tilt transformation
        const tiltY = curMouseX * 0.3 + Math.sin(rotationY + r) * 0.2;
        const tiltX = curMouseY * 0.3 + Math.cos(rotationX + r) * 0.2;

        ctx.beginPath();
        const segments = 60;
        for (let s = 0; s <= segments; s++) {
          const theta = (s / segments) * Math.PI * 2;
          // 3D coordinates on the ring
          let rx = Math.cos(theta) * ringRadius;
          let ry = Math.sin(theta) * ringRadius * Math.cos(tiltX);
          let rz = Math.sin(theta) * ringRadius * Math.sin(tiltX) + rx * Math.sin(tiltY);

          // Rotate with angle
          const rotZ = theta + ringAngle;
          rx = Math.cos(rotZ) * ringRadius;
          ry = Math.sin(rotZ) * ringRadius * 0.45;

          const scale = focalLength / (focalLength + rz + 100);
          const px = rx * scale;
          const py = ry * scale + rz * 0.2;

          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }

        ctx.strokeStyle = r === 0
          ? "rgba(245, 158, 11, 0.45)"
          : r === 1
          ? "rgba(251, 191, 36, 0.25)"
          : "rgba(129, 140, 248, 0.2)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }

      // Sort particles by Z depth for realistic 3D occlusion
      particles.sort((a, b) => b.z - a.z);

      // Render 3D Particles
      particles.forEach((p) => {
        p.angle += p.speed;
        const x3d = Math.cos(p.angle) * p.radius;
        const y3d = Math.sin(p.angle) * p.radius * 0.6;
        const z3d = p.z + Math.sin(rotationX + p.angle) * 80;

        const scale = focalLength / (focalLength + z3d + 200);
        if (scale <= 0) return;

        const projX = centerX + x3d * scale;
        const projY = centerY + y3d * scale;
        const projSize = Math.max(0.5, p.size * scale);
        const alpha = Math.min(1, Math.max(0.15, (z3d + 300) / 600));

        ctx.save();
        ctx.beginPath();
        ctx.arc(projX, projY, projSize, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = projSize * 4;
        ctx.fill();
        ctx.restore();
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [mousePos.targetX, mousePos.targetY]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Radial 3D Lighting Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-amber-500/20 via-yellow-500/10 to-indigo-600/15 rounded-full blur-3xl pointer-events-none animate-pulse duration-[6000ms]" />
    </div>
  );
}
