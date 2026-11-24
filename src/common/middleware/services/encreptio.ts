import { env } from '../../../config/env.service.js';
import bcrypt from 'bcrypt'

export const generateHash = async ({ plainText, salt = env.salt as string }: { plainText: string, salt?: string }): Promise<string> => {
    return await bcrypt.hash(plainText, Number(salt))
}



export const generateCompare = async ({ plainText, hashText }: { plainText: string, hashText: string }): Promise<boolean> => {
    return await bcrypt.compare(plainText, hashText)
}