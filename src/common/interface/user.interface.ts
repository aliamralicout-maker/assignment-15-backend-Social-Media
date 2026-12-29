import type { Types } from "mongoose"
import type { checkRole } from "../enums/enum.js"



export interface IUser {
    _id?:string | undefined
    name: string
    email: string
    password: string
    confirmPassword?:string | undefined
    isVerfied?: boolean | undefined
    phone?: string  | undefined
    age?: number |undefined
    role?:checkRole  | undefined
    followers?: string[]
    following?: string[]
    isPrivate?: boolean
    friends?: Types.ObjectId[]
}