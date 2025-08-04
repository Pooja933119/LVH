export class TeacherRegister{
   name: string;
   email: string;
   password: string;
   confirmPassword: string;
   gender : string;
   dob : string;
   address : string;
   image : string;
}
export class TeacherLogin{
  email:string;
  password:string;
}

export class Teacher{
   constructor(public email:string,public id:string,private _token:string,private _expireIn:Date){

   }
   get token(){
    if(!this._expireIn || this._expireIn < new Date()){
       return null;
    }
      return this._token;
   }
}
