const mongoose = require('mongoose')

const printRequestSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  username: { type: String, required: true },
  email:    { type: String, required: true },

  // File info
  fileName:    { type: String, required: true },
  fileUrl:     { type: String, default: null },
  filePublicId:{ type: String, default: null },
  fileDeleted: { type: Boolean, default: false },

  // Print settings
  copies:      { type: Number, default: 1 },
  colorMode:   { type: String, default: 'Black & White' },
  paperSize:   { type: String, default: 'A4' },
  orientation: { type: String, default: 'Portrait' },
  printSide:   { type: String, default: 'Single Side' },
  pageRange:   { type: String, default: 'All pages' },
  notes:       { type: String, default: '' },

  // Status
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed', 'Cancelled'],
    default: 'Pending',
  },

  printedAt: { type: Date, default: null },

}, { timestamps: true })

module.exports = mongoose.model('PrintRequest', printRequestSchema)