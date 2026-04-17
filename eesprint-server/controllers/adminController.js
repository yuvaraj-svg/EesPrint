const PrintRequest = require('../models/PrintRequest')
const { cloudinary } = require('../utils/cloudinary')

// GET /api/admin/requests
const getAllRequests = async (req, res) => {
  try {
    const requests = await PrintRequest.find().sort({ createdAt: -1 })
    res.json(requests)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// GET /api/admin/requests/:id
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

// PUT /api/admin/requests/:id/edit
const editRequest = async (req, res) => {
  try {
    const { copies, colorMode, paperSize, orientation, printSide, pageRange, notes } = req.body

    const request = await PrintRequest.findByIdAndUpdate(
      req.params.id,
      { copies, colorMode, paperSize, orientation, printSide, pageRange, notes },
      { new: true }
    )

    if (!request)
      return res.status(404).json({ message: 'Request not found' })

    res.json(request)

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// PUT /api/admin/requests/:id/status
const updateStatus = async (req, res) => {
  try {
    const { status } = req.body
    const request = await PrintRequest.findById(req.params.id)

    if (!request)
      return res.status(404).json({ message: 'Request not found' })

    request.status = status

    // If completed — delete file from cloudinary
    if (status === 'Completed' || status === 'Cancelled') {
      if (request.filePublicId && !request.fileDeleted) {
        await cloudinary.uploader.destroy(request.filePublicId, { resource_type: 'raw' })
        request.fileUrl      = null
        request.fileDeleted  = true
        request.printedAt    = new Date()
      }
    }

    await request.save()
    res.json(request)

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}
// GET /api/admin/requests/:id/fileurl
const getSignedFileUrl = async (req, res) => {
  try {
    const request = await PrintRequest.findById(req.params.id)

    if (!request) {
      return res.status(404).json({ message: 'Request not found' })
    }

    if (request.fileDeleted || !request.fileUrl) {
      return res.status(404).json({ message: 'File has been deleted' })
    }

    res.json({ url: request.fileUrl })

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

module.exports = { getAllRequests, getRequestById, editRequest, updateStatus, getSignedFileUrl }