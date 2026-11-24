
import { Router, type Request, type Response } from 'express'
import { validation } from '../../common/middleware/services/validation.service.js';
import { signInSchema, signupSchema } from './auth.validation.js';
import { AuthService } from './auth.service.js';
import { successException } from '../../common/exception/success.exception.js';

const router = Router()
const auth = new AuthService()

router.post('/signUp', validation(signupSchema), async (req: Request, res: Response) => {
    const data = await auth.signUp(req.body)
    successException({ res, message: data.message, data:data.data})
})

router.post('/signIn', validation(signInSchema), async (req: Request, res: Response) => {
    const data = await auth.signIn(req.body)
    successException({ res, message: data.message, data:data.data})
})

router.post('/refresh-token', async (req: Request, res: Response) => {
    const data = await auth.refreshToken(req.body)
    successException({ res, message: data.message, data:data.newToken})
})

router.post('/forget-Password', async (req: Request, res: Response) => {
    const data = await auth.forgetPassword(req.body)
    successException({ res, message: data.message})
})

router.post('/update-password', async (req: Request, res: Response) => {
    const data = await auth.updatePassword(req.body)
    successException({ res, message: data.message , data:data.data})
})


export default router