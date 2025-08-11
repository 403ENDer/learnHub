# LearnHub API Documentation

## Overview
This API handles user authentication, course enrollment, progress tracking, and dashboard statistics for the LearnHub learning platform.

## Database Schema

### User Model
```typescript
{
  name: string;
  email: string;
  password: string;
  enrolledCourses: string[];
  progress: Record<string, number>;
  totalCourses: number;
  hoursLearned: number;
  certificates: number;
  avgProgress: number;
  recentActivities: Array<{
    action: string;
    courseId?: string;
    courseName?: string;
    timestamp: Date;
  }>;
}
```

## API Endpoints

### Authentication

#### POST /api/auth/signup
Create a new user account with default dashboard values.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "enrolledCourses": [],
    "progress": {},
    "totalCourses": 0,
    "hoursLearned": 0,
    "certificates": 0,
    "avgProgress": 0,
    "recentActivities": []
  }
}
```

#### POST /api/auth/login
Authenticate user and return JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "user": { /* user object */ },
  "token": "jwt_token"
}
```

### Course Management

#### POST /api/courses/enroll
Enroll user in a course, send email notification, and update statistics.

**Request Body:**
```json
{
  "userId": "user_id",
  "courseId": "course_id"
}
```

**Response:**
```json
{
  "message": "Successfully enrolled in course",
  "user": { /* updated user object */ },
  "course": {
    "id": "course_id",
    "title": "Course Title",
    "duration": "12 weeks"
  }
}
```

### User Dashboard

#### GET /api/user/dashboard?userId=user_id
Get user dashboard statistics and recent activities.

**Response:**
```json
{
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "statistics": {
    "totalCourses": 3,
    "hoursLearned": 60,
    "certificates": 1,
    "avgProgress": 75
  },
  "enrolledCourses": ["1", "2", "3"],
  "progress": {
    "1": 100,
    "2": 75,
    "3": 50
  },
  "recentActivities": [
    {
      "action": "enrolled",
      "courseId": "3",
      "courseName": "UI/UX Design Masterclass",
      "timestamp": "2024-01-15T10:30:00Z",
      "timeAgo": "2 hours ago"
    }
  ]
}
```

### Progress Tracking

#### PUT /api/user/progress
Update course progress and track activities.

**Request Body:**
```json
{
  "userId": "user_id",
  "courseId": "course_id",
  "progress": 75
}
```

**Response:**
```json
{
  "message": "Progress updated successfully",
  "user": { /* updated user object */ },
  "courseProgress": {
    "courseId": "course_id",
    "progress": 75,
    "completed": false
  }
}
```

## Dashboard Statistics Calculation

- **totalCourses**: Length of enrolled courses array
- **hoursLearned**: Maximum hours from enrolled courses (duration in weeks × 5 hours/week)
- **certificates**: Number of courses with 100% progress
- **avgProgress**: Average progress across all enrolled courses

## Recent Activities

Activities are automatically logged for:
- Course enrollment
- Progress updates
- Course completion

Only the 3 most recent activities are kept per user.

## Email Notifications

When a user enrolls in a course, an email is sent with:
- Welcome message
- Course details
- Next steps information

## Environment Variables

Required environment variables:
```env
MONGODB_URI=mongodb://localhost:27017/learnhub
JWT_SECRET=your-secret-key
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

## Error Handling

All endpoints return appropriate HTTP status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 409: Conflict
- 500: Internal Server Error 