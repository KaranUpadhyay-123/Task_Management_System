"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import TaskForm from "@/components/task-form"
import TaskList from "@/components/task-list"

export default function Dashboard() {
  const router = useRouter()
  const { toast } = useToast()
  const [tasks, setTasks] = useState([])
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("token")
    console.log("[v0] Dashboard - Token from localStorage:", token ? "exists" : "missing")

    if (!token) {
      console.log("[v0] Dashboard - No token, redirecting to login")
      router.push("/login")
      return
    }

    fetchTasks(token)
  }, [router])

  const fetchTasks = async (token: string) => {
    try {
      const apiUrl = "/api/v1/tasks"
      console.log("[v0] Dashboard - Fetching tasks from:", apiUrl)
      console.log("[v0] Dashboard - Token being sent:", token ? "Present" : "Missing")

      const response = await fetch(apiUrl, {
        headers: { Authorization: `Bearer ${token}` },
      })

      console.log("[v0] Dashboard - Fetch response status:", response.status)
      console.log("[v0] Dashboard - Fetch response headers:", response.headers)
      
      const data = await response.json()
      console.log("[v0] Dashboard - Fetch response data:", data)

      if (data.success) {
        setTasks(data.tasks)
        setUser({ email: "User" })
        setLoading(false)
      } else {
        console.log("[v0] Dashboard - API returned success: false, redirecting to login")
        console.log("[v0] Dashboard - API error message:", data.message)
        setLoading(false)
        router.push("/login")
      }
    } catch (error) {
      console.error("[v0] Dashboard - Fetch error:", error)
      toast({ title: "Error", description: "Failed to fetch tasks", variant: "destructive" })
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    router.push("/")
  }

  const handleTaskAdded = (newTask: any) => {
    setTasks([newTask, ...tasks])
    setShowForm(false)
  }

  const handleTaskDeleted = (taskId: number) => {
    setTasks(tasks.filter((t) => t.id !== taskId))
  }

  const handleTaskUpdated = (updatedTask: any) => {
    setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)))
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Task Manager</h1>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-xl font-semibold">Welcome back!</h2>
            <p className="text-muted-foreground">Manage your tasks efficiently</p>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>{showForm ? "Cancel" : "New Task"}</Button>
        </div>

        {showForm && (
          <div className="mb-8">
            <TaskForm onTaskAdded={handleTaskAdded} />
          </div>
        )}

        <div className="grid gap-6">
          {tasks.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">No tasks yet. Create one to get started!</p>
              </CardContent>
            </Card>
          ) : (
            <TaskList tasks={tasks} onTaskDeleted={handleTaskDeleted} onTaskUpdated={handleTaskUpdated} />
          )}
        </div>
      </main>
    </div>
  )
}
