import { useEffect, useRef } from "react";

const TRAIL_COLOR_VAR = "--color-sky";
const RING_COLOR_VAR = "--color-olive";
const SPARK_COLOR_VARS = ["--color-olive", "--color-sky", "--color-sage"];
const TRAIL_LIFE = 22; // frames
const SPARK_LIFE = 40; // frames
const SPARK_SPACING = 14; // px of cursor travel per spark
const RING_RADIUS = 14;
const RING_HOVER_RADIUS = 26;
const INTERACTIVE = "a, button, [role='switch'], input, textarea, label";

const random = (min, max) => min + Math.random() * (max - min);

export const CursorTrail = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const styles = getComputedStyle(document.documentElement);
    const color = (name) => styles.getPropertyValue(name).trim();
    const trailColor = color(TRAIL_COLOR_VAR);
    const ringColor = color(RING_COLOR_VAR);
    const sparkColors = SPARK_COLOR_VARS.map(color);

    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastTime = performance.now();
    let travel = 0;
    const points = [];
    const sparks = [];
    const pointer = { x: 0, y: 0, inside: false };
    const ring = {
      x: 0,
      y: 0,
      radius: RING_RADIUS,
      targetRadius: RING_RADIUS,
      alpha: 0,
      pressed: false,
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const isSettled = () =>
      points.length === 0 &&
      sparks.length === 0 &&
      Math.abs(ring.x - pointer.x) < 0.3 &&
      Math.abs(ring.y - pointer.y) < 0.3 &&
      Math.abs(ring.radius - ring.targetRadius) < 0.3 &&
      (pointer.inside ? ring.alpha > 0.99 : ring.alpha < 0.01);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      // A wide faint pass under a thin bright one: a glow without the cost of shadowBlur
      ctx.strokeStyle = trailColor;
      for (const [widthFactor, alphaFactor] of [
        [16, 0.12],
        [5, 0.5],
      ]) {
        for (let i = 1; i < points.length; i++) {
          const life = 1 - points[i].age / TRAIL_LIFE;
          ctx.globalAlpha = life * alphaFactor;
          ctx.lineWidth = life * widthFactor;
          ctx.beginPath();
          ctx.moveTo(points[i - 1].x, points[i - 1].y);
          ctx.lineTo(points[i].x, points[i].y);
          ctx.stroke();
        }
      }

      ctx.shadowBlur = 0;
      for (const spark of sparks) {
        const life = 1 - spark.age / SPARK_LIFE;
        const r = spark.size * life;
        ctx.globalAlpha = life;
        ctx.fillStyle = spark.color;
        ctx.beginPath();
        ctx.moveTo(spark.x, spark.y - r * 2);
        ctx.lineTo(spark.x + r * 0.5, spark.y);
        ctx.lineTo(spark.x, spark.y + r * 2);
        ctx.lineTo(spark.x - r * 0.5, spark.y);
        ctx.closePath();
        ctx.moveTo(spark.x - r * 2, spark.y);
        ctx.lineTo(spark.x, spark.y + r * 0.5);
        ctx.lineTo(spark.x + r * 2, spark.y);
        ctx.lineTo(spark.x, spark.y - r * 0.5);
        ctx.closePath();
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = ring.alpha * 0.8;
      ctx.strokeStyle = ringColor;
      ctx.shadowColor = ringColor;
      ctx.shadowBlur = 10;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    };

    const step = (now) => {
      const dt = Math.min((now - lastTime) / (1000 / 60), 3);
      lastTime = now;

      for (const point of points) point.age += dt;
      while (points.length && points[0].age >= TRAIL_LIFE) points.shift();

      for (const spark of sparks) {
        spark.age += dt;
        spark.x += spark.vx * dt;
        spark.y += spark.vy * dt;
        spark.vx *= 0.96 ** dt;
        spark.vy = spark.vy * 0.96 ** dt + 0.03 * dt;
      }
      while (sparks.length && sparks[0].age >= SPARK_LIFE) sparks.shift();

      ring.x += (pointer.x - ring.x) * 0.2 * dt;
      ring.y += (pointer.y - ring.y) * 0.2 * dt;
      const radius = ring.pressed ? ring.targetRadius * 0.6 : ring.targetRadius;
      ring.radius += (radius - ring.radius) * 0.2 * dt;
      ring.alpha += ((pointer.inside ? 1 : 0) - ring.alpha) * 0.15 * dt;

      draw();
      // Sleep while nothing moves; the next pointer event wakes the loop
      frameId = isSettled() ? 0 : requestAnimationFrame(step);
    };

    const wake = () => {
      if (frameId) return;
      lastTime = performance.now();
      frameId = requestAnimationFrame(step);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType !== "mouse") return;
      if (!pointer.inside) {
        ring.x = pointer.x = event.clientX;
        ring.y = pointer.y = event.clientY;
      }
      const dx = event.clientX - pointer.x;
      const dy = event.clientY - pointer.y;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.inside = true;
      points.push({ x: pointer.x, y: pointer.y, age: 0 });

      travel += Math.hypot(dx, dy);
      while (travel > SPARK_SPACING) {
        travel -= SPARK_SPACING;
        sparks.push({
          x: pointer.x + random(-4, 4),
          y: pointer.y + random(-4, 4),
          vx: random(-0.6, 0.6) - dx * 0.02,
          vy: random(-0.8, 0.2) - dy * 0.02,
          size: random(1.5, 3),
          age: 0,
          color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
        });
      }

      ring.targetRadius = event.target.closest?.(INTERACTIVE)
        ? RING_HOVER_RADIUS
        : RING_RADIUS;
      wake();
    };

    const handlePointerDown = (event) => {
      if (event.pointerType !== "mouse") return;
      ring.pressed = true;
      wake();
    };

    const handlePointerUp = () => {
      ring.pressed = false;
      wake();
    };

    const handlePointerOut = (event) => {
      if (event.relatedTarget) return;
      pointer.inside = false;
      wake();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("pointerout", handlePointerOut);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("pointerout", handlePointerOut);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55] size-full"
    />
  );
};
