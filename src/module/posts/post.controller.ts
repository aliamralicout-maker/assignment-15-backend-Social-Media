// import {Router} from 'express'


// const router = Router()








// export default router


import { Router } from "express";
import { auth } from '../../common/middleware/auth middleware.js'
import type { IReq } from "../../common/interface/IRequest.js";
import type { Response } from "express";
import { PostService } from "./post.service.js";

const postRouter = Router();
const postService = new PostService();

// Create Post
postRouter.post("/", auth, async (req: IReq, res: Response) => {
    const result = await postService.createPost(req.body, req.userId!);

    res.status(201).json(result);
});

// Get All Posts
postRouter.get("/", auth, async (req: IReq, res: Response) => {
    const result = await postService.getAllPosts(req.userId!);

    res.status(200).json(result);
});

// Get Single Post
postRouter.get("/get-single-post", auth, async (req: IReq, res: Response) => {
    const result = await postService.getPostById(req.body);

    res.status(200).json(result);
});

// Update Post
postRouter.patch("/update-post", auth, async (req: IReq, res: Response) => {
    const {id , content} = req.body
    const result = await postService.updatePost(id , content,req.userId!);
    res.status(200).json(result);
});

// Delete Post
postRouter.delete("/delete-post", auth, async (req: IReq, res: Response) => {
    const result = await postService.deletePost(req.body.postId,req.userId!);

    res.status(200).json(result);
});

export default postRouter;