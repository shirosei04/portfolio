import { useEffect, useRef } from "react";
import { createSpaceBackdrop } from "./spaceBackdrop.js";

const STAR_COLOR_VARS = ["--color-sky", "--color-sage", "--color-olive"];
const BACKDROP_COLORS = ["ink", "denim", "teal", "sky", "olive"];
const AREA_PER_STAR = 9000; // px² of screen per star
const MAX_STARS = 200;
const NEAR = 0.02;
const FAR = 1;
const BASE_SPEED = 0.0008; // depth units per 60fps frame
const MAX_BOOST = 0.006;
const TRAIL_FRAMES = 4;
const CAMERA_RANGE = 0.05;

const random = (min, max) => min + Math.random() * (max - min);

const createStar = (colors, z = random(NEAR, FAR)) => ({
  x: random(-1, 1),
  y: random(-1, 1),
  z,
  size: random(0.5, 1.5),
  color:
    Math.random() < 0.6
      ? "white"
      : colors[Math.floor(Math.random() * colors.length)],
});

export const SpaceField = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const styles = getComputedStyle(document.documentElement);
    const readColor = (name) => styles.getPropertyValue(name).trim();
    const starColors = STAR_COLOR_VARS.map(readColor);
    const backdrop = createSpaceBackdrop(
      Object.fromEntries(
        BACKDROP_COLORS.map((name) => [name, readColor(`--color-${name}`)]),
      ),
    );
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let scale = 0;
    let stars = [];
    let frameId = 0;
    let lastTime = performance.now();
    let boost = 0;
    let lastScrollY = window.scrollY;
    const camera = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      scale = Math.max(width, height) / 2;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.min(
        MAX_STARS,
        Math.round((width * height) / AREA_PER_STAR),
      );
      stars = stars.slice(0, target);
      while (stars.length < target) stars.push(createStar(starColors));
      backdrop.resize(width, height, dpr);
    };

    const project = (star, z) => ({
      x: width / 2 + ((star.x - camera.x) / z) * scale,
      y: height / 2 + ((star.y - camera.y) / z) * scale,
    });

    const draw = (speed) => {
      backdrop.draw(ctx, camera);

      ctx.lineCap = "round";
      for (const star of stars) {
        const head = project(star, star.z);
        const tail = project(star, star.z + speed * TRAIL_FRAMES);
        const depth = 1 - star.z;
        // Fade in at the far plane so stars don't pop into existence
        ctx.globalAlpha =
          Math.min(1, (FAR - star.z) * 6) * (0.25 + depth * 0.75);
        ctx.strokeStyle = star.color;
        ctx.lineWidth = star.size * (0.4 + depth * 2.4);
        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.lineTo(head.x, head.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const step = (now) => {
      // Normalise to 60fps steps so speed is the same on 120Hz screens; cap after tab switches
      const dt = Math.min((now - lastTime) / (1000 / 60), 3);
      lastTime = now;

      boost *= 0.98 ** dt;
      const speed = BASE_SPEED + boost;
      camera.x += (camera.targetX - camera.x) * 0.015 * dt;
      camera.y += (camera.targetY - camera.y) * 0.015 * dt;

      for (const star of stars) {
        star.z -= speed * dt;
        const { x, y } = project(star, Math.max(star.z, NEAR));
        const offscreen =
          x < -50 || x > width + 50 || y < -50 || y > height + 50;
        if (star.z <= NEAR || offscreen) {
          Object.assign(star, createStar(starColors, FAR));
        }
      }

      draw(speed);
      frameId = requestAnimationFrame(step);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType !== "mouse") return;
      camera.targetX = (event.clientX / width - 0.5) * 2 * CAMERA_RANGE;
      camera.targetY = (event.clientY / height - 0.5) * 2 * CAMERA_RANGE;
    };

    const handlePointerDown = () => {
      boost = MAX_BOOST;
    };

    const handleScroll = () => {
      const delta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      boost = Math.min(MAX_BOOST, boost + delta * 0.00001);
    };

    resize();

    if (reduceMotion) {
      const redraw = () => {
        resize();
        draw(BASE_SPEED);
      };
      draw(BASE_SPEED);
      window.addEventListener("resize", redraw);
      return () => window.removeEventListener("resize", redraw);
    }

    window.addEventListener("resize", resize);

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    window.addEventListener("scroll", handleScroll, { passive: true });
    frameId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("scroll", handleScroll);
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
