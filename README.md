# Backend Developer Intern Project - REST API with JWT Auth & Role-Based Access

A production-ready REST API built with **Express.js**, **PostgreSQL**, **JWT Authentication**, and a **Next.js frontend dashboard**.

## Features

### Backend (Express.js)
✅ **Authentication & Security**
- User registration & login with JWT tokens
- Password hashing with bcrypt
- Secure token refresh mechanism
- Role-based access control (User/Admin)
- Input validation & sanitization
- CORS & security headers

✅ **Core APIs**
- `/api/v1/auth/register` - User registration
- `/api/v1/auth/login` - User login
- `/api/v1/auth/refresh` - Token refresh
- `/api/v1/tasks` - CRUD operations for tasks
- `/api/v1/tasks/:id` - Task management
- `/api/v1/admin/users` - Admin user management (Admin only)

✅ **API Documentation**
- Swagger/OpenAPI documentation
- Full API endpoint documentation
- Request/response examples

✅ **Project Structure**
\`\`\`
backend/
├── src/
│   ├── config/          # Database & environment config
│   ├── middleware/      # Auth & validation middleware
│   ├── routes/          # API routes (v1)
│   ├── controllers/     # Business logic
│   ├── models/          # Database models
│   ├── utils/           # Helper functions
│   ├── db/              # Database setup
│   └── app.js           # Express app setup
├── .env.example         # Environment variables template
├── server.js            # Entry point
├── package.json         # Dependencies
└── swagger.json         # API documentation
\`\`\`

### Frontend (Next.js)
✅ **User Interface**
- Login & registration pages
- Protected dashboard with JWT validation
- Task management (Create, Read, Update, Delete)
- User profile management
- Responsive design with Tailwind CSS
- Error handling & toast notifications

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Backend Framework | Express.js (Node.js) |
| Database | PostgreSQL |
| Frontend | Next.js 16 + React 19 |
| Authentication | JWT + bcrypt |
| API Validation | Joi |
| Documentation | Swagger/OpenAPI |
| Styling | Tailwind CSS |
| HTTP Client | Axios/Fetch |

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- PostgreSQL (v12+)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
\`\`\`bash
cd backend
npm install
\`\`\`

2. **Create .env file**
\`\`\`bash
cp .env.example .env
\`\`\`

3. **Configure environment variables**
\`\`\`
DATABASE_URL=postgresql://user:password@localhost:5432/task_db
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=24h
NODE_ENV=development
PORT=5000
\`\`\`

4. **Setup database**
\`\`\`bash
npm run db:init
\`\`\`

5. **Start backend server**
\`\`\`bash
npm run dev
\`\`\`

Backend runs on `http://localhost:5000`

### Frontend Setup

1. **Install dependencies**
\`\`\`bash
npm install
\`\`\`

2. **Create .env.local**
\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
\`\`\`

3. **Start frontend development server**
\`\`\`bash
npm run dev
\`\`\`

Frontend runs on `http://localhost:3000`

## API Documentation

Visit `http://localhost:5000/api-docs` for interactive Swagger documentation.

### Authentication Flow

1. **Register** → POST `/api/v1/auth/register`
   - Returns: JWT token + user data

2. **Login** → POST `/api/v1/auth/login`
   - Returns: Access token + refresh token

3. **Access Protected Routes** → Include JWT in Authorization header
   - Header: `Authorization: Bearer <token>`

4. **Refresh Token** → POST `/api/v1/auth/refresh`
   - Returns: New access token

### Example Usage

\`\`\`javascript
// Register
const response = await fetch('http://localhost:5000/api/v1/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'SecurePassword123',
    name: 'John Doe'
  })
});
const { token } = await response.json();

// Create Task (with JWT)
const taskResponse = await fetch('http://localhost:5000/api/v1/tasks', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    title: 'Complete project',
    description: 'Finish backend API',
    priority: 'high'
  })
});
\`\`\`

## Security Features

- ✅ **Password Hashing**: bcrypt with salt rounds
- ✅ **JWT Tokens**: Secure token-based authentication
- ✅ **Input Validation**: Joi schema validation
- ✅ **Input Sanitization**: XSS prevention
- ✅ **CORS**: Configured for secure cross-origin requests
- ✅ **Rate Limiting**: Optional middleware available
- ✅ **Error Handling**: Comprehensive error messages (non-exposing)
- ✅ **Role-Based Access**: User vs Admin roles

## Scalability Considerations

### Current Architecture
- Single Express.js server
- PostgreSQL relational database
- JWT stateless authentication

### Future Enhancements
1. **Caching Layer**: Redis for session/token caching
2. **Message Queue**: Bull/RabbitMQ for async tasks
3. **Microservices**: Split into auth, tasks, user services
4. **Load Balancing**: Nginx for horizontal scaling
5. **Database Optimization**: Read replicas, sharding
6. **Containerization**: Docker for consistent deployment
7. **Monitoring**: Winston/Morgan logging, Sentry error tracking
8. **CDN**: CloudFront for static asset delivery

### Deployment Options
- **Heroku**: One-click deployment with PostgreSQL addon
- **Vercel**: Frontend deployment
- **AWS**: EC2 + RDS for production
- **Docker**: Container orchestration with Docker Compose

## Testing

\`\`\`bash
# Backend tests
npm run test

# Frontend tests
npm run test:frontend
\`\`\`

## API Endpoints Summary

### Auth Endpoints
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/refresh` - Refresh token

### Task Endpoints (Protected)
- `GET /api/v1/tasks` - Get all tasks
- `GET /api/v1/tasks/:id` - Get task by ID
- `POST /api/v1/tasks` - Create new task
- `PUT /api/v1/tasks/:id` - Update task
- `DELETE /api/v1/tasks/:id` - Delete task

### Admin Endpoints (Admin only)
- `GET /api/v1/admin/users` - Get all users
- `DELETE /api/v1/admin/users/:id` - Delete user

## Support & Contribution

This project demonstrates professional backend development practices suitable for production environments. For questions or improvements, refer to the API documentation at `/api-docs`.

---

**Built for Backend Developer Intern Position** | Ready for Production Deployment
