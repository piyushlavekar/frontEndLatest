import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from 'recharts';

export default function TopicBars({ topics = [], isDark = true }) {
  const data = topics.map((t) => ({
    name: t.name,
    solved: t.solved,
    total: t.total,
    pct: t.total ? Math.round((t.solved / t.total) * 100) : 0,
  }));

  const axisColor = isDark ? '#b8bfd1' : '#5a6378';
  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(60,72,120,0.12)';

  return (
    <div className="h-80 w-full">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
          <defs>
            <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7c5cff" />
              <stop offset="100%" stopColor="#3b63ff" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke={gridColor} />
          <XAxis dataKey="name" stroke={axisColor} tick={{ fontSize: 12 }} />
          <YAxis stroke={axisColor} tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              background: isDark ? 'rgba(13,16,24,0.9)' : 'rgba(255,255,255,0.95)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 12,
              color: isDark ? '#eef0f7' : '#181c27',
            }}
            formatter={(v, key, { payload }) => [`${v} / ${payload.total} (${payload.pct}%)`, 'Solved']}
          />
          <Bar dataKey="solved" radius={[10, 10, 4, 4]} animationDuration={900}>
            {data.map((_, i) => (
              <Cell key={i} fill="url(#barGrad)" />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
