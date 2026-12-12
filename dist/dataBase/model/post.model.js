import mongoose from "mongoose";
const postSchema = new mongoose.Schema({
    content: {
        type: String
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    }
}, { timestamps: true });
export const postModel = mongoose.model('post', postSchema);
