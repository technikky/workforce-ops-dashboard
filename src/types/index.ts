// ---------------------------------------------------------------------------
// Domain types
// ---------------------------------------------------------------------------

export type Department =
  | 'Engineering'
  | 'Product'
  | 'Design'
  | 'Marketing'
  | 'Sales'
  | 'Operations'
  | 'Finance'
  | 'People'

export type EmployeeStatus = 'Active' | 'On Leave' | 'Remote'

export interface Employee {
  id: string
  name: string
  role: string
  department: Department
  email: string
  status: EmployeeStatus
  avatarColor: string
  initials: string
  location: string
}

export type TaskStatus = 'Backlog' | 'In Progress' | 'Review' | 'Done'
export type TaskPriority = 'High' | 'Medium' | 'Low'

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  assigneeId: string | null
  project: string
  dueDate: string // ISO date string
  createdAt: string // ISO datetime string
}

export type ActivityType = 'task' | 'employee' | 'project' | 'system'

export interface Activity {
  id: string
  type: ActivityType
  message: string
  actor: string
  timestamp: string // ISO datetime string
}

export interface ProductivityPoint {
  month: string
  completed: number
  created: number
}

export interface ProjectProgress {
  name: string
  progress: number // 0 - 100
}

// ---------------------------------------------------------------------------
// Shared constants (single source of truth for selectable values)
// ---------------------------------------------------------------------------

export const DEPARTMENTS: Department[] = [
  'Engineering',
  'Product',
  'Design',
  'Marketing',
  'Sales',
  'Operations',
  'Finance',
  'People',
]

export const TASK_STATUSES: TaskStatus[] = ['Backlog', 'In Progress', 'Review', 'Done']
export const TASK_PRIORITIES: TaskPriority[] = ['High', 'Medium', 'Low']
export const EMPLOYEE_STATUSES: EmployeeStatus[] = ['Active', 'On Leave', 'Remote']
