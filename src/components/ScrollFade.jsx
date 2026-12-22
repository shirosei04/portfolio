export const ScrollFade = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-20 bg-linear-to-t from-ink/80 to-transparent [mask-image:linear-gradient(to_top,black_20%,transparent)] backdrop-blur-md md:h-24 ai:from-black/80 ai:backdrop-blur-none"
    />
  );
};
