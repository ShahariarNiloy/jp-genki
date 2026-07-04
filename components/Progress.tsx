"use client";

export function StatBar({
  done,
  total,
  tone = "from-ai-soft to-ai",
  label = "mastered",
}: {
  done: number;
  total: number;
  tone?: string;
  label?: string;
}) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  const complete = pct === 100;
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-xs font-medium text-sumi-faint">{label}</span>
        <span className="text-xs font-bold tabular-nums text-sumi-soft">
          {complete ? "✓ done" : `${done}/${total}`}
        </span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-washi-edge">
        <div
          className={`h-full rounded-full bg-gradient-to-r transition-all duration-700 ease-out ${
            complete ? "from-wakakusa-soft to-wakakusa" : tone
          }`}
          style={{ width: `${Math.max(pct, done > 0 ? 6 : 0)}%` }}
        />
      </div>
    </div>
  );
}

export function Ring({
  done,
  total,
  size = 76,
}: {
  done: number;
  total: number;
  size?: number;
}) {
  const pct = total ? done / total : 0;
  const complete = pct >= 1;
  const stroke = 8;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="ringgrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={complete ? "#78C48E" : "#7C86E0"} />
            <stop offset="100%" stopColor={complete ? "#4EA36A" : "#4655C4"} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-washi-edge"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#ringgrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <span
        className="absolute inset-0 grid place-items-center font-display text-sm font-bold tabular-nums"
        style={{ color: complete ? "#4EA36A" : "#4655C4" }}
      >
        {complete ? "🎉" : `${Math.round(pct * 100)}%`}
      </span>
    </div>
  );
}
