# API Documentation - Complete Reference

## Base URL
- Development: `http://localhost:5000`
- Production: `https://your-api-domain.com`

## Authentication

All protected endpoints require JWT token in the Authorization header:
\`\`\`
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
\`\`\`

## Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `500` - Internal Server Error

## Authentication Endpoints

### Register User
\`\`\`
POST /api/v1/auth/register
Content-Type: application/json

Request:
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}

Response (201):
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-123",
    "email": "user@example.com",
    "role": "user"
  }
}
\`\`\`

### Login User
\`\`\`
POST /api/v1/auth/login
Content-Type: application/json

Request:
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}

Response (200):
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-123",
    "email": "user@example.com",
    "role": "user"
  }
}

Error (401):
{
  "error": "Invalid credentials"
}
\`\`\`

## Task Endpoints

### Get All Tasks
\`\`\`
GET /api/v1/tasks
Authorization: Bearer {token}

Response (200):
{
  "tasks": [
    {
      "id": "task-1",
      "title": "Complete project",
      "description": "Finish backend API",
      "completed": false,
      "userId": "user-123",
      "createdAt": "2025-11-23T10:00:00Z"
    }
  ]
}
\`\`\`

### Create Task
\`\`\`
POST /api/v1/tasks
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "title": "New Task",
  "description": "Task description"
}

Response (201):
{
  "message": "Task created",
  "task": {
    "id": "task-2",
    "title": "New Task",
    "description": "Task description",
    "completed": false,
    "userId": "user-123"
  }
}
\`\`\`

### Update Task
\`\`\`
PUT /api/v1/tasks/{id}
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "title": "Updated Title",
  "description": "Updated description",
  "completed": true
}

Response (200):
{
  "message": "Task updated",
  "task": {
    "id": "task-1",
    "title": "Updated Title",
    "description": "Updated description",
    "completed": true,
    "userId": "user-123"
  }
}
\`\`\`

### Delete Task
\`\`\`
DELETE /api/v1/tasks/{id}
Authorization: Bearer {token}

Response (200):
{
  "message": "Task deleted"
}

Error (404):
{
  "error": "Task not found"
}
\`\`\`

## Admin Endpoints

### Get All Users (Admin Only)
\`\`\`
GET /api/v1/admin/users
Authorization: Bearer {admin-token}

Response (200):
{
  "users": [
    {
      "id": "user-1",
      "email": "admin@example.com",
      "role": "admin",
      "createdAt": "2025-11-23T10:00:00Z"
    },
    {
      "id": "user-2",
      "email": "user@example.com",
      "role": "user",
      "createdAt": "2025-11-23T10:05:00Z"
    }
  ]
}

Error (403):
{
  "error": "Access denied. Admin role required."
}
\`\`\`

## Error Handling

### Standard Error Response
\`\`\`json
{
  "error": "Description of what went wrong",
  "status": 400,
  "timestamp": "2025-11-23T10:00:00Z"
}
\`\`\`

### Validation Errors
\`\`\`json
{
  "error": "Validation failed",
  "details": [
    {
      "field": "email",
      "message": "Email must be valid"
    },
    {
      "field": "password",
      "message": "Password must be at least 8 characters"
    }
  ]
}
\`\`\`

## Rate Limiting (Future)
\`\`\`
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1700733600
\`\`\`

## Pagination (Future)
\`\`\`
GET /api/v1/tasks?page=1&limit=10&sort=createdAt&order=desc

Response (200):
{
  "tasks": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 42,
    "pages": 5
  }
}
