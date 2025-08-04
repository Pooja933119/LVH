import { Component, DoCheck, Input, OnChanges, OnDestroy, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink,RouterOutlet,RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit,OnDestroy{
  @Input() imagePath:File | string;
  teacherIsAuthenticated = false;
  authListenerSub:Subscription;
  isLoggedIn:boolean = false;

  constructor(private authService:AuthService){}

  ngOnInit(): void {

   this.teacherIsAuthenticated = this.authService.getIsAuth();
   this.authListenerSub = this.authService.getAuthStatusListener()
       .subscribe(isAuthenticated=>{
           this.teacherIsAuthenticated = isAuthenticated;
       })
  }
  onLogout(){
         this.authService.logout();
  }
  ngOnDestroy(): void {
    this.authListenerSub.unsubscribe();
  }
}
