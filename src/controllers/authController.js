import User from '../models/UserModel.js'
import jwt from 'jsonwebtoken'
import { SECRET } from '../constants/index.js'

// handle errors
const handleErrors = (err) => {
  console.log(err.message, err.code)
  let errors = { email: '', password: '' }

  // incorrect email
  if (err.message === 'incorrect email') {
    errors.email = 'That email is not registered'
  }

  // incorrect password
  if (err.message === 'incorrect password') {
    errors.password = 'That password is incorrect'
  }

  // duplicate email error
  if (err.code === 11000) {
    errors.email = 'This email is already registered'
    return errors
  }

  // validation errors
  if (err.message.includes('user validation failed')) {
    // console.log(err);
    Object.values(err.errors).forEach(({ properties }) => {
      // console.log(val);
      // console.log(properties);
      errors[properties.path] = properties.message
    })
  }

  return errors
}

//Creating JWT token

const maxAge = '1d'

const createToken = (id, userType) => {
  return jwt.sign({ id, userType }, SECRET, {
    expiresIn: maxAge,
  })
}

// controller actions

const signup = async (req, res) => {
  const { firstName, lastName, email, password } = req.body

  try {
    const user = await User.create({
      firstName,
      lastName,
      email,
      password,
      userType: 'regularUser',
    })
    const token = createToken(user._id, user.userType)
    res.cookie('jwt', token, {
      httpOnly: true,
      maxAge: 86400000,
    })
    res.status(201).json({ user: user._id })
  } catch (err) {
    const errors = handleErrors(err)
    res.status(400).json({ errors })
  }
}

const login = async (req, res) => {
  const { email, password } = req.body
  try {
    const user = await User.login(email, password)
    const token = createToken(user._id, user.userType)
    res.cookie('jwt', token, {
      httpOnly: true,
      maxAge: 86400000,
    })
    res.status(200).json({ user: user._id })
  } catch (err) {
    const errors = handleErrors(err)
    res.status(400).json({ errors })
  }
}

const logout = (req, res) => {
  res.clearCookie('jwt')
  res.status(200).json('user logged out')
}

//
//
//
// const token = req.cookies.jwt
// if (!token) {
//   return res.status(401).json('no token avilibile')
// }
// return jwt.verify(token, SECRET, (err, decoded) => {
//   if (err) {
//     return res.status(401).json('invaild token')
//   } else {
//     if (decoded.userType === 'Admin') {
//       return next()
//     } else {
//       res.status(401).json('access denied')
//     }
//   }
// })
//
//
//

const isLoggedIn = (req, res) => {
  const token = req.cookies.jwt
  if (!token) {
    return res.json({ isLoggedIn: false, userType: undefined })
  } else {
    return jwt.verify(token, SECRET, (err, decoded) => {
      if (err) {
        return res.json({ isLoggedIn: false, userType: undefined })
      }
      return res.json({ isLoggedIn: true, userType: decoded.userType })
    })
  }
}

export { signup, login, logout, isLoggedIn }
