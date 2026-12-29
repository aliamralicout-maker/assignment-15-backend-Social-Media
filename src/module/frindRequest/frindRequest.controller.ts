import { Router, type Request, type Response } from "express";
import { auth } from "../../common/middleware/auth middleware.js";
import { successException } from "../../common/exception/success.exception.js";
import { FrindRequest } from "./frindRequest.service.js";
import { BadRequstException } from "../../common/exception/error.exception.js";
import type { IReq } from "../../common/interface/IRequest.js";


const router = Router()

const frindRequest = new FrindRequest()


router.post('/send-frind-request' , auth , async(req:IReq , res:Response)=>{
    if (!req.userId && !req.body) throw new BadRequstException("thomsing wont wrong")
    const data = await frindRequest.sendRequest(req.body.reciverId as string , req.userId as string)
    successException({res , message:data.message , data})
})

// router.get('/get-request' , auth , async(req:IReq , res:Response)=>{

//     const data = await frindRequest.getAllRequest(req.userId as string)

//     successException({res, message:data.message , data})

// })

router.put('/accepted-request', auth , async (req:IReq , res:Response)=>{
    const data = await frindRequest.acceptedRequest(req.body , req.userId as string)
    successException({res , message:data.message})
})





export default router




