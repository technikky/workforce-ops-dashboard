import {
  CheckCircle2,
  UserPlus,
  FolderKanban,
  Settings2,
  type LucideIcon,
} from 'lucide-react'
import type { Activity, ActivityType } from '../../types'
import { timeAgo } from '../../lib/format'

const ICONS: Record<ActivityType, { icon: LucideIcon; class: string }> = {
  task: {
    icon: CheckCircle2,
    class: 'bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400',
  },
  employee: {
    icon: UserPlus,
    class: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400',
  },
  project: {
    icon: FolderKanban,
    class: 'bg-violet-50 text-violet-600 dark:bg-violet-950 dark:text-violet-400',
  },
  system: {
    icon: Settings2,
    class: 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400',
  },
}

export function ActivityStream({ activities }: { activities: Activity[] }) {
  return (
    <ul className="divide-y divide-slate-100 dark:divide-slate-800" role="feed">
      {activities.map((activity) => {
        const { icon: Icon, class: iconClass } = ICONS[activity.type]
        return (
          <li key={activity.id} className="flex gap-3 px-5 py-3.5">
            <span
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${iconClass}`}
            >
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-slate-700 dark:text-slate-300">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {activity.actor}
                </span>{' '}
                {activity.message}
              </p>
              <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">
                {timeAgo(activity.timestamp)}
              </p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
