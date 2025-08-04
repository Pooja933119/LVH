import { HttpClient } from "@angular/common/http";
import { Injectable, OnInit } from "@angular/core";
import { Teacher, TeacherLogin, TeacherRegister } from "./auth.model";
import { BehaviorSubject, Subject } from "rxjs";
import { Router } from "@angular/router";



@Injectable({
  providedIn:'root'
})
export class AuthService implements OnInit{
  private token:string;
  private tokenTimer:any;
  private isAuthenticated = false;
  private authStatusListener = new Subject<boolean>();
  private teacherId:string;
  imagePath:string | File;


  constructor(private http:HttpClient, private router:Router){}

   ngOnInit(): void {

   }

  getToken(){
    return this.token;
  }
  getAuthStatusListener(){
   return this.authStatusListener.asObservable();
  }

  getImage(){
      return this.imagePath;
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
            console.log(responseData);

             this.router.navigateByUrl('/');
        },error=>{
           this.authStatusListener.next(false);
        })
  }

  loginTeacher(email:string,password:string){
      const teacherData:TeacherLogin = {email:email,password:password}
      this.http.post<{token:string,expiresIn:number,teacherId:string,image:string}>
      ('http://localhost:3000/api/teacherRegister/login',teacherData)
      .subscribe(response=>{
         console.log(response);

         const token = response.token;
         this.token = token;
         if(token){
            const expaireInDuration = response.expiresIn;
            this.setAuthTimer(expaireInDuration);
            this.isAuthenticated = true;
            this.teacherId = response.teacherId;
            this.authStatusListener.next(true);
            const now = new Date();
            const expirationDate = new Date(now.getTime() + expaireInDuration *1000);
            const imagePath = response.image;
            this.imagePath = imagePath;
            this.saveAuthData(token,expirationDate,this.teacherId,imagePath);
            this.router.navigateByUrl('/');
         }
      },error=>{
        this.authStatusListener.next(false);
      })
    }
    getTeacherId(){
        return this.teacherId;
      }
    autoAuthTeacher(){
      const authInformation = this.getAuthData();
      if(!authInformation){
         return;
      }
      const now = new Date();
      const expireIn = authInformation.expirationDate.getTime() - now.getTime();
      console.log(authInformation,expireIn);
      if(expireIn>0){
        this.token = authInformation.token;
         this.isAuthenticated = true;
        this.teacherId = authInformation.teacherId;
        this.imagePath = authInformation.image;
         this.setAuthTimer(expireIn/1000);
         this.authStatusListener.next(true);
      }

    }

    logout(){
      this.token = null;
      this.isAuthenticated = false;
      this.authStatusListener.next(false);
      this.teacherId = null;
      clearTimeout(this.tokenTimer);
      this.clearAuthData();
      this.router.navigateByUrl('/');
    }
    setAuthTimer(duration:number){
      this.tokenTimer = setTimeout(()=>{
          this.logout();
      },duration*1000)
    }
    saveAuthData(token:string,expirationDate:Date,teacherId:string,imagePath:string){
      localStorage.setItem('token',token);
      localStorage.setItem('expiration',expirationDate.toISOString());
     localStorage.setItem('teacherId',teacherId);
      localStorage.setItem('image',imagePath)
    }
    private clearAuthData(){
      localStorage.removeItem('token');
      localStorage.removeItem('expiration');
     localStorage.removeItem('teacherId');
      localStorage.removeItem('image');
    }

    private getAuthData(){
       const token = localStorage.getItem('token');
       const expirationDate = localStorage.getItem('expiration');
       const teacherId = localStorage.getItem('teacherId');
      const image = localStorage.getItem('image');
      if (!token || !expirationDate) {

       }
       return{
          token:token,
          expirationDate: new Date(expirationDate),
          teacherId : teacherId,
          image:image
       }
    }

}
