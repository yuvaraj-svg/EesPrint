const express = require('express')
const router = express.Router()
const { createRequest, getMyRequests, getRequestById } = require('../controllers/requestController')
const { protect } = require('../middleware/authMiddleware')
const { upload } = require('../utils/cloudinary')

router.post('/create', protect, upload.single('file'), createRequest)
router.get('/my-requests', protect, getMyRequests)
router.get('/:id', protect, getRequestById)

module.exports = router