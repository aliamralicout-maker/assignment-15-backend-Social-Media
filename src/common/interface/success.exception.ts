import type { Response } from "express"


export interface ISuccess {
    res: Response
    data?: unknown
    message?: string
    status?: number
}