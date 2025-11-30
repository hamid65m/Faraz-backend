import Trip from '../models/TripModel.js'
import ImageFile from '../models/ImageFileModel.js'
import User from '../models/UserModel.js'
import { ObjectId } from 'mongodb'

//const handleErrors = (err) => {}

const addTrip = async (req, res) => {
  if (
    !req.body.tripTitle ||
    !req.body.tripDescription ||
    !req.body.tripLeader ||
    !req.body.tripCapacity ||
    !req.body.tripDifficultyLevel ||
    !req.body.tripPrice ||
    !req.body.tripDuration ||
    !req.body.tripStartDate ||
    !req.body.tripType ||
    !req.body.tripRequiredItems
  ) {
    return res.status(400).json({ message: 'All fields are required' })
  }

  const {
    tripTitle,
    tripDescription,
    tripLeader,
    tripCapacity,
    tripDifficultyLevel,
    tripPrice,
    tripDuration,
    tripStartDate,
    tripType,
    tripRequiredItems,
  } = req.body
  try {
    const trip = await Trip.create({
      tripTitle,
      tripDescription,
      tripLeader,
      tripCapacity,
      tripDifficultyLevel,
      tripPrice,
      tripDuration,
      tripStartDate,
      tripType,
      tripRequiredItems,
    })
    res.status(201).json({ trip })
  } catch (err) {
    console.log(err)
    let errors = []
    if (err.errors && Array.isArray(err.errors)) {
      Object.values(err.errors).forEach((item, index) => {
        errors = [
          ...errors,
          { errorfiled: item.path, errorCode: item.reason.code },
        ]
        console.table(errors)
      })
      res.status(400).json({ errors })
    } else {
      res.status(400).json(err.message)
    }
  }
}
const deleteTrip = async (req, res) => {
  if (!req.body.id) {
    return res.status(400).json({ message: 'ID is required' })
  }
  const { id } = req.body
  console.log(id)
  try {
    const deleted = await Trip.findOneAndDelete({ _id: id })
    // delete trip from all users tripsAttended
    await User.updateMany(
      {
        tripsAttended: ObjectId(id),
      },
      { $pull: { tripsAttended: ObjectId(id) } }
    )
    res.status(200).json({ deleted })
  } catch (err) {
    res.status(400).json(err.message)
  }
}
const editTrip = async (req, res) => {
  console.log('updateTrip Called!', req.body)
  const { id, updateValue } = req.body
  if (!id || !updateValue) {
    return res.status(400).json({ message: 'ID and updateValue are required' })
  }

  if (updateValue.tripCapacity) {
    const preUpdateTrip = await Trip.findById(id)

    const preUpdateTripCapacity = preUpdateTrip.tripCapacity

    const deltaCapacity = updateValue.tripCapacity - preUpdateTripCapacity

    if (deltaCapacity >= 0) {
      updateValue.tripRemainingCapacity =
        preUpdateTrip.tripRemainingCapacity + deltaCapacity
    } else if (preUpdateTrip.tripRemainingCapacity + deltaCapacity >= 0) {
      updateValue.tripRemainingCapacity =
        preUpdateTrip.tripRemainingCapacity + deltaCapacity
    } else {
      console.log('tripCapacity update exceeds remaining capacity')
      return res
        .status(400)
        .json({ message: 'tripCapacity update exceeds remaining capacity' })
    }
  }

  try {
    const updatedRecord = await Trip.findOneAndUpdate(
      { _id: id },
      { ...updateValue },
      { returnDocument: 'after' }
    )
    res.status(200).json(updatedRecord)
  } catch (err) {
    res.status(400).json(err.message)
  }
}

const getAllTrips = async (req, res) => {
  try {
    const allTrips = await Trip.find({})
    if (allTrips) {
      res.status(200).json(allTrips)
    } else {
      throw new Error('There are NO trips in the Database.')
    }
  } catch (err) {
    res.status(400).json(err.message)
  }
}

const getTripsByType = async (req, res) => {
  const { tripType } = req.body
  try {
    const tripsByType = await Trip.find({ tripType })
    if (tripsByType) {
      res.status(200).json(tripsByType)
    } else {
      throw new Error('There are NO trips in the Database.')
    }
  } catch (err) {
    res.status(400).json(err.message)
  }
}

const getTripById = async (req, res) => {
  const { tripID } = req.body
  try {
    const trip = await Trip.findById(tripID)
    if (trip) {
      res.status(200).json(trip)
    } else {
      throw new Error('No trips found in ')
    }
  } catch (err) {
    res.status(400).json(err.message)
  }
}

// const registerTrip = async (req, res) => {
//   const { tripID, userID } = req.body
//   try {
//     const trip = await Trip.findById(tripID)
//     if (!trip) {
//       return res.status(404).json({ message: 'Trip not found' })
//     }
//     const user = trip.tripAtendees.find((user) => user.userId === userID)
//     if (user) {
//       return res.status(400).json({ message: 'User already registered' })
//     }
//     trip.tripAtendees.push({ userID })
//     await trip.save()
//     const userRecord = await User.findById(userID)
//     if (!userRecord) {
//       return res.status(404).json({ message: 'User not found' })
//     }
//     userRecord.tripsAttended.push(tripID)

//     res.status(200).json({ message: 'User registered successfully' })
//   } catch (err) {
//     res.status(400).json(err.message)
//   }
// }

const getImageUrl = async (req, res) => {
  const imageID = req.params.imageID
  try {
    const image = await ImageFile.findById(imageID)
    if (!image) {
      return res.status(404).send('Image not found')
    }
    const imageName = image.imageName
    const url = `http://localhost:6400/uploads/${imageName}`
    res.json({ url })
  } catch (error) {
    console.log(error)
  }
}

export {
  addTrip,
  deleteTrip,
  editTrip,
  getAllTrips,
  getTripsByType,
  getImageUrl,
  getTripById,
  // registerTrip,
}
