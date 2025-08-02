const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const path = require('path');
const teacheroutes = require('./routes/TeacherAuth');
const studentRoutes = require('./routes/StudentRoute');

const cors = require('cors');
const app = express();



mongoose.connect('mongodb+srv://poojapagare1995:jSZqqp93V2ZSJgwm@cluster0.5gichxx.mongodb.net/LVHSchool?retryWrites=true&w=majority&appName=Cluster0')
.then(()=>{
  console.log('Database Connection Successful')
}).catch(()=>{
   console.log('Database Connection Failure')
})

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:false}));
app.use("/images",express.static(path.join("backend/images")));
app.use(cors());

app.use((req,res,next)=>{
  res.setHeader("Access-Control-Allow-Origin","*");
  res.setHeader("Access-Control-Allow-Headers","Origin, X-Request-With,Content-Type,Access,Authorization");
  res.setHeader("Access-Control-Allow-Methods","GET,POST,PUT,PATCH,DELETE,OPTIONS");
  next();
});

app.use('/api/teacherRegister',teacheroutes)

app.use('/api/studentData',studentRoutes)


module.exports = app;
