import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from 'recharts';

export default function DifficultyBars({ difficulty, isDark = true }) {
  const data = ['easy', 'medium', 'hard'].map((k) => ({
    name: k[0].toUpperCase() + k.slice(1),
    solved: difficulty?.[k]?.solved || 0,
    remaining: Math.max(0, (difficulty?.[k]?.total || 0) - (difficulty?.[k]?.solved || 0)),
  }));
  const axisColor = isDark ? '#b8bfd1' : '#5a6378';
  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(60,72,120,0.12)';

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
          <CartesianGrid strokeDasharray="4 4" stroke={gridColor} />
          <XAxis dataKey="name" stroke={axisColor} tick={{ fontSize: 12 }} />
          <YAxis stroke={axisColor} tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              background: isDark ? 'rgba(13,16,24,0.9)' : 'rgba(255,255,255,0.95)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 12,
            }}
          />
          <Legend />
          <Bar dataKey="solved" stackId="a" fill="#6a45ff" radius={[6, 6, 0, 0]} />
          <Bar dataKey="remaining" stackId="a" fill={isDark ? '#1f2937' : '#dfe3ee'} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
