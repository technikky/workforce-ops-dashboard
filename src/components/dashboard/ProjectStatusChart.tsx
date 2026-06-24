import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useTheme } from '../../context/ThemeContext'
import type { ProjectProgress } from '../../types'
import { ChartTooltip } from './ChartTooltip'

function barColor(progress: number): string {
  if (progress >= 75) return '#10b981'
  if (progress >= 50) return '#3563ff'
  if (progress >= 35) return '#f59e0b'
  return '#ef4444'
}

export function ProjectStatusChart({ data }: { data: ProjectProgress[] }) {
  const { theme } = useTheme()
  const axis = theme === 'dark' ? '#94a3b8' : '#64748b'
  const grid = theme === 'dark' ? '#1e293b' : '#e2e8f0'

  return (
    <div className="h-72 w-full px-2 pb-2 pt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 4, right: 16, left: 8, bottom: 0 }}
          barSize={18}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={grid} horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 100]}
            tick={{ fill: axis, fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: grid }}
            unit="%"
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: axis, fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            width={110}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: grid, opacity: 0.4 }} />
          <Bar dataKey="progress" name="Progress" radius={[0, 6, 6, 0]}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={barColor(entry.progress)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
