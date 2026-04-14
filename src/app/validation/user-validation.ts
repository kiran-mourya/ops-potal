import { UserRegisterModel } from "../models/user-model";

export class UserValidation{

    static validateUser(user: any): any {

    const errors: any = {
      username: '',
      emailAddress: '',
      phoneNumber: '',
      role: '',
      password: ''
    };

    if (!user.username || user.username.length < 3) {
      errors.username = "Username must be at least 3 characters";
    }

    if (!user.emailAddress) {
      errors.emailAddress = "Email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(user.emailAddress)) {
        errors.emailAddress = "Invalid email format";
      }
    }

    if (!user.phoneNumber) {
      errors.phoneNumber = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(user.phoneNumber)) {
      errors.phoneNumber = "Phone number must be 10 digits";
    }

    if (!user.role) {
      errors.role = "Role is required";
    }

    if (!user.password || user.password.length < 8) {
      errors.password = "Password must be at least 8 characters";
    }

    return errors;
  }
}