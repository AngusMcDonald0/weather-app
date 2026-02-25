interface Props {
  directionDeg: number;
  size?: number;
}

export function WindDirectionArrow({ directionDeg, size = 40 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      style={{ transform: `rotate(${directionDeg + 180}deg)`, display: 'block' }}
      aria-hidden="true"
    >
      <line
        x1="20"
        y1="34"
        x2="20"
        y2="8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <polygon points="20,6 14,20 26,20" fill="currentColor" />
    </svg>
  );
}
