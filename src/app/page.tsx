"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import TodoForm from "@/components/todo-form"
import TodoList from "@/components/todo-list"
import type { Todo } from "@/types/todo"

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])

  const addTodo = (title: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      title,
      completed: false,
      createdAt: new Date(),
    }
    setTodos([newTodo, ...todos])
  }

  const updateTodo = (id: number, title: string) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, title } : todo)))
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const completedCount = todos.filter((todo) => todo.completed).length

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-12 sm:py-16">
        <div className="space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-card rounded-lg border border-border p-4 sm:p-6">
              <p className="text-muted-foreground text-sm font-medium">Total Tasks</p>
              <p className="text-3xl sm:text-4xl font-bold text-foreground mt-2">{todos.length}</p>
            </div>
            <div className="bg-card rounded-lg border border-border p-4 sm:p-6">
              <p className="text-muted-foreground text-sm font-medium">Completed</p>
              <p className="text-3xl sm:text-4xl font-bold text-foreground mt-2">{completedCount}</p>
            </div>
          </div>

          {/* Form */}
          <TodoForm onAdd={addTodo} />

          {/* List */}
          {todos.length > 0 ? (
            <TodoList todos={todos} onUpdate={updateTodo} onToggle={toggleTodo} onDelete={deleteTodo} />
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No tasks yet. Create one to get started!</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
