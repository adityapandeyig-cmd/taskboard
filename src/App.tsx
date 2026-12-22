import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import AddTaskForm from './components/AddTaskForm'
import Column from './components/Column'
import { useBoard } from './hooks/useBoard'
import type { Column as ColumnType, Status } from './types'

const columns: ColumnType[] = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
]

function App() {
  const { tasks, addTask, deleteTask, updateTask, moveTask } = useBoard()

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over) return
    moveTask(String(active.id), over.id as Status)
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <header className="border-b border-slate-700 px-6 py-4">
        <h1 className="text-2xl font-bold text-white">TaskBoard</h1>
      </header>

      <AddTaskForm onAdd={addTask} />

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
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
    </div>
  )
}

export default App