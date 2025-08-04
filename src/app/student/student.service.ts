import { Injectable, OnInit } from "@angular/core";
import { Student } from "./student.model";
import { HttpClient } from "@angular/common/http";
import { Router } from "@angular/router";
import { map, Subject } from "rxjs";
import { response } from "express";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { CreatestudentComponent } from "./createstudent/createstudent.component";
import { StudentComponent } from "./student.component";

@Injectable({
  providedIn:'root'
})
export class StudentService {
  students:Student[] = [];
  studId:string;
  updatedStudent = new Subject<{students:Student[],studentCount:number}>();
  constructor(private http:HttpClient,private router:Router){}

   createStudent(name:string,email:string,citys:string,country:string,
    gender:string,dob:string,address:string,image:File){
       const studentData = new FormData();
       studentData.append('name',name),
       studentData.append('email',email),
       studentData.append('citys',citys),
       studentData.append('country',country),
       studentData.append('gender',gender),
       studentData.append('dob',dob),
       studentData.append('address',address),
       studentData.append('image',image)

    this.http.post<{message:string,student:Student}>
      ('http://localhost:3000/api/studentData/student',studentData)
      .subscribe(responseData=>{
            console.log(responseData);
             this.router.navigateByUrl('/student/listStudent')

        },error=>{

        })
    }

    getStudents(postPerPage:number,currentPage:number){
      const queryParams = `?pageSize=${postPerPage}&page=${currentPage}`;

      this.http.get<{message:string,students:any,maxStudents:number}>
      ('http://localhost:3000/api/studentData/students' + queryParams)
      .pipe(map(studentData=>{
          console.log(studentData);
          return { students:studentData.students.map(student=>{
              return {
                 id:student._id,
                 name:student.name,
                 email:student.email,
                 citys:student.citys,
                 country:student.country,
                 gender:student.gender,
                 dob:student.dob,
                 address:student.address,
                 image:student.image,
                 creator:student.creator
              }

          }),
         maxStudents:studentData.maxStudents
       }
      })).subscribe(studentsData=>{
              console.log(studentsData)
              this.studId = studentsData.students.id;
              this.students = studentsData.students;
              this.updatedStudent.next({
                students: [...this.students],
                studentCount:studentsData.maxStudents
              })
      })
    }

    getStudentById(){
      return this.studId;
    }
    getUpdatedStudents(){
      return this.updatedStudent.asObservable();
    }
    deleteStudent(id:string){
      return this.http.delete
      ('http://localhost:3000/api/studentData/students/'+id)
    }

    getStudent(id:string){
      return this.http.get<{
        _id:string,
        name:string,
        email:string,
        citys:string,
        country:string,
        gender:string,
        dob:string,
        address:string,
        image:string,
        creator:string
       }>
       ('http://localhost:3000/api/studentData/students/'+id)
    }

    updateStudent(id:string,name:string,email:string,citys:string,country:string,
       gender:string,dob:string,address:string,image:File){
       let studentData : Student | FormData;
       if(typeof image === 'object'){
          studentData = new FormData();
          studentData.append('id',id),
          studentData.append('name',name),
          studentData.append('email',email),
          studentData.append('citys',citys),
          studentData.append('country',country),
          studentData.append('gender',gender),
          studentData.append('dob',dob),
          studentData.append('address',address),
          studentData.append('image',image,name)
       } else{
          studentData = {
            id:id,
            name:name,
            email:email,
            citys:citys,
            country:country,
            gender:gender,
            dob:dob,
            address:address,
            image:image,
            creator:null
          }
        }
        this.http.put('http://localhost:3000/api/studentData/students/'+id,studentData)
          .subscribe(response=>{
            console.log(response);
            this.router.navigateByUrl('/student/listStudent');

        })
    }
}
