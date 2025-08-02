const { read } = require('@popperjs/core');
const StudentModel = require('../model/StudentModel');


exports.createStudent = (req,res,next) =>{
  const url = req.protocol + '://' + req.get('host');
  const student = new StudentModel({
      name:req.body.name,
      email:req.body.email,
      citys:req.body.citys,
      country:req.body.country,
      gender:req.body.gender,
      dob:req.body.dob,
      address:req.body.address,
      image : url + "/images/" + req.file.filename,
  });
 // console.log(student);
  student.save().then(student=>{
     res.status(201).json({
        message:'Student Create Successful!!',
        student:{
            ...student,
            id:student._id
        }
     })
  }).catch(error=>{
      res.status(500).json({
          message:'Student Create Fail!'
      })
  })
}

exports.getStudents = (req,res,next) =>{
   StudentModel.find().then(students=>{
       // console.log(students);
        res.status(200).json({
           message:'Student Fetched Successful',
           students:students
        })
   }).catch(error=>{
      res.status(500).json({
        messsage:'Student Fetched Failed'
      })
   })
}

exports.deleteStudent = (req,res,next) =>{
    StudentModel.deleteOne({_id:req.params.id}).then(result=>{
      //console.log(result);
      if(result.deletedCount>0){
         res.status(200).json({message:'Delete Student Success'})
      }else{
        res.status(200).json({message:'Student Not Deleted!!'})
      }
    }).catch(error=>{
           res.status(500).json({
            message:'Delete Stduent Failed!!'
           })
    })
}

exports.getStudent = (req,res,next) => {
       StudentModel.findById(req.params.id).then(student => {
         if(student){
            res.status(200).json(student)
         }else{
           res.status(404).json({message:'Student Not Found!'})
         }
      }).catch(error=>{
          res.status(500).json({
            message:'Fetching Student Failed!!'
          })
      })
}


exports.updateStudent = (req,res,next) =>{
     let image = req.body.image;
     console.log(image)
     if(req.file){
        const url = req.protocol + "://" + req.get('host')
        this.image = url + "/images/" + req.file.filename
      }
     const student = new StudentModel({
      _id:req.body.id,
      name:req.body.name,
      email:req.body.email,
      citys:req.body.citys,
      country:req.body.country,
      gender:req.body.gender,
      dob:req.body.dob,
      address:req.body.address,
      image : this.image
  });
  console.log(student)
  StudentModel.updateOne({_id:req.params.id},student)
  .then(result=>{
    console.log(result);
     if(result.modifiedCount>0){
        res.status(200).json({message:'Update Student Successfully'})
      }else{
        res.status(401).json({message:'Update Student Failed!!'});
      }
  }).catch(error=>{
      res.status(500).json({
        message:'Update Failed!!'
    })
  })
}
