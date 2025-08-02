import { Component, Inject, OnInit } from '@angular/core';
import { StudentService } from '../student.service';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-detailstudent',
  standalone: true,
  imports: [],
  templateUrl: './detailstudent.component.html',
  styleUrl: './detailstudent.component.css'
})
export class DetailstudentComponent implements OnInit{
   studentData;
   constructor(@Inject(MAT_DIALOG_DATA) public data: any,private studentService:StudentService){}

   ngOnInit(): void {
    console.log(this.data)
     this.studentService.getStudent(this.data.studId)
     .subscribe(studentData=>{
          this.studentData = studentData;
     })
   }
}
