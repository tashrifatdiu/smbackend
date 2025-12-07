import Journal from '../models/Journal.js';

export const createJournal = async (req, res) => {
  try {
    const { title, content, excerpt } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const journal = await Journal.create({
      title,
      content,
      excerpt: excerpt || content.substring(0, 150)
    });

    res.status(201).json(journal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllJournals = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const journals = await Journal.find({ published: true })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Journal.countDocuments({ published: true });

    res.json({
      journals,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalJournals: total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getJournalById = async (req, res) => {
  try {
    const journal = await Journal.findById(req.params.id);

    if (!journal) {
      return res.status(404).json({ message: 'Journal not found' });
    }

    res.json(journal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateJournal = async (req, res) => {
  try {
    const { title, content, excerpt, published } = req.body;

    const journal = await Journal.findById(req.params.id);

    if (!journal) {
      return res.status(404).json({ message: 'Journal not found' });
    }

    journal.title = title || journal.title;
    journal.content = content || journal.content;
    journal.excerpt = excerpt || journal.excerpt;
    journal.published = published !== undefined ? published : journal.published;

    const updatedJournal = await journal.save();
    res.json(updatedJournal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteJournal = async (req, res) => {
  try {
    const journal = await Journal.findById(req.params.id);

    if (!journal) {
      return res.status(404).json({ message: 'Journal not found' });
    }

    await journal.deleteOne();
    res.json({ message: 'Journal deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
