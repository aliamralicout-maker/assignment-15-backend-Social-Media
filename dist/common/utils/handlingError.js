export const globalHandlingErros = (err, req, res, next) => {
    // const stack = err.stack == 'dev' ? err.stack : null
    const status = err.status || 500;
    // const extra = err.cause ? err.extra : null
    res.status(status).json({ message: err.message, name: err.name, errors: err.extra, stack: err.stack });
};
