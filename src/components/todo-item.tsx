"use client"

import type React from "react"

import { useState } from "react"
import type { Todo } from "@/types/todo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface TodoItemProps {
  todo: Todo
  onUpdate: (id: number, title: string) => void
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export default function TodoItem({ todo, onUpdate, onToggle, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(todo.title)

  const handleSaveEdit = () => {
    if (editValue.trim()) {
      onUpdate(todo.id, editValue.trim())
      setIsEditing(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSaveEdit()
    } else if (e.key === "Escape") {
      setIsEditing(false)
      setEditValue(todo.title)
    }
  }

  return (
    <div
      className={`flex items-center gap-3 p-4 rounded-lg border transition-all ${
        todo.completed ? "bg-muted border-border" : "bg-card border-border hover:border-ring"
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
          todo.completed ? "bg-primary border-primary" : "border-border hover:border-ring"
        }`}
        aria-label={todo.completed ? "Mark incomplete" : "Mark complete"}
      >
        {todo.completed && <span className="text-primary-foreground">✓</span>}
      </button>

      {/* Content */}
      <div className="flex-1">
        {isEditing ? (
          <Input
            autoFocus
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSaveEdit}
            className="h-8"
          />
        ) : (
          <p
            onClick={() => setIsEditing(true)}
            className={`cursor-pointer transition-all ${
              todo.completed ? "line-through text-muted-foreground" : "text-foreground hover:text-foreground/80"
            }`}
          >
            {todo.title}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-1 flex-shrink-0">
        {!isEditing && (
          <>
            <Button
              onClick={() => setIsEditing(true)}
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
            >
              Edit
            </Button>
            <Button
              onClick={() => onDelete(todo.id)}
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-destructive"
            >
              Delete
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
