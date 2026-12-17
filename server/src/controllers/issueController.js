
const Issue = require('../models/Issue');

// Create a new campus issue
const createIssue = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      location,
      severity
    } = req.body;

    if (!title || !description || !category || !location || !severity) {
      return res.status(400).json({
        message: 'Please provide all required fields'
      });
    }

    // Check for an existing unresolved issue
    const existingIssue = await Issue.findOne({
      category,
      location: { $regex: `^${location.trim()}$`, $options: 'i' },
      status: { $in: ['Pending', 'Assigned', 'In Progress', 'Reopened'] }
    });

    if (existingIssue) {
      return res.status(409).json({
        message: 'A similar unresolved issue already exists at this location.',
        duplicate: true,
        existingIssue
      });
    }

    const issue = await Issue.create({
      title,
      description,
      category,
      location,
      severity,
      reportedBy: req.user.id
    });

    res.status(201).json({
      message: 'Issue reported successfully',
      issue
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get issues
const getIssues = async (req, res) => {
  try {
    const filter =
      req.user.role === 'student'
        ? { reportedBy: req.user.id }
        : {};

    const issues = await Issue.find(filter)
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: 'Issues retrieved successfully',
      count: issues.length,
      issues
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Update issue status
const updateIssue = async (req, res) => {
  try {
    if (!['admin', 'maintenance'].includes(req.user.role)) {
      return res.status(403).json({
        message: 'You are not authorized to update issues'
      });
    }

    const { status } = req.body;

    const allowedStatuses = [
      'Pending',
      'Assigned',
      'In Progress',
      'Resolved',
      'Reopened'
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: 'Invalid issue status'
      });
    }

    const issue = await Issue.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!issue) {
      return res.status(404).json({
        message: 'Issue not found'
      });
    }

    res.status(200).json({
      message: 'Issue updated successfully',
      issue
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = { createIssue, getIssues, updateIssue };
