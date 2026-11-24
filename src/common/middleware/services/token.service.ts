import { env } from "../../../config/env.service.js";
import jwt, { type JwtPayload } from 'jsonwebtoken'
import type { IUser } from "../../interface/user.interface.js";


export const generatetoken = (user:IUser) => {

    let signature:string;
    let refreshSignature:string;
    let aud:string;

    switch (user.role) {
        case 1:
            signature = env.AdminSignature as string
            refreshSignature = env.AdminrefreshSignature as string
            aud = "admin"
            break
        default:
            signature = env.UserSignature as string
            refreshSignature = env.UserrefreshSignature as string
            aud = "user"
    }

    const accessToken = jwt.sign({ id: user._id }, signature, { expiresIn: '30min', audience: aud })
    const refreshToken = jwt.sign({ id: user._id }, refreshSignature, { expiresIn: '1y', audience: aud })
    
    return { accessToken, refreshToken }
}


export const genaretAccessTokenFun = (refreshAccessToken:string) => {

    const data = jwt.decode(refreshAccessToken) as JwtPayload

    let signature :string;
    let refreshSignature : string;
    let aud :string;

    switch (data.aud) {
        case "admin":
            signature = env.AdminSignature as string
            refreshSignature = env.AdminrefreshSignature as string
            aud = "admin"
            break
        default:
            signature = env.UserSignature as string
            refreshSignature = env.UserrefreshSignature as string
            aud = "user"
    }

    const decodeddata = jwt.verify(refreshAccessToken, refreshSignature) as JwtPayload

    const accessToken = jwt.sign({ id: decodeddata.id }, signature, { expiresIn: '30min', audience: aud })

    return { accessToken }
}