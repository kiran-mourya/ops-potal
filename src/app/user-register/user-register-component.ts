import { Component, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-user-register-component',
  imports: [FormsModule],
  templateUrl: './user-register-component.html',
  styleUrl: './user-register-component.css',
})
export class UserRegisterComponent {
  @ViewChild('registerForm') registerForm!: NgForm;

  
  user = {
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  registerUser() {
    if (this.registerForm.invalid) {
      alert("Please fill in all required fields correctly.");
      return;
    }

    console.log("User Data:", this.registerForm.value);
    if (this.user.password !== this.user.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

  }
}
