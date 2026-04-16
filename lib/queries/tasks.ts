import { createClient } from '@/lib/supabase/client'
import type { Task, TaskWithProject } from '@/types/database'

export async function getTasks(filters?: { status?: string; project_id?: string }): Promise<TaskWithProject[]> {
  const supabase = createClient()
  let query = supabase
    .from('tasks')
    .select('*, projects(*), task_files(*)')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })

  if (filters?.status) query = query.eq('status', filters.status)
  if (filters?.project_id) query = query.eq('project_id', filters.project_id)

  const { data, error } = await query
  if (error) throw error
  return (data ?? []) as TaskWithProject[]
}

export async function getTask(id: string): Promise<TaskWithProject | null> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('tasks')
    .select('*, projects(*), task_files(*)')
    .eq('id', id)
    .single()
  if (error) return null
  return data as TaskWithProject
}

export async function createTask(task: {
  title: string
  description?: string
  project_id?: string
  due_date?: string
  status?: Task['status']
}): Promise<Task> {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { data, error } = await supabase
    .from('tasks')
    .insert({ ...task, user_id: user.id })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateTask(id: string, updates: Partial<Task>): Promise<Task> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('tasks')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteTask(id: string): Promise<void> {
  const supabase = createClient()
  const { error } = await supabase.from('tasks').delete().eq('id', id)
  if (error) throw error
}

export async function getTasksByDueDate(year: number, month: number): Promise<TaskWithProject[]> {
  const supabase = createClient()
  const startDate = new Date(year, month, 1).toISOString().split('T')[0]
  const endDate = new Date(year, month + 1, 0).toISOString().split('T')[0]

  const { data, error } = await supabase
    .from('tasks')
    .select('*, projects(*), task_files(*)')
    .gte('due_date', startDate)
    .lte('due_date', endDate)
    .order('due_date', { ascending: true })

  if (error) throw error
  return (data ?? []) as TaskWithProject[]
}
