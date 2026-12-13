import type { Column as ColumnType } from '../types'

interface ColumnProps {
  column: ColumnType
}

function Column({ column }: ColumnProps) {
  return (
    <div className="w-80 shrink-0 rounded-xl bg-slate-800 p-4">
      <h2 className="mb-4 text-lg font-semibold text-white">{column.title}</h2>

      <div className="rounded-lg border-2 border-dashed border-slate-600 p-6 text-center text-sm text-slate-400">
        No tasks yet
      </div>
    </div>
  )
}

export default Column
