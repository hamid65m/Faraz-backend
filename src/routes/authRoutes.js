import express from 'express'
import {
  signup,
  login,
  logout,
  isLoggedIn,
} from '../controllers/authController.js'

const router = express.Router()

router.post('/sign_up', signup)
router.post('/login', login)
router.get('/logout', logout)
router.get('/is_logged_in', isLoggedIn)

export default router
