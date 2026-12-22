import { flushSync } from "react-dom";

/**
 * Runs a state update inside a circular reveal starting at `origin` ({ x, y } in the viewport).
 * Updates instantly with reduced motion or when the browser has no View Transitions.
 */
export const revealTransition = (update, origin) => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  // flushSync: the DOM must be updated before the browser snapshots the new state
  const updateNow = () => flushSync(update);

  if (!document.startViewTransition || reduceMotion) {
    updateNow();
    return;
  }

  if (origin) {
    const root = document.documentElement;
    root.style.setProperty("--reveal-x", `${origin.x}px`);
    root.style.setProperty("--reveal-y", `${origin.y}px`);
  }
  document.startViewTransition(updateNow);
};
