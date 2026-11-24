
import { BadRequstException, ConflictException, NotFoundException } from "../../common/exception/error.exception.js";
import type { IUser } from "../../common/interface/user.interface.js";
import { userModel } from "../../dataBase/model/user.model.js";
import { databaseReposatroy } from "../../dataBase/reposatory/databaseReposatory.js";
import type { getProfile } from "./dto/getProfile.js";
import type { updateUserInterface } from "./dto/userUpdata.js";





export class UserService {
    private userReposatory: databaseReposatroy<IUser>
    constructor() {
        this.userReposatory = new databaseReposatroy<IUser>(userModel)
    }


    async getProfile(id: string): Promise<getProfile> {
        if (!id) throw new BadRequstException("id is requierd")
        const userExiste = await this.userReposatory.findById(id)
        if (!userExiste) throw new NotFoundException("user not found")
        // const { password, ...safeUser } = userExiste
        return { message: 'found user', data: userExiste }
    }

    async updateProfile(id: string, data: updateUserInterface): Promise<{ message: string, data: Omit<IUser, "password"> }> {
        const { newName, newEmail, newAge } = data

        if (newEmail) {
            const findEmail = await this.userReposatory.findOne({
                filter: { email: newEmail }
            })

            if (findEmail && findEmail._id && findEmail._id.toString() !== id) {
                throw new BadRequstException("Email already exists")
            }
        }

        const userExiste = await this.userReposatory.findById(id)
        if (!userExiste) throw new NotFoundException("uer not found")

        let updateData: Partial<IUser> = {}

        if (newName !== undefined) updateData.name = newName
        if (newEmail !== undefined) updateData.email = newEmail
        if (newAge !== undefined) updateData.age = newAge

        const updateUser = await this.userReposatory.update(id, updateData)

        if (!updateUser) throw new BadRequstException("thomthing wont error")

        const { password, ...user } = updateUser

        return { message: "update successfully", data: user }
    }

    async followUser(userId: string, targetId: string): Promise<{ message: string }> {
        if (userId === targetId) throw new BadRequstException("You cannot follow yourself")
        const user = await this.userReposatory.findById(userId);
        const targetUser = await this.userReposatory.findById(targetId);
        if (!user || !targetUser) throw new NotFoundException("User not found")
        const alreadyFollowing = user.following?.some((id) => id.toString() === targetId)
        if (alreadyFollowing) throw new BadRequstException("You already follow this user")
        if (targetUser.isPrivate) throw new BadRequstException("This account is private")
        await this.userReposatory.findByIdAndUpdate(userId, { $addToSet: { following: targetId } })
        await this.userReposatory.findByIdAndUpdate(targetId, { $addToSet: { followers: userId } })
        return { message: "Follow successfully" }
    }

    async unfollowUser(userId: string, targetId: string): Promise<{ message: string }> {
        if (userId === targetId) throw new BadRequstException("Invalid user ID")
        const user = await this.userReposatory.findById(userId)
        const targetUser = await this.userReposatory.findById(targetId)
        if (!user || !targetUser) throw new NotFoundException("User not found")
        const alreadyFollowing = user.following?.some((id) => id.toString() === targetId)
        if (!alreadyFollowing) throw new BadRequstException("You are not following this user")
        await this.userReposatory.findByIdAndUpdate(userId, { $pull: { following: targetId } })
        await this.userReposatory.findByIdAndUpdate(targetId, { $pull: { followers: userId } })
        return { message: "Unfollow successfully" }
    }

    async searchUsers(search: string, userId: string): Promise<{ message: string, data: IUser[] }> {

        if (!search) throw new BadRequstException("Search value is required")

        const users = await this.userReposatory.findAll({
            filter: { name: { $regex: search, $options: "i" }, _id: { $ne: userId } },
            select: "-password -email"
        });

        return { message: "Users found successfully", data: users };
    }

    async getSuggestions(userId: string) {

        const user = await this.userReposatory.findById(userId);

        if (!user) throw new NotFoundException("User not found")

        const followingIds = user.following || [];

        const users = await this.userReposatory.findAll({
            filter: {
                _id: {
                    $nin: [userId, ...followingIds]
                },
                isPrivate: false
            },
            select: "-password -email"
        });

        return { message: "Suggestions retrieved successfully", data: users }
    }

    async updatePrivacy(userId: string, isPrivate: boolean) {

        if (typeof isPrivate !== "boolean") throw new BadRequstException("isPrivate must be boolean")

        const user = await this.userReposatory.findById(userId);

        if (!user) throw new NotFoundException("User not found")

        const updatedUser = await this.userReposatory.update(userId, { isPrivate })

        if (!updatedUser) throw new BadRequstException("Privacy update failed")

        const { password, ...safeUser } = updatedUser;

        return { message: "Privacy updated successfully", data: safeUser }
    }

}