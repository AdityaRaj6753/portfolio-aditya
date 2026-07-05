import { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  vx: number;
  vy: number;
  vz: number;
  color: string;
}

export default function ThreeDBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // 3D Projection parameters
    const FOV = 350; // Field of View (distance to screen projection)
    const points: Point3D[] = [];
    const numPoints = 65;

    // Generate random 3D points
    for (let i = 0; i < numPoints; i++) {
      const radius = Math.random() * 200 + 100;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      // Base 3D sphere distribution
      const baseX = radius * Math.sin(phi) * Math.cos(theta);
      const baseY = radius * Math.sin(phi) * Math.sin(theta);
      const baseZ = radius * Math.cos(phi);

      points.push({
        x: baseX,
        y: baseY,
        z: baseZ,
        baseX,
        baseY,
        baseZ,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        vz: (Math.random() - 0.5) * 0.3,
        color: Math.random() > 0.5 ? '#00f0ff' : '#ff007f',
      });
    }

    // Handle Resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Handle Mouse Move
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX - width / 2;
      mouseRef.current.targetY = e.clientY - height / 2;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Rotation angles
    let angleX = 0.0015;
    let angleY = 0.002;
    let angleZ = 0.0008;

    // Animation loop
    const animate = () => {
      // Clear with dark, space-like fill
      ctx.fillStyle = '#030308';
      ctx.fillRect(0, 0, width, height);

      // Radial background glows
      const gradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        10,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.8
      );
      gradient.addColorStop(0, '#090a1f');
      gradient.addColorStop(1, '#030308');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Slowly interpolate actual mouse position to target mouse position
      const m = mouseRef.current;
      m.x += (m.targetX - m.x) * 0.05;
      m.y += (m.targetY - m.y) * 0.05;

      // Adjust rotation speed dynamically with mouse interaction
      const currentAngleX = angleX + (m.active ? m.y * 0.000005 : 0);
      const currentAngleY = angleY + (m.active ? m.x * 0.000005 : 0);

      // Sin/Cos values for 3D rotation matrix
      const cosX = Math.cos(currentAngleX);
      const sinX = Math.sin(currentAngleX);
      const cosY = Math.cos(currentAngleY);
      const sinY = Math.sin(currentAngleY);
      const cosZ = Math.cos(angleZ);
      const sinZ = Math.sin(angleZ);

      // Projection calculations
      const projectedPoints: { x: number; y: number; z: number; size: number; color: string }[] = [];

      points.forEach((p) => {
        // Slow self-drift
        p.baseX += p.vx;
        p.baseY += p.vy;
        p.baseZ += p.vz;

        // Bounce back to center sphere to retain structure
        const distFromCenter = Math.sqrt(p.baseX * p.baseX + p.baseY * p.baseY + p.baseZ * p.baseZ);
        if (distFromCenter > 350) {
          p.vx *= -1;
          p.vy *= -1;
          p.vz *= -1;
        }

        let { baseX: x, baseY: y, baseZ: z } = p;

        // 1. Rotate around X axis
        let y1 = y * cosX - z * sinX;
        let z1 = z * cosX + y * sinX;

        // 2. Rotate around Y axis
        let x2 = x * cosY - z1 * sinY;
        let z2 = z1 * cosY + x * sinY;

        // 3. Rotate around Z axis
        let x3 = x2 * cosZ - y1 * sinZ;
        let y3 = y1 * cosZ + x2 * sinZ;

        // Update working coordinates
        p.x = x3;
        p.y = y3;
        p.z = z2;

        // Perspective 3D calculation
        const perspectiveZ = p.z + 550; // offset object from camera
        if (perspectiveZ > 50) {
          const scale = FOV / perspectiveZ;
          const projX = p.x * scale + width / 2;
          const projY = p.y * scale + height / 2;
          const size = Math.max(1, scale * 2.5);

          projectedPoints.push({
            x: projX,
            y: projY,
            z: p.z,
            size,
            color: p.color,
          });
        }
      });

      // Draw Connection Lines
      ctx.lineWidth = 0.55;
      for (let i = 0; i < projectedPoints.length; i++) {
        const p1 = projectedPoints[i];

        for (let j = i + 1; j < projectedPoints.length; j++) {
          const p2 = projectedPoints[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Connect points that are close in projected 2D space and 3D depth space
          const depthDiff = Math.abs(p1.z - p2.z);
          if (dist < 115 && depthDiff < 140) {
            const opacity = (1 - dist / 115) * 0.28;
            ctx.strokeStyle = p1.color === '#00f0ff' ? `rgba(0, 240, 255, ${opacity})` : `rgba(255, 0, 127, ${opacity})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw Floating Nodes
      projectedPoints.forEach((p) => {
        const opacity = (p.z + 350) / 700; // closer points are brighter
        ctx.fillStyle = p.color === '#00f0ff' ? `rgba(0, 240, 255, ${opacity * 0.95})` : `rgba(255, 0, 127, ${opacity * 0.95})`;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.size * 1.5;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0; // reset shadow
      });

      // Render some interactive cyber-grid elements drifting slowly
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.025)';
      ctx.lineWidth = 1;
      const gridSize = 45;
      const offset = (Date.now() * 0.015) % gridSize;

      ctx.beginPath();
      for (let x = offset; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = offset; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="three-d-canvas"
      className="fixed inset-0 w-full h-full -z-10 pointer-events-auto block"
    />
  );
}
