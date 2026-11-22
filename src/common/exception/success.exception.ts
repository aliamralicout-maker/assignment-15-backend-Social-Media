


import type { ISuccess } from '../interface/success.exception.js'



export const successException = ({ res, message = 'done', status = 200, data }: ISuccess) => {
    return res.status(status).json({message, data})
}

