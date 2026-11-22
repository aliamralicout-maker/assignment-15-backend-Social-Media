
import {Router, type Request, type Response} from 'express'
import { validation } from '../../common/services/validation.service.js';
import { signupSchema } from './auth.validation.js';
import { AuthService } from './auth.service.js';
import type { IUser } from '../../common/interface/user.interface.js';



const router = Router()

const user = new AuthService()

router.post('/', validation(signupSchema),async (req: Request, res: Response) => {
    
    const data = await user.singUp(req.body)
    
    res.json({message: "create successfully" , data})
})




export default router