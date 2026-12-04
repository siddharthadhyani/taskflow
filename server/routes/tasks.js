const express = require('express');
const { body, param } = require('express-validator');
const Task = require('../models/Task');
const Project = require('../models/Project');

const router = express.Router();

// Ensure task belongs to user's project
async function authorizeProject(req, res, next) {
  try {
    const project = await Project.findById(req.body.projectId || req.params.projectId, req.user.userId);
    if (!project) {
      return res.status(403).json({ error: 'Access denied' });
    }
    req.project = project;
    next();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET /api/tasks?projectId=:id
router.get('/', async (req, res) => {
  try {
    const { projectId } = req.query;
    if (!projectId) {
      return res.status(400).json({ error: 'projectId is required' });
    }
    const tasks = await Task.findByProject(projectId);
    res.json({ tasks });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/tasks
router.post(
  '/',
  [
    body('projectId').isInt().withMessage('Valid projectId is required'),
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').optional().trim(),
    body('status').optional().isIn(['todo', 'in_progress', 'done']),
    body('priority').optional().isIn(['low', 'medium', 'high']),
    body('assignee').optional().trim(),
    body('dueDate').optional().isISO8601(),
  ],
  async (req, res) => {
    try {
      const task = await Task.create({
        projectId: req.body.projectId,
        title: req.body.title,
        description: req.body.description,
        status: req.body.status || 'todo',
        priority: req.body.priority || 'medium',
        assignee: req.body.assignee,
        dueDate: req.body.dueDate,
      });
      res.status(201).json({ task });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// PATCH /api/tasks/:id
router.patch(
  '/:id',
  [
    param('id').isInt().withMessage('Invalid task id'),
    body('title').optional().trim().notEmpty(),
    body('description').optional().trim(),
    body('status').optional().isIn(['todo', 'in_progress', 'done']),
    body('priority').optional().isIn(['low', 'medium', 'high']),
    body('assignee').optional().trim(),
    body('dueDate').optional().isISO8601(),
  ],
  async (req, res) => {
    try {
      const task = await Task.update(req.params.id, req.body);
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }
      res.json({ task });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// DELETE /api/tasks/:id
router.delete(
  '/:id',
  [param('id').isInt().withMessage('Invalid task id')],
  async (req, res) => {
    try {
      const deleted = await Task.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Task not found' });
      }
      res.json({ message: 'Task deleted' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

module.exports = router;