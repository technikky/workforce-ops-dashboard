import { Calendar, Trash2, MoveRight } from 'lucide-react'
import type { Task } from '../../types'
import { TASK_STATUSES } from '../../types'
import { useData } from '../../context/DataContext'
import { Avatar } from '../ui/Avatar'
import { Badge, PRIORITY_TONE } from '../ui/Badge'
import { cn, daysUntil, formatDate } from '../../lib/format'

export function TaskCard({ task }: { task: Task }) {
  const { getEmployee, moveTask, deleteTask } = useData()
  const assignee = getEmployee(task.assigneeId)

  const remaining = daysUntil(task.dueDate)
  const overdue = task.status !== 'Done' && remaining < 0

  const currentIndex = TASK_STATUSES.indexOf(task.status)
  const nextStatus = TASK_STATUSES[currentIndex + 1]

  return (
    <article className="group card-surface p-4 transition-shadow hover:shadow-card-hover">
      <div className="flex items-start justify-between gap-2">
        <Badge tone={PRIORITY_TONE[task.priority]} dot>
          {task.priority}
        </Badge>
        <button
          onClick={() => deleteTask(task.id)}
          className="rounded-md p-1 text-slate-300 opacity-0 transition hover:bg-red-50 hover:text-red-500 focus-ring group-hover:opacity-100 dark:text-slate-600 dark:hover:bg-red-950"
          aria-label={`Delete task ${task.title}`}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <h4 className="mt-2.5 text-sm font-semibold leading-snug text-slate-900 dark:text-slate-100">
        {task.title}
      </h4>
      <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
        {task.description}
      </p>

      <p className="mt-3 inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
        {task.project}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
        <div className="flex items-center gap-2">
          {assignee ? (
            <>
              <Avatar initials={assignee.initials} color={assignee.avatarColor} size="sm" />
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {assignee.name.split(' ')[0]}
              </span>
            </>
          ) : (
            <span className="text-xs text-slate-400">Unassigned</span>
          )}
        </div>

        <span
          className={cn(
            'inline-flex items-center gap-1 text-xs',
            overdue
              ? 'font-medium text-red-600 dark:text-red-400'
              : 'text-slate-500 dark:text-slate-400',
          )}
          title={formatDate(task.dueDate)}
        >
          <Calendar className="h-3.5 w-3.5" />
          {overdue ? `${Math.abs(remaining)}d overdue` : formatDate(task.dueDate)}
        </span>
      </div>

      {nextStatus && (
        <button
          onClick={() => moveTask(task.id, nextStatus)}
          className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 focus-ring dark:border-slate-700 dark:text-slate-400 dark:hover:border-brand-800 dark:hover:bg-brand-950 dark:hover:text-brand-300"
        >
          Move to {nextStatus}
          <MoveRight className="h-3.5 w-3.5" />
        </button>
      )}
    </article>
  )
}
