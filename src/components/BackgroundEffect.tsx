import { useEffect, useRef } from 'react';

export default function BackgroundEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (glowRef.current) {
        const x = e.clientX;
        const y = e.clientY;
        glowRef.current.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(0, 240, 255, 0.07), transparent 40%)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particles array
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
    }

    const particles: Particle[] = [];
    const particleCount = Math.min(60, Math.floor((width * height) / 25000));

    // Colors that match theme
    const colors = [
      'rgba(6, 182, 212, 0.4)', // Cyan
      'rgba(188, 57, 250, 0.3)', // Purple
      'rgba(0, 229, 255, 0.4)', // Electric Cyan
      'rgba(59, 130, 246, 0.3)', // Blue
    ];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw cyber matrix grid lines
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.03)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update and Draw Particles
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce on boundaries
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Avoid going out of bound completely
        if (p.x < 0) p.x = 0;
        if (p.x > width) p.x = width;
        if (p.y < 0) p.y = 0;
        if (p.y > height) p.y = height;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Connect near particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            const alpha = (1 - dist / 150) * 0.15;
            ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      {/* Absolute Backing */}
      <div id="cyber-bg" className="fixed inset-0 bg-[#030307] z-[-30]" />

      {/* Grid Pattern overlay */}
      <div 
        id="cyber-grid" 
        className="fixed inset-0 cyber-grid opacity-30 z-[-25] pointer-events-none" 
      />

      {/* Mouse Radial Hover Spotlight */}
      <div
        ref={glowRef}
        id="mouse-light-glow"
        className="fixed inset-0 pointer-events-none z-[-20] transition-opacity duration-300 opacity-100"
        style={{
          background: 'radial-gradient(600px circle at 50% 50%, rgba(0, 240, 255, 0.05), transparent 40%)'
        }}
      />

      {/* Slow Moving Horizon Grid Overlay for Cyberpunk Depth */}
      <div 
        id="cyber-horizon" 
        className="fixed bottom-0 left-0 right-0 h-[30vh] bg-gradient-to-t from-[rgba(6,182,212,0.08)] to-transparent pointer-events-none z-[-24] blur-[100px]" 
      />

      {/* Core Canvas Particle system */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[-15]"
      />

      {/* Subtle Horizontal Scan Line */}
      <div 
        id="cyber-scanline" 
        className="fixed left-0 right-0 h-[1.5px] bg-[#00e5ff]/20 pointer-events-none z-10 animate-scan shadow-[0_0_20px_rgba(0,229,255,0.8)] opacity-25" 
      />
    </>
  );
}
