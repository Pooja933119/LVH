import { Component, DoCheck, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { AuthService } from './auth/auth.service';
import { Subscription } from 'rxjs';
import { HomeComponent } from './home/home.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements DoCheck{
  imagePath;
  teacherIsAuthenticated:boolean = false;
  constructor(private authService:AuthService){}

  ngOnInit(): void {
     this.authService.autoAuthTeacher();
  }
  ngDoCheck(): void {
     this.imagePath = this.authService.getImage();
     console.log(this.imagePath)
  }

}
