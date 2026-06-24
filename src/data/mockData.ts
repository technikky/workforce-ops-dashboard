import type {
  Activity,
  Employee,
  ProductivityPoint,
  ProjectProgress,
  Task,
} from '../types'

// ---------------------------------------------------------------------------
// Seed data. This stands in for a backend / API. The DataContext loads this
// the first time the app runs, then persists all mutations to localStorage.
// ---------------------------------------------------------------------------

const AVATAR_COLORS = [
  '#3563ff',
  '#0ea5e9',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
  '#ec4899',
  '#14b8a6',
]

function initials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

const rawEmployees: Omit<Employee, 'avatarColor' | 'initials'>[] = [
  { id: 'e1', name: 'Amara Okafor', role: 'VP of Engineering', department: 'Engineering', email: 'amara.okafor@acme.io', status: 'Active', location: 'London, UK' },
  { id: 'e2', name: 'Daniel Reyes', role: 'Senior Backend Engineer', department: 'Engineering', email: 'daniel.reyes@acme.io', status: 'Remote', location: 'Madrid, ES' },
  { id: 'e3', name: 'Priya Nair', role: 'Staff Frontend Engineer', department: 'Engineering', email: 'priya.nair@acme.io', status: 'Active', location: 'Bangalore, IN' },
  { id: 'e4', name: 'Liam Chen', role: 'Product Manager', department: 'Product', email: 'liam.chen@acme.io', status: 'Active', location: 'San Francisco, US' },
  { id: 'e5', name: 'Sofia Rossi', role: 'Group Product Manager', department: 'Product', email: 'sofia.rossi@acme.io', status: 'On Leave', location: 'Milan, IT' },
  { id: 'e6', name: 'Noah Williams', role: 'Lead Product Designer', department: 'Design', email: 'noah.williams@acme.io', status: 'Active', location: 'Berlin, DE' },
  { id: 'e7', name: 'Yuki Tanaka', role: 'UX Researcher', department: 'Design', email: 'yuki.tanaka@acme.io', status: 'Remote', location: 'Tokyo, JP' },
  { id: 'e8', name: 'Maya Johnson', role: 'Growth Marketing Lead', department: 'Marketing', email: 'maya.johnson@acme.io', status: 'Active', location: 'New York, US' },
  { id: 'e9', name: 'Oliver Smith', role: 'Content Strategist', department: 'Marketing', email: 'oliver.smith@acme.io', status: 'Active', location: 'Manchester, UK' },
  { id: 'e10', name: 'Isabella Costa', role: 'Enterprise Account Executive', department: 'Sales', email: 'isabella.costa@acme.io', status: 'Active', location: 'Lisbon, PT' },
  { id: 'e11', name: 'Ethan Brown', role: 'Sales Development Rep', department: 'Sales', email: 'ethan.brown@acme.io', status: 'Remote', location: 'Austin, US' },
  { id: 'e12', name: 'Hannah Kim', role: 'Operations Manager', department: 'Operations', email: 'hannah.kim@acme.io', status: 'Active', location: 'Seoul, KR' },
  { id: 'e13', name: 'Lucas Müller', role: 'Data Analyst', department: 'Operations', email: 'lucas.muller@acme.io', status: 'Active', location: 'Munich, DE' },
  { id: 'e14', name: 'Grace Adebayo', role: 'Financial Controller', department: 'Finance', email: 'grace.adebayo@acme.io', status: 'On Leave', location: 'Lagos, NG' },
  { id: 'e15', name: 'Ryan O\'Connor', role: 'FP&A Analyst', department: 'Finance', email: 'ryan.oconnor@acme.io', status: 'Active', location: 'Dublin, IE' },
  { id: 'e16', name: 'Aisha Rahman', role: 'People Operations Lead', department: 'People', email: 'aisha.rahman@acme.io', status: 'Active', location: 'Dubai, AE' },
  { id: 'e17', name: 'Marco Bianchi', role: 'DevOps Engineer', department: 'Engineering', email: 'marco.bianchi@acme.io', status: 'Remote', location: 'Rome, IT' },
  { id: 'e18', name: 'Chloe Dubois', role: 'Brand Designer', department: 'Design', email: 'chloe.dubois@acme.io', status: 'Active', location: 'Paris, FR' },
]

export const seedEmployees: Employee[] = rawEmployees.map((e, i) => ({
  ...e,
  avatarColor: AVATAR_COLORS[i % AVATAR_COLORS.length],
  initials: initials(e.name),
}))

export const seedTasks: Task[] = [
  { id: 't1', title: 'Implement SSO with SAML provider', description: 'Add enterprise single sign-on for the admin portal using the corporate IdP.', status: 'In Progress', priority: 'High', assigneeId: 'e2', project: 'Platform Security', dueDate: '2026-06-28', createdAt: '2026-06-12T09:24:00Z' },
  { id: 't2', title: 'Redesign onboarding flow', description: 'Reduce time-to-value with a streamlined three-step onboarding wizard.', status: 'Review', priority: 'High', assigneeId: 'e6', project: 'Growth', dueDate: '2026-06-25', createdAt: '2026-06-10T14:00:00Z' },
  { id: 't3', title: 'Q3 capacity planning report', description: 'Compile headcount projections and tooling spend for the next quarter.', status: 'Backlog', priority: 'Medium', assigneeId: 'e13', project: 'Operations', dueDate: '2026-07-05', createdAt: '2026-06-15T11:30:00Z' },
  { id: 't4', title: 'Migrate billing to usage-based model', description: 'Rework metering and invoicing to support metered, usage-based plans.', status: 'In Progress', priority: 'High', assigneeId: 'e15', project: 'Billing', dueDate: '2026-06-20', createdAt: '2026-06-05T08:15:00Z' },
  { id: 't5', title: 'Accessibility audit (WCAG 2.2 AA)', description: 'Audit the dashboard for color contrast, focus order, and keyboard nav.', status: 'Backlog', priority: 'Medium', assigneeId: 'e3', project: 'Platform Quality', dueDate: '2026-07-10', createdAt: '2026-06-16T16:45:00Z' },
  { id: 't6', title: 'Launch summer campaign creatives', description: 'Ship the asset pack and landing pages for the summer growth campaign.', status: 'Done', priority: 'Medium', assigneeId: 'e8', project: 'Growth', dueDate: '2026-06-14', createdAt: '2026-06-01T10:00:00Z' },
  { id: 't7', title: 'Set up incident on-call rotation', description: 'Configure PagerDuty schedules and escalation policies for the SRE team.', status: 'Done', priority: 'High', assigneeId: 'e17', project: 'Platform Security', dueDate: '2026-06-13', createdAt: '2026-05-29T13:20:00Z' },
  { id: 't8', title: 'Customer health scoring v2', description: 'Improve churn prediction with product-usage and support-ticket signals.', status: 'In Progress', priority: 'Medium', assigneeId: 'e13', project: 'Customer Success', dueDate: '2026-06-30', createdAt: '2026-06-11T09:00:00Z' },
  { id: 't9', title: 'Refactor task board state layer', description: 'Move ad-hoc state into a centralized store and add optimistic updates.', status: 'Backlog', priority: 'Low', assigneeId: 'e3', project: 'Platform Quality', dueDate: '2026-07-15', createdAt: '2026-06-17T12:10:00Z' },
  { id: 't10', title: 'Enterprise pricing one-pager', description: 'Draft a one-page pricing and packaging overview for outbound sales.', status: 'Review', priority: 'Low', assigneeId: 'e10', project: 'Sales Enablement', dueDate: '2026-06-22', createdAt: '2026-06-13T15:30:00Z' },
  { id: 't11', title: 'Localize app to French & German', description: 'Externalize strings and add fr-FR and de-DE locale bundles.', status: 'Backlog', priority: 'Low', assigneeId: 'e18', project: 'Internationalization', dueDate: '2026-07-20', createdAt: '2026-06-18T08:40:00Z' },
  { id: 't12', title: 'Optimize dashboard cold-start', description: 'Reduce first contentful paint by code-splitting heavy chart bundles.', status: 'In Progress', priority: 'Medium', assigneeId: 'e2', project: 'Platform Quality', dueDate: '2026-06-19', createdAt: '2026-06-09T17:05:00Z' },
  { id: 't13', title: 'Renew SOC 2 Type II evidence', description: 'Collect quarterly control evidence ahead of the audit window.', status: 'Backlog', priority: 'High', assigneeId: 'e12', project: 'Compliance', dueDate: '2026-06-21', createdAt: '2026-06-14T10:50:00Z' },
  { id: 't14', title: 'Sales pipeline dashboard', description: 'Build a live pipeline view with stage conversion and forecast.', status: 'Done', priority: 'Medium', assigneeId: 'e11', project: 'Sales Enablement', dueDate: '2026-06-12', createdAt: '2026-05-30T11:15:00Z' },
]

export const seedActivities: Activity[] = [
  { id: 'a1', type: 'task', message: 'moved "Redesign onboarding flow" to Review', actor: 'Noah Williams', timestamp: '2026-06-24T08:42:00Z' },
  { id: 'a2', type: 'employee', message: 'joined the Engineering department', actor: 'Marco Bianchi', timestamp: '2026-06-24T07:15:00Z' },
  { id: 'a3', type: 'project', message: 'Platform Security reached 72% completion', actor: 'System', timestamp: '2026-06-23T18:30:00Z' },
  { id: 'a4', type: 'task', message: 'completed "Sales pipeline dashboard"', actor: 'Ethan Brown', timestamp: '2026-06-23T16:05:00Z' },
  { id: 'a5', type: 'system', message: 'Weekly productivity report generated', actor: 'System', timestamp: '2026-06-23T09:00:00Z' },
  { id: 'a6', type: 'task', message: 'flagged "Migrate billing to usage-based model" as overdue', actor: 'System', timestamp: '2026-06-22T22:10:00Z' },
  { id: 'a7', type: 'employee', message: 'set status to On Leave', actor: 'Grace Adebayo', timestamp: '2026-06-22T14:20:00Z' },
  { id: 'a8', type: 'task', message: 'created "Localize app to French & German"', actor: 'Chloe Dubois', timestamp: '2026-06-22T10:35:00Z' },
]

export const seedProductivity: ProductivityPoint[] = [
  { month: 'Jan', completed: 28, created: 34 },
  { month: 'Feb', completed: 35, created: 31 },
  { month: 'Mar', completed: 41, created: 45 },
  { month: 'Apr', completed: 38, created: 40 },
  { month: 'May', completed: 52, created: 48 },
  { month: 'Jun', completed: 47, created: 53 },
]

export const seedProjectProgress: ProjectProgress[] = [
  { name: 'Platform Security', progress: 72 },
  { name: 'Growth', progress: 88 },
  { name: 'Billing', progress: 54 },
  { name: 'Platform Quality', progress: 41 },
  { name: 'Compliance', progress: 33 },
]
