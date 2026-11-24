import type { IUser } from "../../../common/interface/user.interface.js"

export interface getProfile{
    message: string
    data: Omit<IUser , "password">
}