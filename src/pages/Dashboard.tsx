import { Users, FolderKanban, AlertTriangle, CheckCircle2 } from 'lucide-react'
import { useData } from '../context/DataContext'
import { MetricCard } from '../components/dashboard/MetricCard'
import { ProductivityChart } from '../components/dashboard/ProductivityChart'
import { ProjectStatusChart } from '../components/dashboard/ProjectStatusChart'
import { ActivityStream } from '../components/dashboard/ActivityStream'
import { Card, CardHeader } from '../components/ui/Card'

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  )
}

export function Dashboard() {
  const { metrics, productivity, projectProgress, activities } = useData()

  return (
    <div className="space-y-6">
      {/* Metrics grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total Employees"
          value={metrics.totalEmployees}
          icon={Users}
          iconClass="bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400"
          trend={{ value: 4 }}
          hint="across 8 departments"
        />
        <MetricCard
          label="Active Projects"
          value={metrics.activeProjects}
          icon={FolderKanban}
          iconClass="bg-violet-50 text-violet-600 dark:bg-violet-950 dark:text-violet-400"
          trend={{ value: 8 }}
          hint="with open tasks"
        />
        <MetricCard
          label="Overdue Tasks"
          value={metrics.overdueTasks}
          icon={AlertTriangle}
          iconClass="bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400"
          trend={{ value: -12, positiveIsGood: false }}
          hint="need attention"
        />
        <MetricCard
          label="Completion Rate"
          value={`${metrics.completionRate}%`}
          icon={CheckCircle2}
          iconClass="bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400"
          trend={{ value: 6 }}
          hint={`${metrics.completedTasks} tasks done`}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader
            title="Productivity Trends"
            subtitle="Tasks completed vs. created over the last 6 months"
            action={
              <div className="flex items-center gap-3">
                <LegendDot color="#3563ff" label="Completed" />
                <LegendDot color="#10b981" label="Created" />
              </div>
            }
          />
          <ProductivityChart data={productivity} />
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader
            title="Project Completion"
            subtitle="Progress by active project"
          />
          <ProjectStatusChart data={projectProgress} />
        </Card>
      </div>

      {/* Activity stream */}
      <Card>
        <CardHeader
          title="Recent Activity"
          subtitle="System events and task updates"
        />
        <ActivityStream activities={activities.slice(0, 8)} />
      </Card>
    </div>
  )
}
