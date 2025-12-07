import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import TeamMember from '../models/TeamMember.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Check if it's an admin or team member
      if (decoded.type === 'team_member') {
        req.user = await TeamMember.findById(decoded.id).select('-password');
        req.userType = 'team_member';
      } else {
        req.user = await Admin.findById(decoded.id).select('-password');
        req.userType = 'admin';
        req.admin = req.user; // For backward compatibility
      }
      
      if (!req.user) {
        return res.status(401).json({ message: 'Not authorized, user not found' });
      }
      
      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// Admin only middleware
export const adminOnly = async (req, res, next) => {
  if (req.userType !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin only.' });
  }
  next();
};
