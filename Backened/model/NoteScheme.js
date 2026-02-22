const mongoose = require('mongoose')

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      maxlength: 100,
    },
    category: {
      type: String,
      enum: ['General', 'Work', 'Personal', 'Idea'],
      default: 'General',
    },
    content: {
      type: String,
      required: true,
      minlength: 10,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // if using auth
    },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Note', noteSchema)