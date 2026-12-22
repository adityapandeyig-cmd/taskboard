import { useState, type FormEvent } from 'react'
import type { Status } from '../types'

interface AddTaskFormProps {
  onAdd: (title: string, status: Status) => void
}

function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [title, setTitle] = useState('')
  const [status, setStatus] = useState<Status>('todo')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd(trimmed, status)
    setTitle('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-wrap gap-3 border-b border-slate-700 px-6 py-4"
    >
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New task title..."
        className="min-w-0 flex-1 rounded-lg bg-slate-800 px-3 py-2 text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as Status)}
        className="rounded-lg bg-slate-800 px-3 py-2 text-white"
      >
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <button
        type="submit"
        className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-500"
      >
        Add task
      </button>
    </form>
  )
}

export default AddTaskForm
