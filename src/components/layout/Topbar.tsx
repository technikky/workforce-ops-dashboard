import { Menu, Moon, Sun, Bell } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { Avatar } from '../ui/Avatar'

interface TopbarProps {
  title: string
  subtitle?: string
  onMenuClick: () => void
}

export function Topbar({ title, subtitle, onMenuClick }: TopbarProps) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md sm:px-6 dark:border-slate-800 dark:bg-slate-900/80">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-lg font-semibold text-slate-900 dark:text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="hidden truncate text-xs text-slate-500 sm:block dark:text-slate-400">
            {subtitle}
          </p>
        )}
      </div>

      <div className="flex items-center gap-1.5">
        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 focus-ring dark:text-slate-400 dark:hover:bg-slate-800"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        <button
          className="relative rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 focus-ring dark:text-slate-400 dark:hover:bg-slate-800"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900" />
        </button>

        <div className="ml-1 flex items-center gap-2.5 rounded-lg py-1 pl-1 pr-2">
          <Avatar initials="AD" color="#1f40f5" size="sm" />
          <div className="hidden leading-tight sm:block">
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
              Admin
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              admin@acme.io
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
