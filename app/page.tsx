"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (token) {
      router.push("/dashboard")
    }
  }, [router])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-foreground">Task Manager</h1>
          <p className="text-muted-foreground">Backend Developer Intern Project</p>
        </div>

        <Card className="border-2">
          <CardHeader>
            <CardTitle>Welcome</CardTitle>
            <CardDescription>Secure REST API with JWT Authentication</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">✅ JWT Authentication</p>
              <p className="flex items-center gap-2">✅ Role-Based Access Control</p>
              <p className="flex items-center gap-2">✅ CRUD APIs with PostgreSQL</p>
              <p className="flex items-center gap-2">✅ Swagger Documentation</p>
            </div>

            <div className="space-y-2 pt-4">
              <Link href="/login" className="block">
                <Button className="w-full">Login</Button>
              </Link>
              <Link href="/register" className="block">
                <Button variant="outline" className="w-full bg-transparent">
                  Register
                </Button>
              </Link>
            </div>

            <div className="pt-4 border-t text-xs text-muted-foreground space-y-1">
              <p>
                <strong>Backend:</strong> Express.js + PostgreSQL
              </p>
              <p>
                <strong>Frontend:</strong> Next.js 16 + React 19
              </p>
              <p>
                <strong>Auth:</strong> JWT + bcrypt
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-muted border-dashed">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">API Endpoints</CardTitle>
          </CardHeader>
          <CardContent className="text-xs space-y-2">
            <div>
              <code className="bg-background px-2 py-1 rounded">POST /api/v1/auth/register</code>
            </div>
            <div>
              <code className="bg-background px-2 py-1 rounded">POST /api/v1/auth/login</code>
            </div>
            <div>
              <code className="bg-background px-2 py-1 rounded">GET /api/v1/tasks</code>
            </div>
            <div>
              <code className="bg-background px-2 py-1 rounded">POST /api/v1/tasks</code>
            </div>
            <div className="pt-2">
              <p className="text-muted-foreground">Backend runs on port 5000</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
