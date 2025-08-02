import { Component } from '@angular/core';
import { CreatestudentComponent } from './createstudent/createstudent.component';
import { ListstudentComponent } from './liststudent/liststudent.component';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CreatestudentComponent,ListstudentComponent],
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent {

}
