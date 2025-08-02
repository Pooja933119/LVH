import { HttpClient } from "@angular/common/http";
import { Injectable, OnInit } from "@angular/core";
import { TeacherLogin, TeacherRegister } from "./auth.model";
import { Subject } from "rxjs";
import { Router } from "@angular/router";


@Injectable({
  providedIn:'root'
})
export class AuthService implements OnInit{
  private token:string;
  private tokenTimer:any;
  private isAuthenticated = false;
  private authStatusListener = new Subject<boolean>();
  private userId:string;
  imagePath:string | File;


  constructor(private http:HttpClient, private router:Router){}

   ngOnInit(): void {

   }

  getAuthStatusLister(){
   return this.authStatusListener.asObservable();
  }

  getImage(){
      return this.imagePath;
  }

  getToken(){
    return this.token;
  }

  getIsAuth(){
       return this.isAuthenticated;
    }

  registerTeacher(name:string,email:string,
       password:string,confirmPassword:string,
       gender:string,dob:string,address:string,image:File){
     const teacherData = new FormData();
     teacherData.append('name',name),
     teacherData.append('email',email),
     teacherData.append('password',password),
     teacherData.append('confirmPassword',confirmPassword),
     teacherData.append('gender',gender),
     teacherData.append('dob',dob),
     teacherData.append('address',address),
     teacherData.append('image',image,name)

    this.http.post<{message:string,teahcerReg:TeacherRegister}>
     ('http://localhost:3000/api/teacherRegister/register',teacherData)
     .subscribe(responseData=>{
            // this.showLoader = false;
            console.log(responseData);

             this.router.navigate(['/login']);
        },error=>{
           this.authStatusListener.next(false);
        })
  }

  loginTeacher(email:string,password:string){
      const teacherData:TeacherLogin = {email:email,password:password}
      this.http.post<{token:string,expiresIn:number,userId:string,image:string}>
      ('http://localhost:3000/api/teacherRegister/login',teacherData)
      .subscribe(response=>{
         console.log(response);
         const imagePath = response.image;
         this.imagePath = imagePath;
         const token = response.token;
         this.token = token;
         if(token){
            const expaireInDuration = response.expiresIn;
            this.setAuthTimer(expaireInDuration);
            this.isAuthenticated = true;
            this.userId = response.userId;
            const now = new Date();
            const expirationDate = new Date(now.getTime() + expaireInDuration *1000);

            this.saveAuthData(token,expirationDate,this.userId,this.imagePath);
            this.authStatusListener.next(true);
            this.router.navigate(['/']);
         }
      },error=>{
        this.authStatusListener.next(false);
      })
  }
    logout(){
      this.token = null;
      this.isAuthenticated = false;

    }
    setAuthTimer(duration:number){
      this.tokenTimer = setTimeout(()=>{
          this.logout();
      },duration*1000)
    }
    saveAuthData(token:string,expirationDate:Date,userId:string,imagePath:string){
      localStorage.setItem('token',token);
      localStorage.setItem('expirationDate',expirationDate.toISOString());
      localStorage.setItem('userId',userId);
      localStorage.setItem('image',imagePath)
    }

}
