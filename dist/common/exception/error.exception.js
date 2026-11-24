export class ApplicationException extends Error {
    status;
    extra;
    constructor(message, status, extra, cause) {
        super(message, { cause });
        this.status = status;
        this.extra = extra;
        this.name = this.constructor.name;
    }
}
export class BadRequstException extends ApplicationException {
    constructor(message = "Bad Request", extra = null, cause = null) {
        super(message, 400, extra, cause);
    }
}
export class NotFoundException extends ApplicationException {
    constructor(message = 'Not Found', extra = null, cause = null) {
        super(message, 404, extra, cause);
    }
}
export class ConflictException extends ApplicationException {
    constructor(message, extra = null, cause = null) {
        super(message, 403, extra, cause);
    }
}
