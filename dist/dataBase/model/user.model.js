import { Schema, model } from "mongoose";
const userSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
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
    }
}, { timestamps: true });
export const userModel = model('user', userSchema);
