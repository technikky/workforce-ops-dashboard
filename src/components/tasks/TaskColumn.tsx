import type { Task, TaskStatus } from '../../types'
import { STATUS_TONE } from '../ui/Badge'
import { TaskCard } from './TaskCard'

const DOT: Record<TaskStatus, string> = {
  Backlog: 'bg-slate-400',
  'In Progress': 'bg-brand-500',
  Review: 'bg-violet-500',
  Done: 'bg-emerald-500',
}

interface TaskColumnProps {
  status: TaskStatus
  tasks: Task[]
}

export function TaskColumn({ status, tasks }: TaskColumnProps) {
  return (
    <section className="flex min-w-0 flex-col rounded-xl bg-slate-100/60 p-3 dark:bg-slate-900/50">
      <header className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${DOT[status]}`} />
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            {status}
          </h3>
        </div>
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
            STATUS_TONE[status] === 'gray'
              ? 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
              : 'bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          {tasks.length}
        </span>
      </header>

      <div className="flex flex-1 flex-col gap-3">
        {tasks.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 py-8 text-center text-xs text-slate-400 dark:border-slate-700">
            No tasks
          </div>
        ) : (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        )}
      </div>
    </section>
  )
}
