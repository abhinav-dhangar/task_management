import { createClient } from '@/lib/supabase/client'
import type { TaskFile } from '@/types/database'

export async function uploadTaskFile(taskId: string, file: File): Promise<TaskFile> {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const ext = file.name.split('.').pop()
  const path = `${user.id}/${taskId}/${Date.now()}.${ext}`

  const { error: uploadError } = await supabase.storage
    .from('task-files')
    .upload(path, file)

  if (uploadError) throw uploadError

  const { data: { publicUrl } } = supabase.storage
    .from('task-files')
    .getPublicUrl(path)

  const { data, error } = await supabase
    .from('task_files')
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .insert({
      task_id: taskId,
      user_id: user.id,
      file_name: file.name,
      file_url: publicUrl,
      file_size: file.size,
      mime_type: file.type,
    } as any)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteTaskFile(fileId: string, fileUrl: string): Promise<void> {
  const supabase = createClient()
  // Extract path from URL
  const url = new URL(fileUrl)
  const path = url.pathname.split('/task-files/')[1]
  if (path) {
    await supabase.storage.from('task-files').remove([path])
  }
  const { error } = await supabase.from('task_files').delete().eq('id', fileId)
  if (error) throw error
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function isImageFile(mimeType: string | null): boolean {
  return !!mimeType?.startsWith('image/')
}
