import AddTaskForm from './components/AddTaskForm'
import Column from './components/Column'
import { useBoard } from './hooks/useBoard'
import type { Column as ColumnType } from './types'

const columns: ColumnType[] = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
]

function App() {
  const { tasks, addTask, deleteTask, updateTask } = useBoard()

  return (
    <div className="min-h-screen bg-slate-900">
      <header className="border-b border-slate-700 px-6 py-4">
        <h1 className="text-2xl font-bold text-white">TaskBoard</h1>
      </header>

      <AddTaskForm onAdd={addTask} />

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
    </div>
  )
}

export default App