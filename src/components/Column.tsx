import type { Column as ColumnType, Task } from '../types'
import TaskCard from './TaskCard'

interface ColumnProps {
  column: ColumnType
  tasks: Task[]
}

function Column({ column, tasks }: ColumnProps) {
  return (
    <div className="w-80 shrink-0 rounded-xl bg-slate-800 p-4">
      <h2 className="mb-4 text-lg font-semibold text-white">
        {column.title}{' '}
        <span className="text-sm font-normal text-slate-400">
          ({tasks.length})
        </span>
      </h2>

      <div className="flex flex-col gap-3">
        {tasks.length === 0 ? (
          <div className="rounded-lg border-2 border-dashed border-slate-600 p-6 text-center text-sm text-slate-400">
            No tasks yet
          </div>
        ) : (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        )}
      </div>
    </div>
  )
}

export default Column
