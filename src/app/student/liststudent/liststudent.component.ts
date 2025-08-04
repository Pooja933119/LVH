import { Component,OnDestroy, OnInit, Pipe, signal } from '@angular/core';
import {
  MatDialog,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from '@angular/material/dialog';
import { CreatestudentComponent } from '../createstudent/createstudent.component';
import { Student } from '../student.model';
import { StudentService } from '../student.service';
import { SpinnerComponent } from '../../util/spinner/spinner.component';
import {MatPaginatorModule, PageEvent} from '@angular/material/paginator';
import { ConfirmationDialogComponent } from '../../util/confirmation-dialog/confirmation-dialog.component';
import { ConfirmationDialogService } from '../../util/confirmation-dialog/confirmation-dialog.service';

import { DetailstudentComponent } from '../detailstudent/detailstudent.component';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../auth/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-liststudent',
  standalone: true,
  imports: [SpinnerComponent,ConfirmationDialogComponent,FormsModule,MatPaginatorModule],
  templateUrl: './liststudent.component.html',
  styleUrl: './liststudent.component.css'
})
export class ListstudentComponent implements OnInit,OnDestroy{
    students:Student[] =[];
    showSpinner = false;
    searchStudent:string = '';
    userIsAuthenticated:boolean = false;
    studentSub:Subscription;
    authStatusSub:Subscription;
    teacherId:string;
    //paginator
    totalStudents = 0;
    postsPerPage = 2;
    pageSizeOptions = [1,2,5,10];
    currentPage = 1;

    constructor(private dialog:MatDialog,
      private studentService:StudentService,
      private authService:AuthService){}

    ngOnInit() {
      this.showSpinner = true;
      this.studentService.getStudents(this.postsPerPage,this.currentPage);
      this.teacherId = this.authService.getTeacherId();
      this.studentSub = this.studentService.getUpdatedStudents()
      .subscribe((studentData:{students:Student[],studentCount:number})=>{
           this.showSpinner = false;
           this.students = studentData.students;
           console.log(studentData)
           this.totalStudents = studentData.studentCount
       });
      this.userIsAuthenticated = this.authService.getIsAuth();
      this.authStatusSub = this.authService.getAuthStatusListener()
      .subscribe(isAuthenticated=>{
          this.userIsAuthenticated = isAuthenticated;
          this.teacherId = this.authService.getTeacherId();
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
                  this.showSpinner = false;
                  this.studentService.getStudents(this.postsPerPage,this.currentPage)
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

    onChangePage(pageData:PageEvent){
      // this.showSpinner = true;
       console.log(pageData)
       this.currentPage = pageData.pageIndex + 1;
       this.postsPerPage = pageData.pageSize;
       this.studentService.getStudents(this.postsPerPage,this.currentPage)
    }
    ngOnDestroy(): void {
        this.studentSub.unsubscribe();
        this.authStatusSub.unsubscribe();
    }
}
