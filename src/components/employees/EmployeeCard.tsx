import { Mail, MapPin } from 'lucide-react'
import type { Employee } from '../../types'
import { Avatar } from '../ui/Avatar'
import { Badge, EMPLOYEE_STATUS_TONE } from '../ui/Badge'

export function EmployeeCard({ employee }: { employee: Employee }) {
  return (
    <article className="card-surface flex flex-col p-5 transition-shadow hover:shadow-card-hover">
      <div className="flex items-center gap-3">
        <Avatar initials={employee.initials} color={employee.avatarColor} size="lg" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
            {employee.name}
          </h3>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            {employee.role}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <Badge tone="gray">{employee.department}</Badge>
        <Badge tone={EMPLOYEE_STATUS_TONE[employee.status]} dot>
          {employee.status}
        </Badge>
      </div>

      <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
        <p className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Mail className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{employee.email}</span>
        </p>
        <p className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{employee.location}</span>
        </p>
      </div>
    </article>
  )
}
