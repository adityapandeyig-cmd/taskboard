import { useState } from 'react'
import { arrayMove } from '@dnd-kit/sortable'
import type { Status, Task } from '../types'

const COLUMN_IDS: string[] = ['todo', 'in-progress', 'done']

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

  function deleteTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  function updateTask(id: string, title: string) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, title } : task)),
    )
  }

  function moveTask(activeId: string, overId: string) {
    if (activeId === overId) return

    setTasks((current) => {
      const activeIndex = current.findIndex((task) => task.id === activeId)
      if (activeIndex === -1) return current
      const activeTask = current[activeIndex]

      // Dropped on a column itself: send the card to the end of that column
      if (COLUMN_IDS.includes(overId)) {
        const rest = current.filter((task) => task.id !== activeId)
        return [...rest, { ...activeTask, status: overId as Status }]
      }

      // Dropped on another card: take that card's column and position
      const overIndex = current.findIndex((task) => task.id === overId)
      if (overIndex === -1) return current

      const updated = current.map((task) =>
        task.id === activeId
          ? { ...task, status: current[overIndex].status }
          : task,
      )
      return arrayMove(updated, activeIndex, overIndex)
    })
  }

  return { tasks, addTask, deleteTask, updateTask, moveTask }
}