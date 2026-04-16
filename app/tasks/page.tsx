'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Loader2, FolderOpen, ChevronDown, X, Inbox } from 'lucide-react'
import { getTasks } from '@/lib/queries/tasks'
import { getProjects } from '@/lib/queries/projects'
import TaskCard from '@/components/tasks/TaskCard'
import TaskDetailSheet from '@/components/tasks/TaskDetailSheet'
import { CreateTaskDialog } from '@/components/tasks/CreateTaskDialog'
import type { Task, TaskWithProject, Project } from '@/types/database'
import { cn } from '@/lib/utils'

const STATUS_FILTERS = [
  { label: 'All', value: '' },
  { label: 'To Do', value: 'todo' },
  { label: 'In Progress', value: 'in_progress' },
  { label: 'Done', value: 'done' },
]

export default function TasksPage() {
  const [tasks, setTasks] = useState<TaskWithProject[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [statusFilter, setStatusFilter] = useState('')
  const [projectFilter, setProjectFilter] = useState('')
  const [selectedTask, setSelectedTask] = useState<TaskWithProject | null>(null)
  const [loading, setLoading] = useState(true)
  const [projectMenuOpen, setProjectMenuOpen] = useState(false)

  useEffect(() => {
    async function load() {
      const [t, p] = await Promise.all([getTasks(), getProjects()])
      setTasks(t)
      setProjects(p)
      setLoading(false)
    }
    load()
  }, [])

  // Apply both filters
  const filtered = tasks.filter((t) => {
    const statusMatch = !statusFilter || t.status === statusFilter
    const projectMatch = !projectFilter
      ? true
      : projectFilter === '__none__'
      ? !t.project_id
      : t.project_id === projectFilter
    return statusMatch && projectMatch
  })

  const activeProject = projects.find((p) => p.id === projectFilter)

  function handleCreated(newTask: Task) {
    setTasks((prev) => [{ ...newTask, projects: null, task_files: [] } as TaskWithProject, ...prev])
  }

  // Group tasks by project when no project filter
  const grouped = !projectFilter && !statusFilter
    ? (() => {
        const byProject: Record<string, { project: Project | null; tasks: TaskWithProject[] }> = {}
        tasks.forEach((task) => {
          const key = task.project_id ?? '__none__'
          if (!byProject[key]) {
            byProject[key] = {
              project: task.projects ?? null,
              tasks: [],
            }
          }
          byProject[key].tasks.push(task)
        })
        return Object.entries(byProject).sort(([a], [b]) =>
          a === '__none__' ? 1 : b === '__none__' ? -1 : 0
        )
      })()
    : null

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="px-8 pt-10 pb-0">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-xs text-black/30 uppercase tracking-widest mb-1">Workspace</p>
              <h1 className="text-3xl font-bold text-black tracking-[-0.04em]">My Tasks</h1>
            </div>
            <CreateTaskDialog
              projects={projects}
              defaultProjectId={projectFilter !== '__none__' ? projectFilter : undefined}
              onCreated={handleCreated}
            />
          </div>

          {/* Filter row */}
          <div className="flex items-center gap-2 flex-wrap mb-1">
            {/* Status filter */}
            <div className="flex gap-1 bg-black/4 p-1 rounded-full">
              {STATUS_FILTERS.map(({ label, value }) => (
                <button
                  key={value}
                  id={`filter-${value || 'all'}`}
                  onClick={() => setStatusFilter(value)}
                  className={cn(
                    'px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200',
                    statusFilter === value
                      ? 'bg-white text-black shadow-sm'
                      : 'text-black/40 hover:text-black/70'
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Project filter pill */}
            <div className="relative">
              <button
                onClick={() => setProjectMenuOpen(!projectMenuOpen)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border',
                  projectFilter
                    ? 'bg-[#0071e3]/10 border-[#0071e3]/30 text-[#0071e3]'
                    : 'bg-black/4 border-transparent text-black/40 hover:text-black/70'
                )}
              >
                <FolderOpen className="w-3.5 h-3.5" />
                {!projectFilter && 'All projects'}
                {projectFilter === '__none__' && 'No project'}
                {activeProject && (
                  <span className="flex items-center gap-1.5">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: activeProject.color }}
                    />
                    {activeProject.name}
                  </span>
                )}
                <ChevronDown className="w-3 h-3" />
              </button>

              {/* Clear project filter */}
              {projectFilter && (
                <button
                  onClick={() => setProjectFilter('')}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-black/20 rounded-full flex items-center justify-center hover:bg-black/40 transition-colors"
                >
                  <X className="w-2.5 h-2.5 text-white" />
                </button>
              )}

              <AnimatePresence>
                {projectMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -4 }}
                    className="absolute left-0 top-10 bg-white rounded-xl border border-black/8 shadow-lg py-1 z-20"
                    style={{ minWidth: 200 }}
                  >
                    {[
                      { id: '', name: 'All projects', color: '' },
                      ...projects.map((p) => ({ id: p.id, name: p.name, color: p.color })),
                      { id: '__none__', name: 'No project', color: '' },
                    ].map((p) => (
                      <button
                        key={p.id}
                        onClick={() => { setProjectFilter(p.id); setProjectMenuOpen(false) }}
                        className={cn(
                          'flex items-center gap-2.5 w-full px-4 py-2.5 text-sm transition-colors text-left',
                          projectFilter === p.id ? 'bg-[#0071e3]/8 text-[#0071e3]' : 'text-black/70 hover:bg-black/4'
                        )}
                      >
                        {p.color ? (
                          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                        ) : (
                          <Inbox className="w-3 h-3 text-black/25 flex-shrink-0" />
                        )}
                        {p.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Active filter summary */}
            {(statusFilter || projectFilter) && (
              <span className="text-xs text-black/30 ml-1">
                {filtered.length} task{filtered.length !== 1 ? 's' : ''}
              </span>
            )}
          </div>
        </motion.div>
      </div>

      {/* Tasks */}
      <div className="px-8 py-6">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-6 h-6 animate-spin text-black/20" />
          </div>
        ) : tasks.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <p className="text-4xl mb-4">📝</p>
            <p className="text-black/50 font-medium">No tasks yet.</p>
            <p className="text-black/30 text-sm mt-1">Create your first task using the button above.</p>
          </motion.div>
        ) : grouped ? (
          /* GROUPED BY PROJECT (default view — no filters active) */
          <div className="space-y-6">
            {grouped.map(([key, { project, tasks: groupTasks }]) => (
              <motion.div key={key} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                {/* Group header */}
                <div className="flex items-center gap-2 mb-2 px-1">
                  {project ? (
                    <>
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: project.color }}
                      />
                      <span className="text-xs font-semibold text-black/50 tracking-wide">{project.name}</span>
                    </>
                  ) : (
                    <>
                      <Inbox className="w-3.5 h-3.5 text-black/25" />
                      <span className="text-xs font-semibold text-black/30 tracking-wide">No project</span>
                    </>
                  )}
                  <span className="text-xs text-black/20 font-mono ml-1">{groupTasks.length}</span>
                </div>

                {/* Tasks in group */}
                <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: 'rgba(0,0,0,0.05) 0 2px 16px' }}>
                  <AnimatePresence mode="popLayout">
                    {groupTasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onUpdate={(updated) =>
                          setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
                        }
                        onSelect={setSelectedTask}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <p className="text-4xl mb-4">🔍</p>
            <p className="text-black/50 font-medium">No tasks match these filters.</p>
            <button
              onClick={() => { setStatusFilter(''); setProjectFilter('') }}
              className="mt-3 text-sm text-[#0071e3] hover:underline"
            >
              Clear filters
            </button>
          </motion.div>
        ) : (
          /* FILTERED VIEW */
          <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: 'rgba(0,0,0,0.05) 0 2px 16px' }}>
            <AnimatePresence mode="popLayout">
              {filtered.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onUpdate={(updated) =>
                    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
                  }
                  onSelect={setSelectedTask}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <TaskDetailSheet
        task={selectedTask}
        projects={projects}
        open={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        onUpdate={(updated) => {
          setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
          setSelectedTask(updated)
        }}
        onDelete={(id) => {
          setTasks((prev) => prev.filter((t) => t.id !== id))
          setSelectedTask(null)
        }}
      />
    </div>
  )
}
