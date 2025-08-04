import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { mimeType } from '../mime-type.validator';
import { SpinnerComponent } from '../../util/spinner/spinner.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule,SpinnerComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit, OnDestroy{
    form:FormGroup;
    imagePreview:string |  ArrayBuffer;
    showLoader = false;
    authStatusSubscribe:Subscription;
    constructor(private router:Router,private authService:AuthService){}

    ngOnInit(): void {
      this.form = new FormGroup({
        name: new FormControl(null,{validators:[Validators.required]}),
        email: new FormControl(null,{validators:[Validators.required]}),
        password: new FormControl(null,{validators:[Validators.required]}),
        confirmPassword: new FormControl(null,{validators:[Validators.required]}),
        gender : new FormControl(null,{validators:[Validators.required]}),
        dob : new FormControl(null,{validators:[Validators.required]}),
        address : new FormControl(null,{validators:[Validators.required]}),
        image: new FormControl(null,{validators:[Validators.required],asyncValidators:[mimeType]})
      });
      this.authStatusSubscribe = this.authService.getAuthStatusListener()
      .subscribe(authStatus=>{
          this.showLoader = false;
      })
    }

    onImagePicked(event:Event){
      const file = (event.target as HTMLInputElement).files[0];
      this.form.patchValue({image:file});
      this.form.get('image').updateValueAndValidity();
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      }
      reader.readAsDataURL(file)
    }

    onRegisterTeacher(){
       if(this.form.invalid){
        return
       }
      this.showLoader = true;
       this.authService.registerTeacher(this.form.value.name,
        this.form.value.email,this.form.value.password,
        this.form.value.confirmPassword,this.form.value.gender,
        this.form.value.dob,this.form.value.address,this.form.value.image
       )
    }

    ngOnDestroy(): void {
      this.authStatusSubscribe.unsubscribe();
    }
}
