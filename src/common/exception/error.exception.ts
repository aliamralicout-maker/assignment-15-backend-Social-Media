

export class ApplicationException extends Error {
    constructor(
        message: string,
        public status: number,
        public extra: unknown,
        cause: unknown
    ) {
        super(message, { cause })
        this.name = this.constructor.name
    }
}


export class BadRequstException extends ApplicationException {
    constructor(
        message: string = "Bad Request",
        extra: unknown = null,
        cause: unknown = null
    ) {
        super(message, 400, extra, cause)
    }
}


export class NotFoundException extends ApplicationException {
    constructor(
        message = 'Not Found',
        extra: unknown = null,
        cause: unknown = null
    ) {
        super(message, 404, extra, cause)
    }
}


export class ConflictException extends ApplicationException {
    constructor(
        message: string,
        extra: unknown = null,
        cause: unknown = null
    ) {
        super(message , 403 , extra , cause)
    }
}