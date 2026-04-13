const express = require('express');
const router = express.Router();
const lessonController = require('../controllers/lessonController');

// Matches your table: /api/v1/students/:level/lessons
router.get('/:level/lessons', lessonController.getLessonsByLevel);

module.exports = router;