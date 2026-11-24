import { Router, type Request, type Response } from "express";
import { auth } from "../../common/middleware/auth middleware.js";
import { UserService } from "./user.service.js";
import type { IReq } from "../../common/interface/IRequest.js";
import { successException } from "../../common/exception/success.exception.js";
import { BadRequstException } from "../../common/exception/error.exception.js";


const router = Router()


const user = new UserService()


router.post('/get-user-data', auth, async (req: IReq, res: Response) => {
    if (!req.userId) throw new BadRequstException("thomsing wont wrong")
    const data = await user.getProfile(req.userId)
    successException({ res, message: data.message, data })
})


router.patch('/update-profile', auth, async (req: IReq, res: Response) => {
    if (!req.userId) throw new BadRequstException("thomsing wont wrong")
    const data = await user.updateProfile(req.userId, req.body)
    successException({ res, message: data.message, data })
})


router.post('/follow/:id', auth, async (req: IReq, res: Response) => {
    if (!req.userId) throw new BadRequstException("User ID is required")
    if(typeof(req.params.id) !== "string") throw new BadRequstException("Invalid user ID")
    const data = await user.followUser(req.userId, req.params.id)
    successException({ res, message: data.message, data })
})

router.delete('/unfollow/:id', auth, async (req: IReq, res: Response) => {
    if (!req.userId) throw new BadRequstException("User ID is required")
        if(typeof(req.params.id) !== "string") throw new BadRequstException("Invalid user ID")
    const data = await user.unfollowUser(req.userId, req.params.id)
    successException({ res, message: data.message, data })
})

router.get('/search', auth, async (req: IReq, res: Response) => {
    if (!req.userId) throw new BadRequstException("User ID is required")
    const search = req.query.name as string
    const data = await user.searchUsers(search, req.userId)
    successException({ res, message: data.message, data: data.data })
})

router.get('/suggestions', auth, async (req: IReq, res: Response) => {
    if (!req.userId) throw new BadRequstException("User ID is required")
    const data = await user.getSuggestions(req.userId)
    successException({ res, message: data.message, data: data.data })
})

router.patch('/update-privacy', auth, async (req: IReq, res: Response) => {
    if (!req.userId) throw new BadRequstException("User ID is required")
    const data = await user.updatePrivacy(req.userId, req.body.isPrivate)
    successException({ res, message: data.message, data: data.data })
})




export default router