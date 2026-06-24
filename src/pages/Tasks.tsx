import { useMemo, useState } from 'react'
import { Plus, ListChecks, SlidersHorizontal } from 'lucide-react'
import { useData } from '../context/DataContext'
import {
  TASK_PRIORITIES,
  TASK_STATUSES,
  type TaskPriority,
  type TaskStatus,
} from '../types'
import { TaskColumn } from '../components/tasks/TaskColumn'
import { TaskModal } from '../components/tasks/TaskModal'
import { Button } from '../components/ui/Button'
import { Select } from '../components/ui/Select'
import { SearchInput } from '../components/ui/SearchInput'
import { EmptyState } from '../components/ui/EmptyState'

type StatusFilter = TaskStatus | 'All'
type PriorityFilter = TaskPriority | 'All'

export function Tasks() {
  const { tasks } = useData()
  const [modalOpen, setModalOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All')
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return tasks.filter((task) => {
      const matchesQuery =
        !q ||
        task.title.toLowerCase().includes(q) ||
        task.description.toLowerCase().includes(q) ||
        task.project.toLowerCase().includes(q)
      const matchesStatus = statusFilter === 'All' || task.status === statusFilter
      const matchesPriority =
        priorityFilter === 'All' || task.priority === priorityFilter
      return matchesQuery && matchesStatus && matchesPriority
    })
  }, [tasks, query, statusFilter, priorityFilter])

  // Group filtered tasks by status for the board columns.
  const grouped = useMemo(() => {
    const map: Record<TaskStatus, typeof tasks> = {
      Backlog: [],
      'In Progress': [],
      Review: [],
      Done: [],
    }
    filtered.forEach((task) => map[task.status].push(task))
    return map
  }, [filtered])

  const visibleColumns =
    statusFilter === 'All' ? TASK_STATUSES : ([statusFilter] as TaskStatus[])

  const hasFilters =
    !!query || statusFilter !== 'All' || priorityFilter !== 'All'

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search tasks by title, description, or project…"
          className="lg:max-w-md lg:flex-1"
        />

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-slate-400">
            <SlidersHorizontal className="h-4 w-4" />
          </div>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            className="w-36"
            aria-label="Filter by status"
          >
            <option value="All">All statuses</option>
            {TASK_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
          <Select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as PriorityFilter)}
            className="w-36"
            aria-label="Filter by priority"
          >
            <option value="All">All priorities</option>
            {TASK_PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </Select>
          <Button onClick={() => setModalOpen(true)}>
            <Plus className="h-4 w-4" />
            New Task
          </Button>
        </div>
      </div>

      {/* Result summary */}
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Showing <span className="font-semibold">{filtered.length}</span> of{' '}
        <span className="font-semibold">{tasks.length}</span> tasks
        {hasFilters && ' (filtered)'}
      </p>

      {/* Board */}
      {filtered.length === 0 ? (
        <div className="card-surface">
          <EmptyState
            icon={ListChecks}
            title="No tasks match your filters"
            description="Try adjusting your search or filters, or create a new task to get started."
            action={
              <Button onClick={() => setModalOpen(true)}>
                <Plus className="h-4 w-4" />
                New Task
              </Button>
            }
          />
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
            visibleColumns.length > 2 ? 'xl:grid-cols-4' : 'xl:grid-cols-2'
          }`}
        >
          {visibleColumns.map((status) => (
            <TaskColumn key={status} status={status} tasks={grouped[status]} />
          ))}
        </div>
      )}

      <TaskModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  )
}
