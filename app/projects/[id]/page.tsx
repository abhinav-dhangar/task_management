'use client'

import { useState, useEffect, use } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Loader2, ArrowLeft, ListTodo, LayoutGrid,
  CheckCircle2, Circle, Clock, Trash2,
} from 'lucide-react'
import { toast } from 'sonner'
import Link from 'next/link'
import { format } from 'date-fns'
import { getProjects, deleteProject } from '@/lib/queries/projects'
import { getTasks, updateTask } from '@/lib/queries/tasks'
import TaskCard from '@/components/tasks/TaskCard'
import TaskDetailSheet from '@/components/tasks/TaskDetailSheet'
import { CreateTaskDialog } from '@/components/tasks/CreateTaskDialog'
import { KanbanBoard, KANBAN_COLUMNS } from '@/components/tasks/KanbanBoard'
import type { Task, TaskWithProject, Project, TaskStatus } from '@/types/database'
import { cn } from '@/lib/utils'
import { useRouter, useSearchParams } from 'next/navigation'

const STATUS_FILTERS = [
  { label: 'All', value: '' },
  { label: 'To Do', value: 'todo' },
  { label: 'In Progress', value: 'in_progress' },
  { label: 'Done', value: 'done' },
]

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const router = useRouter()
  const searchParams = useSearchParams()

  const [project, setProject] = useState<Project | null>(null)
  const [allProjects, setAllProjects] = useState<Project[]>([])
  const [tasks, setTasks] = useState<TaskWithProject[]>([])
  const [selectedTask, setSelectedTask] = useState<TaskWithProject | null>(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('')
  const [view, setView] = useState<'list' | 'board'>(
    searchParams.get('view') === 'board' ? 'board' : 'list'
  )

  useEffect(() => {
    async function load() {
      const [projects, allTasks] = await Promise.all([getProjects(), getTasks()])
      const found = projects.find((p) => p.id === id)
      if (!found) {
        toast.error('Project not found')
        router.push('/projects')
        return
      }
      setProject(found)
      setAllProjects(projects)
      setTasks(allTasks.filter((t) => t.project_id === id))
      setLoading(false)
    }
    load()
  }, [id, router])

  const filtered = filter ? tasks.filter((t) => t.status === filter) : tasks
  const done = tasks.filter((t) => t.status === 'done').length
  const pct = tasks.length === 0 ? 0 : Math.round((done / tasks.length) * 100)

  function handleCreated(newTask: Task) {
    setTasks((prev) => [
      { ...newTask, projects: project, task_files: [] } as TaskWithProject,
      ...prev,
    ])
  }

  async function handleDeleteProject() {
    if (!project) return
    if (!confirm(`Delete "${project.name}"? Tasks will remain but lose their project.`)) return
    try {
      await deleteProject(project.id)
      toast.success('Project deleted')
      router.push('/projects')
    } catch {
      toast.error('Failed to delete project')
    }
  }

  // ── Kanban specific handler ───────────────────────────────────────────────
  async function handleUpdateTaskStatus(taskId: string, targetStatus: TaskStatus) {
    const task = tasks.find((t) => t.id === taskId)
    if (!task) return

    const label = KANBAN_COLUMNS.find((c) => c.id === targetStatus)?.label ?? targetStatus

    // Optimistic update
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: targetStatus } : t))
    )

    try {
      await updateTask(taskId, { status: targetStatus })
      toast.success(`Moved to "${label}"`)
    } catch {
      toast.error('Failed to move task')
      // Revert optimistic update
      setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status: task.status } : t)))
    }
  }

  if (loading) {
    return (
      <div className="min-h-full flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-black/20" />
      </div>
    )
  }

  if (!project) return null

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="px-8 pt-8 pb-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          {/* Back */}
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs text-black/35 hover:text-black/60 mb-5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All projects
          </Link>

          {/* Title row */}
          <div className="flex items-start justify-between gap-4 mb-5">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${project.color}15` }}
              >
                <div className="w-5 h-5 rounded-full" style={{ backgroundColor: project.color }} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-black tracking-[-0.04em]">
                  {project.name}
                </h1>
                <p className="text-xs text-black/30 mt-0.5">
                  Created {format(new Date(project.created_at), 'MMMM d, yyyy')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDeleteProject}
                className="p-2 rounded-lg hover:bg-red-50 text-black/25 hover:text-red-400 transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <CreateTaskDialog
                projects={allProjects}
                defaultProjectId={project.id}
                onCreated={handleCreated}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-5">
            {[
              { icon: Clock,         label: 'Total',     value: tasks.length,                                    color: 'text-black/60' },
              { icon: Circle,        label: 'Remaining', value: tasks.filter((t) => t.status !== 'done').length, color: 'text-black/60' },
              { icon: CheckCircle2,  label: 'Done',      value: done,                                            color: 'text-[#0071e3]' },
            ].map(({ icon: Icon, label, value, color }) => (
              <div
                key={label}
                className="bg-white rounded-2xl px-5 py-4"
                style={{ boxShadow: 'rgba(0,0,0,0.04) 0 2px 12px' }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Icon className={cn('w-3.5 h-3.5', color)} />
                  <p className="text-xs text-black/35">{label}</p>
                </div>
                <p className="text-2xl font-bold text-black tracking-[-0.03em]">{value}</p>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div
            className="bg-white rounded-2xl px-5 py-4 mb-5"
            style={{ boxShadow: 'rgba(0,0,0,0.04) 0 2px 12px' }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-black/35">Project completion</span>
              <span className="text-sm font-bold" style={{ color: project.color }}>
                {pct}%
              </span>
            </div>
            <div className="h-2 bg-black/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                className="h-full rounded-full"
                style={{ backgroundColor: project.color }}
              />
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between gap-3">
            {/* Status filter (hidden in board view — filter by column instead) */}
            {view === 'list' && (
              <div className="flex gap-1 bg-black/4 p-1 rounded-full">
                {STATUS_FILTERS.map(({ label, value }) => (
                  <button
                    key={value}
                    onClick={() => setFilter(value)}
                    className={cn(
                      'px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200',
                      filter === value
                        ? 'bg-white text-black shadow-sm'
                        : 'text-black/40 hover:text-black/70'
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
            {view === 'board' && (
              <p className="text-xs text-black/30 italic">Drag cards between columns to change status</p>
            )}

            {/* View toggle */}
            <div className="flex gap-1 bg-black/4 p-1 rounded-full ml-auto">
              <button
                onClick={() => setView('list')}
                className={cn(
                  'p-2 rounded-full transition-all',
                  view === 'list'
                    ? 'bg-white shadow-sm text-black'
                    : 'text-black/30 hover:text-black/60'
                )}
              >
                <ListTodo className="w-4 h-4" />
              </button>
              <button
                onClick={() => setView('board')}
                className={cn(
                  'p-2 rounded-full transition-all',
                  view === 'board'
                    ? 'bg-white shadow-sm text-black'
                    : 'text-black/30 hover:text-black/60'
                )}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Content ── */}
      <div className="px-8 pb-10">
        {view === 'list' ? (
          /* LIST VIEW */
          filtered.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
              <div className="text-4xl mb-4">✅</div>
              <p className="text-black/50 font-medium">
                {filter ? 'No tasks with this status.' : 'No tasks yet.'}
              </p>
              {!filter && (
                <p className="text-black/30 text-sm mt-1">
                  Add a task using the button above.
                </p>
              )}
            </motion.div>
          ) : (
            <div
              className="bg-white rounded-2xl overflow-hidden"
              style={{ boxShadow: 'rgba(0,0,0,0.05) 0 2px 16px' }}
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onUpdate={(updated) =>
                      setTasks((prev) =>
                        prev.map((t) => (t.id === updated.id ? updated : t))
                      )
                    }
                    onSelect={setSelectedTask}
                  />
                ))}
              </AnimatePresence>
            </div>
          )
        ) : (
          /* ── BOARD VIEW (full DnD) ── */
          tasks.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
              <div className="text-4xl mb-4">📋</div>
              <p className="text-black/50 font-medium">No tasks yet.</p>
              <p className="text-black/30 text-sm mt-1">Create a task to populate the board.</p>
            </motion.div>
          ) : (
            <KanbanBoard
              tasks={tasks}
              onSelectTask={setSelectedTask}
              onUpdateTaskStatus={handleUpdateTaskStatus}
            />
          )
        )}
      </div>

      <TaskDetailSheet
        task={selectedTask}
        projects={allProjects}
        open={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        onUpdate={(updated) => {
          setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
          setSelectedTask(updated)
        }}
        onDelete={(taskId) => {
          setTasks((prev) => prev.filter((t) => t.id !== taskId))
          setSelectedTask(null)
        }}
      />
    </div>
  )
}
