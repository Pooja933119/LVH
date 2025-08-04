const mongoose = require('mongoose');

const StudentSchema = mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    citys:{type:Object,required:true},
    country:{type:String,required:true},
    gender:{type:String,required:true},
    dob : {type:String,required:true},
    address : {type:String,required:true},
    image : {type:Object,required:true},
    creator:{type:mongoose.Schema.Types.ObjectId,ref:'TecherRegister',require:true}
})


module.exports = mongoose.model('StudentModel',StudentSchema)
