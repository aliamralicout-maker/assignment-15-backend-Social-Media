import { Schema, Types, model } from "mongoose";
import type { IUser } from '../../common/interface/user.interface.js'
import { checkRole } from "../../common/enums/enum.js";

const userSchema = new Schema<IUser>({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    isVerfied: {
        type: Boolean,
        default: false
    },
    phone: {
        type: String
    },
    age: {
        type: Number
    },
    role: {
        type: Number,
        default: checkRole.user
    },
    friends:{
        type:[Types.ObjectId],
        ref:'user'
    },
    followers: {
        type: [Schema.Types.ObjectId],
        ref: "user",
        default: []
    },
    following: {
        type: [Schema.Types.ObjectId],
        ref: "user",
        default: []
    },
    isPrivate: {
        type: Boolean,
        default: false
    }
}, { timestamps: true })

export const userModel = model<IUser>('user', userSchema)

