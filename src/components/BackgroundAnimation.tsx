import React, { useEffect, useRef, useState } from 'react';
import { BackgroundStyleType } from '../types';

interface BackgroundAnimationProps {
  style: BackgroundStyleType;
  isCelebrating: boolean;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  alpha: number;
  angle?: number;
  spin?: number;
  wobble?: number;
  wobbleSpeed?: number;
  maxLife?: number;
  life?: number;
  type?: string;
  phase?: number;
}

export const BackgroundAnimation: React.FC<BackgroundAnimationProps> = ({ style, isCelebrating }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const clickBurstsRef = useRef<Particle[]>([]);
  const animationFrameId = useRef<number | null>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  // Use ResizeObserver for responsive sizing
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width, height } = entries[0].contentRect;
      setDimensions({ width, height });
    });

    resizeObserver.observe(container);
    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  // Sync canvas dimensions
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = dimensions.width;
      canvas.height = dimensions.height;
    }
  }, [dimensions]);

  // Spawn initial/continuous particles based on active style
  useEffect(() => {
    particlesRef.current = []; // Clear current particles on style change
    const { width, height } = dimensions;
    const count = style === 'romantic-explosion' ? 120 : 50;

    for (let i = 0; i < count; i++) {
      particlesRef.current.push(createParticle(width, height, style, true));
    }
  }, [style, dimensions]);

  // Helper to create a single particle
  const createParticle = (
    w: number,
    h: number,
    activeStyle: BackgroundStyleType,
    isInitial = false
  ): Particle => {
    const yCoord = isInitial ? Math.random() * h : h + 20;
    const xCoord = Math.random() * w;

    switch (activeStyle) {
      case 'stars': // Dreamy gold particles (Slide 1)
        return {
          x: xCoord,
          y: yCoord,
          size: Math.random() * 3 + 1,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: -(Math.random() * 0.5 + 0.2),
          color: `rgba(${250 + Math.floor(Math.random() * 5)}, ${215 + Math.floor(Math.random() * 40)}, ${140 + Math.floor(Math.random() * 40)}, `,
          alpha: Math.random() * 0.6 + 0.2,
          phase: Math.random() * Math.PI * 2,
        };

      case 'confetti': // Twirling celebratory papers (Slide 2)
        const colors = [
          'rgba(244, 63, 94, ',   // rose
          'rgba(249, 115, 22, ',  // orange
          'rgba(234, 179, 8, ',   // yellow
          'rgba(16, 185, 129, ',  // emerald
          'rgba(59, 130, 246, ',  // blue
          'rgba(168, 85, 247, ',  // purple
          'rgba(236, 72, 153, ',  // pink
        ];
        return {
          x: Math.random() * w,
          y: isInitial ? Math.random() * h : -20, // Drift down
          size: Math.random() * 6 + 6,
          speedX: (Math.random() - 0.5) * 1.5,
          speedY: Math.random() * 1.5 + 1.2,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: Math.random() * 0.4 + 0.6,
          angle: Math.random() * 360,
          spin: (Math.random() - 0.5) * 5,
          wobble: Math.random() * Math.PI,
          wobbleSpeed: Math.random() * 0.05 + 0.02,
        };

      case 'pulses': // Floating warm rings & bubbles (Slide 3)
        return {
          x: xCoord,
          y: isInitial ? Math.random() * h : h + 30,
          size: Math.random() * 12 + 4,
          speedX: (Math.random() - 0.5) * 0.4,
          speedY: -(Math.random() * 0.6 + 0.4),
          color: Math.random() > 0.4 ? 'rgba(251, 113, 133, ' : 'rgba(253, 164, 186, ', // Rose variations
          alpha: Math.random() * 0.3 + 0.1,
          phase: Math.random() * Math.PI * 2,
        };

      case 'cinema': // Glowing anime fireflies (Slide 4)
        return {
          x: xCoord,
          y: isInitial ? Math.random() * h : h + 10,
          size: Math.random() * 4 + 1.5,
          speedX: (Math.random() - 0.5) * 0.8,
          speedY: -(Math.random() * 0.6 + 0.3),
          color: 'rgba(253, 224, 71, ', // Golden yellow
          alpha: 0.1, // will pulse
          phase: Math.random() * Math.PI * 2,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: Math.random() * 0.02 + 0.01,
        };

      case 'hearts': // Rising pastel hearts (Slide 5)
        return {
          x: xCoord,
          y: yCoord,
          size: Math.random() * 14 + 6,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: -(Math.random() * 0.8 + 0.5),
          color: Math.random() > 0.5 ? 'rgba(244, 63, 94, ' : 'rgba(236, 72, 153, ', // Rose/pink
          alpha: Math.random() * 0.4 + 0.2,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: Math.random() * 0.03 + 0.01,
        };

      case 'romantic-explosion': // Cascade of premium 3D rose petals and hearts (Celebrate Mode)
        const isPetal = Math.random() > 0.35;
        if (isPetal) {
          // Rose petal
          return {
            x: Math.random() * w,
            y: isInitial ? Math.random() * h : -40,
            size: Math.random() * 15 + 10,
            speedX: Math.random() * 1.5 + 0.5, // Drift slightly right
            speedY: Math.random() * 1.2 + 0.8,
            color: Math.random() > 0.4 ? 'rgba(225, 29, 72, ' : 'rgba(190, 24, 74, ', // deep crimson / rose
            alpha: Math.random() * 0.3 + 0.7,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.03,
            wobble: Math.random() * Math.PI * 2,
            wobbleSpeed: Math.random() * 0.02 + 0.01,
            type: 'petal',
          };
        } else {
          // Floating sweet hearts
          return {
            x: Math.random() * w,
            y: isInitial ? Math.random() * h : h + 40,
            size: Math.random() * 12 + 6,
            speedX: (Math.random() - 0.5) * 0.8,
            speedY: -(Math.random() * 1.2 + 0.6),
            color: Math.random() > 0.5 ? 'rgba(244, 63, 94, ' : 'rgba(236, 72, 153, ',
            alpha: Math.random() * 0.5 + 0.4,
            wobble: Math.random() * Math.PI * 2,
            wobbleSpeed: Math.random() * 0.04 + 0.02,
            type: 'heart',
          };
        }
    }
  };

  // Click handler to trigger cute heart/sparkle bursts
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Spawn 12 spark/heart particles from click
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2 + Math.random() * 0.5;
      const speed = Math.random() * 3 + 2;
      clickBurstsRef.current.push({
        x: clickX,
        y: clickY,
        size: Math.random() * 10 + 5,
        speedX: Math.cos(angle) * speed,
        speedY: Math.sin(angle) * speed,
        color: Math.random() > 0.5 ? 'rgba(244, 63, 94, ' : 'rgba(253, 224, 71, ', // hearts/gold spark mix
        alpha: 1.0,
        maxLife: 45 + Math.random() * 20,
        life: 0,
        type: Math.random() > 0.5 ? 'heart' : 'spark',
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.1,
      });
    }
  };

  // Draw vector heart
  const drawHeart = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number,
    color: string,
    alpha: number,
    rotation = 0
  ) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.moveTo(0, -size / 4);
    // Top-left curve
    ctx.bezierCurveTo(-size / 2, -size * 0.7, -size, -size / 3, -size, size / 8);
    // Bottom-left curve
    ctx.bezierCurveTo(-size, size / 2, -size / 4, size * 0.75, 0, size);
    // Bottom-right curve
    ctx.bezierCurveTo(size / 4, size * 0.75, size, size / 2, size, size / 8);
    // Top-right curve
    ctx.bezierCurveTo(size, -size / 3, size / 2, -size * 0.7, 0, -size / 4);
    ctx.closePath();
    ctx.fillStyle = `${color}${alpha})`;
    ctx.fill();
    ctx.restore();
  };

  // Draw organic rose petal
  const drawRosePetal = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number,
    color: string,
    alpha: number,
    angle: number,
    wobble: number
  ) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle + Math.sin(wobble) * 0.2);
    ctx.beginPath();
    // Beautiful organic leaf curve
    ctx.moveTo(0, -size / 2);
    ctx.bezierCurveTo(-size * 0.6, -size / 2, -size * 0.8, 0, -size * 0.1, size / 2);
    ctx.bezierCurveTo(0, size * 0.6, size * 0.4, size * 0.4, size * 0.5, 0);
    ctx.bezierCurveTo(size * 0.6, -size / 3, size * 0.3, -size / 2, 0, -size / 2);
    ctx.closePath();
    
    // Gradient shading on petals for realistic texture
    const grad = ctx.createLinearGradient(-size/2, -size/2, size/2, size/2);
    grad.addColorStop(0, `${color}${alpha})`);
    grad.addColorStop(1, `rgba(159, 18, 57, ${alpha * 0.95})`); // deep velvety shade
    ctx.fillStyle = grad;
    ctx.fill();

    // Adding subtle highlight line
    ctx.beginPath();
    ctx.moveTo(-size * 0.1, -size * 0.1);
    ctx.quadraticCurveTo(0, 0, size * 0.2, size * 0.1);
    ctx.strokeStyle = `rgba(255, 180, 180, ${alpha * 0.3})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();
  };

  // Main animation engine loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      const { width, height } = dimensions;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Background Gradient depending on style
      const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
      if (isCelebrating) {
        bgGradient.addColorStop(0, '#110208'); // Crimson deep midnight
        bgGradient.addColorStop(0.5, '#2e081c');
        bgGradient.addColorStop(1, '#0c0106');
      } else {
        switch (style) {
          case 'stars': // Dreamy Midnight Blue & Charcoal
            bgGradient.addColorStop(0, '#0a0d1a');
            bgGradient.addColorStop(0.6, '#0f172a');
            bgGradient.addColorStop(1, '#020617');
            break;
          case 'confetti': // Celebratory Soft Lavender Pink
            bgGradient.addColorStop(0, '#fdf2f8');
            bgGradient.addColorStop(0.5, '#fce7f3');
            bgGradient.addColorStop(1, '#fae8ff');
            break;
          case 'pulses': // Cozy Peach Warm Coral
            bgGradient.addColorStop(0, '#fff5f5');
            bgGradient.addColorStop(0.6, '#ffe4e6');
            bgGradient.addColorStop(1, '#ffedd5');
            break;
          case 'cinema': // Warm Ghibli dusk
            bgGradient.addColorStop(0, '#090514');
            bgGradient.addColorStop(0.5, '#1e112a');
            bgGradient.addColorStop(1, '#11091c');
            break;
          case 'hearts': // Magical Rose Quartz
            bgGradient.addColorStop(0, '#fff1f2');
            bgGradient.addColorStop(0.5, '#ffe4e6');
            bgGradient.addColorStop(1, '#fce7f3');
            break;
          default:
            bgGradient.addColorStop(0, '#fafaf9');
            bgGradient.addColorStop(1, '#f5f5f4');
        }
      }
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, width, height);

      // 2. Draw Heartbeat Pulse Circles if style is 'pulses'
      if (style === 'pulses' && !isCelebrating) {
        const pulseCount = 3;
        const now = Date.now() * 0.001;
        for (let i = 0; i < pulseCount; i++) {
          const progress = ((now + i * 1.5) % 4.5) / 4.5; // 0 to 1
          const radius = Math.min(width, height) * 0.35 * progress;
          const alpha = (1 - progress) * 0.18;
          ctx.beginPath();
          ctx.arc(width / 2, height / 2 + 30, radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(244, 63, 94, ${alpha})`;
          ctx.lineWidth = 2 + progress * 4;
          ctx.stroke();
        }
      }

      // 3. Update & Draw Ambient continuous particles
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        // Physics update based on style
        p.x += p.speedX;
        p.y += p.speedY;

        // Custom behaviors
        if (style === 'confetti') {
          if (p.wobble !== undefined && p.wobbleSpeed !== undefined) {
            p.wobble += p.wobbleSpeed;
            p.x += Math.sin(p.wobble) * 0.6;
          }
          if (p.angle !== undefined && p.spin !== undefined) {
            p.angle += p.spin;
          }
        } else if (style === 'cinema') {
          if (p.wobble !== undefined && p.wobbleSpeed !== undefined) {
            p.wobble += p.wobbleSpeed;
            p.x += Math.sin(p.wobble) * 0.5;
          }
          // Slow organic glowing alpha
          if (p.phase !== undefined) {
            p.phase += 0.015;
            p.alpha = Math.max(0.05, Math.abs(Math.sin(p.phase)) * 0.75);
          }
        } else if (style === 'stars') {
          if (p.phase !== undefined) {
            p.phase += 0.01;
            p.alpha = Math.max(0.1, Math.abs(Math.sin(p.phase)) * 0.7);
          }
        } else if (style === 'hearts' || p.type === 'heart') {
          if (p.wobble !== undefined && p.wobbleSpeed !== undefined) {
            p.wobble += p.wobbleSpeed;
            p.x += Math.sin(p.wobble) * 0.4;
          }
        } else if (p.type === 'petal') {
          if (p.wobble !== undefined && p.wobbleSpeed !== undefined) {
            p.wobble += p.wobbleSpeed;
            p.x += Math.sin(p.wobble) * 1.1; // wider float
          }
          if (p.angle !== undefined && p.spin !== undefined) {
            p.angle += p.spin;
          }
        }

        // Draw particle
        if (style === 'confetti') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.angle || 0) * Math.PI / 180);
          ctx.fillStyle = `${p.color}${p.alpha})`;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size / 1.6);
          ctx.restore();
        } else if (style === 'hearts' || p.type === 'heart') {
          const rotationAngle = p.wobble ? Math.sin(p.wobble) * 0.15 : 0;
          drawHeart(ctx, p.x, p.y, p.size, p.color, p.alpha, rotationAngle);
        } else if (p.type === 'petal') {
          drawRosePetal(ctx, p.x, p.y, p.size, p.color, p.alpha, p.angle || 0, p.wobble || 0);
        } else {
          // Normal glowing circular glow (stars / cinema / pulses)
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${p.alpha})`;
          
          if (style === 'cinema' || style === 'stars') {
            ctx.shadowColor = 'rgba(253, 224, 71, 0.5)';
            ctx.shadowBlur = p.size * 2;
          }
          
          ctx.fill();
          ctx.shadowBlur = 0; // reset
        }

        // Respawn check when floating out of bounds
        const isOut =
          p.y < -50 ||
          p.y > height + 50 ||
          p.x < -50 ||
          p.x > width + 50;

        if (isOut) {
          particles[i] = createParticle(width, height, style, false);
        }
      }

      // 4. Update & Draw Interactive Click Bursts
      const clickBursts = clickBurstsRef.current;
      for (let i = clickBursts.length - 1; i >= 0; i--) {
        const cb = clickBursts[i];
        cb.x += cb.speedX;
        cb.y += cb.speedY;
        cb.speedY += 0.04; // pull gravity
        cb.life = (cb.life || 0) + 1;
        
        // fade out
        if (cb.maxLife) {
          cb.alpha = 1 - cb.life / cb.maxLife;
        }

        if (cb.type === 'heart') {
          drawHeart(ctx, cb.x, cb.y, cb.size, cb.color, cb.alpha, cb.life * 0.02);
        } else {
          // Spark star
          ctx.save();
          ctx.translate(cb.x, cb.y);
          ctx.beginPath();
          for (let s = 0; s < 4; s++) {
            ctx.rotate(Math.PI / 4);
            ctx.rect(-cb.size/2, -1, cb.size, 2);
            ctx.rect(-1, -cb.size/2, 2, cb.size);
          }
          ctx.fillStyle = `${cb.color}${cb.alpha})`;
          ctx.fill();
          ctx.restore();
        }

        if (cb.maxLife && cb.life >= cb.maxLife) {
          clickBursts.splice(i, 1);
        }
      }

      animationFrameId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [style, dimensions, isCelebrating]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-auto">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="block w-full h-full cursor-crosshair"
      />
    </div>
  );
};
