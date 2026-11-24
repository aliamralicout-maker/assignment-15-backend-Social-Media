import { BadRequstException } from "../../../common/exception/error.exception.js";
export const validation = (schema) => {
    return ((req, res, next) => {
        let validationError = [];
        for (const key of Object.keys(schema)) {
            if (!schema[key]) {
                continue;
            }
            const value = schema[key].safeParse(req[key]);
            if (!value.success)
                validationError.push({ key, issue: value.error.issues });
        }
        if (validationError.length > 0) {
            throw new BadRequstException("validation error", validationError);
        }
        next();
    });
};
