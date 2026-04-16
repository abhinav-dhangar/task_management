'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Loader2, FolderOpen, MoreHorizontal, Trash2, CheckCircle2, Circle, Clock, X } from 'lucide-react'
import { toast } from 'sonner'
import { getProjects, createProject, deleteProject, updateProject } from '@/lib/queries/projects'
import { getTasks } from '@/lib/queries/tasks'
import type { Project, TaskWithProject } from '@/types/database'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'

const PROJECT_COLORS = [
  '#0071e3', '#7c3aed', '#dc2626', '#d97706',
  '#16a34a', '#0891b2', '#db2777', '#64748b',
]

function ProjectCard({ project, taskCount, doneCount, onDelete }: {
  project: Project
  taskCount: number
  doneCount: number
  onDelete: (id: string) => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const pct = taskCount === 0 ? 0 : Math.round((doneCount / taskCount) * 100)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group relative bg-white rounded-2xl overflow-hidden hover:shadow-md transition-all duration-200"
      style={{ boxShadow: 'rgba(0,0,0,0.05) 0 2px 16px' }}
    >
      {/* Color accent top bar */}
      <div className="h-1.5 w-full" style={{ backgroundColor: project.color }} />

      <div className="p-5">
        {/* Header row */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${project.color}15` }}
            >
              <FolderOpen className="w-4.5 h-4.5" style={{ color: project.color, width: 18, height: 18 }} />
            </div>
            <div>
              <h3 className="font-semibold text-black tracking-[-0.02em] text-sm leading-tight line-clamp-1">
                {project.name}
              </h3>
              <p className="text-xs text-black/35 mt-0.5">
                {format(new Date(project.created_at), 'MMM d, yyyy')}
              </p>
            </div>
          </div>

          {/* Menu */}
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-black/5 transition-all"
            >
              <MoreHorizontal className="w-4 h-4 text-black/40" />
            </button>
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -4 }}
                  className="absolute right-0 top-8 bg-white rounded-xl border border-black/8 shadow-lg py-1 z-10"
                  style={{ minWidth: 140 }}
                >
                  <button
                    onClick={() => { setMenuOpen(false); onDelete(project.id) }}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete project
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 mb-4 text-xs text-black/40">
          <span className="flex items-center gap-1">
            <Circle className="w-3 h-3" /> {taskCount} tasks
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-[#0071e3]" /> {doneCount} done
          </span>
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-black/30">Progress</span>
            <span className="text-xs font-semibold" style={{ color: project.color }}>{pct}%</span>
          </div>
          <div className="h-1.5 bg-black/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
              className="h-full rounded-full"
              style={{ backgroundColor: project.color }}
            />
          </div>
        </div>

        {/* Open button */}
        <Link
          href={`/projects/${project.id}`}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium transition-all duration-150"
          style={{ backgroundColor: `${project.color}10`, color: project.color }}
        >
          Open project
        </Link>
      </div>
    </motion.div>
  )
}

function CreateProjectModal({ onCreated, onClose }: { onCreated: (p: Project) => void; onClose: () => void }) {
  const [name, setName] = useState('')
  const [color, setColor] = useState(PROJECT_COLORS[0])
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    setLoading(true)
    try {
      const project = await createProject(name.trim(), color)
      onCreated(project)
      toast.success('Project created!')
      onClose()
    } catch {
      toast.error('Failed to create project')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center px-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 8 }}
        className="bg-white rounded-2xl p-6 w-full max-w-sm"
        style={{ boxShadow: 'rgba(0,0,0,0.2) 0 20px 60px' }}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-black tracking-[-0.02em]">New project</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-black/5 text-black/30">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Project name"
            className="w-full text-sm text-black/80 placeholder-black/25 outline-none bg-black/3 rounded-xl px-4 py-3"
          />

          <div>
            <p className="text-xs text-black/40 mb-2">Color</p>
            <div className="flex items-center gap-2 flex-wrap">
              {PROJECT_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={cn(
                    'w-7 h-7 rounded-full transition-all duration-150',
                    color === c ? 'ring-2 ring-offset-2 ring-black/30 scale-110' : 'hover:scale-105'
                  )}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-full text-sm text-black/40 hover:text-black/60 bg-black/4 hover:bg-black/6 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !name.trim()}
              className="flex-1 py-2.5 rounded-full text-sm font-semibold text-white bg-[#0071e3] hover:bg-[#0077f0] disabled:opacity-40 transition-all flex items-center justify-center"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [allTasks, setAllTasks] = useState<TaskWithProject[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)

  useEffect(() => {
    async function load() {
      const [p, t] = await Promise.all([getProjects(), getTasks()])
      setProjects(p)
      setAllTasks(t)
      setLoading(false)
    }
    load()
  }, [])

  function getProjectStats(projectId: string) {
    const projectTasks = allTasks.filter((t) => t.project_id === projectId)
    const done = projectTasks.filter((t) => t.status === 'done').length
    return { taskCount: projectTasks.length, doneCount: done }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this project? Tasks will remain but lose their project.')) return
    try {
      await deleteProject(id)
      setProjects((prev) => prev.filter((p) => p.id !== id))
      toast.success('Project deleted')
    } catch {
      toast.error('Failed to delete project')
    }
  }

  // Overall stats
  const totalTasks = allTasks.length
  const doneTasks = allTasks.filter((t) => t.status === 'done').length
  const unassigned = allTasks.filter((t) => !t.project_id).length

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="px-8 pt-10 pb-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs text-black/30 uppercase tracking-widest mb-1">Workspace</p>
              <h1 className="text-3xl font-bold text-black tracking-[-0.04em]">Projects</h1>
            </div>
            <button
              id="create-project-btn"
              onClick={() => setShowCreate(true)}
              className="inline-flex items-center gap-2 bg-[#0071e3] hover:bg-[#0077f0] text-white font-semibold px-5 py-2.5 rounded-full text-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              New project
            </button>
          </div>

          {/* Workspace stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Projects', value: projects.length, icon: FolderOpen },
              { label: 'Total tasks', value: totalTasks, icon: Clock },
              { label: 'Completed', value: doneTasks, icon: CheckCircle2 },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="bg-white rounded-2xl px-5 py-4" style={{ boxShadow: 'rgba(0,0,0,0.04) 0 2px 12px' }}>
                <p className="text-2xl font-bold text-black tracking-[-0.03em]">{value}</p>
                <p className="text-xs text-black/35 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Project cards */}
      <div className="px-8 pb-10">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-6 h-6 animate-spin text-black/20" />
          </div>
        ) : projects.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <div className="text-5xl mb-4">📁</div>
            <p className="text-black/50 font-medium">No projects yet.</p>
            <p className="text-black/30 text-sm mt-1">Create your first project to start organizing tasks.</p>
            <button
              onClick={() => setShowCreate(true)}
              className="mt-6 inline-flex items-center gap-2 bg-[#0071e3] text-white font-semibold px-6 py-3 rounded-full text-sm hover:bg-[#0077f0] transition-all"
            >
              <Plus className="w-4 h-4" />
              Create a project
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {projects.map((project) => {
                const stats = getProjectStats(project.id)
                return (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    taskCount={stats.taskCount}
                    doneCount={stats.doneCount}
                    onDelete={handleDelete}
                  />
                )
              })}
            </AnimatePresence>

            {/* Unassigned tasks card */}
            {unassigned > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl overflow-hidden border-2 border-dashed border-black/8"
              >
                <div className="h-1.5 w-full bg-black/8" />
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-black/5 flex items-center justify-center">
                      <FolderOpen className="w-4.5 h-4.5 text-black/30" style={{ width: 18, height: 18 }} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-black/50 text-sm">Unassigned tasks</h3>
                      <p className="text-xs text-black/25 mt-0.5">{unassigned} tasks without a project</p>
                    </div>
                  </div>
                  <Link
                    href="/tasks"
                    className="flex items-center justify-center w-full py-2.5 rounded-xl text-sm font-medium text-black/40 bg-black/4 hover:bg-black/6 transition-all"
                  >
                    View all tasks
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>

      {/* Create project modal */}
      <AnimatePresence>
        {showCreate && (
          <CreateProjectModal
            onCreated={(p) => setProjects((prev) => [...prev, p])}
            onClose={() => setShowCreate(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
