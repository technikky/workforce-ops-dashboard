import { useState } from 'react'
import { Moon, Sun, Monitor, Trash2, Database, Check } from 'lucide-react'
import { useTheme, type Theme } from '../context/ThemeContext'
import { useData } from '../context/DataContext'
import { Card, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { cn } from '../lib/format'

const THEME_OPTIONS: { value: Theme; label: string; icon: typeof Sun; preview: string }[] = [
  { value: 'light', label: 'Light', icon: Sun, preview: 'bg-white' },
  { value: 'dark', label: 'Dark', icon: Moon, preview: 'bg-slate-900' },
]

export function Settings() {
  const { theme, setTheme } = useTheme()
  const { resetData, tasks, employees } = useData()
  const [resetDone, setResetDone] = useState(false)

  const handleReset = () => {
    resetData()
    setResetDone(true)
    window.setTimeout(() => setResetDone(false), 2500)
  }

  return (
    <div className="max-w-3xl space-y-6">
      {/* Appearance */}
      <Card>
        <CardHeader
          title="Appearance"
          subtitle="Customize how the dashboard looks. Your choice is saved automatically."
        />
        <div className="p-5">
          <div className="grid grid-cols-2 gap-3 sm:max-w-sm">
            {THEME_OPTIONS.map(({ value, label, icon: Icon, preview }) => {
              const active = theme === value
              return (
                <button
                  key={value}
                  onClick={() => setTheme(value)}
                  className={cn(
                    'relative flex flex-col items-start gap-3 rounded-xl border-2 p-4 text-left transition-all focus-ring',
                    active
                      ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/40'
                      : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700',
                  )}
                  aria-pressed={active}
                >
                  <div
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-lg border',
                      preview,
                      value === 'light' ? 'border-slate-200' : 'border-slate-700',
                    )}
                  >
                    <Icon
                      className={cn(
                        'h-5 w-5',
                        value === 'light' ? 'text-amber-500' : 'text-brand-400',
                      )}
                    />
                  </div>
                  <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {label}
                  </span>
                  {active && (
                    <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </button>
              )
            })}
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
            <Monitor className="h-3.5 w-3.5" />
            Defaults to your system preference on first visit.
          </p>
        </div>
      </Card>

      {/* Data & persistence */}
      <Card>
        <CardHeader
          title="Data & Persistence"
          subtitle="This app stores all data in your browser's localStorage."
        />
        <div className="space-y-4 p-5">
          <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-800/50">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
              <Database className="h-5 w-5" />
            </div>
            <div className="flex-1 text-sm">
              <p className="font-medium text-slate-900 dark:text-slate-100">
                Local storage active
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tasks.length} tasks · {employees.length} employees persisted on this device
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-lg border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <div className="text-sm">
              <p className="font-medium text-slate-900 dark:text-slate-100">
                Reset to sample data
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Restore the original demo tasks and activity feed.
              </p>
            </div>
            <Button variant={resetDone ? 'secondary' : 'danger'} onClick={handleReset}>
              {resetDone ? (
                <>
                  <Check className="h-4 w-4" />
                  Data reset
                </>
              ) : (
                <>
                  <Trash2 className="h-4 w-4" />
                  Reset data
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      {/* About */}
      <Card>
        <CardHeader title="About" subtitle="Workforce Operations & Project Management" />
        <dl className="grid grid-cols-2 gap-y-3 p-5 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-slate-400 dark:text-slate-500">Version</dt>
            <dd className="font-medium text-slate-900 dark:text-slate-100">1.0.0</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400 dark:text-slate-500">Stack</dt>
            <dd className="font-medium text-slate-900 dark:text-slate-100">
              React + TS + Vite
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400 dark:text-slate-500">State</dt>
            <dd className="font-medium text-slate-900 dark:text-slate-100">Context API</dd>
          </div>
        </dl>
      </Card>
    </div>
  )
}
