import { Component, inject, Inject, model, NgModule, OnInit, Pipe, signal } from '@angular/core';
import {
  MatDialog,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from '@angular/material/dialog';
import { CreatestudentComponent } from '../createstudent/createstudent.component';
import { Student } from '../student.model';
import { StudentService } from '../student.service';
import { SpinnerComponent } from '../../util/spinner/spinner.component';

import { ConfirmationDialogComponent } from '../../util/confirmation-dialog/confirmation-dialog.component';
import { ConfirmationDialogService } from '../../util/confirmation-dialog/confirmation-dialog.service';

import { DetailstudentComponent } from '../detailstudent/detailstudent.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-liststudent',
  standalone: true,
  imports: [SpinnerComponent,ConfirmationDialogComponent,FormsModule],
  templateUrl: './liststudent.component.html',
  styleUrl: './liststudent.component.css'
})
export class ListstudentComponent implements OnInit{
    students:Student[] =[];
    showSpinner = false;
    searchStudent:string = '';
    constructor(private dialog:MatDialog,
      private studentService:StudentService){}

    ngOnInit() {
      this.studentService.getStudents();
      this.studentService.getUpdatedStudents()
      .subscribe(student=>{
           this.students = student.students;
       })
    }

    openCreateStudentDialog(){
      this.dialog.open(CreatestudentComponent, {
      });
    }
    onEditStudent(id:string){
        this.dialog.open(CreatestudentComponent, {
          data: {
            studId: id
          }
        });
    }
    onDeleteStudent(id:string){
      console.log(id);
      this.showSpinner = true;
      this.studentService.deleteStudent(id).subscribe(()=>{
                  this.studentService.getStudents();
                  this.showSpinner = false;
        })
    }

    onDetailStudent(id:string){
      this.dialog.open(DetailstudentComponent, {
          width: '200px',
          height: '200px',
          data: {
            studId: id
          }
        });
    }

}
