
import jwt, { type JwtPayload } from 'jsonwebtoken'
import { env } from '../../config/env.service.js'
import { BadRequstException, NotFoundException } from '../exception/error.exception.js'
import type { NextFunction, Request, Response } from 'express'
import type { IReq } from '../interface/IRequest.js'




export const auth = (req: IReq, res: Response, next: NextFunction) => {
    if (!req.headers.authorization) throw new BadRequstException("token is required")

    const [flag, token] = req.headers.authorization.split(" ")
    if (!flag || !token) return new NotFoundException('not found flag or token')
    switch (flag) {
        // basic token
        case "Basic":
            const basicData = Buffer.from(token, 'base64').toString()
            let [email, password] = basicData.split(":")
            break;
        // bearer token
        case "Bearer":
            const decoded = jwt.decode(token) as JwtPayload
            let signature: string;
            // if admin or user
            switch (decoded.aud) {
                case 'admin':
                    signature = env.AdminSignature as string
                    break;
                default:
                    signature = env.UserSignature as string
                    break;
            }
            const decodedData = jwt.verify(token, signature)
            if (typeof decodedData === "string") {
                throw new BadRequstException("Invalid Token")
            }
            if (decodedData.id) {
                req.userId = decodedData.id as string
                next()
            } else {
                throw new BadRequstException('invalid token')
            }
        default:
            break;
    }
}