import { Router } from "express";
import { auth } from '../../common/middleware/auth middleware.js';
import type { IReq } from "../../common/interface/IRequest.js";
import type { Response } from "express";
import { CommentService } from "./message.service.js";
import { successException } from '../../common/exception/success.exception.js';

const commentRouter = Router();
const commentService = new CommentService();

// Create Comment
commentRouter.post("/create-comment", auth, async (req: IReq, res: Response) => {
    const result = await commentService.createComment(req.body, req.body.postId, req.userId!);

    return successException({ res, status: 201, data: result });
});

// Get All Comments For Specific Post
commentRouter.get("/get-post-comments", auth, async (req: IReq, res: Response) => {
    const result = await commentService.getPostComments(req.body.postId);

    return successException({ res, status: 200, data: result });
});

// Get Single Comment
commentRouter.get("/get-single-comment", auth, async (req: IReq, res: Response) => {
    const result = await commentService.getCommentById(req.body.commentId);

    return successException({ res, status: 200, data: result });
});

// Update Comment
commentRouter.patch("/update-comment", auth, async (req: IReq, res: Response) => {
    const { commentId, content } = req.body;

    const result = await commentService.updateComment(commentId, req.userId!, content);

    return successException({ res, status: 200, data: result });
});

// Delete Comment
commentRouter.delete("/delete-comment", auth, async (req: IReq, res: Response) => {
    const result = await commentService.deleteComment(req.body.commentId, req.userId!);

    return successException({ res, status: 200, data: result });
});

export default commentRouter;