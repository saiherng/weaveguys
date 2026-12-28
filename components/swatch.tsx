import { patterns } from '@/lib/patterns';

const C = 10; // size of one crossing

/** A flat drawing of one weave pattern, with a single dark thread. */
export function Swatch({ pattern, columns, rows, darkRow }: { pattern: number; columns: number; rows: number; darkRow: number }) {
  const over = patterns[pattern];
  let gaps = '', tops = '';
  for (let i = 0; i < columns; i++) for (let j = 0; j < rows; j++) if (over(i, j)) {
    gaps += `M${i * C + 0.4} ${j * C}h9.2v10h-9.2z`;
    tops += `M${i * C + 1.2} ${j * C - 0.6}h7.6v11.2h-7.6z`;
  }
  return (
    <svg className="sw" viewBox={`0 0 ${columns * C} ${rows * C}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {Array.from({ length: columns }, (_, i) => <rect key={i} x={i * C + 1.2} y={0} width={7.6} height={rows * C} />)}
      {Array.from({ length: rows }, (_, j) => <rect key={`r${j}`} className={j === darkRow ? 'l' : 'e'} x={0} y={j * C + 1.2} width={columns * C} height={7.6} />)}
      <path className="g" d={gaps} />
      <path d={tops} />
    </svg>
  );
}
