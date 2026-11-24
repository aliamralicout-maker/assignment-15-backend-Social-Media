import type { NextFunction, Request, Response } from "express"
import type { ZodError, ZodType } from "zod"
import { BadRequstException } from "../../../common/exception/error.exception.js"

// type validationKey = 'body' | 'params' | 'query'
type validationKey = keyof Request
// partial => ?            ?          body,params,query   type of zod   
type ValidationSchema = Partial<Record<validationKey, ZodType>>



export const validation = (schema: ValidationSchema) => {
    return ((req: Request, res: Response, next: NextFunction) => {

        let validationError: { key: validationKey, issue: ZodError['issues'] }[] = []
        for (const key of Object.keys(schema) as validationKey[]) {
            if (!schema[key]) {
                continue
            }

            const value = schema[key].safeParse(req[key])

            if (!value.success) validationError.push({ key, issue: value.error.issues })
        }

        if (validationError.length > 0) {
            throw new BadRequstException("validation error", validationError);
        }

        next()

    })
}
