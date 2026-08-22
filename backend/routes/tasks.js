const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); 
const upload = require('../middleware/upload');
const Task = require('../models/Task');

// ➕ 1. CREATE Task with Image Upload
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const newTask = new Task({
      title: req.body.title,
      user: req.user.id,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : ''
    });
    const task = await newTask.save();
    res.json(task);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// 📋 2. READ All Tasks (With Filtering)
router.get('/', auth, async (req, res) => {
  try {
    const query = { user: req.user.id };
    if (req.query.status) query.status = req.query.status; 
    
    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// 🔄 3. UPDATE Task Status
router.put('/:id', auth, async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ msg: 'Task not found' });
    if (task.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });
    
    task = await Task.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    res.json(task);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// ❌ 4. DELETE Task
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ msg: 'Task not found' });
    if (task.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });
    
    await task.deleteOne();
    res.json({ msg: 'Task removed' });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
