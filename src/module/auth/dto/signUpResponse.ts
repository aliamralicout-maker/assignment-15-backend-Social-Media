import type { IUser } from "../../../common/interface/user.interface.js"


export interface signUpResponse {
    message:string
    data:Omit<IUser , 'password' | 'confirmPassword'>
}