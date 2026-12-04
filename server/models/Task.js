const { pool } = require('../config/db');

const Task = {
  async create({ projectId, title, description, status, priority, assignee, dueDate }) {
    const result = await pool.query(
      `INSERT INTO tasks (project_id, title, description, status, priority, assignee, due_date)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, project_id, title, description, status, priority, assignee, due_date, created_at, updated_at`,
      [projectId, title, description, status, priority, assignee, dueDate]
    );
    return result.rows[0];
  },

  async findByProject(projectId) {
    const result = await pool.query(
      `SELECT * FROM tasks WHERE project_id = $1
       ORDER BY 
         CASE status WHEN 'todo' THEN 1 WHEN 'in_progress' THEN 2 WHEN 'done' THEN 3 ELSE 4 END,
         updated_at DESC`,
      [projectId]
    );
    return result.rows;
  },

  async findById(id) {
    const result = await pool.query(
      `SELECT * FROM tasks WHERE id = $1`,
      [id]
    );
    return result.rows[0];
  },

  async update(id, { title, description, status, priority, assignee, dueDate }) {
    const result = await pool.query(
      `UPDATE tasks
       SET title = COALESCE($1, title),
           description = COALESCE($2, description),
           status = COALESCE($3, status),
           priority = COALESCE($4, priority),
           assignee = COALESCE($5, assignee),
           due_date = COALESCE($6, due_date),
           updated_at = NOW()
       WHERE id = $7
       RETURNING id, title, description, status, priority, assignee, due_date, updated_at`,
      [title, description, status, priority, assignee, dueDate, id]
    );
    return result.rows[0];
  },

  async delete(id) {
    const result = await pool.query(
      `DELETE FROM tasks WHERE id = $1 RETURNING id`,
      [id]
    );
    return result.rows[0];
  },

  async findByStatus(projectId, status) {
    const result = await pool.query(
      `SELECT * FROM tasks WHERE project_id = $1 AND status = $2 ORDER BY updated_at DESC`,
      [projectId, status]
    );
    return result.rows;
  },
};

module.exports = Task;