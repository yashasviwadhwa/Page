const Note = require('../model/NoteScheme.js')
const asyncHandler = require('../utils/asyncHandler')

exports.createNote = asyncHandler(async (req, res) => {
  const { title, category, content } = req.body

  console.table({title, category, content});
  if (!title || !content) {
    return res.status(400).json({
      success: false,
      message: 'Title and content are required'
    })
  }
  console.log(2);

  const note = await Note.create({
    title,
    category,
    content
  })

  console.log(3);

  res.status(201).json({
    success: true,
    message: 'Note created successfully',
    data: note
  })
})

exports.deleteNote = asyncHandler(async (req, res) => {
  const { id } = req.params

  const note = await Note.findById(id)

  if (!note) {
    return res.status(404).json({
      success: false,
      message: 'Note not found'
    })
  }

  await note.deleteOne()

  res.json({
    success: true,
    message: 'Note deleted successfully'
  })
})

exports.updateNote = asyncHandler(async (req, res) => {
  const { id } = req.params
  const updates = req.body
  console.log(id);
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      success: false,
      message: 'No fields provided for update'
    })
  }

  console.table({updates}); 



  const updatedNote = await Note.findByIdAndUpdate(
    id,
    { $set: updates },
    { new: true , runValidators: true }
  )

  if (!updatedNote) {
    return res.status(404).json({
      success: false,
      message: 'Note not found'
    })
  }

  res.json({
    success: true,
    message: 'Note updated successfully',
    data: updatedNote
  })
})

exports.getNotes = asyncHandler(async (req, res) => {
  // 1. DATA FILTERING
  const queryObj = { ...req.query };
  const excludedFields = ['page', 'sort', 'limit', 'fields', 'search'];
  excludedFields.forEach(el => delete queryObj[el]);

  // 2. SEARCH LOGIC (if 'search' query exists)
  if (req.query.search) {
    queryObj.$or = [
      { title: { $regex: req.query.search, $options: 'i' } },
      { content: { $regex: req.query.search, $options: 'i' } }
    ];
  }

  // 3. PAGINATION SETUP
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  // 4. EXECUTE QUERY
  const totalNotes = await Note.countDocuments(queryObj);
  const totalPages = Math.ceil(totalNotes / limit);

  // Fallback for wrong page path
  if (page > totalPages && totalNotes > 0) {
    return res.status(404).json({
      status: 'fail',
      message: `Page ${page} not found. Only ${totalPages} pages exist.`
    });
  }

  const notes = await Note.find(queryObj)
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    results: notes.length,
    totalNotes,
    totalPages,
    currentPage: page,
    notes
  });
});