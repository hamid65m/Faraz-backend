import { Schema, model } from 'mongoose'

const tripSchema = new Schema(
  //tripTitle,tripDescription,tripLeader,tripCpasity,tripDifficultyLevel,tripPrice,tripDuration,tripStartDate,tripRequiredItems
  {
    tripTitle: {
      type: String,
      required: [true, 'Please enter a title'],
    },
    tripDescription: {
      type: String,
      required: [true, 'Please enter a description'],
    },
    tripImage: {
      type: Schema.Types.ObjectId,
      ref: 'ImageFile',
    },
    tripLeader: {
      type: String,
      required: [true, 'Please enter a leader name'],
    },
    tripCapacity: {
      type: Number,
      required: [true, 'Please enter the cpacity'],
    },
    tripRemainingCapacity: { type: Number },
    tripDifficultyLevel: {
      type: Number,
      required: [true, 'Please enter a difficulty level 1 to 5'],
    },
    tripPrice: { type: Number, required: [true, 'Please enter the price'] },
    tripDuration: { type: Number, required: [true, 'Please enter a duration'] },
    tripType: {
      type: String,
      enum: ['trekking', 'familyTour', 'biking'],
      required: [true, 'Please enter a trip type'],
    },

    tripStartDate: {
      year: { type: String, required: [true, 'Please enter the year'] },
      month: { type: String, required: [true, 'Please enter the month'] },
      day: { type: String, required: [true, 'Please enter the day'] },
    },
    tripRequiredItems: {
      type: [
        {
          item: {
            type: String,
          },
        },
      ],
      required: [true, 'Please enter required items'],
    },
    tripAtendees: {
      type: [
        {
          userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
          },
        },
      ],
    },
  },
  {
    timestamps: true,
  }
)

tripSchema.pre('save', function (next) {
  if (this.isNew && this.tripRemainingCapacity === undefined) {
    this.tripRemainingCapacity = this.tripCapacity
  }
  next()
})

const Trip = model('Trip', tripSchema)

export default Trip
