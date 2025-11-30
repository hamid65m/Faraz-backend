import express from 'express'
import authRoutes from './authRoutes.js'
import checkAuthentication from '../middelwares/checkAuthentication.js'
import checkAuthorization from '../middelwares/checkAuthorization.js'
import userRoutes from './userRoutes.js'
import tripRoutes from './tripRoutes.js'
import adminRoutes from './adminRoutes.js'
import imageFileRoutes from './imageFileRoutes.js'

const router = express.Router()
router.use('/auth', authRoutes)
router.use('/admin', checkAuthentication, checkAuthorization, adminRoutes)
router.use('/trip', checkAuthentication, tripRoutes)
router.use('/user', checkAuthentication, userRoutes)
router.use(
  '/trip-image',
  checkAuthentication,
  checkAuthorization,
  imageFileRoutes
)

export default router
