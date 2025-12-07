import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const teamMemberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  phone: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['coordinator', 'ward_leader', 'volunteer', 'organizer'],
    required: true
  },
  position: {
    type: String,
    required: true
  },
  ward: {
    type: String,
    default: ''
  },
  image: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'suspended'],
    default: 'active'
  },
  verified: {
    type: Boolean,
    default: false
  },
  joinDate: {
    type: Date,
    default: Date.now
  },
  address: {
    type: String,
    default: ''
  },
  nid: {
    type: String,
    default: ''
  },
  emergencyContact: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// Hash password before saving
teamMemberSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
teamMemberSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model('TeamMember', teamMemberSchema);
