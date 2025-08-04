import { CommonModule } from '@angular/common';
import { Component, Inject, inject, model, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef,MAT_DIALOG_DATA, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { StudentService } from '../student.service';
import { Router } from '@angular/router';
import { SpinnerComponent } from '../../util/spinner/spinner.component';
import { mimeType } from '../../auth/mime-type.validator';
import { Student } from '../student.model';

export interface DialogData {
  animal: string;
  name: string;
}

@Component({
  selector: 'app-createstudent',
  standalone: true,
  imports: [MatDialogTitle,
    MatDialogContent,ReactiveFormsModule,
    CommonModule,SpinnerComponent,CommonModule
  ],
  templateUrl: './createstudent.component.html',
  styleUrl: './createstudent.component.css',

})
export class CreatestudentComponent implements OnInit{
    imagePreview:string |  ArrayBuffer;
    showLoader = false;
    form:FormGroup;
    citys: string[] = ['Nashik', 'Pune', 'Dhule', 'Nagpur'];
    mode = 'create';
    student:Student;
    file;
    constructor(@Inject(MAT_DIALOG_DATA) public studentData: any,private studentService:StudentService,
                private router:Router,
                public dialogRef: MatDialogRef<CreatestudentComponent>){

                }

    ngOnInit(): void {
        this.form = new FormGroup({
          name: new FormControl(null, {validators:[Validators.required]}),
          email: new FormControl(null,{validators:[Validators.required]}),
          citys: new FormControl(null),
          country : new FormControl(null,{validators:[Validators.required]}),
          gender : new FormControl(null,{validators:[Validators.required]}),
          dob : new FormControl(null,{validators:[Validators.required]}),
          address : new FormControl(null,{validators:[Validators.required]}),
          image: new FormControl(null,{validators:[Validators.required],asyncValidators:[mimeType]})
      })
       if(this.studentData?.studId){
          this.mode = 'edit';
          this.studentService.getStudent(this.studentData.studId)
          .subscribe(studData=>{
              this.student = {
                id: studData._id,
                name:studData.name,
                email:studData.email,
                citys:studData.citys,
                country: studData.country,
                gender: studData.gender,
                dob: studData.dob,
                address: studData.address,
                image: studData.image,
                creator:studData.creator
              };
              console.log(this.student.image);
              this.form.patchValue({
                 name: this.student.name,
                 email:this.student.email,
                 citys:this.student.citys,
                 country:this.student.country,
                 gender:this.student.gender,
                 dob : this.student.dob,
                 address: this.student.address,
                 image:this.student.image
              });
          })

       }else{
          this.mode = 'create';
          this.studentData.studId = null;
       }
    }

    onImagePicked(event:Event){
      this.file = (event.target as HTMLInputElement).files[0];
      this.form.patchValue({image:this.file});
      this.form.get('image').updateValueAndValidity();
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      }
      reader.readAsDataURL(this.file)
    }

    createStudent(){
      if(this.form.invalid){
         return
      }
      if(this.mode === 'create'){
          this.studentService.createStudent(
                this.form.value.name,
                this.form.value.email,
                this.form.value.citys,
                this.form.value.country,
                this.form.value.gender,
                this.form.value.dob,
                this.form.value.address,
                this.form.value.image
              )

      }else{
        console.log(this.studentData.studId);
        this.studentService.updateStudent(
          this.studentData.studId,
           this.form.value.name,
           this.form.value.email,
           this.form.value.citys,
           this.form.value.country,
           this.form.value.gender,
           this.form.value.dob,
           this.form.value.address,
           this.form.value.image
        )
      }
    }
    closeDialog(){
        this.dialogRef.close();
    }
}
