import { Routes } from '@angular/router';
import { UserRegisterComponent } from './user-register/user-register-component';
import { LoginComponent } from './login-component/login-component';

export const routes: Routes = [
  { path: '', redirectTo: '/register', pathMatch: 'full' },
  { path: 'register', component: UserRegisterComponent },
  { path: 'login', component: LoginComponent },
];
