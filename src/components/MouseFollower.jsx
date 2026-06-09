import { useEffect, useRef } from 'react';

export default function MouseFollower() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let points = [];
    const maxPoints = 25;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      points.push({
        x: e.clientX,
        y: e.clientY,
        age: 0,
        color: Math.random() > 0.5 ? 'rgba(6, 182, 212,' : 'rgba(139, 92, 246,',
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw trail points
      points.forEach((point, i) => {
        point.age += 1;
        const life = 1 - point.age / maxPoints;
        
        if (life <= 0) {
          return;
        }

        ctx.beginPath();
        // Particle trail fades out and gets smaller
        const size = 6 * life;
        ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `${point.color}${life * 0.4})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = point.color.includes('6,') ? '#06b6d4' : '#8b5cf6';
        ctx.fill();

        // Draw connecting lines between last few points for fluid trail
        if (i > 0) {
          ctx.beginPath();
          ctx.moveTo(points[i - 1].x, points[i - 1].y);
          ctx.lineTo(point.x, point.y);
          ctx.strokeStyle = `${point.color}${life * 0.25})`;
          ctx.lineWidth = size * 0.5;
          ctx.stroke();
        }
      });

      // Filter out dead points
      points = points.filter(p => p.age < maxPoints);

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    resizeCanvas();
    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999, // Render on top of all interactive elements
      }}
    />
  );
}
