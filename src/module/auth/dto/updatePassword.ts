import type { IUser } from "../../../common/interface/user.interface.js"


export interface updatePassword{
    message:string
    data:Omit<IUser, 'password'>
}