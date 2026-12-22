import { useDroppable } from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import type { Column as ColumnType, Task } from '../types'
import TaskCard from './TaskCard'

interface ColumnProps {
  column: ColumnType
  tasks: Task[]
  onDeleteTask: (id: string) => void
  onEditTask: (id: string, title: string) => void
}

function Column({ column, tasks, onDeleteTask, onEditTask }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  return (
    <div
      ref={setNodeRef}
      className={`min-h-40 w-80 shrink-0 rounded-xl p-4 transition-colors ${
        isOver ? 'bg-slate-700' : 'bg-slate-800'
      }`}
    >
      <h2 className="mb-4 text-lg font-semibold text-white">
        {column.title}{' '}
        <span className="text-sm font-normal text-slate-400">
          ({tasks.length})
        </span>
      </h2>

      <SortableContext
        items={tasks.map((task) => task.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex flex-col gap-3">
          {tasks.length === 0 ? (
            <div className="rounded-lg border-2 border-dashed border-slate-600 p-6 text-center text-sm text-slate-400">
              No tasks yet
            </div>
          ) : (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={onDeleteTask}
                onEdit={onEditTask}
              />
            ))
          )}
        </div>
      </SortableContext>
    </div>
  )
}

export default Column