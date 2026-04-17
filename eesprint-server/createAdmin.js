const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
require('dotenv').config()

const User = require('./models/User')

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI)
  console.log('MongoDB connected ✅')

  const existing = await User.findOne({ email: 'admin@eesprint.com' })
  if (existing) {
    console.log('Admin already exists ✅')
    process.exit()
  }

  const hashedPassword = await bcrypt.hash('admin123', 10)

  await User.create({
    username: 'admin',
    email: 'admin@eesprint.com',
    password: hashedPassword,
    role: 'admin',
  })

  console.log('Admin created successfully ✅')
  console.log('Email:    admin@eesprint.com')
  console.log('Password: admin123')
  process.exit()
}

createAdmin()