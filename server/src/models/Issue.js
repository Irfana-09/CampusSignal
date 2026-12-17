
const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    category: {
      type: String,
      enum: [
        'Electrical',
        'Water',
        'Sanitation',
        'Classroom',
        'Laboratory',
        'Infrastructure',
        'Network',
        'Safety'
      ],
      required: true
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    severity: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      required: true
    },

    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    status: {
      type: String,
      enum: ['Pending', 'Assigned', 'In Progress', 'Resolved', 'Reopened'],
      default: 'Pending'
    }
  },
  {
    timestamps: true
  }
);

const Issue = mongoose.model('Issue', issueSchema);

module.exports = Issue;
