import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { Task } from '../types'

interface TaskCardProps {
  task: Task
  onDelete: (id: string) => void
  onEdit: (id: string, title: string) => void
}

function TaskCard({ task, onDelete, onEdit }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, disabled: isEditing })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  function save() {
    const trimmed = draft.trim()
    if (trimmed) {
      onEdit(task.id, trimmed)
    } else {
      setDraft(task.title)
    }
    setIsEditing(false)
  }

  function cancel() {
    setDraft(task.title)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div className="rounded-lg bg-slate-700 p-3">
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') save()
            if (e.key === 'Escape') cancel()
          }}
          className="w-full rounded bg-slate-800 px-2 py-1 text-sm text-white outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <div className="mt-2 flex gap-3 text-xs">
          <button onClick={save} className="text-green-400 hover:text-green-300">
            Save
          </button>
          <button onClick={cancel} className="text-slate-300 hover:text-white">
            Cancel
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`flex cursor-grab items-start justify-between gap-2 rounded-lg bg-slate-700 p-3 text-sm text-white shadow ${
        isDragging ? 'relative z-50 cursor-grabbing opacity-80 shadow-xl' : ''
      }`}
    >
      <span className="break-words">{task.title}</span>
      <div className="flex shrink-0 gap-3 text-xs">
        <button
          onClick={() => setIsEditing(true)}
          className="text-slate-300 hover:text-white"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="text-red-400 hover:text-red-300"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default TaskCard