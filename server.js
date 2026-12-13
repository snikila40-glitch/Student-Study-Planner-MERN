const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dns = require('node:dns');

require('dotenv').config();

dns.setServers(['8.8.8.8', '8.8.4.4']);

const StudyPlan = require('./models/StudyPlan');
const Assignment = require('./models/Assignment');
const Exam = require('./models/Exam');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully!');
  })
  .catch((error) => {
    console.log('MongoDB Connection Error:', error.message);
  });

// Home route
app.get('/', (req, res) => {
  res.send('Student Study Planner Backend is Running!');
});

// Test route
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'Backend is working successfully!'
  });
});

// ===============================
// STUDY PLAN APIs
// ===============================

// Get all study plans
app.get('/api/studyplans', async (req, res) => {
  try {
    const plans = await StudyPlan.find().sort({ createdAt: -1 });
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add study plan
app.post('/api/studyplans', async (req, res) => {
  try {
    const plan = await StudyPlan.create({
      subject: req.body.subject,
      date: req.body.date,
      time: req.body.time
    });

    res.status(201).json(plan);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update study plan
app.put('/api/studyplans/:id', async (req, res) => {
  try {
    const plan = await StudyPlan.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!plan) {
      return res.status(404).json({ message: 'Study plan not found' });
    }

    res.json(plan);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete study plan
app.delete('/api/studyplans/:id', async (req, res) => {
  try {
    const plan = await StudyPlan.findByIdAndDelete(req.params.id);

    if (!plan) {
      return res.status(404).json({ message: 'Study plan not found' });
    }

    res.json({ message: 'Study plan deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ===============================
// ASSIGNMENT APIs
// ===============================

// Get all assignments
app.get('/api/assignments', async (req, res) => {
  try {
    const assignments = await Assignment.find().sort({ createdAt: -1 });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add assignment
app.post('/api/assignments', async (req, res) => {
  try {
    const assignment = await Assignment.create({
      name: req.body.name,
      completed: req.body.completed
    });

    res.status(201).json(assignment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update assignment
app.put('/api/assignments/:id', async (req, res) => {
  try {
    const assignment = await Assignment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    res.json(assignment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete assignment
app.delete('/api/assignments/:id', async (req, res) => {
  try {
    const assignment = await Assignment.findByIdAndDelete(req.params.id);

    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    res.json({ message: 'Assignment deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ===============================
// EXAM APIs
// ===============================

// Get all exams
app.get('/api/exams', async (req, res) => {
  try {
    const exams = await Exam.find().sort({ createdAt: -1 });
    res.json(exams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add exam
app.post('/api/exams', async (req, res) => {
  try {
    const exam = await Exam.create({
      name: req.body.name,
      date: req.body.date
    });

    res.status(201).json(exam);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update exam
app.put('/api/exams/:id', async (req, res) => {
  try {
    const exam = await Exam.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    res.json(exam);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete exam
app.delete('/api/exams/:id', async (req, res) => {
  try {
    const exam = await Exam.findByIdAndDelete(req.params.id);

    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    res.json({ message: 'Exam deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
