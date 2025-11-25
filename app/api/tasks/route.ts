import { type NextRequest, NextResponse } from "next/server"

const tasks: Record<string, any[]> = {
  "1": [
    {
      id: "1",
      title: "Setup project",
      description: "Initialize the project structure",
      completed: true,
      userId: "1",
      createdAt: new Date().toISOString(),
      priority: "high",
    },
    {
      id: "2",
      title: "Build APIs",
      description: "Create REST API endpoints",
      completed: false,
      userId: "1",
      createdAt: new Date().toISOString(),
      priority: "medium",
    },
  ],
}

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.split(" ")[1]

    if (!token) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
    }

    const userId = "1"
    const userTasks = tasks[userId] || []

    return NextResponse.json({ success: true, tasks: userTasks }, { status: 200 })
  } catch (error) {
    console.error("[v0] Get tasks error:", error)
    return NextResponse.json({ success: false, message: "Failed to fetch tasks" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.split(" ")[1]

    if (!token) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
    }

    const { title, description, priority } = await request.json()

    if (!title) {
      return NextResponse.json({ success: false, message: "Title is required" }, { status: 400 })
    }

    const userId = "1"
    const newTask = {
      id: Date.now().toString(),
      title,
      description: description || "",
      priority: priority || "medium",
      completed: false,
      userId,
      createdAt: new Date().toISOString(),
    }

    if (!tasks[userId]) {
      tasks[userId] = []
    }
    tasks[userId].push(newTask)

    return NextResponse.json(
      {
        success: true,
        message: "Task created",
        task: newTask,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Create task error:", error)
    return NextResponse.json({ success: false, message: "Failed to create task" }, { status: 500 })
  }
}

export { tasks }
