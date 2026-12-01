import { Types } from "mongoose";
import {
    BadRequstException,
    ConflictException,
    NotFoundException
} from "../../common/exception/error.exception.js";

import type { IComment } from '../../common/interface/message.interface.js'
import type { IPost } from "../../common/interface/post.interface.js";
import type { IUser } from "../../common/interface/user.interface.js";

import { commentModel } from "../../dataBase/model/comment.model.js";
import { postModel } from "../../dataBase/model/post.model.js";
import { userModel } from "../../dataBase/model/user.model.js";

import { databaseReposatroy } from '../../dataBase/reposatory/databaseReposatory.js'


export class CommentService {

    private commentReposatory: databaseReposatroy<IComment>;
    private postReposatory: databaseReposatroy<IPost>;
    private userReposatory: databaseReposatroy<IUser>;

    constructor() {
        this.commentReposatory = new databaseReposatroy<IComment>(commentModel);
        this.postReposatory = new databaseReposatroy<IPost>(postModel);
        this.userReposatory = new databaseReposatroy<IUser>(userModel);
    }

    // Create Comment
    async createComment(data: IComment, postId: string, userId: string): Promise<{ message: string, data: IComment }> {

        const { content } = data;

        if (!content || !postId || !userId) throw new BadRequstException('content, postId and userId are required');

        if (!Types.ObjectId.isValid(postId) || !Types.ObjectId.isValid(userId)) throw new BadRequstException('Invalid ID');

        const user = await this.userReposatory.findById(userId);

        if (!user) throw new NotFoundException('user not found');

        const post = await this.postReposatory.findById(postId);

        if (!post) throw new NotFoundException('post not found');

        const comment = await this.commentReposatory.create({
            data: {
                content,
                userId: new Types.ObjectId(userId),
                postId: new Types.ObjectId(postId)
            }
        });

        if (!comment) throw new BadRequstException('something went wrong');

        return { message: "comment created successfully", data: comment };
    }

    // Get Post Comments
    async getPostComments(postId: string): Promise<{ message: string, data: IComment[] }> {

        if (!Types.ObjectId.isValid(postId)) throw new BadRequstException('Invalid post ID');

        const post = await this.postReposatory.findById(postId);

        if (!post) throw new NotFoundException('post not found');

        const comments = await this.commentReposatory.findAll({ filter: { postId: new Types.ObjectId(postId) } });

        return { message: "success", data: comments };
    }

    // Get Single Comment
    async getCommentById(commentId: string): Promise<{ message: string, data: IComment }> {

        if (!Types.ObjectId.isValid(commentId)) throw new BadRequstException('Invalid comment ID');

        const comment = await this.commentReposatory.findById(commentId);

        if (!comment) throw new NotFoundException('comment not found');

        return { message: "success", data: comment };
    }

    // Update Comment
    async updateComment(commentId: string, userId: string, content: string): Promise<{ message: string, data: IComment }> {

        if (!Types.ObjectId.isValid(commentId) || !Types.ObjectId.isValid(userId)) throw new BadRequstException('Invalid ID');

        if (!content) throw new BadRequstException('content is required');

        const comment = await this.commentReposatory.findById(commentId);

        if (!comment) throw new NotFoundException('comment not found');

        if (comment.userId.toString() !== userId) throw new BadRequstException('You are not the owner of this comment');

        const updatedComment = await this.commentReposatory.updateOne({
            filter: { _id: commentId },
            data: { content }
        });

        if (!updatedComment) throw new NotFoundException('comment not found');

        return { message: "comment updated successfully", data: updatedComment };
    }

    // Delete Comment
    async deleteComment(commentId: string, userId: string): Promise<{ message: string }> {

        if (!Types.ObjectId.isValid(commentId) || !Types.ObjectId.isValid(userId)) throw new BadRequstException('Invalid ID');

        const comment = await this.commentReposatory.findById(commentId);

        if (!comment) throw new NotFoundException('comment not found');

        const post = await this.postReposatory.findById(comment.postId.toString());

        if (!post) throw new NotFoundException('post not found');

        const isCommentOwner = comment.userId.toString() === userId;
        const isPostOwner = post.userId.toString() === userId;

        if (!isCommentOwner && !isPostOwner) throw new BadRequstException('You are not allowed to delete this comment');

        await this.commentReposatory.deleteOne({ _id: commentId });

        return { message: "comment deleted successfully" };
    }

}