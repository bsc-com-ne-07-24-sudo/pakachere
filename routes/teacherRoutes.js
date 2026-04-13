const express = require('express');
const router = express.Router();
const teacherController = require('../controllers/teacherController');

// Define the routes for teachers
router.put('/:id', teacherController.updateLesson);
router.delete('/:id', teacherController.deleteLesson);

module.exports = router;