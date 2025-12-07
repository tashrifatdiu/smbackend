import Notice from '../models/Notice.js';

// Get all notices
export const getAllNotices = async (req, res) => {
  try {
    const { status, priority, targetAudience } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (targetAudience) filter.targetAudience = targetAudience;

    const notices = await Notice.find(filter)
      .populate('createdBy', 'username email')
      .sort({ createdAt: -1 });
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get published notices (public)
export const getPublishedNotices = async (req, res) => {
  try {
    const notices = await Notice.find({ 
      status: 'published',
      $or: [
        { expiryDate: { $exists: false } },
        { expiryDate: { $gte: new Date() } }
      ]
    })
    .populate('createdBy', 'username')
    .sort({ publishDate: -1 });
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single notice
export const getNotice = async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id).populate('createdBy', 'username email');
    if (!notice) {
      return res.status(404).json({ message: 'Notice not found' });
    }
    res.json(notice);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create notice
export const createNotice = async (req, res) => {
  try {
    const noticeData = {
      ...req.body,
      createdBy: req.user.id
    };
    
    const notice = await Notice.create(noticeData);
    const populatedNotice = await Notice.findById(notice._id).populate('createdBy', 'username email');
    
    res.status(201).json(populatedNotice);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update notice
export const updateNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('createdBy', 'username email');
    
    if (!notice) {
      return res.status(404).json({ message: 'Notice not found' });
    }
    
    res.json(notice);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete notice
export const deleteNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndDelete(req.params.id);
    if (!notice) {
      return res.status(404).json({ message: 'Notice not found' });
    }
    res.json({ message: 'Notice deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
