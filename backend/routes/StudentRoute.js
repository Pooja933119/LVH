const express = require('express');
const router = express.Router();
const studentController = require('../controller/StudentController');
const extractFile = require('../middleware/file');
const checkAuth = require('../middleware/check-auth')
//router.post('/student',extractFile,studentController.createStudent);
router.post('/student',checkAuth,extractFile,studentController.createStudent);
router.get('/students',studentController.getStudents);
router.delete('/students/:id',checkAuth,studentController.deleteStudent);
router.get('/students/:id',studentController.getStudent);
router.put('/students/:id',checkAuth,extractFile,studentController.updateStudent);



module.exports = router;
