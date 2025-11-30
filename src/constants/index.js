import { config } from 'dotenv'

config()

export const PORT = process.env.APP_PORT || process.env.PORT
export const DB = process.env.DB_CONNECTION_STRING
export const SECRET = process.env.SECRET
