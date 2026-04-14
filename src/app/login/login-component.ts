import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { UserService } from '../services/user-service';


@Component({
  selector: 'app-login-component',
  imports: [FormsModule,MatFormFieldModule ,MatInputModule ,MatButtonModule  ],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
  user = {
    email: '',
    password: ''
  };

  constructor(private title: Title, private router: Router, private userService:UserService) {
    this.title.setTitle('Login - Ops Portal');
    
  }

  loginUser() {
    this.userService.loginUser(this.user.email,this.user.password).subscribe({
      next: (response) => {
        console.log("Login Response:", response.token);
        if(response && response.token){
          localStorage.setItem('token',response.token);
                  this.router.navigate(['/dashboard']);

        }
      },
      error: (error) => {
        console.error("Login Error:", error);
      }
    });

  }
}