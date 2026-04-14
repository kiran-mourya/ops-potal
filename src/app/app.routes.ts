import { Routes } from '@angular/router';
import { UserRegisterComponent } from './user-register/user-register-component';
import { LoginComponent } from './login/login-component';
import { DashboardComponent } from './dashboard/dashboard-component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'register', component: UserRegisterComponent },
  { path: 'login', component: LoginComponent },
   { path: 'dashboard', component: DashboardComponent }
];
