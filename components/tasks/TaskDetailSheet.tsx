'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Trash2, Calendar, FolderOpen, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { format } from 'date-fns'
import { updateTask, deleteTask } from '@/lib/queries/tasks'
import FileAttachments from './FileAttachments'
import type { TaskWithProject, Project, TaskFile } from '@/types/database'
import { cn } from '@/lib/utils'

interface TaskDetailSheetProps {
  task: TaskWithProject | null
  projects: Project[]
  open: boolean
  onClose: () => void
  onUpdate: (task: TaskWithProject) => void
  onDelete: (taskId: string) => void
}

export default function TaskDetailSheet({
  task,
  projects,
  open,
  onClose,
  onUpdate,
  onDelete,
}: TaskDetailSheetProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [projectId, setProjectId] = useState('')
  const [files, setFiles] = useState<TaskFile[]>([])
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (task) {
      setTitle(task.title)
      setDescription(task.description ?? '')
      setDueDate(task.due_date ?? '')
      setProjectId(task.project_id ?? '')
      setFiles(task.task_files ?? [])
    }
  }, [task])

  const handleSave = useCallback(async () => {
    if (!task || !title.trim()) return
    setSaving(true)
    try {
      const updated = await updateTask(task.id, {
        title: title.trim(),
        description: description.trim() || null,
        due_date: dueDate || null,
        project_id: projectId || null,
      })
      onUpdate({ ...task, ...updated, task_files: files })
      toast.success('Saved')
    } catch {
      toast.error('Failed to save')
    } finally {
      setSaving(false)
    }
  }, [task, title, description, dueDate, projectId, files, onUpdate])

  const handleDelete = useCallback(async () => {
    if (!task) return
    setDeleting(true)
    try {
      await deleteTask(task.id)
      onDelete(task.id)
      onClose()
      toast.success('Task deleted')
    } catch {
      toast.error('Failed to delete')
    } finally {
      setDeleting(false)
    }
  }, [task, onDelete, onClose])

  if (!task) return null

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent
        side="right"
        id="task-detail-sheet"
        className="w-full sm:max-w-md p-0 bg-white border-l border-black/5 overflow-y-auto"
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Task Details</SheetTitle>
        </SheetHeader>

        <div className="flex flex-col h-full">
          {/* Status bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-black/5">
            <select
              value={task.status}
              onChange={async (e) => {
                const status = e.target.value as TaskWithProject['status']
                try {
                  const updated = await updateTask(task.id, { status })
                  onUpdate({ ...task, ...updated, task_files: files })
                } catch {
                  toast.error('Failed to update status')
                }
              }}
              className="text-xs font-semibold uppercase tracking-wider rounded-full px-3 py-1 border-0 outline-none cursor-pointer"
              style={{
                backgroundColor: task.status === 'done' ? '#0071e318' : task.status === 'in_progress' ? '#f5a62318' : '#00000008',
                color: task.status === 'done' ? '#0071e3' : task.status === 'in_progress' ? '#b56b00' : '#666',
              }}
            >
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>

            <div className="flex items-center gap-2">
              {saving && <Loader2 className="w-4 h-4 animate-spin text-black/30" />}
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="p-2 rounded-lg hover:bg-red-50 text-black/30 hover:text-red-400 transition-colors"
              >
                {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Main form */}
          <div className="flex-1 px-6 py-6 space-y-6">
            {/* Title */}
            <div>
              <textarea
                id="task-title-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={handleSave}
                rows={2}
                placeholder="Task title"
                className="w-full text-xl font-bold text-black tracking-[-0.02em] leading-snug resize-none outline-none placeholder-black/20 bg-transparent"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-black/30 mb-2">
                Description
              </label>
              <textarea
                id="task-description-input"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={handleSave}
                rows={4}
                placeholder="Add a description…"
                className="w-full text-sm text-black/65 leading-relaxed resize-none outline-none placeholder-black/20 bg-transparent"
              />
            </div>

            {/* Due date */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-black/30 mb-2">
                <Calendar className="w-3.5 h-3.5" />
                Due date
              </label>
              <input
                id="task-due-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                onBlur={handleSave}
                className="text-sm text-black/70 outline-none bg-black/3 rounded-lg px-3 py-2 cursor-pointer"
              />
            </div>

            {/* Project */}
            {projects.length > 0 && (
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-black/30 mb-2">
                  <FolderOpen className="w-3.5 h-3.5" />
                  Project
                </label>
                <select
                  id="task-project-select"
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  onBlur={handleSave}
                  className="text-sm text-black/70 outline-none bg-black/3 rounded-lg px-3 py-2 cursor-pointer"
                >
                  <option value="">No project</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Created at */}
            <p className="text-xs text-black/25">
              Created {format(new Date(task.created_at), 'MMM d, yyyy')}
            </p>

            {/* Divider */}
            <div className="h-px bg-black/6" />

            {/* Files */}
            <FileAttachments
              taskId={task.id}
              files={files}
              onFilesChange={(newFiles) => {
                setFiles(newFiles)
                onUpdate({ ...task, task_files: newFiles })
              }}
            />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
