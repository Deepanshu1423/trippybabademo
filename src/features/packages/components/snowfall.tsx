'use client';

import { useEffect, useRef } from 'react';

export function Snowfall({ enabled }: { enabled: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const surface = canvas.current;
    if (!surface || !enabled) return;
    const context = surface.getContext('2d');
    if (!context) return;
    let frame = 0, previous = 0, width = innerWidth, height = innerHeight;
    const flakes = Array.from({ length: width < 700 ? 40 : 75 }, (_, i) => ({
      x: (i * 173.39) % width, y: (i * 101.73) % height,
      radius: 1 + (i % 5) * .45, speed: .4 + (i % 6) * .16, phase: i * 1.7,
    }));
    function resize() {
      width = innerWidth; height = innerHeight;
      const scale = Math.min(devicePixelRatio || 1, 1.5);
      surface!.width = width * scale; surface!.height = height * scale;
      context!.setTransform(scale, 0, 0, scale, 0, 0);
    }
    function draw(time: number) {
      if (time - previous < 32) { frame = requestAnimationFrame(draw); return; }
      previous = time;
      context!.clearRect(0, 0, width, height);
      flakes.forEach(flake => {
        flake.y += flake.speed * 1.35;
        flake.x += Math.sin(time * .00035 + flake.phase) * .3;
        if (flake.y > height + 4) { flake.y = -4; flake.x = (flake.x + 67) % width; }
        if (flake.x > width + 4) flake.x = -4;
        context!.beginPath(); context!.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context!.fillStyle = 'rgba(248,248,248,.85)'; context!.shadowColor = 'rgba(8,64,120,.2)'; context!.shadowBlur = 3; context!.fill();
      });
      frame = requestAnimationFrame(draw);
    }
    function visibility() { cancelAnimationFrame(frame); if (!document.hidden) frame = requestAnimationFrame(draw); }
    resize(); frame = requestAnimationFrame(draw);
    window.addEventListener('resize', resize); document.addEventListener('visibilitychange', visibility);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); document.removeEventListener('visibilitychange', visibility); context.clearRect(0, 0, width, height); };
  }, [enabled]);
  return <canvas ref={canvas} className="seasonal-snowfall" aria-hidden="true" data-active={enabled}/>;
}
