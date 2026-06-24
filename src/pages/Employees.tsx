import { useMemo, useState } from 'react'
import { Users, LayoutGrid, Table as TableIcon } from 'lucide-react'
import { useData } from '../context/DataContext'
import { DEPARTMENTS, EMPLOYEE_STATUSES, type Department, type EmployeeStatus } from '../types'
import { EmployeeCard } from '../components/employees/EmployeeCard'
import { Avatar } from '../components/ui/Avatar'
import { Badge, EMPLOYEE_STATUS_TONE } from '../components/ui/Badge'
import { Select } from '../components/ui/Select'
import { SearchInput } from '../components/ui/SearchInput'
import { EmptyState } from '../components/ui/EmptyState'
import { cn } from '../lib/format'

type DeptFilter = Department | 'All'
type StatusFilter = EmployeeStatus | 'All'
type ViewMode = 'grid' | 'table'

export function Employees() {
  const { employees } = useData()
  const [query, setQuery] = useState('')
  const [dept, setDept] = useState<DeptFilter>('All')
  const [status, setStatus] = useState<StatusFilter>('All')
  const [view, setView] = useState<ViewMode>('grid')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return employees.filter((emp) => {
      const matchesQuery =
        !q ||
        emp.name.toLowerCase().includes(q) ||
        emp.role.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q)
      const matchesDept = dept === 'All' || emp.department === dept
      const matchesStatus = status === 'All' || emp.status === status
      return matchesQuery && matchesDept && matchesStatus
    })
  }, [employees, query, dept, status])

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search by name, role, or email…"
          className="lg:max-w-md lg:flex-1"
        />

        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={dept}
            onChange={(e) => setDept(e.target.value as DeptFilter)}
            className="w-40"
            aria-label="Filter by department"
          >
            <option value="All">All departments</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </Select>
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value as StatusFilter)}
            className="w-32"
            aria-label="Filter by status"
          >
            <option value="All">All status</option>
            {EMPLOYEE_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>

          {/* View toggle */}
          <div className="flex rounded-lg border border-slate-300 p-0.5 dark:border-slate-700">
            <button
              onClick={() => setView('grid')}
              className={cn(
                'rounded-md p-1.5 transition-colors',
                view === 'grid'
                  ? 'bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300',
              )}
              aria-label="Grid view"
              aria-pressed={view === 'grid'}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setView('table')}
              className={cn(
                'rounded-md p-1.5 transition-colors',
                view === 'table'
                  ? 'bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300',
              )}
              aria-label="Table view"
              aria-pressed={view === 'table'}
            >
              <TableIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400">
        Showing <span className="font-semibold">{filtered.length}</span> of{' '}
        <span className="font-semibold">{employees.length}</span> employees
      </p>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="card-surface">
          <EmptyState
            icon={Users}
            title="No employees found"
            description="Try a different search term or clear your filters."
          />
        </div>
      ) : view === 'grid' ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((emp) => (
            <EmployeeCard key={emp.id} employee={emp} />
          ))}
        </div>
      ) : (
        <div className="card-surface overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3 font-medium">Employee</th>
                  <th className="px-5 py-3 font-medium">Role</th>
                  <th className="hidden px-5 py-3 font-medium md:table-cell">Department</th>
                  <th className="hidden px-5 py-3 font-medium lg:table-cell">Location</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filtered.map((emp) => (
                  <tr
                    key={emp.id}
                    className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar initials={emp.initials} color={emp.avatarColor} size="sm" />
                        <div className="min-w-0">
                          <p className="font-medium text-slate-900 dark:text-slate-100">
                            {emp.name}
                          </p>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {emp.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-slate-600 dark:text-slate-300">
                      {emp.role}
                    </td>
                    <td className="hidden px-5 py-3 md:table-cell">
                      <Badge tone="gray">{emp.department}</Badge>
                    </td>
                    <td className="hidden px-5 py-3 text-slate-600 lg:table-cell dark:text-slate-300">
                      {emp.location}
                    </td>
                    <td className="px-5 py-3">
                      <Badge tone={EMPLOYEE_STATUS_TONE[emp.status]} dot>
                        {emp.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
