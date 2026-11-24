import type { IUser } from "../../../common/interface/user.interface.js"




export interface signInResponse {
    message:string
    data:{
        refreshToken :string
        accessToken:string
    }
}