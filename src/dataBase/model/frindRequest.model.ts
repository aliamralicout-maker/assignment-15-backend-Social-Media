import mongoose, { model, Schema, Types } from "mongoose";
import type {IFrindRequest} from '../../common/interface/frindRequest.interface.js'
import { frindRequestStatuse } from "../../common/enums/frindRequest.enum.js";

const frindRequestSchema = new Schema<IFrindRequest>({

    senderId:{
        type: Types.ObjectId,
        ref:"user",
        required: true
    },

    reciverId:{
        type: Types.ObjectId,
        ref:"user",
        required: true
    },

    status:{
        type: String,
        enum:frindRequestStatuse,
        default:frindRequestStatuse.pending
    }

},{timestamps: true})

export const frindRequestModel = model<IFrindRequest>('frindRequest' , frindRequestSchema)