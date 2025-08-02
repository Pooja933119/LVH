const express = require('express');
const router = express.Router();
const TeacherController = require('../controller/TeacherAuthController');
const extractFile = require('../middleware/file');
const checkAuth = require('../middleware/check-auth');


router.post('/register',extractFile,TeacherController.registerTeacher);
router.post('/login',TeacherController.loginTeacher)


module.exports = router;
