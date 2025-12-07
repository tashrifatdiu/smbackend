import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
  teamMember: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TeamMember',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  checkIn: {
    type: Date
  },
  checkOut: {
    type: Date
  },
  status: {
    type: String,
    enum: ['present', 'absent', 'late', 'half_day', 'leave'],
    default: 'absent'
  },
  notes: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// Compound index to ensure one attendance record per member per day
attendanceSchema.index({ teamMember: 1, date: 1 }, { unique: true });

export default mongoose.model('Attendance', attendanceSchema);
