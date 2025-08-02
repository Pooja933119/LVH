const express = require('express');
const router = express.Router();
const studentController = require('../controller/StudentController');
const extractFile = require('../middleware/file');

//router.post('/student',extractFile,studentController.createStudent);
router.post('/student',extractFile,studentController.createStudent);
router.get('/students',studentController.getStudents);
router.delete('/students/:id',studentController.deleteStudent);
router.get('/students/:id',studentController.getStudent);
router.put('/students/:id',extractFile,studentController.updateStudent);



module.exports = router;
