"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

export default function TaskList({ tasks, onTaskDeleted, onTaskUpdated }: any) {
  const { toast } = useToast()
  const [editingId, setEditingId] = useState(null)

  const handleDelete = async (taskId: string) => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/v1/tasks/${taskId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })

      const data = await response.json()
      if (data.success) {
        toast({ title: "Success", description: "Task deleted" })
        onTaskDeleted(taskId)
      } else {
        toast({ title: "Error", description: data.message, variant: "destructive" })
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete task", variant: "destructive" })
    }
  }

  const handleStatusChange = async (task: any) => {
    try {
      const token = localStorage.getItem("token")
      const newCompleted = !task.completed

      const response = await fetch(`/api/v1/tasks/${task.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...task, completed: newCompleted }),
      })

      const data = await response.json()
      if (data.success) {
        onTaskUpdated(data.task)
        toast({ title: "Success", description: "Task updated" })
      } else {
        toast({ title: "Error", description: data.message, variant: "destructive" })
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to update task", variant: "destructive" })
    }
  }

  return (
    <div className="space-y-3">
      {tasks.map((task: any) => (
        <Card key={task.id}>
          <CardContent className="py-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={task.completed || false}
                    onChange={() => handleStatusChange(task)}
                    className="rounded"
                  />
                  <h3 className={`font-medium ${task.completed ? "line-through text-muted-foreground" : ""}`}>
                    {task.title}
                  </h3>
                  <span className="text-xs px-2 py-1 rounded bg-muted">{task.priority || "medium"}</span>
                </div>
                {task.description && <p className="text-sm text-muted-foreground mt-1">{task.description}</p>}
                <p className="text-xs text-muted-foreground mt-2">
                  Created {new Date(task.createdAt || task.created_at || Date.now()).toLocaleDateString()}
                </p>
              </div>
              <Button variant="destructive" size="sm" onClick={() => handleDelete(task.id)}>
                Delete
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
