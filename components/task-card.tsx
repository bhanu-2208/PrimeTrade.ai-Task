"use client"

import { useState } from "react"
import EditTaskForm from "./edit-task-form"

interface Task {
  _id: string
  title: string
  description: string
  status: string
  createdAt: string
}

interface TaskCardProps {
  task: Task
  onDelete: (id: string) => void
  onUpdate: () => void
}

export default function TaskCard({ task, onDelete, onUpdate }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-900/20 text-green-300"
      case "in-progress":
        return "bg-yellow-900/20 text-yellow-300"
      default:
        return "bg-slate-700 text-slate-300"
    }
  }

  return (
    <>
      {isEditing ? (
        <EditTaskForm
          task={task}
          onSave={() => {
            setIsEditing(false)
            onUpdate()
          }}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <div className="bg-slate-700 rounded-lg p-6 hover:bg-slate-600 transition">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-lg font-semibold text-white flex-1">{task.title}</h3>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(task.status)}`}>
              {task.status}
            </span>
          </div>
          {task.description && <p className="text-slate-300 text-sm mb-4">{task.description}</p>}
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="flex-1 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-sm"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task._id)}
              className="flex-1 px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition text-sm"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </>
  )
}
