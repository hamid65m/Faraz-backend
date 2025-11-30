import jwt from 'jsonwebtoken'
import { SECRET } from '../constants/index.js'

export default (req, res, next) => {
  const token = req.cookies.jwt

  if (!token) {
    return res.status(401).json('no token avilibile')
  }
  return jwt.verify(token, SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json('invaild token')
    } else {
      const userID = decoded.id
      req.user = { userID }

      return next()
    }
  })
}
