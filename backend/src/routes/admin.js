const express = require("express")
const pool = require("../config/database")
const { authenticateToken, authorizeAdmin } = require("../middleware/auth")

const router = express.Router()

/**
 * @swagger
 * /api/v1/admin/users:
 *   get:
 *     summary: Get all users (Admin only)
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: All users retrieved
 */
router.get("/users", authenticateToken, authorizeAdmin, async (req, res) => {
  try {
    const result = await pool.query("SELECT id, email, name, role, created_at FROM users")
    res.json({ success: true, users: result.rows })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

/**
 * @swagger
 * /api/v1/admin/users/{id}:
 *   delete:
 *     summary: Delete user (Admin only)
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 */
router.delete("/users/:id", authenticateToken, authorizeAdmin, async (req, res) => {
  try {
    const result = await pool.query("DELETE FROM users WHERE id = $1 RETURNING id, email, name", [req.params.id])

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: "User not found" })
    }

    res.json({ success: true, message: "User deleted successfully", user: result.rows[0] })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

module.exports = router
