import { Types } from "mongoose";
import { BadRequstException, ConflictException, NotFoundException } from "../../common/exception/error.exception.js";
import type { IPost } from "../../common/interface/post.interface.js";
import { postModel } from "../../dataBase/model/post.model.js";
import { databaseReposatroy } from "../../dataBase/reposatory/databaseReposatory.js";
import type { createPost } from "./DTO/createPost.js";
import type { returnCreate } from "./DTO/returnCreate.js";
import type { IUser } from "../../common/interface/user.interface.js";
import { userModel } from "../../dataBase/model/user.model.js";



export class PostService {

    private postReposatory: databaseReposatroy<IPost>
    private userReposatory: databaseReposatroy<IUser>

    constructor() {
        this.postReposatory = new databaseReposatroy<IPost>(postModel)
        this.userReposatory = new databaseReposatroy<IUser>(userModel)
    }


    async createPost(data: createPost, id: string): Promise<returnCreate> {
        const { content } = data

        if (!content || !id) throw new BadRequstException('content and userId is required')

        if (!Types.ObjectId.isValid(id)) throw new BadRequstException('Invalid user ID');

        const user = await this.userReposatory.findById(id)

        if (!user) throw new ConflictException('user not found')

        const addPost = await this.postReposatory.create({ data: { content, userId: new Types.ObjectId(id) } })

        if (!addPost) throw new BadRequstException('thomthing went wrong')

        return { message: "create successfully", data: addPost }

    }

    async getAllPosts(id: string):Promise<{message: string , data:IPost[]}> {
        if (!Types.ObjectId.isValid(id)) throw new BadRequstException('Invalid user ID');

        const user = await this.userReposatory.findById(id);

        if (!user) throw new NotFoundException('user not found');

        const posts = await this.postReposatory.findAll({ filter: { userId: new Types.ObjectId(id) } });

        if(!posts) throw new BadRequstException('thomthing went wrong')

        return { message: "success", data: posts };
    }

    async getPostById(postId: string):Promise<{message:string , data:IPost}> {

        if (!Types.ObjectId.isValid(postId)) throw new BadRequstException('Invalid post ID');

        const post = await this.postReposatory.findById(postId);

        if (!post) throw new NotFoundException('post not found');

        return { message: "success", data: post };
    }

    async updatePost(postId: string, id: string, content: string): Promise<{message:string , data:IPost}> {
        if (!Types.ObjectId.isValid(postId) || !Types.ObjectId.isValid(id))
            throw new BadRequstException('Invalid ID');

        const post = await this.postReposatory.findById(postId);

        if (!post)
            throw new NotFoundException('post not found');

        if (post.userId.toString() !== id)
            throw new BadRequstException('You are not the owner of this post');

        const updatedPost = await this.postReposatory.updateOne({ filter: { _id: postId }, data: { content } });

        if (!updatedPost) throw new NotFoundException('post not found');

        return { message: "updated successfully", data: updatedPost };
    }

    async deletePost(postId: string, id: string): Promise<{message:string}> {
        if (!Types.ObjectId.isValid(postId) || !Types.ObjectId.isValid(id))
            throw new BadRequstException('Invalid ID');

        const post = await this.postReposatory.findById(postId);

        if (!post)
            throw new NotFoundException('post not found');

        if (post.userId.toString() !== id)
            throw new BadRequstException('You are not the owner of this post');

        await this.postReposatory.deleteOne({ _id: postId });

        return { message: "deleted successfully" };
    }


}
