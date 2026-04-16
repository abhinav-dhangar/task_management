'use client'

import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Upload, X, FileText, Image, Loader2, Paperclip } from 'lucide-react'
import { toast } from 'sonner'
import { uploadTaskFile, deleteTaskFile, formatFileSize, isImageFile } from '@/lib/queries/files'
import type { TaskFile } from '@/types/database'

interface FileAttachmentsProps {
  taskId: string
  files: TaskFile[]
  onFilesChange: (files: TaskFile[]) => void
}

export default function FileAttachments({ taskId, files, onFilesChange }: FileAttachmentsProps) {
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleUpload = useCallback(async (fileList: FileList) => {
    const filesToUpload = Array.from(fileList)
    if (filesToUpload.length === 0) return

    setUploading(true)
    try {
      const uploadedFiles = await Promise.all(
        filesToUpload.map((f) => uploadTaskFile(taskId, f))
      )
      onFilesChange([...files, ...uploadedFiles])
      toast.success(`${uploadedFiles.length} file${uploadedFiles.length > 1 ? 's' : ''} attached`)
    } catch {
      toast.error('Failed to upload file')
    } finally {
      setUploading(false)
    }
  }, [taskId, files, onFilesChange])

  const handleDelete = useCallback(async (file: TaskFile) => {
    try {
      await deleteTaskFile(file.id, file.file_url)
      onFilesChange(files.filter((f) => f.id !== file.id))
      toast.success('File removed')
    } catch {
      toast.error('Failed to remove file')
    }
  }, [files, onFilesChange])

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Paperclip className="w-4 h-4 text-black/40" />
        <span className="text-xs font-semibold uppercase tracking-wider text-black/40">
          Attachments {files.length > 0 && `(${files.length})`}
        </span>
      </div>

      {/* Existing files */}
      {files.length > 0 && (
        <div className="space-y-2 mb-3">
          {files.map((file) => (
            <motion.div
              key={file.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-2.5 rounded-lg bg-black/3 group"
            >
              {/* Icon */}
              <div className="w-8 h-8 rounded-lg bg-black/6 flex items-center justify-center flex-shrink-0">
                {isImageFile(file.mime_type) ? (
                  <Image className="w-4 h-4 text-black/40" />
                ) : (
                  <FileText className="w-4 h-4 text-black/40" />
                )}
              </div>

              {/* Name + size */}
              <div className="flex-1 min-w-0">
                <a
                  href={file.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-black/70 hover:text-[#0071e3] transition-colors line-clamp-1"
                >
                  {file.file_name}
                </a>
                {file.file_size && (
                  <p className="text-xs text-black/30 mt-0.5">{formatFileSize(file.file_size)}</p>
                )}
              </div>

              {/* Delete */}
              <button
                onClick={() => handleDelete(file)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-black/5 rounded-md"
              >
                <X className="w-3.5 h-3.5 text-black/40 hover:text-black/70" />
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          if (e.dataTransfer.files.length) handleUpload(e.dataTransfer.files)
        }}
        onClick={() => inputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all duration-200 ${
          dragging
            ? 'border-[#0071e3]/60 bg-[#0071e3]/5'
            : 'border-black/10 hover:border-black/20 hover:bg-black/2'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => e.target.files && handleUpload(e.target.files)}
        />
        {uploading ? (
          <div className="flex items-center justify-center gap-2 text-xs text-black/40">
            <Loader2 className="w-4 h-4 animate-spin" />
            Uploading…
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 text-xs text-black/35">
            <Upload className="w-3.5 h-3.5" />
            Drop files here or click to attach
          </div>
        )}
      </div>
    </div>
  )
}
