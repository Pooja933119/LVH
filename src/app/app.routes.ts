import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { StudentComponent } from './student/student.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { CreatestudentComponent } from './student/createstudent/createstudent.component';
import { ListstudentComponent } from './student/liststudent/liststudent.component';
import { AuthGuard } from './auth/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path:'home', component:HomeComponent},
    { path:'student', component: StudentComponent,canActivate:[AuthGuard],
      children:[
        {path:'createStudent',component:CreatestudentComponent},
        {path:'listStudent', component:ListstudentComponent}
      ]
    },
    { path:'login', component: LoginComponent},
    { path:'register', component:RegisterComponent}
];
