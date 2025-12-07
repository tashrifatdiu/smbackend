import TeamMember from '../models/TeamMember.js';
import jwt from 'jsonwebtoken';

// Get all team members
export const getAllTeamMembers = async (req, res) => {
  try {
    const { role, status, ward } = req.query;
    const filter = {};
    
    if (role) filter.role = role;
    if (status) filter.status = status;
    if (ward) filter.ward = ward;

    const members = await TeamMember.find(filter).select('-password').sort({ createdAt: -1 });
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single team member
export const getTeamMember = async (req, res) => {
  try {
    const member = await TeamMember.findById(req.params.id).select('-password');
    if (!member) {
      return res.status(404).json({ message: 'Team member not found' });
    }
    res.json(member);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create team member
export const createTeamMember = async (req, res) => {
  try {
    const { email } = req.body;
    
    const existingMember = await TeamMember.findOne({ email });
    if (existingMember) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const member = await TeamMember.create(req.body);
    const memberData = member.toObject();
    delete memberData.password;
    
    res.status(201).json(memberData);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update team member
export const updateTeamMember = async (req, res) => {
  try {
    const { password, ...updateData } = req.body;
    
    const member = await TeamMember.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');
    
    if (!member) {
      return res.status(404).json({ message: 'Team member not found' });
    }
    
    res.json(member);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete team member
export const deleteTeamMember = async (req, res) => {
  try {
    const member = await TeamMember.findByIdAndDelete(req.params.id);
    if (!member) {
      return res.status(404).json({ message: 'Team member not found' });
    }
    res.json({ message: 'Team member deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Team member login
export const teamMemberLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const member = await TeamMember.findOne({ email });
    if (!member) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    if (member.status !== 'active') {
      return res.status(403).json({ message: 'Account is not active' });
    }
    
    const isMatch = await member.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const token = jwt.sign(
      { id: member._id, role: member.role, type: 'team_member' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    const memberData = member.toObject();
    delete memberData.password;
    
    res.json({ token, member: memberData });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get team member profile (for logged in member)
export const getMyProfile = async (req, res) => {
  try {
    const member = await TeamMember.findById(req.user.id).select('-password');
    res.json(member);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
