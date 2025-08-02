import { Component, DoCheck, OnChanges, SimpleChanges } from '@angular/core';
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
 userIsAuthenticated = false;
  private authListernerSub:Subscription;
  imagePath;
    constructor(private authService:AuthService){}

  ngOnInit(): void {
     this.userIsAuthenticated = this.authService.getIsAuth()

  }
  ngDoCheck(): void {
     this.imagePath = this.authService.getImage();
     console.log(this.imagePath)
  }
}
