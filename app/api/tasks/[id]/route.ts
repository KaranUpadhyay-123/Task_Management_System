import { type NextRequest, NextResponse } from "next/server"

import { tasks } from "../route"

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const token = request.headers.get("authorization")?.split(" ")[1]

    if (!token) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const { title, description, completed, priority } = await request.json()
    const userId = "1"

    if (!tasks[userId]) {
      return NextResponse.json({ success: false, message: "Task not found" }, { status: 404 })
    }

    const taskIndex = tasks[userId].findIndex((t) => t.id === id)
    if (taskIndex === -1) {
      return NextResponse.json({ success: false, message: "Task not found" }, { status: 404 })
    }

    tasks[userId][taskIndex] = {
      ...tasks[userId][taskIndex],
      ...(title && { title }),
      ...(description !== undefined && { description }),
      ...(completed !== undefined && { completed }),
      ...(priority && { priority }),
    }

    return NextResponse.json(
      { success: true, message: "Task updated", task: tasks[userId][taskIndex] },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Update task error:", error)
    return NextResponse.json({ success: false, message: "Failed to update task" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const token = request.headers.get("authorization")?.split(" ")[1]

    if (!token) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const userId = "1"

    if (!tasks[userId]) {
      return NextResponse.json({ success: false, message: "Task not found" }, { status: 404 })
    }

    const taskIndex = tasks[userId].findIndex((t) => t.id === id)
    if (taskIndex === -1) {
      return NextResponse.json({ success: false, message: "Task not found" }, { status: 404 })
    }

    const deletedTask = tasks[userId][taskIndex]
    tasks[userId].splice(taskIndex, 1)

    return NextResponse.json({ success: true, message: "Task deleted", task: deletedTask }, { status: 200 })
  } catch (error) {
    console.error("[v0] Delete task error:", error)
    return NextResponse.json({ success: false, message: "Failed to delete task" }, { status: 500 })
  }
}
