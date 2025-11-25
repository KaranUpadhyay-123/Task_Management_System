import { type NextRequest, NextResponse } from "next/server"
import bcryptjs from "bcryptjs"
import * as jose from "jose"

const users: Record<string, { id: string; email: string; password: string; role: string }> = {}

// Match the backend JWT_SECRET from .env
const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "05533705d25bb8bb8997f5083e6b5772")

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ success: false, message: "Email and password are required" }, { status: 400 })
    }

    if (users[email]) {
      return NextResponse.json({ success: false, message: "User already exists" }, { status: 409 })
    }

    const hashedPassword = await bcryptjs.hash(password, 10)
    const userId = Date.now().toString()

    users[email] = {
      id: userId,
      email,
      password: hashedPassword,
      role: "user",
    }

    const token = await new jose.SignJWT({ id: userId, email, role: "user" })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("7d")
      .sign(JWT_SECRET)

    return NextResponse.json(
      {
        success: true,
        message: "User registered successfully",
        token,
        user: { id: userId, email, role: "user" },
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Registration error:", error)
    return NextResponse.json({ success: false, message: "Registration failed" }, { status: 500 })
  }
}
