import type { LucideIcon } from 'lucide-react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { cn } from '../../lib/format'
import { Card } from '../ui/Card'

interface MetricCardProps {
  label: string
  value: string | number
  icon: LucideIcon
  iconClass: string
  trend?: { value: number; positiveIsGood?: boolean }
  hint?: string
}

export function MetricCard({
  label,
  value,
  icon: Icon,
  iconClass,
  trend,
  hint,
}: MetricCardProps) {
  const up = trend ? trend.value >= 0 : false
  const positiveIsGood = trend?.positiveIsGood ?? true
  const good = up === positiveIsGood

  return (
    <Card className="p-5 transition-shadow hover:shadow-card-hover">
      <div className="flex items-start justify-between">
        <div className={cn('flex h-11 w-11 items-center justify-center rounded-xl', iconClass)}>
          <Icon className="h-5 w-5" />
        </div>
        {trend && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold',
              good
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                : 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400',
            )}
          >
            {up ? (
              <ArrowUpRight className="h-3.5 w-3.5" />
            ) : (
              <ArrowDownRight className="h-3.5 w-3.5" />
            )}
            {Math.abs(trend.value)}%
          </span>
        )}
      </div>
      <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
        {value}
      </p>
      <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">{label}</p>
      {hint && <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">{hint}</p>}
    </Card>
  )
}
