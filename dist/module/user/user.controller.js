import { Router } from "express";
import { auth } from "../../common/middleware/auth middleware.js";
import { UserService } from "./user.service.js";
const router = Router();
const user = new UserService();
router.post('/get-user-data', auth, async (req, res) => {
    // const data = await 
});
export default router;
