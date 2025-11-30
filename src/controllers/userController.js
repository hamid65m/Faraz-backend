import User from '../models/UserModel.js'
import Trip from '../models/TripModel.js'
import { ObjectId } from 'mongodb'

const getAllUsersInfo = async (req, res) => {
  try {
    const allMembers = await User.find({}, { password: 0 })
    if (allMembers) {
      res.status(200).json(allMembers)
    } else throw new Error('there are NO members in database')
  } catch (err) {
    res.status(400).json(err.message)
  }
}

const getUserInfo = async (req, res) => {
  try {
    const { userID } = req.body
    const result = await User.findById(userID).select(
      'firstName lastName email userType tripsAttended inBox friendList'
    )
    res.status(200).json(result)
  } catch (err) {
    res.status(400).json(err.message)
  }
}

// const getAllFriendsInfo = async (req, res) => {
//   try {
//     const { userID } = req.body
//     // console.log({ userID })
//     // Find the user and populate the friendList.friend field
//     const user = await User.findById(userID).populate({
//       path: 'friendList.friend',
//       select: 'firstName lastName email -_id', // Exclude password field
//     })

//     if (!user) {
//       return res.status(404).json({ message: 'User not found' })
//     }
//     // console.log(user)
//     // Extract the populated friend info array
//     const friends = user.friendList.map((item) => item.friend)
//     console.log(friends)

//     res.status(200).json(friends)
//   } catch (err) {
//     res.status(400).json({ message: err.message })
//   }
// }

const promoteToPaidUser = async (req, res) => {
  try {
    const { userID } = req.body
    const user = await User.findOneAndUpdate(
      { _id: userID },
      { userType: 'paidUser' },
      { returnDocument: 'after' }
    )

    res.status(200).json(user)
  } catch (err) {
    res.status(400).json(err.message)
  }
}

const registerTrip = async (req, res) => {
  try {
    const { tripID, userID, registerCount } = req.body

    const user = await User.findById(userID)

    const trip = await Trip.findById(tripID)

    const newTripRemainingCapacity =
      +trip.tripRemainingCapacity - +registerCount

    const isAlreadyRegistered = user.tripsAttended.some(
      (trip) => trip._id.toString() === tripID
    )

    if (newTripRemainingCapacity < 0) {
      throw Error('Not enough capacity')
    } else if (isAlreadyRegistered) {
      throw Error('Trip already registerd')
    } else {
      trip.tripRemainingCapacity = newTripRemainingCapacity
      trip.tripAtendees.push({ userId: userID })
      const newTrip = await Trip.findByIdAndUpdate(
        { _id: tripID },
        {
          tripRemainingCapacity: newTripRemainingCapacity,
          tripAtendees: trip.tripAtendees,
        },
        { returnDocument: 'after' }
      )
      // const user = await User.findById(userID)
      // user.tripsAttended.push(newTrip)
      // await user.save()
      const user = await User.findOneAndUpdate(
        { _id: userID },
        { $push: { tripsAttended: newTrip } },
        { returnDocument: 'after', projection: { password: 0 } }
      )
      res.status(200).json(user)
    }
  } catch (err) {
    res.status(400).json(err.message)
  }
}

const sendFriendRequest = async (req, res) => {
  try {
    const { userID, email } = req.body
    const requestedUser = await User.findOne({ email })
    const senderUser = await User.findById(userID)

    if (!requestedUser) {
      throw new Error('invalid email address.')
    }

    if (requestedUser.inBox.requests.length > 0) {
      const requestExist = requestedUser.inBox.requests.find(
        (item) => item.sender._id == userID
      )

      if (requestExist) {
        throw new Error('request already sent.')
      }
    }
    senderUser.friendList.forEach((item) => {
      if (item._id.equals(requestedUser._id)) {
        throw new Error('friend already exists.')
      }
    })
    // requestedUser.inBox.requests.push(request)
    await User.updateOne(
      { email },
      {
        $push: { 'inBox.requests': { sender: senderUser } },
      }
    )
    res.status(200).json({ status: 'success' })
  } catch (err) {
    res.status(400).json(err.message)
  }
}

const friendRequestResponse = async (req, res) => {
  try {
    const { senderUserID, receiverUserID, requestStatus } = req.body
    const sender = await User.findById(senderUserID)
    const receiver = await User.findById(receiverUserID)

    if (requestStatus === 'accepted') {
      const senderFriend = sender.friendList.find(
        (item) => item._id == receiverUserID
      )
      console.log('sender friend')
      console.log(senderFriend)

      if (senderFriend == null || undefined) {
        await User.updateOne(
          { _id: senderUserID },
          {
            $push: { friendList: receiver },
          }
        )
        // sender.friendList.push(receiver)
      } else {
        console.log('friend already exist in sender.')
      }
      const receiverFriend = receiver.friendList.find(
        (item) => item._id == senderUserID
      )
      if (receiverFriend == null || undefined) {
        await User.updateOne(
          { _id: receiverUserID },
          { $push: { friendList: sender } }
        )
        // receiver.friendList.push(sender)
      } else {
        console.log('friend already exist in receiver.')
      }

      await User.updateOne(
        { _id: receiverUserID },
        { $pull: { 'inBox.requests': { sender: senderUserID } } }
      )
      // receiver.inBox.requests.pull({ _id: requestID })

      // await sender.save()
      // await receiver.save()

      // const updatedUser = await User.updateOne(
      //   { _id: receiverUserID },
      //   {
      //     $unset: {
      //       inBox: {
      //         requests: { sender: { _id: requestID } },
      //       },
      //     },
      //   }
      // )

      res.status(200).json({ message: 'Friend Added' })
    } else if (requestStatus === 'rejected') {
      await User.updateOne(
        { _id: receiverUserID },
        { $pull: { 'inBox.requests': { sender: senderUserID } } }
      )

      // const updatedUser = await User.updateOne(
      //   { _id: receiverUserID },
      //   {
      //     $unset: {
      //       inBox: {
      //         requests: { sender: { _id: requestID } },
      //       },
      //     },
      //   },
      //   {
      //     returnDocument: 'after',
      //   }
      // )

      res.status(200).json({ message: 'Friend Rejected' })
    } else {
      throw new Error('not correct requestStatus')
    }
  } catch (err) {
    res.status(400).json(err.mssage)
  }
}

const deleteUser = async (req, res) => {
  console.log('test')
  try {
    const { id } = req.body
    const deletedUser = await User.findOneAndDelete({ _id: id })
    // delete user from other users friendList
    const friendToRemove = ObjectId(id)
    await User.updateMany(
      { 'friendList._id': friendToRemove },
      { $pull: { friendList: { _id: friendToRemove } } }
    )
    // delete user from trip attendees
    await Trip.updateMany(
      { 'tripAtendees.userId': friendToRemove },
      { $pull: { tripAtendees: { userId: friendToRemove } } }
    )
    res.status(200).json(deletedUser)
  } catch (err) {
    console.log(err)
    res.res(400).json(err.message)
  }
}

// const getAllRegisteredTrips = async (req, res) => {
//   console.log('end point getAllRegisteredTrips hit.')
//   try {
//     const { userID } = req.body
//     const user = await User.findById(userID).populate('tripsAttended')
//     if (user) {
//       res.status(200).json(user.tripsAttended)
//     } else {
//       throw new Error('User not found')
//     }
//   } catch (err) {
//     res.status(400).json(err.message)
//   }
// }

export {
  deleteUser,
  getAllUsersInfo,
  getUserInfo,
  promoteToPaidUser,
  registerTrip,
  sendFriendRequest,
  friendRequestResponse,
}
