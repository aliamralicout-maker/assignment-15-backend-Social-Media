import { Router } from 'express';
import { validation } from '../../common/services/validation.service.js';
import { signupSchema } from './auth.validation.js';
import { AuthService } from './auth.service.js';
const router = Router();
const user = new AuthService();
router.post('/', validation(signupSchema), async (req, res) => {
    const data = await user.singUp(req.body);
    res.json({ message: "create successfully", data });
});
export default router;
