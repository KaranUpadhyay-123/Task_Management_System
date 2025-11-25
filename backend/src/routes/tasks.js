const express = require("express")
const pool = require("../config/database")
const { authenticateToken } = require("../middleware/auth")
const { validateTask } = require("../middleware/validation")

const router = express.Router()

/**
 * @swagger
 * /api/v1/tasks:
 *   get:
 *     summary: Get all tasks for authenticated user
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Tasks retrieved successfully
 */
router.get("/", authenticateToken, async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC", [req.userId])
    res.json({ success: true, tasks: result.rows })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   get:
 *     summary: Get task by ID
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Task retrieved successfully
 */
router.get("/:id", authenticateToken, async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM tasks WHERE id = $1 AND user_id = $2", [req.params.id, req.userId])

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: "Task not found" })
    }

    res.json({ success: true, task: result.rows[0] })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

/**
 * @swagger
 * /api/v1/tasks:
 *   post:
 *     summary: Create a new task
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               priority: { type: string }
 */
router.post("/", authenticateToken, validateTask, async (req, res) => {
  try {
    const { title, description, priority } = req.body

    const result = await pool.query(
      "INSERT INTO tasks (user_id, title, description, priority) VALUES ($1, $2, $3, $4) RETURNING *",
      [req.userId, title, description || "", priority || "medium"],
    )

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task: result.rows[0],
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   put:
 *     summary: Update task
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 */
router.put("/:id", authenticateToken, validateTask, async (req, res) => {
  try {
    const { title, description, priority, status } = req.body

    const result = await pool.query(
      "UPDATE tasks SET title = $1, description = $2, priority = $3, status = $4, updated_at = CURRENT_TIMESTAMP WHERE id = $5 AND user_id = $6 RETURNING *",
      [title, description, priority, status, req.params.id, req.userId],
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: "Task not found" })
    }

    res.json({
      success: true,
      message: "Task updated successfully",
      task: result.rows[0],
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   delete:
 *     summary: Delete task
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 */
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    const result = await pool.query("DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING *", [
      req.params.id,
      req.userId,
    ])

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: "Task not found" })
    }

    res.json({
      success: true,
      message: "Task deleted successfully",
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

module.exports = router
