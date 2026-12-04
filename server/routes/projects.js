const express = require('express');
const { body, param } = require('express-validator');
const { authenticate } = require('../middleware/auth');
const Project = require('../models/Project');

const router = express.Router();

// GET /api/projects
router.get('/', authenticate, async (req, res) => {
  try {
    const projects = await Project.findByUser(req.user.userId);
    res.json({ projects });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/projects
router.post(
  '/',
  authenticate,
  [
    body('name').trim().notEmpty().withMessage('Project name is required'),
    body('description').optional().trim(),
    body('color').optional().isIn([
      '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899',
    ]).withMessage('Invalid color'),
  ],
  async (req, res) => {
    try {
      const project = await Project.create({
        userId: req.user.userId,
        name: req.body.name,
        description: req.body.description,
        color: req.body.color,
      });
      res.status(201).json({ project });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// GET /api/projects/:id
router.get(
  '/:id',
  authenticate,
  [param('id').isInt().withMessage('Invalid project id')],
  async (req, res) => {
    try {
      const project = await Project.findById(req.params.id, req.user.userId);
      if (!project) {
        return res.status(404).json({ error: 'Project not found' });
      }
      res.json({ project });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// PATCH /api/projects/:id
router.patch(
  '/:id',
  authenticate,
  [
    param('id').isInt().withMessage('Invalid project id'),
    body('name').optional().trim().notEmpty(),
    body('description').optional().trim(),
    body('color').optional().isIn([
      '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899',
    ]),
  ],
  async (req, res) => {
    try {
      const project = await Project.update(
        req.params.id,
        req.user.userId,
        req.body
      );
      if (!project) {
        return res.status(404).json({ error: 'Project not found' });
      }
      res.json({ project });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// DELETE /api/projects/:id
router.delete(
  '/:id',
  authenticate,
  [param('id').isInt().withMessage('Invalid project id')],
  async (req, res) => {
    try {
      const deleted = await Project.delete(req.params.id, req.user.userId);
      if (!deleted) {
        return res.status(404).json({ error: 'Project not found' });
      }
      res.json({ message: 'Project deleted' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

module.exports = router;