const { pool } = require('../config/db');

const Project = {
  async create({ userId, name, description, color }) {
    const result = await pool.query(
      `INSERT INTO projects (user_id, name, description, color)
       VALUES ($1, $2, $3, $4)
       RETURNING id, user_id, name, description, color, created_at, updated_at`,
      [userId, name, description, color]
    );
    return result.rows[0];
  },

  async findByUser(userId) {
    const result = await pool.query(
      `SELECT p.*, COUNT(t.id) AS task_count
       FROM projects p
       LEFT JOIN tasks t ON t.project_id = p.id
       WHERE p.user_id = $1
       GROUP BY p.id
       ORDER BY p.updated_at DESC`,
      [userId]
    );
    return result.rows;
  },

  async findById(id, userId) {
    const result = await pool.query(
      `SELECT * FROM projects WHERE id = $1 AND user_id = $2`,
      [id, userId]
    );
    return result.rows[0];
  },

  async update(id, userId, { name, description, color }) {
    const result = await pool.query(
      `UPDATE projects
       SET name = COALESCE($1, name),
           description = COALESCE($2, description),
           color = COALESCE($3, color),
           updated_at = NOW()
       WHERE id = $4 AND user_id = $5
       RETURNING id, name, description, color, updated_at`,
      [name, description, color, id, userId]
    );
    return result.rows[0];
  },

  async delete(id, userId) {
    const result = await pool.query(
      `DELETE FROM projects WHERE id = $1 AND user_id = $2 RETURNING id`,
      [id, userId]
    );
    return result.rows[0];
  },
};

module.exports = Project;