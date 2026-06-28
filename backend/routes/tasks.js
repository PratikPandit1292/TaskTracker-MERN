const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const authMiddleware = require('../middleware/authMiddleware');

// Validate ObjectId middleware
const validateId = (req, res, next) => {
  const mongoose = require('mongoose');
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid task ID' });
  }
  next();
};

// GET /api/tasks — get all tasks with optional filter & sort
router.get('/', authMiddleware,async (req, res) => {
  try {
    const { status, priority, sort = 'createdAt', order = 'desc', search } = req.query;

    const filter = {};
    if (status && status !== 'all') filter.status = status;
    if (priority && priority !== 'all') filter.priority = priority;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const sortDir = order === 'asc' ? 1 : -1;
    const allowedSorts = ['createdAt', 'updatedAt', 'priority', 'dueDate', 'title'];
    const sortField = allowedSorts.includes(sort) ? sort : 'createdAt';

    const tasks = await Task.find({
  ...filter,
  user: req.user._id,
}).sort({
  [sortField]: sortDir,
});

    const stats = {
      total: await Task.countDocuments({user: req.user._id,}),
      todo: await Task.countDocuments({ user: req.user._id, status: 'todo' }),
      inProgress: await Task.countDocuments({ user: req.user._id, status: 'in-progress' }),
      done: await Task.countDocuments({ user: req.user._id, status: 'done' })
    };

    res.json({ tasks, stats });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tasks', message: err.message });
  }
});

// GET /api/tasks/:id — get single task
router.get('/:id', authMiddleware, validateId, async (req, res) => {
  try {
    const task = await Task.findOne({
  _id: req.params.id,
  user: req.user._id,
});
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch task', message: err.message });
  }
});

// POST /api/tasks — create task
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, description, status, priority, dueDate, tags } = req.body;

    if (!title || title.trim().length < 2) {
      return res.status(400).json({ error: 'Title must be at least 2 characters' });
    }

    const task = new Task({
  user: req.user._id,
  title,
  description,
  status,
  priority,
  dueDate,
  tags,
});
    const saved = await task.save();
    res.status(201).json(saved);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ error: 'Validation failed', errors });
    }
    res.status(500).json({ error: 'Failed to create task', message: err.message });
  }
});

// PUT /api/tasks/:id — full update
router.put('/:id', authMiddleware, validateId, async (req, res) => {
  try {
    const { title, description, status, priority, dueDate, tags } = req.body;

    if (!title || title.trim().length < 2) {
      return res.status(400).json({ error: 'Title must be at least 2 characters' });
    }

    const task = await Task.findOneAndUpdate(
  {
    _id: req.params.id,
    user: req.user._id,
  },
  {
    title,
    description,
    status,
    priority,
    dueDate,
    tags,
  },
  {
    new: true,
    runValidators: true,
  }
);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ error: 'Validation failed', errors });
    }
    res.status(500).json({ error: 'Failed to update task', message: err.message });
  }
});

// PATCH /api/tasks/:id/status — quick status update
router.patch('/:id/status', authMiddleware, validateId, async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['todo', 'in-progress', 'done'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }
    const task = await Task.findOneAndUpdate(
  {
    _id: req.params.id,
    user: req.user._id,
  },
  {
    status,
  },
  {
    new: true,
  }
);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update status', message: err.message });
  }
});

// DELETE /api/tasks/:id
router.delete('/:id', authMiddleware, validateId, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
  _id: req.params.id,
  user: req.user._id,
});
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted successfully', id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete task', message: err.message });
  }
});

module.exports = router;
