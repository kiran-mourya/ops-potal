import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import {  UserLoginResponse, UserRegisterModel, UserResponseModel } from "../models/user-model";
import { environment } from "../../environments/environment";

// Decorator tells Angular this class can be injected
@Injectable({
  providedIn: 'root' // makes it available app-wide
})

export class UserService{
  private apiUrl = environment.apiUrl;
  private authUrl = environment.authUrl;

  constructor(private http: HttpClient) {}

  registerUser(user: UserRegisterModel): Observable<UserResponseModel> {
    console.log("user: ", user);
    return this.http.post<UserResponseModel>(`${this.apiUrl}/create-users`, user);
  }

  
  getAllUser(): Observable<any> {
    return this.http.get<UserResponseModel>(`${this.apiUrl}/user-details`);
  }

  
  loginUser(username:string, password:string): Observable<any> {
    return this.http.post<UserLoginResponse>(`${this.authUrl}/login`, { username, password });
  }

}