import mongoose from "mongoose";
const commentSchema = new mongoose.Schema({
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
export const commentModel = mongoose.model("comment", commentSchema);
