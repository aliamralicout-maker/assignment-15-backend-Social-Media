import mongoose from "mongoose";
import type { IComment } from '../../common/interface/message.interface.js';

const commentSchema = new mongoose.Schema<IComment>({
    content: {
        type: String
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    postId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "post"
    }
}, { timestamps: true });

export const commentModel = mongoose.model<IComment>("comment", commentSchema);