import {
  DndContext,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import AddTaskForm from './AddTaskForm'
import Column from './Column'
import { useBoard } from '../hooks/useBoard'
import type { Column as ColumnType } from '../types'

const columns: ColumnType[] = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
]

interface BoardProps {
  userId: string
  email: string
  onSignOut: () => void
}

function Board({ userId, email, onSignOut }: BoardProps) {
  const {
    tasks,
    loading,
    error,
    clearError,
    addTask,
    deleteTask,
    updateTask,
    moveTask,
  } = useBoard(userId)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over) return
    moveTask(String(active.id), String(over.id))
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <header className="flex items-center justify-between border-b border-slate-700 px-6 py-4">
        <h1 className="text-2xl font-bold text-white">TaskBoard</h1>
        <div className="flex items-center gap-4 text-sm">
          <span className="hidden text-slate-400 sm:inline">{email}</span>
          <button
            onClick={onSignOut}
            className="rounded-lg bg-slate-800 px-3 py-1.5 text-white hover:bg-slate-700"
          >
            Sign out
          </button>
        </div>
      </header>

      {error && (
        <div className="mx-6 mt-4 flex items-center justify-between rounded-lg bg-red-900/60 px-4 py-3 text-sm text-red-100">
          <span>Something went wrong: {error}</span>
          <button onClick={clearError} className="ml-4 underline">
            Dismiss
          </button>
        </div>
      )}

      <AddTaskForm onAdd={addTask} />

      {loading ? (
        <p className="p-6 text-slate-400">Loading your tasks...</p>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragEnd={handleDragEnd}
        >
          <main className="flex gap-6 overflow-x-auto p-6">
            {columns.map((column) => (
              <Column
                key={column.id}
                column={column}
                tasks={tasks.filter((task) => task.status === column.id)}
                onDeleteTask={deleteTask}
                onEditTask={updateTask}
              />
            ))}
          </main>
        </DndContext>
      )}
    </div>
  )
}

export default Board