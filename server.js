import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import journalRoutes from './routes/journalRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import teamMemberRoutes from './routes/teamMember.js';
import noticeRoutes from './routes/notice.js';
import taskRoutes from './routes/task.js';
import eventRoutes from './routes/event.js';
import attendanceRoutes from './routes/attendance.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
console.log('Registering routes...');
app.use('/auth', authRoutes);
console.log('✓ Auth routes registered');
app.use('/journal', journalRoutes);
console.log('✓ Journal routes registered');
app.use('/contact', contactRoutes);
console.log('✓ Contact routes registered');
app.use('/team-member', teamMemberRoutes);
console.log('✓ Team member routes registered');
app.use('/notice', noticeRoutes);
console.log('✓ Notice routes registered');
app.use('/task', taskRoutes);
console.log('✓ Task routes registered');
app.use('/event', eventRoutes);
console.log('✓ Event routes registered');
app.use('/attendance', attendanceRoutes);
console.log('✓ Attendance routes registered');

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Campaign Site API is running' });
});

// Debug route to check registered routes
app.get('/debug/routes', (req, res) => {
  const routes = [];
  app._router.stack.forEach((middleware) => {
    if (middleware.route) {
      routes.push({
        path: middleware.route.path,
        methods: Object.keys(middleware.route.methods)
      });
    } else if (middleware.name === 'router') {
      middleware.handle.stack.forEach((handler) => {
        if (handler.route) {
          const path = middleware.regexp.source.replace('\\/?', '').replace('(?=\\/|$)', '');
          routes.push({
            path: path + handler.route.path,
            methods: Object.keys(handler.route.methods)
          });
        }
      });
    }
  });
  res.json({ routes });
});

// Error handling middleware
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
