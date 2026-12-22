import { useState } from 'react'
import type { Status, Task } from '../types'

export function useBoard() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Learn React basics', status: 'todo' },
    { id: '2', title: 'Build the TaskBoard', status: 'in-progress' },
    { id: '3', title: 'Set up GitHub', status: 'done' },
  ])

  function addTask(title: string, status: Status) {
    const newTask: Task = { id: crypto.randomUUID(), title, status }
    setTasks((current) => [...current, newTask])
  }

  return { tasks, addTask }
}