'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, parseISO, isSameDay, addMonths, subMonths } from 'date-fns'
import { ChevronLeft, ChevronRight, Loader2, X } from 'lucide-react'
import { getTasks } from '@/lib/queries/tasks'
import { getProjects } from '@/lib/queries/projects'
import TaskDetailSheet from '@/components/tasks/TaskDetailSheet'
import { CreateTaskDialog } from '@/components/tasks/CreateTaskDialog'
import type { Task, TaskWithProject, Project } from '@/types/database'
import { cn } from '@/lib/utils'

export default function CalendarPage() {
  const [tasks, setTasks] = useState<TaskWithProject[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDay, setSelectedDay] = useState<Date | null>(null)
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

  const days = useMemo(() => {
    const start = startOfMonth(currentMonth)
    const end = endOfMonth(currentMonth)
    return eachDayOfInterval({ start, end })
  }, [currentMonth])

  // Pad days to fill 7-column grid
  const startPadding = days[0].getDay() // 0=Sun
  const paddedDays = [
    ...Array(startPadding).fill(null),
    ...days,
  ]

  function getTasksForDay(date: Date): TaskWithProject[] {
    return tasks.filter((t) => t.due_date && isSameDay(parseISO(t.due_date), date))
  }

  const selectedDayTasks = selectedDay ? getTasksForDay(selectedDay) : []

  function handleCreated(newTask: Task) {
    setTasks((prev) => [{ ...newTask, projects: null, task_files: [] } as TaskWithProject, ...prev])
  }

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="px-8 pt-10 pb-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs text-black/30 uppercase tracking-widest mb-1">Planning</p>
              <h1 className="text-3xl font-bold text-black tracking-[-0.04em]">Calendar</h1>
            </div>
            <CreateTaskDialog projects={projects} onCreated={handleCreated} />
          </div>

          {/* Month nav */}
          <div className="flex items-center gap-4">
            <button
              id="prev-month"
              onClick={() => setCurrentMonth((m) => subMonths(m, 1))}
              className="w-8 h-8 rounded-full bg-black/5 hover:bg-black/8 flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-black/60" />
            </button>
            <h2 className="text-lg font-semibold text-black tracking-[-0.02em] min-w-40 text-center">
              {format(currentMonth, 'MMMM yyyy')}
            </h2>
            <button
              id="next-month"
              onClick={() => setCurrentMonth((m) => addMonths(m, 1))}
              className="w-8 h-8 rounded-full bg-black/5 hover:bg-black/8 flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-black/60" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Calendar grid */}
      <div className="px-8 pb-10">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-6 h-6 animate-spin text-black/20" />
          </div>
        ) : (
          <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: 'rgba(0,0,0,0.05) 0 2px 16px' }}>
            {/* Day headers */}
            <div className="grid grid-cols-7 border-b border-black/5">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div key={d} className="py-3 text-center text-xs font-semibold text-black/30 uppercase tracking-wider">
                  {d}
                </div>
              ))}
            </div>

            {/* Day cells */}
            <div className="grid grid-cols-7">
              {paddedDays.map((day, i) => {
                if (!day) return <div key={`pad-${i}`} className="h-24 border-b border-r border-black/4" />
                const dayTasks = getTasksForDay(day)
                const isSelected = selectedDay && isSameDay(day, selectedDay)
                const todayDay = isToday(day)
                return (
                  <div
                    key={day.toISOString()}
                    id={`cal-day-${format(day, 'yyyy-MM-dd')}`}
                    onClick={() => setSelectedDay(isSelected ? null : day)}
                    className={cn(
                      'h-24 p-2 border-b border-r border-black/4 cursor-pointer transition-colors duration-150',
                      !isSameMonth(day, currentMonth) && 'opacity-30',
                      isSelected ? 'bg-[#0071e3]/5' : 'hover:bg-black/2'
                    )}
                  >
                    <div className={cn(
                      'w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium mb-1',
                      todayDay ? 'bg-[#0071e3] text-white' : 'text-black/70'
                    )}>
                      {format(day, 'd')}
                    </div>
                    <div className="space-y-0.5">
                      {dayTasks.slice(0, 3).map((t) => (
                        <div
                          key={t.id}
                          className={cn(
                            'text-xs rounded px-1.5 py-0.5 line-clamp-1',
                            t.status === 'done' ? 'text-black/25 line-through' : 'text-black/60',
                            'bg-[#0071e3]/8'
                          )}
                        >
                          {t.title}
                        </div>
                      ))}
                      {dayTasks.length > 3 && (
                        <div className="text-xs text-black/30 px-1.5">+{dayTasks.length - 3} more</div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Selected day tasks */}
        <AnimatePresence>
          {selectedDay && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="mt-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-black text-base tracking-[-0.02em]">
                  {format(selectedDay, 'EEEE, MMMM d')}
                  <span className="ml-2 text-sm text-black/30 font-normal">
                    {selectedDayTasks.length} task{selectedDayTasks.length !== 1 ? 's' : ''}
                  </span>
                </h3>
                <button onClick={() => setSelectedDay(null)} className="text-black/30 hover:text-black/60 p-1.5 rounded-lg hover:bg-black/4">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {selectedDayTasks.length === 0 ? (
                <div className="text-center py-8 text-black/30 text-sm">
                  No tasks due this day.
                </div>
              ) : (
                <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: 'rgba(0,0,0,0.05) 0 2px 16px' }}>
                  {selectedDayTasks.map((task) => (
                    <div
                      key={task.id}
                      onClick={() => setSelectedTask(task)}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-black/2 cursor-pointer transition-colors"
                    >
                      <div className={cn(
                        'w-4 h-4 rounded-full border-2 flex-shrink-0',
                        task.status === 'done' ? 'bg-[#0071e3] border-[#0071e3]' : 'border-black/20'
                      )} />
                      <span className={cn(
                        'text-sm text-black/80',
                        task.status === 'done' && 'line-through text-black/30'
                      )}>
                        {task.title}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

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
