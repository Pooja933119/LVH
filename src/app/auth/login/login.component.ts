import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../auth.service';
import { SpinnerComponent } from '../../util/spinner/spinner.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink,ReactiveFormsModule,SpinnerComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit,OnDestroy{
  form:FormGroup;
  showLoader:boolean = false;
  authSubscribe:Subscription;
  constructor(private router:Router,private authService:AuthService){}

   ngOnInit(): void {
    this.authSubscribe = this.authService.getAuthStatusListener().subscribe(authStatus=>{
       this.showLoader = false;
    })
    this.form = new FormGroup({
        email:new FormControl(null,{validators:[Validators.required]}),
        password:new FormControl(null,{validators:[Validators.required]})
    })
   }

   onLoginTeacher(){
      if(this.form.invalid){
        return
      }
      this.showLoader = true;
      this.authService.loginTeacher(this.form.value.email,this.form.value.password)
      this.form.reset();

   }
   ngOnDestroy(): void {
     this.authSubscribe.unsubscribe();
   }
}
