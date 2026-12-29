import type { Types } from "mongoose";
import type { frindRequestStatuse } from "../enums/frindRequest.enum.js";



export interface IFrindRequest{
    _id?:Types.ObjectId
    senderId?:Types.ObjectId 
    reciverId?:Types.ObjectId
    status?:frindRequestStatuse
}