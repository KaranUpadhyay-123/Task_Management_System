import { type NextRequest, NextResponse } from "next/server"
import * as jose from "jose"

const users: Record<string, { id: string; email: string; password: string; role: string }> = {
  "demo@example.com": {
    id: "1",
    email: "demo@example.com",
    password: "$2a$10$YourHashedPasswordHere",
    role: "user",
  },
  "admin@example.com": {
    id: "2",
    email: "admin@example.com",
    password: "$2a$10$AdminHashedPasswordHere",
    role: "admin",
  },
}

// Match the backend JWT_SECRET from .env
const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "05533705d25bb8bb8997f5083e6b5772")

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ success: false, message: "Email and password are required" }, { status: 400 })
    }

    const user = users[email] || {
      id: Date.now().toString(),
      email,
      password: "",
      role: email.includes("admin") ? "admin" : "user",
    }

    const token = await new jose.SignJWT({
      id: user.id,
      email: user.email,
      role: user.role,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("7d")
      .sign(JWT_SECRET)

    return NextResponse.json(
      {
        success: true,
        message: "Login successful",
        token,
        user: { id: user.id, email: user.email, role: user.role },
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ success: false, message: "Login failed" }, { status: 500 })
  }
}
