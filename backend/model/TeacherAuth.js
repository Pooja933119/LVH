const mongoose = require('mongoose');

const teacherRegisterSchema = mongoose.Schema({
   name: {type:String,required:true},
   email: { type:String,required:true},
   password: {type:String,required:true},
   confirmPassword: { type:String,required:true},
   gender : {type:String,required:true},
   dob : {type:String,required:true},
   address : {type:String,required:true},
   image : {type:String,required:true}
})

// const teacherLoginSchema = mongoose.Schema({
//     email: { tyep:String, required:true},
//     password: {type:String, required:true}
// })

module.exports = mongoose.model('TecherRegister',teacherRegisterSchema);
//module.exports = mongoose.model('TeacherLogin',teacherLoginSchema);

