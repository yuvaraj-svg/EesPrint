const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const cors = require('cors')

dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/requests', require('./routes/requestRoutes'))
app.use('/api/admin', require('./routes/adminRoutes'))

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'EesPrint server is running ✅' })
})

// Connect to MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected ✅')
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT} ✅`)
    })
  })
  .catch((err) => {
    console.log('MongoDB connection error:', err)
  })