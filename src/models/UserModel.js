import { Schema, model } from 'mongoose'
import isEmail from 'validator/lib/isEmail.js'
import bcryptjs from 'bcryptjs'

const userSchema = new Schema(
  {
    firstName: {
      type: String,
      required: [true, 'Please enter your First Name'],
    },
    lastName: {
      type: String,
      required: [true, 'Please enter your Last Name'],
    },
    email: {
      type: String,
      required: [true, 'Please enter an email'],
      unique: true,
      lowercase: true,
      validate: [isEmail, 'Please enter a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Please enter a password'],
      minlength: [6, 'Minimum password length is 6 characters'],
    },
    userType: {
      type: String,
      required: [true, 'Please specify user type'],
      default: 'regularUser',
    },

    tripsAttended: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Trip',
      },
    ],
    inBox: {
      requests: [
        {
          sender: {
            type: Schema.Types.ObjectId,
            ref: 'User',
          },
        },
      ],
    },
    friendList: [
      {
        friend: {
          type: Schema.Types.ObjectId,
          ref: 'User',
        },
      },
    ],
  },
  { timestamps: true }
)

// fire a function before doc saved to db
userSchema.pre('save', async function (next) {
  console.log(this.password)
  const salt = await bcryptjs.genSalt(10)
  this.password = await bcryptjs.hash(this.password, salt)
  next()
})

// static method to login user
userSchema.statics.login = async function (email, password) {
  const user = await this.findOne({ email })
  if (user) {
    const auth = await bcryptjs.compare(password, user.password)
    if (auth) {
      return user
    }
    throw Error('incorrect password')
  }
  throw Error('incorrect email')
}

const User = model('User', userSchema)

export default User
