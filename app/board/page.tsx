'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Loader2, FolderOpen, ArrowRight, Kanban, LayoutGrid } from 'lucide-react'
import { getProjects } from '@/lib/queries/projects'
import { getTasks } from '@/lib/queries/tasks'
import Link from 'next/link'
import type { Project, TaskWithProject } from '@/types/database'
import { format } from 'date-fns'

function ProjectBoardCard({ project, taskCount, doneCount }: {
  project: Project
  taskCount: number
  doneCount: number
}) {
  const pct = taskCount === 0 ? 0 : Math.round((doneCount / taskCount) * 100)
  const todo = taskCount - doneCount

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="group bg-white rounded-2xl overflow-hidden transition-shadow duration-200 hover:shadow-lg"
      style={{ boxShadow: 'rgba(0,0,0,0.06) 0 2px 16px' }}
    >
      {/* Color top bar */}
      <div className="h-1.5" style={{ backgroundColor: project.color }} />

      <div className="p-5">
        <div className="flex items-start gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${project.color}15` }}
          >
            <LayoutGrid className="w-5 h-5" style={{ color: project.color }} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-black tracking-[-0.02em] truncate">{project.name}</h3>
            <p className="text-xs text-black/30 mt-0.5">{taskCount} tasks · {pct}% done</p>
          </div>
        </div>

        {/* Mini column preview */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { label: 'To Do', count: todo - doneCount <= 0 ? todo : todo, color: '#888' },
            { label: 'In Progress', count: 0, color: '#d97706' },
            { label: 'Done', count: doneCount, color: project.color },
          ].map(({ label, count, color }) => (
            <div key={label} className="text-center py-2 rounded-xl bg-black/3">
              <p className="text-xs font-bold text-black/60">{count}</p>
              <p className="text-[10px] text-black/30 mt-0.5 truncate px-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Progress */}
        <div className="mb-4">
          <div className="h-1.5 bg-black/5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${pct}%`, backgroundColor: project.color }}
            />
          </div>
        </div>

        {/* Open board CTA */}
        <Link
          href={`/projects/${project.id}?view=board`}
          className="group/btn flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150"
          style={{ backgroundColor: `${project.color}12`, color: project.color }}
        >
          <span>Open Kanban board</span>
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </motion.div>
  )
}

export default function BoardPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [allTasks, setAllTasks] = useState<TaskWithProject[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const [p, t] = await Promise.all([getProjects(), getTasks()])
      setProjects(p)
      setAllTasks(t)
      setLoading(false)
    }
    load()
  }, [])

  function getStats(projectId: string) {
    const pts = allTasks.filter((t) => t.project_id === projectId)
    return {
      taskCount: pts.length,
      doneCount: pts.filter((t) => t.status === 'done').length,
    }
  }

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="px-8 pt-10 pb-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-xs text-black/30 uppercase tracking-widest mb-1">Workspace</p>
              <h1 className="text-3xl font-bold text-black tracking-[-0.04em]">Boards</h1>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-white border border-black/8 text-black/50 hover:text-black/80 hover:border-black/15 transition-all"
              style={{ boxShadow: 'rgba(0,0,0,0.04) 0 1px 8px' }}
            >
              <FolderOpen className="w-3.5 h-3.5" />
              Manage projects
            </Link>
          </div>
          <p className="text-sm text-black/40 max-w-lg">
            Each project has its own Kanban board. Open one below to drag tasks between columns.
          </p>
        </motion.div>
      </div>

      {/* Content */}
      <div className="px-8 pb-10">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-6 h-6 animate-spin text-black/20" />
          </div>
        ) : projects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-24"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#0071e3]/8 flex items-center justify-center mx-auto mb-5">
              <Kanban className="w-8 h-8 text-[#0071e3]" />
            </div>
            <h2 className="text-xl font-bold text-black/70 tracking-[-0.02em] mb-2">
              No projects yet
            </h2>
            <p className="text-black/35 text-sm max-w-xs mx-auto mb-6">
              Create a project first — each project gets its own Kanban board to organize tasks.
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 bg-[#0071e3] hover:bg-[#0077f0] text-white font-semibold px-6 py-3 rounded-full text-sm transition-all"
            >
              <FolderOpen className="w-4 h-4" />
              Create your first project
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {projects.map((project, i) => {
              const { taskCount, doneCount } = getStats(project.id)
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <ProjectBoardCard
                    project={project}
                    taskCount={taskCount}
                    doneCount={doneCount}
                  />
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
