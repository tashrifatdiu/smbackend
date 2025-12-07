import Attendance from '../models/Attendance.js';

// Get all attendance records
export const getAllAttendance = async (req, res) => {
  try {
    const { teamMember, startDate, endDate, status } = req.query;
    const filter = {};
    
    if (teamMember) filter.teamMember = teamMember;
    if (status) filter.status = status;
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const attendance = await Attendance.find(filter)
      .populate('teamMember', 'name role position')
      .sort({ date: -1 });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get my attendance (for team members)
export const getMyAttendance = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const filter = { teamMember: req.user.id };
    
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const attendance = await Attendance.find(filter).sort({ date: -1 });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Mark attendance
export const markAttendance = async (req, res) => {
  try {
    const { teamMember, date, status, checkIn, checkOut, notes } = req.body;
    
    const attendanceDate = new Date(date);
    attendanceDate.setHours(0, 0, 0, 0);
    
    const attendance = await Attendance.findOneAndUpdate(
      { teamMember, date: attendanceDate },
      { status, checkIn, checkOut, notes },
      { new: true, upsert: true, runValidators: true }
    ).populate('teamMember', 'name role position');
    
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Check in
export const checkIn = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const attendance = await Attendance.findOneAndUpdate(
      { teamMember: req.user.id, date: today },
      { 
        checkIn: new Date(),
        status: 'present'
      },
      { new: true, upsert: true }
    ).populate('teamMember', 'name role position');
    
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Check out
export const checkOut = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const attendance = await Attendance.findOneAndUpdate(
      { teamMember: req.user.id, date: today },
      { checkOut: new Date() },
      { new: true }
    ).populate('teamMember', 'name role position');
    
    if (!attendance) {
      return res.status(404).json({ message: 'No check-in record found for today' });
    }
    
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get attendance summary
export const getAttendanceSummary = async (req, res) => {
  try {
    const { teamMember, month, year } = req.query;
    
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);
    
    const attendance = await Attendance.find({
      teamMember,
      date: { $gte: startDate, $lte: endDate }
    });
    
    const summary = {
      present: attendance.filter(a => a.status === 'present').length,
      absent: attendance.filter(a => a.status === 'absent').length,
      late: attendance.filter(a => a.status === 'late').length,
      halfDay: attendance.filter(a => a.status === 'half_day').length,
      leave: attendance.filter(a => a.status === 'leave').length,
      total: attendance.length
    };
    
    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
