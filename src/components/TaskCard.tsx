import type { Task } from '../types'

interface TaskCardProps {
  task: Task
}

function TaskCard({ task }: TaskCardProps) {
  return (
    <div className="rounded-lg bg-slate-700 p-3 text-sm text-white shadow">
      {task.title}
    </div>
  )
}

export default TaskCard