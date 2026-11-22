import mongoose from "mongoose";
import { env } from "../config/env.service.js";




export const databaseConnection = () =>{
    mongoose.connect(env.databaseUrl as string).then(()=>{
        console.log({message: "database is conecting successfully"})
    }).catch((err)=>{
        console.log(err)
    })
}