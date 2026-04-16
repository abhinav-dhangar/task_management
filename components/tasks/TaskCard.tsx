'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Calendar, Paperclip, ChevronRight } from 'lucide-react'
import { format, isToday, isPast, parseISO } from 'date-fns'
import { toast } from 'sonner'
import { updateTask } from '@/lib/queries/tasks'
import type { TaskWithProject } from '@/types/database'
import { cn } from '@/lib/utils'

interface TaskCardProps {
  task: TaskWithProject
  onUpdate: (task: TaskWithProject) => void
  onSelect: (task: TaskWithProject) => void
}

export default function TaskCard({ task, onUpdate, onSelect }: TaskCardProps) {
  const [completing, setCompleting] = useState(false)

  const isDone = task.status === 'done'
  const isOverdue = task.due_date && !isDone && isPast(parseISO(task.due_date)) && !isToday(parseISO(task.due_date))

  const handleToggle = useCallback(async (e: React.MouseEvent) => {
    e.stopPropagation()
    setCompleting(true)
    try {
      const newStatus = isDone ? 'todo' : 'done'
      const updated = await updateTask(task.id, { status: newStatus })
      onUpdate({ ...task, ...updated })
      if (!isDone) toast.success('Task completed! ✓')
    } catch {
      toast.error('Failed to update task')
    } finally {
      setCompleting(false)
    }
  }, [isDone, task, onUpdate])

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      onClick={() => onSelect(task)}
      className={cn(
        'group flex items-start gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-150',
        'hover:bg-black/[0.03]',
        isDone && 'opacity-50'
      )}
    >
      {/* Checkbox */}
      <button
        id={`task-check-${task.id}`}
        onClick={handleToggle}
        disabled={completing}
        className={cn(
          'mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200',
          isDone
            ? 'bg-[#0071e3] border-[#0071e3]'
            : 'border-black/20 hover:border-[#0071e3]'
        )}
      >
        <AnimatePresence>
          {isDone && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="check-animate"
            >
              <Check className="w-3 h-3 text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start gap-2">
          <p className={cn(
            'text-sm font-medium text-black/85 leading-snug flex-1 line-clamp-1',
            isDone && 'line-through text-black/30'
          )}>
            {task.title}
          </p>
          <ChevronRight className="w-4 h-4 text-black/15 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5" />
        </div>

        {/* Description preview */}
        {task.description && (
          <p className="text-xs text-black/40 mt-0.5 line-clamp-1">{task.description}</p>
        )}

        {/* Meta row */}
        <div className="flex items-center gap-3 mt-1.5 flex-wrap">
          {/* Project chip */}
          {task.projects && (
            <span
              className="inline-flex items-center text-xs px-2 py-0.5 rounded-full font-medium"
              style={{
                backgroundColor: `${task.projects.color}18`,
                color: task.projects.color,
              }}
            >
              {task.projects.name}
            </span>
          )}

          {/* Due date */}
          {task.due_date && (
            <span className={cn(
              'inline-flex items-center gap-1 text-xs',
              isOverdue ? 'text-red-400 font-medium' : isToday(parseISO(task.due_date)) ? 'text-[#0071e3]' : 'text-black/35'
            )}>
              <Calendar className="w-3 h-3" />
              {isToday(parseISO(task.due_date)) ? 'Today' : format(parseISO(task.due_date), 'MMM d')}
            </span>
          )}

          {/* File count */}
          {task.task_files && task.task_files.length > 0 && (
            <span className="inline-flex items-center gap-1 text-xs text-black/30">
              <Paperclip className="w-3 h-3" />
              {task.task_files.length}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}
