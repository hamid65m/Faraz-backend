import { Schema, model } from 'mongoose'

const imageFileSchema = Schema(
  {
    imageName: {
      type: String,
      required: true,
      trim: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },
    trip: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: 'Trip',
    },
  },
  {
    timestamps: true,
  }
)

const ImageFile = model('ImageFile', imageFileSchema)

export default ImageFile
