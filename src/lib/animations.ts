export const easeSmooth = [0.22, 1, 0.36, 1] as [
  number,
  number,
  number,
  number,
];

export const fadeUpTransition = (delay = 0) => ({
  duration: 0.6,
  delay,
  ease: easeSmooth,
});

export const viewportOnce = {
  once: true,
  margin: "-80px" as const,
};
