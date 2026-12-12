import dotenv from 'dotenv'
import path from 'path'


dotenv.config({ path: path.resolve(`./.env.${process.env.NODE_ENV}`) })

const port = process.env.PORT as string
const databaseUrl = process.env.DATABASE_URI
const salt = process.env.SALT_ROUNDS
const mode = process.env.MODE
const jwtSecret = process.env.JWT_SECRET
const UserSignature = process.env.ACCESS_SIGNATUER_USER
const UserrefreshSignature = process.env.REFRESH_SIGNATUER_USER
const AdminSignature = process.env.ACCESS_SIGNATUER_ADMIN
const AdminrefreshSignature = process.env.REFRESH_SIGNATUER_ADMIN
const userMail = process.env.EMAIL_USER
const passwordMail = process.env.EMAIL_APP_PASSWORD
const redisUrl = process.env.REDIS_URI
const S3_ACCESS_KEY = process.env.EKIASJCYBLNJNJMWBSI as string
const S3_SECRIT_KEY = process.env.QQRV923HI39U23803J4U29083U as string
const S3_BUCKETNAME = process.env.SOCIALMEDAIA as string
const REGGION = process.env.US_EAST_1 as string


export const env = {
    port,
    databaseUrl,
    salt,
    mode,
    jwtSecret,
    UserSignature,
    UserrefreshSignature,
    AdminSignature,
    AdminrefreshSignature,
    userMail,
    passwordMail,
    redisUrl,
    S3_ACCESS_KEY,
    S3_SECRIT_KEY,
    S3_BUCKETNAME,
    REGGION

}