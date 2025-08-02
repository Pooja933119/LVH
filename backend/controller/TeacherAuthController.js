const TeacherRegister = require('../model/TeacherAuth')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.registerTeacher = (req,res,next)=>{
    const url = req.protocol + '://' + req.get('host');
    bcrypt.hash(req.body.password,10).then(hash=>{
      const registerTeacher = new TeacherRegister({
            name: req.body.name,
            email: req.body.email,
            password: hash,
            confirmPassword : hash,
            gender: req.body.gender,
            dob: req.body.dob,
            address: req.body.address,
            image : url + "/images/" + req.file.filename,
        });
          registerTeacher.save().then(teacherRegAuth=>{
            res.status(201).json({
                message:'Post Added Successfully',
                ...teacherRegAuth,
                id:teacherRegAuth._id
            })
        }).catch(error=>{
            res.status(500).json({
              message:'Teacher Authentication Failed!!'
        })
      });
    })
}


exports.loginTeacher = (req,res,next)=>{
    let fechedUser;
    TeacherRegister.findOne({email:req.body.email})
    .then(teacher=>{
        console.log(teacher.image);
        if(!teacher){
           return res.status(401).json({
               message:'Please Register First Then Login!!'
           })
        }
        this.fechedUser = teacher;
        return bcrypt.compare(req.body.password,this.fechedUser.password)
      }).then(result=>{
         console.log(result);
         if(!result){
            res.status(401).json({
              message:'Invalid Email and Password!!'
          })
         }
         const token = jwt.sign({email:this.fechedUser.email,
          userId:this.fechedUser._id},
          'secret_this_should_be_longer',
           {expiresIn:'1h'}
         );
         res.status(200).json({
             token:token,
             expiresIn:3600,
             userId:this.fechedUser._id,
             image:this.fechedUser.image
         })
      }).catch(error=>{
         console.log(error);
         return res.status(401).json({
            message:'Invalid Email and Password!!'
         })
      })
}
