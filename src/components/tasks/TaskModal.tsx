import { useEffect, useState } from 'react'
import { useData, type NewTaskInput } from '../../context/DataContext'
import {
  TASK_PRIORITIES,
  TASK_STATUSES,
  type TaskPriority,
  type TaskStatus,
} from '../../types'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { Field, Input, Textarea } from '../ui/Input'
import { Select } from '../ui/Select'

interface TaskModalProps {
  open: boolean
  onClose: () => void
}

interface FormState {
  title: string
  description: string
  project: string
  priority: TaskPriority
  status: TaskStatus
  assigneeId: string
  dueDate: string
}

const EMPTY_FORM: FormState = {
  title: '',
  description: '',
  project: '',
  priority: 'Medium',
  status: 'Backlog',
  assigneeId: '',
  dueDate: '',
}

type Errors = Partial<Record<keyof FormState, string>>

function validate(form: FormState): Errors {
  const errors: Errors = {}
  if (!form.title.trim()) {
    errors.title = 'Title is required'
  } else if (form.title.trim().length < 4) {
    errors.title = 'Title must be at least 4 characters'
  }
  if (!form.project.trim()) errors.project = 'Project is required'
  if (!form.dueDate) {
    errors.dueDate = 'Due date is required'
  }
  return errors
}

export function TaskModal({ open, onClose }: TaskModalProps) {
  const { addTask, employees } = useData()
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)

  // Reset the form whenever the modal opens.
  useEffect(() => {
    if (open) {
      setForm(EMPTY_FORM)
      setErrors({})
      setSubmitted(false)
    }
  }, [open])

  // Re-validate live once the user has tried to submit.
  useEffect(() => {
    if (submitted) setErrors(validate(form))
  }, [form, submitted])

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const validationErrors = validate(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    const payload: NewTaskInput = {
      title: form.title.trim(),
      description: form.description.trim(),
      project: form.project.trim(),
      priority: form.priority,
      status: form.status,
      assigneeId: form.assigneeId || null,
      dueDate: form.dueDate,
    }
    addTask(payload)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Create new task"
      description="Add a task to the workspace board."
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="task-form">
            Create task
          </Button>
        </>
      }
    >
      <form id="task-form" onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Field label="Task title" required error={errors.title} htmlFor="task-title">
          <Input
            id="task-title"
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            placeholder="e.g. Implement audit logging"
            invalid={!!errors.title}
            autoFocus
          />
        </Field>

        <Field label="Description" htmlFor="task-desc">
          <Textarea
            id="task-desc"
            value={form.description}
            onChange={(e) => update('description', e.target.value)}
            placeholder="Add more detail about the work to be done…"
            rows={3}
          />
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Project" required error={errors.project} htmlFor="task-project">
            <Input
              id="task-project"
              value={form.project}
              onChange={(e) => update('project', e.target.value)}
              placeholder="e.g. Platform Quality"
              invalid={!!errors.project}
            />
          </Field>

          <Field label="Due date" required error={errors.dueDate} htmlFor="task-due">
            <Input
              id="task-due"
              type="date"
              value={form.dueDate}
              onChange={(e) => update('dueDate', e.target.value)}
              invalid={!!errors.dueDate}
            />
          </Field>

          <Field label="Priority" htmlFor="task-priority">
            <Select
              id="task-priority"
              value={form.priority}
              onChange={(e) => update('priority', e.target.value as TaskPriority)}
            >
              {TASK_PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Status" htmlFor="task-status">
            <Select
              id="task-status"
              value={form.status}
              onChange={(e) => update('status', e.target.value as TaskStatus)}
            >
              {TASK_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <Field label="Assignee" htmlFor="task-assignee">
          <Select
            id="task-assignee"
            value={form.assigneeId}
            onChange={(e) => update('assigneeId', e.target.value)}
          >
            <option value="">Unassigned</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.name} · {emp.department}
              </option>
            ))}
          </Select>
        </Field>
      </form>
    </Modal>
  )
}
