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
      if (decoded.userType === 'Admin') {
        return next()
      } else {
        console.log('user is no authorized.')
        res.status(401).json('access denied')
      }
    }
  })
}
