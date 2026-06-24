import type { ReactNode } from 'react'
import { cn } from '../../lib/format'
import type { EmployeeStatus, TaskPriority, TaskStatus } from '../../types'

type Tone = 'gray' | 'blue' | 'green' | 'amber' | 'red' | 'purple'

const TONES: Record<Tone, string> = {
  gray: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  blue: 'bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300',
  green: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  amber: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
  red: 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300',
  purple: 'bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300',
}

interface BadgeProps {
  tone?: Tone
  children: ReactNode
  className?: string
  dot?: boolean
}

export function Badge({ tone = 'gray', children, className, dot }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium',
        TONES[tone],
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />}
      {children}
    </span>
  )
}

// --- Domain-specific tone maps (keeps color logic in one place) ----------

export const PRIORITY_TONE: Record<TaskPriority, Tone> = {
  High: 'red',
  Medium: 'amber',
  Low: 'blue',
}

export const STATUS_TONE: Record<TaskStatus, Tone> = {
  Backlog: 'gray',
  'In Progress': 'blue',
  Review: 'purple',
  Done: 'green',
}

export const EMPLOYEE_STATUS_TONE: Record<EmployeeStatus, Tone> = {
  Active: 'green',
  'On Leave': 'amber',
  Remote: 'blue',
}
