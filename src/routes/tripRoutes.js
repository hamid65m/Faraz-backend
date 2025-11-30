import express from 'express'
import {
  getTripsByType,
  getImageUrl,
  getTripById,
} from '../controllers/tripController.js'

const router = express.Router()

router.post('/get_trips_by_type', getTripsByType)

router.post('/get_trip_by_id', getTripById)

//This route has moved to adminRoutes.js
// router.post('/get_all_trips', getAllTrips)

router.get('/get_trip_image/:imageID', getImageUrl)

export default router
