import type { promises } from 'node:dns';
import { BadRequstException, ConflictException, NotFoundException } from '../../common/exception/error.exception.js';
import type { IUser } from '../../common/interface/user.interface.js';
import { sendEmail } from '../../common/middleware/sendEmail.js';
import { generateCompare, generateHash } from '../../common/middleware/services/encreptio.js';
import { genaretAccessTokenFun, generatetoken } from '../../common/middleware/services/token.service.js';
import { userModel } from '../../dataBase/model/user.model.js';
import { redisDatabaseConnection } from '../../dataBase/redis/redis.service.js';
import { databaseReposatroy } from '../../dataBase/reposatory/databaseReposatory.js';
import { randomInt, randomUUID } from 'node:crypto';
import type { signInResponse } from './dto/signInResponse.js'
import type { signUpResponse } from './dto/signUpResponse.js';
import jwt, { type JwtPayload } from 'jsonwebtoken';
import type { updatePassword } from './dto/updatePassword.js';
import { checkRole } from '../../common/enums/enum.js';



export class AuthService {

    private authReposatory: databaseReposatroy<IUser>

    constructor() {
        this.authReposatory = new databaseReposatroy<IUser>(userModel)
    }

    async signUp(data: IUser): Promise<signUpResponse> {
        const { name, email, password, confirmPassword, isVerfied, phone, age, role } = data
        const user = await this.authReposatory.findOne({ filter: { email } })
        if (user) throw new ConflictException("user elardy existe")
        if (password !== confirmPassword) throw new BadRequstException("password and confiermpassword isnot match")
        const passwordHashing = await generateHash({ plainText: password })
        if (!passwordHashing) throw new BadRequstException("somthing went wrong")
        const otp = randomInt(100000, 1000000).toString()
        const creatUser = await this.authReposatory.create({ data: { name, email, password: passwordHashing, isVerfied, phone, age, role:checkRole.user } })
        await redisDatabaseConnection.set({ key: `otp::${creatUser._id}`, value: otp, ttl: 60 * 5 })
        await sendEmail({ to: creatUser.email, subject: "send otp", html: `<h1>otp is ${otp}</h1>` })
        return { message: "signUp successfully", data: creatUser }
    }

    async signIn(data: IUser): Promise<signInResponse> {
        const { email, password } = data
        const userExiste = await this.authReposatory.findOne({ filter: { email } })
        if (!userExiste) throw new NotFoundException("email notfound")
        const checkPassword = await generateCompare({ plainText: password, hashText: userExiste.password })
        if (!checkPassword) throw new BadRequstException("password is not match")
        if (!userExiste.isVerfied) throw new BadRequstException("your is not verfied")
        const { accessToken, refreshToken } = generatetoken(userExiste)
        await redisDatabaseConnection.set({
            key: `refreshToken::${userExiste._id}`,
            value: refreshToken,
            ttl: 60 * 60 * 24 * 365
        })
        return { message: "logIn successfully", data: { accessToken, refreshToken } }
    }

    async refreshToken({refreshAccessToken}:{refreshAccessToken: string}): Promise<{ message: string, newToken: string }> {
        if (!refreshAccessToken) throw new BadRequstException('refreshAccessToken is required')

        const decodedData = jwt.decode(refreshAccessToken) as JwtPayload | null

        if (!decodedData?.id) throw new BadRequstException('Invalid refresh token')

        const checkAccesstoken = await redisDatabaseConnection.get({ key: `refreshToken::${decodedData.id}` })

        if (!checkAccesstoken) throw new BadRequstException("access token is expierd")

        if (checkAccesstoken !== refreshAccessToken) throw new BadRequstException('Invalid or revoked refresh token')

        const { accessToken } = genaretAccessTokenFun(refreshAccessToken)

        return { message: 'New Token', newToken: accessToken }
    }

    async forgetPassword({email}:{email: string}):Promise<{message:string}> {

        const user = await this.authReposatory.findOne({ filter: { email } })

        if (!user) throw new NotFoundException("User not found")

        const otp = randomInt(100000, 1000000).toString()

        await redisDatabaseConnection.set({ key: `resetPassword::${user._id}`, value: otp, ttl: 60 * 5 })

        await sendEmail({
            to: user.email,
            subject: "Reset Password OTP",
            html: `<h1>Your OTP is ${otp}</h1>`
        })

        return { message: "Reset password OTP sent successfully" }
    }

    async updatePassword({ email, otp, newPassword }: { email: string, otp: string, newPassword: string }): Promise<updatePassword> {
        if (!email || !otp || !newPassword) throw new BadRequstException("email and otp is required")

        const existUser = await this.authReposatory.findOne({ filter: { email } })
        if (!existUser) throw new NotFoundException("not found user")

        const checkOtp = await redisDatabaseConnection.get({ key: `resetPassword::${existUser._id}` })

        if (!checkOtp || checkOtp !== otp) throw new BadRequstException("Invalid or expired OTP")

        if (!existUser._id || !existUser.password) throw new BadRequstException(" ")

        const newPass = await generateHash({ plainText: newPassword })

        if (!newPass) throw new BadRequstException('somthing wont wronge')

        const updataUser = await this.authReposatory.update(existUser._id, { password: newPass })

        if (!updataUser) throw new BadRequstException("")

        await redisDatabaseConnection.del({ keys: `resetPassword::${existUser._id}` })

        await redisDatabaseConnection.del({ keys: `refreshToken::${existUser._id}` })

        return { message: "update successfully", data: updataUser }
    }

}

