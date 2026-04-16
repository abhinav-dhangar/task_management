'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format } from 'date-fns'
import { Loader2 } from 'lucide-react'
import { getTasks } from '@/lib/queries/tasks'
import { getProjects } from '@/lib/queries/projects'
import TaskCard from '@/components/tasks/TaskCard'
import TaskDetailSheet from '@/components/tasks/TaskDetailSheet'
import { CreateTaskDialog } from '@/components/tasks/CreateTaskDialog'
import type { Task, TaskWithProject, Project } from '@/types/database'

export default function DashboardPage() {
  const [tasks, setTasks] = useState<TaskWithProject[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [selectedTask, setSelectedTask] = useState<TaskWithProject | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const [t, p] = await Promise.all([getTasks(), getProjects()])
      setTasks(t)
      setProjects(p)
      setLoading(false)
    }
    load()
  }, [])

  const todayTasks = tasks.filter((t) => {
    const today = format(new Date(), 'yyyy-MM-dd')
    return t.due_date === today || (!t.due_date && t.status !== 'done')
  })
  const doneTasks = tasks.filter((t) => t.status === 'done')
  const pendingTasks = tasks.filter((t) => t.status !== 'done')
  const greeting = new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 17 ? 'Good afternoon' : 'Good evening'

  function handleCreated(newTask: Task) {
    setTasks((prev) => [{ ...newTask, projects: null, task_files: [] } as TaskWithProject, ...prev])
  }

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="px-8 pt-10 pb-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="text-xs text-black/30 uppercase tracking-widest mb-1">{format(new Date(), 'EEEE, MMMM d')}</p>
          <h1 className="text-3xl font-bold text-black tracking-[-0.04em] mb-6">{greeting} 👋</h1>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Total tasks', value: tasks.length },
              { label: 'Remaining', value: pendingTasks.length },
              { label: 'Completed', value: doneTasks.length },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl px-5 py-4" style={{ boxShadow: 'rgba(0,0,0,0.04) 0 2px 12px' }}>
                <p className="text-2xl font-bold text-black tracking-[-0.03em]">{stat.value}</p>
                <p className="text-xs text-black/35 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-black tracking-[-0.02em]">Today</h2>
            <CreateTaskDialog projects={projects} onCreated={handleCreated} />
          </div>
        </motion.div>
      </div>

      {/* Task list */}
      <div className="px-8 pb-10">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-6 h-6 animate-spin text-black/20" />
          </div>
        ) : todayTasks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-4xl mb-4">✓</p>
            <p className="text-black/50 font-medium">All clear for today.</p>
            <p className="text-black/30 text-sm mt-1">Add a task to get started.</p>
          </motion.div>
        ) : (
          <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: 'rgba(0,0,0,0.05) 0 2px 16px' }}>
            <AnimatePresence mode="popLayout">
              {todayTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onUpdate={(updated) => setTasks((prev) => prev.map((t) => t.id === updated.id ? updated : t))}
                  onSelect={setSelectedTask}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Detail sheet */}
      <TaskDetailSheet
        task={selectedTask}
        projects={projects}
        open={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        onUpdate={(updated) => {
          setTasks((prev) => prev.map((t) => t.id === updated.id ? updated : t))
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
