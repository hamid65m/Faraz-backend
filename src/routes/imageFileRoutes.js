import express from 'express'
// import {
//   uploadImage,
//   errorHandeler,
//   postUpload,
// } from '../controllers/imageFileController'

import { uploadImageHandler } from '../controllers/imageFileController.js'

const router = express.Router()

// router.post('/upload', uploadImage, postUpload, errorHandeler)
router.post('/upload', uploadImageHandler)

export default router
