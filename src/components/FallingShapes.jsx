import { useEffect, useRef } from "react";

const SHAPE_TYPES = ["triangle", "square", "circle", "diamond"];
const PALETTE_VARS = [
  "--color-sage",
  "--color-sky",
  "--color-olive",
  "--color-teal",
];
const AREA_PER_SHAPE = 22000; // px² of screen per shape
const MAX_SHAPES = 70;
const HOVER_RADIUS = 140;
const BURST_RADIUS = 260;

const random = (min, max) => min + Math.random() * (max - min);

const createShape = (width, height, colors, startAbove = false) => {
  const size = random(14, 42);
  const baseSpin = random(-0.01, 0.01);
  return {
    x: random(0, width),
    y: startAbove ? random(-height, -size) : random(0, height),
    size,
    baseSpeed: random(0.25, 0.9),
    vx: 0,
    vy: 0,
    rotation: random(0, Math.PI * 2),
    baseSpin,
    spin: baseSpin,
    type: SHAPE_TYPES[Math.floor(Math.random() * SHAPE_TYPES.length)],
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: random(0.12, 0.35),
    glow: 0,
  };
};

const traceShape = (ctx, { type, size }) => {
  const r = size / 2;
  ctx.beginPath();
  if (type === "circle") {
    ctx.arc(0, 0, r, 0, Math.PI * 2);
  } else if (type === "square") {
    ctx.rect(-r, -r, size, size);
  } else if (type === "triangle") {
    ctx.moveTo(0, -r);
    ctx.lineTo(r * 0.87, r * 0.5);
    ctx.lineTo(-r * 0.87, r * 0.5);
    ctx.closePath();
  } else {
    ctx.moveTo(0, -r);
    ctx.lineTo(r, 0);
    ctx.lineTo(0, r);
    ctx.lineTo(-r, 0);
    ctx.closePath();
  }
};

export const FallingShapes = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const styles = getComputedStyle(document.documentElement);
    const colors = PALETTE_VARS.map((name) =>
      styles.getPropertyValue(name).trim(),
    );
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let shapes = [];
    let frameId = 0;
    let lastTime = performance.now();
    const pointer = { x: 0, y: 0, active: false };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.min(
        MAX_SHAPES,
        Math.round((width * height) / AREA_PER_SHAPE),
      );
      shapes = shapes.slice(0, target);
      while (shapes.length < target) {
        shapes.push(createShape(width, height, colors));
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const shape of shapes) {
        ctx.save();
        ctx.translate(shape.x, shape.y);
        ctx.rotate(shape.rotation);
        ctx.globalAlpha = Math.min(1, shape.alpha + shape.glow * 0.6);
        ctx.strokeStyle = shape.color;
        ctx.lineWidth = 1.5 + shape.glow;
        if (shape.glow > 0.05) {
          ctx.shadowColor = shape.color;
          ctx.shadowBlur = 16 * shape.glow;
        }
        traceShape(ctx, shape);
        ctx.stroke();
        ctx.restore();
      }
    };

    const step = (now) => {
      // Normalise to 60fps steps so speed is the same on 120Hz screens; cap after tab switches
      const dt = Math.min((now - lastTime) / (1000 / 60), 3);
      lastTime = now;

      for (const shape of shapes) {
        let near = 0;
        if (pointer.active) {
          const dx = shape.x - pointer.x;
          const dy = shape.y - pointer.y;
          const distance = Math.hypot(dx, dy) || 1;
          if (distance < HOVER_RADIUS) {
            near = 1 - distance / HOVER_RADIUS;
            shape.vx += (dx / distance) * near * 0.9 * dt;
            shape.vy += (dy / distance) * near * 0.9 * dt;
          }
        }

        shape.glow += (near - shape.glow) * 0.12 * dt;
        shape.vx *= 0.95 ** dt;
        shape.vy += (shape.baseSpeed - shape.vy) * 0.03 * dt;
        shape.x += shape.vx * dt;
        shape.y += shape.vy * dt;
        shape.rotation += shape.spin * dt;
        shape.spin += (shape.baseSpin - shape.spin) * 0.02 * dt;

        const margin = shape.size;
        if (shape.y > height + margin) {
          Object.assign(shape, createShape(width, height, colors, true), {
            y: -margin,
          });
        }
        if (shape.x < -margin) shape.x = width + margin;
        if (shape.x > width + margin) shape.x = -margin;
      }

      draw();
      frameId = requestAnimationFrame(step);
    };

    const handlePointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = event.pointerType === "mouse";
    };

    const handlePointerOut = (event) => {
      if (!event.relatedTarget) pointer.active = false;
    };

    const handlePointerDown = (event) => {
      for (const shape of shapes) {
        const dx = shape.x - event.clientX;
        const dy = shape.y - event.clientY;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < BURST_RADIUS) {
          const force = (1 - distance / BURST_RADIUS) * 14;
          shape.vx += (dx / distance) * force;
          shape.vy += (dy / distance) * force;
          shape.spin += random(-0.15, 0.15);
        }
      }
    };

    resize();
    window.addEventListener("resize", resize);

    if (reduceMotion) {
      draw();
      return () => window.removeEventListener("resize", resize);
    }

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    document.addEventListener("pointerout", handlePointerOut);
    frameId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("pointerout", handlePointerOut);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 size-full animate-[fade-in_1s_ease-out]"
    />
  );
};
