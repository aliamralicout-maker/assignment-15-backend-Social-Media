import type { NextFunction, Request, Response } from "express"
import type { IError } from "../interface/handlingError.exception.js"





export const globalHandlingErros = (err: IError, req: Request, res: Response, next: NextFunction) => {
    // const stack = err.stack == 'dev' ? err.stack : null
    const status = err.status || 500
    // const extra = err.cause ? err.extra : null
    res.status(status).json({ message: err.message, name: err.name, errors: err.extra, stack: err.stack })
}
