# MongoDB Backend Setup Guide

## Overview
Your BYTE BRIGADE application now has a full-stack setup with MongoDB backend connected.

## Prerequisites
- MongoDB running locally on `mongodb://localhost:27017`
- Node.js and npm installed

## Environment Configuration

### `.env` file
The `.env` file contains your environment variables:
```
MONGODB_URI=mongodb://localhost:27017
PORT=5000
NODE_ENV=development
```

**IMPORTANT**: Change `MONGODB_URI` if your MongoDB instance is running on a different host or port.

## Running the Application

### Option 1: Run Frontend & Backend Together
```bash
npm run dev:all
```
This runs both:
- Frontend (Vite) on `http://localhost:5173`
- Backend (Express) on `http://localhost:5000`

### Option 2: Run Separately
**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend:**
```bash
npm run server
```

## Database Collections

The backend automatically manages these MongoDB collections:

### Students Collection
```javascript
{
  name: String,
  email: String (unique),
  studentId: String,
  department: String,
  semester: Number,
  overallAttendance: Number,
  subjectMarks: Object,
  assignments: Array,
  attendanceLog: Array,
  createdAt: Date
}
```

### Courses Collection
```javascript
{
  courseId: String (unique),
  courseName: String,
  instructor: String,
  department: String,
  credits: Number,
  semester: Number,
  description: String,
  enrolledStudents: Array (Student IDs),
  createdAt: Date
}
```

## API Endpoints

### Students API
- **GET** `/api/students` - Get all students
- **GET** `/api/students/:id` - Get specific student
- **POST** `/api/students` - Create new student
- **PUT** `/api/students/:id` - Update student
- **DELETE** `/api/students/:id` - Delete student

### Courses API
- **GET** `/api/courses` - Get all courses
- **GET** `/api/courses/:id` - Get specific course
- **POST** `/api/courses` - Create new course
- **PUT** `/api/courses/:id` - Update course
- **DELETE** `/api/courses/:id` - Delete course

### Health Check
- **GET** `/api/health` - Server and MongoDB status

## Example API Calls

### Create a Student
```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "studentId": "STU001",
    "department": "CSE",
    "semester": 4
  }'
```

### Get All Students
```bash
curl http://localhost:5000/api/students
```

### Check Server Health
```bash
curl http://localhost:5000/api/health
```

## Frontend Integration

From your React components, make API calls to your backend:

```javascript
// Example: Fetch all students
fetch('/api/students')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));

// Example: Create a student
fetch('/api/students', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Jane Doe',
    email: 'jane@example.com',
    studentId: 'STU002',
    department: 'ECE',
    semester: 3
  })
})
  .then(res => res.json())
  .then(data => console.log('Student created:', data));
```

## Troubleshooting

### MongoDB Connection Failed
1. Ensure MongoDB is running: `mongod`
2. Check the connection string in `.env`
3. Verify MongoDB is accessible at the specified URI

### Port Already in Use
Change `PORT` in `.env` to an available port (e.g., 5001)

### CORS Issues
The server is configured with CORS enabled. If you face issues, check the proxy configuration in `vite.config.js`

## Project Structure
```
BYTE BRIGADE/
├── server.js                 # Express server
├── .env                      # Environment variables
├── package.json              # Dependencies
├── vite.config.js           # Frontend build config
├── src/
│   ├── models/
│   │   ├── Student.js       # Student schema
│   │   └── Course.js        # Course schema
│   ├── routes/
│   │   ├── studentRoutes.js # Student API
│   │   └── courseRoutes.js  # Course API
│   ├── components/          # React components
│   ├── pages/              # React pages
│   └── services/           # Frontend services
└── public/                 # Static files
```

## Next Steps

1. Start MongoDB: `mongod`
2. Start the application: `npm run dev:all`
3. Access frontend at `http://localhost:5173`
4. Backend APIs available at `http://localhost:5000/api/*`
5. Add more models and routes as needed for your application

## MongoDB Atlas (Cloud)

To use MongoDB Atlas instead of local MongoDB:
1. Create an account at https://www.mongodb.com/cloud/atlas
2. Get your connection string
3. Update `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/byte-brigade
   ```

## Support

For issues with MongoDB, check:
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [Express Documentation](https://expressjs.com/)
