import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import {
  seedActivities,
  seedEmployees,
  seedProductivity,
  seedProjectProgress,
  seedTasks,
} from '../data/mockData'
import type {
  Activity,
  Employee,
  ProductivityPoint,
  ProjectProgress,
  Task,
} from '../types'

// Input accepted when creating a task (server-assigned fields omitted).
export type NewTaskInput = Omit<Task, 'id' | 'createdAt'>

interface DataContextValue {
  // Collections
  employees: Employee[]
  tasks: Task[]
  activities: Activity[]
  productivity: ProductivityPoint[]
  projectProgress: ProjectProgress[]

  // Derived metrics
  metrics: {
    totalEmployees: number
    activeProjects: number
    overdueTasks: number
    completedTasks: number
    inProgressTasks: number
    completionRate: number
  }

  // Lookups
  getEmployee: (id: string | null) => Employee | undefined

  // Task actions
  addTask: (input: NewTaskInput) => Task
  updateTask: (id: string, patch: Partial<Task>) => void
  deleteTask: (id: string) => void
  moveTask: (id: string, status: Task['status']) => void

  // Maintenance
  resetData: () => void
}

const DataContext = createContext<DataContextValue | undefined>(undefined)

function isOverdue(task: Task, now: Date): boolean {
  if (task.status === 'Done') return false
  return new Date(task.dueDate).getTime() < now.getTime()
}

function uid(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [employees] = useLocalStorage<Employee[]>('wf.employees', seedEmployees)
  const [tasks, setTasks] = useLocalStorage<Task[]>('wf.tasks', seedTasks)
  const [activities, setActivities] = useLocalStorage<Activity[]>(
    'wf.activities',
    seedActivities,
  )
  const [productivity] = useLocalStorage<ProductivityPoint[]>(
    'wf.productivity',
    seedProductivity,
  )
  const [projectProgress] = useLocalStorage<ProjectProgress[]>(
    'wf.projectProgress',
    seedProjectProgress,
  )

  const employeeById = useMemo(() => {
    const map = new Map<string, Employee>()
    employees.forEach((e) => map.set(e.id, e))
    return map
  }, [employees])

  const getEmployee = useCallback(
    (id: string | null) => (id ? employeeById.get(id) : undefined),
    [employeeById],
  )

  const pushActivity = useCallback(
    (activity: Omit<Activity, 'id' | 'timestamp'>) => {
      setActivities((prev) =>
        [
          {
            ...activity,
            id: uid('a'),
            timestamp: new Date().toISOString(),
          },
          ...prev,
        ].slice(0, 40),
      )
    },
    [setActivities],
  )

  const addTask = useCallback(
    (input: NewTaskInput): Task => {
      const task: Task = {
        ...input,
        id: uid('t'),
        createdAt: new Date().toISOString(),
      }
      setTasks((prev) => [task, ...prev])
      pushActivity({
        type: 'task',
        message: `created "${task.title}"`,
        actor: getEmployee(task.assigneeId)?.name ?? 'Admin',
      })
      return task
    },
    [setTasks, pushActivity, getEmployee],
  )

  const updateTask = useCallback(
    (id: string, patch: Partial<Task>) => {
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)))
    },
    [setTasks],
  )

  const deleteTask = useCallback(
    (id: string) => {
      setTasks((prev) => {
        const removed = prev.find((t) => t.id === id)
        if (removed) {
          pushActivity({
            type: 'task',
            message: `deleted "${removed.title}"`,
            actor: 'Admin',
          })
        }
        return prev.filter((t) => t.id !== id)
      })
    },
    [setTasks, pushActivity],
  )

  const moveTask = useCallback(
    (id: string, status: Task['status']) => {
      setTasks((prev) =>
        prev.map((t) => {
          if (t.id !== id || t.status === status) return t
          pushActivity({
            type: 'task',
            message:
              status === 'Done'
                ? `completed "${t.title}"`
                : `moved "${t.title}" to ${status}`,
            actor: getEmployee(t.assigneeId)?.name ?? 'Admin',
          })
          return { ...t, status }
        }),
      )
    },
    [setTasks, pushActivity, getEmployee],
  )

  const resetData = useCallback(() => {
    setTasks(seedTasks)
    setActivities(seedActivities)
  }, [setTasks, setActivities])

  const metrics = useMemo(() => {
    const now = new Date()
    const completedTasks = tasks.filter((t) => t.status === 'Done').length
    const inProgressTasks = tasks.filter((t) => t.status === 'In Progress').length
    const overdueTasks = tasks.filter((t) => isOverdue(t, now)).length
    const activeProjects = new Set(
      tasks.filter((t) => t.status !== 'Done').map((t) => t.project),
    ).size
    const completionRate = tasks.length
      ? Math.round((completedTasks / tasks.length) * 100)
      : 0

    return {
      totalEmployees: employees.length,
      activeProjects,
      overdueTasks,
      completedTasks,
      inProgressTasks,
      completionRate,
    }
  }, [tasks, employees])

  const value: DataContextValue = {
    employees,
    tasks,
    activities,
    productivity,
    projectProgress,
    metrics,
    getEmployee,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    resetData,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useData(): DataContextValue {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within a DataProvider')
  return ctx
}
