import express from 'express'
import {
  addTrip,
  deleteTrip,
  editTrip,
  getAllTrips,
  getTripsByType,
} from '../controllers/tripController.js'
import { deleteUser } from '../controllers/userController.js'

const router = express.Router()

router.post('/add_trip', addTrip)
router.delete('/delete_trip', deleteTrip)
router.patch('/edit_trip', editTrip)
router.get('/get_all_trips', getAllTrips)
router.post('/get_trips_by_type', getTripsByType)
router.delete('/delete_user', deleteUser)

export default router
