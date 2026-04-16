"use client"

import { useState } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  useDroppable,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { format, parseISO, isToday, isPast } from 'date-fns'
import { cn } from '@/lib/utils'
import type { TaskWithProject, TaskStatus } from '@/types/database'

export const KANBAN_COLUMNS: { id: TaskStatus; label: string; color: string; bg: string }[] = [
  { id: 'todo',        label: 'To Do',       color: '#888',    bg: 'bg-black/[0.03]' },
  { id: 'in_progress', label: 'In Progress', color: '#d97706', bg: 'bg-amber-50/60' },
  { id: 'done',        label: 'Done',        color: '#0071e3', bg: 'bg-blue-50/50' },
]

// ── Kanban card (draggable) ──────────────────────────────────────────────────
function KanbanCard({
  task,
  onSelect,
}: {
  task: TaskWithProject
  onSelect: (t: TaskWithProject) => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id })

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0 : 1,
        boxShadow: 'rgba(0,0,0,0.06) 0 1px 10px',
      }}
      {...attributes}
      {...listeners}
      onClick={() => onSelect(task)}
      className="bg-white rounded-xl p-3.5 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow duration-150 select-none"
    >
      <p
        className={cn(
          'text-sm font-medium leading-snug mb-2.5 line-clamp-2',
          task.status === 'done' ? 'text-black/35 line-through' : 'text-black/85'
        )}
      >
        {task.title}
      </p>
      {task.description && (
        <p className="text-xs text-black/35 mb-2.5 line-clamp-1">{task.description}</p>
      )}
      <div className="flex items-center gap-2 flex-wrap">
        {task.due_date && (
          <span
            className={cn(
              'text-[11px] flex items-center gap-1',
              isPast(parseISO(task.due_date)) && task.status !== 'done'
                ? 'text-red-400'
                : isToday(parseISO(task.due_date))
                ? 'text-[#0071e3]'
                : 'text-black/30'
            )}
          >
            {isToday(parseISO(task.due_date)) ? 'Today' : format(parseISO(task.due_date), 'MMM d')}
          </span>
        )}
        {task.task_files && task.task_files.length > 0 && (
          <span className="text-[11px] text-black/25 ml-auto">
            📎 {task.task_files.length}
          </span>
        )}
      </div>
    </div>
  )
}

// ── Kanban column (droppable) ────────────────────────────────────────────────
function KanbanColumn({
  col,
  tasks,
  onSelect,
  isOver,
}: {
  col: typeof KANBAN_COLUMNS[number]
  tasks: TaskWithProject[]
  onSelect: (t: TaskWithProject) => void
  isOver: boolean
}) {
  const { setNodeRef } = useDroppable({ id: col.id })

  return (
    <div className="flex flex-col min-w-0">
      <div className="flex items-center gap-2 mb-3 px-1">
        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: col.color }} />
        <span className="text-xs font-semibold text-black/50 uppercase tracking-wider">{col.label}</span>
        <span className="ml-auto text-xs text-black/25 font-mono">{tasks.length}</span>
      </div>

      <div
        ref={setNodeRef}
        className={cn(
          'flex-1 rounded-2xl p-3 space-y-2 min-h-[300px] transition-all duration-200',
          col.bg,
          isOver && 'ring-2 ring-[#0071e3]/30 bg-[#0071e3]/5'
        )}
      >
        <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <KanbanCard key={task.id} task={task} onSelect={onSelect} />
          ))}
        </SortableContext>

        {tasks.length === 0 && (
          <div
            className={cn(
              'flex items-center justify-center h-24 text-xs rounded-xl border-2 border-dashed transition-colors',
              isOver
                ? 'border-[#0071e3]/40 text-[#0071e3]/50'
                : 'border-black/8 text-black/20'
            )}
          >
            {isOver ? 'Release to drop' : 'Drop tasks here'}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Kanban Board Container ───────────────────────────────────────────────────
interface KanbanBoardProps {
  tasks: TaskWithProject[]
  onSelectTask: (task: TaskWithProject) => void
  onUpdateTaskStatus: (taskId: string, status: TaskStatus) => Promise<void>
}

export function KanbanBoard({ tasks, onSelectTask, onUpdateTaskStatus }: KanbanBoardProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [overColumnId, setOverColumnId] = useState<TaskStatus | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  )

  function handleDragStart({ active }: DragStartEvent) {
    setActiveId(active.id as string)
  }

  function handleDragOver({ active, over }: DragOverEvent) {
    if (!over) { setOverColumnId(null); return }
    const overId = over.id as string
    const asCol = KANBAN_COLUMNS.find((c) => c.id === overId)
    if (asCol) { setOverColumnId(asCol.id); return }
    const overTask = tasks.find((t) => t.id === overId)
    if (overTask) setOverColumnId(overTask.status)
  }

  async function handleDragEnd({ active, over }: DragEndEvent) {
    setActiveId(null)
    setOverColumnId(null)
    if (!over) return

    const taskId = active.id as string
    const task = tasks.find((t) => t.id === taskId)
    if (!task) return

    const overId = over.id as string
    let targetStatus: TaskStatus | null = null

    const asCol = KANBAN_COLUMNS.find((c) => c.id === overId)
    if (asCol) {
      targetStatus = asCol.id
    } else {
      const overTask = tasks.find((t) => t.id === overId)
      if (overTask) targetStatus = overTask.status
    }

    if (!targetStatus || task.status === targetStatus) return

    await onUpdateTaskStatus(taskId, targetStatus)
  }

  const activeTask = activeId ? tasks.find((t) => t.id === activeId) : null

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-3 gap-5">
        {KANBAN_COLUMNS.map((col) => (
          <KanbanColumn
            key={col.id}
            col={col}
            tasks={tasks.filter((t) => t.status === col.id)}
            onSelect={onSelectTask}
            isOver={overColumnId === col.id}
          />
        ))}
      </div>

      <DragOverlay
        dropAnimation={{
          duration: 200,
          easing: 'cubic-bezier(0.18,0.67,0.6,1.22)',
        }}
      >
        {activeTask && (
          <div className="bg-white rounded-xl p-3.5 shadow-2xl rotate-2 scale-105 opacity-95 border border-black/8">
            <p className="text-sm font-medium text-black/85">{activeTask.title}</p>
          </div>
        )}
      </DragOverlay>
    </DndContext>
  )
}
