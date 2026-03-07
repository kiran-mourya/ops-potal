import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-login-component',
  imports: [FormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
  user = {
    email: '',
    password: ''
  };

  constructor(private title: Title) {
    this.title.setTitle('Login - Ops Portal');
  }

  loginUser() {
    console.log("Login Data:", this.user);
    alert("Login Successful");
  }
}