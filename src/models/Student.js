import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  studentId: {
    type: String,
    unique: true,
  },
  department: String,
  semester: Number,
  overallAttendance: {
    type: Number,
    default: 0,
  },
  subjectMarks: mongoose.Schema.Types.Mixed,
  assignments: [
    {
      title: String,
      score: Number,
      submissionDate: Date,
    },
  ],
  attendanceLog: [
    {
      date: Date,
      status: String,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('Student', studentSchema);
