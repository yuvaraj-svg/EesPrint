const PrintRequest = require('../models/PrintRequest')
const { cloudinary } = require('../utils/cloudinary')

// POST /api/requests/create
const createRequest = async (req, res) => {
  try {
    const { copies, colorMode, paperSize, orientation, printSide, pageRange, notes } = req.body

    console.log('Uploaded file:', req.file)  // ← add this line here

    if (!req.file)
      return res.status(400).json({ message: 'Please upload a file' })

    const request = await PrintRequest.create({
      userId:       req.user._id,
      username:     req.user.username,
      email:        req.user.email,
      fileName:     req.file.originalname,
      fileUrl:      req.file.path,
       filePublicId: req.file.filename,
      copies:       copies || 1,
      colorMode:    colorMode || 'Black & White',
      paperSize:    paperSize || 'A4',
      orientation:  orientation || 'Portrait',
      printSide:    printSide || 'Single Side',
      pageRange:    pageRange || 'All pages',
      notes:        notes || '',
    })

    res.status(201).json(request)

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// GET /api/requests/my-requests
const getMyRequests = async (req, res) => {
  try {
    const requests = await PrintRequest.find({ userId: req.user._id }).sort({ createdAt: -1 })
    res.json(requests)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// GET /api/requests/:id
const getRequestById = async (req, res) => {
  try {
    const request = await PrintRequest.findById(req.params.id)
    if (!request)
      return res.status(404).json({ message: 'Request not found' })
    res.json(request)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

module.exports = { createRequest, getMyRequests, getRequestById }