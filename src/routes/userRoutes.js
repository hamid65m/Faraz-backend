import express from 'express'

import {
  getAllUsersInfo,
  getUserInfo,
  promoteToPaidUser,
  registerTrip,
  sendFriendRequest,
  friendRequestResponse,
} from '../controllers/userController.js'

const router = express.Router()
// change - to _ in the route names to follow RESTful conventions
router.get('/get-all-users', getAllUsersInfo)
router.post('/get-user-info', getUserInfo)
router.patch('/promote', promoteToPaidUser)
router.post('/register-trip', registerTrip)
router.post('/send-friend-request', sendFriendRequest)
router.post('/friend-request-response', friendRequestResponse)
//this route has moved to adminRoutes.js
// router.delete('/delete-user', deleteUser)

export default router
