import multer, { MulterError } from 'multer'

import ImageFile from '../models/ImageFileModel.js'

import Trip from '../models/TripModel.js'

let imageName = '!empty-name!'
const upload = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'uploads')
    },
    filename: function (req, file, cb) {
      imageName = `${Date.now()}-${file.originalname}`
      cb(null, imageName)
    },
  }),
  limits: {
    fileSize: 10000000, // max file size 10MB = 10000000 bytes
  },
  fileFilter: async function (req, file, cb) {
    if (!file.originalname.match(/\.(jpeg|jpg|png)$/)) {
      /*
 
 var errorMessages = {
  LIMIT_PART_COUNT: 'Too many parts',
  LIMIT_FILE_SIZE: 'File too large',
  LIMIT_FILE_COUNT: 'Too many files',
  LIMIT_FIELD_KEY: 'Field name too long',
  LIMIT_FIELD_VALUE: 'Field value too long',
  LIMIT_FIELD_COUNT: 'Too many fields',
  LIMIT_UNEXPECTED_FILE: 'Unexpected field',
  MISSING_FIELD_NAME: 'Field name missing'
}

 */

      const ERROR_MESSAGE = 'Only upload files with JPG, JPEG, PNG format'
      const ERROR_CODE = 'LIMIT_UNEXPECTED_FILE'
      return cb(new MulterError(ERROR_CODE, ERROR_MESSAGE))
    }
    // const { tripID } = req.body
    // const trip = await Trip.findById(tripID)

    // if (trip.tripImage != null || undefined) {
    //   return cb(new MulterError('trip image already exist.'))
    // }

    cb(null, true) // continue with upload
  },
})

/*--------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------*/

export const uploadImageHandler = (req, res, next) => {
  upload.single('image')(req, res, async function (error) {
    if (error) {
      res.status(500).json(error)
    } else {
      try {
        const { title, tripID } = req.body
        const trip = await Trip.findById(tripID)
        const image = new ImageFile({
          imageName,
          title,
          trip: tripID,
        })
        trip.tripImage = image
        await image.save()
        await trip.save()
        res.json({ message: 'upload successful' })
      } catch (err) {
        console.log('erorr #2')
        console.log('erorr #2')

        res.status(500).json({ message: 'upload unsuccessful', err })
      }
    }
  })
}

/*--------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------*/

/*--------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------*/

// export async function parseRequest(req, res, next) {
//   try {
//     const { fields, files } = await parseFormData(req)
//     // console.log('upload fired???')
//     // console.log('req----->', req)
//     // console.log('req.body---->', req.body)

//     // console.log(fields)
//     // console.log(files)

//     return next()
//   } catch (error) {
//     res.status(500).json(error)
//   }
// }

/*--------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------*/

// export const uploadImage = upload.single('image')

// export const postUpload = async function (req, res) {
//   try {
//     const { title, tripID } = req.body
//     const trip = await Trip.findById(tripID)
//     const image = new ImageFile({
//       title,
//       trip: tripID,
//     })
//     trip.tripImage = image
//     await image.save()
//     await trip.save()
//     res.json({ message: 'upload successful' })
//   } catch (err) {
//     res.json({ message: 'upload unsuccessful', err })
//   }
// }

/*--------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------*/

// export const uploadImageHandler =async (req, res) => {
//   console.log(req.body)

//   res.json({ message: 'req recived' })
//   try {
//     console.log('here')
//     console.log(req.body)
//     const { title, tripID } = req.body
//     const trip = await Trip.findById(tripID)
//     console.log({ trip })
//     if (trip.tripImage) {
//       throw new Error('trip image already exist')
//     }
//     const image = new ImageFile({
//       title,
//       trip: tripID,
//     })
//     console.log({ image })
//     trip.tripImage = image
//     await image.save()
//     await trip.save()
//     res.json({ message: 'upload successful' })
//   } catch (err) {
//     res.json({ message: 'upload unsuccessful', err })
//   }
// }

/*--------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------*/

// export const errorHandeler = (error, req, res, next) => {
//   if (error) {
//     res.status(500).json(error)
//   }
// }
/*--------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------*/

// export const uploadImage = (req, res) => {
//   upload.single('image')(req, res, async function (err) {
//     console.log({ body: req.body })
//     console.log({ file: req.file })
//     if (err instanceof multer.MulterError) {
//       console.log(err)
//       res.status(400).json({ message: 'upload failed 1', err })
//     } else {
//       try {
//         console.log('inside upload')

//         const image = new ImageFile({
//           title: req.body.title,
//           // image: {
//           //   data: req.file.filename,
//           //   contentType: 'image/png',
//           // },
//         })
//         await image.save()
//       } catch (err) {
//         res.status(400).json({ message: 'upload failed 2', err })
//       }
//     }
//   })
// }
