import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { UserService } from '../services/user-service';
import { UserRegisterModel, UserResponseModel } from '../models/user-model';
import { OpsUtil } from '../utils/ops.utility';
import { HttpErrorResponse } from '@angular/common/http';
import { UserValidation } from '../validation/user-validation';

@Component({
  selector: 'app-user-register-component',
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule
  ],
  templateUrl: './user-register-component.html',
  styleUrl: './user-register-component.css',
})
export class UserRegisterComponent {
  userService : UserService ;

  user = {
    username: '',
    emailAddress: '',
    phoneNumber: '',
    role: '',
    password: ''
 };

errorMessage: any = {
  username: '',
  emailAddress: '',
  phoneNumber: '',
  role: '',
  password: ''
};

 constructor(userService: UserService){
        this.userService = userService;
 }

  submitForm(userForm: NgForm) {

  const userId  = OpsUtil.generateUUID();

  const user: UserRegisterModel = {
    id: userId,
    username: userForm.value.username,
    emailAddress: userForm.value.emailAddress,
    phoneNumber: userForm.value.phoneNumber,
    role: userForm.value.role,
    password: userForm.value.password
  };
  
  const validationError = UserValidation.validateUser(user);

  if (validationError) {
  this.errorMessage = validationError;
  return;
  }
  this.errorMessage = '';

  this.userService.registerUser(user).subscribe({
      next: (response:UserResponseModel) => {
        console.log('User saved:', response);
        if(response.resultCode.statusCode === 200) {
          alert(response.resultCode.message);
        }
      },
      error: (err: HttpErrorResponse) => {
        console.error('Error saving user:', err.error);
        alert('UserRegistration failed!');
      }
   });
 }

 getAllUser(){
  this.userService.getAllUser().subscribe({
      next: (response:UserResponseModel) => {
        if(response.resultCode.statusCode === 200) {
          alert(response.resultCode.message);
        }
      },
      error: (err: HttpErrorResponse) => {
        console.error('Error saving user:', err.error);
        alert('UserRegistration failed!');
      }
   });
 }

}
