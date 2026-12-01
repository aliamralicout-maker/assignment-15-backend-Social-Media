import mongoose from "mongoose";
import type { IPost } from '../../common/interface/post.interface.js'

const postSchema = new mongoose.Schema<IPost>({
    content: {
        type: String
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    }
}, { timestamps: true });

export const postModel = mongoose.model<IPost>('post', postSchema);