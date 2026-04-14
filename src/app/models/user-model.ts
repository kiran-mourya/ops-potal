
export interface UserRegisterModel{
    id: string;
    username:string;
    emailAddress:string;
    phoneNumber:number;
    role:string;
    password:string;
}

export interface UserResponseModel {
  resultCode: {
    message: string;
    statusCode: number;
    description: string;
    userId: string;
  };
  response: UserRegisterModel;
  responseList: UserRegisterModel[] | null; 
}

export interface UserLoginResponse{
  token: string;
}