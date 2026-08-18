"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);

  // Particle system on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: {
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; color: string;
    }[] = [];

    const colors = ["#f59e0b", "#fbbf24", "#d97706", "#fcd34d", "#ffffff"];

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5 - 0.3,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.8 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.opacity -= 0.002;

        if (p.opacity <= 0 || p.y < -10) {
          p.x = Math.random() * canvas.width;
          p.y = canvas.height + 10;
          p.opacity = Math.random() * 0.8 + 0.2;
        }

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animFrameRef.current = requestAnimationFrame(animate);
    }

    animate();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, []);

  // Stage progression
  useEffect(() => {
    const timings = [400, 1200, 2000, 2800, 3400];
    const timers = timings.map((t, i) =>
      setTimeout(() => setStage(i + 1), t)
    );

    // Progress bar
    const start = Date.now();
    const total = 3800;
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - start;
      setProgress(Math.min((elapsed / total) * 100, 100));
    }, 16);

    // Complete
    const completeTimer = setTimeout(() => {
      clearInterval(progressInterval);
      onComplete();
    }, total);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(completeTimer);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="preloader-overlay"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(245,158,11,0.08) 0%, transparent 65%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-6 text-center px-6">
        {/* 100 — Large animated numeral */}
        <AnimatePresence>
          {stage >= 1 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.3, rotateX: -90 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              transition={{ duration: 0.9, ease: [0.175, 0.885, 0.32, 1.275] }}
              className="relative"
            >
              <span
                className="block font-display font-black select-none"
                style={{
                  fontSize: "clamp(8rem, 22vw, 16rem)",
                  lineHeight: 1,
                  background:
                    "linear-gradient(135deg, #d97706 0%, #f59e0b 40%, #fbbf24 60%, #d97706 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  textShadow: "none",
                  filter: "drop-shadow(0 0 40px rgba(245,158,11,0.6))",
                }}
              >
                ১০০
              </span>
              {/* Shimmer overlay */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                  mixBlendMode: "overlay",
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* School name */}
        <AnimatePresence>
          {stage >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="flex flex-col items-center gap-2"
            >
              <div
                className="h-px w-32 mb-3"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #f59e0b, transparent)",
                }}
              />
              <h1
                className="font-bold text-white"
                style={{
                  fontFamily: "'Hind Siliguri', sans-serif",
                  fontSize: "clamp(1.4rem, 5vw, 2.4rem)",
                  letterSpacing: "0.02em",
                }}
              >
                নামোশংকরবাটি উচ্চ বিদ্যালয়
              </h1>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtitle */}
        <AnimatePresence>
          {stage >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <p
                className="text-gold-gradient font-semibold"
                style={{
                  fontFamily: "'Hind Siliguri', sans-serif",
                  fontSize: "clamp(1rem, 3vw, 1.5rem)",
                  background:
                    "linear-gradient(135deg, #d97706, #fbbf24)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                ১০০ বছর পূর্তি উৎসব
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tagline */}
        <AnimatePresence>
          {stage >= 4 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7 }}
              className="text-white/50 text-sm md:text-base max-w-md"
              style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
            >
              এক শতাব্দীর গৌরব • ঐতিহ্য • ভালোবাসা
            </motion.p>
          )}
        </AnimatePresence>

        {/* Progress bar */}
        <AnimatePresence>
          {stage >= 1 && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "200px" }}
              className="mt-8"
            >
              <div
                className="rounded-full overflow-hidden"
                style={{
                  width: 200,
                  height: 3,
                  background: "rgba(255,255,255,0.1)",
                }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #d97706, #fbbf24)",
                    width: `${progress}%`,
                  }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <p className="text-white/30 text-xs mt-2 text-center">
                {Math.round(progress)}%
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Corner ornaments */}
      <div className="absolute top-6 left-6 opacity-30">
        <OrnamentCorner />
      </div>
      <div className="absolute top-6 right-6 opacity-30 rotate-90">
        <OrnamentCorner />
      </div>
      <div className="absolute bottom-6 left-6 opacity-30 -rotate-90">
        <OrnamentCorner />
      </div>
      <div className="absolute bottom-6 right-6 opacity-30 rotate-180">
        <OrnamentCorner />
      </div>
    </motion.div>
  );
}

function OrnamentCorner() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
      <path d="M2 2 L20 2 L2 20" stroke="#f59e0b" strokeWidth="2" fill="none" />
      <path d="M8 2 L8 8 L2 8" stroke="#f59e0b" strokeWidth="1" fill="none" strokeOpacity="0.5" />
    </svg>
  );
}
