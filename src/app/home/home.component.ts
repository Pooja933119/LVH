import { Component } from '@angular/core';
import { SpinnerComponent } from '../util/spinner/spinner.component';
import { AuthService } from '../auth/auth.service';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [SpinnerComponent,HeaderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
