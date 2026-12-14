
import express from 'express'
import { createTask,getTasks,updateTask,deleteTask } from '../controllers/taskController.js'
import authMiddleware from '../middleware/authMiddleware.js'

const router = express.Router()

// POST /api/tasks
router.post('/', authMiddleware, createTask)
// GET /api/tasks
router.get('/', authMiddleware, getTasks)
// PUT /api/tasks/:id
router.put('/:id', authMiddleware, updateTask)
// DELETE /api/tasks/:id
router.delete('/:id', authMiddleware, deleteTask)

export default router
