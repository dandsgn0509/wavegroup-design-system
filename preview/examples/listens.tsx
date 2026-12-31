const wave = [84, 62, 80, 104, 115, 92, 104, 83];

export const listens = Array.from({ length: 28 }, (_, i) => ({
  label: `${(i % 30) + 1}/12`,
  values: [wave[i % 8] + i, Math.round(wave[(i + 3) % 8] * 0.55)],
}));
