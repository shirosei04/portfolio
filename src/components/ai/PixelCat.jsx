import { useCallback, useEffect, useRef, useState } from "react";
import "./cat.css";

// Pixel-art colors are part of the sprite, not the site theme
const COLORS = {
  K: "#3b2416",
  O: "#f29b4b",
  D: "#c96a2c",
  W: "#fff4e6",
  P: "#f4a7b0",
  E: "#1d1d1d",
};

const WALK_A = [
  "........................",
  "................K.....K.",
  ".KK............KPK...KPK",
  "KOOK..KKKKKKKK.KOOKKKOOK",
  "KOK.KKOODOOODOKKOOOOOOOK",
  "KOKKOOOOOOOOOOOKOEOOOEOK",
  ".KKOODOOODOOODOKOOOPOOOK",
  "..KOOOOOOOOOOOOKWWWWWWWK",
  ".KOODOOODOOODOOOKKKKKKK.",
  ".KOOOOOOOOOOOOOOOOK.....",
  ".KOOOOOOOOOWWWWOOOK.....",
  "..KOOOOOOWWWWWWOOK......",
  "...KKOOOWWWWWWOOKK......",
  ".....KKKKKKKKKKKK.......",
  "......KOK.KOK.KOK.KOK...",
  "......KKK.KKK.KKK.KKK...",
];

const WALK_B = [
  "........................",
  "................K.....K.",
  ".KK............KPK...KPK",
  "KOOK..KKKKKKKK.KOOKKKOOK",
  "KOK.KKOODOOODOKKOOOOOOOK",
  "KOKKOOOOOOOOOOOKOEOOOEOK",
  ".KKOODOOODOOODOKOOOPOOOK",
  "..KOOOOOOOOOOOOKWWWWWWWK",
  ".KOODOOODOOODOOOKKKKKKK.",
  ".KOOOOOOOOOOOOOOOOK.....",
  ".KOOOOOOOOOWWWWOOOK.....",
  "..KOOOOOOWWWWWWOOK......",
  "...KKOOOWWWWWWOOKK......",
  ".....KKKKKKKKKKKK.......",
  "........KOK.....KOK.....",
  "........KKK.....KKK.....",
];

const SIT = [
  "............K.....K.....",
  "...........KPK...KPK....",
  "...........KOOKKKOOK....",
  "...........KOOOOOOOK....",
  "...........KOEOOOEOK....",
  "...........KOOOPOOOK....",
  "........KKKKWWWWWWWK....",
  "......KKOODOKKKKKKK.....",
  ".....KOOOOOOOOOOOK......",
  "....KOODOOODOOOOOOK.....",
  "...KOOOOOOOOOOOOOOK.....",
  "KK.KOODOOODOOOWWOOK.....",
  "KOKOOOOOOOOOOWWWWOK.....",
  ".KOKKKOOOOOOWWWWWWK.....",
  "..KOOOKOOOOOWKWWKWK.....",
  "...KKKKKKKKKKKKKKKK.....",
];

const HANG = [
  "..K.........K..",
  ".KPK.......KPK.",
  ".KOOKKKKKKKOOK.",
  "KOOOOOOOOOOOOOK",
  "KOOEEOOOOOEEOOK",
  "KOOOOOOPOOOOOOK",
  "KOOWWWWWWWWWOOK",
  ".KKOWWWWWWWOKK.",
  "KWKOOOOOOOOOKWK",
  "KWKOODOOODOOKWK",
  ".KKOOOOOOOOOKK.",
  "..KOOOWWWOOOK..",
  ".KOOOWWWWWOOOK.",
  "KOOOWWWWWWWOOOK",
  "KOOOWWWWWWWOOOK",
  "KOOOOWWWWWOOOOK",
  ".KOOOOOOOOOOOK.",
  ".KWK.KOOOK.KWK.",
  ".KKK..KOK..KKK.",
  "......KOK......",
  "......KK.......",
];

const HEART = [
  ".KK.KK.",
  "KPPKPPK",
  "KPPPPPK",
  ".KPPPK.",
  "..KPK..",
  "...K...",
];

const FISH = [
  "..KKKK..KK",
  ".KBBBBKKBK",
  "KBEBLBBBK.",
  ".KBBBBKKBK",
  "..KKKK..KK",
];

const CAT_NAME = "Orange";
const PIXEL = 4;
const WALK_WIDTH = 24 * PIXEL;
const WALK_HEIGHT = 16 * PIXEL;
const HANG_WIDTH = 15 * PIXEL;
const HANG_HEIGHT = 21 * PIXEL;
const SCRUFF_Y = 2.5 * PIXEL; // where the held cat is pinched, from the top of the hanging sprite
const MOUTH_Y = WALK_HEIGHT * 0.6; // eating point, from the top of the walking sprite
const FISH_WIDTH = 10 * PIXEL;
const FISH_HEIGHT = 5 * PIXEL;
const EDGE = 16;
const WALK_SPEED = 0.7; // px per 60fps frame
const RUN_SPEED = 4.5;
const DRAG_THRESHOLD = 5; // px of movement before a press becomes a grab
const MAX_THROW_SPEED = 40;
const BUBBLE_DURATION = 1500;
const EAT_PAUSE = 900;
const GROWTH_PER_FISH = 0.15;
const MAX_FISH = 6; // the next fish after this many makes it pop
const BURST_DURATION = 700; // wobble before popping
const POP_DURATION = 900; // particles, then respawn
const POP_PARTICLES = 22;
const POP_COLORS = [
  "#f29b4b",
  "#c96a2c",
  "#fff4e6",
  "#f4a7b0",
  "#c9c77c",
  "#78a3c6",
];

const COLORS_WITH_FISH = { ...COLORS, B: "#78a3c6", L: "#cfe3f1" };

// Merge horizontal runs of the same color into one <rect> each
const toRects = (rows) =>
  rows.flatMap((row, y) => {
    const rects = [];
    let x = 0;
    while (x < row.length) {
      const key = row[x];
      let width = 1;
      while (row[x + width] === key) width++;
      if (key !== ".") {
        rects.push({ x, y, width, color: COLORS_WITH_FISH[key] });
      }
      x += width;
    }
    return rects;
  });

const FRAMES = {
  walkA: toRects(WALK_A),
  walkB: toRects(WALK_B),
  sit: toRects(SIT),
  hang: toRects(HANG),
  heart: toRects(HEART),
  fish: toRects(FISH),
};

const Pixels = ({ rects, className }) => (
  <g className={className}>
    {rects.map(({ x, y, width, color }) => (
      <rect
        key={`${x}-${y}`}
        x={x}
        y={y}
        width={width}
        height={1}
        fill={color}
      />
    ))}
  </g>
);

const random = (min, max) => min + Math.random() * (max - min);

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The cat scales from its bottom-center, so its visible box depends on the current scale
const getBounds = (scale, hanging = false) => {
  const visibleHalfWidth = (WALK_WIDTH * scale) / 2;
  const below = hanging ? (HANG_HEIGHT - WALK_HEIGHT) * scale : 0;
  const minX = EDGE - WALK_WIDTH / 2 + visibleHalfWidth;
  const minY = EDGE - WALK_HEIGHT + WALK_HEIGHT * scale;
  return {
    minX,
    minY,
    maxX: Math.max(
      minX,
      window.innerWidth - EDGE - WALK_WIDTH / 2 - visibleHalfWidth,
    ),
    maxY: Math.max(minY, window.innerHeight - EDGE - WALK_HEIGHT - below),
  };
};

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const createParticles = () =>
  Array.from({ length: POP_PARTICLES }, (_, i) => {
    const angle = (i / POP_PARTICLES) * Math.PI * 2 + random(-0.2, 0.2);
    const distance = random(50, 120);
    return {
      id: i,
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance,
      size: Math.round(random(1, 3)) * PIXEL,
      color: POP_COLORS[i % POP_COLORS.length],
    };
  });

export const PixelCat = () => {
  const catRef = useRef(null);
  const hangRef = useRef(null);
  const bubbleTimer = useRef(null);
  // Simulation state shared by the animation loop and the pointer handlers
  const sim = useRef({
    mode: "rest",
    restUntil: 0,
    pausedUntil: 0,
    position: { x: EDGE, y: 0 },
    target: { x: EDGE, y: 0 },
    velocity: { x: 0, y: 0 },
    angle: 0,
    angularVelocity: 0,
    scale: 1,
    targetScale: 1,
    fishEaten: 0,
    food: null,
    pointer: { x: 0, y: 0 },
    lastPointer: { x: 0, y: 0 },
    press: null,
  });
  const [pose, setPose] = useState("sit");
  const [isFacingLeft, setIsFacingLeft] = useState(false);
  const [bubble, setBubble] = useState(null);
  const [landCount, setLandCount] = useState(0);
  const [food, setFood] = useState(null);
  const [fishEaten, setFishEaten] = useState(0);
  const [pop, setPop] = useState(null);

  const showBubble = useCallback((text) => {
    setBubble(text);
    clearTimeout(bubbleTimer.current);
    bubbleTimer.current = setTimeout(() => setBubble(null), BUBBLE_DURATION);
  }, []);

  useEffect(() => {
    const cat = catRef.current;
    const state = sim.current;
    let isLeft = false;
    let frameId = 0;
    let lastTime = performance.now();

    state.position.y = getBounds(1).maxY;
    state.target = { ...state.position };

    const place = () => {
      const { x, y } = state.position;
      cat.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${state.scale})`;
      hangRef.current.style.rotate = `${state.angle}rad`;
    };

    const faceTowards = (x) => {
      const shouldFaceLeft = x < state.position.x;
      if (shouldFaceLeft !== isLeft) {
        isLeft = shouldFaceLeft;
        setIsFacingLeft(shouldFaceLeft);
      }
    };

    const rest = (until) => {
      state.mode = "rest";
      state.restUntil = until;
      setPose("sit");
    };

    const walkTo = (x, y, mode = "walk") => {
      const bounds = getBounds(state.scale);
      state.target.x = clamp(x, bounds.minX, bounds.maxX);
      state.target.y = clamp(y, bounds.minY, bounds.maxY);
      faceTowards(state.target.x);
      state.mode = mode;
      setPose(mode === "chasing" ? "run" : "walk");
    };

    const swing = (drive, dt) => {
      state.angularVelocity += (drive * 0.006 - state.angle * 0.06) * dt;
      state.angularVelocity *= 0.93 ** dt;
      state.angle = clamp(state.angle + state.angularVelocity * dt, -1.3, 1.3);
    };

    const land = (now) => {
      const bounds = getBounds(state.scale);
      // Keep the paws where the dangling feet were
      state.position.y += (HANG_HEIGHT - WALK_HEIGHT) * state.scale;
      state.position.x = clamp(state.position.x, bounds.minX, bounds.maxX);
      state.position.y = clamp(state.position.y, bounds.minY, bounds.maxY);
      state.angle = 0;
      state.angularVelocity = 0;
      rest(now + 1400);
      setLandCount((count) => count + 1);
    };

    const eat = (now) => {
      state.food = null;
      setFood(null);
      state.fishEaten += 1;
      setFishEaten(state.fishEaten);

      if (state.fishEaten > MAX_FISH) {
        state.mode = "bursting";
        state.restUntil = now + BURST_DURATION;
        setPose("burst");
        showBubble("!!!");
        return;
      }
      state.targetScale = 1 + state.fishEaten * GROWTH_PER_FISH;
      rest(now + EAT_PAUSE);
      showBubble("nom!");
    };

    const explode = (now) => {
      const { x, y } = state.position;
      const visibleHeight = WALK_HEIGHT * state.scale;
      setPop({
        key: now,
        x: x + WALK_WIDTH / 2,
        y: y + WALK_HEIGHT - visibleHeight / 2,
        particles: createParticles(),
      });
      setBubble(null);
      state.mode = "popped";
      state.restUntil = now + POP_DURATION;
      setPose("gone");
    };

    const respawn = () => {
      state.scale = 1;
      state.targetScale = 1;
      state.fishEaten = 0;
      setFishEaten(0);
      const bounds = getBounds(1);
      state.position.x = random(bounds.minX, bounds.maxX);
      state.position.y = window.innerHeight + 8;
      state.target.x = state.position.x;
      state.target.y = bounds.maxY;
      state.mode = "rising";
      setPose("walk");
      setPop(null);
    };

    const step = (now) => {
      const dt = Math.min((now - lastTime) / (1000 / 60), 3);
      lastTime = now;
      const { position, target, velocity } = state;

      state.scale += (state.targetScale - state.scale) * 0.15 * dt;

      if (state.mode === "held") {
        const { pointer, lastPointer } = state;
        velocity.x =
          velocity.x * 0.6 + ((pointer.x - lastPointer.x) / dt) * 0.4;
        velocity.y =
          velocity.y * 0.6 + ((pointer.y - lastPointer.y) / dt) * 0.4;
        state.lastPointer = { ...pointer };
        // Pin the scruff to the pointer; the cat scales around its bottom-center
        position.x = pointer.x - WALK_WIDTH / 2;
        position.y =
          pointer.y - (WALK_HEIGHT + (SCRUFF_Y - WALK_HEIGHT) * state.scale);
        swing(velocity.x, dt);
      } else if (state.mode === "flying") {
        const bounds = getBounds(state.scale, true);
        position.x += velocity.x * dt;
        position.y += velocity.y * dt;
        velocity.x *= 0.93 ** dt;
        velocity.y *= 0.93 ** dt;
        if (position.x < bounds.minX || position.x > bounds.maxX) {
          position.x = clamp(position.x, bounds.minX, bounds.maxX);
          velocity.x *= -0.6;
        }
        if (position.y < bounds.minY || position.y > bounds.maxY) {
          position.y = clamp(position.y, bounds.minY, bounds.maxY);
          velocity.y *= -0.6;
        }
        swing(-velocity.x * 0.3, dt);
        if (Math.hypot(velocity.x, velocity.y) < 0.4) land(now);
      } else if (state.mode === "bursting") {
        if (now >= state.restUntil) explode(now);
      } else if (state.mode === "popped") {
        if (now >= state.restUntil) respawn();
      } else if (state.mode === "rising") {
        position.y += (target.y - position.y) * 0.12 * dt;
        if (Math.abs(target.y - position.y) < 1) {
          position.y = target.y;
          rest(now + 1200);
          setLandCount((count) => count + 1);
          showBubble("meow!");
        }
      } else if (now < state.pausedUntil) {
        if (state.mode !== "rest") rest(state.pausedUntil);
      } else if (state.food) {
        // Scaling from the bottom-center moves the mouth up as the cat grows
        const mouthOffsetY =
          WALK_HEIGHT + (MOUTH_Y - WALK_HEIGHT) * state.scale;
        const mouthX = position.x + WALK_WIDTH / 2;
        const mouthY = position.y + mouthOffsetY;
        const dx = state.food.x - mouthX;
        const dy = state.food.y - mouthY;
        const distance = Math.hypot(dx, dy);
        if (distance < 12 + 20 * state.scale) {
          eat(now);
        } else {
          if (state.mode !== "chasing") {
            walkTo(
              state.food.x - WALK_WIDTH / 2,
              state.food.y - mouthOffsetY,
              "chasing",
            );
          }
          const stride = Math.min(distance, RUN_SPEED * dt);
          position.x += (dx / distance) * stride;
          position.y += (dy / distance) * stride;
          faceTowards(state.food.x - WALK_WIDTH / 2);
        }
      } else if (state.mode === "rest") {
        if (now >= state.restUntil) {
          const bounds = getBounds(state.scale);
          walkTo(
            random(bounds.minX, bounds.maxX),
            random(bounds.minY, bounds.maxY),
          );
        }
      } else {
        const dx = target.x - position.x;
        const dy = target.y - position.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 2) {
          rest(now + random(1500, 5000));
        } else {
          const stride = Math.min(distance, WALK_SPEED * dt);
          position.x += (dx / distance) * stride;
          position.y += (dy / distance) * stride;
        }
      }

      place();
      frameId = requestAnimationFrame(step);
    };

    const handleResize = () => {
      const bounds = getBounds(state.scale);
      state.position.x = clamp(state.position.x, bounds.minX, bounds.maxX);
      state.position.y = clamp(state.position.y, bounds.minY, bounds.maxY);
      state.target.x = clamp(state.target.x, bounds.minX, bounds.maxX);
      state.target.y = clamp(state.target.y, bounds.minY, bounds.maxY);
      place();
    };

    place();
    window.addEventListener("resize", handleResize);
    if (!prefersReducedMotion()) frameId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [showBubble]);

  useEffect(() => () => clearTimeout(bubbleTimer.current), []);

  const handleFeed = () => {
    const state = sim.current;
    if (state.food || ["bursting", "popped", "rising"].includes(state.mode)) {
      return;
    }
    const margin = EDGE + FISH_WIDTH;
    const nextFood = {
      x: random(margin, window.innerWidth - margin),
      y: random(margin, window.innerHeight - margin),
    };
    state.food = nextFood;
    setFood(nextFood);
  };

  const handlePointerDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    sim.current.press = { x: event.clientX, y: event.clientY };
  };

  const handlePointerMove = (event) => {
    const state = sim.current;
    if (!state.press) return;
    state.pointer = { x: event.clientX, y: event.clientY };

    const moved = Math.hypot(
      event.clientX - state.press.x,
      event.clientY - state.press.y,
    );
    const canGrab = ["rest", "walk", "chasing", "flying"].includes(state.mode);
    if (canGrab && moved > DRAG_THRESHOLD && !prefersReducedMotion()) {
      state.mode = "held";
      state.lastPointer = { ...state.pointer };
      state.velocity = { x: 0, y: 0 };
      setBubble(null);
      setPose("held");
    }
  };

  const handlePointerUp = () => {
    const state = sim.current;
    if (!state.press) return;
    state.press = null;

    if (state.mode === "held") {
      const speed = Math.hypot(state.velocity.x, state.velocity.y);
      if (speed > MAX_THROW_SPEED) {
        state.velocity.x *= MAX_THROW_SPEED / speed;
        state.velocity.y *= MAX_THROW_SPEED / speed;
      }
      state.mode = "flying";
    } else if (["rest", "walk", "chasing"].includes(state.mode)) {
      state.pausedUntil = performance.now() + BUBBLE_DURATION;
      showBubble("meow!");
    }
  };

  // A still cat (reduced motion) can't walk to the food, so don't offer it
  const [canFeed] = useState(() => !prefersReducedMotion());
  const isFeedingBlocked = Boolean(food) || pose === "burst" || pose === "gone";
  const isPopping = pose === "burst" || pose === "gone";
  const feedLabel = isPopping
    ? "Uh oh…"
    : food
      ? `${CAT_NAME} is on it!`
      : `Feed ${CAT_NAME}`;

  return (
    <>
      <div
        ref={catRef}
        role="presentation"
        data-pose={pose}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="pixel-cat"
        style={{ width: WALK_WIDTH, height: WALK_HEIGHT }}
      >
        {bubble && (
          <div key={bubble} className="cat-bubble">
            {bubble === "meow!" && (
              <svg viewBox="0 0 7 6" width={7 * PIXEL} height={6 * PIXEL}>
                <Pixels rects={FRAMES.heart} />
              </svg>
            )}
            <span>{bubble}</span>
          </div>
        )}

        <svg
          key={landCount}
          viewBox="0 0 24 16"
          width={WALK_WIDTH}
          height={WALK_HEIGHT}
          shapeRendering="crispEdges"
          className={`cat-ground ${landCount > 0 ? "cat-land" : ""} ${
            isFacingLeft ? "-scale-x-100" : ""
          }`}
        >
          <Pixels rects={FRAMES.walkA} className="cat-walk-a" />
          <Pixels rects={FRAMES.walkB} className="cat-walk-b" />
          <Pixels rects={FRAMES.sit} className="cat-sit" />
        </svg>

        <div
          ref={hangRef}
          className="cat-hang"
          style={{
            width: HANG_WIDTH,
            height: HANG_HEIGHT,
            marginLeft: -HANG_WIDTH / 2,
            transformOrigin: `50% ${SCRUFF_Y}px`,
          }}
        >
          <svg
            viewBox="0 0 15 21"
            width={HANG_WIDTH}
            height={HANG_HEIGHT}
            shapeRendering="crispEdges"
          >
            <Pixels rects={FRAMES.hang} />
          </svg>
        </div>
      </div>

      {food && (
        <svg
          aria-hidden="true"
          viewBox="0 0 10 5"
          width={FISH_WIDTH}
          height={FISH_HEIGHT}
          shapeRendering="crispEdges"
          className="cat-fish"
          style={{
            left: food.x - FISH_WIDTH / 2,
            top: food.y - FISH_HEIGHT / 2,
          }}
        >
          <Pixels rects={FRAMES.fish} />
        </svg>
      )}

      {pop && (
        <div
          key={pop.key}
          aria-hidden="true"
          className="cat-pop"
          style={{ left: pop.x, top: pop.y }}
        >
          {pop.particles.map(({ id, dx, dy, size, color }) => (
            <span
              key={id}
              className="cat-pop-particle"
              style={{
                width: size,
                height: size,
                background: color,
                "--dx": `${dx}px`,
                "--dy": `${dy}px`,
              }}
            />
          ))}
          <svg
            viewBox="0 0 7 6"
            width={7 * PIXEL * 2}
            height={6 * PIXEL * 2}
            shapeRendering="crispEdges"
            className="cat-pop-heart"
          >
            <Pixels rects={FRAMES.heart} />
          </svg>
          <span className="cat-pop-text">POP!</span>
        </div>
      )}

      {canFeed && (
        <button
          type="button"
          onClick={handleFeed}
          aria-disabled={isFeedingBlocked}
          aria-label={`${feedLabel} (${fishEaten} of ${MAX_FISH + 1} fish)`}
          className="cat-feed-button"
        >
          <span className="cat-feed-tooltip" aria-hidden="true">
            {feedLabel}
          </span>
          <svg
            viewBox="0 0 10 5"
            width={FISH_WIDTH * 1.5}
            height={FISH_HEIGHT * 1.5}
            shapeRendering="crispEdges"
            aria-hidden="true"
            className="cat-feed-fish"
          >
            <Pixels rects={FRAMES.fish} />
          </svg>
          <span className="cat-feed-meter" aria-hidden="true">
            {Array.from({ length: MAX_FISH + 1 }, (_, i) => (
              <span key={i} className={i < fishEaten ? "is-full" : ""} />
            ))}
          </span>
        </button>
      )}
    </>
  );
};
