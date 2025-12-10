"use client"

import type { Todo } from "@/types/todo"
import TodoItem from "./todo-item"

interface TodoListProps {
  todos: Todo[]
  onUpdate: (id: number, title: string) => void
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export default function TodoList({ todos, onUpdate, onToggle, onDelete }: TodoListProps) {
  const activeTodos = todos.filter((todo) => !todo.completed)
  const completedTodos = todos.filter((todo) => todo.completed)

  return (
    <div className="space-y-6">
      {/* Active Tasks */}
      {activeTodos.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
            Active Tasks ({activeTodos.length})
          </h2>
          <div className="space-y-2">
            {activeTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} onUpdate={onUpdate} onToggle={onToggle} onDelete={onDelete} />
            ))}
          </div>
        </div>
      )}

      {/* Completed Tasks */}
      {completedTodos.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
            Completed ({completedTodos.length})
          </h2>
          <div className="space-y-2">
            {completedTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} onUpdate={onUpdate} onToggle={onToggle} onDelete={onDelete} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
