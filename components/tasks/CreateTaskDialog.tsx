'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Plus, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { createTask } from '@/lib/queries/tasks'
import type { Task, Project } from '@/types/database'
import { DateTimePicker } from '@/components/ui/date-time-picker'

interface CreateTaskDialogProps {
  projects: Project[]
  defaultStatus?: Task['status']
  defaultProjectId?: string
  onCreated: (task: Task) => void
}

export function CreateTaskDialog({
  projects,
  defaultStatus = 'todo',
  defaultProjectId,
  onCreated,
}: CreateTaskDialogProps) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [projectId, setProjectId] = useState(defaultProjectId ?? '')
  const [loading, setLoading] = useState(false)

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    setLoading(true)
    try {
      const task = await createTask({
        title: title.trim(),
        description: description.trim() || undefined,
        due_date: dueDate || undefined,
        project_id: projectId || undefined,
        status: defaultStatus,
      })
      onCreated(task)
      toast.success('Task created!')
      setTitle('')
      setDescription('')
      setDueDate('')
      setProjectId(defaultProjectId ?? '')
      setOpen(false)
    } catch {
      toast.error('Failed to create task')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <button
        id="create-task-btn"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 bg-[#0071e3] hover:bg-[#0077f0] text-white font-semibold px-5 py-2.5 rounded-full text-sm transition-all duration-200"
      >
        <Plus className="w-4 h-4" />
        New task
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg bg-white rounded-2xl p-0 gap-0 border-0 shadow-[rgba(0,0,0,0.15)_0_12px_60px] max-h-[90vh] overflow-y-auto">
          <DialogHeader className="px-6 pt-6 pb-0">
            <DialogTitle className="text-lg font-bold text-black tracking-[-0.02em]">
              New task
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleCreate} className="px-6 py-6 space-y-4">
            {/* Title */}
            <input
              id="new-task-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              required
              autoFocus
              className="w-full text-base font-medium text-black placeholder-black/25 outline-none bg-black/3 rounded-xl px-4 py-3"
            />

            {/* Description */}
            <textarea
              id="new-task-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add a description (optional)"
              rows={3}
              className="w-full text-sm text-black/65 placeholder-black/25 outline-none bg-black/3 rounded-xl px-4 py-3 resize-none"
            />

            {/* Date + project — stacked so calendar expands full width */}
            <div className="space-y-3">
              <DateTimePicker
                value={dueDate}
                onChange={setDueDate}
                placeholder="Due date & time"
              />
              {projects.length > 0 && (
                <select
                  id="new-task-project"
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  className="w-full text-sm text-black/60 outline-none bg-black/3 rounded-xl px-4 py-2.5 cursor-pointer"
                >
                  <option value="">No project</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex-1 py-2.5 rounded-full text-sm font-medium text-black/50 hover:text-black/70 bg-black/5 hover:bg-black/8 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                id="create-task-submit"
                disabled={loading || !title.trim()}
                className="flex-1 py-2.5 rounded-full text-sm font-semibold text-white bg-[#0071e3] hover:bg-[#0077f0] disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create task'}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
