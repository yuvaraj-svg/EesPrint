const express = require('express')
const router = express.Router()
const {
  getAllRequests,
  
  getRequestById,
  editRequest,
  updateStatus,
  getSignedFileUrl
} = require('../controllers/adminController')
const { protect, adminOnly } = require('../middleware/authMiddleware')

router.get('/requests', protect, adminOnly, getAllRequests)
router.get('/requests/:id/fileurl', protect, adminOnly, getSignedFileUrl)
router.get('/requests/:id', protect, adminOnly, getRequestById)
router.put('/requests/:id/edit', protect, adminOnly, editRequest)
router.put('/requests/:id/status', protect, adminOnly, updateStatus)

module.exports = router