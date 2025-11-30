import express from 'express'
import cors from 'cors'
import consola from 'consola'
import { PORT, DB } from './constants/index.js'
import bodyParser from 'body-parser'
import cookieParser from 'cookie-parser'
import mongoose from 'mongoose'
import allRoutes from './routes/index.js'

const { json, urlencoded } = bodyParser
const port = PORT || 6300
const app = express()

// Middleware

app.use(json())
app.use(urlencoded({ extended: true }))
app.use(cors({ origin: true, credentials: true }))
app.use(cookieParser())
app.use('/uploads', express.static('uploads'))
// app.use(express.static(__dirname))

// Routes

app.use('/api', allRoutes)

const main = async () => {
  try {
    mongoose.set('strictQuery', false)

    consola.info(`pid=${process.pid} time=${new Date().toISOString()}`)

    if (mongoose.connection.readyState !== 1) {
      mongoose.connection.once('open', () => {
        consola.success(
          `Database is connected. pid=${
            process.pid
          } time=${new Date().toISOString()}`
        )
      })
      await mongoose.connect(DB)
    } else {
      consola.info(
        `Mongoose already connected. pid=${
          process.pid
        } time=${new Date().toISOString()}`
      )
    }

    app.listen(port, () => {
      consola.success(`server is running on port: ${port}! pid=${process.pid}`)
    })
  } catch (err) {
    consola.error(`Unable to run the server ${err.message}`)
  }
}

main()

// const main = async () => {
//   try {
//     mongoose.set('strictQuery', true)
//     await mongoose.connect(DB)
//     consola.success('Database is connected.')

//     app.listen(port, () => {
//       consola.success(`server is running on port: ${port}!`)
//     })
//   } catch (err) {
//     consola.error(`Unable to run the server ${err.message}`)
//   }
// }

// main()
