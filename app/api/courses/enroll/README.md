# Course Enrollment API

This API endpoint handles course enrollment functionality including email notifications and user data updates.

## Endpoint

`POST /api/courses/enroll`

## Request Body

```json
{
  "userId": "string",
  "courseId": "string"
}
```

## Response

### Success (200)
```json
{
  "message": "Successfully enrolled in course",
  "user": {
    "id": "string",
    "name": "string",
    "email": "string",
    "enrolledCourses": ["string"],
    "progress": {},
    "totalCourses": 0,
    "hoursLearned": 0,
    "certificates": 0,
    "avgProgress": 0,
    "recentActivities": []
  },
  "course": {
    "id": "string",
    "title": "string",
    "duration": "string"
  }
}
```

### Error Responses

- **400 Bad Request**: Missing userId or courseId
- **404 Not Found**: User or course not found
- **409 Conflict**: User already enrolled in course
- **500 Internal Server Error**: Server error

## Features

1. **Course Enrollment**: Adds course to user's enrolled courses
2. **Progress Tracking**: Initializes progress tracking for the course
3. **Email Notification**: Sends enrollment confirmation email
4. **Activity Logging**: Records enrollment activity
5. **Statistics Update**: Updates user's learning statistics

## Email Template

The enrollment email includes:
- Welcome message
- Course details
- Next steps for learning
- Professional styling

## Environment Variables Required

- `MONGODB_URI`: MongoDB connection string
- `EMAIL_USER`: Gmail address for sending emails
- `EMAIL_PASS`: Gmail app password (not regular password)

## Usage Example

```javascript
const response = await fetch('/api/courses/enroll', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    userId: 'user_id_here',
    courseId: 'course_id_here',
  }),
});

const data = await response.json();
``` 