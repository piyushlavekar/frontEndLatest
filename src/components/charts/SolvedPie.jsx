import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#3b63ff', '#1f2937'];

export default function SolvedPie({ solved = 0, total = 0, isDark = true }) {
  const unsolved = Math.max(0, total - solved);
  const data = [
    { name: 'Solved', value: solved },
    { name: 'Unsolved', value: unsolved },
  ];
  const palette = isDark ? ['#6a45ff', '#1f2937'] : ['#3b63ff', '#dfe3ee'];

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            innerRadius={60}
            outerRadius={95}
            startAngle={90}
            endAngle={-270}
            dataKey="value"
            stroke="none"
            paddingAngle={2}
            animationBegin={80}
            animationDuration={900}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={palette[i % palette.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: isDark ? 'rgba(13,16,24,0.9)' : 'rgba(255,255,255,0.95)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 12,
              color: isDark ? '#eef0f7' : '#181c27',
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
