const ICONS = {
  arrow: [
    [5.2, 0.6],
    [9.8, 5.2],
    [14.4, 9.8],
    [9.8, 14.4],
    [5.2, 19],
  ],
  menu: [0.6, 5.2, 9.8, 14.4, 19].map((x) => [x, 5.2]).concat([0.6, 5.2, 9.8, 14.4, 19].map((x) => [x, 14.4])),
  plus: [
    [9.8, 0.6],
    [9.8, 5.2],
    [0.6, 9.8],
    [5.2, 9.8],
    [9.8, 9.8],
    [14.4, 9.8],
    [19, 9.8],
    [9.8, 14.4],
    [9.8, 19],
  ],
};

export function PixelIcon({ name, size = 22 }: { name: keyof typeof ICONS; size?: number }) {
  return (
    <svg className="px" width={size} height={size} viewBox="0 0 23 23" aria-hidden="true" fill="currentColor">
      {ICONS[name].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="3.4" height="3.4" />
      ))}
    </svg>
  );
}
