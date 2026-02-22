const express = require('express')
const router = express.Router()

const {
  createNote,
  getNotes,
  updateNote,
  deleteNote,
} = require('../controller/note_Controller.js')

router.post('/createNotes', createNote)

router.get('/getNotes', getNotes)

// READ ONE
// router.get('/:id', getNoteById)

// UPDATE
router.patch('/updateNote/:id', updateNote)

// DELETE
router.delete('/deleteNote/:id', deleteNote)

module.exports = router