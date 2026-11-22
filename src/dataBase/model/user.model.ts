import { Schema, model } from "mongoose";
import type {IUser} from '../../common/interface/user.interface.js'

const userSchema = new Schema<IUser>({
    name:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        required: true,
    },
    password:{
        type: String,
        required: true,
    },
    isVerfied:{
        type: Boolean,
        default: false
    },
    phone:{
        type: String
    },
    age:{
        type:Number
    }
},{timestamps: true})

export const userModel = model<IUser>('user' , userSchema)

