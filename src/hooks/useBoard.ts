import { useEffect, useState } from 'react'
import { arrayMove } from '@dnd-kit/sortable'
import { supabase } from '../lib/supabase'
import type { Status, Task } from '../types'

const COLUMN_IDS: string[] = ['todo', 'in-progress', 'done']

export function useBoard(userId: string) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function loadTasks() {
      const { data, error } = await supabase
        .from('tasks')
        .select('id, title, status')
        .order('position', { ascending: true })

      if (cancelled) return
      if (error) {
        setError(error.message)
      } else {
        setTasks(data as Task[])
      }
      setLoading(false)
    }

    loadTasks()

    return () => {
      cancelled = true
    }
  }, [])

  async function addTask(title: string, status: Status) {
    const newTask: Task = { id: crypto.randomUUID(), title, status }
    const previous = tasks
    setTasks([...previous, newTask])

    const { error } = await supabase
      .from('tasks')
      .insert({ id: newTask.id, user_id: userId, title, status })

    if (error) {
      setTasks(previous)
      setError(error.message)
    }
  }

  async function deleteTask(id: string) {
    const previous = tasks
    setTasks(previous.filter((task) => task.id !== id))

    const { error } = await supabase.from('tasks').delete().eq('id', id)

    if (error) {
      setTasks(previous)
      setError(error.message)
    }
  }

  async function updateTask(id: string, title: string) {
    const previous = tasks
    setTasks(
      previous.map((task) => (task.id === id ? { ...task, title } : task)),
    )

    const { error } = await supabase.from('tasks').update({ title }).eq('id', id)

    if (error) {
      setTasks(previous)
      setError(error.message)
    }
  }

  async function moveTask(activeId: string, overId: string) {
    if (activeId === overId) return

    const previous = tasks
    const activeIndex = previous.findIndex((task) => task.id === activeId)
    if (activeIndex === -1) return
    const activeTask = previous[activeIndex]

    let next: Task[]

    if (COLUMN_IDS.includes(overId)) {
      // Dropped on a column itself: send the card to the end of that column
      const rest = previous.filter((task) => task.id !== activeId)
      next = [...rest, { ...activeTask, status: overId as Status }]
    } else {
      // Dropped on another card: take that card's column and position
      const overIndex = previous.findIndex((task) => task.id === overId)
      if (overIndex === -1) return

      const updated = previous.map((task) =>
        task.id === activeId
          ? { ...task, status: previous[overIndex].status }
          : task,
      )
      next = arrayMove(updated, activeIndex, overIndex)
    }

    setTasks(next)

    const rows = next.map((task, index) => ({
      id: task.id,
      user_id: userId,
      title: task.title,
      status: task.status,
      position: index,
    }))

    const { error } = await supabase.from('tasks').upsert(rows)

    if (error) {
      setTasks(previous)
      setError(error.message)
    }
  }

  function clearError() {
    setError(null)
  }

  return {
    tasks,
    loading,
    error,
    clearError,
    addTask,
    deleteTask,
    updateTask,
    moveTask,
  }
}