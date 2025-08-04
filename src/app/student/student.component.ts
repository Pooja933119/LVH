import { Component, OnDestroy, OnInit } from '@angular/core';
import { CreatestudentComponent } from './createstudent/createstudent.component';
import { ListstudentComponent } from './liststudent/liststudent.component';
import { Subscription } from 'rxjs';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CreatestudentComponent,ListstudentComponent],
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent{




}
