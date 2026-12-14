
import express from 'express'
import { registerUser,getUsers,loginUser } from '../controllers/authController.js'
import authMiddleware from '../middleware/authMiddleware.js'
import { getProfile } from '../controllers/authController.js'

const router = express.Router()

// POST /api/auth/register
router.post('/register', registerUser)
router.get('/users', getUsers)
router.post('/login', loginUser)
router.get('/profile', authMiddleware, getProfile)

export default router
